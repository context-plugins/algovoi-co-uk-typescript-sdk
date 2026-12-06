import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  cancelCheckoutRequestInternalSchema,
  type CancelCheckoutRequest,
} from "../models/cancel-checkout-request.js";
import {
  checkoutVerifyRequestInternalSchema,
  type CheckoutVerifyRequest,
} from "../models/checkout-verify-request.js";
import {
  checkoutVerifyResponseSchema,
  type CheckoutVerifyResponse,
} from "../models/checkout-verify-response.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import type { Servers } from "../servers.js";

export class Checkout {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Abandon Checkout
   *
   * @remarks
   * Customer-initiated checkout abandonment.
   *
   * No `cancel_secret` required: anyone who has the checkout URL can already walk away from their
   * own checkout. This endpoint just makes the abandonment EXPLICIT to the platform — without it,
   * the merchant order stays in `Pending` indefinitely, and OpenCart's `algovoi.callback` polling
   * our `/status` would still see `active`, leading to confusing UX where a cancelled checkout
   * returns to the merchant's checkout page instead of the merchant's "order cancelled" page.
   *
   * Only `active` links can be abandoned:
   * * `paid` → 409 Conflict (let the JS show "Payment confirmed" instead)
   * * `cancelled`→ 200 (idempotent — already cancelled)
   * * `expired` → 410 Gone
   *
   * On success: marks `link.status = 'cancelled'` AND notifies the merchant platform (OpenCart
   * etc.) to mark the order as Cancelled on their side. Always returns the redirect_url so the JS
   * can wire the "Return to store" link target.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.AbandonCheckoutCheckoutTokenAbandonPostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  abandonCheckoutCheckoutTokenAbandonPost(
    request: Checkout.AbandonCheckoutCheckoutTokenAbandonPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.AbandonCheckoutCheckoutTokenAbandonPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/abandon"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.AbandonCheckoutCheckoutTokenAbandonPostError,
      },
      options,
    );
  }

  /**
   * Cancel Checkout
   *
   * @remarks
   * Cancel an active checkout link. Sets status to 'cancelled'.
   *
   * F5 security fix: requires cancel_secret in the request body. The secret is generated at
   * link-creation time and returned to the merchant only — it is never embedded in the public
   * checkout page. This prevents an attacker who merely knows the checkout URL from cancelling the
   * link.
   *
   * Only active links can be cancelled. Paid/expired/already-cancelled links return 409/410.
   * Returns redirect_url so callers can redirect customers.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.CancelCheckoutCheckoutTokenCancelPostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelCheckoutCheckoutTokenCancelPost(
    request: Checkout.CancelCheckoutCheckoutTokenCancelPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.CancelCheckoutCheckoutTokenCancelPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/cancel"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: cancelCheckoutRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.CancelCheckoutCheckoutTokenCancelPostError,
      },
      options,
    );
  }

  /**
   * Checkout Build Txn
   *
   * @remarks
   * Build an unsigned Algorand/VOI transaction for WalletConnect signing. Caller supplies ?sender=.
   * Returns {unsigned_txn: } ready to pass straight to algo_signTxn — no algosdk needed in the
   * browser.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkoutBuildTxnCheckoutTokenBuildTxnGet(
    request: Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/checkout/{token}/build-txn"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [{ name: "sender", value: request.sender, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.CheckoutBuildTxnCheckoutTokenBuildTxnGetError,
      },
      options,
    );
  }

  /**
   * Checkout Qr
   *
   * @remarks
   * Generate a QR code PNG for any short string (used for WalletConnect pairing URIs). Returns
   * image/png so the browser can use it as without any JS QR library.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.CheckoutQrCheckoutTokenQrGetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkoutQrCheckoutTokenQrGet(
    request: Checkout.CheckoutQrCheckoutTokenQrGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.CheckoutQrCheckoutTokenQrGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/checkout/{token}/qr"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [{ name: "data", value: request.data, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.CheckoutQrCheckoutTokenQrGetError,
      },
      options,
    );
  }

  /**
   * Checkout Status
   *
   * @remarks
   * Polling endpoint — returns whether the link has been paid.
   *
   * Safe to call repeatedly; does not mutate state. Returns { "status":
   * "active"|"paid"|"expired"|"cancelled", "redirect_url": str|null }
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.CheckoutStatusCheckoutTokenStatusGetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkoutStatusCheckoutTokenStatusGet(
    request: Checkout.CheckoutStatusCheckoutTokenStatusGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.CheckoutStatusCheckoutTokenStatusGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/checkout/{token}/status"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.CheckoutStatusCheckoutTokenStatusGetError,
      },
      options,
    );
  }

  /**
   * Checkout Submit Txn
   *
   * @remarks
   * Accept a base64-encoded signed Algorand/VOI transaction, submit it to algod, and return the
   * tx_id for verification via the existing /verify endpoint.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkoutSubmitTxnCheckoutTokenSubmitTxnPost(
    request: Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/submit-txn"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError,
      },
      options,
    );
  }

  /**
   * Detect Payment
   *
   * @remarks
   * Auto-detect inbound payment by polling the chain's indexer/mirror node.
   *
   * Supports all chains:
   * - Algorand/VOI: queries indexer /v2/transactions?address=...¬e-prefix=...
   * - Hedera: queries Mirror Node /api/v1/transactions?account.id=...
   *
   * Returns {"found": true, "tx_id": "..."} when detected, or {"found": false}.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.DetectPaymentCheckoutTokenDetectGetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  detectPaymentCheckoutTokenDetectGet(
    request: Checkout.DetectPaymentCheckoutTokenDetectGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.DetectPaymentCheckoutTokenDetectGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/checkout/{token}/detect"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.DetectPaymentCheckoutTokenDetectGetError,
      },
      options,
    );
  }

  /**
   * Submit Sponsored
   *
   * @remarks
   * Accept a customer's signed 0-fee transaction and submit it via the tenant's sponsor wallet
   * (atomic group fee pooling).
   *
   * Body: { "signed_tx": base64, "chain": "algorand-mainnet" | "voi-mainnet" }
   *
   * If the tenant has no sponsor wallet configured, returns {"error": "not_sponsored", "fallback":
   * true} so the client can fall back to normal payment flow.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitSponsoredCheckoutTokenSubmitSponsoredPost(
    request: Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/submit-sponsored"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.record(s.string(), s.unknown()) },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.SubmitSponsoredCheckoutTokenSubmitSponsoredPostError,
      },
      options,
    );
  }

  /**
   * Verify Checkout
   *
   * @remarks
   * Verify the payer's on-chain transaction and mark the payment link paid.
   *
   * The payer must have sent exactly the required amount to the receiver address on the correct
   * chain. The facilitator performs the on-chain verification.
   *
   * Returns the redirect_url on success so the browser JS can redirect. Returns 422 if the
   * transaction is invalid or cannot be verified. Returns 409 if the link is already paid. Returns
   * 410 if the link is expired or cancelled.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.VerifyCheckoutCheckoutTokenVerifyPostError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyCheckoutCheckoutTokenVerifyPost(
    request: Checkout.VerifyCheckoutCheckoutTokenVerifyPostRequest,
    options?: RequestOptions,
  ): ApiPromise<CheckoutVerifyResponse, Checkout.VerifyCheckoutCheckoutTokenVerifyPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/verify"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: checkoutVerifyRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: checkoutVerifyResponseSchema },
        errorFactory: Checkout.VerifyCheckoutCheckoutTokenVerifyPostError,
      },
      options,
    );
  }

  /**
   * Xchain Bridge Info
   *
   * @remarks
   * Return all EVM chains Allbridge supports as bridge SOURCES for the tenant's configured
   * destination chain (Algorand USDCa or Solana USDC), pre-computed with the exact send amount
   * (checkout amount + bridge fee).
   *
   * Also returns the destination metadata so the frontend can render the right "USDC on " label
   * without a second round-trip.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainBridgeInfoCheckoutTokenXchainBridgeInfoGet(
    request: Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/bridge-info"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError,
      },
      options,
    );
  }

  /**
   * Xchain Bridge Send
   *
   * @remarks
   * Build the swapAndBridge calldata server-side and return it for MetaMask to sign.
   *
   * Body schema: Required: evm_address, chain_id, usdc_address, bridge_amount One of: algo_address
   * (legacy field name, used for Algorand destination) recipient_address (preferred — works for any
   * destination)
   *
   * Returns: { to, data, value } — pass directly to eth_sendTransaction.
   *
   * The destination chain is taken from the tenant's xchain_destination_chain setting; the frontend
   * doesn't pass it (and shouldn't be allowed to, because that would let a hostile shopper redirect
   * bridge inflow to a different chain).
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainBridgeSendCheckoutTokenXchainBridgeSendPost(
    request: Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/bridge-send"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainBridgeSendCheckoutTokenXchainBridgeSendPostError,
      },
      options,
    );
  }

  /**
   * Xchain Bridge Status
   *
   * @remarks
   * Poll Allbridge for cross-chain transfer completion + advance the bridge-attempt lifecycle.
   *
   * Reads `tx_hash` as the SOURCE-chain tx (the one MetaMask returned). Looks up the persisted
   * attempt by source_tx_hash, polls Allbridge, and on completion records the destination tx hash
   * on the attempt row so the verifier can run against the SPECIFIC dest tx (not "any matching tx
   * in window").
   *
   * Idempotent — repeated polls only update DB state on transitions.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGet(
    request: Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/bridge-status/{tx_hash}"),
        auth: noneAuth,
        pathParams: [
          { name: "token", value: request.token, schema: s.string() },
          { name: "tx_hash", value: request.txHash, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError,
      },
      options,
    );
  }

  /**
   * Xchain Optin Submit
   *
   * @remarks
   * Sign and submit the pending USDCa opt-in transaction. Body: { "evm_address": "0x...",
   * "signature": "0x..." } Returns: { "optin_tx_id": "..." }
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainOptinSubmitCheckoutTokenXchainOptinSubmitPost(
    request: Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/optin-submit"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError,
      },
      options,
    );
  }

  /**
   * Xchain Prepare
   *
   * @remarks
   * Derive the Algorand LogicSig address for an EVM wallet and check funding. If sufficiently
   * funded, builds the unsigned payment tx ready for EIP-712 signing. Body: { "evm_address":
   * "0x..." }
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainPrepareCheckoutTokenXchainPreparePostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainPrepareCheckoutTokenXchainPreparePost(
    request: Checkout.XchainPrepareCheckoutTokenXchainPreparePostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainPrepareCheckoutTokenXchainPreparePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/prepare"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainPrepareCheckoutTokenXchainPreparePostError,
      },
      options,
    );
  }

  /**
   * Xchain Prepare Optin
   *
   * @remarks
   * Fund the LogicSig address from the platform sponsor wallet and build an unsigned USDCa opt-in
   * transaction for EIP-712 signing. Body: { "evm_address": "0x..." } Returns: { "eip712_message":
   * {...} }
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainPrepareOptinCheckoutTokenXchainPrepareOptinPost(
    request: Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/prepare-optin"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError,
      },
      options,
    );
  }

  /**
   * Xchain Source Tx Recorded
   *
   * @remarks
   * Called by the frontend immediately after MetaMask returns a tx hash for the swapAndBridge call.
   * Records the source_tx_hash on the bridge-attempt row, advancing its state from
   * `pending_signature` to `pending_bridge`.
   *
   * Body: { attempt_id: int, source_tx_hash: str }
   *
   * Idempotent: re-POSTing with the same source_tx_hash for the same attempt is a no-op. Mismatched
   * source_tx_hash on a row that already has one is rejected with 400 — exactly one source tx per
   * attempt.
   *
   * Per Comet review 2026-05-04 — without this, AlgoVoi can't reconcile Allbridge's destination tx
   * back to the shopper's checkout.
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPost(
    request: Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/source-tx-recorded"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError,
      },
      options,
    );
  }

  /**
   * Xchain Submit
   *
   * @remarks
   * Sign and submit the pending xChain transaction using the EVM wallet's EIP-712 signature. Body:
   * { "evm_address": "0x...", "signature": "0x..." } Returns { "tx_id": "..." }
   *
   * @returns Successful Response
   *
   * @throws {@link Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AlgovoiCoUkError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  xchainSubmitCheckoutTokenXchainSubmitPost(
    request: Checkout.XchainSubmitCheckoutTokenXchainSubmitPostRequest,
    options?: RequestOptions,
  ): ApiPromise<unknown, Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/checkout/{token}/xchain/submit"),
        auth: noneAuth,
        pathParams: [{ name: "token", value: request.token, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.unknown() },
        errorFactory: Checkout.XchainSubmitCheckoutTokenXchainSubmitPostError,
      },
      options,
    );
  }
}

export namespace Checkout {
  export type AbandonCheckoutCheckoutTokenAbandonPostRequest = {
    token: string;
  };

  export class AbandonCheckoutCheckoutTokenAbandonPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<AbandonCheckoutCheckoutTokenAbandonPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type CancelCheckoutCheckoutTokenCancelPostRequest = {
    token: string;
    body: CancelCheckoutRequest;
  };

  export class CancelCheckoutCheckoutTokenCancelPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CancelCheckoutCheckoutTokenCancelPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type CheckoutBuildTxnCheckoutTokenBuildTxnGetRequest = {
    token: string;
    sender: string;
  };

  export class CheckoutBuildTxnCheckoutTokenBuildTxnGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CheckoutBuildTxnCheckoutTokenBuildTxnGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type CheckoutQrCheckoutTokenQrGetRequest = {
    token: string;
    data: string;
  };

  export class CheckoutQrCheckoutTokenQrGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CheckoutQrCheckoutTokenQrGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type CheckoutStatusCheckoutTokenStatusGetRequest = {
    token: string;
  };

  export class CheckoutStatusCheckoutTokenStatusGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CheckoutStatusCheckoutTokenStatusGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type CheckoutSubmitTxnCheckoutTokenSubmitTxnPostRequest = {
    token: string;
  };

  export class CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<CheckoutSubmitTxnCheckoutTokenSubmitTxnPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type DetectPaymentCheckoutTokenDetectGetRequest = {
    token: string;
  };

  export class DetectPaymentCheckoutTokenDetectGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<DetectPaymentCheckoutTokenDetectGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type SubmitSponsoredCheckoutTokenSubmitSponsoredPostRequest = {
    token: string;
    body: Record<string, unknown>;
  };

  export class SubmitSponsoredCheckoutTokenSubmitSponsoredPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<SubmitSponsoredCheckoutTokenSubmitSponsoredPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type VerifyCheckoutCheckoutTokenVerifyPostRequest = {
    token: string;
    body: CheckoutVerifyRequest;
  };

  export class VerifyCheckoutCheckoutTokenVerifyPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyCheckoutCheckoutTokenVerifyPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetRequest = {
    token: string;
  };

  export class XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainBridgeInfoCheckoutTokenXchainBridgeInfoGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type XchainBridgeSendCheckoutTokenXchainBridgeSendPostRequest = {
    token: string;
  };

  export class XchainBridgeSendCheckoutTokenXchainBridgeSendPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainBridgeSendCheckoutTokenXchainBridgeSendPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetRequest = {
    token: string;
    txHash: string;
  };

  export class XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainBridgeStatusCheckoutTokenXchainBridgeStatusTxHashGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostRequest = {
    token: string;
  };

  export class XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainOptinSubmitCheckoutTokenXchainOptinSubmitPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type XchainPrepareCheckoutTokenXchainPreparePostRequest = {
    token: string;
  };

  export class XchainPrepareCheckoutTokenXchainPreparePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainPrepareCheckoutTokenXchainPreparePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostRequest = {
    token: string;
  };

  export class XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainPrepareOptinCheckoutTokenXchainPrepareOptinPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostRequest = {
    token: string;
  };

  export class XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainSourceTxRecordedCheckoutTokenXchainSourceTxRecordedPostError> =
      [{ on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } }];
  }

  export type XchainSubmitCheckoutTokenXchainSubmitPostRequest = {
    token: string;
  };

  export class XchainSubmitCheckoutTokenXchainSubmitPostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<XchainSubmitCheckoutTokenXchainSubmitPostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
