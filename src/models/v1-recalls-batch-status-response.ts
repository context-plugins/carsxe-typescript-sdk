import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataV1RecallsBatchStatusResponseSchema,
  type DataV1RecallsBatchStatusResponse,
} from "./data-v1-recalls-batch-status-response.js";

export type V1RecallsBatchStatusResponse = {
  success?: boolean;
  data?: DataV1RecallsBatchStatusResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RecallsBatchStatusResponseSchema: Schema<V1RecallsBatchStatusResponse> =
  s.object<V1RecallsBatchStatusResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataV1RecallsBatchStatusResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
