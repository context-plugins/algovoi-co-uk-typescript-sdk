import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PayableUrlScreenRequest = {
  url: string;
  /** @default true */
  followRedirects?: boolean;
  /** @default true */
  doTls?: boolean;
  /** @default true */
  doRdap?: boolean;
};

const payableUrlScreenRequestProperties: s.Shape<PayableUrlScreenRequest> = {
  url: s.string(),
  followRedirects: s.defaulted(s.boolean(), true),
  doTls: s.defaulted(s.boolean(), true),
  doRdap: s.defaulted(s.boolean(), true),
  _keysMap: {
    followRedirects: "follow_redirects",
    doTls: "do_tls",
    doRdap: "do_rdap",
  },
};

export const payableUrlScreenRequestInternalSchema: Schema<PayableUrlScreenRequest> =
  s.object<PayableUrlScreenRequest>(payableUrlScreenRequestProperties);

export const payableUrlScreenRequestSchema: Schema<PayableUrlScreenRequest> = s.lazySchema(() =>
  s.object<PayableUrlScreenRequest>({
    ...payableUrlScreenRequestProperties,
    url: s.string().check(s.minLength(1), s.maxLength(2048)),
  }),
);
