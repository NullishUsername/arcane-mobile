import type * as API from '@getarcaneapp/types';

export type ImageAttestationSubject = API.ImageAttestationSubject;

export type ImageAttestation = API.ImageAttestation;

export const ImageAttestation = {
	id(value: ImageAttestation): string {
		return value.digest + value.predicateType + (value.platform ?? '');
	}
} as const;

export type ImageAttestationList = API.ImageAttestationList;
