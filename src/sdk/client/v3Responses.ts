import { matchPath, pathTemplate, type PathTemplate } from './pathTemplate';
import { trimSlashes } from './slashes';

export type ResponseNormalizer = (raw: unknown) => unknown;

type JSONObject = Record<string, unknown>;

function isObject(value: unknown): value is JSONObject {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const V2_ENVIRONMENT_FIELDS: readonly (readonly [string, string])[] = [
	['edgeTransport', 'agentTransport'],
	['lastEdgeTransport', 'lastAgentTransport'],
	['edgeSecurityMode', 'agentSecurityMode'],
	['edgeSessionId', 'agentSessionId'],
	['edgeAgentInstance', 'agentInstance'],
	['edgeCapabilities', 'agentCapabilities'],
	['edgeRoundTripMs', 'agentRoundTripMs'],
	['edgeOpenStreams', 'agentOpenStreams'],
	['edgeMTLSCertificate', 'agentMTLSCertificate']
];

export function normalizeEnvironment(raw: unknown): unknown {
	if (!isObject(raw) || typeof raw.id !== 'string') return raw;
	const environment: JSONObject = { ...raw };
	if (typeof raw.isEdge !== 'boolean') {
		environment.isEdge = raw.id !== '0';
		return environment;
	}
	for (const [from, to] of V2_ENVIRONMENT_FIELDS) {
		if (environment[from] === undefined) continue;
		if (environment[to] === undefined) environment[to] = environment[from];
		delete environment[from];
	}
	return environment;
}

export function normalizeV3Settings(raw: unknown): unknown {
	if (Array.isArray(raw)) return raw;
	if (!isObject(raw)) return raw;
	if (Array.isArray(raw.settings)) return raw.settings;
	if (isObject(raw.data) && Array.isArray(raw.data.settings)) return raw.data.settings;
	return raw;
}

function settingsEnvelope(raw: unknown): unknown {
	if (isObject(raw) && typeof raw.success === 'boolean') return raw;
	const settings = normalizeV3Settings(raw);
	return { success: true, data: Array.isArray(settings) ? settings : [] };
}

function environmentEnvelope(raw: unknown): unknown {
	if (!isObject(raw)) return raw;
	if (Array.isArray(raw.data)) return { ...raw, data: raw.data.map(normalizeEnvironment) };
	if (raw.data !== undefined) return { ...raw, data: normalizeEnvironment(raw.data) };
	return normalizeEnvironment(raw);
}

interface ResponseRule {
	methods: readonly string[];
	paths: readonly PathTemplate[];
	normalize: ResponseNormalizer;
}

const RESPONSE_RULES: readonly ResponseRule[] = [
	{
		methods: ['GET'],
		paths: [
			'environments/:id/settings',
			'environments/:id/settings/public',
			'settings',
			'settings/authentication'
		].map(pathTemplate),
		normalize: normalizeV3Settings
	},
	{
		methods: ['PUT', 'PATCH'],
		paths: [pathTemplate('environments/:id/settings')],
		normalize: settingsEnvelope
	}
];

const ENVIRONMENTS_PATH = pathTemplate('environments');
const ENVIRONMENTS_METHODS: readonly string[] = ['GET', 'POST'];
const ENVIRONMENT_PATH = pathTemplate('environments/:id');
const ENVIRONMENT_METHODS: readonly string[] = ['GET', 'PUT', 'PATCH'];

export function environmentResponseNormalizer(
	method: string,
	path: string
): ResponseNormalizer | undefined {
	const upper = method.toUpperCase();
	const segments = trimSlashes(path).split('/');
	if (matchPath(ENVIRONMENTS_PATH, segments))
		return ENVIRONMENTS_METHODS.includes(upper) ? environmentEnvelope : undefined;
	const single = matchPath(ENVIRONMENT_PATH, segments);
	if (!single || single.id?.includes(',') || !ENVIRONMENT_METHODS.includes(upper)) return undefined;
	return environmentEnvelope;
}

export function v3ResponseNormalizer(method: string, path: string): ResponseNormalizer | undefined {
	const upper = method.toUpperCase();
	const segments = trimSlashes(path).split('/');
	for (const { methods, paths, normalize } of RESPONSE_RULES) {
		if (!methods.includes(upper)) continue;
		if (paths.some((template) => matchPath(template, segments))) return normalize;
	}
	return environmentResponseNormalizer(method, path);
}
