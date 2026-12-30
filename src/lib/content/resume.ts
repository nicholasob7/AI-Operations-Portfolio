export type ResumeSkillGroupId =
	| 'identity_access'
	| 'm365'
	| 'endpoint'
	| 'enterprise_apps'
	| 'network'
	| 'service_ops'
	| 'knowledge_process'
	| 'ai_ops';

export type ResumeProgressionStageId =
	| 'bnz_service_desk'
	| 'service_desk_foundation'
	| 'dedicated_bau_transport'
	| 'specialist_improvement'
	| 'ai_forward_delivery';

export type ResumeInitiativeId = 'endpoint_remediation' | 'package_redesign';
export type ResumeScopeId = ResumeProgressionStageId | ResumeInitiativeId | 'delegated_scope';

export type ResumeSkillGroup = {
	id: ResumeSkillGroupId;
	title: string;
	items: string[];
};

export type ResumeProgressionStage = {
	id: ResumeProgressionStageId;
	title: string;
	period?: ResumePeriod;
	items: string[];
};

export type ResumeContactTarget = 'email' | 'website' | 'linkedin' | 'github' | 'twitter';

export type ResumeContactItem = {
	id: ResumeContactTarget;
	label: string;
	displayValue: string;
	copyValue: string;
	copiedMessage: string;
};

export type ResumePeriod = {
	startLabel: string;
	startIsoMonth: string | null;
	endLabel: string;
	endIsoMonth: string | null;
	isCurrent: boolean;
	display: string;
};

export type ResumeCurrentEmployment = {
	role: string;
	employer: string;
	location: string;
	period: ResumePeriod;
};

export type ResumeInitiativeMetadata = {
	id: ResumeInitiativeId;
	label: string;
	period: ResumePeriod;
};

export const formatResumeEmploymentRoleLine = (employment: ResumeCurrentEmployment) =>
	`${employment.role} — ${employment.employer}`;

export const formatResumeEmploymentLocationPeriodLine = (employment: ResumeCurrentEmployment) =>
	`${employment.location} | ${employment.period.display}`;

export const resumeLocation = 'Lower Hutt, New Zealand';
export const resumeContactEmail = 'nicko.obrien.ai@gmail.com';
export const resumeWebsiteDisplay = 'nicko.obrienai.com';
export const resumeWebsiteUrl = 'https://nicko.obrienai.com';
export const resumeLinkedInProfileDisplay = 'linkedin.com/in/nicholasfobrien/';
export const resumeLinkedInProfileUrl = 'https://linkedin.com/in/nicholasfobrien/';
export const resumeGitHubDisplay = 'github.com/nicholasob7';
export const resumeGitHubUrl = 'https://github.com/nicholasob7';
export const resumeTwitterProfileDisplay = 'x.com/francis_o39763';
export const resumeTwitterProfileUrl = 'https://x.com/francis_o39763';

export const resumeCurrentEmployment = {
	role: 'Service Desk Engineer',
	employer: 'Bank of New Zealand (BNZ)',
	location: resumeLocation,
	period: {
		startLabel: 'July 2026',
		startIsoMonth: '2026-07',
		endLabel: 'Present',
		endIsoMonth: null,
		isCurrent: true,
		display: 'July 2026 – Present (fixed-term to April 2027)'
	}
} satisfies ResumeCurrentEmployment;

export const resumePreviousEmployment = {
	role: 'IT Service Desk Analyst',
	employer: 'NTT DATA',
	location: 'Wellington, New Zealand',
	period: {
		startLabel: 'November 2022',
		startIsoMonth: '2022-11',
		endLabel: 'June 2026',
		endIsoMonth: '2026-06',
		isCurrent: false,
		display: 'November 2022 – June 2026'
	}
} satisfies ResumeCurrentEmployment;

export const resumeCurrentEmploymentRoleLine =
	formatResumeEmploymentRoleLine(resumeCurrentEmployment);
export const resumeCurrentEmploymentLocationPeriodLine =
	formatResumeEmploymentLocationPeriodLine(resumeCurrentEmployment);
export const resumePreviousEmploymentRoleLine =
	formatResumeEmploymentRoleLine(resumePreviousEmployment);
export const resumePreviousEmploymentLocationPeriodLine =
	formatResumeEmploymentLocationPeriodLine(resumePreviousEmployment);

export const resumeBauClientSupportBullets = [
	'Support approximately 8,000 BNZ users in a heightened-security banking environment.',
	'Investigate endpoint and user incidents by checking AI-generated suggestions against logs and reported symptoms.',
	'Resolve or escalate incidents and requests involving access, devices, applications and Microsoft services.'
];

export const bnzTechnicalEvidence = [
	'Investigate device health and application deployment issues in a banking environment serving approximately 8,000 users.',
	'Traced an Intune repair through detection rules and execution logs. PowerShell returned exit code 0, but the application still failed its functional test.',
	'Documented the missing completion markers and failed test for the package owner.',
	'Compared application dependencies and configuration across replacement devices to narrow down possible causes.'
];

export const bnzProcessEvidence = [
	'Support approximately 8,000 BNZ users in a heightened-security banking environment.',
	'Compare past incidents and test AI suggestions against endpoint evidence before recording findings in ServiceNow.',
	'Structure prompts around known facts, open questions and completed checks to identify the next diagnostic step.',
	'Correlated reports from several users and recommended assessing a possible service disruption before repeating local fixes.'
];

export const resumeNttProgressionBullet =
	'Moved from shared service desk support to dedicated support for a major NZ transport client in late 2023.';

export const resumeInitiativeMetadata = {
	completed: {
		id: 'endpoint_remediation',
		label: 'Endpoint Remediation Script',
		period: {
			startLabel: 'August 2025',
			startIsoMonth: '2025-08',
			endLabel: 'October 2025',
			endIsoMonth: '2025-10',
			isCurrent: false,
			display: 'August – October 2025'
		}
	},
	packageRedesign: {
		id: 'package_redesign',
		label: 'Package Redesign',
		period: {
			startLabel: 'February 2026',
			startIsoMonth: '2026-02',
			endLabel: 'By June 2026',
			endIsoMonth: null,
			isCurrent: false,
			display: 'Started February 2026, validated on a test device by June 2026'
		}
	}
} satisfies Record<'completed' | 'packageRedesign', ResumeInitiativeMetadata>;

export const resumeContactItems: ResumeContactItem[] = [
	{
		id: 'email',
		label: 'Email',
		displayValue: resumeContactEmail,
		copyValue: resumeContactEmail,
		copiedMessage: 'Email address copied to clipboard.'
	},
	{
		id: 'website',
		label: 'Website',
		displayValue: resumeWebsiteDisplay,
		copyValue: resumeWebsiteUrl,
		copiedMessage: 'Website address copied to clipboard.'
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		displayValue: resumeLinkedInProfileDisplay,
		copyValue: resumeLinkedInProfileUrl,
		copiedMessage: 'LinkedIn profile URL copied to clipboard.'
	},
	{
		id: 'github',
		label: 'GitHub',
		displayValue: resumeGitHubDisplay,
		copyValue: resumeGitHubUrl,
		copiedMessage: 'GitHub profile URL copied to clipboard.'
	},
	{
		id: 'twitter',
		label: 'X',
		displayValue: resumeTwitterProfileDisplay,
		copyValue: resumeTwitterProfileUrl,
		copiedMessage: 'X profile URL copied to clipboard.'
	}
];

export const resumePublicDetailItems = resumeContactItems.filter((item) => item.id === 'website');
export const resumeContactChannelItems = resumeContactItems.filter((item) => item.id !== 'website');

export const contextPoints = [
	'Deeply engaged in learning and applying AI in my own time.',
	'Building projects at different scales.',
	'Personal investment supports continued technical growth.'
];

export const activeProjectCompleted = [
	'Built an AI-assisted endpoint fix script for a major vendor application.',
	'This involved AI-assisted research and coding.',
	'Observed application behaviour under different conditions.',
	'Tested approaches and script versions on a dedicated test device.',
	'The script passed validation and entered production for individual endpoint failures.',
	'L2 bundling with the existing install package failed.',
	'Used remediation results to identify package-level deployment issues requiring further redesign.',
	'This led to investigation of the install package itself.'
];

export const activeProjectActive = [
	'Used the validated endpoint fix to redesign the application package.',
	'Test-device validation is complete.',
];

export const delegatedScope = [
	'I manage the printer queue serviced by a major external vendor.',
	'Supported a printer vendor transition through vendor liaison and project work.',
	'Resolved printer configuration issues beyond normal front-line scope.',
	'Reduced avoidable escalation.',
	'Reworked a fragmented multi-ticket process using bulk changes, filter logic, and cross-ticket linkage.',
	'Improved traceability across related requests.',
	'Cut staff time and repeat work.',
	'Advised on preserving classification and workflow visibility during the transition away from the three-ticket vendor model.'
];

export const progressionStages: ResumeProgressionStage[] = [
	{
		id: 'bnz_service_desk',
		title: 'Service Desk Engineer — Bank of New Zealand (BNZ)',
		period: {
			startLabel: 'July 2026',
			startIsoMonth: '2026-07',
			endLabel: 'Present',
			endIsoMonth: null,
			isCurrent: true,
			display: 'July 2026 – Present (fixed-term to April 2027)'
		},
		items: [
			...resumeBauClientSupportBullets,
			'Fixed-term contract running through to April 2027.'
		]
	},
	{
		id: 'service_desk_foundation',
		title: 'Service Desk Foundation',
		period: {
			startLabel: 'November 2022',
			startIsoMonth: '2022-11',
			endLabel: 'late 2023',
			endIsoMonth: null,
			isCurrent: false,
			display: 'November 2022 – late 2023'
		},
		items: [
			'Began in November 2022 in a 5,000+ user environment across shared-service and single-organisation clients.',
			'Supported clients in transport, healthcare, energy, regional government, and consumer goods.',
			'Handled incidents and service requests from triage through resolution, documentation, and escalation.',
			'Resolved user, device, application, and access issues through remote support.'
		]
	},
	{
		id: 'dedicated_bau_transport',
		title: 'Dedicated BAU Support — Major NZ Transport Client',
		period: {
			startLabel: '2023',
			startIsoMonth: null,
			endLabel: 'June 2026',
			endIsoMonth: '2026-06',
			isCurrent: false,
			display: '2023 – June 2026'
		},
		items: [
			'Progressed into dedicated BAU support for a major transport-sector client.',
			'Worked in a team sustaining 90%+ first-contact resolution.',
			'Analysed endpoint performance and device health issues as part of day-to-day support.',
			'Managed identity, access, and account lifecycle tasks within service desk scope.'
		]
	},
	{
		id: 'specialist_improvement',
		title: 'Specialist and Improvement Scope',
		items: [
			'Became the SME for privileged access requests across admin, local admin, shared, and external account types.',
			'Took on vendor-facing queue and transition responsibilities beyond normal front-line scope.',
			'Reworked a fragmented multi-ticket process using bulk changes, filter logic, and cross-ticket linkage.',
			'Reduced avoidable escalation, improved traceability, and cut staff time and repeat work.'
		]
	},
	{
		id: 'ai_forward_delivery',
		title: 'AI-Forward Operational Delivery',
		items: [
			'Applied AI-assisted research and coding to build an endpoint remediation script for a major vendor application.',
			'Moved the work from test-device validation into controlled production use for individual endpoint failures.',
			'Turned remediation results into evidence for package investigation and rebuild work.',
			'Continued into enterprise package redesign from the proven fix.'
		]
	}
];

export const technicalSkills: ResumeSkillGroup[] = [
	{
		id: 'identity_access',
		title: 'Identity and access administration',
		items: [
			'Active Directory',
			'Entra ID (Azure AD)',
			'security groups',
			'local admin',
			'guest accounts',
			'privileged access',
			'account lifecycle'
		]
	},
	{
		id: 'm365',
		title: 'Messaging and Microsoft 365 support',
		items: [
			'Microsoft 365 admin center',
			'licensing',
			'Exchange Online',
			'mailbox creation',
			'mailbox access',
			'shared mailboxes',
			'distribution groups',
			'Microsoft 365 support'
		]
	},
	{
		id: 'endpoint',
		title: 'Endpoint and device administration',
		items: [
			'Intune',
			'hardware',
			'compliance',
			'BitLocker recovery',
			'Windows support',
			'drivers',
			'disk space',
			'device administration'
		]
	},
	{
		id: 'enterprise_apps',
		title: 'Enterprise applications and deployment',
		items: [
			'vendor applications',
			'packaged installs',
			'application faults',
			'cache issues',
			'shortcut issues',
			'deployment support'
		]
	},
	{
		id: 'network',
		title: 'Network and connectivity troubleshooting',
		items: [
			'DNS issues',
			'connectivity faults',
			'first-line network diagnosis',
			'escalation to specialist teams'
		]
	},
	{
		id: 'service_ops',
		title: 'Service operations and remote support',
		items: [
			'ServiceNow',
			'Jira Service Management',
			'ITSM',
			'triage',
			'incident and request handling',
			'escalation',
			'queue workflows',
			'remote support'
		]
	},
	{
		id: 'knowledge_process',
		title: 'Knowledge, process, and documentation',
		items: [
			'remote/admin tools',
			'documentation',
			'knowledge base use and creation',
			'troubleshooting steps',
			'workflow traceability'
		]
	},
	{
		id: 'ai_ops',
		title: 'AI in IT operations',
		items: [
			'AI-assisted research',
			'troubleshooting',
			'scripting',
			'package rebuild',
			'workflow improvement'
		]
	}
];

export const qualifications = [
	'AWS Certified Cloud Practitioner',
	'AWS Foundations of Cloud Computing — Unitec / Te Pūkenga',
	'Bachelor of Arts, History and Political Science — Griffith University',
	'NTT internal certifications, including AI training',
	'NTT internal training via Skillsoft Percipio, including Azure AI, AI development, Microsoft Azure Fundamentals preparation, service management, security awareness, and enterprise IT support coursework'
];

export type ItSupportCompactExperienceBlock = {
	stageId: ResumeProgressionStageId;
	titleWithPeriod: string;
	items: string[];
};

export const itSupportProfessionalSummary = [
	'Enterprise service desk analyst specialising in access, incident ownership and user support. At BNZ, I support a banking environment of approximately 8,000 users. At NTT DATA, my team sustained a first-contact resolution rate of 90% or higher.'
];

export const itSupportCoreSkillLines = [
	'Service operations: ServiceNow, Jira Service Management; ITSM, incident/request ownership, escalation, SLA handling',
	'Microsoft administration: Microsoft 365 (M365) admin center, Intune, Entra ID (Azure AD), Exchange Online; identity, licensing, compliance, endpoint, app, messaging support',
	'Directory/access: Active Directory; account lifecycle, local/admin/privileged/service/shared/external access, security groups',
	'Endpoint and network support: Windows 10/11, BitLocker recovery, drivers, packaged applications, DNS and connectivity',
	'Technical tooling: remote support, knowledge bases, PowerShell scripting, Microsoft 365 Copilot, Atlassian Rovo, GitHub Copilot'
];

export const itSupportRelevantExperience: ItSupportCompactExperienceBlock[] = [
	{
		stageId: 'bnz_service_desk',
		titleWithPeriod: `${resumeCurrentEmploymentRoleLine} | ${resumeCurrentEmployment.period.display}`,
		items: [
			'Manage incidents and requests across Windows, Microsoft 365, identity and access in a heightened-security environment.',
'Restored application access by checking domain connectivity, Kerberos tickets and the sign-in credentials in use.',
'Compared reports from several users and recommended escalation when the symptoms suggested a wider disruption.',
'Keep users informed of specialist ownership and document completed checks so the next team can continue the investigation.'
]
},
{
stageId: 'dedicated_bau_transport',
titleWithPeriod: `${resumePreviousEmploymentRoleLine} | ${resumePreviousEmployment.period.display}`,
		items: [
			resumeNttProgressionBullet,
			'Used Atlassian Rovo in Jira Service Management to investigate support tickets.',
			'Supported users in a 5,000+ user enterprise environment across shared-service support operations.',
			'Owned incidents and service requests from diagnosis through resolution, documentation, or evidence-based escalation.',
			'Managed identity, access, and account lifecycle work across Active Directory and Microsoft administration surfaces.',
			'Linked related requests and updated tickets in bulk to reduce repeated work.'
]
}
];

export const itSupportServiceResponsibilities = [
'Served as the subject matter expert for privileged access requests covering local administrators, shared accounts and external users.',
'Managed the printer support queue and coordinated with the external provider during a vendor transition.',
'Resolved printer configuration issues beyond the usual front-line scope.'
];

export const itSupportCompactQualifications = [
	'AWS Certified Cloud Practitioner — Amazon Web Services',
	'AWS Foundations of Cloud Computing — Unitec / Te Pūkenga',
	'Bachelor of Arts (History and Political Science) — Griffith University',
	'NTT internal training via Skillsoft Percipio, including Azure AI, AI development, Microsoft Azure Fundamentals preparation, service management, security awareness, and enterprise IT support coursework'
];

export const technicalOperationsSummary = [
	'I investigate how software behaves on individual devices and during deployment. I use Intune logs, PowerShell and functional tests to isolate faults and determine whether a repair works beyond the test environment.'
];

export const technicalOperationsSelectedDelivery = [
	'Reproduced a recurring application failure on a test device. Tested which files the repair could regenerate and which it had to preserve.',
	'Built a PowerShell script that passed validation and entered production for individual endpoint failures.',
	'The fix failed when bundled with the installer. I compared the two execution paths and used the findings to guide the package redesign.'
];

export const technicalOperationsScope = [
	'Compared device health, application behaviour and deployment logs to distinguish local faults from installation package defects.',
	'Handled privileged access requests for administrator, shared and external accounts across Active Directory and Microsoft 365.',
	'Linked related incidents to track recurring failures and documented which fixes support teams could apply before escalation.'
];

export const technicalOperationsCoreSkillLines = [
	'Endpoint management: Windows 10/11, Microsoft Intune, device compliance, performance and health monitoring',
	'Deployment diagnostics: Intune Management Extension logs, detection rules, PowerShell, package testing and functional validation',
	'Identity and access: Active Directory, Entra ID (Azure AD), Kerberos, privileged access, Microsoft 365 and Exchange Online',
	'Service operations: ServiceNow, Jira Service Management, incident investigation, technical documentation and escalation',
	'AI tools: Microsoft 365 Copilot, Atlassian Rovo and GitHub Copilot in VS Code'
];

export const technicalOperationsSupportingFoundation = [
	'Supported a 5,000+ user environment across shared enterprise services.',
	'Used GitHub Copilot in VS Code to repair an SAP installation package and validated the package on a test device.'
];

export const technicalOperationsCompactQualifications = [
	'AWS Certified Cloud Practitioner — Amazon Web Services',
	'AWS Foundations of Cloud Computing — Unitec / Te Pūkenga',
	'Bachelor of Arts (History and Political Science) — Griffith University',
	'NTT internal training via Skillsoft Percipio, including Azure AI, AI development, Microsoft Azure Fundamentals preparation, service management, security awareness, and enterprise IT support coursework'
];

export const aiProcessSummary = [
	'I design AI-assisted workflows for incident investigation and technical review. I structure the information an agent receives, define what a successful result must demonstrate and check its output against the original evidence.'
];

export const aiPortfolioDelivery = [
	'Built a SvelteKit and TypeScript site that generates three role-specific résumés and a machine-readable profile from shared records.',
	'Check each PDF against its source, verify the one-page layout and compare the file with the website build.'
];

export const aiProcessSelfDirectedWork = [
	'Define each agent’s task, permissions and acceptance criteria in version-controlled instructions.',
	'Assign implementation and review to separate agents. Compare generated graph relationships with source records and review test results before accepting changes.'
];

export const aiProcessWorkflowImprovement = [
	'Linked related incidents and used bulk updates to track recurring issues across tickets.',
	'Combined AI-assisted research with controlled testing to develop a PowerShell fix for individual endpoints. The script entered production.',
	'Turned the tested procedure into guidance that my manager endorsed for other support teams.'
];

export const aiProcessMethodLines = [
	'Investigation: incident comparison, structured prompting, hypothesis testing and verification against logs and user reports',
	'Process improvement: workflow mapping, ticket linkage, reusable troubleshooting guidance and escalation criteria',
	'AI coordination: task definition, independent review, version control and output verification',
	'Technical tools: PowerShell, Intune, ServiceNow, Jira Service Management, Git, SvelteKit and TypeScript',
	'AI platforms used include Microsoft 365 Copilot, Atlassian Rovo and GitHub Copilot in VS Code'
];

export const aiProcessSupportingFoundation = [
	'Used Atlassian Rovo to investigate Jira Service Management tickets in an enterprise environment supporting 5,000+ users.',
	'Used GitHub Copilot in VS Code during an SAP installation package repair and validated the result on a test device.'
];

export const aiProcessProfessionalDevelopment = [
	'Microsoft 365 Copilot — Eight advanced interactive modules completed, 39/40 (97.5%) on first-attempt knowledge checks.'
];

export const aiProcessCompactQualifications = [
	'AWS Certified Cloud Practitioner — Amazon Web Services',
	'AWS Foundations of Cloud Computing — Unitec / Te Pūkenga',
	'Bachelor of Arts (History and Political Science) — Griffith University',
	'NTT internal training via Skillsoft Percipio, including Azure AI, AI development, Microsoft Azure Fundamentals preparation, service management, security awareness, and enterprise IT support coursework'
];
