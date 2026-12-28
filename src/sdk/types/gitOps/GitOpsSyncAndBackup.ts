import type * as API from '@getarcaneapp/types';
import type { ISODateString } from '../../models/base/date';

export type GitRepositorySync = API.GitRepositorySync;

export type GitRepositorySyncRequest = API.GitRepositorySyncRequest;

export type ImportGitOpsSyncRequest = API.ImportGitOpsSyncRequest;

export type ImportGitOpsSyncResponse = API.ImportGitOpsSyncResponse;

export type GitBackupFileChange = API.GitOpsBackupFileChange;

export type GitBackupPreview = API.GitOpsBackupPreview;

export const GitBackupPreview = {
	make(args: {
		state: string;
		remoteCommit?: string;
		changes?: GitBackupFileChange[];
		conflicts?: GitBackupFileChange[];
		files?: string[];
	}): GitBackupPreview {
		return {
			state: args.state as GitBackupPreview['state'],
			remoteCommit: args.remoteCommit,
			changes: args.changes ?? [],
			conflicts: args.conflicts ?? [],
			files: args.files ?? []
		};
	}
} as const;

export type GitBackupHistoryEntry = API.GitOpsBackupHistoryEntry;

export const GitBackupHistoryEntry = {
	make(args: {
		commit: string;
		author: string;
		message: string;
		date: ISODateString;
		files?: string[];
	}): GitBackupHistoryEntry {
		return { ...args, files: args.files ?? [] };
	}
} as const;

export type GitBackupHistoryResponse = API.GitOpsBackupHistoryResponse;

export const GitBackupHistoryResponse = {
	make(args: { entries?: GitBackupHistoryEntry[] } = {}): GitBackupHistoryResponse {
		return { entries: args.entries ?? [] };
	}
} as const;

export type GitBackupFileDiff = API.GitOpsBackupFileDiff;

export type GitBackupRevision = API.GitOpsBackupRevision;

export const GitBackupRevision = {
	make(args: { entry: GitBackupHistoryEntry; diffs?: GitBackupFileDiff[] }): GitBackupRevision {
		return { entry: args.entry, diffs: args.diffs ?? [] };
	}
} as const;

export type GitBackupConflictStrategy = 'use_arcane' | 'use_repository';

export type ResolveGitBackupConflictRequest = API.GitOpsResolveBackupConflictRequest;

export const ResolveGitBackupConflictRequest = {
	make(args: { strategy?: GitBackupConflictStrategy } = {}): ResolveGitBackupConflictRequest {
		return { strategy: args.strategy ?? 'use_arcane' };
	}
} as const;
