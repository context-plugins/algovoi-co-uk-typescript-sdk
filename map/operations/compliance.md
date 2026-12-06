<!-- Generated file — do not edit; regenerated with the SDK. -->

# Compliance — operations

Accessor: `client.compliance` · Source: `src/resources/compliance.ts` · 5 operations · Request and error types: namespace `Compliance`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attestationComplianceAttestationGet

- **Signature**: `attestationComplianceAttestationGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /compliance/attestation`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet

- **Signature**: `getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet(request: Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetRequest, options?: RequestOptions): ApiPromise<SettlementEvidenceResponse, Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError>`
- **Wire**: `GET /v1/receipt/settlement-evidence/{settled_payment_ref}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SettlementEvidenceResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `settledPaymentRef` | `path` | `settled_payment_ref` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SettlementEvidenceResponse` | `settlementEvidenceResponseSchema` | `src/models/settlement-evidence-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### screenComplianceScreenPost

- **Signature**: `screenComplianceScreenPost(request: Compliance.ScreenComplianceScreenPostRequest, options?: RequestOptions): ApiPromise<ScreenResponse, Compliance.ScreenComplianceScreenPostError>`
- **Wire**: `POST /compliance/screen`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScreenResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Compliance.ScreenComplianceScreenPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Compliance.ScreenComplianceScreenPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ScreenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScreenRequest` | `screenRequestSchema` | `src/models/screen-request.ts` |
| `ScreenResponse` | `screenResponseSchema` | `src/models/screen-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### trustQueryComplianceTrustQueryPost

- **Signature**: `trustQueryComplianceTrustQueryPost(request: Compliance.TrustQueryComplianceTrustQueryPostRequest, options?: RequestOptions): ApiPromise<TrustQueryResponse, Compliance.TrustQueryComplianceTrustQueryPostError>`
- **Wire**: `POST /compliance/trust-query`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TrustQueryResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Compliance.TrustQueryComplianceTrustQueryPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Compliance.TrustQueryComplianceTrustQueryPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TrustQueryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TrustQueryRequest` | `trustQueryRequestSchema` | `src/models/trust-query-request.ts` |
| `TrustQueryResponse` | `trustQueryResponseSchema` | `src/models/trust-query-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### verifyReceiptV1ReceiptVerifyPost

- **Signature**: `verifyReceiptV1ReceiptVerifyPost(request: Compliance.VerifyReceiptV1ReceiptVerifyPostRequest, options?: RequestOptions): ApiPromise<ReceiptVerifyResponse, Compliance.VerifyReceiptV1ReceiptVerifyPostError>`
- **Wire**: `POST /v1/receipt/verify`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReceiptVerifyResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Compliance.VerifyReceiptV1ReceiptVerifyPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Compliance.VerifyReceiptV1ReceiptVerifyPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReceiptVerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReceiptVerifyRequest` | `receiptVerifyRequestSchema` | `src/models/receipt-verify-request.ts` |
| `ReceiptVerifyResponse` | `receiptVerifyResponseSchema` | `src/models/receipt-verify-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

