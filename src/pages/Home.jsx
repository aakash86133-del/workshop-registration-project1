import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="overlay">
        <div className="home-card">

          <h1 className="title">
            🌿 Workshop Registration 🌿
          </h1>

          <h2 className="subtitle">
            ✨ Learn • Build • Grow ✨
          </h2>

          <p className="desc">
            👨‍💻 Welcome to our Workshop Registration &
            Confirmation App.
            <br />
            📚 Register now and reserve your seat.
          </p>

          <button
            className="btn"
            onClick={() => navigate("/register")}
          >
            🚀 Register Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default Home;