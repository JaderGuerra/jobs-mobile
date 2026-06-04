import { FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { InputSearch } from "../../shared/components/InputSearch";
import { btns, theme } from "../../../../theme/theme";
import { Ionicons } from "@expo/vector-icons";
import { TagJobs } from "./TagJobs";

const tagList = [
  {
    id: "remoto",
    tag: "Remoto",
    isActive: true
  },
  {
    id: "tiempo-completo",
    tag: "Tiempo Completo",
    isActive: false
  },
  {
    id: "hibrido",
    tag: "Hibrido",
    isActive: false
  }
]

function SearchJobs() {
  return (
    <View style={styles.searchJobs}>
      <InputSearch />
      <View style={styles.contentFilter}>

        <Pressable style={({ pressed }) => [
          styles.btnFilter,
          pressed && styles.buttonPressed,
        ]}>
          <Ionicons name="filter-sharp" size={28} color={theme.colors.darkNeutral} />
          <Text style={{ color: theme.colors.darkNeutral }}>Filtros</Text>
        </Pressable>

        <Pressable style={({ pressed }) => [
          btns.filled, styles.btnSearch,
          pressed && styles.buttonPressed,
        ]}>
          <Text style={{ color: theme.colors.background }}>Buscar</Text>
        </Pressable>

      </View>

      <FlatList
        data={tagList}
        renderItem={({ item }) => <TagJobs tag={item.tag} isActive={item.isActive} />}
        keyExtractor={item => item.id}
        horizontal
        contentContainerStyle={styles.contentTags}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchJobs: {
    flexDirection: 'column',
    gap: 16,
  },
  contentFilter: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  btnFilter: {
    flex: 2,
    backgroundColor: '#D4E0F9',
    borderRadius: theme.borderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,

  },
  btnSearch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentTags: {
    flexDirection: "row",
    gap: 6
  }
});

export { SearchJobs };