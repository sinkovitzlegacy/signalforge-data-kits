import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

// Helper functions for parameter extraction
function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value);
	}
	return { [paramName]: result };
}

function getJsonParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	try {
		const rawValue = context.getNodeParameter(paramName, itemIndex);
		if (typeof rawValue === 'string' && rawValue.trim() === '') {
			return {};
		}
		return { [paramName]: typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue };
	} catch (error) {
		throw new Error(`Invalid JSON in parameter "${paramName}": ${(error as Error).message}`);
	}
}

export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
		...defaultInput,
		// Shopify Store URLs or Domains (storeUrls)
		...getFixedCollectionParam(context, 'storeUrls', itemIndex, 'values', 'mapValues'),
		// Extract Catalog & Pricing Intelligence (extractProducts)
		extractProducts: context.getNodeParameter('extractProducts', itemIndex),
		// Max Products Sampled per Store (maxProductsPerStore)
		maxProductsPerStore: context.getNodeParameter('maxProductsPerStore', itemIndex),
		// Extract Top 10 Bestsellers (extractBestsellers)
		extractBestsellers: context.getNodeParameter('extractBestsellers', itemIndex),
		// Enrich Contact Pages for Emails & Phones (extractContacts)
		extractContacts: context.getNodeParameter('extractContacts', itemIndex),
		// Include Non-Shopify & Failed URLs in Output (includeNonShopify)
		includeNonShopify: context.getNodeParameter('includeNonShopify', itemIndex),
		// Max Concurrency (maxConcurrency)
		maxConcurrency: context.getNodeParameter('maxConcurrency', itemIndex),
		// Request Timeout (seconds) (requestTimeoutSecs)
		requestTimeoutSecs: context.getNodeParameter('requestTimeoutSecs', itemIndex),
		// Proxy Configuration (Optional) (proxyConfiguration)
		...getJsonParam(context, 'proxyConfiguration', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Shopify Store URLs or Domains",
    "name": "storeUrls",
    "description": "List of store URLs or domains to analyze (e.g., https://www.allbirds.com or gymshark.com). Non-Shopify URLs are automatically skipped and not charged by default.",
    "required": true,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "Extract Catalog & Pricing Intelligence",
    "name": "extractProducts",
    "description": "Fetch product catalog via /products.json (with automatic /sitemap_products_1.xml fallback for headless stores) to compute SKU count, price distribution, discount %, and stock rate.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Max Products Sampled per Store",
    "name": "maxProductsPerStore",
    "description": "Maximum number of products to inspect per store for pricing and vendor statistics (250 products = 1 fast HTTP request).",
    "required": false,
    "default": 250,
    "type": "number",
    "typeOptions": {
      "minValue": 10,
      "maxValue": 2500
    }
  },
  {
    "displayName": "Extract Top 10 Bestsellers",
    "name": "extractBestsellers",
    "description": "Fetch the store's top 10 best-selling products via Shopify's best-selling collection sort.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Enrich Contact Pages for Emails & Phones",
    "name": "extractContacts",
    "description": "If no email is found on the homepage, check /policies/contact-information and /pages/contact for public business contact details.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Include Non-Shopify & Failed URLs in Output",
    "name": "includeNonShopify",
    "description": "When disabled (default), non-Shopify sites and unreachable URLs are skipped so you only pay for valid Shopify store reports.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max Concurrency",
    "name": "maxConcurrency",
    "description": "Number of stores analyzed in parallel. Default 5 is fast and respectful of target servers.",
    "required": false,
    "default": 5,
    "type": "number",
    "typeOptions": {
      "minValue": 1,
      "maxValue": 20
    }
  },
  {
    "displayName": "Request Timeout (seconds)",
    "name": "requestTimeoutSecs",
    "description": "Maximum seconds to wait per HTTP request before retrying.",
    "required": false,
    "default": 20,
    "type": "number",
    "typeOptions": {
      "minValue": 5,
      "maxValue": 60
    }
  },
  {
    "displayName": "Proxy Configuration (Optional)",
    "name": "proxyConfiguration",
    "description": "Not required for most Shopify stores. Enable Apify Proxy only if targeting heavily firewall-protected domains.",
    "required": false,
    "default": "{\"useApifyProxy\":false}",
    "type": "json"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];