import React from "react";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div className="successPage">
      <div className="successCard">
        <h1>🎉 Registration Successful!</h1>
        <p>Your workshop registration has been submitted successfully.</p>

        <button onClick={() => navigate("/")}>
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
}