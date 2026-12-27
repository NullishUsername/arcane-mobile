import { Button, Divider, Group, HStack, Spacer, Text, VStack } from '@expo/ui/swift-ui';
import {
	accessibilityElement,
	accessibilityLabel,
	background,
	frame,
	onAppear,
	padding,
	shapes
} from '@expo/ui/swift-ui/modifiers';

import { colors } from '@/theme/colors';

import { ArcaneLoadingViewSwiftUI } from './arcane-loading-view-swiftui';
import {
	placeholderWidths,
	type PaginatedListFooterProps,
	type ResourceListContainerProps
} from './paginated-list.types';

import { SkeletonRect, SkeletonShimmer } from './skeleton';
import { LoadingCrossfade } from './swiftui-motion';

export { ListUX } from './paginated-list.types';

export function PaginatedListFooter({
	hasMore,
	loadMoreError,
	onRetry,
	onLoadMore
}: PaginatedListFooterProps) {
	if (!hasMore) return null;
	if (loadMoreError !== undefined) {
		return (
			<Button onPress={onRetry} modifiers={[frame({ maxWidth: Infinity })]}>
				<Text>Retry loading more</Text>
			</Button>
		);
	}
	return (
		<Group modifiers={[onAppear(onLoadMore)]}>
			<ArcaneLoadingViewSwiftUI label="Loading more…" variant="inline" fillsWidth />
		</Group>
	);
}

const rowInset = 20;

function ListSkeleton({ label, compact }: Pick<ResourceListContainerProps, 'label' | 'compact'>) {
	const size = compact ? 28 : 36;
	return (
		<SkeletonShimmer>
			<VStack
				alignment="leading"
				spacing={14}
				modifiers={[
					padding({ horizontal: 16, top: 14 }),
					frame({ maxWidth: Infinity, minHeight: 0, maxHeight: Infinity, alignment: 'top' }),
					background(colors.systemGroupedBackground),
					accessibilityElement('ignore'),
					accessibilityLabel(label)
				]}
			>
				<HStack modifiers={[padding({ horizontal: rowInset })]}>
					<SkeletonRect width={72} height={10} />
				</HStack>
				<VStack
					spacing={0}
					modifiers={[
						background(
							colors.secondarySystemGroupedBackground,
							shapes.roundedRectangle({ cornerRadius: 26 })
						)
					]}
				>
					{placeholderWidths.map((width, index) => (
						<VStack key={width} spacing={0} modifiers={[padding({ horizontal: rowInset })]}>
							{index > 0 ? <Divider /> : null}
							<HStack spacing={12} modifiers={[padding({ vertical: compact ? 15 : 20 })]}>
								<SkeletonRect width={size} height={size} cornerRadius={8} />
								<VStack alignment="leading" spacing={7}>
									<SkeletonRect width={width} height={13} />
									{!compact ? (
										<SkeletonRect width={width + 28} height={10} fillOpacity={0.12} />
									) : null}
								</VStack>
								<Spacer />
							</HStack>
						</VStack>
					))}
				</VStack>
			</VStack>
		</SkeletonShimmer>
	);
}

export function ResourceListContainer({
	isLoading,
	label,
	compact,
	children
}: ResourceListContainerProps) {
	return (
		<LoadingCrossfade
			showSkeleton={isLoading}
			skeleton={<ListSkeleton label={label} compact={compact} />}
		>
			{children}
		</LoadingCrossfade>
	);
}
