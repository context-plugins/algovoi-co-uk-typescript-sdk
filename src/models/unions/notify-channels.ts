import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type NotifyChannels = string[];

export const notifyChannelsSchema: Schema<NotifyChannels> = s.of<NotifyChannels>(
  s.union([s.array(s.string())]),
);
