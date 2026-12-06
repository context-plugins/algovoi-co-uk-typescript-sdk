import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Single extension entry for GET /ap2/extensions discovery response. */
export type Ap2ExtensionInfo = {
  uri: string;
  name: string;
  version: string;
  description: string;
};

export const ap2ExtensionInfoSchema: Schema<Ap2ExtensionInfo> = s.object<Ap2ExtensionInfo>({
  uri: s.string(),
  name: s.string(),
  version: s.string(),
  description: s.string(),
});
