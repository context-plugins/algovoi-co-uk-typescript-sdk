import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partSchema, type Part } from "./part.js";
import { contextidSchema, type Contextid } from "./unions/contextid.js";
import { metadataSchema, type Metadata } from "./unions/metadata.js";
import { taskidSchema, type Taskid } from "./unions/taskid.js";

export type Message = {
  messageId?: string;
  contextId?: Contextid;
  taskId?: Taskid;
  /** @default "user" */
  role?: string;
  parts?: Part[];
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageSchema: Schema<Message> = s.object<Message>(
  {
    messageId: s.optional(s.string()),
    contextId: s.optional(s.lazy(() => contextidSchema)),
    taskId: s.optional(s.lazy(() => taskidSchema)),
    role: s.defaulted(s.string(), "user"),
    parts: s.optional(s.array(s.lazy(() => partSchema))),
    metadata: s.optional(s.lazy(() => metadataSchema)),
  },
  { additionalProperties: s.json() },
);
