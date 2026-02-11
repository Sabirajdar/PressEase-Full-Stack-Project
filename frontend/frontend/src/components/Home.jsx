import { useNavigate } from "react-router-dom"; // import for navigation
import "./Home.css";

import ironingImg from "../assets/image/ironing.png";
import scheduleImg from "../assets/image/schedule.png";
import secondImg from "../assets/image/second.png";
import thirdImg from "../assets/image/third.png";

import customerSecond from "../assets/image/customer_second.png";
import firstCustomer from "../assets/image/first_customer.png";
import customerThird from "../assets/image/thirdcustomer.png";
import WhatsAppButton from "./WhatsAppButton";

const Home = () => {
  const navigate = useNavigate(); // hook for programmatic navigation

  return (
    <>
      {/* Hero Section */}
      <section className="home" id="home">
        <div className="hero">
          <div className="hero-text">
            <h1>Ironing Made Easy!</h1>
            <p>
              Fast, affordable, and convenient cloth pressing service at your
              fingertips.
            </p>
            <div className="hero-buttons">
              <button
                className="btn-primary"
                onClick={() => navigate("/book-order")} // navigate on click
              >
                Book Order
              </button>
              
              <WhatsAppButton className="btn-secondary a" />

<button
  className="btn-primary"
  onClick={() => navigate("/subscription-flow")}
>
  🚀 Start Free Trial
</button>
            </div>
          </div>
          <div className="hero-img">
            <img src={ironingImg} alt="Ironing Service" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="services">
        <div className="feature">
          <h1>🚚</h1>
          <h3>Quick Pickup & Delivery</h3>
          <p>We pick up your clothes and deliver them fresh.</p>
        </div>
        <div className="feature">
          <h1>⏰</h1>
          <h3>Affordable Plans</h3>
          <p>Our experts press your clothes with care.</p>
        </div>
        <div className="feature">
          <h1>⚡</h1>
          <h3>Express 60-Min Service</h3>
          <p>We deliver your freshly pressed clothes to your doorstep.</p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works" id="pricing">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <img src={scheduleImg} alt="Schedule Pickup" />
            <h4>Schedule Pickup</h4>
            <p>Book an order online or via WhatsApp.</p>
          </div>
          <div className="step">
            <img src={secondImg} alt="Press Clothes" />
            <h4>We Press Your Clothes</h4>
            <p>Our experts press your clothes with care.</p>
          </div>
          <div className="step">
            <img src={thirdImg} alt="Quick Delivery" />
            <h4>Quick Delivery</h4>
            <p>We deliver your freshly pressed clothes to your doorstep.</p>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="testimonials" id="contact">
        <h2>Customer Testimonials</h2>
        <div className="testimonial-cards">
          <div className="testimonial">
            <img src={firstCustomer} alt="First customer" />
            <p>
              "Very satisfied with express service. My clothes were ready in
              less than an hour."
            </p>
            <h5>Amit Verma</h5>
          </div>

          <div className="testimonial">
            <img src={customerSecond} alt="Second customer" />
            <p>
              "Excellent and quick service! My clothes were perfectly pressed
              and delivered on time."
            </p>
            <h5>Priya Sharma</h5>
          </div>

          <div className="testimonial">
            <img src={customerThird} alt="Third customer" />
            <p>"Affordable and reliable! I highly recommend PressEase."</p>
            <h5>Deepika S.</h5>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="home-footer">
          <div className="footer-item">
            💬 Chat on WhatsApp<br />
            <span>+91 8446640804</span>
          </div>
          <div className="footer-item">
            📞 Give Us a Call<br />
            <span>+91 8446640804</span>
          </div>
          <div className="footer-item">
            🏬 Visit Our Store<br />
            <span>+91 8446640804</span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
