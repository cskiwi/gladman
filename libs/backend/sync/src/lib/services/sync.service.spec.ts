import { getQueueToken } from '@nestjs/bullmq';
import { Test } from '@nestjs/testing';
import { COMPETITION_EVENT_QUEUE, TOURNAMENT_EVENT_QUEUE } from '../queues/sync.queue';
import { childJobOptions, uniqueByCode } from '../utils/job.utils';
import { SyncService } from './sync.service';

jest.mock(
  '@app/models',
  () => ({
    TournamentEvent: { findOne: async ({ where }: { where: { id: string } }) => (where.id === 'tournament' ? { name: 'Spring Open' } : null) },
    CompetitionEvent: { findOne: async () => ({ name: 'Spring League' }) },
  }),
  { virtual: true },
);
jest.mock('@app/models-enum', () => ({}), { virtual: true });
jest.mock('@app/utils/comp', () => ({}), { virtual: true });

describe('Sync job identity', () => {
  it.each([
    ['tournament', TOURNAMENT_EVENT_QUEUE, 'Spring Open'],
    ['competition', COMPETITION_EVENT_QUEUE, 'Spring League'],
  ])('lets BullMQ number every %s sync and supplies the event label', async (eventId, queueName, label) => {
    const add = jest.fn();
    const module = await Test.createTestingModule({
      providers: [SyncService, { provide: getQueueToken(queueName), useValue: { add } }],
    })
      .useMocker(() => ({}))
      .compile();
    const service = module.get(SyncService);
    for (const includeSubComponents of [true, true, false]) {
      await service.queueEventSync(eventId, includeSubComponents);
      expect(add).toHaveBeenLastCalledWith(
        `${eventId}-event-sync`,
        {
          eventId,
          includeSubComponents,
          metadata: { displayName: `Event: ${label}` },
        },
        { priority: 4 },
      );
    }
    expect(add).toHaveBeenCalledTimes(3);
    await module.close();
  });

  it('links children to the actual parent without overriding numbering or using incompatible deduplication options', () => {
    const parent = { id: '42', queueQualifiedName: 'bull:tournament-event' };
    const options = childJobOptions(parent);
    expect(options.jobId).toBeUndefined();
    expect(options.deduplication).toBeUndefined();
    expect(options.parent).toEqual({ id: '42', queue: parent.queueQualifiedName });
  });

  it('only merges duplicate child codes within a single batch', () => {
    const draws = [{ Code: '12345678:A' }, { Code: '12345678:B' }];
    expect(uniqueByCode([...draws, ...draws])).toEqual(draws);
    expect(uniqueByCode(draws)).toEqual(draws);
  });
});
