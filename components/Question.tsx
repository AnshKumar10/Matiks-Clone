import TitleText from "@/components/TitleText";
import { View } from "react-native";

export default function Question() {
  return (
    <View>
      <TitleText text="654" className="text-2xl tracking-[8px]" />
      <TitleText text="+44" className="text-2xl tracking-[8px]" />
    </View>
  );
}
