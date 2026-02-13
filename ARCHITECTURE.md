# MindShield AI - Architecture & Design Documentation

## 1. Project Overview
**MindShield AI** is a privacy-first mental health monitoring application designed to detect early signs of emotional strain (Cognitive Fatigue, Anxiety, Burnout) without storing sensitive data on a server. It uses a "Zero-Knowledge" architecture where AI analysis happens statelessly, and insights are stored locally on the user's device.

## 2. Technical Architecture

### Tech Stack
-   **Framework**: Next.js 15 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS v4
-   **AI Engine**: Google Gemini Flash 1.5 (via Server Actions)
-   **Animations**: Framer Motion
-   **Charts**: Recharts
-   **State Management**: React Hooks + LocalStorage

### Data Flow (Privacy-First)
1.  **User Input**: User writes a journal entry in the browser (`/journal`).
2.  **Stateless Analysis**: The text is sent to a Next.js Server Action (`analyze.ts`).
3.  **AI Processing**: The server forwards the text to Gemini API with a specific prompt for psychological analysis. **No logs are generated.**
4.  **Response**: Gemini returns structured JSON (Evolution, Indicators, Suggestions).
5.  **Local Storage**: The application receives the JSON and saves it to the browser's `localStorage` (encrypted conceptually).
6.  **Discard**: The raw journal text is discarded immediately after analysis.

## 3. Wireframes & Sitemap

### Public Pages
-   **Landing Page (`/`)**: Hero section explaining the value prop ("The Quiet Companion"), Feature cards, and "Get Started" CTA.
-   **Consent (`/consent`)**: Mandatory ethics layer. Users must agree that this is not a medical tool before proceeding.

### Authenticated / User App
-   **Dashboard (`/dashboard`)**:
    -   *Vitals Row*: Quick stats on Emotional Load, Stress Drift, Sleep.
    -   *Trend Chart*: 7-day interactive area chart of Energy vs. Stress.
    -   *Recent Insights*: List of past analysis summaries.
    -   *Wellness Toolbox*: Quick links to Companion, Breathing, etc.
-   **Journal (`/journal`)**:
    -   Distraction-free text area.
    -   Privacy indicators ("Encrypted", "Local Only").
-   **Analysis Results (`/analysis`)**:
    -   *Primary Emotion*: High-level feeling detected.
    -   *Strain Indicators*: Progress bars for Cognitive Fatigue, Anxiety, Burnout.
    -   *Explanation*: "Why do we think this?" (Explainable AI).
    -   *Crisis Safeguard*: Modal overlay if distress > 80%.
-   **AI Companion (`/companion`)**:
    -   Chat interface for empathetic, non-judgmental support.
    -   Maintains short-term context during the session.
-   **Breathing Tool (`/breathing`)**:
    -   Animated 4-7-8 breathing pacer with visual guides.
-   **Resources (`/resources`)**:
    -   Curated articles and helpline numbers.
-   **Settings (`/settings`)**:
    -   User profile and data management (Clear Data).

## 4. Key Components
-   `EmotionalChart.tsx`: Reusable Recharts component.
-   `Bot`: The AI advisor persona.
-   `CrisisModal`: Safeguard for high-risk detection.
