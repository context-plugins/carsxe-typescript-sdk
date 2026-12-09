import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter images by license type. Leave blank to return all images. */
export const LicenseGetVehicleImages = {
  Public: "Public",
  Share: "Share",
  ShareCommercially: "ShareCommercially",
  Modify: "Modify",
  ModifyCommercially: "ModifyCommercially",
} as const;
export type LicenseGetVehicleImages =
  | (typeof LicenseGetVehicleImages)[keyof typeof LicenseGetVehicleImages]
  | (string & {});

export const licenseGetVehicleImagesSchema: EnumSchema<LicenseGetVehicleImages> =
  s.enumOf<LicenseGetVehicleImages>(LicenseGetVehicleImages);
