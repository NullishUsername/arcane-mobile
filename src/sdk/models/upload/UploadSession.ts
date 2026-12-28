import type * as API from '@getarcaneapp/types';

export type UploadKind = 'image' | 'volume-backup' | 'build-workspace' | 'project-archive';

export const UploadKind = {
	image: 'image',
	volumeBackup: 'volume-backup',
	buildWorkspace: 'build-workspace',
	projectArchive: 'project-archive'
} as const satisfies Record<string, UploadKind>;

export type UploadSession = API.UploadSession;

export interface CreateUploadSession {
	filename: string;
	size: number;
}

export interface UploadProgress {
	bytesDone: number;
	totalBytes: number;
}
