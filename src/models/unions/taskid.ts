import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Taskid = string;

export const taskidSchema: Schema<Taskid> = s.of<Taskid>(s.union([s.string()]));
