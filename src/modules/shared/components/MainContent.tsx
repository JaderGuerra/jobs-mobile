import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

interface MainContentProps {
  children?: ReactNode;
}

function MainContent({ children }: Readonly<MainContentProps>) {
  return (
    <View style={styles.mainContent}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  mainContent: {
    padding: 16,
  }
})
export { MainContent };