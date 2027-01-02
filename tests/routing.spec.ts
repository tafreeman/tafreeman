/**
 * Hash-routing and primary navigation control tests for the tafreeman portfolio.
 *
 * Covers direct hash routes (#/, #/projects/<id>, #/approach), reload
 * persistence, browser Back/Forward history, unknown-hash fallback,
 * document.title updates, clickable Wordmark in Header and Footer,
 * streamlined Header controls, and the Hero "View public projects" scroll CTA.
 */

import { test, expect, type Page } from '@playwright/test';

const EM_DASH = '\u2014';

async function waitForApp(page: Page): Promise<void> {
  await expect(page.locator('#root > [data-screen-label]')).toBeVisible({ timeout: 15_000 });
}

test('direct hash route opens project detail, persists across reload, and supports browser Back/Forward', async ({ page }) => {
  await page.goto('/');
  await waitForApp(page);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Home');
  await expect(page).toHaveTitle(`Andy Freeman ${EM_DASH} AI Engineering`);

  // Open Agentic Runtime Platform from Home and verify URL hash + title
  await page.getByRole('button', { name: 'Agentic Runtime Platform', exact: true }).click();
  await expect(page).toHaveURL(/#\/projects\/agentic-runtime-platform$/);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute(
    'data-screen-label',
    `Project detail ${EM_DASH} Agentic Runtime Platform`
  );
  await expect(page).toHaveTitle(`Agentic Runtime Platform ${EM_DASH} Andy Freeman`);

  // Reloading preserves the project detail view
  await page.reload();
  await waitForApp(page);
  await expect(page).toHaveURL(/#\/projects\/agentic-runtime-platform$/);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute(
    'data-screen-label',
    `Project detail ${EM_DASH} Agentic Runtime Platform`
  );
  await expect(page.getByRole('heading', { name: 'Agentic Runtime Platform', level: 1 })).toBeVisible();

  // Browser Back returns to Home; Forward returns to project detail
  await page.goBack();
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Home');
  await expect(page).toHaveTitle(`Andy Freeman ${EM_DASH} AI Engineering`);

  await page.goForward();
  await expect(page).toHaveURL(/#\/projects\/agentic-runtime-platform$/);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute(
    'data-screen-label',
    `Project detail ${EM_DASH} Agentic Runtime Platform`
  );
});

test('direct load of #/projects/agentic-evalkit renders SystemDetail and reloads cleanly', async ({ page }) => {
  await page.goto('/#/projects/agentic-evalkit');
  await waitForApp(page);

  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute(
    'data-screen-label',
    `Project detail ${EM_DASH} agentic-evalkit`
  );
  await expect(page.getByRole('heading', { name: 'agentic-evalkit', level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(`agentic-evalkit ${EM_DASH} Andy Freeman`);

  await page.reload();
  await waitForApp(page);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute(
    'data-screen-label',
    `Project detail ${EM_DASH} agentic-evalkit`
  );
});

test('direct #/approach route renders focused Approach view with h1 and tradeoffs, and unknown hashes fall back to Home', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/#/approach');
  await waitForApp(page);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Approach');
  await expect(page.getByRole('heading', { name: 'How I work', level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Tradeoffs in practice', level: 2 })).toBeVisible();
  await expect(page.getByText('Selected public work', { exact: true })).toHaveCount(0);
  await expect(page).toHaveTitle(`Approach ${EM_DASH} Andy Freeman`);

  // All three case-study tradeoffs link to their project detail routes
  const tradeoffIds = [
    'agentic-runtime-platform',
    'agentic-evalkit',
    'financial-scenario-engine',
  ];
  for (const id of tradeoffIds) {
    await expect(page.locator(`a[href="#/projects/${id}"]`)).toBeVisible();
  }

  await page.reload();
  await waitForApp(page);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Approach');
  await expect(page.getByRole('heading', { name: 'How I work', level: 1 })).toBeVisible();

  // Clicking a tradeoff link opens its project detail view
  await page.locator('a[href="#/projects/agentic-evalkit"]').click();
  await expect(page).toHaveURL(/#\/projects\/agentic-evalkit$/);
  await expect(page.getByRole('heading', { name: 'agentic-evalkit', level: 1 })).toBeVisible();

  // Back to Approach, then "View public projects" returns to Home
  await page.goBack();
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Approach');
  await page.getByRole('button', { name: 'View public projects' }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Home');
  await expect(page.getByRole('heading', { name: 'How I work' })).toHaveCount(0);

  // Unknown project id falls back cleanly to Home
  await page.goto('/#/projects/missing');
  await waitForApp(page);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Home');
  await expect(page.getByText('Selected public work', { exact: true })).toBeVisible();
  await expect(page).toHaveTitle(`Andy Freeman ${EM_DASH} AI Engineering`);
  expect(errors).toEqual([]);
});

test('Wordmark in Header and Footer navigates to #/ and resets scroll position', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 500 });

  // From SystemDetail, click Header Wordmark
  await page.goto('/#/projects/agentic-evalkit');
  await waitForApp(page);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

  const headerWordmark = page.locator('header a[href="#/"]').first();
  await expect(headerWordmark).toContainText('tafreeman');
  await headerWordmark.click();

  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Home');
  await expect(page.getByRole('heading', { name: /Building reliable/i })).toBeVisible();
  await expect(page.getByText('Selected public work', { exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  // From Approach, click Footer Wordmark
  await page.goto('/#/approach');
  await waitForApp(page);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

  const footerWordmark = page.locator('footer a[href="#/"]');
  await expect(footerWordmark).toContainText('tafreeman');
  await footerWordmark.click();

  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Home');
  await expect(page.getByRole('heading', { name: /Building reliable/i })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('Header exposes real hash hrefs, GitHub icon with tooltip, and no Search button', async ({ page }) => {
  await page.goto('/');
  await waitForApp(page);

  const header = page.locator('header');
  await expect(header.getByRole('link', { name: 'Projects', exact: true })).toHaveAttribute('href', '#/');
  await expect(header.getByRole('link', { name: 'Approach', exact: true })).toHaveAttribute('href', '#/approach');
  await expect(header.getByRole('button', { name: 'GitHub', exact: true })).toBeVisible();
  await expect(header.getByText('github.com/tafreeman', { exact: true })).toBeAttached();
  await expect(header.getByRole('button', { name: 'Search', exact: true })).toHaveCount(0);

  // Clicking Approach header link updates hash and screen
  await header.getByRole('link', { name: 'Approach', exact: true }).click();
  await expect(page).toHaveURL(/#\/approach$/);
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Approach');
});

test('Hero "View public projects" button scrolls to Selected public work without opening a project detail view', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto('/');
  await waitForApp(page);

  const projectsSection = page.locator('section#projects');
  await expect(projectsSection).toBeAttached();

  await page.getByRole('button', { name: 'View public projects' }).click();

  // Remains on Home view rather than navigating to a single project detail page
  await expect(page.locator('#root > [data-screen-label]')).toHaveAttribute('data-screen-label', 'Home');
  await expect(page.getByText('Selected public work', { exact: true })).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});
