import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AuthService } from '@app/frontend-modules-auth/service';
import { TranslateModule } from '@ngx-translate/core';
import { of } from 'rxjs';
import { SyncJob } from '../../models';
import { SyncApiService } from '../../services';
import { WebSocketSyncService } from '../../services/websocket-sync.service';
import { OverviewTabComponent } from './overview-tab.component';
import { OverviewTabService } from './overview-tab.service';

describe('OverviewTabComponent', () => {
  it('keeps the parent toggle clickable across child progress updates', () => {
    const child: SyncJob = { id: '2', queueName: 'tournament-event', name: 'Draw', data: '{}', status: 'active', progress: 0 };
    const parent = { ...child, id: '1', name: 'tournament-event-sync', data: '{"metadata":{"displayName":"Event: Spring Open"}}', children: [child] };
    const recentJobs = signal([parent]);
    const toggleJobExpansion = jest.fn();
    const overview = {
      recentJobs,
      recentJobsLoading: signal(false),
      queueStats: signal(null),
      queueStatsLoading: signal(true),
      flattenJobsForDisplay: OverviewTabService.prototype.flattenJobsForDisplay,
      toggleJobExpansion,
      webSocketService: { unsubscribeFromQueueStats: jest.fn(), unsubscribeFromJobUpdates: jest.fn() },
    };
    TestBed.configureTestingModule({
      imports: [OverviewTabComponent, TranslateModule.forRoot()],
      providers: [{ provide: SyncApiService, useValue: {} }],
    }).overrideComponent(OverviewTabComponent, {
      remove: { providers: [OverviewTabService] },
      add: { providers: [{ provide: OverviewTabService, useValue: overview }] },
    });
    const fixture = TestBed.createComponent(OverviewTabComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelector('tbody td:nth-child(2)')?.textContent?.trim()).toBe('1');
    expect(host.querySelector('tbody td:nth-child(3)')?.textContent?.trim()).toBe('Event: Spring Open');
    const toggle = host.querySelector<HTMLButtonElement>('tbody td:first-child button')!;
    toggle.focus();

    recentJobs.set([{ ...parent, children: [{ ...child, progress: 50 }] }]);
    fixture.detectChanges();

    expect(document.activeElement).toBe(toggle);
    toggle.click();
    expect(toggleJobExpansion).toHaveBeenCalledWith(expect.objectContaining({ id: parent.id, queueName: parent.queueName }));
  });

  it('keeps matching job numbers from different queues separate during expansion and live updates', () => {
    const tournament: SyncJob = { id: '1', queueName: 'tournament-event', name: 'Tournament', data: '{}', status: 'active', progress: 0 };
    const competition = { ...tournament, queueName: 'competition-event', name: 'Competition' };
    const jobs = [tournament, competition, { ...tournament, id: '2', parentId: '1' }, { ...competition, id: '2', parentId: '1' }];
    const setJobUpdateHandler = jest.fn<void, [(job: SyncJob) => void]>();
    const socket = {
      setJobUpdateHandler,
      isConnected: signal(false),
      queueStats: signal(null),
      setQueueStatsLoading: jest.fn(),
      setRecentJobsLoading: jest.fn(),
      setInitialQueueStats: jest.fn(),
    };
    TestBed.configureTestingModule({
      providers: [
        OverviewTabService,
        { provide: AuthService, useValue: {} },
        { provide: WebSocketSyncService, useValue: socket },
        { provide: SyncApiService, useValue: { getStatus: () => of({ queues: {} }), getRecentJobs: () => of(jobs) } },
      ],
    });
    const service = TestBed.inject(OverviewTabService);
    service.toggleJobExpansion(tournament);
    setJobUpdateHandler.mock.calls[0][0]({ ...competition, progress: 60 });
    expect(service.recentJobs()).toMatchObject([
      { ...tournament, expanded: true, children: [{ queueName: tournament.queueName, id: '2' }] },
      { ...competition, expanded: false, progress: 60, children: [{ queueName: competition.queueName, id: '2' }] },
    ]);
  });
});
