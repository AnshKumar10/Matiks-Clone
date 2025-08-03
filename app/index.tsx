import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("@/assets/images/logo.png")}
      />
      <Text style={styles.title}>MATIKS</Text>
      <Text style={styles.subheading}>YOUR MIND, YOUR ARENA</Text>
      <Link href="/homepage" push>
        <Pressable style={styles.cta}>
          <Text style={styles.ctaText}>GET STARTED &rarr;</Text>
        </Pressable>
      </Link>
      <Pressable>
        <Text style={styles.secondaryButton}> ALREADY A USER? LOGIN</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    backgroundColor: "#1e1e1e",
    display: "flex",
    justifyContent: "center",
  },
  image: {
    alignSelf: "center",
  },
  title: {
    color: "#fff",
    fontSize: 18,
    letterSpacing: 4,
    margin: 14,
    fontFamily: "Inter-Black",
    textAlign: "center",
  },
  subheading: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Inter-Regular",
    letterSpacing: 2,
    textAlign: "center",
  },
  cta: {
    borderRadius: 8,
    borderColor: "#7ad4b9",
    borderTopWidth: 1,
    borderBottomWidth: 5,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    width: "100%",
    padding: 18,
    margin: 40,
  },
  ctaText: {
    fontSize: 11,
    fontFamily: "Inter-Regular",
    color: "#fff",
    textAlign: "center",
  },
  secondaryButton: {
    textAlign: "center",
    fontFamily: "Inter-Regular",
    color: "#808080",
    fontSize: 12,
  },
});
