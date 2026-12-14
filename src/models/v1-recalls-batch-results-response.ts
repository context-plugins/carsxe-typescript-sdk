import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataV1RecallsBatchResultsResponseSchema,
  type DataV1RecallsBatchResultsResponse,
} from "./data-v1-recalls-batch-results-response.js";

export type V1RecallsBatchResultsResponse = {
  success?: boolean;
  data?: DataV1RecallsBatchResultsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1RecallsBatchResultsResponseSchema: Schema<V1RecallsBatchResultsResponse> =
  s.object<V1RecallsBatchResultsResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => dataV1RecallsBatchResultsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
