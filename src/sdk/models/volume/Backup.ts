import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, RequiredFields } from '../base/compat';
import type { PaginationResponse } from '../base/pagination';
import { D } from '../base/decoding';

export type BackupEntry = MissingOnOlderServers<
	API.VolumeBackup,
	'destination' | 'format' | 'status' | 'trigger' | 'type'
>;

export const BackupEntry = {
	decode(this: void, raw: unknown): BackupEntry {
		const o = D.object(raw, 'BackupEntry');
		return {
			id: D.string(o, 'id'),
			volumeName: D.string(o, 'volumeName'),
			size: D.number(o, 'size'),
			createdAt: D.string(o, 'createdAt'),
			activityId: D.optString(o, 'activityId'),
			status: D.optString(o, 'status') as BackupEntry['status'],
			trigger: D.optString(o, 'trigger') as BackupEntry['trigger'],
			destination: D.optString(o, 'destination') as BackupEntry['destination'],
			format: D.optString(o, 'format') as BackupEntry['format'],
			localSnapshotId: D.optString(o, 'localSnapshotId'),
			remoteSnapshotId: D.optString(o, 'remoteSnapshotId'),
			s3DestinationId: D.optString(o, 's3DestinationId'),
			s3DestinationName: D.optString(o, 's3DestinationName'),
			remoteInstanceId: D.optString(o, 'remoteInstanceId'),
			policyId: D.optString(o, 'policyId'),
			error: D.optString(o, 'error'),
			type: D.optString(o, 'type') as BackupEntry['type']
		};
	},
	encode(this: void, value: BackupEntry): Record<string, unknown> {
		return { ...value };
	}
} as const;

export interface VolumeBackupListPage {
	success: boolean;
	data: BackupEntry[];
	pagination: PaginationResponse;
	warnings?: string[];
}

export const VolumeBackupListPage = {
	decode(this: void, raw: unknown): VolumeBackupListPage {
		const o = D.object(raw, 'VolumeBackupListPage');
		return {
			success: D.boolean(o, 'success'),
			data: D.array(o, 'data', BackupEntry.decode),
			pagination: D.nested(o, 'pagination', D.cast<PaginationResponse>),
			warnings: D.optArray(o, 'warnings', D.str)
		};
	}
} as const;

export type BackupHasPath = API.BackupHasPathResponse;

export type RestoreBackupFilesRequest = RequiredFields<API.BackupRestoreSelection, 'paths'>;

export const RestoreBackupFilesRequest = {
	make(init: Partial<RestoreBackupFilesRequest> = {}): RestoreBackupFilesRequest {
		return { paths: init.paths ?? [], selectAll: init.selectAll, search: init.search };
	}
} as const;

export interface DiscoverVolumeBackupsRequest {
	s3DestinationId: string;
}

export type DiscoverVolumeBackupsResponse = API.DiscoverVolumeBackupsResponse;
