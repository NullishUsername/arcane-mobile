import type * as API from '@getarcaneapp/types';
import { D } from '../base/decoding';

export type ContainerPort = API.ContainerPort;

export type ContainerMount = API.ContainerMount;

export type ContainerNetworkEndpoint = API.ContainerNetworkEndpoint;

export type ContainerNetworkSettings = API.ContainerNetworkSettings;

export const ContainerNetworkSettings = {
	make(this: void, init: Partial<ContainerNetworkSettings> = {}): ContainerNetworkSettings {
		return { networks: init.networks ?? {} };
	},

	decode(this: void, raw: unknown): ContainerNetworkSettings {
		const o = D.object(raw, 'ContainerNetworkSettings');
		return {
			networks: D.optRecord(o, 'networks', D.cast<ContainerNetworkEndpoint>) ?? {}
		};
	}
} as const;

export type ContainerHostConfig = API.ContainerHostConfig;
