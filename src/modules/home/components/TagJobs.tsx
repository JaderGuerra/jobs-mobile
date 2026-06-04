import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { theme } from "../../../../theme/theme";
import { Ionicons } from "@expo/vector-icons";

interface TagJobsProps {
  tag: string;
  isActive?: boolean;
  deleteTag?: () => void;
}

function TagJobs({ tag, isActive, deleteTag }: Readonly<TagJobsProps>) {
  return (
    <View style={[
      styles.tag,
      isActive ? styles.tagActive : styles.taginactive,
    ]}
    >
      <Text>{tag}</Text>
      <Pressable onPress={deleteTag}>
        <Ionicons name="close" size={20} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.borderRadius.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  tagActive: {
    backgroundColor: theme.colors.primaryLight
  },
  taginactive: {
    backgroundColor: theme.colors.textSecondarylight,
  },
})
export { TagJobs }