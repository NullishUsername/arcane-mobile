import type * as API from '@getarcaneapp/types';

export type TopologyNodeType = 'network' | 'container';

export const TopologyNodeType = {
	network: 'network',
	container: 'container'
} as const satisfies Record<string, TopologyNodeType>;

export type TopologyNodeMetadata = API.NetworkTopologyNodeMetadata;

export interface TopologyNode {
	id: string;
	name: string;
	type: TopologyNodeType;
	metadata: TopologyNodeMetadata;
}

export const TopologyNode = {
	make(init: Omit<TopologyNode, 'metadata'> & { metadata?: TopologyNodeMetadata }): TopologyNode {
		return { ...init, metadata: init.metadata ?? {} };
	}
} as const;

export type TopologyEdge = API.NetworkTopologyEdge;

export type NetworkTopology = API.NetworkTopology;
