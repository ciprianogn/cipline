/**
 * Cipline QA Suite — WCAG 2.2 AA + Ergonomía Táctil
 *
 * Checks:
 * 1. Zero WCAG 2.2 AA violations (axe-core) — light & dark mode
 * 2. All Cipline interactive components ≥ 44×44px touch targets
 * 3. No horizontal overflow at 375px / 768px / 1440px viewports
 */

import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const VIEWPORTS = [
  { name: 'mobile',  width: 375,  height: 812  },
  { name: 'tablet',  width: 768,  height: 1024 },
  { name: 'desktop', width: 1440, height: 900  },
];

// Only check Cipline components, not docs chrome
const CP_INTERACTIVE_SELECTOR = [
  '.cp-btn:not([disabled])',
  '.cp-icon-btn:not([disabled])',
  '.cp-navbar__link',
  '.cp-navbar__brand',
  '.cp-tabs__tab',
  '.cp-accordion__trigger',
  '.cp-sidebar__item',
  '.cp-breadcrumbs__link',
  '.cp-pagination__item',
  '.cp-dropdown__item',
  '.cp-dropdown__trigger',
  'input.cp-input:not([type="hidden"]):not([style*="display:none"]):not([style*="display: none"])',
  'textarea.cp-input',
  'select.cp-input',
  '.cp-switch',
  '.cp-search',
].join(', ');

async function goToLight(page, url = '/') {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  // Ensure light mode (remove .dark class if auto-applied by main.js)
  await page.evaluate(() => document.documentElement.classList.remove('dark'));
  await page.waitForTimeout(50);
}

async function goToDark(page, url = '/') {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  // Ensure dark mode is applied
  await page.evaluate(() => document.documentElement.classList.add('dark'));
  await page.waitForTimeout(50);
}

// ─── 1. Accessibility (axe-core WCAG 2.2 AA) ──────────────────────────────────

test.describe('WCAG 2.2 AA — axe-core', () => {
  test('no violations — light mode desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await goToLight(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .exclude('.docs-code')      // code blocks: intentional low-contrast
      .exclude('.docs-preview--dark') // dark preview bg: inverse palette intentional
      .analyze();

    if (results.violations.length > 0) {
      const summary = results.violations.map(v =>
        `[${v.impact}] ${v.id}: ${v.description}\n  Affected: ${v.nodes.slice(0, 3).map(n => n.target.join(',')).join(' | ')}`
      ).join('\n\n');
      console.error('Axe violations (light/desktop):\n' + summary);
    }

    expect(results.violations).toHaveLength(0);
  });

  test('no violations — light mode mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await goToLight(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .exclude('.docs-code')
      .exclude('.docs-preview--dark')
      .analyze();

    expect(results.violations).toHaveLength(0);
  });

  test('no violations — dark mode desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await goToDark(page);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .exclude('.docs-code')
      .analyze();

    if (results.violations.length > 0) {
      const summary = results.violations.map(v =>
        `[${v.impact}] ${v.id}: ${v.description}\n  Affected: ${v.nodes.slice(0, 3).map(n => n.target.join(',')).join(' | ')}`
      ).join('\n\n');
      console.error('Axe violations (dark/desktop):\n' + summary);
    }

    expect(results.violations).toHaveLength(0);
  });
});

// ─── 2. Touch Targets ≥ 44×44px (Cipline components only) ────────────────────

test.describe('Touch targets — Apple HIG ≥ 44px', () => {
  for (const vp of VIEWPORTS) {
    test(`cp-* components ≥ 44px @ ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await goToLight(page);

      const violations = await page.evaluate((selector) => {
        const elements = Array.from(document.querySelectorAll(selector));
        const MIN = 44;
        return elements
          .filter(el => {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0) return false;
            const style = window.getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
            if (el.hasAttribute('disabled')) return false;
            return rect.width < MIN || rect.height < MIN;
          })
          .map(el => ({
            tag: el.tagName.toLowerCase(),
            class: el.className?.toString().trim().slice(0, 60),
            text: el.textContent?.trim().slice(0, 30),
            width: Math.round(el.getBoundingClientRect().width),
            height: Math.round(el.getBoundingClientRect().height),
          }));
      }, CP_INTERACTIVE_SELECTOR);

      if (violations.length > 0) {
        console.warn(`Touch violations @ ${vp.name}:\n` +
          violations.map(v => `  <${v.tag}> "${v.text}" [${v.class}] → ${v.width}×${v.height}px`).join('\n')
        );
      }

      expect(violations).toHaveLength(0);
    });
  }
});

// ─── 3. No horizontal overflow ────────────────────────────────────────────────

test.describe('Layout — cero overflow horizontal', () => {
  for (const vp of VIEWPORTS) {
    test(`no horizontal scroll @ ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await goToLight(page);

      const overflow = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const winWidth = window.innerWidth;
        if (docWidth <= winWidth + 1) return null;

        const all = Array.from(document.querySelectorAll('*'));
        const offenders = all
          .filter(el => el.scrollWidth > winWidth + 2)
          .slice(0, 5)
          .map(el => `<${el.tagName.toLowerCase()} class="${el.className?.toString().slice(0, 40)}"> scrollWidth=${el.scrollWidth}`);

        return { docWidth, winWidth, offenders };
      });

      if (overflow) {
        console.warn(`Overflow @ ${vp.name}: ${overflow.docWidth}px > ${overflow.winWidth}px\n${overflow.offenders.join('\n')}`);
      }

      expect(overflow).toBeNull();
    });
  }
});

// ─── 4. Component smoke tests ─────────────────────────────────────────────────

test.describe('Component rendering', () => {
  test('buttons render with correct min-height', async ({ page }) => {
    await goToLight(page);

    const heights = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('.cp-btn'))
        .map(el => ({
          text: el.textContent?.trim().slice(0, 20),
          height: Math.round(el.getBoundingClientRect().height),
        }));
    });

    for (const btn of heights) {
      expect(btn.height, `Button "${btn.text}" height`).toBeGreaterThanOrEqual(44);
    }
  });

  test('accordion panels show/hide on click', async ({ page }) => {
    await goToLight(page, '/components/accordion');

    const trigger = page.locator('[data-cp-accordion-trigger]').first();
    const panelId = await trigger.getAttribute('aria-controls');
    const panel = page.locator(`#${panelId}`);

    const wasHidden = await panel.evaluate(el => el.hasAttribute('hidden'));
    await trigger.click();
    await page.waitForTimeout(300);

    const isHiddenAfter = await panel.evaluate(el => el.hasAttribute('hidden'));
    expect(isHiddenAfter).toBe(!wasHidden);
  });

  test('dark mode toggle adds/removes .dark class', async ({ page }) => {
    await goToLight(page, '/components/button');
    const toggle = page.locator('#dark-toggle');
    const before = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    await toggle.click();
    const after = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(after).toBe(!before);
  });

  test('theme switcher changes data-theme attribute', async ({ page }) => {
    await goToLight(page, '/components/button');
    const select = page.locator('#theme-select');
    await select.selectOption('prichelco');
    const theme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    expect(theme).toBe('prichelco');
  });
});
