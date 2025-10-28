import React from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "./src/constants/colors";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Positive Affirmation App</Text>
      <Text style={styles.subtitle}>Your personal AI affirmation coach</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text.primary,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text.secondary,
    textAlign: "center",
  },
});
