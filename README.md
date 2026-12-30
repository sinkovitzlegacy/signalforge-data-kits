# B2B Data Enrichment Starter Kits for n8n, Clay, Claude/Cursor MCP & API

Ready-to-use kits for the five **SignalForge Data** B2B enrichment tools on Apify Store. Each kit turns a list of stores, companies, websites, or podcast keywords into structured sales intelligence you can drop into a spreadsheet, CRM, n8n workflow, Clay table, or AI assistant.

Every sample file in this repo is **real output** from live Apify runs of these Actors on December 26, 2026 (9:03 PM ET). Nothing is mocked.

## The five tools

| Tool | What you get | Apify Store | Price per 1,000 (Free plan) |
|---|---|---|---|
| Shopify Store Intelligence & Tech Stack Analyzer | Apps, theme, Shopify Plus, ad pixels, bestsellers, catalog pricing, contacts, opportunity flags | [shopify-store-intelligence](https://apify.com/laden_sarinda/shopify-store-intelligence) | $4.50 / store |
| Ecommerce Tech Stack & Ad Pixel Auditor | Platform (Shopify, WooCommerce, Magento, ...), apps/plugins, 11 ad pixels with IDs, contacts | [ecommerce-pixel-tech-auditor](https://apify.com/laden_sarinda/ecommerce-pixel-tech-auditor) | $4.00 / store |
| Company Hiring Signals Detector | ATS, open roles by function, sales/marketing/leadership hiring, velocity, sales triggers | [company-hiring-signals](https://apify.com/laden_sarinda/company-hiring-signals) | $4.50 / company |
| Website SEO, Schema, AI-Readiness (GEO) & Conversion Auditor | SEO, GEO/AI and conversion scores, grade, issues, agency pitch hooks | [b2b-seo-conversion-auditor](https://apify.com/laden_sarinda/b2b-seo-conversion-auditor) | $4.50 / website |
| Podcast Directory, RSS, Host Email & Sponsor Finder | Host/owner emails, activity, sponsor signals, promo codes, socials, outreach score | [podcast-sponsor-contact-finder](https://apify.com/laden_sarinda/podcast-sponsor-contact-finder) | $6.00 / podcast |

Pricing is pay-per-event: you pay only for successfully analyzed results. Apify plan discounts lower the per-result price (for example, Shopify Store Intelligence is $4.05 on Bronze, $3.60 on Silver, and $3.15 on Gold per 1,000 stores). Skipped or failed URLs are not charged on the tools that document that behavior. Check each Store page for the current price.

## Live benchmark report and free dataset

- [Ecommerce ad pixel benchmark, December 30, 2026](https://sinkovitzlegacy.github.io/signalforge-data-kits/reports/ecommerce-ad-pixel-benchmark-2026.html) — real output from one live run of Ecommerce Tech Stack & Ad Pixel Auditor (Any Platform) on 28 public storefronts (22 pages loaded, 16 classified as ecommerce).
- [Free ecommerce ad pixel snapshot dataset](datasets/ecommerce-ad-pixel-benchmark-2026-12/) — CSV, JSON, and methodology for that run.
- [DTC Shopify tech-stack benchmark, December 27, 2026](https://sinkovitzlegacy.github.io/signalforge-data-kits/reports/dtc-shopify-tech-stack-benchmark-2026.html) — real output from one live run of Shopify Store Intelligence on 28 public DTC storefronts (23 confirmed Shopify).
- [Free snapshot dataset](datasets/dtc-shopify-benchmark-2026-12/) — CSV, JSON, and methodology for that run.

## What's in this repo

| Folder | Contents |
|---|---|
| [`samples/`](samples/) | Real output for each tool as `.json` and flattened `.csv`, plus the exact input used |
| [`n8n/`](n8n/) | Five importable n8n workflows: manual or webhook trigger, Apify sync run, clean column mapping |
| [`clay/`](clay/) | Clay HTTP API enrichment configs and setup steps for all five tools |
| [`mcp/`](mcp/) | MCP configs for Cursor, Claude Desktop, and Claude Code that expose all five tools |
| [`curl/`](curl/) | Copy-paste shell scripts for all five tools |
| [`n8n-node/`](n8n-node/) | Source for the `n8n-nodes-signalforge-data` community node package (all five tools) |

## Quickstart (API, 1 minute)

1. Create a free Apify account and copy your API token from [Apify Console → Settings → API & Integrations](https://console.apify.com/settings/integrations).
2. Run one of the scripts:

```bash
export APIFY_TOKEN="your_apify_api_token"
./curl/shopify-store-intelligence.sh        # JSON
./curl/shopify-store-intelligence.sh csv    # CSV
```

The scripts call Apify's synchronous endpoint, which runs the Actor and returns the dataset items in the same response:

```
POST https://api.apify.com/v2/acts/laden_sarinda~<tool-slug>/run-sync-get-dataset-items
Authorization: Bearer $APIFY_TOKEN
Content-Type: application/json
```

Each script ships with the same input that produced the sample output, so you can compare your results with the samples below.

## Use it from n8n

1. In n8n, open **Workflows → Import from File** and choose one of the files in [`n8n/`](n8n/).
2. In the **Run SignalForge Actor** node, replace `YOUR_APIFY_TOKEN` in the `Authorization` header with your token. For shared workflows, switch that header to an n8n credential instead of pasting the token.
3. Edit the JSON in **Actor input (edit me)**, or feed it from Google Sheets or the included webhook.
4. Run the workflow. **Map clean output columns** returns one flat item per result, ready for Google Sheets, Airtable, HubSpot, or a CSV file.

| Workflow | Tool |
|---|---|
| [shopify-store-intelligence-enrichment.json](n8n/shopify-store-intelligence-enrichment.json) | Shopify Store Intelligence |
| [ecommerce-pixel-tech-audit.json](n8n/ecommerce-pixel-tech-audit.json) | Ecommerce Tech Stack & Ad Pixel Auditor |
| [company-hiring-signals-enrichment.json](n8n/company-hiring-signals-enrichment.json) | Company Hiring Signals |
| [website-seo-geo-audit.json](n8n/website-seo-geo-audit.json) | Website SEO & GEO Auditor |
| [podcast-host-email-sponsor-finder.json](n8n/podcast-host-email-sponsor-finder.json) | Podcast Host Email & Sponsor Finder |

## Use it from Clay

Clay has a native **Run Apify Actor** enrichment, and you can also call the same API through Clay's **HTTP API** enrichment. Both setups, with a ready-to-paste config for each tool, are in [`clay/README.md`](clay/README.md).

## Use it from Claude, Cursor, or another MCP client

Add the Apify MCP server with the five SignalForge Data tools preselected. Configs are in [`mcp/`](mcp/):

- [mcp/cursor.mcp.json](mcp/cursor.mcp.json)
- [mcp/claude-desktop.mcp.json](mcp/claude-desktop.mcp.json)
- [mcp/claude-code.mcp.json](mcp/claude-code.mcp.json)

With the config loaded, the assistant gets one tool per Actor, named like `laden_sarinda--shopify-store-intelligence`, and can run it and read the results. See [mcp/README.md](mcp/README.md).

## Sample output previews

Columns below are a subset. Full records are in [`samples/`](samples/).

### Shopify Store Intelligence

Input: `brooklinen.com`, `colourpop.com`, `chubbiesshorts.com`. [JSON](samples/shopify-store-intelligence/sample-output.json) · [CSV](samples/shopify-store-intelligence/sample-output.csv)

| domain | storeName | shopifyPlus | themeName | appCount | appsDetected | estimatedStoreTier | adReadinessScore |
|---|---|---|---|---|---|---|---|
| colourpop.com | ColourPop | no | Colourpop/Main | 11 | Klaviyo, Attentive, Yotpo Reviews, Okendo, Gorgias, Tripl... | Mid-Market | 50 |
| brooklinen.com | Brooklinen | no | Site Ops Release: End of Season Sale | 5 | Attentive, Yotpo Reviews, Gladly, Elevar, OneTrust | Growth | 50 |
| chubbiesshorts.com | Chubbies Shorts | yes |  | 3 | Judge.me, Rivo, Global-e | Mid-Market | 20 |

### Ecommerce Tech Stack & Ad Pixel Auditor

Input: `brooklinen.com`, `nutribullet.com`, `rockler.com`. [JSON](samples/ecommerce-pixel-tech-auditor/sample-output.json) · [CSV](samples/ecommerce-pixel-tech-auditor/sample-output.csv)

| domain | platform | cms | appCount | appsDetected | adReadinessScore | estimatedStoreTier |
|---|---|---|---|---|---|---|
| rockler.com | Magento |  | 2 | PayPal Express, Searchspring | 20 | Starter |
| brooklinen.com | Shopify | Shopify | 5 | Attentive, Yotpo Reviews, Gladly, Elevar, OneTrust | 50 | Mid-Market |
| nutribullet.com | WooCommerce | WordPress | 4 | Hotjar, WooCommerce Payments, Facebook for WooCommerce, J... | 90 | Mid-Market |

### Company Hiring Signals

Input: `klaviyo.com`, `gorgias.com`, `linear.app`, `jobs.lever.co/palantir`. [JSON](samples/company-hiring-signals/sample-output.json) · [CSV](samples/company-hiring-signals/sample-output.csv)

| domain | companyName | atsProvider | openRoles | departmentCount | salesRoles | marketingRoles | hiringVelocity | rolesPostedLast30Days |
|---|---|---|---|---|---|---|---|---|
| linear.app | Linear | Ashby | 30 | 3 | 5 | 5 | Moderate | 6 |
| palantir | Palantir | Lever | 315 | 21 | 15 | 1 | High | 13 |
| gorgias.com | Gorgias | Ashby | 22 | 4 | 6 | 4 | Moderate | 14 |
| klaviyo.com | Klaviyo | Greenhouse | 113 | 9 | 37 | 15 | High | 36 |

### Website SEO, Schema, AI-Readiness & Conversion Auditor

Input: `stripe.com`, `linear.app`, `klaviyo.com`, `brooklinen.com`. [JSON](samples/b2b-seo-conversion-auditor/sample-output.json) · [CSV](samples/b2b-seo-conversion-auditor/sample-output.csv)

| domain | seoScore | geoAiScore | conversionScore | overallScore | grade | hasSchemaMarkup | hasLlmsTxt | hasLiveChat |
|---|---|---|---|---|---|---|---|---|
| stripe.com | 90 | 100 | 55 | 82 | B | yes | yes | no |
| klaviyo.com | 88 | 100 | 45 | 78 | B | yes | yes | yes |
| linear.app | 85 | 70 | 0 | 56 | C | no | yes | no |
| brooklinen.com | 95 | 100 | 55 | 84 | B | yes | yes | no |

### Podcast Host Email & Sponsor Finder

Input: Apple Podcasts search `ecommerce marketing`, US, up to 5 shows. [JSON](samples/podcast-sponsor-contact-finder/sample-output.json) · [CSV](samples/podcast-sponsor-contact-finder/sample-output.csv)

| title | author | ownerEmail | episodeCount | isActive | hasSponsorsDetected | outreachScore |
|---|---|---|---|---|---|---|
| Marketing for eCommerce Mompreneurs: tips for data-driven... | Jessica Howard: eCommerce Marketing Coach |  | 47 | no | no | 20 |
| Ad Spend Secrets: eCommerce Marketing Strategies | Luke Smith |  | 28 | no | no | 20 |
| Cart Overflow: Where eCommerce Marketing Playbooks Are Wr... | Jeremy Biron, Gen Furukawa | gen@prehook.com | 95 | no | no | 60 |
| eCommerce Marketing Podcast | Arlen Robinson | arobinson@osiaffiliate.com | 421 | no | yes | 75 |
| Ecommerce Marketing School | Privy |  | 715 | no | yes | 65 |

CSV files flatten nested objects into dotted columns (for example `pixels.metaPixel`) and store lists as JSON text, so every field from the JSON output is preserved.

## n8n community node

[`n8n-node/`](n8n-node/) contains `n8n-nodes-signalforge-data`, an n8n community node package with one node per SignalForge Data tool, generated from Apify's official [n8n node template](https://github.com/apify/n8n-nodes-apify-template). It builds cleanly. Until it is published to npm, use the workflow templates in [`n8n/`](n8n/), which work on n8n Cloud and self-hosted n8n without installing a community node.

## About

Built by **SignalForge Data**, a studio of Sinkovitz Legacy LLC. Questions or a data request: open an issue in this repository or use the Issues tab on the Actor's Apify Store page.

## License

MIT. See [LICENSE](LICENSE).
