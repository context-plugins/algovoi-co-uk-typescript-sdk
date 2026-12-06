<!-- Generated file — do not edit; regenerated with the SDK. -->

# Payouts — operations

Accessor: `client.payouts` · Source: `src/resources/payouts.ts` · 1 operation · Request and error types: namespace `Payouts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPayoutV1PayoutsPost

- **Signature**: `createPayoutV1PayoutsPost(request: Payouts.CreatePayoutV1PayoutsPostRequest, options?: RequestOptions): ApiPromise<PayoutCreateResponse, Payouts.CreatePayoutV1PayoutsPostError>`
- **Wire**: `POST /v1/payouts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PayoutCreateResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Payouts.CreatePayoutV1PayoutsPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Payouts.CreatePayoutV1PayoutsPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `PayoutCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `PayoutCreate` | `payoutCreateSchema` | `src/models/payout-create.ts` |
| `PayoutCreateResponse` | `payoutCreateResponseSchema` | `src/models/payout-create-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

