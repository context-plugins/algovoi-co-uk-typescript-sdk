<!-- Generated file — do not edit; regenerated with the SDK. -->

# PaymentLinks — operations

Accessor: `client.paymentLinks` · Source: `src/resources/payment-links.ts` · 1 operation · Request and error types: namespace `PaymentLinks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDynamicPaymentLinkV1PaymentLinksPost

- **Signature**: `createDynamicPaymentLinkV1PaymentLinksPost(request: PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostRequest, options?: RequestOptions): ApiPromise<DynamicPaymentLinkResponse, PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError>`
- **Wire**: `POST /v1/payment-links`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DynamicPaymentLinkResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `DynamicPaymentLinkCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `DynamicPaymentLinkCreate` | `dynamicPaymentLinkCreateSchema` | `src/models/dynamic-payment-link-create.ts` |
| `DynamicPaymentLinkResponse` | `dynamicPaymentLinkResponseSchema` | `src/models/dynamic-payment-link-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

