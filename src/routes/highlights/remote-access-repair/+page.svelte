<script lang="ts">
	import HighlightContentPage from '#lib/components/HighlightContentPage.svelte';
	import { remoteAccessRepairContent } from '#lib/content/highlight-content';
	import { resolveEntrySurface } from '#lib/entry-surfaces';
	import type { DestinationAction } from '#lib/components/DestinationActions.svelte';

	const remoteAccessRepairEntrySurface = resolveEntrySurface('remoteAccessRepair');
	const remoteAccessRepairTitle = "Remote Access Repair | Nicko O'Brien";
	const remoteAccessRepairDescription =
		'How I checked device and sign-in signals, then worked with endpoint specialists to get an approved repair package offered to a device.';

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'auto' });
	};

	const remoteAccessRepairActions = [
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
	<title>{remoteAccessRepairTitle}</title>
	<meta name="description" content={remoteAccessRepairDescription} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={remoteAccessRepairTitle} />
	<meta property="og:description" content={remoteAccessRepairDescription} />
	<meta property="og:site_name" content="Nicko O'Brien" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={remoteAccessRepairTitle} />
	<meta name="twitter:description" content={remoteAccessRepairDescription} />
</svelte:head>

<HighlightContentPage
	actions={remoteAccessRepairActions}
	detail={remoteAccessRepairContent}
	entrySurface={remoteAccessRepairEntrySurface}
	panelId="remote-access-repair-actions"
/>
