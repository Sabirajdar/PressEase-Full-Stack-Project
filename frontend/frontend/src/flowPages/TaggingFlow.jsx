import { useNavigate } from "react-router-dom";
import "./Flow.css";

export default function TaggingFlow() {
  const navigate = useNavigate();

  return (
    <div className="flow-container">
      <div className="flow-card">
        <h2 className="flow-title">3. Order Tagging</h2>

        <div className="flow-box">
          <h3>Order ID: #1024</h3>
          <p>Customer: Rajesh Kumar</p>
          <p>Phone: +91 98987 65432</p>
        </div>

        <div className="flow-box">
          <h3>QR Tag Generated ✅</h3>
          <p>Clothes tagged successfully</p>
        </div>

        <button
          className="flow-btn"
          onClick={() => navigate("/processing-flow")}
        >
          Continue to Processing
        </button>

        <p className="step-indicator">Step 3 of 5</p>
      </div>
    </div>
  );
}
