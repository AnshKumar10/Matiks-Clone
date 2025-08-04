import { Image } from "expo-image";

export default function Avatar({
  image = "https://ui.shadcn.com/favicon.ico",
}) {
  return <Image className="w-10 h-10 rounded-full" source={image} />;
}
