import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome";
import StudentRegister from "./pages/StudentRegister";
import OrganizationRegister from "./pages/OrganizationRegister";
import UniversityRegister from "./pages/UniversityRegister";
import Login from "./pages/Login";

import DashboardStudent from "./pages/DashboardStudent";
import DashboardOrg from "./pages/DashboardOrg";
import DashboardUniversity from "./pages/DashboardUniversity";

import AdminSecret from "./pages/AdminSecret";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Welcome />} />

        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/org-register" element={<OrganizationRegister />} />
        <Route path="/uni-register" element={<UniversityRegister />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard-student"
          element={<ProtectedRoute><DashboardStudent/></ProtectedRoute>} />

        <Route path="/dashboard-org"
          element={<ProtectedRoute><DashboardOrg/></ProtectedRoute>} />

        <Route path="/dashboard-university"
          element={<ProtectedRoute><DashboardUniversity/></ProtectedRoute>} />

        <Route path="/main-admin-secret-portal"
          element={<AdminSecret />} />

      </Routes>
    </BrowserRouter>
  );
}
