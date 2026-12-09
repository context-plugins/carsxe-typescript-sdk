import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set to `true` or `1` to decode the resolved VIN and include a `vehicle_specs` object in the
 * response (identical in shape to the Specifications endpoint response).
 */
export const DecodeVinDecodeUsPlate = {
  True: "true",
  _1: "1",
} as const;
export type DecodeVinDecodeUsPlate =
  | (typeof DecodeVinDecodeUsPlate)[keyof typeof DecodeVinDecodeUsPlate]
  | (string & {});

export const decodeVinDecodeUsPlateSchema: EnumSchema<DecodeVinDecodeUsPlate> =
  s.enumOf<DecodeVinDecodeUsPlate>(DecodeVinDecodeUsPlate);
