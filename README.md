# Forkcast

A personal weekly meal planner. Build a 7-day plan from your own recipe bank, track macros against daily targets, and let AI do the tedious work of importing recipes from the web.

![App overview](assets/overview.png)

## What it does

- **Recipe bank** — save recipes manually or import them straight from a URL. AI reads the page and fills in ingredients, macros, and instructions for you.
- **Web search** — search for recipes by name or cuisine and pick from results without leaving the app.
- **Weekly planner** — drag recipes into a 7-day grid across breakfast, lunch, dinner, and snacks.
- **Macro tracking** — set daily targets and see how each day stacks up as you fill the plan.
- **Grocery list** — generate a shopping list from the week's plan, with optional Notion export.

## Screenshots

### Weekly planner
![Weekly planner](assets/planner.png)

### Recipe bank
![Recipe bank](assets/recipes.png)

### Importing a recipe
![Recipe search](assets/import-search.png)
![Recipe review](assets/import-review.png)  

### Grocery list
![Grocery list](assets/grocery.png)

## Running locally

### Prerequisites

- Node 24
- A [Supabase](https://supabase.com) project
- An [Anthropic](https://console.anthropic.com) API key
- Optionally, a [Tavily](https://tavily.com) API key for faster recipe search

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy the example file and fill in your keys:

```bash
cp .env.example .env.local
```

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project → Settings → API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Same page, "publishable" key |
| `SUPABASE_SECRET_KEY` | Same page, "secret" key |
| `ANTHROPIC_API_KEY` | [console.anthropic.com](https://console.anthropic.com) → API Keys |
| `RECIPE_SEARCH_PROVIDERS` | Comma-separated priority list — e.g. `tavily,claude` or just `claude` |
| `TAVILY_API_KEY` | [tavily.com](https://tavily.com) (optional, for faster search) |

### 3. Push the database schema

```bash
npx supabase db push
```

This applies the migrations in `supabase/migrations/` to your Supabase project.

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Cloudflare Workers

The app deploys to Cloudflare Workers via the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). Config lives in `wrangler.jsonc` and `open-next.config.ts`.

### 1. Log in to Cloudflare

```bash
npx wrangler login
```

### 2. Add secrets

Each command prompts you to paste the value:

```bash
npx wrangler secret put SUPABASE_SECRET_KEY
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler secret put RECIPE_SEARCH_PROVIDERS
npx wrangler secret put TAVILY_API_KEY   # optional
```

The `NEXT_PUBLIC_*` variables are baked in at build time from `.env.local`, so they don't need to be added as secrets.

### 3. Deploy

```bash
npm run deploy
```

This builds the app and publishes it to `https://forkcast.<your-subdomain>.workers.dev`.

### 4. Allow the URL in Supabase

In Supabase → Authentication → URL Configuration, set the Site URL (or add a Redirect URL) to your Workers URL so login works in production.

### Testing locally in the Workers runtime

```bash
npm run preview
```

Runs the production build locally on [http://localhost:8787](http://localhost:8787), using Cloudflare's runtime instead of Node.

> Note: OpenNext's support for Next.js 16 `proxy.ts` (used here for auth) is marked experimental. After deploying, sanity-check that logging in and out works.
