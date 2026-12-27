# Clay enrichment configs

Use any of the five SignalForge Data tools as a Clay enrichment. There are two ways to do it.

## Option A: Clay's native Apify integration (simplest)

1. In your Clay table, click **Add enrichment** and search for **Apify** → **Run Apify Actor**.
2. Connect your Apify account (Clay asks for your Apify API token once).
3. Pick the Actor, for example `laden_sarinda/shopify-store-intelligence`.
4. In **Input Data**, paste the `body` from the matching config file below and replace the URL list with your Clay column token. Keep quotes around the key, not around the token, for example:

```json
{
  "storeUrls": ["{{Website}}"]
}
```

5. Turn off auto-update if you don't want every new row to run automatically, then run the enrichment.
6. Click the result cell to inspect the returned data, then add columns from the fields you need.

## Option B: Clay HTTP API enrichment

1. In your Clay table, click **Add enrichment** → **HTTP API**.
2. Method: **POST**.
3. Endpoint: copy `endpoint` from the config file.
4. Headers:
   - `Authorization`: `Bearer YOUR_APIFY_TOKEN` (replace with your Apify API token)
   - `Content-Type`: `application/json`
5. Body: paste `body` from the config file and swap in your column token for the list of URLs or keywords.
6. The response is a JSON array with one object per input. Map the fields listed under `suggestedColumnsToExtract` into Clay columns.

The synchronous endpoint waits for the run to finish (up to 300 seconds) and returns the dataset items directly, so no polling is needed. Keep batches modest per row, for example one URL per row, so each row stays fast.

## Config files

| Tool | Config | Main input field | Store page |
|---|---|---|---|
| Shopify Store Intelligence | [shopify-store-intelligence.http-api.json](shopify-store-intelligence.http-api.json) | `storeUrls` | [link](https://apify.com/laden_sarinda/shopify-store-intelligence) |
| Ecommerce Tech Stack & Ad Pixel Auditor | [ecommerce-pixel-tech-auditor.http-api.json](ecommerce-pixel-tech-auditor.http-api.json) | `websiteUrls` | [link](https://apify.com/laden_sarinda/ecommerce-pixel-tech-auditor) |
| Company Hiring Signals | [company-hiring-signals.http-api.json](company-hiring-signals.http-api.json) | `companyUrls` | [link](https://apify.com/laden_sarinda/company-hiring-signals) |
| Website SEO & GEO Auditor | [b2b-seo-conversion-auditor.http-api.json](b2b-seo-conversion-auditor.http-api.json) | `websiteUrls` | [link](https://apify.com/laden_sarinda/b2b-seo-conversion-auditor) |
| Podcast Host Email & Sponsor Finder | [podcast-sponsor-contact-finder.http-api.json](podcast-sponsor-contact-finder.http-api.json) | `searchQueries` or `rssFeedUrls` | [link](https://apify.com/laden_sarinda/podcast-sponsor-contact-finder) |

Each `body` is the exact input from the live run that produced the matching sample in [`../samples/`](../samples/), so you can test the setup and compare results.
