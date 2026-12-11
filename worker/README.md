# InternHub AI chatbot – Cloudflare Worker

This folder has the small server for the AI chatbot.
The website sends a question to the Worker.
The Worker asks Google Gemini and sends the answer back.
The Gemini API key stays secret inside the Worker. It is never in the website code.

You only need a web browser. No command line, no Node, no npm.

---

## 1. Get a Gemini API key

1. Go to https://aistudio.google.com/apikey
2. Sign in with a Google account.
3. Click **Create API key**.
4. Copy the key. Keep it private. Do not put it in any file in this repo.

## 2. Create a free Cloudflare account

1. Go to https://dash.cloudflare.com/sign-up
2. Sign up with your email and a password.
3. Confirm your email.

## 3. Create the Worker

1. In the Cloudflare dashboard, open **Workers & Pages** (left menu, under Compute).
2. Click **Create application** (or **Create**).
3. Choose **Start with Hello World!** (a simple Worker template).
4. Give it a name, for example `internhub-chat`.
5. Click **Deploy**.

The button names can change a little. Look for "Hello World" and "Deploy".

## 4. Paste the code

1. On the page of your Worker, click **Edit code**.
2. Delete all the code in the editor.
3. Open `worker/worker.js` from this repo. Copy everything.
4. Paste it into the editor.
5. Click **Deploy** (top right).

## 5. Add the API key as a secret

1. Go back to your Worker page.
2. Open **Settings**.
3. Find **Variables and Secrets**. Click **Add**.
4. Type: choose **Secret** (not "Text").
5. Variable name: `GEMINI_API_KEY` (exactly like this).
6. Value: paste your Gemini API key.
7. Click **Deploy** (or **Save and deploy**).

A secret is hidden. Even you cannot read it back later. That is good.

## 6. Connect the website to the Worker

1. On the Worker page, copy the Worker URL.
   It looks like `https://internhub-chat.<your-account>.workers.dev`
2. Open `chatbot.js` in this repo.
3. At the top, paste the URL into `WORKER_URL`:

   ```js
   const WORKER_URL = "https://internhub-chat.<your-account>.workers.dev";
   ```

4. Save, commit and push. GitHub Pages updates the site.

## 7. Test it

1. Open the Worker URL in your browser.
   You should see `{"error":"not_allowed",...}`.
   That is correct: the Worker only answers the InternHub website. It means the Worker is running.
2. Open the live site: https://abdi045.github.io/school-project/Mychatbot.html
3. Ask: "Which internships are in The Hague?"
4. You should get an AI answer after a few seconds.
5. Local test: run the site with Live Server on port **5501**
   (`http://localhost:5501` or `http://127.0.0.1:5501`). Other ports are blocked.

Something wrong? In Cloudflare open your Worker and look at **Logs** (or **Observability**).
The Worker writes short error messages there. It never logs the key.

| Error the site gets | What it means |
| --- | --- |
| `not_allowed` | The page is not on the allowed list (see `ALLOWED_ORIGINS` in worker.js). |
| `bad_request` | The question is empty or too long (max 500 characters). |
| `rate_limited` | Too many questions (10 per minute), or the free Gemini limit is reached. |
| `ai_error` | No key, wrong key, or Gemini had a problem. Check the secret name. |

## 8. Good to know

- **Free tier = no personal data.** On the free Gemini tier, Google may use the questions to improve its products. Do not type names, emails, phone numbers or student numbers into the chatbot.
- **Daily limits.** The free tier has a limit per minute and per day. When the limit is reached, the Worker returns `rate_limited`.
- **Fallback.** If the Worker or Gemini does not work, the website falls back to the simple (non-AI) chatbot.
- **Facts come from `knowledge.json`.** The Worker downloads it from the live site and keeps it for 10 minutes. After you change internships, wait about 10 minutes.
- **Change settings** at the top of `worker.js` (section 1). After every change: paste the code again and click **Deploy**.
