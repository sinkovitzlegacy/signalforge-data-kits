# n8n-nodes-signalforge-data

n8n community nodes for the five **SignalForge Data** B2B enrichment Actors on Apify Store. Each node shows the Actor's inputs as regular n8n fields, runs the Actor on Apify with your Apify account, and returns the dataset rows to the rest of your workflow.

| Node | Actor | Store page |
|---|---|---|
| Apify Shopify Store Intelligence & Tech Stack Analyzer | `laden_sarinda/shopify-store-intelligence` | [link](https://apify.com/laden_sarinda/shopify-store-intelligence) |
| Apify Ecommerce Tech Stack & Ad Pixel Auditor (Any Platform) | `laden_sarinda/ecommerce-pixel-tech-auditor` | [link](https://apify.com/laden_sarinda/ecommerce-pixel-tech-auditor) |
| Apify Company Hiring Signals Detector: ATS Jobs & Sales Triggers | `laden_sarinda/company-hiring-signals` | [link](https://apify.com/laden_sarinda/company-hiring-signals) |
| Apify Website SEO, Schema, AI-Readiness (GEO) & Conversion Auditor | `laden_sarinda/b2b-seo-conversion-auditor` | [link](https://apify.com/laden_sarinda/b2b-seo-conversion-auditor) |
| Apify Podcast Directory, RSS, Host Email & Sponsor Finder | `laden_sarinda/podcast-sponsor-contact-finder` | [link](https://apify.com/laden_sarinda/podcast-sponsor-contact-finder) |

The nodes were generated with Apify's official [n8n node template](https://github.com/apify/n8n-nodes-apify-template) (`npm run create-actor-app`), one Actor at a time, then combined into this single package. Each node supports Apify API key credentials and, on n8n Cloud, Apify OAuth2.

## Status

- `npm run build`, `npx tsc --noEmit`, and `npm run lint` pass with zero errors.
- **Not yet published to npm.** Until it is, use the ready-made workflow templates in [`../n8n/`](../n8n/), which call the same Actors with n8n's built-in HTTP Request node.

## Installation (after publishing to npm)

On self-hosted n8n: **Settings → Community Nodes → Install**, then enter `n8n-nodes-signalforge-data`.

## Credentials

Create an **Apify API** credential in n8n and paste your Apify API token from [Apify Console → Settings → API & Integrations](https://console.apify.com/settings/integrations). Runs are billed to that Apify account at each Actor's pay-per-event price.

## Development

```bash
npm install
npm run build     # compiles to dist/
npm run lint
npx tsc --noEmit
npm run dev       # starts a local n8n with the nodes loaded
```

## Publishing to npm (one command, needs the npm account that owns the package name)

```bash
npm login
npm publish --access public
```

`npm publish` runs the package build first through the n8n node CLI conventions; run `npm run build` beforehand to be safe. The name `n8n-nodes-signalforge-data` was unregistered on npm on December 27, 2026.

## License

MIT. See [LICENSE.md](LICENSE.md) (from the Apify n8n node template).
