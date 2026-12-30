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
		label: 'Identity, Authentication and Secure Enterprise Access',
		summary:
			'One employee could unlock Windows after a password change but couldn’t sign in to a work application. Another couldn’t start the software needed to connect remotely. Finding where each person lost access determined what I did next.',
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
			'The working PIN gave the user access to the device. The application also needed the network to recognise the user’s account. I checked domain connectivity, the Kerberos tickets Windows uses to confirm identity and the account format the application expected.',
			'I kept the working PIN in place to avoid locking the user out. Once network connectivity and Kerberos tickets returned, I used the domain and username together at the application prompt. The user regained access.'
		],
		withheldDetailsNote:
			'Application names, corporate network detail and account-level identifiers are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: december2026Period
	},
	{
		id: 'deployment_investigation',
		label: 'Enterprise Endpoint Engineering and Application Diagnostics',
		summary:
			'Company Portal reported a successful repair, yet an employee still couldn’t open HEIF photos. On another laptop, a database connection failed after a device replacement. In both investigations I needed a reliable way to tell what was working.',
		status: 'mixed_or_transitional',
		practiceAreaIds: ['support_practice', 'technical_operations_practice', 'documentation_delivery_evidence'],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/deployment-investigation',
		keywords: ['Intune', 'PowerShell', 'detection rules', 'functional testing', 'escalation'],
		publicDetails: [
			'I checked the Intune deployment logs and detection rules. PowerShell returned exit code 0, which meant the script reported success. The logs lacked the markers I expected to see when the repair finished.',
			'The practical test was whether the application could open the same file types. It still failed. I documented the exit code, the missing markers and the failed test for the package owner to investigate.'
		],
		withheldDetailsNote: 'Internal identifiers and deployment settings are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld'
	},
	{
		id: 'multi_user_disruption',
		label: 'Incident Investigation and AI-Assisted Technical Analysis',
		summary:
			'Five of the six people on one team reported the same secure connection error. I had reproduced it on a single laptop. The decision was whether to keep troubleshooting individual devices or escalate a potential service disruption.',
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
			'I reproduced the error, checked network connectivity and inspected the security software. The usual local repair made no difference.',
			'Other users were reporting problems with different applications at the same time. I documented the overlap, the number of people affected and the checks already completed. That gave the next team a reason to investigate shared services before repeating the repair on each laptop.'
		],
		withheldDetailsNote:
			'Team, application and service names, and the wider complaint detail, are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: december2026Period
	},
	{
		id: 'remote_access_repair',
		label: 'Remote Access and Endpoint Diagnostics',
		summary:
			'A remote employee could not start the security software needed to connect to work services. I worked with endpoint specialists to arrange a repair for that device.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/authentication-recovery',
		keywords: [
			'remote access',
			'device identity',
			'one-time code',
			'device management signals',
			'specialist collaboration'
		],
		publicDetails: [
			'I checked how the laptop was registered and managed, reviewed its Windows status and examined what happened when the employee used a one-time sign-in code.',
			'I passed the device and sign-in findings to the endpoint team. We arranged for an approved repair package to appear in the employee’s software portal. The employee’s device recorded the installation and restart.'
		],
		withheldDetailsNote: 'Client names, device identifiers and specialist team detail are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: december2026Period
	},
	{
		id: 'environment_comparison',
		label: 'Application Dependencies and Configuration Analysis',
		summary:
			'A database connection worked on an employee’s old laptop but failed on its replacement. I used the working laptop to test my first explanation.',
		status: 'mixed_or_transitional',
		practiceAreaIds: [
			'support_practice',
			'technical_operations_practice',
			'documentation_delivery_evidence'
		],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/deployment-investigation',
		keywords: [
			'application dependencies',
			'configuration comparison',
			'replacement device',
			'hypothesis revision',
			'evidence-based diagnosis'
		],
		publicDetails: [
			'The application could not load a library it needed to connect. I initially suspected a missing database client. The working laptop’s setup contradicted that explanation, so I shifted the investigation to how each machine found and loaded the software.',
			'I compared runtime versions, installation paths, connection settings and the software available to each device. I documented the differences for the application specialist, using the working laptop as a reference.'
		],
		withheldDetailsNote:
			'Application and database names, host details and configuration values are omitted.',
		disclosure: 'bounded_public_with_sensitive_substrate_withheld',
		period: october2026Period
	},
	{
		id: 'ai_assisted_investigation',
		label: 'AI-Assisted Technical Investigation',
		summary:
			'I use AI to compare past incidents, test possible explanations and choose the next diagnostic check. I verify suggestions against the device and the user’s experience.',
		status: 'active',
		practiceAreaIds: ['support_practice', 'ai_process_improvement_practice', 'documentation_delivery_evidence'],
		projectionIds: allActiveProjectionIds,
		route: '/highlights/multi-user-disruption',
		keywords: [
			'microsoft 365 copilot',
			'structured prompting',
			'incident research',
			'knowledge retrieval',
			'evidence validation',
			'incident documentation'
		],
		publicDetails: [
			'I start with the reported symptoms and compare them with earlier incidents. I separate confirmed facts, open questions and completed checks in the prompt, then ask for one test that could distinguish between the remaining explanations.',
			'I check the suggested step against the logs and the actions already taken. I use AI to draft incident notes, then review them so the next analyst can see what was tested, what changed and which questions remain open.'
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
			'AI-assisted endpoint remediation development, validation, production use, and controlled translation of incident results into broader technical investigation.',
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
			'PowerShell',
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
			'Package redesign and migration stabilization work derived from validated remediation logic and test-device confirmation.',
		status: 'active',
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
			'agent-readable evidence directory'
		],
		publicDetails: [
			'Validated remediation logic translated into package-level controls.',
			'Test-device package redesign reached successful validation.',
			'Structured as an agent-readable evidence directory so another reviewer could inspect the package path, rationale, supporting evidence, deployment implications, and change-review information.',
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
			'AI governance thinking, semantic control, authority separation, and structured reasoning for high-consequence systems.',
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
			'Governance framing separates intent, doctrine, policy, and execution.',
			'Public material emphasizes semantic precision, traceability, and safe handling of ambiguity.',
			'Qualification notes keep analytical characterization separate from employment reference claims.'
		],
		withheldDetailsNote:
			'Only bounded public governance-direction detail is exposed through the portfolio surface.',
		disclosure: 'bounded_public'
	},
	{
		id: 'website_publication',
		label: 'Website Publication',
		summary:
			'Static publication discipline, machine-readable surface design, and controlled public delivery for the professional profile site itself.',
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
