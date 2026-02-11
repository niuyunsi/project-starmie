"use client";

import { Pull } from "../types";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface RarityBreakdownChartProps {
  pulls: Pull[];
}

export default function RarityBreakdownChart({ pulls }: RarityBreakdownChartProps) {
  const limited = pulls.filter((p) => p.isLimit).length;
  const standard = pulls.filter((p) => !p.isLimit).length;
  
  const data = [
    { name: "Limited Characters", value: limited, percentage: ((limited / pulls.length) * 100).toFixed(1) },
    { name: "Standard Characters", value: standard, percentage: ((standard / pulls.length) * 100).toFixed(1) },
  ];
  
  const COLORS = ["#a855f7", "#9ca3af"];
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Character Type Breakdown</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => {
              const item = data.find(d => d.value === value);
              return item ? `${item.name}: ${item.percentage}%` : '';
            }}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {COLORS.map((color, index) => (
              <Cell key={`cell-${index}`} fill={color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => {
            if (typeof value === 'number') {
              return value.toString();
            }
            return '';
          }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="p-3 bg-purple-50 rounded">
          <p className="text-sm text-gray-600">Limited</p>
          <p className="text-2xl font-bold text-purple-600">{limited}</p>
        </div>
        <div className="p-3 bg-gray-100 rounded">
          <p className="text-sm text-gray-600">Standard</p>
          <p className="text-2xl font-bold text-gray-600">{standard}</p>
        </div>
      </div>
    </div>
  );
}
