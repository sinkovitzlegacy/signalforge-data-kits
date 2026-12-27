#!/usr/bin/env bash
# Company Hiring Signals Detector: ATS Jobs & Sales Triggers
# Apify Store: https://apify.com/laden_sarinda/company-hiring-signals
# Turn company websites into hiring signals: which ATS they use, open roles by department, sales/marketing/leadership hiring, remote share, posting velocity, and sales triggers.
#
# Usage:
#   export APIFY_TOKEN="your_apify_api_token"
#   ./company-hiring-signals.sh            # prints JSON results
#   ./company-hiring-signals.sh csv        # prints CSV results
#
# The request body below is the exact input used for the sample output in
# samples/company-hiring-signals/ (real Apify run 0cPw18s7cA0zajpoD).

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
  --url "https://api.apify.com/v2/acts/laden_sarinda~company-hiring-signals/run-sync-get-dataset-items?format=${FORMAT}&timeout=300" \
  --header "Authorization: Bearer ${APIFY_TOKEN}" \
  --header "Content-Type: application/json" \
  --data @- <<'JSON'
{
  "companyUrls": [
    "https://www.klaviyo.com",
    "https://www.gorgias.com",
    "https://linear.app",
    "https://jobs.lever.co/palantir"
  ],
  "includeJobs": true,
  "maxJobsPerCompany": 25,
  "includeCompaniesWithoutAts": false,
  "includeFailedUrls": false,
  "maxConcurrency": 5,
  "requestTimeoutSecs": 20,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
JSON
echo
