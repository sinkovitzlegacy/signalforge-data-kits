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

function getOptionalParam(context: IExecuteFunctions, paramName: string, itemIndex: number): Record<string, any> {
	const value = context.getNodeParameter(paramName, itemIndex);
	return value !== undefined && value !== null && value !== '' ? { [paramName]: value } : {};
}

export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
		...defaultInput,
		// Podcast Search Keywords (Apple Podcasts Directory) (searchQueries)
		...getFixedCollectionParam(context, 'searchQueries', itemIndex, 'values', 'mapValues'),
		// Direct Podcast RSS Feed URLs (Optional) (rssFeedUrls)
		...getFixedCollectionParam(context, 'rssFeedUrls', itemIndex, 'values', 'mapValues'),
		// Apple Podcasts Store Country (country)
		...getOptionalParam(context, 'country', itemIndex),
		// Max Podcasts per Search Query (maxPodcastsPerQuery)
		maxPodcastsPerQuery: context.getNodeParameter('maxPodcastsPerQuery', itemIndex),
		// Only Return Podcasts With an Email Found (onlyWithEmail)
		onlyWithEmail: context.getNodeParameter('onlyWithEmail', itemIndex),
		// Only Return Active Shows (Published in Last 90 Days) (onlyActiveShows)
		onlyActiveShows: context.getNodeParameter('onlyActiveShows', itemIndex),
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
    "displayName": "Podcast Search Keywords (Apple Podcasts Directory)",
    "name": "searchQueries",
    "description": "Keywords or niches to search in Apple Podcasts (e.g., ecommerce marketing, b2b saas, real estate investing).",
    "required": false,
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
    "displayName": "Direct Podcast RSS Feed URLs (Optional)",
    "name": "rssFeedUrls",
    "description": "Optional list of direct RSS feed XML URLs to parse without searching Apple Podcasts.",
    "required": false,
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
    "displayName": "Apple Podcasts Store Country",
    "name": "country",
    "description": "Two-letter ISO country code for Apple Podcasts directory search (default US).",
    "required": false,
    "default": "US",
    "type": "string"
  },
  {
    "displayName": "Max Podcasts per Search Query",
    "name": "maxPodcastsPerQuery",
    "description": "Maximum number of podcasts to fetch per keyword (up to 200).",
    "required": false,
    "default": 5,
    "type": "number",
    "typeOptions": {
      "minValue": 1,
      "maxValue": 200
    }
  },
  {
    "displayName": "Only Return Podcasts With an Email Found",
    "name": "onlyWithEmail",
    "description": "When enabled, podcasts with no extracted contact email are skipped and not charged.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Only Return Active Shows (Published in Last 90 Days)",
    "name": "onlyActiveShows",
    "description": "When enabled, inactive/podfaded shows are skipped and not charged.",
    "required": false,
    "default": false,
    "type": "boolean"
  },
  {
    "displayName": "Max Concurrency",
    "name": "maxConcurrency",
    "description": "Number of RSS feeds parsed in parallel.",
    "required": false,
    "default": 5,
    "type": "number",
    "typeOptions": {
      "minValue": 1,
      "maxValue": 15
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
    "description": "Not required. Apple Podcasts Search API and podcast RSS feeds are publicly accessible.",
    "required": false,
    "default": "{\"useApifyProxy\":false}",
    "type": "json"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];