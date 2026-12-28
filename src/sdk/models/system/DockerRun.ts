import type * as API from '@getarcaneapp/types';

export interface DockerRunCommand {
	image: string;
	name?: string;
	ports?: string[];
	volumes?: string[];
	environment?: string[];
	networks?: string[];
	restart?: string;
	workdir?: string;
	user?: string;
	entrypoint?: string;
	command?: string;
	detached?: boolean;
	interactive?: boolean;
	tty?: boolean;
	remove?: boolean;
	privileged?: boolean;
	labels?: string[];
	healthCheck?: string;
	memoryLimit?: string;
	cpuLimit?: string;
}

export type ConvertDockerRunRequest = API.ConvertDockerRunRequest;

export type ConvertDockerRunResponse = API.ConvertDockerRunResponse;
