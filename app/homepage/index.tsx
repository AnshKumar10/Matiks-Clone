import DailyChallengeCard from "@/components/DailyChallengeCard";
import MathDuelsChallengeCard from "@/components/MathDuelsChallengeCard";
import TitleText from "@/components/TitleText";
import { Image } from "expo-image";
import { ScrollView, StyleSheet, View } from "react-native";

const puzzles = [
  {
    icon: "play",
    title: "Quick Duels",
    subheading: "Math duel",
    tags: ["Speed Matters", "PvP", "Rated"],
  },
  {
    icon: "lock",
    title: "Fast Fingers",
    subheading: "Fastest Fingers First",
    tags: ["Speed Matters", "PvP", "Rated"],
  },
  {
    icon: "lock",
    title: "Ability Duels",
    subheading: "Basic Maths beyond DMAS",
    tags: ["LCM, HCF", "Prime Factor", "Sum of Squares"],
  },
  {
    icon: "lock",
    title: "Group Play",
    subheading: "Play with group of mathletes",
    tags: ["Speed Matters", "Group PvP"],
  },
];

export default function Arena() {
  return (
    <ScrollView style={styles.container}>
      <Image
        style={{
          height: 90,
        }}
        source={require("@/assets/images/banner-image.png")}
      />
      <View
        style={{
          margin: 10,
        }}
      >
        <TitleText />
        <DailyChallengeCard />
      </View>
      <View
        style={{
          margin: 10,
        }}
      >
        <TitleText text="EXPLORE MATH DUELS" />
        {puzzles.map((puzzle) => {
          return (
            <MathDuelsChallengeCard
              key={puzzle.title}
              title={puzzle.title}
              subheading={puzzle.subheading}
              tags={puzzle.tags}
            />
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    backgroundColor: "#1e1e1e",
    fontFamily: "Inter-Regular",
  },
});
