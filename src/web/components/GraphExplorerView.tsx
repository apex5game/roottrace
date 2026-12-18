import React, { useEffect, useMemo, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
import dagre from 'cytoscape-dagre';
import {
  ArrowDownUp,
  BookOpen,
  Eye,
  EyeOff,
  Maximize2,
  PlayCircle,
  Search,
} from 'lucide-react';
import type { ChainModule, SubjectId, Topic } from '../../schema/index.ts';
import { isVerifyEligible, type DiagnosticReport } from '../../engine/index.ts';
import {
  DATASET,
  MODULE_META,
  QUESTION_TYPE_LABELS,
  SUBJECT_META,
  VERIFY_STATUS_META,
  VISIBLE_SUBJECT_IDS,
} from '../dataset.ts';
import { MathDiagram } from './MathDiagram.tsx';
import { MathText } from './MathText.tsx';
import { QuestionSolutionCard } from './QuestionSolutionCard.tsx';
import { StudyGuideBox } from './StudyGuideBox.tsx';
import { QUESTION_INDEX, useQuestionBank } from '../questionBank.ts';
import { QuestionBankStatus } from './QuestionBankGate.tsx';

let dagreRegistered = false;
function ensureDagreRegistered() {
  if (!dagreRegistered) {
    cytoscape.use(dagre);
    dagreRegistered = true;
  }
}

interface GraphExplorerViewProps {
  latestReport: DiagnosticReport | null;
  initialSubject?: SubjectId;
  initialColorMode?: 'verify' | 'mastery';
  onStartDiagnosisAt: (topicId: string) => void;
  onOpenStudyTopic: (topicId: string) => void;
}

export const GraphExplorerView: React.FC<GraphExplorerViewProps> = ({
  latestReport,
  initialSubject = 'math',
  initialColorMode = 'verify',
  onStartDiagnosisAt,
  onOpenStudyTopic,
}) => {
  ensureDagreRegistered();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const cyRef = useRef<cytoscape.Core | null>(null);

  const [subject, setSubject] = useState<SubjectId>(
    latestReport?.subject ?? initialSubject,
  );
  const [colorMode, setColorMode] = useState<'verify' | 'mastery'>(
    latestReport ? initialColorMode : 'verify',
  );
  const [rankDir, setRankDir] = useState<'BT' | 'TB'>('BT');
  const [moduleFilter, setModuleFilter] = useState<ChainModule | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('func.intersection-application');
  const [showSampleAnswers, setShowSampleAnswers] = useState(true);

  const handleSubjectSwitch = (nextSub: SubjectId) => {
    setSubject(nextSub);
    setModuleFilter('all');
    const firstRec = SUBJECT_META[nextSub].recommendedEntryIds[0]?.id;
    const fallback = DATASET.topics.find((t) => t.subject === nextSub)?.id;
    if (firstRec || fallback) {
      setSelectedTopicId((firstRec ?? fallback)!);
    }
  };

  const filteredTopics = useMemo(() => {
    return DATASET.topics.filter((t) => {
      if (t.subject !== subject) return false;
      if (moduleFilter !== 'all' && t.module !== moduleFilter) return false;
      if (
        searchQuery.trim() &&
        !t.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [subject, moduleFilter, searchQuery]);

  const filteredTopicIds = useMemo(
    () => new Set(filteredTopics.map((t) => t.id)),
    [filteredTopics],
  );

  const reportNodeStatusMap = useMemo(() => {
    const map = new Map<string, { status: string; isRoot: boolean }>();
    if (!latestReport) return map;
    for (const n of latestReport.traceNodes) {
      map.set(n.topicId, { status: n.status, isRoot: n.isRootWeakness });
    }
    for (const id of latestReport.inferredMasteredTopicIds) {
      if (!map.has(id)) {
        map.set(id, { status: 'inferred_mastered', isRoot: false });
      }
    }
    return map;
  }, [latestReport]);

  const getNodeBgColor = (topic: Topic): string => {
    if (colorMode === 'mastery' && latestReport && latestReport.subject === subject) {
      const info = reportNodeStatusMap.get(topic.id);
      if (!info) return '#94a3b8';
      if (info.isRoot) return '#be123c';
      switch (info.status) {
        case 'weak':
          return '#e11d48';
        case 'inferred_affected':
          return '#fb7185';
        case 'unstable':
          return '#d97706';
        case 'mastered':
          return '#059669';
        case 'inferred_mastered':
          return '#0284c7';
        default:
          return '#94a3b8';
      }
    }
    // Warm module-aligned color when browsing knowledge map normally
    if (topic.stage === '小学') return '#059669';
    if (topic.grade <= 7) return '#0284c7';
    return '#0f766e';
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const elements: cytoscape.ElementDefinition[] = [];
    for (const t of filteredTopics) {
      elements.push({
        data: {
          id: t.id,
          label: `${t.grade}年级 · ${t.name}`,
          bgColor: getNodeBgColor(t),
        },
      });
    }

    for (const dep of DATASET.dependencies) {
      if (filteredTopicIds.has(dep.from) && filteredTopicIds.has(dep.to)) {
        elements.push({
          data: {
            id: `${dep.from}->${dep.to}`,
            source: dep.from,
            target: dep.to,
            strength: dep.probe_only ? 'probe' : dep.strength,
          },
        });
      }
    }

    const cy = cytoscape({
      container: containerRef.current,
      elements,
      minZoom: 0.28,
      maxZoom: 2.2,
      wheelSensitivity: 0.25,
      style: [
        {
          selector: 'node',
          style: {
            shape: 'round-rectangle',
            'background-color': 'data(bgColor)',
            label: 'data(label)',
            color: '#ffffff',
            'font-size': '11px',
            'font-weight': 600,
            'text-valign': 'center',
            'text-halign': 'center',
            'text-wrap': 'wrap',
            'text-max-width': '140px',
            padding: '10px',
            width: 'label',
            height: 'label',
            'border-width': 2,
            'border-color': '#ffffff',
          },
        },
        {
          selector: 'edge',
          style: {
            width: 2,
            'curve-style': 'bezier',
            'target-arrow-shape': 'triangle',
            'line-color': '#64748b',
            'target-arrow-color': '#64748b',
            'arrow-scale': 0.9,
          },
        },
        {
          selector: 'edge[strength = "soft"]',
          style: {
            'line-style': 'dashed',
            'line-color': '#94a3b8',
            'target-arrow-color': '#94a3b8',
            width: 1.5,
          },
        },
        {
          selector: 'edge[strength = "probe"]',
          style: { 'line-style': 'dotted', 'line-color': '#b45309', 'target-arrow-color': '#b45309' },
        },
        {
          selector: '.dimmed',
          style: { opacity: 0.2 },
        },
        {
          selector: 'node.selected-focus',
          style: {
            'border-width': 4,
            'border-color': '#0f172a',
          },
        },
        {
          selector: 'edge.chain-highlight',
          style: {
            width: 3,
            'line-color': '#0f766e',
            'target-arrow-color': '#0f766e',
          },
        },
      ],
      layout: {
        name: 'dagre',
        rankDir,
        nodeSep: 30,
        rankSep: 48,
        padding: 24,
      } as cytoscape.LayoutOptions,
    });

    cy.on('tap', 'node', (evt) => {
      setSelectedTopicId(evt.target.id());
    });

    cy.on('tap', (evt) => {
      if (evt.target === cy) {
        cy.elements().removeClass('dimmed selected-focus chain-highlight');
      }
    });

    cyRef.current = cy;

    return () => {
      cy.destroy();
      cyRef.current = null;
    };
  }, [filteredTopics, filteredTopicIds, rankDir, colorMode, latestReport, subject]);

  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;
    const node = cy.getElementById(selectedTopicId);
    cy.elements().removeClass('dimmed selected-focus chain-highlight');
    if (node && node.length > 0) {
      const predecessors = node.predecessors();
      const successors = node.successors();
      const connected = node.union(predecessors).union(successors);
      cy.elements().not(connected).addClass('dimmed');
      node.addClass('selected-focus');
      predecessors.edges().addClass('chain-highlight');
      successors.edges().addClass('chain-highlight');
    }
  }, [selectedTopicId, filteredTopics, rankDir, colorMode]);

  const selectedTopic = useMemo(() => {
    const found = DATASET.topics.find((t) => t.id === selectedTopicId && t.subject === subject);
    return found ?? filteredTopics[0] ?? DATASET.topics[0];
  }, [selectedTopicId, subject, filteredTopics]);

  const incomingEdges = useMemo(
    () => DATASET.dependencies.filter((d) => d.to === selectedTopic.id),
    [selectedTopic.id],
  );

  const outgoingEdges = useMemo(
    () => DATASET.dependencies.filter((d) => d.from === selectedTopic.id),
    [selectedTopic.id],
  );

  const bank = useQuestionBank([selectedTopic.subject]);
  const topicQuestions = useMemo(
    () => (bank.ready ? DATASET.questions.filter((q) => q.topic_id === selectedTopic.id) : []),
    [selectedTopic.id, bank.ready],
  );

  const canDiagnoseSelected = isVerifyEligible(selectedTopic.verify.status);

  return (
    <div className="space-y-4">
      {/* Plain-Language Explanation & Subject Toolbar */}
      <div className="space-y-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-bold text-slate-900">
              跨年级知识关系地图（点任意方框，看清“学这节之前要先会什么”）
            </h1>
            <p className="text-xs text-slate-500">
              左边地图可用滚轮缩放、拖拽；点击任意知识点，右边会显示它的<strong>一分钟讲义、前置基础原因及配套题答案详解</strong>。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {VISIBLE_SUBJECT_IDS.map((subId) => (
              <button
                key={subId}
                type="button"
                onClick={() => handleSubjectSwitch(subId)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                  subject === subId
                    ? SUBJECT_META[subId].activeTabClass
                    : 'border-stone-300 bg-stone-50 text-slate-700 hover:bg-stone-100'
                }`}
              >
                {SUBJECT_META[subId].name}地图
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3">
          <div className="flex max-w-full flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜知识点名称…"
                className="w-40 rounded-lg border border-stone-300 bg-stone-50 py-1.5 pr-3 pl-8 text-xs focus:border-teal-700 focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value as ChainModule | 'all')}
              className="max-w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="all">当前学科全部章节</option>
              {SUBJECT_META[subject].modules.map((m) => (
                <option key={m} value={m}>
                  {MODULE_META[m].title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-stone-300 bg-stone-100 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setColorMode('verify')}
                className={`rounded-md px-2.5 py-1 font-medium ${
                  colorMode === 'verify'
                    ? 'bg-white text-teal-900 shadow-2xs'
                    : 'text-slate-600'
                }`}
              >
                按学段年级着色
              </button>
              <button
                type="button"
                disabled={!latestReport || latestReport.subject !== subject}
                onClick={() => setColorMode('mastery')}
                title="做完该科一次测试后可切换查看薄弱与已掌握分布"
                className={`rounded-md px-2.5 py-1 font-medium disabled:opacity-40 ${
                  colorMode === 'mastery'
                    ? 'bg-white text-teal-900 shadow-2xs'
                    : 'text-slate-600'
                }`}
              >
                叠加刚才的测试结果
              </button>
            </div>

            <button
              type="button"
              onClick={() => setRankDir((d) => (d === 'BT' ? 'TB' : 'BT'))}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-stone-50"
            >
              <ArrowDownUp className="h-3.5 w-3.5" />
              {rankDir === 'BT' ? '低年级在下 → 高年级在上' : '高年级在上 → 低年级在下'}
            </button>

            <button
              type="button"
              onClick={() => cyRef.current?.fit(undefined, 24)}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-stone-50"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              全图居中
            </button>
          </div>
        </div>
      </div>

      {/* Split Canvas + Rich Node Inspector */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col rounded-2xl border border-stone-200 bg-white shadow-2xs lg:col-span-6">
          <div
            ref={containerRef}
            className="h-[600px] w-full rounded-t-2xl bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"
          />

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 px-4 py-2.5 text-[11px] text-slate-600">
            {colorMode === 'verify' ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" /> 小学地基
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-sky-600" /> 初中七年级衔接
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-teal-700" /> 初中八九年级进阶
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-rose-600" /> 需补漏洞
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-amber-600" /> 发挥不稳
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" /> 两题答对
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-xs bg-sky-600" /> 间接推断·未直接测
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 text-slate-500">
              <span>实线箭头 = 必会前置基础</span>
              <span>虚线箭头 = 辅助巩固基础</span>
              <span>点线箭头 = 需单独检查</span>
            </div>
          </div>
        </div>

        {/* Right Side Detailed Study & Question Inspector */}
        <aside className="max-h-[650px] space-y-4 overflow-y-auto rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs lg:col-span-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                    MODULE_META[selectedTopic.module].badgeClass
                  }`}
                >
                  {selectedTopic.stage} · {selectedTopic.grade}年级
                </span>
                <span
                  className={`rounded border px-2 py-0.5 text-[11px] font-medium ${
                    VERIFY_STATUS_META[selectedTopic.verify.status].badgeClass
                  }`}
                >
                  {VERIFY_STATUS_META[selectedTopic.verify.status].shortLabel}
                </span>
              </div>
              <h2 className="mt-2 text-lg font-bold text-slate-900">{selectedTopic.name}</h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenStudyTopic(selectedTopic.id)}
                className="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-stone-100"
              >
                <BookOpen className="h-3.5 w-3.5 text-teal-700" />
                学讲义·练题
              </button>
              <button
                type="button"
                disabled={!canDiagnoseSelected}
                onClick={() => onStartDiagnosisAt(selectedTopic.id)}
                className="inline-flex items-center gap-1 rounded-xl bg-teal-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-900 disabled:opacity-40"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                测这一节
              </button>
            </div>
          </div>

          {/* Embedded Micro-Lesson (downloaded with the subject's question chunk) */}
          {!bank.ready && !bank.error && (
            <div className="text-xs text-slate-500">正在加载本节讲义…</div>
          )}
          {selectedTopic.study_guide && (
            <StudyGuideBox
              topicName={selectedTopic.name}
              studyGuide={selectedTopic.study_guide}
              compact
            />
          )}

          {/* Direct Prerequisites */}
          <div className="space-y-2 border-t border-stone-100 pt-3">
            <h3 className="text-xs font-bold text-slate-900">
              学懂这节之前，要先会哪些基础？（点名称可直接跳过去）
            </h3>
            {incomingEdges.length === 0 ? (
              <p className="text-xs text-slate-400">这是本条知识链最底层的起点。</p>
            ) : (
              <ul className="space-y-2">
                {incomingEdges.map((edge) => {
                  const srcTopic = DATASET.topics.find((t) => t.id === edge.from);
                  return (
                    <li
                      key={`${edge.from}->${edge.to}`}
                      className="rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedTopicId(edge.from)}
                          className="font-bold text-teal-900 hover:underline"
                        >
                          ← {srcTopic?.grade}年级 · {srcTopic?.name ?? edge.from}
                        </button>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            edge.strength === 'hard'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {edge.probe_only ? '建议单独检查' : edge.strength === 'hard' ? '必会基础' : '辅助巩固'}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-600">{edge.dispute_note ?? edge.reason}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Direct Dependents */}
          {outgoingEdges.length > 0 && (
            <div className="space-y-2 border-t border-stone-100 pt-3">
              <h3 className="text-xs font-bold text-slate-900">这节学扎实后，会支撑后面的哪些章节？</h3>
              <div className="flex flex-wrap gap-1.5">
                {outgoingEdges.map((edge) => {
                  const dstTopic = DATASET.topics.find((t) => t.id === edge.to);
                  return (
                    <button
                      key={`${edge.from}->${edge.to}`}
                      type="button"
                      onClick={() => setSelectedTopicId(edge.to)}
                      className="rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-teal-700 hover:text-teal-900"
                    >
                      {dstTopic?.grade}年级·{dstTopic?.name ?? edge.to} →
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Attached Questions WITH Answers, Step-by-Step Solutions & Core Understanding */}
          <div className="space-y-3 border-t border-stone-100 pt-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-900">
                本节配套题目、标准答案与详解（共 {QUESTION_INDEX.byTopic[selectedTopic.id] ?? 0} 道）
              </h3>
              <button
                type="button"
                onClick={() => setShowSampleAnswers((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 hover:underline"
              >
                {showSampleAnswers ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> 隐藏答案先自测
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> 显示全部答案与详解
                  </>
                )}
              </button>
            </div>

            {!bank.ready && (
              <QuestionBankStatus subjects={[selectedTopic.subject]} state={bank} compact />
            )}

            {topicQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="space-y-2.5 rounded-xl border border-stone-200 bg-stone-50/50 p-3.5 text-xs"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-bold text-slate-700">第 {idx + 1} 题</span>
                  <span>{QUESTION_TYPE_LABELS[q.question_type]}</span>
                </div>
                <div className="text-sm font-medium text-slate-900">
                  <MathText text={q.prompt} />
                </div>
                {q.diagram && <MathDiagram diagram={q.diagram} />}

                {(q.question_type === 'choice' || q.question_type === 'multi_choice') && (
                  <div className="grid gap-1">
                    {q.options.map((opt) => (
                      <div key={opt.key} className="text-slate-700">
                        <strong>{opt.key}.</strong> <MathText text={opt.label} />
                      </div>
                    ))}
                  </div>
                )}

                {q.question_type === 'step_order' && (
                  <div className="grid gap-1">
                    {q.items.map((it) => (
                      <div key={it.id} className="text-slate-700">
                        • <MathText text={it.label} />
                      </div>
                    ))}
                  </div>
                )}

                {q.question_type === 'match_pairs' && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="space-y-1 text-slate-700">
                      {q.left_items.map((it, i) => (
                        <div key={it.id}>
                          <strong>{i + 1}.</strong> <MathText text={it.label} />
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1 text-slate-700">
                      {q.right_options.map((opt, i) => (
                        <div key={opt.id}>
                          <strong>{String.fromCharCode(65 + i)}.</strong>{' '}
                          <MathText text={opt.label} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {q.question_type === 'error_spot' && (
                  <div className="space-y-1.5 text-slate-700">
                    <div className="space-y-1">
                      {q.steps.map((st, i) => (
                        <div key={st.id}>
                          <strong>第 {i + 1} 步：</strong>
                          <MathText text={st.label} />
                        </div>
                      ))}
                    </div>
                    <div className="grid gap-1 border-t border-stone-200/70 pt-1.5">
                      {q.correction_options.map((opt) => (
                        <div key={opt.key}>
                          <strong>订正 {opt.key}.</strong> <MathText text={opt.label} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {showSampleAnswers && <QuestionSolutionCard question={q} recordReveal />}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
