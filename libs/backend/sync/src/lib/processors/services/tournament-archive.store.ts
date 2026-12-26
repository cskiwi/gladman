import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { ArchivedCalendarEvent, ArchivedEvent, ModernCalendar, TournamentArchive, TournamentArchiveAdditions } from './tournament-archive.types';

const DEFAULT_ARCHIVE_PATH = 'data/tournament-archive.json';
const RETRY_DELAY_MS = 50;
const MAX_LOCK_ATTEMPTS = 300;
const MAX_BUSY_ATTEMPTS = 40;
const STALE_LOCK_MS = 10_000;
/** Windows reports these while another process has the file open or is deleting it. */
const BUSY_ERROR_CODES: readonly string[] = ['EPERM', 'EBUSY', 'EACCES'];

/**
 * Persists scraped calendars and tournaments in one JSON file, shared by all worker processes.
 * Set TOURNAMENT_ARCHIVE_PATH to keep the file somewhere else, for example on a persistent volume.
 */
@Injectable()
export class TournamentArchiveStore {
  readonly filePath: string;

  constructor(configService: ConfigService) {
    this.filePath = resolve(configService.get<string>('TOURNAMENT_ARCHIVE_PATH') || DEFAULT_ARCHIVE_PATH);
  }

  /** Returns the stored calendar for a year, if it was archived before. */
  async findCalendar(year: number): Promise<ArchivedCalendarEvent[] | undefined> {
    return (await this.readArchive()).calendars[year];
  }

  /** Returns the stored calendar of the current site for a year, which can still change unless it is final. */
  async findModernCalendar(year: number): Promise<ModernCalendar | undefined> {
    return (await this.readArchive()).modernCalendars[year];
  }

  /** Returns the stored event page for a legacy event path, if it was archived before. */
  async findEvent(eventPath: string): Promise<ArchivedEvent | undefined> {
    return (await this.readArchive()).events[this.getEventId(eventPath)];
  }

  /** Adds entries to the file. Stored entries are kept as they are, except modern calendars that are not final yet. */
  async add({ calendars = [], modernCalendars = {}, events = [] }: TournamentArchiveAdditions): Promise<void> {
    await this.executeLocked(async (): Promise<void> => {
      const archive: TournamentArchive = await this.readArchive();
      const finalCalendars = Object.fromEntries(Object.entries(archive.modernCalendars).filter(([, calendar]) => calendar.isFinal));
      const updatedArchive: TournamentArchive = {
        calendars: { ...Object.fromEntries(calendars.map(({ year, events: calendarEvents }) => [year, calendarEvents])), ...archive.calendars },
        modernCalendars: { ...archive.modernCalendars, ...modernCalendars, ...finalCalendars },
        events: { ...Object.fromEntries(events.map((event) => [this.getEventId(event.eventPath), event])), ...archive.events },
      };
      const temporaryPath = `${this.filePath}.tmp`;
      await writeFile(temporaryPath, `${JSON.stringify(updatedArchive, null, 2)}\n`, 'utf-8');
      await this.retryWhileBusy(() => rename(temporaryPath, this.filePath));
    });
  }

  private getEventId(eventPath: string): string {
    const eventId: string | undefined = /\/calendarevent\/(\d+)\//i.exec(eventPath)?.[1];
    if (!eventId) {
      throw new Error(`Unrecognized calendar event path: ${eventPath}`);
    }
    return eventId;
  }

  private async readArchive(): Promise<TournamentArchive> {
    try {
      const content: string = await this.retryWhileBusy(() => readFile(this.filePath, 'utf-8'));
      const archive = JSON.parse(content) as Partial<TournamentArchive> | null;
      if (!archive?.calendars || !archive.events) {
        throw new Error(`Invalid tournament archive: ${this.filePath}`);
      }
      return { calendars: archive.calendars, modernCalendars: archive.modernCalendars ?? {}, events: archive.events };
    } catch (err) {
      if (this.hasErrorCode(err, ['ENOENT'])) {
        return { calendars: {}, modernCalendars: {}, events: {} };
      }
      throw err;
    }
  }

  private async executeLocked(action: () => Promise<void>): Promise<void> {
    const lockPath = `${this.filePath}.lock`;
    await mkdir(dirname(this.filePath), { recursive: true });
    await this.acquireLock(lockPath);
    try {
      await action();
    } finally {
      await rm(lockPath, { recursive: true, force: true });
    }
  }

  private async acquireLock(lockPath: string): Promise<void> {
    for (let attempt = 0; attempt < MAX_LOCK_ATTEMPTS; attempt++) {
      try {
        await mkdir(lockPath);
        return;
      } catch (err) {
        if (!this.hasErrorCode(err, ['EEXIST', ...BUSY_ERROR_CODES])) {
          throw err;
        }
      }
      if (await this.isLockStale(lockPath)) {
        await rm(lockPath, { recursive: true, force: true });
        continue;
      }
      await this.waitForRetry();
    }
    throw new Error(`Timed out waiting for tournament archive lock: ${lockPath}`);
  }

  private async isLockStale(lockPath: string): Promise<boolean> {
    try {
      return Date.now() - (await stat(lockPath)).mtimeMs > STALE_LOCK_MS;
    } catch {
      return false;
    }
  }

  private async retryWhileBusy<T>(action: () => Promise<T>): Promise<T> {
    for (let attempt = 1; ; attempt++) {
      try {
        return await action();
      } catch (err) {
        if (attempt >= MAX_BUSY_ATTEMPTS || !this.hasErrorCode(err, BUSY_ERROR_CODES)) {
          throw err;
        }
      }
      await this.waitForRetry();
    }
  }

  private async waitForRetry(): Promise<void> {
    await new Promise<void>((resolveDelay) => setTimeout(resolveDelay, RETRY_DELAY_MS));
  }

  private hasErrorCode(err: unknown, codes: readonly string[]): boolean {
    return codes.includes((err as NodeJS.ErrnoException | null)?.code ?? '');
  }
}
