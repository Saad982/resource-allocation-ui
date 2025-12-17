import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/api";
import "./Resources.css";

function Resources() {
  const [resources, setResources] = useState([]);
  const [editingResource, setEditingResource] = useState(null);
const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 10;



  // LOAD RESOURCES
  const loadResources = async () => {
    const response = await api.get("/resources");
    setResources(response.data);
  };

  useEffect(() => {
    loadResources();
  }, []);

  // EDIT CLICK
  const handleEditClick = (resource) => {
    setEditingResource({ ...resource });
  };

  // FORM CHANGE
  const handleChange = (e) => {
    setEditingResource({
      ...editingResource,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE (UPDATE)
  const handleSave = async () => {
    await api.put(
      `/resources/${editingResource.id}`,
      editingResource
    );
    setEditingResource(null);
    loadResources();
  };

const indexOfLastItem = currentPage * itemsPerPage;
const indexOfFirstItem = indexOfLastItem - itemsPerPage;
const currentResources = resources.slice(
  indexOfFirstItem,
  indexOfLastItem
);

const totalPages = Math.ceil(resources.length / itemsPerPage);


  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Delete this resource?")) {
      await api.delete(`/resources/${id}`);
      loadResources();
    }
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setEditingResource(null);
  };

  return (
    <Layout>
      <h2>Resources Management</h2>
      <p>Manage imported resources before allocating them to projects.</p>

      {/* EDIT FORM */}
      {editingResource && (
        <div className="resource-form">
          <h3>Edit Resource</h3>

          <input
            name="fullName"
            value={editingResource.fullName}
            onChange={handleChange}
          />

          <input
            name="email"
            value={editingResource.email}
            onChange={handleChange}
          />

          <select
            name="skill"
            value={editingResource.skill}
            onChange={handleChange}
          >
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>QA</option>
            <option>Project Manager</option>
            <option>DevOps</option>
          </select>

          <div>
            <button className="btn-save" onClick={handleSave}>
              Save
            </button>
            <button className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <table className="resources-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Skill</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentResources.map((r) => (
            <tr key={r.id}>
              <td>{r.fullName}</td>
              <td>{r.email}</td>
              <td>{r.skill}</td>
              <td>
                <button
                  className="btn-edit"
                  onClick={() => handleEditClick(r)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(r.id)}
                >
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

export default Resources;
