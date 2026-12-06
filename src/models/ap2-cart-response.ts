import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type Ap2CartResponse = {
  cartId: string;
  status: Status;
  expiresAt: string;
};

export const ap2CartResponseSchema: Schema<Ap2CartResponse> = s.object<Ap2CartResponse>({
  cartId: s.string(),
  status: statusSchema,
  expiresAt: s.string(),
  _keysMap: {
    cartId: "cart_id",
    expiresAt: "expires_at",
  },
});
