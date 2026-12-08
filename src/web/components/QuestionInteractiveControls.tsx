import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Delete, RotateCcw } from 'lucide-react';
import {
  parseStudentRational,
  type ChoiceKey,
  type Question,
} from '../../schema/index.ts';
import type { AnswerSubmission } from '../../engine/index.ts';
import { MathText } from './MathText.tsx';

interface QuestionInteractiveControlsProps {
  question: Question;
  topicId: string;
  disabled?: boolean;
  submitLabel?: string;
  getResponseMs: () => number;
  onSubmit: (submission: AnswerSubmission) => void;
  extraLeftActions?: React.ReactNode;
}

export const QuestionInteractiveControls: React.FC<QuestionInteractiveControlsProps> = ({
  question,
  topicId,
  disabled = false,
  submitLabel = '提交答案',
  getResponseMs,
  onSubmit,
  extraLeftActions,
}) => {
  const [selectedChoice, setSelectedChoice] = useState<ChoiceKey | null>(null);
  const [selectedMulti, setSelectedMulti] = useState<ChoiceKey[]>([]);
  const [numericInput, setNumericInput] = useState('');
  const [blankInput, setBlankInput] = useState('');
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [pairMap, setPairMap] = useState<Record<string, string>>({});
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);
  const [spotStepId, setSpotStepId] = useState<string | null>(null);
  const [spotCorrection, setSpotCorrection] = useState<ChoiceKey | null>(null);
  const [unsimplifiedWarned, setUnsimplifiedWarned] = useState(false);

  useEffect(() => {
    setSelectedChoice(null);
    setSelectedMulti([]);
    setNumericInput('');
    setBlankInput('');
    setSelectedBool(null);
    setPairMap({});
    setSpotStepId(null);
    setSpotCorrection(null);
    setUnsimplifiedWarned(false);
    if (question.question_type === 'step_order') {
      setOrderedIds(question.items.map((it) => it.id));
    } else {
      setOrderedIds([]);
    }
    if (question.question_type === 'match_pairs') {
      setActiveLeftId(question.left_items[0]?.id ?? null);
    } else {
      setActiveLeftId(null);
    }
  }, [question]);

  const parsedPreview =
    question.question_type === 'numeric_or_fraction'
      ? parseStudentRational(numericInput)
      : null;

  const toggleMultiOption = (key: ChoiceKey) => {
    if (disabled) return;
    setSelectedMulti((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const moveStepItem = (idx: number, dir: -1 | 1) => {
    if (disabled) return;
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= orderedIds.length) return;
    setOrderedIds((prev) => {
      const copy = [...prev];
      const tmp = copy[idx];
      copy[idx] = copy[targetIdx];
      copy[targetIdx] = tmp;
      return copy;
    });
  };

  const handleKeypadPress = (token: string) => {
    if (disabled) return;
    setUnsimplifiedWarned(false);
    if (token === 'BACKSPACE') {
      setNumericInput((prev) => prev.slice(0, -1));
    } else if (token === 'CLEAR') {
      setNumericInput('');
    } else {
      setNumericInput((prev) => (prev + token).slice(0, 18));
    }
  };

  const canSubmit = (() => {
    if (disabled) return false;
    switch (question.question_type) {
      case 'choice':
        return selectedChoice !== null;
      case 'multi_choice':
        return selectedMulti.length >= 1;
      case 'numeric_or_fraction':
        return Boolean(numericInput.trim()) && parsedPreview !== null;
      case 'fill_blank':
        return Boolean(blankInput.trim());
      case 'true_false':
        return selectedBool !== null;
      case 'step_order':
        return orderedIds.length > 0;
      case 'match_pairs':
        return question.left_items.every((l) => Boolean(pairMap[l.id]));
      case 'error_spot':
        return spotStepId !== null && spotCorrection !== null;
    }
  })();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const responseMs = getResponseMs();

    switch (question.question_type) {
      case 'choice':
        onSubmit({ kind: 'choice', selectedOption: selectedChoice!, responseMs });
        return;
      case 'multi_choice':
        onSubmit({ kind: 'multi_choice', selectedOptions: selectedMulti, responseMs });
        return;
      case 'numeric_or_fraction': {
        if (
          topicId !== 'frac.basic-property-simplify' &&
          (question.require_simplified ?? true) &&
          parsedPreview &&
          !parsedPreview.isCanonicalSimplified &&
          !unsimplifiedWarned
        ) {
          setUnsimplifiedWarned(true);
          return;
        }
        onSubmit({ kind: 'numeric', rawInput: numericInput.trim(), responseMs });
        return;
      }
      case 'fill_blank':
        onSubmit({ kind: 'fill_blank', rawInput: blankInput.trim(), responseMs });
        return;
      case 'true_false':
        onSubmit({ kind: 'true_false', selectedBoolean: selectedBool!, responseMs });
        return;
      case 'step_order':
        onSubmit({ kind: 'step_order', orderedIds, responseMs });
        return;
      case 'match_pairs':
        onSubmit({
          kind: 'match_pairs',
          pairs: question.left_items.map((l) => ({
            left_id: l.id,
            right_id: pairMap[l.id],
          })),
          responseMs,
        });
        return;
      case 'error_spot':
        onSubmit({
          kind: 'error_spot',
          selectedStepId: spotStepId!,
          selectedCorrection: spotCorrection!,
          responseMs,
        });
        return;
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {/* 1. Single Choice */}
      {question.question_type === 'choice' && (
        <div className="grid gap-2.5">
          {question.options.map((opt) => {
            const isSelected = selectedChoice === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                disabled={disabled}
                onClick={() => setSelectedChoice(opt.key)}
                className={`flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-teal-700 bg-teal-50/90 ring-2 ring-teal-700/20'
                    : 'border-stone-200 bg-stone-50/40 hover:border-stone-300 hover:bg-stone-50'
                } disabled:cursor-default`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isSelected
                      ? 'bg-teal-800 text-white'
                      : 'border border-stone-300 bg-white text-slate-700'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="text-sm font-medium text-slate-900 sm:text-base">
                  <MathText text={opt.label} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Multi Choice */}
      {question.question_type === 'multi_choice' && (
        <div className="space-y-2">
          <div className="text-xs font-semibold text-indigo-800">
            【多选题】本题有 2 个或以上正确选项，请把所有正确的都勾上：
          </div>
          <div className="grid gap-2.5">
            {question.options.map((opt) => {
              const isChecked = selectedMulti.includes(opt.key);
              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleMultiOption(opt.key)}
                  className={`flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition ${
                    isChecked
                      ? 'border-indigo-700 bg-indigo-50/90 ring-2 ring-indigo-700/20'
                      : 'border-stone-200 bg-stone-50/40 hover:border-stone-300 hover:bg-stone-50'
                  } disabled:cursor-default`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                      isChecked
                        ? 'bg-indigo-700 text-white'
                        : 'border border-stone-300 bg-white text-slate-700'
                    }`}
                  >
                    {isChecked ? '✓' : opt.key}
                  </span>
                  <span className="text-sm font-medium text-slate-900 sm:text-base">
                    <MathText text={opt.label} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Numeric or Fraction */}
      {question.question_type === 'numeric_or_fraction' && (
        <div className="space-y-3.5">
          <div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                disabled={disabled}
                value={numericInput}
                onChange={(e) => {
                  setUnsimplifiedWarned(false);
                  setNumericInput(e.target.value);
                }}
                placeholder={question.input_hint ?? '输入数字或最简分数（如 -3/4）'}
                className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none disabled:bg-stone-100"
              />
              {question.unit && (
                <span className="shrink-0 rounded-lg bg-stone-100 px-3 py-2.5 text-sm font-semibold text-slate-700">
                  {question.unit}
                </span>
              )}
            </div>

            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>{question.input_hint ?? '支持整数、小数、负号 - 与分数线 /（例：3/4）'}</span>
              {numericInput.trim() && (
                <span>
                  您的输入识别为：
                  {parsedPreview ? (
                    <strong className="ml-1 text-teal-800">
                      <MathText
                        text={
                          parsedPreview.value.den === 1n
                            ? `$${parsedPreview.value.num}$`
                            : `$${parsedPreview.value.num < 0n ? '-' : ''}\\frac{${
                                parsedPreview.value.num < 0n
                                  ? -parsedPreview.value.num
                                  : parsedPreview.value.num
                              }}{${parsedPreview.value.den}}$`
                        }
                      />
                    </strong>
                  ) : (
                    <span className="ml-1 text-rose-600">请填纯数字或分数如 3/4</span>
                  )}
                </span>
              )}
            </div>
          </div>

          {unsimplifiedWarned && parsedPreview && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              小提示：这个分数还能继续约分化简哦！建议约成最简分数再交；若确定就这样交，再点一次「{submitLabel}」即可。
            </div>
          )}

          {!disabled && (
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3">
              <div className="mb-2 text-[11px] font-medium text-slate-500">
                手机/平板点按数字板（点 <code>/ 分数线</code> 可输入几分之几）：
              </div>
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {['7', '8', '9', '-', '/'].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleKeypadPress(k)}
                    className={`rounded-lg border py-2 text-xs font-semibold shadow-2xs sm:text-sm ${
                      k === '-' || k === '/'
                        ? 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
                        : 'border-stone-200 bg-white text-slate-800 hover:bg-stone-100'
                    }`}
                  >
                    {k === '/' ? '/ 分数线' : k === '-' ? '− 负号' : k}
                  </button>
                ))}
                {['4', '5', '6', '0', '.'].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleKeypadPress(k)}
                    className="rounded-lg border border-stone-200 bg-white py-2 text-sm font-semibold text-slate-800 shadow-2xs hover:bg-stone-100"
                  >
                    {k}
                  </button>
                ))}
                {['1', '2', '3'].map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleKeypadPress(k)}
                    className="rounded-lg border border-stone-200 bg-white py-2 text-sm font-semibold text-slate-800 shadow-2xs hover:bg-stone-100"
                  >
                    {k}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleKeypadPress('BACKSPACE')}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-stone-300 bg-white py-2 text-xs font-medium text-slate-700 hover:bg-stone-100"
                >
                  <Delete className="h-3.5 w-3.5" />
                  删一字
                </button>
                <button
                  type="button"
                  onClick={() => handleKeypadPress('CLEAR')}
                  className="rounded-lg border border-stone-300 bg-white py-2 text-xs font-medium text-slate-700 hover:bg-stone-100"
                >
                  重填
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Fill in the Blank */}
      {question.question_type === 'fill_blank' && (
        <div>
          <input
            type="text"
            disabled={disabled}
            value={blankInput}
            onChange={(e) => setBlankInput(e.target.value)}
            placeholder={question.placeholder ?? '请在此填写答案'}
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none disabled:bg-stone-100"
          />
        </div>
      )}

      {/* 5. True / False ("判断正误") */}
      {question.question_type === 'true_false' && (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={disabled}
            onClick={() => setSelectedBool(true)}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-4 font-bold transition ${
              selectedBool === true
                ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-600/20'
                : 'border-stone-200 bg-stone-50/50 text-slate-700 hover:bg-stone-100'
            }`}
          >
            <span className="text-lg">✓ 对（没毛病）</span>
            <span className="text-xs font-normal text-slate-500">这个说法或解法完全正确</span>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => setSelectedBool(false)}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-4 font-bold transition ${
              selectedBool === false
                ? 'border-rose-600 bg-rose-50 text-rose-900 ring-2 ring-rose-600/20'
                : 'border-stone-200 bg-stone-50/50 text-slate-700 hover:bg-stone-100'
            }`}
          >
            <span className="text-lg">✗ 错（掉坑了）</span>
            <span className="text-xs font-normal text-slate-500">里面藏着概念或计算漏洞</span>
          </button>
        </div>
      )}

      {/* 6. Step / Word Ordering */}
      {question.question_type === 'step_order' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span className="font-semibold text-teal-900">
              点击右侧「上移 / 下移」按钮，把卡片排成正确的先后顺序：
            </span>
            {!disabled && (
              <button
                type="button"
                onClick={() => setOrderedIds(question.items.map((it) => it.id))}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800"
              >
                <RotateCcw className="h-3 w-3" /> 恢复初始顺序
              </button>
            )}
          </div>

          <div className="space-y-2">
            {orderedIds.map((id, index) => {
              const item = question.items.find((it) => it.id === id);
              if (!item) return null;
              return (
                <div
                  key={id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-300 bg-white p-3 shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-800 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-900">
                      <MathText text={item.label} />
                    </span>
                  </div>

                  {!disabled && (
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveStepItem(index, -1)}
                        className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-stone-100 disabled:opacity-30"
                        title="往上挪一步"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={index === orderedIds.length - 1}
                        onClick={() => moveStepItem(index, 1)}
                        className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-stone-100 disabled:opacity-30"
                        title="往下挪一步"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. Pair Matching ("配对题") */}
      {question.question_type === 'match_pairs' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="font-semibold text-teal-900">
              【配对题】先点左侧编号条目，再点右侧对应答案完成配对（共 {question.left_items.length} 组）：
            </span>
            {!disabled && Object.keys(pairMap).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPairMap({});
                  setActiveLeftId(question.left_items[0]?.id ?? null);
                }}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800"
              >
                <RotateCcw className="h-3 w-3" /> 清空重配
              </button>
            )}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {/* Left Items */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-slate-500">左侧条目（点选当前要配对的一项）</div>
              {question.left_items.map((leftIt, idx) => {
                const isActive = activeLeftId === leftIt.id && !disabled;
                const pairedRightId = pairMap[leftIt.id];
                const pairedRightIdx = pairedRightId
                  ? question.right_options.findIndex((r) => r.id === pairedRightId)
                  : -1;
                const rightLetter = pairedRightIdx >= 0 ? String.fromCharCode(65 + pairedRightIdx) : null;

                return (
                  <button
                    key={leftIt.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setActiveLeftId(leftIt.id)}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-xl border p-3 text-left transition ${
                      isActive
                        ? 'border-teal-700 bg-teal-50/90 ring-2 ring-teal-700/20'
                        : pairedRightId
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-stone-200 bg-stone-50/40 hover:border-stone-300'
                    } disabled:cursor-default`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isActive || pairedRightId
                            ? 'bg-teal-800 text-white'
                            : 'border border-stone-300 bg-white text-slate-700'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-xs font-medium text-slate-900 sm:text-sm">
                        <MathText text={leftIt.label} />
                      </span>
                    </div>
                    {rightLetter ? (
                      <span className="shrink-0 rounded-md bg-emerald-700 px-2 py-0.5 text-xs font-bold text-white">
                        ⇔ {rightLetter}
                      </span>
                    ) : (
                      <span className="shrink-0 text-[11px] text-slate-400">待配对</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Options */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-slate-500">右侧选项（点一下与当前左侧条目配对）</div>
              {question.right_options.map((rightOpt, rIdx) => {
                const letter = String.fromCharCode(65 + rIdx);
                const ownerLeftId = Object.entries(pairMap).find(([, rid]) => rid === rightOpt.id)?.[0];
                const ownerLeftIdx = ownerLeftId
                  ? question.left_items.findIndex((l) => l.id === ownerLeftId)
                  : -1;

                return (
                  <button
                    key={rightOpt.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      const targetLeft =
                        activeLeftId ??
                        question.left_items.find((l) => !pairMap[l.id])?.id ??
                        question.left_items[0]?.id;
                      if (!targetLeft) return;

                      setPairMap((prev) => {
                        const next: Record<string, string> = {};
                        for (const [lid, rid] of Object.entries(prev)) {
                          if (rid !== rightOpt.id && lid !== targetLeft) {
                            next[lid] = rid;
                          }
                        }
                        next[targetLeft] = rightOpt.id;
                        const nextUnpaired = question.left_items.find((l) => !next[l.id]);
                        setActiveLeftId(nextUnpaired ? nextUnpaired.id : targetLeft);
                        return next;
                      });
                    }}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-xl border p-3 text-left transition ${
                      ownerLeftIdx >= 0
                        ? 'border-emerald-400 bg-emerald-50/70'
                        : 'border-stone-200 bg-white hover:border-teal-600 hover:bg-teal-50/30'
                    } disabled:cursor-default`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-stone-300 bg-stone-50 text-xs font-bold text-slate-700">
                        {letter}
                      </span>
                      <span className="text-xs font-medium text-slate-900 sm:text-sm">
                        <MathText text={rightOpt.label} />
                      </span>
                    </div>
                    {ownerLeftIdx >= 0 && (
                      <span className="shrink-0 rounded-md bg-teal-800 px-2 py-0.5 text-xs font-bold text-white">
                        已配 #{ownerLeftIdx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 8. Multi-step Error Spotting & Correction ("分步找错题") */}
      {question.question_type === 'error_spot' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-bold text-rose-900">
              【第一步 · 揪出病根】下面是某同学的分步过程，请点选<strong>最先出错</strong>的那一步：
            </div>
            <div className="grid gap-2">
              {question.steps.map((st, idx) => {
                const isPicked = spotStepId === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSpotStepId(st.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                      isPicked
                        ? 'border-rose-600 bg-rose-50/90 ring-2 ring-rose-600/20'
                        : 'border-stone-200 bg-stone-50/50 hover:border-stone-300 hover:bg-stone-50'
                    } disabled:cursor-default`}
                  >
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-bold ${
                        isPicked
                          ? 'bg-rose-700 text-white'
                          : 'border border-stone-300 bg-white text-slate-700'
                      }`}
                    >
                      第 {idx + 1} 步
                    </span>
                    <span className="text-xs font-medium text-slate-900 sm:text-sm">
                      <MathText text={st.label} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-teal-900">
              【第二步 · 正确订正】把上面最先出错的那一步改正，正确的写法应该是：
            </div>
            <div className="grid gap-2">
              {question.correction_options.map((opt) => {
                const isSelected = spotCorrection === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSpotCorrection(opt.key)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-teal-700 bg-teal-50/90 ring-2 ring-teal-700/20'
                        : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                    } disabled:cursor-default`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                        isSelected
                          ? 'bg-teal-800 text-white'
                          : 'border border-stone-300 bg-stone-50 text-slate-700'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="text-xs font-medium text-slate-900 sm:text-sm">
                      <MathText text={opt.label} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Action Footer */}
      {!disabled && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <div className="flex flex-wrap items-center gap-2">{extraLeftActions}</div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Check className="h-4 w-4" />
            {submitLabel}
          </button>
        </div>
      )}
    </form>
  );
};
