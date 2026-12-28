import type * as API from '@getarcaneapp/types';

export type ProjectTag = API.ProjectTag;

export const ProjectTag = {
	make(
		args: Pick<ProjectTag, 'name' | 'color'> & Partial<Pick<ProjectTag, 'sources'>>
	): ProjectTag {
		return {
			name: args.name,
			color: args.color,
			sources: args.sources ?? []
		};
	}
} as const;
