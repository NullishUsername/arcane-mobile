import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, WithFields } from '../base/compat';
import type { ContainerRegistryCredential } from '../containerRegistry/ContainerRegistry';
import { D } from '../base/decoding';
import type { PaginationResponse } from '../base/pagination';
import type { ProjectFile, ProjectFileChange, ProjectFileDraft } from './ProjectFiles';
import type { ProjectTag } from './ProjectTag';

export type IncludeFile = API.ProjectIncludeFile;

export interface CreateProject {
	name: string;
	composeContent: string;
	envContent?: string;
	projectFiles?: ProjectFileDraft[];
}

export interface UpdateProject {
	name?: string;
	expectedComposeHash?: string;
	restoreRevisionId?: string;
	overrideContent?: string;
	removeOverride?: boolean;
	composeContent?: string;
	envContent?: string;
	fileTreeRevision?: string;
	fileChanges?: ProjectFileChange[];
}

export type DeployOptions = API.ProjectDeployOptions;

export interface UpdateIncludeFile {
	relativePath: string;
	content: string;
}

export type RuntimeService = API.ProjectRuntimeService & { iconUrl?: string };

export type ProjectUpdateInfo = API.ProjectUpdateInfo;

export type ProjectCreateResponse = API.CreateProjectResponse;

export const ProjectCreateResponse = {
	make(
		this: void,
		args: Omit<ProjectCreateResponse, 'serviceCount' | 'runningCount' | 'isArchived'> & {
			serviceCount?: number;
			runningCount?: number;
			isArchived?: boolean;
		}
	): ProjectCreateResponse {
		return {
			...args,
			serviceCount: args.serviceCount ?? 0,
			runningCount: args.runningCount ?? 0,
			isArchived: args.isArchived ?? false
		};
	},

	decode(this: void, raw: unknown): ProjectCreateResponse {
		const o = D.object(raw, 'ProjectCreateResponse');
		return {
			id: D.string(o, 'id'),
			name: D.string(o, 'name'),
			dirName: D.optString(o, 'dirName'),
			relativePath: D.optString(o, 'relativePath'),
			path: D.string(o, 'path'),
			status: D.string(o, 'status'),
			statusReason: D.optString(o, 'statusReason'),
			serviceCount: D.int(o, 'serviceCount'),
			runningCount: D.int(o, 'runningCount'),
			gitOpsManagedBy: D.optString(o, 'gitOpsManagedBy'),
			isArchived: D.boolean(o, 'isArchived'),
			archivedAt: D.optString(o, 'archivedAt'),
			createdAt: D.string(o, 'createdAt'),
			updatedAt: D.string(o, 'updatedAt'),
			activityId: D.optString(o, 'activityId'),
			tags: D.optArray(o, 'tags', D.cast<ProjectTag>) ?? []
		};
	},

	encode(this: void, value: ProjectCreateResponse): Record<string, unknown> {
		return { ...value };
	}
} as const;

export type ProjectURL = API.ProjectURL;

export const ProjectURL = {
	decode(this: void, raw: unknown): ProjectURL {
		if (typeof raw === 'string') return { url: raw };
		const o = D.object(raw, 'ProjectURL');
		return { url: D.string(o, 'url'), label: D.optString(o, 'label') };
	}
} as const;

export type ProjectDetails = WithFields<
	MissingOnOlderServers<API.Project, 'composeHistoryLimit' | 'tags'>,
	{ runtimeServices?: RuntimeService[] }
> & {
	iconUrl?: string;
	directoryFiles?: IncludeFile[];
	projectFiles?: ProjectFile[];
	fileTreeRevision?: string;
};

export const ProjectDetails = {
	make(
		this: void,
		args: Omit<ProjectDetails, 'serviceCount' | 'runningCount' | 'isArchived'> & {
			serviceCount?: number;
			runningCount?: number;
			isArchived?: boolean;
		}
	): ProjectDetails {
		return {
			...args,
			serviceCount: args.serviceCount ?? 0,
			runningCount: args.runningCount ?? 0,
			isArchived: args.isArchived ?? false
		};
	},

	decode(this: void, raw: unknown): ProjectDetails {
		const o = D.object(raw, 'ProjectDetails');
		return {
			id: D.string(o, 'id'),
			name: D.string(o, 'name'),
			dirName: D.optString(o, 'dirName'),
			relativePath: D.optString(o, 'relativePath'),
			path: D.string(o, 'path'),
			iconUrl: D.optString(o, 'iconUrl'),
			iconLightUrl: D.optString(o, 'iconLightUrl'),
			iconDarkUrl: D.optString(o, 'iconDarkUrl'),
			urls: D.optArray(o, 'urls', ProjectURL.decode),
			tags: D.optArray(o, 'tags', D.cast<ProjectTag>),
			composeContent: D.optString(o, 'composeContent'),
			composeFileName: D.optString(o, 'composeFileName'),
			composeHash: D.optString(o, 'composeHash'),
			composeHistoryLimit: D.optInt(o, 'composeHistoryLimit'),
			overrideFileName: D.optString(o, 'overrideFileName'),
			overrideContent: D.optString(o, 'overrideContent'),
			envContent: D.optString(o, 'envContent'),
			includeFiles: D.optArray(o, 'includeFiles', D.cast<IncludeFile>),
			directoryFiles: D.optArray(o, 'directoryFiles', D.cast<IncludeFile>),
			projectFiles: D.optArray(o, 'projectFiles', D.cast<ProjectFile>),
			fileTreeRevision: D.optString(o, 'fileTreeRevision'),
			status: D.string(o, 'status'),
			statusReason: D.optString(o, 'statusReason'),
			serviceCount: D.int(o, 'serviceCount'),
			runningCount: D.int(o, 'runningCount'),
			isArchived: D.boolean(o, 'isArchived'),
			isDiscovered: D.optBoolean(o, 'isDiscovered'),
			archivedAt: D.optString(o, 'archivedAt'),
			createdAt: D.string(o, 'createdAt'),
			updatedAt: D.string(o, 'updatedAt'),
			services: D.optArray(
				o,
				'services',
				(item) => D.object(item, 'service') as unknown as API.ServiceConfig
			),
			runtimeServices: D.optArray(o, 'runtimeServices', D.cast<RuntimeService>),
			updateInfo: D.optNested(o, 'updateInfo', D.cast<ProjectUpdateInfo>),
			hasBuildDirective: D.optBoolean(o, 'hasBuildDirective'),
			redeployDisabled: D.optBoolean(o, 'redeployDisabled'),
			gitOpsManagedBy: D.optString(o, 'gitOpsManagedBy'),
			gitOpsSyncMode: D.optString(o, 'gitOpsSyncMode'),
			lastSyncCommit: D.optString(o, 'lastSyncCommit'),
			gitRepositoryURL: D.optString(o, 'gitRepositoryURL'),
			gitRepositoryProvider: D.optString(o, 'gitRepositoryProvider'),
			composeName: D.optString(o, 'composeName'),
			composeFiles: D.optArray(o, 'composeFiles', D.str),
			configurationError: D.optNested(
				o,
				'configurationError',
				D.cast<API.ProjectConfigurationError>
			),
			envFileExists: D.optBoolean(o, 'envFileExists'),
			projectsRoot: D.optString(o, 'projectsRoot'),
			jobs: D.optArray(o, 'jobs', D.cast<API.ProjectJob>),
			networks: D.optRecord(o, 'networks', D.cast<API.NetworkConfig>),
			volumes: D.optRecord(o, 'volumes', D.cast<API.VolumeConfig>),
			activityId: D.optString(o, 'activityId')
		};
	},

	encode(this: void, value: ProjectDetails): Record<string, unknown> {
		return { ...value };
	}
} as const;

export type DestroyProject = API.ProjectDestroy;

export type ProjectStatusCounts = MissingOnOlderServers<
	API.ProjectStatusCounts,
	'updatesAvailable'
>;

export const ProjectStatusCounts = {
	make(args: Partial<ProjectStatusCounts> = {}): ProjectStatusCounts {
		return {
			runningProjects: args.runningProjects ?? 0,
			stoppedProjects: args.stoppedProjects ?? 0,
			totalProjects: args.totalProjects ?? 0,
			archivedProjects: args.archivedProjects ?? 0
		};
	}
} as const;

export interface ImagePullRequest {
	credentials?: ContainerRegistryCredential[];
}

export type BuildProjectRequest = API.ProjectBuildRequest;

export interface ProjectListPage {
	success: boolean;
	data: ProjectDetails[];
	pagination: PaginationResponse;
}

export const ProjectListPage = {
	decode(raw: unknown): ProjectListPage {
		const o = D.object(raw, 'ProjectListPage');
		return {
			success: D.boolean(o, 'success'),
			data: D.array(o, 'data', ProjectDetails.decode),
			pagination: D.nested(o, 'pagination', D.cast<PaginationResponse>)
		};
	}
} as const;
