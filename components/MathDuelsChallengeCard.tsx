import TitleText from "@/components/TitleText";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export default function MathDuelsChallengeCard({
  title = "DAILY PUZZLE",
  isLocked = true,
  subheading = "Sunday, Aug 3",
  tags = ["Speed", "Pvp"],
}) {
  const [pressed, setPressed] = useState(false);

  return (
    <LinearGradient
      colors={
        isLocked
          ? ["#1c1c1c", "#232323", "#1c1c1c"]
          : ["#2a2a2a", "#232323", "#1b1b1b"]
      }
      className="rounded-2xl m-1.5"
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View className="flex-row justify-between items-center border border-[#3a3c39] p-3 rounded-2xl">
        <View>
          <TitleText text={title} className="text-white text-sm" />
          <TitleText
            text={subheading}
            className="text-[#7d7b7e] text-xs mt-1"
          />

          <View className="flex-row mt-2 space-x-1">
            {tags.map((tag) => (
              <View
                key={tag}
                className="flex-row rounded-full px-2 py-1 bg-[#292929]"
              >
                <TitleText text={tag} className="text-[#717171] text-[10px]" />
              </View>
            ))}
          </View>
        </View>

        <Pressable
          onPressIn={() => setPressed(true)}
          onPressOut={() => setPressed(false)}
          style={[
            styles.base,
            pressed && !isLocked ? styles.pressed : styles.notPressed,
          ]}
        >
          <Ionicons
            name={isLocked ? "lock-closed" : "play"}
            size={18}
            color={isLocked ? "#4c4e4bff" : "#a9f99d"}
          />
        </Pressable>
      </View>
    </LinearGradient>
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
