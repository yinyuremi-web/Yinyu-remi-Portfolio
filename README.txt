YINYU REMI AFANYU — PORTFOLIO + RAY (GROQ)

WHAT'S INCLUDED
- index.html — portfolio page
- style.css — responsive styling
- script.js — menu, WhatsApp contact form, Ray chat interface
- profile.jpg — your supplied, naturally cropped and lightly enhanced portrait
- api/chat.js — secure server-side Groq API integration
- package.json, vercel.json, .gitignore — deployment configuration

CONTACT DETAILS CONFIGURED
Email: yinyuremi@gmail.com
WhatsApp: +237 681 659 046

RAY / GROQ
Ray uses Groq's Chat Completions API. The model configured in api/chat.js is
llama-3.3-70b-versatile. Your Groq API key is NOT written into website files.

IMPORTANT SECURITY RULE
Never paste your Groq secret key into index.html, script.js, GitHub source files,
or this README. If you already exposed a key publicly, revoke it and create a new one.

PUBLISH WITH VERCEL (recommended for this version)
1. Extract this ZIP on your computer.
2. Create/sign in to GitHub and make a NEW repository for this portfolio.
3. Upload the CONTENTS of this folder to the repository (including the api folder
   and profile.jpg). Do not upload any .env file or API key.
4. Sign in to Vercel and choose Add New > Project.
5. Import your new GitHub repository and deploy it.
6. In Vercel, open your project > Settings > Environment Variables.
7. Add:
      Name: GROQ_API_KEY
      Value: paste your Groq secret key here
   Select Production (and Preview if you want), then save.
8. Redeploy the project so the environment variable is applied.
9. Open your Vercel website address and test Ray, the photo, email and WhatsApp links.

LOCAL PREVIEW
The static page can be previewed by opening index.html, but Ray's /api/chat
backend only works when deployed to Vercel (or run in a compatible serverless setup).
For local development, use Vercel CLI and set GROQ_API_KEY as a local environment
variable; do not put it in the frontend.

CONTACT FORM BEHAVIOUR
The contact form opens WhatsApp with the visitor's name, email and message filled in.
The visitor must press Send in WhatsApp. It does not silently send messages or store
visitor details on a server.

PROFILE PHOTO
Keep profile.jpg in the same folder as index.html. The page uses this filename.

PROFILE FACTS
CyberForge is described as in development. No unverified GitHub URL or certifications
are claimed. Add a confirmed GitHub profile URL when you recover and verify it.

OFFICIAL GROQ DOCUMENTATION
https://console.groq.com/docs/quickstart
https://console.groq.com/docs/api-reference
