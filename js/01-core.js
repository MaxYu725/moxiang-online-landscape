/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */

"use strict";
var MAP_W = 2400;
var MAP_H = 1600;
// 第十七輪地圖加大：野外圖 3400x2300（約 2.04 倍面積）、城鎮向東加街區
// 3200x1600（鄭州再向南 3200x2000）。擴展向東／南，原有建築、NPC、
// 傳送、存檔座標全部不變，唔會卡牆；新區內容喺 mx17 層生成。
var ZONE_SIZE = { city: [3200, 1600], wild: [3400, 2300], zhengzhou: [3200, 2000],
  arena: [2400, 1600],
  // social-4：茶館內景＋七個同遊景點係獨立安全小地圖，唔再借舊地圖加框
  mxtea: [1560, 1080], mxyueya: [1680, 1120], mxfengchan: [1680, 1120],
  mxwanghai: [1680, 1120], mxyeshi: [1680, 1120], mxmogao: [1680, 1120],
  mxhuanghe: [1680, 1120], mxhuaqing: [1680, 1120] };
function mapW(z) { var v = ZONE_SIZE[z || (typeof zone !== "undefined" ? zone : "city")]; return v ? v[0] : 3400; }
function mapH(z) { var v = ZONE_SIZE[z || (typeof zone !== "undefined" ? zone : "city")]; return v ? v[1] : 2300; }
// mx17 寶箱／高台／路牌數據要喺 loadSave 之前存在：存檔載入時 unstuck／
// 小地圖等早期 render 會經 hoisted 函數讀佢哋，未宣告會成頁爆。
var MX17_CHESTS = {}, MX17_PLATFORMS = {}, MX17_SIGNS = {};
var SPAWN = { x: 1160, y: 1030 };
// 演武出場點：振威武館門前空地（舊點 1612,665 落喺字畫攤碰撞框入面，會卡死）
var ARENA_EXIT = { x: 1500, y: 575 };
var BUILDINGS = [
  { x: 1020, y: 70, w: 360, h: 150, sign: "蘭州城", roof: "#8c4a2f", roofDark: "#6e3822", wall: "#d8c49a" },
  { x: 280, y: 300, w: 350, h: 225, sign: "悅來客棧", roof: "#b03a2e", roofDark: "#8c2b21", wall: "#f3e5c3" },
  { x: 740, y: 255, w: 285, h: 205, sign: "回春藥鋪", roof: "#2e7d74", roofDark: "#216158", wall: "#f6ecd2" },
  { x: 1430, y: 270, w: 365, h: 240, sign: "振威武館", roof: "#31556e", roofDark: "#23404f", wall: "#efe0bd" },
  { x: 1910, y: 315, w: 305, h: 215, sign: "雜貨鋪", roof: "#c97b2d", roofDark: "#a35f1f", wall: "#f3e5c3" },
  { x: 360, y: 1030, w: 330, h: 225, sign: "鐵匠鋪", roof: "#5d4a3a", roofDark: "#46382c", wall: "#e9d9b8" },
  { x: 1520, y: 1045, w: 345, h: 235, sign: "錢莊", roof: "#7a3b4f", roofDark: "#5e2c3c", wall: "#f6ecd2" },
  { x: 1975, y: 1005, w: 305, h: 215, sign: "聽雨茶館", roof: "#4a7a3a", roofDark: "#38602c", wall: "#f3e5c3" }
];
var STALLS = [
  { x: 660, y: 905, w: 120, h: 62, color: "#c0392b", label: "包子" },
  { x: 820, y: 905, w: 120, h: 62, color: "#2e7d74", label: "布匹" },
  { x: 1400, y: 640, w: 120, h: 62, color: "#c97b2d", label: "糖葫蘆" },
  { x: 1560, y: 640, w: 120, h: 62, color: "#31556e", label: "字畫" },
  { x: 300, y: 640, w: 120, h: 62, color: "#7a3b4f", label: "首飾" }
];
var TREES = [
  [140, 180, 46],
  [520, 150, 40],
  [900, 140, 48],
  [1560, 130, 42],
  [1960, 170, 50],
  [2280, 140, 44],
  [120, 620, 42],
  [700, 590, 38],
  [1080, 560, 44],
  [1880, 620, 40],
  [2290, 600, 48],
  [150, 980, 46],
  [850, 1180, 40],
  [1380, 1260, 46],
  [2280, 980, 42],
  [220, 1420, 50],
  [640, 1400, 42],
  [1020, 1460, 48],
  [1460, 1430, 40],
  [1880, 1400, 46],
  [2260, 1440, 44],
  [480, 760, 34],
  [2140, 745, 36],
  [90, 1240, 40],
  [1180, 330, 36]
].map(([x, y, r], i) => ({ x: x ?? 0, y: y ?? 0, r: r ?? 40, tone: i % 3 }));
var LANTERNS = [
  [240, 700],
  [560, 700],
  [880, 700],
  [1335, 745],
  [1760, 700],
  [2080, 700],
  [240, 905],
  [560, 905],
  [1760, 905],
  [2080, 905],
  [1060, 420],
  [1055, 1245],
  [1265, 420],
  [1280, 1245]
].map(([x, y]) => ({ x: x ?? 0, y: y ?? 0 }));
var WELL = { x: 880, y: 1010, r: 44 };
var NPC_DEFS = [
  { name: "賣花阿婆", robe: "#8e5aa8", sash: "#f2d16b", homeX: 980, homeY: 800, radius: 190 },
  { name: "挑擔貨郎", robe: "#3a7ca5", sash: "#e8e0c8", homeX: 1500, homeY: 800, radius: 320 },
  { name: "巡城捕快", robe: "#31556e", sash: "#c0392b", homeX: 1160, homeY: 620, radius: 260 },
  { name: "書生柳文", robe: "#e8e0c8", sash: "#31556e", homeX: 2050, homeY: 800, radius: 240 },
  { name: "鏢師鐵牛", robe: "#6e4a2f", sash: "#c0392b", homeX: 520, homeY: 800, radius: 280 },
  { name: "茶館小二", robe: "#4a7a3a", sash: "#f3e5c3", homeX: 2050, homeY: 950, radius: 150 },
  { name: "算命先生", robe: "#4a4a5a", sash: "#f2d16b", homeX: 760, homeY: 800, radius: 170 },
  { name: "舞劍少女", robe: "#d96a8a", sash: "#ffffff", homeX: 1160, homeY: 1150, radius: 220 },
  { name: "里正周伯", robe: "#7a5a34", sash: "#f2d16b", homeX: 1035, homeY: 905, radius: 0, role: "quest", fixed: true },
  { name: "書籍商人沈掌櫃", robe: "#2e7d74", sash: "#f6ecd2", homeX: 1652, homeY: 762, radius: 0, role: "shop", fixed: true },
  { name: "演武使秦教頭", robe: "#8c2b21", sash: "#2b2118", homeX: 1612, homeY: 565, radius: 0, role: "yanwu", fixed: true },
  { name: "懸賞榜", robe: "#6e4a2f", sash: "#f2d16b", homeX: 1355, homeY: 945, radius: 0, role: "bounty", fixed: true },
  { name: "馬車夫阿福", robe: "#7a4a2f", sash: "#f2d16b", homeX: 1520, homeY: 1080, radius: 0, role: "carriage", fixed: true },
  { name: "鐵匠老魯", robe: "#5d4a3a", sash: "#c0392b", homeX: 525, homeY: 1315, radius: 0, role: "smith", fixed: true },
  { name: "比武教頭", robe: "#8c2b21", sash: "#f2d16b", homeX: 1845, homeY: 640, radius: 0, role: "duel", fixed: true }
];
// ===== 蘭州城／蘭州郊地圖美術 v1.1 整合 =====
// 素材邏輯格 64、PNG 2x；物件以底部中心錨點繪製。預覽圖入面建築／樹木
// 相對 1.5 格高角色嘅比例約為素材邏輯尺寸嘅 1.55 倍（原生尺寸棵樹會矮過角色），
// 故物件統一以 LZ_S 縮放，碰撞框同前景排序線同步縮放。
var LZ_S = 1.55;
// 木橋幾何（蘭州郊）：橋圖 512x256、錨點底部中心。圖入面北欄約 oy108-128、
// 橋面木板 oy128-195、南欄 oy192-208；錨點 y=939 時橋面中心正對東西土徑 y=866，
// 腳底可行帶 850-882 企喺木板中間，北欄喺腳後、南欄喺腳前。
var LZ_BRIDGE = { x: 1632, y: 939, deckY: 866, bandTop: 854, bandBot: 878,
  westX: 1400, eastX: 1865, sliceOy: 186 };
function lzOnDeck(x, y) {
  return x > 1440 && x < 1825 && y >= LZ_BRIDGE.bandTop && y <= LZ_BRIDGE.bandBot;
}
function lzInRiver(x, y) {
  var span = lzRiverSpan(Math.floor(y / 64));
  return x > span[0] * 64 - 6 && x < (span[1] + 1) * 64 + 6 && !lzOnDeck(x, y);
}
// 入水保險：任何實體（玩家／怪／江湖人／隊友）企入河，即刻拉返最近河岸空位
function lzPullOutOfRiver(ent) {
  if (!ent || typeof zone === "undefined" || zone !== "wild" || !lzInRiver(ent.x, ent.y)) return false;
  var span = lzRiverSpan(Math.floor(ent.y / 64));
  var bankX = ent.x < LZ_BRIDGE.x ? span[0] * 64 - 56 : (span[1] + 1) * 64 + 56;
  var spot = (typeof findFreeSpot === "function") ? findFreeSpot(bankX, ent.y, "wild") : null;
  ent.x = spot ? spot.x : bankX;
  ent.y = spot ? spot.y : ent.y;
  if ("tx" in ent) { ent.tx = ent.x; ent.ty = ent.y; }
  return true;
}
// 過河引導：目標喺河對岸就先行去橋頭、再沿橋面帶過河，唔好直線衝入水／欄杆。
// 回傳引導點，唔需要引導就回傳 null。
function lzBridgeSteer(ex, ey, tx, ty) {
  if (typeof zone !== "undefined" && typeof B2_ZONES !== "undefined" && B2_ZONES[zone]) {
    return b2Steer(ex, ey, tx, ty);
  }
  if (typeof zone === "undefined" || zone !== "wild") return null;
  var westEntry = { x: LZ_BRIDGE.westX, y: LZ_BRIDGE.deckY };
  var eastEntry = { x: LZ_BRIDGE.eastX, y: LZ_BRIDGE.deckY };
  var tWest0 = tx < 1455, tEast0 = tx > 1710;
  if (ex > 1380 && ex < 1885 && ey > 815 && ey < 915) {
    // 橋區入面：沿橋面中心線行去目標嗰邊橋頭，唔好斜切欄杆卡喺橋頭角
    if (tWest0 && ex > 1440) return westEntry;
    if (tEast0 && ex < 1825) return eastEntry;
    if (tx > 1455 && tx < 1710 && (ty < 820 || ty > 912)) {
      return tx < LZ_BRIDGE.x ? westEntry : eastEntry;
    }
    return null;
  }
  var eWest = ex < 1455, eEast = ex > 1710;
  var tWest = tx < 1455, tEast = tx > 1710;
  if ((eWest && tEast) || (eEast && tWest)) {
    var entry = eWest ? westEntry : eastEntry;
    if (Math.hypot(entry.x - ex, entry.y - ey) > 30) return entry;
    return eWest ? eastEntry : westEntry;
  }
  // 目標企喺橋面、自己喺橋外：先對準橋頭入橋面帶
  if (lzOnDeck(tx, ty) && (ex <= 1440 || ex >= 1825) &&
      (ey < LZ_BRIDGE.bandTop || ey > LZ_BRIDGE.bandBot)) {
    return ex < LZ_BRIDGE.x ? westEntry : eastEntry;
  }
  return null;
}
var LZ_IMG = {};
var LZ_READY = false;
var LZ_GROUND = {};
var LZ_PROPS_CACHE = {};
var LZ_RECTS = {};
var LABEL_RECTS = []; // 每幀名牌／招牌佔位，防重疊
var LZ_OCCLUDED = false; // 玩家俾前景遮住（名牌要重繪）
function placeLabel(x, cy, w, h, priority) {
  var offs = [0, -24, -48, -72, -96, 24, -120, 48];
  var bestOff = null, bestOverlap = Infinity;
  for (var i = 0; i < offs.length; i++) {
    var r = { x: x - w / 2 - 2, y: cy + offs[i] - h / 2 - 2, w: w + 4, h: h + 4 };
    var overlap = 0;
    for (var j = 0; j < LABEL_RECTS.length; j++) {
      var o = LABEL_RECTS[j];
      var ox = Math.min(r.x + r.w, o.x + o.w) - Math.max(r.x, o.x);
      var oy = Math.min(r.y + r.h, o.y + o.h) - Math.max(r.y, o.y);
      if (ox > 0 && oy > 0) overlap += ox * oy;
    }
    if (overlap === 0) { LABEL_RECTS.push(r); return cy + offs[i]; }
    if (overlap < bestOverlap) { bestOverlap = overlap; bestOff = offs[i]; }
  }
  if (!priority) return null; // 非目標重複名牌：寧願唔顯示都唔疊字
  var r2 = { x: x - w / 2 - 2, y: cy + bestOff - h / 2 - 2, w: w + 4, h: h + 4 };
  LABEL_RECTS.push(r2);
  return cy + bestOff;
}
function lzReady() { return LZ_READY; }
function lzHash(tx, ty, salt) {
  var h = (tx * 73856093) ^ (ty * 19349663) ^ ((salt || 0) * 83492791);
  return (h >>> 0) % 997;
}
function lzRiverSpan(ty) {
  // 河道左右界（格）：長段緩彎＋成段闊窄，橋段 ty12-15 保持 24-26
  var t = [[25,27],[25,27],[25,27],[25,27],
           [24,26],[24,27],[24,27],[24,26],
           [23,25],[23,25],[23,25],[23,25],
           [24,26],[24,26],[24,26],[24,26],
           [25,27],[25,27],[24,27],[24,27],
           [24,26],[24,25],[24,25],[24,26],[24,26]];
  return t[Math.max(0, Math.min(24, ty))];
}
function lzMat(zone, tx, ty) {
  tx = Math.max(0, Math.min(Math.ceil(mapW(zone) / 64) - 1, tx));
  ty = Math.max(0, Math.min(Math.ceil(mapH(zone) / 64) - 1, ty));
  if (zone === "city") {
    if (tx >= 16 && tx <= 18 && ty >= 3) return "stone";            // 南北大街通南門
    if (ty >= 11 && ty <= 13 && tx >= 1) return "stone";             // 東西大街通東市
    if (tx >= 38) {                                                  // 東市新街區
      if (ty <= 2 || ty >= 23) return "grass";
      if (tx === 41 || tx === 42 || tx === 46 || tx === 47) return "stone"; // 南北橫街
      if (ty === 6 || ty === 17) return "stone";                      // 東西橫街
      return "plaza";
    }
    if (tx >= 4 && tx <= 33 && ty >= 4 && ty <= 21) return "plaza";
    if (tx >= 3 && tx <= 34 && ty >= 3 && ty <= 22) return "stone";  // 廣場外圈石板
    return "grass";
  }
  // 蘭州郊（河道有彎位：橋段 ty11-15 保持直，方便過橋）
  var span = lzRiverSpan(ty);
  if (tx >= span[0] && tx <= span[1]) return "water";                // 河道
  if (tx >= 4 && tx <= 8 && ty >= 15 && ty <= 18) return "pond";     // 圓池套件範圍
  if (tx >= 16 && tx <= 18 && ty <= 14) return "dirt";               // 城門南下土徑
  if (ty >= 12 && ty <= 14) return "dirt";                           // 東西土徑（橋面跨河）
  if (tx >= 9 && tx <= 11 && ty >= 14) return "dirt";                // 西南分支通南澤
  if (tx >= 28 && ty >= 14 && ty <= 22) return "dirt";               // 野狼嶺分支
  if (tx >= 28 && tx <= 30 && ty >= 23) return "dirt";               // 南嶺土徑
  if (ty >= 29 && ty <= 31 && tx >= 9) return "dirt";                // 南邊東西土徑
  if (tx >= 43 && tx <= 45 && ty >= 12) return "dirt";               // 東林南北土徑
  if (tx === span[0] - 1 || tx === span[1] + 1) return "sand";       // 河岸沙地跟河彎
  return "grass";
}
function lzGroundId(mat, tx, ty) {
  if (mat === "grass") return "lanzhou_ground_grass_0" + (lzHash(tx, ty, 1) % 3 + 1);
  if (mat === "stone") return "lanzhou_ground_stone_0" + (lzHash(tx, ty, 2) % 3 + 1);
  if (mat === "plaza") return "lanzhou_ground_plaza_0" + (lzHash(tx, ty, 3) % 3 + 1);
  if (mat === "dirt") return "lanzhou_ground_dirt_01";
  if (mat === "sand") return "lanzhou_ground_sand_01";
  return "lanzhou_ground_water_01";
}
function lzTransId(base, target, mask) {
  var suffix = "_" + (mask < 10 ? "0" : "") + mask;
  var bases = [base, "grass", "dirt", "stone"];
  for (var i = 0; i < bases.length; i++) {
    var id = "lanzhou_transition_" + bases[i] + "_to_" + target + suffix;
    if (LZ_ART.images[id]) return id;
  }
  return null;
}
function lzDrawTile(g, id, tx, ty) {
  var img = LZ_IMG[id];
  if (img) g.drawImage(img, tx * 64, ty * 64, 64, 64);
}
function lzProp(id, x, y, label, labelDy, extra) {
  var p = { id: "lanzhou_" + id, x: x, y: y, label: label || null, labelDy: labelDy || -96 };
  if (extra) for (var k in extra) p[k] = extra[k];
  return p;
}
function lzProps(zone) {
  if (LZ_PROPS_CACHE[zone]) return LZ_PROPS_CACHE[zone];
  var list = [];
  var treeTypes = ["nature_broadleaf_01", "nature_poplar_01", "nature_willow_01", "nature_pine_01"];
  if (zone === "city") {
    // 建築對應現有 NPC 服務／招牌（錨點跟舊建築中心同牆腳）
    list.push(lzProp("building_residence_02", 1200, 232, "蘭州城"));
    list.push(lzProp("building_residence_02", 455, 532, "悅來客棧"));
    list.push(lzProp("building_residence_01", 882, 467, "回春藥鋪", -64));
    list.push(lzProp("building_residence_02", 1612, 517, "振威武館"));
    list.push(lzProp("building_bookshop_01", 2062, 537, "書店"));
    list.push(lzProp("building_blacksmith_01", 525, 1262, "鐵匠鋪"));
    list.push(lzProp("building_bank_01", 1692, 1287, "錢莊"));
    list.push(lzProp("building_residence_02", 2127, 1227, "聽雨茶館"));
    list.push(lzProp("building_residence_01", 300, 350, "民居", -64));
    list.push(lzProp("building_residence_01", 2280, 350, "民居", -64));
    list.push(lzProp("building_residence_01", 2280, 760, "雜貨鋪", -64));
    list.push(lzProp("building_residence_01", 300, 1450, "民居", -64));
    list.push(lzProp("building_residence_01", 2100, 1450, "民居", -64));
    // 攤檔（舊位置）
    list.push(lzProp("building_bun_stall_01", 720, 967, "包子", -60));
    list.push(lzProp("building_cloth_stall_01", 880, 967, "布匹", -60));
    list.push(lzProp("building_bun_stall_01", 1460, 702, "糖葫蘆", -88, { labelX: -34 }));
    list.push(lzProp("building_painting_stall_01", 1620, 702, "字畫", -88, { labelX: 34 }));
    list.push(lzProp("building_cloth_stall_01", 360, 702, "首飾", -60));
    // 南城牆＋城門（對準現有南門傳送 x=1162）；北牆圍城
    [140, 410, 680, 950, 1420, 1690, 1960, 2230].forEach(function (wx) {
      list.push(lzProp("building_city_wall_01", wx, 1596));
      list.push(lzProp("building_city_wall_01", wx, 64));
    });
    list.push(lzProp("building_city_wall_01", 1162, 64));
    list.push(lzProp("building_city_gate_01", 1162, 1596, "蘭州郊", -104));
    // 告示／懸賞／井／路牌
    list.push(lzProp("object_notice_board_01", 680, 1140, "告示", -84));
    list.push(lzProp("object_bounty_board_01", 1355, 945, "懸賞榜", -84, { npcBoard: true }));
    list.push(lzProp("object_well_01", 880, 1080));
    list.push(lzProp("object_signpost_01", 940, 1180, null, 0, { sign: ["蘭州城", "南門 → 蘭州郊"] }));
    TREES.forEach(function (t, i) {
      list.push(lzProp(treeTypes[i % 4], t.x, t.y + 8));
    });
    LANTERNS.forEach(function (l) {
      list.push(lzProp("object_lantern_post_01", l.x, l.y + 4));
    });
    [[340, 545, 0], [585, 545, 1], [770, 480, 1], [1005, 480, 0], [1495, 530, 0], [1745, 530, 1],
     [1955, 550, 1], [2190, 550, 0], [395, 1275, 1], [665, 1275, 0], [1555, 1300, 0], [1840, 1300, 1],
     [1995, 1245, 0], [2270, 1245, 1], [635, 980, 0], [965, 980, 1], [1080, 1450, 1], [1300, 1450, 0]
    ].forEach(function (c) {
      list.push(lzProp(c[2] ? "object_barrel_01" : "object_crate_01", c[0], c[1]));
    });
  } else {
    // 蘭州郊：北城門＋城牆（對準傳送點）、河上木橋、路牌
    [140, 410, 680, 950, 1420, 1690, 1960, 2230].forEach(function (wx) {
      list.push(lzProp("building_city_wall_01", wx, 112));
    });
    list.push(lzProp("building_city_gate_01", 1162, 112, "蘭州城 ↑ 回城", -104));
    list.push(lzProp("object_bridge_01", LZ_BRIDGE.x, LZ_BRIDGE.y));
    list.push(lzProp("object_signpost_01", 1360, 330, null, 0, { sign: ["↑ 蘭州城 · 回城", "北門傳送 · 行入城門"] }));
    list.push(lzProp("building_residence_01", 320, 740, "獵戶小屋", -64));
    list.push(lzProp("building_bun_stall_01", 1950, 760, "包子", -60));
    list.push(lzProp("object_signpost_01", 1850, 1070, null, 0, { sign: ["野狼嶺", "Lv.8–12 · 小心野狼"] }));
    list.push(lzProp("object_signpost_01", mapW("wild") - 150, 800, null, 0, { sign: ["玉門關 →", "Lv.6–10"] }));
    list.push(lzProp("object_signpost_01", 1400, 790, null, 0, { sign: ["木橋 →", "野狼嶺 · 玉門關"] }));
    list.push(lzProp("object_signpost_01", 1985, 985, null, 0, { sign: ["返蘭州城", "經木橋向西再向北"] }));
    list.push(lzProp("object_lantern_post_01", 1020, 220));
    list.push(lzProp("object_lantern_post_01", 1305, 220));
    list.push(lzProp("object_lantern_post_01", 1385, 945));
    list.push(lzProp("object_lantern_post_01", 1890, 945));
    list.push(lzProp("object_well_01", 560, 740));
    [[430, 750, 0], [480, 755, 1], [1005, 265, 0], [1320, 265, 1], [2030, 775, 1]].forEach(function (c) {
      list.push(lzProp(c[2] ? "object_barrel_01" : "object_crate_01", c[0], c[1]));
    });
    var treeFix = { "1560,190": [1380, 190], "1450,540": [1390, 540], "1500,900": [1380, 990] };
    WILD_TREES.forEach(function (t, i) {
      var fix = treeFix[t.x + "," + t.y];
      list.push(lzProp(treeTypes[(i + 1) % 4], fix ? fix[0] : t.x, (fix ? fix[1] : t.y) + 8));
    });
    // 河岸柳樹
    [[1455, 300], [1810, 330], [1455, 1180], [1810, 1150], [1455, 1480], [1810, 1460]].forEach(function (t, i) {
      list.push(lzProp(i % 2 ? "nature_willow_01" : "nature_broadleaf_01", t[0], t[1]));
    });
    var rockFix = { "1700,400": [1860, 400], "1600,1220": [1860, 1220] };
    ROCKS.forEach(function (rk, i) {
      var fix = rockFix[rk.x + "," + rk.y];
      list.push(lzProp(i % 2 ? "nature_rock_02" : "nature_rock_01",
        fix ? fix[0] : rk.x, (fix ? fix[1] : rk.y) + 24));
    });
  }
  if (typeof mx17LzProps === "function") mx17LzProps(zone, list, lzProp);
  LZ_PROPS_CACHE[zone] = list;
  // 碰撞框：manifest 相對錨點原圖像素，除 2 再乘 LZ_S；含 additional_collisions
  var rects = [];
  list.forEach(function (p) {
    var meta = LZ_ART.meta[p.id];
    if (!meta) return;
    if (p.id === "lanzhou_object_bridge_01") {
      // 欄杆碰撞跟畫面對齊兼延長到兩岸：北欄 y830-846、南欄 y886-902，
      // 中間 854-878 先係橋面可行帶，貼邊行唔會踩入水，欄杆前後遮擋照舊分層畫
      rects.push({ x: p.x - 232, y: 830, w: 464, h: 16 });
      rects.push({ x: p.x - 232, y: 886, w: 464, h: 16 });
      return;
    }
    var cols = [];
    if (meta.collision) cols.push(meta.collision);
    if (meta.additional_collisions) cols = cols.concat(meta.additional_collisions);
    cols.forEach(function (c) {
      var r = {
        x: p.x + c.x * LZ_S / 2, y: p.y + c.y * LZ_S / 2,
        w: c.w * LZ_S / 2, h: c.h * LZ_S / 2
      };
      // 攤檔／南城牆：碰撞向北擴，腳停喺邊緣外，唔好半身嵌入招牌／牆垛
      if (p.id.indexOf("_stall_") >= 0) { r.y -= 16; r.h += 16; }
      if (p.id === "lanzhou_building_city_wall_01" && p.y > 1000) { r.y -= 30; r.h += 30; }
      rects.push(r);
    });
  });
  LZ_RECTS[zone] = rects;
  return list;
}
function lzCollides(x, y, fr, zone) {
  var inGateGap = x > 1005 && x < 1320;
  if (zone === "wild") {
    if (x < 34 + fr || x > mapW(zone) - 34 - fr || y > mapH(zone) - 30 - fr) return true;
    if (y < 52 + fr && !inGateGap) return true;
    if (y < 18 + fr) return true;
    // 河道全段阻擋（跟彎位，加 10px 岸邊餘量唔貼邊踩水），
    // 只有收窄到橋面木板嘅可行帶（854-878）先過得到
    var rspan = lzRiverSpan(Math.floor(y / 64));
    if (x > rspan[0] * 64 - fr - 10 && x < (rspan[1] + 1) * 64 + fr + 10 &&
        !lzOnDeck(x, y)) return true;
    var pdx = (x - POND.x) / (POND.rx * 0.92), pdy = (y - POND.y) / (POND.ry * 0.92);
    if (pdx * pdx + pdy * pdy < 1) return true;
  } else {
    if (x < 34 + fr || x > mapW(zone) - 34 - fr || y < 52 + fr) return true;
    if (y > mapH(zone) - 30 - fr && !inGateGap) return true;
    if (y > mapH(zone) - 8 - fr) return true;
  }
  lzProps(zone);
  var rects = LZ_RECTS[zone] || [];
  for (var i = 0; i < rects.length; i++) {
    var r = rects[i];
    if (circleRectHit(x, y, fr, r.x, r.y, r.w, r.h)) return true;
  }
  return false;
}
function lzLabel(ctx, x, y, text, sub) {
  ctx.font = "bold 21px 'Noto Serif TC','Songti TC',serif";
  var w = ctx.measureText(text).width;
  if (sub) {
    ctx.font = "700 14px 'Noto Sans TC','PingFang TC',sans-serif";
    w = Math.max(w, ctx.measureText(sub).width);
    ctx.font = "bold 21px 'Noto Serif TC','Songti TC',serif";
  }
  w += 26;
  var h = sub ? 52 : 34;
  y = placeLabel(x, y, w, h, true); // 招牌永遠顯示，撞名牌就向上讓位
  ctx.fillStyle = "rgba(43,33,24,0.92)";
  rr(ctx, x - w / 2, y - h / 2, w, h, 6);
  ctx.fill();
  ctx.strokeStyle = "#d9a441";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#f2d16b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, sub ? y - 11 : y + 1);
  if (sub) {
    ctx.font = "700 14px 'Noto Sans TC','PingFang TC',sans-serif";
    ctx.fillStyle = "#ffe9a8";
    ctx.fillText(sub, x, y + 13);
  }
}
function lzDrawPropPart(ctx, p, part) {
  var meta = LZ_ART.meta[p.id];
  var img = LZ_IMG[p.id + part];
  if (!meta || !img) return;
  var w = meta.width / 2 * LZ_S, h = meta.height / 2 * LZ_S;
  var alpha = part === "_fg" ? (p._fadeFg == null ? 1 : p._fadeFg)
    : (p._fadeBody == null ? 1 : p._fadeBody);
  if (alpha < 1) { ctx.save(); ctx.globalAlpha = alpha; }
  ctx.drawImage(img, p.x - w / 2, p.y - h, w, h);
  if (alpha < 1) ctx.restore(); // 招牌文字唔跟住淡
  var labelPart = LZ_IMG[p.id + "_fg"] ? "_fg" : "";
  if (part === labelPart && p.label) lzLabel(ctx, p.x + (p.labelX || 0), p.y + p.labelDy, p.label);
  if (part === labelPart && p.sign) lzLabel(ctx, p.x, p.y - 118, p.sign[0], p.sign[1]);
}
function lzDrawBridgePart(ctx, p, front) {
  // 橋分兩層畫：北欄＋橋面喺人物後面（腳企木板上、影落橋面），
  // 南欄＋拱身喺人物前面。成件橋按底部排序會遮住成個過橋嘅人。
  var meta = LZ_ART.meta[p.id];
  var img = LZ_IMG[p.id];
  if (!meta || !img) return;
  var w = meta.width / 2 * LZ_S, h = meta.height / 2 * LZ_S;
  var oy = front ? LZ_BRIDGE.sliceOy : 0;
  var oh = front ? meta.height - LZ_BRIDGE.sliceOy : LZ_BRIDGE.sliceOy;
  ctx.drawImage(img, 0, oy, meta.width, oh,
    p.x - w / 2, p.y - h + oy / meta.height * h, w, oh / meta.height * h);
}
function lzSortLine(p) {
  var meta = LZ_ART.meta[p.id];
  if (meta && typeof meta.foreground_sort_y === "number") {
    return p.y + meta.foreground_sort_y * LZ_S / 2;
  }
  return null;
}
function lzPlayerBehind(p) {
  // 玩家企喺建築／樹前景後面（排序線以北＋水平重疊）：前景要半透明
  if (typeof player === "undefined" || !player) return false;
  var meta = LZ_ART.meta[p.id];
  var line = lzSortLine(p);
  if (!meta || line === null || !LZ_IMG[p.id + "_fg"]) return false;
  var w = meta.width / 2 * LZ_S, h = meta.height / 2 * LZ_S;
  return player.y < line - 4 && player.y > p.y - h - 16 &&
    Math.abs(player.x - p.x) < w / 2 + 6;
}
function lzAddDrawables(drawables, zone) {
  if (zone === "wild") {
    // 北門回城傳送光圈：城門拱門底金圈，同小地圖金圈同位（1162, 70-110）
    drawables.push({ baseY: 58, tie: 0, draw: function () {
      var pulse = 0.65 + Math.sin(performance.now() / 380) * 0.25;
      ctx.save();
      ctx.strokeStyle = "rgba(242,209,107," + pulse + ")";
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(1162, 94, 56, 16, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(242,209,107,0.16)";
      ctx.beginPath(); ctx.ellipse(1162, 94, 56, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } });
  }
  var props = lzProps(zone);
  for (var i = 0; i < props.length; i++) {
    (function (p) {
      if (p.npcBoard) return;
      if (p.x < cam.x - 340 || p.x > cam.x + lastView.vw + 340) return;
      var behind = lzPlayerBehind(p);
      if (behind) LZ_OCCLUDED = true;
      var isBuilding = p.id.indexOf("building_") >= 0;
      var tFg = behind ? 0.48 : 1;
      var tBody = behind && isBuilding ? 0.6 : 1;
      p._fadeFg = (p._fadeFg == null ? 1 : p._fadeFg) + (tFg - (p._fadeFg == null ? 1 : p._fadeFg)) * 0.18;
      p._fadeBody = (p._fadeBody == null ? 1 : p._fadeBody) + (tBody - (p._fadeBody == null ? 1 : p._fadeBody)) * 0.18;
      if (Math.abs(p._fadeFg - tFg) < 0.02) p._fadeFg = tFg;
      if (Math.abs(p._fadeBody - tBody) < 0.02) p._fadeBody = tBody;
      if (p.id === "lanzhou_object_bridge_01") {
        drawables.push({ baseY: 840, tie: 0, draw: function () { lzDrawBridgePart(ctx, p, false); } });
        drawables.push({ baseY: 892, tie: 1, draw: function () { lzDrawBridgePart(ctx, p, true); } });
        return;
      }
      var line = lzSortLine(p);
      var bodyY = line === null ? p.y : Math.min(p.y, line);
      drawables.push({ baseY: bodyY, tie: 0, draw: function () { lzDrawPropPart(ctx, p, ""); } });
      if (LZ_IMG[p.id + "_fg"]) {
        drawables.push({
          baseY: line === null ? p.y : line, tie: 1,
          draw: function () { lzDrawPropPart(ctx, p, "_fg"); }
        });
      }
    })(props[i]);
  }
}
function lzMarkDy(npc) {
  return npc.role === "bounty" ? ((zone === "city" && LZ_READY) || b2Ready(zone) ? 122 : 184) : 112;
}
function lzPrerender(zone) {
  var cv = document.createElement("canvas");
  cv.width = mapW(zone); cv.height = mapH(zone);
  var g = cv.getContext("2d");
  g.fillStyle = zone === "city" ? "#8fbf6a" : "#7ab35c";
  g.fillRect(0, 0, mapW(zone), mapH(zone));
  for (var ty = 0; ty < Math.ceil(mapH(zone) / 64); ty++) {
    for (var tx = 0; tx < Math.ceil(mapW(zone) / 64); tx++) {
      var mat = lzMat(zone, tx, ty);
      var base = mat === "pond" ? "grass" : mat;
      lzDrawTile(g, lzGroundId(base, tx, ty), tx, ty);
      if (mat === "pond") continue;
      // 四角材質（對角格）決定過渡遮罩：左上1 右上2 右下4 左下8
      var corners = [
        lzMat(zone, tx - 1, ty - 1), lzMat(zone, tx + 1, ty - 1),
        lzMat(zone, tx + 1, ty + 1), lzMat(zone, tx - 1, ty + 1)
      ];
      var targets = {};
      corners.forEach(function (c) { if (c !== base && c !== "pond") targets[c] = true; });
      for (var t in targets) {
        var mask = 0;
        corners.forEach(function (c, ci) { if (c === t) mask |= (1 << ci); });
        if (mask === 0 || mask === 15) continue;
        // 沙／水岸邊唔畫過渡磚：fallback 過渡圖會喺水面出棋盤沙塊，
        // 河彎用乾淨嘅格仔階梯邊反而清楚
        if (base === "sand" || base === "water" || t === "sand" || t === "water") continue;
        var id = lzTransId(base, t, mask);
        if (id) lzDrawTile(g, id, tx, ty);
      }
    }
  }
  if (zone === "wild") {
    // 圓池套件 5x4，左上格 (4,15)；null 保留草地基底
    var kit = LZ_ART.pond_kit[0];
    kit.tile_rows.forEach(function (row, ry) {
      row.forEach(function (id, rx) {
        if (id) lzDrawTile(g, id, 4 + rx, 15 + ry);
      });
    });
  }
  if (zone === "city") {
    // 廣場中央圓紋
    g.fillStyle = "rgba(217,201,163,0.55)";
    g.beginPath(); g.arc(1162, 802, 118, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(150,120,75,0.6)";
    g.lineWidth = 4;
    g.beginPath(); g.arc(1162, 802, 118, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(1162, 802, 74, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#b03a2e";
    g.beginPath(); g.arc(1162, 802, 17, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f6ecd2";
    g.font = "bold 20px 'Noto Serif TC','Songti TC',serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("蘭", 1162, 803);
  }
  // 裝飾：草叢／花（無碰撞），確定性散佈，只落草地
  var seed = zone === "city" ? 12345 : 67890;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  var decorN = zone === "city" ? 150 : 340;
  for (var i = 0; i < decorN; i++) {
    var dx = 60 + rnd() * (mapW(zone) - 120), dy = 80 + rnd() * (mapH(zone) - 140);
    var m = lzMat(zone, Math.floor(dx / 64), Math.floor(dy / 64));
    if (m !== "grass") continue;
    var did = i % 3 === 0 ? "lanzhou_nature_flowers_01" : "lanzhou_nature_grass_tuft_01";
    var dmeta = LZ_ART.meta[did], dimg = LZ_IMG[did];
    if (dimg) {
      var dw = dmeta.width / 2 * LZ_S, dh = dmeta.height / 2 * LZ_S;
      g.drawImage(dimg, dx - dw / 2, dy - dh, dw, dh);
    }
  }
  if (zone === "wild") {
    // 河岸蘆葦（避開橋面同土徑）
    [150, 330, 510, 660, 1080, 1260, 1440].forEach(function (ry, i) {
      var rspan2 = lzRiverSpan(Math.floor(ry / 64));
      [[rspan2[0] * 64 - 31, ry], [(rspan2[1] + 1) * 64 + 32, ry + 60]].forEach(function (pos) {
        var rimg = LZ_IMG["lanzhou_nature_reeds_01"];
        if (rimg) g.drawImage(rimg, pos[0] - 50, pos[1] - 100, 100, 100);
      });
    });
    // 池邊蘆葦
    [[300, 1010], [560, 1030], [290, 1160], [570, 1150]].forEach(function (pos) {
      var rimg = LZ_IMG["lanzhou_nature_reeds_01"];
      if (rimg) g.drawImage(rimg, pos[0] - 50, pos[1] - 100, 100, 100);
    });
  }
  // 物件陰影（與主體同畫布同錨點）一併預渲染
  lzProps(zone).forEach(function (p) {
    var meta = LZ_ART.meta[p.id];
    var img = LZ_IMG[p.id + "_sh"];
    if (!meta || !img) return;
    var w = meta.width / 2 * LZ_S, h = meta.height / 2 * LZ_S;
    g.drawImage(img, p.x - w / 2, p.y - h, w, h);
  });
  LZ_GROUND[zone] = cv;
}
function lzDrawGround(ctx, zone, camX, camY, vw, vh) {
  var cv = LZ_GROUND[zone];
  if (!cv) return false;
  ctx.drawImage(cv, camX, camY, vw, vh, camX, camY, vw, vh);
  return true;
}
(function lzLoad() {
  var ids = Object.keys(LZ_ART.images);
  var left = ids.length;
  function done() {
    if (--left > 0) return;
    if (typeof zone !== "undefined" && (zone === "city" || zone === "wild")) lzPrerender(zone);
    else lzPrerender("city");
    LZ_READY = true;
    if (typeof unstuckPlayer === "function") unstuckPlayer();
  }
  ids.forEach(function (id) {
    var img = new Image();
    img.onload = done;
    img.onerror = done;
    img.src = LZ_ART.images[id];
    LZ_IMG[id] = img;
  });
})();

// ===== 第二批地圖美術 v1.1 整合：鄭州／黃河渡口／秦陵／龍門 =====
// 同蘭州規則：邏輯格 64、素材 2x 畫一半、底部中心錨點、物件 1.55 倍、
// 陰影／前景同畫布、foreground_sort_y 排序線、玩家喺前景後面時淡出、
// 碰撞框除 2 再乘 1.55、walkable_surfaces 上面可行（水面其餘阻擋）。
var B2_LAYOUT = {"zhengzhou":[["zhengzhou_building_city_wall_01",150,192,null,null,{}],["zhengzhou_building_city_wall_01",420,192,null,null,{}],["zhengzhou_building_city_wall_01",690,192,null,null,{}],["zhengzhou_building_city_wall_01",960,192,null,null,{}],["zhengzhou_building_city_wall_01",1440,192,null,null,{}],["zhengzhou_building_city_wall_01",1710,192,null,null,{}],["zhengzhou_building_city_wall_01",1980,192,null,null,{}],["zhengzhou_building_city_wall_01",2250,192,null,null,{}],["zhengzhou_building_city_gate_01",1200,192,null,null,{}],["zhengzhou_building_prefecture_01",350,735,"鄭州府衙",null,{}],["zhengzhou_object_stone_lion_01",185,760,null,null,{}],["zhengzhou_object_stone_lion_01",515,760,null,null,{}],["zhengzhou_object_flagpole_01",120,760,null,null,{}],["zhengzhou_object_flagpole_01",580,760,null,null,{}],["zhengzhou_building_tournament_platform_01",940,900,"比武擂台",-210,{"sortY":700,"fgSortY":841,"noFade":1}],["zhengzhou_building_recruitment_hall_01",1510,735,"招賢館",null,{}],["zhengzhou_building_relay_post_01",2115,525,"黃河驛",null,{}],["common_building_stable_01",2115,745,"馬廄",-70,{}],["zhengzhou_object_horse_cart_01",2280,640,null,null,{}],["zhengzhou_object_hay_bale_01",1930,660,null,null,{}],["zhengzhou_object_hay_bale_01",1985,685,null,null,{}],["zhengzhou_building_weapons_stall_01",620,1010,"兵器",-140,{}],["zhengzhou_object_weapons_rack_01",790,1020,null,null,{}],["zhengzhou_building_herbal_stall_01",1140,1010,"藥材",-140,{}],["common_object_bounty_board_01",720,700,"懸賞榜",-84,{"npcBoard":1}],["common_object_notice_board_01",560,790,"告示",-84,{}],["common_object_well_01",1750,1080,null,null,{}],["common_object_signpost_01",760,880,null,0,{"sign":["鄭州","安全城 · 比武／招募"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 華清池","行去路口"]}],["common_object_signpost_01",2250,880,null,0,{"sign":["黃河渡口 →","行去路口"]}],["common_nature_poplar_01",300,1158,null,null,{}],["common_nature_pine_01",900,1188,null,null,{}],["common_nature_willow_01",1500,1158,null,null,{}],["common_nature_poplar_01",2100,1258,null,null,{}],["common_nature_pine_01",2050,1058,null,null,{}],["common_nature_pine_01",180,150,null,null,{}],["common_nature_willow_01",520,150,null,null,{}],["common_nature_poplar_01",860,150,null,null,{}],["common_nature_pine_01",1540,150,null,null,{}],["common_nature_willow_01",1880,150,null,null,{}],["common_nature_poplar_01",2220,150,null,null,{}],["common_object_lantern_post_01",240,880,null,null,{}],["common_object_lantern_post_01",560,880,null,null,{}],["common_object_lantern_post_01",1760,880,null,null,{}],["common_object_lantern_post_01",2080,880,null,null,{}],["common_object_lantern_post_01",1200,560,null,null,{}],["common_object_lantern_post_01",1200,1240,null,null,{}],["common_object_crate_01",300,820,null,null,{}],["common_object_barrel_01",430,820,null,null,{}],["common_object_barrel_01",1420,820,null,null,{}],["common_object_crate_01",1600,820,null,null,{}],["common_object_barrel_01",700,1080,null,null,{}],["common_object_crate_01",1240,1080,null,null,{}],["common_object_crate_01",2020,820,null,null,{}],["common_object_barrel_01",2220,820,null,null,{}],["common_nature_rock_01",2050,1074,null,null,{}],["common_object_lantern_post_01",600,380,null,null,{}],["common_object_lantern_post_01",1800,380,null,null,{}],["common_nature_pine_01",300,400,null,null,{}],["common_nature_willow_01",2100,400,null,null,{}],["common_object_crate_01",900,410,null,null,{}],["common_object_barrel_01",1500,410,null,null,{}]],"huanghe":[["huanghe_building_tea_shed_01",330,845,"渡口茶棚",-80,{}],["huanghe_building_river_shrine_01",2015,830,"河神廟",null,{}],["common_object_incense_burner_01",2015,880,null,null,{}],["common_object_blank_stele_01",2180,840,null,null,{}],["huanghe_building_fishing_stall_01",580,1010,"漁具",-140,{}],["huanghe_object_fishing_net_rack_01",760,1080,null,null,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1}],["common_object_signpost_01",760,880,null,0,{"sign":["黃河渡口","Lv.20–25 · 四鬼出沒"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 鄭州","行去路口"]}],["common_object_signpost_01",2250,880,null,0,{"sign":["秦陵 →","行去路口"]}],["common_object_signpost_01",1030,620,null,0,{"sign":["渡船 ↑","經棧道上船過河"]}],["huanghe_object_timber_wharf_01",1293,520,null,0,{"rot":-1,"sortY":330}],["huanghe_object_boarding_plank_01",1245,345,null,0,{"rot":-1,"sortY":260}],["huanghe_object_ferry_01",1325,185,"渡船",-110,{"rot":-1,"sortY":20,"fgSortY":360,"labelX":-125}],["huanghe_object_mooring_bollard_01",1085,600,null,null,{}],["huanghe_object_mooring_bollard_01",1320,600,null,null,{}],["common_nature_willow_01",900,1058,null,null,{}],["common_nature_willow_01",1450,1258,null,null,{}],["common_nature_willow_01",2050,1258,null,null,{}],["common_nature_willow_01",750,1358,null,null,{}],["huanghe_nature_dead_willow_01",420,560,null,null,{}],["huanghe_nature_dead_willow_01",820,540,null,null,{}],["huanghe_nature_dead_willow_01",1620,560,null,null,{}],["huanghe_nature_dead_willow_01",2260,560,null,null,{}],["huanghe_nature_dead_willow_01",300,1300,null,null,{}],["huanghe_nature_dead_willow_01",1900,1400,null,null,{}],["common_nature_rock_01",1050,874,null,null,{}],["common_nature_rock_01",1600,1074,null,null,{}],["common_nature_rock_01",900,624,null,null,{}],["common_object_crate_01",220,920,null,null,{}],["common_object_barrel_01",500,920,null,null,{}],["common_object_crate_01",700,1150,null,null,{}],["common_object_barrel_01",1880,920,null,null,{}],["common_object_crate_01",2150,920,null,null,{}]],"qinling":[["qinling_building_guard_camp_01",330,805,"守陵營",-80,{}],["qinling_object_camp_fence_01",320,925,null,null,{}],["qinling_object_brazier_01",520,860,null,null,{}],["qinling_building_antique_stall_01",580,1010,"古物",-140,{}],["qinling_object_pottery_jar_01",720,1040,null,null,{}],["qinling_object_pottery_jar_01",770,1065,null,null,{}],["common_object_bounty_board_01",640,700,"懸賞榜",-84,{"npcBoard":1}],["common_object_signpost_01",760,880,null,0,{"sign":["秦陵","Lv.25–32 · 小心機關"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 黃河渡口","行去路口"]}],["common_object_signpost_01",2250,880,null,0,{"sign":["龍門 →","行去路口"]}],["qinling_building_underground_gate_01",1995,500,"地宮門",-150,{"block":[1925,370,140,80]}],["qinling_object_tomb_beast_01",1820,545,null,null,{}],["qinling_object_tomb_beast_01",2170,545,null,null,{}],["qinling_object_brazier_01",1885,575,null,null,{}],["qinling_object_brazier_01",2105,575,null,null,{}],["qinling_object_arrow_slot_wall_01",1620,520,null,null,{}],["qinling_object_arrow_slot_wall_01",2370,520,null,null,{}],["qinling_object_civil_official_statue_01",1855,700,null,null,{}],["qinling_object_military_official_statue_01",2135,700,null,null,{}],["qinling_object_military_official_statue_02",1855,950,null,null,{}],["qinling_object_civil_official_statue_02",2135,950,null,null,{}],["qinling_object_civil_official_statue_02",1855,1200,null,null,{}],["qinling_object_military_official_statue_02",2135,1200,null,null,{}],["qinling_object_military_official_statue_01",1855,1450,null,null,{}],["qinling_object_civil_official_statue_01",2135,1450,null,null,{}],["common_object_blank_stele_01",900,420,null,null,{}],["common_object_blank_stele_01",1300,380,null,null,{}],["common_object_blank_stele_01",700,1250,null,null,{}],["common_object_blank_stele_01",1600,1350,null,null,{}],["common_object_blank_stele_01",1100,1450,null,null,{}],["qinling_object_broken_column_01",1080,690,null,null,{}],["qinling_object_broken_column_01",1500,1050,null,null,{}],["qinling_object_broken_column_01",900,1130,null,null,{}],["qinling_object_broken_column_01",1750,730,null,null,{}],["common_nature_rock_02",1080,700,null,null,{}],["common_nature_rock_02",1500,1060,null,null,{}],["common_nature_rock_02",900,1140,null,null,{}],["common_nature_rock_02",1750,740,null,null,{}],["common_nature_rock_02",1200,300,null,null,{}],["common_nature_rock_02",600,1400,null,null,{}],["common_object_crate_01",220,920,null,null,{}],["common_object_barrel_01",480,920,null,null,{}],["common_object_crate_01",700,1150,null,null,{}],["qinling_overlay_cracked_slab_01",1150,850,null,0,{"ground":1}],["qinling_overlay_cracked_slab_01",1550,700,null,0,{"ground":1}],["qinling_overlay_cracked_slab_01",1400,1200,null,0,{"ground":1}],["qinling_overlay_cracked_slab_01",1900,1050,null,0,{"ground":1}],["qinling_overlay_cracked_slab_01",1995,950,null,0,{"ground":1}],["qinling_overlay_cracked_slab_01",1995,1300,null,0,{"ground":1}],["qinling_overlay_poison_mist_01",1150,900,null,0,{"ground":1,"alpha":0.55}],["qinling_overlay_poison_mist_01",1550,750,null,0,{"ground":1,"alpha":0.55}],["qinling_overlay_poison_mist_01",1400,1250,null,0,{"ground":1,"alpha":0.55}],["qinling_overlay_poison_mist_01",1900,1100,null,0,{"ground":1,"alpha":0.55}]],"longmen":[["longmen_building_cliff_segment_01",150,384,null,null,{}],["longmen_building_cliff_segment_01",448,384,null,null,{}],["longmen_building_cliff_segment_01",746,384,null,null,{}],["longmen_building_cliff_segment_01",1044,384,null,null,{}],["longmen_building_cliff_segment_01",1342,384,null,null,{}],["longmen_building_cliff_segment_01",1890,384,null,null,{}],["longmen_building_cliff_segment_01",2188,384,null,null,{}],["longmen_building_cave_niche_01",300,384,null,null,{}],["longmen_building_cave_niche_01",620,384,null,null,{}],["longmen_building_cave_niche_01",940,384,null,null,{}],["longmen_building_cave_niche_01",1260,384,null,null,{}],["longmen_building_cave_niche_01",2050,384,null,null,{}],["common_nature_pine_01",220,185,null,null,{}],["common_nature_pine_01",560,185,null,null,{}],["common_nature_pine_01",900,185,null,null,{}],["common_nature_pine_01",1240,185,null,null,{}],["common_nature_pine_01",1980,185,null,null,{}],["common_nature_pine_01",2280,185,null,null,{}],["longmen_building_red_inn_01",330,805,"龍門客棧",null,{}],["longmen_building_fengxian_temple_01",1980,520,"奉先寺",null,{}],["common_object_incense_burner_01",1980,575,null,null,{}],["longmen_object_mountain_steps_01",1850,680,null,0,{"sortY":553}],["longmen_object_stone_lantern_01",2025,700,null,null,{}],["longmen_object_stone_bridge_01",1632,880,null,0,{"sliceOy":150,"sortY":762,"fgSortY":796}],["longmen_object_stone_lantern_01",1400,880,null,null,{}],["longmen_object_stone_lantern_01",1870,880,null,null,{}],["longmen_building_treasure_stall_01",580,1010,"珍寶",-140,{}],["common_building_stable_01",2200,720,"馬廄",-70,{}],["common_object_bounty_board_01",640,700,"懸賞榜",-84,{"npcBoard":1}],["common_object_signpost_01",760,880,null,0,{"sign":["龍門","Lv.32–40 · 石窟"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 秦陵","行去路口"]}],["common_object_signpost_01",2250,880,null,0,{"sign":["莫高窟 →","行去路口"]}],["common_object_signpost_01",1330,860,null,0,{"sign":["石橋 →","奉先寺 · 莫高窟"]}],["common_nature_pine_01",920,568,null,null,{}],["common_nature_pine_01",1300,1328,null,null,{}],["common_nature_pine_01",2080,1228,null,null,{}],["common_nature_pine_01",760,1428,null,null,{}],["common_nature_rock_01",1080,704,null,null,{}],["common_nature_rock_01",1350,1064,null,null,{}],["common_nature_rock_01",900,1144,null,null,{}],["common_object_crate_01",220,920,null,null,{}],["common_object_barrel_01",500,920,null,null,{}],["common_object_crate_01",700,1150,null,null,{}],["common_object_barrel_01",2100,860,null,null,{}],["common_object_lantern_post_01",240,880,null,null,{}],["common_object_lantern_post_01",560,880,null,null,{}],["common_object_lantern_post_01",1760,620,null,null,{}]]};
var B2_ZONES = { zhengzhou: 1, huanghe: 1, qinling: 1, longmen: 1 };
// ===== 第三批 A 包美術 v1.1 整合：玉門關／鳴沙山・月牙泉／塔爾寺／華清池 =====
// 沿用第二批系統（64 格、2x 畫一半、底部中心錨點、props 約 1.55x、
// shadow/foreground 同畫布、foreground_sort_y 排序、前景後半透明、
// collision/additional/walkable 同步縮放、招牌遊戲渲染、預渲染地面、
// 未載入 fallback 舊畫法）。未用 transition 已剪走（只留實際用到嘅
// corner_mask 組合；月牙泉／溫泉用 kit 曲線拼圖，通用水岸過渡唔入包）。
// 共用素材（馬廄／胡楊／柳樹／石燈以外嘅 common_*）沿用第二批已整合嘅。
Object.assign(B2_ART.meta, B3_ART.meta);
Object.assign(B2_ART.images, B3_ART.images);
Object.assign(B2_LAYOUT, {"yumen":[["yumen_building_frontier_gate_01",960,470,"玉門關",-150,{}],["yumen_building_rammed_wall_01",613,470,null,null,{}],["yumen_building_rammed_wall_01",315,470,null,null,{}],["yumen_building_rammed_wall_01",1307,470,null,null,{}],["yumen_building_rammed_wall_01",1605,470,null,null,{}],["yumen_building_beacon_tower_01",2020,455,"烽火台",-170,{}],["yumen_building_beacon_tower_01",430,320,"烽火台",-170,{}],["yumen_building_caravan_inn_01",330,790,"玉門驛站",null,{}],["yumen_building_weapons_shop_01",740,1000,"兵器鋪",-120,{}],["common_building_stable_01",300,1120,"馬廄",-110,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["玉門關","Lv.6–10 · 沙蠍／刀客"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 蘭州郊","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["鳴沙山 →","行去路口"]}],["yumen_object_frontier_flagpole_01",760,640,null,null,{}],["yumen_object_frontier_flagpole_01",760,1040,null,null,{}],["yumen_object_frontier_flagpole_01",3120,680,null,null,{}],["common_object_blank_stele_01",1080,580,"界碑",-120,{}],["yumen_object_camel_saddle_rack_01",520,1120,null,null,{}],["yumen_object_camel_saddle_rack_01",605,1155,null,null,{}],["yumen_object_wine_jars_01",165,865,null,null,{}],["yumen_object_wine_jars_01",520,900,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1085,null,null,{}],["common_object_crate_01",1150,620,null,null,{}],["common_object_barrel_01",1210,650,null,null,{}],["common_object_lantern_post_01",740,560,null,null,{}],["common_nature_dead_poplar_01",700,300,null,null,{}],["common_nature_dead_poplar_01",1500,270,null,null,{}],["common_nature_dead_poplar_01",2400,350,null,null,{}],["common_nature_dead_poplar_01",1000,1520,null,null,{}],["common_nature_dead_poplar_01",2120,1620,null,null,{}],["common_nature_dead_poplar_01",2680,920,null,null,{}],["common_nature_dead_poplar_01",420,1620,null,null,{}],["common_nature_rock_01",880,1360,null,null,{}],["common_nature_rock_02",1860,1260,null,null,{}],["common_nature_rock_01",2320,620,null,null,{}],["common_nature_rock_02",1350,1450,null,null,{}]],"mingsha":[["mingsha_building_oasis_tea_shed_01",330,790,"泉邊茶寮",null,{}],["mingsha_building_camel_rest_shelter_01",740,1000,"駝隊棚",-120,{}],["mingsha_building_spring_pavilion_01",1632,505,"泉邊亭",-160,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["月牙泉","Lv.8–12 · 晝夜怪唔同"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 玉門關","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["塔爾寺 →","行去路口"]}],["common_object_signpost_01",1250,860,null,0,{"sign":["鳴沙山脊","月牙泉畔"]}],["mingsha_object_waterskin_rack_01",700,1030,null,null,{}],["mingsha_object_waterskin_rack_01",1450,745,null,null,{}],["mingsha_object_waterskin_rack_01",1850,745,null,null,{}],["common_nature_poplar_01",1320,440,null,null,{}],["common_nature_poplar_01",1960,440,null,null,{}],["common_nature_poplar_01",1240,680,null,null,{}],["common_nature_poplar_01",2060,720,null,null,{}],["common_nature_poplar_01",175,500,null,null,{}],["common_nature_poplar_01",685,520,null,null,{}],["common_nature_dead_poplar_01",900,300,null,null,{}],["common_nature_dead_poplar_01",2420,380,null,null,{}],["common_nature_dead_poplar_01",1120,1620,null,null,{}],["common_nature_dead_poplar_01",2320,1520,null,null,{}],["common_nature_rock_01",1050,1020,null,null,{}],["common_nature_rock_02",2160,980,null,null,{}],["common_nature_rock_01",820,1420,null,null,{}],["common_nature_rock_02",1500,1250,null,null,{}],["common_object_crate_01",150,860,null,null,{}],["common_object_barrel_01",685,1090,null,null,{}],["common_object_lantern_post_01",720,600,null,null,{}]],"taer":[["taer_building_monastery_gateway_01",330,800,"塔爾寺山門",-150,{}],["taer_building_golden_hall_01",1980,500,"大金瓦殿",-150,{}],["taer_building_prayer_wheel_gallery_01",1640,770,"轉經筒廊",-130,{}],["taer_building_monks_quarters_01",2290,770,"僧舍",null,{}],["taer_building_butter_lamp_shelter_01",740,1000,"酥油燈棚",-120,{}],["taer_object_courtyard_steps_01",1960,790,null,null,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["塔爾寺","Lv.11–15 · 小心開紅"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 月牙泉","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["華清池 →","行去路口"]}],["common_object_signpost_01",1250,900,null,0,{"sign":["經幡坡","大金瓦殿 →"]}],["taer_object_blank_prayer_flag_poles_01",1250,675,"經幡",-130,{}],["taer_object_blank_prayer_flag_poles_01",2520,600,null,null,{}],["common_object_octagonal_stone_lantern_01",145,845,null,null,{}],["common_object_octagonal_stone_lantern_01",520,845,null,null,{}],["common_object_octagonal_stone_lantern_01",1715,545,null,null,{}],["common_object_octagonal_stone_lantern_01",2250,545,null,null,{}],["common_object_octagonal_stone_lantern_01",1780,845,null,null,{}],["common_object_octagonal_stone_lantern_01",2150,845,null,null,{}],["common_object_incense_burner_01",1980,575,null,null,{}],["common_object_incense_burner_01",685,1020,null,null,{}],["common_object_blank_stele_01",830,650,"石碑",-120,{}],["common_object_blank_stele_01",2420,930,null,null,{}],["common_nature_pine_01",920,300,null,null,{}],["common_nature_pine_01",1320,260,null,null,{}],["common_nature_pine_01",2540,260,null,null,{}],["common_nature_pine_01",1020,1520,null,null,{}],["common_nature_pine_01",2220,1480,null,null,{}],["common_nature_pine_01",420,1420,null,null,{}],["common_nature_rock_01",1060,1080,null,null,{}],["common_nature_rock_02",1520,1220,null,null,{}],["common_nature_rock_01",920,1420,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}]],"huaqing":[["huaqing_overlay_thermal_mist_01",1540,730,null,0,{"ground":1,"alpha":0.85}],["huaqing_overlay_thermal_mist_01",1810,800,null,0,{"ground":1,"alpha":0.65}],["huaqing_building_palace_hall_01",430,780,"華清行宮",-150,{}],["huaqing_building_palace_hall_01",1980,470,"飛霜殿",-150,{}],["huaqing_building_thermal_pavilion_01",1250,770,"溫泉亭",-160,{}],["huaqing_building_changing_house_01",2260,770,"更衣屋",-120,{}],["huaqing_building_herb_stall_01",700,1000,"藥鋪",-120,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":790}],["common_object_signpost_01",850,880,null,0,{"sign":["華清池","Lv.16–22 · 黃虎出沒"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 塔爾寺","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["鄭州 →","行去路口"]}],["common_object_signpost_01",1170,900,null,0,{"sign":["溫泉徑","溫泉池 →"]}],["common_object_octagonal_stone_lantern_01",1940,600,null,null,{}],["common_object_octagonal_stone_lantern_01",2410,860,null,null,{}],["common_object_octagonal_stone_lantern_01",1395,875,null,null,{}],["common_object_octagonal_stone_lantern_01",1940,875,null,null,{}],["huaqing_nature_crabapple_01",920,420,null,null,{}],["huaqing_nature_crabapple_01",1160,1170,null,null,{}],["huaqing_nature_crabapple_01",2360,420,null,null,{}],["huaqing_nature_crabapple_01",2620,1120,null,null,{}],["huaqing_nature_crabapple_01",720,1420,null,null,{}],["common_nature_willow_01",1090,610,null,null,{}],["common_nature_willow_01",2160,980,null,null,{}],["common_nature_willow_01",860,1070,null,null,{}],["huaqing_nature_garden_rockery_01",920,1270,null,null,{}],["huaqing_nature_garden_rockery_01",2470,920,null,null,{}],["huaqing_object_garden_screen_01",830,650,null,null,{}],["huaqing_object_garden_screen_01",2060,1170,null,null,{}],["common_object_incense_burner_01",565,840,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}],["common_nature_rock_01",1520,1280,null,null,{}],["common_nature_rock_02",2720,620,null,null,{}]]});
B2_ZONES.yumen = 1; B2_ZONES.mingsha = 1; B2_ZONES.taer = 1; B2_ZONES.huaqing = 1;
// 月牙泉 9x6／溫泉池 8x5 曲線 kit：rowBase 係每行基底材質
// （月牙泉北岸碗內係草甸，南岸濕沙；溫泉池全池石岸），rows 跟 manifest tile_rows。
var B3_KITS = {"mingsha":{"ox":21,"oy":5,"w":9,"h":6,"rowBase":["meadow","meadow","meadow","wet_sand","wet_sand","wet_sand"],"rows":[["mingsha_transition_wet_sand_to_spring_crescent_01_01",null,null,null,null,null,null,null,"mingsha_transition_wet_sand_to_spring_crescent_01_09"],["mingsha_transition_wet_sand_to_spring_crescent_02_01","mingsha_transition_wet_sand_to_spring_crescent_02_02",null,null,null,null,null,"mingsha_transition_wet_sand_to_spring_crescent_02_08","mingsha_transition_wet_sand_to_spring_crescent_02_09"],["mingsha_transition_wet_sand_to_spring_crescent_03_01","mingsha_transition_wet_sand_to_spring_crescent_03_02","mingsha_transition_wet_sand_to_spring_crescent_03_03","mingsha_transition_wet_sand_to_spring_crescent_03_04",null,"mingsha_transition_wet_sand_to_spring_crescent_03_06","mingsha_transition_wet_sand_to_spring_crescent_03_07","mingsha_transition_wet_sand_to_spring_crescent_03_08","mingsha_transition_wet_sand_to_spring_crescent_03_09"],["mingsha_transition_wet_sand_to_spring_crescent_04_01","mingsha_transition_wet_sand_to_spring_crescent_04_02","mingsha_transition_wet_sand_to_spring_crescent_04_03","mingsha_transition_wet_sand_to_spring_crescent_04_04","mingsha_transition_wet_sand_to_spring_crescent_04_05","mingsha_transition_wet_sand_to_spring_crescent_04_06","mingsha_transition_wet_sand_to_spring_crescent_04_07","mingsha_transition_wet_sand_to_spring_crescent_04_08","mingsha_transition_wet_sand_to_spring_crescent_04_09"],[null,"mingsha_transition_wet_sand_to_spring_crescent_05_02","mingsha_transition_wet_sand_to_spring_crescent_05_03","mingsha_transition_wet_sand_to_spring_crescent_05_04","mingsha_transition_wet_sand_to_spring_crescent_05_05","mingsha_transition_wet_sand_to_spring_crescent_05_06","mingsha_transition_wet_sand_to_spring_crescent_05_07","mingsha_transition_wet_sand_to_spring_crescent_05_08",null],[null,null,null,null,null,null,null,null,null]]},"huaqing":{"ox":22,"oy":8,"w":8,"h":5,"rowBase":["stone_bank","stone_bank","stone_bank","stone_bank","stone_bank"],"rows":[[null,"huaqing_transition_stone_bank_to_hot_spring_thermal_pool_01_02","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_01_03","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_01_04","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_01_05","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_01_06","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_01_07",null],["huaqing_transition_stone_bank_to_hot_spring_thermal_pool_02_01","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_02_02","huaqing_ground_hot_spring_01","huaqing_ground_hot_spring_01","huaqing_ground_hot_spring_01","huaqing_ground_hot_spring_01","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_02_07","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_02_08"],["huaqing_transition_stone_bank_to_hot_spring_thermal_pool_03_01","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_03_02","huaqing_ground_hot_spring_01","huaqing_ground_hot_spring_01","huaqing_ground_hot_spring_01","huaqing_ground_hot_spring_01","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_03_07","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_03_08"],["huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_01","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_02","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_03","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_04","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_05","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_06","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_07","huaqing_transition_stone_bank_to_hot_spring_thermal_pool_04_08"],[null,null,null,null,null,null,null,null]]}};
// 水面阻擋（岸邊可行、怪唔入水）：月牙泉 = 外橢圓減內橢圓嘅彎月帶，
// 溫泉池 = 池心橢圓；同 kit 水線對齊，濕沙／池石岸本身可行走。
function b3WaterAt(zone, x, y) {
  if (zone === "mingsha") {
    var dx = x - 1632, dy = y - 405;
    if ((dx / 288) * (dx / 288) + (dy / 234) * (dy / 234) > 1) return false;
    var dx2 = x - 1632, dy2 = y - 315;
    return (dx2 / 272) * (dx2 / 272) + (dy2 / 215) * (dy2 / 215) > 1;
  }
  if (zone === "huaqing") {
    var px = x - 1664, py = y - 672;
    return (px / 240) * (px / 240) + (py / 140) * (py / 140) <= 1;
  }
  return false;
}
window.__b3 = {
  ready: function () { return typeof B2_READY !== "undefined" && B2_READY; },
  mat: function (z, tx, ty) { return b2Mat(z, tx, ty); },
  waterAt: b3WaterAt,
  collides: function (z, x, y) { return collides(x, y, 12, z); },
  props: function (z) { return (B2_LAYOUT[z] || []).length; }
};


// ===== 第三批 B 包美術 v1.1 整合：莫高窟／少林山道／開封／泰山／白馬寺／南戴河 =====
// 沿用前批系統（64 格、2x 畫一半、底部中心錨點、props 約 1.55x、shadow/foreground
// 同畫布、foreground_sort_y 排序、前景後半透明、collision/additional/walkable 同步
// 縮放、招牌遊戲渲染、預渲染地面、未載入 fallback 舊畫法）。未用 transition 已剪走。
// 莫高崖壁／泰山崖壁／開封城牆橫接（東邊留缺口俾分區怪群）；棧道／石階／化境台／
// 封禪台／棧橋／漁船甲板 walkable 可行、欄杆碰撞；泰山雲海同莫高薄煙係
// ground_overlay visual_only（預渲染入地面、唔遮路、冇碰撞）；少林溪水／南戴河海水
// 阻擋、怪唔入水（b2InWater 拉返出生點），石橋／棧橋／甲板係局部例外。
Object.assign(B2_ART.meta, B4_ART.meta);
Object.assign(B2_ART.images, B4_ART.images);
Object.assign(B2_LAYOUT, {"mogao":[["mogao_building_cliff_segment_01",350,460,null,null,{}],["mogao_building_cliff_segment_01",648,460,null,null,{}],["mogao_building_cliff_segment_01",946,460,null,null,{}],["mogao_building_cliff_segment_01",1244,460,null,null,{}],["mogao_building_cliff_segment_01",1542,460,null,null,{}],["mogao_building_cliff_segment_01",1840,460,null,null,{}],["mogao_building_cliff_segment_01",2138,460,null,null,{}],["mogao_building_mural_niche_01",500,505,"壁畫窟",-120,{}],["mogao_building_empty_niche_01",800,505,"空窟",-120,{}],["mogao_building_mural_niche_01",1350,500,null,null,{}],["mogao_building_empty_niche_01",1700,505,"空窟",-120,{}],["mogao_object_cliff_catwalk_01",1350,620,"崖腳棧道",-150,{}],["mogao_building_nine_storey_pavilion_01",2050,780,"九層樓",-470,{}],["mogao_building_scripture_cave_gate_01",2480,540,"藏經洞",-230,{}],["mogao_building_warden_hut_01",320,760,"守窟人小屋",-150,{}],["mogao_overlay_desert_smoke_01",1050,980,null,0,{"ground":1,"alpha":0.55}],["mogao_overlay_desert_smoke_01",2350,1150,null,0,{"ground":1,"alpha":0.45}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["莫高窟","Lv.34–40 · 壁畫飛天"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 龍門","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["少林山道 →","行去路口"]}],["common_object_blank_stele_01",1080,700,"莫高窟碑",-150,{}],["qinling_object_brazier_01",1780,820,null,null,{}],["qinling_object_brazier_01",2320,820,null,null,{}],["qinling_object_brazier_01",1120,680,null,null,{}],["qinling_object_brazier_01",1580,680,null,null,{}],["qinling_object_pottery_jar_01",520,900,null,null,{}],["qinling_object_pottery_jar_01",2600,700,null,null,{}],["common_nature_dead_poplar_01",760,330,null,null,{}],["common_nature_dead_poplar_01",1500,300,null,null,{}],["common_nature_dead_poplar_01",2650,360,null,null,{}],["common_nature_dead_poplar_01",1000,1520,null,null,{}],["common_nature_dead_poplar_01",2150,1620,null,null,{}],["common_nature_dead_poplar_01",420,1420,null,null,{}],["common_nature_dead_poplar_01",3050,900,null,null,{}],["common_nature_rock_01",900,1180,null,null,{}],["common_nature_rock_02",1700,1300,null,null,{}],["common_nature_rock_01",2600,1050,null,null,{}],["common_nature_rock_02",1300,1450,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}],["common_object_lantern_post_01",740,600,null,null,{}]],"shaolin":[["shaolin_building_mountain_gateway_01",300,780,"少林山門",-230,{}],["shaolin_building_monks_quarters_01",1100,500,"僧舍",-230,{}],["shaolin_building_sutra_archive_backdrop_01",2050,450,"藏經閣",-230,{}],["shaolin_object_training_court_01",1650,720,"練武場",-170,{}],["shaolin_object_wooden_training_dummy_01",1530,745,null,null,{}],["shaolin_object_wooden_training_dummy_01",1650,745,null,null,{}],["shaolin_object_wooden_training_dummy_01",1770,745,null,null,{}],["zhengzhou_object_weapons_rack_01",1980,720,"兵器架",-150,{}],["shaolin_object_mountain_steps_01",1500,1000,"石階",-180,{}],["shaolin_object_mountain_steps_01",900,1350,null,null,{}],["shaolin_object_brook_bridge_01",2400,900,"溪橋",-150,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["少林山道","Lv.38–44 · 木人銅人"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 莫高窟","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["開封 →","行去路口"]}],["common_object_octagonal_stone_lantern_01",120,850,null,null,{}],["common_object_octagonal_stone_lantern_01",520,850,null,null,{}],["common_object_octagonal_stone_lantern_01",2150,760,null,null,{}],["common_object_octagonal_stone_lantern_01",2650,760,null,null,{}],["common_object_blank_stele_01",760,650,"少林碑",-150,{}],["common_object_incense_burner_01",1650,560,null,null,{}],["common_nature_pine_01",800,320,null,null,{}],["common_nature_pine_01",1400,300,null,null,{}],["common_nature_pine_01",2750,300,null,null,{}],["common_nature_pine_01",1050,1550,null,null,{}],["common_nature_pine_01",2050,1500,null,null,{}],["common_nature_pine_01",420,1450,null,null,{}],["common_nature_pine_01",3050,700,null,null,{}],["common_nature_rock_01",1000,1150,null,null,{}],["common_nature_rock_02",1900,1250,null,null,{}],["common_nature_rock_01",2900,1050,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}]],"kaifeng":[["kaifeng_building_blue_grey_city_wall_01",200,430,null,null,{}],["kaifeng_building_blue_grey_city_wall_01",498,430,null,null,{}],["kaifeng_building_blue_grey_city_wall_01",796,430,null,null,{}],["kaifeng_building_blue_grey_city_wall_01",1400,430,null,null,{}],["kaifeng_building_blue_grey_city_wall_01",1698,430,null,null,{}],["kaifeng_building_blue_grey_city_wall_01",1996,430,null,null,{}],["kaifeng_building_blue_grey_city_wall_01",2294,430,null,null,{}],["kaifeng_building_city_gate_01",1100,450,"開封城門",-240,{}],["kaifeng_building_prefecture_01",400,730,"開封府衙",-240,{}],["kaifeng_building_transcendence_platform_01",1050,790,"化境台",-260,{}],["kaifeng_building_xiangguo_temple_gateway_01",1680,720,"大相國寺",-230,{}],["kaifeng_building_wine_restaurant_01",340,1290,"酒樓",-240,{}],["kaifeng_building_herbal_pharmacy_01",780,1290,"藥鋪",-230,{}],["kaifeng_building_weapons_shop_01",1320,1290,"兵器鋪",-230,{}],["kaifeng_building_carriage_relay_01",1880,1290,"馬車驛",-230,{}],["kaifeng_building_food_stall_01",620,1160,"夜市食檔",-150,{}],["kaifeng_building_silk_stall_01",1480,1140,"綢緞檔",-150,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["開封","安全城 · 儀式／試煉塔／幫會"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 少林山道","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["泰山 →","行去路口"]}],["zhengzhou_object_stone_lion_01",180,800,null,null,{}],["zhengzhou_object_stone_lion_01",620,800,null,null,{}],["zhengzhou_object_flagpole_01",760,900,null,null,{}],["zhengzhou_object_flagpole_01",1360,900,null,null,{}],["zhengzhou_object_flagpole_01",760,620,null,null,{}],["zhengzhou_object_flagpole_01",2050,900,null,null,{}],["common_object_lantern_post_01",560,920,null,null,{}],["common_object_lantern_post_01",1540,920,null,null,{}],["common_object_lantern_post_01",1050,1080,null,null,{}],["common_object_lantern_post_01",2100,1080,null,null,{}],["common_object_notice_board_01",1450,640,"告示牌",-150,{}],["common_object_well_01",2150,700,"水井",-160,{}],["zhengzhou_object_horse_cart_01",2120,1180,null,null,{}],["common_object_octagonal_stone_lantern_01",1420,800,null,null,{}],["common_object_octagonal_stone_lantern_01",1940,800,null,null,{}],["common_nature_pine_01",300,300,null,null,{}],["common_nature_poplar_01",700,300,null,null,{}],["common_nature_willow_01",1600,300,null,null,{}],["common_nature_pine_01",2050,300,null,null,{}],["common_nature_willow_01",260,1150,null,null,{}],["common_nature_poplar_01",2250,1450,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}],["common_object_barrel_01",2050,1290,null,null,{}]],"taishan":[["taishan_building_summit_cliff_01",350,460,null,null,{}],["taishan_building_summit_cliff_01",648,460,null,null,{}],["taishan_building_summit_cliff_01",946,460,null,null,{}],["taishan_building_summit_cliff_01",1244,460,null,null,{}],["taishan_building_summit_cliff_01",2050,460,null,null,{}],["taishan_building_summit_cliff_01",2348,460,null,null,{}],["taishan_building_south_heaven_gateway_01",1650,580,"南天門",-240,{}],["taishan_building_fengshan_terrace_01",1650,830,"封禪台",-260,{}],["taishan_building_summit_shrine_01",2280,650,"山頂小廟",-230,{}],["taishan_building_summit_tea_shed_01",330,790,"茶棚",-160,{}],["taishan_nature_welcoming_pine_01",1120,720,"迎客松",-260,{}],["taishan_object_summit_steps_01",1650,1120,"登山石階",-180,{}],["taishan_object_summit_steps_01",900,1350,null,null,{}],["taishan_object_iron_chain_railing_01",700,580,null,null,{}],["taishan_object_iron_chain_railing_01",2450,580,null,null,{}],["taishan_overlay_cloud_sea_01",520,420,null,0,{"ground":1,"alpha":0.8}],["taishan_overlay_cloud_sea_01",2620,420,null,0,{"ground":1,"alpha":0.8}],["taishan_overlay_cloud_sea_01",520,1780,null,0,{"ground":1,"alpha":0.65}],["taishan_overlay_cloud_sea_01",2950,1780,null,0,{"ground":1,"alpha":0.65}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["泰山","Lv.44–50 · 封禪台"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 開封","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["白馬寺 →","行去路口"]}],["common_object_blank_stele_01",1380,640,"泰山碑",-150,{}],["common_object_octagonal_stone_lantern_01",1380,900,null,null,{}],["common_object_octagonal_stone_lantern_01",1920,900,null,null,{}],["common_object_incense_burner_01",2280,720,null,null,{}],["common_nature_pine_01",800,320,null,null,{}],["common_nature_pine_01",2750,320,null,null,{}],["common_nature_pine_01",1050,1550,null,null,{}],["common_nature_pine_01",2150,1500,null,null,{}],["common_nature_pine_01",420,1450,null,null,{}],["common_nature_pine_01",3050,800,null,null,{}],["taishan_nature_welcoming_pine_01",2600,1150,null,null,{}],["common_nature_rock_01",1000,1180,null,null,{}],["common_nature_rock_02",2000,1280,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}]],"baima":[["baima_building_temple_gateway_01",300,780,"白馬寺山門",-230,{}],["baima_building_buddha_hall_01",1650,640,"大殿",-250,{}],["baima_building_bell_tower_01",2280,720,"鐘樓",-250,{}],["baima_building_monks_quarters_01",1100,500,"僧舍",-230,{}],["baima_object_white_horse_statue_01",1400,920,"白馬像",-170,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["白馬寺","Lv.48–54 · 神駒出沒"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 泰山","行去路口"]}],["common_object_signpost_01",3250,880,null,0,{"sign":["南戴河 →","行去路口"]}],["common_object_octagonal_stone_lantern_01",120,850,null,null,{}],["common_object_octagonal_stone_lantern_01",520,850,null,null,{}],["common_object_octagonal_stone_lantern_01",1350,720,null,null,{}],["common_object_octagonal_stone_lantern_01",1950,720,null,null,{}],["common_object_incense_burner_01",1650,720,null,null,{}],["common_object_blank_stele_01",1150,900,"白馬寺碑",-150,{}],["baima_nature_ginkgo_01",800,350,null,null,{}],["baima_nature_ginkgo_01",2050,350,null,null,{}],["baima_nature_ginkgo_01",2600,900,null,null,{}],["baima_nature_ginkgo_01",1000,1500,null,null,{}],["baima_nature_ginkgo_01",1900,1450,null,null,{}],["baima_nature_ginkgo_01",420,1450,null,null,{}],["baima_nature_ginkgo_01",2900,350,null,null,{}],["common_nature_pine_01",1400,320,null,null,{}],["common_nature_pine_01",1050,1180,null,null,{}],["common_nature_pine_01",2400,1300,null,null,{}],["common_nature_rock_01",900,1250,null,null,{}],["common_nature_rock_02",2050,1150,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}]],"nandaihe":[["nandaihe_building_fisher_cottage_01",330,760,"漁家小屋",-160,{}],["nandaihe_building_sea_shrine_01",1200,540,"海神廟",-230,{}],["nandaihe_building_fish_market_01",780,1140,"魚市",-160,{}],["nandaihe_building_harbor_lighthouse_01",2620,640,"燈塔",-340,{}],["nandaihe_object_harbor_boardwalk_01",2800,900,"棧橋",-150,{"noCollide":1,"walk":[[2536,800,624,44]],"block":[[2640,790,396,6],[2640,846,374,6]]}],["nandaihe_object_fishing_boat_01",3050,970,"漁船",-260,{"noCollide":1,"walk":[[2884,806,280,68]],"block":[[3093,798,117,7],[2890,875,323,9]]}],["nandaihe_nature_coastal_reef_01",2900,650,null,null,{"noCollide":1}],["nandaihe_nature_coastal_reef_01",3050,1250,null,null,{"noCollide":1}],["nandaihe_nature_coastal_reef_01",3200,350,null,null,{}],["nandaihe_object_shell_stones_01",2550,900,null,null,{"noCollide":1}],["nandaihe_object_shell_stones_01",1500,2050,null,null,{}],["common_object_bounty_board_01",640,740,"懸賞榜",-84,{"npcBoard":1,"sortY":1010}],["common_object_signpost_01",880,880,null,0,{"sign":["南戴河","Lv.52–60 · 渤海蛟王"]}],["common_object_signpost_01",150,880,null,0,{"sign":["← 白馬寺","行去路口"]}],["common_object_signpost_01",2620,880,null,0,{"noCollide":1,"sign":["棧橋漁船","甲板可行"]}],["huanghe_object_fishing_net_rack_01",1050,1150,"漁網架",-160,{}],["huanghe_object_mooring_bollard_01",2680,760,null,null,{"noCollide":1}],["huanghe_object_mooring_bollard_01",2680,960,null,null,{"noCollide":1}],["common_object_octagonal_stone_lantern_01",1050,620,null,null,{}],["common_object_octagonal_stone_lantern_01",1350,620,null,null,{}],["common_object_incense_burner_01",1200,620,null,null,{}],["common_object_blank_stele_01",2450,720,"望海碑",-150,{}],["common_nature_willow_01",800,350,null,null,{}],["common_nature_poplar_01",1800,350,null,null,{}],["common_nature_willow_01",1050,1550,null,null,{}],["common_nature_poplar_01",2150,1450,null,null,{}],["common_nature_rock_01",1600,1250,null,null,{}],["common_nature_rock_02",2300,1100,null,null,{}],["common_object_crate_01",150,1080,null,null,{}],["common_object_barrel_01",700,1090,null,null,{}],["common_object_barrel_01",950,1180,null,null,{}]]});
B2_ZONES.mogao = 1; B2_ZONES.shaolin = 1; B2_ZONES.kaifeng = 1;
B2_ZONES.taishan = 1; B2_ZONES.baima = 1; B2_ZONES.nandaihe = 1;
window.__b4 = {
  ready: function () { return typeof B2_READY !== "undefined" && B2_READY; },
  mat: function (z, tx, ty) { return b2Mat(z, tx, ty); },
  waterAt: function (z, x, y) { return b2InWater(z, x, y); },
  collides: function (z, x, y) { return collides(x, y, 12, z); },
  props: function (z) { return (B2_LAYOUT[z] || []).length; },
  path: function (z, sx, sy, tx, ty) {
    var p = findAutoPath(sx, sy, tx, ty, z);
    return p ? p.length : null;
  },
  transitions: function (z) {
    var used = {}, missing = [];
    for (var ty = 0; ty < Math.ceil(mapH(z) / 64); ty++)
      for (var tx = 0; tx < Math.ceil(mapW(z) / 64); tx++) {
        var base = b2Mat(z, tx, ty);
        var corners = [b2Mat(z, tx - 1, ty - 1), b2Mat(z, tx + 1, ty - 1),
          b2Mat(z, tx + 1, ty + 1), b2Mat(z, tx - 1, ty + 1)];
        var targets = {};
        corners.forEach(function (c) { if (c !== base) targets[c] = true; });
        for (var t in targets) {
          var mask = 0;
          corners.forEach(function (c, ci) { if (c === t) mask |= (1 << ci); });
          if (mask === 0 || mask === 15) continue;
          var id = b2TransId(z, base, t, mask);
          if (id) used[id] = 1; else missing.push(base + ">" + t + ":" + mask);
        }
      }
    return { used: Object.keys(used).sort(), missing: missing };
  }
};


// ===== 強制更新掣（首頁＋設定）＋版本顯示＋PWA 自動更新 =====
// PWA 只喺 https 且同目錄有 sw.js（分拆版提供）先註冊；file:// 本地單檔唔註冊、唔報錯。
// sw.js 檔名固定唔加 ?v，updateViaCache:'none' 確保每次查新版都攞最新 sw.js。
(function () {
  var ver = window.BUILD_VERSION || "";
  var bv = document.getElementById("buildVer");
  if (bv) bv.textContent = "版本 " + ver;
  var sv = document.getElementById("settingsVer");
  if (sv) sv.textContent = "目前版本 " + ver;
  function doForceUpdate(btn) {
    if (btn) { btn.disabled = true; btn.textContent = "更新中…保留存檔"; }
    try { if (typeof char !== "undefined" && char && typeof persist === "function") persist(); } catch (e) {}
    if (typeof showToast === "function") showToast("強制更新中：清舊快取，存檔保留…", 2600);
    // __mxClearOldData 會清晒 Cache Storage＋註銷全部 service worker，存檔/備份槽保留
    if (window.__mxForceReload) window.__mxForceReload();
    else location.reload();
  }
  ["forceUpdateBtn", "forceUpdateSettingsBtn"].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", function () { doForceUpdate(btn); });
  });
  window.__mxForceUpdate = doForceUpdate;

  // ---------- PWA ----------
  var reg = null, updateWorker = null, lastCheckAt = 0;
  var hadController = false;
  try { hadController = !!(navigator.serviceWorker && navigator.serviceWorker.controller); } catch (e) {}
  function el(id) { return document.getElementById(id); }
  function standalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true;
    } catch (e) { return false; }
  }
  var state = "checking"; // checking|local|insecure|unsupported|nosw|offline|active|update
  function statusText() {
    if (state === "local") return "PWA：本地單檔版，唔使自動更新";
    if (state === "insecure") return "PWA：要 https 先啟用自動更新";
    if (state === "unsupported") return "PWA：呢個瀏覽器唔支援 service worker";
    if (state === "nosw") return "PWA：呢個站未提供 sw.js，自動更新未啟用";
    if (state === "offline") return "PWA：暫時連唔到伺服器，繼續用現版";
    if (state === "update") return "PWA：有新版可用，更新會保留存檔";
    if (state === "active") {
      var t = "PWA：自動更新已啟用";
      if (standalone()) t += " · 已安裝（主畫面開啟）";
      else if (window.__mxInstallPrompt) t += " · 可加到主畫面";
      return t;
    }
    return "PWA：檢查自動更新中…";
  }
  function refresh() {
    var t = statusText();
    ["pwaStatusSettings"].forEach(function (id) {
      var n = el(id); if (n) n.textContent = t;
    });
    var canInstall = !!window.__mxInstallPrompt && !standalone();
    ["pwaInstallTitleBtn", "pwaInstallSettingsBtn"].forEach(function (id) {
      var n = el(id); if (n) n.classList.toggle("hidden", !canInstall);
    });
    var canCheck = state !== "local" && state !== "insecure" && state !== "unsupported";
    ["pwaCheckSettingsBtn"].forEach(function (id) {
      var n = el(id); if (n) n.classList.toggle("hidden", !canCheck);
    }); // fx3-177 選單「檢查更新」細掣常駐，撳唔到 PWA 會出 toast 講明
  }
  window.__mxPWARefresh = refresh;
  function saveNow() {
    try { if (typeof char !== "undefined" && char && typeof persist === "function") persist(); } catch (e) {}
  }
  function reloadOnce() {
    try {
      if (sessionStorage.getItem("mx-pwa-reloaded") === ver) return;
      sessionStorage.setItem("mx-pwa-reloaded", ver);
    } catch (e) {}
    saveNow();
    location.reload();
  }
  function applyUpdate() {
    // 手動/標題自動更新：清走防重載旗標，等新 SW 接管（controllerchange）就 reload 一次
    try { sessionStorage.removeItem("mx-pwa-reloaded"); } catch (e) {}
    saveNow();
    var w = updateWorker || (reg && (reg.waiting || reg.installing));
    if (w) { try { w.postMessage({ type: "SKIP_WAITING" }); } catch (e) {} }
    // sw.js 若唔處理 SKIP_WAITING，2.5 秒後照 reload（network-first 會攞新版）
    setTimeout(reloadOnce, 2500);
  }
  function showUpdateBanner() {
    if (el("pwaUpdateBanner")) return;
    var bar = document.createElement("div");
    bar.id = "pwaUpdateBanner";
    bar.setAttribute("role", "alert");
    bar.className = "mxUpdateBanner"; // fx3-129 跟 --u/token 共用 class
    var msg = document.createElement("span");
    msg.textContent = "有新版，更新保留存檔";
    var go = document.createElement("button");
    go.type = "button"; go.textContent = "立即更新";
    go.className = "mxPopBtn primary";
    go.addEventListener("click", function () { go.disabled = true; go.textContent = "更新中…"; applyUpdate(); });
    var later = document.createElement("button");
    later.type = "button"; later.textContent = "稍後";
    later.className = "mxPopBtn";
    later.addEventListener("click", function () { bar.remove(); });
    bar.appendChild(msg); bar.appendChild(go); bar.appendChild(later);
    document.body.appendChild(bar);
  }
  function onUpdateReady(worker) {
    updateWorker = worker || updateWorker;
    state = "update"; refresh();
    var title = el("title");
    var onTitle = title && !title.classList.contains("hidden");
    if (onTitle) {
      if (typeof showToast === "function") showToast("有新版，自動更新中（存檔保留）…", 2200);
      setTimeout(applyUpdate, 700);
    } else {
      showUpdateBanner();
    }
  }
  function watchWorker(worker) {
    if (!worker) return;
    worker.addEventListener("statechange", function () {
      // installed + 已有舊 SW 控制緊 = 新版等緊接管；首次安裝（冇 controller）唔當更新
      if (worker.state === "installed" && navigator.serviceWorker.controller) onUpdateReady(worker);
    });
  }
  function checkForUpdate(manual, btn) {
    if (!reg) return Promise.resolve(false);
    lastCheckAt = Date.now();
    if (manual && btn) { btn.disabled = true; btn.textContent = "檢查中…"; }
    return reg.update().then(function () {
      if (reg.waiting && navigator.serviceWorker.controller) { onUpdateReady(reg.waiting); return true; }
      if (manual && typeof showToast === "function")
        showToast(reg.installing ? "發現新版，下載中…" : "已係最新版 " + ver, 2200);
      return !!reg.installing;
    }).catch(function () {
      if (manual && typeof showToast === "function")
        showToast("檢查更新失敗（可能離線），繼續用現版", 2600);
      return false;
    }).then(function (r) {
      if (manual && btn) { btn.disabled = false; btn.textContent = "檢查更新"; }
      refresh();
      return r;
    });
  }
  ["pwaCheckTitleBtn", "pwaCheckSettingsBtn"].forEach(function (id) {
    var btn = el(id);
    if (btn) btn.addEventListener("click", function () {
      if (reg) { checkForUpdate(true, btn); return; }
      // 未註冊到（離線／sw.js 未提供）：撳掣重試成個註冊流程
      btn.disabled = true; btn.textContent = "檢查中…";
      initPWA(true);
      setTimeout(function () {
        btn.disabled = false; btn.textContent = "檢查更新";
        if (!reg && typeof showToast === "function")
          showToast(state === "nosw" ? "呢個站未提供 sw.js，自動更新未啟用" : "暫時連唔到伺服器，稍後再試", 2600);
        refresh();
      }, 1800);
    });
  });
  ["pwaInstallTitleBtn", "pwaInstallSettingsBtn"].forEach(function (id) {
    var btn = el(id);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var installEvent = window.__mxInstallPrompt;
      if (!installEvent) { refresh(); return; }
      btn.disabled = true;
      try {
        installEvent.prompt();
        Promise.resolve(installEvent.userChoice).then(function (choice) {
          window.__mxInstallPrompt = null;
          btn.disabled = false;
          if (choice && choice.outcome === "accepted" && typeof showToast === "function")
            showToast("已加到主畫面，下次直接撳圖示入江湖", 2600);
          refresh();
        }).catch(function () { btn.disabled = false; refresh(); });
      } catch (e) { btn.disabled = false; refresh(); }
    });
  });
  function registerSW() {
    return navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
      .then(function (registration) {
        reg = registration;
        state = "active"; refresh();
        if (reg.waiting && navigator.serviceWorker.controller) onUpdateReady(reg.waiting);
        watchWorker(reg.installing);
        reg.addEventListener("updatefound", function () { watchWorker(reg.installing); });
        checkForUpdate(false); // 每次開機查新版
        document.addEventListener("visibilitychange", function () {
          if (document.visibilityState === "visible" && Date.now() - lastCheckAt > 60000)
            checkForUpdate(false);
        });
      });
  }
  var initStarted = false;
  function initPWA(retry) {
    if (initStarted && !retry) return;
    initStarted = true;
    refresh();
    if (location.protocol === "file:") { state = "local"; refresh(); return; }
    if (location.protocol !== "https:") { state = "insecure"; refresh(); return; }
    if (!("serviceWorker" in navigator)) { state = "unsupported"; refresh(); return; }
    if (!retry) navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController) { hadController = true; return; } // 首次安裝接管，唔 reload
      reloadOnce(); // 新版接管，reload 一次（session 旗標防無限）
    });
    // 已有註冊（例如離線重開）就直接註冊攞返；未有就先確認 sw.js 真係存在，
    // 避免喺冇 sw.js 嘅站（單檔/預覽）註冊報錯。
    navigator.serviceWorker.getRegistration().then(function (existing) {
      if (existing) return registerSW();
      return fetch("sw.js", { cache: "no-store" }).then(function (res) {
        var type = (res.headers.get("content-type") || "").toLowerCase();
        if (!res.ok || type.indexOf("text/html") >= 0) { state = "nosw"; refresh(); return null; }
        return registerSW();
      });
    }).catch(function () {
      // 離線／註冊失敗：唔影響遊戲，繼續用現版
      state = reg ? "active" : "offline"; refresh();
    });
  }
  window.__mxPWA = {
    check: function () { return checkForUpdate(true); },
    state: function () { return state; },
    registration: function () { return reg; }
  };
  initPWA();
})();

var B2_IMG = {}, B2_READY = false, B2_GROUND = {}, B2_CACHE = {};
function b2Ready(zone) { return B2_READY && !!B2_ZONES[zone]; }
function b2Mat(zone, tx, ty) {
  tx = Math.max(0, Math.min(Math.ceil(mapW(zone) / 64) - 1, tx));
  ty = Math.max(0, Math.min(Math.ceil(mapH(zone) / 64) - 1, ty));
  if (zone === "zhengzhou") {
    if (tx >= 17 && tx <= 20 && ty <= 6) return "stone";
    if (tx >= 28 && ty >= 8 && ty <= 12) return "dirt";               // 東去黃河大路
    if (tx >= 38 && ty >= 3 && ty <= 21) {                            // 城東市集街區
      if (tx === 41 || tx === 42 || tx === 46 || tx === 47) return "stone";
      if (ty === 6 || ty === 17) return "stone";
      return "plaza";
    }
    if (ty >= 22 && tx >= 3 && tx <= 34) {                            // 城南新街
      if (ty === 25 || ty === 26) return "stone";
      if (tx === 10 || tx === 11 || tx === 24 || tx === 25) return "stone";
      return "plaza";
    }
    if (tx >= 3 && tx <= 34 && ty >= 7 && ty <= 19) return "plaza";
    if (tx >= 2 && tx <= 35 && ty >= 3 && ty <= 21) return "stone";
    if (tx >= 16 && tx <= 21 && ty >= 22) return "dirt";
    return "grass";
  }
  if (zone === "huanghe") {
    var top = tx < 10 ? 2 : tx < 20 ? 3 : tx < 30 ? 2 : 3;
    var bot = tx < 8 ? 6 : tx < 18 ? 7 : tx < 28 ? 6 : 7;
    if (ty >= top && ty <= bot) return "water";
    if (ty === bot + 1 || ty === top - 1) return "sand";
    if (tx >= 27 && tx <= 34 && ty >= 9 && ty <= 13) return "sand";
    if (ty >= 15 && tx < 20) return "grass";
    if (ty >= 19 || ty <= 1) return "grass";
    return "mud";
  }
  if (zone === "qinling") {
    if (tx >= 30 && tx <= 32 && ty >= 7 && ty <= 23) return "spirit_road";
    if (ty <= 6 && tx >= 24) return "mound";
    if (ty <= 3) return "mound";
    if (ty >= 11 && ty <= 13) return "gravel";
    if (tx >= 1 && tx <= 10 && ty >= 8 && ty <= 16) return "gravel";
    if (tx >= 18 && tx <= 26 && ty >= 15 && ty <= 20) return "gravel";
    return "soil";
  }
  if (zone === "yumen") {
    if (tx >= 2 && tx <= 10 && ty >= 8 && ty <= 16) return "flagstone"; // 關內石板廣場（安全區）
    if (ty >= 11 && ty <= 13 && tx >= 15) return "caravan_track";       // 碎石驛道向東
    if (tx >= 13 && ty >= 8 && ty <= 16) return "sand";                  // 驛道兩邊黃沙
    if (ty <= 2 && tx >= 14) return "sand";                              // 北邊大漠
    if (tx >= 38 && ty >= 18) return "sand";                             // 東南沙地
    if (ty >= 31 && tx >= 20) return "sand";                             // 南邊沙帶
    if (tx >= 16 && tx <= 22 && ty >= 4 && ty <= 5) return "dry_grass";
    if (tx >= 6 && tx <= 11 && ty >= 20 && ty <= 23) return "dry_grass";
    if (tx >= 24 && tx <= 30 && ty >= 20 && ty <= 24) return "dry_grass";
    return "ram";                                                        // 夯土基底
  }
  if (zone === "mingsha") {
    if (ty === 5 && tx >= 22 && tx <= 28) return "meadow";               // 月牙泉碗內草甸
    if (ty === 6 && tx >= 23 && tx <= 27) return "meadow";
    if (ty === 7 && tx === 25) return "meadow";
    if (tx >= 20 && tx <= 30 && ty >= 4 && ty <= 11) return "wet_sand";  // 泉周濕沙（kit 範圍）
    if (ty >= 11 && ty <= 12 && tx >= 11 && tx <= 20) return "wet_sand"; // 茶寮去泉邊沙路
    if (ty === 12 && tx >= 21 && tx <= 29) return "wet_sand";            // 南岸濕沙
    if (tx >= 1 && tx <= 10 && ty >= 8 && ty <= 16) return "meadow";     // 綠洲營地（安全區）
    if (tx >= 17 && tx <= 34 && ty >= 2 && ty <= 7) return "meadow";     // 泉北草甸
    if (tx >= 31 && tx <= 36 && ty >= 8 && ty <= 14) return "meadow";    // 泉東草甸
    if (tx >= 36 && tx <= 43 && ty >= 19 && ty <= 25) return "meadow";
    return "dune";                                                       // 波紋沙丘基底
  }
  if (zone === "taer") {
    if (tx >= 27 && tx <= 33 && ty >= 10 && ty <= 12) return "step_stone"; // 大殿前石階磚面
    if (tx >= 4 && tx <= 6 && ty >= 13 && ty <= 15) return "step_stone";   // 山門內石階
    if (tx >= 2 && tx <= 11 && ty >= 8 && ty <= 16) return "plaza";        // 山門廣場（安全區）
    if (tx >= 12 && tx <= 23 && ty >= 11 && ty <= 13) return "plaza";      // 經幡坡石板路
    if (tx >= 24 && tx <= 35 && ty >= 4 && ty <= 14) return "plaza";        // 寺院廣場
    if (ty >= 11 && ty <= 13 && tx >= 37) return "dirt";                   // 東去泥路
    if (tx >= 8 && tx <= 9 && ty >= 18 && ty <= 30) return "dirt";         // 南下山道
    if (tx >= 29 && tx <= 30 && ty <= 2) return "dirt";                    // 北邊泥路
    if (ty >= 20 && ty <= 21 && tx >= 38 && tx <= 46) return "dirt";
    return "grass";
  }
  if (zone === "huaqing") {
    if (tx >= 21 && tx <= 30 && ty >= 7 && ty <= 13) return "stone_bank"; // 溫泉池石岸（kit 範圍）
    if (ty >= 11 && ty <= 13 && tx <= 19) return "path";                   // 溫泉徑（西）
    if (ty >= 11 && ty <= 13 && tx >= 32) return "path";                   // 溫泉徑（東）
    if (tx >= 6 && tx <= 7 && ty >= 17 && ty <= 26) return "path";         // 行宮南小徑
    if (tx >= 32 && tx <= 33 && ty >= 3 && ty <= 10) return "path";        // 飛霜殿小徑
    return "garden";                                                       // 園林草地基底
  }
  if (zone === "mogao") {
    if (ty >= 4 && ty <= 8 && tx >= 3 && tx <= 41) return "clay_ledge"; // 崖腳土（崖壁／洞窟／棧道）
    if (ty <= 3 && tx >= 3 && tx <= 41) return "scree";                  // 崖頂碎石
    if (tx >= 1 && tx <= 14 && ty >= 8 && ty <= 17) return "scree";       // 守窟營地（安全區）
    if (ty >= 11 && ty <= 13) return "scree";                             // 東西碎石路
    if (tx >= 26 && tx <= 36 && ty >= 8 && ty <= 14) return "scree";      // 九層樓前庭
    if (tx >= 38 && tx <= 46 && ty >= 18 && ty <= 24) return "scree";
    if (tx >= 8 && tx <= 16 && ty >= 24 && ty <= 30) return "scree";
    if (tx >= 24 && tx <= 32 && ty >= 26 && ty <= 32) return "scree";
    if (tx >= 2 && tx <= 8 && ty >= 20 && ty <= 26) return "scree";
    return "sand";                                                       // 黃沙基底
  }
  if (zone === "shaolin") {
    if (tx >= 37 && tx <= 38) return "brook";                             // 溪水（阻擋，石橋例外）
    if (tx === 36 || tx === 39) return "bank_rock";                       // 溪邊山石
    if (tx === 35 && ty >= 4 && ty <= 7) return "bank_rock";
    if (tx >= 41 && tx <= 42 && ty >= 20 && ty <= 24) return "bank_rock";
    if (tx >= 1 && tx <= 14 && ty >= 8 && ty <= 17) return "trail_stone"; // 山門廣場（安全區）
    // 石階山道同溪邊山石之間留一格松林隔帶（冇 trail/bank 過渡素材，唔好貼角）
    if (ty >= 11 && ty <= 13 && (tx <= 34 || tx >= 41)) return "trail_stone";
    if (tx >= 23 && tx <= 29 && ty >= 8 && ty <= 12) return "trail_stone"; // 練武場
    if (tx >= 29 && tx <= 33 && ty >= 5 && ty <= 9) return "trail_stone";  // 藏經閣前庭
    return "pine_floor";                                                 // 松林地面基底
  }
  if (zone === "kaifeng") {
    if (ty >= 12 && ty <= 13) return "avenue";                            // 東西主街
    if (tx >= 16 && tx <= 17 && ty >= 3 && ty <= 21) return "avenue";     // 城門南北主街
    if (tx >= 33 && ty >= 11 && ty <= 14) return "avenue";                // 城東大路
    if (ty >= 20 && ty <= 21 && tx >= 2 && tx <= 32) return "avenue";     // 南街（酒樓藥鋪兵器鋪馬車驛）
    if (tx >= 2 && tx <= 32 && ty >= 7 && ty <= 19) return "court";       // 城內廣場磚（安全城）
    return "grass";                                                      // 城牆外／城南草地
  }
  if (zone === "taishan") {
    if (ty >= 11 && ty <= 13) return "ascent_stone";                      // 東西登山路
    if (tx >= 1 && tx <= 14 && ty >= 8 && ty <= 17) return "ascent_stone"; // 茶棚廣場（安全區）
    if (tx >= 22 && tx <= 32 && ty >= 7 && ty <= 14) return "ascent_stone"; // 封禪台前庭
    if (tx >= 24 && tx <= 27 && ty >= 3 && ty <= 10) return "ascent_stone"; // 南天門石階道
    if (ty >= 4 && ty <= 8 && tx >= 3 && tx <= 41) return "ledge";        // 崖腳石地
    if (tx >= 6 && tx <= 12 && ty >= 20 && ty <= 26) return "ledge";
    if (tx >= 38 && tx <= 45 && ty >= 18 && ty <= 24) return "ledge";
    return "pine_floor";                                                 // 松林地面基底
  }
  if (zone === "baima") {
    if (tx >= 1 && tx <= 14 && ty >= 8 && ty <= 17) return "paving";      // 山門廣場（安全區）
    if (ty >= 11 && ty <= 13) return "paving";                            // 東西石板路
    if (tx >= 22 && tx <= 34 && ty >= 7 && ty <= 14) return "paving";     // 大殿前庭
    if (tx >= 33 && tx <= 38 && ty >= 8 && ty <= 12) return "paving";     // 鐘樓前庭
    if (tx >= 16 && tx <= 22 && ty >= 4 && ty <= 8) return "ginkgo_floor"; // 銀杏落葉
    if (tx >= 36 && tx <= 44 && ty >= 16 && ty <= 22) return "ginkgo_floor";
    if (tx >= 6 && tx <= 14 && ty >= 24 && ty <= 30) return "ginkgo_floor";
    if (tx >= 26 && tx <= 34 && ty >= 25 && ty <= 31) return "ginkgo_floor";
    if (tx >= 44 && tx <= 50 && ty >= 4 && ty <= 9) return "ginkgo_floor";
    return "grass";                                                      // 草地基底
  }
  if (zone === "nandaihe") {
    if ((tx >= 43 && ty >= 9 && ty <= 15) || (tx >= 46 && ty <= 8) ||
        (tx >= 47 && ty >= 24) || ty >= 34) return "sea";                 // 海水（阻擋，棧橋／甲板例外）
    if (tx >= 38 && tx <= 42 && ty >= 6 && ty <= 16) return "tidal_rock"; // 燈塔礁岸／棧橋岸
    if (tx >= 44 && tx <= 46 && ty >= 20 && ty <= 27) return "tidal_rock"; // 東南礁灘
    if (tx >= 18 && tx <= 24 && ty >= 32 && ty <= 33) return "tidal_rock"; // 南岸礁石
    if (tx >= 1 && tx <= 14 && ty >= 8 && ty <= 17) return "harbor_mud";  // 漁港廣場（安全區）
    if (ty >= 11 && ty <= 13 && tx <= 28) return "harbor_mud";            // 漁港泥路
    if (tx >= 8 && tx <= 16 && ty >= 15 && ty <= 19) return "harbor_mud"; // 魚市前庭
    return "beach";                                                      // 沙灘基底
  }
  var span = (ty >= 14 && ty <= 17) ? [22, 24] : [24, 26]; // 龍門河彎：橋段 24-26（3 格）
  if (tx >= span[0] && tx <= span[1]) return "water";
  if ((tx === span[0] - 1 || tx === span[1] + 1) && ty >= 5) return "shingle";
  if (ty <= 1) return "grass";
  if (ty <= 4) return "cliff";
  if (tx >= 27 && tx <= 33 && ty >= 6 && ty <= 9) return "step_stone";
  if (tx >= 2 && tx <= 9 && ty >= 10 && ty <= 14) return "step_stone";
  if (tx >= 27 && ty >= 10) return "shingle";
  if (ty >= 15 && tx < 22) return "grass";
  if (tx < 22 && ty >= 10) return "grass";
  return "shingle";
}
var B2_GROUND_PREFIX = {
  "zhengzhou:grass": "common_ground_grass", "zhengzhou:dirt": "common_ground_dirt",
  "zhengzhou:stone": "zhengzhou_ground_stone", "zhengzhou:plaza": "zhengzhou_ground_plaza",
  "huanghe:grass": "common_ground_grass", "huanghe:mud": "huanghe_ground_mud",
  "huanghe:sand": "huanghe_ground_sand", "huanghe:water": "huanghe_ground_water",
  "qinling:soil": "qinling_ground_soil", "qinling:gravel": "qinling_ground_gravel",
  "qinling:mound": "qinling_ground_mound", "qinling:spirit_road": "qinling_ground_spirit_road",
  "longmen:grass": "common_ground_grass", "longmen:shingle": "longmen_ground_shingle",
  "longmen:water": "longmen_ground_water", "longmen:cliff": "longmen_ground_cliff",
  "longmen:step_stone": "longmen_ground_step_stone",
  "yumen:ram": "yumen_ground_ram", "yumen:sand": "yumen_ground_sand",
  "yumen:caravan_track": "yumen_ground_caravan_track",
  "yumen:flagstone": "yumen_ground_flagstone", "yumen:dry_grass": "yumen_ground_dry_grass",
  "mingsha:dune": "mingsha_ground_dune", "mingsha:wet_sand": "mingsha_ground_wet_sand",
  "mingsha:meadow": "mingsha_ground_meadow", "mingsha:spring": "mingsha_ground_spring",
  "taer:plaza": "taer_ground_plaza", "taer:step_stone": "taer_ground_step_stone",
  "taer:grass": "taer_ground_grass", "taer:dirt": "taer_ground_dirt",
  "huaqing:garden": "huaqing_ground_garden", "huaqing:path": "huaqing_ground_path",
  "huaqing:stone_bank": "huaqing_ground_stone_bank",
  "huaqing:hot_spring": "huaqing_ground_hot_spring",
  "mogao:sand": "mogao_ground_sand", "mogao:scree": "mogao_ground_scree",
  "mogao:clay_ledge": "mogao_ground_clay_ledge",
  "shaolin:pine_floor": "shaolin_ground_pine_floor",
  "shaolin:trail_stone": "shaolin_ground_trail_stone",
  "shaolin:bank_rock": "shaolin_ground_bank_rock", "shaolin:brook": "shaolin_ground_brook",
  "kaifeng:grass": "kaifeng_ground_grass", "kaifeng:avenue": "kaifeng_ground_avenue",
  "kaifeng:court": "kaifeng_ground_court",
  "taishan:pine_floor": "taishan_ground_pine_floor", "taishan:ledge": "taishan_ground_ledge",
  "taishan:ascent_stone": "taishan_ground_ascent_stone",
  "baima:grass": "baima_ground_grass", "baima:paving": "baima_ground_paving",
  "baima:ginkgo_floor": "baima_ground_ginkgo_floor",
  "nandaihe:sea": "nandaihe_ground_sea", "nandaihe:beach": "nandaihe_ground_beach",
  "nandaihe:harbor_mud": "nandaihe_ground_harbor_mud",
  "nandaihe:tidal_rock": "nandaihe_ground_tidal_rock"
};
function b2GroundId(zone, m, tx, ty) {
  var n = m === "sea" ? 5 : 3; // 南戴河海面有 _01-_05 五款浪紋
  return B2_GROUND_PREFIX[zone + ":" + m] + "_0" + (lzHash(tx, ty, 5) % n + 1);
}
function b2TransId(zone, base, target, mask) {
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var direct = zone + "_transition_" + base + "_to_" + target + "_" + pad(mask);
  if (B2_ART.images[direct]) return direct;
  var revMask = 15 - mask;
  if (revMask >= 1 && revMask <= 14) {
    var rev = zone + "_transition_" + target + "_to_" + base + "_" + pad(revMask);
    if (B2_ART.images[rev]) return rev;
  }
  return null;
}
function b2Props(zone) {
  if (B2_CACHE[zone]) return B2_CACHE[zone];
  var list = (B2_LAYOUT[zone] || []).map(function (a) {
    var p = { id: a[0], x: a[1], y: a[2], label: a[3] || null,
      labelDy: a[4] == null ? -96 : a[4] };
    var opts = a[5] || {};
    for (var k in opts) p[k] = opts[k];
    return p;
  });
  var rects = [], walks = [];
  list.forEach(function (p) {
    var meta = B2_ART.meta[p.id];
    if (!meta || p.ground) return;
    var cols = [];
    if (!p.noCollide) { // noCollide：欄杆喺登船口留缺口，改用 opts.block 明列碰撞
      if (meta.collision) cols.push(meta.collision);
      if (meta.additional_collisions) cols = cols.concat(meta.additional_collisions);
    }
    cols.forEach(function (c) { rects.push(b2Rect(p, c)); });
    (meta.walkable_surfaces || []).forEach(function (c) { walks.push(b2Rect(p, c)); });
    if (p.walk) { // 明列可行帶（棧橋→甲板全段連通，唔俾海水格截斷）
      var walkRects = Array.isArray(p.walk[0]) ? p.walk : [p.walk];
      walkRects.forEach(function (b) { walks.push({ x: b[0], y: b[1], w: b[2], h: b[3] }); });
    }
    if (p.block) {
      var blocks = Array.isArray(p.block[0]) ? p.block : [p.block];
      blocks.forEach(function (b) { rects.push({ x: b[0], y: b[1], w: b[2], h: b[3] }); });
    }
  });
  var entry = { list: list, rects: rects, walks: walks };
  B2_CACHE[zone] = entry;
  return entry;
}
function b2Rect(p, c) {
  var X = c.x * LZ_S / 2, Y = c.y * LZ_S / 2, W = c.w * LZ_S / 2, H = c.h * LZ_S / 2;
  if (p.rot) return { x: p.x + Y, y: p.y - (X + W), w: H, h: W }; // 轉 -90°：船頭向北
  return { x: p.x + X, y: p.y + Y, w: W, h: H };
}
function b2OnWalk(zone, x, y) {
  var walks = b2Props(zone).walks;
  for (var i = 0; i < walks.length; i++) {
    var r = walks[i];
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return true;
  }
  return false;
}
function b2InWater(zone, x, y) {
  if (!B2_ZONES[zone]) return false;
  var m = b2Mat(zone, Math.floor(x / 64), Math.floor(y / 64));
  return (m === "water" || m === "brook" || m === "sea" || b3WaterAt(zone, x, y)) && !b2OnWalk(zone, x, y);
}
function b2Collides(x, y, fr, zone) {
  var inPortalLane = y > 620 && y < 980;
  if (y < 40 + fr || y > mapH(zone) - 34 - fr) return true;
  if ((x < 34 + fr || x > mapW(zone) - 34 - fr) && !inPortalLane) return true;
  if (x < 10 + fr || x > mapW(zone) - 10 - fr) return true;
  if (b2InWater(zone, x, y)) return true;
  var rects = b2Props(zone).rects;
  for (var i = 0; i < rects.length; i++) {
    var r = rects[i];
    if (circleRectHit(x, y, fr, r.x, r.y, r.w, r.h)) return true;
  }
  return false;
}
// 南戴河棧橋／甲板範圍（怪唔上甲板、導航分段共用）
function nandaiheOnPier(x, y) {
  return x > 2536 && x < 3170 && y > 775 && y < 895;
}
// 過河引導：黃河經棧道→跳板→渡船（甲板中心線 x=1200）；龍門經石橋（橋面 y=782）
function b2Steer(ex, ey, tx, ty) {
  if (typeof zone === "undefined") return null;
  if (zone === "huanghe") {
    var south = { x: 1200, y: 650 }, north = { x: 1200, y: 130 };
    var eN = ey < 220, eS = ey > 560, tN = ty < 220, tS = ty > 560;
    var onDeck = ex > 1130 && ex < 1270 && ey >= 110 && ey <= 680;
    if (onDeck) {
      if (tN && ey > 150) return north;
      if (tS && ey < 630) return south;
      return null;
    }
    if (eS && tN) return Math.hypot(south.x - ex, south.y - ey) > 34 ? south : north;
    if (eN && tS) return Math.hypot(north.x - ex, north.y - ey) > 34 ? north : south;
    if (ty >= 110 && ty <= 680 && tx > 1130 && tx < 1270 && (eS || eN)) return eS ? south : north;
    return null;
  }
  if (zone === "longmen") {
    var west = { x: 1395, y: 782 }, east = { x: 1875, y: 782 };
    var eW = ex < 1490, eE = ex > 1770, tW = tx < 1490, tE = tx > 1770;
    var onBridge = ex >= 1430 && ex <= 1830 && ey > 740 && ey < 825;
    if (onBridge) {
      if (tW && ex > 1445) return west;
      if (tE && ex < 1825) return east;
      return null;
    }
    if (eW && tE) return Math.hypot(west.x - ex, west.y - ey) > 34 ? west : east;
    if (eE && tW) return Math.hypot(east.x - ex, east.y - ey) > 34 ? east : west;
    return null;
  }
  if (zone === "shaolin") {
    // 少林溪橋：橋面帶 y799-843，兩端落腳 x2214／2586，唔好直衝溪水／欄杆
    var sw = { x: 2190, y: 821 }, se = { x: 2610, y: 821 };
    var eW2 = ex < 2280, eE2 = ex > 2520, tW2 = tx < 2280, tE2 = tx > 2520;
    var onBridge2 = ex >= 2200 && ex <= 2600 && ey > 780 && ey < 865;
    if (onBridge2) {
      if (tW2 && ex > 2230) return sw;
      if (tE2 && ex < 2570) return se;
      return null;
    }
    if (eW2 && tE2) return Math.hypot(sw.x - ex, sw.y - ey) > 34 ? sw : se;
    if (eE2 && tW2) return Math.hypot(se.x - ex, se.y - ey) > 34 ? se : sw;
    return null;
  }
  if (zone === "nandaihe") {
    // 南戴河棧橋→漁船甲板（batch3b-3）：可行帶 y800-844 全段連通，
    // 登船口 x2890-3093 闊缺口；引導分段行，唔好喺橋口／甲板口原地磨。
    var pierIn = { x: 2580, y: 821 }, pierOut = { x: 2470, y: 821 };
    var deckC = { x: 3050, y: 838 };
    var eOn = nandaiheOnPier(ex, ey), tOn = nandaiheOnPier(tx, ty);
    if (eOn && tOn) {
      if (ex < 2890 && tx > 2950) return deckC;          // 棧橋→甲板
      if (ex > 2950 && tx < 2890) return { x: 2720, y: 821 }; // 甲板→棧橋
      return null;
    }
    if (eOn && !tOn) {
      // 落橋：先沿橋面帶行返岸邊出口，唔好直切欄杆／海水
      if (ex > 2950) return deckC;
      return pierOut;
    }
    if (!eOn && tOn) {
      // 上橋：南岸／北岸先行去岸邊會合點，先至入橋口，唔斜切海灣
      if (ex > 2750 && ey > 1024 && Math.hypot(2680 - ex, 1080 - ey) > 40)
        return { x: 2680, y: 1080 };
      if (ex > 2940 && ey < 576 && Math.hypot(2700 - ex, 700 - ey) > 40)
        return { x: 2700, y: 700 };
      if (Math.hypot(pierIn.x - ex, pierIn.y - ey) > 34) return pierIn;
      return tx > 2890 ? deckC : { x: tx, y: 821 };
    }
    return null;
  }
  return null;
}
function b2SortLine(p) {
  var meta = B2_ART.meta[p.id];
  if (meta && typeof meta.foreground_sort_y === "number") {
    return p.y + meta.foreground_sort_y * LZ_S / 2;
  }
  return null;
}
function b2PlayerBehind(p) {
  if (typeof player === "undefined" || !player || p.rot || p.noFade || p.sliceOy) return false;
  var meta = B2_ART.meta[p.id];
  var line = b2SortLine(p);
  if (!meta || line === null || !B2_IMG[p.id + "_fg"]) return false;
  var w = meta.width / 2 * LZ_S, h = meta.height / 2 * LZ_S;
  return player.y < line - 4 && player.y > p.y - h - 16 && Math.abs(player.x - p.x) < w / 2 + 6;
}
function b2DrawPart(g, p, part) {
  var meta = B2_ART.meta[p.id];
  var img = B2_IMG[p.id + part];
  if (!meta || !img) return;
  var w = meta.width / 2 * LZ_S, h = meta.height / 2 * LZ_S;
  var alpha = part === "_fg" ? (p._fadeFg == null ? 1 : p._fadeFg)
    : (p._fadeBody == null ? 1 : p._fadeBody);
  g.save();
  if (alpha < 1) g.globalAlpha = alpha;
  if (p.rot) {
    g.translate(p.x, p.y); g.rotate(-Math.PI / 2);
    g.drawImage(img, -w / 2, -h, w, h);
  } else if (p.sliceOy && part === "") {
    g.drawImage(img, 0, 0, meta.width, p.sliceOy, p.x - w / 2, p.y - h, w, p.sliceOy / meta.height * h);
  } else if (p.sliceOy && part === "_slice") {
    g.drawImage(img, 0, p.sliceOy, meta.width, meta.height - p.sliceOy,
      p.x - w / 2, p.y - h + p.sliceOy / meta.height * h, w, (meta.height - p.sliceOy) / meta.height * h);
  } else {
    g.drawImage(img, p.x - w / 2, p.y - h, w, h);
  }
  g.restore();
  var labelPart2 = B2_IMG[p.id + "_fg"] ? "_fg" : "";
  if (part === labelPart2 && p.label) lzLabel(g, p.x + (p.labelX || 0), p.y + p.labelDy, p.label);
  if (part === labelPart2 && p.sign) lzLabel(g, p.x, p.y - 118, p.sign[0], p.sign[1]);
}
function b2BoardProp(zone) {
  var list = b2Props(zone).list;
  for (var i = 0; i < list.length; i++) if (list[i].npcBoard) return list[i];
  return null;
}
function b2AddDrawables(drawables, zone) {
  // 東西傳送口金圈（同小地圖金圈同位；冇傳送門嗰邊唔畫，例如南戴河東邊係海）
  var _pdef = (typeof MAP_DEFS !== "undefined") ? MAP_DEFS[zone] : null;
  var _rings = [];
  if (!_pdef || !_pdef.portals || _pdef.portals.west) _rings.push([55, 800]);
  if (!_pdef || !_pdef.portals || _pdef.portals.east) _rings.push([mapW(zone) - 55, 800]);
  _rings.forEach(function (pt) {
    drawables.push({ baseY: 790, tie: 0, draw: function () {
      var pulse = 0.65 + Math.sin(performance.now() / 380) * 0.25;
      ctx.save();
      ctx.strokeStyle = "rgba(242,209,107," + pulse + ")";
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(pt[0], pt[1], 34, 52, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(242,209,107,0.14)";
      ctx.beginPath(); ctx.ellipse(pt[0], pt[1], 34, 52, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } });
  });
  b2Props(zone).list.forEach(function (p) {
    if (p.npcBoard || p.ground) return;
    if (p.x < cam.x - 420 || p.x > cam.x + lastView.vw + 420) return;
    var behind = b2PlayerBehind(p);
    if (behind) LZ_OCCLUDED = true;
    var isBuilding = p.id.indexOf("building_") >= 0;
    var tFg = behind ? 0.48 : 1;
    var tBody = behind && isBuilding ? 0.6 : 1;
    p._fadeFg = (p._fadeFg == null ? 1 : p._fadeFg) + (tFg - (p._fadeFg == null ? 1 : p._fadeFg)) * 0.18;
    p._fadeBody = (p._fadeBody == null ? 1 : p._fadeBody) + (tBody - (p._fadeBody == null ? 1 : p._fadeBody)) * 0.18;
    if (Math.abs(p._fadeFg - tFg) < 0.02) p._fadeFg = tFg;
    if (Math.abs(p._fadeBody - tBody) < 0.02) p._fadeBody = tBody;
    var line = b2SortLine(p);
    var bodyY = p.sortY != null ? p.sortY : (line === null ? p.y : Math.min(p.y, line));
    drawables.push({ baseY: bodyY, tie: 0, draw: function () { b2DrawPart(ctx, p, ""); } });
    if (p.sliceOy) {
      drawables.push({ baseY: p.fgSortY, tie: 1, draw: function () { b2DrawPart(ctx, p, "_slice"); } });
    } else if (B2_IMG[p.id + "_fg"]) {
      drawables.push({ baseY: p.fgSortY != null ? p.fgSortY : (line === null ? p.y : line),
        tie: 1, draw: function () { b2DrawPart(ctx, p, "_fg"); } });
    }
  });
}
function b2Prerender(zone) {
  var cv = document.createElement("canvas");
  cv.width = mapW(zone); cv.height = mapH(zone);
  var g = cv.getContext("2d");
  g.fillStyle = "#8a9a6a"; g.fillRect(0, 0, mapW(zone), mapH(zone));
  for (var ty = 0; ty < Math.ceil(mapH(zone) / 64); ty++) {
    for (var tx = 0; tx < Math.ceil(mapW(zone) / 64); tx++) {
      var kit = B3_KITS[zone];
      if (kit && tx >= kit.ox && tx < kit.ox + kit.w && ty >= kit.oy && ty < kit.oy + kit.h) {
        // 曲線 kit（月牙泉／溫泉池）：跟 tile_rows 拼，null 鋪該行基底
        var kimg = B2_IMG[b2GroundId(zone, kit.rowBase[ty - kit.oy], tx, ty)];
        if (kimg) g.drawImage(kimg, tx * 64, ty * 64, 64, 64);
        var ktile = kit.rows[ty - kit.oy][tx - kit.ox];
        if (ktile && B2_IMG[ktile]) g.drawImage(B2_IMG[ktile], tx * 64, ty * 64, 64, 64);
        continue;
      }
      var base = b2Mat(zone, tx, ty);
      var img = B2_IMG[b2GroundId(zone, base, tx, ty)];
      if (img) g.drawImage(img, tx * 64, ty * 64, 64, 64);
      var corners = [b2Mat(zone, tx - 1, ty - 1), b2Mat(zone, tx + 1, ty - 1),
        b2Mat(zone, tx + 1, ty + 1), b2Mat(zone, tx - 1, ty + 1)];
      var targets = {};
      corners.forEach(function (c) { if (c !== base) targets[c] = true; });
      for (var t in targets) {
        var mask = 0;
        corners.forEach(function (c, ci) { if (c === t) mask |= (1 << ci); });
        if (mask === 0 || mask === 15) continue;
        var id = b2TransId(zone, base, t, mask);
        if (id && B2_IMG[id]) g.drawImage(B2_IMG[id], tx * 64, ty * 64, 64, 64);
      }
    }
  }
  // 裝飾散佈（無碰撞，確定性）：草地花草、秦陵枯草、河岸蘆葦
  var seed = zone.length * 7919 + 12345;
  function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  for (var i = 0; i < 380; i++) {
    var dx = 50 + rnd() * (mapW(zone) - 100), dy = 70 + rnd() * (mapH(zone) - 120);
    var m = b2Mat(zone, Math.floor(dx / 64), Math.floor(dy / 64));
    if (b3WaterAt(zone, dx, dy)) continue; // 裝飾唔落水面
    if (m === "water" || m === "brook" || m === "sea") continue;
    var did = null;
    if (m === "grass" || m === "meadow" || m === "garden") did = i % 3 === 0 ? "common_nature_flowers_01" : "common_nature_grass_tuft_01";
    else if (zone === "qinling" && (m === "soil" || m === "mound")) did = "qinling_nature_dry_grass_01";
    else if (m === "wet_sand" || m === "stone_bank") did = i % 2 ? "common_nature_reeds_01" : null;
    else if (m === "dry_grass") did = i % 2 ? "common_nature_grass_tuft_01" : null;
    else if (zone === "yumen" && m === "sand") did = i % 4 === 0 ? "common_nature_grass_tuft_01" : null;
    else if (m === "sand" || m === "shingle") did = i % 2 ? "common_nature_reeds_01" : null;
    else if (m === "pine_floor" || m === "ginkgo_floor") did = i % 3 === 0 ? "common_nature_flowers_01" : "common_nature_grass_tuft_01";
    else if (m === "beach" || m === "bank_rock") did = i % 3 === 0 ? "common_nature_reeds_01" : null;
    else if (m === "scree" || m === "clay_ledge") did = i % 4 === 0 ? "common_nature_grass_tuft_01" : null;
    if (!did || !B2_IMG[did]) continue;
    var dm = B2_ART.meta[did];
    var dw = dm.width / 2 * LZ_S, dh = dm.height / 2 * LZ_S;
    g.drawImage(B2_IMG[did], dx - dw / 2, dy - dh, dw, dh);
  }
  // 地面覆蓋層（秦陵裂石板／毒霧：純視覺，機關玩法不變）＋物件陰影
  b2Props(zone).list.forEach(function (p) {
    var meta = B2_ART.meta[p.id];
    if (!meta) return;
    var w = meta.width / 2 * LZ_S, h = meta.height / 2 * LZ_S;
    if (p.ground) {
      var img = B2_IMG[p.id];
      if (img) {
        g.save();
        if (p.alpha) g.globalAlpha = p.alpha;
        g.drawImage(img, p.x - w / 2, p.y - h, w, h);
        g.restore();
      }
      return;
    }
    var sh = B2_IMG[p.id + "_sh"];
    if (!sh) return;
    g.save();
    if (p.rot) { g.translate(p.x, p.y); g.rotate(-Math.PI / 2); g.drawImage(sh, -w / 2, -h, w, h); }
    else g.drawImage(sh, p.x - w / 2, p.y - h, w, h);
    g.restore();
  });
  var def = (typeof MAP_DEFS !== "undefined") ? MAP_DEFS[zone] : null;
  if (def && def.safe) {
    var sf = def.safe;
    g.fillStyle = "rgba(246,236,210,0.16)";
    rr(g, sf.x, sf.y, sf.w, sf.h, 26); g.fill();
    g.strokeStyle = "rgba(242,209,107,0.75)"; g.lineWidth = 3;
    g.setLineDash([14, 10]); rr(g, sf.x, sf.y, sf.w, sf.h, 26); g.stroke(); g.setLineDash([]);
    g.font = "900 22px 'Noto Serif TC','Songti TC',serif";
    var stitle = def.name + " · 安全休息區";
    var stw = g.measureText(stitle).width + 36;
    g.fillStyle = "rgba(43,33,24,0.88)";
    rr(g, sf.x + sf.w / 2 - stw / 2, sf.y - 46, stw, 34, 17); g.fill();
    g.strokeStyle = "rgba(242,209,107,0.8)"; g.lineWidth = 2; g.stroke();
    g.fillStyle = "#ffe9a8";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(stitle, sf.x + sf.w / 2, sf.y - 28);
  }
  if (def && def.traps) {
    def.traps.forEach(function (t) {
      g.fillStyle = "rgba(192,57,43,0.16)";
      g.beginPath(); g.ellipse(t.x, t.y, t.r, t.r * 0.55, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "rgba(192,57,43,0.85)"; g.lineWidth = 3;
      g.setLineDash([10, 8]);
      g.beginPath(); g.ellipse(t.x, t.y, t.r, t.r * 0.55, 0, 0, Math.PI * 2); g.stroke();
      g.setLineDash([]);
      g.fillStyle = "#8c2b21";
      g.font = "900 20px 'Noto Serif TC','Songti TC',serif";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("機關", t.x, t.y);
    });
  }
  B2_GROUND[zone] = cv;
}
function b2DrawGround(g, zone, camX, camY, vw, vh) {
  var cv = B2_GROUND[zone];
  if (!cv) return false;
  g.drawImage(cv, camX, camY, vw, vh, camX, camY, vw, vh);
  return true;
}
function b2Minimap(g, size, s, oy, zone, monsters) {
  var cols = { grass: "#7fae5c", plaza: "#ddd3b8", stone: "#aeb8bc", dirt: "#d9c08a",
    mud: "#b08a5e", sand: "#e3c88f", water: zone === "huanghe" ? "#b08a3e" : "#3a8ea5",
    soil: "#a39a8a", gravel: "#b8b0a0", mound: "#8a8272", spirit_road: "#cfc8b8",
    shingle: "#b5bcb4", cliff: "#8d979c", step_stone: "#c4cbc2",
    ram: "#cbb28a", caravan_track: "#b89a62", flagstone: "#ddd3b8", dry_grass: "#b5bd8a",
    dune: "#ecd29a", wet_sand: "#d9bc7e", meadow: "#8fbf6a",
    garden: "#8fbf6a", path: "#d9c8a0", stone_bank: "#b5bcb4",
    scree: "#c4a582", clay_ledge: "#b08a68", pine_floor: "#7d9a6a",
    trail_stone: "#c9c2ae", bank_rock: "#9aa39c", brook: "#3a9db5",
    avenue: "#b9c2c4", court: "#ddd3b8", ledge: "#93a29b",
    ascent_stone: "#c9c2ae", paving: "#c9c2ae", ginkgo_floor: "#d9bd7a",
    sea: "#2e7ea6", beach: "#ecd9a8", harbor_mud: "#b59a7a",
    tidal_rock: "#8d979c" };
  for (var ty = 0; ty < Math.ceil(mapH(zone) / 64); ty++) {
    for (var tx = 0; tx < Math.ceil(mapW(zone) / 64); tx++) {
      g.fillStyle = b3WaterAt(zone, tx * 64 + 32, ty * 64 + 32)
        ? (zone === "huaqing" ? "#cfe8e2" : "#3a9db5")
        : (cols[b2Mat(zone, tx, ty)] || "#7fae5c");
      g.fillRect(tx * 64 * s, oy + ty * 64 * s, 64 * s + 0.6, 64 * s + 0.6);
    }
  }
  b2Props(zone).list.forEach(function (p) {
    if (p.ground) return;
    var meta = B2_ART.meta[p.id];
    if (!meta) return;
    var pw = meta.width / 2 * LZ_S * s, ph = meta.height / 2 * LZ_S * s;
    var px = p.x * s, py = oy + p.y * s;
    if (p.rot) { var tmp = pw; pw = ph; ph = tmp; px -= pw * 0.18; }
    if (p.id.indexOf("city_wall") >= 0 || p.id.indexOf("cliff_segment") >= 0 ||
        p.id.indexOf("summit_cliff") >= 0 ||
        p.id.indexOf("rammed_wall") >= 0 || p.id.indexOf("frontier_gate") >= 0 ||
        p.id.indexOf("monastery_gateway") >= 0) {
      g.fillStyle = "#8d979c"; g.fillRect(px - pw / 2, py - ph * 0.4, pw, ph * 0.4);
    } else if (p.id.indexOf("building_") >= 0 || p.id.indexOf("cave_niche") >= 0) {
      g.fillStyle = "#8a5a34"; g.fillRect(px - pw / 2, py - ph * 0.72, pw, ph * 0.72);
      g.fillStyle = "rgba(90,52,30,0.85)"; g.fillRect(px - pw / 2, py - ph * 0.72, pw, ph * 0.3);
    } else if (p.id.indexOf("bridge") >= 0 || p.id.indexOf("wharf") >= 0 ||
               p.id.indexOf("ferry") >= 0 || p.id.indexOf("plank") >= 0 ||
               p.id.indexOf("platform") >= 0 || p.id.indexOf("steps") >= 0 ||
               p.id.indexOf("terrace") >= 0 || p.id.indexOf("catwalk") >= 0 ||
               p.id.indexOf("boardwalk") >= 0 || p.id.indexOf("boat") >= 0 ||
               p.id.indexOf("training_court") >= 0) {
      g.fillStyle = "#a67c52"; g.fillRect(px - pw / 2, py - ph * 0.6, pw, ph * 0.45);
    } else if (p.id.indexOf("statue") >= 0 || p.id.indexOf("stone_lion") >= 0 ||
               p.id.indexOf("tomb_beast") >= 0) {
      g.fillStyle = "#6e7a7e"; g.beginPath(); g.arc(px, py - 2, 2.4, 0, Math.PI * 2); g.fill();
    } else if (p.id.indexOf("reef") >= 0) {
      g.fillStyle = "#8d979c"; g.beginPath(); g.arc(px, py - 2, 3, 0, Math.PI * 2); g.fill();
    } else if (p.id.indexOf("nature_") >= 0 && p.id.indexOf("rock") < 0) {
      g.fillStyle = p.id.indexOf("dead_poplar") >= 0 ? "#8a6a42" :
        p.id.indexOf("ginkgo") >= 0 ? "#d9a441" :
        p.id.indexOf("welcoming_pine") >= 0 ? "#2e7d4f" : "#4e9a3d";
      g.beginPath(); g.arc(px, py - ph * 0.5, Math.max(2, pw * 0.3), 0, Math.PI * 2); g.fill();
    } else if (p.id.indexOf("signpost") >= 0 || p.id.indexOf("flagpole") >= 0 ||
               p.id.indexOf("prayer_flag") >= 0) {
      g.fillStyle = "#f2d16b"; g.beginPath(); g.arc(px, py - 2, 2.2, 0, Math.PI * 2); g.fill();
    }
  });
  g.strokeStyle = "#f2d16b"; g.lineWidth = 2.2;
  var _mdef = (typeof MAP_DEFS !== "undefined") ? MAP_DEFS[zone] : null;
  var _mrings = [];
  if (!_mdef || !_mdef.portals || _mdef.portals.west) _mrings.push([55, 800]);
  if (!_mdef || !_mdef.portals || _mdef.portals.east) _mrings.push([mapW(zone) - 55, 800]);
  _mrings.forEach(function (pt) {
    g.beginPath(); g.arc(pt[0] * s, oy + pt[1] * s, 5, 0, Math.PI * 2); g.stroke();
  });
  g.fillStyle = "#c0392b";
  (monsters || []).forEach(function (m) {
    if (m.dead) return;
    g.beginPath(); g.arc(m.x * s, oy + m.y * s, m.boss ? 4.6 : m.big ? 3.4 : 2.4, 0, Math.PI * 2); g.fill();
  });
}
(function b2Load() {
  var ids = Object.keys(B2_ART.images);
  var left = ids.length;
  function done() {
    if (--left > 0) return;
    // fx3-79 唔預建全區地面，onArriveZone 按需建，避免開機記憶體峰值
    if (typeof zone !== "undefined" && B2_ZONES[zone]) b2Prerender(zone);
    B2_READY = true;
    if (typeof unstuckPlayer === "function") unstuckPlayer();
  }
  ids.forEach(function (id) {
    var img = new Image();
    img.onload = done;
    img.onerror = done;
    img.src = B2_ART.images[id];
    B2_IMG[id] = img;
  });
})();

function makeNpcs() {
  return NPC_DEFS.map((def, i) => ({
    def,
    x: def.fixed ? def.homeX : def.homeX + (i % 3 - 1) * 40,
    y: def.fixed ? def.homeY : def.homeY + i % 2 * 36,
    tx: def.homeX,
    ty: def.homeY,
    facing: "down",
    phase: i * 1.7,
    moving: false,
    wait: i * 0.6, role: def.role || null, fixed: !!def.fixed
  }));
}
// ===== M4 碰撞大修：腳底細判定、建築只擋牆基、細物件唔擋路 =====
function circleRectHit(x, y, r, rx, ry, rw, rh) {
  var cx = Math.max(rx, Math.min(x, rx + rw));
  var cy = Math.max(ry, Math.min(y, ry + rh));
  var dx = x - cx, dy = y - cy;
  return dx * dx + dy * dy < r * r;
}
function collides(x, y, r, zone) {
  var fr = Math.min(11, Math.max(6, (r || 16) * 0.55)); // 腳底半徑
  if (typeof mx17Collides === "function" && mx17Collides(x, y, fr, zone)) return true;
  if (zone === "arena") {
    if (x < 250 + fr || x > MAP_W - 250 - fr || y < 210 + fr || y > MAP_H - 120 - fr) return true;
    var pillars = [[520, 430], [1880, 430], [520, 1170], [1880, 1170]];
    for (var pi = 0; pi < pillars.length; pi++) {
      var pdx = x - pillars[pi][0], pdy = y - pillars[pi][1];
      if (pdx * pdx + pdy * pdy < (fr + 20) * (fr + 20)) return true;
    }
    return false;
  }
  if (B2_ZONES[zone]) return b2Collides(x, y, fr, zone);
  if (typeof MAP_DEFS !== "undefined" && MAP_DEFS[zone] && MAP_DEFS[zone].field) {
    // 分拆版 fieldCollides 喺 03-maps-world.js，冷開機 unstuck（02-data）
    // 行嗰陣未定義：未就緒就當冇碰撞，mx17 初始化會再 unstuck 一次。
    // 冇呢個守衛，存檔企喺野外圖（開封／泰山等）重入會成頁卡死。
    return typeof fieldCollides === "function" ? fieldCollides(x, y, fr, MAP_DEFS[zone]) : false;
  }
  // 蘭州城／蘭州郊：美術物件碰撞框＋河道／池塘（lzCollides）
  return lzCollides(x, y, fr, zone);
}
// 平滑滑行移動：分軸 + 轉向試探，撞牆斜行保持速度，角落唔勾住。
function moveWithSlide(ent, dx, dy, r, zone) {
  var dist = Math.hypot(dx, dy);
  if (dist < 0.001) return 0;
  var steps = Math.max(1, Math.ceil(dist / 5));
  var moved = 0;
  for (var i = 0; i < steps; i++) {
    var sx = dx / steps, sy = dy / steps;
    var ox = ent.x, oy = ent.y;
    if (!collides(ent.x + sx, ent.y + sy, r, zone)) { ent.x += sx; ent.y += sy; }
    else if (!collides(ent.x + sx, ent.y, r, zone)) {
      ent.x += sx;
      // y 軸俾牆擋：將 y 嘅量轉去 x 方向補速，沿牆滑唔減速
      var extraX = Math.sign(sx) * Math.abs(sy) * 0.85; // 純軸撞牆唔漂移（河岸貼邊唔會滑入水）
      if (!collides(ent.x + extraX, ent.y, r, zone)) ent.x += extraX;
    } else if (!collides(ent.x, ent.y + sy, r, zone)) {
      ent.y += sy;
      var extraY = Math.sign(sy) * Math.abs(sx) * 0.85;
      if (!collides(ent.x, ent.y + extraY, r, zone)) ent.y += extraY;
    } else {
      // 兩軸都擋（角落）：試轉向 ±35°/±65° 繞角
      var baseAng = Math.atan2(sy, sx), stepLen = Math.hypot(sx, sy), done = false;
      var tries = [0.6, -0.6, 1.15, -1.15, 1.7, -1.7];
      for (var k = 0; k < tries.length; k++) {
        var a = baseAng + tries[k];
        var nx = ent.x + Math.cos(a) * stepLen, ny = ent.y + Math.sin(a) * stepLen;
        if (!collides(nx, ny, r, zone)) { ent.x = nx; ent.y = ny; done = true; break; }
      }
      if (!done) break;
    }
    moved += Math.hypot(ent.x - ox, ent.y - oy);
  }
  return moved;
}
// ===== 脫困：任何傳送／讀檔後若企喺碰撞框入面，自動推去最近空位 =====
// NPC 係軟碰撞（城入面可以穿過），唔會擋路；搵位時只係盡量避開佢哋。
function spotFree(x, y, z, clearNpc) {
  if (collides(x, y, 12, z)) return false;
  if (clearNpc && z === "city" && typeof npcs !== "undefined" && npcs) {
    for (var i = 0; i < npcs.length; i++) {
      var dx = x - npcs[i].x, dy = y - npcs[i].y;
      if (dx * dx + dy * dy < 36 * 36) return false;
    }
  }
  return true;
}
function findFreeSpot(x, y, z) {
  if (spotFree(x, y, z, true)) return { x: x, y: y };
  var fallback = null, fallbackRad = 0;
  for (var rad = 8; rad <= 520; rad += 8) {
    var steps = Math.max(10, Math.round(rad / 5));
    for (var i = 0; i < steps; i++) {
      var ang = i / steps * Math.PI * 2;
      var nx = x + Math.cos(ang) * rad, ny = y + Math.sin(ang) * rad;
      if (spotFree(nx, ny, z, true)) return { x: nx, y: ny };
      if (!fallback && spotFree(nx, ny, z, false)) { fallback = { x: nx, y: ny }; fallbackRad = rad; }
    }
    // 已有可用位，又搵多一圈都冇更清靜嘅，就用佢，唔好推太遠
    if (fallback && rad > fallbackRad + 72) return fallback;
  }
  return fallback;
}
function unstuckPlayer() {
  if (typeof player === "undefined" || !player) return false;
  if (!collides(player.x, player.y, 12, zone)) return false;
  var spot = findFreeSpot(player.x, player.y, zone);
  if (!spot) {
    spot = zone === "arena" ? { x: 1200, y: 1000 } :
           (typeof MAP_DEFS !== "undefined" && MAP_DEFS[zone] && MAP_DEFS[zone].spawn) ? MAP_DEFS[zone].spawn :
           zone === "wild" ? { x: 1162, y: 185 } : { x: SPAWN.x, y: SPAWN.y };
  }
  player.x = spot.x; player.y = spot.y;
  if (typeof cam !== "undefined" && cam) cam.snapped = false;
  return true;
}
var TREE_GREENS = ["#4e9a3d", "#5cab47", "#3f8a34"];
function rr(ctx, x, y, w, h, rad) {
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}
function drawGround(ctx, camX, camY, vw, vh) {
  ctx.fillStyle = "#8fbf6a";
  ctx.fillRect(camX, camY, vw, vh);
  const tile = 80;
  ctx.fillStyle = "#86b562";
  const x0 = Math.floor(camX / tile) * tile;
  const y0 = Math.floor(camY / tile) * tile;
  for (let x = x0;x < camX + vw; x += tile) {
    for (let y = y0;y < camY + vh; y += tile) {
      if (((x / tile + y / tile) % 2 + 2) % 2 === 0)
        ctx.fillRect(x, y, tile, tile);
    }
  }
  ctx.save();
  rr(ctx, 170, 190, MAP_W - 340, MAP_H - 330, 90);
  ctx.clip();
  ctx.fillStyle = "#e2d0a0";
  ctx.fillRect(170, 190, MAP_W - 340, MAP_H - 330);
  ctx.fillStyle = "#dcc794";
  for (let x = 170;x < MAP_W - 170; x += 72) {
    for (let y = 190;y < MAP_H - 140; y += 72) {
      if (((x - 170) / 72 + (y - 190) / 72) % 2 === 0)
        ctx.fillRect(x, y, 72, 72);
    }
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(160,130,80,0.45)";
  ctx.lineWidth = 3;
  rr(ctx, 170, 190, MAP_W - 340, MAP_H - 330, 90);
  ctx.stroke();
  ctx.fillStyle = "#f0deb2";
  ctx.fillRect(60, 720, mapW("city") - 120, 165);
  ctx.fillRect(1075, 210, 175, MAP_H - 320);
  ctx.strokeStyle = "rgba(150,118,70,0.65)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(60, 722);
  ctx.lineTo(mapW("city") - 60, 722);
  ctx.moveTo(60, 883);
  ctx.lineTo(mapW("city") - 60, 883);
  ctx.moveTo(1077, 210);
  ctx.lineTo(1077, MAP_H - 110);
  ctx.moveTo(1248, 210);
  ctx.lineTo(1248, MAP_H - 110);
  ctx.stroke();
  ctx.strokeStyle = "rgba(170,140,90,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 100;x < mapW("city") - 60; x += 90) {
    ctx.moveTo(x, 726);
    ctx.lineTo(x, 879);
  }
  for (let y = 250;y < MAP_H - 120; y += 90) {
    ctx.moveTo(1081, y);
    ctx.lineTo(1244, y);
  }
  ctx.stroke();
  ctx.fillStyle = "#d9c9a3";
  ctx.beginPath();
  ctx.arc(1162, 802, 118, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(150,120,75,0.55)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(1162, 802, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#b03a2e";
  ctx.beginPath();
  ctx.arc(1162, 802, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f6ecd2";
  ctx.font = "bold 20px 'Noto Serif TC','Songti TC',serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("蘭", 1162, 803);
  for (let i = 0;i < 90; i++) {
    const fx = i * 733 % (mapW("city") - 160) + 80;
    const fy = i * 449 % (MAP_H - 160) + 80;
    if (fx > 190 && fx < mapW("city") - 190 && fy > 210 && fy < MAP_H - 160)
      continue;
    ctx.fillStyle = i % 4 === 0 ? "#e58bb1" : i % 4 === 1 ? "#f2d16b" : "#6da856";
    ctx.beginPath();
    ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
    ctx.arc(fx + 8, fy + 3, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(110,80,45,0.8)";
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 56, mapW("city") - 84, MAP_H - 96);
}
function drawBuilding(ctx, b, shadows) {
  const { x, y, w, h } = b;
  if (shadows) {
    ctx.fillStyle = "rgba(60,45,20,0.20)";
    ctx.beginPath();
    ctx.ellipse(x + w / 2 + 14, y + h + 12, w / 2, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = b.wall;
  ctx.fillRect(x + 14, y + 62, w - 28, h - 62);
  ctx.strokeStyle = "rgba(120,90,50,0.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 14, y + 62, w - 28, h - 62);
  ctx.fillStyle = b.roof;
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 78);
  ctx.lineTo(x + 44, y + 6);
  ctx.lineTo(x + w - 44, y + 6);
  ctx.lineTo(x + w + 12, y + 78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = b.roofDark;
  ctx.fillRect(x - 12, y + 70, w + 24, 12);
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 44, y + 8);
  ctx.lineTo(x + w - 44, y + 8);
  ctx.stroke();
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 1;i < 7; i++) {
    const tx = x + w / 7 * i;
    ctx.moveTo(tx, y + 12);
    ctx.lineTo(tx + (i - 3) * 4, y + 70);
  }
  ctx.stroke();
  ctx.fillStyle = b.roofDark;
  for (const ex of [x - 12, x + w + 12]) {
    ctx.beginPath();
    ctx.moveTo(ex, y + 82);
    ctx.lineTo(ex + (ex < x + w / 2 ? -16 : 16), y + 58);
    ctx.lineTo(ex + (ex < x + w / 2 ? 8 : -8), y + 76);
    ctx.closePath();
    ctx.fill();
  }
  const signW = Math.min(w - 90, 190);
  ctx.fillStyle = "#2b2118";
  rr(ctx, x + w / 2 - signW / 2, y + 84, signW, 38, 6);
  ctx.fill();
  ctx.strokeStyle = "#d9a441";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#f2d16b";
  ctx.font = `bold ${b.sign.length > 4 ? 24 : 27}px 'Noto Serif TC','Songti TC',serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(b.sign, x + w / 2, y + 104);
  ctx.fillStyle = "#6e4a2f";
  ctx.fillRect(x + w / 2 - 27, y + h - 78, 54, 78);
  ctx.fillStyle = "#54371f";
  ctx.fillRect(x + w / 2 - 3, y + h - 78, 6, 78);
  ctx.fillStyle = "#f2d16b";
  ctx.beginPath();
  ctx.arc(x + w / 2 - 12, y + h - 40, 4, 0, Math.PI * 2);
  ctx.arc(x + w / 2 + 12, y + h - 40, 4, 0, Math.PI * 2);
  ctx.fill();
  for (const wx of [x + 44, x + w - 92]) {
    ctx.fillStyle = "#f7e8bd";
    ctx.fillRect(wx, y + h - 96, 48, 52);
    ctx.strokeStyle = "#8a6a42";
    ctx.lineWidth = 3;
    ctx.strokeRect(wx, y + h - 96, 48, 52);
    ctx.beginPath();
    ctx.moveTo(wx + 24, y + h - 96);
    ctx.lineTo(wx + 24, y + h - 44);
    ctx.moveTo(wx, y + h - 70);
    ctx.lineTo(wx + 48, y + h - 70);
    ctx.stroke();
  }
  for (const lx of [x + w / 2 - 62, x + w / 2 + 62]) {
    ctx.strokeStyle = "#54371f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, y + 122);
    ctx.lineTo(lx, y + 136);
    ctx.stroke();
    ctx.fillStyle = "#d64541";
    ctx.beginPath();
    ctx.ellipse(lx, y + 148, 11, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f2d16b";
    ctx.fillRect(lx - 5, y + 133, 10, 4);
    ctx.fillRect(lx - 5, y + 159, 10, 4);
  }
}
function drawStall(ctx, s) {
  ctx.fillStyle = "rgba(60,45,20,0.18)";
  ctx.beginPath();
  ctx.ellipse(s.x + s.w / 2 + 6, s.y + s.h + 6, s.w / 2, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#a67c52";
  ctx.fillRect(s.x + 6, s.y + 26, s.w - 12, s.h - 26);
  ctx.fillStyle = s.color;
  ctx.beginPath();
  ctx.moveTo(s.x - 6, s.y + 30);
  ctx.lineTo(s.x + 14, s.y);
  ctx.lineTo(s.x + s.w - 14, s.y);
  ctx.lineTo(s.x + s.w + 6, s.y + 30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0;i < 4; i++)
    ctx.fillRect(s.x + 12 + i * 28, s.y + 4, 13, 24);
  ctx.fillStyle = "#2b2118";
  ctx.font = "bold 17px 'Noto Serif TC','Songti TC',serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(s.label, s.x + s.w / 2, s.y + 46);
}
function drawTree(ctx, t, shadows, time) {
  if (shadows) {
    ctx.fillStyle = "rgba(50,70,30,0.25)";
    ctx.beginPath();
    ctx.ellipse(t.x + 10, t.y + 8, t.r * 0.85, t.r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#6e4a2f";
  ctx.fillRect(t.x - 6, t.y - 26, 12, 30);
  const sway = Math.sin(time * 0.9 + t.x * 0.01) * 2;
  const base = TREE_GREENS[t.tone] ?? "#4e9a3d";
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.arc(t.x + sway, t.y - 26 - t.r * 0.55, t.r * 0.78, 0, Math.PI * 2);
  ctx.arc(t.x - t.r * 0.55 + sway, t.y - 18 - t.r * 0.3, t.r * 0.55, 0, Math.PI * 2);
  ctx.arc(t.x + t.r * 0.55 + sway, t.y - 18 - t.r * 0.3, t.r * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.beginPath();
  ctx.arc(t.x - t.r * 0.28 + sway, t.y - 34 - t.r * 0.62, t.r * 0.34, 0, Math.PI * 2);
  ctx.fill();
}
function drawLanternPost(ctx, l) {
  ctx.fillStyle = "#54371f";
  ctx.fillRect(l.x - 3, l.y - 52, 6, 54);
  ctx.fillRect(l.x - 14, l.y - 56, 28, 5);
  ctx.fillStyle = "#d64541";
  ctx.beginPath();
  ctx.ellipse(l.x, l.y - 40, 10, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f2d16b";
  ctx.fillRect(l.x - 4, l.y - 53, 8, 4);
  ctx.fillRect(l.x - 4, l.y - 30, 8, 4);
}
function drawWell(ctx) {
  ctx.fillStyle = "rgba(60,45,20,0.2)";
  ctx.beginPath();
  ctx.ellipse(WELL.x + 8, WELL.y + 10, WELL.r, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#9a8f7d";
  ctx.beginPath();
  ctx.arc(WELL.x, WELL.y, WELL.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3a6ea5";
  ctx.beginPath();
  ctx.arc(WELL.x, WELL.y, WELL.r - 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.ellipse(WELL.x - 10, WELL.y - 8, 14, 6, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#7a6f5d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(WELL.x, WELL.y, WELL.r - 6, 0, Math.PI * 2);
  ctx.stroke();
}
function drawCharacter(ctx, x, y, facing, phase, moving, running, style) {
  const bob = moving ? Math.abs(Math.sin(phase)) * (running ? 5 : 3.5) : Math.sin(phase * 0.4) * 1.2;
  const swing = moving ? Math.sin(phase) : 0;
  const lean = running && moving ? 0.1 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(50,40,20,0.28)";
  ctx.beginPath();
  ctx.ellipse(0, 3, 19, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(0, -bob);
  if (facing === "left")
    ctx.scale(-1, 1);
  ctx.rotate(facing === "right" || facing === "left" ? lean : 0);
  const side = facing === "left" || facing === "right";
  ctx.fillStyle = "#3a3a44";
  const legSpread = side ? 7 : 8;
  const stepA = moving ? swing * 8 : 0;
  const stepB = moving ? -swing * 8 : 0;
  ctx.fillRect(-legSpread - 5 + (side ? stepA * 0.7 : 0), -13 + Math.max(0, -stepA * 0.35), 10, 13);
  ctx.fillRect(legSpread - 5 + (side ? stepB * 0.7 : 0), -13 + Math.max(0, -stepB * 0.35), 10, 13);
  ctx.fillStyle = "#2b2118";
  ctx.fillRect(-legSpread - 6 + (side ? stepA * 0.7 : 0), -4 + Math.max(0, -stepA * 0.35), 12, 5);
  ctx.fillRect(legSpread - 6 + (side ? stepB * 0.7 : 0), -4 + Math.max(0, -stepB * 0.35), 12, 5);
  ctx.fillStyle = style.robe;
  ctx.beginPath();
  ctx.moveTo(-13, -46);
  ctx.lineTo(13, -46);
  ctx.lineTo(17, -8);
  ctx.lineTo(-17, -8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.14)";
  ctx.beginPath();
  ctx.moveTo(4, -46);
  ctx.lineTo(13, -46);
  ctx.lineTo(17, -8);
  ctx.lineTo(8, -8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f6ecd2";
  ctx.beginPath();
  ctx.moveTo(-8, -47);
  ctx.lineTo(0, -38);
  ctx.lineTo(8, -47);
  ctx.lineTo(4, -49);
  ctx.lineTo(0, -43);
  ctx.lineTo(-4, -49);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = style.sash;
  ctx.fillRect(-14, -30, 28, 7);
  ctx.fillRect(6, -23, 6, 12 + (moving ? Math.abs(swing) * 3 : 0));
  if (style.setFx && style.setFx.count >= 2) {
    // 套裝紋樣：2 件衣紋、3 件加光邊、5 件護體紋（地圖角色）
    var sf16 = style.setFx;
    ctx.save();
    ctx.strokeStyle = sf16.color; ctx.fillStyle = sf16.color;
    ctx.globalAlpha = sf16.count >= 5 ? 0.95 : sf16.count >= 3 ? 0.85 : 0.65;
    ctx.lineWidth = sf16.count >= 3 ? 2.2 : 1.6;
    if (sf16.count >= 3) { ctx.shadowColor = sf16.color; ctx.shadowBlur = 6; }
    if (sf16.pattern === "wave") {
      for (var wi = 0; wi < 3; wi++) {
        ctx.beginPath();
        for (var wx = -13; wx <= 13; wx += 3)
          ctx.lineTo(wx, -18 + wi * 5 + Math.sin(wx * 0.55 + wi) * 1.8);
        ctx.stroke();
      }
    } else if (sf16.pattern === "flame") {
      for (var fi = -1; fi <= 1; fi++) {
        ctx.beginPath();
        ctx.moveTo(fi * 9 - 4, -9);
        ctx.quadraticCurveTo(fi * 9, -24, fi * 9 + 4, -9);
        ctx.quadraticCurveTo(fi * 9, -14, fi * 9 - 4, -9);
        ctx.fill();
      }
    } else if (sf16.pattern === "leaf") {
      [[-8,-16],[0,-20],[8,-16],[-4,-11],[5,-11]].forEach(function (pt) {
        ctx.beginPath(); ctx.ellipse(pt[0], pt[1], 3.4, 1.9, 0.7, 0, Math.PI * 2); ctx.fill();
      });
    } else if (sf16.pattern === "diamond") {
      [[0,-20],[-9,-13],[9,-13],[0,-9]].forEach(function (pt) {
        ctx.beginPath();
        ctx.moveTo(pt[0], pt[1] - 4); ctx.lineTo(pt[0] + 3.4, pt[1]);
        ctx.lineTo(pt[0], pt[1] + 4); ctx.lineTo(pt[0] - 3.4, pt[1]);
        ctx.closePath(); ctx.stroke();
      });
    } else { // stripe 雲紋橫紋
      for (var si = 0; si < 3; si++) {
        ctx.beginPath();
        ctx.moveTo(-14 + si * 2, -19 + si * 5);
        ctx.quadraticCurveTo(0, -23 + si * 5, 14 - si * 2, -19 + si * 5);
        ctx.stroke();
      }
    }
    if (sf16.count >= 5) {
      ctx.globalAlpha = 0.8; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, -27, 21, 27, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.ellipse(0, -27, 25, 31, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.fillStyle = style.robe;
  const armSwing = moving ? swing * (running ? 9 : 6) : 0;
  if (side) {
    ctx.save();
    ctx.translate(2, -44);
    ctx.rotate(armSwing * Math.PI / 180 + 0.25);
    ctx.fillRect(-5, 0, 11, 24);
    ctx.fillStyle = style.skin;
    ctx.beginPath();
    ctx.arc(1, 26, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    for (const sgn of [-1, 1]) {
      ctx.save();
      ctx.translate(sgn * 13, -44);
      ctx.rotate(sgn * armSwing * Math.PI / 180 + sgn * 0.18);
      ctx.fillRect(-5.5, 0, 11, 23);
      ctx.fillStyle = style.skin;
      ctx.beginPath();
      ctx.arc(0, 25, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = style.robe;
    }
  }
  const headY = -60;
  ctx.fillStyle = style.skin;
  ctx.beginPath();
  ctx.arc(0, headY, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = style.hair;
  ctx.beginPath();
  if (facing === "up") {
    ctx.arc(0, headY, 15.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-13, headY + 6, 26, 12);
  } else if (side) {
    ctx.arc(-2, headY - 3, 14.5, Math.PI * 0.95, Math.PI * 2.05);
    ctx.fill();
    ctx.fillRect(-16, headY - 4, 9, 20);
  } else {
    ctx.arc(0, headY - 3, 15, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-15, headY - 6, 5, 14);
    ctx.fillRect(10, headY - 6, 5, 14);
  }
  ctx.beginPath();
  ctx.arc(side ? -4 : 0, headY - 17, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d9a441";
  ctx.fillRect((side ? -4 : 0) - 7, headY - 15, 14, 3);
  if (style.trinket) {
    ctx.save();
    ctx.shadowColor = style.trinket.q; ctx.shadowBlur = 8;
    ctx.fillStyle = style.trinket.color;
    ctx.beginPath(); ctx.arc(11, -20, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = style.trinket.q; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
  }
  if (style.head) {
    ctx.save();
    ctx.fillStyle = style.head.color; ctx.strokeStyle = style.head.q; ctx.lineWidth = 1.8;
    var hx = side ? -3 : 0;
    if (style.head.look === "douli") {
      ctx.beginPath(); ctx.ellipse(hx, headY - 13, 27, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(hx, headY - 17, 13, 6, 0, Math.PI, Math.PI * 2); ctx.fill();
    } else if (style.head.look === "fur") {
      ctx.beginPath(); ctx.arc(hx, headY - 6, 16.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillRect(hx - 17, headY - 8, 34, 5);
    } else if (style.head.look === "zan") {
      ctx.strokeStyle = style.head.color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(hx - 8, headY - 20); ctx.lineTo(hx + 16, headY - 27); ctx.stroke();
      ctx.shadowColor = style.head.q; ctx.shadowBlur = 7;
      ctx.fillStyle = style.head.q;
      ctx.beginPath(); ctx.arc(hx + 17, headY - 27, 3.6, 0, Math.PI * 2); ctx.fill();
    } else if (style.head.look === "futou") {
      ctx.beginPath(); ctx.arc(hx, headY - 7, 15.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = style.head.color; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(hx - 12, headY - 14); ctx.lineTo(hx - 24, headY - 24);
      ctx.moveTo(hx + 12, headY - 14); ctx.lineTo(hx + 24, headY - 24); ctx.stroke();
    } else if (style.head.look === "crown") {
      ctx.beginPath();
      ctx.moveTo(hx - 13, headY - 12); ctx.lineTo(hx - 10, headY - 26); ctx.lineTo(hx - 4, headY - 17);
      ctx.lineTo(hx, headY - 30); ctx.lineTo(hx + 4, headY - 17); ctx.lineTo(hx + 10, headY - 26);
      ctx.lineTo(hx + 13, headY - 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (style.head.look === "band") {
      ctx.beginPath(); ctx.arc(hx, headY - 8, 15.5, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(hx + 14, headY - 6);
      ctx.lineTo(hx - 14, headY - 6); ctx.closePath(); ctx.fill();
      ctx.shadowColor = style.head.q; ctx.shadowBlur = 6;
      ctx.fillStyle = style.head.q;
      ctx.beginPath(); ctx.arc(hx, headY - 15, 3.4, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(hx, headY - 7, 15.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = style.head.color; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(hx + 14, headY - 8); ctx.lineTo(hx + 20, headY + 6); ctx.stroke();
    }
    ctx.restore();
  }
  if (facing === "down") {
    ctx.fillStyle = "#2b2118";
    ctx.beginPath();
    ctx.arc(-5.5, headY + 2, 2.1, 0, Math.PI * 2);
    ctx.arc(5.5, headY + 2, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2b2118";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, headY + 6, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = "rgba(232,130,130,0.55)";
    ctx.beginPath();
    ctx.arc(-10, headY + 6, 3.6, 0, Math.PI * 2);
    ctx.arc(10, headY + 6, 3.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (side) {
    ctx.fillStyle = "#2b2118";
    ctx.beginPath();
    ctx.arc(8, headY + 1, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(232,130,130,0.55)";
    ctx.beginPath();
    ctx.arc(10, headY + 6, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
var mxTagWidthCache = {}; // fx3-103：名牌闊度快取（字體固定，逐幀唔再 measureText）
var mxTagWidthCount = 0;
function drawNameTag(ctx, x, y, text, color, priority, force) {
  ctx.font = "700 15px 'Noto Sans TC','PingFang TC',sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  var w = mxTagWidthCache[text];
  if (w == null) {
    if (mxTagWidthCount > 256) { mxTagWidthCache = {}; mxTagWidthCount = 0; }
    w = mxTagWidthCache[text] = ctx.measureText(text).width + 10;
    mxTagWidthCount++;
  }
  if (!force) {
    var placed = placeLabel(x, y - 9.25, w, 18.5, !!priority);
    if (placed === null) return null;
    y = placed + 9.25;
  }
  ctx.fillStyle = "rgba(43,33,24,0.6)";
  rr(ctx, x - w / 2, y - 18.5, w, 18.5, 9);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.fillText(text, x, y - 2.5);
  return y;
}
var mxMinimapCache = {}; // fx3-105：小地圖靜態層（地格＋物件）每區畫一次快取，
// 舊版每 160ms 重畫近千格 fillRect＋全部物件，係周期性卡頓來源
function drawMinimapStatic(ctx, size, zone) {
  const s = size / mapW(zone);
  const h = mapH(zone) * s;
  ctx.clearRect(0, 0, size, size);
  var fdef = MAP_DEFS[zone] && MAP_DEFS[zone].field ? MAP_DEFS[zone] : null;
  ctx.fillStyle = fdef ? fdef.ground : zone === "wild" ? "#6da856" : zone === "arena" ? "#8a6a42" : "#7fae5c";
  ctx.fillRect(0, (size - h) / 2, size, h);
  if (zone === "arena") {
    ctx.fillStyle = "#c9a86a";
    ctx.fillRect(250 * s, (size - h) / 2 + 210 * s, (MAP_W - 500) * s, (MAP_H - 330) * s);
    ctx.strokeStyle = "#8c2b21"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(MAP_W / 2 * s, (size - h) / 2 + 800 * s, 250 * s, 0, Math.PI * 2); ctx.stroke();
  } else if (B2_ZONES[zone]) {
    b2Minimap(ctx, size, s, (size - h) / 2, zone, []);
  } else if (fdef) {
    ctx.fillStyle = fdef.path;
    ctx.fillRect(0, (size - h) / 2 + 720 * s, size, 160 * s);
    ctx.fillStyle = "rgba(246,236,210,0.9)";
    ctx.fillRect(fdef.safe.x * s, (size - h) / 2 + fdef.safe.y * s, fdef.safe.w * s, fdef.safe.h * s);
    if (fdef.pond) {
      ctx.fillStyle = "#3a6ea5";
      ctx.beginPath();
      ctx.ellipse(fdef.pond.x * s, (size - h) / 2 + fdef.pond.y * s, fdef.pond.rx * s, fdef.pond.ry * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#8a5a34";
    (fdef.buildings || []).forEach(function (b) {
      ctx.fillRect(b.x * s, (size - h) / 2 + b.y * s, b.w * s, b.h * s);
    });
  } else if (zone === "wild" || zone === "city") {
    // 蘭州城／蘭州郊：跟實際地面格＋物件畫，唔再用舊簡化圖
    var oy = (size - h) / 2;
    var tileCols = { grass: "#7fae5c", plaza: "#e6d7ae", stone: "#cfc0a0",
      dirt: "#d9c08a", sand: "#e8d5a0", water: "#3a8ea5", pond: "#7fae5c" };
    for (var ty2 = 0; ty2 < Math.ceil(mapH(zone) / 64); ty2++) {
      for (var tx2 = 0; tx2 < Math.ceil(mapW(zone) / 64); tx2++) {
        ctx.fillStyle = tileCols[lzMat(zone, tx2, ty2)] || "#7fae5c";
        ctx.fillRect(tx2 * 64 * s, oy + ty2 * 64 * s, 64 * s + 0.6, 64 * s + 0.6);
      }
    }
    if (zone === "wild") {
      ctx.fillStyle = "#3a8ea5";
      ctx.beginPath();
      ctx.ellipse(POND.x * s, oy + POND.y * s, POND.rx * s, POND.ry * s, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = "rgba(150,120,75,0.8)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(1162 * s, oy + 802 * s, 118 * s, 0, Math.PI * 2); ctx.stroke();
    }
    lzProps(zone).forEach(function (pr) {
      var meta = LZ_ART.meta[pr.id];
      if (!meta) return;
      var pw = meta.width / 2 * LZ_S * s, ph = meta.height / 2 * LZ_S * s;
      var px2 = pr.x * s, py2 = oy + pr.y * s;
      if (pr.id.indexOf("city_wall") >= 0) {
        ctx.fillStyle = "#a89878";
        ctx.fillRect(px2 - pw / 2, py2 - ph * 0.55, pw, ph * 0.55);
      } else if (pr.id.indexOf("city_gate") >= 0) {
        ctx.fillStyle = "#8a5a34";
        ctx.fillRect(px2 - pw / 2, py2 - ph * 0.7, pw, ph * 0.7);
      } else if (pr.id.indexOf("building_") >= 0) {
        ctx.fillStyle = "#8a5a34";
        ctx.fillRect(px2 - pw / 2, py2 - ph * 0.72, pw, ph * 0.72);
        ctx.fillStyle = "rgba(90,52,30,0.85)";
        ctx.fillRect(px2 - pw / 2, py2 - ph * 0.72, pw, ph * 0.3);
      } else if (pr.id.indexOf("bridge") >= 0) {
        ctx.fillStyle = "#a67c52";
        ctx.fillRect(px2 - pw / 2, oy + LZ_BRIDGE.bandTop * s, pw, (LZ_BRIDGE.bandBot - LZ_BRIDGE.bandTop) * s);
      } else if (pr.id.indexOf("nature_") >= 0 && pr.id.indexOf("rock") < 0) {
        ctx.fillStyle = "#4e9a3d";
        ctx.beginPath(); ctx.arc(px2, py2 - ph * 0.5, Math.max(2, pw * 0.3), 0, Math.PI * 2); ctx.fill();
      } else if (pr.id.indexOf("signpost") >= 0) {
        ctx.fillStyle = "#f2d16b";
        ctx.beginPath(); ctx.arc(px2, py2 - 2, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    });
    // 傳送點金圈：城南門／郊北門＋東邊玉門路口
    ctx.strokeStyle = "#f2d16b"; ctx.lineWidth = 2.2;
    var portals = zone === "city" ? [[1162, 1545]] : [[1162, 70], [mapW(zone) - 55, 800]];
    portals.forEach(function (pt) {
      ctx.beginPath(); ctx.arc(pt[0] * s, oy + pt[1] * s, 5, 0, Math.PI * 2); ctx.stroke();
    });
    if (zone === "wild") {
    }
  }
}

function drawMinimap(ctx, size, player, npcs, zone, monsters, questMark) {
  const s = size / mapW(zone);
  const h = mapH(zone) * s;
  var cacheKey = zone + "|" + size;
  var bg = mxMinimapCache[cacheKey];
  if (!bg) {
    bg = document.createElement("canvas");
    bg.width = size; bg.height = size;
    drawMinimapStatic(bg.getContext("2d"), size, zone);
    mxMinimapCache[cacheKey] = bg;
  }
  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(bg, 0, 0);
  // 動態點：怪物／NPC／任務／玩家
  if (zone !== "city") {
    ctx.fillStyle = "#c0392b";
    for (const m of (monsters || [])) {
      if (m.dead) continue;
      ctx.beginPath();
      ctx.arc(m.x * s, (size - h) / 2 + m.y * s,
        m.boss ? 4.6 : (m.big || m.type === "big" || m.type === "wolf") ? 3.4 : 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = "#d6336c";
  for (const n of (zone === "arena" ? [] : npcs)) {
    ctx.beginPath();
    ctx.arc(n.x * s, (size - h) / 2 + n.y * s, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  if (questMark) {
    ctx.fillStyle = "#f2d16b";
    ctx.strokeStyle = "#8a5a10";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(questMark.x * s, (size - h) / 2 + questMark.y * s, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  if (typeof mx17MinimapDots === "function") mx17MinimapDots(ctx, s, (size - h) / 2, zone);
  const px = player.x * s;
  const py = (size - h) / 2 + player.y * s;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(px, py, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c0392b";
  ctx.lineWidth = 2.4;
  ctx.stroke();
}



// ===== M2 蘭州郊：野外地圖、怪、閘門 =====
var WILD_TREES = [
  [150, 220, 48], [430, 160, 42], [760, 240, 50], [1560, 190, 44], [1900, 250, 52], [2240, 180, 46],
  [220, 560, 44], [620, 520, 40], [900, 600, 36], [1450, 540, 42], [1830, 600, 48], [2220, 540, 42],
  [180, 900, 46], [880, 920, 38], [1500, 900, 44], [2050, 880, 50], [2300, 940, 40],
  [300, 1330, 50], [700, 1400, 44], [1050, 1360, 40], [1420, 1420, 48], [1800, 1340, 42], [2180, 1420, 50],
  [520, 760, 34], [2060, 1140, 40], [120, 1180, 42]
].map(([x, y, r], i) => ({ x: x ?? 0, y: y ?? 0, r: r ?? 40, tone: i % 3 }));
var ROCKS = [
  { x: 820, y: 380, r: 44 }, { x: 1700, y: 400, r: 52 }, { x: 420, y: 640, r: 38 },
  { x: 2050, y: 720, r: 46 }, { x: 950, y: 1180, r: 42 }, { x: 1600, y: 1220, r: 56 },
  { x: 240, y: 1480, r: 48 }, { x: 2150, y: 1500, r: 44 }
];
var POND = { x: 416, y: 1088, rx: 150, ry: 112 }; // 圓池套件 5x4 格中心
function drawWildGround(ctx, camX, camY, vw, vh, time) {
  ctx.fillStyle = "#7ab35c";
  ctx.fillRect(camX, camY, vw, vh);
  const tile = 80;
  ctx.fillStyle = "#71a854";
  const x0 = Math.floor(camX / tile) * tile;
  const y0 = Math.floor(camY / tile) * tile;
  for (let x = x0; x < camX + vw; x += tile)
    for (let y = y0; y < camY + vh; y += tile)
      if (((x / tile + y / tile) % 2 + 2) % 2 === 0) ctx.fillRect(x, y, tile, tile);
  // dirt path from the north gate, branching east/west
  ctx.fillStyle = "#d9c08a";
  ctx.fillRect(1075, 0, 175, 980);
  ctx.fillRect(300, 800, 1800, 130);
  ctx.fillRect(330, 800, 140, 560);
  ctx.fillRect(1870, 800, 140, 560);
  ctx.fillStyle = "#cdb27c";
  for (let i = 0; i < 70; i++) {
    const px = 1090 + (i * 173) % 145, py = (i * 211) % 960;
    ctx.beginPath(); ctx.ellipse(px, py, 13, 7, i, 0, Math.PI * 2); ctx.fill();
    const qx = 320 + (i * 271) % 1760, qy = 815 + (i * 97) % 100;
    ctx.beginPath(); ctx.ellipse(qx, qy, 13, 7, i * 2, 0, Math.PI * 2); ctx.fill();
  }
  // pond
  ctx.fillStyle = "#8a6a42";
  ctx.beginPath(); ctx.ellipse(POND.x, POND.y + 6, POND.rx + 12, POND.ry + 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#4a90c2";
  ctx.beginPath(); ctx.ellipse(POND.x, POND.y, POND.rx, POND.ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 3;
  // fx3-175 素材模式停程式池塘波紋（fx3-166 定案；呢度只係
  // 地圖美術未載入嘅後備地面，程式模式照舊出波紋）
  const rippleN = (typeof mxMatEnabled === "function" &&
    mxMatEnabled()) ? 0 : 4;
  for (let i = 0; i < rippleN; i++) {
    const wy = POND.y - 70 + i * 42 + Math.sin(time * 1.4 + i * 2) * 4;
    ctx.beginPath();
    ctx.ellipse(POND.x - 60 + i * 34, wy, 52 - i * 6, 9, 0, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  // grass tufts + flowers (deterministic scatter)
  for (let i = 0; i < 220; i++) {
    const fx = (i * 733) % (mapW("wild") - 120) + 60;
    const fy = (i * 449) % (mapH("wild") - 120) + 60;
    if (fx > 1055 && fx < 1270 && fy < 1000) continue;
    if (i % 5 === 0) {
      ctx.fillStyle = i % 10 === 0 ? "#e58bb1" : "#f2d16b";
      ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0, Math.PI * 2); ctx.arc(fx + 8, fy + 3, 3.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = "#5c9440";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(fx, fy); ctx.lineTo(fx - 4, fy - 11);
      ctx.moveTo(fx + 4, fy); ctx.lineTo(fx + 5, fy - 13);
      ctx.moveTo(fx + 8, fy); ctx.lineTo(fx + 13, fy - 10);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = "rgba(90,64,36,0.85)";
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 56, mapW("wild") - 84, mapH("wild") - 96);
}
function drawRock(ctx, rk, shadows) {
  if (shadows) {
    ctx.fillStyle = "rgba(50,60,30,0.25)";
    ctx.beginPath(); ctx.ellipse(rk.x + 8, rk.y + 8, rk.r, rk.r * 0.34, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#9a958c";
  ctx.beginPath();
  ctx.moveTo(rk.x - rk.r, rk.y + rk.r * 0.5);
  ctx.lineTo(rk.x - rk.r * 0.55, rk.y - rk.r * 0.75);
  ctx.lineTo(rk.x + rk.r * 0.25, rk.y - rk.r);
  ctx.lineTo(rk.x + rk.r, rk.y - rk.r * 0.2);
  ctx.lineTo(rk.x + rk.r * 0.8, rk.y + rk.r * 0.5);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#b3aea4";
  ctx.beginPath();
  ctx.moveTo(rk.x - rk.r * 0.55, rk.y - rk.r * 0.75);
  ctx.lineTo(rk.x + rk.r * 0.25, rk.y - rk.r);
  ctx.lineTo(rk.x + rk.r * 0.3, rk.y - rk.r * 0.1);
  ctx.lineTo(rk.x - rk.r * 0.3, rk.y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#6da856";
  ctx.beginPath(); ctx.ellipse(rk.x - rk.r * 0.2, rk.y - rk.r * 0.82, rk.r * 0.4, rk.r * 0.16, -0.3, 0, Math.PI * 2); ctx.fill();
}
function drawGate(ctx, x, y, label) {
  ctx.fillStyle = "rgba(60,45,20,0.22)";
  ctx.beginPath(); ctx.ellipse(x, y + 16, 128, 18, 0, 0, Math.PI * 2); ctx.fill();
  for (const sgn of [-1, 1]) {
    ctx.fillStyle = "#8a4a34";
    ctx.fillRect(x + sgn * 92 - 13, y - 108, 26, 122);
    ctx.fillStyle = "#6e3822";
    ctx.fillRect(x + sgn * 92 - 17, y - 118, 34, 14);
    ctx.fillStyle = "#d64541";
    ctx.beginPath(); ctx.ellipse(x + sgn * 92, y - 78, 12, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f2d16b";
    ctx.fillRect(x + sgn * 92 - 5, y - 95, 10, 5);
    ctx.fillRect(x + sgn * 92 - 5, y - 65, 10, 5);
  }
  ctx.fillStyle = "#5d4a3a";
  ctx.beginPath();
  ctx.moveTo(x - 138, y - 116); ctx.lineTo(x - 96, y - 156); ctx.lineTo(x + 96, y - 156); ctx.lineTo(x + 138, y - 116);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#46382c";
  ctx.fillRect(x - 138, y - 122, 276, 10);
  ctx.fillStyle = "#2b2118";
  rr(ctx, x - 62, y - 146, 124, 36, 6); ctx.fill();
  ctx.strokeStyle = "#d9a441"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#f2d16b";
  ctx.font = "bold 25px 'Noto Serif TC','Songti TC',serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(label, x, y - 127);
}
function drawWolf(ctx, m, time) {
  const flash = m.flash > 0;
  const run = m.moving ? Math.sin(m.phase) : 0;
  ctx.save(); ctx.translate(m.x, m.y);
  ctx.fillStyle = "rgba(50,60,30,0.3)";
  ctx.beginPath(); ctx.ellipse(0, 4, 48, 13, 0, 0, Math.PI * 2); ctx.fill();
  if (m.facing === "left") ctx.scale(-1, 1);
  const fur = flash ? "#ffffff" : "#6e6258", dark = flash ? "#ffffff" : "#463d34", cream = flash ? "#fff" : "#d8cbb8";
  ctx.strokeStyle = dark; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(-38, -38); ctx.quadraticCurveTo(-66, -58 + run * 5, -72, -28); ctx.stroke();
  ctx.fillStyle = dark;
  [[-28, run * 10], [-8, -run * 10], [20, -run * 10], [38, run * 10]].forEach(function (leg) {
    ctx.fillRect(leg[0] - 5, -28 + Math.max(0, leg[1] * 0.25), 10, 28);
    ctx.fillRect(leg[0] - 6 + leg[1] * 0.45, -4, 15, 6);
  });
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(0, -42, 48, 27, -0.06, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = cream;
  ctx.beginPath(); ctx.ellipse(8, -32, 34, 15, -0.05, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(48, -58, 25, 21, 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(34, -74); ctx.lineTo(42, -98); ctx.lineTo(54, -76); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(56, -76); ctx.lineTo(68, -96); ctx.lineTo(72, -70); ctx.closePath(); ctx.fill();
  ctx.fillStyle = cream;
  ctx.beginPath(); ctx.ellipse(68, -50, 18, 11, 0.12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2b2118";
  ctx.beginPath(); ctx.arc(83, -54, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(52, -63, 4.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(53, -64, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(42, -72); ctx.lineTo(58, -67); ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.beginPath(); ctx.moveTo(70, -43); ctx.lineTo(75, -43); ctx.lineTo(72, -34); ctx.closePath(); ctx.fill();
  ctx.restore();
  let topY = m.y - 112 - (m.id % 2) * 12;
  topY = drawNameTag(ctx, m.x, topY, m.name + " Lv." + m.lv, "#ffd9a8",
    m.isTarget || m.boss) || topY;
  if (m.hp < m.maxHp || m.isTarget) {
    ctx.fillStyle = "rgba(43,33,24,0.72)"; rr(ctx, m.x - 38, topY + 3, 76, 9, 4.5); ctx.fill();
    ctx.fillStyle = m.isTarget ? "#ff7a6b" : "#e5484d";
    if (m.hp > 0) { rr(ctx, m.x - 36.5, topY + 4.5, 73 * Math.max(0, m.hp / m.maxHp), 6, 3); ctx.fill(); }
  }
  if (m.stun > 0) drawStunIcon(ctx, m.x, topY - 24, time);
  if (m.isTarget) {
    ctx.strokeStyle = "rgba(242,209,107,0.95)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(m.x, m.y + 3, 58 + Math.sin(time * 5) * 2.5, 18, 0, 0, Math.PI * 2); ctx.stroke();
  }
}
function drawStunIcon(ctx, x, y, time) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = "rgba(43,33,24,0.82)";
  ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#f2d16b"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#f2d16b"; ctx.font = "900 15px system-ui,sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("暈", 0, 1);
  for (let i = 0; i < 3; i++) {
    const a = time * 4 + i * Math.PI * 2 / 3;
    ctx.beginPath(); ctx.arc(Math.cos(a) * 19, Math.sin(a) * 6, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawMonster(ctx, m, time) {
  if (m.humanoid) { drawFieldMonster(ctx, m, time); return; }
  if (m.type === "wolf") { drawWolf(ctx, m, time); return; }
  const big = !!m.big || m.type === "big";
  const R = big ? 42 : 28;
  const squash = m.moving ? Math.abs(Math.sin(m.phase)) * 0.12 : Math.sin(time * 2.4 + m.id) * 0.04;
  const flash = m.flash > 0;
  ctx.save();
  ctx.translate(m.x, m.y);
  ctx.fillStyle = "rgba(50,60,30,0.3)";
  ctx.beginPath(); ctx.ellipse(0, 4, R * 0.92, R * 0.3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.scale(1 + squash * 0.6, 1 - squash);
  const palette = {
    green: ["#8fc97a", "#e4f2cf", "#4e7d3a"], purple: ["#7a5aa8", "#c9b3e8", "#54387e"],
    black: ["#34303a", "#777080", "#17141c"], red: ["#c9554a", "#f2c0a8", "#7e2d25"],
    blue: ["#5a8fc9", "#c8e2f2", "#315a86"], gold: ["#d9a441", "#f7e3a8", "#8a5f18"]
  }[m.color || (big ? "purple" : "green")];
  const body = flash ? "#ffffff" : palette[0];
  const belly = flash ? "#ffffff" : palette[1];
  const dark = palette[2];
  // feet
  ctx.fillStyle = dark;
  const step = m.moving ? Math.sin(m.phase) * R * 0.34 : 0;
  ctx.beginPath();
  ctx.ellipse(-R * 0.42 + step, -2, R * 0.3, R * 0.17, 0, 0, Math.PI * 2);
  ctx.ellipse(R * 0.42 - step, -2, R * 0.3, R * 0.17, 0, 0, Math.PI * 2);
  ctx.fill();
  // body
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, -R * 0.92, R, R * 1.02, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = belly;
  ctx.beginPath(); ctx.ellipse(0, -R * 0.62, R * 0.58, R * 0.62, 0, 0, Math.PI * 2); ctx.fill();
  // arms
  ctx.fillStyle = body;
  const armSwing = m.moving ? Math.sin(m.phase) * 0.5 : Math.sin(time * 2 + m.id) * 0.12;
  for (const sgn of [-1, 1]) {
    ctx.save();
    ctx.translate(sgn * R * 0.92, -R * 1.05);
    ctx.rotate(sgn * (0.5 + armSwing * sgn));
    ctx.beginPath(); ctx.ellipse(0, R * 0.34, R * 0.22, R * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if (big) {
    ctx.fillStyle = "#f2e3c8";
    for (const sgn of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sgn * R * 0.62, -R * 1.72);
      ctx.lineTo(sgn * R * 1.02, -R * 2.18);
      ctx.lineTo(sgn * R * 0.3, -R * 1.9);
      ctx.closePath(); ctx.fill();
    }
  } else {
    ctx.strokeStyle = dark; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, -R * 1.9); ctx.quadraticCurveTo(3, -R * 2.16, 9, -R * 2.2); ctx.stroke();
    ctx.fillStyle = "#5cab47";
    ctx.beginPath(); ctx.ellipse(13, -R * 2.2, 9, 5.4, -0.5, 0, Math.PI * 2); ctx.fill();
  }
  // face
  const lookX = m.facing === "left" ? -4 : m.facing === "right" ? 4 : 0;
  const eyeY = -R * 1.28;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-R * 0.34 + lookX, eyeY, R * 0.21, 0, Math.PI * 2);
  ctx.arc(R * 0.34 + lookX, eyeY, R * 0.21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b2118";
  ctx.beginPath();
  ctx.arc(-R * 0.34 + lookX * 1.7, eyeY + 1, R * 0.105, 0, Math.PI * 2);
  ctx.arc(R * 0.34 + lookX * 1.7, eyeY + 1, R * 0.105, 0, Math.PI * 2);
  ctx.fill();
  if (m.aggro) {
    ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 3.6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-R * 0.55 + lookX, eyeY - R * 0.34); ctx.lineTo(-R * 0.14 + lookX, eyeY - R * 0.2);
    ctx.moveTo(R * 0.55 + lookX, eyeY - R * 0.34); ctx.lineTo(R * 0.14 + lookX, eyeY - R * 0.2);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(232,130,130,0.6)";
  ctx.beginPath();
  ctx.arc(-R * 0.62 + lookX, -R * 1.02, R * 0.16, 0, Math.PI * 2);
  ctx.arc(R * 0.62 + lookX, -R * 1.02, R * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
  ctx.beginPath();
  if (m.aggro) ctx.arc(lookX, -R * 0.78, R * 0.17, 1.12 * Math.PI, 1.88 * Math.PI);
  else ctx.arc(lookX, -R * 1.0, R * 0.18, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.stroke();
  ctx.restore();
  // name + hp
  let topY = m.y - R * 2.32 - 8 - (m.id % 2) * 13;
  topY = drawNameTag(ctx, m.x, topY, m.name + " Lv." + m.lv,
    m.color === "black" ? "#f2d16b" : m.color === "gold" ? "#ffe9a8" : big ? "#e3c8ff" : "#eaf5d8",
    m.isTarget || m.boss) || topY;
  if (m.stun > 0) drawStunIcon(ctx, m.x, topY - 24, time);
  if (m.hp < m.maxHp || m.isTarget) {
    const w = big ? 76 : 56;
    ctx.fillStyle = "rgba(43,33,24,0.72)";
    rr(ctx, m.x - w / 2, topY + 3, w, 9, 4.5); ctx.fill();
    ctx.fillStyle = m.isTarget ? "#ff7a6b" : "#e5484d";
    if (m.hp > 0) { rr(ctx, m.x - w / 2 + 1.5, topY + 4.5, (w - 3) * Math.max(0, m.hp / m.maxHp), 6, 3); ctx.fill(); }
  }
  if (m.isTarget) {
    ctx.strokeStyle = "rgba(242,209,107,0.95)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y + 3, R + 13 + Math.sin(time * 5) * 2.5, (R + 13) * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawArenaGround(ctx, camX, camY, vw, vh, time) {
  ctx.fillStyle = "#6e5136"; ctx.fillRect(camX, camY, vw, vh);
  ctx.fillStyle = "#7d5f3f";
  const tile = 80, x0 = Math.floor(camX / tile) * tile, y0 = Math.floor(camY / tile) * tile;
  for (let x = x0; x < camX + vw; x += tile)
    for (let y = y0; y < camY + vh; y += tile)
      if (((x / tile + y / tile) % 2 + 2) % 2 === 0) ctx.fillRect(x, y, tile, tile);
  // raked sand arena
  ctx.fillStyle = "#d9bd85"; rr(ctx, 250, 210, MAP_W - 500, MAP_H - 330, 42); ctx.fill();
  ctx.strokeStyle = "rgba(150,112,62,0.35)"; ctx.lineWidth = 3;
  for (let y = 280; y < MAP_H - 180; y += 54) {
    ctx.beginPath(); ctx.moveTo(290, y); ctx.lineTo(MAP_W - 290, y); ctx.stroke();
  }
  ctx.strokeStyle = "#8c2b21"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(1200, 800, 330, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(242,209,107,0.85)"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(1200, 800, 292, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "rgba(140,43,33,0.16)";
  ctx.beginPath(); ctx.arc(1200, 800, 118, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8c2b21"; ctx.font = "900 74px 'Noto Serif TC','Songti TC',serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("武", 1200, 804);
  // boundary rope + posts
  ctx.strokeStyle = "#5d3a22"; ctx.lineWidth = 8; rr(ctx, 250, 210, MAP_W - 500, MAP_H - 330, 42); ctx.stroke();
  ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 5;
  ctx.beginPath();
  for (let x = 300; x <= MAP_W - 300; x += 100) {
    ctx.moveTo(x, 210); ctx.quadraticCurveTo(x + 50, 238 + Math.sin(time * 2 + x) * 3, x + 100, 210);
    ctx.moveTo(x, MAP_H - 120); ctx.quadraticCurveTo(x + 50, MAP_H - 148, x + 100, MAP_H - 120);
  }
  ctx.stroke();
  // entrance path
  ctx.fillStyle = "#c9a86a"; ctx.fillRect(1090, MAP_H - 150, 220, 150);
  ctx.fillStyle = "#2b2118"; rr(ctx, 1040, MAP_H - 178, 320, 48, 8); ctx.fill();
  ctx.strokeStyle = "#d9a441"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "#f2d16b"; ctx.font = "900 27px 'Noto Serif TC','Songti TC',serif";
  ctx.fillText("離場 · 當棄權", 1200, MAP_H - 153);
}
function drawArenaProp(ctx, x, y, kind, time) {
  ctx.fillStyle = "rgba(60,40,18,0.25)";
  ctx.beginPath(); ctx.ellipse(x + 6, y + 8, 42, 13, 0, 0, Math.PI * 2); ctx.fill();
  if (kind === "dummy") {
    ctx.fillStyle = "#6e4a2f"; ctx.fillRect(x - 7, y - 92, 14, 96);
    ctx.fillRect(x - 48, y - 70, 96, 13);
    ctx.fillStyle = "#c9a86a";
    ctx.beginPath(); ctx.ellipse(x, y - 104, 24, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, y - 48, 30, 38, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8a6a42"; ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x - 28, y - 48 + i * 14); ctx.lineTo(x + 28, y - 48 + i * 14); ctx.stroke(); }
    ctx.fillStyle = "#c0392b"; ctx.fillRect(x - 30, y - 62, 60, 10);
  } else if (kind === "banner") {
    ctx.fillStyle = "#4a3220"; ctx.fillRect(x - 5, y - 190, 10, 194);
    const wave = Math.sin(time * 2.4 + x * 0.01) * 7;
    ctx.fillStyle = "#8c2b21";
    ctx.beginPath(); ctx.moveTo(x + 5, y - 188); ctx.lineTo(x + 76 + wave, y - 168);
    ctx.lineTo(x + 62 + wave, y - 112); ctx.lineTo(x + 5, y - 96); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#f2d16b"; ctx.font = "900 34px 'Noto Serif TC','Songti TC',serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("演", x + 36 + wave * 0.4, y - 143);
  } else {
    ctx.fillStyle = "#8a5a34"; ctx.fillRect(x - 34, y - 92, 68, 96);
    ctx.fillStyle = "#6e4a2f"; ctx.fillRect(x - 42, y - 104, 84, 16);
    ctx.fillStyle = "#d64541"; ctx.beginPath(); ctx.ellipse(x, y - 126, 15, 19, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f2d16b"; ctx.fillRect(x - 6, y - 148, 12, 6); ctx.fillRect(x - 6, y - 108, 12, 6);
  }
}
function drawBountyBoard(ctx, x, y, time) {
  ctx.fillStyle = "rgba(60,45,20,0.25)";
  ctx.beginPath(); ctx.ellipse(x + 8, y + 10, 82, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#6e4a2f"; ctx.fillRect(x - 66, y - 78, 13, 86); ctx.fillRect(x + 53, y - 78, 13, 86);
  ctx.fillStyle = "#8a5a34"; rr(ctx, x - 86, y - 132, 172, 88, 8); ctx.fill();
  ctx.strokeStyle = "#54371f"; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#5d4a3a";
  ctx.beginPath(); ctx.moveTo(x - 102, y - 128); ctx.lineTo(x - 58, y - 164); ctx.lineTo(x + 58, y - 164); ctx.lineTo(x + 102, y - 128); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#f6ecd2";
  [[-58, -116], [-18, -112], [24, -118]].forEach(function (p, i) {
    ctx.save(); ctx.translate(x + p[0], y + p[1]); ctx.rotate((i - 1) * 0.06);
    ctx.fillRect(0, 0, 34, 48);
    ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(17, 15, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8a6a42"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(6, 30); ctx.lineTo(28, 30); ctx.moveTo(6, 38); ctx.lineTo(24, 38); ctx.stroke();
    ctx.restore(); ctx.fillStyle = "#f6ecd2";
  });
  ctx.fillStyle = "#2b2118"; rr(ctx, x - 52, y - 158, 104, 34, 6); ctx.fill();
  ctx.strokeStyle = "#d9a441"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#f2d16b"; ctx.font = "900 23px 'Noto Serif TC','Songti TC',serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("懸賞榜", x, y - 140);
}
function drawSignpost(ctx, x, y, title, sub) {
  ctx.fillStyle = "rgba(50,60,30,0.28)";
  ctx.beginPath(); ctx.ellipse(x + 5, y + 7, 48, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#6e4a2f"; ctx.fillRect(x - 6, y - 82, 12, 88);
  ctx.fillStyle = "#8a5a34"; rr(ctx, x - 78, y - 132, 156, 58, 8); ctx.fill();
  ctx.strokeStyle = "#54371f"; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  var tSize = 25;
  ctx.font = "900 " + tSize + "px 'Noto Serif TC','Songti TC',serif";
  while (ctx.measureText(title).width > 140 && tSize > 13) {
    tSize -= 1; ctx.font = "900 " + tSize + "px 'Noto Serif TC','Songti TC',serif";
  }
  ctx.fillStyle = "#fff7e0"; ctx.fillText(title, x, y - 112);
  var sSize = 16;
  ctx.font = "800 " + sSize + "px 'Noto Sans TC','PingFang TC',sans-serif";
  while (ctx.measureText(sub).width > 142 && sSize > 10) {
    sSize -= 1; ctx.font = "800 " + sSize + "px 'Noto Sans TC','PingFang TC',sans-serif";
  }
  ctx.fillStyle = "#f2d16b"; ctx.fillText(sub, x, y - 88);
}

// ===== M3 演武（沿用 M1 操作、M2 蘭州郊，擴充招式／懸賞／裝備）
// 存檔沿用同一 localStorage key，舊角色自動補新欄位，唔會洗檔。
// M1 操作原封保留：直屏提示、浮動搖桿、鏡頭、三條血、左手模式、全屏重試。
// M2 加：創角、蘭州郊打怪、刀普攻三連、旋風斬、打坐、升級加點、主線、商店、存檔。
// 存檔只存本機瀏覽器 localStorage，file:// 離線可用，冇伺服器。

var DEFAULT_SETTINGS = {
  leftHand: false, joystickSize: 1, skillOpacity: 0.92,
  damageNumbers: true, vibration: true, quality: "full", sound: true, autoNav: false, autoBattle: false,
  cameraZoom: 0.6, zoomV2: false, uiScale: 0.75, uiScaleV2: false, uiScaleV3: false, uiScaleV4: false, joyHintSeen: false,
  hitStop: true, screenShake: true, titleAnim: true, portraitAnim: true,
  worldOnline: true, inviteSound: true, skillFxMaterial: true
};
function clampZoom(z) {
  z = Number(z);
  if (!isFinite(z) || z <= 0) return DEFAULT_SETTINGS.cameraZoom;
  return Math.max(0.45, Math.min(1, z));
}
function clampUiScale(v) {
  v = Number(v);
  if (!isFinite(v) || v <= 0) return DEFAULT_SETTINGS.uiScale;
  return Math.max(0.7, Math.min(1.1, v));
}
// fx3-177/beta10 三角色槽：LS_KEY 永遠指向當前槽，舊單存檔 key 保留做回退。
// 首次升級：舊存檔原封複製入第一槽（連三個備份槽），設定抽去共用 key，
// 之後唔再遷移（刪咗第一槽唔會由舊 key 復活）。三槽各有主檔＋三備份輪替。
var LS_BASE_KEY = "mo-xiang-browser-m2-v1";
var LS_SLOT_KEYS = [LS_BASE_KEY + "-slot1", LS_BASE_KEY + "-slot2", LS_BASE_KEY + "-slot3"];
var LS_SETTINGS_KEY = LS_BASE_KEY + "-settings";
var LS_ACTIVE_SLOT_KEY = LS_BASE_KEY + "-active-slot";
var LS_SLOTS_KEY = LS_BASE_KEY + "-slots-v1";
var LS_KEY_M1 = "mo-xiang-browser-m1";
var storageOK = true;
var activeSlot = 1;
(function mxMigrateSlots() {
  try {
    if (!localStorage.getItem(LS_SLOTS_KEY)) {
      var legacy = localStorage.getItem(LS_BASE_KEY);
      if (legacy && !localStorage.getItem(LS_SLOT_KEYS[0]))
        localStorage.setItem(LS_SLOT_KEYS[0], legacy);
      ["-bak", "-bak2", "-bak3"].forEach(function (sfx) {
        var v = localStorage.getItem(LS_BASE_KEY + sfx);
        if (v && !localStorage.getItem(LS_SLOT_KEYS[0] + sfx))
          localStorage.setItem(LS_SLOT_KEYS[0] + sfx, v);
      });
      if (!localStorage.getItem(LS_SETTINGS_KEY)) {
        var shared = null;
        try { var lp = legacy ? JSON.parse(legacy) : null; if (lp && lp.settings) shared = lp.settings; } catch (e) {}
        if (!shared) {
          try { var m1 = localStorage.getItem(LS_KEY_M1);
            if (m1) { var mp = JSON.parse(m1); if (mp && mp.settings) shared = mp.settings; } } catch (e) {}
        }
        if (shared) localStorage.setItem(LS_SETTINGS_KEY,
          JSON.stringify({ settings: shared, savedAt: Date.now() }));
      }
      localStorage.setItem(LS_ACTIVE_SLOT_KEY, "1");
      localStorage.setItem(LS_SLOTS_KEY, "1");
    }
    var a = parseInt(localStorage.getItem(LS_ACTIVE_SLOT_KEY), 10);
    if (a >= 1 && a <= 3) activeSlot = a;
  } catch (e) { storageOK = false; }
})();
var LS_KEY = LS_SLOT_KEYS[activeSlot - 1];
var LS_KEY_BAK = LS_KEY + "-bak";
var LS_BAK_KEYS = [LS_KEY_BAK, LS_KEY + "-bak2", LS_KEY + "-bak3"];
function mxSetActiveSlotKeys(i) {
  activeSlot = Math.max(1, Math.min(3, Math.floor(Number(i) || 1)));
  LS_KEY = LS_SLOT_KEYS[activeSlot - 1];
  LS_KEY_BAK = LS_KEY + "-bak";
  LS_BAK_KEYS = [LS_KEY_BAK, LS_KEY + "-bak2", LS_KEY + "-bak3"];
  return activeSlot;
}
var ROBES = [
  { name: "俠客紅", robe: "#b03a2e", sash: "#f2d16b" },
  { name: "江湖藍", robe: "#31556e", sash: "#e8e0c8" },
  { name: "竹林綠", robe: "#3f7a34", sash: "#f2d16b" },
  { name: "紫衣", robe: "#7a3b6e", sash: "#f6ecd2" },
  { name: "夜行黑", robe: "#3a3a44", sash: "#c0392b" }
];
var HAIRS = ["#241a12", "#5a3a22", "#8a8a92", "#7a2e22"];
var WHIRL_MP = 18, WHIRL_CD = 6, MANUAL_PRICE = 200, POTION_PRICE = 30, POTION_HEAL = 80;
var FURY_PRICE = 1000, FURY_MP = 26, FURY_CD = 10, MP_POTION_PRICE = 45, MP_POTION_RESTORE = 70;
var EXAM_RETRY_FEE = 300, LAYER_EXP_NEED = [0, 12, 28, 50, 80, 120, 170, 230, 300, 380]; // v3：滿 10 層
var GEAR_DEFS = {
  // 刀
  wood_sword: { name: "木刀", slot: "weapon", wtype: "blade", icon: "刀", color: "#8a5a34", atk: 4, price: 0, sell: 20, lv: 1 },
  iron_sword: { name: "鐵刀", slot: "weapon", wtype: "blade", icon: "鐵", color: "#5a6e8a", atk: 14, price: 650, sell: 260, lv: 5 },
  steel_sword: { name: "精鋼刀", slot: "weapon", wtype: "blade", icon: "鋼", color: "#31556e", atk: 23, price: 1800, sell: 520, lv: 9 },
  blade_gold: { name: "金背大刀", slot: "weapon", wtype: "blade", icon: "金", color: "#c9a441", atk: 38, price: 5200, sell: 1800, lv: 16 },
  // 劍
  sword_wood: { name: "木劍", slot: "weapon", wtype: "sword", icon: "劍", color: "#7a8a5a", atk: 4, price: 220, sell: 80, lv: 1 },
  sword_iron: { name: "鐵劍", slot: "weapon", wtype: "sword", icon: "劍", color: "#5a7a8a", atk: 15, price: 750, sell: 300, lv: 6 },
  sword_steel: { name: "青鋼劍", slot: "weapon", wtype: "sword", icon: "青", color: "#3a6e7a", atk: 26, price: 2100, sell: 750, lv: 11 },
  sword_jade: { name: "玉泉劍", slot: "weapon", wtype: "sword", icon: "玉", color: "#4a9a7a", atk: 40, price: 5400, sell: 1900, lv: 16 },
  // 槍
  spear_wood: { name: "木槍", slot: "weapon", wtype: "spear", icon: "槍", color: "#8a6a42", atk: 5, price: 240, sell: 90, lv: 1 },
  spear_iron: { name: "鐵槍", slot: "weapon", wtype: "spear", icon: "槍", color: "#6e5a4a", atk: 16, price: 780, sell: 310, lv: 6 },
  spear_steel: { name: "亮銀槍", slot: "weapon", wtype: "spear", icon: "銀", color: "#8a9aaa", atk: 28, price: 2200, sell: 800, lv: 11 },
  spear_dragon: { name: "盤龍槍", slot: "weapon", wtype: "spear", icon: "龍", color: "#7a3b2e", atk: 42, price: 5600, sell: 2000, lv: 16 },
  // 拳
  fist_cloth: { name: "布拳套", slot: "weapon", wtype: "fist", icon: "拳", color: "#a67c52", atk: 4, price: 200, sell: 75, lv: 1 },
  fist_iron: { name: "鐵指虎", slot: "weapon", wtype: "fist", icon: "虎", color: "#5a5a6e", atk: 24, price: 1900, sell: 680, lv: 11 },
  fist_gold: { name: "金剛拳套", slot: "weapon", wtype: "fist", icon: "剛", color: "#c97b2d", atk: 39, price: 5300, sell: 1850, lv: 16 },
  // 弓
  bow_basic: { name: "獵弓", slot: "weapon", wtype: "bow", icon: "弓", color: "#7a5a34", atk: 6, price: 320, sell: 120, lv: 1 },
  bow_horn: { name: "牛角弓", slot: "weapon", wtype: "bow", icon: "角", color: "#6e4a2f", atk: 20, price: 1500, sell: 540, lv: 9 },
  bow_eagle: { name: "射鵰弓", slot: "weapon", wtype: "bow", icon: "鵰", color: "#4a5a3a", atk: 41, price: 5500, sell: 1950, lv: 16 },
  // 暗器
  dart_basic: { name: "飛鏢囊", slot: "weapon", wtype: "dart", icon: "鏢", color: "#5a6e8a", atk: 5, price: 300, sell: 110, lv: 1 },
  dart_steel: { name: "鋼鏢囊", slot: "weapon", wtype: "dart", icon: "鋼", color: "#4a5a6e", atk: 19, price: 1450, sell: 520, lv: 9 },
  dart_soul: { name: "追魂鏢囊", slot: "weapon", wtype: "dart", icon: "魂", color: "#4a3a5e", atk: 40, price: 5400, sell: 1900, lv: 16 },
  // 防具／鞋
  cloth: { name: "布衣", slot: "armor", icon: "衣", color: "#5a6e8a", def: 2, price: 0, sell: 20, lv: 1 },
  leather: { name: "皮甲", slot: "armor", icon: "甲", color: "#7a4a2f", def: 7, hp: 35, price: 500, sell: 200, lv: 5 },
  chain: { name: "鎖子甲", slot: "armor", icon: "鎖", color: "#4a4a5a", def: 12, hp: 70, shield: 18, price: 1600, sell: 480, lv: 9 },
  armor_sand: { name: "沙行衣", slot: "armor", icon: "沙", color: "#c9a86a", def: 15, hp: 95, shield: 24, price: 2400, sell: 850, lv: 10 },
  armor_snow: { name: "雪氈袍", slot: "armor", icon: "雪", color: "#8aa8b8", def: 20, hp: 140, shield: 38, price: 3600, sell: 1250, lv: 13 },
  armor_silk: { name: "天蠶寶衣", slot: "armor", icon: "蠶", color: "#c9557a", def: 27, hp: 210, shield: 60, price: 6800, sell: 2400, lv: 17 },
  cloth_shoes: { name: "布鞋", slot: "shoes", icon: "鞋", color: "#4a7a3a", speed: 0.04, price: 350, sell: 140, lv: 3 },
  wind_shoes: { name: "疾風靴", slot: "shoes", icon: "風", color: "#2e7d74", speed: 0.09, def: 2, price: 1500, sell: 420, lv: 9 },
  shoes_cloud: { name: "踏雲靴", slot: "shoes", icon: "雲", color: "#5a8fc9", speed: 0.14, def: 5, price: 4200, sell: 1500, lv: 16 }
};
var PASSIVE_DEFS = [
  { id: "blade", name: "武學精進", icon: "刀", color: "#b03a2e", desc: "每階武器攻擊 +4%", costs: [15, 30, 50] },
  { id: "shield", name: "護體凝練", icon: "護", color: "#c97b2d", desc: "每階護體上限 +8%", costs: [15, 30, 50] },
  { id: "light", name: "輕身", icon: "輕", color: "#2e7d74", desc: "每階移動速度 +4%", costs: [15, 30, 50] }
];
// ===== M5 打造：品質／石／材料／套裝／成功率（表驅動）=====
// 規矩跟大綱第 8 節：組合會碎石、強化唔碎裝、成功率公開、錯石拒絕、分解二次確認。
var QUALITY_DEFS = [
  { id: "white", name: "白", color: "#4a4034", bright: "#E8E2D5", mult: 1, sockets: 1 },
  { id: "green", name: "綠", color: "#3d7a2e", bright: "#6EE787", mult: 1.12, sockets: 2 },
  { id: "blue", name: "藍", color: "#2e6e9e", bright: "#7CC4FF", mult: 1.28, sockets: 2 },
  { id: "purple", name: "紫", color: "#7a4a9e", bright: "#D4A5FF", mult: 1.5, sockets: 3 }
];
function gearBaseQuality(def) {
  var lv = (def && def.lv) || 1;
  return lv >= 16 ? 3 : lv >= 11 ? 2 : lv >= 9 ? 1 : 0;
}
function gearQuality(g) {
  if (!g || !GEAR_DEFS[g.def]) return 0;
  var q = typeof g.quality === "number" ? g.quality : gearBaseQuality(GEAR_DEFS[g.def]);
  return Math.max(0, Math.min(3, Math.round(q)));
}
// fx3-20 裝備級別視覺分級：地圖光暈同物品級別標籤共用
// lv1-4 冇光、lv5-8 淡白灰、lv9-15 藍光、lv16+ 金光
function gearTierOf(lv) { lv = lv || 1; return lv >= 16 ? 3 : lv >= 9 ? 2 : lv >= 5 ? 1 : 0; }
var GEAR_TIER_VISUAL = [null,
  { color: "#d8d2c4", name: "鐵器" },
  { color: "#5aa2e0", name: "精良" },
  { color: "#f2c14e", name: "名器" }];
function gearLvTagHtml(def) {
  var lv = (def && def.lv) || 1, t = gearTierOf(lv), v = GEAR_TIER_VISUAL[t];
  return '<span class="mxLvTag tier' + t + '"' +
    (v ? ' style="background:' + v.color + '"' : "") + ">Lv." + lv + "</span>";
}
function gearSocketCount(g) { return QUALITY_DEFS[gearQuality(g)].sockets; }
function ensureSockets(g) {
  if (!Array.isArray(g.sockets)) g.sockets = [];
  var n = gearSocketCount(g);
  g.sockets = g.sockets.slice(0, n).map(function (sid) {
    return sid && MAT_DEFS[sid] && MAT_DEFS[sid].kind === "combine" ? sid : null;
  });
  while (g.sockets.length < n) g.sockets.push(null);
  return g;
}
function plusColor(plus) {
  return plus >= 10 ? "#d63a1e" : plus >= 7 ? "#8a5a10" : plus >= 4 ? "#2e6e9e" : plus >= 1 ? "#3d7a2e" : "#2b2118";
}
function gearDisplayName(g) {
  return GEAR_DEFS[g.def].name + ((g.plus || 0) > 0 ? " +" + g.plus : "");
}
function enhanceMult(plus) { return 1 + (plus || 0) * 0.16; } // fx3-8 數值目標表：強化每+1 +16%，+10 裝備部分×2.6
function gearStatValue(g, key) {
  var def = GEAR_DEFS[g.def], base = def[key] || 0;
  if (!base && key !== "speed") return 0;
  if (key === "speed") return base + (g.plus || 0) * 0.008;
  return base * QUALITY_DEFS[gearQuality(g)].mult * enhanceMult(g.plus || 0);
}
function gearSellValue(g) {
  var def = GEAR_DEFS[g.def];
  var filled = (g.sockets || []).filter(Boolean).length;
  return Math.round(def.sell * QUALITY_DEFS[gearQuality(g)].mult * (1 + (g.plus || 0) * 0.35)) + filled * 40;
}
var STAT_LABELS = { atk: "攻擊", def: "防禦", hp: "生命", shield: "護體", mp: "內力", speed: "移速",
  str: "力量", agi: "敏捷", vit: "體質", mind: "心脈", crit: "會心", elem: "五行攻擊" };
function statValText(stat, val) {
  if (stat === "crit" || stat === "elem" || stat === "speed") return "+" + Math.round(val * 1000) / 10 + "%";
  return "+" + Math.round(val);
}
// kind: enh 強化石 / combine 組合石 / luck 洗玉 / mat 分解材料
var MAT_DEFS = {
  enh1: { name: "初級強化石", icon: "強", color: "#8a6a42", kind: "enh", tier: 1, price: 120, sell: 30,
    desc: "強化 +0 至 +3 用。失敗唔碎裝，只損失石同銀兩。" },
  enh2: { name: "中級強化石", icon: "強", color: "#31556e", kind: "enh", tier: 2, price: 380, sell: 95,
    desc: "強化 +4 至 +6 用。" },
  enh3: { name: "高級強化石", icon: "強", color: "#7a3b6e", kind: "enh", tier: 3, price: 950, sell: 240,
    desc: "強化 +7 至 +9 用，另要玉屑一粒。" },
  st_atk: { name: "逆根石", icon: "逆", color: "#b03a2e", kind: "combine", stat: "atk", val: 6,
    slots: ["weapon"], price: 500, sell: 125, desc: "鑲武器：攻擊 +6。組合失敗石會碎，裝備冇事。" },
  st_crit: { name: "快意石", icon: "快", color: "#c97b2d", kind: "combine", stat: "crit", val: 0.025,
    slots: ["weapon"], price: 650, sell: 160, desc: "鑲武器：會心 +2.5%。" },
  st_str: { name: "紫玉", icon: "紫", color: "#7a3b6e", kind: "combine", stat: "str", val: 3,
    slots: ["weapon"], wtypes: ["blade", "sword", "bow"], price: 450, sell: 110,
    desc: "鑲刀、劍、弓：力量 +3。紫玉唔加槍、拳、暗器。" },
  st_agi: { name: "七星玉", icon: "星", color: "#2e7d74", kind: "combine", stat: "agi", val: 3,
    slots: ["weapon"], wtypes: ["spear", "fist", "dart"], price: 450, sell: 110,
    desc: "鑲槍、拳、暗器：敏捷 +3。七星玉唔加刀、劍、弓。" },
  st_elem: { name: "五行玉", icon: "五", color: "#8a7a2e", kind: "combine", stat: "elem", val: 0.06,
    slots: ["weapon"], price: 700, sell: 175, desc: "鑲武器：五行攻擊 +6%（放五行招時生效）。" },
  st_def: { name: "玄玉", icon: "玄", color: "#4a4a5a", kind: "combine", stat: "def", val: 4,
    slots: ["armor", "shoes"], price: 450, sell: 110, desc: "鑲衣甲或鞋：防禦 +4。" },
  st_hp: { name: "長壽石", icon: "壽", color: "#3f7a34", kind: "combine", stat: "hp", val: 60,
    slots: ["armor"], price: 500, sell: 125, desc: "鑲衣甲：生命 +60。" },
  st_sh: { name: "寒冰水晶", icon: "冰", color: "#4a90c2", kind: "combine", stat: "shield", val: 35,
    slots: ["armor"], price: 500, sell: 125, desc: "鑲衣甲：護體 +35。" },
  st_mp: { name: "七彩石", icon: "彩", color: "#c9557a", kind: "combine", stat: "mp", val: 40,
    slots: ["armor", "shoes"], price: 450, sell: 110, desc: "鑲衣甲或鞋：內力 +40。" },
  st_vit: { name: "吸生石", icon: "吸", color: "#6e4a2f", kind: "combine", stat: "vit", val: 3,
    slots: ["armor", "shoes"], price: 450, sell: 110, desc: "鑲衣甲或鞋：體質 +3。" },
  st_mind: { name: "黑異石", icon: "異", color: "#2b2118", kind: "combine", stat: "mind", val: 3,
    slots: ["armor", "shoes"], price: 450, sell: 110, desc: "鑲衣甲或鞋：心脈 +3。" },
  luck_jade: { name: "洗玉", icon: "洗", color: "#c9557a", kind: "luck", price: 260, sell: 65,
    desc: "用咗加氣運（八成 +30，唔中都 +8）。氣運愈高，打造成功率愈高，會慢慢消退。" },
  iron_scrap: { name: "碎鐵", icon: "碎", color: "#6e6258", kind: "mat", price: 0, sell: 25,
    desc: "分解裝備得嚟。可以賣俾商人。" },
  silk_thread: { name: "天蠶絲", icon: "絲", color: "#d98aa8", kind: "mat", price: 0, sell: 90,
    desc: "分解綠、藍裝得嚟。可以賣俾商人。" },
  jade_shard: { name: "玉屑", icon: "屑", color: "#4a9a7a", kind: "mat", price: 0, sell: 220,
    desc: "分解紫裝得嚟。強化 +7 以上每次要一粒。" }
};
MAT_DEFS.river_fish = { name: "河魚", icon: "魚", color: "#3a7ca5", kind: "mat", price: 0, sell: 60,
  desc: "河邊／池邊釣魚得嚟。可以賣、送隊友、交幫會日常鏈。" };
MAT_DEFS.herb = { name: "藥草", icon: "藥", color: "#4a7a3a", kind: "mat", price: 0, sell: 55,
  desc: "藥圃採藥得嚟。可以賣、送隊友、交幫會日常鏈。" };
MAT_DEFS.pearl = { name: "河珠", icon: "珠", color: "#d98aa8", kind: "mat", price: 0, sell: 420,
  desc: "釣魚完美時機偶然釣到嘅稀有河珠，好值錢。" };
var COMBINE_STONE_IDS = Object.keys(MAT_DEFS).filter(function (id) { return MAT_DEFS[id].kind === "combine"; });
function matCount(id) { return (char && char.mats && char.mats[id]) || 0; }
function addMat(id, n) {
  if (!char || !MAT_DEFS[id]) return 0;
  if (!char.mats) char.mats = {};
  char.mats[id] = Math.max(0, (char.mats[id] || 0) + n);
  return char.mats[id];
}
var SET_DEFS = [
  { id: "lanzhou", name: "蘭州俠客套", pieces: ["iron_sword", "leather", "cloth_shoes"],
    bonus2: { hp: 40 }, bonus3: { atk: 6, def: 3 },
    desc2: "2 件：生命 +40", desc3: "3 件：攻擊 +6、防禦 +3" },
  { id: "yumen", name: "玉門沙行套", pieces: ["bow_horn", "armor_sand", "wind_shoes"],
    bonus2: { speed: 0.04, shield: 30 }, bonus3: { agi: 4, elem: 0.05 },
    desc2: "2 件：移速 +4%、護體 +30", desc3: "3 件：敏捷 +4、五行攻擊 +5%" },
  { id: "huaqing", name: "華清珍寶套", pieces: ["sword_jade", "armor_silk", "shoes_cloud"],
    bonus2: { mp: 60, shield: 50 }, bonus3: { atk: 10, crit: 0.03 },
    desc2: "2 件：內力 +60、護體 +50", desc3: "3 件：攻擊 +10、會心 +3%" }
];
// fx3-153 套裝計件：同階六武器都計件（9 套一齊修，武器件唔再寫死一種）
var _mxSetAltCache = null;
function mxSetWeaponAlts(set) {
  var n = Object.keys(GEAR_DEFS).length;
  if (!_mxSetAltCache || _mxSetAltCache.n !== n) _mxSetAltCache = { n: n, map: {} };
  if (_mxSetAltCache.map[set.id]) return _mxSetAltCache.map[set.id];
  var wp = set.pieces.filter(function (id) { return GEAR_DEFS[id] && GEAR_DEFS[id].slot === "weapon"; })[0];
  var lv = wp ? GEAR_DEFS[wp].lv : -1;
  var alts = Object.keys(GEAR_DEFS).filter(function (id) {
    return GEAR_DEFS[id].slot === "weapon" && GEAR_DEFS[id].lv === lv;
  });
  _mxSetAltCache.map[set.id] = alts;
  return alts;
}
function mxSetPieceMatch(set, defId) {
  return set.pieces.indexOf(defId) >= 0 || mxSetWeaponAlts(set).indexOf(defId) >= 0;
}
function setOfDef(defId) {
  for (var i = 0; i < SET_DEFS.length; i++)
    if (mxSetPieceMatch(SET_DEFS[i], defId)) return SET_DEFS[i];
  return null;
}
function setStatus(c) {
  return SET_DEFS.map(function (set) {
    var count = 0;
    MX15_SLOTS.forEach(function (slot) {
      var g = equippedGear(c, slot);
      if (g && mxSetPieceMatch(set, g.def)) count++;
    });
    return { set: set, count: count };
  });
}
// 成功率：公開。強化 +0→+1 開始逐級跌；組合跟槽位序跌。
var ENH_RATES = [100, 95, 90, 82, 72, 60, 48, 38, 28, 20];
var COMBINE_RATES = [90, 75, 60];
var CRAFT_UNLOCK = { combine: 8, enhance: 10, decompose: 12 };
function enhStoneFor(plus) { return plus <= 3 ? "enh1" : plus <= 6 ? "enh2" : "enh3"; }
function enhSilverCost(plus) { return Math.round(40 * Math.pow(plus + 1, 1.7) / 10) * 10; }
function luckCold(c) { return !!(c && c.luck && c.luck.failStreak >= 3); }
function luckBonusPct(c) {
  if (!c || !c.luck) return 0;
  var b = (c.luck.val || 0) * 0.25;
  return Math.round((luckCold(c) ? b / 2 : b) * 10) / 10;
}
function rateBreakdown(base, gear) {
  var penalty = 0;
  if (gear && char) {
    var lv = GEAR_DEFS[gear.def].lv || 1;
    if (lv > char.level) penalty = (lv - char.level) * 3;
  }
  var luck = luckBonusPct(char);
  var total = Math.max(1, Math.min(100, Math.round(base + luck - penalty)));
  return { base: base, luck: luck, penalty: penalty, total: total };
}
function stoneFitReason(stoneId, gear) {
  var st = MAT_DEFS[stoneId];
  if (!st || st.kind !== "combine") return "呢粒唔係組合石，鑲唔入槽。";
  if (!gear) return "先揀一件裝備。";
  var def = GEAR_DEFS[gear.def];
  if (st.slots.indexOf(def.slot) < 0) {
    var slotName = MX15_SLOT_NAME[def.slot] || def.slot;
    return st.name + "唔鑲" + slotName + "。";
  }
  if (st.wtypes && st.wtypes.indexOf(def.wtype) < 0) {
    return st.name + "唔加" + WEAPON_TYPES[def.wtype].name + "（只加" +
      st.wtypes.map(function (w) { return WEAPON_TYPES[w].name; }).join("、") + "）。";
  }
  var dup = (gear.sockets || []).some(function (sid) {
    return sid && MAT_DEFS[sid] && MAT_DEFS[sid].stat === st.stat;
  });
  if (dup) return "呢件裝備已經鑲咗" + STAT_LABELS[st.stat] + "石，唔可以鑲多粒同類。";
  return null;
}
function decomposeYield(g) {
  var q = gearQuality(g), def = GEAR_DEFS[g.def], out = {};
  function add(id, n) { out[id] = (out[id] || 0) + n; }
  if (q === 0) { add("iron_scrap", 2 + ((def.lv || 1) >= 5 ? 1 : 0)); }
  else if (q === 1) { add("iron_scrap", 3); add("silk_thread", 1); }
  else if (q === 2) { add("iron_scrap", 2); add("silk_thread", 2); }
  else { add("silk_thread", 2); add("jade_shard", 2); }
  if ((g.plus || 0) > 0) add("iron_scrap", g.plus);
  return out;
}
function yieldText(y) {
  return Object.keys(y).map(function (id) { return MAT_DEFS[id].name + " ×" + y[id]; }).join("、");
}

var BOUNTY_DEFS = [
  { id: "small8", name: "郊外清道", type: "small", need: 8, silver: 180, exp: 120, skill: 6, lv: "Lv.3+", desc: "打倒小呆呆 8 隻" },
  { id: "big3", name: "紫影懸賞", type: "big", need: 3, silver: 420, exp: 260, skill: 14, lv: "Lv.7+", desc: "打倒大呆呆 3 隻" },
  { id: "wolf4", name: "野狼嶺除患", type: "wolf", need: 4, silver: 650, exp: 420, skill: 22, lv: "Lv.9+", desc: "去東南野狼嶺打倒野狼 4 隻" },
  { id: "scorp5", name: "玉門清蠍", type: "scorpion", need: 5, silver: 700, exp: 520, skill: 24, lv: "Lv.6+", zone: "yumen", desc: "喺玉門關打倒沙蠍 5 隻" },
  { id: "bandit4", name: "緝拿沙漠刀客", type: "bandit", need: 4, silver: 850, exp: 620, skill: 28, lv: "Lv.8+", zone: "yumen", desc: "喺玉門關打倒沙漠刀客 4 個" },
  { id: "fox5", name: "鳴沙狐患", type: "dunefox", need: 5, silver: 950, exp: 780, skill: 32, lv: "Lv.9+", zone: "mingsha", desc: "喺鳴沙山打倒鳴沙狐 5 隻" },
  { id: "reed3", name: "月牙泉除精", type: "reed", need: 3, silver: 1100, exp: 900, skill: 36, lv: "Lv.11+", zone: "mingsha", desc: "喺月牙泉打倒蘆葦精 3 隻（日間）" },
  { id: "ape4", name: "雪猿懸賞", type: "snowape", need: 4, silver: 1400, exp: 1200, skill: 44, lv: "Lv.13+", zone: "taer", desc: "喺塔爾寺打倒雪猿 4 隻" },
  { id: "puppet3", name: "傀儡失控", type: "puppet", need: 3, silver: 1600, exp: 1400, skill: 50, lv: "Lv.14+", zone: "taer", desc: "喺塔爾寺打倒寺僧傀儡 3 隻" },
  { id: "flower4", name: "花妖惑人", type: "flower", need: 4, silver: 2100, exp: 1900, skill: 62, lv: "Lv.18+", zone: "huaqing", desc: "喺華清池打倒花妖 4 隻" },
  { id: "tiger1", name: "華清黃虎", type: "tiger", need: 1, silver: 3500, exp: 2600, skill: 90, lv: "Lv.20+", zone: "huaqing", desc: "打倒頭目華清黃虎 1 隻" }
];

// ===== M4 甲內容（表驅動，M5–M7 沿用擴充）=====
// 六武器、每武器前三招、內功、五行、新地圖、怪表、懸賞擴充。
// 招式特效 v3（fx3-1）：六武器距離／普攻間隔／傷害倍率／前搖倍率，用戶確認值
var WEAPON_TYPES = {
  blade: { name: "刀", icon: "刀", range: 100, cd: 1.02, dmg: 1.07, wind: 1.3, stat: "str", proj: false, desc: "距離100 · 間隔1.02秒 · 倍率1.07 · 重擊三連，第三下小群傷" },
  sword: { name: "劍", icon: "劍", range: 94, cd: 0.85, dmg: 0.94, wind: 0.85, stat: "str", proj: false, desc: "距離94 · 間隔0.85秒 · 倍率0.94 · 攻速均衡，第三下雙擊" },
  spear: { name: "槍", icon: "槍", range: 138, cd: 0.98, dmg: 0.96, wind: 1.05, stat: "str", proj: false, desc: "距離138 · 間隔0.98秒 · 倍率0.96 · 攻擊距離長，第三下直線穿刺" },
  fist: { name: "拳", icon: "拳", range: 80, cd: 0.70, dmg: 0.83, wind: 0.75, stat: "str", proj: false, desc: "距離80 · 間隔0.70秒 · 倍率0.83 · 攻速最快，第三下震退" },
  bow:   { name: "弓", icon: "弓", range: 340, cd: 1.05, dmg: 0.97, wind: 1.15, stat: "agi", proj: true, desc: "距離340 · 間隔1.05秒 · 倍率0.97 · 遠程射箭，吃敏捷" },
  dart:  { name: "暗器", icon: "暗", range: 290, cd: 0.80, dmg: 0.84, wind: 0.7, stat: "agi", proj: true, desc: "距離290 · 間隔0.80秒 · 倍率0.84 · 遠程飛鏢，攻速快，吃敏捷" }
};
var WEAPON_ORDER = ["blade", "sword", "spear", "fist", "bow", "dart"];
var ELEMENTS = {
  metal: { name: "金", icon: "金", color: "#d9c25a", beats: "wood" },
  wood:  { name: "木", icon: "木", color: "#5cab47", beats: "earth" },
  earth: { name: "土", icon: "土", color: "#c98a4a", beats: "water" },
  water: { name: "水", icon: "水", color: "#4a90c2", beats: "fire" },
  fire:  { name: "火", icon: "火", color: "#e05a3a", beats: "metal" }
};
function elementMult(atkEl, defEl) {
if (atkEl === "wuhe" && defEl) return 1.2;
if (!atkEl ||!defEl ||!ELEMENTS[atkEl] ||!ELEMENTS[defEl]) return 1;
  if (ELEMENTS[atkEl].beats === defEl) return 1.18;
  if (ELEMENTS[defEl].beats === atkEl) return 0.88;
  return 1;
}
// kind: aoe 群攻 / stun 單體暈 / bleed 流血 / dash 突進 / multi 多段 / volley 遠程齊射 /
//       buff 護體增益 / regen 回復增益 / dot 元素持續 / slow 減速定身
var SKILL_DEFS = [
  // 刀（旋風斬即買即學；怒劈華山、破軍斬要考演武）
  { id: "whirl", weapon: "blade", tier: 1, name: "旋風斬", icon: "旋", color: "#2e7d74", mp: 18, cd: 6, price: 200, lv: 1, fee: 0, kind: "aoe", mult: 1.85, range: 155, instant: true, desc: "旋風圓斬：周圍一圈群攻。第一本書即買即學。" },
  { id: "fury", weapon: "blade", tier: 2, name: "怒劈華山", icon: "怒", color: "#8c2b21", mp: 26, cd: 10, price: 1000, lv: 5, fee: 0, kind: "stun", mult: 2.65, range: 185, desc: "重弧：前方扇形重斬，主目標暈眩。要考演武。" },
  { id: "pojun", weapon: "blade", tier: 3, name: "破軍斬", icon: "破", color: "#7a3b2e", mp: 30, cd: 12, price: 2400, lv: 12, fee: 1000, kind: "dash", mult: 2.4, range: 300, dot: "bleed", desc: "突進後三段旋斬，附流血。要考演武。" },
  // 劍
  { id: "cangsong", weapon: "sword", tier: 1, name: "蒼松迎客", icon: "松", color: "#3f7a34", mp: 16, cd: 6, price: 800, lv: 5, fee: 0, kind: "multi", hits: 3, mult: 0.95, range: 150, desc: "三道劍氣直線穿刺。要考演武。" },
  { id: "yuemi", weapon: "sword", tier: 2, name: "月迷津渡", icon: "月", color: "#31556e", mp: 24, cd: 11, price: 1500, lv: 9, fee: 500, kind: "aoe", mult: 1.7, range: 165, slow: 2.5, desc: "劍陣圈：喺目標腳下結劍陣，圈內群攻加減速。要考演武。" },
  { id: "sanyan", weapon: "sword", tier: 3, name: "三燕投林", icon: "燕", color: "#4a6e8a", mp: 30, cd: 13, price: 2600, lv: 13, fee: 1000, kind: "multi", hits: 5, mult: 0.85, range: 170, desc: "穿身而過，五段劍氣追擊。要考演武。" },
  // 槍
  { id: "hengsao", weapon: "spear", tier: 1, name: "橫掃千軍", icon: "掃", color: "#8a5a34", mp: 18, cd: 7, price: 800, lv: 5, fee: 0, kind: "aoe", mult: 1.75, range: 175, desc: "橫掃：前方大扇形槍掃。要考演武。" },
  { id: "wulong", weapon: "spear", tier: 2, name: "烏龍擺尾", icon: "龍", color: "#4a4a5a", mp: 24, cd: 11, price: 1500, lv: 9, fee: 500, kind: "stun", mult: 2.3, range: 200, knock: 90, desc: "橫掃重弧，暈眩加擊退。要考演武。" },
  { id: "fengchi", weapon: "spear", tier: 3, name: "風馳電掣", icon: "馳", color: "#6e5a2e", mp: 30, cd: 13, price: 2600, lv: 13, fee: 1000, kind: "dash", mult: 2.2, range: 340, hits: 3, desc: "衝刺貫穿，沿途槍芒三段。要考演武。" },
  // 拳
  { id: "yeqiu", weapon: "fist", tier: 1, name: "野球亂舞", icon: "亂", color: "#c97b2d", mp: 15, cd: 6, price: 800, lv: 5, fee: 0, kind: "multi", hits: 4, mult: 0.72, range: 130, desc: "近身爆發，亂拳連打四下。要考演武。" },
  { id: "chuanshaolin", weapon: "fist", tier: 2, name: "闖少林", icon: "闖", color: "#a35f1f", mp: 24, cd: 11, price: 1500, lv: 9, fee: 500, kind: "stun", mult: 2.15, range: 150, desc: "掌風圈轟前，鐵拳破防暈眩。要考演武。" },
  { id: "luohan", weapon: "fist", tier: 3, name: "羅漢推山", icon: "羅", color: "#7a4a2f", mp: 30, cd: 13, price: 2600, lv: 13, fee: 1000, kind: "aoe", mult: 1.95, range: 155, knock: 110, desc: "掌風圈推山，圈內擊退。要考演武。" },
  // 弓
  { id: "chuanyun", weapon: "bow", tier: 1, name: "穿雲箭", icon: "雲", color: "#5a7a3a", mp: 16, cd: 6, price: 800, lv: 5, fee: 0, kind: "volley", hits: 1, mult: 2.0, range: 380, desc: "貫穿箭：一箭穿雲，穿透沿途敵人。要考演武。" },
  { id: "lianzhu", weapon: "bow", tier: 2, name: "連珠箭", icon: "珠", color: "#4a6e34", mp: 24, cd: 10, price: 1500, lv: 9, fee: 500, kind: "volley", hits: 3, mult: 0.95, range: 380, desc: "三連箭連發。要考演武。" },
  { id: "baoyu", weapon: "bow", tier: 3, name: "暴雨梨花", icon: "雨", color: "#38602c", mp: 32, cd: 14, price: 2600, lv: 13, fee: 1000, kind: "volley", hits: 6, mult: 0.8, range: 400, spread: true, desc: "箭雨兩段覆蓋目標周圍。要考演武。" },
  // 暗器
  { id: "qiyue", weapon: "dart", tier: 1, name: "七月流火", icon: "流", color: "#c9552e", mp: 16, cd: 6, price: 800, lv: 5, fee: 0, kind: "dot", element: "fire", mult: 1.5, range: 330, desc: "五鏢齊發，火鏢附燃燒（火克金 +15%）。要考演武。" },
  { id: "yinan", weapon: "dart", tier: 2, name: "銀鞍照影", icon: "影", color: "#5a6e8a", mp: 22, cd: 10, price: 1500, lv: 9, fee: 500, kind: "dash", mult: 1.9, range: 320, desc: "身法突進，扇形散射撒鏢。要考演武。" },
  { id: "pohun", weapon: "dart", tier: 3, name: "破魂針", icon: "魂", color: "#4a3a5e", mp: 30, cd: 13, price: 2600, lv: 13, fee: 1000, kind: "stun", mult: 2.1, range: 350, desc: "五鏢齊發封穴，遠程暈眩。要考演武。" },
  // 內功（唔限武器）
  { id: "jinzhong", weapon: "internal", tier: 1, name: "金鐘護體", icon: "鐘", color: "#c9a441", mp: 24, cd: 22, price: 1200, lv: 8, fee: 500, kind: "buff", element: "metal", dur: 20, desc: "20 秒內護體上限 +40% 並即時補滿護體，攻擊附金。要考演武。" },
  { id: "tuna", weapon: "internal", tier: 1, name: "吐納回元", icon: "納", color: "#2e7d74", mp: 20, cd: 26, price: 1200, lv: 8, fee: 500, kind: "regen", element: "wood", dur: 18, desc: "18 秒持續回復生命、護體、內力，攻擊附木。要考演武。" },
  { id: "honglian", weapon: "internal", tier: 2, name: "紅蓮吐焰", icon: "蓮", color: "#c0392b", mp: 32, cd: 13, price: 2200, lv: 11, fee: 1000, kind: "aoe", element: "fire", mult: 2.0, range: 175, dot: "burn", desc: "火功群攻附燃燒，火克金 +15%。要考演武。" },
  { id: "xueyan", weapon: "internal", tier: 2, name: "雪燕歸巢", icon: "雪", color: "#4a90c2", mp: 30, cd: 13, price: 2200, lv: 11, fee: 1000, kind: "slow", element: "water", mult: 1.9, range: 340, slow: 3.2, desc: "水功遠程凍結減速，水克火 +15%。要考演武。" },
  { id: "fenglei", weapon: "internal", tier: 3, name: "風雷破", icon: "雷", color: "#8a7a2e", mp: 34, cd: 15, price: 3200, lv: 15, fee: 1000, kind: "stun", element: "metal", mult: 2.4, range: 320, desc: "金功雷擊暈眩，金克木 +15%。要考演武。" }
];
function skillDef(id) {
  for (var i = 0; i < SKILL_DEFS.length; i++) if (SKILL_DEFS[i].id === id) return SKILL_DEFS[i];
  return null;
}
// 怪表：行為 melee 近戰 / ranged 遠程 / caster 施法 / charger 衝鋒 / boss 頭目 / human 江湖人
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
  manuals: ["whirl", "cangsong", "hengsao", "yeqiu", "chuanyun", "qiyue",
    "fury", "yuemi", "wulong", "chuanshaolin", "lianzhu", "yinan"],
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
  { id: "duanlang", weapon: "blade", tier: 4, name: "斷浪斬", icon: "浪", color: "#2e6e8a", mp: 40, cd: 14, price: 4500, lv: 18, fee: 2500, kind: "aoe", mult: 2.6, range: 195, desc: "旋風圓斬斷浪，周圍大群攻。要考演武。" },
  { id: "kuanglong", weapon: "blade", tier: 5, name: "狂龍斬", icon: "狂", color: "#8c2b21", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "dash", mult: 3.6, hits: 2, range: 350, dot: "bleed", desc: "突進三段旋狂斬，附流血。要考演武。" },
  { id: "liuxing", weapon: "sword", tier: 4, name: "流星趕月", icon: "星", color: "#31556e", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "multi", hits: 6, mult: 1.0, range: 180, desc: "六道劍氣如流星連發。要考演武。" },
  { id: "tianwai", weapon: "sword", tier: 5, name: "天外飛仙", icon: "仙", color: "#4a6e9a", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "dash", mult: 3.4, range: 360, desc: "人劍合一穿身，天外一擊。要考演武。" },
  { id: "dushe", weapon: "spear", tier: 4, name: "毒蛇出洞", icon: "蛇", color: "#38602c", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "stun", mult: 3.0, range: 235, dot: "bleed", desc: "直線槍芒如蛇，暈眩加流血。要考演武。" },
  { id: "huima", weapon: "spear", tier: 5, name: "回馬槍", icon: "回", color: "#7a3b2e", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "dash", mult: 4.4, hits: 4, range: 370, desc: "回身衝刺貫穿，四槍追魂。要考演武。" },
  { id: "fenjin", weapon: "fist", tier: 4, name: "分筋錯骨", icon: "分", color: "#a35f1f", mp: 36, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "stun", mult: 2.8, range: 160, slow: 3, desc: "六連擊分筋錯骨，暈眩加減速。要考演武。" },
  { id: "xianglong", weapon: "fist", tier: 5, name: "降龍十八掌", icon: "降", color: "#c97b2d", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "aoe", mult: 2.9, range: 200, knock: 150, desc: "掌風圈如龍，圈內擊退。要考演武。" },
  { id: "luori", weapon: "bow", tier: 4, name: "落日弓", icon: "落", color: "#b06a2e", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "volley", hits: 2, mult: 1.9, range: 410, spread: true, desc: "雙貫穿箭落日，穿透沿途敵人。要考演武。" },
  { id: "yishe", weapon: "bow", tier: 5, name: "羿射九日", icon: "羿", color: "#8a5a18", mp: 54, cd: 19, price: 8000, lv: 26, fee: 5000, kind: "volley", hits: 9, mult: 0.95, range: 430, spread: true, desc: "箭雨兩段覆蓋，羿射九日。要考演武。" },
  { id: "mantian", weapon: "dart", tier: 4, name: "漫天花雨", icon: "花", color: "#c9557a", mp: 38, cd: 13, price: 4500, lv: 18, fee: 2500, kind: "volley", hits: 7, mult: 0.9, range: 380, spread: true, element: "fire", dot: "burn", desc: "扇形散射火鏢如雨，附燃燒。要考演武。" },
  { id: "kongque", weapon: "dart", tier: 5, name: "孔雀翎", icon: "孔", color: "#2e7d74", mp: 52, cd: 18, price: 8000, lv: 26, fee: 5000, kind: "stun", mult: 3.1, range: 390, desc: "十二鏢散射，傳說暗器封穴暈眩。要考演武。" },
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