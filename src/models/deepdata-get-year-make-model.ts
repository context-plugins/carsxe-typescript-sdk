import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Return all trim options available for the year, make and model. Set to `1` to use. */
export const DeepdataGetYearMakeModel = {
  _1: "1",
} as const;
export type DeepdataGetYearMakeModel =
  | (typeof DeepdataGetYearMakeModel)[keyof typeof DeepdataGetYearMakeModel]
  | (string & {});

export const deepdataGetYearMakeModelSchema: EnumSchema<DeepdataGetYearMakeModel> =
  s.enumOf<DeepdataGetYearMakeModel>(DeepdataGetYearMakeModel);
