import Keyboard from "@/components/Keyboard";
import Question from "@/components/Question";
import Timer from "@/components/Timer";
import TitleText from "@/components/TitleText";
import { TextInput, View } from "react-native";

export default function Play() {
  return (
    <View className="bg-background justify-between h-full">
      <View className="pt-20 gap-3 items-center">
        <Timer />
        <TitleText text="0/20" className="!text-[#a9f99e] text-xl" />
      </View>
      <View className="h-60 justify-center bg-[url(https://www.matiks.in/assets/assets/images/questionBackground.f3f5ffae083be1d7b322a2ca5f2524b9.png)] gap-5 items-center">
        <Question />
      </View>
      <View className="justify-center gap-5 items-center">
        <View className="justify-center gap-2 items-center">
          <TitleText
            text="TYPE OUT YOUR ANSWER"
            className="opacity-60 font-[Montserrat-Regular] text-[8px]"
          />
          <TextInput
            className="p-2 text-center font-[Montserrat-Regular] text-white text-xl bg-[#3a3a3a] border-none w-56 rounded-lg"
            placeholder="Enter Answer"
            placeholderTextColor="#777"
            keyboardType="numeric"
          />
        </View>
        <Keyboard />
      </View>
    </View>
  );
}
