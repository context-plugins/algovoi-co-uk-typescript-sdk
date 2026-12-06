<!-- Generated file — do not edit; regenerated with the SDK. -->

# Recurr — operations

Accessor: `client.recurr` · Source: `src/resources/recurr.ts` · 6 operations · Request and error types: namespace `Recurr`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### challengeEndpointV1RecurrAuthChallengePost

- **Signature**: `challengeEndpointV1RecurrAuthChallengePost(request: Recurr.ChallengeEndpointV1RecurrAuthChallengePostRequest, options?: RequestOptions): ApiPromise<ChallengeResponse, Recurr.ChallengeEndpointV1RecurrAuthChallengePostError>`
- **Wire**: `POST /v1/recurr/auth/challenge`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ChallengeResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurr.ChallengeEndpointV1RecurrAuthChallengePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurr.ChallengeEndpointV1RecurrAuthChallengePostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ChallengeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ChallengeRequest` | `challengeRequestSchema` | `src/models/challenge-request.ts` |
| `ChallengeResponse` | `challengeResponseSchema` | `src/models/challenge-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### myInvoicesV1RecurrMeInvoicesGet

- **Signature**: `myInvoicesV1RecurrMeInvoicesGet(request?: Recurr.MyInvoicesV1RecurrMeInvoicesGetRequest, options?: RequestOptions): ApiPromise<SubscriptionInvoiceResponse[], Recurr.MyInvoicesV1RecurrMeInvoicesGetError>`
- **Wire**: `GET /v1/recurr/me/invoices`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubscriptionInvoiceResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurr.MyInvoicesV1RecurrMeInvoicesGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurr.MyInvoicesV1RecurrMeInvoicesGetRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `subscriptionId` | `query` | `subscription_id` | `SubscriptionId` | no | — |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `authorization` | `header` | — | `Authorization` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionId` | `subscriptionIdSchema` | `src/models/unions/subscription-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionInvoiceResponse` | `subscriptionInvoiceResponseSchema` | `src/models/subscription-invoice-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost

- **Signature**: `mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost(request: Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError>`
- **Wire**: `POST /v1/recurr/me/subscriptions/{subscription_id}/cancel`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet

- **Signature**: `mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet(request: Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse, Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError>`
- **Wire**: `GET /v1/recurr/me/subscriptions/{subscription_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubscriptionResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriptionId` | `path` | `subscription_id` | `string` | yes |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### mySubscriptionsV1RecurrMeSubscriptionsGet

- **Signature**: `mySubscriptionsV1RecurrMeSubscriptionsGet(request?: Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetRequest, options?: RequestOptions): ApiPromise<SubscriptionResponse[], Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError>`
- **Wire**: `GET /v1/recurr/me/subscriptions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubscriptionResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetRequest` (4):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `status` | `query` | `StatusMySubscriptionsV1RecurrMeSubscriptionsGet` | no | — |
| `limit` | `query` | `number` | no | `50` |
| `offset` | `query` | `number` | no | `0` |
| `authorization` | `header` | `Authorization` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusMySubscriptionsV1RecurrMeSubscriptionsGet` | `statusMySubscriptionsV1RecurrMeSubscriptionsGetSchema` | `src/models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SubscriptionResponse` | `subscriptionResponseSchema` | `src/models/subscription-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### verifyEndpointV1RecurrAuthVerifyPost

- **Signature**: `verifyEndpointV1RecurrAuthVerifyPost(request: Recurr.VerifyEndpointV1RecurrAuthVerifyPostRequest, options?: RequestOptions): ApiPromise<VerifyResponse, Recurr.VerifyEndpointV1RecurrAuthVerifyPostError>`
- **Wire**: `POST /v1/recurr/auth/verify`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `VerifyResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Recurr.VerifyEndpointV1RecurrAuthVerifyPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recurr.VerifyEndpointV1RecurrAuthVerifyPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `VerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `VerifyRequest` | `verifyRequestSchema` | `src/models/verify-request.ts` |
| `VerifyResponse` | `verifyResponseSchema` | `src/models/verify-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

