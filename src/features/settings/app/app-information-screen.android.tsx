import { Stack } from 'expo-router';
import { ScrollView } from 'react-native';

import { colors } from '@/theme/colors';

import { M3Section, TextButtonRow, ValueRow } from '../shared/android-material';
import { useAppInformation } from './use-app-information';

export function AppInformationScreen() {
	const { sections, copyAll } = useAppInformation();
	return (
		<>
			<Stack.Screen options={{ title: 'App Information' }} />
			<ScrollView
				contentInsetAdjustmentBehavior="automatic"
				style={{ backgroundColor: colors.systemGroupedBackground }}
				contentContainerStyle={{ paddingBottom: 24 }}
			>
				{sections.map((section) => (
					<M3Section key={section.title} title={section.title}>
						{section.rows.map((row) => (
							<ValueRow key={row.title} title={row.title} value={row.value} />
						))}
					</M3Section>
				))}
				<M3Section>
					<TextButtonRow title="Copy All" onPress={copyAll} />
				</M3Section>
			</ScrollView>
		</>
	);
}
