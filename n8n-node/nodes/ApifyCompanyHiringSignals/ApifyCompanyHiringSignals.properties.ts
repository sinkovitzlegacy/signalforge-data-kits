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
		// Company Domains, Websites, or ATS Board URLs (companyUrls)
		...getFixedCollectionParam(context, 'companyUrls', itemIndex, 'values', 'mapValues'),
		// Include Job Listings (includeJobs)
		includeJobs: context.getNodeParameter('includeJobs', itemIndex),
		// Max Jobs per Company (maxJobsPerCompany)
		maxJobsPerCompany: context.getNodeParameter('maxJobsPerCompany', itemIndex),
		// Include Companies Without a Supported ATS Board (includeCompaniesWithoutAts)
		includeCompaniesWithoutAts: context.getNodeParameter('includeCompaniesWithoutAts', itemIndex),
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
    "displayName": "Company Domains, Websites, or ATS Board URLs",
    "name": "companyUrls",
    "description": "Companies to analyze (e.g., klaviyo.com, https://www.gorgias.com, https://jobs.ashbyhq.com/notion). The Actor checks the homepage, careers pages, and public ATS APIs.",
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
    "displayName": "Include Job Listings",
    "name": "includeJobs",
    "description": "Include a sample of individual job postings (title, department, location, dates, URL) in each company record.",
    "required": false,
    "default": true,
    "type": "boolean"
  },
  {
    "displayName": "Max Jobs per Company",
    "name": "maxJobsPerCompany",
    "description": "Maximum number of job postings included in each company record. Summary counts always use all open roles.",
    "required": false,
    "default": 25,
    "type": "number",
    "typeOptions": {
      "minValue": 0,
      "maxValue": 500
    }
  },
  {
    "displayName": "Include Companies Without a Supported ATS Board",
    "name": "includeCompaniesWithoutAts",
    "description": "When enabled, companies where no Greenhouse, Lever, Ashby, or Workable board could be resolved are also returned and charged. Disabled by default so you only pay for companies with hiring data.",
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
    "description": "Number of companies analyzed in parallel.",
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
    "description": "Not required. Public ATS APIs and most company websites are reachable without proxies.",
    "required": false,
    "default": "{\"useApifyProxy\":false}",
    "type": "json"
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];