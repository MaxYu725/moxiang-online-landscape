
var MONSTER_TYPES = {
  small: { name: "小呆呆", lv: 2, hp: 62, atk: 8, exp: 18, silverMin: 8, silverMax: 17, aggroRange: 115, speed: 104, element: "wood", behavior: "melee", color: "green", skill: 1 },
  big: { name: "大呆呆", lv: 4, hp: 210, atk: 17, exp: 60, silverMin: 26, silverMax: 46, aggroRange: 175, speed: 92, element: "earth", behavior: "melee", color: "purple", big: true, skill: 3 },
  wolf: { name: "野狼", lv: 10, hp: 285, atk: 23, exp: 105, silverMin: 42, silverMax: 78, aggroRange: 245, speed: 168, element: "metal", behavior: "melee", skill: 5 },
  scorpion: { name: "沙蠍", lv: 7, hp: 240, atk: 20, exp: 95, silverMin: 38, silverMax: 70, aggroRange: 210, speed: 128, element: "earth", behavior: "charger", color: "sand", skill: 4 },
  bandit: { name: "沙漠刀客", lv: 8, hp: 300, atk: 24, exp: 125, silverMin: 55, silverMax: 95, aggroRange: 265, speed: 118, element: "metal", behavior: "ranged", color: "bandit", humanoid: true, skill: 5 },
  dunefox: { name: "鳴沙狐", lv: 9, hp: 320, atk: 26, exp: 150, silverMin: 50, silverMax: 90, aggroRange: 240, speed: 172, element: "fire", behavior: "melee", color: "fox", skill: 5 },
  egret: { name: "月牙白鷺", lv: 10, hp: 340, atk: 27, exp: 165, silverMin: 48, silverMax: 88, aggroRange: 230, speed: 138, element: "water", behavior: "ranged", color: "egret", skill: 6 },
  reed: { name: "蘆葦精", lv: 11, hp: 460, atk: 29, exp: 190, silverMin: 60, silverMax: 105, aggroRange: 220, speed: 96, element: "wood", behavior: "caster", color: "reed", big: true, skill: 6 },
  nightbat: { name: "夜蝠", lv: 11, hp: 330, atk: 31, exp: 185, silverMin: 55, silverMax: 100, aggroRange: 285, speed: 185, element: "water", behavior: "charger", color: "bat", skill: 6 },
  moonwolf: { name: "月影狼", lv: 12, hp: 520, atk: 34, exp: 230, silverMin: 75, silverMax: 125, aggroRange: 270, speed: 178, element: "metal", behavior: "melee", color: "moonwolf", big: true, skill: 7 },
  snowape: { name: "雪猿", lv: 13, hp: 680, atk: 36, exp: 270, silverMin: 85, silverMax: 140, aggroRange: 235, speed: 122, element: "water", behavior: "melee", color: "ape", big: true, skill: 8 },
  crow: { name: "寒鴉", lv: 12, hp: 400, atk: 33, exp: 240, silverMin: 70, silverMax: 118, aggroRange: 280, speed: 158, element: "metal", behavior: "ranged", color: "crow", skill: 7 },
  puppet: { name: "寺僧傀儡", lv: 14, hp: 760, atk: 38, exp: 320, silverMin: 95, silverMax: 155, aggroRange: 255, speed: 102, element: "earth", behavior: "caster", color: "puppet", big: true, skill: 9 },
  turtle: { name: "溫泉龜", lv: 17, hp: 1250, atk: 40, exp: 430, silverMin: 120, silverMax: 190, aggroRange: 205, speed: 74, element: "water", behavior: "melee", color: "turtle", big: true, skill: 10 },
  flower: { name: "花妖", lv: 18, hp: 920, atk: 47, exp: 500, silverMin: 135, silverMax: 215, aggroRange: 275, speed: 112, element: "wood", behavior: "caster", color: "flower", big: true, skill: 11 },
  guard: { name: "華清衛士", lv: 19, hp: 1080, atk: 50, exp: 560, silverMin: 150, silverMax: 240, aggroRange: 265, speed: 138, element: "metal", behavior: "charger", color: "guard", humanoid: true, big: true, skill: 12 },
  tiger: { name: "華清黃虎", lv: 21, hp: 3400, atk: 62, exp: 1600, silverMin: 900, silverMax: 1300, aggroRange: 340, speed: 158, element: "fire", behavior: "boss", color: "tiger", big: true, skill: 30, boss: true },
  jianghu: { name: "蒙面江湖人", lv: 16, hp: 980, atk: 44, exp: 420, silverMin: 200, silverMax: 320, aggroRange: 320, speed: 152, element: "metal", behavior: "human", color: "jianghu", humanoid: true, big: true, skill: 10 }
};
// 地圖表：route 順序即練功路線。field 地圖共用通用繪製／碰撞／NPC／怪系統。
var MAP_DEFS = {
  city: { name: "蘭州城", lv: "安全區", route: 0 },
  wild: { name: "蘭州郊", lv: "Lv.1–12", route: 1, field: false },
  yumen: {
    name: "玉門關", lv: "Lv.6–10", route: 2, field: true,
    ground: "#e3c184", alt: "#d9b478", path: "#c9a86a", accent: "#a35f1f", tree: "#7a8a3a",
    safe: { x: 120, y: 560, w: 560, h: 480 }, spawn: { x: 545, y: 800 },
    sign: ["玉門關", "Lv.6–10 · 沙蠍／刀客"],
    buildings: [
      { x: 180, y: 600, w: 300, h: 190, sign: "玉門驛站", roof: "#8c4a2f", roofDark: "#6e3822", wall: "#f0dfba" },
      { x: 1850, y: 260, w: 340, h: 210, sign: "烽火台", roof: "#6e4a2f", roofDark: "#54371f", wall: "#e3cda0" }
    ],
    stalls: [{ x: 520, y: 880, w: 120, h: 62, color: "#c97b2d", label: "兵器" }],
    trees: [[900, 300, 42], [1300, 1250, 46], [2050, 1150, 44], [700, 1350, 40]],
    rocks: [{ x: 1050, y: 620, r: 52 }, { x: 1600, y: 980, r: 58 }, { x: 850, y: 1050, r: 44 }, { x: 1950, y: 720, r: 48 }],
    npcs: [
      { name: "驛丞老馬", role: "guide", x: 400, y: 850, robe: "#8a5a34", sash: "#f2d16b" },
      { name: "兵器商胡三", role: "shop", x: 580, y: 990, robe: "#6e4a2f", sash: "#e8e0c8" },
      { name: "鐵匠胡二", role: "smith", x: 465, y: 1035, robe: "#5d4a3a", sash: "#c0392b" },
      { name: "馬車夫阿福", role: "carriage", x: 260, y: 980, robe: "#7a4a2f", sash: "#f2d16b" },
      { name: "懸賞榜", role: "bounty", x: 640, y: 700, robe: "#6e4a2f", sash: "#f2d16b" }
    ],
    spawns: [["scorpion", 950, 450], ["scorpion", 1150, 650], ["scorpion", 1400, 420], ["scorpion", 1250, 1100],
      ["scorpion", 1700, 1250], ["bandit", 1500, 700], ["bandit", 1850, 950], ["bandit", 1100, 1350],
      ["bandit", 2050, 520], ["scorpion", 2050, 1350], ["bandit", 900, 850]],
    shop: { gear: ["bow_basic", "dart_basic", "sword_iron", "spear_iron", "leather", "cloth_shoes"],
      manuals: ["jinzhong", "tuna", "chuanyun", "qiyue"], stones: ["enh1", "st_str", "st_agi", "luck_jade"] },
    portals: { west: { to: "wild", x: 2220, y: 800, label: "蘭州郊" }, east: { to: "mingsha", x: 180, y: 800, label: "鳴沙山" } }
  },
  mingsha: {
    name: "鳴沙山 · 月牙泉", lv: "Lv.8–12", route: 3, field: true, dayNight: true,
    ground: "#ecd29a", alt: "#e2c384", path: "#d9bc7e", accent: "#2e7d74", tree: "#4a8a5a",
    safe: { x: 120, y: 560, w: 560, h: 480 }, spawn: { x: 545, y: 800 },
    sign: ["月牙泉", "Lv.8–12 · 晝夜怪唔同"],
    buildings: [
      { x: 180, y: 600, w: 300, h: 190, sign: "泉邊茶寮", roof: "#2e7d74", roofDark: "#216158", wall: "#f6ecd2" }
    ],
    stalls: [{ x: 520, y: 880, w: 120, h: 62, color: "#2e7d74", label: "藥材" }],
    trees: [[900, 320, 44], [1500, 300, 42], [2050, 1250, 46], [800, 1300, 42]],
    rocks: [{ x: 1100, y: 560, r: 50 }, { x: 1750, y: 1050, r: 56 }, { x: 1350, y: 1300, r: 46 }],
    pond: { x: 1650, y: 620, rx: 300, ry: 165 },
    npcs: [
      { name: "守泉人阿月", role: "guide", x: 400, y: 850, robe: "#2e7d74", sash: "#f6ecd2" },
      { name: "藥材商蘇婆", role: "shop", x: 580, y: 990, robe: "#4a7a3a", sash: "#f2d16b" },
      { name: "匠人阿泉", role: "smith", x: 465, y: 1035, robe: "#5d4a3a", sash: "#2e7d74" },
      { name: "馬車夫阿福", role: "carriage", x: 260, y: 980, robe: "#7a4a2f", sash: "#f2d16b" },
      { name: "懸賞榜", role: "bounty", x: 640, y: 700, robe: "#6e4a2f", sash: "#f2d16b" }
    ],
    spawns: [["dunefox", 950, 480], ["dunefox", 1200, 1150], ["dunefox", 2050, 450], ["egret", 1400, 850],
      ["egret", 1900, 900], ["reed", 1650, 1050], ["reed", 1150, 1350], ["dunefox", 900, 900]],
    nightSpawns: [["nightbat", 950, 480], ["nightbat", 1400, 850], ["nightbat", 1900, 900], ["moonwolf", 1650, 1050],
      ["moonwolf", 1200, 1250], ["nightbat", 2050, 450], ["moonwolf", 900, 900]],
    shop: { gear: ["bow_horn", "dart_steel", "armor_sand", "wind_shoes"],
      manuals: ["honglian", "lianzhu", "yinan", "yuemi"], stones: ["enh2", "st_sh", "st_mp", "luck_jade"] },
    portals: { west: { to: "yumen", x: 2220, y: 800, label: "玉門關" }, east: { to: "taer", x: 180, y: 800, label: "塔爾寺" } }
  },
  taer: {
    name: "塔爾寺", lv: "Lv.11–15", route: 4, field: true,
    ground: "#cfd8c8", alt: "#bfcbb4", path: "#b8a888", accent: "#8c2b21", tree: "#3a6e4a",
    safe: { x: 120, y: 560, w: 560, h: 480 }, spawn: { x: 545, y: 800 },
    sign: ["塔爾寺", "Lv.11–15 · 小心開紅"],
    buildings: [
      { x: 160, y: 590, w: 330, h: 205, sign: "塔爾寺山門", roof: "#8c2b21", roofDark: "#6e2118", wall: "#f3e5c3" },
      { x: 1800, y: 240, w: 360, h: 225, sign: "大金瓦殿", roof: "#c9a441", roofDark: "#a3822e", wall: "#efe0bd" }
    ],
    stalls: [{ x: 520, y: 890, w: 120, h: 62, color: "#8c2b21", label: "法器" }],
    trees: [[900, 300, 48], [1250, 1280, 46], [2050, 1180, 44], [720, 1380, 42], [1600, 420, 40]],
    rocks: [{ x: 1050, y: 640, r: 50 }, { x: 1550, y: 1000, r: 56 }, { x: 900, y: 1080, r: 44 }],
    npcs: [
      { name: "知客僧慧明", role: "guide", x: 400, y: 860, robe: "#c97b2d", sash: "#8c2b21" },
      { name: "法器商扎西", role: "shop", x: 580, y: 1000, robe: "#7a3b4f", sash: "#f2d16b" },
      { name: "僧匠洛桑", role: "smith", x: 465, y: 1045, robe: "#8c2b21", sash: "#f2d16b" },
      { name: "馬車夫阿福", role: "carriage", x: 260, y: 990, robe: "#7a4a2f", sash: "#f2d16b" },
      { name: "懸賞榜", role: "bounty", x: 640, y: 700, robe: "#6e4a2f", sash: "#f2d16b" }
    ],
    spawns: [["snowape", 980, 470], ["snowape", 1350, 700], ["snowape", 1700, 1250], ["crow", 1200, 1100],
      ["crow", 1950, 850], ["crow", 900, 880], ["puppet", 1550, 520], ["puppet", 2050, 1300], ["snowape", 2050, 560]],
    shop: { gear: ["sword_steel", "spear_steel", "fist_iron", "armor_snow", "wind_shoes"],
      manuals: ["xueyan", "fenglei", "wulong", "chuanshaolin"], stones: ["enh2", "st_crit", "st_elem", "st_vit", "st_mind"] },
    portals: { west: { to: "mingsha", x: 2220, y: 800, label: "月牙泉" }, east: { to: "huaqing", x: 180, y: 800, label: "華清池" } }
  },
  huaqing: {
    name: "華清池", lv: "Lv.16–22", route: 5, field: true,
    ground: "#a8c898", alt: "#97ba86", path: "#d9c8a0", accent: "#c9557a", tree: "#d98aa8",
    safe: { x: 120, y: 560, w: 560, h: 480 }, spawn: { x: 545, y: 800 },
    sign: ["華清池", "Lv.16–22 · 黃虎出沒"],
    buildings: [
      { x: 170, y: 595, w: 320, h: 200, sign: "華清行宮", roof: "#7a3b4f", roofDark: "#5e2c3c", wall: "#f6ecd2" },
      { x: 1820, y: 250, w: 330, h: 210, sign: "飛霜殿", roof: "#31556e", roofDark: "#23404f", wall: "#efe0bd" }
    ],
    stalls: [{ x: 520, y: 885, w: 120, h: 62, color: "#c9557a", label: "溫泉" }],
    trees: [[920, 320, 46], [1300, 1300, 44], [2080, 1200, 46], [760, 1400, 42], [1650, 420, 40]],
    rocks: [{ x: 1080, y: 660, r: 48 }, { x: 1500, y: 1020, r: 54 }, { x: 900, y: 1100, r: 42 }],
    pond: { x: 1650, y: 680, rx: 280, ry: 155 },
    npcs: [
      { name: "行宮管事", role: "guide", x: 400, y: 855, robe: "#7a3b4f", sash: "#f6ecd2" },
      { name: "珍寶商玉娘", role: "shop", x: 580, y: 995, robe: "#c9557a", sash: "#ffffff" },
      { name: "珍寶匠玉手", role: "smith", x: 465, y: 1040, robe: "#7a3b4f", sash: "#f2d16b" },
      { name: "馬車夫阿福", role: "carriage", x: 260, y: 985, robe: "#7a4a2f", sash: "#f2d16b" },
      { name: "懸賞榜", role: "bounty", x: 640, y: 700, robe: "#6e4a2f", sash: "#f2d16b" }
    ],
    spawns: [["turtle", 1000, 500], ["turtle", 1400, 1150], ["flower", 1250, 750], ["flower", 1950, 950],
      ["flower", 950, 950], ["guard", 1700, 1250], ["guard", 2100, 600], ["turtle", 2050, 1350],
      ["tiger", 1850, 1050]],
    shop: { gear: ["blade_gold", "sword_jade", "spear_dragon", "fist_gold", "bow_eagle", "dart_soul", "armor_silk", "shoes_cloud"],
      manuals: ["pojun", "sanyan", "fengchi", "luohan", "baoyu", "pohun"], stones: ["enh3", "enh2", "st_atk", "st_crit", "st_elem", "luck_jade"] },
    portals: { west: { to: "taer", x: 2220, y: 800, label: "塔爾寺" }, east: { to: "zhengzhou", x: 180, y: 800, label: "鄭州" } }
  },
  arena: { name: "演武場", lv: "考試", route: 99 }
};
var ROUTE_ZONES = ["city", "wild", "yumen", "mingsha", "taer", "huaqing"];
// 蘭州沈掌櫃 M4 貨架：六武器基本款 + 前期秘籍
var LANZHOU_SHOP = {
  gear: ["sword_wood", "spear_wood", "fist_cloth", "bow_basic", "dart_basic", "iron_sword", "leather", "cloth_shoes"],
  manuals: ["cangsong", "hengsao", "yeqiu"],
  stones: ["enh1", "luck_jade", "st_atk", "st_def", "st_hp"]
};

// ===== M6 乙內容數據表（五招齊／內功擴充／鄭州黃河秦陵龍門／Lv.20–40 裝備）=====
// 必須喺 loadSave 之前定義，舊存檔先唔會俾 normalize 當未知物品刪走。
Object.assign(GEAR_DEFS, {
  blade_river: { name: "黃河刀", slot: "weapon", wtype: "blade", icon: "河", color: "#2e6e8a", atk: 56, price: 12000, sell: 4200, lv: 22 },
  blade_qin: { name: "秦陵刀", slot: "weapon", wtype: "blade", icon: "秦", color: "#6e4a2f", atk: 78, price: 24000, sell: 8400, lv: 30 },
  blade_longmen: { name: "龍門刀", slot: "weapon", wtype: "blade", icon: "龍", color: "#8c2b21", atk: 104, price: 45000, sell: 15800, lv: 38 },
  sword_river: { name: "渡口劍", slot: "weapon", wtype: "sword", icon: "渡", color: "#3a7ca5", atk: 54, price: 12000, sell: 4200, lv: 22 },
  sword_qin: { name: "秦陵劍", slot: "weapon", wtype: "sword", icon: "秦", color: "#5a6e7a", atk: 76, price: 24000, sell: 8400, lv: 30 },
  sword_longmen: { name: "龍門劍", slot: "weapon", wtype: "sword", icon: "龍", color: "#31556e", atk: 102, price: 45000, sell: 15800, lv: 38 },
  spear_river: { name: "黃河槍", slot: "weapon", wtype: "spear", icon: "河", color: "#7a5a34", atk: 58, price: 12500, sell: 4400, lv: 22 },
  spear_qin: { name: "秦陵槍", slot: "weapon", wtype: "spear", icon: "秦", color: "#8a7a5a", atk: 80, price: 25000, sell: 8750, lv: 30 },
  spear_longmen: { name: "龍門槍", slot: "weapon", wtype: "spear", icon: "龍", color: "#a35f1f", atk: 108, price: 47000, sell: 16500, lv: 38 },
  fist_river: { name: "黃河拳套", slot: "weapon", wtype: "fist", icon: "河", color: "#b06a2e", atk: 52, price: 11500, sell: 4000, lv: 22 },
  fist_qin: { name: "秦陵拳套", slot: "weapon", wtype: "fist", icon: "秦", color: "#7a5a3a", atk: 74, price: 23500, sell: 8200, lv: 30 },
  fist_longmen: { name: "龍門拳套", slot: "weapon", wtype: "fist", icon: "龍", color: "#c0392b", atk: 100, price: 44000, sell: 15400, lv: 38 },
  bow_river: { name: "渡口弓", slot: "weapon", wtype: "bow", icon: "渡", color: "#4a7a5a", atk: 55, price: 12000, sell: 4200, lv: 22 },
  bow_qin: { name: "秦陵弓", slot: "weapon", wtype: "bow", icon: "秦", color: "#6e5a3a", atk: 77, price: 24500, sell: 8600, lv: 30 },
  bow_longmen: { name: "龍門弓", slot: "weapon", wtype: "bow", icon: "龍", color: "#38602c", atk: 103, price: 45500, sell: 15900, lv: 38 },
  dart_river: { name: "渡口鏢囊", slot: "weapon", wtype: "dart", icon: "渡", color: "#5a6e9a", atk: 53, price: 11800, sell: 4100, lv: 22 },
  dart_qin: { name: "秦陵鏢囊", slot: "weapon", wtype: "dart", icon: "秦", color: "#4a4a6e", atk: 75, price: 23800, sell: 8300, lv: 30 },
  dart_longmen: { name: "龍門鏢囊", slot: "weapon", wtype: "dart", icon: "龍", color: "#7a3b6e", atk: 101, price: 44500, sell: 15600, lv: 38 },
  armor_river: { name: "黃河甲", slot: "armor", icon: "河", color: "#2e6e8a", def: 36, hp: 300, shield: 80, price: 11000, sell: 3850, lv: 22 },
  armor_qin: { name: "秦陵甲", slot: "armor", icon: "秦", color: "#6e5a42", def: 48, hp: 430, shield: 115, price: 22000, sell: 7700, lv: 30 },
  armor_longmen: { name: "龍門甲", slot: "armor", icon: "龍", color: "#8c4a3a", def: 62, hp: 580, shield: 155, price: 42000, sell: 14700, lv: 38 },
  shoes_river: { name: "渡口靴", slot: "shoes", icon: "渡", color: "#3a7ca5", speed: 0.16, def: 8, price: 7000, sell: 2450, lv: 24 },
  shoes_qin: { name: "秦陵靴", slot: "shoes", icon: "秦", color: "#7a6a4a", speed: 0.19, def: 12, price: 14000, sell: 4900, lv: 32 },
  shoes_longmen: { name: "龍門靴", slot: "shoes", icon: "龍", color: "#a35f1f", speed: 0.22, def: 16, price: 26000, sell: 9100, lv: 38 }
});
SET_DEFS.push(
  { id: "river", name: "黃河渡口套", pieces: ["blade_river", "armor_river", "shoes_river"],
    bonus2: { hp: 160, shield: 60 }, bonus3: { atk: 16, def: 8 },
    desc2: "2 件：生命 +160、護體 +60", desc3: "3 件：攻擊 +16、防禦 +8" },
  { id: "qin", name: "秦陵守陵套", pieces: ["spear_qin", "armor_qin", "shoes_qin"],
    bonus2: { def: 12, hp: 220 }, bonus3: { atk: 22, crit: 0.04 },
    desc2: "2 件：防禦 +12、生命 +220", desc3: "3 件：攻擊 +22、會心 +4%" },
  { id: "longmen", name: "龍門躍鯉套", pieces: ["sword_longmen", "armor_longmen", "shoes_longmen"],
    bonus2: { mp: 120, speed: 0.05 }, bonus3: { atk: 30, elem: 0.08 },
    desc2: "2 件：內力 +120、移速 +5%", desc3: "3 件：攻擊 +30、五行攻擊 +8%" }
);
MAT_DEFS.wash_name = { name: "洗名丹", icon: "洗", color: "#4a90c2", kind: "special", price: 800, sell: 200,
  desc: "服用後惡名 -40。紅名俾官府追嗰陣救命用；鄭州知府亦可以俾錢洗名。" };
PASSIVE_DEFS.push(
  { id: "crit", name: "會心精進", icon: "心", color: "#c9552e", desc: "每階會心 +1.5%", costs: [60, 110, 180] },
  { id: "elem", name: "五行精進", icon: "五", color: "#8a7a2e", desc: "每階五行攻擊 +3%", costs: [60, 110, 180] },
  { id: "vital", name: "體魄精進", icon: "體", color: "#3f7a34", desc: "每階生命上限 +5%", costs: [60, 110, 180] }
);
// 五招齊：每武器第四、五招（買書 0 層、考演武、放招練層，考試費逐級升）
SKILL_DEFS.push(
  { id: "duanlang", weapon: "blade", tier: 4, name: "斷浪斬", icon: "浪", color: "#2e6e8a", mp: 40, cd: 14, price: 4500, lv: 18, fee: 2500, kind: "aoe", mult: 2.6, range: 195, desc: "刀光斷浪，周圍大群攻。要考演武。" },
  { id: "kuanglong", weapon: "blade", tier: 5, name: "狂龍斬", icon: "狂", color: "#8c2b21", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "dash", mult: 3.6, hits: 2, range: 350, dot: "bleed", desc: "突進狂斬兩段，附流血。要考演武。" },
  { id: "liuxing", weapon: "sword", tier: 4, name: "流星趕月", icon: "星", color: "#31556e", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "multi", hits: 6, mult: 1.0, range: 180, desc: "六劍如流星連刺。要考演武。" },
  { id: "tianwai", weapon: "sword", tier: 5, name: "天外飛仙", icon: "仙", color: "#4a6e9a", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "dash", mult: 3.4, range: 360, desc: "人劍合一，天外一擊。要考演武。" },
  { id: "dushe", weapon: "spear", tier: 4, name: "毒蛇出洞", icon: "蛇", color: "#38602c", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "stun", mult: 3.0, range: 235, dot: "bleed", desc: "槍尖如蛇，暈眩加流血。要考演武。" },
  { id: "huima", weapon: "spear", tier: 5, name: "回馬槍", icon: "回", color: "#7a3b2e", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "dash", mult: 4.4, hits: 4, range: 370, desc: "回身四槍，槍槍追魂。要考演武。" },
  { id: "fenjin", weapon: "fist", tier: 4, name: "分筋錯骨", icon: "分", color: "#a35f1f", mp: 36, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "stun", mult: 2.8, range: 160, slow: 3, desc: "擒拿分筋，暈眩加減速。要考演武。" },
  { id: "xianglong", weapon: "fist", tier: 5, name: "降龍十八掌", icon: "降", color: "#c97b2d", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "aoe", mult: 2.9, range: 200, knock: 150, desc: "掌風如龍，周圍擊退。要考演武。" },
  { id: "luori", weapon: "bow", tier: 4, name: "落日弓", icon: "落", color: "#b06a2e", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "volley", hits: 2, mult: 1.9, range: 410, spread: true, desc: "雙箭落日，射向目標一帶。要考演武。" },
  { id: "yishe", weapon: "bow", tier: 5, name: "羿射九日", icon: "羿", color: "#8a5a18", mp: 54, cd: 19, price: 8000, lv: 26, fee: 5000, kind: "volley", hits: 9, mult: 0.95, range: 430, spread: true, desc: "九箭齊發，箭雨覆蓋。要考演武。" },
  { id: "mantian", weapon: "dart", tier: 4, name: "漫天花雨", icon: "花", color: "#c9557a", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "volley", hits: 7, mult: 0.9, range: 380, spread: true, element: "fire", dot: "burn", desc: "火鏢如雨，附燃燒。要考演武。" },
  { id: "kongque", weapon: "dart", tier: 5, name: "孔雀翎", icon: "孔", color: "#2e7d74", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "stun", mult: 3.1, range: 390, desc: "傳說暗器，遠程封穴暈眩。要考演武。" },
  // 內功擴充：木／土線 + 強階
  { id: "huichun", weapon: "internal", tier: 3, name: "回春訣", icon: "春", color: "#3f7a34", mp: 36, cd: 30, price: 3600, lv: 16, fee: 1500, kind: "regen", element: "wood", dur: 24, desc: "木功：24 秒強力回復三條，攻擊附木（木克土）。要考演武。" },
  { id: "houtuo", weapon: "internal", tier: 3, name: "厚土護身", icon: "土", color: "#c98a4a", mp: 36, cd: 28, price: 3600, lv: 16, fee: 1500, kind: "buff", element: "earth", dur: 24, desc: "土功：24 秒防禦大增並補滿護體，攻擊附土（土克水）。要考演武。" },
  { id: "damo", weapon: "internal", tier: 4, name: "大漠孤煙", icon: "漠", color: "#c0392b", mp: 46, cd: 16, price: 5200, lv: 20, fee: 2500, kind: "aoe", element: "fire", mult: 2.7, range: 205, dot: "burn", desc: "火功強階：孤煙直上，群攻附燃燒。要考演武。" },
  { id: "canghai", weapon: "internal", tier: 4, name: "滄海潮生", icon: "潮", color: "#2e6e9a", mp: 44, cd: 16, price: 5200, lv: 20, fee: 2500, kind: "slow", element: "water", mult: 2.6, range: 370, slow: 4, desc: "水功強階：潮生凍結，遠程重擊加長減速。要考演武。" }
);
Object.assign(MONSTER_TYPES, {
  riverbandit: { name: "黃河水匪", lv: 21, hp: 1500, atk: 58, exp: 620, silverMin: 180, silverMax: 300, aggroRange: 270, speed: 130, element: "metal", behavior: "ranged", color: "bandit", humanoid: true, big: true, skill: 13 },
  carp: { name: "黃河鯉精", lv: 22, hp: 1750, atk: 60, exp: 680, silverMin: 170, silverMax: 290, aggroRange: 235, speed: 118, element: "water", behavior: "melee", color: "carp", big: true, skill: 13 },
  ghost: { name: "黃河四鬼", lv: 24, hp: 2700, atk: 72, exp: 1500, silverMin: 700, silverMax: 1000, aggroRange: 330, speed: 126, element: "water", behavior: "caster", color: "ghost", big: true, skill: 26, boss: true },
  qinshibing: { name: "秦陵兵俑", lv: 26, hp: 2400, atk: 68, exp: 920, silverMin: 240, silverMax: 390, aggroRange: 250, speed: 104, element: "earth", behavior: "melee", color: "terra", big: true, skill: 16 },
  qinbat: { name: "秦陵蝠", lv: 27, hp: 1950, atk: 74, exp: 970, silverMin: 230, silverMax: 370, aggroRange: 300, speed: 190, element: "water", behavior: "charger", color: "bat", big: true, skill: 16 },
  qincaster: { name: "秦陵祭俑", lv: 28, hp: 2200, atk: 78, exp: 1080, silverMin: 270, silverMax: 430, aggroRange: 285, speed: 108, element: "fire", behavior: "caster", color: "puppet", humanoid: true, big: true, skill: 17 },
  xingtian: { name: "刑天", lv: 30, hp: 9000, atk: 96, exp: 4400, silverMin: 2600, silverMax: 3600, aggroRange: 360, speed: 122, element: "earth", behavior: "boss", color: "xingtian", big: true, skill: 60, boss: true },
  longmenape: { name: "龍門石猿", lv: 32, hp: 3500, atk: 86, exp: 1350, silverMin: 330, silverMax: 520, aggroRange: 255, speed: 124, element: "earth", behavior: "melee", color: "ape", big: true, skill: 20 },
  longmenbandit: { name: "龍門刀客", lv: 33, hp: 3100, atk: 92, exp: 1450, silverMin: 380, silverMax: 600, aggroRange: 285, speed: 142, element: "metal", behavior: "ranged", color: "bandit", humanoid: true, big: true, skill: 21 },
  waterdragon: { name: "龍門蛟", lv: 35, hp: 4400, atk: 98, exp: 1800, silverMin: 450, silverMax: 700, aggroRange: 300, speed: 132, element: "water", behavior: "caster", color: "dragon", big: true, skill: 23 },
  dwarf: { name: "矮人校尉", lv: 36, hp: 11500, atk: 112, exp: 6200, silverMin: 4200, silverMax: 5600, aggroRange: 370, speed: 150, element: "metal", behavior: "boss", color: "guard", humanoid: true, big: true, skill: 80, boss: true },
  hero: { name: "江湖人", lv: 20, hp: 1700, atk: 56, exp: 520, silverMin: 300, silverMax: 620, aggroRange: 0, speed: 150, element: "metal", behavior: "human", color: "hero", humanoid: true, big: true, skill: 12 }
});
MAP_DEFS.zhengzhou = {
  name: "鄭州", lv: "安全城 · Lv.18+", route: 6, field: true,
  ground: "#aebfa0", alt: "#a2b294", path: "#d9c8a0", accent: "#31556e", tree: "#3a6e4a",
  safe: { x: 100, y: 470, w: 1720, h: 780 }, spawn: { x: 560, y: 820 },
  sign: ["鄭州", "安全城 · 比武／招募／洗名"],
  buildings: [
    { x: 180, y: 520, w: 340, h: 210, sign: "鄭州府衙", roof: "#31556e", roofDark: "#23404f", wall: "#f3e5c3" },
    { x: 760, y: 500, w: 360, h: 215, sign: "比武場", roof: "#8c2b21", roofDark: "#6e2118", wall: "#efe0bd" },
    { x: 1340, y: 520, w: 340, h: 210, sign: "招賢館", roof: "#2e7d74", roofDark: "#216158", wall: "#f6ecd2" },
    { x: 1950, y: 300, w: 330, h: 210, sign: "黃河驛", roof: "#c97b2d", roofDark: "#a35f1f", wall: "#f3e5c3" }
  ],
  stalls: [{ x: 560, y: 930, w: 120, h: 62, color: "#31556e", label: "兵器" },
    { x: 1080, y: 930, w: 120, h: 62, color: "#2e7d74", label: "藥材" }],
  trees: [[300, 1150, 44], [900, 1180, 46], [1500, 1150, 44], [2100, 1250, 46], [2050, 700, 42]],
  rocks: [{ x: 2050, y: 1050, r: 48 }],
  npcs: [
    { name: "鄭州知府", role: "guide", x: 420, y: 820, robe: "#31556e", sash: "#f2d16b" },
    { name: "兵器商鄭大", role: "shop", x: 620, y: 1060, robe: "#6e4a2f", sash: "#e8e0c8" },
    { name: "鐵匠鄭鐵", role: "smith", x: 470, y: 1090, robe: "#5d4a3a", sash: "#c0392b" },
    { name: "馬車夫阿福", role: "carriage", x: 280, y: 1010, robe: "#7a4a2f", sash: "#f2d16b" },
    { name: "懸賞榜", role: "bounty", x: 720, y: 700, robe: "#6e4a2f", sash: "#f2d16b" },
    { name: "比武教頭雷震", role: "duel", x: 940, y: 820, robe: "#8c2b21", sash: "#2b2118" },
    { name: "招募使小滿", role: "party", x: 1500, y: 820, robe: "#2e7d74", sash: "#f6ecd2" }
  ],
  spawns: [["riverbandit", 2080, 900], ["riverbandit", 2180, 1250], ["carp", 2000, 1350]],
  shop: { gear: ["blade_river", "sword_river", "spear_river", "fist_river", "bow_river", "dart_river", "armor_river", "shoes_river"],
    manuals: ["duanlang", "liuxing", "dushe", "fenjin", "luori", "mantian", "huichun", "houtuo"],
    stones: ["enh3", "enh2", "wash_name", "st_atk", "st_crit", "luck_jade"] },
  portals: { west: { to: "huaqing", x: 2220, y: 800, label: "華清池" }, east: { to: "huanghe", x: 180, y: 800, label: "黃河渡口" } }
};
MAP_DEFS.huanghe = {
  name: "黃河渡口", lv: "Lv.20–25", route: 7, field: true,
  ground: "#d9c08a", alt: "#cdb078", path: "#b89a62", accent: "#2e6e8a", tree: "#5a7a3a",
  safe: { x: 120, y: 620, w: 540, h: 460 }, spawn: { x: 545, y: 850 },
  sign: ["黃河渡口", "Lv.20–25 · 四鬼出沒"],
  river: { y: 215, h: 250, bridgeX: 1080, bridgeW: 240 },
  buildings: [
    { x: 180, y: 650, w: 300, h: 190, sign: "渡口茶棚", roof: "#2e6e8a", roofDark: "#21506a", wall: "#f6ecd2" },
    { x: 1850, y: 620, w: 330, h: 205, sign: "河神廟", roof: "#8c4a2f", roofDark: "#6e3822", wall: "#efe0bd" }
  ],
  stalls: [{ x: 520, y: 930, w: 120, h: 62, color: "#2e6e8a", label: "漁具" }],
  trees: [[900, 1050, 44], [1450, 1250, 46], [2050, 1250, 44], [750, 1350, 42]],
  rocks: [{ x: 1050, y: 850, r: 50 }, { x: 1600, y: 1050, r: 56 }, { x: 900, y: 600, r: 44 }],
  npcs: [
    { name: "渡口船家老黃", role: "guide", x: 400, y: 900, robe: "#2e6e8a", sash: "#f6ecd2" },
    { name: "漁具商阿浪", role: "shop", x: 580, y: 1040, robe: "#3a7ca5", sash: "#f2d16b" },
    { name: "鐵匠老錨", role: "smith", x: 465, y: 1085, robe: "#5d4a3a", sash: "#2e6e8a" },
    { name: "馬車夫阿福", role: "carriage", x: 260, y: 1030, robe: "#7a4a2f", sash: "#f2d16b" },
    { name: "懸賞榜", role: "bounty", x: 640, y: 740, robe: "#6e4a2f", sash: "#f2d16b" }
  ],
  spawns: [["riverbandit", 950, 700], ["riverbandit", 1350, 950], ["riverbandit", 1750, 1250],
    ["carp", 1520, 640], ["carp", 1600, 750], ["carp", 2050, 1000], ["riverbandit", 900, 1250],
    ["ghost", 1850, 900], ["ghost", 2050, 760], ["ghost", 1950, 1150], ["ghost", 1700, 950]],
  shop: { gear: ["armor_river", "shoes_river", "blade_river", "bow_river"],
    manuals: ["damo", "canghai", "duanlang", "luori"], stones: ["enh3", "wash_name", "st_elem", "luck_jade"] },
  portals: { west: { to: "zhengzhou", x: 2220, y: 800, label: "鄭州" }, east: { to: "qinling", x: 180, y: 800, label: "秦陵" } }
};
MAP_DEFS.qinling = {
  name: "秦陵", lv: "Lv.25–32", route: 8, field: true,
  ground: "#9a948a", alt: "#8a8478", path: "#b8a888", accent: "#6e3822", tree: "#4a5a44",
  safe: { x: 120, y: 560, w: 540, h: 480 }, spawn: { x: 400, y: 800 },
  sign: ["秦陵", "Lv.25–32 · 小心機關"],
  buildings: [
    { x: 170, y: 600, w: 320, h: 200, sign: "守陵營", roof: "#6e3822", roofDark: "#54301c", wall: "#e9d9b8" },
    { x: 1820, y: 260, w: 350, h: 220, sign: "地宮門", roof: "#4a4a5a", roofDark: "#34343f", wall: "#d8cbb0" }
  ],
  stalls: [{ x: 520, y: 900, w: 120, h: 62, color: "#6e3822", label: "古物" }],
  trees: [[900, 320, 44], [1300, 1300, 46], [2050, 1200, 44], [760, 1400, 42]],
  rocks: [{ x: 1080, y: 660, r: 54 }, { x: 1500, y: 1020, r: 58 }, { x: 900, y: 1100, r: 46 }, { x: 1750, y: 700, r: 50 }],
  traps: [
    { x: 1150, y: 800, r: 95, dmg: 55 }, { x: 1550, y: 650, r: 95, dmg: 65 },
    { x: 1400, y: 1150, r: 100, dmg: 65 }, { x: 1900, y: 1000, r: 100, dmg: 75 }
  ],
  npcs: [
    { name: "守陵人老秦", role: "guide", x: 400, y: 860, robe: "#6e3822", sash: "#f2d16b" },
    { name: "古物商金三", role: "shop", x: 580, y: 1010, robe: "#8a6a2e", sash: "#f6ecd2" },
    { name: "鐵匠石敢當", role: "smith", x: 465, y: 1055, robe: "#5d4a3a", sash: "#6e3822" },
    { name: "馬車夫阿福", role: "carriage", x: 260, y: 1000, robe: "#7a4a2f", sash: "#f2d16b" },
    { name: "懸賞榜", role: "bounty", x: 640, y: 700, robe: "#6e4a2f", sash: "#f2d16b" }
  ],
  spawns: [["qinshibing", 980, 500], ["qinshibing", 1350, 800], ["qinshibing", 1700, 1250],
    ["qinbat", 1200, 1100], ["qinbat", 1950, 850], ["qincaster", 1550, 520], ["qincaster", 2050, 1300],
    ["qinshibing", 2050, 560], ["xingtian", 1900, 1050]],
  shop: { gear: ["blade_qin", "sword_qin", "spear_qin", "fist_qin", "bow_qin", "dart_qin", "armor_qin", "shoes_qin"],
    manuals: ["kuanglong", "tianwai", "huima", "xianglong", "yishe", "kongque"],
    stones: ["enh3", "wash_name", "st_atk", "st_crit", "st_elem"] },
  portals: { west: { to: "huanghe", x: 2220, y: 800, label: "黃河渡口" }, east: { to: "longmen", x: 180, y: 800, label: "龍門" } }
};
MAP_DEFS.longmen = {
  name: "龍門", lv: "Lv.32–40", route: 9, field: true,
  ground: "#a8b8b0", alt: "#98a89e", path: "#c8b898", accent: "#8c2b21", tree: "#3a6e5a",
  safe: { x: 120, y: 560, w: 540, h: 480 }, spawn: { x: 400, y: 800 },
  sign: ["龍門", "Lv.32–40 · 矮人校尉"],
  buildings: [
    { x: 170, y: 600, w: 320, h: 200, sign: "龍門客棧", roof: "#8c2b21", roofDark: "#6e2118", wall: "#f6ecd2" },
    { x: 1800, y: 250, w: 360, h: 225, sign: "奉先寺", roof: "#31556e", roofDark: "#23404f", wall: "#efe0bd" }
  ],
  stalls: [{ x: 520, y: 900, w: 120, h: 62, color: "#8c2b21", label: "珍寶" }],
  trees: [[920, 330, 46], [1300, 1320, 44], [2080, 1220, 46], [760, 1420, 42]],
  rocks: [{ x: 1080, y: 680, r: 52 }, { x: 1500, y: 1040, r: 56 }, { x: 900, y: 1120, r: 44 }],
  pond: { x: 1700, y: 680, rx: 270, ry: 150 },
  npcs: [
    { name: "石窟守僧", role: "guide", x: 400, y: 860, robe: "#c97b2d", sash: "#8c2b21" },
    { name: "珍寶商龍娘", role: "shop", x: 580, y: 1010, robe: "#8c2b21", sash: "#f6ecd2" },
    { name: "鐵匠龍錘", role: "smith", x: 465, y: 1055, robe: "#5d4a3a", sash: "#8c2b21" },
    { name: "馬車夫阿福", role: "carriage", x: 260, y: 1000, robe: "#7a4a2f", sash: "#f2d16b" },
    { name: "懸賞榜", role: "bounty", x: 640, y: 700, robe: "#6e4a2f", sash: "#f2d16b" }
  ],
  spawns: [["longmenape", 1000, 520], ["longmenape", 1400, 1150], ["longmenbandit", 1250, 780],
    ["longmenbandit", 1950, 980], ["waterdragon", 1700, 1050], ["waterdragon", 2050, 1350],
    ["longmenape", 2050, 600], ["dwarf", 1900, 1100]],
  shop: { gear: ["blade_longmen", "sword_longmen", "spear_longmen", "fist_longmen", "bow_longmen", "dart_longmen", "armor_longmen", "shoes_longmen"],
    manuals: ["kuanglong", "tianwai", "huima", "xianglong", "yishe", "kongque", "damo", "canghai"],
    stones: ["enh3", "wash_name", "st_atk", "st_crit", "st_elem", "luck_jade"] },
  portals: { west: { to: "qinling", x: 2220, y: 800, label: "秦陵" } }
};
ROUTE_ZONES.push("zhengzhou", "huanghe", "qinling", "longmen");
BOUNTY_DEFS.push(
  { id: "river5", name: "黃河清匪", type: "riverbandit", need: 5, silver: 2600, exp: 2400, skill: 70, lv: "Lv.20+", zone: "huanghe", desc: "喺黃河渡口打倒水匪 5 個" },
  { id: "carp4", name: "鯉精懸賞", type: "carp", need: 4, silver: 2800, exp: 2600, skill: 74, lv: "Lv.21+", zone: "huanghe", desc: "喺黃河渡口打倒鯉精 4 隻" },
  { id: "ghost4", name: "黃河四鬼", type: "ghost", need: 4, silver: 6000, exp: 5200, skill: 130, lv: "Lv.23+", zone: "huanghe", desc: "打倒黃河四鬼（四隻頭目）" },
  { id: "qin6", name: "兵俑鎮陵", type: "qinshibing", need: 6, silver: 4200, exp: 4200, skill: 105, lv: "Lv.25+", zone: "qinling", desc: "喺秦陵打倒兵俑 6 隻（小心機關）" },
  { id: "xingtian1", name: "刑天懸賞", type: "xingtian", need: 1, silver: 9000, exp: 8000, skill: 180, lv: "Lv.29+", zone: "qinling", desc: "打倒頭目刑天" },
  { id: "ape5", name: "石猿懸賞", type: "longmenape", need: 5, silver: 6500, exp: 6200, skill: 150, lv: "Lv.32+", zone: "longmen", desc: "喺龍門打倒石猿 5 隻" },
  { id: "dwarf1", name: "矮人校尉", type: "dwarf", need: 1, silver: 14000, exp: 12000, skill: 260, lv: "Lv.35+", zone: "longmen", desc: "打倒頭目矮人校尉" },
  { id: "hero2", name: "江湖緝兇", type: "hero", need: 2, silver: 5000, exp: 3600, skill: 110, lv: "Lv.20+", zone: "zhengzhou", desc: "開紅喺野外擊退江湖人 2 個（會加惡名，記得洗名）" }
);


// ===== M7 丙內容數據表（莫高窟／少林／開封／泰山／白馬寺／南戴河，Lv.40–60）=====
// 必須喺 loadSave 之前定義，舊存檔先唔會俾 normalize 當未知物品刪走。
Object.assign(GEAR_DEFS, {
  blade_kaifeng: { name: "開封刀", slot: "weapon", wtype: "blade", icon: "汴", color: "#31556e", atk: 132, price: 72000, sell: 25200, lv: 42 },
  blade_taishan: { name: "泰山刀", slot: "weapon", wtype: "blade", icon: "泰", color: "#5a6e4a", atk: 168, price: 115000, sell: 40250, lv: 50 },
  blade_bohai: { name: "渤海刀", slot: "weapon", wtype: "blade", icon: "渤", color: "#2e6e8a", atk: 208, price: 175000, sell: 61250, lv: 57 },
  sword_kaifeng: { name: "開封劍", slot: "weapon", wtype: "sword", icon: "汴", color: "#3a6e8a", atk: 130, price: 72000, sell: 25200, lv: 42 },
  sword_taishan: { name: "泰山劍", slot: "weapon", wtype: "sword", icon: "泰", color: "#4a7a5a", atk: 165, price: 115000, sell: 40250, lv: 50 },
  sword_bohai: { name: "渤海劍", slot: "weapon", wtype: "sword", icon: "渤", color: "#2e7d8a", atk: 205, price: 175000, sell: 61250, lv: 57 },
  spear_kaifeng: { name: "開封槍", slot: "weapon", wtype: "spear", icon: "汴", color: "#6e5a42", atk: 136, price: 74000, sell: 25900, lv: 42 },
  spear_taishan: { name: "泰山槍", slot: "weapon", wtype: "spear", icon: "泰", color: "#7a6a42", atk: 172, price: 118000, sell: 41300, lv: 50 },
  spear_bohai: { name: "渤海槍", slot: "weapon", wtype: "spear", icon: "渤", color: "#3a6e7a", atk: 212, price: 178000, sell: 62300, lv: 57 },
  fist_kaifeng: { name: "開封拳套", slot: "weapon", wtype: "fist", icon: "汴", color: "#a35f1f", atk: 126, price: 70000, sell: 24500, lv: 42 },
  fist_taishan: { name: "泰山拳套", slot: "weapon", wtype: "fist", icon: "泰", color: "#8a5a2e", atk: 160, price: 112000, sell: 39200, lv: 50 },
  fist_bohai: { name: "渤海拳套", slot: "weapon", wtype: "fist", icon: "渤", color: "#c9552e", atk: 200, price: 172000, sell: 60200, lv: 57 },
  bow_kaifeng: { name: "開封弓", slot: "weapon", wtype: "bow", icon: "汴", color: "#4a6e4a", atk: 129, price: 72000, sell: 25200, lv: 42 },
  bow_taishan: { name: "泰山弓", slot: "weapon", wtype: "bow", icon: "泰", color: "#38602c", atk: 164, price: 115000, sell: 40250, lv: 50 },
  bow_bohai: { name: "渤海弓", slot: "weapon", wtype: "bow", icon: "渤", color: "#2e6e5a", atk: 204, price: 175000, sell: 61250, lv: 57 },
  dart_kaifeng: { name: "開封鏢囊", slot: "weapon", wtype: "dart", icon: "汴", color: "#4a4a6e", atk: 127, price: 71000, sell: 24850, lv: 42 },
  dart_taishan: { name: "泰山鏢囊", slot: "weapon", wtype: "dart", icon: "泰", color: "#5a4a6e", atk: 162, price: 113000, sell: 39550, lv: 50 },
  dart_bohai: { name: "渤海鏢囊", slot: "weapon", wtype: "dart", icon: "渤", color: "#3a3a5e", atk: 202, price: 173000, sell: 60550, lv: 57 },
  armor_kaifeng: { name: "開封府甲", slot: "armor", icon: "汴", color: "#31556e", def: 78, hp: 760, shield: 210, price: 68000, sell: 23800, lv: 42 },
  armor_taishan: { name: "泰山封禪甲", slot: "armor", icon: "泰", color: "#5a6e4a", def: 96, hp: 980, shield: 270, price: 108000, sell: 37800, lv: 50 },
  armor_bohai: { name: "渤海潮生甲", slot: "armor", icon: "渤", color: "#2e6e8a", def: 118, hp: 1280, shield: 350, price: 168000, sell: 58800, lv: 57 },
  shoes_kaifeng: { name: "開封靴", slot: "shoes", icon: "汴", color: "#3a6e8a", speed: 0.25, def: 20, price: 42000, sell: 14700, lv: 42 },
  shoes_taishan: { name: "泰山靴", slot: "shoes", icon: "泰", color: "#4a7a5a", speed: 0.28, def: 26, price: 68000, sell: 23800, lv: 50 },
  shoes_bohai: { name: "渤海靴", slot: "shoes", icon: "渤", color: "#2e7d8a", speed: 0.31, def: 32, price: 105000, sell: 36750, lv: 57 }
});
SET_DEFS.push(
  { id: "kaifeng", name: "開封府套", pieces: ["blade_kaifeng", "armor_kaifeng", "shoes_kaifeng"],
    bonus2: { hp: 320, def: 14 }, bonus3: { atk: 42, crit: 0.05 },
    desc2: "2 件：生命 +320、防禦 +14", desc3: "3 件：攻擊 +42、會心 +5%" },
  { id: "taishan", name: "泰山封禪套", pieces: ["sword_taishan", "armor_taishan", "shoes_taishan"],
    bonus2: { shield: 220, mp: 160 }, bonus3: { atk: 56, elem: 0.1 },
    desc2: "2 件：護體 +220、內力 +160", desc3: "3 件：攻擊 +56、五行攻擊 +10%" },
  { id: "bohai", name: "渤海潮生套", pieces: ["spear_bohai", "armor_bohai", "shoes_bohai"],
    bonus2: { hp: 520, speed: 0.06 }, bonus3: { atk: 76, crit: 0.06, def: 20 },
    desc2: "2 件：生命 +520、移速 +6%", desc3: "3 件：攻擊 +76、會心 +6%、防禦 +20" }
);
Object.assign(MAT_DEFS, {
  st_atk2: { name: "逆根玉", icon: "逆", color: "#8c2b21", kind: "combine", stat: "atk", val: 14,
    slots: ["weapon"], price: 2600, sell: 650, desc: "鑲武器：攻擊 +14。組合失敗玉會碎，裝備冇事。" },
  st_crit2: { name: "快意玉", icon: "快", color: "#c9552e", kind: "combine", stat: "crit", val: 0.045,
    slots: ["weapon"], price: 3200, sell: 800, desc: "鑲武器：會心 +4.5%。" },
  st_elem2: { name: "五行寶玉", icon: "五", color: "#8a7a2e", kind: "combine", stat: "elem", val: 0.11,
    slots: ["weapon"], price: 3600, sell: 900, desc: "鑲武器：五行攻擊 +11%（放五行招時生效）。" },
  st_def2: { name: "玄玉精", icon: "玄", color: "#34343f", kind: "combine", stat: "def", val: 9,
    slots: ["armor", "shoes"], price: 2400, sell: 600, desc: "鑲衣甲或鞋：防禦 +9。" },
  st_hp2: { name: "長壽玉", icon: "壽", color: "#2e6e34", kind: "combine", stat: "hp", val: 150,
    slots: ["armor"], price: 2600, sell: 650, desc: "鑲衣甲：生命 +150。" },
  st_sh2: { name: "寒冰玉", icon: "冰", color: "#2e6e9a", kind: "combine", stat: "shield", val: 90,
    slots: ["armor"], price: 2600, sell: 650, desc: "鑲衣甲：護體 +90。" },
  heiji_token: { name: "黑姬令", icon: "姬", color: "#17141c", kind: "special", price: 0, sell: 3000,
    desc: "黑姬使者身上嘅令牌，刻住「化境／極魔」四字。開封天機子見到會講多啲。" }
});
["st_atk2", "st_crit2", "st_elem2", "st_def2", "st_hp2", "st_sh2"].forEach(function (id) {
  if (COMBINE_STONE_IDS.indexOf(id) < 0) COMBINE_STONE_IDS.push(id);
});
PASSIVE_DEFS.push(
  { id: "guard2", name: "金剛不壞", icon: "剛", color: "#8a6a2e", desc: "每階防禦 +6", costs: [220, 380, 620] },
  { id: "swift", name: "身法精進", icon: "身", color: "#2e7d74", desc: "每階移動速度 +3%", costs: [220, 380, 620] }
);
SKILL_DEFS.push(
  { id: "wuhe", weapon: "internal", tier: 5, name: "五合歸元", icon: "合", color: "#c9a441", mp: 60, cd: 45,
    price: 20000, lv: 35, fee: 8000, kind: "buff", element: "wuhe", dur: 25,
    desc: "集齊金木水火土五線內功先買得：25 秒攻擊 +22%、防禦大增、持續回復，攻擊附五行剋一切（+20%）。要考演武。" }
);
Object.assign(MONSTER_TYPES, {
  mogaoyao: { name: "莫高沙妖", lv: 35, hp: 4600, atk: 104, exp: 1900, silverMin: 480, silverMax: 740, aggroRange: 270, speed: 126, element: "earth", behavior: "caster", color: "sand", big: true, skill: 24 },
  feitian: { name: "壁畫飛天", lv: 36, hp: 4200, atk: 110, exp: 2050, silverMin: 520, silverMax: 800, aggroRange: 300, speed: 168, element: "fire", behavior: "ranged", color: "feitian", big: true, skill: 25 },
  feitianpuppet: { name: "飛天傀儡", lv: 37, hp: 5600, atk: 112, exp: 2250, silverMin: 560, silverMax: 860, aggroRange: 265, speed: 108, element: "metal", behavior: "melee", color: "bronze", big: true, skill: 26 },
  heijishizhe: { name: "黑姬使者", lv: 38, hp: 11200, atk: 96, exp: 9500, silverMin: 6500, silverMax: 8500, aggroRange: 370, speed: 142, element: "fire", behavior: "boss", color: "heiji", humanoid: true, robe: "#17141c", big: true, skill: 85, boss: true },
  muren: { name: "少林木人", lv: 39, hp: 6200, atk: 118, exp: 2400, silverMin: 600, silverMax: 920, aggroRange: 255, speed: 112, element: "wood", behavior: "melee", color: "puppet", big: true, skill: 28 },
  luohan: { name: "羅漢銅人", lv: 40, hp: 7600, atk: 124, exp: 2650, silverMin: 660, silverMax: 1000, aggroRange: 270, speed: 118, element: "metal", behavior: "charger", color: "bronze", big: true, skill: 30 },
  shandao_tiger: { name: "山道猛虎", lv: 41, hp: 6800, atk: 132, exp: 2850, silverMin: 700, silverMax: 1060, aggroRange: 305, speed: 172, element: "fire", behavior: "melee", color: "tiger", big: true, skill: 32 },
  damoying: { name: "達摩影", lv: 42, hp: 18500, atk: 126, exp: 12500, silverMin: 8500, silverMax: 11000, aggroRange: 380, speed: 142, element: "earth", behavior: "boss", color: "damo", humanoid: true, robe: "#c97b2d", big: true, skill: 140, boss: true },
  bianhe: { name: "汴河水妖", lv: 41, hp: 7000, atk: 128, exp: 2750, silverMin: 680, silverMax: 1040, aggroRange: 285, speed: 124, element: "water", behavior: "caster", color: "ghost", big: true, skill: 31 },
  yeshi: { name: "夜市刀客", lv: 42, hp: 6400, atk: 136, exp: 2950, silverMin: 760, silverMax: 1150, aggroRange: 290, speed: 152, element: "metal", behavior: "ranged", color: "bandit", humanoid: true, robe: "#4a3a5e", big: true, skill: 33 },
  shiyuan: { name: "泰山石猿", lv: 45, hp: 9200, atk: 146, exp: 3400, silverMin: 850, silverMax: 1280, aggroRange: 270, speed: 128, element: "earth", behavior: "melee", color: "ape", big: true, skill: 38 },
  yunhaiying: { name: "雲海鷹", lv: 46, hp: 7800, atk: 152, exp: 3600, silverMin: 880, silverMax: 1330, aggroRange: 320, speed: 186, element: "metal", behavior: "charger", color: "crow", big: true, skill: 40 },
  fengchan: { name: "封禪祭司", lv: 47, hp: 8600, atk: 158, exp: 3900, silverMin: 960, silverMax: 1450, aggroRange: 300, speed: 116, element: "fire", behavior: "caster", color: "puppet", humanoid: true, robe: "#8c2b21", big: true, skill: 42 },
  taishanjun: { name: "泰山君", lv: 48, hp: 26000, atk: 152, exp: 18000, silverMin: 12000, silverMax: 15500, aggroRange: 390, speed: 138, element: "earth", behavior: "boss", color: "xingtian", big: true, skill: 190, boss: true },
  baima_puppet: { name: "白馬傀儡", lv: 49, hp: 10800, atk: 162, exp: 4200, silverMin: 1050, silverMax: 1580, aggroRange: 275, speed: 112, element: "earth", behavior: "melee", color: "bronze", big: true, skill: 45 },
  zhongloubat: { name: "鐘樓蝠", lv: 50, hp: 9200, atk: 170, exp: 4500, silverMin: 1100, silverMax: 1650, aggroRange: 320, speed: 196, element: "water", behavior: "charger", color: "bat", big: true, skill: 48 },
  foguang: { name: "佛光花妖", lv: 51, hp: 10200, atk: 176, exp: 4850, silverMin: 1180, silverMax: 1780, aggroRange: 305, speed: 122, element: "wood", behavior: "caster", color: "flower", big: true, skill: 50 },
  baimashenju: { name: "白馬神駒", lv: 52, hp: 33000, atk: 168, exp: 24000, silverMin: 16000, silverMax: 20500, aggroRange: 400, speed: 178, element: "metal", behavior: "boss", color: "horse", big: true, skill: 240, boss: true },
  haichaoxie: { name: "海潮蟹", lv: 53, hp: 13200, atk: 188, exp: 5400, silverMin: 1350, silverMax: 2020, aggroRange: 280, speed: 118, element: "water", behavior: "melee", color: "crab", big: true, skill: 56 },
  yugang: { name: "漁港海盜", lv: 54, hp: 11800, atk: 196, exp: 5750, silverMin: 1480, silverMax: 2220, aggroRange: 300, speed: 156, element: "metal", behavior: "ranged", color: "bandit", humanoid: true, robe: "#2e4a6e", big: true, skill: 60 },
  zhenzhu: { name: "珍珠蚌精", lv: 55, hp: 14800, atk: 202, exp: 6200, silverMin: 1600, silverMax: 2400, aggroRange: 295, speed: 104, element: "water", behavior: "caster", color: "pearl", big: true, skill: 64 },
  bohaijiaowang: { name: "渤海蛟王", lv: 57, hp: 46000, atk: 198, exp: 34000, silverMin: 23000, silverMax: 29500, aggroRange: 410, speed: 146, element: "water", behavior: "boss", color: "dragon", big: true, skill: 330, boss: true },
  heijizhenshen: { name: "黑姬真身", lv: 58, hp: 50000, atk: 205, exp: 42000, silverMin: 30000, silverMax: 38000, aggroRange: 420, speed: 162, element: "fire", behavior: "boss", color: "heiji", humanoid: true, robe: "#17141c", big: true, skill: 400, boss: true },
  heijiyingjiang: { name: "黑姬影將", lv: 45, hp: 18500, atk: 128, exp: 16000, silverMin: 10000, silverMax: 14000, aggroRange: 420, speed: 150, element: "fire", behavior: "boss", color: "heiji", humanoid: true, robe: "#241a2e", big: true, skill: 140, boss: true }
});
function m7FieldMap(cfg) {
  var npcs = [
    { name: cfg.guide, role: "guide", x: 400, y: 860, robe: cfg.guideRobe || "#6e4a2f", sash: "#f2d16b" },
    { name: cfg.shopName, role: "shop", x: 580, y: 1010, robe: cfg.shopRobe || "#6e4a2f", sash: "#e8e0c8" },
    { name: cfg.smithName, role: "smith", x: 465, y: 1055, robe: "#5d4a3a", sash: cfg.accent },
    { name: "馬車夫阿福", role: "carriage", x: 260, y: 1000, robe: "#7a4a2f", sash: "#f2d16b" },
    { name: "懸賞榜", role: "bounty", x: 640, y: 700, robe: "#6e4a2f", sash: "#f2d16b" }
  ];
  (cfg.extraNpcs || []).forEach(function (n) { npcs.push(n); });
  return {
    name: cfg.name, lv: cfg.lv, route: cfg.route, field: true,
    ground: cfg.ground, alt: cfg.alt, path: cfg.path, accent: cfg.accent, tree: cfg.tree,
    safe: cfg.safe || { x: 120, y: 560, w: 560, h: 480 },
    spawn: cfg.spawn || { x: 400, y: 800 },
    sign: cfg.sign, buildings: cfg.buildings, stalls: cfg.stalls ||
      [{ x: 520, y: 900, w: 120, h: 62, color: cfg.accent, label: cfg.stallLabel || "兵器" }],
    trees: cfg.trees || [[920, 330, 46], [1300, 1320, 44], [2080, 1220, 46], [760, 1420, 42]],
    rocks: cfg.rocks || [{ x: 1080, y: 680, r: 52 }, { x: 1500, y: 1040, r: 56 }, { x: 900, y: 1120, r: 44 }],
    pond: cfg.pond || null, river: cfg.river || null, traps: cfg.traps || null,
    npcs: npcs, spawns: cfg.spawns, shop: cfg.shop, portals: cfg.portals
  };
}
MAP_DEFS.mogao = m7FieldMap({
  name: "莫高窟", lv: "Lv.34–40", route: 10,
  ground: "#e6c98f", alt: "#dab97e", path: "#c9a86a", accent: "#8c4a2f", tree: "#7a8a3a",
  sign: ["莫高窟", "Lv.34–40 · 壁畫飛天"],
  buildings: [
    { x: 170, y: 600, w: 320, h: 200, sign: "莫高窟窟口", roof: "#8c4a2f", roofDark: "#6e3822", wall: "#f0dfba" },
    { x: 1820, y: 250, w: 340, h: 215, sign: "九層樓", roof: "#a35f1f", roofDark: "#7d4715", wall: "#e9d9b8" }
  ],
  guide: "守窟人莫老", guideRobe: "#8c4a2f", shopName: "壁畫商丹青", shopRobe: "#c9557a",
  smithName: "窟匠石生", stallLabel: "丹青",
  spawns: [["mogaoyao", 1000, 520], ["mogaoyao", 1400, 1150], ["feitian", 1250, 780],
    ["feitian", 1950, 980], ["feitianpuppet", 1700, 1250], ["feitianpuppet", 2050, 600],
    ["mogaoyao", 900, 950], ["heijishizhe", 1900, 1100]],
  shop: { gear: ["blade_longmen", "sword_longmen", "spear_longmen", "fist_longmen", "bow_longmen", "dart_longmen", "armor_longmen", "shoes_longmen"],
    manuals: ["kuanglong", "tianwai", "huima", "xianglong", "yishe", "kongque", "damo", "canghai"],
    stones: ["enh3", "wash_name", "st_atk2", "st_crit2", "st_elem2", "luck_jade"] },
  portals: { west: { to: "longmen", x: 2220, y: 800, label: "龍門" }, east: { to: "shaolin", x: 180, y: 800, label: "少林山道" } }
});
MAP_DEFS.shaolin = m7FieldMap({
  name: "少林山道", lv: "Lv.38–44", route: 11,
  ground: "#a8c09a", alt: "#98b088", path: "#c8b898", accent: "#c97b2d", tree: "#3a6e4a",
  sign: ["少林山道", "Lv.38–44 · 木人銅人"],
  buildings: [
    { x: 170, y: 600, w: 320, h: 200, sign: "少林山門", roof: "#8c2b21", roofDark: "#6e2118", wall: "#f3e5c3" },
    { x: 1800, y: 250, w: 360, h: 225, sign: "達摩洞", roof: "#6e4a2f", roofDark: "#54371f", wall: "#e9d9b8" }
  ],
  guide: "少林方丈玄慈", guideRobe: "#c97b2d", shopName: "僧商慧能", shopRobe: "#a35f1f",
  smithName: "僧匠鐵臂", stallLabel: "法器",
  spawns: [["muren", 1000, 520], ["muren", 1400, 1150], ["luohan", 1250, 780],
    ["luohan", 1950, 980], ["shandao_tiger", 1700, 1250], ["shandao_tiger", 2050, 600],
    ["muren", 900, 950], ["damoying", 1900, 1100]],
  shop: { gear: ["blade_kaifeng", "sword_kaifeng", "spear_kaifeng", "fist_kaifeng", "bow_kaifeng", "dart_kaifeng", "armor_kaifeng", "shoes_kaifeng"],
    manuals: ["wuhe", "huichun", "houtuo", "damo", "canghai"],
    stones: ["enh3", "wash_name", "st_def2", "st_hp2", "st_sh2", "luck_jade"] },
  portals: { west: { to: "mogao", x: 2220, y: 800, label: "莫高窟" }, east: { to: "kaifeng", x: 180, y: 800, label: "開封" } }
});
MAP_DEFS.kaifeng = m7FieldMap({
  name: "開封", lv: "安全城 · Lv.40+", route: 12,
  ground: "#b8c4a4", alt: "#aab696", path: "#d9c8a0", accent: "#31556e", tree: "#3a6e4a",
  safe: { x: 100, y: 470, w: 1880, h: 800 }, spawn: { x: 420, y: 820 },
  sign: ["開封", "安全城 · 儀式／試煉塔／幫會"],
  buildings: [
    { x: 180, y: 520, w: 340, h: 210, sign: "開封府", roof: "#31556e", roofDark: "#23404f", wall: "#f3e5c3" },
    { x: 700, y: 500, w: 360, h: 215, sign: "化境台", roof: "#c9a441", roofDark: "#a3822e", wall: "#f6ecd2" },
    { x: 1240, y: 520, w: 340, h: 210, sign: "試煉塔", roof: "#4a4a5a", roofDark: "#34343f", wall: "#efe0bd" },
    { x: 1760, y: 520, w: 330, h: 210, sign: "幫會總壇", roof: "#8c2b21", roofDark: "#6e2118", wall: "#f3e5c3" }
  ],
  stalls: [{ x: 560, y: 950, w: 120, h: 62, color: "#31556e", label: "兵器" },
    { x: 1120, y: 950, w: 120, h: 62, color: "#c9557a", label: "夜市" }],
  trees: [[300, 1180, 44], [900, 1200, 46], [1500, 1180, 44], [2140, 1250, 46], [2140, 700, 42]],
  rocks: [{ x: 2140, y: 1050, r: 48 }],
  guide: "開封府尹", guideRobe: "#31556e", shopName: "兵器商汴梁", shopRobe: "#6e4a2f",
  smithName: "鐵匠包鐵", stallLabel: "兵器",
  extraNpcs: [
    { name: "天機子", role: "ceremony", x: 880, y: 820, robe: "#c9a441", sash: "#17141c" },
    { name: "守塔人塔老", role: "tower", x: 1410, y: 820, robe: "#4a4a5a", sash: "#f2d16b" },
    { name: "幫會總管", role: "guild", x: 1925, y: 820, robe: "#8c2b21", sash: "#f2d16b" },
    { name: "比武教頭岳飛揚", role: "duel", x: 1120, y: 1080, robe: "#8c2b21", sash: "#2b2118" },
    { name: "招募使汴小滿", role: "party", x: 1680, y: 1080, robe: "#2e7d74", sash: "#f6ecd2" }
  ],
  spawns: [["bianhe", 2120, 900], ["yeshi", 2200, 1250], ["bianhe", 2050, 1400]],
  shop: { gear: ["blade_kaifeng", "sword_kaifeng", "spear_kaifeng", "fist_kaifeng", "bow_kaifeng", "dart_kaifeng", "armor_kaifeng", "shoes_kaifeng"],
    manuals: ["wuhe", "kuanglong", "tianwai", "huima", "xianglong", "yishe", "kongque"],
    stones: ["enh3", "wash_name", "st_atk2", "st_crit2", "st_elem2", "st_def2", "luck_jade"] },
  portals: { west: { to: "shaolin", x: 2220, y: 800, label: "少林山道" }, east: { to: "taishan", x: 180, y: 800, label: "泰山" } }
});
MAP_DEFS.taishan = m7FieldMap({
  name: "泰山", lv: "Lv.44–50", route: 13,
  ground: "#9ab8a0", alt: "#8aa890", path: "#c8b898", accent: "#5a6e4a", tree: "#2e5e3a",
  sign: ["泰山", "Lv.44–50 · 封禪台"],
  buildings: [
    { x: 170, y: 600, w: 320, h: 200, sign: "泰山行宮", roof: "#5a6e4a", roofDark: "#425234", wall: "#f3e5c3" },
    { x: 1800, y: 250, w: 360, h: 225, sign: "封禪台", roof: "#c9a441", roofDark: "#a3822e", wall: "#efe0bd" }
  ],
  guide: "守山人岱老", guideRobe: "#5a6e4a", shopName: "山貨商松子", shopRobe: "#4a7a3a",
  smithName: "鐵匠岱鐵", stallLabel: "山貨",
  spawns: [["shiyuan", 1000, 520], ["shiyuan", 1400, 1150], ["yunhaiying", 1250, 780],
    ["yunhaiying", 1950, 980], ["fengchan", 1700, 1250], ["fengchan", 2050, 600],
    ["shiyuan", 900, 950], ["taishanjun", 1900, 1100]],
  shop: { gear: ["blade_taishan", "sword_taishan", "spear_taishan", "fist_taishan", "bow_taishan", "dart_taishan", "armor_taishan", "shoes_taishan"],
    manuals: ["wuhe", "damo", "canghai"],
    stones: ["enh3", "wash_name", "st_atk2", "st_elem2", "st_hp2", "luck_jade"] },
  portals: { west: { to: "kaifeng", x: 2220, y: 800, label: "開封" }, east: { to: "baima", x: 180, y: 800, label: "白馬寺" } }
});
MAP_DEFS.baima = m7FieldMap({
  name: "白馬寺", lv: "Lv.48–54", route: 14,
  ground: "#c8d0b8", alt: "#b8c2a4", path: "#d9c8a0", accent: "#8c2b21", tree: "#3a6e4a",
  sign: ["白馬寺", "Lv.48–54 · 神駒出沒"],
  buildings: [
    { x: 170, y: 600, w: 320, h: 200, sign: "白馬寺山門", roof: "#8c2b21", roofDark: "#6e2118", wall: "#f6ecd2" },
    { x: 1800, y: 250, w: 360, h: 225, sign: "齊雲塔", roof: "#31556e", roofDark: "#23404f", wall: "#efe0bd" }
  ],
  guide: "白馬寺住持", guideRobe: "#c97b2d", shopName: "法器商白馬", shopRobe: "#7a3b4f",
  smithName: "僧匠白鐵", stallLabel: "法器",
  spawns: [["baima_puppet", 1000, 520], ["baima_puppet", 1400, 1150], ["zhongloubat", 1250, 780],
    ["zhongloubat", 1950, 980], ["foguang", 1700, 1250], ["foguang", 2050, 600],
    ["baima_puppet", 900, 950], ["baimashenju", 1900, 1100]],
  shop: { gear: ["blade_taishan", "sword_taishan", "spear_taishan", "fist_taishan", "bow_taishan", "dart_taishan", "armor_taishan", "shoes_taishan"],
    manuals: ["wuhe", "huichun", "houtuo"],
    stones: ["enh3", "wash_name", "st_crit2", "st_def2", "st_sh2", "luck_jade"] },
  portals: { west: { to: "taishan", x: 2220, y: 800, label: "泰山" }, east: { to: "nandaihe", x: 180, y: 800, label: "南戴河" } }
});
MAP_DEFS.nandaihe = m7FieldMap({
  name: "南戴河", lv: "Lv.52–60", route: 15,
  ground: "#e8d8a8", alt: "#dcc894", path: "#c9b078", accent: "#2e6e8a", tree: "#4a8a5a",
  sign: ["南戴河", "Lv.52–60 · 渤海蛟王"],
  buildings: [
    { x: 170, y: 600, w: 320, h: 200, sign: "漁港客棧", roof: "#2e6e8a", roofDark: "#21506a", wall: "#f6ecd2" },
    { x: 1800, y: 250, w: 360, h: 225, sign: "望海樓", roof: "#31556e", roofDark: "#23404f", wall: "#efe0bd" }
  ],
  pond: { x: 1700, y: 680, rx: 280, ry: 155 },
  guide: "漁港老大海伯", guideRobe: "#2e6e8a", shopName: "珍寶商珍珠", shopRobe: "#c9557a",
  smithName: "鐵匠海錨", stallLabel: "珍寶",
  spawns: [["haichaoxie", 1000, 520], ["haichaoxie", 1400, 1150], ["yugang", 1250, 780],
    ["yugang", 1950, 980], ["zhenzhu", 1700, 1250], ["zhenzhu", 2050, 600],
    ["haichaoxie", 900, 950], ["bohaijiaowang", 1900, 1100], ["heijizhenshen", 2050, 1350]],
  shop: { gear: ["blade_bohai", "sword_bohai", "spear_bohai", "fist_bohai", "bow_bohai", "dart_bohai", "armor_bohai", "shoes_bohai"],
    manuals: ["wuhe", "damo", "canghai", "huichun", "houtuo"],
    stones: ["enh3", "wash_name", "st_atk2", "st_crit2", "st_elem2", "st_def2", "st_hp2", "st_sh2", "luck_jade"] },
  portals: { west: { to: "baima", x: 2220, y: 800, label: "白馬寺" } }
});
MAP_DEFS.longmen.portals.east = { to: "mogao", x: 180, y: 800, label: "莫高窟" };
ROUTE_ZONES.push("mogao", "shaolin", "kaifeng", "taishan", "baima", "nandaihe");
BOUNTY_DEFS.push(
  { id: "mogao5", name: "莫高清妖", type: "mogaoyao", need: 5, silver: 16000, exp: 15000, skill: 300, lv: "Lv.34+", zone: "mogao", desc: "喺莫高窟打倒沙妖 5 隻" },
  { id: "heijishizhe1", name: "黑姬使者", type: "heijishizhe", need: 1, silver: 30000, exp: 28000, skill: 520, lv: "Lv.37+", zone: "mogao", desc: "打倒頭目黑姬使者，攞黑姬令" },
  { id: "muren6", name: "木人巷", type: "muren", need: 6, silver: 20000, exp: 20000, skill: 380, lv: "Lv.38+", zone: "shaolin", desc: "喺少林山道打倒木人 6 隻" },
  { id: "damoying1", name: "達摩影", type: "damoying", need: 1, silver: 38000, exp: 36000, skill: 640, lv: "Lv.41+", zone: "shaolin", desc: "打倒頭目達摩影" },
  { id: "yeshi5", name: "夜市緝刀", type: "yeshi", need: 5, silver: 24000, exp: 24000, skill: 440, lv: "Lv.40+", zone: "kaifeng", desc: "喺開封城外打倒夜市刀客 5 個" },
  { id: "shiyuan6", name: "泰山石猿", type: "shiyuan", need: 6, silver: 32000, exp: 32000, skill: 560, lv: "Lv.44+", zone: "taishan", desc: "喺泰山打倒石猿 6 隻" },
  { id: "taishanjun1", name: "泰山君", type: "taishanjun", need: 1, silver: 52000, exp: 50000, skill: 850, lv: "Lv.47+", zone: "taishan", desc: "打倒頭目泰山君" },
  { id: "foguang6", name: "佛光花妖", type: "foguang", need: 6, silver: 42000, exp: 43000, skill: 720, lv: "Lv.50+", zone: "baima", desc: "喺白馬寺打倒佛光花妖 6 隻" },
  { id: "baimashenju1", name: "白馬神駒", type: "baimashenju", need: 1, silver: 68000, exp: 66000, skill: 1050, lv: "Lv.51+", zone: "baima", desc: "打倒頭目白馬神駒" },
  { id: "zhenzhu6", name: "珍珠蚌精", type: "zhenzhu", need: 6, silver: 56000, exp: 58000, skill: 920, lv: "Lv.54+", zone: "nandaihe", desc: "喺南戴河打倒珍珠蚌精 6 隻" },
  { id: "bohaijiaowang1", name: "渤海蛟王", type: "bohaijiaowang", need: 1, silver: 100000, exp: 100000, skill: 1600, lv: "Lv.56+", zone: "nandaihe", desc: "打倒頭目渤海蛟王" }
);

var FLAVOUR = {
  "賣花阿婆": ["後生仔，買朵花啦。城外啲呆呆唔咬花嘅，放心。",
    "演武場啲旗一升，成條街都聽到秦教頭嗌人。", "野狼嶺嗰邊花開得靚，不過狼牙都好利。"],
  "挑擔貨郎": ["蘭州郊啲小呆呆好蝦嘅，不過大呆呆就唔好惹啦。",
    "懸賞榜日日有人揭，紫影嗰張最搶手。", "東南邊有野狼，貨郎我都繞路行。"],
  "巡城捕快": ["城內係安全區，邊個都唔准動手。出咗城門就自己小心。",
    "演武場入面唔准食藥，秦教頭查得好嚴。", "懸賞榜喺廣場南邊，接咗先好出城。"],
  "書生柳文": ["書中自有黃金屋……不過秘籍要去書籍商人嗰度買。",
    "食書只係記得口訣，考過演武先算識招。", "怒劈華山，名就威，暈人更威。"],
  "鏢師鐵牛": ["用刀就係要夠力！升級加力量，砍呆呆一刀一個。",
    "鐵刀重手好多，換咗先知木刀有幾鈍。", "打野狼唔好俾佢圍，逐隻拉出嚟砍。"],
  "茶館小二": ["客官飲茶？打完怪返嚟坐吓，打坐回氣好快㗎。",
    "啱啱有位俠客考演武，黑呆呆一倒，成個人精神晒。", "回氣丹唔貴，放招放得多就買定幾支。"],
  "算命先生": ["我觀你印堂發亮，今日宜打怪，忌惹大呆呆。",
    "今日宜考演武，忌喺場入面偷食金瘡藥。", "技能點唔好亂使，刀法、護體、輕身揀啱自己。"],
  "鐵匠老魯": ["組合會碎石，強化唔碎裝——呢句記住，打造唔使驚。",
    "成功率我寫到明一明，氣運高先好落手，洗玉唔貴。",
    "白裝唔好亂賣，分解有碎鐵；紫裝分解有玉屑，強化高段要用。"],
  "舞劍少女": ["旋風斬一出，周圍啲怪一齊中招，好使好用！",
    "招式用得多自然升層，唔使淨係靠考試。", "怒劈華山暈到人嗰下，記得補多刀。"]
};
var WORLD_CHAT = [
  "[江湖] 鏢師鐵牛：野狼嶺啲狼跑得快，唔好俾佢哋圍住！",
  "[江湖] 舞劍少女：旋風斬練到 3 層啦，群怪一流。",
  "[江湖] 巡城捕快：懸賞榜有新榜，廣場南邊自己睇。",
  "[江湖] 茶館小二：演武場黑呆呆係回氣寶，唔好浪費。",
  "[江湖] 書生柳文：食書唔等於識招，記得考演武。",
  "[江湖] 挑擔貨郎：精鋼刀有人出高價收，野狼身上有機會跌。",
  "[江湖] 馬車夫阿福：玉門關、月牙泉、塔爾寺、華清池，馬車直達！",
  "[江湖] 守泉人阿月：月牙泉夜晚換怪，唔好夜行。",
  "[江湖] 知客僧慧明：塔爾寺開始有人開紅，惡名高記得返城退。",
  "[江湖] 行宮管事：華清黃虎又出嚟啦，冇金鐘唔好去惹佢。",
  "[江湖] 鐵匠老魯：強化唔碎裝！邊個再話驚碎裝唔敢打，我敲佢個頭。",
  "[江湖] 挑擔貨郎：洗玉加氣運，連續失敗三次氣運就冷，唔好死撐。",
  "[江湖] 舞劍少女：我把劍鑲咗逆根石，攻擊即刻唔同晒！"
];

function mergeSettings(raw) {
  var out = {};
  for (var k in DEFAULT_SETTINGS) out[k] = DEFAULT_SETTINGS[k];
  if (raw) for (var k2 in raw) if (k2 in DEFAULT_SETTINGS) out[k2] = raw[k2];
  // one-time: 60% is the normal view now; existing saves move to it once,
  // then the slider choice is kept as-is
  if (raw && !raw.zoomV2) out.cameraZoom = 0.6;
  out.zoomV2 = true;
  out.cameraZoom = clampZoom(out.cameraZoom);
  // one-time: compact UI (80%) is the default now; existing saves move to it
  // once, then the 介面大小 slider choice is kept as-is
  if (raw && !raw.uiScaleV2) out.uiScale = 0.8;
  out.uiScaleV2 = true;
  // one-time (第三輪): 字太細，預設由 80% 升到 90%；之後 slider 選擇照跟
  if (raw && !raw.uiScaleV3) out.uiScale = 0.9;
  out.uiScaleV3 = true;
  // one-time (第四輪): 玩家試過 75% 最理想，預設改 75%；之後 slider 選擇照跟
  if (raw && !raw.uiScaleV4) out.uiScale = 0.75;
  out.uiScaleV4 = true;
  out.uiScale = clampUiScale(out.uiScale);
  // existing players already know the joystick; only new players see the hint
  if (raw && raw.joyHintSeen === undefined) out.joyHintSeen = true;
  return out;
}
function gearUid() { return "g" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); }
function makeGear(defId, quality) {
  var g = { uid: gearUid(), def: defId, plus: 0,
    quality: quality == null ? gearBaseQuality(GEAR_DEFS[defId])
      : Math.max(0, Math.min(3, Math.round(quality))), sockets: [] };
  return ensureSockets(g);
}
function normalizeChar(c) {
  if (!validChar(c)) return null;
  c.robe = Math.max(0, Math.min(ROBES.length - 1, Number(c.robe) || 0));
  c.hair = Math.max(0, Math.min(HAIRS.length - 1, Number(c.hair) || 0));
  c.exp = Math.max(0, Number(c.exp) || 0);
  c.points = Math.max(0, Number(c.points) || 0);
  c.silver = Math.max(0, Number(c.silver) || 0);
  c.potions = Math.max(0, Number(c.potions) || 0);
  c.potionsMp = Math.max(0, Number(c.potionsMp) || 0);
  c.learnedWhirl = !!c.learnedWhirl;
  c.whirlLayer = c.learnedWhirl ? Math.max(1, Math.min(5, Number(c.whirlLayer) || 1)) : 0;
  c.whirlExp = Math.max(0, Number(c.whirlExp) || 0);
  c.furyManual = !!c.furyManual || Number(c.furyLayer) > 0;
  c.furyLayer = Math.max(0, Math.min(5, Number(c.furyLayer) || 0));
  c.furyExp = Math.max(0, Number(c.furyExp) || 0);
  if (typeof c.skillPoints !== "number") c.skillPoints = Math.max(0, (c.level - 1) * 8);
  c.skillPoints = Math.max(0, c.skillPoints);
  if (!c.passives) c.passives = {};
  ["blade", "shield", "light", "crit", "elem", "vital", "guard2", "swift"].forEach(function (id) {
    c.passives[id] = Math.max(0, Math.min(3, Number(c.passives[id]) || 0));
  });
  if (!Array.isArray(c.gear)) c.gear = [];
  c.gear = c.gear.filter(function (g) { return g && GEAR_DEFS[g.def] && g.uid; });
  var seenGearUid = {};
  c.gear.forEach(function (g) {
    if (seenGearUid[g.uid]) g.uid = gearUid();
    seenGearUid[g.uid] = true;
  });
  if (!c.equipped) c.equipped = {};
  MX15_SLOTS.forEach(function (slot) {
    var found = c.gear.some(function (g) { return g.uid === c.equipped[slot] && GEAR_DEFS[g.def].slot === slot; });
    if (!found) c.equipped[slot] = null;
  });
  if (!c.gear.length) {
    var w = makeGear("wood_sword"), a = makeGear("cloth");
    c.gear.push(w, a); c.equipped.weapon = w.uid; c.equipped.armor = a.uid;
  }
  if (!c.bounty) c.bounty = { activeId: null, progress: 0, completions: {} };
  if (!c.bounty.completions) c.bounty.completions = {};
  c.bounty.progress = Math.max(0, Number(c.bounty.progress) || 0);
  if (!c.exam) c.exam = { attempts: 0, best: null, passed: c.furyLayer > 0, challengeBest: null, challengeWins: 0 };
  c.exam.attempts = Math.max(0, Number(c.exam.attempts) || 0);
  c.exam.challengeWins = Math.max(0, Number(c.exam.challengeWins) || 0);
  c.exam.passed = !!c.exam.passed || c.furyLayer > 0;
  if (!c.quest) c.quest = { stage: 0, kills: 0 };
  c.quest.stage = Math.max(0, Number(c.quest.stage) || 0);
  c.quest.kills = Math.max(0, Number(c.quest.kills) || 0);
  if (c.quest.stage === 5 && c.furyLayer > 0) c.quest.stage = 6;
  if (c.zone === "arena") { c.zone = "city"; c.x = ARENA_EXIT.x; c.y = ARENA_EXIT.y; }
  if (!MAP_DEFS[c.zone] || c.zone === "arena") c.zone = "city";
  // M4: 招式表（舊旋風斬／怒劈華山欄位同步入嚟，唔洗檔）
  if (!c.skills) c.skills = {};
  SKILL_DEFS.forEach(function (def) {
    var st = c.skills[def.id] || {};
    st.manual = !!st.manual; st.layer = Math.max(0, Math.min(5, Number(st.layer) || 0));
    st.exp = Math.max(0, Number(st.exp) || 0); st.attempts = Math.max(0, Number(st.attempts) || 0);
    if (st.layer > 0) st.manual = true;
    c.skills[def.id] = st;
  });
  if (c.learnedWhirl) { c.skills.whirl.manual = true; c.skills.whirl.layer = Math.max(c.skills.whirl.layer, c.whirlLayer); c.skills.whirl.exp = Math.max(c.skills.whirl.exp, c.whirlExp); }
  if (c.furyManual) c.skills.fury.manual = true;
  c.skills.fury.layer = Math.max(c.skills.fury.layer, c.furyLayer);
  c.skills.fury.exp = Math.max(c.skills.fury.exp, c.furyExp);
  syncLegacySkills(c);
  if (!c.weaponProf) c.weaponProf = {};
  WEAPON_ORDER.forEach(function (wt) {
    var pr = c.weaponProf[wt] || {};
    pr.exp = Math.max(0, Number(pr.exp) || 0);
    pr.lv = Math.max(1, Math.min(10, Number(pr.lv) || 1));
    c.weaponProf[wt] = pr;
  });
  // 舊刀手熟練按等級補返，唔好由零開始
  if (c.weaponProf.blade.exp === 0 && c.level > 1) {
    c.weaponProf.blade.exp = (c.level - 1) * 40;
    c.weaponProf.blade.lv = Math.min(10, 1 + Math.floor(c.weaponProf.blade.exp / 120));
  }
  // 開局武器係刀，免費換武器後舊刀會留喺背包，唔需要亦唔會自動補暗器。
  c.dartRecoveryDone = true;
  c.dartRecoveryNotice = false;
  c.killQi = Math.max(0, Math.min(999, Number(c.killQi) || 0));
  c.infamy = Math.max(0, Math.min(999, Number(c.infamy) || 0));
  c.pkMode = !!c.pkMode;
  c.pkUnlocked = !!c.pkUnlocked || c.quest.stage >= 16;
  if (!Array.isArray(c.visited)) c.visited = ["city", "wild"];
  if (c.visited.indexOf(c.zone) < 0) c.visited.push(c.zone);
  c.ch3 = c.ch3 || {};
  c.deathLoss = Math.max(0, Number(c.deathLoss) || 0);
  // M5 打造：舊裝備補品質／加號／鑲槽，材料／氣運／第四章欄位自動補，唔洗檔
  c.gear.forEach(function (g) {
    g.plus = Math.max(0, Math.min(10, Math.round(Number(g.plus) || 0)));
    g.quality = gearQuality(g);
    ensureSockets(g);
  });
  if (!c.mats || typeof c.mats !== "object") c.mats = {};
  Object.keys(c.mats).forEach(function (id) {
    if (!MAT_DEFS[id]) { delete c.mats[id]; return; }
    c.mats[id] = Math.max(0, Math.floor(Number(c.mats[id]) || 0));
    if (!c.mats[id]) delete c.mats[id];
  });
  if (!c.luck || typeof c.luck !== "object") c.luck = { val: 0, failStreak: 0 };
  c.luck.val = Math.max(0, Math.min(100, Number(c.luck.val) || 0));
  c.luck.failStreak = Math.max(0, Math.floor(Number(c.luck.failStreak) || 0));
  if (!c.craft || typeof c.craft !== "object") c.craft = {};
  ["enhanceOk", "enhanceTry", "combineOk", "combineTry", "decompTotal", "maxPlusEver"].forEach(function (k) {
    c.craft[k] = Math.max(0, Math.floor(Number(c.craft[k]) || 0));
  });
  c.gear.forEach(function (g) { c.craft.maxPlusEver = Math.max(c.craft.maxPlusEver, g.plus || 0); });
  if (!c.craft.daily || typeof c.craft.daily !== "object") c.craft.daily = { date: "", count: 0, claimed: false };
  c.craft.daily.count = Math.max(0, Math.floor(Number(c.craft.daily.count) || 0));
  c.craft.daily.claimed = !!c.craft.daily.claimed;
  if (!c.craftQuest || typeof c.craftQuest !== "object") c.craftQuest = { stage: 0, base: 0 };
  c.craftQuest.stage = Math.max(0, Math.min(5, Math.floor(Number(c.craftQuest.stage) || 0)));
  c.craftQuest.base = Math.max(0, Math.floor(Number(c.craftQuest.base) || 0));
  // M6：隊伍／陣法／比武排名／第五章／技能上格，舊存檔自動補，唔洗檔
  if (!c.m6 || typeof c.m6 !== "object") c.m6 = {};
  if (!Array.isArray(c.m6.party)) c.m6.party = [];
  c.m6.party = c.m6.party.filter(function (mem) {
    return mem && companionDef(mem.id);
  }).slice(0, 5).map(function (mem) {
    // batch3b-6 三人隊：active=出戰（最多2位），其餘後備，資料唔刪
    return { id: mem.id, lv: Math.max(1, Math.min(60, Math.floor(Number(mem.lv) || 1))),
      exp: Math.max(0, Math.floor(Number(mem.exp) || 0)),
      active: mem.active === true ? true : mem.active === false ? false : undefined };
  });
  // 舊存檔冇 active 標記：頭兩位出戰，其餘自動轉後備
  var actN = c.m6.party.filter(function (mem) { return mem.active === true; }).length;
  c.m6.party.forEach(function (mem) {
    if (mem.active === undefined) { mem.active = actN < 2; if (mem.active) actN++; }
    else if (mem.active && actN > 2) { mem.active = false; actN--; }
  });
  if (["snake", "four", "bagua", "yan", "tiangang", "dizai", "fenghou", "huolin"].indexOf(c.m6.formation) < 0) c.m6.formation = "snake";
  if (["follow", "attack", "stay"].indexOf(c.m6.order) < 0) c.m6.order = "follow";
  if (!c.m6.duel || typeof c.m6.duel !== "object") c.m6.duel = {};
  ["rank", "wins", "losses", "streak"].forEach(function (k) {
    c.m6.duel[k] = Math.max(0, Math.floor(Number(c.m6.duel[k]) || 0));
  });
  c.m6.ch5 = Math.max(0, Math.min(14, Math.floor(Number(c.m6.ch5) || 0)));
  c.m6.ch5Kills = Math.max(0, Math.floor(Number(c.m6.ch5Kills) || 0));
  c.m6.pkKills = Math.max(0, Math.floor(Number(c.m6.pkKills) || 0));
  if (!c.skillSlots || typeof c.skillSlots !== "object") c.skillSlots = {};
  ["3", "4"].forEach(function (pg) {
    if (!Array.isArray(c.skillSlots[pg])) c.skillSlots[pg] = [null, null, null, null];
    c.skillSlots[pg] = c.skillSlots[pg].slice(0, 4).map(function (sid) {
      return sid && skillDef(sid) ? sid : null;
    });
    while (c.skillSlots[pg].length < 4) c.skillSlots[pg].push(null);
  });
   // M7：境界／真招／輕功／第六章／試煉塔／幫會，舊存檔自動補，唔洗檔、唔強制揀境界
if (!c.m7 || typeof c.m7!== "object") c.m7 = {};
if (c.m7.faction!== "huajing" && c.m7.faction!== "jimo") c.m7.faction = null;
c.m7.factionLevel = Math.max(0, Math.floor(Number(c.m7.factionLevel) || 0));
if (!c.m7.trueSkills || typeof c.m7.trueSkills!== "object") c.m7.trueSkills = {};
if (!c.m7.trueManuals || typeof c.m7.trueManuals!== "object") c.m7.trueManuals = {};
["blade", "sword", "spear", "fist", "bow", "dart"].forEach(function (wt) {
c.m7.trueSkills[wt] =!!c.m7.trueSkills[wt];
c.m7.trueManuals[wt] =!!c.m7.trueManuals[wt] || c.m7.trueSkills[wt];
});
c.m7.lightTier = Math.max(0, Math.min(3, Math.floor(Number(c.m7.lightTier) || 0)));
c.m7.lightOn =!!c.m7.lightOn && c.m7.lightTier > 0;
c.m7.ch6 = Math.max(0, Math.min(16, Math.floor(Number(c.m7.ch6) || 0)));
c.m7.ch6Kills = Math.max(0, Math.floor(Number(c.m7.ch6Kills) || 0));
if (!c.m7.tower || typeof c.m7.tower!== "object") c.m7.tower = {};
c.m7.tower.best = Math.max(0, Math.min(20, Math.floor(Number(c.m7.tower.best) || 0)));
c.m7.tower.clears = Math.max(0, Math.floor(Number(c.m7.tower.clears) || 0));
if (!c.m7.worldBoss || typeof c.m7.worldBoss!== "object") c.m7.worldBoss = {};
c.m7.worldBoss.kills = Math.max(0, Math.floor(Number(c.m7.worldBoss.kills) || 0));
if (c.m7.guild && typeof c.m7.guild === "object" && typeof c.m7.guild.name === "string" && c.m7.guild.name) {
c.m7.guild.name = c.m7.guild.name.slice(0, 8);
c.m7.guild.level = Math.max(1, Math.min(5, Math.floor(Number(c.m7.guild.level) || 1)));
c.m7.guild.exp = Math.max(0, Math.floor(Number(c.m7.guild.exp) || 0));
c.m7.guild.contrib = Math.max(0, Math.floor(Number(c.m7.guild.contrib) || 0));
c.m7.guild.taskCount = Math.max(0, Math.floor(Number(c.m7.guild.taskCount) || 0));
c.m7.guild.taskClaimed =!!c.m7.guild.taskClaimed;
} else c.m7.guild = null;
c.level = Math.max(1, Math.min(60, Math.floor(Number(c.level) || 1)));
  // 第十五輪遷移：舊存檔送一件合等級頭飾＋飾物入背包（唔自動著、唔郁已有嘢）
  if (!c.mx15 || typeof c.mx15 !== "object") c.mx15 = {};
  if (!c.mx15.giftClaimed) {
    c.mx15.giftClaimed = true;
    var giftLv = Math.max(5, c.level);
    var giftHead = mx15GiveGear(c, mx15GearForLevel("head", giftLv), 0);
    var giftTrinket = mx15GiveGear(c, mx15GearForLevel("trinket", giftLv), 0);
    if (giftHead || giftTrinket) {
      c.mx15.noticePending = "頭飾同飾物槽開放啦！飛鴿送咗" +
        [giftHead, giftTrinket].filter(Boolean).map(function (g) { return "《" + GEAR_DEFS[g.def].name + "》"; }).join("同") +
        "入你背包（未自動著）。開選單 → 角色 → 裝備，撳頭飾／飾物槽換上；" +
        "打造頁可以強化、鑲石、分解，套裝著齊 5 件有額外加成。";
    }
  }
  if (!c.mx15.heroFavor || typeof c.mx15.heroFavor !== "object") c.mx15.heroFavor = {};
  if (!c.mx15.heroTeach || typeof c.mx15.heroTeach !== "object") c.mx15.heroTeach = {};
  if (!c.mx15.heroSpar || typeof c.mx15.heroSpar !== "object") c.mx15.heroSpar = {};
var d = derived(c);
c.hp = Math.max(0, Math.min(d.maxHp, Number(c.hp) || d.maxHp));
  c.shield = Math.max(0, Math.min(d.maxSh, Number(c.shield) || 0));
  c.mp = Math.max(0, Math.min(d.maxMp, Number(c.mp) || 0));
  return c;
}
function saveProgressScore(c) {
  if (!c) return -1;
  var q = c.quest ? Number(c.quest.stage) || 0 : 0;
  var ch5 = c.m6 ? Number(c.m6.ch5) || 0 : 0;
  var ch6 = c.m7 ? Number(c.m7.ch6) || 0 : 0;
  var craft = c.craftQuest ? Number(c.craftQuest.stage) || 0 : 0;
  return (Number(c.level) || 0) * 100000 + q * 1000 + ch5 * 60 + ch6 * 60 + craft * 40 +
    Math.min(900, Math.max(0, Number(c.exp) || 0) / 10);
}
function parseSaveRaw(raw) {
  if (!raw) return null;
  try {
    var parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    parsed.savedAt = Number(parsed.savedAt) || 0;
    return parsed;
  } catch (e) { return null; }
}
function loadSave() {
  var primary = null, backup = null;
  try {
    primary = parseSaveRaw(localStorage.getItem(LS_KEY));
    LS_BAK_KEYS.forEach(function (k) {
      var cand = parseSaveRaw(localStorage.getItem(k));
      if (cand && (!backup || (Number(cand.rev) || 0) > (Number(backup.rev) || 0) ||
          ((Number(cand.rev) || 0) === (Number(backup.rev) || 0) && cand.savedAt > backup.savedAt))) backup = cand;
    });
  } catch (e) { storageOK = false; }
  // 以修訂號／時間最新為準：舊備份唔會自動蓋走較新主檔，
  // 想用舊備份（例如等級較高嗰份）去設定手動還原。
  var chosen = null, fromBackup = false;
  if (primary && backup) {
    var pr = Number(primary.rev) || 0, br = Number(backup.rev) || 0;
    if (br > pr || (br === pr && backup.savedAt > primary.savedAt)) { chosen = backup; fromBackup = true; }
    else chosen = primary;
  } else if (primary) chosen = primary;
  else if (backup) { chosen = backup; fromBackup = true; }
  if (chosen) {
    return { char: chosen.char ? normalizeChar(chosen.char) : null,
      settings: mergeSettings(chosen.settings), savedAt: chosen.savedAt || 0,
      rev: Number(chosen.rev) || 0, fromBackup: fromBackup };
  }
  try {
    var m1 = localStorage.getItem(LS_KEY_M1);
    if (m1) return { char: null, settings: mergeSettings(JSON.parse(m1).settings), savedAt: 0, rev: 0, fromBackup: false };
  } catch (e) { storageOK = false; }
  return { char: null, settings: mergeSettings(null), savedAt: 0, rev: 0, fromBackup: false };
}
function validChar(c) {
  return !!(c && typeof c.name === "string" && c.stats && typeof c.level === "number" && c.quest);
}
function newChar(name, robeIdx, hairIdx) {
  var weapon = makeGear("wood_sword"), armor = makeGear("cloth");
  var c = {
    name: name, robe: robeIdx, hair: hairIdx, level: 1, exp: 0, points: 0,
    stats: { str: 8, agi: 8, vit: 8, mind: 8 },
    hp: 0, shield: 0, mp: 0, silver: 50, potions: 2, potionsMp: 1,
    learnedWhirl: false, whirlLayer: 0, whirlExp: 0,
    furyManual: false, furyLayer: 0, furyExp: 0,
    skillPoints: 0, passives: { blade: 0, shield: 0, light: 0 },
    gear: [weapon, armor],
    equipped: { weapon: weapon.uid, armor: armor.uid, shoes: null },
    bounty: { activeId: null, progress: 0, completions: {} },
    exam: { attempts: 0, best: null, passed: false, challengeBest: null, challengeWins: 0 },
    quest: { stage: 0, kills: 0 },
    skills: {}, weaponProf: {}, killQi: 0, infamy: 0, pkMode: false, pkUnlocked: false,
    visited: ["city"], ch3: {}, deathLoss: 0,
    mats: {}, luck: { val: 0, failStreak: 0 }, craft: {}, craftQuest: { stage: 0, base: 0 },
    m6: { party: [], formation: "snake", order: "follow", duel: { rank: 0, wins: 0, losses: 0, streak: 0 }, ch5: 0, ch5Kills: 0, pkKills: 0 }, skillSlots: {}, m7: {}, mx15: { giftClaimed: true },
    zone: "city", x: SPAWN.x, y: SPAWN.y, facing: "up"
  };
  c = normalizeChar(c);
  var d = derived(c);
  c.hp = d.maxHp; c.shield = d.maxSh; c.mp = d.maxMp;
  return c;
}
function equippedGear(c, slot) {
  if (!c || !c.equipped || !Array.isArray(c.gear)) return null;
  var uid = c.equipped[slot];
  for (var i = 0; i < c.gear.length; i++) if (c.gear[i].uid === uid) return c.gear[i];
  return null;
}
function gearStats(c) {
  var out = { atk: 0, def: 0, hp: 0, shield: 0, mp: 0, speed: 0,
    str: 0, agi: 0, vit: 0, mind: 0, crit: 0, elem: 0 };
  MX15_SLOTS.forEach(function (slot) {
    var g = equippedGear(c, slot);
    if (!g) return;
    ["atk", "def", "hp", "shield", "mp", "speed", "crit", "elem", "str", "agi", "vit", "mind"].forEach(function (k) {
      out[k] += gearStatValue(g, k);
    });
    (g.sockets || []).forEach(function (sid) {
      if (!sid || !MAT_DEFS[sid]) return;
      out[MAT_DEFS[sid].stat] = (out[MAT_DEFS[sid].stat] || 0) + MAT_DEFS[sid].val;
    });
  });
  setStatus(c).forEach(function (st) {
    [st.count >= 2 ? st.set.bonus2 : null, st.count >= 3 ? st.set.bonus3 : null, st.count >= 5 ? st.set.bonus5 : null]
      .forEach(function (bonus) {
        if (!bonus) return;
        Object.keys(bonus).forEach(function (k) { out[k] = (out[k] || 0) + bonus[k]; });
      });
  });
  return out;
}
function currentWeaponType(c) {
  var g = equippedGear(c || char, "weapon");
  var def = g ? GEAR_DEFS[g.def] : null;
  return (def && def.wtype) || "blade";
}
function profLv(c, wt) {
  var pr = c && c.weaponProf && c.weaponProf[wt];
  return pr ? Math.max(1, Math.min(10, pr.lv || 1)) : 1;
}
function derived(c) {
  var g = gearStats(c);
  var passives = c.passives || {};
  var wt = currentWeaponType(c);
  var wdef = WEAPON_TYPES[wt] || WEAPON_TYPES.blade;
  var eff = { str: c.stats.str + g.str, agi: c.stats.agi + g.agi,
    vit: c.stats.vit + g.vit, mind: c.stats.mind + g.mind };
  var mainStat = wdef.stat === "agi" ? eff.agi : eff.str;
  var buffMult = (typeof buffs !== "undefined" && buffs && buffs.jinzhong > 0 && c === char) ? 1.4 : 1;
  var fb = (c === char && typeof formationBonus === "function") ? formationBonus(c) : {};
   var houtuoDef = (typeof buffs!== "undefined" && buffs && buffs.houtuo > 0 && c === char)? 16 + c.level * 0.5: 0;
var m7d = c.m7 || {};
var wuheOn = (typeof buffs!== "undefined" && buffs && buffs.wuhe > 0 && c === char);
var guildLv = m7d.guild? Math.max(1, Math.min(5, m7d.guild.level || 1)): 1;
var lightSpeed = (m7d.lightOn && m7d.lightTier > 0)? [0, 0.1, 0.18, 0.28][Math.min(3, m7d.lightTier)]: 0;
return {
maxHp: Math.round((80 + eff.vit * 12 + c.level * 8 + g.hp) * (1 + (passives.vital || 0) * 0.05) *
(m7d.faction === "huajing"? 1.08: 1)),
maxMp: Math.round(40 + eff.mind * 10 + g.mp),
maxSh: Math.round((30 + eff.mind * 8 + g.shield) * (1 + (passives.shield || 0) * 0.08) * buffMult * (1 + (fb.shield || 0)) *
(m7d.faction === "huajing"? 1.12: 1)),
atk: (8 + mainStat * 1.7 + c.level * 1.2 + g.atk) * wdef.dmg *
(1 + (passives.blade || 0) * 0.04) * (1 + (profLv(c, wt) - 1) * 0.015) *
(1 + Math.min(0.1, (c.killQi || 0) * 0.0004)) * (1 + (fb.atk || 0)) *
(m7d.faction === "jimo"? 1.12: 1) * (wuheOn? 1.22: 1) * (1 + (guildLv - 1) * 0.01),
def: 1 + eff.vit * 0.35 + g.def + houtuoDef + (fb.def || 0) + (passives.guard2 || 0) * 6 +
(wuheOn? 18: 0) + (guildLv - 1) * 2,
speed: (1 + g.speed + (passives.light || 0) * 0.04 + (passives.swift || 0) * 0.03) *
(1 + (fb.speed || 0)) * (1 + lightSpeed) * (wuheOn? 1.08: 1) * (1 + (guildLv - 1) * 0.005),
crit: g.crit + (passives.crit || 0) * 0.015 + (fb.crit || 0) + (m7d.faction === "jimo"? 0.04: 0),
    elemBonus: g.elem + (passives.elem || 0) * 0.03 + (fb.elem || 0), statsEff: eff,
    weaponType: wt
  };
}
function syncLegacySkills(c) {
  if (!c || !c.skills) return;
  var w = c.skills.whirl, f = c.skills.fury;
  if (w) { c.learnedWhirl = w.layer > 0; c.whirlLayer = w.layer; c.whirlExp = w.exp; }
  if (f) { c.furyManual = !!f.manual; c.furyLayer = f.layer; c.furyExp = f.exp; }
}
function skillState(id) {
  if (!char.skills) char.skills = {};
  if (!char.skills[id]) char.skills[id] = { manual: false, layer: 0, exp: 0, attempts: 0 };
  return char.skills[id];
}
function layerDamageMult(layer) { return 1 + Math.max(0, layer - 1) * 0.12; }
function formatTime(sec) {
  if (sec == null || !isFinite(sec)) return "未有";
  sec = Math.max(0, Math.round(sec));
  return Math.floor(sec / 60) + " 分 " + (sec % 60) + " 秒";
}

// ===== 第十五輪：頭飾／飾物開放 + 平衡（數據層，必須喺 loadSave 之前）=====
// 唔削現有存檔：只調未來產出（怪／懸賞／塔／幫會銀兩技能點）同消耗出口，
// 已有裝備、銀兩、技能點原封不動。頭飾偏護體／內力，飾物偏會心／五行／移速，
// 唔同武器攻擊重疊。
var MX15_SLOTS = ["weapon", "armor", "shoes", "head", "trinket"];
var MX15_SLOT_NAME = { weapon: "武器", armor: "衣甲", shoes: "鞋", head: "頭飾", trinket: "飾物" };
Object.assign(GEAR_DEFS, {
  head_cloth: { name: "布頭巾", slot: "head", icon: "巾", color: "#7a8a5a", look: "cloth", shield: 14, mp: 10, def: 1, price: 420, sell: 147, lv: 5 },
  trinket_wood: { name: "桃木牌", slot: "trinket", icon: "牌", color: "#8a5a34", crit: 0.006, elem: 0.008, speed: 0.01, mind: 1, price: 450, sell: 158, lv: 5 },
  head_douli: { name: "竹斗笠", slot: "head", icon: "笠", color: "#c9a86a", look: "douli", shield: 24, mp: 16, def: 2, price: 950, sell: 333, lv: 9 },
  trinket_bell: { name: "銅鈴", slot: "trinket", icon: "鈴", color: "#c9930a", crit: 0.009, elem: 0.012, speed: 0.012, mind: 2, price: 1000, sell: 350, lv: 9 },
  head_snow: { name: "雪貂帽", slot: "head", icon: "帽", color: "#8aa8b8", look: "fur", shield: 38, mp: 26, def: 3, price: 1700, sell: 595, lv: 13 },
  trinket_jade: { name: "平安玉佩", slot: "trinket", icon: "佩", color: "#4a9a7a", crit: 0.012, elem: 0.016, speed: 0.015, mind: 2, price: 1800, sell: 630, lv: 13 },
  head_jadezan: { name: "玉簪", slot: "head", icon: "簪", color: "#c9557a", look: "zan", shield: 55, mp: 38, def: 4, price: 2900, sell: 1015, lv: 17 },
  trinket_sachet: { name: "華清香囊", slot: "trinket", icon: "囊", color: "#d98aa8", crit: 0.015, elem: 0.021, speed: 0.018, mind: 3, price: 3000, sell: 1050, lv: 17 },
  head_river: { name: "渡口斗笠", slot: "head", icon: "渡", color: "#2e6e8a", look: "douli", shield: 75, mp: 52, def: 6, price: 5200, sell: 1820, lv: 22 },
  trinket_river: { name: "河神牌", slot: "trinket", icon: "河", color: "#3a7ca5", crit: 0.018, elem: 0.026, speed: 0.02, mind: 3, price: 5400, sell: 1890, lv: 22 },
  head_qin: { name: "秦陵冠", slot: "head", icon: "秦", color: "#6e4a2f", look: "crown", shield: 100, mp: 68, def: 8, price: 9800, sell: 3430, lv: 30 },
  trinket_qin: { name: "守陵兵符", slot: "trinket", icon: "符", color: "#5a6e7a", crit: 0.021, elem: 0.031, speed: 0.022, mind: 4, price: 10200, sell: 3570, lv: 30 },
  head_longmen: { name: "龍門額飾", slot: "head", icon: "龍", color: "#8c2b21", look: "band", shield: 128, mp: 88, def: 11, price: 18500, sell: 6475, lv: 38 },
  trinket_longmen: { name: "鯉紋佩", slot: "trinket", icon: "鯉", color: "#a35f1f", crit: 0.024, elem: 0.037, speed: 0.025, mind: 5, price: 19200, sell: 6720, lv: 38 },
  head_kaifeng: { name: "開封幞頭", slot: "head", icon: "汴", color: "#31556e", look: "futou", shield: 152, mp: 104, def: 13, price: 30000, sell: 10500, lv: 42 },
  trinket_kaifeng: { name: "府印佩", slot: "trinket", icon: "印", color: "#3a6e8a", crit: 0.027, elem: 0.041, speed: 0.028, mind: 5, price: 31000, sell: 10850, lv: 42 },
  head_taishan: { name: "泰山冠", slot: "head", icon: "泰", color: "#5a6e4a", look: "crown", shield: 188, mp: 128, def: 16, price: 47000, sell: 16450, lv: 50 },
  trinket_taishan: { name: "封禪玉牌", slot: "trinket", icon: "禪", color: "#4a7a5a", crit: 0.03, elem: 0.046, speed: 0.03, mind: 6, price: 49000, sell: 17150, lv: 50 },
  head_bohai: { name: "渤海冠", slot: "head", icon: "渤", color: "#2e6e8a", look: "crown", shield: 228, mp: 156, def: 20, price: 72000, sell: 25200, lv: 57 },
  trinket_bohai: { name: "潮生珠", slot: "trinket", icon: "珠", color: "#2e7d8a", crit: 0.032, elem: 0.05, speed: 0.034, mind: 7, price: 75000, sell: 26250, lv: 57 }
});
// 現有套裝加頭飾／飾物件，2／3／5 件加成
(function mx15Sets() {
  var extra = {
    lanzhou: [["head_cloth", "trinket_wood"], { shield: 25, mp: 20 }, "5 件：護體 +25、內力 +20"],
    yumen: [["head_douli", "trinket_bell"], { speed: 0.03, crit: 0.015 }, "5 件：移速 +3%、會心 +1.5%"],
    huaqing: [["head_jadezan", "trinket_sachet"], { mp: 70, elem: 0.04 }, "5 件：內力 +70、五行攻擊 +4%"],
    river: [["head_river", "trinket_river"], { shield: 90, hp: 180 }, "5 件：護體 +90、生命 +180"],
    qin: [["head_qin", "trinket_qin"], { def: 14, crit: 0.03 }, "5 件：防禦 +14、會心 +3%"],
    longmen: [["head_longmen", "trinket_longmen"], { elem: 0.06, speed: 0.04 }, "5 件：五行攻擊 +6%、移速 +4%"],
    kaifeng: [["head_kaifeng", "trinket_kaifeng"], { hp: 420, shield: 160 }, "5 件：生命 +420、護體 +160"],
    taishan: [["head_taishan", "trinket_taishan"], { mp: 220, elem: 0.07 }, "5 件：內力 +220、五行攻擊 +7%"],
    bohai: [["head_bohai", "trinket_bohai"], { crit: 0.05, def: 24, speed: 0.04 }, "5 件：會心 +5%、防禦 +24、移速 +4%"]
  };
  SET_DEFS.forEach(function (set) {
    var e = extra[set.id];
    if (!e) return;
    e[0].forEach(function (pid) { if (set.pieces.indexOf(pid) < 0) set.pieces.push(pid); });
    set.bonus5 = e[1]; set.desc5 = e[2];
  });
})();
// 組合石支援頭飾／飾物槽
(function mx15Stones() {
  function addSlots(id, slots) {
    var m = MAT_DEFS[id];
    if (!m || !m.slots) return;
    slots.forEach(function (sl) { if (m.slots.indexOf(sl) < 0) m.slots.push(sl); });
  }
  ["st_def", "st_mp", "st_vit", "st_mind", "st_def2"].forEach(function (id) { addSlots(id, ["head", "trinket"]); });
  ["st_sh", "st_sh2"].forEach(function (id) { addSlots(id, ["head"]); });
  ["st_crit", "st_elem", "st_crit2", "st_elem2"].forEach(function (id) { addSlots(id, ["trinket"]); });
})();
// 商店貨架加頭飾／飾物
(function mx15Shops() {
  function addGear(shop, ids) {
    if (!shop || !Array.isArray(shop.gear)) return;
    ids.forEach(function (id) { if (shop.gear.indexOf(id) < 0) shop.gear.push(id); });
  }
  addGear(LANZHOU_SHOP, ["head_cloth", "trinket_wood"]);
  var byZone = {
    yumen: ["head_douli", "trinket_bell"], mingsha: ["head_douli", "trinket_jade"],
    taer: ["head_snow", "trinket_jade"], huaqing: ["head_jadezan", "trinket_sachet"],
    zhengzhou: ["head_river", "trinket_river"], huanghe: ["head_river", "trinket_river"],
    qinling: ["head_qin", "trinket_qin"], longmen: ["head_longmen", "trinket_longmen"],
    mogao: ["head_longmen", "trinket_longmen"], shaolin: ["head_kaifeng", "trinket_kaifeng"],
    kaifeng: ["head_kaifeng", "trinket_kaifeng"], taishan: ["head_taishan", "trinket_taishan"],
    baima: ["head_taishan", "trinket_taishan"], nandaihe: ["head_bohai", "trinket_bohai"]
  };
  Object.keys(byZone).forEach(function (z) {
    if (MAP_DEFS[z] && MAP_DEFS[z].shop) addGear(MAP_DEFS[z].shop, byZone[z]);
  });
})();
function mx15GearForLevel(slot, lv) {
  var best = null;
  Object.keys(GEAR_DEFS).forEach(function (id) {
    var d = GEAR_DEFS[id];
    if (d.slot === slot && (d.lv || 1) <= lv && (!best || d.lv > GEAR_DEFS[best].lv)) best = id;
  });
  return best;
}
function mx15GiveGear(c, defId, qUp) {
  if (!c || !GEAR_DEFS[defId]) return null;
  if (c.gear.some(function (g) { return g.def === defId; })) return null;
  var g = makeGear(defId, gearBaseQuality(GEAR_DEFS[defId]) + (qUp || 0));
  c.gear.push(g);
  return g;
}
// ---- 平衡：六武器（傷害／攻速微調，射程不變）----
WEAPON_TYPES.sword.cd = 0.88;
WEAPON_TYPES.spear.dmg = 1.02;
WEAPON_TYPES.fist.cd = 0.72; WEAPON_TYPES.fist.dmg = 0.84;
WEAPON_TYPES.bow.cd = 1.08; WEAPON_TYPES.bow.dmg = 1.02;
WEAPON_TYPES.dart.dmg = 0.84;
// ---- 平衡：懸賞後期產出下調（Lv.20–33 銀 ×0.75／技能 ×0.6；Lv.34+ 銀 ×0.55／技能 ×0.4）----
BOUNTY_DEFS.forEach(function (b) {
  var lv = parseInt((String(b.lv).match(/\d+/) || ["1"])[0], 10);
  if (lv >= 34) { b.silver = Math.round(b.silver * 0.55 / 10) * 10; b.skill = Math.round(b.skill * 0.4); }
  else if (lv >= 20) { b.silver = Math.round(b.silver * 0.75 / 10) * 10; b.skill = Math.round(b.skill * 0.6); }
});
// ---- 平衡：後期頭目少血厚、多威脅（Lv.42+ 頭目生命 ×0.9、攻擊 ×1.05）----
Object.keys(MONSTER_TYPES).forEach(function (id) {
  var m = MONSTER_TYPES[id];
  if (m.boss && (m.lv || 0) >= 42) { m.hp = Math.round(m.hp * 0.9); m.atk = Math.round(m.atk * 1.05); }
});
// ---- 平衡：強化／組合成功率同費用（+10 唔太易唔太難，後段費用做銀兩出口）----
ENH_RATES = [100, 95, 90, 85, 75, 65, 55, 45, 35, 25];
COMBINE_RATES = [92, 78, 65];
enhSilverCost = function (plus) {
  return Math.round((60 * Math.pow(plus + 1, 1.85) + (plus >= 7 ? (plus - 6) * 2500 : 0)) / 10) * 10;
};
// NPC 對話按進度／境界／幫會變化（一句貼身提示，唔改任務流程）
function mx15NpcContextLine() {
  if (!char) return "";
  var m7s = char.m7 || {};
  if (m7s.guild && m7s.guild.name)
    return "聽講你係「" + m7s.guild.name + "」幫主，江湖上有人提你個名啦。";
  if (m7s.faction === "jimo") return "你身上嗰陣極魔氣……隔三丈都感覺到，唔好喺城入面嚇親街坊。";
  if (m7s.faction === "huajing") return "化境之身，氣度果然唔同。開封化境台嗰邊成日有人提起你。";
  if (char.level >= 50) return "Lv." + char.level + " 嘅高手都嚟幫襯，小店蓬蓽生輝。";
  if (char.level >= 30) return "你而家 Lv." + char.level + "，中原一帶應該冇乜人敢惹你。";
  if (char.quest && char.quest.stage >= 20) return "西行條路俾你打通咗，商隊而家安全好多，多謝你。";
  if (char.infamy >= 60) return "紅名客官……官府貼咗你張告示，洗咗名先好周圍行。";
  return "";
}

// 升級曲線：中期起放緩（Lv.20 約 +15%、Lv.40 約 +36%），唔跌級、唔扣已有經驗
function expNeed(level) { return Math.round(60 + level * 30 + Math.max(0, level - 20) * (level - 20) * 6 +
  Math.max(0, level - 12) * Math.max(0, level - 12) * 1.6 + Math.max(0, level - 35) * Math.max(0, level - 35) * 3); }

var loaded = loadSave();
var settings = loaded.settings;
var char = loaded.char;
var zone = char && MAP_DEFS[char.zone] ? char.zone : "city";
var player = {
  x: char ? char.x : SPAWN.x, y: char ? char.y : SPAWN.y,
  facing: char && char.facing ? char.facing : "up",
  phase: 0, moving: false, running: false
};
var cam = { x: 0, y: 0, snapped: false };
var npcs = makeNpcs();
// 舊存檔若卡喺攤檔／建築入面（例如演武出場舊點），一開頁就推返出嚟，進度唔郁
if (char && unstuckPlayer()) { char.x = Math.round(player.x); char.y = Math.round(player.y); }
var particles = [], floaters = [], effects = [];
var keys = new Set();
var joy = null;
var screen = "title";
var panelOpen = false, panelTab = "char";
var skillPage = 1;
var chatOpen = false, chatLog = [];
var nearNpc = null;
var lastSave = 0;
var lastSaveKey = "";
var lastKnownSavedAt = loaded.savedAt || 0;
var lastKnownRev = loaded.rev || 0;
var saveRecoveredFromBackup = !!loaded.fromBackup;
var saveFailWarned = false;
var wakeLock = null;
var createOpen = false, deleteOpen = false, createWarned = false, importOpen = false;
var selRobe = 0, selHair = 0;
var dlgOpen = false;
var dead = false, sitting = false;
var target = null, autoAtk = false;
var atkCd = 0, whirlCd = 0, furyCd = 0, potionCd = 0, portalCd = 0;
var examState = null, wildMonsters = null, npcTalkCounts = {}, worldChatT = 38;
var zoneMonsters = {}, zoneNpcsCache = {}, projectiles = [], skillCd = {}, buffs = {};
var chaseBlockedT = 0, chaseDetourT = 0, chaseDetourSide = 1, lastChasePos = null;
var moonClock = 0, moonNight = false, deathInfo = null;
var combo = 0, comboTimer = 0, atkAnim = 0, atkAngle = 0;
var hurtFlash = 0, noDamageT = 99, sitFxT = 0;
var lastView = { scale: 1 };

function makeMonsters() {
  var list = [], id = 0;
  function freePos(x, y) { // 出生點唔入河／池／建築：撞就向東推到空位
    var n = 0;
    while (collides(x, y, 14, "wild") && n < 14) { x += 36; n++; }
    return [x, y];
  }
  var clusters = [[600, 430, 4], [1960, 450, 4], [720, 1260, 3], [1980, 1220, 4], [1160, 1190, 3]]; // 東岸怪群避開河道
  clusters.forEach(function (cl) {
    for (var i = 0; i < cl[2]; i++) {
      var ang = i * 2.4 + cl[0] * 0.01, rad = 72 + (i % 3) * 60;
      var fp = freePos(cl[0] + Math.cos(ang) * rad, cl[1] + Math.sin(ang) * rad * 0.72);
      list.push(monster(id++, "small", fp[0], fp[1]));
    }
  });
  [[950, 700], [1300, 700], [420, 1460], [1980, 1460], [1160, 1440]].forEach(function (pos) {
    var fp = freePos(pos[0], pos[1]);
    list.push(monster(id++, "big", fp[0], fp[1]));
  });
  // 野狼嶺：東南邊 Lv.8-12 區，狼快而主動，出生點拉闊唔成群塞滿
  [[1920, 1030], [2080, 1160], [2230, 1020], [1880, 1400], [2060, 1480], [2230, 1340]].forEach(function (pos) {
    var fp = freePos(pos[0], pos[1]);
    list.push(monster(id++, "wolf", fp[0], fp[1]));
  });
  return list;
}
function monster(id, type, x, y, opts) {
  opts = opts || {};
  var base = MONSTER_TYPES[type] || MONSTER_TYPES.small;
  var big = !!base.big || !!opts.big;
  var hp = opts.hp || base.hp;
  return {
    id: id, type: type, big: big, color: opts.color || base.color || null,
    name: opts.name || base.name, lv: opts.lv || base.lv, robe: opts.robe || base.robe || null,
    element: opts.element || base.element || null,
    behavior: opts.behavior || base.behavior || "melee",
    humanoid: !!base.humanoid, boss: !!base.boss,
    x: x, y: y, homeX: x, homeY: y, tx: x, ty: y,
    hp: hp, maxHp: hp, atk: opts.atk || base.atk,
    exp: opts.exp != null ? opts.exp : base.exp,
    silverMin: opts.silverMin || base.silverMin, silverMax: opts.silverMax || base.silverMax,
    aggroRange: opts.aggroRange || base.aggroRange, speed: opts.speed || base.speed,
    trait: opts.trait || base.trait || null, elite: !!opts.elite,
    patrol: opts.patrol || null, guardX: opts.guardX, guardY: opts.guardY,
    skillPts: opts.skillPts || base.skill || 1,
    restore: opts.restore || 0, arena: !!opts.arena, stun: 0, slow: 0, dots: [],
    aggro: !!opts.aggro, dead: false, respawn: 0, atkCd: 0, flash: 0,
    chargeT: 0, chargeState: 0, castT: 0,
    phase: id * 1.3, moving: false, facing: "down", wait: id * 0.4, isTarget: false
  };
}
function makeZoneMonsters(z) {
  if (z === "wild") return makeMonsters();
  var def = MAP_DEFS[z];
  if (!def || !def.spawns) return [];
  var spawns = (def.dayNight && moonNight && def.nightSpawns) ? def.nightSpawns : def.spawns;
  return spawns.map(function (sp, i) { return monster(i, sp[0], sp[1], sp[2], sp[3] || {}); });
}
function monstersForZone(z) {
  if (!zoneMonsters[z]) zoneMonsters[z] = makeZoneMonsters(z);
  return zoneMonsters[z];
}
var monsters = monstersForZone(zone);

function $(id) { return document.getElementById(id); }
var els = {
  rotate: $("rotate"), title: $("title"), game: $("game"), cv: $("cv"),
  joyZone: $("joyZone"), joyBase: $("joyBase"), joyKnob: $("joyKnob"),
  cluster: $("cluster"), talkBtn: $("talkBtn"), chatBox: $("chatBox"), chatBtn: $("chatBtn"),
  toast: $("toast"), panel: $("panel"), pageBtn: $("pageBtn"), titleHint: $("titleHint"),
  fsBtn: $("fsBtn"), tracker: $("tracker"), targetFrame: $("targetFrame"),
  dialogue: $("dialogue"), createOverlay: $("createOverlay"), deleteOverlay: $("deleteOverlay"),
  importOverlay: $("importOverlay"),
  deathOverlay: $("deathOverlay"), examResult: $("examResult")
};

function adoptStoredSave(stored) {
  char = stored.char ? normalizeChar(stored.char) : null;
  lastKnownSavedAt = stored.savedAt || lastKnownSavedAt;
  lastKnownRev = Math.max(lastKnownRev, Number(stored.rev) || 0);
  saveRecoveredFromBackup = false;
  if (char) {
    zone = MAP_DEFS[char.zone] ? char.zone : "city";
    player.x = char.x; player.y = char.y; player.facing = char.facing || "up";
    examState = null; target = null; autoAtk = false; sitting = false; dead = false;
    monsters = monstersForZone(zone);
    unstuckPlayer();
  }
  if (screen === "game" && char) renderAll();
  if (!char && screen === "game") { screen = "title"; layout(); }
  renderTitle();
  updateSaveStatus();
}
function persist(force) {
  if (char) {
    char.x = Math.round(player.x); char.y = Math.round(player.y);
    // 演武中途關頁：下次返蘭州城，唔會卡喺考試入面
    if (zone === "arena") { char.zone = "city"; char.x = ARENA_EXIT.x; char.y = ARENA_EXIT.y; }
    else char.zone = zone;
    char.facing = player.facing;
    char.hp = Math.round(char.hp * 10) / 10;
    char.shield = Math.round(char.shield * 10) / 10;
    char.mp = Math.round(char.mp * 10) / 10;
  }
  // 防舊進度覆寫：另一個分頁／舊檔已經存咗更新、更前嘅進度，
  // 呢個舊 session 唔准用低等級蓋走佢，改為載入嗰份新存檔。
  if (!force) {
    try {
      var stored = parseSaveRaw(localStorage.getItem(LS_KEY));
      LS_BAK_KEYS.forEach(function (k) {
        var cand = parseSaveRaw(localStorage.getItem(k));
        if (cand && (!stored || (Number(cand.rev) || 0) > (Number(stored.rev) || 0) ||
            ((Number(cand.rev) || 0) === (Number(stored.rev) || 0) && cand.savedAt > stored.savedAt))) stored = cand;
      });
      if (stored &&
          (stored.savedAt > lastKnownSavedAt + 500 || (Number(stored.rev) || 0) > lastKnownRev)) {
        adoptStoredSave(stored);
        showToast(char ? "偵測到更新嘅存檔（" + char.name + " Lv." + char.level + "），已載入，冇俾舊進度覆寫"
                       : "偵測到更新嘅存檔狀態，已同步，冇俾舊進度覆寫", 4600);
        pushChat("[存檔] 已載入更新嘅存檔" + (char ? "：" + char.name + " Lv." + char.level : "") + "。舊分頁唔會再蓋走新進度。");
        lastSave = Date.now();
        return false;
      }
    } catch (e) { /* 讀唔到就照寫，下面驗證會處理 */ }
  }
  var savedAt = Date.now();
  var rev = lastKnownRev + 1;
  var payload = JSON.stringify({ v: 6, rev: rev, char: char, settings: settings, savedAt: savedAt });
  try {
    if (force) {
      // 創角／刪角／匯入／還原係玩家明確決定：備份同步換成新狀態，唔會復活舊角色
      LS_BAK_KEYS.forEach(function (k) { localStorage.removeItem(k); });
      if (char) localStorage.setItem(LS_KEY_BAK, payload);
    } else {
      // 三槽輪替：進度有變或者備份太舊先輪替，備份唔會全部變成同一秒嘅副本
      var prevRaw = localStorage.getItem(LS_KEY);
      var prev = parseSaveRaw(prevRaw);
      var bak1 = parseSaveRaw(localStorage.getItem(LS_KEY_BAK));
      if (prev && prev.char && (!bak1 || saveProgressScore(prev.char) !== saveProgressScore(char) ||
          savedAt - (bak1.savedAt || 0) > 30000)) {
        var bak2Raw = localStorage.getItem(LS_BAK_KEYS[1]);
        if (bak2Raw) localStorage.setItem(LS_BAK_KEYS[2], bak2Raw);
        var bak1Raw = localStorage.getItem(LS_BAK_KEYS[0]);
        if (bak1Raw) localStorage.setItem(LS_BAK_KEYS[1], bak1Raw);
        localStorage.setItem(LS_KEY_BAK, prevRaw);
      }
    }
    localStorage.setItem(LS_KEY, payload);
    var check = parseSaveRaw(localStorage.getItem(LS_KEY));
    if (!check || check.savedAt !== savedAt ||
        (char && (!check.char || check.char.level !== char.level))) {
      throw new Error("save verify failed");
    }
    storageOK = true;
    lastKnownSavedAt = savedAt;
    lastKnownRev = rev;
  } catch (e) {
    storageOK = false;
    if (!saveFailWarned) {
      saveFailWarned = true;
      try {
        showToast("存檔失敗！呢個瀏覽器／檔案位置唔俾寫入。去選單 → 設定 → 匯出存檔碼備份", 6000);
        pushChat("[存檔] 寫入失敗，進度未存到。請去選單 → 設定匯出存檔碼，或者換返原本個檔案位置開。");
      } catch (e2) { /* toast 未就緒 */ }
    }
  }
  lastSave = Date.now();
  updateSaveStatus();
  return storageOK;
}
function saveTimeText(ts) {
  if (!ts) return "未存過";
  var d = new Date(ts);
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
}
function renderBackupList() {
  var box = document.getElementById("backupList");
  if (!box) return;
  var rows = [];
  try {
    var slots = [["主存檔", LS_KEY], ["備份一", LS_BAK_KEYS[0]], ["備份二", LS_BAK_KEYS[1]], ["備份三", LS_BAK_KEYS[2]]];
    slots.forEach(function (slot) {
      var data = parseSaveRaw(localStorage.getItem(slot[1]));
      if (data && data.char) {
        rows.push('<div class="row"><div><div class="lab">' + slot[0] + " · " +
          escapeHtml(data.char.name) + " Lv." + data.char.level + '</div>' +
          '<div class="desc">存檔 ' + saveTimeText(data.savedAt) + " · 修訂 #" + (Number(data.rev) || 0) + "</div></div>" +
          '<button class="useBtn" type="button" data-restore-slot="' + slot[1] + '">還原</button></div>');
      }
    });
  } catch (e) { /* 讀唔到備份就唔顯示 */ }
  box.innerHTML = rows.length ? rows.join("") : '<div class="desc">未有備份存檔</div>';
}
function updateSaveStatus() {
  var el = document.getElementById("saveStatus");
  if (!el) return;
  el.textContent = storageOK
    ? "上次存檔 " + saveTimeText(lastKnownSavedAt) + (char ? " · " + char.name + " Lv." + char.level : "") +
      " · 修訂 #" + lastKnownRev + " · 主存檔＋三槽輪替備份，舊進度唔會覆寫新進度"
    : "存檔寫入失敗！進度未保留，請匯出存檔碼備份";
  renderBackupList();
}

var toastTimer = 0;
function showToast(msg, ms) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  els.toast.style.animation = "none";
  void els.toast.offsetWidth;
  els.toast.style.animation = "";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { els.toast.classList.add("hidden"); }, ms || 2100);
}
function pushChat(msg) {
  chatLog.push(msg);
  if (chatLog.length > 30) chatLog.shift();
  renderChat();
}
function renderChat() {
  var last = chatLog.length ? chatLog[chatLog.length - 1] : "[系統] 歡迎來到蘭州。";
  els.chatBtn.textContent = last + (chatOpen ? " ▾" : " ▸");
  els.chatBox.innerHTML = chatLog.slice(-6).map(function (m) {
    return "<div>" + escapeHtml(m) + "</div>";
  }).join("") + '<div class="dim">發言功能之後開放</div>';
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

// ---------- sound (simple WebAudio bleeps, mutable) ----------
var audioCtx = null;
function ensureAudio() {
  if (!settings.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (e) { /* no audio */ }
}
function beep(freq, dur, type, gain, slideTo, delay) {
  if (!settings.sound || !audioCtx) return;
  try {
    var t = audioCtx.currentTime + (delay || 0);
    var o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(gain || 0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { /* ignore */ }
}
function sfx(name) {
  if (!settings.sound) return;
  ensureAudio();
  if (name === "swing") beep(620, 0.12, "triangle", 0.035, 180);
  else if (name === "hit") beep(190, 0.1, "square", 0.04, 90);
  else if (name === "hurt") beep(140, 0.16, "sawtooth", 0.045, 70);
  else if (name === "coin") { beep(1180, 0.09, "sine", 0.045); beep(1560, 0.14, "sine", 0.04, null, 0.07); }
  else if (name === "whirl") beep(300, 0.34, "triangle", 0.06, 980);
  else if (name === "level") [523, 659, 784, 1046].forEach(function (f, i) { beep(f, 0.22, "triangle", 0.055, null, i * 0.11); });
  else if (name === "quest") { beep(784, 0.16, "triangle", 0.05); beep(1046, 0.24, "triangle", 0.05, null, 0.13); }
  else if (name === "click") beep(840, 0.06, "sine", 0.03);
  else if (name === "sit") beep(392, 0.3, "sine", 0.04, 523);
  else if (name === "die") beep(320, 0.7, "triangle", 0.06, 60);
  else if (name === "fury") { beep(180, 0.42, "sawtooth", 0.055, 720); beep(90, 0.3, "square", 0.05, 45, 0.18); }
  else if (name === "stun") { beep(980, 0.12, "sine", 0.045, 620); beep(1240, 0.16, "sine", 0.04, 760, 0.1); }
  else if (name === "craftOk") { beep(220, 0.12, "square", 0.05, 140); [784, 1046, 1318].forEach(function (f, i) { beep(f, 0.2, "triangle", 0.05, null, 0.1 + i * 0.09); }); }
  else if (name === "craftFail") { beep(160, 0.22, "square", 0.05, 70); beep(90, 0.3, "sawtooth", 0.04, 50, 0.08); }
  else if (name === "stoneBreak") { beep(1500, 0.08, "square", 0.04, 500); beep(1100, 0.1, "square", 0.035, 350, 0.06); beep(700, 0.16, "triangle", 0.04, 200, 0.12); }
  else if (name === "wash") { beep(660, 0.25, "sine", 0.045, 990); beep(990, 0.3, "sine", 0.04, 1320, 0.12); }
  else if (name === "hammer") { beep(300, 0.09, "square", 0.045, 180); beep(180, 0.12, "triangle", 0.04, 120, 0.05); }
  else if (name === "gong") { beep(196, 0.8, "triangle", 0.075, 185); beep(392, 0.55, "sine", 0.035, 370, 0.03); }
}
document.addEventListener("pointerdown", ensureAudio);

// ---------- layout / orientation (M1) ----------
function viewSize() {
  var vv = window.visualViewport;
  return { w: vv ? vv.width : window.innerWidth, h: vv ? vv.height : window.innerHeight };
}
function isLandscape() {
  var v = viewSize();
  return v.w / Math.max(1, v.h) >= 1.18;
}
function layout() {
  var v = viewSize();
  var ui = (typeof settings !== "undefined" && settings) ? clampUiScale(settings.uiScale) : 0.75;
  var u = Math.max(0.6, Math.min(1.5, Math.min(v.w / 844, v.h / 390))) * ui;
  document.documentElement.style.setProperty("--u", u);
  document.documentElement.style.setProperty("--appH", v.h + "px");
  var land = isLandscape();
  els.rotate.classList.toggle("hidden", land);
  els.title.classList.toggle("hidden", !land || screen !== "title");
  if (land && screen === "title") maybeStartTitleIntro();
  else pauseTitleVideos();
  els.game.classList.toggle("hidden", !land || screen !== "game");
  els.createOverlay.classList.toggle("hidden", !land || !createOpen);
  els.deleteOverlay.classList.toggle("hidden", !land || !deleteOpen);
  els.importOverlay.classList.toggle("hidden", !land || !importOpen);
  els.deathOverlay.classList.toggle("hidden", !land || !dead || screen !== "game");
  els.examResult.classList.toggle("hidden", !land || !(examState && examState.finished) || screen !== "game");
  if (!land && joy) endJoy();
  updateFsBtn();
}
window.addEventListener("resize", layout);
window.addEventListener("orientationchange", function () { setTimeout(layout, 60); });
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", layout);
  window.visualViewport.addEventListener("scroll", layout);
}
document.addEventListener("touchmove", function (e) {
  if (e.target && e.target.closest &&
      e.target.closest("#panel, #dialogue, #craftOverlay, .overlay, #chatBox")) return;
  e.preventDefault();
}, { passive: false });
document.addEventListener("gesturestart", function (e) { e.preventDefault(); });
document.addEventListener("dblclick", function (e) {
  if (e.target && e.target.closest && e.target.closest("textarea, input")) return;
  e.preventDefault();
});
document.addEventListener("contextmenu", function (e) {
  // 存檔碼框要出長按選單（複製／貼上／全選），其他地方照舊擋
  if (e.target && e.target.closest && e.target.closest("textarea, input")) return;
  e.preventDefault();
});

function requestWakeLock() {
  try {
    if (navigator.wakeLock && navigator.wakeLock.request) {
      navigator.wakeLock.request("screen").then(function (lock) { wakeLock = lock; }).catch(function () {});
    }
  } catch (e) { /* optional */ }
}
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "hidden") persist();
  else if (screen === "game") requestWakeLock();
});
window.addEventListener("pagehide", function () { persist(); });
window.addEventListener("beforeunload", function () { persist(); });
document.addEventListener("freeze", function () { persist(); });
window.addEventListener("storage", function (e) {
  if (e.key !== LS_KEY && LS_BAK_KEYS.indexOf(e.key) < 0) return;
  var stored = parseSaveRaw(e.newValue);
  if (stored && (stored.savedAt > lastKnownSavedAt + 500 || (Number(stored.rev) || 0) > lastKnownRev)) {
    adoptStoredSave(stored);
    showToast(char ? "已同步最新存檔（" + char.name + " Lv." + char.level + "）" : "已同步最新存檔狀態", 3600);
  }
});

// ---------- fullscreen (M1, proven on device via single file) ----------
var fsPending = false, fsTitleTried = false;
function isFullscreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
function updateFsBtn() {
  var fs = isFullscreen();
  document.body.classList.toggle("fs", fs);
  els.fsBtn.classList.toggle("hidden", fs || panelOpen || createOpen || deleteOpen || importOpen || !isLandscape() ||
    (screen === "title" && els.title.classList.contains("gate")));
}
function lockLandscape() {
  try {
    if (screen.orientation && screen.orientation.lock) {
      var lp = screen.orientation.lock("landscape");
      if (lp && lp.catch) lp.catch(function () {});
    }
  } catch (e) { /* already rotated by hand */ }
}
function fsBlockedToast() {
  var inFrame = false;
  try { inFrame = window.self !== window.top; } catch (e) { inFrame = true; }
  showToast(inFrame
    ? "全屏俾外層頁面擋住咗。下載單檔 HTML 用 Chrome 開，就會真全屏。"
    : "呢個瀏覽器擋住咗全屏。試吓用 Chrome 開，或者加入主畫面再開。", 4600);
}
function goFullscreen() {
  if (isFullscreen()) { lockLandscape(); updateFsBtn(); return Promise.resolve(true); }
  if (fsPending) return Promise.resolve(false);
  var el = document.documentElement, attempts = [];
  if (el.requestFullscreen) {
    attempts.push(function () { return el.requestFullscreen({ navigationUI: "hide" }); });
    attempts.push(function () { return el.requestFullscreen(); });
  }
  if (el.webkitRequestFullscreen) attempts.push(function () { return el.webkitRequestFullscreen(); });
  if (!attempts.length) { fsBlockedToast(); updateFsBtn(); return Promise.resolve(false); }
  fsPending = true;
  var chain = Promise.reject(new Error("start"));
  attempts.forEach(function (attempt) {
    chain = chain.catch(function () {
      var p;
      try { p = attempt(); } catch (e) { return Promise.reject(e); }
      var settled = (p && p.then) ? p : Promise.resolve();
      return settled.then(function () {
        return new Promise(function (resolve) { setTimeout(resolve, 200); });
      }).then(function () { if (!isFullscreen()) throw new Error("not granted"); });
    });
  });
  return chain.then(function () {
    fsPending = false; lockLandscape(); updateFsBtn(); layout(); return true;
  }).catch(function () {
    fsPending = false; updateFsBtn(); fsBlockedToast(); return false;
  });
}
document.addEventListener("fullscreenchange", function () { updateFsBtn(); layout(); });
document.addEventListener("webkitfullscreenchange", function () { updateFsBtn(); layout(); });
els.fsBtn.addEventListener("click", function () { goFullscreen(); });
els.title.addEventListener("pointerdown", function (e) {
  if (els.title.classList.contains("gate")) return;
  if (fsTitleTried || isFullscreen()) return;
  if (e.target && e.target.closest && e.target.closest("button")) return;
  fsTitleTried = true;
  goFullscreen();
});

// ---------- title / creation / delete ----------
function renderTitle() {
  var has = !!char;
  $("continueBtn").classList.toggle("hidden", !has);
  $("deleteCharBtn").classList.toggle("hidden", !has);
  $("newCharBtn").classList.toggle("sub", has);
  var info = $("titleCharInfo");
  info.classList.toggle("hidden", !has);
  if (has) info.textContent = char.name + " · Lv." + char.level + " · " +
    (MAP_DEFS[char.zone] ? MAP_DEFS[char.zone].name : "蘭州城") +
    (char.furyLayer > 0 ? " · 怒劈華山 " + char.furyLayer + " 層" : char.furyManual ? " · 怒劈華山 0 層" : "") +
    (lastKnownSavedAt ? " · 存檔 " + saveTimeText(lastKnownSavedAt) : "");
}

// ---------- 影片首頁（batch3b-10）：開場→待機循環，只顯示進入遊戲，撳入先出選單 ----------
// 撳畫面其他位置唔會跳過／入遊戲；設定關動畫直接去待機循環+按鈕頁；
// 減少動態就靜態尾格圖+按鈕頁；影片載入失敗 fallback 尾格圖，唔黑屏。
var TITLE_INTRO_SRC = (titleIntroVideo() && titleIntroVideo().getAttribute("src")) || "assets/title-intro.mp4?v=2026.12.16-batch3b-12";
var TITLE_IDLE_SRC = "assets/title-idle.mp4?v=2026.12.16-batch3b-12";
var titlePhase = "pending"; // pending | gate | menu
var titleVideoMode = "none"; // none | intro | idle | poster
var titlePosterOnly = false, titleIdleFailed = false, titleIntroTimer = 0;
function titleIntroVideo() { return $("titleIntroVideo"); }
function titleIdleVideo() { return $("titleIdleVideo"); }
function setTitleLoad(text, show) {
  var box = $("titleLoad"), label = $("titleLoadText");
  if (label && text) label.textContent = text;
  if (box) box.classList.toggle("off", !show);
}
function finishMxBoot() {
  window.__mxBootReady = true;
  if (window.__mxBootTimer) { clearTimeout(window.__mxBootTimer); window.__mxBootTimer = 0; }
  var boot = $("mxBoot");
  if (!boot) return;
  boot.classList.add("mxBootDone");
  setTimeout(function () { boot.style.display = "none"; }, 360);
}
(function syncTitlePoster() {
  var bootImg = document.querySelector("#mxBoot img");
  var poster = bootImg ? bootImg.getAttribute("src") : "assets/title-poster.jpg?v=2026.12.16-batch3b-12";
  var img = $("titlePoster");
  if (img && !img.getAttribute("src") && poster) img.src = poster;
  [titleIntroVideo(), titleIdleVideo()].forEach(function (v) {
    if (v && !v.getAttribute("poster") && poster) v.setAttribute("poster", poster);
  });
})();
function setTitleGate(on) {
  els.title.classList.toggle("gate", on);
  els.title.classList.toggle("menu", !on);
  document.body.classList.toggle("mx-title-gate", on && screen === "title");
}
function normalizeTitleSrc(src) {
  // 單檔／分拆打包會將 mp4 內嵌成 data:application/octet-stream，
  // Chrome 對 <video> 唔會嗅探呢種 MIME，直接當唔支援、只顯示 poster 尾格。
  // 播之前改返 video/mp4，內嵌版同外部檔案版都播到。
  if (typeof src === "string" && src.indexOf("data:application/octet-stream") === 0) {
    return "data:video/mp4" + src.slice("data:application/octet-stream".length);
  }
  return src;
}
function ensureTitleSrc(v, src) {
  if (!v) return;
  v.preload = "auto";
  if (v.getAttribute("src")) return; // HTML 已背景載入開場片，唔好 load() 重置進度
  v.src = normalizeTitleSrc(src);
  try { v.load(); } catch (e) {}
}
function preloadTitleIdle() {
  if (titlePosterOnly || titleIdleFailed) return;
  ensureTitleSrc(titleIdleVideo(), TITLE_IDLE_SRC);
}
var titlePlayRetries = 0;
function playTitleVideo(v) {
  if (!v) return;
  v.muted = true;
  v.defaultMuted = true;
  try { v.playsInline = true; } catch (e) {}
  var p = null;
  try { p = v.play(); } catch (e) {}
  if (p && p.catch) p.catch(function () {
    // autoplay 俾擋（省電／瀏覽器政策）：尾格圖墊底，隔一陣自動再試，
    // 用戶撳畫面任何位置亦會即刻再試（見下面 pointerdown），唔使等撳入選單。
    if (screen === "title" && !titlePosterOnly) {
      setTitleLoad(v.readyState >= 2 ? "撳畫面播放動畫" : "影片背景載入中…", true);
    }
    if (titlePlayRetries < 6 && screen === "title" && !titlePosterOnly) {
      titlePlayRetries++;
      setTimeout(function () { resumeTitleVideo(); }, 900);
    }
  });
}
function pauseTitleVideos() {
  [titleIntroVideo(), titleIdleVideo()].forEach(function (v) {
    if (v && !v.paused) { try { v.pause(); } catch (e) {} }
  });
}
function showTitleIdle() {
  var intro = titleIntroVideo(), idle = titleIdleVideo();
  if (titlePosterOnly || titleIdleFailed) {
    titleVideoMode = "poster";
    if (intro) intro.classList.remove("on");
    if (idle) idle.classList.remove("on");
    pauseTitleVideos();
    setTitleLoad(titleIdleFailed ? "影片載入失敗，顯示封面" : "", !!titleIdleFailed);
    return;
  }
  titleVideoMode = "idle";
  ensureTitleSrc(idle, TITLE_IDLE_SRC);
  if (idle) {
    if (idle.readyState >= 3) idle.classList.add("on");
    else { idle.classList.remove("on"); setTitleLoad("待機畫面載入中…", true); }
    playTitleVideo(idle);
  }
  if (intro) {
    intro.classList.remove("on");
    setTimeout(function () {
      if (titleVideoMode !== "intro" && !intro.paused) { try { intro.pause(); } catch (e) {} }
    }, 600);
  }
}
function resumeTitleVideo() {
  if (titlePosterOnly || screen !== "title" || els.title.classList.contains("hidden")) return;
  if (titleVideoMode === "intro") {
    var intro = titleIntroVideo();
    if (intro && intro.ended) showTitleIdle(); else playTitleVideo(intro);
  } else if (titleVideoMode === "idle") {
    playTitleVideo(titleIdleVideo());
  }
}
function staggerTitleMenu() {
  var btns = els.title.querySelectorAll("#titleBtns .titleBtn:not(.hidden)");
  btns.forEach(function (b, i) { b.style.animationDelay = (i * 0.07) + "s"; });
}
function maybeStartTitleIntro() {
  if (screen !== "title") return;
  if (titlePhase !== "pending") { resumeTitleVideo(); return; }
  var reduce = false;
  try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  if (reduce) {
    titlePosterOnly = true;
    titlePhase = "menu";
    setTitleGate(false);
    staggerTitleMenu();
    showTitleIdle();
    return;
  }
  if (window.__mxBootEnter) {
    // 載入期間已撳「進入遊戲」：主程式一 ready 直接出選單，唔使再等開場片。
    titlePhase = "menu";
    setTitleGate(false);
    staggerTitleMenu();
    showTitleIdle();
    updateFsBtn();
    return;
  }
  if (typeof settings !== "undefined" && settings && settings.titleAnim === false) {
    titlePhase = "menu";
    setTitleGate(false);
    staggerTitleMenu();
    showTitleIdle();
    return;
  }
  titlePhase = "gate";
  setTitleGate(true);
  titleVideoMode = "intro";
  // 只預載開場片；待機循環等用戶有意撳進入遊戲（pointerdown/focus/hover）先載。
  var intro = titleIntroVideo();
  ensureTitleSrc(intro, TITLE_INTRO_SRC);
  if (intro) {
    if (intro.readyState >= 3) intro.classList.add("on");
    else { intro.classList.remove("on"); setTitleLoad("影片背景載入中…", true); }
    playTitleVideo(intro);
  }
  // 保底：開場片卡住／播唔完都轉待機循環，唔好停喺黑屏；真正播起會重計時。
  titleIntroTimer = setTimeout(function () {
    if (titleVideoMode === "intro") showTitleIdle();
  }, 25000);
}
function enterTitleMenu() {
  if (titlePhase === "menu") { resumeTitleVideo(); return; }
  titlePhase = "menu";
  if (titleIntroTimer) { clearTimeout(titleIntroTimer); titleIntroTimer = 0; }
  setTitleGate(false);
  staggerTitleMenu();
  showTitleIdle();
  updateFsBtn();
}
["pointerdown", "pointerenter", "focus"].forEach(function (ev) {
  $("titleEnterBtn").addEventListener(ev, preloadTitleIdle);
});
$("titleEnterBtn").addEventListener("click", function () {
  preloadTitleIdle();
  ensureAudio(); sfx("click");
  enterTitleMenu();
});
(function bindTitleVideos() {
  var intro = titleIntroVideo(), idle = titleIdleVideo();
  function retryOnce(v, mode, onFail) {
    // 載入出錯先用修正 MIME 嘅來源重載一次，仲失敗先跌返尾格圖
    if (v && !v.dataset.mxRetried) {
      v.dataset.mxRetried = "1";
      var src = normalizeTitleSrc(v.getAttribute("src") || "");
      if (src) {
        v.removeAttribute("src");
        v.src = src;
        try { v.load(); } catch (e) {}
        if (titleVideoMode === mode) playTitleVideo(v);
        return;
      }
    }
    onFail();
  }
  [intro, idle].forEach(function (v) {
    if (!v) return;
    var mode = v === intro ? "intro" : "idle";
    v.addEventListener("playing", function () {
      if (titleVideoMode !== mode) return;
      v.classList.add("on"); // 載到同真正播起先由 poster 淡入
      setTitleLoad("", false);
    });
    v.addEventListener("waiting", function () {
      if (titleVideoMode === mode && !v.classList.contains("on")) {
        setTitleLoad(mode === "idle" ? "待機畫面載入中…" : "影片背景載入中…", true);
      }
    });
    v.addEventListener("stalled", function () {
      if (titleVideoMode === mode && !v.classList.contains("on")) {
        setTitleLoad("影片載入較耐，封面可先進入…", true);
      }
    });
  });
  if (intro) {
    intro.addEventListener("ended", function () {
      if (titleVideoMode === "intro") showTitleIdle(); // 播完轉待機循環，仍只顯示進入遊戲
    });
    intro.addEventListener("playing", function () {
      titlePlayRetries = 0;
      // 保底計時由真正播起先計，遲起播唔會播到一半俾切走
      if (titleIntroTimer) clearTimeout(titleIntroTimer);
      var remain = (isFinite(intro.duration) ? intro.duration - intro.currentTime : 12) + 2.5;
      titleIntroTimer = setTimeout(function () {
        if (titleVideoMode === "intro") showTitleIdle();
      }, Math.max(3000, remain * 1000));
    });
    intro.addEventListener("canplay", function () {
      if (titleVideoMode === "intro" && intro.paused && !intro.ended) playTitleVideo(intro);
    });
    intro.addEventListener("error", function () {
      intro.classList.remove("on");
      if (titleVideoMode === "intro") {
        setTitleLoad("開場影片載入失敗，顯示封面", true);
        retryOnce(intro, "intro", showTitleIdle);
      }
    });
  }
  if (idle) {
    idle.addEventListener("canplay", function () {
      if (titleVideoMode === "idle" && idle.paused) playTitleVideo(idle);
    });
    idle.addEventListener("error", function () {
      retryOnce(idle, "idle", function () {
        titleIdleFailed = true;
        idle.classList.remove("on");
        setTitleLoad("影片載入失敗，顯示封面", true);
        if (titleVideoMode === "idle") showTitleIdle(); // 跌返尾格圖
      });
    });
  }
  // 撳標題畫面任何位置（唔係掣）都再試播：手勢可以解除 autoplay 限制，
  // 但唔會跳過動畫、唔會入遊戲。
  els.title.addEventListener("pointerdown", function (e) {
    if (e.target && e.target.closest && e.target.closest("button")) return;
    titlePlayRetries = 0;
    resumeTitleVideo();
  });
  window.addEventListener("pageshow", function () { resumeTitleVideo(); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") pauseTitleVideos();
    else resumeTitleVideo();
  });
})();
function buildSwatches() {
  var robeBox = $("robeSwatches"), hairBox = $("hairSwatches");
  robeBox.innerHTML = ""; hairBox.innerHTML = "";
  ROBES.forEach(function (r, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "swatch"; b.style.background = r.robe;
    b.setAttribute("aria-label", "衣袍" + r.name);
    b.setAttribute("aria-pressed", String(i === selRobe));
    b.addEventListener("click", function () { selRobe = i; buildSwatches(); sfx("click"); });
    robeBox.appendChild(b);
  });
  HAIRS.forEach(function (h, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "swatch"; b.style.background = h;
    b.setAttribute("aria-label", "髮色" + (i + 1));
    b.setAttribute("aria-pressed", String(i === selHair));
    b.addEventListener("click", function () { selHair = i; buildSwatches(); sfx("click"); });
    hairBox.appendChild(b);
  });
  $("pvAvatar").style.background =
    "linear-gradient(180deg,#f6cf9f 0 58%," + ROBES[selRobe].robe + " 60% 100%)";
  $("pvHair").style.background = HAIRS[selHair];
}
function openCreate() {
  createOpen = true; createWarned = false;
  $("createWarn").classList.add("hidden");
  $("charName").value = "";
  buildSwatches();
  layout();
}
function closeCreate() { createOpen = false; layout(); }
$("newCharBtn").addEventListener("click", function () { ensureAudio(); sfx("click"); openCreate(); });
$("createCancel").addEventListener("click", closeCreate);
$("createConfirm").addEventListener("click", function () {
  var name = $("charName").value.trim();
  var warn = $("createWarn");
  if (name.length < 2 || name.length > 8) {
    warn.textContent = "角色名要 2–8 個字。";
    warn.classList.remove("hidden");
    return;
  }
  if (char && !createWarned) {
    createWarned = true;
    warn.textContent = "會覆蓋現有角色「" + char.name + "」Lv." + char.level + "，再撳一次「踏入江湖」確認。";
    warn.classList.remove("hidden");
    return;
  }
  char = newChar(name, selRobe, selHair);
  zone = "city"; examState = null; wildMonsters = null;
  zoneMonsters = {}; projectiles = []; skillCd = {}; buffs = {};
  player.x = SPAWN.x; player.y = SPAWN.y; player.facing = "up";
  monsters = monstersForZone("wild");
  target = null; autoAtk = false; sitting = false; dead = false;
  createOpen = false;
  persist(true);
  startGame(true);
});
$("continueBtn").addEventListener("click", function () {
  if (!char) return;
  ensureAudio(); sfx("click");
  enterGameFromTitle();
});
$("deleteCharBtn").addEventListener("click", function () {
  if (!char) return;
  deleteOpen = true;
  $("deleteInfo").textContent = char.name + " · Lv." + char.level + "，刪咗就冇得返轉頭。";
  $("deleteName").value = "";
  $("deleteWarn").classList.add("hidden");
  layout();
});
$("deleteCancel").addEventListener("click", function () { deleteOpen = false; layout(); });
$("deleteConfirm").addEventListener("click", function () {
  if (!char) { deleteOpen = false; layout(); return; }
  if ($("deleteName").value.trim() !== char.name) {
    var warn = $("deleteWarn");
    warn.textContent = "角色名唔啱，刪唔到。";
    warn.classList.remove("hidden");
    return;
  }
  char = null;
  deleteOpen = false;
  persist(true);
  renderTitle();
  layout();
  showToast("角色已刪除");
});

function startGame(isNew) {
  unstuckPlayer();
  screen = "game";
  cam.snapped = false;
  closeDialogue();
  setPanel(false);
  renderAll();
  layout();
  if (saveRecoveredFromBackup && char) {
    saveRecoveredFromBackup = false;
    pushChat("[存檔] 主存檔唔完整，已由備份槽還原 " + char.name + " Lv." + char.level + "。");
    showToast("已由備份還原存檔 · Lv." + char.level, 4200);
    persist();
  }
  goFullscreen();
  requestWakeLock();
  if (isNew) {
    chatLog = [];
    pushChat("[系統] 歡迎來到蘭州城，城內係安全區，唔可以動手。跟住上面主線膠囊行就得。");
    pushChat("[系統] 開局 50 文唔使急住買嘢：跟主線打 5 隻小呆呆，里正俾 300 文，夠買第一本秘籍《旋風斬》（200 文）。之後銀兩嚟自主線、懸賞同打怪。");
  } else {
    pushChat("[系統] 歡迎返嚟，" + char.name + "。主線去到邊，睇上面膠囊就知。");
if (m7().faction)
pushChat("[系統] 你係" + factionDef().name + "之身，神技《" + factionDef().godName + "》喺技能區左上「神」格。");
    showToast(zoneDisplayName(zone), 2400);
  }
  persist();
}

// ---------- HUD / tracker / skills ----------
var hudCache = "";
function renderHud() {
  if (!char) return;
  var d = derived(char);
  var key = [char.name, char.level, zone, Math.ceil(char.hp), d.maxHp, Math.ceil(char.shield), d.maxSh,
    Math.ceil(char.mp), d.maxMp, char.exp, char.silver, char.learnedWhirl, char.whirlLayer,
    char.furyManual, char.furyLayer, char.potions, char.potionsMp, sitting, char.points,
    currentWeaponType(char), char.pkMode, Math.ceil(buffs.jinzhong || 0), Math.ceil(buffs.tuna || 0),
    moonNight, isSafeHere(), char.m7 && char.m7.faction, char.m7 && char.m7.lightOn, Math.ceil(skillCd.god || 0), Math.ceil(buffs.wuhe || 0), typeof towerState !== "undefined" && towerState ? towerState.floor : 0].join("|");
  if (key === hudCache) return;
  hudCache = key;
  $("hudName").textContent = char.name;
  $("hudLv").textContent = "Lv." + char.level;
  $("hudZone").textContent = zoneDisplayName(zone);
  $("hudName").style.color = nameColor();
  $("minimapCap").textContent = MAP_DEFS[zone] ? MAP_DEFS[zone].name : zone;
  var bb = $("buffBar");
  if (bb) { var bh = buffBarHtml(); bb.innerHTML = bh; bb.classList.toggle("hidden", !bh); }
  document.documentElement.style.setProperty("--robeCol", ROBES[char.robe].robe);
  setBar("hp", char.hp, d.maxHp, "生命");
  setBar("sh", char.shield, d.maxSh, "護體");
  setBar("mp", char.mp, d.maxMp, "內力");
  $("expFill").style.width = Math.min(100, char.exp / expNeed(char.level) * 100) + "%";
  $("silverNum").textContent = "銀 " + char.silver + " 文";
  var badge = $("pointsBadge");
  badge.textContent = char.points > 0 ? String(char.points) : "";
  badge.classList.toggle("hidden", !(char.points > 0));
  $("menuBtn").setAttribute("aria-label",
    char.points > 0 ? "開啟選單，有 " + char.points + " 點自由點數未加" : "開啟選單");
  renderSkills();
}
function setBar(prefix, val, max, label) {
  var pct = Math.max(0, Math.min(100, val / max * 100));
  $(prefix + "Fill").style.width = pct + "%";
  $(prefix + "Num").textContent = Math.ceil(Math.max(0, val)) + "/" + max;
  var track = $(prefix + "Track");
  track.setAttribute("aria-label", label + " " + Math.ceil(Math.max(0, val)) + "/" + max);
  track.setAttribute("aria-valuenow", String(Math.ceil(Math.max(0, val))));
  track.setAttribute("aria-valuemax", String(max));
}
function bountyDef(id) {
  for (var i = 0; i < BOUNTY_DEFS.length; i++) if (BOUNTY_DEFS[i].id === id) return BOUNTY_DEFS[i];
  return null;
}
function questText() {
  if (!char) return "";
  if (examState && !examState.finished) {
    var alive = monsters.filter(function (m) { return !m.dead; }).length;
    return (examState.challenge ? "演武挑戰" :
      "演武《" + (examState.skillId && skillDef(examState.skillId) ? skillDef(examState.skillId).name : "怒劈華山") + "》") +
      "：第 " + examState.wave + "/" + examState.totalWaves +
      " 波 · 剩 " + alive + " 隻 · " + formatTime(examState.timeLeft) + " · 唔准食藥";
  }
  var q = char.quest;
  if (q.stage === 0) return "主線：去搵里正周伯（廣場南邊）";
  if (q.stage === 1) return "主線：出城去蘭州郊，打小呆呆 " + Math.min(q.kills, 5) + "/5";
  if (q.stage === 2) return "主線：返蘭州城向里正周伯交任務";
  if (q.stage === 3) return "主線：去書籍商人沈掌櫃買《旋風斬》秘籍（200 文）";
  if (q.stage === 4) return "主線：去振威武館搵演武使秦教頭";
  if (q.stage === 5 && !char.furyManual) return "第二章：去沈掌櫃買《怒劈華山》秘籍（1000 文）";
  if (q.stage === 5) return "第二章：《怒劈華山》0 層，去秦教頭考演武";
  if (q.stage === 6) return "第二章：考過演武，返去向里正周伯報喜";
  if (q.stage === 7) return "第二章：去廣場南邊睇懸賞榜";
  if (q.stage === 8) return "第二章：出城打大呆呆 " + Math.min(q.kills, 3) + "/3";
  if (q.stage === 9) return "第二章：返蘭州城向里正周伯交任務";
  if (q.stage === 10) return "第三章：去搵里正周伯，接西行任務";
  if (q.stage === 11) return "第三章：搭馬車（廣場東南阿福）或行東邊路口去玉門關";
  if (q.stage === 12) return "第三章：去玉門驛站搵驛丞老馬，學換武器";
  if (q.stage === 13) return "第三章：用新武器喺玉門關打倒沙蠍／刀客 " + Math.min(q.kills, 3) + "/3";
  if (q.stage === 14) return "第三章：去鳴沙山月牙泉搵守泉人阿月學內功";
  if (q.stage === 15) return "第三章：放一次《金鐘護體》（技能頁二）";
  if (q.stage === 16) return "第三章：去塔爾寺打倒雪猿／寺僧傀儡 " + Math.min(q.kills, 3) + "/3";
  if (q.stage === 17) return "第三章：去華清池打倒頭目華清黃虎";
  if (q.stage === 18) return "第三章：開紅（角色面板）擊退蒙面江湖人";
  if (q.stage === 19) return "第三章：返蘭州城向里正周伯交任務";
   var m7t = m7QuestText();
if (q.stage >= 20 && m7().ch6 >= 1 && m7t) return m7t;
var cq = craftQuestText();
if (q.stage >= 20 && cq) return cq;
   var m6t = m6QuestText();
if (q.stage >= 20 && m6t) return m6t;
if (q.stage >= 20 && m7t) return m7t;
  if (q.stage >= 20 && char.craftQuest.stage === 0 && char.level >= 10)
    return "第四章：去蘭州城西南鐵匠鋪搵鐵匠老魯學打造";
  var b = bountyDef(char.bounty.activeId);
  if (b) return "懸賞「" + b.name + "」：" + b.desc + "（" + Math.min(char.bounty.progress, b.need) + "/" + b.need + "）" +
    (char.bounty.progress >= b.need ? " · 返任何懸賞榜交榜" : "");
  return "";
}
function renderTracker() {
  // 主線指引只喺呢條頂部膠囊出現一次；底部訊息同彈窗唔再重複講下一步
  var t = questText();
  if (!t && char) t = craftQuestText();
  els.tracker.textContent = t;
  els.tracker.classList.toggle("hidden", !t || screen !== "game");
}
function questMarkPos() {
  if (!char || zone === "arena") return null;
  var st = char.quest.stage;
  if (st === 0 || st === 2 || st === 6 || st === 9) return { zone: "city", x: 1035, y: 905 };
  if (st === 1 || st === 8) return { zone: "wild", x: 1200, y: 800 };
  if (st === 3 || (st === 5 && !char.furyManual)) return { zone: "city", x: 1652, y: 762 };
  if (st === 4 || st === 5) return { zone: "city", x: 1612, y: 565 };
  if (st === 7) return { zone: "city", x: 1355, y: 945 };
  if (st === 10 || st === 19) return { zone: "city", x: 1035, y: 905 };
  if (st === 11) return { zone: "city", x: 1520, y: 1080 };
  if (st === 12 || st === 13) return { zone: "yumen", x: 400, y: 850 };
  if (st === 14 || st === 15) return { zone: "mingsha", x: 400, y: 850 };
  if (st === 16) return { zone: "taer", x: 1500, y: 850 };
  if (st === 17) return { zone: "huaqing", x: 1850, y: 1050 };
  if (st === 18) return { zone: "taer", x: 1500, y: 850 };
  if (st >= 20) {
    // 跟 questText 同一優先次序，目標地點／步驟／導航先唔會各講各
    var m7mark = m7QuestMark();
    if (m7mark && m7().ch6 >= 1) return m7mark;
    if (craftQuestText()) return { zone: "city", x: 525, y: 1315 };
    if (m6QuestText()) {
      var m6mark = m6QuestMark();
      if (m6mark) return m6mark;
      if (m6().ch5 === 3) return { zone: "zhengzhou", x: 1500, y: 820 };
      if (m6().ch5 === 11) return { zone: "huanghe", x: 1500, y: 850 };
      return { zone: "zhengzhou", x: 420, y: 820 };
    }
    if (m7QuestText() && m7mark) return m7mark;
    if (char.craftQuest.stage === 0 && char.level >= 10)
      return { zone: "city", x: 525, y: 1315 };
  }
  var b = bountyDef(char.bounty.activeId);
  if (b && char.bounty.progress >= b.need) return { zone: zone, x: 640, y: 700 };
  if (b && b.zone) return { zone: b.zone, x: 1200, y: 800 };
  if (b) return { zone: "wild", x: 1200, y: 800 };
  return null;
}
function skillSlotsForPage(page) {
  var wt = currentWeaponType(char);
  var weaponSkills = SKILL_DEFS.filter(function (d) { return d.weapon === wt; })
    .sort(function (a, b) { return a.tier - b.tier; });
  var internal = SKILL_DEFS.filter(function (d) { return d.weapon === "internal"; });
  var base;
  if (page === 1) base = [weaponSkills[0], weaponSkills[1], weaponSkills[2], "potion"];
  else if (page === 2) base = [internal[0], internal[1], internal[2], internal[3]];
  else if (page === 3) base = [weaponSkills[3], weaponSkills[4], internal[4], "mpPotion"];
  else if (page === 4) base = [internal[5], internal[6], internal[7], internal[8] || "craft"];
  else return [null, null, null, null];
  // 頁三／四可以自訂上格（招式面板撳「上格」輪換）
  if ((page === 3 || page === 4) && char && char.skillSlots && char.skillSlots[page]) {
    char.skillSlots[page].forEach(function (sid, i) {
      if (sid && skillDef(sid)) base[i] = skillDef(sid);
    });
  }
  return base;
}
function renderSkills() {
  els.pageBtn.textContent = skillPage + "/4";
  els.pageBtn.setAttribute("aria-label", "切換技能頁，現時第 " + skillPage + " 頁");
  var wt = char ? currentWeaponType(char) : "blade";
  var atkSub = document.querySelector("#atkBtn .sub");
  if (atkSub) atkSub.textContent = WEAPON_TYPES[wt].name + " · 三連";
  var slots = skillSlotsForPage(skillPage);
  Array.prototype.forEach.call(document.querySelectorAll(".skBtn"), function (btn) {
    var slot = Number(btn.getAttribute("data-slot"));
    var main = btn.querySelector(".main"), sub = btn.querySelector(".sub"), badge = btn.querySelector(".lockBadge");
    var locked = true, badgeText = "鎖", noMana = false;
    var item = slots[slot - 1];
    if (item === "craft" || item === "luck") {
      var isCraft = item === "craft";
      main.textContent = isCraft ? "造" : "洗";
      sub.textContent = isCraft ? "打造" : "洗玉 ×" + matCount("luck_jade");
      locked = zone === "arena";
      badgeText = "禁";
      btn.setAttribute("aria-label", locked ? "演武場唔可以打造" :
        isCraft ? "打開打造（組合／強化／分解）" : "用洗玉加氣運，而家有 " + matCount("luck_jade") + " 粒");
    } else if (item === "potion" || item === "mpPotion") {
      var isHp = item === "potion";
      main.textContent = isHp ? "藥" : "氣";
      sub.textContent = (isHp ? "金瘡藥 ×" + (char ? char.potions : 0) : "回氣丹 ×" + (char ? char.potionsMp : 0));
      locked = zone === "arena";
      badgeText = "禁";
      btn.setAttribute("aria-label", locked ? "演武場唔准食藥" : sub.textContent);
    } else if (item) {
      var st = skillState(item.id);
      main.textContent = item.icon;
       if (st.layer > 0) {
sub.textContent = skillDisplayName(item) + " " + st.layer + "層";
        locked = false;
        noMana = char.mp < item.mp;
        btn.setAttribute("aria-label", skillDisplayName(item) + " " + st.layer + " 層，內力 " + item.mp);
      } else if (st.manual) {
        sub.textContent = item.name + " · 0層";
        badgeText = "演武";
        btn.setAttribute("aria-label", item.name + " 0 層，未考演武，放唔出");
      } else {
        sub.textContent = item.name;
        badgeText = "書";
        btn.setAttribute("aria-label", item.name + "，未買秘籍（" + item.price + " 文，Lv." + item.lv + "+）");
      }
    } else {
      main.textContent = ["", "一", "二", "三", "四"][slot];
      sub.textContent = "未開放";
      btn.setAttribute("aria-label", "技能" + slot + "，未開放");
    }
    btn.classList.toggle("locked", locked);
    badge.textContent = badgeText;
    badge.classList.toggle("hidden", !locked);
    btn.classList.toggle("nomana", noMana);
  });
  renderGodBtn();
$("sitBtn").classList.toggle("activeSit", sitting);
  $("sitBtn").querySelector(".sub").textContent = sitting ? "打坐中" : "打坐";
  $("sitBtn").setAttribute("aria-label", sitting ? "停止打坐" : "打坐回復");
}
function renderTarget() {
  var show = !!(target && !target.dead && !isSafeHere() && screen === "game");
  els.targetFrame.classList.toggle("hidden", !show);
  if (show) {
    var elHint = "";
    if (target.element && ELEMENTS[target.element]) {
      var counterEl = ["metal", "wood", "earth", "water", "fire"].filter(function (k) {
        return ELEMENTS[k].beats === target.element;
      })[0];
      var actEl = (typeof activeElement === "function") ? activeElement() : null;
      elHint = " · " + ELEMENTS[target.element].name + "屬（" + ELEMENTS[counterEl].name + "剋佢 +18%" +
        (actEl === counterEl || actEl === "wuhe" ? " · 你而家剋緊佢" : "") + "）";
    }
    $("targetName").textContent = target.name + " Lv." + target.lv + elHint +
      " · " + Math.ceil(target.hp) + "/" + target.maxHp +
      (target.stun > 0 ? " · 暈眩" : "") + (target.slow > 0 ? " · 減速" : "");
    $("targetFill").style.width = Math.max(0, target.hp / target.maxHp * 100) + "%";
  }
}
function renderAll() {
  hudCache = "";
  renderHud(); renderTracker(); renderSkills(); renderTarget(); renderChat();
  if (panelOpen) renderPanel(); // 地圖詳情／而家喺邊即時跟返現時地點
}

// ---------- settings ----------
function applySettings() {
  document.body.classList.toggle("left-hand", !!settings.leftHand);
  els.cluster.style.opacity = settings.skillOpacity;
  els.titleHint.textContent = (settings.leftHand ? "右搖桿移動" : "左搖桿移動") +
    " · 右邊普攻打怪 · 電腦可用 WASD 加空白鍵";
  $("swLeftHand").setAttribute("aria-checked", String(!!settings.leftHand));
  $("swDamage").setAttribute("aria-checked", String(!!settings.damageNumbers));
  $("swVibration").setAttribute("aria-checked", String(!!settings.vibration));
  $("swSound").setAttribute("aria-checked", String(!!settings.sound));
  if ($("swTitleAnim")) $("swTitleAnim").setAttribute("aria-checked", String(settings.titleAnim !== false));
  if ($("swAutoNav")) $("swAutoNav").setAttribute("aria-checked", String(!!settings.autoNav));
  if ($("swAutoBattle")) $("swAutoBattle").setAttribute("aria-checked", String(!!settings.autoBattle));
  $("joySize").value = Math.round(settings.joystickSize * 100);
  $("joySizeVal").textContent = Math.round(settings.joystickSize * 100) + "%";
  $("skillOpacity").value = Math.round(settings.skillOpacity * 100);
  $("skillOpacityVal").textContent = Math.round(settings.skillOpacity * 100) + "%";
  var zoomPct = Math.round(clampZoom(settings.cameraZoom) * 100);
  $("camZoom").value = zoomPct;
  $("camZoomVal").textContent = zoomPct + "% · " + (zoomPct <= 52 ? "遠" : zoomPct <= 72 ? "中" : "近");
  var uiPct = Math.round(clampUiScale(settings.uiScale) * 100);
  $("uiScale").value = uiPct;
  $("uiScaleVal").textContent = uiPct + "% · " + (uiPct < 75 ? "最緊湊" : uiPct === 75 ? "預設" : uiPct <= 85 ? "緊湊" : uiPct <= 95 ? "標準" : "大");
  var joyHint = $("joyHint");
  if (joyHint) {
    joyHint.classList.toggle("hidden", !!settings.joyHintSeen);
    $("joyHintText").textContent = settings.leftHand ? "右邊拖動搖桿移動" : "左邊拖動搖桿移動";
  }
  $("qFull").setAttribute("aria-pressed", String(settings.quality === "full"));
  $("qSaver").setAttribute("aria-pressed", String(settings.quality === "saver"));
  if (!storageOK) {
    $("settingsNote").textContent = "呢個瀏覽器唔俾儲存，進度今次玩完唔會保留。請匯出存檔碼備份。";
  }
  updateSaveStatus();
  layout();
}
function updateSettings(patch) {
  for (var k in patch) settings[k] = patch[k];
  applySettings();
  setTimeout(persist, 60);
}
$("swLeftHand").addEventListener("click", function () { updateSettings({ leftHand: !settings.leftHand }); });
$("swDamage").addEventListener("click", function () { updateSettings({ damageNumbers: !settings.damageNumbers }); });
$("swVibration").addEventListener("click", function () { updateSettings({ vibration: !settings.vibration }); });
$("swSound").addEventListener("click", function () {
  updateSettings({ sound: !settings.sound });
  if (settings.sound) sfx("click");
});
$("camZoom").addEventListener("input", function (e) { updateSettings({ cameraZoom: clampZoom(Number(e.target.value) / 100) }); });
$("uiScale").addEventListener("input", function (e) { updateSettings({ uiScale: clampUiScale(Number(e.target.value) / 100) }); });
$("joySize").addEventListener("input", function (e) { updateSettings({ joystickSize: Number(e.target.value) / 100 }); });
$("skillOpacity").addEventListener("input", function (e) { updateSettings({ skillOpacity: Number(e.target.value) / 100 }); });
if ($("swTitleAnim")) $("swTitleAnim").addEventListener("click", function () { updateSettings({ titleAnim: settings.titleAnim === false }); });
$("qFull").addEventListener("click", function () { updateSettings({ quality: "full" }); });
$("qSaver").addEventListener("click", function () { updateSettings({ quality: "saver" }); });

// ---------- 存檔匯出／匯入（搬進度去新檔案位置用） ----------
var importArmTimer = 0, importArmedRaw = "", titleImportArmedRaw = "";
function enterGameFromTitle() {
  if (!char) return;
  zone = MAP_DEFS[char.zone] ? char.zone : "city";
  examState = null;
  monsters = monstersForZone(zone);
  player.x = char.x; player.y = char.y; player.facing = char.facing || "up";
  unstuckPlayer();
  if (char.hp <= 0) { var d = derived(char); char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp; zone = "city"; player.x = SPAWN.x; player.y = SPAWN.y; }
  startGame(false);
}
function makeSaveCode() {
  persist();
  var json = JSON.stringify({ v: 6, rev: lastKnownRev, char: char, settings: settings, savedAt: lastKnownSavedAt });
  return "MXSAVE1:" + btoa(unescape(encodeURIComponent(json)));
}
function parseSaveCode(raw) {
  try {
    var text = String(raw || "").trim();
    var at = text.indexOf("MXSAVE1:");
    var body = (at >= 0 ? text.slice(at + 8) : text).replace(/\s+/g, "");
    if (!body) return null;
    var parsed = JSON.parse(decodeURIComponent(escape(atob(body))));
    if (!parsed || !parsed.char || typeof parsed.char.name !== "string" || !parsed.char.name ||
        !parsed.char.stats || !isFinite(Number(parsed.char.level))) return null;
    return parsed;
  } catch (e) { return null; }
}
function selectAllCode(box) {
  try { box.focus({ preventScroll: true }); } catch (e) { try { box.focus(); } catch (e2) {} }
  try { box.setSelectionRange(0, box.value.length); } catch (e) {}
  try { box.select(); } catch (e) {}
}
// 複製存檔碼：先試 clipboard API，失敗（file://／權限／未 focus）就用
// execCommand fallback，並檢查佢真係成功先報成功；兩樣都唔得就全選俾玩家長按複製。
function copySaveCodeText(code, box, okMsg) {
  function fallback() {
    var ok = false;
    try {
      if (box) { if (box.value !== code) box.value = code; selectAllCode(box); }
      ok = document.execCommand("copy");
    } catch (e) { ok = false; }
    if (ok) showToast(okMsg, 4600);
    else {
      if (box) selectAllCode(box);
      showToast("自動複製唔到：存檔碼已全選，長按個框揀「複製」", 6000);
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(function () {
      if (box) selectAllCode(box);
      showToast(okMsg, 4600);
    }).catch(fallback);
  } else fallback();
}
function applyImportedSave(parsed, enterGame) {
  char = normalizeChar(parsed.char);
  if (parsed.settings) settings = mergeSettings(parsed.settings);
  zone = MAP_DEFS[char.zone] ? char.zone : "city";
  player.x = char.x; player.y = char.y; player.facing = char.facing || "up";
  examState = null; target = null; autoAtk = false; sitting = false; dead = false;
  monsters = monstersForZone(zone);
  unstuckPlayer();
  applySettings();
  persist(true);
  renderAll(); renderTitle(); renderPanel();
  if (enterGame) { importOpen = false; enterGameFromTitle(); }
  layout();
  showToast("已匯入存檔：" + char.name + " Lv." + char.level + (enterGame ? "，繼續遊戲" : ""), 4600);
  pushChat("[存檔] 已匯入 " + char.name + " Lv." + char.level + "，並寫入主存檔＋備份。");
}
$("saveNowBtn").addEventListener("click", function () {
  var ok = persist();
  showToast(ok ? "已存檔 · " + (char ? char.name + " Lv." + char.level + " · " : "") + saveTimeText(lastKnownSavedAt)
               : "存檔失敗，請匯出存檔碼備份", 3600);
});
$("exportSaveBtn").addEventListener("click", function () {
  if (!char) { showToast("未有角色，冇存檔可以匯出", 3000); return; }
  var code = makeSaveCode();
  var box = $("saveCode");
  box.value = code;
  selectAllCode(box);
  copySaveCodeText(code, box,
    "存檔碼已複製（" + char.name + " Lv." + char.level + "），去新機首頁貼上匯入");
});
$("copySaveBtn").addEventListener("click", function () {
  var box = $("saveCode");
  var code = box.value.trim();
  if (code.indexOf("MXSAVE1:") !== 0) {
    if (!char) { showToast("未有角色，冇存檔碼可以複製", 3000); return; }
    code = makeSaveCode();
    box.value = code;
  }
  selectAllCode(box);
  copySaveCodeText(code, box,
    "存檔碼已複製" + (char ? "（" + char.name + " Lv." + char.level + "）" : "") + "，去新機首頁貼上匯入");
});
function resetSettingsImportArm() {
  var btn = $("importSaveBtn");
  btn.classList.remove("armed"); btn.textContent = "匯入存檔碼";
  importArmedRaw = "";
  clearTimeout(importArmTimer);
}
$("saveCode").addEventListener("input", resetSettingsImportArm);
$("importSaveBtn").addEventListener("click", function () {
  var btn = $("importSaveBtn");
  var raw = $("saveCode").value.trim();
  if (!raw) { showToast("先貼存檔碼入上面個框", 3200); return; }
  var parsed = parseSaveCode(raw);
  if (!parsed) {
    resetSettingsImportArm();
    showToast("存檔碼唔正確，匯入唔到。檢查吓有冇貼漏或者貼多咗字", 4200);
    return;
  }
  if (char && importArmedRaw !== raw) {
    importArmedRaw = raw;
    btn.classList.add("armed");
    btn.textContent = "確認覆蓋 Lv." + char.level + "？";
    showToast("會用存檔碼入面嘅 " + parsed.char.name + " Lv." + parsed.char.level +
      " 覆蓋而家 " + char.name + " Lv." + char.level + "，再撳一次確認", 5600);
    clearTimeout(importArmTimer);
    importArmTimer = setTimeout(resetSettingsImportArm, 8000);
    return;
  }
  resetSettingsImportArm();
  applyImportedSave(parsed, false);
});

// ---------- 首頁匯入存檔碼（換機用，未有存檔都入到） ----------
function resetTitleImportArm() {
  var btn = $("importConfirm");
  btn.classList.remove("armed"); btn.textContent = "匯入存檔碼";
  titleImportArmedRaw = "";
}
function titleImportWarn(msg) {
  var warn = $("importWarn");
  warn.textContent = msg || "";
  warn.classList.toggle("hidden", !msg);
}
function openTitleImport() {
  importOpen = true;
  resetTitleImportArm();
  titleImportWarn("");
  $("titleSaveCode").value = "";
  $("importInfo").textContent = char
    ? "現有進度：" + char.name + " Lv." + char.level + "。貼上舊機存檔碼匯入，會覆蓋現有進度，匯入前會再確認一次。"
    : "呢部機未有存檔。貼上舊機匯出嘅存檔碼（MXSAVE1: 開頭），匯入就搬得返進度。";
  layout();
}
$("importTitleBtn").addEventListener("click", function () { ensureAudio(); sfx("click"); openTitleImport(); });
$("importCancel").addEventListener("click", function () {
  importOpen = false; resetTitleImportArm(); layout();
});
$("titleSaveCode").addEventListener("input", function () { resetTitleImportArm(); titleImportWarn(""); });
$("importPaste").addEventListener("click", function () {
  var box = $("titleSaveCode");
  function manual() {
    selectAllCode(box);
    titleImportWarn("自動貼上唔到：長按上面個框，揀「貼上」。");
  }
  if (navigator.clipboard && navigator.clipboard.readText) {
    navigator.clipboard.readText().then(function (text) {
      if (text && text.trim()) {
        box.value = text.trim();
        resetTitleImportArm(); titleImportWarn("");
        showToast("已貼上存檔碼，撳「匯入存檔碼」", 3600);
      } else manual();
    }).catch(manual);
  } else manual();
});
$("importConfirm").addEventListener("click", function () {
  var btn = $("importConfirm");
  var raw = $("titleSaveCode").value.trim();
  if (!raw) { titleImportWarn("先貼存檔碼入上面個框。"); return; }
  var parsed = parseSaveCode(raw);
  if (!parsed) {
    resetTitleImportArm();
    titleImportWarn("存檔碼唔正確，匯入唔到。檢查吓有冇貼漏或者貼多咗字，要 MXSAVE1: 開頭成串貼晒。");
    return;
  }
  if (titleImportArmedRaw !== raw) {
    titleImportArmedRaw = raw;
    btn.classList.add("armed");
    btn.textContent = "確認匯入";
    titleImportWarn(char
      ? "會用「" + parsed.char.name + "」Lv." + parsed.char.level + " 覆蓋現有「" +
        char.name + "」Lv." + char.level + "，再撳一次「確認匯入」。"
      : "匯入「" + parsed.char.name + "」Lv." + parsed.char.level + "，再撳一次「確認匯入」就入遊戲。");
    return;
  }
  resetTitleImportArm();
  titleImportWarn("");
  applyImportedSave(parsed, true);
});
document.getElementById("backupList").addEventListener("click", function (e) {
  var btn = e.target && e.target.closest ? e.target.closest("[data-restore-slot]") : null;
  if (!btn) return;
  var data = null;
  try { data = parseSaveRaw(localStorage.getItem(btn.getAttribute("data-restore-slot"))); } catch (err) {}
  if (!data || !data.char) { showToast("呢個備份讀唔到", 3200); return; }
  if (!btn.classList.contains("armed")) {
    btn.classList.add("armed");
    btn.textContent = "確認還原？";
    showToast("會還原 " + data.char.name + " Lv." + data.char.level + "（" + saveTimeText(data.savedAt) +
      "），覆蓋而家進度，再撳一次確認", 5200);
    setTimeout(function () { btn.classList.remove("armed"); btn.textContent = "還原"; }, 6000);
    return;
  }
  char = normalizeChar(data.char);
  if (data.settings) settings = mergeSettings(data.settings);
  zone = MAP_DEFS[char.zone] ? char.zone : "city";
  player.x = char.x; player.y = char.y; player.facing = char.facing || "up";
  examState = null; target = null; autoAtk = false; sitting = false; dead = false;
  monsters = monstersForZone(zone);
  unstuckPlayer();
  applySettings();
  persist(true);
  renderAll(); renderTitle(); renderPanel();
  showToast("已還原存檔：" + char.name + " Lv." + char.level, 4200);
  pushChat("[存檔] 已由備份還原 " + char.name + " Lv." + char.level + "。");
});
var homeArmTimer = 0;
function updateHomeBtn() {
  var btn = $("homeBtn");
  if (!btn) return;
  var inExam = zone === "arena";
  btn.disabled = inExam || dead || !char;
  if (inExam) {
    btn.textContent = "脫困 · 演武考試中唔可以用";
    btn.classList.remove("armed");
  } else if (!btn.classList.contains("armed")) {
    btn.textContent = "脫困 · 回到蘭州城中心";
  }
}
$("homeBtn").addEventListener("click", function () {
  if (!char || dead || zone === "arena") { updateHomeBtn(); return; }
  var btn = $("homeBtn");
  if (!btn.classList.contains("armed")) {
    btn.classList.add("armed");
    btn.textContent = "再撳一次確認脫困回城（冇懲罰）";
    sfx("click");
    clearTimeout(homeArmTimer);
    homeArmTimer = setTimeout(function () { btn.classList.remove("armed"); updateHomeBtn(); }, 3500);
    return;
  }
  clearTimeout(homeArmTimer);
  btn.classList.remove("armed");
  setPanel(false);
  var hz = MAP_DEFS[zone] && MAP_DEFS[zone].field ? zone : "city";
  var hsp = MAP_DEFS[hz].spawn || SPAWN;
  player.facing = "up";
  travelTo(hz, hsp.x, hsp.y, "已脫困，返到安全區");
  pushChat("[系統] 脫困回城，冇任何損失。");
});

// ---------- panel hub ----------
function updatePanelScrollHint() {
  var body = $("panelBody"), hint = $("panelScrollHint");
  if (!body || !hint) return;
  var more = panelOpen && body.scrollTop < 48 && body.scrollHeight > body.clientHeight + body.scrollTop + 56;
  hint.classList.toggle("hidden", !more);
}
function setPanel(open, tab) {
  panelOpen = open;
  if (tab) panelTab = tab;
  document.body.classList.toggle("panel-open", !!open);
  els.panel.classList.toggle("hidden", !open);
  if (open) {
    if (joy) endJoy();
    closeDialogue();
    renderPanel();
    updateHomeBtn();
  }
  updateFsBtn();
  requestAnimationFrame(updatePanelScrollHint);
}
$("panelBody").addEventListener("scroll", updatePanelScrollHint);
$("menuBtn").addEventListener("click", function () {
  sfx("click");
  setPanel(!panelOpen, char && char.points > 0 ? "char" : panelTab);
});
$("closePanel").addEventListener("click", function () { setPanel(false); });
Array.prototype.forEach.call(document.querySelectorAll(".tabBtn"), function (btn) {
  btn.addEventListener("click", function () {
    var tab = btn.getAttribute("data-tab");
    sfx("click");
    if (tab === "craft") { openCraft(); return; }
    panelTab = tab;
    mxScrollReset = true; // 切頁停喺頂，唔還原舊捲動位置（頂欄掣永遠撳到）
    renderPanel();
  });
});
function gearDesc(def) {
  var parts = [];
  if (def.wtype) parts.push(WEAPON_TYPES[def.wtype].name + " · " + WEAPON_TYPES[def.wtype].desc);
  if (def.lv && def.lv > 1) parts.push("Lv." + def.lv + "+");
  if (def.atk) parts.push("攻擊 +" + def.atk);
  if (def.def) parts.push("防禦 +" + def.def);
  if (def.hp) parts.push("生命 +" + def.hp);
  if (def.shield) parts.push("護體 +" + def.shield);
  if (def.mp) parts.push("內力 +" + def.mp);
  if (def.speed) parts.push("移速 +" + Math.round(def.speed * 100) + "%");
  var set = setOfDef(Object.keys(GEAR_DEFS).filter(function (id) { return GEAR_DEFS[id] === def; })[0]);
  if (set) parts.push(set.name);
  return parts.join(" · ") || "江湖用品";
}
function gearDescFull(g) {
  var def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)], parts = [];
  parts.push(q.name + "裝");
  if (def.wtype) parts.push(WEAPON_TYPES[def.wtype].name);
  if (def.lv && def.lv > 1) parts.push("Lv." + def.lv + "+");
  ["atk", "def", "hp", "shield", "mp"].forEach(function (k) {
    var v = gearStatValue(g, k);
    if (v) parts.push(STAT_LABELS[k] + " +" + Math.round(v));
  });
  var spd = gearStatValue(g, "speed");
  if (spd) parts.push("移速 +" + Math.round(spd * 100) + "%");
  var filled = (g.sockets || []).filter(Boolean);
  parts.push("槽 " + filled.length + "/" + (g.sockets || []).length);
  filled.forEach(function (sid) {
    parts.push(MAT_DEFS[sid].name + " " + STAT_LABELS[MAT_DEFS[sid].stat] +
      statValText(MAT_DEFS[sid].stat, MAT_DEFS[sid].val));
  });
  var set = setOfDef(g.def);
  if (set) parts.push(set.name);
  return parts.join(" · ");
}
function gearCompareText(g) {
  var def = GEAR_DEFS[g.def];
  var cur = equippedGear(char, def.slot);
  if (!cur || cur.uid === g.uid) return "";
  var parts = [];
  ["atk", "def", "hp", "shield", "mp", "mind"].forEach(function (k) {
    var diff = Math.round(gearStatValue(g, k) - gearStatValue(cur, k));
    if (diff) parts.push(STAT_LABELS[k] + " " + (diff > 0 ? "+" : "") + diff);
  });
  ["crit", "elem"].forEach(function (k) {
    var diff = Math.round((gearStatValue(g, k) - gearStatValue(cur, k)) * 1000) / 10;
    if (diff) parts.push(STAT_LABELS[k] + " " + (diff > 0 ? "+" : "") + diff + "%");
  });
  return parts.length ? "對比已裝備：" + parts.join("、") : "對比已裝備：屬性相同";
}
function equippedName(slot) {
  var g = equippedGear(char, slot);
  return g ? gearDisplayName(g) : "未裝備";
}
function layerProgress(layer, exp) {
  if (layer <= 0) return { pct: 0, text: "0 層 · 未考演武" };
  if (layer >= 5) return { pct: 100, text: "5 層 · 已滿" };
  var need = LAYER_EXP_NEED[layer];
  return { pct: Math.min(100, exp / need * 100), text: layer + " 層 · 熟練 " + exp + "/" + need };
}
function skillPanelRow(icon, color, name, tag, desc, locked, layer, exp, sid) {
  var prog = layerProgress(layer, exp);
  return '<div class="itemRow skillRow' + (locked ? " lockedRow" : "") + '">' +
    '<div class="itemIcon" style="background:' + color + '">' + icon + "</div>" +
    '<div class="iMain"><div class="iName">' + escapeHtml(name) + '<span class="tag">' + escapeHtml(tag) +
    '</span></div><div class="iDesc">' + escapeHtml(desc) + "<br>" + escapeHtml(prog.text) +
    '<div class="layerTrack"><div class="layerFill" style="width:' + prog.pct + '%"></div></div>' +
    "</div></div>" +
    (sid && layer > 0 ? '<button class="useBtn" type="button" data-assign="' + sid + '">' +
      assignLabel(sid) + "</button>" : "") + "</div>";
}
function renderPanel() {
  Array.prototype.forEach.call(document.querySelectorAll(".tabBtn"), function (btn) {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-tab") === panelTab));
  });
  var isSettings = panelTab === "settings";
  $("settingsSection").classList.toggle("hidden", !isSettings);
  $("tabContent").classList.toggle("hidden", isSettings);
  if (isSettings || !char) { requestAnimationFrame(updatePanelScrollHint); return; }
  var d = derived(char), html = "";
  if (panelTab === "char") {
    html += '<div class="pTitle">' + escapeHtml(char.name) + " · Lv." + char.level + "</div>";
    html += '<div class="kvRow"><span class="k">經驗</span><span class="v">' + char.exp + " / " + expNeed(char.level) + "</span></div>";
    html += '<div class="kvRow"><span class="k">銀兩 / 技能點</span><span class="v">' + char.silver + " 文 / " + char.skillPoints + " 點</span></div>";
    html += '<div class="kvRow"><span class="k">武器</span><span class="v">' + escapeHtml(equippedName("weapon")) + "</span></div>";
    html += '<div class="kvRow"><span class="k">衣甲 / 鞋</span><span class="v">' +
      escapeHtml(equippedName("armor")) + " / " + escapeHtml(equippedName("shoes")) + "</span></div>";
    if (char.points > 0) {
      html += '<div class="pointsBanner">有 ' + char.points + " 點自由點數未加，撳 + 分配</div>";
    }
    var defs = [
      ["str", "力量", "刀劍槍拳攻擊"], ["agi", "敏捷", "弓暗器攻擊／攻速"],
      ["vit", "體質", "生命上限"], ["mind", "心脈", "內力 / 護體"]
    ];
    defs.forEach(function (def) {
      html += '<div class="statRow"><div class="sName">' + def[1] + "<small>" + def[2] + '</small></div>' +
        '<div class="sVal">' + char.stats[def[0]] + "</div>" +
        '<button class="allocBtn' + (char.points > 0 ? " mxAllocHot" : "") + '" type="button" data-alloc="' + def[0] + '" aria-label="加一點' + def[1] + '"' +
        (char.points > 0 ? "" : " disabled") + ">+</button></div>";
    });
    html += '<div class="pSec"><div class="pTitle">衍生數值</div>';
    html += '<div class="kvRow"><span class="k">攻擊</span><span class="v">' + Math.round(d.atk) + "</span></div>";
    html += '<div class="kvRow"><span class="k">防禦</span><span class="v">' + Math.round(d.def) + "</span></div>";
    html += '<div class="kvRow"><span class="k">移速</span><span class="v">' + Math.round(d.speed * 100) + "%</span></div>";
    html += '<div class="kvRow"><span class="k">生命 / 護體 / 內力</span><span class="v">' +
      d.maxHp + " / " + d.maxSh + " / " + d.maxMp + "</span></div>";
    html += '<div class="kvRow"><span class="k">會心 / 五行攻擊</span><span class="v">' +
      Math.round((0.06 + profLv(char, currentWeaponType(char)) * 0.002 + (d.crit || 0)) * 1000) / 10 +
      "% / +" + Math.round((d.elemBonus || 0) * 1000) / 10 + "%</span></div>";
    html += '<div class="kvRow"><span class="k">氣運</span><span class="v">' +
      Math.floor(char.luck.val) + "（打造成功率 +" + luckBonusPct(char) + "%" +
      (luckCold(char) ? " · 氣運已冷" : "") + "）</span></div></div>";
    html += '<div class="pSec"><div class="pTitle">套裝</div>';
    setStatus(char).forEach(function (st) {
      html += '<div class="kvRow"><span class="k">' + st.set.name + " " + st.count + '/3</span><span class="v">' +
        st.set.pieces.map(function (id) { return GEAR_DEFS[id].name; }).join("＋") + "</span></div>";
      html += '<div style="color:var(--dim);font-size:calc(var(--u)*10px);line-height:1.5">' +
        (st.count >= 2 ? "✓ " : "") + st.set.desc2 + "；" + (st.count >= 3 ? "✓ " : "") + st.set.desc3 + "</div>";
    });
    html += "</div>";
    html += '<div class="pSec"><div class="pTitle">武器熟練</div>';
    WEAPON_ORDER.forEach(function (wt) {
      var pr = char.weaponProf[wt] || { exp: 0, lv: 1 };
      var cur = currentWeaponType(char) === wt;
      html += '<div class="kvRow"><span class="k">' + WEAPON_TYPES[wt].name + (cur ? "（使用中）" : "") +
        '</span><span class="v">Lv.' + pr.lv + " · " + pr.exp + "/" + (pr.lv * 120) + "</span></div>";
    });
    html += "</div>";
    html += '<div class="pSec"><div class="pTitle">殺氣 / 惡名</div>';
    html += '<div class="kvRow"><span class="k">殺氣</span><span class="v">' + Math.floor(char.killQi) + "</span></div>";
    html += '<div class="kvRow"><span class="k">惡名</span><span class="v">' + Math.floor(char.infamy) +
      (char.infamy >= 60 ? "（紅名）" : char.infamy >= 20 ? "（黃名）" : "（白名）") + "</span></div>";
    html += itemRow("紅", char.pkMode ? "#c0392b" : "#5a4630", char.pkMode ? "開紅中" : "開紅",
      char.pkUnlocked ? "野外可以攻擊江湖人，但唔會自動鎖定；開紅後要自己點選目標。殺白名加惡名，黃名跌材料、紅名跌裝，捕快追捕。洗名丹／鄭州知府洗名。" : "第三章去到華清池先學識。",
      '<button class="useBtn" type="button" data-pk="1"' + (char.pkUnlocked ? "" : " disabled") + ">" +
      (char.pkMode ? "收刀" : "開紅") + "</button>");
    html += itemRow("洗", "#4a90c2", "洗名丹 × " + matCount("wash_name"),
      "惡名 " + Math.floor(char.infamy) + (char.infamy >= 60 ? "（紅名）" : char.infamy >= 20 ? "（黃名）" : "（白名）") +
      "。服一粒惡名 -40；鄭州知府俾錢清零。",
      '<button class="useBtn" type="button" data-washname="1"' +
      (matCount("wash_name") > 0 && char.infamy > 0 ? "" : " disabled") + ">洗名</button>");
    html += itemRow("洗", "#c9557a", "洗玉 × " + matCount("luck_jade"),
      "氣運 " + Math.floor(char.luck.val) + "，打造成功率 +" + luckBonusPct(char) + "%。",
      '<button class="useBtn" type="button" data-washluck="1"' +
      (matCount("luck_jade") > 0 ? "" : " disabled") + ">洗玉</button>");
    html += '<div class="kvRow"><span class="k">比武排名</span><span class="v">' + m6().duel.rank + " 分 · " +
      m6().duel.wins + " 勝 " + m6().duel.losses + " 負</span></div>";
    html += '<div class="kvRow"><span class="k">隊伍</span><span class="v">出戰 ' + (activeParty().length + 1) + "/3 人 · " +
      formationDef(m6().formation).name + "</span></div>";
    html += "</div>";
     html += m7CharPanelHtml();
html += '<div class="pSec" style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
"配法參考：力刀 5 力 1 體；力槍 4 力 2 體；弓／暗器吃敏捷；內功吃心脈。換武器即換技能頁一招式。</div>";
  } else if (panelTab === "party") {
    html += renderPartyPanel();
  } else if (panelTab === "bag") {
    html += '<div class="pointsBanner" style="margin-top:calc(var(--u)*2px)">銀兩 ' + char.silver + " 文 · 裝備 " + char.gear.length +
      "/30 · 氣運 " + Math.floor(char.luck.val) + "</div>";
    html += '<div class="filterRow">' +
      [["all", "全部"], ["weapon", "武器"], ["armor", "衣甲"], ["shoes", "鞋"], ["mat", "材料"]]
        .map(function (f) {
          return '<button class="filterBtn" type="button" data-bagfilter="' + f[0] +
            '" aria-pressed="' + String(bagFilter === f[0]) + '">' + f[1] + "</button>";
        }).join("") +
      '<button class="filterBtn" type="button" data-bagsort="1" aria-pressed="' +
      String(bagSort === "quality") + '">排序：' + (bagSort === "quality" ? "品質" : "部位") + "</button></div>";
    if (bagFilter !== "mat") {
      html += '<div class="pSec"><div class="pTitle">裝備（撳裝備即換）</div></div>';
      html += '<div class="compactNote">換武器唔會刪舊武器；舊武器會留喺呢度，隨時撳「裝備」換返。</div>';
      var whiteSellable = char.gear.filter(function (g) {
        return gearQuality(g) === 0 && (g.plus || 0) === 0 &&
          char.equipped[GEAR_DEFS[g.def].slot] !== g.uid;
      });
      if (whiteSellable.length) {
        var whiteTotal = whiteSellable.reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
        html += '<div class="filterRow"><button class="filterBtn" type="button" data-sellwhite="1" aria-pressed="' +
          String(bagSellWhiteArm) + '">' +
          (bagSellWhiteArm ? "再撳確認賣走 " + whiteSellable.length + " 件白裝（包括未裝備武器）· +" + whiteTotal + " 文"
            : "批量賣白裝（" + whiteSellable.length + " 件 · +" + whiteTotal + " 文）") + "</button></div>";
      }
      var sorted = char.gear.filter(function (g) {
        return bagFilter === "all" || GEAR_DEFS[g.def].slot === bagFilter;
      }).slice().sort(function (a, b) {
        var aEq = char.equipped[GEAR_DEFS[a.def].slot] === a.uid ? 0 : 1;
        var bEq = char.equipped[GEAR_DEFS[b.def].slot] === b.uid ? 0 : 1;
        if (aEq !== bEq) return aEq - bEq;
        if (bagSort === "quality") {
          return gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0) ||
            (GEAR_DEFS[b.def].lv || 1) - (GEAR_DEFS[a.def].lv || 1);
        }
        var order = { weapon: 0, armor: 1, shoes: 2, head: 3, trinket: 4 };
        return order[GEAR_DEFS[a.def].slot] - order[GEAR_DEFS[b.def].slot] ||
          gearQuality(b) - gearQuality(a);
      });
      sorted.forEach(function (g) {
        var def = GEAR_DEFS[g.def];
        var equipped = char.equipped[def.slot] === g.uid;
        var q = QUALITY_DEFS[gearQuality(g)];
        var btns = '<div class="miniBtns">' +
          (equipped
            ? '<button class="miniBtn" type="button" data-unequip="' + g.uid + '">卸下</button>'
            : '<button class="miniBtn primary" type="button" data-equip="' + g.uid + '"' +
              (char.level < (def.lv || 1) ? " disabled" : "") + ">裝備</button>") +
          '<button class="miniBtn" type="button" data-sell="' + g.uid + '"' + (equipped ? " disabled" : "") +
          ">" + (bagSellArmUid === g.uid ? "再撳確認賣" : "賣 " + gearSellValue(g)) + "</button></div>";
        var cmp = gearCompareText(g);
        html += '<div class="itemRow"><div class="itemIcon" style="background:' + def.color +
          ";border-color:" + q.color + '">' + def.icon + '</div><div class="iMain"><div class="iName" style="color:' +
          q.color + '">' + escapeHtml(gearDisplayName(g)) +
          ((g.plus || 0) > 0 ? ' <span style="color:' + plusColor(g.plus) + '">✦</span>' : "") +
          (equipped ? " · 已裝備" : "") + '</div><div class="iDesc">' + gearDescFull(g) +
          (cmp ? "<br>" + cmp : "") +
          (equipped ? " · 先卸下先賣得" : " · 出售價 " + gearSellValue(g) + " 文") +
          "</div></div>" + btns + "</div>";
      });
      if (!sorted.length) html += '<div class="pSec">呢類冇裝備。打怪有機會跌，商店亦有基本裝備賣。</div>';
    }
    if (bagFilter === "all") {
      html += '<div class="pSec"><div class="pTitle">藥品／秘籍</div></div>';
    html += itemRow("藥", "#b03a2e", "金瘡藥 × " + char.potions,
      "回復生命 " + POTION_HEAL + "（技能格三／Q；演武場禁用）",
      '<button class="useBtn" type="button" data-use="potion"' + (char.potions > 0 && zone !== "arena" ? "" : " disabled") + ">服用</button>");
    html += itemRow("氣", "#31556e", "回氣丹 × " + char.potionsMp,
      "回復內力 " + MP_POTION_RESTORE + "（技能格四／E；演武場禁用）",
      '<button class="useBtn" type="button" data-use="mpPotion"' + (char.potionsMp > 0 && zone !== "arena" ? "" : " disabled") + ">服用</button>");
    SKILL_DEFS.forEach(function (def) {
      var st = skillState(def.id);
      if (!st.manual && def.id !== "whirl" && def.id !== "fury") return;
      html += itemRow("書", def.color, "《" + def.name + "》秘籍",
        st.layer > 0 ? "已學 · " + st.layer + " 層，熟練 " + st.exp :
          st.manual ? "已食書 · 0 層，未考演武，放唔出" :
            "未購買 · " + def.price + " 文（Lv." + def.lv + "+）", null);
    });
    }
    if (bagFilter === "all" || bagFilter === "mat") {
      html += '<div class="pSec"><div class="pTitle">材料</div></div>';
      var matIds = Object.keys(MAT_DEFS).filter(function (id) { return matCount(id) > 0; });
      if (!matIds.length) html += '<div class="pSec" style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
        "未有材料。打怪、交懸賞會跌強化石同組合石；鐵匠鋪同各商店有得買；分解裝備有碎鐵、絲、玉屑。</div>";
      matIds.forEach(function (id) {
        var mdef = MAT_DEFS[id];
        var btns = '<div class="miniBtns">' +
          (id === "luck_jade"
            ? '<button class="miniBtn primary" type="button" data-wash="1">洗玉</button>' : "") +
          '<button class="miniBtn" type="button" data-sellmat="' + id + '">賣 ' + mdef.sell + "</button></div>";
        html += itemRow(mdef.icon, mdef.color, mdef.name + " × " + matCount(id), mdef.desc, btns);
      });
    }
  } else if (panelTab === "skills") {
    html += '<div class="pTitle">招式</div>';
    html += '<div class="pointsBanner" style="text-align:left">技能點 ' + char.skillPoints +
      " 點。右邊技能掣分四頁，撳「1/4」掣切換：頁一係而家把" +
      WEAPON_TYPES[currentWeaponType(char)].name +
      "嘅頭三招加金瘡藥；頁二係內功；頁三係武器第四、五招、風雷破同回氣丹；頁四係進階內功。" +
      "頁三、頁四有啲格可以自己揀招：喺下面招式撳「上格」，嗰招會逐格輪流放（頁三格三、格四，再去頁四四格），撳到最後會落格回復預設。" +
      "變暗嘅招未學：買秘籍食咗係 0 層，要去考演武先放得出；銀兩嚟自主線、懸賞同打怪。</div>";
    html += skillRow("普", "#b03a2e", WEAPON_TYPES[currentWeaponType(char)].name + "普攻三連", "已學",
      WEAPON_TYPES[currentWeaponType(char)].desc + "。鎖定目標自動打，推搖桿取消追擊。", false);
    WEAPON_ORDER.concat(["internal"]).forEach(function (grp) {
      var gname = grp === "internal" ? "內功（唔限武器）" : WEAPON_TYPES[grp].name + "招";
      html += '<div class="pSec"><div class="pTitle">' + gname + "</div></div>";
      SKILL_DEFS.filter(function (def) { return def.weapon === grp; }).forEach(function (def) {
        var st = skillState(def.id);
         var tag = (isTrueSkill(def.id)? "真招 · ": "") +
(st.layer > 0? st.layer + " 層": st.manual? "0 層 · 未考演武": "未買秘籍");
html += skillPanelRow(def.icon, def.color, skillDisplayName(def), tag,
          def.desc + " 內力 " + def.mp + "，冷卻 " + def.cd + " 秒。" +
          (st.manual ? "" : "秘籍 " + def.price + " 文，Lv." + def.lv + "+。"),
          st.layer === 0, st.layer, st.exp, def.id);
      });
    });
    html += skillRow("坐", "#5a4630", "打坐", "已學",
      "坐低快速回復生命、護體、內力。移動、攻擊或被打即刻中斷。演武場都可以打坐，但計時唔會停。", false);
    html += '<div class="pSec"><div class="pTitle">被動</div></div>';
    PASSIVE_DEFS.forEach(function (def) {
      var rank = char.passives[def.id] || 0;
      var cost = rank < 3 ? def.costs[rank] : null;
      var pips = "●".repeat(rank) + "○".repeat(3 - rank);
      var btn = cost == null
        ? '<button class="useBtn" type="button" disabled>已滿</button>'
        : '<button class="useBtn" type="button" data-passive="' + def.id + '"' +
          (char.skillPoints >= cost ? "" : " disabled") + ">升階 " + cost + " 點</button>";
       html += itemRow(def.icon, def.color, def.name + " " + rank + "/3",
def.desc + ' · <span class="rankPips">' + pips + "</span>", btn);
});
html += m7SkillsPanelHtml();
  } else if (panelTab === "quest") {
    html += '<div class="pTitle">任務</div>';
    var t = questText();
    if (t) html += '<div class="pointsBanner" style="text-align:left">' + escapeHtml(t) + "</div>";
    else html += '<div class="pSec" style="line-height:1.6;font-size:calc(var(--u)*11.5px)">主線暫時完成。可以接懸賞、練招式層數，或者去演武場挑戰模式。</div>';
    html += '<div class="pSec"><div class="pTitle">第二章 · 演武</div>';
    html += '<div class="kvRow"><span class="k">《怒劈華山》</span><span class="v">' +
      (char.furyLayer > 0 ? char.furyLayer + " 層" : char.furyManual ? "0 層，未考" : "未買書") + "</span></div>";
    html += '<div class="kvRow"><span class="k">考試次數 / 最佳</span><span class="v">' +
      char.exam.attempts + " 次 / " + formatTime(char.exam.best) + "</span></div>";
    html += '<div class="kvRow"><span class="k">挑戰勝場 / 最佳</span><span class="v">' +
      char.exam.challengeWins + " 勝 / " + formatTime(char.exam.challengeBest) + "</span></div></div>";
    html += '<div class="pSec"><div class="pTitle">懸賞</div>';
    var active = bountyDef(char.bounty.activeId);
    if (active) {
      html += '<div class="kvRow"><span class="k">' + escapeHtml(active.name) + '</span><span class="v">' +
        Math.min(char.bounty.progress, active.need) + "/" + active.need + "</span></div>";
      html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
        (char.bounty.progress >= active.need ? "已完成，返廣場南邊懸賞榜交榜。" :
          "獎勵 " + active.silver + " 文、經驗 " + active.exp + "、技能點 " + active.skill + "。") + "</div>";
    } else {
      html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">未接懸賞。每個地圖安全區都有懸賞榜，榜跟地圖等級。</div>';
    }
    html += '<div class="bountyGrid">';
    BOUNTY_DEFS.forEach(function (b) {
      html += '<div class="kvRow"><span class="k">' + escapeHtml(b.name) + "（" + b.lv + '）</span><span class="v">完成 ' +
        (char.bounty.completions[b.id] || 0) + " 次</span></div>";
    });
    html += "</div>";
    html += "</div>";
    html += '<div class="pSec"><div class="pTitle">第四章 · 打造</div>';
    var cqText = craftQuestText();
    html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      (char.craftQuest.stage >= 5 ? "第四章完成。組合會碎石、強化唔碎裝，記住啦。"
        : cqText ? escapeHtml(cqText)
        : char.level >= 10 ? "去蘭州城西南鐵匠鋪搵鐵匠老魯，學組合、強化、分解。"
        : "Lv.10 去鐵匠鋪搵鐵匠老魯學打造（組合 Lv.8、強化 Lv.10、分解 Lv.12 解鎖）。") + "</div>";
    html += '<div class="kvRow"><span class="k">強化成功 / 嘗試</span><span class="v">' +
      char.craft.enhanceOk + " / " + char.craft.enhanceTry + "</span></div>";
    html += '<div class="kvRow"><span class="k">組合成功 / 嘗試</span><span class="v">' +
      char.craft.combineOk + " / " + char.craft.combineTry + "</span></div>";
    html += '<div class="kvRow"><span class="k">分解 / 最高加號</span><span class="v">' +
      char.craft.decompTotal + " 件 / +" + char.craft.maxPlusEver + "</span></div>";
    html += '<div class="kvRow"><span class="k">氣運</span><span class="v">' +
      Math.floor(char.luck.val) + "（成功率 +" + luckBonusPct(char) + "%" +
      (luckCold(char) ? " · 已冷" : "") + "）</span></div></div>";
    html += '<div class="pSec"><div class="pTitle">第六章 · 黑姬</div>';
html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
(m7().ch6 >= 16? "第六章完成。試煉塔、江湖 BOSS、比武排名、幫會，練到 Lv.60。"
: m7QuestText() || "Lv.30 或做完第五章，去里正／知府接第六章：莫高窟、少林、開封儀式、泰山、白馬寺、南戴河。") + "</div>";
html += '<div class="kvRow"><span class="k">境界 / 神技</span><span class="v">' +
(factionDef()? factionDef().name + " · 《" + factionDef().godName + "》": "未行儀式") + "</span></div>";
html += '<div class="kvRow"><span class="k">試煉塔 / 江湖BOSS</span><span class="v">最佳 ' +
m7().tower.best + " 層 / 擊退 " + m7().worldBoss.kills + " 次</span></div></div>";
html += '<div class="pSec"><div class="pTitle">第五章 · 中原</div>';
    html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      (m6().ch5 >= 14? "第五章完成。第六章去莫高窟，Lv.40 開封行儀式，練到 Lv.60。"
        : m6QuestText() || "Lv.18 去鄭州搵知府接第五章：組隊、陣法、黃河四鬼、秦陵刑天、龍門矮人校尉、比武、開紅洗名。") + "</div></div>";
    html += '<div class="pSec"><div class="pTitle">第三章 · 西行</div>';
    html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      "路線：蘭州 → 玉門關 → 月牙泉 → 塔爾寺 → 華清池 → 鄭州 → 黃河 → 秦陵 → 龍門 → 莫高窟 → 少林 → 開封 → 泰山 → 白馬寺 → 南戴河。" +
      "搭馬車或者行地圖邊緣路口都去到。</div></div>";
  } else if (panelTab === "map") {
    html += '<div class="pTitle">地圖 · 練功路線</div>';
    html += '<div class="pointsBanner" style="text-align:left">而家喺：' + escapeHtml(zoneDisplayName(zone)) +
      (zone === "mingsha" ? "（月牙泉晝夜換怪，約 3 分鐘一輪）" : "") + "</div>";
    ROUTE_ZONES.forEach(function (z, idx) {
      var def = MAP_DEFS[z];
      var here = zone === z;
      var visited = char.visited.indexOf(z) >= 0;
      var cost = carriageCost(z);
      var canTravel = !here && zone !== "arena" && isSafeHere() && char.silver >= cost;
      html += itemRow(here ? "●" : String(idx + 1), here ? "#c0392b" : visited ? "#2e7d74" : "#5a4630",
        def.name + (here ? "（而家喺度）" : visited ? "" : "（未去過）"),
        "建議 " + def.lv + (idx < ROUTE_ZONES.length - 1 ? " → " + MAP_DEFS[ROUTE_ZONES[idx + 1]].name : " · 路線終點"),
        here ? null : '<button class="useBtn" type="button" data-travel="' + z + '"' +
          (canTravel ? "" : " disabled") + ">馬車 " + cost + " 文</button>");
    });
    html += '<div class="pSec" style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      returnToSafeText() +
      "五行相剋：金克木、木克土、土克水、水克火、火克金（剋 +15%，被剋 -10%）。</div>";
  }
  $("tabContent").innerHTML = html;
  requestAnimationFrame(updatePanelScrollHint);
}
function itemRow(icon, color, name, desc, btn) {
  return '<div class="itemRow"><div class="itemIcon" style="background:' + color + '">' + icon + "</div>" +
    '<div class="iMain"><div class="iName">' + escapeHtml(name) + '</div><div class="iDesc">' +
    desc + "</div></div>" + (btn || "") + "</div>";
}
function skillRow(icon, color, name, tag, desc, locked) {
  return '<div class="itemRow skillRow' + (locked ? " lockedRow" : "") + '">' +
    '<div class="itemIcon" style="background:' + color + '">' + icon + "</div>" +
    '<div class="iMain"><div class="iName">' + escapeHtml(name) + '<span class="tag">' + escapeHtml(tag) +
    '</span></div><div class="iDesc">' + escapeHtml(desc) + "</div></div></div>";
}
function refreshAfterGearChange(msg) {
  var d = derived(char);
  char.hp = Math.min(char.hp, d.maxHp);
  char.shield = Math.min(char.shield, d.maxSh);
  char.mp = Math.min(char.mp, d.maxMp);
  hudCache = "";
  persist(); renderPanel(); renderHud();
  if (msg) showToast(msg, 2400);
}
$("panelBody").addEventListener("click", function (e) {
  if (!char) return;
  var alloc = e.target.closest ? e.target.closest("[data-alloc]") : null;
  if (alloc && char.points > 0) {
    var stat = alloc.getAttribute("data-alloc");
    var before = derived(char);
    char.stats[stat]++; char.points--;
    var after = derived(char);
    char.hp += Math.max(0, after.maxHp - before.maxHp);
    char.shield += Math.max(0, after.maxSh - before.maxSh);
    char.mp += Math.max(0, after.maxMp - before.maxMp);
    sfx("quest");
    persist(); renderPanel(); renderHud();
    return;
  }
  var passiveBtn = e.target.closest ? e.target.closest("[data-passive]") : null;
  if (passiveBtn) {
    var pid = passiveBtn.getAttribute("data-passive");
    var pdef = PASSIVE_DEFS.filter(function (x) { return x.id === pid; })[0];
    var rank = char.passives[pid] || 0;
    if (pdef && rank < 3 && char.skillPoints >= pdef.costs[rank]) {
      char.skillPoints -= pdef.costs[rank];
      char.passives[pid] = rank + 1;
      sfx("level");
      pushChat("[系統] 被動「" + pdef.name + "」升到 " + (rank + 1) + "/3。");
      refreshAfterGearChange(pdef.name + " " + (rank + 1) + "/3");
    }
    return;
  }
  var equipBtn = e.target.closest ? e.target.closest("[data-equip]") : null;
  if (equipBtn) {
    var eg = char.gear.filter(function (g) { return g.uid === equipBtn.getAttribute("data-equip"); })[0];
    if (eg && char.level >= (GEAR_DEFS[eg.def].lv || 1)) {
      bagSellArmUid = null;
      char.equipped[GEAR_DEFS[eg.def].slot] = eg.uid;
      sfx("click");
      renderSkills();
      refreshAfterGearChange("已裝備" + GEAR_DEFS[eg.def].name + "，攻擊 " + Math.round(derived(char).atk) +
        "、防禦 " + Math.round(derived(char).def) +
        (GEAR_DEFS[eg.def].wtype ? "，技能頁換成" + WEAPON_TYPES[GEAR_DEFS[eg.def].wtype].name + "招" : ""));
    }
    return;
  }
  var unequipBtn = e.target.closest ? e.target.closest("[data-unequip]") : null;
  if (unequipBtn) {
    var ug = char.gear.filter(function (g) { return g.uid === unequipBtn.getAttribute("data-unequip"); })[0];
    if (ug && char.equipped[GEAR_DEFS[ug.def].slot] === ug.uid) {
      char.equipped[GEAR_DEFS[ug.def].slot] = null;
      sfx("click");
      refreshAfterGearChange("已卸下" + GEAR_DEFS[ug.def].name);
    }
    return;
  }
  var sellBtn = e.target.closest ? e.target.closest("[data-sell]") : null;
  if (sellBtn) {
    var sg = char.gear.filter(function (g) { return g.uid === sellBtn.getAttribute("data-sell"); })[0];
    if (sg && char.equipped[GEAR_DEFS[sg.def].slot] !== sg.uid) {
      if (bagSellArmUid !== sg.uid) {
        bagSellArmUid = sg.uid; sfx("click"); renderPanel(); return;
      }
      bagSellArmUid = null;
      char.gear = char.gear.filter(function (g) { return g.uid !== sg.uid; });
      char.silver += gearSellValue(sg);
      sfx("coin");
      pushChat("[背包] 賣出" + gearDisplayName(sg) + "，得到 " + gearSellValue(sg) + " 文。");
      refreshAfterGearChange("賣出" + gearDisplayName(sg) + " +" + gearSellValue(sg) + " 文");
    }
    return;
  }
  var pkBtn = e.target.closest ? e.target.closest("[data-pk]") : null;
  if (pkBtn) { togglePk(); return; }
  var travelBtn = e.target.closest ? e.target.closest("[data-travel]") : null;
  if (travelBtn) {
    var tz = travelBtn.getAttribute("data-travel");
    var cost = carriageCost(tz);
    if (zone !== "arena" && isSafeHere() && char.silver >= cost && tz !== zone) {
      char.silver -= cost;
      setPanel(false);
      var tdef = MAP_DEFS[tz];
      var sp = tdef.spawn || (tz === "city" ? SPAWN : { x: 1162, y: 300 });
      travelTo(tz, sp.x, sp.y, "馬車到達" + tdef.name);
    }
    return;
  }
  var bagFilterBtn = e.target.closest ? e.target.closest("[data-bagfilter]") : null;
  if (bagFilterBtn) { bagFilter = bagFilterBtn.getAttribute("data-bagfilter"); bagSellWhiteArm = false; bagSellArmUid = null; sfx("click"); renderPanel(); return; }
  var bagSortBtn = e.target.closest ? e.target.closest("[data-bagsort]") : null;
  if (bagSortBtn) { bagSort = bagSort === "quality" ? "slot" : "quality"; bagSellArmUid = null; sfx("click"); renderPanel(); return; }
  var sellWhiteBtn = e.target.closest ? e.target.closest("[data-sellwhite]") : null;
  if (sellWhiteBtn) {
    var whites = char.gear.filter(function (g) {
      return gearQuality(g) === 0 && (g.plus || 0) === 0 &&
        char.equipped[GEAR_DEFS[g.def].slot] !== g.uid;
    });
    if (!bagSellWhiteArm) { bagSellWhiteArm = true; sfx("click"); renderPanel(); return; }
    bagSellWhiteArm = false;
    var wTotal = whites.reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
    var wUids = {};
    whites.forEach(function (g) { wUids[g.uid] = true; });
    char.gear = char.gear.filter(function (g) { return !wUids[g.uid]; });
    char.silver += wTotal;
    sfx("coin");
    pushChat("[背包] 批量賣走 " + whites.length + " 件白裝，得到 " + wTotal + " 文。");
    refreshAfterGearChange("賣走 " + whites.length + " 件白裝 +" + wTotal + " 文");
    return;
  }
  var sellMatBtn = e.target.closest ? e.target.closest("[data-sellmat]") : null;
  if (sellMatBtn) {
    var mid2 = sellMatBtn.getAttribute("data-sellmat");
    if (matCount(mid2) > 0) {
      addMat(mid2, -1);
      char.silver += MAT_DEFS[mid2].sell;
      sfx("coin");
      refreshAfterGearChange("賣出" + MAT_DEFS[mid2].name + " +" + MAT_DEFS[mid2].sell + " 文");
    }
    return;
  }
  var washBtn = e.target.closest ? e.target.closest("[data-wash]") : null;
  if (washBtn) { washLuck(); renderPanel(); return; }
  var use = e.target.closest ? e.target.closest("[data-use]") : null;
  if (use && use.getAttribute("data-use") === "potion") {
    usePotion();
    renderPanel();
  } else if (use && use.getAttribute("data-use") === "mpPotion") {
    useMpPotion();
    renderPanel();
  }
});

// ---------- dialogue / quest / shop ----------
function openDialogue(name, text, options) {
  dlgOpen = true;
  document.body.classList.add("dialogue-open");
  if (joy) endJoy();
  $("dlgName").textContent = name;
  $("dlgText").textContent = text;
  var box = $("dlgOpts");
  box.innerHTML = "";
  options.forEach(function (opt) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "dlgBtn" + (opt.ghost ? " ghost" : "");
    b.textContent = opt.label;
    if (opt.disabled) b.disabled = true;
    b.addEventListener("click", function () { sfx("click"); opt.fn(); });
    box.appendChild(b);
  });
  els.dialogue.classList.remove("hidden");
}
function clearDlgCats() {
  var bars = document.querySelectorAll(".mxDlgCats, .mxDlgFoot");
  for (var i = 0; i < bars.length; i++) bars[i].remove();
  var dlg = document.getElementById("dialogue");
  if (dlg) dlg.classList.remove("mxDlgShop");
  if (typeof mxDlgSig !== "undefined") mxDlgSig = "";
}
function closeDialogue() {
  dlgOpen = false;
  document.body.classList.remove("dialogue-open");
  clearDlgCats();
  var box = $("dlgOpts");
  if (box) box.innerHTML = "";
  els.dialogue.classList.add("hidden");
}
function setStage(stage) {
  char.quest.stage = stage;
  renderTracker();
  persist();
}
function examFee() {
  if (char.furyLayer > 0) return 0;
  return char.exam.attempts === 0 ? 0 : EXAM_RETRY_FEE;
}
var NOTICE_BOARDS = {
  city: { x: 680, y: 1140, title: "蘭州告示",
    text: "蘭州城告示：南門出城就係蘭州郊，木橋過河去野狼嶺同玉門關。懸賞榜喺廣場南邊，接榜打怪有銀有經驗；演武使秦教頭喺振威武館，買咗秘籍要考演武先放得出。馬車只喺安全區搭，野外返城就經木橋向西、再向北入北門。城內唔准動手，江湖人唔會自動鎖定。" },
  zhengzhou: { x: 560, y: 790, title: "鄭州告示",
    text: "鄭州告示：比武教頭雷震喺比武場，招募使小滿喺招賢館，知府喺府衙前。東邊路口去黃河渡口，西邊返華清池。馬車只喺安全區搭。" }
};
function noticeInteract() {
  var nb = NOTICE_BOARDS[zone];
  if (!nb) return null;
  if (!nb._obj) nb._obj = { def: { name: "告示" }, x: nb.x, y: nb.y, role: "notice", fixed: true, notice: nb };
  return nb._obj;
}
function talkTo(npc) {
if (!char || dead) return;
if (npc.role === "notice" && npc.notice) {
  openDialogue(npc.notice.title, npc.notice.text, [{ label: "睇完啦", fn: closeDialogue }]);
  return;
}
if (m7Talk(npc)) return;
if (m6Talk(npc)) return;
  var q = char.quest;
  if (npc.role === "quest") {
    if (q.stage === 0) {
      openDialogue("里正周伯",
        char.name + "，嚟得啱好。城外蘭州郊啲小呆呆越嚟越多，阻住商隊條路。你去打 5 隻小呆呆返嚟，我俾 300 文你去買本秘籍傍身。",
        [
          { label: "接任務", fn: function () {
              q.kills = 0; setStage(1);
              openDialogue("里正周伯", "好膽識！由南門出城就係蘭州郊。記住，城內安全區唔准動手，出到城先撳普攻打怪。打唔過就打坐回氣，或者跑返入城。",
                [{ label: "知道啦", fn: closeDialogue }]);
            } },
          { label: "遲啲先", ghost: true, fn: closeDialogue }
        ]);
    } else if (q.stage === 1) {
      openDialogue("里正周伯", "小呆呆打咗 " + Math.min(q.kills, 5) + "/5 隻。南門出城，成群嗰啲綠色就係。血唔夠就打坐，唔好惹紫色大呆呆住。",
        [{ label: "繼續去打", fn: closeDialogue }]);
    } else if (q.stage === 2) {
      openDialogue("里正周伯", "打得好！呢度 300 文，攞去書籍商人沈掌櫃嗰度買本《旋風斬》秘籍（200 文，夠俾仲有找），學識群攻先闖得遠。佢喺字畫攤東邊。",
        [{ label: "交任務 · 領 300 文", fn: function () {
            char.silver += 300;
            gainExp(40);
            setStage(char.learnedWhirl ? 4 : 3);
            sfx("coin");
            pushChat("[任務] 交任務完成，得到 300 文。");
            renderHud();
            openDialogue("里正周伯", char.learnedWhirl
              ? "原來你已經學識旋風斬，後生可畏。去振威武館搵演武使秦教頭報到啦。"
              : "沈掌櫃喺東邊字畫攤附近，頭上有感嘆號。買完秘籍即刻學識，唔使等。",
              [{ label: "多謝里正", fn: closeDialogue }]);
          } }]);
    } else if (q.stage === 3) {
      openDialogue("里正周伯", "去東邊搵書籍商人沈掌櫃買《旋風斬》，200 文啫，啱啱俾你嘅 300 文夠俾，仲有找。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 4) {
      openDialogue("里正周伯", "去振威武館搵演武使秦教頭，佢會同你講演武嘅規矩。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 5) {
      openDialogue("里正周伯", char.furyManual
        ? "聽講你食咗《怒劈華山》，而家 0 層。唔好心急，食書唔等於識招，去秦教頭考過演武先放得出。"
        : "第二章開始啦。沈掌櫃新入咗《怒劈華山》，1000 文。買書食咗都只係 0 層，要考演武先學得成，記住。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 6) {
      openDialogue("里正周伯",
        "好！考過演武，怒劈華山一出仲暈到人，蘭州後生有出息。廣場南邊新立咗懸賞榜，你去睇吓，接榜打怪有銀有經驗，仲可以儲技能點。",
        [{ label: "去睇懸賞榜", fn: function () {
            setStage(7);
            closeDialogue();
          } }]);
    } else if (q.stage === 7) {
      openDialogue("里正周伯", "懸賞榜喺廣場南邊，木牌嗰度就係。睇完榜，返嚟話我知邊張啱你。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 8) {
      openDialogue("里正周伯", "大呆呆打咗 " + Math.min(q.kills, 3) + "/3 隻。紫色嗰啲血厚，記得用旋風斬清小怪，怒劈華山暈住大嘅再補刀。",
        [{ label: "繼續去打", fn: closeDialogue }]);
    } else if (q.stage === 9) {
      openDialogue("里正周伯", "三隻大呆呆都俾你收拾咗，商隊條路通晒。呢度 600 文、回氣丹三支，仲有技能點，攞去升被動啦。",
        [{ label: "交任務 · 領獎勵", fn: function () {
            char.silver += 600;
            char.potionsMp += 3;
            char.skillPoints += 30;
            gainExp(200);
            setStage(10);
            sfx("quest");
            pushChat("[任務] 第二章完成！得到 600 文、回氣丹 ×3、技能點 30。");
            renderHud(); renderSkills();
            openDialogue("里正周伯", "之後懸賞榜日日有榜，野狼嶺亦開咗路。演武場仲有挑戰模式，考自己手勢就去搵秦教頭。",
              [{ label: "多謝里正", fn: closeDialogue }]);
          } }]);
    } else if (q.stage === 10) {
      openDialogue("里正周伯",
        "第三章啦，西邊條商路要人護送。玉門關、鳴沙山月牙泉、塔爾寺、華清池，一站一站去，學識換武器、學內功。" +
        "廣場東南馬車夫阿福有車去玉門關；唔想俾錢就出南門，蘭州郊東邊路口自己行過去。",
        [{ label: "接第三章 · 去玉門關", fn: function () {
            setStage(11);
            closeDialogue();
          } },
         { label: "遲啲先", ghost: true, fn: closeDialogue }]);
    } else if (q.stage >= 11 && q.stage <= 18) {
      var hints = { 11: "去玉門關啦，阿福架車喺廣場東南。", 12: "玉門驛站驛丞老馬等緊你，學換武器。",
        13: "用新武器打沙蠍同刀客，唔好淨係用刀。", 14: "去月牙泉搵阿月學內功。",
        15: "放一次金鐘護體，技能頁二。", 16: "塔爾寺雪猿傀儡，嗰邊開始有人開紅，小心。",
        17: "華清黃虎係頭目，血厚攻高，記得開金鐘、帶藥。", 18: "開紅擊退蒙面人，之後返嚟報喜。" };
      openDialogue("里正周伯", hints[q.stage] || "西行小心啲。", [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 19) {
      openDialogue("里正周伯",
        "好！黃虎除咗，蒙面人退咗，你仲學識開紅同收刀。呢度 2500 文、技能點 80，仲有本《吐納回元》送你——" +
        "如果已經買咗就折現。惡名記得返城慢慢退，唔好變紅名俾捕快追。",
        [{ label: "交第三章 · 領獎勵", fn: function () {
            char.silver += 2500;
            char.skillPoints += 80;
            var tuna = skillState("tuna");
            if (!tuna.manual) { tuna.manual = true; pushChat("[任務] 得到《吐納回元》秘籍（0 層，去考演武）。"); }
            else char.silver += 800;
            gainExp(1200);
            setStage(20);
            sfx("quest");
            pushChat("[任務] 第三章完成！得到 2500 文、技能點 80。");
            renderHud(); renderSkills();
            openDialogue("里正周伯", "之後就係你自己嘅江湖：六武器任揀、內功五行、懸賞榜日日有。想再勁啲，去西南鐵匠鋪搵老魯學打造，第四章等緊你。",
              [{ label: "多謝里正", fn: closeDialogue }]);
          } }]);
    } else {
      openDialogue("里正周伯", "西行條路通晒啦。懸賞、演武、練層數，夠你忙。打造去西南鐵匠鋪搵老魯，惡名高就返城瞓吓慢慢退。" +
        ((typeof mx15NpcContextLine === "function" && mx15NpcContextLine()) ? " " + mx15NpcContextLine() : ""),
        [{ label: "唔使客氣", fn: closeDialogue }]);
    }
    return;
  }
  if (npc.role === "shop") { openGenericShop(npc.def.name, ""); return; }
  if (npc.role === "bounty") { openBountyBoard(""); return; }
  if (npc.role === "yanwu") { talkYanwu(); return; }
  if (npc.role === "carriage") { openCarriage(""); return; }
  if (npc.role === "guide") { talkGuide(npc); return; }
  if (npc.role === "smith") { talkSmith(npc.def.name); return; }
  var lines = FLAVOUR[npc.def.name] || ["江湖路遠，小心啲。"];
  var idx = npcTalkCounts[npc.def.name] || 0;
  npcTalkCounts[npc.def.name] = idx + 1;
  var ctxLine = (typeof mx15NpcContextLine === "function") ? mx15NpcContextLine() : "";
  openDialogue(npc.def.name, lines[idx % lines.length] + (ctxLine && idx % 2 === 0 ? " " + ctxLine : ""), [
    { label: "告辭", fn: closeDialogue }
  ]);
}
function talkGuide(npc) {
  var q = char.quest;
  if (zone === "yumen") {
    if (q.stage <= 12) {
      var freeGear = { blade: "wood_sword", sword: "sword_wood", spear: "spear_wood",
        fist: "fist_cloth", bow: "bow_basic", dart: "dart_basic" };
      var opts = WEAPON_ORDER.map(function (wt) {
        var gearId = freeGear[wt];
        return { label: "揀" + WEAPON_TYPES[wt].name + "（免費試用）", fn: function () {
          var oldGear = equippedGear(char, "weapon");
          var oldName = oldGear ? gearDisplayName(oldGear) : null;
          if (!char.gear.some(function (g) { return g.def === gearId; })) {
            var g = makeGear(gearId); char.gear.push(g); char.equipped.weapon = g.uid;
          } else {
            var owned = char.gear.filter(function (g) { return g.def === gearId; })[0];
            char.equipped.weapon = owned.uid;
          }
          char.quest.kills = 0;
          setStage(13);
          hudCache = ""; persist(); renderHud(); renderSkills();
          pushChat("[任務] 第三章：已換" + WEAPON_TYPES[wt].name + "，技能頁一自動換招。" +
            (oldName && oldGear.uid !== char.equipped.weapon
              ? "舊武器《" + oldName + "》仲喺背包，開選單 → 背包撳「裝備」就換得返。" : "") +
            "打倒沙蠍／刀客 3 隻。");
          openDialogue("驛丞老馬",
            "好，拎住把" + WEAPON_TYPES[wt].name + "。記住：換武器就換招式，技能頁一自動跟住；" +
            (oldName && oldGear.uid !== char.equipped.weapon
              ? "你之前把《" + oldName + "》冇唔見，仲喺背包，隨時開選單 → 背包撳「裝備」換返。" : "") +
            "刀劍槍拳吃力量，弓暗器吃敏捷；用得多熟練升，傷害跟住升。去打 3 隻沙蠍或者刀客試手，安全區出面就係。",
            [{ label: "去試手", fn: closeDialogue }]);
        } };
      });
      opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
      openDialogue("驛丞老馬",
        "里正叫你嚟？江湖冇職業，六種武器任揀：刀重、劍衡、槍長、拳快、弓暗器遠程。" +
        "我送你一把基本武器試吓，六種任揀。換咗都唔會刪你舊武器，舊嗰把會留喺背包隨時換返。之後商店有得買更好嘅，秘籍食咗要考演武先放得出。",
        opts);
      return;
    }
    openDialogue("驛丞老馬", q.stage === 13
      ? "沙蠍會衝鋒，見到頭上「!」就閃開；刀客識遠程，埋身打佢。打夠 3 隻就去月牙泉。"
      : "玉門關風沙大。兵器商胡三有弓、暗器同內功秘籍，懸賞榜喺安全區東邊。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return;
  }
  if (zone === "mingsha") {
    if (q.stage === 14) {
      var st = skillState("jinzhong");
      if (!st.manual) st.manual = true;
      if (st.layer === 0) st.layer = 1;
      syncLegacySkills(char);
      setStage(15);
      persist(); renderSkills();
      pushChat("[任務] 阿月傳授《金鐘護體》1 層。撳技能頁切到第二頁，放一次試吓。");
      openDialogue("守泉人阿月",
        "月牙泉日頭有白鷺蘆葦精，夜晚換夜蝠月影狼，約三分鐘一輪。我傳你《金鐘護體》：護體上限加四成兼補滿，攻擊附金，金克木。" +
        "切去技能頁二放一次俾我睇。其他內功——吐納、紅蓮火、雪燕水——商店有秘籍，食咗要考演武。",
        [{ label: "試放金鐘護體", fn: closeDialogue }]);
      return;
    }
    openDialogue("守泉人阿月", moonNight
      ? "而家夜晚，夜蝠會衝鋒、月影狼血厚。泉邊安全區休息吓先。"
      : "日頭蘆葦精識施法，企遠啲打或者暈住佢。藥材商蘇婆有火功秘籍。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return;
  }
  if (zone === "taer") {
    openDialogue("知客僧慧明", q.stage === 16
      ? "雪猿力大、傀儡施法、寒鴉遠程。塔爾寺開始有人開紅打江湖人——你未學開紅之前，唔好惹蒙面人。打夠 3 隻就去華清池。"
      : "塔爾寺清淨地，安全區唔准動手。法器商有水功、金功秘籍。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return;
  }
  if (zone === "huaqing") {
    openDialogue("行宮管事", q.stage === 17
      ? "華清黃虎喺東邊溫泉一帶，頭目級：血厚、會衝鋒、殘血發狂。開金鐘、帶夠藥先去。打贏佢，小心有人埋伏。"
      : q.stage === 18
        ? "蒙面人未退！開紅先打得佢哋：選單 → 角色 → 開紅掣。打贏返蘭州向里正報喜。"
        : "華清池溫泉養人，珍寶商玉娘有各武器頂級貨同第三招秘籍。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return;
  }
  openDialogue(npc.def.name, "江湖路遠，小心啲。", [{ label: "告辭", fn: closeDialogue }]);
}