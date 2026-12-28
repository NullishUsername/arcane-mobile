import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers } from '../base/compat';

export type SwarmRuntimeStatus = MissingOnOlderServers<API.SwarmRuntimeStatus, 'locked'>;

export type SwarmInfo = API.SwarmInfo;
