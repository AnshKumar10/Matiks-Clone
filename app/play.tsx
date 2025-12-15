import Avatar from "@/components/Avatar";
import Keyboard from "@/components/Keyboard";
import Question from "@/components/Question";
import Timer from "@/components/Timer";
import TitleText from "@/components/TitleText";
import { useGlobalSearchParams } from "expo-router";
import { TextInput, View } from "react-native";

const PlayerInfo = ({
  name = "",
  score = "",
  avatarBorderColor = "",
  isOpponent = false,
}) => (
  <View className={`${isOpponent ? "items-end" : "items-start"} p-2`}>
    <View
      className={`${isOpponent ? "flex-row-reverse" : "flex-row"} gap-1 items-center`}
    >
      <View className={`border rounded-lg p-1 ${avatarBorderColor}`}>
        <Avatar />
      </View>
      <View className="ml-2">
        <TitleText text={name} className="text-white text-xs" />
        <TitleText text={score} className="text-[#cfcfcf] text-[10px]" />
      </View>
    </View>
    <View className="mt-2 w-4 px-6 py-1 bg-[#292929] border items-center border-[#3a3a3a] rounded-md">
      <TitleText text="0" className="text-white text-center font-bold" />
    </View>
  </View>
);

export default function Play() {
  const params = useGlobalSearchParams();

  return (
    <View className="bg-background justify-between h-full">
      {params.mode === "online" ? (
        <View className="flex-row justify-between items-end px-4 py-1 rounded-2xl">
          <PlayerInfo
            name="You"
            score="983"
            avatarBorderColor="border-[#6fffb0]"
          />

          <View className="px-3 py-2 border border-[#2a2a2a] rounded-2xl">
            <Timer isOnlineDuel />
          </View>

          <PlayerInfo
            isOpponent={true}
            name="guest372"
            score="939"
            avatarBorderColor="border-[#ff80a6]"
          />
        </View>
      ) : (
        <View className="pt-20 gap-3 items-center">
          <Timer />
          <TitleText text="0/20" className="!text-[#a9f99e] text-xl" />
        </View>
      )}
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
