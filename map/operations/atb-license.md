<!-- Generated file — do not edit; regenerated with the SDK. -->

# AtbLicense — operations

Accessor: `client.atbLicense` · Source: `src/resources/atb-license.ts` · 1 operation · Request and error types: namespace `AtbLicense`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activateAtbLicenseActivatePost

- **Signature**: `activateAtbLicenseActivatePost(request: AtbLicense.ActivateAtbLicenseActivatePostRequest, options?: RequestOptions): ApiPromise<ActivateResponse, AtbLicense.ActivateAtbLicenseActivatePostError>`
- **Wire**: `POST /atb/license/activate`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActivateResponse`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `AtbLicense.ActivateAtbLicenseActivatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AtbLicense.ActivateAtbLicenseActivatePostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ActivateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActivateRequest` | `activateRequestSchema` | `src/models/activate-request.ts` |
| `ActivateResponse` | `activateResponseSchema` | `src/models/activate-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

