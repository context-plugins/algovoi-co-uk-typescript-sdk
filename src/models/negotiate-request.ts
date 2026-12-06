import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { protocolsInternalSchema, protocolsSchema, type Protocols } from "./unions/protocols.js";
import { serviceIdInternalSchema, serviceIdSchema, type ServiceId } from "./unions/service-id.js";

export type NegotiateRequest = {
  chains?: string[];
  protocols?: Protocols;
  serviceId?: ServiceId;
};

const negotiateRequestProperties: s.Shape<NegotiateRequest> = {
  chains: s.optional(s.array(s.string())),
  protocols: s.optional(s.lazy(() => protocolsInternalSchema)),
  serviceId: s.optional(s.lazy(() => serviceIdInternalSchema)),
  _keysMap: {
    serviceId: "service_id",
  },
};

export const negotiateRequestInternalSchema: Schema<NegotiateRequest> =
  s.object<NegotiateRequest>(negotiateRequestProperties);

export const negotiateRequestSchema: Schema<NegotiateRequest> = s.lazySchema(() =>
  s.object<NegotiateRequest>({
    ...negotiateRequestProperties,
    chains: s.optional(s.array(s.string().check(s.maxLength(128))).check(s.maxLength(64))),
    protocols: s.optional(s.lazy(() => protocolsSchema)),
    serviceId: s.optional(s.lazy(() => serviceIdSchema)),
  }),
);
