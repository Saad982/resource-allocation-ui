import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/api";

function MyAssignments() {
  const [allocations, setAllocations] = useState([]);

  useEffect(() => {
    api.get("/allocations/my-allocations")
      .then(res => setAllocations(res.data));
  }, []);

  return (
    <Layout>
      <h2>My Project Assignments</h2>

      <table className="allocation-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Skill</th>
            <th>%</th>
            <th>Start</th>
            <th>End</th>
          </tr>
        </thead>
        <tbody>
          {allocations.length === 0 ? (
            <tr>
              <td colSpan="5">No assignments found</td>
            </tr>
          ) : (
            allocations.map((a, i) => (
              <tr key={i}>
                <td>{a.projectName}</td>
                <td>{a.skill}</td>
                <td>{a.allocationPercentage}</td>
                <td>{a.startDate.split("T")[0]}</td>
                <td>{a.endDate.split("T")[0]}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </Layout>
  );
}

export default MyAssignments;
