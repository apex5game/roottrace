import { describe, expect, it } from 'vitest';
import { reportAdviceForDisplay, reportAnswerLabelForDisplay } from '../src/engine/index.ts';

describe('older report copy', () => {
  it('updates only the fixed quick-answer suffix, leaving the submitted answer intact', () => {
    const original = '$7$（点选过快，可能靠猜）';
    expect(reportAnswerLabelForDisplay(original)).toBe('$7$（这题答得比较快。可以再做一道同类题，确认是否掌握。）');
    expect(reportAnswerLabelForDisplay('「可能靠猜」是孩子写在题里的原话')).toBe('「可能靠猜」是孩子写在题里的原话');
    expect(reportAnswerLabelForDisplay('$7$')).toBe('$7$');
    expect(original).toBe('$7$（点选过快，可能靠猜）');
  });

  it('updates the exact old family note without changing other advice', () => {
    expect(reportAdviceForDisplay('写给家长：一次小测试只看“眼下哪一步卡住了”，请不要拿结果给孩子贴“粗心”或“笨”的标签。'))
      .toBe('这次只看这几道题里的表现。想接着练，可以从报告里的建议开始。');
    expect(reportAdviceForDisplay('隔天换一道同类题。')).toBe('隔天换一道同类题。');
  });
});
