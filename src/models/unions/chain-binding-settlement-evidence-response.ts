import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { chainBindingSchema, type ChainBinding } from "../chain-binding.js";

export type ChainBindingSettlementEvidenceResponse = ChainBinding;

export const chainBindingSettlementEvidenceResponseSchema: Schema<ChainBindingSettlementEvidenceResponse> =
  s.of<ChainBindingSettlementEvidenceResponse>(s.union([s.lazy(() => chainBindingSchema)]));
