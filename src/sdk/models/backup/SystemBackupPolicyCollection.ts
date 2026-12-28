import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers } from '../base/compat';

export type SystemBackupPolicyCollection = MissingOnOlderServers<
	API.SystemBackupPolicyCollection,
	'localDockerEnabled'
>;
