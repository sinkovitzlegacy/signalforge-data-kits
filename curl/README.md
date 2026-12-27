# curl scripts

Each script runs one SignalForge Data tool through Apify's synchronous API and prints the dataset items.

```bash
export APIFY_TOKEN="your_apify_api_token"

./shopify-store-intelligence.sh
./ecommerce-pixel-tech-auditor.sh
./company-hiring-signals.sh
./b2b-seo-conversion-auditor.sh
./podcast-sponsor-contact-finder.sh

# add "csv" to get CSV instead of JSON
./company-hiring-signals.sh csv
```

The request body in each script is the exact input used for the matching sample in [`../samples/`](../samples/). Edit the JSON between the `JSON` markers to use your own URLs or keywords.

Your token is read from the `APIFY_TOKEN` environment variable and is never stored in these files.
