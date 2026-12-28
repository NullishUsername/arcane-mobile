import type * as API from '@getarcaneapp/types';
import type { WithFields } from '../base/compat';
import { D } from '../base/decoding';
import { VolumeBackupPolicy } from './VolumeBackupPolicy';

export type VolumeBackupPolicyCollection = WithFields<
	API.VolumeBackupPolicyCollection,
	{ policies: VolumeBackupPolicy[] }
>;

export const VolumeBackupPolicyCollection = {
	decode(this: void, raw: unknown): VolumeBackupPolicyCollection {
		const o = D.object(raw, 'VolumeBackupPolicyCollection');
		return {
			policies: D.array(o, 'policies', VolumeBackupPolicy.decode),
			s3Available: D.boolean(o, 's3Available')
		};
	},
	encode(this: void, value: VolumeBackupPolicyCollection): Record<string, unknown> {
		return {
			policies: value.policies.map(VolumeBackupPolicy.encode),
			s3Available: value.s3Available
		};
	}
} as const;
