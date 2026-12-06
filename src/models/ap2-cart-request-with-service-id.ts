import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { networkSchema, type Network } from "./unions/network.js";

export type Ap2CartRequestWithServiceId = {
  serviceId: string;
  network?: Network;
};

export const ap2CartRequestWithServiceIdSchema: Schema<Ap2CartRequestWithServiceId> =
  s.object<Ap2CartRequestWithServiceId>({
    serviceId: s.string(),
    network: s.optional(s.lazy(() => networkSchema)),
    _keysMap: {
      serviceId: "service_id",
    },
  });
