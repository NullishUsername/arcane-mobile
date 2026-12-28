import type * as API from '@getarcaneapp/types';
import type { MissingOnOlderServers, RequiredFields } from '../base/compat';

export type WebhookTargetMode = 'selected' | 'all' | 'repository';

export type WebhookTargets = Pick<
	API.WebhookBody,
	'targetMode' | 'resourceIds' | 'repositoryId' | 'branch' | 'changedFilesOnly' | 'skipDisabled'
>;

export type Webhook = MissingOnOlderServers<
	API.Webhook,
	'changedFilesOnly' | 'resourceIds' | 'skipDisabled'
>;

export type WebhookCreated = MissingOnOlderServers<
	API.WebhookCreated,
	'changedFilesOnly' | 'resourceIds' | 'skipDisabled'
>;

export type CreateWebhook = RequiredFields<
	API.WebhookBody,
	'name' | 'targetType' | 'actionType' | 'targetId'
>;

export type UpdateWebhook = API.WebhookBody;
