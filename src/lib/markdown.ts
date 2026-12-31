// Converts the subset of Markdown documented in README.md. Raw HTML is escaped.

const BLOCK_START = /^(```|#{2,3} |- |\d+\. |>)/;

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function inline(text: string): string {
  // Code spans and link URLs are set aside so later rules cannot rewrite them
  const held: string[] = [];
  const hold = (html: string) => `\u0000${held.push(html) - 1}\u0000`;

  return escapeHtml(text)
    .replace(/`([^`]+)`/g, (_, code: string) => hold(`<code>${code}</code>`))
    .replace(
      /\[([^\]]+)\]\(((?:https?:|mailto:|\/|#)[^)\s]*)\)/g,
      (_, label: string, url: string) => `${hold(`<a href="${url}">`)}${label}</a>`,
    )
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\u0000(\d+)\u0000/g, (_, index: string) => held[Number(index)]);
}

export function markdownToHtml(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const html: string[] = [];
  let i = 0;

  // Consumes consecutive matching lines and returns the text captured from each
  const take = (pattern: RegExp) => {
    const taken: string[] = [];
    let match: RegExpMatchArray | null;
    while (i < lines.length && (match = lines[i].match(pattern))) {
      taken.push(match[1]);
      i++;
    }
    return taken;
  };
  const list = (tag: "ul" | "ol", items: string[]) =>
    `<${tag}>${items.map((item) => `<li>${inline(item)}</li>`).join("")}</${tag}>`;

  while (i < lines.length) {
    const line = lines[i];
    const heading = line.match(/^(#{2,3}) (.*)$/);

    if (!line.trim()) {
      i++;
    } else if (line.startsWith("```")) {
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) code.push(lines[i]);
      i++;
      html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
    } else if (heading) {
      const level = heading[1].length;
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      i++;
    } else if (line.startsWith("- ")) {
      html.push(list("ul", take(/^- (.*)$/)));
    } else if (/^\d+\. /.test(line)) {
      html.push(list("ol", take(/^\d+\. (.*)$/)));
    } else if (line.startsWith(">")) {
      html.push(`<blockquote><p>${inline(take(/^> ?(.*)$/).join(" "))}</p></blockquote>`);
    } else {
      const paragraph = [line];
      for (i++; i < lines.length && lines[i].trim() && !BLOCK_START.test(lines[i]); i++) paragraph.push(lines[i]);
      html.push(`<p>${inline(paragraph.join(" "))}</p>`);
    }
  }

  return html.join("\n");
}
