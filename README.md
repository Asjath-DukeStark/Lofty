<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1P4o4clCemcmP_0F0gvfvGOpYIOWNmcJ1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## Skin consultant

The skin consultant calls Gemini from `api/beauty-advice.ts` on the server. Set `GEMINI_API_KEY` in the Vercel project's environment variables. Never commit it, and never give it a `VITE_` prefix, which would publish it. `npm run dev` does not run the `api` folder; use `vercel dev` for that.
