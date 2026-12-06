<!-- Generated file — do not edit; regenerated with the SDK. -->

# Customers — operations

Accessor: `client.customers` · Source: `src/resources/customers.ts` · 2 operations · Request and error types: namespace `Customers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomerEndpointV1CustomersPost

- **Signature**: `createCustomerEndpointV1CustomersPost(request: Customers.CreateCustomerEndpointV1CustomersPostRequest, options?: RequestOptions): ApiPromise<CustomerResponse, Customers.CreateCustomerEndpointV1CustomersPostError>`
- **Wire**: `POST /v1/customers`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CustomerResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Customers.CreateCustomerEndpointV1CustomersPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.CreateCustomerEndpointV1CustomersPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `CustomerCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `CustomerCreate` | `customerCreateSchema` | `src/models/customer-create.ts` |
| `CustomerResponse` | `customerResponseSchema` | `src/models/customer-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listCustomersEndpointV1CustomersGet

- **Signature**: `listCustomersEndpointV1CustomersGet(request?: Customers.ListCustomersEndpointV1CustomersGetRequest, options?: RequestOptions): ApiPromise<CustomerResponse[], Customers.ListCustomersEndpointV1CustomersGetError>`
- **Wire**: `GET /v1/customers`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CustomerResponse[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Customers.ListCustomersEndpointV1CustomersGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.ListCustomersEndpointV1CustomersGetRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `limit` | `query` | — | `number` | no | `50` |
| `offset` | `query` | — | `number` | no | `0` |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no | — |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no | — |
| `authorization` | `header` | — | `Authorization` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `CustomerResponse` | `customerResponseSchema` | `src/models/customer-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

