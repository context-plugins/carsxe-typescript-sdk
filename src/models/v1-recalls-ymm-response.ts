import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./data.js";
import { input1Schema, type Input1 } from "./input1.js";

export type V1RecallsYmmResponse = {
  success?: boolean;
  input?: Input1;
  data?: Data;
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RecallsYmmResponseSchema: Schema<V1RecallsYmmResponse> = s.object<V1RecallsYmmResponse>(
  {
    success: s.optional(s.boolean()),
    input: s.optional(s.lazy(() => input1Schema)),
    data: s.optional(s.lazy(() => dataSchema)),
    timestamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
