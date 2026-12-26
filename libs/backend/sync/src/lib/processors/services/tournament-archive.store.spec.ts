import { ConfigService } from '@nestjs/config';
import { mkdir, mkdtemp, readdir, readFile, rm, utimes, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { TournamentArchiveStore } from './tournament-archive.store';
import { ArchivedEvent } from './tournament-archive.types';

function createEvent(eventId: number, visualCodes: string[] = []): ArchivedEvent {
  return {
    eventPath: `/calendarevent/${eventId}/Event`,
    eventName: 'Event',
    category: '1 - 12',
    official: true,
    startDate: null,
    endDate: null,
    visualCodes,
  };
}

describe('TournamentArchiveStore', () => {
  let directory: string;
  let filePath: string;

  function createStore(): TournamentArchiveStore {
    return new TournamentArchiveStore({ get: () => filePath } as unknown as ConfigService);
  }

  beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), 'tournament-archive-'));
    filePath = join(directory, 'data', 'archive.json');
  });

  afterEach(async () => {
    await rm(directory, { recursive: true, force: true });
  });

  it('starts empty and keeps entries available to other instances', async () => {
    const calendarEvent = { eventPath: '/calendarevent/1/Event', eventName: 'Event', category: '1 - 12', official: true };
    await expect(createStore().findCalendar(2024)).resolves.toBeUndefined();
    await createStore().add({ calendars: [{ year: 2024, events: [calendarEvent] }], events: [createEvent(1)] });
    await expect(createStore().findCalendar(2024)).resolves.toEqual([calendarEvent]);
    await expect(createStore().findEvent('/calendarevent/1/Renamed')).resolves.toEqual(createEvent(1));
    await expect(createStore().findEvent('/calendarevent/2/Event')).resolves.toBeUndefined();
  });

  it('never replaces a stored entry', async () => {
    await createStore().add({ events: [createEvent(1, ['FIRST'])] });
    await createStore().add({ events: [createEvent(1)] });
    await expect(createStore().findEvent('/calendarevent/1/Event')).resolves.toEqual(createEvent(1, ['FIRST']));
  });

  it('replaces modern calendars until they are final', async () => {
    const createCalendar = (isFinal: boolean, visualCode: string) => ({
      isFinal,
      tournaments: [{ visualCode, eventUrl: '', eventName: 'Event', category: '1 - 12', official: true }],
    });
    await createStore().add({ modernCalendars: { 2026: createCalendar(false, 'FIRST') } });
    await createStore().add({ modernCalendars: { 2026: createCalendar(true, 'FINAL') } });
    await createStore().add({ modernCalendars: { 2026: createCalendar(true, 'LATER') } });
    await expect(createStore().findModernCalendar(2026)).resolves.toEqual(createCalendar(true, 'FINAL'));
  });

  it('keeps every entry when several workers write at once', async () => {
    const eventIds: number[] = Array.from({ length: 20 }, (_value, index) => index + 1);
    await Promise.all(eventIds.map((eventId) => createStore().add({ events: [createEvent(eventId)] })));
    const archive = JSON.parse(await readFile(filePath, 'utf-8'));
    expect(Object.keys(archive.events).map(Number)).toEqual(eventIds);
    await expect(readdir(join(directory, 'data'))).resolves.toEqual(['archive.json']);
  });

  it('refuses to overwrite a corrupt file', async () => {
    await mkdir(join(directory, 'data'));
    await writeFile(filePath, '{ broken');
    await expect(createStore().add({ events: [createEvent(1)] })).rejects.toThrow();
    await expect(readFile(filePath, 'utf-8')).resolves.toBe('{ broken');
  });

  it('recovers from a lock left behind by a crashed worker', async () => {
    const crashedAt = new Date(Date.now() - 60_000);
    await mkdir(`${filePath}.lock`, { recursive: true });
    await utimes(`${filePath}.lock`, crashedAt, crashedAt);
    await createStore().add({ events: [createEvent(1)] });
    await expect(createStore().findEvent('/calendarevent/1/Event')).resolves.toBeDefined();
  });
});
