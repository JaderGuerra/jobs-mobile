import { FlatList, StyleSheet, Text, View } from "react-native"
import { theme } from "../../../../theme/theme"
import { Ionicons } from "@expo/vector-icons";
import { Chip } from "./Chip";
import { LIST_CHIPS } from "../../home/mock/const/listChip";
import { Divider } from "./Divider";

function BoxJob() {
  return (
    <View style={styles.boxJob}>
      <View style={styles.headCard}>
        <View>
          <Text style={styles.titleCard}>Diseñador UI Senior</Text>
          <Text style={styles.companyCard}>TechFlow Studio</Text>
        </View>
        <Ionicons name="bookmark-outline" size={28} color={theme.colors.darkNeutral} />
      </View>
      <View>
        <Text style={{ ...styles.bodyCardDescription, color: theme.colors.darkNeutral }}>
          Buscamos un diseñador con pasión por los sistemas de diseño y interfaces modernas. Trabajarás en productos escalables...</Text>
      </View>

      <FlatList
        data={LIST_CHIPS}
        renderItem={({ item }) => <Chip label={item.label} variante={item.variant} />}
        keyExtractor={item => item.id}
        horizontal
        contentContainerStyle={styles.contentChips}
      />
      <Divider />
      <View style={styles.boxFooter}>
        <Text style={{ color: theme.colors.primary, fontSize: 19 }}>€45k - €60k / año</Text>
        <Text style={{ color: theme.colors.darkNeutral, fontSize: 14 }}>Hace 2 horas</Text>
      </View>
    </View >
  )
}
const styles = StyleSheet.create({
  boxJob: {
    borderRadius: theme.borderRadius.lg,
    borderColor: theme.colors.border,
    borderWidth: 1,
    padding: 16,
    flexDirection: "column",
    gap: 10
  },
  headCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  titleCard: {
    fontSize: 20,
    fontWeight: "500"
  },
  companyCard: {
    fontSize: 16
  },
  bodyCardDescription: {
    fontSize: 14
  },
  contentChips: {
    flexDirection: "row",
    gap: 5
  },
  boxFooter: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
})

export { BoxJob }