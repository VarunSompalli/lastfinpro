import React, { useState, useEffect } from "react";

export default function Login({ onLogin, onSignup }) {
  const [user, setUser] = useState({
    username: "",
    password: "",
    role: "user",
    adminCode: ""
  });

  const [errors, setErrors] = useState({});
  const [captcha, setCaptcha] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // COMMON ADMIN ACCESS CODE
  const ADMIN_ACCESS_CODE = "999999";

  // Generate Captcha
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptcha(code);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const validateForm = () => {
    const newErrors = {};

    // USERNAME VALIDATION
    if (user.role === "admin") {
      if (!/^[0-9]+$/.test(user.username)) {
        newErrors.username =
          "Admin ID must be numbers only and between 0000 - 9999";
      } else if (Number(user.username) < 0 || Number(user.username) > 9999) {
        newErrors.username = "Admin ID must be between 0000 and 9999";
      }
    }

    if (user.role === "user") {
      const num = Number(user.username);

      if (!/^[0-9]+$/.test(user.username)) {
        newErrors.username =
          "User ID must be numbers only and between 200000000 - 2999999999";
      } else if (num < 200000000 || num > 2999999999) {
        newErrors.username =
          "User ID must be between 200000000 and 2999999999";
      }
    }

    // PASSWORD VALIDATION
    const pass = user.password;
    const passwordConditions = [
      { regex: /[A-Z]/, message: "At least 1 uppercase letter" },
      { regex: /[a-z]/, message: "At least 1 lowercase letter" },
      { regex: /[0-9]/, message: "At least 1 number" },
      { regex: /[^A-Za-z0-9]/, message: "At least 1 special character" },
      { test: pass.length >= 6, message: "Minimum 6 characters" },
    ];

    const failed = passwordConditions.filter(
      (cond) => !(cond.regex ? cond.regex.test(pass) : cond.test)
    );

    if (failed.length > 0) {
      newErrors.password = "Password must meet all requirements.";
    }

    // ADMIN ACCESS CODE VALIDATION
    if (user.role === "admin") {
      if (!user.adminCode.trim()) {
        newErrors.adminCode = "Admin access code is required";
      } else if (user.adminCode !== ADMIN_ACCESS_CODE) {
        newErrors.adminCode = "Invalid admin access code";
      }
    }

    // CAPTCHA VALIDATION
    if (captchaInput.trim() !== captcha.trim()) {
      newErrors.captcha = "Incorrect CAPTCHA";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onLogin(user);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="logo">
              <span className="logo-icon">📚</span>
              <h1>EduVault</h1>
            </div>
            <h2>Welcome Back</h2>
            <p>Sign in to access educational resources</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {/* Username */}
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={user.username}
                onChange={(e) =>
                  setUser({ ...user, username: e.target.value })
                }
                className={errors.username ? "error" : ""}
              />
              {errors.username && (
                <span className="error-text">{errors.username}</span>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <label>Password</label>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={user.password}
                  onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                  }
                  className={errors.password ? "error" : ""}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {/* Password rules always visible */}
              <ul className="password-rules">
                <li>At least 1 uppercase letter</li>
                <li>At least 1 lowercase letter</li>
                <li>At least 1 number</li>
                <li>At least 1 special character</li>
                <li>Minimum 6 characters</li>
              </ul>

              {errors.password && (
                <span className="error-text">{errors.password}</span>
              )}
            </div>

            {/* Role Selection */}
            <div className="form-group">
              <label>Login As</label>
              <select
                value={user.role}
                onChange={(e) =>
                  setUser({ ...user, role: e.target.value })
                }
              >
                <option value="user">👤 User</option>
                <option value="admin">👑 Admin</option>
              </select>
            </div>

            {/* ADMIN ACCESS CODE — Only shows for admin */}
            {user.role === "admin" && (
              <div className="form-group">
                <label>Admin Access Code</label>
                <input
                  type="password"
                  placeholder="Enter admin access code"
                  value={user.adminCode}
                  onChange={(e) =>
                    setUser({ ...user, adminCode: e.target.value })
                  }
                  className={errors.adminCode ? "error" : ""}
                />
                {errors.adminCode && (
                  <span className="error-text">{errors.adminCode}</span>
                )}
              </div>
            )}

            {/* CAPTCHA */}
            <div className="form-group">
              <label>Enter CAPTCHA</label>

              <div className="captcha-box">{captcha}</div>

              <input
                type="text"
                placeholder="Type the CAPTCHA above"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                className={errors.captcha ? "error" : ""}
              />

              {errors.captcha && (
                <span className="error-text">{errors.captcha}</span>
              )}

              <button
                type="button"
                className="refresh-btn"
                onClick={generateCaptcha}
              >
                Refresh CAPTCHA
              </button>
            </div>

            {/* LOGIN BUTTON */}
            <button type="submit" className="login-btn">
              Sign In
            </button>

            {/* SIGNUP LINK */}
            <p className="signup-text">
              New to EduVault?{" "}
              <span className="signup-link" onClick={onSignup}>
                Create an account
              </span>
            </p>
          </form>
        </div>

        {/* Right Side Panel */}
        <div className="login-graphics">
          <div className="graphic-content">
            <h3>Unlock Knowledge</h3>
            <p>
              Access curated educational resources, share insights, and grow
              together with our community.
            </p>
            <div className="features">
              <div className="feature">
                <span className="icon">📚</span> Extensive Library
              </div>
              <div className="feature">
                <span className="icon">👥</span> Community Driven
              </div>
              <div className="feature">
                <span className="icon">🚀</span> Easy Access
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
