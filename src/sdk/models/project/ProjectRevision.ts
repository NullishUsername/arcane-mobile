import type * as API from '@getarcaneapp/types';
import type { NullsRemoved } from '../base/compat';
import { D } from '../base/decoding';

export type ProjectRevision = API.ProjectRevision;

export const ProjectRevision = {
	decode(this: void, raw: unknown): ProjectRevision {
		const o = D.object(raw, 'ProjectRevision');
		return {
			id: D.string(o, 'id'),
			createdAt: D.string(o, 'createdAt'),
			createdBy: D.string(o, 'createdBy'),
			source: D.string(o, 'source') as ProjectRevision['source']
		};
	}
};

export interface ComposeSnapshot {
	composeFileName: string;
	composeContent: string;
	overrideFileName?: string;
	overrideContent?: string;
	multiFile?: boolean;
}

export type ProjectRevisionDetail = NullsRemoved<API.ProjectRevisionDetail>;

export const ProjectRevisionDetail = {
	decode(this: void, raw: unknown): ProjectRevisionDetail {
		const o = D.object(raw, 'ProjectRevisionDetail');
		return {
			...ProjectRevision.decode(o),
			composeFileName: D.string(o, 'composeFileName'),
			composeContent: D.string(o, 'composeContent'),
			overrideFileName: D.optString(o, 'overrideFileName'),
			overrideContent: D.optString(o, 'overrideContent'),
			multiFile: D.optBoolean(o, 'multiFile'),
			restoreSupported: D.boolean(o, 'restoreSupported')
		};
	}
};
