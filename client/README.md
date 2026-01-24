# AI-Based Multimodal Personal Tutor

A modern, web-based educational assistant powered by Google Gemini AI. This application provides a personalized, multimodal learning experience with features like subject-wise progress tracking, interactive chat with an AI tutor, and text-to-speech support.

## Features

- **AI Tutor:** Interactive chat interface capable of explaining complex topics in Math, Science, CS, and more.
- **Multimodal Output:** Supports formatted text, code blocks, and audio (TTS).
- **Dashboard:** Visualizes learning progress, streaks, and activity with charts.
- **Premium UI:** Dark-themed, glassmorphism-inspired design for a modern learning experience.
- **TTS (Text-to-Speech):** Listen to explanations for better accessibility and retention.

## Tech Stack

- **Frontend:** React, Vite
- **Styling:** Vanilla CSS (Glassmorphism), Lucide React (Icons)
- **AI Integration:** Google Generative AI (Gemini 1.5 Flash)
- **Charts:** Recharts
- **Markdown:** React Markdown

## Setup & Running

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Environment Variables:**
    Ensure you have a `.env.local` file in the root with your Gemini API key:
    ```
    VITE_GEMINI_API_KEY=your_api_key_here
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    Navigate to `http://localhost:5173`

## Usage

- **Dashboard:** Check your daily streak and learning stats.
- **AI Tutor:** Go to the "AI Tutor" tab to ask questions.
  - *Example:* "Explain the theory of relativity" or "Write a Python script to sort a list".
  - Click "Listen" to hear the explanation.
- **Settings:** Customize your profile (Mockup).

## Notes

- The initial AI greeting is local-only and not sent to the API to avoid role errors.
- Image upload button is a UI placeholder for future multimodal input expansion.
