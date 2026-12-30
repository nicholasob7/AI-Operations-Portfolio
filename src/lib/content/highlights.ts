import type { EvidenceNodeId } from './types';

export const highlightsIndexRoute = '/highlights';

export const highlightsPageTitle = 'Evidence Highlights';

export const highlightsPageSummary =
	'This index gathers the public evidence routes linked from the homepage.';

export const homepageHighlightsGatewayCopy =
	'Selected evidence from support work, technical operations, AI governance, and publication delivery is grouped in one highlights index.';

export type HighlightsEntry = {
	evidenceNodeId: EvidenceNodeId;
	href: string;
	ctaLabel: string;
	ctaClass: string;
};

export const highlightsEntries: HighlightsEntry[] = [
	{
		evidenceNodeId: 'deployment_investigation',
		href: '/highlights/deployment-investigation',
		ctaLabel: 'Deployment Investigation',
		ctaClass: 'deployment-investigation-cta'
	},
	{
		evidenceNodeId: 'endpoint_remediation',
		href: '/highlights/endpoint-remediation',
		ctaLabel: 'Endpoint Remediation',
		ctaClass: 'endpoint-remediation-cta'
	},
	{
		evidenceNodeId: 'package_redesign',
		href: '/highlights/package-redesign',
		ctaLabel: 'Package Redesign',
		ctaClass: 'package-redesign-cta'
	},
	{
		evidenceNodeId: 'ai_governance',
		href: '/highlights/ai-governance',
		ctaLabel: 'AI Governance',
		ctaClass: 'ai-governance-cta'
	},
	{
		evidenceNodeId: 'website_publication',
		href: '/highlights/website-publication',
		ctaLabel: 'Website Publication',
		ctaClass: 'website-publication-cta'
	},
	{
		evidenceNodeId: 'authentication_recovery',
		href: '/highlights/authentication-recovery',
		ctaLabel: 'Open highlight',
		ctaClass: 'ai-governance-cta'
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
	}
];
