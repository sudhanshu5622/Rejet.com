import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { homePathFor } from "../utils/roles";
import Spinner from "../components/common/Spinner";

export default function RoleBasedRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <Spinner full label="Loading your session" />;
  return <Navigate to={user ? homePathFor(user.role) : "/login"} replace />;
}
