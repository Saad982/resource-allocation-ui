import { useState } from "react";
import Layout from "../components/Layout";
import api from "../api/api";
import "./ImportResources.css";

function ImportResources() {
  const [resources, setResources] = useState([]);
  const [message, setMessage] = useState("");

  const fetchExternalResources = async () => {
    try {
      const response = await api.get("/resources/external");
      setResources(response.data);
      setMessage("External resources fetched successfully");
    } catch {
      setMessage("Failed to fetch external resources");
    }
  };

  const importResources = async () => {
    try {
      const response = await api.post("/resources/import");
      setMessage(response.data.message);
    } catch {
      setMessage("Failed to import resources");
    }
  };

  return (
    <Layout>
      <h2>Import Resources</h2>
      <p>
        Fetch employees from an external system and import them into the Resource
        Allocation System.
      </p>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={fetchExternalResources}>
          Fetch External Resources
        </button>{" "}
        <button onClick={importResources}>
          Import Resources to System
        </button>
      </div>

      {message && <p><strong>{message}</strong></p>}

      <table className="resources-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Skill</th>
          </tr>
        </thead>
        <tbody>
          {resources.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No resources loaded
              </td>
            </tr>
          ) : (
            resources.map((r, index) => (
              <tr key={index}>
                <td>{r.fullName}</td>
                <td>{r.email}</td>
                <td>{r.skill}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </Layout>
  );
}

export default ImportResources;
