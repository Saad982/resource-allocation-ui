import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/api";
import "./Allocations.css";

function Allocations() {
  const [projects, setProjects] = useState([]);
  const [resources, setResources] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [editingAllocation, setEditingAllocation] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [formData, setFormData] = useState({
    projectId: "",
    resourceId: "",
    skill: "",
    allocationPercentage: "",
    startDate: "",
    endDate: "",
  });

  /*LOAD DATA  */

  const loadProjects = async () => {
    const res = await api.get("/projects");
    setProjects(res.data);
  };

  const loadResources = async () => {
    const res = await api.get("/resources");
    setResources(res.data);
  };

  const loadAllocations = async () => {
    const res = await api.get("/allocations");
    setAllocations(res.data);
  };

  useEffect(() => {
    loadProjects();
    loadResources();
    loadAllocations();
  }, []);

  /*  FORM HANDLERS */

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleResourceChange = (e) => {
    const selectedId = parseInt(e.target.value);
    const selectedResource = resources.find((r) => r.id === selectedId);

    setFormData({
      ...formData,
      resourceId: selectedId,
      skill: selectedResource?.skill || "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/allocations", {
        projectId: parseInt(formData.projectId),
        resourceId: parseInt(formData.resourceId),
        allocationPercentage: parseInt(formData.allocationPercentage),
        startDate: formData.startDate,
        endDate: formData.endDate,
      });

      setFormData({
        projectId: "",
        resourceId: "",
        skill: "",
        allocationPercentage: "",
        startDate: "",
        endDate: "",
      });

      loadAllocations();
      setCurrentPage(1);
    } catch (err) {
      alert(
        err.response?.data ||
          "Allocation failed due to business rules."
      );
    }
  };

  /*EDIT / DELETE */

  const handleEditClick = (allocation) => {
    setEditingAllocation({ ...allocation });
  };

  const handleEditChange = (e) => {
    setEditingAllocation({
      ...editingAllocation,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await api.put(`/allocations/${editingAllocation.id}`, {
        allocationPercentage: parseInt(
          editingAllocation.allocationPercentage
        ),
        startDate: editingAllocation.startDate.split("T")[0],
        endDate: editingAllocation.endDate.split("T")[0],
      });

      setEditingAllocation(null);
      loadAllocations();
    } catch {
      alert("Update failed due to business rules.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this allocation?")) {
      await api.delete(`/allocations/${id}`);
      loadAllocations();
    }
  };

  /*  PAGINATION  */

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentAllocations = allocations.slice(
    indexOfFirst,
    indexOfLast
  );

  const totalPages = Math.ceil(allocations.length / itemsPerPage);

  /* UI  */

  return (
    <Layout>
      <h2>Resource Allocation</h2>
      <p>Assign and manage resource allocations.</p>

      {/* CREATE FORM */}
      <form className="allocation-form" onSubmit={handleSubmit}>
        <select
          name="projectId"
          value={formData.projectId}
          onChange={handleChange}
          required
        >
          <option value="">Select Project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          name="resourceId"
          value={formData.resourceId}
          onChange={handleResourceChange}
          required
        >
          <option value="">Select Resource</option>
          {resources.map((r) => (
            <option key={r.id} value={r.id}>
              {r.fullName}
            </option>
          ))}
        </select>

        <input value={formData.skill} disabled placeholder="Skill" />

        <input
          type="number"
          name="allocationPercentage"
          placeholder="Allocation %"
          value={formData.allocationPercentage}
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

        <button type="submit">Allocate</button>
      </form>

      {/* EDIT FORM */}
      {editingAllocation && (
        <div className="allocation-form">
          <h3>Edit Allocation</h3>

          <input
            type="number"
            name="allocationPercentage"
            value={editingAllocation.allocationPercentage}
            onChange={handleEditChange}
          />

          <input
            type="date"
            name="startDate"
            value={editingAllocation.startDate.split("T")[0]}
            onChange={handleEditChange}
          />

          <input
            type="date"
            name="endDate"
            value={editingAllocation.endDate.split("T")[0]}
            onChange={handleEditChange}
          />

          <button onClick={handleUpdate}>Update</button>
          <button onClick={() => setEditingAllocation(null)}>
            Cancel
          </button>
        </div>
      )}

      {/* TABLE */}
      <table className="allocation-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Resource</th>
            <th>Skill</th>
            <th>%</th>
            <th>Start</th>
            <th>End</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentAllocations.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No allocations found
              </td>
            </tr>
          ) : (
            currentAllocations.map((a) => (
              <tr key={a.id}>
                <td>{a.project?.name}</td>
                <td>{a.resource?.fullName}</td>
                <td>{a.skill}</td>
                <td>{a.allocationPercentage}</td>
                <td>{a.startDate.split("T")[0]}</td>
                <td>{a.endDate.split("T")[0]}</td>
                <td>
                  <button onClick={() => handleEditClick(a)}>✏️ Edit</button>
                  <button onClick={() => handleDelete(a.id)}>🗑 Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* PAGINATION */}
      {allocations.length > itemsPerPage && (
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
      )}
    </Layout>
  );
}

export default Allocations;
