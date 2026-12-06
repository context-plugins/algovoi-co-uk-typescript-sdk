<!-- Generated file — do not edit; regenerated with the SDK. -->

# WellKnown — operations

Accessor: `client.wellKnown` · Source: `src/resources/well-known.ts` · 2 operations · Request types: namespace `WellKnown`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### agentCardWellKnownAgentCardJsonGet

- **Signature**: `agentCardWellKnownAgentCardJsonGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /.well-known/agent-card.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### agentCardLegacyWellKnownAgentJsonGet

- **Signature**: `agentCardLegacyWellKnownAgentJsonGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /.well-known/agent.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

