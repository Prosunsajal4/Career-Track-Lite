# CareerTrack Lite

A full-stack job application tracking system that helps you manage and monitor your job search progress.

## Live Links

- **Frontend + API:** [https://careertrack-lite-rm03slnuw-prosuns-projects.vercel.app](https://careertrack-lite-rm03slnuw-prosuns-projects.vercel.app)
- **API Health:** [https://careertrack-lite-rm03slnuw-prosuns-projects.vercel.app/api/health](https://careertrack-lite-rm03slnuw-prosuns-projects.vercel.app/api/health)

## Features

- User registration and login with JWT authentication
- Add, edit, view, and delete job applications
- Track application status (Saved, Applied, Assessment, Interview, Rejected, Offer)
- Dashboard with statistics and recent applications
- Search by company name or job title
- Filter by status and source
- Sort by date (newest/oldest)
- AI-powered job description analyzer
- Modern dark theme UI
- Responsive design
- Ownership enforcement — users can only see their own data

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript + Vite |
| Backend | Node.js + Express 5 + JavaScript |
| Database | PostgreSQL (Neon) + Prisma ORM |
| Auth | JWT + bcryptjs |
| AI | OpenAI API |
| Deploy | Vercel (frontend + API) + Neon (database) |

## Local Installation

### Prerequisites
- Node.js 18+
- PostgreSQL database (or Neon account)

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example`:

```
PORT=5000
DATABASE_URL=postgresql://user:password@host:5432/dbname
JWT_SECRET=your_secret_here
CLIENT_URL=http://localhost:5173
AI_API_KEY=your_openai_key_optional
```

Run Prisma migration:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to the backend.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Backend server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `CLIENT_URL` | Frontend URL for CORS |
| `AI_API_KEY` | OpenAI API key (optional) |
| `VITE_API_URL` | Frontend API base URL |

## Test Credentials

- **Email:** test@example.com
- **Password:** password123

## API Endpoints

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user |
| POST | `/api/applications` | Yes | Create application |
| GET | `/api/applications` | Yes | List own applications |
| GET | `/api/applications/:id` | Yes | View one application |
| PATCH | `/api/applications/:id` | Yes | Update application |
| DELETE | `/api/applications/:id` | Yes | Delete application |
| GET | `/api/dashboard/stats` | Yes | Dashboard statistics |
| POST | `/api/ai/analyze` | Yes | AI job analysis |

### Query Parameters for GET /api/applications

| Param | Description |
|-------|-------------|
| `search` | Search by company name or job title |
| `status` | Filter by status |
| `source` | Filter by source |
| `sort` | `newest` or `oldest` |

## Project Structure

```
Career_Track_Lite/
├── backend/
│   ├── prisma/schema.prisma
│   ├── src/
│   │   ├── routes/auth.js
│   │   ├── routes/applications.js
│   │   ├── routes/dashboard.js
│   │   ├── routes/ai.js
│   │   ├── middleware/auth.js
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── contexts/AuthContext.tsx
│   │   ├── services/api.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── .env.example
└── README.md
```

## AI Tools Used

- Used for planning project structure and debugging assistance

## Challenges

- Setting up Prisma with PostgreSQL on Windows required careful configuration of connection strings
- Express 5 changes required adjusting error handling middleware
- Configuring Vercel deployment with serverless API and monorepo structure

## Known Limitations

- AI feature requires a valid OpenAI API key
- No email notifications for status changes
- No data export feature yet

## Future Improvements

- Add charts and graphs to dashboard
- Email notifications for interview reminders
- Export applications to CSV
- Company research auto-fill
- Enhanced AI analysis with salary comparison