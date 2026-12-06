import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Force a specific network, e.g. 'algorand_mainnet'. Defaults to the tenant's first configured
 * network.
 */
export type PreferredNetwork = string;

export const preferredNetworkSchema: Schema<PreferredNetwork> = s.of<PreferredNetwork>(s.union([s.string()]));
