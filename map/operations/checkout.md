<!-- Generated file — do not edit; regenerated with the SDK. -->

# Checkout — operations

Accessor: `client.checkout` · Source: `src/resources/checkout.ts` · 17 operations · Request and error types: namespace `Checkout`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### abandonCheckoutCheckoutTokenAbandonPost

- **Signature**: `abandonCheckoutCheckoutTokenAbandonPost(request: Checkout.AbandonCheckoutCheckoutTokenAbandonPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.AbandonCheckoutCheckoutTokenAbandonPostError>`
- **Wire**: `POST /checkout/{token}/abandon`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.AbandonCheckoutCheckoutTokenAbandonPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.AbandonCheckoutCheckoutTokenAbandonPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### cancelCheckoutCheckoutTokenCancelPost

- **Signature**: `cancelCheckoutCheckoutTokenCancelPost(request: Checkout.CancelCheckoutCheckoutTokenCancelPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.CancelCheckoutCheckoutTokenCancelPostError>`
- **Wire**: `POST /checkout/{token}/cancel`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.CancelCheckoutCheckoutTokenCancelPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.CancelCheckoutCheckoutTokenCancelPostRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |
| `body` | `body` | `CancelCheckoutRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelCheckoutRequest` | `cancelCheckoutRequestSchema` | `src/models/cancel-checkout-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### checkoutBuildTxnCheckoutTokenBuildTxnGet

- **Signature**: `checkoutBuildTxnCheckoutTokenBuildTxnGet(request: Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError>`
- **Wire**: `GET /checkout/{token}/build-txn`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |
| `sender` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### checkoutQrCheckoutTokenQrGet

- **Signature**: `checkoutQrCheckoutTokenQrGet(request: Checkout.CheckoutQrCheckoutTokenQrGetRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.CheckoutQrCheckoutTokenQrGetError>`
- **Wire**: `GET /checkout/{token}/qr`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.CheckoutQrCheckoutTokenQrGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.CheckoutQrCheckoutTokenQrGetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |
| `data` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### checkoutStatusCheckoutTokenStatusGet

- **Signature**: `checkoutStatusCheckoutTokenStatusGet(request: Checkout.CheckoutStatusCheckoutTokenStatusGetRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.CheckoutStatusCheckoutTokenStatusGetError>`
- **Wire**: `GET /checkout/{token}/status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.CheckoutStatusCheckoutTokenStatusGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.CheckoutStatusCheckoutTokenStatusGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### checkoutSubmitTxnCheckoutTokenSubmitTxnPost

- **Signature**: `checkoutSubmitTxnCheckoutTokenSubmitTxnPost(request: Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError>`
- **Wire**: `POST /checkout/{token}/submit-txn`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### detectPaymentCheckoutTokenDetectGet

- **Signature**: `detectPaymentCheckoutTokenDetectGet(request: Checkout.DetectPaymentCheckoutTokenDetectGetRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.DetectPaymentCheckoutTokenDetectGetError>`
- **Wire**: `GET /checkout/{token}/detect`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.DetectPaymentCheckoutTokenDetectGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.DetectPaymentCheckoutTokenDetectGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### submitSponsoredCheckoutTokenSubmitSponsoredPost

- **Signature**: `submitSponsoredCheckoutTokenSubmitSponsoredPost(request: Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError>`
- **Wire**: `POST /checkout/{token}/submit-sponsored`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |
| `body` | `body` | `Record<string, unknown>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### verifyCheckoutCheckoutTokenVerifyPost

- **Signature**: `verifyCheckoutCheckoutTokenVerifyPost(request: Checkout.VerifyCheckoutCheckoutTokenVerifyPostRequest, options?: RequestOptions): ApiPromise<CheckoutVerifyResponse, Checkout.VerifyCheckoutCheckoutTokenVerifyPostError>`
- **Wire**: `POST /checkout/{token}/verify`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CheckoutVerifyResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.VerifyCheckoutCheckoutTokenVerifyPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.VerifyCheckoutCheckoutTokenVerifyPostRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |
| `body` | `body` | `CheckoutVerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CheckoutVerifyRequest` | `checkoutVerifyRequestSchema` | `src/models/checkout-verify-request.ts` |
| `CheckoutVerifyResponse` | `checkoutVerifyResponseSchema` | `src/models/checkout-verify-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet

- **Signature**: `xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet(request: Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError>`
- **Wire**: `GET /checkout/{token}/xchain/bridge-info`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainBridgeSendCheckoutTokenXchainBridgeSendPost

- **Signature**: `xchainBridgeSendCheckoutTokenXchainBridgeSendPost(request: Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError>`
- **Wire**: `POST /checkout/{token}/xchain/bridge-send`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet

- **Signature**: `xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet(request: Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError>`
- **Wire**: `GET /checkout/{token}/xchain/bridge-status/{tx_hash}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `token` | `path` | — | `string` | yes |
| `txHash` | `path` | `tx_hash` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost

- **Signature**: `xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost(request: Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError>`
- **Wire**: `POST /checkout/{token}/xchain/optin-submit`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainPrepareCheckoutTokenXchainPreparePost

- **Signature**: `xchainPrepareCheckoutTokenXchainPreparePost(request: Checkout.XchainPrepareCheckoutTokenXchainPreparePostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainPrepareCheckoutTokenXchainPreparePostError>`
- **Wire**: `POST /checkout/{token}/xchain/prepare`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainPrepareCheckoutTokenXchainPreparePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainPrepareCheckoutTokenXchainPreparePostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost

- **Signature**: `xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost(request: Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError>`
- **Wire**: `POST /checkout/{token}/xchain/prepare-optin`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost

- **Signature**: `xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost(request: Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError>`
- **Wire**: `POST /checkout/{token}/xchain/source-tx-recorded`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### xchainSubmitCheckoutTokenXchainSubmitPost

- **Signature**: `xchainSubmitCheckoutTokenXchainSubmitPost(request: Checkout.XchainSubmitCheckoutTokenXchainSubmitPostRequest, options?: RequestOptions): ApiPromise<unknown, Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError>`
- **Wire**: `POST /checkout/{token}/xchain/submit`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Checkout.XchainSubmitCheckoutTokenXchainSubmitPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

