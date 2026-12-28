import type * as API from '@getarcaneapp/types';
import type { RequiredFields } from '../base/compat';

export type CreateS3Destination = RequiredFields<
	API.RemoteDestinationBody,
	'name' | 'bucket' | 'region' | 'accessKeyId' | 'secretAccessKey' | 'useSsl' | 'forcePathStyle'
>;
