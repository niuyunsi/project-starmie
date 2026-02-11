// Character data with avatar URLs from Star Rail
export interface Character {
  name: string;
  avatarUrl?: string;
}

// Character avatar database - using StarRailRes GitHub repository
// Character ID mapping from official Star Rail CN API (https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/index_new/cn/characters.json)
export const characters: Record<string, Character> = {
  // 5-star limited characters
  瓦尔特: {
    name: "瓦尔特", // Welt (1004)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1004.png",
  },
  银狼: {
    name: "银狼", // Silver Wolf (1006)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1006.png",
  },
  卡芙卡: {
    name: "卡芙卡", // Kafka (1005)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1005.png",
  },
  布洛妮娅: {
    name: "布洛妮娅", // Bronya (1101)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1101.png",
  },
  希儿: {
    name: "希儿", // Seele (1102)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1102.png",
  },
  杰帕德: {
    name: "杰帕德", // Gepard (1104)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1104.png",
  },
  克拉拉: {
    name: "克拉拉", // Clara (1107)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1107.png",
  },
  符玄: {
    name: "符玄", // Fu Xuan (1208)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1208.png",
  },
  罗刹: {
    name: "罗刹", // Luocha (1203)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1203.png",
  },
  景元: {
    name: "景元", // Jing Yuan (1204)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1204.png",
  },
  白露: {
    name: "白露", // Bailu (1211)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1211.png",
  },
  镜流: {
    name: "镜流", // Jingliu (1212)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1212.png",
  },
  "丹恒•饮月": {
    name: "丹恒•饮月", // Dan Heng Imbibitor Lunae (1213)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1213.png",
  },
  藿藿: {
    name: "藿藿", // Huohuo (1217)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1217.png",
  },
  椒丘: {
    name: "椒丘", // Jiaoqiu (1218)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1218.png",
  },
  "托帕&账账": {
    name: "托帕&账账", // Topaz (1112)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1112.png",
  },
  银枝: {
    name: "银枝", // Argenti (1302)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1302.png",
  },
  "阮•梅": {
    name: "阮•梅", // Ruan Mei (1303)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1303.png",
  },
  砂金: {
    name: "砂金", // Aventurine (1304)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1304.png",
  },
  花火: {
    name: "花火", // Sparkle (1306)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1306.png",
  },
  黑天鹅: {
    name: "黑天鹅", // Black Swan (1307)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1307.png",
  },
  黄泉: {
    name: "黄泉", // Acheron (1308)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1308.png",
  },
  知更鸟: {
    name: "知更鸟", // Robin (1309)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1309.png",
  },
  流萤: {
    name: "流萤", // Firefly/Sam (1310)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1310.png",
  },
  
  // 4-star characters
  三月七: {
    name: "三月七", // March 7th (1001)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1001.png",
  },
  丹恒: {
    name: "丹恒", // Dan Heng (1002)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1002.png",
  },
  姬子: {
    name: "姬子", // Himeko (1003)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1003.png",
  },
  阿兰: {
    name: "阿兰", // Arlan (1008)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1008.png",
  },
  艾丝妲: {
    name: "艾丝妲", // Asta (1009)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1009.png",
  },
  黑塔: {
    name: "黑塔", // Herta (1013)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1013.png",
  },
  希露瓦: {
    name: "希露瓦", // Serval (1103)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1103.png",
  },
  娜塔莎: {
    name: "娜塔莎", // Natasha (1105)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1105.png",
  },
  佩拉: {
    name: "佩拉", // Pela (1106)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1106.png",
  },
  桑博: {
    name: "桑博", // Sampo (1108)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1108.png",
  },
  虎克: {
    name: "虎克", // Hook (1109)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1109.png",
  },
  玲可: {
    name: "玲可", // Lynx (1110)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1110.png",
  },
  卢卡: {
    name: "卢卡", // Luka (1111)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1111.png",
  },
  青雀: {
    name: "青雀", // Qingque (1201)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1201.png",
  },
  停云: {
    name: "停云", // Tingyun (1202)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1202.png",
  },
  素裳: {
    name: "素裳", // Sushang (1206)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1206.png",
  },
  驭空: {
    name: "驭空", // Yukong (1207)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1207.png",
  },
  彦卿: {
    name: "彦卿", // Yanqing (1209)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1209.png",
  },
  桂乃芬: {
    name: "桂乃芬", // Guinaifen (1210)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1210.png",
  },
  雪衣: {
    name: "雪衣", // Xueyi (1214)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1214.png",
  },
  寒鸦: {
    name: "寒鸦", // Hanya (1215)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1215.png",
  },
  米沙: {
    name: "米沙", // Misha (1312)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1312.png",
  },
  加拉赫: {
    name: "加拉赫", // Gallagher (1301)
    avatarUrl: "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_preview/1301.png",
  },
};

export function getCharacterAvatar(name: string): string | undefined {
  return characters[name]?.avatarUrl;
}
