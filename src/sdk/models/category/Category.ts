import type * as API from '@getarcaneapp/types';

export type SettingCategory = API.Category;

export const SettingCategory = {
	make(
		init: Omit<SettingCategory, 'keywords' | 'settings'> & {
			keywords?: string[];
			settings?: SettingMetadata[];
		}
	): SettingCategory {
		return { ...init, keywords: init.keywords ?? [], settings: init.settings ?? [] };
	}
} as const;

export type SettingMetadata = API.SettingMetadata;
