import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PUBLIC_ROUTES = [
  '/',
  '/en',
  '/servicios',
  '/proyectos',
  '/arquitectura',
  '/nosotros',
  '/recursos',
  '/arrepentimiento',
];

for (const route of PUBLIC_ROUTES) {
  test(`WCAG 2.1 AA/AAA accessibility audit on ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .exclude('iframe')
      .analyze();

    const criticalAndSerious = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );

    expect(
      criticalAndSerious,
      `Critical/serious a11y violations on ${route}:\n${JSON.stringify(criticalAndSerious, null, 2)}`,
    ).toEqual([]);
  });
}
