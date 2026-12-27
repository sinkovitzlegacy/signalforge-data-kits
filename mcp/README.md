# MCP configs for Claude, Cursor, and other MCP clients

These configs connect an AI assistant to the hosted Apify MCP server with the five SignalForge Data tools preselected:

```
https://mcp.apify.com?tools=laden_sarinda/shopify-store-intelligence,laden_sarinda/ecommerce-pixel-tech-auditor,laden_sarinda/company-hiring-signals,laden_sarinda/b2b-seo-conversion-auditor,laden_sarinda/podcast-sponsor-contact-finder
```

Replace `YOUR_APIFY_TOKEN` with your Apify API token. The server then exposes one tool per Actor:

- `laden_sarinda--shopify-store-intelligence`
- `laden_sarinda--ecommerce-pixel-tech-auditor`
- `laden_sarinda--company-hiring-signals`
- `laden_sarinda--b2b-seo-conversion-auditor`
- `laden_sarinda--podcast-sponsor-contact-finder`

plus helper tools for reading run results (`get-actor-run`, `get-dataset-items`, `get-key-value-store-record`, `abort-actor-run`). This tool list was confirmed against the live MCP server on December 27, 2026.

## Cursor

Merge [cursor.mcp.json](cursor.mcp.json) into `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project), then reload Cursor.

## Claude Desktop

Claude Desktop launches local servers, so [claude-desktop.mcp.json](claude-desktop.mcp.json) uses the `mcp-remote` bridge (needs Node.js). Add it to `claude_desktop_config.json`:

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`

Then restart Claude Desktop. You can also add `https://mcp.apify.com` as a custom connector in Claude's settings and sign in with Apify (OAuth) instead of a token; in that case ask Claude for the SignalForge Data tools by name.

## Claude Code

[claude-code.mcp.json](claude-code.mcp.json) is a project `.mcp.json` using the remote HTTP transport. Or run:

```bash
claude mcp add --transport http signalforge-data "https://mcp.apify.com?tools=laden_sarinda/shopify-store-intelligence,laden_sarinda/ecommerce-pixel-tech-auditor,laden_sarinda/company-hiring-signals,laden_sarinda/b2b-seo-conversion-auditor,laden_sarinda/podcast-sponsor-contact-finder" --header "Authorization: Bearer YOUR_APIFY_TOKEN"
```

## Example prompts

- "Analyze these Shopify stores and tell me which ones have no subscription or loyalty app: brooklinen.com, colourpop.com"
- "Which of these companies are hiring sales roles right now: klaviyo.com, gorgias.com, linear.app?"
- "Audit stripe.com and linear.app for SEO and AI-search readiness and list pitch hooks."
- "Find ecommerce marketing podcasts with a host email and sponsor signals."

Each run is billed to the Apify account that owns the token, at the Actor's pay-per-event price.
