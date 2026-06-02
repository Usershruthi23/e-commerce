import { useState } from "react";


function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // temporary demo logic
    console.log("Login Data:", { email, password });

    alert("Login clicked (check console)");
  };

  return (
    <>


      <div className="auth-container">
        <form className="auth-card" onSubmit={handleLogin}>
          <h1>🔐 Welcome Back</h1>
          <p>Login to continue shopping</p>

          <input
            type="email"
            placeholder="📧 Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="🔑 Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button className="login-btn" type="submit">
            🚀 Login
          </button>

          <p>Forgot Password?</p>
        </form>
      </div>


    </>
  );
}

export default Login;