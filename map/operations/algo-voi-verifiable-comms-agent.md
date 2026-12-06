<!-- Generated file — do not edit; regenerated with the SDK. -->

# AlgoVoiVerifiableCommsAgent — operations

Accessor: `client.algoVoiVerifiableCommsAgent` · Source: `src/resources/algo-voi-verifiable-comms-agent.ts` · 1 operation · Request types: namespace `AlgoVoiVerifiableCommsAgent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### landingGet

- **Signature**: `landingGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

