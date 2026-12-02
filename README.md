# PodcastCreator AI — Premium Dashboard

A dark premium podcast creation dashboard with animated UI, AI script generation endpoint, browser voice preview, episode library, analytics, and settings.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Open Terminal in that folder.
4. Run:

```bash
npm install
```

5. Optional: copy `.env.example` to `.env` and add your Gemini API key.
6. Start the app:

```bash
npm start
```

7. Open **http://localhost:3000** in your browser.

## AI setup (optional)
- Get an API key from Google AI Studio.
- Copy `.env.example` to `.env`.
- Set `GEMINI_API_KEY=your_key_here`.
- Restart `npm start`.

Without a key, the project runs in **demo mode** and generates a sample script locally through the server. With a valid key, `/api/generate` calls Gemini for real AI-generated scripts. Keep the API key only in `.env`; never put it in frontend JavaScript or commit it to GitHub.

## Included features
- Responsive premium dark dashboard
- Animated 3D prism hero visual, floating voice labels, sound ribbons, and refined motion effects
- Topic-based podcast script generation
- Tone, duration, and host-format selection
- Gemini API integration (optional)
- Browser Text-to-Speech voice preview
- Save, search, play, delete, and download episode scripts
- Dashboard statistics and activity chart
- Local settings and browser storage

## Important capstone note
The included voice preview uses the browser's built-in Speech Synthesis API. It is a working local preview, not a downloadable studio-quality MP3 generator. To produce downloadable audio files, connect a dedicated Text-to-Speech provider and add server-side audio generation/storage.

## Project structure
```
PodcastCreator-AI/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── .env.example
├── package.json
├── server.js
└── README.md
```


## Design direction
The dashboard uses a MotionSites-inspired direction: app-dashboard structure, AI SaaS visual language, and a restrained 3D prism/sound-wave hero. It is an original adaptation for PodcastCreator AI, not a copied MotionSites template or prompt.


## Cinematic hero update
The overview now uses the supplied violet dot-matrix globe video as a full-bleed hero background with PodcastCreator AI copy and working Create / Explore buttons. The rest of the dashboard modules and API remain available. The background video requires an internet connection to load from its hosted source; a poster image is provided as a fallback.


## Episode playback controls
The My Episodes library includes a Stop control beside Play. Stop cancels the browser speech synthesis queue and invalidates pending speech chunks so playback cannot resume after stopping.
