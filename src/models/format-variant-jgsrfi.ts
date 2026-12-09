import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the response. One of `json` or `xml`. */
export const FormatVariantJgsrfi = {
  Json: "json",
  Xml: "xml",
} as const;
export type FormatVariantJgsrfi =
  | (typeof FormatVariantJgsrfi)[keyof typeof FormatVariantJgsrfi]
  | (string & {});

export const formatVariantJgsrfiSchema: EnumSchema<FormatVariantJgsrfi> =
  s.enumOf<FormatVariantJgsrfi>(FormatVariantJgsrfi);
