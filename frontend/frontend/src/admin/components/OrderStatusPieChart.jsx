import React from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function OrderStatusPieChart({
  totalOrders,
  pendingOrders,
}) {
  const completedOrders = totalOrders - pendingOrders;

  const data = [
    { name: "Pending Orders", value: pendingOrders },
    { name: "Completed Orders", value: completedOrders },
  ];

  return (
    <div className="chart-box">
      <h4>Orders Status Pie Chart</h4>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          />
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
