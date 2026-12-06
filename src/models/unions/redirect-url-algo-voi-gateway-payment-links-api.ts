import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** URL to redirect the buyer to after payment is confirmed */
export type RedirectUrlAlgoVoiGatewayPaymentLinksApi = string;

export const redirectUrlAlgoVoiGatewayPaymentLinksApiInternalSchema: Schema<RedirectUrlAlgoVoiGatewayPaymentLinksApi> =
  s.of<RedirectUrlAlgoVoiGatewayPaymentLinksApi>(s.union([s.string()]));

export const redirectUrlAlgoVoiGatewayPaymentLinksApiSchema: Schema<RedirectUrlAlgoVoiGatewayPaymentLinksApi> =
  s.lazySchema(() =>
    s.of<RedirectUrlAlgoVoiGatewayPaymentLinksApi>(s.union([s.string().check(s.maxLength(2048))])),
  );
