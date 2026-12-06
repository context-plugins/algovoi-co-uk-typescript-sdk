<!-- Generated file — do not edit; regenerated with the SDK. -->

# MandatePortal — operations

Accessor: `client.mandatePortal` · Source: `src/resources/mandate-portal.ts` · 3 operations · Request and error types: namespace `MandatePortal`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMandatePortalMandatePortalMandateIdGet

- **Signature**: `getMandatePortalMandatePortalMandateIdGet(request: MandatePortal.GetMandatePortalMandatePortalMandateIdGetRequest, options?: RequestOptions): ApiPromise<MandatePortalResponse, MandatePortal.GetMandatePortalMandatePortalMandateIdGetError>`
- **Wire**: `GET /mandate/portal/{mandate_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MandatePortalResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `MandatePortal.GetMandatePortalMandatePortalMandateIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MandatePortal.GetMandatePortalMandatePortalMandateIdGetRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `mandateId` | `path` | `mandate_id` | `string` | yes | — |
| `includeToken` | `query` | `include_token` | `boolean` | no | `true` |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `MandatePortalResponse` | `mandatePortalResponseSchema` | `src/models/mandate-portal-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### portalTopupCaptureMandatePortalMandateIdTopupCapturePost

- **Signature**: `portalTopupCaptureMandatePortalMandateIdTopupCapturePost(request: MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostRequest, options?: RequestOptions): ApiPromise<TopupCaptureResponse, MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError>`
- **Wire**: `POST /mandate/portal/{mandate_id}/topup/capture`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TopupCaptureResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `mandateId` | `path` | `mandate_id` | `string` | yes |
| `token` | `query` | — | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `TopupCaptureResponse` | `topupCaptureResponseSchema` | `src/models/topup-capture-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### portalTopupInitiateMandatePortalMandateIdTopupInitiatePost

- **Signature**: `portalTopupInitiateMandatePortalMandateIdTopupInitiatePost(request: MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostRequest, options?: RequestOptions): ApiPromise<TopupInitiateResponse, MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError>`
- **Wire**: `POST /mandate/portal/{mandate_id}/topup/initiate`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TopupInitiateResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `mandateId` | `path` | `mandate_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `body` | `body` | — | `TopupInitiateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `TopupInitiateRequest` | `topupInitiateRequestSchema` | `src/models/topup-initiate-request.ts` |
| `TopupInitiateResponse` | `topupInitiateResponseSchema` | `src/models/topup-initiate-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

