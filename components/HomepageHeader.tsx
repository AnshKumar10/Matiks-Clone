import Avatar from "@/components/Avatar";
import Badge from "@/components/Badge";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";

export default function HomepageHeader() {
  return (
    <View className="flex-row justify-between items-center px-4 py-4">
      <Avatar />
      <View className="flex-row items-center space-x-2.5">
        <Badge count="0" />
        <Badge icon="infinite" />
        <View className="border border-white p-2 rounded-full justify-center items-center">
          <Ionicons name="notifications" size={16} color="white" />
        </View>
      </View>
    </View>
  );
}
