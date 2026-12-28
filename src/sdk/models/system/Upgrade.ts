import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, WithFields } from '../base/compat';
import { D } from '../base/decoding';

export type UpgradeCheckResult = API.UpgradeCheckResult;

export type EnvironmentUpdateJobStatus =
	| 'running'
	| 'pending_restart'
	| 'completed'
	| 'failed'
	| 'unknown';

export const EnvironmentUpdateJobStatus = {
	running: 'running',
	pendingRestart: 'pending_restart',
	completed: 'completed',
	failed: 'failed',
	unknown: 'unknown',

	decode(this: void, raw: unknown): EnvironmentUpdateJobStatus {
		const value = D.str(raw);
		switch (value) {
			case 'running':
			case 'pending_restart':
			case 'completed':
			case 'failed':
			case 'unknown':
				return value;
			default:
				return 'unknown';
		}
	}
} as const;

export type EnvironmentUpdateResultStatus =
	| 'pending'
	| 'updating'
	| 'updated'
	| 'up_to_date'
	| 'triggered'
	| 'skipped_offline'
	| 'failed'
	| 'unknown';

export const EnvironmentUpdateResultStatus = {
	pending: 'pending',
	updating: 'updating',
	updated: 'updated',
	upToDate: 'up_to_date',
	triggered: 'triggered',
	skippedOffline: 'skipped_offline',
	failed: 'failed',
	unknown: 'unknown',

	decode(this: void, raw: unknown): EnvironmentUpdateResultStatus {
		const value = D.str(raw);
		switch (value) {
			case 'pending':
			case 'updating':
			case 'updated':
			case 'up_to_date':
			case 'triggered':
			case 'skipped_offline':
			case 'failed':
			case 'unknown':
				return value;
			default:
				return 'unknown';
		}
	}
} as const;

export type EnvironmentUpdateResult = WithFields<
	MissingOnOlderServers<API.UpgradeJobResult, 'percent'>,
	{ status: EnvironmentUpdateResultStatus }
>;

export type EnvironmentUpdateStage =
	| 'checking'
	| 'starting'
	| 'pulling'
	| 'upgrading'
	| 'reconnecting'
	| 'verifying'
	| (string & {});

export const EnvironmentUpdateStage = {
	label(this: void, stage: EnvironmentUpdateStage): string {
		switch (stage) {
			case 'checking':
				return 'Checking for updates';
			case 'starting':
				return 'Starting';
			case 'pulling':
				return 'Pulling image';
			case 'upgrading':
				return 'Replacing container';
			case 'reconnecting':
				return 'Reconnecting';
			case 'verifying':
				return 'Verifying';
			default:
				return stage.charAt(0).toUpperCase() + stage.slice(1);
		}
	}
} as const;

export const EnvironmentUpdateResult = {
	id(this: void, value: EnvironmentUpdateResult): string {
		return value.environmentId;
	},

	decode(this: void, raw: unknown): EnvironmentUpdateResult {
		const o = D.object(raw, 'EnvironmentUpdateResult');
		return {
			environmentId: D.string(o, 'environmentId'),
			environmentName: D.string(o, 'environmentName'),
			status: D.nested(o, 'status', EnvironmentUpdateResultStatus.decode),
			fromVersion: D.optString(o, 'fromVersion'),
			fromDigest: D.optString(o, 'fromDigest'),
			toVersion: D.optString(o, 'toVersion'),
			error: D.optString(o, 'error'),
			stage: D.optString(o, 'stage') as EnvironmentUpdateResult['stage'],
			stageStartedAt: D.optString(o, 'stageStartedAt'),
			percent: D.optInt(o, 'percent'),
			logs: D.optArray(o, 'logs', D.str)
		};
	}
} as const;

export type EnvironmentUpdateJob = WithFields<
	MissingOnOlderServers<
		API.UpgradeJob,
		| 'createdAt'
		| 'userId'
		| 'username'
		| 'managerVersionAtStart'
		| 'managerDigestAtStart'
		| 'managerTargetVersion'
	>,
	{ status: EnvironmentUpdateJobStatus; results?: EnvironmentUpdateResult[] }
>;

export const EnvironmentUpdateJob = {
	managerResult(this: void, value: EnvironmentUpdateJob): EnvironmentUpdateResult | undefined {
		return value.results?.find((result) => result.environmentId === '0');
	},

	isTerminal(this: void, value: EnvironmentUpdateJob): boolean {
		return value.status === 'completed' || value.status === 'failed';
	},

	result(
		this: void,
		value: EnvironmentUpdateJob,
		environmentID: string
	): EnvironmentUpdateResult | undefined {
		return value.results?.find((result) => result.environmentId === environmentID);
	},

	decode(this: void, raw: unknown): EnvironmentUpdateJob {
		const o = D.object(raw, 'EnvironmentUpdateJob');
		return {
			id: D.string(o, 'id'),
			createdAt: D.optString(o, 'createdAt'),
			updatedAt: D.optString(o, 'updatedAt'),
			status: D.nested(o, 'status', EnvironmentUpdateJobStatus.decode),
			userId: D.optString(o, 'userId'),
			username: D.optString(o, 'username'),
			managerVersionAtStart: D.optString(o, 'managerVersionAtStart'),
			managerDigestAtStart: D.optString(o, 'managerDigestAtStart'),
			managerTargetVersion: D.optString(o, 'managerTargetVersion'),
			results: D.optArray(o, 'results', EnvironmentUpdateResult.decode),
			error: D.optString(o, 'error'),
			completedAt: D.optString(o, 'completedAt')
		};
	}
} as const;

export interface UpgradeJobStreamEvent {
	job?: EnvironmentUpdateJob;
}

export const UpgradeJobStreamEvent = {
	channel: 'arcane-upgrade',

	decode(this: void, raw: unknown): UpgradeJobStreamEvent {
		const envelope = D.object(raw, 'UpgradeJobStreamEvent');
		const payload =
			envelope.channel === UpgradeJobStreamEvent.channel ? envelope.upgrade : undefined;
		if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) return {};
		try {
			return { job: EnvironmentUpdateJob.decode(payload) };
		} catch {
			return {};
		}
	}
} as const;

export interface SystemContainerActionResult {
	started?: string[];
	stopped?: string[];
	failed?: string[];
	success: boolean;
	errors?: string[];
	activityId?: string;
}

export const SystemContainerActionResult = {
	make(this: void, args: Partial<SystemContainerActionResult> = {}): SystemContainerActionResult {
		return { ...args, success: args.success ?? false };
	},

	decode(this: void, raw: unknown): SystemContainerActionResult {
		const o = D.object(raw, 'SystemContainerActionResult');
		return {
			started: D.optArray(o, 'started', D.str),
			stopped: D.optArray(o, 'stopped', D.str),
			failed: D.optArray(o, 'failed', D.str),
			success: D.boolean(o, 'success'),
			errors: D.optArray(o, 'errors', D.str),
			activityId: D.optString(o, 'activityId')
		};
	},

	encode(this: void, value: SystemContainerActionResult): Record<string, unknown> {
		return { ...value };
	}
} as const;

export type UpgradeProgressEventType = 'stage' | 'progress' | 'log' | 'done' | (string & {});

export type UpgradeProgressEvent = API.UpgradeProgressEvent;

export const UpgradeProgressEvent = {
	isDone(this: void, value: UpgradeProgressEvent): boolean {
		return value.type === 'done';
	},

	decode(this: void, raw: unknown): UpgradeProgressEvent {
		const o = D.object(raw, 'UpgradeProgressEvent');
		return {
			type: (D.optString(o, 'type') ?? 'progress') as UpgradeProgressEvent['type'],
			percent: D.optInt(o, 'percent') ?? 0,
			message: D.optString(o, 'message'),
			fromVersion: D.optString(o, 'fromVersion'),
			toVersion: D.optString(o, 'toVersion'),
			at: D.optString(o, 'at') ?? '',
			replay: D.optBoolean(o, 'replay')
		};
	}
} as const;
