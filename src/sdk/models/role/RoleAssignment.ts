import type * as API from '@getarcaneapp/types';
import type { ISODateString } from '../base/date';

export type RoleAssignmentSource = 'manual' | 'oidc' | 'ldap';

export const RoleAssignmentSource = {
	manual: 'manual',
	oidc: 'oidc',
	ldap: 'ldap',
	fromRawValue(raw: string): RoleAssignmentSource | undefined {
		return raw === 'manual' || raw === 'oidc' || raw === 'ldap' ? raw : undefined;
	}
} as const;

export type RoleAssignment = API.RoleAssignment;

export const RoleAssignment = {
	make(init: {
		id: string;
		userId: string;
		roleId: string;
		environmentId?: string;
		source?: RoleAssignmentSource;
		createdAt: ISODateString;
	}): RoleAssignment {
		return {
			id: init.id,
			userId: init.userId,
			roleId: init.roleId,
			environmentId: init.environmentId,
			source: init.source ?? RoleAssignmentSource.manual,
			createdAt: init.createdAt
		};
	},

	sourceKind(value: RoleAssignment): RoleAssignmentSource | undefined {
		return RoleAssignmentSource.fromRawValue(value.source);
	}
} as const;

export type RoleAssignmentSummary = API.RoleAssignmentSummary;

export const RoleAssignmentSummary = {
	make(init: {
		roleId: string;
		environmentId?: string;
		source?: RoleAssignmentSource;
	}): RoleAssignmentSummary {
		return {
			roleId: init.roleId,
			environmentId: init.environmentId,
			source: init.source ?? RoleAssignmentSource.manual
		};
	},

	sourceKind(value: RoleAssignmentSummary): RoleAssignmentSource | undefined {
		return RoleAssignmentSource.fromRawValue(value.source);
	}
} as const;

export type UserAssignmentInput = API.UserRoleAssignmentInput;

export type SetUserAssignments = API.SetUserRoleAssignments;
