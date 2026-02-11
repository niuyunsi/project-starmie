import { WishData, CalculatedStats, Pull } from "../types";

export function calculateStats(data: WishData): CalculatedStats {
  const { gachaData } = data;
  const roleData = gachaData.role;
  
  const totalPulls = roleData.rolePoolGachaSum;
  const totalGolds = roleData.roleGoldSum;
  const averagePity = roleData.avgRoleGachaNum;
  
  // Find luckiest and unluckiest pulls
  const pulls = roleData.roleOutGoldCount || [];
  let luckiestPull: Pull | null = null;
  let unluckiestPull: Pull | null = null;
  
  if (pulls.length > 0) {
    luckiestPull = pulls.reduce((min, pull) => 
      pull.cost < min.cost ? pull : min
    );
    unluckiestPull = pulls.reduce((max, pull) => 
      pull.cost > max.cost ? pull : max
    );
  }
  
  // Calculate 50/50 win rate (limited characters vs standard)
  const limitedPulls = pulls.filter(p => p.isLimit);
  const fiftyFiftyWinRate = pulls.length > 0 
    ? (limitedPulls.length / pulls.length) * 100 
    : 0;
  
  return {
    totalPulls,
    totalGolds,
    averagePity,
    luckiestPull,
    unluckiestPull,
    fiftyFiftyWinRate,
  };
}

export function formatNumber(num: number, decimals: number = 1): string {
  return num.toFixed(decimals);
}

export function getPityColor(num: number): string {
  if (num <= 30) return "text-green-600";
  if (num <= 60) return "text-yellow-600";
  return "text-red-600";
}
