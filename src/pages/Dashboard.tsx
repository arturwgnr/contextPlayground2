import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { state, dispatch } = useAuth();

  return (
    <section className={state.isDarkMode ? "dashboard dark" : "dashboard light"}>
      
      <div className="dashboard-container">
        <h1 className="dashboard-title">Dashboard</h1>
        <button className="theme-toggle" onClick={() => dispatch({type: "TOGGLE_THEME"})} >Toggle Theme</button>

        <p className="dashboard-subtitle">Welcome, {state.user}</p>

        <div className="dashboard-cards">
          <div className="card">
            <h2 className="card-title">Profile</h2>
            <p className="card-text">View and edit your profile details.</p>
            <button className="btn card-button">Go</button>
          </div>

          <div className="card">
            <h2 className="card-title">Settings</h2>
            <p className="card-text">Manage your preferences and theme.</p>
            <button className="btn card-button">Go</button>
          </div>

          <div className="card">
            <h2 className="card-title">Activity</h2>
            <p className="card-text">Check your recent actions and progress.</p>
            <button className="btn card-button">Go</button>
          </div>
        </div>
      </div>
    </section>
  );
}