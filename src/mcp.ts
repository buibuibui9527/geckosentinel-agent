import { runAutonomousAgent, toolScanSolanaCandidates, toolVerifySolanaAuthority } from "./agent";

export const AGENT_MCP_TOOLS = [
  {
    name: "run_risk_gated_solana_agent",
    description: "Run the full 4-step GeckoSentinel autonomous Solana agent (CoinGecko discovery -> Solana RPC mint/freeze guard -> policy guardrails -> Jupiter execution plan).",
    inputSchema: {
      type: "object",
      properties: {
        goal: { type: "string", description: "Natural language trading/research goal (e.g. 'Evaluate JUP for a $500 swap')" },
        budgetUsd: { type: "number", description: "Max trade budget in USD (default 500)" },
        minLiquidityUsd: { type: "number", description: "Minimum required pool liquidity in USD (default 100000)" },
      },
      required: ["goal"],
    },
  },
  {
    name: "scan_solana_coingecko_candidates",
    description: "Scan live Solana token pools and trending markets via CoinGecko Onchain / DEX telemetry.",
    inputSchema: {
      type: "object",
      properties: {
        goal: { type: "string", description: "Ticker, mint address, or 'trending'" },
      },
    },
  },
  {
    name: "verify_solana_mint_authority",
    description: "Directly query Solana Mainnet JSON-RPC getAccountInfo to verify whether SPL Mint Authority and Freeze Authority are revoked.",
    inputSchema: {
      type: "object",
      properties: {
        mint: { type: "string", description: "Solana SPL token mint address" },
      },
      required: ["mint"],
    },
  },
];

export async function handleMcpRequest(body: any, rpcs: string[], apiKey?: string) {
  const id = body?.id ?? 1;
  const method = body?.method;

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "geckosentinel-solana-agent", version: "1.0.0" },
      },
    };
  }

  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: AGENT_MCP_TOOLS } };
  }

  if (method === "tools/call") {
    const name = body?.params?.name;
    const args = body?.params?.arguments || {};
    let out: unknown;
    if (name === "run_risk_gated_solana_agent") {
      out = await runAutonomousAgent(
        String(args.goal || "Find safest liquid Solana token for $500"),
        {
          budgetUsd: Number(args.budgetUsd || 500),
          minLiquidityUsd: Number(args.minLiquidityUsd || 100_000),
          maxSlippageImpactPct: 1.5,
          requireRevokedMintFreeze: true,
        },
        rpcs,
        apiKey
      );
    } else if (name === "scan_solana_coingecko_candidates") {
      out = await toolScanSolanaCandidates(String(args.goal || "trending"), apiKey);
    } else if (name === "verify_solana_mint_authority") {
      out = await toolVerifySolanaAuthority(String(args.mint || "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"), rpcs);
    } else {
      return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
    }
    return {
      jsonrpc: "2.0",
      id,
      result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], isError: false },
    };
  }

  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unsupported method: ${method}` } };
}
