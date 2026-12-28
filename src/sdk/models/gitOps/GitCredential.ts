import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';

export type GitCredentialAuthType = 'http' | 'ssh';

export type GitCredential = API.GitCredential;

export type CreateGitCredential = RequiredFields<
	API.GitCredentialInput,
	'authType' | 'host' | 'name'
>;

export type UpdateGitCredential = API.GitCredentialInput;
