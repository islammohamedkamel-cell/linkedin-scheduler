import express from "express";
import session from "express-session";
import axios from "axios";
import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cron from "node-cron";
import { randomUUID } from "crypto";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(
  session({
    secret: process.env.SESSION_SECRET || "linkedin-claude-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 },
  })
);

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const LINKEDIN_CLIENT_ID = process.env.LINKEDIN_CLIENT_ID;
const LINKEDIN_CLIENT_SECRET = process.env.LINKEDIN_CLIENT_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI || "http://localhost:3000/auth/linkedin/callback";
const SCOPES = "openid profile email w_member_social";

// ── In-memory store ──────────────────────────────────────────────────────────
const scheduledPosts = [];
const cronJobs = {};

// ── LinkedIn publish helper ──────────────────────────────────────────────────
async function publishToLinkedIn(accessToken, profileId, content) {
  await axios.post(
    "https://api.linkedin.com/v2/ugcPosts",
    {
      author: `urn:li:person:${profileId}`,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text: content },
          shareMediaCategory: "NONE",
        },
      },
      visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0",
      },
    }
  );
}

// ── Cron scheduler ───────────────────────────────────────────────────────────
function schedulePost(post) {
  const date = new Date(post.scheduledAt);
  const expr = `${date.getSeconds()} ${date.getMinutes()} ${date.getHours()} ${date.getDate()} ${date.getMonth() + 1} *`;

  const task = cron.schedule(expr, async () => {
    try {
      await publishToLinkedIn(post.accessToken, post.profileId, post.content);
      post.status = "published";
      console.log(`✅ Post ${post.id} published`);
    } catch (err) {
      post.status = "failed";
      console.error(`❌ Post ${post.id} failed:`, err.message);
    } finally {
      task.stop();
      delete cronJobs[post.id];
    }
  });

  cronJobs[post.id] = task;
}

function sanitize(p) {
  const { accessToken, ...safe } = p;
  return safe;
}

// ── Auth ─────────────────────────────────────────────────────────────────────
app.get("/auth/linkedin", (req, res) => {
  const params = new URLSearchParams({
    response_type: "code",
    client_id: LINKEDIN_CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    state: Math.random().toString(36).substring(7),
  });
  res.redirect(`https://www.linkedin.com/oauth/v2/authorization?${params}`);
});

app.get("/auth/linkedin/callback", async (req, res) => {
  const { code, error } = req.query;
  if (error) return res.redirect("/?error=auth_denied");
  try {
    const tokenRes = await axios.post(
      "https://www.linkedin.com/oauth/v2/accessToken",
      new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: REDIRECT_URI,
        client_id: LINKEDIN_CLIENT_ID,
        client_secret: LINKEDIN_CLIENT_SECRET,
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );
    req.session.accessToken = tokenRes.data.access_token;
    const profileRes = await axios.get("https://api.linkedin.com/v2/userinfo", {
      headers: { Authorization: `Bearer ${req.session.accessToken}` },
    });
    req.session.profile = {
      id: profileRes.data.sub,
      name: profileRes.data.name,
      picture: profileRes.data.picture,
      email: profileRes.data.email,
    };
    res.redirect("/app");
  } catch (err) {
    console.error("Auth error:", err.response?.data || err.message);
    res.redirect("/?error=auth_failed");
  }
});

app.get("/auth/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

// ── API ───────────────────────────────────────────────────────────────────────

app.get("/api/token", (req, res) => res.json({ token: req.session.accessToken }));

app.get("/api/me", (req, res) => {
  if (!req.session.accessToken) return res.json({ authenticated: false });
  res.json({ authenticated: true, profile: req.session.profile });
});

app.post("/api/generate", async (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });
  const { topic, tone, length } = req.body;
  if (!topic) return res.status(400).json({ error: "Topic is required" });
  try {
    const toneMap = { professional: "professional and authoritative", casual: "conversational and approachable", inspirational: "motivational and inspiring", educational: "informative and educational" };
    const lengthMap = { short: "2-3 short paragraphs (under 500 characters)", medium: "3-4 paragraphs (500-1000 characters)", long: "4-5 paragraphs with a story arc (1000-1500 characters)" };
    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1000,
      messages: [{ role: "user", content: `Write a LinkedIn post about: "${topic}"\n\nTone: ${toneMap[tone] || "professional"}\nLength: ${lengthMap[length] || "medium"}\n\nGuidelines:\n- Start with a hook that grabs attention\n- Use line breaks for readability\n- Add 3-5 relevant hashtags at the end\n- Do NOT use markdown formatting like ** or ##\n- Write in first person\n- Make it feel authentic\n\nReturn only the post content, nothing else.` }],
    });
    res.json({ post: message.content[0].text });
  } catch (err) {
    console.error("Generate error:", err.message);
    res.status(500).json({ error: "Failed to generate post" });
  }
});

app.post("/api/publish", async (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "Content is required" });
  try {
    await publishToLinkedIn(req.session.accessToken, req.session.profile.id, content);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.response?.data?.message || "Failed to publish post" });
  }
});

// ── Scheduler API ─────────────────────────────────────────────────────────────
app.post("/api/schedule", (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });
  const { content, scheduledAt } = req.body;
  if (!content || !scheduledAt) return res.status(400).json({ error: "Content and scheduledAt are required" });
  const schedDate = new Date(scheduledAt);
  if (schedDate <= new Date()) return res.status(400).json({ error: "Scheduled time must be in the future" });

  const post = {
    id: randomUUID(),
    content,
    scheduledAt,
    status: "scheduled",
    profileId: req.session.profile.id,
    profileName: req.session.profile.name,
    accessToken: req.session.accessToken,
    createdAt: new Date().toISOString(),
    source: "single",
  };

  scheduledPosts.push(post);
  schedulePost(post);
  res.json({ success: true, post: sanitize(post) });
});

app.get("/api/scheduled", (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });
  const posts = scheduledPosts
    .filter((p) => p.profileId === req.session.profile.id)
    .map(sanitize)
    .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));
  res.json({ posts });
});

app.delete("/api/scheduled/:id", (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });
  const idx = scheduledPosts.findIndex((p) => p.id === req.params.id && p.profileId === req.session.profile.id);
  if (idx === -1) return res.status(404).json({ error: "Post not found" });
  const post = scheduledPosts[idx];
  if (post.status !== "scheduled") return res.status(400).json({ error: "Only scheduled posts can be cancelled" });
  if (cronJobs[post.id]) { cronJobs[post.id].stop(); delete cronJobs[post.id]; }
  post.status = "cancelled";
  res.json({ success: true });
});

app.put("/api/scheduled/:id", (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });
  const post = scheduledPosts.find((p) => p.id === req.params.id && p.profileId === req.session.profile.id);
  if (!post) return res.status(404).json({ error: "Post not found" });
  if (post.status !== "scheduled") return res.status(400).json({ error: "Only scheduled posts can be edited" });
  if (req.body.content) post.content = req.body.content;
  res.json({ success: true, post: sanitize(post) });
});

// ── Monthly Planner API ───────────────────────────────────────────────────────
app.post("/api/monthly/generate", async (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });

  const { niche, tone, startDate, postTime } = req.body;
  if (!niche || !startDate || !postTime) return res.status(400).json({ error: "Niche, startDate and postTime are required" });

  try {
    // Step 1: Generate 30 unique topics
    console.log("🧠 Generating 30 topics for niche:", niche);
    const topicsMsg = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 2000,
      messages: [{
        role: "user",
        content: `You are a LinkedIn content strategist. Generate exactly 30 unique, engaging LinkedIn post topics for someone in the "${niche}" niche.

Requirements:
- Each topic must be completely different from the others
- Topics should be specific, not generic
- Mix of: lessons learned, tips, insights, stories, trends, opinions, how-tos
- Tone: ${tone || "professional"}
- Each topic on a new line, numbered 1-30
- Just the topic title/idea, no extra explanation

Return ONLY the numbered list, nothing else.`
      }],
    });

    const topicsText = topicsMsg.content[0].text;
    const topics = topicsText.split("\n")
      .filter(line => line.match(/^\d+\./))
      .map(line => line.replace(/^\d+\.\s*/, "").trim())
      .slice(0, 30);

    if (topics.length < 30) throw new Error(`Only got ${topics.length} topics, expected 30`);

    // Step 2: Generate all 30 posts
    console.log("✍️ Generating 30 posts...");
    const posts = [];

    for (let i = 0; i < 30; i++) {
      const postMsg = await anthropic.messages.create({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 800,
        messages: [{
          role: "user",
          content: `Write a LinkedIn post about: "${topics[i]}"

Niche: ${niche}
Tone: ${tone || "professional"}
Length: 3-4 paragraphs (500-900 characters)

Guidelines:
- Start with a strong hook
- Use line breaks for readability
- Add 3-5 relevant hashtags at the end
- Do NOT use markdown formatting like ** or ##
- Write in first person
- Feel authentic and personal

Return only the post content, nothing else.`
        }],
      });

      // Calculate scheduled date (startDate + i days at postTime)
      const [hours, minutes] = postTime.split(":").map(Number);
      const schedDate = new Date(startDate);
      schedDate.setDate(schedDate.getDate() + i);
      schedDate.setHours(hours, minutes, 0, 0);

      posts.push({
        day: i + 1,
        topic: topics[i],
        content: postMsg.content[0].text,
        scheduledAt: schedDate.toISOString(),
      });

      console.log(`✅ Generated post ${i + 1}/30`);
    }

    res.json({ success: true, posts });
  } catch (err) {
    console.error("Monthly generate error:", err.message);
    res.status(500).json({ error: err.message || "Failed to generate monthly posts" });
  }
});

app.post("/api/monthly/schedule", (req, res) => {
  if (!req.session.accessToken) return res.status(401).json({ error: "Not authenticated" });

  const { posts } = req.body;
  if (!posts || !Array.isArray(posts)) return res.status(400).json({ error: "Posts array required" });

  const scheduled = [];

  for (const p of posts) {
    const schedDate = new Date(p.scheduledAt);
    if (schedDate <= new Date()) continue; // skip past dates

    const post = {
      id: randomUUID(),
      content: p.content,
      topic: p.topic,
      day: p.day,
      scheduledAt: p.scheduledAt,
      status: "scheduled",
      profileId: req.session.profile.id,
      profileName: req.session.profile.name,
      accessToken: req.session.accessToken,
      createdAt: new Date().toISOString(),
      source: "monthly",
    };

    scheduledPosts.push(post);
    schedulePost(post);
    scheduled.push(sanitize(post));
  }

  console.log(`📅 Scheduled ${scheduled.length} monthly posts`);
  res.json({ success: true, count: scheduled.length, posts: scheduled });
});

// ── Pages ─────────────────────────────────────────────────────────────────────
app.get("/app", (req, res) => {
  if (!req.session.accessToken) return res.redirect("/");
  res.sendFile(path.join(__dirname, "public", "app.html"));
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));

