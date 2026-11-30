import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { AuthService } from '@app/frontend-modules-auth/service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Apollo } from 'apollo-angular';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PageAdminComponent } from './page-admin.component';

const locales = [
  { locale: 'en', names: ['Players', 'Clubs', 'Competition Events', 'Tournament Events'] },
  { locale: 'nl_BE', names: ['Spelers', 'Clubs', 'Competities', 'Toernooien'] },
  { locale: 'fr_BE', names: ['Joueurs', 'Clubs', 'Compétitions', 'Tournois'] },
];

describe('PageAdminComponent indexing static copy', () => {
  let fixture: ComponentFixture<PageAdminComponent>;
  let translate: TranslateService;
  const mutate = jest.fn();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageAdminComponent, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        { provide: Apollo, useValue: { mutate } },
        { provide: AuthService, useValue: { user: signal(null), hasAnyPermission: () => true } },
      ],
    }).compileComponents();
    translate = TestBed.inject(TranslateService);
    for (const { locale } of locales) {
      const all = JSON.parse(readFileSync(join(__dirname, '../../../../../../backend/translate/assets/i18n', locale, 'all.json'), 'utf8'));
      translate.setTranslation(locale, { all });
    }
    translate.use('en');
    mutate.mockReset();
    fixture = TestBed.createComponent(PageAdminComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it.each(locales)('renders instructions, native checkbox names and information in $locale', async ({ locale, names }) => {
    translate.use(locale);
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;
    const labels = Array.from(host.querySelectorAll<HTMLLabelElement>('form label'));
    expect(labels.map((label) => label.textContent?.trim())).toEqual(names);
    labels.forEach((label) => {
      const input = host.querySelector<HTMLInputElement>(`input[id="${label.htmlFor}"]`);
      expect(input?.type).toBe('checkbox');
      expect(input?.labels?.item(0)).toBe(label);
    });
    expect(host.querySelector('form')?.previousElementSibling?.textContent?.trim()).toBe(
      translate.instant('all.admin.panel.searchIndex.instructions'),
    );
    const items = Array.from(host.querySelectorAll('ul li'));
    expect(items).toHaveLength(4);
    fixture.componentInstance.indexTypes.forEach((type, index) => {
      expect(items[index].querySelector('strong')?.textContent?.trim()).toBe(`${names[index]}:`);
      expect(items[index].textContent).toContain(translate.instant(`all.admin.panel.information.types.${type.key}`));
    });
    expect(host.textContent).not.toContain('all.admin.panel.searchIndex.instructions');
    expect(mutate).not.toHaveBeenCalled();
  });

  it('switches languages without recreating checkboxes or losing the selection', async () => {
    const host: HTMLElement = fixture.nativeElement;
    const inputs = Array.from(host.querySelectorAll<HTMLInputElement>('form input[type="checkbox"]'));
    inputs[0].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.indexForm.controls.players.value).toBe(true);

    for (const { locale, names } of locales.slice(1)) {
      translate.use(locale);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(Array.from(host.querySelectorAll('form input[type="checkbox"]'))).toEqual(inputs);
      expect(inputs[0].checked).toBe(true);
      expect(inputs[0].labels?.item(0)?.textContent?.trim()).toBe(names[0]);
      expect(fixture.componentInstance.indexForm.controls.players.value).toBe(true);
    }
    expect(mutate).not.toHaveBeenCalled();
  });

  it('preserves localized select-all/select-none actions without submitting indexing', async () => {
    translate.use('nl_BE');
    fixture.detectChanges();
    await fixture.whenStable();
    const host: HTMLElement = fixture.nativeElement;
    const actions = Array.from(host.querySelectorAll<HTMLButtonElement>('form button[type="button"]'));
    expect(actions.map((button) => button.textContent?.trim())).toEqual(['Alles selecteren', 'Niets selecteren']);
    actions[0].click();
    fixture.detectChanges();
    const inputs = Array.from(host.querySelectorAll<HTMLInputElement>('form input[type="checkbox"]'));
    expect(inputs).toHaveLength(4);
    expect(inputs.every((input) => input.checked)).toBe(true);
    actions[1].click();
    fixture.detectChanges();
    expect(inputs.every((input) => !input.checked)).toBe(true);
    expect(mutate).not.toHaveBeenCalled();
  });
});
