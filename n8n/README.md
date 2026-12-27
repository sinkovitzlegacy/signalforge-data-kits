# n8n workflow templates

Each file is a complete n8n workflow you can import with **Workflows → Import from File** (or paste onto the canvas).

| File | Tool |
|---|---|
| [shopify-store-intelligence-enrichment.json](shopify-store-intelligence-enrichment.json) | [Shopify Store Intelligence](https://apify.com/laden_sarinda/shopify-store-intelligence) |
| [ecommerce-pixel-tech-audit.json](ecommerce-pixel-tech-audit.json) | [Ecommerce Tech Stack & Ad Pixel Auditor](https://apify.com/laden_sarinda/ecommerce-pixel-tech-auditor) |
| [company-hiring-signals-enrichment.json](company-hiring-signals-enrichment.json) | [Company Hiring Signals](https://apify.com/laden_sarinda/company-hiring-signals) |
| [website-seo-geo-audit.json](website-seo-geo-audit.json) | [Website SEO & GEO Auditor](https://apify.com/laden_sarinda/b2b-seo-conversion-auditor) |
| [podcast-host-email-sponsor-finder.json](podcast-host-email-sponsor-finder.json) | [Podcast Host Email & Sponsor Finder](https://apify.com/laden_sarinda/podcast-sponsor-contact-finder) |

## How each workflow is wired

```
Run manually ─┐
              ├─> Actor input (edit me) ─> Run SignalForge Actor ─> Map clean output columns
Webhook ──────┘
```

- **Actor input (edit me)** holds the exact input used for the sample output in [`../samples/`](../samples/). Change the URLs or keywords to your own list.
- **Run SignalForge Actor** is an HTTP Request node that calls `run-sync-get-dataset-items`, which waits for the run and returns the dataset rows. Replace `YOUR_APIFY_TOKEN` in its `Authorization` header.
- **Map clean output columns** is a Code node that flattens nested fields into spreadsheet-friendly columns and joins lists with commas. Edit the `mapping` object to keep or rename columns.
- **Webhook (optional)** lets another app start the run. Activate the workflow to get the production webhook URL.

## Using Google Sheets as the source

Replace **Actor input (edit me)** with a Google Sheets node, then build the Actor input with an expression. For a sheet with a `website` column, set the HTTP Request body to JSON, for example:

```json
{ "storeUrls": ["{{ $json.website }}"] }
```

Then append **Map clean output columns** to a Google Sheets "Append Row" node to write results back.

These templates use n8n's built-in nodes only, so they work on n8n Cloud and self-hosted n8n.
