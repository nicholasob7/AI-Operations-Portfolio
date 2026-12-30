import {
	personProfile,
	personProfilePublicLinks
} from './person-profile';
import {
	projectionSelectionGuidanceById
} from './projection-guidance';
import {
	getActiveResumeProjections,
	getResumeProjectionById,
	getResumeProjectionBySlug,
	type ResumeProjection,
	type ResumeProjectionId
} from './resume-projections';
import {
	aiProcessCompactQualifications,
	aiProcessMethodLines,
	aiProcessProfessionalDevelopment,
	aiPortfolioDelivery,
	aiProcessSelfDirectedWork,
	aiProcessSummary,
	aiProcessWorkflowImprovement,
	itSupportCompactQualifications,
	itSupportCoreSkillLines,
	itSupportProfessionalSummary,
	itSupportRelevantExperience,
	itSupportServiceResponsibilities,
	bnzProcessEvidence,
	bnzTechnicalEvidence,
	resumeCurrentEmployment,
	resumeCurrentEmploymentRoleLine,
	resumeInitiativeMetadata,
	resumeNttProgressionBullet,
	resumePreviousEmployment,
	resumePreviousEmploymentRoleLine,
	technicalOperationsCompactQualifications,
	technicalOperationsCoreSkillLines,
	technicalOperationsScope,
	technicalOperationsSelectedDelivery,
	technicalOperationsSummary,
	technicalOperationsSupportingFoundation
} from './resume';

export type ResumeDocumentBlock =
	| {
			type: 'paragraphs';
			lines: string[];
	  }
	| {
			type: 'bullet_list';
			items: string[];
	  }
	| {
			type: 'experience_group';
			items: Array<{
				title: string;
				items: string[];
			}>;
	  };

export type ResumeDocumentSection = {
	id:
		| 'professional_summary'
		| 'key_terms'
		| 'selected_experience'
		| 'selected_evidence'
		| 'professional_development'
		| 'qualifications';
	title: string;
	blocks: ResumeDocumentBlock[];
};

export type ResumeDocumentContactItem = {
	id: string;
	label: string;
	value: string;
	href: string;
};

export type ResumeProjectionDocument = {
	projectionId: ResumeProjectionId;
	slug: string;
	htmlPath: string;
	pdfPath: string;
	pageTitle: string;
	heading: string;
	subheading: string;
	roleFamily: string;
	sectionOrder: ResumeDocumentSection['id'][];
	sections: ResumeDocumentSection[];
	contactItems: ResumeDocumentContactItem[];
};

// The web resume page renders every public link defined on the profile, in profile order.
// The PDF renderer prints the same links plus the location line, so both surfaces carry one set.
const resumeDocumentContactItems: ResumeDocumentContactItem[] = personProfilePublicLinks
	.map((item) => ({
		id: item.id,
		label: item.label,
		value: item.displayValue,
		href: item.href
	}));

const getProjectionOrThrow = (projectionId: ResumeProjectionId): ResumeProjection => {
	const projection = getResumeProjectionById(projectionId);
	if (!projection) {
		throw new Error(`Missing resume projection registry entry for "${projectionId}".`);
	}
	return projection;
};

const getRoleSubheading = (projectionId: ResumeProjectionId) => {
	const guidance = projectionSelectionGuidanceById[projectionId];
	return `${guidance.roleFamily} | ${personProfile.currentEmployment.role}`;
};

const buildEmploymentGroup = (bnzItems: string[], nttItems: string[]): ResumeDocumentBlock => ({
	type: 'experience_group',
	items: [
		{
			title: `${resumeCurrentEmploymentRoleLine} | ${resumeCurrentEmployment.period.display}`,
			items: bnzItems
		},
		{
			title: `${resumePreviousEmploymentRoleLine} | ${resumePreviousEmployment.period.display}`,
			items: [resumeNttProgressionBullet, ...nttItems]
		}
	]
});

const evidenceGroup = (items: Array<{ title: string; items: string[] }>): ResumeDocumentBlock => ({
	type: 'experience_group',
	items
});

const completedProjectHeading = `${resumeInitiativeMetadata.completed.label} — NTT DATA | ${resumeInitiativeMetadata.completed.period.display}`;

const buildItSupportDocument = (): ResumeProjectionDocument => {
	const projection = getProjectionOrThrow('it_support');

	return {
		projectionId: projection.id,
		slug: projection.slug,
		htmlPath: projection.htmlPath,
		pdfPath: projection.pdfPath,
		pageTitle: `${projection.label} Resume | ${personProfile.displayName}`,
		heading: `${personProfile.name} | ${projection.label}`,
		subheading: getRoleSubheading(projection.id),
		roleFamily: projection.roleFamily,
		sectionOrder: [
			'professional_summary',
			'selected_experience',
			'selected_evidence',
			'key_terms',
			'qualifications'
		],
		sections: [
			{
				id: 'professional_summary',
				title: 'Professional Summary',
				blocks: [{ type: 'paragraphs', lines: itSupportProfessionalSummary }]
			},
			{
				id: 'selected_experience',
				title: 'Professional Experience',
				blocks: [
					{
						type: 'experience_group',
						items: itSupportRelevantExperience.map((experience) => ({
							title: experience.titleWithPeriod,
							items: experience.items
						}))
					}
				]
			},
			{
				id: 'selected_evidence',
				title: 'Service Desk Responsibilities',
				blocks: [
					evidenceGroup([
						{ title: 'Privileged access and print queue — NTT DATA', items: itSupportServiceResponsibilities }
					])
				]
			},
			{
				id: 'key_terms',
				title: 'Skills',
				blocks: [{ type: 'bullet_list', items: itSupportCoreSkillLines }]
			},
			{
				id: 'qualifications',
				title: 'Education and Certifications',
				blocks: [{ type: 'bullet_list', items: itSupportCompactQualifications }]
			}
		],
		contactItems: resumeDocumentContactItems
	};
};

const buildTechnicalOperationsDocument = (): ResumeProjectionDocument => {
	const projection = getProjectionOrThrow('technical_operations');

	return {
		projectionId: projection.id,
		slug: projection.slug,
		htmlPath: projection.htmlPath,
		pdfPath: projection.pdfPath,
		pageTitle: `${projection.label} Resume | ${personProfile.displayName}`,
		heading: `${personProfile.name} | ${projection.label}`,
		subheading: getRoleSubheading(projection.id),
		roleFamily: projection.roleFamily,
		sectionOrder: [
			'professional_summary',
			'selected_evidence',
			'key_terms',
			'selected_experience',
			'qualifications'
		],
		sections: [
			{
				id: 'professional_summary',
				title: 'Professional Summary',
				blocks: [{ type: 'paragraphs', lines: technicalOperationsSummary }]
			},
			{
				id: 'selected_evidence',
				title: 'Technical Project',
				blocks: [
					evidenceGroup([
						{ title: completedProjectHeading, items: technicalOperationsSelectedDelivery }
					])
				]
			},
			{
				id: 'key_terms',
				title: 'Skills',
				blocks: [{ type: 'bullet_list', items: technicalOperationsCoreSkillLines }]
			},
			{
				id: 'selected_experience',
				title: 'Professional Experience',
				blocks: [
					buildEmploymentGroup(bnzTechnicalEvidence, [
						...technicalOperationsSupportingFoundation,
						...technicalOperationsScope
					])
				]
			},
			{
				id: 'qualifications',
				title: 'Education and Certifications',
				blocks: [{ type: 'bullet_list', items: technicalOperationsCompactQualifications }]
			}
		],
		contactItems: resumeDocumentContactItems
	};
};

const buildAiProcessDocument = (): ResumeProjectionDocument => {
	const projection = getProjectionOrThrow('ai_process');

	return {
		projectionId: projection.id,
		slug: projection.slug,
		htmlPath: projection.htmlPath,
		pdfPath: projection.pdfPath,
		pageTitle: `${projection.label} Resume | ${personProfile.displayName}`,
		heading: `${personProfile.name} | ${projection.label}`,
		subheading: getRoleSubheading(projection.id),
		roleFamily: projection.roleFamily,
		sectionOrder: [
			'professional_summary',
			'selected_evidence',
			'selected_experience',
			'key_terms',
			'professional_development',
			'qualifications'
		],
		sections: [
			{
				id: 'professional_summary',
				title: 'Professional Summary',
				blocks: [{ type: 'paragraphs', lines: aiProcessSummary }]
			},
			{
				id: 'selected_evidence',
				title: 'Independent Projects',
				blocks: [
					evidenceGroup([
						{ title: 'Eliora — Multi-agent coordination', items: aiProcessSelfDirectedWork },
						{ title: 'Website Publication', items: aiPortfolioDelivery }
					])
				]
			},
			{
				id: 'selected_experience',
				title: 'Professional Experience',
				blocks: [
					buildEmploymentGroup(bnzProcessEvidence, [
						...aiProcessWorkflowImprovement
					])
				]
			},
			{
				id: 'key_terms',
				title: 'Skills',
				blocks: [{ type: 'bullet_list', items: aiProcessMethodLines }]
			},
			{
				id: 'professional_development',
				title: 'Professional Development',
				blocks: [{ type: 'bullet_list', items: aiProcessProfessionalDevelopment }]
			},
			{
				id: 'qualifications',
				title: 'Education and Certifications',
				blocks: [{ type: 'bullet_list', items: aiProcessCompactQualifications }]
			}
		],
		contactItems: resumeDocumentContactItems
	};
};

export const resumeProjectionDocuments = [
	buildItSupportDocument(),
	buildTechnicalOperationsDocument(),
	buildAiProcessDocument()
] satisfies ResumeProjectionDocument[];

export const resumeProjectionDocumentById = Object.fromEntries(
	resumeProjectionDocuments.map((document) => [document.projectionId, document] as const)
) as Record<ResumeProjectionId, (typeof resumeProjectionDocuments)[number]>;

export const getResumeProjectionDocumentById = (projectionId: ResumeProjectionId) =>
	resumeProjectionDocumentById[projectionId];

export const getResumeProjectionDocumentBySlug = (slug: string) => {
	const projection = getResumeProjectionBySlug(slug);
	if (!projection) return null;
	return getResumeProjectionDocumentById(projection.id);
};

export const activeResumeProjectionDocumentSlugs = getActiveResumeProjections().map(
	(projection) => projection.slug
);
