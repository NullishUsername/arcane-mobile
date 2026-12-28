import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, WithFields } from '../base/compat';
import type { ISODateString } from '../base/date';

export type AgentMTLSCertificate = API.AgentMTLSCertificate;

export const AgentMTLSCertificate = {
	make(args: Partial<AgentMTLSCertificate> = {}): AgentMTLSCertificate {
		return { ...args, expired: args.expired ?? false, expiringSoon: args.expiringSoon ?? false };
	}
} as const;

export type AgentTunnelStats = API.AgentTunnelStats;

export type Environment = WithFields<
	API.Environment,
	{ name?: string; status: API.Environment['status'] | 'standby' }
> & {
	isEdge: boolean;
	lastPollAt?: ISODateString;
	apiKey?: string;
};

export const Environment = {
	make(
		args: Omit<Environment, 'enabled' | 'isEdge'> & { enabled?: boolean; isEdge?: boolean }
	): Environment {
		return { ...args, enabled: args.enabled ?? true, isEdge: args.isEdge ?? false };
	}
} as const;

export interface CreateEnvironment {
	apiUrl: string;
	name?: string;
	enabled?: boolean;
	accessToken?: string;
	bootstrapToken?: string;
	useApiKey?: boolean;
	isEdge?: boolean;
}

export interface UpdateEnvironment {
	apiUrl?: string;
	name?: string;
	enabled?: boolean;
	accessToken?: string;
	bootstrapToken?: string;
	regenerateApiKey?: boolean;
}

export type EnvironmentTestResult = API.EnvironmentTest;

export interface TestConnectionRequest {
	apiUrl?: string;
}

export interface AgentPairRequest {
	rotate?: boolean;
}

export interface AgentPairResponse {
	token: string;
}

export type EnvironmentVersion = MissingOnOlderServers<API.VersionInfo, 'isStableVersion'>;
