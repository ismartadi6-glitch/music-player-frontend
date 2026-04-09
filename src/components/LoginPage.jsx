import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleToggleMode = () => {
    setIsAdmin((prev) => !prev);
    setError("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const endpoint = isAdmin ? "/api/admin/login" : "/api/login";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Login failed");
      }
      // Redirect based on mode
      if (isAdmin) {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.header}>{isAdmin ? "Admin Login" : "User Login"}</h2>
        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div style={styles.error}>{error}</div>}
        <button style={styles.button} type="submit">
          Login
        </button>
        <div style={styles.toggleContainer}>
          <span
            style={styles.toggleText}
            onClick={handleToggleMode}
            role="button"
            tabIndex={0}
          >
            {isAdmin ? "Login as User" : "Login as Admin"}
          </span>
        </div>
      </form>
    </div>
  );
};

// Inline styles for simplicity and responsiveness
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f5f6fa",
    padding: "16px",
  },
  form: {
    background: "#fff",
    padding: "32px 24px",
    borderRadius: "8px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: "350px",
    gap: "16px",
  },
  header: {
    margin: 0,
    marginBottom: "8px",
    textAlign: "center",
    fontWeight: 600,
    fontSize: "1.5rem",
    color: "#222",
  },
  input: {
    padding: "10px 12px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
    outline: "none",
    transition: "border 0.2s",
  },
  button: {
    padding: "10px 0",
    background: "#1db954",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: "8px",
    transition: "background 0.2s",
  },
  toggleContainer: {
    marginTop: "16px",
    textAlign: "center",
  },
  toggleText: {
    color: "#1db954",
    cursor: "pointer",
    textDecoration: "underline",
    fontSize: "0.95rem",
    userSelect: "none",
  },
  error: {
    color: "#e74c3c",
    background: "#fbeaea",
    borderRadius: "4px",
    padding: "8px",
    fontSize: "0.95rem",
    textAlign: "center",
  },
};

export default LoginPage;
