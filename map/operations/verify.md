<!-- Generated file — do not edit; regenerated with the SDK. -->

# Verify — operations

Accessor: `client.verify` · Source: `src/resources/verify.ts` · 8 operations · Request and error types: namespace `Verify`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### actionRefInfoVerifyActionRefGet

- **Signature**: `actionRefInfoVerifyActionRefGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /verify/action-ref`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### explainVerifyRfc9421ExplainPost

- **Signature**: `explainVerifyRfc9421ExplainPost(request: Verify.ExplainVerifyRfc9421ExplainPostRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Verify.ExplainVerifyRfc9421ExplainPostError>`
- **Wire**: `POST /verify/rfc9421/explain`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Verify.ExplainVerifyRfc9421ExplainPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Verify.ExplainVerifyRfc9421ExplainPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mppVerifyV1VerifyPost

- **Signature**: `mppVerifyV1VerifyPost(request: Verify.MppVerifyV1VerifyPostRequest, options?: RequestOptions): ApiPromise<MppVerifyResponse, Verify.MppVerifyV1VerifyPostError>`
- **Wire**: `POST /v1/verify`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MppVerifyResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Verify.MppVerifyV1VerifyPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Verify.MppVerifyV1VerifyPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantIdMppVerifyV1VerifyPost` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `MppVerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantIdMppVerifyV1VerifyPost` | `tenantIdMppVerifyV1VerifyPostSchema` | `src/models/unions/tenant-id-mpp-verify-v1-verify-post.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `MppVerifyRequest` | `mppVerifyRequestSchema` | `src/models/mpp-verify-request.ts` |
| `MppVerifyResponse` | `mppVerifyResponseSchema` | `src/models/mpp-verify-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### rfc9421InfoVerifyRfc9421Get

- **Signature**: `rfc9421InfoVerifyRfc9421Get(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /verify/rfc9421`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### signDemoVerifyRfc9421SignPost

- **Signature**: `signDemoVerifyRfc9421SignPost(request: Verify.SignDemoVerifyRfc9421SignPostRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Verify.SignDemoVerifyRfc9421SignPostError>`
- **Wire**: `POST /verify/rfc9421/sign`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Verify.SignDemoVerifyRfc9421SignPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Verify.SignDemoVerifyRfc9421SignPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### verifyActionRefVerifyActionRefPost

- **Signature**: `verifyActionRefVerifyActionRefPost(request: Verify.VerifyActionRefVerifyActionRefPostRequest, options?: RequestOptions): ApiPromise<ActionRefResponse, Verify.VerifyActionRefVerifyActionRefPostError>`
- **Wire**: `POST /verify/action-ref`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActionRefResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Verify.VerifyActionRefVerifyActionRefPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Verify.VerifyActionRefVerifyActionRefPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ActionRefRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRefRequest` | `actionRefRequestSchema` | `src/models/action-ref-request.ts` |
| `ActionRefResponse` | `actionRefResponseSchema` | `src/models/action-ref-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### verifyVerifyPost

- **Signature**: `verifyVerifyPost(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `POST /verify`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### verifyVerifyRfc9421Post

- **Signature**: `verifyVerifyRfc9421Post(request: Verify.VerifyVerifyRfc9421PostRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Verify.VerifyVerifyRfc9421PostError>`
- **Wire**: `POST /verify/rfc9421`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Verify.VerifyVerifyRfc9421PostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Verify.VerifyVerifyRfc9421PostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

