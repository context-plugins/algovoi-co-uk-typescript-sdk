<!-- Generated file — do not edit; regenerated with the SDK. -->

# Subscriptions — operations

Accessor: `client.subscriptions` · Source: `src/resources/subscriptions.ts` · 8 operations · Request and error types: namespace `Subscriptions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost

- **Signature**: `cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost(request: Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError>`
- **Wire**: `POST /v1/subscriptions/{subscription_id}/cancel`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `Body` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `Body` | `bodySchema` | `src/models/unions/body.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### createSubscriptionEndpointV1SubscriptionsPost

- **Signature**: `createSubscriptionEndpointV1SubscriptionsPost(request: Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError>`
- **Wire**: `POST /v1/subscriptions`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `SubscriptionCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionCreate` | `subscriptionCreateSchema` | `src/models/subscription-create.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet

- **Signature**: `getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet(request: Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError>`
- **Wire**: `GET /v1/subscriptions/{subscription_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet

- **Signature**: `listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet(request: Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequest, options?: RequestOptions): ApiPromise<SubscriptionInvoiceResponse[], Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError>`
- **Wire**: `GET /v1/subscriptions/{subscription_id}/invoices`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubscriptionInvoiceResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no | — |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no | — |
| `authorization` | `header` | — | `Authorization` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionInvoiceResponse` | `subscriptionInvoiceResponseSchema` | `src/models/subscription-invoice-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listSubscriptionsEndpointV1SubscriptionsGet

- **Signature**: `listSubscriptionsEndpointV1SubscriptionsGet(request?: Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse[], Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError>`
- **Wire**: `GET /v1/subscriptions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubscriptionResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetRequest` (6):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `status` | `query` | — | `StatusMySubscriptionsV1RecurrMeSubscriptionsGet` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no | — |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no | — |
| `authorization` | `header` | — | `Authorization` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusMySubscriptionsV1RecurrMeSubscriptionsGet` | `statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema` | `src/models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.ts` |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost

- **Signature**: `pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost(request: Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError>`
- **Wire**: `POST /v1/subscriptions/{subscription_id}/pause`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost

- **Signature**: `resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost(request: Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError>`
- **Wire**: `POST /v1/subscriptions/{subscription_id}/resume`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch

- **Signature**: `updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch(request: Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError>`
- **Wire**: `PATCH /v1/subscriptions/{subscription_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `SubscriptionUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionUpdate` | `subscriptionUpdateSchema` | `src/models/subscription-update.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

