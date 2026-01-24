import { useEffect } from "react";
import { authClient } from "../auth";
import { useNavigate, useLocation } from "react-router-dom";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const { search } = useLocation();

  useEffect(() => {
    const token = new URLSearchParams(search).get("token");
    if (!token) return;

    authClient
      .verifyEmail({ query: { token } })
      .then(() => navigate("/dashboard"))
      .catch(() => alert("Verification failed"));
  }, []);

  return (
    <div className="auth-container">
      <h1>Verifying your email…</h1>
    </div>
  );
}
