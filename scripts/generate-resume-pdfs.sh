#!/usr/bin/env bash
# Regenerates the tailored one-page resume PDFs from the resume content modules.
# Usage: scripts/generate-resume-pdfs.sh [it_support|technical_operations|ai_process ...]
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
cd "$repo_root"

source "$script_dir/pdf-render-lib.sh"
browser_bin="$(resolve_chrome_bin)"

targets=("$@")
if [[ ${#targets[@]} -eq 0 ]]; then
	targets=(it_support technical_operations ai_process)
fi

declare -A pdf_paths=(
	[it_support]="static/resumes/Nicholas_OBrien_Resume_IT_Support.pdf"
	[technical_operations]="static/resumes/Nicholas_OBrien_Resume_Technical_Operations.pdf"
	[ai_process]="static/resumes/Nicholas_OBrien_Resume_AI_Process.pdf"
)

declare -A html_paths=(
	[it_support]="scripts/generated/resume-it-support-bw.html"
	[technical_operations]="scripts/generated/resume-technical-operations-bw.html"
	[ai_process]="scripts/generated/resume-ai-process-bw.html"
)

for projection in "${targets[@]}"; do
	if [[ -z "${pdf_paths[$projection]:-}" ]]; then
		echo "Unknown projection id: $projection" >&2
		exit 1
	fi
done

node --experimental-strip-types scripts/render-resume-pdf-html.mjs "${targets[@]}"

for projection in "${targets[@]}"; do
	html_file="${html_paths[$projection]}"
	pdf_file="${pdf_paths[$projection]}"
	generate_pdf "$browser_bin" "$repo_root/$html_file" "$repo_root/$pdf_file"
	echo "Generated $pdf_file"
done
