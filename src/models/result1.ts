import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Result1 = {
  plate?: string;
  box?: Record<string, unknown>;
  region?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const result1Schema: Schema<Result1> = s.object<Result1>(
  {
    plate: s.optional(s.string()),
    box: s.optional(s.record(s.string(), s.unknown())),
    region: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
