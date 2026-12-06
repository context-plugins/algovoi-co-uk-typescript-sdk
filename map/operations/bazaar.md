<!-- Generated file — do not edit; regenerated with the SDK. -->

# Bazaar — operations

Accessor: `client.bazaar` · Source: `src/resources/bazaar.ts` · 1 operation · Request types: namespace `Bazaar`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### discoveryResourcesDiscoveryResourcesGet

- **Signature**: `discoveryResourcesDiscoveryResourcesGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /discovery/resources`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

