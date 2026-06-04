import { StyleSheet, Text } from "react-native";
import { theme } from "../../../../theme/theme";

function Logo() {
  return (<Text style={{ ...styles.logo, color: theme.colors.primary }}>JobSync</Text>)
}


const styles = StyleSheet.create({
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export { Logo };