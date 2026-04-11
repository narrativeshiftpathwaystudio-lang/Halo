# Cocoon to Butterfly — The 9 Stages of Transformation

A self-guided emotional and personal growth web application built with Next.js 14 and Tailwind CSS.

---

## Running Locally

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Steps

```bash
# From the repo root
cd cocoon-butterfly

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
cocoon-butterfly/
├── app/
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── globals.css         # Global styles, animations, utilities
│   ├── page.tsx            # Landing page
│   ├── dashboard/
│   │   └── page.tsx        # Main dashboard (all phases + stages)
│   └── stage/
│       └── [id]/
│           └── page.tsx    # Individual stage view
├── components/
│   ├── Particles.tsx       # Canvas-based floating particle effect
│   ├── ProgressBar.tsx     # 9-pip progress tracker
│   ├── StageCard.tsx       # Stage card (locked/unlocked/completed states)
│   └── TransformationTimeline.tsx  # Timeline view of completed stages
├── lib/
│   ├── stages.ts           # ← ALL stage content lives here (easy to edit)
│   └── useProgress.ts      # localStorage progress hook
├── tailwind.config.ts
└── package.json
```

---

## Editing Content

All stage titles, descriptions, and reflection prompts are in one place:

**`lib/stages.ts`**

Each stage object looks like this:

```typescript
{
  id: 1,
  title: "Recognize It",
  subtitle: "The first act of courage is seeing clearly.",
  phase: 1,
  phaseName: "Foundations",
  description: "...",
  prompts: [
    "Prompt 1...",
    "Prompt 2...",
    "Prompt 3...",
  ],
  symbol: "◎",
}
```

To add or remove prompts, change the description, or rename a stage — edit only this file.

---

## Features

- **9 stages** across 3 phases: Foundations → Metamorphosis → Guide
- **Progressive unlocking** — each stage unlocks only after the previous is completed
- **Visual states** — locked (dimmed), active (glow), completed (gold)
- **Journaling** — multi-line text saved automatically to localStorage
- **Progress bar** — 9-pip tracker with phase separators
- **Transformation Timeline** — review journal entries from completed stages
- **Particles effect** — floating gold/emerald particles on canvas
- **Completion animation** — special animated overlay for Stage 9 (Rebirth)
- **Responsive** — works on mobile and desktop
- **No backend** — fully local, persisted via localStorage

---

## Color Palette

| Name    | Hex       | Use                              |
|---------|-----------|----------------------------------|
| Navy    | `#0B1F3A` | Primary background               |
| Emerald | `#1F7A6C` | Active states, Phase 1 accent    |
| Gold    | `#D4AF37` | Completed states, CTAs, headings |
| White   | `#FFFFFF` | Body text, cards                 |

---

## Expanding to a Paid/Login Experience

The `useProgress` hook in `lib/useProgress.ts` is designed to be swapped out:

1. Replace `localStorage` reads/writes with API calls to your backend
2. Add authentication by wrapping the dashboard and stage routes
3. The stage data in `lib/stages.ts` can be fetched from a CMS (Sanity, Contentful, etc.)

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + custom CSS animations
- **State**: React `useState` + `useEffect` + `localStorage`
- **Fonts**: Cormorant Garamond (serif) + Inter (sans) via Google Fonts
- **No backend, no database, no auth required**
