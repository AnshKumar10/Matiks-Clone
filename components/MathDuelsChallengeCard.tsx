import TitleText from "@/components/TitleText";
import { LinearGradient } from "expo-linear-gradient";
import { navigate } from "expo-router/build/global-state/routing";
import { View } from "react-native";
import PressableButton from "./PressableButton";

export default function MathDuelsChallengeCard({
  title = "DAILY PUZZLE",
  isLocked = true,
  route = "",
  subheading = "Sunday, Aug 3",
  tags = ["Speed", "Pvp"],
}) {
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

        <PressableButton
          onPress={() => navigate(route)}
          isPressable={isLocked}
        />
      </View>
    </LinearGradient>
  );
}
