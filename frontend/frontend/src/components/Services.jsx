import React from "react";
import "./Services.css";
import { FaTruck, FaWallet, FaBolt } from "react-icons/fa";

function Services() {
  return (
    <section className="services">
      <div className="services-container">
        <div className="service-card">
          <FaTruck className="service-icon" />
          <h4>Quick Pickup & Delivery</h4>
          <p>Doorstep pickup and delivery at your convenience.</p>
        </div>

        <div className="service-card">
          <FaWallet className="service-icon" />
          <h4>Affordable Plans</h4>
          <p>Best pricing plans that suit your daily needs.</p>
        </div>

        <div className="service-card">
          <FaBolt className="service-icon" />
          <h4>Express 60-Min Service</h4>
          <p>Super fast ironing service for urgent orders.</p>
        </div>
      </div>
    </section>
  );
}

export default Services;
