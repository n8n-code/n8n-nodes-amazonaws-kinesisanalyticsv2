import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsKinesisanalyticsv2 implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Kinesisanalyticsv2',
		name: 'N8nDevAmazonawsKinesisanalyticsv2',
		icon: { light: 'file:./amazonaws-kinesisanalyticsv2.png', dark: 'file:./amazonaws-kinesisanalyticsv2.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Amazon Kinesis Data Analytics processes streaming data with Java, SQL, or Scala.',
		defaults: { name: 'Amazonaws Kinesisanalyticsv2' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsKinesisanalyticsv2Api',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
