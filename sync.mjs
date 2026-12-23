#!/usr/bin/env node
// 每日从 baipiaoji.com 拉取最新已核实数据并重建 README；无变化则不产生提交。
// Every step below only rewrites a block it can find exactly. If a source is unreachable
// or an anchor is missing, that step is skipped with a warning and the rest still runs:
// a stale sentence is better than a crashed sync that stops the limits tables updating too.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const base = 'https://baipiaoji.com';
const FROM_LOCAL = process.argv.includes('--from-local');
const SYNC_HEADERS = {
  'user-agent': 'FleetAnalyticsProbe/1.0 (+https://github.com/f-tiger/verified-ai-free-tiers)',
};
const BOARD_BY_CATEGORY = Object.assign(Object.create(null), {
  api: `${base}/en/llm-api-calculator`,
  video: `${base}/en/video-quota-planner`,
  coding: `${base}/en/coding-quota-board`,
  chat: `${base}/en/chat-limits-board`,
  image: `${base}/en/image-quota-board`,
  audio: `${base}/en/audio-quota-board`,
  design: `${base}/en/design-quota-board`,
  office: `${base}/en/office-quota-board`,
  writing: `${base}/en/writing-quota-board`,
  search: `${base}/en/search-quota-board`,
});
const csvCell = (val) => {
  let s = String(val ?? '').replace(/\r?\n/g, ' ').trim();
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const buildSummaryCsv = (dataset) => {
  const header = [
    'slug',
    'name',
    'category',
    'checked_date',
    'verified_quota_raw',
    'wall_behavior_raw',
    'official_source',
    'baipiaoji_url_en',
    'baipiaoji_url_zh',
    'comparison_board_url',
    'license',
    'attribution',
  ];
  const attribution = `Baipiaoji (${base}) — CC-BY-4.0; submit or update free tiers at ${base}/submit`;
  const lines = [header.join(',')];
  for (const t of dataset.tools) {
    const catKey = String(t.category || '').trim().toLowerCase();
    const board = Object.hasOwn(BOARD_BY_CATEGORY, catKey)
      ? BOARD_BY_CATEGORY[catKey]
      : `${base}/en/c/${encodeURIComponent(t.category || '')}`;
    lines.push(
      [
        t.slug,
        t.name,
        t.category,
        t.checked,
        t.quota,
        t.wall,
        t.source,
        t.page_en || `${base}/en/tools/${t.slug}`,
        t.page || `${base}/tools/${t.slug}`,
        board,
        'CC-BY-4.0',
        attribution,
      ]
        .map(csvCell)
        .join(',')
    );
  }
  return lines.join('\n') + '\n';
};
const warn = (m) => console.log('WARN:', m);
const getJson = async (url, init = {}) => {
  try {
    const headers = url.startsWith(base) ? { ...SYNC_HEADERS, ...init.headers } : init.headers;
    const r = await fetch(url, { ...init, headers });
    if (!r.ok) { warn(`${url} -> HTTP ${r.status}`); return null; }
    return await r.json();
  } catch (e) { warn(`${url} -> ${e.message}`); return null; }
};
const swap = (text, re, fn, label) => {
  if (!re.test(text)) { warn(`anchor not found: ${label}`); return text; }
  return text.replace(re, fn);
};

// 1. Verified limits: data files + CSV dataset snapshots + both README tables.
let data;
if (FROM_LOCAL) {
  data = JSON.parse(readFileSync('limits.json', 'utf8'));
} else {
  const limitsRes = await fetch(base + '/limits.json', { headers: SYNC_HEADERS });
  if (!limitsRes.ok) throw new Error(`${base}/limits.json -> HTTP ${limitsRes.status}`);
  data = await limitsRes.json();
  writeFileSync('limits.json', JSON.stringify(data, null, 2));
  const limitsMdRes = await fetch(base + '/limits.md', { headers: SYNC_HEADERS });
  if (!limitsMdRes.ok) throw new Error(`${base}/limits.md -> HTTP ${limitsMdRes.status}`);
  writeFileSync('limits.md', await limitsMdRes.text());
}

const datasetMonth = /^\d{4}-\d{2}-\d{2}$/.test(data.generated || '')
  ? data.generated.slice(0, 7)
  : new Date().toISOString().slice(0, 7);
const monthlyCsvRel = `datasets/free-ai-tiers-summary-${datasetMonth}.csv`;
const latestCsvRel = 'datasets/free-ai-tiers-latest.csv';
mkdirSync('datasets', { recursive: true });
const csvBody = buildSummaryCsv(data);
writeFileSync(monthlyCsvRel, csvBody);
writeFileSync(latestCsvRel, csvBody);

const row = (t) => `| [${t.name}](${base}/en/tools/${t.slug}.html) | ${String(t.quota).replace(/\r?\n/g, ' ').replace(/\|/g, '\\|')} | ${t.checked} |`;
const rowZh = (t) => `| [${t.name}](${t.page}) | ${String(t.quota).replace(/\r?\n/g, ' ').replace(/\|/g, '\\|')} | ${t.checked} |`;
let readme = readFileSync('README.md', 'utf8');
readme = readme
  .replace(/(## Verified limits \(EN\)\n\n\| Tool[^\n]*\n\|[^\n]*\n)([\s\S]*?)(\n\n## )/, (_, h, _rows, tail) => h + data.tools.map(row).join('\n') + tail)
  .replace(/(## 已核实额度（中文）\n\n\| 工具[^\n]*\n\|[^\n]*\n)([\s\S]*?)(\n\n## )/, (_, h, _rows, tail) => h + data.tools.map(rowZh).join('\n') + tail);

// 2. Coverage sentence (EN + ZH), CSV dataset link, and directory size quoted in the search tool row.
if (Number.isInteger(data.count) && Number.isInteger(data.of_total_listed)) {
  readme = swap(readme, /— \d+ of the \d+ listed tools have a verified ceiling\./, () => `— ${data.count} of the ${data.of_total_listed} listed tools have a verified ceiling.`, 'coverage EN');
  readme = swap(readme, /目前 \d+ 个工具中 \d+ 条已核实。/, () => `目前 ${data.of_total_listed} 个工具中 ${data.count} 条已核实。`, 'coverage ZH');
  readme = swap(readme, /\(\d+ tools today; every result reports `directory_size`\)/, () => `(${data.of_total_listed} tools today; every result reports \`directory_size\`)`, 'directory size');
}
readme = swap(
  readme,
  /<!--csv-summary-link-->[\s\S]*?<!--\/csv-summary-link-->/,
  () => `<!--csv-summary-link-->[${monthlyCsvRel}](./${monthlyCsvRel})<!--/csv-summary-link-->`,
  'csv summary link'
);
readme = swap(
  readme,
  /<!--csv-meta-->[^<]*<!--\/csv-meta-->/,
  () => `<!--csv-meta-->${data.tools.length} verified rows · snapshot ${data.generated || datasetMonth}<!--/csv-meta-->`,
  'csv meta'
);
readme = swap(
  readme,
  /Dataset-CC--BY--4\.0%20CSV%20%28\d+%20Verified%29/,
  () => `Dataset-CC--BY--4.0%20CSV%20%28${data.tools.length}%20Verified%29`,
  'csv badge count'
);

// 3. MCP surface: tool / resource counts from the live discovery file; missing tool rows are
//    reported, never invented (each row's wording is written by hand).
let wk = null;
let ag = null;
let latest = null;
if (!FROM_LOCAL) {
  wk = await getJson(base + '/.well-known/mcp.json');
  if (wk && Array.isArray(wk.tools) && Array.isArray(wk.resources)) {
    readme = swap(readme, /\*\*\d+ tools\*\*/, () => `**${wk.tools.length} tools**`, 'tool count');
    const res = wk.resources.map((u, i) => (i === 0 ? `\`${u}\`` : `\`${u.replace(/^baipiaoji/, '')}\``)).join(' · ');
    readme = swap(readme, /\*\*\d+ resources\*\* \(pull whole datasets in one call\): [^\n]*/, () => `**${wk.resources.length} resources** (pull whole datasets in one call): ${res}`, 'resources');
    for (const t of wk.tools) if (!readme.includes(`| \`${t}\` |`)) warn(`tool ${t} is live but has no README row — add one by hand`);
  }

  // 4. Agents directory size and date.
  ag = await getJson(base + '/agents.json');
  if (ag && Number.isInteger(ag.count)) {
    readme = swap(readme, /<!--agents-count-->[^<]*<!--\/agents-count-->/, () => `<!--agents-count-->${ag.count} records<!--/agents-count-->`, 'agents count');
    if (/^\d{4}-\d{2}-\d{2}$/.test(ag.generated || '')) readme = swap(readme, /<!--agents-date-->[^<]*<!--\/agents-date-->/, () => `<!--agents-date-->${ag.generated}<!--/agents-date-->`, 'agents date');
  }
}
writeFileSync('README.md', readme);

// 5. server.json mirrors the version the official MCP Registry marks as latest — the registry,
//    not this repo, is the source of truth (publishing happens from the site's own pipeline).
if (!FROM_LOCAL) {
  const reg = await getJson('https://registry.modelcontextprotocol.io/v0/servers?search=verified-ai-free-tiers');
  latest = (reg?.servers || []).find((s) => s.server?.name === 'io.github.f-tiger/verified-ai-free-tiers'
    && s._meta?.['io.modelcontextprotocol.registry/official']?.isLatest);
  if (latest) writeFileSync('server.json', JSON.stringify(latest.server, null, 2) + '\n');
  else warn('registry: no isLatest entry for io.github.f-tiger/verified-ai-free-tiers — server.json left as is');
}

console.log('synced', data.tools.length, 'verified limits;', monthlyCsvRel, ';', FROM_LOCAL ? 'local mode (network skipped)' : `${wk ? `${wk.tools.length} tools` : 'mcp n/a'} ; ${ag ? `${ag.count} agents` : 'agents n/a'} ; ${latest ? `server.json ${latest.server.version}` : 'server.json unchanged'}`);
