import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';
import { D } from '../base/decoding';

export type TemplateSourceFilter = 'all' | 'local' | 'remote';

export const TemplateSourceFilter = {
	all: 'all',
	local: 'local',
	remote: 'remote',

	queryValue(filter: TemplateSourceFilter): string | undefined {
		switch (filter) {
			case 'all':
				return undefined;
			case 'local':
				return 'false';
			case 'remote':
				return 'true';
		}
	}
} as const;

export type Template = API.Template;

export type RemoteTemplate = API.RemoteTemplate;

export const RemoteTemplate = {
	decode(this: void, raw: unknown): RemoteTemplate {
		const o = D.object(raw, 'RemoteTemplate');
		return {
			id: D.string(o, 'id'),
			name: D.string(o, 'name'),
			description: D.string(o, 'description'),
			version: D.string(o, 'version'),
			author: D.string(o, 'author'),
			compose_url: D.string(o, 'compose_url'),
			env_url: D.string(o, 'env_url'),
			documentation_url: D.string(o, 'documentation_url'),
			icon_url: D.optString(o, 'icon_url'),
			tags: D.array(o, 'tags', D.str)
		};
	},

	encode(this: void, value: RemoteTemplate): Record<string, unknown> {
		return { ...value };
	}
} as const;

export type TemplateRegistry = API.TemplateRegistry;

export type RemoteTemplateRegistry = API.TemplateRemoteRegistry & { schema?: string };

export const RemoteTemplateRegistry = {
	decode(this: void, raw: unknown): RemoteTemplateRegistry {
		const o = D.object(raw, 'RemoteTemplateRegistry');
		return {
			schema: D.optString(o, '$schema'),
			name: D.string(o, 'name'),
			description: D.string(o, 'description'),
			url: D.string(o, 'url'),
			version: D.string(o, 'version'),
			author: D.string(o, 'author'),
			templates: D.array(o, 'templates', RemoteTemplate.decode)
		};
	},

	encode(this: void, value: RemoteTemplateRegistry): Record<string, unknown> {
		return {
			$schema: value.schema,
			name: value.name,
			description: value.description,
			url: value.url,
			version: value.version,
			author: value.author,
			templates: value.templates.map(RemoteTemplate.encode)
		};
	}
} as const;

export type TemplateContent = API.TemplateContent;

export type CreateTemplate = RequiredFields<
	API.TemplateBody,
	'name' | 'description' | 'content' | 'envContent'
>;

export const CreateTemplate = {
	make(args: {
		name: string;
		description?: string;
		content: string;
		envContent?: string;
	}): CreateTemplate {
		return {
			name: args.name,
			description: args.description ?? '',
			content: args.content,
			envContent: args.envContent ?? ''
		};
	}
} as const;

export type UpdateTemplate = RequiredFields<
	API.TemplateBody,
	'name' | 'description' | 'content' | 'envContent'
>;

export const UpdateTemplate = {
	make(args: {
		name: string;
		description?: string;
		content: string;
		envContent?: string;
	}): UpdateTemplate {
		return {
			name: args.name,
			description: args.description ?? '',
			content: args.content,
			envContent: args.envContent ?? ''
		};
	}
} as const;

export type DefaultTemplates = API.DefaultTemplatesResponse;

export type SaveDefaultTemplates = API.SaveDefaultTemplatesRequest;

export const SaveDefaultTemplates = {
	make(args: { composeContent: string; envContent?: string }): SaveDefaultTemplates {
		return { composeContent: args.composeContent, envContent: args.envContent ?? '' };
	}
} as const;

export type CreateTemplateRegistry = RequiredFields<
	API.TemplateRegistryBody,
	'name' | 'url' | 'description' | 'enabled'
>;

export const CreateTemplateRegistry = {
	make(args: {
		name: string;
		url: string;
		description?: string;
		enabled?: boolean;
	}): CreateTemplateRegistry {
		return {
			name: args.name,
			url: args.url,
			description: args.description ?? '',
			enabled: args.enabled ?? true
		};
	}
} as const;

export type UpdateTemplateRegistry = RequiredFields<
	API.TemplateRegistryBody,
	'name' | 'url' | 'description' | 'enabled'
>;

export const UpdateTemplateRegistry = {
	make(args: {
		name: string;
		url: string;
		description?: string;
		enabled?: boolean;
	}): UpdateTemplateRegistry {
		return {
			name: args.name,
			url: args.url,
			description: args.description ?? '',
			enabled: args.enabled ?? true
		};
	}
} as const;
