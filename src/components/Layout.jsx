import { useNavigate } from "react-router-dom";
import "./Layout.css";

function Layout({ children }) {
  const navigate = useNavigate();
  const fullName = localStorage.getItem("fullName");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      {/* TOP NAVBAR */}
      <div className="topbar">
        <div className="topbar-left">
          <button onClick={() => navigate("/dashboard")}>
            ⬅ Dashboard
          </button>
   
         
        </div>
 <div> Resource Allocation System</div>
        <div className="topbar-right">
          <span>
            {fullName} ({role})
          </span>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div className="page-content">{children}</div>
    </div>
  );
}

export default Layout;
