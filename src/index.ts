import { runAutonomousAgent } from "./agent";
import { handleMcpRequest } from "./mcp";
import { renderAgentHtml } from "./ui";

export interface Env {
  COINGECKO_API_KEY?: string;
  SOLANA_RPC_PRIMARY?: string;
  SOLANA_RPC_FALLBACK?: string;
}

function jsonRes(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const baseUrl = `${url.protocol}//${url.host}`;
    const rpcs = [
      env.SOLANA_RPC_PRIMARY || "https://solana-rpc.publicnode.com",
      env.SOLANA_RPC_FALLBACK || "https://solana.drpc.org",
    ];

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" } });

    if (url.pathname === "/health") {
      return jsonRes({ ok: true, service: "geckosentinel-agent", version: "1.0.0", mcpEndpoint: `${baseUrl}/mcp`, attribution: "Powered by CoinGecko API" });
    }

    if (url.pathname === "/mcp" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const out = await handleMcpRequest(body, rpcs, env.COINGECKO_API_KEY);
      return jsonRes(out);
    }

    if (url.pathname === "/api/agent/run") {
      const body: any = request.method === "POST" ? await request.json().catch(() => ({})) : {};
      const goal = String(body.goal || url.searchParams.get("goal") || "Evaluate JUP for a $500 swap");
      const out = await runAutonomousAgent(
        goal,
        {
          budgetUsd: Number(body.budgetUsd ?? 500),
          minLiquidityUsd: Number(body.minLiquidityUsd ?? 100_000),
          maxSlippageImpactPct: Number(body.maxSlippageImpactPct ?? 1.5),
          requireRevokedMintFreeze: body.requireRevokedMintFreeze !== false,
        },
        rpcs,
        env.COINGECKO_API_KEY
      );
      return jsonRes(out);
    }

    if (url.pathname === "/demo") {
      return new Response(
        `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>GeckoSentinel Agent — Live Demo</title><style>body{background:#060913;color:#f8fafc;font-family:system-ui,sans-serif;margin:0;padding:28px;display:flex;flex-direction:column;align-items:center}video{max-width:960px;width:100%;border-radius:16px;border:1px solid rgba(148,163,184,.3)}a{color:#38bdf8;font-weight:700}</style></head><body><h1>GeckoSentinel Autonomous Solana Agent — Live Demo</h1><p style="color:#94a3b8;margin-bottom:16px">Risk-Gated Multi-Step Agent &amp; Remote MCP Server · <a href="https://www.coingecko.com/en/api" target="_blank">Powered by CoinGecko API</a></p><video controls autoplay muted playsinline src="https://raw.githubusercontent.com/buibuibui9527/geckosentinel-agent/main/docs/geckosentinel_demo.mp4"></video><p style="margin-top:18px"><a href="/">Open Live Agent Console &rarr;</a> &nbsp;|&nbsp; <a href="https://github.com/buibuibui9527/geckosentinel-agent" target="_blank">GitHub Repo &rarr;</a></p></body></html>`,
        { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    return new Response(renderAgentHtml(baseUrl), {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=30" },
    });
  },
};
