import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { redirectUrlSchema, type RedirectUrl } from "./unions/redirect-url.js";

export type HostedAuthConfirmResponse = {
  authorityId: string;
  status: string;
  onChainAddress: string;
  activatedAt: Date;
  redirectUrl?: RedirectUrl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hostedAuthConfirmResponseSchema: Schema<HostedAuthConfirmResponse> =
  s.object<HostedAuthConfirmResponse>(
    {
      authorityId: s.string(),
      status: s.string(),
      onChainAddress: s.string(),
      activatedAt: s.dateTime(),
      redirectUrl: s.optional(s.lazy(() => redirectUrlSchema)),
      _keysMap: {
        authorityId: "authority_id",
        onChainAddress: "on_chain_address",
        activatedAt: "activated_at",
        redirectUrl: "redirect_url",
      },
    },
    { additionalProperties: s.json() },
  );
