import type { Question } from '../../src/schema/index.ts';

/** Visual self-study drafts, separate from this topic's 12 confirmed pack items. */
export const GEOGRAPHY_CONTOUR_PRACTICE: Question[] = [
  {
    id: 'q.geog.maps-contour-topography.14',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '图中甲处是哪种地形部位？填两个字。',
    diagram: { kind: 'contour_bends', elevations_m: [180, 200, 220], bends_to: 'right' },
    accepted_answers: ['山谷', '沟谷'],
    placeholder: '填地形部位',
    misconception_hint: '先比较三条等高线的标高，再看甲处的弯曲部分朝哪边凸。',
    solving_tip: '先找图上数字从哪边变大，再看线往哪边凸出。',
    explanation:
      '①三条等高线从左到右是 180 米、200 米、220 米，右边标高更高。甲在中间标着 200 米的那条线上。\n②甲处的等高线向右凸出，也就是向较高处凸出。甲处是山谷。',
    pitfall_summary: '要看线弯曲的部分凸向哪边，再去比较那边的标高。',
    core_understanding: '等高线向标高较高的一边凸出，是山谷的特征。',
    extension_tip: '图上相邻两条等高线的标高相差多少？（答：20 米。）',
    math_check: { kind: 'rule_verified', rule_note: '180 < 200 < 220；向右凸即向较高标高凸，判为山谷。' },
    verify: { status: 'unverified', notes: '原创局部等高线图；人教2024审定七上§2.2书33–34页/PDF38–39页，独立自学练习。' },
  },
  {
    id: 'q.geog.maps-contour-topography.15',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'fill_blank',
    prompt: '图中甲处是哪种地形部位？填两个字。',
    diagram: { kind: 'contour_bends', elevations_m: [320, 290, 260], bends_to: 'right' },
    accepted_answers: ['山脊'],
    placeholder: '填地形部位',
    misconception_hint: '甲处的线向哪边凸出？那一边的标高是多少？',
    solving_tip: '先找甲处的线往哪边凸出，再比较两边的标高。',
    explanation:
      '①三条等高线从左到右是 320 米、290 米、260 米，右边标高更低。甲在中间标着 290 米的那条线上。\n②甲处的等高线向右凸出，也就是向较低处凸出。甲处是山脊。',
    pitfall_summary: '不能只凭左凸或右凸判断。要结合标高，看凸出的一边是高还是低。',
    core_understanding: '等高线向标高较低的一边凸出，是山脊的特征。',
    extension_tip: '比较甲左右两侧的等高线，哪一条标高更高？（答：左侧标着 320 米的那条。）',
    math_check: { kind: 'rule_verified', rule_note: '320 > 290 > 260；向右凸即向较低标高凸，判为山脊。' },
    verify: { status: 'unverified', notes: '原创局部等高线图；人教2024审定七上§2.2书33–34页/PDF38–39页，独立自学练习。' },
  },
];
