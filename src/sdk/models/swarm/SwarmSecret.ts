import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';

export type SwarmSecretSummary = API.SwarmSecret;

export type SwarmSecretCreateRequest = RequiredFields<API.SwarmSecretBody, 'spec'>;

export type SwarmSecretUpdateRequest = API.SwarmSecretUpdateRequest;
