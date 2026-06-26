# ArogyaBot 🏥 - AI-Powered Multilingual Public Health Chatbot

ArogyaBot is a full-stack, AI-powered multilingual public health chatbot web application built for the **Smart India Hackathon (SIH) 2025** under Problem Statement **SIH25049**.

It is designed to educate rural and semi-urban Indian users about preventive healthcare, disease symptoms, and vaccination schedules. Utilizing a warm, friendly, glassmorphism-styled user interface, it feels like a modern health assistant rather than a clinical tool.

---

## 🌟 Key Features

- **ArogyaBot Chatbot**: Friendly conversational assistant powered securely by **Anthropic Claude 3.5 Sonnet** REST integration.
- **Multilingual Support**: Real-time app-wide language toggle between **English (EN)**, **Hindi (हिं)**, and **Marathi (मर)**, backed by context-driven translations and custom Claude system prompt localization.
- **Voice Dictation (Web Speech API)**: Interactive speech-to-text conversion that recognizes regional accents (Hindi, Marathi, English) based on the active language state.
- **Iridescent Voice Orb**: A beautiful CSS-animated gradient sphere that pulses, rotates, and glows in response to listening states.
- **Topic Deep Links**: Core educational cards on common public health issues (blood pressure, childhood vaccines, Dengue, Malaria) that automatically deep link into the chat interface with pre-populated queries.
- **Outbreak Alerts**: A prominent, dismissible banner notifying users of regional outbreaks (e.g., Dengue) with a single-tap trigger to ask the chatbot for prevention tips.
- **Responsive Glassmorphic Design**: Soft pastel backgrounds, blurring overlays, rounded buttons, and glowing accents that adapt beautifully to mobile and desktop screens.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite framework)
- **Styling**: Tailwind CSS v3 (custom glassmorphism utilities)
- **Icons**: Lucide React
- **Backend**: Node.js + Express
- **AI Integration**: Anthropic Claude API via REST (`https://api.anthropic.com/v1/messages`)
- **Routing**: React Router DOM (v6)
- **Deployment**: Render (separate Static Site for `/client` and Web Service for `/server`)

---

## 📂 Folder Structure

```
arogyabot-sih/
├── client/                   # React + Vite Frontend
│   ├── src/
│   │   ├── components/       # Reusable UI elements (Header, BottomNav)
│   │   ├── context/          # LanguageContext.jsx (localization & state)
│   │   ├── pages/            # Home, Chat, and Voice views
│   │   ├── App.jsx           # Routing & Layout definitions
│   │   ├── index.css         # Tailwind directives & Glassmorphic / Orb animations
│   │   └── main.jsx          # App entrypoint
│   ├── tailwind.config.js    # Tailwind theme configuration
│   └── vite.config.js        # Vite build tool setup
│
├── server/                   # Express Backend
│   ├── routes/
│   │   └── chat.js           # POST /api/chat - Claude REST API connection
│   ├── index.js              # Express entrypoint & CORS configuration
│   └── package.json          # Backend dependencies
│
├── render.yaml               # Render infrastructure-as-code blueprint
├── .env.example              # Template for environment variables
├── package.json              # Root package.json for monorepo development
└── README.md                 # Project documentation
```

---

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher)
- An **Anthropic API Key** (Get one from [Anthropic Console](https://console.anthropic.com))

### Step 1: Clone and Install Dependencies
Install both frontend and backend dependencies in one go from the root directory:
```bash
# Install root, backend, and frontend packages
npm install
npm run install:all
```

### Step 2: Configure Environment Variables
1. Create a `.env` file inside the `server/` directory (or copy `.env.example` to `server/.env`):
   ```bash
   cp .env.example server/.env
   ```
2. Open `server/.env` and add your Anthropic API Key:
   ```env
   ANTHROPIC_API_KEY=your_actual_anthropic_api_key_here
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   ```

### Step 3: Run the Application Locally
You can run both the Express backend and Vite frontend concurrently with a single command from the project root:
```bash
npm run dev
```
- **Vite Frontend**: [http://localhost:5173](http://localhost:5173)
- **Express Backend**: [http://localhost:5000](http://localhost:5000)

---

## ☁️ Render Deployment Steps

This project contains a pre-configured `render.yaml` file that allows you to deploy the entire stack to Render with a single click using Render Blueprints.

### Manual Deployment
If you prefer to deploy the frontend and backend services manually:

#### 1. Express Backend (Web Service)
- **Runtime**: Node
- **Build Command**: `npm install --prefix server`
- **Start Command**: `node server/index.js`
- **Environment Variables**:
  - `PORT`: `5000`
  - `NODE_ENV`: `production`
  - `ANTHROPIC_API_KEY`: *(your secret key)*
  - `FRONTEND_URL`: *(URL of your deployed React frontend)*

#### 2. React Frontend (Static Site)
- **Build Command**: `npm install --prefix client && npm run build --prefix client`
- **Publish Directory**: `client/dist`
- **Environment Variables**:
  - `VITE_API_URL`: *(URL of your deployed backend service)*
- **Rewrites/Redirects**:
  - Set a rewrite rule pointing all paths (`/*`) to `/index.html` (to support React Router single-page navigation).

---

## 🔒 Security Best Practices
- **No API Keys on Frontend**: The frontend never communicates with Anthropic directly. All requests are proxied through the Express backend, keeping your `ANTHROPIC_API_KEY` fully secure on the server side.
- **CORS Lockdowns**: Backend CORS is configured to only accept requests originating from the authorized frontend URL in production, preventing unauthorized API usage.
