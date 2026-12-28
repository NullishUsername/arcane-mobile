import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers } from '../base/compat';

export type ContainerHealthLogEntry = API.ContainerHealthLogEntry;

export const ContainerHealthLogEntry = {
	make(init: Partial<ContainerHealthLogEntry> = {}): ContainerHealthLogEntry {
		return { ...init, exitCode: init.exitCode ?? 0 };
	}
} as const;

export type ContainerHealth = API.ContainerHealth;

export const ContainerHealth = {
	make(init: Partial<ContainerHealth> & Pick<ContainerHealth, 'status'>): ContainerHealth {
		return { ...init, failingStreak: init.failingStreak ?? 0 };
	}
} as const;

export type ContainerHealthcheck = API.ContainerHealthcheck;

export type ContainerState = API.ContainerState;

export type ContainerConfig = MissingOnOlderServers<
	API.ContainerConfig,
	'openStdin' | 'stdinOnce' | 'tty'
>;

export type ContainerComposeInfo = API.ContainerComposeInfo;
