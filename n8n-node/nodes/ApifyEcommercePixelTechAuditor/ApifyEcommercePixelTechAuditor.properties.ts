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
		// Website URLs or Domains (websiteUrls)
		...getFixedCollectionParam(context, 'websiteUrls', itemIndex, 'values', 'mapValues'),
		// Extract Catalog & Pricing Intelligence (extractCatalog)
		extractCatalog: context.getNodeParameter('extractCatalog', itemIndex),
		// Max Products Sampled per Store (maxProductsPerStore)
		maxProductsPerStore: context.getNodeParameter('maxProductsPerStore', itemIndex),
		// Enrich Contact Pages for Emails & Phones (extractContacts)
		extractContacts: context.getNodeParameter('extractContacts', itemIndex),
		// Include Non-Ecommerce Websites in Output (includeNonEcommerce)
		includeNonEcommerce: context.getNodeParameter('includeNonEcommerce', itemIndex),
		// Include Failed URLs in Output (Free) (includeFailedUrls)
		includeFailedUrls: context.getNodeParameter('includeFailedUrls', itemIndex),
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
    "displayName": "Website URLs or Domains",
    "name": "websiteUrls",
    "description": "Online store URLs or domains to audit (e.g., https://www.brooklinen.com, nutribullet.com, rockler.com). Works across Shopify, WooCommerce, BigCommerce, Magento, Salesforce Commerce Cloud, Wix, Squarespace and more.",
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
    "name": "extractCatalog",
    "description": "For Shopify (/products.json) and WooCommerce (public Store API), sample products to compute price range, discount %, stock %, top categories, and ratings.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Max Products Sampled per Store",
    "name": "maxProductsPerStore",
    "description": "Maximum products to sample per store for pricing statistics (default 100).",
    "required": false,
    "default": 100,
    "type": "number",
    "typeOptions": {
      "minValue": 10,
      "maxValue": 1000
    }
  },
  {
    "displayName": "Enrich Contact Pages for Emails & Phones",
    "name": "extractContacts",
    "description": "If no email is found on the homepage, check public contact pages (/contact, /contact-us, Shopify contact policy).",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Include Non-Ecommerce Websites in Output",
    "name": "includeNonEcommerce",
    "description": "When enabled, websites where no ecommerce platform or store markup is detected are also returned (with platform Unknown) and charged as a site-analyzed event. Disabled by default so you only pay for ecommerce stores.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Include Failed URLs in Output (Free)",
    "name": "includeFailedUrls",
    "description": "When enabled, unreachable or invalid URLs are written to the dataset with an error message, without charging.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max Concurrency",
    "name": "maxConcurrency",
    "description": "Number of websites analyzed in parallel.",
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
    "description": "Not required for most stores. Enable Apify Proxy only for domains that block datacenter traffic.",
    "required": false,
    "default": "{\"useApifyProxy\":false}",
    "type": "json"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];