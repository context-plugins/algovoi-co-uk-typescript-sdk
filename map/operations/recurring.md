<!-- Generated file — do not edit; regenerated with the SDK. -->

# Recurring — operations

Accessor: `client.recurring` · Source: `src/resources/recurring.ts` · 8 operations · Request and error types: namespace `Recurring`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost

- **Signature**: `confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost(request: Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostRequest, options?: RequestOptions): ApiPromise<AuthorityResponse, Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError>`
- **Wire**: `POST /v1/recurring/authorities/{authority_id}/confirm`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorityResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorityId` | `path` | `authority_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `AuthorityConfirmRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `AuthorityConfirmRequest` | `authorityConfirmRequestSchema` | `src/models/authority-confirm-request.ts` |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### createAuthorityEndpointV1RecurringAuthoritiesPost

- **Signature**: `createAuthorityEndpointV1RecurringAuthoritiesPost(request: Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostRequest, options?: RequestOptions): ApiPromise<AuthorityCreateResponse, Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError>`
- **Wire**: `POST /v1/recurring/authorities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorityCreateResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `AuthorityCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `AuthorityCreate` | `authorityCreateSchema` | `src/models/authority-create.ts` |
| `AuthorityCreateResponse` | `authorityCreateResponseSchema` | `src/models/authority-create-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet

- **Signature**: `getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet(request: Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetRequest, options?: RequestOptions): ApiPromise<AuthorityResponse, Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError>`
- **Wire**: `GET /v1/recurring/authorities/{authority_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuthorityResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorityId` | `path` | `authority_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listAuthoritiesEndpointV1RecurringAuthoritiesGet

- **Signature**: `listAuthoritiesEndpointV1RecurringAuthoritiesGet(request?: Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetRequest, options?: RequestOptions): ApiPromise<AuthorityResponse[], Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError>`
- **Wire**: `GET /v1/recurring/authorities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuthorityResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `subscriptionId` | `query` | `subscription_id` | `SubscriptionId` | no | — |
| `status` | `query` | — | `StatusMySubscriptionsV1RecurrMeSubscriptionsGet` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no | — |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no | — |
| `authorization` | `header` | — | `Authorization` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionId` | `subscriptionIdSchema` | `src/models/unions/subscription-id.ts` |
| `StatusMySubscriptionsV1RecurrMeSubscriptionsGet` | `statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema` | `src/models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.ts` |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### manualPullEndpointV1RecurringPullsPost

- **Signature**: `manualPullEndpointV1RecurringPullsPost(request: Recurring.ManualPullEndpointV1RecurringPullsPostRequest, options?: RequestOptions): ApiPromise<AuthorityResponse, Recurring.ManualPullEndpointV1RecurringPullsPostError>`
- **Wire**: `POST /v1/recurring/pulls`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorityResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.ManualPullEndpointV1RecurringPullsPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.ManualPullEndpointV1RecurringPullsPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `PullCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `PullCreate` | `pullCreateSchema` | `src/models/pull-create.ts` |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost

- **Signature**: `pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost(request: Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostRequest, options?: RequestOptions): ApiPromise<AuthorityResponse, Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError>`
- **Wire**: `POST /v1/recurring/authorities/{authority_id}/pause`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorityResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorityId` | `path` | `authority_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost

- **Signature**: `resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost(request: Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostRequest, options?: RequestOptions): ApiPromise<AuthorityResponse, Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError>`
- **Wire**: `POST /v1/recurring/authorities/{authority_id}/resume`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorityResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorityId` | `path` | `authority_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `AuthorityResumeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `AuthorityResumeRequest` | `authorityResumeRequestSchema` | `src/models/authority-resume-request.ts` |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost

- **Signature**: `revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost(request: Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostRequest, options?: RequestOptions): ApiPromise<AuthorityResponse, Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError>`
- **Wire**: `POST /v1/recurring/authorities/{authority_id}/revoke`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthorityResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `authorityId` | `path` | `authority_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `AuthorityResponse` | `authorityResponseSchema` | `src/models/authority-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

