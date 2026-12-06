<!-- Generated file — do not edit; regenerated with the SDK. -->

# PublicResource — operations

Accessor: `client.publicResource` · Source: `src/resources/public-resource.ts` · 1 operation · Request and error types: namespace `PublicResource`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### publicResourceRTenantShortIdResourceIdGet

- **Signature**: `publicResourceRTenantShortIdResourceIdGet(request: PublicResource.PublicResourceRTenantShortIdResourceIdGetRequest, options?: RequestOptions): ApiPromise<unknown, PublicResource.PublicResourceRTenantShortIdResourceIdGetError>`
- **Wire**: `GET /r/{tenant_short_id}/{resource_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `PublicResource.PublicResourceRTenantShortIdResourceIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"error402"` [402] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PublicResource.PublicResourceRTenantShortIdResourceIdGetRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantShortId` | `path` | `tenant_short_id` | `string` | yes |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `xPayment` | `header` | `X-PAYMENT` | `XPaymentModel` | no |
| `paymentSignature` | `header` | `PAYMENT-SIGNATURE` | `PaymentSignature` | no |
| `xAtbCredential` | `header` | `X-ATB-Credential` | `XAtbCredential` | no |
| `xAtbZkCredential` | `header` | `X-ATB-ZK-Credential` | `XAtbZkCredential` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XPaymentModel` | `xPaymentModelSchema` | `src/models/unions/xpayment-model.ts` |
| `PaymentSignature` | `paymentSignatureSchema` | `src/models/unions/payment-signature.ts` |
| `XAtbCredential` | `xAtbCredentialSchema` | `src/models/unions/xatb-credential.ts` |
| `XAtbZkCredential` | `xAtbZkCredentialSchema` | `src/models/unions/xatb-zk-credential.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

