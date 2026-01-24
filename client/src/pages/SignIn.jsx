import { useState } from "react";
import { authClient } from "../auth";
import { useNavigate, Link } from "react-router-dom";

export default function SignIn() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState("admin");
  const [pending, setPending] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    staffId: "",
  });

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setPending(true);

    try {
      if (userType === "staff") {
        await authClient.staff.signInStaff({
          body: {
            staffId: form.staffId,
            password: form.password,
          },
        });
      } else {
        await authClient.signIn.email({
          email: form.email,
          password: form.password,
        });
      }

      navigate("/dashboard");
    } catch (err) {
      if (err?.status === 403) {
        navigate("/verify-email", {
          state: { email: form.email },
        });
      } else {
        alert(err.message);
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="auth-container">
      <h1>Sign In</h1>

      <div className="user-type-selector">
        <button
          className={userType === "admin" ? "active" : ""}
          onClick={() => setUserType("admin")}
        >
          Admin
        </button>
        <button
          className={userType === "staff" ? "active" : ""}
          onClick={() => setUserType("staff")}
        >
          Staff
        </button>
      </div>

      <form onSubmit={submit}>
        {userType === "staff" ? (
          <input
            name="staffId"
            placeholder="Staff ID"
            onChange={update}
            required
          />
        ) : (
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={update}
            required
          />
        )}

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={update}
          required
        />

        <button disabled={pending}>
          {pending ? "Signing in…" : "Sign In"}
        </button>
      </form>

      {userType === "admin" && (
        <p>
          New here? <Link to="/signup">Create account</Link>
        </p>
      )}
    </div>
  );
}
