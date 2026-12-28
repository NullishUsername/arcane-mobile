import type * as API from '@getarcaneapp/types';

export type ImageBuildRequest = API.BuildRequest;

export interface ImageBuildResult {
	provider: string;
	tags?: string[];
	digest?: string;
}

export const ImageBuildResult = {
	make(init: Partial<ImageBuildResult> = {}): ImageBuildResult {
		return { ...init, provider: init.provider ?? '' };
	}
} as const;

export type ImageBuildRecord = API.ImageBuildRecord;

export const ImageBuildRecord = {
	make(
		init: Partial<ImageBuildRecord> &
			Pick<ImageBuildRecord, 'id' | 'environmentId' | 'status' | 'contextDir' | 'createdAt'>
	): ImageBuildRecord {
		return {
			...init,
			noCache: init.noCache ?? false,
			pull: init.pull ?? false,
			privileged: init.privileged ?? false,
			push: init.push ?? false,
			load: init.load ?? false,
			outputTruncated: init.outputTruncated ?? false
		};
	}
} as const;
