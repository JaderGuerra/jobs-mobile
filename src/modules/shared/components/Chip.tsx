import { StyleSheet, Text, View } from "react-native"
import { theme } from "../../../../theme/theme"
import { CHIP_VARIANTS } from "../const/chipVariants";
import type { ChipVariant } from "../types/chipVariant";

interface ChipProps {
  label: string,
  variante: ChipVariant
}

function Chip({ label, variante = "info" }: Readonly<ChipProps>) {

  const colors = CHIP_VARIANTS[variante];

  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: colors.backgroundColor },
      ]}
    >
      <Text style={{ color: colors.textColor }}>
        {label}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: "flex-start"
  }
})
export { Chip }