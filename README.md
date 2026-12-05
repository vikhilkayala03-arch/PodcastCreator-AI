
# 🎙️ PodcastCreator AI — Premium AI Podcast Creation Dashboard

<p align="center">
  <img src="https://img.shields.io/badge/AI-Powered-purple?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?style=for-the-badge" />
  <img src="https://img.shields.io/badge/JavaScript-Frontend-yellow?style=for-the-badge" />
</p>

<p align="center">
  <strong>Transform Your Ideas Into Engaging Podcasts With AI</strong>
</p>

---

# 📌 1. Project Overview

**PodcastCreator AI** is a modern AI-powered podcast creation platform designed to simplify podcast script generation, content management, and voice preview.

The application allows users to enter a topic, select their preferred tone, choose podcast duration, and configure the host format to generate structured podcast scripts.

The platform combines a premium dark dashboard, animated visual components, backend API functionality, optional Google Gemini integration, browser-based voice preview, and episode management.

### Project Information

| Category | Details |
|---|---|
| Project Name | PodcastCreator AI |
| Project Type | AI Integration-Based Web Application |
| Domain | Artificial Intelligence |
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| AI Provider | Google Gemini API (Optional) |
| Voice Technology | Browser Speech Synthesis API |
| Database | Supabase PostgreSQL integration required |
| Development Tool | Visual Studio Code |
| Version Control | Git and GitHub |

---

# 📖 2. Project Description

PodcastCreator AI is an intelligent web application that helps users create podcast scripts without manually writing lengthy content.

Traditional podcast creation requires topic selection, research, script preparation, content organization, voice recording, and episode management.

This application simplifies the initial podcast creation process by providing a centralized dashboard.

Users can:

- Enter podcast topics.
- Select content tone.
- Choose podcast duration.
- Select host format.
- Generate podcast scripts.
- Preview scripts using browser voice synthesis.
- Save generated episodes.
- Search and manage episodes.
- Download podcast scripts.
- View dashboard analytics.

The application is designed for students, content creators, educators, professionals, and podcast enthusiasts.

---

# 🎯 3. Problem Statement

Creating podcast content manually requires considerable time, creativity, and technical knowledge.

Content creators often face difficulties in:

- Generating interesting podcast topics.
- Preparing structured podcast scripts.
- Maintaining conversational flow.
- Managing different podcast episodes.
- Creating content for multiple hosts.
- Previewing podcast scripts through voice output.

Therefore, an intelligent platform is required to automate podcast script creation and simplify episode management.

**Proposed Solution:**

Develop an AI-powered podcast creation platform that generates structured scripts from user-provided topics and provides voice preview and episode management functionalities.

---

# 🚀 4. Project Objectives

1. Develop a modern and responsive podcast dashboard.
2. Generate podcast scripts using AI integration.
3. Provide topic-based content generation.
4. Support different podcast tones.
5. Allow users to customize podcast duration.
6. Support single-host and multiple-host formats.
7. Provide browser-based voice preview.
8. Implement episode management functionality.
9. Provide search and download options.
10. Display podcast activity through dashboard analytics.
11. Create a user-friendly application interface.
12. Provide a foundation for future cloud-based podcast production.

---

# ✨ 5. Key Features

## 5.1 Premium Dashboard

- Modern dark-themed dashboard.
- Premium AI SaaS interface.
- Animated interface components.
- Interactive navigation.
- Responsive dashboard layout.
- Cinematic hero section.

## 5.2 AI Podcast Generation

- Topic-based script generation.
- Structured podcast content.
- AI-powered content generation when Gemini is configured.
- Demo generation mode when the API key is unavailable.
- Customizable generation settings.

## 5.3 Podcast Customization

Users can configure:

- Podcast topic.
- Content tone.
- Podcast duration.
- Host format.

## 5.4 Voice Preview

- Browser-based Text-to-Speech.
- Speech playback.
- Play and Stop controls.
- Speech synthesis queue cancellation.
- Browser-supported voice options.

## 5.5 Episode Management

- Save generated episodes.
- View saved episodes.
- Search episodes.
- Play podcast scripts.
- Stop playback.
- Delete episodes.
- Download scripts.

## 5.6 Dashboard Analytics

- Podcast statistics.
- Episode information.
- Activity visualization.
- Dashboard overview.

## 5.7 Cinematic Hero Section

- Full-screen visual background.
- Violet dot-matrix globe video.
- Animated visual presentation.
- Create and Explore buttons.
- Poster image fallback.

---

# 🛠️ 6. Technology Stack

## Frontend Technologies

- HTML5
- CSS3
- JavaScript
- Responsive Web Design
- Web Speech API

## Backend Technologies

- Node.js
- Express.js
- JavaScript
- REST API Architecture

## Artificial Intelligence

- Google Gemini API
- Generative AI
- Natural Language Processing
- Prompt Engineering

## Development Tools

- Visual Studio Code
- npm
- Git
- GitHub
- Postman

## Database Technology

- Supabase
- PostgreSQL

**Note:** Supabase PostgreSQL must be integrated and tested separately in the current documented version to satisfy the Capstone database requirement.

---

# 🏗️ 7. System Architecture

The application follows a client-server architecture.

```text
                 USER
                   |
                   v
           WEB APPLICATION
                   |
                   v
            FRONTEND LAYER
              HTML CSS JS
                   |
                   v
             EXPRESS SERVER
                   |
          +--------+--------+
          |                 |
          v                 v
      GEMINI API         DEMO MODE
          |                 |
          +--------+--------+
                   |
                   v
          GENERATED PODCAST
                SCRIPT
                   |
          +--------+--------+
          |                 |
          v                 v
     EPISODE LIBRARY    VOICE PREVIEW
          |                 |
          v                 v
    BROWSER STORAGE    SPEECH SYNTHESIS
```

---

# 💻 8. Frontend Architecture

The frontend is developed using HTML5, CSS3, and JavaScript.

### HTML5

HTML provides the structure of the application.

It is used for:

- Dashboard sections.
- Navigation components.
- Input forms.
- Podcast generation interface.
- Episode library.
- Settings sections.

### CSS3

CSS is responsible for the application's visual appearance.

It provides:

- Dark premium theme.
- Responsive layouts.
- Animations.
- Typography.
- Interactive effects.
- Dashboard styling.
- Cinematic visual elements.

### JavaScript

JavaScript handles the application's functionality.

It is responsible for:

- User interactions.
- Form validation.
- API communication.
- Dynamic content rendering.
- Episode management.
- Search functionality.
- Voice preview.
- Dashboard interactions.

---

# ⚙️ 9. Backend Architecture

The backend is developed using Node.js and Express.js.

The backend acts as an intermediary between the frontend and the AI generation service.

### Backend Responsibilities

1. Receive frontend requests.
2. Validate incoming data.
3. Process podcast generation requests.
4. Connect with Gemini API when configured.
5. Execute demo generation mode when required.
6. Process generated scripts.
7. Return responses to the frontend.
8. Handle server-side errors.

### Backend Entry Point

`server.js`

The Express server handles the backend application functionality.

---

# 🤖 10. AI Integration

PodcastCreator AI supports Google Gemini API integration.

The AI service is used to generate podcast scripts based on user-provided topics and preferences.

### AI Provider

Google Gemini API.

### Integration Type

Online AI API integration.

### AI Workflow

```text
User Enters Topic
       |
       v
Select Podcast Settings
       |
       v
Frontend API Request
       |
       v
Express Backend
       |
       v
Gemini API Request
       |
       v
AI Script Generation
       |
       v
Backend Response
       |
       v
Display Generated Script
```

### AI Capabilities

- Topic-based script generation.
- Structured content creation.
- Conversational content.
- Customizable tone.
- Podcast script preparation.

### Model Information

The exact Gemini model name and version must be documented according to the model identifier configured in `server.js`.

### Official Documentation

https://ai.google.dev/gemini-api/docs

---

# 🔑 11. Gemini API Configuration

The project supports optional Gemini API integration.

### Configuration Steps

1. Visit Google AI Studio.
2. Generate an API key.
3. Create a `.env` file.
4. Add the API key.
5. Restart the application.

### Environment Configuration

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

### Demo Mode

When the Gemini API key is unavailable, the application supports a local demo generation mode.

Demo mode generates sample podcast content through the server without calling the external AI service.

**Security:** Never upload actual API keys or secret credentials to GitHub.

---

# 🔊 12. Voice Preview System

PodcastCreator AI uses the browser's built-in Speech Synthesis API.

### Technology

Web Speech API.

### Features

- Text-to-Speech preview.
- Voice playback.
- Play functionality.
- Stop functionality.
- Speech queue cancellation.

### Playback Workflow

```text
Generated Podcast Script
          |
          v
Speech Synthesis API
          |
          v
Speech Utterance
          |
          v
Browser Voice Output
          |
          v
Play / Stop Controls
```

### Important Note

The current implementation provides browser-based voice preview.

It does not generate downloadable studio-quality MP3 files.

A dedicated Text-to-Speech provider is required for downloadable audio generation.

Documentation:

https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis

---

# 📚 13. Episode Management

The My Episodes section allows users to manage generated podcast scripts.

### Available Operations

| Operation | Description |
|---|---|
| Create | Generate a podcast script |
| Save | Save an episode |
| Search | Find episodes |
| Play | Preview the script |
| Stop | Stop voice playback |
| Delete | Delete saved episodes |
| Download | Download script files |

The documented version uses browser storage for local persistence.

Cloud synchronization requires additional database implementation.

---

# 📊 14. Dashboard Analytics

The analytics section provides an overview of podcast activity.

### Features

- Dashboard statistics.
- Episode activity information.
- Activity chart.
- Podcast management overview.

The analytics interface helps users understand their content creation activity.

---

# 🗄️ 15. Database Integration

## Required Database: Supabase PostgreSQL

Supabase PostgreSQL is the required online database platform for the Capstone submission.

Official Documentation:

https://supabase.com/docs

### Proposed Database Architecture

```text
          PODCASTCREATOR AI
                  |
                  v
             EXPRESS API
                  |
                  v
            SUPABASE CLIENT
                  |
                  v
           POSTGRESQL DATABASE
                  |
          +-------+-------+
          |       |       |
          v       v       v
        USERS  EPISODES SETTINGS
```

### Proposed Database Tables

#### Table 1: profiles

| Column | Data Type |
|---|---|
| id | UUID |
| email | TEXT |
| full_name | TEXT |
| created_at | TIMESTAMP |

#### Table 2: episodes

| Column | Data Type |
|---|---|
| id | UUID |
| user_id | UUID |
| title | TEXT |
| topic | TEXT |
| script | TEXT |
| tone | TEXT |
| duration | INTEGER |
| host_format | TEXT |
| created_at | TIMESTAMP |

#### Table 3: user_settings

| Column | Data Type |
|---|---|
| id | UUID |
| user_id | UUID |
| preferred_voice | TEXT |
| preferred_tone | TEXT |
| created_at | TIMESTAMP |

**Implementation Note:** These are proposed schemas. Create the tables and implement the actual connection before claiming Supabase integration is complete.

---

# 🔐 16. Authentication and Authorization

The Capstone requirements include user authentication and session management.

### Required Features

- User registration.
- User login.
- Secure authentication.
- Session management.
- Logout.
- User-specific data access.
- Authorization.
- Input validation.

### Recommended Technology

Supabase Authentication.

Documentation:

https://supabase.com/docs/guides/auth

### Authentication Workflow

```text
        USER REGISTRATION
                |
                v
       SUPABASE AUTHENTICATION
                |
                v
          USER ACCOUNT
                |
                v
             LOGIN
                |
                v
          VALIDATE SESSION
                |
                v
        PODCAST DASHBOARD
```

Authentication and authorization must be implemented and tested before final submission.

---

# 🔌 17. API Documentation

## Generate Podcast Script

**Endpoint:** `/api/generate`

**Method:** POST

**Purpose:** Generate a podcast script from user input.

### Sample Request

```json
{
  "topic": "Artificial Intelligence in Education",
  "tone": "Professional",
  "duration": "5 minutes",
  "hostFormat": "Two Hosts"
}
```

### Illustrative Response

```json
{
  "success": true,
  "script": "Welcome to today's podcast...",
  "mode": "demo"
}
```

The actual response structure should be verified from `server.js`.

---

# 📁 18. Project Folder Structure

```text
PodcastCreator-AI/
│
├── public/
│   │
│   ├── index.html
│   │
│   ├── styles.css
│   │
│   └── app.js
│
├── .env.example
│
├── package.json
│
├── server.js
│
└── README.md
```

### Folder Description

**public/**

Contains frontend application files.

**index.html**

Defines the dashboard structure.

**styles.css**

Contains application styling and animations.

**app.js**

Handles frontend interactions and API communication.

**server.js**

Contains Node.js and Express backend logic.

**package.json**

Manages project dependencies and scripts.

**.env.example**

Contains example environment variables.

**README.md**

Contains complete project documentation.

---

# ⚡ 19. Application Workflow

1. Open PodcastCreator AI.
2. Access the dashboard.
3. Select Create Podcast.
4. Enter a podcast topic.
5. Select preferred tone.
6. Choose podcast duration.
7. Select host format.
8. Click Generate.
9. Backend processes the request.
10. Gemini API or demo mode generates the script.
11. Generated script is displayed.
12. Preview the script using voice playback.
13. Save the episode.
14. Search, manage or download the episode.

---

# 📦 20. Installation and Setup

### Prerequisites

- Node.js 18 or newer.
- npm.
- Visual Studio Code.
- Modern web browser.

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Project

```bash
cd PodcastCreator-AI
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create `.env` in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
```

### Step 5: Start Application

```bash
npm start
```

### Step 6: Open Browser

```text
http://localhost:3000
```

The application should now be accessible locally.

---

# 🧪 21. Testing and Validation

The following test cases should be executed.

| Test Case | Expected Result |
|---|---|
| Open dashboard | Dashboard loads |
| Enter podcast topic | Input accepted |
| Generate script | Script returned |
| Demo mode | Sample script generated |
| Gemini API mode | AI content generated |
| Save episode | Episode saved |
| Search episode | Matching episode displayed |
| Play episode | Browser voice starts |
| Stop episode | Speech stops |
| Delete episode | Episode removed |
| Download script | File downloaded |
| Mobile testing | Responsive layout displayed |

---

# 📮 22. API Testing Using Postman

Postman can be used to test the backend generation endpoint.

### Request Configuration

**Method:** POST

**URL:**

```text
http://localhost:3000/api/generate
```

**Body:** Raw JSON

```json
{
  "topic": "Cyber Security Awareness",
  "tone": "Educational",
  "duration": "5 minutes",
  "hostFormat": "Single Host"
}
```

### Validation

- Verify endpoint availability.
- Check HTTP response.
- Verify JSON response.
- Verify generated script.
- Test invalid inputs.
- Test error handling.

Capture actual successful API responses for the Capstone submission.

---

# 📱 23. Responsive Design

PodcastCreator AI is designed for multiple screen sizes.

### Desktop

- Full dashboard.
- Sidebar navigation.
- Large content sections.
- Interactive analytics.

### Tablet

- Flexible layouts.
- Adapted dashboard components.
- Responsive navigation.

### Mobile

- Mobile-friendly layout.
- Responsive typography.
- Touch-friendly controls.
- Adapted content sections.

---

# 🖼️ 24. Application Screenshots

Add actual application screenshots to this section.

Recommended screenshots:

1. Dashboard Overview.
2. Cinematic Hero Section.
3. Create Podcast Interface.
4. Generated Podcast Script.
5. My Episodes Library.
6. Voice Preview.
7. Analytics Dashboard.
8. Settings Interface.

### Screenshot Folder

```text
screenshots/
│
├── dashboard.png
├── create-podcast.png
├── generated-script.png
├── episodes.png
├── voice-preview.png
└── analytics.png
```

### Markdown Screenshot Example

```markdown
![Dashboard](screenshots/dashboard.png)

![Podcast Creation](screenshots/create-podcast.png)

![Generated Script](screenshots/generated-script.png)

![Episode Library](screenshots/episodes.png)
```

---

# 🚀 25. Deployment

The application can be deployed on Node.js-compatible hosting platforms.

### Supported Hosting Options

- Render.
- Railway.
- Other Node.js-compatible hosting services.

### Deployment Steps

1. Push project code to GitHub.
2. Connect the repository to the hosting provider.
3. Configure the build command.
4. Configure the start command.
5. Add environment variables.
6. Deploy the application.
7. Verify the application URL.
8. Test backend API functionality.

### Build Command

```bash
npm install
```

### Start Command

```bash
npm start
```

### Deployment Information

**Live Application:** Add deployed application URL.

**GitHub Repository:** Add repository URL.

---

# 🔒 26. Security Considerations

Security practices include:

- Store API keys in environment variables.
- Never expose secrets in frontend JavaScript.
- Never commit `.env` files.
- Validate incoming API requests.
- Handle errors safely.
- Use HTTPS in production.
- Implement secure authentication.
- Apply appropriate database access policies.
- Use Supabase Row Level Security.
- Keep project dependencies updated.

---

# ⚠️ 27. Current Limitations

1. Gemini API generation requires a valid API key.
2. Without an API key, demo generation is used.
3. Voice preview depends on browser-supported voices.
4. Current voice preview does not produce MP3 files.
5. Episode and settings persistence currently uses browser storage.
6. Supabase cloud integration needs to be implemented and verified.
7. Registration and login need to be implemented and verified.
8. Multi-device synchronization requires cloud database functionality.

---

# 🔮 28. Future Enhancements

## 1. Supabase Integration

Implement cloud-based PostgreSQL storage for user profiles, episodes and settings.

## 2. User Authentication

Implement registration, login, logout and session management.

## 3. Advanced AI Generation

Introduce advanced prompt templates and more flexible content generation.

## 4. AI Topic Recommendations

Recommend podcast topics based on user interests.

## 5. Downloadable Audio

Integrate a dedicated Text-to-Speech provider.

## 6. Multiple Voice Options

Provide different voice styles and languages.

## 7. Multilingual Podcast Generation

Support multiple languages for podcast creation.

## 8. Cloud Episode Library

Synchronize saved episodes across devices.

## 9. Advanced Analytics

Provide detailed episode statistics and generation history.

## 10. Podcast Export

Support PDF, DOCX and downloadable audio formats.

---

# 🎓 29. Educational Outcomes

This project demonstrates practical knowledge of:

- Frontend web development.
- Backend development.
- REST API communication.
- JavaScript programming.
- Node.js application development.
- Express.js server architecture.
- Generative AI integration.
- Prompt engineering.
- Browser Speech Synthesis.
- Application design.
- API testing.
- Version control using Git and GitHub.

---

# 🏁 30. Conclusion

PodcastCreator AI demonstrates how Artificial Intelligence and modern web technologies can simplify podcast content creation.

The platform provides a modern dashboard, topic-based script generation, configurable content settings, optional Gemini API integration, browser-based voice preview, episode management and analytics.

The project establishes a foundation for a complete AI-powered podcast production platform.

Future development will focus on secure user authentication, Supabase PostgreSQL integration, cloud-based episode storage, advanced AI capabilities and downloadable audio generation.

The ultimate goal is to make podcast creation smarter, faster and more accessible.

---

# 📚 31. References and Documentation

1. Google Gemini API:
   https://ai.google.dev/gemini-api/docs

2. Node.js:
   https://nodejs.org/docs/latest/api/

3. Express.js:
   https://expressjs.com/

4. MDN Web Documentation:
   https://developer.mozilla.org/

5. Web Speech API:
   https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API

6. Supabase:
   https://supabase.com/docs

7. PostgreSQL:
   https://www.postgresql.org/docs/

8. Git:
   https://git-scm.com/doc

9. GitHub:
   https://docs.github.com/

---

# 👨‍💻 Project Information

**Project:** PodcastCreator AI

**Category:** AI Integration-Based Project

**Domain:** Artificial Intelligence and Web Development

**Frontend:** HTML, CSS, JavaScript

**Backend:** Node.js, Express.js

**AI Integration:** Google Gemini API (Optional)

**Voice Preview:** Browser Speech Synthesis API

**Database:** Supabase PostgreSQL (Required integration pending verification)

**Repository:** YOUR_GITHUB_REPOSITORY_URL

**Live Demo:** YOUR_DEPLOYED_APPLICATION_URL

---

<p align="center">
  <strong>🎙️ PodcastCreator AI</strong>
</p>

<p align="center">
  Create. Generate. Listen.
</p>

<p align="center">
  Built to make podcast creation smarter and simpler.
</p>
