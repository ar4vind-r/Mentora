# Mentora – AI Personal Tutor

Mentora is an **AI-powered personal learning companion** designed to adapt to each student’s **unique learning pace**. Traditional classrooms follow a one-size-fits-all approach, but Mentora personalizes learning by understanding how fast or slow a student learns and teaching accordingly.

Built as a **modern full-stack web application**, Mentora combines an engaging learning dashboard with a powerful AI mentor capable of generating explanations, challenges, diagrams, and curated learning resources.

---

## ✨ Features

- 🎯 **Personalized Learning Pace**
  - AI adapts explanations based on student understanding
  - No rushing, no lagging behind

- 📊 **Learning Dashboard**
  - Progress bars
  - Learning streaks
  - Visual tracking of growth

- 🤖 **AI Personal Mentor**
  - Step-by-step explanations
  - Adaptive difficulty
  - Concept-specific challenges
  - Smart learning recommendations

- 🧩 **Multimodal Learning**
  - Text explanations
  - Math reasoning
  - Diagrams using Mermaid.js
  - Video recommendations

- ⚡ **Low-Latency AI Responses**
  - Powered by Groq inference engine

---

## 🛠 Tech Stack

Mentora uses a **full-stack JavaScript architecture** with a separated frontend and backend for scalability.

---

### 🎨 Frontend (Client)

- **Vite** – Fast development & builds
- **React** – Component-based UI
- **Vanilla CSS** – Custom UI with glassmorphism & responsiveness
- **Framer Motion** – Smooth animations
- **React Router** – Client-side routing
- **Recharts** – Progress visualization
- **Mermaid.js** – Diagram rendering
- **Lucide React** – Modern icons
- **React Markdown** – Markdown rendering in chat

---

### ⚙️ Backend (Server)

- **Node.js** – Runtime environment
- **Express.js** – Backend framework
- **Groq SDK** – Ultra-fast AI inference
  - Model: `llama-3.3-70b-versatile`
- **Dotenv** – Environment variable handling
- **CORS** – Secure client-server communication

---

### ☁️ Deployment

- **Vercel** – Frontend hosting
- **Render** – Backend hosting
- **Git & GitHub** – Version control

---

## 📂 Project Structure

```bash
/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Pages (Tutor, Dashboard, Settings)
│   │   ├── lib/            # Utilities & API helpers
│   │   └── assets/         # Static assets
│   └── vite.config.js      # Vite configuration
│
├── server/                 # Express Backend
│   ├── routes/             # API routes
│   ├── index.js            # Server entry point
│   └── .env                # Environment variables
│
└── DEPLOYMENT.md           # Deployment guide

```
---
## Link
https://mentora-y8gr.vercel.app?_vercel_share=1N0wKQjOBpuVhynnxQEEvPqWcCHcyvQx
