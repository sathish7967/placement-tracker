# Placement Tracker (MERN)

Students apply to many companies and lose track of test and interview stages.
This app records each application, its status, package and next round date.

## Features
- Add, view, update status, delete
- Filter by status, search by company or role
- Live count per status (MongoDB aggregation)
- Validation on client and server, central error handling

## Run it
Needs Node 20+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env && npm run dev
    cd client && npm install && npm run dev     # second terminal

Open http://localhost:5173

## API
| Method | Route | Purpose |
|---|---|---|
| GET | /api/applications?status=&search= | List |
| GET | /api/applications/stats | Count by status |
| POST | /api/applications | Create |
| PATCH | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Design decisions
- Field allow-list on writes prevents mass assignment.
- Search text is escaped before building a regex.
- Debounce and AbortController stop stale responses overwriting new ones.
- Vite proxies /api, so CORS setup is not needed in development.

## Limitations and next steps
No login (all users share data), no pagination, no automated tests, no editing
of details other than status in the UI. Next: JWT auth, edit form, API tests.
