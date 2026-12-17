// Markdown -> HTML pipeline for the OurGoldbachProofs Wiki.
// Supported extras: GFM tables, task lists, footnotes (rendered as "参考资料"),
// infobox / callout containers (::: infobox / ::: callout), raw HTML,
// heading ids + TOC extraction, .md internal link rewriting, external links
// opening in a new window.

import MarkdownIt from 'markdown-it';
import footnote from 'markdown-it-footnote';
import taskLists from 'markdown-it-task-lists';
import container from 'markdown-it-container';
import { escapeAttr, slugifyHeading, decodeEntities } from './util.mjs';

const CALLOUT_KINDS = {
  note: 'note', info: 'note', tip: 'tip', warning: 'warning', warn: 'warning',
  danger: 'danger', caution: 'danger', quote: 'quote'
};
const CALLOUT_LABELS = { note: '说明', tip: '提示', warning: '注意', danger: '警示', quote: '引述' };

export function rewriteHref(href, slugs, warn, fromSlug) {
  if (typeof href !== 'string' || href === '') return href;
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//') || href.startsWith('#')) return href;
  let hash = '';
  let pathPart = href;
  const hashIdx = pathPart.indexOf('#');
  if (hashIdx >= 0) { hash = pathPart.slice(hashIdx); pathPart = pathPart.slice(0, hashIdx); }
  let query = '';
  const queryIdx = pathPart.indexOf('?');
  if (queryIdx >= 0) { query = pathPart.slice(queryIdx); pathPart = pathPart.slice(0, queryIdx); }
  const clean = pathPart.replace(/^\.\//, '').replace(/^\/+/, '');
  const mdMatch = clean.match(/^([^/]+)\.md$/i);
  if (mdMatch) {
    const base = mdMatch[1];
    if (!slugs.has(base) && warn) warn('链接指向未知页面 "' + href + '"（来自 ' + fromSlug + '）');
    return base + '.html' + query + hash;
  }
  if (clean.indexOf('/') === -1 && slugs.has(clean)) return clean + '.html' + query + hash;
  return href;
}

// Raw HTML anchors are not markdown-it link tokens: rewrite .md targets and add
// target/rel to external links in a small post-processing pass.
export function processRawAnchors(html, slugs, fromSlug, warn) {
  return String(html).replace(/<a\b([^>]*)>/gi, function (full, attrs) {
    const match = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (!match) return full;
    const rawHref = match[1] !== undefined ? match[1] : match[2];
    const decoded = decodeEntities(rawHref);
    const rewritten = rewriteHref(decoded, slugs, warn, fromSlug);
    let nextAttrs = attrs;
    if (rewritten !== decoded) {
      nextAttrs = nextAttrs.replace(match[0], 'href="' + escapeAttr(rewritten) + '"');
    }
    if (/^https?:\/\//i.test(rewritten)) {
      if (!/\btarget\s*=/i.test(nextAttrs)) nextAttrs += ' target="_blank"';
      if (/\brel\s*=/i.test(nextAttrs)) {
        nextAttrs = nextAttrs.replace(/\brel\s*=\s*(?:"([^"]*)"|'([^']*)')/i, function (relMatch, r1, r2) {
          const rels = new Set(((r1 !== undefined ? r1 : r2) || '').split(/\s+/).filter(Boolean));
          rels.add('noopener');
          rels.add('noreferrer');
          return 'rel="' + Array.from(rels).join(' ') + '"';
        });
      } else {
        nextAttrs += ' rel="noopener noreferrer"';
      }
    }
    return '<a' + nextAttrs + '>';
  });
}

function inlineText(inlineToken) {
  if (!inlineToken) return '';
  if (!inlineToken.children || !inlineToken.children.length) return String(inlineToken.content || '').trim();
  let out = '';
  for (const child of inlineToken.children) {
    if (child.type === 'text' || child.type === 'code_inline') out += child.content;
    else if (child.type === 'image') out += child.content || '';
    else if (child.type === 'softbreak' || child.type === 'hardbreak') out += ' ';
    // html_inline / footnote_ref are skipped on purpose
  }
  return out.replace(/\s+/g, ' ').trim();
}

function makeRenderer(slugs, pageSlug, warn) {
  const md = new MarkdownIt({ html: true, linkify: true, typographer: false, breaks: false, xhtmlOut: false });

  md.use(footnote);
  md.use(taskLists, { enabled: false, label: false });

  // --- infobox container: ::: infobox Title | Subtitle  ... ::: ------------------
  md.use(container, 'infobox', {
    validate: function (params) { return /^infobox(?:\s|$)/.test(params.trim()); },
    render: function (tokens, idx) {
      if (tokens[idx].nesting !== 1) return '</div>\n</aside>\n';
      const info = tokens[idx].info.trim();
      const rest = info.replace(/^infobox\b/, '').trim();
      let title = rest;
      let subtitle = '';
      const sep = rest.indexOf('|');
      if (sep >= 0) { title = rest.slice(0, sep).trim(); subtitle = rest.slice(sep + 1).trim(); }
      let out = '<aside class="infobox" aria-label="信息框">\n';
      if (title || subtitle) {
        out += '<div class="infobox-head">\n';
        if (title) out += '<div class="infobox-title">' + md.renderInline(title) + '</div>\n';
        if (subtitle) out += '<div class="infobox-subtitle">' + md.renderInline(subtitle) + '</div>\n';
        out += '</div>\n';
      }
      out += '<div class="infobox-body">\n';
      return out;
    }
  });

  // --- callout container: ::: callout note Title  ... ::: -------------------------
  md.use(container, 'callout', {
    validate: function (params) { return /^callout(?:\s|$)/.test(params.trim()); },
    render: function (tokens, idx) {
      if (tokens[idx].nesting !== 1) return '</div>\n</div>\n';
      const info = tokens[idx].info.trim();
      const rest = info.replace(/^callout\b/, '').trim();
      let kind = 'note';
      let title = '';
      if (rest) {
        const match = rest.match(/^(note|info|tip|warning|warn|danger|caution|quote)(?:\s+([\s\S]*))?$/i);
        if (match) {
          kind = CALLOUT_KINDS[match[1].toLowerCase()] || 'note';
          title = (match[2] || '').trim();
        } else {
          title = rest;
        }
      }
      const label = title || CALLOUT_LABELS[kind] || '说明';
      return '<div class="callout callout-' + kind + '" role="note">\n<div class="callout-title">' + md.renderInline(label) + '</div>\n<div class="callout-body">\n';
    }
  });

  // --- tables: wrap for horizontal scrolling --------------------------------------
  md.renderer.rules.table_open = function (tokens, idx, options, env, self) {
    return '<div class="table-wrap">' + self.renderToken(tokens, idx, options);
  };
  md.renderer.rules.table_close = function (tokens, idx, options, env, self) {
    return self.renderToken(tokens, idx, options) + '</div>\n';
  };

  // --- footnotes: render as a "参考资料" section with a stable #references anchor --
  md.renderer.rules.footnote_block_open = function () {
    return '<hr class="footnotes-sep">\n<section class="footnotes" aria-label="参考资料">\n'
      + '<h2 class="footnotes-title" id="references">参考资料'
      + '<a class="header-anchor" href="#references" aria-label="本节链接" title="链接到本节">#</a></h2>\n'
      + '<ol class="footnotes-list">\n';
  };
  md.renderer.rules.footnote_anchor = function (tokens, idx, options, env, slf) {
    let id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
    // One back-reference per footnote (to its first citation) keeps "参考资料"
    // tidy when a source is cited many times.
    if (tokens[idx].meta.subId > 0) return '';
    return ' <a href="#fnref' + id + '" class="footnote-backref" aria-label="返回正文" title="返回正文">↩︎</a>';
  };

  // --- headings: append a "#" anchor link after the heading text ------------------
  md.renderer.rules.heading_close = function (tokens, idx) {
    const close = tokens[idx];
    const open = tokens[idx - 2];
    const id = open && open.type === 'heading_open' && open.attrGet ? open.attrGet('id') : null;
    const anchor = id
      ? '<a class="header-anchor" href="#' + escapeAttr(id) + '" aria-label="本节链接" title="链接到本节">#</a>'
      : '';
    return anchor + '</' + close.tag + '>\n';
  };

  // Linkify (bare URLs) may swallow trailing CJK / full-width punctuation and
  // the prose after it, e.g. "our-proof.com/goldbach）是两个...". Trim each
  // linkify-created link at the first such punctuation mark and move the rest
  // of the text back out of the anchor. Legitimate CJK paths (ideographs) stay.
  md.core.ruler.after('linkify', 'ogp_linkify_trim', function (state) {
    const URL_STOP = /[\u2018-\u201F\u2026\u3000-\u303F\uFF00-\uFFEF]/;
    function trimHref(href, prefix, rest) {
      if (/^[\x20-\x7E]+$/.test(prefix)) {
        for (const scheme of ['', 'http://', 'https://']) {
          if (href === scheme + prefix) return href;
          if (href.startsWith(scheme + prefix)) return scheme + prefix;
        }
      }
      for (const tail of [encodeURI(rest), encodeURIComponent(rest)]) {
        if (tail && tail !== rest && href.endsWith(tail) && href.length > tail.length) {
          return href.slice(0, href.length - tail.length);
        }
      }
      const encPrefix = encodeURI(prefix);
      if (encPrefix && href.startsWith(encPrefix)) return encPrefix;
      return href;
    }
    for (const block of state.tokens) {
      if (block.type !== 'inline' || !block.children) continue;
      const children = block.children;
      for (let i = 0; i < children.length; i++) {
        const open = children[i];
        if (open.type !== 'link_open' || open.markup !== 'linkify') continue;
        const text = children[i + 1];
        const close = children[i + 2];
        if (!text || text.type !== 'text' || !close || close.type !== 'link_close') continue;
        const content = text.content;
        const stop = content.search(URL_STOP);
        if (stop <= 0) continue;
        const prefix = content.slice(0, stop);
        const rest = content.slice(stop);
        const href = open.attrGet('href') || '';
        open.attrSet('href', trimHref(href, prefix, rest));
        text.content = prefix;
        children.splice(i + 3, 0, { type: 'text', content: rest, level: close.level, children: null });
        i += 2;
      }
    }
  });

  // Runs after footnote_tail so footnote tokens and headings are all present.
  md.core.ruler.after('footnote_tail', 'ogp_heading_ids_and_links', function (state) {
    const tokens = state.tokens;
    const used = new Set(['references', 'top']);
    const toc = [];
    let footnoteCount = 0;
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (token.type === 'footnote_open') footnoteCount++;
      if (token.type === 'link_open') {
        const href = token.attrGet('href');
        if (href) {
          const rewritten = rewriteHref(href, slugs, warn, pageSlug);
          if (rewritten !== href) token.attrSet('href', rewritten);
          if (/^(?:https?:)?\/\//i.test(rewritten)) {
            token.attrSet('target', '_blank');
            token.attrSet('rel', 'noopener noreferrer');
          }
        }
        continue;
      }
      if (token.type === 'heading_open' && token.level === 0) {
        const inline = tokens[i + 1];
        const text = inline && inline.type === 'inline' ? inlineText(inline) : '';
        const base = slugifyHeading(text);
        let id = base;
        let n = 2;
        while (used.has(id)) { id = base + '-' + n; n++; }
        used.add(id);
        token.attrSet('id', id);
        const level = Number(String(token.tag).slice(1));
        if (level >= 2 && level <= 3) toc.push({ level: level, text: text, id: id });
      }
    }
    if (footnoteCount > 0) toc.push({ level: 2, text: '参考资料', id: 'references' });
    state.env.toc = toc;
    state.env.footnoteCount = footnoteCount;
  });

  return md;
}

export function renderMarkdown(source, options) {
  const opts = options || {};
  const slugs = opts.slugs || new Set();
  const pageSlug = opts.pageSlug || '';
  const warn = typeof opts.warn === 'function' ? opts.warn : function () {};
  const md = makeRenderer(slugs, pageSlug, warn);
  const env = {};
  let html = md.render(source, env);
  html = processRawAnchors(html, slugs, pageSlug, warn);
  return {
    html: html,
    toc: env.toc || [],
    footnoteCount: env.footnoteCount || 0
  };
}
