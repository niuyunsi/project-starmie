"use client";

import { useState } from "react";
import Image from "next/image";
import { Pull } from "../types";
import { getPityColor } from "../utils/calculate-stats";
import { getCharacterAvatar } from "../data/characters";

interface PullHistoryTableProps {
  pulls: Pull[];
}

export default function PullHistoryTable({ pulls }: PullHistoryTableProps) {
  const [filter, setFilter] = useState<"all" | "limited" | "standard">("all");
  const [sortBy, setSortBy] = useState<"order" | "cost" | "name">("order");
  
  let filteredPulls = [...pulls];
  
  // Apply filter
  if (filter === "limited") {
    filteredPulls = filteredPulls.filter(p => p.isLimit);
  } else if (filter === "standard") {
    filteredPulls = filteredPulls.filter(p => !p.isLimit);
  }
  
  // Apply sort
  if (sortBy === "cost") {
    filteredPulls.sort((a, b) => b.cost - a.cost);
  } else if (sortBy === "name") {
    filteredPulls.sort((a, b) => a.name.localeCompare(b.name));
  }
  // "order" keeps the original order
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Pull History</h2>
        
        <div className="flex gap-4">
          {/* Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="all">All ({pulls.length})</option>
            <option value="limited">Limited ({pulls.filter(p => p.isLimit).length})</option>
            <option value="standard">Standard ({pulls.filter(p => !p.isLimit).length})</option>
          </select>
          
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 border rounded-md"
          >
            <option value="order">Order</option>
            <option value="cost">Cost</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                #
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Character
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Cost
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredPulls.map((pull, index) => {
              const avatarUrl = getCharacterAvatar(pull.name);
              return (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    {avatarUrl ? (
                      <Image
                        src={avatarUrl}
                        alt={pull.name}
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-500">
                        ?
                      </div>
                    )}
                    <span className="text-sm font-medium text-gray-900">{pull.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {pull.isLimit ? (
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                      Limited
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                      Standard
                    </span>
                  )}
                </td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${getPityColor(pull.num)}`}>
                  {pull.num}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {pull.cost}
                </td>
              </tr>
            );
            })}
          </tbody>
        </table>
      </div>
      
      {filteredPulls.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No pulls found
        </div>
      )}
    </div>
  );
}
