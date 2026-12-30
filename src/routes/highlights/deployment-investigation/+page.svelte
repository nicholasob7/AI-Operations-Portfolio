<script lang="ts">
	import HighlightContentPage from '#lib/components/HighlightContentPage.svelte';
	import { deploymentInvestigationContent } from '#lib/content/highlight-content';
	import { resolveEntrySurface } from '#lib/entry-surfaces';
	import type { DestinationAction } from '#lib/components/DestinationActions.svelte';

	const deploymentInvestigationEntrySurface = resolveEntrySurface('deploymentInvestigation');
	const deploymentInvestigationTitle = "Deployment Investigation | Nicko O'Brien";
	const deploymentInvestigationDescription =
		'How I followed the evidence from a reported success to a failed functional test, and documented what it did and did not prove.';

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'auto' });
	};

	const deploymentInvestigationActions = [
		{
			id: 'highlights',
			label: 'Highlights',
			type: 'link',
			href: '/highlights',
			preload: true
		},
		{
			id: 'home',
			label: 'Home',
			type: 'link',
			href: '/',
			preload: true
		},
		{
			id: 'top',
			label: 'Top',
			type: 'button',
			onclick: scrollToTop
		}
	] satisfies DestinationAction[];

</script>

<svelte:head>
	<title>{deploymentInvestigationTitle}</title>
	<meta name="description" content={deploymentInvestigationDescription} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={deploymentInvestigationTitle} />
	<meta property="og:description" content={deploymentInvestigationDescription} />
	<meta property="og:site_name" content="Nicko O'Brien" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={deploymentInvestigationTitle} />
	<meta name="twitter:description" content={deploymentInvestigationDescription} />
</svelte:head>

<HighlightContentPage
	actions={deploymentInvestigationActions}
	detail={deploymentInvestigationContent}
	entrySurface={deploymentInvestigationEntrySurface}
	panelId="deployment-investigation-actions"
/>
