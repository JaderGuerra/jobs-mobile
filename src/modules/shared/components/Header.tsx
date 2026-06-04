import { StyleSheet, View } from "react-native";
import { Logo } from "./Logo";
import { theme } from "../../../../theme/theme";

function Header() {
  return (
    <View style={{ ...styles.header, backgroundColor: theme.colors.background, }}>
      <Logo />
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    elevation: 4,
  }
});

export { Header };