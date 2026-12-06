<!-- Generated file — do not edit; regenerated with the SDK. -->

# Discovery — operations

Accessor: `client.discovery` · Source: `src/resources/discovery.ts` · 2 operations · Request types: namespace `Discovery`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listResources

- **Server**: `defaultAlgoVoiAgentTrustBenchDiscoveryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listResources(request?: Discovery.ListResourcesRequest, options?: RequestOptions): ApiPromise<DiscoveryResourcesResponse, ApiError>`
- **Wire**: `GET /discovery/resources`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DiscoveryResourcesResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Discovery.ListResourcesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `origin` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DiscoveryResourcesResponse` | `discoveryResourcesResponseSchema` | `src/models/discovery-resources-response.ts` |

### wellKnownX402

- **Server**: `defaultAlgoVoiAgentTrustBenchDiscoveryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `wellKnownX402(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /.well-known/x402.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

