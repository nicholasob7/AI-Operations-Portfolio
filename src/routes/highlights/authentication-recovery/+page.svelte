<script lang="ts">
	import HighlightContentPage from '#lib/components/HighlightContentPage.svelte';
	import { authenticationRecoveryContent } from '#lib/content/highlight-content';
	import { resolveEntrySurface } from '#lib/entry-surfaces';
	import type { DestinationAction } from '#lib/components/DestinationActions.svelte';

	const authenticationRecoveryEntrySurface = resolveEntrySurface('authenticationRecovery');
	const authenticationRecoveryTitle = "Authentication Recovery | Nicko O'Brien";
	const authenticationRecoveryDescription =
		'How I traced a failed sign-in path after a password change, protected a working credential and restored access without a lockout.';

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'auto' });
	};

	const authenticationRecoveryActions = [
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
	<title>{authenticationRecoveryTitle}</title>
	<meta name="description" content={authenticationRecoveryDescription} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={authenticationRecoveryTitle} />
	<meta property="og:description" content={authenticationRecoveryDescription} />
	<meta property="og:site_name" content="Nicko O'Brien" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={authenticationRecoveryTitle} />
	<meta name="twitter:description" content={authenticationRecoveryDescription} />
</svelte:head>

<HighlightContentPage
	actions={authenticationRecoveryActions}
	detail={authenticationRecoveryContent}
	entrySurface={authenticationRecoveryEntrySurface}
	panelId="authentication-recovery-actions"
/>
