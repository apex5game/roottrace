import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, type Locator, type Page } from '@playwright/test';
import type { Question, Topic } from '../src/schema/index.ts';

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data');
const readJson = <T>(file: string): T =>
  JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8')) as T;

export const TOPICS = readJson<Topic[]>('topics.json');
const QUESTIONS = new Map(readJson<Question[]>('questions.json').map((q) => [q.id, q]));

export function topicQuestions(id: string): Question[] {
  return [...QUESTIONS.values()].filter((q) => q.topic_id === id);
}

export function questionById(id: string): Question {
  const q = QUESTIONS.get(id);
  if (!q) throw new Error(`Question ${id} is not in data/questions.json`);
  return q;
}

export function topicById(id: string): Topic {
  const t = TOPICS.find((x) => x.id === id);
  if (!t) throw new Error(`Topic ${id} is not in data/topics.json`);
  return t;
}

/** Question types the helpers below can answer through the UI. */
export const ANSWERABLE_TYPES = new Set<Question['question_type']>([
  'choice',
  'multi_choice',
  'true_false',
  'numeric_or_fraction',
  'fill_blank',
]);

/** Option button whose leading badge shows `key` (A/B/C/D). */
function optionButton(scope: Locator, key: string): Locator {
  return scope.locator(`xpath=.//button[span[1][normalize-space()="${key}"]]`);
}

/** A value that is never a correct numeric or fill-in answer in this dataset. */
const WRONG_TEXT = '98765';

/** Fills in a correct (or deliberately wrong) answer to `q` inside `scope`, without submitting. */
export async function fillAnswer(scope: Locator, q: Question, correct = true): Promise<void> {
  switch (q.question_type) {
    case 'choice': {
      const key = correct
        ? q.correct_option
        : q.options.find((o) => o.key !== q.correct_option)!.key;
      await optionButton(scope, key).click();
      return;
    }
    case 'multi_choice':
      // Picking only one of the (at least two) correct options is wrong.
      for (const key of correct ? q.correct_options : q.correct_options.slice(0, 1)) {
        await optionButton(scope, key).click();
      }
      return;
    case 'true_false':
      await scope
        .getByRole('button', { name: q.correct_boolean === correct ? /^✓ 对/ : /^✗ 错/ })
        .click();
      return;
    case 'numeric_or_fraction':
      await scope.locator('input[type="text"]').fill(correct ? q.correct_value : WRONG_TEXT);
      return;
    case 'fill_blank':
      await scope.locator('input[type="text"]').fill(correct ? q.accepted_answers[0] : WRONG_TEXT);
      return;
    default:
      throw new Error(`no scripted answer for question type ${q.question_type}`);
  }
}

/** The diagnosis question card (retest boxes on the report also carry data-question-id). */
export const quizCard = (page: Page): Locator =>
  page.locator('main [data-question-id]:not([data-retest-topic-id])');

export const remediationProgress = (page: Page): Locator => page.getByText(/补学进度：已过关/);

/** Always present on a report card, with or without remediation steps. */
export const reportHeading = (page: Page): Locator =>
  page.getByRole('heading', { name: /补学行动清单/ });

/**
 * Answers diagnosis questions until the report card appears and returns the ids asked, in order.
 * `mode` decides how each answerable question is handled; other types are always skipped.
 */
export async function runDiagnosis(
  page: Page,
  mode: 'skip' | 'wrong' | 'correct',
): Promise<string[]> {
  const asked: string[] = [];
  for (let i = 0; i < 40; i++) {
    const card = quizCard(page);
    await expect(card.or(reportHeading(page)).first()).toBeVisible();
    if (!(await card.isVisible())) return asked;

    const id = (await card.getAttribute('data-question-id'))!;
    asked.push(id);
    const q = questionById(id);
    if (mode !== 'skip' && ANSWERABLE_TYPES.has(q.question_type)) {
      await fillAnswer(card, q, mode === 'correct');
      // Answers faster than minResponseMs (2.5 s) count as rapid guesses. A real wait keeps
      // Date and performance.now() consistent across reloads (a fake clock does not).
      await page.waitForTimeout(2_700);
      await card.getByRole('button', { name: '提交答案' }).click();
      await expect(card.getByText(mode === 'correct' ? '答对了' : '这次的答案还没对上。可以对照下面的解题过程。').first()).toBeVisible();
    } else {
      await card.getByRole('button', { name: '这题不会，看答案解析' }).click();
    }
    // Every topic has a lesson; it arrives with the subject's lazily loaded chunk.
    await expect(card.getByRole('button', { name: /一分钟讲义/ })).toBeVisible();
    await card.getByRole('button', { name: '看懂了，下一题' }).click();
    // The card re-renders in place; wait until it shows the next question or the report opens.
    await expect
      .poll(
        async () =>
          (await reportHeading(page).isVisible()) ||
          ((await card.isVisible()) && (await card.getAttribute('data-question-id')) !== id),
      )
      .toBe(true);
  }
  throw new Error('diagnosis did not finish within 40 questions');
}
