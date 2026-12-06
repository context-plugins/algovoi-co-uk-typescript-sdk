import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import { sendMessageRequestSchema, type SendMessageRequest } from "../models/send-message-request.js";
import { authorizationSchema, type Authorization } from "../models/unions/authorization.js";
import { configIdSchema, type ConfigId } from "../models/unions/config-id.js";
import { tenantIdSchema, type TenantId } from "../models/unions/tenant-id.js";
import { xTenantIdSchema, type XTenantId } from "../models/unions/xtenant-id.js";
import type { Servers } from "../servers.js";

export class A2A {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Scoped Auth Receipts Profile
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  scopedAuthReceiptsProfileExtScopedAuthorizationReceiptsV1Head(
    options?: RequestOptions,
  ): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ext/scoped-authorization-receipts/v1"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * A2A
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  a2Aa2APost(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/a2a"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * A2A Gibberlink
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.A2AGibberlinkA2AGibberlinkPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  a2AGibberlinkA2AGibberlinkPost(
    request: A2A.A2AGibberlinkA2AGibberlinkPostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.A2AGibberlinkA2AGibberlinkPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/a2a/gibberlink"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.A2AGibberlinkA2AGibberlinkPostError,
      },
      options,
    );
  }

  /**
   * A2A Hint
   *
   * @remarks
   * A GET probe gets a helpful pointer rather than a bare 405; the real transport is POST.
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  a2AHintA2AGet(options?: RequestOptions): ApiPromise<unknown, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/a2a"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * A2A Jsonrpc
   *
   * @remarks
   * A2A JSON-RPC 2.0 endpoint (advertised as the JSONRPC interface).
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.A2AJsonrpcA2AJsonrpcPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  a2AJsonrpcA2AJsonrpcPost(
    request: A2A.A2AJsonrpcA2AJsonrpcPostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.A2AJsonrpcA2AJsonrpcPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/a2a/jsonrpc"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.A2AJsonrpcA2AJsonrpcPostError,
      },
      options,
    );
  }

  /**
   * Cancel Task
   *
   * @remarks
   * Cancel a task. Since AlgoVoi tasks complete synchronously, only tasks in 'submitted' or
   * 'working' state can be cancelled. Completed/failed tasks return TaskNotCancelable.
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.CancelTaskTasksTaskIdCancelPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelTaskTasksTaskIdCancelPost(
    request: A2A.CancelTaskTasksTaskIdCancelPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.CancelTaskTasksTaskIdCancelPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tasks/{task_id}:cancel"),
        auth: noneAuth,
        pathParams: [{ name: "task_id", value: request.taskId, schema: s.string() }],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.CancelTaskTasksTaskIdCancelPostError,
      },
      options,
    );
  }

  /**
   * Push Notification Config
   *
   * @remarks
   * Push notifications are not supported (capabilities.pushNotifications=false).
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTasksByTaskIdPushNotificationConfigsByConfigId(
    request: A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/tasks/{task_id}/pushNotificationConfigs/{config_id}"),
        auth: noneAuth,
        pathParams: [
          { name: "task_id", value: request.taskId, schema: s.string() },
          { name: "config_id", value: request.configId, schema: configIdSchema },
        ],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError,
      },
      options,
    );
  }

  /**
   * Extended Agent Card
   *
   * @remarks
   * Authenticated extended agent card. Returns the base card enriched with tenant-specific endpoint
   * info.
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.ExtendedAgentCardExtendedAgentCardGetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  extendedAgentCardExtendedAgentCardGet(
    request: A2A.ExtendedAgentCardExtendedAgentCardGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.ExtendedAgentCardExtendedAgentCardGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/extendedAgentCard"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.ExtendedAgentCardExtendedAgentCardGetError,
      },
      options,
    );
  }

  /**
   * Push Notification Config
   *
   * @remarks
   * Push notifications are not supported (capabilities.pushNotifications=false).
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.GetTasksByTaskIdPushNotificationConfigsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTasksByTaskIdPushNotificationConfigs(
    request: A2A.GetTasksByTaskIdPushNotificationConfigsRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.GetTasksByTaskIdPushNotificationConfigsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tasks/{task_id}/pushNotificationConfigs"),
        auth: noneAuth,
        pathParams: [{ name: "task_id", value: request.taskId, schema: s.string() }],
        query: [
          { name: "config_id", value: request.configId, schema: s.optional(s.lazy(() => configIdSchema)) },
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.GetTasksByTaskIdPushNotificationConfigsError,
      },
      options,
    );
  }

  /**
   * Get Task
   *
   * @remarks
   * Get the current state of a task by ID (serialized to the negotiated version).
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.GetTaskTasksTaskIdGetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTaskTasksTaskIdGet(
    request: A2A.GetTaskTasksTaskIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.GetTaskTasksTaskIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tasks/{task_id}"),
        auth: noneAuth,
        pathParams: [{ name: "task_id", value: request.taskId, schema: s.string() }],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.GetTaskTasksTaskIdGetError,
      },
      options,
    );
  }

  /**
   * Scoped Auth Receipts Profile
   *
   * @returns Successful Response
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  headExtScopedAuthorizationReceiptsV1(options?: RequestOptions): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "HEAD",
        urlTemplate: this.#servers.default("/ext/scoped-authorization-receipts/v1"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Tasks
   *
   * @remarks
   * List recent tasks for this session. Returns tasks from the in-process store (TTL 10 minutes),
   * serialized to the negotiated A2A version.
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.ListTasksTasksGetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTasksTasksGet(
    request: A2A.ListTasksTasksGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.ListTasksTasksGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tasks"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.ListTasksTasksGetError,
      },
      options,
    );
  }

  /**
   * Message Stream
   *
   * @remarks
   * Streaming is not supported (capabilities.streaming=false) — return a typed UnsupportedOperation
   * error (400) rather than a bare 404/405.
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.MessageStreamMessageStreamPostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  messageStreamMessageStreamPost(
    request: A2A.MessageStreamMessageStreamPostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.MessageStreamMessageStreamPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/message:stream"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.MessageStreamMessageStreamPostError,
      },
      options,
    );
  }

  /**
   * Push Notification Config
   *
   * @remarks
   * Push notifications are not supported (capabilities.pushNotifications=false).
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGet(
    request: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/tasks/{task_id}/pushNotificationConfigs/{config_id}"),
        auth: noneAuth,
        pathParams: [
          { name: "task_id", value: request.taskId, schema: s.string() },
          { name: "config_id", value: request.configId, schema: configIdSchema },
        ],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError,
      },
      options,
    );
  }

  /**
   * Push Notification Config
   *
   * @remarks
   * Push notifications are not supported (capabilities.pushNotifications=false).
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pushNotificationConfigTasksTaskIdPushNotificationConfigsPost(
    request: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/tasks/{task_id}/pushNotificationConfigs"),
        auth: noneAuth,
        pathParams: [{ name: "task_id", value: request.taskId, schema: s.string() }],
        query: [
          { name: "config_id", value: request.configId, schema: s.optional(s.lazy(() => configIdSchema)) },
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError,
      },
      options,
    );
  }

  /**
   * Send Message
   *
   * @remarks
   * Send a message to the AlgoVoi payment agent (A2A HTTP+JSON binding).
   *
   * Returns the completed Task as the bare resource, serialized to the negotiated A2A version (0.3
   * or 1.0). The AlgoVoi payment skills (verify-payment, create-checkout, check-status,
   * post-twitter-checkout) are invoked via a `skill` marker in a DataPart; a skill-less message is
   * acknowledged with a completed task.
   *
   * @returns Successful Response
   *
   * @throws {@link A2A.SendMessageMessageSendPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendMessageMessageSendPost(
    request: A2A.SendMessageMessageSendPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, A2A.SendMessageMessageSendPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/message:send"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "tenant_id", value: request.tenantId, schema: s.optional(s.lazy(() => tenantIdSchema)) },
        ],
        headers: [
          {
            name: "x-tenant-id",
            value: request.xTenantId,
            schema: s.optional(s.lazy(() => xTenantIdSchema)),
          },
          {
            name: "authorization",
            value: request.authorization,
            schema: s.optional(s.lazy(() => authorizationSchema)),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: sendMessageRequestSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: A2A.SendMessageMessageSendPostError,
      },
      options,
    );
  }
}

export namespace A2A {
  export type A2AGibberlinkA2AGibberlinkPostRequest = {
    tenantId?: TenantId;
  };

  export class A2AGibberlinkA2AGibberlinkPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<A2AGibberlinkA2AGibberlinkPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type A2AJsonrpcA2AJsonrpcPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class A2AJsonrpcA2AJsonrpcPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<A2AJsonrpcA2AJsonrpcPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type CancelTaskTasksTaskIdCancelPostRequest = {
    taskId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class CancelTaskTasksTaskIdCancelPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CancelTaskTasksTaskIdCancelPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type DeleteTasksByTaskIdPushNotificationConfigsByConfigIdRequest = {
    taskId: string;
    configId: ConfigId;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTasksByTaskIdPushNotificationConfigsByConfigIdError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ExtendedAgentCardExtendedAgentCardGetRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class ExtendedAgentCardExtendedAgentCardGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ExtendedAgentCardExtendedAgentCardGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type GetTasksByTaskIdPushNotificationConfigsRequest = {
    taskId: string;
    configId?: ConfigId;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetTasksByTaskIdPushNotificationConfigsError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetTasksByTaskIdPushNotificationConfigsError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type GetTaskTasksTaskIdGetRequest = {
    taskId: string;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class GetTaskTasksTaskIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetTaskTasksTaskIdGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ListTasksTasksGetRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class ListTasksTasksGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ListTasksTasksGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type MessageStreamMessageStreamPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class MessageStreamMessageStreamPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<MessageStreamMessageStreamPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetRequest = {
    taskId: string;
    configId: ConfigId;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PushNotificationConfigTasksTaskIdPushNotificationConfigsConfigIdGetError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type PushNotificationConfigTasksTaskIdPushNotificationConfigsPostRequest = {
    taskId: string;
    configId?: ConfigId;
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
  };

  export class PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PushNotificationConfigTasksTaskIdPushNotificationConfigsPostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type SendMessageMessageSendPostRequest = {
    tenantId?: TenantId;
    xTenantId?: XTenantId;
    authorization?: Authorization;
    body: SendMessageRequest;
  };

  export class SendMessageMessageSendPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SendMessageMessageSendPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
