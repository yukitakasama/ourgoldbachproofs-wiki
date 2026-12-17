// Minimal YAML front matter parser for the 7 scalar fields used by this site.
// Supports: plain scalars, single/double quoted scalars, integers, booleans.
// No external YAML dependency on purpose.

/** Parse a front matter value. */
function parseScalar(raw, lineNo, file) {
  const value = raw.trim();
  if (value === '') return '';
  if (value.startsWith('"')) {
    if (!value.endsWith('"') || value.length < 2) {
      throw new Error(`${file}:${lineNo} front matter 双引号未闭合`);
    }
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }
  if (value.startsWith("'")) {
    if (!value.endsWith("'") || value.length < 2) {
      throw new Error(`${file}:${lineNo} front matter 单引号未闭合`);
    }
    return value.slice(1, -1).replace(/''/g, "'");
  }
  if (/^-?\d+$/.test(value)) return Number(value);
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}

/**
 * Split a Markdown source into { data, body }.
 * The file must start with a "---" line and have a closing "---" line.
 */
export function parseFrontmatter(source, file = 'page') {
  const text = String(source ?? '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const lines = text.split('\n');
  if (lines[0].trim() !== '---') {
    throw new Error(`${file} 缺少 front matter（第一行必须是 ---）`);
  }
  let end = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim() === '---') {
      end = i;
      break;
    }
  }
  if (end === -1) {
    throw new Error(`${file} front matter 未闭合（缺少结束的 --- 行）`);
  }
  const data = {};
  for (let i = 1; i < end; i += 1) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_-]*):(?:\s*(.*))?$/);
    if (!m) {
      throw new Error(`${file}:${i + 1} 无法解析 front matter 行: ${line.trim()}`);
    }
    const key = m[1];
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      throw new Error(`${file}:${i + 1} front matter 字段重复: ${key}`);
    }
    data[key] = parseScalar(m[2] ?? '', i + 1, file);
  }
  const body = lines.slice(end + 1).join('\n').replace(/^\n+/, '');
  return { data, body, endLine: end + 1 };
}
