import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import WelcomeScreen from "../screens/OnboardingScreen/WelcomeScreen";
import QuestionScreen from "../screens/OnboardingScreen/QuestionScreen";
import VoiceSetupScreen from "../screens/OnboardingScreen/VoiceSetupScreen";

import type { OnboardingStackParamList } from "./types";

const Stack = createStackNavigator<OnboardingStackParamList>();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Question1" component={QuestionScreen} />
      <Stack.Screen name="Question2" component={QuestionScreen} />
      <Stack.Screen name="Question3" component={QuestionScreen} />
      <Stack.Screen name="Question4" component={QuestionScreen} />
      <Stack.Screen name="VoiceSetup" component={VoiceSetupScreen} />
    </Stack.Navigator>
  );
}
