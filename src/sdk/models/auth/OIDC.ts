import type * as API from '@getarcaneapp/types';
import type { ISODateString } from '../base/date';
import { D } from '../base/decoding';
import { User } from '../user/User';

export type OIDCStatusInfo = API.OidcStatusInfo & { envForced?: boolean; envConfigured?: boolean };

export type OIDCAuthURLRequest = API.OidcAuthUrlRequest;

export type OIDCAuthURLResponse = API.OidcAuthUrlResponse;

export type OIDCConfigResponse = API.OidcConfigResponse;

export type OIDCCallbackRequest = API.OidcCallbackRequest;

export interface OIDCCallbackResponse {
	success: boolean;
	token: string;
	refreshToken: string;
	expiresAt: ISODateString;
	user: User;
}

export interface OIDCDeviceAuthRequest {
	redirectUri?: string;
}

export type OIDCDeviceAuthResponse = API.OidcDeviceAuthResponse;

export type OIDCDeviceTokenRequest = API.OidcDeviceTokenRequest;

export interface OIDCDeviceTokenResponse {
	success: boolean;
	token: string;
	refreshToken: string;
	expiresAt: ISODateString;
	user: User;
}

export const OIDCDeviceTokenResponse = {
	decode(this: void, raw: unknown): OIDCDeviceTokenResponse {
		const o = D.object(raw, 'OIDCDeviceTokenResponse');
		return {
			success: D.boolean(o, 'success'),
			token: D.string(o, 'token'),
			refreshToken: D.string(o, 'refreshToken'),
			expiresAt: D.string(o, 'expiresAt'),
			user: D.nested(o, 'user', User.decode)
		};
	}
} as const;

export const OIDCCallbackResponse = {
	decode: OIDCDeviceTokenResponse.decode as (raw: unknown) => OIDCCallbackResponse
} as const;
