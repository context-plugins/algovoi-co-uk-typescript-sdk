import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { customerRefInternalSchema, customerRefSchema, type CustomerRef } from "../customer-ref.js";

export type Customer = CustomerRef;

export const customerInternalSchema: Schema<Customer> = s.of<Customer>(
  s.union([s.lazy(() => customerRefInternalSchema)]),
);

export const customerSchema: Schema<Customer> = s.lazySchema(() =>
  s.of<Customer>(s.union([s.lazy(() => customerRefSchema)])),
);
