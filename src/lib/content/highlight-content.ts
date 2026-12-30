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
						'Package controls were mapped back to observed failure behavior.',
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
					text: 'The package redesign was structured as an agent-readable evidence directory rather than a loose set of notes or chat output. The directory preserved the package design, justifications, supporting evidence, deployment implications, and review-relevant information in a form another reviewer could open and interrogate with their preferred AI assistant.'
				},
				{
					type: 'paragraph',
					text: 'The result was a transferable review surface: a reviewer could open the working directory, whether through an editor, Codex, or another agent-assisted environment, ask a basic question such as “What is this?”, and be guided through the redesigned package path, the reasons for it, the evidence supporting it, and the information needed for change review.'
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
			title: 'Static publication surface',
			blocks: [
				{
					type: 'paragraph',
					className: 'doc-summary',
					text: 'The website is a static professional publication surface. It publishes selected public profile, resume, evidence, and machine-readable material without relying on a live application backend.'
				},
				{
					type: 'list',
					items: [
						'Built as pre-rendered static output rather than a server-rendered runtime.',
						'Public pages render from committed source content and static assets.',
						'Deployment headers define browser-facing security and cache behaviour.',
						'Each major human route declares page identity and social preview metadata.',
						'Generated public files can be served without a dynamic application server.'
					]
				}
			]
		},
		{
			title: 'Public route system',
			blocks: [
				{
					type: 'paragraph',
					text: 'The public site is organized around a small set of intentional entry routes for human readers and machine readers.'
				},
				{
					type: 'list',
					items: [
						'The homepage introduces the profile, public links, resume entry point, highlights entry point, and canonical JSON pointer.',
						'/resumes lists the active role-specific resume projections.',
						'Resume detail routes publish the HTML versions for each active projection.',
						'/highlights lists the public evidence highlight routes.',
						'Highlight detail routes publish bounded evidence pages, including this Website Publication page.',
						'/canonical.json, /llms.txt, /sitemap.xml, and robots.txt provide public machine-readable and discovery surfaces.'
					]
				}
			]
		},
		{
			title: 'Resume projection surface',
			blocks: [
				{
					type: 'paragraph',
					text: 'The active resume surface is projection-based. It publishes three reviewed role-specific resume paths from the same public profile and evidence model.'
				},
				{
					type: 'list',
					items: [
						'The three active public projections are IT Support, Technical Operations, and AI / Process Improvement.',
						'Each projection has a human-readable HTML detail route linked from /resumes.',
						'Each projection also has a reviewed static PDF artifact under /resumes.',
						'The resume index opens PDFs in a new tab; resume detail pages expose a Save PDF action using the browser download attribute.',
						'Unknown or inactive resume projection slugs resolve to a not-found state rather than a generated resume.'
					]
				}
			]
		},
		{
			title: 'Machine-readable surfaces',
			blocks: [
				{
					type: 'paragraph',
					text: '/canonical.json is the authoritative structured public surface. It is generated from build-time content modules and exposes selected public profile, practice, evidence, resume projection, artifact, and publication-boundary data.'
				},
				{
					type: 'list',
					items: [
						'Machine readers are directed to start with resume_projection_index.',
						'The canonical payload declares active projection metadata, HTML routes, PDF artifact paths, evidence relationships, and publication boundary notes.',
						'/llms.txt points machine readers to /canonical.json and summarizes the intended reading path.',
						'/sitemap.xml lists intentionally exposed public routes and PDF artifacts.',
						'robots.txt allows crawling and points crawlers to the sitemap and canonical JSON surface.'
					]
				}
			]
		},
		{
			title: 'Portrait entry behaviour',
			blocks: [
				{
					type: 'paragraph',
					text: 'Portrait entry behaviour is visual navigation state. It is not application loading, resume generation, or data fetching.'
				},
				{
					type: 'list',
					items: [
						'Portrait images are attached to selected entry surfaces, including the homepage, resume area, and highlight detail pages.',
						'The visual fade state is tracked separately from interaction readiness.',
						'Controls can become available before the portrait fade has fully completed.',
						'Reduced-motion preference skips the long fade path.',
						'Resume-area navigation suppresses repeated automatic portrait intros while moving between active resume pages.'
					]
				}
			]
		},
		{
			title: 'Floating actions and accessibility',
			blocks: [
				{
					type: 'paragraph',
					text: 'Floating actions are simple action lists for route navigation, top-of-page actions, and PDF access. They are not clipboard controls or complex menu widgets.'
				},
				{
					type: 'list',
					items: [
						'The Actions trigger opens a grouped list of links or buttons.',
						'Opening the list moves focus to the first available action.',
						'Escape closes the list and returns focus to the trigger.',
						'Button actions close the list after running.',
						'Link actions close the list and may carry portrait handoff state for supported home navigation.'
					]
				}
			]
		},
		{
			title: 'Publication boundary',
			blocks: [
				{
					type: 'paragraph',
					text: 'This website publishes reviewed public material. It does not expose private development state, old project routes, or runtime resume generation.'
				},
				{
					type: 'list',
					items: [
						'The public model is bounded to selected professional profile, evidence, projection metadata, and artifact data.',
						'Runtime job-description ingestion and bespoke resume generation are not supported by this site.',
						'Only reviewed committed PDF artifacts are published from this repository.',
						'Retired or unknown public links fall back to the current not-found page and active entry points.',
						'Future generation systems, if used, are separate from this static publication surface.'
					]
				}
			]
		}
	]
};
