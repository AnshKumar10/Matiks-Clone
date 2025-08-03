import { Image } from "expo-image";
import { StyleSheet } from "react-native";

export default function Avatar({
  image = "https://picsum.photos/seed/696/3000/2000",
}) {
  return (
    <Image
      style={styles.image}
      source={image}
      contentFit="cover"
      transition={1000}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: 40,
    height: 40,
    borderRadius: "100%",
    backgroundColor: "#0553",
  },
});
