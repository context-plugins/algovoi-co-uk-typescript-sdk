<!-- Generated file — do not edit; regenerated with the SDK. -->

# Profiles — operations

Accessor: `client.profiles` · Source: `src/resources/profiles.ts` · 2 operations · Request and error types: namespace `Profiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getFreebie

- **Server**: `defaultAlgoVoiAgentTrustBenchDiscoveryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFreebie(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /freebie`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### getProfile

- **Server**: `defaultAlgoVoiAgentTrustBenchDiscoveryApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProfile(request: Profiles.GetProfileRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Profiles.GetProfileError>`
- **Wire**: `GET /{profile_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `Profiles.GetProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorGetProfile402"` [402] `ErrorGetProfile402` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.GetProfileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorGetProfile402` | `errorGetProfile402Schema` | `src/models/error-get-profile402.ts` |

