"use client";

import Image from "next/image";
import { Pull } from "../types";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { getCharacterAvatar } from "../data/characters";

interface RarityBreakdownChartProps {
  pulls: Pull[];
}

export default function RarityBreakdownChart({ pulls }: RarityBreakdownChartProps) {
  const limitedPulls = pulls.filter((p) => p.isLimit);
  const standardPulls = pulls.filter((p) => !p.isLimit);
  
  const limited = limitedPulls.length;
  const standard = standardPulls.length;
  
  const data = [
    { name: "Limited Characters", value: limited, percentage: ((limited / pulls.length) * 100).toFixed(1) },
    { name: "Standard Characters", value: standard, percentage: ((standard / pulls.length) * 100).toFixed(1) },
  ];
  
  const COLORS = ["#a855f7", "#9ca3af"];
  
  // Get unique characters for each category
  const uniqueLimited = Array.from(new Map(limitedPulls.map(p => [p.name, p])).values()).slice(0, 4);
  const uniqueStandard = Array.from(new Map(standardPulls.map(p => [p.name, p])).values()).slice(0, 4);
  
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
        <div className="p-4 bg-purple-50 rounded">
          <p className="text-sm text-gray-600 mb-2">Limited</p>
          <p className="text-2xl font-bold text-purple-600 mb-3">{limited}</p>
          <div className="flex gap-2 flex-wrap">
            {uniqueLimited.map((pull) => {
              const avatar = getCharacterAvatar(pull.name);
              return avatar ? (
                <Image
                  key={pull.name}
                  src={avatar}
                  alt={pull.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                  title={pull.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              ) : null;
            })}
          </div>
        </div>
        <div className="p-4 bg-gray-100 rounded">
          <p className="text-sm text-gray-600 mb-2">Standard</p>
          <p className="text-2xl font-bold text-gray-600 mb-3">{standard}</p>
          <div className="flex gap-2 flex-wrap">
            {uniqueStandard.map((pull) => {
              const avatar = getCharacterAvatar(pull.name);
              return avatar ? (
                <Image
                  key={pull.name}
                  src={avatar}
                  alt={pull.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                  title={pull.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              ) : null;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
