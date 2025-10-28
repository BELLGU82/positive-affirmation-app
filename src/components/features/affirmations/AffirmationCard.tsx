import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Card from "../../common/Card";
import Button from "../../common/Button";
import { colors } from "../../../constants/colors";
import { spacing } from "../../../constants/spacing";
import type { Database } from "../../../types/database.types";

type Affirmation = Database["public"]["Tables"]["affirmations"]["Row"];

interface AffirmationCardProps {
  affirmation: Affirmation;
  onPlay: (id: string) => void;
  onFavorite: (id: string) => void;
  onDelete?: (id: string) => void;
  isPlaying?: boolean;
}

export default function AffirmationCard({
  affirmation,
  onPlay,
  onFavorite,
  onDelete,
  isPlaying = false,
}: AffirmationCardProps) {
  const getCategoryIcon = (category: string | null) => {
    switch (category?.toLowerCase()) {
      case "career":
        return "briefcase-outline";
      case "relationships":
        return "heart-outline";
      case "health":
        return "fitness-outline";
      case "confidence":
        return "star-outline";
      case "creativity":
        return "color-palette-outline";
      default:
        return "sparkles-outline";
    }
  };

  const getCategoryColor = (category: string | null) => {
    switch (category?.toLowerCase()) {
      case "career":
        return colors.primary;
      case "relationships":
        return "#e91e63";
      case "health":
        return "#4caf50";
      case "confidence":
        return colors.secondary;
      case "creativity":
        return "#9c27b0";
      default:
        return colors.text.secondary;
    }
  };

  return (
    <Card style={styles.card} variant="glass">
      <View style={styles.header}>
        <View style={styles.categoryContainer}>
          <Ionicons
            name={getCategoryIcon(affirmation.category) as any}
            size={20}
            color={getCategoryColor(affirmation.category)}
          />
          {affirmation.category && (
            <Text style={styles.categoryText}>{affirmation.category}</Text>
          )}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => onFavorite(affirmation.id)}
          >
            <Ionicons
              name={affirmation.favorited ? "heart" : "heart-outline"}
              size={20}
              color={affirmation.favorited ? "#e91e63" : colors.text.secondary}
            />
          </TouchableOpacity>

          {onDelete && (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => onDelete(affirmation.id)}
            >
              <Ionicons name="trash-outline" size={18} color={colors.error} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <Text style={styles.text}>{affirmation.text}</Text>

      <View style={styles.footer}>
        <View style={styles.stats}>
          <Ionicons
            name="play-outline"
            size={16}
            color={colors.text.tertiary}
          />
          <Text style={styles.statsText}>{affirmation.plays_count}</Text>
        </View>

        <Button
          title={isPlaying ? "Playing..." : "Play"}
          onPress={() => onPlay(affirmation.id)}
          size="small"
          loading={isPlaying}
          style={styles.playButton}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  categoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text.secondary,
    textTransform: "capitalize",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  favoriteButton: {
    padding: spacing.sm,
  },
  deleteButton: {
    padding: spacing.sm,
  },
  text: {
    fontSize: 18,
    fontWeight: "500",
    color: colors.text.primary,
    lineHeight: 26,
    marginBottom: spacing.lg,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  statsText: {
    fontSize: 14,
    color: colors.text.tertiary,
  },
  playButton: {
    minWidth: 80,
  },
});
