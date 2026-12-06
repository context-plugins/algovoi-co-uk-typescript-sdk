import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./unions/data.js";
import { fileSchema, type File } from "./unions/file.js";
import { filenameSchema, type Filename } from "./unions/filename.js";
import { mediatypeSchema, type Mediatype } from "./unions/mediatype.js";
import { mimetypeSchema, type Mimetype } from "./unions/mimetype.js";
import { rawSchema, type Raw } from "./unions/raw.js";
import { textSchema, type Text } from "./unions/text.js";
import { urlSchema, type Url } from "./unions/url.js";

export type Part = {
  /** @default "data" */
  kind?: string;
  data?: Data;
  text?: Text;
  file?: File;
  url?: Url;
  raw?: Raw;
  filename?: Filename;
  mediaType?: Mediatype;
  mimeType?: Mimetype;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partSchema: Schema<Part> = s.object<Part>(
  {
    kind: s.defaulted(s.string(), "data"),
    data: s.optional(s.lazy(() => dataSchema)),
    text: s.optional(s.lazy(() => textSchema)),
    file: s.optional(s.lazy(() => fileSchema)),
    url: s.optional(s.lazy(() => urlSchema)),
    raw: s.optional(s.lazy(() => rawSchema)),
    filename: s.optional(s.lazy(() => filenameSchema)),
    mediaType: s.optional(s.lazy(() => mediatypeSchema)),
    mimeType: s.optional(s.lazy(() => mimetypeSchema)),
  },
  { additionalProperties: s.json() },
);
