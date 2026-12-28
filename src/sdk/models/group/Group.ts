import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';
import { D } from '../base/decoding';
import type { PermissionsManifest } from '../role/PermissionsManifest';

export type GroupMemberSource = 'manual' | 'oidc' | 'ldap' | (string & {});

export const GroupMemberSource = {
	manual: 'manual',
	oidc: 'oidc',
	ldap: 'ldap',

	isManual(this: void, value: string): boolean {
		return value === GroupMemberSource.manual;
	},

	label(this: void, value: string): string {
		switch (value) {
			case 'oidc':
				return 'SSO';
			case 'ldap':
				return 'LDAP';
			case 'manual':
				return 'Manual';
			default:
				return value;
		}
	}
} as const;

export type Group = API.Group;

export const Group = {
	decode(this: void, raw: unknown): Group {
		const o = D.object(raw, 'Group');
		return {
			id: D.string(o, 'id'),
			name: D.optString(o, 'name') ?? '',
			description: D.optString(o, 'description'),
			memberCount: D.optInt(o, 'memberCount') ?? 0,
			roleAssignmentCount: D.optInt(o, 'roleAssignmentCount') ?? 0,
			createdAt: D.optString(o, 'createdAt') ?? '',
			updatedAt: D.optString(o, 'updatedAt')
		};
	},

	accessSurfaceID: 'settings.category.groups',

	isSupported(this: void, manifest: PermissionsManifest | undefined): boolean {
		if (!manifest) return false;
		return (
			manifest.accessSurfaces.some((surface) => surface.id === Group.accessSurfaceID) ||
			manifest.resources.some((resource) => resource.key === 'groups')
		);
	}
} as const;

export type GroupMember = API.GroupMember;

export type GroupRoleAssignment = API.GroupRoleAssignment;

export type GroupIdpMapping = API.GroupIdpMapping;

export type CreateGroup = RequiredFields<API.GroupBody, 'name'>;

export type UpdateGroup = API.GroupBody;

export type CreateGroupIdpMapping = RequiredFields<
	API.GroupIdpMappingBody,
	'claimValue' | 'groupId'
>;
