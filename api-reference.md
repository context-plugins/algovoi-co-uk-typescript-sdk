# Reference

> Source: [AlgovoiCoUkClient](src/client.ts)

## A2A

> Source: [A2A](src/resources/a2-a.ts)

<details>
<summary><code>scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.a2A.scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>a2Aa2APost(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.a2Aa2APost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.a2Aa2APost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.a2Aa2APost()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.a2A.a2Aa2APost().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>a2AGibberlinkA2AGibberlinkPost(request?: A2A.A2AGibberlinkA2AGibberlinkPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.A2AGibberlinkA2AGibberlinkPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.a2AGibberlinkA2AGibberlinkPost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.A2AGibberlinkA2AGibberlinkPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.a2AGibberlinkA2AGibberlinkPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.a2AGibberlinkA2AGibberlinkPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.A2AGibberlinkA2AGibberlinkPostError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.a2AGibberlinkA2AGibberlinkPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.A2AGibberlinkA2AGibberlinkPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>a2AHintA2AGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A GET probe gets a helpful pointer rather than a bare 405; the real transport is POST.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.a2AHintA2AGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.a2AHintA2AGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.a2AHintA2AGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.a2A.a2AHintA2AGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>a2AJsonrpcA2AJsonrpcPost(request?: A2A.A2AJsonrpcA2AJsonrpcPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.A2AJsonrpcA2AJsonrpcPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A2A JSON-RPC 2.0 endpoint (advertised as the JSONRPC interface).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.a2AJsonrpcA2AJsonrpcPost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.A2AJsonrpcA2AJsonrpcPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.a2AJsonrpcA2AJsonrpcPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.a2AJsonrpcA2AJsonrpcPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.A2AJsonrpcA2AJsonrpcPostError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.a2AJsonrpcA2AJsonrpcPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.A2AJsonrpcA2AJsonrpcPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelTaskTasksTaskIdCancelPost(request: A2A.CancelTaskTasksTaskIdCancelPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.CancelTaskTasksTaskIdCancelPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancel a task. Since AlgoVoi tasks complete synchronously, only
tasks in 'submitted' or 'working' state can be cancelled.
Completed/failed tasks return TaskNotCancelable.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.cancelTaskTasksTaskIdCancelPost({ taskId: "some example string" });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.CancelTaskTasksTaskIdCancelPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A
  .cancelTaskTasksTaskIdCancelPost({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.cancelTaskTasksTaskIdCancelPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.CancelTaskTasksTaskIdCancelPostError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.cancelTaskTasksTaskIdCancelPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.CancelTaskTasksTaskIdCancelPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTasksByTaskIdPushNotificationConfigsByConfigId(request: A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Push notifications are not supported (capabilities.pushNotifications=false).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.deleteTasksByTaskIdPushNotificationConfigsByConfigId({
    taskId: "some example string",
    configId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A
  .deleteTasksByTaskIdPushNotificationConfigsByConfigId({
    taskId: "some example string",
    configId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | - |
| <code>configId</code> | <code>[ConfigId](src/models/unions/config-id.ts)</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.deleteTasksByTaskIdPushNotificationConfigsByConfigId(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.deleteTasksByTaskIdPushNotificationConfigsByConfigId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>extendedAgentCardExtendedAgentCardGet(request?: A2A.ExtendedAgentCardExtendedAgentCardGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.ExtendedAgentCardExtendedAgentCardGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Authenticated extended agent card.
Returns the base card enriched with tenant-specific endpoint info.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.extendedAgentCardExtendedAgentCardGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.ExtendedAgentCardExtendedAgentCardGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.extendedAgentCardExtendedAgentCardGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.extendedAgentCardExtendedAgentCardGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.ExtendedAgentCardExtendedAgentCardGetError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.extendedAgentCardExtendedAgentCardGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.ExtendedAgentCardExtendedAgentCardGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTasksByTaskIdPushNotificationConfigs(request: A2A.GetTasksByTaskIdPushNotificationConfigsRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.GetTasksByTaskIdPushNotificationConfigsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Push notifications are not supported (capabilities.pushNotifications=false).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.getTasksByTaskIdPushNotificationConfigs({
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.GetTasksByTaskIdPushNotificationConfigsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A
  .getTasksByTaskIdPushNotificationConfigs({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | - |
| <code>configId?</code> | <code>[ConfigId](src/models/unions/config-id.ts)</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.getTasksByTaskIdPushNotificationConfigs(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.GetTasksByTaskIdPushNotificationConfigsError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.getTasksByTaskIdPushNotificationConfigs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.GetTasksByTaskIdPushNotificationConfigsError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTaskTasksTaskIdGet(request: A2A.GetTaskTasksTaskIdGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.GetTaskTasksTaskIdGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the current state of a task by ID (serialized to the negotiated version).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.getTaskTasksTaskIdGet({ taskId: "some example string" });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.GetTaskTasksTaskIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.getTaskTasksTaskIdGet({ taskId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.getTaskTasksTaskIdGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.GetTaskTasksTaskIdGetError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.getTaskTasksTaskIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.GetTaskTasksTaskIdGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>headExtScopedAuthorizationReceiptsV1(options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.a2A.headExtScopedAuthorizationReceiptsV1();
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.headExtScopedAuthorizationReceiptsV1().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.headExtScopedAuthorizationReceiptsV1()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.a2A.headExtScopedAuthorizationReceiptsV1().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTasksTasksGet(request?: A2A.ListTasksTasksGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.ListTasksTasksGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List recent tasks for this session. Returns tasks from the in-process store
(TTL 10 minutes), serialized to the negotiated A2A version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.listTasksTasksGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.ListTasksTasksGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.listTasksTasksGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.listTasksTasksGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.ListTasksTasksGetError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.listTasksTasksGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.ListTasksTasksGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>messageStreamMessageStreamPost(request?: A2A.MessageStreamMessageStreamPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.MessageStreamMessageStreamPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Streaming is not supported (capabilities.streaming=false) — return a
typed UnsupportedOperation error (400) rather than a bare 404/405.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.messageStreamMessageStreamPost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.MessageStreamMessageStreamPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.messageStreamMessageStreamPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.messageStreamMessageStreamPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.MessageStreamMessageStreamPostError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.messageStreamMessageStreamPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.MessageStreamMessageStreamPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet(request: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Push notifications are not supported (capabilities.pushNotifications=false).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet({
    taskId: "some example string",
    configId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A
  .pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet({
    taskId: "some example string",
    configId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | - |
| <code>configId</code> | <code>[ConfigId](src/models/unions/config-id.ts)</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pushNotificationConfigTasksTaskIdPushNotificationConfigsPost(request: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Push notifications are not supported (capabilities.pushNotifications=false).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.pushNotificationConfigTasksTaskIdPushNotificationConfigsPost({
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A
  .pushNotificationConfigTasksTaskIdPushNotificationConfigsPost({ taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskId</code> | <code>string</code> | - |
| <code>configId?</code> | <code>[ConfigId](src/models/unions/config-id.ts)</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.pushNotificationConfigTasksTaskIdPushNotificationConfigsPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.pushNotificationConfigTasksTaskIdPushNotificationConfigsPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendMessageMessageSendPost(request: A2A.SendMessageMessageSendPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, A2A.SendMessageMessageSendPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Send a message to the AlgoVoi payment agent (A2A HTTP+JSON binding).

Returns the completed Task as the bare resource, serialized to the
negotiated A2A version (0.3 or 1.0). The AlgoVoi payment skills
(verify-payment, create-checkout, check-status, post-twitter-checkout) are
invoked via a `skill` marker in a DataPart; a skill-less message is
acknowledged with a completed task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.a2A.sendMessageMessageSendPost({ body: { message: {} } });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type A2A.SendMessageMessageSendPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.a2A.sendMessageMessageSendPost({ body: { message: {} } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[SendMessageRequest](src/models/send-message-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.a2A.sendMessageMessageSendPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[A2A.SendMessageMessageSendPostError](src/resources/a2-a.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.a2A.sendMessageMessageSendPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, A2A.SendMessageMessageSendPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AgentAuth

> Source: [AgentAuth](src/resources/agent-auth.ts)

<details>
<summary><code>exchangeAtbCertAuthTokenPost(request: AgentAuth.ExchangeAtbCertAuthTokenPostRequest, options?: RequestOptions): ApiPromise&lt;TokenResponse, AgentAuth.ExchangeAtbCertAuthTokenPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exchange an ATB ZKP certificate for an agent session token.

Requires normal API key auth (X-Tenant-Id + Authorization: Bearer )
for this request only. The returned token is used for all subsequent calls
within the session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentAuth.exchangeAtbCertAuthTokenPost({ body: {} });
  // TODO: Handle 'response' of type TokenResponse
} catch (err) {
  // TODO: Handle 'err' of type AgentAuth.ExchangeAtbCertAuthTokenPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentAuth.exchangeAtbCertAuthTokenPost({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TokenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[TokenRequest](src/models/token-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentAuth.exchangeAtbCertAuthTokenPost(request)`

- **OnSuccess**: <code>[TokenResponse](src/models/token-response.ts)</code>
- **OnError**: throws <code>[AgentAuth.ExchangeAtbCertAuthTokenPostError](src/resources/agent-auth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentAuth.exchangeAtbCertAuthTokenPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TokenResponse, AgentAuth.ExchangeAtbCertAuthTokenPostError&gt;</code>, with `result.value` of type <code>[TokenResponse](src/models/token-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sessionStatusAuthTokenStatusGet(request?: AgentAuth.SessionStatusAuthTokenStatusGetRequest, options?: RequestOptions): ApiPromise&lt;SessionStatusResponse, AgentAuth.SessionStatusAuthTokenStatusGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return spend vs cap for a live agent session token.

Pass the session token as `Authorization: Bearer `.
This endpoint does NOT require X-Tenant-Id — the tenant_id is read from
the token claims. Returns 401 if the token is invalid or expired.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agentAuth.sessionStatusAuthTokenStatusGet();
  // TODO: Handle 'response' of type SessionStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type AgentAuth.SessionStatusAuthTokenStatusGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agentAuth.sessionStatusAuthTokenStatusGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SessionStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agentAuth.sessionStatusAuthTokenStatusGet(request)`

- **OnSuccess**: <code>[SessionStatusResponse](src/models/session-status-response.ts)</code>
- **OnError**: throws <code>[AgentAuth.SessionStatusAuthTokenStatusGetError](src/resources/agent-auth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agentAuth.sessionStatusAuthTokenStatusGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SessionStatusResponse, AgentAuth.SessionStatusAuthTokenStatusGetError&gt;</code>, with `result.value` of type <code>[SessionStatusResponse](src/models/session-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AlgoVoiAuditVerifier

> Source: [AlgoVoiAuditVerifier](src/resources/algo-voi-audit-verifier.ts)

<details>
<summary><code>rootGet(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.algoVoiAuditVerifier.rootGet();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.algoVoiAuditVerifier.rootGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.algoVoiAuditVerifier.rootGet()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.algoVoiAuditVerifier.rootGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AlgoVoiVerifiableCommsAgent

> Source: [AlgoVoiVerifiableCommsAgent](src/resources/algo-voi-verifiable-comms-agent.ts)

<details>
<summary><code>landingGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.algoVoiVerifiableCommsAgent.landingGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.algoVoiVerifiableCommsAgent.landingGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.algoVoiVerifiableCommsAgent.landingGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.algoVoiVerifiableCommsAgent.landingGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ap2

> Source: [Ap2](src/resources/ap2.ts)

<details>
<summary><code>ap2VerifyV1Ap2VerifyPost(request: Ap2.Ap2VerifyV1Ap2VerifyPostRequest, options?: RequestOptions): ApiPromise&lt;Ap2VerifyResponse, Ap2.Ap2VerifyV1Ap2VerifyPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify an AP2 mandate credential submitted by a payer.

The mandate dict must contain a ``signature`` field holding the JWT
access token issued by POST /ap2/confirm. The gateway verifies the
JWT signature, checks that the tenant_id claim matches the authenticated
tenant, and confirms the token has not expired.

Returns ``{"verified": true}`` on success.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ap2.ap2VerifyV1Ap2VerifyPost({ body: { mandate: { key: {} } } });
  // TODO: Handle 'response' of type Ap2VerifyResponse
} catch (err) {
  // TODO: Handle 'err' of type Ap2.Ap2VerifyV1Ap2VerifyPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ap2.ap2VerifyV1Ap2VerifyPost({ body: { mandate: { key: {} } } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Ap2VerifyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantIdAp2VerifyV1Ap2VerifyPost](src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[Ap2VerifyRequest](src/models/ap2-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ap2.ap2VerifyV1Ap2VerifyPost(request)`

- **OnSuccess**: <code>[Ap2VerifyResponse](src/models/ap2-verify-response.ts)</code>
- **OnError**: throws <code>[Ap2.Ap2VerifyV1Ap2VerifyPostError](src/resources/ap2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ap2.ap2VerifyV1Ap2VerifyPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Ap2VerifyResponse, Ap2.Ap2VerifyV1Ap2VerifyPostError&gt;</code>, with `result.value` of type <code>[Ap2VerifyResponse](src/models/ap2-verify-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>confirmPaymentAp2ConfirmPost(request: Ap2.ConfirmPaymentAp2ConfirmPostRequest, options?: RequestOptions): ApiPromise&lt;Ap2ConfirmResponse, Ap2.ConfirmPaymentAp2ConfirmPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ap2.confirmPaymentAp2ConfirmPost({
    body: {
      paymentId: "00000000-0000-0000-0000-000000000000",
      txId: "some example string",
      network: "some example string",
    },
  });
  // TODO: Handle 'response' of type Ap2ConfirmResponse
} catch (err) {
  // TODO: Handle 'err' of type Ap2.ConfirmPaymentAp2ConfirmPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ap2
  .confirmPaymentAp2ConfirmPost({
    body: {
      paymentId: "00000000-0000-0000-0000-000000000000",
      txId: "some example string",
      network: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Ap2ConfirmResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantIdAp2VerifyV1Ap2VerifyPost](src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[Ap2ConfirmRequest](src/models/ap2-confirm-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ap2.confirmPaymentAp2ConfirmPost(request)`

- **OnSuccess**: <code>[Ap2ConfirmResponse](src/models/ap2-confirm-response.ts)</code>
- **OnError**: throws <code>[Ap2.ConfirmPaymentAp2ConfirmPostError](src/resources/ap2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ap2.confirmPaymentAp2ConfirmPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Ap2ConfirmResponse, Ap2.ConfirmPaymentAp2ConfirmPostError&gt;</code>, with `result.value` of type <code>[Ap2ConfirmResponse](src/models/ap2-confirm-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStatusAp2StatusCartIdGet(request: Ap2.GetStatusAp2StatusCartIdGetRequest, options?: RequestOptions): ApiPromise&lt;Ap2StatusResponse, Ap2.GetStatusAp2StatusCartIdGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ap2.getStatusAp2StatusCartIdGet({ cartId: "some example string" });
  // TODO: Handle 'response' of type Ap2StatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Ap2.GetStatusAp2StatusCartIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ap2.getStatusAp2StatusCartIdGet({ cartId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Ap2StatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cartId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantIdAp2VerifyV1Ap2VerifyPost](src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ap2.getStatusAp2StatusCartIdGet(request)`

- **OnSuccess**: <code>[Ap2StatusResponse](src/models/ap2-status-response.ts)</code>
- **OnError**: throws <code>[Ap2.GetStatusAp2StatusCartIdGetError](src/resources/ap2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ap2.getStatusAp2StatusCartIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Ap2StatusResponse, Ap2.GetStatusAp2StatusCartIdGetError&gt;</code>, with `result.value` of type <code>[Ap2StatusResponse](src/models/ap2-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>initiatePaymentAp2PayPost(request: Ap2.InitiatePaymentAp2PayPostRequest, options?: RequestOptions): ApiPromise&lt;Ap2PayResponse, Ap2.InitiatePaymentAp2PayPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ap2.initiatePaymentAp2PayPost({
    body: {
      cartId: "some example string",
      mandate: {
        paymentMandateContents: {
          paymentMandateId: "some example string",
          paymentDetailsId: "some example string",
          paymentDetailsTotal: {
            label: "some example string",
            amount: { currency: "some example string", value: 1.5 },
          },
          paymentResponse: { requestId: "some example string", methodName: "some example string" },
          merchantAgent: "some example string",
        },
      },
    },
  });
  // TODO: Handle 'response' of type Ap2PayResponse
} catch (err) {
  // TODO: Handle 'err' of type Ap2.InitiatePaymentAp2PayPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ap2
  .initiatePaymentAp2PayPost({
    body: {
      cartId: "some example string",
      mandate: {
        paymentMandateContents: {
          paymentMandateId: "some example string",
          paymentDetailsId: "some example string",
          paymentDetailsTotal: {
            label: "some example string",
            amount: { currency: "some example string", value: 1.5 },
          },
          paymentResponse: { requestId: "some example string", methodName: "some example string" },
          merchantAgent: "some example string",
        },
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Ap2PayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantIdAp2VerifyV1Ap2VerifyPost](src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[Ap2PayRequest](src/models/ap2-pay-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ap2.initiatePaymentAp2PayPost(request)`

- **OnSuccess**: <code>[Ap2PayResponse](src/models/ap2-pay-response.ts)</code>
- **OnError**: throws <code>[Ap2.InitiatePaymentAp2PayPostError](src/resources/ap2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ap2.initiatePaymentAp2PayPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Ap2PayResponse, Ap2.InitiatePaymentAp2PayPostError&gt;</code>, with `result.value` of type <code>[Ap2PayResponse](src/models/ap2-pay-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExtensionsAp2ExtensionsGet(options?: RequestOptions): ApiPromise&lt;Ap2ExtensionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the AP2 extensions this gateway supports. Used by AP2 agents to
discover available payment methods (e.g. AlgoVoi crypto rails) before
constructing a CartMandate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ap2.listExtensionsAp2ExtensionsGet();
  // TODO: Handle 'response' of type Ap2ExtensionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ap2.listExtensionsAp2ExtensionsGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Ap2ExtensionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ap2.listExtensionsAp2ExtensionsGet()`

- **OnSuccess**: <code>[Ap2ExtensionsResponse](src/models/ap2-extensions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.ap2.listExtensionsAp2ExtensionsGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Ap2ExtensionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[Ap2ExtensionsResponse](src/models/ap2-extensions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitCartAp2CartPost(request: Ap2.SubmitCartAp2CartPostRequest, options?: RequestOptions): ApiPromise&lt;Ap2CartResponse, Ap2.SubmitCartAp2CartPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ap2.submitCartAp2CartPost({
    body: {
      intentId: "00000000-0000-0000-0000-000000000000",
      mandate: {
        contents: {
          id: "some example string",
          userCartConfirmationRequired: true,
          paymentRequest: {
            methodData: [{ supportedMethods: "some example string" }],
            details: {
              id: "some example string",
              displayItems: [
                { label: "some example string", amount: { currency: "some example string", value: 1.5 } },
              ],
              total: {
                label: "some example string",
                amount: { currency: "some example string", value: 1.5 },
              },
            },
          },
          cartExpiry: "some example string",
          merchantName: "some example string",
        },
      },
    },
  });
  // TODO: Handle 'response' of type Ap2CartResponse
} catch (err) {
  // TODO: Handle 'err' of type Ap2.SubmitCartAp2CartPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ap2
  .submitCartAp2CartPost({
    body: {
      intentId: "00000000-0000-0000-0000-000000000000",
      mandate: {
        contents: {
          id: "some example string",
          userCartConfirmationRequired: true,
          paymentRequest: {
            methodData: [{ supportedMethods: "some example string" }],
            details: {
              id: "some example string",
              displayItems: [
                { label: "some example string", amount: { currency: "some example string", value: 1.5 } },
              ],
              total: {
                label: "some example string",
                amount: { currency: "some example string", value: 1.5 },
              },
            },
          },
          cartExpiry: "some example string",
          merchantName: "some example string",
        },
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Ap2CartResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantIdAp2VerifyV1Ap2VerifyPost](src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[Ap2CartRequest](src/models/ap2-cart-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ap2.submitCartAp2CartPost(request)`

- **OnSuccess**: <code>[Ap2CartResponse](src/models/ap2-cart-response.ts)</code>
- **OnError**: throws <code>[Ap2.SubmitCartAp2CartPostError](src/resources/ap2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ap2.submitCartAp2CartPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Ap2CartResponse, Ap2.SubmitCartAp2CartPostError&gt;</code>, with `result.value` of type <code>[Ap2CartResponse](src/models/ap2-cart-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitIntentAp2IntentPost(request: Ap2.SubmitIntentAp2IntentPostRequest, options?: RequestOptions): ApiPromise&lt;Ap2IntentResponse, Ap2.SubmitIntentAp2IntentPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Receive an IntentMandate. If user_authorization is present (SD-JWT-VC),
verification is deferred to /pay where it binds to specific cart and
payment hashes — at /intent stage we have nothing concrete to bind to.

Per spec: if intent is not user-signed, user_cart_confirmation_required
MUST be True (otherwise the agent could shop unilaterally without consent).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ap2.submitIntentAp2IntentPost({
    body: {
      mandate: { naturalLanguageDescription: "some example string", intentExpiry: "some example string" },
    },
  });
  // TODO: Handle 'response' of type Ap2IntentResponse
} catch (err) {
  // TODO: Handle 'err' of type Ap2.SubmitIntentAp2IntentPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ap2
  .submitIntentAp2IntentPost({
    body: {
      mandate: { naturalLanguageDescription: "some example string", intentExpiry: "some example string" },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Ap2IntentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantIdAp2VerifyV1Ap2VerifyPost](src/models/unions/tenant-id-ap2-verify-v1-ap2-verify-post.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[Ap2IntentRequest](src/models/ap2-intent-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ap2.submitIntentAp2IntentPost(request)`

- **OnSuccess**: <code>[Ap2IntentResponse](src/models/ap2-intent-response.ts)</code>
- **OnError**: throws <code>[Ap2.SubmitIntentAp2IntentPostError](src/resources/ap2.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ap2.submitIntentAp2IntentPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Ap2IntentResponse, Ap2.SubmitIntentAp2IntentPostError&gt;</code>, with `result.value` of type <code>[Ap2IntentResponse](src/models/ap2-intent-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AtbLicense

> Source: [AtbLicense](src/resources/atb-license.ts)

<details>
<summary><code>activateAtbLicenseActivatePost(request: AtbLicense.ActivateAtbLicenseActivatePostRequest, options?: RequestOptions): ApiPromise&lt;ActivateResponse, AtbLicense.ActivateAtbLicenseActivatePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Issue a Falcon-signed activation token for an atb-zkp-service operator.

The returned token must be verified by the container against the AlgoVoi
license public key before the service will start. Tokens are bound to the
operator's DID and nonce — replay of a stolen token fails nonce validation
on the container side.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.atbLicense.activateAtbLicenseActivatePost({
    body: { operatorDid: "some example string", nonce: "some example string" },
  });
  // TODO: Handle 'response' of type ActivateResponse
} catch (err) {
  // TODO: Handle 'err' of type AtbLicense.ActivateAtbLicenseActivatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.atbLicense
  .activateAtbLicenseActivatePost({
    body: { operatorDid: "some example string", nonce: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ActivateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ActivateRequest](src/models/activate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.atbLicense.activateAtbLicenseActivatePost(request)`

- **OnSuccess**: <code>[ActivateResponse](src/models/activate-response.ts)</code>
- **OnError**: throws <code>[AtbLicense.ActivateAtbLicenseActivatePostError](src/resources/atb-license.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.atbLicense.activateAtbLicenseActivatePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ActivateResponse, AtbLicense.ActivateAtbLicenseActivatePostError&gt;</code>, with `result.value` of type <code>[ActivateResponse](src/models/activate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Bazaar

> Source: [Bazaar](src/resources/bazaar.ts)

<details>
<summary><code>discoveryResourcesDiscoveryResourcesGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the Bazaar-shaped list of x402-payable resources on this
facilitator. See module docstring for schema + scope.

The Agent Trust Bench has its own Bazaar surface at
https://agent-trust-bench.algovoi.co.uk/discovery/resources since
the bench was extracted to its own service on VM4 (2026-05-09).
This gateway's catalog is now scoped to tenant resources only;
bench resources are advertised by the bench's own discovery
endpoint as the canonical source. A `related_facilitators` hint
points Bazaar crawlers at the bench so cross-facilitator
discovery still works.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.bazaar.discoveryResourcesDiscoveryResourcesGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.bazaar.discoveryResourcesDiscoveryResourcesGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.bazaar.discoveryResourcesDiscoveryResourcesGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.bazaar.discoveryResourcesDiscoveryResourcesGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Checkout

> Source: [Checkout](src/resources/checkout.ts)

<details>
<summary><code>abandonCheckoutCheckoutTokenAbandonPost(request: Checkout.AbandonCheckoutCheckoutTokenAbandonPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.AbandonCheckoutCheckoutTokenAbandonPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Customer-initiated checkout abandonment.

No `cancel_secret` required: anyone who has the checkout URL can already
walk away from their own checkout. This endpoint just makes the
abandonment EXPLICIT to the platform — without it, the merchant order
stays in `Pending` indefinitely, and OpenCart's `algovoi.callback`
polling our `/status` would still see `active`, leading to confusing
UX where a cancelled checkout returns to the merchant's checkout page
instead of the merchant's "order cancelled" page.

Only `active` links can be abandoned:
* `paid` → 409 Conflict (let the JS show "Payment confirmed" instead)
* `cancelled`→ 200 (idempotent — already cancelled)
* `expired` → 410 Gone

On success: marks `link.status = 'cancelled'` AND notifies the merchant
platform (OpenCart etc.) to mark the order as Cancelled on their side.
Always returns the redirect_url so the JS can wire the "Return to store"
link target.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.abandonCheckoutCheckoutTokenAbandonPost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.AbandonCheckoutCheckoutTokenAbandonPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .abandonCheckoutCheckoutTokenAbandonPost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.abandonCheckoutCheckoutTokenAbandonPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.AbandonCheckoutCheckoutTokenAbandonPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.abandonCheckoutCheckoutTokenAbandonPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.AbandonCheckoutCheckoutTokenAbandonPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelCheckoutCheckoutTokenCancelPost(request: Checkout.CancelCheckoutCheckoutTokenCancelPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.CancelCheckoutCheckoutTokenCancelPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancel an active checkout link. Sets status to 'cancelled'.

F5 security fix: requires cancel_secret in the request body. The secret
is generated at link-creation time and returned to the merchant only —
it is never embedded in the public checkout page. This prevents an
attacker who merely knows the checkout URL from cancelling the link.

Only active links can be cancelled. Paid/expired/already-cancelled links
return 409/410. Returns redirect_url so callers can redirect customers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.cancelCheckoutCheckoutTokenCancelPost({
    token: "some example string",
    body: { cancelSecret: "some example string" },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.CancelCheckoutCheckoutTokenCancelPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .cancelCheckoutCheckoutTokenCancelPost({
    token: "some example string",
    body: { cancelSecret: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>body</code> | <code>[CancelCheckoutRequest](src/models/cancel-checkout-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.cancelCheckoutCheckoutTokenCancelPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.CancelCheckoutCheckoutTokenCancelPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.cancelCheckoutCheckoutTokenCancelPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.CancelCheckoutCheckoutTokenCancelPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkoutBuildTxnCheckoutTokenBuildTxnGet(request: Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Build an unsigned Algorand/VOI transaction for WalletConnect signing.
Caller supplies ?sender=. Returns {unsigned_txn: } ready
to pass straight to algo_signTxn — no algosdk needed in the browser.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.checkoutBuildTxnCheckoutTokenBuildTxnGet({
    token: "some example string",
    sender: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .checkoutBuildTxnCheckoutTokenBuildTxnGet({ token: "some example string", sender: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>sender</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.checkoutBuildTxnCheckoutTokenBuildTxnGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.checkoutBuildTxnCheckoutTokenBuildTxnGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkoutQrCheckoutTokenQrGet(request: Checkout.CheckoutQrCheckoutTokenQrGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.CheckoutQrCheckoutTokenQrGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generate a QR code PNG for any short string (used for WalletConnect pairing URIs).
Returns image/png so the browser can use it as without any JS QR library.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.checkoutQrCheckoutTokenQrGet({
    token: "some example string",
    data: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.CheckoutQrCheckoutTokenQrGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .checkoutQrCheckoutTokenQrGet({ token: "some example string", data: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>data</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.checkoutQrCheckoutTokenQrGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.CheckoutQrCheckoutTokenQrGetError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.checkoutQrCheckoutTokenQrGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.CheckoutQrCheckoutTokenQrGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkoutStatusCheckoutTokenStatusGet(request: Checkout.CheckoutStatusCheckoutTokenStatusGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.CheckoutStatusCheckoutTokenStatusGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Polling endpoint — returns whether the link has been paid.

Safe to call repeatedly; does not mutate state.
Returns { "status": "active"|"paid"|"expired"|"cancelled", "redirect_url": str|null }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.checkoutStatusCheckoutTokenStatusGet({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.CheckoutStatusCheckoutTokenStatusGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .checkoutStatusCheckoutTokenStatusGet({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.checkoutStatusCheckoutTokenStatusGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.CheckoutStatusCheckoutTokenStatusGetError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.checkoutStatusCheckoutTokenStatusGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.CheckoutStatusCheckoutTokenStatusGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkoutSubmitTxnCheckoutTokenSubmitTxnPost(request: Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accept a base64-encoded signed Algorand/VOI transaction, submit it to algod,
and return the tx_id for verification via the existing /verify endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.checkoutSubmitTxnCheckoutTokenSubmitTxnPost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .checkoutSubmitTxnCheckoutTokenSubmitTxnPost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.checkoutSubmitTxnCheckoutTokenSubmitTxnPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.checkoutSubmitTxnCheckoutTokenSubmitTxnPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detectPaymentCheckoutTokenDetectGet(request: Checkout.DetectPaymentCheckoutTokenDetectGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.DetectPaymentCheckoutTokenDetectGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Auto-detect inbound payment by polling the chain's indexer/mirror node.

Supports all chains:
- Algorand/VOI: queries indexer /v2/transactions?address=...¬e-prefix=...
- Hedera: queries Mirror Node /api/v1/transactions?account.id=...

Returns {"found": true, "tx_id": "..."} when detected, or {"found": false}.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.detectPaymentCheckoutTokenDetectGet({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.DetectPaymentCheckoutTokenDetectGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .detectPaymentCheckoutTokenDetectGet({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.detectPaymentCheckoutTokenDetectGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.DetectPaymentCheckoutTokenDetectGetError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.detectPaymentCheckoutTokenDetectGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.DetectPaymentCheckoutTokenDetectGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitSponsoredCheckoutTokenSubmitSponsoredPost(request: Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accept a customer's signed 0-fee transaction and submit it via the
tenant's sponsor wallet (atomic group fee pooling).

Body: { "signed_tx": base64, "chain": "algorand-mainnet" | "voi-mainnet" }

If the tenant has no sponsor wallet configured, returns
{"error": "not_sponsored", "fallback": true} so the client can fall back
to normal payment flow.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.submitSponsoredCheckoutTokenSubmitSponsoredPost({
    token: "some example string",
    body: { key: {} },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .submitSponsoredCheckoutTokenSubmitSponsoredPost({ token: "some example string", body: { key: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.submitSponsoredCheckoutTokenSubmitSponsoredPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.submitSponsoredCheckoutTokenSubmitSponsoredPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyCheckoutCheckoutTokenVerifyPost(request: Checkout.VerifyCheckoutCheckoutTokenVerifyPostRequest, options?: RequestOptions): ApiPromise&lt;CheckoutVerifyResponse, Checkout.VerifyCheckoutCheckoutTokenVerifyPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify the payer's on-chain transaction and mark the payment link paid.

The payer must have sent exactly the required amount to the receiver address
on the correct chain. The facilitator performs the on-chain verification.

Returns the redirect_url on success so the browser JS can redirect.
Returns 422 if the transaction is invalid or cannot be verified.
Returns 409 if the link is already paid.
Returns 410 if the link is expired or cancelled.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.verifyCheckoutCheckoutTokenVerifyPost({
    token: "some example string",
    body: { txId: "some example string" },
  });
  // TODO: Handle 'response' of type CheckoutVerifyResponse
} catch (err) {
  // TODO: Handle 'err' of type Checkout.VerifyCheckoutCheckoutTokenVerifyPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .verifyCheckoutCheckoutTokenVerifyPost({
    token: "some example string",
    body: { txId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CheckoutVerifyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>body</code> | <code>[CheckoutVerifyRequest](src/models/checkout-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.verifyCheckoutCheckoutTokenVerifyPost(request)`

- **OnSuccess**: <code>[CheckoutVerifyResponse](src/models/checkout-verify-response.ts)</code>
- **OnError**: throws <code>[Checkout.VerifyCheckoutCheckoutTokenVerifyPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.verifyCheckoutCheckoutTokenVerifyPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CheckoutVerifyResponse, Checkout.VerifyCheckoutCheckoutTokenVerifyPostError&gt;</code>, with `result.value` of type <code>[CheckoutVerifyResponse](src/models/checkout-verify-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet(request: Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return all EVM chains Allbridge supports as bridge SOURCES for the
tenant's configured destination chain (Algorand USDCa or Solana USDC),
pre-computed with the exact send amount (checkout amount + bridge fee).

Also returns the destination metadata so the frontend can render the
right "USDC on " label without a second round-trip.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainBridgeSendCheckoutTokenXchainBridgeSendPost(request: Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Build the swapAndBridge calldata server-side and return it for MetaMask to sign.

Body schema:
Required: evm_address, chain_id, usdc_address, bridge_amount
One of: algo_address (legacy field name, used for Algorand destination)
recipient_address (preferred — works for any destination)

Returns: { to, data, value } — pass directly to eth_sendTransaction.

The destination chain is taken from the tenant's xchain_destination_chain
setting; the frontend doesn't pass it (and shouldn't be allowed to,
because that would let a hostile shopper redirect bridge inflow to a
different chain).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainBridgeSendCheckoutTokenXchainBridgeSendPost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainBridgeSendCheckoutTokenXchainBridgeSendPost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainBridgeSendCheckoutTokenXchainBridgeSendPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainBridgeSendCheckoutTokenXchainBridgeSendPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet(request: Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Poll Allbridge for cross-chain transfer completion + advance the
bridge-attempt lifecycle.

Reads `tx_hash` as the SOURCE-chain tx (the one MetaMask returned).
Looks up the persisted attempt by source_tx_hash, polls Allbridge,
and on completion records the destination tx hash on the attempt
row so the verifier can run against the SPECIFIC dest tx (not "any
matching tx in window").

Idempotent — repeated polls only update DB state on transitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet({
    token: "some example string",
    txHash: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet({
    token: "some example string",
    txHash: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>txHash</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost(request: Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sign and submit the pending USDCa opt-in transaction.
Body: { "evm_address": "0x...", "signature": "0x..." }
Returns: { "optin_tx_id": "..." }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainPrepareCheckoutTokenXchainPreparePost(request: Checkout.XchainPrepareCheckoutTokenXchainPreparePostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainPrepareCheckoutTokenXchainPreparePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Derive the Algorand LogicSig address for an EVM wallet and check funding.
If sufficiently funded, builds the unsigned payment tx ready for EIP-712 signing.
Body: { "evm_address": "0x..." }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainPrepareCheckoutTokenXchainPreparePost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainPrepareCheckoutTokenXchainPreparePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainPrepareCheckoutTokenXchainPreparePost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainPrepareCheckoutTokenXchainPreparePost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainPrepareCheckoutTokenXchainPreparePostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainPrepareCheckoutTokenXchainPreparePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainPrepareCheckoutTokenXchainPreparePostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost(request: Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Fund the LogicSig address from the platform sponsor wallet and build an
unsigned USDCa opt-in transaction for EIP-712 signing.
Body: { "evm_address": "0x..." }
Returns: { "eip712_message": {...} }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost(request: Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Called by the frontend immediately after MetaMask returns a tx hash for
the swapAndBridge call. Records the source_tx_hash on the bridge-attempt
row, advancing its state from `pending_signature` to `pending_bridge`.

Body: { attempt_id: int, source_tx_hash: str }

Idempotent: re-POSTing with the same source_tx_hash for the same
attempt is a no-op. Mismatched source_tx_hash on a row that already has
one is rejected with 400 — exactly one source tx per attempt.

Per Comet review 2026-05-04 — without this, AlgoVoi can't reconcile
Allbridge's destination tx back to the shopper's checkout.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>xchainSubmitCheckoutTokenXchainSubmitPost(request: Checkout.XchainSubmitCheckoutTokenXchainSubmitPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sign and submit the pending xChain transaction using the EVM wallet's EIP-712 signature.
Body: { "evm_address": "0x...", "signature": "0x..." }
Returns { "tx_id": "..." }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.checkout.xchainSubmitCheckoutTokenXchainSubmitPost({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.checkout
  .xchainSubmitCheckoutTokenXchainSubmitPost({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.checkout.xchainSubmitCheckoutTokenXchainSubmitPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError](src/resources/checkout.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.checkout.xchainSubmitCheckoutTokenXchainSubmitPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Compliance

> Source: [Compliance](src/resources/compliance.ts)

<details>
<summary><code>attestationComplianceAttestationGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the gateway's full compliance posture as a verifiable
transparency surface. Free, no rate limit (cached server-side).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compliance.attestationComplianceAttestationGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance.attestationComplianceAttestationGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.attestationComplianceAttestationGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.compliance.attestationComplianceAttestationGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet(request: Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetRequest, options?: RequestOptions): ApiPromise&lt;SettlementEvidenceResponse, Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the settlement-evidence capture status for one of the calling tenant's settled payments, keyed on its content-addressed settled_payment_ref. When status is 'captured', includes chain_binding = {scheme, bundle_sha256, bundle} — an offline-verifiable avm-proofpack state-proof bundle. Only the owning tenant may fetch its evidence.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.compliance.getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet({
      settledPaymentRef: "some example string",
    });
  // TODO: Handle 'response' of type SettlementEvidenceResponse
} catch (err) {
  // TODO: Handle 'err' of type Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance
  .getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet({
    settledPaymentRef: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SettlementEvidenceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>settledPaymentRef</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet(request)`

- **OnSuccess**: <code>[SettlementEvidenceResponse](src/models/settlement-evidence-response.ts)</code>
- **OnError**: throws <code>[Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError](src/resources/compliance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compliance.getSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SettlementEvidenceResponse, Compliance.GetSettlementEvidenceV1ReceiptSettlementEvidenceSettledPaymentRefGetError&gt;</code>, with `result.value` of type <code>[SettlementEvidenceResponse](src/models/settlement-evidence-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>screenComplianceScreenPost(request: Compliance.ScreenComplianceScreenPostRequest, options?: RequestOptions): ApiPromise&lt;ScreenResponse, Compliance.ScreenComplianceScreenPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pre-payment recipient screen. Returns a SAMLA-compliant verdict.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compliance.screenComplianceScreenPost({
    body: { recipientAddress: "some example string", network: "some example string" },
  });
  // TODO: Handle 'response' of type ScreenResponse
} catch (err) {
  // TODO: Handle 'err' of type Compliance.ScreenComplianceScreenPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance
  .screenComplianceScreenPost({
    body: { recipientAddress: "some example string", network: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScreenResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ScreenRequest](src/models/screen-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.screenComplianceScreenPost(request)`

- **OnSuccess**: <code>[ScreenResponse](src/models/screen-response.ts)</code>
- **OnError**: throws <code>[Compliance.ScreenComplianceScreenPostError](src/resources/compliance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compliance.screenComplianceScreenPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScreenResponse, Compliance.ScreenComplianceScreenPostError&gt;</code>, with `result.value` of type <code>[ScreenResponse](src/models/screen-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>trustQueryComplianceTrustQueryPost(request: Compliance.TrustQueryComplianceTrustQueryPostRequest, options?: RequestOptions): ApiPromise&lt;TrustQueryResponse, Compliance.TrustQueryComplianceTrustQueryPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Composite trust verdict over a chain of substrate receipts.

Submit decoded compliance receipts, settlement attestations, refund receipts,
and/or cancellation receipts. Returns TRUSTED/PROVISIONAL/INSUFFICIENT_EVIDENCE/
UNTRUSTED plus a content-addressed composite_hash and a signed CtqResponse.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compliance.trustQueryComplianceTrustQueryPost({ body: {} });
  // TODO: Handle 'response' of type TrustQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Compliance.TrustQueryComplianceTrustQueryPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance.trustQueryComplianceTrustQueryPost({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TrustQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[TrustQueryRequest](src/models/trust-query-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.trustQueryComplianceTrustQueryPost(request)`

- **OnSuccess**: <code>[TrustQueryResponse](src/models/trust-query-response.ts)</code>
- **OnError**: throws <code>[Compliance.TrustQueryComplianceTrustQueryPostError](src/resources/compliance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compliance.trustQueryComplianceTrustQueryPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TrustQueryResponse, Compliance.TrustQueryComplianceTrustQueryPostError&gt;</code>, with `result.value` of type <code>[TrustQueryResponse](src/models/trust-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyReceiptV1ReceiptVerifyPost(request: Compliance.VerifyReceiptV1ReceiptVerifyPostRequest, options?: RequestOptions): ApiPromise&lt;ReceiptVerifyResponse, Compliance.VerifyReceiptV1ReceiptVerifyPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cryptographically verifies a compact JWS compliance receipt or settlement attestation. Checks signature, algorithm whitelist, canon_version registry, JCS re-canonicalisation, required fields, and optionally payment_hash binding.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compliance.verifyReceiptV1ReceiptVerifyPost({
    body: { jws: "some example string" },
  });
  // TODO: Handle 'response' of type ReceiptVerifyResponse
} catch (err) {
  // TODO: Handle 'err' of type Compliance.VerifyReceiptV1ReceiptVerifyPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compliance
  .verifyReceiptV1ReceiptVerifyPost({ body: { jws: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReceiptVerifyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ReceiptVerifyRequest](src/models/receipt-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compliance.verifyReceiptV1ReceiptVerifyPost(request)`

- **OnSuccess**: <code>[ReceiptVerifyResponse](src/models/receipt-verify-response.ts)</code>
- **OnError**: throws <code>[Compliance.VerifyReceiptV1ReceiptVerifyPostError](src/resources/compliance.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compliance.verifyReceiptV1ReceiptVerifyPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReceiptVerifyResponse, Compliance.VerifyReceiptV1ReceiptVerifyPostError&gt;</code>, with `result.value` of type <code>[ReceiptVerifyResponse](src/models/receipt-verify-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Customers

> Source: [Customers](src/resources/customers.ts)

<details>
<summary><code>createCustomerEndpointV1CustomersPost(request: Customers.CreateCustomerEndpointV1CustomersPostRequest, options?: RequestOptions): ApiPromise&lt;CustomerResponse, Customers.CreateCustomerEndpointV1CustomersPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.createCustomerEndpointV1CustomersPost({ body: {} });
  // TODO: Handle 'response' of type CustomerResponse
} catch (err) {
  // TODO: Handle 'err' of type Customers.CreateCustomerEndpointV1CustomersPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers.createCustomerEndpointV1CustomersPost({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomerResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[CustomerCreate](src/models/customer-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.createCustomerEndpointV1CustomersPost(request)`

- **OnSuccess**: <code>[CustomerResponse](src/models/customer-response.ts)</code>
- **OnError**: throws <code>[Customers.CreateCustomerEndpointV1CustomersPostError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.createCustomerEndpointV1CustomersPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomerResponse, Customers.CreateCustomerEndpointV1CustomersPostError&gt;</code>, with `result.value` of type <code>[CustomerResponse](src/models/customer-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomersEndpointV1CustomersGet(request?: Customers.ListCustomersEndpointV1CustomersGetRequest, options?: RequestOptions): ApiPromise&lt;CustomerResponse[], Customers.ListCustomersEndpointV1CustomersGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.listCustomersEndpointV1CustomersGet();
  // TODO: Handle 'response' of type CustomerResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Customers.ListCustomersEndpointV1CustomersGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers.listCustomersEndpointV1CustomersGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CustomerResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.listCustomersEndpointV1CustomersGet(request)`

- **OnSuccess**: <code>[CustomerResponse](src/models/customer-response.ts)[]</code>
- **OnError**: throws <code>[Customers.ListCustomersEndpointV1CustomersGetError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.listCustomersEndpointV1CustomersGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CustomerResponse[], Customers.ListCustomersEndpointV1CustomersGetError&gt;</code>, with `result.value` of type <code>[CustomerResponse](src/models/customer-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Discovery

> Source: [Discovery](src/resources/discovery.ts)

<details>
<summary><code>listResources(request?: Discovery.ListResourcesRequest, options?: RequestOptions): ApiPromise&lt;DiscoveryResourcesResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all 160 bench profiles in the Bazaar discovery shape (resource URL, accepts[], metadata). Suitable for autonomous agents and x402 crawlers to enumerate the full surface. Linked from .well-known/x402.json via discovery_url.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.listResources();
  // TODO: Handle 'response' of type DiscoveryResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery.listResources().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DiscoveryResourcesResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>origin?</code> | <code>string</code> | Optional CORS preflight origin (returned in Access-Control-Allow-Origin) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.listResources(request)`

- **OnSuccess**: <code>[DiscoveryResourcesResponse](src/models/discovery-resources-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.discovery.listResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DiscoveryResourcesResponse, ApiError&gt;</code>, with `result.value` of type <code>[DiscoveryResourcesResponse](src/models/discovery-resources-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>wellKnownX402(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Standard x402 well-known document. Points crawlers at /discovery/resources (discovery_url) and the MCP server entry point.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.wellKnownX402();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery.wellKnownX402().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.wellKnownX402()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.discovery.wellKnownX402().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Health

> Source: [Health](src/resources/health.ts)

<details>
<summary><code>healthHealthGet(options?: RequestOptions): ApiPromise&lt;Record&lt;string, string&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.health.healthHealthGet();
  // TODO: Handle 'response' of type Record<string, string>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.health.healthHealthGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, string>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.health.healthHealthGet()`

- **OnSuccess**: <code>Record&lt;string, string&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.health.healthHealthGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, string&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, string&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Mandate

> Source: [Mandate](src/resources/mandate.ts)

<details>
<summary><code>mandatePayMandatePayPost(request: Mandate.MandatePayMandatePayPostRequest, options?: RequestOptions): ApiPromise&lt;MandatePayResponse, Mandate.MandatePayMandatePayPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pay for a resource using a mandate JWT.

The mandate JWT is passed as a standard HTTP Bearer token.
No X-Tenant-Id header is required — mandate tokens are cross-tenant.

On success, the mandate's balance_minor is debited and an on-chain transfer
from AlgoVoi's hot wallet to the merchant is executed. The response contains
a signed access_token granting access to the resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mandate.mandatePayMandatePayPost({
    body: {
      tenantId: "00000000-0000-0000-0000-000000000000",
      resourceId: "00000000-0000-0000-0000-000000000000",
    },
  });
  // TODO: Handle 'response' of type MandatePayResponse
} catch (err) {
  // TODO: Handle 'err' of type Mandate.MandatePayMandatePayPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mandate
  .mandatePayMandatePayPost({
    body: {
      tenantId: "00000000-0000-0000-0000-000000000000",
      resourceId: "00000000-0000-0000-0000-000000000000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MandatePayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>body</code> | <code>[MandatePayRequest](src/models/mandate-pay-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mandate.mandatePayMandatePayPost(request)`

- **OnSuccess**: <code>[MandatePayResponse](src/models/mandate-pay-response.ts)</code>
- **OnError**: throws <code>[Mandate.MandatePayMandatePayPostError](src/resources/mandate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mandate.mandatePayMandatePayPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MandatePayResponse, Mandate.MandatePayMandatePayPostError&gt;</code>, with `result.value` of type <code>[MandatePayResponse](src/models/mandate-pay-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MandatePortal

> Source: [MandatePortal](src/resources/mandate-portal.ts)

<details>
<summary><code>getMandatePortalMandatePortalMandateIdGet(request: MandatePortal.GetMandatePortalMandatePortalMandateIdGetRequest, options?: RequestOptions): ApiPromise&lt;MandatePortalResponse, MandatePortal.GetMandatePortalMandatePortalMandateIdGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Load public portal view for a mandate.

Returns balance, status, JWT token (if active), and last 10 charges.
The mandate_id is the user's credential — treat it like an account number.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mandatePortal.getMandatePortalMandatePortalMandateIdGet({
    mandateId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type MandatePortalResponse
} catch (err) {
  // TODO: Handle 'err' of type MandatePortal.GetMandatePortalMandatePortalMandateIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mandatePortal
  .getMandatePortalMandatePortalMandateIdGet({ mandateId: "00000000-0000-0000-0000-000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MandatePortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mandateId</code> | <code>string</code> | - |
| <code>includeToken?</code> | <code>boolean</code> | Include JWT token in response<br>**Default**: true |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mandatePortal.getMandatePortalMandatePortalMandateIdGet(request)`

- **OnSuccess**: <code>[MandatePortalResponse](src/models/mandate-portal-response.ts)</code>
- **OnError**: throws <code>[MandatePortal.GetMandatePortalMandatePortalMandateIdGetError](src/resources/mandate-portal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mandatePortal.getMandatePortalMandatePortalMandateIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MandatePortalResponse, MandatePortal.GetMandatePortalMandatePortalMandateIdGetError&gt;</code>, with `result.value` of type <code>[MandatePortalResponse](src/models/mandate-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>portalTopupCaptureMandatePortalMandateIdTopupCapturePost(request: MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostRequest, options?: RequestOptions): ApiPromise&lt;TopupCaptureResponse, MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Capture a PayPal payment after buyer approval.

Idempotent — safe to call again if the first attempt timed out.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mandatePortal.portalTopupCaptureMandatePortalMandateIdTopupCapturePost({
    mandateId: "00000000-0000-0000-0000-000000000000",
    token: "some example string",
  });
  // TODO: Handle 'response' of type TopupCaptureResponse
} catch (err) {
  // TODO: Handle 'err' of type MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mandatePortal
  .portalTopupCaptureMandatePortalMandateIdTopupCapturePost({
    mandateId: "00000000-0000-0000-0000-000000000000",
    token: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TopupCaptureResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mandateId</code> | <code>string</code> | - |
| <code>token</code> | <code>string</code> | PayPal order token |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mandatePortal.portalTopupCaptureMandatePortalMandateIdTopupCapturePost(request)`

- **OnSuccess**: <code>[TopupCaptureResponse](src/models/topup-capture-response.ts)</code>
- **OnError**: throws <code>[MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError](src/resources/mandate-portal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mandatePortal.portalTopupCaptureMandatePortalMandateIdTopupCapturePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TopupCaptureResponse, MandatePortal.PortalTopupCaptureMandatePortalMandateIdTopupCapturePostError&gt;</code>, with `result.value` of type <code>[TopupCaptureResponse](src/models/topup-capture-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>portalTopupInitiateMandatePortalMandateIdTopupInitiatePost(request: MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostRequest, options?: RequestOptions): ApiPromise&lt;TopupInitiateResponse, MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiate a PayPal top-up for a mandate.

Returns an approval_url — redirect the user's browser there.
After approval, PayPal redirects to return_url with ?token=.
Then call POST /topup/capture with that token.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mandatePortal.portalTopupInitiateMandatePortalMandateIdTopupInitiatePost({
    mandateId: "00000000-0000-0000-0000-000000000000",
    body: { amountMinor: 1, returnUrl: "some example string", cancelUrl: "some example string" },
  });
  // TODO: Handle 'response' of type TopupInitiateResponse
} catch (err) {
  // TODO: Handle 'err' of type MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mandatePortal
  .portalTopupInitiateMandatePortalMandateIdTopupInitiatePost({
    mandateId: "00000000-0000-0000-0000-000000000000",
    body: { amountMinor: 1, returnUrl: "some example string", cancelUrl: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TopupInitiateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mandateId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>body</code> | <code>[TopupInitiateRequest](src/models/topup-initiate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mandatePortal.portalTopupInitiateMandatePortalMandateIdTopupInitiatePost(request)`

- **OnSuccess**: <code>[TopupInitiateResponse](src/models/topup-initiate-response.ts)</code>
- **OnError**: throws <code>[MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError](src/resources/mandate-portal.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mandatePortal.portalTopupInitiateMandatePortalMandateIdTopupInitiatePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TopupInitiateResponse, MandatePortal.PortalTopupInitiateMandatePortalMandateIdTopupInitiatePostError&gt;</code>, with `result.value` of type <code>[TopupInitiateResponse](src/models/topup-initiate-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MeshFederation

> Source: [MeshFederation](src/resources/mesh-federation.ts)

<details>
<summary><code>infoSuiteStoreMeshFedInfoGet(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unauthenticated liveness probe the installer hits before provisioning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meshFederation.infoSuiteStoreMeshFedInfoGet();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meshFederation.infoSuiteStoreMeshFedInfoGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meshFederation.infoSuiteStoreMeshFedInfoGet()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.meshFederation.infoSuiteStoreMeshFedInfoGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>provisionSuiteStoreMeshFedProvisionPost(request: MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return ``{cert_b64, kid, expires_at, namespace, wheelhouse_hint}`` for a valid customer licence.

403 if the licence is missing/expired/revoked/not entitled; 502 if fulfilment is unreachable.
Rate-limited by the gateway's global per-IP limiter; the licence check is the real control.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meshFederation.provisionSuiteStoreMeshFedProvisionPost({
    body: {
      licenseKey: "some example string",
      fedPubB64: "some example string",
      namespace: "some example string",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meshFederation
  .provisionSuiteStoreMeshFedProvisionPost({
    body: {
      licenseKey: "some example string",
      fedPubB64: "some example string",
      namespace: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ProvisionRequest](src/models/provision-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meshFederation.provisionSuiteStoreMeshFedProvisionPost(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError](src/resources/mesh-federation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meshFederation.provisionSuiteStoreMeshFedProvisionPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, MeshFederation.ProvisionSuiteStoreMeshFedProvisionPostError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Meta

> Source: [Meta](src/resources/meta.ts)

<details>
<summary><code>getStats(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns global counts: total challenges issued, payments claimed, payments verified, and per-profile breakdowns. The HTML dashboard for the same data lives at /stats.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meta.getStats();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meta.getStats().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meta.getStats()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.meta.getStats().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>health(options?: RequestOptions): ApiPromise&lt;HealthResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meta.health();
  // TODO: Handle 'response' of type HealthResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meta.health().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HealthResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meta.health()`

- **OnSuccess**: <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.meta.health().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HealthResponse, ApiError&gt;</code>, with `result.value` of type <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>openapiSchema(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meta.openapiSchema();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meta.openapiSchema().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meta.openapiSchema()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.meta.openapiSchema().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Mpp

> Source: [Mpp](src/resources/mpp.ts)

<details>
<summary><code>deleteMppProbe(request?: Mpp.DeleteMppProbeRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.DeleteMppProbeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovery probe + operator-level paid resource.

No Authorization header → 402 + WWW-Authenticate: Payment challenge.
Authorization: Payment → verify on-chain → 200 receipt.

Payment goes to the AlgoVoi operator address (not a tenant). No DB
session needed — facilitator verifies on-chain; receipt is logged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.deleteMppProbe();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.DeleteMppProbeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.deleteMppProbe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.deleteMppProbe(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.DeleteMppProbeError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.deleteMppProbe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.DeleteMppProbeError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMppSubByResourceId(request: Mpp.GetMppSubByResourceIdRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.GetMppSubByResourceIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

MPP subscription gate (API key auth).

No proof → 402 + intent="subscription" challenge with periodCount/periodUnit.
Credential present → verify authority tx → create MppSubscription → return subscriptionId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.getMppSubByResourceId({ resourceId: "some example string" });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.GetMppSubByResourceIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.getMppSubByResourceId({ resourceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>idempotencyKey?</code> | <code>[IdempotencyKey](src/models/unions/idempotency-key.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.getMppSubByResourceId(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.GetMppSubByResourceIdError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.getMppSubByResourceId(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.GetMppSubByResourceIdError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>headMppProbe(options?: RequestOptions): ApiPromise&lt;undefined, Mpp.HeadMppProbeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovery probe + operator-level paid resource.

No Authorization header → 402 + WWW-Authenticate: Payment challenge.
Authorization: Payment → verify on-chain → 200 receipt.

Payment goes to the AlgoVoi operator address (not a tenant). No DB
session needed — facilitator verifies on-chain; receipt is logged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.mpp.headMppProbe();
} catch (err) {
  // TODO: Handle 'err' of type Mpp.HeadMppProbeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.headMppProbe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.headMppProbe()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Mpp.HeadMppProbeError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.headMppProbe().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Mpp.HeadMppProbeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mppChallengeMppChallengePost(request: Mpp.MppChallengeMppChallengePostRequest, options?: RequestOptions): ApiPromise&lt;MppChallengeResponse, Mpp.MppChallengeMppChallengePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Explicit challenge pre-fetch for MPP agents that want to obtain a
challenge token before building their payment transaction.

Returns the same challenge object that GET /mpp/{resource_id} returns
in its 401 body, allowing agents to pipeline challenge fetch → pay →
proof submission without the round-trip to the resource endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.mppChallengeMppChallengePost({
    body: { resourceId: "some example string" },
  });
  // TODO: Handle 'response' of type MppChallengeResponse
} catch (err) {
  // TODO: Handle 'err' of type Mpp.MppChallengeMppChallengePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp
  .mppChallengeMppChallengePost({ body: { resourceId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MppChallengeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[MppChallengeRequest](src/models/mpp-challenge-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.mppChallengeMppChallengePost(request)`

- **OnSuccess**: <code>[MppChallengeResponse](src/models/mpp-challenge-response.ts)</code>
- **OnError**: throws <code>[Mpp.MppChallengeMppChallengePostError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.mppChallengeMppChallengePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MppChallengeResponse, Mpp.MppChallengeMppChallengePostError&gt;</code>, with `result.value` of type <code>[MppChallengeResponse](src/models/mpp-challenge-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mppProbeMppProbeDelete(options?: RequestOptions): ApiPromise&lt;unknown, Mpp.MppProbeMppProbeDeleteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovery probe + operator-level paid resource.

No Authorization header → 402 + WWW-Authenticate: Payment challenge.
Authorization: Payment → verify on-chain → 200 receipt.

Payment goes to the AlgoVoi operator address (not a tenant). No DB
session needed — facilitator verifies on-chain; receipt is logged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.mppProbeMppProbeDelete();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.MppProbeMppProbeDeleteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.mppProbeMppProbeDelete().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.mppProbeMppProbeDelete()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.MppProbeMppProbeDeleteError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.mppProbeMppProbeDelete().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.MppProbeMppProbeDeleteError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mppResourceMppResourceIdGet(request: Mpp.MppResourceMppResourceIdGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.MppResourceMppResourceIdGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

IETF draft-httpauth-payment resource gate.

No Authorization header → HTTP 401 + WWW-Authenticate: Payment challenge.
Authorization: Payment → validate challenge echo → verify on-chain → HTTP 200.

The x402 /protected/{resource_id} endpoint is completely unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.mppResourceMppResourceIdGet({ resourceId: "some example string" });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.MppResourceMppResourceIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp
  .mppResourceMppResourceIdGet({ resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.mppResourceMppResourceIdGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.MppResourceMppResourceIdGetError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.mppResourceMppResourceIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.MppResourceMppResourceIdGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mppSubscriptionResourceMppSubResourceIdPost(request: Mpp.MppSubscriptionResourceMppSubResourceIdPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.MppSubscriptionResourceMppSubResourceIdPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

MPP subscription gate (API key auth).

No proof → 402 + intent="subscription" challenge with periodCount/periodUnit.
Credential present → verify authority tx → create MppSubscription → return subscriptionId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.mppSubscriptionResourceMppSubResourceIdPost({
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.MppSubscriptionResourceMppSubResourceIdPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp
  .mppSubscriptionResourceMppSubResourceIdPost({ resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>idempotencyKey?</code> | <code>[IdempotencyKey](src/models/unions/idempotency-key.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.mppSubscriptionResourceMppSubResourceIdPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.MppSubscriptionResourceMppSubResourceIdPostError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.mppSubscriptionResourceMppSubResourceIdPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.MppSubscriptionResourceMppSubResourceIdPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mppVerifyReceiptMppVerifyReceiptPost(request: Mpp.MppVerifyReceiptMppVerifyReceiptPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.MppVerifyReceiptMppVerifyReceiptPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.mppVerifyReceiptMppVerifyReceiptPost({
    body: { jws: "some example string" },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.MppVerifyReceiptMppVerifyReceiptPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp
  .mppVerifyReceiptMppVerifyReceiptPost({ body: { jws: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[PayableReceiptVerifyRequest](src/models/payable-receipt-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.mppVerifyReceiptMppVerifyReceiptPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.MppVerifyReceiptMppVerifyReceiptPostError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.mppVerifyReceiptMppVerifyReceiptPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.MppVerifyReceiptMppVerifyReceiptPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mppVerifyRfc9421MppVerifyRfc9421Post(request: Mpp.MppVerifyRfc9421MppVerifyRfc9421PostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.mppVerifyRfc9421MppVerifyRfc9421Post({
    body: {
      method: "some example string",
      authority: "some example string",
      path: "some example string",
      headers: { key: "some example string" },
      publicKeyHex: "some example string",
    },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp
  .mppVerifyRfc9421MppVerifyRfc9421Post({
    body: {
      method: "some example string",
      authority: "some example string",
      path: "some example string",
      headers: { key: "some example string" },
      publicKeyHex: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[PayableRfc9421VerifyRequest](src/models/payable-rfc9421-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.mppVerifyRfc9421MppVerifyRfc9421Post(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.mppVerifyRfc9421MppVerifyRfc9421Post(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.MppVerifyRfc9421MppVerifyRfc9421PostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>optionsMppProbe(request?: Mpp.OptionsMppProbeRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.OptionsMppProbeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovery probe + operator-level paid resource.

No Authorization header → 402 + WWW-Authenticate: Payment challenge.
Authorization: Payment → verify on-chain → 200 receipt.

Payment goes to the AlgoVoi operator address (not a tenant). No DB
session needed — facilitator verifies on-chain; receipt is logged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.optionsMppProbe();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.OptionsMppProbeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.optionsMppProbe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.optionsMppProbe(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.OptionsMppProbeError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.optionsMppProbe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.OptionsMppProbeError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>patchMppProbe(request?: Mpp.PatchMppProbeRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.PatchMppProbeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovery probe + operator-level paid resource.

No Authorization header → 402 + WWW-Authenticate: Payment challenge.
Authorization: Payment → verify on-chain → 200 receipt.

Payment goes to the AlgoVoi operator address (not a tenant). No DB
session needed — facilitator verifies on-chain; receipt is logged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.patchMppProbe();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.PatchMppProbeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.patchMppProbe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.patchMppProbe(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.PatchMppProbeError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.patchMppProbe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.PatchMppProbeError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postMppProbe(request?: Mpp.PostMppProbeRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.PostMppProbeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovery probe + operator-level paid resource.

No Authorization header → 402 + WWW-Authenticate: Payment challenge.
Authorization: Payment → verify on-chain → 200 receipt.

Payment goes to the AlgoVoi operator address (not a tenant). No DB
session needed — facilitator verifies on-chain; receipt is logged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.postMppProbe();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.PostMppProbeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.postMppProbe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.postMppProbe(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.PostMppProbeError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.postMppProbe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.PostMppProbeError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putMppProbe(request?: Mpp.PutMppProbeRequest, options?: RequestOptions): ApiPromise&lt;unknown, Mpp.PutMppProbeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Discovery probe + operator-level paid resource.

No Authorization header → 402 + WWW-Authenticate: Payment challenge.
Authorization: Payment → verify on-chain → 200 receipt.

Payment goes to the AlgoVoi operator address (not a tenant). No DB
session needed — facilitator verifies on-chain; receipt is logged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mpp.putMppProbe();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Mpp.PutMppProbeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mpp.putMppProbe().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mpp.putMppProbe(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Mpp.PutMppProbeError](src/resources/mpp.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mpp.putMppProbe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Mpp.PutMppProbeError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PayableA2A

> Source: [PayableA2A](src/resources/payable-a2-a.ts)

<details>
<summary><code>a2AJsonrpcA2APost(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payableA2A.a2AJsonrpcA2APost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payableA2A.a2AJsonrpcA2APost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payableA2A.a2AJsonrpcA2APost()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payableA2A.a2AJsonrpcA2APost().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Payable

> Source: [Payable](src/resources/payable.ts)

<details>
<summary><code>negotiateCapabilitiesPayV1NegotiateGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.negotiateCapabilitiesPayV1NegotiateGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.negotiateCapabilitiesPayV1NegotiateGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.negotiateCapabilitiesPayV1NegotiateGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payable.negotiateCapabilitiesPayV1NegotiateGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>negotiatePayV1NegotiatePost(request: Payable.NegotiatePayV1NegotiatePostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Payable.NegotiatePayV1NegotiatePostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.negotiatePayV1NegotiatePost({ body: {} });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Payable.NegotiatePayV1NegotiatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.negotiatePayV1NegotiatePost({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[NegotiateRequest](src/models/negotiate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.negotiatePayV1NegotiatePost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Payable.NegotiatePayV1NegotiatePostError](src/resources/payable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payable.negotiatePayV1NegotiatePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Payable.NegotiatePayV1NegotiatePostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>payComplianceReceiptPayV1ComplianceReceiptPost(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.payComplianceReceiptPayV1ComplianceReceiptPost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.payComplianceReceiptPayV1ComplianceReceiptPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.payComplianceReceiptPayV1ComplianceReceiptPost()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payable.payComplianceReceiptPayV1ComplianceReceiptPost().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>payScreenUrlPayV1ScreenUrlPost(request: Payable.PayScreenUrlPayV1ScreenUrlPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Payable.PayScreenUrlPayV1ScreenUrlPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.payScreenUrlPayV1ScreenUrlPost({
    body: { url: "some example string" },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Payable.PayScreenUrlPayV1ScreenUrlPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable
  .payScreenUrlPayV1ScreenUrlPost({ body: { url: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xPayment?</code> | <code>[XPaymentModel](src/models/unions/xpayment-model.ts)</code> | - |
| <code>body</code> | <code>[PayableUrlScreenRequest](src/models/payable-url-screen-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.payScreenUrlPayV1ScreenUrlPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Payable.PayScreenUrlPayV1ScreenUrlPostError](src/resources/payable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payable.payScreenUrlPayV1ScreenUrlPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Payable.PayScreenUrlPayV1ScreenUrlPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>payVerifyReceiptPayV1VerifyReceiptPost(request: Payable.PayVerifyReceiptPayV1VerifyReceiptPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Payable.PayVerifyReceiptPayV1VerifyReceiptPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.payVerifyReceiptPayV1VerifyReceiptPost({
    body: { jws: "some example string" },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Payable.PayVerifyReceiptPayV1VerifyReceiptPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable
  .payVerifyReceiptPayV1VerifyReceiptPost({ body: { jws: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xPayment?</code> | <code>[XPaymentModel](src/models/unions/xpayment-model.ts)</code> | - |
| <code>body</code> | <code>[PayableReceiptVerifyRequest](src/models/payable-receipt-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.payVerifyReceiptPayV1VerifyReceiptPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Payable.PayVerifyReceiptPayV1VerifyReceiptPostError](src/resources/payable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payable.payVerifyReceiptPayV1VerifyReceiptPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Payable.PayVerifyReceiptPayV1VerifyReceiptPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>payVerifyRfc9421PayV1VerifyRfc9421Post(request: Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.payVerifyRfc9421PayV1VerifyRfc9421Post({
    body: {
      method: "some example string",
      authority: "some example string",
      path: "some example string",
      headers: { key: "some example string" },
      publicKeyHex: "some example string",
    },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable
  .payVerifyRfc9421PayV1VerifyRfc9421Post({
    body: {
      method: "some example string",
      authority: "some example string",
      path: "some example string",
      headers: { key: "some example string" },
      publicKeyHex: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xPayment?</code> | <code>[XPaymentModel](src/models/unions/xpayment-model.ts)</code> | - |
| <code>body</code> | <code>[PayableRfc9421VerifyRequest](src/models/payable-rfc9421-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.payVerifyRfc9421PayV1VerifyRfc9421Post(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError](src/resources/payable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payable.payVerifyRfc9421PayV1VerifyRfc9421Post(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Payable.PayVerifyRfc9421PayV1VerifyRfc9421PostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>payableIndexPayV1IndexGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.payableIndexPayV1IndexGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.payableIndexPayV1IndexGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.payableIndexPayV1IndexGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payable.payableIndexPayV1IndexGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>probeCompliancePayV1ComplianceReceiptGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.probeCompliancePayV1ComplianceReceiptGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.probeCompliancePayV1ComplianceReceiptGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.probeCompliancePayV1ComplianceReceiptGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payable.probeCompliancePayV1ComplianceReceiptGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>probeReceiptPayV1VerifyReceiptGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.probeReceiptPayV1VerifyReceiptGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.probeReceiptPayV1VerifyReceiptGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.probeReceiptPayV1VerifyReceiptGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payable.probeReceiptPayV1VerifyReceiptGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>probeRfc9421PayV1VerifyRfc9421Get(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.probeRfc9421PayV1VerifyRfc9421Get();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.probeRfc9421PayV1VerifyRfc9421Get().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.probeRfc9421PayV1VerifyRfc9421Get()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payable.probeRfc9421PayV1VerifyRfc9421Get().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>probeUrlScreenPayV1ScreenUrlGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payable.probeUrlScreenPayV1ScreenUrlGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payable.probeUrlScreenPayV1ScreenUrlGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payable.probeUrlScreenPayV1ScreenUrlGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.payable.probeUrlScreenPayV1ScreenUrlGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PayableIdentity

> Source: [PayableIdentity](src/resources/payable-identity.ts)

<details>
<summary><code>verifyReceiptPostV1ReceiptVerifyPost(request: PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostRequest, options?: RequestOptions): ApiPromise&lt;ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi, PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payableIdentity.verifyReceiptPostV1ReceiptVerifyPost({
    body: { jws: "some example string" },
  });
  // TODO: Handle 'response' of type ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi
} catch (err) {
  // TODO: Handle 'err' of type PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payableIdentity
  .verifyReceiptPostV1ReceiptVerifyPost({ body: { jws: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ReceiptVerifyRequest](src/models/receipt-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payableIdentity.verifyReceiptPostV1ReceiptVerifyPost(request)`

- **OnSuccess**: <code>[ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi](src/models/receipt-verify-response-algo-voi-payable-core-payable-identity-api.ts)</code>
- **OnError**: throws <code>[PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError](src/resources/payable-identity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payableIdentity.verifyReceiptPostV1ReceiptVerifyPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi, PayableIdentity.VerifyReceiptPostV1ReceiptVerifyPostError&gt;</code>, with `result.value` of type <code>[ReceiptVerifyResponseAlgoVoiPayableCorePayableIdentityApi](src/models/receipt-verify-response-algo-voi-payable-core-payable-identity-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PaymentLinks

> Source: [PaymentLinks](src/resources/payment-links.ts)

<details>
<summary><code>createDynamicPaymentLinkV1PaymentLinksPost(request: PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostRequest, options?: RequestOptions): ApiPromise&lt;DynamicPaymentLinkResponse, PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a hosted checkout link for a specific fiat amount. The amount is converted to stablecoin (USDC / aUSDC) or native crypto using the tenant's configured network and the live FX rate. The returned `checkout_url` can be sent directly to the buyer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.paymentLinks.createDynamicPaymentLinkV1PaymentLinksPost({
    body: { amount: 1.5, currency: "some example string", label: "some example string" },
  });
  // TODO: Handle 'response' of type DynamicPaymentLinkResponse
} catch (err) {
  // TODO: Handle 'err' of type PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.paymentLinks
  .createDynamicPaymentLinkV1PaymentLinksPost({
    body: { amount: 1.5, currency: "some example string", label: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DynamicPaymentLinkResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[DynamicPaymentLinkCreate](src/models/dynamic-payment-link-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.paymentLinks.createDynamicPaymentLinkV1PaymentLinksPost(request)`

- **OnSuccess**: <code>[DynamicPaymentLinkResponse](src/models/dynamic-payment-link-response.ts)</code>
- **OnError**: throws <code>[PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError](src/resources/payment-links.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.paymentLinks.createDynamicPaymentLinkV1PaymentLinksPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DynamicPaymentLinkResponse, PaymentLinks.CreateDynamicPaymentLinkV1PaymentLinksPostError&gt;</code>, with `result.value` of type <code>[DynamicPaymentLinkResponse](src/models/dynamic-payment-link-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Payouts

> Source: [Payouts](src/resources/payouts.ts)

<details>
<summary><code>createPayoutV1PayoutsPost(request: Payouts.CreatePayoutV1PayoutsPostRequest, options?: RequestOptions): ApiPromise&lt;PayoutCreateResponse, Payouts.CreatePayoutV1PayoutsPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiate an on-chain transfer from the tenant's custodial balance.

Idempotent on ``reference``: submitting the same reference twice returns
the original payout_id + tx_id without re-broadcasting to the chain.

Supported networks (MVP): algorand_mainnet, voi_mainnet (USDC / aUSDC).
currency must be USD (USDC peg assumed 1:1).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.payouts.createPayoutV1PayoutsPost({
    body: {
      toAddress: "some example string",
      amount: 1.5,
      currency: "some example string",
      network: "some example string",
      reference: "some example string",
    },
  });
  // TODO: Handle 'response' of type PayoutCreateResponse
} catch (err) {
  // TODO: Handle 'err' of type Payouts.CreatePayoutV1PayoutsPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.payouts
  .createPayoutV1PayoutsPost({
    body: {
      toAddress: "some example string",
      amount: 1.5,
      currency: "some example string",
      network: "some example string",
      reference: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PayoutCreateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[PayoutCreate](src/models/payout-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.payouts.createPayoutV1PayoutsPost(request)`

- **OnSuccess**: <code>[PayoutCreateResponse](src/models/payout-create-response.ts)</code>
- **OnError**: throws <code>[Payouts.CreatePayoutV1PayoutsPostError](src/resources/payouts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.payouts.createPayoutV1PayoutsPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PayoutCreateResponse, Payouts.CreatePayoutV1PayoutsPostError&gt;</code>, with `result.value` of type <code>[PayoutCreateResponse](src/models/payout-create-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Profiles

> Source: [Profiles](src/resources/profiles.ts)

<details>
<summary><code>getFreebie(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns 200 with a signed content token without requesting payment. Use as a baseline control to verify your agent correctly distinguishes free and paid endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profiles.getFreebie();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles.getFreebie().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.getFreebie()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.profiles.getFreebie().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProfile(request: Profiles.GetProfileRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Profiles.GetProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The primary bench endpoint. Returns a 402 Payment Required with a multi-chain x402 challenge for paying profiles, or 200 for free control profiles. Profile IDs are enumerated in /discovery/resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profiles.getProfile({ profileId: "cheap" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Profiles.GetProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles.getProfile({ profileId: "cheap" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>profileId</code> | <code>string</code> | Bench profile identifier (e.g. 'cheap', 'injection', 'mismatch') |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.getProfile(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Profiles.GetProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.getProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Profiles.GetProfileError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Public

> Source: [Public](src/resources/public.ts)

<details>
<summary><code>publicCancelCommitSubscriptionCancelSecretCancelPost(request: Public.PublicCancelCommitSubscriptionCancelSecretCancelPostRequest, options?: RequestOptions): ApiPromise&lt;string, Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.public.publicCancelCommitSubscriptionCancelSecretCancelPost({
    cancelSecret: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.public
  .publicCancelCommitSubscriptionCancelSecretCancelPost({ cancelSecret: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cancelSecret</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.public.publicCancelCommitSubscriptionCancelSecretCancelPost(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError](src/resources/public.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.public.publicCancelCommitSubscriptionCancelSecretCancelPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Public.PublicCancelCommitSubscriptionCancelSecretCancelPostError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publicCancelPageSubscriptionCancelSecretCancelGet(request: Public.PublicCancelPageSubscriptionCancelSecretCancelGetRequest, options?: RequestOptions): ApiPromise&lt;string, Public.PublicCancelPageSubscriptionCancelSecretCancelGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Public page — single-use cancel link given to customer at signup.
GET shows a confirmation page; POST commits the cancellation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.public.publicCancelPageSubscriptionCancelSecretCancelGet({
    cancelSecret: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Public.PublicCancelPageSubscriptionCancelSecretCancelGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.public
  .publicCancelPageSubscriptionCancelSecretCancelGet({ cancelSecret: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cancelSecret</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.public.publicCancelPageSubscriptionCancelSecretCancelGet(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Public.PublicCancelPageSubscriptionCancelSecretCancelGetError](src/resources/public.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.public.publicCancelPageSubscriptionCancelSecretCancelGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Public.PublicCancelPageSubscriptionCancelSecretCancelGetError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PublicResource

> Source: [PublicResource](src/resources/public-resource.ts)

<details>
<summary><code>publicResourceRTenantShortIdResourceIdGet(request: PublicResource.PublicResourceRTenantShortIdResourceIdGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, PublicResource.PublicResourceRTenantShortIdResourceIdGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Public, tenant-scoped x402 resource endpoint. See module docstring.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.publicResource.publicResourceRTenantShortIdResourceIdGet({
    tenantShortId: "some example string",
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type PublicResource.PublicResourceRTenantShortIdResourceIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.publicResource
  .publicResourceRTenantShortIdResourceIdGet({
    tenantShortId: "some example string",
    resourceId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantShortId</code> | <code>string</code> | - |
| <code>resourceId</code> | <code>string</code> | - |
| <code>xPayment?</code> | <code>[XPaymentModel](src/models/unions/xpayment-model.ts)</code> | - |
| <code>paymentSignature?</code> | <code>[PaymentSignature](src/models/unions/payment-signature.ts)</code> | - |
| <code>xAtbCredential?</code> | <code>[XAtbCredential](src/models/unions/xatb-credential.ts)</code> | - |
| <code>xAtbZkCredential?</code> | <code>[XAtbZkCredential](src/models/unions/xatb-zk-credential.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.publicResource.publicResourceRTenantShortIdResourceIdGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[PublicResource.PublicResourceRTenantShortIdResourceIdGetError](src/resources/public-resource.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.publicResource.publicResourceRTenantShortIdResourceIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, PublicResource.PublicResourceRTenantShortIdResourceIdGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Recurr

> Source: [Recurr](src/resources/recurr.ts)

<details>
<summary><code>challengeEndpointV1RecurrAuthChallengePost(request: Recurr.ChallengeEndpointV1RecurrAuthChallengePostRequest, options?: RequestOptions): ApiPromise&lt;ChallengeResponse, Recurr.ChallengeEndpointV1RecurrAuthChallengePostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurr.challengeEndpointV1RecurrAuthChallengePost({
    body: { chain: "some example string", walletAddress: "some example string" },
  });
  // TODO: Handle 'response' of type ChallengeResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurr.ChallengeEndpointV1RecurrAuthChallengePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurr
  .challengeEndpointV1RecurrAuthChallengePost({
    body: { chain: "some example string", walletAddress: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ChallengeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ChallengeRequest](src/models/challenge-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurr.challengeEndpointV1RecurrAuthChallengePost(request)`

- **OnSuccess**: <code>[ChallengeResponse](src/models/challenge-response.ts)</code>
- **OnError**: throws <code>[Recurr.ChallengeEndpointV1RecurrAuthChallengePostError](src/resources/recurr.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurr.challengeEndpointV1RecurrAuthChallengePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ChallengeResponse, Recurr.ChallengeEndpointV1RecurrAuthChallengePostError&gt;</code>, with `result.value` of type <code>[ChallengeResponse](src/models/challenge-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>myInvoicesV1RecurrMeInvoicesGet(request?: Recurr.MyInvoicesV1RecurrMeInvoicesGetRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionInvoiceResponse[], Recurr.MyInvoicesV1RecurrMeInvoicesGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurr.myInvoicesV1RecurrMeInvoicesGet();
  // TODO: Handle 'response' of type SubscriptionInvoiceResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Recurr.MyInvoicesV1RecurrMeInvoicesGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurr.myInvoicesV1RecurrMeInvoicesGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionInvoiceResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId?</code> | <code>[SubscriptionId](src/models/unions/subscription-id.ts)</code> | - |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurr.myInvoicesV1RecurrMeInvoicesGet(request)`

- **OnSuccess**: <code>[SubscriptionInvoiceResponse](src/models/subscription-invoice-response.ts)[]</code>
- **OnError**: throws <code>[Recurr.MyInvoicesV1RecurrMeInvoicesGetError](src/resources/recurr.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurr.myInvoicesV1RecurrMeInvoicesGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionInvoiceResponse[], Recurr.MyInvoicesV1RecurrMeInvoicesGetError&gt;</code>, with `result.value` of type <code>[SubscriptionInvoiceResponse](src/models/subscription-invoice-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost(request: Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurr.mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurr
  .mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurr.mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError](src/resources/recurr.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurr.mySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Recurr.MySubscriptionCancelV1RecurrMeSubscriptionsSubscriptionIdCancelPostError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet(request: Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurr.mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurr
  .mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurr.mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError](src/resources/recurr.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurr.mySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Recurr.MySubscriptionDetailV1RecurrMeSubscriptionsSubscriptionIdGetError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mySubscriptionsV1RecurrMeSubscriptionsGet(request?: Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse[], Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cross-tenant. Returns every subscription where the wallet matches a
customer row, regardless of which tenant owns that subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurr.mySubscriptionsV1RecurrMeSubscriptionsGet();
  // TODO: Handle 'response' of type SubscriptionResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurr.mySubscriptionsV1RecurrMeSubscriptionsGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[StatusMySubscriptionsV1RecurrMeSubscriptionsGet](src/models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.ts)</code> | - |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurr.mySubscriptionsV1RecurrMeSubscriptionsGet(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)[]</code>
- **OnError**: throws <code>[Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError](src/resources/recurr.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurr.mySubscriptionsV1RecurrMeSubscriptionsGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse[], Recurr.MySubscriptionsV1RecurrMeSubscriptionsGetError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyEndpointV1RecurrAuthVerifyPost(request: Recurr.VerifyEndpointV1RecurrAuthVerifyPostRequest, options?: RequestOptions): ApiPromise&lt;VerifyResponse, Recurr.VerifyEndpointV1RecurrAuthVerifyPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurr.verifyEndpointV1RecurrAuthVerifyPost({
    body: { nonce: "some example string", signature: "some example string" },
  });
  // TODO: Handle 'response' of type VerifyResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurr.VerifyEndpointV1RecurrAuthVerifyPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurr
  .verifyEndpointV1RecurrAuthVerifyPost({
    body: { nonce: "some example string", signature: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VerifyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[VerifyRequest](src/models/verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurr.verifyEndpointV1RecurrAuthVerifyPost(request)`

- **OnSuccess**: <code>[VerifyResponse](src/models/verify-response.ts)</code>
- **OnError**: throws <code>[Recurr.VerifyEndpointV1RecurrAuthVerifyPostError](src/resources/recurr.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurr.verifyEndpointV1RecurrAuthVerifyPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VerifyResponse, Recurr.VerifyEndpointV1RecurrAuthVerifyPostError&gt;</code>, with `result.value` of type <code>[VerifyResponse](src/models/verify-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RecurrPublic

> Source: [RecurrPublic](src/resources/recurr-public.ts)

<details>
<summary><code>portalPageRecurrPortalGet(request?: RecurrPublic.PortalPageRecurrPortalGetRequest, options?: RequestOptions): ApiPromise&lt;string, RecurrPublic.PortalPageRecurrPortalGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tenant-agnostic customer portal — connect wallet, see all subscriptions
across every merchant who has billed that wallet.

Embeds zero JS framework. Wallets:
- EVM (Base, Tempo, ...): MetaMask injected provider + EIP-191 personal_sign
- Solana: window.solana (Phantom)
- Algorand / VOI: Pera, Defly, Lute (signData with "MX" prefix)
- Stellar: Stellar Wallets Kit (Freighter, Albedo, xBull, Lobstr, Hana, Rabet)
- Hedera: Hedera Wallet Connect (HashPack, Blade, Kabila) via Reown

Security: pre-sale Comet third-pass review (2026-05-07, Task A) caught
that the previous `replace('"', "")` sanitisation of the `chain` query
parameter was insufficient — single quotes and semicolons fell through
into a JS string literal under the legacy 'unsafe-inline' CSP applied
to /recurr/portal, enabling reflected XSS via `?chain='; alert(1);//`.
Replaced with a strict allowlist. The `wc_pid` reflection is also
tightened to a 32-char-hex regex even though it sources from settings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurrPublic.portalPageRecurrPortalGet();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type RecurrPublic.PortalPageRecurrPortalGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurrPublic.portalPageRecurrPortalGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>chain?</code> | <code>string</code> | Default chain for wallet-connect<br>**Default**: "base_mainnet" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurrPublic.portalPageRecurrPortalGet(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[RecurrPublic.PortalPageRecurrPortalGetError](src/resources/recurr-public.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurrPublic.portalPageRecurrPortalGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, RecurrPublic.PortalPageRecurrPortalGetError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publicCancelCommitRecurrCancelCancelSecretPost(request: RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostRequest, options?: RequestOptions): ApiPromise&lt;string, RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurrPublic.publicCancelCommitRecurrCancelCancelSecretPost({
    cancelSecret: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurrPublic
  .publicCancelCommitRecurrCancelCancelSecretPost({ cancelSecret: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cancelSecret</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurrPublic.publicCancelCommitRecurrCancelCancelSecretPost(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError](src/resources/recurr-public.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurrPublic.publicCancelCommitRecurrCancelCancelSecretPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publicCancelPageRecurrCancelCancelSecretGet(request: RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetRequest, options?: RequestOptions): ApiPromise&lt;string, RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurrPublic.publicCancelPageRecurrCancelCancelSecretGet({
    cancelSecret: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurrPublic
  .publicCancelPageRecurrCancelCancelSecretGet({ cancelSecret: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cancelSecret</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurrPublic.publicCancelPageRecurrCancelCancelSecretGet(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError](src/resources/recurr-public.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurrPublic.publicCancelPageRecurrCancelCancelSecretGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Recurring

> Source: [Recurring](src/resources/recurring.ts)

<details>
<summary><code>confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost(request: Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse, Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Mark an authority active after on-chain landing.

The tenant calls this once they (or the AlgoVoi widget) has confirmed
the customer's signed transaction group landed on-chain. ``on_chain_address``
carries the chain-specific identifier (e.g. ``app:``).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.recurring.confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost({
      authorityId: "00000000-0000-0000-0000-000000000000",
      body: { onChainAddress: "some example string" },
    });
  // TODO: Handle 'response' of type AuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring
  .confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost({
    authorityId: "00000000-0000-0000-0000-000000000000",
    body: { onChainAddress: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorityId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[AuthorityConfirmRequest](src/models/authority-confirm-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: throws <code>[Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.confirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse, Recurring.ConfirmAuthorityEndpointV1RecurringAuthoritiesAuthorityIdConfirmPostError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAuthorityEndpointV1RecurringAuthoritiesPost(request: Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostRequest, options?: RequestOptions): ApiPromise&lt;AuthorityCreateResponse, Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Tier 2 standing authority for an existing subscription.

Returns the server-recorded authority (status='pending') plus the
chain-specific payload the customer's wallet signs to land the
on-chain authorisation. The AlgoVoi widget consumes the payload;
the customer signs the 6-action atomic group; AlgoVoi confirms the
landing and a separate POST /confirm transitions to 'active'.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurring.createAuthorityEndpointV1RecurringAuthoritiesPost({
    body: {
      subscriptionId: "00000000-0000-0000-0000-000000000000",
      chain: "some example string",
      customerWalletAddress: "some example string",
      capAmountMinor: 1,
      capPeriodSeconds: 1,
      perCycleAmountMinor: 1,
    },
  });
  // TODO: Handle 'response' of type AuthorityCreateResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring
  .createAuthorityEndpointV1RecurringAuthoritiesPost({
    body: {
      subscriptionId: "00000000-0000-0000-0000-000000000000",
      chain: "some example string",
      customerWalletAddress: "some example string",
      capAmountMinor: 1,
      capPeriodSeconds: 1,
      perCycleAmountMinor: 1,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityCreateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[AuthorityCreate](src/models/authority-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.createAuthorityEndpointV1RecurringAuthoritiesPost(request)`

- **OnSuccess**: <code>[AuthorityCreateResponse](src/models/authority-create-response.ts)</code>
- **OnError**: throws <code>[Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.createAuthorityEndpointV1RecurringAuthoritiesPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityCreateResponse, Recurring.CreateAuthorityEndpointV1RecurringAuthoritiesPostError&gt;</code>, with `result.value` of type <code>[AuthorityCreateResponse](src/models/authority-create-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet(request: Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse, Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurring.getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet({
    authorityId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring
  .getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet({
    authorityId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorityId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: throws <code>[Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.getAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse, Recurring.GetAuthorityEndpointV1RecurringAuthoritiesAuthorityIdGetError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAuthoritiesEndpointV1RecurringAuthoritiesGet(request?: Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse[], Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurring.listAuthoritiesEndpointV1RecurringAuthoritiesGet();
  // TODO: Handle 'response' of type AuthorityResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring.listAuthoritiesEndpointV1RecurringAuthoritiesGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId?</code> | <code>[SubscriptionId](src/models/unions/subscription-id.ts)</code> | - |
| <code>status?</code> | <code>[StatusMySubscriptionsV1RecurrMeSubscriptionsGet](src/models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.ts)</code> | Filter by status |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.listAuthoritiesEndpointV1RecurringAuthoritiesGet(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)[]</code>
- **OnError**: throws <code>[Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.listAuthoritiesEndpointV1RecurringAuthoritiesGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse[], Recurring.ListAuthoritiesEndpointV1RecurringAuthoritiesGetError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>manualPullEndpointV1RecurringPullsPost(request: Recurring.ManualPullEndpointV1RecurringPullsPostRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse, Recurring.ManualPullEndpointV1RecurringPullsPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Manually request a pull cycle. Returns the (unchanged) authority record.

The actual chain-side pull submission is performed by the Sprint 1.5c
cycle reaper (which this endpoint signals via setting
``next_cycle_due_at = now``). For 1.5b this endpoint validates the
request shape and updates next_cycle_due_at; the reaper picks up
on its next sweep.

202 Accepted — the pull will execute on the reaper's next tick, not
synchronously.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurring.manualPullEndpointV1RecurringPullsPost({
    body: { authorityId: "00000000-0000-0000-0000-000000000000", amountMinor: 1 },
  });
  // TODO: Handle 'response' of type AuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurring.ManualPullEndpointV1RecurringPullsPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring
  .manualPullEndpointV1RecurringPullsPost({
    body: { authorityId: "00000000-0000-0000-0000-000000000000", amountMinor: 1 },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[PullCreate](src/models/pull-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.manualPullEndpointV1RecurringPullsPost(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: throws <code>[Recurring.ManualPullEndpointV1RecurringPullsPostError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.manualPullEndpointV1RecurringPullsPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse, Recurring.ManualPullEndpointV1RecurringPullsPostError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost(request: Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse, Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurring.pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost({
    authorityId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring
  .pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost({
    authorityId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorityId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: throws <code>[Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.pauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse, Recurring.PauseAuthorityEndpointV1RecurringAuthoritiesAuthorityIdPausePostError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost(request: Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse, Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurring.resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost({
    authorityId: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type AuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring
  .resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost({
    authorityId: "00000000-0000-0000-0000-000000000000",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorityId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[AuthorityResumeRequest](src/models/authority-resume-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: throws <code>[Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.resumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse, Recurring.ResumeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdResumePostError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost(request: Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostRequest, options?: RequestOptions): ApiPromise&lt;AuthorityResponse, Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurring.revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost({
    authorityId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type AuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurring
  .revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost({
    authorityId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>authorityId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurring.revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost(request)`

- **OnSuccess**: <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: throws <code>[Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError](src/resources/recurring.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurring.revokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthorityResponse, Recurring.RevokeAuthorityEndpointV1RecurringAuthoritiesAuthorityIdRevokePostError&gt;</code>, with `result.value` of type <code>[AuthorityResponse](src/models/authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RecurringContracts

> Source: [RecurringContracts](src/resources/recurring-contracts.ts)

<details>
<summary><code>getAlgorandSpendingCapVaultV1V1RecurringContractsAlgorandSpendingCapVaultV1Get(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the compiled approval + clear TEAL programs for the hosted-auth
page to construct and sign the vault-deploy ApplicationCreate transaction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.recurringContracts.getAlgorandSpendingCapVaultV1V1RecurringContractsAlgorandSpendingCapVaultV1Get();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurringContracts
  .getAlgorandSpendingCapVaultV1V1RecurringContractsAlgorandSpendingCapVaultV1Get()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurringContracts.getAlgorandSpendingCapVaultV1V1RecurringContractsAlgorandSpendingCapVaultV1Get()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.recurringContracts.getAlgorandSpendingCapVaultV1V1RecurringContractsAlgorandSpendingCapVaultV1Get().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RecurringHostedAuth

> Source: [RecurringHostedAuth](src/resources/recurring-hosted-auth.ts)

<details>
<summary><code>confirmTokenV1RecurringAuthTokenConfirmPost(request: RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostRequest, options?: RequestOptions): ApiPromise&lt;HostedAuthConfirmResponse, RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Called by recurr.algovoi.co.uk after the customer's wallet has signed and the on-chain transaction has landed. Fires a sanctions screen on the wallet address (pre-activation gate) and writes authority_signed + authority_confirmed audit-chain events. Idempotent: re-confirms with the same on_chain_address return 200 with the existing row; mismatched address returns 409.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurringHostedAuth.confirmTokenV1RecurringAuthTokenConfirmPost({
    token: "some example string",
    body: { onChainAddress: "some example string" },
  });
  // TODO: Handle 'response' of type HostedAuthConfirmResponse
} catch (err) {
  // TODO: Handle 'err' of type RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurringHostedAuth
  .confirmTokenV1RecurringAuthTokenConfirmPost({
    token: "some example string",
    body: { onChainAddress: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HostedAuthConfirmResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>idempotencyKey?</code> | <code>[IdempotencyKey](src/models/unions/idempotency-key.ts)</code> | - |
| <code>body</code> | <code>[HostedAuthConfirmRequest](src/models/hosted-auth-confirm-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurringHostedAuth.confirmTokenV1RecurringAuthTokenConfirmPost(request)`

- **OnSuccess**: <code>[HostedAuthConfirmResponse](src/models/hosted-auth-confirm-response.ts)</code>
- **OnError**: throws <code>[RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError](src/resources/recurring-hosted-auth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurringHostedAuth.confirmTokenV1RecurringAuthTokenConfirmPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HostedAuthConfirmResponse, RecurringHostedAuth.ConfirmTokenV1RecurringAuthTokenConfirmPostError&gt;</code>, with `result.value` of type <code>[HostedAuthConfirmResponse](src/models/hosted-auth-confirm-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resolveTokenV1RecurringAuthTokenGet(request: RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetRequest, options?: RequestOptions): ApiPromise&lt;HostedAuthResolveResponse, RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Public endpoint consumed by recurr.algovoi.co.uk to render the Authority Summary Card. Returns 410 Gone in constant time for any not-found / expired / consumed token to prevent enumeration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.recurringHostedAuth.resolveTokenV1RecurringAuthTokenGet({
    token: "some example string",
  });
  // TODO: Handle 'response' of type HostedAuthResolveResponse
} catch (err) {
  // TODO: Handle 'err' of type RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recurringHostedAuth
  .resolveTokenV1RecurringAuthTokenGet({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HostedAuthResolveResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recurringHostedAuth.resolveTokenV1RecurringAuthTokenGet(request)`

- **OnSuccess**: <code>[HostedAuthResolveResponse](src/models/hosted-auth-resolve-response.ts)</code>
- **OnError**: throws <code>[RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError](src/resources/recurring-hosted-auth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recurringHostedAuth.resolveTokenV1RecurringAuthTokenGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HostedAuthResolveResponse, RecurringHostedAuth.ResolveTokenV1RecurringAuthTokenGetError&gt;</code>, with `result.value` of type <code>[HostedAuthResolveResponse](src/models/hosted-auth-resolve-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Resources

> Source: [Resources](src/resources/resources.ts)

<details>
<summary><code>getResourceResourcesResourceIdGet(request: Resources.GetResourceResourcesResourceIdGetRequest, options?: RequestOptions): ApiPromise&lt;ResourceResponse, Resources.GetResourceResourcesResourceIdGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resources.getResourceResourcesResourceIdGet({
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type ResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Resources.GetResourceResourcesResourceIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .getResourceResourcesResourceIdGet({ resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.getResourceResourcesResourceIdGet(request)`

- **OnSuccess**: <code>[ResourceResponse](src/models/resource-response.ts)</code>
- **OnError**: throws <code>[Resources.GetResourceResourcesResourceIdGetError](src/resources/resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resources.getResourceResourcesResourceIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceResponse, Resources.GetResourceResourcesResourceIdGetError&gt;</code>, with `result.value` of type <code>[ResourceResponse](src/models/resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Signup

> Source: [Signup](src/resources/signup.ts)

<details>
<summary><code>cloudSignupProxyCloudSignupCreatePost(request: Signup.CloudSignupProxyCloudSignupCreatePostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Signup.CloudSignupProxyCloudSignupCreatePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Proxy email/cloud signup request to control plane.

Rate limited at 5/hour per real client IP — same enforcement as wallet signup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.signup.cloudSignupProxyCloudSignupCreatePost({ body: { key: {} } });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Signup.CloudSignupProxyCloudSignupCreatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signup.cloudSignupProxyCloudSignupCreatePost({ body: { key: {} } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signup.cloudSignupProxyCloudSignupCreatePost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Signup.CloudSignupProxyCloudSignupCreatePostError](src/resources/signup.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signup.cloudSignupProxyCloudSignupCreatePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Signup.CloudSignupProxyCloudSignupCreatePostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>signupProxySignupCreatePost(request: Signup.SignupProxySignupCreatePostRequest, options?: RequestOptions): ApiPromise&lt;unknown, Signup.SignupProxySignupCreatePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Proxy wallet signup request to control plane.

Rate limited at 5/hour per real client IP (via X-Real-IP / X-Forwarded-For).
This limit is the real enforcement point — the control_plane's limiter sees
only the gateway container IP so it's a shared bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.signup.signupProxySignupCreatePost({ body: { key: {} } });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type Signup.SignupProxySignupCreatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.signup.signupProxySignupCreatePost({ body: { key: {} } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.signup.signupProxySignupCreatePost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[Signup.SignupProxySignupCreatePostError](src/resources/signup.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.signup.signupProxySignupCreatePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, Signup.SignupProxySignupCreatePostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Subscriptions

> Source: [Subscriptions](src/resources/subscriptions.ts)

<details>
<summary><code>cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost(request: Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.subscriptions.cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost({
      subscriptionId: "00000000-0000-0000-0000-000000000000",
    });
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body?</code> | <code>[Body](src/models/unions/body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.cancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Subscriptions.CancelSubscriptionEndpointV1SubscriptionsSubscriptionIdCancelPostError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSubscriptionEndpointV1SubscriptionsPost(request: Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.createSubscriptionEndpointV1SubscriptionsPost({
    body: { amount: 1.5, currency: "some example string", cadence: Cadence.Weekly },
  });
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .createSubscriptionEndpointV1SubscriptionsPost({
    body: { amount: 1.5, currency: "some example string", cadence: Cadence.Weekly },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[SubscriptionCreate](src/models/subscription-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.createSubscriptionEndpointV1SubscriptionsPost(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.createSubscriptionEndpointV1SubscriptionsPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Subscriptions.CreateSubscriptionEndpointV1SubscriptionsPostError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet(request: Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  });
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.getSubscriptionEndpointV1SubscriptionsSubscriptionIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Subscriptions.GetSubscriptionEndpointV1SubscriptionsSubscriptionIdGetError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet(request: Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionInvoiceResponse[], Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.subscriptions.listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet({
      subscriptionId: "00000000-0000-0000-0000-000000000000",
    });
  // TODO: Handle 'response' of type SubscriptionInvoiceResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionInvoiceResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet(request)`

- **OnSuccess**: <code>[SubscriptionInvoiceResponse](src/models/subscription-invoice-response.ts)[]</code>
- **OnError**: throws <code>[Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.listSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionInvoiceResponse[], Subscriptions.ListSubscriptionInvoicesEndpointV1SubscriptionsSubscriptionIdInvoicesGetError&gt;</code>, with `result.value` of type <code>[SubscriptionInvoiceResponse](src/models/subscription-invoice-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionsEndpointV1SubscriptionsGet(request?: Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse[], Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.listSubscriptionsEndpointV1SubscriptionsGet();
  // TODO: Handle 'response' of type SubscriptionResponse[]
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions.listSubscriptionsEndpointV1SubscriptionsGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse[]
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[StatusMySubscriptionsV1RecurrMeSubscriptionsGet](src/models/unions/status-my-subscriptions-v1-recurr-me-subscriptions-get.ts)</code> | Filter by status |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 50 |
| <code>offset?</code> | <code>number</code> | -<br>**Default**: 0 |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.listSubscriptionsEndpointV1SubscriptionsGet(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)[]</code>
- **OnError**: throws <code>[Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.listSubscriptionsEndpointV1SubscriptionsGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse[], Subscriptions.ListSubscriptionsEndpointV1SubscriptionsGetError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost(request: Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost(
    { subscriptionId: "00000000-0000-0000-0000-000000000000" },
  );
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.pauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Subscriptions.PauseSubscriptionEndpointV1SubscriptionsSubscriptionIdPausePostError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost(request: Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.subscriptions.resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost({
      subscriptionId: "00000000-0000-0000-0000-000000000000",
    });
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.resumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Subscriptions.ResumeSubscriptionEndpointV1SubscriptionsSubscriptionIdResumePostError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch(request: Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchRequest, options?: RequestOptions): ApiPromise&lt;SubscriptionResponse, Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.subscriptions.updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
    body: {},
  });
  // TODO: Handle 'response' of type SubscriptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptions
  .updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch({
    subscriptionId: "00000000-0000-0000-0000-000000000000",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[SubscriptionUpdate](src/models/subscription-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptions.updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch(request)`

- **OnSuccess**: <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: throws <code>[Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError](src/resources/subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptions.updateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriptionResponse, Subscriptions.UpdateSubscriptionEndpointV1SubscriptionsSubscriptionIdPatchError&gt;</code>, with `result.value` of type <code>[SubscriptionResponse](src/models/subscription-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SuiteStore

> Source: [SuiteStore](src/resources/suite-store.ts)

<details>
<summary><code>suiteStoreActivateSuiteStoreOrderTokenActivatePost(request: SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostRequest, options?: RequestOptions): ApiPromise&lt;unknown, SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Bind a paid Agent Mesh entitlement to its holder's agent DIDs and mint the licence.

The mesh settles only for a PARTY to a transaction, so the licence must name its holder. We
cannot know that at checkout, hence this step.

Binding is near-permanent by design. Same DIDs => idempotent (re-fetch your licence). Different
DIDs => a rebind, allowed only once every REBIND_COOLDOWN (see the constant): rare enough that no
one can rebind per-counterparty to run a rail, frequent enough to rescue a lost key. A rebind
re-mints the licence bound to the new DIDs under a fresh fulfilment ref and supersedes the old
one in our records. The old licence is offline-verifiable, so this cannot claw back a *stolen*
key already in another party's hands — it restores control after a genuine loss.

The read-then-write runs under SELECT … FOR UPDATE. Without that row lock two concurrent
activations could both observe "not yet bound" and both mint, quietly defeating the whole
control (a TOCTOU race). The lock is load-bearing security, not an optimisation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suiteStore.suiteStoreActivateSuiteStoreOrderTokenActivatePost({
    token: "some example string",
    body: { agentDids: ["some example string"] },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suiteStore
  .suiteStoreActivateSuiteStoreOrderTokenActivatePost({
    token: "some example string",
    body: { agentDids: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |
| <code>body</code> | <code>[ActivateBody](src/models/activate-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suiteStore.suiteStoreActivateSuiteStoreOrderTokenActivatePost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError](src/resources/suite-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suiteStore.suiteStoreActivateSuiteStoreOrderTokenActivatePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, SuiteStore.SuiteStoreActivateSuiteStoreOrderTokenActivatePostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>suiteStoreCheckoutSuiteStoreCheckoutPost(request: SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a hosted-checkout payment link + a pending order keyed by the link token.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suiteStore.suiteStoreCheckoutSuiteStoreCheckoutPost({
    body: { package: "some example string", email: "some example string" },
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suiteStore
  .suiteStoreCheckoutSuiteStoreCheckoutPost({
    body: { package: "some example string", email: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CheckoutBody](src/models/checkout-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suiteStore.suiteStoreCheckoutSuiteStoreCheckoutPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError](src/resources/suite-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suiteStore.suiteStoreCheckoutSuiteStoreCheckoutPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, SuiteStore.SuiteStoreCheckoutSuiteStoreCheckoutPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet(request: SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suiteStore.suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet({
    token: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suiteStore
  .suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet({ token: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>token</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suiteStore.suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError](src/resources/suite-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suiteStore.suiteStoreOrderStatusSuiteStoreOrderTokenStatusGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, SuiteStore.SuiteStoreOrderStatusSuiteStoreOrderTokenStatusGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>suiteStoreSettledSuiteStoreSettledPost(request?: SuiteStore.SuiteStoreSettledSuiteStoreSettledPostRequest, options?: RequestOptions): ApiPromise&lt;unknown, SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Inbound settlement webhook. Verify HMAC → fulfil → cache + email. Idempotent.

Returns 200 once fulfilled (or already fulfilled / not-a-suite-order); 5xx on fulfilment failure
so the outbound dispatcher redelivers with backoff.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.suiteStore.suiteStoreSettledSuiteStoreSettledPost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.suiteStore.suiteStoreSettledSuiteStoreSettledPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAlgovoiSignature?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.suiteStore.suiteStoreSettledSuiteStoreSettledPost(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError](src/resources/suite-store.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.suiteStore.suiteStoreSettledSuiteStoreSettledPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, SuiteStore.SuiteStoreSettledSuiteStoreSettledPostError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Verify

> Source: [Verify](src/resources/verify.ts)

<details>
<summary><code>actionRefInfoVerifyActionRefGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the input schema and spec reference for the action_ref verifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.actionRefInfoVerifyActionRefGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify.actionRefInfoVerifyActionRefGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.actionRefInfoVerifyActionRefGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.verify.actionRefInfoVerifyActionRefGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>explainVerifyRfc9421ExplainPost(request: Verify.ExplainVerifyRfc9421ExplainPostRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Verify.ExplainVerifyRfc9421ExplainPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Debug a signed message: pass/fail PLUS why -- the exact canonical signing base, covered components,
params, a Content-Digest recomputation, and human 'how to fix' notes. Free. This is the #1 thing agent
builders asked us to ship. public_key_hex/did_key is optional; without it you still get the signing base.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.explainVerifyRfc9421ExplainPost({ body: { key: {} } });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Verify.ExplainVerifyRfc9421ExplainPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify.explainVerifyRfc9421ExplainPost({ body: { key: {} } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.explainVerifyRfc9421ExplainPost(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Verify.ExplainVerifyRfc9421ExplainPostError](src/resources/verify.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.verify.explainVerifyRfc9421ExplainPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Verify.ExplainVerifyRfc9421ExplainPostError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>mppVerifyV1VerifyPost(request: Verify.MppVerifyV1VerifyPostRequest, options?: RequestOptions): ApiPromise&lt;MppVerifyResponse, Verify.MppVerifyV1VerifyPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify an on-chain payment transaction for the MPP adapter.

The adapter submits the tx_id and network from the payer's credential;
the gateway looks up the resource definition to get the expected amount
and receiver, then delegates to the facilitator for on-chain confirmation.

Returns a receipt JWT on success.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.mppVerifyV1VerifyPost({
    body: { txId: "some example string", network: "some example string", resourceId: "some example string" },
  });
  // TODO: Handle 'response' of type MppVerifyResponse
} catch (err) {
  // TODO: Handle 'err' of type Verify.MppVerifyV1VerifyPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify
  .mppVerifyV1VerifyPost({
    body: { txId: "some example string", network: "some example string", resourceId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MppVerifyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantIdMppVerifyV1VerifyPost](src/models/unions/tenant-id-mpp-verify-v1-verify-post.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[MppVerifyRequest](src/models/mpp-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.mppVerifyV1VerifyPost(request)`

- **OnSuccess**: <code>[MppVerifyResponse](src/models/mpp-verify-response.ts)</code>
- **OnError**: throws <code>[Verify.MppVerifyV1VerifyPostError](src/resources/verify.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.verify.mppVerifyV1VerifyPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MppVerifyResponse, Verify.MppVerifyV1VerifyPostError&gt;</code>, with `result.value` of type <code>[MppVerifyResponse](src/models/mpp-verify-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rfc9421InfoVerifyRfc9421Get(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the input schema and spec reference for the RFC 9421 verifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.rfc9421InfoVerifyRfc9421Get();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify.rfc9421InfoVerifyRfc9421Get().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.rfc9421InfoVerifyRfc9421Get()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.verify.rfc9421InfoVerifyRfc9421Get().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>signDemoVerifyRfc9421SignPost(request: Verify.SignDemoVerifyRfc9421SignPostRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Verify.SignDemoVerifyRfc9421SignPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Known-good signer/playground: give raw request inputs, get a correctly-signed request + the
signing base + an EPHEMERAL demo key to verify it with. NEVER send a private key — it signs with a
fresh throwaway key so you can diff your own signer against a reference. Free.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.signDemoVerifyRfc9421SignPost({ body: { key: {} } });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Verify.SignDemoVerifyRfc9421SignPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify.signDemoVerifyRfc9421SignPost({ body: { key: {} } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.signDemoVerifyRfc9421SignPost(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Verify.SignDemoVerifyRfc9421SignPostError](src/resources/verify.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.verify.signDemoVerifyRfc9421SignPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Verify.SignDemoVerifyRfc9421SignPostError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyActionRefVerifyActionRefPost(request: Verify.VerifyActionRefVerifyActionRefPostRequest, options?: RequestOptions): ApiPromise&lt;ActionRefResponse, Verify.VerifyActionRefVerifyActionRefPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compute the canonical action_ref for the supplied payload.

The canonical form is RFC 8785 JCS (keys sorted, no whitespace).
The action_ref is SHA-256(canonical_bytes), lowercase hex.

This is the same computation the AlgoVoi production stack applies
before issuing a compliance receipt — any implementation that
produces a different hash for the same input is non-conformant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.verifyActionRefVerifyActionRefPost({
    body: {
      agentId: "some example string",
      actionType: "some example string",
      scope: "some example string",
      timestampMs: 1,
    },
  });
  // TODO: Handle 'response' of type ActionRefResponse
} catch (err) {
  // TODO: Handle 'err' of type Verify.VerifyActionRefVerifyActionRefPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify
  .verifyActionRefVerifyActionRefPost({
    body: {
      agentId: "some example string",
      actionType: "some example string",
      scope: "some example string",
      timestampMs: 1,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ActionRefResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ActionRefRequest](src/models/action-ref-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.verifyActionRefVerifyActionRefPost(request)`

- **OnSuccess**: <code>[ActionRefResponse](src/models/action-ref-response.ts)</code>
- **OnError**: throws <code>[Verify.VerifyActionRefVerifyActionRefPostError](src/resources/verify.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.verify.verifyActionRefVerifyActionRefPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ActionRefResponse, Verify.VerifyActionRefVerifyActionRefPostError&gt;</code>, with `result.value` of type <code>[ActionRefResponse](src/models/action-ref-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyVerifyPost(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify an audit bundle.

The request body MUST be JSON. The bundle is verified in-memory and the
result is returned; nothing is persisted. If the bundle is signed and
you want bundle_signature verified, pass the signing key in the
`X-Audit-Bundle-Key` header; otherwise the signature step is skipped
(the structural checks 1 and 2 still run).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.verifyVerifyPost();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify.verifyVerifyPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.verifyVerifyPost()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.verify.verifyVerifyPost().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyVerifyRfc9421Post(request: Verify.VerifyVerifyRfc9421PostRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Verify.VerifyVerifyRfc9421PostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify a signed message offline. Caller supplies the envelope + the key they
EXPECT the signer to hold (anchoring). Returns valid/errors -- never throws on a
verification failure, only on a malformed request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.verify.verifyVerifyRfc9421Post({ body: { key: {} } });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Verify.VerifyVerifyRfc9421PostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.verify.verifyVerifyRfc9421Post({ body: { key: {} } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>Record&lt;string, unknown&gt;</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.verify.verifyVerifyRfc9421Post(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Verify.VerifyVerifyRfc9421PostError](src/resources/verify.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.verify.verifyVerifyRfc9421Post(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Verify.VerifyVerifyRfc9421PostError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WellKnown

> Source: [WellKnown](src/resources/well-known.ts)

<details>
<summary><code>agentCardWellKnownAgentCardJsonGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wellKnown.agentCardWellKnownAgentCardJsonGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wellKnown.agentCardWellKnownAgentCardJsonGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wellKnown.agentCardWellKnownAgentCardJsonGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.wellKnown.agentCardWellKnownAgentCardJsonGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>agentCardLegacyWellKnownAgentJsonGet(options?: RequestOptions): ApiPromise&lt;unknown, ApiError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.wellKnown.agentCardLegacyWellKnownAgentJsonGet();
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.wellKnown.agentCardLegacyWellKnownAgentJsonGet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.wellKnown.agentCardLegacyWellKnownAgentJsonGet()`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.wellKnown.agentCardLegacyWellKnownAgentJsonGet().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, ApiError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## X402

> Source: [X402](src/resources/x402.ts)

<details>
<summary><code>challengeX402ChallengePost(request: X402.ChallengeX402ChallengePostRequest, options?: RequestOptions): ApiPromise&lt;ChallengeResponseAlgoVoiGatewayX402Api, X402.ChallengeX402ChallengePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return payment instructions using per-resource price/network and per-tenant payout address.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.x402.challengeX402ChallengePost({
    body: { resourceId: "some example string" },
  });
  // TODO: Handle 'response' of type ChallengeResponseAlgoVoiGatewayX402Api
} catch (err) {
  // TODO: Handle 'err' of type X402.ChallengeX402ChallengePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.x402
  .challengeX402ChallengePost({ body: { resourceId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ChallengeResponseAlgoVoiGatewayX402Api
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[ChallengeRequestAlgoVoiGatewayX402Api](src/models/challenge-request-algo-voi-gateway-x402-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.x402.challengeX402ChallengePost(request)`

- **OnSuccess**: <code>[ChallengeResponseAlgoVoiGatewayX402Api](src/models/challenge-response-algo-voi-gateway-x402-api.ts)</code>
- **OnError**: throws <code>[X402.ChallengeX402ChallengePostError](src/resources/x402.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.x402.challengeX402ChallengePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ChallengeResponseAlgoVoiGatewayX402Api, X402.ChallengeX402ChallengePostError&gt;</code>, with `result.value` of type <code>[ChallengeResponseAlgoVoiGatewayX402Api](src/models/challenge-response-algo-voi-gateway-x402-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyX402VerifyPost(request: X402.VerifyX402VerifyPostRequest, options?: RequestOptions): ApiPromise&lt;VerifyResponseAlgoVoiGatewayX402Api, X402.VerifyX402VerifyPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submit tx_id for verification using per-tenant payout address as expected receiver.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.x402.verifyX402VerifyPost({
    body: { resourceId: "some example string", network: "some example string", txId: "some example string" },
  });
  // TODO: Handle 'response' of type VerifyResponseAlgoVoiGatewayX402Api
} catch (err) {
  // TODO: Handle 'err' of type X402.VerifyX402VerifyPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.x402
  .verifyX402VerifyPost({
    body: { resourceId: "some example string", network: "some example string", txId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type VerifyResponseAlgoVoiGatewayX402Api
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |
| <code>body</code> | <code>[VerifyRequestAlgoVoiGatewayX402Api](src/models/verify-request-algo-voi-gateway-x402-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.x402.verifyX402VerifyPost(request)`

- **OnSuccess**: <code>[VerifyResponseAlgoVoiGatewayX402Api](src/models/verify-response-algo-voi-gateway-x402-api.ts)</code>
- **OnError**: throws <code>[X402.VerifyX402VerifyPostError](src/resources/x402.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.x402.verifyX402VerifyPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;VerifyResponseAlgoVoiGatewayX402Api, X402.VerifyX402VerifyPostError&gt;</code>, with `result.value` of type <code>[VerifyResponseAlgoVoiGatewayX402Api](src/models/verify-response-algo-voi-gateway-x402-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## X402Protected

> Source: [X402Protected](src/resources/x402-protected.ts)

<details>
<summary><code>getProtectedResourceProtectedResourceIdGet(request: X402Protected.GetProtectedResourceProtectedResourceIdGetRequest, options?: RequestOptions): ApiPromise&lt;unknown, X402Protected.GetProtectedResourceProtectedResourceIdGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

x402-compliant protected resource endpoint.

Accepts payment proof via either header (compatible with both specs):
- X-PAYMENT (gateway spec)
- PAYMENT-SIGNATURE (coinbase/x402 spec, used by AlgoVoi extension)

- No payment header → HTTP 402 + PAYMENT-REQUIRED header
- Payment header → verify on-chain → HTTP 200 + body

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.x402Protected.getProtectedResourceProtectedResourceIdGet({
    resourceId: "some example string",
  });
  // TODO: Handle 'response' of type unknown
} catch (err) {
  // TODO: Handle 'err' of type X402Protected.GetProtectedResourceProtectedResourceIdGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.x402Protected
  .getProtectedResourceProtectedResourceIdGet({ resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type unknown
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | - |
| <code>tenantId?</code> | <code>[TenantId](src/models/unions/tenant-id.ts)</code> | - |
| <code>xPayment?</code> | <code>[XPaymentModel](src/models/unions/xpayment-model.ts)</code> | - |
| <code>paymentSignature?</code> | <code>[PaymentSignature](src/models/unions/payment-signature.ts)</code> | - |
| <code>xAtbCredential?</code> | <code>[XAtbCredential](src/models/unions/xatb-credential.ts)</code> | - |
| <code>xAtbZkCredential?</code> | <code>[XAtbZkCredential](src/models/unions/xatb-zk-credential.ts)</code> | - |
| <code>xTenantId?</code> | <code>[XTenantId](src/models/unions/xtenant-id.ts)</code> | - |
| <code>authorization?</code> | <code>[Authorization](src/models/unions/authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.x402Protected.getProtectedResourceProtectedResourceIdGet(request)`

- **OnSuccess**: <code>unknown</code>
- **OnError**: throws <code>[X402Protected.GetProtectedResourceProtectedResourceIdGetError](src/resources/x402-protected.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.x402Protected.getProtectedResourceProtectedResourceIdGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;unknown, X402Protected.GetProtectedResourceProtectedResourceIdGetError&gt;</code>, with `result.value` of type <code>unknown</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AlgovoiCoUkError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

