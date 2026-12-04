import { expect, test, type Locator } from '@playwright/test';

async function labelContrast(label: Locator): Promise<number> {
  await expect(label).toHaveCSS('background-color', /oklch/);
  await label.evaluate(async (element) => {
    getComputedStyle(element).getPropertyValue('color');
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
  });
  return label.evaluate((element) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas is required to resolve theme colors to sRGB');

    const luminance = (color: string): number => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const channels = [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).map((value) => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };

    const style = getComputedStyle(element);
    context.fillStyle = style.backgroundColor;
    context.fillRect(0, 0, 1, 1);
    if (context.getImageData(0, 0, 1, 1).data[3] !== 255) {
      throw new Error('Expected the native on-variant floating label to have an opaque background');
    }
    const foreground = luminance(style.color);
    const background = luminance(style.backgroundColor);
    return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
  });
}

for (const { width, fields } of [
  { width: 320, fields: ['assembly-captain', 'assembly-add-player'] },
  { width: 1440, fields: ['assembly-captain', 'assembly-add-player', 'time-range-select', 'weeks-input'] },
]) {
  for (const theme of ['light', 'dark'] as const) {
    test.describe(`assembly FloatLabel at ${width}px in ${theme} mode`, () => {
      test.use({ viewport: { width, height: 900 }, colorScheme: theme });

      test('focused labels have AA contrast across all mounted controls', async ({ page }) => {
        const unexpectedOperations: string[] = [];
        await page.route('**/graphql', async (route) => {
          const operation = route.request().postDataJSON().operationName;
          const responses: Record<string, object> = {
            CompetitionYearsCompetition: { competitionEvents: [{ season: 2026 }] },
            GetEncountersForTeam: { competitionEncounters: [] },
            GetRankingSystem: { rankingSystem: null },
            TeamInfo: {
              team: {
                id: 'dr-031-team',
                captainId: null,
                clubId: null,
                teamNumber: 1,
                type: 'M',
                name: 'Contrast test team',
                season: 2026,
                link: null,
                teamPlayerMemberships: [],
                entries: [],
              },
            },
          };
          if (!responses[operation]) {
            unexpectedOperations.push(operation);
            await route.fulfill({ json: { errors: [{ message: `Unexpected operation: ${operation}` }] } });
            return;
          }
          await route.fulfill({ json: { data: responses[operation] } });
        });
        await page.route('**/api/v1/assembly/validate', (route) =>
          route.fulfill({
            json: {
              baseTeamIndex: 0,
              baseTeamPlayers: [],
              titularsIndex: 0,
              titularsPlayers: [],
              valid: true,
              errors: [],
              warnings: [],
            },
          }),
        );

        await page.goto('/competition/assembly?team=dr-031-team&season=2026');
        const captain = page.locator('#assembly-captain');
        await expect(captain).toHaveCount(1);
        await expect(captain).toBeVisible();
        await expect.poll(() => page.locator('html').evaluate((element) => element.classList.contains('dark-theme'))).toBe(theme === 'dark');

        await page.setViewportSize({ width: 1440, height: 900 });
        const timeRange = page.locator('#time-range-select');
        await expect(timeRange).toBeVisible();
        await timeRange.focus();
        await page.keyboard.press('Space');
        await expect(page.getByRole('listbox')).toBeVisible();
        await page.keyboard.press('End');
        await page.keyboard.press('Enter');
        await expect(page.getByRole('listbox')).toBeHidden();
        await expect(timeRange).toBeFocused();
        await expect(page.locator('#weeks-input')).toHaveValue('52');
        await page.locator('#weeks-input').fill('12');
        await page.keyboard.press('Tab');
        await expect(page.locator('#weeks-input')).toHaveValue('12');
        await expect.poll(() => labelContrast(page.locator('label[for="weeks-input"]'))).toBeGreaterThanOrEqual(4.5);
        await page.setViewportSize({ width, height: 900 });
        await expect(page.locator('p-floatlabel')).toHaveCount(fields.length);

        for (const id of fields) {
          const control = page.locator(`#${id}`);
          const label = page.locator(`label[for="${id}"]`);
          await expect(control).toBeVisible();
          await expect(label).toBeVisible();
          await expect(control).toHaveAccessibleName(await label.innerText());
          await control.click();
          await expect(control).toBeFocused();
          const expectedColor = await label.evaluate(
            (element, theme) =>
              getComputedStyle(element)
                .getPropertyValue(theme === 'dark' ? '--p-form-field-float-label-focus-color' : '--p-text-color')
                .trim(),
            theme,
          );
          await expect(label).toHaveCSS('color', expectedColor);
          await expect.poll(() => labelContrast(label), { message: `${id} focused text must meet 4.5:1` }).toBeGreaterThanOrEqual(4.5);
          const bounds = await label.evaluate((element) => {
            const { left, right } = element.getBoundingClientRect();
            return { left, right };
          });
          expect(bounds.left).toBeGreaterThanOrEqual(0);
          expect(bounds.right).toBeLessThanOrEqual(width);
          await page.keyboard.press('Escape');
          await page.keyboard.press('Tab');
          await expect(control).not.toBeFocused();
        }

        await page.keyboard.press('Escape');
        await captain.focus();
        await page.keyboard.press('Escape');
        await expect(captain).toBeFocused();
        expect(unexpectedOperations).toEqual([]);
      });
    });
  }
}
