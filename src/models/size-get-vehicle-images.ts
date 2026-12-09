import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Request images of a given size. Defaults to all sizes. */
export const SizeGetVehicleImages = {
  Small: "Small",
  Medium: "Medium",
  Large: "Large",
  Wallpaper: "Wallpaper",
  All: "All",
} as const;
export type SizeGetVehicleImages =
  | (typeof SizeGetVehicleImages)[keyof typeof SizeGetVehicleImages]
  | (string & {});

export const sizeGetVehicleImagesSchema: EnumSchema<SizeGetVehicleImages> =
  s.enumOf<SizeGetVehicleImages>(SizeGetVehicleImages);
