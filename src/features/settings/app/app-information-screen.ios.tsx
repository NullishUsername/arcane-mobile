import { Button, LabeledContent, List, Section, Text } from '@expo/ui/swift-ui';
import { listStyle, monospacedDigit, textSelection } from '@expo/ui/swift-ui/modifiers';
import { Stack } from 'expo-router';

import { Host } from '@/ui/host';

import { useAppInformation } from './use-app-information';

export function AppInformationScreen() {
	const { sections, copyAll } = useAppInformation();
	return (
		<>
			<Stack.Screen options={{ title: 'App Information', headerLargeTitleEnabled: false }} />
			<Host style={{ flex: 1 }}>
				<List modifiers={[listStyle('insetGrouped')]}>
					{sections.map((section) => (
						<Section key={section.title} title={section.title}>
							{section.rows.map((row) => (
								<LabeledContent key={row.title} label={row.title}>
									<Text modifiers={[monospacedDigit(), textSelection(true)]}>{row.value}</Text>
								</LabeledContent>
							))}
						</Section>
					))}
					<Section>
						<Button label="Copy All" systemImage="doc.on.doc" onPress={copyAll} />
					</Section>
				</List>
			</Host>
		</>
	);
}
