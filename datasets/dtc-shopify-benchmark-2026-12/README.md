# DTC Shopify benchmark snapshot — December 27, 2026

Free snapshot of one live run of [Shopify Store Intelligence & Tech Stack Analyzer](https://apify.com/laden_sarinda/shopify-store-intelligence) (`laden_sarinda/shopify-store-intelligence`) on 28 well-known public DTC storefronts.

- Run ID: `vw26pmda4o3a6yYhc`
- Run started: December 27, 2026, 1:39 AM ET
- Run finished: December 27, 2026, 1:40 AM ET
- Actor build: 1.0.2
- Report: [DTC Shopify tech-stack benchmark](https://sinkovitzlegacy.github.io/signalforge-data-kits/reports/dtc-shopify-tech-stack-benchmark-2026.html)

Nothing in these files is mocked or filled in. Values are the dataset items returned by that run.

## Result in one paragraph

28 URLs were submitted. 23 were confirmed Shopify (`isShopify: true`). 5 were not confirmed Shopify because the homepage request failed: ridge.com (HTTP 403), bombas.com (HTTP 429), hexclad.com (HTTP 403), olipop.com (fetch failed), and drinkag1.com (HTTP 429). Those five rows are included so the snapshot stays complete. A failed homepage fetch is not proof that the site is not Shopify.

## Files

| File | Contents |
|---|---|
| [`dtc-shopify-benchmark.csv`](dtc-shopify-benchmark.csv) | One row per submitted URL, flattened for Excel, Google Sheets, or Clay |
| [`dtc-shopify-benchmark.json`](dtc-shopify-benchmark.json) | The same 28 dataset items as returned by the Actor, including nested apps, pixels, products, and flags |

## Methodology

Input used:

- `storeUrls`: the 28 domains listed in the CSV `inputUrl` column
- `extractProducts`: true
- `maxProductsPerStore`: 250
- `extractBestsellers`: true
- `extractContacts`: true
- `includeNonShopify`: true (so blocked and failed URLs stay in the output)
- `maxConcurrency`: 6
- `requestTimeoutSecs`: 20
- proxy: off

App, pixel, and opportunity-flag rates in the report use the 23 confirmed Shopify stores as the denominator.

Catalog notes:

- `products_json` means prices came from Shopify `/products.json`, capped at 250 products per store. When `productCountSampled` is 250, `estimatedTotalProducts` of 250 is that sample cap, not necessarily the full catalog.
- `sitemap_xml` means the Actor fell back to the product sitemap. Those rows can include an estimated product count, but this run returned no price statistics for them.
- `homepage_only` (manscaped.com) returned no product sample.

Price notes:

- 14 confirmed Shopify stores returned price statistics, all in USD.
- The median of those 14 store-level median prices is $35.50.
- The median of those 14 store-level average prices is $66.09.
- The mean of the store-level average prices is $1,984.24. That mean is not a useful typical price: liquiddeath.com returned `avgPrice` $26,535.49 and `maxPrice` $5,200,000, while its median price was $35.

Pixel notes: the Actor detected Meta Pixel on 0 of 23 confirmed Shopify stores and TikTok Pixel on 0 of 23. That is what this homepage HTML scan returned. It does not prove those brands do not advertise on Meta or TikTok, because a pixel can be loaded later by a tag manager or blocked from the fetched HTML.

## Column guide (CSV)

Lists are joined with `; `. Nested objects use dotted column names. Empty cells mean the Actor returned null or an empty value.

| Column | Meaning |
|---|---|
| `inputUrl` | URL submitted to the Actor |
| `domain` | Normalized domain |
| `finalUrl` | URL after redirects |
| `httpStatus` | Homepage HTTP status, if one was received |
| `isShopify` | true only when the Actor confirmed a Shopify storefront |
| `shopifyPlus` | Shopify Plus detected |
| `myshopifyDomain` | *.myshopify.com domain when found |
| `themeName, themeId` | Theme name and ID when present in the page |
| `currency, country, language` | Store locale signals |
| `isHeadless, headlessFramework` | Headless storefront detection |
| `storeName, description` | Store name and homepage description |
| `appsDetected, appCount` | Detected apps and the count |
| `appsByCategory.*` | Detected apps grouped by category |
| `pixels.*` | Boolean pixel detections, pixel IDs, and activePixelCount |
| `productCountSampled` | Products inspected for this store |
| `estimatedTotalProducts` | Estimated catalog size, or the sample size when the catalog endpoint was capped |
| `catalogSource` | products_json, sitemap_xml, or homepage_only |
| `collectionCount` | Collections counted when available |
| `priceStats.*` | Min, max, average, and median price, sale rate, and in-stock rate for the sampled products |
| `topVendors, topProductTypes` | Most common vendors and product types in the sample |
| `newestProductDate` | Newest product timestamp in the sample |
| `emails, phones` | Public contact details found on the store |
| `socialLinks.*` | Social profile URLs found on the store |
| `estimatedStoreTier` | Actor tier label: Starter, Growth, Mid-Market, or Enterprise |
| `adReadinessScore` | Actor ad-readiness score |
| `opportunityFlags` | Gaps the Actor flagged, such as no subscription app detected |
| `error` | Error text when the homepage could not be analyzed |
| `scrapedAt` | UTC timestamp of the item |

Bestsellers and sample product arrays are kept in the JSON file and omitted from the CSV so the spreadsheet stays one row per store.

## Run the same Actor on your own list

Open [Shopify Store Intelligence & Tech Stack Analyzer](https://apify.com/laden_sarinda/shopify-store-intelligence) and paste your store URLs. Pay-per-result pricing is on the Store page.

Starter kits for n8n, Clay, and MCP: [signalforge-data-kits](https://github.com/sinkovitzlegacy/signalforge-data-kits).
