import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { TournamentEvent } from '@app/models';
import { GeneralSettingsComponent } from './general-settings.component';

describe('GeneralSettingsComponent', () => {
  it('loads and saves tournament range dates without using registration close date', async () => {
    await TestBed.configureTestingModule({
      imports: [GeneralSettingsComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const fixture = TestBed.createComponent(GeneralSettingsComponent);
    const firstDay = new Date('2027-06-10T00:00:00.000Z');
    const lastDay = new Date('2027-06-12T00:00:00.000Z');
    fixture.componentRef.setInput('tournament', {
      id: 'event',
      name: 'Tournament',
      firstDay,
      closeDate: new Date('2027-06-01T00:00:00.000Z'),
      dates: `${firstDay.toISOString()},${lastDay.toISOString()}`,
    } as TournamentEvent);
    fixture.detectChanges();

    const component = fixture.componentInstance;
    const saved = jest.fn();
    component.saveSettingsRequested.subscribe(saved);
    component.settingsForm.controls.name.setValue('Updated tournament');
    component.saveSettings();

    expect(component.settingsForm.controls.tournamentDates.value).toEqual([firstDay, lastDay]);
    expect(saved).toHaveBeenCalledWith(
      expect.objectContaining({
        firstDay,
        dates: `${firstDay.toISOString()},${lastDay.toISOString()}`,
      }),
    );
    expect(saved.mock.calls[0][0].dates).not.toContain('2027-06-01');
  });
});
