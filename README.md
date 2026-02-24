# Startup Sim

A single-player, turn-based startup simulation built with Next.js and Supabase.
Inspired by the MIT CleanStart game. Each turn represents one business quarter.

## Setup

1. Clone the repo and install dependencies:
```bash
   npm install
```

2. Create a `.env.local` file in the root:
```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run the SQL in `supabase/migrations/001_init.sql` in your Supabase SQL Editor

4. Start the dev server:
```bash
   npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## What Was Built

- **Auth** — Email/password login and signup via Supabase Auth. Game state
  persists server-side and survives full page reloads.

- **Decision Panel** — Players set unit price, engineers to hire, sales staff
  to hire, and salary as a percentage of industry average each quarter.

- **Simulation Model** — Runs entirely server-side via Next.js Server Actions.
  Clients never compute outcomes. State is persisted to Supabase after every turn.

- **Dashboard** — Displays cash, revenue, net income, and headcount after each
  turn. Last 4 quarters shown in a history table.

- **Office Visualization** — A 30-desk grid where engineers (💻) and sales (📞)
  fill desks as headcount grows. Empty desks remain visible.

- **Win/Lose States** — Cash hitting zero triggers a bankruptcy screen. Reaching
  Year 10 with positive cash triggers a win screen showing cumulative profit.

## What Was Cut

- **Chart** — Replaced with a history table. The table communicates the same
  information (revenue, net income, cash per quarter) more reliably without
  adding a chart library dependency. A chart could be added with Recharts in
  roughly an hour.

- **Mobile layout** — The layout is functional on desktop. Mobile responsiveness
  was deprioritized in favor of completing all core simulation features.

- **Multiple concurrent games** — A user can only have one active game at a time.
  This simplified the data model and session logic significantly.

## Technical Decisions

**Turns are append-only.** Each quarter inserts a new row rather than updating
existing state. This means history is free — no separate history table needed —
and the current state is always the latest row. It also makes debugging trivial.

**Server Actions over API Routes.** Next.js Server Actions keep simulation logic
server-authoritative without the boilerplate of a separate API layer. The
`advanceTurn` action is the single entry point for all state mutation.

## Known Issues

- Email confirmation must be disabled in Supabase Auth settings for local
  development (Authentication → Providers → Email → Confirm email: off)
- The simulation model is intentionally simplified. Game balance may feel
  aggressive at high price points.

## Simulation Model Constants

No constants were modified from the spec. Default values:
- Starting cash: $1,000,000
- Starting engineers: 4, sales: 2
- Product quality: 50/100
- Industry avg salary: $30,000/quarter
- Hire cost: $5,000/person