"use client";

import { Pull } from "../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface PityDistributionChartProps {
  pulls: Pull[];
}

export default function PityDistributionChart({ pulls }: PityDistributionChartProps) {
  // Create bins for pity distribution (0-20, 21-40, 41-60, 61-80, 81+)
  const bins = [
    { range: "0-20", min: 0, max: 20, count: 0, limited: 0, standard: 0 },
    { range: "21-40", min: 21, max: 40, count: 0, limited: 0, standard: 0 },
    { range: "41-60", min: 41, max: 60, count: 0, limited: 0, standard: 0 },
    { range: "61-80", min: 61, max: 80, count: 0, limited: 0, standard: 0 },
    { range: "80+", min: 81, max: Infinity, count: 0, limited: 0, standard: 0 },
  ];
  
  pulls.forEach((pull) => {
    const bin = bins.find((b) => pull.num >= b.min && pull.num <= b.max);
    if (bin) {
      bin.count++;
      if (pull.isLimit) {
        bin.limited++;
      } else {
        bin.standard++;
      }
    }
  });
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Pity Distribution</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={bins}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="range" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="limited" stackId="a" fill="#a855f7" name="Limited" />
          <Bar dataKey="standard" stackId="a" fill="#gray" name="Standard" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
