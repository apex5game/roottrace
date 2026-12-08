import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  GitCompareArrows,
  HeartHandshake,
  MessageCircleQuestion,
  PencilLine,
} from 'lucide-react';
import type { StudyGuide } from '../../schema/index.ts';
import { MathText } from './MathText.tsx';

interface StudyGuideBoxProps {
  topicName: string;
  studyGuide: StudyGuide;
  compact?: boolean;
}

export const StudyGuideBox: React.FC<StudyGuideBoxProps> = ({
  topicName,
  studyGuide,
  compact = false,
}) => {
  const [openChecks, setOpenChecks] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-3 rounded-2xl border border-teal-200/80 bg-teal-50/40 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-teal-950">
        <span className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-teal-700" />
          「{topicName}」结构化自学教案
        </span>
        {!compact && (
          <span className="rounded-full bg-teal-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
            原理 · 口诀 · 步骤 · 例题 · 正误对比 · 自检
          </span>
        )}
      </div>

      {/* 1. Plain Concept */}
      <div className="rounded-xl border border-teal-100 bg-white p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
        <span className="font-bold text-teal-900">💡 大白话原理：</span>
        <MathText text={studyGuide.concept_plain} />
      </div>

      {/* 2. Core Rules / Formulas / Memory Rhymes */}
      {studyGuide.core_rules && studyGuide.core_rules.length > 0 && (
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5 text-xs leading-relaxed text-emerald-950 sm:text-sm">
          <div className="mb-1.5 flex items-center gap-1.5 font-bold text-emerald-900">
            <BookmarkCheck className="h-4 w-4 text-emerald-700" />
            核心公式与规则：
          </div>
          <ul className="list-disc space-y-1 pl-5">
            {studyGuide.core_rules.map((rule, idx) => (
              <li key={idx}>
                <MathText text={rule} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 3. Actionable Steps */}
      <div className="rounded-xl border border-stone-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
        <div className="mb-1.5 flex items-center gap-1.5 font-bold text-slate-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          标准做题步骤（照着一步步来）：
        </div>
        <ol className="list-decimal space-y-1 pl-5">
          {studyGuide.steps.map((st, i) => (
            <li key={i}>
              <MathText text={st} />
            </li>
          ))}
        </ol>
      </div>

      {/* 4. Worked Example */}
      {studyGuide.worked_example && (
        <div className="rounded-xl border border-sky-200/80 bg-white p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
          <div className="mb-1.5 flex items-center gap-1.5 font-bold text-sky-950">
            <PencilLine className="h-4 w-4 text-sky-600" />
            例题示范（照着步骤做一遍）：
          </div>
          <p className="rounded-lg bg-sky-50/70 px-3 py-2 text-slate-800">
            <MathText text={studyGuide.worked_example.problem} />
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {studyGuide.worked_example.walkthrough.map((st, i) => (
              <li key={i}>
                <MathText text={st} />
              </li>
            ))}
          </ol>
          <p className="mt-2 font-semibold text-sky-950">
            ✅ 答案：
            <MathText text={studyGuide.worked_example.answer} />
          </p>
        </div>
      )}

      {/* 5. Side-by-side Mistake Contrast */}
      {studyGuide.mistake_contrast && (
        <div className="rounded-xl border border-rose-200/80 bg-white p-3.5 text-xs leading-relaxed sm:text-sm">
          <div className="mb-2 flex items-center gap-1.5 font-bold text-slate-900">
            <GitCompareArrows className="h-4 w-4 text-rose-600" />
            错误写法与正确写法对比：
          </div>
          <div className={`grid gap-2 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
            <div className="rounded-lg border border-rose-200 bg-rose-50/70 px-3 py-2 text-rose-950">
              <div className="font-bold text-rose-800">❌ 常见错写：</div>
              <div className="mt-0.5">
                <MathText text={studyGuide.mistake_contrast.wrong} />
              </div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-emerald-950">
              <div className="font-bold text-emerald-800">✅ 正确写法：</div>
              <div className="mt-0.5">
                <MathText text={studyGuide.mistake_contrast.correct} />
              </div>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            <strong className="text-slate-800">🔎 错因点拨：</strong>
            <MathText text={studyGuide.mistake_contrast.analysis} />
          </p>
        </div>
      )}

      {/* 6. Pitfall & Parent Coaching Tip */}
      <div className={`grid gap-2.5 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950">
          <div className="flex items-center gap-1 font-bold text-amber-900">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-700" />
            最容易踩的坑：
          </div>
          <p className="mt-1">
            <MathText text={studyGuide.pitfall} />
          </p>
        </div>

        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs leading-relaxed text-indigo-950">
          <div className="flex items-center gap-1 font-bold text-indigo-900">
            <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-indigo-700" />
            家长陪练小妙招：
          </div>
          <p className="mt-1">
            <MathText text={studyGuide.parent_tip} />
          </p>
        </div>
      </div>

      {/* 7. Interactive Feynman Oral Self-Check (shown in full lesson view) */}
      {!compact && studyGuide.quick_checks && studyGuide.quick_checks.length > 0 && (
        <div className="rounded-xl border border-violet-200/90 bg-violet-50/50 p-3.5 text-xs leading-relaxed text-violet-950 sm:text-sm">
          <div className="mb-2 flex items-center gap-1.5 font-bold text-violet-900">
            <MessageCircleQuestion className="h-4 w-4 text-violet-700" />
            自我检查（先在心里答一遍，再点开核对）：
          </div>
          <div className="space-y-2">
            {studyGuide.quick_checks.map((qc, idx) => {
              const isOpen = Boolean(openChecks[idx]);
              return (
                <div
                  key={idx}
                  className="rounded-lg border border-violet-200/80 bg-white px-3 py-2.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenChecks((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="flex w-full items-start justify-between gap-2 text-left font-semibold text-slate-900"
                  >
                    <span>
                      自检 {idx + 1}：<MathText text={qc.question} />
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-bold text-violet-700">
                      {isOpen ? (
                        <>
                          收起 <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          看答案 <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="mt-2 border-t border-violet-100 pt-2 text-slate-700">
                      <strong className="text-violet-900">参考回答：</strong>
                      <MathText text={qc.answer} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
