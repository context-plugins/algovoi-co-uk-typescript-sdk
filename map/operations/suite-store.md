<!-- Generated file — do not edit; regenerated with the SDK. -->

# SuiteStore — operations

Accessor: `client.suiteStore` · Source: `src/resources/suite-store.ts` · 4 operations · Request and error types: namespace `SuiteStore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### suiteStoreActivateSuiteStoreOrderTokenActivatePost

- **Signature**: `suiteStoreActivateSuiteStoreOrderTokenActivatePost(request: SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostRequest, options?: RequestOptions): ApiPromise<unknown, SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError>`
- **Wire**: `POST /suite-store/order/{token}/activate`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |
| `body` | `body` | `ActivateBody` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActivateBody` | `activateBodySchema` | `src/models/activate-body.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### suiteStoreCheckoutSuiteStoreCheckoutPost

- **Signature**: `suiteStoreCheckoutSuiteStoreCheckoutPost(request: SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostRequest, options?: RequestOptions): ApiPromise<unknown, SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError>`
- **Wire**: `POST /suite-store/checkout`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CheckoutBody` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CheckoutBody` | `checkoutBodySchema` | `src/models/checkout-body.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet

- **Signature**: `suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet(request: SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetRequest, options?: RequestOptions): ApiPromise<unknown, SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError>`
- **Wire**: `GET /suite-store/order/{token}/status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### suiteStoreSettledSuiteStoreSettledPost

- **Signature**: `suiteStoreSettledSuiteStoreSettledPost(request?: SuiteStore.SuiteStoreSettledSuiteStoreSettledPostRequest, options?: RequestOptions): ApiPromise<unknown, SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError>`
- **Wire**: `POST /suite-store/settled`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SuiteStore.SuiteStoreSettledSuiteStoreSettledPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAlgovoiSignature` | `header` | `x-algovoi-signature` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

