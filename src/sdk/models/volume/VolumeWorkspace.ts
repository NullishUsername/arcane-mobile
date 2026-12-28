import type * as API from '@getarcaneapp/types';
import type { ProjectWorkspace, ProjectWorkspaceFileContent } from '../project/ProjectFiles';

export type VolumeWorkspace = ProjectWorkspace;
export type VolumeWorkspaceFileContent = ProjectWorkspaceFileContent;

export type VolumeWorkspaceOperation =
	| 'create_file'
	| 'create_folder'
	| 'update_file'
	| 'rename'
	| 'move'
	| 'delete'
	| 'restore_file';

export const VolumeWorkspaceOperation = {
	createFile: 'create_file',
	createFolder: 'create_folder',
	updateFile: 'update_file',
	rename: 'rename',
	move: 'move',
	delete: 'delete',
	restoreFile: 'restore_file'
} as const satisfies Record<string, VolumeWorkspaceOperation>;

export type VolumeWorkspaceFileChange = API.VolumeWorkspaceFileChange;

export type VolumeWorkspaceUpdateManifest = API.VolumeWorkspaceUpdateManifest & {
	fileTreeRevision?: string;
};
