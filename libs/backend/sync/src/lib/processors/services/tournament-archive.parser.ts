import { ArchivedCalendarEvent, ArchivedEvent, OfficialCategory } from './tournament-archive.types';

/** Parses pages of the legacy badmintonvlaanderen.be site, whether fetched from the web archive or read from a local mirror. */
export class TournamentArchiveParser {
  /** Lists the unique events on a legacy calendar page, rejecting pages that show another year. */
  parseCalendar(html: string, year: number): ArchivedCalendarEvent[] {
    this.ensureArchivedCalendarYear(html, year);
    const calendarTable: string | undefined = /<table\b[^>]*\bid=["']tblEvents["'][^>]*>([\s\S]*?)<\/table>/i.exec(html)?.[1];
    if (!calendarTable) {
      throw new Error(`Missing event table on archived calendar for year ${year}`);
    }
    const tableRows: string[] = [...calendarTable.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((match: RegExpExecArray): string => match[1]);
    const rowCells: string[][] = tableRows.map((row: string): string[] =>
      [...row.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((match: RegExpExecArray): string => match[1]),
    );
    const categoryHeader: string[] | undefined = rowCells.find((cells: string[]): boolean =>
      cells.some((cell: string): boolean => this.extractCalendarText(cell).replace(/:$/, '').toLowerCase() === 'categorie'),
    );
    const categoryColumnIndex: number =
      categoryHeader?.findIndex((cell: string): boolean => this.extractCalendarText(cell).replace(/:$/, '').toLowerCase() === 'categorie') ?? -1;
    if (categoryColumnIndex < 0) {
      throw new Error(`Missing category column on archived calendar for year ${year}`);
    }
    const eventPattern = /<a\b[^>]*href=["']([^"']*\/calendarevent\/\d+\/[^"']*)["'][^>]*>([\s\S]*?)<\/a>/i;
    const events: Map<string, ArchivedCalendarEvent> = new Map();
    for (const [index, row] of tableRows.entries()) {
      const match: RegExpExecArray | null = eventPattern.exec(row);
      if (!match) {
        continue;
      }
      const categoryCell: string | undefined = rowCells[index][categoryColumnIndex];
      if (categoryCell === undefined) {
        throw new Error(`Missing event category on archived calendar for year ${year}`);
      }
      const eventPath: string = this.parseEventPath(match[1]);
      const eventName: string = this.extractCalendarText(match[2]);
      const category: string = this.extractCalendarText(categoryCell);
      const previousEvent: ArchivedCalendarEvent | undefined = events.get(eventPath);
      if (previousEvent && previousEvent.category !== category) {
        throw new Error(`Conflicting categories for archived event ${eventPath}`);
      }
      events.set(eventPath, { eventPath, eventName, category, official: this.parseOfficialCategory(category).official });
    }
    if (events.size === 0) {
      throw new Error(`No events found on archived calendar for year ${year}`);
    }
    return [...events.values()];
  }

  /**
   * Reads a legacy event page. Returns null when the page has neither tournament links nor an event date,
   * so archive error pages are never mistaken for events without tournaments. The calendar category, when known, wins
   * over the one on the page.
   */
  parseEvent(html: string, eventPath: string, calendarCategory?: string): ArchivedEvent | null {
    const visualCodes: string[] = this.extractTournamentIds(html);
    const startDate: string | null = this.extractDate(html, 'startDate');
    if (visualCodes.length === 0 && startDate === null) {
      return null;
    }
    const category: string | null = calendarCategory ?? this.extractFieldValue(html, 'Categorie');
    const caption: string | undefined = /<caption\b[^>]*>([\s\S]*?)<\/caption>/i.exec(html)?.[1];
    return {
      eventPath,
      eventName: caption === undefined ? null : this.extractCalendarText(caption),
      category,
      official: category === null ? null : this.parseOfficialCategory(category).official,
      startDate,
      endDate: this.extractDate(html, 'endDate') ?? startDate,
      visualCodes,
    };
  }

  /** Decides from its category whether a tournament is official, and for which levels. */
  parseOfficialCategory(category: string | null): OfficialCategory {
    if (!category) return { official: false, levelMin: null, levelMax: null };

    // Youth (-11, -13) and veteran (+35, +40) categories — not official
    if (/(?:^|\s)[+-]\d/.test(category)) return { official: false, levelMin: null, levelMax: null };

    const levels: number[] = [...category.matchAll(/\d+/g)].map((match: RegExpExecArray): number => Number(match[0]));
    const hasInvalidLevel: boolean = levels.some((level: number): boolean => level < 1 || level > 12);
    if (levels.length === 0 || hasInvalidLevel) return { official: false, levelMin: null, levelMax: null };

    return { official: true, levelMin: Math.min(...levels), levelMax: Math.max(...levels) };
  }

  /** Reduces any live, archived or mirrored event URL to its site-relative path. */
  parseEventPath(eventUrl: string): string {
    const eventPath: string | undefined = /\/calendarevent\/\d+\/[^"'?#\s<>]+/i.exec(eventUrl)?.[0];
    if (!eventPath) {
      throw new Error(`Unrecognized calendar event URL: ${eventUrl}`);
    }
    return eventPath;
  }

  /** Converts an HTML fragment to normalized plain text. */
  extractCalendarText(html: string): string {
    return html
      .replace(/<span\b[^>]*class=["'][^"']*\blabel\b[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, '')
      .replace(/<[^<>]*>/g, '')
      .replace(/&#(x[\da-f]+|\d+);/gi, (_entity: string, code: string): string =>
        String.fromCodePoint(code.toLowerCase().startsWith('x') ? Number.parseInt(code.slice(1), 16) : Number(code)),
      )
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&apos;/gi, "'")
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** Extracts the unique, uppercased tournament codes linked from a page or URL. */
  extractTournamentIds(html: string): string[] {
    const pattern =
      /(?:sport\/(?:tournament|league)\?id=|(?:tournament|league)\/)([A-F0-9]{8}-[A-F0-9]{4}-[A-F0-9]{4}-[A-F0-9]{4}-[A-F0-9]{12})(?![A-F0-9-])/gi;
    const ids: string[] = [];
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(html)) !== null) {
      ids.push(match[1].toUpperCase());
    }

    return [...new Set(ids)];
  }

  private ensureArchivedCalendarYear(html: string, year: number): void {
    const yearSelector: string | undefined = /<select\b[^>]*\bid=["']ddlYear["'][^>]*>([\s\S]*?)<\/select>/i.exec(html)?.[1];
    const selectedOption: string | undefined = /<option\b([^>]*\bselected\b[^>]*)>/i.exec(yearSelector ?? '')?.[1];
    const selectedYear: string | undefined = /\bvalue=["'](\d{4})["']/i.exec(selectedOption ?? '')?.[1];
    if (selectedYear !== String(year)) {
      throw new Error(`Archived calendar does not show requested year ${year}; refusing to process an incomplete calendar`);
    }
  }

  private extractFieldValue(html: string, fieldName: string): string | null {
    const pattern = new RegExp(String.raw`<strong>${fieldName}:?[^<]*<\/strong>\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>`, 'i');
    const match = pattern.exec(html);
    return match ? this.extractCalendarText(match[1]) : null;
  }

  private extractDate(html: string, property: 'startDate' | 'endDate'): string | null {
    return new RegExp(String.raw`itemprop=["']${property}["'][^>]*\bdatetime=["'](\d{4}-\d{2}-\d{2})`, 'i').exec(html)?.[1] ?? null;
  }
}
