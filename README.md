# ⚡ ExamForge

AI-powered exam quiz generator. Upload a study file (English or বাংলা) and get instant multiple-choice questions with feedback.

## Project Structure

```
examforge/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── QuizStage.jsx
│   │   ├── ResultStage.jsx
│   │   ├── ScoreRing.jsx
│   │   └── UploadStage.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── utils.js
├── .env.example
├── .gitignore
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up your API key**
   ```bash
   cp .env.example .env.local
   # Then edit .env.local and add your Anthropic API key
   ```

3. **Run the dev server**
   ```bash
   npm run dev
   ```

## Deploy to Netlify

### Option A — Netlify UI (recommended)

1. Push this project to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import an existing project**.
3. Connect your GitHub repo.
4. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Under **Site settings → Environment variables**, add:
   - Key: `VITE_ANTHROPIC_API_KEY`
   - Value: your Anthropic API key
6. Click **Deploy site**.

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify env:set VITE_ANTHROPIC_API_KEY your_key_here
netlify deploy --build --prod
```

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_ANTHROPIC_API_KEY` | Your Anthropic API key (required) |

> **Note:** This app calls the Anthropic API directly from the browser using `anthropic-dangerous-allow-browser: true`. For a production app with real users, consider routing API calls through a Netlify serverless function to keep your key secret.
