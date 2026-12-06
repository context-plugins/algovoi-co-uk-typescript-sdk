import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageSchema, type Message } from "./message.js";
import { configurationSchema, type Configuration } from "./unions/configuration.js";

export type SendMessageRequest = {
  message: Message;
  configuration?: Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendMessageRequestSchema: Schema<SendMessageRequest> = s.object<SendMessageRequest>(
  {
    message: messageSchema,
    configuration: s.optional(s.lazy(() => configurationSchema)),
  },
  { additionalProperties: s.json() },
);
