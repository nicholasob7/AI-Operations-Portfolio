import {
	qualifications,
	resumeContactEmail,
	resumeCurrentEmployment,
	resumePreviousEmployment,
	resumeGitHubDisplay,
	resumeGitHubUrl,
	resumeLinkedInProfileDisplay,
	resumeLinkedInProfileUrl,
	resumeLocation,
	resumeTwitterProfileDisplay,
	resumeTwitterProfileUrl,
	resumeWebsiteDisplay,
	resumeWebsiteUrl
} from './resume';
import type { PersonProfile, PublicLink } from './types';

export const personProfilePublicLinks = [
	{
		id: 'email',
		label: 'Email',
		displayValue: resumeContactEmail,
		href: `mailto:${resumeContactEmail}`,
		copyValue: resumeContactEmail
	},
	{
		id: 'website',
		label: 'Website',
		displayValue: resumeWebsiteDisplay,
		href: resumeWebsiteUrl,
		copyValue: resumeWebsiteUrl
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		displayValue: resumeLinkedInProfileDisplay,
		href: resumeLinkedInProfileUrl,
		copyValue: resumeLinkedInProfileUrl
	},
	{
		id: 'github',
		label: 'GitHub',
		displayValue: resumeGitHubDisplay,
		href: resumeGitHubUrl,
		copyValue: resumeGitHubUrl
	},
	{
		id: 'twitter',
		label: 'X',
		displayValue: resumeTwitterProfileDisplay,
		href: resumeTwitterProfileUrl,
		copyValue: resumeTwitterProfileUrl
	}
] satisfies PublicLink[];

export const personProfile = {
	id: 'nicholas_obrien',
	name: "Nicholas Francis O'Brien",
	displayName: "Nicko O'Brien",
	location: resumeLocation,
	headline: 'AI-Forward IT Operations and Process Improvement',
	summary: [
		'Service Desk Engineer at BNZ with enterprise support experience since November 2022.',
		'At NTT DATA, used AI-assisted research and PowerShell scripting to resolve individual endpoint failures in production.',
		'Independent projects include coordinating AI agents to implement and review portfolio changes.'
	],
	publicLinks: personProfilePublicLinks,
	currentEmployment: resumeCurrentEmployment,
	previousEmployment: resumePreviousEmployment,
	qualifications,
	publicationNote:
		'This profile is the approved static publication surface for professional profile data, evidence nodes, projection metadata, and published PDF artifacts.'
} satisfies PersonProfile;
