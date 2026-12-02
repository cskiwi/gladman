import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { AuthService } from '@app/frontend-modules-auth/service';
import { SyncDashboardComponent } from '@app/frontend-pages-sync-admin';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Apollo } from 'apollo-angular';
import { MessageService } from 'primeng/api';
import { of, Subject, throwError } from 'rxjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { IndexType, PageAdminComponent } from './page-admin.component';

@Component({ selector: 'app-sync-dashboard', template: '' })
class SyncDashboardStub {}

const locales = [
  { locale: 'en', names: ['Players', 'Clubs', 'Competition Events', 'Tournament Events'] },
  { locale: 'nl_BE', names: ['Spelers', 'Clubs', 'Competities', 'Toernooien'] },
  { locale: 'fr_BE', names: ['Joueurs', 'Clubs', 'Compétitions', 'Tournois'] },
];

describe('PageAdminComponent indexing operational feedback', () => {
  let component: PageAdminComponent;
  let translate: TranslateService;
  const allowed = signal(true);
  const mutate = jest.fn();
  const add = jest.fn();

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        { provide: Apollo, useValue: { mutate } },
        { provide: MessageService, useValue: { add } },
        { provide: AuthService, useValue: { user: signal(null), hasAnyPermission: () => allowed() } },
      ],
    });
    translate = TestBed.inject(TranslateService);
    for (const { locale } of locales) {
      const all = JSON.parse(readFileSync(join(__dirname, '../../../../../../backend/translate/assets/i18n', locale, 'all.json'), 'utf8'));
      translate.setTranslation(locale, { all });
    }
    allowed.set(true);
    mutate.mockReset();
    add.mockReset();
    component = TestBed.runInInjectionContext(() => new PageAdminComponent());
  });

  it.each([
    { locale: 'en', denied: 'Access Denied', empty: 'No Selection' },
    { locale: 'nl_BE', denied: 'Toegang geweigerd', empty: 'Geen selectie' },
    { locale: 'fr_BE', denied: 'Accès refusé', empty: 'Aucune sélection' },
  ])('localizes denial and empty selection without a mutation in $locale', async ({ locale, denied, empty }) => {
    translate.use(locale);
    allowed.set(false);
    component.selectAll();
    await component.onSubmit();
    expect(add).toHaveBeenLastCalledWith({
      severity: 'error',
      summary: denied,
      detail: translate.instant('all.admin.panel.searchIndex.feedback.accessDeniedDetail'),
    });
    allowed.set(true);
    component.selectNone();
    await component.onSubmit();
    expect(add).toHaveBeenLastCalledWith({
      severity: 'warn',
      summary: empty,
      detail: translate.instant('all.admin.panel.searchIndex.feedback.noSelectionDetail'),
    });
    expect(mutate).not.toHaveBeenCalled();
    expect(component.loading()).toBe(false);
  });

  it.each([
    { locale: 'en', summary: 'Indexing Complete' },
    { locale: 'nl_BE', summary: 'Indexering voltooid' },
    { locale: 'fr_BE', summary: 'Indexation terminée' },
  ])('localizes successful indexing feedback in $locale', async ({ locale, summary }) => {
    translate.use(locale);
    component.indexForm.patchValue({ players: true, tournamentEvents: true });
    mutate.mockReturnValue(of({ data: { indexAll: true } }));
    await component.onSubmit();
    expect(mutate).toHaveBeenCalledWith(
      expect.objectContaining({ variables: { input: { types: [IndexType.PLAYERS, IndexType.TOURNAMENT_EVENTS] } } }),
    );
    expect(add).toHaveBeenCalledWith({
      severity: 'success',
      summary,
      detail: translate.instant('all.admin.panel.searchIndex.completed'),
    });
    expect(component.loading()).toBe(false);
    expect(component.error()).toBeNull();
  });

  it.each([
    { locale: 'en', summary: 'Indexing Failed', retry: 'Failed to perform indexing operation. Please try again.' },
    { locale: 'nl_BE', summary: 'Indexering mislukt', retry: 'De indexering is mislukt. Probeer het opnieuw.' },
    { locale: 'fr_BE', summary: "Échec de l'indexation", retry: "L'indexation a échoué. Veuillez réessayer." },
  ])('localizes failure and retains a translatable inline error in $locale', async ({ locale, summary, retry }) => {
    translate.use(locale);
    component.indexForm.patchValue({ clubs: true });
    const failure = new Error('Synthetic indexing failure');
    const log = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    try {
      mutate.mockReturnValue(throwError(() => failure));
      await component.onSubmit();
      expect(log).toHaveBeenCalledWith('Indexing error:', failure);
      expect(add).toHaveBeenCalledWith({
        severity: 'error',
        summary,
        detail: translate.instant('all.admin.panel.searchIndex.feedback.failedDetail'),
      });
      expect(component.error()).toBe('all.admin.panel.searchIndex.feedback.retry');
      const errorKey = component.error();
      if (errorKey === null) throw new Error('Expected an inline indexing error');
      expect(translate.instant(errorKey)).toBe(retry);
      expect(component.loading()).toBe(false);
      expect(component.indexForm.controls.clubs.value).toBe(true);
      translate.use(locale === 'nl_BE' ? 'fr_BE' : 'nl_BE');
      expect(translate.instant(errorKey)).not.toBe(retry);
    } finally {
      log.mockRestore();
    }
  });

  it('clears the inline error during retry and uses the completion-time locale without changing the payload', async () => {
    translate.use('en');
    component.selectAll();
    component.error.set('all.admin.panel.searchIndex.feedback.retry');
    const response = new Subject<{ data: { indexAll: boolean } }>();
    mutate.mockReturnValue(response);
    const submission = component.onSubmit();
    expect(component.loading()).toBe(true);
    expect(component.error()).toBeNull();
    expect(add).not.toHaveBeenCalled();
    translate.use('nl_BE');
    response.next({ data: { indexAll: true } });
    response.complete();
    await submission;
    expect(mutate).toHaveBeenCalledTimes(1);
    expect(mutate).toHaveBeenCalledWith(
      expect.objectContaining({
        variables: { input: { types: [IndexType.PLAYERS, IndexType.CLUBS, IndexType.COMPETITION_EVENTS, IndexType.TOURNAMENT_EVENTS] } },
      }),
    );
    expect(add).toHaveBeenCalledWith({
      severity: 'success',
      summary: 'Indexering voltooid',
      detail: 'Indexering voltooid',
    });
    expect(component.loading()).toBe(false);
    expect(component.indexForm.getRawValue()).toEqual({
      players: true,
      clubs: true,
      competitionEvents: true,
      tournamentEvents: true,
    });
  });
});

describe('PageAdminComponent indexing static copy', () => {
  const originalResizeObserver = globalThis.ResizeObserver;
  let fixture: ComponentFixture<PageAdminComponent>;
  let translate: TranslateService;
  const mutate = jest.fn();

  beforeAll(() => {
    globalThis.ResizeObserver = class {
      observe = jest.fn();
      unobserve = jest.fn();
      disconnect = jest.fn();
    };
  });

  afterAll(() => {
    globalThis.ResizeObserver = originalResizeObserver;
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageAdminComponent, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        { provide: Apollo, useValue: { mutate } },
        { provide: AuthService, useValue: { user: signal(null), hasAnyPermission: () => true } },
      ],
    })
      .overrideComponent(PageAdminComponent, {
        remove: { imports: [SyncDashboardComponent] },
        add: { imports: [SyncDashboardStub] },
      })
      .compileComponents();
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
