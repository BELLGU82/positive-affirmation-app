import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { useUserProfile } from "../../hooks/useUserProfile";
import { useAuth } from "../../hooks/useAuth";

const questions = {
  Question1: {
    title: "What areas of your life do you want to focus on?",
    type: "multi-select",
    options: ["Career", "Relationships", "Health", "Confidence", "Creativity"],
  },
  Question2: {
    title: "What are your main goals right now?",
    type: "text",
    placeholder: "Tell us about your goals...",
  },
  Question3: {
    title: "What challenges are you facing?",
    type: "text",
    placeholder: "Share what you're working through...",
  },
  Question4: {
    title: "Preferred tone for affirmations?",
    type: "single-select",
    options: [
      "Calm & Soothing",
      "Energetic & Motivating",
      "Empowering & Direct",
    ],
  },
};

export default function QuestionScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [textInput, setTextInput] = useState("");
  const [saving, setSaving] = useState(false);

  const { user } = useAuth();
  const { profile, createProfile, updateProfile } = useUserProfile(
    user?.id || null
  );

  const questionKey = route.name as keyof typeof questions;
  const question = questions[questionKey];

  const handleNext = async () => {
    if (!user) {
      Alert.alert("Error", "Please sign in to continue");
      return;
    }

    setSaving(true);

    try {
      const answer = question.type === "text" ? textInput : selectedOptions;

      // Prepare profile data based on question
      let profileData: any = {};

      switch (questionKey) {
        case "Question1":
          profileData.life_areas = answer;
          break;
        case "Question2":
          profileData.goals = [answer];
          break;
        case "Question3":
          profileData.challenges = [answer];
          break;
        case "Question4":
          profileData.tone_preference = answer[0];
          break;
      }

      // Save to database
      if (profile) {
        await updateProfile(profileData);
      } else {
        await createProfile({
          user_id: user.id,
          ...profileData,
        });
      }

      // Navigate to next screen
      if (questionKey === "Question4") {
        navigation.navigate("VoiceSetup" as never);
      } else {
        const nextQuestion =
          `Question${parseInt(questionKey.slice(-1)) + 1}` as keyof typeof questions;
        navigation.navigate(nextQuestion as never);
      }
    } catch (error) {
      console.error("Failed to save answer:", error);
      Alert.alert("Error", "Failed to save your answer. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleSkip = () => {
    navigation.navigate("VoiceSetup" as never);
  };

  const toggleOption = (option: string) => {
    if (question.type === "multi-select") {
      setSelectedOptions((prev) =>
        prev.includes(option)
          ? prev.filter((o) => o !== option)
          : [...prev, option]
      );
    } else {
      setSelectedOptions([option]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{question.title}</Text>

        {question.type === "text" ? (
          <TextInput
            style={styles.textInput}
            placeholder={question.placeholder}
            value={textInput}
            onChangeText={setTextInput}
            multiline
            numberOfLines={4}
          />
        ) : (
          <View style={styles.optionsContainer}>
            {question.options?.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.option,
                  selectedOptions.includes(option) && styles.selectedOption,
                ]}
                onPress={() => toggleOption(option)}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedOptions.includes(option) &&
                      styles.selectedOptionText,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        {questionKey !== "Question1" && (
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[
            styles.nextButton,
            (!textInput && question.type === "text") ||
              (selectedOptions.length === 0 &&
                question.type !== "text" &&
                styles.disabledButton),
            saving && styles.disabledButton,
          ]}
          onPress={handleNext}
          disabled={
            (!textInput && question.type === "text") ||
            (selectedOptions.length === 0 && question.type !== "text") ||
            saving
          }
        >
          <Text style={styles.nextButtonText}>
            {saving ? "Saving..." : "Next"}
          </Text>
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
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: colors.text.primary,
    textAlign: "center",
    marginBottom: spacing.xl,
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    fontSize: 16,
    color: colors.text.primary,
    backgroundColor: colors.background.secondary,
    textAlignVertical: "top",
  },
  optionsContainer: {
    gap: spacing.md,
  },
  option: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.md,
    backgroundColor: colors.background.secondary,
  },
  selectedOption: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + "20",
  },
  optionText: {
    fontSize: 16,
    color: colors.text.primary,
    textAlign: "center",
  },
  selectedOptionText: {
    color: colors.primary,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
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
  nextButton: {
    flex: 2,
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 12,
  },
  disabledButton: {
    backgroundColor: colors.text.secondary,
  },
  nextButtonText: {
    color: colors.text.white,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
