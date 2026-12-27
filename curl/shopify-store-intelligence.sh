#!/usr/bin/env bash
# Shopify Store Intelligence & Tech Stack Analyzer
# Apify Store: https://apify.com/laden_sarinda/shopify-store-intelligence
# See which apps, theme, ad pixels, bestsellers, price range, and contact details any Shopify store uses, plus agency opportunity flags.
#
# Usage:
#   export APIFY_TOKEN="your_apify_api_token"
#   ./shopify-store-intelligence.sh            # prints JSON results
#   ./shopify-store-intelligence.sh csv        # prints CSV results
#
# The request body below is the exact input used for the sample output in
# samples/shopify-store-intelligence/ (real Apify run ksf1qVe8hOBGJBofx).

set -euo pipefail

if [[ -z "${APIFY_TOKEN:-}" ]]; then
  echo "Set APIFY_TOKEN first: export APIFY_TOKEN=your_apify_api_token" >&2
  exit 1
fi

FORMAT="json"
if [[ "${1:-}" == "csv" ]]; then
  FORMAT="csv"
fi

curl --fail-with-body --silent --show-error \
  --request POST \
  --url "https://api.apify.com/v2/acts/laden_sarinda~shopify-store-intelligence/run-sync-get-dataset-items?format=${FORMAT}&timeout=300" \
  --header "Authorization: Bearer ${APIFY_TOKEN}" \
  --header "Content-Type: application/json" \
  --data @- <<'JSON'
{
  "storeUrls": [
    "https://www.brooklinen.com",
    "https://colourpop.com",
    "https://www.chubbiesshorts.com"
  ],
  "extractProducts": true,
  "maxProductsPerStore": 250,
  "extractBestsellers": true,
  "extractContacts": true,
  "includeNonShopify": false,
  "maxConcurrency": 5,
  "requestTimeoutSecs": 20,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
JSON
echo
