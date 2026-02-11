import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Services from "./components/Services";
import Login from "./components/Login";
import BookOrder from "./components/BookOrder";

import Dashboard from "./admin/pages/Dashboard";

import ContactFlow from "./flowPages/ContactFlow";
import ServiceFlow from "./flowPages/ServiceFlow";
import TaggingFlow from "./flowPages/TaggingFlow";
import ProcessingFlow from "./flowPages/ProcessingFlow";
import PaymentFlow from "./flowPages/PaymentFlow";
import SubscriptionFlow from "./flowPages/SubscriptionFlow";

function App() {
  return (
    <Router>
      {/* Navbar visible on all pages */}
      <Navbar />

      <Routes>
        {/* ================= MAIN PAGES ================= */}

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Services Normal Page */}
        <Route path="/services" element={<Services />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Book Order Page */}
        <Route path="/book-order" element={<BookOrder />} />

        {/* Admin Dashboard */}
        <Route path="/admin/dashboard" element={<Dashboard />} />

        {/* ================= BOOKING FLOW PAGES ================= */}

        {/* Step 1 */}
        <Route path="/contact-flow" element={<ContactFlow />} />

        {/* Step 2 */}
        <Route path="/service-flow" element={<ServiceFlow />} />

        {/* Step 3 */}
        <Route path="/tagging-flow" element={<TaggingFlow />} />

        {/* Step 4 */}
        <Route path="/processing-flow" element={<ProcessingFlow />} />

        {/* Step 5 */}
        <Route path="/payment-flow" element={<PaymentFlow />} />
        <Route path="/subscription-flow" element={<SubscriptionFlow />} />
      </Routes>
    </Router>
  );
}

export default App;
