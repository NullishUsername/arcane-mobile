import type * as API from '@getarcaneapp/types';

export type EnvVariable = API.EnvVariable;

export interface EnvVariables {
	variables: EnvVariable[];
}

export const EnvVariables = {
	make(args: { variables?: EnvVariable[] } = {}): EnvVariables {
		return { variables: args.variables ?? [] };
	}
} as const;
