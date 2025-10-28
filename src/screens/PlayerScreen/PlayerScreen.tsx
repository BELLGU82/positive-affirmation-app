import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";

import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { useAuth } from "../../hooks/useAuth";
import { useAffirmations } from "../../hooks/useAffirmations";
import Button from "../../components/common/Button";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import ErrorMessage from "../../components/common/ErrorMessage";

export default function PlayerScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { affirmationId } = route.params as { affirmationId: string };

  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const { user } = useAuth();
  const { affirmations, toggleFavorite, incrementPlayCount } = useAffirmations({
    userId: user?.id || null,
    userProfile: null,
  });

  const affirmation = affirmations.find((a) => a.id === affirmationId);

  useEffect(() => {
    if (affirmation) {
      loadAudio();
    }

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [affirmation]);

  const loadAudio = async () => {
    try {
      setIsLoading(true);

      // For now, we'll use text-to-speech
      // In the future, this will use the voice_url from the affirmation
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" }, // Placeholder
        { shouldPlay: false }
      );

      setSound(newSound);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          setPosition(status.positionMillis || 0);
          setDuration(status.durationMillis || 0);
          setIsPlaying(status.isPlaying || false);
        }
      });
    } catch (error) {
      console.error("Failed to load audio:", error);
      Alert.alert("Error", "Failed to load audio");
    } finally {
      setIsLoading(false);
    }
  };

  const playPause = async () => {
    if (!sound) return;

    try {
      if (isPlaying) {
        await sound.pauseAsync();
      } else {
        await sound.playAsync();
        await incrementPlayCount(affirmationId);
      }
    } catch (error) {
      console.error("Playback error:", error);
    }
  };

  const handleFavorite = async () => {
    try {
      await toggleFavorite(affirmationId);
    } catch (error) {
      Alert.alert("Error", "Failed to update favorite status");
    }
  };

  const goBack = () => {
    if (sound) {
      sound.stopAsync();
    }
    navigation.goBack();
  };

  if (!affirmation) {
    return (
      <ErrorMessage
        message="Affirmation not found"
        onRetry={goBack}
        retryText="Go Back"
      />
    );
  }

  if (isLoading) {
    return <LoadingSpinner text="Loading audio..." />;
  }

  const progress = duration > 0 ? position / duration : 0;

  return (
    <LinearGradient
      colors={[colors.primary + "20", colors.background.primary]}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavorite}
        >
          <Ionicons
            name={affirmation.favorited ? "heart" : "heart-outline"}
            size={24}
            color={affirmation.favorited ? "#e91e63" : colors.text.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>{affirmation.text}</Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${progress * 100}%` }]}
            />
          </View>
          <Text style={styles.timeText}>
            {Math.floor(position / 1000)}:
            {String(Math.floor((position % 60000) / 1000)).padStart(2, "0")}
          </Text>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton}>
            <Ionicons
              name="play-skip-back"
              size={32}
              color={colors.text.secondary}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.playButton} onPress={playPause}>
            <Ionicons
              name={isPlaying ? "pause" : "play"}
              size={48}
              color={colors.text.white}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Ionicons
              name="play-skip-forward"
              size={32}
              color={colors.text.secondary}
            />
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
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
  backButton: {
    padding: spacing.sm,
  },
  favoriteButton: {
    padding: spacing.sm,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  textContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    shadowColor: colors.text.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  text: {
    fontSize: 24,
    fontWeight: "600",
    color: colors.text.primary,
    textAlign: "center",
    lineHeight: 36,
  },
  progressContainer: {
    width: "100%",
    marginBottom: spacing.xl,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  timeText: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: "center",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xl,
  },
  controlButton: {
    padding: spacing.md,
  },
  playButton: {
    backgroundColor: colors.primary,
    borderRadius: 50,
    padding: spacing.lg,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
