import type { EvidenceNodeId } from './types';

export const highlightsIndexRoute = '/highlights';

export const highlightsPageTitle = 'Evidence Highlights';

export const highlightsPageSummary =
	'Examples of incident investigation, deployment testing, AI coordination and software delivery.';

export const homepageHighlightsGatewayCopy =
	'Explore the Intune investigation, the PowerShell and SAP repairs, and my independent work in AI coordination and website automation.';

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
		ctaLabel: 'Intune Investigation',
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
	}
];
