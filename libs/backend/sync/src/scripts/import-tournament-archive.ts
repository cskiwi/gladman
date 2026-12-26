/**
 * Imports a local mirror of www.badmintonvlaanderen.be into the tournament archive JSON,
 * so the sync worker does not have to request those pages from the web archive.
 *
 * Usage (from workspace root):
 *   npx nx run backend-sync:import-tournament-archive --mirror="C:\path\to\www.badmintonvlaanderen.be"
 */

import { ConfigService } from '@nestjs/config';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TournamentArchiveParser } from '../lib/processors/services/tournament-archive.parser';
import { TournamentArchiveStore } from '../lib/processors/services/tournament-archive.store';
import { ArchivedCalendar, ArchivedEvent } from '../lib/processors/services/tournament-archive.types';

interface MirroredEvent {
  readonly event: ArchivedEvent;
  readonly html: string;
}

const parser = new TournamentArchiveParser();

function readCalendar(mirrorPath: string): ArchivedCalendar {
  const html: string = readFileSync(join(mirrorPath, 'calendar', '180', 'Tornooi-Kalender', 'index.html'), 'utf-8');
  const yearSelector: string = /<select\b[^>]*\bid="ddlYear"[^>]*>([\s\S]*?)<\/select>/i.exec(html)?.[1] ?? '';
  const year = Number(/<option\b[^>]*\bselected\b[^>]*\bvalue="(\d{4})"/i.exec(yearSelector)?.[1]);
  return { year, events: parser.parseCalendar(html, year) };
}

function readEvents(mirrorPath: string, calendar: ArchivedCalendar): MirroredEvent[] {
  const eventsPath: string = join(mirrorPath, 'calendarevent');
  const calendarCategories = new Map(calendar.events.map(({ eventPath, category }) => [eventPath.split('/')[2], category]));
  const mirroredEvents: MirroredEvent[] = [];
  for (const eventId of readdirSync(eventsPath)) {
    for (const slug of readdirSync(join(eventsPath, eventId))) {
      const filePath: string = join(eventsPath, eventId, slug, 'index.html');
      if (!existsSync(filePath)) {
        continue;
      }
      const html: string = readFileSync(filePath, 'utf-8');
      const event: ArchivedEvent | null = parser.parseEvent(html, `/calendarevent/${eventId}/${slug}`, calendarCategories.get(eventId));
      if (event) {
        mirroredEvents.push({ event, html });
      } else {
        console.warn(`Skipped ${filePath}: not an event page`);
      }
    }
  }
  return mirroredEvents;
}

/**
 * A page without tournament links is only final when it was captured after the event. The mirror has no capture dates,
 * but every page lists the first upcoming event at that time: when that one starts later, this event was already over.
 */
function isFinal({ event, html }: MirroredEvent, startDates: ReadonlyMap<string, string | null>): boolean {
  if (event.visualCodes.length > 0) {
    return true;
  }
  const upcomingEvents: string = html.split('id="tc_180_1"')[1] ?? '';
  const upcomingEventId: string | undefined = /\/calendarevent\/(\d+)\//.exec(upcomingEvents)?.[1];
  const upcomingStartDate: string | null | undefined = startDates.get(upcomingEventId ?? '');
  return !!upcomingStartDate && !!event.endDate && upcomingStartDate > event.endDate;
}

async function importArchive(): Promise<void> {
  const mirrorPath: string | undefined = process.argv.find((argument) => argument.startsWith('--mirror='))?.slice('--mirror='.length);
  if (!mirrorPath) {
    throw new Error('Missing --mirror=<path to the www.badmintonvlaanderen.be folder>');
  }
  const calendar: ArchivedCalendar = readCalendar(mirrorPath);
  const mirroredEvents: MirroredEvent[] = readEvents(mirrorPath, calendar);
  const startDates = new Map(mirroredEvents.map(({ event }) => [event.eventPath.split('/')[2], event.startDate]));
  const finalEvents: ArchivedEvent[] = mirroredEvents.filter((event) => isFinal(event, startDates)).map(({ event }) => event);
  const store = new TournamentArchiveStore(new ConfigService());
  await store.add({ calendars: [calendar], events: finalEvents });
  console.log(`Calendar ${calendar.year}: ${calendar.events.length} events`);
  console.log(
    `Event pages: ${finalEvents.length} imported, ${mirroredEvents.length - finalEvents.length} skipped (no link yet, or capture date unknown)`,
  );
  console.log(`Saved to ${store.filePath}`);
}

importArchive().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});
