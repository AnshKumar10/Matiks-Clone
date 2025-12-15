import PressableButton from "@/components/PressableButton";
import TitleText from "@/components/TitleText";
import { Image } from "expo-image";
import { navigate } from "expo-router/build/global-state/routing";
import { View } from "react-native";

export default function Instructions() {
  const handleStartChallenge = () => {
    navigate("/play?mode=online");
  };

  return (
    <View className="bg-background h-full justify-between p-5 pb-10">
      <View>
        <View className="flex-row gap-4 justify-between items-center">
          <PressableButton
            onPress={() => navigate("/homepage")}
            isPressable={true}
            icon="arrow-back"
            color="#bababa"
            className="!bg-[#1e1e1e]"
          />
          <PressableButton
            icon=""
            text="How to play?"
            className="px-6 py-3 rounded-[10px]"
          />
        </View>
        <View className="gap-4 justify-center items-center h-96">
          <Image
            source="https://www.matiks.in/assets/assets/images/sprint.710037ccd601d3f12a773e8c24adff4f.png"
            className="w-32 h-32"
          />
          <TitleText text="ONLINE DUELS" className="text-[21px]" />
          <TitleText text="Quick-fire math duel" className="text-[12px]" />
        </View>
      </View>
      <View className="gap-3">
        <View className="flex-row flex-wrap justify-between w-full">
          {["1-min", "2-min", "3-min", "5-min"].map((time) => (
            <View key={time} className="w-1/2 p-2">
              <PressableButton
                text={time}
                icon=""
                className="outline-[#a9f99d] px-4 py-2.5"
              />
            </View>
          ))}
        </View>
        <PressableButton
          icon=""
          onPress={handleStartChallenge}
          className="bg-[#a9f99d] px-4 border-[#388e3c]"
          textStyle="!text-[#1e1e1e] text-[14px] font-semibold"
          text="Search Mathlete"
        />
      </View>
    </View>
  );
}
