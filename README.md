# Projects CRUD App (Front End)

A React app for creating, reading, updating, and deleting projects. Built with React, React Router, and Vite.

This version is front end only. Projects are kept in React state, so they stay when you move between pages but reset when the page is refreshed.

## Running it

You need Node.js (LTS).

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:3000.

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
├── vite.config.js
└── src/
    ├── main.jsx                    BrowserRouter + ProjectsProvider
    ├── App.jsx                     routes
    ├── index.css                   styles
    ├── components/
    │   ├── Layout.jsx              title, nav bar, footer (shared by every page)
    │   ├── Main.jsx                home page
    │   ├── ProjectList.jsx         projects table
    │   ├── ProjectForm.jsx         add + edit form
    │   └── About.jsx
    ├── config/projectFields.js     project fields: id, title, description
    └── context/ProjectsContext.jsx shared state + add / update / delete
```
