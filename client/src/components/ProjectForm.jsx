import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext";
import { projectFields, emptyProject } from "../config/projectFields";

// Same form is used for adding AND editing:
//   /project      -> no id in the URL -> adding a new project
//   /project/26   -> id = "26"        -> editing project 26

// next id = highest id + 1 (or 1 if the list is empty)
// Number() just in case an id ended up as a string
function getNextId(projects) {
  if (projects.length === 0) {
    return 1;
  }
  return Math.max(...projects.map((project) => Number(project.id))) + 1;
}

export default function ProjectForm() {
  const { id } = useParams();
  const isEditing = Boolean(id); // if there's an id we're editing
  const navigate = useNavigate();
  const { projects, addProject, updateProject, getProjectById } = useProjects();

  const existingProject = isEditing ? getProjectById(id) : null;

  // editing -> start with the project's current values
  // adding  -> start blank but with the next id already filled in
  const [formData, setFormData] = useState(
    existingProject ?? { ...emptyProject, id: getNextId(projects) }
  );

  // one handler for all inputs - works because each input's name
  // matches a key in formData (title, description, etc.)
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading on submit

    if (isEditing) {
      updateProject(id, formData);
    } else {
      addProject(formData);
    }

    navigate("/list"); // back to the table
  }

  // someone typed a bad id in the URL
  if (isEditing && !existingProject) {
    return <p className="page">That project couldn't be found.</p>;
  }

  return (
    <section className="page">
      <h1>Project Form</h1>

      <form onSubmit={handleSubmit} className="project-form">
        {/* inputs are generated from projectFields so I only define fields in one place */}
        {projectFields.map((field) => (
          <div className="field" key={field.name}>
            <label htmlFor={field.name}>{field.label}:</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={formData[field.name] ?? ""}
              onChange={handleChange}
              readOnly={field.readOnly}
            />
          </div>
        ))}

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}
