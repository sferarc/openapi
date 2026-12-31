// @ts-nocheck

import * as z from "zod";

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const listArchivedFilesQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const listArchivedFilesQueryNextPageTokenSchema = z.string().optional();

/**
 * The query start date, in `yyyy-MM-dd'T'HH:mm:ssZ` format. This value and the `to` query parameter value cannot exceed seven days.
 * @example '2021-03-11T05:41:36Z'
 */
export const listArchivedFilesQueryFromSchema = z.iso.datetime({ offset: true }).optional();

/**
 * The query end date, in `yyyy-MM-dd'T'HH:mm:ssZ` format. This value and the `from` query parameter value cannot exceed seven days.
 * @example '2021-03-18T05:41:36Z'
 */
export const listArchivedFilesQueryToSchema = z.iso.datetime({ offset: true }).optional();

/**
 * The type of query date.
 * * `meeting_start_time`
 * * `archive_complete_time`
 *  This value defaults to `meeting_start_time`.
 * @example 'meeting_start_time'
 */
export const listArchivedFilesQueryQueryDateTypeSchema = z
	.enum(["meeting_start_time", "archive_complete_time"])
	.optional()
	.default("meeting_start_time");

/**
 * Deprecated. Please use 'group_ids' for querying.
 * @deprecated
 * @example 'pvFIYKSDTum9iCDOOtQL4w'
 */
export const listArchivedFilesQueryGroupIdSchema = z.string().optional();

/**
 * The group IDs. To get a group ID, use the [List groups](/docs/api/rest/reference/scim-api/methods/#operation/groupSCIM2List) API.
 * (The maximum number of supported groups for filtering is 7.)
 * @example 'CVCF1k8ZR3e52ChmEzlNxA,lwQiDh2kS0WaawetgMjtfw'
 */
export const listArchivedFilesQueryGroupIdsSchema = z.string().optional();

/**
 * Filter files by file type.
 * * `MP4` — Video file.
 * * `M4A` — Audio-only file.
 * * `CHAT` — A TXT file containing in-meeting chat messages.
 * * `CC` — A file containing the closed captions of the recording in VTT file format.
 * * `CHAT_MESSAGE` — A JSON file encoded in base64 format containing chat messages. The file also includes waiting room chats, deleted messages, meeting emojis, and non-verbal feedback.
 * * `TRANSCRIPT` — A JSON file that includes the audio transcript.
 * * `SUB_GROUP_MEMBER_LOG` — A JSON file containing records of members entering and leaving the subgroup.
 * * `AIC_CONVERSATION` — A JSON file that includes internal user archive AIC content.
 * * `POLL` — A JSON file that includes meeting poll data.
 * * `QA` — A JSON file that includes meeting Q&A data.
 * @example 'CHAT'
 */
export const listArchivedFilesQueryFileTypeSchema = z
	.enum([
		"MP4",
		"M4A",
		"CHAT",
		"CC",
		"CHAT_MESSAGE",
		"TRANSCRIPT",
		"SUB_GROUP_MEMBER_LOG",
		"AIC_COVERSATION",
		"POLL",
		"QA",
	])
	.optional();

export const listArchivedFilesStatus200Schema = z.object({
	/**
	 * The queried start date.
	 * @example '2021-03-12T02:12:27Z'
	 */
	from: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Information about the meeting or webinar.
	 */
	meetings: z
		.array(
			z.object({
				/**
				 * The user's account name.
				 * @example 'account_01'
				 */
				account_name: z.string(),
				/**
				 * Information about the archive files.
				 */
				archive_files: z.array(
					z.object({
						/**
						 * The URL to download the the archive file.
						 *
						 *  **OAuth apps**
						 *
						 *  If a user has authorized and installed your OAuth app that contains recording scopes, use the user's [OAuth access token](/docs/integrations/oauth/) to download the file. For example, `https://{{base-domain}}/rec/archive/download/xxx--header 'Authorization: Bearer {{OAuth-access-token}}'`
						 *
						 *  **Note:** This field does **not** return for [Zoom on-premise accounts](https://support.zoom.us/hc/en-us/articles/360034064852-Zoom-On-Premise-Deployment). Instead, this API will return the `file_path` field.
						 * @example 'https://example.com/recording/download/Qg75t7xZBtEbAkjdlgbfdngBBBB'
						 */
						download_url: z.string(),
						/**
						 * The archived file's extension.
						 * @example 'JSON'
						 */
						file_extension: z.string(),
						/**
						 * The file path to the on-premise account archive file.
						 *
						 *  **Note:** The API only returns this field for [Zoom on-premise accounts](https://support.zoom.us/hc/en-us/articles/360034064852-Zoom-On-Premise-Deployment). It does **not** return the `download_url` field.
						 * @example '/9090876528/path01/demo.mp4'
						 */
						file_path: z.string().optional(),
						/**
						 * The archived file's size, in bytes.
						 * @example 165743
						 */
						file_size: z.int(),
						/**
						 * The archive file's type.
						 * * `MP4` — Video file.
						 * * `M4A` — Audio-only file.
						 * * `CHAT` — A TXT file containing in-meeting chat messages.
						 * * `CC` — A file containing the closed captions of the recording in VTT file format.
						 * * `CHAT_MESSAGE` — A JSON file encoded in base64 format containing chat messages. The file also includes waiting room chats, deleted messages, meeting emojis, and non-verbal feedback.
						 * * `TRANSCRIPT` — A JSON file that includes the audio transcript.
						 * * `SUB_GROUP_MEMBER_LOG` — A JSON file containing records of members entering and leaving the subgroup.
						 * * `AIC_CONVERSATION` — A JSON file that includes internal user archive AIC content.
						 * * `POLL` — A JSON file that includes meeting poll data.
						 * * `QA` — A JSON file that includes meeting Q&A data.
						 * @example 'CHAT'
						 */
						file_type: z.enum([
							"MP4",
							"M4A",
							"CHAT",
							"CC",
							"CHAT_MESSAGE",
							"TRANSCRIPT",
							"SUB_GROUP_MEMBER_LOG",
							"AIC_COVERSATION",
							"POLL",
							"QA",
						]),
						/**
						 * The archive file's unique ID.
						 * @example 'a2f19f96-9294-4f51-8134-6f0eea108eb2'
						 */
						id: z.string(),
						/**
						 * Whether the archive file is an individual recording file.
						 * * `true` - An individual recording file.
						 *  * `false` - An entire meeting file.
						 * @example true
						 */
						individual: z.boolean(),
						/**
						 * The individual recording file's participant email address. This value is returned when the `individual` value is `true`. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](/docs/api/using-zoom-apis/#email-address-display-rules) for details.
						 * @example 'jchill@example.com'
						 */
						participant_email: z.email().optional(),
						/**
						 * The join time for the generated recording file. If this value is returned when the individual value is `true`, it is the recording file's participant join time. When the individual value is `false`, it returns the join time for the archiving gateway.
						 * @example '2021-03-12T02:07:27Z'
						 */
						participant_join_time: z.iso.datetime({ offset: true }),
						/**
						 * The leave time for the generated recording file. If this value is returned when the individual value is `true`, it is the recording file's participant leave time. When the individual value is `false`, it returns the leave time for the archiving gateway.
						 * @example '2021-03-12T02:12:27Z'
						 */
						participant_leave_time: z.iso.datetime({ offset: true }),
						/**
						 * The archive file's recording type.
						 * * `shared_screen_with_speaker_view`
						 * * `audio_only`
						 * * `chat_file`
						 * * `closed_caption`
						 * * `chat_message`
						 * * `audio_transcript`
						 * * `aic_conversation`
						 * * `archive_poll`
						 * * `archive_qa`
						 *
						 * For more information, read our [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) documentation.
						 * @example 'chat_message'
						 */
						recording_type: z.enum([
							"shared_screen_with_speaker_view",
							"audio_only",
							"chat_file",
							"closed_caption",
							"chat_message",
							"audio_transcript",
							"aic_conversation",
							"archive_poll",
							"archive_qa",
						]),
						/**
						 * The archived file's processing status.
						 * * `completed` - The processing of the file is complete.
						 * * `processing` - The file is processing.
						 * * `failed` - The processing of the file failed.
						 * @example 'completed'
						 */
						status: z.enum(["completed", "processing", "failed"]),
						/**
						 * The archived file's encryption fingerprint, using the SHA256 hash algorithm.
						 * @example 'abf85f0fe6a4db3cdd8c37e505e1dd18a34d9696170a14b5bc6395677472cf43'
						 */
						encryption_fingerprint: z.string(),
						/**
						 * The number of `TXT` or `JSON` file messages. This field returns only when the `file_extension` is `JSON` or `TXT`.
						 * @example 150
						 */
						number_of_messages: z.int().optional(),
						/**
						 * The region where the file is stored. This field returns only `Enable Distributed Compliance Archiving` op feature is enabled.
						 * @example 'US'
						 */
						storage_location: z
							.enum(["US", "AU", "BR", "CA", "EU", "IN", "JP", "SG", "CH"])
							.optional(),
						/**
						 * Whether to auto delete the archived file.
						 *
						 * **Prerequisites:**
						 *
						 * Enable the "Tag Archiving Files for Deletion" feature in OP. Contact [Zoom Support](https://support.zoom.us/hc/en-us/articles/201362003) to open.
						 * @example false
						 */
						auto_delete: z.boolean().optional(),
					}),
				),
				/**
				 * The meeting or webinar's archive completion time.
				 * @example '2021-03-12T02:57:27Z'
				 */
				complete_time: z.union([z.iso.datetime({ offset: true }), z.enum([""])]),
				/**
				 * The meeting or webinar's scheduled duration.
				 * @example 1
				 */
				duration: z.int(),
				/**
				 * The meeting or webinar's duration, in seconds.
				 * @example 1800
				 */
				duration_in_second: z.int(),
				/**
				 * The ID of the user set as the host of the archived meeting or webinar.
				 * @example 'Dhjdfgdkg8w'
				 */
				host_id: z.string(),
				/**
				 * The meeting or webinar ID, either `meetingId` or `webinarId`.
				 * @example 553068284
				 */
				id: z.int(),
				/**
				 * Whether the room is a [breakout room](https://support.zoom.us/hc/en-us/articles/115005769646-Participating-in-breakout-rooms).
				 * @example false
				 */
				is_breakout_room: z.boolean(),
				/**
				 * Whether the meeting or webinar is internal or external.
				 * * `internal` - An internal meeting or webinar.
				 * * `external` - An external meeting or webinar.
				 *
				 *  The `id`, `host_id`, and `topic` PII (Personal Identifiable Information) values in this response are removed when this value is `external`.
				 * @example 'internal'
				 */
				meeting_type: z.enum(["internal", "external"]),
				/**
				 * The parent meeting's universally unique ID (UUID). Each meeting or webinar instance generates a UUID. If the `is_breakout_room` value is `true`, the API returns this value.
				 * @example 'atsXxhSEQWit9t+U02HXNQ=='
				 */
				parent_meeting_id: z.string().optional(),
				/**
				 * The number of archived files returned in the API call response.
				 * @example 2
				 */
				recording_count: z.int(),
				/**
				 * The meeting or webinar's start time.
				 * @example '2021-04-26T05:23:18Z'
				 */
				start_time: z.iso.datetime({ offset: true }),
				/**
				 * The meeting or webinar's [timezone](/docs/api/references/abbreviations/#timezones).
				 * @example 'Asia/Shanghai'
				 */
				timezone: z.string(),
				/**
				 * The meeting or webinar topic.
				 * @example 'My Personal Meeting Room'
				 */
				topic: z.string(),
				/**
				 * The total size of the archive file, in bytes.
				 * @example 364463
				 */
				total_size: z.int(),
				/**
				 * The type of archived meeting or webinar.
				 *
				 *  Meeting recordings use these archive types.
				 * * `1` - Instant meeting.
				 * * `2` - Scheduled meeting.
				 * * `3` - A recurring meeting with no fixed time.
				 * * `4` - A meeting created via PMI (Personal Meeting ID).
				 * * `7` - A [Personal Audio Conference](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) (PAC).
				 * * `8` - Recurring meeting with a fixed time.
				 *
				 *  Webinar recordings use these archive types.
				 * * `5` - A webinar.
				 * * `6` - A recurring webinar without a fixed time.
				 * * `9` - A recurring webinar with a fixed time.
				 *
				 *  If the recording is **not** from a meeting or webinar:
				 *
				 * * `100` - A [breakout room](https://support.zoom.us/hc/en-us/articles/115005769646-Participating-in-breakout-rooms).
				 * @example 1
				 */
				type: z.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
					z.literal(8),
					z.literal(9),
					z.literal(100),
				]),
				/**
				 * The recorded meeting or webinar instance's universally unique identifier (UUID). Each meeting or webinar instance generates a UUID.
				 * @example 'yO3dfhh3t467UkQ=='
				 */
				uuid: z.string(),
				/**
				 * The archive's processing status.
				 * * `completed` - The archive's processing is complete.
				 * * `processing` - The archive is processing.
				 * @example 'completed'
				 */
				status: z.enum(["completed", "processing"]),
				/**
				 * Primary group IDs of participants who belong to your account. Each group ID is separated by a comma.
				 * @example 'pvFIYKSDTum9iCDOOtQL4w,_FsqLyI0RlO6LVPeUVWi8g'
				 */
				group_id: z.string().optional(),
				/**
				 * Information about the physical files.
				 */
				physical_files: z
					.array(
						z.object({
							/**
							 * The physical file's unique ID.
							 * @example 'pvKocCqVSMygaOcKus5Afw'
							 */
							file_id: z.string().optional(),
							/**
							 * The physical file's name.
							 * @example 'Screenshot 2025-02-12 at 10.42.27 AM.png'
							 */
							file_name: z.string().optional(),
							/**
							 * The physical file's size, in bytes.
							 * @example 540680
							 */
							file_size: z.int().optional(),
							/**
							 * The URL to download the the archive file.
							 *
							 *  **OAuth apps**
							 *
							 *  If a user has authorized and installed your OAuth app that contains recording scopes, use the user's [OAuth access token](/docs/integrations/oauth/) to download the file.
							 *
							 *  Example:
							 *
							 *  `https://{{base-domain}}/rec/archive/attached/download/xxx--header 'Authorization: Bearer {{OAuth-access-token}}'`
							 * @example 'https://example.com/rec/archive/attached/download/HBAXbHc15BXbnq0JoDu6tc5MWlww9MAo9JJq2d14VAWkpcT5FEA.AK5calud4EJB7bMq'
							 */
							download_url: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 *
	 *  **Note:** if you use `next_page_token` as a parameter, your other request parameters should be changeless to make sure that the large result set is what you want. For example, if your `to` parameter is for a future time, Zoom resets this value to the current time and returns this value in the response body, along with the `next_page_token` value. Use these same `to` and `next_page_token` values in requests for the remaining results set; otherwise you will get an invalid token error.
	 * @example 'At6eWnFZ1FB3arCXnRxqHLXKhbDW18yz2i2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned within a single API call.
	 * @example 20
	 */
	page_size: z.int().optional(),
	/**
	 * The queried end date.
	 * @example '2021-03-12T02:12:27Z'
	 */
	to: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The total number of returned meeting records.
	 * @example 20
	 */
	total_records: z.int().optional(),
});

export const listArchivedFilesStatus400Schema = z.unknown();

export const listArchivedFilesStatus429Schema = z.unknown();

export const listArchivedFilesResponseSchema = listArchivedFilesStatus200Schema;

export const listArchivedFilesErrorSchema = z.union([
	listArchivedFilesStatus400Schema,
	listArchivedFilesStatus429Schema,
]);

export const listArchivedFilesQuerySchema = z.object({
	page_size: listArchivedFilesQueryPageSizeSchema,
	next_page_token: listArchivedFilesQueryNextPageTokenSchema,
	from: listArchivedFilesQueryFromSchema,
	to: listArchivedFilesQueryToSchema,
	query_date_type: listArchivedFilesQueryQueryDateTypeSchema,
	group_id: listArchivedFilesQueryGroupIdSchema,
	group_ids: listArchivedFilesQueryGroupIdsSchema,
	file_type: listArchivedFilesQueryFileTypeSchema,
});

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const listArchiveFileDownloadAuditQueryPageSizeSchema = z
	.int()
	.max(300)
	.optional()
	.default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const listArchiveFileDownloadAuditQueryNextPageTokenSchema = z.string().optional();

/**
 * The query start date, in `yyyy-MM-dd'T'HH:mm:ssZ` format. This value and the `to` query parameter value cannot exceed seven days.
 * @example '2026-06-17T00:00:00Z'
 */
export const listArchiveFileDownloadAuditQueryFromSchema = z.iso
	.datetime({ offset: true })
	.optional();

/**
 * The query end date, in `yyyy-MM-dd'T'HH:mm:ssZ` format. This value and the `from` query parameter value cannot exceed seven days.
 * @example '2026-06-23T23:59:59Z'
 */
export const listArchiveFileDownloadAuditQueryToSchema = z.iso
	.datetime({ offset: true })
	.optional();

export const listArchiveFileDownloadAuditStatus200Schema = z.object({
	/**
	 * The queried start date.
	 * @example '2026-06-17T00:00:00Z'
	 */
	from: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Download audit information grouped by meeting or webinar.
	 */
	meetings: z
		.array(
			z.object({
				/**
				 * The meeting or webinar instance's universally unique identifier (UUID). Each meeting or webinar instance generates a UUID. If the UUID is unavailable, this field returns the meeting ID.
				 * @example 'yO3dfhh3t467UkQ=='
				 */
				meeting_uuid: z.string(),
				/**
				 * Download audit information grouped by archived file.
				 */
				files: z.array(
					z.object({
						/**
						 * The archived file's unique ID.
						 * @example 'a2f19f96-9294-4f51-8134-6f0eea108eb2'
						 */
						file_id: z.string(),
						/**
						 * Download audit information grouped by source IP address.
						 */
						sources: z.array(
							z.object({
								/**
								 * The IP address from which the archived file was downloaded.
								 * @example '10.0.0.1'
								 */
								source_ip: z.string(),
								/**
								 * The timestamps of downloads from this source IP address.
								 * @example ["2026-06-17T01:02:03Z","2026-06-17T03:04:05Z"]
								 */
								download_timestamps: z.array(z.iso.datetime({ offset: true })),
								/**
								 * The total number of downloads from this source IP address.
								 * @example 2
								 */
								total_download_count: z.int(),
								/**
								 * The first download time from this source IP address.
								 * @example '2026-06-17T01:02:03Z'
								 */
								first_download_time: z.iso.datetime({ offset: true }).optional(),
								/**
								 * The most recent download time from this source IP address.
								 * @example '2026-06-17T03:04:05Z'
								 */
								last_download_time: z.iso.datetime({ offset: true }).optional(),
							}),
						),
					}),
				),
			}),
		)
		.optional(),
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 *
	 * **Note:** If you use `next_page_token` as a parameter, your other request parameters should remain unchanged to ensure the result set is consistent.
	 * @example 'At6eWnFZ1FB3arCXnRxqHLXKhbDW18yz2i2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned within a single API call.
	 * @example 30
	 */
	page_size: z.int().optional(),
	/**
	 * The queried end date.
	 * @example '2026-06-23T23:59:59Z'
	 */
	to: z.iso.datetime({ offset: true }).optional(),
});

export const listArchiveFileDownloadAuditStatus400Schema = z.unknown();

export const listArchiveFileDownloadAuditStatus401Schema = z.unknown();

export const listArchiveFileDownloadAuditStatus429Schema = z.unknown();

export const listArchiveFileDownloadAuditResponseSchema =
	listArchiveFileDownloadAuditStatus200Schema;

export const listArchiveFileDownloadAuditErrorSchema = z.union([
	listArchiveFileDownloadAuditStatus400Schema,
	listArchiveFileDownloadAuditStatus401Schema,
	listArchiveFileDownloadAuditStatus429Schema,
]);

export const listArchiveFileDownloadAuditQuerySchema = z.object({
	page_size: listArchiveFileDownloadAuditQueryPageSizeSchema,
	next_page_token: listArchiveFileDownloadAuditQueryNextPageTokenSchema,
	from: listArchiveFileDownloadAuditQueryFromSchema,
	to: listArchiveFileDownloadAuditQueryToSchema,
});

/**
 * The query start date, in `yyyy-MM-dd'T'HH:mm:ssZ` format. This value and the `to` query parameter value cannot exceed seven days.
 * @example '2021-03-11T05:41:36Z'
 */
export const getArchivedFileStatisticsQueryFromSchema = z.iso.datetime({ offset: true }).optional();

/**
 * The query end date, in `yyyy-MM-dd'T'HH:mm:ssZ` format. This value and the `from` query parameter value cannot exceed seven days.
 * @example '2021-03-18T05:41:36Z'
 */
export const getArchivedFileStatisticsQueryToSchema = z.iso.datetime({ offset: true }).optional();

export const getArchivedFileStatisticsStatus200Schema = z.object({
	/**
	 * The queried start date.
	 * @example '2021-03-18T05:41:36Z'
	 */
	from: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The queried end date.
	 * @example '2021-03-18T05:41:36Z'
	 */
	to: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The total number of returned meeting records.
	 * @example 20
	 */
	total_records: z.int().optional(),
	/**
	 * Statistics about archive files, by file extension.
	 */
	statistic_by_file_extension: z
		.object({
			/**
			 * The number of mp4 files.
			 * @example 1
			 */
			mp4_file_count: z.int().optional(),
			/**
			 * The number of m4a files.
			 * @example 1
			 */
			m4a_file_count: z.int().optional(),
			/**
			 * The number of txt files.
			 * @example 1
			 */
			txt_file_count: z.int().optional(),
			/**
			 * The number of json files.
			 * @example 1
			 */
			json_file_count: z.int().optional(),
			/**
			 * The number of vtt files.
			 * @example 1
			 */
			vtt_file_count: z.int().optional(),
		})
		.optional(),
	/**
	 * Statistics about archive files, by file status.
	 */
	statistic_by_file_status: z
		.object({
			/**
			 * The number of processing files.
			 * @example 1
			 */
			processing_file_count: z.int().optional(),
			/**
			 * The number of completed files.
			 * @example 1
			 */
			completed_file_count: z.int().optional(),
			/**
			 * The number of failed files.
			 * @example 1
			 */
			failed_file_count: z.int().optional(),
		})
		.optional(),
});

export const getArchivedFileStatisticsStatus400Schema = z.unknown();

export const getArchivedFileStatisticsStatus429Schema = z.unknown();

export const getArchivedFileStatisticsResponseSchema = getArchivedFileStatisticsStatus200Schema;

export const getArchivedFileStatisticsErrorSchema = z.union([
	getArchivedFileStatisticsStatus400Schema,
	getArchivedFileStatisticsStatus429Schema,
]);

export const getArchivedFileStatisticsQuerySchema = z.object({
	from: getArchivedFileStatisticsQueryFromSchema,
	to: getArchivedFileStatisticsQueryToSchema,
});

/**
 * Archived file ID.
 * @example 'a5983951-044e-473f-9acd-5c398c0a8cce'
 */
export const updateArchivedFilePathFileIdSchema = z.string();

export const updateArchivedFileStatus204Schema = z.void();

export const updateArchivedFileStatus400Schema = z.unknown();

export const updateArchivedFileStatus404Schema = z.unknown();

export const updateArchivedFileStatus429Schema = z.unknown();

export const updateArchivedFileResponseSchema = updateArchivedFileStatus204Schema;

export const updateArchivedFileErrorSchema = z.union([
	updateArchivedFileStatus400Schema,
	updateArchivedFileStatus404Schema,
	updateArchivedFileStatus429Schema,
]);

export const updateArchivedFileBodySchema = z
	.object({
		/**
		 * Whether to auto-delete the archived file.
		 * @example true
		 */
		auto_delete: z.boolean(),
	})
	.optional();

export const updateArchivedFilePathSchema = z.object({
	fileId: updateArchivedFilePathFileIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingLocalArchivingArchiveTokenPathMeetingIdSchema = z.int();

/**
 * Information about the meeting's local archive token.
 */
export const meetingLocalArchivingArchiveTokenStatus200Schema = z.object({
	/**
	 * The number of seconds the archive token is valid for before it expires. This value always returns `120`.
	 * @example 120
	 */
	expire_in: z.literal(120).optional(),
	/**
	 * The archive token.
	 * @example '2njt50mj'
	 */
	token: z.string().optional(),
});

export const meetingLocalArchivingArchiveTokenStatus400Schema = z.unknown();

export const meetingLocalArchivingArchiveTokenStatus404Schema = z.unknown();

export const meetingLocalArchivingArchiveTokenStatus429Schema = z.unknown();

export const meetingLocalArchivingArchiveTokenResponseSchema =
	meetingLocalArchivingArchiveTokenStatus200Schema;

export const meetingLocalArchivingArchiveTokenErrorSchema = z.union([
	meetingLocalArchivingArchiveTokenStatus400Schema,
	meetingLocalArchivingArchiveTokenStatus404Schema,
	meetingLocalArchivingArchiveTokenStatus429Schema,
]);

export const meetingLocalArchivingArchiveTokenPathSchema = z.object({
	meetingId: meetingLocalArchivingArchiveTokenPathMeetingIdSchema,
});

/**
 * The meeting's universally unique identifier (UUID). Each meeting instance generates a UUID. After a meeting ends, a new UUID is generated for the next meeting instance.
 * If the meeting UUID begins with a `/` character or contains a `//` character, you **must** [double encode](/docs/api/using-zoom-apis/#meeting-id-and-uuid) the meeting UUID when using the meeting UUID for other API calls.
 * @example '4444AAAiAAAAAiAiAiiAii=='
 */
export const getArchivedFilesPathMeetingUUIDSchema = z.string();

export const getArchivedFilesStatus200Schema = z.object({
	/**
	 * The user's account name.
	 * @example 'account_01'
	 */
	account_name: z.string(),
	/**
	 * Information about the archive files.
	 */
	archive_files: z.array(
		z.object({
			/**
			 * The URL to download the the archive file.
			 *
			 *  **OAuth apps**
			 *
			 *  If a user has authorized and installed your OAuth app that contains recording scopes, use the user's [OAuth access token](/docs/integrations/oauth/) to download the file. For example:
			 *
			 *  `https://{{base-domain}}/rec/archive/download/xxx--header 'Authorization: Bearer {{OAuth-access-token}}'`
			 *
			 *  **Note:** This field does **not** return for [Zoom On-Premise accounts](https://support.zoom.us/hc/en-us/articles/360034064852-Zoom-On-Premise-Deployment). Instead, this API will return the `file_path` field.
			 * @example 'https://example.com/recording/download/Qg75t7xZBtEbAkjdlgbfdngBBBB'
			 */
			download_url: z.string(),
			/**
			 * The archived file's extension.
			 * @example 'JSON'
			 */
			file_extension: z.string(),
			/**
			 * The file path to the on-premise account archive file.
			 *
			 *  **Note:** The API only returns this field for [Zoom On-Premise accounts](https://support.zoom.us/hc/en-us/articles/360034064852-Zoom-On-Premise-Deployment). It does **not** return the `download_url` field.
			 * @example '/9090876528/path01/demo.mp4'
			 */
			file_path: z.string().optional(),
			/**
			 * The archived file's size, in bytes.
			 * @example 165743
			 */
			file_size: z.int(),
			/**
			 * The archive file's type.
			 * * `MP4` - Video file.
			 * * `M4A` - Audio-only file.
			 * * `CHAT` - A TXT file containing in-meeting chat messages.
			 * * `CC` - A file containing the closed captions of the recording, in VTT file format.
			 * * `CHAT_MESSAGE` - A JSON file encoded in base64 format containing chat messages. The file also includes waiting room chats, deleted messages, meeting emojis and non-verbal feedback.
			 * *  `TRANSCRIPT` - A JSON file include audio transcript wording.
			 * * `SUB_GROUP_MEMBER_LOG` - A JSON file containing records of members entering and leaving the subgroup.
			 * * `AIC_COVERSATION` - A json file include internal user archive aic content.
			 * @example 'CHAT'
			 */
			file_type: z.enum([
				"MP4",
				"M4A",
				"CHAT",
				"CC",
				"CHAT_MESSAGE",
				"TRANSCRIPT",
				"SUB_GROUP_MEMBER_LOG",
				"AIC_COVERSATION",
			]),
			/**
			 * The archive file's unique ID.
			 * @example 'a2f19f96-9294-4f51-8134-6f0eea108eb2'
			 */
			id: z.string(),
			/**
			 * Whether the archive file is an individual recording file.
			 * * `true` - An individual recording file.
			 *  * `false` - An entire meeting file.
			 * @example true
			 */
			individual: z.boolean(),
			/**
			 * The individual recording file's participant email address. This value is returned when the `individual` value is `true`. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](/docs/api/using-zoom-apis/#email-address-display-rules) for details.
			 * @example 'jchill@example.com'
			 */
			participant_email: z.email().optional(),
			/**
			 * The join time for the generated recording file. If this value is returned when the individual value is true, then it is the recording file's participant join time. When the individual value is false, it returns the join time for the archiving gateway.
			 * @example '2021-03-12T02:07:27Z'
			 */
			participant_join_time: z.iso.datetime({ offset: true }),
			/**
			 * The leave time for the generated recording file. If this value is returned when the individual value is true, then it is the recording file's participant leave time. When the individual value is false, it returns the leave time for the archiving gateway.
			 * @example '2021-03-12T02:12:27Z'
			 */
			participant_leave_time: z.iso.datetime({ offset: true }),
			/**
			 * The archive file's recording type.
			 * * `shared_screen_with_speaker_view`
			 * * `audio_only`
			 * * `chat_file`
			 * * `closed_caption`
			 * * `chat_message`
			 * * `audio_transcript`
			 * * `aic_conversation`
			 *
			 *  For more information, read our [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) documentation.
			 * @example 'chat_message'
			 */
			recording_type: z.enum([
				"shared_screen_with_speaker_view",
				"audio_only",
				"chat_file",
				"closed_caption",
				"chat_message",
				"audio_transcript",
				"aic_conversation",
			]),
			/**
			 * The archived file's processing status.
			 * * `completed` - The processing of the file is complete.
			 * * `processing` - The file is processing.
			 * * `failed` - The processing of the file failed.
			 * @example 'completed'
			 */
			status: z.enum(["completed", "processing", "failed"]),
			/**
			 * The archived file's encryption fingerprint, using the SHA256 hash algorithm.
			 * @example 'abf85f0fe6a4db3cdd8c37e505e1dd18a34d9696170a14b5bc6395677472cf43'
			 */
			encryption_fingerprint: z.string(),
			/**
			 * The number of `TXT` or `JSON` file messages. This field returns only when the `file_extension` is `JSON` or `TXT`
			 * @example 150
			 */
			number_of_messages: z.int().optional(),
			/**
			 * The region where the file is stored. This field returns only `Enable Distributed Compliance Archiving` op feature is enabled.
			 * @example 'US'
			 */
			storage_location: z.enum(["US", "AU", "BR", "CA", "EU", "IN", "JP", "SG", "CH"]).optional(),
			/**
			 * Whether to auto delete the archived file.
			 *
			 *  **Prerequisites:**
			 *
			 * * The "Tag Archiving Files for Deletion" feature must be enabled in OP. Contact [Zoom Support](https://support.zoom.us/hc/en-us/articles/201362003) to open.
			 *
			 * @example false
			 */
			auto_delete: z.boolean().optional(),
		}),
	),
	/**
	 * The meeting or webinar's archive completion time.
	 * @example '2021-03-12T02:57:27Z'
	 */
	complete_time: z.union([z.iso.datetime({ offset: true }), z.enum([""])]),
	/**
	 * The meeting or webinar's scheduled duration.
	 * @example 1
	 */
	duration: z.int(),
	/**
	 * The meeting or webinar's duration, in seconds.
	 * @example 1800
	 */
	duration_in_second: z.int(),
	/**
	 * The host's user ID for the archived meeting or webinar.
	 * @example 'Dhjdfgdkg8w'
	 */
	host_id: z.string(),
	/**
	 * The meeting or webinar ID, either `meetingId` or `webinarId`.
	 * @example 553068284
	 */
	id: z.int(),
	/**
	 * Whether the room is a [breakout room](https://support.zoom.us/hc/en-us/articles/115005769646-Participating-in-breakout-rooms).
	 * @example false
	 */
	is_breakout_room: z.boolean(),
	/**
	 * Whether the meeting or webinar is internal or external.
	 * * `internal` - An internal meeting or webinar.
	 * * `external` - An external meeting or webinar.
	 *
	 *  The `id`, `host_id`, and `topic` PII (Personal Identifiable Information) values in this response are removed when this value is `external`.
	 * @example 'internal'
	 */
	meeting_type: z.enum(["internal", "external"]),
	/**
	 * The parent meeting's universally unique ID (UUID). Each meeting or webinar instance generates a UUID. If the `is_breakout_room` value is `true`, the API returns this value.
	 * @example 'atsXxhSEQWit9t+U02HXNQ=='
	 */
	parent_meeting_id: z.string().optional(),
	/**
	 * The number of archived files returned in the API call response.
	 * @example 2
	 */
	recording_count: z.int(),
	/**
	 * The meeting or webinar's start time.
	 * @example '2021-04-26T05:23:18Z'
	 */
	start_time: z.iso.datetime({ offset: true }),
	/**
	 * The meeting or webinar's [timezone](/docs/api/references/abbreviations/#timezones).
	 * @example 'Asia/Shanghai'
	 */
	timezone: z.string(),
	/**
	 * The meeting or webinar topic.
	 * @example 'My Personal Meeting Room'
	 */
	topic: z.string(),
	/**
	 * The total size of the archive file, in bytes.
	 * @example 364463
	 */
	total_size: z.int(),
	/**
	 * The type of archived meeting or webinar.
	 *
	 *  If the recording is of a meeting:
	 * * `1` - Instant meeting.
	 * * `2` - Scheduled meeting.
	 * * `3` - A recurring meeting with no fixed time.
	 * * `4` - A meeting created via PMI (Personal Meeting ID).
	 * * `7` - A [Personal Audio Conference](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) (PAC).
	 * * `8` - Recurring meeting with a fixed time.
	 *
	 *  If the recording is of a webinar:
	 * * `5` - A webinar.
	 * * `6` - A recurring webinar without a fixed time.
	 * * `9` - A recurring webinar with a fixed time.
	 *
	 *  If the recording is **not** from a meeting or webinar:
	 *
	 * * `100` - A [breakout room](https://support.zoom.us/hc/en-us/articles/115005769646-Participating-in-breakout-rooms).
	 * @example 1
	 */
	type: z.union([
		z.literal(1),
		z.literal(2),
		z.literal(3),
		z.literal(4),
		z.literal(5),
		z.literal(6),
		z.literal(7),
		z.literal(8),
		z.literal(9),
		z.literal(100),
	]),
	/**
	 * The universally unique identifier (UUID) of the recorded meeting or webinar instance. Each meeting or webinar instance generates a UUID.
	 * @example 'yO3dfhh3t467UkQ=='
	 */
	uuid: z.string(),
	/**
	 * The archive's processing status.
	 * * `completed` - The archive's processing is complete.
	 * * `processing` - The archive is processing.
	 * @example 'completed'
	 */
	status: z.enum(["completed", "processing"]),
	/**
	 * Primary group IDs of participants who belong to your account. Each group ID is separated by a comma.
	 * @example 'pvFIYKSDTum9iCDOOtQL4w,_FsqLyI0RlO6LVPeUVWi8g'
	 */
	group_id: z.string().optional(),
	/**
	 * Information about the physical files.
	 */
	physical_files: z
		.array(
			z.object({
				/**
				 * The physical file's unique ID.
				 * @example 'pvKocCqVSMygaOcKus5Afw'
				 */
				file_id: z.string().optional(),
				/**
				 * The physical file's name.
				 * @example 'Screenshot 2025-02-12 at 10.42.27 AM.png'
				 */
				file_name: z.string().optional(),
				/**
				 * The physical file's size, in bytes.
				 * @example 540680
				 */
				file_size: z.int().optional(),
				/**
				 * The URL to download the the archive file.
				 *
				 *  **OAuth apps**
				 *
				 *  If a user has authorized and installed your OAuth app that contains recording scopes, use the user's [OAuth access token](/docs/integrations/oauth/) to download the file. For example:
				 *
				 *  `https://{{base-domain}}/rec/archive/attached/download/xxx--header 'Authorization: Bearer {{OAuth-access-token}}'`
				 * @example 'https://local.zoom.us/rec/archive/attached/download/HBAXbHc15BXbnq0JoDu6tc5MWlww9MAo9JJq2d14VAWkpcT5FEA.AK5calud4EJB7bMq'
				 */
				download_url: z.string().optional(),
			}),
		)
		.optional(),
});

export const getArchivedFilesStatus404Schema = z.unknown();

export const getArchivedFilesStatus429Schema = z.unknown();

export const getArchivedFilesResponseSchema = getArchivedFilesStatus200Schema;

export const getArchivedFilesErrorSchema = z.union([
	getArchivedFilesStatus404Schema,
	getArchivedFilesStatus429Schema,
]);

export const getArchivedFilesPathSchema = z.object({
	meetingUUID: getArchivedFilesPathMeetingUUIDSchema,
});

/**
 * The meeting's universally unique identifier (UUID). Each meeting instance generates a UUID. For example, after a meeting ends, a new UUID is generated for the next meeting instance.
 * If the meeting UUID begins with a `/` character or contains a `//` character, you **must** double-encode the meeting UUID when using the meeting UUID for other API calls.
 * @example '4444AAAiAAAAAiAiAiiAii=='
 */
export const deleteArchivedFilesPathMeetingUUIDSchema = z.string();

export const deleteArchivedFilesStatus204Schema = z.void();

export const deleteArchivedFilesStatus400Schema = z.unknown();

export const deleteArchivedFilesStatus404Schema = z.unknown();

export const deleteArchivedFilesStatus429Schema = z.unknown();

export const deleteArchivedFilesResponseSchema = deleteArchivedFilesStatus204Schema;

export const deleteArchivedFilesErrorSchema = z.union([
	deleteArchivedFilesStatus400Schema,
	deleteArchivedFilesStatus404Schema,
	deleteArchivedFilesStatus429Schema,
]);

export const deleteArchivedFilesPathSchema = z.object({
	meetingUUID: deleteArchivedFilesPathMeetingUUIDSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or UUID. If providing the meeting ID instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar's ID or UUID. If providing the webinar ID instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//` (example: `/ajXp112QmuoKj4854875==`), **[double encode](/docs/api/using-zoom-apis/#meeting-id-and-uuid) the UUID** before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingGetPathMeetingIdSchema = z.string();

/**
 * Include fields in the response. Currently, only accepts `download_access_token` to get this token field and value for downloading the meeting's recordings. The `download_access_token` requires **View the recording content** enabled for the role authorizing the account. Use the format `include_fields=download_access_token`.
 * @example 'download_access_token'
 */
export const recordingGetQueryIncludeFieldsSchema = z.string().optional();

/**
 * The `download_access_token` Time to Live (TTL) value. This parameter is only valid if the `include_fields` query parameter contains the value `download_access_token`.
 * @example 1
 */
export const recordingGetQueryTtlSchema = z.int().min(0).max(604800).optional();

export const recordingGetStatus200Schema = z
	.object({
		/**
		 * The user account's unique identifier.
		 * @example 'Cx3wERazSgup7ZWRHQM8-w'
		 */
		account_id: z.string().optional(),
		/**
		 * The duration of the meeting's recording.
		 * @example 20
		 */
		duration: z.int().optional(),
		/**
		 * The ID of the user set as the host of the meeting.
		 * @example '_0ctZtY0REqWalTmwvrdIw'
		 */
		host_id: z.string().optional(),
		/**
		 * The meeting ID, also known as the meeting number.
		 * @example 6840331990
		 */
		id: z.int().optional(),
		/**
		 * The number of recording files returned in the response of this API call. This includes the `recording_files` and  `participant_audio_files` files.
		 * @example 22
		 */
		recording_count: z.int().optional(),
		/**
		 * The time when the meeting started.
		 * @example '2021-03-18T05:41:36Z'
		 */
		start_time: z.iso.datetime({ offset: true }).optional(),
		/**
		 * The meeting topic.
		 * @example 'My Personal Meeting'
		 */
		topic: z.string().optional(),
		/**
		 * The recording's total file size. This includes the `recording_files` and `participant_audio_files` files.
		 * @example 22
		 */
		total_size: z.int().optional(),
		/**
		 * The recording's associated type of meeting or webinar.
		 *
		 * If the recording is of a meeting:
		 * * `1` - Instant meeting.
		 * * `2` - Scheduled meeting.
		 * * `3` - A recurring meeting with no fixed time.
		 * * `4` - A meeting created via PMI (Personal Meeting ID).
		 * * `7` - A [Personal Audio Conference](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060449) (PAC).
		 * * `8` - Recurring meeting with a fixed time.
		 *
		 * If the recording is of a webinar:
		 * * `5` - A webinar.
		 * * `6` - A recurring webinar without a fixed time.
		 * * `9` - A recurring webinar with a fixed time.
		 *
		 * If the recording is **not** from a meeting or webinar:
		 * * `96` - A recording generated by My Notes.
		 * * `99` - A recording uploaded via the [**Recordings**](https://zoom.us/recording) interface on the Zoom Web Portal.
		 * @example '1'
		 */
		type: z
			.union([
				z.literal("1"),
				z.literal("2"),
				z.literal("3"),
				z.literal("4"),
				z.literal("5"),
				z.literal("6"),
				z.literal("7"),
				z.literal("8"),
				z.literal("9"),
				z.literal("99"),
				z.literal("96"),
			])
			.optional(),
		/**
		 * The unique meeting identifier. Each instance of the meeting has its own UUID.
		 * @example 'BOKXuumlTAGXuqwr3bLyuQ=='
		 */
		uuid: z.string().optional(),
		/**
		 * The cloud recording's passcode to be used in the URL. Directly splice this recording's passcode in `play_url` or `share_url` with `?pwd=` to access and play. Example: 'https://zoom.us/rec/share/**************?pwd=yNYIS408EJygs7rE5vVsJwXIz4-VW7MH'.
		 * @example 'yNYIS408EJygs7rE5vVsJwXIz4-VW7MH'
		 */
		recording_play_passcode: z.string().optional(),
		/**
		 * Auto-delete status of a meeting's [cloud recording](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062627).
		 *
		 * Prerequisite: To get the auto-delete status, the host of the recording must have the recording setting **Delete cloud recordings after a specified number of days** enabled.
		 * @example true
		 */
		auto_delete: z.boolean().optional(),
		/**
		 * The date when the recording will be auto-deleted when `auto_delete` is true. Otherwise, no date will be returned.
		 * @example '2028-07-12'
		 */
		auto_delete_date: z.string().optional(),
		/**
		 * The Zoom node service's name.
		 * @example 'recording_1'
		 */
		service_name: z.string().optional(),
		/**
		 * Recording zone used in the Zoom Node Platform. Only RC recordings will return this data.
		 * @example 'zone-1202'
		 */
		rc_zone: z.string().optional(),
		/**
		 * The unique ID for the hybrid recorder or recording connector. Only RC and HRC recording will return this data.
		 * @example '01fe6a07d0462b39717fa009f32541ab803e6690a4169d82a66f9a8a4da84225 '
		 */
		instance_id: z.string().optional(),
		/**
		 * Only RC and HRC recording will return this data.
		 * @example '9783d74dc8c606490f0a819033ea6841ea267839166f8bcbed1b33502167c457'
		 */
		zone_instance_id: z.string().optional(),
		/**
		 * Meeting zone name. Only RC recording will return this data.
		 * @example 'Meeting zone name'
		 */
		rc_meeting_zone_name: z.string().optional(),
		/**
		 * NFS address.
		 * @example '192.163.1.2 '
		 */
		external_storage_addr: z.string().optional(),
	})
	.extend({
		/**
		 * List of recording files.
		 */
		recording_files: z
			.array(
				z.object({
					/**
					 * The time when the recording was deleted. Returned in the response only for the trash query.
					 * @example '2021-03-18T05:41:36Z'
					 */
					deleted_time: z.string().optional(),
					/**
					 * The URL to download the recording.
					 *
					 * If a user has authorized and installed your OAuth app that contains recording scopes, use the `download_access_token` or the user's [OAuth access token](/docs/integrations/oauth/) to download the file. Set the `access_token` as a Bearer token in the Authorization header. For example:
					 *
					 * `curl -H 'Authorization: Bearer <ACCESS_TOKEN>' https://{{base-domain}}/rec/archive/download/xyz`.
					 *
					 * **Note:** This field does **not** return for Zoom on-premise accounts. Instead, this API returns the `file_path` field. The URL may be a redirect. In that case, use `curl --location` to follow redirects or use another tool, like Postman.
					 * @example 'https://example.com/rec/download/Qg75t7xZBtEbAkjdlgbfdngBBBB'
					 */
					download_url: z.string().optional(),
					/**
					 * The file path to the on-premise account recording.
					 *
					 * **Note:** This API only returns this field for Zoom On-Premise accounts. It does **not** return the `download_url` field.
					 * @example '/9090876528/path01/demo.mp4'
					 */
					file_path: z.string().optional(),
					/**
					 * The recording file size.
					 * @example 7220
					 */
					file_size: z.number().optional(),
					/**
					 * The recording file type.
					 *
					 * `MP4` - Video file of the recording.
					 *  `M4A` - Audio-only file of the recording.
					 *  `TIMELINE` - Timestamp file of the recording in JSON file format. To get a timeline file, the **Add a timestamp to the recording** setting must be enabled in the [recording settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062627#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host's timezone, set on their Zoom profile.
					 *
					 *   `TRANSCRIPT` - Transcription file of the recording in VTT format.
					 *   `CHAT` - A TXT file containing in-meeting chat messages that were sent during the meeting.
					 *  `CC` - File containing closed captions of the recording in VTT file format.
					 *  `CSV` - File containing polling data in csv format.
					 *
					 *
					 *
					 *
					 * A recording file object with file type of either `CC` or `TIMELINE` **does not have** these properties.
					 *
					 * 	`id`, `status`, `file_size`, `recording_type`, and `play_url`.
					 *  `SUMMARY` - Summary file of the recording in JSON file format.
					 * @example 'MP4'
					 */
					file_type: z
						.enum([
							"MP4",
							"M4A",
							"CHAT",
							"TRANSCRIPT",
							"CSV",
							"TB",
							"CC",
							"CHAT_MESSAGE",
							"SUMMARY",
						])
						.optional(),
					/**
					 * The file extension type of the recording file.
					 * @example 'M4A'
					 */
					file_extension: z.enum(["MP4", "M4A", "TXT", "VTT", "CSV", "JSON", "JPG"]).optional(),
					/**
					 * The recording file ID. It's included in the response of the general query.
					 * @example '72576a1f-4e66-4a77-87c4-f13f9808bd76'
					 */
					id: z.string().optional(),
					/**
					 * The meeting ID.
					 * @example 'L0AGOEPVR9m5WSOOs/d+FQ=='
					 */
					meeting_id: z.string().optional(),
					/**
					 * The URL that can play a recording file.
					 * @example 'https://example.com/rec/play/Qg75t7xZBtEbAkjdlgbfdngBBBB'
					 */
					play_url: z.string().optional(),
					/**
					 * The recording end time. The response is in the general query.
					 * @example '2021-03-18T05:41:36Z'
					 */
					recording_end: z.string().optional(),
					/**
					 * The recording start time.
					 * @example '2021-03-18T05:41:36Z'
					 */
					recording_start: z.string().optional(),
					/**
					 * The recording type.
					 * @example 'shared_screen_with_speaker_view'
					 */
					recording_type: z
						.enum([
							"shared_screen_with_speaker_view(CC)",
							"shared_screen_with_speaker_view",
							"shared_screen_with_gallery_view",
							"active_speaker",
							"gallery_view",
							"shared_screen",
							"audio_only",
							"audio_transcript",
							"chat_file",
							"poll",
							"host_video",
							"closed_caption",
							"timeline",
							"thumbnail",
							"audio_interpretation",
							"summary",
							"summary_next_steps",
							"summary_smart_chapters",
							"sign_interpretation",
							"production_studio",
						])
						.optional(),
					/**
					 * The recording status.
					 * @example 'completed'
					 */
					status: z.enum(["completed"]).optional(),
				}),
			)
			.optional(),
	})
	.extend({
		/**
		 * The JWT token to download the meeting's recording. This response only returns if the `download_access_token` is included in the `include_fields` query parameter.
		 * @example 'abJhbGciOiJIUzUxMiJ9.eyJpc3MiOiJodHRwczovL2V2ZW50Lnpvb20udXMiLCJhY2NvdW50SWQiOiJNdDZzdjR1MFRBeVBrd2dzTDJseGlBIiwiYXVkIjoiaHR0cHM6Ly9vYXV0aC56b29tLnVzIiwibWlkIjoieFp3SEc0c3BRU2VuekdZWG16dnpiUT09IiwiZXhwIjoxNjI2MTM5NTA3LCJ1c2VySWQiOiJEWUhyZHBqclMzdWFPZjdkUGtrZzh3In0.a6KetiC6BlkDhf1dP4KBGUE1bb2brMeraoD45yhFx0eSSSTFdkHQnsKmlJQ-hdo9Zy-4vQw3rOxlyoHv583JyZ'
		 */
		download_access_token: z.string().optional(),
		/**
		 * The cloud recording's password.
		 * Include fields in the response. The password field requires the user role of the authorized account to enable the `View Recording Content` permission.
		 * @example '981651'
		 */
		password: z.string().optional(),
		/**
		 * The cloud recording's passcode to be used in the URL. Directly splice this recording's passcode in `play_url` or `share_url` with `?pwd=` to access and play. Example: 'https://zoom.us/rec/share/**************?pwd=yNYIS408EJygs7rE5vVsJwXIz4-VW7MH'.
		 * @example 'yNYIS408EJygs7rE5vVsJwXIz4-VW7MH'
		 */
		recording_play_passcode: z.string().optional(),
	})
	.extend({
		/**
		 * A list of recording files. The API only returns this response when the **Record a separate audio file of each participant** setting is enabled.
		 */
		participant_audio_files: z
			.array(
				z.object({
					/**
					 * The URL to download the recording. If a user has authorized and installed your OAuth app that contains recording scopes, use the user's [OAuth access token](/docs/integrations/oauth/) to download the file, and set the `access_token` as a Bearer token in the Authorization header.
					 *
					 * `curl -H 'Authorization: Bearer <ACCESS_TOKEN>' https://{{base-domain}}/rec/archive/download/xyz`
					 *
					 * **Note:** This field does **not** return for Zoom On-Premise accounts. Instead, this API will return the `file_path` field.
					 * @example 'https://example.com/rec/download/Qg75t7xZBtEbAkjdlgbfdngBBBB'
					 */
					download_url: z.string().optional(),
					/**
					 * The recording file's name.
					 * @example 'test.json'
					 */
					file_name: z.string().optional(),
					/**
					 * The file path to the on-premise account recording.
					 *
					 * **Note:** This API only returns this field for Zoom on-premise accounts. It does **not** return the `download_url` field.
					 * @example '/9090876528/path01/demo.mp4'
					 */
					file_path: z.string().optional(),
					/**
					 * The recording file's size, in bytes.
					 * @example 65536
					 */
					file_size: z.number().optional(),
					/**
					 * The recording file's format.
					 *
					 * * `MP4` - Video file.
					 * * `M4A` - Audio-only file.
					 * * `TIMELINE` - Timestamp file of the recording, in JSON file format. To get a timeline file, the **Add a timestamp to the recording** setting **must** be enabled in the [recording settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062627#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host's timezone.
					 * * `TRANSCRIPT` - A transcript of the recording, in VTT format.
					 * * `CHAT` - A text file containing chat messages sent during the meeting.
					 * * `CC` - A file containing the closed captions of the recording, in VTT file format.
					 * * `CSV` - A file containing polling data, in CSV format.
					 *
					 * A recording file object with file the `CC` or `TIMELINE` value **does not** have the `id`, `status`, `file_size`, `recording_type`, and `play_url` properties.
					 * @example 'M4A'
					 */
					file_type: z.string().optional(),
					/**
					 * The recording file's unique ID. This is included in the general query response.
					 * @example 'a2f19f96-9294-4f51-8134-6f0eea108eb2'
					 */
					id: z.string().optional(),
					/**
					 * The URL where the recording file can be opened and played.
					 * @example 'https://example.com/rec/play/Qg75t7xZBtEbAkjdlgbfdngBBBB'
					 */
					play_url: z.string().optional(),
					/**
					 * The recording file's end time. This is included in the general query response.
					 * @example '2021-06-30T22:14:57Z'
					 */
					recording_end: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The recording file's start time.
					 * @example '2021-06-30T22:14:57Z'
					 */
					recording_start: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The recording file's status.
					 * @example 'completed'
					 */
					status: z.enum(["completed"]).optional(),
				}),
			)
			.optional(),
	});

export const recordingGetStatus400Schema = z.unknown();

export const recordingGetStatus404Schema = z.unknown();

export const recordingGetStatus429Schema = z.unknown();

export const recordingGetResponseSchema = recordingGetStatus200Schema;

export const recordingGetErrorSchema = z.union([
	recordingGetStatus400Schema,
	recordingGetStatus404Schema,
	recordingGetStatus429Schema,
]);

export const recordingGetPathSchema = z.object({
	meetingId: recordingGetPathMeetingIdSchema,
});

export const recordingGetQuerySchema = z.object({
	include_fields: recordingGetQueryIncludeFieldsSchema,
	ttl: recordingGetQueryTtlSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingDeletePathMeetingIdSchema = z.string();

/**
 * The recording delete actions.
 *  `trash` - Move recording to trash.
 *  `delete` - Delete recording permanently.
 * @example 'delete'
 */
export const recordingDeleteQueryActionSchema = z
	.enum(["trash", "delete"])
	.optional()
	.default("trash");

export const recordingDeleteStatus204Schema = z.void();

export const recordingDeleteStatus400Schema = z.unknown();

export const recordingDeleteStatus404Schema = z.unknown();

export const recordingDeleteStatus429Schema = z.unknown();

export const recordingDeleteResponseSchema = recordingDeleteStatus204Schema;

export const recordingDeleteErrorSchema = z.union([
	recordingDeleteStatus400Schema,
	recordingDeleteStatus404Schema,
	recordingDeleteStatus429Schema,
]);

export const recordingDeletePathSchema = z.object({
	meetingId: recordingDeletePathMeetingIdSchema,
});

export const recordingDeleteQuerySchema = z.object({
	action: recordingDeleteQueryActionSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const analyticsDetailsPathMeetingIdSchema = z.string();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const analyticsDetailsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const analyticsDetailsQueryNextPageTokenSchema = z.string().optional();

/**
 * The start date for the monthly range to query. The maximum range can be a month. If you do not provide this value, this defaults to the current date.
 * @example '2020-06-30'
 */
export const analyticsDetailsQueryFromSchema = z.iso.date().optional();

/**
 * The end date for the monthly range to query. The maximum range can be a month.
 * @example '2020-07-30'
 */
export const analyticsDetailsQueryToSchema = z.iso.date().optional();

/**
 * The type of analytics details:
 * * `by_view` &mdash; by_view.
 * * `by_download` &mdash; by_download.
 * @example 'by_view'
 */
export const analyticsDetailsQueryTypeSchema = z.enum(["by_view", "by_download"]).optional();

export const analyticsDetailsStatus200Schema = z.object({
	/**
	 * The queried start date
	 * @example '2020-07-30'
	 */
	from: z.iso.date().optional(),
	/**
	 * The queried end date.
	 * @example '2020-07-30'
	 */
	to: z.iso.date().optional(),
	/**
	 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
	 * @example 'R4aF9Oj0fVM2hhezJTEmSKaBSkfesDwGy42'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned within a single API call.
	 * @example 30
	 */
	page_size: z.int().max(300).optional(),
	/**
	 * The total number of all the records available across pages.
	 * @example 5
	 */
	total_records: z.int().optional(),
	/**
	 * Analytics Detail.
	 */
	analytics_details: z
		.array(
			z.object({
				/**
				 * Explicit time to watch or download the recording.
				 * @example '2021-07-04T22:14:57Z'
				 */
				date_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The user's name who watched or downloaded.
				 * @example '2'
				 */
				name: z.string().optional(),
				/**
				 * The user's email who downloaded this Meeting Recording.
				 * @example '2'
				 */
				email: z.string().optional(),
				/**
				 * When the query type is `by_view`, this field indicates the viewing time, unit: seconds
				 * @example 60
				 */
				duration: z.int().optional(),
			}),
		)
		.optional(),
});

export const analyticsDetailsStatus400Schema = z.unknown();

export const analyticsDetailsStatus404Schema = z.unknown();

export const analyticsDetailsStatus429Schema = z.unknown();

export const analyticsDetailsResponseSchema = analyticsDetailsStatus200Schema;

export const analyticsDetailsErrorSchema = z.union([
	analyticsDetailsStatus400Schema,
	analyticsDetailsStatus404Schema,
	analyticsDetailsStatus429Schema,
]);

export const analyticsDetailsPathSchema = z.object({
	meetingId: analyticsDetailsPathMeetingIdSchema,
});

export const analyticsDetailsQuerySchema = z.object({
	page_size: analyticsDetailsQueryPageSizeSchema,
	next_page_token: analyticsDetailsQueryNextPageTokenSchema,
	from: analyticsDetailsQueryFromSchema,
	to: analyticsDetailsQueryToSchema,
	type: analyticsDetailsQueryTypeSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const analyticsSummaryPathMeetingIdSchema = z.string();

/**
 * The start date for the monthly range to query. The maximum range can be a month. If you do not provide this value, this defaults to the current date.
 * @example '2020-06-30'
 */
export const analyticsSummaryQueryFromSchema = z.iso.date().optional();

/**
 * The end date for the monthly range to query. The maximum range can be a month.
 * @example '2020-07-30'
 */
export const analyticsSummaryQueryToSchema = z.iso.date().optional();

export const analyticsSummaryStatus200Schema = z.object({
	/**
	 * The queried start date
	 * @example '2020-07-30'
	 */
	from: z.iso.date().optional(),
	/**
	 * The queried end date.
	 * @example '2020-07-30'
	 */
	to: z.iso.date().optional(),
	/**
	 * Analytics Summary.
	 */
	analytics_summary: z
		.array(
			z.object({
				/**
				 * Date of viewing or downloading the recording.
				 * @example '2022-07-06'
				 */
				date: z.string().optional(),
				/**
				 * The number of people who have watched this Meeting Recording.
				 * @example 2
				 */
				views_total_count: z.int().optional(),
				/**
				 * The number of people who downloaded this Meeting Recording.
				 * @example 2
				 */
				downloads_total_count: z.int().optional(),
			}),
		)
		.optional(),
});

export const analyticsSummaryStatus400Schema = z.unknown();

export const analyticsSummaryStatus404Schema = z.unknown();

export const analyticsSummaryStatus429Schema = z.unknown();

export const analyticsSummaryResponseSchema = analyticsSummaryStatus200Schema;

export const analyticsSummaryErrorSchema = z.union([
	analyticsSummaryStatus400Schema,
	analyticsSummaryStatus404Schema,
	analyticsSummaryStatus429Schema,
]);

export const analyticsSummaryPathSchema = z.object({
	meetingId: analyticsSummaryPathMeetingIdSchema,
});

export const analyticsSummaryQuerySchema = z.object({
	from: analyticsSummaryQueryFromSchema,
	to: analyticsSummaryQueryToSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRecordingRegistrantsPathMeetingIdSchema = z.int();

/**
 * Query by the registrant's status.
 * * `pending` - The registration is pending.
 * * `approved` - The registrant is approved.
 * * `denied` - The registration is denied.
 * @example 'pending'
 */
export const meetingRecordingRegistrantsQueryStatusSchema = z
	.enum(["pending", "approved", "denied"])
	.optional()
	.default("approved");

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const meetingRecordingRegistrantsQueryPageSizeSchema = z
	.int()
	.max(300)
	.optional()
	.default(30);

/**
 * **Deprecated.** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
 * @example 1
 */
export const meetingRecordingRegistrantsQueryPageNumberSchema = z.int().optional().default(1);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const meetingRecordingRegistrantsQueryNextPageTokenSchema = z.string().optional();

/**
 * Meeting cloud recording registration
 * Information about the meeting cloud recording registrant.
 */
export const meetingRecordingRegistrantsStatus200Schema = z
	.object({
		/**
		 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
		 * @example 'w7587w4eiyfsudgf'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * **Deprecated.** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
		 * @deprecated
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 20
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * Information about the cloud recording registrants.
		 */
		registrants: z
			.array(
				z
					.object({
						/**
						 * The registrant's ID.
						 * @example '3Z7sEm0TQQieLav3c3OD_g'
						 */
						id: z.string().optional(),
					})
					.extend({
						/**
						 * The registrant's address.
						 * @example '1800 Amphibious Blvd.'
						 */
						address: z.string().optional(),
						/**
						 * The registrant's city.
						 * @example 'Mountain View'
						 */
						city: z.string().optional(),
						/**
						 * The registrant's questions and comments.
						 * @example 'Looking forward to the discussion.'
						 */
						comments: z.string().optional(),
						/**
						 * The registrant's two-letter [country code](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#countries).
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Information about custom questions.
						 */
						custom_questions: z
							.array(
								z.object({
									/**
									 * The custom question's title.
									 * @example 'What do you hope to learn from this?'
									 */
									title: z.string().optional(),
									/**
									 * The custom question's response value. This has a limit of 128 characters.
									 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
									 */
									value: z.string().max(128).optional(),
								}),
							)
							.optional(),
						/**
						 * The registrant's email address. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
						 * @example 'jchill@example.com'
						 */
						email: z.email().max(128),
						/**
						 * The registrant's first name.
						 * @example 'Jill'
						 */
						first_name: z.string().max(64),
						/**
						 * The registrant's industry.
						 * @example 'Food'
						 */
						industry: z.string().optional(),
						/**
						 * The registrant's job title.
						 * @example 'Chef'
						 */
						job_title: z.string().optional(),
						/**
						 * The registrant's last name.
						 * @example 'Chill'
						 */
						last_name: z.string().max(64).optional(),
						/**
						 * The registrant's number of employees.
						 * * `1-20`
						 * * `21-50`
						 * * `51-100`
						 * * `101-250`
						 * * `251-500`
						 * * `501-1,000`
						 * * `1,001-5,000`
						 * * `5,001-10,000`
						 * * `More than 10,000`
						 * @example '1-20'
						 */
						no_of_employees: z
							.enum([
								"",
								"1-20",
								"21-50",
								"51-100",
								"101-250",
								"251-500",
								"501-1,000",
								"1,001-5,000",
								"5,001-10,000",
								"More than 10,000",
							])
							.optional(),
						/**
						 * The registrant's organization.
						 * @example 'Cooking Org'
						 */
						org: z.string().optional(),
						/**
						 * The registrant's phone number.
						 * @example '5550100'
						 */
						phone: z.string().optional(),
						/**
						 * The registrant's purchasing time frame.
						 * * `Within a month`
						 * * `1-3 months`
						 * * `4-6 months`
						 * * `More than 6 months`
						 * * `No timeframe`
						 * @example '1-3 months'
						 */
						purchasing_time_frame: z
							.enum([
								"",
								"Within a month",
								"1-3 months",
								"4-6 months",
								"More than 6 months",
								"No timeframe",
							])
							.optional(),
						/**
						 * The registrant's role in the purchase process.
						 * * `Decision Maker`
						 * * `Evaluator/Recommender`
						 * * `Influencer`
						 * * `Not involved`
						 * @example 'Influencer'
						 */
						role_in_purchase_process: z
							.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
							.optional(),
						/**
						 * The registrant's state or province.
						 * @example 'CA'
						 */
						state: z.string().optional(),
						/**
						 * The registrant's status.
						 * * `approved` - Registrant is approved.
						 * * `denied` - Registrant is denied.
						 * * `pending` - Registrant is waiting for approval.
						 * @example 'approved'
						 */
						status: z.enum(["approved", "denied", "pending"]).optional(),
						/**
						 * The registrant's ZIP or postal code.
						 * @example '94045'
						 */
						zip: z.string().optional(),
					}),
			)
			.optional(),
	});

export const meetingRecordingRegistrantsStatus404Schema = z.unknown();

export const meetingRecordingRegistrantsStatus429Schema = z.unknown();

export const meetingRecordingRegistrantsResponseSchema = meetingRecordingRegistrantsStatus200Schema;

export const meetingRecordingRegistrantsErrorSchema = z.union([
	meetingRecordingRegistrantsStatus404Schema,
	meetingRecordingRegistrantsStatus429Schema,
]);

export const meetingRecordingRegistrantsPathSchema = z.object({
	meetingId: meetingRecordingRegistrantsPathMeetingIdSchema,
});

export const meetingRecordingRegistrantsQuerySchema = z.object({
	status: meetingRecordingRegistrantsQueryStatusSchema,
	page_size: meetingRecordingRegistrantsQueryPageSizeSchema,
	page_number: meetingRecordingRegistrantsQueryPageNumberSchema,
	next_page_token: meetingRecordingRegistrantsQueryNextPageTokenSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRecordingRegistrantCreatePathMeetingIdSchema = z.int();

export const meetingRecordingRegistrantCreateStatus201Schema = z.object({
	/**
	 * [Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in &quot;**long**&quot; format(represented as int64 data type in JSON), also known as the meeting number.
	 * @example 6840331980
	 */
	id: z.int().optional(),
	/**
	 * Registrant ID
	 * @example '3Z7sEm0TQQieLav3c3OD_g'
	 */
	registrant_id: z.string().optional(),
	/**
	 * Share URL for the on-demand recording. This includes the &ldquo;tk&rdquo; token for the registrant. This is similar to the token that Zoom returns in the URL response to join a registered meeting, for example: `url?tk=xxxx`. Except while the meeting registration token can be used to join the meeting, this token can only be used to watch the recording.
	 * @example 'https://example.com/rec/share/Qg75t7xZBtEbAkjdlgbfdngBBBB'
	 */
	share_url: z.string().optional(),
	/**
	 * Meeting Topic
	 * @example 'My Personal Meeting Room'
	 */
	topic: z.string().optional(),
});

export const meetingRecordingRegistrantCreateStatus404Schema = z.unknown();

export const meetingRecordingRegistrantCreateStatus429Schema = z.unknown();

export const meetingRecordingRegistrantCreateResponseSchema =
	meetingRecordingRegistrantCreateStatus201Schema;

export const meetingRecordingRegistrantCreateErrorSchema = z.union([
	meetingRecordingRegistrantCreateStatus404Schema,
	meetingRecordingRegistrantCreateStatus429Schema,
]);

/**
 * Registrant.
 */
export const meetingRecordingRegistrantCreateBodySchema = z
	.object({
		/**
		 * The registrant's address.
		 * @example '1800 Amphibious Blvd.'
		 */
		address: z.string().optional(),
		/**
		 * The registrant's city.
		 * @example 'Mountain View'
		 */
		city: z.string().optional(),
		/**
		 * The registrant's questions and comments.
		 * @example 'Looking forward to the discussion.'
		 */
		comments: z.string().optional(),
		/**
		 * The registrant's two-letter [country code](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#countries).
		 * @example 'US'
		 */
		country: z.string().optional(),
		/**
		 * Information about custom questions.
		 */
		custom_questions: z
			.array(
				z.object({
					/**
					 * The title of the custom question.
					 * @example 'What do you hope to learn from this?'
					 */
					title: z.string().optional(),
					/**
					 * The custom question's response value. This has a limit of 128 characters.
					 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
					 */
					value: z.string().max(128).optional(),
				}),
			)
			.optional(),
		/**
		 * The registrant's email address. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
		 * @example 'jchill@example.com'
		 */
		email: z.email().max(128),
		/**
		 * The registrant's first name.
		 * @example 'Jill'
		 */
		first_name: z.string().max(64),
		/**
		 * The registrant's industry.
		 * @example 'Food'
		 */
		industry: z.string().optional(),
		/**
		 * The registrant's job title.
		 * @example 'Chef'
		 */
		job_title: z.string().optional(),
		/**
		 * The registrant's last name.
		 * @example 'Chill'
		 */
		last_name: z.string().max(64).optional(),
		/**
		 * The registrant's number of employees.
		 * * `1-20`
		 * * `21-50`
		 * * `51-100`
		 * * `101-250`
		 * * `251-500`
		 * * `501-1,000`
		 * * `1,001-5,000`
		 * * `5,001-10,000`
		 * * `More than 10,000`
		 * @example '1-20'
		 */
		no_of_employees: z
			.enum([
				"",
				"1-20",
				"21-50",
				"51-100",
				"101-250",
				"251-500",
				"501-1,000",
				"1,001-5,000",
				"5,001-10,000",
				"More than 10,000",
			])
			.optional(),
		/**
		 * The registrant's organization.
		 * @example 'Cooking Org'
		 */
		org: z.string().optional(),
		/**
		 * The registrant's phone number.
		 * @example '5550100'
		 */
		phone: z.string().optional(),
		/**
		 * The registrant's purchasing time frame.
		 * * `Within a month`
		 * * `1-3 months`
		 * * `4-6 months`
		 * * `More than 6 months`
		 * * `No timeframe`
		 * @example '1-3 months'
		 */
		purchasing_time_frame: z
			.enum([
				"",
				"Within a month",
				"1-3 months",
				"4-6 months",
				"More than 6 months",
				"No timeframe",
			])
			.optional(),
		/**
		 * The registrant's role in the purchase process.
		 * * `Decision Maker`
		 * * `Evaluator/Recommender`
		 * * `Influencer`
		 * * `Not involved`
		 * @example 'Influencer'
		 */
		role_in_purchase_process: z
			.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
			.optional(),
		/**
		 * The registrant's state or province.
		 * @example 'CA'
		 */
		state: z.string().optional(),
		/**
		 * The registrant's status.
		 * * `approved` - Registrant is approved.
		 * * `denied` - Registrant is denied.
		 * * `pending` - Registrant is waiting for approval.
		 * @example 'approved'
		 */
		status: z.enum(["approved", "denied", "pending"]).optional(),
		/**
		 * The registrant's ZIP or postal code.
		 * @example '94045'
		 */
		zip: z.string().optional(),
	})
	.optional();

export const meetingRecordingRegistrantCreatePathSchema = z.object({
	meetingId: meetingRecordingRegistrantCreatePathMeetingIdSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingRegistrantsQuestionsGetPathMeetingIdSchema = z.string();

/**
 * Recording registrant questions
 * Recording tegistrant questions
 */
export const recordingRegistrantsQuestionsGetStatus200Schema = z.object({
	/**
	 * Array of registrant custom questions.
	 */
	custom_questions: z
		.array(
			z.object({
				/**
				 * Answer choices for the question. Cannot be used with short answer type.
				 */
				answers: z.array(z.string()).optional(),
				/**
				 * Whether registrants are required to answer custom questions or not.
				 * @example true
				 */
				required: z.boolean().optional(),
				/**
				 * The question's title.
				 * @example 'What\'s your name?'
				 */
				title: z.string().optional(),
				/**
				 * The type of registration question and answers.
				 * @example 'short'
				 */
				type: z.union([z.literal("short"), z.literal("single"), z.literal("multiple")]).optional(),
			}),
		)
		.optional(),
	/**
	 * Array of registrant questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * Field name.
				 * @example 'last_name'
				 */
				field_name: z
					.union([
						z.literal("last_name"),
						z.literal("address"),
						z.literal("city"),
						z.literal("country"),
						z.literal("zip"),
						z.literal("state"),
						z.literal("phone"),
						z.literal("industry"),
						z.literal("org"),
						z.literal("job_title"),
						z.literal("purchasing_time_frame"),
						z.literal("role_in_purchase_process"),
						z.literal("no_of_employees"),
						z.literal("comments"),
					])
					.optional(),
				/**
				 * Whether the field is required to be answered by the registrant or not.
				 * @example true
				 */
				required: z.boolean().optional(),
			}),
		)
		.optional(),
});

export const recordingRegistrantsQuestionsGetStatus404Schema = z.unknown();

export const recordingRegistrantsQuestionsGetStatus429Schema = z.unknown();

export const recordingRegistrantsQuestionsGetResponseSchema =
	recordingRegistrantsQuestionsGetStatus200Schema;

export const recordingRegistrantsQuestionsGetErrorSchema = z.union([
	recordingRegistrantsQuestionsGetStatus404Schema,
	recordingRegistrantsQuestionsGetStatus429Schema,
]);

export const recordingRegistrantsQuestionsGetPathSchema = z.object({
	meetingId: recordingRegistrantsQuestionsGetPathMeetingIdSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID,the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * Learn more about [enabling cloud recordings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063923) and [managing cloud recording settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065362).
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingRegistrantQuestionUpdatePathMeetingIdSchema = z.string();

export const recordingRegistrantQuestionUpdateStatus204Schema = z.void();

export const recordingRegistrantQuestionUpdateStatus404Schema = z.unknown();

export const recordingRegistrantQuestionUpdateStatus429Schema = z.unknown();

export const recordingRegistrantQuestionUpdateResponseSchema =
	recordingRegistrantQuestionUpdateStatus204Schema;

export const recordingRegistrantQuestionUpdateErrorSchema = z.union([
	recordingRegistrantQuestionUpdateStatus404Schema,
	recordingRegistrantQuestionUpdateStatus429Schema,
]);

/**
 * Recording registrant questions
 * Recording registrant questions.
 */
export const recordingRegistrantQuestionUpdateBodySchema = z
	.object({
		/**
		 * Array of registrant custom questions.
		 */
		custom_questions: z
			.array(
				z.object({
					/**
					 * Answer choices for the question. Cannot be used with short answer type.
					 */
					answers: z.array(z.string()).optional(),
					/**
					 * Whether registrants are required to answer custom questions or not.
					 * @example true
					 */
					required: z.boolean().optional(),
					/**
					 * The question's title.
					 * @example 'What\'s your name?'
					 */
					title: z.string().optional(),
					/**
					 * The type of registration question and answers.
					 * @example 'short'
					 */
					type: z
						.union([z.literal("short"), z.literal("single"), z.literal("multiple")])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * Array of registrant questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * Field name.
					 * @example 'last_name'
					 */
					field_name: z
						.union([
							z.literal("last_name"),
							z.literal("address"),
							z.literal("city"),
							z.literal("country"),
							z.literal("zip"),
							z.literal("state"),
							z.literal("phone"),
							z.literal("industry"),
							z.literal("org"),
							z.literal("job_title"),
							z.literal("purchasing_time_frame"),
							z.literal("role_in_purchase_process"),
							z.literal("no_of_employees"),
							z.literal("comments"),
						])
						.optional(),
					/**
					 * Whether the field is required to be answered by the registrant or not.
					 * @example true
					 */
					required: z.boolean().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const recordingRegistrantQuestionUpdatePathSchema = z.object({
	meetingId: recordingRegistrantQuestionUpdatePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRecordingRegistrantStatusPathMeetingIdSchema = z.int();

export const meetingRecordingRegistrantStatusStatus204Schema = z.void();

export const meetingRecordingRegistrantStatusStatus404Schema = z.unknown();

export const meetingRecordingRegistrantStatusStatus429Schema = z.unknown();

export const meetingRecordingRegistrantStatusResponseSchema =
	meetingRecordingRegistrantStatusStatus204Schema;

export const meetingRecordingRegistrantStatusErrorSchema = z.union([
	meetingRecordingRegistrantStatusStatus404Schema,
	meetingRecordingRegistrantStatusStatus429Schema,
]);

/**
 * Registrant status.
 */
export const meetingRecordingRegistrantStatusBodySchema = z
	.object({
		/**
		 * @example 'approve'
		 */
		action: z.union([z.literal("approve"), z.literal("deny")]),
		/**
		 * List of registrants.
		 */
		registrants: z
			.array(
				z.object({
					/**
					 * @example '3Z7sEm0TQQieLav3c3OD_g'
					 */
					id: z.string().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const meetingRecordingRegistrantStatusPathSchema = z.object({
	meetingId: meetingRecordingRegistrantStatusPathMeetingIdSchema,
});

/**
 * The meeting ID lets you get cloud recording of a meeting or webinar.
 * * Meeting - Provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response is for the latest meeting instance.
 * * Webinar - Provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response is for the latest webinar instance.
 * If a UUID starts with `/` or contains `//` (example: `/ajXp112QmuoKj4854875==`), you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingSettingUpdatePathMeetingIdSchema = z.string();

/**
 * Recording settings
 */
export const recordingSettingUpdateStatus200Schema = z.object({
	/**
	 * The registration approval type.
	 *
	 * `0` - Automatically approve the registration when a user registers.
	 *
	 * `1` - Manually approve or deny the registration of a user.
	 *
	 * `2` - No registration required to view the recording.
	 * @example 0
	 */
	approval_type: z.union([z.literal(0), z.literal(1), z.literal(2)]).optional(),
	/**
	 * The domains for authentication.
	 * @example 'example.com'
	 */
	authentication_domains: z.string().optional(),
	/**
	 * The options for authentication.
	 * @example 'auth_option'
	 */
	authentication_option: z.string().optional(),
	/**
	 * The name for authentication.
	 * @example 'auth display name'
	 */
	authentication_name: z.string().optional(),
	/**
	 * This field determines whether registration is required to view the recording.
	 * @example false
	 */
	on_demand: z.boolean().optional(),
	/**
	 * This field enables passcode protection for the recording by setting a passcode. The passcode must have a minimum of **eight** characters with a mix of numbers, letters and special characters.
	 *
	 *
	 * **Note:** If the account owner or the admin has set minimum passcode strength requirements for recordings through Account Settings, the passcode value provided here must meet those requirements.
	 *
	 *  If the requirements are enabled, you can view those requirements by calling either the [**Get user settings**](/api-reference/zoom-api/methods#operation/userSettings) API or the [**Get account settings**](/api-reference/zoom-api/ma#operation/accountSettings) API.
	 * @example '975238724'
	 */
	password: z.string().min(8).max(10).optional(),
	/**
	 * Only allow authenticated users to view.
	 * @example true
	 */
	recording_authentication: z.boolean().optional(),
	/**
	 * Enable sending an email to the host when someone registers to view the recording. This applies for On-demand recordings only.
	 * @example false
	 */
	send_email_to_host: z.boolean().optional(),
	/**
	 * Determine how the meeting recording is shared.
	 * @example 'publicly'
	 */
	share_recording: z
		.union([z.literal("publicly"), z.literal("internally"), z.literal("none")])
		.optional(),
	/**
	 * Show social share buttons on the registration page. This applies for On-demand recordings only.
	 * @example true
	 */
	show_social_share_buttons: z.boolean().optional(),
	/**
	 * The recording's name.
	 * @example 'My Personal Meeting Room'
	 */
	topic: z.string().optional(),
	/**
	 * Determine whether a viewer can download the recording file or not.
	 * @example true
	 */
	viewer_download: z.boolean().optional(),
	/**
	 * Auto-delete status of a meeting's [cloud recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording).
	 *
	 * Prerequisite: To get the auto-delete status, the host of the recording must have the recording setting "Delete cloud recordings after a specified number of days" enabled.
	 * @example true
	 */
	auto_delete: z.boolean().optional(),
	/**
	 * The date when the recording will be auto-deleted when `auto_delete` is `true`. Otherwise, no date is returned.
	 * @example '2028-07-12'
	 */
	auto_delete_date: z.string().optional(),
});

export const recordingSettingUpdateStatus404Schema = z.unknown();

export const recordingSettingUpdateStatus429Schema = z.unknown();

export const recordingSettingUpdateResponseSchema = recordingSettingUpdateStatus200Schema;

export const recordingSettingUpdateErrorSchema = z.union([
	recordingSettingUpdateStatus404Schema,
	recordingSettingUpdateStatus429Schema,
]);

export const recordingSettingUpdatePathSchema = z.object({
	meetingId: recordingSettingUpdatePathMeetingIdSchema,
});

/**
 * To get cloud recordings of a meeting, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response is for the latest meeting instance.
 * To get cloud recordings of a webinar, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response is for the latest webinar instance.
 * If a UUID starts with `/` or contains `//` (example: &quot;/ajXp112QmuoKj4854875==&quot;), you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingSettingsUpdatePathMeetingIdSchema = z.string();

export const recordingSettingsUpdateStatus204Schema = z.void();

export const recordingSettingsUpdateStatus404Schema = z.unknown();

export const recordingSettingsUpdateStatus429Schema = z.unknown();

export const recordingSettingsUpdateResponseSchema = recordingSettingsUpdateStatus204Schema;

export const recordingSettingsUpdateErrorSchema = z.union([
	recordingSettingsUpdateStatus404Schema,
	recordingSettingsUpdateStatus429Schema,
]);

/**
 * Recording settings
 */
export const recordingSettingsUpdateBodySchema = z
	.object({
		/**
		 * The approval type for the registration.
		 *
		 * `0`- Automatically approve the registration when a user registers.
		 *
		 * `1` - Manually approve or deny the registration of a user.
		 *
		 * `2` - No registration required to view the recording.
		 * @example 0
		 */
		approval_type: z.union([z.literal(0), z.literal(1), z.literal(2)]).optional(),
		/**
		 * The authentication domains.
		 * @example 'test.com'
		 */
		authentication_domains: z.string().optional(),
		/**
		 * The authentication options.
		 * @example 'auth_option'
		 */
		authentication_option: z.string().optional(),
		/**
		 * Determine whether the registration is required to view the recording.
		 * @example false
		 */
		on_demand: z.boolean().optional(),
		/**
		 * Enable passcode protection for the recording by setting a passcode.
		 *
		 * The passcode must have a minimum of **eight** characters with a mix of numbers, letters and special characters.
		 *
		 *
		 * **Note:** If the account owner or the admin has set minimum passcode strength requirements for recordings through Account Settings, the passcode value provided here must meet those requirements.
		 *
		 *  If the requirements are enabled, you can view those requirements by calling either the [**Get user settings**](/api-reference/zoom-api/methods#operation/userSettings) API or the [**Get account settings**](/api-reference/zoom-api/ma#operation/accountSettings) API.
		 * @example '975238724'
		 */
		password: z.string().min(8).max(10).optional(),
		/**
		 * Indicate that only authenticated users can view.
		 * @example true
		 */
		recording_authentication: z.boolean().optional(),
		/**
		 * Send an email to host when someone registers to view the recording. This setting applies for On-demand recordings only.
		 * @example false
		 */
		send_email_to_host: z.boolean().optional(),
		/**
		 * Determine how the meeting recording is shared.
		 * @example 'publicly'
		 */
		share_recording: z
			.union([z.literal("publicly"), z.literal("internally"), z.literal("none")])
			.optional(),
		/**
		 * Show social share buttons on registration page. This setting applies for On-demand recordings only.
		 * @example true
		 */
		show_social_share_buttons: z.boolean().optional(),
		/**
		 * The name of the recording.
		 * @example 'My Personal Meeting Room'
		 */
		topic: z.string().optional(),
		/**
		 * Determine whether a viewer can download the recording file or not.
		 * @example true
		 */
		viewer_download: z.boolean().optional(),
		/**
		 * Update the auto-delete status of a meeting's [cloud recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording).
		 *
		 * Prerequisite: To update the auto-delete status, the host of the recording must have the recording setting "Delete cloud recordings after a specified number of days" enabled.
		 * @example false
		 */
		auto_delete: z.boolean().optional(),
	})
	.optional();

export const recordingSettingsUpdatePathSchema = z.object({
	meetingId: recordingSettingsUpdatePathMeetingIdSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingDeleteOnePathMeetingIdSchema = z.string();

/**
 * The recording ID.
 * @example 'a2f19f96-9294-4f51-8134-6f0eea108eb2'
 */
export const recordingDeleteOnePathRecordingIdSchema = z.string();

/**
 * The recording delete actions.
 *  `trash` - Move recording to trash.
 *  `delete` - Delete recording permanently.
 * @example 'delete'
 */
export const recordingDeleteOneQueryActionSchema = z
	.enum(["trash", "delete"])
	.optional()
	.default("trash");

export const recordingDeleteOneStatus204Schema = z.void();

export const recordingDeleteOneStatus400Schema = z.unknown();

export const recordingDeleteOneStatus404Schema = z.unknown();

export const recordingDeleteOneStatus429Schema = z.unknown();

export const recordingDeleteOneResponseSchema = recordingDeleteOneStatus204Schema;

export const recordingDeleteOneErrorSchema = z.union([
	recordingDeleteOneStatus400Schema,
	recordingDeleteOneStatus404Schema,
	recordingDeleteOneStatus429Schema,
]);

export const recordingDeleteOnePathSchema = z.object({
	meetingId: recordingDeleteOnePathMeetingIdSchema,
	recordingId: recordingDeleteOnePathRecordingIdSchema,
});

export const recordingDeleteOneQuerySchema = z.object({
	action: recordingDeleteOneQueryActionSchema,
});

/**
 * To get a meeting's cloud recordings, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's cloud recordings, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const recordingStatusUpdateOnePathMeetingIdSchema = z.string();

/**
 * The recording ID.
 * @example 'a2f19f96-9294-4f51-8134-6f0eea108eb2'
 */
export const recordingStatusUpdateOnePathRecordingIdSchema = z.string();

export const recordingStatusUpdateOneStatus204Schema = z.void();

export const recordingStatusUpdateOneStatus400Schema = z.unknown();

export const recordingStatusUpdateOneStatus404Schema = z.unknown();

export const recordingStatusUpdateOneStatus429Schema = z.unknown();

export const recordingStatusUpdateOneResponseSchema = recordingStatusUpdateOneStatus204Schema;

export const recordingStatusUpdateOneErrorSchema = z.union([
	recordingStatusUpdateOneStatus400Schema,
	recordingStatusUpdateOneStatus404Schema,
	recordingStatusUpdateOneStatus429Schema,
]);

export const recordingStatusUpdateOneBodySchema = z
	.object({
		/**
		 * @example 'recover'
		 */
		action: z.literal("recover").optional(),
	})
	.optional();

export const recordingStatusUpdateOnePathSchema = z.object({
	meetingId: recordingStatusUpdateOnePathMeetingIdSchema,
	recordingId: recordingStatusUpdateOnePathRecordingIdSchema,
});

/**
 * The meeting's universally unique identifier (UUID). Each meeting instance generates a UUID. For example, after a meeting ends, a new UUID is generated for the next meeting instance.
 * If the meeting UUID begins with a `/` character or contains a `//` character, you **must** double-encode the meeting UUID when using the meeting UUID for other API calls.
 * @example '4444AAAiAAAAAiAiAiiAii=='
 */
export const recordingStatusUpdatePathMeetingUUIDSchema = z.string();

export const recordingStatusUpdateStatus200Schema = z.unknown();

export const recordingStatusUpdateStatus400Schema = z.unknown();

export const recordingStatusUpdateStatus404Schema = z.unknown();

export const recordingStatusUpdateStatus429Schema = z.unknown();

export const recordingStatusUpdateResponseSchema = recordingStatusUpdateStatus200Schema;

export const recordingStatusUpdateErrorSchema = z.union([
	recordingStatusUpdateStatus400Schema,
	recordingStatusUpdateStatus404Schema,
	recordingStatusUpdateStatus429Schema,
]);

export const recordingStatusUpdateBodySchema = z
	.object({
		/**
		 * @example 'recover'
		 */
		action: z.literal("recover").optional(),
	})
	.optional();

export const recordingStatusUpdatePathSchema = z.object({
	meetingUUID: recordingStatusUpdatePathMeetingUUIDSchema,
});

/**
 * The user's ID or email address. For user-level apps, pass the `me` value.
 */
export const recordingsListPathUserIdSchema = z.string();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const recordingsListQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * The next page token paginates through a large set of results. A next page token returns whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const recordingsListQueryNextPageTokenSchema = z.string().optional();

/**
 * The query metadata of the recording if using an on-premise meeting connector for the meeting.
 * @example 'false'
 */
export const recordingsListQueryMcSchema = z.string().optional().default("false");

/**
 * The query trash.
 * * `true` - List recordings from trash.
 * * `false` - Do not list recordings from the trash.
 * The default value is `false`. If you set it to `true`, you can use the `trash_type` property to indicate the type of Cloud recording that you need to retrieve.
 * @example false
 */
export const recordingsListQueryTrashSchema = z.boolean().optional().default(false);

/**
 * The start date in 'yyyy-mm-dd' UTC format for the date range where you would like to retrieve recordings. The maximum range can be a month. If no value is provided for this field, the default will be current date.
 * For example, if you make the API request on June 30, 2020, without providing the `from` and `to` parameters, by default the value of 'from' field will be `2020-06-30` and the value of the 'to' field will be `2020-07-01`.
 * **Note**: The `trash` files cannot be filtered by date range and thus, the `from` and `to` fields should not be used for trash files.
 * @example '2020-06-30'
 */
export const recordingsListQueryFromSchema = z.iso.date().optional();

/**
 * The end date in 'yyyy-mm-dd' 'yyyy-mm-dd' UTC format.
 * @example '2020-06-30'
 */
export const recordingsListQueryToSchema = z.iso.date().optional();

/**
 * The type of cloud recording to retrieve from the trash.
 *  *   `meeting_recordings`: List all meeting recordings from the trash.
 *  *  `recording_file`: List all individual recording files from the trash.
 * @example 'meeting_recordings'
 */
export const recordingsListQueryTrashTypeSchema = z
	.string()
	.optional()
	.default("meeting_recordings");

/**
 * The meeting ID.
 * @example 6840331990
 */
export const recordingsListQueryMeetingIdSchema = z.int().optional();

/**
 * The Zoom Revenue Accelerator (ZRA) analysis status of a recording.
 * * `all` - all Revenue Accelerator status.
 * *  `added`: added to Revenue Accelerator.
 * *  `not_added`: not added to Revenue Accelerator.
 * *  `processing`: processing Revenue Accelerator analysis.
 * @example 'all'
 */
export const recordingsListQueryZraStatusSchema = z
	.enum(["all", "added", "not_added", "processing"])
	.optional()
	.default("all");

/**
 * * `null` - Return all recordings, including cloud recordings and My Notes recordings.
 * * `cloud_recording_only` - Return only cloud recordings.
 * * `my_notes_recording_only` - Return only My Notes recordings.
 * @example 'null or cloud_recording_only or my_notes_recording_only'
 */
export const recordingsListQueryRecordingSourceTypeSchema = z
	.enum(["cloud_recording_only", "my_notes_recording_only"])
	.optional();

export const recordingsListStatus200Schema = z
	.object({
		/**
		 * The start date.
		 * @example '2022-01-01'
		 */
		from: z.iso.date().optional(),
		/**
		 * The end date.
		 * @example '2022-04-01'
		 */
		to: z.iso.date().optional(),
	})
	.extend({
		/**
		 * The next page token paginates through a large set of results. A next page token returns whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
		 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * The number of records returned within a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The number of all records available across pages.
		 * @example 1
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * List of recordings.
		 */
		meetings: z
			.array(
				z
					.object({
						/**
						 * Unique Identifier of the user account.
						 * @example 'Cx3wERazSgup7ZWRHQM8-w'
						 */
						account_id: z.string().optional(),
						/**
						 * Meeting duration.
						 * @example 20
						 */
						duration: z.int().optional(),
						/**
						 * ID of the user set as host of meeting.
						 * @example '_0ctZtY0REqWalTmwvrdIw'
						 */
						host_id: z.string().optional(),
						/**
						 * Meeting ID - also known as the meeting number.
						 * @example 6840331990
						 */
						id: z.int().optional(),
						/**
						 * Number of recording files returned in the response of this API call. This includes the `recording_files` and  `participant_audio_files` files.
						 * @example 22
						 */
						recording_count: z.int().optional(),
						/**
						 * The time when the meeting started.
						 * @example '2021-03-18T05:41:36Z'
						 */
						start_time: z.iso.datetime({ offset: true }).optional(),
						/**
						 * Meeting topic.
						 * @example 'My Personal Meeting'
						 */
						topic: z.string().optional(),
						/**
						 * The total file size of the recording. This includes the `recording_files` and `participant_audio_files` files.
						 * @example 22
						 */
						total_size: z.int().optional(),
						/**
						 * The recording's associated type of meeting or webinar:
						 *
						 * If the recording is of a meeting:
						 * * `1` - Instant meeting.
						 * * `2` - Scheduled meeting.
						 * * `3` - A recurring meeting with no fixed time.
						 * * `4` - A meeting created via Personal Meeting ID (PMI).
						 * * `7` - A [Personal Audio Conference](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) (PAC).
						 * * `8` - Recurring meeting with a fixed time.
						 *
						 * If the recording is of a webinar:
						 * * `5` - A webinar.
						 * * `6` - A recurring webinar without a fixed time.
						 * * `9` - A recurring webinar with a fixed time.
						 *
						 * If the recording is **not** from a meeting or webinar:
						 *
						 * * `96` - A recording generated by My Notes.
						 * * `99` - A recording uploaded via the [**Recordings**](https://zoom.us/recording) interface on the Zoom Web Portal.
						 * @example '1'
						 */
						type: z
							.union([
								z.literal("1"),
								z.literal("2"),
								z.literal("3"),
								z.literal("4"),
								z.literal("5"),
								z.literal("6"),
								z.literal("7"),
								z.literal("8"),
								z.literal("9"),
								z.literal("99"),
								z.literal("96"),
							])
							.optional(),
						/**
						 * Unique Meeting Identifier. Each instance of the meeting will have its own UUID.
						 * @example 'BOKXuumlTAGXuqwr3bLyuQ=='
						 */
						uuid: z.string().optional(),
						/**
						 * The cloud recording's passcode to be used in the URL.
						 * Include fields in the response. The password field requires the user role of the authorized account to enable the **View Recording Content** permission to be returned.
						 * This recording's passcode can be directly spliced in `play_url` or `share_url` with `?pwd=` to access and play. For example, 'https://zoom.us/rec/share/**************?pwd=yNYIS408EJygs7rE5vVsJwXIz4-VW7MH'. If you want to use this field, please contact Zoom support.
						 * @example 'yNYIS408EJygs7rE5vVsJwXIz4-VW7MH'
						 */
						recording_play_passcode: z.string().optional(),
						/**
						 * Auto-delete status of a meeting's [cloud recording](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-Recording).
						 *
						 * Prerequisite: To get the auto-delete status, the host of the recording must have the recording setting **Delete cloud recordings after a specified number of days** enabled.
						 * @example true
						 */
						auto_delete: z.boolean().optional(),
						/**
						 * The date when the recording will be auto-deleted when `auto_delete` is `true`. Otherwise, no date will be returned.
						 * @example '2028-07-12'
						 */
						auto_delete_date: z.string().optional(),
						/**
						 * The name of the Zoom Node Service.
						 * @example 'recording_1 '
						 */
						service_name: z.string().optional(),
						/**
						 * Recording zone used in the Zoom Node Platform. Only RC recording returns this data.
						 * @example 'zone-1202'
						 */
						rc_zone: z.string().optional(),
						/**
						 * The unique ID for the hybrid recorder or recording connector. Only RC and HRC recording return this data.
						 * @example '01fe6a07d0462b39717fa009f32541ab803e6690a4169d82a66f9a8a4da84225 '
						 */
						instance_id: z.string().optional(),
						/**
						 * Shareable cloud recording URL to view the meeting recording.
						 * @example 'https://example.com/rec/share/WIJ8urG7u8tot6TRFBCzg6cWVb-XKJ_ZUVkzGb03utHQI0crVlLcMBtSY670oz8r.NCPzhUaalBJ1dDTD'
						 */
						share_url: z.string().optional(),
						/**
						 * NFS address.
						 * @example '192.163.1.2 '
						 */
						external_storage_addr: z.string().optional(),
					})
					.extend({
						/**
						 * List of recording file.
						 */
						recording_files: z
							.array(
								z.object({
									/**
									 * The time when recording was deleted. Returned in the response only for trash query.
									 * @example '2021-03-18T05:41:36Z'
									 */
									deleted_time: z.string().optional(),
									/**
									 * The URL to download the recording. If a user has authorized and installed your OAuth app that contains recording scopes, use the `download_access_token` or the user's [OAuth access token](https://developers.zoom.us/docs/integrations/oauth/) to download the file. Set the token as a Bearer token in the Authorization header.
									 *
									 * `curl -H 'Authorization: Bearer <ACCESS_TOKEN>' https://{{base-domain}}/rec/archive/download/xyz`.
									 *
									 * **Note:** This field does **not** return for [Zoom On-Premise accounts](https://support.zoom.us/hc/en-us/articles/360034064852-Zoom-On-Premise-Deployment). Instead, this API will return the `file_path` field. The URL may be a redirect. In that case, use `curl --location` to follow redirects or use another tool, like Postman.
									 * @example 'https://example.com/rec/download/Qg75t7xZBtEbAkjdlgbfdngBBBB'
									 */
									download_url: z.string().optional(),
									/**
									 * The file path to the On-Premise account recording.
									 *
									 * **Note:** This API only returns this field for [Zoom On-Premise accounts](https://support.zoom.us/hc/en-us/articles/360034064852-Zoom-On-Premise-Deployment). It does **not** return the `download_url` field.
									 * @example '/9090876528/path01/demo.mp4'
									 */
									file_path: z.string().optional(),
									/**
									 * The recording file size.
									 * @example 7220
									 */
									file_size: z.number().optional(),
									/**
									 * The recording file type.
									 *
									 * `MP4` - Video file of the recording.
									 *  `M4A` Audio-only file of the recording.
									 *  `TIMELINE` - Timestamp file of the recording in JSON file format. To get a timeline file, the **Add a timestamp to the recording** setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host's timezone, set on their Zoom profile.
									 *
									 *   `TRANSCRIPT` - Transcription file of the recording in VTT format.
									 *   `CHAT` - A TXT file containing in-meeting chat messages that were sent during the meeting.
									 *  `CC` - File containing closed captions of the recording in VTT file format.
									 *  `CSV` - File containing polling data in CSV format.
									 *
									 *
									 *
									 *
									 * A recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:
									 *
									 * 	`id`, `status`, `file_size`, `recording_type`, and `play_url`.
									 *  `SUMMARY` - Summary file of the recording in JSON file format.
									 * @example 'MP4'
									 */
									file_type: z
										.enum([
											"MP4",
											"M4A",
											"CHAT",
											"TRANSCRIPT",
											"CSV",
											"TB",
											"CC",
											"CHAT_MESSAGE",
											"SUMMARY",
										])
										.optional(),
									/**
									 * The file extension type of the recording file.
									 * @example 'M4A'
									 */
									file_extension: z
										.enum(["MP4", "M4A", "TXT", "VTT", "CSV", "JSON", "JPG"])
										.optional(),
									/**
									 * The recording file ID. Included in the response of general query.
									 * @example '72576a1f-4e66-4a77-87c4-f13f9808bd76'
									 */
									id: z.string().optional(),
									/**
									 * The meeting ID.
									 * @example 'L0AGOEPVR9m5WSOOs/d+FQ=='
									 */
									meeting_id: z.string().optional(),
									/**
									 * The URL to play a recording file.
									 * @example 'https://example.com/rec/play/Qg75t7xZBtEbAkjdlgbfdngBBBB'
									 */
									play_url: z.string().optional(),
									/**
									 * The recording end time. Response in general query.
									 * @example '2021-03-18T05:41:36Z'
									 */
									recording_end: z.string().optional(),
									/**
									 * The recording start time.
									 * @example '2021-03-18T05:41:36Z'
									 */
									recording_start: z.string().optional(),
									/**
									 * The recording type.
									 *  `shared_screen_with_speaker_view(CC)`
									 *  `shared_screen_with_speaker_view`
									 *  `shared_screen_with_gallery_view`
									 *  `active_speaker`
									 *  `gallery_view`
									 *  `shared_screen`
									 *  `audio_only`
									 *  `audio_transcript`
									 *  `chat_file`
									 *  `poll`
									 *  `timeline`
									 *  `closed_caption`
									 *  `audio_interpretation`
									 *  `summary`
									 *  `summary_next_steps`
									 *  `summary_smart_chapters`
									 *  `sign_interpretation`
									 *  `production_studio`
									 * @example 'shared_screen_with_speaker_view'
									 */
									recording_type: z
										.enum([
											"shared_screen_with_speaker_view(CC)",
											"shared_screen_with_speaker_view",
											"shared_screen_with_gallery_view",
											"active_speaker",
											"gallery_view",
											"shared_screen",
											"audio_only",
											"audio_transcript",
											"chat_file",
											"poll",
											"host_video",
											"closed_caption",
											"timeline",
											"thumbnail",
											"audio_interpretation",
											"summary",
											"summary_next_steps",
											"summary_smart_chapters",
											"sign_interpretation",
											"production_studio",
										])
										.optional(),
									/**
									 * The recording status.
									 * @example 'completed'
									 */
									status: z.enum(["completed"]).optional(),
								}),
							)
							.optional(),
					}),
			)
			.optional(),
	});

export const recordingsListStatus401Schema = z.unknown();

export const recordingsListStatus404Schema = z.unknown();

export const recordingsListStatus429Schema = z.unknown();

export const recordingsListResponseSchema = recordingsListStatus200Schema;

export const recordingsListErrorSchema = z.union([
	recordingsListStatus401Schema,
	recordingsListStatus404Schema,
	recordingsListStatus429Schema,
]);

export const recordingsListPathSchema = z.object({
	userId: recordingsListPathUserIdSchema,
});

export const recordingsListQuerySchema = z.object({
	page_size: recordingsListQueryPageSizeSchema,
	next_page_token: recordingsListQueryNextPageTokenSchema,
	mc: recordingsListQueryMcSchema,
	trash: recordingsListQueryTrashSchema,
	from: recordingsListQueryFromSchema,
	to: recordingsListQueryToSchema,
	trash_type: recordingsListQueryTrashTypeSchema,
	meeting_id: recordingsListQueryMeetingIdSchema,
	zra_status: recordingsListQueryZraStatusSchema,
	recording_source_type: recordingsListQueryRecordingSourceTypeSchema,
});

/**
 * Filter devices by name or serial number.
 * @example 'poly'
 */
export const listDevicesQuerySearchTextSchema = z.string().optional();

/**
 * Filter devices by platform operating system.
 * @example 'win'
 */
export const listDevicesQueryPlatformOsSchema = z
	.enum(["win", "mac", "ipad", "iphone", "android", "linux"])
	.optional();

/**
 * Filter devices by enrollment of ZDM (Zoom Device Management).
 * @example true
 */
export const listDevicesQueryIsEnrolledInZdmSchema = z.boolean().optional().default(true);

/**
 * Filter devices by device type.
 *  `-1` — All Zoom Room devices (0,1,2,3,4,6).
 *  `0` — Zoom Rooms computer.
 *  `1` — Zoom Rooms controller.
 *  `2` — Zoom Rooms scheduling display.
 *  `3` — Zoom Rooms control system.
 *  `4` — Zoom Rooms whiteboard.
 *  `5` — Zoom Phone appliance.
 *  `6` — Zoom Rooms computer with controller.
 *  `7` — Workspace devices.
 *  `8` — Zoom clients.
 *  `9` — Zoom VDI clients.
 * @example 0
 */
export const listDevicesQueryDeviceTypeSchema = z
	.union([
		z.literal(-1),
		z.literal(0),
		z.literal(1),
		z.literal(2),
		z.literal(3),
		z.literal(4),
		z.literal(5),
		z.literal(6),
		z.literal(7),
		z.literal(8),
		z.literal(9),
	])
	.optional()
	.default(-1);

/**
 * Filter devices by vendor.
 * @example 'poly'
 */
export const listDevicesQueryDeviceVendorSchema = z.string().optional();

/**
 * Filter devices by model.
 * @example 'ep5'
 */
export const listDevicesQueryDeviceModelSchema = z.string().optional();

/**
 * Filter devices by status.
 *   Device Status:
 *  `0` - offline.
 *  `1` - online.
 *  `-1` - unlink
 * @example 0
 */
export const listDevicesQueryDeviceStatusSchema = z
	.union([z.literal(-1), z.literal(0), z.literal(1)])
	.optional()
	.default(-1);

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const listDevicesQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const listDevicesQueryNextPageTokenSchema = z.string().optional();

export const listDevicesStatus200Schema = z.object({
	/**
	 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
	 * @example 'At6eWnFZ1FB3arCXnRxqHLXKhbDW18yz2i2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned within a single API call.
	 * @example 20
	 */
	page_size: z.int().optional(),
	/**
	 * The list of device data.
	 */
	devices: z
		.array(
			z.object({
				/**
				 * Unique identifier of the device.
				 * @example 'F1C6E9DF-429E-4FA1-85DA-AC95464F3D18'
				 */
				device_id: z.string().optional(),
				/**
				 * The name of the device.
				 * @example 'My device'
				 */
				device_name: z.string().optional(),
				/**
				 * The mac address of the device.
				 * @example '01-23-45-67-89-AB'
				 */
				mac_address: z.string().optional(),
				/**
				 * The device's serial number.
				 * @example '6NRN2A0'
				 */
				serial_number: z.string().optional(),
				/**
				 * The device's manufacturer.
				 * @example 'Poly'
				 */
				vendor: z.string().optional(),
				/**
				 * The device's model.
				 * @example 'StudioX30'
				 */
				model: z.string().optional(),
				/**
				 * The device's platform.
				 * @example 'Epos expandvision5 1.2.22315.04'
				 */
				platform_os: z.string().optional(),
				/**
				 * App version of Zoom Rooms.
				 * @example '5.13.0.5762'
				 */
				app_version: z.string().optional(),
				/**
				 * The name of the tag.
				 * @example 'personal rooms'
				 */
				tag: z.string().optional(),
				/**
				 * Whether the device enrolled in ZDM (Zoom Device Management).
				 * @example true
				 */
				enrolled_in_zdm: z.boolean().optional(),
				/**
				 * Whether the device connected to ZDM (Zoom Device Management).
				 * @example true
				 */
				connected_to_zdm: z.boolean().optional(),
				/**
				 * id of the Zoom Room.
				 * @example '72afdc13-a289-40c3-b358-50c8b8de'
				 */
				room_id: z.string().optional(),
				/**
				 * Name of the Zoom Room.
				 * @example 'My Personal Meeting Room'
				 */
				room_name: z.string().optional(),
				/**
				 * Filter devices by device type.
				 *   Device Type:
				 *  `-1` - All Zoom Room device(0,1,2,3,4,6).
				 *  `0` - Zoom Rooms Computer.
				 *  `1` - Zoom Rooms Controller.
				 *  `2` - Zoom Rooms Scheduling Display.
				 *  `3` - Zoom Rooms Control System.
				 *  `4` -  Zoom Rooms Whiteboard.
				 *  `5` - Zoom Phone Appliance.
				 *  `6` - Zoom Rooms Computer (with Controller).
				 * @example 0
				 */
				device_type: z
					.union([
						z.literal(0),
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
						z.literal(6),
					])
					.optional(),
				/**
				 * The version of the SDK.
				 * @example '2.0.11'
				 */
				sdk_version: z.string().optional(),
				/**
				 * Filter devices by status.
				 *   Device Status:
				 *  `0` - offline.
				 *  `1` - online.
				 *  `-1` - unlink
				 * @example 0
				 */
				device_status: z.union([z.literal(-1), z.literal(0), z.literal(1)]).optional(),
				/**
				 * The time when device was online last time.
				 * @example '2022-10-27T10:23:15Z'
				 */
				last_online: z.string().optional(),
				/**
				 * The owner of the phone device
				 * @example 'test-user@ya.us'
				 */
				user_email: z.string().optional(),
			}),
		)
		.optional(),
});

export const listDevicesStatus400Schema = z.unknown();

export const listDevicesStatus429Schema = z.unknown();

export const listDevicesResponseSchema = listDevicesStatus200Schema;

export const listDevicesErrorSchema = z.union([
	listDevicesStatus400Schema,
	listDevicesStatus429Schema,
]);

export const listDevicesQuerySchema = z.object({
	search_text: listDevicesQuerySearchTextSchema,
	platform_os: listDevicesQueryPlatformOsSchema,
	is_enrolled_in_zdm: listDevicesQueryIsEnrolledInZdmSchema,
	device_type: listDevicesQueryDeviceTypeSchema,
	device_vendor: listDevicesQueryDeviceVendorSchema,
	device_model: listDevicesQueryDeviceModelSchema,
	device_status: listDevicesQueryDeviceStatusSchema,
	page_size: listDevicesQueryPageSizeSchema,
	next_page_token: listDevicesQueryNextPageTokenSchema,
});

export const addDeviceStatus202Schema = z.unknown();

export const addDeviceStatus400Schema = z.unknown();

export const addDeviceStatus429Schema = z.unknown();

export const addDeviceResponseSchema = addDeviceStatus202Schema;

export const addDeviceErrorSchema = z.union([addDeviceStatus400Schema, addDeviceStatus429Schema]);

export const addDeviceBodySchema = z
	.object({
		/**
		 * The device's name.
		 * @example 'My device'
		 */
		device_name: z.string(),
		/**
		 * The device's mac address.
		 * @example '01-23-45-67-89-AB'
		 */
		mac_address: z.string(),
		/**
		 * The device's serial number.
		 * @example '6NRN2A0'
		 */
		serial_number: z.string(),
		/**
		 * The device's manufacturer.
		 * @example 'Poly'
		 */
		vendor: z.string(),
		/**
		 * The device's model.
		 * @example 'StudioX30'
		 */
		model: z.string(),
		/**
		 * The Zoom Room's ID. Only for Zoom Room devices.
		 * @example '72afdc13-a289-40c3-b358-50c8b8de'
		 */
		room_id: z.string().optional(),
		/**
		 * User email for assigning the Zoom Phone device. Only for Zoom Phone devices.
		 * @example 'test-user@ya.us'
		 */
		user_email: z.string().optional(),
		/**
		 * Device type.
		 *  `0` - Zoom Rooms computer.
		 *  `1` - Zoom Rooms controller.
		 *  `5` - Zoom Phone appliance.
		 * @example 0
		 */
		device_type: z.union([z.literal(0), z.literal(1), z.literal(5)]),
		/**
		 * The name of the tag.
		 * @example 'personal rooms'
		 */
		tag: z.string().optional(),
		/**
		 * The ZDM group ID.
		 * @example 'ff49588c-92c4-4406-99e6-1942d8a61a7b'
		 */
		zdm_group_id: z.string().optional(),
		/**
		 * The extension number.
		 * @example '802'
		 */
		extension_number: z.string().optional(),
	})
	.optional();

/**
 * The total number of records returned from a single API call.
 * Default - 30.
 * Max -100.
 * @example 30
 */
export const getzdmgroupinfoQueryPageSizeSchema = z.int().optional();

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period token is 15 minutes.
 * @example 'BJLYC6PABbAHdjwSkGVQeeR6B1juwHqj3G2'
 */
export const getzdmgroupinfoQueryNextPageTokenSchema = z.string().optional();

export const getzdmgroupinfoStatus200Schema = z.object({
	/**
	 * All ZDM group information under current account.
	 */
	groups: z
		.array(
			z.object({
				/**
				 * The ZDM group's unique ID.
				 * @example 'ff49588c-92c4-4406-99e6-1942d8a61a7b'
				 */
				zdm_group_id: z.string().optional(),
				/**
				 * The ZDM group's name.
				 * @example 'HeFei-group'
				 */
				name: z.string().optional(),
				/**
				 * The ZDM group's describe.
				 * @example 'Group in Hefei region'
				 */
				description: z.string().optional(),
			}),
		)
		.max(50)
		.optional(),
	/**
	 * Use the next page token to paginate through a large set of results. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'RaO87FrnwXvFQta5aV8sU5C3c9O8s9Nraq2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The total number of records returned from a single API call.
	 * @example 30
	 */
	page_size: z.int().optional(),
});

export const getzdmgroupinfoStatus400Schema = z.unknown();

export const getzdmgroupinfoStatus403Schema = z.unknown();

export const getzdmgroupinfoStatus429Schema = z.unknown();

export const getzdmgroupinfoResponseSchema = getzdmgroupinfoStatus200Schema;

export const getzdmgroupinfoErrorSchema = z.union([
	getzdmgroupinfoStatus400Schema,
	getzdmgroupinfoStatus403Schema,
	getzdmgroupinfoStatus429Schema,
]);

export const getzdmgroupinfoQuerySchema = z.object({
	page_size: getzdmgroupinfoQueryPageSizeSchema,
	next_page_token: getzdmgroupinfoQueryNextPageTokenSchema,
});

export const assigndevicetoauserCommonareaStatus204Schema = z.void();

export const assigndevicetoauserCommonareaStatus400Schema = z.unknown();

export const assigndevicetoauserCommonareaStatus429Schema = z.unknown();

export const assigndevicetoauserCommonareaResponseSchema =
	assigndevicetoauserCommonareaStatus204Schema;

export const assigndevicetoauserCommonareaErrorSchema = z.union([
	assigndevicetoauserCommonareaStatus400Schema,
	assigndevicetoauserCommonareaStatus429Schema,
]);

export const assigndevicetoauserCommonareaBodySchema = z
	.object({
		/**
		 * The extension number.
		 * @example '802'
		 */
		extension_number: z.string().optional(),
		/**
		 * The device's mac address.
		 * @example '64167ffc0ed7'
		 */
		mac_address: z.string(),
		/**
		 * The device's manufacturer.
		 * @example 'poly'
		 */
		vendor: z.string(),
	})
	.optional();

/**
 * The user's ID or email address. For user-level apps, pass `me` as the value for `user_id`.
 * @example 'DYHrdpjrS3uaOf7dPkkg8w'
 */
export const getZpaDeviceListProfileSettingOfaUserQueryUserIdSchema = z.string().optional();

export const getZpaDeviceListProfileSettingOfaUserStatus200Schema = z.object({
	/**
	 * The user's language.
	 * @example 'English'
	 */
	language: z.string().optional(),
	/**
	 * The user's timezone.
	 * @example ' (GMT+6:00) Astana, Dhaka'
	 */
	timezone: z.string().optional(),
	/**
	 * The ZPA information.
	 */
	device_infos: z
		.array(
			z.object({
				/**
				 * The device ID.
				 * @example 'yealink-249AD8E00476'
				 */
				device_id: z.string().optional(),
				/**
				 * The device type.
				 * @example 'Zoom Phone Appliance'
				 */
				device_type: z.string().optional(),
				/**
				 * The device's manufacturer.
				 * @example 'Yealink'
				 */
				vendor: z.string().optional(),
				/**
				 * The device's model name.
				 * @example 'MP56'
				 */
				model: z.string().optional(),
				/**
				 * The device's status, either `online` or `offline`.
				 */
				status: z.enum(["online", "offline"]).optional(),
				/**
				 * The device policy.
				 */
				policy: z
					.object({
						hot_desking: z
							.object({
								/**
								 * The device's status, either `online` or `offline`.
								 * @example 'online'
								 */
								status: z.enum(["online", "offline"]).optional(),
							})
							.optional(),
						call_control: z
							.object({
								/**
								 * This field lets the call control feature to the current device. Configure the desk phone devices to enable call control, which lets users perform desk phone's call control actions from the Zoom desktop client, including making and accepting calls.
								 * * `unsupported`
								 * * `on`
								 * * `off`
								 * @example 'off'
								 */
								status: z.enum(["unsupported", "on", "off"]).optional(),
							})
							.optional(),
					})
					.optional(),
			}),
		)
		.min(0)
		.max(50)
		.optional(),
});

export const getZpaDeviceListProfileSettingOfaUserStatus400Schema = z.unknown();

export const getZpaDeviceListProfileSettingOfaUserStatus401Schema = z.unknown();

export const getZpaDeviceListProfileSettingOfaUserStatus403Schema = z.unknown();

export const getZpaDeviceListProfileSettingOfaUserStatus429Schema = z.unknown();

export const getZpaDeviceListProfileSettingOfaUserResponseSchema =
	getZpaDeviceListProfileSettingOfaUserStatus200Schema;

export const getZpaDeviceListProfileSettingOfaUserErrorSchema = z.union([
	getZpaDeviceListProfileSettingOfaUserStatus400Schema,
	getZpaDeviceListProfileSettingOfaUserStatus401Schema,
	getZpaDeviceListProfileSettingOfaUserStatus403Schema,
	getZpaDeviceListProfileSettingOfaUserStatus429Schema,
]);

export const getZpaDeviceListProfileSettingOfaUserQuerySchema = z.object({
	user_id: getZpaDeviceListProfileSettingOfaUserQueryUserIdSchema,
});

export const upgradeZpasAppStatus202Schema = z.unknown();

export const upgradeZpasAppStatus400Schema = z.unknown();

export const upgradeZpasAppStatus429Schema = z.unknown();

export const upgradeZpasAppResponseSchema = upgradeZpasAppStatus202Schema;

export const upgradeZpasAppErrorSchema = z.union([
	upgradeZpasAppStatus400Schema,
	upgradeZpasAppStatus429Schema,
]);

export const upgradeZpasAppBodySchema = z
	.object({
		/**
		 * The ZDM group ID.
		 * @example 'ff49588c-92c4-4406-99e6-1942d8a61a7b'
		 */
		zdm_group_id: z.string(),
		data: z.discriminatedUnion("upgrade_type", [
			z.object({
				firmware_versions: z
					.array(
						z.object({
							/**
							 * The device's manufacturer.
							 * @example 'AudioCodes'
							 */
							vendor: z.string().optional(),
							/**
							 * The firmware version.
							 * @example '1.19.552'
							 */
							version: z.string().optional(),
							/**
							 * The device's model name. Maximum of 64 characters.
							 * @example 'C470HD'
							 */
							model: z.string().optional(),
						}),
					)
					.optional(),
				/**
				 * Upgrade firmware.
				 * @example 'UPGRADE_FIRMWARE'
				 */
				upgrade_type: z.enum(["UPGRADE_FIRMWARE"]).default("UPGRADE_FIRMWARE"),
			}),
			z.object({
				/**
				 * The app version to be upgraded. If upgrade type is `0`, this field won't work. If upgrade type is `1`, this field will work.
				 * @example '5.16.5.3920'
				 */
				app_version: z.string().optional(),
				/**
				 * Upgrade app.
				 * @example 'UPGRADE_APP'
				 */
				upgrade_type: z.enum(["UPGRADE_APP"]),
			}),
		]),
	})
	.optional();

/**
 * The device's manufacturer.
 * @example 'Poly'
 */
export const deleteZpaDeviceByVendorAndMacAddressPathVendorSchema = z.string();

/**
 * The device's mac address.
 * @example '64167ffc0ed7'
 */
export const deleteZpaDeviceByVendorAndMacAddressPathMacAddressSchema = z.string();

export const deleteZpaDeviceByVendorAndMacAddressStatus204Schema = z.void();

export const deleteZpaDeviceByVendorAndMacAddressStatus400Schema = z.unknown();

export const deleteZpaDeviceByVendorAndMacAddressStatus404Schema = z.unknown();

export const deleteZpaDeviceByVendorAndMacAddressStatus429Schema = z.unknown();

export const deleteZpaDeviceByVendorAndMacAddressResponseSchema =
	deleteZpaDeviceByVendorAndMacAddressStatus204Schema;

export const deleteZpaDeviceByVendorAndMacAddressErrorSchema = z.union([
	deleteZpaDeviceByVendorAndMacAddressStatus400Schema,
	deleteZpaDeviceByVendorAndMacAddressStatus404Schema,
	deleteZpaDeviceByVendorAndMacAddressStatus429Schema,
]);

export const deleteZpaDeviceByVendorAndMacAddressPathSchema = z.object({
	vendor: deleteZpaDeviceByVendorAndMacAddressPathVendorSchema,
	macAddress: deleteZpaDeviceByVendorAndMacAddressPathMacAddressSchema,
});

/**
 * The Zoom Device Management (ZDM) group ID.
 * @example 'ff49588c-92c4-4406-99e6-1942d8a61a7b'
 */
export const getZpaVersioninfoPathZdmGroupIdSchema = z.string();

/**
 * Information about the version list.
 */
export const getZpaVersioninfoStatus200Schema = z.object({
	/**
	 * List of firmware that can be upgraded.
	 */
	firmware_versions: z
		.array(
			z.object({
				/**
				 * The device's manufacturer.
				 * @example 'AudioCodes'
				 */
				vendor: z.string().optional(),
				/**
				 * The device's model name.
				 * @example 'C470HD'
				 */
				model: z.string().optional(),
				/**
				 * The package version.
				 * @example '1.19.552'
				 */
				version: z.string().optional(),
				/**
				 * The prompt information for this version.
				 * @example 'You are about to perform an Android operating system upgrade. The change is permanent and cannot be reversed.'
				 */
				warn_info: z.string().optional(),
			}),
		)
		.max(3)
		.optional(),
	/**
	 * List of app versions that can be upgraded.
	 */
	app_versions: z.array(z.string()).max(3).optional(),
});

export const getZpaVersioninfoStatus400Schema = z.unknown();

export const getZpaVersioninfoStatus404Schema = z.unknown();

export const getZpaVersioninfoStatus429Schema = z.unknown();

export const getZpaVersioninfoResponseSchema = getZpaVersioninfoStatus200Schema;

export const getZpaVersioninfoErrorSchema = z.union([
	getZpaVersioninfoStatus400Schema,
	getZpaVersioninfoStatus404Schema,
	getZpaVersioninfoStatus429Schema,
]);

export const getZpaVersioninfoPathSchema = z.object({
	zdmGroupId: getZpaVersioninfoPathZdmGroupIdSchema,
});

/**
 * The device's unique identifier.
 * @example 'F1C6E9DF-429E-4FA1-85DA-AC95464F3D18'
 */
export const getDevicePathDeviceIdSchema = z.string();

/**
 * Information about the device.
 */
export const getDeviceStatus200Schema = z.object({
	/**
	 * The device's unique identifier.
	 * @example 'F1C6E9DF-429E-4FA1-85DA-AC95464F3D18'
	 */
	device_id: z.string().optional(),
	/**
	 * The name of the device.
	 * @example 'My device'
	 */
	device_name: z.string().optional(),
	/**
	 * The device's MAC address.
	 * @example '01-23-45-67-89-AB'
	 */
	mac_address: z.string().optional(),
	/**
	 * The device's serial number.
	 * @example '6NRN2A0'
	 */
	serial_number: z.string().optional(),
	/**
	 * The device's manufacturer.
	 * @example 'Poly'
	 */
	vendor: z.string().optional(),
	/**
	 * The device's model.
	 * @example 'StudioX30'
	 */
	model: z.string().optional(),
	/**
	 * The device's platform.
	 * @example 'Epos expandvision5 1.2.22315.04'
	 */
	platform_os: z.string().optional(),
	/**
	 * App version of Zoom Rooms.
	 * @example '5.13.0.5762'
	 */
	app_version: z.string().optional(),
	/**
	 * The tag's name.
	 * @example 'personal rooms'
	 */
	tag: z.string().optional(),
	/**
	 * Whether the device is enrolled in ZDM (Zoom Device Management).
	 * @example true
	 */
	enrolled_in_zdm: z.boolean().optional(),
	/**
	 * Whether the device is connected to ZDM (Zoom Device Management).
	 * @example true
	 */
	connected_to_zdm: z.boolean().optional(),
	/**
	 * The Zoom Room's ID.
	 * @example '72afdc13-a289-40c3-b358-50c8b8de'
	 */
	room_id: z.string().optional(),
	/**
	 * The Zoom Room's name.
	 * @example 'My Personal Meeting Room'
	 */
	room_name: z.string().optional(),
	/**
	 * Filter devices by device type.
	 * Device Type:
	 *  `-1` - All Zoom Room device(0,1,2,3,4,6).
	 *  `0` - Zoom Rooms Computer.
	 *  `1` - Zoom Rooms Controller.
	 *  `2` - Zoom Rooms Scheduling Display.
	 *  `3` - Zoom Rooms Control System.
	 *  `4` - Zoom Rooms Whiteboard.
	 *  `5` - Zoom Phone Appliance.
	 *  `6` - Zoom Rooms Computer (with Controller).
	 * @example 0
	 */
	device_type: z
		.union([
			z.literal(0),
			z.literal(1),
			z.literal(2),
			z.literal(3),
			z.literal(4),
			z.literal(5),
			z.literal(6),
		])
		.optional(),
	/**
	 * The SDK version.
	 * @example '2.0.11'
	 */
	sdk_version: z.string().optional(),
	/**
	 * Filter devices by status.
	 *  Device Status:
	 *  `0` - offline.
	 *  `1` - online.
	 *  `-1` - unlink
	 * @example 0
	 */
	device_status: z.union([z.literal(-1), z.literal(0), z.literal(1)]).optional(),
	/**
	 * The time when the device was last online.
	 * @example '2022-10-27T10:23:15Z'
	 */
	last_online: z.string().optional(),
	/**
	 * The phone device's owner.
	 * @example 'test-user@ya.us'
	 */
	user_email: z.string().optional(),
});

export const getDeviceStatus400Schema = z.unknown();

export const getDeviceStatus404Schema = z.unknown();

export const getDeviceStatus429Schema = z.unknown();

export const getDeviceResponseSchema = getDeviceStatus200Schema;

export const getDeviceErrorSchema = z.union([
	getDeviceStatus400Schema,
	getDeviceStatus404Schema,
	getDeviceStatus429Schema,
]);

export const getDevicePathSchema = z.object({
	deviceId: getDevicePathDeviceIdSchema,
});

/**
 * Unique identifier of the device.
 * @example 'F1C6E9DF-429E-4FA1-85DA-AC95464F3D18'
 */
export const deleteDevicePathDeviceIdSchema = z.string();

export const deleteDeviceStatus204Schema = z.void();

export const deleteDeviceStatus400Schema = z.unknown();

export const deleteDeviceStatus404Schema = z.unknown();

export const deleteDeviceStatus429Schema = z.unknown();

export const deleteDeviceResponseSchema = deleteDeviceStatus204Schema;

export const deleteDeviceErrorSchema = z.union([
	deleteDeviceStatus400Schema,
	deleteDeviceStatus404Schema,
	deleteDeviceStatus429Schema,
]);

export const deleteDevicePathSchema = z.object({
	deviceId: deleteDevicePathDeviceIdSchema,
});

/**
 * Unique identifier of the device.
 * @example 'F1C6E9DF-429E-4FA1-85DA-AC95464F3D18'
 */
export const updateDevicePathDeviceIdSchema = z.string();

export const updateDeviceStatus204Schema = z.void();

export const updateDeviceStatus400Schema = z.unknown();

export const updateDeviceStatus404Schema = z.unknown();

export const updateDeviceStatus429Schema = z.unknown();

export const updateDeviceResponseSchema = updateDeviceStatus204Schema;

export const updateDeviceErrorSchema = z.union([
	updateDeviceStatus400Schema,
	updateDeviceStatus404Schema,
	updateDeviceStatus429Schema,
]);

export const updateDeviceBodySchema = z
	.object({
		/**
		 * The name of the device.
		 * @example 'My device'
		 */
		device_name: z.string(),
		/**
		 * The name of the tag.
		 * @example 'personal rooms'
		 */
		tag: z.string().optional(),
		/**
		 * id of the Zoom Room.
		 * @example '72afdc13-a289-40c3-b358-50c8b8de'
		 */
		room_id: z.string().optional(),
		/**
		 * Device Type:
		 *  `0` - Zoom Rooms Computer.
		 *  `1` - Zoom Rooms Controller.
		 *  `2` - Zoom Rooms Scheduling Display.
		 * @example 1
		 */
		device_type: z.union([z.literal(0), z.literal(1), z.literal(3)]).optional(),
	})
	.optional();

export const updateDevicePathSchema = z.object({
	deviceId: updateDevicePathDeviceIdSchema,
});

/**
 * The device ID.
 * @example '12as-asdas-sas-12asd-as01'
 */
export const assginGroupPathDeviceIdSchema = z.string();

/**
 * The group's ID.
 * @example '12as-asdas-sas-12asd-as01'
 */
export const assginGroupQueryGroupIdSchema = z.string();

export const assginGroupStatus204Schema = z.void();

export const assginGroupStatus400Schema = z.unknown();

export const assginGroupStatus401Schema = z.unknown();

export const assginGroupStatus404Schema = z.unknown();

export const assginGroupStatus429Schema = z.unknown();

export const assginGroupResponseSchema = assginGroupStatus204Schema;

export const assginGroupErrorSchema = z.union([
	assginGroupStatus400Schema,
	assginGroupStatus401Schema,
	assginGroupStatus404Schema,
	assginGroupStatus429Schema,
]);

export const assginGroupPathSchema = z.object({
	deviceId: assginGroupPathDeviceIdSchema,
});

export const assginGroupQuerySchema = z.object({
	group_id: assginGroupQueryGroupIdSchema,
});

/**
 * The device's unique identifier.
 * @example 'F1C6E9DF-429E-4FA1-85DA-AC95464F3D18'
 */
export const changeDeviceAssociationPathDeviceIdSchema = z.string();

export const changeDeviceAssociationStatus204Schema = z.void();

export const changeDeviceAssociationStatus400Schema = z.unknown();

export const changeDeviceAssociationStatus404Schema = z.unknown();

export const changeDeviceAssociationStatus429Schema = z.unknown();

export const changeDeviceAssociationResponseSchema = changeDeviceAssociationStatus204Schema;

export const changeDeviceAssociationErrorSchema = z.union([
	changeDeviceAssociationStatus400Schema,
	changeDeviceAssociationStatus404Schema,
	changeDeviceAssociationStatus429Schema,
]);

export const changeDeviceAssociationBodySchema = z
	.object({
		/**
		 * The Zoom Room ID of the device being associated to. The `room_id` is required. It can be ` ` or the specific room ID. If it is ` ` , it means release from the room. If the room ID is a specific value, assign that room to the device .
		 * @example 'qMOLddnySIGGVycz8aX_JQ'
		 */
		room_id: z.string().optional(),
		/**
		 * Specify one of these values for this field.
		 *
		 * `ZR` - Zoom Room computer.
		 *
		 * `ZRC` - Zoom Room controller.
		 *
		 * `ZRP` - Scheduling display.
		 *
		 * `ZRW` - Companion whiteboard.
		 * @example 'ZR'
		 */
		app_type: z.enum(["ZR", "ZRC", "ZRP", "ZRW"]).optional().default("ZR"),
	})
	.optional();

export const changeDeviceAssociationPathSchema = z.object({
	deviceId: changeDeviceAssociationPathDeviceIdSchema,
});

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const deviceListQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * **Deprecated.** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
 * @example 1
 */
export const deviceListQueryPageNumberSchema = z.int().optional().default(1);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const deviceListQueryNextPageTokenSchema = z.string().optional();

/**
 * H.323/SIP Device List
 * List of H.323/SIP Devices.
 */
export const deviceListStatus200Schema = z
	.object({
		/**
		 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
		 * @example 'w7587w4eiyfsudgf'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * **Deprecated.** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
		 * @deprecated
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 20
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * List of H.323/SIP Device objects.
		 */
		devices: z
			.array(
				z
					.object({
						/**
						 * Device ID.
						 * @example 'abceHewahkrehwiK'
						 */
						id: z.string().optional(),
					})
					.extend({
						/**
						 * Device encryption:
						 *  `auto` - auto.
						 *  `yes` - yes.
						 *  `no` - no.
						 * @example 'auto'
						 */
						encryption: z.union([z.literal("auto"), z.literal("yes"), z.literal("no")]),
						/**
						 * Device IP.
						 * @example '127.0.0.1'
						 */
						ip: z.string(),
						/**
						 * Device name.
						 * @example 'api_test_20190508'
						 */
						name: z.string().max(64),
						/**
						 * Device protocol:
						 *  `H.323` - H.323.
						 *  `SIP` - SIP.
						 * @example 'H.323'
						 */
						protocol: z.union([z.literal("H.323"), z.literal("SIP")]),
					}),
			)
			.optional(),
	});

export const deviceListStatus400Schema = z.unknown();

export const deviceListStatus401Schema = z.unknown();

export const deviceListStatus403Schema = z.unknown();

export const deviceListStatus429Schema = z.unknown();

export const deviceListResponseSchema = deviceListStatus200Schema;

export const deviceListErrorSchema = z.union([
	deviceListStatus400Schema,
	deviceListStatus401Schema,
	deviceListStatus403Schema,
	deviceListStatus429Schema,
]);

export const deviceListQuerySchema = z.object({
	page_size: deviceListQueryPageSizeSchema,
	page_number: deviceListQueryPageNumberSchema,
	next_page_token: deviceListQueryNextPageTokenSchema,
});

export const deviceCreateStatus201Schema = z
	.object({
		/**
		 * Device ID.
		 * @example 'abceHewahkrehwiK'
		 */
		id: z.string().optional(),
	})
	.extend({
		/**
		 * Device encryption:
		 *  `auto` - auto.
		 *  `yes` - yes.
		 *  `no` - no.
		 * @example 'auto'
		 */
		encryption: z.union([z.literal("auto"), z.literal("yes"), z.literal("no")]),
		/**
		 * Device IP.
		 * @example '127.0.0.1'
		 */
		ip: z.string(),
		/**
		 * Device name.
		 * @example 'api_test_20190508'
		 */
		name: z.string().max(64),
		/**
		 * Device protocol:
		 *  `H.323` - H.323.
		 *  `SIP` - SIP.
		 * @example 'H.323'
		 */
		protocol: z.union([z.literal("H.323"), z.literal("SIP")]),
	});

export const deviceCreateStatus400Schema = z.unknown();

export const deviceCreateStatus401Schema = z.unknown();

export const deviceCreateStatus403Schema = z.unknown();

export const deviceCreateStatus404Schema = z.unknown();

export const deviceCreateStatus429Schema = z.unknown();

export const deviceCreateResponseSchema = deviceCreateStatus201Schema;

export const deviceCreateErrorSchema = z.union([
	deviceCreateStatus400Schema,
	deviceCreateStatus401Schema,
	deviceCreateStatus403Schema,
	deviceCreateStatus404Schema,
	deviceCreateStatus429Schema,
]);

/**
 * The H.323/SIP device object.
 * H.323/SIP device.
 */
export const deviceCreateBodySchema = z
	.object({
		/**
		 * Device encryption:
		 *  `auto` - auto.
		 *  `yes` - yes.
		 *  `no` - no.
		 * @example 'auto'
		 */
		encryption: z.union([z.literal("auto"), z.literal("yes"), z.literal("no")]),
		/**
		 * Device IP.
		 * @example '127.0.0.1'
		 */
		ip: z.string(),
		/**
		 * Device name.
		 * @example 'api_test_20190508'
		 */
		name: z.string().max(64),
		/**
		 * Device protocol:
		 *  `H.323` - H.323.
		 *  `SIP` - SIP.
		 * @example 'H.323'
		 */
		protocol: z.union([z.literal("H.323"), z.literal("SIP")]),
	})
	.optional();

/**
 * The device ID.
 * @example 'abceHewahkrehwiK'
 */
export const deviceDeletePathDeviceIdSchema = z.string();

export const deviceDeleteStatus200Schema = z.unknown();

export const deviceDeleteStatus400Schema = z.unknown();

export const deviceDeleteStatus401Schema = z.unknown();

export const deviceDeleteStatus403Schema = z.unknown();

export const deviceDeleteStatus404Schema = z.unknown();

export const deviceDeleteStatus429Schema = z.unknown();

export const deviceDeleteResponseSchema = deviceDeleteStatus200Schema;

export const deviceDeleteErrorSchema = z.union([
	deviceDeleteStatus400Schema,
	deviceDeleteStatus401Schema,
	deviceDeleteStatus403Schema,
	deviceDeleteStatus404Schema,
	deviceDeleteStatus429Schema,
]);

export const deviceDeletePathSchema = z.object({
	deviceId: deviceDeletePathDeviceIdSchema,
});

/**
 * The device ID.
 * @example 'abceHewahkrehwiK'
 */
export const deviceUpdatePathDeviceIdSchema = z.string();

export const deviceUpdateStatus204Schema = z.void();

export const deviceUpdateStatus400Schema = z.unknown();

export const deviceUpdateStatus401Schema = z.unknown();

export const deviceUpdateStatus403Schema = z.unknown();

export const deviceUpdateStatus404Schema = z.unknown();

export const deviceUpdateStatus429Schema = z.unknown();

export const deviceUpdateResponseSchema = deviceUpdateStatus204Schema;

export const deviceUpdateErrorSchema = z.union([
	deviceUpdateStatus400Schema,
	deviceUpdateStatus401Schema,
	deviceUpdateStatus403Schema,
	deviceUpdateStatus404Schema,
	deviceUpdateStatus429Schema,
]);

/**
 * The H.323/SIP device object.
 * The H.323/SIP device object.
 */
export const deviceUpdateBodySchema = z
	.object({
		/**
		 * Device encryption:
		 *  `auto` - auto.
		 *  `yes` - yes.
		 *  `no` - no.
		 * @example 'auto'
		 */
		encryption: z.union([z.literal("auto"), z.literal("yes"), z.literal("no")]),
		/**
		 * Device IP.
		 * @example '127.0.0.1'
		 */
		ip: z.string(),
		/**
		 * Device name.
		 * @example 'api_test_20190508'
		 */
		name: z.string().max(64),
		/**
		 * Device protocol.
		 *  `H.323` - H.323.
		 *  `SIP` - SIP.
		 * @example 'H.323'
		 */
		protocol: z.union([z.literal("H.323"), z.literal("SIP")]),
	})
	.optional();

export const deviceUpdatePathSchema = z.object({
	deviceId: deviceUpdatePathDeviceIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingAppAddPathMeetingIdSchema = z.int();

export const meetingAppAddStatus201Schema = z.object({
	/**
	 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in **long** format(represented as int64 data type in JSON), also known as the meeting number.
	 * @example 92674392836
	 */
	id: z.int().optional(),
	/**
	 * For scheduled meetings only. Meeting start date-time in UTC/GMT, such as `2020-03-31T12:02:00Z`.
	 * @example '2022-03-25T07:29:29Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The ID (client ID) of the target app.
	 * @example 'fdgsfh2ey82fuh'
	 */
	app_id: z.string().optional(),
	/**
	 * Who the app is shared with.
	 *
	 * `participants` - Share the app with the meeting's participants.
	 * @example 'participants'
	 */
	target: z.enum(["participants"]).optional(),
	/**
	 * The user IDs of the participants to share the app with. The `share_with` filter still applies.
	 */
	user_ids: z.array(z.string().max(36)).max(20).optional(),
	/**
	 * Filters the audience by participant type. Supplying this object without `target` is equivalent to `target=participants`. At least one of `internal_participants` and `external_participants` must be `true`.
	 */
	share_with: z
		.object({
			/**
			 * Whether to share the app with internal participants. This value defaults to `true`.
			 * @example true
			 */
			internal_participants: z.boolean().optional().default(true),
			/**
			 * Whether to share the app with external participants. This value defaults to `false`.
			 * @example false
			 */
			external_participants: z.boolean().optional().default(false),
		})
		.optional(),
});

export const meetingAppAddStatus400Schema = z.unknown();

export const meetingAppAddStatus404Schema = z.unknown();

export const meetingAppAddStatus429Schema = z.unknown();

export const meetingAppAddResponseSchema = meetingAppAddStatus201Schema;

export const meetingAppAddErrorSchema = z.union([
	meetingAppAddStatus400Schema,
	meetingAppAddStatus404Schema,
	meetingAppAddStatus429Schema,
]);

/**
 * Who the app is automatically shared with. All fields are optional. Omit the body to share the app with the meeting owner only.
 */
export const meetingAppAddBodySchema = z
	.object({
		/**
		 * The ID (client ID) of the target app. If omitted, the app ID associated with the OAuth access token is used. When provided, the request must be authenticated with a Server-to-Server OAuth account token, and the target app must belong to the same account as the token.
		 * @example 'fdgsfh2ey82fuh'
		 */
		app_id: z.string().optional(),
		/**
		 * Who the app is shared with.
		 *
		 * `participants` - Share the app with the meeting's participants.
		 * @example 'participants'
		 */
		target: z.enum(["participants"]).optional(),
		/**
		 * The user IDs of the participants to share the app with. The `share_with` filter still applies.
		 */
		user_ids: z.array(z.string().max(36)).max(20).optional(),
		/**
		 * Filters the audience by participant type. Supplying this object without `target` is equivalent to `target=participants`. At least one of `internal_participants` and `external_participants` must be `true`.
		 */
		share_with: z
			.object({
				/**
				 * Whether to share the app with internal participants. This value defaults to `true`.
				 * @example true
				 */
				internal_participants: z.boolean().optional().default(true),
				/**
				 * Whether to share the app with external participants. This value defaults to `false`.
				 * @example false
				 */
				external_participants: z.boolean().optional().default(false),
			})
			.optional(),
	})
	.optional();

export const meetingAppAddPathSchema = z.object({
	meetingId: meetingAppAddPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingAppDeletePathMeetingIdSchema = z.int();

/**
 * The ID (client ID) of the target app. If omitted, the app ID associated with the OAuth access token is used. When provided, the request must be authenticated with a Server-to-Server OAuth account token, and the target app must belong to the same account as the token.
 * @example 'fdgsfh2ey82fuh'
 */
export const meetingAppDeleteQueryAppIdSchema = z.string().optional();

export const meetingAppDeleteStatus204Schema = z.void();

export const meetingAppDeleteStatus400Schema = z.unknown();

export const meetingAppDeleteStatus404Schema = z.unknown();

export const meetingAppDeleteStatus429Schema = z.unknown();

export const meetingAppDeleteResponseSchema = meetingAppDeleteStatus204Schema;

export const meetingAppDeleteErrorSchema = z.union([
	meetingAppDeleteStatus400Schema,
	meetingAppDeleteStatus404Schema,
	meetingAppDeleteStatus429Schema,
]);

export const meetingAppDeletePathSchema = z.object({
	meetingId: meetingAppDeletePathMeetingIdSchema,
});

export const meetingAppDeleteQuerySchema = z.object({
	app_id: meetingAppDeleteQueryAppIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long-format integer and **not** an integer. Meeting IDs can be more than 10 digits.
 * @example 85746065
 */
export const deleteMeetingChatMessageByIdPathMeetingIdSchema = z.int();

/**
 * The live meeting chat message's unique identifier (UUID), in base64-encoded format.
 * @example 'MS17MDQ5NjE4QjYtRjk4Ny00REEwLUFBQUItMTg3QTY0RjU2MzhFfQ=='
 */
export const deleteMeetingChatMessageByIdPathMessageIdSchema = z.string();

/**
 * The live webinar chat file's universally unique identifier, in base64-encoded format. Separate multiple values with commas.
 * @example 'MS17RDk0QTY3QUQtQkFGQy04QTJFLTI2RUEtNkYxQjRBRTU1MTk5fQ==,MS17NDQ0OEU5MjMtM0JFOS1CMDA1LTQ0NDAtQjdGOTU0Rjk5MTkyfQ=='
 */
export const deleteMeetingChatMessageByIdQueryFileIdsSchema = z.string().optional();

export const deleteMeetingChatMessageByIdStatus204Schema = z.void();

export const deleteMeetingChatMessageByIdStatus400Schema = z.unknown();

export const deleteMeetingChatMessageByIdStatus404Schema = z.unknown();

export const deleteMeetingChatMessageByIdStatus429Schema = z.unknown();

export const deleteMeetingChatMessageByIdResponseSchema =
	deleteMeetingChatMessageByIdStatus204Schema;

export const deleteMeetingChatMessageByIdErrorSchema = z.union([
	deleteMeetingChatMessageByIdStatus400Schema,
	deleteMeetingChatMessageByIdStatus404Schema,
	deleteMeetingChatMessageByIdStatus429Schema,
]);

export const deleteMeetingChatMessageByIdPathSchema = z.object({
	meetingId: deleteMeetingChatMessageByIdPathMeetingIdSchema,
	messageId: deleteMeetingChatMessageByIdPathMessageIdSchema,
});

export const deleteMeetingChatMessageByIdQuerySchema = z.object({
	file_ids: deleteMeetingChatMessageByIdQueryFileIdsSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long-format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const updateMeetingChatMessageByIdPathMeetingIdSchema = z.int();

/**
 * The live meeting chat message's unique identifier (UUID), in base64-encoded format.
 * @example 'MS17MDQ5NjE4QjYtRjk4Ny00REEwLUFBQUItMTg3QTY0RjU2MzhFfQ=='
 */
export const updateMeetingChatMessageByIdPathMessageIdSchema = z.string();

export const updateMeetingChatMessageByIdStatus204Schema = z.void();

export const updateMeetingChatMessageByIdStatus400Schema = z.unknown();

export const updateMeetingChatMessageByIdStatus404Schema = z.unknown();

export const updateMeetingChatMessageByIdStatus429Schema = z.unknown();

export const updateMeetingChatMessageByIdResponseSchema =
	updateMeetingChatMessageByIdStatus204Schema;

export const updateMeetingChatMessageByIdErrorSchema = z.union([
	updateMeetingChatMessageByIdStatus400Schema,
	updateMeetingChatMessageByIdStatus404Schema,
	updateMeetingChatMessageByIdStatus429Schema,
]);

export const updateMeetingChatMessageByIdBodySchema = z
	.object({
		/**
		 * The content of the chat message.
		 * @example 'This is a test message'
		 */
		message_content: z.string(),
	})
	.optional();

export const updateMeetingChatMessageByIdPathSchema = z.object({
	meetingId: updateMeetingChatMessageByIdPathMeetingIdSchema,
	messageId: updateMeetingChatMessageByIdPathMessageIdSchema,
});

/**
 * The live meeting's ID.
 * @example '93398114182'
 */
export const inMeetingControlPathMeetingIdSchema = z.string();

export const inMeetingControlStatus202Schema = z.unknown();

export const inMeetingControlStatus400Schema = z.unknown();

export const inMeetingControlStatus403Schema = z.unknown();

export const inMeetingControlStatus404Schema = z.unknown();

export const inMeetingControlStatus429Schema = z.unknown();

export const inMeetingControlResponseSchema = inMeetingControlStatus202Schema;

export const inMeetingControlErrorSchema = z.union([
	inMeetingControlStatus400Schema,
	inMeetingControlStatus403Schema,
	inMeetingControlStatus404Schema,
	inMeetingControlStatus429Schema,
]);

export const inMeetingControlBodySchema = z
	.object({
		/**
		 * The method that you would like to control. The value of this field can be one of the following:
		 *
		 * * `recording.start` — Start the recording.
		 * * `recording.stop` — Stop the recording.
		 * * `recording.pause` — Pause the recording.
		 * * `recording.resume` — Resume a paused recording.
		 * * `participant.invite` — Invite a participant to the meeting.
		 * * `participant.invite.callout` — Invite a participant to the meeting through [call out (phone)](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062038).
		 * * `participant.invite.room_system_callout` — Invite a participant to the meeting through [call out (room system)](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065721).
		 * * `waiting_room.update` — Update the waiting room with a custom message.
		 * * `ai_companion.start` — Start Zoom AI.
		 * * `ai_companion.stop` — Stop Zoom AI.
		 * * `ai_companion.disable` — Disable Zoom AI.
		 *
		 * Contact [Developer Support](https://developers.zoom.us/support/) to enable the following moderation features:
		 *
		 * * `participant.remove` — Remove a participant from the meeting.
		 *
		 * @example 'recording.start'
		 */
		method: z
			.enum([
				"recording.start",
				"recording.stop",
				"recording.pause",
				"recording.resume",
				"participant.invite",
				"participant.invite.callout",
				"participant.invite.room_system_callout",
				"waiting_room.update",
				"ai_companion.start",
				"ai_companion.stop",
				"ai_companion.disable",
				"participant.remove",
			])
			.optional(),
		/**
		 * The in-meeting parameters.
		 */
		params: z
			.object({
				/**
				 * The users to invite, including Zoom Rooms. Each user must belong to the meeting host's account. You can specify each user by email address or user ID. If both `email` and `id` are provided, the API uses `id` and ignores `email`.
				 */
				contacts: z
					.array(
						z.object({
							/**
							 * The user's email address. Use this field if you do not have the user's ID.
							 * @example 'jchill@example.com'
							 */
							email: z.string().optional(),
							/**
							 * The user's ID.
							 * @example '30R7kT7bTIKSNUFEuH_Qlg'
							 */
							id: z.string().optional(),
						}),
					)
					.optional(),
				/**
				 * The user's name to display in the meeting. Use this field if you pass the `participant.invite.callout` value for the `method` field.
				 * @example 'Jill Chill'
				 */
				invitee_name: z.string().optional(),
				/**
				 * The user's phone number. Use this field if you pass the `participant.invite.callout` value for the `method` field. As a best practice, ensure this includes a country code and area code.
				 *
				 * If you are dialing a phone number that includes an extension, type a hyphen '-' after the phone number and enter the extension. For example, 6032331333-156 dials the extension 156.
				 * @example '5550100'
				 */
				phone_number: z.string().optional(),
				/**
				 * Information about the `participant.invite.callout` settings.
				 */
				invite_options: z
					.object({
						/**
						 * Whether to require a greeting before being connected. Use this field if you pass the `participant.invite.callout` value for the `method` field.
						 * @example true
						 */
						require_greeting: z.boolean().optional().default(true),
						/**
						 * Whether to require pressing 1 before being connected. Use this field if you pass the `participant.invite.callout` value for the `method` field.
						 * @example true
						 */
						require_pressing_one: z.boolean().optional().default(true),
					})
					.optional(),
				/**
				 * The type of call out. Use a value of `h323` or `sip`. Use this field if you pass the `participant.invite.room_system_callout` value for the `method` field.
				 * @example 'h323'
				 */
				call_type: z.string().optional(),
				/**
				 * The user's device IP address or URI. Use this field if you pass the `participant.invite.room_system_callout` value for the `method` field.
				 * @example '10.100.111.237'
				 */
				device_ip: z.string().optional(),
				/**
				 * Enable customers to leverage services that require customization of the FROM header to identify the caller. Use this field if you pass the `participant.invite.room_system_callout` value for the `method` field and the `h323` value for the `call_type` field.
				 */
				h323_headers: z
					.object({
						/**
						 * Custom name that will be used within the h323 Header.
						 * @example 'display name'
						 */
						from_display_name: z.string().max(64).optional(),
						/**
						 * Custom remote name that will be used within the meeting.
						 * @example 'display name'
						 */
						to_display_name: z.string().max(64).optional(),
					})
					.optional(),
				/**
				 * Enable customers to leverage services that require customization of the FROM header to identify the caller. Use this field if you pass the `participant.invite.room_system_callout` value for the `method` field and the `sip` value for the `call_type` field.
				 */
				sip_headers: z
					.object({
						/**
						 * Custom name that will be used within the SIP Header.
						 * @example 'display name'
						 */
						from_display_name: z.string().max(64).optional(),
						/**
						 * Custom remote name that will be used within the meeting.
						 * @example 'display name'
						 */
						to_display_name: z.string().max(64).optional(),
						/**
						 * Custom URI that will be used within the SIP Header. The URI must start with 'sip:' or 'sips:' as a valid URI based on parameters defined by the platform.
						 * @example 'sip:username@domain.company.org'
						 */
						from_uri: z.string().max(256).optional(),
						/**
						 * Ability to add 1 to 10 custom headers, each of which has a maximum length of 256 bytes to comply with SIP standards.  Custom headers would leverage header names starting with 'X-' per SIP guidelines.
						 */
						additional_headers: z
							.array(
								z.object({
									/**
									 * Additional custom SIP header's key.
									 * @example 'X-Header1'
									 */
									key: z.string().max(32).optional(),
									/**
									 * Additional custom SIP header's value.
									 * @example 'X-body1'
									 */
									value: z.string().max(256).optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * The participant's UUID. This value is assigned to a participant upon joining a meeting and is only valid for the duration of the meeting. Use this field if you pass the `participant.remove` value for the `method` field.
				 * @example 'D444CD06-2ABB-2FCC-019B-39E41D8DADF7'
				 */
				participant_uuid: z.string().optional(),
				/**
				 * The title displayed in the waiting room. Use this field if you pass the `waiting_room.update` value for the `method` field.
				 * @example 'waiting room title'
				 */
				waiting_room_title: z.string().optional(),
				/**
				 * The description shown in the waiting room. Use this field if you pass the `waiting_room.update` value for the `method` field.
				 * @example 'waiting room description'
				 */
				waiting_room_description: z.string().optional(),
				/**
				 * The Zoom AI mode to start or stop. Use this field if you pass the `ai_companion.start` or `ai_companion.stop` value for the `method` field.
				 * * `questions` — The Zoom AI mode for answering questions.
				 * * `summary` — The Zoom AI mode for generating meeting summaries.
				 * * `all` — Both modes.
				 *
				 * If this field is not provided, `all` is used by default.
				 * @example 'questions'
				 */
				ai_companion_mode: z.enum(["questions", "summary", "all"]).optional().default("all"),
				/**
				 * Whether to retain the meeting transcript when starting or stopping the meeting summary.
				 *
				 * This field applies only when both of these conditions are met:
				 *
				 * * The `method` is `ai_companion.start` or `ai_companion.stop`.
				 * * The `ai_companion_mode` is `summary` or `all`.
				 *
				 * **Note:** This field only takes effect when the account-level setting **Allow users to retain transcripts generated by meeting summary for use by other Zoom AI services** is enabled. If this account-level setting is disabled, this field has no effect.
				 *
				 * If this field is not provided, the behavior follows the user-level setting **Start meeting transcript**.
				 * @example true
				 */
				retain_meeting_transcript: z.boolean().optional(),
				/**
				 * Whether to delete all meeting assets, such as transcripts and summaries, when stopping Zoom AI. Use this field only if you pass the `ai_companion.stop` value for the `method` field **and** the `ai_companion_mode` field is set to `all`.
				 * @example false
				 */
				delete_meeting_assets: z.boolean().optional().default(false),
			})
			.optional(),
	})
	.optional();

export const inMeetingControlPathSchema = z.object({
	meetingId: inMeetingControlPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingLocalRecordingJoinTokenPathMeetingIdSchema = z.int();

/**
 * Whether to bypass the waiting room.
 * @example true
 */
export const meetingLocalRecordingJoinTokenQueryBypassWaitingRoomSchema = z.boolean().optional();

/**
 * Information about the meeting's local recorder join token.
 */
export const meetingLocalRecordingJoinTokenStatus200Schema = z.object({
	/**
	 * The number of seconds the join token is valid for before it expires. This value always returns `120`.
	 * @example 120
	 */
	expire_in: z.literal(120).optional(),
	/**
	 * The join token.
	 * @example '2njt50mj'
	 */
	token: z.string().optional(),
});

export const meetingLocalRecordingJoinTokenStatus400Schema = z.unknown();

export const meetingLocalRecordingJoinTokenStatus404Schema = z.unknown();

export const meetingLocalRecordingJoinTokenStatus429Schema = z.unknown();

export const meetingLocalRecordingJoinTokenResponseSchema =
	meetingLocalRecordingJoinTokenStatus200Schema;

export const meetingLocalRecordingJoinTokenErrorSchema = z.union([
	meetingLocalRecordingJoinTokenStatus400Schema,
	meetingLocalRecordingJoinTokenStatus404Schema,
	meetingLocalRecordingJoinTokenStatus429Schema,
]);

export const meetingLocalRecordingJoinTokenPathSchema = z.object({
	meetingId: meetingLocalRecordingJoinTokenPathMeetingIdSchema,
});

export const meetingLocalRecordingJoinTokenQuerySchema = z.object({
	bypass_waiting_room: meetingLocalRecordingJoinTokenQueryBypassWaitingRoomSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingTokenPathMeetingIdSchema = z.int();

/**
 * The meeting token type.
 * * `closed_caption_token` - The third-party closed caption API token.
 * This defaults to `closed_caption_token`.
 * @example 'closed_caption_token'
 */
export const meetingTokenQueryTypeSchema = z
	.enum(["closed_caption_token"])
	.optional()
	.default("closed_caption_token");

/**
 * Information about the meeting token.
 */
export const meetingTokenStatus200Schema = z.object({
	/**
	 * The generated meeting token.
	 * @example 'https://example.com/closedcaption?id=200610693&ns=GZHkEA==&expire=86400&spparams=id%2Cns%2Cexpire&signature=nYtXJqRKCW'
	 */
	token: z.string().optional(),
});

export const meetingTokenStatus400Schema = z.unknown();

export const meetingTokenStatus404Schema = z.unknown();

export const meetingTokenStatus429Schema = z.unknown();

export const meetingTokenResponseSchema = meetingTokenStatus200Schema;

export const meetingTokenErrorSchema = z.union([
	meetingTokenStatus400Schema,
	meetingTokenStatus404Schema,
	meetingTokenStatus429Schema,
]);

export const meetingTokenPathSchema = z.object({
	meetingId: meetingTokenPathMeetingIdSchema,
});

export const meetingTokenQuerySchema = z.object({
	type: meetingTokenQueryTypeSchema,
});

/**
 * Unique identifier of the meeting (Meeting Number).
 * @example '91498058927'
 */
export const addBatchRegistrantsPathMeetingIdSchema = z.string();

export const addBatchRegistrantsStatus201Schema = z.object({
	registrants: z
		.array(
			z.object({
				/**
				 * Email address of the registrant.
				 * @example 'jchill@example.com'
				 */
				email: z.string().optional(),
				/**
				 * Unique URL using which registrant can join the meeting.
				 * @example 'https://example.com/j/11111'
				 */
				join_url: z.string().optional(),
				/**
				 * Unique identifier of the registrant.
				 * @example '9tboDiHUQAeOnbmudzWa5g'
				 */
				registrant_id: z.string().optional(),
				/**
				 * The participant PIN code is used to authenticate audio participants before they join the meeting.
				 * @example 380303
				 */
				participant_pin_code: z.int().optional(),
			}),
		)
		.optional(),
});

export const addBatchRegistrantsStatus400Schema = z.unknown();

export const addBatchRegistrantsStatus404Schema = z.unknown();

export const addBatchRegistrantsStatus429Schema = z.unknown();

export const addBatchRegistrantsResponseSchema = addBatchRegistrantsStatus201Schema;

export const addBatchRegistrantsErrorSchema = z.union([
	addBatchRegistrantsStatus400Schema,
	addBatchRegistrantsStatus404Schema,
	addBatchRegistrantsStatus429Schema,
]);

export const addBatchRegistrantsBodySchema = z
	.object({
		/**
		 * If a meeting was scheduled with approval_type `1` (manual approval), but you would like to automatically approve the registrants that are added via this API, you can set the value of this field to `true`.
		 *
		 * You **cannot** use this field to change approval setting for a meeting  that was originally scheduled with approval_type `0` (automatic approval).
		 * @example true
		 */
		auto_approve: z.boolean().optional(),
		/**
		 * Send confirmation Email to Registrants
		 * @example true
		 */
		registrants_confirmation_email: z.boolean().optional(),
		registrants: z
			.array(
				z.object({
					/**
					 * Email address of the registrant.
					 * @example 'jchill@example.com'
					 */
					email: z.email(),
					/**
					 * First name of the registrant.
					 * @example 'Jill'
					 */
					first_name: z.string(),
					/**
					 * Last name of the registrant.
					 * @example 'Chill'
					 */
					last_name: z.string().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const addBatchRegistrantsPathSchema = z.object({
	meetingId: addBatchRegistrantsPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer, not a simple integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingInvitationPathMeetingIdSchema = z.int();

/**
 * Meeting Invitation
 * Meeting invitation details.
 */
export const meetingInvitationStatus200Schema = z.object({
	/**
	 * Meeting invitation.
	 * @example 'Jill Chill is inviting you to a scheduled Zoom meeting.\r\n\r\nTopic: My Meeting\r\nTime: Mar 25, 2022 03:32 PM America, Los_Angeles\r\n\r\nJoin Zoom Meeting\r\nhttps://zoom.us/j/55544443210?pwd=8pEkRweVXPV3Ob2KJYgFTRlDtl1gSn.1\r\n\r\nMeeting ID: 555 4444 3210\r\nPasscode: 123456\r\nOne tap mobile\r\n+5678901234,,55544443210#,,,,*123456# US (gg)\r\n\r\nDial by your location\r\n+1 15550100 US (gg)\r\nMeeting ID: 555 4444 3210\r\nPasscode: 123456\r\nFind your local number: https://zoom.us/u/ab12cdef34jh\r\n\r\nJoin by SIP\r\n5550100@zoomcrc.com\r\n\r\nJoin by H.323\r\n192.0.2.1 (US West)\r\nMeeting ID: 555 4444 3210\r\nPasscode: 123456\r\n\r\n'
	 */
	invitation: z.string().optional(),
	/**
	 * A list of SIP phone addresses.
	 */
	sip_links: z.array(z.string()).optional(),
});

export const meetingInvitationStatus400Schema = z.unknown();

export const meetingInvitationStatus404Schema = z.unknown();

export const meetingInvitationStatus429Schema = z.unknown();

export const meetingInvitationResponseSchema = meetingInvitationStatus200Schema;

export const meetingInvitationErrorSchema = z.union([
	meetingInvitationStatus400Schema,
	meetingInvitationStatus404Schema,
	meetingInvitationStatus429Schema,
]);

export const meetingInvitationPathSchema = z.object({
	meetingId: meetingInvitationPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingInviteLinksCreatePathMeetingIdSchema = z.int();

/**
 * Invite Links
 * Invite links response.
 */
export const meetingInviteLinksCreateStatus201Schema = z.object({
	/**
	 * The attendee list.
	 */
	attendees: z
		.array(
			z.object({
				/**
				 * The URL to join the meeting.
				 * @example 'https://example.com/j/11111'
				 */
				join_url: z.string().optional(),
				/**
				 * The user's display name.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
			}),
		)
		.min(1)
		.max(500)
		.optional(),
});

export const meetingInviteLinksCreateStatus400Schema = z.unknown();

export const meetingInviteLinksCreateStatus404Schema = z.unknown();

export const meetingInviteLinksCreateStatus429Schema = z.unknown();

export const meetingInviteLinksCreateResponseSchema = meetingInviteLinksCreateStatus201Schema;

export const meetingInviteLinksCreateErrorSchema = z.union([
	meetingInviteLinksCreateStatus400Schema,
	meetingInviteLinksCreateStatus404Schema,
	meetingInviteLinksCreateStatus429Schema,
]);

/**
 * Invite Links
 * Invite links.
 */
export const meetingInviteLinksCreateBodySchema = z
	.object({
		/**
		 * The attendees list.
		 */
		attendees: z
			.array(
				z.object({
					/**
					 * User display name.
					 * @example 'Jill Chill'
					 */
					name: z.string().max(64),
					/**
					 * Whether to disable participant video when joining the meeting. If not provided or set to `false`, the participant video will follow the meeting's default settings.
					 * @example false
					 */
					disable_video: z.boolean().optional().default(false),
					/**
					 * Whether to disable participant audio when joining the meeting. If not provided or set to `false`, the participant audio will follow the meeting's default settings.
					 * @example false
					 */
					disable_audio: z.boolean().optional().default(false),
				}),
			)
			.min(1)
			.max(500)
			.optional(),
		/**
		 * The invite link's expiration time, in seconds.
		 *
		 * This value defaults to `7200`.
		 * @example 1000
		 */
		ttl: z.int().min(0).max(7776000).optional().default(7200),
	})
	.optional();

export const meetingInviteLinksCreatePathSchema = z.object({
	meetingId: meetingInviteLinksCreatePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long format integer, not an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRegistrantsPathMeetingIdSchema = z.int();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const meetingRegistrantsQueryOccurrenceIdSchema = z.string().optional();

/**
 * Query by the registrant's status.
 * * `pending` - The registration is pending.
 * * `approved` - The registrant is approved.
 * * `denied` - The registration is denied.
 * @example 'pending'
 */
export const meetingRegistrantsQueryStatusSchema = z
	.enum(["pending", "approved", "denied"])
	.optional()
	.default("approved");

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const meetingRegistrantsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * **Deprecated.** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
 * @example 1
 */
export const meetingRegistrantsQueryPageNumberSchema = z.int().optional().default(1);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const meetingRegistrantsQueryNextPageTokenSchema = z.string().optional();

/**
 * Registration List
 * List of users.
 */
export const meetingRegistrantsStatus200Schema = z
	.object({
		/**
		 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
		 * @example 'w7587w4eiyfsudgf'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * **Deprecated.** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
		 * @deprecated
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 20
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * List of registrant objects.
		 */
		registrants: z
			.array(
				z
					.object({
						/**
						 * Registrant ID.
						 * @example '9tboDiHUQAeOnbmudzWa5g'
						 */
						id: z.string().optional(),
					})
					.extend({
						/**
						 * The registrant's address.
						 * @example '1800 Amphibious Blvd.'
						 */
						address: z.string().optional(),
						/**
						 * The registrant's city.
						 * @example 'Mountain View'
						 */
						city: z.string().optional(),
						/**
						 * The registrant's questions and comments.
						 * @example 'Looking forward to the discussion.'
						 */
						comments: z.string().optional(),
						/**
						 * The registrant's two-letter [country code](/docs/api/rest/other-references/abbreviation-lists/#countries).
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Information about custom questions.
						 */
						custom_questions: z
							.array(
								z.object({
									/**
									 * The title of the custom question.
									 * @example 'What do you hope to learn from this?'
									 */
									title: z.string().optional(),
									/**
									 * The custom question's response value. This has a limit of 128 characters.
									 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
									 */
									value: z.string().max(128).optional(),
								}),
							)
							.optional(),
						/**
						 * The registrant's email address. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
						 * @example 'jchill@example.com'
						 */
						email: z.email().max(128),
						/**
						 * The registrant's first name.
						 * @example 'Jill'
						 */
						first_name: z.string().max(64),
						/**
						 * The registrant's industry.
						 * @example 'Food'
						 */
						industry: z.string().optional(),
						/**
						 * The registrant's job title.
						 * @example 'Chef'
						 */
						job_title: z.string().optional(),
						/**
						 * The registrant's last name.
						 * @example 'Chill'
						 */
						last_name: z.string().max(64).optional(),
						/**
						 * The registrant's number of employees.
						 * * `1-20`
						 * * `21-50`
						 * * `51-100`
						 * * `101-250`
						 * * `251-500`
						 * * `501-1,000`
						 * * `1,001-5,000`
						 * * `5,001-10,000`
						 * * `More than 10,000`
						 * @example '1-20'
						 */
						no_of_employees: z
							.enum([
								"",
								"1-20",
								"21-50",
								"51-100",
								"101-250",
								"251-500",
								"501-1,000",
								"1,001-5,000",
								"5,001-10,000",
								"More than 10,000",
							])
							.optional(),
						/**
						 * The registrant's organization.
						 * @example 'Cooking Org'
						 */
						org: z.string().optional(),
						/**
						 * The registrant's phone number.
						 * @example '5550100'
						 */
						phone: z.string().optional(),
						/**
						 * The registrant's purchasing time frame.
						 * * `Within a month`
						 * * `1-3 months`
						 * * `4-6 months`
						 * * `More than 6 months`
						 * * `No timeframe`
						 * @example '1-3 months'
						 */
						purchasing_time_frame: z
							.enum([
								"",
								"Within a month",
								"1-3 months",
								"4-6 months",
								"More than 6 months",
								"No timeframe",
							])
							.optional(),
						/**
						 * The registrant's role in the purchase process.
						 * * `Decision Maker`
						 * * `Evaluator/Recommender`
						 * * `Influencer`
						 * * `Not involved`
						 * @example 'Influencer'
						 */
						role_in_purchase_process: z
							.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
							.optional(),
						/**
						 * The registrant's state or province.
						 * @example 'CA'
						 */
						state: z.string().optional(),
						/**
						 * The registrant's status.
						 * * `approved` - Registrant is approved.
						 * * `denied` - Registrant is denied.
						 * * `pending` - Registrant is waiting for approval.
						 * @example 'approved'
						 */
						status: z.enum(["approved", "denied", "pending"]).optional(),
						/**
						 * The registrant's ZIP or postal code.
						 * @example '94045'
						 */
						zip: z.string().optional(),
					})
					.extend({
						/**
						 * The time when the registrant registered.
						 * @example '2022-03-22T05:59:09Z'
						 */
						create_time: z.iso.datetime({ offset: true }).optional(),
						/**
						 * The URL that an approved registrant can use to join the meeting or webinar.
						 * @example 'https://example.com/j/11111'
						 */
						join_url: z.string().optional(),
						/**
						 * The status of the registrant's registration.
						 *   `approved` - User has been successfully approved for the webinar.
						 *   `pending` - The registration is still pending.
						 *   `denied` - User has been denied from joining the webinar.
						 * @example 'approved'
						 */
						status: z.string().optional(),
						/**
						 * The participant PIN code is used to authenticate audio participants before they join the meeting.
						 * @example 380303
						 */
						participant_pin_code: z.int().optional(),
					}),
			)
			.optional(),
	});

export const meetingRegistrantsStatus400Schema = z.unknown();

export const meetingRegistrantsStatus404Schema = z.unknown();

export const meetingRegistrantsStatus429Schema = z.unknown();

export const meetingRegistrantsResponseSchema = meetingRegistrantsStatus200Schema;

export const meetingRegistrantsErrorSchema = z.union([
	meetingRegistrantsStatus400Schema,
	meetingRegistrantsStatus404Schema,
	meetingRegistrantsStatus429Schema,
]);

export const meetingRegistrantsPathSchema = z.object({
	meetingId: meetingRegistrantsPathMeetingIdSchema,
});

export const meetingRegistrantsQuerySchema = z.object({
	occurrence_id: meetingRegistrantsQueryOccurrenceIdSchema,
	status: meetingRegistrantsQueryStatusSchema,
	page_size: meetingRegistrantsQueryPageSizeSchema,
	page_number: meetingRegistrantsQueryPageNumberSchema,
	next_page_token: meetingRegistrantsQueryNextPageTokenSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRegistrantCreatePathMeetingIdSchema = z.int();

/**
 * A comma-separated list of meeting occurrence IDs. You can get this value with the [Get a meeting](/docs/api-reference/zoom-api/methods#operation/meeting) API.
 * @example '1648194360000,1648367160000'
 */
export const meetingRegistrantCreateQueryOccurrenceIdsSchema = z.string().optional();

export const meetingRegistrantCreateStatus201Schema = z.object({
	/**
	 * The meeting ID.
	 * @example 85746065
	 */
	id: z.int().optional(),
	/**
	 * The URL the registrant can use to join the meeting.
	 *
	 * The API will not return this field if the meeting was [created](/docs/api-reference/zoom-api/methods#operation/meetingCreate) with the `approval_type` field value of `1` (manual approval).
	 * @example 'https://example.com/j/11111'
	 */
	join_url: z.string().optional(),
	/**
	 * The registrant's ID.
	 * @example 'fdgsfh2ey82fuh'
	 */
	registrant_id: z.string().optional(),
	/**
	 * The meeting's start time.
	 * @example '2021-07-13T21:44:51Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The meeting's topic.
	 * @example 'My Meeting'
	 */
	topic: z.string().max(200).optional(),
	/**
	 * Array of occurrence objects.
	 */
	occurrences: z
		.array(
			z.object({
				/**
				 * Duration.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
				/**
				 * Start time.
				 * @example '2022-03-25T07:46:00Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Occurrence status.
				 * @example 'available'
				 */
				status: z.string().optional(),
			}),
		)
		.optional(),
	/**
	 * The participant PIN code is used to authenticate audio participants before they join the meeting.
	 * @example 380303
	 */
	participant_pin_code: z.int().optional(),
});

export const meetingRegistrantCreateStatus400Schema = z.unknown();

export const meetingRegistrantCreateStatus404Schema = z.unknown();

export const meetingRegistrantCreateStatus429Schema = z.unknown();

export const meetingRegistrantCreateResponseSchema = meetingRegistrantCreateStatus201Schema;

export const meetingRegistrantCreateErrorSchema = z.union([
	meetingRegistrantCreateStatus400Schema,
	meetingRegistrantCreateStatus404Schema,
	meetingRegistrantCreateStatus429Schema,
]);

/**
 * Information about the meeting registrant.
 */
export const meetingRegistrantCreateBodySchema = z
	.object({
		/**
		 * The registrant's first name.
		 * @example 'Jill'
		 */
		first_name: z.string().max(64),
		/**
		 * The registrant's last name.
		 * @example 'Chill'
		 */
		last_name: z.string().max(64).optional(),
		/**
		 * The registrant's email address.
		 * @example 'jchill@example.com'
		 */
		email: z.email().max(128),
		/**
		 * The registrant's address.
		 * @example '1800 Amphibious Blvd.'
		 */
		address: z.string().optional(),
		/**
		 * The registrant's city.
		 * @example 'Mountain View'
		 */
		city: z.string().optional(),
		/**
		 * The registrant's state or province.
		 * @example 'CA'
		 */
		state: z.string().optional(),
		/**
		 * The registrant's ZIP or postal code.
		 * @example '94045'
		 */
		zip: z.string().optional(),
		/**
		 * The registrant's two-letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries).
		 * @example 'US'
		 */
		country: z.string().optional(),
		/**
		 * The registrant's phone number.
		 * @example '5550100'
		 */
		phone: z.string().optional(),
		/**
		 * The registrant's questions and comments.
		 * @example 'Looking forward to the discussion.'
		 */
		comments: z.string().optional(),
		/**
		 * Information about custom questions.
		 */
		custom_questions: z
			.array(
				z.object({
					/**
					 * The title of the custom question.
					 * @example 'What do you hope to learn from this?'
					 */
					title: z.string().optional(),
					/**
					 * The custom question's response value. This has a limit of 128 characters.
					 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
					 */
					value: z.string().max(128).optional(),
				}),
			)
			.optional(),
		/**
		 * The registrant's industry.
		 * @example 'Food'
		 */
		industry: z.string().optional(),
		/**
		 * The registrant's job title.
		 * @example 'Chef'
		 */
		job_title: z.string().optional(),
		/**
		 * The registrant's number of employees:
		 * * `1-20`
		 * * `21-50`
		 * * `51-100`
		 * * `101-500`
		 * * `500-1,000`
		 * * `1,001-5,000`
		 * * `5,001-10,000`
		 * * `More than 10,000`
		 * @example '1-20'
		 */
		no_of_employees: z
			.enum([
				"",
				"1-20",
				"21-50",
				"51-100",
				"101-500",
				"500-1,000",
				"1,001-5,000",
				"5,001-10,000",
				"More than 10,000",
			])
			.optional(),
		/**
		 * The registrant's organization.
		 * @example 'Cooking Org'
		 */
		org: z.string().optional(),
		/**
		 * The registrant's purchasing time frame:
		 * * `Within a month`
		 * * `1-3 months`
		 * * `4-6 months`
		 * * `More than 6 months`
		 * * `No timeframe`
		 * @example '1-3 months'
		 */
		purchasing_time_frame: z
			.enum([
				"",
				"Within a month",
				"1-3 months",
				"4-6 months",
				"More than 6 months",
				"No timeframe",
			])
			.optional(),
		/**
		 * The registrant's role in the purchase process:
		 * * `Decision Maker`
		 * * `Evaluator/Recommender`
		 * * `Influencer`
		 * * `Not involved`
		 * @example 'Influencer'
		 */
		role_in_purchase_process: z
			.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
			.optional(),
	})
	.extend({
		/**
		 * The registrant's language preference for confirmation emails:
		 * * `en-US` &mdash; English (US)
		 * * `de-DE` &mdash; German (Germany)
		 * * `es-ES` &mdash; Spanish (Spain)
		 * * `fr-FR` &mdash; French (France)
		 * * `jp-JP` &mdash; Japanese
		 * * `pt-PT` &mdash; Portuguese (Portugal)
		 * * `ru-RU` &mdash; Russian
		 * * `zh-CN` &mdash; Chinese (PRC)
		 * * `zh-TW` &mdash; Chinese (Taiwan)
		 * * `ko-KO` &mdash; Korean
		 * * `it-IT` &mdash; Italian (Italy)
		 * * `vi-VN` &mdash; Vietnamese
		 * * `pl-PL` &mdash; Polish
		 * * `Tr-TR` &mdash; Turkish
		 * @example 'en-US'
		 */
		language: z
			.enum([
				"en-US",
				"de-DE",
				"es-ES",
				"fr-FR",
				"jp-JP",
				"pt-PT",
				"ru-RU",
				"zh-CN",
				"zh-TW",
				"ko-KO",
				"it-IT",
				"vi-VN",
				"pl-PL",
				"Tr-TR",
			])
			.optional(),
	})
	.extend({
		/**
		 * If a meeting was scheduled with the `approval_type` field value of `1` (manual approval) but you want to automatically approve meeting registrants, set the value of this field to `true`.
		 *
		 * **Note:** You cannot use this field to change approval setting for a meeting originally scheduled with the `approval_type` field value of `0` (automatic approval).
		 * @example true
		 */
		auto_approve: z.boolean().optional(),
	})
	.optional();

export const meetingRegistrantCreatePathSchema = z.object({
	meetingId: meetingRegistrantCreatePathMeetingIdSchema,
});

export const meetingRegistrantCreateQuerySchema = z.object({
	occurrence_ids: meetingRegistrantCreateQueryOccurrenceIdsSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long format integer, not a simple integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRegistrantsQuestionsGetPathMeetingIdSchema = z.int();

/**
 * Meeting Registrant Questions
 * Meeting registrant questions.
 */
export const meetingRegistrantsQuestionsGetStatus200Schema = z.object({
	/**
	 * Array of custom questions for registrants.
	 */
	custom_questions: z
		.array(
			z.object({
				/**
				 * Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.
				 */
				answers: z.array(z.string()).optional(),
				/**
				 * Whether or not the custom question is required to be answered by participants or not.
				 * @example true
				 */
				required: z.boolean().optional(),
				/**
				 * Title of the custom question.
				 * @example 'How are you?'
				 */
				title: z.string().optional(),
				/**
				 * Type of the question being asked.
				 * @example 'short'
				 */
				type: z.union([z.literal("short"), z.literal("single")]).optional(),
			}),
		)
		.optional(),
	/**
	 * Array of registrant questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * Field name of the question.
				 * @example 'last_name'
				 */
				field_name: z
					.enum([
						"last_name",
						"address",
						"city",
						"country",
						"zip",
						"state",
						"phone",
						"industry",
						"org",
						"job_title",
						"purchasing_time_frame",
						"role_in_purchase_process",
						"no_of_employees",
						"comments",
					])
					.optional(),
				/**
				 * Whether or not the displayed fields are required to be filled out by registrants.
				 * @example true
				 */
				required: z.boolean().optional(),
			}),
		)
		.optional(),
});

export const meetingRegistrantsQuestionsGetStatus400Schema = z.unknown();

export const meetingRegistrantsQuestionsGetStatus404Schema = z.unknown();

export const meetingRegistrantsQuestionsGetStatus429Schema = z.unknown();

export const meetingRegistrantsQuestionsGetResponseSchema =
	meetingRegistrantsQuestionsGetStatus200Schema;

export const meetingRegistrantsQuestionsGetErrorSchema = z.union([
	meetingRegistrantsQuestionsGetStatus400Schema,
	meetingRegistrantsQuestionsGetStatus404Schema,
	meetingRegistrantsQuestionsGetStatus429Schema,
]);

export const meetingRegistrantsQuestionsGetPathSchema = z.object({
	meetingId: meetingRegistrantsQuestionsGetPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRegistrantQuestionUpdatePathMeetingIdSchema = z.int();

export const meetingRegistrantQuestionUpdateStatus204Schema = z.void();

export const meetingRegistrantQuestionUpdateStatus400Schema = z.unknown();

export const meetingRegistrantQuestionUpdateStatus404Schema = z.unknown();

export const meetingRegistrantQuestionUpdateStatus429Schema = z.unknown();

export const meetingRegistrantQuestionUpdateResponseSchema =
	meetingRegistrantQuestionUpdateStatus204Schema;

export const meetingRegistrantQuestionUpdateErrorSchema = z.union([
	meetingRegistrantQuestionUpdateStatus400Schema,
	meetingRegistrantQuestionUpdateStatus404Schema,
	meetingRegistrantQuestionUpdateStatus429Schema,
]);

/**
 * Meeting Registrant Questions
 * Meeting Registrant Questions
 */
export const meetingRegistrantQuestionUpdateBodySchema = z
	.object({
		/**
		 * Array of Registrant Custom Questions
		 */
		custom_questions: z
			.array(
				z.object({
					/**
					 * Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.
					 */
					answers: z.array(z.string()).optional(),
					/**
					 * Indicates whether or not the custom question is required to be answered by participants or not.
					 * @example true
					 */
					required: z.boolean().optional(),
					/**
					 * Title of the custom question.
					 * @example 'How are you?'
					 */
					title: z.string().optional(),
					/**
					 * The type of question being asked.
					 * @example 'short'
					 */
					type: z.union([z.literal("short"), z.literal("single")]).optional(),
				}),
			)
			.optional(),
		/**
		 * Array of registrant questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The question's field name.
					 * @example 'last_name'
					 */
					field_name: z
						.enum([
							"last_name",
							"address",
							"city",
							"country",
							"zip",
							"state",
							"phone",
							"industry",
							"org",
							"job_title",
							"purchasing_time_frame",
							"role_in_purchase_process",
							"no_of_employees",
							"comments",
						])
						.optional(),
					/**
					 * Indicates whether or not the displayed fields are required to be filled out by registrants.
					 * @example true
					 */
					required: z.boolean().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const meetingRegistrantQuestionUpdatePathSchema = z.object({
	meetingId: meetingRegistrantQuestionUpdatePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a `long` format integer, not as a simple integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRegistrantStatusPathMeetingIdSchema = z.int();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const meetingRegistrantStatusQueryOccurrenceIdSchema = z.string().optional();

export const meetingRegistrantStatusStatus204Schema = z.void();

export const meetingRegistrantStatusStatus400Schema = z.unknown();

export const meetingRegistrantStatusStatus404Schema = z.unknown();

export const meetingRegistrantStatusStatus429Schema = z.unknown();

export const meetingRegistrantStatusResponseSchema = meetingRegistrantStatusStatus204Schema;

export const meetingRegistrantStatusErrorSchema = z.union([
	meetingRegistrantStatusStatus400Schema,
	meetingRegistrantStatusStatus404Schema,
	meetingRegistrantStatusStatus429Schema,
]);

export const meetingRegistrantStatusBodySchema = z
	.object({
		/**
		 * Registrant status.
		 *  `approve` - Approve registrant.
		 *  `cancel` - Cancel previously approved registrant's registration.
		 *  `deny` - Deny registrant.
		 * @example 'approve'
		 */
		action: z.union([z.literal("approve"), z.literal("cancel"), z.literal("deny")]),
		/**
		 * List of registrants.
		 */
		registrants: z
			.array(
				z.object({
					/**
					 * @example 'jchill@example.com'
					 */
					email: z.string().optional(),
					/**
					 * @example '9tboDiHUQAeOnbmudzWa5g'
					 */
					id: z.string().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const meetingRegistrantStatusPathSchema = z.object({
	meetingId: meetingRegistrantStatusPathMeetingIdSchema,
});

export const meetingRegistrantStatusQuerySchema = z.object({
	occurrence_id: meetingRegistrantStatusQueryOccurrenceIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRegistrantGetPathMeetingIdSchema = z.int();

/**
 * The registrant ID.
 * @example '9tboDiHUQAeOnbmudzWa5g'
 */
export const meetingRegistrantGetPathRegistrantIdSchema = z.string();

/**
 * Meeting Registrant
 */
export const meetingRegistrantGetStatus200Schema = z
	.object({
		/**
		 * @example '9tboDiHUQAeOnbmudzWa5g'
		 */
		id: z.string().optional(),
	})
	.extend({
		/**
		 * The registrant's address.
		 * @example '1800 Amphibious Blvd.'
		 */
		address: z.string().optional(),
		/**
		 * The registrant's city.
		 * @example 'Mountain View'
		 */
		city: z.string().optional(),
		/**
		 * The registrant's questions and comments.
		 * @example 'Looking forward to the discussion.'
		 */
		comments: z.string().optional(),
		/**
		 * The registrant's two-letter [country code](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#countries).
		 * @example 'US'
		 */
		country: z.string().optional(),
		/**
		 * Information about custom questions.
		 */
		custom_questions: z
			.array(
				z.object({
					/**
					 * The title of the custom question.
					 * @example 'What do you hope to learn from this?'
					 */
					title: z.string().optional(),
					/**
					 * The custom question's response value. This has a limit of 128 characters.
					 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
					 */
					value: z.string().max(128).optional(),
				}),
			)
			.optional(),
		/**
		 * The registrant's email address. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
		 * @example 'jchill@example.com'
		 */
		email: z.email().max(128),
		/**
		 * The registrant's first name.
		 * @example 'Jill'
		 */
		first_name: z.string().max(64),
		/**
		 * The registrant's industry.
		 * @example 'Food'
		 */
		industry: z.string().optional(),
		/**
		 * The registrant's job title.
		 * @example 'Chef'
		 */
		job_title: z.string().optional(),
		/**
		 * The registrant's last name.
		 * @example 'Chill'
		 */
		last_name: z.string().max(64).optional(),
		/**
		 * The registrant's number of employees.
		 * * `1-20`
		 * * `21-50`
		 * * `51-100`
		 * * `101-250`
		 * * `251-500`
		 * * `501-1,000`
		 * * `1,001-5,000`
		 * * `5,001-10,000`
		 * * `More than 10,000`
		 * @example '1-20'
		 */
		no_of_employees: z
			.enum([
				"",
				"1-20",
				"21-50",
				"51-100",
				"101-250",
				"251-500",
				"501-1,000",
				"1,001-5,000",
				"5,001-10,000",
				"More than 10,000",
			])
			.optional(),
		/**
		 * The registrant's organization.
		 * @example 'Cooking Org'
		 */
		org: z.string().optional(),
		/**
		 * The registrant's phone number.
		 * @example '5550100'
		 */
		phone: z.string().optional(),
		/**
		 * The registrant's purchasing time frame.
		 * * `Within a month`
		 * * `1-3 months`
		 * * `4-6 months`
		 * * `More than 6 months`
		 * * `No timeframe`
		 * @example '1-3 months'
		 */
		purchasing_time_frame: z
			.enum([
				"",
				"Within a month",
				"1-3 months",
				"4-6 months",
				"More than 6 months",
				"No timeframe",
			])
			.optional(),
		/**
		 * The registrant's role in the purchase process.
		 * * `Decision Maker`
		 * * `Evaluator/Recommender`
		 * * `Influencer`
		 * * `Not involved`
		 * @example 'Influencer'
		 */
		role_in_purchase_process: z
			.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
			.optional(),
		/**
		 * The registrant's state or province.
		 * @example 'CA'
		 */
		state: z.string().optional(),
		/**
		 * The registrant's status.
		 * * `approved` - Registrant is approved.
		 * * `denied` - Registrant is denied.
		 * * `pending` - Registrant is waiting for approval.
		 * @example 'approved'
		 */
		status: z.enum(["approved", "denied", "pending"]).optional(),
		/**
		 * The registrant's ZIP or postal code.
		 * @example '94045'
		 */
		zip: z.string().optional(),
	})
	.extend({
		/**
		 * The registrant's registration date and time.
		 * @example '2022-03-22T05:58:44Z'
		 */
		create_time: z.iso.datetime({ offset: true }).optional(),
		/**
		 * The URL with which the approved registrant can join the meeting.
		 * @example 'https://example.com/j/11111'
		 */
		join_url: z.url().optional(),
		/**
		 * The registrant's registration status.
		 * * `approved` - The registrant is approved to join the meeting.
		 * * `pending` - The registrant's registration is pending.
		 * * `denied` - The registrant was declined to join the meeting.
		 * @example 'approved'
		 */
		status: z.enum(["approved", "pending", "denied"]).optional(),
		/**
		 * The participant PIN code is used to authenticate audio participants before they join the meeting.
		 * @example 380303
		 */
		participant_pin_code: z.int().optional(),
	});

export const meetingRegistrantGetStatus400Schema = z.unknown();

export const meetingRegistrantGetStatus404Schema = z.unknown();

export const meetingRegistrantGetStatus429Schema = z.unknown();

export const meetingRegistrantGetResponseSchema = meetingRegistrantGetStatus200Schema;

export const meetingRegistrantGetErrorSchema = z.union([
	meetingRegistrantGetStatus400Schema,
	meetingRegistrantGetStatus404Schema,
	meetingRegistrantGetStatus429Schema,
]);

export const meetingRegistrantGetPathSchema = z.object({
	meetingId: meetingRegistrantGetPathMeetingIdSchema,
	registrantId: meetingRegistrantGetPathRegistrantIdSchema,
});

/**
 * The meeting ID.
 * @example 91498058927
 */
export const meetingregistrantdeletePathMeetingIdSchema = z.int();

/**
 * The meeting registrant ID.
 * @example '9tboDiHUQAeOnbmudzWa5g'
 */
export const meetingregistrantdeletePathRegistrantIdSchema = z.string();

/**
 * The meeting occurrence ID.
 * @example 'approved'
 */
export const meetingregistrantdeleteQueryOccurrenceIdSchema = z.string().optional();

export const meetingregistrantdeleteStatus204Schema = z.void();

export const meetingregistrantdeleteStatus400Schema = z.unknown();

export const meetingregistrantdeleteStatus404Schema = z.unknown();

export const meetingregistrantdeleteStatus429Schema = z.unknown();

export const meetingregistrantdeleteResponseSchema = meetingregistrantdeleteStatus204Schema;

export const meetingregistrantdeleteErrorSchema = z.union([
	meetingregistrantdeleteStatus400Schema,
	meetingregistrantdeleteStatus404Schema,
	meetingregistrantdeleteStatus429Schema,
]);

export const meetingregistrantdeletePathSchema = z.object({
	meetingId: meetingregistrantdeletePathMeetingIdSchema,
	registrantId: meetingregistrantdeletePathRegistrantIdSchema,
});

export const meetingregistrantdeleteQuerySchema = z.object({
	occurrence_id: meetingregistrantdeleteQueryOccurrenceIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingLiveStreamingJoinTokenPathMeetingIdSchema = z.int();

/**
 * Information about the meeting's join token.
 */
export const meetingLiveStreamingJoinTokenStatus200Schema = z.object({
	/**
	 * The number of seconds the join token is valid for before it expires. This value always returns `120`.
	 * @example 120
	 */
	expire_in: z.literal(120).optional(),
	/**
	 * The join token.
	 * @example '2njt50mj'
	 */
	token: z.string().optional(),
});

export const meetingLiveStreamingJoinTokenStatus400Schema = z.unknown();

export const meetingLiveStreamingJoinTokenStatus404Schema = z.unknown();

export const meetingLiveStreamingJoinTokenStatus429Schema = z.unknown();

export const meetingLiveStreamingJoinTokenResponseSchema =
	meetingLiveStreamingJoinTokenStatus200Schema;

export const meetingLiveStreamingJoinTokenErrorSchema = z.union([
	meetingLiveStreamingJoinTokenStatus400Schema,
	meetingLiveStreamingJoinTokenStatus404Schema,
	meetingLiveStreamingJoinTokenStatus429Schema,
]);

export const meetingLiveStreamingJoinTokenPathSchema = z.object({
	meetingId: meetingLiveStreamingJoinTokenPathMeetingIdSchema,
});

/**
 * Unique identifier of the meeting.
 * @example '93398114182'
 */
export const getMeetingLiveStreamDetailsPathMeetingIdSchema = z.string();

export const getMeetingLiveStreamDetailsStatus200Schema = z.object({
	/**
	 * Live streaming page URL. This is the URL using which anyone can view the livestream of the meeting.
	 * @example 'https://example.com/livestream/123'
	 */
	page_url: z.string().optional(),
	/**
	 * Stream Key.
	 * @example 'contact-ic@example.com'
	 */
	stream_key: z.string().optional(),
	/**
	 * Stream URL.
	 * @example 'https://example.com/livestream'
	 */
	stream_url: z.string().optional(),
	/**
	 * The number of pixels in each dimension that the video camera can display.
	 * @example '720p'
	 */
	resolution: z.string().optional(),
});

export const getMeetingLiveStreamDetailsStatus400Schema = z.unknown();

export const getMeetingLiveStreamDetailsStatus404Schema = z.unknown();

export const getMeetingLiveStreamDetailsStatus429Schema = z.unknown();

export const getMeetingLiveStreamDetailsResponseSchema = getMeetingLiveStreamDetailsStatus200Schema;

export const getMeetingLiveStreamDetailsErrorSchema = z.union([
	getMeetingLiveStreamDetailsStatus400Schema,
	getMeetingLiveStreamDetailsStatus404Schema,
	getMeetingLiveStreamDetailsStatus429Schema,
]);

export const getMeetingLiveStreamDetailsPathSchema = z.object({
	meetingId: getMeetingLiveStreamDetailsPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingLiveStreamUpdatePathMeetingIdSchema = z.int();

export const meetingLiveStreamUpdateStatus204Schema = z.void();

export const meetingLiveStreamUpdateStatus400Schema = z.unknown();

export const meetingLiveStreamUpdateStatus404Schema = z.unknown();

export const meetingLiveStreamUpdateStatus429Schema = z.unknown();

export const meetingLiveStreamUpdateResponseSchema = meetingLiveStreamUpdateStatus204Schema;

export const meetingLiveStreamUpdateErrorSchema = z.union([
	meetingLiveStreamUpdateStatus400Schema,
	meetingLiveStreamUpdateStatus404Schema,
	meetingLiveStreamUpdateStatus429Schema,
]);

/**
 * Meeting
 */
export const meetingLiveStreamUpdateBodySchema = z
	.object({
		/**
		 * The live stream page URL.
		 * @example 'https://example.com/livestream/123'
		 */
		page_url: z.url().max(1024),
		/**
		 * Stream name and key.
		 * @example 'contact-it@example.com'
		 */
		stream_key: z.string().max(512),
		/**
		 * Streaming URL.
		 * @example 'https://example.com/livestream'
		 */
		stream_url: z.string().max(1024),
		/**
		 * The number of pixels in each dimension that the video camera can display, required when a user enables 1080p. Use a value of `720p` or `1080p`
		 * @example '720p'
		 */
		resolution: z.string().optional(),
	})
	.optional();

export const meetingLiveStreamUpdatePathSchema = z.object({
	meetingId: meetingLiveStreamUpdatePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingLiveStreamStatusUpdatePathMeetingIdSchema = z.int();

export const meetingLiveStreamStatusUpdateStatus204Schema = z.void();

export const meetingLiveStreamStatusUpdateStatus400Schema = z.unknown();

export const meetingLiveStreamStatusUpdateStatus404Schema = z.unknown();

export const meetingLiveStreamStatusUpdateStatus429Schema = z.unknown();

export const meetingLiveStreamStatusUpdateResponseSchema =
	meetingLiveStreamStatusUpdateStatus204Schema;

export const meetingLiveStreamStatusUpdateErrorSchema = z.union([
	meetingLiveStreamStatusUpdateStatus400Schema,
	meetingLiveStreamStatusUpdateStatus404Schema,
	meetingLiveStreamStatusUpdateStatus429Schema,
]);

/**
 * Meeting
 */
export const meetingLiveStreamStatusUpdateBodySchema = z
	.object({
		/**
		 * The meeting's livestream status.
		 * * `start` - Start a livestream.
		 * * `stop` - Stop an ongoing livestream.
		 * * `mode` - Control a livestream view at runtime.
		 * @example 'start'
		 */
		action: z.enum(["start", "stop", "mode"]).optional(),
		/**
		 * The meeting's livestreaming settings.
		 */
		settings: z
			.object({
				/**
				 * Whether to display the name of the active speaker during a meeting's livestream. Use this field if you pass the `start` value for the `action` field.
				 * @example true
				 */
				active_speaker_name: z.boolean().optional(),
				/**
				 * The display name of the meeting's livestream. Use this field if you pass the `start` value for the `action` field.
				 * @example 'Jill Chill'
				 */
				display_name: z.string().min(1).max(50).optional(),
				/**
				 * The layout of the meeting's livestream. Use this field if you pass the `start` or `mode` value for the `action` field.
				 * * `follow_host` - Follow host view.
				 * * `gallery_view` - Gallery view.
				 * * `speaker_view` - Speaker view.
				 * @example 'follow_host'
				 */
				layout: z
					.enum(["follow_host", "gallery_view", "speaker_view"])
					.optional()
					.default("follow_host"),
				/**
				 * The livestream's closed caption type for this session. Use this field if you pass the `start` or `mode` value for the `action` field.
				 * * `burnt-in` - Burnt in captions.
				 * * `embedded` - Embedded captions.
				 * * `off` - Turn off captions.
				 * @example 'burnt-in'
				 */
				close_caption: z.enum(["burnt-in", "embedded", "off"]).optional().default("burnt-in"),
			})
			.optional(),
	})
	.optional();

export const meetingLiveStreamStatusUpdatePathSchema = z.object({
	meetingId: meetingLiveStreamStatusUpdatePathMeetingIdSchema,
});

/**
 * To get a meeting's transcript, provide the meeting ID or meeting UUID. If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To get a webinar's transcript, provide the webinar ID or the webinar UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID contains any `/` characters, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const getMeetingTranscriptPathMeetingIdSchema = z.string();

export const getMeetingTranscriptStatus200Schema = z.object({
	/**
	 * The meeting ID
	 * @example 'uaFkQyFCSwya8iNYtkAw3A=='
	 */
	meeting_id: z.string().optional(),
	/**
	 * The user account's unique identifier.
	 * @example 'Cx3wERazSgup7ZWRHQM8-w'
	 */
	account_id: z.string().optional(),
	/**
	 * The meeting topic.
	 * @example 'My Personal Meeting'
	 */
	meeting_topic: z.string().optional(),
	/**
	 * ID of the user set as the host of the meeting.
	 * @example '_0ctZtY0REqWalTmwvrdIw'
	 */
	host_id: z.string().optional(),
	/**
	 * The date and time that the meeting's transcript was created.
	 * @example '2025-06-27T13:48:24Z'
	 */
	transcript_created_time: z.string().optional(),
	/**
	 * Whether the meeting transcript is available for download.
	 * `true`: The transcript is ready and `download_url` will be returned.
	 * `false`: The transcript cannot be downloaded. and the `download_restriction_reason` field will be returned instead with the explanation.
	 *
	 * Only when `can_download` is `true`, the transcript file can be accessed.
	 * @example true
	 */
	can_download: z.boolean().optional(),
	/**
	 * Auto-delete status of a meeting's transcript
	 *
	 * Prerequisite: To get the auto-delete status, the host of the recording must have the recording setting **Delete cloud recordings after a specified number of days** enabled.
	 * @example true
	 */
	auto_delete: z.boolean().optional(),
	/**
	 * The date when the recording will be auto-deleted when `auto_delete` is true. Otherwise, no date will be returned.
	 * @example '2052-11-07'
	 */
	auto_delete_date: z.string().optional(),
	/**
	 * The URL to download the transcript.
	 *
	 * This field is only present when `can_download` is `true`. If present, `download_restriction_reason` will not be included."
	 *
	 *
	 * If a user has authorized and installed your OAuth app that contains recording scopes, use  the user's [OAuth access token](https://developers.zoom.us/docs/integrations/oauth/) to download the file. Set the `access_token` as a Bearer token in the Authorization header. For example:
	 *
	 * `curl -H 'Authorization: Bearer <ACCESS_TOKEN>' https://{{base-domain}}/rec/archive/download/xyz`.
	 * @example 'https://example.com/rec/meeting/transcript/download/YDztop0PYLrAQat616a1q1H86RM4jf1Bf3p42a4Ap1jV3bWAJAE.jjixtQU52SEwrsuJ'
	 */
	download_url: z.string().nullish(),
	/**
	 * If `can_download` is false, this field provides the reason why the transcript cannot be downloaded.
	 *
	 * This field is only present when `can_download` is `false`. If present, `download_url` will not be included."
	 *
	 * | Value                | Description                                                                                  |
	 * | -------------------- | -------------------------------------------------------------------------------------------- |
	 * | `DELETED_OR_TRASHED` | The transcript has been deleted or moved to trash and is no longer available.                |
	 * | `UNSUPPORTED`        | The transcript format is not supported for download. |
	 * | `NO_TRANSCRIPT_DATA` | No transcript data exists for the meeting.                                                   |
	 * | `NOT_READY`          | The transcript is still being processed and not yet ready for download.                      |
	 *
	 * @example 'NOT_READY'
	 */
	download_restriction_reason: z
		.enum(["DELETED_OR_TRASHED", "UNSUPPORTED", "NO_TRANSCRIPT_DATA", "NOT_READY"])
		.nullish(),
});

export const getMeetingTranscriptStatus403Schema = z.unknown();

export const getMeetingTranscriptStatus404Schema = z.unknown();

export const getMeetingTranscriptStatus429Schema = z.unknown();

export const getMeetingTranscriptResponseSchema = getMeetingTranscriptStatus200Schema;

export const getMeetingTranscriptErrorSchema = z.union([
	getMeetingTranscriptStatus403Schema,
	getMeetingTranscriptStatus404Schema,
	getMeetingTranscriptStatus429Schema,
]);

export const getMeetingTranscriptPathSchema = z.object({
	meetingId: getMeetingTranscriptPathMeetingIdSchema,
});

/**
 * To delete a meeting's transcript, provide the meeting ID or meeting's unique universal identifier (UUID). If the meeting ID is provided instead of UUID, the response will be for the latest meeting instance.
 * To delete a webinar's transcript, provide the webinar ID or the webinar's UUID. If the webinar ID is provided instead of UUID, the response will be for the latest webinar instance.
 * If a UUID starts with `/` or contains `//`, like `/ajXp112QmuoKj4854875==`, you must **double encode** the UUID before making an API request.
 * @example 'atsXxhSEQWit9t+U02HXNQ=='
 */
export const deleteMeetingTranscriptPathMeetingIdSchema = z.string();

export const deleteMeetingTranscriptStatus204Schema = z.void();

export const deleteMeetingTranscriptStatus400Schema = z.unknown();

export const deleteMeetingTranscriptStatus403Schema = z.unknown();

export const deleteMeetingTranscriptStatus404Schema = z.unknown();

export const deleteMeetingTranscriptStatus429Schema = z.unknown();

export const deleteMeetingTranscriptResponseSchema = deleteMeetingTranscriptStatus204Schema;

export const deleteMeetingTranscriptErrorSchema = z.union([
	deleteMeetingTranscriptStatus400Schema,
	deleteMeetingTranscriptStatus403Schema,
	deleteMeetingTranscriptStatus404Schema,
	deleteMeetingTranscriptStatus429Schema,
]);

export const deleteMeetingTranscriptPathSchema = z.object({
	meetingId: deleteMeetingTranscriptPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 * When storing this value in your database, store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingRTMSStatusUpdatePathMeetingIdSchema = z.int();

export const meetingRTMSStatusUpdateStatus204Schema = z.void();

export const meetingRTMSStatusUpdateStatus400Schema = z.unknown();

export const meetingRTMSStatusUpdateStatus403Schema = z.unknown();

export const meetingRTMSStatusUpdateStatus404Schema = z.unknown();

export const meetingRTMSStatusUpdateStatus429Schema = z.unknown();

export const meetingRTMSStatusUpdateResponseSchema = meetingRTMSStatusUpdateStatus204Schema;

export const meetingRTMSStatusUpdateErrorSchema = z.union([
	meetingRTMSStatusUpdateStatus400Schema,
	meetingRTMSStatusUpdateStatus403Schema,
	meetingRTMSStatusUpdateStatus404Schema,
	meetingRTMSStatusUpdateStatus429Schema,
]);

/**
 * Meeting
 */
export const meetingRTMSStatusUpdateBodySchema = z
	.object({
		/**
		 * The participant's RTMS app status.
		 * * `start` - Start an RTMS app.
		 * * `stop` - Stop an ongoing RTMS app.
		 * * `pause` - Pause an ongoing RTMS app.
		 * * `resume` - Resume a paused RTMS app.
		 * @example 'start'
		 */
		action: z.enum(["start", "stop", "pause", "resume"]).optional(),
		/**
		 * The participant's RTMS app settings.
		 */
		settings: z
			.object({
				/**
				 * The participant's user ID. This field is optional. If not provided, the user ID will be automatically obtained from the authentication token. This value matches the `id` field in the [**Get a user**](/docs/api/users/#tag/users/GET/users/{userId}) API response. Use this field if you pass the `start`, `stop`, `pause` or `resume` value for the `action` field.
				 * @example '30R7kT7bTIKSNUFEuH_Qlg'
				 */
				participant_user_id: z.string().optional(),
				/**
				 * The unique identifier of the authorized app, configured in the Account Settings under **Allow apps to access meeting content**. This app must have host approval to access in-meeting content. Use this field if you pass the `start`, `stop`, `pause` or `resume` value for the `action` field.
				 * @example 'a_Zu0X_FVBUycmEi9ms5hg'
				 */
				client_id: z.string(),
			})
			.optional(),
	})
	.optional();

export const meetingRTMSStatusUpdatePathSchema = z.object({
	meetingId: meetingRTMSStatusUpdatePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long format integer and **not** an integer. Meeting IDs can be more than 10 digits.
 * @example 85746065
 */
export const meetingPathMeetingIdSchema = z.int();

/**
 * Meeting occurrence ID. Provide this field to view meeting details of a particular occurrence of the [recurring meeting](https://support.zoom.us/hc/en-us/articles/214973206-Scheduling-Recurring-Meetings).
 * @example '1648194360000'
 */
export const meetingQueryOccurrenceIdSchema = z.string().optional();

/**
 * Set this field's value to `true` to view meeting details of all previous occurrences of a [recurring meeting](https://support.zoom.us/hc/en-us/articles/214973206-Scheduling-Recurring-Meetings).
 * @example true
 */
export const meetingQueryShowPreviousOccurrencesSchema = z.boolean().optional();

/**
 * Meeting object.
 */
export const meetingStatus200Schema = z.object({
	/**
	 * The ID of the user who scheduled this meeting on behalf of the host.
	 * @example 'kFFvsJc-Q1OSxaJQLvaa_A'
	 */
	assistant_id: z.string().optional(),
	/**
	 * The meeting host's email address.
	 * @example 'jchill@example.com'
	 */
	host_email: z.email().optional(),
	/**
	 * The ID of the user who is set as the meeting host.
	 * @example '30R7kT7bTIKSNUFEuH_Qlg'
	 */
	host_id: z.string().optional(),
	/**
	 * [Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in **long** format, represented as int64 data type in JSON, also known as the meeting number.
	 * @example 97763643886
	 */
	id: z.int().optional(),
	/**
	 * Unique meeting ID. Each meeting instance generates its own meeting UUID - after a meeting ends, a new UUID is generated for the next instance of the meeting. Retrieve a list of UUIDs from past meeting instances using the [**List past meeting instances**](/docs/api/rest/reference/zoom-api/methods#operation/pastMeetings) API. [Double encode](/docs/api/rest/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a `/` or contains `//` in it.
	 *
	 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
	 */
	uuid: z.string().optional(),
	/**
	 * The URL that registrants can use to register for a meeting. This field is only returned for meetings that have enabled registration.
	 * @example 'https://example.com/meeting/register/7ksAkRCoEpt1Jm0wa-E6lICLur9e7Lde5oW6'
	 */
	registration_url: z.string().optional(),
	/**
	 * The meeting description.
	 * @example 'My Meeting'
	 */
	agenda: z.string().max(2000).optional(),
	/**
	 * The creation time.
	 * @example '2022-03-25T07:29:29Z'
	 */
	created_at: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The meeting duration.
	 * @example 60
	 */
	duration: z.int().optional(),
	/**
	 * Encrypted passcode for third party endpoints (H323/SIP).
	 * @example '8pEkRweVXPV3Ob2KJYgFTRlDtl1gSn.1'
	 */
	encrypted_password: z.string().optional(),
	/**
	 * Password for participants to join the meeting via [PSTN](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference).
	 * @example '123456'
	 */
	pstn_password: z.string().optional(),
	/**
	 * H.323/SIP room system passcode.
	 * @example '123456'
	 */
	h323_password: z.string().optional(),
	/**
	 * The URL for participants to join the meeting. This URL should only be shared with users invited to the meeting.
	 * @example 'https://example.com/j/11111'
	 */
	join_url: z.string().optional(),
	/**
	 * The URL to join the chat.
	 * @example 'https://example.com/launch/jc/11111'
	 */
	chat_join_url: z.string().optional(),
	/**
	 * Array of occurrence objects.
	 */
	occurrences: z
		.array(
			z.object({
				/**
				 * Duration.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * Occurrence ID. The unique identifier for an occurrence of a recurring meeting. [Recurring meetings](https://support.zoom.us/hc/en-us/articles/214973206-Scheduling-Recurring-Meetings) can have a maximum of 50 occurrences.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
				/**
				 * Start time.
				 * @example '2022-03-25T07:46:00Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Occurrence status.
				 *  `available` - Available occurrence.
				 *  `deleted` -  Deleted occurrence.
				 * @example 'available'
				 */
				status: z.enum(["available", "deleted"]).optional(),
			}),
		)
		.optional(),
	/**
	 * Meeting passcode.
	 * @example '123456'
	 */
	password: z.string().optional(),
	/**
	 * [Personal meeting ID (PMI)](/docs/api/rest/using-zoom-apis/#understanding-personal-meeting-id-pmi). Only used for scheduled meetings and recurring meetings with no fixed time.
	 * @example '97891943927'
	 */
	pmi: z.string().optional(),
	/**
	 * Whether the prescheduled meeting was created via the [GSuite app](https://support.zoom.us/hc/en-us/articles/360020187492-Zoom-for-GSuite-add-on). This **only** supports the meeting `type` value of `2` (scheduled meetings) and `3` (recurring meetings with no fixed time).
	 * * `true` - A GSuite prescheduled meeting.
	 * * `false` - A regular meeting.
	 * @example false
	 */
	pre_schedule: z.boolean().optional().default(false),
	/**
	 * Recurrence object. Use this object only for a meeting with type `8`, a recurring meeting with a fixed time.
	 */
	recurrence: z
		.object({
			/**
			 * Select the final date when the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with `end_times`.)
			 * @example '2022-04-02T15:59:00Z'
			 */
			end_date_time: z.iso.datetime({ offset: true }).optional(),
			/**
			 * Select how many times the meeting should recur before it is canceled. If `end_times` is set to 0, it means there is no end time. The maximum number of recurrences is 60. Cannot be used with `end_date_time`.
			 * @example 7
			 */
			end_times: z.int().max(60).optional().default(1),
			/**
			 * Use this field only if you're scheduling a recurring meeting of type `3` to state the day in a month when the meeting should recur. The value range is from 1 to 31.
			 *
			 * For example, for a meeting to recur on 23rd of each month, provide `23` as this field's value and `1` as the `repeat_interval` field's value. Instead, to have the meeting to recur every three months on 23rd of the month, change the `repeat_interval` field's value to `3`.
			 * @example 1
			 */
			monthly_day: z.int().optional().default(1),
			/**
			 * Use this field only if you're scheduling a recurring meeting of type `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.**
			 *  `-1` - Last week of the month.
			 *  `1` - First week of the month.
			 *  `2` - Second week of the month.
			 *  `3` - Third week of the month.
			 *  `4` - Fourth week of the month.
			 * @example 1
			 */
			monthly_week: z
				.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			/**
			 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field.
			 *
			 *
			 *  `1` - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` - Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 * @example 1
			 */
			monthly_week_day: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
				])
				.optional(),
			/**
			 * Define the interval when the meeting should recur. For instance, to schedule a meeting that recurs every two months, you must set this field's value as `2` and the `type` parameter's value as `3`.
			 *
			 * For a daily meeting, the maximum interval you can set is `99` days. For a weekly meeting the maximum interval that you can set is  of `50` weeks. For a monthly meeting, there is a maximum of `10` months.
			 *
			 *
			 * @example 1
			 */
			repeat_interval: z.int().optional(),
			/**
			 * Recurring meeting types.
			 *  `1` - Daily.
			 *  `2` - Weekly.
			 *  `3` - Monthly.
			 * @example 1
			 */
			type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
			/**
			 * This field is required if you're scheduling a recurring meeting of type `2` to state which days of the week the meeting should repeat.
			 *
			 *   The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `1` as this field's value.
			 *
			 *   **Note** To have the meeting occur on multiple days of a week, provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `1,3` as this field's value.
			 *
			 *
			 *  `1`  - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` -  Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 * @example '1'
			 */
			weekly_days: z.enum(["1", "2", "3", "4", "5", "6", "7"]).optional().default("1"),
		})
		.optional(),
	/**
	 * Meeting settings.
	 */
	settings: z
		.object({
			/**
			 * Add additional meeting [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars). Provide this value as an array of [country codes](/docs/api/references/abbreviations/#countries) for the countries available as data center regions in the [**Account Profile**](https://zoom.us/account/setting) interface but have been opted out of in the [user settings](https://zoom.us/profile).
			 *
			 * For example, the data center regions selected in your [**Account Profile**](https://zoom.us/account) are `Europe`, `Hong Kong SAR`, `Australia`, `India`, `Japan`, `China`, `United States`, and `Canada`. However, in the [**My Profile**](https://zoom.us/profile) settings, you did **not** select `India` and `Japan` for meeting and webinar traffic routing.
			 *
			 * To include `India` and `Japan` as additional data centers, use the `[IN, TY]` value for this field.
			 */
			additional_data_center_regions: z.array(z.string()).optional(),
			/**
			 * Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).
			 * @example true
			 */
			allow_multiple_devices: z.boolean().optional(),
			/**
			 * A semicolon-separated list of the meeting's alternative hosts' email addresses or IDs.
			 * @example 'jchill@example.com;thill@example.com'
			 */
			alternative_hosts: z.string().optional(),
			/**
			 * Flag to determine whether to send email notifications to alternative hosts, default value is true.
			 * @example true
			 */
			alternative_hosts_email_notification: z.boolean().optional().default(true),
			/**
			 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
			 * @example true
			 */
			alternative_host_update_polls: z.boolean().optional(),
			/**
			 * Whether to allow an alternative host to manage meeting summaries.
			 * @example true
			 */
			alternative_host_manage_meeting_summary: z.boolean().optional(),
			/**
			 * Whether to allow an alternative host to manage meeting cloud recordings.
			 * @example false
			 */
			alternative_host_manage_cloud_recording: z.boolean().optional(),
			/**
			 * The registration approval type.
			 *
			 * * `0` - Automatically approve registrants.
			 * * `1` - Manually approve registrants.
			 * * `2` - Registration is not required.
			 *
			 * The host must be a Licensed user to enable meeting registration. Basic users cannot enable registration.
			 * @example 2
			 */
			approval_type: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional()
				.default(2),
			/**
			 * Whether to send an email notification to the host when someone registers for the meeting.
			 *
			 * This field only takes effect when `approval_type` is `0` (automatically approve registrants) or `1` (manually approve registrants).
			 *
			 * It has no effect when `approval_type` is `2` (registration is not required).
			 * @example true
			 */
			host_email_notification: z.boolean().optional(),
			/**
			 * Approve or block users from specific regions/countries from joining this meeting.
			 *
			 */
			approved_or_denied_countries_or_regions: z
				.object({
					/**
					 * List of countries/regions from where participants can join this meeting.
					 */
					approved_list: z.array(z.string()).optional(),
					/**
					 * List of countries or regions from where participants can not join this meeting.
					 */
					denied_list: z.array(z.string()).optional(),
					/**
					 * `true` - Setting enabled to either allow users or block users from specific regions to join your meetings.
					 *
					 *
					 * `false` - Setting disabled.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting.
					 *
					 *
					 * `approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.
					 *
					 *
					 * `deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`
					 * @example 'approve'
					 */
					method: z.enum(["approve", "deny"]).optional(),
				})
				.optional(),
			/**
			 * Determine how participants can join the audio portion of the meeting.
			 *  `both` - Both Telephony and VoIP.
			 *  `telephony` - Telephony only.
			 *  `voip` - VoIP only.
			 *  `thirdParty` - Third party audio conference.
			 * @example 'telephony'
			 */
			audio: z.enum(["both", "telephony", "voip", "thirdParty"]).optional().default("both"),
			/**
			 * Third party audio conference information.
			 * @example 'test'
			 */
			audio_conference_info: z.string().max(2048).optional(),
			/**
			 * If user has configured [Sign Into Zoom with Specified Domains](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.
			 * @example 'example.com'
			 */
			authentication_domains: z.string().optional(),
			/**
			 * The participants added here will receive unique meeting invite links and bypass authentication.
			 */
			authentication_exception: z
				.array(
					z.object({
						/**
						 * The participant's email address.
						 * @example 'jchill@example.com'
						 */
						email: z.email().optional(),
						/**
						 * The participant's name.
						 * @example 'Jill Chill'
						 */
						name: z.string().optional(),
						/**
						 * URL for participants to join the meeting
						 * @example 'https://example.com/s/11111'
						 */
						join_url: z.string().optional(),
					}),
				)
				.optional(),
			/**
			 * Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).
			 * @example 'Sign in to Zoom'
			 */
			authentication_name: z.string().optional(),
			/**
			 * Meeting authentication option ID.
			 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
			 */
			authentication_option: z.string().optional(),
			/**
			 * Automatic recording settings.
			 *
			 * * `local` - Record the meeting locally.
			 * * `cloud` - Record the meeting to the cloud.
			 * * `none` - Auto-recording disabled.
			 *
			 * Default is `none`.
			 * @example 'cloud'
			 */
			auto_recording: z.enum(["local", "cloud", "none"]).optional().default("none"),
			/**
			 * Which recording options are unavailable to the in-meeting host through the Zoom client.
			 *
			 * * `none` - All recording options are available to the host. This is the default.
			 * * `all` - All recording options are unavailable to the host.
			 *
			 * Not supported when `auto_recording` is set to `local`.
			 * @example 'all'
			 */
			disable_recording_control: z.enum(["none", "all"]).optional().default("none"),
			/**
			 * Whether to allow the host to pause or stop automatic cloud recording for this meeting. Only supported for cloud recording.
			 * @example false
			 */
			host_pause_stop_recording: z.boolean().optional(),
			/**
			 * Automatically add meeting recordings to a video channel in video management. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
			 */
			auto_add_recording_to_video_management: z
				.object({
					/**
					 * Whether to automatically add the meeting recording to video management.
					 * @example true
					 */
					enable: z.boolean().default(false),
					/**
					 * List of video management channels where the meeting recording will be added.
					 */
					channels: z
						.array(
							z.object({
								/**
								 * The unique ID of a video management channel.
								 * @example 'Uyh5qeykTDiA66YQEYmFPg'
								 */
								channel_id: z.string(),
								/**
								 * The name of the video management channel.
								 * @example 'Team Weekly Meetings'
								 */
								name: z.string().optional(),
							}),
						)
						.min(1)
						.max(5)
						.optional(),
				})
				.optional(),
			/**
			 * Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).
			 */
			breakout_room: z
				.object({
					/**
					 * Set this field's value to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Create room or rooms.
					 */
					rooms: z
						.array(
							z.object({
								/**
								 * The breakout room's name.
								 * @example 'room1'
								 */
								name: z.string().optional(),
								/**
								 * Email addresses of the participants who are to be assigned to the breakout room.
								 */
								participants: z.array(z.string()).optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * Indicates the type of calendar integration used to schedule the meeting.
			 * * `1` - [Zoom Outlook add-in](https://support.zoom.us/hc/en-us/articles/360031592971-Getting-started-with-Outlook-plugin-and-add-in)
			 * * `2` - [Zoom for Google Workspace add-on](https://support.zoom.us/hc/en-us/articles/360020187492-Using-the-Zoom-for-Google-Workspace-add-on)
			 *
			 * Works with the `private_meeting` field to determine whether to share details of meetings or not.
			 * @example 1
			 */
			calendar_type: z.union([z.literal(1), z.literal(2)]).optional(),
			/**
			 * Close registration after event date.
			 * @example false
			 */
			close_registration: z.boolean().optional().default(false),
			/**
			 * Host meeting in China.
			 * @deprecated
			 * @example false
			 */
			cn_meeting: z.boolean().optional().default(false),
			/**
			 * Contact email for registration.
			 * @example 'jchill@example.com'
			 */
			contact_email: z.string().optional(),
			/**
			 * Contact name for registration.
			 * @example 'Jill Chill'
			 */
			contact_name: z.string().optional(),
			/**
			 * Custom keys and values assigned to the meeting.
			 */
			custom_keys: z
				.array(
					z.object({
						/**
						 * Custom key associated with the user.
						 * @example 'key1'
						 */
						key: z.string().max(64).optional(),
						/**
						 * Value of the custom key associated with the user.
						 * @example 'value1'
						 */
						value: z.string().max(256).optional(),
					}),
				)
				.max(10)
				.optional(),
			/**
			 * Whether to send email notifications to [alternative hosts](https://support.zoom.us/hc/en-us/articles/208220166) and [users with scheduling privileges](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-privilege). This value defaults to `true`.
			 * @example true
			 */
			email_notification: z.boolean().optional().default(true),
			/**
			 * Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**.
			 *
			 * `enhanced_encryption` - Enhanced encryption. Encryption is stored in the cloud if you enable this option.
			 *
			 *
			 * `e2ee` - [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions features.
			 * @example 'enhanced_encryption'
			 */
			encryption_type: z.enum(["enhanced_encryption", "e2ee"]).optional(),
			/**
			 * Only signed in users can join this meeting.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.
			 * @deprecated
			 * @example true
			 */
			enforce_login: z.boolean().optional(),
			/**
			 * Only signed in users with specified domains can join meetings.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.
			 * @deprecated
			 * @example 'example.com'
			 */
			enforce_login_domains: z.string().optional(),
			/**
			 * Whether the [**Focus Mode** feature](https://support.zoom.us/hc/en-us/articles/360061113751-Using-focus-mode) is enabled when the meeting starts.
			 * @example true
			 */
			focus_mode: z.boolean().optional(),
			/**
			 * List of global dial-in countries.
			 */
			global_dial_in_countries: z.array(z.string()).optional(),
			/**
			 * Global Dial-in Countries and Regions
			 */
			global_dial_in_numbers: z
				.array(
					z.object({
						/**
						 * City of the number, if any. For example, Chicago.
						 * @example 'New York'
						 */
						city: z.string().optional(),
						/**
						 * Country code, such as BR.
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Full name of country, such as Brazil.
						 * @example 'US'
						 */
						country_name: z.string().optional(),
						/**
						 * Phone number, such as +1 2332357613.
						 * @example '+1 1000200200'
						 */
						number: z.string().optional(),
						/**
						 * Type of number.
						 * @example 'toll'
						 */
						type: z.enum(["toll", "tollfree"]).optional(),
					}),
				)
				.optional(),
			/**
			 * Start video when the host joins the meeting.
			 * @example true
			 */
			host_video: z.boolean().optional(),
			/**
			 * Host meeting in India.
			 * @deprecated
			 * @example false
			 */
			in_meeting: z.boolean().optional().default(false),
			/**
			 * If the value of `join_before_host` field is set to true, this field can be used to indicate time limits when a participant may join a meeting before a host.
			 *
			 * *  `0` - Allow participant to join anytime.
			 * *  `5` - Allow participant to join 5 minutes before meeting start time.
			 *  * `10` - Allow participant to join 10 minutes before meeting start time.
			 *  * `15` - Allow participant to join 15 minutes before meeting start time.
			 * @example 0
			 */
			jbh_time: z.union([z.literal(0), z.literal(5), z.literal(10), z.literal(15)]).optional(),
			/**
			 * Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.
			 * @example true
			 */
			join_before_host: z.boolean().optional().default(false),
			/**
			 * [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for meeting.
			 */
			question_and_answer: z
				.object({
					/**
					 * * `true` - Enable [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for the meeting.
					 *
					 * * `false` - Disable Q&amp;A for the meeting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * * `true` - Allow participants to submit questions.
					 *
					 * * `false` - Don't allow participants to submit questions.
					 * @example true
					 */
					allow_submit_questions: z.boolean().optional(),
					/**
					 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists.
					 *
					 * * `false` - Don't allow anonymous questions. Not supported for simulive meetings.
					 * @example true
					 */
					allow_anonymous_questions: z.boolean().optional(),
					/**
					 * Indicate whether you want attendees to be able to view only answered questions, or view all questions.
					 *
					 * * `answered` - Attendees can only view answered questions.
					 *
					 * * `all` - Attendees can view all questions submitted in the Q&amp;A.
					 * @example 'all'
					 */
					question_visibility: z.enum(["answered", "all"]).optional(),
					/**
					 * * `true` - Attendees can answer questions or leave a comment in the question thread.
					 *
					 * * `false` - Attendees can't answer questions or leave a comment in the question thread.
					 * @example true
					 */
					attendees_can_comment: z.boolean().optional(),
					/**
					 * * `true` - Attendees can select the thumbs up button to bring popular questions to the top of the Q&amp;A window.
					 *
					 * * `false` - Attendees can't select the thumbs up button on questions.
					 * @example true
					 */
					attendees_can_upvote: z.boolean().optional(),
				})
				.optional(),
			/**
			 * The meeting's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** This feature is only available for certain Meeting add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
			 */
			language_interpretation: z
				.object({
					/**
					 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the meeting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the meeting's language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
								 *
								 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
								 *
								 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
								 * @deprecated
								 * @example 'US,FR'
								 */
								languages: z.string().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
								 *
								 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
								 *
								 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
								 *
								 * **custom_languages**: User-defined languages added by the user.
								 *
								 * For example, an interpreter translating between English and French should use `English,French`.
								 * @example 'English,French'
								 */
								interpreter_languages: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * The meeting's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
			 */
			sign_language_interpretation: z
				.object({
					/**
					 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the meeting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the meeting's sign language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * The interpreter's sign language.
								 *
								 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/rest/reference/zoom-api/methods#operation/userSettings) API response.
								 * @example 'American'
								 */
								sign_language: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * `true` - Only authenticated users can join meetings.
			 * @example true
			 */
			meeting_authentication: z.boolean().optional(),
			/**
			 * Mute participants upon entry.
			 * @example false
			 */
			mute_upon_entry: z.boolean().optional().default(false),
			/**
			 * Start video when participants join the meeting.
			 * @example false
			 */
			participant_video: z.boolean().optional(),
			/**
			 * Whether the meeting is set as private.
			 * @example false
			 */
			private_meeting: z.boolean().optional(),
			/**
			 * Whether to send registrants an email confirmation.
			 * * `true` - Send a confirmation email.
			 * * `false` - Do not send a confirmation email.
			 * @example true
			 */
			registrants_confirmation_email: z.boolean().optional(),
			/**
			 * Whether to send registrants email notifications about their registration approval, cancellation, or rejection.
			 *
			 * * `true` - Send an email notification.
			 * * `false` - Do not send an email notification.
			 *
			 *  Set this value to `true` to also use the `registrants_confirmation_email` parameter.
			 * @example true
			 */
			registrants_email_notification: z.boolean().optional(),
			/**
			 * Registration type. Used for recurring meeting with fixed time only.
			 *  `1` Attendees register once and can attend any of the occurrences.
			 *  `2` Attendees need to register for each occurrence to attend.
			 *  `3` Attendees register once and can choose one or more occurrences to attend.
			 * @example 1
			 */
			registration_type: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.default(1),
			/**
			 * Show social share buttons on the meeting registration page.
			 * This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).
			 * @example true
			 */
			show_share_button: z.boolean().optional(),
			/**
			 * Whether to show the meeting's join information on the registration confirmation page. This setting is only applied to meetings with registration enabled.
			 * @example true
			 */
			show_join_info: z.boolean().optional(),
			/**
			 * Whether to use a [Personal Meeting ID (PMI)](/docs/api/using-zoom-apis/#understanding-personal-meeting-id-pmi) for the meeting. This field is only used for scheduled meetings(`2`) and recurring meetings with no fixed time(`3`).
			 * @example false
			 */
			use_pmi: z.boolean().optional(),
			/**
			 * Enable waiting room
			 * @example false
			 */
			waiting_room: z.boolean().optional().default(false),
			/**
			 * Configuration settings for the meeting's waiting room.
			 */
			waiting_room_options: z
				.object({
					/**
					 * This field specifies the waiting room behavior for this meeting.
					 * * `follow_setting` - Use the Zoom web portal setting.
					 * * `custom` - Specify which participants should go into the waiting room.
					 * @example 'follow_setting'
					 */
					mode: z.enum(["follow_setting", "custom"]),
					/**
					 * Which participants should be placed into the waiting room. Required if `mode` is set to `custom`.
					 * * `everyone` - Everyone.
					 * * `users_not_in_account` - Users not in your account.
					 * * `users_not_in_account_or_whitelisted_domains` - Users who are not in your account and not part of your whitelisted domains.
					 * * `users_not_on_invite` - Users not on the meeting invite.
					 * * `users_not_in_org` - Users not in your organization.
					 * @example 'everyone'
					 */
					who_goes_to_waiting_room: z
						.enum([
							"everyone",
							"users_not_in_account",
							"users_not_in_account_or_whitelisted_domains",
							"users_not_on_invite",
							"users_not_in_org",
						])
						.optional(),
				})
				.optional(),
			/**
			 * Add a watermark when viewing a shared screen.
			 * @example false
			 */
			watermark: z.boolean().optional(),
			/**
			 * Whether to add an audio watermark to the meeting.
			 * @example false
			 */
			add_audio_watermark: z.boolean().optional(),
			/**
			 * Whether the **Allow host to save video order** feature is enabled.
			 * @example true
			 */
			host_save_video_order: z.boolean().optional(),
			/**
			 * Whether to set the meeting as an internal meeting.
			 * @example false
			 */
			internal_meeting: z.boolean().optional().default(false),
			/**
			 * A list of the meeting's invitees.
			 */
			meeting_invitees: z
				.array(
					z.object({
						/**
						 * The invitee's email address.
						 * @example 'jchill@example.com'
						 */
						email: z.email().optional(),
						/**
						 * Whether the meeting invitee is an internal user.
						 * @example false
						 */
						internal_user: z.boolean().optional().default(false),
					}),
				)
				.optional(),
			/**
			 * Information about the **Enable continuous meeting chat** feature. This setting only applies to scheduled and recurring meetings, types `2`, `3`, or `8`. It is **not supported** for type `1` instant meetings or type `10` screen share only meetings.
			 */
			continuous_meeting_chat: z
				.object({
					/**
					 * Whether to enable the **Enable continuous meeting chat** setting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * The channel's ID.
					 * @example 'cabc1234567defghijkl01234'
					 */
					channel_id: z.string().optional(),
				})
				.optional(),
			/**
			 * Whether to set the meeting as a participant focused meeting.
			 * @example false
			 */
			participant_focused_meeting: z.boolean().optional().default(false),
			/**
			 * Whether to push meeting changes to the calendar.
			 *
			 *  To enable this feature, configure the **Configure Calendar and Contacts Service** in the user's profile page of the Zoom web portal and enable the **Automatically sync Zoom calendar events information bi-directionally between Zoom and integrated calendars.** setting in the **Settings** page of the Zoom web portal.
			 * * `true` - Push meeting changes to the calendar.
			 * * `false` - Do not push meeting changes to the calendar.
			 * @example false
			 */
			push_change_to_calendar: z.boolean().optional().default(false),
			/**
			 * The meeting's resources, including whiteboards and canvases.
			 */
			resources: z
				.array(
					z.object({
						/**
						 * The resource type.
						 * * `whiteboard` - A Zoom Whiteboard.
						 * * `canvas` - A Zoom Canvas.
						 * @example 'whiteboard'
						 */
						resource_type: z.enum(["whiteboard", "canvas"]).optional(),
						/**
						 * The resource ID. For a `whiteboard` resource, the whiteboard ID. For a `canvas` resource, the canvas ID.
						 * @example 'X4Hy02w3QUOdskKofgb9Jg'
						 */
						resource_id: z.string().optional(),
						/**
						 * The permission level for users to access the whiteboard. This field only applies to `whiteboard` resources and is not used for `canvas` resources.
						 * * `editor` - Users with link access can edit the board.
						 * * `commenter` - Users with link access can comment on the board.
						 * * `viewer` - Users with link access can view the board.
						 * @example 'editor'
						 */
						permission_level: z
							.enum(["editor", "commenter", "viewer"])
							.optional()
							.default("editor"),
					}),
				)
				.optional(),
			/**
			 * Whether to automatically start a meeting summary.
			 * @example false
			 */
			auto_start_meeting_summary: z.boolean().optional().default(false),
			/**
			 * Defines who will receive a summary after this meeting. This field is applicable only when `auto_start_meeting_summary` is set to `true`.
			 * * `1` - Only meeting host.
			 * * `2` - Only meeting host, co-hosts, and alternative hosts.
			 * * `3` - Only meeting host and meeting invitees in our organization.
			 * * `4` - All meeting invitees including those outside of our organization.
			 * @example 1
			 */
			who_will_receive_summary: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			/**
			 * Whether to include participants added during the meeting when `who_will_receive_summary` is `3` (only the meeting host and meeting invitees in the organization) or `4` (all meeting invitees, including those outside the organization).
			 * @example false
			 */
			support_participants_receive_summary: z.boolean().optional(),
			/**
			 * Whether to automatically start AI Companion questions.
			 * @example false
			 */
			auto_start_ai_companion_questions: z.boolean().optional().default(false),
			/**
			 * Defines who can ask questions about this meeting's transcript. This field is applicable only when `auto_start_ai_companion_questions` is set to `true`.
			 * * `1` - All participants and invitees.
			 * * `2` - All participants only from when they join.
			 * * `3` - Only meeting host.
			 * * `4` - Participants and invitees in our organization.
			 * * `5` - Participants in our organization only from when they join.
			 * @example 1
			 */
			who_can_ask_questions: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
				.optional(),
			/**
			 * The summary template ID used to generate a meeting summary based on a predefined template. To get available summary templates, use the **Get user summary templates** API. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.com/hc/en).
			 * @example '1e1356ad'
			 */
			summary_template_id: z.string().optional(),
			/**
			 * Enable the device testing.
			 * @example false
			 */
			device_testing: z.boolean().optional().default(false),
			/**
			 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
			 * @example true
			 */
			request_permission_to_unmute_participants: z.boolean().optional(),
			/**
			 * Whether to allow the host and co-hosts to fully control the mute state of participants. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
			 * @example false
			 */
			allow_host_control_participant_mute_state: z.boolean().optional(),
			/**
			 * Whether to disable the participant video during meeting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
			 * @example false
			 */
			disable_participant_video: z.boolean().optional().default(false),
			/**
			 * Whether to include authenticated guest's email addresses in meetings' attendee reports.
			 * @example true
			 */
			email_in_attendee_report: z.boolean().optional(),
			/**
			 * Whether to automatically start deepfake risk detection. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
			 * @example false
			 */
			auto_start_deepfake_detection: z.boolean().optional(),
			/**
			 * Whether to prevent participants from capturing Zoom meeting windows, which may include shared meeting content and chat messages. If not provided, the default value will be based on the user's setting.
			 * @example false
			 */
			prevent_screen_capture: z.boolean().optional(),
			/**
			 * Information about the **Allow participants to transcribe meetings with My Notes** setting. If this field is not provided, its value will follow the user's setting.
			 */
			allow_participants_to_transcribe_meetings_with_my_notes: z
				.object({
					/**
					 * Whether to allow participants to transcribe meetings with My Notes.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Specifies which participants can transcribe meetings with My Notes.
					 *
					 * - `organization` - Only participants in your organization.
					 * - `all` - All participants.
					 * @example 'organization'
					 */
					participant_scope: z.enum(["organization", "all"]).optional(),
				})
				.optional(),
		})
		.optional(),
	/**
	 * Meeting start time in GMT or UTC. Start time will not be returned if the meeting is an **instant** meeting.
	 *
	 * @example '2022-03-25T07:29:29Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The `start_url` of a meeting is a URL that a host or an alternative host can start the meeting.
	 *
	 * The expiration time for the `start_url` field listed in the response of the [**Create a meeting**](/docs/api/rest/reference/zoom-api/methods#operation/meetingCreate) API is two hours for all regular users.
	 *
	 * For users created using the `custCreate` option via the [**Create users**](/docs/api/rest/reference/zoom-api/methods#operation/userCreate) API, the expiration time of the `start_url` field is 90 days.
	 *
	 * For security reasons, to retrieve the updated value for the `start_url` field programmatically after the expiry time, you must call the [**Get a meeting](/docs/api/rest/reference/zoom-api/methods#operation/meeting) API and refer to the value of the `start_url` field in the response.
	 *  This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.
	 * @example 'https://example.com/s/12345678901?zak=example_zak_token'
	 */
	start_url: z.string().optional(),
	/**
	 * The meeting status.
	 * * `waiting` - The meeting has not started.
	 * * `started` - The meeting is currently in progress.
	 * @example 'waiting'
	 */
	status: z.enum(["waiting", "started"]).optional(),
	/**
	 * The sensitivity label ID used to apply a sensitivity label to the meeting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
	 * @example 'WAzVaIjFR1Cxd767i9jksw'
	 */
	sensitivity_label_id: z.string().optional(),
	/**
	 * The account admin meeting template ID used to schedule a meeting using a [meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates). For a list of account admin-provided meeting templates, use the [**List meeting templates**](/docs/api-reference/zoom-api/methods#operation/listMeetingTemplates) API.
	 * * At this time, this field **only** accepts account admin meeting template IDs.
	 * * To enable the account admin meeting templates feature, [contact Zoom support](https://support.zoom.us/hc/en-us).
	 * @example 'Dv4YdINdTk+Z5RToadh5ug=='
	 */
	template_id: z.string().optional(),
	/**
	 * The timezone to format the meeting start time.
	 * @example 'America/Los_Angeles'
	 */
	timezone: z.string().optional(),
	/**
	 * Meeting topic.
	 * @example 'My Meeting'
	 */
	topic: z.string().optional(),
	/**
	 * Tracking fields.
	 */
	tracking_fields: z
		.array(
			z.object({
				/**
				 * The tracking field's label.
				 * @example 'field1'
				 */
				field: z.string().optional(),
				/**
				 * The tracking field's value.
				 * @example 'value1'
				 */
				value: z.string().optional(),
				/**
				 * Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.
				 *
				 * `true`: Tracking field is visible.
				 *
				 *
				 * `false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only.
				 * @example true
				 */
				visible: z.boolean().optional(),
			}),
		)
		.optional(),
	/**
	 * The type of meeting.
	 * * `1` - An instant meeting.
	 * * `2` - A scheduled meeting.
	 * * `3` - A recurring meeting with no fixed time.
	 * * `4` - A PMI Meeting.
	 * * `8` - A recurring meeting with fixed time.
	 * * `10` - A screen share only meeting.
	 * @example 2
	 */
	type: z
		.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(8), z.literal(10)])
		.optional()
		.default(2),
	/**
	 * The meeting dynamic host key.
	 * @example '123456'
	 */
	dynamic_host_key: z.string().optional(),
	/**
	 * The platform through which the meeting was created.
	 *
	 * - `other` - Created through another platform.
	 * - `open_api` - Created through Open API.
	 * - `web_portal` - Created through the web portal.
	 * - `zoom_scheduler` - Created through Zoom Scheduler.
	 * @example 'open_api'
	 */
	creation_source: z.enum(["other", "open_api", "web_portal", "zoom_scheduler"]).optional(),
});

export const meetingStatus400Schema = z.unknown();

export const meetingStatus404Schema = z.unknown();

export const meetingStatus429Schema = z.unknown();

export const meetingResponseSchema = meetingStatus200Schema;

export const meetingErrorSchema = z.union([
	meetingStatus400Schema,
	meetingStatus404Schema,
	meetingStatus429Schema,
]);

export const meetingPathSchema = z.object({
	meetingId: meetingPathMeetingIdSchema,
});

export const meetingQuerySchema = z.object({
	occurrence_id: meetingQueryOccurrenceIdSchema,
	show_previous_occurrences: meetingQueryShowPreviousOccurrencesSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingDeletePathMeetingIdSchema = z.int();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const meetingDeleteQueryOccurrenceIdSchema = z.string().optional();

/**
 * `true`: Notify host and alternative host about the meeting cancellation via email.
 * `false`: Do not send any email notification.
 * @example true
 */
export const meetingDeleteQueryScheduleForReminderSchema = z.boolean().optional();

/**
 * `true`: Notify registrants about the meeting cancellation via email.
 * `false`: Do not send any email notification to meeting registrants.
 * The default value of this field is `false`.
 * @example true
 */
export const meetingDeleteQueryCancelMeetingReminderSchema = z.boolean().optional();

export const meetingDeleteStatus204Schema = z.void();

export const meetingDeleteStatus400Schema = z.unknown();

export const meetingDeleteStatus404Schema = z.unknown();

export const meetingDeleteStatus429Schema = z.unknown();

export const meetingDeleteResponseSchema = meetingDeleteStatus204Schema;

export const meetingDeleteErrorSchema = z.union([
	meetingDeleteStatus400Schema,
	meetingDeleteStatus404Schema,
	meetingDeleteStatus429Schema,
]);

export const meetingDeletePathSchema = z.object({
	meetingId: meetingDeletePathMeetingIdSchema,
});

export const meetingDeleteQuerySchema = z.object({
	occurrence_id: meetingDeleteQueryOccurrenceIdSchema,
	schedule_for_reminder: meetingDeleteQueryScheduleForReminderSchema,
	cancel_meeting_reminder: meetingDeleteQueryCancelMeetingReminderSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long format integer and **not** an integer. Meeting IDs can be greater than 10 digits.
 * @example 85746065
 */
export const meetingUpdatePathMeetingIdSchema = z.int();

/**
 * Meeting occurrence ID. Support change of agenda, `start_time`, duration, or settings {`host_video`, `participant_video`, `join_before_host`, `mute_upon_entry`, `waiting_room`, `watermark`, `auto_recording`}.
 * @example '1648194360000'
 */
export const meetingUpdateQueryOccurrenceIdSchema = z.string().optional();

export const meetingUpdateStatus204Schema = z.void();

export const meetingUpdateStatus400Schema = z.unknown();

export const meetingUpdateStatus401Schema = z.unknown();

export const meetingUpdateStatus404Schema = z.unknown();

export const meetingUpdateStatus429Schema = z.unknown();

export const meetingUpdateResponseSchema = meetingUpdateStatus204Schema;

export const meetingUpdateErrorSchema = z.union([
	meetingUpdateStatus400Schema,
	meetingUpdateStatus401Schema,
	meetingUpdateStatus404Schema,
	meetingUpdateStatus429Schema,
]);

/**
 * Meeting
 */
export const meetingUpdateBodySchema = z
	.object({
		/**
		 * Meeting description.
		 * @example 'My Meeting'
		 */
		agenda: z.string().max(2000).optional(),
		/**
		 * The meeting's scheduled duration, in minutes. This field is used for type `2` scheduled meetings and type `8` recurring meetings with a fixed time. The value must be between 1 and 1440 minutes, which equates to 24 hours.
		 * @example 60
		 */
		duration: z.int().min(1).max(1440).optional(),
		/**
		 * The passcode required to join the meeting. By default, a passcode can **only** have a maximum length of 10 characters and only contain alphanumeric characters and the `@`, `-`, `_`, and `*` characters.
		 *
		 * **Note**
		 * * If the account owner or administrator has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode **must** meet those requirements.
		 * * If passcode requirements are enabled, use the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API or the [**Get account settings**](/docs/api/accounts/#tag/accounts/GET/accounts/{accountId}/settings) API to get the requirements.
		 * * If the **Require a passcode when scheduling new meetings** account setting is enabled and locked, a passcode will be automatically generated if one is not provided.
		 * @example '123456'
		 */
		password: z.string().max(10).optional(),
		/**
		 * Whether to create a prescheduled meeting through the [GSuite app](https://support.zoom.us/hc/en-us/articles/360020187492-Zoom-for-GSuite-add-on). This **only** supports the meeting `type` value of `2` - scheduled meetings- and `3` - recurring meetings with no fixed time.
		 * * `true` - Create a prescheduled meeting.
		 * * `false` - Create a regular meeting.
		 * @example false
		 */
		pre_schedule: z.boolean().optional().default(false),
		/**
		 * The email address or `userId` of the user to schedule a meeting for.
		 * @example 'jchill@example.com'
		 */
		schedule_for: z.string().optional(),
		/**
		 * Recurrence object. Use this object only for a meeting with type `8`, a recurring meeting with fixed time.
		 */
		recurrence: z
			.object({
				/**
				 * Select the final date when the meeting recurs before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. Cannot be used with `end_times`.
				 * @example '2022-04-02T15:59:00Z'
				 */
				end_date_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Select how many times the meeting should recur before it is canceled. If `end_times` is set to 0, it means there is no end time. The maximum number of recurrences is 60. Cannot be used with `end_date_time`.
				 * @example 7
				 */
				end_times: z.int().max(60).optional().default(1),
				/**
				 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state the day in a month when the meeting should recur. The value range is from 1 to 31.
				 *
				 * For instance, if the meeting should recur on 23rd of each month, provide `23` as this field's value and `1` as the `repeat_interval` field's value. If the meeting should recur every three months on 23rd of the month, change the `repeat_interval` field's value to `3`.
				 * @example 1
				 */
				monthly_day: z.int().optional().default(1),
				/**
				 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.
				 *  `-1` - Last week of the month.
				 *  `1` - First week of the month.
				 *  `2` - Second week of the month.
				 *  `3` - Third week of the month.
				 *  `4` - Fourth week of the month.
				 * @example 1
				 */
				monthly_week: z
					.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				/**
				 * Use this field only if you're scheduling a recurring meeting of type `3` to state a specific day in a week when a monthly meeting should recur. To use this field, you must also use the `monthly_week` field.
				 *
				 *
				 *  `1` - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` - Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 * @example 1
				 */
				monthly_week_day: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
						z.literal(6),
						z.literal(7),
					])
					.optional(),
				/**
				 * Define the interval when the meeting should recur. For instance, to schedule a meeting that recurs every two months, set this field's value as `2` and the `type` parameter's value to `3`.
				 *
				 * For a daily meeting, the maximum interval is `99` days. For a weekly meeting, the maximum interval is `50` weeks. For a monthly meeting, the maximum value is `10` months.
				 *
				 *
				 * @example 1
				 */
				repeat_interval: z.int().optional(),
				/**
				 * Recurrence meeting types.
				 *  `1` - Daily.
				 *  `2` - Weekly.
				 *  `3` - Monthly.
				 * @example 1
				 */
				type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
				/**
				 * This field is required if you're scheduling a recurring meeting of type `2`, to state which days of the week the meeting should repeat.
				 *
				 * Thiw field's value could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `1` as this field's value.
				 *
				 *   **Note** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `1,3` as this field's value.
				 *
				 *
				 *  `1`  - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` -  Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 * @example '1'
				 */
				weekly_days: z.enum(["1", "2", "3", "4", "5", "6", "7"]).optional().default("1"),
			})
			.optional(),
		/**
		 * Meeting settings.
		 */
		settings: z
			.object({
				/**
				 * Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).
				 * @example true
				 */
				allow_multiple_devices: z.boolean().optional(),
				/**
				 * A semicolon-separated list of the meeting's alternative hosts' email addresses or IDs.
				 * @example 'jchill@example.com;thill@example.com'
				 */
				alternative_hosts: z.string().optional(),
				/**
				 * Flag to determine whether to send email notifications to alternative hosts, default value is true.
				 * @example true
				 */
				alternative_hosts_email_notification: z.boolean().optional().default(true),
				/**
				 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
				 * @example true
				 */
				alternative_host_update_polls: z.boolean().optional(),
				/**
				 * Whether to allow an alternative host to manage meeting summaries.
				 * @example true
				 */
				alternative_host_manage_meeting_summary: z.boolean().optional(),
				/**
				 * Whether to allow an alternative host to manage meeting cloud recordings.
				 * @example false
				 */
				alternative_host_manage_cloud_recording: z.boolean().optional(),
				/**
				 * The registration approval type.
				 *
				 * * `0` - Automatically approve registrants.
				 * * `1` - Manually approve registrants.
				 * * `2` - Registration is not required.
				 *
				 * The host must be a Licensed user to enable meeting registration. Basic users cannot enable registration.
				 * @example 2
				 */
				approval_type: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.optional()
					.default(2),
				/**
				 * Approve or block users from specific regions or countries from joining this meeting.
				 *
				 */
				approved_or_denied_countries_or_regions: z
					.object({
						/**
						 * List of countries or regions from where participants can join this meeting.
						 */
						approved_list: z.array(z.string()).optional(),
						/**
						 * List of countries or regions from where participants can not join this meeting.
						 */
						denied_list: z.array(z.string()).optional(),
						/**
						 * `true` - Setting enabled to either allow users or block users from specific regions to join your meetings.
						 *
						 *
						 * `false` - Setting disabled.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Specify whether to allow users from specific regions to join this meeting, or block users from specific regions from joining this meeting.
						 *
						 *
						 * `approve` - Allow users from specific regions or countries to join this meeting. If this setting is selected, include the approved regions or countries in the `approved_list`.
						 *
						 *
						 * `deny` - Block users from specific regions or countries from joining this meeting. If this setting is selected, include the approved regions orcountries in the `denied_list`
						 * @example 'approve'
						 */
						method: z.enum(["approve", "deny"]).optional(),
					})
					.optional(),
				/**
				 * Determine how participants can join the audio portion of the meeting.
				 *  `both` - Both Telephony and VoIP.
				 *  `telephony` - Telephony only.
				 *  `voip` - VoIP only.
				 *  `thirdParty` - Third party audio conference.
				 * @example 'telephony'
				 */
				audio: z.enum(["both", "telephony", "voip", "thirdParty"]).optional().default("both"),
				/**
				 * Third party audio conference info.
				 * @example 'test'
				 */
				audio_conference_info: z.string().max(2048).optional(),
				/**
				 * If user has configured [Sign Into Zoom with Specified Domains](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.
				 * @example 'example.com'
				 */
				authentication_domains: z.string().optional(),
				/**
				 * The participants added here will receive unique meeting invite links and bypass authentication.
				 */
				authentication_exception: z
					.array(
						z.object({
							/**
							 * The participant's email address.
							 * @example 'jchill@example.com'
							 */
							email: z.email().optional(),
							/**
							 * The participant's name.
							 * @example 'Jill Chill'
							 */
							name: z.string().optional(),
							/**
							 * URL for participants to join the meeting
							 * @example 'https://example.com/s/11111'
							 */
							join_url: z.string().optional(),
						}),
					)
					.optional(),
				/**
				 * Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).
				 * @example 'Sign in to Zoom'
				 */
				authentication_name: z.string().optional(),
				/**
				 * Meeting authentication option ID.
				 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
				 */
				authentication_option: z.string().optional(),
				/**
				 * The automatic recording settings.
				 * * `local` - Record the meeting locally.
				 * * `cloud` - Record the meeting to the cloud.
				 * * `none` - Auto-recording disabled.
				 *
				 * This value defaults to `none`.
				 * @example 'cloud'
				 */
				auto_recording: z.enum(["local", "cloud", "none"]).optional().default("none"),
				/**
				 * Whether to allow the host to pause or stop automatic cloud recording for this meeting. Only supported for cloud recording.
				 * @example false
				 */
				host_pause_stop_recording: z.boolean().optional(),
				/**
				 * Automatically add meeting recordings to a video channel in video management. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
				 */
				auto_add_recording_to_video_management: z
					.object({
						/**
						 * Whether to automatically add the meeting recording to video management.
						 * @example true
						 */
						enable: z.boolean().default(false),
						/**
						 * List of video management channels where the meeting recording will be added.
						 */
						channels: z
							.array(
								z.object({
									/**
									 * The unique ID of a video management channel.
									 * @example 'Uyh5qeykTDiA66YQEYmFPg'
									 */
									channel_id: z.string(),
									/**
									 * The video management channel's name.
									 * @example 'Team Weekly Meetings'
									 */
									name: z.string().optional(),
								}),
							)
							.min(1)
							.max(5)
							.optional(),
					})
					.optional(),
				/**
				 * Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).
				 */
				breakout_room: z
					.object({
						/**
						 * Set this field's value to `true` to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Create room(s).
						 */
						rooms: z
							.array(
								z.object({
									/**
									 * The breakout room's name.
									 * @example 'room1'
									 */
									name: z.string().optional(),
									/**
									 * Email addresses of the participants who are to be assigned to the breakout room.
									 */
									participants: z.array(z.string()).optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * The type of calendar integration used to schedule the meeting.
				 * * `1` - [Zoom Outlook add-in](https://support.zoom.us/hc/en-us/articles/360031592971-Getting-started-with-Outlook-plugin-and-add-in)
				 * * `2` - [Zoom for Google Workspace add-on](https://support.zoom.us/hc/en-us/articles/360020187492-Using-the-Zoom-for-Google-Workspace-add-on)
				 *
				 * Works with the `private_meeting` field to determine whether to share details of meetings.
				 * @example 1
				 */
				calendar_type: z.union([z.literal(1), z.literal(2)]).optional(),
				/**
				 * Close registration after the event date.
				 * @example false
				 */
				close_registration: z.boolean().optional().default(false),
				/**
				 * Host the meeting in China.
				 * @deprecated
				 * @example false
				 */
				cn_meeting: z.boolean().optional().default(false),
				/**
				 * Contact email for registration.
				 * @example 'jchill@example.com'
				 */
				contact_email: z.string().optional(),
				/**
				 * Contact name for registration.
				 * @example 'Jill Chill'
				 */
				contact_name: z.string().optional(),
				/**
				 * Custom keys and values assigned to the meeting.
				 */
				custom_keys: z
					.array(
						z.object({
							/**
							 * Custom key associated with the user.
							 * @example 'key1'
							 */
							key: z.string().max(64).optional(),
							/**
							 * Value of the custom key associated with the user.
							 * @example 'value1'
							 */
							value: z.string().max(256).optional(),
						}),
					)
					.max(10)
					.optional(),
				/**
				 * Whether to send email notifications to [alternative hosts](https://support.zoom.us/hc/en-us/articles/208220166) and [users with scheduling privileges](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-privilege). This value defaults to `true`.
				 * @example true
				 */
				email_notification: z.boolean().optional().default(true),
				/**
				 * Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features such cloud recording and phone/SIP/H.323 dial-in, will be **automatically disabled**.
				 *
				 * `enhanced_encryption` - Enhanced encryption. Encryption is stored in the cloud if you enable this option.
				 *
				 *
				 * `e2ee` - [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the features join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.
				 * @example 'enhanced_encryption'
				 */
				encryption_type: z.enum(["enhanced_encryption", "e2ee"]).optional(),
				/**
				 * Only signed in users can join this meeting.
				 *
				 * **This field is deprecated and will not be supported in the future.**
				 *
				 *  As an alternative, use the `meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.
				 * @deprecated
				 * @example true
				 */
				enforce_login: z.boolean().optional(),
				/**
				 * Only signed in users with specified domains can join meetings.
				 *
				 * **This field is deprecated and will not be supported in the future.**
				 *
				 *  As an alternative, use the `meeting_authentication`, `authentication_option`. and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.
				 * @deprecated
				 * @example 'example.com'
				 */
				enforce_login_domains: z.string().optional(),
				/**
				 * Whether the [**Focus Mode** feature](https://support.zoom.us/hc/en-us/articles/360061113751-Using-focus-mode) is enabled when the meeting starts.
				 * @example true
				 */
				focus_mode: z.boolean().optional(),
				/**
				 * List of global dial-in countries
				 */
				global_dial_in_countries: z.array(z.string()).optional(),
				/**
				 * Global dial-in countries or regions
				 */
				global_dial_in_numbers: z
					.array(
						z.object({
							/**
							 * City of the number, if any, such as Chicago.
							 * @example 'New York'
							 */
							city: z.string().optional(),
							/**
							 * Country code, such as BR.
							 * @example 'US'
							 */
							country: z.string().optional(),
							/**
							 * Full name of country, such as Brazil.
							 * @example 'US'
							 */
							country_name: z.string().optional(),
							/**
							 * Phone number, such as +1 2332357613.
							 * @example '+1 1000200200'
							 */
							number: z.string().optional(),
							/**
							 * Type of number.
							 * @example 'toll'
							 */
							type: z.enum(["toll", "tollfree"]).optional(),
						}),
					)
					.optional(),
				/**
				 * Start video when the host joins the meeting.
				 * @example true
				 */
				host_video: z.boolean().optional(),
				/**
				 * Host meeting in India.
				 * @deprecated
				 * @example false
				 */
				in_meeting: z.boolean().optional().default(false),
				/**
				 * If the value of `join_before_host` field is set to true, use this field to indicate time limits for a participant to join a meeting before a host.
				 *
				 * *  `0` - Allow participant to join anytime.
				 * *  `5` - Allow participant to join 5 minutes before meeting start time.
				 *  * `10` - Allow participant to join 10 minutes before meeting start time.
				 *  * `15` - Allow participant to join 15 minutes before meeting start time.
				 * @example 0
				 */
				jbh_time: z.union([z.literal(0), z.literal(5), z.literal(10), z.literal(15)]).optional(),
				/**
				 * Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.
				 * @example true
				 */
				join_before_host: z.boolean().optional().default(false),
				/**
				 * [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for meeting.
				 */
				question_and_answer: z
					.object({
						/**
						 * * `true` - Enable [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for meeting.
						 *
						 * * `false` - Disable Q&amp;A for meeting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * * `true`: Allow participants to submit questions.
						 *
						 * * `false`: Do not allow submit questions.
						 * @example true
						 */
						allow_submit_questions: z.boolean().optional(),
						/**
						 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists..
						 *
						 * * `false` - Do not allow anonymous questions.(Not supported for simulive meeting.)
						 * @example true
						 */
						allow_anonymous_questions: z.boolean().optional(),
						/**
						 * Indicate whether you want attendees to be able to view answered questions only or view all questions.
						 *
						 * * `answered` - Attendees are able to view answered questions only.
						 *
						 * *  `all` - Attendees are able to view all questions submitted in the Q&amp;A.
						 * @example 'all'
						 */
						question_visibility: z.enum(["answered", "all"]).optional(),
						/**
						 * * `true` - Attendees can answer questions or leave a comment in the question thread.
						 *
						 * * `false` - Attendees can not answer questions or leave a comment in the question thread
						 * @example true
						 */
						attendees_can_comment: z.boolean().optional(),
						/**
						 * * `true` - Attendees can click the thumbs up button to bring popular questions to the top of the Q&amp;A window.
						 *
						 * * `false` - Attendees can not click the thumbs up button on questions.
						 * @example true
						 */
						attendees_can_upvote: z.boolean().optional(),
					})
					.optional(),
				/**
				 * The meeting's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** This feature is only available for certain Meeting add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
				 */
				language_interpretation: z
					.object({
						/**
						 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the meeting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the meeting's language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
									 *
									 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
									 *
									 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
									 * @deprecated
									 * @example 'US,FR'
									 */
									languages: z.string().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
									 *
									 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
									 *
									 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
									 *
									 * **custom_languages**: User-defined languages added by the user.
									 *
									 * For example, an interpreter translating between English and French should use `English,French`.
									 * @example 'English,French'
									 */
									interpreter_languages: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * The meeting's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
				 */
				sign_language_interpretation: z
					.object({
						/**
						 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the meeting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the meeting's sign language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * The interpreter's sign language.
									 *
									 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/api-reference/zoom-api/methods#operation/userSettings) API response.
									 * @example 'American'
									 */
									sign_language: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * `true`- Only authenticated users can join meetings.
				 * @example true
				 */
				meeting_authentication: z.boolean().optional(),
				/**
				 * A list of the meeting's invitees.
				 */
				meeting_invitees: z
					.array(
						z.object({
							/**
							 * The invitee's email address.
							 * @example 'jchil@example.com'
							 */
							email: z.email().optional(),
						}),
					)
					.optional(),
				/**
				 * Mute participants upon entry.
				 * @example false
				 */
				mute_upon_entry: z.boolean().optional().default(false),
				/**
				 * Start video when participants join the meeting.
				 * @example false
				 */
				participant_video: z.boolean().optional(),
				/**
				 * Whether the meeting is set as private.
				 * @example false
				 */
				private_meeting: z.boolean().optional(),
				/**
				 * Whether to send registrants an email confirmation.
				 * * `true` - Send a confirmation email.
				 * * `false` - Do not send a confirmation email.
				 * @example true
				 */
				registrants_confirmation_email: z.boolean().optional(),
				/**
				 * Whether to send registrants email notifications about their registration approval, cancellation, or rejection.
				 *
				 * * `true` - Send an email notification.
				 * * `false` - Do not send an email notification.
				 *
				 *  Set this value to `true` to also use the `registrants_confirmation_email` parameter.
				 * @example true
				 */
				registrants_email_notification: z.boolean().optional(),
				/**
				 * Registration type. Used for recurring meeting with fixed time only.
				 *  `1` - Attendees register once and can attend any of the occurrences.
				 *  `2` - Attendees need to register for each occurrence to attend.
				 *  `3` - Attendees register once and can choose one or more occurrences to attend.
				 * @example 1
				 */
				registration_type: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.default(1),
				/**
				 * Show social share buttons on the meeting registration page.
				 * This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).
				 * @example true
				 */
				show_share_button: z.boolean().optional(),
				/**
				 * Whether to use a [Personal Meeting ID (PMI)](/docs/api/using-zoom-apis/#understanding-personal-meeting-id-pmi) for the meeting. This field is only used for scheduled meetings(`2`) and recurring meetings with no fixed time(`3`).
				 * @example false
				 */
				use_pmi: z.boolean().optional(),
				/**
				 * Enable waiting room.
				 * @example false
				 */
				waiting_room: z.boolean().optional().default(false),
				/**
				 * Configuration settings for the meeting's waiting room.
				 */
				waiting_room_options: z
					.object({
						/**
						 * The waiting room behavior for this meeting.
						 * * `follow_setting` - Use the Zoom web portal setting.
						 * * `custom` - Specify which participants should go into the waiting room.
						 * @example 'follow_setting'
						 */
						mode: z.enum(["follow_setting", "custom"]),
						/**
						 * Which participants should be placed into the waiting room. Required if `mode` is set to `custom`.
						 * * `everyone` - Everyone.
						 * * `users_not_in_account` - Users not in your account.
						 * * `users_not_in_account_or_whitelisted_domains` - Users who are not in your account and not part of your whitelisted domains.
						 * * `users_not_on_invite` - Users not on the meeting invite.
						 * * `users_not_in_org` - Users not in your organization.
						 * @example 'everyone'
						 */
						who_goes_to_waiting_room: z
							.enum([
								"everyone",
								"users_not_in_account",
								"users_not_in_account_or_whitelisted_domains",
								"users_not_on_invite",
								"users_not_in_org",
							])
							.optional(),
					})
					.optional(),
				/**
				 * Add a watermark when viewing a shared screen.
				 * @example false
				 */
				watermark: z.boolean().optional(),
				/**
				 * Whether the **Allow host to save video order** feature is enabled.
				 * @example true
				 */
				host_save_video_order: z.boolean().optional(),
				/**
				 * Whether to set the meeting as an internal meeting.
				 * @example false
				 */
				internal_meeting: z.boolean().optional().default(false),
				/**
				 * Information about the **Enable continuous meeting chat** feature. This setting only applies to scheduled and recurring meetings, type `2`, `3`, and `8`. It is **not supported** for type `1` instant meetings or type `10` screen share only meetings.
				 */
				continuous_meeting_chat: z
					.object({
						/**
						 * Whether to enable the **Enable continuous meeting chat** setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
					})
					.optional(),
				/**
				 * Whether to set the meeting as a participant focused meeting.
				 * @example false
				 */
				participant_focused_meeting: z.boolean().optional().default(false),
				/**
				 * Whether to push meeting changes to the calendar.
				 *
				 *  To enable this feature, configure the **Configure Calendar and Contacts Service** in the user's profile page of the Zoom web portal and enable the **Automatically sync Zoom calendar events information bi-directionally between Zoom and integrated calendars.** setting in the **Settings** page of the Zoom web portal.
				 * * `true` - Push meeting changes to the calendar.
				 * * `false` - Do not push meeting changes to the calendar.
				 * @example false
				 */
				push_change_to_calendar: z.boolean().optional(),
				/**
				 * The meeting's resources, including whiteboards and canvases.
				 */
				resources: z
					.array(
						z.object({
							/**
							 * The resource type.
							 * * `whiteboard` - A Zoom Whiteboard.
							 * * `canvas` - A Zoom Canvas.
							 * @example 'whiteboard'
							 */
							resource_type: z.enum(["whiteboard", "canvas"]).optional(),
							/**
							 * The resource ID. For a `whiteboard` resource, the whiteboard ID. For a `canvas` resource, the canvas ID.
							 * @example 'X4Hy02w3QUOdskKofgb9Jg'
							 */
							resource_id: z.string().optional(),
							/**
							 * The permission level for users to access the whiteboard. This field only applies to `whiteboard` resources and is not used for `canvas` resources.
							 * * `editor` - Users with link access can edit the board.
							 * * `commenter` - Users with link access can comment on the board.
							 * * `viewer` - Users with link access can view the board.
							 * @example 'editor'
							 */
							permission_level: z
								.enum(["editor", "commenter", "viewer"])
								.optional()
								.default("editor"),
						}),
					)
					.optional(),
				/**
				 * Whether to automatically start meeting summary.
				 * @example false
				 */
				auto_start_meeting_summary: z.boolean().optional().default(false),
				/**
				 * Defines who will receive a summary after this meeting. This field is applicable only when `auto_start_meeting_summary` is set to `true`.
				 * * `1` - Only meeting host.
				 * * `2` - Only meeting host, co-hosts, and alternative hosts.
				 * * `3` - Only meeting host and meeting invitees in our organization.
				 * * `4` - All meeting invitees including those outside of our organization.
				 * @example 1
				 */
				who_will_receive_summary: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				/**
				 * Whether to automatically start meeting questions.
				 * @example false
				 */
				auto_start_ai_companion_questions: z.boolean().optional().default(false),
				/**
				 * Defines who can ask questions about this meeting's transcript. This field is applicable only when `auto_start_ai_companion_questions` is set to `true`.
				 * * `1` - All participants and invitees.
				 * * `2` - All participants only from when they join.
				 * * `3` - Only meeting host.
				 * * `4` - Participants and invitees in our organization.
				 * * `5` - Participants in our organization only from when they join.
				 * @example 1
				 */
				who_can_ask_questions: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
					.optional(),
				/**
				 * The summary template ID used to generate a meeting summary based on a predefined template. To get available summary templates, use the **Get user summary templates** API. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.com/hc/en).
				 * @example '1e1356ad'
				 */
				summary_template_id: z.string().optional(),
				/**
				 * Enable the device testing.
				 * @example false
				 */
				device_testing: z.boolean().optional().default(false),
				/**
				 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
				 * @example true
				 */
				request_permission_to_unmute_participants: z.boolean().optional(),
				/**
				 * Whether to allow the host and co-hosts to fully control the mute state of participants. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
				 * @example false
				 */
				allow_host_control_participant_mute_state: z.boolean().optional(),
				/**
				 * Whether to disable the participant video during a meeting. To enable this feature for your account, [contact Zoom Support](https://support.zoom.us/hc/en-us).
				 * @example false
				 */
				disable_participant_video: z.boolean().optional().default(false),
				/**
				 * Whether to include authenticated guest's email addresses in meetings' attendee reports.
				 * @example true
				 */
				email_in_attendee_report: z.boolean().optional(),
				/**
				 * Whether to automatically start deepfake risk detection. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
				 * @example false
				 */
				auto_start_deepfake_detection: z.boolean().optional(),
				/**
				 * Whether to prevent participants from capturing Zoom meeting windows, which may include shared meeting content and chat messages. If not provided, the default value will be based on the user's setting.
				 * @example false
				 */
				prevent_screen_capture: z.boolean().optional(),
				/**
				 * Which recording options are unavailable to the in-meeting host through the Zoom client.
				 *
				 * * `none` - All recording options are available to the host. This is the default.
				 * * `all` - All recording options are unavailable to the host.
				 *
				 * Not supported when `auto_recording` is set to `local`.
				 * @example 'all'
				 */
				disable_recording_control: z.enum(["none", "all"]).optional().default("none"),
				/**
				 * Information about the **Allow participants to transcribe meetings with My Notes** setting. If this field is not provided, its value will follow the user's setting.
				 */
				allow_participants_to_transcribe_meetings_with_my_notes: z
					.object({
						/**
						 * Whether to allow participants to transcribe meetings with My Notes.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Specifies which participants can transcribe meetings with My Notes.
						 * * `organization` - Only participants in your organization.
						 * * `all` - All participants.
						 * @example 'organization'
						 */
						participant_scope: z.enum(["organization", "all"]).optional(),
					})
					.optional(),
				/**
				 * Whether to include participants added during the meeting when `who_will_receive_summary` is `3` (only the meeting host and meeting invitees in the organization) or `4` (all meeting invitees, including those outside the organization).
				 * @example false
				 */
				support_participants_receive_summary: z.boolean().optional(),
				/**
				 * Whether to send an email notification to the host when someone registers for the meeting.
				 *
				 * This field only takes effect when `approval_type` is `0` (automatically approve registrants) or `1` (manually approve registrants).
				 *
				 * It has no effect when `approval_type` is `2` (registration is not required).
				 * @example true
				 */
				host_email_notification: z.boolean().optional(),
				/**
				 * Whether to add an audio watermark to the meeting.
				 * @example false
				 */
				add_audio_watermark: z.boolean().optional(),
			})
			.optional(),
		/**
		 * Meeting start time. When using a format like `yyyy-MM-dd'T'HH:mm:ss'Z'`, always use GMT time. When using a format like `yyyy-MM-dd'T'HH:mm:ss`, use local time and specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.
		 * @example '2022-03-25T07:29:29Z'
		 */
		start_time: z.iso.datetime({ offset: true }).optional(),
		/**
		 * The sensitivity label ID used to apply a sensitivity label to the meeting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
		 * @example 'WAzVaIjFR1Cxd767i9jksw'
		 */
		sensitivity_label_id: z.string().optional(),
		/**
		 * The reason for downgrading the meeting's sensitivity label. Provide this field when updating a meeting to a lower sensitivity label.
		 * @example 'The meeting is no longer related to confidential work.'
		 */
		sensitivity_label_downgrade_reason: z.string().max(200).optional(),
		/**
		 * Unique identifier of the meeting template.
		 *
		 * [Schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). Retrieve this field's value by calling the [List meeting templates](/docs/api/meetings/#tag/templates/get/users/{userId}/meeting_templates) API.
		 * @example '5Cj3ceXoStO6TGOVvIOVPA=='
		 */
		template_id: z.string().optional(),
		/**
		 * The timezone to assign to the `start_time` value. Only use this field for scheduled or recurring meetings with a fixed time.
		 *
		 * For a list of supported timezones and their formats, see our [timezone list](/docs/api/references/abbreviations/#timezones).
		 * @example 'America/Los_Angeles'
		 */
		timezone: z.string().optional(),
		/**
		 * Meeting topic.
		 * @example 'My Meeting'
		 */
		topic: z.string().max(200).optional(),
		/**
		 * Tracking fields.
		 */
		tracking_fields: z
			.array(
				z.object({
					/**
					 * Tracking fields type.
					 * @example 'field1'
					 */
					field: z.string().optional(),
					/**
					 * Tracking fields value.
					 * @example 'value1'
					 */
					value: z.string().optional(),
				}),
			)
			.optional(),
		/**
		 * The type of meeting.
		 * * `1` - An instant meeting.
		 * * `2` - A scheduled meeting.
		 * * `3` - A recurring meeting with no fixed time.
		 * * `8` - A recurring meeting with fixed time.
		 * * `10` - A screen share only meeting.
		 * @example 2
		 */
		type: z
			.union([z.literal(1), z.literal(2), z.literal(3), z.literal(8), z.literal(10)])
			.optional()
			.default(2),
	})
	.optional();

export const meetingUpdatePathSchema = z.object({
	meetingId: meetingUpdatePathMeetingIdSchema,
});

export const meetingUpdateQuerySchema = z.object({
	occurrence_id: meetingUpdateQueryOccurrenceIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const getSipDialingWithPasscodePathMeetingIdSchema = z.int();

/**
 * Information about the meeting's encoded SIP URI.
 */
export const getSipDialingWithPasscodeStatus200Schema = z.object({
	/**
	 * The meeting's encoded SIP URI.
	 * @example '9678722567.xxxx....30qonrvgy@zoomcrc.com'
	 */
	sip_dialing: z.string().optional(),
	/**
	 * Whether the API caller has a CRC (Conference Room Connector) plan.
	 * @example true
	 */
	paid_crc_plan_participant: z.boolean().optional(),
	/**
	 * This value identifies the meeting participant. It is automatically embedded in the SIP URI if the API caller has a CRC (Conference Room Connector) plan.
	 * @example '30qonrvgy'
	 */
	participant_identifier_code: z.string().optional(),
	/**
	 * The number of seconds the encoded SIP URI is valid before it expires.
	 * @example 7200
	 */
	expire_in: z.int().optional(),
});

export const getSipDialingWithPasscodeStatus400Schema = z.unknown();

export const getSipDialingWithPasscodeStatus404Schema = z.unknown();

export const getSipDialingWithPasscodeStatus429Schema = z.unknown();

export const getSipDialingWithPasscodeResponseSchema = getSipDialingWithPasscodeStatus200Schema;

export const getSipDialingWithPasscodeErrorSchema = z.union([
	getSipDialingWithPasscodeStatus400Schema,
	getSipDialingWithPasscodeStatus404Schema,
	getSipDialingWithPasscodeStatus429Schema,
]);

export const getSipDialingWithPasscodeBodySchema = z
	.object({
		/**
		 * If customers desire that a passcode be embedded in the SIP URI dial string, they must supply the passcode. Zoom will not validate the passcode.
		 * @example 'xxxx'
		 */
		passcode: z.string().optional(),
	})
	.optional();

export const getSipDialingWithPasscodePathSchema = z.object({
	meetingId: getSipDialingWithPasscodePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a `long` format integer and not an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingStatusPathMeetingIdSchema = z.int();

export const meetingStatusStatus204Schema = z.void();

export const meetingStatusStatus400Schema = z.unknown();

export const meetingStatusStatus404Schema = z.unknown();

export const meetingStatusStatus429Schema = z.unknown();

export const meetingStatusResponseSchema = meetingStatusStatus204Schema;

export const meetingStatusErrorSchema = z.union([
	meetingStatusStatus400Schema,
	meetingStatusStatus404Schema,
	meetingStatusStatus429Schema,
]);

export const meetingStatusBodySchema = z
	.object({
		/**
		 * `end` - End a meeting.
		 *
		 * `recover` - [Recover](https://support.zoom.us/hc/en-us/articles/360038297111-Recover-a-deleted-meeting) a deleted meeting.
		 *
		 * @example 'recover'
		 */
		action: z.enum(["end", "recover"]).optional(),
	})
	.optional();

export const meetingStatusPathSchema = z.object({
	meetingId: meetingStatusPathMeetingIdSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API will return a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) the meeting UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const pastMeetingDetailsPathMeetingIdSchema = z.string();

export const pastMeetingDetailsStatus200Schema = z.object({
	/**
	 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID).
	 * @example 5638296721
	 */
	id: z.int().optional(),
	/**
	 * The meeting's UUID. You must [double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) this value if the meeting UUID begins with a `/` character or contains the `//` character.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	uuid: z.string().optional(),
	/**
	 * The meeting's duration, in minutes.
	 * @example 60
	 */
	duration: z.int().optional(),
	/**
	 * The meeting's start date and time.
	 * @example '2021-07-13T21:44:51Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The meeting's end date and time.
	 * @example '2021-07-13T23:00:51Z'
	 */
	end_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The host's ID.
	 * @example 'x1yCzABCDEfg23HiJKl4mN'
	 */
	host_id: z.string().optional(),
	/**
	 * The meeting host's department.
	 * @example 'Developers'
	 */
	dept: z.string().optional(),
	/**
	 * The number of meeting participants.
	 * @example 2
	 */
	participants_count: z.int().optional(),
	/**
	 * Whether the meeting was created directly through Zoom or via an API request:
	 * * If the meeting was created via an OAuth app, this field returns the OAuth app's name.
	 * * If the meeting was created via JWT or the Zoom Web Portal, this returns the `Zoom` value.
	 * @example 'Zoom'
	 */
	source: z.string().optional(),
	/**
	 * The meeting's topic.
	 * @example 'My Meeting'
	 */
	topic: z.string().optional(),
	/**
	 * The total number of minutes attended by the meeting's host and participants.
	 * @example 55
	 */
	total_minutes: z.int().optional(),
	/**
	 * The meeting type.
	 * * `0` - A prescheduled meeting.
	 * * `1` - An instant meeting.
	 * * `2` - A scheduled meeting.
	 * * `3` - A recurring meeting with no fixed time.
	 * * `4` - A [personal meeting room](https://support.zoom.us/hc/en-us/articles/201362843).
	 * * `7` - A [PAC (personal audio conference)](https://support.zoom.us/hc/en-us/articles/205172455-Hosting-a-Personal-Audio-Conference-PAC-meeting) meeting.
	 * * `8` - A recurring meeting with a fixed time.
	 * @example 1
	 */
	type: z
		.union([
			z.literal(0),
			z.literal(1),
			z.literal(2),
			z.literal(3),
			z.literal(4),
			z.literal(7),
			z.literal(8),
		])
		.optional(),
	/**
	 * The user's email address.
	 * @example 'jchill@example.com'
	 */
	user_email: z.email().optional(),
	/**
	 * The user's display name.
	 * @example 'Jill Chill'
	 */
	user_name: z.string().optional(),
	/**
	 * Whether the summary feature was used in the meeting.
	 * @example false
	 */
	has_meeting_summary: z.boolean().optional(),
});

export const pastMeetingDetailsStatus400Schema = z.unknown();

export const pastMeetingDetailsStatus404Schema = z.unknown();

export const pastMeetingDetailsStatus429Schema = z.unknown();

export const pastMeetingDetailsResponseSchema = pastMeetingDetailsStatus200Schema;

export const pastMeetingDetailsErrorSchema = z.union([
	pastMeetingDetailsStatus400Schema,
	pastMeetingDetailsStatus404Schema,
	pastMeetingDetailsStatus429Schema,
]);

export const pastMeetingDetailsPathSchema = z.object({
	meetingId: pastMeetingDetailsPathMeetingIdSchema,
});

/**
 * The past meeting's ID.
 * @example 93398114182
 */
export const pastMeetingsPathMeetingIdSchema = z.int();

/**
 * Start date in UTC, in yyyy-MM-dd format. This parameter only takes effect when used together with to. For best performance, we recommend querying within a one-month range.
 * @example '2026-04-02'
 */
export const pastMeetingsQueryFromSchema = z.iso.date().optional();

/**
 * End date in UTC, in yyyy-MM-dd format. This parameter only takes effect when used together with from.
 * @example '2026-04-02'
 */
export const pastMeetingsQueryToSchema = z.iso.date().optional();

/**
 * Meeting instances
 * List of Meetings
 */
export const pastMeetingsStatus200Schema = z.object({
	/**
	 * List of ended meeting instances.
	 */
	meetings: z
		.array(
			z.object({
				/**
				 * Start time
				 * @example '2022-03-26T05:37:59Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID. After a meeting ends, a new UUID will be generated for the next instance of that recurring meeting. [Double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.
				 * @example 'Vg8IdgluR5WDeWIkpJlElQ=='
				 */
				uuid: z.string().optional(),
				/**
				 * Occurrence ID. The unique identifier for an occurrence of a recurring meeting.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
			}),
		)
		.optional(),
});

export const pastMeetingsStatus401Schema = z.unknown();

export const pastMeetingsStatus404Schema = z.unknown();

export const pastMeetingsStatus429Schema = z.unknown();

export const pastMeetingsResponseSchema = pastMeetingsStatus200Schema;

export const pastMeetingsErrorSchema = z.union([
	pastMeetingsStatus401Schema,
	pastMeetingsStatus404Schema,
	pastMeetingsStatus429Schema,
]);

export const pastMeetingsPathSchema = z.object({
	meetingId: pastMeetingsPathMeetingIdSchema,
});

export const pastMeetingsQuerySchema = z.object({
	from: pastMeetingsQueryFromSchema,
	to: pastMeetingsQueryToSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API returns a response for the latest meeting instance.
 * * If you provide a meeting UUID that contains any `/` characters, you **must** double-encode the meeting UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const pastMeetingParticipantsPathMeetingIdSchema = z.string();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const pastMeetingParticipantsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const pastMeetingParticipantsQueryNextPageTokenSchema = z.string().optional();

export const pastMeetingParticipantsStatus200Schema = z.object({
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
	 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of pages returned for the request made.
	 * @example 1
	 */
	page_count: z.int().optional(),
	/**
	 * The number of records returned within a single API call.
	 * @example 30
	 */
	page_size: z.int().max(300).optional().default(30),
	/**
	 * The total number of records available across all pages.
	 * @example 1
	 */
	total_records: z.int().optional(),
	/**
	 * An array of meeting participant objects.
	 */
	participants: z
		.array(
			z.object({
				/**
				 * The participant's universally unique identifier (UUID). This is the same as the user ID if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, this field returns an empty value.
				 * @example '30R7kT7bTIKSNUFEuH_Qlg'
				 */
				id: z.string().optional(),
				/**
				 * The participant's display name.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * The participant's ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.
				 * @example '27423744'
				 */
				user_id: z.string().optional(),
				/**
				 * The participant's unique registrant ID. This field only returns if you pass the `registrant_id` value for the `include_fields` query parameter.
				 *
				 * This field does not return if the `type` query parameter is the `live` value.
				 * @example '_f08HhPJS82MIVLuuFaJPg'
				 */
				registrant_id: z.string().optional(),
				/**
				 * The participant's email address. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchill@example.com'
				 */
				user_email: z.string().optional(),
				/**
				 * The participant's join time.
				 * @example '2022-03-23T06:58:09Z'
				 */
				join_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The participant's leave time.
				 * @example '2022-03-23T07:02:28Z'
				 */
				leave_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The participant's duration in the meeting, in seconds, calculated by subtracting the `leave_time` from the `join_time` for the `user_id`. If the participant leaves and rejoins the same meeting, they are assigned a different `user_id`, and Zoom displays their new duration in a separate object. Because of this, the duration may not reflect the total time the user was in the meeting.
				 * @example 259
				 */
				duration: z.int().optional(),
				/**
				 * Whether a failover occurred during the meeting.
				 * @example false
				 */
				failover: z.boolean().optional(),
				/**
				 * The participant's status.
				 * * `in_meeting` — In a meeting.
				 * * `in_waiting_room` — In a waiting room.
				 * @example 'in_meeting'
				 */
				status: z.enum(["in_meeting", "in_waiting_room"]).optional(),
				/**
				 * Whether the meeting participant is an internal user.
				 * @example false
				 */
				internal_user: z.boolean().optional().default(false),
			}),
		)
		.optional(),
});

export const pastMeetingParticipantsStatus400Schema = z.unknown();

export const pastMeetingParticipantsStatus404Schema = z.unknown();

export const pastMeetingParticipantsStatus429Schema = z.unknown();

export const pastMeetingParticipantsResponseSchema = pastMeetingParticipantsStatus200Schema;

export const pastMeetingParticipantsErrorSchema = z.union([
	pastMeetingParticipantsStatus400Schema,
	pastMeetingParticipantsStatus404Schema,
	pastMeetingParticipantsStatus429Schema,
]);

export const pastMeetingParticipantsPathSchema = z.object({
	meetingId: pastMeetingParticipantsPathMeetingIdSchema,
});

export const pastMeetingParticipantsQuerySchema = z.object({
	page_size: pastMeetingParticipantsQueryPageSizeSchema,
	next_page_token: pastMeetingParticipantsQueryNextPageTokenSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API will return a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the meeting UUID before making an API request.
 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
 */
export const listPastMeetingQAPathMeetingIdSchema = z.string();

export const listPastMeetingQAStatus200Schema = z.object({
	/**
	 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID).
	 * @example 95204914252
	 */
	id: z.int().optional(),
	/**
	 * Information about the meeting questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * The user's email address. If the user is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchill@example.com'
				 */
				email: z.string().optional(),
				/**
				 * The user's name. If `anonymous` option is enabled for the Q&amp;A, the participant's information is be kept anonymous and the value of `name` field is `Anonymous Attendee`.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * An answer submitted for the question. The value is 'live answered' if this is a live answer.
							 * @example 'Good'
							 */
							answer: z.string().optional(),
							/**
							 * A question asked during the Q&amp;A.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * The meeting's start time.
	 * @example '2022-03-26T06:44:14Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Meeting UUID.
	 * @example 'Bznyg8KZTdCVbQxvS/oZ7w=='
	 */
	uuid: z.string().optional(),
});

export const listPastMeetingQAStatus401Schema = z.unknown();

export const listPastMeetingQAStatus404Schema = z.unknown();

export const listPastMeetingQAStatus429Schema = z.unknown();

export const listPastMeetingQAResponseSchema = listPastMeetingQAStatus200Schema;

export const listPastMeetingQAErrorSchema = z.union([
	listPastMeetingQAStatus401Schema,
	listPastMeetingQAStatus404Schema,
	listPastMeetingQAStatus429Schema,
]);

export const listPastMeetingQAPathSchema = z.object({
	meetingId: listPastMeetingQAPathMeetingIdSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const meetingsPathUserIdSchema = z.string();

/**
 * The meeting type.
 * * `scheduled` - All valid previous (unexpired) meetings, live meetings, and upcoming scheduled meetings.
 * * `live` - All the ongoing meetings.
 * * `upcoming` - All upcoming meetings, including live meetings.
 * * `upcoming_meetings` - All upcoming meetings, including live meetings.
 * * `previous_meetings` - All valid previous meetings whose scheduled end time has already passed.
 * @example 'scheduled'
 */
export const meetingsQueryTypeSchema = z
	.enum(["scheduled", "live", "upcoming", "upcoming_meetings", "previous_meetings"])
	.optional()
	.default("scheduled");

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const meetingsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const meetingsQueryNextPageTokenSchema = z.string().optional();

/**
 * The page number of the current page in the returned records.
 * @example 1
 */
export const meetingsQueryPageNumberSchema = z.int().optional();

/**
 * The start date.
 * @example '2023-01-01'
 */
export const meetingsQueryFromSchema = z.iso.date().optional();

/**
 * The end date.
 * @example '2023-01-16'
 */
export const meetingsQueryToSchema = z.iso.date().optional();

/**
 * The timezone to assign to the `from` and `to` value. For a list of supported timezones and their formats, see our [timezone list](/docs/api/references/abbreviations/#timezones).
 * @example 'America/Los_Angeles'
 */
export const meetingsQueryTimezoneSchema = z.string().optional();

export const meetingsStatus200Schema = z
	.object({
		/**
		 * Use the next page token to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
		 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * The page number of the current results.
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 1
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * List of meeting objects.
		 */
		meetings: z
			.array(
				z.object({
					/**
					 * Meeting description. The length of agenda gets truncated to 250 characters when you list all of a user's meetings. To view a meeting's complete agenda, or to retrieve details for a single meeting, use the [**Get a meeting**](/docs/api-reference/zoom-api/methods#operation/meeting) API.
					 * @example 'My Meeting'
					 */
					agenda: z.string().optional(),
					/**
					 * Time of creation.
					 * @example '2022-03-23T05:31:16Z'
					 */
					created_at: z.iso.datetime({ offset: true }).optional(),
					/**
					 * Meeting duration.
					 * @example 60
					 */
					duration: z.int().optional(),
					/**
					 * ID of the user who is set as the meeting's host.
					 * @example '30R7kT7bTIKSNUFEuH_Qlg'
					 */
					host_id: z.string().optional(),
					/**
					 * Meeting ID - also known as the meeting number in long (int64) format.
					 * @example 97763643886
					 */
					id: z.int().optional(),
					/**
					 * URL using which participants can join a meeting.
					 * @example 'https://example.com/j/11111'
					 */
					join_url: z.string().optional(),
					/**
					 * [Personal meeting ID](/docs/api/using-zoom-apis/#understanding-personal-meeting-id-pmi). This field is only returned if PMI was used to schedule the meeting.
					 * @example '97891943927'
					 */
					pmi: z.string().optional(),
					/**
					 * Meeting start time.
					 * @example '2022-03-23T06:00:00Z'
					 */
					start_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * Timezone to format the meeting start time.
					 * @example 'America/Los_Angeles'
					 */
					timezone: z.string().optional(),
					/**
					 * Meeting topic.
					 * @example 'My Meeting'
					 */
					topic: z.string().optional(),
					/**
					 * Meeting types.
					 *  `1` - Instant meeting.
					 *  `2` - Scheduled meeting.
					 *  `3` - Recurring meeting with no fixed time.
					 *  `8` - Recurring meeting with fixed time.
					 * @example 2
					 */
					type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)]).optional(),
					/**
					 * Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.
					 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
					 */
					uuid: z.string().optional(),
				}),
			)
			.optional(),
	});

export const meetingsStatus400Schema = z.unknown();

export const meetingsStatus403Schema = z.unknown();

export const meetingsStatus404Schema = z.unknown();

export const meetingsStatus429Schema = z.unknown();

export const meetingsResponseSchema = meetingsStatus200Schema;

export const meetingsErrorSchema = z.union([
	meetingsStatus400Schema,
	meetingsStatus403Schema,
	meetingsStatus404Schema,
	meetingsStatus429Schema,
]);

export const meetingsPathSchema = z.object({
	userId: meetingsPathUserIdSchema,
});

export const meetingsQuerySchema = z.object({
	type: meetingsQueryTypeSchema,
	page_size: meetingsQueryPageSizeSchema,
	next_page_token: meetingsQueryNextPageTokenSchema,
	page_number: meetingsQueryPageNumberSchema,
	from: meetingsQueryFromSchema,
	to: meetingsQueryToSchema,
	timezone: meetingsQueryTimezoneSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const meetingCreatePathUserIdSchema = z.string();

/**
 * Meeting object.
 */
export const meetingCreateStatus201Schema = z.object({
	/**
	 * The ID of the user who scheduled this meeting on behalf of the host.
	 * @example 'kFFvsJc-Q1OSxaJQLvaa_A'
	 */
	assistant_id: z.string().optional(),
	/**
	 * The meeting host's email address.
	 * @example 'jchill@example.com'
	 */
	host_email: z.email().optional(),
	/**
	 * The ID of the user who is set as the meeting host.
	 * @example '30R7kT7bTIKSNUFEuH_Qlg'
	 */
	host_id: z.string().optional(),
	/**
	 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in **long** format(represented as int64 data type in JSON), also known as the meeting number.
	 * @example 92674392836
	 */
	id: z.int().optional(),
	/**
	 * Unique meeting ID. Each meeting instance generates its own meeting UUID - after a meeting ends, a new UUID is generated for the next instance of the meeting. Retrieve a list of UUIDs from past meeting instances using the [**List past meeting instances**](/docs/api/rest/reference/zoom-api/methods#operation/pastMeetings) API. [Double encode](/docs/api/rest/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a `/` or contains `//` in it.
	 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
	 */
	uuid: z.string().optional(),
	/**
	 * The URL that registrants can use to register for a meeting. This field is only returned for meetings that have enabled registration.
	 * @example 'https://example.com/meeting/register/7ksAkRCoEpt1Jm0wa-E6lICLur9e7Lde5oW6'
	 */
	registration_url: z.string().optional(),
	/**
	 * Agenda
	 * @example 'My Meeting'
	 */
	agenda: z.string().optional(),
	/**
	 * The date and time when this meeting was created.
	 * @example '2022-03-25T07:29:29Z'
	 */
	created_at: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The meeting duration.
	 * @example 60
	 */
	duration: z.int().optional(),
	/**
	 * Encrypted passcode for third party endpoints (H323/SIP).
	 * @example '8pEkRweVXPV3Ob2KJYgFTRlDtl1gSn.1'
	 */
	encrypted_password: z.string().optional(),
	/**
	 * Passcode for participants to join the meeting via [PSTN](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference).
	 * @example '123456'
	 */
	pstn_password: z.string().optional(),
	/**
	 * H.323/SIP room system passcode
	 * @example '123456'
	 */
	h323_password: z.string().optional(),
	/**
	 * URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.
	 * @example 'https://example.com/j/11111'
	 */
	join_url: z.string().optional(),
	/**
	 * The URL to join the chat.
	 * @example 'https://example.com/launch/jc/11111'
	 */
	chat_join_url: z.string().optional(),
	/**
	 * Array of occurrence objects.
	 */
	occurrences: z
		.array(
			z.object({
				/**
				 * Duration.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * Occurrence ID. The unique identifier for an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
				/**
				 * Start time.
				 * @example '2022-03-25T07:46:00Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Occurrence status.
				 *  `available` - Available occurrence.
				 *  `deleted` -  Deleted occurrence.
				 * @example 'available'
				 */
				status: z.enum(["available", "deleted"]).optional(),
			}),
		)
		.optional(),
	/**
	 * The meeting passcode. By default, it can be up to 10 characters in length and may contain alphanumeric characters as well as special characters such as !, @, #, etc.
	 * @example '123456'
	 */
	password: z.string().optional(),
	/**
	 * [Personal meeting ID (PMI)](/docs/api/using-zoom-apis/#understanding-personal-meeting-id-pmi). Only used for scheduled meetings and recurring meetings with no fixed time.
	 * @example '97891943927'
	 */
	pmi: z.string().optional(),
	/**
	 * Whether the prescheduled meeting was created via the [GSuite app](https://support.zoom.us/hc/en-us/articles/360020187492-Zoom-for-GSuite-add-on). This only supports the meeting `type` value of `2` (scheduled meetings) and `3` (recurring meetings with no fixed time).
	 * * `true` - A GSuite prescheduled meeting.
	 * * `false` - A regular meeting.
	 * @example false
	 */
	pre_schedule: z.boolean().optional().default(false),
	/**
	 * Recurrence object. Use this object only for a meeting with type `8`, a recurring meeting with fixed time.
	 */
	recurrence: z
		.object({
			/**
			 * Select the final date when the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. Cannot be used with `end_times`.
			 * @example '2022-04-02T15:59:00Z'
			 */
			end_date_time: z.iso.datetime({ offset: true }).optional(),
			/**
			 * Select how many times the meeting should recur before it is canceled. If `end_times` is set to 0, it means there is no end time. The maximum number of recurring is 60. Cannot be used with `end_date_time`.
			 * @example 7
			 */
			end_times: z.int().max(60).optional().default(1),
			/**
			 * Use this field only if you're scheduling a recurring meeting of type `3` to state the day in a month when the meeting should recur. The value range is from 1 to 31.
			 *
			 * For instance, if you would like the meeting to recur on 23rd of each month, provide `23` as this field's value and `1` as the `repeat_interval` field's value. Instead, to have the meeting recur every three months on 23rd of the month, change the value of the `repeat_interval` field to `3`.
			 * @example 1
			 */
			monthly_day: z.int().optional().default(1),
			/**
			 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.
			 *  `-1` - Last week of the month.
			 *  `1` - First week of the month.
			 *  `2` - Second week of the month.
			 *  `3` - Third week of the month.
			 *  `4` - Fourth week of the month.
			 * @example 1
			 */
			monthly_week: z
				.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			/**
			 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field.
			 *
			 *
			 *  `1` - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` - Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 * @example 1
			 */
			monthly_week_day: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
				])
				.optional(),
			/**
			 * Define the interval for the meeting to recur. For instance, to schedule a meeting that recurs every two months, set this field's value to `2` and the value of the `type` parameter as `3`.
			 *
			 * For a daily meeting, the maximum interval you can set is `99` days. For a weekly meeting the maximum interval that you can set is  of `50` weeks. For a monthly meeting, there is a maximum of `10` months.
			 *
			 *
			 * @example 1
			 */
			repeat_interval: z.int().optional(),
			/**
			 * Recurrence meeting types.
			 *  `1` - Daily.
			 *  `2` - Weekly.
			 *  `3` - Monthly.
			 * @example 1
			 */
			type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
			/**
			 * This field is required **if you're scheduling a recurring meeting of type** `2` to state the days of the week when the meeting should repeat.
			 *
			 *   This field's value could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `1` as this field's value.
			 *
			 *   **Note:** If you would like the meeting to occur on multiple days of a week, provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays, provide `1,3` as this field's value.
			 *
			 *
			 *  `1`  - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` -  Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 * @example '1'
			 */
			weekly_days: z.enum(["1", "2", "3", "4", "5", "6", "7"]).optional().default("1"),
		})
		.optional(),
	/**
	 * Meeting settings.
	 */
	settings: z
		.object({
			/**
			 * Add additional meeting [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars). Provide this value as an array of [country codes](/docs/api/references/abbreviations/#countries) for the countries available as data center regions in the [**Account Profile**](https://zoom.us/account/setting) interface but have been opted out of in the [user settings](https://zoom.us/profile).
			 *
			 * For example, the data center regions selected in your [**Account Profile**](https://zoom.us/account) are `Europe`, `Hong Kong SAR`, `Australia`, `India`, `Japan`, `China`, `United States`, and `Canada`. However, in the [**My Profile**](https://zoom.us/profile) settings, you did **not** select `India` and `Japan` for meeting and webinar traffic routing.
			 *
			 * To include `India` and `Japan` as additional data centers, use the `[IN, TY]` value for this field.
			 */
			additional_data_center_regions: z.array(z.string()).optional(),
			/**
			 * Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).
			 * @example true
			 */
			allow_multiple_devices: z.boolean().optional(),
			/**
			 * A semicolon-separated list of the meeting's alternative hosts' email addresses or IDs.
			 * @example 'jchill@example.com;thill@example.com'
			 */
			alternative_hosts: z.string().optional(),
			/**
			 * Flag to determine whether to send email notifications to alternative hosts, default value is true.
			 * @example true
			 */
			alternative_hosts_email_notification: z.boolean().optional().default(true),
			/**
			 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
			 * @example true
			 */
			alternative_host_update_polls: z.boolean().optional(),
			/**
			 * Whether to allow an alternative host to manage meeting summaries.
			 * @example true
			 */
			alternative_host_manage_meeting_summary: z.boolean().optional(),
			/**
			 * Whether to allow an alternative host to manage meeting cloud recordings.
			 * @example false
			 */
			alternative_host_manage_cloud_recording: z.boolean().optional(),
			/**
			 * The registration approval type.
			 *
			 * * `0` - Automatically approve registrants.
			 * * `1` - Manually approve registrants.
			 * * `2` - Registration is not required.
			 *
			 * The host must be a Licensed user to enable meeting registration. Basic users cannot enable registration.
			 * @example 2
			 */
			approval_type: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional()
				.default(2),
			/**
			 * Whether to send an email notification to the host when someone registers for the meeting.
			 *
			 * This field only takes effect when `approval_type` is `0` (automatically approve registrants) or `1` (manually approve registrants).
			 *
			 * It has no effect when `approval_type` is `2` (registration is not required).
			 * @example true
			 */
			host_email_notification: z.boolean().optional(),
			/**
			 * Approve or block users from specific regions or countries from joining this meeting.
			 *
			 */
			approved_or_denied_countries_or_regions: z
				.object({
					/**
					 * List of countries or regions from where participants can join this meeting.
					 */
					approved_list: z.array(z.string()).optional(),
					/**
					 * List of countries or regions from where participants can not join this meeting.
					 */
					denied_list: z.array(z.string()).optional(),
					/**
					 * `true` - Setting enabled to either allow users or block users from specific regions to join your meetings.
					 *
					 *
					 * `false` - Setting disabled.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting.
					 *
					 *
					 * `approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.
					 *
					 *
					 * `deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`
					 * @example 'approve'
					 */
					method: z.enum(["approve", "deny"]).optional(),
				})
				.optional(),
			/**
			 * Determine how participants can join the audio portion of the meeting.
			 *  `both` - Both Telephony and VoIP.
			 *  `telephony` - Telephony only.
			 *  `voip` - VoIP only.
			 *  `thirdParty` - Third party audio conference.
			 * @example 'telephony'
			 */
			audio: z.enum(["both", "telephony", "voip", "thirdParty"]).optional().default("both"),
			/**
			 * Third party audio conference info.
			 * @example 'test'
			 */
			audio_conference_info: z.string().max(2048).optional(),
			/**
			 * If user has configured [Sign Into Zoom with Specified Domains](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.
			 * @example 'example.com'
			 */
			authentication_domains: z.string().optional(),
			/**
			 * The participants added here will receive unique meeting invite links and bypass authentication.
			 */
			authentication_exception: z
				.array(
					z.object({
						/**
						 * The participant's email address.
						 * @example 'jchill@example.com'
						 */
						email: z.email().optional(),
						/**
						 * The participant's name.
						 * @example 'Jill Chill'
						 */
						name: z.string().optional(),
						/**
						 * URL for participants to join the meeting.
						 * @example 'https://example.com/s/11111'
						 */
						join_url: z.string().optional(),
					}),
				)
				.optional(),
			/**
			 * Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).
			 * @example 'Sign in to Zoom'
			 */
			authentication_name: z.string().optional(),
			/**
			 * Meeting authentication option ID.
			 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
			 */
			authentication_option: z.string().optional(),
			/**
			 * The automatic recording settings.
			 * * `local` - Record the meeting locally.
			 * * `cloud` - Record the meeting to the cloud.
			 * * `none` - Auto-recording disabled.
			 *
			 * This value defaults to `none`.
			 * @example 'cloud'
			 */
			auto_recording: z.enum(["local", "cloud", "none"]).optional().default("none"),
			/**
			 * Whether to allow the host to pause or stop automatic cloud recording for this meeting. Only supported for cloud recording.
			 * @example false
			 */
			host_pause_stop_recording: z.boolean().optional(),
			/**
			 * Automatically add meeting recordings to a video channel in Video Management. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
			 */
			auto_add_recording_to_video_management: z
				.object({
					/**
					 * Whether to automatically add the meeting recording to video management.
					 * @example true
					 */
					enable: z.boolean().default(false),
					/**
					 * List of video management channels where the meeting recording will be added.
					 */
					channels: z
						.array(
							z.object({
								/**
								 * The unique ID of a video management channel.
								 * @example 'Uyh5qeykTDiA66YQEYmFPg'
								 */
								channel_id: z.string(),
								/**
								 * The name of the video management channel.
								 * @example 'Team Weekly Meetings'
								 */
								name: z.string().optional(),
							}),
						)
						.min(1)
						.max(5)
						.optional(),
				})
				.optional(),
			/**
			 * Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).
			 */
			breakout_room: z
				.object({
					/**
					 * Set this field's value to `true` to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Create a room or rooms.
					 */
					rooms: z
						.array(
							z.object({
								/**
								 * The breakout room's name.
								 * @example 'room1'
								 */
								name: z.string().optional(),
								/**
								 * Email addresses of the participants who are to be assigned to the breakout room.
								 */
								participants: z.array(z.string()).optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * The type of calendar integration used to schedule the meeting.
			 * * `1` - [Zoom Outlook add-in](https://support.zoom.us/hc/en-us/articles/360031592971-Getting-started-with-Outlook-plugin-and-add-in)
			 * * `2` - [Zoom for Google Workspace add-on](https://support.zoom.us/hc/en-us/articles/360020187492-Using-the-Zoom-for-Google-Workspace-add-on)
			 *
			 * Works with the `private_meeting` field to determine whether to share details of meetings or not.
			 * @example 1
			 */
			calendar_type: z.union([z.literal(1), z.literal(2)]).optional(),
			/**
			 * Close registration after event date.
			 * @example false
			 */
			close_registration: z.boolean().optional().default(false),
			/**
			 * Host meeting in China.
			 * @deprecated
			 * @example false
			 */
			cn_meeting: z.boolean().optional().default(false),
			/**
			 * Contact email for registration
			 * @example 'jchill@example.com'
			 */
			contact_email: z.string().optional(),
			/**
			 * Contact name for registration
			 * @example 'Jill Chill'
			 */
			contact_name: z.string().optional(),
			/**
			 * Custom keys and values assigned to the meeting.
			 */
			custom_keys: z
				.array(
					z.object({
						/**
						 * Custom key associated with the user.
						 * @example 'key1'
						 */
						key: z.string().max(64).optional(),
						/**
						 * Value of the custom key associated with the user.
						 * @example 'value1'
						 */
						value: z.string().max(256).optional(),
					}),
				)
				.max(10)
				.optional(),
			/**
			 * Whether to send email notifications to [alternative hosts](https://support.zoom.us/hc/en-us/articles/208220166) and [users with scheduling privileges](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-privilege). This value defaults to `true`.
			 * @example true
			 */
			email_notification: z.boolean().optional().default(true),
			/**
			 * Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**.
			 *
			 * `enhanced_encryption` - Enhanced encryption. Encryption is stored in the cloud if you enable this option.
			 *
			 *
			 * `e2ee` - [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions features.
			 * @example 'enhanced_encryption'
			 */
			encryption_type: z.enum(["enhanced_encryption", "e2ee"]).optional(),
			/**
			 * Only signed in users can join this meeting.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.
			 * @deprecated
			 * @example true
			 */
			enforce_login: z.boolean().optional(),
			/**
			 * Only signed in users with specified domains can join meetings.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.
			 * @deprecated
			 * @example 'example.com'
			 */
			enforce_login_domains: z.string().optional(),
			/**
			 * Whether the [**Focus Mode** feature](https://support.zoom.us/hc/en-us/articles/360061113751-Using-focus-mode) is enabled when the meeting starts.
			 * @example true
			 */
			focus_mode: z.boolean().optional(),
			/**
			 * List of global dial-in countries.
			 */
			global_dial_in_countries: z.array(z.string()).optional(),
			/**
			 * Global dial-in countries or regions.
			 */
			global_dial_in_numbers: z
				.array(
					z.object({
						/**
						 * City of the number, such as Chicago.
						 * @example 'New York'
						 */
						city: z.string().optional(),
						/**
						 * The country code, such as BR.
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Full name of country, such as Brazil.
						 * @example 'US'
						 */
						country_name: z.string().optional(),
						/**
						 * A phone number, such as +1 2332357613.
						 * @example '+1 1000200200'
						 */
						number: z.string().optional(),
						/**
						 * Type of number.
						 * @example 'toll'
						 */
						type: z.enum(["toll", "tollfree"]).optional(),
					}),
				)
				.optional(),
			/**
			 * Start video when the host joins the meeting.
			 * @example true
			 */
			host_video: z.boolean().optional(),
			/**
			 * Host meeting in India.
			 * @deprecated
			 * @example false
			 */
			in_meeting: z.boolean().optional().default(false),
			/**
			 * If the value of `join_before_host` field is set to `true`, use this field to indicate time limits when a participant may join a meeting before a host.
			 *
			 * *  `0` - Allow participant to join anytime.
			 * *  `5`- Allow participant to join 5 minutes before meeting start time.
			 *  * `10` - Allow participant to join 10 minutes before meeting start time.
			 * * `15` - Allow the participant to join 15 minutes before the meeting's start time.
			 * @example 0
			 */
			jbh_time: z.union([z.literal(0), z.literal(5), z.literal(10), z.literal(15)]).optional(),
			/**
			 * Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.
			 * @example true
			 */
			join_before_host: z.boolean().optional().default(false),
			/**
			 * [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for meeting.
			 */
			question_and_answer: z
				.object({
					/**
					 * * `true` - Enable [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for meeting.
					 *
					 * * `false` - Disable Q&amp;A for meeting. If not provided, the default value will be based on the user's setting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * * `true`: Allow participants to submit questions.
					 *
					 * * `false`: Do not allow submit questions.
					 * @example true
					 */
					allow_submit_questions: z.boolean().optional(),
					/**
					 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists..
					 *
					 * * `false` - Do not allow anonymous questions.(Not supported for simulive meeting.)
					 * @example true
					 */
					allow_anonymous_questions: z.boolean().optional(),
					/**
					 * Indicate whether you want attendees to be able to view answered questions only or view all questions.
					 *
					 * * `answered` - Attendees are able to view answered questions only.
					 *
					 * *  `all` - Attendees are able to view all questions submitted in the Q&amp;A.
					 * @example 'all'
					 */
					question_visibility: z.enum(["answered", "all"]).optional(),
					/**
					 * * `true` - Attendees can answer questions or leave a comment in the question thread.
					 *
					 * * `false` - Attendees can not answer questions or leave a comment in the question thread
					 * @example true
					 */
					attendees_can_comment: z.boolean().optional(),
					/**
					 * * `true` - Attendees can click the thumbs up button to bring popular questions to the top of the Q&amp;A window.
					 *
					 * * `false` - Attendees can not click the thumbs up button on questions.
					 * @example true
					 */
					attendees_can_upvote: z.boolean().optional(),
				})
				.optional(),
			/**
			 * The meeting's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** This feature is only available for certain Meeting add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
			 */
			language_interpretation: z
				.object({
					/**
					 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the meeting. If not provided, the default value will be based on the user's setting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the meeting's language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
								 *
								 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
								 *
								 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
								 * @deprecated
								 * @example 'US,FR'
								 */
								languages: z.string().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
								 *
								 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
								 *
								 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
								 *
								 * **custom_languages**: User-defined languages added by the user.
								 *
								 * For example, an interpreter translating between English and French should use `English,French`.
								 * @example 'English,French'
								 */
								interpreter_languages: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * The meeting's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
			 */
			sign_language_interpretation: z
				.object({
					/**
					 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the meeting. If not provided, the default value will be based on the user's setting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the meeting's sign language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * The interpreter's sign language.
								 *
								 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/api-reference/zoom-api/methods#operation/userSettings) API response.
								 * @example 'American'
								 */
								sign_language: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * `true` - Only authenticated users can join meetings.
			 * @example true
			 */
			meeting_authentication: z.boolean().optional(),
			/**
			 * Mute participants upon entry.
			 * @example false
			 */
			mute_upon_entry: z.boolean().optional().default(false),
			/**
			 * Start video when participants join the meeting.
			 * @example false
			 */
			participant_video: z.boolean().optional(),
			/**
			 * Whether the meeting is set as private.
			 * @example false
			 */
			private_meeting: z.boolean().optional(),
			/**
			 * Whether to send registrants an email confirmation.
			 * * `true` - Send a confirmation email.
			 * * `false` - Do not send a confirmation email.
			 * @example true
			 */
			registrants_confirmation_email: z.boolean().optional(),
			/**
			 * Whether to send registrants email notifications about their registration approval, cancellation, or rejection.
			 *
			 * * `true` - Send an email notification.
			 * * `false` - Do not send an email notification.
			 *
			 *  Set this value to `true` to also use the `registrants_confirmation_email` parameter.
			 * @example true
			 */
			registrants_email_notification: z.boolean().optional(),
			/**
			 * Registration type. Used for recurring meeting with fixed time only.
			 *  `1` - Attendees register once and can attend any of the occurrences.
			 *  `2` - Attendees need to register for each occurrence to attend.
			 *  `3` - Attendees register once and can choose one or more occurrences to attend.
			 * @example 1
			 */
			registration_type: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.default(1),
			/**
			 * Show social share buttons on the meeting registration page.
			 * This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).
			 * @example true
			 */
			show_share_button: z.boolean().optional(),
			/**
			 * Whether to show the meeting's join information on the registration confirmation page. This setting is only applied to meetings with registration enabled.
			 * @example true
			 */
			show_join_info: z.boolean().optional(),
			/**
			 * Whether to use a [Personal Meeting ID (PMI)](/docs/api/using-zoom-apis/#understanding-personal-meeting-id-pmi) for the meeting. This field is only used for scheduled meetings(`2`) and recurring meetings with no fixed time(`3`). If not provided, the default value will be based on the user's setting.
			 * @example false
			 */
			use_pmi: z.boolean().optional(),
			/**
			 * Enable the waiting room.
			 * @example false
			 */
			waiting_room: z.boolean().optional().default(false),
			/**
			 * Configuration settings for the meeting's waiting room.
			 */
			waiting_room_options: z
				.object({
					/**
					 * The waiting room behavior for this meeting.
					 * * `follow_setting` - Use the Zoom web portal setting.
					 * * `custom` - Specify which participants should go into the waiting room.
					 * @example 'follow_setting'
					 */
					mode: z.enum(["follow_setting", "custom"]),
					/**
					 * Which participants should be placed into the waiting room. Required if `mode` is set to `custom`.
					 * * `everyone` - Everyone.
					 * * `users_not_in_account` - Users not in your account.
					 * * `users_not_in_account_or_whitelisted_domains` - Users who are not in your account and not part of your whitelisted domains.
					 * * `users_not_on_invite` - Users not on the meeting invite.
					 * * `users_not_in_org` - Users not in your organization.
					 * @example 'everyone'
					 */
					who_goes_to_waiting_room: z
						.enum([
							"everyone",
							"users_not_in_account",
							"users_not_in_account_or_whitelisted_domains",
							"users_not_on_invite",
							"users_not_in_org",
						])
						.optional(),
				})
				.optional(),
			/**
			 * Whether to add a watermark when viewing a shared screen. If not provided, the default value will be based on the user's setting.
			 * @example false
			 */
			watermark: z.boolean().optional(),
			/**
			 * Whether to add an audio watermark to the meeting. If not provided, the default value will be based on the user's setting.
			 * @example false
			 */
			add_audio_watermark: z.boolean().optional(),
			/**
			 * Whether the **Allow host to save video order** feature is enabled.
			 * @example true
			 */
			host_save_video_order: z.boolean().optional(),
			/**
			 * Whether to set the meeting as an internal meeting.
			 * @example false
			 */
			internal_meeting: z.boolean().optional().default(false),
			/**
			 * A list of the meeting's invitees.
			 */
			meeting_invitees: z
				.array(
					z.object({
						/**
						 * The invitee's email address.
						 * @example 'jchill@example.com'
						 */
						email: z.email().optional(),
					}),
				)
				.optional(),
			/**
			 * Information about the **Enable continuous meeting chat** feature. This setting only applies to scheduled and recurring meetings (type `2`, `3`, and `8`). It is **not supported** for type `1` instant meetings or type `10` screen share only meetings.
			 */
			continuous_meeting_chat: z
				.object({
					/**
					 * Whether to enable the **Enable continuous meeting chat** setting. The default value is based on user settings. When the **Enable continuous meeting chat** setting is enabled, the default value is true. When the setting is disabled, the default value is false.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * The channel's ID.
					 * @example 'cabc1234567defghijkl01234'
					 */
					channel_id: z.string().optional(),
				})
				.optional(),
			/**
			 * Whether to set the meeting as a participant focused meeting.
			 * @example false
			 */
			participant_focused_meeting: z.boolean().optional().default(false),
			/**
			 * Whether to push meeting changes to the calendar.
			 *
			 *  To enable this feature, configure the **Configure Calendar and Contacts Service** in the user's profile page of the Zoom web portal and enable the **Automatically sync Zoom calendar events information bi-directionally between Zoom and integrated calendars.** setting in the **Settings** page of the Zoom web portal.
			 * * `true` - Push meeting changes to the calendar.
			 * * `false` - Do not push meeting changes to the calendar.
			 * @example false
			 */
			push_change_to_calendar: z.boolean().optional().default(false),
			/**
			 * The meeting's resources, including whiteboards and canvases.
			 */
			resources: z
				.array(
					z.object({
						/**
						 * The resource type.
						 * * `whiteboard` - A Zoom Whiteboard.
						 * * `canvas` - A Zoom Canvas.
						 * @example 'whiteboard'
						 */
						resource_type: z.enum(["whiteboard", "canvas"]).optional(),
						/**
						 * The resource ID. For a `whiteboard` resource, the whiteboard ID. For a `canvas` resource, the canvas ID.
						 * @example 'X4Hy02w3QUOdskKofgb9Jg'
						 */
						resource_id: z.string().optional(),
						/**
						 * The permission level for users to access the whiteboard. This field only applies to `whiteboard` resources and is not used for `canvas` resources.
						 * * `editor` - Users with link access can edit the board.
						 * * `commenter` - Users with link access can comment on the board.
						 * * `viewer` - Users with link access can view the board.
						 * @example 'editor'
						 */
						permission_level: z
							.enum(["editor", "commenter", "viewer"])
							.optional()
							.default("editor"),
					}),
				)
				.optional(),
			/**
			 * Whether to automatically start a meeting summary. If not provided, the default value will be based on the user's setting.
			 * @example false
			 */
			auto_start_meeting_summary: z.boolean().optional(),
			/**
			 * Defines who will receive a summary after this meeting. This field is applicable only when `auto_start_meeting_summary` is set to `true`.
			 * * `1` - Only meeting host.
			 * * `2` - Only meeting host, co-hosts, and alternative hosts.
			 * * `3` - Only meeting host and meeting invitees in our organization.
			 * * `4` - All meeting invitees including those outside of our organization. If not provided, the default value will be based on the user's setting.
			 * @example 1
			 */
			who_will_receive_summary: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			/**
			 * Whether to include participants added during the meeting when `who_will_receive_summary` is `3` (only the meeting host and meeting invitees in the organization) or `4` (all meeting invitees, including those outside the organization).
			 * @example false
			 */
			support_participants_receive_summary: z.boolean().optional(),
			/**
			 * Whether to automatically start meeting questions. If not provided, the default value is based on the user's setting.
			 * @example false
			 */
			auto_start_ai_companion_questions: z.boolean().optional(),
			/**
			 * Defines who can ask questions about this meeting's transcript. This field is applicable only when `auto_start_ai_companion_questions` is set to `true`.
			 * * `1` - All participants and invitees.
			 * * `2` - All participants only from when they join.
			 * * `3` - Only meeting host.
			 * * `4` - Participants and invitees in our organization.
			 * * `5` - Participants in our organization only from when they join. If not provided, the default value will be based on the user's setting.
			 * @example 1
			 */
			who_can_ask_questions: z
				.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
				.optional(),
			/**
			 * The summary template ID used to generate a meeting summary based on a predefined template. To get available summary templates, use the **Get user summary templates** API. If not provided, the default value will be based on the user's setting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.com/hc/en).
			 * @example '1e1356ad'
			 */
			summary_template_id: z.string().optional(),
			/**
			 * Enable the device testing.
			 * @example false
			 */
			device_testing: z.boolean().optional().default(false),
			/**
			 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
			 * @example true
			 */
			request_permission_to_unmute_participants: z.boolean().optional().default(false),
			/**
			 * Whether to allow the host and co-hosts to fully control the mute state of participants. If not provided, the default value will be based on the user's setting. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
			 * @example false
			 */
			allow_host_control_participant_mute_state: z.boolean().optional(),
			/**
			 * Whether to disable the participant video during meeting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
			 * @example false
			 */
			disable_participant_video: z.boolean().optional().default(false),
			/**
			 * Whether to include authenticated guest's email addresses in meetings' attendee reports.
			 * @example true
			 */
			email_in_attendee_report: z.boolean().optional(),
			/**
			 * Whether to automatically start deepfake risk detection. If not provided, the default value will be based on the user's setting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
			 * @example false
			 */
			auto_start_deepfake_detection: z.boolean().optional(),
			/**
			 * Whether to prevent participants from capturing Zoom meeting windows, which may include shared meeting content and chat messages. If not provided, the default value will be based on the user's setting.
			 * @example false
			 */
			prevent_screen_capture: z.boolean().optional(),
			/**
			 * Which recording options are unavailable to the in-meeting host through the Zoom client.
			 *
			 * * `none` - All recording options are available to the host. This is the default.
			 * * `all` - All recording options are unavailable to the host.
			 *
			 * Not supported when `auto_recording` is set to `local`.
			 * @example 'all'
			 */
			disable_recording_control: z.enum(["none", "all"]).optional().default("none"),
			/**
			 * Information about the **Allow participants to transcribe meetings with My Notes** setting. If this field is not provided, its value will follow the user's setting.
			 */
			allow_participants_to_transcribe_meetings_with_my_notes: z
				.object({
					/**
					 * Whether to allow participants to transcribe meetings with My Notes.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Specifies which participants can transcribe meetings with My Notes.
					 * * `organization` - Only participants in your organization.
					 * * `all` - All participants.
					 * @example 'organization'
					 */
					participant_scope: z.enum(["organization", "all"]).optional(),
				})
				.optional(),
		})
		.optional(),
	/**
	 * Meeting start date-time in UTC/GMT, such as `2020-03-31T12:02:00Z`.
	 * @example '2022-03-25T07:29:29Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting, since anyone with this URL will be able to log in to the Zoom Client as the host of the meeting.
	 * @example 'https://example.com/s/12345678901?zak=example_zak_token'
	 */
	start_url: z.string().optional(),
	/**
	 * The meeting status.
	 * * `waiting` - The meeting has not started.
	 * * `started` - The meeting is currently in progress.
	 * @example 'waiting'
	 */
	status: z.enum(["waiting", "started"]).optional(),
	/**
	 * The sensitivity label ID used to apply a sensitivity label to the meeting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
	 * @example 'WAzVaIjFR1Cxd767i9jksw'
	 */
	sensitivity_label_id: z.string().optional(),
	/**
	 * The account admin meeting template ID used to schedule a meeting using a [meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates). For a list of account admin-provided meeting templates, use the [**List meeting templates**](/docs/api-reference/zoom-api/methods#operation/listMeetingTemplates) API.
	 * * At this time, this field **only** accepts account admin meeting template IDs.
	 * * To enable the account admin meeting templates feature, [contact Zoom support](https://support.zoom.us/hc/en-us).
	 * @example 'Dv4YdINdTk+Z5RToadh5ug=='
	 */
	template_id: z.string().optional(),
	/**
	 * Timezone to format `start_time`.
	 * @example 'America/Los_Angeles'
	 */
	timezone: z.string().optional(),
	/**
	 * Meeting topic.
	 * @example 'My Meeting'
	 */
	topic: z.string().max(200).optional(),
	/**
	 * Tracking fields.
	 */
	tracking_fields: z
		.array(
			z.object({
				/**
				 * The tracking field's label.
				 * @example 'field1'
				 */
				field: z.string().optional(),
				/**
				 * The tracking field's value.
				 * @example 'value1'
				 */
				value: z.string().optional(),
				/**
				 * Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.
				 *
				 * `true`: Tracking field is visible.
				 *
				 *
				 * `false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only.
				 * @example true
				 */
				visible: z.boolean().optional(),
			}),
		)
		.optional(),
	/**
	 * The meeting type.
	 * * `1` - An instant meeting.
	 * * `2` - A scheduled meeting.
	 * * `3` - A recurring meeting with no fixed time.
	 * * `8` - A recurring meeting with fixed time.
	 * * `10` - A screen share only meeting.
	 * @example 2
	 */
	type: z
		.union([z.literal(1), z.literal(2), z.literal(3), z.literal(8), z.literal(10)])
		.optional()
		.default(2),
	/**
	 * The meeting dynamic host key.
	 * @example '123456'
	 */
	dynamic_host_key: z.string().optional(),
	/**
	 * The platform through which the meeting was created.
	 * * `other` - Created through another platform.
	 * * `open_api` - Created through Open API.
	 * * `web_portal` - Created through the web portal.
	 * * `zoom_scheduler` - Created through Zoom Scheduler.
	 * @example 'open_api'
	 */
	creation_source: z.enum(["other", "open_api", "web_portal", "zoom_scheduler"]).optional(),
});

export const meetingCreateStatus400Schema = z.unknown();

export const meetingCreateStatus404Schema = z.unknown();

export const meetingCreateStatus429Schema = z.unknown();

export const meetingCreateResponseSchema = meetingCreateStatus201Schema;

export const meetingCreateErrorSchema = z.union([
	meetingCreateStatus400Schema,
	meetingCreateStatus404Schema,
	meetingCreateStatus429Schema,
]);

/**
 * The meeting object.
 */
export const meetingCreateBodySchema = z
	.object({
		/**
		 * The meeting's agenda. This value has a maximum length of 2,000 characters.
		 * @example 'My Meeting'
		 */
		agenda: z.string().max(2000).optional(),
		/**
		 * Whether to automatically generate a passcode for the meeting when no passcode is provided and the user's **Require a passcode when scheduling new meetings** setting is enabled. Defaults to `true`. When set to `false`, meetings will only have a passcode if one is explicitly provided.
		 * @example true
		 */
		default_password: z.boolean().optional().default(true),
		/**
		 * The meeting's scheduled duration, in minutes. This field is used for `2` scheduled meetings and `8` recurring meetings with a fixed time. The value must be between 1 and 1440 minutes, which is equivalent to 24 hours.
		 * @example 60
		 */
		duration: z.int().min(1).max(1440).optional().default(60),
		/**
		 * The meeting passcode. By default, it can be up to 10 characters in length and may contain alphanumeric characters as well as special characters such as !, @, #, etc.
		 *
		 * **Note**:
		 * - If the account owner or administrator has configured [Passcode Requirement](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063160#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode **must** meet those requirements. You can retrieve the requirements using the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API or the [**Get account settings**](/docs/api/accounts/#tag/accounts/GET/accounts/{accountId}/settings) API.
		 * - If the **Require a passcode when scheduling new meetings** user setting is enabled and `default_password` is not explicitly set to `false`, a passcode will be automatically generated when one is not provided.
		 * - If the **Require a passcode when scheduling new meetings** setting is enabled and [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, a passcode will be automatically generated when one is not provided.
		 * @example '123456'
		 */
		password: z.string().max(10).optional(),
		/**
		 * Whether to create a prescheduled meeting via the [GSuite app](https://support.zoom.us/hc/en-us/articles/360020187492-Zoom-for-GSuite-add-on). This **only** supports the meeting `type` value of `2` scheduled meetings and `3` recurring meetings with no fixed time.
		 * * `true` - Create a prescheduled meeting.
		 * * `false` - Create a regular meeting.
		 * @example false
		 */
		pre_schedule: z.boolean().optional().default(false),
		/**
		 * The recurrence object. Use this object only for a meeting with type `8`, a recurring meeting with a fixed time.
		 */
		recurrence: z
			.object({
				/**
				 * This field selects the final date when the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. Cannot be used with `end_times`.
				 * @example '2022-04-02T15:59:00Z'
				 */
				end_date_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * This field selects how many times the meeting should recur before it is canceled. If `end_times` is set to 0, it means there is no end time. The maximum number of recurring is 60. Cannot be used with `end_date_time`.
				 * @example 7
				 */
				end_times: z.int().max(60).optional().default(1),
				/**
				 * This field is **only** for scheduling a **recurring meeting of type `3`**. It states the day in a month when the meeting should recur. The value range is from `1` to `31`.
				 *
				 * For the meeting to recur on 23rd of each month, provide `23` as this field's value and `1` as the `repeat_interval` field's value. To have the meeting recur every three months on 23rd of the month, change the `repeat_interval` field value to `3`.
				 * @example 1
				 */
				monthly_day: z.int().optional().default(1),
				/**
				 * This field is **only if** for scheduling a **recurring meeting of type `3`**.  It states the week of the month when the meeting should recur. If you use this field, you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.
				 *  `-1` - Last week of the month.
				 *  `1` - First week of the month.
				 *  `2` - Second week of the month.
				 *  `3` - Third week of the month.
				 *  `4` - Fourth week of the month.
				 * @example 1
				 */
				monthly_week: z
					.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				/**
				 * This field is **only if** for scheduling a **recurring meeting of type `3`**. It states a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field.
				 *
				 *
				 *  `1` - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` - Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 * @example 1
				 */
				monthly_week_day: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
						z.literal(6),
						z.literal(7),
					])
					.optional(),
				/**
				 * This field defines the interval when the meeting should recur. For instance, to schedule a meeting that recurs every two months, set this field's value as `2` and the value of the `type` parameter as `3`.
				 *
				 * For a daily meeting, the maximum number of recurrences is `99` days. For a weekly meeting, the maximum is `50` weeks. For a monthly meeting, the maximum is `10` months.
				 *
				 *
				 * @example 1
				 */
				repeat_interval: z.int().optional(),
				/**
				 * The recurrence meeting types.
				 *  `1` - Daily.
				 *  `2` - Weekly.
				 *  `3` - Monthly.
				 * @example 1
				 */
				type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
				/**
				 * This field is **required** if you're scheduling a recurring meeting of type `2`. It states the days of the week when the meeting should repeat.
				 *
				 * This field's value could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `1` as this field's value.
				 *
				 * **Note:** To set the meeting to occur on multiple days of a week, provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays, provide `1,3` as this field's value.
				 *
				 *
				 *  `1` - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` -  Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 * @example '1'
				 */
				weekly_days: z.enum(["1", "2", "3", "4", "5", "6", "7"]).optional().default("1"),
			})
			.optional(),
		/**
		 * The email address or user ID of the user to schedule a meeting for.
		 * @example 'jchill@example.com'
		 */
		schedule_for: z.string().optional(),
		/**
		 * Information about the meeting's settings.
		 */
		settings: z
			.object({
				/**
				 * This field adds additional meeting [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars). Provide this value as an array of [country codes](/docs/api/references/abbreviations/#countries) for the countries available as data center regions in the [**Account Profile**](https://zoom.us/account/setting) interface but have been opted out of in the [user settings](https://zoom.us/profile).
				 *
				 * For example, the data center regions selected in your [**Account Profile**](https://zoom.us/account) are `Europe`, `Hong Kong SAR`, `Australia`, `India`, `Japan`, `China`, `United States`, and `Canada`. However, in the [**My Profile**](https://zoom.us/profile) settings, you did **not** select `India` and `Japan` for meeting and webinar traffic routing.
				 *
				 * To include `India` and `Japan` as additional data centers, use the `[IN, TY]` value for this field.
				 */
				additional_data_center_regions: z.array(z.string()).optional(),
				/**
				 * Whether to allow attendees to join a meeting from multiple devices. This setting is only applied to meetings with registration enabled.
				 * @example true
				 */
				allow_multiple_devices: z.boolean().optional(),
				/**
				 * A semicolon-separated list of the meeting's alternative hosts' email addresses or IDs.
				 * @example 'jchill@example.com;thill@example.com'
				 */
				alternative_hosts: z.string().optional(),
				/**
				 * Whether to send email notifications to alternative hosts. This value defaults to `true`.
				 * @example true
				 */
				alternative_hosts_email_notification: z.boolean().optional().default(true),
				/**
				 * The registration approval type.
				 *
				 * * `0` - Automatically approve registrants.
				 * * `1` - Manually approve registrants.
				 * * `2` - Registration is not required.
				 *
				 * The host must be a Licensed user to enable meeting registration. Basic users cannot enable registration.
				 * @example 2
				 */
				approval_type: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.optional()
					.default(2),
				/**
				 * Whether to send an email notification to the host when someone registers for the meeting.
				 *
				 * This field only takes effect when `approval_type` is `0` (automatically approve registrants) or `1` (manually approve registrants).
				 *
				 * It has no effect when `approval_type` is `2` (registration is not required).
				 * @example true
				 */
				host_email_notification: z.boolean().optional(),
				/**
				 * The list of approved or blocked users from specific countries or regions who can join the meeting.
				 */
				approved_or_denied_countries_or_regions: z
					.object({
						/**
						 * The list of approved countries or regions.
						 */
						approved_list: z.array(z.string()).optional(),
						/**
						 * The list of blocked countries or regions.
						 */
						denied_list: z.array(z.string()).optional(),
						/**
						 * Whether to enable the [**Approve or block entry for users from specific countries/regions**](https://support.zoom.us/hc/en-us/articles/360060086231-Approve-or-block-entry-for-users-from-specific-countries-regions) setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Whether to allow or block users from specific countries or regions.
						 * * `approve` - Allow users from specific countries or regions to join the meeting. If you select this setting, include the approved countries or regions in the `approved_list` field.
						 * * `deny` - Block users from specific countries or regions from joining the meeting. If you select this setting, include the blocked countries or regions in the `denied_list` field.
						 * @example 'approve'
						 */
						method: z.enum(["approve", "deny"]).optional(),
					})
					.optional(),
				/**
				 * How participants join the audio portion of the meeting.
				 * * `both` - Both telephony and VoIP.
				 * * `telephony` - Telephony only.
				 * * `voip` - VoIP only.
				 * * `thirdParty` - Third party audio conference.
				 * @example 'telephony'
				 */
				audio: z.enum(["both", "telephony", "voip", "thirdParty"]).optional().default("both"),
				/**
				 * Third party audio conference information.
				 * @example 'test'
				 */
				audio_conference_info: z.string().max(2048).optional(),
				/**
				 * The meeting's authenticated domains. Only Zoom users whose email address contains an authenticated domain can join the meeting. Comma-separate multiple domains or use a wildcard for listing domains.
				 * @example 'example.com'
				 */
				authentication_domains: z.string().optional(),
				/**
				 * A list of participants who can bypass meeting authentication. These participants will receive a unique meeting invite.
				 */
				authentication_exception: z
					.array(
						z.object({
							/**
							 * The participant's email address.
							 * @example 'jchill@example.com'
							 */
							email: z.email().optional(),
							/**
							 * The participant's name.
							 * @example 'Jill Chill'
							 */
							name: z.string().optional(),
						}),
					)
					.optional(),
				/**
				 * If the `meeting_authentication` value is `true`, the type of authentication required for users to join a meeting.
				 *
				 * To get this value, use the `authentication_options` array's `id` value in the [**Get user settings**](/docs/api-reference/zoom-api/methods#operation/userSettings) API response.
				 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
				 */
				authentication_option: z.string().optional(),
				/**
				 * The automatic recording settings.
				 * * `local` - Record the meeting locally.
				 * * `cloud` - Record the meeting to the cloud.
				 * * `none` - Auto-recording disabled.
				 *
				 * This value defaults to `none`.
				 * @example 'cloud'
				 */
				auto_recording: z.enum(["local", "cloud", "none"]).optional().default("none"),
				/**
				 * Whether to allow the host to pause or stop automatic cloud recording for this meeting. Only supported for cloud recording.
				 * @example false
				 */
				host_pause_stop_recording: z.boolean().optional(),
				/**
				 * Automatically add meeting recordings to a video channel in video management. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
				 */
				auto_add_recording_to_video_management: z
					.object({
						/**
						 * Whether to automatically add the meeting recording to video management.
						 * @example true
						 */
						enable: z.boolean().default(false),
						/**
						 * List of video management channels where the meeting recording will be added.
						 */
						channels: z
							.array(
								z.object({
									/**
									 * The unique ID of a video management channel.
									 * @example 'Uyh5qeykTDiA66YQEYmFPg'
									 */
									channel_id: z.string(),
									/**
									 * The name of the video management channel.
									 * @example 'Team Weekly Meetings'
									 */
									name: z.string().optional(),
								}),
							)
							.min(1)
							.max(5)
							.optional(),
					})
					.optional(),
				/**
				 * The [pre-assigned breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms) settings.
				 */
				breakout_room: z
					.object({
						/**
						 * Whether to enable the [**Breakout Room pre-assign**](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms) option.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the breakout rooms.
						 */
						rooms: z
							.array(
								z.object({
									/**
									 * The breakout room's name.
									 * @example 'room1'
									 */
									name: z.string().optional(),
									/**
									 * The email addresses of the participants to assign to the breakout room.
									 */
									participants: z.array(z.string()).optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * The type of calendar integration used to schedule the meeting.
				 * * `1` - [Zoom Outlook add-in](https://support.zoom.us/hc/en-us/articles/360031592971-Getting-started-with-Outlook-plugin-and-add-in)
				 * * `2` - [Zoom for Google Workspace add-on](https://support.zoom.us/hc/en-us/articles/360020187492-Using-the-Zoom-for-Google-Workspace-add-on)
				 *
				 * Works with the `private_meeting` field to determine whether to share details of meetings or not.
				 * @example 1
				 */
				calendar_type: z.union([z.literal(1), z.literal(2)]).optional(),
				/**
				 * Whether to close registration after the event date. This value defaults to `false`.
				 * @example false
				 */
				close_registration: z.boolean().optional().default(false),
				/**
				 * Whether to host the meeting in China (CN). This value defaults to `false`.
				 * @deprecated
				 * @example false
				 */
				cn_meeting: z.boolean().optional().default(false),
				/**
				 * The contact email address for meeting registration.
				 * @example 'jchill@example.com'
				 */
				contact_email: z.string().optional(),
				/**
				 * The contact name for meeting registration.
				 * @example 'Jill Chill'
				 */
				contact_name: z.string().optional(),
				/**
				 * Whether to send email notifications to [alternative hosts](https://support.zoom.us/hc/en-us/articles/208220166) and [users with scheduling privileges](https://support.zoom.us/hc/en-us/articles/201362803-Scheduling-privilege). This value defaults to `true`.
				 * @example true
				 */
				email_notification: z.boolean().optional().default(true),
				/**
				 * The type of [end-to-end (E2EE) encryption](https://support.zoom.us/hc/en-us/articles/360048660871) to use for the meeting.
				 * * `enhanced_encryption` - Enhanced encryption. Encryption is stored in the cloud when you enable this option.
				 * * `e2ee` - End-to-end encryption. The encryption key is stored on your local device and **cannot** be obtained by anyone else. When you use E2EE encryption, [certain features](https://support.zoom.us/hc/en-us/articles/360048660871), such as cloud recording or phone and SIP/H.323 dial-in, are **disabled**.
				 * @example 'enhanced_encryption'
				 */
				encryption_type: z.enum(["enhanced_encryption", "e2ee"]).optional(),
				/**
				 * Whether to enable the [**Focus Mode** feature](https://support.zoom.us/hc/en-us/articles/360061113751-Using-focus-mode) when the meeting starts.
				 * @example true
				 */
				focus_mode: z.boolean().optional(),
				/**
				 * A list of available global dial-in countries.
				 */
				global_dial_in_countries: z.array(z.string()).optional(),
				/**
				 * Whether to start meetings with the host video on.
				 * @example true
				 */
				host_video: z.boolean().optional(),
				/**
				 * Whether to host the meeting in India (IN). This value defaults to `false`.
				 * @deprecated
				 * @example false
				 */
				in_meeting: z.boolean().optional().default(false),
				/**
				 * If the value of the `join_before_host` field is `true`, this field indicates the time limits when a participant can join a meeting before the meeting's host.
				 *
				 * * `0` - Allow the participant to join the meeting at anytime.
				 * * `5` - Allow the participant to join 5 minutes before the meeting's start time.
				 * * `10` - Allow the participant to join 10 minutes before the meeting's start time.
				 * * `15` - Allow the participant to join 15 minutes before the meeting's start time.
				 * @example 0
				 */
				jbh_time: z.union([z.literal(0), z.literal(5), z.literal(10), z.literal(15)]).optional(),
				/**
				 * Whether participants can join the meeting before its host. This field is only used for scheduled meetings (`2`) or recurring meetings (`3` and `8`). This value defaults to `false`.
				 *
				 * If the [**Waiting Room** feature](https://support.zoom.us/hc/en-us/articles/115000332726-Waiting-Room) is enabled, this setting is **disabled**.
				 * @example false
				 */
				join_before_host: z.boolean().optional().default(false),
				/**
				 * [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for meeting.
				 */
				question_and_answer: z
					.object({
						/**
						 * * `true` - Enable [Q&amp;A](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065237) for meeting.
						 *
						 * * `false` - Disable Q&amp;A for meeting. If not provided, the default value will be based on the user's setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * * `true` - Allow participants to submit questions.
						 *
						 * * `false` - Don't allow participants to submit questions.
						 * @example true
						 */
						allow_submit_questions: z.boolean().optional(),
						/**
						 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists.
						 *
						 * * `false` - Do not allow anonymous questions. Not supported for simulive meeting.
						 * @example true
						 */
						allow_anonymous_questions: z.boolean().optional(),
						/**
						 * Indicate whether you want to allow attendees to be able to view only answered questions or all questions.
						 *
						 * * `answered` - Attendees are able to view answered questions only.
						 *
						 * *  `all` - Attendees are able to view all questions submitted in the Q&amp;A.
						 * @example 'all'
						 */
						question_visibility: z.enum(["answered", "all"]).optional(),
						/**
						 * * `true` - Attendees can answer questions or leave a comment in the question thread.
						 *
						 * * `false` - Attendees can not answer questions or leave a comment in the question thread
						 * @example true
						 */
						attendees_can_comment: z.boolean().optional(),
						/**
						 * * `true` - Attendees can select the thumbs up button to bring popular questions to the top of the Q&amp;A window.
						 *
						 * * `false` - Attendees can't select the thumbs up button on questions.
						 * @example true
						 */
						attendees_can_upvote: z.boolean().optional(),
					})
					.optional(),
				/**
				 * The meeting's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** This feature is only available for certain Meeting add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
				 */
				language_interpretation: z
					.object({
						/**
						 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the meeting. If not provided, the default value will be based on the user's setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the meeting's language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
									 *
									 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
									 *
									 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
									 * @deprecated
									 * @example 'US,FR'
									 */
									languages: z.string().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
									 *
									 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
									 *
									 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
									 *
									 * **custom_languages**: User-defined languages added by the user.
									 *
									 * For example, an interpreter translating between English and French should use `English,French`.
									 * @example 'English,French'
									 */
									interpreter_languages: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * The meeting's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the meeting.
				 */
				sign_language_interpretation: z
					.object({
						/**
						 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the meeting. If not provided, the default value will be based on the user's setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the meeting's sign language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * The interpreter's sign language.
									 *
									 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/api-reference/zoom-api/methods#operation/userSettings) API response.
									 * @example 'American'
									 */
									sign_language: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * If true, only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join the meeting.
				 * @example true
				 */
				meeting_authentication: z.boolean().optional(),
				/**
				 * A list of the meeting's invitees.
				 */
				meeting_invitees: z
					.array(
						z.object({
							/**
							 * The invitee's email address.
							 * @example 'jchill@example.com'
							 */
							email: z.email().optional(),
						}),
					)
					.optional(),
				/**
				 * Whether to mute participants upon entry.
				 * @example false
				 */
				mute_upon_entry: z.boolean().optional().default(false),
				/**
				 * Whether to start meetings with the participant video on.
				 * @example false
				 */
				participant_video: z.boolean().optional(),
				/**
				 * Whether to set the meeting as private.
				 * @example false
				 */
				private_meeting: z.boolean().optional(),
				/**
				 * Whether to send registrants an email confirmation.
				 * * `true` - Send a confirmation email.
				 * * `false` - Do not send a confirmation email.
				 * @example true
				 */
				registrants_confirmation_email: z.boolean().optional(),
				/**
				 * Whether to send registrants email notifications about their registration approval, cancellation, or rejection.
				 *
				 * * `true` - Send an email notification.
				 * * `false` - Do not send an email notification.
				 *
				 *  Set this value to `true` to also use the `registrants_confirmation_email` parameter.
				 * @example true
				 */
				registrants_email_notification: z.boolean().optional(),
				/**
				 * The meeting's registration type.
				 * * `1` - Attendees register once and can attend any meeting occurrence.
				 * * `2` - Attendees must register for each meeting occurrence.
				 * * `3` - Attendees register once and can select one or more meeting occurrences to attend.
				 *
				 * This field is only for recurring meetings with fixed times (`8`). This value defaults to `1`.
				 * @example 1
				 */
				registration_type: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.default(1),
				/**
				 * Whether to include social media sharing buttons on the meeting's registration page. This setting is only applied to meetings with registration enabled.
				 * @example true
				 */
				show_share_button: z.boolean().optional(),
				/**
				 * Whether to show the meeting's join information on the registration confirmation page. This setting is only applied to meetings with registration enabled.
				 * @example true
				 */
				show_join_info: z.boolean().optional(),
				/**
				 * Whether to use a [Personal Meeting ID (PMI)](/docs/api/using-zoom-apis/#understanding-personal-meeting-id-pmi) for the meeting. This field is only used for scheduled meetings(`2`) and recurring meetings with no fixed time(`3`). If not provided, the default value will be based on the user's setting.
				 * @example false
				 */
				use_pmi: z.boolean().optional(),
				/**
				 * Whether to enable the [**Waiting Room** feature](https://support.zoom.us/hc/en-us/articles/115000332726-Waiting-Room). If this value is `true`, this **disables** the `join_before_host` setting.
				 * @example false
				 */
				waiting_room: z.boolean().optional(),
				/**
				 * Configuration settings for the meeting's waiting room.
				 */
				waiting_room_options: z
					.object({
						/**
						 * The waiting room behavior for this meeting.
						 * * `follow_setting` - Use the Zoom web portal setting.
						 * * `custom` - Specify which participants should go into the waiting room.
						 * @example 'follow_setting'
						 */
						mode: z.enum(["follow_setting", "custom"]),
						/**
						 * Which participants should be placed into the waiting room. Required if `mode` is set to `custom`.
						 * * `everyone` - Everyone.
						 * * `users_not_in_account` - Users not in your account.
						 * * `users_not_in_account_or_whitelisted_domains` - Users who are not in your account and not part of your whitelisted domains.
						 * * `users_not_on_invite` - Users not on the meeting invite.
						 * * `users_not_in_org` - Users not in your organization.
						 * @example 'everyone'
						 */
						who_goes_to_waiting_room: z
							.enum([
								"everyone",
								"users_not_in_account",
								"users_not_in_account_or_whitelisted_domains",
								"users_not_on_invite",
								"users_not_in_org",
							])
							.optional(),
					})
					.optional(),
				/**
				 * Whether to add a watermark when viewing a shared screen. If not provided, the default value will be based on the user's setting.
				 * @example false
				 */
				watermark: z.boolean().optional(),
				/**
				 * Whether to add an audio watermark to the meeting. If not provided, the default value will be based on the user's setting.
				 * @example false
				 */
				add_audio_watermark: z.boolean().optional(),
				/**
				 * Whether the **Allow host to save video order** feature is enabled.
				 * @example true
				 */
				host_save_video_order: z.boolean().optional(),
				/**
				 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
				 * @example true
				 */
				alternative_host_update_polls: z.boolean().optional(),
				/**
				 * Whether to allow an alternative host to manage meeting summaries.
				 * @example true
				 */
				alternative_host_manage_meeting_summary: z.boolean().optional(),
				/**
				 * Whether to allow an alternative host to manage meeting cloud recordings.
				 * @example false
				 */
				alternative_host_manage_cloud_recording: z.boolean().optional(),
				/**
				 * Whether to set the meeting as an internal meeting.
				 * @example false
				 */
				internal_meeting: z.boolean().optional().default(false),
				/**
				 * Information about the **Enable continuous meeting chat** feature. This setting only applies to scheduled and recurring meetings, types `2`, `3`, and `8`. It is **not supported** for type `1` instant meetings or type `10` screen share only meetings.
				 */
				continuous_meeting_chat: z
					.object({
						/**
						 * Whether to enable the **Enable continuous meeting chat** setting. The default value is based on user settings. When the **Enable continuous meeting chat** setting is enabled, the default value is true. When the setting is disabled, the default value is false.
						 * @example true
						 */
						enable: z.boolean().optional(),
					})
					.optional(),
				/**
				 * Whether to set the meeting as a participant focused meeting.
				 * @example false
				 */
				participant_focused_meeting: z.boolean().optional().default(false),
				/**
				 * Whether to push meeting changes to the calendar.
				 *
				 *  To enable this feature, configure the **Configure Calendar and Contacts Service** in the user's profile page of the Zoom web portal and enable the **Automatically sync Zoom calendar events information bi-directionally between Zoom and integrated calendars.** setting in the **Settings** page of the Zoom web portal.
				 * * `true` - Push meeting changes to the calendar.
				 * * `false` - Do not push meeting changes to the calendar.
				 * @example false
				 */
				push_change_to_calendar: z.boolean().optional().default(false),
				/**
				 * The meeting's resources, including whiteboards and canvases.
				 */
				resources: z
					.array(
						z.object({
							/**
							 * The resource type.
							 * * `whiteboard` - A Zoom Whiteboard.
							 * * `canvas` - A Zoom Canvas.
							 * @example 'whiteboard'
							 */
							resource_type: z.enum(["whiteboard", "canvas"]).optional(),
							/**
							 * The resource ID, either the whiteboard ID for a `whiteboard` resource or the canvas ID for a `canvas` resource.
							 * @example 'X4Hy02w3QUOdskKofgb9Jg'
							 */
							resource_id: z.string().optional(),
							/**
							 * The permission level for users to access the whiteboard. This field only applies to `whiteboard` resources and is not used for `canvas` resources.
							 * * `editor` - Users with link access can edit the board.
							 * * `commenter` - Users with link access can comment on the board.
							 * * `viewer` - Users with link access can view the board.
							 * @example 'editor'
							 */
							permission_level: z
								.enum(["editor", "commenter", "viewer"])
								.optional()
								.default("editor"),
						}),
					)
					.optional(),
				/**
				 * Whether to automatically start a meeting summary. If not provided, the default value will be based on the user's setting.
				 * @example false
				 */
				auto_start_meeting_summary: z.boolean().optional(),
				/**
				 * Who will receive a summary after this meeting. This field is applicable only when `auto_start_meeting_summary` is set to `true`.
				 *
				 * * `1` - Only meeting host.
				 *
				 * * `2` - Only meeting host, co-hosts, and alternative hosts.
				 *
				 * * `3` - Only meeting host and meeting invitees in our organization.
				 *
				 * * `4` - All meeting invitees including those outside of our organization. If not provided, the default value will be based on the user's setting.
				 * @example 1
				 */
				who_will_receive_summary: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				/**
				 * Whether to include participants added during the meeting when `who_will_receive_summary` is `3` only for the meeting host and meeting invitees in the organization, or `4`  for all meeting invitees, including those outside the organization.
				 * @example false
				 */
				support_participants_receive_summary: z.boolean().optional(),
				/**
				 * Whether to automatically start meeting questions. If not provided, the default value is based on the user's setting.
				 * @example false
				 */
				auto_start_ai_companion_questions: z.boolean().optional(),
				/**
				 * Defines who can ask questions about this meeting's transcript. This field is applicable only when `auto_start_ai_companion_questions` is set to `true`.
				 *
				 * * `1` - All participants and invitees.
				 *
				 * * `2` - All participants only from when they join.
				 *
				 * * `3` - Only meeting host.
				 *
				 * * `4` - Participants and invitees in our organization.
				 *
				 * * `5` - Participants in our organization only from when they join. If not provided, the default value will be based on the user's setting.
				 * @example 1
				 */
				who_can_ask_questions: z
					.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
					.optional(),
				/**
				 * The summary template ID used to generate a meeting summary based on a predefined template. To get available summary templates, use the **Get user summary templates** API. If not provided, the default value will be based on the user's setting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.com/hc/en).
				 * @example '1e1356ad'
				 */
				summary_template_id: z.string().optional(),
				/**
				 * Enable the device testing.
				 * @example false
				 */
				device_testing: z.boolean().optional().default(false),
				/**
				 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
				 * @example true
				 */
				request_permission_to_unmute_participants: z.boolean().optional().default(false),
				/**
				 * Whether to allow the host and co-hosts to fully control the mute state of participants. If not provided, the default value will be based on the user's setting. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
				 * @example false
				 */
				allow_host_control_participant_mute_state: z.boolean().optional(),
				/**
				 * Whether to disable the participant video during meeting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
				 * @example false
				 */
				disable_participant_video: z.boolean().optional().default(false),
				/**
				 * Whether to include authenticated guest's email addresses in meetings' attendee reports.
				 * @example true
				 */
				email_in_attendee_report: z.boolean().optional(),
				/**
				 * Whether to automatically start deepfake risk detection. If not provided, the default value will be based on the user's setting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
				 * @example false
				 */
				auto_start_deepfake_detection: z.boolean().optional(),
				/**
				 * Whether to prevent participants from capturing Zoom meeting windows, which may include shared meeting content and chat messages. If not provided, the default value will be based on the user's setting.
				 * @example false
				 */
				prevent_screen_capture: z.boolean().optional(),
				/**
				 * Which recording options are unavailable to the in-meeting host through the Zoom client.
				 *
				 * * `none` - All recording options are available to the host. This is the default.
				 * * `all` - All recording options are unavailable to the host.
				 *
				 * Not supported when `auto_recording` is set to `local`.
				 * @example 'all'
				 */
				disable_recording_control: z.enum(["none", "all"]).optional().default("none"),
				/**
				 * Information about the **Allow participants to transcribe meetings with My Notes** setting. If this field is not provided, its value will follow the user's setting.
				 */
				allow_participants_to_transcribe_meetings_with_my_notes: z
					.object({
						/**
						 * Whether to allow participants to transcribe meetings with My Notes.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Specifies which participants can transcribe meetings with My Notes.
						 * * `organization` - Only participants in your organization.
						 * * `all` - All participants.
						 * @example 'organization'
						 */
						participant_scope: z.enum(["organization", "all"]).optional(),
					})
					.optional(),
			})
			.optional(),
		/**
		 * The meeting's start time. This field is only used for scheduled or recurring meetings with a fixed time. This supports local time and GMT formats.
		 * * To set a meeting's start time in GMT, use the `yyyy-MM-ddTHH:mm:ssZ` date-time format, such as `2020-03-31T12:02:00Z`.
		 * * To set a meeting's start time using a specific timezone, use the `yyyy-MM-ddTHH:mm:ss` date-time format and specify the [timezone ID](/docs/api/references/abbreviations/#timezones) in the `timezone` field. If you do not specify a timezone, the `timezone` value defaults to your Zoom account's timezone. You can also use `UTC` for the `timezone` value.
		 *
		 * **Note:** If `start_time` is not specified or is set to a past value, it defaults to the current time.
		 * @example '2022-03-25T07:32:55Z'
		 */
		start_time: z.iso.datetime({ offset: true }).optional(),
		/**
		 * The sensitivity label ID used to apply a sensitivity label to the meeting. To enable this feature for your account, please [contact Zoom Support](https://support.zoom.us/hc/en-us).
		 * @example 'WAzVaIjFR1Cxd767i9jksw'
		 */
		sensitivity_label_id: z.string().optional(),
		/**
		 * The account admin meeting template ID used to schedule a meeting using a [meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates). For a list of account admin-provided meeting templates, use the [**List meeting templates**](/docs/api-reference/zoom-api/methods#operation/listMeetingTemplates) API.
		 * * At this time, this field **only** accepts account admin meeting template IDs.
		 * * To enable the account admin meeting templates feature, [contact Zoom support](https://support.zoom.us/hc/en-us).
		 * @example 'Dv4YdINdTk+Z5RToadh5ug=='
		 */
		template_id: z.string().optional(),
		/**
		 * The timezone to assign to the `start_time` value. This field is only used for scheduled or recurring meetings with a fixed time.
		 *
		 * For a list of supported timezones and their formats, see our [timezone list](/docs/api/references/abbreviations/#timezones).
		 * @example 'America/Los_Angeles'
		 */
		timezone: z.string().optional(),
		/**
		 * The meeting's topic.
		 * @example 'My Meeting'
		 */
		topic: z.string().max(200).optional(),
		/**
		 * Information about the meeting's tracking fields.
		 */
		tracking_fields: z
			.array(
				z.object({
					/**
					 * The tracking field's label.
					 * @example 'field1'
					 */
					field: z.string(),
					/**
					 * The tracking field's value.
					 * @example 'value1'
					 */
					value: z.string().optional(),
				}),
			)
			.optional(),
		/**
		 * The type of meeting.
		 * * `1` - An instant meeting.
		 * * `2` - A scheduled meeting.
		 * * `3` - A recurring meeting with no fixed time.
		 * * `8` - A recurring meeting with fixed time.
		 * * `10` - A screen share only meeting.
		 * @example 2
		 */
		type: z
			.union([z.literal(1), z.literal(2), z.literal(3), z.literal(8), z.literal(10)])
			.optional()
			.default(2),
	})
	.optional();

export const meetingCreatePathSchema = z.object({
	userId: meetingCreatePathUserIdSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass [the `me` value](/docs/api/rest/using-zoom-apis/#the-me-keyword).
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const listUpcomingMeetingPathUserIdSchema = z.string();

export const listUpcomingMeetingStatus200Schema = z.object({
	/**
	 * The total number of all records available across all pages.
	 * @example 1
	 */
	total_records: z.int().optional(),
	/**
	 * List of upcoming meeting objects.
	 */
	meetings: z
		.array(
			z.object({
				/**
				 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-) - a unique identifier of the meeting in **long** format, represented as int64 data type in JSON. Also known as the meeting number.
				 * @example 97763643886
				 */
				id: z.int().optional(),
				/**
				 * The meeting topic.
				 * @example 'My Meeting'
				 */
				topic: z.string().optional(),
				/**
				 * Meeting types.
				 * `1` - Instant meeting.
				 * `2` - Scheduled meeting.
				 * `3` - Recurring meeting with no fixed time.
				 * `8` - Recurring meeting with a fixed time.
				 * @example 2
				 */
				type: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)]).optional(),
				/**
				 * The meeting's start time.
				 * @example '2022-03-23T06:00:00Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Meeting duration.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * The timezone to format the meeting start time.
				 * @example 'America/Los_Angeles'
				 */
				timezone: z.string().optional(),
				/**
				 * The meeting creation time.
				 * @example '2022-03-23T05:31:16Z'
				 */
				created_at: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The URL that participants can use to join a meeting.
				 * @example 'https://example.com/j/11111'
				 */
				join_url: z.string().optional(),
				/**
				 * The meeting passcode. This passcode may only contain characters `[a-z A-Z 0-9 @ - _ * !]`.
				 * @example '123456'
				 */
				passcode: z.string().optional(),
				/**
				 * Use a [personal meeting ID (PMI)](/docs/api/rest/using-zoom-apis/#understanding-personal-meeting-id-pmi). Only used for scheduled meetings and recurring meetings with no fixed time.
				 * @example false
				 */
				use_pmi: z.boolean().optional(),
				/**
				 * Whether the current user is the host of the meeting.
				 * @example true
				 */
				is_host: z.boolean().optional(),
				/**
				 * Whether the meeting is scheduled as an all-day event.
				 * @example false
				 */
				is_all_day: z.boolean().optional(),
			}),
		)
		.optional(),
});

export const listUpcomingMeetingStatus404Schema = z.unknown();

export const listUpcomingMeetingStatus429Schema = z.unknown();

export const listUpcomingMeetingResponseSchema = listUpcomingMeetingStatus200Schema;

export const listUpcomingMeetingErrorSchema = z.union([
	listUpcomingMeetingStatus404Schema,
	listUpcomingMeetingStatus429Schema,
]);

export const listUpcomingMeetingPathSchema = z.object({
	userId: listUpcomingMeetingPathUserIdSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass the `me` value.
 */
export const userPACsPathUserIdSchema = z.string();

export const userPACsStatus200Schema = z.object({
	/**
	 * Information about the PAC accounts.
	 */
	pac_accounts: z
		.array(
			z.object({
				/**
				 * The conference ID.
				 * @example 111111
				 */
				conference_id: z.int().optional(),
				/**
				 * Information about the account's dedicated dial-in numbers.
				 */
				dedicated_dial_in_number: z
					.array(
						z.object({
							/**
							 * The dial-in country code.
							 * @example 'USA'
							 */
							country: z.string().optional(),
							/**
							 * The dial-in number.
							 * @example '5550110'
							 */
							number: z.string().max(16).optional(),
						}),
					)
					.optional(),
				/**
				 * Information about the account's global dial-in numbers.
				 */
				global_dial_in_numbers: z
					.array(
						z.object({
							/**
							 * The global dial-in country code.
							 * @example 'USA'
							 */
							country: z.string().optional(),
							/**
							 * The global dial-in number.
							 * @example '5550100'
							 */
							number: z.string().max(16).optional(),
						}),
					)
					.optional(),
				/**
				 * The listen-only password, up to six characters in length.
				 * @example '3c2b1a'
				 */
				listen_only_password: z.string().max(6).optional(),
				/**
				 * The participant password, up to six characters in length.
				 * @example 'a1b2c3'
				 */
				participant_password: z.string().max(6).optional(),
			}),
		)
		.optional(),
});

export const userPACsStatus400Schema = z.unknown();

export const userPACsStatus404Schema = z.unknown();

export const userPACsStatus429Schema = z.unknown();

export const userPACsResponseSchema = userPACsStatus200Schema;

export const userPACsErrorSchema = z.union([
	userPACsStatus400Schema,
	userPACsStatus404Schema,
	userPACsStatus429Schema,
]);

export const userPACsPathSchema = z.object({
	userId: userPACsPathUserIdSchema,
});

/**
 * @example '93398114182'
 */
export const createBatchPollsPathMeetingIdSchema = z.string();

export const createBatchPollsStatus201Schema = z.object({
	polls: z
		.array(
			z.object({
				/**
				 * Whether to allow meeting participants to answer poll questions anonymously:
				 * * `true` &mdash; Anonymous polls enabled.
				 * * `false` &mdash; Participants cannot answer poll questions anonymously.
				 * @example true
				 */
				anonymous: z.boolean().optional(),
				/**
				 * Meeting Poll ID
				 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
				 */
				id: z.string().optional(),
				/**
				 * The type of poll:
				 * * `1` &mdash; Poll.
				 * * `2` &mdash; Advanced Poll. This feature must be enabled in your Zoom account.
				 * * `3` &mdash; Quiz. This feature must be enabled in your Zoom account.
				 * @example 2
				 */
				poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
				/**
				 * The information about the poll's questions.
				 */
				questions: z
					.array(
						z.object({
							/**
							 * The allowed maximum number of characters. This field only returns for `short_answer` and `long_answer` polls.
							 * @example 200
							 */
							answer_max_character: z.int().optional(),
							/**
							 * The allowed minimum number of characters. This field only returns for `short_answer` and `long_answer` polls.
							 * @example 1
							 */
							answer_min_character: z.int().optional(),
							/**
							 * Whether participants must answer the question:
							 * * `true` &mdash; The participant must answer the question.
							 * * `false` &mdash; The participant does not need to answer the question.
							 * @example false
							 */
							answer_required: z.boolean().optional(),
							/**
							 * The poll question's available answers.
							 */
							answers: z.array(z.string()).optional(),
							/**
							 * Whether the correct answer is case sensitive. This field only returns for `fill_in_the_blank` polls:
							 * * `true` &mdash; The answer is case-sensitive.
							 * * `false` &mdash; The answer is not case-sensitive.
							 * @example false
							 */
							case_sensitive: z.boolean().optional().default(false),
							/**
							 * The poll question's title. For `fill_in_the_blank` polls, this field is the poll's question.
							 * @example 'How useful was this meeting?'
							 */
							name: z.string().optional(),
							/**
							 * The information about the prompt questions. This object only returns for `matching` and `rank_order` polls.
							 */
							prompts: z
								.array(
									z.object({
										/**
										 * The question prompt's title.
										 * @example 'How are you?'
										 */
										prompt_question: z.string().optional(),
										/**
										 * The question prompt's correct answers.
										 */
										prompt_right_answers: z.array(z.string()).optional(),
									}),
								)
								.optional(),
							/**
							 * The high score label for the `rating_max_value` field. This field only returns for `rating_scale` polls.
							 * @example 'Extremely Likely'
							 */
							rating_max_label: z.string().optional(),
							/**
							 * The rating scale's maximum value. This field only returns for `rating_scale` polls.
							 * @example 4
							 */
							rating_max_value: z.int().max(10).optional(),
							/**
							 * The low score label for the `rating_min_value` field. This field only returns for `rating_scale` polls.
							 * @example 'Not likely'
							 */
							rating_min_label: z.string().optional(),
							/**
							 * The rating scale's minimum value. This field only returns for `rating_scale` polls.
							 * @example 0
							 */
							rating_min_value: z.int().optional(),
							/**
							 * The poll question's correct answer(s).
							 */
							right_answers: z.array(z.string()).optional(),
							/**
							 * Whether to display the radio selection as a drop-down box:
							 * * `true` &mdash; Show as a drop-down box.
							 * * `false` &mdash; Do not show as a drop-down box.
							 * @example false
							 */
							show_as_dropdown: z.boolean().optional(),
							/**
							 * The poll's question and answer type:
							 * * `single` &mdash; Single choice.
							 * * `multiple` &mdash; Multiple choice.
							 * * `matching` &mdash; Matching.
							 * * `rank_order` &mdash; Rank order.
							 * * `short_answer` &mdash; Short answer.
							 * * `long_answer` &mdash; Long answer.
							 * * `fill_in_the_blank` &mdash; Fill in the blank.
							 * * `rating_scale` &mdash; Rating scale.
							 * @example 'single'
							 */
							type: z
								.union([
									z.literal("single"),
									z.literal("multiple"),
									z.literal("matching"),
									z.literal("rank_order"),
									z.literal("short_answer"),
									z.literal("long_answer"),
									z.literal("fill_in_the_blank"),
									z.literal("rating_scale"),
								])
								.optional(),
						}),
					)
					.optional(),
				/**
				 * The status of the meeting poll:
				 *  `notstart` - Poll not started
				 *  `started` - Poll started
				 *  `ended` - Poll ended
				 *  `sharing` - Sharing poll results
				 * @example 'notstart'
				 */
				status: z
					.union([
						z.literal("notstart"),
						z.literal("started"),
						z.literal("ended"),
						z.literal("sharing"),
					])
					.optional(),
				/**
				 * The title for the poll.
				 * @example 'Learn something new'
				 */
				title: z.string().optional(),
			}),
		)
		.optional(),
});

export const createBatchPollsStatus400Schema = z.unknown();

export const createBatchPollsStatus404Schema = z.unknown();

export const createBatchPollsStatus429Schema = z.unknown();

export const createBatchPollsResponseSchema = createBatchPollsStatus201Schema;

export const createBatchPollsErrorSchema = z.union([
	createBatchPollsStatus400Schema,
	createBatchPollsStatus404Schema,
	createBatchPollsStatus429Schema,
]);

/**
 * The batch meeting poll object
 */
export const createBatchPollsBodySchema = z
	.object({
		/**
		 * The information about the meeting's polls.
		 */
		polls: z
			.array(
				z.object({
					/**
					 * Whether to allow meeting participants to answer poll questions anonymously:
					 * * `true` &mdash; Anonymous polls enabled.
					 * * `false` &mdash; Participants cannot answer poll questions anonymously.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					anonymous: z.boolean().optional().default(false),
					/**
					 * The type of poll:
					 * * `1` &mdash; Poll.
					 * * `2` &mdash; Advanced Poll. This feature must be enabled in your Zoom account.
					 * * `3` &mdash; Quiz. This feature must be enabled in your Zoom account.
					 *
					 *  This value defaults to `1`.
					 * @example 2
					 */
					poll_type: z
						.union([z.literal(1), z.literal(2), z.literal(3)])
						.optional()
						.default(1),
					/**
					 * The information about the poll's questions.
					 */
					questions: z
						.array(
							z.object({
								/**
								 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
								 * * For `short_answer` polls, a maximum of 500 characters.
								 * * For `long_answer` polls, a maximum of 2,000 characters.
								 * @example 200
								 */
								answer_max_character: z.int().optional(),
								/**
								 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
								 * @example 1
								 */
								answer_min_character: z.int().min(1).optional(),
								/**
								 * Whether participants must answer the question:
								 * * `true` &mdash; The participant must answer the question.
								 * * `false` &mdash; The participant does not need to answer the question.
								 *
								 * **Note:**
								 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
								 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
								 * @example false
								 */
								answer_required: z.boolean().optional().default(false),
								/**
								 * The poll question's available answers. This field requires a **minimum** of two answers.
								 *
								 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
								 * * For `matching` polls, you can only provide a maximum of 16 answers.
								 * * For `rank_order` polls, you can only provide a maximum of seven answers.
								 */
								answers: z.array(z.string()).min(2).optional(),
								/**
								 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
								 * * `true` &mdash; The answer is case-sensitive.
								 * * `false` &mdash; The answer is not case-sensitive.
								 *
								 * This value defaults to `false`.
								 * @example false
								 */
								case_sensitive: z.boolean().optional().default(false),
								/**
								 * The poll question's title, up to 1024 characters.
								 *
								 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
								 * @example 'How useful was this meeting?'
								 */
								name: z.string().max(1024).optional(),
								/**
								 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
								 */
								prompts: z
									.array(
										z.object({
											/**
											 * The question prompt's title.
											 * @example 'How are you?'
											 */
											prompt_question: z.string().optional(),
											/**
											 * The question prompt's correct answers:
											 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
											 * * For `rank_order` polls, you can only provide one correct answer.
											 */
											prompt_right_answers: z.array(z.string()).optional(),
										}),
									)
									.optional(),
								/**
								 * The high score label for the `rating_max_value` field.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 'Extremely Likely'
								 */
								rating_max_label: z.string().optional(),
								/**
								 * The rating scale's maximum value, up to a maximum value of 10.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 4
								 */
								rating_max_value: z.int().max(10).optional(),
								/**
								 * The low score label for the `rating_min_value` field.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 'Not likely'
								 */
								rating_min_label: z.string().optional(),
								/**
								 * The rating scale's minimum value. This value cannot be less than zero.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 1
								 */
								rating_min_value: z.int().min(1).optional(),
								/**
								 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
								 *
								 *  For `single` and `matching` polls, this field only accepts one answer.
								 */
								right_answers: z.array(z.string()).min(1).optional(),
								/**
								 * Whether to display the radio selection as a drop-down box:
								 * * `true` &mdash; Show as a drop-down box.
								 * * `false` &mdash; Do not show as a drop-down box.
								 *
								 * This value defaults to `false`.
								 * @example false
								 */
								show_as_dropdown: z.boolean().optional().default(false),
								/**
								 * The poll's question and answer type:
								 * * `single` &mdash; Single choice.
								 * * `multiple` &mdash; Multiple choice.
								 * * `matching` &mdash; Matching.
								 * * `rank_order` &mdash; Rank order.
								 * * `short_answer` &mdash; Short answer.
								 * * `long_answer` &mdash; Long answer.
								 * * `fill_in_the_blank` &mdash; Fill in the blank.
								 * * `rating_scale` &mdash; Rating scale.
								 * @example 'single'
								 */
								type: z
									.union([
										z.literal("single"),
										z.literal("multiple"),
										z.literal("matching"),
										z.literal("rank_order"),
										z.literal("short_answer"),
										z.literal("long_answer"),
										z.literal("fill_in_the_blank"),
										z.literal("rating_scale"),
									])
									.optional(),
							}),
						)
						.optional(),
					/**
					 * The poll's title, up to 64 characters.
					 * @example 'Learn something new'
					 */
					title: z.string().max(64).optional(),
				}),
			)
			.min(1)
			.max(25)
			.optional(),
	})
	.optional();

export const createBatchPollsPathSchema = z.object({
	meetingId: createBatchPollsPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingPollsPathMeetingIdSchema = z.int();

/**
 * Whether to query for polls with the **Anonymous** option enabled:
 * * `true` &mdash; Query for polls with the **Anonymous** option enabled.
 * * `false` &mdash; Do not query for polls with the **Anonymous** option enabled.
 * @example true
 */
export const meetingPollsQueryAnonymousSchema = z.boolean().optional();

/**
 * Poll List
 * Poll List
 */
export const meetingPollsStatus200Schema = z.object({
	/**
	 * An array of polls.
	 */
	polls: z
		.array(
			z
				.object({
					/**
					 * The poll ID.
					 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
					 */
					id: z.string().optional(),
					/**
					 * The meeting poll's status.
					 * `notstart` - Poll not started
					 * `started` - Poll started
					 * `ended` - Poll ended
					 * `sharing` - Sharing poll results
					 * `deactivated` - Poll deactivated
					 * @example 'notstart'
					 */
					status: z.enum(["notstart", "started", "ended", "sharing", "deactivated"]).optional(),
				})
				.extend({
					/**
					 * Whether meeting participants can answer poll questions anonymously.
					 *
					 * This value defaults to `false`.
					 * @example true
					 */
					anonymous: z.boolean().optional().default(false),
					/**
					 * The type of poll.
					 * * `1` - Poll.
					 * * `2` - Advanced Poll. This feature must be enabled in your Zoom account.
					 * * `3` - Quiz. This feature must be enabled in your Zoom account.
					 *
					 *  This value defaults to `1`.
					 * @example 2
					 */
					poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
					/**
					 * Information about the poll's questions.
					 */
					questions: z
						.array(
							z.object({
								/**
								 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
								 * * For `short_answer` polls, a maximum of 500 characters.
								 * * For `long_answer` polls, a maximum of 2,000 characters.
								 * @example 200
								 */
								answer_max_character: z.int().optional(),
								/**
								 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
								 * @example 1
								 */
								answer_min_character: z.int().min(1).optional(),
								/**
								 * Whether participants must answer the question:
								 * * `true` &mdash; The participant must answer the question.
								 * * `false` &mdash; The participant does not need to answer the question.
								 *
								 * **Note:**
								 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
								 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
								 * @example false
								 */
								answer_required: z.boolean().optional().default(false),
								/**
								 * The poll question's available answers. This field requires a **minimum** of two answers.
								 *
								 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
								 * * For `matching` polls, you can only provide a maximum of 16 answers.
								 * * For `rank_order` polls, you can only provide a maximum of seven answers.
								 */
								answers: z.array(z.string()).min(2).optional(),
								/**
								 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
								 * * `true` &mdash; The answer is case-sensitive.
								 * * `false` &mdash; The answer is not case-sensitive.
								 *
								 * This value defaults to `false`.
								 * @example false
								 */
								case_sensitive: z.boolean().optional().default(false),
								/**
								 * The poll question, up to 1024 characters.
								 *
								 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
								 * @example 'How useful was this meeting?'
								 */
								name: z.string().max(1024).optional(),
								/**
								 * Information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
								 */
								prompts: z
									.array(
										z.object({
											/**
											 * The question prompt's title.
											 * @example 'How are you?'
											 */
											prompt_question: z.string().optional(),
											/**
											 * The question prompt's correct answers:
											 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
											 * * For `rank_order` polls, you can only provide one correct answer.
											 */
											prompt_right_answers: z.array(z.string()).optional(),
										}),
									)
									.optional(),
								/**
								 * The high score label for the `rating_max_value` field.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 'Extremely Likely'
								 */
								rating_max_label: z.string().optional(),
								/**
								 * The rating scale's maximum value, up to a maximum value of 10.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 4
								 */
								rating_max_value: z.int().max(10).optional(),
								/**
								 * The low score label for the `rating_min_value` field.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 'Not likely'
								 */
								rating_min_label: z.string().optional(),
								/**
								 * The rating scale's minimum value. This value cannot be less than zero.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 0
								 */
								rating_min_value: z.int().min(0).optional(),
								/**
								 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
								 *
								 *  For `single` and `matching` polls, this field only accepts one answer.
								 */
								right_answers: z.array(z.string()).min(1).optional(),
								/**
								 * Whether to display the radio selection as a drop-down box:
								 * * `true` &mdash; Show as a drop-down box.
								 * * `false` &mdash; Do not show as a drop-down box.
								 *
								 * This value defaults to `false`.
								 * @example false
								 */
								show_as_dropdown: z.boolean().optional().default(false),
								/**
								 * The poll's question and answer type:
								 * * `single` &mdash; Single choice.
								 * * `multiple` &mdash; Multiple choice.
								 * * `matching` &mdash; Matching.
								 * * `rank_order` &mdash; Rank order.
								 * * `short_answer` &mdash; Short answer.
								 * * `long_answer` &mdash; Long answer.
								 * * `fill_in_the_blank` &mdash; Fill in the blank.
								 * * `rating_scale` &mdash; Rating scale.
								 * @example 'single'
								 */
								type: z
									.union([
										z.literal("single"),
										z.literal("multiple"),
										z.literal("matching"),
										z.literal("rank_order"),
										z.literal("short_answer"),
										z.literal("long_answer"),
										z.literal("fill_in_the_blank"),
										z.literal("rating_scale"),
									])
									.optional(),
							}),
						)
						.optional(),
					/**
					 * The poll's title, up to 64 characters.
					 * @example 'Learn something new'
					 */
					title: z.string().max(64).optional(),
				}),
		)
		.optional(),
	/**
	 * The number of all records available across pages
	 * @example 1
	 */
	total_records: z.int().optional(),
});

export const meetingPollsStatus400Schema = z.unknown();

export const meetingPollsStatus404Schema = z.unknown();

export const meetingPollsStatus429Schema = z.unknown();

export const meetingPollsResponseSchema = meetingPollsStatus200Schema;

export const meetingPollsErrorSchema = z.union([
	meetingPollsStatus400Schema,
	meetingPollsStatus404Schema,
	meetingPollsStatus429Schema,
]);

export const meetingPollsPathSchema = z.object({
	meetingId: meetingPollsPathMeetingIdSchema,
});

export const meetingPollsQuerySchema = z.object({
	anonymous: meetingPollsQueryAnonymousSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingPollCreatePathMeetingIdSchema = z.int();

export const meetingPollCreateStatus201Schema = z
	.object({
		/**
		 * The meeting poll ID
		 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
		 */
		id: z.string().optional(),
		/**
		 * The status of the meeting poll:
		 *  `notstart` - Poll not started
		 *  `started` - Poll started
		 *  `ended` - Poll ended
		 *  `sharing` - Sharing poll results
		 * @example 'notstart'
		 */
		status: z
			.union([
				z.literal("notstart"),
				z.literal("started"),
				z.literal("ended"),
				z.literal("sharing"),
			])
			.optional(),
	})
	.extend({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The type of poll:
		 * * `1` &mdash; Poll.
		 * * `2` &mdash; Advanced Poll. This feature must be enabled in your Zoom account.
		 * * `3` &mdash; Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * The information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question:
					 * * `true` &mdash; The participant must answer the question.
					 * * `false` &mdash; The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
					 * * `true` &mdash; The answer is case-sensitive.
					 * * `false` &mdash; The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box:
					 * * `true` &mdash; Show as a drop-down box.
					 * * `false` &mdash; Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type:
					 * * `single` &mdash; Single choice.
					 * * `multiple` &mdash; Multiple choice.
					 * * `matching` &mdash; Matching.
					 * * `rank_order` &mdash; Rank order.
					 * * `short_answer` &mdash; Short answer.
					 * * `long_answer` &mdash; Long answer.
					 * * `fill_in_the_blank` &mdash; Fill in the blank.
					 * * `rating_scale` &mdash; Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	});

export const meetingPollCreateStatus400Schema = z.unknown();

export const meetingPollCreateStatus404Schema = z.unknown();

export const meetingPollCreateStatus429Schema = z.unknown();

export const meetingPollCreateResponseSchema = meetingPollCreateStatus201Schema;

export const meetingPollCreateErrorSchema = z.union([
	meetingPollCreateStatus400Schema,
	meetingPollCreateStatus404Schema,
	meetingPollCreateStatus429Schema,
]);

/**
 * The meeting and Webinar polling object.
 * The meeting poll object.
 */
export const meetingPollCreateBodySchema = z
	.object({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The type of poll:
		 * * `1` &mdash; Poll.
		 * * `2` &mdash; Advanced Poll. This feature must be enabled in your Zoom account.
		 * * `3` &mdash; Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * The information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question:
					 * * `true` &mdash; The participant must answer the question.
					 * * `false` &mdash; The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
					 * * `true` &mdash; The answer is case-sensitive.
					 * * `false` &mdash; The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box:
					 * * `true` &mdash; Show as a drop-down box.
					 * * `false` &mdash; Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type:
					 * * `single` &mdash; Single choice.
					 * * `multiple` &mdash; Multiple choice.
					 * * `matching` &mdash; Matching.
					 * * `rank_order` &mdash; Rank order.
					 * * `short_answer` &mdash; Short answer.
					 * * `long_answer` &mdash; Long answer.
					 * * `fill_in_the_blank` &mdash; Fill in the blank.
					 * * `rating_scale` &mdash; Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	})
	.optional();

export const meetingPollCreatePathSchema = z.object({
	meetingId: meetingPollCreatePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a `long` format integer, not a simple integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingPollGetPathMeetingIdSchema = z.int();

/**
 * The poll ID.
 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
 */
export const meetingPollGetPathPollIdSchema = z.string();

export const meetingPollGetStatus200Schema = z
	.object({
		/**
		 * The meeting poll ID.
		 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
		 */
		id: z.string().optional(),
		/**
		 * The meeting poll's status.
		 * `notstart` - Poll not started
		 * `started` - Poll started
		 * `ended` - Poll ended
		 * `sharing` - Sharing poll results
		 * `deactivated` - Poll deactivated
		 * @example 'notstart'
		 */
		status: z.enum(["notstart", "started", "ended", "sharing", "deactivated"]).optional(),
	})
	.extend({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The poll's type.
		 * * `1` - Poll.
		 * * `2` - Advanced poll. This feature must be enabled in your Zoom account.
		 * * `3` - Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * Information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls.
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a one-character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question.
					 * * `true` - The participant must answer the question.
					 * * `false` - The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
					 * * `true` &mdash; The answer is case-sensitive.
					 * * `false` &mdash; The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is required if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box.
					 * * `true` - Show as a drop-down box.
					 * * `false` - Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type.
					 * * `single` - Single choice.
					 * * `multiple` - Multiple choice.
					 * * `matching` - Matching.
					 * * `rank_order` - Rank order.
					 * * `short_answer` - Short answer.
					 * * `long_answer` - Long answer.
					 * * `fill_in_the_blank` - Fill in the blank.
					 * * `rating_scale` - Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	});

export const meetingPollGetStatus400Schema = z.unknown();

export const meetingPollGetStatus404Schema = z.unknown();

export const meetingPollGetStatus429Schema = z.unknown();

export const meetingPollGetResponseSchema = meetingPollGetStatus200Schema;

export const meetingPollGetErrorSchema = z.union([
	meetingPollGetStatus400Schema,
	meetingPollGetStatus404Schema,
	meetingPollGetStatus429Schema,
]);

export const meetingPollGetPathSchema = z.object({
	meetingId: meetingPollGetPathMeetingIdSchema,
	pollId: meetingPollGetPathPollIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingPollUpdatePathMeetingIdSchema = z.int();

/**
 * The poll ID.
 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
 */
export const meetingPollUpdatePathPollIdSchema = z.string();

export const meetingPollUpdateStatus204Schema = z.void();

export const meetingPollUpdateStatus400Schema = z.unknown();

export const meetingPollUpdateStatus404Schema = z.unknown();

export const meetingPollUpdateStatus429Schema = z.unknown();

export const meetingPollUpdateResponseSchema = meetingPollUpdateStatus204Schema;

export const meetingPollUpdateErrorSchema = z.union([
	meetingPollUpdateStatus400Schema,
	meetingPollUpdateStatus404Schema,
	meetingPollUpdateStatus429Schema,
]);

/**
 * Meeting and Webinar Polling Object
 * The meeting poll.
 */
export const meetingPollUpdateBodySchema = z
	.object({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The type of poll.
		 * * `1` - Poll.
		 * * `2` - Advanced Poll. This feature must be enabled in your Zoom account.
		 * * `3` - Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * The information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls.
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a one character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question.
					 * * `true` - The participant must answer the question.
					 * * `false` - The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
					 * * `true` - The answer is case-sensitive.
					 * * `false` - The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You must provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box.
					 * * `true` - Show as a drop-down box.
					 * * `false` - Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type.
					 * * `single` - Single choice.
					 * * `multiple` - Multiple choice.
					 * * `matching` - Matching.
					 * * `rank_order` - Rank order.
					 * * `short_answer` - Short answer.
					 * * `long_answer` - Long answer.
					 * * `fill_in_the_blank` - Fill in the blank.
					 * * `rating_scale` - Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	})
	.optional();

export const meetingPollUpdatePathSchema = z.object({
	meetingId: meetingPollUpdatePathMeetingIdSchema,
	pollId: meetingPollUpdatePathPollIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingPollDeletePathMeetingIdSchema = z.int();

/**
 * The poll ID
 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
 */
export const meetingPollDeletePathPollIdSchema = z.string();

export const meetingPollDeleteStatus204Schema = z.void();

export const meetingPollDeleteStatus400Schema = z.unknown();

export const meetingPollDeleteStatus404Schema = z.unknown();

export const meetingPollDeleteStatus429Schema = z.unknown();

export const meetingPollDeleteResponseSchema = meetingPollDeleteStatus204Schema;

export const meetingPollDeleteErrorSchema = z.union([
	meetingPollDeleteStatus400Schema,
	meetingPollDeleteStatus404Schema,
	meetingPollDeleteStatus429Schema,
]);

export const meetingPollDeletePathSchema = z.object({
	meetingId: meetingPollDeletePathMeetingIdSchema,
	pollId: meetingPollDeletePathPollIdSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API will return a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the meeting UUID before making an API request.
 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
 */
export const listPastMeetingPollsPathMeetingIdSchema = z.string();

export const listPastMeetingPollsStatus200Schema = z.object({
	/**
	 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID).
	 * @example 93398114182
	 */
	id: z.int().optional(),
	/**
	 * Information about the meeting questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * Email address of the user who submitted answers to the poll. If the user is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchill@example.com'
				 */
				email: z.string().optional(),
				/**
				 * Name of the user who submitted answers to the poll. If `anonymous` option is enabled for a poll, the participant's polling information will be kept anonymous and the value of `name` field will be `Anonymous Attendee`.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * Answer submitted by the user.
							 * @example 'Good'
							 */
							answer: z.string().optional(),
							/**
							 * Date and time at which the answer to the poll was submitted.
							 * @example '2022-03-26T05:37:59Z'
							 */
							date_time: z.iso.datetime({ offset: true }).optional(),
							/**
							 * Unique identifier of the poll.
							 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
							 */
							polling_id: z.string().optional(),
							/**
							 * Question asked during the poll.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * The start time of the meeting.
	 * @example '2022-03-26T05:37:59Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The meeting's universally unique identifier (UUID). Each meeting instance generates a meeting UUID.
	 * @example 'Vg8IdgluR5WDeWIkpJlElQ=='
	 */
	uuid: z.string().optional(),
});

export const listPastMeetingPollsStatus400Schema = z.unknown();

export const listPastMeetingPollsStatus429Schema = z.unknown();

export const listPastMeetingPollsResponseSchema = listPastMeetingPollsStatus200Schema;

export const listPastMeetingPollsErrorSchema = z.union([
	listPastMeetingPollsStatus400Schema,
	listPastMeetingPollsStatus429Schema,
]);

export const listPastMeetingPollsPathSchema = z.object({
	meetingId: listPastMeetingPollsPathMeetingIdSchema,
});

/**
 * Start date for which you would like to view the activity logs report. Using the `from` and `to` parameters, specify a monthly date range for the report as the API only provides one month worth of data in one request. The specified date range should fall within the last six months.
 * @example '2019-09-01'
 */
export const reportSignInSignOutActivitiesQueryFromSchema = z.iso.date().optional();

/**
 * End date up to which you would like to view the activity logs report.
 * @example '2019-09-20'
 */
export const reportSignInSignOutActivitiesQueryToSchema = z.iso.date().optional();

/**
 * The number of records to be returned within a single API call
 * @example 30
 */
export const reportSignInSignOutActivitiesQueryPageSizeSchema = z.int().optional();

/**
 * Next page token is used to paginate through large result sets
 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
 */
export const reportSignInSignOutActivitiesQueryNextPageTokenSchema = z.string().optional();

/**
 * Report object
 */
export const reportSignInSignOutActivitiesStatus200Schema = z.object({
	/**
	 * Array of activity logs.
	 */
	activity_logs: z
		.array(
			z.object({
				/**
				 * The client interface type using which the activity was performed.
				 * @example 'Browser'
				 */
				client_type: z.string().optional(),
				/**
				 * Email address of the user used for the activity.
				 * @example 'jchill@example.com'
				 */
				email: z.email().optional(),
				/**
				 * The IP address of the user's device.
				 * @example '192.0.2.1'
				 */
				ip_address: z.string().optional(),
				/**
				 * Time during which the activity occurred.
				 * @example '2019-09-15T19:13:41Z'
				 */
				time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The type of activity.
				 * * `Sign in` &mdash; Sign in activity by user.
				 * * `Sign out` &mdash; Sign out activity by user.
				 * @example 'Sign out'
				 */
				type: z.enum(["Sign in", "Sign out"]).optional(),
				/**
				 * Zoom client version of the user.
				 * @example '5.9.1.2581'
				 */
				version: z.string().optional(),
			}),
		)
		.optional(),
	/**
	 * Start date from which you want the activity logs report to be generated.
	 * @example '2019-09-01T00:00:00Z'
	 */
	from: z.string().optional(),
	/**
	 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
	 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned with a single API call.
	 * @example 30
	 */
	page_size: z.int().optional(),
	/**
	 * End date until which you want the activity logs report to be generated
	 * @example '2019-09-20T00:00:00Z'
	 */
	to: z.string().optional(),
});

export const reportSignInSignOutActivitiesStatus400Schema = z.unknown();

export const reportSignInSignOutActivitiesStatus429Schema = z.unknown();

export const reportSignInSignOutActivitiesResponseSchema =
	reportSignInSignOutActivitiesStatus200Schema;

export const reportSignInSignOutActivitiesErrorSchema = z.union([
	reportSignInSignOutActivitiesStatus400Schema,
	reportSignInSignOutActivitiesStatus429Schema,
]);

export const reportSignInSignOutActivitiesQuerySchema = z.object({
	from: reportSignInSignOutActivitiesQueryFromSchema,
	to: reportSignInSignOutActivitiesQueryToSchema,
	page_size: reportSignInSignOutActivitiesQueryPageSizeSchema,
	next_page_token: reportSignInSignOutActivitiesQueryNextPageTokenSchema,
});

export const getBillingReportStatus200Schema = z.object({
	billing_reports: z
		.array(
			z.object({
				/**
				 * End date of the billing period.
				 * @example '2022-03-25'
				 */
				end_date: z.iso.date().optional(),
				/**
				 * Unique Identifier of the report. Use this ID to retrieve billing invoice via the &quot;Get Billing Invoices API&quot;.
				 *
				 * You can also use this ID to export a CSV file of the billing report from this URL: `https://zoom.us/account/report/billing/export?id={id}`.
				 * @example 'indfhgfhfho'
				 */
				id: z.string().optional(),
				/**
				 * Start date of the billing period.
				 * @example '2022-03-25'
				 */
				start_date: z.iso.date().optional(),
				/**
				 * Total tax amount for this billing period.
				 * @example '456'
				 */
				tax_amount: z.string().optional(),
				/**
				 * Total billing amount for this billing period.
				 * @example '456'
				 */
				total_amount: z.string().optional(),
				/**
				 * Type of the billing report. The value should be either of the following:
				 *
				 * `0` - Detailed Billing Reports
				 * `1` - Custom Billing Reports
				 * @example 1
				 */
				type: z.union([z.literal(0), z.literal(1)]).optional(),
			}),
		)
		.optional(),
	/**
	 * Currency of the billed amount.
	 * @example 'USD'
	 */
	currency: z.string().optional(),
});

export const getBillingReportStatus400Schema = z.unknown();

export const getBillingReportStatus429Schema = z.unknown();

export const getBillingReportResponseSchema = getBillingReportStatus200Schema;

export const getBillingReportErrorSchema = z.union([
	getBillingReportStatus400Schema,
	getBillingReportStatus429Schema,
]);

/**
 * The billing report's unique identifier. Retrieve this ID from the response of **Get Billing Reports** API request.
 * @example 'indfhgfhfho'
 */
export const getBillingInvoicesReportsQueryBillingIdSchema = z.string();

export const getBillingInvoicesReportsStatus200Schema = z.object({
	/**
	 * Currency of the billed amount in the invoice.
	 * @example 'USD'
	 */
	currency: z.string().optional(),
	invoices: z
		.array(
			z.object({
				/**
				 * End date of the invoice period.
				 * @example '2022-03-25'
				 */
				end_date: z.iso.date().optional(),
				/**
				 * Name of the invoice.
				 * @example 'Audio Conferencing Options'
				 */
				invoice_charge_name: z.string().optional(),
				/**
				 * Invoice number
				 * @example '3'
				 */
				invoice_number: z.string().optional(),
				/**
				 * Number of licenses bought.
				 * @example 45
				 */
				quantity: z.int().optional(),
				/**
				 * Start date of the invoice period.
				 * @example '2022-03-25'
				 */
				start_date: z.iso.date().optional(),
				/**
				 * Tax amount in the invoice.
				 * @example '34'
				 */
				tax_amount: z.string().optional(),
				/**
				 * Total billed amount in the invoice.
				 * @example '45'
				 */
				total_amount: z.string().optional(),
			}),
		)
		.optional(),
});

export const getBillingInvoicesReportsStatus400Schema = z.unknown();

export const getBillingInvoicesReportsStatus404Schema = z.unknown();

export const getBillingInvoicesReportsStatus429Schema = z.unknown();

export const getBillingInvoicesReportsResponseSchema = getBillingInvoicesReportsStatus200Schema;

export const getBillingInvoicesReportsErrorSchema = z.union([
	getBillingInvoicesReportsStatus400Schema,
	getBillingInvoicesReportsStatus404Schema,
	getBillingInvoicesReportsStatus429Schema,
]);

export const getBillingInvoicesReportsQuerySchema = z.object({
	billing_id: getBillingInvoicesReportsQueryBillingIdSchema,
});

/**
 * Start date in 'yyyy-mm-dd' format. The date range defined by the &quot;from&quot; and &quot;to&quot; parameters should only be one month as the report includes only one month worth of data at once.
 * @example '2022-01-01'
 */
export const reportCloudRecordingQueryFromSchema = z.iso.date();

/**
 * End date.
 * @example '2022-01-28'
 */
export const reportCloudRecordingQueryToSchema = z.iso.date();

/**
 * The group ID. To get a group ID, use the [**List groups**](/api-reference/zoom-api/methods#operation/groups) API.
 *  **Note:** The API response will only contain users who are members of the queried group ID.
 * @example 'TaVA8QKik_1233'
 */
export const reportCloudRecordingQueryGroupIdSchema = z.string().optional();

export const reportCloudRecordingStatus200Schema = z
	.object({
		/**
		 * Start date for this report
		 * @example '2021-12-01'
		 */
		from: z.iso.date().optional(),
		/**
		 * End date for this report
		 * @example '2021-12-30'
		 */
		to: z.iso.date().optional(),
	})
	.extend({
		/**
		 * Array of cloud usage objects
		 */
		cloud_recording_storage: z
			.array(
				z.object({
					/**
					 * Date of the usage
					 * @example '2021-12-05'
					 */
					date: z.iso.date().optional(),
					/**
					 * Free storage
					 * @example 'Unlimited'
					 */
					free_usage: z.string().optional(),
					/**
					 * Paid storage
					 * @example '3 TB'
					 */
					plan_usage: z.string().optional(),
					/**
					 * Storage used on the date
					 * @example '3 MB'
					 */
					usage: z.string().optional(),
				}),
			)
			.optional(),
	});

export const reportCloudRecordingStatus400Schema = z.unknown();

export const reportCloudRecordingStatus429Schema = z.unknown();

export const reportCloudRecordingResponseSchema = reportCloudRecordingStatus200Schema;

export const reportCloudRecordingErrorSchema = z.union([
	reportCloudRecordingStatus400Schema,
	reportCloudRecordingStatus429Schema,
]);

export const reportCloudRecordingQuerySchema = z.object({
	from: reportCloudRecordingQueryFromSchema,
	to: reportCloudRecordingQueryToSchema,
	group_id: reportCloudRecordingQueryGroupIdSchema,
});

/**
 * Year for this report
 * @example 2022
 */
export const reportDailyQueryYearSchema = z.int().optional();

/**
 * Month for this report
 * @example 3
 */
export const reportDailyQueryMonthSchema = z.int().optional();

/**
 * The group ID. To get a group ID, use the [**List groups**](/docs/api/users/#tag/groups/GET/groups) API.
 *  **Note:** The API response will only contain users who are members of the queried group ID.
 * @example 'TaVA8QKik_1233'
 */
export const reportDailyQueryGroupIdSchema = z.string().optional();

export const reportDailyStatus200Schema = z.object({
	/**
	 * Array of date objects.
	 */
	dates: z
		.array(
			z.object({
				/**
				 * Date for this object.
				 * @example '2022-03-01'
				 */
				date: z.iso.date().optional(),
				/**
				 * Number of meeting minutes on this date.
				 * @example 34
				 */
				meeting_minutes: z.int().optional(),
				/**
				 * Number of meetings on this date.
				 * @example 2
				 */
				meetings: z.int().optional(),
				/**
				 * Number of new users on this date.
				 * @example 3
				 */
				new_users: z.int().optional(),
				/**
				 * Number of participants on this date.
				 * @example 4
				 */
				participants: z.int().optional(),
			}),
		)
		.optional(),
	/**
	 * Month for this report.
	 * @example 3
	 */
	month: z.int().optional(),
	/**
	 * Year for this report.
	 * @example 2022
	 */
	year: z.int().optional(),
});

export const reportDailyStatus400Schema = z.unknown();

export const reportDailyStatus429Schema = z.unknown();

export const reportDailyResponseSchema = reportDailyStatus200Schema;

export const reportDailyErrorSchema = z.union([
	reportDailyStatus400Schema,
	reportDailyStatus429Schema,
]);

export const reportDailyQuerySchema = z.object({
	year: reportDailyQueryYearSchema,
	month: reportDailyQueryMonthSchema,
	group_id: reportDailyQueryGroupIdSchema,
});

/**
 * The start date in `yyyy-MM-dd` format. The date range defined by the `from` and `to` parameters should only be one month, as the report includes only one month's worth of data at once. It is the date range in which the disclaimer was generated.
 * @example '2026-01-15'
 */
export const getdisclaimerreportQueryFromSchema = z.string();

/**
 * The end date in `yyyy-MM-dd` format.
 * @example '2026-01-16'
 */
export const getdisclaimerreportQueryToSchema = z.string();

/**
 * The user email or meeting number
 * @example 'jchill@example.com'
 */
export const getdisclaimerreportQuerySearchValueSchema = z.string().optional();

/**
 * The disclaimer type.
 * @example 'AICompanion'
 */
export const getdisclaimerreportQueryDisclaimerTypeSchema = z
	.enum([
		"login",
		"joinMeeting",
		"recording",
		"remoteControl",
		"meetingConnector",
		"archive",
		"summary",
		"query",
		"AICompanion",
		"caption",
		"joinSDKMeeting",
		"NDI",
		"joinWebinar",
		"internalMMRGuestJoin",
		"liveStream",
		"phoneACR",
		"viewBOActivity",
		"webinarBO",
		"unmuteAudio",
		"joinOnZoom",
		"GDPR",
		"chinaMeeting",
		"zappJoin",
		"softUpdateReminder",
		"all",
	])
	.optional();

/**
 * The user's group ID.
 * @example 'TaVA8QKik_1233'
 */
export const getdisclaimerreportQueryGroupIdSchema = z.string().optional();

/**
 * The number of records returned in a single API call.
 * @example 30
 */
export const getdisclaimerreportQueryPageSizeSchema = z.int().optional();

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const getdisclaimerreportQueryNextPageTokenSchema = z.string().optional();

export const getdisclaimerreportStatus200Schema = z.object({
	/**
	 * Array of disclaimer records.
	 */
	disclaimer_records: z
		.array(
			z.object({
				/**
				 * The disclaimer status.
				 * @example 'Agree'
				 */
				disclaimer_status: z
					.enum(["Agree", "Cancel", "Passive Agree", "Decline Attend"])
					.optional(),
				/**
				 * The disclaimer's generated time.
				 * @example '2026-01-15T10:17:35Z'
				 */
				time: z.string().optional(),
				/**
				 * The disclaimer type.
				 * @example 'AI Companion'
				 */
				disclaimer_type: z.string().optional(),
				/**
				 * The disclaimer's user email.
				 *
				 * There are several special cases where user email display will be handled specially.
				 * - The client type is *gw.pstn*. The user email will be empty.
				 * - The user is guest. That is the `is_guest` is *true*. The user email will be empty.
				 * -  The meeting is Zoom Event. That is the `is_zoom_event` is *true*. The user email will be masked.
				 * @example 'jchill@example.com'
				 */
				user_email: z.string().optional(),
				/**
				 * The disclaimer's meeting number.
				 * @example 93201235621
				 */
				meeting_number: z.int().optional(),
				/**
				 * The disclaimer's meeting ID.
				 * @example 'gm8s9L+PTEC+FG3sFbd1Cw=='
				 */
				meeting_id: z.string().optional(),
				/**
				 * User login client types. When the user is a guest, the client type is empty.
				 * @example 'iphone'
				 */
				client_type: z.string().optional(),
				/**
				 * Whether the meeting is a Zoom Event.
				 * @example false
				 */
				is_zoom_event: z.boolean().optional(),
				/**
				 * Whether the user is a guest.
				 * @example true
				 */
				is_guest: z.boolean().optional(),
				/**
				 * The user's group IDs.
				 */
				group_ids: z.array(z.string()).min(0).max(20).optional(),
				/**
				 * The disclaimer's user name.
				 * @example 'Jill Chill'
				 */
				display_name: z.string().optional(),
			}),
		)
		.min(1)
		.max(300)
		.optional(),
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned in a single API call.
	 * @example 30
	 */
	page_size: z.int().optional(),
});

export const getdisclaimerreportStatus400Schema = z.unknown();

export const getdisclaimerreportStatus401Schema = z.unknown();

export const getdisclaimerreportStatus403Schema = z.unknown();

export const getdisclaimerreportStatus429Schema = z.unknown();

export const getdisclaimerreportResponseSchema = getdisclaimerreportStatus200Schema;

export const getdisclaimerreportErrorSchema = z.union([
	getdisclaimerreportStatus400Schema,
	getdisclaimerreportStatus401Schema,
	getdisclaimerreportStatus403Schema,
	getdisclaimerreportStatus429Schema,
]);

export const getdisclaimerreportQuerySchema = z.object({
	from: getdisclaimerreportQueryFromSchema,
	to: getdisclaimerreportQueryToSchema,
	search_value: getdisclaimerreportQuerySearchValueSchema,
	disclaimer_type: getdisclaimerreportQueryDisclaimerTypeSchema,
	group_id: getdisclaimerreportQueryGroupIdSchema,
	page_size: getdisclaimerreportQueryPageSizeSchema,
	next_page_token: getdisclaimerreportQueryNextPageTokenSchema,
});

/**
 * The start date in `yyyy-mm-dd` format. The date range defined by the `from` and `to` parameters should only be one month, as the report includes only one month worth of data at once.
 * @example '2024-12-23'
 */
export const gethistorymeetingandwebinarlistQueryFromSchema = z.string();

/**
 * The end date in `yyyy-mm-dd` format.
 * @example '2024-12-24'
 */
export const gethistorymeetingandwebinarlistQueryToSchema = z.string();

/**
 * The type of date to query.
 * * `start_time` - Query by meeting's start time.
 * * `end_time` - Query by meeting's end time.
 * This value defaults to `start_time`.
 * @example 'end_time'
 */
export const gethistorymeetingandwebinarlistQueryDateTypeSchema = z
	.enum(["start_time", "end_time"])
	.optional();

/**
 * The meeting type to query.
 * - `all` - rerturn meetings and webinars
 * - `meeting` - only return meetings
 * - `webinar` - only return webinars
 * @example 'meeting'
 */
export const gethistorymeetingandwebinarlistQueryMeetingTypeSchema = z
	.enum(["meeting", "webinar", "all"])
	.optional();

/**
 * Query meetings that have this type of report.
 * - `all` - all meetings
 * - `poll` - meetings with poll data
 * - `survey` - meetings with survey data
 * - `qa` - meetings with Q&A data
 * - `resource` - meetings with resource link data
 * - `reaction` - meetings with reaction data
 * @example 'poll'
 */
export const gethistorymeetingandwebinarlistQueryReportTypeSchema = z
	.enum(["all", "poll", "survey", "qa", "resource", "reaction"])
	.optional();

/**
 * The keywords of meeting topic or meeting ID.
 * @example 'my meeting'
 */
export const gethistorymeetingandwebinarlistQuerySearchKeySchema = z.string().optional();

/**
 * The number of records to be returned within a single API call.
 * @example 30
 */
export const gethistorymeetingandwebinarlistQueryPageSizeSchema = z.int().optional();

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const gethistorymeetingandwebinarlistQueryNextPageTokenSchema = z.string().optional();

/**
 * The group ID. To get a group ID, use the [**List groups**](/docs/api/rest/reference/user/methods/#operation/groups) API.
 *  **Note:** The API response will only contain users who are members of the queried group ID.
 * @example 'TaVA8QKik_1233'
 */
export const gethistorymeetingandwebinarlistQueryGroupIdSchema = z.string().optional();

/**
 * The meeting features to query and return history meetings that use one or more of these features. To provide multiple values, separate them with commas, like `meeting_summary,meeting_questions`
 * @example 'meeting_summary'
 */
export const gethistorymeetingandwebinarlistQueryMeetingFeatureSchema = z
	.enum([
		"screen_sharing",
		"video_on",
		"remote_control",
		"closed_caption",
		"language_interpretation",
		"telephone_usage",
		"in_meeting_chat",
		"poll",
		"join_by_room",
		"waiting_room",
		"live_transcription",
		"reaction",
		"zoom_apps",
		"annotation",
		"raise_hand",
		"virtual_background",
		"whiteboard",
		"immersive_scene",
		"avatar",
		"switch_to_mobile",
		"file_sharing",
		"meeting_summary",
		"meeting_questions",
		"record_to_computer",
		"record_to_cloud",
		"live_translation",
		"registration",
		"smart_recording",
		"multi_speaker",
		"meeting_wallpaper",
		"gen_ai_virtual_background",
		"multi_share",
		"document_collaboration",
		"portrait_lighting",
		"personalized_audio_isolation",
		"color_themes",
	])
	.optional();

export const gethistorymeetingandwebinarlistStatus200Schema = z.object({
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned with a single API call.
	 * @example 30
	 */
	page_size: z.int().optional(),
	/**
	 * Array of history meetings.
	 */
	history_meetings: z
		.array(
			z.object({
				/**
				 * The meeting unique universal identifier (UUID). Double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.
				 * @example 'gm8s9L+PTEC+FG3sFbd1Cw=='
				 */
				meeting_uuid: z.string().optional(),
				/**
				 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in &quot;**long**&quot; format(represented as int64 data type in JSON), also known as the meeting number.
				 * @example 93201235621
				 */
				meeting_id: z.int().optional(),
				/**
				 * The meeting type, either Meeting or Webinar.
				 * @example 'Meeting'
				 */
				type: z.enum(["Meeting", "Webinar"]).optional(),
				/**
				 * The host's display name.
				 * @example 'Jill Chill'
				 */
				host_display_name: z.string().optional(),
				/**
				 * The host's email address.
				 * @example 'jchill@example.com'
				 */
				host_email: z.string().optional(),
				/**
				 * The meeting's start date and time.
				 * @example '2024-12-23T07:09:03Z'
				 */
				start_time: z.string().optional(),
				/**
				 * The meeting's end date and time.
				 * @example '2024-12-23T08:09:03Z'
				 */
				end_time: z.string().optional(),
				/**
				 * The meeting's topic.
				 * @example 'My Meeting'
				 */
				topic: z.string().optional(),
				/**
				 * The number of meeting participants.
				 * @example 5
				 */
				participants: z.int().optional(),
				/**
				 * The meeting's duration, in minutes.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * The total duration of all participants, in minutes.
				 * @example 83
				 */
				total_participant_minutes: z.int().optional(),
				/**
				 * The host's department.
				 * @example 'Developers'
				 */
				department: z.string().optional(),
				/**
				 * The host's groups
				 * @example 'group_01'
				 */
				group: z.array(z.string()).max(200).optional(),
				/**
				 * Whether the meeting was created directly through Zoom or via an API request:
				 * * If the meeting was created via an OAuth app, this field returns the OAuth app's name.
				 * * If the meeting was created via JWT or the Zoom Web Portal, this returns the `Zoom` value.
				 * @example 'Zoom'
				 */
				source: z.string().optional(),
				/**
				 * This value shows how many people viewed the webinar on their computer. It does not include panelists or attendees who only listened by phone. Viewers who joined the meeting multiple times or from multiple devices are counted only once.
				 * @example 4
				 */
				unique_viewers: z.int().optional(),
				/**
				 * The maximum number of online viewers at the same time during the webinar, excluding panelists.
				 * @example 3
				 */
				max_concurrent_views: z.int().optional(),
				/**
				 * The meeting's create date and time.
				 * @example '2024-12-23T06:09:03Z'
				 */
				create_time: z.string().optional(),
				/**
				 * The custom attributes that the host is assigned
				 */
				custom_fields: z
					.array(
						z.object({
							/**
							 * The custom attribute's name.
							 * @example 'attribute 1'
							 */
							key: z.string().optional(),
							/**
							 * The custom attribute's value.
							 * @example 'test'
							 */
							value: z.string().optional(),
						}),
					)
					.max(5)
					.optional(),
				/**
				 * The tracking fields and values assigned to the meeting.
				 */
				tracking_fields: z
					.array(
						z.object({
							/**
							 * The label of the tracking field.
							 * @example 'Meeting purpose.'
							 */
							field: z.string().optional(),
							/**
							 * The value of the tracking field.
							 * @example 'Support'
							 */
							value: z.string().optional(),
						}),
					)
					.max(10)
					.optional(),
				/**
				 * Features used in the meeting.
				 */
				feature_used: z
					.object({
						/**
						 * Whether the screen was shared in the meeting.
						 * @example true
						 */
						screen_sharing: z.boolean().optional(),
						/**
						 * Whether the video was on in the meeting.
						 * @example true
						 */
						video_on: z.boolean().optional(),
						/**
						 * Whether to use remote control in the meeting.
						 * @example true
						 */
						remote_control: z.boolean().optional(),
						/**
						 * Whether closed caption was enabled in the meeting.
						 * @example false
						 */
						closed_caption: z.boolean().optional(),
						/**
						 * Whether breakout room was enabled in the meeting.
						 * @example false
						 */
						breakout_room: z.boolean().optional(),
						/**
						 * Whether language translation was used in the meeting.
						 * @example false
						 */
						language_interpretation: z.boolean().optional(),
						/**
						 * Whether anyone has joined the meeting by telephone.
						 * @example true
						 */
						telephone_usage: z.boolean().optional(),
						/**
						 * Whether anyone in the meeting has sent a message in the meeting chat.
						 * @example false
						 */
						in_meeting_chat: z.boolean().optional(),
						/**
						 * Whether the meeting has poll data.
						 * @example true
						 */
						poll: z.boolean().optional(),
						/**
						 * Whether anyone has joined the meeting by Zoom Room.
						 * @example false
						 */
						join_by_room: z.boolean().optional(),
						/**
						 * Whether to open the waiting room for the meeting.
						 * @example false
						 */
						waiting_room: z.boolean().optional(),
						/**
						 * Whether live transcription was turned on.
						 * @example false
						 */
						live_transcription: z.boolean().optional(),
						/**
						 * Whether anyone sent an emoticon.
						 * @example true
						 */
						reaction: z.boolean().optional(),
						/**
						 * Whether the Zoom app was used in the meeting.
						 * @example false
						 */
						zoom_apps: z.boolean().optional(),
						/**
						 * Whether annotation was used in the meeting.
						 * @example false
						 */
						annotation: z.boolean().optional(),
						/**
						 * Whether anyone has raised hand in the meeting.
						 * @example true
						 */
						raise_hand: z.boolean().optional(),
						/**
						 * Whether anyone used a virtual background in the meeting.
						 * @example true
						 */
						virtual_background: z.boolean().optional(),
						/**
						 * Whether a whiteboard was used in the meeting.
						 * @example true
						 */
						whiteboard: z.boolean().optional(),
						/**
						 * Whether immersive scene was enabled in then meeting.
						 * @example false
						 */
						immersive_scene: z.boolean().optional(),
						/**
						 * Whether anyone used an avatar in the meeting.
						 * @example true
						 */
						avatar: z.boolean().optional(),
						/**
						 * Whether anyone switched the meeting to their mobile phone.
						 * @example false
						 */
						switch_to_mobile: z.boolean().optional(),
						/**
						 * Whether anyone sent files in the meeting chat.
						 * @example true
						 */
						file_sharing: z.boolean().optional(),
						/**
						 * Whether the meeting summary was enabled.
						 * @example false
						 */
						meeting_summary: z.boolean().optional(),
						/**
						 * Whether the meeting questions was enabled.
						 * @example false
						 */
						meeting_questions: z.boolean().optional(),
						/**
						 * Whether to record the meeting to the local computer.
						 * @example true
						 */
						record_to_computer: z.boolean().optional(),
						/**
						 * Whether to record the meeting to the cloud.
						 * @example true
						 */
						record_to_cloud: z.boolean().optional(),
						/**
						 * Whether live translation was used in the meeting.
						 * @example false
						 */
						live_translation: z.boolean().optional(),
						/**
						 * Whether registration was enabled for the meeting.
						 * @example false
						 */
						registration: z.boolean().optional(),
						/**
						 * Whether smart recording was enabled for the meeting.
						 * @example true
						 */
						smart_recording: z.boolean().optional(),
						/**
						 * Whether anyone used the multi-speaker view in the meeting.
						 * @example false
						 */
						multi_speaker: z.boolean().optional(),
						/**
						 * Whether host set wallpaper in the meeting.
						 * @example true
						 */
						meeting_wallpaper: z.boolean().optional(),
						/**
						 * Whether anyone used the GenAI virtual background in the meeting.
						 * @example true
						 */
						gen_ai_virtual_background: z.boolean().optional(),
						/**
						 * Whether multi-share was used in the meeting
						 * @example true
						 */
						multi_share: z.boolean().optional(),
						/**
						 * Whether anyone shared the document in the meeting.
						 * @example false
						 */
						document_collaboration: z.boolean().optional(),
						/**
						 * Whether anyone used portrait lighting in the meeting.
						 * @example false
						 */
						portrait_lighting: z.boolean().optional(),
						/**
						 * Whether anyone used personalized audio isolation in the meeting.
						 * @example true
						 */
						personalized_audio_isolation: z.boolean().optional(),
						/**
						 * Whether anyone used color themes in the meeting.
						 * @example false
						 */
						color_themes: z.boolean().optional(),
					})
					.optional(),
			}),
		)
		.max(300)
		.optional(),
});

export const gethistorymeetingandwebinarlistStatus400Schema = z.unknown();

export const gethistorymeetingandwebinarlistStatus401Schema = z.unknown();

export const gethistorymeetingandwebinarlistStatus403Schema = z.unknown();

export const gethistorymeetingandwebinarlistStatus429Schema = z.unknown();

export const gethistorymeetingandwebinarlistResponseSchema =
	gethistorymeetingandwebinarlistStatus200Schema;

export const gethistorymeetingandwebinarlistErrorSchema = z.union([
	gethistorymeetingandwebinarlistStatus400Schema,
	gethistorymeetingandwebinarlistStatus401Schema,
	gethistorymeetingandwebinarlistStatus403Schema,
	gethistorymeetingandwebinarlistStatus429Schema,
]);

export const gethistorymeetingandwebinarlistQuerySchema = z.object({
	from: gethistorymeetingandwebinarlistQueryFromSchema,
	to: gethistorymeetingandwebinarlistQueryToSchema,
	date_type: gethistorymeetingandwebinarlistQueryDateTypeSchema,
	meeting_type: gethistorymeetingandwebinarlistQueryMeetingTypeSchema,
	report_type: gethistorymeetingandwebinarlistQueryReportTypeSchema,
	search_key: gethistorymeetingandwebinarlistQuerySearchKeySchema,
	page_size: gethistorymeetingandwebinarlistQueryPageSizeSchema,
	next_page_token: gethistorymeetingandwebinarlistQueryNextPageTokenSchema,
	group_id: gethistorymeetingandwebinarlistQueryGroupIdSchema,
	meeting_feature: gethistorymeetingandwebinarlistQueryMeetingFeatureSchema,
});

/**
 * The start date in 'yyyy-MM-dd'format. The date range defined by the `from` and `to` parameters should only be one month, as the report includes only one month's worth of data at once.
 * @example '2024-03-01'
 */
export const reportMeetingactivitylogsQueryFromSchema = z.iso.date();

/**
 * The end date 'yyyy-MM-dd' format.
 * @example '2024-03-04'
 */
export const reportMeetingactivitylogsQueryToSchema = z.iso.date();

/**
 * The number of records to be returned within a single API call.
 * @example 30
 */
export const reportMeetingactivitylogsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
 */
export const reportMeetingactivitylogsQueryNextPageTokenSchema = z.string().optional();

/**
 * The meeting's number.
 * @example '4221901192'
 */
export const reportMeetingactivitylogsQueryMeetingNumberSchema = z.string().optional();

/**
 * An operator's name or email.
 * @example 'Eileen'
 */
export const reportMeetingactivitylogsQuerySearchKeySchema = z.string().optional();

/**
 * Activity type.
 * -1 - All activities.
 * 0 - Meeting created.
 * 1 - Meeting started.
 * 2 - User joined.
 * 3 - User left.
 * 4 - Remote control.
 * 5 - In-meeting chat.
 * 9 - Meeting ended.
 * @example 'All Activities'
 */
export const reportMeetingactivitylogsQueryActivityTypeSchema = z
	.enum([
		"All Activities",
		"Meeting Created",
		"Meeting Started",
		"User Join",
		"User Left",
		"Remote Control",
		"In-Meeting Chat",
		"Meeting Ended",
	])
	.default("All Activities");

/**
 * Report object
 */
export const reportMeetingactivitylogsStatus200Schema = z.object({
	/**
	 * Array of meeting activity logs.
	 */
	meeting_activity_logs: z
		.array(
			z.object({
				/**
				 * The meeting number.
				 * @example '982 610 0285'
				 */
				meeting_number: z.string(),
				/**
				 * The operator's activity time.
				 * @example '2024-03-21 07:09:03:216'
				 */
				activity_time: z.string(),
				/**
				 * The operator's display name.
				 * @example 'Jill Chill'
				 */
				operator: z.string(),
				/**
				 * The operator's email.
				 * @example 'jillchill@example.com'
				 */
				operator_email: z.string(),
				/**
				 * The operator's activity category.
				 * -1 - All Activities.
				 * 0 - Meeting created.
				 * 1 - Meeting started.
				 * 2 - User joined.
				 * 3 - User left.
				 * 4 - Remote control.
				 * 5 - In-meeting chat.
				 * 9 - Meeting ended.
				 * @example 'Meeting Started'
				 */
				activity_category: z.string(),
				/**
				 * The operator's activity detail.
				 * @example 'Meeting Started'
				 */
				activity_detail: z.string(),
			}),
		)
		.max(300)
		.optional(),
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'z5qFlq5cvH7C46k7PT7BQmpnW6izoOUWWt3'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned with a single API call.
	 * @example 30
	 */
	page_size: z.number().optional().default(30),
});

export const reportMeetingactivitylogsStatus400Schema = z.unknown();

export const reportMeetingactivitylogsStatus403Schema = z.unknown();

export const reportMeetingactivitylogsStatus404Schema = z.unknown();

export const reportMeetingactivitylogsStatus429Schema = z.unknown();

export const reportMeetingactivitylogsResponseSchema = reportMeetingactivitylogsStatus200Schema;

export const reportMeetingactivitylogsErrorSchema = z.union([
	reportMeetingactivitylogsStatus400Schema,
	reportMeetingactivitylogsStatus403Schema,
	reportMeetingactivitylogsStatus404Schema,
	reportMeetingactivitylogsStatus429Schema,
]);

export const reportMeetingactivitylogsQuerySchema = z.object({
	from: reportMeetingactivitylogsQueryFromSchema,
	to: reportMeetingactivitylogsQueryToSchema,
	page_size: reportMeetingactivitylogsQueryPageSizeSchema,
	next_page_token: reportMeetingactivitylogsQueryNextPageTokenSchema,
	meeting_number: reportMeetingactivitylogsQueryMeetingNumberSchema,
	search_key: reportMeetingactivitylogsQuerySearchKeySchema,
	activity_type: reportMeetingactivitylogsQueryActivityTypeSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API returns a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) the meeting UUID before making an API request.
 */
export const reportMeetingDetailsPathMeetingIdSchema = z.string();

export const reportMeetingDetailsStatus200Schema = z.object({
	/**
	 * Custom keys and values assigned to the meeting.
	 */
	custom_keys: z
		.array(
			z.object({
				/**
				 * Custom key associated with the user.
				 * @example 'Host Nation'
				 */
				key: z.string().max(64).optional(),
				/**
				 * Value of the custom key associated with the user.
				 * @example 'US'
				 */
				value: z.string().max(256).optional(),
			}),
		)
		.max(10)
		.optional(),
	/**
	 * Department of the host.
	 * @example 'HR'
	 */
	dept: z.string().optional(),
	/**
	 * Meeting duration.
	 * @example 2
	 */
	duration: z.int().optional(),
	/**
	 * Meeting end time.
	 * @example '2022-03-15T07:42:22Z'
	 */
	end_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * [Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in &quot;**long**&quot; format(represented as int64 data type in JSON), also known as the meeting number.
	 * @example 3927350525
	 */
	id: z.int().optional(),
	/**
	 * Number of meeting participants.
	 * @example 2
	 */
	participants_count: z.int().optional(),
	/**
	 * Meeting start time.
	 * @example '2022-03-15T07:40:46Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Meeting topic.
	 * @example 'My Meeting'
	 */
	topic: z.string().optional(),
	/**
	 * Number of meeting minutes. This represents the total amount of meeting minutes attended by each participant including the host, for meetings hosted by the user. For instance if there were one host(named A) and one participant(named B) in a meeting, the value of total_minutes would be calculated as below:
	 *
	 * **total_minutes** = Total Meeting Attendance Minutes of A + Total Meeting Attendance Minutes of B
	 * @example 3
	 */
	total_minutes: z.int().optional(),
	/**
	 * Tracking fields.
	 */
	tracking_fields: z
		.array(
			z.object({
				/**
				 * Tracking fields type.
				 * @example 'Host Nation'
				 */
				field: z.string().optional(),
				/**
				 * Tracking fields value.
				 * @example 'US'
				 */
				value: z.string().optional(),
			}),
		)
		.optional(),
	/**
	 * Meeting type.
	 * @example 2
	 */
	type: z.int().optional(),
	/**
	 * User email.
	 * @example 'jchill@example.com'
	 */
	user_email: z.string().optional(),
	/**
	 * User display name.
	 * @example 'Jill Chill'
	 */
	user_name: z.string().optional(),
	/**
	 * Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). [Double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.
	 * @example 'iOTQZPmhTUq5a232ETb9eg=='
	 */
	uuid: z.string().optional(),
});

export const reportMeetingDetailsStatus400Schema = z.unknown();

export const reportMeetingDetailsStatus404Schema = z.unknown();

export const reportMeetingDetailsStatus429Schema = z.unknown();

export const reportMeetingDetailsResponseSchema = reportMeetingDetailsStatus200Schema;

export const reportMeetingDetailsErrorSchema = z.union([
	reportMeetingDetailsStatus400Schema,
	reportMeetingDetailsStatus404Schema,
	reportMeetingDetailsStatus429Schema,
]);

export const reportMeetingDetailsPathSchema = z.object({
	meetingId: reportMeetingDetailsPathMeetingIdSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API will return a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the meeting UUID before making an API request.
 * @example '4444AAAiAAAAAiAiAiiAii=='
 */
export const reportMeetingParticipantsPathMeetingIdSchema = z.string();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const reportMeetingParticipantsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const reportMeetingParticipantsQueryNextPageTokenSchema = z.string().optional();

/**
 * Provide `registrant_id` as the value for this field if you would like to see the registrant ID attribute in the response of this API call. A registrant ID is a unique identifier of a [meeting registrant](/docs/api-reference/zoom-api/methods#operation/meetingRegistrants).
 * @example 'registrant_id'
 */
export const reportMeetingParticipantsQueryIncludeFieldsSchema = z
	.enum(["registrant_id"])
	.optional();

export const reportMeetingParticipantsStatus200Schema = z
	.object({
		/**
		 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
		 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * The number of records returned within a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The number of all records available across pages.
		 * @example 1
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * Array of meeting participant objects.
		 */
		participants: z
			.array(
				z.object({
					/**
					 * The participant's SDK identifier. This value can be alphanumeric, up to a maximum length of 35 characters.
					 * @example '349589LkJyeW'
					 */
					customer_key: z.string().max(35).optional(),
					/**
					 * Participant duration, in seconds, calculated by subtracting the `leave_time` from the `join_time` for the `user_id`. If the participant leaves and rejoins the same meeting, they are assigned a different `user_id` and Zoom displays their new duration in a separate object. Because of this, the duration may not reflect the total time the user was in the meeting.
					 * @example 259
					 */
					duration: z.int().optional(),
					/**
					 * Indicates if failover happened during the meeting.
					 * @example false
					 */
					failover: z.boolean().optional(),
					/**
					 * The participant's universally unique ID (UUID).
					 * * If the participant joins the meeting by logging into Zoom, this value is the `id` value in the [**Get a user**](/docs/api-reference/zoom-api/methods#operation/user) API response.
					 * * If the participant joins the meeting **without** logging into Zoom, this returns an empty string value.
					 *
					 * **Note:** Use the `participant_user_id` value instead of this value. We will remove this response in a future release.
					 * @example '30R7kT7bTIKSNUFEuH_Qlg'
					 */
					id: z.string().optional(),
					/**
					 * Participant join time.
					 * @example '2022-03-23T06:58:09Z'
					 */
					join_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * Participant leave time.
					 * @example '2022-03-23T07:02:28Z'
					 */
					leave_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * Participant display name.
					 *
					 * This returns an empty string value if the account calling the API is a BAA account.
					 * @example 'example'
					 */
					name: z.string().optional(),
					/**
					 * Unique identifier of the registrant. This field is only returned if you entered &quot;registrant_id&quot; as the value of `include_fields` query parameter.
					 * @example 'abcdefghij0-klmnopq23456'
					 */
					registrant_id: z.string().optional(),
					/**
					 * The participant's status.
					 * * `in_meeting` - In a meeting.
					 * * `in_waiting_room` - In a waiting room.
					 * @example 'in_meeting'
					 */
					status: z.enum(["in_meeting", "in_waiting_room"]).optional(),
					/**
					 * Participant email.
					 *
					 * If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](/docs/api-reference/using-zoom-apis#email-address) for details. This returns an empty string value if the account calling the API is a BAA account.
					 * @example 'jchill@example.com'
					 */
					user_email: z.string().optional(),
					/**
					 * Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.
					 * @example '27423744'
					 */
					user_id: z.string().optional(),
					/**
					 * The [breakout room](https://support.zoom.us/hc/en-us/articles/206476313-Managing-breakout-rooms) ID. Each breakout room is assigned a unique ID.
					 * @example '27423744'
					 */
					bo_mtg_id: z.string().optional(),
					/**
					 * The participant's universally unique ID (UUID).
					 * * If the participant joins the meeting by logging into Zoom, this value is the `id` value in the [**Get a user**](/docs/api-reference/zoom-api/methods#operation/user) API response.
					 * * If the participant joins the meeting **without** logging into Zoom, this returns an empty string value.
					 * @example 'DYHrdpjrS3uaOf7dPkkg8w'
					 */
					participant_user_id: z.string().optional(),
				}),
			)
			.optional(),
	});

export const reportMeetingParticipantsStatus400Schema = z.unknown();

export const reportMeetingParticipantsStatus404Schema = z.unknown();

export const reportMeetingParticipantsStatus429Schema = z.unknown();

export const reportMeetingParticipantsResponseSchema = reportMeetingParticipantsStatus200Schema;

export const reportMeetingParticipantsErrorSchema = z.union([
	reportMeetingParticipantsStatus400Schema,
	reportMeetingParticipantsStatus404Schema,
	reportMeetingParticipantsStatus429Schema,
]);

export const reportMeetingParticipantsPathSchema = z.object({
	meetingId: reportMeetingParticipantsPathMeetingIdSchema,
});

export const reportMeetingParticipantsQuerySchema = z.object({
	page_size: reportMeetingParticipantsQueryPageSizeSchema,
	next_page_token: reportMeetingParticipantsQueryNextPageTokenSchema,
	include_fields: reportMeetingParticipantsQueryIncludeFieldsSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API will return a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) the meeting UUID before making an API request.
 */
export const reportMeetingPollsPathMeetingIdSchema = z.union([z.int(), z.string()]);

export const reportMeetingPollsStatus200Schema = z.object({
	/**
	 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID).
	 * @example 123456
	 */
	id: z.int().optional(),
	/**
	 * The meeting's universally unique identifier (UUID). Each meeting instance generates a meeting UUID.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	uuid: z.string().optional(),
	/**
	 * The meeting's start time.
	 * @example '2022-02-01T12:34:12.66Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Information about the meeting questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * The participant's email address.
				 * @example 'jchill@example.com'
				 */
				email: z.email().optional(),
				/**
				 * The participant's display name. If the **Allow participants to answer questions anonymously** setting is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant's polling information is kept anonymous and the `name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * The participant's first name. If the **Allow participants to answer questions anonymously** setting is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant's polling information is kept anonymous and the `first_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill'
				 */
				first_name: z.string().optional(),
				/**
				 * The participant's last name. If the **Allow participants to answer questions anonymously** setting is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant's polling information is kept anonymous and the `last_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Chill'
				 */
				last_name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * The user's given answer.
							 * @example 'I am wonderful.'
							 */
							answer: z.string().optional(),
							/**
							 * The date and time at which the user answered the poll question.
							 * @example '2022-02-01T12:37:12.660Z'
							 */
							date_time: z.string().optional(),
							/**
							 * The poll's ID.
							 * @example '798fGJEWrA'
							 */
							polling_id: z.string().optional(),
							/**
							 * The poll question.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
});

export const reportMeetingPollsStatus400Schema = z.unknown();

export const reportMeetingPollsStatus404Schema = z.unknown();

export const reportMeetingPollsStatus429Schema = z.unknown();

export const reportMeetingPollsResponseSchema = reportMeetingPollsStatus200Schema;

export const reportMeetingPollsErrorSchema = z.union([
	reportMeetingPollsStatus400Schema,
	reportMeetingPollsStatus404Schema,
	reportMeetingPollsStatus429Schema,
]);

export const reportMeetingPollsPathSchema = z.object({
	meetingId: reportMeetingPollsPathMeetingIdSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API will return a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the meeting UUID before making an API request.
 */
export const reportMeetingQAPathMeetingIdSchema = z.string();

export const reportMeetingQAStatus200Schema = z.object({
	/**
	 * The meeting ID in `long` format, represented as int64 data type in JSON. Also known as the meeting number.
	 * @example 245603123123
	 */
	id: z.int().optional(),
	/**
	 * Array of meeting question objects.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * The user ID of the user who asked the question. This value returns blank for external users.
				 * @example 'hyROrs0TRCSvwmadI7L13w'
				 */
				user_id: z.string().optional(),
				/**
				 * Participant's email. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchilll@example.com'
				 */
				email: z.string().optional(),
				/**
				 * Participant's display name.
				 *
				 *
				 * If the anonymous [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&amp;A without providing their name, the value of the `name` field is &quot;Anonymous Attendee&quot;.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * Array of questions from user.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * The given answer. If this is a live answer, the value is 'live answered'.
							 * **Note:** All answers will be returned together and separated by semicolons. For more detailed answer information, please see the "answer_details" field.
							 * @deprecated
							 * @example 'fine'
							 */
							answer: z.string().optional(),
							/**
							 * Asked question.
							 * @example 'how are you'
							 */
							question: z.string().optional(),
							/**
							 * Question UUID.
							 * @example 'zxU4wOwnlxs'
							 */
							question_id: z.string().optional(),
							/**
							 * Question create time.
							 * @example '2022-03-15T07:48:00Z'
							 */
							create_time: z.string().optional(),
							/**
							 * Question status.
							 * If not supported, the value will be `default`.
							 * @example 'open'
							 */
							question_status: z
								.enum(["default", "open", "dismissed", "answered", "deleted"])
								.optional(),
							/**
							 * Array of answers from the user.
							 */
							answer_details: z
								.array(
									z.object({
										/**
										 * The user ID of the user who answered the question. This value returns blank for external users.
										 * @example 'Cn_5wJ9mRNGyYOmpjVufBQ'
										 */
										user_id: z.string().optional(),
										/**
										 * User display name, including the host or participant.
										 * @example 'Paul'
										 */
										name: z.string().optional(),
										/**
										 * Participant's email. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
										 * @example 'paul@example.com'
										 */
										email: z.string().optional(),
										/**
										 * The answer from host or the comment from participant.
										 * @example 'fine'
										 */
										content: z.string().max(1024).optional(),
										/**
										 * Content submit time.
										 * @example '2022-03-15T07:50:00Z'
										 */
										create_time: z.string().optional(),
										/**
										 * Type of answer.
										 * @example 'default'
										 */
										type: z
											.enum([
												"default",
												"host_answered_publicly",
												"host_answered_privately",
												"participant_commented",
												"host_answered",
											])
											.optional()
											.default("default"),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * Meeting start time.
	 * @example '2022-03-15T07:40:46Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The meeting UUID. Each meeting instance will generate its own UUID - for example, after a meeting ends, a new UUID will be generated for the next instance of the meeting. Double-encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//'.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	uuid: z.string().optional(),
});

export const reportMeetingQAStatus400Schema = z.unknown();

export const reportMeetingQAStatus404Schema = z.unknown();

export const reportMeetingQAStatus429Schema = z.unknown();

export const reportMeetingQAResponseSchema = reportMeetingQAStatus200Schema;

export const reportMeetingQAErrorSchema = z.union([
	reportMeetingQAStatus400Schema,
	reportMeetingQAStatus404Schema,
	reportMeetingQAStatus429Schema,
]);

export const reportMeetingQAPathSchema = z.object({
	meetingId: reportMeetingQAPathMeetingIdSchema,
});

/**
 * The meeting's ID or universally unique ID (UUID).
 * * If you provide a meeting ID, the API will return a response for the latest meeting instance.
 * * If you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the meeting UUID before making an API request.
 */
export const reportMeetingSurveyPathMeetingIdSchema = z.string();

export const reportMeetingSurveyStatus200Schema = z.object({
	/**
	 * The meeting ID.
	 * @example 123456
	 */
	meeting_id: z.int().optional(),
	/**
	 * The meeting's universally unique identifier (UUID). Each meeting instance generates a meeting UUID.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	meeting_uuid: z.string().optional(),
	/**
	 * The meeting's start time.
	 * @example '2022-02-01T12:34:12.66Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The survey's ID
	 * @example '8SFHRTGHAAAiAAAAAiAiAiiAii=='
	 */
	survey_id: z.string().optional(),
	/**
	 * The name of survey
	 * @example 'Survey of this meeting'
	 */
	survey_name: z.string().optional(),
	/**
	 * Information about the survey questions and answers.
	 */
	survey_answers: z
		.array(
			z.object({
				/**
				 * The participant's email address.
				 * @example 'jchill@example.com'
				 */
				email: z.email().optional(),
				/**
				 * The participant's display name. **Allow participants to answer questions anonymously** setting is enabled for a [survey](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057559), the participant's survey information is kept anonymous and the `name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * The participant's first name. If the **Allow participants to answer questions anonymously** setting is enabled for a [survey](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057559), the participant's survey information is kept anonymous and the `first_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill'
				 */
				first_name: z.string().optional(),
				/**
				 * The participant's last name. If the **Allow participants to answer questions anonymously** setting is enabled for a [survey](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057559), the participant's survey information is kept anonymous and the `last_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Chill'
				 */
				last_name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				answer_details: z
					.array(
						z.object({
							/**
							 * The survey question.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
							/**
							 * The question's ID
							 * @example '798fGJEWrA'
							 */
							question_id: z.string().optional(),
							/**
							 * The user's given answer.
							 * @example 'I am wonderful.'
							 */
							answer: z.string().optional(),
							/**
							 * The date and time at which the user answered the survey question.
							 * @example '2022-02-01T12:37:12.660Z'
							 */
							date_time: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
});

export const reportMeetingSurveyStatus400Schema = z.unknown();

export const reportMeetingSurveyStatus404Schema = z.unknown();

export const reportMeetingSurveyStatus429Schema = z.unknown();

export const reportMeetingSurveyResponseSchema = reportMeetingSurveyStatus200Schema;

export const reportMeetingSurveyErrorSchema = z.union([
	reportMeetingSurveyStatus400Schema,
	reportMeetingSurveyStatus404Schema,
	reportMeetingSurveyStatus429Schema,
]);

export const reportMeetingSurveyPathSchema = z.object({
	meetingId: reportMeetingSurveyPathMeetingIdSchema,
});

/**
 * The number of records returned in a single API call.
 * @example 30
 */
export const getmeshparticipantreportQueryPageSizeSchema = z.int().optional();

/**
 * Use this token to retrieve the next page of results. The API returns it when more results are available. It expires after 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const getmeshparticipantreportQueryNextPageTokenSchema = z.string().optional();

/**
 * The universally unique identifier (UUID) of the meeting or webinar.
 * @example 'gm8s9L+PTEC+FG3sFbd1Cw=='
 */
export const getmeshparticipantreportQuerySessionIdSchema = z.string();

export const getmeshparticipantreportStatus200Schema = z.object({
	/**
	 * The list of Zoom Mesh parent participation records. Each record includes the child participation records associated with that parent.
	 */
	parent_list: z
		.array(
			z.object({
				/**
				 * The participant’s display name. If the account making the API request is a BAA account, this field is an empty string.
				 * @example 'Meeting Mesh Test 3'
				 */
				name: z.string().optional(),
				/**
				 * The name of the device used by the participant.
				 * @example 'DESKTOP-WIN11PR'
				 */
				device_name: z.string().optional(),
				/**
				 * The participant’s device type.
				 * @example 'DESKTOP'
				 */
				device_type: z.enum(["DESKTOP", "VDI_PLUGIN", "ZOOM_ROOM", "WEB_CLIENT"]).optional(),
				/**
				 * The version of the Zoom client, VDI plugin, or Zoom Rooms software used by the participant.
				 * @example '7.3.0 (49620)'
				 */
				device_version: z.string().optional(),
				/**
				 * The number of distinct child devices served by this parent during the reported Zoom Mesh participation period.
				 * @example 1
				 */
				mesh_children: z.number().optional(),
				/**
				 * The name of the Zoom Mesh location associated with the participant’s device.
				 * @example 'NY'
				 */
				mesh_location: z.string().optional(),
				/**
				 * The participant’s network connection type.
				 * @example 'WIRED'
				 */
				network_type: z.enum(["WIRED", "WIRELESS", "METERED", "UNKNOWN"]).optional(),
				/**
				 * The local IP address of the participant’s device.
				 * @example '10.100.108.152'
				 */
				local_ip_address: z.string().optional(),
				/**
				 * The amount of data transferred through Zoom Mesh during the reported participation period, in bytes. For a parent, this represents data sent to its children. For a child, this represents data received from its parent.
				 * @example 0
				 */
				data_transferred_bytes: z.number().optional(),
				/**
				 * The duration of the participant’s Zoom Mesh participation, in milliseconds, excluding periods when the participant was connected directly to Zoom’s servers.
				 * @example 226795
				 */
				mesh_duration_ms: z.number().optional(),
				/**
				 * The list of Zoom Mesh child participation records associated with this parent.
				 */
				child_list: z
					.array(
						z.object({
							/**
							 * The participant’s display name. If the account making the API request is a BAA account, this field is an empty string.
							 * @example 'Meeting Mesh Test 5'
							 */
							name: z.string().optional(),
							/**
							 * The name of the device used by the participant.
							 * @example 'DESKTOP-WIN11PR'
							 */
							device_name: z.string().optional(),
							/**
							 * The participant’s device type.
							 * @example 'DESKTOP'
							 */
							device_type: z.enum(["DESKTOP", "VDI_PLUGIN", "ZOOM_ROOM", "WEB_CLIENT"]).optional(),
							/**
							 * The version of the Zoom client, VDI plugin, or Zoom Rooms software used by the participant.
							 * @example '7.3.0 (49620)'
							 */
							device_version: z.string().optional(),
							/**
							 * The name of the Zoom Mesh location associated with the participant’s device.
							 * @example 'NY'
							 */
							mesh_location: z.string().optional(),
							/**
							 * The participant’s network connection type.
							 * @example 'WIRED'
							 */
							network_type: z.enum(["WIRED", "WIRELESS", "METERED", "UNKNOWN"]).optional(),
							/**
							 * The local IP address of the participant’s device.
							 * @example '10.100.108.153'
							 */
							local_ip_address: z.string().optional(),
							/**
							 * The amount of data transferred through Zoom Mesh during the reported participation period, in bytes. For a parent, this represents data sent to its children. For a child, this represents data received from its parent.
							 * @example 0
							 */
							data_transferred_bytes: z.number().optional(),
							/**
							 * The duration of the participant’s Zoom Mesh participation, in milliseconds, excluding periods when the participant was connected directly to Zoom’s servers.
							 * @example 211667
							 */
							mesh_duration_ms: z.number().optional(),
						}),
					)
					.max(51)
					.optional(),
			}),
		)
		.max(300)
		.optional(),
	/**
	 * The token used to retrieve the next page of results. The API returns this token when more results are available. The token expires after 15 minutes.
	 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned in a single API call.
	 * @example 30
	 */
	page_size: z.int().optional(),
	/**
	 * The number of pages returned in the response.
	 * @example 2
	 */
	page_count: z.int().optional(),
	/**
	 * The total number of records available across all pages.
	 * @example 76
	 */
	total_records: z.int().optional(),
});

export const getmeshparticipantreportStatus400Schema = z.unknown();

export const getmeshparticipantreportStatus404Schema = z.unknown();

export const getmeshparticipantreportStatus429Schema = z.unknown();

export const getmeshparticipantreportResponseSchema = getmeshparticipantreportStatus200Schema;

export const getmeshparticipantreportErrorSchema = z.union([
	getmeshparticipantreportStatus400Schema,
	getmeshparticipantreportStatus404Schema,
	getmeshparticipantreportStatus429Schema,
]);

export const getmeshparticipantreportQuerySchema = z.object({
	page_size: getmeshparticipantreportQueryPageSizeSchema,
	next_page_token: getmeshparticipantreportQueryNextPageTokenSchema,
	session_id: getmeshparticipantreportQuerySessionIdSchema,
});

/**
 * Start date in 'yyyy-mm-dd' or 'yyyy-MM-dd HH:mm' format. The date range defined by the `from` and `to` parameters should only be one month as the report includes only one month worth of data at once.
 * @example '2022-01-01'
 */
export const reportOperationLogsQueryFromSchema = z.iso.date();

/**
 * End date in 'yyyy-mm-dd' or 'yyyy-MM-dd HH:mm' format.
 * @example '2022-01-28'
 */
export const reportOperationLogsQueryToSchema = z.iso.date();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const reportOperationLogsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const reportOperationLogsQueryNextPageTokenSchema = z.string().optional();

/**
 * **Optional**
 * Filter your response by a category type to see reports for a specific category.
 * The value for this field can be one of the following:
 *   `all`
 *  `user`
 *  `user_settings`
 *  `account`
 *  `billing`
 *  `im`
 *  `recording`
 *  `phone_contacts`
 *  `webinar`
 *  `sub_account`
 *  `role`
 *  `zoom_rooms`
 * @example 'user'
 */
export const reportOperationLogsQueryCategoryTypeSchema = z
	.enum([
		"all",
		"user",
		"user_settings",
		"account",
		"billing",
		"im",
		"recording",
		"phone_contacts",
		"webinar",
		"sub_account",
		"role",
		"zoom_rooms",
	])
	.optional();

export const reportOperationLogsStatus200Schema = z
	.object({
		/**
		 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.
		 * @example 'uBTK3NzNksdkuCUAQaFVFd86kyOr59zg4U2'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The amount of records returns within a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
	})
	.extend({
		/**
		 * Array of operation log objects
		 */
		operation_logs: z
			.array(
				z.object({
					/**
					 * Action
					 * @example 'delete'
					 */
					action: z.string().optional(),
					/**
					 * Category type
					 * @example 'user'
					 */
					category_type: z.string().optional(),
					/**
					 * Operation detail
					 * @example 'delete user - user2@example.com'
					 */
					operation_detail: z.string().optional(),
					/**
					 * The user who performed the operation.
					 * @example 'admin@example.com'
					 */
					operator: z.string().optional(),
					/**
					 * The time at which the operation was performed.
					 * @example '2022-01-25T17:52:16Z'
					 */
					time: z.iso.datetime({ offset: true }).optional(),
				}),
			)
			.optional(),
	});

export const reportOperationLogsStatus400Schema = z.unknown();

export const reportOperationLogsStatus429Schema = z.unknown();

export const reportOperationLogsResponseSchema = reportOperationLogsStatus200Schema;

export const reportOperationLogsErrorSchema = z.union([
	reportOperationLogsStatus400Schema,
	reportOperationLogsStatus429Schema,
]);

export const reportOperationLogsQuerySchema = z.object({
	from: reportOperationLogsQueryFromSchema,
	to: reportOperationLogsQueryToSchema,
	page_size: reportOperationLogsQueryPageSizeSchema,
	next_page_token: reportOperationLogsQueryNextPageTokenSchema,
	category_type: reportOperationLogsQueryCategoryTypeSchema,
});

/**
 * The start date in `yyyy-MM-dd` format. The date range defined by the `from` and `to` parameters should only be one month, as the report includes only one month's worth of data at once. It is the date range for remote support to start.
 * @example '2025-09-15'
 */
export const getremotesupportreportQueryFromSchema = z.string();

/**
 * The end date in `yyyy-MM-dd` format.
 * @example '2025-09-16'
 */
export const getremotesupportreportQueryToSchema = z.string();

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const getremotesupportreportQueryNextPageTokenSchema = z.string().optional();

/**
 * The number of records to be returned within a single API call.
 * @example '30'
 */
export const getremotesupportreportQueryPageSizeSchema = z.string().optional();

export const getremotesupportreportStatus200Schema = z.object({
	/**
	 * Array of remote support logs.
	 */
	remote_support_logs: z
		.array(
			z.object({
				/**
				 * The meeting's start time.
				 * @example '2025-09-15T13:20:12Z'
				 */
				meeting_start_time: z.string().optional(),
				/**
				 * The meeting's unique universal identifier (UUID). Double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.
				 * @example 'gm8s9L+PTEC+FG3sFbd1Cw=='
				 */
				meeting_uuid: z.string().optional(),
				/**
				 * The meeting number.
				 * @example 93201235621
				 */
				meeting_number: z.int().optional(),
				/**
				 * The meeting's topic.
				 * @example 'My Meeting'
				 */
				topic: z.string().optional(),
				/**
				 * The meeting's host id.
				 * @example 'FyOCGDLEShWSihPcupWHtA'
				 */
				meeting_host_id: z.string().optional(),
				/**
				 * The supporter's user name.
				 * @example 'Jill Chill'
				 */
				supporter_name: z.string().optional(),
				/**
				 * The supporter's user email.
				 * @example 'jchill@example.com'
				 */
				supporter_email: z.string().optional(),
				/**
				 * The supportee's user name.
				 * @example 'Tom'
				 */
				supportee_name: z.string().optional(),
				/**
				 * The supportee's user email.
				 * @example 'tom@example.com'
				 */
				supportee_email: z.string().optional(),
				/**
				 * The time to request remote support.
				 * @example '2025-09-15T13:21:29Z'
				 */
				request_time: z.string().optional(),
				/**
				 * The waiting time for remote support from request to start, formatted in `hh:mm:ss`.
				 * @example '01:28'
				 */
				wait_time: z.string().optional(),
				/**
				 * Remote support start time.
				 * @example '2025-09-15T13:22:57Z'
				 */
				start_time: z.string().optional(),
				/**
				 * Remote support end time
				 * @example '2025-09-15T13:42:34Z'
				 */
				end_time: z.string().optional(),
				/**
				 * The duration of remote support, formatted in `hh:mm:ss`.
				 * @example '19:37'
				 */
				duration: z.string().optional(),
			}),
		)
		.optional(),
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned with a single API call.
	 * @example 30
	 */
	page_size: z.int().optional(),
});

export const getremotesupportreportStatus400Schema = z.unknown();

export const getremotesupportreportStatus401Schema = z.unknown();

export const getremotesupportreportStatus429Schema = z.unknown();

export const getremotesupportreportResponseSchema = getremotesupportreportStatus200Schema;

export const getremotesupportreportErrorSchema = z.union([
	getremotesupportreportStatus400Schema,
	getremotesupportreportStatus401Schema,
	getremotesupportreportStatus429Schema,
]);

export const getremotesupportreportQuerySchema = z.object({
	from: getremotesupportreportQueryFromSchema,
	to: getremotesupportreportQueryToSchema,
	next_page_token: getremotesupportreportQueryNextPageTokenSchema,
	page_size: getremotesupportreportQueryPageSizeSchema,
});

/**
 * Audio types:
 *  `1` - Toll-free Call-in &amp; Call-out.
 *  `2` - Toll
 * `3` - SIP Connected Audio
 * @example '3'
 */
export const reportTelephoneQueryTypeSchema = z.enum(["1", "2", "3"]).optional().default("1");

/**
 * The type of date to query.
 * * `start_time` &mdash; Query by call start time.
 * * `end_time` &mdash; Query by call end time.
 * * `meeting_start_time` &mdash; Query by meeting start time.
 * * `meeting_end_time` &mdash; Query by meeting end time.
 * This value defaults to `start_time`.
 * @example 'start_time'
 */
export const reportTelephoneQueryQueryDateTypeSchema = z
	.enum(["start_time", "end_time", "meeting_start_time", "meeting_end_time"])
	.optional()
	.default("start_time");

/**
 * Start date in 'yyyy-mm-dd' format. The date range defined by the &quot;from&quot; and &quot;to&quot; parameters should only be one month as the report includes only one month worth of data at once.
 * @example '2022-01-01'
 */
export const reportTelephoneQueryFromSchema = z.iso.date();

/**
 * End date.
 * @example '2022-01-28'
 */
export const reportTelephoneQueryToSchema = z.iso.date();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const reportTelephoneQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * The page number of the current page in the returned records. This field is **not** available if the `query_date_type` parameter is the `meeting_start_time` or `meeting_end_time` value.
 * This field is deprecated. Use the `next_page_token` query parameter for pagination.
 * @example 1
 */
export const reportTelephoneQueryPageNumberSchema = z.int().optional().default(1);

/**
 * Use the next page token to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
 */
export const reportTelephoneQueryNextPageTokenSchema = z.string().optional();

export const reportTelephoneStatus200Schema = z
	.object({
		/**
		 * Start date for this report.
		 * @example '2019-06-20'
		 */
		from: z.iso.date().optional(),
		/**
		 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
		 * @example 'w7587w4eiyfsudgk'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made. This field does **not** return if the `query_date_type` parameter is the `meeting_start_time` or `meeting_end_time` value.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().optional(),
		/**
		 * End date for this report.
		 * @example '2019-07-20'
		 */
		to: z.iso.date().optional(),
		/**
		 * The total number of all the records available across pages. This field does **not** return if the `query_date_type` parameter is the `meeting_start_time` or `meeting_end_time` value.
		 * @example 1
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * Array of telephony objects.
		 */
		telephony_usage: z
			.array(
				z.object({
					/**
					 * Caller's call-in number.
					 * @example 'ZoomGW'
					 */
					call_in_number: z.string().optional(),
					/**
					 * Country name.
					 * @example 'US'
					 */
					country_name: z.string().optional(),
					/**
					 * User department.
					 * @example 'HR'
					 */
					dept: z.string().optional(),
					/**
					 * Call leg duration
					 * @example 2
					 */
					duration: z.int().optional(),
					/**
					 * Call leg end time
					 * @example '2022-03-15T07:42:22Z'
					 */
					end_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * User email.
					 * @example 'jchill@example.com'
					 */
					host_email: z.string().optional(),
					/**
					 * The user ID of the meeting host.
					 * @example '_Rn_hal7ToG5p0AWwIIsjQ'
					 */
					host_id: z.string().optional(),
					/**
					 * User display name.
					 * @example 'Jill Chill'
					 */
					host_name: z.string().optional(),
					/**
					 * [Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in &quot;**long**&quot; format(represented as int64 data type in JSON), also known as the meeting number.
					 * @example 94908911701
					 */
					meeting_id: z.int().optional(),
					/**
					 * Meeting type.
					 * @example 'Meeting'
					 */
					meeting_type: z.string().optional(),
					/**
					 * Toll-free telephone number.
					 * @example '+1 8243'
					 */
					phone_number: z.string().optional(),
					/**
					 * Calling rate for the telephone call.
					 * @example 0.03
					 */
					rate: z.number().optional(),
					/**
					 * The number that is signaled to Zoom.
					 * @example '+1 8243'
					 */
					signaled_number: z.string().optional(),
					/**
					 * Call leg start time
					 * @example '2022-03-15T07:40:46Z'
					 */
					start_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * Total cost (USD) for Call Out. Calculated as plan rate by duration.
					 * @example 0.03
					 */
					total: z.number().optional(),
					/**
					 * Call type.
					 * @example 'call-out'
					 */
					type: z
						.enum([
							"toll-free",
							"call-out",
							"call-in",
							"US toll-number",
							"global toll-number",
							"premium",
							"premium call-in",
							"Toll",
						])
						.optional(),
					/**
					 * Meeting UUID.
					 * @example '4444AAAiAAAAAiAiAiiAii=='
					 */
					uuid: z.string().optional(),
				}),
			)
			.max(300)
			.optional(),
	});

export const reportTelephoneStatus400Schema = z.unknown();

export const reportTelephoneStatus401Schema = z.unknown();

export const reportTelephoneStatus403Schema = z.unknown();

export const reportTelephoneStatus429Schema = z.unknown();

export const reportTelephoneResponseSchema = reportTelephoneStatus200Schema;

export const reportTelephoneErrorSchema = z.union([
	reportTelephoneStatus400Schema,
	reportTelephoneStatus401Schema,
	reportTelephoneStatus403Schema,
	reportTelephoneStatus429Schema,
]);

export const reportTelephoneQuerySchema = z.object({
	type: reportTelephoneQueryTypeSchema,
	query_date_type: reportTelephoneQueryQueryDateTypeSchema,
	from: reportTelephoneQueryFromSchema,
	to: reportTelephoneQueryToSchema,
	page_size: reportTelephoneQueryPageSizeSchema,
	page_number: reportTelephoneQueryPageNumberSchema,
	next_page_token: reportTelephoneQueryNextPageTokenSchema,
});

/**
 * Start date in 'yyyy-mm-dd' format. The date range defined by the &quot;from&quot; and &quot;to&quot; parameters should only be one month as the report includes only one month worth of data at once.
 * @example '2022-01-01'
 */
export const reportUpcomingEventsQueryFromSchema = z.iso.date();

/**
 * End date.
 * @example '2022-01-28'
 */
export const reportUpcomingEventsQueryToSchema = z.iso.date();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const reportUpcomingEventsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const reportUpcomingEventsQueryNextPageTokenSchema = z.string().optional();

/**
 * The type of event to query.
 * * `meeting` &mdash; A meeting event.
 * * `webinar` &mdash; A webinar event.
 * * `all` &mdash; Both meeting and webinar events.
 * This value defaults to `all`.
 * @example 'meeting'
 */
export const reportUpcomingEventsQueryTypeSchema = z
	.enum(["meeting", "webinar", "all"])
	.optional()
	.default("all");

/**
 * The group ID. To get a group ID, use the [**List groups**](/api-reference/zoom-api/methods#operation/groups) API.
 *  **Note:** The API response will only contain meetings where the host is a member of the queried group ID.
 * @example 'TaVA8QKik_1233'
 */
export const reportUpcomingEventsQueryGroupIdSchema = z.string().optional();

export const reportUpcomingEventsStatus200Schema = z.object({
	/**
	 * The report's start date. This value must be within the past six months.
	 * @example '2022-03-01'
	 */
	from: z.iso.date().optional(),
	/**
	 * The next page token is used to paginate through large result sets. A next page token returns when the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
	 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned in a single API call.
	 * @example 30
	 */
	page_size: z.int().max(300).optional().default(30),
	/**
	 * The report's end date. This value must be within the past six months and cannot exceed a month from the `from` value.
	 * @example '2022-03-25'
	 */
	to: z.iso.date().optional(),
	/**
	 * Information about the upcoming event.
	 */
	upcoming_events: z
		.array(
			z.object({
				/**
				 * The event host's department.
				 * @example 'HR'
				 */
				dept: z.string().optional(),
				/**
				 * The event host's ID.
				 * @example 'Or4-ZeV_SHCOfWRC71O1Fg'
				 */
				host_id: z.string().optional(),
				/**
				 * The event host's name.
				 * @example 'chi chi'
				 */
				host_name: z.string().optional(),
				/**
				 * The event's unique ID.
				 * @example 'vawMH9zAQLytjCnQiQXSUg=='
				 */
				id: z.string().optional(),
				/**
				 * The event's start time.
				 * @example '2022-03-15T07:40:46Z'
				 */
				start_time: z.string().optional(),
				/**
				 * The event's topic.
				 * @example 'My Meeting'
				 */
				topic: z.string().optional(),
			}),
		)
		.optional(),
});

export const reportUpcomingEventsStatus400Schema = z.unknown();

export const reportUpcomingEventsStatus429Schema = z.unknown();

export const reportUpcomingEventsResponseSchema = reportUpcomingEventsStatus200Schema;

export const reportUpcomingEventsErrorSchema = z.union([
	reportUpcomingEventsStatus400Schema,
	reportUpcomingEventsStatus429Schema,
]);

export const reportUpcomingEventsQuerySchema = z.object({
	from: reportUpcomingEventsQueryFromSchema,
	to: reportUpcomingEventsQueryToSchema,
	page_size: reportUpcomingEventsQueryPageSizeSchema,
	next_page_token: reportUpcomingEventsQueryNextPageTokenSchema,
	type: reportUpcomingEventsQueryTypeSchema,
	group_id: reportUpcomingEventsQueryGroupIdSchema,
});

/**
 * Active or inactive hosts.
 *  `active` - Active hosts.
 *  `inactive` - Inactive hosts.
 * @example 'active'
 */
export const reportUsersQueryTypeSchema = z.enum(["active", "inactive"]).optional();

/**
 * Start date in 'yyyy-mm-dd' format. The date range defined by the `from` and `to` parameters should only be one month as the report includes only one month worth of data at once.
 * @example '2022-01-01'
 */
export const reportUsersQueryFromSchema = z.iso.date();

/**
 * End date.
 * @example '2022-01-28'
 */
export const reportUsersQueryToSchema = z.iso.date();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const reportUsersQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * The page number of the current page in the returned records.
 * @example 1
 */
export const reportUsersQueryPageNumberSchema = z.int().optional().default(1);

/**
 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
 */
export const reportUsersQueryNextPageTokenSchema = z.string().optional();

/**
 * The group ID. To get a group ID, use the [**List groups**](/docs/api/rest/reference/user/methods/#operation/groups) API.
 *  **Note:** The API response will only contain users who are members of the queried group ID.
 * @example 'TaVA8QKik_1233'
 */
export const reportUsersQueryGroupIdSchema = z.string().optional();

export const reportUsersStatus200Schema = z
	.object({
		/**
		 * Start date for this report.
		 * @example '2022-03-01'
		 */
		from: z.iso.date().optional(),
		/**
		 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
		 * @example 'b43YBRLJFg3V4vsSpxvGdKIGtNbxn9h9If2'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 30
		 */
		page_count: z.int().optional(),
		/**
		 * The page number of the current results.
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * End date for this report.
		 * @example '2022-03-25'
		 */
		to: z.iso.date().optional(),
		/**
		 * The total number of all the records available across pages.
		 * @example 850
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * Number of meeting minutes for this range.
		 * @example 345
		 */
		total_meeting_minutes: z.int().optional(),
		/**
		 * Number of meetings for this range.
		 * @example 34
		 */
		total_meetings: z.int().optional(),
		/**
		 * Number of participants for this range.
		 * @example 56
		 */
		total_participants: z.int().optional(),
		/**
		 * Array of user objects.
		 */
		users: z
			.array(
				z.object({
					/**
					 * Custom attributes that have been assigned to the user.
					 */
					custom_attributes: z
						.array(
							z.object({
								/**
								 * Identifier for the custom attribute.
								 * @example '4444AAAiAAAAAiAiAiiAii=='
								 */
								key: z.string().optional(),
								/**
								 * Name of the custom attribute.
								 * @example 'age'
								 */
								name: z.string().optional(),
								/**
								 * Value of the custom attribute.
								 * @example '18'
								 */
								value: z.string().optional(),
							}),
						)
						.optional(),
					/**
					 * User department.
					 * @example 'HR'
					 */
					dept: z.string().optional(),
					/**
					 * User email.
					 * @example 'jchill@example.com'
					 */
					email: z.string().optional(),
					/**
					 * User ID.
					 * @example '2pyjK5VNQHadb2BY6Z4GbA'
					 */
					id: z.string().optional(),
					/**
					 * Number of meeting minutes for user.
					 * @example 342
					 */
					meeting_minutes: z.int().optional(),
					/**
					 * Number of meetings for user.
					 * @example 45
					 */
					meetings: z.int().optional(),
					/**
					 * Number of participants in meetings for user.
					 * @example 56
					 */
					participants: z.int().optional(),
					/**
					 * User type.
					 * @example 1
					 */
					type: z.int().optional(),
					/**
					 * User display name.
					 * @example 'Jill Chill'
					 */
					user_name: z.string().optional(),
				}),
			)
			.optional(),
	});

export const reportUsersStatus400Schema = z.unknown();

export const reportUsersStatus429Schema = z.unknown();

export const reportUsersResponseSchema = reportUsersStatus200Schema;

export const reportUsersErrorSchema = z.union([
	reportUsersStatus400Schema,
	reportUsersStatus429Schema,
]);

export const reportUsersQuerySchema = z.object({
	type: reportUsersQueryTypeSchema,
	from: reportUsersQueryFromSchema,
	to: reportUsersQueryToSchema,
	page_size: reportUsersQueryPageSizeSchema,
	page_number: reportUsersQueryPageNumberSchema,
	next_page_token: reportUsersQueryNextPageTokenSchema,
	group_id: reportUsersQueryGroupIdSchema,
});

/**
 * The user ID or email address of the user. For user-level apps, pass the `me` value.
 * @example '--7IvCwkQWqn67wBsjsWiQ'
 */
export const reportMeetingsPathUserIdSchema = z.string();

/**
 * Start date in 'yyyy-mm-dd' format. The date range defined by the &quot;from&quot; and &quot;to&quot; parameters should only be one month as the report includes only one month worth of data at once.
 * @example '2022-01-01'
 */
export const reportMeetingsQueryFromSchema = z.iso.date();

/**
 * End date.
 * @example '2022-01-28'
 */
export const reportMeetingsQueryToSchema = z.iso.date();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const reportMeetingsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const reportMeetingsQueryNextPageTokenSchema = z.string().optional();

/**
 * The meeting type to query for:
 * * `past` - All past meetings.
 * * `pastOne` - A single past user meeting.
 * * `pastJoined` - All past meetings the account's users hosted or joined.
 * @example 'past'
 */
export const reportMeetingsQueryTypeSchema = z
	.enum(["past", "pastOne", "pastJoined"])
	.optional()
	.default("past");

export const reportMeetingsStatus200Schema = z
	.object({
		/**
		 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
		 * @example 'w7587w4eiyfsudgf'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * **Deprecated.** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
		 * @deprecated
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 20
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * The report's start date.
		 * @example '2020-07-14'
		 */
		from: z.iso.date().optional(),
		/**
		 * Information about the meeting.
		 */
		meetings: z
			.array(
				z.object({
					/**
					 * Information about the meeting's assigned custom keys and values. This returns a maximum of 10 items.
					 */
					custom_keys: z
						.array(
							z.object({
								/**
								 * The custom key name.
								 * @example 'Host Nation'
								 */
								key: z.string().max(64).optional(),
								/**
								 * The custom key's value.
								 * @example 'US'
								 */
								value: z.string().max(256).optional(),
							}),
						)
						.max(10)
						.optional(),
					/**
					 * The meeting's duration.
					 * @example 6
					 */
					duration: z.int().optional(),
					/**
					 * The meeting's end date and time.
					 * @example '2020-07-15T23:30:19Z'
					 */
					end_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The [meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID).
					 * @example 12345
					 */
					id: z.int().optional(),
					/**
					 * The number of meeting participants.
					 * @example 2
					 */
					participants_count: z.int().optional(),
					/**
					 * The Video SDK custom session ID.
					 * @example 'ABC36jaBI145'
					 */
					session_key: z.string().optional(),
					/**
					 * Whether the meeting was created directly through Zoom or via an API request:
					 * * If the meeting was created via an OAuth app, this field returns the OAuth app's name.
					 * * If the meeting was created via JWT or the Zoom Web Portal, this returns the `Zoom` value.
					 * @example 'Zoom'
					 */
					source: z.string().optional(),
					/**
					 * The meeting's start date and time.
					 * @example '2019-07-15T23:24:52Z'
					 */
					start_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The meeting's topic.
					 * @example 'My Meeting'
					 */
					topic: z.string().optional(),
					/**
					 * The sum of meeting minutes from all meeting participants in the meeting.
					 * @example 11
					 */
					total_minutes: z.int().optional(),
					/**
					 * The type of meeting or webinar.
					 *
					 * meeting:
					 * * `1` - Instant meeting.
					 * * `2` - Scheduled meeting.
					 * * `3` - A recurring meeting with no fixed time.
					 * * `4` - A meeting created via PMI (Personal Meeting ID).
					 * * `7` - A [Personal Audio Conference](https://support.zoom.us/hc/en-us/articles/204517069-Getting-Started-with-Personal-Audio-Conference) (PAC).
					 * * `8` - Recurring meeting with a fixed time.
					 *
					 * webinar:
					 * * `5` - A webinar.
					 * * `6` - A recurring webinar without a fixed time
					 * * `9` - A recurring webinar with a fixed time.
					 * @example 2
					 */
					type: z
						.union([
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(4),
							z.literal(5),
							z.literal(6),
							z.literal(7),
							z.literal(8),
							z.literal(9),
						])
						.optional(),
					/**
					 * The user's email address.
					 * @example 'jchill@example.com'
					 */
					user_email: z.email().optional(),
					/**
					 * The user's display name.
					 * @example 'Jill Chill'
					 */
					user_name: z.string().optional(),
					/**
					 * The meeting's universally unique identifier (UUID). Each meeting instance generates a meeting UUID.
					 * @example '4444AAAiAAAAAiAiAiiAii=='
					 */
					uuid: z.string().optional(),
					/**
					 * The meeting's scheduled date and time.
					 * @example '12/22/2021 16:20'
					 */
					schedule_time: z.string().optional(),
					/**
					 * The date and time at which the attendee joined the waiting room.
					 * @example '02/11/2022 16:15'
					 */
					join_waiting_room_time: z.string().optional(),
					/**
					 * The date and time at which the attendee joined the meeting.
					 * @example '12/22/2021 16:20'
					 */
					join_time: z.string().optional(),
					/**
					 * The date and time at which the attendee left the meeting.
					 * @example '12/22/2021 17:13'
					 */
					leave_time: z.string().optional(),
					/**
					 * Host Account Name of Hosting Organization.
					 * @example 'org'
					 */
					host_organization: z.string().optional(),
					/**
					 * Host's name.
					 * @example 'Jill'
					 */
					host_name: z.string().optional(),
					/**
					 * Whether or not the screenshare feature was used by this user in the meeting. This is meeting feature for attendee level.
					 * @example false
					 */
					has_screen_share: z.boolean().optional(),
					/**
					 * Whether or not the recording feature was enabled by this user in the meeting. This is meeting feature for attendee level.
					 * @example false
					 */
					has_recording: z.boolean().optional(),
					/**
					 * Whether or not the chat feature was used by this user in the meeting. This is meeting feature for attendee level.
					 * @example false
					 */
					has_chat: z.boolean().optional(),
					/**
					 * The meeting's encryption status.
					 * * `1` - E2E encryption.
					 * * `2` - Enhanced encryption.
					 * @example 1
					 */
					meeting_encryption_status: z.union([z.literal(1), z.literal(2)]).optional(),
					/**
					 * The number of meeting participants from my account.
					 * @example 2
					 */
					participants_count_my_account: z.int().optional(),
				}),
			)
			.optional(),
		/**
		 * The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.
		 * @example 'w7587w4eiyfsudgk'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The report's end date.
		 * @example '2020-08-14'
		 */
		to: z.iso.date().optional(),
	});

export const reportMeetingsStatus400Schema = z.unknown();

export const reportMeetingsStatus404Schema = z.unknown();

export const reportMeetingsStatus429Schema = z.unknown();

export const reportMeetingsResponseSchema = reportMeetingsStatus200Schema;

export const reportMeetingsErrorSchema = z.union([
	reportMeetingsStatus400Schema,
	reportMeetingsStatus404Schema,
	reportMeetingsStatus429Schema,
]);

export const reportMeetingsPathSchema = z.object({
	userId: reportMeetingsPathUserIdSchema,
});

export const reportMeetingsQuerySchema = z.object({
	from: reportMeetingsQueryFromSchema,
	to: reportMeetingsQueryToSchema,
	page_size: reportMeetingsQueryPageSizeSchema,
	next_page_token: reportMeetingsQueryNextPageTokenSchema,
	type: reportMeetingsQueryTypeSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API will return a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const reportWebinarDetailsPathWebinarIdSchema = z.string();

export const reportWebinarDetailsStatus200Schema = z.object({
	/**
	 * Custom keys and values assigned to the meeting.
	 */
	custom_keys: z
		.array(
			z.object({
				/**
				 * Custom key associated with the user.
				 * @example 'Host Nation'
				 */
				key: z.string().max(64).optional(),
				/**
				 * Value of the custom key associated with the user.
				 * @example 'US'
				 */
				value: z.string().max(256).optional(),
			}),
		)
		.max(10)
		.optional(),
	/**
	 * Department of the host.
	 * @example 'HR'
	 */
	dept: z.string().optional(),
	/**
	 * Meeting duration.
	 * @example 2
	 */
	duration: z.int().optional(),
	/**
	 * Meeting end time.
	 * @example '2022-03-15T07:42:22Z'
	 */
	end_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * [Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in &quot;**long**&quot; format(represented as int64 data type in JSON), also known as the meeting number.
	 * @example 345678902224
	 */
	id: z.int().optional(),
	/**
	 * Number of meeting participants.
	 * @example 4
	 */
	participants_count: z.int().optional(),
	/**
	 * Meeting start time.
	 * @example '2022-03-15T07:40:46Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Meeting topic.
	 * @example 'My Meeting'
	 */
	topic: z.string().optional(),
	/**
	 * Number of Webinar minutes. This represents the total amount of Webinar minutes attended by each participant including the host, for a Webinar hosted by the user. For instance if there were one host(named A) and one participant(named B) in a Webinar, the value of total_minutes would be calculated as below:
	 *
	 * **total_minutes** = Total Webinar Attendance Minutes of A + Total Webinar Attendance Minutes of B
	 * @example 3
	 */
	total_minutes: z.int().optional(),
	/**
	 * Tracking fields.
	 */
	tracking_fields: z
		.array(
			z.object({
				/**
				 * Tracking fields type.
				 * @example 'Host Nation'
				 */
				field: z.string().optional(),
				/**
				 * Tracking fields value.
				 * @example 'US'
				 */
				value: z.string().optional(),
			}),
		)
		.optional(),
	/**
	 * Meeting type.
	 * @example 4
	 */
	type: z.int().optional(),
	/**
	 * User email.
	 * @example 'jchill@example.com'
	 */
	user_email: z.string().optional(),
	/**
	 * User display name.
	 * @example 'Jill Chill'
	 */
	user_name: z.string().optional(),
	/**
	 * Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated when the next instance of the webinar starts). [double encode](https://marketplace.zoom.us/docs/api-reference/using-zoom-apis/#meeting-id-and-uuid) the UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	uuid: z.string().optional(),
});

export const reportWebinarDetailsStatus400Schema = z.unknown();

export const reportWebinarDetailsStatus404Schema = z.unknown();

export const reportWebinarDetailsStatus429Schema = z.unknown();

export const reportWebinarDetailsResponseSchema = reportWebinarDetailsStatus200Schema;

export const reportWebinarDetailsErrorSchema = z.union([
	reportWebinarDetailsStatus400Schema,
	reportWebinarDetailsStatus404Schema,
	reportWebinarDetailsStatus429Schema,
]);

export const reportWebinarDetailsPathSchema = z.object({
	webinarId: reportWebinarDetailsPathWebinarIdSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API will return a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const reportWebinarParticipantsPathWebinarIdSchema = z.string();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const reportWebinarParticipantsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const reportWebinarParticipantsQueryNextPageTokenSchema = z.string().optional();

/**
 * The additional query parameters to include.
 * * `registrant_id` - Include the registrant's ID in the API response. The registrant ID is the webinar participant's unique ID.
 * @example 'registrant_id'
 */
export const reportWebinarParticipantsQueryIncludeFieldsSchema = z
	.enum(["registrant_id"])
	.optional();

export const reportWebinarParticipantsStatus200Schema = z
	.object({
		/**
		 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
		 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * The number of records returned within a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The number of all records available across pages.
		 * @example 1
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * Information about the webinar participant.
		 */
		participants: z
			.array(
				z.object({
					/**
					 * The participant's SDK identifier. This value can be alphanumeric, up to a maximum length of 35 characters.
					 * @example '349589LkJyeW'
					 */
					customer_key: z.string().max(35).optional(),
					/**
					 * Participant duration, in seconds, calculated by subtracting the `leave_time` from the `join_time` for the `user_id`. If the participant leaves and rejoins the same meeting, they will be assigned a different `user_id` and Zoom displays their new duration in a separate object. Note that because of this, the duration may not reflect the total time the user was in the meeting.
					 * @example 20
					 */
					duration: z.int().optional(),
					/**
					 * Whether failover occurred during the webinar.
					 * @example false
					 */
					failover: z.boolean().optional(),
					/**
					 * The participant's universally unique ID (UUID).
					 * * If the participant joins the meeting by logging into Zoom, this value is the `id` value in the [**Get a user**](/docs/api-reference/zoom-api/methods#operation/user) API response.
					 * * If the participant joins the meeting **without** logging into Zoom, this returns an empty string value.
					 *
					 * **Note:** Use the `participant_user_id` value instead of this value. We will remove this response in a future release.
					 * @example 'ABCDEF123456'
					 */
					id: z.string().optional(),
					/**
					 * The participant's join time.
					 * @example '2019-02-01T12:34:12.66Z'
					 */
					join_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The participant's leave time.
					 * @example '2019-02-01T12:54:12.66Z'
					 */
					leave_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The participant's display name. This returns an empty string value if the account calling the API is a BAA account.
					 * @example 'jchill'
					 */
					name: z.string().optional(),
					/**
					 * The registrant's ID. This field only returns if you provide the `registrant_id` value for the `include_fields` query parameter.
					 * @example '123456FEDCBA'
					 */
					registrant_id: z.string().optional(),
					/**
					 * The participant's status.
					 * * `in_meeting` - In a meeting.
					 * * `in_waiting_room` - In a waiting room.
					 * @example 'in_meeting'
					 */
					status: z.enum(["in_meeting", "in_waiting_room"]).optional(),
					/**
					 * The participant's email address. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](/docs/api-reference/using-zoom-apis#email-address) for details. This returns an empty string value if the account calling the API is a BAA account.
					 * @example 'jchill@example.com'
					 */
					user_email: z
						.string()
						.regex(
							/(^\s*$|^[A-Za-z0-9!#$%&''*+/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&''*+/=?^_`{|}~-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*(\.[A-Za-z]{2,})$)/,
						)
						.optional(),
					/**
					 * The participant's ID. This ID is assigned to the participant upon joining the webinar and is only valid for that webinar.
					 * @example 'ABCDEF123456'
					 */
					user_id: z.string().optional(),
					/**
					 * The participant's universally unique ID (UUID).
					 * * If the participant joins the meeting by logging into Zoom, this value is the `id` value in the [**Get a user**](/docs/api-reference/zoom-api/methods#operation/user) API response.
					 * * If the participant joins the meeting **without** logging into Zoom, this returns an empty string value.
					 * @example 'DYHrdpjrS3uaOf7dPkkg8w'
					 */
					participant_user_id: z.string().optional(),
					/**
					 * The [breakout room](https://support.zoom.us/hc/en-us/articles/206476313-Managing-breakout-rooms) ID. Each breakout room is assigned a unique ID.
					 * @example 'Dkgwu8nm/ExG1vM+GhLRhA=='
					 */
					bo_mtg_id: z.string().optional(),
				}),
			)
			.optional(),
	});

export const reportWebinarParticipantsStatus400Schema = z.unknown();

export const reportWebinarParticipantsStatus404Schema = z.unknown();

export const reportWebinarParticipantsStatus429Schema = z.unknown();

export const reportWebinarParticipantsResponseSchema = reportWebinarParticipantsStatus200Schema;

export const reportWebinarParticipantsErrorSchema = z.union([
	reportWebinarParticipantsStatus400Schema,
	reportWebinarParticipantsStatus404Schema,
	reportWebinarParticipantsStatus429Schema,
]);

export const reportWebinarParticipantsPathSchema = z.object({
	webinarId: reportWebinarParticipantsPathWebinarIdSchema,
});

export const reportWebinarParticipantsQuerySchema = z.object({
	page_size: reportWebinarParticipantsQueryPageSizeSchema,
	next_page_token: reportWebinarParticipantsQueryNextPageTokenSchema,
	include_fields: reportWebinarParticipantsQueryIncludeFieldsSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API will return a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const reportWebinarPollsPathWebinarIdSchema = z.string();

export const reportWebinarPollsStatus200Schema = z.object({
	/**
	 * The webinar ID.
	 * @example 123456
	 */
	id: z.int().optional(),
	/**
	 * Information about the webinar questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * The participant's email address.
				 * @example 'jchill@example.com'
				 */
				email: z.email().optional(),
				/**
				 * The participant's display name. **Allow participants to answer questions anonymously** setting is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant's polling information is kept anonymous and the `name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * The participant's first name. If the **Allow participants to answer questions anonymously** setting is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant's polling information is kept anonymous and the `first_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill'
				 */
				first_name: z.string().optional(),
				/**
				 * The participant's last name. If the **Allow participants to answer questions anonymously** setting is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant's polling information is kept anonymous and the `last_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Chill'
				 */
				last_name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * The user's given answer.
							 * @example 'I am wonderful.'
							 */
							answer: z.string().optional(),
							/**
							 * The date and time at which the user answered the poll question.
							 * @example '2022-02-01T12:37:12.660Z'
							 */
							date_time: z.string().optional(),
							/**
							 * The poll's ID.
							 * @example '798fGJEWrA'
							 */
							polling_id: z.string().optional(),
							/**
							 * The poll question.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * The webinar's start time.
	 * @example '2022-02-01T12:34:12.66Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The webinar's universally unique identifier (UUID). Each webinar instance generates a webinar UUID.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	uuid: z.string().optional(),
});

export const reportWebinarPollsStatus400Schema = z.unknown();

export const reportWebinarPollsStatus404Schema = z.unknown();

export const reportWebinarPollsStatus429Schema = z.unknown();

export const reportWebinarPollsResponseSchema = reportWebinarPollsStatus200Schema;

export const reportWebinarPollsErrorSchema = z.union([
	reportWebinarPollsStatus400Schema,
	reportWebinarPollsStatus404Schema,
	reportWebinarPollsStatus429Schema,
]);

export const reportWebinarPollsPathSchema = z.object({
	webinarId: reportWebinarPollsPathWebinarIdSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API will return a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const reportWebinarQAPathWebinarIdSchema = z.string();

export const reportWebinarQAStatus200Schema = z.object({
	/**
	 * Webinar ID in `long` format, represented as int64 data type in JSON. Also known as the webinar number.
	 * @example 245603123123
	 */
	id: z.int().optional(),
	/**
	 * Array of webinar question objects.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * The user ID of the user who asked the question. This value returns blank for external users.
				 * @example 'hyROrs0TRCSvwmadI7L13w'
				 */
				user_id: z.string().optional(),
				/**
				 * Participant's email. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchilll@example.com'
				 */
				email: z.string().optional(),
				/**
				 * Participant's display name.
				 *
				 *
				 * If anonymous [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&amp;A without providing their name, the value of the `name` field will be &quot;Anonymous Attendee&quot;.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * Array of questions from the user.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * The given answer. If this is a live answer, the value is 'live answered'.
							 * **Note:** All answers will be returned together and separated by semicolons. For more detailed answer information, please see the "answer_details" field.
							 * @deprecated
							 * @example 'fine'
							 */
							answer: z.string().optional(),
							/**
							 * Asked question.
							 * @example 'how are you'
							 */
							question: z.string().optional(),
							/**
							 * Question UUID.
							 * @example 'zxU4wOwnlxs'
							 */
							question_id: z.string().optional(),
							/**
							 * Question creation time.
							 * @example '2022-03-15T07:48:00Z'
							 */
							create_time: z.string().optional(),
							/**
							 * Question status.
							 * If not supported, the value will be `default`.
							 * @example 'open'
							 */
							question_status: z
								.enum(["default", "open", "dismissed", "answered", "deleted"])
								.optional(),
							/**
							 * Array of answers from user.
							 */
							answer_details: z
								.array(
									z.object({
										/**
										 * The user ID of the user who answered the question. This value returns blank for external users.
										 * @example 'Cn_5wJ9mRNGyYOmpjVufBQ'
										 */
										user_id: z.string().optional(),
										/**
										 * User display name, including the host or participant.
										 * @example 'Paul'
										 */
										name: z.string().optional(),
										/**
										 * Participant's email. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
										 * @example 'paul@example.com'
										 */
										email: z.string().optional(),
										/**
										 * The answer from the host or the comment from a participant.
										 * @example 'fine'
										 */
										content: z.string().max(1024).optional(),
										/**
										 * Content submission time.
										 * @example '2022-03-15T07:50:00Z'
										 */
										create_time: z.string().optional(),
										/**
										 * Type of answer.
										 * @example 'default'
										 */
										type: z
											.enum([
												"default",
												"host_answered_publicly",
												"host_answered_privately",
												"participant_commented",
												"host_answered",
											])
											.optional()
											.default("default"),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * Webinar start time.
	 * @example '2022-03-15T07:40:46Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Webinar UUID. Each webinar instance will generate its own UUID - after a webinar ends, a new UUID will be generated for the next instance of the webinar. Double-encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	uuid: z.string().optional(),
});

export const reportWebinarQAStatus400Schema = z.unknown();

export const reportWebinarQAStatus404Schema = z.unknown();

export const reportWebinarQAStatus429Schema = z.unknown();

export const reportWebinarQAResponseSchema = reportWebinarQAStatus200Schema;

export const reportWebinarQAErrorSchema = z.union([
	reportWebinarQAStatus400Schema,
	reportWebinarQAStatus404Schema,
	reportWebinarQAStatus429Schema,
]);

export const reportWebinarQAPathSchema = z.object({
	webinarId: reportWebinarQAPathWebinarIdSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API returns a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const reportWebinarSurveyPathWebinarIdSchema = z.string();

export const reportWebinarSurveyStatus200Schema = z.object({
	/**
	 * The webinar ID.
	 * @example 123456
	 */
	webinar_id: z.int().optional(),
	/**
	 * The webinar's universally unique identifier (UUID). Each webinar instance generates a webinar UUID.
	 * @example '4444AAAiAAAAAiAiAiiAii=='
	 */
	webinar_uuid: z.string().optional(),
	/**
	 * The webinar's start time.
	 * @example '2022-02-01T12:34:12.66Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The survey's ID
	 * @example '8SFHRTGHAAAiAAAAAiAiAiiAii=='
	 */
	survey_id: z.string().optional(),
	/**
	 * The name of survey
	 * @example 'Survey of this meeting'
	 */
	survey_name: z.string().optional(),
	/**
	 * Information about the survey questions and answers.
	 */
	survey_answers: z
		.array(
			z.object({
				/**
				 * The participant's email address.
				 * @example 'jchill@example.com'
				 */
				email: z.email().optional(),
				/**
				 * The participant's display name. **Allow participants to answer questions anonymously** setting is enabled for a [survey](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057559), the participant's survey information is kept anonymous and the `name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * The participant's first name. If the **Allow participants to answer questions anonymously** setting is enabled for a [survey](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057559), the participant's survey information is kept anonymous and the `first_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Jill'
				 */
				first_name: z.string().optional(),
				/**
				 * The participant's last name. If the **Allow participants to answer questions anonymously** setting is enabled for a [survey](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057559), the participant's survey information is kept anonymous and the `last_name` field will return the &quot;Anonymous Attendee&quot; value.
				 * @example 'Chill'
				 */
				last_name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				answer_details: z
					.array(
						z.object({
							/**
							 * The survey question.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
							/**
							 * The question's ID
							 * @example '798fGJEWrA'
							 */
							question_id: z.string().optional(),
							/**
							 * The user's given answer.
							 * @example 'I am wonderful.'
							 */
							answer: z.string().optional(),
							/**
							 * The date and time at which the user answered the survey question.
							 * @example '2022-02-01T12:37:12.660Z'
							 */
							date_time: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
});

export const reportWebinarSurveyStatus400Schema = z.unknown();

export const reportWebinarSurveyStatus404Schema = z.unknown();

export const reportWebinarSurveyStatus429Schema = z.unknown();

export const reportWebinarSurveyResponseSchema = reportWebinarSurveyStatus200Schema;

export const reportWebinarSurveyErrorSchema = z.union([
	reportWebinarSurveyStatus400Schema,
	reportWebinarSurveyStatus404Schema,
	reportWebinarSurveyStatus429Schema,
]);

export const reportWebinarSurveyPathSchema = z.object({
	webinarId: reportWebinarSurveyPathWebinarIdSchema,
});

/**
 * A user's user name or email address. If this parameter is provided, only the SIP phone system integration enabled for that specific user will be returned. Otherwise, all SIP phones on an account will be returned.
 * @example 'jchill@example.com'
 */
export const listSIPPhonePhonesQuerySearchKeySchema = z.string().optional();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const listSIPPhonePhonesQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. This tokan's expiration period is 15 minutes.
 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
 */
export const listSIPPhonePhonesQueryNextPageTokenSchema = z.string().optional();

export const listSIPPhonePhonesStatus200Schema = z.object({
	/**
	 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of records returned within a single API call.
	 * @example 30
	 */
	page_size: z.int().max(300).optional().default(30),
	/**
	 * SIP phones object.
	 */
	phones: z
		.array(
			z.object({
				/**
				 * The authorization name of the user that is registered for SIP phone.
				 * @example 'testname'
				 */
				authorization_name: z.string().optional(),
				/**
				 * The name or IP address of your provider's SIP domain.
				 * @example 'example.com'
				 */
				domain: z.string().optional(),
				/**
				 * The SIP phone ID.
				 * @example '123456'
				 */
				phone_id: z.string().optional(),
				/**
				 * The password generated for the user in the SIP account.
				 *
				 * @example 'apassword1'
				 */
				password: z.string().optional(),
				/**
				 * The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.
				 * @example 60
				 */
				registration_expire_time: z.int().optional(),
				/**
				 * The email address of the user to associate with the SIP Phone. Can add `.pc`, `.mobile`, `.pad` at the end of the email (for example, `user@example.com.pc`) to add accounts for different platforms for the same user.
				 * @example 'jchill@example.com'
				 */
				user_email: z.email().optional(),
				/**
				 * The phone number associated with the user in the SIP account.
				 * @example 'Jill Chill'
				 */
				user_name: z.string().optional(),
				/**
				 * The number to dial for checking voicemail.
				 * @example '4000'
				 */
				voice_mail: z.string().optional(),
				/**
				 * The displayed phone number associated with the user can be either in extension format or E.164 format. You can specify the displayed number when the dialable number differs from the SIP username.
				 * @example '5551110105'
				 */
				display_number: z.string().max(64).optional(),
				/**
				 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
				 */
				server: z
					.object({
						/**
						 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
						 * @example '192.0.2.2'
						 */
						proxy_server: z.string().optional(),
						/**
						 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
						 * @example '192.0.2.2'
						 */
						register_server: z.string().optional(),
						/**
						 * Protocols supported by the SIP provider.
						 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
						 * @example 'UDP'
						 */
						transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
					})
					.optional(),
				/**
				 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
				 */
				server_2: z
					.object({
						/**
						 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
						 * @example '192.0.2.2'
						 */
						proxy_server: z.string().optional(),
						/**
						 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
						 * @example '192.0.2.2'
						 */
						register_server: z.string().optional(),
						/**
						 * Protocols supported by the SIP provider.
						 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
						 * @example 'UDP'
						 */
						transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
					})
					.optional(),
				/**
				 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
				 */
				server_3: z
					.object({
						/**
						 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
						 * @example '192.0.2.2'
						 */
						proxy_server: z.string().optional(),
						/**
						 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
						 * @example '192.0.2.2'
						 */
						register_server: z.string().optional(),
						/**
						 * Protocols supported by the SIP provider.
						 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
						 * @example 'UDP'
						 */
						transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
					})
					.optional(),
			}),
		)
		.max(300)
		.optional(),
});

export const listSIPPhonePhonesStatus400Schema = z.unknown();

export const listSIPPhonePhonesStatus401Schema = z.unknown();

export const listSIPPhonePhonesStatus403Schema = z.unknown();

export const listSIPPhonePhonesStatus429Schema = z.unknown();

export const listSIPPhonePhonesResponseSchema = listSIPPhonePhonesStatus200Schema;

export const listSIPPhonePhonesErrorSchema = z.union([
	listSIPPhonePhonesStatus400Schema,
	listSIPPhonePhonesStatus401Schema,
	listSIPPhonePhonesStatus403Schema,
	listSIPPhonePhonesStatus429Schema,
]);

export const listSIPPhonePhonesQuerySchema = z.object({
	search_key: listSIPPhonePhonesQuerySearchKeySchema,
	page_size: listSIPPhonePhonesQueryPageSizeSchema,
	next_page_token: listSIPPhonePhonesQueryNextPageTokenSchema,
});

export const enableSIPPhonePhonesStatus201Schema = z.object({
	/**
	 * The SIP phone ID.
	 * @example '123456'
	 */
	phone_id: z.string().optional(),
	/**
	 * The authorization name of the user that is registered for SIP phone.
	 * @example 'testname'
	 */
	authorization_name: z.string().max(64).optional(),
	/**
	 * The name or IP address of your provider's SIP domain (example: CDC.WEB).
	 * @example 'example.com'
	 */
	domain: z.string().max(64).optional(),
	/**
	 * The password generated for the user in the SIP account.
	 * @example '123456'
	 */
	password: z.string().optional(),
	/**
	 * The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.
	 * @example 60
	 */
	registration_expire_time: z.int().min(1).max(127).optional().default(60),
	/**
	 * The email address of the user to associate with the SIP Phone. Can add `.pc`, `.mobile`, `.pad` at the end of the email (for example, `user@example.com.mac`) to add accounts for different platforms for the same user.
	 * @example 'jchill@example.com'
	 */
	user_email: z.email().max(64).optional(),
	/**
	 * The phone number associated with the user in the SIP account.
	 * @example 'Jill Chill'
	 */
	user_name: z.string().max(64).optional(),
	/**
	 * The number to dial for checking voicemail.
	 * @example '4000'
	 */
	voice_mail: z.string().max(255).optional(),
	/**
	 * The displayed phone number associated with the user can be either in extension format or E.164 format. You can specify the displayed number when the dialable number differs from the SIP username.
	 * @example '5551110105'
	 */
	display_number: z.string().max(64).optional(),
	/**
	 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
	 */
	server: z
		.object({
			/**
			 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
			 * @example '192.0.2.2'
			 */
			proxy_server: z.string().optional(),
			/**
			 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
			 * @example '192.0.2.2'
			 */
			register_server: z.string().optional(),
			/**
			 * Protocols supported by the SIP provider.
			 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
			 * @example 'UDP'
			 */
			transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
		})
		.optional(),
	/**
	 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
	 */
	server_2: z
		.object({
			/**
			 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
			 * @example '192.0.2.2'
			 */
			proxy_server: z.string().optional(),
			/**
			 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
			 * @example '192.0.2.2'
			 */
			register_server: z.string().optional(),
			/**
			 * Protocols supported by the SIP provider.
			 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
			 * @example 'UDP'
			 */
			transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
		})
		.optional(),
	/**
	 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
	 */
	server_3: z
		.object({
			/**
			 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
			 * @example '192.0.2.2'
			 */
			proxy_server: z.string().optional(),
			/**
			 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
			 * @example '192.0.2.2'
			 */
			register_server: z.string().optional(),
			/**
			 * Protocols supported by the SIP provider.
			 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
			 * @example 'UDP'
			 */
			transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
		})
		.optional(),
});

export const enableSIPPhonePhonesStatus400Schema = z.unknown();

export const enableSIPPhonePhonesStatus401Schema = z.unknown();

export const enableSIPPhonePhonesStatus403Schema = z.unknown();

export const enableSIPPhonePhonesStatus404Schema = z.unknown();

export const enableSIPPhonePhonesStatus429Schema = z.unknown();

export const enableSIPPhonePhonesResponseSchema = enableSIPPhonePhonesStatus201Schema;

export const enableSIPPhonePhonesErrorSchema = z.union([
	enableSIPPhonePhonesStatus400Schema,
	enableSIPPhonePhonesStatus401Schema,
	enableSIPPhonePhonesStatus403Schema,
	enableSIPPhonePhonesStatus404Schema,
	enableSIPPhonePhonesStatus429Schema,
]);

export const enableSIPPhonePhonesBodySchema = z
	.object({
		/**
		 * The authorization name of the user that is registered for SIP phone.
		 * @example 'testname'
		 */
		authorization_name: z.string().max(64),
		/**
		 * The name or IP address of your provider's SIP domain, such as example.com.
		 * @example 'example.com'
		 */
		domain: z.string().max(64),
		/**
		 * The password generated for the user in the SIP account.
		 * @example '123456'
		 */
		password: z.string(),
		/**
		 * The number of minutes after which the SIP registration of the Zoom client user expires, and the client will auto register to the SIP server.
		 * @example 60
		 */
		registration_expire_time: z.int().min(1).max(127).optional().default(60),
		/**
		 * The email address of the user to associate with the SIP Phone. Can add `.pc`, `.mobile`, `.pad` at the end of the email, such as `user@example.com.pc`, to add accounts for different platforms for the same user.
		 * @example 'jchill@example.com'
		 */
		user_email: z.email().max(64),
		/**
		 * The phone number associated with the user in the SIP account.
		 * @example 'Jill Chill'
		 */
		user_name: z.string().max(64),
		/**
		 * The number to dial for checking voicemail.
		 * @example '4000'
		 */
		voice_mail: z.string().max(255).optional(),
		/**
		 * The displayed phone number associated with the user can be either in extension format or E.164 format. You can specify the displayed number when the dialable number differs from the SIP username.
		 * @example '5551110105'
		 */
		display_number: z.string().max(64).optional(),
		/**
		 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
		 */
		server: z.object({
			/**
			 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
			 * @example '192.0.2.2'
			 */
			proxy_server: z.string().optional(),
			/**
			 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
			 * @example '192.0.2.2'
			 */
			register_server: z.string().optional(),
			/**
			 * Protocols supported by the SIP provider.
			 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
			 * @example 'UDP'
			 */
			transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
		}),
		/**
		 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
		 */
		server_2: z
			.object({
				/**
				 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
				 * @example '192.0.2.2'
				 */
				proxy_server: z.string().optional(),
				/**
				 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
				 * @example '192.0.2.2'
				 */
				register_server: z.string().optional(),
				/**
				 * Protocols supported by the SIP provider.
				 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
				 * @example 'UDP'
				 */
				transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
			})
			.optional(),
		/**
		 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
		 */
		server_3: z
			.object({
				/**
				 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
				 * @example '192.0.2.2'
				 */
				proxy_server: z.string().optional(),
				/**
				 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
				 * @example '192.0.2.2'
				 */
				register_server: z.string().optional(),
				/**
				 * Protocols supported by the SIP provider.
				 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
				 * @example 'UDP'
				 */
				transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
			})
			.optional(),
	})
	.optional();

/**
 * The SIP phone ID. It can be retrieved from the **List SIP phones** API.
 * @example '123456'
 */
export const deleteSIPPhonePhonesPathPhoneIdSchema = z.string();

export const deleteSIPPhonePhonesStatus204Schema = z.void();

export const deleteSIPPhonePhonesStatus401Schema = z.unknown();

export const deleteSIPPhonePhonesStatus403Schema = z.unknown();

export const deleteSIPPhonePhonesStatus404Schema = z.unknown();

export const deleteSIPPhonePhonesStatus429Schema = z.unknown();

export const deleteSIPPhonePhonesResponseSchema = deleteSIPPhonePhonesStatus204Schema;

export const deleteSIPPhonePhonesErrorSchema = z.union([
	deleteSIPPhonePhonesStatus401Schema,
	deleteSIPPhonePhonesStatus403Schema,
	deleteSIPPhonePhonesStatus404Schema,
	deleteSIPPhonePhonesStatus429Schema,
]);

export const deleteSIPPhonePhonesPathSchema = z.object({
	phoneId: deleteSIPPhonePhonesPathPhoneIdSchema,
});

/**
 * The SIP phone ID. Retrieve this with the **List SIP phones** API.
 * @example '123456'
 */
export const updateSIPPhonePhonesPathPhoneIdSchema = z.string();

export const updateSIPPhonePhonesStatus204Schema = z.void();

export const updateSIPPhonePhonesStatus400Schema = z.unknown();

export const updateSIPPhonePhonesStatus401Schema = z.unknown();

export const updateSIPPhonePhonesStatus403Schema = z.unknown();

export const updateSIPPhonePhonesStatus404Schema = z.unknown();

export const updateSIPPhonePhonesStatus429Schema = z.unknown();

export const updateSIPPhonePhonesResponseSchema = updateSIPPhonePhonesStatus204Schema;

export const updateSIPPhonePhonesErrorSchema = z.union([
	updateSIPPhonePhonesStatus400Schema,
	updateSIPPhonePhonesStatus401Schema,
	updateSIPPhonePhonesStatus403Schema,
	updateSIPPhonePhonesStatus404Schema,
	updateSIPPhonePhonesStatus429Schema,
]);

export const updateSIPPhonePhonesBodySchema = z
	.object({
		/**
		 * The authorization name of the user that is registered for SIP phone.
		 * @example 'testname'
		 */
		authorization_name: z.string().max(64).optional(),
		/**
		 * The name or IP address of your provider's SIP domain, such as example.com.
		 * @example 'example.com'
		 */
		domain: z.string().max(64).optional(),
		/**
		 * The password generated for the user in the SIP account.
		 * @example '123456'
		 */
		password: z.string().optional(),
		/**
		 * The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.
		 * @example 60
		 */
		registration_expire_time: z.int().min(1).max(127).optional().default(60),
		/**
		 * The phone number associated with the user in the SIP account.
		 * @example 'Jill Chill'
		 */
		user_name: z.string().max(64).optional(),
		/**
		 * The number to dial for checking voicemail.
		 * @example '4000'
		 */
		voice_mail: z.string().max(255).optional(),
		/**
		 * The displayed phone number associated with the user can be either in extension format or E.164 format. You can specify the displayed number when the dialable number differs from the SIP username.
		 * @example '5551110105'
		 */
		display_number: z.string().max(64).optional(),
		/**
		 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
		 */
		server: z
			.object({
				/**
				 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
				 * @example '192.0.2.2'
				 */
				proxy_server: z.string().optional(),
				/**
				 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
				 * @example '192.0.2.2'
				 */
				register_server: z.string().optional(),
				/**
				 * Protocols supported by the SIP provider.
				 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
				 * @example 'UDP'
				 */
				transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
			})
			.optional(),
		/**
		 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
		 */
		server_2: z
			.object({
				/**
				 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
				 * @example '192.0.2.2'
				 */
				proxy_server: z.string().optional(),
				/**
				 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
				 * @example '192.0.2.2'
				 */
				register_server: z.string().optional(),
				/**
				 * Protocols supported by the SIP provider.
				 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
				 * @example 'UDP'
				 */
				transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
			})
			.optional(),
		/**
		 * Defined a set of basic components of SIP network architecture, including proxy_server, register_server and transport_protocol.
		 */
		server_3: z
			.object({
				/**
				 * The IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.
				 * @example '192.0.2.2'
				 */
				proxy_server: z.string().optional(),
				/**
				 * The IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.
				 * @example '192.0.2.2'
				 */
				register_server: z.string().optional(),
				/**
				 * Protocols supported by the SIP provider.
				 *   The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.
				 * @example 'UDP'
				 */
				transport_protocol: z.enum(["UDP", "TCP", "TLS", "AUTO"]).optional(),
			})
			.optional(),
	})
	.optional();

export const updateSIPPhonePhonesPathSchema = z.object({
	phoneId: updateSIPPhonePhonesPathPhoneIdSchema,
});

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const listmeetingsummariesQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through a large set of results. The next page token returns whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const listmeetingsummariesQueryNextPageTokenSchema = z.string().optional();

/**
 * The start date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format. The time field used for filtering is specified by `time_filter_field`.
 * @example '2023-10-19T07:00:00Z'
 */
export const listmeetingsummariesQueryFromSchema = z.iso.datetime({ offset: true }).optional();

/**
 * The end date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format. The time field used for filtering is specified by `time_filter_field`.
 * @example '2023-10-20T07:00:00Z'
 */
export const listmeetingsummariesQueryToSchema = z.iso.datetime({ offset: true }).optional();

/**
 * Which summary time field to use to filter results by the `from` and `to` parameters.
 * @example 'summary_created_time'
 */
export const listmeetingsummariesQueryTimeFilterFieldSchema = z
	.enum(["summary_start_time", "summary_created_time"])
	.optional()
	.default("summary_start_time");

export const listmeetingsummariesStatus200Schema = z.object({
	/**
	 * The number of records returned with a single API call.
	 * @example 30
	 */
	page_size: z.int().max(300).optional().default(30),
	/**
	 * Use the next page token to paginate through a large set of results. The next page token returns whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The start date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format, used to retrieve the meeting summaries' creation date range.
	 * @example '2023-10-19T07:00:00Z'
	 */
	from: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The end date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format, used to retrieve the meeting summaries' creation date range.
	 * @example '2023-10-20T07:00:00Z'
	 */
	to: z.iso.datetime({ offset: true }).optional(),
	/**
	 * List of meeting summary objects.
	 */
	summaries: z
		.array(
			z.object({
				/**
				 * The ID of the user who is set as the meeting host.
				 * @example '30R7kT7bTIKSNUFEuH_Qlg'
				 */
				meeting_host_id: z.string().optional(),
				/**
				 * The meeting host's email address.
				 * @example 'jchill@example.com'
				 */
				meeting_host_email: z.email().optional(),
				/**
				 * Unique meeting ID. Each meeting instance generates its own meeting UUID. After a meeting ends, a new UUID is generated for the next instance of the meeting. Retrieve a list of UUIDs from past meeting instances using the [**List past meeting instances**](/docs/api-reference/zoom-api/methods#operation/pastMeetings) API. [Double encode](/docs/api/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a `/` or contains `//` in it.
				 *
				 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
				 */
				meeting_uuid: z.string().optional(),
				/**
				 * [Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-) - the meeting's unique identifier in **long** format, represented as int64 data type in JSON, also known as the meeting number.
				 * @example 97763643886
				 */
				meeting_id: z.int().optional(),
				/**
				 * Meeting topic.
				 * @example 'My Meeting'
				 */
				meeting_topic: z.string().optional(),
				/**
				 * The meeting's start date and time.
				 * @example '2019-07-15T23:24:52Z'
				 */
				meeting_start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The meeting's end date and time.
				 * @example '2020-07-15T23:30:19Z'
				 */
				meeting_end_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The summary's start date and time.
				 * @example '2019-07-15T23:24:52Z'
				 */
				summary_start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The summary's end date and time.
				 * @example '2020-07-15T23:30:19Z'
				 */
				summary_end_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The date and time when the meeting summary was created.
				 * @example '2019-07-15T23:24:52Z'
				 */
				summary_created_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The date and time when the meeting summary was last modified.
				 * @example '2020-07-15T23:30:19Z'
				 */
				summary_last_modified_time: z.iso.datetime({ offset: true }).optional(),
			}),
		)
		.optional(),
});

export const listmeetingsummariesStatus400Schema = z.unknown();

export const listmeetingsummariesStatus403Schema = z.unknown();

export const listmeetingsummariesStatus429Schema = z.unknown();

export const listmeetingsummariesResponseSchema = listmeetingsummariesStatus200Schema;

export const listmeetingsummariesErrorSchema = z.union([
	listmeetingsummariesStatus400Schema,
	listmeetingsummariesStatus403Schema,
	listmeetingsummariesStatus429Schema,
]);

export const listmeetingsummariesQuerySchema = z.object({
	page_size: listmeetingsummariesQueryPageSizeSchema,
	next_page_token: listmeetingsummariesQueryNextPageTokenSchema,
	from: listmeetingsummariesQueryFromSchema,
	to: listmeetingsummariesQueryToSchema,
	time_filter_field: listmeetingsummariesQueryTimeFilterFieldSchema,
});

/**
 * The meeting's universally unique ID (UUID). When you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the meeting UUID before making an API request.
 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
 */
export const getameetingsummaryPathMeetingIdSchema = z.string();

export const getameetingsummaryStatus200Schema = z.object({
	/**
	 * The ID of the user who is set as the meeting host.
	 * @example '30R7kT7bTIKSNUFEuH_Qlg'
	 */
	meeting_host_id: z.string().optional(),
	/**
	 * The meeting host's email address.
	 * @example 'jchill@example.com'
	 */
	meeting_host_email: z.email().optional(),
	/**
	 * The unique meeting ID.
	 *
	 * Each meeting instance generates its own meeting UUID. After a meeting ends, a new UUID is generated for the next instance of the meeting.
	 *
	 *  Use the [**List past meeting instances**](/docs/api-reference/zoom-api/methods#operation/pastMeetings) API to retrieve a list of UUIDs from past meeting instances. [Double encode](/docs/api/rest/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a `/` or contains `//` in it.
	 *
	 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
	 */
	meeting_uuid: z.string().optional(),
	/**
	 * [The meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-)
	 * The meeting's unique identifier in **long** format, represented as int64 data type in JSON. Also known as the meeting number.
	 * @example 97763643886
	 */
	meeting_id: z.int().optional(),
	/**
	 * The meeting topic.
	 * @example 'My Meeting'
	 */
	meeting_topic: z.string().optional(),
	/**
	 * The meeting's start date and time.
	 * @example '2019-07-15T23:24:52Z'
	 */
	meeting_start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The meeting's end date and time.
	 * @example '2020-07-15T23:30:19Z'
	 */
	meeting_end_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The summary's start date and time.
	 * @example '2019-07-15T23:24:52Z'
	 */
	summary_start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The summary's end date and time.
	 * @example '2020-07-15T23:30:19Z'
	 */
	summary_end_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The date and time when the meeting summary was created.
	 * @example '2019-07-15T23:24:52Z'
	 */
	summary_created_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The date and time when the meeting summary was last modified.
	 * @example '2020-07-15T23:30:19Z'
	 */
	summary_last_modified_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The user ID of the user who last modified the meeting summary.
	 * @example 'Lfi0BlBQTM-bbktE9BRUvA'
	 */
	summary_last_modified_user_id: z.string().optional(),
	/**
	 * The user email of the user who last modified the meeting summary.
	 * @example 'user@example.com'
	 */
	summary_last_modified_user_email: z.string().optional(),
	/**
	 * The summary title.
	 * @example 'Meeting summary for my meeting'
	 */
	summary_title: z.string().optional(),
	/**
	 * The summary overview.
	 * @deprecated
	 * @example 'Meeting overview'
	 */
	summary_overview: z.string().optional(),
	/**
	 * The summary content details.
	 * @deprecated
	 */
	summary_details: z
		.array(
			z.object({
				/**
				 * The summary label.
				 * @example 'Meeting overview'
				 */
				label: z.string().optional(),
				/**
				 * The summary content.
				 * @example 'Meeting overview'
				 */
				summary: z.string().optional(),
			}),
		)
		.optional(),
	/**
	 * The next steps.
	 * @deprecated
	 */
	next_steps: z.array(z.string()).optional(),
	/**
	 * The edited summary content.
	 * @deprecated
	 */
	edited_summary: z
		.object({
			/**
			 * The user edited summary overview.
			 * @example 'Meeting overview'
			 */
			summary_overview: z.string().optional(),
			/**
			 * The user edited summary details.
			 * @example 'Meeting overview'
			 */
			summary_details: z.string().optional(),
			/**
			 * The user edited next steps.
			 */
			next_steps: z.array(z.string()).optional(),
		})
		.optional(),
	/**
	 * The complete meeting summary in Markdown format. This unified field is used for all summaries. For compatibility, the legacy fields `summary_overview`, `summary_details`, `next_steps`, and `edited_summary` are still returned, but are deprecated and will not be supported in the future.
	 * @example '## Key takeaways\n- Mobile app performance issues are affecting user retention.\n- New onboarding flow received positive feedback from beta testers.\n- Need to prioritize accessibility improvements.\n- Customer support response time has improved by 25%.\n\n## Discussed topics\n### Mobile App Performance\nDiscussion of recent performance metrics and user complaints\n- **Details**\n    - Sarah (Product): Reports of app crashes increased 15% this month\n    - Mike (Engineering): Memory optimization needed in latest release\n    - Tom (QA): Identified memory leak in photo upload feature\n- **Conclusion**\n    - Implement performance monitoring tools\n    - Prioritize memory optimization in next sprint\n\n### Onboarding Flow\nReview of beta testing results for new user onboarding\n- **Details**\n    - Rachel (UX): 90% completion rate in beta testing\n    - David (Product): Positive feedback on simplified registration\n- **Conclusion**\n    - Ready for full rollout next month\n    - Need to monitor analytics post-launch\n\n### Accessibility Compliance\nDiscussion of current accessibility status and needed improvements\n- **Details**\n    - Lisa (Design): Screen reader compatibility issues identified\n    - John (Engineering): WCAG compliance at 80%\n- **Conclusion**\n    - Create accessibility improvement roadmap\n    - Schedule external audit\n\n## Challenges\n* Resource constraints for performance optimization\n* Integration testing environment stability issues\n* Lack of accessibility expertise in the team\n\n## Action items\n- **Sarah**\n  - Prepare performance monitoring implementation plan\n  - Schedule follow-up meeting with engineering team\n- **Mike**\n  - Investigate memory leak fix\n  - Document performance optimization guidelines\n- **Lisa**\n  - Create accessibility improvement proposal\n  - Research accessibility testing tools\n- **Rachel**\n  - Prepare onboarding analytics dashboard\n  - Document beta testing findings'
	 */
	summary_content: z.string().optional(),
	/**
	 * The URL to view the full summary document in Zoom Docs.
	 * @example 'https://docs.zoom.us/doc/1aBcDeFgHiJkLmNoPqRsTu'
	 */
	summary_doc_url: z.url().optional(),
});

export const getameetingsummaryStatus400Schema = z.unknown();

export const getameetingsummaryStatus403Schema = z.unknown();

export const getameetingsummaryStatus404Schema = z.unknown();

export const getameetingsummaryStatus429Schema = z.unknown();

export const getameetingsummaryResponseSchema = getameetingsummaryStatus200Schema;

export const getameetingsummaryErrorSchema = z.union([
	getameetingsummaryStatus400Schema,
	getameetingsummaryStatus403Schema,
	getameetingsummaryStatus404Schema,
	getameetingsummaryStatus429Schema,
]);

export const getameetingsummaryPathSchema = z.object({
	meetingId: getameetingsummaryPathMeetingIdSchema,
});

/**
 * The meeting's universally unique ID (UUID). When you provide a meeting UUID that begins with a `/` character or contains the `//` characters, you **must** double-encode the meeting UUID before making an API request.
 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
 */
export const deletemeetingorwebinarsummaryPathMeetingIdSchema = z.string();

export const deletemeetingorwebinarsummaryStatus204Schema = z.void();

export const deletemeetingorwebinarsummaryStatus400Schema = z.unknown();

export const deletemeetingorwebinarsummaryStatus403Schema = z.unknown();

export const deletemeetingorwebinarsummaryStatus404Schema = z.unknown();

export const deletemeetingorwebinarsummaryStatus429Schema = z.unknown();

export const deletemeetingorwebinarsummaryResponseSchema =
	deletemeetingorwebinarsummaryStatus204Schema;

export const deletemeetingorwebinarsummaryErrorSchema = z.union([
	deletemeetingorwebinarsummaryStatus400Schema,
	deletemeetingorwebinarsummaryStatus403Schema,
	deletemeetingorwebinarsummaryStatus404Schema,
	deletemeetingorwebinarsummaryStatus429Schema,
]);

export const deletemeetingorwebinarsummaryPathSchema = z.object({
	meetingId: deletemeetingorwebinarsummaryPathMeetingIdSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass [the `me` value](/docs/api/rest/using-zoom-apis/#the-me-keyword).
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const listUserMeetingSummariesPathUserIdSchema = z.string();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const listUserMeetingSummariesQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through a large set of results. The next page token returns whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const listUserMeetingSummariesQueryNextPageTokenSchema = z.string().optional();

/**
 * The start date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format. The time field used for filtering is specified by `time_filter_field`.
 * @example '2023-10-19T07:00:00Z'
 */
export const listUserMeetingSummariesQueryFromSchema = z.iso.datetime({ offset: true }).optional();

/**
 * The end date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format. The time field used for filtering is specified by `time_filter_field`.
 * @example '2023-10-20T07:00:00Z'
 */
export const listUserMeetingSummariesQueryToSchema = z.iso.datetime({ offset: true }).optional();

/**
 * Which summary time field to use to filter results by the `from` and `to` parameters.
 * @example 'summary_created_time'
 */
export const listUserMeetingSummariesQueryTimeFilterFieldSchema = z
	.enum(["summary_start_time", "summary_created_time"])
	.optional()
	.default("summary_start_time");

export const listUserMeetingSummariesStatus200Schema = z.object({
	/**
	 * The number of records returned with a single API call.
	 * @example 30
	 */
	page_size: z.int().max(300).optional().default(30),
	/**
	 * Use the next page token to paginate through a large set of results. The next page token returns whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The start date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format, used to retrieve the meeting summaries' creation date range.
	 * @example '2023-10-19T07:00:00Z'
	 */
	from: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The end date, in `yyyy-MM-dd'T'HH:mm:ss'Z'` UTC format, used to retrieve the meeting summaries' creation date range.
	 * @example '2023-10-20T07:00:00Z'
	 */
	to: z.iso.datetime({ offset: true }).optional(),
	/**
	 * List of meeting summary objects.
	 */
	summaries: z
		.array(
			z.object({
				/**
				 * The ID of the user who is set as the meeting host.
				 * @example '30R7kT7bTIKSNUFEuH_Qlg'
				 */
				meeting_host_id: z.string().optional(),
				/**
				 * The meeting host's email address.
				 * @example 'jchill@example.com'
				 */
				meeting_host_email: z.email().optional(),
				/**
				 * Unique meeting ID. Each meeting instance generates its own meeting UUID. After a meeting ends, a new UUID is generated for the next instance of the meeting. Retrieve a list of UUIDs from past meeting instances using the [**List past meeting instances**](/docs/api-reference/zoom-api/methods#operation/pastMeetings) API. [Double encode](/docs/api/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a `/` or contains `//` in it.
				 * @example 'aDYlohsHRtCd4ii1uC2+hA=='
				 */
				meeting_uuid: z.string().optional(),
				/**
				 * [Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-) - the meeting's unique identifier in **long** format, represented as int64 data type in JSON, also known as the meeting number.
				 * @example 97763643886
				 */
				meeting_id: z.int().optional(),
				/**
				 * The meeting topic.
				 * @example 'My Meeting'
				 */
				meeting_topic: z.string().optional(),
				/**
				 * The meeting's start date and time.
				 * @example '2019-07-15T23:24:52Z'
				 */
				meeting_start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The meeting's end date and time.
				 * @example '2020-07-15T23:30:19Z'
				 */
				meeting_end_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The summary's start date and time.
				 * @example '2019-07-15T23:24:52Z'
				 */
				summary_start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The summary's end date and time.
				 * @example '2020-07-15T23:30:19Z'
				 */
				summary_end_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The date and time when the meeting summary was created.
				 * @example '2019-07-15T23:24:52Z'
				 */
				summary_created_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The date and time when the meeting summary was last modified.
				 * @example '2020-07-15T23:30:19Z'
				 */
				summary_last_modified_time: z.iso.datetime({ offset: true }).optional(),
			}),
		)
		.optional(),
});

export const listUserMeetingSummariesStatus400Schema = z.unknown();

export const listUserMeetingSummariesStatus403Schema = z.unknown();

export const listUserMeetingSummariesStatus404Schema = z.unknown();

export const listUserMeetingSummariesStatus429Schema = z.unknown();

export const listUserMeetingSummariesResponseSchema = listUserMeetingSummariesStatus200Schema;

export const listUserMeetingSummariesErrorSchema = z.union([
	listUserMeetingSummariesStatus400Schema,
	listUserMeetingSummariesStatus403Schema,
	listUserMeetingSummariesStatus404Schema,
	listUserMeetingSummariesStatus429Schema,
]);

export const listUserMeetingSummariesPathSchema = z.object({
	userId: listUserMeetingSummariesPathUserIdSchema,
});

export const listUserMeetingSummariesQuerySchema = z.object({
	page_size: listUserMeetingSummariesQueryPageSizeSchema,
	next_page_token: listUserMeetingSummariesQueryNextPageTokenSchema,
	from: listUserMeetingSummariesQueryFromSchema,
	to: listUserMeetingSummariesQueryToSchema,
	time_filter_field: listUserMeetingSummariesQueryTimeFilterFieldSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long-format integer and **not** a simple integer. Meeting IDs can be more than 10 digits.
 * @example 85746065
 */
export const meetingSurveyGetPathMeetingIdSchema = z.int();

/**
 * Meeting Survey Object
 * Information about the meeting survey.
 */
export const meetingSurveyGetStatus200Schema = z.object({
	/**
	 * Information about the customized meeting survey.
	 */
	custom_survey: z
		.object({
			/**
			 * The custom survey's ID.
			 * @example 'survey_7f3c2a91'
			 */
			survey_id: z.string().optional(),
			/**
			 * The survey's title, up to 64 characters.
			 * @example 'Learn something new'
			 */
			title: z.string().max(64).optional(),
			/**
			 * Allow participants to anonymously answer survey questions.
			 *
			 *  This value defaults to `true`.
			 * @example false
			 */
			anonymous: z.boolean().optional().default(false),
			/**
			 * Whether to display the number in the question name.
			 *
			 *  This value defaults to `true`.
			 * @example false
			 */
			numbered_questions: z.boolean().optional().default(false),
			/**
			 * Whether to display the question type in the question name.
			 *
			 *  This value defaults to `false`.
			 * @example false
			 */
			show_question_type: z.boolean().optional().default(false),
			/**
			 * The survey's feedback, up to 320 characters.
			 *
			 *  This value defaults to `Thank you so much for taking the time to complete the survey. Your feedback really makes a difference.`.
			 * @example 'Thank you so much for taking the time to complete the survey. Your feedback really makes a difference.'
			 */
			feedback: z.string().max(320).optional(),
			/**
			 * Information about the meeting survey's questions.
			 */
			questions: z
				.array(
					z.object({
						/**
						 * The question's ID.
						 * @example 'question_2b6e4d80'
						 */
						question_id: z.string().max(64).optional(),
						/**
						 * The survey question, up to 420 characters.
						 * @example 'How useful was this meeting?'
						 */
						name: z.string().optional(),
						/**
						 * The survey's question and answer type.
						 * * `single` - Single choice.
						 * * `multiple` - Multiple choice.
						 * * `matching` - Matching.
						 * * `rank_order` - Rank order
						 * * `short_answer` - Short answer
						 * * `long_answer` - Long answer.
						 * * `fill_in_the_blank` - Fill in the blank
						 * * `rating_scale` - Rating scale.
						 * @example 'single'
						 */
						type: z
							.union([
								z.literal("single"),
								z.literal("multiple"),
								z.literal("matching"),
								z.literal("rank_order"),
								z.literal("short_answer"),
								z.literal("long_answer"),
								z.literal("fill_in_the_blank"),
								z.literal("rating_scale"),
							])
							.optional(),
						/**
						 * Whether participants must answer the question.
						 * * `true` - The participant must answer the question.
						 * * `false` - The participant does not need to answer the question.
						 *
						 *  This value defaults to `false`.
						 * @example false
						 */
						answer_required: z.boolean().optional().default(false),
						/**
						 * Whether to display the radio selection as a drop-down box.
						 * * `true` - Show as a drop-down box.
						 * * `false` - Do not show as a drop-down box.
						 *
						 *  This value defaults to `false`.
						 * @example false
						 */
						show_as_dropdown: z.boolean().optional().default(false),
						/**
						 * The survey question's available answers. This field requires a **minimum** of two answers.
						 *
						 * * For `single` and `multiple` questions, you can only provide a maximum of 50 answers.
						 * * For `matching` polls, you can only provide a maximum of 16 answers.
						 * * For `rank_order` polls, you can only provide a maximum of seven answers.
						 */
						answers: z.array(z.string().max(200)).min(2).optional(),
						/**
						 * Information about the prompt questions. This field only applies to `matching` and `rank_order` questions. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
						 */
						prompts: z
							.array(
								z.object({
									/**
									 * The question prompt's title.
									 * @example 'How are you?'
									 */
									prompt_question: z.string().max(200).optional(),
								}),
							)
							.min(2)
							.max(10)
							.optional(),
						/**
						 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` questions. You must provide at least a **one** character minimum value.
						 * @example 1
						 */
						answer_min_character: z.int().min(1).optional(),
						/**
						 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` questions.
						 * * For `short_answer` question, a maximum of 500 characters.
						 * * For `long_answer` question, a maximum of 2,000 characters.
						 * @example 200
						 */
						answer_max_character: z.int().optional(),
						/**
						 * The rating scale's minimum value. This value cannot be less than zero.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 1
						 */
						rating_min_value: z.int().min(0).optional(),
						/**
						 * The rating scale's maximum value, up to a maximum value of 10.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 4
						 */
						rating_max_value: z.int().max(10).optional(),
						/**
						 * The low score label used for the `rating_min_value` field, up to 50 characters.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 'Not likely'
						 */
						rating_min_label: z.string().max(50).optional(),
						/**
						 * The high score label used for the `rating_max_value` field, up to 50 characters.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 'Extremely Likely'
						 */
						rating_max_label: z.string().max(50).optional(),
					}),
				)
				.min(1)
				.max(100)
				.optional(),
		})
		.optional(),
	/**
	 * Whether the **Show in the browser when the meeting ends** option is enabled.
	 * * `true` - Enabled.
	 * * `false` - Disabled.
	 *
	 *  This value defaults to `true`.
	 * @example true
	 */
	show_in_the_browser: z.boolean().optional().default(true),
	/**
	 * The link to the third party meeting survey.
	 * @example 'https://example.com'
	 */
	third_party_survey: z.string().max(64).optional(),
});

export const meetingSurveyGetStatus400Schema = z.unknown();

export const meetingSurveyGetStatus404Schema = z.unknown();

export const meetingSurveyGetStatus429Schema = z.unknown();

export const meetingSurveyGetResponseSchema = meetingSurveyGetStatus200Schema;

export const meetingSurveyGetErrorSchema = z.union([
	meetingSurveyGetStatus400Schema,
	meetingSurveyGetStatus404Schema,
	meetingSurveyGetStatus429Schema,
]);

export const meetingSurveyGetPathSchema = z.object({
	meetingId: meetingSurveyGetPathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, you must store it as a long format integer and **not** an integer. Meeting IDs can exceed 10 digits.
 * @example 85746065
 */
export const meetingSurveyDeletePathMeetingIdSchema = z.int();

export const meetingSurveyDeleteStatus204Schema = z.void();

export const meetingSurveyDeleteStatus400Schema = z.unknown();

export const meetingSurveyDeleteStatus404Schema = z.unknown();

export const meetingSurveyDeleteStatus429Schema = z.unknown();

export const meetingSurveyDeleteResponseSchema = meetingSurveyDeleteStatus204Schema;

export const meetingSurveyDeleteErrorSchema = z.union([
	meetingSurveyDeleteStatus400Schema,
	meetingSurveyDeleteStatus404Schema,
	meetingSurveyDeleteStatus429Schema,
]);

export const meetingSurveyDeletePathSchema = z.object({
	meetingId: meetingSurveyDeletePathMeetingIdSchema,
});

/**
 * The meeting's ID.
 *  When storing this value in your database, store it as a long-format integer and **not** a simple integer. Meeting IDs can be over 10 digits.
 * @example 85746065
 */
export const meetingSurveyUpdatePathMeetingIdSchema = z.int();

export const meetingSurveyUpdateStatus204Schema = z.void();

export const meetingSurveyUpdateStatus400Schema = z.unknown();

export const meetingSurveyUpdateStatus404Schema = z.unknown();

export const meetingSurveyUpdateStatus429Schema = z.unknown();

export const meetingSurveyUpdateResponseSchema = meetingSurveyUpdateStatus204Schema;

export const meetingSurveyUpdateErrorSchema = z.union([
	meetingSurveyUpdateStatus400Schema,
	meetingSurveyUpdateStatus404Schema,
	meetingSurveyUpdateStatus429Schema,
]);

/**
 * Meeting Survey Object
 * Information about the meeting survey.
 */
export const meetingSurveyUpdateBodySchema = z
	.object({
		/**
		 * Information about the customized meeting survey.
		 */
		custom_survey: z
			.object({
				/**
				 * The survey's title, up to 64 characters.
				 * @example 'Learn something new'
				 */
				title: z.string().max(64).optional(),
				/**
				 * Allow participants to anonymously answer survey questions.
				 *
				 *  This value defaults to `true`.
				 * @example false
				 */
				anonymous: z.boolean().optional().default(false),
				/**
				 * Whether to display the number in the question name.
				 *
				 *  This value defaults to `true`.
				 * @example false
				 */
				numbered_questions: z.boolean().optional().default(false),
				/**
				 * Whether to display the question type in the question name.
				 *
				 *  This value defaults to `false`.
				 * @example false
				 */
				show_question_type: z.boolean().optional().default(false),
				/**
				 * The survey's feedback, up to 320 characters.
				 *
				 *  This value defaults to `Thank you so much for taking the time to complete the survey. Your feedback really makes a difference.`.
				 * @example 'Thank you so much for taking the time to complete the survey. Your feedback really makes a difference.'
				 */
				feedback: z.string().max(320).optional(),
				/**
				 * Information about the meeting survey's questions.
				 */
				questions: z
					.array(
						z.object({
							/**
							 * The question ID returned by [Get a meeting survey](/docs/api-reference/zoom-api/methods#operation/meetingSurveyGet). Include this value to retain the existing question ID when updating a survey. If omitted or empty, an ID is generated automatically. Non-empty IDs must be unique within the request.
							 * @example 'question_2b6e4d80'
							 */
							question_id: z.string().max(64).optional(),
							/**
							 * The survey question, up to 420 characters.
							 * @example 'How useful was this meeting?'
							 */
							name: z.string().optional(),
							/**
							 * The survey's question and answer type.
							 * * `single` - Single choice.
							 * * `multiple` - Multiple choice.
							 * * `matching` - Matching.
							 * * `rank_order` - Rank order
							 * * `short_answer` - Short answer
							 * * `long_answer` - Long answer.
							 * * `fill_in_the_blank` - Fill in the blank
							 * * `rating_scale` - Rating scale.
							 * @example 'single'
							 */
							type: z
								.union([
									z.literal("single"),
									z.literal("multiple"),
									z.literal("matching"),
									z.literal("rank_order"),
									z.literal("short_answer"),
									z.literal("long_answer"),
									z.literal("fill_in_the_blank"),
									z.literal("rating_scale"),
								])
								.optional(),
							/**
							 * Whether participants must answer the question.
							 * * `true` - The participant must answer the question.
							 * * `false` - The participant does not need to answer the question.
							 *
							 *  This value defaults to `false`.
							 * @example false
							 */
							answer_required: z.boolean().optional().default(false),
							/**
							 * Whether to display the radio selection as a drop-down box.
							 * * `true` - Show as a drop-down box.
							 * * `false` - Do not show as a drop-down box.
							 *
							 *  This value defaults to `false`.
							 * @example false
							 */
							show_as_dropdown: z.boolean().optional().default(false),
							/**
							 * The survey question's available answers. This field requires a **minimum** of two answers.
							 *
							 * * For `single` and `multiple` questions, you can only provide a maximum of 50 answers.
							 * * For `matching` polls, you can only provide a maximum of 16 answers.
							 * * For `rank_order` polls, you can only provide a maximum of seven answers.
							 */
							answers: z.array(z.string().max(200)).min(2).optional(),
							/**
							 * Information about the prompt questions. This field only applies to `matching` and `rank_order` questions. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
							 */
							prompts: z
								.array(
									z.object({
										/**
										 * The question prompt's title.
										 * @example 'How are you?'
										 */
										prompt_question: z.string().max(200).optional(),
									}),
								)
								.min(2)
								.max(10)
								.optional(),
							/**
							 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` questions. You must provide at least a **one** character minimum value.
							 * @example 1
							 */
							answer_min_character: z.int().min(1).optional(),
							/**
							 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` questions.
							 * * For `short_answer` question, a maximum of 500 characters.
							 * * For `long_answer` question, a maximum of 2,000 characters.
							 * @example 200
							 */
							answer_max_character: z.int().optional(),
							/**
							 * The rating scale's minimum value. This value cannot be less than zero.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 1
							 */
							rating_min_value: z.int().min(0).optional(),
							/**
							 * The rating scale's maximum value, up to a maximum value of 10.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 4
							 */
							rating_max_value: z.int().max(10).optional(),
							/**
							 * The low score label used for the `rating_min_value` field, up to 50 characters.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 'Not likely'
							 */
							rating_min_label: z.string().max(50).optional(),
							/**
							 * The high score label used for the `rating_max_value` field, up to 50 characters.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 'Extremely Likely'
							 */
							rating_max_label: z.string().max(50).optional(),
						}),
					)
					.min(1)
					.max(100)
					.optional(),
			})
			.optional(),
		/**
		 * Whether the **Show in the browser when the meeting ends** option is enabled.
		 * * `true` - Enabled.
		 * * `false` - Disabled.
		 *
		 *  This value defaults to `true`.
		 * @example true
		 */
		show_in_the_browser: z.boolean().optional().default(true),
		/**
		 * The link to the third party meeting survey.
		 * @example 'https://example.com'
		 */
		third_party_survey: z.string().max(64).optional(),
	})
	.optional();

export const meetingSurveyUpdatePathSchema = z.object({
	meetingId: meetingSurveyUpdatePathMeetingIdSchema,
});

export const tspStatus200Schema = z.object({
	/**
	 * Control restriction on account users adding a TSP number outside of account's dial in numbers.
	 * @example false
	 */
	dial_in_number_unrestricted: z.boolean().optional(),
	/**
	 * List of dial in numbers.
	 */
	dial_in_numbers: z
		.array(
			z.object({
				/**
				 * Country code.
				 * @example '1'
				 */
				code: z.string().optional(),
				/**
				 * Dial-in number. Length is less than 16.
				 * @example '+1 1000200200'
				 */
				number: z.string().max(16).optional(),
				/**
				 * Dial-in number type.
				 * @example 'toll'
				 */
				type: z.string().optional(),
			}),
		)
		.optional(),
	/**
	 * Enable Telephony Service Provider for account users.
	 * @example true
	 */
	enable: z.boolean().optional(),
	/**
	 * For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.
	 * @example true
	 */
	master_account_setting_extended: z.boolean().optional(),
	/**
	 * Control restriction on account users being able to modify their TSP credentials.
	 * @example true
	 */
	modify_credential_forbidden: z.boolean().optional(),
	/**
	 * Telephony bridge zone
	 * @example 'US_TSP_TB'
	 */
	tsp_bridge: z.enum(["US_TSP_TB", "EU_TSP_TB"]).optional(),
	/**
	 * Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.
	 * @example true
	 */
	tsp_enabled: z.boolean().optional(),
	/**
	 * Telephony service provider.
	 * @example 'someprovidername'
	 */
	tsp_provider: z.string().optional(),
});

export const tspStatus429Schema = z.unknown();

export const tspResponseSchema = tspStatus200Schema;

export const tspErrorSchema = tspStatus429Schema;

export const tspUpdateStatus204Schema = z.void();

export const tspUpdateStatus400Schema = z.unknown();

export const tspUpdateStatus429Schema = z.unknown();

export const tspUpdateResponseSchema = tspUpdateStatus204Schema;

export const tspUpdateErrorSchema = z.union([tspUpdateStatus400Schema, tspUpdateStatus429Schema]);

/**
 * TSP Account
 */
export const tspUpdateBodySchema = z
	.object({
		/**
		 * Control restriction on account users adding a TSP number outside of account's dial in numbers.
		 * @example true
		 */
		dial_in_number_unrestricted: z.boolean().optional(),
		/**
		 * Enable 3rd party audio conferencing for account users
		 * @example true
		 */
		enable: z.boolean().optional(),
		/**
		 * For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.
		 * @example true
		 */
		master_account_setting_extended: z.boolean().optional(),
		/**
		 * Control restriction on account users being able to modify their TSP credentials.
		 * @example true
		 */
		modify_credential_forbidden: z.boolean().optional(),
		/**
		 * Telephony bridge
		 * @example 'US_TSP_TB'
		 */
		tsp_bridge: z.enum(["US_TSP_TB", "EU_TSP_TB"]).optional(),
		/**
		 * Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.
		 * @example true
		 */
		tsp_enabled: z.boolean().optional(),
		/**
		 * 3rd party audio conferencing provider
		 * @example 'someprovidername'
		 */
		tsp_provider: z.string().optional(),
	})
	.optional();

/**
 * The user ID or email address of the user. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const userTSPsPathUserIdSchema = z.string();

export const userTSPsStatus200Schema = z.object({
	/**
	 * List of the user's TSP accounts.
	 */
	tsp_accounts: z
		.array(
			z.object({
				/**
				 * Conference code: numeric value, length is less than 16.
				 * @example '0125'
				 */
				conference_code: z.string().min(1).max(16),
				/**
				 * List of dial in numbers.
				 */
				dial_in_numbers: z
					.array(
						z.object({
							/**
							 * Country code.
							 * @example '1'
							 */
							code: z.string().max(6).optional(),
							/**
							 * Country label, if passed, will display in place of code.
							 * @example 'America'
							 */
							country_label: z.string().max(10).optional(),
							/**
							 * Dial-in number. Length is less than 16.
							 * @example '+1 1000200200'
							 */
							number: z.string().min(1).max(16).optional(),
							/**
							 * Dial-in number types.
							 *  `toll` - Toll number.
							 *  `tollfree` - Toll free number.
							 *
							 * `media_link` - Media link.
							 * @example 'toll'
							 */
							type: z
								.union([z.literal("toll"), z.literal("tollfree"), z.literal("media_link")])
								.optional(),
						}),
					)
					.optional(),
				/**
				 * The TSP account's ID.
				 * @example '1'
				 */
				id: z.enum(["1", "2"]).optional(),
				/**
				 * Leader PIN. Mumeric value, length is less than 16.
				 * @example '11189898'
				 */
				leader_pin: z.string().min(1).max(16),
				/**
				 * Telephony bridge
				 *
				 * @example 'US_TSP_TB'
				 */
				tsp_bridge: z.enum(["US_TSP_TB", "EU_TSP_TB"]).optional(),
			}),
		)
		.optional(),
});

export const userTSPsStatus400Schema = z.unknown();

export const userTSPsStatus404Schema = z.unknown();

export const userTSPsStatus429Schema = z.unknown();

export const userTSPsResponseSchema = userTSPsStatus200Schema;

export const userTSPsErrorSchema = z.union([
	userTSPsStatus400Schema,
	userTSPsStatus404Schema,
	userTSPsStatus429Schema,
]);

export const userTSPsPathSchema = z.object({
	userId: userTSPsPathUserIdSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const userTSPCreatePathUserIdSchema = z.string();

export const userTSPCreateStatus201Schema = z
	.object({
		/**
		 * The ID of the TSP account.
		 * @example '1'
		 */
		id: z.string().optional(),
	})
	.extend({
		/**
		 * Conference code: numeric value, length is less than 16.
		 * @example '0125'
		 */
		conference_code: z.string().min(1).max(16),
		/**
		 * List of dial in numbers.
		 */
		dial_in_numbers: z
			.array(
				z.object({
					/**
					 * Country code.
					 * @example '1'
					 */
					code: z.string().max(6).optional(),
					/**
					 * Country Label, if passed, will display in place of code.
					 * @example 'America'
					 */
					country_label: z.string().max(10).optional(),
					/**
					 * Dial-in number: length is less than 16.
					 * @example '+1 1000200200'
					 */
					number: z.string().min(1).max(16).optional(),
					/**
					 * Dial-in number types:
					 *  `toll` - Toll number.
					 *  `tollfree` -Toll free number.
					 *
					 * `media_link` - Media link.
					 * @example 'toll'
					 */
					type: z
						.union([z.literal("toll"), z.literal("tollfree"), z.literal("media_link")])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * Leader PIN: numeric value, length is less than 16.
		 * @example 'US_TSP_TB'
		 */
		leader_pin: z.string().min(1).max(16),
		/**
		 * Telephony bridge
		 * @example 'US_TSP_TB'
		 */
		tsp_bridge: z.enum(["US_TSP_TB", "EU_TSP_TB"]).optional(),
	});

export const userTSPCreateStatus400Schema = z.unknown();

export const userTSPCreateStatus404Schema = z.unknown();

export const userTSPCreateStatus429Schema = z.unknown();

export const userTSPCreateResponseSchema = userTSPCreateStatus201Schema;

export const userTSPCreateErrorSchema = z.union([
	userTSPCreateStatus400Schema,
	userTSPCreateStatus404Schema,
	userTSPCreateStatus429Schema,
]);

/**
 * TSP Accounts List
 * List of TSP accounts.
 */
export const userTSPCreateBodySchema = z
	.object({
		/**
		 * Conference code. A numeric value, with a length less than 16.
		 * @example '0125'
		 */
		conference_code: z.string().min(1).max(16),
		/**
		 * List of dial in numbers.
		 */
		dial_in_numbers: z
			.array(
				z.object({
					/**
					 * Country code.
					 * @example '1'
					 */
					code: z.string().max(6).optional(),
					/**
					 * Country Label, if passed, will display in place of code.
					 * @example 'America'
					 */
					country_label: z.string().max(10).optional(),
					/**
					 * Dial-in number: length is less than 16.
					 * @example '+1 1000200200'
					 */
					number: z.string().min(1).max(16).optional(),
					/**
					 * Dial-in number types:
					 *  `toll` - Toll number.
					 *  `tollfree` -Toll free number.
					 *
					 * `media_link` - Media link.
					 * @example 'toll'
					 */
					type: z
						.union([z.literal("toll"), z.literal("tollfree"), z.literal("media_link")])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * Leader PIN: numeric value, length is less than 16.
		 * @example 'US_TSP_TB'
		 */
		leader_pin: z.string().min(1).max(16),
		/**
		 * Telephony bridge
		 * @example 'US_TSP_TB'
		 */
		tsp_bridge: z.enum(["US_TSP_TB", "EU_TSP_TB"]).optional(),
	})
	.optional();

export const userTSPCreatePathSchema = z.object({
	userId: userTSPCreatePathUserIdSchema,
});

/**
 * The user's user ID or email address.
 * @example '6dfgdfgdg444447b0egga'
 */
export const tspUrlUpdatePathUserIdSchema = z.string();

export const tspUrlUpdateStatus204Schema = z.void();

export const tspUrlUpdateStatus400Schema = z.unknown();

export const tspUrlUpdateStatus404Schema = z.unknown();

export const tspUrlUpdateStatus429Schema = z.unknown();

export const tspUrlUpdateResponseSchema = tspUrlUpdateStatus204Schema;

export const tspUrlUpdateErrorSchema = z.union([
	tspUrlUpdateStatus400Schema,
	tspUrlUpdateStatus404Schema,
	tspUrlUpdateStatus429Schema,
]);

/**
 * TSP Global Dial-In URL Setting
 * The user's global dial-in URL.
 */
export const tspUrlUpdateBodySchema = z
	.object({
		/**
		 * The global dial-in URL for a TSP enabled account. The URL must be valid, with a maximum length of 512 characters.
		 * @example 'https://example.com'
		 */
		audio_url: z.string().max(512).optional(),
	})
	.optional();

export const tspUrlUpdatePathSchema = z.object({
	userId: tspUrlUpdatePathUserIdSchema,
});

/**
 * The user ID or email address of the user. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const userTSPPathUserIdSchema = z.string();

/**
 * TSP account ID.
 * @example '1'
 */
export const userTSPPathTspIdSchema = z.enum(["1", "2"]);

/**
 * TSP Account
 * TSP account of the user.
 */
export const userTSPStatus200Schema = z.object({
	/**
	 * Conference code: numeric value, length is less than 16.
	 * @example '0125'
	 */
	conference_code: z.string().min(1).max(16),
	/**
	 * List of dial in numbers.
	 */
	dial_in_numbers: z
		.array(
			z.object({
				/**
				 * Country code.
				 * @example '1'
				 */
				code: z.string().max(6).optional(),
				/**
				 * Country Label, if passed, will display in place of code.
				 * @example 'America'
				 */
				country_label: z.string().max(10).optional(),
				/**
				 * Dial-in number: length is less than 16.
				 * @example '+1 1000200200'
				 */
				number: z.string().min(1).max(16).optional(),
				/**
				 * Dial-in number types:
				 *  `toll` - Toll number.
				 *  `tollfree` -Toll free number.
				 *   `media_link` - Media link phone number. This is used for PSTN integration instead of a paid bridge number.
				 * @example 'toll'
				 */
				type: z
					.union([z.literal("toll"), z.literal("tollfree"), z.literal("media_link")])
					.optional(),
			}),
		)
		.optional(),
	/**
	 * The TSP account's ID.
	 * @example '1'
	 */
	id: z.string().optional(),
	/**
	 * Leader PIN. A numeric value, with a length of less than 16.
	 * @example '11189898'
	 */
	leader_pin: z.string().min(1).max(16),
	/**
	 * Telephony bridge
	 * @example 'US_TSP_TB'
	 */
	tsp_bridge: z.enum(["US_TSP_TB", "EU_TSP_TB"]).optional(),
});

export const userTSPStatus400Schema = z.unknown();

export const userTSPStatus404Schema = z.unknown();

export const userTSPStatus429Schema = z.unknown();

export const userTSPResponseSchema = userTSPStatus200Schema;

export const userTSPErrorSchema = z.union([
	userTSPStatus400Schema,
	userTSPStatus404Schema,
	userTSPStatus429Schema,
]);

export const userTSPPathSchema = z.object({
	userId: userTSPPathUserIdSchema,
	tspId: userTSPPathTspIdSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const userTSPDeletePathUserIdSchema = z.string();

/**
 * TSP account ID.
 * @example '1'
 */
export const userTSPDeletePathTspIdSchema = z.enum(["1", "2"]);

export const userTSPDeleteStatus204Schema = z.void();

export const userTSPDeleteStatus400Schema = z.unknown();

export const userTSPDeleteStatus404Schema = z.unknown();

export const userTSPDeleteStatus429Schema = z.unknown();

export const userTSPDeleteResponseSchema = userTSPDeleteStatus204Schema;

export const userTSPDeleteErrorSchema = z.union([
	userTSPDeleteStatus400Schema,
	userTSPDeleteStatus404Schema,
	userTSPDeleteStatus429Schema,
]);

export const userTSPDeletePathSchema = z.object({
	userId: userTSPDeletePathUserIdSchema,
	tspId: userTSPDeletePathTspIdSchema,
});

/**
 * The user ID or email address of the user. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const userTSPUpdatePathUserIdSchema = z.string();

/**
 * TSP account ID.
 * @example '1'
 */
export const userTSPUpdatePathTspIdSchema = z.enum(["1", "2"]);

export const userTSPUpdateStatus204Schema = z.void();

export const userTSPUpdateStatus400Schema = z.unknown();

export const userTSPUpdateStatus404Schema = z.unknown();

export const userTSPUpdateStatus429Schema = z.unknown();

export const userTSPUpdateResponseSchema = userTSPUpdateStatus204Schema;

export const userTSPUpdateErrorSchema = z.union([
	userTSPUpdateStatus400Schema,
	userTSPUpdateStatus404Schema,
	userTSPUpdateStatus429Schema,
]);

/**
 * TSP Account
 * TSP account.
 */
export const userTSPUpdateBodySchema = z
	.object({
		/**
		 * Conference code. Numeric value. Length is less than 16.
		 * @example '0125'
		 */
		conference_code: z.string().min(1).max(16),
		/**
		 * List of dial in numbers.
		 */
		dial_in_numbers: z
			.array(
				z.object({
					/**
					 * Country code.
					 * @example '1'
					 */
					code: z.string().max(6).optional(),
					/**
					 * Country label, if passed, will display in place of code.
					 * @example 'America'
					 */
					country_label: z.string().max(10).optional(),
					/**
					 * Dial-in number. Length is less than 16.
					 * @example '+1 1000200200'
					 */
					number: z.string().min(1).max(16).optional(),
					/**
					 * Dial-in number types.
					 *  `toll` - Toll number.
					 *  `tollfree` -Toll free number.
					 *  `media_link` - Media Link Phone Number. It is used for PSTN integration instead of paid bridge number.
					 * @example 'toll'
					 */
					type: z
						.union([z.literal("toll"), z.literal("tollfree"), z.literal("media_link")])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * Leader PIN. Numeric value. Length is less than 16.
		 * @example '11189898'
		 */
		leader_pin: z.string().min(1).max(16),
		/**
		 * Telephony bridge.
		 * @example 'US_TSP_TB'
		 */
		tsp_bridge: z.enum(["US_TSP_TB", "EU_TSP_TB"]).optional(),
	})
	.optional();

export const userTSPUpdatePathSchema = z.object({
	userId: userTSPUpdatePathUserIdSchema,
	tspId: userTSPUpdatePathTspIdSchema,
});

/**
 * The user ID retrievable from the [List users](/api-reference/zoom-api/methods#operation/users) API.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const listMeetingTemplatesPathUserIdSchema = z.string();

export const listMeetingTemplatesStatus200Schema = z.object({
	templates: z
		.array(
			z.object({
				/**
				 * The template ID.
				 * @example 'AdxbhxCzKgSiWAw'
				 */
				id: z.string().optional(),
				/**
				 * The template name.
				 * @example 'My meeting template'
				 */
				name: z.string().optional(),
				/**
				 * The template type:
				 *
				 * `1`: Meeting template
				 *
				 * `2`: Admin meeting template
				 * @example 1
				 */
				type: z.int().optional(),
			}),
		)
		.optional(),
	/**
	 * Total records found for this request.
	 * @example 1
	 */
	total_records: z.int().optional(),
});

export const listMeetingTemplatesStatus400Schema = z.unknown();

export const listMeetingTemplatesStatus404Schema = z.unknown();

export const listMeetingTemplatesStatus429Schema = z.unknown();

export const listMeetingTemplatesResponseSchema = listMeetingTemplatesStatus200Schema;

export const listMeetingTemplatesErrorSchema = z.union([
	listMeetingTemplatesStatus400Schema,
	listMeetingTemplatesStatus404Schema,
	listMeetingTemplatesStatus429Schema,
]);

export const listMeetingTemplatesPathSchema = z.object({
	userId: listMeetingTemplatesPathUserIdSchema,
});

/**
 * The user ID retrievable from the [List users](/docs/api/rest/reference/user/methods/#operation/users) API.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const meetingTemplateCreatePathUserIdSchema = z.string();

export const meetingTemplateCreateStatus201Schema = z.object({
	/**
	 * The template ID.
	 * @example 'AdxbhxCzKgSiWAw'
	 */
	id: z.string().optional(),
	/**
	 * The template name.
	 * @example 'My Meeting Template'
	 */
	name: z.string().optional(),
});

export const meetingTemplateCreateStatus400Schema = z.unknown();

export const meetingTemplateCreateStatus404Schema = z.unknown();

export const meetingTemplateCreateStatus429Schema = z.unknown();

export const meetingTemplateCreateResponseSchema = meetingTemplateCreateStatus201Schema;

export const meetingTemplateCreateErrorSchema = z.union([
	meetingTemplateCreateStatus400Schema,
	meetingTemplateCreateStatus404Schema,
	meetingTemplateCreateStatus429Schema,
]);

export const meetingTemplateCreateBodySchema = z
	.object({
		/**
		 * The meeting ID - the meeting number in long (int64) format.
		 * @example 96172769962
		 */
		meeting_id: z.int().optional(),
		/**
		 * The template name.
		 * @example 'My Meeting Template'
		 */
		name: z.string().optional(),
		/**
		 * If the field is set to `true`, the recurrence meeting template will be saved as the scheduled meeting.
		 * @example false
		 */
		save_recurrence: z.boolean().optional().default(false),
		/**
		 * Overwrite an existing meeting template if the template is created from same existing meeting.
		 * @example false
		 */
		overwrite: z.boolean().optional().default(false),
	})
	.optional();

export const meetingTemplateCreatePathSchema = z.object({
	userId: meetingTemplateCreatePathUserIdSchema,
});

/**
 * Tracking field list.
 */
export const trackingfieldListStatus200Schema = z.object({
	/**
	 * The number of all records available across pages.
	 * @example 1
	 */
	total_records: z.int().optional(),
	/**
	 * Array of tracking fields.
	 */
	tracking_fields: z
		.array(
			z.object({
				/**
				 * Tracking field's ID.
				 * @example 'a32CJji-weJ92'
				 */
				id: z.string().optional(),
				/**
				 * Label or name for the tracking field.
				 * @example 'field1'
				 */
				field: z.string().optional(),
				/**
				 * Array of recommended values
				 */
				recommended_values: z.array(z.string()).optional(),
				/**
				 * Tracking field required.
				 * @example false
				 */
				required: z.boolean().optional(),
				/**
				 * Tracking field visible.
				 * @example true
				 */
				visible: z.boolean().optional(),
			}),
		)
		.optional(),
});

export const trackingfieldListStatus429Schema = z.unknown();

export const trackingfieldListResponseSchema = trackingfieldListStatus200Schema;

export const trackingfieldListErrorSchema = trackingfieldListStatus429Schema;

export const trackingfieldCreateStatus201Schema = z
	.object({
		/**
		 * Tracking Field ID
		 * @example 'a32CJji-weJ92'
		 */
		id: z.string().optional(),
	})
	.extend({
		/**
		 * Label/ Name for the tracking field.
		 * @example 'field1'
		 */
		field: z.string().optional(),
		/**
		 * Array of recommended values
		 */
		recommended_values: z.array(z.string()).optional(),
		/**
		 * Tracking Field Required
		 * @example false
		 */
		required: z.boolean().optional(),
		/**
		 * Tracking Field Visible
		 * @example true
		 */
		visible: z.boolean().optional(),
	});

export const trackingfieldCreateStatus429Schema = z.unknown();

export const trackingfieldCreateResponseSchema = trackingfieldCreateStatus201Schema;

export const trackingfieldCreateErrorSchema = trackingfieldCreateStatus429Schema;

/**
 * Tracking Field
 * Tracking Field
 */
export const trackingfieldCreateBodySchema = z
	.object({
		/**
		 * Label/ Name for the tracking field.
		 * @example 'field1'
		 */
		field: z.string().optional(),
		/**
		 * Array of recommended values
		 */
		recommended_values: z.array(z.string()).optional(),
		/**
		 * Tracking Field Required
		 * @example false
		 */
		required: z.boolean().optional(),
		/**
		 * Tracking Field Visible
		 * @example true
		 */
		visible: z.boolean().optional(),
	})
	.optional();

/**
 * The tracking field ID.
 * @example 'a32CJji-weJ92'
 */
export const trackingfieldGetPathFieldIdSchema = z.string();

/**
 * Tracking field
 * Tracking field
 */
export const trackingfieldGetStatus200Schema = z.object({
	/**
	 * Tracking field ID.
	 * @example 'a32CJji-weJ92'
	 */
	id: z.string().optional(),
	/**
	 * Label or name for the tracking field.
	 * @example 'field1'
	 */
	field: z.string().optional(),
	/**
	 * Array of recommended values.
	 */
	recommended_values: z.array(z.string()).optional(),
	/**
	 * Tracking field required.
	 * @example false
	 */
	required: z.boolean().optional(),
	/**
	 * Tracking field visible.
	 * @example true
	 */
	visible: z.boolean().optional(),
});

export const trackingfieldGetStatus404Schema = z.unknown();

export const trackingfieldGetStatus429Schema = z.unknown();

export const trackingfieldGetResponseSchema = trackingfieldGetStatus200Schema;

export const trackingfieldGetErrorSchema = z.union([
	trackingfieldGetStatus404Schema,
	trackingfieldGetStatus429Schema,
]);

export const trackingfieldGetPathSchema = z.object({
	fieldId: trackingfieldGetPathFieldIdSchema,
});

/**
 * The tracking field ID.
 * @example 'a32CJji-weJ92'
 */
export const trackingfieldDeletePathFieldIdSchema = z.string();

export const trackingfieldDeleteStatus204Schema = z.void();

export const trackingfieldDeleteStatus404Schema = z.unknown();

export const trackingfieldDeleteStatus429Schema = z.unknown();

export const trackingfieldDeleteResponseSchema = trackingfieldDeleteStatus204Schema;

export const trackingfieldDeleteErrorSchema = z.union([
	trackingfieldDeleteStatus404Schema,
	trackingfieldDeleteStatus429Schema,
]);

export const trackingfieldDeletePathSchema = z.object({
	fieldId: trackingfieldDeletePathFieldIdSchema,
});

/**
 * The tracking field ID.
 * @example 'a32CJji-weJ92'
 */
export const trackingfieldUpdatePathFieldIdSchema = z.string();

export const trackingfieldUpdateStatus204Schema = z.void();

export const trackingfieldUpdateStatus400Schema = z.unknown();

export const trackingfieldUpdateStatus404Schema = z.unknown();

export const trackingfieldUpdateStatus429Schema = z.unknown();

export const trackingfieldUpdateResponseSchema = trackingfieldUpdateStatus204Schema;

export const trackingfieldUpdateErrorSchema = z.union([
	trackingfieldUpdateStatus400Schema,
	trackingfieldUpdateStatus404Schema,
	trackingfieldUpdateStatus429Schema,
]);

/**
 * Tracking field
 * Tracking field
 */
export const trackingfieldUpdateBodySchema = z
	.object({
		/**
		 * Label or name for the tracking field.
		 * @example 'field1'
		 */
		field: z.string().optional(),
		/**
		 * Array of recommended values.
		 */
		recommended_values: z.array(z.string()).optional(),
		/**
		 * Tracking field required.
		 * @example false
		 */
		required: z.boolean().optional(),
		/**
		 * Tracking field visible.
		 * @example true
		 */
		visible: z.boolean().optional(),
	})
	.optional();

export const trackingfieldUpdatePathSchema = z.object({
	fieldId: trackingfieldUpdatePathFieldIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const deleteWebinarChatMessageByIdPathWebinarIdSchema = z.int();

/**
 * The live webinar chat message's unique identifier (UUID), in base64-encoded format.
 * @example 'MS17MDQ5NjE4QjYtRjk4Ny00REEwLUFBQUItMTg3QTY0RjU2MzhFfQ=='
 */
export const deleteWebinarChatMessageByIdPathMessageIdSchema = z.string();

/**
 * The live webinar chat file's universally unique identifier (UUID), in base64-encoded format. Separate multiple values with commas.
 * @example 'MS17RDk0QTY3QUQtQkFGQy04QTJFLTI2RUEtNkYxQjRBRTU1MTk5fQ==,MS17NDQ0OEU5MjMtM0JFOS1CMDA1LTQ0NDAtQjdGOTU0Rjk5MTkyfQ=='
 */
export const deleteWebinarChatMessageByIdQueryFileIdsSchema = z.string().optional();

export const deleteWebinarChatMessageByIdStatus204Schema = z.void();

export const deleteWebinarChatMessageByIdStatus400Schema = z.unknown();

export const deleteWebinarChatMessageByIdStatus404Schema = z.unknown();

export const deleteWebinarChatMessageByIdStatus429Schema = z.unknown();

export const deleteWebinarChatMessageByIdResponseSchema =
	deleteWebinarChatMessageByIdStatus204Schema;

export const deleteWebinarChatMessageByIdErrorSchema = z.union([
	deleteWebinarChatMessageByIdStatus400Schema,
	deleteWebinarChatMessageByIdStatus404Schema,
	deleteWebinarChatMessageByIdStatus429Schema,
]);

export const deleteWebinarChatMessageByIdPathSchema = z.object({
	webinarId: deleteWebinarChatMessageByIdPathWebinarIdSchema,
	messageId: deleteWebinarChatMessageByIdPathMessageIdSchema,
});

export const deleteWebinarChatMessageByIdQuerySchema = z.object({
	file_ids: deleteWebinarChatMessageByIdQueryFileIdsSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API will return a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#meeting-id-and-uuid) the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const webinarAbsenteesPathWebinarIdSchema = z.string();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const webinarAbsenteesQueryOccurrenceIdSchema = z.string().optional();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const webinarAbsenteesQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const webinarAbsenteesQueryNextPageTokenSchema = z.string().optional();

/**
 * Registration List
 * List of users.
 */
export const webinarAbsenteesStatus200Schema = z
	.object({
		/**
		 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
		 * @example 'w7587w4eiyfsudgf'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * **Deprecated.** This field is deprecated. We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
		 * @deprecated
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 20
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * List of registrant objects.
		 */
		registrants: z
			.array(
				z
					.object({
						/**
						 * Registrant ID.
						 * @example '9tboDiHUQAeOnbmudzWa5g'
						 */
						id: z.string().optional(),
					})
					.extend({
						/**
						 * The registrant's address.
						 * @example '1800 Amphibious Blvd.'
						 */
						address: z.string().optional(),
						/**
						 * The registrant's city.
						 * @example 'Mountain View'
						 */
						city: z.string().optional(),
						/**
						 * The registrant's questions and comments.
						 * @example 'Looking forward to the discussion.'
						 */
						comments: z.string().optional(),
						/**
						 * The registrant's two-letter ISO [country code](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#countries).
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Information about custom questions.
						 */
						custom_questions: z
							.array(
								z.object({
									/**
									 * The title of the custom question.
									 * @example 'What do you hope to learn from this?'
									 */
									title: z.string().optional(),
									/**
									 * The custom question's response value. This has a limit of 128 characters.
									 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
									 */
									value: z.string().max(128).optional(),
								}),
							)
							.optional(),
						/**
						 * The registrant's email address. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
						 * @example 'jchill@example.com'
						 */
						email: z.email().max(128),
						/**
						 * The registrant's first name.
						 * @example 'Jill'
						 */
						first_name: z.string().max(64),
						/**
						 * The registrant's industry.
						 * @example 'Food'
						 */
						industry: z.string().optional(),
						/**
						 * The registrant's job title.
						 * @example 'Chef'
						 */
						job_title: z.string().optional(),
						/**
						 * The registrant's last name.
						 * @example 'Chill'
						 */
						last_name: z.string().max(64).optional(),
						/**
						 * The registrant's number of employees.
						 * * `1-20`
						 * * `21-50`
						 * * `51-100`
						 * * `101-250`
						 * * `251-500`
						 * * `501-1,000`
						 * * `1,001-5,000`
						 * * `5,001-10,000`
						 * * `More than 10,000`
						 * @example '1-20'
						 */
						no_of_employees: z
							.enum([
								"",
								"1-20",
								"21-50",
								"51-100",
								"101-250",
								"251-500",
								"501-1,000",
								"1,001-5,000",
								"5,001-10,000",
								"More than 10,000",
							])
							.optional(),
						/**
						 * The registrant's organization.
						 * @example 'Cooking Org'
						 */
						org: z.string().optional(),
						/**
						 * The registrant's phone number.
						 * @example '5550100'
						 */
						phone: z.string().optional(),
						/**
						 * The registrant's purchasing time frame.
						 * * `Within a month`
						 * * `1-3 months`
						 * * `4-6 months`
						 * * `More than 6 months`
						 * * `No timeframe`
						 * @example '1-3 months'
						 */
						purchasing_time_frame: z
							.enum([
								"",
								"Within a month",
								"1-3 months",
								"4-6 months",
								"More than 6 months",
								"No timeframe",
							])
							.optional(),
						/**
						 * The registrant's role in the purchase process.
						 * * `Decision Maker`
						 * * `Evaluator/Recommender`
						 * * `Influencer`
						 * * `Not involved`
						 * @example 'Influencer'
						 */
						role_in_purchase_process: z
							.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
							.optional(),
						/**
						 * The registrant's state or province.
						 * @example 'CA'
						 */
						state: z.string().optional(),
						/**
						 * The registrant's status.
						 * * `approved` - Registrant is approved.
						 * * `denied` - Registrant is denied.
						 * * `pending` - Registrant is waiting for approval.
						 * @example 'approved'
						 */
						status: z.enum(["approved", "denied", "pending"]).optional(),
						/**
						 * The registrant's ZIP or postal code.
						 * @example '94045'
						 */
						zip: z.string().optional(),
					})
					.extend({
						/**
						 * The time when the registrant registered.
						 * @example '2022-03-22T05:59:09Z'
						 */
						create_time: z.iso.datetime({ offset: true }).optional(),
						/**
						 * The URL that an approved registrant can use to join the meeting or webinar.
						 * @example 'https://example.com/j/11111'
						 */
						join_url: z.string().optional(),
						/**
						 * The status of the registrant's registration.
						 *   `approved` - User has been successfully approved for the webinar.
						 *   `pending` -  The registration is still pending.
						 *   `denied` - User has been denied from joining the webinar.
						 * @example 'approved'
						 */
						status: z.string().optional(),
					}),
			)
			.optional(),
	});

export const webinarAbsenteesStatus400Schema = z.unknown();

export const webinarAbsenteesStatus404Schema = z.unknown();

export const webinarAbsenteesStatus429Schema = z.unknown();

export const webinarAbsenteesResponseSchema = webinarAbsenteesStatus200Schema;

export const webinarAbsenteesErrorSchema = z.union([
	webinarAbsenteesStatus400Schema,
	webinarAbsenteesStatus404Schema,
	webinarAbsenteesStatus429Schema,
]);

export const webinarAbsenteesPathSchema = z.object({
	webinarId: webinarAbsenteesPathWebinarIdSchema,
});

export const webinarAbsenteesQuerySchema = z.object({
	occurrence_id: webinarAbsenteesQueryOccurrenceIdSchema,
	page_size: webinarAbsenteesQueryPageSizeSchema,
	next_page_token: webinarAbsenteesQueryNextPageTokenSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const pastWebinarsPathWebinarIdSchema = z.int();

/**
 * Webinar instances
 * List of webinars.
 */
export const pastWebinarsStatus200Schema = z.object({
	/**
	 * List of ended webinar instances.
	 */
	webinars: z
		.array(
			z.object({
				/**
				 * Start time.
				 * @example '2022-03-26T06:44:14Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Webinar UUID.
				 * @example 'Bznyg8KZTdCVbQxvS/oZ7w=='
				 */
				uuid: z.string().optional(),
				/**
				 * Occurrence ID. The unique identifier for an occurrence of a recurring webinar.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
			}),
		)
		.optional(),
});

export const pastWebinarsStatus400Schema = z.unknown();

export const pastWebinarsStatus404Schema = z.unknown();

export const pastWebinarsStatus429Schema = z.unknown();

export const pastWebinarsResponseSchema = pastWebinarsStatus200Schema;

export const pastWebinarsErrorSchema = z.union([
	pastWebinarsStatus400Schema,
	pastWebinarsStatus404Schema,
	pastWebinarsStatus429Schema,
]);

export const pastWebinarsPathSchema = z.object({
	webinarId: pastWebinarsPathWebinarIdSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API returns a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#meeting-id-and-uuid) the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const listWebinarParticipantsPathWebinarIdSchema = z.string();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const listWebinarParticipantsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const listWebinarParticipantsQueryNextPageTokenSchema = z.string().optional();

export const listWebinarParticipantsStatus200Schema = z.object({
	/**
	 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
	 * @example 'Tva2CuIdTgsv8wAnhyAdU3m06Y2HuLQtlh3'
	 */
	next_page_token: z.string().optional(),
	/**
	 * The number of pages returned for this request.
	 * @example 1
	 */
	page_count: z.int().optional(),
	/**
	 * The total number of records returned from a single API call.
	 * @example 30
	 */
	page_size: z.int().max(300).optional().default(30),
	/**
	 * Array of webinar participant objects.
	 */
	participants: z
		.array(
			z.object({
				/**
				 * The participant's unique identifier.
				 * @example '30R7kT7bTIKSNUFEuH_Qlg'
				 */
				id: z.string().optional(),
				/**
				 * The participant's name.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * The participant's ID. This ID is assigned to the participant upon joining the webinar and is only valid for that webinar.
				 * @example 'ABCDEF123456'
				 */
				user_id: z.string().optional(),
				/**
				 * The participant's unique registrant ID. This field only returns if you pass the `registrant_id` value for the `include_fields` query parameter.
				 *
				 * This field does not return if the `type` query parameter is the `live` value.
				 * @example '_f08HhPJS82MIVLuuFaJPg'
				 */
				registrant_id: z.string().optional(),
				/**
				 * Email address of the participant. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchill@example.com'
				 */
				user_email: z.email().optional(),
				/**
				 * The participant's join time.
				 * @example '2019-02-01T12:34:12.66Z'
				 */
				join_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * The participant's leave time.
				 * @example '2019-02-01T12:54:12.66Z'
				 */
				leave_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Participant duration, in seconds, calculated by subtracting the `leave_time` from the `join_time` for the `user_id`. If the participant leaves and rejoins the same meeting, they will be assigned a different `user_id` and Zoom displays their new duration in a separate object. Note that because of this, the duration may not reflect the total time the user was in the meeting.
				 * @example 20
				 */
				duration: z.int().optional(),
				/**
				 * Whether failover occurred during the webinar.
				 * @example false
				 */
				failover: z.boolean().optional(),
				/**
				 * The participant's status.
				 * * `in_meeting` - In a meeting.
				 * * `in_waiting_room` - In a waiting room.
				 * @example 'in_meeting'
				 */
				status: z.enum(["in_meeting", "in_waiting_room"]).optional(),
				/**
				 * Whether the webinar participant is an internal user.
				 * @example false
				 */
				internal_user: z.boolean().optional().default(false),
			}),
		)
		.optional(),
	/**
	 * The total number of records available across all pages.
	 * @example 1
	 */
	total_records: z.int().optional(),
});

export const listWebinarParticipantsStatus400Schema = z.unknown();

export const listWebinarParticipantsStatus404Schema = z.unknown();

export const listWebinarParticipantsStatus429Schema = z.unknown();

export const listWebinarParticipantsResponseSchema = listWebinarParticipantsStatus200Schema;

export const listWebinarParticipantsErrorSchema = z.union([
	listWebinarParticipantsStatus400Schema,
	listWebinarParticipantsStatus404Schema,
	listWebinarParticipantsStatus429Schema,
]);

export const listWebinarParticipantsPathSchema = z.object({
	webinarId: listWebinarParticipantsPathWebinarIdSchema,
});

export const listWebinarParticipantsQuerySchema = z.object({
	page_size: listWebinarParticipantsQueryPageSizeSchema,
	next_page_token: listWebinarParticipantsQueryNextPageTokenSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API returns a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#meeting-id-and-uuid) the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const listPastWebinarPollResultsPathWebinarIdSchema = z.string();

export const listPastWebinarPollResultsStatus200Schema = z.object({
	/**
	 * The webinar ID.
	 * @example 95204914252
	 */
	id: z.int().optional(),
	/**
	 * Information about the webinar questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * Email address of the user who submitted answers to the poll. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchill@example.com'
				 */
				email: z.string().optional(),
				/**
				 * Name of the user who submitted answers to the poll. If the `anonymous` option is enabled for a poll, the participant's polling information will be kept anonymous and the value of `name` field will be `Anonymous Attendee`.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * Answer submitted by the user.
							 * @example 'Good'
							 */
							answer: z.string().optional(),
							/**
							 * Date and time when the answer to the poll was submitted.
							 * @example '2022-03-26T05:37:59Z'
							 */
							date_time: z.iso.datetime({ offset: true }).optional(),
							/**
							 * Unique identifier of the poll.
							 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
							 */
							polling_id: z.string().optional(),
							/**
							 * Question asked during the poll.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * The webinar's start time.
	 * @example '2022-03-26T05:37:59Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The webinar's universally unique identifier (UUID). Each webinar instance generates a webinar UUID.
	 * @example 'Bznyg8KZTdCVbQxvS/oZ7w=='
	 */
	uuid: z.string().optional(),
});

export const listPastWebinarPollResultsStatus400Schema = z.unknown();

export const listPastWebinarPollResultsStatus404Schema = z.unknown();

export const listPastWebinarPollResultsStatus429Schema = z.unknown();

export const listPastWebinarPollResultsResponseSchema = listPastWebinarPollResultsStatus200Schema;

export const listPastWebinarPollResultsErrorSchema = z.union([
	listPastWebinarPollResultsStatus400Schema,
	listPastWebinarPollResultsStatus404Schema,
	listPastWebinarPollResultsStatus429Schema,
]);

export const listPastWebinarPollResultsPathSchema = z.object({
	webinarId: listPastWebinarPollResultsPathWebinarIdSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * * If you provide a webinar ID, the API returns a response for the latest webinar instance.
 * * If you provide a webinar UUID that begins with a `/` character or contains the `//` characters, you **must** [double encode](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#meeting-id-and-uuid) the webinar UUID before making an API request.
 * @example 'ABCDE12345'
 */
export const listPastWebinarQAPathWebinarIdSchema = z.string();

export const listPastWebinarQAStatus200Schema = z.object({
	/**
	 * The webinar ID.
	 * @example 95204914252
	 */
	id: z.int().optional(),
	/**
	 * Information about the webinar questions.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * Email address of the user. If the participant is **not** part of the host's account, this returns an empty string value, with some exceptions. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for details.
				 * @example 'jchill@example.com'
				 */
				email: z.string().optional(),
				/**
				 * Name of the user. If `anonymous` option is enabled for the Q&amp;A, the participant's information will be kept anonymous and the value of `name` field will be `Anonymous Attendee`.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
				/**
				 * Information about the user's questions and answers.
				 */
				question_details: z
					.array(
						z.object({
							/**
							 * Answer submitted for the question. The value will be 'live answered' if this is a live answer.
							 * @example 'Good'
							 */
							answer: z.string().optional(),
							/**
							 * Question asked during the Q&amp;A.
							 * @example 'How are you?'
							 */
							question: z.string().optional(),
						}),
					)
					.optional(),
			}),
		)
		.optional(),
	/**
	 * The webinar's start time.
	 * @example '2022-03-26T06:44:14Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Webinar UUID.
	 * @example 'Bznyg8KZTdCVbQxvS/oZ7w=='
	 */
	uuid: z.string().optional(),
});

export const listPastWebinarQAStatus400Schema = z.unknown();

export const listPastWebinarQAStatus404Schema = z.unknown();

export const listPastWebinarQAStatus429Schema = z.unknown();

export const listPastWebinarQAResponseSchema = listPastWebinarQAStatus200Schema;

export const listPastWebinarQAErrorSchema = z.union([
	listPastWebinarQAStatus400Schema,
	listPastWebinarQAStatus404Schema,
	listPastWebinarQAStatus429Schema,
]);

export const listPastWebinarQAPathSchema = z.object({
	webinarId: listPastWebinarQAPathWebinarIdSchema,
});

/**
 * The user's ID. To get a user's ID, use the [**List users**](/docs/api-reference/zoom-api/ma#operation/users) API. For user-level apps, pass the `me` value instead of the user ID value.
 * @example 'abcD3ojfdbjfg'
 */
export const listWebinarTemplatesPathUserIdSchema = z.string();

export const listWebinarTemplatesStatus200Schema = z.object({
	/**
	 * Information about the webinar templates.
	 */
	templates: z
		.array(
			z.object({
				/**
				 * The webinar template's ID.
				 * @example 'ull6574eur'
				 */
				id: z.string().optional(),
				/**
				 * The webinar template's name.
				 * @example 'Weekly Meeting Template'
				 */
				name: z.string().optional(),
				/**
				 * The webinar template type.  `1`: Webinar template    `2`: Admin webinar template
				 * @example 1
				 */
				type: z.int().optional(),
			}),
		)
		.optional(),
	/**
	 * The total number of records returned.
	 * @example 1
	 */
	total_records: z.int().optional(),
});

export const listWebinarTemplatesStatus400Schema = z.unknown();

export const listWebinarTemplatesStatus404Schema = z.unknown();

export const listWebinarTemplatesStatus429Schema = z.unknown();

export const listWebinarTemplatesResponseSchema = listWebinarTemplatesStatus200Schema;

export const listWebinarTemplatesErrorSchema = z.union([
	listWebinarTemplatesStatus400Schema,
	listWebinarTemplatesStatus404Schema,
	listWebinarTemplatesStatus429Schema,
]);

export const listWebinarTemplatesPathSchema = z.object({
	userId: listWebinarTemplatesPathUserIdSchema,
});

/**
 * The user ID retrievable from the [List users](/api-reference/zoom-api/methods#operation/users) API.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const webinarTemplateCreatePathUserIdSchema = z.string();

export const webinarTemplateCreateStatus201Schema = z.object({
	/**
	 * The webinar template's ID.
	 * @example 'ull6574eur'
	 */
	id: z.string().optional(),
	/**
	 * The webinar template's name.
	 * @example 'Weekly Meeting Template'
	 */
	name: z.string().optional(),
});

export const webinarTemplateCreateStatus400Schema = z.unknown();

export const webinarTemplateCreateStatus404Schema = z.unknown();

export const webinarTemplateCreateStatus429Schema = z.unknown();

export const webinarTemplateCreateResponseSchema = webinarTemplateCreateStatus201Schema;

export const webinarTemplateCreateErrorSchema = z.union([
	webinarTemplateCreateStatus400Schema,
	webinarTemplateCreateStatus404Schema,
	webinarTemplateCreateStatus429Schema,
]);

export const webinarTemplateCreateBodySchema = z
	.object({
		/**
		 * The webinar ID in long (int64) format.
		 * @example 96172769962
		 */
		webinar_id: z.int().optional(),
		/**
		 * The webinar template's name.
		 * @example 'Weekly Meeting Template'
		 */
		name: z.string().optional(),
		/**
		 * If the field is set to true, the recurrence webinar template will be saved as the scheduled webinar.
		 * @example false
		 */
		save_recurrence: z.boolean().optional().default(false),
		/**
		 * Overwrite an existing webinar template if the template is created from same existing webinar.
		 * @example false
		 */
		overwrite: z.boolean().optional().default(false),
	})
	.optional();

export const webinarTemplateCreatePathSchema = z.object({
	userId: webinarTemplateCreatePathUserIdSchema,
});

/**
 * The user's user ID or email address. For user-level apps, pass the `me` value.
 */
export const webinarsPathUserIdSchema = z.string();

/**
 * The type of webinar.
 * * `scheduled` - All valid previous (unexpired) webinars, live webinars, and upcoming scheduled webinars.
 * * `upcoming` - All upcoming webinars, including live webinars.
 * @example 'scheduled'
 */
export const webinarsQueryTypeSchema = z
	.enum(["scheduled", "upcoming"])
	.optional()
	.default("scheduled");

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const webinarsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * **Deprecated** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
 * @example 1
 */
export const webinarsQueryPageNumberSchema = z.int().optional().default(1);

/**
 * Include Zoom events webinar in searches. The default is `true`.
 * @example true
 */
export const webinarsQueryIncludeEventsWebinarSchema = z.boolean().optional();

/**
 * List of webinars.
 */
export const webinarsStatus200Schema = z
	.object({
		/**
		 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
		 * @example 'w7587w4eiyfsudgf'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * **Deprecated** We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
		 * @deprecated
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 20
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * List of webinar objects.
		 */
		webinars: z
			.array(
				z.object({
					/**
					 * Webinar description. The agenda length gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar, use the [**Get a webinar**](/docs/api-reference/zoom-api/methods#operation/webinar) API.
					 * @example 'Learn more about Zoom APIs'
					 */
					agenda: z.string().optional(),
					/**
					 * The webinar's creation time.
					 * @example '2021-07-01T22:00:00Z'
					 */
					created_at: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The webinar's duration, in minutes.
					 * @example 60
					 */
					duration: z.int().optional(),
					/**
					 * The host's ID.
					 * @example 'x1yCzABCDEfg23HiJKl4mN'
					 */
					host_id: z.string().optional(),
					/**
					 * The webinar ID.
					 * @example 1234567890
					 */
					id: z.int().optional(),
					/**
					 * The URL to join the webinar.
					 * @example 'https://example.com/j/11111'
					 */
					join_url: z.string().optional(),
					/**
					 * The webinar's start time.
					 * @example '2021-07-13T21:00:00Z'
					 */
					start_time: z.iso.datetime({ offset: true }).optional(),
					/**
					 * The webinar's [timezone](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#timezones).
					 * @example 'America/Los_Angeles'
					 */
					timezone: z.string().optional(),
					/**
					 * The webinar's topic.
					 * @example 'My Webinar'
					 */
					topic: z.string().optional(),
					/**
					 * The webinar type.
					 * * `5` - A webinar.
					 * * `6` - A recurring webinar without a fixed time.
					 * * `9` - A recurring webinar with a fixed time.
					 * @example 9
					 */
					type: z
						.union([z.literal(5), z.literal(6), z.literal(9)])
						.optional()
						.default(5),
					/**
					 * The webinar's universally unique identifier (UUID). Each webinar instance generates a webinar UUID.
					 * @example '4444AAAiAAAAAiAiAiiAii=='
					 */
					uuid: z.string().optional(),
					/**
					 * Whether the webinar is `simulive`.
					 * @example true
					 */
					is_simulive: z.boolean().optional(),
					/**
					 * The webinar is created from zoom events
					 * @example true
					 */
					is_events_webinar: z.boolean().optional(),
				}),
			)
			.optional(),
	});

export const webinarsStatus400Schema = z.unknown();

export const webinarsStatus404Schema = z.unknown();

export const webinarsStatus429Schema = z.unknown();

export const webinarsResponseSchema = webinarsStatus200Schema;

export const webinarsErrorSchema = z.union([
	webinarsStatus400Schema,
	webinarsStatus404Schema,
	webinarsStatus429Schema,
]);

export const webinarsPathSchema = z.object({
	userId: webinarsPathUserIdSchema,
});

export const webinarsQuerySchema = z.object({
	type: webinarsQueryTypeSchema,
	page_size: webinarsQueryPageSizeSchema,
	page_number: webinarsQueryPageNumberSchema,
	include_events_webinar: webinarsQueryIncludeEventsWebinarSchema,
});

/**
 * The user ID or email address of the user. For user-level apps, pass the `me` value.
 * @example '30R7kT7bTIKSNUFEuH_Qlg'
 */
export const webinarCreatePathUserIdSchema = z.string();

/**
 * Webinar object.
 */
export const webinarCreateStatus201Schema = z.object({
	/**
	 * Email address of the meeting host.
	 * @example 'jchill@example.com'
	 */
	host_email: z.email().optional(),
	/**
	 * ID of the user set as host of the webinar.
	 * @example '30R7kT7bTIKSNUFEuH_Qlg'
	 */
	host_id: z.string().optional(),
	/**
	 * Webinar ID in **long** format, represented as int64 data type in JSON. Also known as the webinar number.
	 * @example 95204914252
	 */
	id: z.int().optional(),
	/**
	 * The webinar template's unique identifier. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [**List webinar templates**](/docs/api/rest/reference/zoom-api/methods#operation/listWebinarTemplates) API.
	 * You must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a Webinar.
	 * @example 'ull6574eur'
	 */
	template_id: z.string().optional(),
	/**
	 * A webinar's unique identifier. Each webinar instance will generate its own UUID. Ror example, after a webinar ends, a new UUID is generated for the next instance of the webinar. Once a webinar ends, the value of the UUID for the same webinar will be different from when it was scheduled.
	 * @example 'Bznyg8KZTdCVbQxvS/oZ7w=='
	 */
	uuid: z.string().optional(),
	/**
	 * The webinar's agenda.
	 * @example 'My Webinar'
	 */
	agenda: z.string().optional(),
	/**
	 * Creation time.
	 * @example '2022-03-26T07:18:32Z'
	 */
	created_at: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The webinar's duration.
	 * @example 60
	 */
	duration: z.int().optional(),
	/**
	 * The URL that registrants can use to register for a webinar. This field is only returned for webinars that have enabled registration.
	 * @example 'https://example.com/webinar/register/7ksAkRCoEpt1Jm0wa-E6lICLur9e7Lde5oW6'
	 */
	registration_url: z.string().optional(),
	/**
	 * URL to join the webinar. Only share this URL with the users who should be invited to the webinar.
	 * @example 'https://example.com/j/11111'
	 */
	join_url: z.string().optional(),
	/**
	 * Array of occurrence objects.
	 */
	occurrences: z
		.array(
			z.object({
				/**
				 * Duration.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * Occurrence ID: a unique identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
				/**
				 * Start time.
				 * @example '2022-03-25T07:46:00Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Occurrence status.
				 *  `available` - Available occurrence.
				 *  `deleted` -  Deleted occurrence.
				 * @example 'available'
				 */
				status: z.enum(["available", "deleted"]).optional(),
			}),
		)
		.optional(),
	/**
	 * The webinar passcode. By default, it can be up to 10 characters in length and may contain alphanumeric characters as well as special characters such as !, @, #, etc.
	 * @example '123456'
	 */
	password: z.string().max(10).optional(),
	/**
	 * Encrypted passcode for third party endpoints (H323/SIP).
	 * @example '8pEkRweVXPV3Ob2KJYgFTRlDtl1gSn.1'
	 */
	encrypted_passcode: z.string().optional(),
	/**
	 * H.323/SIP room system passcode.
	 * @example '123456'
	 */
	h323_passcode: z.string().optional(),
	/**
	 * Recurrence webinar.
	 * Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time.
	 */
	recurrence: z
		.object({
			/**
			 * A date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. Can't be used with `end_times`.
			 * @example '2022-04-02T15:59:00Z'
			 */
			end_date_time: z.iso.datetime({ offset: true }).optional(),
			/**
			 * How many times the webinar will recur before it is canceled. The maximum number of recurring is 60. Can't be used with `end_date_time`.
			 * @example 7
			 */
			end_times: z.int().max(60).optional().default(1),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month the webinar should recur. The value range is from 1 to 31.
			 *
			 * For instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.
			 * @example 1
			 */
			monthly_day: z.int().optional(),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.**
			 *  `-1` - Last week of the month.
			 *  `1` - First week of the month.
			 *  `2` - Second week of the month.
			 *  `3` - Third week of the month.
			 *  `4` - Fourth week of the month.
			 * @example 1
			 */
			monthly_week: z
				.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field.
			 *  `1` - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` - Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 * @example 1
			 */
			monthly_week_day: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
				])
				.optional(),
			/**
			 * Define the interval when the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`.
			 *
			 * For a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.
			 * @example 1
			 */
			repeat_interval: z.int().optional(),
			/**
			 * Recurrence webinar types.
			 *  `1` - Daily.
			 *  `2` - Weekly.
			 *  `3` - Monthly.
			 * @example 1
			 */
			type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat.
			 *   The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `1` as the value of this field.
			 *
			 * **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the webinar should recur on Sundays and Tuesdays, provide `1,3` as the value of this field.
			 *
			 *
			 *  `1` - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` -  Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 *
			 *
			 * @example '1'
			 */
			weekly_days: z.string().optional(),
		})
		.optional(),
	/**
	 * Webinar settings.
	 */
	settings: z
		.object({
			/**
			 * Add additional webinar [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars). Provide this value as an array of [country codes](/docs/api/references/abbreviations/#countries) for the countries available as data center regions in the [**Account Profile**](https://zoom.us/account/setting) interface but have been opted out of in the [user settings](https://zoom.us/profile).
			 *
			 * For example, the data center regions selected in your [**Account Profile**](https://zoom.us/account) are `Europe`, `Hong Kong SAR`, `Australia`, `India`, `Japan`, `China`, `United States`, and `Canada`. However, in the [**My Profile**](https://zoom.us/profile) settings, you did **not** select `India` and `Japan` for meeting and webinar traffic routing.
			 *
			 * To include `India` and `Japan` as additional data centers, use the `[IN, TY]` value for this field.
			 */
			additional_data_center_regions: z.array(z.string()).optional(),
			/**
			 * Allow attendees to join from multiple devices.
			 * @example true
			 */
			allow_multiple_devices: z.boolean().optional(),
			/**
			 * Alternative host emails or IDs. Multiple values separated by comma.
			 * @example 'jchill@example.com'
			 */
			alternative_hosts: z.string().optional(),
			/**
			 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
			 * @example true
			 */
			alternative_host_update_polls: z.boolean().optional(),
			/**
			 * `0` - Automatically approve.
			 *  `1` - Manually approve.
			 *  `2` - No registration required.
			 * @example 0
			 */
			approval_type: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional()
				.default(2),
			/**
			 * Send reminder email to attendees and panelists.
			 */
			attendees_and_panelists_reminder_email_notification: z
				.object({
					/**
					 * * `true` - Send reminder email to attendees and panelists.
					 *
					 * * `false` - Do not send reminder email to attendees and panelists.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * `0` - No plan.
					 *  `1` - Send 1 hour before webinar.
					 *  `2` - Send 1 day before webinar.
					 *  `3` - Send 1 hour and 1 day before webinar.
					 *  `4` - Send 1 week before webinar.
					 *  `5` - Send 1 hour and 1 week before webinar.
					 *  `6` - Send 1 day and 1 week before webinar.
					 *  `7` - Send 1 hour, 1 day and 1 week before webinar.
					 * @example 0
					 */
					type: z
						.union([
							z.literal(0),
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(4),
							z.literal(5),
							z.literal(6),
							z.literal(7),
						])
						.optional(),
				})
				.optional(),
			/**
			 * Determine how participants can join the audio portion of the webinar.
			 * @example 'telephony'
			 */
			audio: z
				.union([
					z.literal("both"),
					z.literal("telephony"),
					z.literal("voip"),
					z.literal("thirdParty"),
				])
				.optional()
				.default("both"),
			/**
			 * Third party audio conference info.
			 * @example 'test'
			 */
			audio_conference_info: z.string().max(2048).optional(),
			/**
			 * If user has configured [**Sign Into Zoom with Specified Domains**](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.
			 * @example 'example.com'
			 */
			authentication_domains: z.string().optional(),
			/**
			 * Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).
			 * @example 'Sign in to Zoom'
			 */
			authentication_name: z.string().optional(),
			/**
			 * Webinar authentication option ID.
			 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
			 */
			authentication_option: z.string().optional(),
			/**
			 * Automatic recording.
			 *  `local` - Record on local.
			 *  `cloud` -  Record on cloud.
			 *  `none` - Disabled.
			 * @example 'cloud'
			 */
			auto_recording: z
				.union([z.literal("local"), z.literal("cloud"), z.literal("none")])
				.optional()
				.default("none"),
			/**
			 * Close registration after event date.
			 * @deprecated
			 * @example true
			 */
			close_registration: z.boolean().optional(),
			/**
			 * Contact email for registration
			 * @example 'jchill@example.com'
			 */
			contact_email: z.string().optional(),
			/**
			 * Contact name for registration
			 * @example 'Jill Chill'
			 */
			contact_name: z.string().optional(),
			/**
			 * Set the email language.
			 * `en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.
			 * @example 'en-US'
			 */
			email_language: z.string().optional(),
			/**
			 * Only signed in users can join this meeting.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option` and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the webinar.
			 * @deprecated
			 * @example true
			 */
			enforce_login: z.boolean().optional(),
			/**
			 * Only signed in users with specified domains can join meetings.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option` and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the webinar.
			 * @deprecated
			 * @example 'example.com'
			 */
			enforce_login_domains: z.string().optional(),
			/**
			 * Send follow-up email to absentees.
			 */
			follow_up_absentees_email_notification: z
				.object({
					/**
					 * * `true` - Send follow-up email to absentees.
					 *
					 * * `false` - Do not send follow-up email to absentees.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * `0` - No plan.
					 *  `1` - Send 1 days after the scheduled end date.
					 *  `2` - Send 2 days after the scheduled end date.
					 *  `3` - Send 3 days after the scheduled end date.
					 *  `4` - Send 4 days after the scheduled end date.
					 *  `5` - Send 5 days after the scheduled end date.
					 *  `6` - Send 6 days after the scheduled end date.
					 *  `7` - Send 7 days after the scheduled end date.
					 * @example 0
					 */
					type: z
						.union([
							z.literal(0),
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(4),
							z.literal(5),
							z.literal(6),
							z.literal(7),
						])
						.optional(),
				})
				.optional(),
			/**
			 * Send follow-up email to attendees.
			 */
			follow_up_attendees_email_notification: z
				.object({
					/**
					 * * `true` - Send follow-up email to attendees.
					 *
					 * * `false` - Do not send follow-up email to attendees.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * `0` - No plan.
					 *  `1` - Send 1 day after the scheduled end date.
					 *  `2` - Send 2 days after the scheduled end date.
					 *  `3` - Send 3 days after the scheduled end date.
					 *  `4` - Send 4 days after the scheduled end date.
					 *  `5` - Send 5 days after the scheduled end date.
					 *  `6` - Send 6 days after the scheduled end date.
					 *  `7` - Send 7 days after the scheduled end date.
					 * @example 0
					 */
					type: z
						.union([
							z.literal(0),
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(4),
							z.literal(5),
							z.literal(6),
							z.literal(7),
						])
						.optional(),
				})
				.optional(),
			/**
			 * List of global dial-in countries
			 */
			global_dial_in_countries: z.array(z.string()).optional(),
			/**
			 * A list of available dial-in numbers for different countries or regions.
			 */
			global_dial_in_numbers: z
				.array(
					z.object({
						/**
						 * City of the number.
						 * @example 'New York'
						 */
						city: z.string().optional(),
						/**
						 * The country code.
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Full name of country.
						 * @example 'US'
						 */
						country_name: z.string().optional(),
						/**
						 * Dial-in phone number.
						 * @example '+1 1000200200'
						 */
						number: z.string().optional(),
						/**
						 * Dial-in number type.
						 * @example 'toll'
						 */
						type: z.enum(["toll", "tollfree", "premium"]).optional(),
					}),
				)
				.optional(),
			/**
			 * Default to HD video.
			 * @example false
			 */
			hd_video: z.boolean().optional().default(false),
			/**
			 * Whether HD video for attendees is enabled.
			 * @example false
			 */
			hd_video_for_attendees: z.boolean().optional().default(false),
			/**
			 * Start video when host joins webinar.
			 * @example true
			 */
			host_video: z.boolean().optional(),
			/**
			 * The webinar's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** This feature is only available for certain Webinar add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar. This is not supported for simulive webinars.
			 */
			language_interpretation: z
				.object({
					/**
					 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the webinar. If not provided, the default value will be based on the user's setting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the webinar's language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
								 *
								 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
								 *
								 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
								 * @deprecated
								 * @example 'US,FR'
								 */
								languages: z.string().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
								 *
								 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
								 *
								 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
								 *
								 * **custom_languages**: User-defined languages added by the user.
								 *
								 * For example, an interpreter translating between English and French should use `English,French`.
								 * @example 'English,French'
								 */
								interpreter_languages: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * The webinar's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar.
			 */
			sign_language_interpretation: z
				.object({
					/**
					 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the webinar. If not provided, the default value will be based on the user's setting.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the webinar's sign language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * The interpreter's sign language.
								 *
								 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/rest/reference/zoom-api/methods#operation/userSettings) API response.
								 * @example 'American'
								 */
								sign_language: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * Require panelists to authenticate to join. If not provided, the default value will be based on the user's setting.
			 * @example true
			 */
			panelist_authentication: z.boolean().optional(),
			/**
			 * Only authenticated users can join Webinar.
			 * @example true
			 */
			meeting_authentication: z.boolean().optional(),
			/**
			 * Add watermark that identifies the viewing participant. If not provided, the default value will be based on the user's setting.
			 * @example true
			 */
			add_watermark: z.boolean().optional(),
			/**
			 * Add audio watermark that identifies the participants. If not provided, the default value will be based on the user's setting.
			 * @example true
			 */
			add_audio_watermark: z.boolean().optional(),
			/**
			 * Make the webinar on demand.
			 * @example false
			 */
			on_demand: z.boolean().optional().default(false),
			/**
			 * Send invitation email to panelists. If `false`, do not send invitation email to panelists.
			 * @example true
			 */
			panelists_invitation_email_notification: z.boolean().optional(),
			/**
			 * Start video when panelists join the webinar.
			 * @example true
			 */
			panelists_video: z.boolean().optional(),
			/**
			 * Zoom will open a survey page in attendees' browsers after leaving the webinar.
			 * @example true
			 */
			post_webinar_survey: z.boolean().optional(),
			/**
			 * Enable practice session.
			 * @example false
			 */
			practice_session: z.boolean().optional().default(false),
			/**
			 * [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
			 */
			question_and_answer: z
				.object({
					/**
					 * * `true` - Allow participants to submit questions.
					 *
					 * * `false` - Do not allow submit questions.
					 * @example true
					 */
					allow_submit_questions: z.boolean().optional(),
					/**
					 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists.
					 *
					 * * `false` - Do not allow anonymous questions.
					 * @example true
					 */
					allow_anonymous_questions: z.boolean().optional(),
					/**
					 * Indicate whether you want attendees to be able to view only answered questions, or view all questions.
					 *
					 * * `only` - Attendees are able to view answered questions only.
					 *
					 * * `all` - Attendees are able to view all questions submitted in the Q&amp;A.
					 * @example 'all'
					 */
					answer_questions: z.enum(["only", "all"]).optional(),
					/**
					 * * `true` - Attendees can answer questions or leave a comment in the question thread.
					 *
					 * * `false` - Attendees can not answer questions or leave a comment in the question thread
					 * @example true
					 */
					attendees_can_comment: z.boolean().optional(),
					/**
					 * * `true` - Attendees can click the thumbs up button to bring popular questions to the top of the Q&amp;A window.
					 *
					 * * `false` - Attendees can not click the thumbs up button on questions.
					 * @example true
					 */
					attendees_can_upvote: z.boolean().optional(),
					/**
					 * If simulive webinar,
					 *
					 * * `true` - allow auto-reply to attendees.
					 *
					 * * `false` - don't allow auto-reply to the attendees.
					 * @example true
					 */
					allow_auto_reply: z.boolean().optional(),
					/**
					 * If `allow_auto_reply` = true, the text to be included in the automatic response.
					 * @example 'Thank you for your question. We will get back to you shortly.'
					 */
					auto_reply_text: z.string().optional(),
					/**
					 * * `true`: Enable [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
					 *
					 * * `false`: Disable Q&amp;A for webinar. If not provided, the default value will be based on the user's setting.
					 * @example true
					 */
					enable: z.boolean().optional(),
				})
				.optional(),
			/**
			 * Send confirmation email to registrants.
			 * @example true
			 */
			registrants_confirmation_email: z.boolean().optional(),
			/**
			 * Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.
			 * @example true
			 */
			registrants_email_notification: z.boolean().optional(),
			/**
			 * Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.
			 * @example 100
			 */
			registrants_restrict_number: z.int().min(0).max(20000).optional().default(0),
			/**
			 * Registration types. Only used for recurring webinars with a fixed time.
			 *  `1` - Attendees register once and can attend any of the webinar sessions.
			 *  `2` - Attendees need to register for each session in order to attend.
			 *  `3` - Attendees register once and can choose one or more sessions to attend.
			 * @example 1
			 */
			registration_type: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.default(1),
			/**
			 * Always send 1080p video to attendees.
			 * @example false
			 */
			send_1080p_video_to_attendees: z.boolean().optional().default(false),
			/**
			 * Show social share buttons on the registration page.
			 * @example true
			 */
			show_share_button: z.boolean().optional(),
			/**
			 * Whether to show the webinar's join information on the registration confirmation page. This setting is only applied to webinars with registration enabled.
			 * @example true
			 */
			show_join_info: z.boolean().optional(),
			/**
			 * Survey url for post webinar survey.
			 * @example 'https://example.com'
			 */
			survey_url: z.string().optional(),
			/**
			 * Whether the **Webinar Session Branding** setting is enabled. This setting lets hosts visually customize a webinar by setting a session background. This also lets hosts use [Webinar Session Branding](https://support.zoom.us/hc/en-us/articles/4836268732045-Using-Webinar-Session-Branding) to set the Virtual Background for and apply name tags to hosts, alternative hosts, panelists, interpreters, and speakers.
			 * @example true
			 */
			enable_session_branding: z.boolean().optional(),
			/**
			 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. Not supported for simulive webinar. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
			 * @example true
			 */
			request_permission_to_unmute_participants: z.boolean().optional().default(false),
			/**
			 * Whether to allow the host and cohosts to fully control the mute state of participants. Not supported for simulive webinar. If not provided, the default value will be based on the user's setting. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
			 * @example false
			 */
			allow_host_control_participant_mute_state: z.boolean().optional(),
			/**
			 * Whether to include guest's email addresses in attendee reports for webinars.
			 * @example true
			 */
			email_in_attendee_report: z.boolean().optional(),
		})
		.optional(),
	/**
	 * Webinar start time in GMT/UTC.
	 * @example '2022-03-26T07:18:32Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 *
	 *  The `start_url` of a webinar is a URL using which a host or an alternative host can start the webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the webinar.
	 *
	 * The expiration time for the `start_url` field listed in the response of the [**Create a webinar**](/docs/api/rest/reference/zoom-api/methods#operation/webinarCreate) API is two hours for all regular users.
	 *
	 * For users created using the `custCreate` option via the [**Create users**](/docs/api/rest/reference/zoom-api/methods#operation/userCreate) API, the expiration time of the `start_url` field is 90 days.
	 *
	 * For security reasons, to retrieve the latest value for the `start_url` field programmatically after expiry, call the [**Get a webinar**](/docs/api/rest/reference/zoom-api/methods#operation/webinar) API and refer to the value of the `start_url` field in the response.
	 *
	 *
	 *
	 * @example 'https://example.com/s/11111'
	 */
	start_url: z.string().optional(),
	/**
	 * Time zone to format `start_time`.
	 * @example 'America/Los_Angeles'
	 */
	timezone: z.string().optional(),
	/**
	 * The webinar's topic.
	 * @example 'My Webinar'
	 */
	topic: z.string().max(200).optional(),
	/**
	 * Tracking fields.
	 */
	tracking_fields: z
		.array(
			z.object({
				/**
				 * Tracking fields type.
				 * @example 'field1'
				 */
				field: z.string().optional(),
				/**
				 * Tracking fields value.
				 * @example 'value1'
				 */
				value: z.string().optional(),
				/**
				 * Whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the webinar scheduling options in the Zoom Web Portal or not.
				 *
				 * * `true` - Tracking field is visible.
				 * * `false` - Tracking field is not visible to the users in the webinar options in the Zoom Web Portal but the field was used while scheduling this webinar via API. An invisible tracking field can be used by users while scheduling webinars via API only.
				 * @example true
				 */
				visible: z.boolean().optional(),
			}),
		)
		.optional(),
	/**
	 * Webinar types.
	 *  `5` - Webinar.
	 *  `6` - Recurring webinar with no fixed time.
	 *  `9` - Recurring webinar with a fixed time.
	 * @example 5
	 */
	type: z
		.union([z.literal(5), z.literal(6), z.literal(9)])
		.optional()
		.default(5),
	/**
	 * Whether the webinar is `simulive`.
	 * @example true
	 */
	is_simulive: z.boolean().optional(),
	/**
	 * The previously recorded file's ID for `simulive`.
	 * @example 'f09340e1-cdc3-4eae-9a74-98f9777ed908'
	 */
	record_file_id: z.string().optional(),
	/**
	 * Whether to transition a simulive webinar to live. The host must be present at the time of transition.
	 * @example false
	 */
	transition_to_live: z.boolean().optional(),
	/**
	 * {"enable":false,"time":0,"timeunit":"second"}
	 */
	simulive_delay_start: z
		.object({
			/**
			 * Whether simulive need delay playback.
			 * @example true
			 */
			enable: z.boolean().optional(),
			/**
			 * The time for delayed playback.
			 * @example 10
			 */
			time: z.int().optional(),
			/**
			 * The time unit for delayed playback.
			 * @example 'second or minute'
			 */
			timeunit: z.string().optional(),
		})
		.optional(),
	/**
	 * The platform through which the meeting was created.
	 * * `other` - Created through another platform.
	 * * `open_api` - Created through Open API.
	 * * `web_portal` - Created through the web portal.
	 * @example 'open_api'
	 */
	creation_source: z.enum(["other", "open_api", "web_portal"]).optional(),
});

export const webinarCreateStatus400Schema = z.unknown();

export const webinarCreateStatus404Schema = z.unknown();

export const webinarCreateStatus429Schema = z.unknown();

export const webinarCreateResponseSchema = webinarCreateStatus201Schema;

export const webinarCreateErrorSchema = z.union([
	webinarCreateStatus400Schema,
	webinarCreateStatus404Schema,
	webinarCreateStatus429Schema,
]);

/**
 * Webinar object.
 */
export const webinarCreateBodySchema = z
	.object({
		/**
		 * Webinar description.
		 * @example 'My Webinar'
		 */
		agenda: z.string().optional(),
		/**
		 * Webinar duration, in minutes. Used for scheduled webinars only.
		 * @example 60
		 */
		duration: z.int().optional(),
		/**
		 * The webinar passcode. By default, it can be up to 10 characters in length and may contain alphanumeric characters as well as special characters like !, @, #, and others.
		 *
		 * **Note**
		 * - If the account owner or administrator has configured [Passcode Requirement](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0063160#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode **must** meet those requirements. You can retrieve the requirements using the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API or the [**Get account settings**](/docs/api/accounts/#tag/accounts/GET/accounts/{accountId}/settings) API.
		 * - If the **Passcode** user setting is enabled and `default_passcode` is not explicitly set to `false`, a passcode will be automatically generated when one is not provided.
		 * - If the **Passcode** setting is enabled and [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, a passcode will be automatically generated when one is not provided.
		 * @example '123456'
		 */
		password: z.string().max(10).optional(),
		/**
		 * Determines whether to automatically generate a passcode for the webinar when no passcode is provided and the user's **Passcode** setting is enabled. Defaults to `true`. When set to `false`, webinars will only have a passcode if one is explicitly provided.
		 * @example true
		 */
		default_passcode: z.boolean().optional().default(true),
		/**
		 * Recurrence webinar
		 * Recurrence object. Use this object only for a webinar of type `9`, a recurring webinar with fixed time.
		 */
		recurrence: z
			.object({
				/**
				 * Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as `2017-11-25T12:00:00Z`. Cannot be used with `end_times`.
				 * @example '2022-04-02T15:59:00Z'
				 */
				end_date_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Select how many times the webinar will recur before it is canceled. The maximum number of recurring is 60. Cannot be used with `end_date_time`.
				 * @example 7
				 */
				end_times: z.int().max(60).optional().default(1),
				/**
				 * Use this field **only if you're scheduling a recurring webinar of type `3`** to state which day in a month the webinar should recur. The value range is from 1 to 31.
				 *
				 * For instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.
				 * @example 1
				 */
				monthly_day: z.int().optional(),
				/**
				 * Use this field **only if you're scheduling a recurring webinar of type `3`** to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.**
				 *  `-1` - Last week of the month.
				 *  `1` - First week of the month.
				 *  `2` - Second week of the month.
				 *  `3` - Third week of the month.
				 *  `4` - Fourth week of the month.
				 * @example 1
				 */
				monthly_week: z
					.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				/**
				 * Use this field **only if you're scheduling a recurring webinar of type `3`** to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field.
				 *  `1` - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` - Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 * @example 1
				 */
				monthly_week_day: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
						z.literal(6),
						z.literal(7),
					])
					.optional(),
				/**
				 * Define the interval when the webinar should recur. For instance, to schedule a webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`.
				 *
				 * For a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.
				 * @example 1
				 */
				repeat_interval: z.int().optional(),
				/**
				 * Recurrence webinar types.
				 *  `1` - Daily.
				 *  `2` - Weekly.
				 *  `3` - Monthly.
				 * @example 1
				 */
				type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
				/**
				 * Use this field **only if you're scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat.
				 * The value for this field could be a number between `1` to `7` in string format. For instance, if the webinar should recur on Sunday, provide `1` as the value of this field.
				 *
				 *   **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the webinar should recur on Sundays and Tuesdays, provide `1,3` as the value of this field.
				 *
				 *
				 *  `1`  - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` -  Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 *
				 *
				 * @example '1'
				 */
				weekly_days: z.string().optional(),
			})
			.optional(),
		/**
		 * The email address or user ID of the user to schedule a webinar for.
		 * @example 'jchill@example.com'
		 */
		schedule_for: z.string().optional(),
		/**
		 * Create webinar settings.
		 */
		settings: z
			.object({
				/**
				 * Add additional webinar [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars). Provide this value as an array of [country codes](/docs/api/references/abbreviations/#countries) for the countries available as data center regions in the [**Account Profile**](https://zoom.us/account/setting) interface but have been opted out of in the [user settings](https://zoom.us/profile).
				 *
				 * For example, the data center regions selected in your [**Account Profile**](https://zoom.us/account) are `Europe`, `Hong Kong SAR`, `Australia`, `India`, `Japan`, `China`, `United States`, and `Canada`. However, in the [**My Profile**](https://zoom.us/profile) settings, you did **not** select `India` and `Japan` for meeting and webinar traffic routing.
				 *
				 * To include `India` and `Japan` as additional data centers, use the `[IN, TY]` value for this field.
				 */
				additional_data_center_regions: z.array(z.string()).optional(),
				/**
				 * Allow attendees to join from multiple devices.
				 * @example true
				 */
				allow_multiple_devices: z.boolean().optional(),
				/**
				 * Alternative host emails or IDs. Multiple values separated by comma.
				 * @example 'jchill@example.com;thill@example.com'
				 */
				alternative_hosts: z.string().optional(),
				/**
				 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
				 * @example true
				 */
				alternative_host_update_polls: z.boolean().optional(),
				/**
				 * The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:
				 *
				 *
				 * `0` - Automatically approve.
				 *  `1` - Manually approve.
				 *  `2` - No registration required.
				 * @example 0
				 */
				approval_type: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.optional()
					.default(2),
				/**
				 * Send reminder email to attendees and panelists.
				 */
				attendees_and_panelists_reminder_email_notification: z
					.object({
						/**
						 * * `true` -  Send reminder email to attendees and panelists.
						 *
						 * * `false` - Do not send reminder email to attendees and panelists.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * `0` - No plan.
						 *  `1` - Send 1 hour before webinar.
						 *  `2` - Send 1 day before webinar.
						 *  `3` - Send 1 hour and 1 day before webinar.
						 *  `4` - Send 1 week before webinar.
						 *  `5` - Send 1 hour and 1 week before webinar.
						 *  `6` - Send 1 day and 1 week before webinar.
						 *  `7` - Send 1 hour, 1 day and 1 week before webinar.
						 * @example 0
						 */
						type: z
							.union([
								z.literal(0),
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							])
							.optional(),
					})
					.optional(),
				/**
				 * Determine how participants can join the audio portion of the meeting.(Not supported for simulive webinar.)
				 * @example 'telephony'
				 */
				audio: z
					.union([
						z.literal("both"),
						z.literal("telephony"),
						z.literal("voip"),
						z.literal("thirdParty"),
					])
					.optional()
					.default("both"),
				/**
				 * Third party audio conference information.
				 * @example 'test'
				 */
				audio_conference_info: z.string().max(2048).optional(),
				/**
				 * Meeting authentication domains. This option allows you to specify the rule so that Zoom users whose email address contains a certain domain can join the webinar. You can either provide multiple comma-separated domains, use a wildcard for listing domains, or use both methods.
				 * @example 'example.com'
				 */
				authentication_domains: z.string().optional(),
				/**
				 * Specify the authentication type for users to join a webinar with `meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [**Get user settings**](/docs/api/rest/reference/zoom-api/methods#operation/userSettings) API.
				 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
				 */
				authentication_option: z.string().optional(),
				/**
				 * Automatic recording. Not supported for simulive webinar.
				 *  `local` - Record on local.
				 *  `cloud` -  Record on cloud.
				 *  `none` - Disabled.
				 * @example 'cloud'
				 */
				auto_recording: z
					.union([z.literal("local"), z.literal("cloud"), z.literal("none")])
					.optional()
					.default("none"),
				/**
				 * Close registration after event date.
				 * @deprecated
				 * @example true
				 */
				close_registration: z.boolean().optional(),
				/**
				 * Contact email for registration
				 * @example 'jchill@example.com'
				 */
				contact_email: z.string().optional(),
				/**
				 * Contact name for registration
				 * @example 'Jill Chill'
				 */
				contact_name: z.string().optional(),
				/**
				 * Set the email language.
				 * `en-US`,`de-DE`,`es-ES`,`fr-FR`,`id-ID`,`jp-JP`,`nl-NL`,`pl-PL`,`pt-PT`,`ru-RU`,`tr-TR`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.
				 * @example 'en-US'
				 */
				email_language: z.string().optional(),
				/**
				 * Only signed-in users can join this meeting.
				 *
				 * **This field is deprecated and will not be supported in future.**
				 *
				 *   Instead of this field, use the `meeting_authentication`, `authentication_option`, or `authentication_domains` fields to establish the authentication mechanism for this Webinar.
				 * @deprecated
				 * @example true
				 */
				enforce_login: z.boolean().optional(),
				/**
				 * Only signed-in users with specified domains can join meetings.
				 *
				 * **This field is deprecated and will not be supported in future.**
				 *
				 *   Instead of this field, use the `authentication_domains` field for this webinar.
				 * @deprecated
				 * @example 'example.com'
				 */
				enforce_login_domains: z.string().optional(),
				/**
				 * Send follow-up email to absentees.
				 */
				follow_up_absentees_email_notification: z
					.object({
						/**
						 * * `true` - Send follow-up email to absentees.
						 *
						 * * `false` - Do not send follow-up email to absentees.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * `0` - No plan.
						 *  `1` - Send 1 days after the scheduled end date.
						 *  `2` - Send 2 days after the scheduled end date.
						 *  `3` - Send 3 days after the scheduled end date.
						 *  `4` - Send 4 days after the scheduled end date.
						 *  `5` - Send 5 days after the scheduled end date.
						 *  `6` - Send 6 days after the scheduled end date.
						 *  `7` - Send 7 days after the scheduled end date.
						 * @example 0
						 */
						type: z
							.union([
								z.literal(0),
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							])
							.optional(),
					})
					.optional(),
				/**
				 * Send follow-up email to attendees.
				 */
				follow_up_attendees_email_notification: z
					.object({
						/**
						 * * `true`: Send follow-up email to attendees.
						 *
						 * * `false`: Do not send follow-up email to attendees.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * `0` - No plan.
						 *  `1` - Send 1 day after the scheduled end date.
						 *  `2` - Send 2 days after the scheduled end date.
						 *  `3` - Send 3 days after the scheduled end date.
						 *  `4` - Send 4 days after the scheduled end date.
						 *  `5` - Send 5 days after the scheduled end date.
						 *  `6` - Send 6 days after the scheduled end date.
						 *  `7` - Send 7 days after the scheduled end date.
						 * @example 0
						 */
						type: z
							.union([
								z.literal(0),
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							])
							.optional(),
					})
					.optional(),
				/**
				 * List of global dial-in countries
				 */
				global_dial_in_countries: z.array(z.string()).optional(),
				/**
				 * Default to HD video. Not supported for simulive webinar.
				 * @example false
				 */
				hd_video: z.boolean().optional().default(false),
				/**
				 * Whether HD video for attendees is enabled. This value defaults to `false`. Not supported for simulive webinar.
				 * @example false
				 */
				hd_video_for_attendees: z.boolean().optional().default(false),
				/**
				 * Start video when host joins webinar. Not supported for simulive webinar.
				 * @example true
				 */
				host_video: z.boolean().optional(),
				/**
				 * The webinar's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** This feature is only available for certain Webinar add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar. This is not supported for simulive webinars.
				 */
				language_interpretation: z
					.object({
						/**
						 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the webinar. If not provided, the default value will be based on the user's setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the webinar's language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
									 *
									 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
									 *
									 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
									 * @deprecated
									 * @example 'US,FR'
									 */
									languages: z.string().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
									 *
									 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
									 *
									 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
									 *
									 * **custom_languages**: User-defined languages added by the user.
									 *
									 * For example, an interpreter translating between English and French should use `English,French`.
									 * @example 'English,French'
									 */
									interpreter_languages: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * The webinar's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar.
				 */
				sign_language_interpretation: z
					.object({
						/**
						 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the webinar. If not provided, the default value will be based on the user's setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the webinar's sign language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * The interpreter's sign language.
									 *
									 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/rest/reference/zoom-api/methods#operation/userSettings) API response.
									 * @example 'American'
									 */
									sign_language: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * Require panelists to authenticate to join. If not provided, the default value will be based on the user's setting.
				 * @example true
				 */
				panelist_authentication: z.boolean().optional(),
				/**
				 * Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.
				 * @example true
				 */
				meeting_authentication: z.boolean().optional(),
				/**
				 * Add watermark that identifies the viewing participant. Not supported for simulive webinar. If not provided, the default value will be based on the user's setting.
				 * @example true
				 */
				add_watermark: z.boolean().optional(),
				/**
				 * Add audio watermark that identifies the participants. Not supported for simulive webinar. If not provided, the default value will be based on the user's setting.
				 * @example true
				 */
				add_audio_watermark: z.boolean().optional(),
				/**
				 * Make the webinar on-demand. Not supported for simulive webinar.
				 * @example false
				 */
				on_demand: z.boolean().optional().default(false),
				/**
				 * Send invitation email to panelists. If `false`, do not send invitation email to panelists.
				 * @example true
				 */
				panelists_invitation_email_notification: z.boolean().optional(),
				/**
				 * Start video when panelists join webinar. Not supported for simulive webinar.
				 * @example true
				 */
				panelists_video: z.boolean().optional(),
				/**
				 * Zoom will open a survey page in attendees' browsers after leaving the webinar
				 * @example true
				 */
				post_webinar_survey: z.boolean().optional(),
				/**
				 * Enable practice session.
				 * @example false
				 */
				practice_session: z.boolean().optional().default(false),
				/**
				 * [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
				 */
				question_and_answer: z
					.object({
						/**
						 * * `true` - Allow participants to submit questions.
						 *
						 * * `false` - Do not allow submit questions.
						 * @example true
						 */
						allow_submit_questions: z.boolean().optional(),
						/**
						 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists..
						 *
						 * * `false` - Do not allow anonymous questions.(Not supported for simulive webinar.)
						 * @example true
						 */
						allow_anonymous_questions: z.boolean().optional(),
						/**
						 * Indicate whether you want attendees to be able to view answered questions only or view all questions.
						 *
						 * * `only` - Attendees are able to view answered questions only.
						 *
						 * *  `all` - Attendees are able to view all questions submitted in the Q&amp;A.
						 * @example 'all'
						 */
						answer_questions: z.enum(["only", "all"]).optional(),
						/**
						 * * `true` - Attendees can answer questions or leave a comment in the question thread.
						 *
						 * * `false` - Attendees can not answer questions or leave a comment in the question thread
						 * @example true
						 */
						attendees_can_comment: z.boolean().optional(),
						/**
						 * * `true` - Attendees can click the thumbs up button to bring popular questions to the top of the Q&amp;A window.
						 *
						 * * `false` - Attendees can not click the thumbs up button on questions.
						 * @example true
						 */
						attendees_can_upvote: z.boolean().optional(),
						/**
						 * If simulive webinar,
						 *
						 * * `true` - allow auto-reply to attendees.
						 *
						 * * `false` - don't allow auto-reply to the attendees.
						 * @example true
						 */
						allow_auto_reply: z.boolean().optional(),
						/**
						 * If `allow_auto_reply` = true, the text to be included in the automatic response.
						 * @example 'Thank you for your question. We will get back to you shortly.'
						 */
						auto_reply_text: z.string().optional(),
						/**
						 * * `true` - Enable [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
						 *
						 * * `false` - Disable Q&amp;A for webinar. If not provided, the default value will be based on the user's setting.
						 * @example true
						 */
						enable: z.boolean().optional(),
					})
					.optional(),
				/**
				 * Send confirmation email to registrants.
				 * @example true
				 */
				registrants_confirmation_email: z.boolean().optional(),
				/**
				 * Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.
				 * @example true
				 */
				registrants_email_notification: z.boolean().optional(),
				/**
				 * Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.
				 * @example 100
				 */
				registrants_restrict_number: z.int().min(0).max(20000).optional().default(0),
				/**
				 * Registration types. Only used for recurring webinars with a fixed time.
				 *  `1` - Attendees register once and can attend any of the webinar sessions.
				 *  `2` - Attendees need to register for each session in order to attend.
				 *  `3` - Attendees register once and can choose one or more sessions to attend.
				 * @example 1
				 */
				registration_type: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.default(1),
				/**
				 * Whether to always send 1080p video to attendees. This value defaults to `false`.(Not supported for simulive webinar.)
				 * @example false
				 */
				send_1080p_video_to_attendees: z.boolean().optional().default(false),
				/**
				 * Show social share buttons on the registration page.
				 * @example true
				 */
				show_share_button: z.boolean().optional(),
				/**
				 * Whether to show the webinar's join information on the registration confirmation page. This setting is only applied to webinars with registration enabled.
				 * @example true
				 */
				show_join_info: z.boolean().optional(),
				/**
				 * Survey URL for post webinar survey.
				 * @example 'https://example.com'
				 */
				survey_url: z.string().optional(),
				/**
				 * Whether the **Webinar Session Branding** setting is enabled. This setting lets hosts visually customize a webinar by setting a session background. This also lets hosts set Virtual Background and apply name tags to hosts, alternative hosts, panelists, interpreters, and speakers.
				 * @example true
				 */
				enable_session_branding: z.boolean().optional(),
				/**
				 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. Not supported for simulive webinar. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
				 * @example true
				 */
				request_permission_to_unmute_participants: z.boolean().optional().default(false),
				/**
				 * Whether to allow the host and cohosts to fully control the mute state of participants. Not supported for simulive webinar. If not provided, the default value will be based on the user's setting. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
				 * @example false
				 */
				allow_host_control_participant_mute_state: z.boolean().optional(),
				/**
				 * Whether to include guest's email addresses in webinars' attendee reports.
				 * @example true
				 */
				email_in_attendee_report: z.boolean().optional(),
			})
			.optional(),
		/**
		 * Webinar start time. We support two formats for `start_time` - local time and GMT.
		 *
		 *
		 * To set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.
		 *
		 * To set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](/docs/api/references/abbreviations/#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.
		 *
		 * The `start_time` should only be used for scheduled and / or recurring webinars with fixed time.
		 * @example '2022-03-26T06:44:14Z'
		 */
		start_time: z.iso.datetime({ offset: true }).optional(),
		/**
		 * The webinar template ID to schedule a webinar using a [webinar template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates) or a [admin webinar template](https://support.zoom.us/hc/en-us/articles/8137753618957-Configuring-admin-webinar-templates). For a list of webinar templates, use the [**List webinar templates**](/docs/api/rest/reference/zoom-api/methods#operation/listWebinarTemplates) API.
		 * @example '5Cj3ceXoStO6TGOVvIOVPA=='
		 */
		template_id: z.string().optional(),
		/**
		 * The timezone to assign to the `start_time` value. This field is only used for scheduled or recurring webinars with a fixed time.
		 *
		 * For a list of supported timezones and their formats, see our [timezone list](/docs/api/references/abbreviations/#timezones).
		 * @example 'America/Los_Angeles'
		 */
		timezone: z.string().optional(),
		/**
		 * The webinar's topic.
		 * @example 'My Webinar'
		 */
		topic: z.string().optional(),
		/**
		 * Tracking fields.
		 */
		tracking_fields: z
			.array(
				z.object({
					/**
					 * Tracking fields type.
					 * @example 'field1'
					 */
					field: z.string(),
					/**
					 * Tracking fields value.
					 * @example 'value1'
					 */
					value: z.string().optional(),
				}),
			)
			.optional(),
		/**
		 * Webinar types.
		 *  `5` - Webinar.
		 *  `6` - Recurring webinar with no fixed time.
		 *  `9` - Recurring webinar with a fixed time.
		 * @example 5
		 */
		type: z
			.union([z.literal(5), z.literal(6), z.literal(9)])
			.optional()
			.default(5),
		/**
		 * Whether to set the webinar to simulive.
		 * @example true
		 */
		is_simulive: z.boolean().optional(),
		/**
		 * The previously recorded file's ID for `simulive`.
		 * @example 'f09340e1-cdc3-4eae-9a74-98f9777ed908'
		 */
		record_file_id: z.string().optional(),
		/**
		 * Whether to transition a simulive webinar to live. The host must be present at the time of transition.
		 * @example false
		 */
		transition_to_live: z.boolean().optional(),
		/**
		 * {"enable":false,"time":0,"timeunit":"second"}
		 */
		simulive_delay_start: z
			.object({
				/**
				 * Whether simulive need delay playback.
				 * @example true
				 */
				enable: z.boolean().optional(),
				/**
				 * The time for delayed playback
				 * If the time unit is seconds, then the maximum value is 60 and the minimum value is 1.
				 * If the time unit is minutes, then the maximum value is 10 and the minimum value is 1.
				 * @example 10
				 */
				time: z.int().optional(),
				/**
				 * The time unit for delayed playback
				 * `second` - The time unit for delayed playback is seconds.
				 * `minute` - The time unit for delayed playback is minutes.
				 * @example 'second'
				 */
				timeunit: z.enum(["second", "minute"]).optional().default("second"),
			})
			.optional(),
	})
	.optional();

export const webinarCreatePathSchema = z.object({
	userId: webinarCreatePathUserIdSchema,
});

/**
 * The webinar's ID or universally unique ID (UUID).
 * @example '95204914252'
 */
export const webinarPathWebinarIdSchema = z.string();

/**
 * Unique identifier for an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences. When you create a recurring Webinar using [**Create a webinar**](/docs/api-reference/zoom-api/methods#operation/webinarCreate) API, you can retrieve the Occurrence ID from the response of the API call.
 * @example '1648538280000'
 */
export const webinarQueryOccurrenceIdSchema = z.string().optional();

/**
 * Set the value of this field to `true` to view webinar details of all previous occurrences of a recurring webinar.
 * @example true
 */
export const webinarQueryShowPreviousOccurrencesSchema = z.boolean().optional();

/**
 * Webinar object.
 */
export const webinarStatus200Schema = z.object({
	/**
	 * The meeting host's email address.
	 * @example 'jchill@example.com'
	 */
	host_email: z.email().optional(),
	/**
	 * ID of the user set as host of webinar.
	 * @example '30R7kT7bTIKSNUFEuH_Qlg'
	 */
	host_id: z.string().optional(),
	/**
	 * The webinar ID in **long** format, represented as int64 data type in JSON, also known as the webinar number.
	 * @example 97871060099
	 */
	id: z.int().optional(),
	/**
	 * The webinar template's unique identifier. Use this field only if you would like to [schedule the webinar using an existing template](https://support.zoom.us/hc/en-us/articles/115001079746-Webinar-Templates#schedule). The value of this field can be retrieved from [**List webinar templates**](/docs/api/rest/reference/zoom-api/methods#operation/listWebinarTemplates) API.
	 * You must provide the user ID of the host instead of the email address in the `userId` path parameter in order to use a template for scheduling a webinar.
	 * @example 'ull6574eur'
	 */
	template_id: z.string().optional(),
	/**
	 * Unique webinar ID. Each webinar instance generates its own webinar UUID. After a webinar ends, a new UUID is generated for the next instance of the webinar. Retrieve a list of UUIDs from past webinar instances using the [**List past webinar instances**](/docs/api-reference/zoom-api/methods#operation/pastWebinars) API. [Double encode](/docs/api/using-zoom-apis/#meeting-id-and-uuid) your UUID when using it for API calls if the UUID begins with a `/` or contains `//` in it.
	 *
	 *
	 * @example 'm3WqMkvuRXyYqH+eKWhk9w=='
	 */
	uuid: z.string().optional(),
	/**
	 * Webinar agenda.
	 * @example 'My webinar'
	 */
	agenda: z.string().optional(),
	/**
	 * Create time.
	 * @example '2022-03-26T07:18:32Z'
	 */
	created_at: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Webinar duration.
	 * @example 60
	 */
	duration: z.int().optional(),
	/**
	 * The URL that registrants can use to register for a webinar. This field is only returned for webinars that have enabled registration.
	 * @example 'https://example.com/webinar/register/7ksAkRCoEpt1Jm0wa-E6lICLur9e7Lde5oW6'
	 */
	registration_url: z.string().optional(),
	/**
	 * URL to join the webinar. Only share this URL with the users who should be invited to the webinar.
	 * @example 'https://example.com/j/11111'
	 */
	join_url: z.string().optional(),
	/**
	 * Array of occurrence objects.
	 */
	occurrences: z
		.array(
			z.object({
				/**
				 * Duration.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * The occurrence ID, a unique identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
				/**
				 * Start time.
				 * @example '2022-03-25T07:46:00Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Occurrence status.
				 *  `available` - Available occurrence.
				 *  `deleted` -  Deleted occurrence.
				 * @example 'available'
				 */
				status: z.enum(["available", "deleted"]).optional(),
			}),
		)
		.optional(),
	/**
	 * Webinar passcode. Passcode may only contain the characters [a-z A-Z 0-9 @ - _ * !]. Maximum of 10 characters.
	 *
	 * If **Webinar Passcode** setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request.
	 *
	 *  **Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements.
	 *
	 *  If the requirements are enabled, you can view those requirements by calling the [**Get account settings**](/docs/api/rest/reference/account/methods/#operation/accountSettings) API.
	 * @example '123456'
	 */
	password: z.string().max(10).optional(),
	/**
	 * Encrypted passcode for third party endpoints (H323/SIP).
	 * @example '8pEkRweVXPV3Ob2KJYgFTRlDtl1gSn.1'
	 */
	encrypted_passcode: z.string().optional(),
	/**
	 * H.323/SIP room system passcode.
	 * @example '123456'
	 */
	h323_passcode: z.string().optional(),
	/**
	 * Recurrence webinar
	 * Recurrence object. Use this object only for a webinar of type `9` - a recurring webinar with fixed time.
	 */
	recurrence: z
		.object({
			/**
			 * Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. Cannot be used with `end_times`.
			 * @example '2022-04-02T15:59:00Z'
			 */
			end_date_time: z.iso.datetime({ offset: true }).optional(),
			/**
			 * How many times the webinar will recur before it is canceled. The maximum number of recurring is 60. Cannot be used with `end_date_time`.
			 * @example 7
			 */
			end_times: z.int().max(60).optional().default(1),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.
			 *
			 * For instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.
			 * @example 1
			 */
			monthly_day: z.int().optional(),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.**
			 *  `-1` - Last week of the month.
			 *  `1` - First week of the month.
			 *  `2` - Second week of the month.
			 *  `3` - Third week of the month.
			 *  `4` - Fourth week of the month.
			 * @example 1
			 */
			monthly_week: z
				.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
				.optional(),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field.
			 *  `1` - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` - Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 * @example 1
			 */
			monthly_week_day: z
				.union([
					z.literal(1),
					z.literal(2),
					z.literal(3),
					z.literal(4),
					z.literal(5),
					z.literal(6),
					z.literal(7),
				])
				.optional(),
			/**
			 * Define the interval when the webinar should recur. For instance, to schedule a webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`.
			 *
			 * For a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.
			 * @example 1
			 */
			repeat_interval: z.int().optional(),
			/**
			 * Recurrence webinar types.
			 *  `1` - Daily.
			 *  `2` - Weekly.
			 *  `3` - Monthly.
			 * @example 1
			 */
			type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
			/**
			 * Use this field **only if you're scheduling a recurring webinar of type** `2` to state which days of the week the webinar should repeat.
			 *   The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `1` as the value of this field.
			 *
			 *   **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `1,3` as the value of this field.
			 *
			 *
			 *  `1`  - Sunday.
			 *  `2` - Monday.
			 *  `3` - Tuesday.
			 *  `4` -  Wednesday.
			 *  `5` -  Thursday.
			 *  `6` - Friday.
			 *  `7` - Saturday.
			 *
			 *
			 * @example '1'
			 */
			weekly_days: z.string().optional(),
		})
		.optional(),
	/**
	 * Webinar settings.
	 */
	settings: z
		.object({
			/**
			 * Add more webinar [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars). Provide this value as an array of [country codes](/docs/api/references/abbreviations/#countries) for the countries available as data center regions in the [**Account Profile**](https://zoom.us/account/setting) interface but have been opted out of in the [user settings](https://zoom.us/profile).
			 *
			 * For example, the data center regions selected in your [**Account Profile**](https://zoom.us/account) are `Europe`, `Hong Kong SAR`, `Australia`, `India`, `Japan`, `China`, `United States`, and `Canada`. However, in the [**My Profile**](https://zoom.us/profile) settings, you did **not** select `India` and `Japan` for meeting and webinar traffic routing.
			 *
			 * To include `India` and `Japan` as additional data centers, use the `[IN, TY]` value for this field.
			 */
			additional_data_center_regions: z.array(z.string()).optional(),
			/**
			 * Allow attendees to join from multiple devices.
			 * @example true
			 */
			allow_multiple_devices: z.boolean().optional(),
			/**
			 * Alternative host emails or IDs. Multiple values separated by comma.
			 * @example 'jchill@example.com'
			 */
			alternative_hosts: z.string().optional(),
			/**
			 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
			 * @example true
			 */
			alternative_host_update_polls: z.boolean().optional(),
			/**
			 * `0` - Automatically approve.
			 *  `1` - Manually approve.
			 *  `2` - No registration required.
			 * @example 0
			 */
			approval_type: z
				.union([z.literal(0), z.literal(1), z.literal(2)])
				.optional()
				.default(2),
			/**
			 * Send reminder email to attendees and panelists.
			 */
			attendees_and_panelists_reminder_email_notification: z
				.object({
					/**
					 * * `true` - Send reminder email to attendees and panelists.
					 *
					 * * `false` - Do not send reminder email to attendees and panelists.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * `0` - No plan.
					 *  `1` - Send 1 hour before webinar.
					 *  `2` - Send 1 day before webinar.
					 *  `3` - Send 1 hour and 1 day before webinar.
					 *  `4` - Send 1 week before webinar.
					 *  `5` - Send 1 hour and 1 week before webinar.
					 *  `6` - Send 1 day and 1 week before webinar.
					 *  `7` - Send 1 hour, 1 day and 1 week before webinar.
					 * @example 0
					 */
					type: z
						.union([
							z.literal(0),
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(4),
							z.literal(5),
							z.literal(6),
							z.literal(7),
						])
						.optional(),
				})
				.optional(),
			/**
			 * Determine how participants can join the audio portion of the webinar.
			 * @example 'telephony'
			 */
			audio: z
				.union([
					z.literal("both"),
					z.literal("telephony"),
					z.literal("voip"),
					z.literal("thirdParty"),
				])
				.optional()
				.default("both"),
			/**
			 * Third party audio conference info.
			 * @example 'test'
			 */
			audio_conference_info: z.string().max(2048).optional(),
			/**
			 * If user has configured [**Sign Into Zoom with Specified Domains**](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.
			 * @example 'example.com'
			 */
			authentication_domains: z.string().optional(),
			/**
			 * Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).
			 * @example 'Sign in to Zoom'
			 */
			authentication_name: z.string().optional(),
			/**
			 * Webinar authentication option ID.
			 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
			 */
			authentication_option: z.string().optional(),
			/**
			 * Automatic recording.
			 *  `local` - Record on local.
			 *  `cloud` -  Record on cloud.
			 *  `none` - Disabled.
			 * @example 'cloud'
			 */
			auto_recording: z
				.union([z.literal("local"), z.literal("cloud"), z.literal("none")])
				.optional()
				.default("none"),
			/**
			 * Close registration after event date.
			 * @deprecated
			 * @example true
			 */
			close_registration: z.boolean().optional(),
			/**
			 * Contact email for registration.
			 * @example 'jchill@example.com'
			 */
			contact_email: z.string().optional(),
			/**
			 * Contact name for registration.
			 * @example 'Jill Chill'
			 */
			contact_name: z.string().optional(),
			/**
			 * Set the email language.
			 * `en-US`, `de-DE`, `es-ES`, `fr-FR`, `jp-JP`, `pt-PT`, `ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, or `vi-VN`.
			 * @example 'en-US'
			 */
			email_language: z.string().optional(),
			/**
			 * Only signed in users can join this meeting.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option` and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the webinar.
			 * @deprecated
			 * @example true
			 */
			enforce_login: z.boolean().optional(),
			/**
			 * Only signed in users with specified domains can join meetings.
			 *
			 * **This field is deprecated and will not be supported in the future.**
			 *
			 *  As an alternative, use the `meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the webinar.
			 * @deprecated
			 * @example 'example.com'
			 */
			enforce_login_domains: z.string().optional(),
			/**
			 * Send follow-up email to absentees.
			 */
			follow_up_absentees_email_notification: z
				.object({
					/**
					 * * `true` - Send follow-up email to absentees.
					 *
					 * * `false` - Do not send follow-up email to absentees.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * `0` - No plan.
					 *  `1` - Send 1 days after the scheduled end date.
					 *  `2` - Send 2 days after the scheduled end date.
					 *  `3` - Send 3 days after the scheduled end date.
					 *  `4` - Send 4 days after the scheduled end date.
					 *  `5` - Send 5 days after the scheduled end date.
					 *  `6` - Send 6 days after the scheduled end date.
					 *  `7` - Send 7 days after the scheduled end date.
					 * @example 0
					 */
					type: z
						.union([
							z.literal(0),
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(4),
							z.literal(5),
							z.literal(6),
							z.literal(7),
						])
						.optional(),
				})
				.optional(),
			/**
			 * Send follow-up email to attendees.
			 */
			follow_up_attendees_email_notification: z
				.object({
					/**
					 * * `true` - Send follow-up email to attendees.
					 *
					 * * `false` - Do not send follow-up email to attendees.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * `0` - No plan.
					 *  `1` - Send 1 day after the scheduled end date.
					 *  `2` - Send 2 days after the scheduled end date.
					 *  `3` - Send 3 days after the scheduled end date.
					 *  `4` - Send 4 days after the scheduled end date.
					 *  `5` - Send 5 days after the scheduled end date.
					 *  `6` - Send 6 days after the scheduled end date.
					 *  `7` - Send 7 days after the scheduled end date.
					 * @example 0
					 */
					type: z
						.union([
							z.literal(0),
							z.literal(1),
							z.literal(2),
							z.literal(3),
							z.literal(4),
							z.literal(5),
							z.literal(6),
							z.literal(7),
						])
						.optional(),
				})
				.optional(),
			/**
			 * List of global dial-in countries.
			 */
			global_dial_in_countries: z.array(z.string()).optional(),
			/**
			 * A list of available dial-in numbers for different countries or regions.
			 */
			global_dial_in_numbers: z
				.array(
					z.object({
						/**
						 * The number's city.
						 * @example 'New York'
						 */
						city: z.string().optional(),
						/**
						 * The country code.
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Full name of country.
						 * @example 'US'
						 */
						country_name: z.string().optional(),
						/**
						 * Dial-in phone number.
						 * @example '+1 1000200200'
						 */
						number: z.string().optional(),
						/**
						 * Dial-in number type.
						 * @example 'toll'
						 */
						type: z.enum(["toll", "tollfree", "premium"]).optional(),
					}),
				)
				.optional(),
			/**
			 * Default to HD video.
			 * @example false
			 */
			hd_video: z.boolean().optional().default(false),
			/**
			 * Whether HD video for attendees is enabled.
			 * @example false
			 */
			hd_video_for_attendees: z.boolean().optional().default(false),
			/**
			 * Start video when the host joins the webinar.
			 * @example true
			 */
			host_video: z.boolean().optional(),
			/**
			 * The webinar's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** This feature is only available for certain Webinar add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar. This is not supported for simulive webinars.
			 */
			language_interpretation: z
				.object({
					/**
					 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the webinar.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the webinar's language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
								 *
								 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
								 *
								 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
								 * @deprecated
								 * @example 'US,FR'
								 */
								languages: z.string().optional(),
								/**
								 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
								 *
								 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
								 *
								 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
								 *
								 * **custom_languages**: User-defined languages added by the user.
								 *
								 * For example, an interpreter translating between English and French should use `English,French`.
								 * @example 'English,French'
								 */
								interpreter_languages: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * The webinar's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
			 *
			 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar.
			 */
			sign_language_interpretation: z
				.object({
					/**
					 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the webinar.
					 * @example true
					 */
					enable: z.boolean().optional(),
					/**
					 * Information about the webinar's sign language interpreters.
					 */
					interpreters: z
						.array(
							z.object({
								/**
								 * The interpreter's email address.
								 * @example 'interpreter@example.com'
								 */
								email: z.email().optional(),
								/**
								 * The interpreter's sign language.
								 *
								 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/api-reference/zoom-api/methods#operation/userSettings) API response.
								 * @example 'American'
								 */
								sign_language: z.string().optional(),
							}),
						)
						.optional(),
				})
				.optional(),
			/**
			 * Require panelists to authenticate to join.
			 * @example true
			 */
			panelist_authentication: z.boolean().optional(),
			/**
			 * Only authenticated users can join the webinar.
			 * @example true
			 */
			meeting_authentication: z.boolean().optional(),
			/**
			 * Add watermark that identifies the viewing participant.
			 * @example true
			 */
			add_watermark: z.boolean().optional(),
			/**
			 * Add audio watermark that identifies the participants.
			 * @example true
			 */
			add_audio_watermark: z.boolean().optional(),
			/**
			 * Make the webinar on-demand.
			 * @example false
			 */
			on_demand: z.boolean().optional().default(false),
			/**
			 * Send invitation email to panelists. If `false`, do not send invitation email to panelists.
			 * @example true
			 */
			panelists_invitation_email_notification: z.boolean().optional(),
			/**
			 * Start video when panelists join webinar.
			 * @example true
			 */
			panelists_video: z.boolean().optional(),
			/**
			 * Zoom will open a survey page in attendees' browsers after leaving the webinar.
			 * @example true
			 */
			post_webinar_survey: z.boolean().optional(),
			/**
			 * Enable practice session.
			 * @example false
			 */
			practice_session: z.boolean().optional().default(false),
			/**
			 * [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
			 */
			question_and_answer: z
				.object({
					/**
					 * * `true` - Allow participants to submit questions.
					 *
					 * * `false` - Do not allow submit questions.
					 * @example true
					 */
					allow_submit_questions: z.boolean().optional(),
					/**
					 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists.
					 *
					 * * `false` - Do not allow anonymous questions.
					 * @example true
					 */
					allow_anonymous_questions: z.boolean().optional(),
					/**
					 * Indicate whether you want attendees to be able to view answered questions only or view all questions.
					 *
					 * * `only` - Attendees are able to view answered questions only.
					 *
					 * *  `all` - Attendees are able to view all questions submitted in the Q&amp;A.
					 * @example 'all'
					 */
					answer_questions: z.enum(["only", "all"]).optional(),
					/**
					 * * `true` - Attendees can answer questions or leave a comment in the question thread.
					 *
					 * * `false` - Attendees can not answer questions or leave a comment in the question thread
					 * @example true
					 */
					attendees_can_comment: z.boolean().optional(),
					/**
					 * * `true` - Attendees can click the thumbs up button to bring popular questions to the top of the Q&amp;A window.
					 *
					 * * `false` - Attendees can not click the thumbs up button on questions.
					 * @example true
					 */
					attendees_can_upvote: z.boolean().optional(),
					/**
					 * If simulive webinar,
					 *
					 * * `true` - allow auto-reply to attendees.
					 *
					 * * `false` - don't allow auto-reply to the attendees.
					 * @example true
					 */
					allow_auto_reply: z.boolean().optional(),
					/**
					 * If `allow_auto_reply` = true, the text to be included in the automatic response.
					 * @example 'Thank you for your question. We will get back to you shortly.'
					 */
					auto_reply_text: z.string().optional(),
					/**
					 * * `true` - Enable [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
					 *
					 * * `false` - Disable Q&amp;A for webinar.
					 * @example true
					 */
					enable: z.boolean().optional(),
				})
				.optional(),
			/**
			 * Send confirmation email to registrants
			 * @example true
			 */
			registrants_confirmation_email: z.boolean().optional(),
			/**
			 * Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.
			 * @example true
			 */
			registrants_email_notification: z.boolean().optional(),
			/**
			 * Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.
			 * @example 100
			 */
			registrants_restrict_number: z.int().min(0).max(20000).optional().default(0),
			/**
			 * Registration types. Only used for recurring webinars with a fixed time.
			 *  `1` - Attendees register once and can attend any of the webinar sessions.
			 *  `2` - Attendees need to register for each session in order to attend.
			 *  `3` - Attendees register once and can choose one or more sessions to attend.
			 * @example 1
			 */
			registration_type: z
				.union([z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.default(1),
			/**
			 * Always send 1080p video to attendees.
			 * @example false
			 */
			send_1080p_video_to_attendees: z.boolean().optional().default(false),
			/**
			 * Show social share buttons on the registration page.
			 * @example true
			 */
			show_share_button: z.boolean().optional(),
			/**
			 * Whether to show the webinar's join information on the registration confirmation page. This setting is only applied to webinars with registration enabled.
			 * @example true
			 */
			show_join_info: z.boolean().optional(),
			/**
			 * Survey URL for post webinar survey.
			 * @example 'https://example.com'
			 */
			survey_url: z.string().optional(),
			/**
			 * Whether the **Webinar Session Branding** setting is enabled. This setting lets hosts visually customize a webinar by setting a session background. This also lets hosts use [webinar session branding](https://support.zoom.us/hc/en-us/articles/4836268732045-Using-Webinar-Session-Branding) to set the Virtual Background for and apply name tags to hosts, alternative hosts, panelists, interpreters, and speakers.
			 * @example true
			 */
			enable_session_branding: z.boolean().optional(),
			/**
			 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. Not supported for simulive webinar. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
			 * @example true
			 */
			request_permission_to_unmute_participants: z.boolean().optional(),
			/**
			 * Whether to allow the host and co-hosts to fully control the mute state of participants. Not supported for simulive webinar. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
			 * @example false
			 */
			allow_host_control_participant_mute_state: z.boolean().optional(),
			/**
			 * Whether to include guest's email addresses in webinars' attendee reports.
			 * @example true
			 */
			email_in_attendee_report: z.boolean().optional(),
		})
		.optional(),
	/**
	 * Webinar start time in GMT/UTC.
	 * @example '2022-03-26T07:18:32Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The `start_url` of a webinar is a URL using which a host or an alternative host can start the webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the webinar.
	 *
	 * The expiration time for the `start_url` field listed in the response of the [**Create a webinar**](/docs/api-reference/zoom-api/methods#operation/webinarCreate) API is two hours for all regular users.
	 *
	 * For users created using the `custCreate` option via the [**Create users**](/docs/api-reference/zoom-api/methods#operation/userCreate) API, the expiration time of the `start_url` field is 90 days.
	 *
	 * For security reasons, to retrieve the latest value for the `start_url` field programmatically (after expiry), you must call the [**Get a webinar**](/docs/api-reference/zoom-api/methods#operation/webinar) API and refer to the value of the `start_url` field in the response.
	 *
	 *
	 *
	 * @example 'https://example.com/s/11111'
	 */
	start_url: z.string().optional(),
	/**
	 * Time zone to format `start_time`.
	 * @example 'America/Los_Angeles'
	 */
	timezone: z.string().optional(),
	/**
	 * Webinar topic.
	 * @example 'My Webinar'
	 */
	topic: z.string().max(200).optional(),
	/**
	 * Tracking fields.
	 */
	tracking_fields: z
		.array(
			z.object({
				/**
				 * Tracking fields type.
				 * @example 'field1'
				 */
				field: z.string().optional(),
				/**
				 * Tracking fields value.
				 * @example 'value1'
				 */
				value: z.string().optional(),
				/**
				 * Whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the webinar scheduling options in the Zoom Web Portal or not.
				 *
				 * * `true` - Tracking field is visible.
				 * * `false` - Tracking field is not visible to the users in the webinar options in the Zoom Web Portal but the field was used while scheduling this webinar via API. An invisible tracking field can be used by users while scheduling webinars via API only.
				 * @example true
				 */
				visible: z.boolean().optional(),
			}),
		)
		.optional(),
	/**
	 * Webinar types.
	 *  `5` - Webinar.
	 *  `6` - Recurring webinar with no fixed time.
	 *  `9` - Recurring webinar with a fixed time.
	 * @example 5
	 */
	type: z
		.union([z.literal(5), z.literal(6), z.literal(9)])
		.optional()
		.default(5),
	/**
	 * Whether the webinar is `simulive`.
	 * @example true
	 */
	is_simulive: z.boolean().optional(),
	/**
	 * The previously recorded file's ID for `simulive`.
	 * @example 'f09340e1-cdc3-4eae-9a74-98f9777ed908'
	 */
	record_file_id: z.string().optional(),
	/**
	 * Whether to transition a simulive webinar to live. The host must be present at the time of transition.
	 * @example false
	 */
	transition_to_live: z.boolean().optional(),
	/**
	 * {"enable":false,"time":0,"timeunit":"second"}
	 */
	simulive_delay_start: z
		.object({
			/**
			 * Whether simulive needs to delay playback.
			 * @example true
			 */
			enable: z.boolean().optional(),
			/**
			 * The time for delayed playback.
			 * If the time unit is seconds, then the maximum value is 60 and the minimum value is 1.
			 * If the time unit is minutes, then the maximum value is 10 and the minimum value is 1.
			 * @example 10
			 */
			time: z.int().optional(),
			/**
			 * The time unit for delayed playback.
			 * `second` - The time unit for delayed playback is seconds.
			 * `minute` - The time unit for delayed playback is minutes.
			 * @example 'second'
			 */
			timeunit: z.enum(["second", "minute"]).optional().default("second"),
		})
		.optional(),
	/**
	 * The platform used when creating the meeting.
	 * * `other` - Created through another platform.
	 * * `open_api` - Created through Open API.
	 * * `web_portal` - Created through the web portal.
	 * @example 'open_api'
	 */
	creation_source: z.enum(["other", "open_api", "web_portal"]).optional(),
});

export const webinarStatus400Schema = z.unknown();

export const webinarStatus404Schema = z.unknown();

export const webinarStatus429Schema = z.unknown();

export const webinarResponseSchema = webinarStatus200Schema;

export const webinarErrorSchema = z.union([
	webinarStatus400Schema,
	webinarStatus404Schema,
	webinarStatus429Schema,
]);

export const webinarPathSchema = z.object({
	webinarId: webinarPathWebinarIdSchema,
});

export const webinarQuerySchema = z.object({
	occurrence_id: webinarQueryOccurrenceIdSchema,
	show_previous_occurrences: webinarQueryShowPreviousOccurrencesSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarDeletePathWebinarIdSchema = z.int();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const webinarDeleteQueryOccurrenceIdSchema = z.string().optional();

/**
 * `true` - Notify panelists and registrants about the webinar cancellation via email.
 * `false` - Do not send any email notification to webinar registrants and panelists.
 * The default value of this field is `false`.
 * @example true
 */
export const webinarDeleteQueryCancelWebinarReminderSchema = z.boolean().optional();

export const webinarDeleteStatus204Schema = z.void();

export const webinarDeleteStatus400Schema = z.unknown();

export const webinarDeleteStatus404Schema = z.unknown();

export const webinarDeleteStatus429Schema = z.unknown();

export const webinarDeleteResponseSchema = webinarDeleteStatus204Schema;

export const webinarDeleteErrorSchema = z.union([
	webinarDeleteStatus400Schema,
	webinarDeleteStatus404Schema,
	webinarDeleteStatus429Schema,
]);

export const webinarDeletePathSchema = z.object({
	webinarId: webinarDeletePathWebinarIdSchema,
});

export const webinarDeleteQuerySchema = z.object({
	occurrence_id: webinarDeleteQueryOccurrenceIdSchema,
	cancel_webinar_reminder: webinarDeleteQueryCancelWebinarReminderSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarUpdatePathWebinarIdSchema = z.int();

/**
 * Webinar occurrence ID. Support change of agenda, start time, duration, and settings `host_video`, `panelist_video`, `hd_video, watermark`, `auto_recording`.
 * @example '1648538280000'
 */
export const webinarUpdateQueryOccurrenceIdSchema = z.string().optional();

export const webinarUpdateStatus204Schema = z.void();

export const webinarUpdateStatus400Schema = z.unknown();

export const webinarUpdateStatus404Schema = z.unknown();

export const webinarUpdateStatus429Schema = z.unknown();

export const webinarUpdateResponseSchema = webinarUpdateStatus204Schema;

export const webinarUpdateErrorSchema = z.union([
	webinarUpdateStatus400Schema,
	webinarUpdateStatus404Schema,
	webinarUpdateStatus429Schema,
]);

/**
 * Webinar.
 */
export const webinarUpdateBodySchema = z
	.object({
		/**
		 * Webinar description.
		 * @example 'My Webinar'
		 */
		agenda: z.string().optional(),
		/**
		 * Webinar duration, in minutes. Used for scheduled webinar only.
		 * @example 60
		 */
		duration: z.int().optional(),
		/**
		 * Webinar passcode. Passcode may only contain the characters [a-z A-Z 0-9 @ - _ * !]. Maximum of 10 characters.
		 *
		 * If **Webinar Passcode** setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request.
		 *
		 *  **Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements.
		 *
		 *  If the requirements are enabled, you can view those requirements by calling the [**Get account settings**](/docs/api/rest/reference/account/methods/#operation/accountSettings) API.
		 * @example '123456'
		 */
		password: z.string().max(10).optional(),
		/**
		 * The user's email address or `userId` to schedule a webinar for.
		 * @example 'jchill@example.com'
		 */
		schedule_for: z.string().optional(),
		/**
		 * Recurrence object. Use this object only for a meeting with type `8`, a recurring meeting with fixed time.
		 */
		recurrence: z
			.object({
				/**
				 * Select the final date when the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. Cannot be used with `end_times`.
				 * @example '2022-04-02T15:59:00Z'
				 */
				end_date_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Select how many times the webinar will recur before it is canceled. The maximum number of recurring is 60. Cannot be used with `end_date_time`.
				 * @example 7
				 */
				end_times: z.int().max(60).optional().default(1),
				/**
				 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.
				 *
				 * If you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. If you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.
				 * @example 1
				 */
				monthly_day: z.int().optional().default(1),
				/**
				 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.**
				 *  `-1` - Last week of the month.
				 *  `1` - First week of the month.
				 *  `2` - Second week of the month.
				 *  `3` - Third week of the month.
				 *  `4` - Fourth week of the month.
				 * @example 1
				 */
				monthly_week: z
					.union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
					.optional(),
				/**
				 * Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field.
				 *
				 *
				 *  `1` - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` - Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 * @example 1
				 */
				monthly_week_day: z
					.union([
						z.literal(1),
						z.literal(2),
						z.literal(3),
						z.literal(4),
						z.literal(5),
						z.literal(6),
						z.literal(7),
					])
					.optional(),
				/**
				 * Define the interval when the meeting should recur. If you would like to schedule a meeting that recurs every two months, set the value of this field as `2` and the value of the `type` parameter as `3`.
				 *
				 * For a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.
				 *
				 *
				 * @example 1
				 */
				repeat_interval: z.int().optional(),
				/**
				 * Recurrence meeting types.
				 *  `1` - Daily.
				 *  `2` - Weekly.
				 *  `3` - Monthly.
				 * @example 1
				 */
				type: z.union([z.literal(1), z.literal(2), z.literal(3)]),
				/**
				 * This field is required **if you're scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat.
				 *
				 *   The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `1` as the value of this field.
				 *
				 *   **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `1,3` as the value of this field.
				 *
				 *
				 *  `1`  - Sunday.
				 *  `2` - Monday.
				 *  `3` - Tuesday.
				 *  `4` -  Wednesday.
				 *  `5` -  Thursday.
				 *  `6` - Friday.
				 *  `7` - Saturday.
				 * @example '1'
				 */
				weekly_days: z.enum(["1", "2", "3", "4", "5", "6", "7"]).optional().default("1"),
			})
			.optional(),
		/**
		 * Webinar settings.
		 */
		settings: z
			.object({
				/**
				 * Add more webinar [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars). Provide this value as an array of [country codes](/docs/api/references/abbreviations/#countries) for the countries available as data center regions in the [**Account Profile**](https://zoom.us/account/setting) interface but have been opted out of in the [user settings](https://zoom.us/profile).
				 *
				 * For example, the data center regions selected in your [**Account Profile**](https://zoom.us/account) are `Europe`, `Hong Kong SAR`, `Australia`, `India`, `Japan`, `China`, `United States`, and `Canada`. However, in the [**My Profile**](https://zoom.us/profile) settings, you did **not** select `India` and `Japan` for meeting and webinar traffic routing.
				 *
				 * To include `India` and `Japan` as additional data centers, use the `[IN, TY]` value for this field.
				 */
				additional_data_center_regions: z.array(z.string()).optional(),
				/**
				 * Allow attendees to join from multiple devices.
				 * @example true
				 */
				allow_multiple_devices: z.boolean().optional(),
				/**
				 * Alternative host emails or IDs. Separate multiple values by commas.
				 * @example 'jchill@example.com'
				 */
				alternative_hosts: z.string().optional(),
				/**
				 * Whether the **Allow alternative hosts to add or edit polls** feature is enabled. This requires Zoom version 5.8.0 or higher.
				 * @example true
				 */
				alternative_host_update_polls: z.boolean().optional(),
				/**
				 * `0` - Automatically approve.
				 *  `1` - Manually approve.
				 *  `2` - No registration required.
				 * @example 0
				 */
				approval_type: z
					.union([z.literal(0), z.literal(1), z.literal(2)])
					.optional()
					.default(2),
				/**
				 * Send reminder email to attendees and panelists.
				 */
				attendees_and_panelists_reminder_email_notification: z
					.object({
						/**
						 * * `true` - Send reminder email to attendees and panelists.
						 *
						 * * `false` - Do not send reminder email to attendees and panelists.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * `0` - No plan.
						 *  `1` - Send 1 hour before webinar.
						 *  `2` - Send 1 day before webinar.
						 *  `3` - Send 1 hour and 1 day before webinar.
						 *  `4` - Send 1 week before webinar.
						 *  `5` - Send 1 hour and 1 week before webinar.
						 *  `6` - Send 1 day and 1 week before webinar.
						 *  `7` - Send 1 hour, 1 day and 1 week before webinar.
						 * @example 0
						 */
						type: z
							.union([
								z.literal(0),
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							])
							.optional(),
					})
					.optional(),
				/**
				 * Determine how participants can join the audio portion of the webinar.
				 * @example 'telephony'
				 */
				audio: z
					.union([
						z.literal("both"),
						z.literal("telephony"),
						z.literal("voip"),
						z.literal("thirdParty"),
					])
					.optional()
					.default("both"),
				/**
				 * Third party audio conference info.
				 * @example 'test'
				 */
				audio_conference_info: z.string().max(2048).optional(),
				/**
				 * If user has configured [**Sign Into Zoom with Specified Domains**](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.
				 * @example 'example.com'
				 */
				authentication_domains: z.string().optional(),
				/**
				 * Webinar authentication option ID.
				 * @example 'signIn_D8cJuqWVQ623CI4Q8yQK0Q'
				 */
				authentication_option: z.string().optional(),
				/**
				 * Automatic recording.
				 *  `local` - Record on local.
				 *  `cloud` -  Record on cloud.
				 *  `none` - Disabled.
				 * @example 'cloud'
				 */
				auto_recording: z
					.union([z.literal("local"), z.literal("cloud"), z.literal("none")])
					.optional()
					.default("none"),
				/**
				 * Close registration after event date.
				 * @deprecated
				 * @example true
				 */
				close_registration: z.boolean().optional(),
				/**
				 * Contact email for registration
				 * @example 'jchill@example.com'
				 */
				contact_email: z.string().optional(),
				/**
				 * Contact name for registration
				 * @example 'Jill Chill'
				 */
				contact_name: z.string().optional(),
				/**
				 * Set the email language to one of the following.
				 * `en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.
				 * @example 'en-US'
				 */
				email_language: z.string().optional(),
				/**
				 * Only signed in users can join this meeting.
				 *
				 * **This field is deprecated and will not be supported in the future.**
				 *
				 *  As an alternative, use the ``meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the webinar.
				 * @deprecated
				 * @example true
				 */
				enforce_login: z.boolean().optional(),
				/**
				 * Only signed in users with specified domains can join meetings.
				 *
				 * **This field is deprecated and will not be supported in the future.**
				 *
				 *  As an alternative, use the `meeting_authentication`, `authentication_option`, and `authentication_domains` fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the webinar.
				 * @deprecated
				 * @example 'example.com'
				 */
				enforce_login_domains: z.string().optional(),
				/**
				 * Send follow-up email to absentees.
				 */
				follow_up_absentees_email_notification: z
					.object({
						/**
						 * * `true` - Send follow-up email to absentees.
						 *
						 * * `false` - Do not send follow-up email to absentees.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * `0` - No plan.
						 *  `1` - Send 1 days after the scheduled end date.
						 *  `2` - Send 2 days after the scheduled end date.
						 *  `3` - Send 3 days after the scheduled end date.
						 *  `4` - Send 4 days after the scheduled end date.
						 *  `5` - Send 5 days after the scheduled end date.
						 *  `6` - Send 6 days after the scheduled end date.
						 *  `7` - Send 7 days after the scheduled end date.
						 * @example 0
						 */
						type: z
							.union([
								z.literal(0),
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							])
							.optional(),
					})
					.optional(),
				/**
				 * Send follow-up email to attendees.
				 */
				follow_up_attendees_email_notification: z
					.object({
						/**
						 * * `true` - Send follow-up email to attendees.
						 *
						 * * `false` - Do not send follow-up email to attendees.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * `0` - No plan.
						 *  `1` - Send 1 day after the scheduled end date.
						 *  `2` - Send 2 days after the scheduled end date.
						 *  `3` - Send 3 days after the scheduled end date.
						 *  `4` - Send 4 days after the scheduled end date.
						 *  `5` - Send 5 days after the scheduled end date.
						 *  `6` - Send 6 days after the scheduled end date.
						 *  `7` - Send 7 days after the scheduled end date.
						 * @example 0
						 */
						type: z
							.union([
								z.literal(0),
								z.literal(1),
								z.literal(2),
								z.literal(3),
								z.literal(4),
								z.literal(5),
								z.literal(6),
								z.literal(7),
							])
							.optional(),
					})
					.optional(),
				/**
				 * List of global dial-in countries
				 */
				global_dial_in_countries: z.array(z.string()).optional(),
				/**
				 * Default to HD video.
				 * @example false
				 */
				hd_video: z.boolean().optional().default(false),
				/**
				 * Whether HD video for attendees is enabled.
				 * @example false
				 */
				hd_video_for_attendees: z.boolean().optional().default(false),
				/**
				 * Start video when host joins the webinar.
				 * @example true
				 */
				host_video: z.boolean().optional(),
				/**
				 * The webinar's [language interpretation settings](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** This feature is only available for certain Webinar add-on, Education, and Business and higher plans. If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar. This is not supported for simulive webinars.
				 */
				language_interpretation: z
					.object({
						/**
						 * Whether to enable [language interpretation](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064768) for the webinar.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the webinar's language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two country IDs.
									 *
									 * Only system-supported languages are allowed: `US` (English), `CN` (Chinese), `JP` (Japanese), `DE` (German), `FR` (French), `RU` (Russian), `PT` (Portuguese), `ES` (Spanish), and `KR` (Korean).
									 *
									 * For example, to set an interpreter translating from English to Chinese, use `US,CN`.
									 * @deprecated
									 * @example 'US,FR'
									 */
									languages: z.string().optional(),
									/**
									 * A comma-separated list of the interpreter's languages. The string must contain exactly two languages.
									 *
									 * To get this value, use the `language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/docs/api/users/#tag/users/GET/users/{userId}/settings) API response.
									 *
									 * **languages**: System-supported languages include `English`, `Chinese`, `Japanese`, `German`, `French`, `Russian`, `Portuguese`, `Spanish`, and `Korean`.
									 *
									 * **custom_languages**: User-defined languages added by the user.
									 *
									 * For example, an interpreter translating between English and French should use `English,French`.
									 * @example 'English,French'
									 */
									interpreter_languages: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * The webinar's [sign language interpretation settings](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar). Make sure to add the language in the web portal in order to use it in the API. See link for details.
				 *
				 * **Note:** If this feature is not enabled on the host's account, this setting will **not** be applied to the webinar.
				 */
				sign_language_interpretation: z
					.object({
						/**
						 * Whether to enable [sign language interpretation](https://support.zoom.us/hc/en-us/articles/9644962487309-Using-sign-language-interpretation-in-a-meeting-or-webinar) for the webinar.
						 * @example true
						 */
						enable: z.boolean().optional(),
						/**
						 * Information about the webinar's sign language interpreters.
						 */
						interpreters: z
							.array(
								z.object({
									/**
									 * The interpreter's email address.
									 * @example 'interpreter@example.com'
									 */
									email: z.email().optional(),
									/**
									 * The interpreter's sign language.
									 *
									 *  To get this value, use the `sign_language_interpretation` object's `languages` and `custom_languages` values in the [**Get user settings**](/api-reference/zoom-api/methods#operation/userSettings) API response.
									 * @example 'American'
									 */
									sign_language: z.string().optional(),
								}),
							)
							.optional(),
					})
					.optional(),
				/**
				 * Require panelists to authenticate to join.
				 * @example true
				 */
				panelist_authentication: z.boolean().optional(),
				/**
				 * Only authenticated users can join the webinar.
				 * @example true
				 */
				meeting_authentication: z.boolean().optional(),
				/**
				 * Add watermark that identifies the viewing participant.
				 * @example true
				 */
				add_watermark: z.boolean().optional(),
				/**
				 * Add audio watermark that identifies the participants.
				 * @example true
				 */
				add_audio_watermark: z.boolean().optional(),
				/**
				 * Send notification email to registrants when the host updates a webinar.
				 * @example true
				 */
				notify_registrants: z.boolean().optional(),
				/**
				 * Make the webinar on-demand.
				 * @example false
				 */
				on_demand: z.boolean().optional().default(false),
				/**
				 * Send invitation email to panelists. If `false`, do not send invitation email to panelists.
				 * @example true
				 */
				panelists_invitation_email_notification: z.boolean().optional(),
				/**
				 * Start video when panelists join the webinar.
				 * @example true
				 */
				panelists_video: z.boolean().optional(),
				/**
				 * Zoom will open a survey page in attendees' browsers after leaving the webinar.
				 * @example true
				 */
				post_webinar_survey: z.boolean().optional(),
				/**
				 * Enable practice session.
				 * @example false
				 */
				practice_session: z.boolean().optional().default(false),
				/**
				 * [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
				 */
				question_and_answer: z
					.object({
						/**
						 * * `true` - Allow participants to submit questions.
						 *
						 * * `false` - Do not allow submit questions.
						 * @example true
						 */
						allow_submit_questions: z.boolean().optional(),
						/**
						 * * `true` - Allow participants to send questions without providing their name to the host, co-host, and panelists..
						 *
						 * * `false` - Do not allow anonymous questions.
						 * @example true
						 */
						allow_anonymous_questions: z.boolean().optional(),
						/**
						 * Indicate whether you want attendees to be able to view answered questions only or view all questions.
						 *
						 * * `only` - Attendees are able to view answered questions only.
						 *
						 * *  `all` - Attendees are able to view all questions submitted in the Q&amp;A.
						 * @example 'all'
						 */
						answer_questions: z.enum(["only", "all"]).optional(),
						/**
						 * * `true` - Attendees can answer questions or leave a comment in the question thread.
						 *
						 * * `false` - Attendees can't answer questions or leave a comment in the question thread.
						 * @example true
						 */
						attendees_can_comment: z.boolean().optional(),
						/**
						 * * `true` - Attendees can click the thumbs up button to bring popular questions to the top of the Q&amp;A window.
						 *
						 * * `false` - Attendees can't click the thumbs up button on questions.
						 * @example true
						 */
						attendees_can_upvote: z.boolean().optional(),
						/**
						 * If simulive webinar,
						 *
						 * * `true` - allow auto-reply to attendees.
						 *
						 * * `false` - don't allow auto-reply to the attendees.
						 * @example true
						 */
						allow_auto_reply: z.boolean().optional(),
						/**
						 * If `allow_auto_reply` = true, the text to be included in the automatic response.
						 * @example 'Thank you for your question. We will get back to you shortly.'
						 */
						auto_reply_text: z.string().optional(),
						/**
						 * * `true` - Enable [Q&amp;A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.
						 *
						 * * `false` - Disable Q&amp;A for webinar.
						 * @example true
						 */
						enable: z.boolean().optional(),
					})
					.optional(),
				/**
				 * Send confirmation email to registrants
				 * @example true
				 */
				registrants_confirmation_email: z.boolean().optional(),
				/**
				 * Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.
				 * @example true
				 */
				registrants_email_notification: z.boolean().optional(),
				/**
				 * Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.
				 * @example 100
				 */
				registrants_restrict_number: z.int().min(0).max(20000).optional().default(0),
				/**
				 * Registration types. Only used for recurring webinars with a fixed time.
				 *  `1` - Attendees register once and can attend any of the webinar sessions.
				 *  `2` - Attendees need to register for each session in order to attend.
				 *  `3` - Attendees register once and can choose one or more sessions to attend.
				 * @example 1
				 */
				registration_type: z
					.union([z.literal(1), z.literal(2), z.literal(3)])
					.optional()
					.default(1),
				/**
				 * Always send 1080p video to attendees.
				 * @example false
				 */
				send_1080p_video_to_attendees: z.boolean().optional().default(false),
				/**
				 * Show social share buttons on the registration page.
				 * @example true
				 */
				show_share_button: z.boolean().optional(),
				/**
				 * Whether to show the webinar's join information on the registration confirmation page. This setting is only applied to webinars with registration enabled.
				 * @example true
				 */
				show_join_info: z.boolean().optional(),
				/**
				 * Survey url for post webinar survey
				 * @example 'https://example.com'
				 */
				survey_url: z.string().optional(),
				/**
				 * Whether the **Webinar Session Branding** setting is enabled. This setting lets hosts visually customize a webinar by setting a session background. This also lets hosts use [Webinar Session Branding](https://support.zoom.us/hc/en-us/articles/4836268732045-Using-Webinar-Session-Branding) to set the virtual background for and apply name tags to hosts, alternative hosts, panelists, interpreters, and speakers.
				 * @example true
				 */
				enable_session_branding: z.boolean().optional(),
				/**
				 * Whether to enable the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting) setting. Not supported for simulive webinar. This option cannot be used together with `allow_host_control_participant_mute_state`, only one of the two can be enabled at a time.
				 * @example true
				 */
				request_permission_to_unmute_participants: z.boolean().optional(),
				/**
				 * Whether to allow the host and co-hosts to fully control the mute state of participants. Not supported for simulive webinar. This option cannot be used together with `request_permission_to_unmute_participants`, only one of the two can be enabled at a time.
				 * @example false
				 */
				allow_host_control_participant_mute_state: z.boolean().optional(),
				/**
				 * Whether to include guest's email addresses in webinars' attendee reports.
				 * @example true
				 */
				email_in_attendee_report: z.boolean().optional(),
			})
			.optional(),
		/**
		 * Webinar start time, in the format `yyyy-MM-dd'T'HH:mm:ss'Z'`. Should be in GMT time. In the format `yyyy-MM-dd'T'HH:mm:ss`. This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.
		 * @example '2022-03-26T07:18:32Z'
		 */
		start_time: z.iso.datetime({ offset: true }).optional(),
		/**
		 * The timezone to assign to the `start_time` value. This field is only used for scheduled or recurring webinars with a fixed time.
		 *
		 * For a list of supported timezones and their formats, see our [timezone list](/docs/api/references/abbreviations/#timezones).
		 * @example 'America/Los_Angeles'
		 */
		timezone: z.string().optional(),
		/**
		 * The webinar topic.
		 * @example 'My webinar'
		 */
		topic: z.string().optional(),
		/**
		 * Tracking fields.
		 */
		tracking_fields: z
			.array(
				z.object({
					/**
					 * Tracking fields type.
					 * @example 'field1'
					 */
					field: z.string().optional(),
					/**
					 * Tracking fields value.
					 * @example 'value1'
					 */
					value: z.string().optional(),
				}),
			)
			.optional(),
		/**
		 * Webinar types.
		 *  `5` - webinar.
		 *  `6` - Recurring webinar with no fixed time.
		 *  `9` - Recurring webinar with a fixed time.
		 * @example 5
		 */
		type: z
			.union([z.literal(5), z.literal(6), z.literal(9)])
			.optional()
			.default(5),
		/**
		 * Whether to set the webinar to simulive.
		 * @example true
		 */
		is_simulive: z.boolean().optional(),
		/**
		 * The previously recorded file's ID for `simulive`.
		 * @example 'f09340e1-cdc3-4eae-9a74-98f9777ed908'
		 */
		record_file_id: z.string().optional(),
		/**
		 * Whether to transition a simulive webinar to live. The host must be present at the time of transition.
		 * @example false
		 */
		transition_to_live: z.boolean().optional(),
		/**
		 * {"enable":false,"time":0,"timeunit":"second"}
		 */
		simulive_delay_start: z
			.object({
				/**
				 * Whether simulive need delay playback.
				 * @example true
				 */
				enable: z.boolean().optional(),
				/**
				 * The time for delayed playback.
				 * If the time unit is seconds, then the maximum value is 60 and the minimum value is 1.
				 * If the time unit is minutes, then the maximum value is 10 and the minimum value is 1.
				 * @example 10
				 */
				time: z.int().optional(),
				/**
				 * The time unit for delayed playback.
				 * `second` - The time unit for delayed playback is seconds.
				 * `minute` - The time unit for delayed playback is minutes.
				 * @example 'second'
				 */
				timeunit: z.enum(["second", "minute"]).optional().default("second"),
			})
			.optional(),
	})
	.optional();

export const webinarUpdatePathSchema = z.object({
	webinarId: webinarUpdatePathWebinarIdSchema,
});

export const webinarUpdateQuerySchema = z.object({
	occurrence_id: webinarUpdateQueryOccurrenceIdSchema,
});

/**
 * The webinar's unique identifier.
 * @example '97871060099'
 */
export const addBatchWebinarRegistrantsPathWebinarIdSchema = z.string();

export const addBatchWebinarRegistrantsStatus201Schema = z.object({
	registrants: z
		.array(
			z.object({
				/**
				 * The registrant's email address.
				 * @example 'jchill@example.com'
				 */
				email: z.string().optional(),
				/**
				 * Unique URL using which registrant can join the webinar.
				 * @example 'https://example.com/j/11111'
				 */
				join_url: z.string().optional(),
				/**
				 * The registrant's unique identifier.
				 * @example '-rOym-zdTHOdbT3A7u7u5g'
				 */
				registrant_id: z.string().optional(),
			}),
		)
		.optional(),
});

export const addBatchWebinarRegistrantsStatus400Schema = z.unknown();

export const addBatchWebinarRegistrantsStatus404Schema = z.unknown();

export const addBatchWebinarRegistrantsStatus429Schema = z.unknown();

export const addBatchWebinarRegistrantsResponseSchema = addBatchWebinarRegistrantsStatus201Schema;

export const addBatchWebinarRegistrantsErrorSchema = z.union([
	addBatchWebinarRegistrantsStatus400Schema,
	addBatchWebinarRegistrantsStatus404Schema,
	addBatchWebinarRegistrantsStatus429Schema,
]);

export const addBatchWebinarRegistrantsBodySchema = z
	.object({
		/**
		 * If a meeting was scheduled with approval_type `1` (manual approval), but you want to automatically approve registrants added via this API, set the value of this field to `true`.
		 *
		 * You **cannot** use this field to change approval setting for a meeting that was originally scheduled with approval_type `0` (automatic approval).
		 * @example true
		 */
		auto_approve: z.boolean().optional(),
		registrants: z
			.array(
				z.object({
					/**
					 * The registrant's email address.
					 * @example 'jchill@example.com'
					 */
					email: z.email(),
					/**
					 * The registrant's first name.
					 * @example 'Jill'
					 */
					first_name: z.string(),
					/**
					 * The registrant's last name.
					 * @example 'Chill'
					 */
					last_name: z.string().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const addBatchWebinarRegistrantsPathSchema = z.object({
	webinarId: addBatchWebinarRegistrantsPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const getWebinarBrandingPathWebinarIdSchema = z.int();

/**
 * Information about the webinar's sessions branding.
 */
export const getWebinarBrandingStatus200Schema = z.object({
	/**
	 * Information about the webinar's [wallpaper] file.
	 */
	wallpaper: z
		.object({
			/**
			 * The wallpaper's file ID.
			 * @example 'zazQjwDuQkS3Q2EprNd7jQ'
			 */
			id: z.string().optional(),
		})
		.optional(),
	/**
	 * Information about the webinar's [virtual background](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background) files.
	 */
	virtual_backgrounds: z
		.array(
			z.object({
				/**
				 * The virtual background's file ID.
				 * @example 'zazQjwDuQkS3Q2EprNd7jQ'
				 */
				id: z.string().optional(),
				/**
				 * The virtual background's file name.
				 * @example 'beach.jpg'
				 */
				name: z.string().optional(),
				/**
				 * Whether the file is the default virtual background file.
				 * @example true
				 */
				is_default: z.boolean().optional(),
			}),
		)
		.optional(),
	/**
	 * Information about the webinar's name tag.
	 */
	name_tags: z
		.array(
			z.object({
				/**
				 * The name tag's ID.
				 * @example 'zazQjwDuQkS3Q2EprNd7jQ'
				 */
				id: z.string().optional(),
				/**
				 * The name tag's name.
				 * @example 'name'
				 */
				name: z.string().optional(),
				/**
				 * The name tag's text color.
				 * @example '0e72ed'
				 */
				text_color: z.string().optional(),
				/**
				 * The name tag's accent color.
				 * @example '0e72ed'
				 */
				accent_color: z.string().optional(),
				/**
				 * The name tag's background color.
				 * @example '0e72ed'
				 */
				background_color: z.string().optional(),
				/**
				 * Whether the file is the default name tag or not.
				 * @example true
				 */
				is_default: z.boolean().optional(),
			}),
		)
		.optional(),
});

export const getWebinarBrandingStatus400Schema = z.unknown();

export const getWebinarBrandingStatus404Schema = z.unknown();

export const getWebinarBrandingStatus429Schema = z.unknown();

export const getWebinarBrandingResponseSchema = getWebinarBrandingStatus200Schema;

export const getWebinarBrandingErrorSchema = z.union([
	getWebinarBrandingStatus400Schema,
	getWebinarBrandingStatus404Schema,
	getWebinarBrandingStatus429Schema,
]);

export const getWebinarBrandingPathSchema = z.object({
	webinarId: getWebinarBrandingPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const createWebinarBrandingNameTagPathWebinarIdSchema = z.int();

export const createWebinarBrandingNameTagStatus201Schema = z.object({
	/**
	 * The name tag's ID.
	 * @example 'J0sFXN2PSOCGrqTqLRwgAQ'
	 */
	id: z.string().optional(),
	/**
	 * The name tag's name.
	 * @example 'name'
	 */
	name: z.string().optional(),
	/**
	 * The name tag's text color.
	 * @example '0e72ed'
	 */
	text_color: z.string().optional(),
	/**
	 * The name tag's accent color.
	 * @example '0e72ed'
	 */
	accent_color: z.string().optional(),
	/**
	 * The name tag's background_color color.
	 * @example '0e72ed'
	 */
	background_color: z.string().optional(),
	/**
	 * Whether the name tag is the default name tag or not.
	 * @example true
	 */
	is_default: z.boolean().optional(),
});

export const createWebinarBrandingNameTagStatus400Schema = z.unknown();

export const createWebinarBrandingNameTagStatus404Schema = z.unknown();

export const createWebinarBrandingNameTagStatus429Schema = z.unknown();

export const createWebinarBrandingNameTagResponseSchema =
	createWebinarBrandingNameTagStatus201Schema;

export const createWebinarBrandingNameTagErrorSchema = z.union([
	createWebinarBrandingNameTagStatus400Schema,
	createWebinarBrandingNameTagStatus404Schema,
	createWebinarBrandingNameTagStatus429Schema,
]);

/**
 * Name tag information
 */
export const createWebinarBrandingNameTagBodySchema = z
	.object({
		/**
		 * The name tag's name.
		 *
		 * **Note:** This value cannot exceed more than 50 characters.
		 * @example 'name'
		 */
		name: z.string(),
		/**
		 * The name tag's text color.
		 * @example '0e72ed'
		 */
		text_color: z.string(),
		/**
		 * The name tag's accent color.
		 * @example '0e72ed'
		 */
		accent_color: z.string(),
		/**
		 * The name tag's background color.
		 * @example '0e72ed'
		 */
		background_color: z.string(),
		/**
		 * Whether set the name tag as the default name tag or not.
		 * @example true
		 */
		is_default: z.boolean().optional().default(false),
		/**
		 * Whether to set the name tag as the new default for all panelists or not. This includes panelists not currently assigned a default name tag.
		 * @example true
		 */
		set_default_for_all_panelists: z.boolean().optional().default(true),
	})
	.optional();

export const createWebinarBrandingNameTagPathSchema = z.object({
	webinarId: createWebinarBrandingNameTagPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const deleteWebinarBrandingNameTagPathWebinarIdSchema = z.int();

/**
 * A comma-separated list of the name tag IDs to delete.
 * @example 'zazQjwDuQkS3Q2EprNd7jQ,AsfE0cx2TFSfqqKbE0BUZg'
 */
export const deleteWebinarBrandingNameTagQueryNameTagIdsSchema = z.string().optional();

export const deleteWebinarBrandingNameTagStatus204Schema = z.void();

export const deleteWebinarBrandingNameTagStatus400Schema = z.unknown();

export const deleteWebinarBrandingNameTagStatus404Schema = z.unknown();

export const deleteWebinarBrandingNameTagStatus429Schema = z.unknown();

export const deleteWebinarBrandingNameTagResponseSchema =
	deleteWebinarBrandingNameTagStatus204Schema;

export const deleteWebinarBrandingNameTagErrorSchema = z.union([
	deleteWebinarBrandingNameTagStatus400Schema,
	deleteWebinarBrandingNameTagStatus404Schema,
	deleteWebinarBrandingNameTagStatus429Schema,
]);

export const deleteWebinarBrandingNameTagPathSchema = z.object({
	webinarId: deleteWebinarBrandingNameTagPathWebinarIdSchema,
});

export const deleteWebinarBrandingNameTagQuerySchema = z.object({
	name_tag_ids: deleteWebinarBrandingNameTagQueryNameTagIdsSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const updateWebinarBrandingNameTagPathWebinarIdSchema = z.int();

/**
 * The name tag's ID.
 * @example 'J0sFXN2PSOCGrqTqLRwgAQ'
 */
export const updateWebinarBrandingNameTagPathNameTagIdSchema = z.string();

export const updateWebinarBrandingNameTagStatus204Schema = z.void();

export const updateWebinarBrandingNameTagStatus400Schema = z.unknown();

export const updateWebinarBrandingNameTagStatus404Schema = z.unknown();

export const updateWebinarBrandingNameTagStatus429Schema = z.unknown();

export const updateWebinarBrandingNameTagResponseSchema =
	updateWebinarBrandingNameTagStatus204Schema;

export const updateWebinarBrandingNameTagErrorSchema = z.union([
	updateWebinarBrandingNameTagStatus400Schema,
	updateWebinarBrandingNameTagStatus404Schema,
	updateWebinarBrandingNameTagStatus429Schema,
]);

/**
 * Name tag information.
 */
export const updateWebinarBrandingNameTagBodySchema = z
	.object({
		/**
		 * The name tag's name.
		 *
		 * **Note:** This value cannot exceed more than 50 characters.
		 * @example 'name'
		 */
		name: z.string().optional(),
		/**
		 * The name tag's text color.
		 * @example '0e72ed'
		 */
		text_color: z.string().optional(),
		/**
		 * The name tag's accent color.
		 * @example '0e72ed'
		 */
		accent_color: z.string().optional(),
		/**
		 * The name tag's background color.
		 * @example '0e72ed'
		 */
		background_color: z.string().optional(),
		/**
		 * Whether set the name tag as the default name tag or not.
		 * @example true
		 */
		is_default: z.boolean().optional().default(false),
		/**
		 * Whether to set the name tag as the new default for all panelists or not, including panelists not currently assigned a default name tag.
		 * @example true
		 */
		set_default_for_all_panelists: z.boolean().optional().default(true),
	})
	.optional();

export const updateWebinarBrandingNameTagPathSchema = z.object({
	webinarId: updateWebinarBrandingNameTagPathWebinarIdSchema,
	nameTagId: updateWebinarBrandingNameTagPathNameTagIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const uploadWebinarBrandingVBPathWebinarIdSchema = z.int();

export const uploadWebinarBrandingVBStatus201Schema = z.object({
	/**
	 * The virtual background file's ID.
	 * @example 'J0sFXN2PSOCGrqTqLRwgAQ'
	 */
	id: z.string().optional(),
	/**
	 * The virtual background file's name.
	 * @example 'beach.jpg'
	 */
	name: z.string().optional(),
	/**
	 * Whether the file is the default virtual background file.
	 * @example true
	 */
	is_default: z.boolean().optional(),
	/**
	 * The virtual background file's size, in bytes.
	 * @example 524288
	 */
	size: z.int().optional(),
	/**
	 * The virtual background file's file type.
	 * * `image` - An image file.
	 * @example 'image'
	 */
	type: z.enum(["image"]).optional(),
});

export const uploadWebinarBrandingVBStatus400Schema = z.unknown();

export const uploadWebinarBrandingVBStatus404Schema = z.unknown();

export const uploadWebinarBrandingVBStatus429Schema = z.unknown();

export const uploadWebinarBrandingVBResponseSchema = uploadWebinarBrandingVBStatus201Schema;

export const uploadWebinarBrandingVBErrorSchema = z.union([
	uploadWebinarBrandingVBStatus400Schema,
	uploadWebinarBrandingVBStatus404Schema,
	uploadWebinarBrandingVBStatus429Schema,
]);

export const uploadWebinarBrandingVBBodySchema = z
	.object({
		/**
		 * The vvirtual background's file path, in binary format.
		 * @example 'Vm0wd2QyUXlVWGxXYTJoV1YwZG9WVll3Wkc5alJsWjBUVlpPV0Zac2JETlhhMUpUVmpGYWMySkVUbGhoTWsweFZqQmFTMk15U2tWVWJHaG9UVmhDVVZadGVGWmxSbGw1Vkd0c2FsSnRhRzlVVjNOM1pVWmFkR05GZEZSTlZUVkpWbTEwYTFkSFNrZGpSVGxhWWxoU1RGWnNXbUZrUjA1R1pFWlNUbFpYZHpGV2EyUXdZekpHVjFOdVVsWmhlbXhoVm1wT2IyRkdjRmRYYlVaclVqRmFTVnBGV2xOVWJGcFZWbXhzVjFaNlFYaFdSRXBIVWpGT2RWVnNXbWxTTW1odlZtMXdUMkl5UmtkWGJHUllZbGhTV0ZSV2FFTlRiR3QzV2tSU1ZrMXJjRmhWTW5oelZqRmFObEZZYUZkU1JWcDZWbXBHVDJSV1ZuUmhSazVzWWxob1dGWnRNSGhPUjFGM1RVaG9hbEp0VWxsWmJHaFRWMFpTVjFkdFJteFdiVko1VmpKNFQyRkdXbk5qU0d4WFRWZG9NMVpxUmtwbGJVWklZVVpvVjJKV1NrbFdiWEJIVkRGa1YyTkZaR2hTTW5oVVZGY3hiMWRzV1hoWGJYUk9VbTE0V0ZVeGFHOWhiRXBYVjJ4U1dtSkdXbWhaTVZwelkyeHdSMVJyTlZOaWEwcElWbXBLTkZReFdsaFRhMlJxVWtWYVYxWnFUa05YUmxweFVtdHdiR0pWV2tsWlZWcHJZVWRGZUdOSE9WZFdSVXBvVmtSS1QyUkdUbkphUmxKcFZqTm9kbFpHVm05Uk1XUlhWMWhvWVZKRlNtRldha1pIVGtaWmVHRkhPVmRpVlhCSlZsZDRjMWR0U2tkWGJXaFhUVVp3ZWxreWVIZFNNVkowWlVaa2FWSXpZM2hXTW5oWFZqRlJlRmRZWkU1WFJYQllXVmR6TVZsV1VsWlhibVJYVW14d2VGVnRNVWRXTURGeVRsVm9WMUo2UmtoV1ZFWkxWakpPUmxac1pHbFNNVVYzVmxaU1IxbFdXbkpOVmxwWFlYcFdWRlZyVmtaT1VUMDk='
		 */
		file: z.instanceof(Blob),
		/**
		 * Whether set the file as the default virtual background file.
		 * @example true
		 */
		default: z.boolean().optional().default(false),
		/**
		 * Whether to set the virtual background file as the new default for all panelists. This includes panelists not currently assigned a default virtual background.
		 * @example true
		 */
		set_default_for_all_panelists: z.boolean().optional().default(true),
	})
	.optional();

export const uploadWebinarBrandingVBPathSchema = z.object({
	webinarId: uploadWebinarBrandingVBPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const deleteWebinarBrandingVBPathWebinarIdSchema = z.int();

/**
 * A comma-separated list of the virtual background file IDs to delete.
 * @example 'zazQjwDuQkS3Q2EprNd7jQ,AsfE0cx2TFSfqqKbE0BUZg'
 */
export const deleteWebinarBrandingVBQueryIdsSchema = z.string().optional();

export const deleteWebinarBrandingVBStatus204Schema = z.void();

export const deleteWebinarBrandingVBStatus400Schema = z.unknown();

export const deleteWebinarBrandingVBStatus404Schema = z.unknown();

export const deleteWebinarBrandingVBStatus429Schema = z.unknown();

export const deleteWebinarBrandingVBResponseSchema = deleteWebinarBrandingVBStatus204Schema;

export const deleteWebinarBrandingVBErrorSchema = z.union([
	deleteWebinarBrandingVBStatus400Schema,
	deleteWebinarBrandingVBStatus404Schema,
	deleteWebinarBrandingVBStatus429Schema,
]);

export const deleteWebinarBrandingVBPathSchema = z.object({
	webinarId: deleteWebinarBrandingVBPathWebinarIdSchema,
});

export const deleteWebinarBrandingVBQuerySchema = z.object({
	ids: deleteWebinarBrandingVBQueryIdsSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const setWebinarBrandingVBPathWebinarIdSchema = z.int();

/**
 * The virtual background file ID to update.
 * @example 'zazQjwDuQkS3Q2EprNd7jQ'
 */
export const setWebinarBrandingVBQueryIdSchema = z.string().optional();

/**
 * Whether to set the virtual background file as the new default for all panelists. This includes panelists not currently assigned a default virtual background.
 * @example true
 */
export const setWebinarBrandingVBQuerySetDefaultForAllPanelistsSchema = z.boolean().optional();

export const setWebinarBrandingVBStatus204Schema = z.void();

export const setWebinarBrandingVBStatus400Schema = z.unknown();

export const setWebinarBrandingVBStatus404Schema = z.unknown();

export const setWebinarBrandingVBStatus429Schema = z.unknown();

export const setWebinarBrandingVBResponseSchema = setWebinarBrandingVBStatus204Schema;

export const setWebinarBrandingVBErrorSchema = z.union([
	setWebinarBrandingVBStatus400Schema,
	setWebinarBrandingVBStatus404Schema,
	setWebinarBrandingVBStatus429Schema,
]);

export const setWebinarBrandingVBPathSchema = z.object({
	webinarId: setWebinarBrandingVBPathWebinarIdSchema,
});

export const setWebinarBrandingVBQuerySchema = z.object({
	id: setWebinarBrandingVBQueryIdSchema,
	set_default_for_all_panelists: setWebinarBrandingVBQuerySetDefaultForAllPanelistsSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const uploadWebinarBrandingWallpaperPathWebinarIdSchema = z.int();

export const uploadWebinarBrandingWallpaperStatus201Schema = z.object({
	/**
	 * The wallpaper file's ID.
	 * @example 'zazQjwDuQkS3Q2EprNd7jQ'
	 */
	id: z.string().optional(),
	/**
	 * The wallpaper file's name.
	 * @example 'logo.jpg'
	 */
	name: z.string().optional(),
	/**
	 * The wallpaper file's size, in bytes.
	 * @example 262144
	 */
	size: z.int().optional(),
	/**
	 * The wallpaper file's file type.
	 * * `image` - An image file.
	 * @example 'image'
	 */
	type: z.enum(["image"]).optional(),
});

export const uploadWebinarBrandingWallpaperStatus400Schema = z.unknown();

export const uploadWebinarBrandingWallpaperStatus404Schema = z.unknown();

export const uploadWebinarBrandingWallpaperStatus429Schema = z.unknown();

export const uploadWebinarBrandingWallpaperResponseSchema =
	uploadWebinarBrandingWallpaperStatus201Schema;

export const uploadWebinarBrandingWallpaperErrorSchema = z.union([
	uploadWebinarBrandingWallpaperStatus400Schema,
	uploadWebinarBrandingWallpaperStatus404Schema,
	uploadWebinarBrandingWallpaperStatus429Schema,
]);

export const uploadWebinarBrandingWallpaperBodySchema = z
	.object({
		/**
		 * The wallpaper's file path, in binary format.
		 */
		file: z.instanceof(Blob),
	})
	.optional();

export const uploadWebinarBrandingWallpaperPathSchema = z.object({
	webinarId: uploadWebinarBrandingWallpaperPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const deleteWebinarBrandingWallpaperPathWebinarIdSchema = z.int();

export const deleteWebinarBrandingWallpaperStatus204Schema = z.void();

export const deleteWebinarBrandingWallpaperStatus400Schema = z.unknown();

export const deleteWebinarBrandingWallpaperStatus404Schema = z.unknown();

export const deleteWebinarBrandingWallpaperStatus429Schema = z.unknown();

export const deleteWebinarBrandingWallpaperResponseSchema =
	deleteWebinarBrandingWallpaperStatus204Schema;

export const deleteWebinarBrandingWallpaperErrorSchema = z.union([
	deleteWebinarBrandingWallpaperStatus400Schema,
	deleteWebinarBrandingWallpaperStatus404Schema,
	deleteWebinarBrandingWallpaperStatus429Schema,
]);

export const deleteWebinarBrandingWallpaperPathSchema = z.object({
	webinarId: deleteWebinarBrandingWallpaperPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarInviteLinksCreatePathWebinarIdSchema = z.int();

/**
 * Invite Links
 * Invite links response.
 */
export const webinarInviteLinksCreateStatus201Schema = z.object({
	/**
	 * The attendee list.
	 */
	attendees: z
		.array(
			z.object({
				/**
				 * The URL to join the meeting.
				 * @example 'https://example.com/j/11111'
				 */
				join_url: z.string().optional(),
				/**
				 * The user's display name.
				 * @example 'Jill Chill'
				 */
				name: z.string().optional(),
			}),
		)
		.min(1)
		.max(500)
		.optional(),
});

export const webinarInviteLinksCreateStatus400Schema = z.unknown();

export const webinarInviteLinksCreateStatus404Schema = z.unknown();

export const webinarInviteLinksCreateStatus429Schema = z.unknown();

export const webinarInviteLinksCreateResponseSchema = webinarInviteLinksCreateStatus201Schema;

export const webinarInviteLinksCreateErrorSchema = z.union([
	webinarInviteLinksCreateStatus400Schema,
	webinarInviteLinksCreateStatus404Schema,
	webinarInviteLinksCreateStatus429Schema,
]);

/**
 * Invite links
 * Webinar invite link object.
 */
export const webinarInviteLinksCreateBodySchema = z
	.object({
		/**
		 * The attendees list.
		 */
		attendees: z
			.array(
				z.object({
					/**
					 * User display name.
					 * @example 'Jill Chill'
					 */
					name: z.string().max(64),
					/**
					 * Whether to disable participant video when joining the meeting. If not provided or set to `false`, the participant video will follow the meeting's default settings.
					 * @example false
					 */
					disable_video: z.boolean().optional().default(false),
					/**
					 * Whether to disable participant audio when joining the meeting. If not provided or set to `false`, the participant audio will follow the meeting's default settings.
					 * @example false
					 */
					disable_audio: z.boolean().optional().default(false),
				}),
			)
			.min(1)
			.max(500)
			.optional(),
		/**
		 * The invite link's expiration time, in seconds.
		 *
		 * This value defaults to `7200`.
		 * @example 1000
		 */
		ttl: z.int().min(0).max(7776000).optional().default(7200),
	})
	.optional();

export const webinarInviteLinksCreatePathSchema = z.object({
	webinarId: webinarInviteLinksCreatePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarLiveStreamingJoinTokenPathWebinarIdSchema = z.int();

/**
 * Information about the webinar's join token.
 */
export const webinarLiveStreamingJoinTokenStatus200Schema = z.object({
	/**
	 * The number of seconds the join token is valid for before it expires. This value always returns `120`.
	 * @example 120
	 */
	expire_in: z.literal(120).optional(),
	/**
	 * The join token.
	 * @example '2njt50mj'
	 */
	token: z.string().optional(),
});

export const webinarLiveStreamingJoinTokenStatus400Schema = z.unknown();

export const webinarLiveStreamingJoinTokenStatus404Schema = z.unknown();

export const webinarLiveStreamingJoinTokenStatus429Schema = z.unknown();

export const webinarLiveStreamingJoinTokenResponseSchema =
	webinarLiveStreamingJoinTokenStatus200Schema;

export const webinarLiveStreamingJoinTokenErrorSchema = z.union([
	webinarLiveStreamingJoinTokenStatus400Schema,
	webinarLiveStreamingJoinTokenStatus404Schema,
	webinarLiveStreamingJoinTokenStatus429Schema,
]);

export const webinarLiveStreamingJoinTokenPathSchema = z.object({
	webinarId: webinarLiveStreamingJoinTokenPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarLocalArchivingArchiveTokenPathWebinarIdSchema = z.int();

/**
 * Information about the webinar's local archive token.
 */
export const webinarLocalArchivingArchiveTokenStatus200Schema = z.object({
	/**
	 * The number of seconds the archive token is valid for before it expires. This value always returns `120`.
	 * @example 120
	 */
	expire_in: z.literal(120).optional(),
	/**
	 * The archive token.
	 * @example '2njt50mj'
	 */
	token: z.string().optional(),
});

export const webinarLocalArchivingArchiveTokenStatus400Schema = z.unknown();

export const webinarLocalArchivingArchiveTokenStatus404Schema = z.unknown();

export const webinarLocalArchivingArchiveTokenStatus429Schema = z.unknown();

export const webinarLocalArchivingArchiveTokenResponseSchema =
	webinarLocalArchivingArchiveTokenStatus200Schema;

export const webinarLocalArchivingArchiveTokenErrorSchema = z.union([
	webinarLocalArchivingArchiveTokenStatus400Schema,
	webinarLocalArchivingArchiveTokenStatus404Schema,
	webinarLocalArchivingArchiveTokenStatus429Schema,
]);

export const webinarLocalArchivingArchiveTokenPathSchema = z.object({
	webinarId: webinarLocalArchivingArchiveTokenPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarLocalRecordingJoinTokenPathWebinarIdSchema = z.int();

/**
 * Information about the webinar's local recorder join token.
 */
export const webinarLocalRecordingJoinTokenStatus200Schema = z.object({
	/**
	 * The number of seconds the join token is valid for before it expires. This value always returns `120`.
	 * @example 120
	 */
	expire_in: z.literal(120).optional(),
	/**
	 * The join token.
	 * @example '2njt50mj'
	 */
	token: z.string().optional(),
});

export const webinarLocalRecordingJoinTokenStatus400Schema = z.unknown();

export const webinarLocalRecordingJoinTokenStatus404Schema = z.unknown();

export const webinarLocalRecordingJoinTokenStatus429Schema = z.unknown();

export const webinarLocalRecordingJoinTokenResponseSchema =
	webinarLocalRecordingJoinTokenStatus200Schema;

export const webinarLocalRecordingJoinTokenErrorSchema = z.union([
	webinarLocalRecordingJoinTokenStatus400Schema,
	webinarLocalRecordingJoinTokenStatus404Schema,
	webinarLocalRecordingJoinTokenStatus429Schema,
]);

export const webinarLocalRecordingJoinTokenPathSchema = z.object({
	webinarId: webinarLocalRecordingJoinTokenPathWebinarIdSchema,
});

/**
 * The webinar's unique ID.
 * @example '95204914252'
 */
export const getWebinarLiveStreamDetailsPathWebinarIdSchema = z.string();

export const getWebinarLiveStreamDetailsStatus200Schema = z.object({
	/**
	 * Live streaming page URL. This is the URL using which anyone can view the live stream of the webinar.
	 * @example 'https://example.com/livestream/123'
	 */
	page_url: z.string().optional(),
	/**
	 * Stream key.
	 * @example 'contact-it@example.com'
	 */
	stream_key: z.string().optional(),
	/**
	 * Stream URL.
	 * @example 'https://example.com/livestream'
	 */
	stream_url: z.string().optional(),
	/**
	 * The number of pixels in each dimension that the video camera can display.
	 * @example '720p'
	 */
	resolution: z.string().optional(),
});

export const getWebinarLiveStreamDetailsStatus400Schema = z.unknown();

export const getWebinarLiveStreamDetailsStatus404Schema = z.unknown();

export const getWebinarLiveStreamDetailsStatus429Schema = z.unknown();

export const getWebinarLiveStreamDetailsResponseSchema = getWebinarLiveStreamDetailsStatus200Schema;

export const getWebinarLiveStreamDetailsErrorSchema = z.union([
	getWebinarLiveStreamDetailsStatus400Schema,
	getWebinarLiveStreamDetailsStatus404Schema,
	getWebinarLiveStreamDetailsStatus429Schema,
]);

export const getWebinarLiveStreamDetailsPathSchema = z.object({
	webinarId: getWebinarLiveStreamDetailsPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarLiveStreamUpdatePathWebinarIdSchema = z.int();

export const webinarLiveStreamUpdateStatus204Schema = z.void();

export const webinarLiveStreamUpdateStatus400Schema = z.unknown();

export const webinarLiveStreamUpdateStatus404Schema = z.unknown();

export const webinarLiveStreamUpdateStatus429Schema = z.unknown();

export const webinarLiveStreamUpdateResponseSchema = webinarLiveStreamUpdateStatus204Schema;

export const webinarLiveStreamUpdateErrorSchema = z.union([
	webinarLiveStreamUpdateStatus400Schema,
	webinarLiveStreamUpdateStatus404Schema,
	webinarLiveStreamUpdateStatus429Schema,
]);

/**
 * Webinar
 */
export const webinarLiveStreamUpdateBodySchema = z
	.object({
		/**
		 * The webinar live stream page's URL.
		 * @example 'https://example.com/livestream/123'
		 */
		page_url: z.url().max(1024),
		/**
		 * The webinar live stream name and key.
		 * @example 'contact-it@example.com'
		 */
		stream_key: z.string().max(512),
		/**
		 * The webinar live stream URL.
		 * @example 'https://example.com/livestream'
		 */
		stream_url: z.string().max(1024),
		/**
		 * The number of pixels in each dimension that the video camera can display, required when a user enables 1080p. Use a value of `720p` or `1080p`
		 * @example '720p'
		 */
		resolution: z.string().optional(),
	})
	.optional();

export const webinarLiveStreamUpdatePathSchema = z.object({
	webinarId: webinarLiveStreamUpdatePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarLiveStreamStatusUpdatePathWebinarIdSchema = z.int();

export const webinarLiveStreamStatusUpdateStatus204Schema = z.void();

export const webinarLiveStreamStatusUpdateStatus400Schema = z.unknown();

export const webinarLiveStreamStatusUpdateStatus404Schema = z.unknown();

export const webinarLiveStreamStatusUpdateStatus429Schema = z.unknown();

export const webinarLiveStreamStatusUpdateResponseSchema =
	webinarLiveStreamStatusUpdateStatus204Schema;

export const webinarLiveStreamStatusUpdateErrorSchema = z.union([
	webinarLiveStreamStatusUpdateStatus400Schema,
	webinarLiveStreamStatusUpdateStatus404Schema,
	webinarLiveStreamStatusUpdateStatus429Schema,
]);

/**
 * Webinar
 */
export const webinarLiveStreamStatusUpdateBodySchema = z
	.object({
		/**
		 * Update the live stream's status.
		 * * `start` - Start a webinar live stream.
		 * * `stop` - Stop an ongoing webinar live stream.
		 * @example 'start'
		 */
		action: z.enum(["start", "stop"]).optional(),
		/**
		 * Update the live stream session's settings. **Only** settings for a stopped live stream can be updated.
		 */
		settings: z
			.object({
				/**
				 * Display the name of the active speaker during a live stream.
				 * @example true
				 */
				active_speaker_name: z.boolean().optional(),
				/**
				 * Display the live stream's name.
				 * @example 'Jill Chill'
				 */
				display_name: z.string().min(1).max(50).optional(),
				/**
				 * The livestream's closed caption type for this session.
				 * * `burnt-in` - Burnt in captions.
				 * * `embedded` - Embedded captions.
				 * * `off` - Turn off captions.
				 * @example 'burnt-in'
				 */
				close_caption: z.enum(["burnt-in", "embedded", "off"]).optional().default("burnt-in"),
			})
			.optional(),
	})
	.optional();

export const webinarLiveStreamStatusUpdatePathSchema = z.object({
	webinarId: webinarLiveStreamStatusUpdatePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPanelistsPathWebinarIdSchema = z.int();

/**
 * Panelist List
 * Webinar panelist.
 */
export const webinarPanelistsStatus200Schema = z.object({
	/**
	 * List of panelist objects.
	 */
	panelists: z
		.array(
			z
				.object({
					/**
					 * Panelist's ID.
					 * @example 'Tg2b6GhcQKKbV7nSCbDKug'
					 */
					id: z.string().optional(),
				})
				.extend({
					/**
					 * Panelist's email. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
					 * @example 'jchill@example.com'
					 */
					email: z.email().optional(),
					/**
					 * The panelist's full name.
					 *
					 * **Note** This value cannot exceed more than 12 Chinese characters.
					 * @example 'Jill Chill'
					 */
					name: z.string().optional(),
				})
				.extend({
					/**
					 * Join URL.
					 * @example 'https://example.com/j/11111'
					 */
					join_url: z.string().optional(),
				})
				.extend({
					/**
					 * The virtual background's ID.
					 * @example 'xHhPyb8ERMCmiC5njPjFdQ'
					 */
					virtual_background_id: z.string().optional(),
					/**
					 * The name tag ID to bind.
					 * @example 'xHhPyb8ERMCmiC5njPjFdQ'
					 */
					name_tag_id: z.string().optional(),
					/**
					 * The panelist's name to display in the name tag.
					 * @example 'name'
					 */
					name_tag_name: z.string().optional(),
					/**
					 * The pronouns to display in the name tag.
					 * @example 'pronouns'
					 */
					name_tag_pronouns: z.string().optional(),
					/**
					 * The description for the name tag, such as the person's title.
					 * @example 'description'
					 */
					name_tag_description: z.string().optional(),
				}),
		)
		.optional(),
	/**
	 * Total records.
	 * @example 1
	 */
	total_records: z.int().optional(),
});

export const webinarPanelistsStatus400Schema = z.unknown();

export const webinarPanelistsStatus404Schema = z.unknown();

export const webinarPanelistsStatus429Schema = z.unknown();

export const webinarPanelistsResponseSchema = webinarPanelistsStatus200Schema;

export const webinarPanelistsErrorSchema = z.union([
	webinarPanelistsStatus400Schema,
	webinarPanelistsStatus404Schema,
	webinarPanelistsStatus429Schema,
]);

export const webinarPanelistsPathSchema = z.object({
	webinarId: webinarPanelistsPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPanelistCreatePathWebinarIdSchema = z.int();

export const webinarPanelistCreateStatus201Schema = z.object({
	/**
	 * Webinar ID.
	 * @example '95204914252'
	 */
	id: z.string().optional(),
	/**
	 * The time when the panelist was added.
	 * @example '2022-03-26T07:30:16Z'
	 */
	updated_at: z.iso.datetime({ offset: true }).optional(),
});

export const webinarPanelistCreateStatus400Schema = z.unknown();

export const webinarPanelistCreateStatus404Schema = z.unknown();

export const webinarPanelistCreateStatus429Schema = z.unknown();

export const webinarPanelistCreateResponseSchema = webinarPanelistCreateStatus201Schema;

export const webinarPanelistCreateErrorSchema = z.union([
	webinarPanelistCreateStatus400Schema,
	webinarPanelistCreateStatus404Schema,
	webinarPanelistCreateStatus429Schema,
]);

/**
 * Webinar panelist.
 */
export const webinarPanelistCreateBodySchema = z
	.object({
		/**
		 * List of panelist objects.
		 */
		panelists: z
			.array(
				z
					.object({
						/**
						 * Panelist's email. See the [email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
						 * @example 'jchill@example.com'
						 */
						email: z.email().optional(),
						/**
						 * The panelist's full name.
						 *
						 * **Note:** This value cannot exceed more than 12 Chinese characters.
						 * @example 'Jill Chill'
						 */
						name: z.string().optional(),
					})
					.extend({
						/**
						 * The virtual background ID to bind.
						 * @example 'xHhPyb8ERMCmiC5njPjFdQ'
						 */
						virtual_background_id: z.string().optional(),
						/**
						 * The name tag ID to bind.
						 * @example 'xHhPyb8ERMCmiC5njPjFdQ'
						 */
						name_tag_id: z.string().optional(),
						/**
						 * The panelist's name to display in the name tag.
						 * @example 'xHhPyb8ERMCmiC5njPjFdQ'
						 */
						name_tag_name: z.string().optional(),
						/**
						 * The pronouns to display in the name tag.
						 * @example 'pronouns'
						 */
						name_tag_pronouns: z.string().optional(),
						/**
						 * The description for the name tag, such the person's title.
						 * @example 'description'
						 */
						name_tag_description: z.string().optional(),
					}),
			)
			.optional(),
	})
	.optional();

export const webinarPanelistCreatePathSchema = z.object({
	webinarId: webinarPanelistCreatePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPanelistsDeletePathWebinarIdSchema = z.int();

export const webinarPanelistsDeleteStatus204Schema = z.void();

export const webinarPanelistsDeleteStatus400Schema = z.unknown();

export const webinarPanelistsDeleteStatus404Schema = z.unknown();

export const webinarPanelistsDeleteStatus429Schema = z.unknown();

export const webinarPanelistsDeleteResponseSchema = webinarPanelistsDeleteStatus204Schema;

export const webinarPanelistsDeleteErrorSchema = z.union([
	webinarPanelistsDeleteStatus400Schema,
	webinarPanelistsDeleteStatus404Schema,
	webinarPanelistsDeleteStatus429Schema,
]);

export const webinarPanelistsDeletePathSchema = z.object({
	webinarId: webinarPanelistsDeletePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPanelistDeletePathWebinarIdSchema = z.int();

/**
 * The panelist's ID or email.
 * @example 'Tg2b6GhcQKKbV7nSCbDKug'
 */
export const webinarPanelistDeletePathPanelistIdSchema = z.string();

export const webinarPanelistDeleteStatus204Schema = z.void();

export const webinarPanelistDeleteStatus400Schema = z.unknown();

export const webinarPanelistDeleteStatus404Schema = z.unknown();

export const webinarPanelistDeleteStatus429Schema = z.unknown();

export const webinarPanelistDeleteResponseSchema = webinarPanelistDeleteStatus204Schema;

export const webinarPanelistDeleteErrorSchema = z.union([
	webinarPanelistDeleteStatus400Schema,
	webinarPanelistDeleteStatus404Schema,
	webinarPanelistDeleteStatus429Schema,
]);

export const webinarPanelistDeletePathSchema = z.object({
	webinarId: webinarPanelistDeletePathWebinarIdSchema,
	panelistId: webinarPanelistDeletePathPanelistIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPollsPathWebinarIdSchema = z.int();

/**
 * Whether to query for polls with the **Anonymous** option enabled:
 * * `true` &mdash; Query for polls with the **Anonymous** option enabled.
 * * `false` &mdash; Do not query for polls with the **Anonymous** option enabled.
 * @example true
 */
export const webinarPollsQueryAnonymousSchema = z.boolean().optional();

/**
 * Poll List
 * The poll List.
 */
export const webinarPollsStatus200Schema = z.object({
	/**
	 * An array of polls.
	 */
	polls: z
		.array(
			z
				.object({
					/**
					 * The poll ID.
					 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
					 */
					id: z.string().optional(),
					/**
					 * The status of the webinar poll:
					 * `notstart` - Poll not started
					 * `started` - Poll started
					 * `ended` - Poll ended
					 * `sharing` - Sharing poll results
					 * `deactivated` - Poll deactivated
					 * @example 'notstart'
					 */
					status: z.enum(["notstart", "started", "ended", "sharing", "deactivated"]).optional(),
				})
				.extend({
					/**
					 * Whether meeting participants answer poll questions anonymously.
					 *
					 * This value defaults to `false`.
					 * @example true
					 */
					anonymous: z.boolean().optional().default(false),
					/**
					 * The type of poll:
					 * * `1` &mdash; Poll.
					 * * `2` &mdash; Advanced Poll. This feature must be enabled in your Zoom account.
					 * * `3` &mdash; Quiz. This feature must be enabled in your Zoom account.
					 *
					 *  This value defaults to `1`.
					 * @example 2
					 */
					poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
					/**
					 * The information about the poll's questions.
					 */
					questions: z
						.array(
							z.object({
								/**
								 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
								 * * For `short_answer` polls, a maximum of 500 characters.
								 * * For `long_answer` polls, a maximum of 2,000 characters.
								 * @example 200
								 */
								answer_max_character: z.int().optional(),
								/**
								 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
								 * @example 1
								 */
								answer_min_character: z.int().min(1).optional(),
								/**
								 * Whether participants must answer the question:
								 * * `true` &mdash; The participant must answer the question.
								 * * `false` &mdash; The participant does not need to answer the question.
								 *
								 * **Note:**
								 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
								 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
								 * @example false
								 */
								answer_required: z.boolean().optional().default(false),
								/**
								 * The poll question's available answers. This field requires a **minimum** of two answers.
								 *
								 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
								 * * For `matching` polls, you can only provide a maximum of 16 answers.
								 * * For `rank_order` polls, you can only provide a maximum of seven answers.
								 */
								answers: z.array(z.string()).min(2).optional(),
								/**
								 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
								 * * `true` &mdash; The answer is case-sensitive.
								 * * `false` &mdash; The answer is not case-sensitive.
								 *
								 * This value defaults to `false`.
								 * @example false
								 */
								case_sensitive: z.boolean().optional().default(false),
								/**
								 * The poll question, up to 1024 characters.
								 *
								 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
								 * @example 'How useful was this meeting?'
								 */
								name: z.string().max(1024).optional(),
								/**
								 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
								 */
								prompts: z
									.array(
										z.object({
											/**
											 * The question prompt's title.
											 * @example 'How are you?'
											 */
											prompt_question: z.string().optional(),
											/**
											 * The question prompt's correct answers:
											 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
											 * * For `rank_order` polls, you can only provide one correct answer.
											 */
											prompt_right_answers: z.array(z.string()).optional(),
										}),
									)
									.optional(),
								/**
								 * The high score label for the `rating_max_value` field.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 'Extremely Likely'
								 */
								rating_max_label: z.string().optional(),
								/**
								 * The rating scale's maximum value, up to a maximum value of 10.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 4
								 */
								rating_max_value: z.int().max(10).optional(),
								/**
								 * The low score label for the `rating_min_value` field.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 'Not likely'
								 */
								rating_min_label: z.string().optional(),
								/**
								 * The rating scale's minimum value. This value cannot be less than zero.
								 *
								 * This field only applies to the `rating_scale` poll.
								 * @example 0
								 */
								rating_min_value: z.int().min(0).optional(),
								/**
								 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
								 *
								 *  For `single` and `matching` polls, this field only accepts one answer.
								 */
								right_answers: z.array(z.string()).min(1).optional(),
								/**
								 * Whether to display the radio selection as a drop-down box:
								 * * `true` &mdash; Show as a drop-down box.
								 * * `false` &mdash; Do not show as a drop-down box.
								 *
								 * This value defaults to `false`.
								 * @example false
								 */
								show_as_dropdown: z.boolean().optional().default(false),
								/**
								 * The poll's question and answer type:
								 * * `single` &mdash; Single choice.
								 * * `multiple` &mdash; Multiple choice.
								 * * `matching` &mdash; Matching.
								 * * `rank_order` &mdash; Rank order.
								 * * `short_answer` &mdash; Short answer.
								 * * `long_answer` &mdash; Long answer.
								 * * `fill_in_the_blank` &mdash; Fill in the blank.
								 * * `rating_scale` &mdash; Rating scale.
								 * @example 'single'
								 */
								type: z
									.union([
										z.literal("single"),
										z.literal("multiple"),
										z.literal("matching"),
										z.literal("rank_order"),
										z.literal("short_answer"),
										z.literal("long_answer"),
										z.literal("fill_in_the_blank"),
										z.literal("rating_scale"),
									])
									.optional(),
							}),
						)
						.optional(),
					/**
					 * The poll's title, up to 64 characters.
					 * @example 'Learn something new'
					 */
					title: z.string().max(64).optional(),
				}),
		)
		.optional(),
	/**
	 * The number of all records available across pages.
	 * @example 1
	 */
	total_records: z.int().optional(),
});

export const webinarPollsStatus400Schema = z.unknown();

export const webinarPollsStatus404Schema = z.unknown();

export const webinarPollsStatus429Schema = z.unknown();

export const webinarPollsResponseSchema = webinarPollsStatus200Schema;

export const webinarPollsErrorSchema = z.union([
	webinarPollsStatus400Schema,
	webinarPollsStatus404Schema,
	webinarPollsStatus429Schema,
]);

export const webinarPollsPathSchema = z.object({
	webinarId: webinarPollsPathWebinarIdSchema,
});

export const webinarPollsQuerySchema = z.object({
	anonymous: webinarPollsQueryAnonymousSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPollCreatePathWebinarIdSchema = z.int();

export const webinarPollCreateStatus201Schema = z
	.object({
		/**
		 * The webinar poll ID.
		 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
		 */
		id: z.string().optional(),
		/**
		 * The status of the webinar poll:
		 *  `notstart` - Poll not started
		 *  `started` - Poll started
		 *  `ended` - Poll ended
		 *  `sharing` - Sharing poll results
		 * @example 'notstart'
		 */
		status: z
			.union([
				z.literal("notstart"),
				z.literal("started"),
				z.literal("ended"),
				z.literal("sharing"),
			])
			.optional(),
	})
	.extend({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The type of poll.
		 * * `1` - Poll.
		 * * `2` - Advanced Poll. This feature must be enabled in your Zoom account.
		 * * `3` - Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * The information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question.
					 * * `true` - The participant must answer the question.
					 * * `false` - The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls.
					 * * `true` - The answer is case-sensitive.
					 * * `false` - The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box.
					 * * `true` - Show as a drop-down box.
					 * * `false` - Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type.
					 * * `single` - Single choice.
					 * * `multiple` - Multiple choice.
					 * * `matching` - Matching.
					 * * `rank_order` - Rank order.
					 * * `short_answer` - Short answer.
					 * * `long_answer` - Long answer.
					 * * `fill_in_the_blank` - Fill in the blank.
					 * * `rating_scale` - Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	});

export const webinarPollCreateStatus400Schema = z.unknown();

export const webinarPollCreateStatus404Schema = z.unknown();

export const webinarPollCreateStatus429Schema = z.unknown();

export const webinarPollCreateResponseSchema = webinarPollCreateStatus201Schema;

export const webinarPollCreateErrorSchema = z.union([
	webinarPollCreateStatus400Schema,
	webinarPollCreateStatus404Schema,
	webinarPollCreateStatus429Schema,
]);

/**
 * Meeting and webinar polling object.
 * The Webinar poll object.
 */
export const webinarPollCreateBodySchema = z
	.object({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The type of poll.
		 * * `1` - Poll.
		 * * `2` - Advanced Poll. This feature must be enabled in your Zoom account.
		 * * `3` - Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * The information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question.
					 * * `true` - The participant must answer the question.
					 * * `false` - The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls.
					 * * `true` - The answer is case-sensitive.
					 * * `false` - The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box.
					 * * `true` - Show as a drop-down box.
					 * * `false` - Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type.
					 * * `single` - Single choice.
					 * * `multiple` - Multiple choice.
					 * * `matching` - Matching.
					 * * `rank_order` - Rank order.
					 * * `short_answer` - Short answer.
					 * * `long_answer` - Long answer.
					 * * `fill_in_the_blank` - Fill in the blank.
					 * * `rating_scale` - Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	})
	.optional();

export const webinarPollCreatePathSchema = z.object({
	webinarId: webinarPollCreatePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPollGetPathWebinarIdSchema = z.int();

/**
 * The poll ID.
 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
 */
export const webinarPollGetPathPollIdSchema = z.string();

export const webinarPollGetStatus200Schema = z
	.object({
		/**
		 * The webinar poll ID.
		 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
		 */
		id: z.string().optional(),
		/**
		 * The status of the webinar poll:
		 * `notstart` - Poll not started
		 * `started` - Poll started
		 * `ended` - Poll ended
		 * `sharing` - Sharing poll results
		 * `deactivated` - Poll deactivated
		 * @example 'notstart'
		 */
		status: z.enum(["notstart", "started", "ended", "sharing", "deactivated"]).optional(),
	})
	.extend({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The type of poll:
		 * * `1` &mdash; Poll.
		 * * `2` &mdash; Advanced Poll. This feature must be enabled in your Zoom account.
		 * * `3` &mdash; Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * The information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question:
					 * * `true` &mdash; The participant must answer the question.
					 * * `false` &mdash; The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
					 * * `true` &mdash; The answer is case-sensitive.
					 * * `false` &mdash; The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box:
					 * * `true` &mdash; Show as a drop-down box.
					 * * `false` &mdash; Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type:
					 * * `single` &mdash; Single choice.
					 * * `multiple` &mdash; Multiple choice.
					 * * `matching` &mdash; Matching.
					 * * `rank_order` &mdash; Rank order.
					 * * `short_answer` &mdash; Short answer.
					 * * `long_answer` &mdash; Long answer.
					 * * `fill_in_the_blank` &mdash; Fill in the blank.
					 * * `rating_scale` &mdash; Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	});

export const webinarPollGetStatus400Schema = z.unknown();

export const webinarPollGetStatus404Schema = z.unknown();

export const webinarPollGetStatus429Schema = z.unknown();

export const webinarPollGetResponseSchema = webinarPollGetStatus200Schema;

export const webinarPollGetErrorSchema = z.union([
	webinarPollGetStatus400Schema,
	webinarPollGetStatus404Schema,
	webinarPollGetStatus429Schema,
]);

export const webinarPollGetPathSchema = z.object({
	webinarId: webinarPollGetPathWebinarIdSchema,
	pollId: webinarPollGetPathPollIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPollUpdatePathWebinarIdSchema = z.int();

/**
 * The poll ID.
 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
 */
export const webinarPollUpdatePathPollIdSchema = z.string();

export const webinarPollUpdateStatus204Schema = z.void();

export const webinarPollUpdateStatus400Schema = z.unknown();

export const webinarPollUpdateStatus404Schema = z.unknown();

export const webinarPollUpdateStatus429Schema = z.unknown();

export const webinarPollUpdateResponseSchema = webinarPollUpdateStatus204Schema;

export const webinarPollUpdateErrorSchema = z.union([
	webinarPollUpdateStatus400Schema,
	webinarPollUpdateStatus404Schema,
	webinarPollUpdateStatus429Schema,
]);

/**
 * Meeting and Webinar Polling Object
 * The webinar poll.
 */
export const webinarPollUpdateBodySchema = z
	.object({
		/**
		 * Whether meeting participants answer poll questions anonymously.
		 *
		 * This value defaults to `false`.
		 * @example true
		 */
		anonymous: z.boolean().optional().default(false),
		/**
		 * The type of poll:
		 * * `1` &mdash; Poll.
		 * * `2` &mdash; Advanced Poll. This feature must be enabled in your Zoom account.
		 * * `3` &mdash; Quiz. This feature must be enabled in your Zoom account.
		 *
		 *  This value defaults to `1`.
		 * @example 2
		 */
		poll_type: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
		/**
		 * The information about the poll's questions.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` polls:
					 * * For `short_answer` polls, a maximum of 500 characters.
					 * * For `long_answer` polls, a maximum of 2,000 characters.
					 * @example 200
					 */
					answer_max_character: z.int().optional(),
					/**
					 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` polls. You must provide at least a **one** character minimum value.
					 * @example 1
					 */
					answer_min_character: z.int().min(1).optional(),
					/**
					 * Whether participants must answer the question:
					 * * `true` &mdash; The participant must answer the question.
					 * * `false` &mdash; The participant does not need to answer the question.
					 *
					 * **Note:**
					 * * When the poll's `type` value is `1` (Poll), this value defaults to `true`.
					 * * When the poll's `type` value is the `2` (Advanced Poll) or `3` (Quiz) values, this value defaults to `false`.
					 * @example false
					 */
					answer_required: z.boolean().optional().default(false),
					/**
					 * The poll question's available answers. This field requires a **minimum** of two answers.
					 *
					 * * For `single` and `multiple` polls, you can only provide a maximum of 10 answers.
					 * * For `matching` polls, you can only provide a maximum of 16 answers.
					 * * For `rank_order` polls, you can only provide a maximum of seven answers.
					 */
					answers: z.array(z.string()).min(2).optional(),
					/**
					 * Whether the correct answer is case sensitive. This field only applies to `fill_in_the_blank` polls:
					 * * `true` &mdash; The answer is case-sensitive.
					 * * `false` &mdash; The answer is not case-sensitive.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					case_sensitive: z.boolean().optional().default(false),
					/**
					 * The poll question, up to 1024 characters.
					 *
					 * For `fill_in_the_blank` polls, this field is the poll's question. For each value that the user must fill in, ensure that there are the same number of `right_answers` values.
					 * @example 'How useful was this meeting?'
					 */
					name: z.string().max(1024).optional(),
					/**
					 * The information about the prompt questions. This field only applies to `matching` and `rank_order` polls. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
					 */
					prompts: z
						.array(
							z.object({
								/**
								 * The question prompt's title.
								 * @example 'How are you?'
								 */
								prompt_question: z.string().optional(),
								/**
								 * The question prompt's correct answers:
								 * * For `matching` polls, you must provide a minimum of two correct answers, up to a maximum of 10 correct answers.
								 * * For `rank_order` polls, you can only provide one correct answer.
								 */
								prompt_right_answers: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					/**
					 * The high score label for the `rating_max_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Extremely Likely'
					 */
					rating_max_label: z.string().optional(),
					/**
					 * The rating scale's maximum value, up to a maximum value of 10.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 4
					 */
					rating_max_value: z.int().max(10).optional(),
					/**
					 * The low score label for the `rating_min_value` field.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 'Not likely'
					 */
					rating_min_label: z.string().optional(),
					/**
					 * The rating scale's minimum value. This value cannot be less than zero.
					 *
					 * This field only applies to the `rating_scale` poll.
					 * @example 0
					 */
					rating_min_value: z.int().min(0).optional(),
					/**
					 * The poll question's correct answer(s). This field is **required** if the poll's `type` value is `3` (Quiz).
					 *
					 *  For `single` and `matching` polls, this field only accepts one answer.
					 */
					right_answers: z.array(z.string()).min(1).optional(),
					/**
					 * Whether to display the radio selection as a drop-down box:
					 * * `true` &mdash; Show as a drop-down box.
					 * * `false` &mdash; Do not show as a drop-down box.
					 *
					 * This value defaults to `false`.
					 * @example false
					 */
					show_as_dropdown: z.boolean().optional().default(false),
					/**
					 * The poll's question and answer type:
					 * * `single` &mdash; Single choice.
					 * * `multiple` &mdash; Multiple choice.
					 * * `matching` &mdash; Matching.
					 * * `rank_order` &mdash; Rank order.
					 * * `short_answer` &mdash; Short answer.
					 * * `long_answer` &mdash; Long answer.
					 * * `fill_in_the_blank` &mdash; Fill in the blank.
					 * * `rating_scale` &mdash; Rating scale.
					 * @example 'single'
					 */
					type: z
						.union([
							z.literal("single"),
							z.literal("multiple"),
							z.literal("matching"),
							z.literal("rank_order"),
							z.literal("short_answer"),
							z.literal("long_answer"),
							z.literal("fill_in_the_blank"),
							z.literal("rating_scale"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * The poll's title, up to 64 characters.
		 * @example 'Learn something new'
		 */
		title: z.string().max(64).optional(),
	})
	.optional();

export const webinarPollUpdatePathSchema = z.object({
	webinarId: webinarPollUpdatePathWebinarIdSchema,
	pollId: webinarPollUpdatePathPollIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarPollDeletePathWebinarIdSchema = z.int();

/**
 * The poll ID
 * @example 'QalIoKWLTJehBJ8e1xRrbQ'
 */
export const webinarPollDeletePathPollIdSchema = z.string();

export const webinarPollDeleteStatus204Schema = z.void();

export const webinarPollDeleteStatus400Schema = z.unknown();

export const webinarPollDeleteStatus404Schema = z.unknown();

export const webinarPollDeleteStatus429Schema = z.unknown();

export const webinarPollDeleteResponseSchema = webinarPollDeleteStatus204Schema;

export const webinarPollDeleteErrorSchema = z.union([
	webinarPollDeleteStatus400Schema,
	webinarPollDeleteStatus404Schema,
	webinarPollDeleteStatus429Schema,
]);

export const webinarPollDeletePathSchema = z.object({
	webinarId: webinarPollDeletePathWebinarIdSchema,
	pollId: webinarPollDeletePathPollIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarRegistrantsPathWebinarIdSchema = z.int();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const webinarRegistrantsQueryOccurrenceIdSchema = z.string().optional();

/**
 * Query by the registrant's status.
 * * `pending` - The registration is pending.
 * * `approved` - The registrant is approved.
 * * `denied` - The registration is denied.
 * @example 'pending'
 */
export const webinarRegistrantsQueryStatusSchema = z
	.enum(["pending", "approved", "denied"])
	.optional()
	.default("approved");

/**
 * The tracking source ID for the registrants. Useful if you share the webinar registration page in multiple locations. See [Creating source tracking links for webinar registration](https://support.zoom.us/hc/en-us/articles/360000315683-Creating-source-tracking-links-for-webinar-registration) for details.
 * @example '5516482804110'
 */
export const webinarRegistrantsQueryTrackingSourceIdSchema = z.string().optional();

/**
 * The number of records returned within a single API call.
 * @example 30
 */
export const webinarRegistrantsQueryPageSizeSchema = z.int().max(300).optional().default(30);

/**
 * **Deprecated** This field will be deprecated. We will no longer support this field in a future release. Instead, use the `next_page_token` for pagination.
 * @example 1
 */
export const webinarRegistrantsQueryPageNumberSchema = z.int().optional().default(1);

/**
 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
 * @example 'IAfJX3jsOLW7w3dokmFl84zOa0MAVGyMEB2'
 */
export const webinarRegistrantsQueryNextPageTokenSchema = z.string().optional();

/**
 * Registration list
 * List of users.
 */
export const webinarRegistrantsStatus200Schema = z
	.object({
		/**
		 * Use the next page token to paginate through large result sets. A next page token is returned whenever the set of available results exceeds the current page size. This token's expiration period is 15 minutes.
		 * @example 'w7587w4eiyfsudgf'
		 */
		next_page_token: z.string().optional(),
		/**
		 * The number of pages returned for the request made.
		 * @example 1
		 */
		page_count: z.int().optional(),
		/**
		 * **Deprecated** This field will be deprecated. We will no longer support this field in a future release. Instead, use `next_page_token` for pagination.
		 * @deprecated
		 * @example 1
		 */
		page_number: z.int().optional().default(1),
		/**
		 * The number of records returned with a single API call.
		 * @example 30
		 */
		page_size: z.int().max(300).optional().default(30),
		/**
		 * The total number of all the records available across pages.
		 * @example 20
		 */
		total_records: z.int().optional(),
	})
	.extend({
		/**
		 * List of registrant objects.
		 */
		registrants: z
			.array(
				z
					.object({
						/**
						 * Registrant ID.
						 * @example '9tboDiHUQAeOnbmudzWa5g'
						 */
						id: z.string().optional(),
					})
					.extend({
						/**
						 * The registrant's address.
						 * @example '1800 Amphibious Blvd.'
						 */
						address: z.string().optional(),
						/**
						 * The registrant's city.
						 * @example 'Mountain View'
						 */
						city: z.string().optional(),
						/**
						 * The registrant's questions and comments.
						 * @example 'Looking forward to the discussion.'
						 */
						comments: z.string().optional(),
						/**
						 * The registrant's two-letter ISO [country code](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#countries).
						 * @example 'US'
						 */
						country: z.string().optional(),
						/**
						 * Information about custom questions.
						 */
						custom_questions: z
							.array(
								z.object({
									/**
									 * The title of the custom question.
									 * @example 'What do you hope to learn from this?'
									 */
									title: z.string().optional(),
									/**
									 * The custom question's response value. This has a limit of 128 characters.
									 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
									 */
									value: z.string().max(128).optional(),
								}),
							)
							.optional(),
						/**
						 * The registrant's email address. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
						 * @example 'jchill@example.com'
						 */
						email: z.email().max(128),
						/**
						 * The registrant's first name.
						 * @example 'Jill'
						 */
						first_name: z.string().max(64),
						/**
						 * The registrant's industry.
						 * @example 'Food'
						 */
						industry: z.string().optional(),
						/**
						 * The registrant's job title.
						 * @example 'Chef'
						 */
						job_title: z.string().optional(),
						/**
						 * The registrant's last name.
						 * @example 'Chill'
						 */
						last_name: z.string().max(64).optional(),
						/**
						 * The registrant's number of employees.
						 * * `1-20`
						 * * `21-50`
						 * * `51-100`
						 * * `101-250`
						 * * `251-500`
						 * * `501-1,000`
						 * * `1,001-5,000`
						 * * `5,001-10,000`
						 * * `More than 10,000`
						 * @example '1-20'
						 */
						no_of_employees: z
							.enum([
								"",
								"1-20",
								"21-50",
								"51-100",
								"101-250",
								"251-500",
								"501-1,000",
								"1,001-5,000",
								"5,001-10,000",
								"More than 10,000",
							])
							.optional(),
						/**
						 * The registrant's organization.
						 * @example 'Cooking Org'
						 */
						org: z.string().optional(),
						/**
						 * The registrant's phone number.
						 * @example '5550100'
						 */
						phone: z.string().optional(),
						/**
						 * The registrant's purchasing time frame.
						 * * `Within a month.`
						 * * `1-3 months.`
						 * * `4-6 months.`
						 * * `More than 6 months.`
						 * * `No timeframe.`
						 * @example '1-3 months'
						 */
						purchasing_time_frame: z
							.enum([
								"",
								"Within a month",
								"1-3 months",
								"4-6 months",
								"More than 6 months",
								"No timeframe",
							])
							.optional(),
						/**
						 * The registrant's role in the purchase process.
						 * * `Decision maker`
						 * * `Evaluator/Recommender.`
						 * * `Influencer.`
						 * * `Not involved.`
						 * @example 'Influencer'
						 */
						role_in_purchase_process: z
							.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
							.optional(),
						/**
						 * The registrant's state or province.
						 * @example 'CA'
						 */
						state: z.string().optional(),
						/**
						 * The registrant's status.
						 * * `approved` - Registrant is approved.
						 * * `denied` - Registrant is denied.
						 * * `pending` - Registrant is waiting for approval.
						 * @example 'approved'
						 */
						status: z.enum(["approved", "denied", "pending"]).optional(),
						/**
						 * The registrant's ZIP or postal code.
						 * @example '94045'
						 */
						zip: z.string().optional(),
					})
					.extend({
						/**
						 * The time when the registrant registered.
						 * @example '2022-03-22T05:59:09Z'
						 */
						create_time: z.iso.datetime({ offset: true }).optional(),
						/**
						 * The URL that an approved registrant can use to join the meeting or webinar.
						 * @example 'https://example.com/j/11111'
						 */
						join_url: z.string().optional(),
						/**
						 * The status of the registrant's registration.
						 *   `approved` - User has been successfully approved for the webinar.
						 *   `pending` -  The registration is still pending.
						 *   `denied` - User has been denied from joining the webinar.
						 * @example 'approved'
						 */
						status: z.string().optional(),
					}),
			)
			.optional(),
	});

export const webinarRegistrantsStatus400Schema = z.unknown();

export const webinarRegistrantsStatus404Schema = z.unknown();

export const webinarRegistrantsStatus429Schema = z.unknown();

export const webinarRegistrantsResponseSchema = webinarRegistrantsStatus200Schema;

export const webinarRegistrantsErrorSchema = z.union([
	webinarRegistrantsStatus400Schema,
	webinarRegistrantsStatus404Schema,
	webinarRegistrantsStatus429Schema,
]);

export const webinarRegistrantsPathSchema = z.object({
	webinarId: webinarRegistrantsPathWebinarIdSchema,
});

export const webinarRegistrantsQuerySchema = z.object({
	occurrence_id: webinarRegistrantsQueryOccurrenceIdSchema,
	status: webinarRegistrantsQueryStatusSchema,
	tracking_source_id: webinarRegistrantsQueryTrackingSourceIdSchema,
	page_size: webinarRegistrantsQueryPageSizeSchema,
	page_number: webinarRegistrantsQueryPageNumberSchema,
	next_page_token: webinarRegistrantsQueryNextPageTokenSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarRegistrantCreatePathWebinarIdSchema = z.int();

/**
 * A comma-separated list of webinar occurrence IDs. Get this value with the [Get a webinar](/docs/api/rest/reference/zoom-api/methods/#operation/webinar) API. Make sure the `registration_type` is 3 if updating multiple occurrences with this API.
 * @example '1648538280000'
 */
export const webinarRegistrantCreateQueryOccurrenceIdsSchema = z.string().optional();

export const webinarRegistrantCreateStatus201Schema = z.object({
	/**
	 * The webinar's ID.
	 * @example 92674392836
	 */
	id: z.int().optional(),
	/**
	 * The URL the registrant can use to join the webinar.
	 * @example 'https://example.com/j/22222'
	 */
	join_url: z.string().optional(),
	/**
	 * The registrant's ID.
	 * @example 'fdgsfh2ey82fuh'
	 */
	registrant_id: z.string().optional(),
	/**
	 * The webinar's start time.
	 * @example '2021-07-13T21:44:51Z'
	 */
	start_time: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The webinar's topic.
	 * @example 'My Webinar'
	 */
	topic: z.string().max(200).optional(),
	/**
	 * The registrant's approval status.
	 * * `approved` — The registrant is approved and can access the webinar or on-demand recording.
	 * * `pending` — The registrant is waiting for host approval.
	 * @example 'approved'
	 */
	status: z.enum(["approved", "pending"]).optional(),
	/**
	 * The recording share URL. Only returned for ended on-demand webinars when the registrant is approved. Not returned when the status is `pending`.
	 * @example 'https://zoom.us/rec/share/_tAT_GxAx3F4pyo7g6aZiLuwmcmJZFQ3G3xSBqLgEQ-T_SAXn1N_ANFuKDwidYFf.E5fr6UgzTYx_OF4N'
	 */
	share_url: z.string().optional(),
	/**
	 * Array of occurrence objects.
	 */
	occurrences: z
		.array(
			z.object({
				/**
				 * Duration.
				 * @example 60
				 */
				duration: z.int().optional(),
				/**
				 * Occurrence ID: Unique identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.
				 * @example '1648194360000'
				 */
				occurrence_id: z.string().optional(),
				/**
				 * Start time.
				 * @example '2022-03-25T07:46:00Z'
				 */
				start_time: z.iso.datetime({ offset: true }).optional(),
				/**
				 * Occurrence status.
				 * @example 'available'
				 */
				status: z.string().optional(),
			}),
		)
		.optional(),
});

export const webinarRegistrantCreateStatus400Schema = z.unknown();

export const webinarRegistrantCreateStatus404Schema = z.unknown();

export const webinarRegistrantCreateStatus429Schema = z.unknown();

export const webinarRegistrantCreateResponseSchema = webinarRegistrantCreateStatus201Schema;

export const webinarRegistrantCreateErrorSchema = z.union([
	webinarRegistrantCreateStatus400Schema,
	webinarRegistrantCreateStatus404Schema,
	webinarRegistrantCreateStatus429Schema,
]);

/**
 * Information about the webinar registrant.
 */
export const webinarRegistrantCreateBodySchema = z
	.object({
		/**
		 * The registrant's first name.
		 * @example 'Jill'
		 */
		first_name: z.string().max(64),
		/**
		 * The registrant's last name.
		 * @example 'Chill'
		 */
		last_name: z.string().max(64).optional(),
		/**
		 * The registrant's email address.
		 * @example 'jchill@example.com'
		 */
		email: z.email().max(128),
		/**
		 * The registrant's address.
		 * @example '1800 Amphibious Blvd.'
		 */
		address: z.string().optional(),
		/**
		 * The registrant's city.
		 * @example 'Mountain View'
		 */
		city: z.string().optional(),
		/**
		 * The registrant's state or province.
		 * @example 'CA'
		 */
		state: z.string().optional(),
		/**
		 * The registrant's ZIP or postal code.
		 * @example '94045'
		 */
		zip: z.string().optional(),
		/**
		 * The registrant's two-letter [country code](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#countries).
		 * @example 'US'
		 */
		country: z.string().optional(),
		/**
		 * The registrant's phone number.
		 * @example '5550100'
		 */
		phone: z.string().optional(),
		/**
		 * The registrant's questions and comments.
		 * @example 'Looking forward to the discussion.'
		 */
		comments: z.string().optional(),
		/**
		 * Information about custom questions.
		 */
		custom_questions: z
			.array(
				z.object({
					/**
					 * The custom question's title.
					 * @example 'What do you hope to learn from this?'
					 */
					title: z.string().optional(),
					/**
					 * The custom question's response value. This has a limit of 128 characters.
					 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
					 */
					value: z.string().max(128).optional(),
				}),
			)
			.optional(),
		/**
		 * The registrant's industry.
		 * @example 'Food'
		 */
		industry: z.string().optional(),
		/**
		 * The registrant's job title.
		 * @example 'Chef'
		 */
		job_title: z.string().optional(),
		/**
		 * The registrant's number of employees:
		 * * `1-20`
		 * * `21-50`
		 * * `51-100`
		 * * `101-500`
		 * * `500-1,000`
		 * * `1,001-5,000`
		 * * `5,001-10,000`
		 * * `More than 10,000`
		 * @example '1-20'
		 */
		no_of_employees: z
			.enum([
				"",
				"1-20",
				"21-50",
				"51-100",
				"101-500",
				"500-1,000",
				"1,001-5,000",
				"5,001-10,000",
				"More than 10,000",
			])
			.optional(),
		/**
		 * The registrant's organization.
		 * @example 'Cooking Org'
		 */
		org: z.string().optional(),
		/**
		 * The registrant's purchasing time frame:
		 * * `Within a month`
		 * * `1-3 months`
		 * * `4-6 months`
		 * * `More than 6 months`
		 * * `No timeframe`
		 * @example '1-3 months'
		 */
		purchasing_time_frame: z
			.enum([
				"",
				"Within a month",
				"1-3 months",
				"4-6 months",
				"More than 6 months",
				"No timeframe",
			])
			.optional(),
		/**
		 * The registrant's role in the purchase process:
		 * * `Decision Maker`
		 * * `Evaluator/Recommender`
		 * * `Influencer`
		 * * `Not involved`
		 * @example 'Influencer'
		 */
		role_in_purchase_process: z
			.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
			.optional(),
		/**
		 * Specifies the registrant's preferred language for the confirmation email sent upon successful registration.
		 *
		 * **Note** This field is only effective if the webinar's 'Select Email Language' setting is set to 'Same as recipients' default language' in the Zoom web portal. If a fixed language is selected, this value will be ignored.
		 *
		 * **Supported values**
		 *
		 * * `en-US` - English (US)
		 * * `de-DE` - German (Germany)
		 * * `es-ES` - Spanish (Spain)
		 * * `fr-FR` - French (France)
		 * * `jp-JP` - Japanese
		 * * `pt-PT` - Portuguese (Portugal)
		 * * `ru-RU` - Russian
		 * * `zh-CN` - Chinese (PRC)
		 * * `zh-TW` - Chinese (Taiwan)
		 * * `ko-KO` - Korean
		 * * `it-IT` - Italian (Italy)
		 * * `vi-VN` - Vietnamese
		 * * `pl-PL` - Polish
		 * * `Tr-TR` - Turkish
		 * @example 'en-US'
		 */
		language: z
			.enum([
				"en-US",
				"de-DE",
				"es-ES",
				"fr-FR",
				"jp-JP",
				"pt-PT",
				"ru-RU",
				"zh-CN",
				"zh-TW",
				"ko-KO",
				"it-IT",
				"vi-VN",
				"pl-PL",
				"Tr-TR",
			])
			.optional(),
		/**
		 * The tracking source's unique identifier.
		 * @example '4816766181770'
		 */
		source_id: z.string().optional(),
	})
	.optional();

export const webinarRegistrantCreatePathSchema = z.object({
	webinarId: webinarRegistrantCreatePathWebinarIdSchema,
});

export const webinarRegistrantCreateQuerySchema = z.object({
	occurrence_ids: webinarRegistrantCreateQueryOccurrenceIdsSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarRegistrantsQuestionsGetPathWebinarIdSchema = z.int();

/**
 * Webinar Registrant Questions
 * Webinar Registrant Questions
 */
export const webinarRegistrantsQuestionsGetStatus200Schema = z.object({
	/**
	 * Array of Registrant Custom Questions.
	 */
	custom_questions: z
		.array(
			z.object({
				/**
				 * An array of answer choices. Can't be used for short answer type.
				 */
				answers: z.array(z.string()).optional(),
				/**
				 * State whether or not the custom question is required to be answered by a registrant.
				 * @example true
				 */
				required: z.boolean().optional(),
				/**
				 * Custom question.
				 * @example 'How are you?'
				 */
				title: z.string().optional(),
				/**
				 * The question-answer type.
				 * @example 'short'
				 */
				type: z
					.union([
						z.literal("short"),
						z.literal("single_radio"),
						z.literal("single_dropdown"),
						z.literal("multiple"),
					])
					.optional(),
			}),
		)
		.optional(),
	/**
	 * Array of registration fields whose values should be provided by registrants during registration.
	 */
	questions: z
		.array(
			z.object({
				/**
				 * Field name
				 * @example 'last_name'
				 */
				field_name: z
					.union([
						z.literal("last_name"),
						z.literal("address"),
						z.literal("city"),
						z.literal("country"),
						z.literal("zip"),
						z.literal("state"),
						z.literal("phone"),
						z.literal("industry"),
						z.literal("org"),
						z.literal("job_title"),
						z.literal("purchasing_time_frame"),
						z.literal("role_in_purchase_process"),
						z.literal("no_of_employees"),
						z.literal("comments"),
					])
					.optional(),
				/**
				 * State whether the selected fields are required or optional.
				 * @example true
				 */
				required: z.boolean().optional(),
			}),
		)
		.optional(),
});

export const webinarRegistrantsQuestionsGetStatus400Schema = z.unknown();

export const webinarRegistrantsQuestionsGetStatus404Schema = z.unknown();

export const webinarRegistrantsQuestionsGetStatus429Schema = z.unknown();

export const webinarRegistrantsQuestionsGetResponseSchema =
	webinarRegistrantsQuestionsGetStatus200Schema;

export const webinarRegistrantsQuestionsGetErrorSchema = z.union([
	webinarRegistrantsQuestionsGetStatus400Schema,
	webinarRegistrantsQuestionsGetStatus404Schema,
	webinarRegistrantsQuestionsGetStatus429Schema,
]);

export const webinarRegistrantsQuestionsGetPathSchema = z.object({
	webinarId: webinarRegistrantsQuestionsGetPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarRegistrantQuestionUpdatePathWebinarIdSchema = z.int();

export const webinarRegistrantQuestionUpdateStatus204Schema = z.void();

export const webinarRegistrantQuestionUpdateStatus400Schema = z.unknown();

export const webinarRegistrantQuestionUpdateStatus404Schema = z.unknown();

export const webinarRegistrantQuestionUpdateStatus429Schema = z.unknown();

export const webinarRegistrantQuestionUpdateResponseSchema =
	webinarRegistrantQuestionUpdateStatus204Schema;

export const webinarRegistrantQuestionUpdateErrorSchema = z.union([
	webinarRegistrantQuestionUpdateStatus400Schema,
	webinarRegistrantQuestionUpdateStatus404Schema,
	webinarRegistrantQuestionUpdateStatus429Schema,
]);

/**
 * Webinar registrant questions
 * Webinar registrant questions
 */
export const webinarRegistrantQuestionUpdateBodySchema = z
	.object({
		/**
		 * Array of custom questions for registrants.
		 */
		custom_questions: z
			.array(
				z.object({
					/**
					 * An array of answer choices. Can't be used for short answer type.
					 */
					answers: z.array(z.string()).optional(),
					/**
					 * State whether or not a registrant is required to answer the custom question.
					 * @example true
					 */
					required: z.boolean().optional(),
					/**
					 * Custom question.
					 * @example 'How are you?'
					 */
					title: z.string().optional(),
					/**
					 * The question-answer type.
					 * @example 'short'
					 */
					type: z
						.union([
							z.literal("short"),
							z.literal("single_radio"),
							z.literal("single_dropdown"),
							z.literal("multiple"),
						])
						.optional(),
				}),
			)
			.optional(),
		/**
		 * Array of registration fields whose values should be provided by registrants.
		 */
		questions: z
			.array(
				z.object({
					/**
					 * Field name
					 * @example 'last_name'
					 */
					field_name: z
						.union([
							z.literal("last_name"),
							z.literal("address"),
							z.literal("city"),
							z.literal("country"),
							z.literal("zip"),
							z.literal("state"),
							z.literal("phone"),
							z.literal("industry"),
							z.literal("org"),
							z.literal("job_title"),
							z.literal("purchasing_time_frame"),
							z.literal("role_in_purchase_process"),
							z.literal("no_of_employees"),
							z.literal("comments"),
						])
						.optional(),
					/**
					 * State whether the selected fields are required or optional.
					 * @example true
					 */
					required: z.boolean().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const webinarRegistrantQuestionUpdatePathSchema = z.object({
	webinarId: webinarRegistrantQuestionUpdatePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarRegistrantStatusPathWebinarIdSchema = z.int();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const webinarRegistrantStatusQueryOccurrenceIdSchema = z.string().optional();

export const webinarRegistrantStatusStatus204Schema = z.void();

export const webinarRegistrantStatusStatus400Schema = z.unknown();

export const webinarRegistrantStatusStatus404Schema = z.unknown();

export const webinarRegistrantStatusStatus429Schema = z.unknown();

export const webinarRegistrantStatusResponseSchema = webinarRegistrantStatusStatus204Schema;

export const webinarRegistrantStatusErrorSchema = z.union([
	webinarRegistrantStatusStatus400Schema,
	webinarRegistrantStatusStatus404Schema,
	webinarRegistrantStatusStatus429Schema,
]);

export const webinarRegistrantStatusBodySchema = z
	.object({
		/**
		 * The registration action to perform.
		 * * `approve` - Approve the registrant.
		 * * `deny` - Reject the registrant.
		 * * `cancel` - Cancel the registrant's approval.
		 * @example 'approve'
		 */
		action: z.union([z.literal("approve"), z.literal("deny"), z.literal("cancel")]),
		/**
		 * The registrant information.
		 */
		registrants: z
			.array(
				z.object({
					/**
					 * The registrant's email address.
					 * @example 'jchill@example.com'
					 */
					email: z.email().optional(),
					/**
					 * The registrant's ID.
					 * @example '9tboDiHUQAeOnbmudzWa5g'
					 */
					id: z.string().optional(),
				}),
			)
			.optional(),
	})
	.optional();

export const webinarRegistrantStatusPathSchema = z.object({
	webinarId: webinarRegistrantStatusPathWebinarIdSchema,
});

export const webinarRegistrantStatusQuerySchema = z.object({
	occurrence_id: webinarRegistrantStatusQueryOccurrenceIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarRegistrantGetPathWebinarIdSchema = z.int();

/**
 * The registrant ID.
 * @example '9tboDiHUQAeOnbmudzWa5g'
 */
export const webinarRegistrantGetPathRegistrantIdSchema = z.string();

/**
 * The meeting or webinar occurrence ID.
 * @example '1648194360000'
 */
export const webinarRegistrantGetQueryOccurrenceIdSchema = z.string().optional();

/**
 * Webinar Registrant
 */
export const webinarRegistrantGetStatus200Schema = z
	.object({
		/**
		 * @example '95204914252'
		 */
		id: z.string().optional(),
	})
	.and(
		z
			.object({
				/**
				 * The registrant's address.
				 * @example '1800 Amphibious Blvd.'
				 */
				address: z.string().optional(),
				/**
				 * The registrant's city.
				 * @example 'Mountain View'
				 */
				city: z.string().optional(),
				/**
				 * The registrant's questions and comments.
				 * @example 'Looking forward to the discussion.'
				 */
				comments: z.string().optional(),
				/**
				 * The registrant's two-letter ISO [country code](https://developers.zoom.us/docs/api/rest/other-references/abbreviation-lists/#countries).
				 * @example 'US'
				 */
				country: z.string().optional(),
				/**
				 * Information about custom questions.
				 */
				custom_questions: z
					.array(
						z.object({
							/**
							 * The title of the custom question.
							 * @example 'What do you hope to learn from this?'
							 */
							title: z.string().optional(),
							/**
							 * The custom question's response value. This has a limit of 128 characters.
							 * @example 'Look forward to learning how you come up with new recipes and what other services you offer.'
							 */
							value: z.string().max(128).optional(),
						}),
					)
					.optional(),
				/**
				 * The registrant's email address. See [Email address display rules](https://developers.zoom.us/docs/api/rest/using-zoom-apis/#email-address-display-rules) for return value details.
				 * @example 'jchill@example.com'
				 */
				email: z.email().max(128),
				/**
				 * The registrant's first name.
				 * @example 'Jill'
				 */
				first_name: z.string().max(64),
				/**
				 * The registrant's industry.
				 * @example 'Food'
				 */
				industry: z.string().optional(),
				/**
				 * The registrant's job title.
				 * @example 'Chef'
				 */
				job_title: z.string().optional(),
				/**
				 * The registrant's last name.
				 * @example 'Chill'
				 */
				last_name: z.string().max(64).optional(),
				/**
				 * The registrant's number of employees:
				 * * `1-20`
				 * * `21-50`
				 * * `51-100`
				 * * `101-250`
				 * * `251-500`
				 * * `501-1,000`
				 * * `1,001-5,000`
				 * * `5,001-10,000`
				 * * `More than 10,000`
				 * @example '1-20'
				 */
				no_of_employees: z
					.enum([
						"",
						"1-20",
						"21-50",
						"51-100",
						"101-250",
						"251-500",
						"501-1,000",
						"1,001-5,000",
						"5,001-10,000",
						"More than 10,000",
					])
					.optional(),
				/**
				 * The registrant's organization.
				 * @example 'Cooking Org'
				 */
				org: z.string().optional(),
				/**
				 * The registrant's phone number.
				 * @example '5550100'
				 */
				phone: z.string().optional(),
				/**
				 * The registrant's purchasing time frame:
				 * * `Within a month`
				 * * `1-3 months`
				 * * `4-6 months`
				 * * `More than 6 months`
				 * * `No timeframe`
				 * @example '1-3 months'
				 */
				purchasing_time_frame: z
					.enum([
						"",
						"Within a month",
						"1-3 months",
						"4-6 months",
						"More than 6 months",
						"No timeframe",
					])
					.optional(),
				/**
				 * The registrant's role in the purchase process:
				 * * `Decision Maker`
				 * * `Evaluator/Recommender`
				 * * `Influencer`
				 * * `Not involved`
				 * @example 'Influencer'
				 */
				role_in_purchase_process: z
					.enum(["", "Decision Maker", "Evaluator/Recommender", "Influencer", "Not involved"])
					.optional(),
				/**
				 * The registrant's state or province.
				 * @example 'CA'
				 */
				state: z.string().optional(),
				/**
				 * The registrant's status:
				 * * `approved` &mdash; Registrant is approved.
				 * * `denied` &mdash; Registrant is denied.
				 * * `pending` &mdash; Registrant is waiting for approval.
				 * @example 'approved'
				 */
				status: z.enum(["approved", "denied", "pending"]).optional(),
				/**
				 * The recording share URL. Only returned for ended on-demand webinars when the registrant is approved. Not returned when the status is `pending`.
				 * @example 'https://example.com/rec/share/xxxxx'
				 */
				share_url: z.string().optional(),
				/**
				 * The registrant's ZIP or postal code.
				 * @example '94045'
				 */
				zip: z.string().optional(),
			})
			.extend({
				/**
				 * The registrant's language preference for confirmation emails:
				 * * `en-US` &mdash; English (US)
				 * * `de-DE` &mdash; German (Germany)
				 * * `es-ES` &mdash; Spanish (Spain)
				 * * `fr-FR` &mdash; French (France)
				 * * `jp-JP` &mdash; Japanese
				 * * `pt-PT` &mdash; Portuguese (Portugal)
				 * * `ru-RU` &mdash; Russian
				 * * `zh-CN` &mdash; Chinese (PRC)
				 * * `zh-TW` &mdash; Chinese (Taiwan)
				 * * `ko-KO` &mdash; Korean
				 * * `it-IT` &mdash; Italian (Italy)
				 * * `vi-VN` &mdash; Vietnamese
				 * * `pl-PL` &mdash; Polish
				 * * `Tr-TR` &mdash; Turkish
				 * @example 'en-US'
				 */
				language: z
					.enum([
						"en-US",
						"de-DE",
						"es-ES",
						"fr-FR",
						"jp-JP",
						"pt-PT",
						"ru-RU",
						"zh-CN",
						"zh-TW",
						"ko-KO",
						"it-IT",
						"vi-VN",
						"pl-PL",
						"Tr-TR",
					])
					.optional(),
			}),
	)
	.and(
		z.object({
			/**
			 * @example '2022-03-26T06:44:14Z'
			 */
			create_time: z.iso.datetime({ offset: true }).optional(),
			/**
			 * @example 'https://example.com/j/11111'
			 */
			join_url: z.string().optional(),
			/**
			 * @example 'approved'
			 */
			status: z.string().optional(),
		}),
	);

export const webinarRegistrantGetStatus400Schema = z.unknown();

export const webinarRegistrantGetStatus404Schema = z.unknown();

export const webinarRegistrantGetStatus429Schema = z.unknown();

export const webinarRegistrantGetResponseSchema = webinarRegistrantGetStatus200Schema;

export const webinarRegistrantGetErrorSchema = z.union([
	webinarRegistrantGetStatus400Schema,
	webinarRegistrantGetStatus404Schema,
	webinarRegistrantGetStatus429Schema,
]);

export const webinarRegistrantGetPathSchema = z.object({
	webinarId: webinarRegistrantGetPathWebinarIdSchema,
	registrantId: webinarRegistrantGetPathRegistrantIdSchema,
});

export const webinarRegistrantGetQuerySchema = z.object({
	occurrence_id: webinarRegistrantGetQueryOccurrenceIdSchema,
});

/**
 * The webinar ID.
 * @example 95204914252
 */
export const deleteWebinarRegistrantPathWebinarIdSchema = z.int();

/**
 * The registrant ID.
 * @example '9tboDiHUQAeOnbmudzWa5g'
 */
export const deleteWebinarRegistrantPathRegistrantIdSchema = z.string();

/**
 * The webinar occurrence ID.
 * @example '1648538280000'
 */
export const deleteWebinarRegistrantQueryOccurrenceIdSchema = z.string().optional();

export const deleteWebinarRegistrantStatus204Schema = z.void();

export const deleteWebinarRegistrantStatus400Schema = z.unknown();

export const deleteWebinarRegistrantStatus404Schema = z.unknown();

export const deleteWebinarRegistrantStatus429Schema = z.unknown();

export const deleteWebinarRegistrantResponseSchema = deleteWebinarRegistrantStatus204Schema;

export const deleteWebinarRegistrantErrorSchema = z.union([
	deleteWebinarRegistrantStatus400Schema,
	deleteWebinarRegistrantStatus404Schema,
	deleteWebinarRegistrantStatus429Schema,
]);

export const deleteWebinarRegistrantPathSchema = z.object({
	webinarId: deleteWebinarRegistrantPathWebinarIdSchema,
	registrantId: deleteWebinarRegistrantPathRegistrantIdSchema,
});

export const deleteWebinarRegistrantQuerySchema = z.object({
	occurrence_id: deleteWebinarRegistrantQueryOccurrenceIdSchema,
});

/**
 * The webinar's ID.
 *  When storing this value in your database, store it as a long format integer and **not** an integer. Webinar IDs can exceed 10 digits.
 * @example 85746065
 */
export const getWebinarSipDialingWithPasscodePathWebinarIdSchema = z.int();

/**
 * Information about the webinar's encoded SIP URI.
 */
export const getWebinarSipDialingWithPasscodeStatus201Schema = z.object({
	/**
	 * The webinar's encoded SIP URI.
	 * @example '9678722567.xxxx....30qonrvgy@zoomcrc.com'
	 */
	sip_dialing: z.string().optional(),
	/**
	 * Whether the API caller has a Conference Room Connector (CRC) plan.
	 * @example true
	 */
	paid_crc_plan_participant: z.boolean().optional(),
	/**
	 * This value identifies the webinar participant. It is automatically embedded in the SIP URI if the API caller has a CRC plan.
	 * @example '30qonrvgy'
	 */
	participant_identifier_code: z.string().optional(),
	/**
	 * The number of seconds the encoded SIP URI is valid before it expires.
	 * @example 7200
	 */
	expire_in: z.int().optional(),
});

export const getWebinarSipDialingWithPasscodeStatus400Schema = z.unknown();

export const getWebinarSipDialingWithPasscodeStatus429Schema = z.unknown();

export const getWebinarSipDialingWithPasscodeResponseSchema =
	getWebinarSipDialingWithPasscodeStatus201Schema;

export const getWebinarSipDialingWithPasscodeErrorSchema = z.union([
	getWebinarSipDialingWithPasscodeStatus400Schema,
	getWebinarSipDialingWithPasscodeStatus429Schema,
]);

export const getWebinarSipDialingWithPasscodeBodySchema = z
	.object({
		/**
		 * If customers want a passcode to be embedded in the SIP URI dial string, they must supply the passcode. Zoom will not validate the passcode.
		 * @example 'xxxx'
		 */
		passcode: z.string().optional(),
	})
	.optional();

export const getWebinarSipDialingWithPasscodePathSchema = z.object({
	webinarId: getWebinarSipDialingWithPasscodePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarStatusPathWebinarIdSchema = z.int();

export const webinarStatusStatus200Schema = z.unknown();

export const webinarStatusStatus400Schema = z.unknown();

export const webinarStatusStatus404Schema = z.unknown();

export const webinarStatusStatus429Schema = z.unknown();

export const webinarStatusResponseSchema = webinarStatusStatus200Schema;

export const webinarStatusErrorSchema = z.union([
	webinarStatusStatus400Schema,
	webinarStatusStatus404Schema,
	webinarStatusStatus429Schema,
]);

export const webinarStatusBodySchema = z
	.object({
		/**
		 * @example 'end'
		 */
		action: z.literal("end").optional(),
	})
	.optional();

export const webinarStatusPathSchema = z.object({
	webinarId: webinarStatusPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarSurveyGetPathWebinarIdSchema = z.int();

/**
 * Webinar survey object
 * Information about the webinar survey.
 */
export const webinarSurveyGetStatus200Schema = z.object({
	/**
	 * Information about the customized webinar survey.
	 */
	custom_survey: z
		.object({
			/**
			 * The custom survey's ID.
			 * @example 'survey_7f3c2a91'
			 */
			survey_id: z.string().optional(),
			/**
			 * The survey's title, up to 64 characters.
			 * @example 'Learn something new'
			 */
			title: z.string().max(64).optional(),
			/**
			 * Allow participants to anonymously answer survey questions.
			 * * `true` - Anonymous survey enabled.
			 * * `false` - Participants cannot answer survey questions anonymously.
			 *
			 *  This value defaults to `true`.
			 * @example false
			 */
			anonymous: z.boolean().optional().default(false),
			/**
			 * Whether to display the number in the question name.
			 *
			 *  This value defaults to `true`.
			 * @example false
			 */
			numbered_questions: z.boolean().optional().default(false),
			/**
			 * Whether to display the question type in the question name.
			 *
			 *  This value defaults to `false`.
			 * @example false
			 */
			show_question_type: z.boolean().optional().default(false),
			/**
			 * The survey's feedback, up to 320 characters.
			 *
			 *  This value defaults to `Thank you so much for taking the time to complete the survey, your feedback really makes a difference.`.
			 * @example 'Thank you so much for taking the time to complete the survey. Your feedback really makes a difference.'
			 */
			feedback: z.string().max(320).optional(),
			/**
			 * Information about the webinar survey's questions.
			 */
			questions: z
				.array(
					z.object({
						/**
						 * The question's ID.
						 * @example 'question_2b6e4d80'
						 */
						question_id: z.string().max(64).optional(),
						/**
						 * The survey question, up to 420 characters.
						 * @example 'How useful was this webinar?'
						 */
						name: z.string().optional(),
						/**
						 * The survey's question and answer type.
						 * * `single` - Single choice.
						 * * `multiple` - Multiple choice.
						 * * `matching` - Matching.
						 * * `rank_order` - Rank order
						 * * `short_answer` - Short answer
						 * * `long_answer` - Long answer.
						 * * `fill_in_the_blank` - Fill in the blank
						 * * `rating_scale` - Rating scale.
						 * @example 'single'
						 */
						type: z
							.union([
								z.literal("single"),
								z.literal("multiple"),
								z.literal("matching"),
								z.literal("rank_order"),
								z.literal("short_answer"),
								z.literal("long_answer"),
								z.literal("fill_in_the_blank"),
								z.literal("rating_scale"),
							])
							.optional(),
						/**
						 * Whether participants must answer the question.
						 * * `true` - The participant must answer the question.
						 * * `false` - The participant does not need to answer the question.
						 *
						 *  This value defaults to `false`.
						 * @example false
						 */
						answer_required: z.boolean().optional().default(false),
						/**
						 * Whether to display the radio selection as a drop-down box.
						 * * `true` - Show as a drop-down box.
						 * * `false` - Do not show as a drop-down box.
						 *
						 *  This value defaults to `false`.
						 * @example false
						 */
						show_as_dropdown: z.boolean().optional().default(false),
						/**
						 * The survey question's available answers. This field requires a **minimum** of two answers.
						 *
						 * * For `single` and `multiple` questions, you can only provide a maximum of 50 answers.
						 * * For `matching` polls, you can only provide a maximum of 16 answers.
						 * * For `rank_order` polls, you can only provide a maximum of seven answers.
						 */
						answers: z.array(z.string().max(200)).min(2).optional(),
						/**
						 * Information about the prompt questions. This field only applies to `matching` and `rank_order` questions. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
						 */
						prompts: z
							.array(
								z.object({
									/**
									 * The question prompt's title.
									 * @example 'How are you?'
									 */
									prompt_question: z.string().max(200).optional(),
								}),
							)
							.min(2)
							.max(10)
							.optional(),
						/**
						 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` questions. You must provide at least a **one** character minimum value.
						 * @example 1
						 */
						answer_min_character: z.int().min(1).optional(),
						/**
						 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` questions.
						 * * For `short_answer` question, a maximum of 500 characters.
						 * * For `long_answer` question, a maximum of 2,000 characters.
						 * @example 200
						 */
						answer_max_character: z.int().optional(),
						/**
						 * The rating scale's minimum value. This value cannot be less than zero.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 1
						 */
						rating_min_value: z.int().min(0).optional(),
						/**
						 * The rating scale's maximum value, up to a maximum value of 10.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 4
						 */
						rating_max_value: z.int().max(10).optional(),
						/**
						 * The low score label used for the `rating_min_value` field, up to 50 characters.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 'Not likely'
						 */
						rating_min_label: z.string().max(50).optional(),
						/**
						 * The high score label used for the `rating_max_value` field, up to 50 characters.
						 *
						 *  This field only applies to the `rating_scale` survey.
						 * @example 'Extremely Likely'
						 */
						rating_max_label: z.string().max(50).optional(),
					}),
				)
				.min(1)
				.max(100)
				.optional(),
		})
		.optional(),
	/**
	 * Whether the **Show in the browser when the webinar ends** option is enabled.
	 * * `true` - Enabled.
	 * * `false` - Disabled.
	 *
	 *  This value defaults to `true`.
	 * @example true
	 */
	show_in_the_browser: z.boolean().optional().default(true),
	/**
	 * Whether the **Show the link on the follow-up email** option is enabled.
	 * * `true` - Enabled.
	 * * `false` - Disabled.
	 *
	 *  This value defaults to `false`.
	 * @example false
	 */
	show_in_the_follow_up_email: z.boolean().optional().default(false),
	/**
	 * The link to the third party webinar survey.
	 * @example 'https://example.com'
	 */
	third_party_survey: z.string().max(64).optional(),
});

export const webinarSurveyGetStatus400Schema = z.unknown();

export const webinarSurveyGetStatus404Schema = z.unknown();

export const webinarSurveyGetStatus429Schema = z.unknown();

export const webinarSurveyGetResponseSchema = webinarSurveyGetStatus200Schema;

export const webinarSurveyGetErrorSchema = z.union([
	webinarSurveyGetStatus400Schema,
	webinarSurveyGetStatus404Schema,
	webinarSurveyGetStatus429Schema,
]);

export const webinarSurveyGetPathSchema = z.object({
	webinarId: webinarSurveyGetPathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarSurveyDeletePathWebinarIdSchema = z.int();

export const webinarSurveyDeleteStatus204Schema = z.void();

export const webinarSurveyDeleteStatus400Schema = z.unknown();

export const webinarSurveyDeleteStatus404Schema = z.unknown();

export const webinarSurveyDeleteStatus429Schema = z.unknown();

export const webinarSurveyDeleteResponseSchema = webinarSurveyDeleteStatus204Schema;

export const webinarSurveyDeleteErrorSchema = z.union([
	webinarSurveyDeleteStatus400Schema,
	webinarSurveyDeleteStatus404Schema,
	webinarSurveyDeleteStatus429Schema,
]);

export const webinarSurveyDeletePathSchema = z.object({
	webinarId: webinarSurveyDeletePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarSurveyUpdatePathWebinarIdSchema = z.int();

export const webinarSurveyUpdateStatus204Schema = z.void();

export const webinarSurveyUpdateStatus400Schema = z.unknown();

export const webinarSurveyUpdateStatus404Schema = z.unknown();

export const webinarSurveyUpdateStatus429Schema = z.unknown();

export const webinarSurveyUpdateResponseSchema = webinarSurveyUpdateStatus204Schema;

export const webinarSurveyUpdateErrorSchema = z.union([
	webinarSurveyUpdateStatus400Schema,
	webinarSurveyUpdateStatus404Schema,
	webinarSurveyUpdateStatus429Schema,
]);

/**
 * Webinar survey object
 * Information about the webinar survey.
 */
export const webinarSurveyUpdateBodySchema = z
	.object({
		/**
		 * Information about the customized webinar survey.
		 */
		custom_survey: z
			.object({
				/**
				 * The survey's title, up to 64 characters.
				 * @example 'Learn something new'
				 */
				title: z.string().max(64).optional(),
				/**
				 * Allow participants to anonymously answer survey questions.
				 * * `true` - Anonymous survey enabled.
				 * * `false` - Participants cannot answer survey questions anonymously.
				 *
				 *  This value defaults to `true`.
				 * @example false
				 */
				anonymous: z.boolean().optional().default(false),
				/**
				 * Whether to display the number in the question name.
				 *
				 *  This value defaults to `true`.
				 * @example false
				 */
				numbered_questions: z.boolean().optional().default(false),
				/**
				 * Whether to display the question type in the question name.
				 *
				 *  This value defaults to `false`.
				 * @example false
				 */
				show_question_type: z.boolean().optional().default(false),
				/**
				 * The survey's feedback, up to 320 characters.
				 *
				 *  This value defaults to `Thank you so much for taking the time to complete the survey, your feedback really makes a difference.`.
				 * @example 'Thank you so much for taking the time to complete the survey. Your feedback really makes a difference.'
				 */
				feedback: z.string().max(320).optional(),
				/**
				 * Information about the webinar survey's questions.
				 */
				questions: z
					.array(
						z.object({
							/**
							 * The question ID returned by the Get a webinar survey API. Include it to retain the existing question ID when updating a survey. If omitted or empty, an ID is generated automatically. Non-empty IDs must be unique within the request.
							 * @example 'question_2b6e4d80'
							 */
							question_id: z.string().max(64).optional(),
							/**
							 * The survey question, up to 420 characters.
							 * @example 'How useful was this webinar?'
							 */
							name: z.string().optional(),
							/**
							 * The survey's question and answer type.
							 * * `single` - Single choice.
							 * * `multiple` - Multiple choice.
							 * * `matching` - Matching.
							 * * `rank_order` - Rank order
							 * * `short_answer` - Short answer
							 * * `long_answer` - Long answer.
							 * * `fill_in_the_blank` - Fill in the blank
							 * * `rating_scale` - Rating scale.
							 * @example 'single'
							 */
							type: z
								.union([
									z.literal("single"),
									z.literal("multiple"),
									z.literal("matching"),
									z.literal("rank_order"),
									z.literal("short_answer"),
									z.literal("long_answer"),
									z.literal("fill_in_the_blank"),
									z.literal("rating_scale"),
								])
								.optional(),
							/**
							 * Whether participants must answer the question.
							 * * `true` - The participant must answer the question.
							 * * `false` - The participant does not need to answer the question.
							 *
							 *  This value defaults to `false`.
							 * @example false
							 */
							answer_required: z.boolean().optional().default(false),
							/**
							 * Whether to display the radio selection as a drop-down box.
							 * * `true` - Show as a drop-down box.
							 * * `false` - Do not show as a drop-down box.
							 *
							 *  This value defaults to `false`.
							 * @example false
							 */
							show_as_dropdown: z.boolean().optional().default(false),
							/**
							 * The survey question's available answers. This field requires a **minimum** of two answers.
							 *
							 * * For `single` and `multiple` questions, you can only provide a maximum of 50 answers.
							 * * For `matching` polls, you can only provide a maximum of 16 answers.
							 * * For `rank_order` polls, you can only provide a maximum of seven answers.
							 */
							answers: z.array(z.string().max(200)).min(2).optional(),
							/**
							 * Information about the prompt questions. This field only applies to `matching` and `rank_order` questions. You **must** provide a minimum of two prompts, up to a maximum of 10 prompts.
							 */
							prompts: z
								.array(
									z.object({
										/**
										 * The question prompt's title.
										 * @example 'How are you?'
										 */
										prompt_question: z.string().max(200).optional(),
									}),
								)
								.min(2)
								.max(10)
								.optional(),
							/**
							 * The allowed minimum number of characters. This field only applies to `short_answer` and `long_answer` questions. You must provide at least a **one** character minimum value.
							 * @example 1
							 */
							answer_min_character: z.int().min(1).optional(),
							/**
							 * The allowed maximum number of characters. This field only applies to `short_answer` and `long_answer` questions.
							 * * For `short_answer` question, a maximum of 500 characters.
							 * * For `long_answer` question, a maximum of 2,000 characters.
							 * @example 200
							 */
							answer_max_character: z.int().optional(),
							/**
							 * The rating scale's minimum value. This value can't be less than zero.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 1
							 */
							rating_min_value: z.int().min(0).optional(),
							/**
							 * The rating scale's maximum value, up to a maximum value of 10.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 4
							 */
							rating_max_value: z.int().max(10).optional(),
							/**
							 * The low score label used for the `rating_min_value` field, up to 50 characters.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 'Not likely'
							 */
							rating_min_label: z.string().max(50).optional(),
							/**
							 * The high score label used for the `rating_max_value` field, up to 50 characters.
							 *
							 *  This field only applies to the `rating_scale` survey.
							 * @example 'Extremely Likely'
							 */
							rating_max_label: z.string().max(50).optional(),
						}),
					)
					.min(1)
					.max(100)
					.optional(),
			})
			.optional(),
		/**
		 * Whether the **Show in the browser when the webinar ends** option is enabled.
		 * * `true` - Enabled.
		 * * `false` - Disabled.
		 *
		 *  This value defaults to `true`.
		 * @example true
		 */
		show_in_the_browser: z.boolean().optional().default(true),
		/**
		 * Whether the **Show the link on the follow-up email** option is enabled.
		 * * `true` - Enabled.
		 * * `false` - Disabled.
		 *
		 *  This value defaults to `false`.
		 * @example false
		 */
		show_in_the_follow_up_email: z.boolean().optional().default(false),
		/**
		 * The link to the third party webinar survey.
		 * @example 'https://example.com'
		 */
		third_party_survey: z.string().max(64).optional(),
	})
	.optional();

export const webinarSurveyUpdatePathSchema = z.object({
	webinarId: webinarSurveyUpdatePathWebinarIdSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const webinarTokenPathWebinarIdSchema = z.int();

/**
 * The webinar token type:
 * * `closed_caption_token` &mdash; The third-party closed caption API token.
 * This defaults to `closed_caption_token`.
 * @example 'closed_caption_token'
 */
export const webinarTokenQueryTypeSchema = z
	.enum(["closed_caption_token"])
	.optional()
	.default("closed_caption_token");

/**
 * Information about the webinar token.
 */
export const webinarTokenStatus200Schema = z.object({
	/**
	 * The generated webinar token.
	 * @example 'https://example.com/closedcaption?id=200610693&ns=GZHkEA==&expire=86400&spparams=id%2Cns%2Cexpire&signature=nYtXJqRKCW'
	 */
	token: z.string().optional(),
});

export const webinarTokenStatus400Schema = z.unknown();

export const webinarTokenStatus404Schema = z.unknown();

export const webinarTokenStatus429Schema = z.unknown();

export const webinarTokenResponseSchema = webinarTokenStatus200Schema;

export const webinarTokenErrorSchema = z.union([
	webinarTokenStatus400Schema,
	webinarTokenStatus404Schema,
	webinarTokenStatus429Schema,
]);

export const webinarTokenPathSchema = z.object({
	webinarId: webinarTokenPathWebinarIdSchema,
});

export const webinarTokenQuerySchema = z.object({
	type: webinarTokenQueryTypeSchema,
});

/**
 * The webinar's ID.
 * @example 99289110036
 */
export const getTrackingSourcesPathWebinarIdSchema = z.int();

export const getTrackingSourcesStatus200Schema = z.object({
	/**
	 * The total number of registration records for this Webinar.
	 * @example 1
	 */
	total_records: z.int().optional(),
	/**
	 * Tracking Sources object.
	 */
	tracking_sources: z
		.array(
			z.object({
				/**
				 * Unique Identifier of the tracking source.
				 * @example '5516482804110'
				 */
				id: z.string().optional(),
				/**
				 * Number of registrations made from this source.
				 * @example 1
				 */
				registration_count: z.int().optional(),
				/**
				 * Name of the source (platform) where the registration URL was shared.
				 * @example 'https://example.com'
				 */
				source_name: z.string().optional(),
				/**
				 * Tracking URL. The URL that was shared for the registration.
				 * @example 'https://example.com/webinar/register/5516482804110/WN_juM2BGyLQMyQ_ZrqiGRhLg'
				 */
				tracking_url: z.string().optional(),
				/**
				 * Number of visitors who visited the registration page from this source.
				 * @example 1
				 */
				visitor_count: z.int().optional(),
			}),
		)
		.optional(),
});

export const getTrackingSourcesStatus400Schema = z.unknown();

export const getTrackingSourcesStatus404Schema = z.unknown();

export const getTrackingSourcesStatus429Schema = z.unknown();

export const getTrackingSourcesResponseSchema = getTrackingSourcesStatus200Schema;

export const getTrackingSourcesErrorSchema = z.union([
	getTrackingSourcesStatus400Schema,
	getTrackingSourcesStatus404Schema,
	getTrackingSourcesStatus429Schema,
]);

export const getTrackingSourcesPathSchema = z.object({
	webinarId: getTrackingSourcesPathWebinarIdSchema,
});
