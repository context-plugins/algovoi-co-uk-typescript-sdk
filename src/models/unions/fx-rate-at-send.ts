import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type FxRateAtSend = string;

export const fxRateAtSendInternalSchema: Schema<FxRateAtSend> = s.of<FxRateAtSend>(s.union([s.string()]));

export const fxRateAtSendSchema: Schema<FxRateAtSend> = s.lazySchema(() =>
  s.of<FxRateAtSend>(s.union([s.string().check(s.pattern("^(?!^[-+.]*$)[+-]?0*\\d*\\.?\\d*$"))])),
);
