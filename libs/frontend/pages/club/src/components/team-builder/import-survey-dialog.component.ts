import { Component, inject, signal } from '@angular/core';
import type { Player } from '@app/models';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ProgressBarModule } from 'primeng/progressbar';
import { FileUploadModule } from 'primeng/fileupload';
import type { FileUploadHandlerEvent } from 'primeng/fileupload';
import { MessageModule } from 'primeng/message';
import { AutoFocus } from 'primeng/autofocus';
import { ExcelParserService } from '../../pages/detail/tabs/team-builder/services/excel-parser.service';
import { PlayerMatcherService } from '../../pages/detail/tabs/team-builder/services/player-matcher.service';
import type { MatchResult } from '../../pages/detail/tabs/team-builder/services/player-matcher.service';

@Component({
  selector: 'app-import-survey-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    ButtonModule,
    TableModule,
    TagModule,
    AutoCompleteModule,
    ProgressBarModule,
    FileUploadModule,
    MessageModule,
    AutoFocus,
  ],
  providers: [ExcelParserService, PlayerMatcherService],
  templateUrl: './import-survey-dialog.component.html',
})
export class ImportSurveyDialogComponent {
  private readonly dialogRef = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly excelParser = inject(ExcelParserService);
  private readonly playerMatcher = inject(PlayerMatcherService);

  readonly systemId: string = this.config.data?.systemId ?? '';
  readonly clubPlayers: Player[] = this.config.data?.clubPlayers ?? [];
  readonly clubId: string = this.config.data?.clubId ?? '';

  step = signal<'upload' | 'matching' | 'review'>('upload');
  loading = signal(false);
  matchResults = signal<MatchResult[]>([]);
  playerSuggestions = signal<Player[]>([]);
  importError = signal(false);
  focusedResult = signal<MatchResult | null>(null);

  async onFileSelected(event: FileUploadHandlerEvent) {
    const file = event.files?.[0];
    if (!file) return;

    this.loading.set(true);
    this.importError.set(false);
    this.step.set('matching');

    try {
      const responses = await this.excelParser.parseFile(file);
      const results = await this.playerMatcher.matchPlayers(responses, this.systemId, this.clubPlayers);
      this.matchResults.set(results);
      this.step.set('review');
    } catch (err) {
      console.error('Failed to parse/match survey', err);
      this.importError.set(true);
      this.step.set('upload');
    } finally {
      this.loading.set(false);
    }
  }

  async searchPlayer(event: { query: string }) {
    const results = await this.playerMatcher.searchPlayerByName(event.query, this.clubPlayers);
    this.playerSuggestions.set(results);
  }

  onPlayerSelected(result: MatchResult, player: Player) {
    this.focusedResult.set(result);
    result.player = player;
    result.confidence = 'high';
    result.editing = false;
    result.survey.matchedPlayerId = player.id;
    result.survey.matchedPlayerName = player.fullName;
    result.survey.matchConfidence = 'high';
    // Trigger reactivity
    this.matchResults.set([...this.matchResults()]);
  }

  getConfidenceSeverity(confidence: string): 'success' | 'warn' | 'danger' | 'info' {
    switch (confidence) {
      case 'high':
        return 'success';
      case 'medium':
        return 'warn';
      case 'low':
        return 'danger';
      default:
        return 'info';
    }
  }

  toggleCreateNew(result: MatchResult) {
    this.focusedResult.set(result);
    result.createNew = !result.createNew;
    this.matchResults.set([...this.matchResults()]);
  }

  startEditing(result: MatchResult) {
    this.focusedResult.set(result);
    result.editing = true;
    this.matchResults.set([...this.matchResults()]);
  }

  get matchedCount(): number {
    return this.matchResults().filter((r) => r.player).length;
  }

  get createNewCount(): number {
    return this.matchResults().filter((r) => !r.player && r.createNew).length;
  }

  get totalCount(): number {
    return this.matchResults().length;
  }

  get actionableCount(): number {
    return this.matchedCount + this.createNewCount;
  }

  confirm() {
    this.dialogRef.close(this.matchResults());
  }

  cancel() {
    this.dialogRef.close(null);
  }
}
