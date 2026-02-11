import "./Flow.css";

export default function PaymentFlow() {
  return (
    <div className="flow-container">
      <div className="flow-card">
        <h2 className="flow-title">5. Payment & Pickup</h2>

        <div className="flow-box">
          <h3>Order Summary</h3>
          <p>Customer: Rajesh Kumar</p>
          <p>Clothes: 10</p>
          <p>Total Amount: ₹149</p>
        </div>

        <div className="flow-box">
          <h3>Select Payment Method</h3>

          <label>
            <input type="radio" name="pay" /> UPI
          </label>
          <br />
          <label>
            <input type="radio" name="pay" /> Cash
          </label>
          <br />
          <label>
            <input type="radio" name="pay" /> Card
          </label>

          <button className="flow-btn">Pay Now</button>
        </div>

        <p className="success-msg">✅ Notification Sent!</p>

        <button className="flow-btn">Send WhatsApp</button>

        <p className="step-indicator">Step 5 of 5</p>
      </div>
    </div>
  );
}
