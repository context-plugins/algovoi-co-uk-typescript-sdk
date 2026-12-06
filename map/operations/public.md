<!-- Generated file — do not edit; regenerated with the SDK. -->

# Public — operations

Accessor: `client.public` · Source: `src/resources/public.ts` · 2 operations · Request and error types: namespace `Public`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### publicCancelCommitSubscriptionCancelSecretCancelPost

- **Signature**: `publicCancelCommitSubscriptionCancelSecretCancelPost(request: Public.PublicCancelCommitSubscriptionCancelSecretCancelPostRequest, options?: RequestOptions): ApiPromise<string, Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError>`
- **Wire**: `POST /subscription/{cancel_secret}/cancel`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Public.PublicCancelCommitSubscriptionCancelSecretCancelPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `cancelSecret` | `path` | `cancel_secret` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### publicCancelPageSubscriptionCancelSecretCancelGet

- **Signature**: `publicCancelPageSubscriptionCancelSecretCancelGet(request: Public.PublicCancelPageSubscriptionCancelSecretCancelGetRequest, options?: RequestOptions): ApiPromise<string, Public.PublicCancelPageSubscriptionCancelSecretCancelGetError>`
- **Wire**: `GET /subscription/{cancel_secret}/cancel`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Public.PublicCancelPageSubscriptionCancelSecretCancelGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Public.PublicCancelPageSubscriptionCancelSecretCancelGetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `cancelSecret` | `path` | `cancel_secret` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

