import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function MathDuelsChallengeCard({
  icon = "play",
  title = "DAILY PUZZLE",
  subheading = "Sunday, Aug 3",
  tags = ["Speed", "Pvp"],
}) {
  return (
    <View style={styles.container}>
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
            marginTop: 4,
          }}
        >
          {subheading}
        </Text>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            marginTop: 10,
          }}
        >
          {tags.map((tag) => {
            return (
              <View
                key={tag}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  borderWidth: 1,
                  borderRadius: 20,
                  backgroundColor: "#292929",
                  paddingRight: 10,
                  paddingLeft: 10,
                  paddingTop: 4,
                  paddingBottom: 4,
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontSize: 8,
                  }}
                >
                  {tag}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={20} color="#a9f99d" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#22525",
    margin: 10,
    padding: 16,
    borderRadius: 20,
    display: "flex",
    alignItems: "center",
    gap: 10,
    justifyContent: "space-between",
    flexDirection: "row",
    width: "auto",
  },
  iconContainer: {
    backgroundColor: "#3c3640",
    padding: 10,
    borderRadius: 4,
    borderColor: "#595b57ff",
    borderTopWidth: 1,
    borderBottomWidth: 5,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
});
