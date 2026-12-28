import type * as API from '@getarcaneapp/types';
import { D, decodeEnumString } from '../base/decoding';

export type ProjectVolumeKind = 'named' | 'external' | 'driverOpts' | 'bind' | (string & {});

export const ProjectVolumeKind = {
	named: 'named',
	bind: 'bind',
	external: 'external',
	driverOpts: 'driverOpts'
} as const;

export type ProjectVolume = API.ProjectVolume;

export const ProjectVolume = {
	decode(this: void, raw: unknown): ProjectVolume {
		const o = D.object(raw, 'ProjectVolume');
		return {
			key: D.string(o, 'key'),
			name: D.optString(o, 'name') ?? '',
			kind: decodeEnumString(o.kind, 'named') as ProjectVolume['kind'],
			driver: D.optString(o, 'driver'),
			included: D.optBoolean(o, 'included') ?? false,
			missing: D.optBoolean(o, 'missing'),
			inUse: D.optBoolean(o, 'inUse'),
			backupStore: D.optBoolean(o, 'backupStore')
		};
	}
} as const;

export type ProjectExportOptions = API.ProjectExportOptions;

export const ProjectExportOptions = {
	decode(this: void, raw: unknown): ProjectExportOptions {
		const o = D.object(raw, 'ProjectExportOptions');
		return {
			volumes: D.optArray(o, 'volumes', ProjectVolume.decode) ?? [],
			running: D.optBoolean(o, 'running') ?? false
		};
	}
} as const;

export type ExportProjectArchive = API.ExportProjectArchive;

export type ImportProjectArchive = API.ImportProjectArchive;

export type ProjectBackupDestination = 'local' | 's3' | 'local_s3' | (string & {});

export type CreateProjectBackupRequest = API.CreateProjectBackupRequest;

export type ProjectBackupVolume = API.ProjectBackupVolume;

export const ProjectBackupVolume = {
	decode(this: void, raw: unknown): ProjectBackupVolume {
		const o = D.object(raw, 'ProjectBackupVolume');
		return {
			key: D.string(o, 'key'),
			name: D.optString(o, 'name') ?? '',
			kind: D.optString(o, 'kind') as ProjectBackupVolume['kind'],
			included: D.optBoolean(o, 'included') ?? false
		};
	}
} as const;

export type ProjectBackupStatus = 'running' | 'succeeded' | 'failed' | (string & {});

export type ProjectBackup = API.ProjectBackup;

export const ProjectBackup = {
	decode(this: void, raw: unknown): ProjectBackup {
		const o = D.object(raw, 'ProjectBackup');
		return {
			id: D.string(o, 'id'),
			projectId: D.optString(o, 'projectId') ?? '',
			projectName: D.optString(o, 'projectName') ?? '',
			composeName: D.optString(o, 'composeName') ?? '',
			status: (D.optString(o, 'status') ?? '') as ProjectBackup['status'],
			trigger: (D.optString(o, 'trigger') ?? '') as ProjectBackup['trigger'],
			destination: (D.optString(o, 'destination') ?? 'local') as ProjectBackup['destination'],
			createdAt: D.string(o, 'createdAt'),
			completedAt: D.optString(o, 'completedAt'),
			activityId: D.optString(o, 'activityId'),
			remoteAvailable: D.optBoolean(o, 'remoteAvailable'),
			s3DestinationId: D.optString(o, 's3DestinationId'),
			s3DestinationName: D.optString(o, 's3DestinationName'),
			policyId: D.optString(o, 'policyId'),
			error: D.optString(o, 'error'),
			volumes: D.optArray(o, 'volumes', ProjectBackupVolume.decode) ?? [],
			size: D.optNumber(o, 'size') ?? 0,
			stoppedContainers: D.optBoolean(o, 'stoppedContainers') ?? false,
			files: D.optBoolean(o, 'files') ?? false
		};
	}
} as const;

export type ProjectBackupPolicy = API.ProjectBackupPolicy;

export const ProjectBackupPolicy = {
	decode(this: void, raw: unknown): ProjectBackupPolicy {
		const o = D.object(raw, 'ProjectBackupPolicy');
		return {
			id: D.string(o, 'id'),
			projectId: D.optString(o, 'projectId') ?? '',
			schedule: D.optString(o, 'schedule') ?? '',
			s3DestinationId: D.optString(o, 's3DestinationId'),
			s3DestinationName: D.optString(o, 's3DestinationName'),
			volumes: D.optArray(o, 'volumes', D.str),
			retentionCount: D.optInt(o, 'retentionCount') ?? 0,
			enabled: D.optBoolean(o, 'enabled') ?? false,
			stopContainers: D.optBoolean(o, 'stopContainers') ?? false,
			localEnabled: D.optBoolean(o, 'localEnabled') ?? false,
			s3Enabled: D.optBoolean(o, 's3Enabled') ?? false,
			lastRun: D.optNested(o, 'lastRun', ProjectBackup.decode)
		};
	}
} as const;

export type ProjectBackupPolicyCollection = API.ProjectBackupPolicyCollection;

export const ProjectBackupPolicyCollection = {
	decode(this: void, raw: unknown): ProjectBackupPolicyCollection {
		const o = D.object(raw, 'ProjectBackupPolicyCollection');
		return {
			policies: D.optArray(o, 'policies', ProjectBackupPolicy.decode) ?? [],
			s3Available: D.optBoolean(o, 's3Available') ?? false
		};
	}
} as const;

export type UpdateProjectBackupPolicy = API.UpdateProjectBackupPolicy;

export type RestoreProjectBackupRequest = API.RestoreProjectBackupRequest;

export type RestoreProjectBackupAsNewRequest = API.RestoreProjectBackupAsNewRequest;

export type DiscoverProjectBackupsRequest = API.DiscoverBackupsRequest;
