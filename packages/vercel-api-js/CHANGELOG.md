# vercel-api-js

## 2.59.0

### Minor Changes

- 55a1ad2: Added the 'organization-admin-grant' option to the userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum enums.
- 55a1ad2: Updated the entrypoint and root properties to be optional in several deployment-related types and added the optional image and proxy properties for services.
- 55a1ad2: Added 500 status error responses to the listOrganizations, createProjectTransferRequest, and joinTeam endpoints.
- 55a1ad2: Added the requiresAuthentication field to the Organization type and individual items in the organizations array in listOrganizations response.
- 55a1ad2: Expanded the organizations array elements in the listOrganizations response with more fields such as avatar, createdAt, slug, teamCount, teamId, updatedAt, and userRole.

### Patch Changes

- 55a1ad2: Revised descriptions for deployment state and readySubstate fields to clarify when production traffic is served and the meaning of substate values.
- 55a1ad2: Clarified the meaning of the framework property for CreateProjectBody and UpdateProjectBody types.
- 55a1ad2: Expanded description of branch and SHA filters in the GetDeploymentsQuery type to specify all matched fields.
- 55a1ad2: Extended deployment query filters to allow filtering by meta-<key>=<value> in the getDeploymentFileContents endpoint.

## 2.58.0

### Minor Changes

- 31867da: Added several new event types to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum for project transfer requests and cancellations.
- 31867da: Expanded the UserEvent type with new union variants including new deliveryMode enums and related fields.
- 31867da: Added new enums and types for user event payload delivery modes: userEventPayloadDeliveryModeEnum, userEventPayloadDeliveryModeEnum2, and userEventPayloadDeliveryModeEnum3, along with their respective Key types.
- 31867da: [BREAKING] Renamed userEventPayloadActorTypeEnum11 and userEventPayloadActorTypeEnum16 and their Key types to userEventPayloadActorTypeEnum12 and userEventPayloadActorTypeEnum17 respectively.

### Patch Changes

- 31867da: Added optional botCategory, botName, and botStatus fields to AggregatePageviewsStatus200 and AggregateEventsStatus200 types.

## 2.57.2

### Patch Changes

- c9cd9ef: Added a new field 'code' to the CreateProjectTransferRequestStatus200 response type containing a code that can be used to accept the project transfer request.

## 2.57.1

### Patch Changes

- 1875f66: Added a 503 error response type to the listSessionSnapshots operation.
- 1875f66: Clarified that the creator ID descriptions in Edge Config response types now refer to the principal instead of the user.
- 1875f66: Added the optional doNotInheritDefaultAppManagedRules property to multiple response and request types to indicate if requests to a microfrontend skip default managed rulesets.

## 2.57.0

### Minor Changes

- 77034a2: [BREAKING] Updated types referencing the changed enums to use new enum names and key types across multiple API response and body types (e.g., UpdateFlagBody.type now uses TypeEnum73Key instead of TypeEnum77Key).
- 77034a2: [BREAKING] Renamed several exported enum constants and their associated key types (e.g., from typeEnum10 to typeEnum9 and TypeEnum10Key to TypeEnum9Key).

## 2.56.0

### Minor Changes

- 7136b9c: The values for userEventPayloadActionEnum3 have been changed from 'added' and 'rotated' to 'created' and 'updated'.
- 5a60a95: [BREAKING] Removed multiple 'pricingPlan' and 'webhookNotified' fields typed with the BudgetPricingPlan-related enum keys from UserEvent.
- 7136b9c: [BREAKING] Several userEventPayloadActionEnum types have been renamed or replaced, affecting the associated type keys (e.g., userEventPayloadActionEnum5 -> userEventPayloadActionEnum6).
- 7136b9c: The UserEvent type now includes additional fields: id, name, projectId, projectName, and slug.
- 7136b9c: New enum values were added for userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum to include flags-layer-created, flags-layer-deleted, and flags-layer-updated.
- 7136b9c: A new userEventPayloadActionEnum4 and key type were added, supporting 'added', 'deleted', and 'rotated' values.
- 7136b9c: The AuthUser type now includes four new optional properties for messageboard-related platform resource limits.
- 5a60a95: [BREAKING] Removed the BudgetPricingPlan-related enums and their associated types from exports.

### Patch Changes

- 5a60a95: Added 'read:vercel-ci' to userEventPayloadPermissionsEnum and related enums.
- 7136b9c: The deleteEdgeConfigTokens operation is now deprecated in favor of GET /v1/global-config/:edgeConfigId/token with the x-vercel-global-config-token header.
- 7136b9c: Descriptions for several billing and invoice operations were updated to remove authorization details from the documentation.
- 7136b9c: The possible maximum value for CreateFlagBody and UpdateFlagBody was increased from 100,000 to 2,147,483,647.

## 2.55.0

### Minor Changes

- f5a3c3a: Added new enum aiGatewayVirtualModelConfigModelsEffortEnum and type AiGatewayVirtualModelConfigModelsEffortEnumKey for AI Gateway model configuration effort levels.
- f5a3c3a: [BREAKING] Removed '14cpu-28gb' as a possible value from all *BuildMachineTypeEnum enums and added 'elastic' as a new possible value.

### Patch Changes

- f5a3c3a: Added additional JSDoc descriptions to various resource config types indicating support for 'elastic' buildMachineType.
- f5a3c3a: Added 'intelligence' selector to aiGatewayVirtualModelConfigSelectorEnum and the corresponding option bag to AiGatewayVirtualModelConfig type.
- f5a3c3a: Added optional 'autoRouterDefaultVersion', 'effort', and 'intelligence' fields to AiGatewayVirtualModelConfig type.

## 2.54.0

### Minor Changes

- ee4d369: [BREAKING] Changed CreateSdkKeyBody.sdkKeyType to accept only the value 'server'.
- ee4d369: Added the new lookupEdgeConfigToken operation to look up a Global Config token by its value.

### Patch Changes

- ee4d369: Documented that endpoint and header values of a drain connected to a Marketplace store are masked for certain operations.
- ee4d369: Added the 'overrideLockout' field to PutOrganizationTeamDsyncBody, PutOrganizationDsyncGroupBody, and DeleteOrganizationDsyncGroupQuery to allow changes that would otherwise cause organization lockout.
- ee4d369: Added possible 409 and 412 error responses to PutOrganizationTeamDsync, and 409 to PutOrganizationDsyncGroup and DeleteOrganizationDsyncGroup.
- ee4d369: Documented that on update, an empty string removes the OAuth client secret for ConnectConnectorCreateData and ConnectConnectorUpdateData.
- ee4d369: Added the AcceptProjectTransferRequestStatus402 error code response to AcceptProjectTransferRequest.
- ee4d369: Added 'contacts' field to GetAccountInfoStatus200 response with integration or account contacts.

## 2.53.0

### Minor Changes

- 8290963: Added new enum value 'sandbox-processes-updated' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- 8290963: [BREAKING] Removed cmpEnum3, CmpEnum3Key, typeEnum70, TypeEnum70Key, createFlagStatus201KindEnum, CreateFlagStatus201KindEnumKey, createFlagStatus201StateEnum, CreateFlagStatus201StateEnumKey, createFlagStatus201VariantsValue, CreateFlagStatus201VariantsValueKey, CreateFlagStatus201, CreateFlagStatus400, CreateFlagStatus401, CreateFlagStatus402, CreateFlagStatus403, CreateFlagStatus404, CreateFlagStatus409, CreateFlagStatus410, createFlagRequestKindEnum, CreateFlagRequestKindEnumKey, typeEnum60, TypeEnum60Key, cmpEnum5, CmpEnum5Key, typeEnum88, TypeEnum88Key, updateFlagStatus200KindEnum, UpdateFlagStatus200KindEnumKey, updateFlagStatus200StateEnum, UpdateFlagStatus200StateEnumKey, updateFlagStatus200VariantsValue, UpdateFlagStatus200VariantsValueKey, UpdateFlagStatus200, UpdateFlagStatus304, UpdateFlagStatus400, UpdateFlagStatus401, UpdateFlagStatus402, UpdateFlagStatus403, UpdateFlagStatus404, UpdateFlagStatus409, UpdateFlagStatus410, typeEnum78, TypeEnum78Key, cmpEnum6, CmpEnum6Key, typeEnum105, TypeEnum105Key, typeEnum128, TypeEnum128Key, typeEnum130, TypeEnum130Key, typeEnum132, TypeEnum132Key, typeEnum134, TypeEnum134Key, typeEnum136, TypeEnum136Key, typeEnum138, TypeEnum138Key, typeEnum140, TypeEnum140Key, typeEnum142, TypeEnum142Key, typeEnum144, TypeEnum144Key, typeEnum146, TypeEnum146Key and related types and replaced them with new enums and types.
- 8290963: Added a new enum userEventPayloadProcessesEnum and corresponding type UserEventPayloadProcessesEnumKey for sandbox process updates.
- 8290963: Added new enum value 'auto-paused-delivery-errors' to getAllLogDrainsStatus200DrainsDisabledReasonEnum and related enums.
- 8290963: [BREAKING] Replaced CreateFlagBody, UpdateFlagBody and several related enums and types to use new enums and types for environment configuration, variants, rules, and conditions in the feature flag API.
- 8290963: Added new field 'processes' to UserEvent type for sandbox process updates.

### Patch Changes

- 8290963: Improved documentation for createSandboxesSessionsBySessionIdSnapshotV2 by specifying the source sandbox's access policy requirements.

## 2.52.0

### Minor Changes

- 4b6805c: Added 409 Conflict response types to putProjectDaemonInstances and deleteConfigurableLogDrain operations.
- 4b6805c: [BREAKING] The minimum value for session expiration lead times in CreateSandboxes, UpdateSandbox, and related types was reduced from 120000 ms (2 minutes) to 60000 ms (1 minute), and default descriptions updated accordingly.
- 4b6805c: The listAuthTokens operation now accepts query parameters for filtering tokens by kind and status.

### Patch Changes

- 4b6805c: Added several new enum types and fields related to AI Gateway budget, user events, and token kinds including appliesTo, various actorType enums, and to fields.
- 4b6805c: Improved the type definitions for AuthToken, allowing kind field and supporting new values such as access-token, app, other, and sign-in-session.

## 2.51.0

### Minor Changes

- e10c1ec: Added new user event type 'sandbox-ai-gateway-credentials-configured' to the userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- e10c1ec: Added support for a new 'sandbox-ai-gateway-credentials-configured' event in the UserEvent type with projectId and sandboxId fields.

### Patch Changes

- e10c1ec: Updated documentation for listBillingCharges to clarify permission requirements for Pro subscription and AI Gateway credit purchases.

## 2.50.0

### Minor Changes

- 1aa46fc: Added support for 'app' as a scope type for AI Gateway budgets across related endpoints, request bodies, and enums.
- 1aa46fc: Added the optional 'appId' field for requests when the scope type is 'app' in upsert and archive AI Gateway budget operations.

### Patch Changes

- 1aa46fc: Clarified entity id descriptions in AiGatewayBudget for user and app scopes to use the corresponding quota entity id formats.
- 1aa46fc: Added optional 'app' field to AiGatewayBudgetList, present when an app row is default-covered.

## 2.49.0

### Minor Changes

- 53a2ff2: UpsertAiGatewayBudgetBody now supports mutually exclusive 'limitAmount' and new 'increaseBy' fields, both optional.

### Patch Changes

- 53a2ff2: Improved listAiGatewayBudgets operation description to clarify usage of 'limitAmount' or new 'increaseBy'.
- 53a2ff2: Expanded UserEvent type to support organization admin invite revoked and removed events with organizationId, organizationSlug, and targetUser fields.
- 53a2ff2: Added new event types 'organization-admin-invite-revoked' and 'organization-admin-removed' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.

## 2.48.0

### Minor Changes

- 21dc0c2: [BREAKING] Remove operations no longer in the vercel-api-js OpenAPI spec: `listContractCommitments`.
- 21dc0c2: [BREAKING] Removed the listContractCommitments operation and all related types and references.

### Patch Changes

- 21dc0c2: Added new user event types 'ai-gateway-inference-hooks-previous-signing-secret-retired' and 'sandbox-expiry-notification-lead-time-updated' to userEventTypeEnum and related enums.
- 21dc0c2: Added the expiryNotificationLeadTime property to the NamedSandbox type and related request/response bodies for sandbox operations.
- 21dc0c2: Added the ssoIdFingerprint property to Team, TeamLimited, GetTeamMembersStatus200, RequestAccessToTeamStatus200, and GetTeamAccessRequestStatus200 types.
- 21dc0c2: Added the 'sandbox.session.expiring' event to webhook event enums.
- 21dc0c2: Added new properties including `previousSecretGracePeriodHours`, `isAuthor`, `ssoIdFingerprint`, and `rebind` to the UserEvent type.

## 2.47.0

### Minor Changes

- 2ce1d77: Added new operation signFlagOverrides to sign flag overrides for the vercel-flag-overrides cookie.
- 2ce1d77: [BREAKING] The AddOrganizationTeamBody type now requires the billingPlan property to be set explicitly when linking an existing team.

## 2.46.1

### Patch Changes

- 60c5834: Added 'sandbox.session.started' and 'sandbox.session.stopped' events to createWebhookStatus200EventsEnum, createWebhookRequestEventsEnum, getWebhooksStatus200EventsEnum, getWebhooksStatus200EventsEnum2, and getWebhookStatus200EventsEnum enums.
- 60c5834: Added 'app' as a value to the userEventPayloadScopeTypeEnum and userEventPayloadScopeTypeEnum2 enums.
- 60c5834: Added sessionStopReasonEnum with possible reasons a sandbox session stops, and added SessionStopReasonEnumKey type.
- 60c5834: Added optional 'appId' and 'appName' fields to the UserEvent type.
- 60c5834: Added optional 'stopReason' field to the Session type to describe why a sandbox stopped.

## 2.46.0

### Minor Changes

- 4200e7c: [BREAKING] The UserEvent type fields were replaced with an optional 'filters' object containing alertGroupId, projectIds, and types fields.
- 4200e7c: [BREAKING] The event type 'project-rolling-release-suggested-actions-generated' was removed from userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.

## 2.45.1

### Patch Changes

- f349c7f: Added 'read:deployment-check' to various userEventPayload permissions enums.

## 2.45.0

### Minor Changes

- 07a9119: Added new event types 'ai-agent-usage-billing-consent', 'ai-gateway-inference-hooks-headers-cleared', 'ai-gateway-inference-hooks-headers-updated', and 'ai-verification' to userEventTypeEnum and related enums.
- 07a9119: Added new event values for 'page-integrity' events to webhook-related enums.
- 07a9119: Expanded UserEvent type to include new union types with headerNames, billingConsent, next, and previous properties.
- 07a9119: Added new enum types userEventPayloadNextRepositoryScopeEnum2 and userEventPayloadPreviousRepositoryScopeEnum2 and their associated type keys.

## 2.44.0

### Minor Changes

- c69cd07: Added deleteOrganizationDsyncGroup operation to delete a specific Directory Sync group configuration from an organization.
- c69cd07: Added new types related to Directory Sync group assignments and their roles.
- c69cd07: Added listOrganizationDsyncGroups operation to list groups in an organization's Identity Provider directory with their Directory Sync group configuration.
- c69cd07: Added putOrganizationDsyncGroup operation to create or replace a Directory Sync group configuration for an organization.
- c69cd07: Added getOrganizationDsyncGroup operation to retrieve a group from the organization's Identity Provider directory along with its Directory Sync group configuration.
- c69cd07: Added putOrganizationTeamDsync operation to update an organization's team Directory Sync mode.

### Patch Changes

- c69cd07: Expanded the user event types to include alert-group-detected, alert-group-investigation-completed, alert-group-published, and alert-resolved.
- c69cd07: Updated the getVercelCiTaskLogs operation to include setup logs when matching lines are found and clarified the response behavior.
- c69cd07: Added new enums and types for event destinations unavailability and various alert events.

## 2.43.2

### Patch Changes

- 162fa22: The 'enabled' field in UpdateFlagSettingsBody is now optional.

## 2.43.1

### Patch Changes

- 58a34a8: Added optional 'enableMessageboardPrivateBoards' and 'messageboardBoards' fields to AuthUser with descriptive comments.
- 58a34a8: Marked the 'name' field of UserEvent as optional and provided a descriptive comment.

## 2.43.0

### Minor Changes

- 514f9b2: Added a 404 response type to getTeams API operation.
- 514f9b2: Added new user event types and updated the UserEvent type with additional fields for finer-grained event modeling.
- 514f9b2: [BREAKING] Replaced the scheduleFunction property with schedulesEntrypoint and schedulesModule in deployment status types to distinguish JavaScript/TypeScript and Python schedule support.

### Patch Changes

- 514f9b2: Updated the description of the patchTeam function to clarify app-principal token requirements and behavior.
- 514f9b2: Added a new enum value 'integrations' to various KMS issuer discovery layout enums.
- 514f9b2: Added perimeter and perimeterLink fields to multiple project and microfrontends status types to provide authorized operation details when using checkPermissions.
- 514f9b2: Added the uninstallNeeded field to ConnectConnectorUpdateResult to indicate when app reinstallation is required for scope removal.

## 2.42.1

### Patch Changes

- ba944e2: Broadened the regex pattern for several path and request body types to allow underscores as well as hyphens.
- ba944e2: Added 'artifact' as a possible value to vcrImageListItemKindEnum, vcrTagKindEnum, and vcrImageDetailKindEnum types.

## 2.42.0

### Minor Changes

- bd562a2: [BREAKING] Removed enums and fields related to project rolling release gate actions and structure from various status response types, affecting types like GetMicrofrontendsInGroupStatus200, GetProjectsStatus200, CreateProjectStatus200, GetProjectStatus200, UpdateProjectStatus200, UploadProjectAvatarStatus200, and DeleteProjectAvatarStatus200.
- bd562a2: Added required and optional body parameter types to createAiGatewayVirtualModelConfig, updateAiGatewayVirtualModelConfig, updateAiGatewayVirtualModelConfigBySlug, createAiGatewayRule, and updateAiGatewayRule operations, requiring specific bodies for these requests.

### Patch Changes

- bd562a2: Added several enum and request body types for Ai Gateway virtual model config endpoints, improving type safety and flexibility for provider configuration, sorting, features, caching, and region pinning.
- bd562a2: Added CreateAiGatewayRuleBody and UpdateAiGatewayRuleBody types with stricter fields for rule definition and update, enhancing type safety.
- bd562a2: Expanded UserEvent type to include new event shapes with closeReason, sessionKind, surface, and more precise event context fields.
- bd562a2: Added enumeration and types for user event payload close reasons, event types, and target kinds to improve event data expressiveness.

## 2.41.0

### Minor Changes

- 312d80b: [BREAKING] The RunSessionCommandResponses 'data' type changed from RunSessionCommandStatus200XNdjson to ReadableStream<Uint8Array>.
- 312d80b: [BREAKING] Some response types, such as GetSessionCommandLogsStatus200, changed from 'unknown' to 'string'.
- 312d80b: [BREAKING] Several API option types (e.g., CreateProjectOptions, CreateNetworkOptions, etc.) now accept 'body' as optional instead of required.
- 312d80b: [BREAKING] Several enum and key type exports in UserEvent and project related types were removed or renamed (e.g., userEventPayloadModeEnum3Key, userEventPayloadModeEnum2, etc.), and new enums were added for various status and tier types.
- 312d80b: [BREAKING] The UserEvent type was changed from a single type with intersection to a union of different shapes, changing the composition and possible structure of user event payloads.

### Patch Changes

- 312d80b: Added new event type enums and keys for AI Gateway and Connect events.
- 312d80b: Added 'claude' as a possible value to multiple enum types related to providers and origins.
- 312d80b: Improved documentation for 'listSessionCommands' and 'writeSessionCommandStdin' operations, clarifying the Accept header for CBOR sequence streaming.
- 312d80b: Allowed certain fields (like UpdateIntegrationDeploymentActionBody, ImportResourceBody, UpdateResourceBody) to have null as a possible element in string[], instead of just string | number | boolean.
- 312d80b: Several output types now use dedicated enum keys (e.g., tier enums for project status response types) instead of hardcoded string values like 'priority'.

## 2.40.0

### Minor Changes

- 88b49c2: [BREAKING] The DELETE /v2/sandboxes/drives/{name} endpoint is replaced with DELETE /v2/sandboxes/drives/{nameOrId}, which now requires 'nameOrId' in the path instead of 'name'.
- 88b49c2: [BREAKING] The POST /v1/drives/{name} and POST /v2/sandboxes/drives/{name} endpoints are now correctly mapped to getOrCreateDriveV1 and getOrCreateDrive, restoring the 'get or create' semantics by name.
- 88b49c2: [BREAKING] The DELETE /v1/drives/{name} endpoint is replaced with DELETE /v1/drives/{nameOrId}, which now requires 'nameOrId' in the path instead of 'name'.

### Patch Changes

- 88b49c2: Corrected the operation descriptions and deprecation notices for getOrCreateDrive and deleteDrive to reference the new endpoints.
- 88b49c2: Updated types to reflect that the DELETE operations now accept 'nameOrId' as path parameter instead of 'name'.

## 2.39.0

### Minor Changes

- 5c9dd64: [BREAKING] Renamed userEventPayloadBudgetScopeEnum2 to userEventPayloadBudgetScopeEnum3 and changed all related type exports and fields accordingly.
- 5c9dd64: Added the userEventPayloadBudgetScopeEnum enum and its corresponding UserEventPayloadBudgetScopeEnumKey type export.
- 5c9dd64: [BREAKING] Renamed userEventPayloadBudgetScopeEnum3 to userEventPayloadBudgetScopeEnum4 and changed all related type exports and fields accordingly.

### Patch Changes

- 5c9dd64: Added the optional budgetId and budgetScope fields to the UserEvent type.

## 2.38.0

### Minor Changes

- 1604bb2: Added enums and types for user event payload access levels and their corresponding keys.
- 1604bb2: Extended the UserEvent type with new payload structures for user access and limit changes, including userId and userName fields.
- 1604bb2: Added new event types 'v0-shared-pool-credit-limit-default-updated' and 'v0-shared-pool-credit-limit-updated' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.

## 2.37.2

### Patch Changes

- ae4c17e: Added new user event types: organization-domain-verification-created, organization-domain-verification-deleted, organization-domain-verification-verified, and user-landing-page-updated.
- ae4c17e: Added projectFlagsOverride and projectFlagsOverrideProduction fields to multiple project-related status types, providing requested and authorized operations when checkPermissions is used.
- ae4c17e: Expanded permissions enums for user event payloads to include connect-any-user-token, connect-app-token, and project-flags-overrides permissions.
- ae4c17e: The getConnectorToken and createConnectorAuthorizationRequest operations now accept a Partial query parameter object with improved typing for query parameters.
- ae4c17e: Added the privateLinks field to the Network type, representing the number of PrivateLink endpoints in the network.
- ae4c17e: Updated the OrganizationTeamListItem and ListOrganizationTeamsQuery types to clarify that member counts now include organization Directory Sync grants and may exclude suppressed memberships.

## 2.37.1

### Patch Changes

- 8369806: Added fields 'totalFailedDeliveries', 'totalRetriedDeliveries', and 'totalSuccessfulDeliveries' to log drain status response types for more granular delivery statistics.
- 8369806: Added the optional field 'organizationScope' to the UserEvent type to indicate organization-scoped tokens.
- 8369806: Clarified the 'withDeliveryStats' parameter description in GetDrainQuery to specify it is ignored for teams without delivery metrics.

## 2.37.0

### Minor Changes

- 1cc2617: Added membershipSource field and associated enum types to GetTeamMembersStatus200 to indicate the source of team member permissions.
- 1cc2617: Added rollbackInfo parameter to the GetProjectQuery type to conditionally include promote or rollback request status in project responses.
- 1cc2617: Added support for customEnvironmentId parameter to the putProjectDaemonInstances and restartProjectDaemonInstance operations for targeting custom environments.

### Patch Changes

- 1cc2617: Added detailed descriptions and clarifications about organization-directory-managed teams to the joinTeam and updateTeamMember operations.
- 1cc2617: Added awaiting_admission as a possible status value to several Vercel CI invocation status types and enums.
- 1cc2617: Clarified OAuth client secret handling in ConnectConnectorCreateData and ConnectConnectorUpdateData when the authorization server is changed.
- 1cc2617: Added last promote or rollback request status fields to project status response types for richer status feedback.

## 2.36.0

### Minor Changes

- 7f3372f: Added new teamDirectorySyncSourceEnum and teamLimitedDirectorySyncSourceEnum with related types for Team and TeamLimited, and added directorySyncSource and directorySyncType fields.
- 7f3372f: [BREAKING] Removed GetConfigurationStatus200DisabledReasonEnum3Key, GetConfigurationStatus200InstallationTypeEnum3Key, GetConfigurationStatus200SourceEnum3Key, GetConfigurationStatus200StatusEnum3Key and corresponding const enums.
- 7f3372f: [BREAKING] Changed the UserEvent type to include a new signature for enabled field.
- 7f3372f: [BREAKING] Changed GetConfigurationStatus200 type and removed several configuration-related metadata fields.

### Patch Changes

- 7f3372f: Expanded BuyCreditsStatus200 options to support transition policies for billing cycle and destination plan with quantities.
- 7f3372f: Added new 'ai-gateway-member-budget-changes' event type to user event and list event type enums.
- 7f3372f: Added new aliases status enum and type for ListPromoteAliasesStatus200 with updated status detail.
- 7f3372f: Added aiGatewayBudgetOwnedBySelf field to project and microfrontend related status types for permission reporting.
- 7f3372f: Improved delivery health status descriptions on log drain types to clarify counting on finished deliveries and retries.
- 7f3372f: Added 'none' value to user event project and repository scope enums.

## 2.35.0

### Minor Changes

- e564f2b: Added new event type names to listEventTypeNameEnum and listEventTypeReplacedByEnum for messageboard-related events.
- e564f2b: Added new fields and shapes to the UserEvent type, including grantId and additional board/project-related structures.
- e564f2b: Added new user event types: messageboard-grant-created, messageboard-grant-revoked, messageboard-grant-updated, messageboard-private-grant-created, messageboard-private-grant-revoked, messageboard-private-grant-updated, and messageboard-project-created.

## 2.34.0

### Minor Changes

- a976b47: Added query parameter types ReplaceDomainsByDomainRecordsQuery and GetDomainsRecordsByRecordIdQuery for replaceDomainsByDomainRecords and getDomainsRecordsByRecordId operations, and updated query param handling to accept partials of these types instead of raw records.

### Patch Changes

- a976b47: Added a new variant for UserEvent type, supporting flag override events with environment, expiresIn, flags, projectId, projectIds, and optional projectName.
- a976b47: Added the orphanSsoTeam optional field to the AuthUser type to support additional SSO team context.
- a976b47: Added support for 'flags-overrides-signed' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- a976b47: Added organizationAdmin and organizationMember fields to several *Status200 response types, reflecting authorized operations when checkPermissions is used.

## 2.33.1

### Patch Changes

- 0f5e46e: Added 'read-write:desktop-device' to userEventPayloadPermissionsEnum and userEventPayloadNextPermissionsEnum.
- 0f5e46e: Added 'ai-gateway-system-credential-fallback-opt-out-toggled' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- 0f5e46e: Added optional 'desktopDevice' array field to multiple project and microfrontend status types to indicate authorized operations when permissions are checked.

## 2.33.0

### Minor Changes

- a13add1: Added new endpoints for drive management: list, get, create or get, delete, and fork drives via /v1/drives API.
- a13add1: Deprecated previous sandbox drive endpoints in favor of new /v1/drives endpoints.
- a13add1: Added new Drive type and related query, response and request types for the new drives endpoints.

### Patch Changes

- a13add1: Added 409 response status to getDomainVerificationRecord, claimDomainOwnership, and acceptProjectTransferRequest endpoints.
- a13add1: Added expiresAt field to the response for getDomainVerificationRecord providing domain TXT record expiration.
- a13add1: Enhanced descriptions for some team and domain endpoints to clarify ownership and directory access behaviors.

## 2.32.0

### Minor Changes

- 452d9d5: Added 'sandbox-npm-credentials-configured' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- 452d9d5: Added a new event shape with 'projectId' and 'sandboxId' fields to the UserEvent type.

### Patch Changes

- 452d9d5: Updated descriptions in the Network type to clarify that Hosted Zones are now customer-managed and added a new description for customer-managed AWS VPC Peering Connections.
- 452d9d5: Added optional 'kmsKeyId' field to multiple drain-related types and request bodies (GetAllLogDrainsStatus200, CreateDrainStatus200, CreateDrainBody, GetDrainsStatus200, GetDrainStatus200, UpdateDrainStatus200, UpdateDrainBody, and TestDrainBody).

## 2.31.0

### Minor Changes

- 33dafb4: [BREAKING] Removed the exported constant 'teamDisableHardAutoBlocks' and the type 'TeamDisableHardAutoBlocksKey'.
- 33dafb4: [BREAKING] The 'disableHardAutoBlocks' property in the 'Team' type can no longer use the 'TeamDisableHardAutoBlocksKey' type, and is now limited to number only (or is possibly removed).

### Patch Changes

- 33dafb4: Changed the type of certain query parameters in 'GetSecurityFirewallEventsQuery' from 'number' to 'integer' and added '@minimum 0' validation.
- 33dafb4: Added '@minimum 0' validation to parameters in 'GetSecurityFirewallEventsSummaryQuery'.
- 33dafb4: Added the 'buildTarget' field to the types 'GetDeploymentStatus200', 'CreateDeploymentStatus200', and 'CancelDeploymentStatus200'.

## 2.30.0

### Minor Changes

- 2d1ef73: Added the RemoveTeamMemberStatus409 error response for the removeTeamMember operation.

### Patch Changes

- 2d1ef73: The joinTeam operation now refuses updates that would leave the organization without an admin, as documented in its description.
- 2d1ef73: Added awaiting_approval as a new status for several Vercel CI invocation status types and enums.
- 2d1ef73: Added new allowed enum values for several environment, compression, and aggregation-related fields to use specific union types instead of plain strings.
- 2d1ef73: The updateTeamMember operation now refuses removals or leaves that would leave the organization without an admin, as documented in its description.

## 2.29.0

### Minor Changes

- 86dedd9: Added 'drive-created', 'drive-deleted', 'drive-snapshot-created', and 'drive-snapshot-deleted' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- 86dedd9: [BREAKING] The UserEvent type was refactored, changing its discriminated union structure for drive and drive snapshot events.

### Patch Changes

- 86dedd9: Clarified description for runSessionCommand and related types to specify how the 'wait' parameter affects command exitCode retrieval.

## 2.28.2

### Patch Changes

- f5be088: Added optional tokenSetKey field to CreateIntegrationStoreDirectStatus200 response type.

## 2.28.1

### Patch Changes

- 7abdcb1: Added 'ai-gateway-headquarters-updated' and 'integration-access-token-settings-updated' to userEventTypeEnum and listEventTypeNameEnum.
- 7abdcb1: Expanded UserEvent type with new event variants for AI gateway headquarters updates and integration access token settings.
- 7abdcb1: Added support for HTTP 429 responses in updateProjectDomain, addProjectDomain, and moveProjectDomain operations.

## 2.28.0

### Minor Changes

- 57e1442: [BREAKING] Changed the type of action fields in various status types to new ActionEnumNKey types, and made them nullable or optional in several types.
- 57e1442: Added userEventPayloadUpdatedFieldsEnum and its type, UserEventPayloadUpdatedFieldsEnumKey.
- 57e1442: [BREAKING] Renamed and versioned all ActionEnumNKey types and actionEnumN constants, affecting types using these enums.

### Patch Changes

- 57e1442: Expanded userEventTypeEnum and listEventTypeNameEnum with new schedule event types.
- 57e1442: Added listEventTypeReplacedByEnum with new schedule event types.
- 57e1442: Extended UserEvent type with new union variants including updatedFields property.
- 57e1442: Added documentation and updated allowed values on CreateProjectCheckBody and UpdateProjectCheckBody types.

## 2.27.0

### Minor Changes

- bf1408f: [BREAKING] Renamed userEventPayloadScopeEnum11 to userEventPayloadScopeEnum12, userEventPayloadScopeEnum12 to userEventPayloadScopeEnum13, userEventPayloadScopeEnum13 to userEventPayloadScopeEnum14, and userEventPayloadScopeEnum14 to userEventPayloadScopeEnum15, along with their corresponding type keys.
- bf1408f: [BREAKING] Updated the UserEvent type to use the new userEventPayloadScopeEnum*Key types for the 'scope' field.

### Patch Changes

- bf1408f: Added optional 'drive' field to various status response types to indicate authorized drive operations when checkPermissions is used.
- bf1408f: Added 'read-write:drive' and 'read:drive' values to userEventPayloadPermissionsEnum and related enums.
- bf1408f: Updated the description for the 'permissions' field in UpdateTeamMemberBody to clarify requirement for permissions to be available to the team and compatible with team roles.

## 2.26.0

### Minor Changes

- 32da375: Take a function as `token` in `VercelApi`, called before every request, so a rotated access token reaches an existing client. A fixed token works as before. The public `token` field now has the `VercelToken` type, a string, `null` or such a function.

## 2.25.0

### Minor Changes

- 75492af: [BREAKING] Renamed userEventPayloadActionEnum14 to userEventPayloadActionEnum16 and userEventPayloadActionEnum15 to userEventPayloadActionEnum17, along with their related key types.

### Patch Changes

- 75492af: Added new enum values and types: userEventPayloadActionEnum14, userEventPayloadActionEnum15, and userEventPayloadEndpointEnum2, along with their respective key types.
- 75492af: Added new type variants and fields to UserEvent for supporting AI agent usage billing events.
- 75492af: Added 'ai-agent-usage-billing' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.

## 2.24.0

### Minor Changes

- e6e67c6: Added optional 'process' field to GetProjectBoxesStatus200 with crash loop status information.
- e6e67c6: Added 'crash_looping' to getProjectBoxesStatus200DaemonsStatusEnum.
- e6e67c6: Extended the UserEvent type with new integration and git credential token event shapes.
- e6e67c6: Added 'project-git-credential-token-minted' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.

### Patch Changes

- e6e67c6: Clarified that the PatchTeamBody description can be set to an empty string to clear the current description, or omitted to keep the current value.

## 2.23.0

### Minor Changes

- d728db4: Added the orgId parameter to ListBillingChargesQuery for retrieving organization-wide charges.

### Patch Changes

- d728db4: Added the ai-gateway.budget.updated event to webhook event enums.
- d728db4: Improved the description of the deleteAllArtifacts operation to clarify behavior when using orgId for organizations with Enterprise teams.
- d728db4: Added 500 error response type for removeOrganizationTeam operation.
- d728db4: Documented that the budget change reason is now sent in the ai-gateway.budget.updated webhook for upsert and archive budget types.
- d728db4: Updated GetProjectsStatus200 response type fields to use enum keys and support richer value types.

## 2.22.0

### Minor Changes

- 8870d15: The Effect `makeApiLayer` takes `token` as a function, sync or async, asked for the current token before every call, so a refreshed token needs no new layer. What the function throws fails the effect like a failed request.

## 2.21.1

### Patch Changes

- 21566e4: Link the upstream OpenAPI spec the client is generated from in the README, with the fixups applied before generating.

## 2.21.0

### Minor Changes

- 781c21b: An HTTP error response now rejects with an exported `ApiResponseError`, which extends `Error` and keeps `status` and `payload` as before, adds `method` and `path`, and has a message such as `GET /v9/projects returned 403: Not authorized`, so a logged failure names the call and its status. `instanceof Error` is now true for these rejections. The path has its parameters filled in, so the message carries their values. In the Effect bindings an error body with no `message`, `error` or `errors`, such as `{}`, now gives `ApiError.message` as `API error 429: GET /x returned 429: {}` instead of `API Error: 429`.

## 2.20.1

### Patch Changes

- c2120d7: Add npm keywords, describe the package as an unofficial client generated from the vendor's OpenAPI spec, say it is unofficial under the README title, and point the homepage at the client's page on openapi.sferadev.com.

## 2.20.0

### Minor Changes

- 8b2b1e9: Expanded the UserEvent type with new variants for organization SSO updates and project perimeters updates.
- 8b2b1e9: Added new event types 'organization-sso-new-teams-update' and 'project-perimeters-updated' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- 8b2b1e9: Added 503 status response type (UpdateProjectStatus503) to the updateProject operation.

### Patch Changes

- 8b2b1e9: Updated the description of budget cap fields to specify the meaning for team, organization, project, and product scopes.

## 2.19.0

### Minor Changes

- bfae9b1: [BREAKING] UserEvent type changed: field 'connectionId' is now optional, 'certificateFingerprints' is now optional, and the 'actorType' type reference was updated.
- bfae9b1: Added new event types 'admin-observability-disabled' and 'web-analytics-summary-subscription-updated' to UserEvent and related enums.
- bfae9b1: Added userEventPayloadCadenceEnum and corresponding type for scheduling cadence options.

### Patch Changes

- bfae9b1: Added 504 response types to createSandboxesSessionsBySessionIdSnapshotV2 and createSandboxesSessionsBySessionIdSnapshotV3 operations.

## 2.18.1

### Patch Changes

- cc1e1a0: Ship a generated `OPERATIONS.md` that lists every operation with its call, its `"<METHOD> <path>"` request and the spec's summary, one table per tag, so a coding agent can find an operation with one search instead of reading the generated types. `keycloak-api` ships one for the admin API and one for the account API.

## 2.18.0

### Minor Changes

- 8c45511: Added the AiGatewayRuleListItemTypeEnum and AiGatewayRuleListItem type definitions for gateway rule management.
- 8c45511: [BREAKING] Changed the rules property of AiGatewayRuleList to use AiGatewayRuleListItem[] instead of AiGatewayRule[].
- 8c45511: Added createIntegrationStoreDirectStatus200StoreProductIntegrationCapabilitiesCredentialTypesCreateEnum and corresponding Key type to support new credential types.

### Patch Changes

- 8c45511: Added an optional fallback property to several response types for deployment, routes, and status endpoints to indicate fallback route preservation.
- 8c45511: Added optional expiration field to GetProjectsStatus200 type to provide expiration or lock information about projects.
- 8c45511: Added an optional credentialTypesCreate property to CreateIntegrationStoreDirectStatus200 for specifying supported credential types.

## 2.17.0

### Minor Changes

- 5ee6059: Take an optional `baseUrl` in the client constructor, so a proxy or a Zoom for Government account no longer needs `config: { baseUrl }` on every call. A call's own `config.baseUrl` still wins.

## 2.16.0

### Minor Changes

- 9aa5efe: Added 'credentialTypes' field to UpdateResourceBody, allowing specification of resource credential types.
- 9aa5efe: Added the 'project-expiration-removed' value to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- 9aa5efe: Added new types and enums related to KMS issuer and integration tokens grant, supporting 'tokenClaims' and integrationId fields.
- 9aa5efe: Added new enums and types for integration store direct status, supporting credential type transitions and changes.
- 9aa5efe: Added 'justification' and 'previousBudget' fields to UserEvent type to record budget change explanations and previous budget details.
- 9aa5efe: Added 'expiration' field to CreateProjectBody, supporting scheduled project automatic deletion after a specified timeframe.
- 9aa5efe: Added new enums and types for user event payload previous budget refresh periods.

### Patch Changes

- 9aa5efe: Added 'justification' field to UpsertAiGatewayBudgetBody, ArchiveAiGatewayBudgetQuery, UpsertAiGatewayBudgetDefaultBody, ArchiveAiGatewayBudgetDefaultQuery, and UpdateApiKeyQuotaBody to track reasons for budget changes.

## 2.15.0

### Minor Changes

- a487d84: `request()` and the Effect `effectByPath` binding reach HEAD and OPTIONS operations, which only `client.api` did before: `client.request("HEAD /v8/artifacts/{hash}", ...)` in `vercel-api-js` and `client.request("OPTIONS /mcp")` in `litellm-api` compiled to an error and threw `Unknown endpoint` at runtime. `ApiOperationByMethod` accepts `"HEAD"` and `"OPTIONS"` in every client.

## 2.14.0

### Minor Changes

- 640c586: Generate the spec's HEAD operations, which the client used to drop: `artifacts.artifactExists` checks whether a Remote Cache artifact exists, and `vcr.headByTeamSlugByProjectSlugByRepositoryNameBlobsByDigest` and `vcr.headByTeamSlugByProjectSlugByRepositoryNameManifestsByReference` check a registry blob or manifest before a push, and `marketplace.headInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig` checks an experimentation global config. Each resolves to `void`, since a HEAD response has no body, although the spec copies the GET body onto the experimentation check. The regeneration also picks up new `defaultFor` values of the drain source and the `privateNpmUsage` permission from the live spec.

## 2.13.0

### Minor Changes

- 08270ed: Added new types and properties for SandboxForwardRule and SandboxResponseRule to SandboxNetworkPolicy.
- 08270ed: Added new enum values and keys to userEventTypeEnum and related types for Vercel agent security finding events.
- 08270ed: Added new enum userEventPayloadChangedFieldsEnum with new keys including description, enabled, reason, and rewriteModel.
- 08270ed: Expanded UserEvent type with new properties such as eventId, occurredAt, sessionId, sessionKind, surface, branchRef, deploymentId, environment, findingId, findingNumber, repository, severity, targetId, targetKind, targetName, vulnerabilityClass, and dismissalReason.

### Patch Changes

- 08270ed: Added optional matchDimensions property to SandboxInjectionRule, SandboxForwardRule, and SandboxResponseRule types.

## 2.12.0

### Minor Changes

- 58eb7dd: The userEventPayloadActionEnum, userEventPayloadVisibilityEnum, userEventPayloadProviderEnum, userEventPayloadChangedFieldsEnum, userEventPayloadPermissionsEnum, userEventPayloadScopesEnum, userEventPayloadModeEnum, userEventPayloadPreviousModeEnum, userEventPayloadTypeEnum, and userEventPayloadSourceEnum enums have been significantly modified, with many values added, removed, or renamed.
- 58eb7dd: Many new enums and associated types were added for various userEventPayload settings, including provider enums, action enums, scope enums, permission enums, target enums, and more.
- 58eb7dd: [BREAKING] Numerous enum values were removed from userEventPayloadProviderEnum and related enums for authentication providers (e.g., apple, bitbucket, github, gitlab, google, saml).
- 58eb7dd: [BREAKING] The userEventPayloadChangedFieldsEnum set of field names changed, with previous fields like name, email, address, and language replaced by keys like allowFallbackFromFast, description, and providerOptions.
- 58eb7dd: Various new enums were introduced to represent states, actions, providers, and roles for user event payloads, supporting more granular event typing.
- 58eb7dd: [BREAKING] The old permissions and scopes enums (userEventPayloadPermissionsEnum, userEventPayloadBeforePermissionsEnum, etc.) were replaced or renamed, with new variants and values introduced.

### Patch Changes

- 58eb7dd: The value and scope fields in some types were changed from type (string | string) | undefined to string | undefined.
- 58eb7dd: The getVercelCiInvocationLogs and getVercelCiJobRunLogs operations updated their descriptions to include more details about logs restored from the remote cache.
- 58eb7dd: The response type for the listEventTypes operation was changed from ListEventTypesResponse to ListEventTypesResponse2.
- 58eb7dd: The ConnectConnectorCreateData and ConnectConnectorUpdateData types changed their string length validation from @minLength 60 to @minimum 60.

## 2.11.0

### Minor Changes

- 5e55c9d: Added new operation to list flags project connections via getFlagsProjectConnections.
- 5e55c9d: Added new operation to connect a project to the flags of another project via createFlagsProjectConnection.
- 5e55c9d: Added new operation to disconnect a project from the flags of another project via deleteFlagsProjectConnection.

## 2.10.1

### Patch Changes

- 57f5750: Added optional 'schedulePreview' field to several status response types to indicate authorized operations when 'checkPermissions' is used.

## 2.10.0

### Minor Changes

- 83c7326: Let `ApiService` and `effectByPath` calls pass their own `config`, typed like the operation's without `signal`, which layers over the `makeApiLayer` config: its `headers` join the layer's and its other fields replace them. Before, the Effect bindings dropped a call's `config`, so a per-call option such as `vercel-api-js`'s `onResponse` had no typed way in.

## 2.9.3

### Patch Changes

- aaa0ab0: An `onResponse` that throws now makes an Effect call die with the `onResponse threw on <METHOD> <path>` error as a defect, the thrown value as its `cause`, instead of failing with `NetworkError`, so a bug in the caller's own callback no longer reads as a network failure.

## 2.9.2

### Patch Changes

- e11c73b: Send a request body with a JSON suffix media type as is when it is already text or bytes, so a container registry manifest pushed by digest keeps the exact bytes its digest hashes. `replaceByTeamSlugByProjectSlugByRepositoryNameManifestsByReference` in vercel-api-js and the SCIM user and group operations in cloudflare-api-js take a string, `Blob`, `ArrayBuffer`, `Uint8Array` or `ReadableStream` besides the object, which they still encode as JSON.
- e11c73b: Report an `onResponse` that throws as `onResponse threw on <METHOD> <path>: <message>`, with the thrown value as `cause`, instead of a request that failed.

## 2.9.1

### Patch Changes

- a4f1437: Send an object query parameter as one key per property (`start=2021-04-01&end=2021-04-30`), OpenAPI's default form style, leaving out nullish entries, instead of `range=[object Object]`, so a spec update that adds one works without a fetcher change.

## 2.9.0

### Minor Changes

- e278b2c: Send a body with the container registry uploads, whose spec describes it only in prose: the chunk upload (`PATCH /v2/{teamSlug}/{projectSlug}/{repositoryName}/blobs/uploads/{uuid}`) takes the bytes as `application/octet-stream`, the upload completion (`PUT` on the same path) an optional last chunk, and the manifest push (`PUT .../manifests/{reference}`) the manifest as `application/vnd.oci.image.manifest.v1+json`. Before, the generated operations had no `body` and sent none.
- e278b2c: Add an `onResponse` call option that gets the status and headers of each response before its body is read, and export its `ResponseInfo` type. A call resolves to the parsed body only, so headers such as the `Location` of a container registry upload could not be read before.

## 2.8.0

### Minor Changes

- bd90676: Add a `jsonLines: "stream"` call option that resolves a line-delimited JSON response (`application/x-ndjson` and similar) to an async iterable of its parsed lines as they arrive, and export `isJsonLineStream` to narrow the result. Before this, the body was always read whole, so a call to a stream the server keeps open never resolved; whether Vercel closes `getRuntimeLogs` on its own is unknown. Without the option a response still resolves to an array of lines.

## 2.7.3

### Patch Changes

- d61e1e4: A `204` or `205` response is now typed `void` in `types` and `z.void()` in `schemas`, which is what the client resolves its empty body to. It used to be typed `unknown`, which swallowed the other member of a `200 | 204` union, so `getEdgeConfigItem` in `vercel-api-js` and `entitlementsGetAccountEntitlements`, `entitlementsGetZoneEntitlements`, `accountBillingDeletePaymentMethod`, `accountBillingSetDefaultPaymentMethod` and `accountSubscriptionsCancelDelayedDowngrade` in `cloudflare-api-js` returned `unknown` instead of their `200` body or `undefined`. A `204` the spec declares with a body, such as `deleteSecurityFirewallConfigByConfigVersion` in `vercel-api-js` (typed `""`), is `void` as well, and its zod schema now accepts the `undefined` the client returns.

## 2.7.2

### Patch Changes

- 1c6f86d: An operation with a required header parameter now requires `headers` and the required fields in it, so leaving one out fails to compile instead of getting an error from the API. They used to be typed `Partial`, so `spendPoliciesDelete` and `spendPoliciesUpdate` in `cloudflare-api-js` compiled without the `If-Match` header the spec requires, and `uploadArtifact` in `vercel-api-js` without `Content-Length`. The other Cloudflare operations affected are the Logpull log file calls (`R2-Access-Key-Id`, `R2-Secret-Access-Key`), the zone Precursor config calls (`Cloudflare-Version`), `r2PatchBucket` (`cf-r2-storage-class`) and the Stream Tus upload (`Tus-Resumable`, `Upload-Length`). Operations whose header parameters are all optional are unchanged.

## 2.7.1

### Patch Changes

- 93a38cf: Map the subpath entries, such as `/types`, `/schemas`, `/components` and `/effect`, in `typesVersions`. TypeScript's `moduleResolution: node` (`node10`), the TypeScript 5 default for `module: commonjs`, ignores `exports`, so importing a subpath failed with "Cannot find module" there.

## 2.7.0

### Minor Changes

- b5e7a19: [BREAKING] The UserEvent type fields deploymentId and environment are now nullable, potentially returning null for repository findings and undeployed commits.
- b5e7a19: [BREAKING] The UserEvent type replaced projectId and projectName with targetId, targetKind, and targetName fields, changing the structure of the event target.
- b5e7a19: Added userEventPayloadTargetKindEnum constant and UserEventPayloadTargetKindEnumKey type for typing UserEvent.targetKind.

## 2.6.0

### Minor Changes

- caaf4d2: [BREAKING] Replaced 'aws-alpha' with 'aws-oidc' in connectConnectorTypeEnum and connectConnectorCreateResultTypeEnum.

### Patch Changes

- caaf4d2: Extended UserEvent type to include next and previous dsyncMode, organizationId, teamId, and teamName fields for certain events.
- caaf4d2: Added 'organization-team-dsync-update' to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- caaf4d2: Added userEventPayloadNextDsyncModeEnum and userEventPayloadPreviousDsyncModeEnum enums for organization and team dsync modes.

## 2.5.10

### Patch Changes

- 31124b0: Added the optional codeChannels property to ConnectConnectorCreateData and ConnectConnectorUpdateData types for Slack app code channel settings.
- 31124b0: Added discoveryLayout enum and field to ListKmsIssuersStatus200, CreateKmsIssuerStatus201, RevokeKmsSigningKeyStatus200, GetKmsIssuerStatus200, and UpdateKmsIssuerStatus200 types.
- 31124b0: Updated SubmitBillingDataBody to allow billing and period end dates up to 30 days earlier instead of 24 hours.
- 31124b0: Added gitComments and gitProviderOptions fields to UpdateProjectBody for enhanced Git integration options.
- 31124b0: Added response type for createKmsIssuer 409 status.

## 2.5.9

### Patch Changes

- e040868: A header parameter passed to an operation, such as `headers: { "litellm-changed-by": userId }`, now wins over the same header in `config.headers` or in the headers of an Effect `makeApiLayer`. The config headers used to be spread last, so a layer that set a default `litellm-changed-by` or `X-Nf-Retry-Count` replaced the value given for that one call. A header parameter left `undefined` still falls back to the config value.

## 2.5.8

### Patch Changes

- 4f6c5ba: Give `require` its own CommonJS type declarations. Every entry pointed both `import` and `require` at one ESM declaration file, so a CommonJS project using `moduleResolution: node16` or `nodenext` got ESM types for the CommonJS build.

## 2.5.7

### Patch Changes

- ebb720d: An operation with a required query parameter now requires `queryParams` and the required fields in it, so leaving one out fails to compile instead of getting a 400 from the API. They used to be typed `Partial`, so `client.request("GET /deployments")` in `v0-api` compiled without the `chatId` and `versionId` the spec requires. Operations whose query parameters are all optional are unchanged.

## 2.5.6

### Patch Changes

- 13d2858: Send a raw request body as it is when its Content-Type is `application/json`. The fetcher JSON-encoded every body under that type, so `r2PutObject` with `headers: { "Content-Type": "application/json" }` sent a `Blob` or bytes as `{}` or `{"0":123,...}` and a string such as `'{"a":1}'` as the quoted `"{\"a\":1}"`. Bytes, a `Blob`, a stream or a form are now never encoded, and a string is sent as is when the operation or the caller sets the Content-Type; under the default Content-Type of a JSON operation it is still encoded as a JSON string. A JSON Content-Type with parameters, such as `application/json; charset=utf-8`, now encodes an object body instead of sending `[object Object]`.

## 2.5.5

### Patch Changes

- bc0c0ab: Type the arrays the spec leaves without an item schema as `unknown[]` instead of `string[]`, and let their zod schemas accept any item. A Vercel feature flag variant whose `value` is a JSON array of numbers or objects failed `createFlagBodySchema` and the flag response schemas, and the `gitSources` and `deploymentSources` of a user event, the billing `add` and `edit` adjustments and the AST nodes of v0's `experimental_content` were typed as strings they are not.

## 2.5.4

### Patch Changes

- 6f6655c: Accept any RFC 3339 offset in the Zod schemas of `date-time` fields. They used `z.iso.datetime()`, which only accepts a `Z` suffix, so a valid value such as `2026-10-30T12:00:00+00:00` or `2026-10-30T14:00:00+02:00` failed to parse; they now use `z.iso.datetime({ offset: true })`. The TypeScript types are unchanged.
- d4e35ae: Let `request()` omit its params argument when the operation requires none of its fields, as `client.api` already does. Before, `client.request("GET /path")` failed to compile and callers had to pass `{}`.

## 2.5.3

### Patch Changes

- 4043560: Reject a call cancelled through `signal` with what the signal was aborted with. A call given `AbortSignal.timeout()` now rejects with its `TimeoutError`, and one aborted with `controller.abort(reason)` with `reason`, where both were wrapped in an `Error` reading `GET /path failed: ...`; only an `AbortError` passed through before.

## 2.5.2

### Patch Changes

- 9164550: Accept `signal` in the per-call `config` of `request()` and `client.api` operations, so a call can be cancelled with an `AbortSignal`. The fetcher already passed it to `fetch`, but `FetcherConfig` had no `signal` field, so `{ config: { signal } }` failed to compile.

## 2.5.1

### Patch Changes

- 0e8ba15: Drop trailing slashes from a configured base URL (or Netlify `basePath`) so a value such as `http://localhost:4000/` no longer sends requests to `//path`.

## 2.5.0

### Minor Changes

- c9bc2e4: [BREAKING] Removed getConfigurationStatus200TransferRequestBillingPlanScopeEnum and getConfigurationStatus200TransferRequestBillingPlanTypeEnum types.
- c9bc2e4: Added disconnectConnectorProjectEnvironment operation to disconnect a connector from a project environment.

### Patch Changes

- c9bc2e4: Added types for handling responses and query parameters for disconnectConnectorProjectEnvironment operation.
- c9bc2e4: Changed the response type of ReadSessionFileStatus200 from unknown to Blob.

## 2.4.1

### Patch Changes

- 268b33e: Let `ApiService` and `effectByPath` operations that require no params be called without an argument, as `client.api` operations can. They required one, so `ApiService.<tag>.<operation>()` failed to compile and needed `({})`.

## 2.4.0

### Minor Changes

- 7c23fda: Add the tarball `body` to `writeSessionFiles` (`POST /v2/sandboxes/sessions/{sessionId}/fs/write`), sent with `Content-Type: application/gzip`. Vercel's spec describes the gzipped tarball upload only in the operation's description and declares no request body, so the operation had no `body` parameter and sent the request without one. The body is required and typed as `Blob | ArrayBuffer | Uint8Array | ReadableStream | string`.

### Patch Changes

- f1610e4: Type the responses the API sends as something other than `application/json` instead of `unknown`: a download the client resolves as a `Blob` (a zip, PDF, image or `application/octet-stream`) is typed `Blob`, a text body such as `text/plain` or a PEM file is typed `string`, as is any other non-JSON body the client returns as text whatever its schema (Cloudflare's `multipart/form-data` snippet content), and an `application/scim+json` body gets its schema. For example `chatsDownloadVersion` in `v0-api`, `readSessionFile` in `vercel-api-js` and Cloudflare's PDF, screenshot and KV value downloads.

## 2.3.1

### Patch Changes

- 3095560: Type the params of `request()`, `client.api` operations and the Effect `ApiService` and `effectByPath` from the operation. They were typed as `{}`, so a missing path parameter, a wrong body or an unknown key compiled and failed only at runtime. Header parameters are kept under `headers`.

## 2.3.0

### Minor Changes

- d7ede78: Added the updateConditionalBypass operation and related types.

## 2.2.0

### Minor Changes

- 2c60bfb: Resolve a line-delimited JSON response (`application/jsonl`, `application/x-ndjson`, `application/stream+json`) to an array with one parsed value per line. Before this, the fetcher parsed the whole body as one JSON document, so `listBillingCharges`, `listContractCommitments`, `getRuntimeLogs`, `getSessionCommandLogs`, `runSessionCommand` with `wait: true` and the streaming form of `getDeploymentEvents` rejected with a JSON syntax error as soon as the response had two lines.
  
  The first four only declare a line-delimited response, so their response types stay `unknown`. `runSessionCommand` and `getDeploymentEvents` also declare an `application/json` response, and their 200 types are now a union of that body and the array of lines: `RunSessionCommandStatus200` is `RunSessionCommandStatus200Json | RunSessionCommandStatus200XNdjson`, where the second is the array of status and log lines `wait: true` returns, and `GetDeploymentEventsStatus200` is `GetDeploymentEventsStatus200Json | GetDeploymentEventsStatus200StreamJson`. `RunSessionCommandStatus200` used to be the `{ command }` body alone, so code that reads `.command` from the result has to narrow it first, for example with `Array.isArray`.
  
  The client is regenerated for this, which also brings the 2.1.1 parameter types into the generated operations and adds the current spec's `team-data-cache-user-disabled-updated` user event type and the plan item quantity intent in the `buyCredits` response.

## 2.1.4

### Patch Changes

- 3b61252: Keep the `config` passed to `request()` and `client.api` operations, such as extra `headers`, instead of replacing it with the client's own.

## 2.1.3

### Patch Changes

- da5fd88: Added 503 (Service Unavailable) error response types for createConnector, replaceConnectorTriggerDestinations, and upsertConnectorProjectConnection operations.

## 2.1.2

### Patch Changes

- 2aa0f3c: Updated types and operation signatures across many API endpoints to improve type safety and completeness of generated TypeScript client code.

## 2.1.1

### Patch Changes

- 3babd7e: Type an operation's path, query and header parameters with the generated `<Operation>Path`, `<Operation>Query` and `<Operation>Headers` types instead of an inline object. A parameter whose schema is a `$ref`, a `oneOf`/`anyOf` union or an object used to be typed `unknown`, which accepted any value: Cloudflare's `accountId` path parameter and `per_page` query parameter, LiteLLM's nullable filters such as `team_id` and `start_date`, Vercel's `domain`, v0's `metadata` filter on `chatsFind` and Zoom's `meetingId`. Query and header parameters stay optional.

## 2.1.0

### Minor Changes

- 4a4d416: Added new enums organizationTeamListItemDsyncModeEnum and organizationTeamDsyncModeEnum and their corresponding key types.
- 4a4d416: Added new enum value patchUrlProtectionBypassRequestScopeAccessEnum and its corresponding key type.

## 2.0.0

### Major Changes

- 619b8c7: Move the `effect` entrypoint to Effect 4. The peer dependency is now `effect@^4.0.0`, and `ApiConfig` is a `Context.Service` key instead of a `Context.Tag`, so projects still on Effect 3 should stay on the previous major. The rest of the client is unchanged.
- 49d548e: Breaking: a failed HTTP response now rejects with `{ status, payload }`, where `status` is the HTTP status code and `payload` is the parsed error body (or a description string when the body is not JSON). It used to reject with `{ name: "unknown", message }`, losing both. Code that reads `error.message` from a rejected call should read `error.status` and `error.payload` instead. Requests that never get a response still reject with `{ name: "unknown", message }`. In the Effect bindings, HTTP errors now fail with `ApiError` carrying the status instead of `NetworkError`.
- 0b8c00e: Breaking: JSON request bodies are typed from the spec and sent as JSON with `Content-Type: application/json`. The generator used to rename every key in the spec to camelCase, which turned `application/json` into `applicationJson` and `$ref` into `ref`: 181 operations typed their body as raw bytes or a string and sent it with `Content-Type: applicationJson`, so a body passed as an object was never serialized. Types now use the API's own property names, such as `deployment_id` instead of `deploymentId`, and schemas behind a `$ref` are typed instead of loose. Code that set the camelCased names has to use the API's names, which are the ones the API reads. The regeneration also adds `listFlagLabelCounts`, `listFlagLabels`, `lookupFlagLabels` and `updateApiKeyQuota` from the latest spec.

### Minor Changes

- a761355: Percent-encode path parameters in generated operations, so a value containing `/`, `?`, `#` or `..` can no longer change which endpoint is called. Required path parameters now accept falsy values such as `0`, and multipart bodies send number and boolean fields as strings instead of dropping them. Regenerated from the current upstream spec, which adds `createVercelCiTaskAnalysis`, `createVercelCiTaskConfigurationPullRequest`, `deleteProjectAvatar`, `getVercelCiRepositorySettings`, `getVercelCiTaskAnalysis`, `listAiGatewayRouters`, `listVercelCiTaskAnalysisTasks`, `updateVercelCiRepositorySettings` and `writeSessionCommandStdin`.
- 1e2384b: [BREAKING] Removed type GetDeploymentStatus200.
- b6e80c3: [BREAKING] Removed session command-related status 500 error types from various session-run endpoints.
- 1e2384b: [BREAKING] Removed type CancelDeploymentStatus200.
- 65870cd: Added operations for creating, listing, retrieving, updating, and deleting AI Gateway BYOK credentials.
- 24fb744: Added support for conditional bypass operations: getConditionalBypass, createConditionalBypass, and deleteConditionalBypass.
- b6e80c3: Added updateApiKeyQuota operation to update API key quotas.
- 1e2384b: [BREAKING] Removed type GetDeploymentsStatus200.
- b6e80c3: Added listFlagLabels, listFlagLabelCounts, and lookupFlagLabels operations for managing flag labels.
- 24fb744: Added new organization management operations: createOrganization, listOrganizations, getOrganization, updateOrganization, listOrganizationTeams, addOrganizationTeam, and removeOrganizationTeam.
- 24fb744: Added new request and body types for access group, AI gateway budget, and artifact-related operations, including CreateAccessGroupBody, UpdateAccessGroupBody, CreateAccessGroupProjectBody, UpdateAccessGroupProjectBody, UpsertAiGatewayBudgetBody, UpsertAiGatewayBudgetDefaultBody, RecordEventsBody, UploadArtifactBody, ArtifactQueryBody, BuyCreditsBody, StageRedirectsBody, DeleteRedirectsBody, EditRedirectBody, RestoreRedirectsBody, and more.
- 1e2384b: [BREAKING] Removed type CreateDeploymentStatus200.
- b6e80c3: [BREAKING] Removed ImportResourceStatus422, UpdateResourceStatus422, UpdateResourceSecretsStatus422, UpdateResourceSecretsByIdStatus422 and their usages from resource operations.
- 24fb744: Added new types related to organization and team management, including Organization, OrganizationTeam, OrganizationTeamListItem, and relevant enums.

### Patch Changes

- 76653f2: Return `undefined` from `client.api` for `Object.prototype` names such as `constructor` or `toString`, instead of a namespace or an operation wrapper that calls the inherited method.
- dc5ea2c: Resolve a binary response, such as a zip, an octet-stream, a PDF or an image, as a `Blob` instead of a string decoded as UTF-8, which corrupted the bytes of downloads like `chatsDownloadVersion` in `v0-api`, `downloadArtifact` in `vercel-api-js` and Workers KV values in `cloudflare-api-js`. A custom `fetchImpl` whose response has no `blob()` still gets the text.
- 20d1462: Bundle the shared runtime helpers instead of depending on `@sferadev/openapi-utils`, which is private and was never published, so installing the package from npm failed with a 404.
- 6f3d266: Abort the HTTP request when an operation from the `effect` entry is interrupted, for example by `Effect.timeout` or `Fiber.interrupt`. The request used to keep running after the effect gave up on it. `makeApiLayer` now also accepts `fetchImpl`, and `ApiService` and `effectByPath` return `undefined` for `Object.prototype` keys such as `constructor` instead of a broken operation.
- 443e396: Show the API's own error message in the `effect` entry's errors. `ApiError.message` read only a top-level `message` on the rejection, which HTTP errors never have, so every failure read `API Error: <status>`. It now reads `API error <status>: <message>`, taking the message from the error body's `message`, `error`, `error.message` or `errors[0].message`, or the body itself when it is text, and keeps the old text when none is found. `NetworkError.message` also reads `message` from a cause that is not an `Error`. `status`, `error` and `cause` are unchanged.
- c80f59d: Resolve a 204 or an empty successful body to `undefined` instead of rejecting with a network error, and let a header such as `authorization` or `content-type` replace the default regardless of case instead of being sent alongside it
- 21eaaa2: Reject a failed request with a real `Error` that names the method and path, gives the reason and keeps the original exception as `cause`, instead of a plain object with no stack, and keep the raw body text (up to 1000 characters) as the payload when an error response is not JSON, instead of the JSON parser's message. An aborted request rejects with the `AbortError` itself, so callers can tell it from a network failure.
- 1fc5b21: Omit undefined query parameters and send arrays as repeated keys
- 861d6c9: Inline the Effect helper types into `effect.d.mts` instead of importing them from `@sferadev/openapi-utils/effect`, which is not published, so TypeScript resolves `ApiConfig`, `ApiError`, `makeApiLayer` and the `ApiService` shape for consumers instead of failing with a missing module.
- 613be44: `request()` now calls the generated operation instead of the raw fetcher, so path parameters are substituted, validated and percent-encoded the same way as through `api`. An unknown endpoint throws.
- fe64135: Send a `ReadableStream` upload body with `duplex: "half"`. Without it, Node's `fetch` rejected the request with "duplex option is required when sending a body" before sending anything, so raw body operations such as `uploadArtifact` in `vercel-api-js` and `dlpDatasetsUploadVersion` in `cloudflare-api-js` failed whenever they were given a stream.
- 9865850: Expose operations without a tag under `client.api.default` and the Effect `ApiService.default`, and merge tags that differ only in case or separators into one namespace instead of dropping all but the last.
- bc29ed5: Change the type of Status204 responses for DeleteSecurityFirewallConfigByConfigVersion and DeleteConditionalBypass from string to empty string.
- 24fb744: Added new enums and types for access group project roles, AI gateway budget options, redirect request bodies, and version request actions.
- b6e80c3: Added new 5xx and 4xx error response types to various connector and team endpoints for better error specificity.
- bc29ed5: Add new enum types for Git fork protection, elastic concurrency, and static IPs to project-related data.
- bc29ed5: Add new enum types for Node.js version in multiple deployment and project related response objects.
- b6e80c3: Added new 422 and 503 error response types to Drive and Session related endpoints for enhanced failure feedback.
- 764c7b6: Added new optional fields to the UserEvent type.
- b6e80c3: Added additional 401 status types to many endpoints for improved error handling.
- bc29ed5: Add new enum types and fields for team expiration settings states to team PATCH requests.
- b6e80c3: Added new enumerations and corresponding types (e.g., NamedSandboxWorkloadTypeEnumKey, SessionWorkloadTypeEnumKey, DriveWorkloadTypeEnumKey, SnapshotWorkloadTypeEnumKey) for workload types in sandboxes, sessions, drives, and snapshots.
- 24fb744: Added DeploymentCheckUpdatedPayload type for deployment check updates.
- bc29ed5: Add new enum types for deployment force new and skip auto detection confirmation in the deployment request.
- 65870cd: Added status 422, 501, and 504 response types for upserting and deleting connector project connections.
- 65870cd: Added several new enums and related types for ConnectConnector and update requests.
- c41e293: Keep enum values that do not start with a letter, such as `10.x`, `!contains`, `*` and `0`, in the generated types and zod schemas. They were dropped before, so valid values failed to typecheck, and an enum with only such values was typed `unknown`.

## 1.38.2

### Patch Changes

- d9ed0aa: Added optional organizationId field to Team and TeamLimited schemas and types.
- d9ed0aa: Added support for updateDiff with changedComment and changedGitBranch fields in userEventSchema and UserEvent type.

## 1.38.1

### Patch Changes

- 75ed32a: Removed 401 Unauthorized error types from several team and authentication related endpoints and schemas.

## 1.38.0

### Minor Changes

- 0ba4d48: Added getDrive API endpoint to retrieve a drive by name or ID.
- 0ba4d48: Added forkDrive API endpoint to allow forking an existing drive under a new name.

### Patch Changes

- 0ba4d48: Added new Messageboard-related event types and payload variants to user event schemas and types.
- 0ba4d48: Extended Drive type to include parentDriveId and rootDriveId for drive fork relationships.
- 0ba4d48: Added v0-migration-subscription-completed event to user event enums and types.

## 1.37.0

### Minor Changes

- 526e389: Added optional since and until query parameters to getProjects API for filtering projects by timestamp.

### Patch Changes

- 526e389: Added limited property to Team schema indicating whether team data is limited or full.

## 1.36.1

### Patch Changes

- 2078eab: Added new event payload schema with 'avatarDarkMode', 'projectId', and 'projectName' fields for user events.
- 2078eab: Added support for the 'project-avatar-dark-mode-update' event type in schemas and types.

## 1.36.0

### Minor Changes

- ef28f8b: Added ejectManagedConnector endpoint to disconnect a managed connector from its provider-side manager.
- ef28f8b: Added supportsManagedEjection property to connector types and schemas to indicate if a managed connector supports ejection.

## 1.35.2

### Patch Changes

- 98f2834: Rename triggerData to triggerVerificationInput and add triggerRegistrationInput fields to ConnectCreateConnectorRequest and ConnectUpdateConnectorRequest types and schemas.
- 98f2834: Add new UserEvent payload shape with paymentMethodId and subscriptionId fields.
- 98f2834: Add support for the v0-migration-payment-confirmed event type in user event schemas and enums.
- 98f2834: Add UpdateConnectorStatus500 error type and 500 status code handling to updateConnector API.

## 1.35.1

### Patch Changes

- d2e23ef: Added optional defaultResource field to ConnectConnectorCreateData and ConnectConnectorUpdateData for specifying a default RFC 8707 resource.

## 1.35.0

### Minor Changes

- 790df57: Added defaultContinuousUsageKind property and enums to the Team type for configuring default continuous-usage billing kind.
- 790df57: Updated and expanded Team.deploymentStorageRollout.cohort and meterReason enums, and improved documentation for the rollout structure.

### Patch Changes

- 790df57: Added 409 (Conflict) status response types for several connector API methods including creating, retrieving, updating, and deleting connector project connections and tokens.

## 1.34.4

### Patch Changes

- cce8239: Added support for HTTP 504 Gateway Timeout error types and schemas in several Connector-related API operations.

## 1.34.3

### Patch Changes

- fc76f6d: Add a maximum length of 2048 characters to filter fields in AggregatePageviewsQuery, AggregateEventsQuery, CountPageviewsQuery, and CountEventsQuery parameters.

## 1.34.2

### Patch Changes

- a2729a1: Removed enums and related type definitions for user event payloads in the generated types and schemas.
- a2729a1: Simplified the UserEvent type by removing enum usage in fields related to newOwner and its nested properties.

## 1.34.1

### Patch Changes

- c44d99a: Added optional 'abuseAgentRunId' field to blockHistory in userEventSchema with documentation.

## 1.34.0

### Minor Changes

- b4e304b: Added advanced filtering and pagination options (sort, limit, cursor, ip, isActive, action, actionType, ruleKind, ruleId) to GET /v1/security/firewall/events.
- b4e304b: Improved team and organization roles structure in user event payloads.
- b4e304b: Added new permission values for read and write access to project trusted sources.
- b4e304b: Added GET /v1/security/firewall/events/summary endpoint to fetch firewall action summaries for a project.
- b4e304b: Removed 'google-dpop' from connector type enums.

## 1.33.2

### Patch Changes

- 8234bb6: Add new user event object variant with consumerProjectId, consumerProjectName, projectId, and projectName fields.
- 8234bb6: Add optional v0 property to NamedSandbox, Session, Drive, and Snapshot schemas and types.
- 8234bb6: Add flags-connection-created and flags-connection-deleted to userEventTypeEnum, listEventTypeNameEnum, and listEventTypeReplacedByEnum.
- 8234bb6: Add support for 204 status response in getEdgeConfigItem API types and schemas.

## 1.33.1

### Patch Changes

- edd45e5: Updated the description for triggerType in ConnectCreateConnectorRequest to clarify service connection method resolution.
- edd45e5: Removed support for 504 Gateway Timeout status in getConnectorToken responses.

## 1.33.0

### Minor Changes

- 6408063: Added schemas and types for AI Gateway budgets and budget defaults.
- 6408063: Added support for managing AI Gateway budgets, including listing, upserting, and archiving team, project, user, and api-key scoped budgets and defaults.
- 6408063: Added a new API endpoint to list Vercel CI branch suggestions for a team.

## 1.32.1

### Patch Changes

- 9a6a22a: Added optional resourceOnlyIntegrationCount property to UserEvent type and schema.
- 9a6a22a: Updated description for deleteSandbox to clarify it returns 404 if the sandbox does not exist or was deleted by a concurrent request.
- 9a6a22a: Added optional flagDefinitionsPresent property to Team's defaultProjectJobs with targets array field.

## 1.32.0

### Minor Changes

- 7a14232: Added authorizationGrantProfilesSupported and identityChainingRequestedTokenTypesSupported properties to ConnectConnectorCreateData and ConnectConnectorUpdateData.

### Patch Changes

- 7a14232: [BREAKING] Removed /v1/ prefix from all ai-gateway virtual model config and rule endpoints.

## 1.31.0

### Minor Changes

- 5918e17: Added support for mapping Directory Groups to Vercel Team roles and permissions with the new teamPermissions and teamRoles properties.

### Patch Changes

- 5918e17: Deprecated bare team roles in favor of DirectorySyncRolesMapping in team roles mapping.
- 5918e17: Updated the getNamedSandbox endpoint documentation to clarify that it returns 404 if the named sandbox or its configuration no longer exists.

## 1.30.0

### Minor Changes

- e9a968c: Added optional finalPromille property to flag schema and types.
- e9a968c: Added new ai-gateway-access-policy-* event types to user event and event-type enums and schemas.

### Patch Changes

- e9a968c: Added support for HTTP 404 status in many API endpoints and corresponding types and schemas.
- e9a968c: Improved the description for image tag listing endpoint to document cursor usage and errors.

## 1.29.3

### Patch Changes

- 52d4bc3: Added support for the 409 status code (CreateCustomEnvironmentStatus409) to the createCustomEnvironment API responses.
- 52d4bc3: Clarified that SkuId is the stable product ID in the billing charges list endpoint documentation.

## 1.29.2

### Patch Changes

- 33c2911: Remove all references to GetConnectorTokenStatus501 and CreateConnectorAuthorizationRequestStatus501 in types and schemas.
- 33c2911: Replace 501 status codes with 422 for CreateConnectorAuthorizationRequest and GetConnectorToken API responses.

## 1.29.1

### Patch Changes

- d49f984: Made the 'question' property optional in AiGatewayEvaluationFallbackCondition schema.
- d49f984: Added 'threadId' optional property to certain UserEvent objects for thread identification.
- d49f984: Added new event types: 'team-deployment-storage-high-retention-opt-in' and 'team-deployment-storage-retention-opt-out' to event type enums and schemas.

## 1.29.0

### Minor Changes

- 085e78a: Added new user event type 'admin-preview-deployment-suffix-clear' and its payload structure.

### Patch Changes

- 085e78a: Documented that the NamedSandbox image field is now owner-qualified in its example and description.
- 085e78a: Added 408 status code handling to update and replace blob upload endpoints.

## 1.28.2

### Patch Changes

- 3ccf228: Renamed 'capability' property to 'intelligence' for aiGatewayVirtualModelConfig member objects.
- 3ccf228: Added 'structured-output' as a possible value to the 'has' feature array in aiGatewayVirtualModelConfig schema.

## 1.28.1

### Patch Changes

- 59877bc: Added 'messageboard-private-created' and 'messageboard-private-space-created' event types to schemas and types.

## 1.28.0

### Minor Changes

- 791e56a: Added new user event types 'messageboard-created' and 'messageboard-space-created'.

### Patch Changes

- 791e56a: Added support for new user event payloads with 'boardId', 'operationId', and optionally 'spaceId'.

## 1.27.1

### Patch Changes

- f4cd5e5: Added support for 504 error status (GetConnectorTokenStatus504) in the getConnectorToken endpoint types, schemas, and response handling.

## 1.27.0

### Minor Changes

- 44ea432: Added optional serviceIcon field to ConnectConnector and ConnectConnectorCreateResult types.
- 44ea432: Added aiGatewayEvaluationFallbackConditionSchema to define fallback AI evaluation conditions.
- 44ea432: Added support for conditional model entries in aiGatewayVirtualModelConfigSchema.

### Patch Changes

- 44ea432: Simplified jobPairs and skippedJobPairs to be arrays of string arrays in UserEvent types.

## 1.26.1

### Patch Changes

- 30318c4: Added 'read:messageboard' and 'read-write:messageboard' permissions to user event schema and types.

## 1.26.0

### Minor Changes

- 156fe97: Added 'search' param to getVercelCiTaskLogs for filtering log lines containing specific text.
- 156fe97: Added searchVercelCiLogs endpoint to search task logs of multiple Vercel CI invocations at once.
- 156fe97: Enhanced AiGatewayVirtualModelConfig to support object entries with member attributes and selectorOptions for routers.
- 156fe97: Added support for the 'google-dpop' connector type in Connector schema and types.

### Patch Changes

- 156fe97: Fixed description of edgeConfigSize property on Team to reflect it being about Global Config size.
- 156fe97: Removed unused 409 and 422 error states from listConnectorProjectConnections endpoint.
- 156fe97: Added new errors (501, 504) for several Connector APIs including create, update, delete, get, list, and replace trigger destinations.

## 1.25.0

### Minor Changes

- 0c34883: Added new Vercel CI API endpoints for listing invocations, attempts, job/task definitions, job/task runs, and retrieving logs for invocations, jobs, and tasks.

### Patch Changes

- 0c34883: Registered new Vercel CI endpoints in the operations and tag dictionaries.
- 0c34883: Introduced types and query/response schemas for new Vercel CI endpoints.

## 1.24.6

### Patch Changes

- 0ebf89a: Added support for the 'ai-gateway-model-catalog-alert-settings-updated' event type in schemas and types.
- 0ebf89a: Extended UserEvent payload schema to allow objects with 'enabled' and 'slackConfigured' boolean fields.

## 1.24.5

### Patch Changes

- a843903: Added the 'repoId' property to the repo object in user event schemas and types.

## 1.24.4

### Patch Changes

- 71c3c7b: Updated API documentation for signKmsMessage and signKmsToken to include 'fingerprint' as an identifier of the signing key in the issuer's JWKS.

## 1.24.3

### Patch Changes

- 52cab77: Add 404 status type and schema to updateIntegrationDeploymentAction API responses.
- 52cab77: Allow searchRepoQueryNamespaceIdSchema to accept duplicate string and number types.

## 1.24.2

### Patch Changes

- 84327d6: Added optional 'triggerData' field to ConnectUpdateConnectorRequest schema for trigger configuration.
- 84327d6: Updated description for 'triggerData' to clarify it is now validated and encrypted by the trigger driver, with defaults applied for empty objects.
- 84327d6: Added optional 'projectId' and 'projectName' fields in user event schema for project budget tracking across multiple event shapes.

## 1.24.1

### Patch Changes

- fc542f3: Added optional lastEditedByPrincipal property to userEventSchema and related types to support editor principal details.

## 1.24.0

### Minor Changes

- a3dcb65: Added organization_deleted and team_removed triggers to userEventPayloadTriggerEnum.
- a3dcb65: Extended userEventPayload types to support password protection and SSO protection enum cases for team and organization scopes.
- a3dcb65: Added "errored" as a possible status value to vcrImageListItemStatusEnum, vcrTagStatusEnum, and vcrImageDetailStatusEnum.
- a3dcb65: Added new events: default-password-protection and default-sso-protection to the event type enums and schemas.

### Patch Changes

- a3dcb65: Removed CreateTeamStatus409 response, schema, and type from the createTeam endpoint types.

## 1.23.1

### Patch Changes

- 7f0b42d: Removed private beta registration note from descriptions of drive-related API methods.

## 1.23.0

### Minor Changes

- 731814b: Added new user event types: marketplace-auto-card-collection-updated and marketplace-billing-collection-updated.

### Patch Changes

- 731814b: Removed UpdateProjectStatus429 type and related schema from updateProject API error responses.
- 731814b: Added new user event payload field: invoiceCollection to user event schema.

## 1.22.5

### Patch Changes

- 846cfce: Added support for 503 error responses to the listFlagsV2 and listTeamFlagsV2 API endpoints.
- 846cfce: Refactored KMS issuer API: swapped method signatures and documentation for signKmsMessage, signKmsToken, listKmsIssuers, and createKmsIssuer to correctly match their endpoints and parameters.

## 1.22.4

### Patch Changes

- 6c835ec: Reorganized and fixed the duplicate definition of the searchDomains endpoint for checking domain availability and pricing; no API behavior change.
- 6c835ec: Added support for HTTP 409 and 501 status codes to several connector-related API functions and types.

## 1.22.3

### Patch Changes

- 8d6599e: Added registeredShaBlock field to UserEvent schema and type definition.
- 8d6599e: Added support for 422 Unprocessable Entity response to the getNamedSandbox endpoint and related types.

## 1.22.2

### Patch Changes

- a41c648: Added optional commitMetadata field to headInfo in userEvent schema and type definitions.

## 1.22.1

### Patch Changes

- 1e8f769: Added 'reasoning' and 'tool-use' to supported features in aiGatewayVirtualModelConfig's 'has' property.

## 1.22.0

### Minor Changes

- 9522f1c: Added the deploymentStorageRollout property to the Team schema with associated enums and related fields for Phase 2 Pro deployment-storage pricing rollout.

### Patch Changes

- 9522f1c: Escaped quotes in the getProjectsQueryBuildMachineTypesSchema and GetProjectsQuery description for clarity.
- 9522f1c: Updated the description for the ACL action enum for improved clarity regarding checkPermissions and legacy includePermissions.

## 1.21.0

### Minor Changes

- 918e849: Added deployment-protection-access-requests as a new event type in userEventType and listEventType enums.

### Patch Changes

- 918e849: Added optional scope: 'organization' to certain event payloads in userEventSchema and UserEvent types.
- 918e849: Added new shapes to userEventSchema to support additional ssoProtection payload variants.

## 1.20.2

### Patch Changes

- 731016c: Added HTTP 409 conflict response type to PatchTeam endpoint.
- 731016c: Added new user event type 'organization-emu-domains-merged'.
- 731016c: Added new event shape to UserEvent for organization emu domain merges.
- 731016c: [BREAKING] Removed 'requires' field from AiGatewayVirtualModelConfig and removed 'priority' as an option for 'selector'.
- 731016c: Added HTTP 429 rate limit response type to UpdateAiGatewayVirtualModelConfig and UpdateAiGatewayVirtualModelConfigBySlug endpoints.

## 1.20.1

### Patch Changes

- 12929b7: Added triggerType and triggerData fields to ConnectCreateConnectorRequest for more detailed trigger configuration.
- 12929b7: Added architecture field to NamedSandbox, Session, and Snapshot types to specify CPU architecture.
- 12929b7: Added organization-avatar-update as a supported user event type.

## 1.20.0

### Minor Changes

- 695a9e3: Add support for user event objects representing changes to virtual model configuration with a changedFields array and virtualModelConfig object.

## 1.19.3

### Patch Changes

- b7a96b5: Added new event types: organization-sso-enforced, organization-update-account-flow-dismissed, and organization-update-account-flow-triggered to user and event type enums.
- b7a96b5: Added optional createdBy field to AiGatewayVirtualModelConfig to indicate the user or app that created the VMC.
- b7a96b5: Expanded the description of updatedBy in AiGatewayVirtualModelConfig to include app IDs as well as user IDs.
- b7a96b5: Added new user event schemas and types related to organization SSO enforcement and organization account flow triggers and dismissals.

## 1.19.2

### Patch Changes

- 99d9175: Removed the 'AiGatewayApiKeyOwnedBySelf' team permission and added a new 'AiGatewayUser' team permission to relevant schema and types.

## 1.19.1

### Patch Changes

- 61d28f5: Added 'read-write:schedule' and 'read:schedule' permissions to user event schemas and types.

## 1.19.0

### Minor Changes

- 6d8b5e7: Added a new user event type 'sandbox-signed-commit-identity-configured'.

### Patch Changes

- 6d8b5e7: Extended the UserEvent type with new fields for the 'sandbox-signed-commit-identity-configured' event.
- 6d8b5e7: Added 502 status response types to multiple sandbox-related endpoints (V2, V3, V4, ByNameFork, update, getNamedSandbox).

## 1.18.1

### Patch Changes

- aac170b: Add a new user event payload variant for organization EMU team updates with enabled, organizationId, teamId, and teamSlug fields.
- aac170b: Add support for 'organization-emu-team-updated' event type to user, list, and replaced-by event schemas and enums.

## 1.18.0

### Minor Changes

- 3bcb19b: Added new event type 'project-custom-environment-schedules-default-updated' to event schemas and types.

### Patch Changes

- 3bcb19b: Extended user event schema to support enableSchedulesByDefault for project custom environments.

## 1.17.1

### Patch Changes

- 91b3fc9: Reordered properties in ConnectConnector, ConnectConnectorCreateResult, and related types to match schema output and documentation.
- 91b3fc9: Reordered and refactored properties in aiGatewayVirtualModelConfigSchema for improved clarity and consistency.
- 91b3fc9: Updated types for ConnectTriggerDestination and ConnectTriggerConfiguration to match schema changes and improve clarity.
- 91b3fc9: Reordered and refactored properties in types for AiGatewayVirtualModelConfig and PrivateLinkEndpoint for better documentation alignment.
- 91b3fc9: Reordered and clarified properties in user event, team, auth, and related types for better generated documentation consistency.

## 1.17.0

### Minor Changes

- 47e4c0b: Added getBulkPrice API endpoint to retrieve price data for multiple domains in a single request.
- 47e4c0b: Added searchDomains API endpoint to check domain availability and pricing for multiple domain names.

### Patch Changes

- 47e4c0b: Added emojiTldNotSupported error schema to indicate when emoji domains are not supported for a TLD.
- 47e4c0b: Added a knownStale property to ConnectConnector and ConnectConnectorCreateResult types indicating whether the connector package is outdated.
- 47e4c0b: Reintroduced getContactInfoSchema API endpoint for retrieving TLD-specific contact info schema and updated its registration in API paths.

## 1.16.1

### Patch Changes

- 032ab00: Add support for new user event type 'organization-emu-updated' in userEventSchema and related type enums.
- 032ab00: Add new user event payload structure for 'organization-emu-updated' with enabled states, enforced and unenforced team IDs, and trigger reasons.

## 1.16.0

### Minor Changes

- cdfe001: Added support for new user event types: repository-ci-env-variable-create, repository-ci-env-variable-delete, and repository-ci-env-variable-update.

### Patch Changes

- cdfe001: Added userEventPayloadVisibilityEnum and corresponding TypeScript types for CI env variable event payloads.
- cdfe001: Added user event payload structure for repository CI environment variable changes, including fields for provider, organizationId, repository, key, visibility, and changedFields.

## 1.15.1

### Patch Changes

- e7c66cd: Regenerate from the latest Vercel OpenAPI spec, which had stopped generating because a `pattern` ending in a slash broke the zod plugin.

## 1.15.0

### Minor Changes

- 732ae95: Added support for 408 status (Request Timeout) to getSecurityFirewallEvents API responses and types.
- 67b001c: Added a new user event type 'billing-settings-updated'.

### Patch Changes

- 0f58705: Removed duplicate or redundant shared environment variable query parameter schemas.
- 732ae95: Improved schema examples for various fields to use representative values instead of empty objects for better documentation.
- 67b001c: Added support for sandboxStorage in newOwnerFeatureBlocks with defined blocking reasons enum.
- 0f58705: Standardized header and query parameter names to use consistent lower-case and hyphenated format in generated types and functions.
- 67b001c: Added alertThresholds property to various budget-related user event payloads.
- 67b001c: Added changedFields object for user events with a defined enum of changed field types.
- 67b001c: Added support for a 503 error response to the deleteTeam endpoint and related types.
- 0f58705: Renamed schema exports in generated schemas.ts to use PascalCase for header and query parameter names.

## 1.14.2

### Patch Changes

- e85452d: Removed reservedEgressIpAddresses and egressCidrBlock properties from the Network schema and type.

## 1.14.1

### Patch Changes

- 6b51aae: Added 'AiGatewayTranscriptsManager' and 'AiGatewayTranscriptsViewer' permissions to relevant team and user event schemas and types.
- 6b51aae: Added 'ai-gateway-inference-regions-updated' to user event types and event type schemas.
- 6b51aae: Added new payload structure with 'regions' array to user event payload type.

## 1.14.0

### Minor Changes

- 20a8254: Added new KMS Issuers API endpoints for listing, creating, updating, deleting issuers, creating and managing issuer policies, and signing operations.
- 9a8ff0c: Added support for new pricing plan 'flex'.
- 5223c4e: Migrated code generation to kubb v5.
  
  The generated client functions are unchanged — same names, same signatures, same behaviour — so
  calling code needs no updates. Auxiliary type exports were restructured by kubb v5: `*RequestConfig`
  is now `*Options`, and per-parameter types are now grouped (`FooPathBarId` → `FooPath`,
  `FooQueryLimit` → `FooQuery`). Only code importing those helper types directly is affected.
- 139e0e5: Added revokeInstallationCredential endpoint to allow revoking a credential for an installation.

### Patch Changes

- 9a8ff0c: [BREAKING] Changed ReasonEnum to only include 'limits-exceeded'.
- 9a8ff0c: Added optional 'deploymentId' for build machine selection events.
- 9a8ff0c: Added ability to enable polyrepo branch routing on microfrontends group updates.
- 139e0e5: Added support for optional teamId and slug query parameters for createConnector, deleteSandbox, and getSecurityFirewallEvents endpoints.
- 20a8254: Removed the experiment property from the Flag type schema and interface.
- 139e0e5: Corrected and clarified some schema descriptions, enums, and field orderings in various user event payloads.
- 139e0e5: Added new event types such as domain-ech-change and integration-configuration-credential-revoked for user events.
- 9a8ff0c: Updated description for updateMicrofrontendsGroup endpoint to cover all group settings.
- a113c84: Added BuyCreditsStatus409 response type to the buyCredits API and related types.
- 20a8254: Added new options and fields on the user event and named sandbox types including support for associating events with users and Connex network policy details.
- 139e0e5: Added incoming triggers configuration and trigger destinations schemas for connectors.
- 9a8ff0c: Fixed export and order of enum keys and types for image detail/list item status for VCR images, and removed 'vhs' fields from image schemas/types.
- 139e0e5: Added reservedEgressIpAddresses field to the Network type and schema.
- 20a8254: Added new enum values and event types related to global config events and permissions.
- 20a8254: Added new possible status code 422 for requestPromote endpoint.
- 9a8ff0c: Added 'speedInsightsFree' block state to AuthUser feature blocks.
- 20a8254: Added full type and schema support for KMS Issuer API endpoints in the generated client.
- 139e0e5: Removed the importConnectorTokens and createConnectorInstallationRequest endpoints from the API.
- 9a8ff0c: Added new event types and event fields for project speed insights, tracing, and experiments.
- 9a8ff0c: Added optional tracing block details to feature blocks.
- a113c84: Added hobbyWarningV2At100SlackSentAt field to the UserEvent schema and type.
- 9a8ff0c: Added failover regions to NamedSandbox and available regions to Snapshot schemas.

## 1.13.0

### Minor Changes

- f484ddd: Added ai-gateway-auto-reload-updated and ai-gateway-credits-purchased as user event types.
- f484ddd: Added experiment-created, experiment-transitioned, and experiment-updated as user event types.

### Patch Changes

- f484ddd: Updated flagSchema.experiment to a new structure with base, weights, defaultVariantId, and exposureLogging fields.
- f484ddd: Removed deprecated experiment-related enums and types from the flag and experiment schemas.

## 1.12.0

### Minor Changes

- 2447c9a: Added the rotateInstallationCredential endpoint, types, and schemas to rotate installation credentials.
- 15076bc: Added support for v4 sandboxes creation with createSandboxesV4.
- 15076bc: Added v3 versions of sandbox snapshot and fork functions: createSandboxesSessionsBySessionIdSnapshotV3 and createSandboxesByNameForkV3.

### Patch Changes

- e8282a5: Added optional fields isSystemInitiated and reason to UserEvent's plan update event schema.
- 15076bc: [BREAKING] Renamed createSessionSnapshot to createSandboxesSessionsBySessionIdSnapshotV2 and createSandboxesByNameFork to createSandboxesByNameForkV2.
- e8282a5: Updated reasonEnum with new values related to plan change reasons for user events.
- c24dbe7: Added previousTeamRoles, teamRoles, previousTeamPermissions, and teamPermissions fields to the UserEvent type and schema.
- 2447c9a: Added providerOptions field to AiGatewayVirtualModelConfig for per-provider AI SDK options.
- d34bf91: Add speedInsightsFreeUsageAlert field to userEventSchema to track notifications for Speed Insights free allocation usage.
- d34bf91: Add speedInsightsFree field to userEventSchema to pause Speed Insights free data ingestion when allocation is exhausted.
- 7422258: Updated description for sandbox region to clarify it refers to the pinned region rather than the configured region.
- 4302880: Renamed property 'edgeConfigSchema' to 'globalConfigSchema' in userEventSchema.
- 15076bc: Removed previously exported types and schemas for createSessionSnapshot and createSandboxesByNameFork; added corresponding v2, v3, and v4 variants.
- 2447c9a: Added support for integration-configuration-credential-rotated user event type.
- 2447c9a: Added aiGatewayProviderOptionBagSchema and related AiGatewayProviderOptionBag type for arbitrary per-provider AI SDK options.

## 1.11.0

### Minor Changes

- c30dfc5: Added new enums, such as 'contextEnum', 'basisEnum', and 'mxOutcomeEnum' to better type user and authentication events.
- c30dfc5: Added several new object shapes/fields to user event schema for tracking more granular admin and security activities.
- c30dfc5: Added 'WorkflowDecryptor' as a possible team permission value in multiple schemas and types.
- c30dfc5: Added new fields for login session tracking and MFA flows in various user event types.
- c30dfc5: Added new admin-related user event types and their support to schemas and types.

### Patch Changes

- c30dfc5: [BREAKING] Docker registry API now restricts team slug to be a team slug only, not a team ID, changing relevant pattern match and descriptions.
- c30dfc5: Improved description for directory sync removals in removeTeamMember endpoint.

## 1.10.0

### Minor Changes

- ee644e4: Added API endpoints for managing AI Gateway Virtual Model Configs, including create, get, update, delete, and list operations.
- c26f0e1: Added support for 'cursor-origin-now-comment' event type to the userEvent schema and type definitions.

### Patch Changes

- c26f0e1: Added 'validation' as a possible value for the 'failureStage' field in userEvent schema and types.
- ee644e4: Updated schema and type pattern for team slug validation to accept team IDs in Docker repository endpoints.
- c26f0e1: Made 'sourceRepo' field nullable in userEvent schema to account for generated content.
- ee644e4: Added types and schemas for AI Gateway Virtual Model Configs and related enums.

## 1.9.2

### Patch Changes

- 854f11f: Add max length and regex validation for snapshotId parameters in get and delete session snapshot schemas.
- 4328969: Renamed EdgeConfigItem, EdgeConfigItemValue, and EdgeConfigToken types to GlobalConfigItem, GlobalConfigItemValue, and GlobalConfigToken.
- 4328969: Renamed edgeConfigItemSchema, edgeConfigItemValueSchema, and edgeConfigTokenSchema to global equivalents in exports.
- 854f11f: Update type definitions for GetSessionSnapshotPathSnapshotId and DeleteSessionSnapshotPathSnapshotId to include max length, regex pattern, and improved examples.

## 1.9.1

### Patch Changes

- 760ff59: Added 'region' field to the Drive type and schema.
- 760ff59: Added handling for 404 response to getProjectTrace endpoint and its response types.
- 4605a05: Added teamDisjunctiveProductionSecretPolicyEnum and TeamDisjunctiveProductionSecretPolicyEnumKey types to support policy configuration for production secrets.
- 090a072: Added new event types 'custom-metric-metadata-deleted' and 'custom-metric-metadata-updated' to userEventSchema and related enums.
- 4605a05: Added enforce-disjunctive-production-secrets as a supported event type in enum schemas and event type constants.
- 4605a05: Added disjunctiveProductionSecretPolicy field to Team type for specifying if production secrets must differ from preview or development.
- 090a072: Extended UserEvent type to include a new variant with 'metricName' property and additional fields.
- 760ff59: Added 'sandbox-drive-created' and 'sandbox-drive-deleted' event types to user event schemas and types.

## 1.9.0

### Minor Changes

- bb0d319: Added API endpoints for managing repository permissions, including adding, removing, listing, and clearing permissions for VCR repositories.
- bb0d319: Introduced v3 Sandboxes API endpoint and types, with clarified behavior from v2.
- bb0d319: Added new Docker Registry v2 API endpoints for blobs, manifests, and tags operations on repositories.

### Patch Changes

- bb0d319: Improved error responses and allowed values on several endpoints, for example, new possible DELETE status codes on DeleteRoutes and searchRepoStatus502.
- bb0d319: Removed unused status code 500 from updateProject and updateSessionNetworkPolicy responses.
- bb0d319: Added support for new event types and properties to the user event schema, including AI gateway events, compliance events, login events, and VCR repository visibility change.
- bb0d319: Added support for new team billing plan information to the Team type and schema.
- bb0d319: Added support for more API key metadata and new enum values to various event schemas.
- bb0d319: Extended GetProjectsQueryBuildMachineTypes docs for elastic selection.
- bb0d319: Added support for new provider 'cursor-origin' in searchRepo, billing plans, and events payloads.

## 1.8.3

### Patch Changes

- a00e971: Added support for user event objects containing 'periods' array with details about periodNumber, percent, startDate, and endDate.
- 90c675f: Updated description for region field in namedSandboxSchema and associated types for clarity regarding configuration and session reporting.
- 1bad2e6: Added support for 500 Internal Server Error response to createConnector API and related types.
- a00e971: Added new event type 'update-account-flow-triggered' to user events and event types.
- a00e971: Added support for user event objects containing an optional 'teamName' property.
- 90c675f: Added serverlessFunctionMaxDuration field to userEventSchema, authUserSchema, and related types.
- a00e971: Updated description for NamedSandbox 'region' property for improved clarity.
- a00e971: Added new event type 'marketplace-flex-commit-opt-in' to user events and event types.
- 6119db5: Updated the description for the NamedSandbox.region field to clarify how the region is determined and to note reporting via session.region.

## 1.8.2

### Patch Changes

- ddaee23: Added the optional field connectSrcNotificationsEnabled to relevant types and schemas.

## 1.8.1

### Patch Changes

- 1c0896c: Added support for new possible data shapes in UserEvent for project widget preferences and OIDC policy lifecycle events.
- 1c0896c: Added new user event types related to MFA: 'user-mfa-challenge-failed' and 'user-mfa-change-failed'.
- 1c0896c: Added 'basic' option to the build machine enums (defaultEnum, previousEnum, nextEnum, teamResourceConfigBuildMachineDefaultEnum).
- 1c0896c: Added 'projectCardWidgetPreferences' property to UserEvent data.
- 1c0896c: Added new widgetEnum and corresponding type WidgetEnumKey.
- 1c0896c: Added additional actions to actionEnum for passkey and TOTP management.
- 1c0896c: Added support for new user event type: 'project-card-widget-preference-updated'.
- 1c0896c: Added new user event types for OIDC policy lifecycle: 'oidc-policy-created', 'oidc-policy-deleted', 'oidc-policy-updated', and 'oidc-policy-used-to-obtain-app-token'.

## 1.8.0

### Minor Changes

- 71ed713: [BREAKING] Renamed Edge Config endpoints, types, and schemas to Global Config throughout the API.

### Patch Changes

- 71ed713: Added support for new AI Gateway user event types and related enums such as ai-gateway-budget-default-updated and ai-gateway-scope-budget-updated.
- 71ed713: Added scopeTypeEnum, allocationEnum, and decisionEnum to better model allocation and decision settings in API types.
- 71ed713: Made the projectId parameter in generateFirewallRule endpoint optional.
- 71ed713: Added support for handling the HOBBY_ALLOCATION_PAUSED reason in user blocking and soft-block reasons, including associated metadata about the pause.
- 71ed713: Added new user event types related to compliance document downloads and team agent billing migration decisions.

## 1.7.2

### Patch Changes

- 5a7383e: Added support for 422 Unprocessable Entity response to the createConnector endpoint and related schemas/types.

## 1.7.1

### Patch Changes

- 23a3891: Added new event type 'project-sandbox-config-updated' to userEventSchema and related type enums.
- 23a3891: Added support for 'project-sandbox-config-updated' event with projectId, projectName, optional region, and optional failoverRegions fields in UserEvent type.

## 1.7.0

### Minor Changes

- b6c66b0: Updated and added values to event type enums, including new event types such as integration-resource-redis-command-executed, kms-issuer-key-activated, kms-issuer-key-created, and team-collaboration-settings-updated.
- b6c66b0: Added new requestKindEnum and approvalScopeEnum types.
- b6c66b0: Added createConnectorInstallationRequest API endpoint for creating connector installation requests.

### Patch Changes

- b6c66b0: Added support for a 502 error response in createConnector endpoint.
- b6c66b0: Added updatedBy field to Flag type.
- b6c66b0: Added new fields and refined descriptions to Team and TeamLimited types, such as orgRootTeamId and improved parentId description.
- b6c66b0: Removed status 412 responses from flag and flag segment related endpoints (create, update, delete).
- b6c66b0: Added egressCidrBlock property to Network objects.

## 1.6.0

### Minor Changes

- cba2834: Introduce envEnum and ProjectScopeEnumKey types and export them from the API.
- cba2834: Extend UserEvent type to support project tracing configuration properties, including sampling, env, and requestPath fields.
- bb62c52: Added createSandboxesByNameFork API endpoint to allow forking a named sandbox.
- cba2834: Add new event types 'tracing-configured' and 'tracing-disabled' to user events and event type enums.
- ea20a7a: Removed the 'team-emu-account-split' event from userEvent and event types.
- ea20a7a: Added support for HTTP 410 Gone error responses across all API endpoints, updating types, schemas, and error unions accordingly.
- cba2834: Add projectScope property to relevant UserEvent objects to indicate scope of a project.

### Patch Changes

- 99d8505: Updated documentation for userEventSchema.resourceLimits to clarify override behavior.
- 0bbdb96: Added support for the 'vcr-repository-permission-added' event type in schemas and types.
- 048039f: Added a new event data structure for 'edge-cache-dangerously-delete-immutable-static' with projectId, projectName, and path fields to the user event type.
- cd19b05: Renamed 'packs' to 'purchasedAmount' and 'prevPacks' to 'prevPurchasedAmount' in UserEvent type and schema.
- 710c19f: Add support for `vcr-repository-permission-removed` event type in user event schemas and types.
- bb62c52: Added buildRegion property to staticIps objects in UserEvent type.
- 99d8505: Expanded userEventSchema.resourceLimits to support both token-bucket and ramp admission limit overrides.
- c608b55: Added the 'code-owners-config-updated' event type to user event and event type schemas.
- 710c19f: Update getRepositoryImage parameter from `imageId` to `imageIdOrDigest` throughout the API.
- b188c4b: Added support for user events 'page-integrity-script-approval-rule-created' and 'page-integrity-script-approval-rule-deleted' to schemas and types.
- cd19b05: Added support for 429 response in getInvoice related types and response schemas.
- b188c4b: Added new object shape for user event details related to script approval rule creation and deletion, including projectId, projectName, pattern, and justification.
- 0bbdb96: Extended UserEvent type with a new structure for repository permission sharing details.
- cd19b05: Added GetInvoiceStatus429 type and schema for 429 responses on getInvoice endpoint.
- 710c19f: Allow fetching a repository image by either internal id or manifest digest in getRepositoryImage function.
- 46cbc1d: Added support for the 'vcr-repository-permissions-cleared' event type to schemas and type definitions.
- ea20a7a: Allowed the 'region' field in the Snapshot type to be optional instead of required.
- c608b55: Added detailed payload for 'code-owners-config-updated' user event including previous and next config states.
- d58fd00: Added optional 'environments' array field to userEventSchema and UserEvent type.
- 710c19f: Update API route from `/images/{imageId}` to `/images/{imageIdOrDigest}` for getRepositoryImage.
- cd19b05: Added optional configChangeCount and configChanges properties to UserEvent variants in type and schema.
- c608b55: Added 'self_serve_recovery' as a new method for MFA state change events.
- 048039f: Added support for the 'edge-cache-dangerously-delete-immutable-static' event type to the user event and event listing schemas and types.

## 1.5.0

### Minor Changes

- 97371ea: Added createTraceSession endpoint to mint session JWT tokens for trace sessions.
- 6acb651: Added generateFirewallRule endpoint to generate firewall rules from natural language.
- 97371ea: Added createApiKeys endpoint for API key creation.
- 6acb651: Added getProjectToken endpoint to generate project OIDC tokens.
- 97371ea: Added getProjectTrace endpoint to fetch OTEL traces for Vercel CLI requests.
- 6acb651: Added replaceDomainsByDomainRecords and getDomainsRecordsByRecordId endpoints for domain records management.
- 6acb651: Added getCerts endpoint to retrieve certificates.
- 6acb651: Added createObservabilityQuery, getObservabilitySchema, and getObservabilitySchemaByMetricId endpoints for observability features.
- 6acb651: Added getSecurityFirewallConfig, deleteSecurityFirewallConfigByConfigVersion, and createSecurityFirewallConfigByConfigVersionActivate endpoints for firewall config management.
- 8de7f34: Added createWebInsightsToggle API endpoint for toggling Web Insights.
- 97371ea: Added endpoints getStorageStoresById, createStorageStoresBlob, and deleteStorageStoresBlobById for storage store and blob management.
- 8de7f34: Added createSpeedInsightsToggle API endpoint for toggling Speed Insights.

### Patch Changes

- 97371ea: Added APIKey and APIKeyQuota types for API key metadata and quota information.
- 21a5534: Added optional 'image' field to NamedSandbox schema and type with digest-pinned container image reference.
- 03d6dde: Added optional 'organization' object to 'accountUpdateContext' in AuthUser schema and type.
- 6acb651: Extended user event and event type schemas to support new compliance and KMS issuer related events.
- 97371ea: Added new 'organization-team-delete' event type to event schemas and enums.

## 1.4.0

### Minor Changes

- 58de52d: Add types and schemas for AI Gateway rule management, including AiGatewayRule and AiGatewayRuleList.
- 58de52d: Add API methods for creating, listing, updating, and deleting AI Gateway routing rules.

### Patch Changes

- 8981f4d: Added detailed project and packs fields to UserEvent data payloads.
- 8981f4d: Added new event type 'custom-environments-settings-updated' to user and event type schemas.
- 1a8105d: Added optional 'reason' field to Unauthorized schema and type.
- 58de52d: Add AiGatewayBudgetManager to team permissions enums.
- 8981f4d: Removed optional 'organizationId' and 'organizationSlug' fields from the event payload schema for slugs.
- 8981f4d: Added new event type 'organization-team-create' to user and event type schemas.

## 1.3.1

### Patch Changes

- 0f049ed: Added shouldShowEnterpriseManagedWelcome optional field to AuthUser and AuthUserLimited types and schemas.
- 0f049ed: Added optional organizationId and organizationSlug fields to UserEvent type and schema.

## 1.3.0

### Minor Changes

- 3e3d531: Add new API endpoints for managing Vercel Container Registry (VCR) repositories, images, and tags, including create, list, get, and delete operations.
- b36dc5b: Added optional status filter to listSandboxes API to allow filtering sandboxes by status (running, stopping, stopped).
- 3e3d531: Add API endpoint to delete all cache artifacts for a user or team.
- a61978e: Added enforcementScopeEnum and EnforcementScopeEnumKey types.
- 3e3d531: Add endpoint to start a rolling release for a deployment.
- a61978e: Added user-emu-account-deleted to user event types.
- a61978e: Added enforcementScope to policies in user event schema.
- 3e3d531: Add new API endpoints for web analytics including aggregate and count for pageviews and custom events.

### Patch Changes

- a61978e: Removed support for 402 error status from deleteDrive and listDrives endpoints.
- 3e3d531: Correct the type of getProject path parameter to always be a string.
- 3e3d531: Update descriptions and documentation for several API route parameters and responses for clarity.
- a61978e: Removed support for 409 and 500 error statuses from deleteRoutes endpoint.
- ea9c485: Added new 'external' type to user event actors with optional email field.
- ea9c485: Added new object to UserEvent type for passport access grant details including project, environment, and connector information.
- 3e3d531: Add new user event types, permissions, reason enums, and additional fields to schemas related to user events, team memberships, and commands.
- e21aaad: Added support for the 'organization-delete' event type to schemas and types.
- ea9c485: Added 'read:firewall' and 'read-write:firewall' permissions to user event schemas.
- ea9c485: Added support for the 'passport-access-granted' event type in user and event schemas.

## 1.2.0

### Minor Changes

- 613bb12: Added new event types for ai-gateway private models and private providers to user and event schemas.
- 613bb12: Added new permissions for ai-gateway private models to user and event types.

## 1.1.1

### Patch Changes

- 0551aea: Added 'emu-member-removed-unverified-domain' to user event types and schemas.
- 0551aea: Added CreateDrainStatus402, UpdateDrainStatus402, and TestDrainStatus402 error responses and schemas for drain-related API endpoints.

## 1.1.0

### Minor Changes

- b2fc752: Refactor all sandbox-related API function names and route paths to use new 'Sandboxes' naming conventions and simplified URL structure.
- 0713a20: Added support for new user event types: 'ai-gateway-api-key-created', 'ai-gateway-api-key-deleted', and 'strict-shareable-links'.
- 4f32a2a: Add support for the v2 sandboxes API with new endpoints for managing named sandboxes, sessions, commands, filesystem access, network policy, and snapshots.
- bfdc77f: Add buyCredits API endpoint for purchasing Vercel team credits and related types and schemas.
- 0459364: [BREAKING] Removed all v1 Sandbox and Snapshot endpoints and types from the API.
- 77785a5: Added new user event type 'project-consolidated-git-commit-status-updated' with related data structure.
- 2053ddf: Added a new variant to the UserEvent type and schema to include authentication methods, geolocation, user agent, environment, OS, and MFA factors information.
- 6e270cb: Added RateLimitNotice schema and type.
- c3a43ee: Add listEventTypes endpoint to allow listing all user-facing event types with descriptions.
- 5fbafa4: Add types, schemas, and API endpoints for Secure Compute networks, including list, create, delete, update, and read operations.
- 1e823d5: Added Drains endpoints for log drains: create, retrieve, update, delete, and test Drains.
- f3afc7b: Add support for the 'vercel-push' job type in the user event schema.
- 08045de: Added connector API endpoints: createConnector, getConnectorToken, and createConnectorAuthorizationRequest.
- c3a43ee: Add getTld endpoint to fetch metadata for a specific TLD.
- 2145558: Introduced new webhook event types, event categories, integration transfer payloads, and detailed type enumerations in user event types.
- 4f32a2a: Add new schema and TypeScript types for named sandboxes, sessions, and session commands to support the v2 API.
- 9b46913: Removed CreateSecret402 and GetSecret404 error types from API methods, types, and schemas.
- 767c9bb: Added payload structure for domain-zone-change event, with domain and zone details.
- caa2d51: Added GET /v1/billing/contract-commitments endpoint to retrieve FOCUS v1.3 compliant contract commitments for a team.
- c28ed6f: Add listEventTypes API endpoint to list user-facing event types with descriptions.
- c3a43ee: Refactor ProjectsService: remove updateProjectDataCache and related types; add new rollback and update-description methods, and internal reordering.
- 913931d: Added support for new user event type 'team-domain-verification-deleted'.
- a9bae26: Allowed 'blob', 'postgres', and 'redis' fields in user events to use new blockReason variants and support a union type for block reasons.
- 6e270cb: Added reusable error schemas and types (VercelBaseError, VercelForbiddenError, etc).
- 064d3ce: Extended user event schema with privateLinkEndpoint event details.
- 7d5a055: Added new functions and types for session filesystem, commands, snapshots, and network policy operations.
- f359eaa: Added new enum type TargetEnumKey and targetEnum (with 'production' and 'preview' values) to the API.
- 85b4770: Add Sandboxes API: endpoints for managing, executing commands in, and handling files and snapshots inside Vercel sandboxes.
- 7a14bfe: Add support for 'json' type to feature flags kind and update documentation accordingly.
- cb12246: Added new user event type 'access-group-updated' to the userEventTypeEnum.
- 4e6f6ee: Add claimDomainOwnership endpoint to allow domains to be claimed after TXT verification is completed.
- 2145558: Added new fields and enums for snapshot, named sandbox, flags, and team schemas/types, e.g., keepLastSnapshots, mounts, snapshot creationMethod, teams' requireVerifiedCommits, and more.
- 14d5c8c: Added new possible shapes to userEventSchema and UserEvent type for 'endpoint' and 'prev/current' objects with AWS service details.
- c8d4e51: Extended UserEvent type to handle details for 'aliases-assigned' events, including projectId, aliasCount, and optional deployment data.
- 4be1a80: Added the GET /v1/installations/{integrationConfigurationId}/resources/{resourceId}/experimentation/edge-config endpoint to fetch the contents of a user-provided Edge Config when Edge Config syncing is enabled.
- 2f6c552: Added new endpoint to update the description for a rollback via PATCH /v1/projects/{projectId}/rollback/{deploymentId}/update-description.
- b19d006: Added a new projectRoutes API group for routing rule management, including endpoints for getting, staging, adding, deleting, editing, and generating project routing rules, as well as managing routing rule versions.
- c3a43ee: Add finalizeInstallation endpoint for partners to finalize marketplace installations and allow uninstall.
- 1a2bedb: Added getDomainContactVerification API endpoint to get registrant contact verification status for a domain.
- 2f6c552: Added new requestRollback endpoint to allow users to rollback to a deployment.
- 85b4770: Add Feature Flags API: endpoints for creating, updating, listing, and deleting feature flags, segments, and settings for projects and teams.
- a5c0940: Add uploadProjectAvatar API endpoint to allow uploading a project avatar image.
- c3a43ee: Add gETV1InstallationsIntegrationConfigurationIdResourcesResourceIdExperimentationEdgeConfig endpoint to fetch edge config data for experimentation resources.
- 1e823d5: Added endpoints for configuring Static IPs in a project and client certificate management for mTLS egress auth.
- 0713a20: Added new team property 'strictShareableLinks' to indicate when shareable links require Owner role.
- f3afc7b: Add 'vercel' as a valid git provider and credential type in relevant enums and schemas.
- 767c9bb: Added payload structure for deployment check events, including project and check details.
- 7eb8091: Added new payload objects for invoice refund and modification events, including fields for invoice IDs, refund reasons, line item count, and settlement method.
- 7eb8091: Added new user event types 'invoice-modified' and 'invoice-refunded' to the user event schema and types.
- c3a43ee: Add listBillingCharges and listContractCommitments endpoints to provide billing charge and contract commitment data.
- 767c9bb: Added new user event types: deployment-check-created, deployment-check-deleted, deployment-check-updated, and domain-zone-change.
- 7eb8091: Introduced 'payloadSettlementMethodEnum' with values 'refunded-paid' and 'credited-paid'.
- ec6d9df: Added a new enum type and key for data cache excess billing enabled state.
- 77785a5: Added API method to list projects disabled for Observability Plus for a team.
- 750dcd9: Add support for a new UserEvent variant containing project Git provider migration details with previous and next fields.
- 35e6b76: Add listFlagsV2 endpoint to retrieve feature flags for a project with advanced filtering and pagination support.
- b2fc752: Deprecate old session-based and team-based query parameter support in sandbox endpoints in favor of new models.
- 064d3ce: Added 'privatelink-endpoint-created' to user event types and schema.
- 7d5a055: [BREAKING] Replaced all /sandboxes endpoints with new /v2/sandboxes endpoints and renamed related types and functions.
- b2fc752: Update schemas and types to match new Sandboxes API models, including parameter, response, and status changes.
- 77785a5: Added API method to update Observability Plus disabled state for a single project.
- 064d3ce: Added tldNameSchema and TldName type for TLD names.
- 2145558: Added more API response fields, including new event types, payload formats, enumerators, snapshot metadata, event categories, and more in schemas/types.
- 966252f: Added getTld endpoint to retrieve metadata for a specific TLD.
- aecc336: Added support for microfrontends management, including group creation, listing, updating, and deletion APIs.
- 3b019a4: Added support for projectIds:'all' in UserEvent integration payloads.
- 906eeca: Added the finalizeInstallation endpoint to allow partners to mark an installation as finalized.
- 6f1ce8f: Add new user event type 'team-default-build-machine-updated' to userEventSchema and types.
- 08045de: Added new domain endpoint: getDomainProjectDomains to list project domains by apex domain.
- 08045de: Added drives API endpoints: listDrives, getOrCreateDrive, and deleteDrive for sandbox drives management.
- 9b46913: Removed deprecated 'id' and 'projectId' fields from GetSecretsQueryParams type and related schemas.
- 1a2bedb: Added new query parameters createdBy and maintainerIds to listFlagsV2 and listTeamFlagsV2 endpoints for improved filtering.
- b2fc752: Remove legacy sandbox, session, snapshot, command, and file-system types and exports; add new replacements for the Sandboxes API.
- 913931d: Added optional 'nsnbSideEffect' property to several Job event payloads.
- 1e823d5: Removed deprecated deprecated buyDomain function and related API types.
- a6aa4d7: Added pagination and search support to the listFlags API endpoint, including 'limit', 'cursor', and 'search' query parameters.
- 1e823d5: Added shared environment variable endpoints for teams: create, list, update, delete, retrieve by id, and unlink from project.
- 1e823d5: Added endpoint for team Directory Sync role mappings update.
- 8736008: Added new endpoints for managing project checks and deployment check runs, including list, create, get, update, and delete operations.
- 8ac6fd7: Added new event object types to userEventSchema, including analytics, domain, export, file, rule, and edge config related events.
- a9bae26: Added 'hard_blocked' as a possible value for blockReason in multiple resource-related schemas and types.
- 74ad091: Migrate OpenAPI clients to SferaDev monorepo with improved build configuration, updated dependencies, and enhanced TypeScript support.
- a7b919a: Added new user event types: team-domain-verification-created, team-domain-verification-verified, and team-emu-updated.
- 924e0f2: Update the List Auth Tokens endpoint from /v5/user/tokens to /v6/user/tokens.
- 0713a20: Added a new user event payload for API key objects to the UserEvent type.
- 35e6b76: Add listTeamFlagsV2 endpoint to retrieve all feature flags for a team across projects with advanced filtering and pagination support.
- c3a43ee: Add pATCHV1ProjectsProjectIdRollbackDeploymentIdUpdateDescription endpoint to update rollback descriptions.
- c8d4e51: Added support for the 'aliases-assigned' user event type to schemas and types.
- 1e823d5: Added integration, billing, and git-related endpoints: marketplace billing plan listing, resource/project connections, update installation, git namespaces, and repo search.
- f3caeb1: Added tags field to flag schema and allowed filtering flags by tag in list flags and list team flags APIs.
- 27caa3f: Added new user event types for storage transfer actions: 'storage-transfer-in-success', 'storage-transfer-out-success', and 'storage-transfer-request-created'.
- ec6d9df: Added new enum types and keys for enhanced builds, remote caching, SAML enforcement, membership states, roles, team permissions, and origin in team-related types.
- 4e6f6ee: Add getDomainVerificationRecord endpoint to retrieve the TXT record needed to verify domain ownership.
- 924e0f2: Add 'revokedAt' property to AuthToken type and schema.
- c3a43ee: Add requestRollback endpoint to allow projects to rollback to a deployment.
- 1e823d5: Added bulk redirects endpoints: staging, editing, deleting, restoring, versioning, and promoting project-level redirects.
- 08ab590: Added a new user event type 'project-passport-updated'.
- 1e823d5: Added endpoints for edge cache tag/image invalidation and dangerous deletes by tag and by src image.
- aecc336: Added endpoints for retrieving and updating microfrontends configuration for projects and deployments.
- 1a2bedb: Added importConnectorTokens API endpoint for importing connector tokens.
- c3290bd: Add support for the 'project-external-rewrite-caching-updated' user event type with corresponding payload.
- f359eaa: Added optional 'id' and 'environments' properties to objects in the 'Team' type for deployment policies and deployment sources.
- 6f1ce8f: Add payload for 'team-default-build-machine-updated' event with optional 'previous' and 'next' machine type fields.
- ad657ce: Added 'env-variable-masked' as a new event type in userEventSchema, listEventTypeSchema, and related enums and types.
- 0211839: Added new permissions related to project protection bypass and project environment variables (non-production and production) to schemas and types.
- caa2d51: Added GET /v1/billing/charges endpoint to retrieve FOCUS v1.3 compliant usage cost metrics for a team.
- 1e823d5: Added Domains Registrar endpoints: supported TLDs, TLD price, domain availability and price, buy domains (single and multiple), renew, transfer-in, transfer status, order info, update auto-renew and nameservers, contact info schema.
- 7d5a055: Added support for additional teamId and slug query parameters to all sandboxes-related API calls.
- 913931d: Added 'machineSelectionType' to build machine-related types and schemas.
- 66a1c7d: Added parentId field to Team and TeamLimited schemas for indicating organization parent.
- 1a2bedb: Added restoreEdgeConfigBackup API endpoint to restore Edge Config backups.
- 00d724a: Added experiment-related properties to the Flag type and schema, including allocationUnit, status, device, metrics, and more.
- 680fedc: Introduced queryTypeEnum and QueryTypeEnumKey for SQL query event classification.
- 7a14bfe: Change 'variants' in flag schema to an array of object instead of detailed variant shape.
- 7d5a055: Removed old sandbox/session/command related function and type exports and replaced them with v2 and new naming convention exports.
- a7b919a: Extended UserEvent schema to support events with enabled and optional domain fields.
- 8c10b95: Added a new variant to userEventSchema and UserEvent type with projectId, projectName, previous, and next objects.

### Patch Changes

- af3ed52: Added payload schemas for chat events including 'chatId', optional 'chatTitle', and 'messageId' for relevant event types.
- 5e38b1b: Fix order of 'id' and 'name' fields in Flag.experiment type definition.
- 9200170: Add optional 'leakedAt' field to AuthToken schema and type to indicate when the token was marked as leaked.
- 770a26c: Added new permissions for integration configuration, integration resource, blob, event, and project flags to permission-related enums and schemas.
- caa2458: Added a new object variant with 'id' and 'url' fields to the UserEvent schema and type definition.
- aecc336: Added a new possible status value 'stopping' to the named sandbox status enumeration.
- b19d006: Added new enum value 'nsnb-hobby-upgrade' to the joinedFromOrigin enums used in user, team, and teamLimited schemas and types.
- 2145558: [BREAKING] Changed the operationsByTag and tagDictionary keys from 'connect' to 'networking'.
- 680fedc: Added 'origin' and 'teamSlug' optional fields to invitation event schema and types.
- c3a43ee: Remove unused error type PatchUrlProtectionBypass500 from patchUrlProtectionBypass endpoint.
- 906eeca: Added runId field to a UserEvent object variant.
- 0b129e5: Added teamDefaultPassportDeploymentTypeEnum and related type export.
- f432baa: Added support for branch matcher details in custom environment objects in the user event schema and types.
- de7684d: Add user event tracking for gitForkProtection property changes in projects.
- 08045de: Added new enum values and properties in types and schemas for enhanced clarity and new features.
- 61feb99: Removed undocumented 410 and 422 error types from ListCommands API errors and types.
- 750dcd9: Change the order of values in the importFlowGitProvider enum to match a new preferred order.
- 2d3e1ea: Added ListCommands410 and ListCommands422 error types to the listCommands API endpoint.
- fb890e9: Added optional isEnterpriseManaged property to AuthUser and AuthUserLimited schemas and types to indicate enterprise management status.
- f3caeb1: Added payload fields for projectId and projectName to additional user event schemas.
- 1a2bedb: Added serverlessFunctionMaxMemorySize to team schema for custom serverless function memory limit.
- ecb9b84: Added new variants to the userEventSchema for additional event payloads, including concurrent builds, provider details, and recovery codes.
- 8ac6fd7: Made projectId and projectName fields optional in several user event object schemas.
- 39bac18: Added projectIds description for resources objects in UserEvent schema and type.
- 0b238c7: Extended the UserEvent type to include new shape for deployment-policy-blocked events with rule name and provenance.
- 2d26df6: Added support for the 'project-program-enrollment-changed' event type in user event schemas and types.
- 0aee180: Added a regex pattern constraint for projectId in GetAllLogDrainsQueryParams to ensure valid project IDs.
- bbc0e17: Rename 'volume' to 'drive' in named sandbox mount objects and update related descriptions.
- 0aee85e: Renamed and refactored the billing charges API from gETV1BillingCharges to listBillingCharges, updating request parameters and types.
- 418f7c1: Removed 'read-write:user' from payloadPermissionsEnum and userEvent schema permissions.
- 6e270cb: Removed the /certs list endpoint and related types and schemas.
- 6a04278: Added new UserEvent object variants for project-related Git information and deployment options.
- 770a26c: Added optional 'cmpOptions' with 'ignoreCase' support to flag and segment conditions.
- 66a1c7d: Added maximum length validation (256) for listFlagsQuerySearch and listTeamFlagsQuerySearch parameters.
- dab89f6: Exported the kindEnum and KindEnumKey from the generated index.
- dab89f6: Added 'kind' as an optional property to certain UserEvent types.
- b5daff8: Added workflowStorage and workflowStep block information to user event schema.
- 2d26df6: Introduced the 'consent' field, with possible values 'granted' or 'refused', to certain project and team event payloads.
- ecb9b84: Made the 'factors' field optional in several user event objects to better reflect the possible payloads.
- c4a01bc: Added 'read:sandbox' and 'read-write:sandbox' permissions to user event schema and permission enums.
- fa0ce4d: Added 'defaultPurchaseType' (with enum values 'standard', 'enhanced', 'turbo') to userEventSchema and authUserSchema.
- cb12246: Added optional fields for teamRoles, teamPermissions, and entitlements to access group event object in UserEvent schema.
- 9211d88: Added recommendation in documentation comments to prefer using 'invalidateByTag' and 'invalidateBySrcImage' methods over 'dangerouslyDeleteByTags' and 'dangerouslyDeleteBySrcImages' for advanced use cases.
- 71c8540: Re-organized imports in the generated API entrypoint to use direct endpoint types and schemas.
- ad657ce: Added support for 'env-variable-masked' object type in UserEvent type definitions.
- 376450a: Added enum types for fields related to automatic code review settings (enabled, scope, includeDrafts).
- 5522d80: Changed CountryCode type from enum to generic string type.
- beb0866: Add new user event schema for enableAffectedProjectsDeployments field for projects.
- 418f7c1: Added skewProtectionBoundaryAt, skewProtectionMaxAge, and skewProtectionAllowedDomains objects to the userEvent schema.
- cb12246: Extended UserEvent schema to support detailed access group updates, including name, team roles, permissions, and entitlements changes.
- 35e6b76: Remove unused deleteSandbox 410, 422, and 500 status responses and related types from the API.
- 33b7c27: Added 'justification' field to multiple user event schemas and types for more detailed event context.
- 924e0f2: Fix 'app' origin enum value position for auth token schema and types.
- bc8b0d1: Add support for 410 and 422 error codes to the createSandbox API response.
- 3d27423: [BREAKING] Removed the updateProjectDataCache endpoint and all related types and schemas.
- c740263: Removed the acceptedPermissionSets and nextAcceptedPermissionSets fields from userEvent schema and UserEvent type.
- b284a0e: Adjusted joinedFrom.origin and related enums to move 'link' and 'import' to the beginning of the list for consistency.
- bced0dc: Added JSDoc comments for nonEmptyString to NonEmptyTrimmedString, EmailAddress, and phone number types in types.ts.
- 9b46913: Removed unnecessary 'headers' property from request calls in secret-related API methods.
- 39bac18: Made userId field optional in UserEvent schema and type.
- 8dd19f3: Added 'use:ai-gateway' permission to user event schemas and permission enums.
- de7684d: Add support for user event tracking on changes to project issuerMode.
- 6e270cb: Removed the /data-cache/purge-all endpoint and related types and schemas.
- 5e38b1b: Add new event type 'project-avatar-update' to UserEvent and event type enums.
- 2384207: Added optional 'snapshotExpiration' property to the NamedSandbox schema and type.
- 47ad788: Add user event schema for functionDefaultTimeout update.
- 4587335: Added CreateDeployment426 error type and schema for deployment creation API.
- d5a6981: Added optional prefix and suffix fields to AuthToken schema for identification.
- 9002dca: Extended UserEvent schema's factors and related enums for authentication origins and improved factor tracking.
- 3148a59: Added 'ai-gateway-api-key-quota-updated' event type to user and list event types.
- 6e3ad47: Added support for handling 429 error (rate limiting) in the getSandbox endpoint.
- 966252f: Added 'nsnb-request-access' to joinedFromOrigin enums in user and team schemas.
- 3b7949f: Added optional nsnbConfig property with preference setting to Team schema and type.
- 3b019a4: [BREAKING] Removed all Secret-related API endpoints and types, including getSecrets, createSecret, renameSecret, getSecret, and deleteSecret.
- 1e823d5: Marked some domains endpoints as deprecated and noted their replacements in summary.
- 5253cb0: Added optional 'history' field to MFA configuration schema to track state changes and relevant details.
- c683e1b: Added optional defaultProjectJobs configuration to the Team schema and types for specifying default lint and typecheck job targets for new projects.
- 4de3206: Refactor all API response types to use new FooResponse, FooStatus, and FooRequestConfig naming conventions.
- de7684d: Add user event tracking for customerSupportCodeVisibility property changes in projects.
- 1e823d5: Added additional error type handling and enhanced error schemas throughout endpoints.
- 33b7c27: Expanded allowed team deployment source types to include 'deploy-hook', 'integration', and 'rest-api'.
- 3148a59: Added support for budget field with limitAmount and refreshPeriod in API key event payloads.
- 0cca541: Extended user event schema and types to support additional payloads for payment methods and subscription actions, including plan cancellation, resumption, mutation, and product aliases.
- 6c1a68b: Refactored mcp.ts to re-export all endpoint functions from components.ts, consolidating API surface and reducing boilerplate.
- c4bf629: Added 'nsnb-invite' value to joinedFromOriginEnum and related enum definitions and schemas.
- 92e10fb: Removed the description comment from CreateSandbox404 schema and type.
- b5daff8: Added enums and types for workflowStorage and workflowStep block reasons.
- 4587335: Added customEnvironmentSlugs field to UserEvent type and schema.
- f3caeb1: Added new user event types: project-delegated-protection-enabled, project-git-commit-status-toggled, project-rolling-release-continued, project-rolling-release-paused.
- 4de3206: Refactor all API parameter types to use new FooPath..., FooQuery..., and FooHeader... naming conventions across the generated interfaces.
- e8970b5: Extended userEventSchema to include new shapes for firewall config events with 'projectName' and 'configVersion' fields.
- 0b129e5: Refined passport fields in user events to use DeploymentTypeEnumKey instead of string.
- ccd031d: [BREAKING] Replaced 'buildMachineType' and 'oldBuildMachineType' fields with 'previousBuildMachineType' and 'nextBuildMachineType', and added 'previousBuildMachineSelection' and 'nextBuildMachineSelection' fields in user event schema.
- f3caeb1: Added support for 426 error response to uploadFile API.
- b284a0e: Reordered enum values across multiple places to match updated canonical order (e.g., actions, scopes, types, environment, trustedIps, clientAuthenticationUsed, commitVerification, from/toAccountType).
- 2384207: Added 'read-write:remote-cache' permission to various permission enums and schemas.
- 08ab590: Simplified buildMachine configuration for team/user resourceConfig objects; only the 'default' property is now recorded, and other per-build fields were removed from team/user schema and types.
- a68644f: Added optional syncState property to SAML SSO and Directory Sync configurations in team and teamLimited schemas to indicate processing state.
- 52113c6: Introduced payloadDirectoryListingEnum and associated type for directoryListing property.
- 048da32: Added import for CallToolResult type from utils/mcp.
- bd25f9b: Renamed payloadActionEnum7 and PayloadActionEnum7Key to payloadActionEnum8 and PayloadActionEnum8Key, and updated references accordingly.
- 08ab590: Removed various build machine related enums and types: purchaseTypeEnum, defaultPurchaseTypeEnum, machineSelectionTypeEnum, and their associated keys and exports.
- 4de3206: Change API error types to use new FooError, FooStatusXXX, and FooResponses naming conventions throughout the generated types and schemas.
- 0aee85e: Added enums and typings for build machine default types and integrated them into user, team, and auth user types and schemas.
- 1a2bedb: Added new types and schemas for contact verification, date string, and bought-too-recently status.
- 2145558: Added new error types (409, 500) to route mutation responses for stageRoutes, addRoute, deleteRoutes, and editRoute APIs.
- 6b31045: [BREAKING] Changed the registrantFieldSchema validation field to accept only strings instead of specific enums or patterns.
- a3f5531: Add 'BLOCKED' as a possible state when filtering deployments by state.
- 3d27423: Expanded countryCode to use a strict enum of ISO 3166-1 alpha-2 codes rather than a string regex.
- 0b238c7: Added ruleNameEnum and ruleProvenanceEnum types for deployment policy events.
- bd25f9b: Introduced payloadActionEnum6 with enabled and disabled values, and corresponding type PayloadActionEnum6Key.
- fbcc6f4: Added optional 'access' property with enum values 'public' and 'private' to userEventSchema and UserEvent type.
- f6e47b5: Added buildQueueConfiguration and oldBuildQueueConfiguration optional fields with enum values to user event schema.
- b284a0e: Moved teams.created property after createdAt in types to match schema order.
- 906eeca: Extended UserEvent type to add support for projectId, scope, source, and expiresAt fields.
- 6e270cb: Allowed arbitrary properties in teamSchema to support unexpected fields.
- 8aaa83b: Added optional networkTransfer field to Sandbox schema for reporting ingress and egress data usage after sandbox stops.
- 262f10e: Added 'read:project-oidc-token' and 'read-write:domain-registrar' permissions to user event schemas and permission enums.
- e2bf205: Added support for UpdateSandbox410 and UpdateSandbox422 error types in updateSandbox endpoint and associated schemas and types.
- a3f5531: Update Deployments API from /v6/deployments to /v7/deployments.
- 4b64934: Added new payload variants to userEventSchema and UserEvent type for plans, trial information, invoice details, email domain, invite code, and trial credits.
- 701bf6d: Extended UserEvent type with new object variant for connector events including optional fields like clientId, projectId, subjectType, fields, triggerDestinationCount, and tokensDeleted.
- 2d26df6: Added support for the 'team-program-enrollment-changed' event type in user event schemas and types.
- 1e823d5: Set query parameter types to properly handle undefined/optional and removed | undefined where not needed.
- 6eeb9a5: Add a new provider-login object form to userEventSchema options, supporting providers github, github-limited, github-custom-host, gitlab, bitbucket, google, and apple.
- 0b238c7: Added new event type 'deployment-policy-blocked' to the user event and event type schemas.
- 6d28773: Added 'read:kms' and 'read-write:kms' permissions to userEventSchema.
- ec6ed6f: Added enum emu to payloadAuthMethodEnum and corresponding types to support new auth method.
- 7119f65: Added isAccountUpdateRequired and accountUpdateContext fields to the AuthUser schema and type.
- fedb792: Added optional 'leakedUrl' and 'suffix' fields to the AuthToken type and schema.
- 0cca541: Added new user event types related to payment methods and subscriptions (payment-method-added, payment-method-default-updated, payment-method-removed, subscription-created, subscription-product-added, subscription-product-removed, subscription-updated).
- 63eb4c1: Introduced PayloadPreviewDeploymentsEnabledEnum type for the previewDeploymentsEnabled property.
- 0534aa5: Update listEventTypes endpoint from /events/types to /v1/events/types for improved consistency and correctness.
- bd25f9b: Added a new object schema to userEventSchema with projectId, projectName, and action fields.
- 701bf6d: Added SubjectTypeEnumKey and subjectTypeEnum for type safety and exported these from the index.
- 5522d80: Improved documentation for updateRollingReleaseConfig to clarify behavior when disabling with resolve-on-disable enabled.
- c3a43ee: Remove deprecated updateProjectDataCache endpoint from ProjectsService.
- 0b129e5: Added 'team-default-passport-updated' event type to user events and event type enums.
- 1bf6bba: Added 'standard' as a valid value for the build machine purchaseType and default enums.
- 0459364: Renamed getSandboxesV2 to listSandboxes and updated related types and schemas for listing sandboxes.
- bc8b0d1: Expand userEventSchema with additional event objects for finer-grained user event tracking, including billing and integration events.
- 7036ae0: Added support for HTTP 500 status response types to multiple API endpoints and their schemas.
- a9bae26: Added and described documentation for the meaning of the 'automated' and 'reason' fields in plan change and member removal event payloads.
- 5e38b1b: Refactor feature flags endpoints to introduce /v2 for projects and teams, and clarify parameter support and return types.
- 2053ddf: Introduced enums and types for various authentication methods and MFA factors in generated types.
- 08045de: Updated internal type and enum orderings for consistency with latest API definitions.
- 0aee85e: Renamed and refactored the contract commitments API from gETV1BillingContractCommitments to listContractCommitments, updating request parameters and types.
- 27caa3f: Added new StoreTypeEnum including 'integration', 'redis', 'postgres', 'edge-config', and 'blob'.
- bc8b0d1: Update list commands API description to clarify returned order is from most recent to oldest.
- c3a43ee: Include optional InviteUserToTeamQueryParams in inviteUserToTeam method and endpoint.
- fae7185: [BREAKING] Removed deprecated checkDomainPrice and checkDomainStatus API endpoints, along with related types and schemas.
- 3e6ad2c: Extended the list of possible values for getBillingPlansQueryParams 'source' field to a defined enum and updated the types accordingly.
- c4bf629: Added 429 (Too Many Requests) error type handling for Deployment and Team access endpoints.
- a5c0940: Add types and schemas for UploadProjectAvatar request and responses.
- aecc336: Introduced new user event type 'v0-chat-ai-usage' and support for related schema changes.
- 5fb9f19: Exported userEventTypeEnum and UserEventTypeEnumKey for event type handling in UserEvent.
- 913931d: Renamed Firewall Events API types, schemas, and functions from all-caps to lower camel case (e.g., GETV1SecurityFirewallEvents to getSecurityFirewallEvents).
- 1a2bedb: Added new event types and properties to user event schemas to support more detailed event tracking.
- 064d3ce: Changed tld field in GetTldPathParams and GetTldPricePathParams from string to unknown.
- 0b129e5: Fixed order of targetEnum to have preview before production.
- c4c7cc7: Added 'platform' to the allowed values for pricingPlan in userEventSchema and pricing plan enums.
- 3092908: Added the teamDpAccessRequestsModeEnum and TeamDpAccessRequestsModeEnumKey to define deployment access request modes for teams.
- 3b019a4: Added UpdateStaticIps409 error type to updateStaticIps mutation errors.
- c3a43ee: Add new error types such as CreateAuthToken404, GetDeployment429, CreateDeployment429, CreateDeployment503, GetTld429, GetTld500, RequestAccessToTeam429, and others to various endpoints for improved error handling.
- 8ac6fd7: Added PROJECT_GUEST as a new possible role in multiple membership and role enums and schemas.
- 0ff227e: Added support for the UpdateNetworkPolicy402 error type in the updateNetworkPolicy endpoint.
- 47ad788: Add user event schema for functionZeroConfigFailover update.
- beb0866: Add new user event schema for sourceFilesOutsideRootDirectory field for projects.
- ec6d9df: Updated Team, TeamLimited, and AuthUser types to utilize new enum keys for enhanced builds, remote caching, SAML enforcement, membership states, roles, team permissions, and origin.
- 08045de: Removed PatchTeamStatus422 and UpdateProjectStatus422 error types from codebase and replaced UpdateProjectStatus422 with UpdateProjectStatus500 for updateProject.
- 3da35b3: Renamed BuyCredits502 to BuyCredits500 in all related types and schemas.
- c3a43ee: Standardize URL parameter concatenation throughout API methods.
- 8c3571d: [BREAKING] Removed support for 'project-delegated-protection-disabled', 'project-delegated-protection-enabled', and 'project-delegated-protection-updated' event types from user event schemas and types.
- 3b019a4: Removed ExchangeSsoToken404 error type from exchangeSsoToken mutation errors.
- 8c10b95: [BREAKING] skewProtectionAllowedDomains is now required in userEventSchema and UserEvent type next object.
- a57b09c: Added support for the 'user-mfa-setup-skipped' event type in schemas and types.
- 0aee85e: Added schema definitions for listBillingCharges and listContractCommitments endpoints and responses.
- 2e88fd6: Added 'read:access-group' permission to the userEventSchema and permissions enums.
- 52113c6: Added new user event type for projects with directoryListing property in userEventSchema and UserEvent type.
- 58d2f79: Added projectId field to several userEventSchema variants and corresponding UserEvent types.
- f2fd5bb: Removed 'read-write:team' from permissions enums and user event schema.
- 724855e: [BREAKING] Made Team.deploymentPolicy.gitSources and Team.deploymentPolicy.deploymentSources arrays instead of objects, and removed id field from their entries.
- 74d981f: Added 'nsnb-auto-approve' as a new option to various joinedFromOriginEnum and related schemas.
- 8aaa83b: Added optional activeCpuDurationMs field to Sandbox schema to report CPU time used after sandbox stops.
- 0713a20: Made all HTTP header parameters for artifact and file upload APIs optional and updated their names to be case-sensitive (e.g., 'Content-Length' to 'content-Length', etc.).
- fa99aa6: Added a new project event type with 'gitLFS' and 'projectId' to user event schema and types.
- 66a1c7d: Removed the publicDeployments field from Team rules and user event schemas.
- 3d27423: Added strictDeploymentProtectionSettings property to the Team type and schema.
- 05b01bc: Added 'github-webhook' to the list of allowed authentication methods and origin enums.
- e8970b5: Added new user event types 'firewall-config-modified' and 'firewall-config-removed' to userEventSchema and userEventTypeEnum.
- 4f32a2a: Rename V1 sandbox listing API function from listSandboxes to getSandboxesV1 for clarity and future compatibility.
- a6aa4d7: Updated the description and summary of the listFlags API method to reflect new filtering and pagination support.
- f3caeb1: Added support for 429 error response to updateObservabilityConfigurationProject API.
- 7a14bfe: Change 'projectName' in UserEvent to always be a string (no longer optional).
- 94a1c6d: Add explicit schemas and types for 200 responses for listBillingCharges and listContractCommitments endpoints.
- cd6129b: Introduced projectsRoleEnum constant and ProjectsRoleEnumKey type for project role handling.
- d5a6981: Reordered createdAt and expiresAt fields in AuthToken schema to align with API changes.
- 08045de: Added new event types and structures to user event schema, particularly for AI Gateway and sandbox drives.
- aba3ab5: Added optional fields 'decision', 'decisionReason', 'duration', 'durationUnit', and 'allocationPercent' to the flag schema.
- 27caa3f: Expanded user event payload schema to include transfer request code, store details, and team information for storage transfer events.
- 0b129e5: Added 422 status handling to patchTeam endpoint and related schemas.
- 6e270cb: Removed the /data-cache/billing-settings endpoint and related types and schemas.
- de7684d: Add user event tracking for project expiration configuration changes.
- 680fedc: Added new event type 'integration-resource-sql-query-executed' to event type enums and schemas.
- dab89f6: Added new kindEnum and KindEnumKey types to represent 'script' and 'connectSrc' values.
- 0b129e5: Changed ordering and optionality of provider fields for GitHub, GitLab, and Bitbucket in Team type.
- af3ed52: Added support for 'v0-chat-created' and 'v0-chat-message-sent' user event types to schemas and types.
- cd6129b: Added new variants to UserEvent type for project domain, redirects, roles, and configuration events.
- 4de3206: Use @type and @example JSDoc comments in all API response, parameter, and object types in generated schemas and types.
- bcf98ce: Added optional isSystemInitiated boolean property to UserEvent payload to indicate if an update was system-initiated.
- 2145558: Added new error types (404, 409, 429, 410, etc.) to various endpoints: sandbox, session, command, team, and project-related APIs to improve error coverage.
- 47ad788: Add user event schema for functionDefaultRegions update.
- dab89f6: Added a new object variant to UserEvent for policies with projectId, type 'connectSrc', and resourceUrl.
- 0713a20: Corrected field descriptions for some query parameters and improved string quoting/escaping for documentation consistency.
- 6eeb9a5: Add payloadProviderEnum and PayloadProviderEnumKey for type safety around provider property.
- 4a18a42: Added optional testAccountExpiresAt field to the userEvent schema and corresponding type.
- 94a1c6d: Refactor ListBillingChargesQueryResponse and ListContractCommitmentsQueryResponse types to use concrete response types instead of any.
- 144fcba: [BREAKING] Removed all client certificate management endpoints and types for project mTLS egress from the API.
- bd25f9b: Renamed payloadActionEnum6 and PayloadActionEnum6Key to payloadActionEnum7 and PayloadActionEnum7Key, and updated references accordingly.
- 680fedc: Extended UserEvent type and schema to support detailed SQL query execution event data.
- b284a0e: Reordered properties in user object schema and types, moving slug before username and email, for consistent property order.
- a57b09c: Extended user event schema to include 'mfa' object with 'enabled' and 'totpVerified' fields.
- ecb9b84: Extended UserEvent and associated types to support new enums and properties, such as PayloadTotpEnum and PayloadActorTypeEnum.
- 8c25f5f: Added optional 'x-artifact-sha' and 'x-artifact-dirty-hash' fields to UploadArtifactHeaderParams schema and type.
- 08045de: Added support for includeMarketplaceFlags in listFlagsV2 and listTeamFlagsV2 query parameters.
- 4b64934: Added new enums PayloadPlanEnumKey and PayloadConvertedFromTrialEnumKey for plans and trial conversion status in types.
- 5dfc1d7: Added optional maintainerIds property to flagSchema and Flag type.
- c683e1b: Added support for 'project-delegated-protection-updated' event type and its payload in user event schema and types.
- aa354b2: Added buildQueueConfiguration filter to getProjects query parameters schema and types.
- 6d28773: Reordered some enum values in various schemas and types for improved consistency.
- 376450a: Added support for tracking automatic code review settings changes in user event schemas.
- f6e47b5: Added the ineligibleForAppeal boolean field to user event schema.
- fb21900: Removed GetSandbox410 and GetSandbox422 error types and their schemas from the getSandbox API.
- 913931d: Renamed and restructured ExperimentationItem and related API paths, types, and schemas for installations integration resources.
- fa0ce4d: Exported BuildMachineDefaultPurchaseTypeEnum and BuildMachineDefaultPurchaseTypeEnum2 types to reflect 'defaultPurchaseType' addition.
- 3148a59: Added refreshPeriodEnum and changeEnum type definitions.
- 913931d: Renamed the rollback update-description mutation and related artifacts from PATCHV1ProjectsProjectIdRollbackDeploymentIdUpdateDescription to updateProjectsByProjectIdRollbackByDeploymentIdUpdateDescription.
- f432baa: Introduced BranchMatcherTypeEnumKey type and branchMatcherTypeEnum constants.
- ae3b448: Reordered fields 'created', 'confirmed', 'confirmedAt', 'accessRequestedAt', and 'role' in userEventSchema and corresponding UserEvent type to match new schema structure.
- 31e93c8: Added 'read-write:drains', 'read-write:edge-config', and 'read:monitoring' to userEventSchema permissions and payloadPermissionsEnum types.
- 9b46913: Simplified response types and schemas by replacing specific types (e.g., CreateSecret200, RenameSecret200) with generic unknown/any types.
- 9002dca: Added 'nsnb-viewer-upgrade' to joinedFromOriginEnum and related enums in Team schemas.
- 69c1d66: [BREAKING] Updated the getRecords API endpoint from /v4/domains/{domain}/records to /v5/domains/{domain}/records.
- 701bf6d: Added new event types related to connectors (e.g. connect-attach-project, connect-create-connector, connect-update-connector, etc.) to user event types and list event schemas.
- c3a43ee: Remove support for CreateNetwork404 and DeleteNetwork404 as error types in the networking endpoints.
- 3092908: Added dpAccessRequestsMode field to the Team schema and type to control who can request access to protected deployments.
- 906eeca: Added new types and schema definitions for finalizeInstallation API, including path params and possible error responses.
- 5fb9f19: Added a 'type' property to userEventSchema and UserEvent type, representing the event type with a list of string-enum values.
- 08ab590: Added support for the 422 status code to the updateProject API response.
- 4be1a80: Refactored schemas and types to represent booleans as literal true/false unions and enum types for improved type safety and API consistency, especially for fields throughout the event and configuration models.
- 724855e: [BREAKING] Changed the shapes of previous and next fields in UserEvent type: they are now generic objects instead of structured types with gitSources and deploymentSources properties.
- aba3ab5: Added 'experimentDurationUnitEnum' and 'ExperimentDurationUnitEnumKey' types for duration units.
- 6a04278: Added payloadGitProviderEnum and payloadCreateDeploymentsEnum types for additional enum validation.
- 9200170: Remove redundant JSDoc comments from GetProjects200 type and schema.
- 5f9c9e2: Add UpdateFlagSettings200 type and schema, and update response union for updateFlagSettings mutation.
- 2145558: Expanded edge config token schema to include partialToken for display, and marked full token as deprecated, impacting EdgeConfigToken type.
- 5522d80: Loosened countryCode schema from specific enum to generic string type for ISO 3166-1 alpha-2 country codes.
- bc8b0d1: Add 'elastic' value as an option for build machine types across relevant schemas and types.
- 3e6ad2c: Added new user event object variants in userEventSchema and UserEvent type to support additional project and environment properties.
- 2145558: Miscellaneous documentation updates (description text) and enhanced enum/union coverage for project, team, and operational APIs.
- 63eb4c1: Added a new UserEvent variant for project preview deployments with projectId, projectName, and previewDeploymentsEnabled fields.
- 966252f: Added languageCodeRequired schema and related types for punycode domains.
- 8dc64f0: Added a new variant to userEventSchema to support project webhook events with projectId, projectName, hookName, and ref fields.
- ec6ed6f: Added enum emu to scopesOriginEnum and corresponding types.
- 87cb3c0: Shortened and clarified descriptions for product listing and store creation endpoints in API documentation.
- 5c2329b: Added @ts-expect-error comments to suppress TypeScript errors for deep type instantiations in server.tool calls.
- 724855e: [BREAKING] Removed TeamDeploymentPolicyDeploymentSourcesSourcesEnumKey and teamDeploymentPolicyDeploymentSourcesSourcesEnum exports.
- 913931d: Renamed Custom Environments API functions, types, and schemas from 'listCustomEnvironments' to 'getProjectsByIdOrNameCustomEnvironments'.
- a68644f: Added ConnectionSyncStateEnum and DirectorySyncStateEnum types to support syncState property for connection processing states.
- 6e270cb: Improved schema property descriptions for various team and firewall config path parameters.
- 361b463: Added support for 404 (Not Found) error handling in the createAuthToken API and related types.
- c3a43ee: Clarify and update JSDoc comments and endpoint descriptions for multiple endpoints.
- 0aee180: Updated description for InviteUserToTeam403 to clarify permission requirements.
- 47ad788: Add user event schema for functionDefaultMemoryType update.
- 4b64934: Made projectId and projectName optional in userEventSchema and UserEvent type.
- 0b129e5: Added defaultPassport field to Team type and schema.
- 16ad0b3: Added 'read-write:billing' permission to permission enums and schemas.
- 770a26c: Added the 'contains' comparator to flag and segment conditions.
- ec6ed6f: Added isEnterpriseManaged field to user event schema and types to indicate if a user is an enterprise-managed user.
- b284a0e: Reordered some interface/type property declarations and object fields for better alignment with generated schema definitions (e.g., deployment.url and deployment.meta).
- 67ad211: Removed the PatchUrlProtectionBypass500 type and schema from the API.
- 38b706b: Added support for a new object variant in UserEvent schema with drainUrl, drainName, and optional integrationName fields.
- 52113c6: Added new user event type for deletedCount and inviteIds in userEventSchema and UserEvent type.
- 1a2bedb: Added new flag segment response status 304 for deleteFlagSegment.
- a1028b0: Add support for user events with protectedSourcemaps property in the schema and types.
- 1e823d5: Improved JSDoc and description accuracy, particularly for new and existing endpoints.
- bbc0e17: Mark 'withMetadata' parameter as deprecated in list flags and list team flags queries, updating their descriptions to guide users on new usage.
- 6eeb9a5: Update the order of auth methods in payloadAuthMethodEnum.
- 67ad211: Removed the PatchUrlProtectionBypass500 response from the patchUrlProtectionBypass function.
- 4f32a2a: Update snapshot schema and types to differentiate v2 session snapshots by using sourceSessionId instead of sourceSandboxId.
- 2a76358: Add 'chatgpt' as a valid value to several authentication and credential enums and schemas.
- 3bdcf91: Removed documentation comment from CreateSandbox200Schema and CreateSandbox200 type.
- 96391c5: Added optional 'permanent' boolean property to the flag schema and Flag type.
- e02b18f: Removed the cronJobs property from UserEvent and AuthUser schemas and types.
- e50e15c: Made aws.securityGroupId optional in userEventSchema and UserEvent type.
- 9002dca: Added optional slug query parameter to inviteUserToTeam and getTeamMembers endpoints for specifying the Team slug.
- 20a3cc3: Added optional 'permissions' array to user event schema and UserEvent type for payload, before, and after objects.
- 44c5a19: Added 'read-write:edge-cache' permission to userEventSchema and related enum definitions.
- c4bf629: Removed 404 error type from createNetwork and deleteNetwork error types.
- de7684d: Add user event tracking for publicSource property changes in projects.
- 61feb99: Added a regex pattern to edgeConfigId in Edge Config token-related path parameters for stricter validation.

## 1.0.2

### Patch Changes

- 0477f31: Update constructor

## 1.0.1

### Patch Changes

- ee3042e: Fix baseUrl and updates

## 1.0.0

### Major Changes

- 24c9a11: Revamp Vercel API client

### Patch Changes

- 5b28378: Add Nitro support in project configuration.

## 0.25.3

### Patch Changes

- d186f87: Add AWS configuration options to user event and project responses
- e4a886b: Remove dangerous promotion from canary
- 9b061f2: Remove northstarMigration from AuthUser schema

## 0.25.2

### Patch Changes

- 36bb5d7: Add new 'connectConfigurations' field to 'UpdateProjectDataCacheResponse'
- afab785: Add `increasedOnDemandEmailSentAt`
- 85cfccd: Add environmentOverrides field to UpdateResourceSecretsRequestBody, UpdateResourceSecretsByIdRequestBody, and ImportResourceRequestBody types
- 26b0be3: Add edgeCacheNamespace to project related responses
- 0029939: Add removeRedirects field to RemoveProjectDomainRequestBody
- f8b866f: Rename createOrTransferDomain to postDomains for consistency

## 0.25.1

### Patch Changes

- ee2684f: Update buildMachineType field in resourceConfig and defaultResourceConfig

## 0.25.0

### Minor Changes

- 9df31d8: [BREAKING] Added configurationId field to CreateProjectResponse, GetProjectResponse, UpdateProjectResponse, and UpdateProjectDataCacheResponse

### Patch Changes

- 640279f: Add shared v0 token

## 0.24.3

### Patch Changes

- 52b71a8: Reduce maxLength constraint on project search field
- 158dcb6: Adjust type definition for GetDeploymentEvents response

## 0.24.2

### Patch Changes

- 6466a46: Add new 'fromRollingReleaseId' field to lastAliasRequest type
- 3dab4ff: Removed 'aiCredits' from UserEvent and AuthUser schemas
- 6feddf3: [BREAKING] Add new 'vercelAppInstallation' property to 'GetProjectsResponse', 'CreateProjectResponse', 'GetProjectResponse', and 'UpdateProjectResponse'
- 9298c0b: Make some changes to optional properties
- fbe45d4: Reorder 'handle' properties in 'CreateDeploymentResponse' to match alphabetical order
- 9ae5776: Remove 'abovePlan' field from UserEvent type
- 7dddb74: undefined
- 99819ef: Change ordering of 'type' values in matching options
- 80457f9: Update build machine type options in various API responses
- 37efdb6: Update customEnvironments type to include detailed properties for each environment
- 16764f0: Add patchAliasesIdProtectionBypass

## 0.24.1

### Patch Changes

- 14decee: Add new endpoint to move project domain to another project
- 93d6b84: Remove recommendedIps and recommendedCname fields from GetDomainConfigResponse
- 6c401f1: Add 'abovePlan' field to 'buildMachine' in UserEvent type
- 3d20390: [BREAKING] Add new field customEnvironmentsPerProject to UserEvent and AuthUser schemas
- de0d55c: [BREAKING] Add new 'google' type to user credentials and auth tokens
- b9da014: Update `requireApproval` and `minutesToRelease` fields

## 0.24.0

### Minor Changes

- 06a8f43: [BREAKING] New endpoint vercelRun to perform a new action

### Patch Changes

- fea55e7: Remove vsmValue

## 0.23.6

### Patch Changes

- 0214182: Add team member MFA status field to project responses

## 0.23.5

### Patch Changes

- a747080: Add body parameter to upload file endpoint

## 0.23.4

### Patch Changes

- c39ff4a: [BREAKING] Change structure of favoriteProjectsAndSpaces in UserEvent and AuthUser

## 0.23.3

### Patch Changes

- 320f4c8: Add new flags explorer overrides threshold and unlimited overrides
- 11e409a: Rename 'GetV1ExperimentationItems' type to 'QueryExperimentationItems'
- 9220b02: Add new optional fields to ImportResourceRequestBody

## 0.23.2

### Patch Changes

- a365114: [BREAKING] Change the order of 'type' options in CreateProjectEnvResponse
- ad484c6: [BREAKING] Change handle values in CreateDeploymentResponse

## 0.23.1

### Patch Changes

- 1331e24: Change handling for lambdas createdAt and readyState in CreateDeploymentResponse
- 4efc49f: Change readySubstate values and added a new 'ROLLING' state
- ad83874: [BREAKING] Change deliveryFormat options in log drain endpoints

## 0.23.0

### Minor Changes

- ecf56ca: Add recommended IPs and CNAME for the domain in GetDomainConfigResponse

## 0.22.1

### Patch Changes

- 5f0ac90: Update type for get custom deployment
- 15c6623: [BREAKING] Change type order in filterProjectEnvs and related functions
- e120dde: [BREAKING] Remove 'blobStores' field from resourceConfig in AuthUser schema
- c808605: Add 'partial' field to UpdateResourceSecretsRequestBody and UpdateResourceSecretsByIdRequestBody

## 0.22.0

### Minor Changes

- 8ce2794: Add support for managedRules in components

### Patch Changes

- 5f3f515: Add new field 'gitProviderOptions' to UpdateProjectDataCacheResponse
- c1f5210: Add new 'drain' property to various project-related API response types
- 2ccc455: Add 'UsageViewer' permission to teamPermissions
- 1550896: Add flagsExplorerSubscription field to project-related responses
- 3d4776c: Add teamRoles and teamPermissions fields to ReadAccessGroupResponse, UpdateAccessGroupResponse, and CreateAccessGroupResponse types

## 0.21.2

### Patch Changes

- 1aa4dec: Refactor managedRules structure in GetFirewallConfigResponse and PutFirewallConfigResponse
- f0f0865: Add projectRollingRelease field to various project endpoints
- 5169182: Add 'action' field to managedRules in PutFirewallConfigRequestBody

## 0.21.1

### Patch Changes

- 610c7dc: Add new tag 'tag_flags'
- fd37558: Move createProject endpoint from v10 to v11

## 0.21.0

### Minor Changes

- e80705b: Update spec

## 0.20.1

### Patch Changes

- 671ea25: Add integrationSSOSession field to project-related responses
- 5423343: Add new field 'imageOptimizationNewPrice' to project-related API responses
- 40d709b: Add new marketplace experimentation data to project responses
- 30188f2: Add defaultResourceConfig field to multiple API endpoints
- 05ee70e: Add new permissions for user, userConnection, webAuthn, and oauth2Connection

## 0.20.0

### Minor Changes

- f051ebf: Add new property 'routeObservabilityToDefaultApp' to UpdateProjectDataCacheResponse type

### Patch Changes

- 2353d03: [MINOR] Add new 'bypassSystem' field to firewall configuration variables
- 207b8ec: Add skipBillingData to GetConfigurationsQueryParams

## 0.19.5

### Patch Changes

- 1b2a9f5: Add response type for creating project transfer request
- 108a247: Change functionDefaultRegion type to accept null
- 75e9f57: Update descriptions

## 0.19.4

### Patch Changes

- e1ca271: Add fluid property to resourceConfig in multiple endpoints
- 2ace464: Add new image optimization metrics to AuthUser schema
- b32db47: Add new endpoint to retrieve active attack status within the last 24h window
- 6ba6722: Add new field customEnvironmentId to AddProjectDomainRequestBody type

## 0.19.3

### Patch Changes

- 1d85bc3: [BREAKING] Add 'functionZeroConfigFailover' to resourceConfig

## 0.19.2

### Patch Changes

- ae316fc: [BREAKING] Rename all custom environment API endpoints from V1 to V9

## 0.19.1

### Patch Changes

- c50aad5: Add tagIds field to getConfigurations endpoint
- 1986a5d: [BREAKING] Change field name from 'Project' to 'ProjectId' in getBypassIp response
- c0119ba: Change additionalPermissions to additionalRoles in GetTeamMembersResponse

## 0.19.0

### Minor Changes

- 52eee8a: Add 'additionalPermissions' field to GetTeamMembersResponse and TeamLimited types

## 0.18.3

### Patch Changes

- e267193: The user's default team field description updated
- fe9112f: Add bypass IP firewall endpoints

## 0.18.2

### Patch Changes

- 1ab789b: [OpenAPI] Spec updates for vercel-api-js

## 0.18.1

### Patch Changes

- 3c79610: Remove verification challenges from VerifyProjectDomainResponse

## 0.18.0

### Minor Changes

- 06f9c69: Add new qualities field to images in getDeployment, CreateDeploymentResponse, and CancelDeploymentResponse

## 0.17.0

### Minor Changes

- 35374e2: Update bundle mechanism

## 0.16.1

### Patch Changes

- 5d3c268: Add 'observabilityEvent' to AuthUser type

## 0.16.0

### Minor Changes

- bfcf8aa: Add support for microfrontends in the 'getDeployment' and 'createDeployment' endpoints
- 1e5d876: Add observabilityConfiguration and observabilityData to various project endpoints

### Patch Changes

- 445b9fc: Add new 'v0-web' option to source field in deployment API

## 0.15.0

### Minor Changes

- 6c01a57: Add firewallBypassIps field to project update and get responses

### Patch Changes

- 64d934c: [BREAKING] Change group to groupIds in project endpoints
- d8ac4ad: Add teamMicrofrontends field to project-related API responses

## 0.14.0

### Minor Changes

- 699dd5d: [BREAKING] Add new endpoint to get user info

### Patch Changes

- f27daa1: [BREAKING] Update field 'type' in AuthToken schema with new options 'otp' and 'sms'
- d4f12f9: Update customEnvironments type to use Record<string, any> instead of specific fields
- b7a8a1f: Add branchMatcher field to project responses

## 0.13.1

### Patch Changes

- badfb19: Add isInSystemBuildsQueue field to deployment response

## 0.13.0

### Minor Changes

- 31174d4: Add new deployment integration actions: cancel and cleanup

### Patch Changes

- d4bf41e: Adjust type enum to include 'secret'
- a6b9572: [BREAKING] Removed 'removedLogDrainsAt', 'removedProjectEnvsAt', 'removedTokensAt', and 'removedWebhooksAt' fields from getConfigurations and getConfiguration API endpoints
- 1690c07: Add defaultRoute field to GetDeploymentResponse and other related types
- f556dbb: Add 'issuerMode' field to 'oidcTokenConfig' in 'UpdateProjectDataCacheResponse'
- 0cf8bb2: [BREAKING] Change the order of 'type' enum values in CreateProjectResponse and UpdateProjectResponse

## 0.12.0

### Minor Changes

- 39fa39b: Add new 'hobby' and 'v0TeamSeats' fields to the CreateTeamResponse interface
- b7af1a2: Add entitlements field to UpdateAccessGroupResponse

### Patch Changes

- a5aaadb: Add support for IP buckets with expiration date in project responses
- 5ad752c: Add integrations field to getDeployment, createDeployment, cancelDeployment, CreateProjectResponse, UpdateProjectResponse, CreateProjectEnvResponse, removeProjectEnv, and editProjectEnv types
- 1f4b4fd: Add integrationIdOrSlug parameter to GetConfigurationsQueryParams

## 0.11.1

### Patch Changes

- 88045f8: Add installationType parameter to GetConfigurationsQueryParams
- fc395d2: Add allowServerlessConcurrency field to resourceConfig

## 0.11.0

### Minor Changes

- 90dbe51: Add new fields 'id', 'buildingAt', 'checksConclusion', 'checksState', 'oidcTokenClaims', and 'previewCommentsEnabled' to latestDeployments in UpdateProjectDataCacheResponse

### Patch Changes

- 15a5c36: [BREAKING] Update supported node versions to include 22.x
- c4f56ad: [BREAKING] Add 'wafRateLimitRequest' to AuthUser schema
- 05ff026: [BREAKING] Add new 'flags-connection-string' type to project environment variables
- c0aa464: Change response type of searchRepo endpoint
- dd7b469: Add new 'previewDeploymentsDisabled' field to UpdateProjectRequestBody
- f7231ed: Remove lambdaDefaultTimeout and lambdaDefaultMemoryType fields from resourceConfig in several endpoints

## 0.10.0

### Minor Changes

- 4bc222f: Add new endpoint to request a new login for a user to get a token
- a33712f: Add 'fasthtml' to supported project types

### Patch Changes

- f110dcf: [BREAKING] Change in CreateProjectRequestBody structure
- 6ce1455: Reorder 'type' enum values for 'lambdas' in CreateDeploymentResponse
- 7c541b7: Add 'fasthtml' to the list of available project types
- 7eec3fc: Change 'purpose' type to object with 'type' and 'projectId'
- 12b46d9: [BREAKING] Remove undocumented field 'membership' from 'TeamLimited'
- f39e026: [BREAKING] Change type field enum options and comments in components.ts
- ab2d48d: [BREAKING] Reorder 'type' enum values for consistency

## 0.9.1

### Patch Changes

- c45927e: Fix typo in CreateOrTransferDomainResponse type
- a6f10e2: Add enableProductionFeedback to UpdateProjectDataCacheResponse and other related types
- 719d78d: Add new 'name' field to CreateConfigurableLogDrainRequestBody
- d60cedc: Add new integrationResourceReplCommand field to project response types
- 04dfbc9: Add new field 'includedAllocationMiu' to 'components' and 'schemas'
- f963898: [BREAKING] Add new fields to the response of getConfiguration endpoint
- c842536: Add vpcPeeringConnection and sonar fields to responses
- 79de957: [BREAKING] Rename 'pro' to 'concurrentBuilds' in CreateTeamResponse
- 9d78c6b: Add new field 'imageOptimizationType' to AuthUser schema
- 651ab8b: New buy domain endpoint
- 9db31c8: Add new fields 'projectFlags', 'projectTier', and 'customEnvironment' to UpdateProjectDataCacheResponse

## 0.9.0

### Minor Changes

- 19b3382: Add support for new targets object in getDeployment and createDeployment APIs

### Patch Changes

- 23fbbe2: [BREAKING] Add new 'firewall' source option to log drains
- 1644eaf: Add ACLAction enum for resource actions
- 062bcd1: Add 'environment' field to the project data cache response
- 1f54229: Add 'firewall' as a source option for LogDrainRequestBody and ConfigurableLogDrainRequestBody
- 65c3e00: [BREAKING] Add vsmValue to project environment variables
- 63ac8ae: Add new AWS Marketplace field to AuthUser type
- 95bf70e: Add `teamId` and `userId` properties to domains responses
- 60d3771: Add 'environment' field to project response types

## 0.8.5

### Patch Changes

- 5640e39: Add new marketplace invoice endpoints
- 765c3c3: Update the deployment protection automation bypass for a project
- e07b4b0: Removed integrationStore from several API responses

## 0.8.4

### Patch Changes

- 611e148: Make deploymentExpiration fields optional
- cb67b7d: Add new fields to deployment expiration in UpdateProjectDataCacheResponse
- f86aa27: Add teamGitExclusivity field to project endpoints
- cd0ddde: Add integrationResource field to various API responses

## 0.8.3

### Patch Changes

- 5ef8f47: Add highestQuantity field to CreateTeamResponse and AuthUser types
- 0e0a7dc: [BREAKING] Change integrationResource to integrationStore in project endpoints
- cbfda3a: Add new fields expirationDaysCanceled and expirationDaysErrored to deploymentExpiration in GetProjectsResponse, CreateProjectResponse, GetProjectResponse, and UpdateProjectResponse types
- e5a70f3: [BREAKING] Modify emailInviteCodes type structure
- 7c3e6f3: Add new type UpdateAccessGroupRequestBody for updating access group details
- 1b099f6: [BREAKING] Change integrationStore to integrationResource in several endpoints

## 0.8.2

### Patch Changes

- fe996c7: Add 'account-plan-downgrade' to disabledReason enum
- 5124d55: [BREAKING] Update domain buy endpoint version from v4 to v5
- b8e920d: Add undeletedAt field to deployment response
- 7b2a03e: Add forceOrbMigration field to CreateTeamResponse and AuthUser types
- ed056ad: Add validation for minimum and maximum items in optionsAllowlist paths

## 0.8.1

### Patch Changes

- 2819f3c: Add new endpoint to create an access group

## 0.8.0

### Minor Changes

- e6e9dd3: Add new endpoints

### Patch Changes

- e6e9dd3: Update dependencies

## 0.7.2

### Patch Changes

- 3b348dc: Add new fields to AuthUser schema

## 0.7.1

### Patch Changes

- d90c29c: Refactor emailLogin function to support different response types
- ea16d5f: [BREAKING] Update disabledReason enum values

## 0.7.0

### Minor Changes

- 7d2d4b8: [BREAKING] Change endpoint URL for getting deployment events from v2 to v3

## 0.6.4

### Patch Changes

- 1734501: Add new 'nodeVersion' field to CreateDeploymentRequestBody
- 7253391: [BREAKING] Add new type 'integration-store-secret' to UpdateProjectDataCacheResponse, GetProjectsResponse, CreateProjectResponse, GetProjectResponse, UpdateProjectResponse, filterProjectEnvs, getProjectEnv, CreateProjectEnvResponse, removeProjectEnv, EditProjectEnvResponse
- dc191cf: Add new fields skewProtectionBoundaryAt and skewProtectionMaxAge to UpdateProjectRequestBody
- e096156: [BREAKING] Add new oauth2Connection field to multiple project-related API responses
- 9d8632b: Change viewPreference order in activeDashboardViews type

## 0.6.3

### Patch Changes

- 0b0194e: Add new field attackModeActiveUntil to project responses
- cd00645: Add oauth2Application field to project related responses
- 8920920: Remove planIteration from CreateTeamResponse and AuthUser
- 06e6e64: Add new property 'cronJobsPerProject' to 'AuthUser' type
- 44f20a3: Add skewProtectionBoundaryAt and skewProtectionMaxAge to project data cache and project response
- 224ec97: Update API endpoint to create project from v9 to v10
- 71615f0: Add new field 'planIteration' to AuthUser type
- 5bfccd9: Add optional field 'planIteration' to AuthUser type

## 0.6.2

### Patch Changes

- 79d46c2: Add 'dryRun' option to PatchEdgeConfigItems and PatchEdgeConfigSchema query params
- 364ba3e: Add projectAccessGroup field to project related responses
- 92880b3: [BREAKING] Add integrationStores to AuthUser in schemas.ts
- cda8a8e: Modified CreateProjectEnvVariables to specify that git branch must have target=preview

## 0.6.1

### Patch Changes

- f002c7a: Add security information to project endpoints
- e59cf32: Add notificationStatementOfReasons to project-related API endpoints
- 5f5bea1: Add firewall settings to security object in project-related API endpoints
- cca589a: Add 'project' field to getDeployment and createDeployment response

## 0.6.0

### Minor Changes

- 46aa322: [BREAKING] Change structure of GetProjectEnvResponse

### Patch Changes

- 862b128: Change 'origin' values in GetTeamMembersResponse type

## 0.5.1

### Patch Changes

- 3d3fc73: [BREAKING] Remove migrateExistingEnvVariablesToSensitive field from PatchTeamRequestBody
- 58c0459: [BREAKING] Add new 'sensitive' type for ENV variables
- e7d1ddf: [BREAKING] Reduce maxLength of projectId in InviteUserToTeamRequestBody
- 286adc8: Update domain configuration response to include 'dns-01' option
- 580013f: Remove minimum limit requirement in GetTeamMembersQueryParams
- 5718437: Add web analytics object to project data endpoints

## 0.5.0

### Minor Changes

- 787cf84: Add new endpoints to manage Edge Config schema
- 4330f7c: Add migration status property to AuthUser schema for Northstar migration
- d0479f5: Add attribution information for the session or current page to CreateTeamRequestBody

### Patch Changes

- ed57233: Add serverlessFunctionZeroConfigFailover field to project related API endpoints
- 5aeca61: Add new properties to VerifyTokenQueryParams
- 3359159: Add crons field to deployment response
- 86aeaf6: Add new 'compression' field to log drain endpoints
- c6d4fd4: Add 'store.credentials-reset' to webhook events
- 9b75b8a: Add 'store.updated' to allowed webhook event types
- 446c95d: Update minimum value for limit parameter in GetTeamMembersQueryParams

## 0.4.0

### Minor Changes

- f75fb8d: [BREAKING] Add new fields to the project object in the API response

### Patch Changes

- f090e4a: [OpenAPI] Spec updates for vercel-api-js

## 0.3.0

### Minor Changes

- be76b72: Add 'role' field to InviteUserToTeamRequestBody

### Patch Changes

- 18f26af: [BREAKING] Remove teamId field from JoinTeamRequestBody

## 0.2.0

### Minor Changes

- ce46c2b: [BREAKING] Change endpoint URL from v6 to v7 for file retrieval
- 37f6643: [BREAKING] Add new request body for DeleteConfiguration
- 668433e: Add new request body type for cancelling deployment
- e4b3662: Add sampling rate option to CreateConfigurableLogDrainRequestBody

### Patch Changes

- 4991311: Remove redundant comment and re-order properties in AuthUser type
- 350a358: Add validation pattern for edgeConfigId in endpoint path params
- dd972a2: [BREAKING] Remove 'previousLogDrainId' field from 'CreateLogDrainRequestBody'

## 0.1.25

### Patch Changes

- 7405cf2: Add support for node 20

## 0.1.24

### Patch Changes

- 0be29c9: Export `types`

## 0.1.23

### Patch Changes

- 2da8330: [OpenAPI] Spec updates for vercel-api-js
- 73631f0: [OpenAPI] Add pause project endpoints

## 0.1.22

### Patch Changes

- 352a83a: [OpenAPI] Spec updates for vercel-api-js
- f587d3d: [OpenAPI] Spec updates for vercel-api-js
- a267e20: [OpenAPI] Spec updates for vercel-api-js
- 64b8c15: [OpenAPI] Spec updates for vercel-api-js

## 0.1.21

### Patch Changes

- 8faaa44: [OpenAPI] Add patch domain endpoint
- 3b9bfd6: [OpenAPI] Add getDomainTransfer endpoint

## 0.1.20

### Patch Changes

- 22694e7: [OpenAPI] Spec updates for vercel-api-js
- b0d9604: [OpenAPI] Spec updates for vercel-api-js
- c2b314e: [OpenAPI] Remove oauth configurations
- 7f508cc: [OpenAPI] Add new projects array response

## 0.1.19

### Patch Changes

- 1ab0e65: [OpenAPI] Spec updates for vercel-api-js

## 0.1.18

### Patch Changes

- 8570cfa: [OpenAPI] Spec updates for vercel-api-js

## 0.1.17

### Patch Changes

- 67bc9ee: [OpenAPI] Spec updates for vercel-api-js

## 0.1.16

### Patch Changes

- 43a95cc: Fix env variables

## 0.1.15

### Patch Changes

- d5f744b: [OpenAPI] Spec updates for vercel-api-js

## 0.1.14

### Patch Changes

- a8b7568: [OpenAPI] Remove `listDeploymentBuilds`
- 1f06b87: [OpenAPI] Spec updates for Vercel

## 0.1.13

### Patch Changes

- c903731: [OpenAPI] Spec updates

## 0.1.12

### Patch Changes

- 04b419b: [OpenAPI] Revert change to schema

## 0.1.11

### Patch Changes

- eacb118: [OpenAPI] Update schemas for projects and deployments

## 0.1.10

### Patch Changes

- 7445ccd: [OpenAPI] Update InviteUserToTeamResponse

## 0.1.9

### Patch Changes

- 8ca0e54: [OpenAPI] Spec updates

## 0.1.8

### Patch Changes

- 13148b3: Update accessToken result to match types

## 0.1.7

### Patch Changes

- 64b81ee: Update accessToken helper

## 0.1.6

### Patch Changes

- 53e14fe: Add accessToken auth method

## 0.1.5

### Patch Changes

- d535c65: Fix enum values

## 0.1.4

### Patch Changes

- 4264ad4: Fix return type of `request` method

## 0.1.3

### Patch Changes

- dd84ad5: Add `request` method with string literals"

## 0.1.2

### Patch Changes

- 660d05b: Add `connectConfigurationId` to schema

## 0.1.1

### Patch Changes

- 0e017b1: Schema updates for edge config endpoints

## 0.1.0

### Minor Changes

- 7278900: Initial release
