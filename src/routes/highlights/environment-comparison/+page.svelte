<script lang="ts">
	import HighlightContentPage from '#lib/components/HighlightContentPage.svelte';
	import { environmentComparisonContent } from '#lib/content/highlight-content';
	import { resolveEntrySurface } from '#lib/entry-surfaces';
	import type { DestinationAction } from '#lib/components/DestinationActions.svelte';

	const environmentComparisonEntrySurface = resolveEntrySurface('environmentComparison');
	const environmentComparisonTitle = "Environment Comparison | Nicko O'Brien";
	const environmentComparisonDescription =
		'How I compared a failed replacement laptop against the working device and revised my first hypothesis when the evidence contradicted it.';

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'auto' });
	};

	const environmentComparisonActions = [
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
	<title>{environmentComparisonTitle}</title>
	<meta name="description" content={environmentComparisonDescription} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={environmentComparisonTitle} />
	<meta property="og:description" content={environmentComparisonDescription} />
	<meta property="og:site_name" content="Nicko O'Brien" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={environmentComparisonTitle} />
	<meta name="twitter:description" content={environmentComparisonDescription} />
</svelte:head>

<HighlightContentPage
	actions={environmentComparisonActions}
	detail={environmentComparisonContent}
	entrySurface={environmentComparisonEntrySurface}
	panelId="environment-comparison-actions"
/>
