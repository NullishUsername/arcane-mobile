import type * as API from '@getarcaneapp/types';

export type ImageSearchResult = API.ImageSearchResult;

export const ImageSearchResult = {
	id(value: ImageSearchResult): string {
		return value.name;
	}
} as const;

export type ImageTagRequest = API.ImageTagRequest;

export type ImagePatchOptions = API.PatchOptions;

export type ImagePatchRecord = API.PatchRecord;

export type ImagePatchScanSummary = API.PatchScanSummary;

export type ImagePatchTarget = API.PatchTarget;

export const ImagePatchTarget = {
	id(value: ImagePatchTarget): string {
		return value.imageId;
	}
} as const;
