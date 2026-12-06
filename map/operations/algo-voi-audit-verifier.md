<!-- Generated file — do not edit; regenerated with the SDK. -->

# AlgoVoiAuditVerifier — operations

Accessor: `client.algoVoiAuditVerifier` · Source: `src/resources/algo-voi-audit-verifier.ts` · 1 operation · Request types: namespace `AlgoVoiAuditVerifier`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### rootGet

- **Signature**: `rootGet(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

