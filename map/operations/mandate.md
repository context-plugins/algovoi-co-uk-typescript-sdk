<!-- Generated file — do not edit; regenerated with the SDK. -->

# Mandate — operations

Accessor: `client.mandate` · Source: `src/resources/mandate.ts` · 1 operation · Request and error types: namespace `Mandate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### mandatePayMandatePayPost

- **Signature**: `mandatePayMandatePayPost(request: Mandate.MandatePayMandatePayPostRequest, options?: RequestOptions): ApiPromise<MandatePayResponse, Mandate.MandatePayMandatePayPostError>`
- **Wire**: `POST /mandate/pay`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MandatePayResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Mandate.MandatePayMandatePayPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Mandate.MandatePayMandatePayPostRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `body` | `body` | — | `MandatePayRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `MandatePayRequest` | `mandatePayRequestSchema` | `src/models/mandate-pay-request.ts` |
| `MandatePayResponse` | `mandatePayResponseSchema` | `src/models/mandate-pay-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

