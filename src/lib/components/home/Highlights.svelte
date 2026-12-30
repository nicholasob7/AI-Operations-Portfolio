<script lang="ts">
	import HomeInnerPanel from '#lib/components/home/HomeInnerPanel.svelte';
	import {
		highlightsIndexRoute,
		homepageHighlightsGatewayCopy
	} from '#lib/content/highlights';

	type Props = {
		navigationReady: boolean;
	};

	let { navigationReady }: Props = $props();
</script>

<section class="card" aria-labelledby="highlights-head">
	<div class="section-flow">
		<h2 id="highlights-head" tabindex="-1">Selected work</h2>
		<HomeInnerPanel>
			<p>{homepageHighlightsGatewayCopy}</p>
			<a
				aria-disabled={!navigationReady}
				class={['cta cta-resume highlights-cta', { 'interaction-disabled': !navigationReady }]}
				href={highlightsIndexRoute}
				tabindex={navigationReady ? undefined : -1}
			>
				View examples
			</a>
		</HomeInnerPanel>
	</div>
</section>
