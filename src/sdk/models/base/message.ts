import type * as API from '@getarcaneapp/types';
import { D } from './decoding';

export type MessageResponse = API.MessageResponse;

export const MessageResponse = {
	decode(this: void, raw: unknown): MessageResponse {
		const o = D.object(raw, 'MessageResponse');
		return {
			message: D.string(o, 'message'),
			activityId: D.optString(o, 'activityId')
		};
	},
	encode(this: void, value: MessageResponse): Record<string, unknown> {
		return { message: value.message, activityId: value.activityId };
	}
} as const;

export interface ErrorResponse {
	error: string;
}

export type ErrorDetail = API.ErrorDetail;

export type ErrorModel = API.ErrorModel;
