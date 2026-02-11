"use client";

import { Pull } from "../types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface PullCostTrendChartProps {
  pulls: Pull[];
}

export default function PullCostTrendChart({ pulls }: PullCostTrendChartProps) {
  // Prepare data for trend - show all pulls for detailed view
  const trendData = pulls.map((pull, index) => ({
    index: index + 1,
    cost: pull.num,
    name: pull.name,
  }));
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Pity Cost Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="index" label={{ value: "Pull Order", position: "insideBottomRight", offset: -5 }} />
          <YAxis label={{ value: "Pity Count", angle: -90, position: "insideLeft" }} />
          <Tooltip 
            formatter={(value) => `${value} wishes`}
            labelFormatter={(label) => `Pull #${label}`}
          />
          <Line
            type="monotone"
            dataKey="cost"
            stroke="#3b82f6"
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Wishes to Get"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
