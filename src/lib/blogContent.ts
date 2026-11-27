import { marked } from "marked";

// Imported HTML stays verbatim apart from the existing heading/list classes.
// Markdown uses the same classes, with full heading, emphasis and list support.
function styleHtml(html: string) {
  return html
    .replace(/<h2>/g, '<h2 class="text-2xl font-bold mt-8 mb-3">')
    .replace(/<h3>/g, '<h3 class="text-xl font-bold mt-6 mb-2">')
    .replace(/<ul>/g, '<ul class="list-disc pl-6 space-y-1 my-4">');
}

export function renderBlogContent(content: string): string {
  if (content.trimStart().startsWith("<")) return styleHtml(content);
  // Article titles already have an H1; retain the old H1-to-H2 treatment.
  const markdown = content
    .replace(/^# /gm, "## ")
    // Older posts mix raw tables/headings with markdown without a blank line.
    // End those HTML blocks so the following markdown is parsed normally.
    .replace(/(<\/(?:table|h[1-6]|div|p|ul|ol|blockquote)>)[ \t]*\r?\n(?=\S)/gi, "$1\n\n");
  return styleHtml(marked.parse(markdown, { async: false }));
}