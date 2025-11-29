import React, { useState } from "react";

export default function Signup({ onSignupSuccess }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "user",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(null);

  // Password rules checker
  const validatePassword = (pwd) => {
    const rules = [];

    if (!/[A-Z]/.test(pwd)) rules.push("• At least 1 uppercase letter");
    if (!/[a-z]/.test(pwd)) rules.push("• At least 1 lowercase letter");
    if (!/[0-9]/.test(pwd)) rules.push("• At least 1 number");
    if (!/[!@#$%^&*(),.?\":{}|<>]/.test(pwd))
      rules.push("• At least 1 special character");
    if (pwd.length < 6) rules.push("• Minimum 6 characters required");

    return rules;
  };

  // Username rules checker
  const validateUsername = (username, role) => {
    if (!/^[0-9]+$/.test(username)) {
      return role === "admin"
        ? "Admin ID must contain numbers only"
        : "User ID must contain numbers only";
    }

    const num = Number(username);

    if (role === "admin") {
      if (num < 0 || num > 9999)
        return "Admin ID must be between 0000 and 9999";
    }

    if (role === "user") {
      if (num < 200000000 || num > 2999999999)
        return "User ID must be between 200000000 and 2999999999";
    }

    return null;
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const newErrors = {};
    setMessage(null);

    // Username validation
    const usernameError = validateUsername(form.username, form.role);
    if (usernameError) newErrors.username = usernameError;

    // Password validation
    const pwdErrors = validatePassword(form.password);
    if (pwdErrors.length > 0) newErrors.password = pwdErrors;

    // If there are errors -> signup failed
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setMessage({
        type: "error",
        text: "Signup Failed. Please fix the errors above.",
      });
      return;
    }

    // No errors → success
    setErrors({});
    setMessage({
      type: "success",
      text: "Signup Successful! You can now log in.",
    });

    // Allow login
    setTimeout(() => {
      onSignupSuccess(form);
    }, 2000);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        
        {/* Left Panel */}
        <div className="login-card">
          <div className="login-header">
            <div className="logo">
              <span className="logo-icon">📝</span>
              <h1>Signup</h1>
            </div>
            <p>Create your EduVault account</p>
          </div>

          <form className="login-form" onSubmit={handleSignup}>
            
            {/* Username */}
            <div className="form-group">
              <label>Create Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={form.username}
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value })
                }
                className={errors.username ? "error" : ""}
              />
              {errors.username && (
                <span className="error-text">{errors.username}</span>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <label>Create Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className={errors.password ? "error" : ""}
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: 10,
                    top: 10,
                    cursor: "pointer",
                  }}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>

              {/* Show password rule errors */}
              {errors.password && (
                <ul className="error-text">
                  {errors.password.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Role Selection */}
            <div className="form-group">
              <label>Signup As</label>
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
              >
                <option value="user">👤 User</option>
                <option value="admin">👑 Admin</option>
              </select>
            </div>

            <button className="login-btn" type="submit">
              Create Account
            </button>

            {message && (
              <p
                style={{
                  marginTop: "15px",
                  color: message.type === "success" ? "green" : "red",
                  fontWeight: "600",
                }}
              >
                {message.text}
              </p>
            )}
          </form>
        </div>

        {/* Right Side Panel */}
        <div className="login-graphics">
          <div className="graphic-content">
            <h3>Start Your Learning Journey</h3>
            <p>Create an account to access thousands of resources instantly.</p>
            <div className="features">
              <div className="feature"><span className="icon">📚</span> Massive Library</div>
              <div className="feature"><span className="icon">⚡</span> Fast Access</div>
              <div className="feature"><span className="icon">🔒</span> Secure Login</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
