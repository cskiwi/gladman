import { expect, test, type Locator, type Page } from '@playwright/test';

async function controlContrast(box: Locator) {
  await box.evaluate(async (element) => {
    getComputedStyle(element).getPropertyValue('border-top-color');
    await Promise.all(element.getAnimations().map((animation) => animation.finished));
  });
  return box.evaluate((element) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas is required to resolve theme colors');

    const pixel = (colors: string[]) => {
      context.clearRect(0, 0, 1, 1);
      for (const color of colors) {
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
      }
      const rgba = [...context.getImageData(0, 0, 1, 1).data];
      if (rgba[3] !== 255) throw new Error('Expected an opaque backing surface');
      return rgba.slice(0, 3);
    };
    const luminance = (rgb: number[]) => {
      const channels = rgb.map((value) => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const ratio = (a: number[], b: number[]) => {
      const first = luminance(a);
      const second = luminance(b);
      return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    };
    const backgrounds: string[] = [];
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
      backgrounds.unshift(getComputedStyle(parent).backgroundColor);
    }
    const style = getComputedStyle(element);
    const inside = [...backgrounds, style.backgroundColor];
    return {
      text: ratio(pixel([...inside, style.color]), pixel(inside)),
      inside: ratio(pixel([...inside, style.borderTopColor]), pixel(inside)),
      outside: ratio(pixel([...backgrounds, style.borderTopColor]), pixel(backgrounds)),
      focus: ratio(pixel([...backgrounds, style.outlineColor]), pixel(backgrounds)),
      border: style.borderTopColor,
      background: style.backgroundColor,
      outline: style.outlineColor,
    };
  });
}

async function checkBoundaries(control: Locator, page: Page) {
  const box = control.locator('..').locator('.p-checkbox-box');
  await page.mouse.move(0, 0);
  const normal = await controlContrast(box);
  const expectedBorder = await box.evaluate((element) => {
    const token = document.documentElement.classList.contains('dark-theme') ? '--p-form-field-border-color' : '--p-text-muted-color';
    return getComputedStyle(element).getPropertyValue(token).trim();
  });
  expect(normal.border).toBe(expectedBorder);
  console.log('Unchecked default', normal);
  expect(normal.inside).toBeGreaterThanOrEqual(3);
  expect(normal.outside).toBeGreaterThanOrEqual(3);
  await control.hover();
  const hover = await controlContrast(box);
  console.log('Unchecked hover', hover);
  expect(hover.inside).toBeGreaterThanOrEqual(3);
  expect(hover.outside).toBeGreaterThanOrEqual(3);
  await page.mouse.move(0, 0);
  await control.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(control).toBeFocused();
  await expect(box).toHaveCSS('outline-style', 'solid');
  await expect(box).toHaveCSS('outline-width', '1px');
  const focus = await controlContrast(box);
  console.log('Unchecked keyboard focus', focus);
  expect(focus.inside).toBeGreaterThanOrEqual(3);
  expect(focus.outside).toBeGreaterThanOrEqual(3);
  expect(focus.focus).toBeGreaterThanOrEqual(3);
}

async function checkOutlinedButton(button: Locator, page: Page, width: number) {
  const url = page.url();
  await expect(button).toHaveAccessibleName(/\S/);
  await expect(button).toBeEnabled();
  await page.locator('h1').click();
  await button.scrollIntoViewIfNeeded();
  const bounds = await button.evaluate((element) => {
    const { left, right } = element.getBoundingClientRect();
    return { left, right };
  });
  expect(bounds.left).toBeGreaterThanOrEqual(0);
  expect(bounds.right).toBeLessThanOrEqual(width);

  const checkState = async (state: string) => {
    const contrast = await controlContrast(button);
    console.log(`Outlined secondary ${state}`, contrast);
    expect.soft(contrast.text, `${state} label`).toBeGreaterThanOrEqual(4.5);
    expect.soft(contrast.inside, `${state} inner boundary`).toBeGreaterThanOrEqual(3);
    expect.soft(contrast.outside, `${state} outer boundary`).toBeGreaterThanOrEqual(3);
    return contrast;
  };
  await page.mouse.move(0, 0);
  await checkState('default');
  await button.hover();
  await checkState('hover');
  await page.mouse.down();
  try {
    await expect(button).toHaveJSProperty('type', 'button');
    expect(await button.evaluate((element) => element.matches(':active'))).toBe(true);
    await checkState('pressed');
  } finally {
    // Release outside the button so no download, submission or navigation is activated.
    await page.mouse.move(0, 0);
    await page.mouse.up();
  }
  await button.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('outline-style', 'solid');
  await expect(button).toHaveCSS('outline-width', '1px');
  const focus = await checkState('keyboard focus');
  expect.soft(focus.focus, 'keyboard outline').toBeGreaterThanOrEqual(3);
  await expect(page).toHaveURL(url);
}

for (const theme of ['light', 'dark'] as const) {
  for (const width of [320, 1440]) {
    test.describe(`native Checkbox at ${width}px in ${theme}`, () => {
      test.use({ viewport: { width, height: 900 }, colorScheme: theme });

      test('creation form preserves native Checkbox and outlined secondary Button contrast', async ({ page }) => {
        const unexpectedOperations: string[] = [];
        await page.route('**/graphql', async (route) => {
          const operation = route.request().postDataJSON().operationName;
          if (operation !== 'ClubForTournament') {
            unexpectedOperations.push(operation);
            await route.fulfill({ json: { errors: [{ message: `Unexpected operation: ${operation}` }] } });
            return;
          }
          await route.fulfill({
            json: {
              data: { club: { id: 'dr-032a-club', name: 'Contrast test club', fullName: 'Contrast test club', slug: 'contrast-test-club' } },
            },
          });
        });
        await page.goto('/tournament/create?clubId=dr-032a-club');
        const control = page.locator('#official');
        await expect(control).toBeVisible();
        await expect.poll(() => page.locator('html').evaluate((element) => element.classList.contains('dark-theme'))).toBe(theme === 'dark');
        await expect(control).toHaveAccessibleName(await page.locator('label[for="official"]').innerText());
        await expect(control).not.toBeChecked();
        await checkBoundaries(control, page);

        await page.keyboard.press('Space');
        await expect(control).toBeChecked();
        const box = page.locator('p-checkbox .p-checkbox-box');
        const primary = await box.evaluate((element) => getComputedStyle(element).getPropertyValue('--p-primary-color').trim());
        await expect(box).toHaveCSS('background-color', primary);
        await expect(box).toHaveCSS('border-top-color', primary);
        await page.keyboard.press('Space');
        await expect(control).not.toBeChecked();
        await page.locator('label[for="official"]').click();
        await expect(control).toBeChecked();
        await page.locator('label[for="official"]').click();
        await expect(control).not.toBeChecked();
        const bounds = await box.evaluate((element) => {
          const { x, width } = element.getBoundingClientRect();
          return { x, width };
        });
        expect(bounds.x).toBeGreaterThanOrEqual(0);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
        await checkOutlinedButton(page.locator('form button.p-button-secondary'), page, width);
        await expect(page.locator('button[type="submit"]')).toBeDisabled();
        expect(unexpectedOperations).toEqual([]);
      });
    });
  }

  test.describe(`native Checkbox assembly consumer in ${theme}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, colorScheme: theme });

    test('assembly preserves native Checkbox and outlined secondary Button contrast', async ({ page }) => {
      const unexpectedOperations: string[] = [];
      await page.route('**/graphql', async (route) => {
        const operation = route.request().postDataJSON().operationName;
        const responses: Record<string, object> = {
          CompetitionYearsCompetition: { competitionEvents: [{ season: 2026 }] },
          GetEncountersForTeam: { competitionEncounters: [] },
          GetRankingSystem: { rankingSystem: null },
          TeamInfo: {
            team: {
              id: 'dr-032a-team',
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
          json: { baseTeamIndex: 0, baseTeamPlayers: [], titularsIndex: 0, titularsPlayers: [], valid: true, errors: [], warnings: [] },
        }),
      );
      await page.goto('/competition/assembly?team=dr-032a-team&season=2026');
      const control = page.locator('p-checkbox input');
      await expect(control).toHaveCount(1);
      await expect(control).not.toBeChecked();
      await expect(control).toHaveAccessibleName(/\S/);
      await expect.poll(() => page.locator('html').evaluate((element) => element.classList.contains('dark-theme'))).toBe(theme === 'dark');
      await checkBoundaries(control, page);
      const download = page.locator('app-page-assembly > p-card button.p-button-secondary').first();
      await checkOutlinedButton(download, page, 1440);
      await page.setViewportSize({ width: 320, height: 900 });
      await expect(page.locator('p-checkbox')).toHaveCount(0);
      await checkOutlinedButton(download, page, 320);
      expect(unexpectedOperations).toEqual([]);
    });
  });
}
