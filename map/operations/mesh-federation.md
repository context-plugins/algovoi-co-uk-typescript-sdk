<!-- Generated file — do not edit; regenerated with the SDK. -->

# MeshFederation — operations

Accessor: `client.meshFederation` · Source: `src/resources/mesh-federation.ts` · 2 operations · Request and error types: namespace `MeshFederation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### infoSuiteStoreMeshFedInfoGet

- **Signature**: `infoSuiteStoreMeshFedInfoGet(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /suite-store/mesh-fed/info`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### provisionSuiteStoreMeshFedProvisionPost

- **Signature**: `provisionSuiteStoreMeshFedProvisionPost(request: MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError>`
- **Wire**: `POST /suite-store/mesh-fed/provision`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProvisionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProvisionRequest` | `provisionRequestSchema` | `src/models/provision-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

