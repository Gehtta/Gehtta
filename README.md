# Gehtta (web app)

Blind speed dating for African women. Next.js 16, React 19, Tailwind 4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. `/style-guide` shows the colours, type and buttons.

To see the switches used while building ("Viewing as woman", "Simulate they
reveal"), copy `.env.example` to `.env.local` and set
`NEXT_PUBLIC_SHOW_DEMO_TOOLS=true`. Keep it off on the live site.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/app` | One folder per screen |
| `src/components/landing` | The landing page, one file per section |
| `src/components/layout` | Landing menu, and the fixed menu on wide screens |
| `src/lib/style.ts` | Survey scoring. The backend's `quiz.ts` holds the same thing |
| `src/lib/journey.ts` | Where someone is, kept in the browser until accounts are connected |
| `src/data/talk-topics.ts` | Things to talk about in a voice intro |
| `src/components/ui` | Inputs, code boxes, logo |
| `src/app/globals.css` | Colours, fonts, buttons |

## Colours

| Name | Use |
| --- | --- |
| `bg` `accent-soft` `accent-mid` `accent-primary` | Backgrounds and buttons. Always dark (`ink`) text on top. |
| `accent-strong` | Icons, links and selected states on light backgrounds |
| `ink` `ink-muted` | Text |

## Not connected yet

The screens use example data. Sign up, profile, NIN check, events, matches and
payments still need connecting to the backend (Gehtta-Backend).
