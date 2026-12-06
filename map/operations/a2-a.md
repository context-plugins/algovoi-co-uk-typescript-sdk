<!-- Generated file — do not edit; regenerated with the SDK. -->

# A2A — operations

Accessor: `client.a2A` · Source: `src/resources/a2-a.ts` · 16 operations · Request and error types: namespace `A2A`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `algovoi-co-uk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head

- **Signature**: `scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /ext/scoped-authorization-receipts/v1`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### a2Aa2APost

- **Signature**: `a2Aa2APost(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `POST /a2a`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### a2AGibberlinkA2AGibberlinkPost

- **Signature**: `a2AGibberlinkA2AGibberlinkPost(request?: A2A.A2AGibberlinkA2AGibberlinkPostRequest, options?: RequestOptions): ApiPromise<unknown, A2A.A2AGibberlinkA2AGibberlinkPostError>`
- **Wire**: `POST /a2a/gibberlink`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.A2AGibberlinkA2AGibberlinkPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.A2AGibberlinkA2AGibberlinkPostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### a2AHintA2AGet

- **Signature**: `a2AHintA2AGet(options?: RequestOptions): ApiPromise<unknown, ApiError>`
- **Wire**: `GET /a2a`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### a2AJsonrpcA2AJsonrpcPost

- **Signature**: `a2AJsonrpcA2AJsonrpcPost(request?: A2A.A2AJsonrpcA2AJsonrpcPostRequest, options?: RequestOptions): ApiPromise<unknown, A2A.A2AJsonrpcA2AJsonrpcPostError>`
- **Wire**: `POST /a2a/jsonrpc`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.A2AJsonrpcA2AJsonrpcPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.A2AJsonrpcA2AJsonrpcPostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### cancelTaskTasksTaskIdCancelPost

- **Signature**: `cancelTaskTasksTaskIdCancelPost(request: A2A.CancelTaskTasksTaskIdCancelPostRequest, options?: RequestOptions): ApiPromise<unknown, A2A.CancelTaskTasksTaskIdCancelPostError>`
- **Wire**: `POST /tasks/{task_id}:cancel`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.CancelTaskTasksTaskIdCancelPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.CancelTaskTasksTaskIdCancelPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | `task_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### deleteTasksByTaskIdPushNotificationConfigsByConfigId

- **Signature**: `deleteTasksByTaskIdPushNotificationConfigsByConfigId(request: A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdRequest, options?: RequestOptions): ApiPromise<unknown, A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError>`
- **Wire**: `DELETE /tasks/{task_id}/pushNotificationConfigs/{config_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | `task_id` | `string` | yes |
| `configId` | `path` | `config_id` | `ConfigId` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigId` | `configIdSchema` | `src/models/unions/config-id.ts` |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### extendedAgentCardExtendedAgentCardGet

- **Signature**: `extendedAgentCardExtendedAgentCardGet(request?: A2A.ExtendedAgentCardExtendedAgentCardGetRequest, options?: RequestOptions): ApiPromise<unknown, A2A.ExtendedAgentCardExtendedAgentCardGetError>`
- **Wire**: `GET /extendedAgentCard`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.ExtendedAgentCardExtendedAgentCardGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.ExtendedAgentCardExtendedAgentCardGetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### getTasksByTaskIdPushNotificationConfigs

- **Signature**: `getTasksByTaskIdPushNotificationConfigs(request: A2A.GetTasksByTaskIdPushNotificationConfigsRequest, options?: RequestOptions): ApiPromise<unknown, A2A.GetTasksByTaskIdPushNotificationConfigsError>`
- **Wire**: `GET /tasks/{task_id}/pushNotificationConfigs`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.GetTasksByTaskIdPushNotificationConfigsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.GetTasksByTaskIdPushNotificationConfigsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | `task_id` | `string` | yes |
| `configId` | `query` | `config_id` | `ConfigId` | no |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigId` | `configIdSchema` | `src/models/unions/config-id.ts` |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### getTaskTasksTaskIdGet

- **Signature**: `getTaskTasksTaskIdGet(request: A2A.GetTaskTasksTaskIdGetRequest, options?: RequestOptions): ApiPromise<unknown, A2A.GetTaskTasksTaskIdGetError>`
- **Wire**: `GET /tasks/{task_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.GetTaskTasksTaskIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.GetTaskTasksTaskIdGetRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | `task_id` | `string` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### headExtScopedAuthorizationReceiptsV1

- **Signature**: `headExtScopedAuthorizationReceiptsV1(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `HEAD /ext/scoped-authorization-receipts/v1`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AlgovoiCoUkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### listTasksTasksGet

- **Signature**: `listTasksTasksGet(request?: A2A.ListTasksTasksGetRequest, options?: RequestOptions): ApiPromise<unknown, A2A.ListTasksTasksGetError>`
- **Wire**: `GET /tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.ListTasksTasksGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.ListTasksTasksGetRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### messageStreamMessageStreamPost

- **Signature**: `messageStreamMessageStreamPost(request?: A2A.MessageStreamMessageStreamPostRequest, options?: RequestOptions): ApiPromise<unknown, A2A.MessageStreamMessageStreamPostError>`
- **Wire**: `POST /message:stream`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.MessageStreamMessageStreamPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.MessageStreamMessageStreamPostRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet

- **Signature**: `pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet(request: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetRequest, options?: RequestOptions): ApiPromise<unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError>`
- **Wire**: `GET /tasks/{task_id}/pushNotificationConfigs/{config_id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | `task_id` | `string` | yes |
| `configId` | `path` | `config_id` | `ConfigId` | yes |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigId` | `configIdSchema` | `src/models/unions/config-id.ts` |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### pushNotificationConfigTasksTaskIdPushNotificationConfigsPost

- **Signature**: `pushNotificationConfigTasksTaskIdPushNotificationConfigsPost(request: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostRequest, options?: RequestOptions): ApiPromise<unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError>`
- **Wire**: `POST /tasks/{task_id}/pushNotificationConfigs`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | `task_id` | `string` | yes |
| `configId` | `query` | `config_id` | `ConfigId` | no |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigId` | `configIdSchema` | `src/models/unions/config-id.ts` |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### sendMessageMessageSendPost

- **Signature**: `sendMessageMessageSendPost(request: A2A.SendMessageMessageSendPostRequest, options?: RequestOptions): ApiPromise<unknown, A2A.SendMessageMessageSendPostError>`
- **Wire**: `POST /message:send`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `unknown` — a bare `application/json` unknown; the success type *is* the unknown
- **Error**: `AlgovoiCoUkError` with `kind: "api"`, an instance of `A2A.SendMessageMessageSendPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `A2A.SendMessageMessageSendPostRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `tenantId` | `query` | `tenant_id` | `TenantId` | no |
| `xTenantId` | `header` | `x-tenant-id` | `XTenantId` | no |
| `authorization` | `header` | — | `Authorization` | no |
| `body` | `body` | — | `SendMessageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TenantId` | `tenantIdSchema` | `src/models/unions/tenant-id.ts` |
| `XTenantId` | `xTenantIdSchema` | `src/models/unions/xtenant-id.ts` |
| `Authorization` | `authorizationSchema` | `src/models/unions/authorization.ts` |
| `SendMessageRequest` | `sendMessageRequestSchema` | `src/models/send-message-request.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

