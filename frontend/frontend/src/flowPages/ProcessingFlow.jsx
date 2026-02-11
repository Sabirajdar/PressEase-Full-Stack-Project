import { useNavigate } from "react-router-dom";
import "./Flow.css";

export default function ProcessingFlow() {
  const navigate = useNavigate();

  return (
    <div className="flow-container">
      <div className="flow-card">
        <h2 className="flow-title">4. Processing</h2>

        <div className="flow-box">
          <p>✔ Clothes Tagged</p>
          <p>✔ Sorted</p>
          <p>✔ Quality Check Done</p>
        </div>

        <div className="flow-box">
          <h3>Now Pressing... 🟢</h3>
          <p>Expected completion: 5 PM</p>
        </div>

        <button
          className="flow-btn"
          onClick={() => navigate("/payment-flow")}
        >
          Proceed to Payment
        </button>

        <p className="step-indicator">Step 4 of 5</p>
      </div>
    </div>
  );
}
