import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>ArchitectAI</h1>

        <h3>AI Software Architecture & Engineering Assistant</h3>

        <input type="email" placeholder="Email Address" />

        <input type="password" placeholder="Password" />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default LoginPage;
