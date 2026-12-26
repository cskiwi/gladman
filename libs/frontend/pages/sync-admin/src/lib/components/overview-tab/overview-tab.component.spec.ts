import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { SyncJob } from '../../models';
import { SyncApiService } from '../../services';
import { OverviewTabComponent } from './overview-tab.component';
import { OverviewTabService } from './overview-tab.service';

describe('OverviewTabComponent', () => {
  it('keeps the parent toggle clickable across child progress updates', () => {
    const child: SyncJob = { id: 'child', name: 'Draw', data: '{}', status: 'active', progress: 0 };
    const parent = { ...child, id: 'parent', name: 'Tournament', children: [child] };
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
    const toggle = host.querySelector<HTMLButtonElement>('tbody td:first-child button')!;
    toggle.focus();

    recentJobs.set([{ ...parent, children: [{ ...child, progress: 50 }] }]);
    fixture.detectChanges();

    expect(document.activeElement).toBe(toggle);
    toggle.click();
    expect(toggleJobExpansion).toHaveBeenCalledWith(parent.id);
  });
});
