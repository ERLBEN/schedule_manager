# Schedule Manager – Vercel starter

A simple HTML/CSS/JavaScript starter with Vercel serverless API routes and an optional Supabase database/storage connection. Merge these files into your existing Schedule Manager project; preserve your original design and features.

## Requirements
- Node.js LTS and npm
- Vercel account and CLI
- Supabase project (for database/storage features)

## Run locally
1. Open this folder in VS Code.
2. Run `npm.cmd install`
3. Install the CLI if needed: `npm.cmd install -g vercel`
4. Run `vercel dev`
5. Open the local URL printed in the terminal.

## Supabase
1. Create a Supabase project.
2. Run `supabase/schema.sql` in SQL Editor.
3. Create a **private** Storage bucket named `schedule-uploads`.
4. Review and apply `supabase/storage-policies.sql` after checking the policies against your authentication design.
5. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables. Never put a service-role key in browser code or GitHub.

## Deploy
Import the GitHub repository in Vercel. Use the Other framework preset. Keep the `api` and `public` folders at the project root, add the environment variables, then deploy.

## Included routes
- `GET /api/health`
- `GET /api/schedules`
- `POST /api/schedules`
- `POST /api/uploads` (metadata/placeholder endpoint; connect a secure upload flow before using real files)

This is a starter scaffold, not proof that every Lab 1 or Lab 2 criterion is complete. Test each endpoint and implement server-side validation, CSRF protection, PRG/flash behavior, and upload restrictions as required by your lab sheet.
