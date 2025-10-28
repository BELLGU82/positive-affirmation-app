// API configuration
export const API_CONFIG = {
  // Supabase
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
  SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  
  // OpenAI (via OpenRouter)
  OPENROUTER_API_KEY: process.env.EXPO_PUBLIC_OPENROUTER_API_KEY || '',
  OPENROUTER_BASE_URL: 'https://openrouter.ai/api/v1',
  
  // ElevenLabs
  ELEVENLABS_API_KEY: process.env.EXPO_PUBLIC_ELEVENLABS_API_KEY || '',
  ELEVENLABS_BASE_URL: 'https://api.elevenlabs.io/v1',
  
  // App Configuration
  APP_ENV: process.env.EXPO_PUBLIC_APP_ENV || 'development',
} as const

// App configuration
export const APP_CONFIG = {
  // Onboarding
  MIN_ONBOARDING_QUESTIONS: 2,
  MAX_ONBOARDING_QUESTIONS: 4,
  
  // Affirmations
  DAILY_AFFIRMATIONS_LIMIT_FREE: 3,
  DAILY_AFFIRMATIONS_LIMIT_PREMIUM: -1, // unlimited
  
  // Voice
  VOICE_RECORDING_DURATION_SECONDS: 30,
  VOICE_CLONE_MIN_SAMPLES: 3,
  
  // Caching
  AFFIRMATIONS_CACHE_HOURS: 24,
  USER_PROFILE_CACHE_HOURS: 1,
  
  // Notifications
  DAILY_REMINDER_DEFAULT_HOUR: 8,
  MAX_NOTIFICATIONS_PER_DAY: 1,
} as const

// Validation rules
export const VALIDATION_RULES = {
  // User profile
  MIN_GOALS_LENGTH: 10,
  MAX_GOALS_LENGTH: 500,
  MIN_CHALLENGES_LENGTH: 10,
  MAX_CHALLENGES_LENGTH: 500,
  
  // Affirmations
  MIN_AFFIRMATION_LENGTH: 20,
  MAX_AFFIRMATION_LENGTH: 200,
  
  // Voice
  MIN_RECORDING_DURATION_SECONDS: 10,
  MAX_RECORDING_DURATION_SECONDS: 60,
} as const

export type ApiConfigKey = keyof typeof API_CONFIG
export type AppConfigKey = keyof typeof APP_CONFIG
export type ValidationRuleKey = keyof typeof VALIDATION_RULES
