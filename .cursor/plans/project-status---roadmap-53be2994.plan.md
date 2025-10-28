<!-- 53be2994-0fb4-434a-8661-2cf95852a814 f8aa5b0b-d58d-44cc-9402-ec228f9d5db6 -->
# תוכנית עבודה - Positive Affirmation App

## מצב נוכחי - מה הושלם

### ✅ Sprint 1: Foundation (Week 1-2)

#### יום 1: Project Setup

- ✅ Expo + TypeScript initialization
- ✅ Dependencies installed (React Navigation, Supabase, expo-av, etc.)
- ✅ TypeScript strict mode configuration
- ✅ Path mapping (@/* aliases)
- ✅ Project structure created

#### יום 2-3: Core Infrastructure  

- ✅ `src/constants/colors.ts` - Color palette (mist, indigo, fog)
- ✅ `src/constants/spacing.ts` - Spacing, typography, borders
- ✅ `src/constants/api.ts` - API configuration
- ✅ `src/types/database.types.ts` - Supabase types (users, user_profile, affirmations, daily_sessions)
- ✅ `src/services/supabase.ts` - Supabase client setup
- ✅ `src/hooks/useAuth.ts` - Authentication hook (signIn, signUp, signOut)
- ✅ `src/hooks/useUserProfile.ts` - User profile management

#### יום 4-5: Navigation

- ✅ `src/navigation/AppNavigator.tsx` - Root navigator
- ✅ `src/navigation/OnboardingNavigator.tsx` - Onboarding flow
- ✅ `src/navigation/types.ts` - Navigation types
- ✅ `App.tsx` - Entry point

#### יום 6-7: Onboarding Screens

- ✅ `src/screens/OnboardingScreen/WelcomeScreen.tsx` - Welcome screen with "Get Started"
- ✅ `src/screens/OnboardingScreen/QuestionScreen.tsx` - 4-question onboarding flow
- Q1: Life areas (Career, Relationships, Health, Confidence, Creativity)
- Q2: Goals (text input)
- Q3: Challenges (text input)
- Q4: Tone preference (Calm, Energetic, Empowering)
- ✅ `src/screens/OnboardingScreen/VoiceSetupScreen.tsx` - Voice recording setup (skippable)
- ✅ `src/screens/HomeScreen/HomeScreen.tsx` - Home screen placeholder
- ✅ `src/screens/ProfileScreen/ProfileScreen.tsx` - Profile screen placeholder
- ✅ `src/screens/PlayerScreen/PlayerScreen.tsx` - Player screen placeholder

---

## מה חסר - לביצוע

### 🔧 Phase 1: Complete MVP Foundation

#### 1. Environment Setup

**קבצים:** `.env`, `.env.example`

- [ ] Create `.env` file with Supabase credentials
- [ ] Add OpenRouter/OpenAI API key
- [ ] Add ElevenLabs API key (optional for MVP)
- [ ] Verify Supabase connection works

#### 2. Supabase Database Setup

**מיקום:** Supabase Dashboard

- [ ] Create `users` table with RLS policies
- [ ] Create `user_profile` table with RLS policies
- [ ] Create `affirmations` table with RLS policies
- [ ] Create `daily_sessions` table with RLS policies
- [ ] Test authentication flow
- [ ] Verify profile creation works

#### 3. Common Components

**תיקייה:** `src/components/common/`

- [ ] `Button.tsx` - Primary/secondary button with loading state
- [ ] `Card.tsx` - Glass-morphism card component
- [ ] `Input.tsx` - Text input with validation
- [ ] `LoadingSpinner.tsx` - Loading indicator
- [ ] `ErrorMessage.tsx` - Error display with retry

#### 4. AI Integration

**קבצים:** `src/services/openai.ts`, `src/hooks/useAffirmations.ts`

- [ ] Create OpenAI service with prompt engineering
- [ ] Implement affirmation generation based on user profile
- [ ] Add caching logic (24h cache)
- [ ] Create `useAffirmations` hook
- [ ] Test with different user profiles

#### 5. Home Screen - Daily Affirmations

**קובץ:** `src/screens/HomeScreen/HomeScreen.tsx`

- [ ] Fetch user's daily affirmations (3-5 cards)
- [ ] Display affirmation cards with:
- Text
- Category icon
- Play button
- Favorite icon
- [ ] "Generate New Set" button
- [ ] Loading/error states
- [ ] Empty state (first time user)

#### 6. Player Screen - Audio Playback

**קובץ:** `src/screens/PlayerScreen/PlayerScreen.tsx`

- [ ] Full-screen player UI
- [ ] Audio playback with expo-av
- [ ] Play/Pause controls
- [ ] Progress bar
- [ ] Next/Previous buttons
- [ ] Favorite toggle
- [ ] Background gradient animation

#### 7. Voice Integration (Optional for MVP)

**קובץ:** `src/services/elevenlabs.ts`

- [ ] ElevenLabs API integration
- [ ] Voice cloning from user recording
- [ ] Audio file storage in Supabase Storage
- [ ] Fallback to standard TTS

---

## 📋 Sprint 2: Core Experience (Week 3-4)

### Features to Build

1. **Affirmation Components**

- `src/components/features/affirmations/AffirmationCard.tsx`
- `src/components/features/affirmations/PlayerControls.tsx`
- `src/components/features/affirmations/FavoriteButton.tsx`

2. **Profile Management**

- Edit profile screen
- View/edit onboarding answers
- Voice preference settings

3. **Favorites System**

- Save/unsave affirmations
- Favorites screen
- Sort by category

---

## 📋 Sprint 3: Retention Features (Week 5-6)

### Features to Build

1. **Daily Streak**

- Track consecutive days
- Display streak counter
- Streak notifications

2. **Mood Tracking**

- Pre-session mood selector
- Post-session mood selector
- Mood history chart

3. **Push Notifications**

- Daily reminder (customizable time)
- Streak reminders
- Setup expo-notifications

---

## 📋 Sprint 4: Monetization & Launch (Week 7-8)

### Features to Build

1. **Free vs Premium Tiers**

- Implement 3 affirmations/day limit (free)
- Paywall UI
- Subscription flow (RevenueCat or Stripe)

2. **Beta Testing**

- TestFlight setup (iOS)
- Internal testing (Android)
- Bug fixes

3. **Launch Preparation**

- App Store assets
- Google Play assets
- ASO optimization
- Submit for review

---

## 🎯 Next Immediate Steps

1. **Create `.env` file** with Supabase credentials
2. **Setup Supabase database** (tables + RLS)
3. **Build common components** (Button, Card, Input)
4. **Integrate OpenAI** for affirmation generation
5. **Complete Home Screen** with affirmation cards
6. **Build Player Screen** with audio playback

---

## 📊 Files Status Summary

### ✅ Completed

- Project setup & configuration
- Navigation structure
- Type definitions
- Authentication hooks
- Onboarding screens (UI complete)
- Constants (colors, spacing, API)

### 🔧 In Progress

- Supabase integration (client ready, DB not setup)
- Home screen (placeholder only)
- Player screen (placeholder only)

### ❌ Not Started

- Common UI components
- AI integration
- Audio playback
- Voice synthesis
- Favorites system
- Mood tracking
- Notifications
- Monetization

### To-dos

- [ ] Create .env file with Supabase, OpenAI, and ElevenLabs credentials
- [ ] Setup Supabase database tables (users, user_profile, affirmations, daily_sessions) with RLS policies
- [ ] Build common UI components (Button, Card, Input, LoadingSpinner, ErrorMessage)
- [ ] Create OpenAI service and useAffirmations hook with prompt engineering
- [ ] Complete Home Screen with affirmation cards, generate button, and loading states
- [ ] Build Player Screen with audio playback, controls, and progress bar
- [ ] Integrate ElevenLabs for voice synthesis (optional for MVP)