export interface ArchivedCalendarEvent {
  readonly eventPath: string;
  readonly eventName: string;
  readonly category: string;
  readonly official: boolean;
}

export interface ArchivedEvent {
  readonly eventPath: string;
  readonly eventName: string | null;
  readonly category: string | null;
  /** Null when the category is unknown. */
  readonly official: boolean | null;
  readonly startDate: string | null;
  readonly endDate: string | null;
  readonly visualCodes: string[];
}

export interface OfficialCategory {
  readonly official: boolean;
  readonly levelMin: number | null;
  readonly levelMax: number | null;
}

export interface ArchivedCalendar {
  readonly year: number;
  readonly events: ArchivedCalendarEvent[];
}

export interface ModernTournament {
  readonly visualCode: string;
  readonly eventUrl: string;
  readonly eventName: string;
  readonly category: string;
  readonly official: boolean;
}

export interface ModernCalendar {
  /** True once the calendar was scraped after its year ended, so it never has to be fetched again. */
  readonly isFinal: boolean;
  readonly tournaments: ModernTournament[];
}

export interface TournamentArchiveAdditions {
  readonly calendars?: ArchivedCalendar[];
  readonly modernCalendars?: Record<string, ModernCalendar>;
  readonly events?: ArchivedEvent[];
}

/** Content of the archive JSON file: legacy and modern calendars by year, and event pages by legacy event ID. */
export interface TournamentArchive {
  readonly calendars: Record<string, ArchivedCalendarEvent[]>;
  readonly modernCalendars: Record<string, ModernCalendar>;
  readonly events: Record<string, ArchivedEvent>;
}
