import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getMySubscription } from "../services/subscription.api";

export default function RequireSubscription({ children }) {
  const [valid, setValid] = useState(null);

  useEffect(() => {
    getMySubscription()
      .then((sub) => setValid(!!sub))
      .catch(() => setValid(false));
  }, []);

  if (valid === null) return <p>Checking subscription...</p>;
  if (!valid) return <Navigate to="/subscribe" />;

  return children;
}
