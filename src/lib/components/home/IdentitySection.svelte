<script lang="ts">
	import { personProfilePublicLinks } from '#lib/content/person-profile';

	type Props = {
		navigationReady: boolean;
	};

	let { navigationReady }: Props = $props();
</script>

<section id="hero-head" class="identity-section" tabindex="-1">
	<div class="identity-aurora-stack" aria-hidden="true">
		<div class="identity-aurora-frame identity-aurora-frame-1"></div>
		<div class="identity-aurora-frame identity-aurora-frame-2"></div>
		<div class="identity-aurora-frame identity-aurora-frame-3"></div>
		<div class="identity-aurora-frame identity-aurora-frame-4"></div>
	</div>
	<div class="section-flow">
		<div class="identity-heading">
			<h1>Nicko O'Brien</h1>
<p class="specialties">Enterprise IT support · Deployment diagnostics · AI workflow design</p>
		</div>
		<ul class="identity-links" aria-label="Public links">
			{#each personProfilePublicLinks.filter((item) => item.id !== 'website') as item (item.id)}
				<li>
					<a
						aria-disabled={!navigationReady}
						class={['identity-link', { 'interaction-disabled': !navigationReady }]}
						href={item.href}
						rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
						target={item.id === 'email' ? undefined : '_blank'}
						tabindex={navigationReady ? undefined : -1}
					>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
.specialties { text-align: center; color: #cfe6ff; line-height: 1.45; margin: .45rem auto 0; max-width: 48rem; text-wrap: balance; }
</style>
