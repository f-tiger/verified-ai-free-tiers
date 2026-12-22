import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = resolve(new URL('..', import.meta.url).pathname);

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      if (row.length > 0 || cell.length > 0) {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
      }
    } else {
      cell += ch;
    }
  }
  if (row.length > 0 || cell.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

test('CC-BY-4.0 CSV dataset matches limits.json row count, columns, and formula-injection safety', () => {
  const limits = JSON.parse(readFileSync(join(ROOT, 'limits.json'), 'utf8'));
  const csvText = readFileSync(join(ROOT, 'datasets/free-ai-tiers-latest.csv'), 'utf8');
  const rows = parseCsvRows(csvText);
  assert.equal(rows.length, limits.tools.length + 1);
  assert.deepEqual(rows[0], [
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
  ]);
  for (let i = 1; i < rows.length; i++) {
    assert.equal(rows[i].length, 12, `Row ${i} column mismatch`);
    for (const value of rows[i]) {
      assert.ok(!/^[=+\-@\t\r]/.test(value), `Unsafe CSV formula prefix in row ${i}: ${value.slice(0, 40)}`);
    }
    assert.equal(rows[i][10], 'CC-BY-4.0');
  }
});

test('mcp-stdio.mjs returns board_url deep links (/en/video-quota-planner, /coding-quota-board, /llm-api-calculator)', () => {
  const requests = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {} } },
    { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'compare_free_tiers', arguments: { category: 'video' } } },
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_free_tier_limit', arguments: { slug: 'runway' } } },
    { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'search_verified_free_tiers', arguments: { category: 'coding', limit: 3 } } },
  ];
  const proc = spawnSync(process.execPath, [join(ROOT, 'mcp-stdio.mjs')], {
    input: requests.map((r) => JSON.stringify(r)).join('\n') + '\n',
    encoding: 'utf8',
    timeout: 10000,
  });
  assert.equal(proc.status, 0, proc.stderr);
  const lines = proc.stdout.trim().split('\n').map((l) => JSON.parse(l));
  assert.equal(lines.length, 5);
  assert.equal(lines[1].result.tools.length, 3);
  const video = JSON.parse(lines[2].result.content[0].text);
  assert.equal(video.board_url, 'https://baipiaoji.com/en/video-quota-planner');
  assert.ok(video.items.length > 0);
  assert.equal(video.items[0].board_url, 'https://baipiaoji.com/en/video-quota-planner');

  const runway = JSON.parse(lines[3].result.content[0].text);
  assert.equal(runway.board_url, 'https://baipiaoji.com/en/video-quota-planner');

  const coding = JSON.parse(lines[4].result.content[0].text);
  assert.equal(coding.board_url, 'https://baipiaoji.com/coding-quota-board');
  assert.ok(coding.results.length > 0);
  assert.equal(coding.results[0].board_url, 'https://baipiaoji.com/coding-quota-board');
});

test('templates/n8n/ai-free-quota-shrinkflation-slack-alert.json is valid n8n workflow JSON with zero secrets', () => {
  const raw = readFileSync(join(ROOT, 'templates/n8n/ai-free-quota-shrinkflation-slack-alert.json'), 'utf8');
  const wf = JSON.parse(raw);
  assert.ok(Array.isArray(wf.nodes) && wf.nodes.length >= 4);
  assert.equal(typeof wf.connections, 'object');
  assert.equal(wf.active, false);
  assert.match(raw, /https:\/\/baipiaoji\.com\/api\/changes/);
  assert.match(raw, /https:\/\/baipiaoji\.com\/en\/video-quota-planner/);
  assert.match(raw, /free-ai-tiers-latest\.csv/);
  assert.match(raw, /\$env\.SLACK_WEBHOOK_URL/);
  assert.doesNotMatch(raw, /hooks\.slack\.com\/services\/T[A-Z0-9]+/i);
});

test('README.md and datasets/README.md preserve sync.mjs anchors, badge strip, and rel=nofollow/sponsored compliance', () => {
  const readme = readFileSync(join(ROOT, 'README.md'), 'utf8');
  const dsReadme = readFileSync(join(ROOT, 'datasets/README.md'), 'utf8');
  for (const needle of [
    'https://baipiaoji.com/en/video-quota-planner',
    'https://baipiaoji.com/assets/featured-badge.svg',
    './datasets/free-ai-tiers-latest.csv',
    './templates/n8n/ai-free-quota-shrinkflation-slack-alert.json',
    '<!--csv-summary-link-->',
    '<!--csv-meta-->',
    '<!--agents-count-->',
    '<!--agents-date-->',
    '## Verified limits (EN)',
    '## 已核实额度（中文）',
  ]) {
    assert.ok(readme.includes(needle), `Missing README anchor/link: ${needle}`);
  }
  assert.doesNotMatch(dsReadme, /permanent `dofollow` link/i);
  assert.match(dsReadme, /rel="noopener nofollow"/);
  assert.match(dsReadme, /rel="sponsored"/);
});
