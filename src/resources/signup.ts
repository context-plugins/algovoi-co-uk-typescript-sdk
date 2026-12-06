import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import type { Servers } from "../servers.js";

export class Signup {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Cloud Signup Proxy
   *
   * @remarks
   * Proxy email/cloud signup request to control plane.
   *
   * Rate limited at 5/hour per real client IP — same enforcement as wallet signup.
   *
   * @returns Successful Response
   *
   * @throws {@link Signup.CloudSignupProxyCloudSignupCreatePostError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cloudSignupProxyCloudSignupCreatePost(
    request: Signup.CloudSignupProxyCloudSignupCreatePostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Signup.CloudSignupProxyCloudSignupCreatePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cloud-signup/create"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Signup.CloudSignupProxyCloudSignupCreatePostError,
      },
      options,
    );
  }

  /**
   * Signup Proxy
   *
   * @remarks
   * Proxy wallet signup request to control plane.
   *
   * Rate limited at 5/hour per real client IP (via X-Real-IP / X-Forwarded-For). This limit is the
   * real enforcement point — the control_plane's limiter sees only the gateway container IP so it's
   * a shared bucket.
   *
   * @returns Successful Response
   *
   * @throws {@link Signup.SignupProxySignupCreatePostError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  signupProxySignupCreatePost(
    request: Signup.SignupProxySignupCreatePostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Signup.SignupProxySignupCreatePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/signup/create"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Signup.SignupProxySignupCreatePostError,
      },
      options,
    );
  }
}

export namespace Signup {
  export type CloudSignupProxyCloudSignupCreatePostRequest = {
    body: Record<string, unknown>;
  };

  export class CloudSignupProxyCloudSignupCreatePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CloudSignupProxyCloudSignupCreatePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SignupProxySignupCreatePostRequest = {
    body: Record<string, unknown>;
  };

  export class SignupProxySignupCreatePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SignupProxySignupCreatePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
