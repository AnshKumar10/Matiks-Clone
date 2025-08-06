import TitleText from "@/components/TitleText";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, View } from "react-native";

export default function PressableButton({
  isPressable = true,
  icon = "play",
  text = "",
  color = "#a9f99d",
  className = "",
  textStyle = "",
  onPress = () => {},
}) {
  const [pressed, setPressed] = useState(false);

  const handlePressIn = () => {
    setPressed(true);
    onPress();
  };

  const baseClasses =
    "bg-[#292929] rounded-md border border-t border-l border-r border-[#3A3A3A] p-2";

  const pressedClass = pressed && isPressable ? "border-b-0" : "border-b-[5px]";

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={() => setPressed(false)}
      className={`${baseClasses} ${pressedClass} ${className}`}
    >
      <View className="flex-row justify-center items-center space-x-2">
        {icon && (
          <Ionicons
            name={!isPressable ? "lock-closed" : icon}
            size={18}
            color={!isPressable ? "#4c4e4b" : color}
          />
        )}
        {text && (
          <TitleText className={`text-[12px] ${textStyle}`} text={text} />
        )}
      </View>
    </Pressable>
  );
}
