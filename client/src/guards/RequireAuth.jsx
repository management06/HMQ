import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function RequireAuth({ children }) {
  const { session, loading } = useAuth();

  console.log({ session, loading }, "RequireAuth============lien 7");

  // 1️⃣ Still loading
  if (loading) {
    return <div>Loading session…</div>;
  }

  // 2️⃣ No session OR invalid session shape
  if (!session || !session.data || !session.data.user) {
    return <Navigate to="/login" replace />;
  }

  // 3️⃣ Authenticated
  return children;
}
