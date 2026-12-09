import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Input1 = {
  year?: string;
  make?: string;
  model?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const input1Schema: Schema<Input1> = s.object<Input1>(
  {
    year: s.optional(s.string()),
    make: s.optional(s.string()),
    model: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
