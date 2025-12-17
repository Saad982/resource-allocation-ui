import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ImportResources from "./pages/ImportResources";
import Resources from "./pages/Resources";
import Allocations from "./pages/Allocations";
import Reports from "./pages/Reports";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/import-resources" element={<ImportResources />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/allocations" element={<Allocations />} />
        <Route path="/reports" element={<Reports />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
