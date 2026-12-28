import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, WithFields } from '../base/compat';

export type DeploymentSnippetFile = API.DeploymentSnippetFile;

export type DeploymentSnippetMTLS = MissingOnOlderServers<
	API.DeploymentSnippetMTLS,
	'installCommand'
>;

export const DeploymentSnippetMTLS = {
	make(
		args: Omit<DeploymentSnippetMTLS, 'files'> & { files?: DeploymentSnippetFile[] }
	): DeploymentSnippetMTLS {
		return { ...args, files: args.files ?? [] };
	}
} as const;

export type DeploymentSnippet = WithFields<
	MissingOnOlderServers<API.DeploymentSnippet, 'enrollmentToken' | 'installCommand'>,
	{ mtls?: DeploymentSnippetMTLS }
>;
