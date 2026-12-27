#!/usr/bin/env bash
# Podcast Directory, RSS, Host Email & Sponsor Finder
# Apify Store: https://apify.com/laden_sarinda/podcast-sponsor-contact-finder
# Search Apple Podcasts by keyword (or pass RSS feeds) to get host/owner emails, activity and cadence, sponsor mentions, promo codes, social links, and an outreach score.
#
# Usage:
#   export APIFY_TOKEN="your_apify_api_token"
#   ./podcast-sponsor-contact-finder.sh            # prints JSON results
#   ./podcast-sponsor-contact-finder.sh csv        # prints CSV results
#
# The request body below is the exact input used for the sample output in
# samples/podcast-sponsor-contact-finder/ (real Apify run fxt3ibacYEKdUQvxG).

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
  --url "https://api.apify.com/v2/acts/laden_sarinda~podcast-sponsor-contact-finder/run-sync-get-dataset-items?format=${FORMAT}&timeout=300" \
  --header "Authorization: Bearer ${APIFY_TOKEN}" \
  --header "Content-Type: application/json" \
  --data @- <<'JSON'
{
  "searchQueries": [
    "ecommerce marketing"
  ],
  "country": "US",
  "maxPodcastsPerQuery": 5,
  "onlyWithEmail": false,
  "onlyActiveShows": false,
  "maxConcurrency": 5,
  "requestTimeoutSecs": 20,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
JSON
echo
