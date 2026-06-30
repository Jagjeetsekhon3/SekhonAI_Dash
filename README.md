# Sekhon Dashboard (Next.js)

Control panel for your AI desk pet.

## Pages
- /dashboard  - talk to Sekhon, reminders, usage
- /settings   - voice (picker, speed, pitch), tone, behaviour toggles

## Run
    npm install
    cp .env.local.example .env.local   # fill in values
    npm run dev
    # open http://localhost:3000

## How it connects
- /api/chat     proxies to the Python brain (SEKHON_BRAIN_URL) - keeps it server-side
- /api/settings reads/writes the sekhon_settings table in Supabase

## Supabase table
Create a table `sekhon_settings` with a text primary key `id` and columns matching
DEFAULT_SETTINGS in lib/sekhon.js (or one JSONB column - adjust the lib accordingly).
If Supabase isn't configured, settings fall back to defaults and the UI still works.

## Status
[x] Settings panel (voice, tone, toggles)  <- the part you asked for
[x] Chat with the brain
[ ] Reminders (Features step)
[ ] Usage/cost tracking
[ ] Public landing page
