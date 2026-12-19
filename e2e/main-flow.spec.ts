import { expect, test } from '@playwright/test';
import {
  ANSWERABLE_TYPES,
  TOPICS,
  fillAnswer,
  questionById,
  quizCard,
  remediationProgress,
  reportHeading,
  runDiagnosis,
  topicById,
  topicQuestions,
} from './helpers.ts';

/**
 * Grade-2 entry whose all-wrong diagnosis is short (4 questions → 2 remediation steps, root
 * 「100 以内加减法」), so the whole loop stays fast. Question selection is deterministic for a
 * fresh browser profile.
 */
const ENTRY_ID = 'num.mul-table-div-remainder';

test('direct confirmation needs two fresh slots and survives a JSON round trip', async ({ page }) => {
  const entry = topicById('geo.shapes-intro');
  const start = page.locator('li').filter({ hasText: entry.name }).getByRole('button', { name: '测这一节' });
  await page.goto('./');
  await start.click();
  await runDiagnosis(page, 'wrong');
  await page.getByRole('button', { name: '选一节做个摸底' }).click();
  await start.click();
  expect(await runDiagnosis(page, 'correct')).toEqual(['q.geo.shapes-intro.3', 'q.geo.shapes-intro.4']);
  await expect(page.getByText('本次直接复测通过：')).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: '下载备份' }).click();
  const backup = await (await download).path();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('input[type=file]').setInputFiles(backup);
  await expect(page.getByText('本次直接复测通过：')).toBeVisible();
  const restored = await page.evaluate(() => JSON.parse(localStorage.getItem('roottrace.question_exposure.v1') ?? '{}'));
  for (const suffix of [1, 2, 3, 4]) expect(restored['q.geo.shapes-intro.' + suffix]).toBe(1);
});

test('diagnose → report card → step retests → retest shows new questions and progress', async ({
  page,
}) => {
  const entry = topicById(ENTRY_ID);

  // 1. Home: pick the topic and start the diagnosis.
  await page.goto('./');
  const topicRow = page.locator('li').filter({ hasText: entry.name });
  await topicRow.getByRole('button', { name: '测这一节' }).click();

  // 2. Diagnosis: the child answers every question wrong.
  const firstRun = await runDiagnosis(page, 'wrong');
  expect(firstRun.length).toBeGreaterThan(0);
  expect(firstRun[0]).toMatch(new RegExp(`^q\\.${ENTRY_ID.replace('.', '\\.')}\\.`));

  // 3. Report card: remediation steps with an embedded retest box each.
  await expect(page.getByRole('heading', { name: /补学行动清单/ })).toBeVisible();
  const boxes = page.locator('[data-retest-topic-id]');
  const totalSteps = await boxes.count();
  expect(totalSteps).toBeGreaterThanOrEqual(2);
  await expect(remediationProgress(page)).toHaveText(`补学进度：已过关 0 / ${totalSteps} 步`);
  const seen = new Set(firstRun);

  // Each step embeds its lesson (copied into the report from the lazily loaded subject chunk).
  // Step 1's lesson starts expanded; the others are collapsed behind a toggle.
  await expect(page.getByText('💡 大白话原理：')).toHaveCount(1);
  const lessonToggles = page.getByRole('button', { name: /展开看「孩子一分钟怎么学懂/ });
  await expect(lessonToggles).toHaveCount(totalSteps - 1);
  await lessonToggles.first().click();
  await expect(page.getByText('💡 大白话原理：')).toHaveCount(2);

  // 4. Step 1: answer wrong, switch to a similar question, then answer it correctly.
  const step1 = boxes.nth(0);
  const firstRetestId = (await step1.getAttribute('data-question-id'))!;
  seen.add(firstRetestId);
  const firstRetest = questionById(firstRetestId);
  expect(ANSWERABLE_TYPES.has(firstRetest.question_type), firstRetest.question_type).toBe(true);
  await fillAnswer(step1, firstRetest, false);
  await step1.getByRole('button', { name: '提交，看看过没过关' }).click();
  await expect(step1.getByText('这次还没过关，没关系。')).toBeVisible();
  await step1.getByRole('button', { name: '换一道同类题再试' }).click();
  await expect(step1).not.toHaveAttribute('data-question-id', firstRetestId);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: '下载备份' }).click();
  const backup = await (await download).path();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('input[type=file]').setInputFiles(backup);
  await expect(step1).toBeVisible();
  const restored = await page.evaluate(() => JSON.parse(localStorage.getItem('roottrace.question_exposure.v1') ?? '{}'));
  expect(restored[firstRetestId]).toBe(1);
  expect(restored[(await step1.getAttribute('data-question-id'))!]).toBeUndefined();
  await passRetestBox(step1);
  await expect(step1.getByText(/已过关 · \d{4}-\d{2}-\d{2}/)).toBeVisible();
  await expect(remediationProgress(page)).toHaveText(`补学进度：已过关 1 / ${totalSteps} 步`);

  // Progress is stored locally: it survives a reload.
  await page.reload();
  await page.getByRole('button', { name: '补学报告卡' }).click();
  await expect(remediationProgress(page)).toHaveText(`补学进度：已过关 1 / ${totalSteps} 步`);

  // 5. Pass the remaining steps.
  for (let i = 1; i < totalSteps; i++) await passRetestBox(boxes.nth(i));
  await expect(remediationProgress(page)).toHaveText(
    `补学进度：已过关 ${totalSteps} / ${totalSteps} 步`,
  );
  await expect(page.getByText('🎉 所有补学步骤都过关了！')).toBeVisible();

  // 6. Retest the entry topic: rotated questions, answered correctly this time.
  await page.getByRole('button', { name: `复测「${entry.name}」` }).click();
  const secondRun = await runDiagnosis(page, 'correct');
  expect(secondRun.length).toBeGreaterThan(0);
  for (const id of secondRun) expect(seen, `question ${id} was shown again`).not.toContain(id);

  // 7. The new report compares itself with the previous one.
  const comparison = page.locator('section').filter({ hasText: `相比 · 本次测「${entry.name}」` });
  await expect(comparison).toBeVisible();
  await expect(comparison.getByText('后续题答对，以下内容未直接复测：')).toBeVisible();
  await expect(comparison.getByText('本次直接复测通过：')).toHaveCount(0);
  await comparison.getByRole('button', { name: /定向复测「20 以内/ }).click();
  await expect(page.getByText(/定向复测只测/)).toBeVisible();
  const targeted = await runDiagnosis(page, 'skip');
  expect(targeted).toHaveLength(1);
  expect(questionById(targeted[0]).topic_id).toBe('num.add-sub-within-100');
  await expect(page.getByText('仍需练习或确认：')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: '补学报告卡' }).click();
  await expect(page.getByText('仍需练习或确认：')).toBeVisible();

  /** Answers the current retest question correctly, switching past types the helper can't fill. */
  async function passRetestBox(box: ReturnType<typeof page.locator>) {
    for (let tries = 0; tries < 6; tries++) {
      const id = (await box.getAttribute('data-question-id'))!;
      seen.add(id);
      const q = questionById(id);
      if (ANSWERABLE_TYPES.has(q.question_type)) {
        await fillAnswer(box, q);
        await box.getByRole('button', { name: '提交，看看过没过关' }).click();
        await expect(box.getByText('做对了！这一步过关，可以接着补下一步。')).toBeVisible();
        return;
      }
      await box.getByRole('button', { name: '还不会，先看解析' }).click();
      await box.getByRole('button', { name: '换一道同类题再试' }).click();
      await expect(box).not.toHaveAttribute('data-question-id', id);
    }
    throw new Error('no answerable retest question found');
  }
});

test('a run where the child skipped everything is still compared on the next retest', async ({
  page,
}) => {
  const entry = topicById(ENTRY_ID);
  const topicRow = page.locator('li').filter({ hasText: entry.name });

  // 1. "这题不会" on every question: topics end up unstable (no confirmed root), but the report
  //    still lists remediation steps.
  await page.goto('./');
  await topicRow.getByRole('button', { name: '测这一节' }).click();
  await runDiagnosis(page, 'skip');
  await expect(page.locator('[data-retest-topic-id]').first()).toBeVisible();
  await expect(page.locator('section').filter({ hasText: '相比' })).toHaveCount(0);

  // 2. Force a fallback even after new parallels become available.
  const parallelIds = topicQuestions(ENTRY_ID).filter((q) => q.diagnostic_parallel_of).map((q) => q.id);
  await page.evaluate((ids) => {
    const key = 'roottrace.question_exposure.v1';
    const seen = JSON.parse(localStorage.getItem(key) ?? '{}');
    for (const id of ids) seen[id] = 1;
    localStorage.setItem(key, JSON.stringify(seen));
  }, parallelIds);
  await page.getByRole('button', { name: '选一节做个摸底' }).click();
  await topicRow.getByRole('button', { name: '测这一节' }).click();
  await runDiagnosis(page, 'correct');
  const comparison = page.locator('section').filter({ hasText: `相比 · 本次测「${entry.name}」` });
  await expect(comparison).toBeVisible();
  await expect(comparison.getByText('答对两题，待同类题确认：')).toBeVisible();
  await expect(comparison.getByText('本次直接复测通过：')).toHaveCount(0);
  await expect(comparison.getByText('仍需练习或确认：')).toHaveCount(0);
});

test('a diagnosis starts before the explanation texts arrive and shows them once they do', async ({
  page,
}) => {
  const entry = topicById(ENTRY_ID);
  // Hold back the math explanation chunk until the first question is on screen.
  let release!: () => void;
  const released = new Promise<void>((resolve) => (release = resolve));
  await page.route(/explain-math-[^/]+\.js$/, async (route) => {
    await released;
    await route.continue();
  });

  await page.goto('./');
  await page.locator('li').filter({ hasText: entry.name }).getByRole('button', { name: '测这一节' }).click();
  const card = page.locator('main [data-question-id]:not([data-retest-topic-id])');
  await expect(card).toBeVisible();

  const question = questionById((await card.getAttribute('data-question-id'))!);
  await card.getByRole('button', { name: '这题不会，看答案解析' }).click();
  await expect(page.getByText('正在加载解析…')).toBeVisible();
  release();
  await expect(page.getByText('正在加载解析…')).toHaveCount(0);
  // Leading plain-text part of the explanation (before any formula or line break).
  const plain = question.explanation.split(/[$\n]/)[0].slice(0, 12);
  expect(plain.trim().length).toBeGreaterThan(0);
  await expect(page.getByText('📝 详细分步解析与验算：').locator('..')).toContainText(plain);
});

test('if the explanation texts fail to download, the last answer can be resubmitted', async ({
  page,
}) => {
  const entry = topicById(ENTRY_ID);
  let offline = true;
  await page.route(/explain-math-[^/]+\.js$/, (route) => (offline ? route.abort() : route.continue()));

  await page.goto('./');
  await page.locator('li').filter({ hasText: entry.name }).getByRole('button', { name: '测这一节' }).click();
  const card = quizCard(page);
  const failure = page.getByText('这次没加载出解析，报告还没生成。请再提交一次这道题。');

  // Skip through the diagnosis; the report cannot be built without the texts.
  let submittedCount = 0;
  for (let i = 0; i < 40 && !(await failure.isVisible()); i++) {
    await expect(card).toBeVisible();
    const id = (await card.getAttribute('data-question-id'))!;
    await card.getByRole('button', { name: '这题不会，看答案解析' }).click();
    await expect(card.getByText('这次没加载出解析。')).toBeVisible();
    await card.getByRole('button', { name: '看懂了，下一题' }).click();
    submittedCount += 1;
    await expect
      .poll(async () => (await failure.isVisible()) || (await card.getAttribute('data-question-id')) !== id)
      .toBe(true);
  }
  await expect(failure).toBeVisible();
  await expect(reportHeading(page)).toHaveCount(0);

  // Back online: the same question is shown again; submitting it now opens the report.
  offline = false;
  const last = questionById((await card.getAttribute('data-question-id'))!);
  await card.getByRole('button', { name: '这题不会，看答案解析' }).click();
  const retry = card.getByRole('button', { name: '重新加载' });
  if (await retry.isVisible()) await retry.click();
  const plain = last.explanation.split(/[$\n]/)[0].slice(0, 12);
  await expect(card.getByText('📝 详细分步解析与验算：').locator('..')).toContainText(plain);
  await card.getByRole('button', { name: '看懂了，下一题' }).click();
  await expect(reportHeading(page)).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('roottrace.saved_reports.v1')!)[0]);
  expect(saved.stats.questionsAnswered).toBe(submittedCount);
  expect(saved.allQuestionReviews.filter((row: { question: { id: string } }) => row.question.id === last.id))
    .toHaveLength(1);
});

const SUBJECT_NAMES: Record<string, string> = {
  math: '数学',
  english: '英语',
  physics: '物理',
  chemistry: '化学',
  biology: '生物',
  geography: '地理',
  history: '历史',
};

test('study center shows a plain-language lesson for every subject', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: '学讲义 · 看题库详解' }).click();

  const subjects = [...new Set(TOPICS.map((t) => t.subject))];
  for (const subject of subjects) {
    const name = SUBJECT_NAMES[subject];
    await page.getByRole('button', { name: new RegExp(`^${name}（\\d+ 讲`) }).click();

    const heading = page.locator('main h2').first();
    await expect(heading).toBeVisible();
    const headingText = (await heading.textContent())?.trim();
    const topic = TOPICS.find((t) => t.subject === subject && t.name === headingText);
    expect(topic, `lesson heading for ${subject}`).toBeTruthy();

    const concept = page.getByText('💡 大白话原理：').first().locator('..');
    await expect(concept).toBeVisible();
    // Compare against the leading plain-text part of the lesson (before any formula).
    const plainPrefix = (topic!.study_guide?.concept_plain ?? '').split('$')[0].slice(0, 12);
    if (plainPrefix.trim()) await expect(concept).toContainText(plainPrefix);
  }
});
