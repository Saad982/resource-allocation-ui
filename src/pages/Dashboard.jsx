import Layout from "../components/Layout";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <Layout>
      <h3 className="section-title">System Modules</h3>

      <div className="card-grid">
        <div
          className="dashboard-card"
          onClick={() => navigate("/projects")}
        >
          <h3>📁 Projects</h3>
          <p>Create and manage organizational projects.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/resources")}>
          <h3>👥 Resources</h3>
          <p>Manage employees and available resources.</p>
        </div>

        <div className="dashboard-card" onClick={() => navigate("/allocations")}>
          <h3>🔗 Allocations</h3>
          <p>Assign resources to projects efficiently.</p>
        </div>

        <div className="dashboard-card"  onClick={() => navigate("/import-resources")}>
          <h3>🌐 Import Resources</h3>
          <p>Fetch resources from external HR systems.</p>
        </div>
      </div>

            <div
            className="dashboard-card"
            onClick={() => navigate("/reports")}
            >
            <h3>📊 Reports</h3>
            <p>View allocation insights.</p>
            </div>

     
    </Layout>
  );
}

export default Dashboard;
