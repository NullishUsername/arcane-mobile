import type * as API from '@getarcaneapp/types';
import type { NullsRemoved, RequiredFields } from '../base/compat';
import type { ISODateString } from '../base/date';

export type OidcRoleMappingSource = 'manual' | 'env';

export const OidcRoleMappingSource = {
	manual: 'manual',
	env: 'env',
	fromRawValue(raw: string): OidcRoleMappingSource | undefined {
		return raw === 'manual' || raw === 'env' ? raw : undefined;
	}
} as const;

export type OidcRoleMapping = NullsRemoved<API.OidcRoleMapping>;

export const OidcRoleMapping = {
	make(init: {
		id: string;
		claimValue: string;
		roleId: string;
		environmentId?: string;
		source?: OidcRoleMappingSource;
		createdAt: ISODateString;
		updatedAt?: ISODateString;
	}): OidcRoleMapping {
		return {
			id: init.id,
			claimValue: init.claimValue,
			roleId: init.roleId,
			environmentId: init.environmentId,
			source: init.source ?? OidcRoleMappingSource.manual,
			createdAt: init.createdAt,
			updatedAt: init.updatedAt
		};
	},

	sourceKind(value: OidcRoleMapping): OidcRoleMappingSource | undefined {
		return OidcRoleMappingSource.fromRawValue(value.source);
	}
} as const;

export type CreateOidcRoleMapping = RequiredFields<
	API.OidcRoleMappingBody,
	'claimValue' | 'roleId'
>;

export type UpdateOidcRoleMapping = RequiredFields<
	API.OidcRoleMappingBody,
	'claimValue' | 'roleId'
>;
