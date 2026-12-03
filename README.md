# Projects CRUD App

A React app for creating, reading, updating, and deleting projects. Built with React, React Router, and Vite.

The frontend talks to a Node/Express + MongoDB backend, so projects are saved in the database and stay after a refresh.

## Running it

You need Node.js (LTS) and MongoDB running locally on port 27017.

**1. Start the backend** (the provided Node/Express/MongoDB API server, in its own folder):

```bash
cd vite-project     # the backend folder
npm install
npm run server      # API on http://localhost:8080
```

**2. Start the frontend** (in a second terminal):

```bash
cd client
npm install
npm run dev         # app on http://localhost:3000
```

The Vite dev server forwards any `/api` request to the backend on port 8080 (see `client/vite.config.js`), so the browser doesn't block the requests.

## API used

| Method | URL | Does |
|---|---|---|
| GET | `/api/projects` | get all projects |
| POST | `/api/projects` | add a project (returns its new `_id`) |
| PUT | `/api/projects/:_id` | update a project |
| DELETE | `/api/projects/:_id` | delete a project |

Update and delete use MongoDB's `_id`. The app's own `id` is still used for the table and the `/project/:id` page links.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/list` | Project list: table of projects with Add, Edit, and Delete |
| `/project` | Form to add a new project (id is filled in automatically) |
| `/project/:id` | Same form, filled in for editing that project |
| `/about` | About page |

## Files

```
client/
├── index.html
├── vite.config.js                  dev server port + /api proxy to the backend
└── src/
    ├── main.jsx                    BrowserRouter + ProjectsProvider
    ├── App.jsx                     routes
    ├── index.css                   styles
    ├── api/projectsApi.js          fetch calls to the backend
    ├── components/
    │   ├── Layout.jsx              title, nav bar, footer (shared by every page)
    │   ├── Main.jsx                home page
    │   ├── ProjectList.jsx         projects table
    │   ├── ProjectForm.jsx         add + edit form
    │   └── About.jsx
    ├── config/projectFields.js     project fields: id, title, description
    └── context/ProjectsContext.jsx shared state, loads from + saves to the API
```
