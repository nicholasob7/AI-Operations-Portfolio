import {
	getHumanVisibleResumeProjections,
	getMachineVisibleResumeProjections
} from '#lib/content/resume-projections';

export const canonicalOrigin = 'https://nicko.obrienai.com';

export const sitemapRoutes = [
	'/',
	'/llms.txt',
	'/highlights',
	'/resumes',
	'/canonical.json',
	'/highlights/authentication-recovery',
	'/highlights/deployment-investigation',
	'/highlights/multi-user-disruption',
	'/highlights/remote-access-repair',
	'/highlights/environment-comparison',
	'/highlights/ai-assisted-investigation',
	'/highlights/endpoint-remediation',
	'/highlights/package-redesign',
	'/highlights/ai-governance',
	'/highlights/website-publication',
	...getHumanVisibleResumeProjections().map((projection) => projection.htmlPath)
] as const;

export const sitemapArtifactRoutes = getMachineVisibleResumeProjections().map(
	(projection) => projection.pdfPath
);

export function toCanonicalUrl(pathname: string): string {
	const normalizedPath =
		pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;

	return new URL(normalizedPath, canonicalOrigin).toString();
}
