# Deployment Guide for Mentora

This guide explains how to deploy your **Mentora** AI Tutor application to the web. Since you have a separate Frontend (Client) and Backend (Server), the recommended approach is to deploy them separately to platforms optimized for each.

## Prerequisites

- Accounts on [GitHub](https://github.com/), [Vercel](https://vercel.com/), and [Render](https://render.com/).
- Your project code pushed to a GitHub repository.

---

## Part 1: Deploy the Backend (Server) to Render

Render is excellent for hosting Node.js applications.

1.  **Dashboard**: Go to your [Render Dashboard](https://dashboard.render.com/).
2.  **New Service**: Click **"New +"** and select **"Web Service"**.
3.  **Connect Repo**: Connect your GitHub repository.
4.  **Configure**:
    -   **Name**: `mentora-server` (or similar).
    -   **Root Directory**: `server` (Important! Your backend is in a subfolder).
    -   **Runtime**: `Node`.
    -   **Build Command**: `npm install`
    -   **Start Command**: `npm start`
    -   **Instance Type**: Free (if available/desired).
5.  **Environment Variables**:
    -   Add `GROQ_API_KEY`: Value from your server `.env` file.
    -   Add `GOOGLE_API_KEY`: Value from your server `.env` file (if used).
6.  **Deploy**: Click "Create Web Service".
7.  **Get URL**: Once live, copy the service URL (e.g., `https://mentora-server.onrender.com`). *Note: The free tier spins down after inactivity, so the first request might take a minute.*

---

## Part 2: Deploy the Frontend (Client) to Vercel

Vercel is seamless for Vite/React apps.

1.  **Dashboard**: Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  **Add New**: Click **"Add New..."** -> **"Project"**.
3.  **Import Repo**: Import your GitHub repository.
4.  **Configure**:
    -   **Framework Preset**: Vite (should detect auto).
    -   **Root Directory**: Click "Edit" and select `client`.
5.  **Environment Variables**:
    -   **`VITE_API_URL`**: Paste your Render Backend URL from Part 1.
        -   *Important*: Append `/api/chat` to the URL? **NO**.
        -   The code expects the full URL in some places? Let's check.
        -   Code logic: `import.meta.env.VITE_API_URL || "http://localhost:3001/api/chat"`
        -   **Action**: Set `VITE_API_URL` to `https://mentora-server.onrender.com/api/chat` (Full URL to the endpoint).
6.  **Deploy**: Click "Deploy".

---

## Part 3: Final Connection Check

1.  Open your new Vercel App URL.
2.  Try sending a message.
3.  If you get a connection error, check the browser console (`F12`).
    -   **CORS Error?** You might need to update the Backend to explicitly allow the Vercel domain.
    -   *Current Backend Config*: `app.use(cors())` allows ALL domains, so it should work out of the box!

## Troubleshooting

-   **"Method Not Allowed"**: Check if your `VITE_API_URL` variable includes `/api/chat` at the end.
-   **Slow Response**: Render free tier sleeps. Wait 60s for the first request.
