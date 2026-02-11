export interface WishData {
  code: string;
  unionid: string;
  gachaData: {
    all: OverallStats;
    role: CharacterStats;
    lightCone?: LightConeStats;
  };
}

export interface OverallStats {
  allGachaSum: number;
  allGoldSum: number;
  allListAvgGoldGacha: number;
  allMissPercent: number;
}

export interface CharacterStats {
  roleGoldSum: number;
  rolePoolGachaSum: number;
  avgRoleGachaNum: number;
  avgLimitRoleGachaNum: number;
  roleMissPercent: number;
  roleAlready: number;
  limitRoleSum: number;
  roleOutGoldCount: Pull[];
}

export interface LightConeStats {
  lightConeGoldSum: number;
  lightConePoolGachaSum: number;
  avgLightConeGachaNum: number;
  avgLimitLightConeGachaNum: number;
  lightConeMissPercent: number;
  lightConeAlready: number;
  limitLightConeSum: number;
  lightConeOutGoldCount: Pull[];
}

export interface Pull {
  name: string;
  num: number;
  cost: number;
  isLimit: boolean;
}

export interface CalculatedStats {
  totalPulls: number;
  totalGolds: number;
  averagePity: number;
  luckiestPull: Pull | null;
  unluckiestPull: Pull | null;
  fiftyFiftyWinRate: number;
}
