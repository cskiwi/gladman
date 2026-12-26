# Queue Architecture Fix

## Problem

Previously, all processors were using the same `@Processor(SYNC_QUEUE)` decorator, which meant they were all listening to the same queue. This is incorrect according to the NestJS BullMQ documentation.

## Solution

Each processor now has its own dedicated queue:

- `TournamentDiscoveryProcessor` → `TOURNAMENT_DISCOVERY_QUEUE` ('tournament-discovery')
- `CompetitionEventProcessor` → `COMPETITION_EVENT_QUEUE` ('competition-event')
- `TournamentEventProcessor` → `TOURNAMENT_EVENT_QUEUE` ('tournament-event')
- `TeamMatchingProcessor` → `TEAM_MATCHING_QUEUE` ('team-matching')

## Architecture

### Queue Constants and Arrays

For easy working with queues, several exports are available:

````typescript
// Individual queue names
export const TOURNAMENT_DISCOVERY_QUEUE = 'tournament-discovery';
export const COMPETITION_EVENT_QUEUE = 'competition-event';
export const TOURNAMENT_EVENT_QUEUE = 'tournament-event';
export const TEAM_MATCHING_QUEUE = 'team-matching';
export const SYNC_QUEUE = 'sync'; // Legacy

// Array of all queue names for iteration
export const ALL_SYNC_QUEUES = [
  SYNC_QUEUE,
  TOURNAMENT_DISCOVERY_QUEUE,
  COMPETITION_EVENT_QUEUE,
  TOURNAMENT_EVENT_QUEUE,
  TEAM_MATCHING_QUEUE,
] as const;


### Queue Registration
All queues are registered dynamically in `SyncModule`:
```typescript
// Register all queues dynamically
...ALL_SYNC_QUEUES.map(queueName =>
  BullModule.registerQueue({
    name: queueName,
  })
),
````

### Service Methods

`SyncService` provides helpful methods for working with queues:

```typescript
// Get all queue instances
private getAllQueues(): Queue[]

// Get queue name to instance mapping
getQueueMap(): Record<string, Queue>

// Get individual queue statistics by name
async getQueueStatsByName()

// Get aggregated statistics from all queues
async getQueueStats()
```

### Service Injection

`SyncService` now injects all queues individually:

```typescript
constructor(
  @InjectQueue(TOURNAMENT_DISCOVERY_QUEUE) private readonly tournamentDiscoveryQueue: Queue,
  @InjectQueue(COMPETITION_EVENT_QUEUE) private readonly competitionEventQueue: Queue,
  @InjectQueue(TOURNAMENT_EVENT_QUEUE) private readonly tournamentEventQueue: Queue,
  @InjectQueue(TEAM_MATCHING_QUEUE) private readonly teamMatchingQueue: Queue,
) {}
```

### Job Routing

Jobs are now routed to the appropriate queue based on their type:

- Tournament discovery jobs → `tournamentDiscoveryQueue`
- Competition structure/game sync → `competitionEventQueue`
- Tournament structure/game sync → `tournamentEventQueue`
- Team matching jobs → `teamMatchingQueue`

### Sync job identity

BullMQ assigns numeric IDs per queue to both roots and children. A re-sync starts a new tree without removing the
previous run. Workers route by job name; the dashboard shows `metadata.displayName`, such as `Event: Spring Open`.

Use `Queue.add` and `Queue.addBulk` with the actual parent ID and qualified queue name for dynamic children.
Duplicate API codes are filtered within each batch. The dashboard uses `(queueName, id)` for rows and live
updates, and resolves `parentId` within the same queue.

### Event Listeners

Each queue has its own event listener:

- `SyncEventsListener` (legacy queue)
- `TournamentDiscoveryEventsListener`
- `CompetitionEventEventsListener`
- `TournamentEventEventsListener`
- `TeamMatchingEventsListener`

All listeners extend a shared `BaseQueueEventsListener` class to avoid code duplication.

## Tournament Archive

`TournamentScrapeService` stores everything it scrapes in `data/tournament-archive.json` and reads that file first, so
finished years are only scraped once.

- **Legacy site (up to 2025):** `calendars` and `events` come from the web archive, which is heavily rate limited. They
  never change once stored.
- **Current site:** `modernCalendars` holds the tournaments that have a tournament link. One request returns every year the
  site offers, and all of them are stored. A year is refreshed on each scrape until it is scraped after it ended; then
  `isFinal` is set and it is never fetched again.
- **Dropped years:** if the site removes a year before it became final, scraping uses the last stored version. Cleanup
  refuses to run, because late additions could be missing.

Working with the file:

- `official` records whether the category made the tournament official. The scraper recalculates it from `category`, so
  change `category` rather than `official` to correct an entry.
- Commit the file after a scrape to share the results.
- Set `TOURNAMENT_ARCHIVE_PATH` to store it elsewhere, such as on a persistent volume.
- Workers on the same machine can write to it at the same time.
- To fetch an entry again, remove it from the file.

Import a local mirror of the legacy site with:

```bash
npx nx run backend-sync:import-tournament-archive --mirror="C:\path\to\www.badmintonvlaanderen.be"
```

## Benefits

1. **Proper separation of concerns** - Each processor handles its specific job types
2. **Better resource management** - Jobs can be prioritized and scaled per queue
3. **Improved monitoring** - Easier to track which types of jobs are failing/succeeding
4. **NestJS compliance** - Follows the documented best practices
5. **Scalability** - Different queues can be scaled independently
