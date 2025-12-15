import TitleText from "@/components/TitleText";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { View } from "react-native";

export default function Timer({ isOnlineDuel = false }) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setElapsedSeconds((previousSeconds) => previousSeconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}`;
  };

  return (
    <View className="flex-row gap-2 justify-center items-center">
      <Ionicons
        className={isOnlineDuel ? "text-[#00d9ff]" : "text-white"}
        name="stopwatch"
        size={16}
      />
      <TitleText
        className={`${isOnlineDuel ? "text-[#00d9ff] text-xs" : "text-white text-base"}`}
        text={formatTime(elapsedSeconds)}
      />
    </View>
  );
}
