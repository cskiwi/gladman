import { computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, Subscription } from 'rxjs';
import { AuthService } from '@app/frontend-modules-auth/service';
import { getJobKey, SyncJob } from '../../models/sync.models';
import { SyncApiService } from '../../services';
import { WebSocketSyncService } from '../../services/websocket-sync.service';

export class OverviewTabService {
  private readonly auth = inject(AuthService);
  private readonly syncApiService = inject(SyncApiService);
  readonly webSocketService = inject(WebSocketSyncService);
  private readonly destroyRef = inject(DestroyRef);
  private statsRequest?: Subscription;

  private _flatJobsList = signal<SyncJob[]>([]);
  readonly allJobs = this._flatJobsList.asReadonly();
  private _expansionStates = signal<Map<string, boolean>>(new Map());

  private _hierarchicalJobs = computed(() => {
    const flatJobs = this._flatJobsList();
    const expansionStates = this._expansionStates();
    if (flatJobs.length === 0) return [];
    return this.buildJobHierarchy([...flatJobs], expansionStates);
  });

  queueStats = this.webSocketService.queueStats;
  queueStatsLoading = this.webSocketService.queueStatsLoading;
  recentJobs = computed(() => this._hierarchicalJobs());
  recentJobsLoading = this.webSocketService.recentJobsLoading;

  constructor() {
    this.loadInitialData();
    this.webSocketService.setJobUpdateHandler((job: SyncJob) => this.handleJobUpdate(job));

    // Re-subscribe to WebSocket events when connection is established
    effect(() => {
      if (this.webSocketService.isConnected()) {
        this.webSocketService.subscribeToQueueStats();
        this.webSocketService.subscribeToJobUpdates();
      }
    });
  }

  refresh(): void {
    this.loadInitialData();
  }

  toggleJobExpansion(job: SyncJob): void {
    const key = getJobKey(job);
    const currentStates = this._expansionStates();
    const newStates = new Map(currentStates);
    newStates.set(key, !(newStates.get(key) ?? false));
    this._expansionStates.set(newStates);
  }

  flattenJobsForDisplay(jobs: SyncJob[], level = 0): Array<SyncJob & { level: number }> {
    const flattened: Array<SyncJob & { level: number }> = [];
    jobs.forEach((job) => {
      flattened.push({ ...job, level });
      if (job.expanded && job.children && job.children.length > 0) {
        flattened.push(...this.flattenJobsForDisplay(job.children, level + 1));
      }
    });
    return flattened;
  }

  private loadInitialData(): void {
    this.statsRequest?.unsubscribe();
    const previousStats = this.queueStats();
    this.webSocketService.setQueueStatsLoading(!previousStats);
    this.statsRequest = this.syncApiService
      .getStatus()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.webSocketService.setQueueStatsLoading(false)),
      )
      .subscribe({
        next: ({ queues }) => {
          // A live update received during the request takes precedence.
          if (this.queueStats() === previousStats) {
            this.webSocketService.setInitialQueueStats(queues);
          }
        },
        error: (error) => console.error('Failed to load queue statistics', error),
      });

    this.webSocketService.setRecentJobsLoading(true);
    this.syncApiService.getRecentJobs().subscribe({
      next: (jobs) => {
        this._flatJobsList.set(jobs);
        this.webSocketService.setRecentJobsLoading(false);
      },
      error: () => {
        this.webSocketService.setRecentJobsLoading(false);
      },
    });
  }

  private handleJobUpdate(job: SyncJob): void {
    const currentJobs = [...this._flatJobsList()];
    const existingIndex = currentJobs.findIndex((j) => j.queueName === job.queueName && j.id === job.id);
    if (existingIndex >= 0) {
      currentJobs[existingIndex] = { ...currentJobs[existingIndex], ...job };
    } else {
      currentJobs.unshift(job);
    }
    this._flatJobsList.set(currentJobs);
  }

  private buildJobHierarchy(jobs: SyncJob[], expansionStates: Map<string, boolean>): SyncJob[] {
    const jobMap = new Map<string, SyncJob>();
    const rootJobs: SyncJob[] = [];

    for (const job of jobs) {
      const key = getJobKey(job);
      jobMap.set(key, { ...job, children: [], expanded: expansionStates.get(key) ?? false });
    }

    for (const job of jobMap.values()) {
      const parent = job.parentId ? jobMap.get(getJobKey(job, job.parentId)) : undefined;
      if (parent?.children) {
        parent.children.push(job);
      } else {
        rootJobs.push(job);
      }
    }

    return rootJobs;
  }
}
