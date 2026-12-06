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

export class RecurrPublic {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Portal Page
   *
   * @remarks
   * Tenant-agnostic customer portal — connect wallet, see all subscriptions across every merchant
   * who has billed that wallet.
   *
   * Embeds zero JS framework. Wallets:
   * - EVM (Base, Tempo, ...): MetaMask injected provider + EIP-191 personal_sign
   * - Solana: window.solana (Phantom)
   * - Algorand / VOI: Pera, Defly, Lute (signData with "MX" prefix)
   * - Stellar: Stellar Wallets Kit (Freighter, Albedo, xBull, Lobstr, Hana, Rabet)
   * - Hedera: Hedera Wallet Connect (HashPack, Blade, Kabila) via Reown
   *
   * Security: pre-sale Comet third-pass review (2026-05-07, Task A) caught that the previous
   * `replace('"', "")` sanitisation of the `chain` query parameter was insufficient — single quotes
   * and semicolons fell through into a JS string literal under the legacy 'unsafe-inline' CSP
   * applied to /recurr/portal, enabling reflected XSS via `?chain='; alert(1);//`. Replaced with a
   * strict allowlist. The `wc_pid` reflection is also tightened to a 32-char-hex regex even though
   * it sources from settings.
   *
   * @returns Successful Response
   *
   * @throws {@link RecurrPublic.PortalPageRecurrPortalGetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  portalPageRecurrPortalGet(
    request: RecurrPublic.PortalPageRecurrPortalGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<string, RecurrPublic.PortalPageRecurrPortalGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recurr/portal"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "chain", value: request.chain, schema: s.defaulted(s.string(), "base_mainnet") }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: RecurrPublic.PortalPageRecurrPortalGetError,
      },
      options,
    );
  }

  /**
   * Public Cancel Commit
   *
   * @returns Successful Response
   *
   * @throws {@link RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publicCancelCommitRecurrCancelCancelSecretPost(
    request: RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostRequest,
    options?: RequestOptions,
  ): ApiPromise<string, RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/recurr/cancel/{cancel_secret}"),
        auth: noneAuth,
        pathParams: [{ name: "cancel_secret", value: request.cancelSecret, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: RecurrPublic.PublicCancelCommitRecurrCancelCancelSecretPostError,
      },
      options,
    );
  }

  /**
   * Public Cancel Page
   *
   * @returns Successful Response
   *
   * @throws {@link RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  publicCancelPageRecurrCancelCancelSecretGet(
    request: RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetRequest,
    options?: RequestOptions,
  ): ApiPromise<string, RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/recurr/cancel/{cancel_secret}"),
        auth: noneAuth,
        pathParams: [{ name: "cancel_secret", value: request.cancelSecret, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: RecurrPublic.PublicCancelPageRecurrCancelCancelSecretGetError,
      },
      options,
    );
  }
}

export namespace RecurrPublic {
  export type PortalPageRecurrPortalGetRequest = {
    /** Default chain for wallet-connect @default "base_mainnet" */
    chain?: string;
  };

  export class PortalPageRecurrPortalGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PortalPageRecurrPortalGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PublicCancelCommitRecurrCancelCancelSecretPostRequest = {
    cancelSecret: string;
  };

  export class PublicCancelCommitRecurrCancelCancelSecretPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PublicCancelCommitRecurrCancelCancelSecretPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type PublicCancelPageRecurrCancelCancelSecretGetRequest = {
    cancelSecret: string;
  };

  export class PublicCancelPageRecurrCancelCancelSecretGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<PublicCancelPageRecurrCancelCancelSecretGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
