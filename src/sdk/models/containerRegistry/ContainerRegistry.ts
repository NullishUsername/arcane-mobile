import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, RequiredFields, WithFields } from '../base/compat';
import { D } from '../base/decoding';

export type ContainerRegistry = MissingOnOlderServers<API.ContainerRegistry, 'host' | 'namespace'>;

export const ContainerRegistry = {
	make(
		this: void,
		init: Omit<ContainerRegistry, 'repositoryNames'> & { repositoryNames?: string[] }
	): ContainerRegistry {
		return { ...init, repositoryNames: init.repositoryNames ?? [] };
	},

	decode(this: void, raw: unknown): ContainerRegistry {
		const o = D.object(raw, 'ContainerRegistry');
		return {
			id: D.string(o, 'id'),
			url: D.string(o, 'url'),
			username: D.string(o, 'username'),
			description: D.optString(o, 'description'),
			insecure: D.boolean(o, 'insecure'),
			enabled: D.boolean(o, 'enabled'),
			registryType: D.string(o, 'registryType'),
			awsAccessKeyId: D.optString(o, 'awsAccessKeyId'),
			awsRegion: D.optString(o, 'awsRegion'),
			repositoryNames: D.optArray(o, 'repositoryNames', D.str) ?? [],
			createdAt: D.string(o, 'createdAt'),
			updatedAt: D.string(o, 'updatedAt')
		};
	}
} as const;

export type CreateContainerRegistry = RequiredFields<API.ContainerRegistryBody, 'url'>;

export type UpdateContainerRegistry = API.ContainerRegistryBody;

export type ContainerRegistryPullUsageResponse = API.ContainerRegistryPullUsageResponse;

export type ContainerRegistryPullUsage = API.ContainerRegistryPullUsage;

export type ContainerRegistrySync = MissingOnOlderServers<
	API.ContainerRegistrySync,
	'repositoryNames'
>;

export const ContainerRegistrySync = {
	decode(this: void, raw: unknown): ContainerRegistrySync {
		const o = D.object(raw, 'ContainerRegistrySync');
		return {
			id: D.string(o, 'id'),
			url: D.string(o, 'url'),
			username: D.string(o, 'username'),
			token: D.string(o, 'token'),
			description: D.optString(o, 'description'),
			insecure: D.boolean(o, 'insecure'),
			enabled: D.boolean(o, 'enabled'),
			registryType: D.string(o, 'registryType'),
			awsAccessKeyId: D.optString(o, 'awsAccessKeyId'),
			awsSecretAccessKey: D.optString(o, 'awsSecretAccessKey'),
			awsRegion: D.optString(o, 'awsRegion'),
			repositoryNames: D.contains(o, 'repositoryNames')
				? (D.optArray(o, 'repositoryNames', D.str) ?? [])
				: undefined,
			createdAt: D.string(o, 'createdAt'),
			updatedAt: D.string(o, 'updatedAt')
		};
	},

	encode(this: void, value: ContainerRegistrySync): Record<string, unknown> {
		return {
			id: value.id,
			url: value.url,
			username: value.username,
			token: value.token,
			description: value.description,
			insecure: value.insecure,
			enabled: value.enabled,
			registryType: value.registryType,
			awsAccessKeyId: value.awsAccessKeyId,
			awsSecretAccessKey: value.awsSecretAccessKey,
			awsRegion: value.awsRegion,
			...(value.repositoryNames !== undefined ? { repositoryNames: value.repositoryNames } : {}),
			createdAt: value.createdAt,
			updatedAt: value.updatedAt
		};
	}
} as const;

export type ContainerRegistrySyncRequest = WithFields<
	API.ContainerRegistrySyncRequest,
	{ registries: ContainerRegistrySync[] }
>;

export const ContainerRegistrySyncRequest = {
	decode(raw: unknown): ContainerRegistrySyncRequest {
		const o = D.object(raw, 'ContainerRegistrySyncRequest');
		return { registries: D.array(o, 'registries', ContainerRegistrySync.decode) };
	},

	encode(value: ContainerRegistrySyncRequest): Record<string, unknown> {
		return { registries: value.registries.map(ContainerRegistrySync.encode) };
	}
} as const;

export type ContainerRegistryCredential = API.ContainerRegistryCredential;
