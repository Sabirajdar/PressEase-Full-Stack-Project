import { useEffect, useState } from "react";
import "../styles/dashboard.css";
import StatCard from "../components/StatCard";
import OrderStatusPieChart from "../components/OrderStatusPieChart";
import axios from "axios";

export default function Dashboard() {
  const [totalOrders, setTotalOrders] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  // ✅ Fetch Dashboard Data
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/orders")
      .then((res) => {
        const orders = res.data;

        // ✅ Total Orders Count
        setTotalOrders(orders.length);

        // ✅ Pending Orders Count
        const pending = orders.filter(
          (o) => o.status === "Pending"
        ).length;
        setPendingOrders(pending);

        // ✅ Total Revenue Sum
        const revenue = orders.reduce(
          (sum, order) => sum + order.totalAmount,
          0
        );
        setTotalRevenue(revenue);
      })
      .catch((err) => console.log("Dashboard Error:", err));
  }, []);

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      {/* ✅ Stat Cards */}
      <div className="stats-row">
        <StatCard title="Total Orders" value={totalOrders} color="green" />

        <StatCard title="Pending Orders" value={pendingOrders} color="blue" />

        <StatCard
          title="Total Revenue"
          value={`₹${totalRevenue}`}
          color="red"
        />
      </div>

      {/* ✅ Overview Boxes */}
      <div className="charts-row">
        <div className="chart-box">
          <h4>Orders Overview</h4>
          <p>Total Orders: {totalOrders}</p>
        </div>

        <div className="chart-box">
          <h4>Revenue Overview</h4>
          <p>Total Revenue: ₹{totalRevenue}</p>
        </div>
      </div>

      {/* ✅ Pie Chart Section Below */}
      <div className="charts-row">
        <OrderStatusPieChart
          totalOrders={totalOrders}
          pendingOrders={pendingOrders}
        />
      </div>
    </div>
  );
}
