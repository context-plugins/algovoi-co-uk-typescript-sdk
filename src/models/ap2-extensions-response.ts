import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { ap2ExtensionInfoSchema, type Ap2ExtensionInfo } from "./ap2-extension-info.js";

/** GET /ap2/extensions — list of extensions this gateway supports. */
export type Ap2ExtensionsResponse = {
  /** @default "0.1" */
  ap2Version?: string;
  extensions: Ap2ExtensionInfo[];
};

export const ap2ExtensionsResponseSchema: Schema<Ap2ExtensionsResponse> = s.object<Ap2ExtensionsResponse>({
  ap2Version: s.defaulted(s.string(), "0.1"),
  extensions: s.array(s.lazy(() => ap2ExtensionInfoSchema)),
  _keysMap: {
    ap2Version: "ap2_version",
  },
});
