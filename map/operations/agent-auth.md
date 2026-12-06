<!-- Generated file — do not edit; regenerated with the SDK. -->

# AgentAuth — operations

Accessor: `client.agentAuth` · Source: `src/resources/agent-auth.ts` · 2 operations · Request and error types: namespace `AgentAuth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### exchangeAtbCertAuthTokenPost

- **Signature**: `exchangeAtbCertAuthTokenPost(request: AgentAuth.ExchangeAtbCertAuthTokenPostRequest, options?: RequestOptions): ApiPromise<TokenResponse, AgentAuth.ExchangeAtbCertAuthTokenPostError>`
- **Wire**: `POST /auth/token`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TokenResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `AgentAuth.ExchangeAtbCertAuthTokenPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentAuth.ExchangeAtbCertAuthTokenPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `TokenRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `TokenRequest` | `tokenRequestSchema` | `src/models/token-request.ts` |
| `TokenResponse` | `tokenResponseSchema` | `src/models/token-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### sessionStatusAuthTokenStatusGet

- **Signature**: `sessionStatusAuthTokenStatusGet(request?: AgentAuth.SessionStatusAuthTokenStatusGetRequest, options?: RequestOptions): ApiPromise<SessionStatusResponse, AgentAuth.SessionStatusAuthTokenStatusGetError>`
- **Wire**: `GET /auth/token/status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SessionStatusResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `AgentAuth.SessionStatusAuthTokenStatusGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AgentAuth.SessionStatusAuthTokenStatusGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `authorization` | `header` | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SessionStatusResponse` | `sessionStatusResponseSchema` | `src/models/session-status-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

