import { expect, test } from '@playwright/test';

for (const width of [320, 390, 1440]) {
  for (const theme of ['light', 'dark'] as const) {
    test.describe(`anonymous header at ${width}px in ${theme} mode`, () => {
      test.use({ viewport: { width, height: 800 }, colorScheme: theme });

      test.beforeEach(async ({ page }) => {
        await page.goto('/');
        const header = page.locator('.g-topbar');
        await expect(header.locator('button.p-button')).toBeVisible();
        await expect(header.getByRole('combobox')).toHaveCount(1);
        await expect(header.getByRole('combobox')).toBeVisible();
        await expect.poll(() => page.locator('html').evaluate((element) => element.classList.contains('dark-theme'))).toBe(theme === 'dark');
      });

      test('controls fit inside padded bounds', async ({ page }) => {
        const header = page.locator('.g-topbar');
        const bounds = await header.locator('.g-topbar__inner').evaluate((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return {
            left: rect.left + parseFloat(style.paddingLeft),
            right: rect.right - parseFloat(style.paddingRight),
            clientWidth: document.documentElement.clientWidth,
            scrollWidth: document.documentElement.scrollWidth,
            controls: [...element.querySelectorAll('a, button')].map((control) => {
              const bounds = control.getBoundingClientRect();
              return { label: control.getAttribute('aria-label') || control.textContent, left: bounds.left, right: bounds.right };
            }),
          };
        });

        expect(bounds.scrollWidth).toBeLessThanOrEqual(bounds.clientWidth);
        for (const control of bounds.controls) {
          expect(control.left, control.label || 'header control').toBeGreaterThanOrEqual(bounds.left - 1);
          expect(control.right, control.label || 'header control').toBeLessThanOrEqual(bounds.right + 1);
        }

        await header.locator('button', { has: page.locator('.pi-sun, .pi-moon') }).click();
        await expect.poll(() => page.locator('html').evaluate((element) => element.classList.contains('dark-theme'))).toBe(theme !== 'dark');
      });

      if (width < 768) {
        test('drawer opens and dismisses with the keyboard', async ({ page }) => {
          const menu = page.locator('.g-topbar button', { has: page.locator('.pi-bars') });
          await menu.focus();
          await expect(menu).toBeFocused();
          await page.keyboard.press('Enter');
          await expect(page.getByRole('complementary')).toBeVisible();
          await page.keyboard.press('Escape');
          await expect(page.getByRole('complementary')).toBeHidden();
          await expect(menu).toBeFocused();
        });
      }
    });
  }
}
