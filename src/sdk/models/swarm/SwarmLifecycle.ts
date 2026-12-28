import type * as API from '@getarcaneapp/types';
import type { RequiredFields, WithFields } from '../base/compat';
import { D } from '../base/decoding';
import { SwarmNodeAgentCandidate, SwarmNodeAgentState } from './SwarmNode';

export type SwarmNodeAgentReconcileResult = RequiredFields<
	API.NodeAgentReconcileResult,
	'candidates'
>;

export const SwarmNodeAgentReconcileResult = {
	id(this: void, value: SwarmNodeAgentReconcileResult): string {
		return value.nodeId;
	},
	make(
		this: void,
		args: Pick<SwarmNodeAgentReconcileResult, 'nodeId' | 'state'> &
			Partial<SwarmNodeAgentReconcileResult>
	): SwarmNodeAgentReconcileResult {
		return {
			nodeId: args.nodeId,
			state: args.state,
			environmentId: args.environmentId,
			candidates: args.candidates ?? []
		};
	},
	decode(this: void, raw: unknown): SwarmNodeAgentReconcileResult {
		const o = D.object(raw, 'SwarmNodeAgentReconcileResult');
		return {
			nodeId: D.string(o, 'nodeId'),
			state: (D.optNested(o, 'state', SwarmNodeAgentState.decode) ??
				'none') as SwarmNodeAgentReconcileResult['state'],
			environmentId: D.optString(o, 'environmentId'),
			candidates: D.optArray(o, 'candidates', SwarmNodeAgentCandidate.decode) ?? []
		};
	},
	encode(this: void, value: SwarmNodeAgentReconcileResult): Record<string, unknown> {
		return {
			nodeId: value.nodeId,
			state: value.state,
			environmentId: value.environmentId,
			candidates: value.candidates.map(SwarmNodeAgentCandidate.encode)
		};
	}
} as const;

export type SwarmNodeAgentReconcileResponse = WithFields<
	API.NodeAgentReconcileResponse,
	{ results: SwarmNodeAgentReconcileResult[] }
>;

export const SwarmNodeAgentReconcileResponse = {
	make(
		this: void,
		args: Partial<SwarmNodeAgentReconcileResponse> = {}
	): SwarmNodeAgentReconcileResponse {
		return { results: args.results ?? [] };
	},
	decode(this: void, raw: unknown): SwarmNodeAgentReconcileResponse {
		const o = D.object(raw, 'SwarmNodeAgentReconcileResponse');
		return { results: D.optArray(o, 'results', SwarmNodeAgentReconcileResult.decode) ?? [] };
	},
	encode(this: void, value: SwarmNodeAgentReconcileResponse): Record<string, unknown> {
		return { results: value.results.map(SwarmNodeAgentReconcileResult.encode) };
	}
} as const;

export type SwarmNodeAgentBindingRequest = RequiredFields<
	API.NodeAgentBindingRequest,
	'rebind' | 'replaceDeployment'
>;

export const SwarmNodeAgentBindingRequest = {
	make(
		args: Pick<SwarmNodeAgentBindingRequest, 'environmentId'> &
			Partial<SwarmNodeAgentBindingRequest>
	): SwarmNodeAgentBindingRequest {
		return {
			environmentId: args.environmentId,
			rebind: args.rebind ?? false,
			replaceDeployment: args.replaceDeployment ?? false
		};
	},
	decode(raw: unknown): SwarmNodeAgentBindingRequest {
		const o = D.object(raw, 'SwarmNodeAgentBindingRequest');
		return {
			environmentId: D.string(o, 'environmentId'),
			rebind: D.boolean(o, 'rebind'),
			replaceDeployment: D.boolean(o, 'replaceDeployment')
		};
	},
	encode(value: SwarmNodeAgentBindingRequest): Record<string, unknown> {
		return {
			environmentId: value.environmentId,
			rebind: value.rebind,
			replaceDeployment: value.replaceDeployment
		};
	}
} as const;

export type SwarmJoinCandidate = API.SwarmJoinCandidate;

export const SwarmJoinCandidate = {
	id(this: void, value: SwarmJoinCandidate): string {
		return value.environmentId;
	},
	decode(this: void, raw: unknown): SwarmJoinCandidate {
		const o = D.object(raw, 'SwarmJoinCandidate');
		return {
			environmentId: D.string(o, 'environmentId'),
			environmentName: D.string(o, 'environmentName'),
			environmentType: D.string(o, 'environmentType'),
			status: D.string(o, 'status')
		};
	},
	encode(this: void, value: SwarmJoinCandidate): Record<string, unknown> {
		return {
			environmentId: value.environmentId,
			environmentName: value.environmentName,
			environmentType: value.environmentType,
			status: value.status
		};
	}
} as const;

export type SwarmJoinEnvironmentRole = 'worker' | 'manager' | (string & {});

export const SwarmJoinEnvironmentRole = {
	worker: 'worker',
	manager: 'manager',
	knownCases: ['worker', 'manager'] as const,
	isKnown(this: void, value: SwarmJoinEnvironmentRole): boolean {
		return (SwarmJoinEnvironmentRole.knownCases as readonly string[]).includes(value);
	},
	unknown(this: void, raw: string): SwarmJoinEnvironmentRole {
		return raw;
	},
	rawValue(this: void, value: SwarmJoinEnvironmentRole): string {
		return value;
	},
	decode(this: void, raw: unknown): SwarmJoinEnvironmentRole {
		return D.str(raw);
	},
	encode(this: void, value: SwarmJoinEnvironmentRole): string {
		return value;
	}
} as const;

export type SwarmJoinEnvironmentTarget = API.SwarmJoinEnvironmentTarget;

export const SwarmJoinEnvironmentTarget = {
	decode(this: void, raw: unknown): SwarmJoinEnvironmentTarget {
		const o = D.object(raw, 'SwarmJoinEnvironmentTarget');
		return {
			environmentId: D.string(o, 'environmentId'),
			role: D.nested(o, 'role', SwarmJoinEnvironmentRole.decode),
			availability: D.optString(o, 'availability'),
			listenAddr: D.optString(o, 'listenAddr'),
			advertiseAddr: D.optString(o, 'advertiseAddr'),
			dataPathAddr: D.optString(o, 'dataPathAddr')
		};
	},
	encode(this: void, value: SwarmJoinEnvironmentTarget): Record<string, unknown> {
		return {
			environmentId: value.environmentId,
			role: value.role,
			availability: value.availability,
			listenAddr: value.listenAddr,
			advertiseAddr: value.advertiseAddr,
			dataPathAddr: value.dataPathAddr
		};
	}
} as const;

export type SwarmJoinEnvironmentsRequest = API.SwarmJoinEnvironmentsRequest;

export const SwarmJoinEnvironmentsRequest = {
	make(
		args: Pick<SwarmJoinEnvironmentsRequest, 'targets'> & Partial<SwarmJoinEnvironmentsRequest>
	): SwarmJoinEnvironmentsRequest {
		return { remoteAddrs: args.remoteAddrs ?? [], targets: args.targets };
	},
	decode(raw: unknown): SwarmJoinEnvironmentsRequest {
		const o = D.object(raw, 'SwarmJoinEnvironmentsRequest');
		return {
			remoteAddrs: D.array(o, 'remoteAddrs', D.str),
			targets: D.array(o, 'targets', SwarmJoinEnvironmentTarget.decode)
		};
	},
	encode(value: SwarmJoinEnvironmentsRequest): Record<string, unknown> {
		return {
			remoteAddrs: value.remoteAddrs,
			targets: value.targets.map(SwarmJoinEnvironmentTarget.encode)
		};
	}
} as const;

export type SwarmJoinEnvironmentResultState =
	| 'joined'
	| 'already_member'
	| 'joined_unverified'
	| 'failed'
	| (string & {});

export const SwarmJoinEnvironmentResultState = {
	joined: 'joined',
	alreadyMember: 'already_member',
	joinedUnverified: 'joined_unverified',
	failed: 'failed',
	knownCases: ['joined', 'already_member', 'joined_unverified', 'failed'] as const,
	isKnown(this: void, value: SwarmJoinEnvironmentResultState): boolean {
		return (SwarmJoinEnvironmentResultState.knownCases as readonly string[]).includes(value);
	},
	unknown(this: void, raw: string): SwarmJoinEnvironmentResultState {
		return raw;
	},
	rawValue(this: void, value: SwarmJoinEnvironmentResultState): string {
		return value;
	},
	decode(this: void, raw: unknown): SwarmJoinEnvironmentResultState {
		return D.str(raw);
	},
	encode(this: void, value: SwarmJoinEnvironmentResultState): string {
		return value;
	}
} as const;

export type SwarmJoinEnvironmentResult = API.SwarmJoinEnvironmentResult;

export const SwarmJoinEnvironmentResult = {
	id(this: void, value: SwarmJoinEnvironmentResult): string {
		return value.environmentId;
	},
	decode(this: void, raw: unknown): SwarmJoinEnvironmentResult {
		const o = D.object(raw, 'SwarmJoinEnvironmentResult');
		return {
			environmentId: D.string(o, 'environmentId'),
			state: D.nested(
				o,
				'state',
				SwarmJoinEnvironmentResultState.decode
			) as SwarmJoinEnvironmentResult['state'],
			nodeId: D.optString(o, 'nodeId'),
			error: D.optString(o, 'error')
		};
	},
	encode(this: void, value: SwarmJoinEnvironmentResult): Record<string, unknown> {
		return {
			environmentId: value.environmentId,
			state: value.state,
			nodeId: value.nodeId,
			error: value.error
		};
	}
} as const;

export type SwarmJoinEnvironmentsResponse = API.SwarmJoinEnvironmentsResponse;

export const SwarmJoinEnvironmentsResponse = {
	make(
		this: void,
		args: Partial<SwarmJoinEnvironmentsResponse> = {}
	): SwarmJoinEnvironmentsResponse {
		return { results: args.results ?? [] };
	},
	decode(this: void, raw: unknown): SwarmJoinEnvironmentsResponse {
		const o = D.object(raw, 'SwarmJoinEnvironmentsResponse');
		return { results: D.optArray(o, 'results', SwarmJoinEnvironmentResult.decode) ?? [] };
	},
	encode(this: void, value: SwarmJoinEnvironmentsResponse): Record<string, unknown> {
		return { results: value.results.map(SwarmJoinEnvironmentResult.encode) };
	}
} as const;
