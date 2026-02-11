import React from "react";
import { useNavigate } from "react-router-dom";

const SubscriptionFlow = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Choose Your Subscription Plan</h2>
      <p>Save more with monthly ironing subscriptions</p>

      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        {/* Basic */}
        <div className="plan-card">
          <h3>Basic</h3>
          <h1>₹299</h1>
          <p>15 clothes / month</p>
          <button onClick={() => navigate("/payment-flow")}>
            Subscribe
          </button>
        </div>

        {/* Standard */}
        <div className="plan-card">
          <h3>Standard ⭐</h3>
          <h1>₹499</h1>
          <p>30 clothes / month</p>
          <button onClick={() => navigate("/payment-flow")}>
            Subscribe
          </button>
        </div>

        {/* Premium */}
        <div className="plan-card">
          <h3>Premium</h3>
          <h1>₹799</h1>
          <p>Unlimited clothes</p>
          <button onClick={() => navigate("/payment-flow")}>
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionFlow;
