import type * as API from '@getarcaneapp/types';
import { D, object } from '../base/decoding';

export type KubeGenerateType = 'pod' | 'deployment' | 'daemonset' | 'job';

export type KubePlayRequest = API.KubePlayRequest;

export type KubeDownRequest = API.KubeDownRequest;

export type KubeGenerateRequest = API.KubeGenerateRequest;

export type KubeGenerateResponse = API.KubeGenerateResponse;

export const KubeGenerateResponse = {
	decode(this: void, raw: unknown): KubeGenerateResponse {
		const o = object(raw, 'KubeGenerateResponse');
		return { yaml: D.optString(o, 'yaml') ?? '' };
	}
} as const;

export type KubePlayPod = API.KubePlayPod;

const strings = (o: Record<string, unknown>, key: string) => D.optArray(o, key, D.str) ?? [];

export const KubePlayPod = {
	decode(this: void, raw: unknown): KubePlayPod {
		const o = object(raw, 'KubePlayPod');
		return {
			id: D.optString(o, 'id') ?? '',
			containers: strings(o, 'containers'),
			initContainers: strings(o, 'initContainers'),
			logs: strings(o, 'logs'),
			containerErrors: strings(o, 'containerErrors')
		};
	}
} as const;

export type KubePlayReport = API.KubePlayReport;

export const KubePlayReport = {
	decode(this: void, raw: unknown): KubePlayReport {
		const o = object(raw, 'KubePlayReport');
		return {
			pods: D.optArray(o, 'pods', KubePlayPod.decode) ?? [],
			volumes:
				D.optArray(o, 'volumes', (volume) => ({
					name: D.optString(object(volume, 'volume'), 'name') ?? ''
				})) ?? [],
			serviceContainerId: D.optString(o, 'serviceContainerId') || undefined,
			exitCode: D.optStringOrNumber(o, 'exitCode')
		};
	},
	hasErrors(this: void, report: KubePlayReport): boolean {
		return report.pods.some((pod) => pod.containerErrors.length > 0);
	},
	lines(this: void, report: KubePlayReport): string[] {
		return [
			...report.pods.flatMap((pod) => [
				`Pod ${pod.id.slice(0, 12)}: ${pod.containers.length} ${pod.containers.length === 1 ? 'container' : 'containers'}`,
				...pod.containerErrors
			]),
			...report.volumes.filter(({ name }) => name !== '').map(({ name }) => `Volume ${name}`)
		];
	}
} as const;

export type KubeDownReport = API.KubeDownReport;

export const KubeDownReport = {
	decode(this: void, raw: unknown): KubeDownReport {
		const o = object(raw, 'KubeDownReport');
		const pods = (key: string) =>
			D.optArray(o, key, (pod) => ({ id: D.optString(object(pod, key), 'id') ?? '' })) ?? [];
		return { stopReport: pods('stopReport'), rmReport: pods('rmReport') };
	}
} as const;
