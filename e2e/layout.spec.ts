import { expect, test } from '@playwright/test';

/**
 * Every top-level page must fit the screen width: on a phone, content that sticks out makes the
 * whole page wobble sideways while the child is reading or answering.
 */
const PAGES: { name: string; open?: RegExp }[] = [
  { name: 'home' },
  { name: 'study center', open: /学讲义/ },
  { name: 'knowledge map', open: /知识关系地图/ },
  { name: 'teacher workbench', open: /老师审题入口/ },
];

for (const { name, open } of PAGES) {
  test(`${name} has no horizontal overflow`, async ({ page }) => {
    await page.goto('./');
    if (open) await page.getByRole('button', { name: open }).first().click();
    await expect(page.locator('main')).toBeVisible();
    await page.waitForLoadState('networkidle');
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth, `${name}: page is wider than the screen`).toBeLessThanOrEqual(clientWidth);
  });
}
