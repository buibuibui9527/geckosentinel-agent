#!/usr/bin/env node
/**
 * Automated Live 5/5 E2E Verification Suite for GeckoSentinel Autonomous Solana Agent & MCP Server
 */

const BASE = (process.argv[2] || "https://geckosentinel-agent.lushha21.workers.dev").replace(/\/+$/, "");
let passed = 0, failed = 0;

async function check(name, fn) {
  const t0 = Date.now();
  try {
    const info = await fn();
    passed++;
    console.log(`[PASS] ${name} (${Date.now() - t0}ms) -> ${info}`);
  } catch (e) {
    failed++;
    console.error(`[FAIL] ${name} (${Date.now() - t0}ms) -> ${e.message}`);
  }
}

console.log(`=== GeckoSentinel Agent E2E Verifier (${BASE}) ===\n`);

await check("1/5 Agent Console HTML & CoinGecko attribution", async () => {
  const r = await fetch(`${BASE}/`);
  const t = await r.text();
  if (r.status !== 200 || !t.includes("Powered by CoinGecko API")) throw new Error("Missing UI");
  return `HTTP 200, ${t.length} bytes`;
});

await check("2/5 Autonomous Agent APPROVE Flow (JUP $500)", async () => {
  const d = await (await fetch(`${BASE}/api/agent/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal: "Evaluate JUP for a $500 swap", budgetUsd: 500, minLiquidityUsd: 100000, requireRevokedMintFreeze: true }),
  })).json();
  if (d.decision !== "APPROVED_FOR_EXECUTION" || d.steps?.length !== 4) throw new Error(JSON.stringify(d).slice(0, 200));
  return `${d.decision} (${d.selectedToken.symbol}, liq=$${d.selectedToken.liquidityUsd.toLocaleString()}, ${d.totalElapsedMs}ms)`;
});

await check("3/5 Autonomous Agent GUARDRAIL BLOCK Flow (USDC mintable under strict policy)", async () => {
  const d = await (await fetch(`${BASE}/api/agent/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ goal: "Evaluate USDC for a $500 swap", budgetUsd: 500, minLiquidityUsd: 100000, requireRevokedMintFreeze: true }),
  })).json();
  if (d.decision !== "REJECTED_BY_GUARDRAIL") throw new Error(`Expected block, got ${d.decision}`);
  return `${d.decision} -> "${d.decisionReason}"`;
});

await check("4/5 Remote MCP JSON-RPC initialize & tools/list", async () => {
  const d = await (await fetch(`${BASE}/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  })).json();
  if ((d.result?.tools?.length || 0) < 3) throw new Error("Missing MCP tools");
  return `tools=${d.result.tools.map((t) => t.name).join(", ")}`;
});

await check("5/5 Remote MCP tools/call run_risk_gated_solana_agent", async () => {
  const d = await (await fetch(`${BASE}/mcp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "run_risk_gated_solana_agent", arguments: { goal: "Evaluate BONK for $500", budgetUsd: 500 } } }),
  })).json();
  if (d.result?.isError || !d.result?.content?.[0]?.text?.includes("APPROVED_FOR_EXECUTION")) throw new Error("MCP call failed");
  return `HTTP 200, len=${d.result.content[0].text.length}`;
});

console.log(`\n========== SUMMARY: ${passed}/${passed + failed} PASS ==========`);
process.exit(failed > 0 ? 1 : 0);
