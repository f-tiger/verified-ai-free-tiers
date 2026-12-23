# Verified AI Free-Tier CSV Datasets (`CC-BY-4.0`)

Machine-readable CSV snapshots generated directly from [`../limits.json`](../limits.json) by [`../sync.mjs`](../sync.mjs) (rebuilt daily via GitHub Actions). Zero estimated, interpolated, or third-party figures are added: every row mirrors the exact verified text, official vendor source note, and verification date published on [baipiaoji.com](https://baipiaoji.com).

## Files

- `free-ai-tiers-summary-YYYY-MM.csv` — monthly snapshot keyed to `limits.json`'s `generated` date (currently `free-ai-tiers-summary-2026-12.csv`).
- `free-ai-tiers-latest.csv` — rolling latest copy overwritten on every daily sync.

To regenerate locally from `limits.json` without network calls:

```bash
node sync.mjs --from-local
```

## Schema

| Column | Description |
| --- | --- |
| `slug` | Stable BaiPiaoJi tool slug |
| `name` | Official tool name |
| `category` | Category key (`chat`, `coding`, `image`, `video`, `api`, `agent`, etc.) |
| `checked_date` | Last official verification date (`YYYY-MM-DD`) |
| `verified_quota_raw` | Exact verified free-tier allowance text (verbatim from `limits.json`, may note unpublished official ceilings) |
| `wall_behavior_raw` | Exact behavior when the free tier hits its limit |
| `official_source` | Official vendor documentation / terms reference used for verification |
| `baipiaoji_url_en` | English tool detail page on `baipiaoji.com` |
| `baipiaoji_url_zh` | Chinese tool detail page on `baipiaoji.com` |
| `comparison_board_url` | Matching interactive comparison board or category page |
| `license` | `CC-BY-4.0` |
| `attribution` | Required attribution string with link back to `baipiaoji.com` |

## Interactive Comparison Boards & Submission Fast-Track

- **AI Video Quota & Licence Planner:** https://baipiaoji.com/en/video-quota-planner
- **AI Coding Free-Tier Board:** https://baipiaoji.com/en/coding-quota-board
- **LLM API Quota Calculator:** https://baipiaoji.com/en/llm-api-calculator
- **AI Search Quota Transparency Board:** https://baipiaoji.com/en/search-quota-board
- **AI Free-Tier Shrinkflation Leaderboard:** https://baipiaoji.com/leaderboard/shrinkflation
- **Submit or Update a Free Tier (Reciprocal SVG Badge Fast-Track):** https://baipiaoji.com/submit · Verify live badge: https://baipiaoji.com/submit#statusCheck — AI tool & MCP maintainers can embed the self-hosted HTML SVG badge (`https://baipiaoji.com/assets/featured-badge.svg`) on their own homepage/footer and trigger live verification (`/api/verify-badge`) for **$0 7-day priority editorial review** (note: GitHub README links add `rel="nofollow"`, so HTML on your own domain is required for verification; standard directory links carry `rel="noopener nofollow"`), or choose the optional `$29` no-backlink Creem fast-track (24–48h priority editorial verification + featured placement with `rel="sponsored"` per Google link-spam policy; 100% refund if eligibility fails).

## License & Attribution

Released under **CC-BY-4.0**. Commercial and research reuse is permitted when attributing **Baipiaoji (https://baipiaoji.com)** with a link back to the corresponding tool page or comparison board.
