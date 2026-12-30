export type HighlightContentListItem =
	| string
	| {
				label: string;
				text: string;
		  };

export type HighlightContentBlock =
	| {
				type: 'paragraph';
				text: string;
				className?: string;
		  }
	| {
				type: 'list';
				items: HighlightContentListItem[];
		  };

export type HighlightContentSection = {
	title: string;
	id?: string;
	blocks: HighlightContentBlock[];
};

export type HighlightContent = {
	title: string;
	titleId: string;
	eyebrow: string;
	ariaLabel: string;
	standfirst?: string;
	highlightDetailText?: boolean;
	sections: HighlightContentSection[];
};

export const deploymentInvestigationContent: HighlightContent = {
	title: 'Deployment Investigation',
	titleId: 'deployment-investigation-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'deployment investigation evidence',
	sections: [
		{
			title: 'The application still failed',
			blocks: [{
				type: 'paragraph',
				text: 'The company software portal reported a successful repair, but the application still could not open the affected file formats.'
			}]
		},
		{
			title: 'What the logs established',
			blocks: [{
				type: 'paragraph',
				text: 'A reported success is a claim to test, not an answer. I followed the deployment through the management agent logs and checked the detection rules against the reported outcome. The deployment script returned exit code 0, but the expected completion markers were missing and the same file types still failed to open.'
			}]
		},
		{
			title: 'Handover to the package owner',
			blocks: [{
				type: 'paragraph',
				text: 'I documented the exit code, missing markers and failed functional test for the package owner. The script logic or a component it called needed further investigation. The available evidence did not establish the root cause or confirm a final repair, so I reported what it did and did not prove.'
			}]
		}
	]
};

export const endpointRemediationContent: HighlightContent = {
	title: 'Endpoint Remediation',
	titleId: 'endpoint-remediation-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'Endpoint remediation evidence',
	sections: [
		{
			title: 'Summary',
			blocks: [
				{
					type: 'paragraph',
					className: 'doc-summary',
					text: 'A major application migration failed. I built a remediation script for affected endpoints. The script passed the required approval process and was used in production for individual endpoint failures. Its results became evidence for the wider package and deployment-layer correction.'
				}
			]
		},
		{
			title: 'Starting Point',
			blocks: [
				{
					type: 'list',
					items: [
						'Earlier remediation work had provided a test device and a safe way to test endpoint changes.',
						'The failed migration raised a larger practical question: which failures could be fixed locally?',
						'A test account was requested so the application could be investigated without relying only on live user sessions.'
					]
				}
			]
		},
		{
			title: 'Investigation Setup',
			blocks: [
				{
					type: 'list',
					items: [
						'AI assistants, scripting and a code editor were used to work through the script logic, with each suggested change tested against observed behaviour before it stayed.',
						'Local application behavior was tested through uninstall, reinstall, safe local-data cleanup, and checks against what the application recreated.',
						'The investigation separated safe endpoint remediation from areas that needed to remain untouched.'
					]
				}
			]
		},
		{
			title: 'Script Development',
			blocks: [
				{
					type: 'list',
					items: [
						'The script refreshed safe local application state on affected endpoints.',
						'It corrected launch and profile-related failures where those failures were local to the endpoint.',
						'It also identified when a failure sat outside local application state.'
					]
				}
			]
		},
		{
			title: 'Approval and Production Use',
			blocks: [
				{
					type: 'list',
					items: [
						'The script was prepared for review and approval.',
						'It passed the required approval process.',
						'It was used in production for individual endpoint failures.'
					]
				}
			]
		},
		{
			title: 'What It Proved',
			blocks: [
				{
					type: 'list',
					items: [
						'The script fixed endpoint failures that would otherwise have required workaround or rollback.',
						'Its success and failure boundaries showed that the wider migration problem involved the package and deployment layer.',
						'The work turned live service-desk issues into evidence for a larger technical correction.'
					]
				}
			]
		}
	]
};

export const packageRedesignContent: HighlightContent = {
	title: 'Package Redesign',
	titleId: 'package-redesign-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'Package redesign evidence',
	sections: [
		{
			title: 'Summary',
			blocks: [
				{
					type: 'paragraph',
					className: 'doc-summary',
					text: 'The remediation script fixed individual endpoints. I used the results to identify a separate problem in the enterprise application installation package. I used AI-assisted coding to help repair the package and validated the repair on a test device.'
				}
			]
		},
		{
			title: 'Turning Point',
			blocks: [
				{
					type: 'list',
					items: [
						'The endpoint remediation script showed which failures could be corrected locally.',
						'The wider migration still needed a package-level answer.',
						'The work moved from individual endpoint recovery to investigation of the deployment package.'
					]
				}
			]
		},
		{
			title: 'Package Investigation',
			blocks: [
				{
					type: 'list',
					items: [
						'The endpoint remediation script worked when applied directly to affected machines.',
						'When packaged, the same fix failed because installation packaging conflicted with and overrode the script behavior.',
						'That failure showed there was no reliable pre-installation point where the endpoint script alone could correct the migration.',
						'The investigation therefore moved from packaging the script to redesigning the package path itself.'
					]
				}
			]
		},
		{
			title: 'Redesign Path',
			blocks: [
				{
					type: 'list',
					items: [
						'The endpoint script became evidence for what the package needed to handle.',
						'I mapped the package controls back to the failures I had observed.',
						'The redesign focused on reducing repeated endpoint recovery by correcting the deployment path.'
					]
				}
			]
		},
		{
			title: 'Review Surface',
			blocks: [
				{
					type: 'paragraph',
					text: 'I wrote the package redesign up as a folder of evidence rather than a set of notes. It held the design, the reasons for each choice, the supporting evidence and the deployment implications.'
				},
				{
					type: 'paragraph',
					text: 'A reviewer could open that folder, in an editor or with an AI assistant, ask a basic question such as “What is this?”, and follow the redesigned path, the reasons for it, the supporting evidence and what change review needed.'
				}
			]
		},
		{
			title: 'Validation',
			blocks: [
				{
					type: 'list',
					items: [
						'The redesigned package path was validated on a test device.',
						'The output was prepared for review and change submission.'
					]
				}
			]
		},
		{
			title: 'What It Proved',
			blocks: [
				{
					type: 'list',
					items: [
						'The work turned live support failures into a package redesign path.',
						'It showed a progression from service-desk investigation to deployment-level correction.',
						'It gave the migration problem a practical route beyond repeated endpoint recovery.'
					]
				}
			]
		}
	]
};

export const aiGovernanceContent: HighlightContent = {
	title: 'AI Governance',
	titleId: 'ai-governance-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'AI governance evidence',
	standfirst:
		'I use separate implementation and review tasks to check AI-generated work against its source.',
	highlightDetailText: true,
	sections: [
		{
			title: 'Independent AI agent coordination',
			id: 'agent-coordination-title',
			blocks: [
				{
					type: 'list',
					items: [
						'I assign portfolio changes to one AI agent and ask another to review the result against the source material.',
						'For each résumé, I check the text and single-page A4 layout, then compare the generated PDF with the copy in the website build.'
					]
				}
			]
		},
		{
			title: 'Checking a technical claim',
			id: 'natural-language-title',
			blocks: [{
				type: 'paragraph',
				text: 'When reviewing a project description, I check what each test established. For example, my endpoint script entered production for individual failures. The installation package I repaired was validated on a test device. I keep those results separate so the reader can see which change reached production.'
			}]
		},
		{
			title: 'How I coordinate agents in Eliora',
			id: 'eliora-governance-title',
			blocks: [
				{
					type: 'paragraph',
					text: 'Eliora is my independent AI coordination project. I keep the source records and agent instructions under version control and retain responsibility for approving changes.'
				},
				{
					type: 'list',
					items: [
						'I define the task, the files an agent may change and the checks required before I accept the work.',
						'I assign implementation and review to separate agents. The reviewer checks the proposed changes against the source records.',
						'For the project graph, I compare the generated relationships with their source definitions and check the test results before release.'
					]
				}
			]
		}
	]
};

export const websitePublicationContent: HighlightContent = {
	title: 'Website Publication',
	titleId: 'website-publication-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'Website publication evidence',
	sections: [
		{
			title: 'Three résumés from one set of records',
			blocks: [
				{
					type: 'paragraph',
					className: 'doc-summary',
					text: 'A service desk manager and a deployment engineer look for different evidence. I built this SvelteKit site so each reader can see relevant work first, while employment dates and qualifications stay consistent.'
				}
			]
		},
		{
			title: 'How the site works',
			blocks: [
				{
					type: 'list',
					items: [
						'I store the employment history, skills and project descriptions in TypeScript. Each résumé selects and orders the examples for its audience.',
						'A browser renders the print layout as a one-page A4 PDF. I check the text, page count and file against the copy in the website build.',
						'The build also produces a machine-readable profile in JSON. GitHub runs dependency checks, and Cloudflare Pages publishes the static site.'
					]
				}
			]
		},
		{
			title: 'Catching an outdated download',
			blocks: [
				{
					type: 'paragraph',
					text: 'After a release, the pages showed the new content but the original PDF links still served older files. I compared SHA-256 hashes, added a version to each download link and changed the cache settings. I then downloaded all three PDFs and confirmed that each matched its approved copy.'
				}
			]
		}
	]
};
