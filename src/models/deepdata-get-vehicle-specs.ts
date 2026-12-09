import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Request extra data. Set to `1` to use. Significantly slower than the regular request but
 * retrieves additional data.
 */
export const DeepdataGetVehicleSpecs = {
  _1: "1",
} as const;
export type DeepdataGetVehicleSpecs =
  | (typeof DeepdataGetVehicleSpecs)[keyof typeof DeepdataGetVehicleSpecs]
  | (string & {});

export const deepdataGetVehicleSpecsSchema: EnumSchema<DeepdataGetVehicleSpecs> =
  s.enumOf<DeepdataGetVehicleSpecs>(DeepdataGetVehicleSpecs);
