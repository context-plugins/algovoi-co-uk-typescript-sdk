import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notePrefixSchema, type NotePrefix } from "./unions/note-prefix.js";
import { priceTokenSchema, type PriceToken } from "./unions/price-token.js";

export type ChallengeResponseAlgoVoiGatewayX402Api = {
  resourceId: string;
  network: string;
  receiver: string;
  amountMicroalgos: number;
  paymentReference: string;
  priceToken?: PriceToken;
  /** @default false */
  noteBindingRequired?: boolean;
  notePrefix?: NotePrefix;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const challengeResponseAlgoVoiGatewayX402ApiSchema: Schema<ChallengeResponseAlgoVoiGatewayX402Api> =
  s.object<ChallengeResponseAlgoVoiGatewayX402Api>(
    {
      resourceId: s.string(),
      network: s.string(),
      receiver: s.string(),
      amountMicroalgos: s.int(),
      paymentReference: s.string(),
      priceToken: s.optional(s.lazy(() => priceTokenSchema)),
      noteBindingRequired: s.defaulted(s.boolean(), false),
      notePrefix: s.optional(s.lazy(() => notePrefixSchema)),
      _keysMap: {
        resourceId: "resource_id",
        amountMicroalgos: "amount_microalgos",
        paymentReference: "payment_reference",
        priceToken: "price_token",
        noteBindingRequired: "note_binding_required",
        notePrefix: "note_prefix",
      },
    },
    { additionalProperties: s.json() },
  );
