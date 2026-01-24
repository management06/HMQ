import { useState } from "react";
import { authClient } from "../auth";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const update = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setPending(true);

    try {
      await authClient.signUp.email(form);
      navigate("/verify-email", { state: { email: form.email } });
    } catch (err) {
      alert(err.message);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="auth-container">
      <h1>Create Account</h1>

      <form onSubmit={submit}>
        <input
          name="name"
          placeholder="Full Name"
          onChange={update}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={update}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={update}
          required
        />

        <button disabled={pending}>
          {pending ? "Creating…" : "Sign Up"}
        </button>
      </form>

      <p>
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
