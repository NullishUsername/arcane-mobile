export type MissingOnOlderServers<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

type NullableKeys<T> = { [K in keyof T]-?: null extends T[K] ? K : never }[keyof T];

export type NullsRemoved<T> = Omit<T, NullableKeys<T>> & {
	[K in NullableKeys<T>]?: Exclude<T[K], null>;
};

export type WithFields<T, Fields> = Omit<T, keyof Fields> & Fields;

export type RequiredFields<T, K extends keyof T> = WithFields<T, Required<Pick<T, K>>>;
