import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function DailyChallengeCard({
  icon = "extension-puzzle",
  title = "DAILY PUZZLE",
  date = "Sunday, Aug 3",
}) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={20} color="white" />
      </View>
      <View>
        <Text
          style={{
            color: "white",
            fontSize: 12,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            color: "#7d7b7e",
            fontSize: 10,
          }}
        >
          {date}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#252525",
    padding: 16,
    borderRadius: 20,
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexDirection: "row",
    width: "auto",
  },
  iconContainer: {
    backgroundColor: "#3c3640",
    padding: 10,
    borderRadius: 10,
  },
});
