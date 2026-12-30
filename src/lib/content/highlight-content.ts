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

export const authenticationRecoveryContent: HighlightContent = {
	title: 'Authentication Recovery',
	titleId: 'authentication-recovery-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'authentication recovery evidence',
	highlightDetailText: true,
	standfirst:
		'An enterprise application refused access after a password change. I traced the sign-in path, protected a working credential and restored access without a lockout.',
	sections: [
		{
			title: 'What happened',
			blocks: [
				{
					type: 'paragraph',
					text: 'After a password change, an enterprise application refused access. Windows sign-in restrictions, cached sign-in tickets and a corporate network status error appeared at the same time, so the fault could have been in the account, the device or the network.'
				}
			]
		},
		{
			title: 'What I checked',
			blocks: [
				{
					type: 'list',
					items: [
						'How the device was discovering its domain and which sign-in context it was holding.',
						'Cached sign-in tickets and the credential prompt presented by the application access gateway.',
						'The corporate network status reported at the same moment.'
					]
				}
			]
		},
		{
			title: 'What I left alone',
			blocks: [
				{
					type: 'paragraph',
					text: 'A working PIN was still accepted, so I did not test alternatives that risked a lockout and would have removed the remaining route into the account.'
				}
			]
		},
		{
			title: 'Outcome',
			blocks: [
				{
					type: 'paragraph',
					text: 'Corporate connectivity and sign-in tickets returned, and application access was restored with domain-format credentials and remembered credentials. Other sign-in outcomes were not confirmed, so I report only what was observed.'
				}
			]
		}
	]
};

export const multiUserDisruptionContent: HighlightContent = {
	title: 'Multi-User Disruption',
	titleId: 'multi-user-disruption-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'multi-user disruption evidence',
	highlightDetailText: true,
	standfirst:
		'Five of six people on one team reported the same application error. I reproduced it, ruled out the local fix and recommended a wider incident assessment.',
	sections: [
		{
			title: 'The reports',
			blocks: [
				{
					type: 'paragraph',
					text: 'People on the same team could not connect to an application, with errors at the secure connection layer. Five of the six members of the team reported it, and other users reported failures in different applications at the same time.'
				}
			]
		},
		{
			title: 'What I did',
			blocks: [
				{
					type: 'list',
					items: [
						'Reproduced the error rather than working from the description alone.',
						'Checked general connectivity and the status of the security client on the device.',
						'Ran the usual local remediation steps and recorded that they changed nothing.',
						'Compared the reports across users to judge how far the fault reached.'
					]
				}
			]
		},
		{
			title: 'What I concluded',
			blocks: [
				{
					type: 'paragraph',
					text: 'The shared pattern pointed to a common service rather than one laptop. I recommended a wider incident assessment and escalation instead of repeating the same endpoint work on each machine. The common root cause and the final restoration were not confirmed in the history available to me.'
				}
			]
		}
	]
};

export const remoteAccessRepairContent: HighlightContent = {
	title: 'Remote Access Repair',
	titleId: 'remote-access-repair-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'remote access repair evidence',
	highlightDetailText: true,
	standfirst:
		'A remote user could not start the security client that provides access to work services. I checked the device signals, then worked with endpoint specialists to get an approved repair package offered to the device.',
	sections: [
		{
			title: 'What happened',
			blocks: [
				{
					type: 'paragraph',
					text: 'A remote employee could not launch the security client required for access to work services.'
				}
			]
		},
		{
			title: 'What I checked',
			blocks: [
				{
					type: 'list',
					items: [
						'Device identity and how the device was enrolled.',
						'The one-time code behaviour during sign-in.',
						'Operating-system and device-management signals recorded on the machine.'
					]
				}
			]
		},
		{
			title: 'Working with specialists',
			blocks: [
				{
					type: 'paragraph',
					text: 'I handed the checks I had completed to the endpoint specialists and stayed with the case until an approved repair package was made available in the software portal. Installation and restart were recorded. The final working state was not confirmed in the history available to me.'
				}
			]
		}
	]
};

export const environmentComparisonContent: HighlightContent = {
	title: 'Environment Comparison',
	titleId: 'environment-comparison-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'environment comparison evidence',
	highlightDetailText: true,
	standfirst:
		'A replacement laptop could not connect to a database. I compared it against the machine that still worked and dropped my first hypothesis when the evidence contradicted it.',
	sections: [
		{
			title: 'What happened',
			blocks: [
				{
					type: 'paragraph',
					text: 'A database client on a replacement laptop failed to load the library it needed for a connection. The previous laptop still worked, which gave me a working reference to compare against.'
				}
			]
		},
		{
			title: 'What I compared',
			blocks: [
				{
					type: 'list',
					items: [
						'Runtime versions installed on both machines.',
						'Client installation paths and connection configuration.',
						'Which components the software catalogue offered to each machine.',
						'Evidence taken from the device that still worked.'
					]
				}
			]
		},
		{
			title: 'A hypothesis revised',
			blocks: [
				{
					type: 'paragraph',
					text: 'An early reading pointed at a missing client. Evidence from the working machine contradicted that, so I dropped the assumption and moved to the configuration differences between the two environments.'
				}
			]
		},
		{
			title: 'Outcome',
			blocks: [
				{
					type: 'paragraph',
					text: 'I documented the comparison and the configuration differences for the specialist owner. The final resolution was not confirmed in the history available to me.'
				}
			]
		}
	]
};

export const aiAssistedInvestigationContent: HighlightContent = {
	title: 'AI-Assisted Investigation',
	titleId: 'ai-assisted-investigation-title',
	eyebrow: 'Evidence Highlight',
	ariaLabel: 'AI-assisted investigation evidence',
	highlightDetailText: true,
	standfirst:
		'I use Microsoft 365 Copilot to retrieve earlier incidents, research technical detail and prepare incident notes, with prompts that keep confirmed facts separate from hypotheses.',
	sections: [
		{
			title: 'What I use it for',
			blocks: [
				{
					type: 'list',
					items: [
						'Retrieving earlier incidents and comparing them with the current symptoms.',
						'Technical research before a diagnostic decision.',
						'Preparing incident notes that leave completed work visible to the next reader.'
					]
				}
			]
		},
		{
			title: 'How I structure the prompts',
			blocks: [
				{
					type: 'paragraph',
					text: 'I keep confirmed facts, open questions and completed work in separate parts of the prompt, and I ask for one useful next step rather than a list of guesses. That keeps the answer tied to what is actually known about the device and the user.'
				}
			]
		},
		{
			title: 'What I have and have not done',
			blocks: [
				{
					type: 'paragraph',
					text: 'I have explored scheduled audits of earlier conversations, reusable investigation prompts, workflow checks and escalation criteria as design work. They are not deployed automation.'
				},
				{
					type: 'paragraph',
					text: 'I completed eight interactive advanced modules with 39 of 40 knowledge checks correct on the first attempt. That is a completed course, not an official certification.'
				}
			]
		}
	]
};
