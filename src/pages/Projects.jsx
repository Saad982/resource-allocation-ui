import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/api";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 10;
  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "Active",
  });

  const loadProjects = async () => {
    const response = await api.get("/projects");
    setProjects(response.data);
  };
const indexOfLastItem = currentPage * itemsPerPage;
const indexOfFirstItem = indexOfLastItem - itemsPerPage;
const currentResources = projects.slice(
  indexOfFirstItem,
  indexOfLastItem
);

const totalPages = Math.ceil(projects.length / itemsPerPage);
  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.id === 0) {
      // CREATE
      await api.post("/projects", {
        ...formData,
        createdBy: localStorage.getItem("fullName"),
      });
    } else {
      // UPDATE
      await api.put(`/projects/${formData.id}`, formData);
    }

    setFormData({
      id: 0,
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      status: "Active",
    });

    loadProjects();
  };

 const handleEdit = (project) => {
  setFormData({
    ...project,
    startDate: project.startDate.split("T")[0],
    endDate: project.endDate.split("T")[0],
  });
};


  const handleDelete = async (id) => {
    if (window.confirm("Delete this project?")) {
      await api.delete(`/projects/${id}`);
      loadProjects();
    }
  };

  return (
    <Layout>
      <h2>Project Management</h2>

      <form className="project-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Project Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          required
        />

        <select name="status" value={formData.status} onChange={handleChange}>
          <option>Active</option>
          <option>Completed</option>
        </select>

        <button type="submit">
          {formData.id === 0 ? "Add Project" : "Update Project"}
        </button>
      </form>

      <table className="projects-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentResources.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>{p.startDate.split("T")[0]}</td>
              <td>{p.endDate.split("T")[0]}</td>
              <td>{p.status}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEdit(p)}>
  ✏️ Edit
</button>
<button className="btn-delete" onClick={() => handleDelete(p.id)}>
  🗑 Delete
</button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
<div style={{ marginTop: "15px", textAlign: "center" }}>
  <button
    disabled={currentPage === 1}
    onClick={() => setCurrentPage(currentPage - 1)}
  >
    Previous
  </button>

  <span style={{ margin: "0 10px" }}>
    Page {currentPage} of {totalPages}
  </span>

  <button
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage(currentPage + 1)}
  >
    Next
  </button>
</div>

    </Layout>
  );
}

export default Projects;
