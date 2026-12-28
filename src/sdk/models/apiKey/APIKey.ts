import type * as API from '@getarcaneapp/types';
import type { NullsRemoved, RequiredFields } from '../base/compat';

export type APIKey = NullsRemoved<API.ApiKey>;

export const APIKey = {
	make(init: Omit<APIKey, 'isStatic'> & { isStatic?: boolean }): APIKey {
		return { ...init, isStatic: init.isStatic ?? false };
	}
} as const;

export type APIKeyCreated = NullsRemoved<API.ApiKeyCreatedDto>;

export const APIKeyCreated = {
	make(init: Omit<APIKeyCreated, 'isStatic'> & { isStatic?: boolean }): APIKeyCreated {
		return { ...init, isStatic: init.isStatic ?? false };
	}
} as const;

export type CreateAPIKey = RequiredFields<API.ApiKeyBody, 'name'>;

export type UpdateAPIKey = API.ApiKeyBody;
