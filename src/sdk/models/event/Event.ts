import type * as API from '@getarcaneapp/types';

export type Event = API.Event;

export type EventSeverityCounts = API.EventSeverityCounts;

export const EventSeverityCounts = {
	make(init: Partial<EventSeverityCounts> = {}): EventSeverityCounts {
		return {
			total: init.total ?? 0,
			info: init.info ?? 0,
			success: init.success ?? 0,
			warning: init.warning ?? 0,
			error: init.error ?? 0
		};
	}
} as const;
