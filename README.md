# Student Schedule Manager — Vercel Backend

This project uses:
- Static frontend: HTML, CSS and browser JavaScript in `public/`
- Backend: Vercel Serverless Functions in `api/`
- Database and authentication: Supabase
- File storage: Supabase Storage

## 1. Create/configure Supabase
1. Create a Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Storage**, create a **private** bucket named `schedule-uploads`.
4. Run `supabase/storage-policies.sql` in SQL Editor.
5. In **Project Settings → API**, copy the Project URL and anon/public key.

Do not use the `service_role` key in frontend code or Vercel environment variables for this project.

## 2. Configure the frontend
Open `public/config.js` and replace the two placeholder strings with your Supabase Project URL and anon/public key. The anon key is designed for browser use; access is restricted by Supabase Auth and Row Level Security.

## 3. Deploy to Vercel
1. Push this project to GitHub.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Framework Preset: **Other**.
4. Build Command: leave blank.
5. Output Directory: `public`.
6. Install Command: `npm install`.
7. Open **Project Settings → Environment Variables** and add `SUPABASE_URL` and `SUPABASE_ANON_KEY` using the same project URL and anon/public key. Apply them to Production, Preview and Development as needed.
8. Deploy.

Vercel automatically exposes files in `api/` as serverless endpoints. No Express server or `npm start` command is needed.

## 4. Test
1. Open the deployed Vercel URL.
2. Register using an email and password.
3. Sign in and add a class schedule.
4. Edit and delete a class.
5. Open `/request`, complete the two-step request, and optionally upload a PNG, JPG, or PDF (max 2 MB).
6. Open browser DevTools → Network. Check requests to `/api/schedules` and `/api/uploads`.

## API routes
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/schedules` | List the signed-in user's schedules |
| POST | `/api/schedules` | Create a schedule |
| PATCH | `/api/schedules?id=UUID` | Update a schedule |
| DELETE | `/api/schedules?id=UUID` | Delete a schedule |
| POST | `/api/uploads` | Upload a file to private Supabase Storage |

## Security and lab notes
- API write/read access requires a valid Supabase access token in `Authorization: Bearer ...`.
- The function verifies the token with Supabase Auth.
- Supabase Row Level Security ensures users can only access their own schedule rows.
- Server-side validation checks required fields, maximum lengths, day/type values and time order.
- User-entered text is rendered with `textContent`, not injected as HTML.
- Upload endpoint restricts MIME type and size, and creates a UUID filename under the user's own folder.
- The two pages are `/` and `/request`; both use the same stylesheet and navigation pattern.
- The two-step request carries form data in `sessionStorage`, then submits to the backend.

## Local testing
Install Vercel CLI and run:
```powershell
npm install
npx vercel dev
```
The first run may ask you to link the project. Then open the local URL printed by Vercel CLI.

## Environment variables
The current implementation uses `public/config.js` for the Supabase anon/public key so the browser can initialize Supabase Auth. This is not a secret key. Never publish a `service_role` key. If you later move authentication initialization server-side, use Vercel Project Settings → Environment Variables for server-only values.
