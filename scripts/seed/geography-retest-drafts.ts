import type { FillBlankQuestion } from '../../src/schema/index.ts';

/** Review copies only, deliberately not imported by build-dataset.ts.
 * The draft IDs do not replace the ordinary practices .3/.10 in the live bank.
 */
export const GEOGRAPHY_RETEST_DRAFTS = [
  {
    id: 'q.geog.maps-contour-topography.13',
    topic_id: 'geog.maps-contour-topography',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '根据这段图形描述来判断：从图下往上，三条等高线分别标着120米、140米、160米。它们在甲处都向图上方凸出。甲处是哪种地形部位？填两个字。',
    accepted_answers: ['山谷', '沟谷'],
    misconception_hint: '先看数字找出较高的一边，再看等高线的弯曲部分朝哪里。',
    solving_tip: '顺着等高线上的标高找出哪边海拔较高。只看图的上方或下方，并不能分辨山谷和山脊。',
    explanation:
      '①沿图从下往上，等高线上标的是120米、140米、160米，图上方海拔较高。\n' +
      '②三条等高线在甲处的弯曲部分都朝较高处凸出。\n' +
      '③等高线朝较高处凸出，这个部位是山谷。',
    pitfall_summary: '图上方不一定比下方海拔高。先看标高，确认哪边高，再去判断等高线朝哪边凸出。',
    core_understanding: '区分山谷和山脊，要看弯曲部分朝海拔较高还是较低的一边，不用按东南西北判断。',
    extension_tip: '标高顺序不变，等高线改成向图下方凸出，会是什么地形部位？（答：向较低处凸出，是山脊。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上《地形图的判读》书33页、PDF38页图2.10。标高向图上方增大；甲处等高线向较高处凸出，判为山谷。',
    },
    verify: { status: 'unverified', notes: '文字判读候选，待内容组比对 .2 题位与题目审核；未入库，不计复测证据。' },
  },
  {
    id: 'q.geog.weather-climate-types.13',
    topic_id: 'geog.weather-climate-types',
    role: 'practice',
    question_type: 'fill_blank',
    prompt:
      '某地位于北纬36°附近的大陆西岸。多年平均记录里，1月气温12℃、降水116毫米，7月气温27℃、降水7毫米。全年降水主要集中在11月至次年2月。这里是什么气候？请写气候类型全名。',
    accepted_answers: ['地中海气候', '地中海式气候', '地中海型气候', '地中海氣候', '地中海式氣候', '地中海型氣候'],
    misconception_hint: '分开看气温和降水。哪几个月暖？雨水集中在什么时候？',
    solving_tip: '先用北半球的位置确定冬夏，再分别比较气温和降水，最后把两个季节的特点合起来。',
    explanation:
      '①这里在北半球。1月是冬季，12℃比较温和；7月是夏季，27℃比较热。\n' +
      '②降水主要集中在冬季前后。夏季的7月只有7毫米降水，比冬季少得多。\n' +
      '③这里冬季温和多雨，夏季炎热干燥，又位于中纬度的大陆西岸，是地中海气候。',
    pitfall_summary: '别只看夏天热不热。区分气候时，还要比较雨水是集中在夏天、集中在冬天，还是各月差不多。',
    core_understanding: '先说出各季的冷热和干湿，再结合地理位置判断气候类型；题里的数据是多年平均值。',
    extension_tip: '当地某年7月罕见地下了几场雨，会改变题目的答案吗？（答：不会。几场雨是天气，气候看多年的一般情况。）',
    math_check: {
      kind: 'rule_verified',
      rule_note: '七上《世界的气候》书84–86页、PDF89–91页：先看气温、再比较降水、最后综合。该地夏干冬雨，结合大陆西岸位置；图4.24正式名称为地中海气候。',
    },
    verify: { status: 'unverified', notes: '文字资料判读候选，待内容组比对 .2 题位与题目审核；未入库，不计复测证据。' },
  },
] satisfies FillBlankQuestion[];
