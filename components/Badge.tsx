import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text } from "react-native";

export default function Badge({ icon = "bonfire-sharp", count = "0 XP" }) {
  return (
    <Pressable style={styles.container}>
      <Ionicons name={icon} size={16} color="#e7bca3" />
      <Text style={styles.text}>{count}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "gray",
    display: "flex",
    flexDirection: "row",
    gap: 10,
    paddingLeft: 14,
    paddingRight: 14,
    minWidth: 60,
    backgroundColor: "#292929",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  text: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: "#fff",
  },
});
