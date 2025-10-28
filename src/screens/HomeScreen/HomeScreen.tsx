import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
// import { useAuth } from "../../hooks/useAuth";
// import { useUserProfile } from "../../hooks/useUserProfile";
// import { useAffirmations } from "../../hooks/useAffirmations";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import ErrorMessage from "../../components/common/ErrorMessage";
// import AffirmationCard from "../../components/features/affirmations/AffirmationCard";

export default function HomeScreen() {
  const navigation = useNavigation();

  const handleGoToProfile = () => {
    navigation.navigate("Profile" as never);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Your Daily Affirmations</Text>
            <Text style={styles.subtitle}>Personalized just for you</Text>
          </View>

          <TouchableOpacity
            style={styles.profileButton}
            onPress={handleGoToProfile}
          >
            <Ionicons
              name="person-outline"
              size={24}
              color={colors.text.primary}
            />
          </TouchableOpacity>
        </View>

        <Card style={styles.emptyCard} variant="glass">
          <Ionicons
            name="sparkles-outline"
            size={48}
            color={colors.text.tertiary}
          />
          <Text style={styles.emptyTitle}>Welcome to Your App!</Text>
          <Text style={styles.emptySubtitle}>
            This is a working React Native app with Expo
          </Text>
          <Button
            title="Go to Profile"
            onPress={handleGoToProfile}
            style={styles.generateButton}
          />
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  profileButton: {
    padding: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
  },
  actionsContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  emptyCard: {
    marginHorizontal: spacing.lg,
    alignItems: "center",
    paddingVertical: spacing.xl,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.text.primary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: "center",
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  generateButton: {
    minWidth: 200,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  button: {
    minWidth: 200,
  },
});
