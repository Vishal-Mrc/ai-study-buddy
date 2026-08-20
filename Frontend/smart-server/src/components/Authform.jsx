import { useState } from "react";
import axios from "axios";
import "./Authform.css";

export default function AuthForm({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      const endpoint = isLogin ? "/login" : "/signup";
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : form;

      const res = await axios.post(`https://ai-study-buddy-backend-783181616350.us-central1.run.app${endpoint}`, payload);
      setMessage(isLogin ? "Logged in!" : "Signed up!");
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        onAuthSuccess();
      }
    } catch (err) {
      setMessage(err.response?.data?.detail || "Error occurred");
    }
  };

  const handleGuestLogin = async () => {
    try {
      const res = await axios.post("https://ai-study-buddy-backend-783181616350.us-central1.run.app/guest-login");
      localStorage.setItem("token", res.data.token);
      onAuthSuccess();
    } catch (err) {
      setMessage("Guest login failed");
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <img src="/logo.jpg" alt="Logo" className="auth-logo" />
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        {!isLogin && (
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="primary-btn" onClick={handleSubmit}>
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <p className="message">{message}</p>

        <button className="toggle-btn" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
        </button>

        <hr />

        <button className="guest-btn" onClick={handleGuestLogin}>
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
