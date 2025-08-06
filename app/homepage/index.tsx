import DailyChallengeCard from "@/components/DailyChallengeCard";
import MathDuelsChallengeCard from "@/components/MathDuelsChallengeCard";
import TitleText from "@/components/TitleText";
import { Image } from "expo-image";
import { ScrollView, View } from "react-native";

const puzzles = [
  {
    title: "ONLINE DUELS",
    subheading: "Math duel",
    route: "/online-duels/instructions",
    tags: ["Speed Matters", "PvP", "Rated"],
  },
  {
    title: "FAST FINGERS",
    subheading: "Fastest Fingers First",
    route: "",
    tags: ["Speed Matters", "PvP", "Rated"],
  },
  {
    title: "ABILITY DUELS",
    subheading: "Basic Maths beyond DMAS",
    route: "",
    tags: ["LCM, HCF", "Prime Factor", "Sum of Squares"],
  },
  {
    title: "GROUP PLAY",
    subheading: "Play with group of mathletes",
    route: "",
    tags: ["Speed Matters", "Group PvP"],
  },
];

const dailyChallenges = [
  {
    icon: "extension-puzzle",
    title: "DAILY PUZZLE",
    date: "Sunday, Aug 3",
    route: "",
  },
  {
    icon: "bulb-outline",
    title: "BRAIN TEASER",
    date: "Monday, Aug 4",
    route: "/daily-challenges/instructions",
  },
  {
    icon: "trophy-outline",
    title: "WEEKLY CHALLENGE",
    date: "Tuesday, Aug 5",
    route: "",
  },
];

export default function Arena() {
  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      className="flex-1 bg-[#1e1e1e]"
    >
      <Image
        className="h-[85px]"
        source={require("@/assets/images/banner-image.png")}
      />
      <View className="m-4">
        <TitleText className="text-white text-[10px] opacity-30 mb-2 mx-2" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {dailyChallenges.map((challenge) => (
            <DailyChallengeCard
              key={challenge.title}
              date={challenge.date}
              icon={challenge.icon}
              title={challenge.title}
              route={challenge.route}
            />
          ))}
        </ScrollView>
      </View>
      <View className="m-2.5">
        <TitleText
          text="EXPLORE MATH DUELS"
          className="text-white text-[10px] opacity-30 mb-2 mx-2"
        />
        {puzzles.map((puzzle) => (
          <MathDuelsChallengeCard
            key={puzzle.title}
            title={puzzle.title}
            subheading={puzzle.subheading}
            tags={puzzle.tags}
            route={puzzle.route}
          />
        ))}
      </View>
    </ScrollView>
  );
}
