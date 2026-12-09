import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The angle to show the car in. */
export const AngleGetVehicleImages = {
  Front: "front",
  Side: "side",
  Back: "back",
} as const;
export type AngleGetVehicleImages =
  | (typeof AngleGetVehicleImages)[keyof typeof AngleGetVehicleImages]
  | (string & {});

export const angleGetVehicleImagesSchema: EnumSchema<AngleGetVehicleImages> =
  s.enumOf<AngleGetVehicleImages>(AngleGetVehicleImages);
