# Positive Affirmation App AI Personalized

**Version:** 1.0 MVP
**Date:** 27 אוקטובר 2025
**Status:** 🟢 Ready to Build
**Approach:** Vibe-Coding + Iterative Development
**Target Market:** 🌍 Global (English first)

---

## 🎯 Product Vision

### The Problem

**משתמשים רוצים affirmations מותאמות אישית, אבל כל האפליקציות הקיימות גנריות וחוזרות על עצמן.**

מביקורות משתמשים:

> "I wish this app could understand MY life, MY goals, and create affirmations that actually speak to ME. The generic ones don't stick."

**Pain Points מהשוק:**

- ✗ Affirmations גנריות שלא מרגישות אישיות
- ✗ תוכן חוזר ומשעמם אחרי שבועיים
- ✗ דורש עבודה ידנית רבה ליצור affirmations מותאמות
- ✗ טון שלא מתאים למטרות האישיות

### The Solution

**אפליקציית affirmations שמשתמשת ב-AI כדי ליצור תוכן מותאם אישית לחלוטין בהתבסס על:**

- רקע אישי, אתגרים ומטרות של המשתמש
- מצב רגשי ואירועי חיים נוכחיים
- קול מותאם (voice cloning אופציונלי)
- עדכון דינמי של תוכן לפי התקדמות

### Value Proposition

**"Your personal AI affirmation coach - affirmations that actually understand YOUR life and evolve with YOU."**

---

## 👥 Target Audience

### Primary Persona: "Sarah - The Overwhelmed Achiever"

**Demographics:**

- Age: 28-42
- Gender: Female (70% of market)
- Location: Global, English-speaking
- Income: $40K-$80K

**Psychographics:**

- מתמודדת עם חרדה או stress
- מחפשת כלים לשיפור mindset
- פתוחה לטכנולוגיה + צמיחה אישית
- משתמשת ב-meditation/wellness apps
- מאמינה ב-self-improvement

**Goals:**

- להרגיש יותר בטוחה בעצמה
- להתגבר על negative self-talk
- לבנות הרגלי חשיבה חיוביים

**Frustrations:**

- אפליקציות קיימות מרגישות "לא אמיתיות"
- קשה ליצור affirmations בעצמה
- לא רואה שינוי אמיתי

---

## 🛠️ Tech Stack - Vibe Coding Approach

### Frontend

**Framework:** React Native (או Flutter)
**Styling:** Tailwind CSS / NativeWind
**State Management:** Context API + custom hooks

**Why:** Cross-platform (iOS + Android), rich UI components, fast iteration

### Backend & Database

**Database:** Supabase

- PostgreSQL for user data, affirmations, preferences
- Real-time subscriptions for live updates
- Row Level Security for data protection

**Authentication:** Supabase Auth

- Email/password
- Social logins (Google, Apple)

**Storage:** Supabase Storage

- User-uploaded voice recordings
- Generated audio files

### AI & Voice

**AI Engine:** OpenAI GPT-4 (via OpenRouter)

- Affirmation generation
- Personalization engine
- Context-aware content

**Voice Synthesis:** ElevenLabs API

- Voice cloning from user recording
- Natural TTS for generated affirmations
- Multiple voice options

**Alternative (Budget):** [Play.ht](http://Play.ht) or Google Cloud TTS

### Development Tools

**Primary:** Cursor + Claude Sonnet 4

**Prototyping:** [v0.dev](http://v0.dev) for UI mockups

**Deployment:** Vercel (web) + Expo (mobile)

**Version Control:** GitHub

### Estimated Costs (MVP)

| Item                 | Cost/Month   |
| -------------------- | ------------ |
| Cursor Pro           | $20          |
| Supabase (Starter)   | $25          |
| OpenAI API           | $50-150      |
| ElevenLabs (Creator) | $22          |
| Vercel (Hobby)       | Free         |
| **Total**            | **$117-217** |

---

## 📊 Database Schema

### Tables

**users**

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  subscription_tier TEXT DEFAULT 'free',
  voice_preference TEXT,
  onboarding_completed BOOLEAN DEFAULT false
);
```

**user_profile**

```sql
CREATE TABLE user_profile (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  background TEXT, -- רקע אישי
  goals TEXT[], -- מטרות ראשיות
  challenges TEXT[], -- אתגרים
  life_areas TEXT[], -- תחומי חיים (career, relationships, health, etc.)
  tone_preference TEXT, -- calm/energetic/empowering
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**affirmations**

```sql
CREATE TABLE affirmations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  generated_by TEXT DEFAULT 'ai', -- 'ai' or 'user'
  voice_url TEXT, -- URL to audio file
  category TEXT,
  favorited BOOLEAN DEFAULT false,
  plays_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**daily_sessions**

```sql
CREATE TABLE daily_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  affirmations_played TEXT[], -- array של affirmation IDs
  duration_seconds INT,
  mood_before TEXT,
  mood_after TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🎨 Core Features - MVP (v1.0)

### Phase 1: Onboarding & Profile (Week 1-2)

**Feature 1.1: Welcome Flow**

- [ ] Splash screen עם value proposition
- [ ] 3-screen tutorial (swipeable)
- [ ] "Get Started" CTA

**Feature 1.2: Personalization Questionnaire**

- [ ] שאלה 1: "What areas of your life do you want to focus on?" (multi-select: Career, Relationships, Health, Confidence, Creativity)
- [ ] שאלה 2: "What are your main goals right now?" (text input with AI suggestions)
- [ ] שאלה 3: "What challenges are you facing?" (text input)
- [ ] שאלה 4: "Preferred tone for affirmations?" (select: Calm & Soothing, Energetic & Motivating, Empowering & Direct)
- [ ] אופציה לדלג אחרי שאלה 2 (minimal onboarding)

**Feature 1.3: Voice Setup (Optional)**

- [ ] "Record your voice" screen
- [ ] הקלטה של 30 שניות (prompt: "Read these 3 affirmations")
- [ ] preview של voice clone
- [ ] "Skip for now" option

**UI/UX Guidelines:**

- עיצוב מינימליסטי, צבעים רגועים (soft blues, warm beiges)
- Progress bar בראש המסך
- אנימציות עדינות
- כפתורים גדולים וברורים

---

### Phase 2: Daily Affirmations Experience (Week 3-4)

**Feature 2.1: Home Screen - "Your Daily Affirmations"**

- [ ] Card-based UI - 3-5 affirmations ליום
- [ ] כל כרטיס מציג:
  - טקסט ה-affirmation
  - קטגוריה/תחום (אייקון)
  - Play button
  - Favorite icon
- [ ] "Generate New Set" button
- [ ] "Morning Routine" / "Evening Reflection" mode toggle

**Feature 2.2: Affirmation Player**

- [ ] Full-screen player עם:
  - טקסט גדול וקריא
  - רקע מרגיע (gradient או תמונה)
  - Play/Pause button
  - Progress bar
  - "Next" button
- [ ] Background music (אופציונלי, 3-4 tracks)
- [ ] אוטו-פליי של כל ה-affirmations ברצף

**Feature 2.3: AI Affirmation Generation**

- [ ] Prompt engineering:

  ```
  You are a personal affirmation coach. Generate 5 affirmations for a user with:
  - Goals: {user_goals}
  - Challenges: {user_challenges}
  - Tone: {tone_preference}
  - Focus area today: {selected_category}

  Make each affirmation:
  - Personal and specific to their situation
  - Present tense, positive
  - Emotionally resonant
  - Actionable mindset shift
  ```

- [ ] Cache affirmations ל-24 שעות
- [ ] "Regenerate" אם לא אהבו

**Feature 2.4: Voice Synthesis**

- [ ] קריאה ל-ElevenLabs API
- [ ] שמירת audio files ב-Supabase Storage
- [ ] Fallback: TTS מובנה אם API נכשל

---

### Phase 3: Engagement & Retention (Week 5-6)

**Feature 3.1: Daily Streak**

- [ ] מעקב אחרי ימים רצופים
- [ ] אייקון flame 🔥 בheader
- [ ] התראה ידידותית אם עובר יום

**Feature 3.2: Favorites Library**

- [ ] דף "My Favorites" - רשימת affirmations שאהבו
- [ ] אפשרות replay
- [ ] מיון לפי קטגוריה

**Feature 3.3: Mood Tracking (Simple)**

- [ ] לפני session: "How are you feeling?" (5 emojis)
- [ ] אחרי session: "How do you feel now?"
- [ ] Progress view - גרף פשוט של mood over time

**Feature 3.4: Push Notifications**

- [ ] "Time for your daily affirmations" (customizable time)
- [ ] "You're on a 7-day streak! Keep it up 🔥"
- [ ] לא יותר מהודעה אחת ביום

---

### Phase 4: Monetization (Week 7-8)

**Free Tier:**

- 3 affirmations/יום
- Standard voice (TTS)
- Basic categories
- Ads (respectful, minimal)

**Premium Tier ($4.99/month or $39.99/year):**

- ✅ Unlimited affirmations
- ✅ Voice cloning
- ✅ Background music library (10+ tracks)
- ✅ Advanced personalization (life events, contextual updates)
- ✅ Mood insights & analytics
- ✅ No ads
- ✅ Early access to new features

**Paywall Implementation:**

- Soft paywall אחרי 7 ימים
- "Upgrade to unlock unlimited affirmations"
- 7-day free trial of Premium

---

## 🎭 User Flows

### Flow 1: First-Time User → First Affirmation

```
1. Open app → Splash screen
2. Tap "Get Started" → Tutorial (3 screens)
3. Tap "Continue" → Personalization Q1
4. Answer Q1-Q2 (skip Q3-Q4) → Tap "Finish"
5. Home screen loads → 3 AI-generated affirmations appear
6. Tap Play on first card → Full-screen player
7. Listen to affirmation → Tap heart to favorite
8. Swipe or tap Next → Next affirmation
9. Complete session → "Great start! Come back tomorrow"
```

### Flow 2: Returning User → Daily Routine

```
1. Open app (from notification) → Home screen
2. See "Your Morning Affirmations" (3 new cards)
3. Tap "Play All" → Autoplay sequence starts
4. Listen to 3 affirmations (90 seconds total)
5. Mood check: "How do you feel?" → Select emoji
6. "Awesome! See you tomorrow ✨"
7. (Optional) Browse Favorites, replay one
```

### Flow 3: Upgrade to Premium

```
1. Free user taps "Generate New Set" (4th time today)
2. Paywall: "You've reached your daily limit"
3. Show Premium benefits
4. "Try Premium Free for 7 Days" CTA
5. Tap → Subscription screen (Apple/Google Pay)
6. Confirm → Unlock features immediately
```

---

## 📅 Development Timeline - Vibe Coding Approach

### Sprint 1: Foundation (Week 1-2)

**Goal:** Working onboarding + basic UI

**Day 1-2:** Project Setup

- [ ] Init React Native project with Expo
- [ ] Setup Supabase (create project, tables)
- [ ] Configure Cursor with project rules
- [ ] Create [context.md](http://context.md) file

**Day 3-5:** Onboarding Flow

- [ ] Build Welcome screens (Lovable for quick UI)
- [ ] Implement questionnaire (one screen at a time)
- [ ] Connect to Supabase (save user_profile)
- [ ] Test flow end-to-end
- [ ] **Commit: "Onboarding complete"**

**Day 6-10:** AI Integration

- [ ] Setup OpenRouter/OpenAI API
- [ ] Build affirmation generation function
- [ ] Test with different user profiles
- [ ] Add error handling + loading states
- [ ] **Commit: "AI generation works"**

**Day 11-14:** Voice Setup (Optional)

- [ ] Voice recording component
- [ ] Upload to Supabase Storage
- [ ] Integrate ElevenLabs voice cloning
- [ ] Fallback to standard TTS
- [ ] **Commit: "Voice cloning MVP"**

### Sprint 2: Core Experience (Week 3-4)

**Goal:** Daily affirmations work end-to-end

**Day 15-18:** Home Screen

- [ ] Build affirmation cards UI
- [ ] Fetch affirmations from DB
- [ ] "Generate New Set" button logic
- [ ] **Commit: "Home screen displays affirmations"**

**Day 19-22:** Player

- [ ] Full-screen player component
- [ ] Audio playback (Expo AV)
- [ ] Background music integration
- [ ] Autoplay sequence
- [ ] **Commit: "Player works"**

**Day 23-28:** Polish & Refinement

- [ ] Add animations (Reanimated)
- [ ] Improve loading states
- [ ] Fix any bugs found in testing
- [ ] Ask 3-5 friends to test
- [ ] **Commit: "Sprint 2 complete - MVP playable"**

### Sprint 3: Retention Features (Week 5-6)

**Goal:** Make users want to come back

**Day 29-32:** Favorites & Streak

- [ ] Favorites screen
- [ ] Streak tracking logic
- [ ] Display streak on home
- [ ] **Commit: "Favorites + Streak"**

**Day 33-36:** Mood Tracking

- [ ] Pre/post session mood selector
- [ ] Save to daily_sessions table
- [ ] Simple mood chart
- [ ] **Commit: "Mood tracking"**

**Day 37-42:** Notifications

- [ ] Setup Expo Notifications
- [ ] Daily reminder (user sets time)
- [ ] Streak reminder
- [ ] Test on iOS + Android
- [ ] **Commit: "Notifications working"**

### Sprint 4: Monetization & Launch (Week 7-8)

**Goal:** Ready for production

**Day 43-46:** Paywall

- [ ] Implement free tier limits
- [ ] Build subscription screen
- [ ] Integrate RevenueCat (או Supabase Stripe)
- [ ] Test purchase flow
- [ ] **Commit: "Monetization works"**

**Day 47-50:** Beta Testing

- [ ] TestFlight (iOS) + Internal Testing (Android)
- [ ] 20-30 beta testers
- [ ] Collect feedback
- [ ] Fix critical bugs

**Day 51-56:** Launch Prep

- [ ] App Store assets (screenshots, description)
- [ ] ASO optimization
- [ ] Submit to App Store + Google Play
- [ ] Prepare landing page (optional)
- [ ] **🚀 Launch!**

---

## ✅ Success Metrics

### Phase 1: Validation (First 30 Days)

**Goal:** Prove people want this

| Metric                           | Target             |
| -------------------------------- | ------------------ |
| **Downloads**                    | 500+               |
| **Onboarding completion**        | 60%+               |
| **Day 1 retention**              | 40%+               |
| **Affirmations played per user** | 5+ (first session) |

### Phase 2: Engagement (Days 31-90)

**Goal:** Build habit

| Metric                    | Target          |
| ------------------------- | --------------- |
| **Day 7 retention**       | 20%+            |
| **Day 30 retention**      | 10%+            |
| **Daily active users**    | 30% of installs |
| **Avg sessions per week** | 3-4             |

### Phase 3: Monetization (Days 91+)

**Goal:** Sustainable revenue

| Metric                              | Target               |
| ----------------------------------- | -------------------- |
| **Free → Paid conversion**          | 5-8%                 |
| **ARPU**                            | $1.50-2.00/month     |
| **Churn rate**                      | <10%/month           |
| **MRR (Monthly Recurring Revenue)** | $1,500+ (by Month 6) |

---

## 🚨 Risks & Mitigation

### Risk 1: AI Affirmations Feel "Robotic"

**Probability:** Medium
**Impact:** High (kills differentiation)

**Mitigation:**

- Extensive prompt engineering + testing
- Allow user to edit affirmations
- Voice cloning adds authenticity
- A/B test different tones

### Risk 2: Voice Cloning Costs Too High

**Probability:** Medium
**Impact:** Medium

**Mitigation:**

- Make voice cloning Premium-only
- Use cheaper TTS for Free tier
- Cache audio files (don't regenerate)
- Consider [Play.ht](http://Play.ht) as cheaper alternative

### Risk 3: Low Retention After Week 1

**Probability:** High (common for wellness apps)
**Impact:** High

**Mitigation:**

- Strong onboarding → clear value immediately
- Daily streaks + gamification
- Push notifications (but not annoying)
- Fresh AI content daily
- Mood tracking shows progress

### Risk 4: Competition Copies Feature

**Probability:** High (if we succeed)
**Impact:** Medium

**Mitigation:**

- Move fast - launch ASAP
- Build community early
- Focus on UX polish
- Continuous improvement
- Voice cloning = moat (hard to replicate)

---

## 🎯 Post-MVP Roadmap (v2.0 Ideas)

### Features for Future Versions

**NOT for MVP - but good to have in mind:**

- 🎵 Custom music upload
- 📊 Advanced analytics (track mood trends over months)
- 🧘 Integration with meditation apps
- 🤝 Social features (share affirmations, community)
- 🌍 Multi-language support
- 💬 Chat with AI coach (conversational affirmation creation)
- 📅 Life events tracker (birthday, job change → contextual affirmations)
- 🎨 Customizable UI themes
- 📱 Widget for home screen (iOS/Android)
- ⌚ Apple Watch app

---

## 📚 Resources & References

**Market Research:**

- [📊 Market Research: Positive Affirmation App AI personalized](https://www.notion.so/Positive-Affirmation-AI-27-10-2025-225862490a954f2eb029950d1c1406dc?pvs=21)

**Development Guide:**

- [המדריך המלא ל-Vibe-Coding](https://www.notion.so/Vibe-Codin-21-10-25-293f2f78dfbf80c5815bd18a87e491de?pvs=21)

**Tech Documentation:**

- Supabase Docs: https://supabase.com/docs
- React Native: https://reactnative.dev
- ElevenLabs API: https://elevenlabs.io/docs
- OpenAI API: https://platform.openai.com/docs

**Inspiration (Competitors):**

- I am Daily Affirmations
- ThinkUp
- Innertune

---

## 🚀 Next Steps

### Immediate Actions (This Week)

1. ✅ **Review & approve PRD** (you're here!)
2. ✅ **Setup development environment**
   - ✅ Install Cursor
   - [ ] Create Supabase project
   - ✅ Init React Native with Expo
3. [ ] **Create UI mockups** ([v0.dev](http://v0.dev))
   - Onboarding screens
   - Home screen
   - Player screen
4. ✅ **Start Sprint 1** - Day 1

### Week 1 Checklist

- ✅ Project setup complete
- [ ] Database schema created
- ✅ First commit: "Initial setup"
- [ ] Onboarding screen 1 working

## 📊 Current Status (Updated 28/10/2025)

### ✅ Completed (Day 1)

- **Project Setup:** Expo + TypeScript + React Native
- **Dependencies:** All required packages installed
- **Configuration:** TypeScript strict mode, path mapping
- **Constants:** Colors, spacing, API config files
- **Basic App:** Working app with title and subtitle
- **Web Support:** App runs successfully on web browser

### 🔧 Current Issues

1. **iOS Simulator:** Requires Xcode license agreement
   - Error: "You have not agreed to the Xcode license agreements"
   - Solution: Run `sudo xcodebuild -license accept` (requires password)
2. **Git Operations:** Blocked by Xcode license issue
   - Cannot commit changes due to license requirement
   - Affects: `git add`, `git commit`, `git config`

3. **Import Error:** Fixed in App.tsx
   - Was importing `spacing` from `colors` file
   - Fixed: Now imports from correct files

### 🎯 Next Steps (Day 2)

- Fix Xcode license issue
- Set up Supabase project
- Create database schema
- Build navigation foundation
- Start onboarding screens

---

**🤖 PRD Created by Market Research Tool + Vibe-Coding Principles**
**📅 Date: 27 אוקטובר 2025**
**Status: 🟢 Ready to Execute**
