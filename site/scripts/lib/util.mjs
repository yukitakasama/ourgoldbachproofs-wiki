// Small shared helpers used by the build, template and check scripts.
// NOTE: generated site has no backtick/template-literal syntax in this file on purpose
// (it is authored via a raw template); keep it plain ES modules.

export function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}

export const escapeAttr = escapeHtml;

// Turn heading text into a stable, readable id. Keeps CJK characters.
export function slugifyHeading(text) {
  const base = String(text || '')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[\x60*_~]+/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'section';
}

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: ' ',
  hellip: '…', mdash: '—', ndash: '–', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
  middot: '·', copy: '©', reg: '®', trade: '™', times: '×', divide: '÷', rarr: '→',
  larr: '←', harr: '↔', uarr: '↑', darr: '↓', check: '✓', bull: '•', deg: '°',
  sect: '§', para: '¶', laquo: '«', raquo: '»', thinsp: ' ', zwj: '', zwnj: ''
};

export function decodeEntities(input) {
  return String(input == null ? '' : input).replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z][a-zA-Z0-9]+);/g, function (match, body) {
    if (body.charAt(0) === '#') {
      const hex = body.charAt(1).toLowerCase() === 'x';
      const code = parseInt(hex ? body.slice(2) : body.slice(1), hex ? 16 : 10);
      if (Number.isFinite(code) && code > 0 && code <= 0x10ffff) {
        try { return String.fromCodePoint(code); } catch (err) { return match; }
      }
      return match;
    }
    const named = NAMED_ENTITIES[body.toLowerCase()];
    return named === undefined ? match : named;
  });
}

// Extract readable plain text from rendered article HTML (used for the search index,
// word counts and fallback summaries).
export function htmlToText(html) {
  let s = String(html || '');
  s = s.replace(/<a class="header-anchor"[^>]*>#<\/a>/g, '');
  s = s.replace(/<a class="footnote-backref"[^>]*>[\s\S]*?<\/a>/g, '');
  s = s.replace(/<sup class="footnote-ref">[\s\S]*?<\/sup>/g, '');
  s = s.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  s = s.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  s = s.replace(/<\/(p|div|li|h[1-6]|tr|section|blockquote|pre|table|ul|ol|details|aside)>/gi, ' ');
  s = s.replace(/<(br|hr)\s*\/?>/gi, ' ');
  s = s.replace(/<[^>]*>/g, '');
  s = decodeEntities(s);
  s = s.replace(/[ \t\f\v]+/g, ' ').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
  return s;
}

// Approximate Chinese "字" count: CJK characters count as one each, Latin/number
// runs count as one word each.
export function countCharacters(text) {
  const s = String(text || '');
  const cjk = (s.match(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g) || []).length;
  const rest = s.replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g, ' ');
  const words = (rest.match(/[A-Za-z0-9\u00c0-\u024f][A-Za-z0-9\u00c0-\u024f'’._-]*/g) || []).length;
  return cjk + words;
}

export function formatNumber(n) {
  return Number(n || 0).toLocaleString('en-US');
}

export function clampText(text, max) {
  const s = String(text || '').trim();
  if (s.length <= max) return s;
  return s.slice(0, Math.max(0, max - 1)).trimEnd() + '…';
}
