import { StyleSheet, View } from "react-native"

function Divider() {
  return (
    <View style={styles.divider}></View>
  )
}
const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: "#d4d4d4",
    marginVertical: 10
  }
})

export { Divider }