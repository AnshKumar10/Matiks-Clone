import {
  Inter_400Regular,
  Inter_600SemiBold,
  useFonts,
} from "@expo-google-fonts/inter";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function HomeScreen() {
  const [loaded, error] = useFonts({
    "Inter-Black": Inter_600SemiBold,
    "Inter-Regular": Inter_400Regular,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("@/assets/images/logo.png")}
      />
      <Text style={styles.title}>MATIKS</Text>
      <Text style={styles.subheading}>YOUR MIND, YOUR ARENA</Text>
      <Pressable style={styles.cta}>
        <Text style={styles.ctaText}>GET STARTED &rarr;</Text>
      </Pressable>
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
