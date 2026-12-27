#!/usr/bin/env bash
# Ecommerce Tech Stack & Ad Pixel Auditor (Any Platform)
# Apify Store: https://apify.com/laden_sarinda/ecommerce-pixel-tech-auditor
# Detect the ecommerce platform (Shopify, WooCommerce, Magento, BigCommerce, and more), installed apps and plugins, and 11 ad pixels with their IDs on any online store.
#
# Usage:
#   export APIFY_TOKEN="your_apify_api_token"
#   ./ecommerce-pixel-tech-auditor.sh            # prints JSON results
#   ./ecommerce-pixel-tech-auditor.sh csv        # prints CSV results
#
# The request body below is the exact input used for the sample output in
# samples/ecommerce-pixel-tech-auditor/ (real Apify run Vr6UjDH1KSasJoqSe).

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
  --url "https://api.apify.com/v2/acts/laden_sarinda~ecommerce-pixel-tech-auditor/run-sync-get-dataset-items?format=${FORMAT}&timeout=300" \
  --header "Authorization: Bearer ${APIFY_TOKEN}" \
  --header "Content-Type: application/json" \
  --data @- <<'JSON'
{
  "websiteUrls": [
    "https://www.brooklinen.com",
    "https://www.nutribullet.com",
    "https://www.rockler.com"
  ],
  "extractCatalog": true,
  "maxProductsPerStore": 100,
  "extractContacts": true,
  "includeNonEcommerce": false,
  "includeFailedUrls": false,
  "maxConcurrency": 5,
  "requestTimeoutSecs": 20,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
JSON
echo
