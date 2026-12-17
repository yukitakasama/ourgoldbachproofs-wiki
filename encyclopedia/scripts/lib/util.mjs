// Shared helpers for the ourgoldbachproofs encyclopedia static builder.
// Zero dependencies; Node 24 built-ins only.

/** Escape text for safe insertion into HTML text or quoted attributes. */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escape a value for a double-quoted HTML attribute. */
export function escapeAttr(value) {
  return escapeHtml(value).replace(/\n/g, '&#10;');
}

/** Decode the small set of HTML entities our renderer and content may emit. */
export function decodeEntities(text) {
  return String(text ?? '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&');
}

/**
 * Strip inline Markdown and inline HTML so a heading can be turned into a
 * stable, readable anchor id or a plain-text TOC label.
 */
export function stripInlineMarkdown(text) {
  return decodeEntities(
    String(text ?? '')
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/`+([^`]*)`+/g, '$1')
      .replace(/<\/?[^>]+>/g, '')
      .replace(/\*\*|__|~~/g, '')
      .replace(/\*/g, '')
      .replace(/_(?=\s|$)|(?<=\s)_/g, '')
      .replace(/\s+/g, ' ')
  ).trim();
}

/**
 * Turn heading text into a readable, Unicode-friendly anchor id.
 * CJK characters are preserved; punctuation becomes a hyphen; whitespace is
 * collapsed. Empty results fall back to "section".
 */
export function slugifyHeading(text) {
  let slug = stripInlineMarkdown(text)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]+/gu, ' ')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!slug) slug = 'section';
  return slug;
}

/** Return a unique id for the given base, appending -2, -3, ... when needed. */
export function uniqueId(base, usedIds) {
  let id = base;
  let n = 2;
  while (usedIds.has(id)) {
    id = base + '-' + n;
    n += 1;
  }
  usedIds.add(id);
  return id;
}

/** Extract readable text from rendered HTML for search indexing and labels. */
export function plainTextFromHtml(html) {
  let text = String(html ?? '');
  text = text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<\/(?:p|div|section|article|li|h[1-6]|tr|blockquote|aside|header|footer|pre|figcaption|dd|dt)>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decodeEntities(text).replace(/\s+/g, ' ').trim();
}

/** Remove fenced code blocks from Markdown source (used by source checks). */
export function stripFencedCode(source) {
  const lines = String(source ?? '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let fence = null;
  for (const line of lines) {
    if (fence) {
      const close = line.match(/^ {0,3}(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
      out.push('');
      continue;
    }
    const open = line.match(/^ {0,3}(`{3,}|~{3,})\s*[\w+#.-]*\s*$/);
    if (open) {
      fence = open[1];
      out.push('');
      continue;
    }
    out.push(line);
  }
  return out.join('\n');
}

/** Count non-whitespace characters (CJK text has no spaces; this is a rough size metric). */
export function countNonSpaceChars(text) {
  return String(text ?? '').replace(/\s+/g, '').length;
}
