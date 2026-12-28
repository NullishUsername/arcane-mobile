import * as Application from 'expo-application';
import * as Clipboard from 'expo-clipboard';
import * as Device from 'expo-device';
import { version as expoRouterVersion } from 'expo-router/package.json';
import { version as expoVersion } from 'expo/package.json';
import { useEffect, useMemo, useState, version as reactVersion } from 'react';
import { Platform } from 'react-native';

import { version as expoUIVersion } from '@expo/ui/package.json';
import { useClientManager } from '@/stores/client-manager';
import { showToast, Toasts } from '@/ui/toast';

import {
	appInformationText,
	formatNativeVersion,
	type AppInformationSection
} from './app-information';

const unknown = '—';

const appSection: AppInformationSection = {
	title: 'App',
	rows: [
		{ title: 'Version', value: Application.nativeApplicationVersion ?? unknown },
		{ title: 'Build', value: Application.nativeBuildVersion ?? unknown },
		{
			title: Platform.OS === 'ios' ? 'Bundle ID' : 'Package',
			value: Application.applicationId ?? unknown
		}
	]
};

const frameworksSection: AppInformationSection = {
	title: 'Frameworks',
	rows: [
		{ title: 'Expo', value: expoVersion },
		{
			title: 'React Native',
			value: formatNativeVersion(Platform.constants.reactNativeVersion)
		},
		{ title: 'React', value: reactVersion },
		{ title: 'Expo Router', value: expoRouterVersion },
		{ title: 'Expo UI', value: expoUIVersion }
	]
};

const deviceSection: AppInformationSection = {
	title: 'Device',
	rows: [
		{ title: 'Model', value: Device.modelName ?? unknown },
		{ title: 'System', value: `${Device.osName ?? Platform.OS} ${Device.osVersion ?? ''}`.trim() }
	]
};

export function useAppInformation() {
	const client = useClientManager((s) => s.client);
	const [loaded, setLoaded] = useState<{ client: typeof client; version: string }>();

	useEffect(() => {
		if (!client) return;
		let cancelled = false;
		client.version
			.appVersion()
			.then((info) => {
				if (!cancelled) setLoaded({ client, version: info.displayVersion || info.currentVersion });
			})
			.catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [client]);

	const serverVersion = loaded?.client === client ? loaded?.version : undefined;
	const sections = useMemo(
		() => [
			appSection,
			...(client
				? [{ title: 'Server', rows: [{ title: 'Arcane', value: serverVersion || unknown }] }]
				: []),
			frameworksSection,
			deviceSection
		],
		[client, serverVersion]
	);

	return {
		sections,
		copyAll: () => {
			void Clipboard.setStringAsync(appInformationText(sections));
			showToast(Toasts.copied('App information copied'));
		}
	};
}
