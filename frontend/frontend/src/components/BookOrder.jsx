import axios from "axios";
import { useState } from "react";
import "./BookOrder.css";

/* ✅ Load Razorpay script dynamically */
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

const BookOrder = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    addressLine: "",
    landmark: "",
    pincode: "",
    totalClothes: 1,
    pickupDate: "",
    timeSlot: "",
    paymentMethod: "CASH_ON_DELIVERY",
  });

  const [message, setMessage] = useState("");

  /* ✅ Handle input changes */
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "totalClothes" && value < 1) return;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  /* ✅ Razorpay Payment Function */
  const handlePayment = async () => {
    const res = await loadRazorpayScript();

    if (!res) {
      alert("❌ Razorpay SDK failed to load. Check your internet!");
      return;
    }

    const amount = formData.totalClothes * 10 * 100;

    try {
      /* ✅ Step 1: Create Razorpay Order from Backend */
      const orderResponse = await axios.post(
        "http://localhost:8080/api/payment/create-order",
        {
          amount: amount,
        }
      );

      const razorpayOrder = orderResponse.data;

      /* ✅ Step 2: Open Razorpay Checkout */
      const options = {
        key: "rzp_test_xxxxxxxx", // ✅ Replace with your Razorpay Test Key
        amount: razorpayOrder.amount,
        currency: "INR",
        name: "Ironing Service",
        description: "Ironing Pickup Payment",

        order_id: razorpayOrder.id,

        handler: async function (response) {
          setMessage(
            `✅ Payment Successful! Payment ID: ${response.razorpay_payment_id}`
          );

          /* ✅ Step 3: Place Order After Payment */
          await axios.post("http://localhost:8080/api/orders", {
            ...formData,
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            paymentStatus: "PAID",
          });

          setMessage("✅ Order Confirmed Successfully!");

          /* ✅ Reset Form */
          setFormData({
            customerName: "",
            phone: "",
            addressLine: "",
            landmark: "",
            pincode: "",
            totalClothes: 1,
            pickupDate: "",
            timeSlot: "",
            paymentMethod: "CASH_ON_DELIVERY",
          });
        },

        prefill: {
          name: formData.customerName,
          contact: formData.phone,
        },

        theme: {
          color: "#3399cc",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Payment Error:", error);
      alert("❌ Payment Failed! Backend order not created.");
    }
  };

  /* ✅ Submit Order */
  const handleSubmit = async (e) => {
    e.preventDefault();

    /* ✅ If Online Payment Selected */
    if (
      formData.paymentMethod === "ONLINE_PHONEPE" ||
      formData.paymentMethod === "ONLINE_UPI"
    ) {
      handlePayment();
      return;
    }

    /* ✅ Cash on Delivery */
    try {
      const response = await axios.post(
        "http://localhost:8080/api/orders",
        formData,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      setMessage(`✅ Order Confirmed! Total Amount: ₹${response.data.totalAmount}`);

      setFormData({
        customerName: "",
        phone: "",
        addressLine: "",
        landmark: "",
        pincode: "",
        totalClothes: 1,
        pickupDate: "",
        timeSlot: "",
        paymentMethod: "CASH_ON_DELIVERY",
      });
    } catch (error) {
      console.error("Order Error:", error);
      setMessage("❌ Failed to Place Order!");
    }
  };

  return (
    <div className="order-container">
      <h2 className="title">Place Your Ironing Order</h2>

      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit}>
        {/* 1. Customer Details */}
        <h3>1. Customer Details</h3>
        <input
          type="text"
          name="customerName"
          placeholder="Name"
          value={formData.customerName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        {/* 2. Pickup Address */}
        <h3>2. Pickup Address</h3>
        <input
          type="text"
          name="addressLine"
          placeholder="Address"
          value={formData.addressLine}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="landmark"
          placeholder="Landmark"
          value={formData.landmark}
          onChange={handleChange}
        />

        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          value={formData.pincode}
          onChange={handleChange}
          required
        />

        {/* 3. Clothes Quantity */}
        <h3>3. Clothes Quantity</h3>
        <input
          type="number"
          name="totalClothes"
          min="1"
          value={formData.totalClothes}
          onChange={handleChange}
          required
        />

        {/* 4. Pickup Schedule */}
        <h3>4. Pickup Schedule</h3>
        <input
          type="date"
          name="pickupDate"
          value={formData.pickupDate}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="timeSlot"
          placeholder="Time Slot (e.g. 10AM - 12PM)"
          value={formData.timeSlot}
          onChange={handleChange}
          required
        />

        {/* 5. Bill Summary */}
        <h3>5. Bill Summary</h3>
        <p>
          ₹10 × {formData.totalClothes} = ₹{formData.totalClothes * 10}
        </p>

        {/* 6. Payment */}
        <h3>6. Payment</h3>
        <select
          name="paymentMethod"
          value={formData.paymentMethod}
          onChange={handleChange}
        >
          <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
          <option value="ONLINE_PHONEPE">PhonePe</option>
          <option value="ONLINE_UPI">UPI</option>
        </select>

        {/* Confirm Button */}
        <button type="submit" className="confirm-btn">
          {formData.paymentMethod === "CASH_ON_DELIVERY"
            ? "Confirm Ironing Pickup"
            : "Pay Now"}
        </button>
      </form>
    </div>
  );
};

export default BookOrder;
