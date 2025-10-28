import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";

export default function VoiceSetupScreen() {
  const navigation = useNavigation();
  const [isRecording, setIsRecording] = useState(false);

  const handleRecord = () => {
    setIsRecording(true);
    // TODO: Implement voice recording
    Alert.alert("Voice Recording", "Voice recording feature coming soon!");
    setTimeout(() => setIsRecording(false), 2000);
  };

  const handleSkip = () => {
    navigation.navigate("Home" as never);
  };

  const handleContinue = () => {
    navigation.navigate("Home" as never);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Record Your Voice (Optional)</Text>
        <Text style={styles.subtitle}>
          Record 30 seconds of your voice to create personalized affirmations in
          your own voice
        </Text>

        <View style={styles.recordingContainer}>
          <TouchableOpacity
            style={[styles.recordButton, isRecording && styles.recordingButton]}
            onPress={handleRecord}
            disabled={isRecording}
          >
            <Text style={styles.recordButtonText}>
              {isRecording ? "Recording..." : "Start Recording"}
            </Text>
          </TouchableOpacity>

          {isRecording && (
            <Text style={styles.recordingText}>
              Speak clearly for 30 seconds
            </Text>
          )}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>Skip for Now</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: colors.text.primary,
    textAlign: "center",
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  recordingContainer: {
    alignItems: "center",
    gap: spacing.md,
  },
  recordButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: 50,
    minWidth: 200,
  },
  recordingButton: {
    backgroundColor: colors.error,
  },
  recordButtonText: {
    color: colors.text.white,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  recordingText: {
    color: colors.text.secondary,
    fontSize: 14,
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  skipButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  skipButtonText: {
    color: colors.text.secondary,
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  continueButton: {
    flex: 2,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 12,
  },
  continueButtonText: {
    color: colors.text.white,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
