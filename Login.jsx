import api from "../services/api";

export default function Login() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Login Page</h2>
      <input placeholder="Email" /><br /><br />
      <input type="password" placeholder="Password" /><br /><br />
      <button>Login</button>
    </div>
  );
}
