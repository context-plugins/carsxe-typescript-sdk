import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to `1` to disable the International VIN decoding fallback and return an error instead of a
 * potential partial response.
 */
export const DisableIntVinDecodingGetVehicleSpecs = {
  _1: "1",
} as const;
export type DisableIntVinDecodingGetVehicleSpecs =
  | (typeof DisableIntVinDecodingGetVehicleSpecs)[keyof typeof DisableIntVinDecodingGetVehicleSpecs]
  | (string & {});

export const disableIntVinDecodingGetVehicleSpecsSchema: EnumSchema<DisableIntVinDecodingGetVehicleSpecs> =
  s.enumOf<DisableIntVinDecodingGetVehicleSpecs>(DisableIntVinDecodingGetVehicleSpecs);
