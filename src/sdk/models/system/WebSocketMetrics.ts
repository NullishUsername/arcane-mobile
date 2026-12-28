import type * as API from '@getarcaneapp/types';

export type WebSocketKind =
	| 'project_logs'
	| 'container_logs'
	| 'container_stats'
	| 'container_exec'
	| 'system_stats'
	| 'service_logs';

export const WebSocketKind = {
	projectLogs: 'project_logs',
	containerLogs: 'container_logs',
	containerStats: 'container_stats',
	containerExec: 'container_exec',
	systemStats: 'system_stats',
	serviceLogs: 'service_logs'
} as const satisfies Record<string, WebSocketKind>;

export type WebSocketConnectionInfo = API.WebSocketConnectionInfo;

export type WebSocketMetricsSnapshot = API.WebSocketMetricsSnapshot;
