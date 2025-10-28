import React from "react";
import { View, StyleSheet } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";

interface CardProps {
  children: React.ReactNode;
  style?: any;
  variant?: "default" | "glass" | "elevated";
  padding?: "small" | "medium" | "large";
}

export default function Card({
  children,
  style,
  variant = "default",
  padding = "medium",
}: CardProps) {
  const getCardStyle = () => {
    const baseStyle = [styles.card, styles[padding]];

    switch (variant) {
      case "glass":
        return [...baseStyle, styles.glass];
      case "elevated":
        return [...baseStyle, styles.elevated];
      default:
        return [...baseStyle, styles.default];
    }
  };

  return <View style={[...getCardStyle(), style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    backgroundColor: colors.background.primary,
  },
  small: {
    padding: spacing.md,
  },
  medium: {
    padding: spacing.lg,
  },
  large: {
    padding: spacing.xl,
  },
  default: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  glass: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    shadowColor: colors.text.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  elevated: {
    shadowColor: colors.text.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
});
