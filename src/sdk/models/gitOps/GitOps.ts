import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, RequiredFields } from '../base/compat';

export type GitRepository = API.GitRepository;

export type CreateGitRepository = RequiredFields<API.GitRepositoryBody, 'name' | 'url'>;

export type UpdateGitRepository = API.GitRepositoryBody;

export type GitOpsDriftStatus =
	| 'unknown'
	| 'in_sync'
	| 'configuration'
	| 'runtime'
	| 'both'
	| (string & {});

export type GitOpsDrift = API.GitOpsDrift;

export type GitOpsSync = API.GitOpsSync;

export type GitOpsRedeployPolicy = 'running' | 'always' | 'never' | (string & {});

export const GitOpsRedeployPolicy = {
	running: 'running',
	always: 'always',
	never: 'never'
} as const satisfies Record<string, GitOpsRedeployPolicy>;

export const GitOpsSync = {
	isBackup(sync: GitOpsSync): boolean {
		return sync.mode === 'backup';
	},

	supportsChangedFilesOnly(sync: { mode?: string; drift?: GitOpsDrift }): boolean {
		return sync.drift !== undefined && (sync.mode ?? 'deploy') === 'deploy';
	}
} as const;

export type GitOpsSyncCounts = MissingOnOlderServers<API.GitOpsSyncCounts, 'bidirectionalSyncs'>;

export type CreateGitOpsSync = RequiredFields<
	API.GitOpsSyncBody,
	'name' | 'branch' | 'repositoryId'
>;

export type UpdateGitOpsSync = API.GitOpsSyncBody;

export type GitOpsSyncResult = API.GitOpsSyncResult;

export type GitOpsFileTreeNodeType = 'file' | 'directory';

export const GitOpsFileTreeNodeType = {
	file: 'file',
	directory: 'directory'
} as const satisfies Record<string, GitOpsFileTreeNodeType>;

export type GitOpsFileTreeNode = API.FileTreeNode;

export type GitOpsBrowseResponse = API.GitOpsBrowseResponse;

export type GitOpsBranchInfo = API.GitBranchInfo;

export type GitOpsBranchesResponse = API.GitBranchesResponse;

export type GitOpsSyncStatus = API.GitOpsSyncStatus;
