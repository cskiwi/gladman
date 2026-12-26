import { TournamentEvent } from '@app/models';
import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Job, Queue } from 'bullmq';
import { And, In, LessThan, MoreThanOrEqual, Not } from 'typeorm';
import {
  JOB_TYPES,
  TOURNAMENT_DISCOVERY_QUEUE,
  TournamentScrapeEventJobData,
  TournamentScrapeYearCleanupJobData,
  TournamentScrapeYearJobData,
} from '../../queues/sync.queue';
import { SyncService } from '../../services/sync.service';
import { TournamentArchiveParser } from './tournament-archive.parser';
import { TournamentArchiveStore } from './tournament-archive.store';
import { ArchivedCalendarEvent, ArchivedEvent, ModernCalendar, ModernTournament, TournamentArchiveAdditions } from './tournament-archive.types';

const BASE_URL = 'https://badminton.vlaanderen';
const CALENDAR_PATH = '/competitie/tornooien/';
const LEGACY_BASE_URL = 'https://www.badmintonvlaanderen.be';
const LEGACY_CALENDAR_PATH = '/calendar/180/Tornooi-Kalender';
const ARCHIVE_BASE_URL = 'https://web.archive.org/web/20260511081137';
const FIRST_MODERN_CALENDAR_YEAR = 2025;
const MAX_RATE_LIMIT_RETRIES = 2;
const FIRST_RATE_LIMIT_RETRY_DELAY_MS = 10_000;
const SECOND_RATE_LIMIT_RETRY_DELAY_MS = 30_000;

interface CalendarEvent {
  eventUrl: string;
  eventName: string;
  category: string;
}

interface CalendarTournament extends CalendarEvent {
  visualCode: string;
}

interface CalendarRow {
  attributes: string;
  content: string;
}

interface ScrapedEventDetails {
  visualCodes: string[];
  category: string | null;
}

@Injectable()
export class TournamentScrapeService {
  private readonly logger = new Logger(TournamentScrapeService.name);
  private readonly archiveParser = new TournamentArchiveParser();

  constructor(
    @InjectQueue(TOURNAMENT_DISCOVERY_QUEUE)
    private readonly discoveryQueue: Queue,
    private readonly syncService: SyncService,
    private readonly archiveStore: TournamentArchiveStore,
  ) {}

  async processScrapeYear(job: Job<TournamentScrapeYearJobData>, updateProgress: (progress: number) => Promise<void>): Promise<void> {
    const { year, runAdding = true, runCleanup = true } = job.data;

    await updateProgress(0);
    this.logger.log(`Scraping calendar for year ${year} (runAdding=${runAdding}, runCleanup=${runCleanup})`);

    const events: (CalendarEvent | CalendarTournament)[] = await this.fetchCalendarEvents(year);
    this.logger.log(`Found ${events.length} calendar events for ${year}`);
    const eventsToQueue = events.filter(
      (event: CalendarEvent | CalendarTournament): boolean =>
        'visualCode' in event || this.archiveParser.parseOfficialCategory(event.category).official,
    );

    await updateProgress(10);

    if (runAdding) {
      for (let i = 0; i < eventsToQueue.length; i++) {
        const event: CalendarEvent | CalendarTournament = eventsToQueue[i];
        await this.discoveryQueue.add(JOB_TYPES.TOURNAMENT_SCRAPE_EVENT, {
          year,
          ...event,
          metadata: { displayName: `Scrape event: ${event.eventName}`, eventName: event.eventName },
        } satisfies TournamentScrapeEventJobData);

        await updateProgress(10 + Math.round(((i + 1) / eventsToQueue.length) * 90));
      }

      this.logger.log(`Queued ${eventsToQueue.length} event scrape jobs for year ${year}`);
    } else {
      this.logger.log(`Skipping event adding for year ${year} (runAdding=false)`);
    }

    if (runCleanup) {
      await this.discoveryQueue.add(JOB_TYPES.TOURNAMENT_SCRAPE_YEAR_CLEANUP, {
        year,
        metadata: { displayName: `Cleanup missing tournaments for ${year}` },
      } satisfies TournamentScrapeYearCleanupJobData);
    } else {
      this.logger.log(`Skipping cleanup for year ${year} (runCleanup=false)`);
    }

    await updateProgress(100);
  }

  async processScrapeEvent(job: Job<TournamentScrapeEventJobData>, updateProgress: (progress: number) => Promise<void>): Promise<void> {
    const { eventUrl, eventName, year } = job.data;

    await updateProgress(0);
    this.logger.log(`Scraping event: ${eventName} (${eventUrl})`);

    const { visualCodes, category } = await this.fetchEventDetails(job.data);
    await updateProgress(50);

    if (visualCodes.length === 0) {
      this.logger.debug(`No tournament IDs found for event: ${eventName}`);
      await updateProgress(100);
      return;
    }

    const { official, levelMin, levelMax } = this.archiveParser.parseOfficialCategory(category);
    const levelDescription: string = official ? ` (levels ${levelMin}-${levelMax})` : '';

    this.logger.log(`Event "${eventName}" (${year}): ${visualCodes.length} tournament(s), official=${official}${levelDescription}`);

    for (const visualCode of visualCodes) {
      await this.updateTournamentOfficialStatus(visualCode, official, eventName);
    }

    await updateProgress(100);
  }

  async processScrapeYearCleanup(job: Job<TournamentScrapeYearCleanupJobData>, updateProgress: (progress: number) => Promise<void>): Promise<void> {
    const { year } = job.data;

    await updateProgress(0);
    this.logger.log(`Running cleanup for year ${year}: finding tournaments not on calendar`);

    const calendarVisualCodes: Set<string> = await this.fetchCalendarVisualCodes(year);
    this.logger.log(`Cleanup: calendar references ${calendarVisualCodes.size} unique tournament(s) for ${year}`);
    await updateProgress(90);

    // Find official TournamentEvents in this year whose visualCode is NOT on the calendar
    const startOfYear = new Date(year, 0, 1);
    const startOfNextYear = new Date(year + 1, 0, 1);
    const dbTournaments = await TournamentEvent.find({
      where: {
        firstDay: And(MoreThanOrEqual(startOfYear), LessThan(startOfNextYear)),
        official: true,
        visualCode: Not(In([...calendarVisualCodes])),
      },
      select: ['id', 'visualCode', 'name', 'official'],
    });

    this.logger.log(`Cleanup: found ${dbTournaments.length} official tournament(s) in DB for ${year} not on calendar`);

    let markedCount = 0;
    for (const tournament of dbTournaments) {
      this.logger.log(`Cleanup: marking "${tournament.name}" (${tournament.visualCode ?? 'no code'}) for removal — not on ${year} calendar`);
      tournament.official = false;
      await tournament.save();
      markedCount++;

      await this.syncService.queueTournamentRankingRecalc({
        tournamentId: tournament.id,
        action: 'remove',
        metadata: {
          displayName: `Ranking point remove for ${tournament.name} (not on ${year} calendar)`,
          eventName: tournament.name,
        },
      });
    }

    this.logger.log(`Cleanup: marked ${markedCount} tournament(s) for removal for year ${year}`);
    await updateProgress(100);
  }

  private async fetchEventDetails(data: TournamentScrapeEventJobData): Promise<ScrapedEventDetails> {
    const { eventUrl, eventName, category, visualCode } = data;
    const visualCodes: string[] = visualCode ? [visualCode.toUpperCase()] : this.archiveParser.extractTournamentIds(eventUrl);
    if (category !== undefined) {
      if (visualCodes.length > 0) {
        return { visualCodes, category };
      }
      const details: ScrapedEventDetails = await this.fetchLegacyEventDetails(eventUrl, category);
      return { visualCodes: details.visualCodes, category };
    }
    if (visualCodes.length > 0) {
      throw new Error(`Missing calendar category for tournament: ${eventName}`);
    }
    return this.fetchLegacyEventDetails(eventUrl);
  }

  private async fetchLegacyEventDetails(eventUrl: string, calendarCategory?: string): Promise<ScrapedEventDetails> {
    const eventPath: string = this.archiveParser.parseEventPath(eventUrl);
    const storedEvent: ArchivedEvent | undefined = await this.readArchive(() => this.archiveStore.findEvent(eventPath));
    const storedCategory: string | null = calendarCategory ?? storedEvent?.category ?? null;
    if (storedEvent && storedCategory !== null) {
      this.logger.debug(`Using stored archive event: ${eventPath}`);
      return { visualCodes: storedEvent.visualCodes, category: storedCategory };
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
    const archivedUrl: string = this.createArchivedUrl(eventPath);
    const html: string | null = await this.fetchPage(archivedUrl);
    if (!html) {
      throw new Error(`Could not fetch archived event page: ${archivedUrl}`);
    }
    const event: ArchivedEvent | null = this.archiveParser.parseEvent(html, eventPath, calendarCategory);
    if (event) {
      await this.saveArchive({ events: [event] });
    }
    const category: string | null = calendarCategory ?? event?.category ?? null;
    if (category === null) {
      throw new Error(`Missing category on archived event page: ${archivedUrl}`);
    }
    return { visualCodes: event?.visualCodes ?? [], category };
  }

  private async readArchive<T>(read: () => Promise<T | undefined>): Promise<T | undefined> {
    try {
      return await read();
    } catch (err) {
      this.logger.warn(`Could not read tournament archive, fetching from the web: ${err instanceof Error ? err.message : err}`);
      return undefined;
    }
  }

  private async saveArchive(additions: TournamentArchiveAdditions): Promise<void> {
    try {
      await this.archiveStore.add(additions);
    } catch (err) {
      this.logger.warn(`Could not update tournament archive: ${err instanceof Error ? err.message : err}`);
    }
  }

  private async updateTournamentOfficialStatus(visualCode: string, official: boolean, eventName: string): Promise<void> {
    const tournament: TournamentEvent | null = await TournamentEvent.findOne({ where: { visualCode } });
    if (!tournament) {
      this.logger.debug(`Tournament not found in DB: ${visualCode} (${eventName})`);
      return;
    }
    if (tournament.official === official) {
      this.logger.debug(`Tournament "${tournament.name}" official status already correct (${official})`);
      return;
    }
    const previousOfficial: boolean = tournament.official;
    tournament.official = official;
    await tournament.save();
    this.logger.log(`Updated "${tournament.name}" official: ${previousOfficial} → ${official}`);
    const action: 'create' | 'remove' = official ? 'create' : 'remove';
    await this.syncService.queueTournamentRankingRecalc({
      tournamentId: tournament.id,
      action,
      metadata: {
        displayName: `Ranking point ${action} for ${tournament.name}`,
        eventName: tournament.name,
      },
    });
  }

  private async fetchPage(url: string): Promise<string | null> {
    try {
      for (let attempt = 0; attempt <= MAX_RATE_LIMIT_RETRIES; attempt++) {
        const response = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          },
        });
        if (response.ok) {
          return await response.text();
        }
        if (response.status !== 429 || attempt === MAX_RATE_LIMIT_RETRIES) {
          this.logger.error(`Failed to fetch ${url}: ${response.status}`);
          return null;
        }
        const retryDelayMs: number = this.getRateLimitRetryDelayMs(response.headers.get('Retry-After'), attempt);
        this.logger.warn(`Rate limited fetching ${url}; retrying in ${retryDelayMs}ms`);
        await new Promise<void>((resolve) => setTimeout(resolve, retryDelayMs));
      }
    } catch (error) {
      this.logger.error(`Error fetching ${url}: ${error instanceof Error ? error.message : error}`);
    }
    return null;
  }

  private getRateLimitRetryDelayMs(retryAfter: string | null, retryIndex: number): number {
    if (retryAfter !== null && retryAfter.trim() !== '') {
      const retryAfterSeconds = Number(retryAfter);
      if (Number.isFinite(retryAfterSeconds) && retryAfterSeconds >= 0) {
        return retryAfterSeconds * 1000;
      }
      const retryAfterTimestamp: number = Date.parse(retryAfter);
      if (Number.isFinite(retryAfterTimestamp)) {
        return Math.max(0, retryAfterTimestamp - Date.now());
      }
    }
    return retryIndex === 0 ? FIRST_RATE_LIMIT_RETRY_DELAY_MS : SECOND_RATE_LIMIT_RETRY_DELAY_MS;
  }

  private async fetchCalendarEvents(year: number, allowSnapshot = true): Promise<(CalendarEvent | CalendarTournament)[]> {
    if (year < FIRST_MODERN_CALENDAR_YEAR) {
      return this.fetchArchivedCalendarEvents(year);
    }
    const storedCalendar: ModernCalendar | undefined = await this.readArchive(() => this.archiveStore.findModernCalendar(year));
    if (storedCalendar?.isFinal) {
      this.logger.log(`Using stored calendar for year ${year}`);
      return this.convertStoredTournaments(storedCalendar);
    }
    if (year === FIRST_MODERN_CALENDAR_YEAR && (await this.readArchive(() => this.archiveStore.findCalendar(year)))) {
      return this.fetchArchivedCalendarEvents(year);
    }
    const html: string | null = await this.fetchPage(`${BASE_URL}${CALENDAR_PATH}`);
    if (!html) {
      throw new Error(`Failed to fetch calendar page for year ${year}`);
    }
    await this.saveModernCalendars(html);
    if (!this.hasCalendarYear(html, year)) {
      if (year === FIRST_MODERN_CALENDAR_YEAR) {
        return this.fetchArchivedCalendarEvents(year);
      }
      if (storedCalendar && allowSnapshot) {
        this.logger.warn(`Calendar no longer offers year ${year}; using the last stored version, which may miss late additions`);
        return this.convertStoredTournaments(storedCalendar);
      }
    }
    return this.extractCalendarTournaments(html, year);
  }

  private convertStoredTournaments({ tournaments }: ModernCalendar): CalendarTournament[] {
    return tournaments.map(({ eventUrl, visualCode, eventName, category }: ModernTournament): CalendarTournament => ({
      eventUrl,
      visualCode,
      eventName,
      category,
    }));
  }

  /** The page lists every year at once, so all of them are stored: this also captures the final state of the previous year. */
  private async saveModernCalendars(html: string): Promise<void> {
    const currentYear: number = new Date().getFullYear();
    const modernCalendars: Record<string, ModernCalendar> = {};
    for (const year of this.extractCalendarYears(html)) {
      try {
        const tournaments: ModernTournament[] = this.extractCalendarTournaments(html, year).map(
          (tournament: CalendarTournament): ModernTournament => ({
            ...tournament,
            official: this.archiveParser.parseOfficialCategory(tournament.category).official,
          }),
        );
        modernCalendars[year] = { isFinal: year < currentYear, tournaments };
      } catch (err) {
        this.logger.warn(`Not storing calendar for year ${year}: ${err instanceof Error ? err.message : err}`);
      }
    }
    if (Object.keys(modernCalendars).length > 0) {
      await this.saveArchive({ modernCalendars });
    }
  }

  private async fetchCalendarVisualCodes(year: number): Promise<Set<string>> {
    const events: (CalendarEvent | CalendarTournament)[] = await this.fetchCalendarEvents(year, false);
    const visualCodes: Set<string> = new Set();
    for (const event of events) {
      if ('visualCode' in event) {
        visualCodes.add(event.visualCode);
        continue;
      }
      if (!this.archiveParser.parseOfficialCategory(event.category).official) {
        continue;
      }
      const details: ScrapedEventDetails = await this.fetchLegacyEventDetails(event.eventUrl, event.category);
      for (const visualCode of details.visualCodes) {
        visualCodes.add(visualCode);
      }
    }
    if (visualCodes.size === 0) {
      throw new Error(`No tournament visual codes found for year ${year}; refusing cleanup`);
    }
    return visualCodes;
  }

  private async fetchArchivedCalendarEvents(year: number): Promise<CalendarEvent[]> {
    const storedEvents: ArchivedCalendarEvent[] | undefined = await this.readArchive(() => this.archiveStore.findCalendar(year));
    const events: ArchivedCalendarEvent[] = storedEvents ?? (await this.fetchArchivedCalendar(year));
    return events.map(({ eventPath, eventName, category }: ArchivedCalendarEvent): CalendarEvent => ({
      eventUrl: this.createArchivedUrl(eventPath),
      eventName,
      category,
    }));
  }

  private async fetchArchivedCalendar(year: number): Promise<ArchivedCalendarEvent[]> {
    const calendarUrl: string = this.createArchivedUrl(`${LEGACY_CALENDAR_PATH}?year=${year}`);
    this.logger.log(`Using archived calendar for year ${year}: ${calendarUrl}`);
    const html: string | null = await this.fetchPage(calendarUrl);
    if (!html) {
      throw new Error(`Failed to fetch archived calendar for year ${year}`);
    }
    const events: ArchivedCalendarEvent[] = this.archiveParser.parseCalendar(html, year);
    await this.saveArchive({ calendars: [{ year, events }] });
    return events;
  }

  private createArchivedUrl(path: string): string {
    return `${ARCHIVE_BASE_URL}/${LEGACY_BASE_URL}${path}`;
  }

  private extractCalendarTournaments(html: string, year: number): CalendarTournament[] {
    this.ensureCalendarOffersYear(html, year);
    const tournaments: Map<string, CalendarTournament> = new Map();
    for (const row of this.extractCalendarRows(html, year)) {
      const tournament: CalendarTournament | null = this.parseCalendarRow(row, year);
      if (!tournament) {
        continue;
      }
      const previousTournament: CalendarTournament | undefined = tournaments.get(tournament.visualCode);
      if (previousTournament && previousTournament.category !== tournament.category) {
        throw new Error(`Conflicting categories for tournament ${tournament.visualCode}`);
      }
      tournaments.set(tournament.visualCode, tournament);
    }
    if (tournaments.size === 0) {
      throw new Error(`No linked tournaments found for year ${year}`);
    }
    return [...tournaments.values()];
  }

  private ensureCalendarOffersYear(html: string, year: number): void {
    if (!this.hasCalendarYear(html, year)) {
      throw new Error(`Calendar does not offer year ${year}; refusing to process an incomplete calendar`);
    }
  }

  private hasCalendarYear(html: string, year: number): boolean {
    return this.extractCalendarYears(html).includes(year);
  }

  private extractCalendarYears(html: string): number[] {
    const yearSelector: string = /<select\b[^>]*class=["'][^"']*\btornooi-year\b[^"']*["'][^>]*>([\s\S]*?)<\/select>/i.exec(html)?.[1] ?? '';
    return [...yearSelector.matchAll(/<option\b[^>]*value=["'](\d{4})["']/g)].map((match: RegExpExecArray): number => Number(match[1]));
  }

  private extractCalendarRows(html: string, year: number): CalendarRow[] {
    const rowPattern = /<div\b([^>]*class=["'][^"']*\btornooi-card\b[^"']*["'][^>]*)>/gi;
    const yearPattern = new RegExp(String.raw`\bdata-year=["']${year}["']`);
    const rowHeaders: RegExpExecArray[] = [...html.matchAll(rowPattern)];
    const rows: CalendarRow[] = [];
    for (const [index, header] of rowHeaders.entries()) {
      const attributes: string = header[1];
      if (!yearPattern.test(attributes)) {
        continue;
      }
      const contentStart: number = header.index + header[0].length;
      const contentEnd: number | undefined = rowHeaders[index + 1]?.index;
      const content: string = html.slice(contentStart, contentEnd).split(/<script\b/i)[0];
      rows.push({ attributes, content });
    }
    return rows;
  }

  private parseCalendarRow(row: CalendarRow, year: number): CalendarTournament | null {
    const columnPattern = /<div\b[^>]*class=["'][^"']*\bcol\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi;
    const columns: string[] = [...row.content.matchAll(columnPattern)].map((match: RegExpExecArray): string => match[1]);
    if (columns.length < 4) {
      throw new Error(`Unrecognized tournament row for year ${year}`);
    }
    const eventUrl: string | undefined = /\bdata-href=["']([^"']+)["']/i.exec(row.attributes)?.[1];
    if (!eventUrl || !new URL(eventUrl).hostname.endsWith('.tournamentsoftware.com')) {
      return null;
    }
    const visualCode: string | undefined = this.archiveParser.extractTournamentIds(eventUrl)[0];
    if (!visualCode) {
      throw new Error(`Unrecognized tournament link: ${eventUrl}`);
    }
    const [, nameColumn, categoryColumn] = columns;
    return {
      eventUrl,
      visualCode,
      eventName: this.archiveParser.extractCalendarText(nameColumn),
      category: this.archiveParser.extractCalendarText(categoryColumn),
    };
  }
}
