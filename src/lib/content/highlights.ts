import type { EvidenceNodeId } from './types';

export const highlightsIndexRoute = '/highlights';

export const highlightsPageTitle = 'Evidence Highlights';

export const highlightsPageSummary =
	'Evidence from enterprise IT support: authentication recovery, deployment investigation, shared-service disruption and AI-assisted diagnosis.';

export const homepageHighlightsGatewayCopy =
	'Read the authentication and deployment investigations, the shared-service disruption case, and the earlier endpoint and package repairs.';

export type HighlightsEntry = {
	evidenceNodeId: EvidenceNodeId;
	href: string;
	ctaLabel: string;
	ctaClass: string;
};

export const highlightsEntries: HighlightsEntry[] = [
	{
		evidenceNodeId: 'authentication_recovery',
		href: '/highlights/authentication-recovery',
		ctaLabel: 'Open highlight',
		ctaClass: 'ai-governance-cta'
	},
	{
		evidenceNodeId: 'deployment_investigation',
		href: '/highlights/deployment-investigation',
		ctaLabel: 'Open highlight',
		ctaClass: 'deployment-investigation-cta'
	},
	{
		evidenceNodeId: 'multi_user_disruption',
		href: '/highlights/multi-user-disruption',
		ctaLabel: 'Open highlight',
		ctaClass: 'ai-governance-cta'
	},
	{
		evidenceNodeId: 'remote_access_repair',
		href: '/highlights/remote-access-repair',
		ctaLabel: 'Open highlight',
		ctaClass: 'ai-governance-cta'
	},
	{
		evidenceNodeId: 'environment_comparison',
		href: '/highlights/environment-comparison',
		ctaLabel: 'Open highlight',
		ctaClass: 'ai-governance-cta'
	},
	{
		evidenceNodeId: 'ai_assisted_investigation',
		href: '/highlights/ai-assisted-investigation',
		ctaLabel: 'Open highlight',
		ctaClass: 'ai-governance-cta'
	},
	{
		evidenceNodeId: 'endpoint_remediation',
		href: '/highlights/endpoint-remediation',
		ctaLabel: 'Open highlight',
		ctaClass: 'endpoint-remediation-cta'
	},
	{
		evidenceNodeId: 'package_redesign',
		href: '/highlights/package-redesign',
		ctaLabel: 'Open highlight',
		ctaClass: 'package-redesign-cta'
	},
	{
		evidenceNodeId: 'ai_governance',
		href: '/highlights/ai-governance',
		ctaLabel: 'Open highlight',
		ctaClass: 'ai-governance-cta'
	},
	{
		evidenceNodeId: 'website_publication',
		href: '/highlights/website-publication',
		ctaLabel: 'Open highlight',
		ctaClass: 'website-publication-cta'
	}
];
