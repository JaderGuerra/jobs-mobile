import type { ChipVariant } from "../types/chipVariant";

export const CHIP_VARIANTS: Record<
  ChipVariant,
  {
    backgroundColor: string;
    textColor: string;
  }
> = {
  success: {
    backgroundColor: "#DCFCE7",
    textColor: "#164129",
  },
  info: {
    backgroundColor: "#DBEAFE",
    textColor: "#00459e",
  },
  warning: {
    backgroundColor: "#FEF9C3",
    textColor: "#6d2011",
  },
};