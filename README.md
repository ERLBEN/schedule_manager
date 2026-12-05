# Schedule Manager

A web-based **Student Schedule Management System** designed to help students organize, manage, and review their weekly class schedules in one place.

Built with HTML, CSS, JavaScript, Vercel Serverless Functions, and Supabase.

## Overview

Schedule Manager provides a simple and organized way for students to manage their academic schedules. Users can create accounts, add class information, edit existing schedules, remove unwanted entries, and submit schedule requests through a two-step form.

The system uses a serverless backend hosted on Vercel and Supabase for authentication, database management, and file storage.

## Features

- **User Authentication** – Register and sign in using email and password.
- **Schedule Management** – Add, view, edit, and delete class schedules.
- **Schedule Search** – Search schedules by subject or instructor.
- **Day Filtering** – Filter class schedules by day of the week.
- **Schedule Request Form** – Submit class information through a two-step form with review before submission.
- **File Attachment** – Upload optional PNG, JPG, or PDF attachments.
- **Database Integration** – Store schedule information securely using Supabase PostgreSQL.
- **Serverless Backend** – Process API requests using Vercel Serverless Functions.
- **Responsive Interface** – Access the website through desktop and mobile browsers.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Frontend functionality |
| Vercel | Hosting and serverless backend |
| Supabase | Authentication and database |
| PostgreSQL | Schedule data storage |
| Supabase Storage | File attachment storage |
| GitHub | Source code management |

## Project Structure

```text
schedule_manager/
├── api/
│   ├── _utils.js
│   ├── health.js
│   ├── schedules.js
│   └── uploads.js
├── public/
│   ├── index.html
│   ├── request.html
│   ├── styles.css
│   ├── app.js
│   ├── request.js
│   └── config.js
├── supabase/
│   ├── schema.sql
│   └── storage-policies.sql
├── .gitignore
├── .env.example
├── package.json
├── vercel.json
└── README.md
```

## Getting Started

### Prerequisites

- GitHub account
- Vercel account
- Supabase account
- Node.js and npm
- Visual Studio Code (recommended)

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd schedule_manager
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Supabase Configuration

1. Create a new project in Supabase.
2. Open the SQL Editor.
3. Run the SQL script located in `supabase/schema.sql`.
4. Create a private Storage bucket named `schedule-uploads`.
5. Configure the storage policies using `supabase/storage-policies.sql`.
6. Copy your Supabase Project URL and anon/public key from the API settings.

### Configure the Application

Open `public/config.js` and replace the placeholder values with your Supabase credentials.

```javascript
window.SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
window.SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_PUBLIC_KEY";
```

**Security Reminder:** Never expose your Supabase `service_role` key in frontend code or commit private credentials to GitHub.

## Deployment

This project is designed to be deployed through Vercel.

1. Push the project to GitHub.
2. Open the Vercel Dashboard.
3. Import your GitHub repository.
4. Select **Other** as the Framework Preset.
5. Set the Output Directory to `public`.
6. Add the required Supabase environment variables.
7. Deploy the project.

Vercel automatically deploys the functions inside the `api/` directory as serverless API endpoints.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/schedules` | Retrieve user schedules |
| POST | `/api/schedules` | Create a schedule |
| PATCH | `/api/schedules?id=UUID` | Update a schedule |
| DELETE | `/api/schedules?id=UUID` | Delete a schedule |
| POST | `/api/uploads` | Upload an attachment |

## Security

- Authentication through Supabase Auth.
- User-specific database access using Row Level Security (RLS).
- Server-side request validation.
- Authorization checks for protected API endpoints.
- File type and file size restrictions.
- Private file storage.
- Protection of sensitive service credentials.

## Purpose

Schedule Manager aims to provide students with a convenient and accessible tool for organizing their academic schedules and managing class information efficiently.

---

**Developed as a Web Application Development project.**


## Environment variables
The current implementation uses `public/config.js` for the Supabase anon/public key so the browser can initialize Supabase Auth. This is not a secret key. Never publish a `service_role` key. If you later move authentication initialization server-side, use Vercel Project Settings → Environment Variables for server-only values.
