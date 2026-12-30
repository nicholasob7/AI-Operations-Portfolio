<script lang="ts">
	import HighlightContentPage from '#lib/components/HighlightContentPage.svelte';
	import { multiUserDisruptionContent } from '#lib/content/highlight-content';
	import { resolveEntrySurface } from '#lib/entry-surfaces';
	import type { DestinationAction } from '#lib/components/DestinationActions.svelte';

	const multiUserDisruptionEntrySurface = resolveEntrySurface('multiUserDisruption');
	const multiUserDisruptionTitle = "Multi-User Disruption | Nicko O'Brien";
	const multiUserDisruptionDescription =
		'How I reproduced a shared application error, recorded the failed local fix and recommended a wider incident assessment.';

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'auto' });
	};

	const multiUserDisruptionActions = [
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
	<title>{multiUserDisruptionTitle}</title>
	<meta name="description" content={multiUserDisruptionDescription} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={multiUserDisruptionTitle} />
	<meta property="og:description" content={multiUserDisruptionDescription} />
	<meta property="og:site_name" content="Nicko O'Brien" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={multiUserDisruptionTitle} />
	<meta name="twitter:description" content={multiUserDisruptionDescription} />
</svelte:head>

<HighlightContentPage
	actions={multiUserDisruptionActions}
	detail={multiUserDisruptionContent}
	entrySurface={multiUserDisruptionEntrySurface}
	panelId="multi-user-disruption-actions"
/>
