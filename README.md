<p align="center"><img src="assets/banner.svg" alt="SecOps Panel — CRIPTOGRAFIA, a Sec/AI-first company" width="100%"></p>

<p align="center">
  <a href="https://criptografia.app"><img src="https://raw.githubusercontent.com/criptografia-app/www.criptografia.app/main/assets/img/logo-turing.png" alt="CRIPTOGRAFIA logo" width="84"></a>
</p>

<h1 align="center">SecOps Panel</h1>

<p align="center"><strong>Logs, token costs, anomalies and API keys. One panel.</strong><br>
A static, offline demo of the security visibility an AI startup needs the day agents touch production — every number on the page is fictional <strong>DEMO DATA</strong>, labeled as such.</p>

<p align="center"><a href="https://github.com/criptografia-app/secops-panel/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/criptografia-app/secops-panel/actions/workflows/ci.yml/badge.svg"></a> <img alt="status: beta, pre-revenue" src="https://img.shields.io/badge/status-beta%20%C2%B7%20pre--revenue-e09040?style=flat-square&labelColor=04060a"> <img alt="demo data: labeled" src="https://img.shields.io/badge/demo%20data-labeled-e09040?style=flat-square&labelColor=04060a"> <img alt="stack: no build, no CDN" src="https://img.shields.io/badge/stack-no%20build%20%C2%B7%20no%20CDN-19f59a?style=flat-square&labelColor=04060a"> <img alt="offline: works" src="https://img.shields.io/badge/offline-works-19f59a?style=flat-square&labelColor=04060a"> <img alt="license: MIT" src="https://img.shields.io/badge/license-MIT-c8a448?style=flat-square&labelColor=04060a"></p>

<p align="center">
  <a href="https://criptografia.app"><strong>criptografia.app</strong></a> ·
  <a href="mailto:marco@criptografia.app">marco@criptografia.app</a> ·
  <a href="https://github.com/criptografia-app">github.com/criptografia-app</a>
</p>

---

> **Status: beta / demo, pre-revenue.** CRIPTOGRAFIA has no paying clients yet
> and this repository makes no traction claims. This is a **static demo
> dashboard**: no live system is connected, every value is fictional
> **DEMO DATA** (labeled in the UI, per panel), and key entries are fake names
> only — there are no real API keys or secrets anywhere in this repo.

## Contents

- [Why this exists](#why-this-exists) · [Quickstart](#quickstart-under-30-seconds) ·
  [What you will see](#what-you-will-see) · [Features](#features) ·
  [Customize the demo data](#customize-the-demo-data) · [How it works](#how-it-works) ·
  [Roadmap](#roadmap) · [FAQ](#faq) · [Pricing & CTA](#pricing--work-with-criptografia) ·
  [The family](#the-secaifirst-family) · [License](#license)

## Why this exists

AI startups ship agents fast and discover the security bill later:

- **A retry loop or prompt-injection chain burns tokens for hours** before
  anyone notices — the first alert is the invoice.
- **API keys are over-scoped, never rotated**, and idle keys stay alive as
  free attack surface.
- **Logs exist, but nobody watches them** for injection attempts, rate-limit
  abuse, or a key suddenly used from a new country.
- **Token cost is a finance surprise** instead of a monitored security signal.

The stakes are simple: once an agent can call tools and spend money, cost,
keys and logs *are* your security perimeter. This demo shows the shape of the
fix — one panel where cost spikes, anomalies, key governance and agent logs
sit side by side, so a spike reads as an incident, not a billing curiosity.

## Quickstart (under 30 seconds)

No build step, no dependencies, no external CDN. Works fully offline.

```bash
git clone https://github.com/criptografia-app/secops-panel.git
cd secops-panel
python3 -m http.server 8000
# open http://localhost:8000
```

Or skip the server entirely and just open `index.html` in a browser
(`open index.html` on macOS, `xdg-open index.html` on Linux).

Then try the log filters — level dropdown + search box, running entirely
in-browser over the bundled sample data. For example, filtering level
`error` shows 2 of the 8 demo log lines, and searching `429` shows 1.

## What you will see

*Screenshot description (no screenshot is shipped — run it and see the real
thing):* a dark ink dashboard with gold/green accents. Top-left:
"CRIPTOGRAFIA / SecOps Panel" with a green **BETA / DEMO** badge; top-right:
a dashed amber **DEMO DATA** banner stating every number, log line and key is
fictional. Below, four KPI cards — agent requests (24h), token cost (24h)
flagged with a spike warning, open anomalies, active API keys with an
idle-key nudge. Next row: a 7-day token-cost bar chart (inline SVG, spike day
in amber) beside an anomaly list with red/amber/blue severity bars —
token-burn loop, possible prompt injection, key used from a new country, idle
keys. Then an API-key usage table with fake key names, scopes, quota meters
and status dots, a filterable agent/API log table, and a closing call to
action for the paid panel.

Example demo values you will see (all fictional, labeled DEMO DATA in the UI):

| Panel | Demo value | What it teaches |
|---|---|---|
| Token cost (24h) | `$137.42`, spike at 03:00 | Cost spikes belong next to anomalies, not in finance |
| Open anomalies | `4` (1 high · 2 medium · 1 low) | Severity-ranked, with a plain-language detail each |
| Active API keys | `9`, 2 unused 30+ days | Idle keys are attack surface — revoke them |
| Cost chart | Mon–Sun, Sun `$137` spike day | A 6.2×-baseline burn is visible at a glance |
| Key table | `fake-key-legacy-import`, scope `admin (too broad!)`, 0 requests, 47 days idle | Over-scoped + idle = first thing to kill |

## Features

| Feature | Signal it surfaces | Action it enables |
|---|---|---|
| KPI cards (requests, cost, anomalies, keys) | Is today normal? | Triage in seconds |
| 7-day token-cost chart, spike highlighted | Runaway loops, injection chains | Alert on spikes, not invoices |
| Anomaly feed with severities | Token burn, prompt injection, new-country key use, idle keys | Investigate in priority order |
| API-key usage table | Scope, requests (24h), quota %, last seen, status | Least-privilege, quotas, rotation, revocation |
| Filterable logs (level + search) | Rate limits (429), schema rejections, quarantined docs, circuit breakers | Trace an anomaly to its log line |
| DEMO DATA labeling on every panel | Nothing here is a real system | Honest demo — no fake traction, no real secrets |
| Zero dependencies, no CDN, offline | Three files: HTML, CSS, JS | Audit it in minutes; fork it freely (MIT) |

## Customize the demo data

There is no config file and no environment variable — the demo is deliberately
three static files. All sample data lives in one object, `DEMO_DATA`, at the
top of `app.js`:

| `DEMO_DATA` field | Shape | Drives |
|---|---|---|
| `kpis` | `label`, `value`, `delta`, `tone` (`""` / `bad` / `good`) | The four KPI cards |
| `dailyCost` | `day`, `usd` | 7-day bar chart (max day auto-highlighted as spike) |
| `anomalies` | `severity` (`high`/`medium`/`low`), `title`, `detail` | Anomaly feed |
| `keys` | `name` (fake names only), `scope`, `requests`, `quotaPct`, `lastSeen`, `status` (`ok`/`watch`) | Key usage table + quota meters (≥85% renders hot) |
| `logs` | `time`, `level` (`info`/`warn`/`error`), `service`, `message` | Log table + level/search filters |

Edit `app.js`, refresh the page — that is the whole configuration story.
**Never paste a real API key into it**, even for a screenshot: fake names only,
exactly like the bundled `fake-key-*` entries.

| File | Purpose |
|---|---|
| `index.html` | Dashboard structure: KPIs, cost chart, anomalies, key usage, logs, CTA |
| `styles.css` | Dark ink/gold security theme, responsive layout, no framework |
| `app.js` | Fictional `DEMO_DATA` + rendering, inline-SVG bar chart, log filtering |
| `assets/banner.svg` | README banner (ink/gold) |

## How it works

```mermaid
flowchart LR
    A["Agents in prod"] --> B["Logs · token costs · API keys"]
    B --> C["SecOps Panel<br/>(this demo: static DEMO DATA)"]
    C --> D["Anomalies & alerts"]
    D --> E["Response: revoke key,<br/>break the loop, cap spend"]
    style A fill:#04060a,stroke:#F7C948,color:#f5efe0
    style C fill:#0e0c07,stroke:#19f59a,color:#f5efe0
    style E fill:#04060a,stroke:#19f59a,color:#f5efe0
```

In this repo, `app.js` renders the bundled `DEMO_DATA` with plain DOM APIs
(no framework, no fetch, no network calls). The paid panel replaces that
static object with your real stack — same panels, live signals, alerting and
an audit trail.

## Roadmap

- **Now** — static demo, MIT, offline; honest beta/pre-revenue labeling.
- **Next** — paid panel connected to a real stack (logs, provider billing,
  key inventory) with spike/anomaly alerting and an audit trail, built with
  early users. Talk to us if you want in.
- **Later** — per-agent cost attribution (see
  [token-usage](https://github.com/criptografia-app/token-usage)),
  guardrail/injection signals from
  [agent-guardrails](https://github.com/criptografia-app/agent-guardrails) and
  [prompt-injection-suite](https://github.com/criptografia-app/prompt-injection-suite)
  in the same feed.

No dates are promised here — this is beta, and we would rather ship than
announce.

## Research alignment — Anthropic `crypto-notes`

In December 2026 Anthropic published
[`crypto-notes`](https://github.com/anthropics/crypto-notes), a public set of
cryptography research notes (rough, unpolished, CC0/MIT). We track it because
it works on exactly the problems CRIPTOGRAFIA builds for: post-quantum
signatures, threshold signing, and what happens to custody when the
cryptography changes underneath it.

**Honest framing:** the constructions below are *research we align our
roadmap with* — they are **not implemented in this tool today**, and nothing
here is an endorsement by Anthropic. Where a note maps to something this
tool already does, we say so; where it is future work, we say that too.

SecOps Panel is a static, offline demo dashboard — every number is
labelled DEMO DATA, no live system is connected. The `crypto-notes`
alignment is about what the real panel behind this demo must show:

- [000014 — Standards](https://github.com/anthropics/crypto-notes/blob/main/notes/000014-standards/README.md) and
  [000003 — Fast ML-KEM / ML-DSA](https://github.com/anthropics/crypto-notes/blob/main/notes/000003-fast-mlkem-mldsa/README.md) — a security
  panel for the post-quantum transition needs a crypto-inventory view:
  which systems still run RSA/ECDSA, which have migrated to FIPS 203/204,
  and what the 2030/2035 deadlines do to each. That inventory view (fed
  by [pqc-scan](https://github.com/criptografia-app/pqc-scan) /
  [pqc-roadmap](https://github.com/criptografia-app/pqc-roadmap)) is
  roadmap; **the demo shows fictional data only**.
- [000007 — Verified ML-DSA](https://github.com/anthropics/crypto-notes/blob/main/notes/000007-verified-ml-dsa/README.md) — audit logs and
  approval records a panel displays should be signed with a standard,
  machine-checked scheme if they are ever to be evidence. Roadmap, not
  implemented.

What is true today: a labelled demo of logs, token costs, anomalies and
API-key hygiene. No backend, no tracking, no real keys, no cryptography
implemented in the panel itself.

## FAQ

**Is any of this data real?**
No. Every number, log line and key name is fictional DEMO DATA, labeled in
the banner, on each panel, and in the `app.js` source comment. No live system
is connected.

**Can I connect it to my real agents today?**
Not from this repo — it is a static demo with no backend, no auth and no
ingestion. The paid panel (beta) is the connected version; email
[marco@criptografia.app](mailto:marco@criptografia.app).

**Does it phone home or load anything external?**
No. No CDN, no fonts, no analytics, no network calls. It works fully offline,
which is also why you can audit it in minutes.

**Can I use it in production as-is?**
As a starting point for your own internal panel, yes (MIT). As a security
control, no — a static page with sample data monitors nothing. Findings and
panels are leads for human review, not a guarantee of safety and not a
compliance certificate.

**Why is token cost in a security panel?**
Because for agents, spend *is* behavior. A burn loop, an injection chain and
a stolen key all show up as cost first. Watching cost next to anomalies
catches them hours before the invoice does.

## Pricing & work with CRIPTOGRAFIA

> **This demo is free and open source (MIT). The paid SecOps panel — connected
> to your real stack, with alerting, key governance and an audit trail — is
> in beta. Talk to us.**

**CRIPTOGRAFIA is a Sec/AI-first company** — security for AI agents and
post-quantum migration. Cryptography is our wedge, inside the security budget.

|  |  |
|---|---|
| 🌐 Site | [criptografia.app](https://criptografia.app) |
| ✉️ Email | [marco@criptografia.app](mailto:marco@criptografia.app) |
| 🔎 Diagnosis | PQC / agent-security diagnosis from **US$400** |
| 🖥️ Paid panel | Beta — ask via site or email; no client logos to show you yet, honestly |

## The Sec/AI-first family

| Repo | What it does |
|---|---|
| [pqc-scan](https://github.com/criptografia-app/pqc-scan) | Where is your quantum-vulnerable cryptography hiding? PQC inventory |
| [agent-guardrails](https://github.com/criptografia-app/agent-guardrails) | Agent/MCP config scan — a prompt injection only needs the permissions you already gave |
| [mcp-audit](https://github.com/criptografia-app/mcp-audit) | What can your MCP servers actually touch? Blast-radius audit |
| [agent-pentest](https://github.com/criptografia-app/agent-pentest) | Test your agent like an attacker — authorized, scoped, repeatable |
| [token-usage](https://github.com/criptografia-app/token-usage) | Which agent, feature or PR burned the budget? LLM cost + budget gate |
| [prompt-injection-suite](https://github.com/criptografia-app/prompt-injection-suite) | Does your agent obey planted instructions? Find out in CI |
| [private-desk-lite](https://github.com/criptografia-app/private-desk-lite) | A seatbelt for agents that move money — fail-closed policy engine |
| [pqc-roadmap](https://github.com/criptografia-app/pqc-roadmap) | From crypto inventory to a phased post-quantum migration plan |
| [secops-panel](https://github.com/criptografia-app/secops-panel) | Logs, token costs, anomalies and API keys — one panel (static demo) | ← **you are here**
| [genesis-card-kit](https://github.com/criptografia-app/genesis-card-kit) | Cold storage you can hold — Genesis Card onboarding, EN + PT |

## Honest status

Beta, pre-revenue, building in public. No clients or traction claimed, no
certifications claimed. A demo panel is not a security guarantee — it shows
the visibility we believe every agent deployment needs, and the paid work is
connecting it to reality.

## License

MIT — see [LICENSE](LICENSE).

<p align="center">
  <a href="https://criptografia.app"><img src="https://raw.githubusercontent.com/criptografia-app/www.criptografia.app/main/assets/img/logo-turing.png" alt="CRIPTOGRAFIA" width="44"></a><br>
  <sub><strong>CRIPTOGRAFIA</strong> · Sec/AI-first · security that can't lose your sats</sub>
</p>
