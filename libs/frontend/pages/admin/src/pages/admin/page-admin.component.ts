import { ChangeDetectionStrategy, Component, computed, inject, signal, OnInit, effect } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Apollo, gql } from 'apollo-angular';
import { ButtonModule } from 'primeng/button';
import { PanelModule } from 'primeng/panel';
import { CheckboxModule } from 'primeng/checkbox';
import { MessageModule } from 'primeng/message';
import { ProgressBarModule } from 'primeng/progressbar';
import { ToastModule } from 'primeng/toast';
import { TabsModule } from 'primeng/tabs';
import { MessageService } from 'primeng/api';
import { AuthService } from '@app/frontend-modules-auth/service';
import { PageHeaderComponent } from '@app/frontend-components/page-header';
import { SyncDashboardComponent } from '@app/frontend-pages-sync-admin';
import { lastValueFrom } from 'rxjs';

export enum IndexType {
  PLAYERS = 'PLAYERS',
  CLUBS = 'CLUBS',
  COMPETITION_EVENTS = 'COMPETITION_EVENTS',
  TOURNAMENT_EVENTS = 'TOURNAMENT_EVENTS',
}

const INDEX_ALL_MUTATION = gql`
  mutation IndexAll($input: IndexInput) {
    indexAll(input: $input)
  }
`;

@Component({
  selector: 'app-page-admin',
  imports: [
    PageHeaderComponent,
    TranslateModule,
    ReactiveFormsModule,
    ButtonModule,
    PanelModule,
    CheckboxModule,
    MessageModule,
    ProgressBarModule,
    ToastModule,
    TabsModule,
    SyncDashboardComponent,
  ],
  templateUrl: './page-admin.component.html',
  styleUrl: './page-admin.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [MessageService],
})
export class PageAdminComponent implements OnInit {
  private readonly apollo = inject(Apollo);
  private readonly messageService = inject(MessageService);
  private readonly translate = inject(TranslateService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // Loading and error states
  loading = signal(false);
  error = signal<string | null>(null);

  // Form for selecting index types
  indexForm = new FormGroup({
    players: new FormControl(false),
    clubs: new FormControl(false),
    competitionEvents: new FormControl(false),
    tournamentEvents: new FormControl(false),
  });

  // Check if user has admin access
  user = this.auth.user;
  hasAdminAccess = computed(() => {
    return this.auth.hasAnyPermission?.(['change:job']) ?? false;
  });

  // Tab management
  activeTabIndex = signal('0');

  constructor() {
    // Effect to update URL when tab changes
    effect(() => {
      const currentTab = this.activeTabIndex();
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { tab: currentTab },
        queryParamsHandling: 'merge',
      });
    });
  }

  ngOnInit(): void {
    // Initialize tab from URL query parameter
    const tabParam = this.route.snapshot.queryParams['tab'];
    if (tabParam && ['0', '1', '2'].includes(tabParam)) {
      this.activeTabIndex.set(tabParam);
    }
  }

  // Available index types with labels
  indexTypes = [
    { key: 'players', label: 'all.admin.panel.searchIndex.types.players', type: IndexType.PLAYERS },
    { key: 'clubs', label: 'all.admin.panel.searchIndex.types.clubs', type: IndexType.CLUBS },
    { key: 'competitionEvents', label: 'all.admin.panel.searchIndex.types.competitionEvents', type: IndexType.COMPETITION_EVENTS },
    { key: 'tournamentEvents', label: 'all.admin.panel.searchIndex.types.tournamentEvents', type: IndexType.TOURNAMENT_EVENTS },
  ];

  selectAll() {
    this.indexForm.patchValue({
      players: true,
      clubs: true,
      competitionEvents: true,
      tournamentEvents: true,
    });
  }

  selectNone() {
    this.indexForm.patchValue({
      players: false,
      clubs: false,
      competitionEvents: false,
      tournamentEvents: false,
    });
  }

  async onSubmit() {
    if (!this.hasAdminAccess()) {
      this.messageService.add({
        severity: 'error',
        summary: this.translate.instant('all.admin.panel.searchIndex.feedback.accessDenied'),
        detail: this.translate.instant('all.admin.panel.searchIndex.feedback.accessDeniedDetail'),
      });
      return;
    }

    const formValue = this.indexForm.value;
    const selectedTypes: IndexType[] = [];

    if (formValue.players) selectedTypes.push(IndexType.PLAYERS);
    if (formValue.clubs) selectedTypes.push(IndexType.CLUBS);
    if (formValue.competitionEvents) selectedTypes.push(IndexType.COMPETITION_EVENTS);
    if (formValue.tournamentEvents) selectedTypes.push(IndexType.TOURNAMENT_EVENTS);

    if (selectedTypes.length === 0) {
      this.messageService.add({
        severity: 'warn',
        summary: this.translate.instant('all.admin.panel.searchIndex.feedback.noSelection'),
        detail: this.translate.instant('all.admin.panel.searchIndex.feedback.noSelectionDetail'),
      });
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    try {
      const result = await lastValueFrom(
        this.apollo.mutate({
          mutation: INDEX_ALL_MUTATION,
          variables: {
            input: {
              types: selectedTypes,
            },
          },
        }),
      );

      const data = result?.data as { indexAll?: boolean };
      if (data?.indexAll) {
        this.messageService.add({
          severity: 'success',
          summary: this.translate.instant('all.admin.panel.searchIndex.feedback.completed'),
          detail: this.translate.instant('all.admin.panel.searchIndex.completed'),
        });
      }
    } catch (error) {
      console.error('Indexing error:', error);
      this.error.set('all.admin.panel.searchIndex.feedback.retry');
      this.messageService.add({
        severity: 'error',
        summary: this.translate.instant('all.admin.panel.searchIndex.feedback.failed'),
        detail: this.translate.instant('all.admin.panel.searchIndex.feedback.failedDetail'),
      });
    } finally {
      this.loading.set(false);
    }
  }
}
