import { API_CONFIG } from "../constants/api";
import type { Database } from "../types/database.types";

type UserProfile = Database["public"]["Tables"]["user_profile"]["Row"];
type Affirmation = Database["public"]["Tables"]["affirmations"]["Row"];

interface GenerateAffirmationsParams {
  userProfile: UserProfile;
  count?: number;
  category?: string;
}

interface OpenAIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export class OpenAIError extends Error {
  constructor(
    message: string,
    public status?: number
  ) {
    super(message);
    this.name = "OpenAIError";
  }
}

export async function generateAffirmations({
  userProfile,
  count = 5,
  category,
}: GenerateAffirmationsParams): Promise<string[]> {
  if (!API_CONFIG.OPENROUTER_API_KEY) {
    throw new OpenAIError("OpenRouter API key not configured");
  }

  const systemPrompt = `You are a personal affirmation coach. Generate ${count} personalized affirmations for a user based on their profile.

Guidelines:
- Make each affirmation personal and specific to their situation
- Use present tense, positive language
- Make them emotionally resonant and actionable
- Keep each affirmation between 20-200 characters
- Focus on mindset shifts and empowerment
- Avoid generic phrases like "I am worthy" - be specific to their goals/challenges

User Profile:
- Goals: ${userProfile.goals?.join(", ") || "Not specified"}
- Challenges: ${userProfile.challenges?.join(", ") || "Not specified"}
- Life Areas: ${userProfile.life_areas?.join(", ") || "Not specified"}
- Tone Preference: ${userProfile.tone_preference || "Not specified"}

${category ? `Focus Category: ${category}` : ""}

Return ONLY the affirmations, one per line, without numbering or bullet points.`;

  const messages: OpenAIMessage[] = [
    {
      role: "system",
      content: systemPrompt,
    },
    {
      role: "user",
      content: `Generate ${count} affirmations for me.`,
    },
  ];

  try {
    const response = await fetch(
      `${API_CONFIG.OPENROUTER_BASE_URL}/chat/completions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_CONFIG.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://positive-affirmation-app.com",
          "X-Title": "Positive Affirmation App",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages,
          max_tokens: 1000,
          temperature: 0.8,
          top_p: 0.9,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new OpenAIError(
        errorData.error?.message || `HTTP ${response.status}`,
        response.status
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new OpenAIError("No content received from OpenAI");
    }

    // Parse affirmations from response
    const affirmations = content
      .split("\n")
      .map((line: string) => line.trim())
      .filter((line: string) => line.length > 0 && !line.match(/^\d+\./))
      .slice(0, count);

    if (affirmations.length === 0) {
      throw new OpenAIError("No valid affirmations generated");
    }

    return affirmations;
  } catch (error) {
    if (error instanceof OpenAIError) {
      throw error;
    }

    console.error("OpenAI API error:", error);
    throw new OpenAIError(
      error instanceof Error ? error.message : "Failed to generate affirmations"
    );
  }
}

export async function generateSingleAffirmation(
  userProfile: UserProfile,
  category?: string
): Promise<string> {
  const affirmations = await generateAffirmations({
    userProfile,
    count: 1,
    category,
  });

  return affirmations[0];
}

// Cache for affirmations (24h cache as per config)
const affirmationCache = new Map<
  string,
  { affirmations: string[]; timestamp: number }
>();

export function getCachedAffirmations(cacheKey: string): string[] | null {
  const cached = affirmationCache.get(cacheKey);
  if (!cached) return null;

  const now = Date.now();
  const cacheExpiry = 24 * 60 * 60 * 1000; // 24 hours

  if (now - cached.timestamp > cacheExpiry) {
    affirmationCache.delete(cacheKey);
    return null;
  }

  return cached.affirmations;
}

export function setCachedAffirmations(
  cacheKey: string,
  affirmations: string[]
): void {
  affirmationCache.set(cacheKey, {
    affirmations,
    timestamp: Date.now(),
  });
}

export function createCacheKey(
  userProfile: UserProfile,
  category?: string
): string {
  const profileHash = JSON.stringify({
    goals: userProfile.goals,
    challenges: userProfile.challenges,
    life_areas: userProfile.life_areas,
    tone_preference: userProfile.tone_preference,
    category,
  });

  return `affirmations_${btoa(profileHash).slice(0, 16)}`;
}
