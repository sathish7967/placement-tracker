# Placement Tracker (MERN)

Students apply to many companies and lose track of test and interview stages.
This app records each application, its status, package and next round date.

## Features
- Add, view, edit and delete applications
- Update status, filter by status, search by company or role
- Count per status
- Validation and error handling

## Technologies and architecture
MongoDB, Mongoose, Express, React (Vite), Node.js.
React (client) -> /api (Vite proxy) -> Express routes -> Mongoose -> MongoDB

## Installation
Needs Node 20.19+ and MongoDB running.

    cd server
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run dev

    cd client                # second terminal
    npm install
    npm run dev

Open http://localhost:5173

## Screenshot
<img width="1528" height="917" alt="image" src="https://github.com/user-attachments/assets/160d32fd-c963-44a6-8470-16eb53def105" />


## Testing (manual)
| Test | Result |
|---|---|
| Add an application and change its status | Pass |
| Edit, save and refresh | Pass |
| Invalid status filter returns 400 | Pass |
| Invalid ID on delete returns 400 | Pass |
| Empty update returns 400 | Pass |
| Cancel discards changes | TO TEST |
| Search and delete | TO TEST |

## Known limitations
No login, pagination, rate limiting or automated tests.
No upper limit on package, and past dates are accepted.

## AI tools used
Code0 used for checking and improvements in the project:

1. Review the API and fix three validation gaps.
2. Add editing of applications.
3. Add Edit and Cancel buttons.
