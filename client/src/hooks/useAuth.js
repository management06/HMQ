import { useEffect, useState } from "react";
import { authClient } from "../auth";

export const useAuth = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authClient
      .getSession()
      .then(setSession)
      .finally(() => setLoading(false));
  }, []);

  return { session, loading };
};
