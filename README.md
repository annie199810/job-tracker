# Job Application Tracker

A MERN app that keeps job applications in one place: company, role, status and deadline.

## Features
- Register and login (bcrypt password hashing, JWT)
- Add, edit and delete applications
- Filter by status and search by company
- Each user sees only their own applications
- Input validation and error messages

## Tech Stack
MongoDB (Mongoose), Express.js, React (Vite), Node.js

## Architecture
```
React (client, port 5173) -> Express REST API (server, port 5000) -> MongoDB Atlas

server/  models, controllers, routes, middleware
client/  src/AuthForm.jsx, src/Dashboard.jsx, src/api.js
```

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/applications?status=&search= | List |
| POST | /api/applications | Add |
| PUT | /api/applications/:id | Edit |
| DELETE | /api/applications/:id | Delete |

## Setup
Requires Node.js 22 and a MongoDB connection string.

Create `server/.env`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Run the backend:
```
cd server
npm install
npm run dev
```

Run the frontend in a second terminal:
```
cd client
npm install
npm run dev
```
Open http://localhost:5173

## Screenshots
![alt text](screenshots/filters.png) ![alt text](screenshots/login.png) ![alt text](screenshots/dashboard.png) ![alt text](screenshots/entries.png)

## AI Development Experience

### Code0 (CodeZero VS Code extension, OpenRouter free model)

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| 1. Login/Register form | Generated `AuthForm.jsx` | Reviewed the request code against `api.js` | Found the request body was converted to JSON twice |
| 2. Fix form bugs | Fixed the double conversion and the password warning | Logged in from the browser and checked the Network tab | Login works (200 OK) |
| 3. Dashboard | Generated the first `Dashboard.jsx` | Tested the list, edit form and filter | Filter did not refresh the list |
| 4. Fix filter | Added a refetch and removed a duplicate heading | Checked the UI and network requests | Heading fixed; filter and form still shared state, so I replaced the file |

### Other AI help
I also used another AI assistant (Claude). It provided the backend code, `api.js`, `App.jsx` and the final `Dashboard.jsx`, and helped me review and debug. I ran and tested the app myself.

## Known Limitations
- No automated tests; features were tested manually
- Token is stored in localStorage and there is no auto logout when it expires
- API URL is hardcoded to localhost
- No pagination or rate limiting
- Not deployed