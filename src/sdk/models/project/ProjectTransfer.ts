import type * as API from '@getarcaneapp/types';
import { D } from '../base/decoding';

export type ProjectTransferMode = 'copy' | 'move';

export type ProjectTransferSeverity = 'error' | 'warning' | (string & {});

export type ProjectTransferResourceKind = 'volume' | 'network';

export type ProjectTransferRequest = API.ProjectTransferRequest;

export type ProjectTransferCheck = API.ProjectTransferCheck;

export type ProjectTransferVolume = API.ProjectTransferVolume;

export type ProjectTransferPreflight = API.ProjectTransferPreflight;

export type ProjectTransferResource = API.ProjectTransferResource;

export type ProjectTransferStarted = API.ProjectTransferStarted;

export const ProjectTransferCheck = {
	decode(this: void, raw: unknown): ProjectTransferCheck {
		const o = D.object(raw, 'ProjectTransferCheck');
		return {
			code: D.optString(o, 'code') ?? '',
			severity: (D.optString(o, 'severity') ?? 'warning') as ProjectTransferCheck['severity'],
			message: D.optString(o, 'message') ?? '',
			resource: D.optString(o, 'resource')
		};
	}
} as const;

export const ProjectTransferVolume = {
	decode(this: void, raw: unknown): ProjectTransferVolume {
		const o = D.object(raw, 'ProjectTransferVolume');
		return {
			key: D.optString(o, 'key') ?? '',
			sourceName: D.optString(o, 'sourceName') ?? '',
			targetName: D.optString(o, 'targetName') ?? ''
		};
	}
} as const;

export const ProjectTransferPreflight = {
	decode(this: void, raw: unknown): ProjectTransferPreflight {
		const o = D.object(raw, 'ProjectTransferPreflight');
		return {
			projectName: D.optString(o, 'projectName') ?? '',
			volumes: D.optArray(o, 'volumes', ProjectTransferVolume.decode) ?? [],
			checks: D.optArray(o, 'checks', ProjectTransferCheck.decode) ?? [],
			sourceRunning: D.optBoolean(o, 'sourceRunning') ?? false,
			allowed: D.optBoolean(o, 'allowed') ?? false
		};
	}
} as const;

export const ProjectTransferStarted = {
	decode(this: void, raw: unknown): ProjectTransferStarted {
		const o = D.object(raw, 'ProjectTransferStarted');
		return { activityId: D.optString(o, 'activityId') ?? '' };
	}
} as const;
