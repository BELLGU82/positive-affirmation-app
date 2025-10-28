import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../constants/colors";
import { spacing } from "../../../constants/spacing";

interface FavoriteButtonProps {
  isFavorited: boolean;
  onToggle: () => void;
  size?: "small" | "medium" | "large";
}

export default function FavoriteButton({
  isFavorited,
  onToggle,
  size = "medium",
}: FavoriteButtonProps) {
  const getSize = () => {
    switch (size) {
      case "small":
        return 20;
      case "medium":
        return 24;
      case "large":
        return 28;
      default:
        return 24;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.button, styles[size]]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <Ionicons
        name={isFavorited ? "heart" : "heart-outline"}
        size={getSize()}
        color={isFavorited ? "#e91e63" : colors.text.secondary}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: spacing.sm,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  small: {
    padding: spacing.xs,
  },
  medium: {
    padding: spacing.sm,
  },
  large: {
    padding: spacing.md,
  },
});
