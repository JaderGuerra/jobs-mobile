import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Header } from "../../shared/components/Header";
import { SearchJobs } from "../components/SearchJobs";
import { MainContent } from "../../shared/components/MainContent";
import { ListJobs } from "../components/ListJobs";

function HomeScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top, flex: 1 }}>
      <Header />
      <MainContent>
        <SearchJobs />
        <ListJobs />
      </MainContent>
    </View>
  )
}
export { HomeScreen };