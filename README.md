# Dyrehøj staff app

Hours, schedule and wine guide for the team at Dyrehøj Vingaard. React + Vite, installable as a PWA.

    npm install
    npm run dev      # work on it: http://localhost:5173
    npm run build    # type-check and make the final version in dist/

- `src/data/store.tsx`: all reading and saving. Uses localStorage for now; this is where Supabase goes.
- `src/data/wines.ts`: starting wine texts. `src/data/learn.ts`: guest questions, wine words, vineyard facts.
- `src/data/tasks.ts`: the starting task list. `src/data/report.ts`: the sums behind the reports.
- `src/data/seed.ts`: made-up people and shifts.
- `src/pages/`: one file per screen. `scripts/make-icons.mjs` rebuilds the phone icons from the logo.

There is no real login yet: anyone can pick any person. Do not use it for real staff data before Supabase auth and row-level security are in place.
