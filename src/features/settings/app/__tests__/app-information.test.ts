import { describe, expect, it } from 'vite-plus/test';

import { appInformationText, formatNativeVersion } from '../app-information';

describe('app information', () => {
	it('formats the React Native version', () => {
		expect(formatNativeVersion({ major: 0, minor: 89, patch: 1, prerelease: null })).toBe('0.89.1');
		expect(formatNativeVersion({ major: 0, minor: 90, patch: 0, prerelease: 'rc.2' })).toBe(
			'0.90.0-rc.2'
		);
	});

	it('copies every section as plain text', () => {
		expect(
			appInformationText([
				{
					title: 'App',
					rows: [
						{ title: 'Version', value: '0.16.1' },
						{ title: 'Build', value: '42' }
					]
				},
				{ title: 'Frameworks', rows: [{ title: 'Expo', value: '59.0.7' }] }
			])
		).toBe('App\nVersion: 0.16.1\nBuild: 42\n\nFrameworks\nExpo: 59.0.7');
	});
});
