import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { homePathFor } from "../utils/roles";
import Spinner from "../components/common/Spinner";

// Usage: <Route element={<ProtectedRoute role="ADMIN" />}> ... </Route>
// This is a UX guard only. Every API route is also authorized on the server.
export default function ProtectedRoute({ role }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner full label="Loading your session" />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (role && user.role !== role) return <Navigate to={homePathFor(user.role)} replace />;
  return <Outlet />;
}
