import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The overall condition of the vehicle. */
export const ConditionGetMarketValueV2 = {
  Excellent: "excellent",
  Clean: "clean",
  Average: "average",
  Rough: "rough",
} as const;
export type ConditionGetMarketValueV2 =
  | (typeof ConditionGetMarketValueV2)[keyof typeof ConditionGetMarketValueV2]
  | (string & {});

export const conditionGetMarketValueV2Schema: EnumSchema<ConditionGetMarketValueV2> =
  s.enumOf<ConditionGetMarketValueV2>(ConditionGetMarketValueV2);
