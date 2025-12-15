import { Tabs } from "expo-router";
import React from "react";
import { Platform, SafeAreaView } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import HomepageHeader from "@/components/HomepageHeader";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Ionicons } from "@expo/vector-icons";

const tabs = [
  { name: "Arena", fileName: "index", icon: "flag" },
  { name: "Puzzle", fileName: "puzzle", icon: "extension-puzzle" },
  { name: "Compete", fileName: "compete", icon: "trophy" },
  { name: "Nets", fileName: "nets", icon: "barbell-sharp" },
  { name: "More", fileName: "more", icon: "menu-sharp" },
];

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <SafeAreaView className="flex-1 justify-center bg-background">
      <HomepageHeader />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarBackground: TabBarBackground,
          tabBarStyle: Platform.select({
            ios: {
              position: "absolute",
            },
            default: {
              backgroundColor: "#292929",
              border: "none",
              height: 60,
              flexDirection: "column",
            },
          }),
        }}
      >
        {tabs.map((tab) => (
          <Tabs.Screen
            key={tab.name}
            name={tab.fileName}
            options={{
              title: tab.name,
              tabBarIcon: ({ focused }) => (
                <Ionicons
                  name={tab.icon}
                  size={20}
                  color={
                    focused ? Colors[colorScheme ?? "light"].tint : "#818181"
                  }
                />
              ),
            }}
          />
        ))}
      </Tabs>
    </SafeAreaView>
  );
}
