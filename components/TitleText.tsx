import { StyleSheet, Text } from "react-native";

export default function TitleText({ text = "DAILY CHALLENGES" }) {
  return <Text style={styles.text}>{text}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 10,
    margin: 10,
    color: "#6d6d6d",
  },
});
