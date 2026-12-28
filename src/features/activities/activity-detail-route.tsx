import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { Activity } from '@/sdk/models/activity/Activity';

import { ActivityDetailScreen } from './activity-detail-screen';
import { activityRoutePayloads } from './activity-routes';

export function ActivityDetailRoute() {
	const {
		id = '',
		envID = '0',
		token
	} = useLocalSearchParams<{ id?: string; envID?: string; token?: string }>();
	useEffect(() => () => activityRoutePayloads.delete(token), [token]);
	const [payload] = useState(
		() =>
			activityRoutePayloads.get(token) ?? {
				activity: Activity.placeholder(id, envID),
				sharedStore: undefined
			}
	);
	return <ActivityDetailScreen activity={payload.activity} sharedStore={payload.sharedStore} />;
}
