import React, { useEffect, useState } from "react";
import { getExpenses } from "../api/expenses";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

export default function Reports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getExpenses().then(expenses => {
      const grouped = expenses.reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + e.amount;
        return acc;
      }, {});
      setData(Object.entries(grouped).map(([name, value]) => ({ name, value })));
    });
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Reports</h2>
      {data.length ? (
        <PieChart width={400} height={300}>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={100}>
            {data.map((entry, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      ) : (
        <p className="text-gray-500">No data yet.</p>
      )}
    </div>
  );
}
