import type * as API from '@getarcaneapp/types';
import { D } from '../base/decoding';

export type SwarmServicePort = API.SwarmServicePort;

export const SwarmServicePort = {
	decode(this: void, raw: unknown): SwarmServicePort {
		const o = D.object(raw, 'SwarmServicePort');
		return {
			protocol: D.string(o, 'protocol'),
			targetPort: D.int(o, 'targetPort'),
			publishedPort: D.optInt(o, 'publishedPort'),
			publishMode: D.optString(o, 'publishMode')
		};
	},
	encode(this: void, value: SwarmServicePort): Record<string, unknown> {
		return {
			protocol: value.protocol,
			targetPort: value.targetPort,
			publishedPort: value.publishedPort,
			publishMode: value.publishMode
		};
	}
} as const;

export type SwarmServiceMount = API.SwarmServiceMount;

export type SwarmServiceSummary = API.SwarmServiceSummary;

export const SwarmServiceSummary = {
	make(
		this: void,
		args: Pick<
			SwarmServiceSummary,
			'id' | 'name' | 'image' | 'mode' | 'replicas' | 'runningReplicas' | 'createdAt' | 'updatedAt'
		> &
			Partial<SwarmServiceSummary>
	): SwarmServiceSummary {
		return {
			id: args.id,
			name: args.name,
			image: args.image,
			mode: args.mode,
			replicas: args.replicas,
			runningReplicas: args.runningReplicas,
			ports: args.ports ?? [],
			createdAt: args.createdAt,
			updatedAt: args.updatedAt,
			labels: args.labels ?? {},
			stackName: args.stackName,
			nodes: args.nodes ?? [],
			networks: args.networks ?? [],
			mounts: args.mounts ?? []
		};
	},
	decode(this: void, raw: unknown): SwarmServiceSummary {
		const o = D.object(raw, 'SwarmServiceSummary');
		return {
			id: D.string(o, 'id'),
			name: D.string(o, 'name'),
			image: D.string(o, 'image'),
			mode: D.string(o, 'mode') as SwarmServiceSummary['mode'],
			replicas: D.int(o, 'replicas'),
			runningReplicas: D.int(o, 'runningReplicas'),
			ports: D.array(o, 'ports', SwarmServicePort.decode),
			createdAt: D.string(o, 'createdAt'),
			updatedAt: D.string(o, 'updatedAt'),
			labels: D.optRecord(o, 'labels', D.str) ?? {},
			stackName: D.optString(o, 'stackName'),
			nodes: D.array(o, 'nodes', D.str),
			networks: D.array(o, 'networks', D.str),
			mounts: D.array(o, 'mounts', D.cast<SwarmServiceMount>)
		};
	},
	encode(this: void, value: SwarmServiceSummary): Record<string, unknown> {
		return { ...value, ports: value.ports.map(SwarmServicePort.encode) };
	}
} as const;

export type SwarmServiceNetworkIPAMConfig = API.SwarmServiceNetworkIPAMConfig;

export type SwarmServiceNetworkConfigDetail = API.SwarmServiceNetworkConfigDetail;

export type SwarmServiceNetworkDetail = API.SwarmServiceNetworkDetail;

export const SwarmServiceNetworkDetail = {
	decode(this: void, raw: unknown): SwarmServiceNetworkDetail {
		const o = D.object(raw, 'SwarmServiceNetworkDetail');
		return {
			id: D.string(o, 'id'),
			name: D.string(o, 'name'),
			driver: D.string(o, 'driver'),
			scope: D.string(o, 'scope'),
			internal: D.boolean(o, 'internal'),
			attachable: D.boolean(o, 'attachable'),
			ingress: D.boolean(o, 'ingress'),
			enableIPv4: D.boolean(o, 'enableIPv4'),
			enableIPv6: D.boolean(o, 'enableIPv6'),
			configFrom: D.optString(o, 'configFrom'),
			configOnly: D.boolean(o, 'configOnly'),
			options: D.optRecord(o, 'options', D.str),
			ipamConfigs: D.optArray(o, 'ipamConfigs', D.cast<SwarmServiceNetworkIPAMConfig>),
			configNetwork: D.optNested(o, 'configNetwork', D.cast<SwarmServiceNetworkConfigDetail>)
		};
	},
	encode(this: void, value: SwarmServiceNetworkDetail): Record<string, unknown> {
		return { ...value };
	}
} as const;

export type SwarmServiceInspect = API.SwarmServiceInspect;

export const SwarmServiceInspect = {
	decode(this: void, raw: unknown): SwarmServiceInspect {
		const o = D.object(raw, 'SwarmServiceInspect');
		return {
			id: D.string(o, 'id'),
			version: o['version'] as SwarmServiceInspect['version'],
			createdAt: D.string(o, 'createdAt'),
			updatedAt: D.string(o, 'updatedAt'),
			spec: o['spec'] as SwarmServiceInspect['spec'],
			endpoint: o['endpoint'] as SwarmServiceInspect['endpoint'],
			updateStatus: D.optNested(o, 'updateStatus', D.cast<API.UpdateStatus>),
			nodes: D.optArray(o, 'nodes', D.str),
			networkDetails: D.optRecord(o, 'networkDetails', SwarmServiceNetworkDetail.decode),
			mounts: D.optArray(o, 'mounts', D.cast<SwarmServiceMount>)
		};
	},
	encode(this: void, value: SwarmServiceInspect): Record<string, unknown> {
		const details = value.networkDetails;
		return {
			...value,
			networkDetails:
				details === undefined
					? undefined
					: Object.fromEntries(
							Object.entries(details).map(([key, detail]) => [
								key,
								SwarmServiceNetworkDetail.encode(detail)
							])
						)
		};
	}
} as const;

export type SwarmServiceCreateOptions = API.SwarmServiceCreateOptions;

export type SwarmServiceUpdateOptions = API.SwarmServiceUpdateOptions;

export type SwarmServiceCreateRequest = API.SwarmServiceCreateRequest;

export type SwarmServiceUpdateRequest = API.SwarmServiceUpdateRequest;

export type SwarmServiceCreateResponse = API.SwarmServiceCreateResponse;

export type SwarmServiceUpdateResponse = API.SwarmServiceUpdateResponse;

export type SwarmServiceScaleRequest = API.SwarmServiceScaleRequest;
