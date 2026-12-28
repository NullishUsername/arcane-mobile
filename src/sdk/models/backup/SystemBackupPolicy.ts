import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers } from '../base/compat';

export type SystemBackupPolicy = MissingOnOlderServers<
	API.SystemBackupPolicy,
	'environmentIds' | 'selectionMode'
>;
