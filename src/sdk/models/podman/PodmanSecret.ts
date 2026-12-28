import type * as API from '@getarcaneapp/types';
import { D, object } from '../base/decoding';

export type PodmanSecret = API.PodmanSecret;

export const PodmanSecret = {
	decode(this: void, raw: unknown): PodmanSecret {
		const o = object(raw, 'PodmanSecret');
		const spec = D.has(o, 'spec') ? object(o.spec, 'spec') : {};
		const driver = D.has(spec, 'driver') ? object(spec.driver, 'driver') : {};
		const id = D.string(o, 'id');
		return {
			id,
			spec: {
				name: D.optString(spec, 'name') || id.slice(0, 12),
				driver: {
					name: D.optString(driver, 'name') || 'file',
					options: D.optRecord(driver, 'options', D.str)
				},
				labels: D.optRecord(spec, 'labels', D.str)
			},
			createdAt: D.optString(o, 'createdAt') ?? '',
			updatedAt: D.optString(o, 'updatedAt') ?? '',
			environmentId: D.optString(o, 'environmentId') || undefined
		};
	}
} as const;

export type PodmanSecretCreateRequest = API.PodmanSecretCreateRequest;

export type PodmanSecretUpdateRequest = API.PodmanSecretUpdateRequest;

export type PodmanSecretCreateResponse = API.PodmanSecretCreateResponse;
