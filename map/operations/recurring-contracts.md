<!-- Generated file — do not edit; regenerated with the SDK. -->

# RecurringContracts — operations

Accessor: `client.recurringContracts` · Source: `src/resources/recurring-contracts.ts` · 1 operation · Request types: namespace `RecurringContracts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAlgorandSpendingCapVaultV1V1RecurringContractsAlgorandSpendingCapVaultV1Get

- **Signature**: `getAlgorandSpendingCapVaultV1V1RecurringContractsAlgorandSpendingCapVaultV1Get(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /v1/recurring/contracts/algorand/spending_cap_vault_v1`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

