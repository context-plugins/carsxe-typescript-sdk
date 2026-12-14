import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataV1RecallsBatchSubmitResponseSchema,
  type DataV1RecallsBatchSubmitResponse,
} from "./data-v1-recalls-batch-submit-response.js";

export type V1RecallsBatchSubmitResponse = {
  success?: boolean;
  data?: DataV1RecallsBatchSubmitResponse;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RecallsBatchSubmitResponseSchema: Schema<V1RecallsBatchSubmitResponse> =
  s.object<V1RecallsBatchSubmitResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataV1RecallsBatchSubmitResponseSchema)),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
