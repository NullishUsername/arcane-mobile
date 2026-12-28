import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';

export type FederatedCredential = API.FederatedCredential;

export type CreateFederatedCredential = RequiredFields<
	API.FederatedCredentialBody,
	| 'audiences'
	| 'enabled'
	| 'issuerUrl'
	| 'matchType'
	| 'name'
	| 'roleId'
	| 'subjectClaim'
	| 'subjectMatch'
	| 'tokenTtlSeconds'
>;

export type UpdateFederatedCredential = API.FederatedCredentialBody;
