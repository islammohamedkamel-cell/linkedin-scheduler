# LinkedAI — LinkedIn Post Generator powered by Claude

Generate and publish LinkedIn posts using Claude AI, authenticated via LinkedIn OAuth 2.0.

---

## Prerequisites

- Node.js 18+
- A LinkedIn Developer App (you have this ✓)
- An Anthropic API key

---

## Setup

### 1. Configure your LinkedIn App

In the [LinkedIn Developer Portal](https://www.linkedin.com/developers/apps), for your app:

1. Go to **Auth** tab
2. Add this Redirect URL:
   ```
   http://localhost:3000/auth/linkedin/callback
   ```
3. Under **Products**, request access to:
   - **Sign In with LinkedIn using OpenID Connect** (for profile/auth)
   - **Share on LinkedIn** (for posting — requires app review)

> ⚠️ The `w_member_social` scope (posting) requires LinkedIn to approve your app.
> For testing, you can use your own account as an authorized test user under **Settings → App Members**.

---

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and fill in:

```env
LINKEDIN_CLIENT_ID=your_client_id_here
LINKEDIN_CLIENT_SECRET=your_client_secret_here
REDIRECT_URI=http://localhost:3000/auth/linkedin/callback
ANTHROPIC_API_KEY=your_anthropic_api_key_here
SESSION_SECRET=any_random_string_here
```

### 4. Run the app

```bash
npm start
# or for auto-reload during development:
npm run dev
```

Visit **http://localhost:3000**

---

## How it works

1. User visits the landing page and clicks "Connect with LinkedIn"
2. LinkedIn OAuth 2.0 flow authenticates the user and returns an access token
3. User enters a topic, selects tone and length
4. Claude generates a polished LinkedIn post
5. User can edit the post, copy it, or publish directly to LinkedIn

---

## Project Structure

```
linkedin-claude-app/
├── server.js          # Express server, OAuth flow, API routes
├── package.json
├── .env.example       # Environment variable template
└── public/
    ├── index.html     # Landing / sign-in page
    └── app.html       # Main post generation UI
```

---

## API Routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/auth/linkedin` | Start OAuth flow |
| GET | `/auth/linkedin/callback` | OAuth callback |
| GET | `/auth/logout` | Clear session |
| GET | `/api/me` | Get current user profile |
| POST | `/api/generate` | Generate post with Claude |
| POST | `/api/publish` | Publish post to LinkedIn |

---

## Deploying to Production

1. Update `REDIRECT_URI` to your production domain
2. Add the production redirect URI in LinkedIn Developer Portal
3. Set `cookie: { secure: true }` in `express-session` config (requires HTTPS)
4. Use a proper session store (e.g. `connect-redis`) instead of in-memory sessions

---

## Troubleshooting

**"auth_failed" on callback**: Double-check your `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`, and that the redirect URI matches exactly in both `.env` and the LinkedIn portal.

**Post fails to publish**: Ensure your LinkedIn app has been granted the `w_member_social` scope. You may need to add yourself as an authorized test user in the portal.

**"Not authenticated" errors**: Sessions are stored in memory by default — they reset on server restart.
