import React, { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  MessageSquareWarning,
  Compass,
  FileSpreadsheet,
  Lock,
  Network,
} from 'lucide-react';
import type { SubjectId } from '../schema/index.ts';
import {
  buildDiagnosticReport,
  compareWithPreviousReport,
  pendingChecks,
  createDiagnosticSession,
  resumeDiagnosticSession,
  submitDiagnosticAnswer,
  type AnswerSubmission,
  type DiagnosticReport,
  type DiagnosticSession,
} from '../engine/index.ts';
import {
  DATASET,
  REPO_GITHUB_URL,
  SUBJECT_META,
  VISIBLE_SUBJECT_IDS,
  subjectsForDiagnosis,
} from './dataset.ts';
import {
  QUESTION_INDEX,
  ensureQuestionsLoaded,
  ensureSubjectsLoaded,
  isSubjectLoaded,
} from './questionBank.ts';
import { QuestionBankGate } from './components/QuestionBankGate.tsx';
import {
  clearAllLocalData,
  loadActiveSession,
  loadQuestionExposure,
  loadSavedReports,
  parseImportedReportJson,
  recordQuestionExposure,
  reportQuestionIds,
  restoreQuestionExposure,
  loadRemediationProgress,
  saveActiveSession,
  saveRemediationProgress,
  saveReportToHistory,
} from './storage.ts';
import { GraphExplorerView } from './components/GraphExplorerView.tsx';
import { HomeView } from './components/HomeView.tsx';
import { QuizView } from './components/QuizView.tsx';
import { ReportCardView } from './components/ReportCardView.tsx';
import { StudyCenterView } from './components/StudyCenterView.tsx';
import { FeedbackView } from './components/FeedbackView.tsx';

type ActiveRoute = 'home' | 'quiz' | 'report' | 'study' | 'explorer' | 'feedback';

const topicCountBySubject: Record<SubjectId, number> = {
  math: 0,
  english: 0,
  physics: 0,
  chemistry: 0,
  biology: 0,
  geography: 0,
  history: 0,
};
for (const t of DATASET.topics) topicCountBySubject[t.subject] += 1;

function latestEarlierReport(history: DiagnosticReport[], current: DiagnosticReport) {
  return history.filter((r) =>
    r.reportId !== current.reportId && r.entryTopicId === current.entryTopicId &&
    r.dataVersion === current.dataVersion && Date.parse(r.generatedAtIso) < Date.parse(current.generatedAtIso),
  ).sort((a, b) => Date.parse(b.generatedAtIso) - Date.parse(a.generatedAtIso))[0] ?? null;
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<ActiveRoute>('home');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('math');
  const [studyFocusTopicId, setStudyFocusTopicId] = useState<string | null>(null);

  const [activeSession, setActiveSession] = useState<DiagnosticSession | null>(() => {
    const saved = loadActiveSession();
    if (!saved) return null;
    // Drop sessions saved under an older dataset whose topics were renamed or split
    // (question ids are checked once the question bank has loaded, see effect below).
    const topicIds = new Set(DATASET.topics.map((t) => t.id));
    const stillValid =
      topicIds.has(saved.entryTopicId) &&
      Object.keys(saved.nodeStates).every((id) => topicIds.has(id));
    if (!stillValid) {
      saveActiveSession(null);
      return null;
    }
    return saved;
  });
  const [savedReports, setSavedReports] = useState<DiagnosticReport[]>(() => loadSavedReports());
  const [currentReport, setCurrentReport] = useState<DiagnosticReport | null>(
    () => loadSavedReports()[0] ?? null,
  );
  const [explorerColorMode, setExplorerColorMode] = useState<'verify' | 'mastery'>('verify');
  const [loadNotice, setLoadNotice] = useState<string | null>(null);

  // A resumed session may point at a question that no longer exists in this dataset version.
  const resumedSessionId = activeSession?.sessionId;
  useEffect(() => {
    if (!activeSession) return;
    const session = activeSession;
    ensureQuestionsLoaded(subjectsForDiagnosis(session.entryTopicId))
      .then(() => {
        const ids = new Set(DATASET.questions.map((q) => q.id));
        if (session.currentQuestionId && !ids.has(session.currentQuestionId)) {
          saveActiveSession(null);
          setActiveSession((cur) => (cur?.sessionId === session.sessionId ? null : cur));
        }
      })
      .catch(() => {
        // Offline: keep the session; the quiz view shows a retry notice.
      });
    // Only re-check when a different session is resumed, not on every answer.
  }, [resumedSessionId]);

  // Warm the current subject's question chunk in the background after first paint.
  useEffect(() => {
    const prefetch = () => void ensureSubjectsLoaded([selectedSubject]).catch(() => undefined);
    // Safari has no requestIdleCallback; fall back to a short delay.
    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(prefetch, { timeout: 4000 });
      return () => window.cancelIdleCallback(handle);
    }
    const timer = setTimeout(prefetch, 1500);
    return () => clearTimeout(timer);
  }, [selectedSubject]);

  const handleStartDiagnosis = async (entryTopicId: string, target?: DiagnosticReport) => {
    const topicObj = DATASET.topics.find((t) => t.id === entryTopicId);
    if (topicObj) setSelectedSubject(topicObj.subject);

    setLoadNotice('正在加载题库…');
    try {
      // Questions + lessons are enough to start; explanation texts keep loading in the background.
      await ensureQuestionsLoaded(subjectsForDiagnosis(entryTopicId));
    } catch {
      setLoadNotice('这次题目没加载出来。可以再试一次。');
      return;
    }
    setLoadNotice(null);

    // Questions the child has already seen are rotated out, so a retest is not a memory test.
    const exposure = loadQuestionExposure();
    const seenIds = target ? reportQuestionIds(target, loadRemediationProgress(target.reportId)) : [];
    for (const id of seenIds) exposure[id] ??= 1;
    const session = createDiagnosticSession(
      DATASET,
      entryTopicId,
      target ? { maxQuestions: 2 } : {},
      undefined,
      exposure,
    );
    if (target) {
      session.targetedRetest = {
        reportId: target.reportId, generatedAtIso: target.generatedAtIso,
        dataVersion: target.dataVersion, pending: pendingChecks(target.comparison), seenIds,
      };
    }
    setActiveSession(session);
    saveActiveSession(session);
    setRoute('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canContinueSession = activeSession?.dataVersion === DATASET.manifest.data_version;

  const handleResume = async () => {
    if (!activeSession) return;
    if (!canContinueSession) {
      await handleStartDiagnosis(activeSession.entryTopicId);
      return;
    }
    try {
      await ensureQuestionsLoaded(subjectsForDiagnosis(activeSession.entryTopicId));
      const resumed = resumeDiagnosticSession(DATASET, activeSession, loadQuestionExposure());
      setActiveSession(resumed);
      saveActiveSession(resumed);
      setLoadNotice(null);
      setRoute('quiz');
    } catch {
      setLoadNotice('没能恢复上次进度。可以重试，或重新选一节。');
    }
  };

  const handleOpenTopicStudy = (topicId: string) => {
    const topicObj = DATASET.topics.find((t) => t.id === topicId);
    if (topicObj) setSelectedSubject(topicObj.subject);
    setStudyFocusTopicId(topicId);
    setRoute('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswerSubmit = async (submission: AnswerSubmission, answerRevealed = false) => {
    if (!activeSession) return;
    const nextSession = submitDiagnosticAnswer(DATASET, activeSession, submission);
    const recordSubmittedQuestion = () => {
      if (!answerRevealed && activeSession.currentQuestionId) {
        recordQuestionExposure([activeSession.currentQuestionId]);
      }
    };

    if (nextSession.status === 'completed') {
      // The report embeds every explanation (it is saved and exported as a self-contained file), so
      // wait for the explanation texts — normally downloaded long before the last answer.
      const subjects = subjectsForDiagnosis(nextSession.entryTopicId);
      if (!subjects.every(isSubjectLoaded)) {
        setLoadNotice('正在生成报告卡…');
        try {
          await ensureSubjectsLoaded(subjects);
        } catch {
          // The last answer has not been committed, so submitting again does not count it twice.
          setLoadNotice('这次没加载出解析，报告还没生成。请再提交一次这道题。');
          return;
        }
        setLoadNotice(null);
      }
      recordSubmittedQuestion();
      const report = buildDiagnosticReport(DATASET, nextSession);
      const prior = latestEarlierReport(savedReports, report);
      if (prior && !report.comparison) {
        report.comparison = compareWithPreviousReport(prior, report) ?? undefined;
      }
      const updatedHistory = saveReportToHistory(report, savedReports);
      saveActiveSession(null);
      setActiveSession(null);
      setCurrentReport(report);
      setSavedReports(updatedHistory);
      setRoute('report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      recordSubmittedQuestion();
      setActiveSession(nextSession);
      saveActiveSession(nextSession);
    }
  };

  const handleImportReport = (rawJson: string) => {
    const { report: imported, remediationProgress } = parseImportedReportJson(rawJson);
    restoreQuestionExposure(imported, remediationProgress);
    const updatedHistory = saveReportToHistory(imported, savedReports);
    if (remediationProgress) saveRemediationProgress(imported.reportId, remediationProgress);
    setSavedReports(updatedHistory);
    setCurrentReport(imported);
    setRoute('report');
  };

  const previousReport = currentReport ? latestEarlierReport(savedReports, currentReport) : null;

  const handleClearAll = () => {
    clearAllLocalData();
    setActiveSession(null);
    setSavedReports([]);
    setCurrentReport(null);
    setRoute('home');
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Warm Plain-Language Privacy Top Strip */}
      <div className="bg-teal-950 px-4 py-1.5 text-center text-xs font-medium text-teal-100">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-teal-300" />
          无需注册或填写手机号。答题记录留在当前浏览器，不会上传。
        </span>
      </div>

      {/* Main Navigation Header */}
      <header className="z-30 border-b sm:sticky sm:top-0 border-stone-200/90 bg-[#faf8f4]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 sm:py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setRoute('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-900 text-sm font-black tracking-tighter text-white shadow-2xs">
              溯源
            </div>
            <div>
              <div className="text-base leading-none font-extrabold tracking-tight text-slate-900">
                RootTrace <span className="font-bold text-teal-800">中小学查漏补缺</span>
              </div>
              <div className="mt-0.5 hidden text-[11px] text-slate-500 sm:block">
                {VISIBLE_SUBJECT_IDS.map((s) => SUBJECT_META[s].name).join(' · ')}｜顺着知识链找到最早的卡点
              </div>
            </div>
          </button>

          {/* Phones: one swipeable row instead of two wrapped rows, so the question stays in view. */}
          <nav className="-mx-4 flex w-[calc(100%+2rem)] items-center gap-1 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:w-auto sm:flex-wrap sm:gap-1.5 sm:overflow-visible sm:px-0">
            <button
              type="button"
              onClick={() => {
                if (!canContinueSession) setRoute('home');
                else if (route !== 'quiz') void handleResume();
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                route === 'home' || route === 'quiz'
                  ? 'bg-teal-900 text-white'
                  : 'text-slate-700 hover:bg-stone-200/70'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              {canContinueSession ? '继续做题' : '选一节做个摸底'}
            </button>

            <button
              type="button"
              onClick={() => {
                setStudyFocusTopicId(null);
                setRoute('study');
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                route === 'study'
                  ? 'bg-teal-900 text-white'
                  : 'text-slate-700 hover:bg-stone-200/70'
              }`}
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              学讲义 · 看题库详解
            </button>

            <button
              type="button"
              disabled={!currentReport}
              onClick={() => currentReport && setRoute('report')}
              title={currentReport ? '查看诊断结论与补学顺序' : '完成一次测试后会自动生成报告卡'}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition disabled:cursor-not-allowed disabled:opacity-40 ${
                route === 'report'
                  ? 'bg-teal-900 text-white'
                  : 'text-slate-700 hover:bg-stone-200/70'
              }`}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              补学报告卡
            </button>

            <button
              type="button"
              onClick={() => {
                setExplorerColorMode('verify');
                setRoute('explorer');
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${
                route === 'explorer'
                  ? 'bg-teal-900 text-white'
                  : 'text-slate-700 hover:bg-stone-200/70'
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              知识关系地图
            </button>

            <button
              type="button"
              onClick={() => setRoute('feedback')}
              className={`inline-flex shrink-0 items-center gap-1 rounded-xl border border-stone-300 px-2.5 whitespace-nowrap py-1.5 text-xs font-medium transition ${
                route === 'feedback'
                  ? 'border-teal-900 bg-teal-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-stone-50'
              }`}
            >
              <MessageSquareWarning className="h-3.5 w-3.5" />
              错题反馈
            </button>
          </nav>
        </div>
      </header>

      {loadNotice && (
        <div className="fixed inset-x-0 top-20 z-40 mx-auto w-fit max-w-[90vw] rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-lg">
          {loadNotice}
          {!loadNotice.startsWith('正在') && (
            <button
              type="button"
              onClick={() => setLoadNotice(null)}
              className="ml-3 text-xs text-slate-500 underline"
            >
              知道了
            </button>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {route === 'home' && (
          <HomeView
            activeSession={activeSession}
            savedReports={savedReports}
            selectedSubject={selectedSubject}
            onSelectSubject={setSelectedSubject}
            onStartDiagnosis={handleStartDiagnosis}
            onOpenTopicStudy={handleOpenTopicStudy}
            onResumeSession={handleResume}
            onDiscardSession={() => {
              saveActiveSession(null);
              setActiveSession(null);
            }}
            onOpenReport={(rep) => {
              setCurrentReport(rep);
              setRoute('report');
            }}
            onImportReportText={handleImportReport}
            onClearAllLocal={handleClearAll}
          />
        )}

        {route === 'quiz' && activeSession && (
          <QuestionBankGate subjects={subjectsForDiagnosis(activeSession.entryTopicId)} questionsOnly>
            <QuizView
              session={activeSession}
              onSubmitAnswer={handleAnswerSubmit}
              onPauseAndExit={() => setRoute('home')}
            />
          </QuestionBankGate>
        )}

        {route === 'study' && (
          <StudyCenterView
            initialSubject={selectedSubject}
            initialTopicId={studyFocusTopicId}
            onStartDiagnosisAt={handleStartDiagnosis}
          />
        )}

        {route === 'report' && currentReport && (
          <QuestionBankGate subjects={subjectsForDiagnosis(currentReport.entryTopicId)}>
            <ReportCardView
              key={currentReport.reportId}
              report={currentReport}
              previousReport={previousReport}
              onStartNew={() => setRoute('home')}
              onRetestTopic={handleStartDiagnosis}
              onTargetedRetest={(id) => handleStartDiagnosis(id, currentReport)}
              onOpenStudyTopic={handleOpenTopicStudy}
              onOpenExplorerWithReport={() => {
                if (currentReport.subject) setSelectedSubject(currentReport.subject);
                setExplorerColorMode('mastery');
                setRoute('explorer');
              }}
            />
          </QuestionBankGate>
        )}

        {route === 'explorer' && (
          <GraphExplorerView
            latestReport={currentReport}
            initialSubject={selectedSubject}
            initialColorMode={explorerColorMode}
            onStartDiagnosisAt={handleStartDiagnosis}
            onOpenStudyTopic={handleOpenTopicStudy}
          />
        )}

        {route === 'feedback' && <FeedbackView />}
      </main>

      {/* Friendly Footer */}
      <footer className="border-t border-stone-200 bg-white py-5 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <div>
            <strong>RootTrace 溯源诊断</strong> · 公益开源的中小学查漏补缺工具（无广告 · 免费 · 不收集个人信息）
          </div>
          <div className="flex items-center gap-3">
            <span>
              当前题库：
              {VISIBLE_SUBJECT_IDS.map(
                (s) => `${SUBJECT_META[s].name} ${topicCountBySubject[s]} 讲`,
              ).join(' · ')}
              （共 {QUESTION_INDEX.total} 题，每题附详解）
            </span>
            <a
              href={REPO_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-slate-800"
            >
              开源代码仓库
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
