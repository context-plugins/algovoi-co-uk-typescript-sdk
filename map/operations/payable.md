<!-- Generated file — do not edit; regenerated with the SDK. -->

# Payable — operations

Accessor: `client.payable` · Source: `src/resources/payable.ts` · 11 operations · Request and error types: namespace `Payable`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### negotiateCapabilitiesPayV1NegotiateGet

- **Signature**: `negotiateCapabilitiesPayV1NegotiateGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /pay/v1/negotiate`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### negotiatePayV1NegotiatePost

- **Signature**: `negotiatePayV1NegotiatePost(request: Payable.NegotiatePayV1NegotiatePostRequest, options?: RequestOptions): ApiPromise<unknown, Payable.NegotiatePayV1NegotiatePostError>`
- **Wire**: `POST /pay/v1/negotiate`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Payable.NegotiatePayV1NegotiatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payable.NegotiatePayV1NegotiatePostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NegotiateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `NegotiateRequest` | `negotiateRequestSchema` | `src/models/negotiate-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### payComplianceReceiptPayV1ComplianceReceiptPost

- **Signature**: `payComplianceReceiptPayV1ComplianceReceiptPost(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `POST /pay/v1/compliance/receipt`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### payScreenUrlPayV1ScreenUrlPost

- **Signature**: `payScreenUrlPayV1ScreenUrlPost(request: Payable.PayScreenUrlPayV1ScreenUrlPostRequest, options?: RequestOptions): ApiPromise<unknown, Payable.PayScreenUrlPayV1ScreenUrlPostError>`
- **Wire**: `POST /pay/v1/screen/url`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Payable.PayScreenUrlPayV1ScreenUrlPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payable.PayScreenUrlPayV1ScreenUrlPostRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xPayment` | `header` | `x-payment` | `XPaymentModel` | no |
| `body` | `body` | — | `PayableUrlScreenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XPaymentModel` | `xPaymentModelSchema` | `src/models/unions/xpayment-model.ts` |
| `PayableUrlScreenRequest` | `payableUrlScreenRequestSchema` | `src/models/payable-url-screen-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### payVerifyReceiptPayV1VerifyReceiptPost

- **Signature**: `payVerifyReceiptPayV1VerifyReceiptPost(request: Payable.PayVerifyReceiptPayV1VerifyReceiptPostRequest, options?: RequestOptions): ApiPromise<unknown, Payable.PayVerifyReceiptPayV1VerifyReceiptPostError>`
- **Wire**: `POST /pay/v1/verify/receipt`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Payable.PayVerifyReceiptPayV1VerifyReceiptPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payable.PayVerifyReceiptPayV1VerifyReceiptPostRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xPayment` | `header` | `x-payment` | `XPaymentModel` | no |
| `body` | `body` | — | `PayableReceiptVerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XPaymentModel` | `xPaymentModelSchema` | `src/models/unions/xpayment-model.ts` |
| `PayableReceiptVerifyRequest` | `payableReceiptVerifyRequestSchema` | `src/models/payable-receipt-verify-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### payVerifyRfc9421PayV1VerifyRfc9421Post

- **Signature**: `payVerifyRfc9421PayV1VerifyRfc9421Post(request: Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostRequest, options?: RequestOptions): ApiPromise<unknown, Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError>`
- **Wire**: `POST /pay/v1/verify/rfc9421`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] `Record<string, unknown>` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xPayment` | `header` | `x-payment` | `XPaymentModel` | no |
| `body` | `body` | — | `PayableRfc9421VerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XPaymentModel` | `xPaymentModelSchema` | `src/models/unions/xpayment-model.ts` |
| `PayableRfc9421VerifyRequest` | `payableRfc9421VerifyRequestSchema` | `src/models/payable-rfc9421-verify-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### payableIndexPayV1IndexGet

- **Signature**: `payableIndexPayV1IndexGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /pay/v1/index`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### probeCompliancePayV1ComplianceReceiptGet

- **Signature**: `probeCompliancePayV1ComplianceReceiptGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /pay/v1/compliance/receipt`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### probeReceiptPayV1VerifyReceiptGet

- **Signature**: `probeReceiptPayV1VerifyReceiptGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /pay/v1/verify/receipt`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### probeRfc9421PayV1VerifyRfc9421Get

- **Signature**: `probeRfc9421PayV1VerifyRfc9421Get(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /pay/v1/verify/rfc9421`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### probeUrlScreenPayV1ScreenUrlGet

- **Signature**: `probeUrlScreenPayV1ScreenUrlGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /pay/v1/screen/url`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

