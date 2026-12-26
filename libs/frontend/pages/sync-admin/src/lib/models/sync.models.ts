export interface QueueStats {
  waiting: number;
  active: number;
  completed: number;
  failed: number;
}

export interface SyncJob {
  id: string;
  queueName: string;
  name: string;
  data: string;
  progress: number;
  processedOn?: Date;
  finishedOn?: Date;
  failedReason?: string;
  status: string;
  timestamp?: number;
  createdAt?: Date;
  parentId?: string;
  children?: SyncJob[];
  expanded?: boolean; // For UI state management
}

/** BullMQ numbers jobs per queue. Sync children run on their parent's queue. */
export function getJobKey(job: SyncJob, id = job.id): string {
  return `${job.queueName}:${id}`;
}

export interface SyncStatus {
  status: string;
  timestamp: string;
  queues: QueueStats;
}

export interface RankingSystemSyncInfo {
  id: string;
  name: string;
  rankingSystem: 'BVL' | 'LFBB' | 'VISUAL' | 'ORIGINAL';
  runCurrently: boolean;
  calculationLastUpdate?: string;
  updateLastUpdate?: string;
  calculationIntervalAmount?: number;
  calculationIntervalUnit?: string;
  updateIntervalAmount?: number;
  updateIntervalUnit?: string;
}
