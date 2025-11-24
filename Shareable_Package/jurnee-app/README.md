# Jurnee Career OS

A multi-page Next.js experience that captures the full product spec for the Jurnee startup: golden sidebar navigation, calm turquoise workspace panels, AI mentor agent, job search map, progress widgets, and mocked AI/data backends ready to plug into Gemini or OpenAI.

## Highlights
- **Golden sidebar layout** with icon-only navigation, tooltips, and active state per page.
- **Adaptive theming** powered by `next-themes` with light/dark toggle plus an AI agent panel that always renders in the opposite palette for contrast.
- **Global AI mentor** (`JurneeAgentDock`) that floats like Notion AI, can dock into a sidebar/avatar mode, and talks through `/api/chat` (mocked but ready for OpenAI).
- **Home** motto hero, CTA to chat, progress-map empty/filled states, and workspace previews with hover zoom.
- **Profile** identity card + LOOKING FOR module, smart file-tagging via `/api/files`, filters, and upload prompts.
- **Workspace** split view (60/40) with reorder toggle, max-two tabs, compare modal, Notion-like notes editor, circular resource pills, job search filters, map view, and “Pin to Workspace” → Live Application Blueprint workflow.
- **Progress Map / StrategicTree** draggable widget grid using `@dnd-kit`, with Market Velocity Score widget, learning momentum chart (`recharts`), and popup details (mock interview prompts).
- **Settings** toggles for theme defaults, AI/file permissions, and API key placeholders.
- **API routes** for chat, job search, and file analysis with clear comments for wiring real models/scrapers.

## Tech Stack
- Next.js 16 (App Router, TypeScript, React 19)
- Tailwind CSS v4 with custom CSS variables for gold/turquoise palette
- next-themes, framer-motion, lucide-react
- @dnd-kit/core + sortable for draggable widgets
- recharts for mini analytics
- react-simple-maps for US job map (mock markers)

## Local Development
```bash
npm install
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) to explore the app. All major pages are routed:
- `/` Home
- `/workspace`
- `/progress-map`
- `/profile`
- `/settings`

## Environment Variables
The project runs fully mocked, but you can opt into real AI calls.

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Enables real chat completions through `/api/chat` (model: `gpt-4o-mini`). |
| `GEMINI_API_KEY` | Placeholder for future Gemini hookup (not invoked yet). |

Add them to a `.env.local` file for local dev and to Vercel Project → Settings → Environment Variables for prod.

## Deployment (Vercel)
1. **Create repo** and push this folder (e.g., GitHub).
2. **Create a new Vercel project** and import the repo.
3. **Framework preset**: Next.js (auto-detected). Build command `npm run build`, output `.next` (defaults).
4. **Environment vars**: add any API keys before deploying.
5. **Deploy**. Vercel provides a preview and a production domain. Because the project uses only standard Next.js features + edge-safe APIs, no extra config needed.

## Testing Notes
- Use the “Chat with Jurnee” button on Home or the floating AI button to open the dock.
- In Workspace → Job list, hit “Pin to Workspace” to see Live Application Blueprints appear under the notes.
- Switch the job panel to Map mode to view mock markers in the US map.
- Drag widgets around on `/progress-map`; click a widget to pop it open with additional context.

## Known Enhancements
- Replace the mock AI/job/file responses with real integrations once credentials and external scraping permissions are available.
- Persist “AI & Data Controls” toggles and workspace layout order to storage or a backend when multi-user auth is introduced.
