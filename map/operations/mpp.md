<!-- Generated file — do not edit; regenerated with the SDK. -->

# Mpp — operations

Accessor: `client.mpp` · Source: `src/resources/mpp.ts` · 13 operations · Request and error types: namespace `Mpp`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteMppProbe

- **Signature**: `deleteMppProbe(request?: Mpp.DeleteMppProbeRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.DeleteMppProbeError>`
- **Wire**: `DELETE /mpp/probe`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.DeleteMppProbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.DeleteMppProbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | no |

### getMppSubByResourceId

- **Signature**: `getMppSubByResourceId(request: Mpp.GetMppSubByResourceIdRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.GetMppSubByResourceIdError>`
- **Wire**: `GET /mpp/sub/{resource_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.GetMppSubByResourceIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.GetMppSubByResourceIdRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `IdempotencyKey` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `IdempotencyKey` | `idempotencyKeySchema` | `src/models/unions/idempotency-key.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### headMppProbe

- **Signature**: `headMppProbe(options?: RequestOptions): ApiPromise<undefined, Mpp.HeadMppProbeError>`
- **Wire**: `HEAD /mpp/probe`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.HeadMppProbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### mppChallengeMppChallengePost

- **Signature**: `mppChallengeMppChallengePost(request: Mpp.MppChallengeMppChallengePostRequest, options?: RequestOptions): ApiPromise<MppChallengeResponse, Mpp.MppChallengeMppChallengePostError>`
- **Wire**: `POST /mpp/challenge`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MppChallengeResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.MppChallengeMppChallengePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.MppChallengeMppChallengePostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `MppChallengeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `MppChallengeRequest` | `mppChallengeRequestSchema` | `src/models/mpp-challenge-request.ts` |
| `MppChallengeResponse` | `mppChallengeResponseSchema` | `src/models/mpp-challenge-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mppProbeMppProbeDelete

- **Signature**: `mppProbeMppProbeDelete(options?: RequestOptions): ApiPromise<unknown, Mpp.MppProbeMppProbeDeleteError>`
- **Wire**: `GET /mpp/probe`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.MppProbeMppProbeDeleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### mppResourceMppResourceIdGet

- **Signature**: `mppResourceMppResourceIdGet(request: Mpp.MppResourceMppResourceIdGetRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.MppResourceMppResourceIdGetError>`
- **Wire**: `GET /mpp/{resource_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.MppResourceMppResourceIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.MppResourceMppResourceIdGetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mppSubscriptionResourceMppSubResourceIdPost

- **Signature**: `mppSubscriptionResourceMppSubResourceIdPost(request: Mpp.MppSubscriptionResourceMppSubResourceIdPostRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.MppSubscriptionResourceMppSubResourceIdPostError>`
- **Wire**: `POST /mpp/sub/{resource_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.MppSubscriptionResourceMppSubResourceIdPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.MppSubscriptionResourceMppSubResourceIdPostRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `IdempotencyKey` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `IdempotencyKey` | `idempotencyKeySchema` | `src/models/unions/idempotency-key.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mppVerifyReceiptMppVerifyReceiptPost

- **Signature**: `mppVerifyReceiptMppVerifyReceiptPost(request: Mpp.MppVerifyReceiptMppVerifyReceiptPostRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.MppVerifyReceiptMppVerifyReceiptPostError>`
- **Wire**: `POST /mpp/verify/receipt`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.MppVerifyReceiptMppVerifyReceiptPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.MppVerifyReceiptMppVerifyReceiptPostRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorization` | `header` | `Authorization` | no |
| `body` | `body` | `PayableReceiptVerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `PayableReceiptVerifyRequest` | `payableReceiptVerifyRequestSchema` | `src/models/payable-receipt-verify-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mppVerifyRfc9421MppVerifyRfc9421Post

- **Signature**: `mppVerifyRfc9421MppVerifyRfc9421Post(request: Mpp.MppVerifyRfc9421MppVerifyRfc9421PostRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError>`
- **Wire**: `POST /mpp/verify/rfc9421`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.MppVerifyRfc9421MppVerifyRfc9421PostRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorization` | `header` | `Authorization` | no |
| `body` | `body` | `PayableRfc9421VerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `PayableRfc9421VerifyRequest` | `payableRfc9421VerifyRequestSchema` | `src/models/payable-rfc9421-verify-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### optionsMppProbe

- **Signature**: `optionsMppProbe(request?: Mpp.OptionsMppProbeRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.OptionsMppProbeError>`
- **Wire**: `OPTIONS /mpp/probe`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.OptionsMppProbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.OptionsMppProbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | no |

### patchMppProbe

- **Signature**: `patchMppProbe(request?: Mpp.PatchMppProbeRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.PatchMppProbeError>`
- **Wire**: `PATCH /mpp/probe`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.PatchMppProbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.PatchMppProbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | no |

### postMppProbe

- **Signature**: `postMppProbe(request?: Mpp.PostMppProbeRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.PostMppProbeError>`
- **Wire**: `POST /mpp/probe`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.PostMppProbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.PostMppProbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | no |

### putMppProbe

- **Signature**: `putMppProbe(request?: Mpp.PutMppProbeRequest, options?: RequestOptions): ApiPromise<unknown, Mpp.PutMppProbeError>`
- **Wire**: `PUT /mpp/probe`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mpp.PutMppProbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mpp.PutMppProbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Record<string, unknown>` | no |

