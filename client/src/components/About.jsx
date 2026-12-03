// about page ("/about")
export default function About() {
  return (
    <section className="page">
      <h1>About</h1>
      <p>
        A practice app for create, read, update and delete. You can add, edit,
        and delete projects from the Project List page.
      </p>
      <p>
        Built with React, React Router, and Vite. Right now the data only lives
        in the browser, so refreshing the page resets the list.
      </p>
    </section>
  );
}
