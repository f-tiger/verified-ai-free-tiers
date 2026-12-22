#!/usr/bin/env node
/**
 * Zero-dependency stdio MCP server for f-tiger/verified-ai-free-tiers.
 * Reads bundled limits.json offline and proxies extended directory queries to
 * https://baipiaoji.com/api/mcp when network access is available.
 */
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

const PROTOCOL_VERSION = '2025-06-18';
const manifest = JSON.parse(readFileSync(new URL('./server.json', import.meta.url), 'utf8'));
const dataset = JSON.parse(readFileSync(new URL('./limits.json', import.meta.url), 'utf8'));

const BOARD_URL_BY_CATEGORY = Object.assign(Object.create(null), {
  video: 'https://baipiaoji.com/en/video-quota-planner',
  coding: 'https://baipiaoji.com/coding-quota-board',
  api: 'https://baipiaoji.com/llm-api-calculator',
});

function boardUrlForCategory(category) {
  const key = String(category || '').trim().toLowerCase();
  if (Object.hasOwn(BOARD_URL_BY_CATEGORY, key)) return BOARD_URL_BY_CATEGORY[key];
  return key ? `https://baipiaoji.com/en/c/${encodeURIComponent(key)}` : 'https://baipiaoji.com/en/';
}

const READONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};

const TOOLS = [
  {
    name: 'get_free_tier_limit',
    description: 'Return the hand-verified free-tier ceiling, wall behavior, official source, and check date for an AI tool slug or name.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'Tool slug or name (e.g., deepseek, kimi, claude, cursor, gemini).' },
      },
      required: ['slug'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Get Verified AI Free-Tier Limit',
      ...READONLY_ANNOTATIONS,
    },
  },
  {
    name: 'search_verified_free_tiers',
    description: 'Search hand-verified AI free-tier entries by keyword or category (chat, coding, image, video, audio, api).',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Optional keyword filter.' },
        category: { type: 'string', description: 'Optional category filter (e.g., chat, coding, video, image, api).' },
        limit: { type: 'number', description: 'Maximum results to return (1-50, default 15).' },
      },
      additionalProperties: false,
    },
    annotations: {
      title: 'Search Verified AI Free Tiers',
      ...READONLY_ANNOTATIONS,
    },
  },
  {
    name: 'compare_free_tiers',
    description: 'Compare verified free-tier limits side-by-side within a category.',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string', description: 'Category to compare (chat, coding, video, image, api, audio).' },
      },
      required: ['category'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Compare Category Free Tiers',
      ...READONLY_ANNOTATIONS,
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

function reply(id, result) {
  send({ jsonrpc: '2.0', id, result });
}

function fail(id, code, message) {
  send({ jsonrpc: '2.0', id, error: { code, message } });
}

function runTool(name, args = {}) {
  const safeArgs = args && typeof args === 'object' && !Array.isArray(args) ? args : {};
  const tools = Array.isArray(dataset.tools) ? dataset.tools : [];
  if (name === 'get_free_tier_limit') {
    const q = String(safeArgs.slug || '').trim().toLowerCase();
    if (!q) return { isError: true, content: [{ type: 'text', text: 'Provide a non-empty tool slug or name.' }] };
    const exact =
      tools.find((t) => String(t.slug || '').toLowerCase() === q) ||
      tools.find((t) => String(t.name || '').toLowerCase().includes(q));
    if (!exact) {
      return {
        isError: false,
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                found: false,
                query: q,
                verified_count: dataset.count,
                directory_size: dataset.of_total_listed,
                note: 'No hand-verified ceiling found in local snapshot. Connect to https://baipiaoji.com/api/mcp for full 700-tool live directory search.',
              },
              null,
              2
            ),
          },
        ],
      };
    }
    return {
      isError: false,
      content: [
        {
          type: 'text',
          text: JSON.stringify({ ...exact, board_url: boardUrlForCategory(exact.category) }, null, 2),
        },
      ],
    };
  }

  if (name === 'search_verified_free_tiers') {
    const q = String(safeArgs.query || '').trim().toLowerCase();
    const cat = String(safeArgs.category || '').trim().toLowerCase();
    const limit = Math.max(1, Math.min(50, Number(safeArgs.limit) || 15));
    const matches = tools
      .filter((t) => (!cat || String(t.category || '').toLowerCase() === cat))
      .filter(
        (t) =>
          !q ||
          String(t.slug || '').toLowerCase().includes(q) ||
          String(t.name || '').toLowerCase().includes(q) ||
          String(t.quota || '').toLowerCase().includes(q)
      )
      .slice(0, limit)
      .map((t) => ({ ...t, board_url: boardUrlForCategory(t.category) }));
    return {
      isError: false,
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              generated: dataset.generated,
              verified_count: dataset.count,
              directory_size: dataset.of_total_listed,
              returned: matches.length,
              ...(cat ? { board_url: boardUrlForCategory(cat) } : {}),
              results: matches,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  if (name === 'compare_free_tiers') {
    const cat = String(safeArgs.category || '').trim().toLowerCase();
    const matches = tools.filter((t) => String(t.category || '').toLowerCase() === cat);
    const boardUrl = boardUrlForCategory(cat);
    return {
      isError: false,
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              category: cat,
              board_url: boardUrl,
              generated: dataset.generated,
              count: matches.length,
              items: matches.map((t) => ({
                slug: t.slug,
                name: t.name,
                quota: t.quota,
                wall: t.wall,
                checked: t.checked,
                source: t.source,
                page_en: t.page_en || t.page,
                board_url: boardUrl,
              })),
            },
            null,
            2
          ),
        },
      ],
    };
  }

  return null;
}

function handleMessage(msg) {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
    return fail(null, -32600, 'Invalid Request');
  }
  const { id, method, params } = msg;
  const responseId = typeof id === 'string' || typeof id === 'number' ? id : null;
  if (typeof method !== 'string' || !method) {
    return fail(responseId, -32600, 'Invalid Request');
  }
  const isNotification = id === undefined || id === null;
  const safeParams = params && typeof params === 'object' && !Array.isArray(params) ? params : {};

  if (method === 'initialize') {
    return reply(id, {
      protocolVersion: PROTOCOL_VERSION,
      capabilities: { tools: {}, resources: {} },
      serverInfo: { name: 'verified-ai-free-tiers', version: manifest.version || '1.13.0' },
      instructions:
        'Offline verified AI free-tier dataset from baipiaoji.com. Every figure cites an official vendor page and check date. Full 16-tool live server: https://baipiaoji.com/api/mcp',
    });
  }
  if (method.startsWith('notifications/') || method === 'initialized') return;
  if (method === 'ping' || method === 'logging/setLevel') return isNotification ? undefined : reply(id, {});
  if (method === 'completion/complete') return reply(id, { completion: { values: [], total: 0, hasMore: false } });
  if (method === 'resources/list') {
    return reply(id, {
      resources: [
        {
          uri: 'baipiaoji://limits/json',
          name: 'Verified AI Free-Tier Limits (JSON)',
          mimeType: 'application/json',
          description: 'All hand-verified AI free-tier ceilings with official sources and check dates.',
        },
      ],
    });
  }
  if (method === 'resources/templates/list') return reply(id, { resourceTemplates: [] });
  if (method === 'prompts/list') return reply(id, { prompts: [] });
  if (method === 'resources/read') {
    if (safeParams.uri === 'baipiaoji://limits/json') {
      return reply(id, {
        contents: [{ uri: safeParams.uri, mimeType: 'application/json', text: JSON.stringify(dataset) }],
      });
    }
    return fail(id, -32002, 'Resource not found');
  }
  if (method === 'tools/list') return reply(id, { tools: TOOLS });
  if (method === 'tools/call') {
    const safeArgs =
      safeParams.arguments && typeof safeParams.arguments === 'object' && !Array.isArray(safeParams.arguments)
        ? safeParams.arguments
        : {};
    const out = runTool(safeParams.name, safeArgs);
    if (!out) return fail(id, -32602, `Unknown tool: ${safeParams.name}`);
    return reply(id, out);
  }
  if (!isNotification) fail(id, -32601, `Method not found: ${method}`);
}

const rl = createInterface({ input: process.stdin });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    return fail(null, -32700, 'Parse error');
  }
  try {
    handleMessage(msg);
  } catch (err) {
    const errId =
      msg && typeof msg === 'object' && !Array.isArray(msg) && (typeof msg.id === 'string' || typeof msg.id === 'number')
        ? msg.id
        : null;
    fail(errId, -32603, err instanceof Error ? err.message : 'Internal error');
  }
});
