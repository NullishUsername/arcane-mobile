import type * as API from '@getarcaneapp/types';
import type { ISODateString } from '../base/date';

export type JobScheduleConfig = API.JobScheduleConfig;

export type UpdateJobScheduleConfig = API.JobScheduleConfigBody;

export type JobStatus = API.JobStatus;

export type JobRunStatus =
	| 'queued'
	| 'waiting'
	| 'running'
	| 'retrying'
	| 'succeeded'
	| 'partial'
	| 'skipped'
	| 'failed'
	| 'needs_attention'
	| 'canceled'
	| (string & {});

export interface JobRunSummary {
	id: string;
	status: JobRunStatus;
	updatedAt?: ISODateString;
	finishedAt?: ISODateString;
	activityId?: string;
	outcome?: {
		status?: JobRunStatus;
		message?: string;
		activityId?: string;
		targets?: { id: string; activityId?: string }[];
	};
}

export const JobStatus = {
	make(init: Omit<JobStatus, 'prerequisites'> & { prerequisites?: JobPrerequisite[] }): JobStatus {
		return { ...init, prerequisites: init.prerequisites ?? [] };
	}
} as const;

export type JobPrerequisite = API.JobPrerequisite;

export type JobListResponse = API.JobListResponse;

export type JobRunResponse = API.JobRunResponse;
