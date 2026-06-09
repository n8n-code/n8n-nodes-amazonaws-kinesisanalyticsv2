import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Add Application Cloud Watch Logging Option",
					"value": "Add Application Cloud Watch Logging Option",
					"action": "Add Application Cloud Watch Logging Option",
					"description": "Adds an Amazon CloudWatch log stream to monitor application configuration errors.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption"
						}
					}
				},
				{
					"name": "Add Application Input",
					"value": "Add Application Input",
					"action": "Add Application Input",
					"description": "<p> Adds a streaming source to your SQL-based Kinesis Data Analytics application. </p> <p>You can add a streaming source when you create an application, or you can use this operation to add a streaming source after you create an application. For more information, see <a>CreateApplication</a>.</p> <p>Any configuration update, including adding a streaming source using this operation, results in a new version of the application. You can use the <a>DescribeApplication</a> operation to find the current application version. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput"
						}
					}
				},
				{
					"name": "Add Application Input Processing Configuration",
					"value": "Add Application Input Processing Configuration",
					"action": "Add Application Input Processing Configuration",
					"description": "Adds an <a>InputProcessingConfiguration</a> to a SQL-based Kinesis Data Analytics application. An input processor pre-processes records on the input stream before the application's SQL code executes. Currently, the only input processor available is <a href=\"https://docs.aws.amazon.com/lambda/\">Amazon Lambda</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration"
						}
					}
				},
				{
					"name": "Add Application Output",
					"value": "Add Application Output",
					"action": "Add Application Output",
					"description": "<p>Adds an external destination to your SQL-based Kinesis Data Analytics application.</p> <p>If you want Kinesis Data Analytics to deliver data from an in-application stream within your application to an external destination (such as an Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), you add the relevant configuration to your application using this operation. You can configure one or more outputs for your application. Each output configuration maps an in-application stream and an external destination.</p> <p> You can use one of the output configurations to deliver data from your in-application error stream to an external destination so that you can analyze the errors. </p> <p> Any configuration update, including adding a streaming source using this operation, results in a new version of the application. You can use the <a>DescribeApplication</a> operation to find the current application version.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput"
						}
					}
				},
				{
					"name": "Add Application Reference Data Source",
					"value": "Add Application Reference Data Source",
					"action": "Add Application Reference Data Source",
					"description": "<p>Adds a reference data source to an existing SQL-based Kinesis Data Analytics application.</p> <p>Kinesis Data Analytics reads reference data (that is, an Amazon S3 object) and creates an in-application table within your application. In the request, you provide the source (S3 bucket name and object key name), name of the in-application table to create, and the necessary mapping information that describes how data in an Amazon S3 object maps to columns in the resulting in-application table.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource"
						}
					}
				},
				{
					"name": "Add Application Vpc Configuration",
					"value": "Add Application Vpc Configuration",
					"action": "Add Application Vpc Configuration",
					"description": "<p>Adds a Virtual Private Cloud (VPC) configuration to the application. Applications can use VPCs to store and access resources securely.</p> <p>Note the following about VPC configurations for Kinesis Data Analytics applications:</p> <ul> <li> <p>VPC configurations are not supported for SQL applications.</p> </li> <li> <p>When a VPC is added to a Kinesis Data Analytics application, the application can no longer be accessed from the Internet directly. To enable Internet access to the application, add an Internet gateway to your VPC.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration"
						}
					}
				},
				{
					"name": "Create Application",
					"value": "Create Application",
					"action": "Create Application",
					"description": "Creates a Kinesis Data Analytics application. For information about creating a Kinesis Data Analytics application, see <a href=\"https://docs.aws.amazon.com/kinesisanalytics/latest/java/getting-started.html\">Creating an Application</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication"
						}
					}
				},
				{
					"name": "Create Application Presigned URL",
					"value": "Create Application Presigned URL",
					"action": "Create Application Presigned URL",
					"description": "<p>Creates and returns a URL that you can use to connect to an application's extension.</p> <p>The IAM role or user used to call this API defines the permissions to access the extension. After the presigned URL is created, no additional permission is required to access this URL. IAM authorization policies for this API are also enforced for every HTTP request that attempts to connect to the extension. </p> <p>You control the amount of time that the URL will be valid using the <code>SessionExpirationDurationInSeconds</code> parameter. If you do not provide this parameter, the returned URL is valid for twelve hours.</p> <note> <p>The URL that you get from a call to CreateApplicationPresignedUrl must be used within 3 minutes to be valid. If you first try to use the URL after the 3-minute limit expires, the service returns an HTTP 403 Forbidden error.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl"
						}
					}
				},
				{
					"name": "Create Application Snapshot",
					"value": "Create Application Snapshot",
					"action": "Create Application Snapshot",
					"description": "Creates a snapshot of the application's state data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot"
						}
					}
				},
				{
					"name": "Delete Application",
					"value": "Delete Application",
					"action": "Delete Application",
					"description": "Deletes the specified application. Kinesis Data Analytics halts application execution and deletes the application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication"
						}
					}
				},
				{
					"name": "Delete Application Cloud Watch Logging Option",
					"value": "Delete Application Cloud Watch Logging Option",
					"action": "Delete Application Cloud Watch Logging Option",
					"description": "Deletes an Amazon CloudWatch log stream from an Kinesis Data Analytics application. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption"
						}
					}
				},
				{
					"name": "Delete Application Input Processing Configuration",
					"value": "Delete Application Input Processing Configuration",
					"action": "Delete Application Input Processing Configuration",
					"description": "Deletes an <a>InputProcessingConfiguration</a> from an input.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration"
						}
					}
				},
				{
					"name": "Delete Application Output",
					"value": "Delete Application Output",
					"action": "Delete Application Output",
					"description": "Deletes the output destination configuration from your SQL-based Kinesis Data Analytics application's configuration. Kinesis Data Analytics will no longer write data from the corresponding in-application stream to the external output destination.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput"
						}
					}
				},
				{
					"name": "Delete Application Reference Data Source",
					"value": "Delete Application Reference Data Source",
					"action": "Delete Application Reference Data Source",
					"description": "<p>Deletes a reference data source configuration from the specified SQL-based Kinesis Data Analytics application's configuration.</p> <p>If the application is running, Kinesis Data Analytics immediately removes the in-application table that you created using the <a>AddApplicationReferenceDataSource</a> operation. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource"
						}
					}
				},
				{
					"name": "Delete Application Snapshot",
					"value": "Delete Application Snapshot",
					"action": "Delete Application Snapshot",
					"description": "Deletes a snapshot of application state.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot"
						}
					}
				},
				{
					"name": "Delete Application Vpc Configuration",
					"value": "Delete Application Vpc Configuration",
					"action": "Delete Application Vpc Configuration",
					"description": "Removes a VPC configuration from a Kinesis Data Analytics application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration"
						}
					}
				},
				{
					"name": "Describe Application",
					"value": "Describe Application",
					"action": "Describe Application",
					"description": "<p>Returns information about a specific Kinesis Data Analytics application.</p> <p>If you want to retrieve a list of all applications in your account, use the <a>ListApplications</a> operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication"
						}
					}
				},
				{
					"name": "Describe Application Snapshot",
					"value": "Describe Application Snapshot",
					"action": "Describe Application Snapshot",
					"description": "Returns information about a snapshot of application state data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot"
						}
					}
				},
				{
					"name": "Describe Application Version",
					"value": "Describe Application Version",
					"action": "Describe Application Version",
					"description": "<p>Provides a detailed description of a specified version of the application. To see a list of all the versions of an application, invoke the <a>ListApplicationVersions</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion"
						}
					}
				},
				{
					"name": "Discover Input Schema",
					"value": "Discover Input Schema",
					"action": "Discover Input Schema",
					"description": "<p>Infers a schema for a SQL-based Kinesis Data Analytics application by evaluating sample records on the specified streaming source (Kinesis data stream or Kinesis Data Firehose delivery stream) or Amazon S3 object. In the response, the operation returns the inferred schema and also the sample records that the operation used to infer the schema.</p> <p> You can use the inferred schema when configuring a streaming source for your application. When you create an application using the Kinesis Data Analytics console, the console uses this operation to infer a schema and show it in the console user interface. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema"
						}
					}
				},
				{
					"name": "List Application Snapshots",
					"value": "List Application Snapshots",
					"action": "List Application Snapshots",
					"description": "Lists information about the current application snapshots.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots"
						}
					}
				},
				{
					"name": "List Application Versions",
					"value": "List Application Versions",
					"action": "List Application Versions",
					"description": "<p>Lists all the versions for the specified application, including versions that were rolled back. The response also includes a summary of the configuration associated with each version.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions"
						}
					}
				},
				{
					"name": "List Applications",
					"value": "List Applications",
					"action": "List Applications",
					"description": "<p>Returns a list of Kinesis Data Analytics applications in your account. For each application, the response includes the application name, Amazon Resource Name (ARN), and status. </p> <p>If you want detailed information about a specific application, use <a>DescribeApplication</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.ListApplications"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Retrieves the list of key-value tags assigned to the application. For more information, see <a href=\"https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html\">Using Tagging</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource"
						}
					}
				},
				{
					"name": "Rollback Application",
					"value": "Rollback Application",
					"action": "Rollback Application",
					"description": "<p>Reverts the application to the previous running version. You can roll back an application if you suspect it is stuck in a transient status. </p> <p>You can roll back an application only if it is in the <code>UPDATING</code> or <code>AUTOSCALING</code> status.</p> <p>When you rollback an application, it loads state data from the last successful snapshot. If the application has no snapshots, Kinesis Data Analytics rejects the rollback request.</p> <p>This action is not supported for Kinesis Data Analytics for SQL applications.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication"
						}
					}
				},
				{
					"name": "Start Application",
					"value": "Start Application",
					"action": "Start Application",
					"description": "Starts the specified Kinesis Data Analytics application. After creating an application, you must exclusively call this operation to start your application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.StartApplication"
						}
					}
				},
				{
					"name": "Stop Application",
					"value": "Stop Application",
					"action": "Stop Application",
					"description": "<p>Stops the application from processing data. You can stop an application only if it is in the running status, unless you set the <code>Force</code> parameter to <code>true</code>.</p> <p>You can use the <a>DescribeApplication</a> operation to find the application status. </p> <p>Kinesis Data Analytics takes a snapshot when the application is stopped, unless <code>Force</code> is set to <code>true</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.StopApplication"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds one or more key-value tags to a Kinesis Data Analytics application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href=\"https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html\">Using Tagging</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.TagResource"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes one or more tags from a Kinesis Data Analytics application. For more information, see <a href=\"https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html\">Using Tagging</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.UntagResource"
						}
					}
				},
				{
					"name": "Update Application",
					"value": "Update Application",
					"action": "Update Application",
					"description": "<p>Updates an existing Kinesis Data Analytics application. Using this operation, you can update application code, input configuration, and output configuration. </p> <p>Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update your application. </p> <note> <p>You cannot update the <code>RuntimeEnvironment</code> of an existing application. If you need to update an application's <code>RuntimeEnvironment</code>, you must delete the application and create it again.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication"
						}
					}
				},
				{
					"name": "Update Application Maintenance Configuration",
					"value": "Update Application Maintenance Configuration",
					"action": "Update Application Maintenance Configuration",
					"description": "<p>Updates the maintenance configuration of the Kinesis Data Analytics application. </p> <p>You can invoke this operation on an application that is in one of the two following states: <code>READY</code> or <code>RUNNING</code>. If you invoke it when the application is in a state other than these two states, it throws a <code>ResourceInUseException</code>. The service makes use of the updated configuration the next time it schedules maintenance for the application. If you invoke this operation after the service schedules maintenance, the service will apply the configuration update the next time it schedules maintenance for the application. This means that you might not see the maintenance configuration update applied to the maintenance process that follows a successful invocation of this operation, but to the following maintenance process instead.</p> <p>To see the current maintenance configuration of your application, invoke the <a>DescribeApplication</a> operation.</p> <p>For information about application maintenance, see <a href=\"https://docs.aws.amazon.com/kinesisanalytics/latest/java/maintenance.html\">Kinesis Data Analytics for Apache Flink Maintenance</a>.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Add Application Cloud Watch Logging Option",
					"value": "KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The Kinesis Data Analytics application name.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The version ID of the Kinesis Data Analytics application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cloud Watch Logging Option",
			"name": "CloudWatchLoggingOption",
			"type": "json",
			"default": "{}",
			"description": "Provides the Amazon CloudWatch log stream Amazon Resource Name (ARN). ",
			"routing": {
				"send": {
					"property": "CloudWatchLoggingOption",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "Conditional Token",
			"name": "ConditionalToken",
			"type": "string",
			"default": "",
			"description": "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "ConditionalToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.AddApplicationInput",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Add Application Input",
					"value": "KinesisAnalytics_20180523.AddApplicationInput"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of your existing application to which you want to add the streaming source.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The current version of your application. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>.You can use the <a>DescribeApplication</a> operation to find the current application version.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "Input",
			"type": "json",
			"default": "{\n  \"InputProcessingConfiguration\": {},\n  \"KinesisStreamsInput\": {},\n  \"KinesisFirehoseInput\": {},\n  \"InputParallelism\": {},\n  \"InputSchema\": {}\n}",
			"description": "The <a>Input</a> to add.",
			"routing": {
				"send": {
					"property": "Input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Add Application Input Processing Configuration",
					"value": "KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application to which you want to add the input processing configuration.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The version of the application to which you want to add the input processing configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input ID",
			"name": "InputId",
			"type": "string",
			"default": "",
			"description": "The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a>DescribeApplication</a> operation.",
			"routing": {
				"send": {
					"property": "InputId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input Processing Configuration",
			"name": "InputProcessingConfiguration",
			"type": "json",
			"default": "{\n  \"InputLambdaProcessor\": {\n    \"ResourceARN\": {}\n  }\n}",
			"description": "The <a>InputProcessingConfiguration</a> to add to the application.",
			"routing": {
				"send": {
					"property": "InputProcessingConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Output"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.AddApplicationOutput",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Add Application Output",
					"value": "KinesisAnalytics_20180523.AddApplicationOutput"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Output"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application to which you want to add the output configuration.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Output"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The version of the application to which you want to add the output configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Output"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output",
			"name": "Output",
			"type": "json",
			"default": "{\n  \"KinesisStreamsOutput\": {},\n  \"KinesisFirehoseOutput\": {},\n  \"LambdaOutput\": {},\n  \"DestinationSchema\": {}\n}",
			"description": "An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, a Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), and record the formation to use when writing to the destination.",
			"routing": {
				"send": {
					"property": "Output",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Output"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Output"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationReferenceDataSource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Reference Data Source"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.AddApplicationReferenceDataSource",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Add Application Reference Data Source",
					"value": "KinesisAnalytics_20180523.AddApplicationReferenceDataSource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Reference Data Source"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Reference Data Source"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The version of the application for which you are adding the reference data source. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Reference Data Source"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reference Data Source",
			"name": "ReferenceDataSource",
			"type": "json",
			"default": "{\n  \"S3ReferenceDataSource\": {},\n  \"ReferenceSchema\": {}\n}",
			"description": "The reference data source can be an object in your Amazon S3 bucket. Kinesis Data Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. ",
			"routing": {
				"send": {
					"property": "ReferenceDataSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Reference Data Source"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Reference Data Source"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.AddApplicationVpcConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Add Application Vpc Configuration",
					"value": "KinesisAnalytics_20180523.AddApplicationVpcConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Vpc Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The version of the application to which you want to add the VPC configuration. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Vpc Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Configuration",
			"name": "VpcConfiguration",
			"type": "json",
			"default": "{\n  \"SubnetIds\": [\n    null\n  ],\n  \"SecurityGroupIds\": {}\n}",
			"description": "Description of the VPC to add to the application.",
			"routing": {
				"send": {
					"property": "VpcConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "Conditional Token",
			"name": "ConditionalToken",
			"type": "string",
			"default": "",
			"description": "A value you use to implement strong concurrency for application updates. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "ConditionalToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Add Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.CreateApplication",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Create Application",
					"value": "KinesisAnalytics_20180523.CreateApplication"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of your application (for example, <code>sample-app</code>).",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Application Description",
			"name": "ApplicationDescription",
			"type": "string",
			"default": "",
			"description": "A summary description of the application.",
			"routing": {
				"send": {
					"property": "ApplicationDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Runtime Environment",
			"name": "RuntimeEnvironment",
			"type": "options",
			"default": "SQL-1_0",
			"description": "The runtime environment for the application.",
			"options": [
				{
					"name": "SQL 1 0",
					"value": "SQL-1_0"
				},
				{
					"name": "FLINK 1 6",
					"value": "FLINK-1_6"
				},
				{
					"name": "FLINK 1 8",
					"value": "FLINK-1_8"
				},
				{
					"name": "ZEPPELIN FLINK 1 0",
					"value": "ZEPPELIN-FLINK-1_0"
				},
				{
					"name": "FLINK 1 11",
					"value": "FLINK-1_11"
				},
				{
					"name": "FLINK 1 13",
					"value": "FLINK-1_13"
				},
				{
					"name": "ZEPPELIN FLINK 2 0",
					"value": "ZEPPELIN-FLINK-2_0"
				},
				{
					"name": "FLINK 1 15",
					"value": "FLINK-1_15"
				}
			],
			"routing": {
				"send": {
					"property": "RuntimeEnvironment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Execution Role",
			"name": "ServiceExecutionRole",
			"type": "string",
			"default": "",
			"description": "The IAM role used by the application to access Kinesis data streams, Kinesis Data Firehose delivery streams, Amazon S3 objects, and other external resources.",
			"routing": {
				"send": {
					"property": "ServiceExecutionRole",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Application Configuration",
			"name": "ApplicationConfiguration",
			"type": "json",
			"default": "{\n  \"SqlApplicationConfiguration\": {\n    \"Inputs\": {},\n    \"Outputs\": {},\n    \"ReferenceDataSources\": {}\n  },\n  \"FlinkApplicationConfiguration\": {},\n  \"EnvironmentProperties\": {},\n  \"ApplicationCodeConfiguration\": {},\n  \"ApplicationSnapshotConfiguration\": {},\n  \"VpcConfigurations\": {},\n  \"ZeppelinApplicationConfiguration\": {}\n}",
			"description": "Use this parameter to configure the application.",
			"routing": {
				"send": {
					"property": "ApplicationConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Cloud Watch Logging Options",
			"name": "CloudWatchLoggingOptions",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Use this parameter to configure an Amazon CloudWatch log stream to monitor application configuration errors. ",
			"routing": {
				"send": {
					"property": "CloudWatchLoggingOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href=\"https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html\">Using Tagging</a>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Application Mode",
			"name": "ApplicationMode",
			"type": "options",
			"default": "STREAMING",
			"description": "Use the <code>STREAMING</code> mode to create a Kinesis Data Analytics For Flink application. To create a Kinesis Data Analytics Studio notebook, use the <code>INTERACTIVE</code> mode.",
			"options": [
				{
					"name": "STREAMING",
					"value": "STREAMING"
				},
				{
					"name": "INTERACTIVE",
					"value": "INTERACTIVE"
				}
			],
			"routing": {
				"send": {
					"property": "ApplicationMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Presigned URL"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.CreateApplicationPresignedUrl",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Create Application Presigned URL",
					"value": "KinesisAnalytics_20180523.CreateApplicationPresignedUrl"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Presigned URL"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Presigned URL"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "URL Type",
			"name": "UrlType",
			"type": "options",
			"default": "FLINK_DASHBOARD_URL",
			"description": "The type of the extension for which to create and return a URL. Currently, the only valid extension URL type is <code>FLINK_DASHBOARD_URL</code>. ",
			"options": [
				{
					"name": "FLINK DASHBOARD URL",
					"value": "FLINK_DASHBOARD_URL"
				},
				{
					"name": "ZEPPELIN UI URL",
					"value": "ZEPPELIN_UI_URL"
				}
			],
			"routing": {
				"send": {
					"property": "UrlType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Presigned URL"
					]
				}
			}
		},
		{
			"displayName": "Session Expiration Duration In Seconds",
			"name": "SessionExpirationDurationInSeconds",
			"type": "number",
			"default": 0,
			"description": "The duration in seconds for which the returned URL will be valid.",
			"routing": {
				"send": {
					"property": "SessionExpirationDurationInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Presigned URL"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Presigned URL"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.CreateApplicationSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Create Application Snapshot",
					"value": "KinesisAnalytics_20180523.CreateApplicationSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Snapshot Name",
			"name": "SnapshotName",
			"type": "string",
			"default": "",
			"description": "An identifier for the application snapshot.",
			"routing": {
				"send": {
					"property": "SnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DeleteApplication",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Delete Application",
					"value": "KinesisAnalytics_20180523.DeleteApplication"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application to delete.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Create Timestamp",
			"name": "CreateTimestamp",
			"type": "string",
			"default": "",
			"description": "Use the <code>DescribeApplication</code> operation to get this value.",
			"routing": {
				"send": {
					"property": "CreateTimestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Delete Application Cloud Watch Logging Option",
					"value": "KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The application name.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The version ID of the application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Cloud Watch Logging Option ID",
			"name": "CloudWatchLoggingOptionId",
			"type": "string",
			"default": "",
			"description": "The <code>CloudWatchLoggingOptionId</code> of the Amazon CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a>DescribeApplication</a> operation. ",
			"routing": {
				"send": {
					"property": "CloudWatchLoggingOptionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "Conditional Token",
			"name": "ConditionalToken",
			"type": "string",
			"default": "",
			"description": "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "ConditionalToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Cloud Watch Logging Option"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Delete Application Input Processing Configuration",
					"value": "KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input ID",
			"name": "InputId",
			"type": "string",
			"default": "",
			"description": "The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a>DescribeApplication</a> operation.",
			"routing": {
				"send": {
					"property": "InputId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Input Processing Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Output"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DeleteApplicationOutput",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Delete Application Output",
					"value": "KinesisAnalytics_20180523.DeleteApplicationOutput"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Output"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The application name.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Output"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Output"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output ID",
			"name": "OutputId",
			"type": "string",
			"default": "",
			"description": "The ID of the configuration to delete. Each output configuration that is added to the application (either when the application is created or later) using the <a>AddApplicationOutput</a> operation has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a>DescribeApplication</a> operation to get the specific <code>OutputId</code>. ",
			"routing": {
				"send": {
					"property": "OutputId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Output"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Output"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Reference Data Source"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Delete Application Reference Data Source",
					"value": "KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Reference Data Source"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Reference Data Source"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The current application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Reference Data Source"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reference ID",
			"name": "ReferenceId",
			"type": "string",
			"default": "",
			"description": "The ID of the reference data source. When you add a reference data source to your application using the <a>AddApplicationReferenceDataSource</a>, Kinesis Data Analytics assigns an ID. You can use the <a>DescribeApplication</a> operation to get the reference ID. ",
			"routing": {
				"send": {
					"property": "ReferenceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Reference Data Source"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Reference Data Source"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DeleteApplicationSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Delete Application Snapshot",
					"value": "KinesisAnalytics_20180523.DeleteApplicationSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Snapshot Name",
			"name": "SnapshotName",
			"type": "string",
			"default": "",
			"description": "The identifier for the snapshot delete.",
			"routing": {
				"send": {
					"property": "SnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Snapshot Creation Timestamp",
			"name": "SnapshotCreationTimestamp",
			"type": "string",
			"default": "",
			"description": "The creation timestamp of the application snapshot to delete. You can retrieve this value using or .",
			"routing": {
				"send": {
					"property": "SnapshotCreationTimestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Delete Application Vpc Configuration",
					"value": "KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Vpc Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Vpc Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vpc Configuration ID",
			"name": "VpcConfigurationId",
			"type": "string",
			"default": "",
			"description": "The ID of the VPC configuration to delete.",
			"routing": {
				"send": {
					"property": "VpcConfigurationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "Conditional Token",
			"name": "ConditionalToken",
			"type": "string",
			"default": "",
			"description": "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "ConditionalToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application Vpc Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DescribeApplication",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Describe Application",
					"value": "KinesisAnalytics_20180523.DescribeApplication"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application"
					]
				}
			}
		},
		{
			"displayName": "Include Additional Details",
			"name": "IncludeAdditionalDetails",
			"type": "boolean",
			"default": true,
			"description": "Displays verbose information about a Kinesis Data Analytics application, including the application's job plan.",
			"routing": {
				"send": {
					"property": "IncludeAdditionalDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DescribeApplicationSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Describe Application Snapshot",
					"value": "KinesisAnalytics_20180523.DescribeApplicationSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Snapshot Name",
			"name": "SnapshotName",
			"type": "string",
			"default": "",
			"description": "The identifier of an application snapshot. You can retrieve this value using .",
			"routing": {
				"send": {
					"property": "SnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Version"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DescribeApplicationVersion",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Describe Application Version",
					"value": "KinesisAnalytics_20180523.DescribeApplicationVersion"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application for which you want to get the version description.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Version ID",
			"name": "ApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The ID of the application version for which you want to get the description.",
			"routing": {
				"send": {
					"property": "ApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.DiscoverInputSchema",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.DiscoverInputSchema",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Discover Input Schema",
					"value": "KinesisAnalytics_20180523.DiscoverInputSchema"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the streaming source.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Execution Role",
			"name": "ServiceExecutionRole",
			"type": "string",
			"default": "",
			"description": "The ARN of the role that is used to access the streaming source.",
			"routing": {
				"send": {
					"property": "ServiceExecutionRole",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"displayName": "Input Starting Position Configuration",
			"name": "InputStartingPositionConfiguration",
			"type": "json",
			"default": "{}",
			"description": "The point at which you want Kinesis Data Analytics to start reading records from the specified streaming source discovery purposes.",
			"routing": {
				"send": {
					"property": "InputStartingPositionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"displayName": "S 3 Configuration",
			"name": "S3Configuration",
			"type": "json",
			"default": "{\n  \"FileKey\": {}\n}",
			"description": "Specify this parameter to discover a schema from data in an Amazon S3 object.",
			"routing": {
				"send": {
					"property": "S3Configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"displayName": "Input Processing Configuration",
			"name": "InputProcessingConfiguration",
			"type": "json",
			"default": "{\n  \"InputLambdaProcessor\": {\n    \"ResourceARN\": {}\n  }\n}",
			"description": "The <a>InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.",
			"routing": {
				"send": {
					"property": "InputProcessingConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Discover Input Schema"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Snapshots"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.ListApplicationSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 List Application Snapshots",
					"value": "KinesisAnalytics_20180523.ListApplicationSnapshots"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Snapshots"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of an existing application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of application snapshots to list.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "Use this parameter if you receive a <code>NextToken</code> response in a previous request that indicates that there is more output available. Set it to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from. ",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.ListApplicationVersions",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 List Application Versions",
					"value": "KinesisAnalytics_20180523.ListApplicationVersions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application for which you want to list all versions.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of versions to list in this invocation of the operation.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If a previous invocation of this operation returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href=\"https://docs.aws.amazon.com/cli/latest/userguide/pagination.html\">Using the Amazon Command Line Interface's Pagination Options</a>.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.ListApplications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.ListApplications",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 List Applications",
					"value": "KinesisAnalytics_20180523.ListApplications"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "Limit",
			"type": "number",
			"default": 0,
			"description": "The maximum number of applications to list.",
			"routing": {
				"send": {
					"property": "Limit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "If a previous command returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href=\"https://docs.aws.amazon.com/cli/latest/userguide/pagination.html\">Using the Amazon Command Line Interface's Pagination Options</a>.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 List Tags For Resource",
					"value": "KinesisAnalytics_20180523.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the application for which to retrieve tags.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.RollbackApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rollback Application"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.RollbackApplication",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Rollback Application",
					"value": "KinesisAnalytics_20180523.RollbackApplication"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rollback Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rollback Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The current application version ID. You can retrieve the application version ID using <a>DescribeApplication</a>.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rollback Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Rollback Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.StartApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Application"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.StartApplication",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Start Application",
					"value": "KinesisAnalytics_20180523.StartApplication"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Application"
					]
				}
			}
		},
		{
			"displayName": "Run Configuration",
			"name": "RunConfiguration",
			"type": "json",
			"default": "{\n  \"FlinkRunConfiguration\": {\n    \"AllowNonRestoredState\": {}\n  },\n  \"SqlRunConfigurations\": {},\n  \"ApplicationRestoreConfiguration\": {}\n}",
			"description": "Identifies the run configuration (start parameters) of a Kinesis Data Analytics application.",
			"routing": {
				"send": {
					"property": "RunConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.StopApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Application"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.StopApplication",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Stop Application",
					"value": "KinesisAnalytics_20180523.StopApplication"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the running application to stop.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Application"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "Force",
			"type": "boolean",
			"default": true,
			"description": "<p>Set to <code>true</code> to force the application to stop. If you set <code>Force</code> to <code>true</code>, Kinesis Data Analytics stops the application without taking a snapshot. </p> <note> <p>Force-stopping your application may lead to data loss or duplication. To prevent data loss or duplicate processing of data during application restarts, we recommend you to take frequent snapshots of your application.</p> </note> <p>You can only force stop a Flink-based Kinesis Data Analytics application. You can't force stop a SQL-based Kinesis Data Analytics application.</p> <p>The application must be in the <code>STARTING</code>, <code>UPDATING</code>, <code>STOPPING</code>, <code>AUTOSCALING</code>, or <code>RUNNING</code> status. </p>",
			"routing": {
				"send": {
					"property": "Force",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Tag Resource",
					"value": "KinesisAnalytics_20180523.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the application to assign the tags.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The key-value tags to assign to the application.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Untag Resource",
					"value": "KinesisAnalytics_20180523.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the Kinesis Data Analytics application from which to remove the tags.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of keys of tags to remove from the specified application.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.UpdateApplication",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Update Application",
					"value": "KinesisAnalytics_20180523.UpdateApplication"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application to update.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Current Application Version ID",
			"name": "CurrentApplicationVersionId",
			"type": "number",
			"default": 0,
			"description": "The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "CurrentApplicationVersionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Application Configuration Update",
			"name": "ApplicationConfigurationUpdate",
			"type": "json",
			"default": "{\n  \"SqlApplicationConfigurationUpdate\": {\n    \"InputUpdates\": {},\n    \"OutputUpdates\": {},\n    \"ReferenceDataSourceUpdates\": {}\n  },\n  \"ApplicationCodeConfigurationUpdate\": {},\n  \"FlinkApplicationConfigurationUpdate\": {},\n  \"EnvironmentPropertyUpdates\": {},\n  \"ApplicationSnapshotConfigurationUpdate\": {},\n  \"VpcConfigurationUpdates\": {},\n  \"ZeppelinApplicationConfigurationUpdate\": {}\n}",
			"description": "Describes application configuration updates.",
			"routing": {
				"send": {
					"property": "ApplicationConfigurationUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Service Execution Role Update",
			"name": "ServiceExecutionRoleUpdate",
			"type": "string",
			"default": "",
			"description": "Describes updates to the service execution role.",
			"routing": {
				"send": {
					"property": "ServiceExecutionRoleUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Run Configuration Update",
			"name": "RunConfigurationUpdate",
			"type": "json",
			"default": "{\n  \"FlinkRunConfiguration\": {\n    \"AllowNonRestoredState\": {}\n  },\n  \"ApplicationRestoreConfiguration\": {}\n}",
			"description": "Describes updates to the application's starting parameters.",
			"routing": {
				"send": {
					"property": "RunConfigurationUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Cloud Watch Logging Option Updates",
			"name": "CloudWatchLoggingOptionUpdates",
			"type": "json",
			"default": "[\n  {\n    \"LogStreamARNUpdate\": {}\n  }\n]",
			"description": "Describes application Amazon CloudWatch logging option updates. You can only update existing CloudWatch logging options with this action. To add a new CloudWatch logging option, use <a>AddApplicationCloudWatchLoggingOption</a>.",
			"routing": {
				"send": {
					"property": "CloudWatchLoggingOptionUpdates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Conditional Token",
			"name": "ConditionalToken",
			"type": "string",
			"default": "",
			"description": "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
			"routing": {
				"send": {
					"property": "ConditionalToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application Maintenance Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Kinesis Analytics 20180523 Update Application Maintenance Configuration",
					"value": "KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application Maintenance Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Name",
			"name": "ApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the application for which you want to update the maintenance configuration.",
			"routing": {
				"send": {
					"property": "ApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application Maintenance Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application Maintenance Configuration Update",
			"name": "ApplicationMaintenanceConfigurationUpdate",
			"type": "json",
			"default": "{}",
			"description": "Describes the application maintenance configuration update.",
			"routing": {
				"send": {
					"property": "ApplicationMaintenanceConfigurationUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application Maintenance Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application Maintenance Configuration"
					]
				}
			}
		},
];
