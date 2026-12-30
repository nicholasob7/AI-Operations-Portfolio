import { getActiveResumeProjections } from './resume-projections';
import { resumeInitiativeMetadata, type ResumeInitiativeMetadata } from './resume';
import type { DisplayPeriod, EvidenceNode, EvidenceNodeId } from './types';

const allActiveProjectionIds = getActiveResumeProjections().map((projection) => projection.id);

const initiativePeriod = (initiative: ResumeInitiativeMetadata) => initiative.period;

const serviceDeskFoundationPeriod = {
	startLabel: 'November 2022',
	startIsoMonth: '2022-11',
	endLabel: 'late 2023',
	endIsoMonth: null,
	isCurrent: false,
	display: 'November 2022 – late 2023'
} satisfies DisplayPeriod;

const privilegedAccessOperationalScopePeriod = {
	startLabel: '2023',
	startIsoMonth: null,
	endLabel: 'June 2026',
	endIsoMonth: '2026-06',
	isCurrent: false,
	display: '2023 – June 2026'
} satisfies DisplayPeriod;

const october2026Period = {
	startLabel: 'October 2026',
	startIsoMonth: '2026-10',
	endLabel: 'October 2026',
	endIsoMonth: '2026-10',
	isCurrent: false,
	display: 'October 2026'
} satisfies DisplayPeriod;

const november2026Period = {
	startLabel: 'November 2026',
	startIsoMonth: '2026-11',
	endLabel: 'November 2026',
	endIsoMonth: '2026-11',
	isCurrent: false,
	display: 'November 2026'
} satisfies DisplayPeriod;

const december2026Period = {
	startLabel: 'December 2026',
	startIsoMonth: '2026-12',
	endLabel: 'December 2026',
	endIsoMonth: '2026-12',
	isCurrent: false,
	display: 'December 2026'
} satisfies DisplayPeriod;

const aiAssistedPracticePeriod = {
	startLabel: 'November 2026',
	startIsoMonth: '2026-11',
	endLabel: 'Present',
	endIsoMonth: null,
	isCurrent: true,
	display: 'November 2026 – Present'
} satisfies DisplayPeriod;

export const evidenceNodes = [
	{
		id: 'service_desk_foundation',
		label: 'Service Desk Foundation',
		summary:
			'Enterprise service desk foundation across incidents, service requests, remote support, documentation, and escalation judgment.',
		status: 'complete',
		practiceAreaIds: ['support_practice', 'documentation_delivery_evidence'],
		projectionIds: allActiveProjectionIds,
		route: null,
		keywords: [
			'service desk',
			'incident handling',
			'service requests',
			'remote support',
			'documentation',
			'escalation judgment'
		],
		publicDetails: [
			'Service desk work in a large enterprise support environment.',
			'Incidents and service requests handled from triage through resolution or evidence-based escalation.',
			'Remote support across user, device, application, and access issues.'
		],
		withheldDetailsNote:
			'Client-specific internal operational detail remains intentionally bounded to public professional summary level.',
		disclosure: 'bounded_public',
		period: serviceDeskFoundationPeriod
	},
	{
		id: 'privileged_access_and_operational_scope',
		label: 'Privileged Access and Operational Scope',
		summary:
			'Extended operational scope covering privileged access handling, vendor-facing coordination, queue/process improvement, and repeat-work reduction.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: null,
		keywords: [
			'privileged access',
			'vendor liaison',
			'queue operations',
			'traceability',
			'process improvement',
			'configuration support'
		],
		publicDetails: [
			'Privileged access request handling across multiple account/access types.',
			'Vendor-facing queue and transition support beyond normal front-line scope.',
			'Traceability and repeat-work reduction through bulk changes, filter logic, and cross-ticket linkage.'
		],
		withheldDetailsNote:
			'Sensitive client, vendor, queue, and internal process substrate remains intentionally withheld.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: privilegedAccessOperationalScopePeriod
	},
	{
		id: 'authentication_recovery',
		label: 'Authentication Recovery',
		summary:
			'An enterprise application refused access after a password change. I traced the sign-in path, protected a working credential and restored access without a lockout.',
		status: 'complete',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/authentication-recovery',
		keywords: [
			'authentication',
			'single sign-on',
			'cached sign-in tickets',
			'access gateway',
			'credential prompt',
			'lockout risk'
		],
		publicDetails: [
			'Traced sign-in restrictions, cached sign-in tickets and the credential prompt from the application access gateway.',
			'Preserved a working PIN instead of testing it and risking a lockout.',
			'Restored access with domain-format credentials and remembered credentials.'
		],
		withheldDetailsNote:
			'Application names, corporate network detail and account-level identifiers are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: december2026Period
	},
	{
		id: 'deployment_investigation',
		label: 'Deployment Investigation',
		summary:
			'The deployment reported success, but the application still failed. I compared the deployment logs with a functional test and documented the discrepancy for the package owner.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/deployment-investigation',
		keywords: [
			'deployment logs',
			'endpoint management',
			'detection rules',
			'functional testing',
			'escalation'
		],
		publicDetails: [
			'Checked script execution and detection rules against the reported application behaviour.',
			'Prepared diagnostic findings for the package owner. The final repair was unconfirmed.'
		],
		withheldDetailsNote: 'Internal identifiers, application names and deployment settings are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: november2026Period
	},
	{
		id: 'multi_user_disruption',
		label: 'Multi-User Disruption',
		summary:
			'Five of six people on one team reported the same application error. I reproduced it, ruled out the local fix and recommended a wider incident assessment.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/multi-user-disruption',
		keywords: [
			'incident correlation',
			'impact assessment',
			'secure connection error',
			'local remediation',
			'escalation'
		],
		publicDetails: [
			'Reproduced the error and compared reports across several users on the same team.',
			'Completed the usual local remediation steps and recorded that they changed nothing.',
			'Recommended wider incident assessment and escalation. The common root cause was not confirmed.'
		],
		withheldDetailsNote:
			'Team, application and service names, and the wider complaint detail, are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: december2026Period
	},
	{
		id: 'remote_access_repair',
		label: 'Remote Access Repair',
		summary:
			'A remote user could not start the security client that provides access to work services. I checked the device signals, then worked with endpoint specialists to get an approved repair package offered to the device.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/remote-access-repair',
		keywords: [
			'remote access',
			'device identity',
			'one-time code',
			'device management signals',
			'specialist collaboration'
		],
		publicDetails: [
			'Checked device identity, one-time code behaviour and device-management signals.',
			'Worked with endpoint specialists to have an approved repair package made available in the software portal.',
			'Installation and restart were recorded. The final working state was not established.'
		],
		withheldDetailsNote: 'Client names, device identifiers and specialist team detail are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: december2026Period
	},
	{
		id: 'environment_comparison',
		label: 'Environment Comparison',
		summary:
			'A replacement laptop could not connect to a database. I compared it against the machine that still worked and dropped my first hypothesis when the evidence contradicted it.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/environment-comparison',
		keywords: [
			'application dependencies',
			'configuration comparison',
			'replacement device',
			'hypothesis revision',
			'evidence-based diagnosis'
		],
		publicDetails: [
			'Compared runtime versions, client installation, connection configuration and catalogue availability across two machines.',
			'Revised an early missing-client hypothesis when evidence from the working machine contradicted it.',
			'Documented the comparison for the specialist owner. The final resolution was not confirmed.'
		],
		withheldDetailsNote:
			'Application and database names, host details and configuration values are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: october2026Period
	},
	{
		id: 'ai_assisted_investigation',
		label: 'AI-Assisted Investigation',
		summary:
			'I use Microsoft 365 Copilot for earlier-incident searches, technical research and incident notes, with prompts that keep confirmed facts separate from hypotheses.',
		status: 'active',
		practiceAreaIds: ['support_practice', 'ai_process_improvement_practice', 'documentation_delivery_evidence'],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/ai-assisted-investigation',
		keywords: [
			'microsoft 365 copilot',
			'structured prompting',
			'incident research',
			'knowledge retrieval',
			'evidence validation',
			'incident documentation'
		],
		publicDetails: [
			'Retrieving earlier incidents, researching technical detail and preparing incident notes with the enterprise AI assistant.',
			'Prompts that separate confirmed facts, open questions and completed work, and ask for one useful next step.',
			'Completed eight interactive advanced modules, with 39 of 40 knowledge checks correct on the first attempt. Not an official certification.'
		],
		withheldDetailsNote:
			'Conversation links, tenant detail and internal prompt wording are kept out of public copy.',
		disclosure: 'bounded_public',
		period: aiAssistedPracticePeriod
	},
	{
		id: 'endpoint_remediation',
		label: 'Endpoint Remediation',
		summary:
			'I reproduced an application failure, built a fix and tested which files could be safely regenerated. The script went into production for individual devices.',
		status: 'complete',
		practiceAreaIds: [
			'technical_operations_practice',
			'ai_process_improvement_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: ['technical_operations', 'ai_process', 'it_support'],
		route: '/highlights/endpoint-remediation',
		keywords: [
			'endpoint remediation',
			'remediation scripting',
			'AI-assisted research',
			'validation',
			'production use',
			'technical troubleshooting'
		],
		publicDetails: [
			'Remediation script built from observed incident behavior rather than theoretical fixes.',
			'Testing moved from non-production work to device validation and controlled live use.',
			'Remediation outcomes informed broader package-level investigation.'
		],
		withheldDetailsNote:
			'Operational substrate, vendor-specific implementation detail, and deduction-enabling package internals remain intentionally withheld.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: initiativePeriod(resumeInitiativeMetadata.completed)
	},
	{
		id: 'package_redesign',
		label: 'Package Redesign',
		summary:
			'The fix worked on its own but failed inside the installer. I used that difference to guide the package repair and tested the result on a dedicated device.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'technical_operations_practice',
			'ai_process_improvement_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: ['technical_operations', 'ai_process'],
		route: '/highlights/package-redesign',
		keywords: [
			'migration stabilization',
			'deployment diagnostics',
			'package investigation',
			'change tracking',
			'test-device validation',
			'controlled deployment',
			'evidence folder'
		],
		publicDetails: [
			'Validated remediation logic translated into package-level controls.',
			'Test-device package redesign reached successful validation.',
			'Written up as an evidence folder holding the design, the reasons for each choice, the supporting evidence and the deployment implications.',
			'Prepared review, change, and audit-ready framing for later rollout stages.'
		],
		withheldDetailsNote:
			'Specific package substrate, deployment mechanics, and deduction-enabling internal detail remain intentionally withheld.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: initiativePeriod(resumeInitiativeMetadata.packageRedesign)
	},
	{
		id: 'ai_governance',
		label: 'AI Governance',
		summary:
			'How I coordinate AI agents, check technical claims and verify generated files before release.',
		status: 'active',
		practiceAreaIds: ['ai_process_improvement_practice', 'documentation_delivery_evidence'],
		projectionIds: ['ai_process'],
		route: '/highlights/ai-governance',
		keywords: [
			'ai governance',
			'semantic control',
			'structured reasoning',
			'authority separation',
			'traceability',
			'human-in-the-loop'
		],
		publicDetails: [
			'Independent portfolio work separates AI-assisted implementation from review and checks the generated PDFs against the website build.',
			'Claims about software deployment distinguish test-device validation from production use.',
			'Eliora uses version-controlled instructions to define responsibilities and review changes.'
		],
		withheldDetailsNote:
			'Only bounded public governance-direction detail is exposed through the portfolio surface.',
		disclosure: 'bounded_public'
	},
	{
		id: 'website_publication',
		label: 'Website Publication',
		summary:
			'I built this site to generate three distinct résumés from shared records. I verify the downloads against the approved files after deployment.',
		status: 'active',
		practiceAreaIds: ['documentation_delivery_evidence', 'ai_process_improvement_practice'],
		projectionIds: ['ai_process'],
		route: '/highlights/website-publication',
		keywords: [
			'static publication',
			'machine-readable profile',
			'route metadata',
			'delivery boundaries',
			'interaction controls',
			'public structure'
		],
		publicDetails: [
			'Static publication surface with route metadata, sitemap, and machine-readable route.',
			'Interaction and transition behavior kept separate from page usability.',
			'Public structure remains intentionally bounded rather than modeling private system state.'
		],
		withheldDetailsNote:
			'Only selected implementation behavior relevant to public publication and delivery is exposed.',
		disclosure: 'bounded_public'
	}
] satisfies EvidenceNode[];

export const evidenceNodeById = Object.fromEntries(
	evidenceNodes.map((node) => [node.id, node] as const)
) as Record<EvidenceNodeId, (typeof evidenceNodes)[number]>;

export const evidenceNodeIds = evidenceNodes.map((node) => node.id);
