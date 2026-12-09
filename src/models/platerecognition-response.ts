import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { result1Schema, type Result1 } from "./result1.js";

export type PlaterecognitionResponse = {
  success?: boolean;
  message?: string;
  results?: Result1[];
  processingTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const platerecognitionResponseSchema: Schema<PlaterecognitionResponse> =
  s.object<PlaterecognitionResponse>(
    {
      success: s.optional(s.boolean()),
      message: s.optional(s.string()),
      results: s.optional(s.array(s.lazy(() => result1Schema))),
      processingTime: s.optional(s.float64()),
      _keysMap: {
        processingTime: "processing_time",
      },
    },
    { additionalProperties: s.json() },
  );
