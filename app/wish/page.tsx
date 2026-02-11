"use client";

import * as React from "react";
import { WishData } from "./types";
import { calculateStats } from "./utils/calculate-stats";
import DataImporter from "./components/data-importer";
import StatsOverview from "./components/stats-overview";
import PullHistoryTable from "./components/pull-history-table";
import PityDistributionChart from "./components/pity-distribution-chart";
import RarityBreakdownChart from "./components/rarity-breakdown-chart";
import PullCostTrendChart from "./components/pull-cost-trend-chart";

export default function WishPage() {
  const [wishData, setWishData] = React.useState<WishData | null>(null);
  
  const handleDataLoaded = (data: WishData) => {
    setWishData(data);
  };
  
  const calculatedStats = wishData ? calculateStats(wishData) : null;
  
  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Wish Analytics</h1>
        <p className="text-gray-600">
          Import your wish data to view detailed statistics and pull history
        </p>
      </div>
      
      <DataImporter onDataLoaded={handleDataLoaded} />
      
      {wishData && calculatedStats && (
        <>
          <StatsOverview data={wishData} calculatedStats={calculatedStats} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PityDistributionChart pulls={wishData.gachaData.role.roleOutGoldCount} />
            <RarityBreakdownChart pulls={wishData.gachaData.role.roleOutGoldCount} />
          </div>
          
          <PullCostTrendChart pulls={wishData.gachaData.role.roleOutGoldCount} />
          
          <PullHistoryTable pulls={wishData.gachaData.role.roleOutGoldCount} />
          
          {wishData.gachaData.lightCone && (
            <div className="mt-6">
              <h2 className="text-2xl font-bold mb-4">Light Cone Wishes</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <PityDistributionChart pulls={wishData.gachaData.lightCone.lightConeOutGoldCount} />
                <RarityBreakdownChart pulls={wishData.gachaData.lightCone.lightConeOutGoldCount} />
              </div>
              <PullCostTrendChart pulls={wishData.gachaData.lightCone.lightConeOutGoldCount} />
              <PullHistoryTable pulls={wishData.gachaData.lightCone.lightConeOutGoldCount} />
            </div>
          )}
        </>
      )}
      
      {!wishData && (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <div className="text-gray-400 mb-4">
            <svg
              className="mx-auto h-12 w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Data Loaded
          </h3>
          <p className="text-gray-500">
            Import your wish data above to view your analytics
          </p>
        </div>
      )}
    </div>
  );
}
