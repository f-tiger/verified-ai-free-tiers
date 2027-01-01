# Verified AI Free-Tier Limits ｜ 已核实的 AI 免费额度数据集

[![Glama MCP](https://glama.ai/mcp/servers/f-tiger/verified-ai-free-tiers/badges/score.svg)](https://glama.ai/mcp/servers/f-tiger/verified-ai-free-tiers)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-io.github.f--tiger%2Fverified--ai--free--tiers%401.13.0-0f766e)](https://registry.modelcontextprotocol.io/v0/servers?search=verified-ai-free-tiers)
[![CC-BY-4.0 CSV Dataset](https://img.shields.io/badge/Dataset-CC--BY--4.0%20CSV%20%28134%20Verified%29-2563eb)](./datasets/free-ai-tiers-latest.csv)
[![AI Video Quota Planner](https://img.shields.io/badge/AI%20Video%20Quota%20Planner-baipiaoji.com-7c3aed)](https://baipiaoji.com/en/video-quota-planner)
[![Verified Free Tier Badge](https://baipiaoji.com/assets/featured-badge.svg)](https://baipiaoji.com/submit)

Free-tier limits of AI tools, **hand-verified against official sources** — every figure carries a source and a check date. Listed in the official [MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=verified-ai-free-tiers) as `io.github.f-tiger/verified-ai-free-tiers`.

## Agent Skill & MCP server（一键安装 Skill 或直连 MCP）

**Install the Agent Skill** (Claude Code / Cursor / Codex / Windsurf):

```bash
npx skills add f-tiger/verified-ai-free-tiers --skill ai-free-tiers
```

**Connect the Remote HTTP MCP Server** (zero install, no auth):

```
claude mcp add --transport http baipiaoji https://baipiaoji.com/api/mcp
```

```json
{ "mcpServers": { "baipiaoji": { "type": "http", "url": "https://baipiaoji.com/api/mcp" } } }
```

No auth, streamable HTTP, nothing to install (offline stdio / Docker mode also included via `node mcp-stdio.mjs`). Full setup docs: <https://baipiaoji.com/mcp.html>

**16 tools**

| Tool | What it answers |
|---|---|
| `search_ai_tools` | Search the tool directory (703 tools today; every result reports `directory_size`): category / fully-free / works-in-China / capability tag / keyword |
| `get_free_tier_limit` | The verified ceiling, what happens at the wall, official source, check date |
| `compare_free_tiers` | Compare a whole category side by side (chat / coding / video / image / api) — what is metered, when it resets, whether a figure is published at all |
| `check_free_tier_claim` | Fact-check a circulating claim against official sources — many popular figures have none |
| `check_commercial_use` | May free-tier output be used commercially: five verdict states from vendors' own terms |
| `audit_ai_stack` | Audit a whole stack in one call: each tool's limit, commercial verdict, recent change, and whether its ceiling is simply unknown |
| `build_free_workflow` | Complete step-by-step recipes for doing a task entirely on free tiers, plus zero-budget money playbooks |
| `get_free_tier_changes` | Who changed a free tier lately — vendors don't announce it, so this comes from daily re-checks |
| `check_api_quota_fit` | Divide the official API limits by your actual load: which providers hold, which are exceeded, how long one-time credits last |
| `find_free_alternatives` | What to switch to at the wall: fully-free alternatives in the same category |
| `get_category_playbook` | What to ask *before* comparing numbers in a category, plus the taxonomy of free-tier walls with verified examples |
| `get_china_ai_rules` | Two gates for publishing to mainland China: vendor terms, and the AI-content labelling duty on top |
| `explain_missing_figure` | Why a figure is missing — the vendor refuses to publish, official pages contradict each other, or no official page exists |
| `watch_free_tier_changes` | Subscribe a webhook to verified free-tier changes: when a watched allowance or licence term moves (checked daily), a sourced JSON payload arrives the same day; 3 tools free |
| `monitor_new_agents` | Source-backed list of AI agents and MCP servers: filter by audience, category, transport, origin (hand-curated or official MCP registry) and `since` a date, so an agent can poll it like a changelog |
| `get_agent` | One record by slug: official page, repository, audiences, and the date each URL last answered |

**11 resources** (pull whole datasets in one call): `baipiaoji://limits` · `://directory` · `://quotas` · `://myths` · `://workflows` · `://changes` · `://no-source` · `://insights` · `://agents` · `://dataset` · `://site-journeys`

**4 prompts** (they appear in your client's prompt picker): `audit-my-ai-stack` · `pick-a-free-tier` · `fact-check-a-free-tier-claim` · `watch-my-free-tiers`

REST alternative: `https://baipiaoji.com/api/tools` · OpenAPI: `https://baipiaoji.com/openapi.json` · Registry manifest: [server.json](./server.json)

> 仓库 topics 请设置：`mcp` `mcp-server` `ai-tools` `free-tier` `dataset`（目录站按 topics 爬取收录）

## AI agents & MCP servers directory ｜ Agent 与 MCP 目录

The same site keeps a directory of AI agents and MCP servers. A record goes in only after its official page or repository answered on the day it was added, and every URL carries the date it last answered. Records pulled from the [official MCP Registry](https://registry.modelcontextprotocol.io/) show the publisher's own description, unedited.

同一站点维护一份 AI Agent 与 MCP 服务器目录：官方页面或仓库当天可访问才收录，每个链接都带最近一次可访问的日期；来自官方 MCP 注册表的条目只展示发布者自己的描述，不改写。

- 🧭 Directory（英文）: https://baipiaoji.com/en/agents/ ｜ 中文: https://baipiaoji.com/agents/ — <!--agents-count-->7202 records<!--/agents-count--> (list dated <!--agents-date-->2026-12-29<!--/agents-date-->)
- 🔌 MCP servers with check dates: https://baipiaoji.com/en/agents/c/mcp
- 🛡️ **Pre-install `SKILL.md` & `.mcp.json` supply-chain / OWASP AIBOM static check** (scan third-party skills & MCP configs for unpinned `npx`/`curl` pipes, Trojan Unicode, leaked API keys, and AGPL/CC-BY-NC license traps — 0 local file upload): https://agiscorecard.com/skillshield ｜ 中文: https://agiscorecard.com/zh/skillshield (`claude mcp add --transport http skillshield https://agiscorecard.com/api/skillshield/mcp`)
- 📦 Whole list as JSON: https://baipiaoji.com/agents.json (English: https://baipiaoji.com/en/agents.json)
- 📰 RSS of newly added records: https://baipiaoji.com/en/agents/feed.xml
- 🤖 From an MCP client: `monitor_new_agents` with `{"since": "2026-09-20", "transport": "mcp-remote"}`

## Why this exists ｜ 为什么做这个

Most "best free AI tools" lists repeat figures nobody can trace. This dataset does the opposite: a number is published **only** when an official vendor page states it, and the date it was checked travels with it. When a vendor publishes no figure, the entry says so instead of carrying a guess — for AI chat assistants, for instance, only 1 of 10 vendors publishes a message count at all.

多数「免费 AI 工具榜单」转述的数字查不到出处。这份数据集反过来做：**只有官方页面写明的数字才发布**，并带上核实日期；官方没公布的如实标注「未公布」，而不是填一个猜的数——比如对话助手这一类，10 家里只有 1 家真的公布了条数。

Figures that cannot be traced to an official page are deliberately absent — 134 of the 703 listed tools have a verified ceiling.
查不到官方来源的数字一律缺席：目前 703 个工具中 134 条已核实。

- 📄 In this repo: [limits.json](./limits.json) ｜ [limits.md](./limits.md) — synced daily from [baipiaoji.com](https://baipiaoji.com/en/)（每日自动同步）
- 📊 **Machine-readable CSV dataset (CC-BY-4.0):** <!--csv-summary-link-->[datasets/free-ai-tiers-summary-2026-12.csv](./datasets/free-ai-tiers-summary-2026-12.csv)<!--/csv-summary-link--> · [datasets/free-ai-tiers-latest.csv](./datasets/free-ai-tiers-latest.csv) · [Schema & methodology](./datasets/README.md) (<!--csv-meta-->134 verified rows · snapshot 2026-12-29<!--/csv-meta-->; generated straight from `limits.json` with zero estimated quotas)
- 🧮 Structured comparison data（可比较的结构化对照，非散文）: https://baipiaoji.com/en/quotas.json — what each vendor meters, when it resets, whether a figure is published
- 🧾 Myth checks（流言核查，含哪些流传数字查无出处）: https://baipiaoji.com/en/myths.json ｜ https://baipiaoji.com/myths.html
- 📚 Whole dataset in one file: https://baipiaoji.com/llms-full.txt
- 📊 Embeddable daily-quota widget: `<iframe src="https://baipiaoji.com/en/widget/daily.html" width="100%" height="320" style="border:0"></iframe>`
- 🧭 **Interactive comparison boards, leaderboards & calculators:** [AI Video Quota & Licence Planner](https://baipiaoji.com/en/video-quota-planner) · [AI Coding Free-Tier Board](https://baipiaoji.com/en/coding-quota-board) · [LLM API Quota Calculator](https://baipiaoji.com/en/llm-api-calculator) · [AI Search Quota Transparency Board](https://baipiaoji.com/en/search-quota-board) · [AI Free-Tier Shrinkflation Leaderboard](https://baipiaoji.com/leaderboard/shrinkflation)
- ⏰ **Jan 2027 Deadline Brief (Google Vids 25/mo ends `2027-01-31`):** [datasets/video-research-deadline-brief-2027-01.md](./datasets/video-research-deadline-brief-2027-01.md) — official ceilings & commercial-rights check for [Google Vids](https://baipiaoji.com/tools/google-vids?utm_source=github&utm_medium=referral&utm_campaign=verified_free_tiers_jan2027), [Google Flow](https://baipiaoji.com/tools/google-flow?utm_source=github&utm_medium=referral&utm_campaign=verified_free_tiers_jan2027), [Runway](https://baipiaoji.com/tools/runway?utm_source=github&utm_medium=referral&utm_campaign=verified_free_tiers_jan2027), [Consensus](https://baipiaoji.com/tools/consensus?utm_source=github&utm_medium=referral&utm_campaign=verified_free_tiers_jan2027), and [Kimi](https://baipiaoji.com/tools/kimi?utm_source=github&utm_medium=referral&utm_campaign=verified_free_tiers_jan2027).
- 🏷️ **For AI tool & MCP maintainers (free reciprocal badge fast-track):**
  - Embed a live self-hosted SVG badge in your homepage/footer HTML (for `/api/verify-badge` verification) or GitHub README:
    - HTML: `<a href="https://baipiaoji.com" target="_blank" rel="noopener"><img src="https://baipiaoji.com/assets/featured-badge.svg" alt="Featured on BaiPiaoJi" width="176" height="32" /></a>`
    - Markdown (README visibility; GitHub adds `rel="nofollow"`): `[![Verified Free Tier on BaiPiaoJi](https://baipiaoji.com/assets/featured-badge.svg)](https://baipiaoji.com)`
  - Submit or verify live: [submit](https://baipiaoji.com/submit) · [verify your badge](https://baipiaoji.com/submit#statusCheck) — **$0 reciprocal badge fast-track** (embed the HTML badge on your own domain and verify live via `/api/verify-badge` for 7-day priority editorial review; standard directory links carry `rel="noopener nofollow"`), or optional `$29` no-backlink Creem fast-track (24–48h priority editorial verification + featured placement with `rel="sponsored"` per Google link-spam policy; 100% refund if eligibility fails).
- 🔗 **Related open-source & edge readiness tools:** [SiteReady AI (`llms.txt` v2.1, WCAG 2.2 BFSG & EU Battery DPP Checker)](https://siteready.agiscorecard.com/ai-agent-readiness-checker) · [SourceRadar (2026 US Tariff & 1688 Sourcing Margin Pack)](https://source.agiscorecard.com/sourcing-margins)

## Automated Shrinkflation Alerts (`n8n`)

Import [`templates/n8n/ai-free-quota-shrinkflation-slack-alert.json`](./templates/n8n/ai-free-quota-shrinkflation-slack-alert.json) into `n8n` and set `SLACK_WEBHOOK_URL` to poll [`https://baipiaoji.com/api/changes`](https://baipiaoji.com/api/changes) daily for silent AI free-tier cuts, quota resets, and commercial-use policy changes — automatically linking affected tools, the [AI Video Quota & Licence Planner](https://baipiaoji.com/en/video-quota-planner), and the latest CC-BY-4.0 CSV snapshot.

## Verified limits (EN)

| Tool | Free-tier ceiling | Checked |
|---|---|---|
| [DeepSeek](https://baipiaoji.com/en/tools/deepseek.html) | 网页与 App 端对话免费使用，支持文件上传与长文本对话；官方页面未公布具体条数上限，也未见任何会员/订阅档位（注：chat.deepseek.com 当前已有 Expert Mode / Instant Mode 的模式分档，各模式是否另有额度，官方页面未公布）。官方协议里明确的另一件事更重要：**输入与输出可用于个人使用、学术研究、衍生产品开发乃至训练其他模型（原文点名「模型蒸馏」）**——这个使用权范围在免费对话产品里相当宽松。同一份用户协议也写明输入与对应输出可能被用于模型训练与服务优化，用户可在产品内通过关闭「数据用于优化体验」选择退出。 | 2026-08-13 |
| [Kimi（月之暗面）](https://baipiaoji.com/en/tools/kimi.html) | 官方帮助中心明确：会话入口的主力模型（现为 K2.6）对所有用户免费、**不消耗会员额度**；单轮上下文约 128K tokens（官方口径约 5–6 万汉字）。免费档在官方会员体系里有正式名称——**Adagio（慢板）**，往上是 Andante（行板，49 元）与 Moderato（中速，99 元）。会员额度池是另一套：**所有高级功能共享同一个池**（Agent 系列、深度研究、PPT、文档、表格、Kimi Code、Kimi Work、Kimi Claw 等），按实际 token 消耗扣除，不是每个功能各给一份。 | 2026-08-12 |
| [通义千问](https://baipiaoji.com/en/tools/tongyi.html) | 开发者侧（阿里云百炼）官方明码：首次开通的新用户，平台主流模型**每款赠送 100 万免费 tokens**（输入+输出合计）；各模型、乃至同一模型的不同快照版本，免费额度相互独立，不合并、不转移、不共享。自 2025 年 9 月 8 日 11 点起首次开通百炼的用户，新人免费额度**有效期 90 天**（该时点前已开通的用户有效期不变，可能不足 90 天）；额度用尽或过期后自动失效，官方明示不支持补发、延期或重置。对话端（通义千问网页/App）免费使用，但对话轮次、文件大小、绘图张数等**免费档具体限制，官方文档仍未明示**；网络流传的排队、文件大小、绘图张数等数字出自阿里云开发者社区文章及第三方测评，非官方口径，本站不采信。另注：官方权益页面自称可调整权益形式、数量与价值，以当期页面展示为准。 | 2026-08-13 |
| [ChatGPT](https://baipiaoji.com/en/tools/chatgpt.html) | **2026-08-06 官方公告：免费档默认模型改为 GPT-5.6 Luna，并获得「无限日常文本对话」（unlimited text chats），另加一个用于难题的 Think 按钮。**时序要看清——官方原文说 Luna 成为免费档与 Go 档默认模型是「本周」，无限文本对话与 Think 按钮则是「下周起」，所以看到这条时未必已经全量到你账号。而且「无限」有两处明确的边界：一是**仅限文本**，文件上传、图片与其他工具的额度限制照旧；二是官方写明受**滥用防护（abuse guardrails）**约束。此前的口径仍然成立并继续适用于非文本部分：官方帮助中心明确「免费档的模型用量有限制」且不公布具体条数——官方口径是「达到上限时会在界面提示上限与重置时间」。未登录用户无法使用最新旗舰模型。任何第三方流传的「免费版每 X 小时 Y 条」都没有官方出处。 | 2026-08-07 |
| [Google Gemini](https://baipiaoji.com/en/tools/gemini.html) | 免费档按「算力用量」计量而非固定条数：官方明示用量取决于提示词的长度与复杂度、上传文件的数量与大小、对话长度、所用模型与功能。限额每 5 小时刷新一次，另有周度上限。 | 2026-12-26 |
| [GitHub Copilot Free](https://baipiaoji.com/en/tools/github-copilot.html) | Copilot Free 档每月 2,000 次代码补全 + 50 次对话请求（对话含 Edits、按高级请求计），官方文档与官方博客双确认；无需订阅、VS Code 内直接开通。 | 2026-08-03 |
| [通义灵码](https://baipiaoji.com/en/tools/tongyi-lingma.html) | 已于 2026-05-20 更名为 Qoder CN（官方公告）：社区版免费，基础代码补全与问答明确不计费；个人专业版每月 2,000 Credits（用于 Repowiki、Quest、Subagent、多文件生成、长文本等高级能力），当月有效不结转。 | 2026-08-03 |
| [Trae（字节跳动）](https://baipiaoji.com/en/tools/trae.html) | 注意区分两个版本：国际版（trae.ai）免费档为每月 5,000 次代码补全 + 最多 2 个并发云任务（官方定价页明码），Pro $20/月不限补全；国内版（trae.com.cn）为独立 SKU，本条数字不适用于国内版。 | 2026-08-03 |
| [Windsurf](https://baipiaoji.com/en/tools/windsurf.html) | 免费档每月 25 个 prompt credits（官方文档明码）；Tab 补全免费使用。注意：Windsurf 已并入 Cognition（Devin）体系，官方定价与文档页现以 Devin 品牌展示。⚠ 2026-09-20 runner 直接抓取的官方定价页已不再列 credits 数字：Free 档写的是「Light quota to code with agents」、模型可用性受限、行内编辑与 Tab 补全不限量——25 credits 是 08-03 的官方文档口径，两者出现在不同日期的不同官方页面，本站两条都保留、不替你选，下次文档复核再定。 | 2026-08-03 |
| [即梦 AI](https://baipiaoji.com/en/tools/jimeng.html) | 官方站内多处功能页给出同一口径：每天最多可获得 150 个免费积分；按官方举例，图像类操作约 3 积分一次（约 50 次生成/天），图像扩展每天最多 50 张。 | 2026-08-06 |
| [LiblibAI 哩布哩布](https://baipiaoji.com/en/tools/liblib.html) | 免费用户每日登录赠送 20 积分，约可生成 40 张图或 2 个视频（官方会员页口径），可用平台上百个图像/视频模型，另含 3GB 云存储。 | 2026-08-06 |
| [Canva 可画](https://baipiaoji.com/en/tools/canva.html) | 设计基础功能免费不限；AI 功能两套额度（官方帮助中心明码）：Magic Write 免费档共 50 次——是终身总量不是每月；其余 AI 工具走按月发放的 AI 用量池（免费档具体数额官方帮助中心按功能列示，随版本调整）。另有一条独立于 AI 的官方额度：**免费档可上传 5GB 素材**。 | 2026-08-06 |
| [Recraft](https://baipiaoji.com/en/tools/recraft.html) | 免费档每天自动发放积分（官方页面同时出现 30/天与 50/天两种口径，以账户内实际到账为准）；栅格图 1 积分/张、矢量图 2 积分/张，日积分不结转。 | 2026-08-06 |
| [可灵 AI（快手）](https://baipiaoji.com/en/tools/kling.html) | 非会员每日登录赠送 66 灵感值，约够生成 6 个标准模式视频（每个 5 秒）；当日不用不结转。 | 2026-08-06 |
| [海螺 AI（MiniMax）](https://baipiaoji.com/en/tools/hailuo.html) | 官方口径：新模型上线期可能提供**每日免费试用积分**（当日刷新、不累积）；2025-06-18 起注册的新用户另有一次性欢迎积分包，**授予后 3 天到期**、每人限一份。官方同时给出积分消耗参考：768p 6 秒 25 积分、768p 10 秒 50 积分、1080p 6 秒 50 积分。 | 2026-08-06 |
| [Runway](https://baipiaoji.com/en/tools/runway.html) | 免费计划为一次性发放 125 积分：不过期、但用完永不续发（官方帮助中心专页明码，注意不是「每月 125」）；可用模型范围也少于付费档。2026-09-21 官方定价页复核一致：Free $0/月，125 积分一次性发放、不过期，含 5GB 素材存储。 | 2026-09-21 |
| [Gamma](https://baipiaoji.com/en/tools/gamma.html) | 注册即得 400 credits，一次性发放，**不按月刷新**。官方给出的消耗量级参考：10 页卡片 + 5 张基础模型配图约 20–60 credits；20 页卡片 + 15 张高级模型配图约 320–1,070 credits——所以「够做几份演示」的说法只在用基础模型时成立。 | 2026-08-04 |
| [讯飞星火](https://baipiaoji.com/en/tools/xinghuo.html) | 开发者侧（讯飞开放平台）默认免费版含一定免费资源、可按需升级；官方用户协议明确写着：**免费套餐的规则、可免费使用的产品与配置会随业务需求随时调整，不同时期的用户可能拿到不同规格**，部分产品限量领取。因此本站不写具体数额——不是查不到，是官方明说它会变。 | 2026-08-04 |
| [WPS AI](https://baipiaoji.com/en/tools/wps-ai.html) | 免费版每日约 10 次 AI 额度（官方文章口径「10 次左右」），覆盖 AI 写作、改写、总结、生成 PPT 等基础场景。 | 2026-08-02 |
| [Google AI Studio](https://baipiaoji.com/en/tools/google-ai-studio.html) | 免费可用性取决于具体模型与功能，先看定价页对应条目。RPM（每分钟请求）、TPM（每分钟输入 token）、RPD（每日请求）三项独立计限，触到任一项都会受限。配额按项目（Project）计算，同项目多建 API Key 不会增加额度；分层与账号状态也会影响限额，以 AI Studio 当前项目的实测限额页为准。仅每日请求额度在太平洋时间午夜重置，旧版固定日额数字不能代表你当前项目的额度。**2026-12-27 复核新增省额与全栈免费托管上限**：① Gemini API 支持**服务端原生文件切片（File Slicing Controls）**，直传 PDF、Office 文档/表格与音视频时可指定页码、单元格范围或时间段，**仅按模型实际检视的切片计收 token**（纯文本略读比整页渲染省约 14 倍 token）；② AI Studio 全栈 Build 模式对合资格账号（无当前或历史付费 Google Cloud Billing 记录的个人 `@gmail.com`）开放免绑卡 **Google Cloud Starter Tier**，免费在线应用上限已从 2 个提至 **最多 10 个 Cloud Run 实例**（**与 Google Antigravity Apps 共享同一 Starter Tier 项目的 10 应用总池**），含最多 2 个 Cloud SQL PostgreSQL 开发版实例与共享配额 Cloud Firestore（`1 GiB` 存储、每日 `50,000` 读 / `40,000` 写、每月 `10 GiB` 出站流量）。 | 2026-12-27 |
| [硅基流动 SiliconFlow](https://baipiaoji.com/en/tools/siliconflow.html) | 新用户注册即送 14 元平台额度（官方口径约合 2,000 万 Qwen1.5-14B tokens）；完成实名认证再得 16 元通用代金券（官方「推荐官」计划页，可用于 API 调用、批量推理、微调乃至 Pro 模型）。另有部分小模型长期免费调用（见官方价格页）。 | 2026-08-03 |
| [Groq](https://baipiaoji.com/en/tools/groq.html) | 免费层不限总量、按速率限流，无需绑卡。各模型限额不同，常被引用的典型档位约 30 次/分钟、6,000 tokens/分钟、14,400 次/天；以控制台 rate-limits 页的实时数字为准。 | 2026-08-02 |
| [智谱开放平台](https://baipiaoji.com/en/tools/zhipu-glm.html) | 官方文档设有专门的「免费模型」板块：GLM-4-Flash-250414、GLM-4.7-Flash（30B 级，200K 上下文、最长 128K 输出）等 Flash 系列 API 调用免费。 | 2026-08-01 |
| [Cloudflare Workers AI](https://baipiaoji.com/en/tools/cloudflare-workers-ai.html) | 每天 10,000 Neurons 免费（Neurons 是 Cloudflare 统一的推理计量单位，token/图块/音频分钟都折算进去），Workers Free 与 Paid 计划都含这份额度，每天 00:00 UTC（北京时间 08:00）重置。 | 2026-09-16 |
| [豆包（字节跳动）](https://baipiaoji.com/en/tools/doubao.html) | 官方未公布具体数字。登录后可免费使用对话、写作、翻译、编程等功能，官网未标注条数或频次上限；Seedance 2.0 视频生成模型已接入豆包，厂商研究站称登录即可免费使用，但未公布免费生成条数；云盘对普通账号提供「一定额度」的免费云存储空间，官方未明示容量。《豆包付费服务协议》将会员分为标准/加强/高级三档，声明开通会员可「解锁 AI 功能的更多使用额度」，并把具体权益推给「产品页面及服务权益实际展示为准」——即数字只在登录后的会员订阅页/产品界面动态展示，站外无法核验。 | 2026-08-13 |
| [文心一言（百度）](https://baipiaoji.com/en/tools/wenxin.html) | 官方公告自 2025-04-01 零时起全面免费：PC 与 App 端全部用户可用文心系列最新模型，此前需付费会员才能用的超长文档处理、专业级检索增强、高级 AI 绘画与深度搜索一并放开；文心 5.0 上线后 C 端同样免费可用。官方未公布对话条数或频率上限。 | 2026-08-17 |
| [Claude](https://baipiaoji.com/en/tools/claude.html) | 免费档按「滚动 5 小时会话窗口」计量：额度用尽后到窗口重置为止。官方明说**可发条数随需求量浮动**，且受对话长度与复杂度、所用功能、所选模型、推理强度等因素影响——因此官方不公布固定条数。2026-08-12 复核：机制与官方措辞均未变化，第三方广为流传的「每 5 小时 40 条」仍然只有第三方出处、官方从未公布，本站继续不采信。 | 2026-08-12 |
| [Cursor](https://baipiaoji.com/en/tools/cursor.html) | 先看你是哪类账户。**当前新用户进入 The X Subscription**：Free $0/月，官方只写有限 AI 用量、有限 Agent 请求和有限 Chat 请求，仍不公布具体次数；Plus $8/月仅支持 Grok 模型。**旧 Cursor 订阅不会自动失效**：Hobby、Start、Pro、Pro+、Ultra 及旧 Teams 继续按原价格和功能运行，除非用户主动更改或取消；切换到 X Subscription 是可选且不可逆。2026-09-25/09-28 旧定价页曾把 Hobby 写成无需绑卡、有限 Agent 请求、可用 Composer，也没有具体数字；旧传言“2,000 补全 + 50 次请求”不再适用于当前方案。 | 2026-11-01 |
| [文心快码 Comate（百度）](https://baipiaoji.com/en/tools/comate.html) | 个人免费版：**轻量模型不限量使用**；智能体（Agent）请求按各模型消耗的 token 计额度，**额度用尽后自动切换回轻量模型继续可用**——不是直接停摆。个人免费版智能体额度的具体数值官方未在可核实页面明示，因此不写数字。 | 2026-08-04 |
| [Cline](https://baipiaoji.com/en/tools/cline.html) | 扩展本身开源免费、对个人开发者完全免费，无订阅、无速率限制、对推理不加价；代码在本机运行、用你自己的 Key，不经过官方服务器。新用户另有一份免费额度（官方称无需绑卡，具体数额未在可核实引文中给出）。 | 2026-08-04 |
| [Qoder（阿里）](https://baipiaoji.com/en/tools/qoder.html) | 新用户免费试用两周，含 1000 Credits、不限量代码补全、Next Edits、Quest 模式与 Repo Wiki。正式免费档的额度官方未公布明确数字，本站不写没锚点的数。 | 2026-08-02 |
| [通义万相](https://baipiaoji.com/en/tools/tongyi-wanxiang.html) | 走阿里云百炼开通时自动发放新人免费额度，额度按「成功生成的输出图片数量」计，有效期 90 天（官方 FAQ 口径；具体张数官方未在可核实引文中给出，不猜测）。网页版每日赠送次数官方同样未公布。 | 2026-08-06 |
| [文心一格（百度）](https://baipiaoji.com/en/tools/yige.html) | 电量通过任务免费领取：首次登录、每日签到、分享任务等（官方口径明确机制）；单次任务的电量数额官方未公布，第三方数字不采信。 | 2026-08-06 |
| [Leonardo AI](https://baipiaoji.com/en/tools/leonardo.html) | 免费档每天发放 150 个快速 tokens，每 24 小时重置；当天没用完不结转、过期作废（官方帮助中心明码）。 | 2026-08-03 |
| [Ideogram](https://baipiaoji.com/en/tools/ideogram.html) | 免费档每周 10 个慢速积分——最多 10 次生成、约 40 张图，每周六 00:00 UTC 重置（官方文档明码）；慢速队列逐个排队处理，等待时长看平台负载。 | 2026-08-06 |
| [Krea AI](https://baipiaoji.com/en/tools/krea.html) | 免费档为每日补充的算力额度（用完等次日刷新），可用图像/视频/3D/口型的基础模型——机制为官方定价页明示，但具体数额官方未公布，第三方数字不采信。 | 2026-08-06 |
| [Vidu（生数科技）](https://baipiaoji.com/en/tools/vidu.html) | 免费档每月发放免费积分（官方页面同时出现 40 与 80 两种口径，具体以站内到账为准），另有错峰模式（Off-Peak）不消耗积分即可生成。 | 2026-08-06 |
| [PixVerse（爱诗科技）](https://baipiaoji.com/en/tools/pixverse.html) | 免费档每日赠送积分，官方博客口径为每天 30–60 积分、具体数额以应用内为准；生成结果带水印。 | 2026-08-02 |
| [智谱清影](https://baipiaoji.com/en/tools/qingying.html) | 免费版开放使用（发布时官方口径为「免费不限量」），生成需排队，单次约 5 秒、分辨率 1440×960，带水印。 | 2026-08-06 |
| [Luma Dream Machine](https://baipiaoji.com/en/tools/luma.html) | 免费档为限量试用积分（按月发放），官方页面未公布具体数额；第三方流传的「每天 5 次」在官方定价与帮助页均查不到，不予采信。生成结果带水印。 | 2026-08-03 |
| [Google Flow](https://baipiaoji.com/en/tools/google-flow.html) | **没有订阅的账号每天 50 个 Google Flow 积分**，官方帮助中心明码，用于试用；合格的 Workspace 套餐（Business Starter/Standard/Plus、Enterprise Starter/Standard/Plus、G Suite Legacy 免费版、Education Standard/Plus、Google AI Pro for Education）同样是 **50 积分/天**，不额外收费。免费积分**只能用于 Veo 3.1 的 Lite、Fast、Quality 三档生成**。各档消耗的积分数不同，但官方帮助页在可核实引文中没有列出每档具体数字，第三方文章流传的数字不予采信。 | 2026-08-06 |
| [飞书妙记](https://baipiaoji.com/en/tools/feishu-miaoji.html) | 基础版每个自然月、每位用户可累计使用 300 分钟妙记语音转文字（涵盖会议录制、录音、本地文件上传、云文件导入四个场景），每月 1 号恢复额度。**会中字幕不占用这份额度**。 | 2026-08-04 |
| [AiPPT](https://baipiaoji.com/en/tools/aippt.html) | 免费档官方三条明码：600MB 文件存储、每月 150 次 AI 生图、每天 1000 次 AI 助手调用。生成的作品可下载 PDF 或在线预览。 | 2026-08-04 |
| [Notion AI](https://baipiaoji.com/en/tools/notion-ai.html) | 免费与 Plus 计划的工作区可获得一份「体验用」的 AI 回复额度（官方帮助中心专页 complimentary AI responses），但**具体条数官方未在当前页面公布**——网上流传的「每人 20 次」出自 2023 年的活动、早已结束，不可采信。Notion AI 现按 $10/人/月 作为加购项提供（年付约 8 折）。 | 2026-08-04 |
| [OpenRouter](https://baipiaoji.com/en/tools/openrouter.html) | 免费账户可用 20+ 个 $0 模型（ID 带 :free）：每天 50 次请求、每分钟 20 次。一次性充值 $10 后，免费模型上限提升至每天 1,000 次（每分钟仍为 20 次），且该笔存款不过期、可用于付费模型。 | 2026-08-03 |
| [Cerebras](https://baipiaoji.com/en/tools/cerebras.html) | 新账号绑定并验证支付方式后获得 $5 免费额度，自发放起 30 天到期，可用于全部公开模型；免费档上下文长度 8,192 tokens。官方文档明确写明：目前不提供会自动续期的免费档，也没有任何模型的「永久免费」额度。 | 2026-08-05 |
| [Mistral AI](https://baipiaoji.com/en/tools/mistral.html) | API 免费档（Experiment 计划）真实存在且覆盖全系模型（含 Mistral Large、Codestral），无需绑卡，但要过两道门：手机号验证 + 同意输入数据用于模型训练。官方已不再公开发布具体限额数字，以控制台 Admin Console → Limits 的实时显示为准；常被引用的典型档位约 1 次/秒、500,000 tokens/分钟、10 亿 tokens/月。 | 2026-08-17 |
| [NVIDIA NIM](https://baipiaoji.com/en/tools/nvidia-nim.html) | 加入免费的 NVIDIA Developer Program 后，可免费调用 NVIDIA 托管的 NIM API 端点做开发与测试（官方措辞「unlimited prototyping」），无需信用卡，覆盖 DeepSeek / Llama / Qwen 等百余个模型。 | 2026-08-01 |
| [Cohere](https://baipiaoji.com/en/tools/cohere.html) | Trial（试用）API Key 每月 1,000 次调用免费，注册即得、无需绑卡。不同端点另有每分钟速率限制：Embed 每分钟 5 次、Chat 每分钟 20 次——月额度没用完也会被分钟级限速卡住。 | 2026-08-05 |
| [Hugging Face](https://baipiaoji.com/en/tools/huggingface.html) | 官方说明每个 Hugging Face 账号每月都会获得一笔 Inference Providers 额度用于试用，可跨多家推理服务商使用——但免费档的具体金额官方未在可核实页面写明。有明码的是 PRO：每月 $2 推理额度，官方另称 PRO 的包含额度是免费档的 20 倍。 | 2026-08-05 |
| [Suno](https://baipiaoji.com/en/tools/suno.html) | 免费档每天刷新 50 积分，官方口径约可创作 10 首短曲；音频上传上限 1 分钟；作品可设为仅链接可见或发布到个人页。 | 2026-08-04 |
| [ElevenLabs](https://baipiaoji.com/en/tools/elevenlabs.html) | 免费档每月 10,000 credits，约合 10 分钟 Multilingual v2 高质量语音合成（Flash/Turbo 系按 0.5–1 credit/字符折算，能换更多分钟数）。 | 2026-08-02 |
| [Fish Audio](https://baipiaoji.com/en/tools/fish-audio.html) | 免费档每月 8,000 积分、每月重置，约合 7 分钟 S1 高质量音频（每分钟约 600–625 积分，官方定价页明码）；另有官方博客宣布的 S2.1 Pro 免费 TTS API（合理使用范围内不限量）。 | 2026-08-03 |
| [DeepL](https://baipiaoji.com/en/tools/deepl.html) | 开发者 API Free 档每月 500,000 字符，无每日限制、用完当月即停（官方文档明示）。网页免费版单次翻译有字符上限，但官方未公布具体数字，超长文本需分段。2026-09-21 官方定价页的档位对比表补上了网页/应用免费版的月度口径：文本翻译 50,000 字符/用户/月、文件翻译 1 份/月、保存 1 次翻译（单次粘贴的字符上限官方仍未给数字）。 | 2026-09-21 |
| [彩云小译](https://baipiaoji.com/en/tools/caiyun.html) | 网页/文本翻译基础功能免费使用；开发者侧官方明码：开放平台注册即送 100 万字符翻译额度、有效期 1 个月、到期自动清零（按原文字符计、含空格标点）。 | 2026-08-03 |
| [QuillBot](https://baipiaoji.com/en/tools/quillbot.html) | 免费版按「单次输入」限长：改写器（Paraphraser）单次最多 125 词；摘要器（Summarizer）单次最多 1,200 词（均为官方帮助中心明码）。改写模式也仅开放基础两种。 | 2026-08-03 |
| [Grammarly](https://baipiaoji.com/en/tools/grammarly.html) | 免费档每月 100 次生成式 AI prompts（官方支持中心明码；Premium 为 1,000 次/月，Pro/教育版 2,000 次）；基础语法与拼写检查不占该额度。 | 2026-08-03 |
| [秘塔 AI 搜索](https://baipiaoji.com/en/tools/metaso.html) | 官方用户协议确认免费（普通）用户每日可领到一定额度的「刷新积分」，但官方明确写明「具体数额以服务页面显示为准」，未在任何可检索到的厂商页面公布具体数字。官方也从未说过「不限次数」——协议写的是按积分计费：普通模型回答 1 积分，DeepSeek 模型回答 3 积分，第一次工具调用不消耗积分、从第二次起每次 1 积分（消耗=(工具调用-1)+模型回答）。因此免费档是「有额度但官方不公布数字」，不是无限。 | 2026-08-13 |
| [Perplexity](https://baipiaoji.com/en/tools/perplexity.html) | 官方未公布可用的整体免费额度数字，且官方页面之间互相矛盾。现行帮助中心只写「免费档可使用顶级 AI 模型，但每周用量有限」，以及「免费档可以用 Best 和有限次数的 Pro Search，但不能手动选择高级搜索模型」——两处都明确承认「有限」却都不给数字，计量单位为「每周」。另有一篇旧版帮助文仍写着「每天 5 次 Pro Search、3 次文件上传」，与现行页面在两个维度上直接冲突（给数字 vs 不给数字、按天 vs 按周），且该文仍使用 Pro Search / sessions / Discover 这套旧产品词汇，判为未同步的过期页面，不予采信。官方博客另写过「免费用户每月 3 次」用于体验高级数据源集成的检索，但该数字只覆盖这一个子功能、不等于整体额度，且同属旧版结构期的发布公告，是否适用于现行套餐同样未获现行页面确认，因此本站不将其作为免费额度发布。关于「基础搜索不限次数」：官方自有页面上未见此说法，流传的 unlimited quick / basic searches 均出自第三方站，本站不予断言。 | 2026-08-13 |
| [NotebookLM（Google）](https://baipiaoji.com/en/tools/notebooklm.html) | 免费档官方明码四组数字，2026-08 复核仍是现行口径：最多 100 个笔记本、每本最多 50 个来源（单源上限 50 万词，本地上传单文件最大 200MB）、每天 50 次对话提问、每天 3 次音频概览（AI 播客）生成。注意：产品已官方更名为 Gemini Notebook，帮助中心迁到 support.google.com/gemininotebook（旧 /notebooklm/ 路径同 answer ID 仍可达），但这四个数字随更名未发生变化。官方未在自有页面公布免费档的视频概览 / 报告 / Deep Research 的具体次数——流传的「每天 3 次视频概览、每天 10 份报告、每月 10 次 Deep Research」只见于第三方博客，本站不采信。 | 2026-08-13 |
| [Felo Search](https://baipiaoji.com/en/tools/felo.html) | 官方现行免费额度未能确认，本站暂不给出具体数字。此前记录的「高速搜索（Quick Search）不限次数 + 专业搜索（Pro Search）每天 5 次」只见于 felo.ai 上的博客文章，与另一篇宣布个人订阅改为统一积分制、所有功能共用同一积分池的官方博客直接冲突——「不限次」与「共用积分池」不可能同时成立，说明旧表述至少已有官方未说明的边界。厂商既未下线旧页面，也未说明旧口径是否废止。同时，积分制公告中「Standard accounts 每天获得 200 积分」的 Standard 是否就是免费档，官方措辞未作界定，不能直接当作免费额度写入。本次复核无法访问 felo.ai 当期定价页（felo.ai/pricing、felo.ai/en/pricing），故按「官方现行数字未确认」处理：免费档的专业搜索次数与每日积分数均记为未确认，待能实读官方定价页当期免费档那一栏后再补。 | 2026-08-13 |
| [Consensus](https://baipiaoji.com/en/tools/consensus.html) | 免费档每月 15 条 Pro message（AI 综述，单次最多汇总 20 篇论文）+ 每月最多 3 次 Deep review（文献级综述，单次最多 50 篇论文）；官方特别说明：免费用户每跑一次 Deep，也会同时扣掉一条 Pro message 额度。 | 2026-08-13 |
| [Grok（xAI）](https://baipiaoji.com/en/tools/grok.html) | 免费档可用，但**官方不公布具体条数**——x.ai 定价页与 Grok 官方 FAQ 都只说「Grok 免费起步」，没有给出免费档每天/每周多少条。任何第三方流传的「免费版每 X 小时 Y 条」都没有官方出处，本站不转述。真正写明的是**额度的结构**：付费 SuperGrok 各档共用**一个按周结算的用量池**（跨产品共享，不是每个功能各给一份）。另有一个常见的张冠李戴要避开：**xAI 文档里能查到的速率限制（RPS/TPM）是 API 团队配额，不是网页版与 App 的免费额度**，两者不能互相代入——按 API 的 RPS 去推网页版每天能聊多少，得出的数字没有意义。 | 2026-08-08 |
| [微软 Copilot](https://baipiaoji.com/en/tools/ms-copilot.html) | 免费档每天 15 个 boosts（加速额度）用于生成图片，每 24 小时刷新；官方同时说明免费用户在非高峰时段可使用最新 AI 模型。boosts 用尽后仍可继续生成图片，只是速度变慢——官方未对免费出图给出每日总量上限。 | 2026-08-08 |
| [Poe](https://baipiaoji.com/en/tools/poe.html) | 官方未公布免费档的具体额度。Poe 帮助中心（help.poe.com）只说明机制：非付费用户每天获得一批计算积分（compute points），积分在每 24 小时周期结束时重置、不结转，订阅用户获得的积分数高于免费用户。在可检索到的官方页面文本（帮助中心 FAQ、poe.com/subscription_plans）中，均未出现免费档「每日 N 积分」的固定数字，实际余额只在产品界面内显示。不同模型每条消息扣的积分差异很大，因此官方也没有给出免费档能发多少条消息。（第三方口径从 300 到 3000 互相打架，一概不采信。）  配套 wall 建议改为：积分耗尽后无法继续向消耗积分的模型发消息；帮助中心的处理口径是「不结转，需要更多就等次日续发，或现在付费购买」，官方博客与购买 FAQ 另给出加购积分约 $30/100 万积分的换算。订阅档位价格与各档积分数不写入本条——官方定价页当前同时呈现「starting at $4.99/month」与年付折算「$4.17/mo」两种起价口径，且无法核实旧的 $9.99 档是否仍在售；原记录中的「每日 10,000 积分」只见于第三方，直接删除，不用新价替换。 | 2026-08-13 |
| [GitHub Models](https://baipiaoji.com/en/tools/github-models.html) | 免费用量按模型分档限流（RPM/RPD/单次 tokens/并发四个维度，官方文档明示机制）：常被引用的典型档位为低档模型约 150 次/天（如 GPT-4o mini 档）、高档约 50 次/天（如 GPT-4o 档）；各模型实时限额以官方 rate limits 表为准。 | 2026-08-03 |
| [MarsCode（字节）](https://baipiaoji.com/en/tools/marscode.html) | 产品线已合并：豆包 MarsCode 编程助手于 2025 年正式升级为「Trae 插件」，原网站并入 Trae 入口、账号体系互通（字节官方公告）；免费权益随 Trae 体系走，插件形态的基础补全与问答免费。 | 2026-08-03 |
| [Continue](https://baipiaoji.com/en/tools/continue.html) | Apache 2.0 开源（仓库 LICENSE 可查），VS Code / JetBrains 插件与 CLI 全部免费，无额度概念；支持自带任意模型供应商（OpenAI、Anthropic、Azure、Mistral 等）用于对话、改写、补全与向量化，官方文档还给出自托管开源模型的部署指引。 | 2026-08-04 |
| [Aider](https://baipiaoji.com/en/tools/aider.html) | Apache 2.0 开源、经 PyPI 分发，工具本身完全免费无额度概念；BYO-LLM 设计：自带各家 API Key，或直接指向本地 Ollama / LM Studio / 任意 OpenAI 兼容端点——跑本地模型时整条链路零成本。直接在本地 Git 仓库里改代码并自动提交。 | 2026-08-04 |
| [v0（Vercel）](https://baipiaoji.com/en/tools/v0.html) | 免费档现按 tokens 折算 credits 计量（官方博客明示新定价：输入/输出 tokens 计费，并称新制下免费档可用量比旧制更多）；旧口径「每天 7 条消息」已被 token 计量取代，攻略再引用即过时。具体免费 credits 数额以账户页实时显示为准。 | 2026-08-03 |
| [Bolt.new](https://baipiaoji.com/en/tools/bolt.html) | 免费档双重上限（官方支持文档明码）：每天最多 300,000 tokens、每月总量 1,000,000 tokens——注意网上流传的「每天 150K」是旧口径。2026-09-21 官方定价页复核一致：Free $0 仍写 300K tokens 日上限、1M tokens 月上限；免费档另有网站带 Bolt 品牌标识、单文件上传 10MB、托管站点最多 333k web requests、数据库个数不限。 | 2026-09-21 |
| [Lovable](https://baipiaoji.com/en/tools/lovable.html) | 免费工作区每天发 5 个 build credits，但每自然月上限 30 个（官方文档明码）——实际等于每月只有前 6 天有发放、之后当月归零，这是攻略普遍漏掉的关键机制；另送 4 个应用内 AI 功能试用 credits。 | 2026-08-03 |
| [Replit](https://baipiaoji.com/en/tools/replit.html) | Starter 免费档：Agent 用量为每日发放 credits、月度封顶（官方文档明示机制，数额未公布不采信第三方）；另有月度发布 credits，可免费发布 1 个应用。 | 2026-08-03 |
| [CodeBuddy（腾讯）](https://baipiaoji.com/en/tools/codebuddy.html) | 新用户免费试用 Pro 两周：500 Credits + 每日 50 Credits（每日零点重置）。正式免费档的额度官方未公布明确数字。 | 2026-08-02 |
| [无界 AI](https://baipiaoji.com/en/tools/wujie.html) | 新用户 AI 魔法体验卡每日 0 点补足 15 次免费创作（官方文章明码）；积分获取同样官方明码：注册 +50、实名认证 +100、绑卡 +150、邀请注册 +20/人（实名 +30），2 积分兑 1 次生成（通用/动漫/色彩模型）。 | 2026-08-06 |
| [Bing 图像创作](https://baipiaoji.com/en/tools/bing-image.html) | 官方帮助页口径：每天 15 次「快速生成」免费，用完后快速生成需消耗 Microsoft Rewards 积分（约 10 分一次）；**标准速度生成始终不限量且免费**——这条最实用，不赶时间就没有额度概念。 | 2026-08-06 |
| [Playground AI](https://baipiaoji.com/en/tools/playground-ai.html) | 免费档官方明码三条：自家模型每 3 小时可做 10 次图像编辑（滚动窗口，随时间逐步回血、不是每日一刀切）；接入的第三方高级模型每月仅 3 次；**下载每天 10 张**。 | 2026-08-06 |
| [Civitai](https://baipiaoji.com/en/tools/civitai.html) | 免费白嫖 Buzz 的三条官方路径：每日登录打开生成器即送；浏览带广告页面被动攒蓝 Buzz（0.25/条广告，上限 100/小时、400/天）；每日任务最多再赚 225/天。消耗侧：SD1.5 一张约 1–2 Buzz、SDXL 约 4–6，草稿模式半价（均为官方文章口径）。 | 2026-08-06 |
| [remove.bg](https://baipiaoji.com/en/tools/removebg.html) | 网页版抠图预览分辨率（最高 0.25 兆像素，约 625×400）不限次免费下载；注册送 1 个积分可测试一次高清导出；API 与桌面/插件端每月另有 50 次免费预览调用（官方帮助中心明码）。 | 2026-08-06 |
| [Upscayl](https://baipiaoji.com/en/tools/upscayl.html) | 后端 AGPLv3 开源、完全免费、无额度概念：全部张量计算通过 Vulkan 在本机 GPU 上跑，不联网、不上传，因此不限张数也没有隐私顾虑。最高可放大到 16 倍，内置 Real-ESRGAN、Remacri、Ultramix 等多种模型分别适配照片/纹理/2D 插画。 | 2026-08-06 |
| [Pixlr](https://baipiaoji.com/en/tools/pixlr.html) | 基础在线修图免费使用（带广告）；新用户赠送 20 个 AI 积分、约生成 20 张图（官方博客口径）。免费档另有保存次数限制——机制官方明示，但具体数字未公布，不采信第三方口径。 | 2026-08-06 |
| [吐司 AI](https://baipiaoji.com/en/tools/tusiart.html) | 社区端可免费在线出图（支持 SD 1.5 / SDXL / 混元 DiT 等底模与 LoRA、ComfyUI 工作流），但**每日免费算力的具体数额官方未在可核实页面公布**，不写数字。开发者侧 API 官方明码：算力单价 0.01 元/点，无需自建 SD 环境与显卡。 | 2026-08-06 |
| [Pika](https://baipiaoji.com/en/tools/pika.html) | 免费档可用 Pika 2.5 模型、分辨率限 480p，含 Pikascenes、Pikadditions、Pikaswaps 等特效（Pikaffects 仅图生视频）——以上为官方定价页明示；具体积分数额官方页未公布，第三方流传的数字一律不采信。 | 2026-08-06 |
| [Haiper](https://baipiaoji.com/en/tools/haiper.html) | 可免费试用视频生成（官方口径为「一定数量」，**每日/总量的具体数额未在可核实页面明示**，因此不写数字）；官方给出的消耗参考：生成 5 秒视频需 50 积分。官方文档同时说明因新功能上线，定价结构正在调整。 | 2026-08-06 |
| [OpusClip](https://baipiaoji.com/en/tools/opusclip.html) | 免费档（free-forever）每月 60 分钟视频处理时长，按月刷新；新用户另有 7 天 Pro 试用（约 90 分钟处理时长）。 | 2026-08-06 |
| [HeyGen](https://baipiaoji.com/en/tools/heygen.html) | 免费档每月最多 3 条视频、1080p，另含 Avatar IV、Video Agent、口型翻译等高级功能的有限试用；注册无需绑卡。所有免费档导出**带水印**。 | 2026-08-06 |
| [D-ID](https://baipiaoji.com/en/tools/d-id.html) | 免费试用赠送 12 个积分，每个积分对应最多 15 秒视频（合计约 3 分钟）；试用期 14 天，试用结束前取消不扣费。积分**不累积**，按月刷新、未用完即作废。 | 2026-08-06 |
| [Udio](https://baipiaoji.com/en/tools/udio.html) | 免费档每天 10 积分，用完后可从每月 100 积分的补充池扣（官方帮助中心明码）；1 积分对应约 30 秒音轨，每次生成同时出 2 条即耗 2 积分；积分一律不结转。 | 2026-08-06 |
| [TTSMaker](https://baipiaoji.com/en/tools/ttsmaker.html) | 免费档每周 20,000 字符，部分标注「不限量」的音色不计入周额度、可无限使用；官方设有专门的商用许可条款页，明确免费生成的音频可商用、无需额外授权。 | 2026-08-02 |
| [ProcessOn](https://baipiaoji.com/en/tools/processon.html) | 免费账号可编辑的文件数为 9 个（按最近使用计）；超出 9 个的旧文件仍可查看与下载，但不能继续编辑。 | 2026-08-04 |
| [Napkin AI](https://baipiaoji.com/en/tools/napkin.html) | 免费档面向个人与小团队：可用核心功能，AI 生成积分有限（官方未公布具体数额，第三方数字不采信），导出选项为基础档。 | 2026-08-03 |
| [歌者 PPT](https://baipiaoji.com/en/tools/gezhe.html) | 官方公告口径：**永久免费**生成 PPT，且**可免费下载 PPTX 源文件**——这一条正是 AiPPT 免费档做不到的（后者只能导 PDF 或在编辑器内导出）。功能含任意话题一键生成、导入资料转 PPT、PPT 智能翻译。 | 2026-08-04 |
| [腾讯 ima](https://baipiaoji.com/en/tools/ima.html) | 免费提供 1GB 个人云存储（官方口径约可存 200 份标准论文）。另有三条免费扩容路径：把知识库发布到「知识库广场」共享可获**免费无限扩容且不占个人空间**；广场里别人的内容同样不占你的空间；通过邀请新用户与活动 CDkey 累计**最高可得 100GB**。 | 2026-08-04 |
| [沉浸式翻译](https://baipiaoji.com/en/tools/immersive-translate.html) | 基础翻译引擎（微软/谷歌等）免费不限次；登录后可领取 5 万 AI 高级模型 tokens（官方入门页口径），用于 ChatGPT/DeepL/Gemini 等 20+ 引擎的高级翻译；也可自带各家 API Key 走自己的额度。 | 2026-08-03 |
| [有道翻译](https://baipiaoji.com/en/tools/youdao.html) | 开发者侧（有道智云）明码：新注册账号系统赠送 50 元体验金，先扣体验金、用尽后按接口调用量计费。云笔记侧提供 3GB 免费存储空间。 | 2026-08-04 |
| [Wordvice AI](https://baipiaoji.com/en/tools/wordvice.html) | 免费 Basic 档（需注册）：改写单次最多 500 词；AI 翻译单次最多 500 字符；各修订工具合计可处理 5,000 词文本（均为官方 plans 页口径；官方未明示 5,000 词的刷新周期，故不写周期）。 | 2026-08-03 |
| [夸克 AI](https://baipiaoji.com/en/tools/quark-ai.html) | 官方未公布任何具体数字。夸克官网与各 AI 产品页（AI 搜索、AI 写作、AI PPT、AI 生图、深度思考）只用「免费」「免费生成」这类措辞描述免费档，从未写出每日/每月可用次数、可用条数、积分或点数余额，也没写额度按什么周期重置；付费的「夸克 AI 会员 / 网盘 SVIP」页面只罗列付费能享受什么，不写免费档到哪为止。第三方广泛流传的「AI PPT 每天 3 次」「AI 搜题免费不限次」等说法，全部追不到夸克自有页面的原始出处，本站不采信。夸克以移动端为主，若真存在次数上限，很可能仅在 App 内以弹窗形式提示，网页侧无从核实。 | 2026-08-13 |
| [360 AI 搜索](https://baipiaoji.com/en/tools/ai360.html) | 官方未公布任何具体数字。360 AI 搜索的基础搜索与问答可免费使用，但在 360 自有域名上找不到任何写明免费用户每天／每月能用多少次的页面：官网、帮助中心、协议页均无免费档的次数、条数或额度公示，也不存在一个列出免费档与付费档对比的官方定价页。搜索索引中可见的 360 自有协议文本只从付费侧描述权益（会员可享「不限次数的AI分析」），并明写权益细节「以您实际购买时的产品界面展示及服务权益实际展示为准」，即具体数字只存在于登录后的产品界面。需要说明的是，《360AI大会员自动续费服务协议》中「每个AI应用，每天的使用次数有限制」一句出自付费大会员协议、描述的是会员侧的权益边界，不能据此断言官方已就免费档公布或承认上限——免费档究竟有没有上限、上限是多少，官方一律未公布。流传的「文档5份/天」「翻译1万字/天」及各类会员价格均出自第三方站点，追不到 360 自有页面，按规则不采信。 | 2026-08-13 |
| [知乎直答](https://baipiaoji.com/en/tools/zhihu-zhida.html) | 官方未公布免费档的任何额度数字。知乎从未为「知乎直答」发布过定价页、额度页或帮助中心条目：搜索索引中的官网（zhida.zhihu.com）引文通篇只讲产品能力（AI 搜索、内容溯源、知识库），没有提问次数、对话轮数、每日或每月上限；官方也从未出现「不限次数／无限使用」的表述——即「到底有没有限制」这件事本身，官方都没写过。网上流传的知识库容量 1GB／5GB／50GB 三个互相冲突的版本，以及「最多上传 100 个文件、单个文件最大 100 MB」的上传规则，均只见于搜索索引摘要或知乎用户专栏（zhuanlan.zhihu.com 属 UGC），既无法确认现行有效（有迹象表明该上传规则的索引快照早于后续知识库扩容），也不属于免费档使用额度，故一律不作为额度采用。 | 2026-08-13 |
| [Devv AI](https://baipiaoji.com/en/tools/devv.html) | 免费档按月发放积分（官方文档确认月度额度机制与积分制，但免费档具体数额未在可核实引文中明示，不猜测）；积分主要被编程智能体消耗。 | 2026-08-04 |
| [Phind](https://baipiaoji.com/en/tools/phind.html) | 官方未公布：追不到任何 phind.com 自有页面写明免费档的具体次数，因此不填数字。网上流传的「每天 5 次 / 10 次 / 500 次 Phind-405B / 1000 次 research / Phind Instant 无限」等说法全部出自第三方站点，彼此矛盾，其中多项被描述为 Pro 付费档限额而非免费档，另有一批明显来自 Plus $15、Pro $30 的旧版定价结构，按本站规矩一律不采信。另需提示：多家第三方来源（Hacker News 讨论页转述的创始人公告、X 用户贴文、工具目录站）称 Phind 已于 2026 年 1 月 16 日停止服务，但该消息同样追不到 phind.com 自有页面，我们无法核实；本站 2026-08-13 的可达性探测对 www.phind.com 得到的是 HTTP 403 应答（服务器有响应，并非域名失效），因此我们既不宣称它已停运，也不宣称它仍在正常运营——在拿到厂商自有页面的说明之前，这里只写"官方未公布免费额度"这一件已确认的事。 | 2026-08-13 |
| [Fireworks AI](https://baipiaoji.com/en/tools/fireworks.html) | 新用户注册自动获得 $1 免费额度（约合 70B 级模型 100 万 token），无需绑卡即可开始调用。 2026-09-12 复核：官方文档仍写新账户自动获得 $1 免费额度；另据官方博客，2026-07-01 起自助账户已改为预付费（按余额扣减），$1 启动额度不变、用完即按余额计费，它是一次性启动金，不是持续免费层。 | 2026-09-12 |
| [阿里云百炼](https://baipiaoji.com/en/tools/bailian.html) | 新用户每款模型各赠 100 万免费 Tokens（不同模型、乃至同一模型不同版本的额度相互独立，不互通不共享），覆盖平台 70+ 款模型；官方帮助中心明示有效期为开通日起 90 天。官方文章对「总额度」口径不一（超 5,000 万与超 7,000 万并存），故不取总数。 | 2026-08-03 |
| [DeepInfra](https://baipiaoji.com/en/tools/deepinfra.html) | 通过 Hugging Face Inference Provider 接入时，免费用户享有一份每月小额配额（官方博客口径，未给具体数值）；DeepStart 创业计划可申请最高 10 亿 tokens 的免费推理额度，需申请审核。 | 2026-08-04 |
| [扣子 Coze（字节）](https://baipiaoji.com/en/tools/coze.html) | 个人版分五档（含免费档），按「资源点」计量。**免费档具体资源点数官方未在可核实页面明示**，因此不写数字；团队版于 2026-06-22 正式上线，另有多档。 | 2026-08-04 |
| [Dify](https://baipiaoji.com/en/tools/dify.html) | 开源版自部署完全免费、无额度限制。云端 Sandbox 免费档：赠送 200 次模型调用额度（官方口径 200 OpenAI calls）、无需绑卡，团队人数与资源有上限，额度内可体验当前版本全部功能。 | 2026-08-04 |
| [n8n](https://baipiaoji.com/en/tools/n8n.html) | 社区版（自托管）永久免费、功能近乎完整：**工作流数量、步骤数、执行次数与用户数均不限**。用邮箱注册社区版可免费拿一个 license key，额外解锁三项：文件夹整理、编辑器内调试（复制与固定执行数据）、自定义执行元数据。 | 2026-08-04 |
| [FastGPT](https://baipiaoji.com/en/tools/fastgpt.html) | 开源社区版自部署免费，含 Agent 构建、工作流、知识库全部核心功能。云端免费版有 AI 积分与知识库索引额度（官方文档确认这两种计量存在，但免费档具体数值未在可核实引文中给出，不猜测）——2026-09-21 官方定价页（fastgpt.cn/price）已直接抓到免费版数字：¥0/月，100 AI 积分、600 组知识库索引、1 个团队成员、10 个 Agent、3 个知识库、对话记录保留 30 天、30 QPM（此前 08-04 只能确认两种计量存在、数值未在引文中给出，现已补齐）。 | 2026-09-21 |
| [RAGFlow](https://baipiaoji.com/en/tools/ragflow.html) | Apache 2.0 开源、自托管完全免费、无额度概念。官方文档给出的是**技术上限而非商业额度**：单次上传总大小 1GB（docker/.env 里 MAX_CONTENT_LENGTH 可自行调大）、批量上传单批 32 个文件，**账号文件总数不设上限**；改用 HTTP API 或 Python SDK 上传时，32 个的批量限制自动解除。 | 2026-08-04 |
| [Figma](https://baipiaoji.com/en/tools/figma.html) | Starter 免费档：1 个团队、1 个项目、团队内最多 3 个设计文件、每个文件最多 3 页；个人草稿（Drafts）文件数不限；协作者/编辑者人数不限。 | 2026-08-06 |
| [即时设计](https://baipiaoji.com/en/tools/jsdesign.html) | 官方口径：基础版永久免费，文件数、图层数、资源库容量、云端字体数、文件协作者、团队数量**均不限**；模板、插件与内置工具对个人及中小团队免费。 | 2026-08-06 |
| [Motiff 妙多](https://baipiaoji.com/en/tools/motiff.html) | **⚠ 该产品已停止服务，本条目仅作存档与迁移指引，不再是可用的免费额度。** 官方关停说明：因业务调整停运；**官方两处日期不一致**——英文帮助页写 2026-06-23，中文「妙多关停说明」写 2026-07-31，本站两个都列、不替厂商选，但无论按哪个，截至本条核实日均已过期。2026-05-13 起已关闭新注册与续订，存量账号可登录使用至关停日。付费用户按官方口径自动退款（月付全额退最近一期并加赠一个月、年付全额退年费并加赠一个月），退款于 2026-05-31 前处理。 | 2026-08-06 |
| [稿定 AI](https://baipiaoji.com/en/tools/gaoding.html) | 在线设计与编辑功能可免费使用，模板与素材分为免费与会员两类（会员分模板会员、素材下载会员、大会员三档）。免费档具体下载额度官方未在可核实页面明示，因此不写数字。 | 2026-08-04 |
| [Framer](https://baipiaoji.com/en/tools/framer.html) | 免费档官方明码：10 个 CMS 集合、1,000 页、单文件上传 5MB、1 个免费语言区域可试。站点发布在 framer.website 免费域名下，并带「Made in Framer」标识。 | 2026-08-06 |
| [Elicit](https://baipiaoji.com/en/tools/elicit.html) | Basic 免费档三项不限量：检索 1.38 亿+ 篇论文、跨论文摘要、与有全文的论文对话；Research Agent 与研究报告走按月重置的共享用量池，免费档池内具体数额官方未明示（不猜测）。 | 2026-08-04 |
| [SciSpace](https://baipiaoji.com/en/tools/scispace.html) | 免费档官方三条明码：每份 PDF 最多 120 页、每天 3 份 PDF、每天 50 个提问。Plus 档 $5/月（每份 2000 页、每天 50 份、每天 1000 问）作为对照。 | 2026-08-04 |
| [豆包爱学](https://baipiaoji.com/en/tools/doubao-aixue.html) | 登录即可免费使用（官方口径：登录即免费使用豆包提供的各项功能，爱学属其学习辅助方向）。**具体使用次数或额度官方未在可核实页面公布**，因此不写数字。 | 2026-08-04 |
| [国家反诈中心](https://baipiaoji.com/en/tools/guojia-fanzha.html) | 「AI 内容鉴定」完全免费、每日最多 10 次，覆盖图像/视频/文本/音频四类。单次输入上限：图片 30KB–5MB、视频 100KB–100MB、文本 10–5000 字、人声音频不超过 10 分钟。 | 2026-08-04 |
| [Ollama](https://baipiaoji.com/en/tools/ollama.html) | 无任何额度概念：MIT 许可开源（仓库 LICENSE 可查），本地运行、不限次数、不限 token、无需联网、数据不出本机。**2026-08-04 复核新增**：Ollama 现另有云端服务（Cloud / Turbo 预览），用数据中心级硬件跑 gpt-oss:20b、gpt-oss:120b、deepseek-v3.1:671b 等模型，官方称免费档也有完整上下文长度与「宽松」额度——但**免费档的具体数额未在可核实页面明示**，因此不写数字。本地跑与云端跑是两条线，本地那条依然没有任何额度概念。 | 2026-08-04 |
| [LM Studio](https://baipiaoji.com/en/tools/lm-studio.html) | 客户端本身免费、无额度概念：个人一直免费，且官方已**取消商用需单独申请许可的要求**——公司/团队直接用即可，不必填表或联系官方。团队可免费建公开 Hub 组织配合使用。 | 2026-08-04 |
| [AnythingLLM](https://baipiaoji.com/en/tools/anythingllm.html) | 桌面版 MIT 开源、完全免费，官方口径是「**无需账号、无需 API Key、无 token 限制**」，在本机运行（macOS / Windows / Linux 均有）；官方定价页另明写 Docker 自部署免费。云端版由官方团队托管在隔离的 AWS 实例上，供试用或规模化使用；**云端价格 2026-09-21 已在官方 /pricing 页直接抓到（Basic $50/月、Pro $99/月，见付费档位），但云端用量上限官方仍未在可核实页面明示**，因此额度侧不写数字。 | 2026-09-21 |
| [Gemini CLI](https://baipiaoji.com/en/tools/gemini-cli.html) | 用个人 Google 账号登录 Gemini Code Assist 免费档：每人每天最多 1,000 次模型请求。Gemini CLI 使用的各模型版本/系列合计扣额，且与 Code Assist agent mode 共用请求额度；一次提问可能产生多次模型请求，因此不是 1,000 轮对话，也不是 1,000 次 Pro 请求。具体模型由 CLI 决定。当前配额文档说明另有每分钟限制及高峰可用性限制，但未在此列出统一分钟数；不再把旧的 60 次/分钟或默认 Flash 当作现行保证。 | 2026-11-05 |
| [Kiro](https://baipiaoji.com/en/tools/kiro.html) | 永久免费档 Kiro Free：每月 50 credits。用社交账号或 AWS Builder ID 注册的免费用户可用 Claude Sonnet 4.5 与开放权重模型（官方点名 Qwen3 Coder Next、DeepSeek 3.2、MiniMax M2.1），访问受速率限制。credit 是「一次提示所做的工作」的计量单位：官方说简单提示可能不到 1 个，执行 spec 任务这类复杂提示通常超过 1 个，不同模型的消耗也不同——所以 50 credits 不等于 50 次提问。 | 2026-09-25 |
| [OpenAI Codex](https://baipiaoji.com/en/tools/codex.html) | ChatGPT Free（$0）含 Codex，官方定位是「在快速编程任务上体验 Codex 的能力」：在桌面端以标准速度使用 GPT-6 Luna，并标注 subject to rollout（逐步开放，未必人人立刻可用）；免费档不能生成图片。**官方用量表只列 Plus 及以上各档，没有 Free 这一列**——免费档每 5 小时能发多少条消息，官方没有公布，本站不替它估。 | 2026-09-25 |
| [DuckDuckGo AI Chat](https://baipiaoji.com/en/tools/duckduckgo-ai.html) | 免注册、匿名、免费——官方确认免费档可用模型含 GPT-5.4 mini/nano、Claude 4.5 Haiku、Mistral Small 4、gpt-oss-120b 等；每日用量有上限，但官方刻意不公布具体条数（限额匿名执行，与其隐私定位一致），聊天记录不用于模型训练。 | 2026-08-17 |
| [Character.AI](https://baipiaoji.com/en/tools/character-ai.html) | 免费档不限消息数——官方 FAQ 明确基础聊天体验保持免费且无限量，全部角色库与社区功能开放，无需绑卡。 | 2026-08-17 |
| [Sourcegraph Cody](https://baipiaoji.com/en/tools/cody.html) | 个人免费档已不存在：Sourcegraph 官方公告 Cody Free 与 Cody Pro 自 2025-06-25 停止新注册、2025-07-23 停止服务，Cody 现仅存面向企业的 Enterprise 版（按席位年约报价）。官方给个人用户的去处是其新产品 Amp：注册送 $10 试用额度，原 Cody Pro 用户可写邮件申领 $40。 | 2026-08-17 |
| [LanguageTool](https://baipiaoji.com/en/tools/languagetool.html) | 两条产品线两套额度：编辑器与浏览器插件的免费版单次检查上限 10,000 字符（Premium 提到 100,000）；公开 HTTP API 免费口径为每 IP 20 次/分钟、75,000 字符/分钟、单次请求 20,000 字符（Premium API 为 80 次/分钟、300,000 字符/分钟、单次 60,000）。 | 2026-08-17 |
| [Exa](https://baipiaoji.com/en/tools/exa.html) | Exa 免费档发的是「额度券」不是请求数：搜索索引中出自官方定价页的引文写明新账号注册赠送 $20 免费额度（官方括注约合 2,800 次搜索，与其 Search $7/1k 的单价吻合：20 ÷ 7 × 1000 ≈ 2857），之后免费档每月再补 $10 额度。Websets 侧官方另写免费方案含 1,000 credits（每个 webset 最多 25 条结果、功能受限）。官方页面从未出现第三方站广泛流传的「每月 20,000 次免费请求」这一说法，该数字不予采信。  【时效性存疑，请以官网当前页面为准】以上数字均来自搜索引擎索引的引文，本次核实环境无法直接打开 exa.ai 页面，**引文的快照日期不明**。有第三方记录（不采信为来源，仅作为提醒）称 Exa 在 2026 年 7 月调整过免费档；同时流传中还存在另一套与上述不同的赠额结构（「$10 注册赠额 + 每月 $7」），两套结构不可能同时现行，说明其中至少有一代已是旧版定价。我们未能确认上文引用的是否为现行版本，因此此处不声称这些数字「当前有效」，仅记录它们确实出自 Exa 自有页面。 | 2026-08-13 |
| [GPTZero](https://baipiaoji.com/en/tools/gptzero.html) | 免费档每月 10,000 词、单次扫描上限 10,000 字符，无需绑卡。 | 2026-08-17 |
| [Ante](https://baipiaoji.com/en/tools/ante.html) | 工具本身不设额度：预览版二进制免费，官方 Binary Preview Terms 明示包含商用。模型走自带 Key（BYOK），支持 12+ 家供应商（Anthropic、OpenAI、Google、xAI、OpenRouter 等），所以推理花多少完全等于你自己那把 Key 的价钱，本站不做任何估算。本条独有的一种形态：内置 llama.cpp，跑本地模型可完全离线——这种用法下根本不需要任何 Key。 | 2026-08-17 |
| [Google Vids](https://baipiaoji.com/en/tools/google-vids.html) | 官方季节性提额公告写明：**至 2027 年 1 月 31 日止**，任何个人 Google 账号或 Google Workspace 账号每月可在 Google Vids 免费生成最多 **25 条** AI 视频（从此前常规每月 **4 条** 提升逾 6 倍；2026-11-05 首发 Gemini Omni 1.2 Flash 时为每月 3 条 15 秒视频）。支持上传参考图保持首尾帧人物场景一致、自然语音旁白与 1080p 画质放大；不含 AI 生成的基础 Vids 剪辑器对个人用户免费开放。 | 2026-12-26 |
| [Google Antigravity](https://baipiaoji.com/en/tools/google-antigravity.html) | 分「智能体编程」与「Antigravity Apps 云端托管（`.cloud.run`）」两层计限：① **Free 档（$0/月，个人 `@gmail.com` 或 18+ Workspace for Education）**：含核心智能体模型 **Gemini Helium 与 Gemini Hydrogen**（覆盖桌面 App、`agy` CLI、VS Code/JetBrains 扩展、Web 与移动端云端异步 Remote Agents、并行子代理、浏览器操作与定时任务），且**独立 Antigravity IDE 的 Tab 补全明确不限次数**，智能体受未公布固定次数的**每周限额**约束；② **Antigravity Apps 免绑卡 `.cloud.run` 全栈托管（2026-12-26 上线）**：仅限订阅 **Google AI Pro（$19.99/月）或 Ultra（$99.99/月起）** 且**从未绑定过付费 Google Cloud Billing** 的合资格个人 `@gmail.com` 账号，可在云端 Remote Agents 对话中免信用卡开通 Google Cloud Starter Tier，托管**最多 10 个在线 Cloud Run 全栈应用**（Node.js / Python / Go，**与 Google AI Studio 共用同一 10 应用总配额 `ServicesPerProject`**），免费映射 `<subdomain>.cloud.run` HTTPS 域名（通配符证书 8–10 秒生效），自动配好 Firebase Auth（Google 登录）与 `--free-tier-limited` Cloud Firestore（`1 GiB` 存储、每日 `50,000` 读 / `40,000` 写、每月 `10 GiB` 出站流量，或最多 2 个 Cloud SQL PostgreSQL 开发版实例）。 | 2026-12-27 |
| [Gemma 4](https://baipiaoji.com/en/tools/gemma-4.html) | 无任何调用或 token 额度概念：**Apache 2.0 开源许可**发布权重（个人与商业用途均免费、数据不出本机）。全系支持原生函数调用、结构化 JSON、离线代码生成与图像/视频理解，共五个规格：**E2B 与 E4B**（128K 上下文，额外支持原生音频输入，离线跑在手机、树莓派、Jetson Orin Nano）、**12B**（16GB 显存或统一内存笔记本可本地跑）、**26B MoE**（每次推理仅激活 3.8B 参数，256K 上下文）与 **31B Dense**（256K 上下文）。 | 2026-12-26 |

## 已核实额度（中文）

| 工具 | 免费额度到哪为止 | 核实于 |
|---|---|---|
| [DeepSeek](https://baipiaoji.com/tools/deepseek) | 网页与 App 端对话免费使用，支持文件上传与长文本对话；官方页面未公布具体条数上限，也未见任何会员/订阅档位（注：chat.deepseek.com 当前已有 Expert Mode / Instant Mode 的模式分档，各模式是否另有额度，官方页面未公布）。官方协议里明确的另一件事更重要：**输入与输出可用于个人使用、学术研究、衍生产品开发乃至训练其他模型（原文点名「模型蒸馏」）**——这个使用权范围在免费对话产品里相当宽松。同一份用户协议也写明输入与对应输出可能被用于模型训练与服务优化，用户可在产品内通过关闭「数据用于优化体验」选择退出。 | 2026-08-13 |
| [Kimi（月之暗面）](https://baipiaoji.com/tools/kimi) | 官方帮助中心明确：会话入口的主力模型（现为 K2.6）对所有用户免费、**不消耗会员额度**；单轮上下文约 128K tokens（官方口径约 5–6 万汉字）。免费档在官方会员体系里有正式名称——**Adagio（慢板）**，往上是 Andante（行板，49 元）与 Moderato（中速，99 元）。会员额度池是另一套：**所有高级功能共享同一个池**（Agent 系列、深度研究、PPT、文档、表格、Kimi Code、Kimi Work、Kimi Claw 等），按实际 token 消耗扣除，不是每个功能各给一份。 | 2026-08-12 |
| [通义千问](https://baipiaoji.com/tools/tongyi) | 开发者侧（阿里云百炼）官方明码：首次开通的新用户，平台主流模型**每款赠送 100 万免费 tokens**（输入+输出合计）；各模型、乃至同一模型的不同快照版本，免费额度相互独立，不合并、不转移、不共享。自 2025 年 9 月 8 日 11 点起首次开通百炼的用户，新人免费额度**有效期 90 天**（该时点前已开通的用户有效期不变，可能不足 90 天）；额度用尽或过期后自动失效，官方明示不支持补发、延期或重置。对话端（通义千问网页/App）免费使用，但对话轮次、文件大小、绘图张数等**免费档具体限制，官方文档仍未明示**；网络流传的排队、文件大小、绘图张数等数字出自阿里云开发者社区文章及第三方测评，非官方口径，本站不采信。另注：官方权益页面自称可调整权益形式、数量与价值，以当期页面展示为准。 | 2026-08-13 |
| [ChatGPT](https://baipiaoji.com/tools/chatgpt) | **2026-08-06 官方公告：免费档默认模型改为 GPT-5.6 Luna，并获得「无限日常文本对话」（unlimited text chats），另加一个用于难题的 Think 按钮。**时序要看清——官方原文说 Luna 成为免费档与 Go 档默认模型是「本周」，无限文本对话与 Think 按钮则是「下周起」，所以看到这条时未必已经全量到你账号。而且「无限」有两处明确的边界：一是**仅限文本**，文件上传、图片与其他工具的额度限制照旧；二是官方写明受**滥用防护（abuse guardrails）**约束。此前的口径仍然成立并继续适用于非文本部分：官方帮助中心明确「免费档的模型用量有限制」且不公布具体条数——官方口径是「达到上限时会在界面提示上限与重置时间」。未登录用户无法使用最新旗舰模型。任何第三方流传的「免费版每 X 小时 Y 条」都没有官方出处。 | 2026-08-07 |
| [Google Gemini](https://baipiaoji.com/tools/gemini) | 免费档按「算力用量」计量而非固定条数：官方明示用量取决于提示词的长度与复杂度、上传文件的数量与大小、对话长度、所用模型与功能。限额每 5 小时刷新一次，另有周度上限。 | 2026-12-26 |
| [GitHub Copilot Free](https://baipiaoji.com/tools/github-copilot) | Copilot Free 档每月 2,000 次代码补全 + 50 次对话请求（对话含 Edits、按高级请求计），官方文档与官方博客双确认；无需订阅、VS Code 内直接开通。 | 2026-08-03 |
| [通义灵码](https://baipiaoji.com/tools/tongyi-lingma) | 已于 2026-05-20 更名为 Qoder CN（官方公告）：社区版免费，基础代码补全与问答明确不计费；个人专业版每月 2,000 Credits（用于 Repowiki、Quest、Subagent、多文件生成、长文本等高级能力），当月有效不结转。 | 2026-08-03 |
| [Trae（字节跳动）](https://baipiaoji.com/tools/trae) | 注意区分两个版本：国际版（trae.ai）免费档为每月 5,000 次代码补全 + 最多 2 个并发云任务（官方定价页明码），Pro $20/月不限补全；国内版（trae.com.cn）为独立 SKU，本条数字不适用于国内版。 | 2026-08-03 |
| [Windsurf](https://baipiaoji.com/tools/windsurf) | 免费档每月 25 个 prompt credits（官方文档明码）；Tab 补全免费使用。注意：Windsurf 已并入 Cognition（Devin）体系，官方定价与文档页现以 Devin 品牌展示。⚠ 2026-09-20 runner 直接抓取的官方定价页已不再列 credits 数字：Free 档写的是「Light quota to code with agents」、模型可用性受限、行内编辑与 Tab 补全不限量——25 credits 是 08-03 的官方文档口径，两者出现在不同日期的不同官方页面，本站两条都保留、不替你选，下次文档复核再定。 | 2026-08-03 |
| [即梦 AI](https://baipiaoji.com/tools/jimeng) | 官方站内多处功能页给出同一口径：每天最多可获得 150 个免费积分；按官方举例，图像类操作约 3 积分一次（约 50 次生成/天），图像扩展每天最多 50 张。 | 2026-08-06 |
| [LiblibAI 哩布哩布](https://baipiaoji.com/tools/liblib) | 免费用户每日登录赠送 20 积分，约可生成 40 张图或 2 个视频（官方会员页口径），可用平台上百个图像/视频模型，另含 3GB 云存储。 | 2026-08-06 |
| [Canva 可画](https://baipiaoji.com/tools/canva) | 设计基础功能免费不限；AI 功能两套额度（官方帮助中心明码）：Magic Write 免费档共 50 次——是终身总量不是每月；其余 AI 工具走按月发放的 AI 用量池（免费档具体数额官方帮助中心按功能列示，随版本调整）。另有一条独立于 AI 的官方额度：**免费档可上传 5GB 素材**。 | 2026-08-06 |
| [Recraft](https://baipiaoji.com/tools/recraft) | 免费档每天自动发放积分（官方页面同时出现 30/天与 50/天两种口径，以账户内实际到账为准）；栅格图 1 积分/张、矢量图 2 积分/张，日积分不结转。 | 2026-08-06 |
| [可灵 AI（快手）](https://baipiaoji.com/tools/kling) | 非会员每日登录赠送 66 灵感值，约够生成 6 个标准模式视频（每个 5 秒）；当日不用不结转。 | 2026-08-06 |
| [海螺 AI（MiniMax）](https://baipiaoji.com/tools/hailuo) | 官方口径：新模型上线期可能提供**每日免费试用积分**（当日刷新、不累积）；2025-06-18 起注册的新用户另有一次性欢迎积分包，**授予后 3 天到期**、每人限一份。官方同时给出积分消耗参考：768p 6 秒 25 积分、768p 10 秒 50 积分、1080p 6 秒 50 积分。 | 2026-08-06 |
| [Runway](https://baipiaoji.com/tools/runway) | 免费计划为一次性发放 125 积分：不过期、但用完永不续发（官方帮助中心专页明码，注意不是「每月 125」）；可用模型范围也少于付费档。2026-09-21 官方定价页复核一致：Free $0/月，125 积分一次性发放、不过期，含 5GB 素材存储。 | 2026-09-21 |
| [Gamma](https://baipiaoji.com/tools/gamma) | 注册即得 400 credits，一次性发放，**不按月刷新**。官方给出的消耗量级参考：10 页卡片 + 5 张基础模型配图约 20–60 credits；20 页卡片 + 15 张高级模型配图约 320–1,070 credits——所以「够做几份演示」的说法只在用基础模型时成立。 | 2026-08-04 |
| [讯飞星火](https://baipiaoji.com/tools/xinghuo) | 开发者侧（讯飞开放平台）默认免费版含一定免费资源、可按需升级；官方用户协议明确写着：**免费套餐的规则、可免费使用的产品与配置会随业务需求随时调整，不同时期的用户可能拿到不同规格**，部分产品限量领取。因此本站不写具体数额——不是查不到，是官方明说它会变。 | 2026-08-04 |
| [WPS AI](https://baipiaoji.com/tools/wps-ai) | 免费版每日约 10 次 AI 额度（官方文章口径「10 次左右」），覆盖 AI 写作、改写、总结、生成 PPT 等基础场景。 | 2026-08-02 |
| [Google AI Studio](https://baipiaoji.com/tools/google-ai-studio) | 免费可用性取决于具体模型与功能，先看定价页对应条目。RPM（每分钟请求）、TPM（每分钟输入 token）、RPD（每日请求）三项独立计限，触到任一项都会受限。配额按项目（Project）计算，同项目多建 API Key 不会增加额度；分层与账号状态也会影响限额，以 AI Studio 当前项目的实测限额页为准。仅每日请求额度在太平洋时间午夜重置，旧版固定日额数字不能代表你当前项目的额度。**2026-12-27 复核新增省额与全栈免费托管上限**：① Gemini API 支持**服务端原生文件切片（File Slicing Controls）**，直传 PDF、Office 文档/表格与音视频时可指定页码、单元格范围或时间段，**仅按模型实际检视的切片计收 token**（纯文本略读比整页渲染省约 14 倍 token）；② AI Studio 全栈 Build 模式对合资格账号（无当前或历史付费 Google Cloud Billing 记录的个人 `@gmail.com`）开放免绑卡 **Google Cloud Starter Tier**，免费在线应用上限已从 2 个提至 **最多 10 个 Cloud Run 实例**（**与 Google Antigravity Apps 共享同一 Starter Tier 项目的 10 应用总池**），含最多 2 个 Cloud SQL PostgreSQL 开发版实例与共享配额 Cloud Firestore（`1 GiB` 存储、每日 `50,000` 读 / `40,000` 写、每月 `10 GiB` 出站流量）。 | 2026-12-27 |
| [硅基流动 SiliconFlow](https://baipiaoji.com/tools/siliconflow) | 新用户注册即送 14 元平台额度（官方口径约合 2,000 万 Qwen1.5-14B tokens）；完成实名认证再得 16 元通用代金券（官方「推荐官」计划页，可用于 API 调用、批量推理、微调乃至 Pro 模型）。另有部分小模型长期免费调用（见官方价格页）。 | 2026-08-03 |
| [Groq](https://baipiaoji.com/tools/groq) | 免费层不限总量、按速率限流，无需绑卡。各模型限额不同，常被引用的典型档位约 30 次/分钟、6,000 tokens/分钟、14,400 次/天；以控制台 rate-limits 页的实时数字为准。 | 2026-08-02 |
| [智谱开放平台](https://baipiaoji.com/tools/zhipu-glm) | 官方文档设有专门的「免费模型」板块：GLM-4-Flash-250414、GLM-4.7-Flash（30B 级，200K 上下文、最长 128K 输出）等 Flash 系列 API 调用免费。 | 2026-08-01 |
| [Cloudflare Workers AI](https://baipiaoji.com/tools/cloudflare-workers-ai) | 每天 10,000 Neurons 免费（Neurons 是 Cloudflare 统一的推理计量单位，token/图块/音频分钟都折算进去），Workers Free 与 Paid 计划都含这份额度，每天 00:00 UTC（北京时间 08:00）重置。 | 2026-09-16 |
| [豆包（字节跳动）](https://baipiaoji.com/tools/doubao) | 官方未公布具体数字。登录后可免费使用对话、写作、翻译、编程等功能，官网未标注条数或频次上限；Seedance 2.0 视频生成模型已接入豆包，厂商研究站称登录即可免费使用，但未公布免费生成条数；云盘对普通账号提供「一定额度」的免费云存储空间，官方未明示容量。《豆包付费服务协议》将会员分为标准/加强/高级三档，声明开通会员可「解锁 AI 功能的更多使用额度」，并把具体权益推给「产品页面及服务权益实际展示为准」——即数字只在登录后的会员订阅页/产品界面动态展示，站外无法核验。 | 2026-08-13 |
| [文心一言（百度）](https://baipiaoji.com/tools/wenxin) | 官方公告自 2025-04-01 零时起全面免费：PC 与 App 端全部用户可用文心系列最新模型，此前需付费会员才能用的超长文档处理、专业级检索增强、高级 AI 绘画与深度搜索一并放开；文心 5.0 上线后 C 端同样免费可用。官方未公布对话条数或频率上限。 | 2026-08-17 |
| [Claude](https://baipiaoji.com/tools/claude) | 免费档按「滚动 5 小时会话窗口」计量：额度用尽后到窗口重置为止。官方明说**可发条数随需求量浮动**，且受对话长度与复杂度、所用功能、所选模型、推理强度等因素影响——因此官方不公布固定条数。2026-08-12 复核：机制与官方措辞均未变化，第三方广为流传的「每 5 小时 40 条」仍然只有第三方出处、官方从未公布，本站继续不采信。 | 2026-08-12 |
| [Cursor](https://baipiaoji.com/tools/cursor) | 先看你是哪类账户。**当前新用户进入 The X Subscription**：Free $0/月，官方只写有限 AI 用量、有限 Agent 请求和有限 Chat 请求，仍不公布具体次数；Plus $8/月仅支持 Grok 模型。**旧 Cursor 订阅不会自动失效**：Hobby、Start、Pro、Pro+、Ultra 及旧 Teams 继续按原价格和功能运行，除非用户主动更改或取消；切换到 X Subscription 是可选且不可逆。2026-09-25/09-28 旧定价页曾把 Hobby 写成无需绑卡、有限 Agent 请求、可用 Composer，也没有具体数字；旧传言“2,000 补全 + 50 次请求”不再适用于当前方案。 | 2026-11-01 |
| [文心快码 Comate（百度）](https://baipiaoji.com/tools/comate) | 个人免费版：**轻量模型不限量使用**；智能体（Agent）请求按各模型消耗的 token 计额度，**额度用尽后自动切换回轻量模型继续可用**——不是直接停摆。个人免费版智能体额度的具体数值官方未在可核实页面明示，因此不写数字。 | 2026-08-04 |
| [Cline](https://baipiaoji.com/tools/cline) | 扩展本身开源免费、对个人开发者完全免费，无订阅、无速率限制、对推理不加价；代码在本机运行、用你自己的 Key，不经过官方服务器。新用户另有一份免费额度（官方称无需绑卡，具体数额未在可核实引文中给出）。 | 2026-08-04 |
| [Qoder（阿里）](https://baipiaoji.com/tools/qoder) | 新用户免费试用两周，含 1000 Credits、不限量代码补全、Next Edits、Quest 模式与 Repo Wiki。正式免费档的额度官方未公布明确数字，本站不写没锚点的数。 | 2026-08-02 |
| [通义万相](https://baipiaoji.com/tools/tongyi-wanxiang) | 走阿里云百炼开通时自动发放新人免费额度，额度按「成功生成的输出图片数量」计，有效期 90 天（官方 FAQ 口径；具体张数官方未在可核实引文中给出，不猜测）。网页版每日赠送次数官方同样未公布。 | 2026-08-06 |
| [文心一格（百度）](https://baipiaoji.com/tools/yige) | 电量通过任务免费领取：首次登录、每日签到、分享任务等（官方口径明确机制）；单次任务的电量数额官方未公布，第三方数字不采信。 | 2026-08-06 |
| [Leonardo AI](https://baipiaoji.com/tools/leonardo) | 免费档每天发放 150 个快速 tokens，每 24 小时重置；当天没用完不结转、过期作废（官方帮助中心明码）。 | 2026-08-03 |
| [Ideogram](https://baipiaoji.com/tools/ideogram) | 免费档每周 10 个慢速积分——最多 10 次生成、约 40 张图，每周六 00:00 UTC 重置（官方文档明码）；慢速队列逐个排队处理，等待时长看平台负载。 | 2026-08-06 |
| [Krea AI](https://baipiaoji.com/tools/krea) | 免费档为每日补充的算力额度（用完等次日刷新），可用图像/视频/3D/口型的基础模型——机制为官方定价页明示，但具体数额官方未公布，第三方数字不采信。 | 2026-08-06 |
| [Vidu（生数科技）](https://baipiaoji.com/tools/vidu) | 免费档每月发放免费积分（官方页面同时出现 40 与 80 两种口径，具体以站内到账为准），另有错峰模式（Off-Peak）不消耗积分即可生成。 | 2026-08-06 |
| [PixVerse（爱诗科技）](https://baipiaoji.com/tools/pixverse) | 免费档每日赠送积分，官方博客口径为每天 30–60 积分、具体数额以应用内为准；生成结果带水印。 | 2026-08-02 |
| [智谱清影](https://baipiaoji.com/tools/qingying) | 免费版开放使用（发布时官方口径为「免费不限量」），生成需排队，单次约 5 秒、分辨率 1440×960，带水印。 | 2026-08-06 |
| [Luma Dream Machine](https://baipiaoji.com/tools/luma) | 免费档为限量试用积分（按月发放），官方页面未公布具体数额；第三方流传的「每天 5 次」在官方定价与帮助页均查不到，不予采信。生成结果带水印。 | 2026-08-03 |
| [Google Flow](https://baipiaoji.com/tools/google-flow) | **没有订阅的账号每天 50 个 Google Flow 积分**，官方帮助中心明码，用于试用；合格的 Workspace 套餐（Business Starter/Standard/Plus、Enterprise Starter/Standard/Plus、G Suite Legacy 免费版、Education Standard/Plus、Google AI Pro for Education）同样是 **50 积分/天**，不额外收费。免费积分**只能用于 Veo 3.1 的 Lite、Fast、Quality 三档生成**。各档消耗的积分数不同，但官方帮助页在可核实引文中没有列出每档具体数字，第三方文章流传的数字不予采信。 | 2026-08-06 |
| [飞书妙记](https://baipiaoji.com/tools/feishu-miaoji) | 基础版每个自然月、每位用户可累计使用 300 分钟妙记语音转文字（涵盖会议录制、录音、本地文件上传、云文件导入四个场景），每月 1 号恢复额度。**会中字幕不占用这份额度**。 | 2026-08-04 |
| [AiPPT](https://baipiaoji.com/tools/aippt) | 免费档官方三条明码：600MB 文件存储、每月 150 次 AI 生图、每天 1000 次 AI 助手调用。生成的作品可下载 PDF 或在线预览。 | 2026-08-04 |
| [Notion AI](https://baipiaoji.com/tools/notion-ai) | 免费与 Plus 计划的工作区可获得一份「体验用」的 AI 回复额度（官方帮助中心专页 complimentary AI responses），但**具体条数官方未在当前页面公布**——网上流传的「每人 20 次」出自 2023 年的活动、早已结束，不可采信。Notion AI 现按 $10/人/月 作为加购项提供（年付约 8 折）。 | 2026-08-04 |
| [OpenRouter](https://baipiaoji.com/tools/openrouter) | 免费账户可用 20+ 个 $0 模型（ID 带 :free）：每天 50 次请求、每分钟 20 次。一次性充值 $10 后，免费模型上限提升至每天 1,000 次（每分钟仍为 20 次），且该笔存款不过期、可用于付费模型。 | 2026-08-03 |
| [Cerebras](https://baipiaoji.com/tools/cerebras) | 新账号绑定并验证支付方式后获得 $5 免费额度，自发放起 30 天到期，可用于全部公开模型；免费档上下文长度 8,192 tokens。官方文档明确写明：目前不提供会自动续期的免费档，也没有任何模型的「永久免费」额度。 | 2026-08-05 |
| [Mistral AI](https://baipiaoji.com/tools/mistral) | API 免费档（Experiment 计划）真实存在且覆盖全系模型（含 Mistral Large、Codestral），无需绑卡，但要过两道门：手机号验证 + 同意输入数据用于模型训练。官方已不再公开发布具体限额数字，以控制台 Admin Console → Limits 的实时显示为准；常被引用的典型档位约 1 次/秒、500,000 tokens/分钟、10 亿 tokens/月。 | 2026-08-17 |
| [NVIDIA NIM](https://baipiaoji.com/tools/nvidia-nim) | 加入免费的 NVIDIA Developer Program 后，可免费调用 NVIDIA 托管的 NIM API 端点做开发与测试（官方措辞「unlimited prototyping」），无需信用卡，覆盖 DeepSeek / Llama / Qwen 等百余个模型。 | 2026-08-01 |
| [Cohere](https://baipiaoji.com/tools/cohere) | Trial（试用）API Key 每月 1,000 次调用免费，注册即得、无需绑卡。不同端点另有每分钟速率限制：Embed 每分钟 5 次、Chat 每分钟 20 次——月额度没用完也会被分钟级限速卡住。 | 2026-08-05 |
| [Hugging Face](https://baipiaoji.com/tools/huggingface) | 官方说明每个 Hugging Face 账号每月都会获得一笔 Inference Providers 额度用于试用，可跨多家推理服务商使用——但免费档的具体金额官方未在可核实页面写明。有明码的是 PRO：每月 $2 推理额度，官方另称 PRO 的包含额度是免费档的 20 倍。 | 2026-08-05 |
| [Suno](https://baipiaoji.com/tools/suno) | 免费档每天刷新 50 积分，官方口径约可创作 10 首短曲；音频上传上限 1 分钟；作品可设为仅链接可见或发布到个人页。 | 2026-08-04 |
| [ElevenLabs](https://baipiaoji.com/tools/elevenlabs) | 免费档每月 10,000 credits，约合 10 分钟 Multilingual v2 高质量语音合成（Flash/Turbo 系按 0.5–1 credit/字符折算，能换更多分钟数）。 | 2026-08-02 |
| [Fish Audio](https://baipiaoji.com/tools/fish-audio) | 免费档每月 8,000 积分、每月重置，约合 7 分钟 S1 高质量音频（每分钟约 600–625 积分，官方定价页明码）；另有官方博客宣布的 S2.1 Pro 免费 TTS API（合理使用范围内不限量）。 | 2026-08-03 |
| [DeepL](https://baipiaoji.com/tools/deepl) | 开发者 API Free 档每月 500,000 字符，无每日限制、用完当月即停（官方文档明示）。网页免费版单次翻译有字符上限，但官方未公布具体数字，超长文本需分段。2026-09-21 官方定价页的档位对比表补上了网页/应用免费版的月度口径：文本翻译 50,000 字符/用户/月、文件翻译 1 份/月、保存 1 次翻译（单次粘贴的字符上限官方仍未给数字）。 | 2026-09-21 |
| [彩云小译](https://baipiaoji.com/tools/caiyun) | 网页/文本翻译基础功能免费使用；开发者侧官方明码：开放平台注册即送 100 万字符翻译额度、有效期 1 个月、到期自动清零（按原文字符计、含空格标点）。 | 2026-08-03 |
| [QuillBot](https://baipiaoji.com/tools/quillbot) | 免费版按「单次输入」限长：改写器（Paraphraser）单次最多 125 词；摘要器（Summarizer）单次最多 1,200 词（均为官方帮助中心明码）。改写模式也仅开放基础两种。 | 2026-08-03 |
| [Grammarly](https://baipiaoji.com/tools/grammarly) | 免费档每月 100 次生成式 AI prompts（官方支持中心明码；Premium 为 1,000 次/月，Pro/教育版 2,000 次）；基础语法与拼写检查不占该额度。 | 2026-08-03 |
| [秘塔 AI 搜索](https://baipiaoji.com/tools/metaso) | 官方用户协议确认免费（普通）用户每日可领到一定额度的「刷新积分」，但官方明确写明「具体数额以服务页面显示为准」，未在任何可检索到的厂商页面公布具体数字。官方也从未说过「不限次数」——协议写的是按积分计费：普通模型回答 1 积分，DeepSeek 模型回答 3 积分，第一次工具调用不消耗积分、从第二次起每次 1 积分（消耗=(工具调用-1)+模型回答）。因此免费档是「有额度但官方不公布数字」，不是无限。 | 2026-08-13 |
| [Perplexity](https://baipiaoji.com/tools/perplexity) | 官方未公布可用的整体免费额度数字，且官方页面之间互相矛盾。现行帮助中心只写「免费档可使用顶级 AI 模型，但每周用量有限」，以及「免费档可以用 Best 和有限次数的 Pro Search，但不能手动选择高级搜索模型」——两处都明确承认「有限」却都不给数字，计量单位为「每周」。另有一篇旧版帮助文仍写着「每天 5 次 Pro Search、3 次文件上传」，与现行页面在两个维度上直接冲突（给数字 vs 不给数字、按天 vs 按周），且该文仍使用 Pro Search / sessions / Discover 这套旧产品词汇，判为未同步的过期页面，不予采信。官方博客另写过「免费用户每月 3 次」用于体验高级数据源集成的检索，但该数字只覆盖这一个子功能、不等于整体额度，且同属旧版结构期的发布公告，是否适用于现行套餐同样未获现行页面确认，因此本站不将其作为免费额度发布。关于「基础搜索不限次数」：官方自有页面上未见此说法，流传的 unlimited quick / basic searches 均出自第三方站，本站不予断言。 | 2026-08-13 |
| [NotebookLM（Google）](https://baipiaoji.com/tools/notebooklm) | 免费档官方明码四组数字，2026-08 复核仍是现行口径：最多 100 个笔记本、每本最多 50 个来源（单源上限 50 万词，本地上传单文件最大 200MB）、每天 50 次对话提问、每天 3 次音频概览（AI 播客）生成。注意：产品已官方更名为 Gemini Notebook，帮助中心迁到 support.google.com/gemininotebook（旧 /notebooklm/ 路径同 answer ID 仍可达），但这四个数字随更名未发生变化。官方未在自有页面公布免费档的视频概览 / 报告 / Deep Research 的具体次数——流传的「每天 3 次视频概览、每天 10 份报告、每月 10 次 Deep Research」只见于第三方博客，本站不采信。 | 2026-08-13 |
| [Felo Search](https://baipiaoji.com/tools/felo) | 官方现行免费额度未能确认，本站暂不给出具体数字。此前记录的「高速搜索（Quick Search）不限次数 + 专业搜索（Pro Search）每天 5 次」只见于 felo.ai 上的博客文章，与另一篇宣布个人订阅改为统一积分制、所有功能共用同一积分池的官方博客直接冲突——「不限次」与「共用积分池」不可能同时成立，说明旧表述至少已有官方未说明的边界。厂商既未下线旧页面，也未说明旧口径是否废止。同时，积分制公告中「Standard accounts 每天获得 200 积分」的 Standard 是否就是免费档，官方措辞未作界定，不能直接当作免费额度写入。本次复核无法访问 felo.ai 当期定价页（felo.ai/pricing、felo.ai/en/pricing），故按「官方现行数字未确认」处理：免费档的专业搜索次数与每日积分数均记为未确认，待能实读官方定价页当期免费档那一栏后再补。 | 2026-08-13 |
| [Consensus](https://baipiaoji.com/tools/consensus) | 免费档每月 15 条 Pro message（AI 综述，单次最多汇总 20 篇论文）+ 每月最多 3 次 Deep review（文献级综述，单次最多 50 篇论文）；官方特别说明：免费用户每跑一次 Deep，也会同时扣掉一条 Pro message 额度。 | 2026-08-13 |
| [Grok（xAI）](https://baipiaoji.com/tools/grok) | 免费档可用，但**官方不公布具体条数**——x.ai 定价页与 Grok 官方 FAQ 都只说「Grok 免费起步」，没有给出免费档每天/每周多少条。任何第三方流传的「免费版每 X 小时 Y 条」都没有官方出处，本站不转述。真正写明的是**额度的结构**：付费 SuperGrok 各档共用**一个按周结算的用量池**（跨产品共享，不是每个功能各给一份）。另有一个常见的张冠李戴要避开：**xAI 文档里能查到的速率限制（RPS/TPM）是 API 团队配额，不是网页版与 App 的免费额度**，两者不能互相代入——按 API 的 RPS 去推网页版每天能聊多少，得出的数字没有意义。 | 2026-08-08 |
| [微软 Copilot](https://baipiaoji.com/tools/ms-copilot) | 免费档每天 15 个 boosts（加速额度）用于生成图片，每 24 小时刷新；官方同时说明免费用户在非高峰时段可使用最新 AI 模型。boosts 用尽后仍可继续生成图片，只是速度变慢——官方未对免费出图给出每日总量上限。 | 2026-08-08 |
| [Poe](https://baipiaoji.com/tools/poe) | 官方未公布免费档的具体额度。Poe 帮助中心（help.poe.com）只说明机制：非付费用户每天获得一批计算积分（compute points），积分在每 24 小时周期结束时重置、不结转，订阅用户获得的积分数高于免费用户。在可检索到的官方页面文本（帮助中心 FAQ、poe.com/subscription_plans）中，均未出现免费档「每日 N 积分」的固定数字，实际余额只在产品界面内显示。不同模型每条消息扣的积分差异很大，因此官方也没有给出免费档能发多少条消息。（第三方口径从 300 到 3000 互相打架，一概不采信。）  配套 wall 建议改为：积分耗尽后无法继续向消耗积分的模型发消息；帮助中心的处理口径是「不结转，需要更多就等次日续发，或现在付费购买」，官方博客与购买 FAQ 另给出加购积分约 $30/100 万积分的换算。订阅档位价格与各档积分数不写入本条——官方定价页当前同时呈现「starting at $4.99/month」与年付折算「$4.17/mo」两种起价口径，且无法核实旧的 $9.99 档是否仍在售；原记录中的「每日 10,000 积分」只见于第三方，直接删除，不用新价替换。 | 2026-08-13 |
| [GitHub Models](https://baipiaoji.com/tools/github-models) | 免费用量按模型分档限流（RPM/RPD/单次 tokens/并发四个维度，官方文档明示机制）：常被引用的典型档位为低档模型约 150 次/天（如 GPT-4o mini 档）、高档约 50 次/天（如 GPT-4o 档）；各模型实时限额以官方 rate limits 表为准。 | 2026-08-03 |
| [MarsCode（字节）](https://baipiaoji.com/tools/marscode) | 产品线已合并：豆包 MarsCode 编程助手于 2025 年正式升级为「Trae 插件」，原网站并入 Trae 入口、账号体系互通（字节官方公告）；免费权益随 Trae 体系走，插件形态的基础补全与问答免费。 | 2026-08-03 |
| [Continue](https://baipiaoji.com/tools/continue) | Apache 2.0 开源（仓库 LICENSE 可查），VS Code / JetBrains 插件与 CLI 全部免费，无额度概念；支持自带任意模型供应商（OpenAI、Anthropic、Azure、Mistral 等）用于对话、改写、补全与向量化，官方文档还给出自托管开源模型的部署指引。 | 2026-08-04 |
| [Aider](https://baipiaoji.com/tools/aider) | Apache 2.0 开源、经 PyPI 分发，工具本身完全免费无额度概念；BYO-LLM 设计：自带各家 API Key，或直接指向本地 Ollama / LM Studio / 任意 OpenAI 兼容端点——跑本地模型时整条链路零成本。直接在本地 Git 仓库里改代码并自动提交。 | 2026-08-04 |
| [v0（Vercel）](https://baipiaoji.com/tools/v0) | 免费档现按 tokens 折算 credits 计量（官方博客明示新定价：输入/输出 tokens 计费，并称新制下免费档可用量比旧制更多）；旧口径「每天 7 条消息」已被 token 计量取代，攻略再引用即过时。具体免费 credits 数额以账户页实时显示为准。 | 2026-08-03 |
| [Bolt.new](https://baipiaoji.com/tools/bolt) | 免费档双重上限（官方支持文档明码）：每天最多 300,000 tokens、每月总量 1,000,000 tokens——注意网上流传的「每天 150K」是旧口径。2026-09-21 官方定价页复核一致：Free $0 仍写 300K tokens 日上限、1M tokens 月上限；免费档另有网站带 Bolt 品牌标识、单文件上传 10MB、托管站点最多 333k web requests、数据库个数不限。 | 2026-09-21 |
| [Lovable](https://baipiaoji.com/tools/lovable) | 免费工作区每天发 5 个 build credits，但每自然月上限 30 个（官方文档明码）——实际等于每月只有前 6 天有发放、之后当月归零，这是攻略普遍漏掉的关键机制；另送 4 个应用内 AI 功能试用 credits。 | 2026-08-03 |
| [Replit](https://baipiaoji.com/tools/replit) | Starter 免费档：Agent 用量为每日发放 credits、月度封顶（官方文档明示机制，数额未公布不采信第三方）；另有月度发布 credits，可免费发布 1 个应用。 | 2026-08-03 |
| [CodeBuddy（腾讯）](https://baipiaoji.com/tools/codebuddy) | 新用户免费试用 Pro 两周：500 Credits + 每日 50 Credits（每日零点重置）。正式免费档的额度官方未公布明确数字。 | 2026-08-02 |
| [无界 AI](https://baipiaoji.com/tools/wujie) | 新用户 AI 魔法体验卡每日 0 点补足 15 次免费创作（官方文章明码）；积分获取同样官方明码：注册 +50、实名认证 +100、绑卡 +150、邀请注册 +20/人（实名 +30），2 积分兑 1 次生成（通用/动漫/色彩模型）。 | 2026-08-06 |
| [Bing 图像创作](https://baipiaoji.com/tools/bing-image) | 官方帮助页口径：每天 15 次「快速生成」免费，用完后快速生成需消耗 Microsoft Rewards 积分（约 10 分一次）；**标准速度生成始终不限量且免费**——这条最实用，不赶时间就没有额度概念。 | 2026-08-06 |
| [Playground AI](https://baipiaoji.com/tools/playground-ai) | 免费档官方明码三条：自家模型每 3 小时可做 10 次图像编辑（滚动窗口，随时间逐步回血、不是每日一刀切）；接入的第三方高级模型每月仅 3 次；**下载每天 10 张**。 | 2026-08-06 |
| [Civitai](https://baipiaoji.com/tools/civitai) | 免费白嫖 Buzz 的三条官方路径：每日登录打开生成器即送；浏览带广告页面被动攒蓝 Buzz（0.25/条广告，上限 100/小时、400/天）；每日任务最多再赚 225/天。消耗侧：SD1.5 一张约 1–2 Buzz、SDXL 约 4–6，草稿模式半价（均为官方文章口径）。 | 2026-08-06 |
| [remove.bg](https://baipiaoji.com/tools/removebg) | 网页版抠图预览分辨率（最高 0.25 兆像素，约 625×400）不限次免费下载；注册送 1 个积分可测试一次高清导出；API 与桌面/插件端每月另有 50 次免费预览调用（官方帮助中心明码）。 | 2026-08-06 |
| [Upscayl](https://baipiaoji.com/tools/upscayl) | 后端 AGPLv3 开源、完全免费、无额度概念：全部张量计算通过 Vulkan 在本机 GPU 上跑，不联网、不上传，因此不限张数也没有隐私顾虑。最高可放大到 16 倍，内置 Real-ESRGAN、Remacri、Ultramix 等多种模型分别适配照片/纹理/2D 插画。 | 2026-08-06 |
| [Pixlr](https://baipiaoji.com/tools/pixlr) | 基础在线修图免费使用（带广告）；新用户赠送 20 个 AI 积分、约生成 20 张图（官方博客口径）。免费档另有保存次数限制——机制官方明示，但具体数字未公布，不采信第三方口径。 | 2026-08-06 |
| [吐司 AI](https://baipiaoji.com/tools/tusiart) | 社区端可免费在线出图（支持 SD 1.5 / SDXL / 混元 DiT 等底模与 LoRA、ComfyUI 工作流），但**每日免费算力的具体数额官方未在可核实页面公布**，不写数字。开发者侧 API 官方明码：算力单价 0.01 元/点，无需自建 SD 环境与显卡。 | 2026-08-06 |
| [Pika](https://baipiaoji.com/tools/pika) | 免费档可用 Pika 2.5 模型、分辨率限 480p，含 Pikascenes、Pikadditions、Pikaswaps 等特效（Pikaffects 仅图生视频）——以上为官方定价页明示；具体积分数额官方页未公布，第三方流传的数字一律不采信。 | 2026-08-06 |
| [Haiper](https://baipiaoji.com/tools/haiper) | 可免费试用视频生成（官方口径为「一定数量」，**每日/总量的具体数额未在可核实页面明示**，因此不写数字）；官方给出的消耗参考：生成 5 秒视频需 50 积分。官方文档同时说明因新功能上线，定价结构正在调整。 | 2026-08-06 |
| [OpusClip](https://baipiaoji.com/tools/opusclip) | 免费档（free-forever）每月 60 分钟视频处理时长，按月刷新；新用户另有 7 天 Pro 试用（约 90 分钟处理时长）。 | 2026-08-06 |
| [HeyGen](https://baipiaoji.com/tools/heygen) | 免费档每月最多 3 条视频、1080p，另含 Avatar IV、Video Agent、口型翻译等高级功能的有限试用；注册无需绑卡。所有免费档导出**带水印**。 | 2026-08-06 |
| [D-ID](https://baipiaoji.com/tools/d-id) | 免费试用赠送 12 个积分，每个积分对应最多 15 秒视频（合计约 3 分钟）；试用期 14 天，试用结束前取消不扣费。积分**不累积**，按月刷新、未用完即作废。 | 2026-08-06 |
| [Udio](https://baipiaoji.com/tools/udio) | 免费档每天 10 积分，用完后可从每月 100 积分的补充池扣（官方帮助中心明码）；1 积分对应约 30 秒音轨，每次生成同时出 2 条即耗 2 积分；积分一律不结转。 | 2026-08-06 |
| [TTSMaker](https://baipiaoji.com/tools/ttsmaker) | 免费档每周 20,000 字符，部分标注「不限量」的音色不计入周额度、可无限使用；官方设有专门的商用许可条款页，明确免费生成的音频可商用、无需额外授权。 | 2026-08-02 |
| [ProcessOn](https://baipiaoji.com/tools/processon) | 免费账号可编辑的文件数为 9 个（按最近使用计）；超出 9 个的旧文件仍可查看与下载，但不能继续编辑。 | 2026-08-04 |
| [Napkin AI](https://baipiaoji.com/tools/napkin) | 免费档面向个人与小团队：可用核心功能，AI 生成积分有限（官方未公布具体数额，第三方数字不采信），导出选项为基础档。 | 2026-08-03 |
| [歌者 PPT](https://baipiaoji.com/tools/gezhe) | 官方公告口径：**永久免费**生成 PPT，且**可免费下载 PPTX 源文件**——这一条正是 AiPPT 免费档做不到的（后者只能导 PDF 或在编辑器内导出）。功能含任意话题一键生成、导入资料转 PPT、PPT 智能翻译。 | 2026-08-04 |
| [腾讯 ima](https://baipiaoji.com/tools/ima) | 免费提供 1GB 个人云存储（官方口径约可存 200 份标准论文）。另有三条免费扩容路径：把知识库发布到「知识库广场」共享可获**免费无限扩容且不占个人空间**；广场里别人的内容同样不占你的空间；通过邀请新用户与活动 CDkey 累计**最高可得 100GB**。 | 2026-08-04 |
| [沉浸式翻译](https://baipiaoji.com/tools/immersive-translate) | 基础翻译引擎（微软/谷歌等）免费不限次；登录后可领取 5 万 AI 高级模型 tokens（官方入门页口径），用于 ChatGPT/DeepL/Gemini 等 20+ 引擎的高级翻译；也可自带各家 API Key 走自己的额度。 | 2026-08-03 |
| [有道翻译](https://baipiaoji.com/tools/youdao) | 开发者侧（有道智云）明码：新注册账号系统赠送 50 元体验金，先扣体验金、用尽后按接口调用量计费。云笔记侧提供 3GB 免费存储空间。 | 2026-08-04 |
| [Wordvice AI](https://baipiaoji.com/tools/wordvice) | 免费 Basic 档（需注册）：改写单次最多 500 词；AI 翻译单次最多 500 字符；各修订工具合计可处理 5,000 词文本（均为官方 plans 页口径；官方未明示 5,000 词的刷新周期，故不写周期）。 | 2026-08-03 |
| [夸克 AI](https://baipiaoji.com/tools/quark-ai) | 官方未公布任何具体数字。夸克官网与各 AI 产品页（AI 搜索、AI 写作、AI PPT、AI 生图、深度思考）只用「免费」「免费生成」这类措辞描述免费档，从未写出每日/每月可用次数、可用条数、积分或点数余额，也没写额度按什么周期重置；付费的「夸克 AI 会员 / 网盘 SVIP」页面只罗列付费能享受什么，不写免费档到哪为止。第三方广泛流传的「AI PPT 每天 3 次」「AI 搜题免费不限次」等说法，全部追不到夸克自有页面的原始出处，本站不采信。夸克以移动端为主，若真存在次数上限，很可能仅在 App 内以弹窗形式提示，网页侧无从核实。 | 2026-08-13 |
| [360 AI 搜索](https://baipiaoji.com/tools/ai360) | 官方未公布任何具体数字。360 AI 搜索的基础搜索与问答可免费使用，但在 360 自有域名上找不到任何写明免费用户每天／每月能用多少次的页面：官网、帮助中心、协议页均无免费档的次数、条数或额度公示，也不存在一个列出免费档与付费档对比的官方定价页。搜索索引中可见的 360 自有协议文本只从付费侧描述权益（会员可享「不限次数的AI分析」），并明写权益细节「以您实际购买时的产品界面展示及服务权益实际展示为准」，即具体数字只存在于登录后的产品界面。需要说明的是，《360AI大会员自动续费服务协议》中「每个AI应用，每天的使用次数有限制」一句出自付费大会员协议、描述的是会员侧的权益边界，不能据此断言官方已就免费档公布或承认上限——免费档究竟有没有上限、上限是多少，官方一律未公布。流传的「文档5份/天」「翻译1万字/天」及各类会员价格均出自第三方站点，追不到 360 自有页面，按规则不采信。 | 2026-08-13 |
| [知乎直答](https://baipiaoji.com/tools/zhihu-zhida) | 官方未公布免费档的任何额度数字。知乎从未为「知乎直答」发布过定价页、额度页或帮助中心条目：搜索索引中的官网（zhida.zhihu.com）引文通篇只讲产品能力（AI 搜索、内容溯源、知识库），没有提问次数、对话轮数、每日或每月上限；官方也从未出现「不限次数／无限使用」的表述——即「到底有没有限制」这件事本身，官方都没写过。网上流传的知识库容量 1GB／5GB／50GB 三个互相冲突的版本，以及「最多上传 100 个文件、单个文件最大 100 MB」的上传规则，均只见于搜索索引摘要或知乎用户专栏（zhuanlan.zhihu.com 属 UGC），既无法确认现行有效（有迹象表明该上传规则的索引快照早于后续知识库扩容），也不属于免费档使用额度，故一律不作为额度采用。 | 2026-08-13 |
| [Devv AI](https://baipiaoji.com/tools/devv) | 免费档按月发放积分（官方文档确认月度额度机制与积分制，但免费档具体数额未在可核实引文中明示，不猜测）；积分主要被编程智能体消耗。 | 2026-08-04 |
| [Phind](https://baipiaoji.com/tools/phind) | 官方未公布：追不到任何 phind.com 自有页面写明免费档的具体次数，因此不填数字。网上流传的「每天 5 次 / 10 次 / 500 次 Phind-405B / 1000 次 research / Phind Instant 无限」等说法全部出自第三方站点，彼此矛盾，其中多项被描述为 Pro 付费档限额而非免费档，另有一批明显来自 Plus $15、Pro $30 的旧版定价结构，按本站规矩一律不采信。另需提示：多家第三方来源（Hacker News 讨论页转述的创始人公告、X 用户贴文、工具目录站）称 Phind 已于 2026 年 1 月 16 日停止服务，但该消息同样追不到 phind.com 自有页面，我们无法核实；本站 2026-08-13 的可达性探测对 www.phind.com 得到的是 HTTP 403 应答（服务器有响应，并非域名失效），因此我们既不宣称它已停运，也不宣称它仍在正常运营——在拿到厂商自有页面的说明之前，这里只写"官方未公布免费额度"这一件已确认的事。 | 2026-08-13 |
| [Fireworks AI](https://baipiaoji.com/tools/fireworks) | 新用户注册自动获得 $1 免费额度（约合 70B 级模型 100 万 token），无需绑卡即可开始调用。 2026-09-12 复核：官方文档仍写新账户自动获得 $1 免费额度；另据官方博客，2026-07-01 起自助账户已改为预付费（按余额扣减），$1 启动额度不变、用完即按余额计费，它是一次性启动金，不是持续免费层。 | 2026-09-12 |
| [阿里云百炼](https://baipiaoji.com/tools/bailian) | 新用户每款模型各赠 100 万免费 Tokens（不同模型、乃至同一模型不同版本的额度相互独立，不互通不共享），覆盖平台 70+ 款模型；官方帮助中心明示有效期为开通日起 90 天。官方文章对「总额度」口径不一（超 5,000 万与超 7,000 万并存），故不取总数。 | 2026-08-03 |
| [DeepInfra](https://baipiaoji.com/tools/deepinfra) | 通过 Hugging Face Inference Provider 接入时，免费用户享有一份每月小额配额（官方博客口径，未给具体数值）；DeepStart 创业计划可申请最高 10 亿 tokens 的免费推理额度，需申请审核。 | 2026-08-04 |
| [扣子 Coze（字节）](https://baipiaoji.com/tools/coze) | 个人版分五档（含免费档），按「资源点」计量。**免费档具体资源点数官方未在可核实页面明示**，因此不写数字；团队版于 2026-06-22 正式上线，另有多档。 | 2026-08-04 |
| [Dify](https://baipiaoji.com/tools/dify) | 开源版自部署完全免费、无额度限制。云端 Sandbox 免费档：赠送 200 次模型调用额度（官方口径 200 OpenAI calls）、无需绑卡，团队人数与资源有上限，额度内可体验当前版本全部功能。 | 2026-08-04 |
| [n8n](https://baipiaoji.com/tools/n8n) | 社区版（自托管）永久免费、功能近乎完整：**工作流数量、步骤数、执行次数与用户数均不限**。用邮箱注册社区版可免费拿一个 license key，额外解锁三项：文件夹整理、编辑器内调试（复制与固定执行数据）、自定义执行元数据。 | 2026-08-04 |
| [FastGPT](https://baipiaoji.com/tools/fastgpt) | 开源社区版自部署免费，含 Agent 构建、工作流、知识库全部核心功能。云端免费版有 AI 积分与知识库索引额度（官方文档确认这两种计量存在，但免费档具体数值未在可核实引文中给出，不猜测）——2026-09-21 官方定价页（fastgpt.cn/price）已直接抓到免费版数字：¥0/月，100 AI 积分、600 组知识库索引、1 个团队成员、10 个 Agent、3 个知识库、对话记录保留 30 天、30 QPM（此前 08-04 只能确认两种计量存在、数值未在引文中给出，现已补齐）。 | 2026-09-21 |
| [RAGFlow](https://baipiaoji.com/tools/ragflow) | Apache 2.0 开源、自托管完全免费、无额度概念。官方文档给出的是**技术上限而非商业额度**：单次上传总大小 1GB（docker/.env 里 MAX_CONTENT_LENGTH 可自行调大）、批量上传单批 32 个文件，**账号文件总数不设上限**；改用 HTTP API 或 Python SDK 上传时，32 个的批量限制自动解除。 | 2026-08-04 |
| [Figma](https://baipiaoji.com/tools/figma) | Starter 免费档：1 个团队、1 个项目、团队内最多 3 个设计文件、每个文件最多 3 页；个人草稿（Drafts）文件数不限；协作者/编辑者人数不限。 | 2026-08-06 |
| [即时设计](https://baipiaoji.com/tools/jsdesign) | 官方口径：基础版永久免费，文件数、图层数、资源库容量、云端字体数、文件协作者、团队数量**均不限**；模板、插件与内置工具对个人及中小团队免费。 | 2026-08-06 |
| [Motiff 妙多](https://baipiaoji.com/tools/motiff) | **⚠ 该产品已停止服务，本条目仅作存档与迁移指引，不再是可用的免费额度。** 官方关停说明：因业务调整停运；**官方两处日期不一致**——英文帮助页写 2026-06-23，中文「妙多关停说明」写 2026-07-31，本站两个都列、不替厂商选，但无论按哪个，截至本条核实日均已过期。2026-05-13 起已关闭新注册与续订，存量账号可登录使用至关停日。付费用户按官方口径自动退款（月付全额退最近一期并加赠一个月、年付全额退年费并加赠一个月），退款于 2026-05-31 前处理。 | 2026-08-06 |
| [稿定 AI](https://baipiaoji.com/tools/gaoding) | 在线设计与编辑功能可免费使用，模板与素材分为免费与会员两类（会员分模板会员、素材下载会员、大会员三档）。免费档具体下载额度官方未在可核实页面明示，因此不写数字。 | 2026-08-04 |
| [Framer](https://baipiaoji.com/tools/framer) | 免费档官方明码：10 个 CMS 集合、1,000 页、单文件上传 5MB、1 个免费语言区域可试。站点发布在 framer.website 免费域名下，并带「Made in Framer」标识。 | 2026-08-06 |
| [Elicit](https://baipiaoji.com/tools/elicit) | Basic 免费档三项不限量：检索 1.38 亿+ 篇论文、跨论文摘要、与有全文的论文对话；Research Agent 与研究报告走按月重置的共享用量池，免费档池内具体数额官方未明示（不猜测）。 | 2026-08-04 |
| [SciSpace](https://baipiaoji.com/tools/scispace) | 免费档官方三条明码：每份 PDF 最多 120 页、每天 3 份 PDF、每天 50 个提问。Plus 档 $5/月（每份 2000 页、每天 50 份、每天 1000 问）作为对照。 | 2026-08-04 |
| [豆包爱学](https://baipiaoji.com/tools/doubao-aixue) | 登录即可免费使用（官方口径：登录即免费使用豆包提供的各项功能，爱学属其学习辅助方向）。**具体使用次数或额度官方未在可核实页面公布**，因此不写数字。 | 2026-08-04 |
| [国家反诈中心](https://baipiaoji.com/tools/guojia-fanzha) | 「AI 内容鉴定」完全免费、每日最多 10 次，覆盖图像/视频/文本/音频四类。单次输入上限：图片 30KB–5MB、视频 100KB–100MB、文本 10–5000 字、人声音频不超过 10 分钟。 | 2026-08-04 |
| [Ollama](https://baipiaoji.com/tools/ollama) | 无任何额度概念：MIT 许可开源（仓库 LICENSE 可查），本地运行、不限次数、不限 token、无需联网、数据不出本机。**2026-08-04 复核新增**：Ollama 现另有云端服务（Cloud / Turbo 预览），用数据中心级硬件跑 gpt-oss:20b、gpt-oss:120b、deepseek-v3.1:671b 等模型，官方称免费档也有完整上下文长度与「宽松」额度——但**免费档的具体数额未在可核实页面明示**，因此不写数字。本地跑与云端跑是两条线，本地那条依然没有任何额度概念。 | 2026-08-04 |
| [LM Studio](https://baipiaoji.com/tools/lm-studio) | 客户端本身免费、无额度概念：个人一直免费，且官方已**取消商用需单独申请许可的要求**——公司/团队直接用即可，不必填表或联系官方。团队可免费建公开 Hub 组织配合使用。 | 2026-08-04 |
| [AnythingLLM](https://baipiaoji.com/tools/anythingllm) | 桌面版 MIT 开源、完全免费，官方口径是「**无需账号、无需 API Key、无 token 限制**」，在本机运行（macOS / Windows / Linux 均有）；官方定价页另明写 Docker 自部署免费。云端版由官方团队托管在隔离的 AWS 实例上，供试用或规模化使用；**云端价格 2026-09-21 已在官方 /pricing 页直接抓到（Basic $50/月、Pro $99/月，见付费档位），但云端用量上限官方仍未在可核实页面明示**，因此额度侧不写数字。 | 2026-09-21 |
| [Gemini CLI](https://baipiaoji.com/tools/gemini-cli) | 用个人 Google 账号登录 Gemini Code Assist 免费档：每人每天最多 1,000 次模型请求。Gemini CLI 使用的各模型版本/系列合计扣额，且与 Code Assist agent mode 共用请求额度；一次提问可能产生多次模型请求，因此不是 1,000 轮对话，也不是 1,000 次 Pro 请求。具体模型由 CLI 决定。当前配额文档说明另有每分钟限制及高峰可用性限制，但未在此列出统一分钟数；不再把旧的 60 次/分钟或默认 Flash 当作现行保证。 | 2026-11-05 |
| [Kiro](https://baipiaoji.com/tools/kiro) | 永久免费档 Kiro Free：每月 50 credits。用社交账号或 AWS Builder ID 注册的免费用户可用 Claude Sonnet 4.5 与开放权重模型（官方点名 Qwen3 Coder Next、DeepSeek 3.2、MiniMax M2.1），访问受速率限制。credit 是「一次提示所做的工作」的计量单位：官方说简单提示可能不到 1 个，执行 spec 任务这类复杂提示通常超过 1 个，不同模型的消耗也不同——所以 50 credits 不等于 50 次提问。 | 2026-09-25 |
| [OpenAI Codex](https://baipiaoji.com/tools/codex) | ChatGPT Free（$0）含 Codex，官方定位是「在快速编程任务上体验 Codex 的能力」：在桌面端以标准速度使用 GPT-6 Luna，并标注 subject to rollout（逐步开放，未必人人立刻可用）；免费档不能生成图片。**官方用量表只列 Plus 及以上各档，没有 Free 这一列**——免费档每 5 小时能发多少条消息，官方没有公布，本站不替它估。 | 2026-09-25 |
| [DuckDuckGo AI Chat](https://baipiaoji.com/tools/duckduckgo-ai) | 免注册、匿名、免费——官方确认免费档可用模型含 GPT-5.4 mini/nano、Claude 4.5 Haiku、Mistral Small 4、gpt-oss-120b 等；每日用量有上限，但官方刻意不公布具体条数（限额匿名执行，与其隐私定位一致），聊天记录不用于模型训练。 | 2026-08-17 |
| [Character.AI](https://baipiaoji.com/tools/character-ai) | 免费档不限消息数——官方 FAQ 明确基础聊天体验保持免费且无限量，全部角色库与社区功能开放，无需绑卡。 | 2026-08-17 |
| [Sourcegraph Cody](https://baipiaoji.com/tools/cody) | 个人免费档已不存在：Sourcegraph 官方公告 Cody Free 与 Cody Pro 自 2025-06-25 停止新注册、2025-07-23 停止服务，Cody 现仅存面向企业的 Enterprise 版（按席位年约报价）。官方给个人用户的去处是其新产品 Amp：注册送 $10 试用额度，原 Cody Pro 用户可写邮件申领 $40。 | 2026-08-17 |
| [LanguageTool](https://baipiaoji.com/tools/languagetool) | 两条产品线两套额度：编辑器与浏览器插件的免费版单次检查上限 10,000 字符（Premium 提到 100,000）；公开 HTTP API 免费口径为每 IP 20 次/分钟、75,000 字符/分钟、单次请求 20,000 字符（Premium API 为 80 次/分钟、300,000 字符/分钟、单次 60,000）。 | 2026-08-17 |
| [Exa](https://baipiaoji.com/tools/exa) | Exa 免费档发的是「额度券」不是请求数：搜索索引中出自官方定价页的引文写明新账号注册赠送 $20 免费额度（官方括注约合 2,800 次搜索，与其 Search $7/1k 的单价吻合：20 ÷ 7 × 1000 ≈ 2857），之后免费档每月再补 $10 额度。Websets 侧官方另写免费方案含 1,000 credits（每个 webset 最多 25 条结果、功能受限）。官方页面从未出现第三方站广泛流传的「每月 20,000 次免费请求」这一说法，该数字不予采信。  【时效性存疑，请以官网当前页面为准】以上数字均来自搜索引擎索引的引文，本次核实环境无法直接打开 exa.ai 页面，**引文的快照日期不明**。有第三方记录（不采信为来源，仅作为提醒）称 Exa 在 2026 年 7 月调整过免费档；同时流传中还存在另一套与上述不同的赠额结构（「$10 注册赠额 + 每月 $7」），两套结构不可能同时现行，说明其中至少有一代已是旧版定价。我们未能确认上文引用的是否为现行版本，因此此处不声称这些数字「当前有效」，仅记录它们确实出自 Exa 自有页面。 | 2026-08-13 |
| [GPTZero](https://baipiaoji.com/tools/gptzero) | 免费档每月 10,000 词、单次扫描上限 10,000 字符，无需绑卡。 | 2026-08-17 |
| [Ante](https://baipiaoji.com/tools/ante) | 工具本身不设额度：预览版二进制免费，官方 Binary Preview Terms 明示包含商用。模型走自带 Key（BYOK），支持 12+ 家供应商（Anthropic、OpenAI、Google、xAI、OpenRouter 等），所以推理花多少完全等于你自己那把 Key 的价钱，本站不做任何估算。本条独有的一种形态：内置 llama.cpp，跑本地模型可完全离线——这种用法下根本不需要任何 Key。 | 2026-08-17 |
| [Google Vids](https://baipiaoji.com/tools/google-vids) | 官方季节性提额公告写明：**至 2027 年 1 月 31 日止**，任何个人 Google 账号或 Google Workspace 账号每月可在 Google Vids 免费生成最多 **25 条** AI 视频（从此前常规每月 **4 条** 提升逾 6 倍；2026-11-05 首发 Gemini Omni 1.2 Flash 时为每月 3 条 15 秒视频）。支持上传参考图保持首尾帧人物场景一致、自然语音旁白与 1080p 画质放大；不含 AI 生成的基础 Vids 剪辑器对个人用户免费开放。 | 2026-12-26 |
| [Google Antigravity](https://baipiaoji.com/tools/google-antigravity) | 分「智能体编程」与「Antigravity Apps 云端托管（`.cloud.run`）」两层计限：① **Free 档（$0/月，个人 `@gmail.com` 或 18+ Workspace for Education）**：含核心智能体模型 **Gemini Helium 与 Gemini Hydrogen**（覆盖桌面 App、`agy` CLI、VS Code/JetBrains 扩展、Web 与移动端云端异步 Remote Agents、并行子代理、浏览器操作与定时任务），且**独立 Antigravity IDE 的 Tab 补全明确不限次数**，智能体受未公布固定次数的**每周限额**约束；② **Antigravity Apps 免绑卡 `.cloud.run` 全栈托管（2026-12-26 上线）**：仅限订阅 **Google AI Pro（$19.99/月）或 Ultra（$99.99/月起）** 且**从未绑定过付费 Google Cloud Billing** 的合资格个人 `@gmail.com` 账号，可在云端 Remote Agents 对话中免信用卡开通 Google Cloud Starter Tier，托管**最多 10 个在线 Cloud Run 全栈应用**（Node.js / Python / Go，**与 Google AI Studio 共用同一 10 应用总配额 `ServicesPerProject`**），免费映射 `<subdomain>.cloud.run` HTTPS 域名（通配符证书 8–10 秒生效），自动配好 Firebase Auth（Google 登录）与 `--free-tier-limited` Cloud Firestore（`1 GiB` 存储、每日 `50,000` 读 / `40,000` 写、每月 `10 GiB` 出站流量，或最多 2 个 Cloud SQL PostgreSQL 开发版实例）。 | 2026-12-27 |
| [Gemma 4](https://baipiaoji.com/tools/gemma-4) | 无任何调用或 token 额度概念：**Apache 2.0 开源许可**发布权重（个人与商业用途均免费、数据不出本机）。全系支持原生函数调用、结构化 JSON、离线代码生成与图像/视频理解，共五个规格：**E2B 与 E4B**（128K 上下文，额外支持原生音频输入，离线跑在手机、树莓派、Jetson Orin Nano）、**12B**（16GB 显存或统一内存笔记本可本地跑）、**26B MoE**（每次推理仅激活 3.8B 参数，256K 上下文）与 **31B Dense**（256K 上下文）。 | 2026-12-26 |

## Method ｜ 核实方法

1. A figure is published only with an **official source** (pricing page, docs, license terms) + a check date. 数字必须有官方来源与核实日期。
2. Contradictory official figures are reported as contradictions — we never pick one. 官方口径矛盾时如实写矛盾。
3. Third-party hearsay is never accepted, however consistent. 纯第三方转述一律不采信。
4. Links are re-checked daily by CI. 链接每日自动巡检。

## License

Data is released under **CC BY 4.0**: reuse freely (commercial included) with attribution to “白嫖计 baipiaoji.com” and a link back. 数据以 CC BY 4.0 开放：注明「白嫖计 baipiaoji.com」并回链即可自由转载（含商用）。
