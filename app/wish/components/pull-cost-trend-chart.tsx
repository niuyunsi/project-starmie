"use client";

import { Pull } from "../types";
import { getCharacterAvatar } from "../data/characters";
import Image from "next/image";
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

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    dataKey: string;
    value: number | string;
    payload: {
      index: number;
      cost: number;
      name: string;
    };
  }>;
  label?: string | number;
}

interface CustomDotProps {
  cx?: number;
  cy?: number;
  payload?: {
    index: number;
    cost: number;
    name: string;
  };
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const avatarUrl = getCharacterAvatar(data.name);
    
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <div className="flex items-center gap-2 mb-2">
          {avatarUrl ? (
            <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={avatarUrl}
                alt={data.name}
                fill
                className="object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
              <span className="text-xs">?</span>
            </div>
          )}
          <div>
            <p className="font-semibold text-gray-900">{data.name}</p>
            <p className="text-xs text-gray-500">Pull #{data.index}</p>
          </div>
        </div>
        <p className="text-sm text-gray-700">Cost: <span className="font-semibold">{data.cost} wishes</span></p>
      </div>
    );
  }
  return null;
}

function CustomDot(props: CustomDotProps) {
  const { cx = 0, cy = 0, payload } = props;
  
  if (!payload) {
    return null;
  }

  const avatarUrl = getCharacterAvatar(payload.name);
  
  if (!avatarUrl) {
    // Fallback to circle if no avatar
    return (
      <circle
        cx={cx}
        cy={cy}
        r={12}
        fill="#3b82f6"
        stroke="#ffffff"
        strokeWidth={3}
      />
    );
  }

  // Render avatar image as a small circle on the data point
  return (
    <g>
      <defs>
        <clipPath id={`clip-avatar-${payload.index}`}>
          <circle cx={cx} cy={cy} r={15} />
        </clipPath>
      </defs>
      <image
        x={cx - 15}
        y={cy - 15}
        width={30}
        height={30}
        href={avatarUrl}
        clipPath={`url(#clip-avatar-${payload.index})`}
        style={{ borderRadius: "50%" }}
      />
      <circle
        cx={cx}
        cy={cy}
        r={15}
        fill="none"
        stroke="#ffffff"
        strokeWidth={3}
      />
    </g>
  );
}

export default function PullCostTrendChart({ pulls }: PullCostTrendChartProps) {
  // Prepare data for trend - reverse to show oldest on left, newest on right
  const reversedPulls = [...pulls].reverse();
  const trendData = reversedPulls.map((pull, index) => ({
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
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="cost"
            stroke="#3b82f6"
            dot={<CustomDot />}
            activeDot={{ r: 10 }}
            name="Wishes to Get"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
