import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return <p className="p-6 text-[#003B73]">Loading account...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!profile) {
    return <p className="p-6">Your profile could not be loaded.</p>;
  }

  return <Outlet />;
}