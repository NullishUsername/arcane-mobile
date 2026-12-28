import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, WithFields } from '../base/compat';
import { D } from '../base/decoding';

export type UpdaterOptions = API.UpdaterOptions;

export type UpdaterResourceResult = API.UpdaterResourceResult;

export type UpdaterResult = API.UpdaterResult;

export const UpdaterResult = {
	make(this: void, args: Partial<UpdaterResult> = {}): UpdaterResult {
		return {
			...args,
			checked: args.checked ?? 0,
			updated: args.updated ?? 0,
			skipped: args.skipped ?? 0,
			failed: args.failed ?? 0,
			duration: args.duration ?? '',
			items: args.items ?? []
		};
	},

	decode(this: void, raw: unknown): UpdaterResult {
		const o = D.object(raw, 'UpdaterResult');
		return {
			success: D.optBoolean(o, 'success'),
			checked: D.int(o, 'checked'),
			updated: D.int(o, 'updated'),
			skipped: D.int(o, 'skipped'),
			failed: D.int(o, 'failed'),
			startTime: D.optString(o, 'startTime'),
			endTime: D.optString(o, 'endTime'),
			duration: D.string(o, 'duration'),
			items: D.array(o, 'items', D.cast<UpdaterResourceResult>),
			activityId: D.optString(o, 'activityId')
		};
	},

	encode(this: void, value: UpdaterResult): Record<string, unknown> {
		return { ...value };
	}
} as const;

export type UpdaterStatus = API.UpdaterStatus;

export const UpdaterStatus = {
	make(args: Partial<UpdaterStatus> = {}): UpdaterStatus {
		return {
			updatingContainers: args.updatingContainers ?? 0,
			updatingProjects: args.updatingProjects ?? 0,
			containerIds: args.containerIds ?? [],
			projectIds: args.projectIds ?? []
		};
	}
} as const;

export type AutoUpdateRecordStatus =
	| 'checked'
	| 'updated'
	| 'restarted'
	| 'skipped'
	| 'failed'
	| 'blocked'
	| 'up_to_date'
	| 'update_available'
	| (string & {});

export const AutoUpdateRecordStatus = {
	checked: 'checked',
	updated: 'updated',
	restarted: 'restarted',
	skipped: 'skipped',
	failed: 'failed',
	blocked: 'blocked',
	upToDate: 'up_to_date',
	updateAvailable: 'update_available'
} as const satisfies Record<string, AutoUpdateRecordStatus>;

export type AutoUpdateRecord = API.AutoUpdateRecord;

export type UpdaterOverviewTotals = API.UpdaterOverviewTotals;

export type UpdaterTrendPoint = MissingOnOlderServers<API.UpdaterTrendPoint, 'blocked'>;

export type UpdatedResource = API.UpdatedResource;

export type RecentUpdate = API.RecentUpdate;

export type UpdaterOverview = WithFields<
	MissingOnOlderServers<API.UpdaterOverview, 'failures'>,
	{ trend: UpdaterTrendPoint[] }
>;

const count = (o: Record<string, unknown>, key: string) => D.coerceNumber(o[key]) ?? 0;

function decodeUpdatedResource(raw: unknown): UpdatedResource {
	const o = D.object(raw, 'UpdatedResource');
	return {
		name: D.optString(o, 'name') ?? '',
		project: D.optString(o, 'project') || undefined,
		updates: count(o, 'updates'),
		lastUpdatedAt: D.optString(o, 'lastUpdatedAt') ?? ''
	};
}

function decodeRecentUpdate(raw: unknown): RecentUpdate {
	const o = D.object(raw, 'RecentUpdate');
	return {
		name: D.optString(o, 'name') ?? '',
		project: D.optString(o, 'project') || undefined,
		image: D.optString(o, 'image') || undefined,
		updatedAt: D.optString(o, 'updatedAt') ?? ''
	};
}

function decodeTrendPoint(raw: unknown): UpdaterTrendPoint {
	const o = D.object(raw, 'UpdaterTrendPoint');
	return {
		date: D.optString(o, 'date') ?? '',
		updated: count(o, 'updated'),
		failed: count(o, 'failed'),
		blocked: D.optNumber(o, 'blocked')
	};
}

export const UpdaterOverview = {
	decode(this: void, raw: unknown): UpdaterOverview {
		const o = D.object(raw, 'UpdaterOverview');
		const totals = D.isRecord(o.totals) ? o.totals : {};
		return {
			totals: {
				updated: count(totals, 'updated'),
				failed: count(totals, 'failed'),
				blocked: count(totals, 'blocked'),
				containers: count(totals, 'containers'),
				projects: count(totals, 'projects')
			},
			trend: D.optArray(o, 'trend', decodeTrendPoint) ?? [],
			topContainers: D.optArray(o, 'topContainers', decodeUpdatedResource) ?? [],
			topProjects: D.optArray(o, 'topProjects', decodeUpdatedResource) ?? [],
			recent: D.optArray(o, 'recent', decodeRecentUpdate) ?? [],
			failures: D.optArray(o, 'failures', D.cast<API.FailedUpdate>),
			projectsUnavailable: D.optBoolean(o, 'projectsUnavailable') ?? false
		};
	}
} as const;
