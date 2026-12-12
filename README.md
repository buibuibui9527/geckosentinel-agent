# GeckoSentinel — Autonomous Risk-Gated Solana AI Agent & MCP Server

[![Live Console](https://img.shields.io/badge/Live%20Agent-geckosentinel--agent.lushha21.workers.dev-38bdf8)](https://geckosentinel-agent.lushha21.workers.dev/)
[![Powered by CoinGecko API](https://img.shields.io/badge/Data-Powered%20by%20CoinGecko%20API-8dc63f)](https://www.coingecko.com/en/api)
[![Remote MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP-22c55e)](https://geckosentinel-agent.lushha21.workers.dev/mcp)

> **Autonomous Solana DeFi agents shouldn't blindly ape into rug-pulls.**  
> GeckoSentinel executes a deterministic **4-step tool-calling loop** with auditable policy guardrails — querying CoinGecko Onchain pools, verifying SPL Mint & Freeze authorities directly on Solana Mainnet RPC, enforcing liquidity & slippage limits, and outputting a risk-gated Jupiter execution plan both in the live web console and over **Streamable HTTP MCP (`/mcp`)** for Claude Desktop & Cursor.

- **Live Agent Playground**: https://geckosentinel-agent.lushha21.workers.dev/
- **Remote MCP Endpoint**: `POST https://geckosentinel-agent.lushha21.workers.dev/mcp`
- **Live Demo Video**: https://geckosentinel-agent.lushha21.workers.dev/demo

## Screenshots

| Autonomous Agent APPROVED Decision Trace (JUP $500) | Autonomous Agent BLOCKED By Strict Authority Guardrail (USDC) |
| :---: | :---: |
| ![Approved Trace](docs/screenshots/01_agent_approved.png) | ![Blocked Guardrail](docs/screenshots/02_agent_blocked.png) |

## How CoinGecko API Is Used

1. **Candidate Pool Discovery (`coingecko_solana_market_scanner`)**: Queries CoinGecko Onchain (`/networks/solana/trending_pools` + live Solana DEX pool depth, 24h volume, and 24h price change) to rank candidate Solana tokens by real liquidity before the agent touches onchain state.
2. **Position Sizing & Slippage Impact Estimation**: Uses real CoinGecko pool reserves (`reserve_in_usd`) and spot prices to compute estimated swap price impact against the user's policy ceiling (`maxSlippageImpactPct`).
3. Supports optional `COINGECKO_API_KEY` (Pro/Analyst) via `.env` with automatic zero-key edge resilience and **"Powered by CoinGecko API"** attribution everywhere.

## How Solana Is Used

1. **Direct Solana Mainnet Authority Guard (`solana_mainnet_authority_guard`)**: Queries Solana Mainnet JSON-RPC (`getAccountInfo` with `jsonParsed`) on every autonomous run to verify whether `mintAuthority` and `freezeAuthority` are revoked (`null`). If strict non-custodial policy is enabled and an authority is active, the agent **blocks execution** automatically.
2. **Jupiter Swap Plan Synthesis**: Generates a verified Solana Jupiter swap route (`https://jup.ag/swap/USDC-{mint}`) only when all 3 policy guardrails pass.

## Connect via Remote MCP (Claude Desktop / Cursor)

```json
{
  "mcpServers": {
    "geckosentinel-solana-agent": {
      "url": "https://geckosentinel-agent.lushha21.workers.dev/mcp"
    }
  }
}
```

## Quick Start & 5/5 Automated E2E Test

```bash
git clone https://github.com/buibuibui9527/geckosentinel-agent.git
cd geckosentinel-agent
cp .env.example .env
npm run dev

# Run live 5/5 E2E test suite (verifies APPROVE, GUARDRAIL BLOCK & MCP JSON-RPC):
npm test
```

## License & Attribution

MIT License. Built specifically for the **CoinGecko Long Tail Hackathon (AI Agents Track)** in December 2026.  
Market & pool data **[Powered by CoinGecko API](https://www.coingecko.com/en/api)**.
