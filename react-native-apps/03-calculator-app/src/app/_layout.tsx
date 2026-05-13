import React, { useEffect } from "react";

import { globalStyles } from "@/shared/styles/global.style";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform, View } from "react-native";

import * as NavigationBar from "expo-navigation-bar";
const isAndroid = Platform.OS === "android";

const RootLayout = () => {
  const [loaded] = useFonts({});

  if (!loaded) return null;

  useEffect(() => {
    if (isAndroid) {
      NavigationBar.setBackgroundColorAsync("black");
    }
  }, []);

  return (
    <View style={globalStyles.background}>
      <Slot />
      <StatusBar style="light" />
    </View>
  );
};

export default RootLayout;
