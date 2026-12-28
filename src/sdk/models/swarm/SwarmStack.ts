import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, RequiredFields } from '../base/compat';

export type SwarmStackSummary = MissingOnOlderServers<API.SwarmStackSummary, 'hasSource'>;

export type SwarmStackInspect = API.SwarmStackInspect;

export type SwarmSyncFile = API.SwarmSyncFile;

export type SwarmStackDeployRequest = API.SwarmStackDeployRequest;

export type SwarmStackDeployResponse = API.SwarmStackDeployResponse;

export type SwarmStackSource = API.SwarmStackSource;

export type SwarmStackSourceUpdateRequest = RequiredFields<
	API.SwarmStackSourceBody,
	'composeContent'
>;

export type SwarmStackRenderConfigRequest = API.SwarmStackRenderConfigRequest;

export type SwarmStackRenderConfigResponse = API.SwarmStackRenderConfigResponse;

export const SwarmStackRenderConfigResponse = {
	make(
		args: Pick<SwarmStackRenderConfigResponse, 'name' | 'renderedCompose'> &
			Partial<SwarmStackRenderConfigResponse>
	): SwarmStackRenderConfigResponse {
		return {
			name: args.name,
			renderedCompose: args.renderedCompose,
			services: args.services ?? [],
			networks: args.networks ?? [],
			volumes: args.volumes ?? [],
			configs: args.configs ?? [],
			secrets: args.secrets ?? [],
			warnings: args.warnings
		};
	}
} as const;
