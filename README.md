<p align="center"><img src="assets/banner.svg" alt="SecOps Panel — CRIPTOGRAFIA, a Sec/AI-first company" width="100%"></p>

<p align="center">
  <a href="https://criptografia.app"><img src="https://raw.githubusercontent.com/criptografia-app/www.criptografia.app/main/assets/img/logo-turing.png" alt="CRIPTOGRAFIA logo" width="84"></a>
</p>

<h1 align="center">SecOps Panel</h1>

<p align="center"><strong>Logs, token costs, anomalies and API keys. One panel.</strong><br>
Static demo of the security visibility an AI startup needs once agents touch production. Demo data, clearly labeled, works offline.</p>

<p align="center"><img alt="status: beta · pre-revenue" src="https://img.shields.io/badge/status-beta%20%C2%B7%20pre-revenue-e09040?style=flat-square&labelColor=04060a"> <img alt="demo: data labeled" src="https://img.shields.io/badge/demo-data%20labeled-e09040?style=flat-square&labelColor=04060a"> <img alt="stack: no build · no CDN" src="https://img.shields.io/badge/stack-no%20build%20%C2%B7%20no%20CDN-19f59a?style=flat-square&labelColor=04060a"> <img alt="offline: works" src="https://img.shields.io/badge/offline-works-3776AB?style=flat-square&labelColor=04060a"> <img alt="license: MIT" src="https://img.shields.io/badge/license-MIT-c8a448?style=flat-square&labelColor=04060a"></p>

<p align="center">
  <a href="https://criptografia.app"><strong>criptografia.app</strong></a> ·
  <a href="mailto:marco@criptografia.app">marco@criptografia.app</a> ·
  <a href="https://github.com/criptografia-app">github.com/criptografia-app</a>
</p>

---

## Why this exists

|  |  |
|---|---|
| **Cost as signal** | token spikes next to anomalies, not in finance |
| **Key governance** | scopes · quotas · idle keys · rotation |
| **Anomaly feed** | token-burn loops, injection attempts, new-country keys |
| **Filterable logs** | level + search, entirely in-browser |

```mermaid
flowchart LR
    A["Agents in prod"] --> B["Logs · costs · keys"] --> C["SecOps panel"] --> D["Alerts"] --> E["Response"]
    style A fill:#04060a,stroke:#F7C948,color:#f5efe0
    style C fill:#0e0c07,stroke:#19f59a,color:#f5efe0
    style E fill:#04060a,stroke:#19f59a,color:#f5efe0
```


> **Status: beta / demo, pre-revenue.** CRIPTOGRAFIA has no paying clients yet and
> this repository makes no traction claims. Everything on the page is fictional
> **DEMO DATA**, clearly labeled as such. No real API keys or secrets are included —
> key entries are fake names only.

A static, dependency-free dashboard demo showing the security visibility an AI
startup needs once agents touch production: **logs, token costs, anomalies and
API-key usage** in one dark, security-first panel.

## The problem

AI startups ship agents fast and discover the security bill later:

- A retry loop or prompt-injection chain burns tokens for hours before anyone notices.
- API keys are over-scoped, never rotated, and idle keys stay alive as free attack surface.
- Logs exist, but nobody watches them for injection attempts, rate-limit abuse or
  keys suddenly used from a new country.
- Token cost is a finance surprise instead of a monitored security signal.

This demo shows the shape of the fix: one panel where cost spikes, anomalies,
key governance and agent logs sit side by side.

## Quickstart

No build step, no dependencies, no external CDN. It works fully offline.

```bash
git clone <this-repo>
cd secops-panel
# Option A: just open the file
open index.html          # macOS; on Linux: xdg-open index.html
# Option B: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

Try the log filters (level dropdown + search box) — they run entirely in the
browser over the bundled sample data in `app.js`.

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | Dashboard structure: KPIs, cost chart, anomalies, key usage, logs, CTA |
| `styles.css` | Dark security theme, responsive layout, no framework |
| `app.js` | Fictional `DEMO_DATA` sample JSON + rendering, inline-SVG bar chart, log filtering |

## Screenshot description

A dark navy dashboard. Top-left: "CRIPTOGRAFIA / SecOps Panel" with a green
BETA/DEMO badge; top-right: a dashed amber **DEMO DATA** banner. Below, four KPI
cards (agent requests, token cost with a spike warning, open anomalies, active
keys). Next row: a green 7-day token-cost bar chart with the spike day in amber,
beside an anomaly list with red/amber/blue severity bars (token-burn loop,
possible prompt injection, key used from a new country, idle keys). Then an
API-key usage table with fake key names, scopes, quota meters and status dots,
and a filterable agent/API log table. The page ends with a call to action for
the paid panel.

---

## Work with CRIPTOGRAFIA

> **Paid panel connected to your real stack, with alerting and audit trail — in beta, talk to us.**

**CRIPTOGRAFIA is a Sec/AI-first company** — security for AI agents and
post-quantum migration. Cryptography is our wedge, inside the security budget.

|  |  |
|---|---|
| 🌐 Site | [criptografia.app](https://criptografia.app) |
| ✉️ Email | [marco@criptografia.app](mailto:marco@criptografia.app) |
| 🔎 Diagnosis | PQC / agent-security diagnosis from **US$400** |

## The Sec/AI-first family

| Repo | What it does |
|---|---|
| [pqc-scan](https://github.com/criptografia-app/pqc-scan) | PQC inventory Action |
| [agent-guardrails](https://github.com/criptografia-app/agent-guardrails) | agent/MCP config scan |
| [mcp-audit](https://github.com/criptografia-app/mcp-audit) | MCP blast-radius audit |
| [agent-pentest](https://github.com/criptografia-app/agent-pentest) | authorized agent pentest |
| [token-usage](https://github.com/criptografia-app/token-usage) | LLM cost + budget gate |
| [prompt-injection-suite](https://github.com/criptografia-app/prompt-injection-suite) | injection test suite |
| [private-desk-lite](https://github.com/criptografia-app/private-desk-lite) | fail-closed policy engine |
| [pqc-roadmap](https://github.com/criptografia-app/pqc-roadmap) | PQC migration roadmap |
| [secops-panel](https://github.com/criptografia-app/secops-panel) | SecOps dashboard demo | ← **you are here**
| [genesis-card-kit](https://github.com/criptografia-app/genesis-card-kit) | cold-storage onboarding |

## Honest status

Beta, pre-revenue, building in public. No clients or traction claimed, no
certifications claimed. Findings are leads for human review — not a guarantee
of safety and not a compliance certificate.

## License

MIT — see [LICENSE](LICENSE).

<p align="center">
  <a href="https://criptografia.app"><img src="https://raw.githubusercontent.com/criptografia-app/www.criptografia.app/main/assets/img/logo-turing.png" alt="CRIPTOGRAFIA" width="44"></a><br>
  <sub><strong>CRIPTOGRAFIA</strong> · Sec/AI-first · security that can't lose your sats</sub>
</p>
