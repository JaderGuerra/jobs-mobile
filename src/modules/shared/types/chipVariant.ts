export type ChipVariant = "success" | "info" | "warning";

export interface ListChip {
  id: string,
  label: string,
  variant: ChipVariant
}