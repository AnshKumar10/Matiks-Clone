import InstructionsCard from "@/components/InstructionsCard";
import PressableButton from "@/components/PressableButton";
import TitleText from "@/components/TitleText";
import { navigate } from "expo-router/build/global-state/routing";
import React, { useEffect, useRef, useState } from "react";
import { Pressable, View } from "react-native";

const instructions = [
  {
    title: "Open to All",
    description: "All mathletes irrespective of their rating can take part.",
    image:
      "https://www.matiks.in/assets/assets/images/dc/open_to_all.54e75879dcba6336ab972ff0ff66c9c8.png",
  },
  {
    title: "20 Questions",
    description: "Set of 20 questions ranging from easy to medium difficulty.",
    image:
      "https://www.matiks.in/assets/assets/images/dc/no_of_questions.97a618a665ff9d32357c9352d9f67ee4.png",
  },
  {
    title: "Correct Answer Only",
    description: "Each correct answer takes you to the next question.",
    image:
      "https://www.matiks.in/assets/assets/images/dc/correct.38063647acd0278a3d4e70ec53d8f3ac.png",
  },
  {
    title: "Fast As Possible",
    description:
      "Solve all 20 questions as quickly as possible to top the leaderboard.",
    image:
      "https://www.matiks.in/assets/assets/images/dc/fast_as_possible.3983070095174b8ef638e7a29d9b5501.png",
  },
];

export default function Instructions() {
  const [timer, setTimer] = useState(5);
  const [isTimerStarted, setIsTimerStarted] = useState(false);
  const intervalRef = useRef<number>(undefined);

  const handleStartChallenge = () => {
    setIsTimerStarted(true);

    intervalRef.current = setInterval(() => {
      setTimer((prevTimer) => prevTimer - 1);
    }, 1000);
  };

  useEffect(() => {
    if (timer === 0) navigate("/daily-challenges/play");
  }, [timer]);

  const handleStopChallenge = () => {
    setIsTimerStarted(false);
    clearInterval(intervalRef.current);
    setTimer(5);
  };

  return (
    <View className="bg-background h-full justify-between px-5">
      <View>
        <View className="flex-row gap-4 items-center my-5">
          <PressableButton
            onPress={() => navigate("/homepage")}
            isPressable={true}
            icon="arrow-back"
            color="#bababa"
          />
          <TitleText
            className="text-white text-[17px] font-normal"
            text="OPEN #336"
          />
        </View>
        <View className="gap-4">
          {instructions.map((instruction) => (
            <View key={instruction.title}>
              <InstructionsCard
                title={instruction.title}
                details={instruction.description}
                image={instruction.image}
              />
            </View>
          ))}
        </View>
      </View>
      {isTimerStarted ? (
        <View className="justify-center items-center gap-5 mb-10">
          <TitleText className="text-white" text={`Starting in ${timer}`} />
          <Pressable onPress={handleStopChallenge}>
            <TitleText
              className="text-base text-[#a9f99e]"
              text="Leave Challenge"
            />
          </Pressable>
        </View>
      ) : (
        <Pressable
          onPress={handleStartChallenge}
          className="p-3 mb-10 border flex-end text-center bg-[#a9f99e] rounded-[20px]"
        >
          <TitleText
            className="text-[14px] text-center !text-[#242424]"
            text="Start Challenge"
          />
        </Pressable>
      )}
    </View>
  );
}
