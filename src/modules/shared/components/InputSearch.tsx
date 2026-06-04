import { StyleSheet, View } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import { Input } from "./Input";
import { theme } from "../../../../theme/theme";

function InputSearch() {
  return (
    <View style={styles.search}>
      <Ionicons name="search" size={28} color={theme.colors.darkNeutral} />
      <Input onChange={(text) => console.log(text)} />
    </View>
  )
}
const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    backgroundColor: theme.colors.neutral,
  }
})

export { InputSearch }