import type * as API from '@getarcaneapp/types';

export type ImageDetailConfig = API.ImageDetailSummaryConfigStruct;

export type ImageDetailGraphDriver = API.ImageDetailSummaryGraphDriverStruct;

export const ImageDetailGraphDriver = {
	make(init: Partial<ImageDetailGraphDriver> = {}): ImageDetailGraphDriver {
		return { data: init.data, name: init.name ?? '' };
	}
} as const;

export type ImageDetailRootFs = API.ImageDetailSummaryRootFsStruct;

export const ImageDetailRootFs = {
	make(init: Partial<ImageDetailRootFs> = {}): ImageDetailRootFs {
		return { type: init.type ?? '', layers: init.layers ?? [] };
	}
} as const;

export type ImageDetailMetadata = API.ImageDetailSummaryMetadataStruct;

export const ImageDetailMetadata = {
	make(init: Partial<ImageDetailMetadata> = {}): ImageDetailMetadata {
		return { lastTagTime: init.lastTagTime ?? '' };
	}
} as const;

export type ImageDetailDescriptor = API.ImageDetailSummaryDescriptorStruct;

export const ImageDetailDescriptor = {
	make(init: Partial<ImageDetailDescriptor> = {}): ImageDetailDescriptor {
		return { mediaType: init.mediaType ?? '', digest: init.digest ?? '', size: init.size ?? 0 };
	}
} as const;

export type ImageDetailSummary = API.ImageDetailSummary;

export const ImageDetailSummary = {
	make(init: Partial<ImageDetailSummary> = {}): ImageDetailSummary {
		return {
			...init,
			id: init.id ?? '',
			repoTags: init.repoTags ?? [],
			repoDigests: init.repoDigests ?? [],
			comment: init.comment ?? '',
			created: init.created ?? '',
			author: init.author ?? '',
			config: init.config ?? {},
			architecture: init.architecture ?? '',
			os: init.os ?? '',
			size: init.size ?? 0,
			graphDriver: init.graphDriver ?? ImageDetailGraphDriver.make(),
			rootFs: init.rootFs ?? ImageDetailRootFs.make(),
			metadata: init.metadata ?? ImageDetailMetadata.make(),
			descriptor: init.descriptor ?? ImageDetailDescriptor.make()
		};
	}
} as const;
