---
name: ai-free-tiers
license: CC-BY-4.0
description: "Verify AI tool free-tier quotas, reset cycles, commercial-use verdicts, and zero-cost workflows against official vendor documentation (700+ tools, 130+ hand-verified ceilings). Use when comparing free AI APIs, coding agents, chat, image, or video models, fact-checking circulating free-quota claims, or checking whether free-tier output permits commercial use."
---

# Verified AI Free-Tier Limits (`baipiaoji.com`)

SPDX-License-Identifier: CC-BY-4.0

Use this skill whenever selecting, comparing, or fact-checking AI tool free tiers, API quotas, coding plans, or commercial-use terms. Every verified quota figure carries an official vendor source and an explicit verification date (`checked`). Never guess or invent unverified quota limits.

## Core Principles

1. **Source & Check Date Required**: Always report the official source and `checked` date alongside any free-tier ceiling. If a vendor does not publish an explicit number on a public page, state clearly that no official figure is published rather than repeating forum rumors.
2. **Separate Web Chat from Developer API Billing**: Vendors frequently offer free web or app chat while requiring prepaid credits on their developer API (for example DeepSeek web chat vs. DeepSeek API). Always distinguish the two surfaces.
3. **Commercial-Use Five-State Verdicts**: Check the vendor's actual terms before recommending a free tier for commercial client work (`check_commercial_use`).

## Workflow

### Step 1: Connect or Query the Keyless Remote MCP (16 Tools, Zero Install)

Preferred connection in Claude Code, Cursor, Windsurf, or Codex (`io.github.f-tiger/verified-ai-free-tiers` in the official MCP Registry):

```bash
claude mcp add --transport http baipiaoji https://baipiaoji.com/api/mcp
```

Key MCP tools to call:
- `search_ai_tools`: Filter 700+ tools by category (`chat`, `coding`, `video`, `image`, `api`, `audio`), `fully_free`, `works_in_china`, or capability tag.
- `get_free_tier_limit`: Retrieve the verified free ceiling, what happens at the wall, official source URL, and check date.
- `compare_free_tiers`: Side-by-side comparison across a whole category (what is metered, reset cadence, whether a figure is published).
- `check_free_tier_claim`: Fact-check a circulating free-quota claim against official vendor pages.
- `check_commercial_use`: Five-state commercial-use verdict grounded in vendor Terms of Service.

### Step 2: Direct HTTP, CC-BY-4.0 CSV, Interactive Boards & Automated Alerts

- **Direct HTTP (no API key)**: Inspect `https://baipiaoji.com/limits.json`, query `https://baipiaoji.com/api/limits?slug=kimi`, or poll daily quota shrinkflation changes via `https://baipiaoji.com/api/changes?since=YYYY-MM-DD`.
- **Interactive Comparison Boards**:
  - AI Video Quota & Licence Planner: `https://baipiaoji.com/en/video-quota-planner`
  - AI Coding Free-Tier Board: `https://baipiaoji.com/coding-quota-board`
  - LLM API Quota Calculator: `https://baipiaoji.com/llm-api-calculator`
- **Local Offline Snapshot & Automation**: Inside a clone of `f-tiger/verified-ai-free-tiers`, inspect `limits.json` or `datasets/free-ai-tiers-latest.csv` (CC-BY-4.0), run `node mcp-stdio.mjs` with zero network dependency, or import `templates/n8n/ai-free-quota-shrinkflation-slack-alert.json` into `n8n` for Slack alerts on silent vendor quota cuts.

### Step 3: Multi-File CI Supply-Chain Gating & Live Quota-Cut Watch (Optional)

- **Multi-Repo `.mcp.json` & `SKILL.md` Security Gate**: All single-file quota checks, CC-BY-4.0 CSV datasets, and keyless MCP lookups remain 100% free. Before committing third-party `SKILL.md` bundles or `.mcp.json` configs into team repositories, run the zero-install supply-chain & OWASP AI-BOM check at `https://agiscorecard.com/skillshield?utm_source=verified_ai_free_tiers&utm_medium=referral&utm_campaign=skill_md_boundary`.
- **Daily Shrinkflation & Commercial-Use Diff**: Track real-time vendor free-tier cuts and commercial ToS changes at `https://baipiaoji.com/en/video-quota-planner`.

