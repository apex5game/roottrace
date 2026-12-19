import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { fillAnswer, questionById, remediationProgress, runDiagnosis, topicById } from './helpers.ts';

test('a report and current practice can be backed up when browser writes fail', async ({ page }) => {
  await page.addInitScript(() => {
    const originalSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      if (this === localStorage && sessionStorage.getItem('roottrace-test-allow-save') !== '1' &&
        ['roottrace.saved_reports.v1', 'roottrace.remediation_progress.v1',
          'roottrace.question_exposure.v1'].includes(key)) {
        throw new DOMException('Storage full', 'QuotaExceededError');
      }
      originalSet.call(this, key, value);
    };
  });

  await page.goto('./');
  const entry = topicById('geo.shapes-intro');
  await page.locator('li').filter({ hasText: entry.name }).getByRole('button', { name: '测这一节' }).click();
  const answered = await runDiagnosis(page, 'skip');
  const warning = page.getByRole('status').filter({ hasText: '这份报告没存下来' });
  await expect(warning).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('roottrace.saved_reports.v1'))).toBeNull();

  const box = page.locator('[data-retest-topic-id]').first();
  await expect(box).toBeVisible();
  const topic = (await box.getAttribute('data-retest-topic-id'))!;
  const question = questionById((await box.getAttribute('data-question-id'))!);
  await fillAnswer(box, question);
  await box.getByRole('button', { name: '提交，看看过没过关' }).click();
  await expect(remediationProgress(page)).toHaveText('补学进度：已过关 1 / 1 步');

  // Reopening the unsaved report and downloading it should still use the new progress.
  await page.getByRole('button', { name: '选一节做个摸底' }).click();
  await expect(page.getByText('本页暂存，可以打开报告下载备份。')).toBeVisible();
  await page.getByRole('button', { name: '补学报告卡' }).click();
  await expect(warning).toBeVisible();
  await expect(remediationProgress(page)).toHaveText('补学进度：已过关 1 / 1 步');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: '下载备份' }).click();
  const backup = await (await download).path();
  const payload = JSON.parse(await readFile(backup, 'utf8'));
  expect(payload.remediationProgress[topic].attemptedQuestionIds).toEqual([question.id]);
  expect(payload.remediationProgress[topic].passedAtIso).toBeTruthy();

  // The backup restores the same page state, including the questions already used.
  await page.evaluate(() => sessionStorage.setItem('roottrace-test-allow-save', '1'));
  await page.reload();
  await expect(page.getByRole('button', { name: '补学报告卡' })).toBeDisabled();
  await page.locator('input[type=file]').setInputFiles(backup);
  await expect(remediationProgress(page)).toHaveText('补学进度：已过关 1 / 1 步');
  await expect(warning).toHaveCount(0);
  const exposure = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('roottrace.question_exposure.v1') ?? '{}'));
  for (const id of [...answered, question.id]) expect(exposure[id]).toBe(1);
});
