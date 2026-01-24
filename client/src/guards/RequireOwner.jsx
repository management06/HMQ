import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function RequireOwner({ children }) {
  const { session, loading } = useAuth();

  if (loading) return <div>Checking permissions…</div>;

  if (!session?.data?.user) {
    return <Navigate to="/login" replace />;
  }

  if (session.data.user.role !== "restaurant_owner") {
    return <Navigate to="/login" replace />;
  }

  return children;
}
