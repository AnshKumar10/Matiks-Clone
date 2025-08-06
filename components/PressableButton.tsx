import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet } from "react-native";

export default function PressableButton({
  isPressable = true,
  icon = "play",
  color = "#a9f99d",
  onPress = () => {},
}) {
  const [pressed, setPressed] = useState(false);

  const handlePressIn = () => {
    setPressed(true);
    onPress();
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={() => setPressed(false)}
      style={[
        styles.base,
        pressed && isPressable ? styles.pressed : styles.notPressed,
      ]}
    >
      <Ionicons
        name={!isPressable ? "lock-closed" : icon}
        size={18}
        color={!isPressable ? "#4c4e4bff" : color}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: "#292929",
    padding: 8,
    borderRadius: 8,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: "#3A3A3A",
  },
  notPressed: {
    borderBottomWidth: 5,
  },
  pressed: {
    borderBottomWidth: 0,
  },
});
