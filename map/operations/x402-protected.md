<!-- Generated file — do not edit; regenerated with the SDK. -->

# X402Protected — operations

Accessor: `client.x402Protected` · Source: `src/resources/x402-protected.ts` · 1 operation · Request and error types: namespace `X402Protected`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getProtectedResourceProtectedResourceIdGet

- **Signature**: `getProtectedResourceProtectedResourceIdGet(request: X402Protected.GetProtectedResourceProtectedResourceIdGetRequest, options?: RequestOptions): ApiPromise<unknown, X402Protected.GetProtectedResourceProtectedResourceIdGetError>`
- **Wire**: `GET /protected/{resource_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `X402Protected.GetProtectedResourceProtectedResourceIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `X402Protected.GetProtectedResourceProtectedResourceIdGetRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xPayment` | `header` | `x-payment` | `XPaymentModel` | no |
| `paymentSignature` | `header` | `PAYMENT-SIGNATURE` | `PaymentSignature` | no |
| `xAtbCredential` | `header` | `X-ATB-Credential` | `XAtbCredential` | no |
| `xAtbZkCredential` | `header` | `X-ATB-ZK-Credential` | `XAtbZkCredential` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XPaymentModel` | `xPaymentModelSchema` | `src/models/unions/xpayment-model.ts` |
| `PaymentSignature` | `paymentSignatureSchema` | `src/models/unions/payment-signature.ts` |
| `XAtbCredential` | `xAtbCredentialSchema` | `src/models/unions/xatb-credential.ts` |
| `XAtbZkCredential` | `xAtbZkCredentialSchema` | `src/models/unions/xatb-zk-credential.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

