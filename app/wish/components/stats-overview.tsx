import Image from "next/image";
import { WishData, CalculatedStats, Pull } from "../types";
import { formatNumber } from "../utils/calculate-stats";
import { getCharacterAvatar } from "../data/characters";

interface StatsOverviewProps {
  data: WishData;
  calculatedStats: CalculatedStats;
}

function generateUnluckySubtitle(pull: Pull): string {
  // Show pity count and total cost spent on this pull
  // If total cost suggests 50/50 was lost (cost >> num, meaning you had to continue pulling)
  if (pull.isLimit && pull.cost > pull.num + 50) {
    // cost significantly higher than num indicates 50/50 was likely lost
    return `Pity: ${pull.num} | Total: ${pull.cost} (50/50 lost)`;
  }
  return `Pity: ${pull.num} | Total: ${pull.cost}`;
}

export default function StatsOverview({ data, calculatedStats }: StatsOverviewProps) {
  const { gachaData } = data;
  const { all, role } = gachaData;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Overall Stats */}
      <StatCard
        title="Total Wishes"
        value={all.allGachaSum.toString()}
        subtitle={`${all.allGoldSum} golden`}
        color="bg-blue-50 border-blue-200"
      />
      
      <StatCard
        title="Average Pity"
        value={formatNumber(all.allListAvgGoldGacha)}
        subtitle={`Miss rate: ${formatNumber(all.allMissPercent * 100)}%`}
        color="bg-purple-50 border-purple-200"
      />
      
      <StatCard
        title="Character Wishes"
        value={role.rolePoolGachaSum.toString()}
        subtitle={`${role.roleGoldSum} 5-stars`}
        color="bg-green-50 border-green-200"
      />
      
      <StatCard
        title="Character Avg"
        value={formatNumber(role.avgRoleGachaNum)}
        subtitle={`Limited: ${formatNumber(role.avgLimitRoleGachaNum)}`}
        color="bg-yellow-50 border-yellow-200"
      />
      
      {/* Calculated Stats */}
      <StatCard
        title="50/50 Win Rate"
        value={`${formatNumber(calculatedStats.fiftyFiftyWinRate)}%`}
        subtitle={`${role.limitRoleSum} limited chars`}
        color="bg-pink-50 border-pink-200"
      />
      
      {calculatedStats.luckiestPull && (
        <StatCard
          title="Luckiest Pull"
          value={calculatedStats.luckiestPull.name}
          subtitle={`Pity: ${calculatedStats.luckiestPull.num} | Total: ${calculatedStats.luckiestPull.cost}`}
          color="bg-emerald-50 border-emerald-200"
          avatar={getCharacterAvatar(calculatedStats.luckiestPull.name)}
        />
      )}
      
      {calculatedStats.unluckiestPull && (
        <StatCard
          title="Unluckiest Pull"
          value={calculatedStats.unluckiestPull.name}
          subtitle={generateUnluckySubtitle(calculatedStats.unluckiestPull)}
          color="bg-red-50 border-red-200"
          avatar={getCharacterAvatar(calculatedStats.unluckiestPull.name)}
        />
      )}
      
      <StatCard
        title="Already Owned"
        value={role.roleAlready.toString()}
        subtitle="Lost 50/50s"
        color="bg-orange-50 border-orange-200"
      />
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  color: string;
  avatar?: string;
}

function StatCard({ title, value, subtitle, color, avatar }: StatCardProps) {
  return (
    <div className={`p-4 rounded-lg border-2 ${color}`}>
      {avatar && (
        <div className="mb-2 flex justify-center">
          <Image
            src={avatar}
            alt={value}
            width={48}
            height={48}
            className="rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
      )}
      <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  );
}
