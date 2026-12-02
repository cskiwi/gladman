import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TournamentEvent } from '@app/models';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { PanelModule } from 'primeng/panel';

@Component({
  selector: 'app-general-settings',
  standalone: true,
  imports: [ReactiveFormsModule, TranslateModule, ButtonModule, InputTextModule, DatePickerModule, CheckboxModule, PanelModule],
  templateUrl: './general-settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GeneralSettingsComponent {
  tournament = input.required<TournamentEvent>();
  updating = input<boolean>(false);

  saveSettingsRequested = output<{
    name?: string;
    firstDay?: Date;
    dates?: string;
    enrollmentOpenDate?: Date;
    enrollmentCloseDate?: Date;
    official?: boolean;
    allowGuestEnrollments?: boolean;
    schedulePublished?: boolean;
  }>();

  // Tournament settings form
  settingsForm = new FormGroup({
    name: new FormControl<string>('', [Validators.required, Validators.maxLength(255)]),
    tournamentDates: new FormControl<Date[] | null>(null),
    enrollmentDates: new FormControl<Date[] | null>(null),
    official: new FormControl<boolean>(false),
    allowGuestEnrollments: new FormControl<boolean>(false),
    schedulePublished: new FormControl<boolean>(false),
  });

  constructor() {
    // Initialize form when tournament changes
    effect(() => {
      const t = this.tournament();
      if (t) {
        // Tournament dates (firstDay to last day)
        const tournamentDates = t.dates ? t.dates.split(',').map((date) => new Date(date.trim())) : t.firstDay ? [new Date(t.firstDay)] : null;

        // Enrollment open/close dates
        const enrollmentDates =
          t.enrollmentOpenDate && t.enrollmentCloseDate ? [new Date(t.enrollmentOpenDate), new Date(t.enrollmentCloseDate)] : null;

        this.settingsForm.patchValue({
          name: t.name,
          tournamentDates,
          enrollmentDates,
          official: t.official ?? false,
          allowGuestEnrollments: t.allowGuestEnrollments ?? false,
          schedulePublished: t.schedulePublished ?? false,
        });
      }
    });
  }

  saveSettings(): void {
    if (this.settingsForm.invalid) return;

    const values = this.settingsForm.value;

    // Extract dates from range pickers
    const tournamentDates = values.tournamentDates as Date[] | null;
    const enrollmentDates = values.enrollmentDates as Date[] | null;
    const dates = tournamentDates?.length ? tournamentDates.map((date) => date.toISOString()).join(',') : undefined;

    this.saveSettingsRequested.emit({
      name: values.name ?? undefined,
      firstDay: tournamentDates?.[0] ?? undefined,
      dates,
      enrollmentOpenDate: enrollmentDates?.[0] ?? undefined,
      enrollmentCloseDate: enrollmentDates?.[1] ?? undefined,
      official: values.official ?? undefined,
      allowGuestEnrollments: values.allowGuestEnrollments ?? undefined,
      schedulePublished: values.schedulePublished ?? undefined,
    });
  }
}
