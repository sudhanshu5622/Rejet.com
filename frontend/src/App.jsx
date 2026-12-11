import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleBasedRedirect from "./routes/RoleBasedRedirect";
import AdminLayout from "./layouts/AdminLayout";
import EmployeeLayout from "./layouts/EmployeeLayout";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import AdminDashboard from "./pages/admin/AdminDashboard";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import ComingSoon from "./components/common/ComingSoon";
import NotFound from "./pages/NotFound";
import Home from "./pages/home/Home";

const soon = (title, phase) => <ComingSoon title={title} phase={phase} />;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<RoleBasedRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute role="ADMIN" />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="inward" element={soon("All Inward Records", "Phase 4")} />
          <Route path="outward" element={soon("All Outward Records", "Phase 6")} />
          <Route path="repairs" element={soon("Repair Tracking", "Phase 5")} />
          <Route path="assign" element={soon("Assign Work", "Phase 5")} />
          <Route path="users" element={soon("Employee Management", "the next step")} />
          <Route path="search" element={soon("Global Search", "Phase 7")} />
          <Route path="reports" element={soon("Reports", "Phase 7")} />
          <Route path="activity" element={soon("Activity Logs", "Phase 7")} />
          <Route path="settings" element={soon("Settings", "Phase 7")} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role="EMPLOYEE" />}>
        <Route path="/employee" element={<EmployeeLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<EmployeeDashboard />} />
          <Route path="inward/new" element={soon("New Inward Entry", "Phase 4")} />
          <Route path="inward" element={soon("Inward Records", "Phase 4")} />
          <Route path="work" element={soon("My Repair Work", "Phase 5")} />
          <Route path="outward" element={soon("Outward", "Phase 6")} />
          <Route path="search" element={soon("Search", "Phase 7")} />
          <Route path="history" element={soon("My Work History", "Phase 5")} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}