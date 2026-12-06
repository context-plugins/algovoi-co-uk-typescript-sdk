<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ap2 — operations

Accessor: `client.ap2` · Source: `src/resources/ap2.ts` · 7 operations · Request and error types: namespace `Ap2`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### ap2VerifyV1Ap2VerifyPost

- **Signature**: `ap2VerifyV1Ap2VerifyPost(request: Ap2.Ap2VerifyV1Ap2VerifyPostRequest, options?: RequestOptions): ApiPromise<Ap2VerifyResponse, Ap2.Ap2VerifyV1Ap2VerifyPostError>`
- **Wire**: `POST /v1/ap2/verify`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Ap2VerifyResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Ap2.Ap2VerifyV1Ap2VerifyPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ap2.Ap2VerifyV1Ap2VerifyPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantIdAp2VerifyV1Ap2VerifyPost` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `Ap2VerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantIdAp2VerifyV1Ap2VerifyPost` | `tenantIdAp2VerifyV1Ap2VerifyPostSchema` | `src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `Ap2VerifyRequest` | `ap2VerifyRequestSchema` | `src/models/ap2-verify-request.ts` |
| `Ap2VerifyResponse` | `ap2VerifyResponseSchema` | `src/models/ap2-verify-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### confirmPaymentAp2ConfirmPost

- **Signature**: `confirmPaymentAp2ConfirmPost(request: Ap2.ConfirmPaymentAp2ConfirmPostRequest, options?: RequestOptions): ApiPromise<Ap2ConfirmResponse, Ap2.ConfirmPaymentAp2ConfirmPostError>`
- **Wire**: `POST /ap2/confirm`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Ap2ConfirmResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Ap2.ConfirmPaymentAp2ConfirmPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ap2.ConfirmPaymentAp2ConfirmPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantIdAp2VerifyV1Ap2VerifyPost` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `Ap2ConfirmRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantIdAp2VerifyV1Ap2VerifyPost` | `tenantIdAp2VerifyV1Ap2VerifyPostSchema` | `src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `Ap2ConfirmRequest` | `ap2ConfirmRequestSchema` | `src/models/ap2-confirm-request.ts` |
| `Ap2ConfirmResponse` | `ap2ConfirmResponseSchema` | `src/models/ap2-confirm-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### getStatusAp2StatusCartIdGet

- **Signature**: `getStatusAp2StatusCartIdGet(request: Ap2.GetStatusAp2StatusCartIdGetRequest, options?: RequestOptions): ApiPromise<Ap2StatusResponse, Ap2.GetStatusAp2StatusCartIdGetError>`
- **Wire**: `GET /ap2/status/{cart_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Ap2StatusResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Ap2.GetStatusAp2StatusCartIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ap2.GetStatusAp2StatusCartIdGetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `cartId` | `path` | `cart_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantIdAp2VerifyV1Ap2VerifyPost` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantIdAp2VerifyV1Ap2VerifyPost` | `tenantIdAp2VerifyV1Ap2VerifyPostSchema` | `src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `Ap2StatusResponse` | `ap2StatusResponseSchema` | `src/models/ap2-status-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### initiatePaymentAp2PayPost

- **Signature**: `initiatePaymentAp2PayPost(request: Ap2.InitiatePaymentAp2PayPostRequest, options?: RequestOptions): ApiPromise<Ap2PayResponse, Ap2.InitiatePaymentAp2PayPostError>`
- **Wire**: `POST /ap2/pay`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Ap2PayResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Ap2.InitiatePaymentAp2PayPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ap2.InitiatePaymentAp2PayPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantIdAp2VerifyV1Ap2VerifyPost` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `Ap2PayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantIdAp2VerifyV1Ap2VerifyPost` | `tenantIdAp2VerifyV1Ap2VerifyPostSchema` | `src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `Ap2PayRequest` | `ap2PayRequestSchema` | `src/models/ap2-pay-request.ts` |
| `Ap2PayResponse` | `ap2PayResponseSchema` | `src/models/ap2-pay-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listExtensionsAp2ExtensionsGet

- **Signature**: `listExtensionsAp2ExtensionsGet(options?: RequestOptions): ApiPromise<Ap2ExtensionsResponse, ApiError>`
- **Wire**: `GET /ap2/extensions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Ap2ExtensionsResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `Ap2ExtensionsResponse` | `ap2ExtensionsResponseSchema` | `src/models/ap2-extensions-response.ts` |

### submitCartAp2CartPost

- **Signature**: `submitCartAp2CartPost(request: Ap2.SubmitCartAp2CartPostRequest, options?: RequestOptions): ApiPromise<Ap2CartResponse, Ap2.SubmitCartAp2CartPostError>`
- **Wire**: `POST /ap2/cart`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Ap2CartResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Ap2.SubmitCartAp2CartPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ap2.SubmitCartAp2CartPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantIdAp2VerifyV1Ap2VerifyPost` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `Ap2CartRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantIdAp2VerifyV1Ap2VerifyPost` | `tenantIdAp2VerifyV1Ap2VerifyPostSchema` | `src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `Ap2CartRequest` | `ap2CartRequestSchema` | `src/models/ap2-cart-request.ts` |
| `Ap2CartResponse` | `ap2CartResponseSchema` | `src/models/ap2-cart-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### submitIntentAp2IntentPost

- **Signature**: `submitIntentAp2IntentPost(request: Ap2.SubmitIntentAp2IntentPostRequest, options?: RequestOptions): ApiPromise<Ap2IntentResponse, Ap2.SubmitIntentAp2IntentPostError>`
- **Wire**: `POST /ap2/intent`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Ap2IntentResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Ap2.SubmitIntentAp2IntentPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ap2.SubmitIntentAp2IntentPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantIdAp2VerifyV1Ap2VerifyPost` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `Ap2IntentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantIdAp2VerifyV1Ap2VerifyPost` | `tenantIdAp2VerifyV1Ap2VerifyPostSchema` | `src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `Ap2IntentRequest` | `ap2IntentRequestSchema` | `src/models/ap2-intent-request.ts` |
| `Ap2IntentResponse` | `ap2IntentResponseSchema` | `src/models/ap2-intent-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

