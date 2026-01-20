import { useState, useEffect } from "react";
import { authClient } from "./auth.js";
import "./App.css";

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signInPending, setSignInPending] = useState(false);
  const [signUpPending, setSignUpPending] = useState(false);

  useEffect(() => {
    // Check for email verification token on page load
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    if (token) {
      // Automatically verify email if token is present
      authClient
        .verifyEmail({
          url: window.location.href,
        })
        .then(() => {
          console.log("Email verified successfully");
          setVerificationSuccess(true);
          // Clean up URL
          window.history.replaceState(
            {},
            document.title,
            window.location.pathname,
          );
          // Refresh session
          setTimeout(() => {
            authClient.getSession().then(setSession);
          }, 1000);
        })
        .catch((error) => {
          console.error("Email verification failed:", error);
        });
    }

    // Get initial session
    authClient
      .getSession()
      .then((sessionData) => {
        console.log("Session data:", sessionData);
        setSession(sessionData);
      })
      .finally(() => setLoading(false));
  }, []);

  const [isSignUp, setIsSignUp] = useState(false);
  const [isStaff, setIsStaff] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState("");
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    staffId: "",
  });

  const handleSendVerification = async () => {
    try {
      await authClient.sendVerificationEmail({
        email: verificationEmail,
      });
      alert("Verification email sent!");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleVerifyEmail = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    if (!token) {
      alert("No verification token found");
      return;
    }
    try {
      await authClient.verifyEmail({
        url: window.location.href,
      });
      setVerificationSuccess(true);
      setNeedsVerification(false);
      window.history.replaceState({}, document.title, window.location.pathname);
      setTimeout(() => {
        authClient.getSession().then(setSession);
      }, 1000);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      await authClient.requestPasswordReset({
        email: resetEmail,
      });
      alert("Password reset email sent!");
      setShowForgotPassword(false);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isStaff) {
        // Staff sign in
        setSignInPending(true);
        await authClient.staff.signInStaff({
          body: {
            staffId: formData.staffId,
            password: formData.password,
          },
        });
        const newSession = await authClient.getSession();
        console.log("After staff sign in, session:", newSession);
        setSession(newSession);
      } else {
        if (isSignUp) {
          setSignUpPending(true);
          await authClient.signUp.email({
            email: formData.email,
            password: formData.password,
            name: formData.name,
          });
          setNeedsVerification(true);
          setVerificationEmail(formData.email);
        } else {
          setSignInPending(true);
          await authClient.signIn.email({
            email: formData.email,
            password: formData.password,
          });
          const newSession = await authClient.getSession();
          console.log("After sign in, session:", newSession);
          setSession(newSession);
        }
      }
    } catch (error) {
      if (error.status === 403) {
        alert("Please verify your email address");
        setNeedsVerification(true);
        setVerificationEmail(formData.email);
      } else {
        alert(error.message);
      }
    } finally {
      setSignInPending(false);
      setSignUpPending(false);
    }
  };

  if (showForgotPassword) {
    return (
      <div className="auth-container fade-in">
        <div className="auth-header">
          <h1>Reset Password</h1>
          <p>Enter your email address and we'll send you a reset link</p>
        </div>
        <form className="auth-form" onSubmit={handleForgotPassword}>
          <div className="form-group">
            <label htmlFor="reset-email">Email Address</label>
            <input
              id="reset-email"
              type="email"
              placeholder="Enter your email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              required
            />
          </div>
          <div className="auth-actions">
            <button type="submit" className="btn btn-primary">
              Send Reset Email
            </button>
            <button
              type="button"
              className="btn btn-link"
              onClick={() => setShowForgotPassword(false)}
            >
              ← Back to Sign In
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (needsVerification) {
    return (
      <div className="auth-container fade-in">
        <div className="verification-section">
          <h1>Check Your Email</h1>
          <p>
            We've sent a verification link to{" "}
            <span className="verification-email">{verificationEmail}</span>
          </p>
          <p>
            Please click the link in the email to verify your account and
            complete your registration.
          </p>
          <div className="auth-actions">
            <button
              onClick={handleSendVerification}
              className="btn btn-secondary"
            >
              Resend Verification Email
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (verificationSuccess) {
    return (
      <div className="auth-container fade-in">
        <div className="verification-section">
          <h1>✅ Email Verified!</h1>
          <p>
            Your email has been successfully verified. You can now sign in to
            your account.
          </p>
          <div className="auth-actions">
            <button
              onClick={() => setVerificationSuccess(false)}
              className="btn btn-primary"
            >
              Continue to Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (session && session.user) {
    return (
      <div className="auth-container fade-in">
        <div className="dashboard">
          <h1>Welcome back!</h1>
          <div className="user-info">
            <div className="user-name">
              {session.user?.name || session.name || "User"}
            </div>
            <div className="user-role">
              {session.user?.role || session.role || "Admin"}
            </div>
          </div>
          <button
            onClick={async () => {
              await authClient.signOut();
              setSession(null);
            }}
            className="btn btn-secondary"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container fade-in">
      <div className="auth-header">
        <h1>{isSignUp ? "Create Account" : "Welcome Back"}</h1>
        <p>
          {isSignUp
            ? "Join our restaurant management platform"
            : "Sign in to manage your restaurant"}
        </p>
      </div>

      <div className="user-type-selector">
        <button
          type="button"
          className={`user-type-option ${!isStaff ? "active" : ""}`}
          onClick={() => setIsStaff(false)}
        >
          Admin
        </button>
        <button
          type="button"
          className={`user-type-option ${isStaff ? "active" : ""}`}
          onClick={() => setIsStaff(true)}
        >
          Staff
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isStaff ? (
          <>
            <div className="form-group">
              <label htmlFor="staff-id">Staff ID</label>
              <input
                id="staff-id"
                type="text"
                name="staffId"
                placeholder="Enter your staff ID"
                value={formData.staffId}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="staff-password">Password</label>
              <input
                id="staff-password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </>
        ) : (
          <>
            {isSignUp && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        <div className="auth-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={signInPending || signUpPending}
          >
            {signInPending || signUpPending ? (
              <>
                <div
                  className="loading-spinner"
                  style={{ width: "16px", height: "16px", borderWidth: "2px" }}
                ></div>
                {isStaff
                  ? "Signing In..."
                  : isSignUp
                    ? "Creating Account..."
                    : "Signing In..."}
              </>
            ) : isStaff ? (
              "Staff Sign In"
            ) : isSignUp ? (
              "Create Account"
            ) : (
              "Sign In"
            )}
          </button>

          {!isStaff && (
            <div className="auth-toggle">
              <button
                type="button"
                className="btn btn-link"
                onClick={() => setIsSignUp(!isSignUp)}
              >
                {isSignUp
                  ? "Already have an account? Sign In"
                  : "Need an account? Sign Up"}
              </button>
            </div>
          )}

          {!isStaff && !isSignUp && (
            <div className="auth-toggle">
              <button
                type="button"
                className="btn btn-link"
                onClick={() => setShowForgotPassword(true)}
              >
                Forgot your password?
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}

export default App;
