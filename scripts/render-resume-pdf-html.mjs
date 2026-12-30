// Renders the tailored resume projections to compact print HTML for PDF generation.
// Usage: node --experimental-strip-types scripts/render-resume-pdf-html.mjs [projection_id]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

registerHooks({
	resolve(specifier, context, nextResolve) {
		const isRelative = specifier.startsWith('./') || specifier.startsWith('../');
		const hasExtension = /\.[a-z0-9]+$/i.test(specifier);
		if (isRelative && !hasExtension && context.parentURL) {
			const candidate = new URL(`${specifier}.ts`, context.parentURL);
			if (existsSync(fileURLToPath(candidate))) {
				return nextResolve(candidate.href, context);
			}
		}
		return nextResolve(specifier, context);
	}
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const generatedDir = path.join(__dirname, 'generated');

const escapeHtml = (value) =>
	String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');

const { resumeProjectionDocuments } = await import('../src/lib/content/resume-documents.ts');
const {
	resumeContactEmail,
	resumeGitHubDisplay,
	resumeLinkedInProfileDisplay,
	resumeLocation,
	resumeTwitterProfileDisplay,
	resumeWebsiteDisplay
} = await import('../src/lib/content/resume.ts');
const { getResumeProjectionById } = await import('../src/lib/content/resume-projections.ts');

const renderBulletList = (items, className = 'bullet-list compact-list') => {
	const renderedItems = items.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n\t\t\t\t\t');
	return `<ul class="${className}">\n\t\t\t\t\t${renderedItems}\n\t\t\t\t</ul>`;
};

const renderParagraphList = (items, className = 'summary-paragraphs') =>
	items.map((item) => `<p class="${className}">${escapeHtml(item)}</p>`).join('\n\t\t\t');

const renderBlock = (block) => {
	if (block.type === 'paragraphs') return renderParagraphList(block.lines);
	if (block.type === 'bullet_list') return renderBulletList(block.items);

	return block.items
		.map(
			(group) => `<section class="subsection compact-subsection progression-stage">
\t\t\t\t\t<h3>${escapeHtml(group.title)}</h3>
\t\t\t\t\t${renderBulletList(group.items)}
\t\t\t\t</section>`
		)
		.join('\n\n\t\t\t');
};

const renderSection = (section) => `<section class="section compact-section">
\t\t\t<h2>${escapeHtml(section.title)}</h2>
\t\t\t${section.blocks.map(renderBlock).join('\n\t\t\t')}
\t\t</section>`;

const renderDocumentHtml = (document) => {
	const projection = getResumeProjectionById(document.projectionId);
	const label = projection ? projection.label : document.projectionId;

	return `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<title>Nicholas Francis O'Brien - ${escapeHtml(label)} Resume</title>
	<link rel="stylesheet" href="../resume-bw.css" />
</head>
<body>
		<main class="resume resume-compact-${escapeHtml(document.slug)}">
		<header class="hero section">
			<h1>Nicholas Francis O'Brien</h1>
			<p class="hero-line hero-focus">${escapeHtml(document.subheading)}</p>
			<div class="contact-block" aria-label="Contact details">
				<p><strong>Location:</strong> ${escapeHtml(resumeLocation)}</p>
				<p><strong>Email:</strong> ${escapeHtml(resumeContactEmail)}</p>
				<p><strong>Website:</strong> ${escapeHtml(resumeWebsiteDisplay)}</p>
				<p><strong>LinkedIn:</strong> ${escapeHtml(resumeLinkedInProfileDisplay)}</p>
				<p><strong>GitHub:</strong> ${escapeHtml(resumeGitHubDisplay)}</p>
				<p><strong>X:</strong> ${escapeHtml(resumeTwitterProfileDisplay)}</p>
			</div>
		</header>

		${document.sections.map(renderSection).join('\n\n\t\t')}
	</main>
</body>
</html>
`;
};

const requested = process.argv.slice(2);
const documents = requested.length
	? resumeProjectionDocuments.filter((document) => requested.includes(document.projectionId))
	: resumeProjectionDocuments;

if (documents.length === 0) {
	throw new Error(
		`Unknown resume projection id "${requested.join(', ')}". Expected one of: ${resumeProjectionDocuments
			.map((document) => document.projectionId)
			.join(', ')}`
	);
}

mkdirSync(generatedDir, { recursive: true });

for (const document of documents) {
	const outputPath = path.join(generatedDir, `resume-${document.slug}-bw.html`);
	writeFileSync(outputPath, renderDocumentHtml(document));
	console.log(`Wrote ${path.relative(process.cwd(), outputPath)}`);
}
