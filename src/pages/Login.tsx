import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const {state, dispatch} = useAuth();
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');

    const nav = useNavigate();

    function handleMainPage() {
      nav("/")
    }

    function handleLogin(e) {

      e.preventDefault();

      dispatch({type: "LOGIN", payload: user})

      console.log(user, password)
      nav("/dashboard")
    }

  return (
    <section className="login">
      <div className="login-box">
        <h1 className="login-title">Login</h1>

        <form className="login-form" onSubmit={handleLogin}>
          <input value={user} onChange={(e) => setUser(e.target.value)} type="email" placeholder="Email" className="login-input" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="login-input" />
          <button type="submit" className="btn login-button">Login</button>
        </form>

        <p className="login-hint">
          Don’t have an account? <a onClick={handleMainPage} href="#">Sign up</a>
        </p>
      </div>
    </section>
  );
}
