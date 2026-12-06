import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type SortingCode = string;

export const sortingCodeSchema: Schema<SortingCode> = s.of<SortingCode>(s.union([s.string()]));
