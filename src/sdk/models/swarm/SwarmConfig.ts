import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';

export type SwarmConfigSummary = API.SwarmConfig;

export type SwarmConfigCreateRequest = RequiredFields<API.SwarmConfigBody, 'spec'>;

export type SwarmConfigUpdateRequest = API.SwarmConfigUpdateRequest;
