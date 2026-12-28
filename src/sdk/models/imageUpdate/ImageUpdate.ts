import type * as API from '@getarcaneapp/types';
import { D, mapRecord } from '../base/decoding';
import type { ContainerRegistryCredential } from '../containerRegistry/ContainerRegistry';

export type ImageUpdateResponse = API.ImageUpdateResponse;

export const ImageUpdateResponse = {
	make(this: void, init: Partial<ImageUpdateResponse> = {}): ImageUpdateResponse {
		return {
			...init,
			hasUpdate: init.hasUpdate ?? false,
			updateType: init.updateType ?? '',
			currentVersion: init.currentVersion ?? '',
			checkTime: init.checkTime ?? '',
			responseTimeMs: init.responseTimeMs ?? 0
		};
	},

	decode(this: void, raw: unknown): ImageUpdateResponse {
		const o = D.object(raw, 'ImageUpdateResponse');
		return {
			hasUpdate: D.boolean(o, 'hasUpdate'),
			updateType: D.string(o, 'updateType'),
			currentVersion: D.string(o, 'currentVersion'),
			latestVersion: D.optString(o, 'latestVersion'),
			currentDigest: D.optString(o, 'currentDigest'),
			latestDigest: D.optString(o, 'latestDigest'),
			checkTime: D.optString(o, 'checkTime') ?? '',
			responseTimeMs: D.int(o, 'responseTimeMs'),
			error: D.optString(o, 'error'),
			authMethod: D.optString(o, 'authMethod'),
			authUsername: D.optString(o, 'authUsername'),
			authRegistry: D.optString(o, 'authRegistry'),
			usedCredential: D.optBoolean(o, 'usedCredential'),
			activityId: D.optString(o, 'activityId')
		};
	},

	encode(this: void, value: ImageUpdateResponse): Record<string, unknown> {
		return { ...value };
	}
} as const;

export type ImageUpdateSummary = API.ImageUpdateSummary;

export const ImageUpdateSummary = {
	make(init: Partial<ImageUpdateSummary> = {}): ImageUpdateSummary {
		return {
			totalImages: init.totalImages ?? 0,
			imagesWithUpdates: init.imagesWithUpdates ?? 0,
			digestUpdates: init.digestUpdates ?? 0,
			errorsCount: init.errorsCount ?? 0
		};
	}
} as const;

export type BatchImageUpdateRequest = API.BatchImageUpdateRequest;

export interface CheckAllImagesRequest {
	credentials?: ContainerRegistryCredential[];
}

export type ImageUpdateBatchResponse = Record<string, ImageUpdateResponse | undefined>;

export const ImageUpdateBatchResponse = {
	decode(this: void, raw: unknown): ImageUpdateBatchResponse {
		return mapRecord(D.object(raw, 'ImageUpdateBatchResponse'), (value) =>
			value === null ? undefined : ImageUpdateResponse.decode(value)
		);
	}
} as const;
