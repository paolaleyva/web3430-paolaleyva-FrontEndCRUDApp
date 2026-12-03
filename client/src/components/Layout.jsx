import { Link, Outlet } from "react-router-dom";

// the frame that shows on every page: title, nav, current page, footer
export default function Layout() {
  return (
    <div>
      <header>
        <h2>Mongo, Express, React CRUD App</h2>
      </header>

      <header className="App-header">
        {/* using Link instead of <a> so the page doesn't fully reload
            (a full reload would wipe out the projects since they're only in state) */}
        <nav aria-label="Main">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/list">Project List</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Outlet = whatever child route matched in App.jsx gets rendered here */}
        <Outlet />
      </main>

      <footer className="App-footer">
        <p>Copyright 2026</p>
      </footer>
    </div>
  );
}
