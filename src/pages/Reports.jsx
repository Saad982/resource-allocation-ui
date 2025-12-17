import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/api";
import "./Reports.css";

function Reports() {
  const [projects, setProjects] = useState([]);
  const [resources, setResources] = useState([]);
  const [reportData, setReportData] = useState([]);

  const [reportType, setReportType] = useState("");
  const [selectedId, setSelectedId] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  /* LOAD BASE DATA */

  useEffect(() => {
    api.get("/projects").then(res => setProjects(res.data));
    api.get("/resources").then(res => setResources(res.data));
  }, []);

  /* LOAD REPORT */

  const loadReport = async () => {
    let response;

    if (reportType === "project") {
      response = await api.get(
        `/reports/allocations-by-project/${selectedId}`
      );
    } else if (reportType === "resource") {
      response = await api.get(
        `/reports/allocations-by-resource/${selectedId}`
      );
    } else if (reportType === "utilization") {
      response = await api.get(`/reports/resource-utilization`);
    }

    setReportData(response.data);
    setCurrentPage(1);
  };

  /* PAGINATION  */

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentData = reportData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(reportData.length / itemsPerPage);

  /* UI  */

  return (
    <Layout>
      <h2>Allocation Reports</h2>
      <p>View allocation data for managerial insights.</p>

      {/* CONTROLS */}
      <div className="report-controls">
        <select
          value={reportType}
          onChange={(e) => {
            setReportType(e.target.value);
            setSelectedId("");
            setReportData([]);
          }}
        >
          <option value="">Select Report Type</option>
          <option value="project">Allocations by Project</option>
          <option value="resource">Allocations by Resource</option>
          <option value="utilization">Resource Utilization</option>
        </select>

        {(reportType === "project" || reportType === "resource") && (
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            <option value="">Select</option>

            {reportType === "project" &&
              projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}

            {reportType === "resource" &&
              resources.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.fullName}
                </option>
              ))}
          </select>
        )}

        <button
          onClick={loadReport}
          disabled={
            !reportType ||
            (reportType !== "utilization" && !selectedId)
          }
        >
          Generate Report
        </button>
      </div>

      {/* TABLE */}
      {currentData.length > 0 && (
        <>
          <table className="report-table">
            <thead>
              <tr>
                {reportType !== "utilization" && <th>Project</th>}
                {reportType !== "utilization" && <th>Resource</th>}
                {reportType !== "utilization" && <th>Skill</th>}
                {reportType !== "utilization" && <th>%</th>}
                {reportType !== "utilization" && <th>Start</th>}
                {reportType !== "utilization" && <th>End</th>}
                {reportType === "utilization" && <th>Resource</th>}
                {reportType === "utilization" && <th>Total %</th>}
              </tr>
            </thead>
            <tbody>
              {currentData.map((r, i) => (
                <tr key={i}>
                  {reportType !== "utilization" && <td>{r.projectName}</td>}
                  {reportType !== "utilization" && <td>{r.resourceName}</td>}
                  {reportType !== "utilization" && <td>{r.skill}</td>}
                  {reportType !== "utilization" && (
                    <td>{r.allocationPercentage}</td>
                  )}
                  {reportType !== "utilization" && (
                    <td>{r.startDate.split("T")[0]}</td>
                  )}
                  {reportType !== "utilization" && (
                    <td>{r.endDate.split("T")[0]}</td>
                  )}
                  {reportType === "utilization" && (
                    <td>{r.resourceName}</td>
                  )}
                  {reportType === "utilization" && (
                    <td>{r.totalAllocation}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {/* PAGINATION */}
          {reportData.length > itemsPerPage && (
            <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              <span>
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
        </>
      )}
    </Layout>
  );
}

export default Reports;
