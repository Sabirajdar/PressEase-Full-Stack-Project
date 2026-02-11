import { useState } from "react";
import { FaEye, FaEyeSlash, FaLock, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; 
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); 

  const handleLogin = async (e) => {
    e.preventDefault();

    const loginData = {
      username: username,
      password: password,
    };

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      if (response.ok) {
        const token = await response.text();
        alert("Login Successful!");

        console.log("Token:", token);

        // ✅ Store token
        localStorage.setItem("token", token);

        // ✅ Redirect to Admin Dashboard
        navigate("/admin/dashboard");
      } else {
        alert("Invalid Username or Password!");
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Server Error!");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="logo">PressEase</h1>
        <h2>Admin / Staff Login</h2>
        <p className="subtitle">Sign in to manage orders and customers.</p>

        <form className="login-form" onSubmit={handleLogin}>
          
          {/* Username */}
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="off"
            />
          </div>

          {/* Password */}
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />

            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Forgot */}
          <div className="forgot">
            <a href="#">Forgot Password?</a>
          </div>

          {/* Login Button */}
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="login-footer">
        <div>
          💬 Chat on WhatsApp <br />
          <span>+91 9446640804</span>
        </div>
        <div>
          📞 Give Us a Call <br />
          <span>+91 8446640804</span>
        </div>
        <div>
          🏬 Visit Our Store <br />
          <span>+91 8446640804</span>
        </div>
      </div>
    </div>
  );
}

export default Login;
