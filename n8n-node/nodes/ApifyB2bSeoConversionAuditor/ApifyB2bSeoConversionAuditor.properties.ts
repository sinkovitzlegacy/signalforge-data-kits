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
		// Check robots.txt, AI Crawler Blocks & sitemap.xml (checkRobotsAndSitemap)
		checkRobotsAndSitemap: context.getNodeParameter('checkRobotsAndSitemap', itemIndex),
		// Check /llms.txt (AI Search / GEO Readiness) (checkLlmsTxt)
		checkLlmsTxt: context.getNodeParameter('checkLlmsTxt', itemIndex),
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
    "description": "Websites to audit (e.g., https://stripe.com, https://linear.app, https://www.klaviyo.com).",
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
    "displayName": "Check robots.txt, AI Crawler Blocks & sitemap.xml",
    "name": "checkRobotsAndSitemap",
    "description": "Fetches /robots.txt (checking GPTBot, ClaudeBot, PerplexityBot blocks) and verifies XML sitemap presence.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Check /llms.txt (AI Search / GEO Readiness)",
    "name": "checkLlmsTxt",
    "description": "Checks whether the site publishes an /llms.txt file for AI search engines and LLM agents.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Include Failed URLs in Output (Free)",
    "name": "includeFailedUrls",
    "description": "When enabled, unreachable or invalid URLs are included with an error message without charging.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max Concurrency",
    "name": "maxConcurrency",
    "description": "Number of websites audited in parallel.",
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
    "description": "Maximum seconds to wait per HTTP request.",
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
    "description": "Not required for most websites. Enable Apify Proxy only for domains that block datacenter traffic.",
    "required": false,
    "default": "{\"useApifyProxy\":false}",
    "type": "json"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];