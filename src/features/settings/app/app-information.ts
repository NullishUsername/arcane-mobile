export type AppInformationRow = { title: string; value: string };
export type AppInformationSection = { title: string; rows: AppInformationRow[] };

export type NativeVersion = {
	major: number;
	minor: number;
	patch: number;
	prerelease?: string | number | null;
};

export function formatNativeVersion(version: NativeVersion): string {
	const base = `${version.major}.${version.minor}.${version.patch}`;
	return version.prerelease ? `${base}-${version.prerelease}` : base;
}

export function appInformationText(sections: readonly AppInformationSection[]): string {
	return sections
		.map(({ title, rows }) =>
			[title, ...rows.map((row) => `${row.title}: ${row.value}`)].join('\n')
		)
		.join('\n\n');
}
