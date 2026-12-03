import { createContext, useContext, useState } from "react";

// Context = shared state any page can use without passing props down manually.
// Usage in a component:
//   const { projects, addProject, updateProject, deleteProject } = useProjects();
// Everything is just in useState (no backend), so a refresh resets it.

const ProjectsContext = createContext(null);

// starter data so the table isn't empty
const sampleProjects = [
  { id: 1, title: "Plant Watering Tracker", description: "Reminders so my plants stop dying" },
  { id: 2, title: "Road Trip Planner", description: "Stops, snacks, and playlists" },
  { id: 3, title: "Recipe Box", description: "All my go-to recipes in one place" },
];

// wrap the app in this (done in main.jsx) so every page can get to the projects
export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(sampleProjects);

  // add a project - spread into a NEW array, never push into state directly
  // (React won't notice the change if you mutate the old array)
  function addProject(newProject) {
    setProjects((prevProjects) => [...prevProjects, newProject]);
  }

  // map over everything, swap in the new values for the one with a matching id,
  // leave the rest alone
  function updateProject(id, updatedFields) {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        String(project.id) === String(id) ? { ...project, ...updatedFields } : project
      )
    );
  }

  // filter keeps everything EXCEPT the one we're deleting
  function deleteProject(id) {
    setProjects((prevProjects) =>
      prevProjects.filter((project) => String(project.id) !== String(id))
    );
  }

  // used by the edit form to load a project
  // note: comparing as strings because ids from the URL (useParams) are strings
  function getProjectById(id) {
    return projects.find((project) => String(project.id) === String(id));
  }

  const value = { projects, addProject, updateProject, deleteProject, getProjectById };

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

// custom hook so I don't have to import useContext + ProjectsContext everywhere
export function useProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    // this happens if a component isn't inside <ProjectsProvider>
    throw new Error("useProjects must be used inside <ProjectsProvider>");
  }
  return context;
}
