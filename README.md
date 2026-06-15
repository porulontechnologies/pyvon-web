# Pyvon Tech — Battery Management System Website

Full-stack website for Pyvon Tech, a Battery Management System (BMS) company.
Built with the MERN stack (React + Express + Node.js) and Supabase as the database.
Includes a built-in Admin CMS so non-technical staff can edit every page.

---

## Tech Stack

| Layer      | Technology                               |
|------------|------------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS             |
| Backend    | Node.js, Express                         |
| Database   | Supabase (PostgreSQL)                    |
| Auth       | Supabase Auth (email/password)           |
| Deployment | Render (Web Service + Static Site)       |

---

## Project Structure

```
pyvon-web/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── components/      # Navbar, Footer, PageLoader
│   │   ├── context/         # AuthContext, ContentContext
│   │   ├── lib/             # supabase.js, api.js, defaultContent.js
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── About.jsx
│   │       ├── Services.jsx
│   │       ├── Technology.jsx
│   │       ├── Contact.jsx
│   │       └── admin/       # AdminLogin, AdminLayout, Dashboard, PageEditor, Messages
├── server/                  # Express API
│   ├── routes/              # content.js, contact.js
│   ├── middleware/          # auth.js (admin JWT check)
│   ├── lib/                 # supabase.js (service role client)
│   └── index.js
├── supabase_schema.sql      # Run once in Supabase SQL Editor
├── .env.example             # Copy to .env and fill in values
└── package.json             # Root scripts (dev, build, install:all)
```

---

## Part A — Local Desktop Setup

### Prerequisites

- [Node.js 18+](https://nodejs.org) installed on your machine
- [Git](https://git-scm.com) installed
- A free [Supabase](https://supabase.com) account

---

### Step 1 — Supabase Setup

1. Go to [supabase.com](https://supabase.com) → **New Project** → give it a name (e.g. `pyvon-tech`) and choose a region.
2. Wait for the project to initialize (~1 minute), then go to  
   **Project Settings → API** and copy:
   - **Project URL** (looks like `https://xxxx.supabase.co`)
   - **anon / public** key
   - **service_role** key *(keep this secret — server-side only)*
3. Go to **SQL Editor → New Query**, paste the full contents of `supabase_schema.sql`, and click **Run**.
4. Go to **Authentication → Users → Add user (with password)** and create your admin account  
   (e.g. email: `admin@pyvontech.io`, choose a strong password).
5. Copy the new user's **UUID** shown in the Users table, then run this in the SQL Editor:
   ```sql
   INSERT INTO admins (user_id) VALUES ('paste-your-user-uuid-here');
   ```

---

### Step 2 — Clone & Configure Environment

```bash
# Clone the repository (or open the folder you already have)
git clone https://github.com/your-username/pyvon-web.git
cd pyvon-web

# Copy the example env file
cp .env.example .env
```

Open `.env` in any text editor and fill in your values:

```env
# ── Server ─────────────────────────────────────────────────────
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

PORT=5000
CLIENT_URL=http://localhost:5173

# ── Client (Vite reads VITE_ prefix) ───────────────────────────
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
VITE_API_URL=/api
```

> **Important:** `.env` must live in the **project root** (same folder as this README).  
> Never commit `.env` to Git — it is already listed in `.gitignore`.

---

### Step 3 — Install Dependencies

```bash
# Installs packages for root, server, and client in one command
npm run install:all
```

---

### Step 4 — Run in Development Mode

```bash
# Starts both the Express API (port 5000) and Vite dev server (port 5173) together
npm run dev
```

Open these URLs in your browser:

| URL | What it is |
|-----|-----------|
| http://localhost:5173 | Public website |
| http://localhost:5173/admin/login | Admin CMS login |
| http://localhost:5000/api/health | API health check |

---

### Admin CMS Usage (Local)

1. Go to `http://localhost:5173/admin/login` and sign in with the credentials you created in Step 1.
2. The **Dashboard** shows all five editable pages.
3. Click **Edit Content** on any page → edit any field → click **Save Changes**.
4. Changes write to Supabase instantly and go live on next page load.
5. Click **Messages** in the sidebar to read contact form submissions.

---

---

## Part B — Deploying to Render (via GitHub)

Render deploys directly from a GitHub repository. You need to push your code to GitHub first, then create two Render services — one for the Express API and one for the React frontend.

---

### Step 1 — Push Project to GitHub

```bash
# 1. Initialise git (skip if already done)
git init

# 2. Create a .gitignore so secrets and build files are excluded
# The file should already exist — verify it contains at minimum:
#   .env
#   node_modules/
#   client/dist/

# 3. Stage and commit all source files
git add .
git commit -m "Initial commit — Pyvon Tech website"

# 4. Create a new repository on GitHub:
#    github.com → New repository → name it "pyvon-web" → Create (do NOT add README)

# 5. Link and push
git remote add origin https://github.com/your-username/pyvon-web.git
git branch -M main
git push -u origin main
```

Verify the push succeeded by opening your GitHub repo in the browser — you should see all project files.

---

### Step 2 — Create a Render Account

1. Go to [render.com](https://render.com) → **Get Started for Free**.
2. Sign up with GitHub (recommended — this makes connecting repos seamless).
3. Authorise Render to access your GitHub account when prompted.

---

### Step 3 — Deploy the Express API (Web Service)

1. In Render Dashboard → click **New +** → **Web Service**.
2. Under **Connect a repository**, find and select `pyvon-web`, then click **Connect**.
3. Fill in the service settings:

   | Setting           | Value                   |
   |-------------------|-------------------------|
   | **Name**          | `pyvon-api`             |
   | **Region**        | Choose closest to you   |
   | **Branch**        | `main`                  |
   | **Root Directory**| `server`                |
   | **Runtime**       | `Node`                  |
   | **Build Command** | `npm install`           |
   | **Start Command** | `node index.js`         |
   | **Instance Type** | Free *(or Starter for always-on)* |

4. Scroll down to **Environment Variables** → click **Add Environment Variable** for each:

   | Key                         | Value                              |
   |-----------------------------|------------------------------------|
   | `SUPABASE_URL`              | `https://xxxx.supabase.co`         |
   | `SUPABASE_SERVICE_ROLE_KEY` | your service role key              |
   | `CLIENT_URL`                | `https://pyvon-web.onrender.com`   |
   | `NODE_ENV`                  | `production`                       |

   > Note: `CLIENT_URL` is the URL of your frontend (Step 4 below). You can set a placeholder for now and update it after the frontend is deployed.

5. Click **Create Web Service**.
6. Render will install dependencies and start the server. Wait for the status to show **Live**.
7. **Copy the service URL** — it will look like `https://pyvon-api.onrender.com`. You'll need it in Step 4.

---

### Step 4 — Deploy the React Frontend (Static Site)

1. In Render Dashboard → click **New +** → **Static Site**.
2. Select the same `pyvon-web` repository → click **Connect**.
3. Fill in the settings:

   | Setting           | Value                          |
   |-------------------|--------------------------------|
   | **Name**          | `pyvon-web`                    |
   | **Branch**        | `main`                         |
   | **Root Directory**| `client`                       |
   | **Build Command** | `npm install && npm run build` |
   | **Publish Directory** | `dist`                     |

4. Scroll down to **Environment Variables** → add:

   | Key                      | Value                                      |
   |--------------------------|--------------------------------------------|
   | `VITE_SUPABASE_URL`      | `https://xxxx.supabase.co`                 |
   | `VITE_SUPABASE_ANON_KEY` | your anon / public key                     |
   | `VITE_API_URL`           | `https://pyvon-api.onrender.com/api`       |

5. Scroll down to **Redirects/Rewrites** → click **Add Rule**:

   | Source | Destination    | Action  |
   |--------|----------------|---------|
   | `/*`   | `/index.html`  | Rewrite |

   This is required so React Router handles client-side navigation correctly.

6. Click **Create Static Site**.
7. Render will build the React app. Wait for the status to show **Live**.
8. **Copy the site URL** — it will look like `https://pyvon-web.onrender.com`.

---

### Step 5 — Update CORS on the API

Now that you have the real frontend URL, go back to the API service:

1. Render Dashboard → click `pyvon-api` → **Environment**.
2. Find `CLIENT_URL` and update its value to the exact frontend URL (no trailing slash):
   ```
   https://pyvon-web.onrender.com
   ```
3. Click **Save Changes** — Render will automatically redeploy the API.

---

### Step 6 — Verify the Live Deployment

Open your browser and test:

| URL | Expected result |
|-----|----------------|
| `https://pyvon-web.onrender.com` | Home page loads |
| `https://pyvon-web.onrender.com/about` | About page loads |
| `https://pyvon-web.onrender.com/admin/login` | Admin login page |
| `https://pyvon-api.onrender.com/api/health` | `{"status":"ok", ...}` JSON |

Log into the admin panel with your Supabase credentials and save a content change — it should go live immediately.

---

### Automatic Deployments (CD)

Every time you push a commit to the `main` branch on GitHub, **both Render services redeploy automatically** — no manual steps needed.

```bash
# Make a change, then:
git add .
git commit -m "Update homepage hero text"
git push origin main
# Render picks this up and redeploys within ~2 minutes
```

To trigger a manual redeploy without a code change:  
**Render Dashboard → select service → Manual Deploy → Deploy latest commit**

---

### Free Tier Notes

| Limitation | Detail |
|-----------|--------|
| **Spin-down** | Free Web Services sleep after 15 min of inactivity. First request after sleep takes ~30 s to wake up. Upgrade to Starter ($7/mo) for always-on. |
| **Build minutes** | 500 free build minutes/month — more than enough for a typical project. |
| **Bandwidth** | 100 GB/month on the free Static Site plan. |

---

## Environment Variable Reference

| Variable                    | Used by        | Description                               |
|-----------------------------|----------------|-------------------------------------------|
| `SUPABASE_URL`              | Server         | Supabase project REST endpoint            |
| `SUPABASE_SERVICE_ROLE_KEY` | Server         | Full-access key — never expose to browser |
| `PORT`                      | Server         | Express listen port (default 5000)        |
| `CLIENT_URL`                | Server         | Allowed CORS origin (frontend URL)        |
| `VITE_SUPABASE_URL`         | Client (build) | Supabase URL for browser client           |
| `VITE_SUPABASE_ANON_KEY`    | Client (build) | Row-Level-Security safe public key        |
| `VITE_API_URL`              | Client (build) | Base URL of the Express API               |

---

## Pages

| Route               | Description                                    |
|---------------------|------------------------------------------------|
| `/`                 | Home — hero, stats, services, CTA              |
| `/about`            | About — story, mission/vision, team            |
| `/services`         | Services — product tiers, pricing, add-ons     |
| `/technology`       | Technology — pillars, spec table, architecture |
| `/contact`          | Contact — form + contact info                  |
| `/admin/login`      | Admin sign-in                                  |
| `/admin`            | Admin dashboard                                |
| `/admin/edit/:page` | Inline CMS editor for each page                |
| `/admin/messages`   | View contact form submissions                  |

---

## License

MIT — Pyvon Tech, 2026.
