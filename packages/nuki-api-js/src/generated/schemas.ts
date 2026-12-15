// @ts-nocheck

import * as z from "zod";

export const accountConfigSchema = z.object({
	/**
	 * The alexa pin - used by alexa for unlock actions
	 */
	alexaPin: z.string(),
	/**
	 * The google smart home pin - used for unlock actions
	 */
	gactionsHomePin: z.string(),
	/**
	 * The opt enabled date
	 */
	otpEnabledDate: z.iso.datetime({ offset: true }).optional(),
});

export const accountProfileSchema = z.object({
	/**
	 * The first name
	 */
	firstName: z.string(),
	/**
	 * The last name
	 */
	lastName: z.string(),
	/**
	 * The address
	 */
	address: z.string(),
	/**
	 * The postal code
	 */
	zip: z.string(),
	/**
	 * The city
	 */
	city: z.string(),
	/**
	 * The 2-letter country code
	 */
	country: z.string(),
});

export const accountDescentSchema = z.object({
	/**
	 * The account origin source
	 */
	origin: z.enum(["GOOGLE", "APPLE"]),
});

export const termsOfUseSchema = z.object({
	state: z.enum(["Accepted", "Inactive"]).optional(),
	publishDate: z.iso.datetime({ offset: true }).optional(),
	acceptanceDate: z.iso.datetime({ offset: true }).optional(),
});

export const accountSchema = z.object({
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The type: 0 .. user, 1 .. company, 2 .. caretaker
	 */
	type: z.int32().min(0).max(2),
	/**
	 * The email address
	 */
	email: z.string(),
	/**
	 * true, if the email is verified
	 */
	emailVerified: z.boolean().optional(),
	/**
	 * The name
	 */
	name: z.string(),
	/**
	 * The master account id if it's a sub account
	 */
	masterAccountId: z.int32().optional(),
	/**
	 * The rights bitmask if it's a sub account: 1 .. manage smartlock, 2 .. operate smartlock, 4 .. manage smartlock config, 8 .. manage smartlock authorizations, 16 .. view smartlock logs, 32 .. manage sub accounts, 64 .. create smartlocks
	 */
	rights: z.int32().min(0).max(127).optional(),
	/**
	 * The language code
	 * @example 'de'
	 */
	language: z.string().optional(),
	/**
	 * The optional config
	 */
	config: accountConfigSchema.optional(),
	/**
	 * The optional profile
	 */
	profile: accountProfileSchema.optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }),
	/**
	 * Set, if your account is not a standard Nuki Web account
	 */
	descent: accountDescentSchema.optional(),
	/**
	 * subscription type of the account (b2b)
	 */
	shsSubscriptionType: z.enum(["BUSINESS", "STANDARD", "BUSINESS_PLUS", "API_ONLY"]).optional(),
	b2bActive: z.boolean().optional(),
	apiTermsOfUse: termsOfUseSchema.optional(),
});

export const accountEmailChangeSchema = z.object({
	/**
	 * The new email for the account
	 */
	email: z.string(),
});

export const accountIntegrationSchema = z.object({
	/**
	 * If the integration/device is an legacy or from the new oauth implementation
	 */
	version: z.enum(["LEGACY", "HYDRA"]),
	/**
	 * Enum key identifying the integration/device, values are e.g. ALEXA, IOS, NUKI_WEB, API_TOKEN etc
	 */
	vendorKey: z.string(),
	/**
	 * Name of the sub-account or null if there is none, which is associated with this token
	 */
	subAccountName: z.string().optional(),
	/**
	 * Id of the sub-account or null if there is none, which is associated with this token
	 */
	subAccountId: z.int32().optional(),
	/**
	 * True if the integration is done via a sub-account
	 */
	subAccount: z.boolean().optional(),
	/**
	 * Name of the token
	 */
	name: z.string(),
	/**
	 * Description given by the user, usually only set for api tokens
	 */
	description: z.string().optional(),
	/**
	 * First creation date of the token
	 */
	createdAt: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Last refresh date of the token
	 */
	lastActiveAt: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The scopes which have been granted to the token
	 */
	scopes: z.array(z.string()).optional(),
	/**
	 * If this is from a legacy integration this is set to true
	 */
	warning: z.boolean().optional(),
	/**
	 * The tokenId if this a manual generated api token
	 */
	tokenId: z.string().optional(),
	/**
	 * The purpose of a manual api token, or null
	 */
	purpose: z.enum(["PERSONAL", "THIRD_PARTY"]).optional(),
	/**
	 * The enum advanced type (HEALTHCARE e.g.) if this integration is a advanced one
	 */
	advancedType: z.string().optional(),
	/**
	 * The enum advanced state (TESTING e.g.) if this integration is a advanced one
	 */
	advancedState: z.string().optional(),
	/**
	 * The clientId of this integration/device used for deleting the integration
	 */
	clientId: z.string(),
	/**
	 * Sort order by which the entry should be sorted, is being set by the vendor key enum
	 */
	sortOrder: z.int32().optional(),
	/**
	 * True this is a device and false this is an integration
	 */
	device: z.boolean().optional(),
});

export const accountOtpEnableSchema = z.object({
	/**
	 * The one time password (otp)
	 */
	otp: z.string(),
});

export const accountPasswordResetSchema = z.object({
	email: z.string(),
	deleteApiTokens: z.boolean().optional(),
});

export const staleDeviceSchema = z.object({
	smartlockId: z.int().optional(),
	name: z.string().optional(),
	read: z.boolean().optional(),
});

export const accountSettingWebSchema = z.object({
	/**
	 * The initial view type of the device page
	 */
	deviceViewType: z.enum(["LIST", "TILE"]).optional(),
	/**
	 * The initial sort type of the device page
	 */
	deviceSortType: z
		.enum(["FAVOURITES_FIRST", "NAME_ASC", "NAME_DESC", "LAST_ADDED_DESC"])
		.optional(),
	/**
	 * If true, Nuki Club info is dismissed and no banner is shown
	 */
	nukiClubDismissed: z.boolean().optional(),
	/**
	 * Additional generic settings. Key/Value Pair, key consists of a prefix (DNS subdomain) and a name (can contains alphanumeric characters with dashes, underscores and dots in between) separated by a dash ("/")
	 * @example '{"web.nuki.io/nfcBannerDismissed": true}'
	 */
	annotations: z.record(z.string(), z.object({})).optional(),
	/**
	 * List of removed staled devices
	 */
	removedStaledDevices: z.array(staleDeviceSchema).optional(),
	/**
	 * List of marked staled devices
	 */
	markedStaledDevices: z.array(staleDeviceSchema).optional(),
});

export const accountSettingSchema = z.object({
	/**
	 * The account settings for Nuki Web
	 */
	web: accountSettingWebSchema.optional(),
});

export const accountSubCreateSchema = z.object({
	/**
	 * The email address
	 * @example 'test@test.at'
	 */
	email: z.string(),
	/**
	 * The password (must be at least 7 chars long)
	 */
	password: z.string(),
	/**
	 * The name of the sub account
	 */
	name: z.string(),
	/**
	 * The right bitmask of the sub account: 1 .. operate smartlock, 2 .. change smartlock config, 4 .. manage smartlock users, 8 .. view smartlock logs, 16 .. manage sub accounts
	 */
	rights: z.int32().min(0).max(31),
	/**
	 * The language code
	 * @example 'de'
	 */
	language: z.string(),
	/**
	 * The optional profile
	 */
	profile: accountProfileSchema.optional(),
});

export const accountSubUpdateSchema = z.object({
	/**
	 * The new email address
	 * @example 'test@test.at'
	 */
	email: z.string().optional(),
	/**
	 * The new password (must be at least 7 chars long)
	 */
	password: z.string().optional(),
	/**
	 * The new name of the sub account
	 */
	name: z.string().optional(),
	/**
	 * The new right bitmask of the sub account: 1 .. operate smartlock, 2 .. change smartlock config, 4 .. manage smartlock users, 8 .. view smartlock logs, 16 .. manage sub accounts, 32 .. manage sub accounts, 64 .. create smartlocks
	 */
	rights: z.int32().min(0).max(127).optional(),
	/**
	 * The language code
	 * @example 'de'
	 */
	language: z.string(),
	/**
	 * The optional config
	 */
	config: accountConfigSchema.optional(),
	/**
	 * The optional profile
	 */
	profile: accountProfileSchema.optional(),
});

export const accountUpdateSchema = z.object({
	/**
	 * The new email address
	 * @example 'test@test.at'
	 */
	email: z.string().optional(),
	/**
	 * The password (must be at least 7 chars long)
	 */
	password: z.string().optional(),
	/**
	 * The name of the account
	 */
	name: z.string().optional(),
	/**
	 * The language code
	 * @example 'de'
	 */
	language: z.string(),
	/**
	 * The optional config
	 */
	config: accountConfigSchema.optional(),
	/**
	 * The optional profile
	 */
	profile: accountProfileSchema.optional(),
});

export const accountUserSchema = z.object({
	/**
	 * The account user id
	 */
	accountUserId: z.int32(),
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The optional type: 0 .. user, 1 .. company
	 */
	type: z.int32().min(0).max(1).optional(),
	/**
	 * The email address
	 */
	email: z.string(),
	/**
	 * The name
	 */
	name: z.string(),
	/**
	 * The language code
	 * @example 'de'
	 */
	language: z.string().optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }),
});

export const accountUserCreateSchema = z.object({
	/**
	 * The optional type - only allowed for caretakers: 0 .. user, 1 .. company
	 */
	type: z.int32().min(0).max(1).optional(),
	/**
	 * The email address
	 */
	email: z.string(),
	/**
	 * The name
	 */
	name: z.string(),
	/**
	 * The language code
	 */
	language: z.enum(["en", "de", "es", "fr", "it", "nl", "cs", "sk"]).optional(),
});

export const accountUserUpdateSchema = z.object({
	/**
	 * The new email address
	 * @example 'test@test.at'
	 */
	email: z.string().optional(),
	/**
	 * The new name of the sub account
	 */
	name: z.string().optional(),
	/**
	 * The new language code
	 */
	language: z.enum(["en", "de", "es", "fr", "it", "nl", "cs", "sk"]).optional(),
});

export const addressSchema = z.object({
	/**
	 * The address id
	 */
	addressId: z.int32(),
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The name of the address
	 */
	name: z.string(),
	/**
	 * The smartlocks for this address
	 */
	smartlockIds: z.array(z.int()),
	/**
	 * The optional service id if the address is from an partner service
	 */
	serviceId: z.enum(["airbnb", "bookingsync"]).optional(),
	/**
	 * The timezone
	 */
	timeZone: z.string().optional(),
	/**
	 * The optional check in time (minutes of the day)
	 */
	checkInTime: z.int32().optional(),
	/**
	 * The optional check out time (minutes of the day)
	 */
	checkOutTime: z.int32().optional(),
	/**
	 * The optional settings object
	 */
	settings: z.record(z.string(), z.object({})).optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }),
});

export const addressCreateSchema = z.object({
	/**
	 * The name of the address
	 */
	name: z.string(),
	/**
	 * The smartlocks for this address
	 */
	smartlockIds: z.array(z.int()),
});

export const addressReservationSchema = z.object({
	/**
	 * The id
	 */
	id: z.string(),
	/**
	 * The address id
	 */
	addressId: z.int32(),
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The email of the guest
	 */
	email: z.string(),
	/**
	 * The name of the guest
	 */
	name: z.string(),
	/**
	 * The number of guests
	 */
	guests: z.int32(),
	/**
	 * The number of guests issued
	 */
	guestsIssued: z.int32(),
	/**
	 * True if a keypad authorization was issued
	 */
	keypadIssued: z.boolean(),
	/**
	 * The state
	 */
	state: z.enum(["canceled", "accepted"]),
	/**
	 * The optional service id if the address is from an partner service
	 */
	serviceId: z.enum(["airbnb", "bookingsync"]).optional(),
	/**
	 * The reference (booking code)
	 */
	reference: z.string().optional(),
	/**
	 * The automation state
	 */
	automation: z.int32(),
	/**
	 * True if the user has checked in, false if the check in is pending, null if it isn't monitored
	 */
	checkedIn: z.boolean().optional(),
	/**
	 * The start date
	 */
	startDate: z.iso.datetime({ offset: true }),
	/**
	 * The end date
	 */
	endDate: z.iso.datetime({ offset: true }),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }),
	isCurrentlyIssuingAuth: z.boolean(),
	isCurrentlyRevokingAuth: z.boolean(),
	hasCustomAccessTimes: z.boolean(),
	currentlyIssuingAuth: z.boolean().optional(),
	currentlyRevokingAuth: z.boolean().optional(),
});

export const addressTokenSchema = z.object({
	/**
	 * The id
	 */
	id: z.string(),
	/**
	 * The address id
	 */
	addressId: z.int32(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The redeem date
	 */
	redeemDate: z.iso.datetime({ offset: true }),
	/**
	 * The redeem account id
	 */
	redeemAccountId: z.int32(),
	/**
	 * The list of invite keys
	 */
	inviteKeys: z.array(z.string()).optional(),
	/**
	 * The redeem result
	 */
	redeemResult: z.enum(["ok", "failed"]).optional(),
});

export const addressTokenInfoSchema = z.object({
	/**
	 * The id
	 */
	id: z.string(),
	/**
	 * The address name
	 */
	addressName: z.string(),
	/**
	 * The associated smartlock names
	 */
	smartlockNames: z.array(z.string()),
});

export const addressUnitSchema = z.object({
	/**
	 * The id
	 */
	id: z.string().optional(),
	/**
	 * The name of the address unit
	 */
	name: z.string(),
	/**
	 * The address id
	 */
	addressId: z.int32().optional(),
	/**
	 * The address token id
	 */
	addressTokenId: z.string().optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
});

export const addressUnitResponseSchema = z.object({
	/**
	 * The id
	 */
	id: z.string().optional(),
	/**
	 * The name of the address unit
	 */
	name: z.string(),
	/**
	 * The address id
	 */
	addressId: z.int32().optional(),
	/**
	 * The address token id
	 */
	addressTokenId: z.string().optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The redeem date
	 */
	redeemDate: z.iso.datetime({ offset: true }),
	/**
	 * The redeem result
	 */
	redeemResult: z.enum(["ok", "failed"]).optional(),
});

export const addressUpdateSchema = z.object({
	/**
	 * The name of the address
	 */
	name: z.string().optional(),
	/**
	 * The smartlocks for this address
	 */
	smartlockIds: z.array(z.int()).optional(),
	/**
	 * The optional settings
	 */
	settings: z.record(z.string(), z.object({})).optional(),
});

export const advancedApiKeySchema = z.object({
	/**
	 * The name of the company for which you apply for access. Only the first 17 characters of your integration's name will be visible in the device's activity log.
	 */
	name: z.string(),
	/**
	 * The country of the headquarter or the country where you are mainly doing business in
	 */
	country: z.string(),
	/**
	 * Describe the services and/or products you offer to your customers and how your customers would use Nuki devices in their processes
	 */
	description: z.string(),
	/**
	 * The application type
	 */
	type: z.enum(["ONLY_SECRET", "SHORT_RENTAL", "HEALTHCARE", "SMART_HOME", "OTHER"]),
	/**
	 * The status of the webhook posting automation
	 */
	webhookStatus: z.enum(["ACTIVE", "DEACTIVATED"]).optional(),
	/**
	 * A website where we can find more information on the company and its business model
	 */
	url: z.string(),
	/**
	 * An email address where we can contact you for checks on your application
	 */
	email: z.string(),
	/**
	 * The URL where our webhooks should point to
	 */
	webhookUrl: z.string(),
	/**
	 * The features to trigger webhooks, for all types except 'ONLY_SECRET'
	 */
	webhookFeatures: z
		.array(
			z.enum([
				"DEVICE_STATUS",
				"DEVICE_MASTERDATA",
				"DEVICE_CONFIG",
				"DEVICE_LOGS",
				"DEVICE_AUTHS",
				"ACCOUNT_USER",
			]),
		)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		}),
	/**
	 * Whether the advanced API key is restricted
	 */
	restricted: z.boolean(),
	/**
	 * The client secret, visible if application is approved (status >= 'TESTING')
	 */
	secret: z.string(),
	/**
	 * The application status
	 */
	status: z.enum(["INACTIVE", "APPLIED", "TESTING", "ACTIVE"]),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }),
});

export const advancedApiKeyCreateSchema = z.object({
	/**
	 * The name of the company for which you apply for access. Only the first 17 characters of your integration's name will be visible in the device's activity log.
	 */
	name: z.string(),
	/**
	 * The country of the headquarter or the country where you are mainly doing business in
	 */
	country: z.string(),
	/**
	 * Describe the services and/or products you offer to your customers and how your customers would use Nuki devices in their processes
	 */
	description: z.string(),
	/**
	 * The application type
	 */
	type: z.enum(["ONLY_SECRET", "SHORT_RENTAL", "HEALTHCARE", "SMART_HOME", "OTHER"]),
	/**
	 * The status of the webhook posting automation
	 */
	webhookStatus: z.enum(["ACTIVE", "DEACTIVATED"]).optional(),
	/**
	 * A website where we can find more information on the company and its business model
	 */
	url: z.string(),
	/**
	 * An email address where we can contact you for checks on your application
	 */
	email: z.string(),
	/**
	 * The URL where our webhooks should point to
	 */
	webhookUrl: z.string(),
	/**
	 * The features to trigger webhooks, for all types except 'ONLY_SECRET'
	 */
	webhookFeatures: z
		.array(
			z.enum([
				"DEVICE_STATUS",
				"DEVICE_MASTERDATA",
				"DEVICE_CONFIG",
				"DEVICE_LOGS",
				"DEVICE_AUTHS",
				"ACCOUNT_USER",
			]),
		)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		}),
	/**
	 * Whether the advanced API key is restricted
	 */
	restricted: z.boolean(),
});

export const advancedApiKeyUpdateSchema = z.object({
	/**
	 * The URL where our webhooks should point to
	 */
	webhookUrl: z.string(),
	/**
	 * The features to trigger webhooks, for all types except 'ONLY_SECRET'
	 */
	webhookFeatures: z
		.array(
			z.enum([
				"DEVICE_STATUS",
				"DEVICE_MASTERDATA",
				"DEVICE_CONFIG",
				"DEVICE_LOGS",
				"DEVICE_AUTHS",
				"ACCOUNT_USER",
			]),
		)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		}),
});

export const advancedConfirmationResponseSchema = z.object({
	/**
	 * A UUID to identify the upcoming asynchronously web hook response
	 */
	requestId: z.string(),
	/**
	 * Contains error message and smartlock IDs, if auths can not be created because they need subscription.
	 */
	error: z.string().optional(),
});

export const apiKeySchema = z.object({
	/**
	 * The id
	 */
	apiKeyId: z.int32(),
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The description
	 */
	description: z.string().optional(),
	/**
	 * The redirect uris
	 */
	redirectUris: z.array(z.string()).optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The api key
	 */
	apiKey: z.string().optional(),
});

export const apiKeyAdvancedSchema = z.object({
	name: z.string().optional(),
	country: z.string().optional(),
	description: z.string().optional(),
	type: z.enum(["ONLY_SECRET", "SHORT_RENTAL", "HEALTHCARE", "SMART_HOME", "OTHER"]).optional(),
	url: z.string().optional(),
	email: z.string().optional(),
	webhookFeatures: z
		.array(
			z.enum([
				"DEVICE_STATUS",
				"DEVICE_MASTERDATA",
				"DEVICE_CONFIG",
				"DEVICE_LOGS",
				"DEVICE_AUTHS",
				"ACCOUNT_USER",
			]),
		)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	webhookUrl: z.string().optional(),
	webhookSentSuccessfully: z.int32().optional(),
	webhookSentErroneous: z.int32().optional(),
	lastSuccessfulPost: z.iso.datetime({ offset: true }).optional(),
	lastPostDuration: z.int().optional(),
	lastPostSuccesful: z.boolean().optional(),
	status: z.enum(["INACTIVE", "APPLIED", "TESTING", "ACTIVE"]).optional(),
	webhookStatus: z.enum(["ACTIVE", "DEACTIVATED"]).optional(),
	creationDate: z.iso.datetime({ offset: true }).optional(),
	updateDate: z.iso.datetime({ offset: true }).optional(),
	restricted: z.boolean().optional(),
});

export const apiKeyCreateSchema = z.object({
	/**
	 * The description
	 */
	description: z.string().optional(),
	/**
	 * The list of redirect uris
	 */
	redirectUris: z.array(z.string()).optional(),
});

export const completableFutureListApiKeySchema = z.object({
	completedExceptionally: z.boolean().optional(),
	numberOfDependents: z.int32().optional(),
	done: z.boolean().optional(),
	cancelled: z.boolean().optional(),
});

export const apiKeyServiceSchema = z.object({
	byActiveWebhook: completableFutureListApiKeySchema.optional(),
});

export const apiKeyTokenSchema = z.object({
	/**
	 * The id
	 */
	id: z.string(),
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The description
	 */
	description: z.string().optional(),
	/**
	 * The access token
	 */
	accessToken: z.string().optional(),
	/**
	 * The list of scopes
	 */
	scopes: z.array(z.string()),
	/**
	 * The purpose of the token
	 */
	purpose: z.enum(["PERSONAL", "THIRD_PARTY"]).optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
});

export const apiKeyTokenCreateSchema = z.object({
	/**
	 * The description
	 */
	description: z.string().optional(),
	/**
	 * The list of scopes
	 */
	scopes: z.array(z.string()).optional(),
	/**
	 * The purpose
	 */
	purpose: z.enum(["PERSONAL", "THIRD_PARTY"]).optional(),
});

export const apiKeyTokenUpdateSchema = z.object({
	/**
	 * The description
	 */
	description: z.string().optional(),
	/**
	 * The list of scopes
	 */
	scopes: z.array(z.string()).optional(),
});

export const apiKeyUpdateSchema = z.object({
	/**
	 * The description
	 */
	description: z.string().optional(),
	/**
	 * The list of redirect uris
	 */
	redirectUris: z.array(z.string()).optional(),
});

export const filterSchema = z.object({});

export const levelSchema = z.object({
	name: z.string().optional(),
	resourceBundleName: z.string().optional(),
	localizedName: z.string().optional(),
});

export const formatterSchema = z.object({});

export const errorManagerSchema = z.object({});

export const handlerSchema = z.object({
	filter: filterSchema.optional(),
	formatter: formatterSchema.optional(),
	errorManager: errorManagerSchema.optional(),
	encoding: z.string().optional(),
	level: levelSchema.optional(),
});

export const localeSchema = z.object({
	language: z.string().optional(),
	displayName: z.string().optional(),
	country: z.string().optional(),
	variant: z.string().optional(),
	script: z.string().optional(),
	unicodeLocaleAttributes: z
		.array(z.string())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	unicodeLocaleKeys: z
		.array(z.string())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	displayLanguage: z.string().optional(),
	displayScript: z.string().optional(),
	displayCountry: z.string().optional(),
	displayVariant: z.string().optional(),
	extensionKeys: z
		.array(z.string())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	iso3Language: z.string().optional(),
	iso3Country: z.string().optional(),
});

export const enumerationStringSchema = z.object({});

export const resourceBundleSchema = z.object({
	locale: localeSchema.optional(),
	keys: enumerationStringSchema.optional(),
	baseBundleName: z.string().optional(),
});

export const loggerSchema = z.object({
	name: z.string().optional(),
	get parent(): z.ZodOptional<typeof loggerSchema> {
		return loggerSchema.optional();
	},
	filter: filterSchema.optional(),
	level: levelSchema.optional(),
	resourceBundleName: z.string().optional(),
	handlers: z.array(handlerSchema).optional(),
	useParentHandlers: z.boolean().optional(),
	resourceBundle: resourceBundleSchema.optional(),
});

export const restletSchema = z.object({
	author: z.string().optional(),
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	description: z.string().optional(),
	name: z.string().optional(),
	owner: z.string().optional(),
	started: z.boolean().optional(),
	get logger(): z.ZodOptional<typeof loggerSchema> {
		return loggerSchema.optional();
	},
	get application(): z.ZodOptional<typeof applicationSchema> {
		return applicationSchema.optional();
	},
	stopped: z.boolean().optional(),
});

export const parameterSchema = z.object({
	name: z.string().optional(),
	value: z.string().optional(),
});

export const enrolerSchema = z.object({});

export const verifierSchema = z.object({});

export const scheduledExecutorServiceSchema = z.object({
	terminated: z.boolean().optional(),
	shutdown: z.boolean().optional(),
});

export const contextSchema = z.object({
	get clientDispatcher(): z.ZodOptional<typeof restletSchema> {
		return restletSchema.optional();
	},
	get serverDispatcher(): z.ZodOptional<typeof restletSchema> {
		return restletSchema.optional();
	},
	attributes: z.record(z.string(), z.object({})).optional(),
	get logger(): z.ZodOptional<typeof loggerSchema> {
		return loggerSchema.optional();
	},
	parameters: z.array(parameterSchema).optional(),
	defaultEnroler: enrolerSchema.optional(),
	defaultVerifier: verifierSchema.optional(),
	executorService: scheduledExecutorServiceSchema.optional(),
});

export const roleSchema = z.object({
	get application(): z.ZodOptional<typeof applicationSchema> {
		return applicationSchema.optional();
	},
	get childRoles(): z.ZodOptional<z.ZodArray<typeof roleSchema>> {
		return z.array(roleSchema).optional();
	},
	description: z.string().optional(),
	name: z.string().optional(),
});

export const serviceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const connegServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	strict: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const converterServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const protocolSchema = z.object({
	confidential: z.boolean().optional(),
	defaultPort: z.int32().optional(),
	description: z.string().optional(),
	name: z.string().optional(),
	schemeName: z.string().optional(),
	technicalName: z.string().optional(),
	version: z.string().optional(),
});

export const referenceSchema = z.object({
	get baseRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	absolute: z.boolean().optional(),
	scheme: z.string().optional(),
	opaque: z.boolean().optional(),
	authority: z.string().optional(),
	relative: z.boolean().optional(),
	query: z.string().optional(),
	path: z.string().optional(),
	userInfo: z.string().optional(),
	schemeSpecificPart: z.string().optional(),
	fragment: z.string().optional(),
	extensions: z.string().optional(),
	matrix: z.string().optional(),
	matrixAsForm: z.array(parameterSchema).optional(),
	queryAsForm: z.array(parameterSchema).optional(),
	extensionsAsArray: z.array(z.string()).optional(),
	hierarchicalPart: z.string().optional(),
	hostDomain: z.string().optional(),
	hostIdentifier: z.string().optional(),
	hostPort: z.int32().optional(),
	lastSegment: z.string().optional(),
	get parentRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	relativePart: z.string().optional(),
	get relativeRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	remainingPart: z.string().optional(),
	schemeProtocol: protocolSchema.optional(),
	segments: z.array(z.string()).optional(),
	get targetRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	hierarchical: z.boolean().optional(),
	identifier: z.string().optional(),
});

export const metadataSchema = z.object({
	description: z.string().optional(),
	name: z.string().optional(),
	get parent(): z.ZodOptional<typeof metadataSchema> {
		return metadataSchema.optional();
	},
});

export const characterSetSchema = z.object({
	description: z.string().optional(),
	name: z.string().optional(),
	get parent(): z.ZodOptional<typeof metadataSchema> {
		return metadataSchema.optional();
	},
});

export const encodingSchema = z.object({
	description: z.string().optional(),
	name: z.string().optional(),
	get parent(): z.ZodOptional<typeof metadataSchema> {
		return metadataSchema.optional();
	},
});

export const languageSchema = z.object({
	description: z.string().optional(),
	name: z.string().optional(),
	subTags: z.array(z.string()).optional(),
	get parent(): z.ZodOptional<typeof languageSchema> {
		return languageSchema.optional();
	},
	primaryTag: z.string().optional(),
});

export const mediaTypeSchema = z.object({
	description: z.string().optional(),
	name: z.string().optional(),
	parameters: z.array(parameterSchema).optional(),
	get parent(): z.ZodOptional<typeof mediaTypeSchema> {
		return mediaTypeSchema.optional();
	},
	mainType: z.string().optional(),
	concrete: z.boolean().optional(),
	subType: z.string().optional(),
});

export const metadataServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	defaultCharacterSet: characterSetSchema.optional(),
	defaultEncoding: encodingSchema.optional(),
	get defaultLanguage(): z.ZodOptional<typeof languageSchema> {
		return languageSchema.optional();
	},
	get defaultMediaType(): z.ZodOptional<typeof mediaTypeSchema> {
		return mediaTypeSchema.optional();
	},
	allEncodingExtensionNames: z.array(z.string()).optional(),
	allCharacterSetExtensionNames: z.array(z.string()).optional(),
	allExtensionNames: z.array(z.string()).optional(),
	allLanguageExtensionNames: z.array(z.string()).optional(),
	allMediaTypeExtensionNames: z.array(z.string()).optional(),
	stopped: z.boolean().optional(),
});

export const statusServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	get connegService(): z.ZodOptional<typeof connegServiceSchema> {
		return connegServiceSchema.optional();
	},
	contactEmail: z.string().optional(),
	get converterService(): z.ZodOptional<typeof converterServiceSchema> {
		return converterServiceSchema.optional();
	},
	get homeRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	get metadataService(): z.ZodOptional<typeof metadataServiceSchema> {
		return metadataServiceSchema.optional();
	},
	overwriting: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const rangeServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const taskServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	corePoolSize: z.int32().optional(),
	daemon: z.boolean().optional(),
	shutdownAllowed: z.boolean().optional(),
	terminated: z.boolean().optional(),
	shutdown: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const tunnelServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	characterSetParameter: z.string().optional(),
	encodingParameter: z.string().optional(),
	extensionsTunnel: z.boolean().optional(),
	headersTunnel: z.boolean().optional(),
	languageParameter: z.string().optional(),
	mediaTypeParameter: z.string().optional(),
	methodHeader: z.string().optional(),
	methodParameter: z.string().optional(),
	methodTunnel: z.boolean().optional(),
	preferencesTunnel: z.boolean().optional(),
	queryTunnel: z.boolean().optional(),
	userAgentTunnel: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const connectorServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	clientProtocols: z.array(protocolSchema).optional(),
	serverProtocols: z.array(protocolSchema).optional(),
	stopped: z.boolean().optional(),
});

export const decoderServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	stopped: z.boolean().optional(),
});

export const encoderServiceSchema = z.object({
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	enabled: z.boolean().optional(),
	started: z.boolean().optional(),
	get acceptedMediaTypes(): z.ZodOptional<z.ZodArray<typeof mediaTypeSchema>> {
		return z.array(mediaTypeSchema).optional();
	},
	get ignoredMediaTypes(): z.ZodOptional<z.ZodArray<typeof mediaTypeSchema>> {
		return z.array(mediaTypeSchema).optional();
	},
	minimumSize: z.int().optional(),
	stopped: z.boolean().optional(),
});

export const applicationSchema = z.object({
	author: z.string().optional(),
	get context(): z.ZodOptional<typeof contextSchema> {
		return contextSchema.optional();
	},
	description: z.string().optional(),
	name: z.string().optional(),
	owner: z.string().optional(),
	started: z.boolean().optional(),
	debugging: z.boolean().optional(),
	get inboundRoot(): z.ZodOptional<typeof restletSchema> {
		return restletSchema.optional();
	},
	get outboundRoot(): z.ZodOptional<typeof restletSchema> {
		return restletSchema.optional();
	},
	get roles(): z.ZodOptional<z.ZodArray<typeof roleSchema>> {
		return z.array(roleSchema).optional();
	},
	get services(): z.ZodOptional<z.ZodArray<typeof serviceSchema>> {
		return z.array(serviceSchema).optional();
	},
	get statusService(): z.ZodOptional<typeof statusServiceSchema> {
		return statusServiceSchema.optional();
	},
	get connegService(): z.ZodOptional<typeof connegServiceSchema> {
		return connegServiceSchema.optional();
	},
	get metadataService(): z.ZodOptional<typeof metadataServiceSchema> {
		return metadataServiceSchema.optional();
	},
	get converterService(): z.ZodOptional<typeof converterServiceSchema> {
		return converterServiceSchema.optional();
	},
	get rangeService(): z.ZodOptional<typeof rangeServiceSchema> {
		return rangeServiceSchema.optional();
	},
	get taskService(): z.ZodOptional<typeof taskServiceSchema> {
		return taskServiceSchema.optional();
	},
	get tunnelService(): z.ZodOptional<typeof tunnelServiceSchema> {
		return tunnelServiceSchema.optional();
	},
	get connectorService(): z.ZodOptional<typeof connectorServiceSchema> {
		return connectorServiceSchema.optional();
	},
	get decoderService(): z.ZodOptional<typeof decoderServiceSchema> {
		return decoderServiceSchema.optional();
	},
	get encoderService(): z.ZodOptional<typeof encoderServiceSchema> {
		return encoderServiceSchema.optional();
	},
	get logger(): z.ZodOptional<typeof loggerSchema> {
		return loggerSchema.optional();
	},
	get application(): z.ZodOptional<typeof applicationSchema> {
		return applicationSchema.optional();
	},
	stopped: z.boolean().optional(),
});

export const authenticationInfoSchema = z.object({
	nextServerNonce: z.string().optional(),
	nonceCount: z.int32().optional(),
	clientNonce: z.string().optional(),
	quality: z.string().optional(),
	responseDigest: z.string().optional(),
});

export const smartlockWebConfigSchema = z.object({
	/**
	 * True if a battery warning is send via email, if null/not send, the value is not being updated
	 */
	batteryWarningPerMailEnabled: z.boolean().optional(),
	/**
	 * Contains the account ids which have dismissed the lift up handle warning, if null/not send, the value is not being updated. To clear send a empty array []
	 */
	dismissedLiftUpHandleWarning: z.array(z.int32()).optional(),
});

export const webConfigRequestSchema = z.object({
	smartlockId: z.int().optional(),
	webConfig: smartlockWebConfigSchema.optional(),
});

export const bulkWebConfigRequestSchema = z.object({
	webConfigRequests: z.array(webConfigRequestSchema).optional(),
});

export const cacheDirectiveSchema = z.object({
	digit: z.boolean().optional(),
	name: z.string().optional(),
	value: z.string().optional(),
});

export const publicKeySchema = z.object({
	encoded: z.array(z.base64()).optional(),
	format: z.string().optional(),
	algorithm: z.string().optional(),
});

export const certificateSchema = z.object({
	type: z.string().optional(),
	encoded: z.array(z.base64()).optional(),
	publicKey: publicKeySchema.optional(),
});

export const challengeSchemeSchema = z.object({
	description: z.string().optional(),
	name: z.string().optional(),
	technicalName: z.string().optional(),
});

export const challengeRequestSchema = z.object({
	rawValue: z.string().optional(),
	parameters: z.array(parameterSchema).optional(),
	scheme: challengeSchemeSchema.optional(),
	serverNonce: z.string().optional(),
	realm: z.string().optional(),
	opaque: z.string().optional(),
	digestAlgorithm: z.string().optional(),
	qualityOptions: z.array(z.string()).optional(),
	get domainRefs(): z.ZodOptional<z.ZodArray<typeof referenceSchema>> {
		return z.array(referenceSchema).optional();
	},
	stale: z.boolean().optional(),
});

export const principalSchema = z.object({
	name: z.string().optional(),
});

export const challengeResponseSchema = z.object({
	rawValue: z.string().optional(),
	parameters: z.array(parameterSchema).optional(),
	scheme: challengeSchemeSchema.optional(),
	serverNonce: z.string().optional(),
	realm: z.string().optional(),
	opaque: z.string().optional(),
	digestAlgorithm: z.string().optional(),
	clientNonce: z.string().optional(),
	get digestRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	identifier: z.string().optional(),
	quality: z.string().optional(),
	secret: z.array(z.string()).optional(),
	secretAlgorithm: z.string().optional(),
	serverNounceCount: z.int32().optional(),
	timeIssued: z.int().optional(),
	principal: principalSchema.optional(),
	serverNounceCountAsHex: z.string().optional(),
});

export const preferenceCharacterSetSchema = z.object({
	metadata: characterSetSchema.optional(),
	parameters: z.array(parameterSchema).optional(),
	quality: z.number().optional(),
});

export const preferenceEncodingSchema = z.object({
	metadata: encodingSchema.optional(),
	parameters: z.array(parameterSchema).optional(),
	quality: z.number().optional(),
});

export const preferenceLanguageSchema = z.object({
	get metadata(): z.ZodOptional<typeof languageSchema> {
		return languageSchema.optional();
	},
	parameters: z.array(parameterSchema).optional(),
	quality: z.number().optional(),
});

export const preferenceMediaTypeSchema = z.object({
	get metadata(): z.ZodOptional<typeof mediaTypeSchema> {
		return mediaTypeSchema.optional();
	},
	parameters: z.array(parameterSchema).optional(),
	quality: z.number().optional(),
});

export const productSchema = z.object({
	comment: z.string().optional(),
	name: z.string().optional(),
	version: z.string().optional(),
});

export const expectationSchema = z.object({
	name: z.string().optional(),
	parameters: z.array(parameterSchema).optional(),
	value: z.string().optional(),
});

export const userSchema = z.object({
	email: z.string().optional(),
	firstName: z.string().optional(),
	identifier: z.string().optional(),
	lastName: z.string().optional(),
	secret: z.array(z.string()).optional(),
	name: z.string().optional(),
});

export const clientInfoSchema = z.object({
	acceptedCharacterSets: z.array(preferenceCharacterSetSchema).optional(),
	acceptedEncodings: z.array(preferenceEncodingSchema).optional(),
	acceptedLanguages: z.array(preferenceLanguageSchema).optional(),
	acceptedMediaTypes: z.array(preferenceMediaTypeSchema).optional(),
	acceptedPatches: z.array(preferenceMediaTypeSchema).optional(),
	address: z.string().optional(),
	agent: z.string().optional(),
	agentAttributes: z.record(z.string(), z.string()).optional(),
	agentProducts: z.array(productSchema).optional(),
	authenticated: z.boolean().optional(),
	certificates: z.array(certificateSchema).optional(),
	cipherSuite: z.string().optional(),
	expectations: z.array(expectationSchema).optional(),
	forwardedAddresses: z.array(z.string()).optional(),
	from: z.string().optional(),
	port: z.int32().optional(),
	principals: z.array(principalSchema).optional(),
	get roles(): z.ZodOptional<z.ZodArray<typeof roleSchema>> {
		return z.array(roleSchema).optional();
	},
	user: userSchema.optional(),
	upstreamAddress: z.string().optional(),
	agentName: z.string().optional(),
	agentVersion: z.string().optional(),
	mainAgentProduct: productSchema.optional(),
});

export const companySchema = z.object({
	name: z.string().optional(),
	email: z.string().optional(),
});

export const completableFutureSchema = z.object({
	completedExceptionally: z.boolean().optional(),
	numberOfDependents: z.int32().optional(),
	done: z.boolean().optional(),
	cancelled: z.boolean().optional(),
});

export const tagSchema = z.object({
	name: z.string().optional(),
	weak: z.boolean().optional(),
});

export const conditionsSchema = z.object({
	match: z.array(tagSchema).optional(),
	modifiedSince: z.iso.datetime({ offset: true }).optional(),
	noneMatch: z.array(tagSchema).optional(),
	rangeDate: z.iso.datetime({ offset: true }).optional(),
	rangeTag: tagSchema.optional(),
	unmodifiedSince: z.iso.datetime({ offset: true }).optional(),
});

export const cookieSchema = z.object({
	domain: z.string().optional(),
	name: z.string().optional(),
	path: z.string().optional(),
	value: z.string().optional(),
	version: z.int32().optional(),
});

export const cookieSettingSchema = z.object({
	domain: z.string().optional(),
	name: z.string().optional(),
	path: z.string().optional(),
	value: z.string().optional(),
	version: z.int32().optional(),
	accessRestricted: z.boolean().optional(),
	comment: z.string().optional(),
	maxAge: z.int32().optional(),
	secure: z.boolean().optional(),
	description: z.string().optional(),
});

export const decentralWebhookSchema = z.object({
	/**
	 * The identifier
	 */
	id: z.int32().optional(),
	/**
	 * The secret to sign the webhook's payload
	 */
	secret: z.string().optional(),
	/**
	 * The URL where our webhooks (POST requests) should point to (needs to be https)
	 */
	webhookUrl: z.string(),
	/**
	 * The features to trigger webhooks, set values: DEVICE_STATUS, DEVICE_MASTERDATA, DEVICE_CONFIG, DEVICE_LOGS, DEVICE_AUTHS, ACCOUNT_USER
	 */
	webhookFeatures: z
		.array(
			z.enum([
				"DEVICE_STATUS",
				"DEVICE_MASTERDATA",
				"DEVICE_CONFIG",
				"DEVICE_LOGS",
				"DEVICE_AUTHS",
				"ACCOUNT_USER",
			]),
		)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		}),
});

export const digestSchema = z.object({
	algorithm: z.string().optional(),
	value: z.array(z.base64()).optional(),
});

export const dispositionSchema = z.object({
	parameters: z.array(parameterSchema).optional(),
	type: z.string().optional(),
	filename: z.string().optional(),
});

export const enumerationSchema = z.object({});

export const headerSchema = z.object({
	name: z.string().optional(),
	value: z.string().optional(),
});

export const inputStreamSchema = z.object({});

export const methodSchema = z.object({
	description: z.string().optional(),
	idempotent: z.boolean().optional(),
	name: z.string().optional(),
	replying: z.boolean().optional(),
	safe: z.boolean().optional(),
	uri: z.string().optional(),
});

export const myAccountSchema = z.object({
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The type: 0 .. user, 1 .. company, 2 .. caretaker
	 */
	type: z.int32().min(0).max(2),
	/**
	 * The email address
	 */
	email: z.string(),
	/**
	 * true, if the email is verified
	 */
	emailVerified: z.boolean().optional(),
	/**
	 * The name
	 */
	name: z.string(),
	/**
	 * The master account id if it's a sub account
	 */
	masterAccountId: z.int32().optional(),
	/**
	 * The rights bitmask if it's a sub account: 1 .. manage smartlock, 2 .. operate smartlock, 4 .. manage smartlock config, 8 .. manage smartlock authorizations, 16 .. view smartlock logs, 32 .. manage sub accounts, 64 .. create smartlocks
	 */
	rights: z.int32().min(0).max(127).optional(),
	/**
	 * The language code
	 * @example 'de'
	 */
	language: z.string().optional(),
	/**
	 * The optional config
	 */
	config: accountConfigSchema.optional(),
	/**
	 * The optional profile
	 */
	profile: accountProfileSchema.optional(),
	/**
	 * The secret base64 encoded
	 */
	secret: z.array(z.base64()).optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }),
	/**
	 * Set, if your account is not a standard Nuki Web account
	 */
	descent: accountDescentSchema.optional(),
	/**
	 * subscription type of the account (b2b)
	 */
	shsSubscriptionType: z.enum(["BUSINESS", "STANDARD", "BUSINESS_PLUS", "API_ONLY"]).optional(),
	b2bActive: z.boolean().optional(),
	apiTermsOfUse: termsOfUseSchema.optional(),
});

export const namedValueSchema = z.object({
	name: z.string().optional(),
	value: z.object({}).optional(),
});

export const namedValueStringSchema = z.object({
	name: z.string().optional(),
	value: z.string().optional(),
});

export const notificationSettingSchema = z.object({
	/**
	 * The smartlock ID, if not set all Smart Locks of the account  are enabled for push notifications
	 */
	smartlockId: z.int().optional(),
	/**
	 * A set on which push notifications should be triggered: lock, unlock, unlatch, lockngo, open, openSSR2 (second output of a Smart Module), ring, doorsensor, warnings, smartlock
	 */
	triggerEvents: z.array(z.string()).refine((items) => new Set(items).size === items.length, {
		message: "Array entries must be unique",
	}),
	/**
	 * A set of auth IDs to filter push notifications to certain  users or keypads. If no entry push notifications are triggered for all users and keypads
	 */
	authIds: z
		.array(z.string())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
});

export const notificationSchema = z.object({
	/**
	 * The unique notificationId for the notification
	 */
	notificationId: z.string().optional(),
	/**
	 * The reference ID, an ID to identify a foreign system
	 */
	referenceId: z.string().optional(),
	/**
	 * The push ID or the POST URL for a webhook
	 */
	pushId: z.string(),
	/**
	 * The 40 byte hex string to sign the checksumof the POST payload if the notification is webhook (os=2)
	 * @example '8d41a187c3954f886f9de3a88c2ef22df0eac190'
	 */
	secret: z.string().optional(),
	/**
	 * The operating system: 0 .. Android, 1 .. iOS, 2 .. web hook
	 */
	os: z.int32(),
	/**
	 * The language of push messages: cs, de, en (default), es, fr, it, nl, sk
	 */
	language: z.string().optional(),
	/**
	 * Current state: 0 .. init, 1 .. active, 2 .. failed
	 */
	status: z.int32().optional(),
	/**
	 * The last active date
	 */
	lastActiveDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Settings per Smart Lock
	 */
	settings: z.array(notificationSettingSchema),
});

export const objectIdSchema = z.object({
	timestamp: z.int32().optional(),
	counter: z.int32().optional(),
	time: z.int().optional(),
	date: z.iso.datetime({ offset: true }).optional(),
	machineIdentifier: z.int32().optional(),
	processIdentifier: z.int32().optional(),
	timeSecond: z.int32().optional(),
});

export const openerIntercomBrandSchema = z.object({
	/**
	 * The brand ID
	 */
	brandId: z.int32(),
	/**
	 * The brand name
	 */
	brand: z.string(),
});

export const openerIntercomModelSchema = z.object({
	/**
	 * The intercom ID
	 */
	intercomId: z.int32(),
	/**
	 * The related brand ID
	 */
	brandId: z.int32(),
	/**
	 * The type of the model
	 */
	type: z.int32(),
	/**
	 * The model name
	 */
	model: z.string(),
	/**
	 * Verified Nuki intercom: 1 .. verified to work, 2 .. may be compatible, but not verified, 3 .. not compatible
	 */
	verified: z.int32(),
	/**
	 * Connection for ground BUS
	 */
	conGndBus: z.string(),
	/**
	 * Connection for audio BUS
	 */
	conBusAudio: z.string(),
	/**
	 * Connection for audio out
	 */
	conAudioout: z.string(),
	/**
	 * Connection for doorbell plus
	 */
	conDoorbellPlus: z.string(),
	/**
	 * Connection for doorbell minus
	 */
	conDoorbellMinus: z.string(),
	/**
	 * Connection for open the door
	 */
	conOpendoor: z.string(),
	/**
	 * Connection for ground analogue
	 */
	conGndAnalogue: z.string(),
	/**
	 * Settings value for BUS mode switch
	 */
	busModeSwitch: z.int32(),
	/**
	 * Settings value for BUS mode switch short cicuit duration
	 */
	busModeSwitchShortCircuitDuration: z.int32(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }).optional(),
});

export const paginationSchema = z.object({
	totalItems: z.int().optional(),
	totalPages: z.int32().optional(),
	currentPage: z.int32().optional(),
	nextPage: z.string().optional(),
	prevPage: z.string().optional(),
	pageSize: z.int32().optional(),
});

export const paginatedResponseSchema = z.object({
	results: z.array(z.object({})).optional(),
	pagination: paginationSchema.optional(),
});

export const preferenceSchema = z.object({
	get metadata(): z.ZodOptional<typeof metadataSchema> {
		return metadataSchema.optional();
	},
	parameters: z.array(parameterSchema).optional(),
	quality: z.number().optional(),
});

export const rangeSchema = z.object({
	index: z.int().optional(),
	instanceSize: z.int().optional(),
	size: z.int().optional(),
	unitName: z.string().optional(),
});

export const readableByteChannelSchema = z.object({
	open: z.boolean().optional(),
});

export const readerSchema = z.object({});

export const recipientInfoSchema = z.object({
	protocol: protocolSchema.optional(),
	comment: z.string().optional(),
	name: z.string().optional(),
});

export const selectionListenerSchema = z.object({});

export const selectableChannelSchema = z.object({
	registered: z.boolean().optional(),
	blocking: z.boolean().optional(),
	open: z.boolean().optional(),
});

export const wakeupListenerSchema = z.object({});

export const selectionRegistrationSchema = z.object({
	canceling: z.boolean().optional(),
	interestOperations: z.int32().optional(),
	selectionListener: selectionListenerSchema.optional(),
	readyOperations: z.int32().optional(),
	selectableChannel: selectableChannelSchema.optional(),
	wakeupListener: wakeupListenerSchema.optional(),
	readable: z.boolean().optional(),
	writable: z.boolean().optional(),
	connectable: z.boolean().optional(),
	interestReady: z.boolean().optional(),
});

export const representationSchema = z.object({
	characterSet: characterSetSchema.optional(),
	encodings: z.array(encodingSchema).optional(),
	get locationRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	get languages(): z.ZodOptional<z.ZodArray<typeof languageSchema>> {
		return z.array(languageSchema).optional();
	},
	get mediaType(): z.ZodOptional<typeof mediaTypeSchema> {
		return mediaTypeSchema.optional();
	},
	modificationDate: z.iso.datetime({ offset: true }).optional(),
	tag: tagSchema.optional(),
	available: z.boolean().optional(),
	digest: digestSchema.optional(),
	disposition: dispositionSchema.optional(),
	expirationDate: z.iso.datetime({ offset: true }).optional(),
	range: rangeSchema.optional(),
	size: z.int().optional(),
	empty: z.boolean().optional(),
	channel: readableByteChannelSchema.optional(),
	transient: z.boolean().optional(),
	text: z.string().optional(),
	reader: readerSchema.optional(),
	availableSize: z.int().optional(),
	registration: selectionRegistrationSchema.optional(),
	stream: inputStreamSchema.optional(),
	selectable: z.boolean().optional(),
});

export const uniformSchema = z.object({});

export const stackTraceElementSchema = z.object({
	classLoaderName: z.string().optional(),
	moduleName: z.string().optional(),
	moduleVersion: z.string().optional(),
	methodName: z.string().optional(),
	fileName: z.string().optional(),
	lineNumber: z.int32().optional(),
	className: z.string().optional(),
	nativeMethod: z.boolean().optional(),
});

export const throwableSchema = z.object({
	get cause(): z.ZodOptional<typeof throwableSchema> {
		return throwableSchema.optional();
	},
	stackTrace: z.array(stackTraceElementSchema).optional(),
	message: z.string().optional(),
	get suppressed(): z.ZodOptional<z.ZodArray<typeof throwableSchema>> {
		return z.array(throwableSchema).optional();
	},
	localizedMessage: z.string().optional(),
});

export const statusSchema = z.object({
	code: z.int32().optional(),
	description: z.string().optional(),
	reasonPhrase: z.string().optional(),
	get throwable(): z.ZodOptional<typeof throwableSchema> {
		return throwableSchema.optional();
	},
	uri: z.string().optional(),
	error: z.boolean().optional(),
	success: z.boolean().optional(),
	serverError: z.boolean().optional(),
	connectorError: z.boolean().optional(),
	clientError: z.boolean().optional(),
	globalError: z.boolean().optional(),
	informational: z.boolean().optional(),
	redirection: z.boolean().optional(),
	recoverableError: z.boolean().optional(),
});

export const warningSchema = z.object({
	agent: z.string().optional(),
	date: z.iso.datetime({ offset: true }).optional(),
	status: statusSchema.optional(),
	text: z.string().optional(),
});

export const requestSchema = z.object({
	attributes: z.record(z.string(), z.object({})).optional(),
	cacheDirectives: z.array(cacheDirectiveSchema).optional(),
	date: z.iso.datetime({ offset: true }).optional(),
	entity: representationSchema.optional(),
	onError: uniformSchema.optional(),
	onSent: uniformSchema.optional(),
	recipientsInfo: z.array(recipientInfoSchema).optional(),
	warnings: z.array(warningSchema).optional(),
	accessControlRequestHeaders: z
		.array(z.string())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	accessControlRequestMethod: methodSchema.optional(),
	challengeResponse: challengeResponseSchema.optional(),
	clientInfo: clientInfoSchema.optional(),
	conditions: conditionsSchema.optional(),
	cookies: z.array(cookieSchema).optional(),
	get hostRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	loggable: z.boolean().optional(),
	maxForwards: z.int32().optional(),
	method: methodSchema.optional(),
	onResponse: uniformSchema.optional(),
	get originalRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	protocol: protocolSchema.optional(),
	proxyChallengeResponse: challengeResponseSchema.optional(),
	ranges: z.array(rangeSchema).optional(),
	get referrerRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	get resourceRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	get rootRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	confidential: z.boolean().optional(),
	asynchronous: z.boolean().optional(),
	entityAvailable: z.boolean().optional(),
	expectingResponse: z.boolean().optional(),
	synchronous: z.boolean().optional(),
	entityAsText: z.string().optional(),
	headers: z.array(headerSchema).optional(),
});

export const reservationAccessTimesUpdateSchema = z.object({
	/**
	 * Custom check in time in minutes from midnight
	 */
	checkInTime: z.int32().optional(),
	/**
	 * Custom check out time in minutes from midnight
	 */
	checkOutTime: z.int32().optional(),
});

export const serverInfoSchema = z.object({
	acceptingRanges: z.boolean().optional(),
	address: z.string().optional(),
	agent: z.string().optional(),
	port: z.int32().optional(),
});

export const responseSchema = z.object({
	attributes: z.record(z.string(), z.object({})).optional(),
	cacheDirectives: z.array(cacheDirectiveSchema).optional(),
	date: z.iso.datetime({ offset: true }).optional(),
	entity: representationSchema.optional(),
	onError: uniformSchema.optional(),
	onSent: uniformSchema.optional(),
	recipientsInfo: z.array(recipientInfoSchema).optional(),
	warnings: z.array(warningSchema).optional(),
	accessControlAllowCredentials: z.boolean().optional(),
	accessControlAllowHeaders: z
		.array(z.string())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	accessControlAllowMethods: z
		.array(methodSchema)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	accessControlAllowOrigin: z.string().optional(),
	accessControlExposeHeaders: z
		.array(z.string())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	accessControlMaxAge: z.int32().optional(),
	age: z.int32().optional(),
	allowedMethods: z
		.array(methodSchema)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	authenticationInfo: authenticationInfoSchema.optional(),
	autoCommitting: z.boolean().optional(),
	challengeRequests: z.array(challengeRequestSchema).optional(),
	committed: z.boolean().optional(),
	cookieSettings: z.array(cookieSettingSchema).optional(),
	dimensions: z
		.array(
			z.enum([
				"AUTHORIZATION",
				"CHARACTER_SET",
				"CLIENT_ADDRESS",
				"CLIENT_AGENT",
				"UNSPECIFIED",
				"ENCODING",
				"LANGUAGE",
				"MEDIA_TYPE",
				"TIME",
				"ORIGIN",
			]),
		)
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	get locationRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	proxyChallengeRequests: z.array(challengeRequestSchema).optional(),
	request: requestSchema.optional(),
	retryAfter: z.iso.datetime({ offset: true }).optional(),
	serverInfo: serverInfoSchema.optional(),
	status: statusSchema.optional(),
	final: z.boolean().optional(),
	confidential: z.boolean().optional(),
	provisional: z.boolean().optional(),
	entityAvailable: z.boolean().optional(),
	entityAsText: z.string().optional(),
	headers: z.array(headerSchema).optional(),
});

export const shsSubscriptionSchema = z.object({
	type: z.enum(["B2C", "B2B"]).optional(),
	state: z
		.enum(["ACTIVE", "INACTIVE", "CANCELLED", "EXPIRED", "ON_HOLD", "PENDING", "PENDING_CANCEL"])
		.optional(),
	shsSubscriptionType: z.enum(["BUSINESS", "STANDARD", "BUSINESS_PLUS", "API_ONLY"]).optional(),
	updateDate: z.iso.datetime({ offset: true }).optional(),
	creationDate: z.iso.datetime({ offset: true }).optional(),
	expirationDate: z.iso.datetime({ offset: true }).optional(),
	isInGracePeriod: z.boolean().optional(),
	isGracePeriodWarningDismissed: z.boolean().optional(),
	gracePeriodWarningEmailSent: z.boolean().optional(),
	contractId: z.uuid().optional(),
});

export const smartlockConfigSchema = z.object({
	/**
	 * The name of the smartlock for new users
	 */
	name: z.string(),
	/**
	 * The latitude of the smartlock position
	 */
	latitude: z.number(),
	/**
	 * The longitude of the smartlock position
	 */
	longitude: z.number(),
	/**
	 * The capabilities indicate whether door opening via app is possible, RTO is possible or both: 0 .. only door opening possible, 1 .. both possible, 2 .. only RTO possible (only for type=2)
	 */
	capabilities: z.int32().min(0).max(2).optional(),
	/**
	 * True if the door should be unlatched on unlocking (knob) (only for type=1 and type=3)
	 */
	autoUnlatch: z.boolean().optional(),
	/**
	 * True if the door has a lift up handle, which is required to be lifted up to lock the door
	 */
	liftUpHandle: z.boolean().optional(),
	/**
	 * True if the pairing is allowed via the smartlock button
	 */
	pairingEnabled: z.boolean().optional(),
	/**
	 * True if the button on the smartlock is enabled
	 */
	buttonEnabled: z.boolean().optional(),
	/**
	 * True if the LED on the smartlock is enabled
	 */
	ledEnabled: z.boolean().optional(),
	/**
	 * The brightness of the LED: 0 .. off, 5 .. max (only for type=1 and type=3)
	 */
	ledBrightness: z.int32().optional(),
	/**
	 * [deprecated] The timezone offset (in minutes)
	 */
	timezoneOffset: z.int32(),
	/**
	 * [deprecated] The daylight saving mode: 0 .. off, 1 .. european
	 */
	daylightSavingMode: z.int32().optional(),
	/**
	 * True if a fob is paired with the smartlock
	 */
	fobPaired: z.boolean().optional(),
	/**
	 * The fob action if button is pressed once: type=0/3/4: 0 .. none, 1 .. unlock, 2 .. lock, 3 .. lock 'n' go, 4 .. intelligent (lock/unlocked based on the current state); type=2: 0 .. none, 1 .. toggle ring to open, 2 .. activate ring to open, 3 .. deactivate ring to open, 7 .. open (electric strike actuation), 8 .. ring
	 */
	fobAction1: z.int32().min(0).max(8).optional(),
	/**
	 * The fob action if button is pressed twice: type=0/3/4: 0 .. none, 1 .. unlock, 2 .. lock, 3 .. lock 'n' go, 4 .. intelligent (lock/unlocked based on the current state); type=2: 0 .. none, 1 .. toggle ring to open, 2 .. activate ring to open, 3 .. deactivate ring to open, 7 .. open (electric strike actuation), 8 .. ring
	 */
	fobAction2: z.int32().min(0).max(8).optional(),
	/**
	 * The fob action if button is pressed 3 times: type=0/3/4: 0 .. none, 1 .. unlock, 2 .. lock, 3 .. lock 'n' go, 4 .. intelligent (lock/unlocked based on the current state); type=2: 0 .. none, 1 .. toggle ring to open, 2 .. activate ring to open, 3 .. deactivate ring to open, 7 .. open (electric strike actuation), 8 .. ring
	 */
	fobAction3: z.int32().min(0).max(8).optional(),
	/**
	 * True if the smartlock should only lock once (instead of twice) (only for type=1)
	 */
	singleLock: z.boolean(),
	/**
	 * The operating mode of the opener (only for type=2): 0x00 .. generic door opener, 0x01 .. analogue intercom, 0x02 .. digital intercom, 0x03 .. digital intercom Siedle, 0x04 .. digital intercom TCS, 0x05 .. digital intercom Bticino, 0x06 .. analog intercom Siedle HTS, 0x07 .. digital intercom STR, 0x08 .. digital intercom Ritto, 0x09 .. digital intercom Fermax, 0x0A .. digital intercom Comelit, 0x0B .. digital intercom Urmet BiBus, 0x0C .. digital intercom Urmet 2Voice, 0x0D .. digital intercom Golmar, 0x0E .. digital intercom SKS, 0x0F .. digital intercom Spare
	 */
	operatingMode: z.int32().optional(),
	/**
	 * The advertising mode (battery saving): 0 .. automatic, 1 .. normal, 2 .. slow, 3 .. slowest
	 */
	advertisingMode: z.int32().min(0).max(3),
	/**
	 * True if a keypad is paired with the smartlock
	 */
	keypadPaired: z.boolean().optional(),
	/**
	 * True if a keypad 2 is paired with the smartlock
	 */
	keypad2Paired: z.boolean().optional(),
	/**
	 * The homekit state: 0 .. unavailable, 1 .. disabled, 2 .. enabled, 3 .. enabled & paired
	 */
	homekitState: z.int32().min(0).max(3).optional(),
	/**
	 * The matter state: 0 .. not available, 1 .. disabled and no certificate available, 2 .. disabled, 3 .. enabled, 4 .. enabled & paired
	 */
	matterState: z.int32().min(0).max(4).optional(),
	/**
	 * The timezone id (check https://developer.nuki.io for ids)
	 */
	timezoneId: z.int32().min(0).max(45),
	/**
	 * The device type of a Nuki device
	 */
	deviceType: z.int32().optional(),
	/**
	 * Flag that indicates if the devices internal WIFI module can be used
	 */
	wifiEnabled: z.boolean().optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
	/**
	 * The product variant for Smartlock 5: 1 .. Go, 2 .. Pro, 3 .. Ultra
	 */
	productVariant: z.int32().min(1).max(3).optional(),
});

export const smartlockAdvancedConfigSchema = z.object({
	/**
	 * Timeout in seconds for lock ‘n’ go
	 */
	lngTimeout: z
		.union([
			z.literal(5),
			z.literal(10),
			z.literal(15),
			z.literal(20),
			z.literal(30),
			z.literal(45),
			z.literal(60),
		])
		.optional(),
	/**
	 * The desired action, if the button is pressed once: 0 .. no action, 1 .. intelligent, 2 .. unlock, 3 .. lock, 4 .. unlatch, 5 .. lock 'n' go, 6 .. show status
	 */
	singleButtonPressAction: z.int32().optional(),
	/**
	 * The desired action, if the button is pressed twice: 0 .. no action, 1 .. intelligent, 2 .. unlock, 3 .. lock, 4 .. unlatch, 5 .. lock 'n' go, 6 .. show status
	 */
	doubleButtonPressAction: z.int32().optional(),
	/**
	 * Flag that indicates if the automatic detection of the battery type is enabled
	 */
	automaticBatteryTypeDetection: z.boolean().optional(),
	/**
	 * Duration in seconds for holding the latch in unlatched position
	 */
	unlatchDuration: z
		.union([
			z.literal(1),
			z.literal(3),
			z.literal(5),
			z.literal(7),
			z.literal(10),
			z.literal(15),
			z.literal(20),
			z.literal(30),
		])
		.optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
	/**
	 * The absolute total position in degrees that has been reached during calibration
	 */
	totalDegrees: z.int32(),
	/**
	 * Offset that alters the single locked position
	 */
	singleLockedPositionOffsetDegrees: z.int32(),
	/**
	 * Offset that alters the position where transition from unlocked to locked happens
	 */
	unlockedToLockedTransitionOffsetDegrees: z.int32().optional(),
	/**
	 * Offset that alters the unlocked position
	 */
	unlockedPositionOffsetDegrees: z.int32(),
	/**
	 * Offset that alters the locked position
	 */
	lockedPositionOffsetDegrees: z.int32(),
	/**
	 * Flag that indicates that the inner side of the used cylinder is detached from the outer side
	 */
	detachedCylinder: z.boolean().optional(),
	/**
	 * The type of the batteries present in the smart lock: 0 .. alkali, 1 .. accumulator, 2 .. lithium
	 */
	batteryType: z.int32(),
	/**
	 * New separate flag with FW >= 2.7.8/1.9.1: The Auto Lock feature automatically locks your door when it has been unlocked for a certain period of time
	 */
	autoLock: z.boolean().optional(),
	/**
	 * Seconds until the smart lock relocks itself after it has been unlocked. FW < 2.7.8/1.9.1: No auto relock if value is 0, FW >= 2.7.8/1.9.1: has to be >=2 (defaults to 2 for values <2 if autoLock is set to true)
	 */
	autoLockTimeout: z.int32().optional(),
	/**
	 * Flag that indicates if available firmware updates for the deviceshould be installed automatically
	 */
	autoUpdateEnabled: z.boolean().optional(),
	/**
	 * Field used for setting the motor speed. 0x00 ... standard, 0x01 ... fast, 0x02 ... slow
	 */
	motorSpeed: z.int32().optional(),
	/**
	 * Flag indicating if the slow speed shall be applied during NightMode
	 */
	enableSlowSpeedDuringNightmode: z.boolean().optional(),
});

export const smartlockOpenerAdvancedConfigSchema = z.object({
	/**
	 * The database ID of the connected intercom
	 */
	intercomId: z.int32(),
	/**
	 * Method to switch between data and analogue mode
	 */
	busModeSwitch: z.union([z.literal(0), z.literal(1)]),
	/**
	 * Duration of the short circuit for BUS mode switching in ms
	 */
	shortCircuitDuration: z.int32(),
	/**
	 * Delay of electric strike activation in ms after lock action 3 'electric strike actuation'
	 */
	electricStrikeDelay: z.int32(),
	/**
	 * Random electricStrikeDelay (range 3000 - 7000 ms) in order to simulate a person inside actuating the electric strike
	 */
	randomElectricStrikeDelay: z.boolean(),
	/**
	 * Duration in ms of electric strike actuation lock action 3 'electric strike actuation'
	 */
	electricStrikeDuration: z.int32(),
	/**
	 * Flag to disable RTO after ring
	 */
	disableRtoAfterRing: z.boolean(),
	/**
	 * After this period of time in minutes, RTO gets deactivated automatically
	 */
	rtoTimeout: z.int32(),
	/**
	 * The doorbell supression bitmask: first bit (least significant) .. whenever the doorbell rings and CM and RTO are inactive, second bit .. RTO is active, third bit .. CM is active
	 */
	doorbellSuppression: z.int32(),
	/**
	 * Duration in ms of doorbell suppression (only in Operating mode 2 'digital Intercom')
	 */
	doorbellSuppressionDuration: z.int32(),
	/**
	 * The sound for ring: 0 .. no sound, 1 .. Sound1, 2 .. Sound2, 3 .. Sound3
	 */
	soundRing: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
	/**
	 * The sound for open: 0 .. no sound, 1 .. Sound1, 2 .. Sound2, 3 .. Sound3
	 */
	soundOpen: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
	/**
	 * The sound for RTO: 0 .. no sound, 1 .. Sound1, 2 .. Sound2, 3 .. Sound3
	 */
	soundRto: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
	/**
	 * The sound for CM: 0 .. no sound, 1 .. Sound1, 2 .. Sound2, 3 .. Sound3
	 */
	soundCm: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
	/**
	 * The sound confirmation: 0 .. no sound, 1 .. sound
	 */
	soundConfirmation: z.union([z.literal(0), z.literal(1)]),
	/**
	 * The sound level
	 */
	soundLevel: z.int32(),
	/**
	 * The desired action, if the button is pressed once: 0 .. no action, 1 .. toggle RTO, 2 .. activate RTO, 3 .. deactivate RTO, 4 .. toggle CM, 5 .. activate CM, 6 .. deactivate CM, 7 .. open
	 */
	singleButtonPressAction: z.int32(),
	/**
	 * The desired action, if the button is pressed twice: 0 .. no action, 1 .. toggle RTO, 2 .. activate RTO, 3 .. deactivate RTO, 4 .. toggle CM, 5 .. activate CM, 6 .. deactivate CM, 7 .. open
	 */
	doubleButtonPressAction: z.int32(),
	/**
	 * The type of the batteries present in the smart lock: 0 .. alkali, 1 .. accumulator, 2 .. lithium, 3 .. fixed
	 */
	batteryType: z.int32(),
	/**
	 * Flag that indicates if the automatic detection of the battery type is enabled
	 */
	automaticBatteryTypeDetection: z.boolean().optional(),
	/**
	 * Flag that indicates if available firmware updates for the deviceshould be installed automatically
	 */
	autoUpdateEnabled: z.boolean().optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
});

export const smartlockSmartdoorAdvancedConfigSchema = z.object({
	/**
	 * Timeout in seconds for lock ‘n’ go
	 */
	lngTimeout: z
		.union([
			z.literal(5),
			z.literal(10),
			z.literal(15),
			z.literal(20),
			z.literal(30),
			z.literal(45),
			z.literal(60),
		])
		.optional(),
	/**
	 * The desired action, if the button is pressed once: 0 .. no action, 1 .. intelligent, 2 .. unlock, 3 .. lock, 4 .. unlatch, 5 .. lock 'n' go, 6 .. show status
	 */
	singleButtonPressAction: z.int32().optional(),
	/**
	 * The desired action, if the button is pressed twice: 0 .. no action, 1 .. intelligent, 2 .. unlock, 3 .. lock, 4 .. unlatch, 5 .. lock 'n' go, 6 .. show status
	 */
	doubleButtonPressAction: z.int32().optional(),
	/**
	 * Flag that indicates if the automatic detection of the battery type is enabled
	 */
	automaticBatteryTypeDetection: z.boolean().optional(),
	/**
	 * Duration in seconds for holding the latch in unlatched position
	 */
	unlatchDuration: z
		.union([
			z.literal(1),
			z.literal(3),
			z.literal(5),
			z.literal(7),
			z.literal(10),
			z.literal(15),
			z.literal(20),
			z.literal(30),
		])
		.optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
	/**
	 * The volume of the buzzer: 0 .. off, 1 .. low, 2 .. normal
	 */
	buzzerVolume: z.union([z.literal(0), z.literal(1), z.literal(2)]).optional(),
	/**
	 * Set of supported battery types: 0 .. alkali, 1 .. accumulator, 2 .. lithium, 3 .. fixed, 254 .. automatic, 255 .. unknown
	 */
	supportedBatteryTypes: z
		.array(z.int32())
		.refine((items) => new Set(items).size === items.length, {
			message: "Array entries must be unique",
		})
		.optional(),
	/**
	 * The type of the batteries present in the smart lock: 0 .. alkali, 1 .. accumulator, 2 .. lithium, 3 .. fixed, 255 .. unknown
	 */
	batteryType: z.int32(),
	/**
	 * Seconds until the smart lock relocks itself after it has been unlocked. No auto relock if value is 0
	 */
	autoLockTimeout: z.int32().optional(),
	/**
	 * The Auto Lock feature automatically locks your door when it has been unlocked for a certain period of time
	 */
	autoLock: z.boolean(),
});

export const smartlockStateSchema = z.object({
	/**
	 * The smartlock mode: 0 .. uninitialized, 1 .. pairing, 2 .. door (default), 3 .. continuous (type=2 only), 4 .. maintenance, 5 .. off-door charging
	 */
	mode: z.int32().min(0).max(4),
	/**
	 * The smartlock state: type=0/3/4: 0 .. uncalibrated, 1 .. locked, 2 .. unlocking, 3 .. unlocked, 4 .. locking, 5 .. unlatched, 6 .. unlocked (lock 'n' go), 7 .. unlatching, 224 .. Error wrong entry code, 225 .. Error wrong Fingerprint, 254 .. motor blocked, 255 .. undefined; type=2: 0 .. untrained, 1 .. online, 3 .. ring to open active, 5 .. open, 7 .. opening, 253 .. boot run, 255 .. undefined
	 */
	state: z.int32().min(0).max(255),
	/**
	 *  The state trigger: 0 .. system, 1 .. manual, 2 .. button, 3 .. automatic, 4 .. web (type=1 only), 5 .. app (type=1 only), 6 .. continuous mode (type=2 only), 7 .. accessory (type=3 only)
	 */
	trigger: z.int32().min(0).max(6),
	/**
	 * The action: type=0/3/4: 1 .. unlock, 2 .. lock, 3 .. unlatch, 4 .. lock 'n' go, 5 .. lock 'n' go with unlatch; type=1: 1 .. unlock; type=2: 1 .. activate ring to open, 2 .. deactivate ring to open, 3 .. open (electric strike actuation)
	 */
	lastAction: z.int32().min(0).max(5),
	/**
	 * True if the battery state of the device is critical
	 */
	batteryCritical: z.boolean(),
	/**
	 * True if a Nuki battery pack in a Smart Lock is currently charging
	 */
	batteryCharging: z.boolean().optional(),
	/**
	 * Remaining capacity of a Nuki battery pack in %
	 */
	batteryCharge: z.int32().min(0).max(100).optional(),
	/**
	 * True if the battery of a paired Keypad is critical (only available for supported devices)
	 */
	keypadBatteryCritical: z.boolean().optional(),
	/**
	 * True if the battery of a paired doorsensor is critical (only available for supported devices)
	 */
	doorsensorBatteryCritical: z.boolean().optional(),
	/**
	 * The door state: 0 .. unavailable/not paired, 1 .. deactivated, 2 .. door closed, 3 .. door opened, 4 .. door state unknown, 5 .. calibrating, 16 .. uncalibrated, 240 .. removed, 255 .. unknown
	 */
	doorState: z.int32().min(0).max(255),
	/**
	 * The keypad mounting state: 0 .. unknown/disabled/n.a., 1 .. mounted, 2 .. moved (dismounted), 4 .. theft detection disabled by user, 255 .. error (theft detection) (only available for supported devices)
	 */
	keypadMountingState: z.int32().min(0).max(255).optional(),
	/**
	 * [deprecated] Remaining ring to open time; 0 if ring to open is not active (type=2 only)
	 */
	ringToOpenTimer: z.int32().min(0).max(65535),
	/**
	 * End date of ring to open timeout; null if ring to open is not active (type=2 only)
	 */
	ringToOpenEnd: z.iso.datetime({ offset: true }).optional(),
	/**
	 * True if night mode currently active
	 */
	nightMode: z.boolean(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
});

export const smartlockSchema = z.object({
	/**
	 * The smartlock id
	 */
	smartlockId: z.int(),
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * The type: 0 .. Smartlock 1/2, 1 .. Box, 2 .. Opener, 3 .. Smartdoor, 4 .. Smartlock 3/4, 5 .. Smartlock 5
	 */
	type: z.int32(),
	/**
	 * The lock mechanism used in the smart door lock: 1 .. MyEVO, 2 .. KFV Genius (only for type = 3)
	 */
	lmType: z.int32().optional(),
	/**
	 * The authorization id
	 */
	authId: z.int32(),
	/**
	 * The name of the smartlock
	 */
	name: z.string(),
	/**
	 * The favorite flag
	 */
	favorite: z.boolean(),
	/**
	 * The config
	 */
	config: smartlockConfigSchema.optional(),
	/**
	 * The advanced config
	 */
	advancedConfig: smartlockAdvancedConfigSchema.optional(),
	/**
	 * The opener advanced config
	 */
	openerAdvancedConfig: smartlockOpenerAdvancedConfigSchema.optional(),
	/**
	 * The smartdoor advanced config
	 */
	smartdoorAdvancedConfig: smartlockSmartdoorAdvancedConfigSchema.optional(),
	/**
	 * The web config
	 */
	webConfig: smartlockWebConfigSchema.optional(),
	/**
	 * The state
	 */
	state: smartlockStateSchema.optional(),
	/**
	 * The firmware version
	 */
	firmwareVersion: z.int32().optional(),
	/**
	 * The hardware version
	 */
	hardwareVersion: z.int32().optional(),
	/**
	 * The operation id - if set it's locked for another operation
	 */
	operationId: z.string().optional(),
	/**
	 * The server state: 0 .. ok, 1 .. unregistered, 2 .. auth uuid invalid, 3 .. auth invalid, 4 .. offline
	 */
	serverState: z.int32().min(0).max(4),
	/**
	 * The admin pin state: 0 .. ok, 1 .. missing, 2 .. invalid
	 */
	adminPinState: z.int32().min(0).max(2),
	/**
	 * The flag indicating a virtual Smart Lock
	 */
	virtualDevice: z.boolean().optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * In case of any error, it contains the error message
	 */
	error: z.string().optional(),
	/**
	 * Previous Subscriptions
	 */
	previousSubscriptions: z.array(shsSubscriptionSchema).optional(),
	/**
	 * Current Subscription
	 */
	currentSubscription: shsSubscriptionSchema.optional(),
	/**
	 * The region
	 */
	region: z.int32().optional(),
	/**
	 * The mounting variant
	 */
	mountingVariant: z.int32().optional(),
	opener: z.boolean().optional(),
	box: z.boolean().optional(),
	smartDoor: z.boolean().optional(),
	keyturner: z.boolean().optional(),
});

export const smartlockActionSchema = z.object({
	/**
	 * The action: type=0/3/4: 1 .. unlock, 2 .. lock, 3 .. unlatch, 4 .. lock 'n' go, 5 .. lock 'n' go with unlatch; type=1: 1 .. unlock; type=2: 1 activate ring to open, 2 .. deactivate ring to open, 3 .. open (electric strike actuation), 6 ... activate continuous mode, 7 ... deactivate continuous mode
	 */
	action: z.int32().min(0).max(7),
	/**
	 * The option mask: 0 .. none, 2 .. force, 4 .. full lock
	 */
	option: z.int32().min(0).max(7).optional(),
});

export const smartlockAdminPinUpdateSchema = z.object({
	/**
	 * The admin pin
	 */
	adminPin: z.int32().min(0).max(9999),
});

export const smartlockAuthSchema = z.object({
	/**
	 * The unique id for the smartlock authorization
	 */
	id: z.string(),
	/**
	 * The smartlock id
	 */
	smartlockId: z.int(),
	/**
	 * The id of the linked account user
	 */
	accountUserId: z.int32().optional(),
	/**
	 * The smartlock authorization id
	 */
	authId: z.int32().optional(),
	/**
	 * The keypad code (only for type keypad)
	 */
	code: z.int32().optional(),
	fingerprints: z.record(z.string(), z.string()).optional(),
	/**
	 * The type of the authorization: 0 .. app, 1 .. bridge, 2 .. fob, 3 .. keypad, 13 .. keypad code, 14 .. z-key, 15 .. virtual
	 */
	type: z.int32().min(0).max(2),
	/**
	 * The name of the authorization (max 32 chars)
	 */
	name: z.string(),
	/**
	 * True if the auth is enabled
	 */
	enabled: z.boolean(),
	/**
	 * True if the auth has remote access
	 */
	remoteAllowed: z.boolean(),
	/**
	 * The lock count
	 */
	lockCount: z.int32(),
	/**
	 * The allowed from date
	 */
	allowedFromDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed until date
	 */
	allowedUntilDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed weekdays bitmask: 64 .. monday, 32 .. tuesday, 16 .. wednesday, 8 .. thursday, 4 .. friday, 2 .. saturday, 1 .. sunday
	 */
	allowedWeekDays: z.int32().min(0).max(127).optional(),
	/**
	 * The allowed from time (in minutes from midnight)
	 */
	allowedFromTime: z.int32().optional(),
	/**
	 * The allowed until time (in minutes from midnight)
	 */
	allowedUntilTime: z.int32().optional(),
	/**
	 * The last active date
	 */
	lastActiveDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The creation date
	 */
	creationDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The update date
	 */
	updateDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The operation id - if set the auth is locked for another operations.
	 */
	operationId: objectIdSchema.optional(),
	/**
	 * In case of any error, it contains the error message
	 */
	error: z.string().optional(),
	/**
	 * The ID of the Nuki App
	 */
	appId: z.int32().optional(),
	authTypeAsString: z.string().optional(),
});

export const smartlockAuthCreateSchema = z.object({
	/**
	 * The name of the authorization (max 32 chars)
	 */
	name: z.string(),
	/**
	 * The allowed from date
	 */
	allowedFromDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed until date
	 */
	allowedUntilDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed weekdays bitmask: 64 .. monday, 32 .. tuesday, 16 .. wednesday, 8 .. thursday, 4 .. friday, 2 .. saturday, 1 .. sunday
	 */
	allowedWeekDays: z.int32().min(0).max(127).optional(),
	/**
	 * The allowed from time (in minutes from midnight)
	 */
	allowedFromTime: z.int32().optional(),
	/**
	 * The allowed until time (in minutes from midnight)
	 */
	allowedUntilTime: z.int32().optional(),
	/**
	 * The id of the linked account user (required if type is NOT 13 .. keypad)
	 */
	accountUserId: z.int32().optional(),
	/**
	 * True if the auth has remote access
	 */
	remoteAllowed: z.boolean(),
	/**
	 * The smart actions enabled flag
	 */
	smartActionsEnabled: z.boolean().optional(),
	/**
	 * The optional type of the auth 0 .. app (default), 2 .. fob, 13 .. keypad
	 */
	type: z.int32().optional(),
	/**
	 * The code of the keypad authorization (only for keypad)
	 */
	code: z.int32().optional(),
});

export const smartlockAuthMultiUpdateSchema = z.object({
	/**
	 * The name of the authorization (max 32 chars)
	 */
	name: z.string(),
	/**
	 * The allowed from date
	 */
	allowedFromDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed until date
	 */
	allowedUntilDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed weekdays bitmask: 64 .. monday, 32 .. tuesday, 16 .. wednesday, 8 .. thursday, 4 .. friday, 2 .. saturday, 1 .. sunday
	 */
	allowedWeekDays: z.int32().min(0).max(127).optional(),
	/**
	 * The allowed from time (in minutes from midnight)
	 */
	allowedFromTime: z.int32().optional(),
	/**
	 * The allowed until time (in minutes from midnight)
	 */
	allowedUntilTime: z.int32().optional(),
	/**
	 * The id of the linked account user
	 */
	accountUserId: z.int32().optional(),
	/**
	 * True if the auth is enabled
	 */
	enabled: z.boolean().optional(),
	/**
	 * True if the auth has remote access
	 */
	remoteAllowed: z.boolean().optional(),
	/**
	 * The code of the keypad authorization (only for keypad)
	 */
	code: z.int32().optional(),
	/**
	 * The unique id for the smartlock authorization
	 */
	id: z.string(),
});

export const smartlockAuthUpdateSchema = z.object({
	/**
	 * The name of the authorization (max 32 chars)
	 */
	name: z.string(),
	/**
	 * The allowed from date
	 */
	allowedFromDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed until date
	 */
	allowedUntilDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed weekdays bitmask: 64 .. monday, 32 .. tuesday, 16 .. wednesday, 8 .. thursday, 4 .. friday, 2 .. saturday, 1 .. sunday
	 */
	allowedWeekDays: z.int32().min(0).max(127).optional(),
	/**
	 * The allowed from time (in minutes from midnight)
	 */
	allowedFromTime: z.int32().optional(),
	/**
	 * The allowed until time (in minutes from midnight)
	 */
	allowedUntilTime: z.int32().optional(),
	/**
	 * The id of the linked account user
	 */
	accountUserId: z.int32().optional(),
	/**
	 * True if the auth is enabled
	 */
	enabled: z.boolean().optional(),
	/**
	 * True if the auth has remote access
	 */
	remoteAllowed: z.boolean().optional(),
	/**
	 * The code of the keypad authorization (only for keypad)
	 */
	code: z.int32().optional(),
});

export const smartlockAuthWithSharedKeyCreateSchema = z.object({
	/**
	 * The name of the authorization (max 32 chars)
	 */
	name: z.string(),
	/**
	 * The allowed from date
	 */
	allowedFromDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed until date
	 */
	allowedUntilDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed weekdays bitmask: 64 .. monday, 32 .. tuesday, 16 .. wednesday, 8 .. thursday, 4 .. friday, 2 .. saturday, 1 .. sunday
	 */
	allowedWeekDays: z.int32().min(0).max(127).optional(),
	/**
	 * The allowed from time (in minutes from midnight)
	 */
	allowedFromTime: z.int32().optional(),
	/**
	 * The allowed until time (in minutes from midnight)
	 */
	allowedUntilTime: z.int32().optional(),
	/**
	 * The id of the linked account user
	 */
	accountUserId: z.int32().optional(),
});

export const smartlockLogOpenerLogSchema = z.object({
	/**
	 * Flag indicating if continuous mode was active
	 */
	activeCm: z.boolean(),
	/**
	 * Flag indicating if ring to open was active
	 */
	activeRto: z.boolean(),
	/**
	 * The cause of the activation of ring to open or continuous mode: 0 .. doorbell, 1 .. timecontrol, 2 .. app, 3 .. button, 4 .. fob, 5 .. bridge, 6 .. keypad
	 */
	source: z.int32().min(0).max(6),
	/**
	 * Flag indicating a geo fence induced action
	 */
	flagGeoFence: z.boolean(),
	/**
	 * Flag indicating a force induced action
	 */
	flagForce: z.boolean(),
	/**
	 * Flag indicating if doorbell suppression was active
	 */
	flagDoorbellSuppression: z.boolean(),
});

export const smartlockLogSchema = z.object({
	/**
	 * The unique id for the smartlock log
	 */
	id: z.string(),
	/**
	 * The smartlock id
	 */
	smartlockId: z.int(),
	/**
	 * The device type: 0 .. Smartlock 1/2 + Box, 2 .. Opener, 3 .. Smartdoor, 4 .. Smartlock 3/4, 5 .. Smartlock 5
	 */
	deviceType: z.union([z.literal(0), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
	/**
	 * The id of the linked account user
	 */
	accountUserId: z.int32().optional(),
	/**
	 * The id of the linked smartlock auth
	 */
	authId: z.string().optional(),
	/**
	 * The name
	 */
	name: z.string(),
	/**
	 * The action: 1 .. unlock, 2 .. lock, 3 .. unlatch, 4 .. lock'n'go, 5 .. lock'n'go with unlatch, 11 .. Restore reset to default setting, 208 .. door warning ajar, 209 door warning status mismatch, 224 .. doorbell recognition (only Opener), 240 .. door opened, 241 .. door closed, 242 .. door sensor jammed, 243 .. firmware update, 250 .. door log enabled, 251 .. door log disabled, 252 .. initialization, 253 .. calibration, 254 .. log enabled, 255 .. log disabled
	 */
	action: z.int32().min(1).max(255),
	/**
	 * The trigger: 0 .. system, 1 .. manual, 2 .. button, 3 .. automatic, 4 .. web, 5 .. app, 6 .. auto lock, 7 .. accessory, 253 .. keypad error, 254 .. nuki mode, 255 .. keypad
	 */
	trigger: z.int32().min(0).max(255),
	/**
	 * The completion state: 0 .. Success, 1 .. Motor blocked, 2 .. Canceled, 3 .. Too recent, 4 .. Busy, 5 .. Low motor voltage, 6 .. Clutch failure, 7 .. Motor power failure, 8 .. Incomplete, 9 .. Rejected, 10 .. Rejected night mode, 224 .. Invalid Code, 225 .. Invalid Fingerprint, 226 .. Invalid NFC Tag, 254 .. Other error, 255 .. Unknown error
	 * For source=3 and trigger=253 the following states are used: 0 .. Access document revoked, 1 .. Send NFC failed, 2 .. Control flow, 3 .. Command time expired, 7 .. Invalid data content, 37 .. Invalid access rights, 255 .. Unknown
	 */
	state: z.int32().min(1).max(255),
	/**
	 * True if it was an auto unlock
	 */
	autoUnlock: z.boolean(),
	/**
	 * The log date
	 */
	date: z.iso.datetime({ offset: true }),
	/**
	 * The opener specific log
	 */
	openerLog: smartlockLogOpenerLogSchema.optional(),
	/**
	 * The door sensor warning ajar timeout (in minutes, only for action = 208)
	 */
	ajarTimeout: z.int32().optional(),
	/**
	 * The source of action: 1 .. Keypad code, 2 .. Fingerprint, 3 .. Tap to Unlock, 0 .. Default
	 */
	source: z.int32().optional(),
	/**
	 * In case of any error, it contains the error message
	 */
	error: z.string().optional(),
	/**
	 * The index of the entry in the activity log of the device. Null for entries stored before the index was recorded
	 */
	logIndex: z.int32().optional(),
});

export const smartlockUpdateSchema = z.object({
	/**
	 * The new name of the smartlock
	 */
	name: z.string().optional(),
	/**
	 * True if the smartlock is favorite
	 */
	favorite: z.boolean().optional(),
});

export const smartlocksAuthAdvancedCreateSchema = z.object({
	/**
	 * The name of the authorization (max 32 chars)
	 */
	name: z.string(),
	/**
	 * The allowed from date
	 */
	allowedFromDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed until date
	 */
	allowedUntilDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed weekdays bitmask: 64 .. monday, 32 .. tuesday, 16 .. wednesday, 8 .. thursday, 4 .. friday, 2 .. saturday, 1 .. sunday
	 */
	allowedWeekDays: z.int32().min(0).max(127).optional(),
	/**
	 * The allowed from time (in minutes from midnight)
	 */
	allowedFromTime: z.int32().optional(),
	/**
	 * The allowed until time (in minutes from midnight)
	 */
	allowedUntilTime: z.int32().optional(),
	/**
	 * The id of the linked account user
	 */
	accountUserId: z.int32(),
	/**
	 * The list of smartlock ids
	 */
	smartlockIds: z.array(z.int()),
	/**
	 * True if the auth has remote access
	 */
	remoteAllowed: z.boolean(),
	/**
	 * The smart actions enabled flag
	 */
	smartActionsEnabled: z.boolean().optional(),
});

export const smartlocksAuthCreateSchema = z.object({
	/**
	 * The name of the authorization (max 32 chars)
	 */
	name: z.string(),
	/**
	 * The allowed from date
	 */
	allowedFromDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed until date
	 */
	allowedUntilDate: z.iso.datetime({ offset: true }).optional(),
	/**
	 * The allowed weekdays bitmask: 64 .. monday, 32 .. tuesday, 16 .. wednesday, 8 .. thursday, 4 .. friday, 2 .. saturday, 1 .. sunday
	 */
	allowedWeekDays: z.int32().min(0).max(127).optional(),
	/**
	 * The allowed from time (in minutes from midnight)
	 */
	allowedFromTime: z.int32().optional(),
	/**
	 * The allowed until time (in minutes from midnight)
	 */
	allowedUntilTime: z.int32().optional(),
	/**
	 * The id of the linked account user (required if type is NOT 13 .. keypad)
	 */
	accountUserId: z.int32().optional(),
	/**
	 * The list of smartlock ids
	 */
	smartlockIds: z.array(z.int()).optional(),
	/**
	 * True if the auth has remote access
	 */
	remoteAllowed: z.boolean(),
	/**
	 * The smart actions enabled flag
	 */
	smartActionsEnabled: z.boolean().optional(),
	/**
	 * The optional type of the auth 0 .. app (default), 2 .. fob, 13 .. keypad
	 */
	type: z.int32().optional(),
	/**
	 * The code of the keypad authorization (only for keypad)
	 */
	code: z.int32().optional(),
});

export const variantSchema = z.object({
	characterSet: characterSetSchema.optional(),
	encodings: z.array(encodingSchema).optional(),
	get locationRef(): z.ZodOptional<typeof referenceSchema> {
		return referenceSchema.optional();
	},
	get languages(): z.ZodOptional<z.ZodArray<typeof languageSchema>> {
		return z.array(languageSchema).optional();
	},
	get mediaType(): z.ZodOptional<typeof mediaTypeSchema> {
		return mediaTypeSchema.optional();
	},
});

export const webhookMessageSchema = z.object({
	/**
	 * Http Headers as key value pairs
	 */
	headers: z.record(z.string(), z.string()),
	/**
	 * Http Body as Json
	 */
	body: z.record(z.string(), z.object({})).optional(),
	/**
	 * The timestamp when the message was created
	 */
	timestamp: z.iso.datetime({ offset: true }).optional(),
	/**
	 * Path of the message
	 */
	path: z.string(),
});

export const webhookLogSchema = z.object({
	/**
	 * The WebhookLog id
	 */
	id: z.string(),
	/**
	 * Request id, set when api-triggered request otherwise empty
	 */
	requestId: z.string().optional(),
	/**
	 * If the webhooks sends the data successfully
	 */
	succeeded: z.boolean().optional(),
	/**
	 * Http Status code of the webhook response
	 */
	responseStatus: z.int32().optional(),
	/**
	 * The duration of the webhook in milli seconds
	 */
	duration: z.int().optional(),
	/**
	 * The account id
	 */
	accountId: z.int32(),
	/**
	 * Only set if webhook triggered by user
	 */
	request: webhookMessageSchema.optional(),
	/**
	 * Set if webhook sent
	 */
	response: webhookMessageSchema.optional(),
	/**
	 * Used Api Key for the webhook
	 */
	apiKeyId: z.int32(),
	/**
	 * last updated time
	 */
	updated: z.iso.datetime({ offset: true }),
	/**
	 * Creation Date
	 */
	created: z.iso.datetime({ offset: true }),
});

export const getAccountsResourceStatus200Schema = myAccountSchema;

export const getAccountsResourceStatus401Schema = z.unknown();

export const getAccountsResourceResponseSchema = getAccountsResourceStatus200Schema;

export const getAccountsResourceErrorSchema = getAccountsResourceStatus401Schema;

/**
 * If false existing API tokens are not deleted if the password is changed
 */
export const postAccountsResourceQueryDeleteApiTokensSchema = z.boolean().optional().default(true);

export const postAccountsResourceStatus204Schema = z.void();

export const postAccountsResourceStatus400Schema = z.unknown();

export const postAccountsResourceStatus401Schema = z.unknown();

export const postAccountsResourceResponseSchema = postAccountsResourceStatus204Schema;

export const postAccountsResourceErrorSchema = z.union([
	postAccountsResourceStatus400Schema,
	postAccountsResourceStatus401Schema,
]);

/**
 * Account update representation
 */
export const postAccountsResourceBodySchema = accountUpdateSchema;

export const postAccountsResourceQuerySchema = z.object({
	deleteApiTokens: postAccountsResourceQueryDeleteApiTokensSchema,
});

export const deleteAccountsResourceStatus204Schema = z.void();

export const deleteAccountsResourceStatus401Schema = z.unknown();

export const deleteAccountsResourceResponseSchema = deleteAccountsResourceStatus204Schema;

export const deleteAccountsResourceErrorSchema = deleteAccountsResourceStatus401Schema;

export const postAccountEmailChangeResourceStatus204Schema = z.void();

export const postAccountEmailChangeResourceStatus400Schema = z.unknown();

export const postAccountEmailChangeResourceStatus401Schema = z.unknown();

export const postAccountEmailChangeResourceStatus409Schema = z.unknown();

export const postAccountEmailChangeResourceResponseSchema =
	postAccountEmailChangeResourceStatus204Schema;

export const postAccountEmailChangeResourceErrorSchema = z.union([
	postAccountEmailChangeResourceStatus400Schema,
	postAccountEmailChangeResourceStatus401Schema,
	postAccountEmailChangeResourceStatus409Schema,
]);

/**
 * Account email change representation
 */
export const postAccountEmailChangeResourceBodySchema = accountEmailChangeSchema;

export const postAccountEmailVerifyResourceStatus204Schema = z.void();

export const postAccountEmailVerifyResourceStatus400Schema = z.unknown();

export const postAccountEmailVerifyResourceStatus401Schema = z.unknown();

export const postAccountEmailVerifyResourceStatus409Schema = z.unknown();

export const postAccountEmailVerifyResourceResponseSchema =
	postAccountEmailVerifyResourceStatus204Schema;

export const postAccountEmailVerifyResourceErrorSchema = z.union([
	postAccountEmailVerifyResourceStatus400Schema,
	postAccountEmailVerifyResourceStatus401Schema,
	postAccountEmailVerifyResourceStatus409Schema,
]);

export const getAccountIntegrationsResourceStatus200Schema = z.array(accountIntegrationSchema);

export const getAccountIntegrationsResourceStatus401Schema = z.unknown();

export const getAccountIntegrationsResourceResponseSchema =
	getAccountIntegrationsResourceStatus200Schema;

export const getAccountIntegrationsResourceErrorSchema =
	getAccountIntegrationsResourceStatus401Schema;

/**
 * The api key id to delete (this also removes all tokens if no specific tokenId is given)
 */
export const deleteAccountIntegrationsResourceQueryApiKeyIdSchema = z.int().optional();

/**
 * The token id if a specific token has to be deleted but not the full api key
 */
export const deleteAccountIntegrationsResourceQueryTokenIdSchema = z.int().optional();

export const deleteAccountIntegrationsResourceStatus204Schema = z.void();

export const deleteAccountIntegrationsResourceStatus401Schema = z.unknown();

export const deleteAccountIntegrationsResourceResponseSchema =
	deleteAccountIntegrationsResourceStatus204Schema;

export const deleteAccountIntegrationsResourceErrorSchema =
	deleteAccountIntegrationsResourceStatus401Schema;

export const deleteAccountIntegrationsResourceQuerySchema = z.object({
	apiKeyId: deleteAccountIntegrationsResourceQueryApiKeyIdSchema,
	tokenId: deleteAccountIntegrationsResourceQueryTokenIdSchema,
});

export const postAccountOtpResourceStatus204Schema = z.void();

export const postAccountOtpResourceStatus400Schema = z.unknown();

export const postAccountOtpResourceStatus401Schema = z.unknown();

export const postAccountOtpResourceStatus429Schema = z.unknown();

export const postAccountOtpResourceResponseSchema = postAccountOtpResourceStatus204Schema;

export const postAccountOtpResourceErrorSchema = z.union([
	postAccountOtpResourceStatus400Schema,
	postAccountOtpResourceStatus401Schema,
	postAccountOtpResourceStatus429Schema,
]);

/**
 * Account one time password enable representation
 */
export const postAccountOtpResourceBodySchema = accountOtpEnableSchema;

export const putAccountOtpResourceStatus200Schema = z.string();

export const putAccountOtpResourceStatus405Schema = z.unknown();

export const putAccountOtpResourceResponseSchema = putAccountOtpResourceStatus200Schema;

export const putAccountOtpResourceErrorSchema = putAccountOtpResourceStatus405Schema;

export const deleteAccountOtpResourceStatus204Schema = z.void();

export const deleteAccountOtpResourceStatus401Schema = z.unknown();

export const deleteAccountOtpResourceResponseSchema = deleteAccountOtpResourceStatus204Schema;

export const deleteAccountOtpResourceErrorSchema = deleteAccountOtpResourceStatus401Schema;

export const postAccountPasswordResetResourceStatus204Schema = z.void();

export const postAccountPasswordResetResourceStatus401Schema = z.unknown();

export const postAccountPasswordResetResourceResponseSchema =
	postAccountPasswordResetResourceStatus204Schema;

export const postAccountPasswordResetResourceErrorSchema =
	postAccountPasswordResetResourceStatus401Schema;

/**
 * Account password reset representation
 */
export const postAccountPasswordResetResourceBodySchema = accountPasswordResetSchema;

export const getAccountSettingResourceStatus200Schema = accountSettingSchema;

export const getAccountSettingResourceStatus401Schema = z.unknown();

export const getAccountSettingResourceStatus403Schema = z.unknown();

export const getAccountSettingResourceStatus404Schema = z.unknown();

export const getAccountSettingResourceResponseSchema = getAccountSettingResourceStatus200Schema;

export const getAccountSettingResourceErrorSchema = z.union([
	getAccountSettingResourceStatus401Schema,
	getAccountSettingResourceStatus403Schema,
	getAccountSettingResourceStatus404Schema,
]);

export const putAccountSettingResourceStatus200Schema = accountSettingSchema;

export const putAccountSettingResourceStatus400Schema = z.unknown();

export const putAccountSettingResourceStatus401Schema = z.unknown();

export const putAccountSettingResourceResponseSchema = putAccountSettingResourceStatus200Schema;

export const putAccountSettingResourceErrorSchema = z.union([
	putAccountSettingResourceStatus400Schema,
	putAccountSettingResourceStatus401Schema,
]);

/**
 * Account setting representation
 */
export const putAccountSettingResourceBodySchema = accountSettingSchema;

export const deleteAccountSettingResourceStatus204Schema = z.void();

export const deleteAccountSettingResourceStatus401Schema = z.unknown();

export const deleteAccountSettingResourceStatus403Schema = z.unknown();

export const deleteAccountSettingResourceResponseSchema =
	deleteAccountSettingResourceStatus204Schema;

export const deleteAccountSettingResourceErrorSchema = z.union([
	deleteAccountSettingResourceStatus401Schema,
	deleteAccountSettingResourceStatus403Schema,
]);

/**
 * The optional email (regex)
 */
export const getAccountSubsResourceQueryEmailSchema = z.string().optional();

export const getAccountSubsResourceStatus200Schema = accountSchema;

export const getAccountSubsResourceStatus401Schema = z.unknown();

export const getAccountSubsResourceResponseSchema = getAccountSubsResourceStatus200Schema;

export const getAccountSubsResourceErrorSchema = getAccountSubsResourceStatus401Schema;

export const getAccountSubsResourceQuerySchema = z.object({
	email: getAccountSubsResourceQueryEmailSchema,
});

export const putAccountSubsResourceStatus200Schema = myAccountSchema;

export const putAccountSubsResourceStatus400Schema = z.unknown();

export const putAccountSubsResourceResponseSchema = putAccountSubsResourceStatus200Schema;

export const putAccountSubsResourceErrorSchema = putAccountSubsResourceStatus400Schema;

/**
 * Account sub create representation
 */
export const putAccountSubsResourceBodySchema = accountSubCreateSchema;

/**
 * The account ID
 */
export const getAccountSubResourcePathAccountIdSchema = z.int();

export const getAccountSubResourceStatus200Schema = accountSchema;

export const getAccountSubResourceStatus401Schema = z.unknown();

export const getAccountSubResourceResponseSchema = getAccountSubResourceStatus200Schema;

export const getAccountSubResourceErrorSchema = getAccountSubResourceStatus401Schema;

export const getAccountSubResourcePathSchema = z.object({
	accountId: getAccountSubResourcePathAccountIdSchema,
});

/**
 * The account ID
 */
export const postAccountSubResourcePathAccountIdSchema = z.int();

export const postAccountSubResourceStatus204Schema = z.void();

export const postAccountSubResourceStatus400Schema = z.unknown();

export const postAccountSubResourceStatus401Schema = z.unknown();

export const postAccountSubResourceStatus409Schema = z.unknown();

export const postAccountSubResourceResponseSchema = postAccountSubResourceStatus204Schema;

export const postAccountSubResourceErrorSchema = z.union([
	postAccountSubResourceStatus400Schema,
	postAccountSubResourceStatus401Schema,
	postAccountSubResourceStatus409Schema,
]);

/**
 * Account update representation
 */
export const postAccountSubResourceBodySchema = accountSubUpdateSchema;

export const postAccountSubResourcePathSchema = z.object({
	accountId: postAccountSubResourcePathAccountIdSchema,
});

/**
 * The account ID
 */
export const deleteAccountSubResourcePathAccountIdSchema = z.int();

export const deleteAccountSubResourceStatus204Schema = z.void();

export const deleteAccountSubResourceStatus401Schema = z.unknown();

export const deleteAccountSubResourceResponseSchema = deleteAccountSubResourceStatus204Schema;

export const deleteAccountSubResourceErrorSchema = deleteAccountSubResourceStatus401Schema;

export const deleteAccountSubResourcePathSchema = z.object({
	accountId: deleteAccountSubResourcePathAccountIdSchema,
});

/**
 * Filter for email
 */
export const getAccountUsersResourceQueryEmailSchema = z.string().optional();

/**
 * The offset of the first user in the collection to return
 */
export const getAccountUsersResourceQueryOffsetSchema = z.int().optional();

/**
 * The maximum number of users to return. If the value exceeds the maximum, then the maximum value will be used.
 */
export const getAccountUsersResourceQueryLimitSchema = z.int().optional();

export const getAccountUsersResourceStatus200Schema = z.array(accountUserSchema);

export const getAccountUsersResourceStatus401Schema = z.unknown();

export const getAccountUsersResourceResponseSchema = getAccountUsersResourceStatus200Schema;

export const getAccountUsersResourceErrorSchema = getAccountUsersResourceStatus401Schema;

export const getAccountUsersResourceQuerySchema = z.object({
	email: getAccountUsersResourceQueryEmailSchema,
	offset: getAccountUsersResourceQueryOffsetSchema,
	limit: getAccountUsersResourceQueryLimitSchema,
});

export const putAccountUsersResourceStatus200Schema = accountUserSchema;

export const putAccountUsersResourceStatus400Schema = z.unknown();

export const putAccountUsersResourceResponseSchema = putAccountUsersResourceStatus200Schema;

export const putAccountUsersResourceErrorSchema = putAccountUsersResourceStatus400Schema;

/**
 * Account sub create representation
 */
export const putAccountUsersResourceBodySchema = accountUserCreateSchema;

/**
 * The account user ID
 */
export const getAccountUserResourcePathAccountUserIdSchema = z.int();

export const getAccountUserResourceStatus200Schema = accountUserSchema;

export const getAccountUserResourceStatus401Schema = z.unknown();

export const getAccountUserResourceResponseSchema = getAccountUserResourceStatus200Schema;

export const getAccountUserResourceErrorSchema = getAccountUserResourceStatus401Schema;

export const getAccountUserResourcePathSchema = z.object({
	accountUserId: getAccountUserResourcePathAccountUserIdSchema,
});

/**
 * The account user ID
 */
export const postAccountUserResourcePathAccountUserIdSchema = z.int();

export const postAccountUserResourceStatus200Schema = accountUserSchema;

export const postAccountUserResourceStatus204Schema = z.void();

export const postAccountUserResourceStatus400Schema = z.unknown();

export const postAccountUserResourceStatus401Schema = z.unknown();

export const postAccountUserResourceStatus409Schema = z.unknown();

export const postAccountUserResourceResponseSchema = z.union([
	postAccountUserResourceStatus200Schema,
	postAccountUserResourceStatus204Schema,
]);

export const postAccountUserResourceErrorSchema = z.union([
	postAccountUserResourceStatus400Schema,
	postAccountUserResourceStatus401Schema,
	postAccountUserResourceStatus409Schema,
]);

/**
 * Account update representation
 */
export const postAccountUserResourceBodySchema = accountUserUpdateSchema;

export const postAccountUserResourcePathSchema = z.object({
	accountUserId: postAccountUserResourcePathAccountUserIdSchema,
});

/**
 * The account user ID
 */
export const deleteAccountUserResourcePathAccountUserIdSchema = z.int();

export const deleteAccountUserResourceStatus204Schema = z.void();

export const deleteAccountUserResourceStatus401Schema = z.unknown();

export const deleteAccountUserResourceStatus423Schema = z.unknown();

export const deleteAccountUserResourceResponseSchema = deleteAccountUserResourceStatus204Schema;

export const deleteAccountUserResourceErrorSchema = z.union([
	deleteAccountUserResourceStatus401Schema,
	deleteAccountUserResourceStatus423Schema,
]);

export const deleteAccountUserResourcePathSchema = z.object({
	accountUserId: deleteAccountUserResourcePathAccountUserIdSchema,
});

export const getAddressesResourceStatus200Schema = z.array(addressSchema);

export const getAddressesResourceStatus401Schema = z.unknown();

export const getAddressesResourceResponseSchema = getAddressesResourceStatus200Schema;

export const getAddressesResourceErrorSchema = getAddressesResourceStatus401Schema;

export const putAddressesResourceStatus200Schema = addressSchema;

export const putAddressesResourceStatus400Schema = z.unknown();

export const putAddressesResourceStatus401Schema = z.unknown();

export const putAddressesResourceResponseSchema = putAddressesResourceStatus200Schema;

export const putAddressesResourceErrorSchema = z.union([
	putAddressesResourceStatus400Schema,
	putAddressesResourceStatus401Schema,
]);

/**
 * Address create representation
 */
export const putAddressesResourceBodySchema = addressCreateSchema;

/**
 * The token ID
 */
export const getAddressTokenResourcePathIdSchema = z.string();

export const getAddressTokenResourceStatus200Schema = addressTokenInfoSchema;

export const getAddressTokenResourceStatus401Schema = z.unknown();

export const getAddressTokenResourceStatus404Schema = z.unknown();

export const getAddressTokenResourceResponseSchema = getAddressTokenResourceStatus200Schema;

export const getAddressTokenResourceErrorSchema = z.union([
	getAddressTokenResourceStatus401Schema,
	getAddressTokenResourceStatus404Schema,
]);

export const getAddressTokenResourcePathSchema = z.object({
	id: getAddressTokenResourcePathIdSchema,
});

/**
 * The token ID
 */
export const getAddressTokenRedeemResourcePathIdSchema = z.string();

export const getAddressTokenRedeemResourceStatus200Schema = addressTokenSchema;

export const getAddressTokenRedeemResourceStatus401Schema = z.unknown();

export const getAddressTokenRedeemResourceStatus404Schema = z.unknown();

export const getAddressTokenRedeemResourceResponseSchema =
	getAddressTokenRedeemResourceStatus200Schema;

export const getAddressTokenRedeemResourceErrorSchema = z.union([
	getAddressTokenRedeemResourceStatus401Schema,
	getAddressTokenRedeemResourceStatus404Schema,
]);

export const getAddressTokenRedeemResourcePathSchema = z.object({
	id: getAddressTokenRedeemResourcePathIdSchema,
});

/**
 * The token ID
 */
export const postAddressTokenRedeemResourcePathIdSchema = z.string();

/**
 * If false, no email will be sent
 */
export const postAddressTokenRedeemResourceQueryEmailSchema = z.boolean().optional();

export const postAddressTokenRedeemResourceStatus204Schema = z.void();

export const postAddressTokenRedeemResourceStatus400Schema = z.unknown();

export const postAddressTokenRedeemResourceStatus401Schema = z.unknown();

export const postAddressTokenRedeemResourceStatus404Schema = z.unknown();

export const postAddressTokenRedeemResourceResponseSchema =
	postAddressTokenRedeemResourceStatus204Schema;

export const postAddressTokenRedeemResourceErrorSchema = z.union([
	postAddressTokenRedeemResourceStatus400Schema,
	postAddressTokenRedeemResourceStatus401Schema,
	postAddressTokenRedeemResourceStatus404Schema,
]);

export const postAddressTokenRedeemResourcePathSchema = z.object({
	id: postAddressTokenRedeemResourcePathIdSchema,
});

export const postAddressTokenRedeemResourceQuerySchema = z.object({
	email: postAddressTokenRedeemResourceQueryEmailSchema,
});

/**
 * The address ID
 */
export const postAddressResourcePathAddressIdSchema = z.int();

export const postAddressResourceStatus204Schema = z.void();

export const postAddressResourceStatus400Schema = z.unknown();

export const postAddressResourceStatus401Schema = z.unknown();

export const postAddressResourceStatus403Schema = z.unknown();

export const postAddressResourceResponseSchema = postAddressResourceStatus204Schema;

export const postAddressResourceErrorSchema = z.union([
	postAddressResourceStatus400Schema,
	postAddressResourceStatus401Schema,
	postAddressResourceStatus403Schema,
]);

/**
 * Address update representation
 */
export const postAddressResourceBodySchema = addressUpdateSchema;

export const postAddressResourcePathSchema = z.object({
	addressId: postAddressResourcePathAddressIdSchema,
});

/**
 * The address ID
 */
export const deleteAddressResourcePathAddressIdSchema = z.int();

export const deleteAddressResourceStatus204Schema = z.void();

export const deleteAddressResourceStatus401Schema = z.unknown();

export const deleteAddressResourceStatus403Schema = z.unknown();

export const deleteAddressResourceResponseSchema = deleteAddressResourceStatus204Schema;

export const deleteAddressResourceErrorSchema = z.union([
	deleteAddressResourceStatus401Schema,
	deleteAddressResourceStatus403Schema,
]);

export const deleteAddressResourcePathSchema = z.object({
	addressId: deleteAddressResourcePathAddressIdSchema,
});

/**
 * The address ID
 */
export const getAddressReservationsResourcePathAddressIdSchema = z.int();

export const getAddressReservationsResourceStatus200Schema = z.array(addressReservationSchema);

export const getAddressReservationsResourceStatus401Schema = z.unknown();

export const getAddressReservationsResourceResponseSchema =
	getAddressReservationsResourceStatus200Schema;

export const getAddressReservationsResourceErrorSchema =
	getAddressReservationsResourceStatus401Schema;

export const getAddressReservationsResourcePathSchema = z.object({
	addressId: getAddressReservationsResourcePathAddressIdSchema,
});

/**
 * The address ID
 */
export const postAddressReservationIssueResourcePathAddressIdSchema = z.int();

/**
 * The address reservation ID
 */
export const postAddressReservationIssueResourcePathIdSchema = z.string();

export const postAddressReservationIssueResourceStatus204Schema = z.void();

export const postAddressReservationIssueResourceStatus400Schema = z.unknown();

export const postAddressReservationIssueResourceStatus401Schema = z.unknown();

export const postAddressReservationIssueResourceResponseSchema =
	postAddressReservationIssueResourceStatus204Schema;

export const postAddressReservationIssueResourceErrorSchema = z.union([
	postAddressReservationIssueResourceStatus400Schema,
	postAddressReservationIssueResourceStatus401Schema,
]);

export const postAddressReservationIssueResourcePathSchema = z.object({
	addressId: postAddressReservationIssueResourcePathAddressIdSchema,
	id: postAddressReservationIssueResourcePathIdSchema,
});

/**
 * The address ID
 */
export const postAddressReservationRevokeResourcePathAddressIdSchema = z.int();

/**
 * The address reservation ID
 */
export const postAddressReservationRevokeResourcePathIdSchema = z.string();

export const postAddressReservationRevokeResourceStatus204Schema = z.void();

export const postAddressReservationRevokeResourceStatus400Schema = z.unknown();

export const postAddressReservationRevokeResourceStatus401Schema = z.unknown();

export const postAddressReservationRevokeResourceResponseSchema =
	postAddressReservationRevokeResourceStatus204Schema;

export const postAddressReservationRevokeResourceErrorSchema = z.union([
	postAddressReservationRevokeResourceStatus400Schema,
	postAddressReservationRevokeResourceStatus401Schema,
]);

export const postAddressReservationRevokeResourcePathSchema = z.object({
	addressId: postAddressReservationRevokeResourcePathAddressIdSchema,
	id: postAddressReservationRevokeResourcePathIdSchema,
});

/**
 * The address ID
 */
export const postReservationAccessTimesUpdateResourcePathAddressIdSchema = z.int();

/**
 * The reservation ID
 */
export const postReservationAccessTimesUpdateResourcePathIdSchema = z.string();

export const postReservationAccessTimesUpdateResourceStatus204Schema = z.void();

export const postReservationAccessTimesUpdateResourceStatus400Schema = z.unknown();

export const postReservationAccessTimesUpdateResourceStatus401Schema = z.unknown();

export const postReservationAccessTimesUpdateResourceResponseSchema =
	postReservationAccessTimesUpdateResourceStatus204Schema;

export const postReservationAccessTimesUpdateResourceErrorSchema = z.union([
	postReservationAccessTimesUpdateResourceStatus400Schema,
	postReservationAccessTimesUpdateResourceStatus401Schema,
]);

/**
 * Reservation access times update representation
 */
export const postReservationAccessTimesUpdateResourceBodySchema =
	reservationAccessTimesUpdateSchema;

export const postReservationAccessTimesUpdateResourcePathSchema = z.object({
	addressId: postReservationAccessTimesUpdateResourcePathAddressIdSchema,
	id: postReservationAccessTimesUpdateResourcePathIdSchema,
});

/**
 * The address ID
 */
export const getAddressTokensResourcePathAddressIdSchema = z.int();

export const getAddressTokensResourceStatus200Schema = z.array(addressTokenSchema);

export const getAddressTokensResourceStatus400Schema = z.unknown();

export const getAddressTokensResourceStatus401Schema = z.unknown();

export const getAddressTokensResourceResponseSchema = getAddressTokensResourceStatus200Schema;

export const getAddressTokensResourceErrorSchema = z.union([
	getAddressTokensResourceStatus400Schema,
	getAddressTokensResourceStatus401Schema,
]);

export const getAddressTokensResourcePathSchema = z.object({
	addressId: getAddressTokensResourcePathAddressIdSchema,
});

/**
 * The address ID
 */
export const getAddressUnitsResourcePathAddressIdSchema = z.int();

export const getAddressUnitsResourceStatus200Schema = z.array(addressUnitResponseSchema);

export const getAddressUnitsResourceStatus400Schema = z.unknown();

export const getAddressUnitsResourceStatus401Schema = z.unknown();

export const getAddressUnitsResourceResponseSchema = getAddressUnitsResourceStatus200Schema;

export const getAddressUnitsResourceErrorSchema = z.union([
	getAddressUnitsResourceStatus400Schema,
	getAddressUnitsResourceStatus401Schema,
]);

export const getAddressUnitsResourcePathSchema = z.object({
	addressId: getAddressUnitsResourcePathAddressIdSchema,
});

/**
 * The address ID
 */
export const putAddressUnitsResourcePathAddressIdSchema = z.int();

export const putAddressUnitsResourceStatus200Schema = addressUnitResponseSchema;

export const putAddressUnitsResourceStatus400Schema = z.unknown();

export const putAddressUnitsResourceStatus401Schema = z.unknown();

export const putAddressUnitsResourceStatus403Schema = z.unknown();

export const putAddressUnitsResourceResponseSchema = putAddressUnitsResourceStatus200Schema;

export const putAddressUnitsResourceErrorSchema = z.union([
	putAddressUnitsResourceStatus400Schema,
	putAddressUnitsResourceStatus401Schema,
	putAddressUnitsResourceStatus403Schema,
]);

/**
 * Address unit representation
 */
export const putAddressUnitsResourceBodySchema = addressUnitSchema.omit({
	id: true,
	addressId: true,
	addressTokenId: true,
	operationId: true,
});

export const putAddressUnitsResourcePathSchema = z.object({
	addressId: putAddressUnitsResourcePathAddressIdSchema,
});

/**
 * The address ID
 */
export const deleteAddressUnitsResourcePathAddressIdSchema = z.int();

export const deleteAddressUnitsResourceStatus200Schema = advancedConfirmationResponseSchema;

export const deleteAddressUnitsResourceStatus400Schema = z.unknown();

export const deleteAddressUnitsResourceStatus401Schema = z.unknown();

export const deleteAddressUnitsResourceStatus403Schema = z.unknown();

export const deleteAddressUnitsResourceStatus423Schema = z.unknown();

export const deleteAddressUnitsResourceResponseSchema = deleteAddressUnitsResourceStatus200Schema;

export const deleteAddressUnitsResourceErrorSchema = z.union([
	deleteAddressUnitsResourceStatus400Schema,
	deleteAddressUnitsResourceStatus401Schema,
	deleteAddressUnitsResourceStatus403Schema,
	deleteAddressUnitsResourceStatus423Schema,
]);

/**
 * Address unit IDs to delete
 */
export const deleteAddressUnitsResourceBodySchema = z.array(z.string());

export const deleteAddressUnitsResourcePathSchema = z.object({
	addressId: deleteAddressUnitsResourcePathAddressIdSchema,
});

/**
 * The address ID
 */
export const deleteAddressUnitResourcePathAddressIdSchema = z.int();

/**
 * The address unit ID
 */
export const deleteAddressUnitResourcePathIdSchema = z.string();

export const deleteAddressUnitResourceStatus200Schema = advancedConfirmationResponseSchema;

export const deleteAddressUnitResourceStatus401Schema = z.unknown();

export const deleteAddressUnitResourceStatus403Schema = z.unknown();

export const deleteAddressUnitResourceStatus423Schema = z.unknown();

export const deleteAddressUnitResourceResponseSchema = deleteAddressUnitResourceStatus200Schema;

export const deleteAddressUnitResourceErrorSchema = z.union([
	deleteAddressUnitResourceStatus401Schema,
	deleteAddressUnitResourceStatus403Schema,
	deleteAddressUnitResourceStatus423Schema,
]);

export const deleteAddressUnitResourcePathSchema = z.object({
	addressId: deleteAddressUnitResourcePathAddressIdSchema,
	id: deleteAddressUnitResourcePathIdSchema,
});

export const getDecentralWebhooksResourceStatus200Schema = z.array(decentralWebhookSchema);

export const getDecentralWebhooksResourceStatus401Schema = z.unknown();

export const getDecentralWebhooksResourceStatus403Schema = z.unknown();

export const getDecentralWebhooksResourceResponseSchema =
	getDecentralWebhooksResourceStatus200Schema;

export const getDecentralWebhooksResourceErrorSchema = z.union([
	getDecentralWebhooksResourceStatus401Schema,
	getDecentralWebhooksResourceStatus403Schema,
]);

export const putDecentralWebhooksResourceStatus200Schema = decentralWebhookSchema;

export const putDecentralWebhooksResourceStatus400Schema = z.unknown();

export const putDecentralWebhooksResourceStatus401Schema = z.unknown();

export const putDecentralWebhooksResourceStatus403Schema = z.unknown();

export const putDecentralWebhooksResourceResponseSchema =
	putDecentralWebhooksResourceStatus200Schema;

export const putDecentralWebhooksResourceErrorSchema = z.union([
	putDecentralWebhooksResourceStatus400Schema,
	putDecentralWebhooksResourceStatus401Schema,
	putDecentralWebhooksResourceStatus403Schema,
]);

/**
 * Decentral webhook representation
 */
export const putDecentralWebhooksResourceBodySchema = decentralWebhookSchema.omit({
	id: true,
	secret: true,
});

/**
 * The ID of the decentral webhook
 */
export const deleteDecentralWebhookResourcePathIdSchema = z.int();

export const deleteDecentralWebhookResourceStatus204Schema = z.void();

export const deleteDecentralWebhookResourceStatus401Schema = z.unknown();

export const deleteDecentralWebhookResourceStatus403Schema = z.unknown();

export const deleteDecentralWebhookResourceResponseSchema =
	deleteDecentralWebhookResourceStatus204Schema;

export const deleteDecentralWebhookResourceErrorSchema = z.union([
	deleteDecentralWebhookResourceStatus401Schema,
	deleteDecentralWebhookResourceStatus403Schema,
]);

export const deleteDecentralWebhookResourcePathSchema = z.object({
	id: deleteDecentralWebhookResourcePathIdSchema,
});

export const getApiKeysResourceStatus200Schema = z.array(apiKeySchema);

export const getApiKeysResourceStatus401Schema = z.unknown();

export const getApiKeysResourceResponseSchema = getApiKeysResourceStatus200Schema;

export const getApiKeysResourceErrorSchema = getApiKeysResourceStatus401Schema;

export const putApiKeysResourceStatus200Schema = apiKeySchema;

export const putApiKeysResourceStatus400Schema = z.unknown();

export const putApiKeysResourceStatus401Schema = z.unknown();

export const putApiKeysResourceResponseSchema = putApiKeysResourceStatus200Schema;

export const putApiKeysResourceErrorSchema = z.union([
	putApiKeysResourceStatus400Schema,
	putApiKeysResourceStatus401Schema,
]);

/**
 * Api key create representation
 */
export const putApiKeysResourceBodySchema = apiKeyCreateSchema;

/**
 * The API key ID
 */
export const postApiKeyResourcePathApiKeyIdSchema = z.int();

export const postApiKeyResourceStatus204Schema = z.void();

export const postApiKeyResourceStatus400Schema = z.unknown();

export const postApiKeyResourceStatus401Schema = z.unknown();

export const postApiKeyResourceStatus503Schema = z.unknown();

export const postApiKeyResourceResponseSchema = postApiKeyResourceStatus204Schema;

export const postApiKeyResourceErrorSchema = z.union([
	postApiKeyResourceStatus400Schema,
	postApiKeyResourceStatus401Schema,
	postApiKeyResourceStatus503Schema,
]);

/**
 * Api key update representation
 */
export const postApiKeyResourceBodySchema = apiKeyUpdateSchema;

export const postApiKeyResourcePathSchema = z.object({
	apiKeyId: postApiKeyResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const deleteApiKeyResourcePathApiKeyIdSchema = z.int();

export const deleteApiKeyResourceStatus204Schema = z.void();

export const deleteApiKeyResourceStatus401Schema = z.unknown();

export const deleteApiKeyResourceResponseSchema = deleteApiKeyResourceStatus204Schema;

export const deleteApiKeyResourceErrorSchema = deleteApiKeyResourceStatus401Schema;

export const deleteApiKeyResourcePathSchema = z.object({
	apiKeyId: deleteApiKeyResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const getApiKeyAdvancedResourcePathApiKeyIdSchema = z.int();

export const getApiKeyAdvancedResourceStatus200Schema = advancedApiKeySchema;

export const getApiKeyAdvancedResourceStatus401Schema = z.unknown();

export const getApiKeyAdvancedResourceStatus403Schema = z.unknown();

export const getApiKeyAdvancedResourceStatus404Schema = z.unknown();

export const getApiKeyAdvancedResourceResponseSchema = getApiKeyAdvancedResourceStatus200Schema;

export const getApiKeyAdvancedResourceErrorSchema = z.union([
	getApiKeyAdvancedResourceStatus401Schema,
	getApiKeyAdvancedResourceStatus403Schema,
	getApiKeyAdvancedResourceStatus404Schema,
]);

export const getApiKeyAdvancedResourcePathSchema = z.object({
	apiKeyId: getApiKeyAdvancedResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const postApiKeyAdvancedResourcePathApiKeyIdSchema = z.int();

export const postApiKeyAdvancedResourceStatus204Schema = z.void();

export const postApiKeyAdvancedResourceStatus400Schema = z.unknown();

export const postApiKeyAdvancedResourceStatus401Schema = z.unknown();

export const postApiKeyAdvancedResourceResponseSchema = postApiKeyAdvancedResourceStatus204Schema;

export const postApiKeyAdvancedResourceErrorSchema = z.union([
	postApiKeyAdvancedResourceStatus400Schema,
	postApiKeyAdvancedResourceStatus401Schema,
]);

/**
 * Update for advaced api key representation
 */
export const postApiKeyAdvancedResourceBodySchema = advancedApiKeyUpdateSchema;

export const postApiKeyAdvancedResourcePathSchema = z.object({
	apiKeyId: postApiKeyAdvancedResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const putApiKeyAdvancedResourcePathApiKeyIdSchema = z.int();

export const putApiKeyAdvancedResourceStatus204Schema = z.void();

export const putApiKeyAdvancedResourceStatus400Schema = z.unknown();

export const putApiKeyAdvancedResourceStatus401Schema = z.unknown();

export const putApiKeyAdvancedResourceResponseSchema = putApiKeyAdvancedResourceStatus204Schema;

export const putApiKeyAdvancedResourceErrorSchema = z.union([
	putApiKeyAdvancedResourceStatus400Schema,
	putApiKeyAdvancedResourceStatus401Schema,
]);

/**
 * Apply for advaced api key representation
 */
export const putApiKeyAdvancedResourceBodySchema = advancedApiKeyCreateSchema.omit({
	webhookStatus: true,
});

export const putApiKeyAdvancedResourcePathSchema = z.object({
	apiKeyId: putApiKeyAdvancedResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const deleteApiKeyAdvancedResourcePathApiKeyIdSchema = z.int();

export const deleteApiKeyAdvancedResourceStatus204Schema = z.void();

export const deleteApiKeyAdvancedResourceStatus401Schema = z.unknown();

export const deleteApiKeyAdvancedResourceResponseSchema =
	deleteApiKeyAdvancedResourceStatus204Schema;

export const deleteApiKeyAdvancedResourceErrorSchema = deleteApiKeyAdvancedResourceStatus401Schema;

export const deleteApiKeyAdvancedResourcePathSchema = z.object({
	apiKeyId: deleteApiKeyAdvancedResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const postApiKeyAdvancedReactivateResourcePathApiKeyIdSchema = z.int();

export const postApiKeyAdvancedReactivateResourceStatus204Schema = z.void();

export const postApiKeyAdvancedReactivateResourceStatus400Schema = z.unknown();

export const postApiKeyAdvancedReactivateResourceStatus401Schema = z.unknown();

export const postApiKeyAdvancedReactivateResourceResponseSchema =
	postApiKeyAdvancedReactivateResourceStatus204Schema;

export const postApiKeyAdvancedReactivateResourceErrorSchema = z.union([
	postApiKeyAdvancedReactivateResourceStatus400Schema,
	postApiKeyAdvancedReactivateResourceStatus401Schema,
]);

export const postApiKeyAdvancedReactivateResourcePathSchema = z.object({
	apiKeyId: postApiKeyAdvancedReactivateResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const getApiKeyTokensResourcePathApiKeyIdSchema = z.int();

export const getApiKeyTokensResourceStatus200Schema = z.array(apiKeyTokenSchema);

export const getApiKeyTokensResourceStatus401Schema = z.unknown();

export const getApiKeyTokensResourceResponseSchema = getApiKeyTokensResourceStatus200Schema;

export const getApiKeyTokensResourceErrorSchema = getApiKeyTokensResourceStatus401Schema;

export const getApiKeyTokensResourcePathSchema = z.object({
	apiKeyId: getApiKeyTokensResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const putApiKeyTokensResourcePathApiKeyIdSchema = z.int();

export const putApiKeyTokensResourceStatus200Schema = apiKeyTokenSchema;

export const putApiKeyTokensResourceStatus400Schema = z.unknown();

export const putApiKeyTokensResourceStatus401Schema = z.unknown();

export const putApiKeyTokensResourceResponseSchema = putApiKeyTokensResourceStatus200Schema;

export const putApiKeyTokensResourceErrorSchema = z.union([
	putApiKeyTokensResourceStatus400Schema,
	putApiKeyTokensResourceStatus401Schema,
]);

/**
 * Api key token create representation
 */
export const putApiKeyTokensResourceBodySchema = apiKeyTokenCreateSchema;

export const putApiKeyTokensResourcePathSchema = z.object({
	apiKeyId: putApiKeyTokensResourcePathApiKeyIdSchema,
});

/**
 * The API key ID
 */
export const postApiKeyTokenResourcePathApiKeyIdSchema = z.int();

/**
 * The API key token ID
 */
export const postApiKeyTokenResourcePathIdSchema = z.string();

export const postApiKeyTokenResourceStatus204Schema = z.void();

export const postApiKeyTokenResourceStatus400Schema = z.unknown();

export const postApiKeyTokenResourceStatus401Schema = z.unknown();

export const postApiKeyTokenResourceResponseSchema = postApiKeyTokenResourceStatus204Schema;

export const postApiKeyTokenResourceErrorSchema = z.union([
	postApiKeyTokenResourceStatus400Schema,
	postApiKeyTokenResourceStatus401Schema,
]);

/**
 * Api key token update representation
 */
export const postApiKeyTokenResourceBodySchema = apiKeyTokenUpdateSchema;

export const postApiKeyTokenResourcePathSchema = z.object({
	apiKeyId: postApiKeyTokenResourcePathApiKeyIdSchema,
	id: postApiKeyTokenResourcePathIdSchema,
});

/**
 * The API key ID
 */
export const deleteApiKeyTokenResourcePathApiKeyIdSchema = z.int();

/**
 * The API key token ID
 */
export const deleteApiKeyTokenResourcePathIdSchema = z.string();

export const deleteApiKeyTokenResourceStatus204Schema = z.void();

export const deleteApiKeyTokenResourceStatus401Schema = z.unknown();

export const deleteApiKeyTokenResourceResponseSchema = deleteApiKeyTokenResourceStatus204Schema;

export const deleteApiKeyTokenResourceErrorSchema = deleteApiKeyTokenResourceStatus401Schema;

export const deleteApiKeyTokenResourcePathSchema = z.object({
	apiKeyId: deleteApiKeyTokenResourcePathApiKeyIdSchema,
	id: deleteApiKeyTokenResourcePathIdSchema,
});

/**
 * The API key ID
 */
export const getWebhookLogsResourcePathApiKeyIdSchema = z.int();

/**
 * Optionally filter for older logs
 */
export const getWebhookLogsResourceQueryIdSchema = z.string().optional();

/**
 * Amount of logs (max: 100)
 */
export const getWebhookLogsResourceQueryLimitSchema = z.int().optional().default(50);

export const getWebhookLogsResourceStatus200Schema = z.array(webhookLogSchema);

export const getWebhookLogsResourceStatus401Schema = z.unknown();

export const getWebhookLogsResourceResponseSchema = getWebhookLogsResourceStatus200Schema;

export const getWebhookLogsResourceErrorSchema = getWebhookLogsResourceStatus401Schema;

export const getWebhookLogsResourcePathSchema = z.object({
	apiKeyId: getWebhookLogsResourcePathApiKeyIdSchema,
});

export const getWebhookLogsResourceQuerySchema = z.object({
	id: getWebhookLogsResourceQueryIdSchema,
	limit: getWebhookLogsResourceQueryLimitSchema,
});

export const postSmartlockBulkWebConfigResourceStatus204Schema = z.void();

export const postSmartlockBulkWebConfigResourceStatus400Schema = z.unknown();

export const postSmartlockBulkWebConfigResourceStatus401Schema = z.unknown();

export const postSmartlockBulkWebConfigResourceResponseSchema =
	postSmartlockBulkWebConfigResourceStatus204Schema;

export const postSmartlockBulkWebConfigResourceErrorSchema = z.union([
	postSmartlockBulkWebConfigResourceStatus400Schema,
	postSmartlockBulkWebConfigResourceStatus401Schema,
]);

/**
 * Smartlocks web config update representation
 */
export const postSmartlockBulkWebConfigResourceBodySchema = bulkWebConfigRequestSchema;

export const getCompaniesResourceStatus200Schema = z.array(companySchema);

export const getCompaniesResourceStatus401Schema = z.unknown();

export const getCompaniesResourceStatus403Schema = z.unknown();

export const getCompaniesResourceResponseSchema = getCompaniesResourceStatus200Schema;

export const getCompaniesResourceErrorSchema = z.union([
	getCompaniesResourceStatus401Schema,
	getCompaniesResourceStatus403Schema,
]);

/**
 * The reference ID to the third party system
 */
export const getNotificationsResourceQueryReferenceIdSchema = z.string().optional();

export const getNotificationsResourceStatus200Schema = z.array(notificationSchema);

export const getNotificationsResourceStatus401Schema = z.unknown();

export const getNotificationsResourceResponseSchema = getNotificationsResourceStatus200Schema;

export const getNotificationsResourceErrorSchema = getNotificationsResourceStatus401Schema;

export const getNotificationsResourceQuerySchema = z.object({
	referenceId: getNotificationsResourceQueryReferenceIdSchema,
});

export const putNotificationsResourceStatus200Schema = notificationSchema;

export const putNotificationsResourceStatus400Schema = z.unknown();

export const putNotificationsResourceStatus401Schema = z.unknown();

export const putNotificationsResourceStatus403Schema = z.unknown();

export const putNotificationsResourceResponseSchema = putNotificationsResourceStatus200Schema;

export const putNotificationsResourceErrorSchema = z.union([
	putNotificationsResourceStatus400Schema,
	putNotificationsResourceStatus401Schema,
	putNotificationsResourceStatus403Schema,
]);

/**
 * Notification representation
 */
export const putNotificationsResourceBodySchema = notificationSchema;

/**
 * The unique notification ID
 */
export const getNotificationResourcePathNotificationIdSchema = z.string();

export const getNotificationResourceStatus200Schema = notificationSchema;

export const getNotificationResourceStatus401Schema = z.unknown();

export const getNotificationResourceStatus403Schema = z.unknown();

export const getNotificationResourceStatus404Schema = z.unknown();

export const getNotificationResourceResponseSchema = getNotificationResourceStatus200Schema;

export const getNotificationResourceErrorSchema = z.union([
	getNotificationResourceStatus401Schema,
	getNotificationResourceStatus403Schema,
	getNotificationResourceStatus404Schema,
]);

export const getNotificationResourcePathSchema = z.object({
	notificationId: getNotificationResourcePathNotificationIdSchema,
});

/**
 * The unique notification ID
 */
export const postNotificationResourcePathNotificationIdSchema = z.string();

export const postNotificationResourceStatus200Schema = notificationSchema;

export const postNotificationResourceStatus400Schema = z.unknown();

export const postNotificationResourceStatus401Schema = z.unknown();

export const postNotificationResourceStatus403Schema = z.unknown();

export const postNotificationResourceResponseSchema = postNotificationResourceStatus200Schema;

export const postNotificationResourceErrorSchema = z.union([
	postNotificationResourceStatus400Schema,
	postNotificationResourceStatus401Schema,
	postNotificationResourceStatus403Schema,
]);

/**
 * Notification update representation
 */
export const postNotificationResourceBodySchema = notificationSchema;

export const postNotificationResourcePathSchema = z.object({
	notificationId: postNotificationResourcePathNotificationIdSchema,
});

/**
 * The unique notification ID
 */
export const deleteNotificationResourcePathNotificationIdSchema = z.string();

export const deleteNotificationResourceStatus204Schema = z.void();

export const deleteNotificationResourceStatus401Schema = z.unknown();

export const deleteNotificationResourceStatus403Schema = z.unknown();

export const deleteNotificationResourceStatus405Schema = z.unknown();

export const deleteNotificationResourceResponseSchema = deleteNotificationResourceStatus204Schema;

export const deleteNotificationResourceErrorSchema = z.union([
	deleteNotificationResourceStatus401Schema,
	deleteNotificationResourceStatus403Schema,
	deleteNotificationResourceStatus405Schema,
]);

export const deleteNotificationResourcePathSchema = z.object({
	notificationId: deleteNotificationResourcePathNotificationIdSchema,
});

export const getOpenerBrandsResourceStatus200Schema = z.array(openerIntercomBrandSchema);

export const getOpenerBrandsResourceResponseSchema = getOpenerBrandsResourceStatus200Schema;

/**
 * The brand ID
 */
export const getOpenerBrandResourcePathBrandIdSchema = z.int();

export const getOpenerBrandResourceStatus200Schema = openerIntercomBrandSchema;

export const getOpenerBrandResourceResponseSchema = getOpenerBrandResourceStatus200Schema;

export const getOpenerBrandResourcePathSchema = z.object({
	brandId: getOpenerBrandResourcePathBrandIdSchema,
});

/**
 * Filter for brandId. Required if 'recentlyChanged' is not set
 */
export const getOpenerIntercomsResourceQueryBrandIdSchema = z.int().optional();

/**
 * If true, return intercoms ignoring their verified value
 */
export const getOpenerIntercomsResourceQueryIgnoreVerifiedSchema = z.boolean().optional();

/**
 * If true, return all intercoms which recently were updated
 */
export const getOpenerIntercomsResourceQueryRecentlyChangedSchema = z.boolean().optional();

export const getOpenerIntercomsResourceStatus200Schema = z.array(openerIntercomModelSchema);

export const getOpenerIntercomsResourceResponseSchema = getOpenerIntercomsResourceStatus200Schema;

export const getOpenerIntercomsResourceQuerySchema = z.object({
	brandId: getOpenerIntercomsResourceQueryBrandIdSchema,
	ignoreVerified: getOpenerIntercomsResourceQueryIgnoreVerifiedSchema,
	recentlyChanged: getOpenerIntercomsResourceQueryRecentlyChangedSchema,
});

/**
 * The intercom ID
 */
export const getOpenerIntercomResourcePathIntercomIdSchema = z.int();

export const getOpenerIntercomResourceStatus200Schema = openerIntercomModelSchema;

export const getOpenerIntercomResourceResponseSchema = getOpenerIntercomResourceStatus200Schema;

export const getOpenerIntercomResourcePathSchema = z.object({
	intercomId: getOpenerIntercomResourcePathIntercomIdSchema,
});

/**
 * Filter for service IDs (comma-separated eg: airbnb,guesty,smoobu)
 */
export const getServicesResourceQueryServiceIdsSchema = z.string().optional();

export const getServicesResourceStatus200Schema = z.array(z.lazy(() => serviceSchema));

export const getServicesResourceStatus401Schema = z.unknown();

export const getServicesResourceResponseSchema = getServicesResourceStatus200Schema;

export const getServicesResourceErrorSchema = getServicesResourceStatus401Schema;

export const getServicesResourceQuerySchema = z.object({
	serviceIds: getServicesResourceQueryServiceIdsSchema,
});

/**
 * The service ID
 */
export const getServiceResourcePathServiceIdSchema = z.string();

export const getServiceResourceStatus200Schema = z.lazy(() => serviceSchema);

export const getServiceResourceStatus401Schema = z.unknown();

export const getServiceResourceResponseSchema = getServiceResourceStatus200Schema;

export const getServiceResourceErrorSchema = getServiceResourceStatus401Schema;

export const getServiceResourcePathSchema = z.object({
	serviceId: getServiceResourcePathServiceIdSchema,
});

/**
 * The service ID
 */
export const postServiceLinkResourcePathServiceIdSchema = z.string();

export const postServiceLinkResourceStatus200Schema = z.string();

export const postServiceLinkResourceStatus400Schema = z.unknown();

export const postServiceLinkResourceStatus401Schema = z.unknown();

export const postServiceLinkResourceResponseSchema = postServiceLinkResourceStatus200Schema;

export const postServiceLinkResourceErrorSchema = z.union([
	postServiceLinkResourceStatus400Schema,
	postServiceLinkResourceStatus401Schema,
]);

export const postServiceLinkResourcePathSchema = z.object({
	serviceId: postServiceLinkResourcePathServiceIdSchema,
});

/**
 * The service ID
 */
export const postServiceSyncResourcePathServiceIdSchema = z.string();

export const postServiceSyncResourceStatus204Schema = z.void();

export const postServiceSyncResourceStatus400Schema = z.unknown();

export const postServiceSyncResourceStatus401Schema = z.unknown();

export const postServiceSyncResourceResponseSchema = postServiceSyncResourceStatus204Schema;

export const postServiceSyncResourceErrorSchema = z.union([
	postServiceSyncResourceStatus400Schema,
	postServiceSyncResourceStatus401Schema,
]);

export const postServiceSyncResourcePathSchema = z.object({
	serviceId: postServiceSyncResourcePathServiceIdSchema,
});

/**
 * The service ID
 */
export const postServiceUnlinkResourcePathServiceIdSchema = z.string();

export const postServiceUnlinkResourceStatus204Schema = z.void();

export const postServiceUnlinkResourceStatus400Schema = z.unknown();

export const postServiceUnlinkResourceStatus401Schema = z.unknown();

export const postServiceUnlinkResourceResponseSchema = postServiceUnlinkResourceStatus204Schema;

export const postServiceUnlinkResourceErrorSchema = z.union([
	postServiceUnlinkResourceStatus400Schema,
	postServiceUnlinkResourceStatus401Schema,
]);

export const postServiceUnlinkResourcePathSchema = z.object({
	serviceId: postServiceUnlinkResourcePathServiceIdSchema,
});

/**
 * Filter for authId
 */
export const getSmartlocksResourceQueryAuthIdSchema = z.int().optional();

/**
 * Filter for type
 */
export const getSmartlocksResourceQueryTypeSchema = z.int().optional();

export const getSmartlocksResourceStatus200Schema = z.array(smartlockSchema);

export const getSmartlocksResourceStatus401Schema = z.unknown();

export const getSmartlocksResourceResponseSchema = getSmartlocksResourceStatus200Schema;

export const getSmartlocksResourceErrorSchema = getSmartlocksResourceStatus401Schema;

export const getSmartlocksResourceQuerySchema = z.object({
	authId: getSmartlocksResourceQueryAuthIdSchema,
	type: getSmartlocksResourceQueryTypeSchema,
});

/**
 * Filter for account users:  set to a positive number will filter for authorizations with this specific accountUserId, set to a negative number will filter without set accountUserId
 */
export const getSmartlocksAuthsResourceQueryAccountUserIdSchema = z.int().optional();

/**
 * Filter for authorization's types (comma-separated eg: 0,2,3)
 */
export const getSmartlocksAuthsResourceQueryTypesSchema = z.string().optional();

export const getSmartlocksAuthsResourceStatus200Schema = z.array(smartlockAuthSchema);

export const getSmartlocksAuthsResourceStatus401Schema = z.unknown();

export const getSmartlocksAuthsResourceResponseSchema = getSmartlocksAuthsResourceStatus200Schema;

export const getSmartlocksAuthsResourceErrorSchema = getSmartlocksAuthsResourceStatus401Schema;

export const getSmartlocksAuthsResourceQuerySchema = z.object({
	accountUserId: getSmartlocksAuthsResourceQueryAccountUserIdSchema,
	types: getSmartlocksAuthsResourceQueryTypesSchema,
});

export const postSmartlocksAuthsResourceStatus204Schema = z.void();

export const postSmartlocksAuthsResourceStatus400Schema = z.unknown();

export const postSmartlocksAuthsResourceStatus401Schema = z.unknown();

export const postSmartlocksAuthsResourceStatus403Schema = z.unknown();

export const postSmartlocksAuthsResourceStatus409Schema = z.unknown();

export const postSmartlocksAuthsResourceStatus423Schema = z.unknown();

export const postSmartlocksAuthsResourceResponseSchema = postSmartlocksAuthsResourceStatus204Schema;

export const postSmartlocksAuthsResourceErrorSchema = z.union([
	postSmartlocksAuthsResourceStatus400Schema,
	postSmartlocksAuthsResourceStatus401Schema,
	postSmartlocksAuthsResourceStatus403Schema,
	postSmartlocksAuthsResourceStatus409Schema,
	postSmartlocksAuthsResourceStatus423Schema,
]);

/**
 * Smartlock authorization update representations
 */
export const postSmartlocksAuthsResourceBodySchema = z.array(smartlockAuthMultiUpdateSchema);

export const putSmartlocksAuthsResourceStatus204Schema = z.void();

export const putSmartlocksAuthsResourceStatus400Schema = z.unknown();

export const putSmartlocksAuthsResourceStatus402Schema = z.unknown();

export const putSmartlocksAuthsResourceStatus409Schema = z.unknown();

export const putSmartlocksAuthsResourceStatus426Schema = z.unknown();

export const putSmartlocksAuthsResourceResponseSchema = putSmartlocksAuthsResourceStatus204Schema;

export const putSmartlocksAuthsResourceErrorSchema = z.union([
	putSmartlocksAuthsResourceStatus400Schema,
	putSmartlocksAuthsResourceStatus402Schema,
	putSmartlocksAuthsResourceStatus409Schema,
	putSmartlocksAuthsResourceStatus426Schema,
]);

/**
 * Smartlock authorization create representation
 */
export const putSmartlocksAuthsResourceBodySchema = smartlocksAuthCreateSchema;

export const deleteSmartlocksAuthsResourceStatus204Schema = z.void();

export const deleteSmartlocksAuthsResourceStatus400Schema = z.unknown();

export const deleteSmartlocksAuthsResourceStatus401Schema = z.unknown();

export const deleteSmartlocksAuthsResourceStatus403Schema = z.unknown();

export const deleteSmartlocksAuthsResourceStatus423Schema = z.unknown();

export const deleteSmartlocksAuthsResourceResponseSchema =
	deleteSmartlocksAuthsResourceStatus204Schema;

export const deleteSmartlocksAuthsResourceErrorSchema = z.union([
	deleteSmartlocksAuthsResourceStatus400Schema,
	deleteSmartlocksAuthsResourceStatus401Schema,
	deleteSmartlocksAuthsResourceStatus403Schema,
	deleteSmartlocksAuthsResourceStatus423Schema,
]);

/**
 * Smartlock authorization IDs to delete
 */
export const deleteSmartlocksAuthsResourceBodySchema = z.array(z.string());

export const putSmartlockAuthsAdvancedResourceStatus200Schema = advancedConfirmationResponseSchema;

export const putSmartlockAuthsAdvancedResourceStatus400Schema = z.unknown();

export const putSmartlockAuthsAdvancedResourceStatus402Schema = z.unknown();

export const putSmartlockAuthsAdvancedResourceStatus409Schema = z.unknown();

export const putSmartlockAuthsAdvancedResourceStatus426Schema = z.unknown();

export const putSmartlockAuthsAdvancedResourceResponseSchema =
	putSmartlockAuthsAdvancedResourceStatus200Schema;

export const putSmartlockAuthsAdvancedResourceErrorSchema = z.union([
	putSmartlockAuthsAdvancedResourceStatus400Schema,
	putSmartlockAuthsAdvancedResourceStatus402Schema,
	putSmartlockAuthsAdvancedResourceStatus409Schema,
	putSmartlockAuthsAdvancedResourceStatus426Schema,
]);

/**
 * Smartlock authorization create representation
 */
export const putSmartlockAuthsAdvancedResourceBodySchema = smartlocksAuthAdvancedCreateSchema;

/**
 * The page number, starting from 0
 */
export const getSmartlocksAuthsPaginatedResourceQueryPageSchema = z.int().optional().default(0);

/**
 * The number of items in one page
 */
export const getSmartlocksAuthsPaginatedResourceQuerySizeSchema = z.int().optional().default(100);

/**
 * Filter for account users:  set to a positive number will filter for authorizations with this specific accountUserId, set to a negative number will filter without set accountUserId
 */
export const getSmartlocksAuthsPaginatedResourceQueryAccountUserIdSchema = z.int().optional();

/**
 * Filter for authorization's types (comma-separated eg: 0,2,3)
 */
export const getSmartlocksAuthsPaginatedResourceQueryTypesSchema = z.string().optional();

export const getSmartlocksAuthsPaginatedResourceStatus200Schema = paginatedResponseSchema;

export const getSmartlocksAuthsPaginatedResourceStatus401Schema = z.unknown();

export const getSmartlocksAuthsPaginatedResourceResponseSchema =
	getSmartlocksAuthsPaginatedResourceStatus200Schema;

export const getSmartlocksAuthsPaginatedResourceErrorSchema =
	getSmartlocksAuthsPaginatedResourceStatus401Schema;

export const getSmartlocksAuthsPaginatedResourceQuerySchema = z.object({
	page: getSmartlocksAuthsPaginatedResourceQueryPageSchema,
	size: getSmartlocksAuthsPaginatedResourceQuerySizeSchema,
	accountUserId: getSmartlocksAuthsPaginatedResourceQueryAccountUserIdSchema,
	types: getSmartlocksAuthsPaginatedResourceQueryTypesSchema,
});

/**
 * Filter for account users
 */
export const getSmartlocksLogsResourceQueryAccountUserIdSchema = z.int().optional();

/**
 * Filter for date (RFC3339)
 */
export const getSmartlocksLogsResourceQueryFromDateSchema = z.string().optional();

/**
 * Filter for date (RFC3339)
 */
export const getSmartlocksLogsResourceQueryToDateSchema = z.string().optional();

/**
 * Filter for action
 */
export const getSmartlocksLogsResourceQueryActionSchema = z.int().optional();

/**
 * Filter for older logs
 */
export const getSmartlocksLogsResourceQueryIdSchema = z.string().optional();

/**
 * Amount of logs (max: 50)
 */
export const getSmartlocksLogsResourceQueryLimitSchema = z.int().optional().default(20);

export const getSmartlocksLogsResourceStatus200Schema = z.array(smartlockLogSchema);

export const getSmartlocksLogsResourceStatus401Schema = z.unknown();

export const getSmartlocksLogsResourceResponseSchema = getSmartlocksLogsResourceStatus200Schema;

export const getSmartlocksLogsResourceErrorSchema = getSmartlocksLogsResourceStatus401Schema;

export const getSmartlocksLogsResourceQuerySchema = z.object({
	accountUserId: getSmartlocksLogsResourceQueryAccountUserIdSchema,
	fromDate: getSmartlocksLogsResourceQueryFromDateSchema,
	toDate: getSmartlocksLogsResourceQueryToDateSchema,
	action: getSmartlocksLogsResourceQueryActionSchema,
	id: getSmartlocksLogsResourceQueryIdSchema,
	limit: getSmartlocksLogsResourceQueryLimitSchema,
});

/**
 * The smartlock ID
 */
export const getSmartlockResourcePathSmartlockIdSchema = z.int();

export const getSmartlockResourceStatus200Schema = smartlockSchema;

export const getSmartlockResourceStatus401Schema = z.unknown();

export const getSmartlockResourceStatus403Schema = z.unknown();

export const getSmartlockResourceStatus404Schema = z.unknown();

export const getSmartlockResourceResponseSchema = getSmartlockResourceStatus200Schema;

export const getSmartlockResourceErrorSchema = z.union([
	getSmartlockResourceStatus401Schema,
	getSmartlockResourceStatus403Schema,
	getSmartlockResourceStatus404Schema,
]);

export const getSmartlockResourcePathSchema = z.object({
	smartlockId: getSmartlockResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockResourcePathSmartlockIdSchema = z.int();

export const postSmartlockResourceStatus204Schema = z.void();

export const postSmartlockResourceStatus400Schema = z.unknown();

export const postSmartlockResourceStatus401Schema = z.unknown();

export const postSmartlockResourceStatus403Schema = z.unknown();

export const postSmartlockResourceResponseSchema = postSmartlockResourceStatus204Schema;

export const postSmartlockResourceErrorSchema = z.union([
	postSmartlockResourceStatus400Schema,
	postSmartlockResourceStatus401Schema,
	postSmartlockResourceStatus403Schema,
]);

/**
 * Smartlock update representation
 */
export const postSmartlockResourceBodySchema = smartlockUpdateSchema;

export const postSmartlockResourcePathSchema = z.object({
	smartlockId: postSmartlockResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const deleteSmartlockResourcePathSmartlockIdSchema = z.int();

export const deleteSmartlockResourceStatus204Schema = z.void();

export const deleteSmartlockResourceStatus400Schema = z.unknown();

export const deleteSmartlockResourceStatus401Schema = z.unknown();

export const deleteSmartlockResourceStatus403Schema = z.unknown();

export const deleteSmartlockResourceResponseSchema = deleteSmartlockResourceStatus204Schema;

export const deleteSmartlockResourceErrorSchema = z.union([
	deleteSmartlockResourceStatus400Schema,
	deleteSmartlockResourceStatus401Schema,
	deleteSmartlockResourceStatus403Schema,
]);

export const deleteSmartlockResourcePathSchema = z.object({
	smartlockId: deleteSmartlockResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockActionResourcePathSmartlockIdSchema = z.string();

export const postSmartlockActionResourceStatus204Schema = z.void();

export const postSmartlockActionResourceStatus400Schema = z.unknown();

export const postSmartlockActionResourceStatus401Schema = z.unknown();

export const postSmartlockActionResourceStatus402Schema = z.unknown();

export const postSmartlockActionResourceResponseSchema = postSmartlockActionResourceStatus204Schema;

export const postSmartlockActionResourceErrorSchema = z.union([
	postSmartlockActionResourceStatus400Schema,
	postSmartlockActionResourceStatus401Schema,
	postSmartlockActionResourceStatus402Schema,
]);

/**
 * Smartlock action representation
 */
export const postSmartlockActionResourceBodySchema = smartlockActionSchema;

export const postSmartlockActionResourcePathSchema = z.object({
	smartlockId: postSmartlockActionResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockActionAdvancedResourcePathSmartlockIdSchema = z.string();

export const postSmartlockActionAdvancedResourceStatus200Schema =
	advancedConfirmationResponseSchema;

export const postSmartlockActionAdvancedResourceStatus400Schema = z.unknown();

export const postSmartlockActionAdvancedResourceStatus402Schema = z.unknown();

export const postSmartlockActionAdvancedResourceStatus409Schema = z.unknown();

export const postSmartlockActionAdvancedResourceStatus426Schema = z.unknown();

export const postSmartlockActionAdvancedResourceResponseSchema =
	postSmartlockActionAdvancedResourceStatus200Schema;

export const postSmartlockActionAdvancedResourceErrorSchema = z.union([
	postSmartlockActionAdvancedResourceStatus400Schema,
	postSmartlockActionAdvancedResourceStatus402Schema,
	postSmartlockActionAdvancedResourceStatus409Schema,
	postSmartlockActionAdvancedResourceStatus426Schema,
]);

/**
 * Smartlock action representation
 */
export const postSmartlockActionAdvancedResourceBodySchema = smartlockActionSchema;

export const postSmartlockActionAdvancedResourcePathSchema = z.object({
	smartlockId: postSmartlockActionAdvancedResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockLockActionResourcePathSmartlockIdSchema = z.string();

export const postSmartlockLockActionResourceStatus204Schema = z.void();

export const postSmartlockLockActionResourceStatus400Schema = z.unknown();

export const postSmartlockLockActionResourceStatus401Schema = z.unknown();

export const postSmartlockLockActionResourceStatus405Schema = z.unknown();

export const postSmartlockLockActionResourceResponseSchema =
	postSmartlockLockActionResourceStatus204Schema;

export const postSmartlockLockActionResourceErrorSchema = z.union([
	postSmartlockLockActionResourceStatus400Schema,
	postSmartlockLockActionResourceStatus401Schema,
	postSmartlockLockActionResourceStatus405Schema,
]);

export const postSmartlockLockActionResourcePathSchema = z.object({
	smartlockId: postSmartlockLockActionResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockLockActionAdvancedResourcePathSmartlockIdSchema = z.string();

export const postSmartlockLockActionAdvancedResourceStatus200Schema =
	advancedConfirmationResponseSchema;

export const postSmartlockLockActionAdvancedResourceStatus400Schema = z.unknown();

export const postSmartlockLockActionAdvancedResourceStatus401Schema = z.unknown();

export const postSmartlockLockActionAdvancedResourceStatus405Schema = z.unknown();

export const postSmartlockLockActionAdvancedResourceResponseSchema =
	postSmartlockLockActionAdvancedResourceStatus200Schema;

export const postSmartlockLockActionAdvancedResourceErrorSchema = z.union([
	postSmartlockLockActionAdvancedResourceStatus400Schema,
	postSmartlockLockActionAdvancedResourceStatus401Schema,
	postSmartlockLockActionAdvancedResourceStatus405Schema,
]);

export const postSmartlockLockActionAdvancedResourcePathSchema = z.object({
	smartlockId: postSmartlockLockActionAdvancedResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockUnlockActionResourcePathSmartlockIdSchema = z.string();

export const postSmartlockUnlockActionResourceStatus204Schema = z.void();

export const postSmartlockUnlockActionResourceStatus400Schema = z.unknown();

export const postSmartlockUnlockActionResourceStatus401Schema = z.unknown();

export const postSmartlockUnlockActionResourceStatus405Schema = z.unknown();

export const postSmartlockUnlockActionResourceResponseSchema =
	postSmartlockUnlockActionResourceStatus204Schema;

export const postSmartlockUnlockActionResourceErrorSchema = z.union([
	postSmartlockUnlockActionResourceStatus400Schema,
	postSmartlockUnlockActionResourceStatus401Schema,
	postSmartlockUnlockActionResourceStatus405Schema,
]);

export const postSmartlockUnlockActionResourcePathSchema = z.object({
	smartlockId: postSmartlockUnlockActionResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockUnlockActionAdvancedResourcePathSmartlockIdSchema = z.string();

export const postSmartlockUnlockActionAdvancedResourceStatus200Schema =
	advancedConfirmationResponseSchema;

export const postSmartlockUnlockActionAdvancedResourceStatus400Schema = z.unknown();

export const postSmartlockUnlockActionAdvancedResourceStatus401Schema = z.unknown();

export const postSmartlockUnlockActionAdvancedResourceStatus405Schema = z.unknown();

export const postSmartlockUnlockActionAdvancedResourceResponseSchema =
	postSmartlockUnlockActionAdvancedResourceStatus200Schema;

export const postSmartlockUnlockActionAdvancedResourceErrorSchema = z.union([
	postSmartlockUnlockActionAdvancedResourceStatus400Schema,
	postSmartlockUnlockActionAdvancedResourceStatus401Schema,
	postSmartlockUnlockActionAdvancedResourceStatus405Schema,
]);

export const postSmartlockUnlockActionAdvancedResourcePathSchema = z.object({
	smartlockId: postSmartlockUnlockActionAdvancedResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockAdminPinResourcePathSmartlockIdSchema = z.int();

export const postSmartlockAdminPinResourceStatus204Schema = z.void();

export const postSmartlockAdminPinResourceStatus400Schema = z.unknown();

export const postSmartlockAdminPinResourceStatus401Schema = z.unknown();

export const postSmartlockAdminPinResourceResponseSchema =
	postSmartlockAdminPinResourceStatus204Schema;

export const postSmartlockAdminPinResourceErrorSchema = z.union([
	postSmartlockAdminPinResourceStatus400Schema,
	postSmartlockAdminPinResourceStatus401Schema,
]);

/**
 * Smartlock admin pin update representation
 */
export const postSmartlockAdminPinResourceBodySchema = smartlockAdminPinUpdateSchema;

export const postSmartlockAdminPinResourcePathSchema = z.object({
	smartlockId: postSmartlockAdminPinResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockAdvancedConfigResourcePathSmartlockIdSchema = z.int();

export const postSmartlockAdvancedConfigResourceStatus204Schema = z.void();

export const postSmartlockAdvancedConfigResourceStatus400Schema = z.unknown();

export const postSmartlockAdvancedConfigResourceStatus401Schema = z.unknown();

export const postSmartlockAdvancedConfigResourceResponseSchema =
	postSmartlockAdvancedConfigResourceStatus204Schema;

export const postSmartlockAdvancedConfigResourceErrorSchema = z.union([
	postSmartlockAdvancedConfigResourceStatus400Schema,
	postSmartlockAdvancedConfigResourceStatus401Schema,
]);

/**
 * Smartlock config update representation
 */
export const postSmartlockAdvancedConfigResourceBodySchema = smartlockAdvancedConfigSchema.omit({
	operationId: true,
	totalDegrees: true,
});

export const postSmartlockAdvancedConfigResourcePathSchema = z.object({
	smartlockId: postSmartlockAdvancedConfigResourcePathSmartlockIdSchema,
});

/**
 * The smartlock (opener) ID
 */
export const postSmartlockOpenerAdvancedConfigResourcePathSmartlockIdSchema = z.int();

export const postSmartlockOpenerAdvancedConfigResourceStatus204Schema = z.void();

export const postSmartlockOpenerAdvancedConfigResourceStatus400Schema = z.unknown();

export const postSmartlockOpenerAdvancedConfigResourceStatus401Schema = z.unknown();

export const postSmartlockOpenerAdvancedConfigResourceResponseSchema =
	postSmartlockOpenerAdvancedConfigResourceStatus204Schema;

export const postSmartlockOpenerAdvancedConfigResourceErrorSchema = z.union([
	postSmartlockOpenerAdvancedConfigResourceStatus400Schema,
	postSmartlockOpenerAdvancedConfigResourceStatus401Schema,
]);

/**
 * Opener advanced config update representation
 */
export const postSmartlockOpenerAdvancedConfigResourceBodySchema =
	smartlockOpenerAdvancedConfigSchema.omit({
		intercomId: true,
		busModeSwitch: true,
		operationId: true,
	});

export const postSmartlockOpenerAdvancedConfigResourcePathSchema = z.object({
	smartlockId: postSmartlockOpenerAdvancedConfigResourcePathSmartlockIdSchema,
});

/**
 * The smartdoor ID
 */
export const postSmartdoorAdvancedConfigResourcePathSmartlockIdSchema = z.int();

export const postSmartdoorAdvancedConfigResourceStatus204Schema = z.void();

export const postSmartdoorAdvancedConfigResourceStatus400Schema = z.unknown();

export const postSmartdoorAdvancedConfigResourceStatus401Schema = z.unknown();

export const postSmartdoorAdvancedConfigResourceResponseSchema =
	postSmartdoorAdvancedConfigResourceStatus204Schema;

export const postSmartdoorAdvancedConfigResourceErrorSchema = z.union([
	postSmartdoorAdvancedConfigResourceStatus400Schema,
	postSmartdoorAdvancedConfigResourceStatus401Schema,
]);

/**
 * Smartdoor advanced config update representation
 */
export const postSmartdoorAdvancedConfigResourceBodySchema =
	smartlockSmartdoorAdvancedConfigSchema.omit({ operationId: true, supportedBatteryTypes: true });

export const postSmartdoorAdvancedConfigResourcePathSchema = z.object({
	smartlockId: postSmartdoorAdvancedConfigResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const getSmartlockAuthsResourcePathSmartlockIdSchema = z.int();

/**
 * Filter for smartlock authorization's types (comma-separated eg: 0,2,3)
 */
export const getSmartlockAuthsResourceQueryTypesSchema = z.string().optional();

/**
 * Indicates if email should be included in the response
 */
export const getSmartlockAuthsResourceQueryIncludeEmailSchema = z.boolean().optional();

export const getSmartlockAuthsResourceStatus200Schema = z.array(smartlockAuthSchema);

export const getSmartlockAuthsResourceStatus401Schema = z.unknown();

export const getSmartlockAuthsResourceStatus403Schema = z.unknown();

export const getSmartlockAuthsResourceResponseSchema = getSmartlockAuthsResourceStatus200Schema;

export const getSmartlockAuthsResourceErrorSchema = z.union([
	getSmartlockAuthsResourceStatus401Schema,
	getSmartlockAuthsResourceStatus403Schema,
]);

export const getSmartlockAuthsResourcePathSchema = z.object({
	smartlockId: getSmartlockAuthsResourcePathSmartlockIdSchema,
});

export const getSmartlockAuthsResourceQuerySchema = z.object({
	types: getSmartlockAuthsResourceQueryTypesSchema,
	includeEmail: getSmartlockAuthsResourceQueryIncludeEmailSchema,
});

/**
 * The smartlock ID
 */
export const putSmartlockAuthsResourcePathSmartlockIdSchema = z.int();

export const putSmartlockAuthsResourceStatus204Schema = z.void();

export const putSmartlockAuthsResourceStatus400Schema = z.unknown();

export const putSmartlockAuthsResourceStatus402Schema = z.unknown();

export const putSmartlockAuthsResourceStatus409Schema = z.unknown();

export const putSmartlockAuthsResourceStatus426Schema = z.unknown();

export const putSmartlockAuthsResourceResponseSchema = putSmartlockAuthsResourceStatus204Schema;

export const putSmartlockAuthsResourceErrorSchema = z.union([
	putSmartlockAuthsResourceStatus400Schema,
	putSmartlockAuthsResourceStatus402Schema,
	putSmartlockAuthsResourceStatus409Schema,
	putSmartlockAuthsResourceStatus426Schema,
]);

/**
 * Smartlock authorization create representation
 */
export const putSmartlockAuthsResourceBodySchema = smartlockAuthCreateSchema;

export const putSmartlockAuthsResourcePathSchema = z.object({
	smartlockId: putSmartlockAuthsResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockAuthWithSharedKeyResourcePathSmartlockIdSchema = z.int();

export const postSmartlockAuthWithSharedKeyResourceStatus200Schema = z.array(smartlockAuthSchema);

export const postSmartlockAuthWithSharedKeyResourceStatus401Schema = z.unknown();

export const postSmartlockAuthWithSharedKeyResourceStatus403Schema = z.unknown();

export const postSmartlockAuthWithSharedKeyResourceStatus404Schema = z.unknown();

export const postSmartlockAuthWithSharedKeyResourceResponseSchema =
	postSmartlockAuthWithSharedKeyResourceStatus200Schema;

export const postSmartlockAuthWithSharedKeyResourceErrorSchema = z.union([
	postSmartlockAuthWithSharedKeyResourceStatus401Schema,
	postSmartlockAuthWithSharedKeyResourceStatus403Schema,
	postSmartlockAuthWithSharedKeyResourceStatus404Schema,
]);

/**
 * Smartlock auth create with shared key
 */
export const postSmartlockAuthWithSharedKeyResourceBodySchema =
	smartlockAuthWithSharedKeyCreateSchema;

export const postSmartlockAuthWithSharedKeyResourcePathSchema = z.object({
	smartlockId: postSmartlockAuthWithSharedKeyResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const getSmartlockAuthResourcePathSmartlockIdSchema = z.int();

/**
 * The smartlock auth unique ID
 */
export const getSmartlockAuthResourcePathIdSchema = z.string();

export const getSmartlockAuthResourceStatus200Schema = smartlockAuthSchema;

export const getSmartlockAuthResourceStatus401Schema = z.unknown();

export const getSmartlockAuthResourceStatus403Schema = z.unknown();

export const getSmartlockAuthResourceResponseSchema = getSmartlockAuthResourceStatus200Schema;

export const getSmartlockAuthResourceErrorSchema = z.union([
	getSmartlockAuthResourceStatus401Schema,
	getSmartlockAuthResourceStatus403Schema,
]);

export const getSmartlockAuthResourcePathSchema = z.object({
	smartlockId: getSmartlockAuthResourcePathSmartlockIdSchema,
	id: getSmartlockAuthResourcePathIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockAuthResourcePathSmartlockIdSchema = z.int();

/**
 * The smartlock authorization unique ID
 */
export const postSmartlockAuthResourcePathIdSchema = z.string();

export const postSmartlockAuthResourceStatus204Schema = z.void();

export const postSmartlockAuthResourceStatus400Schema = z.unknown();

export const postSmartlockAuthResourceStatus401Schema = z.unknown();

export const postSmartlockAuthResourceStatus403Schema = z.unknown();

export const postSmartlockAuthResourceStatus409Schema = z.unknown();

export const postSmartlockAuthResourceStatus423Schema = z.unknown();

export const postSmartlockAuthResourceResponseSchema = postSmartlockAuthResourceStatus204Schema;

export const postSmartlockAuthResourceErrorSchema = z.union([
	postSmartlockAuthResourceStatus400Schema,
	postSmartlockAuthResourceStatus401Schema,
	postSmartlockAuthResourceStatus403Schema,
	postSmartlockAuthResourceStatus409Schema,
	postSmartlockAuthResourceStatus423Schema,
]);

/**
 * Smartlock authorization update representation
 */
export const postSmartlockAuthResourceBodySchema = smartlockAuthUpdateSchema;

export const postSmartlockAuthResourcePathSchema = z.object({
	smartlockId: postSmartlockAuthResourcePathSmartlockIdSchema,
	id: postSmartlockAuthResourcePathIdSchema,
});

/**
 * The smartlock ID
 */
export const deleteSmartlockAuthResourcePathSmartlockIdSchema = z.int();

/**
 * The smartlock authorization unique ID
 */
export const deleteSmartlockAuthResourcePathIdSchema = z.string();

export const deleteSmartlockAuthResourceStatus204Schema = z.void();

export const deleteSmartlockAuthResourceStatus401Schema = z.unknown();

export const deleteSmartlockAuthResourceStatus403Schema = z.unknown();

export const deleteSmartlockAuthResourceStatus423Schema = z.unknown();

export const deleteSmartlockAuthResourceResponseSchema = deleteSmartlockAuthResourceStatus204Schema;

export const deleteSmartlockAuthResourceErrorSchema = z.union([
	deleteSmartlockAuthResourceStatus401Schema,
	deleteSmartlockAuthResourceStatus403Schema,
	deleteSmartlockAuthResourceStatus423Schema,
]);

export const deleteSmartlockAuthResourcePathSchema = z.object({
	smartlockId: deleteSmartlockAuthResourcePathSmartlockIdSchema,
	id: deleteSmartlockAuthResourcePathIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockConfigResourcePathSmartlockIdSchema = z.int();

export const postSmartlockConfigResourceStatus204Schema = z.void();

export const postSmartlockConfigResourceStatus400Schema = z.unknown();

export const postSmartlockConfigResourceStatus401Schema = z.unknown();

export const postSmartlockConfigResourceResponseSchema = postSmartlockConfigResourceStatus204Schema;

export const postSmartlockConfigResourceErrorSchema = z.union([
	postSmartlockConfigResourceStatus400Schema,
	postSmartlockConfigResourceStatus401Schema,
]);

/**
 * Smartlock config update representation
 */
export const postSmartlockConfigResourceBodySchema = smartlockConfigSchema.omit({
	capabilities: true,
	fobPaired: true,
	fobAction1: true,
	fobAction2: true,
	fobAction3: true,
	operatingMode: true,
	keypadPaired: true,
	keypad2Paired: true,
	homekitState: true,
	matterState: true,
	deviceType: true,
	wifiEnabled: true,
	operationId: true,
	productVariant: true,
});

export const postSmartlockConfigResourcePathSchema = z.object({
	smartlockId: postSmartlockConfigResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const getSmartlockLogsResourcePathSmartlockIdSchema = z.int();

/**
 * Filter for auths
 */
export const getSmartlockLogsResourceQueryAuthIdSchema = z.string().optional();

/**
 * Filter for account users
 */
export const getSmartlockLogsResourceQueryAccountUserIdSchema = z.int().optional();

/**
 * Filter for date (RFC3339)
 */
export const getSmartlockLogsResourceQueryFromDateSchema = z.string().optional();

/**
 * Filter for date (RFC3339)
 */
export const getSmartlockLogsResourceQueryToDateSchema = z.string().optional();

/**
 * Filter for action
 */
export const getSmartlockLogsResourceQueryActionSchema = z.int().optional();

/**
 * Filter for older logs
 */
export const getSmartlockLogsResourceQueryIdSchema = z.string().optional();

/**
 * Amount of logs (max: 50)
 */
export const getSmartlockLogsResourceQueryLimitSchema = z.int().optional().default(20);

export const getSmartlockLogsResourceStatus200Schema = z.array(smartlockLogSchema);

export const getSmartlockLogsResourceStatus401Schema = z.unknown();

export const getSmartlockLogsResourceResponseSchema = getSmartlockLogsResourceStatus200Schema;

export const getSmartlockLogsResourceErrorSchema = getSmartlockLogsResourceStatus401Schema;

export const getSmartlockLogsResourcePathSchema = z.object({
	smartlockId: getSmartlockLogsResourcePathSmartlockIdSchema,
});

export const getSmartlockLogsResourceQuerySchema = z.object({
	authId: getSmartlockLogsResourceQueryAuthIdSchema,
	accountUserId: getSmartlockLogsResourceQueryAccountUserIdSchema,
	fromDate: getSmartlockLogsResourceQueryFromDateSchema,
	toDate: getSmartlockLogsResourceQueryToDateSchema,
	action: getSmartlockLogsResourceQueryActionSchema,
	id: getSmartlockLogsResourceQueryIdSchema,
	limit: getSmartlockLogsResourceQueryLimitSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockSyncResourcePathSmartlockIdSchema = z.string();

export const postSmartlockSyncResourceStatus204Schema = z.void();

export const postSmartlockSyncResourceStatus400Schema = z.unknown();

export const postSmartlockSyncResourceStatus401Schema = z.unknown();

export const postSmartlockSyncResourceResponseSchema = postSmartlockSyncResourceStatus204Schema;

export const postSmartlockSyncResourceErrorSchema = z.union([
	postSmartlockSyncResourceStatus400Schema,
	postSmartlockSyncResourceStatus401Schema,
]);

export const postSmartlockSyncResourcePathSchema = z.object({
	smartlockId: postSmartlockSyncResourcePathSmartlockIdSchema,
});

/**
 * The smartlock ID
 */
export const postSmartlockWebConfigResourcePathSmartlockIdSchema = z.int();

export const postSmartlockWebConfigResourceStatus204Schema = z.void();

export const postSmartlockWebConfigResourceStatus400Schema = z.unknown();

export const postSmartlockWebConfigResourceStatus401Schema = z.unknown();

export const postSmartlockWebConfigResourceResponseSchema =
	postSmartlockWebConfigResourceStatus204Schema;

export const postSmartlockWebConfigResourceErrorSchema = z.union([
	postSmartlockWebConfigResourceStatus400Schema,
	postSmartlockWebConfigResourceStatus401Schema,
]);

/**
 * Smartlock web config update representation
 */
export const postSmartlockWebConfigResourceBodySchema = smartlockWebConfigSchema;

export const postSmartlockWebConfigResourcePathSchema = z.object({
	smartlockId: postSmartlockWebConfigResourcePathSmartlockIdSchema,
});
