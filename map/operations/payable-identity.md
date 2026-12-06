<!-- Generated file — do not edit; regenerated with the SDK. -->

# PayableIdentity — operations

Accessor: `client.payableIdentity` · Source: `src/resources/payable-identity.ts` · 1 operation · Request and error types: namespace `PayableIdentity`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### verifyReceiptPostV1ReceiptVerifyPost

- **Signature**: `verifyReceiptPostV1ReceiptVerifyPost(request: PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostRequest, options?: RequestOptions): ApiPromise<ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi, PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError>`
- **Wire**: `POST /v1/receipt/verify`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi`
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReceiptVerifyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReceiptVerifyRequest` | `receiptVerifyRequestSchema` | `src/models/receipt-verify-request.ts` |
| `ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi` | `receiptVerifyResponseAlgoVoiPayableCorePayableIdentityApiSchema` | `src/models/receipt-verify-response-algo-voi-payable-core-payable-identity-api.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

