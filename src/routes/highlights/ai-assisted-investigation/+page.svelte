<script lang="ts">
	import HighlightContentPage from '#lib/components/HighlightContentPage.svelte';
	import { aiAssistedInvestigationContent } from '#lib/content/highlight-content';
	import { resolveEntrySurface } from '#lib/entry-surfaces';
	import type { DestinationAction } from '#lib/components/DestinationActions.svelte';

	const aiAssistedInvestigationEntrySurface = resolveEntrySurface('aiAssistedInvestigation');
	const aiAssistedInvestigationTitle = "AI-Assisted Investigation | Nicko O'Brien";
	const aiAssistedInvestigationDescription =
		'How I use Microsoft 365 Copilot for earlier-incident searches, technical research and incident notes, keeping confirmed facts separate from hypotheses.';

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'auto' });
	};

	const aiAssistedInvestigationActions = [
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
	<title>{aiAssistedInvestigationTitle}</title>
	<meta name="description" content={aiAssistedInvestigationDescription} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={aiAssistedInvestigationTitle} />
	<meta property="og:description" content={aiAssistedInvestigationDescription} />
	<meta property="og:site_name" content="Nicko O'Brien" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={aiAssistedInvestigationTitle} />
	<meta name="twitter:description" content={aiAssistedInvestigationDescription} />
</svelte:head>

<HighlightContentPage
	actions={aiAssistedInvestigationActions}
	detail={aiAssistedInvestigationContent}
	entrySurface={aiAssistedInvestigationEntrySurface}
	panelId="ai-assisted-investigation-actions"
/>
