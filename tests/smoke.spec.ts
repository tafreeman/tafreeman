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
// Test 4 — 3-tab to 2-tab project navigation resets selection and Tabs clamps
// ---------------------------------------------------------------------------
test('project navigation resets tab state from 3-tab to 2-tab projects and clamps invalid indices', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#root')).not.toBeEmpty({ timeout: 45_000 });

  // Open a 3-tab project (Agentic Runtime Platform) and switch to its 3rd tab.
  await page.getByRole('button', { name: 'Agentic Runtime Platform', exact: true }).click();
  const tabs = page.getByRole('tab');
  await expect(tabs).toHaveCount(3);

  await page.getByRole('tab', { name: 'Case study' }).click();
  await expect(page.getByRole('tab', { name: 'Case study' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toBeVisible();
  await expect(page.getByRole('tabpanel')).toContainText('Problem');

  // Step to the adjacent 2-tab project (ExecutionKit) via the prev/next footer.
  await page.getByRole('button', { name: /ExecutionKit\s*→/ }).click();
  await expect(page.getByRole('tab')).toHaveCount(2);
  await expect(page.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toBeVisible();
  await expect(page.getByRole('tabpanel')).not.toBeEmpty();

  // Single-project tab switching still works after reset.
  await page.getByRole('tab', { name: 'Approach' }).click();
  await expect(page.getByRole('tab', { name: 'Approach' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toBeVisible();
  await expect(page.getByRole('tabpanel')).not.toBeEmpty();

  // Verify Tabs clamping for out-of-bounds controlled selection and empty tabs array.
  const clampCheck = await page.evaluate(() => {
    const React = (window as any).React;
    const ReactDOM = (window as any).ReactDOM;
    const { Tabs } = (window as any).ConsoleDesignSystem_e08854;
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = ReactDOM.createRoot(host);

    const flush = (el: any) => {
      ReactDOM.flushSync(() => root.render(el));
    };

    try {
      // 1. Empty tabs returns null without throwing.
      flush(React.createElement(Tabs, { tabs: [] }));
      const emptyChildCount = host.childNodes.length;

      // 2. Out-of-bounds controlled selected clamps to last valid tab.
      flush(
        React.createElement(Tabs, {
          selected: 5,
          tabs: [
            { label: 'One', content: 'Panel One' },
            { label: 'Two', content: 'Panel Two' },
          ],
        })
      );
      const activeHigh = host.querySelector('[role="tab"][aria-selected="true"]')?.textContent;
      const panelHigh = host.querySelector('[role="tabpanel"]')?.textContent;

      // 3. Negative controlled selected clamps to first valid tab.
      flush(
        React.createElement(Tabs, {
          selected: -2,
          tabs: [
            { label: 'One', content: 'Panel One' },
            { label: 'Two', content: 'Panel Two' },
          ],
        })
      );
      const activeLow = host.querySelector('[role="tab"][aria-selected="true"]')?.textContent;
      const panelLow = host.querySelector('[role="tabpanel"]')?.textContent;

      return { emptyChildCount, activeHigh, panelHigh, activeLow, panelLow };
    } finally {
      ReactDOM.flushSync(() => root.unmount());
      host.remove();
    }
  });

  expect(clampCheck.emptyChildCount).toBe(0);
  expect(clampCheck.activeHigh).toBe('Two');
  expect(clampCheck.panelHigh).toBe('Panel Two');
  expect(clampCheck.activeLow).toBe('One');
  expect(clampCheck.panelLow).toBe('Panel One');
});

// ---------------------------------------------------------------------------
// Test 5 — mobile 375x812 layout: zero overflow, stacked CaseStudyRows, wrapped buttons
// ---------------------------------------------------------------------------
test('mobile layout at 375x812 has zero horizontal overflow, stacked case study rows, and wrapped buttons', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await expect(page.locator('#root')).not.toBeEmpty({ timeout: 45_000 });

  const assertNoOverflow = async (label: string) => {
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(
      metrics.scrollWidth,
      `expected zero horizontal overflow on ${label} (scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth})`
    ).toBeLessThanOrEqual(metrics.innerWidth);
  };

  // Home hub: reduced gutter, wrapped Hero CTA row, no overflow.
  await assertNoOverflow('home hub');
  const heroWrap = await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('View public projects')
    );
    const row = btn?.parentElement;
    return row ? getComputedStyle(row).flexWrap : null;
  });
  expect(heroWrap).toBe('wrap');

  // 3-tab project detail: Case study rows stack vertically with readable prose width.
  await page.getByRole('button', { name: 'Agentic Runtime Platform', exact: true }).click();
  await page.getByRole('tab', { name: 'Case study' }).click();
  await expect(page.getByRole('tabpanel')).toBeVisible();
  await assertNoOverflow('ARP case study');

  const caseStudyLayout = await page.evaluate(() => {
    const items = Array.from(
      document.querySelectorAll('[role="tabpanel"] .profile-approach-item')
    );
    return items.map((item) => {
      const label = item.querySelector('.profile-approach-label') as HTMLElement | null;
      const prose = label?.nextElementSibling as HTMLElement | null;
      const labelRect = label?.getBoundingClientRect();
      const proseRect = prose?.getBoundingClientRect();
      return {
        flexDirection: getComputedStyle(item).flexDirection,
        labelBottom: labelRect?.bottom ?? 0,
        proseTop: proseRect?.top ?? 0,
        proseWidth: proseRect?.width ?? 0,
      };
    });
  });

  expect(caseStudyLayout.length).toBeGreaterThanOrEqual(4);
  for (const row of caseStudyLayout) {
    expect(row.flexDirection).toBe('column');
    expect(row.proseTop).toBeGreaterThanOrEqual(row.labelBottom - 1);
    expect(row.proseWidth).toBeGreaterThan(280);
  }

  // 2-tab project detail (ExecutionKit) has two long prev/next footer buttons.
  await page.getByRole('button', { name: /ExecutionKit\s*→/ }).click();
  await expect(page.getByRole('tab')).toHaveCount(2);
  await assertNoOverflow('ExecutionKit detail');

  const footerCheck = await page.evaluate(() => {
    const prev = Array.from(document.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Agentic Runtime Platform')
    );
    const next = Array.from(document.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Financial Scenario Engine')
    );
    const footer = prev?.parentElement;
    const prevRect = prev?.getBoundingClientRect();
    const nextRect = next?.getBoundingClientRect();
    return {
      flexWrap: footer ? getComputedStyle(footer).flexWrap : null,
      prevRect: prevRect
        ? { left: prevRect.left, right: prevRect.right, top: prevRect.top, bottom: prevRect.bottom }
        : null,
      nextRect: nextRect
        ? { left: nextRect.left, right: nextRect.right, top: nextRect.top, bottom: nextRect.bottom }
        : null,
    };
  });

  expect(footerCheck.flexWrap).toBe('wrap');
  expect(footerCheck.prevRect).not.toBeNull();
  expect(footerCheck.nextRect).not.toBeNull();
  expect(footerCheck.prevRect!.left).toBeGreaterThanOrEqual(-0.5);
  expect(footerCheck.prevRect!.right).toBeLessThanOrEqual(375.5);
  expect(footerCheck.nextRect!.left).toBeGreaterThanOrEqual(-0.5);
  expect(footerCheck.nextRect!.right).toBeLessThanOrEqual(375.5);
  // Buttons should not overlap horizontally or vertically.
  const separated =
    footerCheck.nextRect!.top >= footerCheck.prevRect!.bottom - 1 ||
    footerCheck.prevRect!.top >= footerCheck.nextRect!.bottom - 1 ||
    footerCheck.nextRect!.left >= footerCheck.prevRect!.right - 1;
  expect(separated).toBe(true);
});

// ---------------------------------------------------------------------------
// Test 6 — outbound link health checks (requires network access)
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
