import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Return exactly this array when required filters are present. If omitted, the response is inferred
 * automatically from `make`/`model`/`year`.
 */
export const DimensionGetYearMakeModelOptions = {
  Years: "years",
  Makes: "makes",
  Models: "models",
  Trims: "trims",
  Variants: "variants",
} as const;
export type DimensionGetYearMakeModelOptions =
  | (typeof DimensionGetYearMakeModelOptions)[keyof typeof DimensionGetYearMakeModelOptions]
  | (string & {});

export const dimensionGetYearMakeModelOptionsSchema: EnumSchema<DimensionGetYearMakeModelOptions> =
  s.enumOf<DimensionGetYearMakeModelOptions>(DimensionGetYearMakeModelOptions);
