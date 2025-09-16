import { useNavigate } from "react-router-dom";

export default function Hero() {
  const nav = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to TheSociety #3</h1>
        <p className="hero-subtitle">
          A modern and responsive playground for learning authentication.
        </p>
        <div className="hero-buttons">
          <button onClick={() => nav("/login")} className="btn primary">
            Get Started
          </button>
          <button className="btn secondary">Learn More</button>
        </div>
      </div>
    </section>
  );
}
