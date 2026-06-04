import { StyleSheet, Text, View } from "react-native"
import { theme } from "../../../../theme/theme"
import { BoxJob } from "../../shared/components/BoxJob"

function ListJobs() {
  return (
    <View style={styles.contentListJobs}>
      <View style={styles.headListJobs}>
        <Text style={{ fontSize: 25, fontWeight: "500" }}>Empleos para ti</Text>
        <Text style={{ color: theme.colors.darkNeutral }}>128 resultados</Text>
      </View>
      <BoxJob />
    </View>
  )
}
const styles = StyleSheet.create({
  contentListJobs: {
    flexDirection: "column",
    gap: 10,
    marginTop: 20,
    marginBottom: 10
  },
  headListJobs: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

})
export { ListJobs }