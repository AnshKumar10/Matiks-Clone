import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable } from "react-native";
import TitleText from "./TitleText";

export default function Badge({ icon = "bonfire-sharp", count = "0 XP" }) {
  return (
    <Pressable className="flex-row items-center py-2.5 justify-center px-3.5 min-w-[60px] bg-[#292929] border border-gray-500 rounded-full space-x-2.5">
      <Ionicons name={icon} size={16} color="#e7bca3" />
      <TitleText className="text-xs text-white" text={count} />
    </Pressable>
  );
}
