// Authentication Components

import { useState } from "react";
import { Button, Input, Card, Modal, Spinner, Alert } from "./ui.js";

// Auth Layout Component
export const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          {subtitle && <p className="text-gray-600">{subtitle}</p>}
        </div>
        {children}
      </Card>
    </div>
  );
};

// Login Form Component
export const LoginForm = ({
  onSubmit,
  loading = false,
  error = null,
  userType = "admin",
  onUserTypeChange,
}) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    staffId: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <Alert type="danger" message={error} />}

      {/* User Type Selector */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <button
          type="button"
          onClick={() => onUserTypeChange("admin")}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            userType === "admin"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Admin
        </button>
        <button
          type="button"
          onClick={() => onUserTypeChange("staff")}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            userType === "staff"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Staff
        </button>
      </div>

      {userType === "admin" ? (
        <>
          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your email"
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Enter your password"
          />
        </>
      ) : (
        <>
          <Input
            label="Staff ID"
            name="staffId"
            value={formData.staffId}
            onChange={handleChange}
            required
            placeholder="Enter your staff ID"
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Enter your password"
          />
        </>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={loading}
        loading={loading}
      >
        {loading
          ? "Signing In..."
          : `Sign In as ${userType === "admin" ? "Admin" : "Staff"}`}
      </Button>
    </form>
  );
};

// Signup Form Component
export const SignupForm = ({ onSubmit, loading = false, error = null }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors((prev) => ({
        ...prev,
        [e.target.name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <Alert type="danger" message={error} />}

      <Input
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
        placeholder="Enter your full name"
      />

      <Input
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
        placeholder="Enter your email"
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        required
        placeholder="Create a password"
      />

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        required
        placeholder="Confirm your password"
      />

      <Button
        type="submit"
        className="w-full"
        disabled={loading}
        loading={loading}
      >
        {loading ? "Creating Account..." : "Create Admin Account"}
      </Button>
    </form>
  );
};

// Forgot Password Form Component
export const ForgotPasswordForm = ({
  onSubmit,
  onBack,
  loading = false,
  error = null,
  success = null,
}) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(email);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <Alert type="danger" message={error} />}
      {success && <Alert type="success" message={success} />}

      <Input
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="Enter your email address"
      />

      <div className="space-y-3">
        <Button
          type="submit"
          className="w-full"
          disabled={loading}
          loading={loading}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onBack}
        >
          Back to Sign In
        </Button>
      </div>
    </form>
  );
};

// Email Verification Component
export const EmailVerification = ({
  email,
  onResend,
  onContinue,
  loading = false,
}) => {
  return (
    <div className="text-center space-y-6">
      <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
        <svg
          className="w-8 h-8 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Check Your Email
        </h2>
        <p className="text-gray-600 mb-4">
          We've sent a verification link to <strong>{email}</strong>
        </p>
        <p className="text-sm text-gray-500">
          Click the link in the email to verify your account and continue.
        </p>
      </div>

      <div className="space-y-3">
        <Button
          onClick={onResend}
          variant="outline"
          disabled={loading}
          loading={loading}
        >
          {loading ? "Sending..." : "Resend Verification Email"}
        </Button>

        <Button onClick={onContinue} variant="secondary">
          Continue to Sign In
        </Button>
      </div>
    </div>
  );
};

// Verification Success Component
export const VerificationSuccess = ({ onContinue }) => {
  return (
    <div className="text-center space-y-6">
      <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
        <svg
          className="w-8 h-8 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Email Verified!
        </h2>
        <p className="text-gray-600">
          Your email has been successfully verified. You can now sign in to your
          account.
        </p>
      </div>

      <Button onClick={onContinue} className="w-full">
        Continue to Sign In
      </Button>
    </div>
  );
};
