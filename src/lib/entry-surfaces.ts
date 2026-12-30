export type EntryMode = 'portrait' | 'none';

type PathSurface = {
	path: string;
	mode: EntryMode;
	image?: string;
	canonicalUrl: string;
};

export const entrySurfaces = {
	home: {
		path: '/',
		mode: 'portrait',
		image: '/images/homepage-portrait.jpg',
		canonicalUrl: '/'
	},
	resume: {
		path: '/resumes',
		mode: 'portrait',
		image: '/images/resumes-portrait.jpg',
		canonicalUrl: '/resumes'
	},
	resumeItSupport: {
		path: '/resumes/it-support',
		mode: 'portrait',
		image: '/images/resumes-portrait.jpg',
		canonicalUrl: '/resumes/it-support'
	},
	resumeTechnicalOperations: {
		path: '/resumes/technical-operations',
		mode: 'portrait',
		image: '/images/resumes-portrait.jpg',
		canonicalUrl: '/resumes/technical-operations'
	},
	resumeAiProcess: {
		path: '/resumes/ai-process',
		mode: 'portrait',
		image: '/images/resumes-portrait.jpg',
		canonicalUrl: '/resumes/ai-process'
	},
	deploymentInvestigation: {
		path: '/highlights/deployment-investigation',
		mode: 'portrait',
		image: '/images/spring-snow.jpg',
		canonicalUrl: '/highlights/deployment-investigation'
	},
	endpointRemediation: {
		path: '/highlights/endpoint-remediation',
		mode: 'portrait',
		image: '/images/spring-snow.jpg',
		canonicalUrl: '/highlights/endpoint-remediation'
	},
	packageRedesign: {
		path: '/highlights/package-redesign',
		mode: 'portrait',
		image: '/images/sun-snow-mountain.jpg',
		canonicalUrl: '/highlights/package-redesign'
	},
	authenticationRecovery: {
		path: '/highlights/authentication-recovery',
		mode: 'portrait',
		image: '/images/spring-snow.jpg',
		canonicalUrl: '/highlights/authentication-recovery'
	},
	multiUserDisruption: {
		path: '/highlights/multi-user-disruption',
		mode: 'portrait',
		image: '/images/sun-snow-mountain.jpg',
		canonicalUrl: '/highlights/multi-user-disruption'
	},
	remoteAccessRepair: {
		path: '/highlights/remote-access-repair',
		mode: 'portrait',
		image: '/images/mountain-square.jpg',
		canonicalUrl: '/highlights/remote-access-repair'
	},
	environmentComparison: {
		path: '/highlights/environment-comparison',
		mode: 'portrait',
		image: '/images/sun-snow-mountain.jpg',
		canonicalUrl: '/highlights/environment-comparison'
	},
	aiAssistedInvestigation: {
		path: '/highlights/ai-assisted-investigation',
		mode: 'portrait',
		image: '/images/mountain-square.jpg',
		canonicalUrl: '/highlights/ai-assisted-investigation'
	},
	aiGovernance: {
		path: '/highlights/ai-governance',
		mode: 'portrait',
		image: '/images/mountain-square.jpg',
		canonicalUrl: '/highlights/ai-governance'
	},
	websitePublication: {
		path: '/highlights/website-publication',
		mode: 'portrait',
		image: '/images/StClair-Sunrise.jpg',
		canonicalUrl: '/highlights/website-publication'
	}
} as const satisfies Record<string, PathSurface>;

export type EntrySurfaceKey = keyof typeof entrySurfaces;
export type EntrySurface = (typeof entrySurfaces)[EntrySurfaceKey];

export const resolveEntrySurface = <T extends EntrySurfaceKey>(key: T) => entrySurfaces[key];

export const isPortraitEntry = (surface: EntrySurface) => surface.mode === 'portrait' && !!surface.image;

export const getEntryImage = (surface: EntrySurface) =>
	'image' in surface ? surface.image ?? null : null;

export const getCanonicalUrl = (surface: EntrySurface) => surface.canonicalUrl;
