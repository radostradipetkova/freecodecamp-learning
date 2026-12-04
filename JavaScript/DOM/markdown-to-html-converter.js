// Browser-based practice lab: requires the provided HTML with
// #markdown-input, #html-output and #preview.
// The preview is intended for trusted local input only;
// sanitize generated HTML before using it with untrusted input.

const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let markdown = markdownInput.value;

  return markdown
    // Headings
    .replace(/^[ \t]*### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^[ \t]*## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^[ \t]*# (.+)$/gm, "<h1>$1</h1>")

    // Bold
    .replace(/\*\*(.+?)\*\*(?!\*)/g, "<strong>$1</strong>")
    .replace(/__(.+?)__(?!_)/g, "<strong>$1</strong>")

    // Italic
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/_(.+?)_/g, "<em>$1</em>")

    // Images
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">')

    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')

    // Blockquotes
    .replace(/^[ \t]*> (.+)$/gm, "<blockquote>$1</blockquote>")

    // Remove line breaks
    .replace(/\r?\n/g, "");
}

markdownInput.addEventListener("input", function () {
  const html = convertMarkdown();

  htmlOutput.textContent = html;
  preview.innerHTML = html;
});
