import { useState, useEffect, useCallback } from "react";
import { supabase } from "../services/supabase";
import {
  generateAffirmations,
  getCachedAffirmations,
  setCachedAffirmations,
  createCacheKey,
} from "../services/openai";
import type { Database } from "../types/database.types";

type Affirmation = Database["public"]["Tables"]["affirmations"]["Row"];
type UserProfile = Database["public"]["Tables"]["user_profile"]["Row"];

interface UseAffirmationsParams {
  userId: string | null;
  userProfile: UserProfile | null;
}

export function useAffirmations({
  userId,
  userProfile,
}: UseAffirmationsParams) {
  const [affirmations, setAffirmations] = useState<Affirmation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  // Fetch affirmations from database
  const fetchAffirmations = useCallback(async () => {
    if (!userId) return;

    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase
        .from("affirmations")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(10);

      if (error) throw error;
      setAffirmations(data || []);
    } catch (err) {
      console.error("Failed to fetch affirmations:", err);
      setError(
        err instanceof Error ? err.message : "Failed to fetch affirmations"
      );
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Generate new affirmations
  const generateNewAffirmations = useCallback(
    async (category?: string) => {
      if (!userId || !userProfile) {
        setError("User profile required to generate affirmations");
        return;
      }

      setGenerating(true);
      setError(null);

      try {
        // Check cache first
        const cacheKey = createCacheKey(userProfile, category);
        const cachedAffirmations = getCachedAffirmations(cacheKey);

        let affirmationTexts: string[];

        if (cachedAffirmations) {
          console.log("Using cached affirmations");
          affirmationTexts = cachedAffirmations;
        } else {
          console.log("Generating new affirmations");
          affirmationTexts = await generateAffirmations({
            userProfile,
            count: 5,
            category,
          });

          // Cache the results
          setCachedAffirmations(cacheKey, affirmationTexts);
        }

        // Save to database
        const newAffirmations = affirmationTexts.map((text) => ({
          user_id: userId,
          text,
          generated_by: "ai",
          category: category || null,
          favorited: false,
          plays_count: 0,
        }));

        const { data, error } = await supabase
          .from("affirmations")
          .insert(newAffirmations)
          .select();

        if (error) throw error;

        // Update local state
        setAffirmations((prev) => [...(data || []), ...prev]);

        return data;
      } catch (err) {
        console.error("Failed to generate affirmations:", err);
        setError(
          err instanceof Error ? err.message : "Failed to generate affirmations"
        );
        throw err;
      } finally {
        setGenerating(false);
      }
    },
    [userId, userProfile]
  );

  // Toggle favorite status
  const toggleFavorite = useCallback(
    async (affirmationId: string) => {
      if (!userId) return;

      try {
        const affirmation = affirmations.find((a) => a.id === affirmationId);
        if (!affirmation) return;

        const { error } = await supabase
          .from("affirmations")
          .update({ favorited: !affirmation.favorited })
          .eq("id", affirmationId);

        if (error) throw error;

        // Update local state
        setAffirmations((prev) =>
          prev.map((a) =>
            a.id === affirmationId ? { ...a, favorited: !a.favorited } : a
          )
        );
      } catch (err) {
        console.error("Failed to toggle favorite:", err);
        setError(
          err instanceof Error ? err.message : "Failed to update favorite"
        );
      }
    },
    [userId, affirmations]
  );

  // Increment play count
  const incrementPlayCount = useCallback(
    async (affirmationId: string) => {
      if (!userId) return;

      try {
        const affirmation = affirmations.find((a) => a.id === affirmationId);
        if (!affirmation) return;

        const { error } = await supabase
          .from("affirmations")
          .update({ plays_count: affirmation.plays_count + 1 })
          .eq("id", affirmationId);

        if (error) throw error;

        // Update local state
        setAffirmations((prev) =>
          prev.map((a) =>
            a.id === affirmationId
              ? { ...a, plays_count: a.plays_count + 1 }
              : a
          )
        );
      } catch (err) {
        console.error("Failed to increment play count:", err);
      }
    },
    [userId, affirmations]
  );

  // Delete affirmation
  const deleteAffirmation = useCallback(
    async (affirmationId: string) => {
      if (!userId) return;

      try {
        const { error } = await supabase
          .from("affirmations")
          .delete()
          .eq("id", affirmationId);

        if (error) throw error;

        // Update local state
        setAffirmations((prev) => prev.filter((a) => a.id !== affirmationId));
      } catch (err) {
        console.error("Failed to delete affirmation:", err);
        setError(
          err instanceof Error ? err.message : "Failed to delete affirmation"
        );
      }
    },
    [userId]
  );

  // Load affirmations on mount
  useEffect(() => {
    fetchAffirmations();
  }, [fetchAffirmations]);

  return {
    affirmations,
    loading,
    error,
    generating,
    generateNewAffirmations,
    toggleFavorite,
    incrementPlayCount,
    deleteAffirmation,
    refetch: fetchAffirmations,
  };
}
