import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Request images of the interior, exterior or engine. Can only be used in conjunction with year,
 * make, model and trim query params.
 */
export const PhotoTypeGetVehicleImages = {
  Interior: "interior",
  Exterior: "exterior",
  Engine: "engine",
} as const;
export type PhotoTypeGetVehicleImages =
  | (typeof PhotoTypeGetVehicleImages)[keyof typeof PhotoTypeGetVehicleImages]
  | (string & {});

export const photoTypeGetVehicleImagesSchema: EnumSchema<PhotoTypeGetVehicleImages> =
  s.enumOf<PhotoTypeGetVehicleImages>(PhotoTypeGetVehicleImages);
