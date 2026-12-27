#!/usr/bin/env bash
# Website SEO, Schema, AI-Readiness (GEO) & Conversion Auditor
# Apify Store: https://apify.com/laden_sarinda/b2b-seo-conversion-auditor
# Bulk-audit websites for on-page SEO, schema markup, AI-search readiness (llms.txt, AI crawler access), conversion widgets, 0-100 scores, grades, and ready-made agency pitch hooks.
#
# Usage:
#   export APIFY_TOKEN="your_apify_api_token"
#   ./b2b-seo-conversion-auditor.sh            # prints JSON results
#   ./b2b-seo-conversion-auditor.sh csv        # prints CSV results
#
# The request body below is the exact input used for the sample output in
# samples/b2b-seo-conversion-auditor/ (real Apify run 7oBNC8kC5zH1LBHwv).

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
  --url "https://api.apify.com/v2/acts/laden_sarinda~b2b-seo-conversion-auditor/run-sync-get-dataset-items?format=${FORMAT}&timeout=300" \
  --header "Authorization: Bearer ${APIFY_TOKEN}" \
  --header "Content-Type: application/json" \
  --data @- <<'JSON'
{
  "websiteUrls": [
    "https://stripe.com",
    "https://linear.app",
    "https://www.klaviyo.com",
    "https://www.brooklinen.com"
  ],
  "checkRobotsAndSitemap": true,
  "checkLlmsTxt": true,
  "includeFailedUrls": false,
  "maxConcurrency": 5,
  "requestTimeoutSecs": 20,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
JSON
echo
