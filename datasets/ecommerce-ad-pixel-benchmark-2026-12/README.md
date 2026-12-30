# Ecommerce ad pixel benchmark snapshot — December 30, 2026

Free snapshot of one live run of [Ecommerce Tech Stack & Ad Pixel Auditor (Any Platform)](https://apify.com/laden_sarinda/ecommerce-pixel-tech-auditor) (laden_sarinda/ecommerce-pixel-tech-auditor) on 28 well-known public ecommerce storefronts.

- Run ID: AgncWOYyzTNYwTieQ
- Run status: SUCCEEDED
- Run started: December 30, 2026, 10:09 AM ET
- Run finished: December 30, 2026, 10:11 AM ET
- Actor build: 1.0.2
- Report: [Ecommerce ad pixel benchmark](https://sinkovitzlegacy.github.io/signalforge-data-kits/reports/ecommerce-ad-pixel-benchmark-2026.html)

Nothing in these files is mocked or filled in. Values are the dataset items returned by that run.

## Result in one paragraph

28 URLs were submitted. 22 pages loaded successfully: 16 were classified as ecommerce and 6 were not classified as ecommerce (nike.com, patagonia.com, sephora.com, jellybelly.com, etsy.com and rei.com). 6 homepage requests failed: adidas.com (HTTP 403 fetching homepage); lego.com (HTTP 403 fetching homepage); warbyparker.com (HTTP 403 fetching homepage); yeti.com (HTTP 403 fetching homepage); hydroflask.com (HTTP 403 fetching homepage); chewy.com (HTTP 429 fetching homepage). All 28 rows are included. A failed fetch is not evidence that a site lacks a pixel or uses a particular platform. Likewise, a loaded page that the Actor did not classify as ecommerce was still submitted as a public store.

## Files

| File | Contents |
|---|---|
| [ecommerce-ad-pixel-benchmark.csv](ecommerce-ad-pixel-benchmark.csv) | One row per submitted URL, flattened for Excel, Google Sheets, or Clay |
| [ecommerce-ad-pixel-benchmark.json](ecommerce-ad-pixel-benchmark.json) | The same 28 dataset items as returned by the Actor, including nested apps, pixels, products, and flags |

Both files retain the order in which the Actor returned the items.

## Methodology

The targets were a hand-picked convenience sample of recognizable public stores, including direct-to-consumer brands, large retailers, and a marketplace. Input used:

- websiteUrls: the 28 URLs listed in the CSV inputUrl column
- extractCatalog: true
- maxProductsPerStore: 100
- extractContacts: false (no additional contact-page requests; contacts found on the homepage may still be returned)
- includeNonEcommerce: true
- includeFailedUrls: true
- maxConcurrency: 6
- requestTimeoutSecs: 20
- proxy: off

Primary app and pixel detection rates in the report use the 22 successfully loaded pages as the denominator. Additional rates use the 16 pages classified as ecommerce. Platform and opportunity-flag rates use those 16 ecommerce pages.

Google Tag Manager was the most commonly detected tag, on 8 of 22 successfully loaded pages. The scan reflects what the Actor found in the fetched pages. It does not prove that a brand does not use a tag, because a tag can load later through a tag manager or after consent.

Data-quality note: skullcandy.com was reported with Google Analytics 4 and the identifier G-COLLECTION, which may be a false match. The returned value was preserved and counted.

For failed rows, the Actor returned default values such as isEcommerce: false and false for each pixel. These values are preserved; check the error and httpStatus columns before calculating rates.

## Column guide (CSV)

Lists are joined with semicolons followed by a space. Nested objects use dotted column names. Empty cells mean the Actor returned null or an empty value.

| Column | Meaning |
|---|---|
| inputUrl, domain, finalUrl | Submitted URL, normalized domain, and URL after redirects |
| httpStatus | Homepage HTTP status, if one was received |
| isEcommerce | Whether the Actor identified an ecommerce platform or store markup |
| platform, platformSignals, cms | Detected commerce platform, supporting signals, and content management system |
| siteName, description | Site name and homepage description |
| currency, language | Store locale signals |
| appsDetected, appCount, appsByCategory.* | Detected apps, their count, and apps grouped by category |
| wordpressPlugins | Detected WordPress plugins |
| pixels.* | Pixel detections, captured IDs, and activePixelCount |
| catalogSource, productCountSampled | Catalog endpoint used and number of products sampled (capped at 100) |
| priceStats.* | Currency, price statistics, sale rate, and in-stock rate for sampled products |
| topCategories, avgProductRating, totalProductReviews | Catalog category and review signals |
| emails, phones, socialLinks.* | Public contact details and social profile URLs found on the store |
| estimatedStoreTier, adReadinessScore | Actor-generated classifications and score |
| opportunityFlags | Detection gaps flagged by the Actor |
| error | Error text when the homepage could not be analyzed |
| scrapedAt | UTC timestamp of the item |

The sample product array is kept in the JSON file and omitted from the CSV so the spreadsheet stays one row per store.

## Run the same Actor on your own list

Open [Ecommerce Tech Stack & Ad Pixel Auditor (Any Platform)](https://apify.com/laden_sarinda/ecommerce-pixel-tech-auditor) and paste your store URLs.

Starter kits for n8n, Clay, and MCP: [signalforge-data-kits](https://github.com/sinkovitzlegacy/signalforge-data-kits).
