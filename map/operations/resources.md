<!-- Generated file — do not edit; regenerated with the SDK. -->

# Resources — operations

Accessor: `client.resources` · Source: `src/resources/resources.ts` · 1 operation · Request and error types: namespace `Resources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getResourceResourcesResourceIdGet

- **Signature**: `getResourceResourcesResourceIdGet(request: Resources.GetResourceResourcesResourceIdGetRequest, options?: RequestOptions): ApiPromise<ResourceResponse, Resources.GetResourceResourcesResourceIdGetError>`
- **Wire**: `GET /resources/{resource_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ResourceResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Resources.GetResourceResourcesResourceIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Resources.GetResourceResourcesResourceIdGetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `resource_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `ResourceResponse` | `resourceResponseSchema` | `src/models/resource-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

