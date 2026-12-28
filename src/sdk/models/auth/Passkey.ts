import type * as API from '@getarcaneapp/types';
import type { JSONValue } from '../../types/json';
import type { ISODateString } from '../base/date';

export type PasskeyCredential = Record<string, JSONValue>;

export interface PasskeyChallenge {
	ceremonyId: string;
	transactionId?: string;
	options: Record<string, JSONValue>;
	expiresAt: ISODateString;
}

export type PasskeySummary = API.PasskeySummary;

export type PasskeyCapabilities = API.PasskeyCapabilities;

export type MFAStatus = API.MFAStatus;

export type RecoveryCodesResponse = API.RecoveryCodesResponse;

export type StepUpGrant = API.StepUpGrant;

export interface PasskeyFinishRequest {
	ceremonyId: string;
	credential: PasskeyCredential;
	name?: string;
}

export type MobilePasskeyExchangeRequest = API.MobilePasskeyExchangeBody;

export type MFAStartRequest = API.MfaBeginBody;

export interface MFAFinishRequest {
	transactionId: string;
	credential: PasskeyCredential;
}

export type RecoveryCodeRequest = API.RecoveryBody;

export type RenamePasskeyRequest = API.RenamePasskeyBody;

export type PasswordStepUpRequest = API.PasswordReauthBody;
