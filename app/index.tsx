import TitleText from "@/components/TitleText";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, Pressable, View } from "react-native";

export default function IndexScreen() {
  return (
    <View className="flex-1 justify-center bg-[#1e1e1e] px-4">
      <Image
        className="self-center"
        source={require("@/assets/images/logo.png")}
      />

      <TitleText
        className="text-white text-lg tracking-[4px] text-center my-3.5"
        text="MATIKS"
      />

      <TitleText
        className="text-white text-[12px] tracking-[3px] text-center"
        text="YOUR MIND, YOUR ARENA"
      />

      <Link href="/homepage" push>
        <Pressable className="border border-[#7ad4b9] border-t border-b-[5px] px-5 py-4 mx-auto rounded-md w-full mt-10 mb-4">
          <View className="flex flex-row justify-center align-center gap-3">
            <TitleText
              className="text-white text-[12px] text-center"
              text="GET STARTED"
            />
            <Ionicons name="arrow-forward" className="text-white" size={16} />
          </View>
        </Pressable>
      </Link>

      <Pressable>
        <TitleText
          className="text-center text-gray-400 text-sm"
          text="ALREADY A USER? LOGIN"
        />
      </Pressable>
    </View>
  );
}
