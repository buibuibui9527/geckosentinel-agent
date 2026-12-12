export function renderAgentHtml(baseUrl: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>GeckoSentinel — Autonomous Risk-Gated Solana AI Agent &amp; MCP Server</title>
  <meta name="description" content="Watch an autonomous multi-step Solana AI agent query CoinGecko Onchain, verify SPL mint/freeze authorities on Solana Mainnet RPC, enforce strict risk guardrails, and output auditable execution plans." />
  <style>
    :root { --bg:#060913; --panel:#0d1426; --panel2:#131d36; --border:rgba(148,163,184,0.2); --text:#f8fafc; --muted:#94a3b8; --green:#22c55e; --red:#f43f5e; --cyan:#38bdf8; }
    * { box-sizing:border-box; margin:0; padding:0; }
    body { background:radial-gradient(circle at 20% 0%,rgba(56,189,248,0.12),transparent 45%),radial-gradient(circle at 80% 10%,rgba(141,198,63,0.11),transparent 40%),var(--bg); color:var(--text); font-family:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",sans-serif; line-height:1.55; }
    .wrap { max-width:1020px; margin:0 auto; padding:24px 18px 60px; }
    header { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-bottom:16px; border-bottom:1px solid var(--border); margin-bottom:24px; }
    .brand { display:flex; align-items:center; gap:10px; font-weight:900; font-size:19px; }
    .badge-icon { width:34px; height:34px; border-radius:10px; background:linear-gradient(135deg,#38bdf8,#8dc63f); display:grid; place-items:center; color:#041019; font-weight:900; }
    .cg-pill { display:inline-flex; align-items:center; gap:7px; padding:6px 12px; border-radius:999px; background:rgba(141,198,63,0.14); border:1px solid rgba(141,198,63,0.42); color:#bef264; font-size:12.5px; font-weight:700; text-decoration:none; }
    h1 { font-size:clamp(26px,4vw,38px); font-weight:900; letter-spacing:-0.8px; margin-bottom:8px; }
    h1 span { color:var(--cyan); }
    .lead { color:var(--muted); font-size:15px; max-width:760px; margin-bottom:20px; }
    .console { background:var(--panel); border:1px solid var(--border); border-radius:18px; padding:18px; margin-bottom:18px; }
    .row { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:12px; }
    input[type="text"] { flex:1; min-width:260px; background:#070c19; border:1px solid rgba(148,163,184,0.3); color:#fff; padding:12px 14px; border-radius:12px; font-size:14.5px; outline:none; }
    input[type="number"] { width:125px; background:#070c19; border:1px solid rgba(148,163,184,0.3); color:#fff; padding:10px 12px; border-radius:10px; font-size:13.5px; font-weight:700; }
    .btn { background:linear-gradient(135deg,#38bdf8,#22c55e); color:#041019; border:0; border-radius:12px; padding:12px 20px; font-weight:900; font-size:14px; cursor:pointer; }
    .chips { display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; }
    .chip { background:#16223e; color:#cbd5e1; border:1px solid rgba(148,163,184,0.25); border-radius:999px; padding:5px 12px; font-size:12px; font-weight:700; cursor:pointer; }
    .chip:hover { border-color:var(--cyan); color:#fff; }
    .decision { border-radius:18px; padding:20px; margin-bottom:18px; border:1px solid var(--border); background:var(--panel); display:none; }
    .decision.APPROVED_FOR_EXECUTION { border-color:rgba(34,197,94,0.5); background:linear-gradient(155deg,rgba(34,197,94,0.12),var(--panel) 55%); }
    .decision.REJECTED_BY_GUARDRAIL { border-color:rgba(244,63,94,0.55); background:linear-gradient(155deg,rgba(244,63,94,0.14),var(--panel) 55%); }
    .steps { display:grid; gap:10px; margin-top:16px; }
    .step { background:var(--panel2); border:1px solid var(--border); border-radius:14px; padding:14px 16px; display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; }
    .tag { padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:800; }
    .tag.OK { background:rgba(34,197,94,0.15); color:#4ade80; border:1px solid rgba(34,197,94,0.4); }
    .tag.BLOCKED { background:rgba(244,63,94,0.15); color:#fb7185; border:1px solid rgba(244,63,94,0.45); }
    .tag.WARN { background:rgba(250,204,21,0.15); color:#fde047; border:1px solid rgba(250,204,21,0.4); }
    .mcp-box { background:var(--panel); border:1px solid var(--border); border-radius:16px; padding:18px; margin-top:18px; }
    pre { background:#060a14; border:1px solid var(--border); border-radius:12px; padding:12px; font-size:12.5px; color:#cbd5e1; overflow-x:auto; margin-top:8px; }
    footer { margin-top:28px; padding-top:16px; border-top:1px solid var(--border); display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; font-size:12.5px; color:var(--muted); }
    footer a { color:#bef264; text-decoration:none; font-weight:700; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand"><div class="badge-icon">G</div><span>GeckoSentinel Agent</span></div>
      <a class="cg-pill" href="https://www.coingecko.com/en/api" target="_blank" rel="noopener">● Powered by CoinGecko API + Solana RPC + MCP</a>
    </header>

    <h1>Autonomous <span>Risk-Gated Solana AI Agent</span> &amp; MCP Server</h1>
    <p class="lead">Give the agent a Solana trading goal and hard risk guardrails. Watch it autonomously query CoinGecko Onchain markets, verify SPL Mint &amp; Freeze authorities directly on Solana Mainnet RPC, and either approve an auditable Jupiter plan or block unsafe trades.</p>

    <section class="console">
      <div class="row">
        <input id="goalInput" type="text" value="Evaluate JUP for a $500 swap with strict mint/freeze authority guardrails" />
        <button class="btn" id="runBtn">Run Agent Loop &rarr;</button>
      </div>
      <div class="row" style="align-items:center;font-size:12.5px;color:#94a3b8;">
        <label>Budget ($): <input id="budgetInput" type="number" value="500" min="10" /></label>
        <label>Min Liquidity ($): <input id="minLiqInput" type="number" value="100000" min="0" step="50000" /></label>
        <label><input id="strictAuth" type="checkbox" checked /> Require Revoked Mint &amp; Freeze Authority</label>
      </div>
      <div class="chips">
        <button class="chip" data-goal="Evaluate JUP for a $500 swap with strict mint/freeze authority guardrails">Approve Demo: JUP ($500)</button>
        <button class="chip" data-goal="Evaluate BONK for a $1,000 swap with strict mint/freeze guardrails">Approve Demo: BONK ($1,000)</button>
        <button class="chip" data-goal="Evaluate USDC for a $500 swap with strict non-custodial mint/freeze guardrails">Guardrail Block Demo: USDC (Mintable)</button>
        <button class="chip" data-goal="Scan top trending Solana pools and verify safest candidate">Auto-Scan Trending Solana</button>
      </div>
    </section>

    <section id="decisionBox" class="decision"></section>

    <section class="mcp-box">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <strong>Connect GeckoSentinel to Claude Desktop / Cursor via Remote MCP</strong>
        <code style="font-size:12px;color:#38bdf8;">POST ${baseUrl}/mcp</code>
      </div>
      <pre>{
  "mcpServers": {
    "geckosentinel-solana-agent": {
      "url": "${baseUrl}/mcp"
    }
  }
}</pre>
    </section>

    <footer>
      <div>Solana token discovery &amp; liquidity <a href="https://www.coingecko.com/en/api" target="_blank" rel="noopener">Powered by CoinGecko API</a> · Onchain authority guard via Solana Mainnet RPC.</div>
      <div><a href="/health" target="_blank">Agent Health</a> · <a href="/demo" target="_blank">Demo Video</a></div>
    </footer>
  </div>

  <script>
    async function runAgent(customGoal) {
      const goal = customGoal || document.getElementById("goalInput").value.trim();
      document.getElementById("goalInput").value = goal;
      const box = document.getElementById("decisionBox");
      box.style.display = "block";
      box.className = "decision";
      box.innerHTML = "<div style='color:#38bdf8;font-weight:700;'>Executing 4-step autonomous agent loop (CoinGecko -> Solana RPC -> Risk Guardrails -> Plan)...</div>";

      const res = await fetch("/api/agent/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal,
          budgetUsd: Number(document.getElementById("budgetInput").value || 500),
          minLiquidityUsd: Number(document.getElementById("minLiqInput").value || 100000),
          requireRevokedMintFreeze: document.getElementById("strictAuth").checked,
        }),
      });
      const d = await res.json();
      box.className = "decision " + d.decision;
      const tok = d.selectedToken;
      box.innerHTML =
        "<div style='display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;'>" +
          "<div><div style='font-size:22px;font-weight:900;'>" + (d.decision === "APPROVED_FOR_EXECUTION" ? "APPROVED FOR EXECUTION" : "BLOCKED BY GUARDRAIL") + "</div>" +
          "<div style='color:#cbd5e1;font-size:14px;margin-top:4px;'>" + d.decisionReason + "</div></div>" +
          "<div style='text-align:right;font-size:12px;color:#94a3b8;'>Run ID: <code>" + d.runId + "</code><br/>Total latency: <strong>" + d.totalElapsedMs + "ms</strong></div>" +
        "</div>" +
        (tok ? "<div style='margin-top:14px;padding:12px;border-radius:12px;background:rgba(6,9,19,0.65);display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:13.5px;'>" +
          "<span><strong>" + tok.symbol + "</strong> ($" + tok.priceUsd + ") · Liquidity: <strong>$" + tok.liquidityUsd.toLocaleString() + "</strong> · Est. Impact: <strong>" + tok.estimatedImpactPct + "%</strong></span>" +
          (d.decision === "APPROVED_FOR_EXECUTION" ? "<a href='" + tok.jupiterSwapUrl + "' target='_blank' style='color:#4ade80;font-weight:800;'>Open Risk-Approved Jupiter Swap &rarr;</a>" : "<span style='color:#fb7185;font-weight:800;'>Swap Blocked by Policy</span>") +
        "</div>" : "") +
        "<div class='steps'>" +
          (d.steps || []).map(s =>
            "<div class='step'><div><strong>Step " + s.step + " · <code>" + s.tool + "</code></strong><div style='font-size:13px;color:#cbd5e1;margin-top:3px;'>" + s.summary + "</div></div>" +
            "<div style='text-align:right;'><span class='tag " + s.status + "'>" + s.status + "</span><div style='font-size:11.5px;color:#94a3b8;margin-top:4px;'>" + s.elapsedMs + "ms</div></div></div>"
          ).join("") +
        "</div>";
    }

    document.getElementById("runBtn").addEventListener("click", () => runAgent());
    document.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => runAgent(b.dataset.goal)));
    runAgent();
  </script>
</body>
</html>`;
}
