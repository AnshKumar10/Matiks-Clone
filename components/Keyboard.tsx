import TitleText from "@/components/TitleText";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, View } from "react-native";

export default function Keyboard() {
  const keypadItems = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    ".",
    "0",
    "backspace",
  ];

  const handlePress = (key: string) => {
    if (key === "backspace") {
      console.log("Backspace Pressed");
    } else {
      console.log(`Pressed ${key}`);
    }
  };

  return (
    <View className="items-center justify-center bg-[#292929] p-2">
      <View className="w-full flex-row justify-center flex-wrap gap-2">
        {keypadItems.map((item, index) => (
          <Pressable
            key={index}
            onPress={() => handlePress(item)}
            className="w-[31%] p-3 items-center justify-center rounded-md bg-[#3a3a3a]"
          >
            {item === "backspace" ? (
              <Ionicons name="backspace" size={24} color="white" />
            ) : (
              <TitleText
                text={item}
                className="text-white  font-medium text-[18px]"
              />
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}
