"use strict";

/* CRIPTOGRAFIA SecOps Panel — static demo.
   ALL data below is fictional DEMO DATA. Key entries are fake names only;
   there are no real API keys, tokens or secrets anywhere in this file. */

const DEMO_DATA = {
  kpis: [
    { label: "Agent requests (24h)", value: "48,213", delta: "+12% vs yesterday (demo)", tone: "" },
    { label: "Token cost (24h)", value: "$137.42", delta: "▲ spike at 03:00 — see anomalies", tone: "bad" },
    { label: "Open anomalies", value: "4", delta: "1 high · 2 medium · 1 low", tone: "bad" },
    { label: "Active API keys", value: "9", delta: "2 unused for 30+ days — revoke?", tone: "good" }
  ],
  dailyCost: [
    { day: "Mon", usd: 82 },
    { day: "Tue", usd: 91 },
    { day: "Wed", usd: 88 },
    { day: "Thu", usd: 104 },
    { day: "Fri", usd: 97 },
    { day: "Sat", usd: 61 },
    { day: "Sun", usd: 137 }
  ],
  anomalies: [
    { severity: "high", title: "Token burn 6.2× baseline at 03:00", detail: "agent/support-bot looped on a malformed tool result for 41 min (demo)." },
    { severity: "medium", title: "Possible prompt injection in retrieved doc", detail: "Instruction-like text detected in a support ticket attachment (demo)." },
    { severity: "medium", title: "Key used from a new country", detail: "fake-key-ci-runner seen from an unexpected region (demo)." },
    { severity: "low", title: "Two keys idle for 30+ days", detail: "Unused keys are free attack surface — schedule revocation (demo)." }
  ],
  keys: [
    { name: "fake-key-prod-agent", scope: "llm:invoke", requests: 31240, quotaPct: 62, lastSeen: "2 min ago", status: "ok" },
    { name: "fake-key-support-bot", scope: "llm:invoke · kb:read", requests: 12980, quotaPct: 91, lastSeen: "5 min ago", status: "watch" },
    { name: "fake-key-ci-runner", scope: "llm:invoke (staging)", requests: 3411, quotaPct: 34, lastSeen: "1 h ago", status: "watch" },
    { name: "fake-key-legacy-import", scope: "admin (too broad!)", requests: 0, quotaPct: 0, lastSeen: "47 days ago", status: "watch" }
  ],
  logs: [
    { time: "09:41:07", level: "info", service: "agent/support-bot", message: "Session completed in 6 turns, 3 tool calls (demo)." },
    { time: "09:38:52", level: "warn", service: "gateway", message: "Rate limit 429 returned to fake-key-support-bot (demo)." },
    { time: "09:31:18", level: "error", service: "agent/billing", message: "Tool call rejected: argument failed schema validation (demo)." },
    { time: "09:27:44", level: "warn", service: "guardrails", message: "Retrieved document contained instruction-like text; quarantined (demo)." },
    { time: "09:20:03", level: "info", service: "gateway", message: "Key fake-key-prod-agent rotated; old key expires in 24h (demo)." },
    { time: "09:12:37", level: "info", service: "agent/research", message: "Vector search returned 8 chunks, p95 latency 212 ms (demo)." },
    { time: "03:00:11", level: "error", service: "agent/support-bot", message: "Retry loop detected: same tool error 120× — circuit breaker opened (demo)." },
    { time: "02:58:40", level: "warn", service: "cost-monitor", message: "Hourly token spend crossed 3× baseline (demo)." }
  ]
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderKpis() {
  const wrap = document.getElementById("kpis");
  DEMO_DATA.kpis.forEach((kpi) => {
    const card = el("div", "kpi");
    card.append(el("div", "label", kpi.label + " · demo"));
    card.append(el("div", "value", kpi.value));
    card.append(el("div", "delta " + kpi.tone, kpi.delta));
    wrap.append(card);
  });
}

function renderCostChart() {
  const data = DEMO_DATA.dailyCost;
  const width = 560, height = 220, pad = 34;
  const max = Math.max(...data.map((d) => d.usd));
  const barW = (width - pad * 2) / data.length;
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  data.forEach((d, i) => {
    const h = ((height - pad * 2) * d.usd) / max;
    const x = pad + i * barW + 6;
    const y = height - pad - h;
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("y", y);
    rect.setAttribute("width", barW - 12);
    rect.setAttribute("height", h);
    rect.setAttribute("rx", 4);
    rect.setAttribute("class", "bar" + (d.usd === max ? " spike" : ""));
    const title = document.createElementNS(svgNS, "title");
    title.textContent = `${d.day}: $${d.usd} (demo data)`;
    rect.append(title);
    svg.append(rect);

    const value = document.createElementNS(svgNS, "text");
    value.setAttribute("x", x + (barW - 12) / 2);
    value.setAttribute("y", y - 6);
    value.setAttribute("text-anchor", "middle");
    value.textContent = "$" + d.usd;
    svg.append(value);

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", x + (barW - 12) / 2);
    label.setAttribute("y", height - pad + 18);
    label.setAttribute("text-anchor", "middle");
    label.textContent = d.day;
    svg.append(label);
  });

  document.getElementById("cost-chart").append(svg);
}

function renderAnomalies() {
  const list = document.getElementById("anomalies");
  DEMO_DATA.anomalies.forEach((a) => {
    const item = el("li", "anomaly sev-" + a.severity);
    item.append(el("strong", "", `[${a.severity.toUpperCase()}] ${a.title}`));
    item.append(el("span", "", a.detail));
    list.append(item);
  });
}

function renderKeys() {
  const body = document.getElementById("keys-body");
  DEMO_DATA.keys.forEach((k) => {
    const row = document.createElement("tr");
    const name = el("td");
    name.append(el("code", "", k.name));
    row.append(name);
    row.append(el("td", "", k.scope));
    row.append(el("td", "", k.requests.toLocaleString("en-US")));
    const quota = el("td");
    const meter = el("div", "meter");
    const fill = el("div", k.quotaPct >= 85 ? "hot" : "");
    fill.style.width = k.quotaPct + "%";
    meter.append(fill);
    quota.append(meter, el("span", "hint", " " + k.quotaPct + "%"));
    row.append(quota);
    row.append(el("td", "", k.lastSeen));
    row.append(el("td", "status-" + k.status, k.status === "ok" ? "● ok" : "● watch"));
    body.append(row);
  });
}

function renderLogs() {
  const level = document.getElementById("log-level").value;
  const query = document.getElementById("log-search").value.trim().toLowerCase();
  const body = document.getElementById("logs-body");
  body.textContent = "";
  const rows = DEMO_DATA.logs.filter((log) =>
    (level === "all" || log.level === level) &&
    (!query || (log.service + " " + log.message).toLowerCase().includes(query))
  );
  rows.forEach((log) => {
    const row = document.createElement("tr");
    row.append(el("td", "", log.time));
    row.append(el("td", "level level-" + log.level, log.level));
    row.append(el("td", "", log.service));
    row.append(el("td", "", log.message));
    body.append(row);
  });
  document.getElementById("log-count").textContent =
    `Showing ${rows.length} of ${DEMO_DATA.logs.length} demo log lines`;
}

renderKpis();
renderCostChart();
renderAnomalies();
renderKeys();
renderLogs();
document.getElementById("log-level").addEventListener("change", renderLogs);
document.getElementById("log-search").addEventListener("input", renderLogs);
