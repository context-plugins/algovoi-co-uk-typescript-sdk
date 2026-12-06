<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecurrPublic — operations

Accessor: `client.recurrPublic` · Source: `src/resources/recurr-public.ts` · 3 operations · Request and error types: namespace `RecurrPublic`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### portalPageRecurrPortalGet

- **Signature**: `portalPageRecurrPortalGet(request?: RecurrPublic.PortalPageRecurrPortalGetRequest, options?: RequestOptions): ApiPromise<string, RecurrPublic.PortalPageRecurrPortalGetError>`
- **Wire**: `GET /recurr/portal`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `RecurrPublic.PortalPageRecurrPortalGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecurrPublic.PortalPageRecurrPortalGetRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `chain` | `query` | `string` | no | `"base_mainnet"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### publicCancelCommitRecurrCancelCancelSecretPost

- **Signature**: `publicCancelCommitRecurrCancelCancelSecretPost(request: RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostRequest, options?: RequestOptions): ApiPromise<string, RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError>`
- **Wire**: `POST /recurr/cancel/{cancel_secret}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `cancelSecret` | `path` | `cancel_secret` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### publicCancelPageRecurrCancelCancelSecretGet

- **Signature**: `publicCancelPageRecurrCancelCancelSecretGet(request: RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetRequest, options?: RequestOptions): ApiPromise<string, RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError>`
- **Wire**: `GET /recurr/cancel/{cancel_secret}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `cancelSecret` | `path` | `cancel_secret` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

