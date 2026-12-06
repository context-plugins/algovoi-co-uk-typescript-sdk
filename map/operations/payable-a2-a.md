<!-- Generated file — do not edit; regenerated with the SDK. -->

# PayableA2A — operations

Accessor: `client.payableA2A` · Source: `src/resources/payable-a2-a.ts` · 1 operation · Request types: namespace `PayableA2A`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### a2AJsonrpcA2APost

- **Signature**: `a2AJsonrpcA2APost(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `POST /a2a`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

