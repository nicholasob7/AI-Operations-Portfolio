<script lang="ts">
import { getHumanVisibleResumeProjections } from '#lib/content/resume-projections';

let { navigationReady = true, showIndex = false }: {
navigationReady?: boolean;
showIndex?: boolean;
} = $props();
const versions = getHumanVisibleResumeProjections();
</script>

<nav class="downloads" aria-label="One-page résumé downloads">
<div class="bar">
<strong>One-page résumés</strong>
{#if showIndex}
<a href="/resumes" aria-disabled={!navigationReady} tabindex={navigationReady ? undefined : -1}>Compare roles</a>
{/if}
</div>
<div class="files">
{#each versions as version}
<a href={version.pdfPath} target="_blank" rel="noopener noreferrer"
aria-disabled={!navigationReady} tabindex={navigationReady ? undefined : -1}>
{version.label} <span>PDF</span>
</a>
{/each}
</div>
</nav>

<style>
.downloads { width: min(100%, 66rem); margin-inline: auto; color: #edf5ff; }
.bar, .files a { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
.bar { margin-bottom: .6rem; }
.bar a { color: #a1ddff; text-underline-offset: .2em; }
.files { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .65rem; }
.files a { min-height: 3rem; padding: .55rem 1rem; box-sizing: border-box; border: 1px solid #667fa8;
border-radius: .85rem; color: inherit; background: linear-gradient(115deg, #213c62, #29234c); text-decoration: none; font-weight: 600; }
.files span { color: #91ebd0; font: 700 .76rem system-ui; letter-spacing: .08em; }
.files a:hover { border-color: #91ebd0; }
a:focus-visible { outline: 3px solid #91ebd0; outline-offset: 3px; }
a[aria-disabled="true"] { pointer-events: none; }
@media (max-width: 52rem) { .files { grid-template-columns: 1fr; gap: .4rem; } }
</style>
