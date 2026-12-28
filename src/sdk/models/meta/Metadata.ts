import type * as API from '@getarcaneapp/types';

export interface ConfigMetadata {
	key: string;
	label: string;
	type: string;
	keywords?: string[];
	description?: string;
}

export type TemplateMetadata = API.TemplateMeta;
