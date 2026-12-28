import type * as API from '@getarcaneapp/types';
import { D } from '../base/decoding';

export type PortMapping = API.PortMapping;

export const PortMapping = {
	make(
		this: void,
		init: Omit<PortMapping, 'isPublished'> & { isPublished?: boolean }
	): PortMapping {
		return { ...init, isPublished: init.isPublished ?? false };
	},
	decode(this: void, raw: unknown): PortMapping {
		const o = D.object(raw, 'PortMapping');
		return {
			id: D.string(o, 'id'),
			containerId: D.string(o, 'containerId'),
			containerName: D.string(o, 'containerName'),
			hostIp: D.optString(o, 'hostIp'),
			hostPort: D.optInt(o, 'hostPort'),
			containerPort: D.int(o, 'containerPort'),
			protocol: D.string(o, 'protocol'),
			isPublished: D.boolean(o, 'isPublished')
		};
	},
	encode(this: void, value: PortMapping): Record<string, unknown> {
		return { ...value };
	}
} as const;
