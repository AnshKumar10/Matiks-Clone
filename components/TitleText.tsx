import { Text } from "react-native";

export default function TitleText({
  text = "DAILY CHALLENGES",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <Text className={`font-[Montserrat-Semibold] ${className}`}>{text}</Text>
  );
}
