import TitleText from "@/components/TitleText";
import { Image } from "expo-image";
import React from "react";
import { View } from "react-native";

export default function InstructionsCard({
  title = "",
  details = "",
  image = "",
}) {
  return (
    <View className="border-2 border-[#3a3a3a] py-3 px-4 pb-0 rounded-2xl">
      <View className="flex-row gap-3">
        <View className="w-[75%]">
          <TitleText className="text-[11px] text-[#bababa]" text={title} />
          <TitleText
            className="text-[13px] text-white font-normal leading-4 mt-2"
            text={details}
          />
        </View>
        <Image source={image} className="w-20 h-20" />
      </View>
    </View>
  );
}
