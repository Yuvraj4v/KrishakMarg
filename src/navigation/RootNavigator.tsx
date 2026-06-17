// src/navigation/RootNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import LanguageScreen from "../screens/LanguageScreen";
import LoginScreen from "../screens/LoginScreen";
import OtpScreen from "../screens/OtpScreen";
import ProfileSetupScreen from "../screens/ProfileSetupScreen";

import SchemesScreen from "../screens/SchemesScreen";
import ChatbotScreen from "../screens/ChatbotScreen";
import FAQScreen from "../screens/FAQScreen";

import Tabs from "./Tabs";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>

      {/* FIRST FLOW SCREENS */}
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Language" component={LanguageScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Otp" component={OtpScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />

      {/* EXTRA INDIVIDUAL SCREENS */}
      <Stack.Screen name="Schemes" component={SchemesScreen} />
      <Stack.Screen name="Chatbot" component={ChatbotScreen} />
      <Stack.Screen name="FAQ" component={FAQScreen} />  

      {/* MAIN APP (BOTTOM TABS) */}
      <Stack.Screen name="Tabs" component={Tabs} />

    </Stack.Navigator>
  );
}
