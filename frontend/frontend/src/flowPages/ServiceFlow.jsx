import { useNavigate } from "react-router-dom";
import "./Flow.css";

export default function ServiceFlow() {
  const navigate = useNavigate();

  return (
    <div className="flow-container">
      <div className="flow-card">
        <h2 className="flow-title">2. Service Selection</h2>

        <div className="flow-box">
          <h3>How many clothes?</h3>
          <input
            type="number"
            placeholder="10"
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              marginTop: "10px",
            }}
          />
        </div>

        <div className="flow-box">
          <h3>Standard Pressing</h3>
          <p>₹99 (Up to 5 hours)</p>
          <button
            className="flow-btn"
            onClick={() => navigate("/tagging-flow")}
          >
            Select Standard
          </button>
        </div>

        <div className="flow-box">
          <h3>Express 60 Min</h3>
          <p>₹149 (+₹50 Express Fee)</p>
          <button
            className="flow-btn"
            onClick={() => navigate("/tagging-flow")}
          >
            Select Express
          </button>
        </div>

        <p className="step-indicator">Step 2 of 5</p>
      </div>
    </div>
  );
}
