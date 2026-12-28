import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';

export type ContainerRestartPolicyCreate = API.ContainerRestartPolicyCreate;

export type PortBindingCreate = API.ContainerPortBindingCreate;

export type HostConfigCreate = API.ContainerHostConfigCreate;

export interface EndpointSettingsCreate {
	aliases?: string[];
	ipv4Address?: string;
	ipv6Address?: string;
}

export type NetworkingConfigCreate = API.ContainerNetworkingConfigCreate;

export type ContainerCreate = RequiredFields<API.Container, 'name' | 'image'>;
