import { useNavigate } from "react-router-dom";
import "./Flow.css";

export default function ContactFlow() {
  const navigate = useNavigate();

  return (
    <div className="flow-container">
      <div className="flow-card">
        <h2 className="flow-title">1. Contact Us</h2>

        <div className="flow-box">
          <h3>WhatsApp</h3>
          <p>+91 98765 43210</p>
          <button
            className="flow-btn"
            onClick={() => navigate("/service-flow")}
          >
            Open Chat
          </button>
        </div>

        <div className="flow-box">
          <h3>Phone Call</h3>
          <p>+91 98765 43210</p>
          <button className="flow-btn">Call Now</button>
        </div>

        <div className="flow-box">
          <h3>Walk-In</h3>
          <button className="flow-btn">Visit Store</button>
        </div>

        <p className="step-indicator">Step 1 of 5</p>
      </div>
    </div>
  );
}
