import React, { useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  PlayCircle,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type { SubjectId, Topic } from '../../schema/index.ts';
import type { DiagnosticReport, DiagnosticSession } from '../../engine/index.ts';
import { isVerifyEligible } from '../../engine/index.ts';
import {
  DATASET,
  MODULE_META,
  SUBJECT_META,
  VERIFY_STATUS_META,
  VISIBLE_SUBJECT_IDS,
} from '../dataset.ts';
import { countPassedSteps, loadRemediationProgress } from '../storage.ts';
import { QUESTION_INDEX } from '../questionBank.ts';

interface HomeViewProps {
  activeSession: DiagnosticSession | null;
  savedReports: DiagnosticReport[];
  selectedSubject: SubjectId;
  onSelectSubject: (subject: SubjectId) => void;
  onStartDiagnosis: (entryTopicId: string) => void;
  onOpenTopicStudy: (topicId: string) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onOpenReport: (report: DiagnosticReport) => void;
  onImportReportText: (jsonText: string) => void;
  onClearAllLocal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  activeSession,
  savedReports,
  selectedSubject,
  onSelectSubject,
  onStartDiagnosis,
  onOpenTopicStudy,
  onResumeSession,
  onDiscardSession,
  onOpenReport,
  onImportReportText,
  onClearAllLocal,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);

  const subMeta = SUBJECT_META[selectedSubject];
  const activeEntryTopic = activeSession
    ? DATASET.topics.find((t) => t.id === activeSession.entryTopicId)
    : null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      onImportReportText(text);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : '读取诊断备份文件失败');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-7">
      {/* Warm Plain-Language Hero */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-teal-800">
          <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1">
            {VISIBLE_SUBJECT_IDS.map((s) => SUBJECT_META[s].name).join(' · ')}{' '}
            {VISIBLE_SUBJECT_IDS.length} 科查漏补缺
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-slate-600">
            共 {DATASET.topics.length} 个核心知识点 · {QUESTION_INDEX.total} 道题（每题附详解）
          </span>
        </div>

        <h1 className="mt-3.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          孩子新课总出错，先别急着罚抄、重刷整章——花 8 分钟找到“最早卡壳的那一步”。
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          很多初中题做不对，根源其实在一两年前的某个小基础上（比如一次函数学不好，可能是五年级的通分没练熟；从句总错，可能是小学没分清 be 动词和助动词 do）。我们顺着知识链一层层往下查，帮孩子找到真正的薄弱点，再配上<strong>一分钟大白话讲义 + 每题分步详解</strong>，缺哪补哪，不走弯路。
        </p>

        {/* Subject Switcher Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-100 pt-5">
          <span className="text-xs font-bold text-slate-600">第一步 · 选择学科：</span>
          {VISIBLE_SUBJECT_IDS.map((subId) => {
            const s = SUBJECT_META[subId];
            const isSelected = selectedSubject === subId;
            return (
              <button
                key={subId}
                type="button"
                onClick={() => onSelectSubject(subId)}
                className={`rounded-xl border px-5 py-2.5 text-sm font-bold transition ${
                  isSelected
                    ? s.activeTabClass
                    : 'border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100'
                }`}
              >
                {s.name}
                <span className="ml-1.5 text-xs font-normal opacity-85">（{s.subtitle}）</span>
              </button>
            );
          })}
        </div>

        {/* Subject Pain Point + Recommended 1-Click Entry Buttons */}
        <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50/80 p-4">
          <p className="text-xs font-medium text-slate-700 sm:text-sm">{subMeta.heroPainPoint}</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {subMeta.recommendedEntryIds.map((rec, i) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onStartDiagnosis(rec.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-2xs transition sm:text-sm ${
                  i === 0
                    ? 'bg-teal-800 text-white hover:bg-teal-900'
                    : 'border border-teal-700/30 bg-white text-teal-900 hover:bg-teal-50'
                }`}
              >
                <PlayCircle className="h-4 w-4 shrink-0" />
                {rec.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Guide: How Parents Use It & How Kids Learn */}
      <section className="rounded-2xl border border-amber-200/90 bg-amber-50/40 p-5 sm:p-6">
        <button
          type="button"
          onClick={() => setShowOnboarding((v) => !v)}
          className="flex w-full items-center justify-between text-left"
        >
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-amber-700" />
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              家长必读：怎么带孩子用效果最好？
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
            {showOnboarding ? (
              <>
                收起指南 <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                展开使用指南 <ChevronDown className="h-4 w-4" />
              </>
            )}
          </span>
        </button>

        {showOnboarding && (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {/* Guide for Parents */}
            <div className="space-y-2.5 rounded-xl border border-amber-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                <HeartHandshake className="h-4 w-4 text-amber-700" />
                给家长的「三步省心用法」
              </div>
              <ol className="list-decimal space-y-2 pl-5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <li>
                  <strong>怎么选起点：</strong>看孩子最近作业或小测哪一节错得最多，就在下方点那一节右侧的<strong>「测这一节」</strong>；拿不准就点上面的推荐起点。
                </li>
                <li>
                  <strong>孩子做题时（最关键）：</strong>请做到<strong>「不提示、不催促、不责备」</strong>。遇到不会的题，鼓励孩子放心点「这题不会，看答案解析」。如果您在旁边提醒、帮他做对了，系统会误以为他已经掌握，反而漏掉真正的薄弱点。
                </li>
                <li>
                  <strong>拿到报告卡后怎么补：</strong>别从最难的错题硬啃，照着报告卡排好的顺序，从<strong>「第 1 步（最底层的薄弱点）」</strong>开始。每天花 15 分钟陪孩子看一遍讲义，用讲义里的「陪练小妙招」问一句，再做对验收题就算过关。
                </li>
              </ol>
            </div>

            {/* Guide for Kids */}
            <div className="space-y-2.5 rounded-xl border border-teal-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-teal-900">
                <GraduationCap className="h-4 w-4 text-teal-700" />
                给孩子的「四步学习法」
              </div>
              <ol className="list-decimal space-y-2 pl-5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <li>
                  <strong>测试不是考试，不打分也不排名：</strong>会的认真做，没学过或忘了的直接点「这题不会，看答案解析」，不要瞎猜。每做完一题都能马上看到答案和解题思路。
                </li>
                <li>
                  <strong>先看「大白话原理」再做题：</strong>不用死背公式，每个知识点都有 1 分钟就能看懂的生活比喻和做题步骤。
                </li>
                <li>
                  <strong>盯住「底层核心理解」：</strong>看完解析最底下那句黄底提示，想想“这题到底考的是什么”，同类题就都会了。
                </li>
                <li>
                  <strong>当一回小老师：</strong>学完一节后，试着把这道题怎么想的讲给爸爸妈妈听——能讲明白，就说明真学会了。
                </li>
              </ol>
            </div>
          </div>
        )}
      </section>

      {/* Resume Unfinished Session Banner */}
      {activeSession && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <div>
            <div className="text-xs font-bold text-amber-900">上次还有一次测试没做完</div>
            <div className="mt-1 text-sm font-semibold text-slate-900">
              正在测：{SUBJECT_META[activeSession.subject]?.name ?? ''}「
              {activeEntryTopic?.name ?? activeSession.entryTopicId}」 · 已完成{' '}
              {activeSession.answers.length} 题
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onResumeSession}
              className="rounded-xl bg-amber-700 px-4 py-2 text-xs font-bold text-white hover:bg-amber-800"
            >
              接着上次继续做
            </button>
            <button
              type="button"
              onClick={onDiscardSession}
              className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-medium text-amber-900 hover:bg-amber-100/50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              放弃进度，重新选
            </button>
          </div>
        </section>
      )}

      {/* Chapter & Topic Cards for Selected Subject */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            第二步 · 选一节：点「测这一节」找漏洞，或点「学讲义」直接看讲解和题目
          </h2>
          <p className="text-xs text-slate-500">
            当前显示：{subMeta.name}全部章节
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {subMeta.modules.map((mod) => {
            const meta = MODULE_META[mod];
            const modTopics = DATASET.topics.filter((t) => t.module === mod);

            return (
              <div
                key={mod}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div>
                    <span
                      className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                    >
                      {meta.stageLabel}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-slate-900">{meta.title}</h3>
                  </div>
                  <span className="text-xs text-slate-400">共 {modTopics.length} 节</span>
                </div>

                <ul className="mt-3 divide-y divide-stone-100">
                  {modTopics.map((topic: Topic) => {
                    const eligible = isVerifyEligible(topic.verify.status, false);

                    return (
                      <li
                        key={topic.id}
                        className="flex flex-wrap items-center justify-between gap-2.5 py-3 first:pt-1 last:pb-0"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-slate-900">{topic.name}</div>
                          <div className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                            {topic.stage}
                            {topic.grade}年级 · {topic.standard}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenTopicStudy(topic.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-stone-100"
                            title={`查看本节一分钟讲义、${QUESTION_INDEX.byTopic[topic.id] ?? 0} 道配套题及答案解析`}
                          >
                            <BookOpen className="h-3.5 w-3.5 text-teal-700" />
                            学讲义
                          </button>

                          {eligible ? (
                            <button
                              type="button"
                              onClick={() => onStartDiagnosis(topic.id)}
                              className="rounded-lg bg-teal-800 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-teal-900"
                            >
                              测这一节
                            </button>
                          ) : (
                            <span
                              title="这一节的题目还在等老师审核，审核通过后才能用来测试；现在可以先看讲义和题目"
                              className="rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600"
                            >
                              {VERIFY_STATUS_META[topic.verify.status].shortLabel} · 暂不能测
                            </span>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Local Reports History & Simple Backup Controls */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">历史诊断报告记录（仅保存在您当前设备）</h2>
            <p className="text-xs text-slate-500">
              可以随时打开以前的报告卡查看补学顺序，也可以导入备份文件，或一键清空本机全部记录。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-stone-50"
            >
              <Upload className="h-3.5 w-3.5" />
              导入报告备份文件
            </button>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50/60 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                清空本机记录
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllLocal();
                    setConfirmClear(false);
                  }}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  确定清空
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-slate-600"
                >
                  取消
                </button>
              </div>
            )}
          </div>
        </div>

        {importError && (
          <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {importError}
          </div>
        )}

        {savedReports.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-stone-200 py-6 text-center text-xs text-slate-400">
            还没有测过哦。在上方选一节，点「测这一节」，大约 8 分钟就能拿到报告。
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-stone-100">
            {savedReports.map((rep) => (
              <li
                key={rep.reportId}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
                    {rep.headline}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    学科：{SUBJECT_META[rep.subject ?? 'math']?.name ?? '数学'} · 起点：
                    {rep.entryTopicName} · 作答 {rep.stats.questionsAnswered} 题 ·{' '}
                    {rep.generatedAtIso.slice(0, 16).replace('T', ' ')}
                  </div>
                  {rep.remediationSteps.length > 0 && (
                    <div className="mt-1 text-xs font-semibold text-emerald-800">
                      补学进度：已过关{' '}
                      {countPassedSteps(rep, loadRemediationProgress(rep.reportId))} /{' '}
                      {rep.remediationSteps.length} 步
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenReport(rep)}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-stone-100"
                >
                  <FileText className="h-3.5 w-3.5" />
                  打开报告卡与补学方案
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
