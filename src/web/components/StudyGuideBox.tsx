import React from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, HeartHandshake } from 'lucide-react';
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
  return (
    <div className="space-y-3 rounded-2xl border border-teal-200/80 bg-teal-50/40 p-4 sm:p-5">
      <div className="flex items-center gap-2 text-sm font-bold text-teal-950">
        <BookOpen className="h-4 w-4 text-teal-700" />
        「{topicName}」一分钟轻松学懂讲义
      </div>

      {/* 1. Plain Concept */}
      <div className="rounded-xl bg-white p-3.5 text-xs leading-relaxed text-slate-700 border border-teal-100 sm:text-sm">
        <span className="font-bold text-teal-900">💡 大白话讲透原理：</span>
        <MathText text={studyGuide.concept_plain} />
      </div>

      {/* 2. Actionable Steps */}
      <div className="rounded-xl bg-white p-3.5 text-xs leading-relaxed text-slate-700 border border-stone-200/80 sm:text-sm">
        <div className="mb-1.5 flex items-center gap-1.5 font-bold text-slate-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          孩子做题下笔口诀（照着一步步来）：
        </div>
        <ol className="list-decimal space-y-1 pl-5">
          {studyGuide.steps.map((st, i) => (
            <li key={i}>
              <MathText text={st} />
            </li>
          ))}
        </ol>
      </div>

      {/* 3. Pitfall & Parent Coaching Tip */}
      <div className={`grid gap-2.5 ${compact ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950">
          <div className="flex items-center gap-1 font-bold text-amber-900">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-700" />
            最容易掉进去的坑：
          </div>
          <p className="mt-1">
            <MathText text={studyGuide.pitfall} />
          </p>
        </div>

        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs leading-relaxed text-indigo-950">
          <div className="flex items-center gap-1 font-bold text-indigo-900">
            <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-indigo-700" />
            家长不费妈陪练妙招：
          </div>
          <p className="mt-1">
            <MathText text={studyGuide.parent_tip} />
          </p>
        </div>
      </div>
    </div>
  );
};
