import type * as API from '@getarcaneapp/types';
import { D, object } from '../base/decoding';
import { PodmanUnitStatus } from './PodmanStatus';

export type PodmanAutoUpdateOptions = API.PodmanAutoUpdateOptions;

export type PodmanAutoUpdateReport = API.PodmanAutoUpdateReport;

export const PodmanAutoUpdateReport = {
	decode(this: void, raw: unknown): PodmanAutoUpdateReport {
		const o = object(raw, 'PodmanAutoUpdateReport');
		return {
			containerId: D.optString(o, 'containerId') ?? '',
			containerName: D.optString(o, 'containerName') ?? '',
			imageName: D.optString(o, 'imageName') ?? '',
			policy: D.optString(o, 'policy') ?? '',
			systemdUnit: D.optString(o, 'systemdUnit') ?? '',
			updated: D.optString(o, 'updated') ?? ''
		};
	}
} as const;

export type PodmanAutoUpdateResult = API.PodmanAutoUpdateResult;

export const PodmanAutoUpdateResult = {
	decode(this: void, raw: unknown): PodmanAutoUpdateResult {
		const o = object(raw, 'PodmanAutoUpdateResult');
		return {
			mode: (D.optString(o, 'mode') || 'unavailable') as PodmanAutoUpdateResult['mode'],
			reports: D.optArray(o, 'reports', PodmanAutoUpdateReport.decode) ?? [],
			errors: D.optArray(o, 'errors', D.str) ?? [],
			unit: D.optNested(o, 'unit', PodmanUnitStatus.decode)
		};
	},
	updatedCount(this: void, result: PodmanAutoUpdateResult): number {
		return result.reports.filter((report) => report.updated.toLowerCase() === 'true').length;
	}
} as const;
