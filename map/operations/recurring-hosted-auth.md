<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecurringHostedAuth — operations

Accessor: `client.recurringHostedAuth` · Source: `src/resources/recurring-hosted-auth.ts` · 2 operations · Request and error types: namespace `RecurringHostedAuth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### confirmTokenV1RecurringAuthTokenConfirmPost

- **Signature**: `confirmTokenV1RecurringAuthTokenConfirmPost(request: RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostRequest, options?: RequestOptions): ApiPromise<HostedAuthConfirmResponse, RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError>`
- **Wire**: `POST /v1/recurring/auth/{token}/confirm`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **Returns**: `HostedAuthConfirmResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `token` | `path` | — | `string` | yes |
| `idempotencyKey` | `header` | `Idempotency-Key` | `IdempotencyKey` | no |
| `body` | `body` | — | `HostedAuthConfirmRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `IdempotencyKey` | `idempotencyKeySchema` | `src/models/unions/idempotency-key.ts` |
| `HostedAuthConfirmRequest` | `hostedAuthConfirmRequestSchema` | `src/models/hosted-auth-confirm-request.ts` |
| `HostedAuthConfirmResponse` | `hostedAuthConfirmResponseSchema` | `src/models/hosted-auth-confirm-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### resolveTokenV1RecurringAuthTokenGet

- **Signature**: `resolveTokenV1RecurringAuthTokenGet(request: RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetRequest, options?: RequestOptions): ApiPromise<HostedAuthResolveResponse, RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError>`
- **Wire**: `GET /v1/recurring/auth/{token}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `HostedAuthResolveResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `token` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HostedAuthResolveResponse` | `hostedAuthResolveResponseSchema` | `src/models/hosted-auth-resolve-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

