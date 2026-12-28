import type * as API from '@getarcaneapp/types';
import { D } from '../base/decoding';

export type RecoveryKeyCheckStatus = 'valid' | 'invalid' | 'missing' | 'error' | (string & {});

export type BackupRepositoryKeyCheck = API.BackupRepositoryKeyCheck;

export type SystemBackupRecoveryKeyCheck = API.SystemBackupRecoveryKeyCheck;

export const BackupRepositoryKeyCheck = {
	decode(this: void, raw: unknown): BackupRepositoryKeyCheck {
		const o = D.object(raw, 'BackupRepositoryKeyCheck');
		return {
			kind: (D.optString(o, 'kind') ?? 'system') as BackupRepositoryKeyCheck['kind'],
			destination: (D.optString(o, 'destination') ??
				'local') as BackupRepositoryKeyCheck['destination'],
			s3DestinationId: D.optString(o, 's3DestinationId') || undefined,
			s3DestinationName: D.optString(o, 's3DestinationName') || undefined,
			instanceId: D.optString(o, 'instanceId') || undefined,
			status: (D.optString(o, 'status') ?? 'error') as BackupRepositoryKeyCheck['status'],
			error: D.optString(o, 'error') || undefined,
			snapshots: D.optStringOrNumber(o, 'snapshots') ?? 0
		};
	}
} as const;

export const SystemBackupRecoveryKeyCheck = {
	decode(this: void, raw: unknown): SystemBackupRecoveryKeyCheck {
		if (raw === undefined || raw === null) return { repositories: [] };
		const o = D.object(raw, 'SystemBackupRecoveryKeyCheck');
		return {
			repositories: D.optArray(o, 'repositories', BackupRepositoryKeyCheck.decode) ?? []
		};
	}
} as const;
