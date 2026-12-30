import type { EvidenceNodeId } from './types';

export const highlightsIndexRoute = '/highlights';

export const highlightsPageTitle = 'Evidence Highlights';

export const highlightsPageSummary =
	'Examples of incident investigation, deployment testing, AI coordination and software delivery.';

export const homepageHighlightsGatewayCopy =
	'Explore the deployment investigation, the endpoint and package repairs, and my independent work in AI coordination and website automation.';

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
		ctaLabel: 'Open highlight',
		ctaClass: 'deployment-investigation-cta'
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
