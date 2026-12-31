/**
 * Smoke tests for the tafreeman portfolio static site.
 *
 * PRE-REQUISITES (orchestrator must run these before the first execution):
 *   npm install
 *   npm run build:js          # index.html loads dist/ + vendor/, not a CDN
 *   npx playwright install chromium
 *     -- OR --
 *   npm exec playwright install chromium
 *
 * The Python static server is started automatically by playwright.config.ts
 * (python -m http.server 8099). Python 3 must be on PATH.
 *
 * External-link checks in "outbound links respond" require network access.
 * That test is tagged @network. To skip it offline:
 *   npx playwright test --grep-invert @network
 * (or run only the DOM tests: npx playwright test --grep "hub renders")
 */

import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, request as playwrightRequest } from '@playwright/test';

// Loads repo-data.jsx the same way scripts/validate-repo-data.mjs does — the
// single source of truth for portfolio systems — so the expected system set
// below is always derived from real data, never a hand-maintained literal
// (list or count) that can silently drift from what profile.jsx renders.
async function loadPortfolioRepos(): Promise<Array<{ id: string; title: string; url: string | null }>> {
  const source = await readFile('repo-data.jsx', 'utf8');
  const sandbox = { window: {} as any };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: 'repo-data.jsx' });
  return sandbox.window.PORTFOLIO.REPOS;
}

// ---------------------------------------------------------------------------
// Test 1 — DOM / render smoke test
// ---------------------------------------------------------------------------
test('hub renders', async ({ page }) => {
  // Navigate to the canonical page.  baseURL is http://127.0.0.1:8099
  // so '/' resolves to index.html served by the Python static server.
  await page.goto('/');

  // We wait until #root has at least one child element rather than using a
  // fixed sleep or networkidle. The scripts are precompiled and same-origin
  // now, so this resolves in one round trip — the generous timeout is kept
  // only so a loaded CI runner cannot turn slowness into a false failure.
  const root = page.locator('#root');
  await expect(root).not.toBeEmpty({ timeout: 45_000 });

  // Verify recognisable profile content is visible. "tafreeman" appears in
  // the Console hero eyebrow ("@TAFREEMAN", matched case-insensitively) and
  // "Andy Freeman" in the footer line — both are baked into profile.jsx.
  await expect(
    page.getByText('tafreeman', { exact: false }).first()
  ).toBeVisible({ timeout: 45_000 });

  await expect(
    page.getByText('Andy Freeman', { exact: false }).first()
  ).toBeVisible({ timeout: 45_000 });
});

// ---------------------------------------------------------------------------
// Test 2 — every selected public project renders and private work stays absent
// ---------------------------------------------------------------------------
// The displayed project set comes from repo-data.jsx. Private/archived
// repos are guarded generically, not by naming ids here: `npm run
// validate:repos` (scripts/validate-repo-data.mjs, validatePublicGithubState)
// live-checks *every* repo in PORTFOLIO.REPOS against the GitHub API and
// fails if any is private or archived, so a future repo going private is
// caught there without this spec needing a matching named guard. That check
// needs network access to api.github.com, which this required (non-@network)
// smoke spec must not depend on — see the file header. This spec only
// verifies each listed repo actually renders on the page.
test('hub renders every selected public project', async ({ page }) => {
  const repos = await loadPortfolioRepos();
  expect(repos.length).toBeGreaterThan(0);

  expect(repos.every((repo) => typeof repo.url === 'string' && repo.url.length > 0)).toBe(true);

  await page.goto('/');
  const root = page.locator('#root');
  await expect(root).not.toBeEmpty({ timeout: 45_000 });

  for (const repo of repos) {
    await expect(
      page.getByText(repo.title, { exact: false }).first(),
      `expected public project "${repo.title}" (${repo.id}) from repo-data.jsx to render on the hub`
    ).toBeVisible({ timeout: 45_000 });
  }

  await expect(page.getByText('Selected public work', { exact: true })).toBeVisible();
  await expect(page.getByText('Private repo', { exact: false })).toHaveCount(0);
});

// ---------------------------------------------------------------------------
// Test 3 — prefers-reduced-motion zeroes duration tokens & disables animations
// ---------------------------------------------------------------------------
test('respects prefers-reduced-motion on index and styleguide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const parseDurationsSec = (raw: string): number[] =>
    raw
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => (part.endsWith('ms') ? parseFloat(part) / 1000 : parseFloat(part)));

  // 1. index.html (loads console-ds/styles.css + tokens.css + _ds_bundle.js)
  await page.goto('/');
  await expect(page.locator('#root')).not.toBeEmpty({ timeout: 45_000 });

  const indexMetrics = await page.evaluate(() => {
    const rootStyle = getComputedStyle(document.documentElement);
    const consoleTokens = [
      '--duration-fast-01',
      '--duration-fast-02',
      '--duration-moderate-01',
      '--duration-moderate-02',
      '--duration-slow-01',
      '--duration-slow-02',
    ];
    const legacyTokens = ['--dur-fast', '--dur-base', '--dur-slow'];

    const tokens: Record<string, string> = {};
    for (const name of [...consoleTokens, ...legacyTokens]) {
      tokens[name] = rootStyle.getPropertyValue(name).trim();
    }

    const runningAnimations = document
      .getAnimations()
      .filter((anim) => anim.playState === 'running').length;

    const interactiveDurations = Array.from(document.querySelectorAll('a, button')).map((el) => ({
      tag: el.tagName.toLowerCase(),
      transitionDuration: getComputedStyle(el).transitionDuration,
    }));

    return { tokens, runningAnimations, interactiveDurations };
  });

  for (const [token, value] of Object.entries(indexMetrics.tokens)) {
    expect(value, `expected ${token} on index.html to resolve to 0ms`).toBe('0ms');
  }
  expect(indexMetrics.runningAnimations).toBe(0);
  expect(indexMetrics.interactiveDurations.length).toBeGreaterThan(0);
  for (const item of indexMetrics.interactiveDurations) {
    for (const sec of parseDurationsSec(item.transitionDuration)) {
      expect(
        sec,
        `expected ${item.tag} on index.html to have <= 0.01ms transition duration, got ${item.transitionDuration}`
      ).toBeLessThanOrEqual(0.00001 + 1e-9);
    }
  }

  // 2. styleguide.html (loads tokens.css)
  await page.goto('/styleguide.html');
  await expect(page.locator('h1').first()).toBeVisible({ timeout: 45_000 });

  const styleguideMetrics = await page.evaluate(() => {
    const rootStyle = getComputedStyle(document.documentElement);
    const legacyTokens = ['--dur-fast', '--dur-base', '--dur-slow'];
    const tokens: Record<string, string> = {};
    for (const name of legacyTokens) {
      tokens[name] = rootStyle.getPropertyValue(name).trim();
    }

    const runningAnimations = document
      .getAnimations()
      .filter((anim) => anim.playState === 'running').length;

    const interactiveDurations = Array.from(document.querySelectorAll('a, button, .btn')).map((el) => ({
      tag: el.tagName.toLowerCase(),
      transitionDuration: getComputedStyle(el).transitionDuration,
    }));

    return { tokens, runningAnimations, interactiveDurations };
  });

  for (const [token, value] of Object.entries(styleguideMetrics.tokens)) {
    expect(value, `expected ${token} on styleguide.html to resolve to 0ms`).toBe('0ms');
  }
  expect(styleguideMetrics.runningAnimations).toBe(0);
  expect(styleguideMetrics.interactiveDurations.length).toBeGreaterThan(0);
  for (const item of styleguideMetrics.interactiveDurations) {
    for (const sec of parseDurationsSec(item.transitionDuration)) {
      expect(
        sec,
        `expected ${item.tag} on styleguide.html to have 0s transition duration, got ${item.transitionDuration}`
      ).toBe(0);
    }
  }
});

// ---------------------------------------------------------------------------
// Test 4 — outbound link health checks (requires network access)
// ---------------------------------------------------------------------------
test('outbound links respond', { tag: '@network' }, async () => {
  // Every public repo's primary URL, derived from repo-data.jsx rather than
  // a hand-maintained list — a repo add/remove/URL change is caught here
  // automatically instead of silently going stale.
  const repos = await loadPortfolioRepos();
  const outboundUrls = repos
    .map((r) => r.url)
    .filter((url): url is string => typeof url === 'string' && url.length > 0);
  expect(outboundUrls.length).toBeGreaterThan(0);

  // Use a fresh APIRequestContext so these checks run independently of the
  // browser page and do not affect the DOM test above.
  const apiContext = await playwrightRequest.newContext({
    // Follow redirects; the default Playwright client does so automatically.
  });

  try {
    const results = await Promise.all(
      outboundUrls.map(async (url) => {
        try {
          let response = await apiContext.head(url, {
            timeout: 15_000,
            failOnStatusCode: false,
          });
          if (response.status() === 405) {
            response = await apiContext.get(url, {
              timeout: 15_000,
              failOnStatusCode: false,
            });
          }
          return { url, status: response.status(), error: null };
        } catch (err: any) {
          return { url, status: null, error: err.message || String(err) };
        }
      })
    );

    for (const res of results) {
      if (res.error) {
        expect(res.error, `Expected ${res.url} to respond, but got error: ${res.error}`).toBeNull();
      } else {
        expect(
          res.status,
          `Expected ${res.url} to return status < 400, got ${res.status}`
        ).toBeLessThan(400);
      }
    }
  } finally {
    await apiContext.dispose();
  }
});
