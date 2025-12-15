import TitleText from "@/components/TitleText";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { View } from "react-native";

export default function DailyChallengeCard({
  icon = "extension-puzzle",
  title = "DAILY PUZZLE",
  date = "Sunday, Aug 3",
  route = "",
}) {
  return (
    <Link href={route}>
      <LinearGradient
        colors={["#1b1b1b", "#232323", "#2a2a2a"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="rounded-2xl"
      >
        <View className="flex-row items-center border border-[#292929] rounded-2xl ml-2 p-3 min-w-72 space-x-2.5">
          <View className="bg-[#3c3640] p-2.5 rounded-xl">
            <Ionicons name={icon} size={20} color="white" />
          </View>
          <View>
            <TitleText
              text={title}
              className="text-white font-semibold text-xs"
            />
            <TitleText text={date} className="text-[#7d7b7e] text-xs mt-1" />
          </View>
        </View>
      </LinearGradient>
    </Link>
  );
}
