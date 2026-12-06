<!-- Generated file — do not edit; regenerated with the SDK. -->

# Meta — operations

Accessor: `client.meta` · Source: `src/resources/meta.ts` · 3 operations · Request types: namespace `Meta`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getStats

- **Server**: `defaultAlgoVoiAgentTrustBenchDiscoveryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStats(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /stats.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### health

- **Server**: `defaultAlgoVoiAgentTrustBenchDiscoveryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `health(options?: RequestOptions): ApiPromise<HealthResponse, ApiError>`
- **Wire**: `GET /health`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `HealthResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `HealthResponse` | `healthResponseSchema` | `src/models/health-response.ts` |

### openapiSchema

- **Server**: `defaultAlgoVoiAgentTrustBenchDiscoveryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `openapiSchema(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /openapi.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

