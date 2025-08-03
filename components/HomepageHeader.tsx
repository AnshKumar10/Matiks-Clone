import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import Avatar from "./Avatar";
import Badge from "./Badge";

export default function HomepageHeader() {
  return (
    <View style={styles.container}>
      <Avatar />
      <View style={styles.badgeContainer}>
        <Badge count="0" />
        <Badge icon="infinite" />
        <View style={styles.notification}>
          <Ionicons
            style={styles.notificationIcon}
            name="notifications"
            size={16}
            color="white"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    padding: 16,
  },
  badgeContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    gap: 10,
  },
  notification: {
    borderWidth: 1,
    borderColor: "white",
    padding: 10,
    height: "auto",
    display: "flex",
    alignContent: "center",
    justifyContent: "center",
    borderRadius: "100%",
  },
  notificationIcon: {},
});
