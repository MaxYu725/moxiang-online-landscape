/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */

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
// ===== social-4：獨立社交地圖（茶館內景＋同遊景點）=====
// 全部安全區、無怪、無傳送口、唔入馬車路線；入／出由社交實例保存原地。
// 地面／景物由社交層自訂繪製（mxS*Scene），呢度只放地圖骨架同碰撞物件。
Object.assign(MAP_DEFS, {
  mxtea: { name: "江湖茶館 · 內景", lv: "安全區", route: 99, field: true, mxSocial: "tea",
    ground: "#a67c52", alt: "#966f45", path: "#a67c52", accent: "#8c2b21", tree: "#4a7a3a",
    safe: { x: 0, y: 0, w: 1560, h: 1080 }, spawn: { x: 780, y: 900 },
    buildings: [], stalls: [], trees: [], rocks: [], spawns: [],
    npcs: [
      { name: "說書先生", role: null, x: 320, y: 360, robe: "#7a3b4f", sash: "#f2d16b" },
      { name: "茶館掌櫃", role: null, x: 1260, y: 330, robe: "#4a7a3a", sash: "#f3e5c3" },
      { name: "棋客老棋", role: null, x: 1180, y: 640, robe: "#31556e", sash: "#e8e0c8" },
      { name: "茶館小二", role: null, x: 880, y: 520, robe: "#4a7a3a", sash: "#f3e5c3" }
    ] },
  mxyueya: { name: "月牙泉畔", lv: "安全區", route: 99, field: true, mxSocial: "yueya",
    ground: "#ecd29a", alt: "#e2c384", path: "#d9bc7e", accent: "#2e7d74", tree: "#4a8a5a",
    safe: { x: 0, y: 0, w: 1680, h: 1120 }, spawn: { x: 840, y: 880 },
    pond: { x: 840, y: 430, rx: 330, ry: 170 },
    buildings: [{ x: 170, y: 640, w: 290, h: 185, sign: "泉邊茶寮", roof: "#2e7d74", roofDark: "#216158", wall: "#f6ecd2" }],
    stalls: [], trees: [[250, 300, 42], [1430, 760, 46], [1450, 250, 40]],
    rocks: [{ x: 1250, y: 745, r: 44 }, { x: 300, y: 985, r: 40 }],
    npcs: [], spawns: [] },
  mxfengchan: { name: "泰山封禪台", lv: "安全區", route: 99, field: true, mxSocial: "fengchan",
    ground: "#b8b0a0", alt: "#a89e8c", path: "#c9bda6", accent: "#8c2b21", tree: "#3a6e4a",
    safe: { x: 0, y: 0, w: 1680, h: 1120 }, spawn: { x: 840, y: 880 },
    pond: { x: 1260, y: 790, rx: 185, ry: 100 },
    buildings: [{ x: 650, y: 170, w: 380, h: 205, sign: "封禪台", roof: "#c9a441", roofDark: "#a3822e", wall: "#efe0bd" }],
    stalls: [], trees: [[300, 650, 48], [1450, 300, 44], [250, 950, 42]],
    rocks: [{ x: 420, y: 380, r: 40 }, { x: 1250, y: 380, r: 40 }],
    npcs: [], spawns: [] },
  mxwanghai: { name: "南戴河望海樓", lv: "安全區", route: 99, field: true, mxSocial: "wanghai",
    ground: "#e8d5a0", alt: "#dec48c", path: "#d9bc7e", accent: "#2e6e8a", tree: "#4a8a5a",
    safe: { x: 0, y: 0, w: 1680, h: 1120 }, spawn: { x: 760, y: 920 },
    buildings: [{ x: 1170, y: 330, w: 350, h: 225, sign: "望海樓", roof: "#2e6e8a", roofDark: "#215e50", wall: "#f6ecd2" }],
    stalls: [{ x: 170, y: 880, w: 130, h: 64, color: "#2e6e8a", label: "海產" }],
    trees: [[250, 650, 44], [1500, 850, 46]],
    rocks: [{ x: 380, y: 420, r: 42 }, { x: 1420, y: 700, r: 38 }],
    npcs: [], spawns: [] },
  mxyeshi: { name: "開封夜市", lv: "安全區", route: 99, field: true, mxSocial: "yeshi",
    ground: "#4a4258", alt: "#423a50", path: "#5a4a5e", accent: "#e8a33d", tree: "#3a6e4a",
    safe: { x: 0, y: 0, w: 1680, h: 1120 }, spawn: { x: 840, y: 920 },
    pond: { x: 1320, y: 500, rx: 175, ry: 95 },
    buildings: [{ x: 620, y: 160, w: 440, h: 200, sign: "開封夜市", roof: "#8c2b21", roofDark: "#6e2118", wall: "#f3e5c3" }],
    stalls: [
      { x: 170, y: 300, w: 140, h: 66, color: "#c97b2d", label: "糖炒栗子" },
      { x: 1350, y: 300, w: 140, h: 66, color: "#b03a2e", label: "羊肉湯" },
      { x: 170, y: 820, w: 140, h: 66, color: "#e8a33d", label: "燈籠" },
      { x: 1350, y: 820, w: 140, h: 66, color: "#c0392b", label: "糖葫蘆" }
    ],
    trees: [[300, 540, 40], [1420, 680, 40]], rocks: [],
    npcs: [], spawns: [] },
  mxmogao: { name: "莫高窟九層樓", lv: "安全區", route: 99, field: true, mxSocial: "mogao",
    ground: "#e0c090", alt: "#d3ae78", path: "#c9a86a", accent: "#a35f1f", tree: "#7a8a3a",
    safe: { x: 0, y: 0, w: 1680, h: 1120 }, spawn: { x: 840, y: 880 },
    pond: { x: 1280, y: 805, rx: 180, ry: 100 },
    buildings: [{ x: 690, y: 205, w: 320, h: 265, sign: "九層樓", roof: "#8c4a2f", roofDark: "#6e3822", wall: "#e3cda0" }],
    stalls: [], trees: [[280, 700, 42], [1450, 350, 40]],
    rocks: [{ x: 420, y: 445, r: 42 }, { x: 1250, y: 445, r: 42 }],
    npcs: [], spawns: [] },
  mxhuanghe: { name: "黃河渡口", lv: "安全區", route: 99, field: true, mxSocial: "huanghe",
    ground: "#d9c8a0", alt: "#cbb888", path: "#b8a888", accent: "#2e6e8a", tree: "#4a8a5a",
    safe: { x: 0, y: 0, w: 1680, h: 1120 }, spawn: { x: 840, y: 880 },
    river: { y: 190, h: 190, bridgeX: 760, bridgeW: 170 },
    buildings: [{ x: 215, y: 600, w: 310, h: 195, sign: "渡口茶棚", roof: "#c97b2d", roofDark: "#a35f1f", wall: "#f3e5c3" }],
    stalls: [{ x: 1180, y: 720, w: 130, h: 64, color: "#2e6e8a", label: "漁具" }],
    trees: [[300, 500, 44], [1450, 650, 44]],
    rocks: [{ x: 1250, y: 480, r: 42 }],
    npcs: [], spawns: [] },
  mxhuaqing: { name: "華清池飛霜殿", lv: "安全區", route: 99, field: true, mxSocial: "huaqing",
    ground: "#a8c898", alt: "#97ba86", path: "#d9c8a0", accent: "#c9557a", tree: "#d98aa8",
    safe: { x: 0, y: 0, w: 1680, h: 1120 }, spawn: { x: 840, y: 900 },
    pond: { x: 840, y: 475, rx: 335, ry: 170 },
    buildings: [{ x: 620, y: 115, w: 440, h: 205, sign: "飛霜殿", roof: "#31556e", roofDark: "#23404f", wall: "#efe0bd" }],
    stalls: [], trees: [[260, 700, 44], [1450, 520, 44], [300, 250, 42]],
    rocks: [{ x: 390, y: 465, r: 40 }],
    npcs: [], spawns: [] }
});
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
// batch3b-29：隊友經驗上限根治。舊 gainCompanionExp 喺 Lv.60 仍照加經驗，
// while 升級條件 lv<60 永遠唔成立，經驗無限累積（230458/2820）。
// 規則：隊友等級上限跟玩家等級、最高 Lv.60；經驗夠逐級升，唔削走
// 已賺經驗、唔降級（已高過玩家等級嘅隊友保留等級，經驗照儲，
// 等玩家追上先再升）。滿級凍結累積（同玩家 gainExp 一致），
// 顯示永遠唔超上限，Lv.60 顯示「經驗滿級」。
// batch3b-30：隊友經驗跟玩家新曲線同步。隊友每殺得怪經驗 35%，
// 需求定玩家曲線 32%，同級刷怪約玩家 91% 擊殺數升一級，略快追趕到玩家等級上限；
// batch3b-29 normalize（超額逐級升、唔削經驗、滿級凍結）原封保留。
function companionExpNeed(lv) { return Math.round(expNeed(lv) * 0.32); }
function companionLevelCap(member, playerLv) {
  var cap = Math.min(60, Math.max(1, Math.floor(Number(playerLv) || 60)));
  var cur = Math.max(1, Math.min(60, Math.floor(Number(member && member.lv) || 1)));
  return Math.max(cur, cap);
}
function normalizeCompanionExp(member, playerLv) {
  if (!member) return member;
  member.lv = Math.max(1, Math.min(60, Math.floor(Number(member.lv) || 1)));
  member.exp = Math.max(0, Math.floor(Number(member.exp) || 0));
  var cap = companionLevelCap(member, playerLv);
  while (member.lv < cap && member.exp >= companionExpNeed(member.lv)) {
    member.exp -= companionExpNeed(member.lv);
    member.lv++;
  }
  return member;
}
function companionExpText(member) {
  if (typeof char !== "undefined" && char) normalizeCompanionExp(member, char.level);
  if (member.lv >= 60) return "經驗滿級";
  var need = companionExpNeed(member.lv);
  if (member.exp >= need) return "經驗 " + need + "/" + need + "（已滿，等你升級）";
  return "經驗 " + member.exp + "/" + need;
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
  c.spFrac = Math.max(0, Math.min(0.999999, Number(c.spFrac) || 0)); // fx3-88 SP 小數累積餘數
  // fx3-110 連線收益防重複：已入帳事件編號（只留最近 200 個）
  c.onlineEids = Array.isArray(c.onlineEids)
    ? c.onlineEids.filter(function (e) { return typeof e === "string"; }).slice(-200) : [];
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
  c.testWeapon = null; // fx3-25 測試武器唔持久化：載入存檔即還原原本武器（舊存檔預設 null）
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
  if (c.quest.stage === 5 && c.skills) {
    var _t2 = null;
    try { _t2 = secondSkillDef(currentWeaponType(c)); } catch (e) {}
    if (_t2 && c.skills[_t2.id] && c.skills[_t2.id].layer > 0) c.quest.stage = 6;
  }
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
    // 分拆版 companionDef 喺 03-maps-world.js，冷開機 loadSave（02-data）
    // 行嗰陣未定義：未就緒就保留隊員（同單檔版 COMPANION_DEFS 未填時一致）。
    // 冇呢個守衛，有隊友嘅舊存檔（99999）匯入後離開再進入會成頁卡死，
    // 新角色隊伍係空、filter 唔會 call 到，所以一直冇事。
    return mem && (typeof companionDef !== "function" || companionDef(mem.id));
  }).filter(function (mem, idx, arr) {
    // batch3b-23：名冊上限跟江湖人總數（11位），去重唔刪人。
    // 舊 slice(0,5) 會喺每次載入／匯入時靜靜雞刪走第6位打後嘅隊友。
    return arr.findIndex(function (m2) { return m2 && m2.id === mem.id; }) === idx;
  }).slice(0, (typeof COMPANION_DEFS !== "undefined" && COMPANION_DEFS.length) || 11).map(function (mem) {
    // batch3b-6 三人隊：active=出戰（最多2位），其餘後備，資料唔刪
    // batch3b-29：載入即 normalize 經驗（超額逐級升到玩家等級／60，
    // 唔削經驗、唔降級），舊存檔 230458/2820 唔再出現。
    var mem29 = { id: mem.id, lv: Math.max(1, Math.min(60, Math.floor(Number(mem.lv) || 1))),
      exp: Math.max(0, Math.floor(Number(mem.exp) || 0)),
      active: mem.active === true ? true : mem.active === false ? false : undefined };
    return normalizeCompanionExp(mem29,
      Math.max(1, Math.min(60, Math.floor(Number(c.level) || 1))));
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
// fx3-175 Phase B：hp=0 係死亡存檔，唔可以當冇值回滿
// （舊寫法 Number(c.hp)||maxHp 令重載自動滿血原地復活，
// enterGameFromTitle 嘅 hp<=0 分支永遠行唔到）；冇欄位
// 先當滿血。程式模式重載行返舊分支回城回滿，素材模式
// 由 08 wrapper 還原倒下浮字細掣。
c.hp = Math.max(0, Math.min(d.maxHp,
  c.hp == null ? d.maxHp : Number(c.hp) || 0));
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
function loadSharedSettings() {
  try {
    var raw = localStorage.getItem(LS_SETTINGS_KEY);
    if (!raw) return null;
    var parsed = JSON.parse(raw);
    return parsed && (parsed.settings || parsed);
  } catch (e) { return null; }
}
function saveSharedSettings() {
  try {
    localStorage.setItem(LS_SETTINGS_KEY,
      JSON.stringify({ settings: settings, savedAt: Date.now() }));
  } catch (e) {}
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
      settings: mergeSettings(loadSharedSettings() || chosen.settings), savedAt: chosen.savedAt || 0,
      rev: Number(chosen.rev) || 0, fromBackup: fromBackup };
  }
  var sharedOnly = loadSharedSettings();
  if (sharedOnly) return { char: null, settings: mergeSettings(sharedOnly), savedAt: 0, rev: 0, fromBackup: false };
  try {
    var m1 = localStorage.getItem(LS_KEY_M1);
    if (m1) return { char: null, settings: mergeSettings(JSON.parse(m1).settings), savedAt: 0, rev: 0, fromBackup: false };
  } catch (e) { storageOK = false; }
  return { char: null, settings: mergeSettings(null), savedAt: 0, rev: 0, fromBackup: false };
}
function validChar(c) {
  return !!(c && typeof c.name === "string" && c.stats && typeof c.level === "number" && c.quest);
}
var STARTER_GEAR = { blade: "wood_sword", sword: "sword_wood", spear: "spear_wood",
  fist: "fist_cloth", bow: "bow_basic", dart: "dart_basic" };
function starterSkillDef(wt) {
  wt = wt || (char ? currentWeaponType(char) : "blade");
  for (var i = 0; i < SKILL_DEFS.length; i++)
    if (SKILL_DEFS[i].weapon === wt && SKILL_DEFS[i].tier === 1) return SKILL_DEFS[i];
  return skillDef("whirl");
}
function secondSkillDef(wt) {
  wt = wt || (char ? currentWeaponType(char) : "blade");
  for (var i = 0; i < SKILL_DEFS.length; i++)
    if (SKILL_DEFS[i].weapon === wt && SKILL_DEFS[i].tier === 2) return SKILL_DEFS[i];
  return skillDef("fury");
}
var SECOND_QUEST_PRICE = 1000; // 第二章任務書統一價，六武器一致
function secondQuestState() { return skillState(secondSkillDef().id); }
function newChar(name, robeIdx, hairIdx, weaponType) {
  var weapon = makeGear(STARTER_GEAR[weaponType] || "wood_sword"), armor = makeGear("cloth");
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
    startWeapon: weaponType || "blade", zone: "city", x: SPAWN.x, y: SPAWN.y, facing: "up"
  };
  c = normalizeChar(c);
  var d = derived(c);
  c.hp = d.maxHp; c.shield = d.maxSh; c.mp = d.maxMp;
  return c;
}
function equippedGear(c, slot) {
  if (slot === "weapon" && c && c.testWeapon && typeof testWeaponGear === "function") {
    var tg = testWeaponGear(c);
    if (tg) return tg;
  }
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
  // fx3-124：陣法被動加成取消；只剩陣技 buff（四象/地載護體、雁行/風后移速）
  var formBuff = (typeof buffs !== "undefined" && buffs && c === char) ? buffs : {};
   var houtuoDef = (typeof buffs!== "undefined" && buffs && buffs.houtuo > 0 && c === char)? 16 + c.level * 0.5: 0;
var m7d = c.m7 || {};
var wuheOn = (typeof buffs!== "undefined" && buffs && buffs.wuhe > 0 && c === char);
var guildLv = m7d.guild? Math.max(1, Math.min(5, m7d.guild.level || 1)): 1;
var lightSpeed = (m7d.lightOn && m7d.lightTier > 0)? [0, 0.1, 0.18, 0.28][Math.min(3, m7d.lightTier)]: 0;
return {
maxHp: Math.round((80 + eff.vit * 12 + c.level * 8 + g.hp) * (1 + (passives.vital || 0) * 0.05) *
(m7d.faction === "huajing"? 1.08: 1)),
maxMp: Math.round(40 + eff.mind * 10 + g.mp),
maxSh: Math.round((30 + eff.mind * 8 + g.shield) * (1 + (passives.shield || 0) * 0.08) * buffMult *
(formBuff.formFour > 0 ? 1.25 : 1) * (formBuff.formDizai > 0 ? 1.5 : 1) *
(m7d.faction === "huajing"? 1.12: 1)),
atk: (8 + mainStat * 1.7 + c.level * 1.2 + g.atk * 3.0) * wdef.dmg * 1.12 * // fx3-8：裝備攻擊權重×3，買裝/強化跳升明顯，裸裝不受惠
 // fx3-6：用戶實測滿級/新角都稍弱，基礎攻擊 +12%

(1 + (passives.blade || 0) * 0.04) * (1 + (profLv(c, wt) - 1) * 0.015) *
(1 + Math.min(0.1, (c.killQi || 0) * 0.0004)) *
(m7d.faction === "jimo"? 1.12: 1) * (wuheOn? 1.22: 1) * (1 + (guildLv - 1) * 0.01),
def: 1 + eff.vit * 0.35 + g.def + houtuoDef + (passives.guard2 || 0) * 6 +
(wuheOn? 18: 0) + (guildLv - 1) * 2,
speed: (1 + g.speed + (passives.light || 0) * 0.04 + (passives.swift || 0) * 0.03) *
((formBuff.formYan > 0 || formBuff.formFenghou > 0) ? 1.25 : 1) * (1 + lightSpeed) * (wuheOn? 1.08: 1) * (1 + (guildLv - 1) * 0.005),
crit: g.crit + (passives.crit || 0) * 0.015 + (m7d.faction === "jimo"? 0.04: 0),
    elemBonus: g.elem + (passives.elem || 0) * 0.03, statsEff: eff,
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
function layerDamageMult(layer) { return 1 + Math.max(0, Math.min(10, layer || 0)) * 0.035; } // v3：每層 +3.5%，10 層 +35%（取代舊 +12%／層，唔疊加）
function layerBonusText(layer) { var v = Math.round((layerDamageMult(layer) - 1) * 1000) / 10; return (v % 1 ? v.toFixed(1) : String(v)) + "%"; }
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
// ---- 六武器數值已由 v3 表（WEAPON_TYPES）一次過定，舊微調覆寫移除，唔疊加 ----
// ================= batch3b-30：數值節奏專輪（數據層，loadSave 之前）=================
// 用戶新角色實測：升級太易、錢追唔上、越級輕易殺怪、同級兩三下秒。
// 模擬基準（刀客配點 5力1體、合等級裝備、普攻三連平均）：
//   舊：每級同級擊殺 Lv.10 約2.4／20約1.4／30約1.9／40約1.9／50約2.2 隻；
//       同級擊殺下數 1.6／3.9／3.6／7.9／8.7；承傷佔血池 2.0%／1.6%／0.8%／1.2%／0.8%。
//   新：每級擊殺 24／35／47／55／65 隻；下數 5.9／8.3／7.0／9.7／10.0；
//       承傷 5.3%／5.9%／4.6%／5.9%／5.1%。越5級 16–20 下、承傷 10–14%/下；
//       越10級 28–53 下、承傷 16–34%/下（基本打唔郁）。
// 鐵律：只改未來產出同怪數值，唔沒收/削弱現有裝備銀兩技能點等級；
// 攻擊節奏（batch3b-26）、特效、UI、自動規則、江湖人永不自動選擇全部唔郁。
function mx30Interp(anchors, x) {
  if (x <= anchors[0][0]) return anchors[0][1];
  for (var i = 1; i < anchors.length; i++) {
    if (x <= anchors[i][0]) {
      var a = anchors[i - 1], b = anchors[i];
      return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
  }
  return anchors[anchors.length - 1][1];
}
// 怪血：前期玩家攻擊成長快過怪血（兩三下秒），前期倍率最高，後期收窄。
// fx3-8 數值目標表：普通怪血後段收返（Lv.55 約16576→8600），怪攻不變；
// Boss 血×1.5 抵銷玩家裝備權重上升，維持長戰鬥唔俾秒。
var MX30_HP = [[2, 3.0], [5, 3.1], [10, 3.4], [15, 2.5], [20, 1.9], [25, 1.65],
  [30, 1.55], [35, 1.15], [40, 0.95], [45, 0.85], [50, 0.72], [55, 0.58]];
var MX30_BOSS_HP = [[21, 2.1], [30, 1.95], [40, 1.83], [50, 1.77], [58, 1.73]];
// 怪攻：同級承傷拉到血池約 5%/下，企定捱打約 20 下倒下，成群/越級即危險。
var MX30_ATK = [[2, 1.9], [10, 1.75], [20, 1.9], [30, 1.95], [40, 2.0], [50, 2.0], [55, 1.95]];
var MX30_BOSS_ATK = [[21, 1.7], [58, 1.75]];
// 怪銀：配合拉長升級，每級收入夠買藥、學招、基本強化同儲招募費；
// 舊 Lv.25+/40+ 銀兩下調（×0.8/×0.65）取消，改喺 killMonster 移除。
var MX30_SILVER = [[2, 2.0], [10, 1.9], [20, 1.7], [30, 1.75], [40, 1.85], [50, 1.9], [55, 1.95]];
Object.keys(MONSTER_TYPES).forEach(function (id) {
  var m = MONSTER_TYPES[id], lv = m.lv || 1;
  m.hp = Math.round(m.hp * mx30Interp(m.boss ? MX30_BOSS_HP : MX30_HP, lv));
  m.atk = Math.round(m.atk * mx30Interp(m.boss ? MX30_BOSS_ATK : MX30_ATK, lv));
  var silMult = m.boss ? 1.6 : mx30Interp(MX30_SILVER, lv);
  m.silverMin = Math.round(m.silverMin * silMult);
  m.silverMax = Math.round(m.silverMax * silMult);
});
// 懸賞重定：獎勵經驗 = 擊殺經驗總和 ×0.55（連殺怪約純刷怪 1.55 倍效率，
// 唔再一交連升幾級）；獎勵銀 = 擊殺掉銀總和 ×1.25；技能點按擊殺數收細，
// 配合每級擊殺量大增，唔會一級谷爆被動。交榜送石/跌裝不變。
BOUNTY_DEFS.forEach(function (b) {
  var mt = MONSTER_TYPES[b.type] || {};
  var lv = parseInt((String(b.lv).match(/\d+/) || ["1"])[0], 10);
  b.exp = Math.round((mt.exp || 20) * b.need * 0.55 / 10) * 10;
  var avgSilver = ((mt.silverMin || 10) + (mt.silverMax || 20)) / 2;
  b.silver = Math.round(avgSilver * b.need * 1.25 / 10) * 10;
  b.skill = Math.max(4, Math.round(b.need * (1 + lv / 15)));
});
// 消耗出口：中高級強化石/組合石/洗玉加價做銀兩目標（初級石同藥價不變，
// 前期唔卡）；已有石頭數量原封不動。
[["enh2", 600, 150], ["enh3", 1800, 450], ["luck_jade", 500, 125]].forEach(function (r) {
  if (MAT_DEFS[r[0]]) { MAT_DEFS[r[0]].price = r[1]; MAT_DEFS[r[0]].sell = r[2]; }
});
Object.keys(MAT_DEFS).forEach(function (id) {
  var m = MAT_DEFS[id];
  if (m.kind === "combine") { m.price = Math.round(m.price * 2 / 10) * 10; m.sell = Math.round(m.price / 4); }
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

// 升級曲線（batch3b-30）：錨點插值，每級同級擊殺約 Lv.1 10隻（小呆呆）→
// Lv.10 24 → 20 35 → 30 47 → 40 55 → 50 65 → 55 70 隻，連懸賞/主線約
// 1,800–2,700 隻總擊殺到 Lv.60。唔跌級、唔扣已有經驗；現有角色只係
// 之後每級要儲多啲經驗，等級/經驗數值本身唔郁，99999 滿級不受影響。
var MX30_EXP_ANCHORS = [[1, 180], [5, 650], [10, 3600], [15, 9600], [20, 19600],
  [25, 36800], [30, 51000], [35, 95000], [40, 146000], [45, 216000],
  [50, 293000], [55, 403000], [59, 468000], [60, 490000]];
function expNeed(level) {
  return Math.round(mx30Interp(MX30_EXP_ANCHORS, Math.max(1, Math.min(60, level))) / 10) * 10;
}
// 等級壓制：怪高過玩家越多，玩家/隊友打佢越唔入肉（越5級約×0.63、
// 越10級約×0.40），佢打玩家越痛（越5級約×1.4、越10級約×2.0）。
// 演武/比武/切磋唔套用（技能考試靠手勢，唔靠等級）。
function mx30OutMult(monLv) {
  if (!char || !monLv) return 1;
  var diff = monLv - char.level;
  return diff > 0 ? 1 / (1 + diff * 0.09 + diff * diff * 0.006) : 1;
}
function mx30InMult(monLv) {
  if (!char || !monLv) return 1;
  var diff = monLv - char.level;
  return diff > 0 ? 1 + diff * 0.06 + diff * diff * 0.004 : 1;
}
// 獎勵等級差：越級殺怪經驗略加（最高+25%，但壓制令擊殺慢好多，唔抵刷）；
// 打低級怪經驗/銀兩衰減（低5級經驗×0.55、低10級×0.1），唔使為錢/經驗
// 停低刷低級怪，同級區先係正路。
function mx30ExpMult(monLv) {
  if (!char || !monLv) return 1;
  var diff = monLv - char.level;
  return diff >= 0 ? Math.min(1.25, 1 + diff * 0.025) : Math.max(0.05, 1 + diff * 0.09);
}
function mx30SilverMult(monLv) {
  if (!char || !monLv) return 1;
  var diff = monLv - char.level;
  return diff >= 0 ? 1 : Math.max(0.15, 1 + diff * 0.07);
}
// 藥回復跟血池走（舊固定 80 點後期只回 2%，食藥冇意義）：
// 金瘡藥回生命上限 18%（至少 80）、回氣丹回內力上限 25%（至少 70），藥價不變。
function mx30PotionHeal(d) { return Math.max(POTION_HEAL, Math.round(d.maxHp * 0.18)); }
function mx30MpPotionRestore(d) { return Math.max(MP_POTION_RESTORE, Math.round(d.maxMp * 0.25)); }

// 存檔載入安全網：任何舊存檔欄位令 normalize 出錯，都唔准成頁卡喺載入畫面。
// 先入首頁俾玩家匯入存檔碼／還原備份；saveLoadFailed 期間 persist 唔准
// 用空角色蓋走原存檔（匯入／創角／刪角嘅 force 寫入先解除）。
var saveLoadFailed = false;
var loaded;
try {
  loaded = loadSave();
} catch (e) {
  saveLoadFailed = true;
  var rawRev = 0, rawAt = 0;
  try {
    [LS_KEY].concat(LS_BAK_KEYS).forEach(function (k) {
      var p = parseSaveRaw(localStorage.getItem(k));
      if (p) {
        rawRev = Math.max(rawRev, Number(p.rev) || 0);
        rawAt = Math.max(rawAt, p.savedAt || 0);
      }
    });
  } catch (e2) { /* 讀唔到原始槽就用 0，persist 守衛照擋 */ }
  loaded = { char: null, settings: mergeSettings(null), savedAt: rawAt, rev: rawRev, fromBackup: false };
}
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
// fx3-119：聊天記錄框完整常駐（唔摺疊、唔再有 ticker）；chatLogAt 同 chatLog 平行記每條到達時間，
// 新訊息逐條高亮數秒再依次淡返高透明（每條各自計時）
var chatLog = [], chatLogAt = [];
var nearNpc = null;
var lastSave = 0;
var lastSaveKey = "";
var lastKnownSavedAt = loaded.savedAt || 0;
var lastKnownRev = loaded.rev || 0;
var saveRecoveredFromBackup = !!loaded.fromBackup;
var saveFailWarned = false;
var wakeLock = null;
var createOpen = false, deleteOpen = false, createWarned = false, importOpen = false;
var innOpen = false, innSelSlot = 0, pendingCreateSlot = 0, deleteTargetSlot = 0, importTargetSlot = 0, settingsImportTargetSlot = 0;
var selRobe = 1, selHair = 0, selWeapon = "blade"; // fx3-9 預設江湖藍跟底圖原色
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
// batch3b-31 索敵半徑：普通／大怪 ×0.70、江湖人 ×0.75、Boss ×0.85；
// 劇情鎖定（aggroRange 9999：演武／比武／召喚／世界頭目）不變。
function mx31AggroScale(type, base, raw) {
  if (!raw || raw >= 9000) return raw || 0;
  if (base && base.boss) return Math.round(raw * 0.85);
  if (type === "jianghu" || type === "hero") return Math.round(raw * 0.75);
  return Math.round(raw * 0.70);
}
// ===== batch3b-32：索敵範圍 ≠ 活動範圍 =====
// 索敵半徑（aggroRange）只決定「幾時發現玩家」；活動範圍無限大，
// 怪被打／索敵後拖幾遠都照追，唔再用離出生點距離做 leash。
// 脫戰條件：玩家持續拉開到脫戰距離（索敵半徑×1.9，至少 +260）以外，
// 或者入咗安全區，連續超過緩衝時間（普通 2.5 秒／Boss・江湖人 3.5 秒）
// 先脫戰歸位；期間俾玩家打中（仇恨承諾）即重新計，拖打唔會歸位。
// 歸位唔滿血：普通怪永不自動回血（殘血保留，轉地圖先重置）；
// Boss／江湖人脫戰 4 秒後先非常緩慢回血（0.25%/秒），戰鬥中唔回。
function mx32IsBossLike(m) {
  return !!(m && (m.boss || m.hero || m.type === "jianghu" || m.behavior === "human"));
}
function mx32AggroRadius(m) {
  var r = m ? (m.aggroRange || 0) : 0;
  if (r >= 9000) return r; // 劇情鎖定（演武／比武／世界頭目）不變
  if (r > 0) return r;
  return mx32IsBossLike(m) ? 240 : 150; // 江湖人平時唔索敵，開紅後用呢個做基準
}
function mx32DropRange(m) {
  var r = mx32AggroRadius(m);
  if (r >= 9000) return Infinity;
  return Math.max(r * 1.9, r + 260);
}
function mx32DropGrace(m) { return mx32IsBossLike(m) ? 3.5 : 2.5; }
function mx32RegenRate(m) { return mx32IsBossLike(m) ? 0.0025 : 0; }
function mx32TouchCombat(m, commit) {
  if (!m) return;
  m.mx32CommitT = Math.max(m.mx32CommitT || 0, commit || 4);
  m.mx32LostT = 0; m.mx32OocT = 0;
}
function mx32Deaggro(m) {
  if (!m || m.dead) return;
  m.aggro = false;
  m.mxReturn = true; // 行返出生點，唔回血（Boss／江湖人脫戰後先慢慢回）
  m.mx32LostT = 0; m.mx32CommitT = 0; m.mx32OocT = 0;
  m.dots = []; m.chargeState = 0; m.mxSwing = null; m.mxCast = null;
  m.tx = m.homeX; m.ty = m.homeY; m.wait = 0;
  if (typeof target !== "undefined" && target === m && !manualTarget) clearTarget();
  addFloater(m.x, m.y - 110, "脫戰回位", "#cfc4ae", 17);
}
function mx32ResetMonster(m) {
  // 轉換地圖先重置：回滿血、返出生點、清仇恨；已死嘅唔復活（重生計時照舊）
  if (!m || m.dead || m.arena || m.duelist) return;
  m.hp = m.maxHp; m.x = m.homeX; m.y = m.homeY; m.tx = m.homeX; m.ty = m.homeY;
  m.aggro = false; m.mxReturn = false; m.dots = []; m.stun = 0; m.slow = 0;
  m.chargeState = 0; m.mxSwing = null; m.mxCast = null;
  m.mx32CommitT = 0; m.mx32LostT = 0; m.mx32OocT = 0;
}
function mx32ResetZone(list) { (list || []).forEach(mx32ResetMonster); }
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
    aggroRange: mx31AggroScale(type, base, opts.aggroRange || base.aggroRange), speed: opts.speed || base.speed,
    trait: opts.trait || base.trait || null, elite: !!opts.elite,
    patrol: opts.patrol || null, guardX: opts.guardX, guardY: opts.guardY,
    skillPts: opts.skillPts || base.skill || 1,
    restore: opts.restore || 0, arena: !!opts.arena, stun: 0, slow: 0, dots: [],
    aggro: !!opts.aggro, dead: false, respawn: 0, atkCd: 0, flash: 0,
    mx32CommitT: opts.aggro ? 8 : 0, mx32LostT: 0, mx32OocT: 0,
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
  cluster: $("cluster"), talkBtn: $("talkBtn"), chatBox: $("chatBox"),
  toast: $("toast"), panel: $("panel"), pageBtn: $("pageBtn"), titleHint: $("titleHint"),
  fsBtn: $("fsBtn"), tracker: $("tracker"), targetFrame: $("targetFrame"),
  dialogue: $("dialogue"), createOverlay: $("createOverlay"), deleteOverlay: $("deleteOverlay"),
  importOverlay: $("importOverlay"), innOverlay: $("innOverlay"),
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
  if (!char && screen === "game") { screen = "title"; titlePhase = "menu"; setTitleGate(false); innOpen = true; layout(); }
  renderTitle();
  updateSaveStatus();
}
function persist(force) {
  // 冷開機存檔載入失敗：未匯入／創角之前唔准寫入，保住原存檔唔俾空角色蓋走
  if (saveLoadFailed && !force) return false;
  if (force) saveLoadFailed = false;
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
      if (stored && stored.char && !char) {
        // fx3-177 空槽唔准覆蓋有角色嘅槽（跨分頁／切槽競態保底）
        try { adoptStoredSave(stored); } catch (eAdopt2) { saveLoadFailed = true; }
        lastSave = Date.now();
        return false;
      }
      if (stored &&
          (stored.savedAt > lastKnownSavedAt + 500 || (Number(stored.rev) || 0) > lastKnownRev)) {
        try {
          adoptStoredSave(stored);
        } catch (eAdopt) {
          // 較新嗰份存檔讀唔到：唔准照寫蓋走佢，停寫等玩家匯入存檔碼
          saveLoadFailed = true;
          lastSave = Date.now();
          return false;
        }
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
  var payload = JSON.stringify({ v: 6, rev: rev, char: char, settings: settings, savedAt: savedAt, slot: activeSlot });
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
    saveSharedSettings();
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
    var slots = [["槽" + activeSlot + "主存檔", LS_KEY], ["槽" + activeSlot + "備份一", LS_BAK_KEYS[0]], ["槽" + activeSlot + "備份二", LS_BAK_KEYS[1]], ["槽" + activeSlot + "備份三", LS_BAK_KEYS[2]]];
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
      " · 修訂 #" + lastKnownRev + " · 槽" + activeSlot + "主存檔＋三備份輪替，舊進度唔會覆寫新進度"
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
// fx3-118：訊息類別分色（水墨紙底上嘅文字標籤色）；更新公告唔入聊天
var MX_CHAT_CAT_COLORS = {
  "系統": "#9a6a00", "江湖": "#1d6f9f", "房間": "#1d7a3a", "組隊": "#1d7a3a",
  "戰鬥": "#b03a2e", "任務": "#7d4a9e", "懸賞": "#c05a10", "背包": "#6b5a2a",
  "存檔": "#6e6250", "隊伍": "#1d7a6e", "幫會": "#a03a6e", "私聊": "#c2185b",
  "演武": "#8a4a12", "招式": "#38618c", "熟練": "#38618c", "打造": "#795548",
  "陣法": "#1d7a6e", "真招": "#b03a2e"
};
function chatTagHtml(msg) {
  var m = /^\[([^\]]{1,6})\]\s*/.exec(msg);
  if (!m) return escapeHtml(msg);
  var color = MX_CHAT_CAT_COLORS[m[1]] || "#6e6250";
  return '<span class="mxChatTag" style="color:' + color + '">[' + escapeHtml(m[1]) + "]</span> " +
    escapeHtml(msg.slice(m[0].length));
}
function chatLineHtml(msg, fresh) {
  return '<div class="mxChatLine' + (fresh ? " mxChatFresh" : "") + '">' + chatTagHtml(msg) + "</div>";
}
// fx3-119：新訊息高亮維持時間（毫秒）；到期逐條淡返，連續訊息依次高亮、依次復原
var MX_CHAT_FRESH_MS = 4000, mxChatFreshTimer = 0;
function pushChat(msg) {
  // fx3-118：版本更新公告只喺更新詳情／設定頁出現，唔入聊天介面（源頭亦已分流）
  if (/^\[(江湖|系統|更新)\]\s*(新一輪|本輪深化|更新公告)/.test(msg)) return;
  chatLog.push(msg);
  chatLogAt.push(Date.now());
  if (chatLog.length > 40) { chatLog.shift(); chatLogAt.shift(); }
  renderChat();
}
function renderChat() {
  // fx3-119：記錄框完整常駐左上（狀態 HUD 下方），上面舊訊息、下面新訊息；
  // 冇標題／圖例行，分類標籤併入每條訊息行首 [江湖]／[系統] 分色顯示。
  // 預設高透明，啱啱到嘅訊息逐條不透明高亮，MX_CHAT_FRESH_MS 後各自淡返。
  var now = Date.now();
  var start = Math.max(0, chatLog.length - 8);
  var html = "";
  var nextExpiry = 0;
  for (var i = start; i < chatLog.length; i++) {
    var age = now - (chatLogAt[i] || 0);
    var fresh = age < MX_CHAT_FRESH_MS;
    if (fresh) {
      var expiry = (chatLogAt[i] || 0) + MX_CHAT_FRESH_MS;
      if (!nextExpiry || expiry < nextExpiry) nextExpiry = expiry;
    }
    html += chatLineHtml(chatLog[i], fresh);
  }
  if (!html) html = '<div class="mxChatLine dim">[系統] 歡迎來到蘭州。</div>';
  els.chatBox.innerHTML = '<div class="mxChatLog">' + html + "</div>";
  var log = els.chatBox.querySelector(".mxChatLog");
  if (log) log.scrollTop = log.scrollHeight; // 最新喺底，永遠跟底（框唔摺疊、唔搶捲）
  clearTimeout(mxChatFreshTimer);
  if (nextExpiry) {
    mxChatFreshTimer = setTimeout(renderChat, Math.max(60, nextExpiry - now + 30));
  }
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
  else if (name === "skill") { beep(420, 0.16, "triangle", 0.05, 980); beep(840, 0.12, "sine", 0.035, 1400, 0.05); } // fx3-180 修出招靜音：程式上升揮擊聲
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
  if (els.innOverlay) els.innOverlay.classList.toggle("hidden", !land || !innOpen || screen !== "title");
  els.deathOverlay.classList.toggle("hidden", !land || !dead || screen !== "game");
  els.examResult.classList.toggle("hidden", !land || !(examState && examState.finished) || screen !== "game");
  if (!land && joy) endJoy();
  if (typeof drawJoy === "function") drawJoy(); // fx3-120 固定搖桿跟尺寸重畫
  if (typeof mx120ApplyLayout === "function") mx120ApplyLayout(); // 自訂位置鉗返入畫面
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
      e.target.closest("#panel, #dialogue, #craftOverlay, .overlay, #chatBox, #chatWrap, .mxChatQuick, #mxTeamPop, #mxTestPanel, #mxTestDock, .mxPopPanel")) return; // fx3-128 組隊彈窗手指捲動（大廳已退場）；fx3-158 測試面板漏咗白名單捲唔郁，連共用彈窗一齊放行防再漏
  if (document.body.classList.contains("mxLayEditing")) return; // fx3-120 編輯拖動唔好俾全域攔截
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
  if (e.key === NOTES_SEEN_KEY) { refreshNotesDot(); return; }
  if (e.key === LS_SETTINGS_KEY) {
    var shared = loadSharedSettings();
    if (shared) { settings = mergeSettings(shared); if (typeof applySettings === "function") applySettings(); }
    return;
  }
  if (e.key === LS_ACTIVE_SLOT_KEY) {
    var otherSlot = parseInt(e.newValue, 10);
    if (screen === "title" && otherSlot >= 1 && otherSlot <= 3 && otherSlot !== activeSlot)
      switchToSlot(otherSlot, { skipPersist: !char });
    return;
  }
  var isActiveKey = e.key === LS_KEY || LS_BAK_KEYS.indexOf(e.key) >= 0;
  var isOtherSlotKey = LS_SLOT_KEYS.some(function (k) {
    return e.key === k || slotBakKeys(LS_SLOT_KEYS.indexOf(k) + 1).indexOf(e.key) >= 0;
  });
  if (!isActiveKey) {
    if (isOtherSlotKey) renderTitle(); // 其他槽有變：只刷新客棧／選單，唔郁當前角色
    return;
  }
  var stored = parseSaveRaw(e.newValue);
  if (stored && (stored.savedAt > lastKnownSavedAt + 500 || (Number(stored.rev) || 0) > lastKnownRev)) {
    try {
      adoptStoredSave(stored);
    } catch (eAdopt) { saveLoadFailed = true; return; }
    showToast(char ? "已同步最新存檔（" + char.name + " Lv." + char.level + "）" : "已同步最新存檔狀態", 3600);
  }
});

// ---------- fullscreen (M1, proven on device via single file) ----------
var fsPending = false, fsTitleTried = false;
function isFullscreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
function isDisplayFullscreen() {
  // PWA display:fullscreen／iOS standalone 開啟已經全屏，唔使再撳、唔好重播；
  // Android standalone 未必真全屏，仍可撳入全屏，所以唔計入去。
  try {
    return !!((window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches) ||
      navigator.standalone);
  } catch (e) { return false; }
}
function isImmersiveTitle() { return isFullscreen() || isDisplayFullscreen(); }
function fsSupported() {
  var el = document.documentElement;
  return !!(el.requestFullscreen || el.webkitRequestFullscreen);
}
function updateFsBtn() {
  // batch3b-19：全屏鍵只喺未全屏時出現。PWA display:fullscreen／iOS standalone
  // 冇 document.fullscreenElement，舊版只睇 isFullscreen() 令全屏鍵喺 PWA 一直出現；
  // 而家跟 isImmersiveTitle()（真全屏或 PWA 全屏）隱藏，退出全屏先再出現。
  var fs = isImmersiveTitle();
  document.body.classList.toggle("fs", fs);
  if (typeof updateTitleFsHint === "function") updateTitleFsHint();
  els.fsBtn.classList.toggle("hidden", fs || panelOpen || createOpen || deleteOpen || importOpen || innOpen || !isLandscape() ||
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
function goFullscreen(silent) {
  if (isImmersiveTitle()) { lockLandscape(); updateFsBtn(); return Promise.resolve(true); }
  if (fsPending) return Promise.resolve(false);
  var el = document.documentElement, attempts = [];
  if (el.requestFullscreen) {
    attempts.push(function () { return el.requestFullscreen({ navigationUI: "hide" }); });
    attempts.push(function () { return el.requestFullscreen(); });
  }
  if (el.webkitRequestFullscreen) attempts.push(function () { return el.webkitRequestFullscreen(); });
  if (!attempts.length) { if (!silent) fsBlockedToast(); updateFsBtn(); return Promise.resolve(false); }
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
    fsPending = false; updateFsBtn(); if (!silent) fsBlockedToast(); return false;
  });
}
function onFullscreenChange() {
  // 入到全屏先正式由頭播（等緊全屏嗰次撳）；中途退出全屏，提示返嚟，
  // 再撳會重新全屏＋由頭播，唔會播到一半先入全屏。
  if (isImmersiveTitle() && typeof titleFsStartPending !== "undefined" &&
      (titleFsStartPending || (titleAwaitFs && titlePhase === "gate"))) {
    startTitleIntroFromHead();
  } else if (!isFullscreen() && typeof titlePhase !== "undefined" && titlePhase === "gate") {
    titleFsReplayed = false;
  }
  updateFsBtn(); layout();
}
document.addEventListener("fullscreenchange", onFullscreenChange);
document.addEventListener("webkitfullscreenchange", onFullscreenChange);
try {
  ["(display-mode: fullscreen)", "(display-mode: standalone)"].forEach(function (q) {
    var mq = window.matchMedia(q);
    if (mq && mq.addEventListener) mq.addEventListener("change", onFullscreenChange);
  });
} catch (e) {}
els.fsBtn.addEventListener("click", function () { goFullscreen(); });
els.title.addEventListener("pointerdown", function (e) {
  if (e.target && e.target.closest && e.target.closest("button")) return;
  if (els.title.classList.contains("gate")) { titleFsWatchTap(); return; }
  if (fsTitleTried || isImmersiveTitle()) return;
  fsTitleTried = true;
  goFullscreen();
});

// ---------- title / creation / delete ----------

// ===== fx3-180/beta13 客棧預載所在區＋風景圖載入畫面 =====
var mxZonePreJobs = {}; // zone|wt -> {zone,total,done,failed,promise}
function mxZoneAssetList(z, wt) {
  var seen = {}, list = [];
  function add(u) { if (u && !seen[u]) { seen[u] = 1; list.push(u); } }
  z = (typeof MAP_DEFS !== "undefined" && MAP_DEFS[z]) ? z : "city";
  var mapZones = ["city","wild","yumen","mingsha","taer","huaqing","zhengzhou","huanghe",
    "qinling","longmen","mogao","shaolin","kaifeng","taishan","baima","nandaihe"];
  if (mapZones.indexOf(z) >= 0) {
    if (z !== "zhengzhou") add("assets/map/map-" + z + "-ground.webp?v=2026.12.17-a2"); // 鄭州冇地面紋理圖
    add("assets/map/map-" + z + "-transition.webp?v=2026.12.17-a3");
  }
  try {
    var props = (typeof MX83_ZONE_PROPS !== "undefined" && MX83_ZONE_PROPS[z]) || [];
    props.forEach(function (pr) { add("assets/map/map-" + z + "-prop-" + pr[0] + ".webp?v=2026.12.17-a2"); });
  } catch (e) {}
  try {
    var def = MAP_DEFS[z], types = {};
    [def && def.spawns, def && def.nightSpawns].forEach(function (sp) {
      (sp || []).forEach(function (s) { if (s && s[0]) types[s[0]] = 1; });
    });
    if (z === "wild") ["small","big"].forEach(function (t) { types[t] = 1; });
    Object.keys(types).forEach(function (t) {
      if (t === "hero" || t === "jianghu") return;
      ["front","back","left","right"].forEach(function (d) {
        ["idle","walk1","walk2"].forEach(function (f) {
          add("assets/mob/mob-" + t + "-" + d + "-" + f + ".webp?v=2026.12.17-a2");
        });
      });
    });
  } catch (e) {}
  try {
    var walk = (typeof HERO_WALK !== "undefined" && HERO_WALK[wt]) || {};
    Object.keys(walk).forEach(function (k) { add(walk[k]); });
    if (typeof HERO_VARIANTS !== "undefined") add(HERO_VARIANTS[wt]);
  } catch (e) {}
  return list;
}
function mxPreloadZone(z, wt) {
  z = (typeof MAP_DEFS !== "undefined" && MAP_DEFS[z]) ? z : "city";
  var key = z + "|" + (wt || "");
  if (mxZonePreJobs[key]) return mxZonePreJobs[key];
  var list = mxZoneAssetList(z, wt);
  var job = { zone: z, total: list.length, done: 0, failed: 0, finished: false, promise: null };
  mxZonePreJobs[key] = job;
  job.promise = new Promise(function (resolve) {
    if (!list.length) { job.finished = true; resolve(job); return; }
    var idx = 0, active = 0;
    function step() {
      while (active < 6 && idx < list.length) {
        (function () {
        var url = list[idx++]; active++;
        var img = new Image();
        var settled = false;
        var fin = function (ok) {
          if (settled) return; settled = true; active--;
          job.done++; if (!ok) job.failed++;
          if (job.done >= job.total) { job.finished = true; resolve(job); }
          else step();
        };
        img.onload = function () {
          // 入返遊戲精靈快取，入區即用唔使再載
          try {
            if (typeof MX74_SPRITES !== "undefined" && url.indexOf("assets/map/") === 0 || url.indexOf("assets/mob/") === 0)
              MX74_SPRITES[url.replace(/\?v=.*$/, "")] = img;
          } catch (e) {}
          fin(true);
        };
        img.onerror = function () { fin(false); }; // 失敗照入，程式後備
        img.src = url;
        })();
      }
    }
    step();
  });
  return job;
}
function mxPreloadSlot(i) {
  var sm = slotSummary(i);
  if (!sm) return null;
  return mxPreloadZone(sm.zone, sm.wt);
}
function mxZoneLoadEl() {
  var el = document.getElementById("mxZoneLoad");
  if (el) return el;
  el = document.createElement("div");
  el.id = "mxZoneLoad"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
  el.style.cssText = "position:fixed;inset:0;z-index:80;display:none;background:#14100a;color:#f3e5c3;" +
    "font-family:inherit;overflow:hidden;transition:opacity .45s ease";
  el.innerHTML =
    '<img alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" />' +
    '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,8,5,.18),rgba(10,8,5,.05) 45%,rgba(10,8,5,.62))"></div>' +
    '<div class="mxZoneLoadName" style="position:absolute;left:0;right:0;bottom:calc(var(--u)*64px);text-align:center;' +
    'font-size:calc(var(--u)*30px);font-weight:900;letter-spacing:calc(var(--u)*6px);text-shadow:0 calc(var(--u)*2px) calc(var(--u)*10px rgba(0,0,0,.8)"></div>' +
    '<div style="position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--u)*34px);width:min(62%,calc(var(--u)*430px));text-align:center">' +
    '<div class="mxZoneLoadText" style="font-size:calc(var(--u)*12px);margin-bottom:calc(var(--u)*6px);text-shadow:0 1px 6px rgba(0,0,0,.9)"></div>' +
    '<div style="height:calc(var(--u)*7px);border-radius:calc(var(--u)*4px);background:rgba(243,229,195,.28);overflow:hidden">' +
    '<i class="mxZoneLoadFill" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#b03a2e,#d9a441);transition:width .25s ease"></i></div></div>';
  document.body.appendChild(el);
  return el;
}
// 風景圖全屏＋區名＋進度；最少顯示約1.1秒，載完淡入；逾時/失敗照入唔卡死
function mxEnterWithZoneLoad(z, wt, enterFn) {
  z = (typeof MAP_DEFS !== "undefined" && MAP_DEFS[z]) ? z : "city";
  var job = mxPreloadZone(z, wt);
  var el = mxZoneLoadEl();
  var zoneName = MAP_DEFS[z] ? MAP_DEFS[z].name : z;
  var img = el.querySelector("img");
  img.src = "assets/map/map-" + z + "-transition.webp?v=2026.12.17-a3";
  el.querySelector(".mxZoneLoadName").textContent = zoneName;
  var text = el.querySelector(".mxZoneLoadText"), fill = el.querySelector(".mxZoneLoadFill");
  el.style.display = "block"; el.style.opacity = "1";
  var started = Date.now(), entered = false;
  var tick = setInterval(paint, 120);
  function paint() {
    var pct = job.total ? Math.round(job.done / job.total * 100) : 100;
    fill.style.width = pct + "%";
    text.textContent = zoneName + "素材載入中 " + pct + "%（" + job.done + " / " + job.total + "）";
  }
  paint();
  function go() {
    if (entered) return; entered = true;
    clearInterval(tick);
    fill.style.width = "100%";
    text.textContent = zoneName + "素材載入中 100%";
    enterFn();
    requestAnimationFrame(function () {
      el.style.opacity = "0";
      setTimeout(function () { el.style.display = "none"; el.style.opacity = "1"; }, 480);
    });
  }
  var minWait = new Promise(function (r) { setTimeout(r, 1100); });
  var timeout = new Promise(function (r) { setTimeout(r, 12000); });
  Promise.race([Promise.all([job.promise, minWait]), timeout]).then(go, go);
  return job;
}

// ===== fx3-177/beta10 客棧三角色槽＋選單 =====
var NOTES_SEEN_KEY = (String(window.BUILD_VERSION || "").indexOf("beta") >= 0 ? "beta-" : "") + "mo-xiang-notes-seen";
function slotBakKeys(i) {
  var k = LS_SLOT_KEYS[i - 1];
  return [k + "-bak", k + "-bak2", k + "-bak3"];
}
function readSlotPayload(i) {
  var best = null;
  try {
    [LS_SLOT_KEYS[i - 1]].concat(slotBakKeys(i)).forEach(function (k) {
      var cand = parseSaveRaw(localStorage.getItem(k));
      if (cand && (!best || (Number(cand.rev) || 0) > (Number(best.rev) || 0) ||
          ((Number(cand.rev) || 0) === (Number(best.rev) || 0) && cand.savedAt > best.savedAt))) best = cand;
    });
  } catch (e) {}
  return best;
}
function slotWeaponOf(c) {
  var wt = (c && c.startWeapon) || "blade", gearName = "";
  try {
    var uid = c && c.equipped && c.equipped.weapon;
    var g = (c.gear || []).filter(function (x) { return x.uid === uid; })[0];
    if (g && GEAR_DEFS[g.def]) { wt = GEAR_DEFS[g.def].wtype || wt; gearName = GEAR_DEFS[g.def].name; }
  } catch (e) {}
  return { wt: wt, gearName: gearName };
}
function slotSummary(i) {
  if (i === activeSlot && typeof char !== "undefined" && char) {
    var w0 = slotWeaponOf(char);
    return { slot: i, name: char.name, level: char.level, zone: char.zone,
      robe: char.robe, hair: char.hair, wt: w0.wt, gearName: w0.gearName,
      savedAt: (typeof lastKnownSavedAt !== "undefined" ? lastKnownSavedAt : 0) };
  }
  var p = readSlotPayload(i);
  if (!p || !p.char || !p.char.name) return null;
  var c = p.char, w = slotWeaponOf(c);
  return { slot: i, name: c.name, level: Math.max(1, Math.floor(Number(c.level) || 1)),
    zone: c.zone, robe: Math.max(0, Math.min(ROBES.length - 1, Number(c.robe) || 0)),
    hair: Math.max(0, Math.min(HAIRS.length - 1, Number(c.hair) || 0)),
    wt: w.wt, gearName: w.gearName, savedAt: p.savedAt || 0 };
}
function firstEmptySlot() {
  for (var i = 1; i <= 3; i++) if (!slotSummary(i)) return i;
  return 0;
}
function slotTimeText(ts) {
  if (!ts) return "未存過";
  var d = new Date(ts);
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  return (d.getMonth() + 1) + "月" + d.getDate() + "日 " + pad(d.getHours()) + ":" + pad(d.getMinutes());
}
function refreshNotesDot() {
  var dot = document.getElementById("titleNotesDot");
  if (!dot) return;
  var seen = null;
  try { seen = localStorage.getItem(NOTES_SEEN_KEY); } catch (e) {}
  dot.classList.toggle("hidden", seen === window.BUILD_VERSION);
}
function renderImportSlotPickers() {
  [["importSlotRow", "title"], ["importSlotSettingsRow", "settings"]].forEach(function (pair) {
    var row = document.getElementById(pair[0]);
    if (!row) return;
    var cur = pair[1] === "title" ? importTargetSlot : settingsImportTargetSlot;
    if (!cur) {
      cur = pair[1] === "title" ? (firstEmptySlot() || activeSlot) : activeSlot;
      if (pair[1] === "title") importTargetSlot = cur; else settingsImportTargetSlot = cur;
    }
    row.innerHTML = [1, 2, 3].map(function (i) {
      var sm = slotSummary(i);
      return '<button type="button" class="mxSlotPick' + (i === cur ? " on" : "") +
        '" data-slot-pick="' + pair[1] + ":" + i + '" aria-pressed="' + String(i === cur) + '">槽' + i +
        "<br>" + (sm ? escapeHtml(sm.name) + " Lv." + sm.level : "空房") + "</button>";
    }).join("");
    Array.prototype.forEach.call(row.querySelectorAll("[data-slot-pick]"), function (btn) {
      btn.addEventListener("click", function () {
        var parts = btn.getAttribute("data-slot-pick").split(":");
        var slot = Number(parts[1]);
        if (parts[0] === "title") { importTargetSlot = slot; resetTitleImportArm(); titleImportWarn(""); }
        else { settingsImportTargetSlot = slot; resetSettingsImportArm(); }
        sfx("click");
        renderImportSlotPickers();
      });
    });
  });
}
function renderTitle() {
  var cont = $("continueBtn");
  if (cont) { cont.classList.remove("hidden"); cont.disabled = false; }
  refreshNotesDot();
  renderImportSlotPickers();
  if (typeof innOpen !== "undefined" && innOpen) renderInn();
}
function renderInn() {
  var box = $("innCards");
  if (!box) return;
  // fx3-178/beta11 無卡框；fx3-179/beta12 點選先高亮出掣，入客棧冇預選
  box.innerHTML = [1, 2, 3].map(function (i) {
    var sm = slotSummary(i);
    if (!sm) {
      var selE = i === innSelSlot;
      return '<div class="mxInnFigure' + (selE ? " selected" : "") +
        '" role="button" tabindex="0" data-inn-empty="' + i +
        '" aria-pressed="' + String(selE) + '" aria-label="槽' + i + '空房，點選空房">' +
        '<span class="mxInnSlotTag">槽' + i + '</span>' +
        '<div class="mxInnStage"><img class="mxInnSilhouette" src="' + HERO_BASE_SRC + '" alt="" /></div>' +
        '<div class="mxInnDetail"><div class="mxInnEmptyRoom">空房</div>' +
        '<div class="mxInnMeta">未有角色</div>' +
        (selE
          ? '<div class="mxInnActions"><button type="button" class="mxPopBtn primary mxInnNewBtn" data-inn-new="' + i + '">新建角色</button></div>'
          : '<div class="mxInnEnter">點選空房</div>') +
        '</div></div>';
    }
    var wtName = (WEAPON_TYPES[sm.wt] || {}).name || "刀";
    var zoneName = MAP_DEFS[sm.zone] ? MAP_DEFS[sm.zone].name : "蘭州城";
    var robeName = ROBES[sm.robe] ? ROBES[sm.robe].name : "";
    var cur = i === activeSlot, sel = i === innSelSlot;
    return '<div class="mxInnFigure' + (cur ? " active" : "") + (sel ? " selected" : "") +
      '" role="button" tabindex="0" data-inn-slot="' + i +
      '" aria-pressed="' + String(sel) + '" aria-label="槽' + i + " " +
      escapeHtml(sm.name) + " Lv." + sm.level + '，點選角色">' +
      '<span class="mxInnSlotTag">槽' + i + '</span>' +
      '<div class="mxInnStage"><img src="' + (HERO_VARIANTS[sm.wt] || HERO_BASE_SRC) + '" alt="" />' +
      '<canvas data-inn-cv="' + sm.wt + "|" + sm.robe + "|" + sm.hair + '"></canvas></div>' +
      '<div class="mxInnDetail"><div class="mxInnName">' +
      (cur ? '<span class="mxInnCurDot" aria-hidden="true"></span>' : "") +
      escapeHtml(sm.name) + " · Lv." + sm.level +
      (cur ? ' <span class="mxInnCur">當前</span>' : "") + '</div>' +
      '<div class="mxInnMeta">' + wtName + (sm.gearName ? " · " + escapeHtml(sm.gearName) : "") +
      (robeName ? " · " + robeName : "") + " · " + escapeHtml(zoneName) + '</div>' +
      '<div class="mxInnMeta">上次存檔 ' + slotTimeText(sm.savedAt) + '</div>' +
      (sel
        ? '<div class="mxInnActions">' +
          '<button type="button" class="mxPopBtn mxInnGoBtn" data-inn-go="' + i + '">繼續</button>' +
          '<button type="button" class="mxPopBtn mxInnDelBtn" data-inn-del="' + i +
          '" aria-label="刪除槽' + i + '角色">刪除</button></div>'
        : '<div class="mxInnEnter">點選角色</div>') +
      '</div></div>';
  }).join("");
  drawInnPortraits(0);
}
function drawInnPortraits(tries) {
  var cvs = document.querySelectorAll("[data-inn-cv]");
  var pending = false;
  Array.prototype.forEach.call(cvs, function (cv) {
    if (cv.dataset.done) return;
    var parts = cv.getAttribute("data-inn-cv").split("|");
    var wt = parts[0], robe = Number(parts[1]) || 0, hair = Number(parts[2]) || 0;
    var spr = null;
    try {
      if (typeof heroSpriteFrom === "function")
        spr = heroSpriteFrom("inn|" + wt + "|" + robe + "|" + hair,
          HERO_VARIANTS[wt] || HERO_BASE_SRC, ROBES[robe].robe, HAIRS[hair]);
    } catch (e) {}
    if (spr) {
      cv.width = spr.width; cv.height = spr.height;
      cv.getContext("2d").drawImage(spr, 0, 0);
      cv.dataset.done = "1";
      var img = cv.parentNode && cv.parentNode.querySelector("img");
      if (img) img.style.visibility = "hidden";
    } else pending = true;
  });
  if (pending && tries < 16 && typeof innOpen !== "undefined" && innOpen)
    setTimeout(function () { drawInnPortraits(tries + 1); }, 250);
}
function openInn() {
  if (typeof char !== "undefined" && char) persist();
  innSelSlot = 0; // 入客棧冇預選，點邊個先出邊個掣
  innOpen = true;
  renderInn();
  layout();
  try { mxPreloadSlot(activeSlot); } catch (e) {} // fx3-180 入客棧即預載當前槽所在區
}
function closeInn() {
  innOpen = false;
  layout();
  resumeTitleVideo();
}
function switchToSlot(i, opts) {
  opts = opts || {};
  i = Math.max(1, Math.min(3, Math.floor(Number(i) || 1)));
  if (i === activeSlot && !opts.forceReload) return true;
  if (!opts.skipPersist && typeof char !== "undefined" && char) persist();
  mxSetActiveSlotKeys(i);
  try { localStorage.setItem(LS_ACTIVE_SLOT_KEY, String(i)); } catch (e) {}
  var loadedSlot;
  try { loadedSlot = loadSave(); saveLoadFailed = false; }
  catch (e) {
    saveLoadFailed = true;
    loadedSlot = { char: null, settings: settings, savedAt: 0, rev: 0, fromBackup: false };
  }
  char = loadedSlot.char;
  settings = loadedSlot.settings;
  lastKnownSavedAt = loadedSlot.savedAt || 0;
  lastKnownRev = loadedSlot.rev || 0;
  saveRecoveredFromBackup = !!loadedSlot.fromBackup;
  zone = char && MAP_DEFS[char.zone] ? char.zone : "city";
  player.x = char ? char.x : SPAWN.x;
  player.y = char ? char.y : SPAWN.y;
  player.facing = char && char.facing ? char.facing : "up";
  examState = null; target = null; autoAtk = false; sitting = false; dead = false;
  monsters = monstersForZone(zone);
  if (char) unstuckPlayer();
  hudCache = ""; hudStaticCache = ""; hudAvatarCache = "";
  if (typeof applySettings === "function") applySettings();
  renderTitle();
  updateSaveStatus();
  return true;
}
function enterSlot(i) {
  var sm = slotSummary(i);
  if (!sm) { openCreate(i); return; }
  // fx3-180 先出所在區風景圖載入畫面，預載完（最少約1.1秒）淡入遊戲
  mxEnterWithZoneLoad(sm.zone, sm.wt, function () {
    switchToSlot(i);
    if (!char) { openCreate(i); return; }
    innOpen = false;
    enterGameFromTitle();
  });
}
function openDeleteSlot(i) {
  var sm = slotSummary(i);
  if (!sm) return;
  deleteTargetSlot = i;
  deleteOpen = true;
  $("deleteInfo").textContent = "槽" + i + " · " + sm.name + " · Lv." + sm.level + "，刪咗就冇得返轉頭。其他槽唔受影響。";
  $("deleteName").value = "";
  $("deleteWarn").classList.add("hidden");
  layout();
}
function deleteSlot(i) {
  if (innSelSlot === i) innSelSlot = 0;
  try {
    [LS_SLOT_KEYS[i - 1]].concat(slotBakKeys(i)).forEach(function (k) {
      localStorage.removeItem(k);
      localStorage.removeItem(k + "-pre-online");
    });
  } catch (e) {}
  if (i === activeSlot) {
    char = null;
    lastKnownSavedAt = 0; lastKnownRev = 0; saveRecoveredFromBackup = false;
    zone = "city"; player.x = SPAWN.x; player.y = SPAWN.y; player.facing = "up";
    examState = null; target = null; autoAtk = false; sitting = false; dead = false;
    monsters = monstersForZone(zone);
    saveSharedSettings();
  }
  renderTitle();
  if (innOpen) renderInn();
  updateSaveStatus();
}
function returnToInnFromGame() {
  if (typeof mxTest !== "undefined" && mxTest.active) {
    showToast("測試空間入面唔可以切換角色，先離開測試空間", 3200);
    return;
  }
  if (char) persist();
  if (window.__mxOnlineLeave) { try { window.__mxOnlineLeave(); } catch (e) {} }
  if (typeof setPanel === "function") setPanel(false);
  if (typeof closeDialogue === "function") closeDialogue();
  screen = "title";
  titlePhase = "menu";
  setTitleGate(false);
  innSelSlot = 0;
  innOpen = true;
  renderTitle();
  renderInn();
  layout();
  showTitleIdle();
}
// fx3-180/beta13 設定頁返回選單：存檔、斷世界層/隊伍、返主選單（輪播續播）
function returnToMenuFromGame() {
  if (typeof mxTest !== "undefined" && mxTest.active) {
    showToast("測試空間入面唔可以返回選單，先離開測試空間", 3200);
    return;
  }
  if (char) persist();
  if (window.__mxOnlineLeave) { try { window.__mxOnlineLeave(); } catch (e) {} }
  if (typeof setPanel === "function") setPanel(false);
  if (typeof closeDialogue === "function") closeDialogue();
  screen = "title";
  titlePhase = "menu";
  setTitleGate(false);
  innSelSlot = 0;
  innOpen = false;
  renderTitle();
  layout();
  showTitleIdle();
}

// ---------- 影片首頁（batch3b-10，batch3b-14 三段啟動）----------
// 首次／瀏覽器：直屏先提示橫放（rotate 層）→ 橫屏未全屏出「撳畫面全屏觀賞」
// 停喺封面唔播 → 撳畫面任何位置入全屏鎖橫屏，先由頭播開場 → 播完待機循環，
// 兩段都只顯示「進入遊戲」，撳入先出選單。PWA 已全屏橫屏直接播，唔重播。
// 全屏俾擋／唔支援就照播開場唔卡死；設定關動畫／減少動態直接去選單頁；
// 影片載入失敗 fallback 尾格圖，唔黑屏。
var TITLE_INTRO_SRC = "assets/title-opening-moran.mp4?v=2026.12.17-a3"; // fx3-90 開場，fx3-176 經快取儲存下載
var TITLE_IDLE_SRC = "assets/title-loop-7.mp4?v=2026.12.20-l1";
// fx3-176 入場流程：標題影片入快取儲存（Cache Storage），分到第一次定已下載。
// 主程式先下載執行（封面期間唔同開場片爭頻寬），橫屏全屏後先查快取：
// 有即播冇進度條；冇就 fetch 顯示進度入快取，「先入選單」常駐，
// 失敗重試一次、逾時 25 秒跌返靜態圖入選單唔卡死。
var TITLE_LOOPS = [1,2,3,4,5,6,7].map(function (n) {
  return "assets/title-loop-" + n + ".mp4?v=2026.12.20-l1";
});
var TITLE_MEDIA_CACHE = "moxiang-title-media-" +
  (String(window.BUILD_VERSION || "").indexOf("beta") >= 0 ? "beta" : "formal") + "-v1";
var titleMediaUrls = {};   // url -> blob objectURL
var titleMediaJobs = {};   // url -> Promise
var titleLoopIdx = -1, titleLoopNextUrl = "", titleLoopFails = 0;
var titleIntroDlToken = 0, titleAssetDlTimer = 0;
function titleMediaCacheKey(url) { return new URL(url, location.href).href; }
function fetchTitleMedia(url, onProgress, timeoutMs) {
  if (titleMediaUrls[url]) return Promise.resolve(titleMediaUrls[url]);
  if (titleMediaJobs[url]) return titleMediaJobs[url];
  var job = (async function () {
    var cache = null;
    try { if (window.caches) cache = await caches.open(TITLE_MEDIA_CACHE); } catch (e) {}
    if (cache) {
      try {
        var hit = await cache.match(titleMediaCacheKey(url));
        if (hit) {
          var hb = await hit.blob();
          if (hb && hb.size > 1024) {
            titleMediaUrls[url] = URL.createObjectURL(hb);
            return titleMediaUrls[url];
          }
        }
      } catch (e) {}
    }
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl && timeoutMs ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, timeoutMs) : 0;
    try {
      var resp = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
      if (!resp || !resp.ok) throw new Error("http " + (resp && resp.status));
      var total = parseInt(resp.headers.get("content-length") || "0", 10) || 0;
      var blob;
      if (resp.body && resp.body.getReader) {
        var reader = resp.body.getReader(), chunks = [], loaded = 0;
        for (;;) {
          var part = await reader.read();
          if (part.done) break;
          chunks.push(part.value); loaded += part.value.length;
          if (onProgress) onProgress(loaded, total);
        }
        blob = new Blob(chunks, { type: "video/mp4" });
      } else {
        blob = await resp.blob();
        if (onProgress) onProgress(blob.size, total || blob.size);
      }
      if (!blob || blob.size <= 1024) throw new Error("empty");
      if (cache) {
        try {
          await cache.put(titleMediaCacheKey(url),
            new Response(blob, { headers: { "Content-Type": "video/mp4" } }));
        } catch (e) {}
      }
      titleMediaUrls[url] = URL.createObjectURL(blob);
      return titleMediaUrls[url];
    } finally { if (timer) clearTimeout(timer); }
  })();
  titleMediaJobs[url] = job;
  job.catch(function () {}).then(function () {
    if (titleMediaJobs[url] === job) delete titleMediaJobs[url];
  });
  return job;
}
function showTitleDl(loaded, total) {
  var box = $("titleDl"), fill = $("titleDlFill"), text = $("titleDlText");
  if (!box) return;
  box.classList.remove("off");
  var pct = total > 0 ? Math.min(100, Math.round(loaded / total * 100)) : 0;
  if (fill) fill.style.width = pct + "%";
  if (text) text.textContent = "開場影片載入中 " + pct + "%（" +
    (loaded / 1048576).toFixed(1) + (total > 0 ? " / " + (total / 1048576).toFixed(1) : "") + " MB）";
}
function hideTitleDl() { var box = $("titleDl"); if (box) box.classList.add("off"); }
function startTitleAssetPreload() {
  // 開場播緊背景下載基本素材（現行約 3.4MB 嗰批），右下細字進度，
  // 撳進入唔攔、未載到程式後備。進度按已完成素材請求數估算。
  try {
    if (typeof mxMatPreloadEquipped === "function") mxMatPreloadEquipped();
  } catch (e) {}
  var el = $("titleAssetDl");
  if (!el || titleAssetDlTimer) return;
  var base = 0;
  try {
    base = performance.getEntriesByType("resource")
      .filter(function (r) { return r.name.indexOf("/assets/") >= 0; }).length;
  } catch (e) {}
  var started = Date.now();
  el.classList.remove("off");
  el.textContent = "江湖素材載入中…";
  titleAssetDlTimer = setInterval(function () {
    var done = 0;
    try {
      done = performance.getEntriesByType("resource")
        .filter(function (r) { return r.name.indexOf("/assets/") >= 0; }).length - base;
    } catch (e) {}
    var pct = Math.min(99, Math.round(done / 60 * 100));
    el.textContent = "江湖素材載入中 " + pct + "%";
    if (screen !== "title" || Date.now() - started > 20000) {
      clearInterval(titleAssetDlTimer); titleAssetDlTimer = 0;
      el.classList.add("off");
    }
  }, 600);
}
function titleCarouselPaused() {
  if (screen !== "title" || document.hidden) return true;
  var ids = ["createOverlay", "deleteOverlay", "importOverlay", "innOverlay", "panel", "updateNotesOverlay"];
  for (var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if (el && !el.classList.contains("hidden")) {
      var cs = getComputedStyle(el);
      if (cs.display !== "none" && cs.visibility !== "hidden" && el.getBoundingClientRect().width > 0) return true;
    }
  }
  return false;
}
setInterval(function () {
  // fx3-176 輪播暫停：開設定/創角/更新彈窗、入遊戲、切背景都停，返嚟續播
  if (titleVideoMode !== "idle" || titlePosterOnly) return;
  if (titleCarouselPaused()) pauseTitleVideos();
  else if (titleIdleActive && titleIdleActive.paused && !titleIdleSwapping) playTitleVideo(titleIdleActive);
}, 600);

var titleSoundOn = false, titleIdleActive = null, titleIdleSwapping = false;
var titlePhase = "pending"; // pending | gate | menu
var titleVideoMode = "none"; // none | intro | idle | poster
var titlePosterOnly = false, titleIdleFailed = false, titleIntroTimer = 0;
var titleAwaitFs = false;      // 橫屏未全屏：停封面等撳一下全屏，先正式播
var titleFsReplayed = false;   // 今輪已為全屏由頭播過，失敗重撳唔再重播
var titleFsStartPending = false, titleFsStartTimer = 0;
function titleIntroVideo() { return $("titleIntroVideo"); }
function titleIdleVideo() { return $("titleIdleVideo"); }
function titleIdleVideo2() { return $("titleIdleVideo2"); }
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
  var poster = bootImg ? bootImg.getAttribute("src") : "assets/title-poster-moran.webp?v=2026.12.17-a3";
  var img = $("titlePoster");
  if (img && !img.getAttribute("src") && poster) img.src = poster;
  [titleIntroVideo()].forEach(function (v) {
    if (v && !v.getAttribute("poster") && poster) v.setAttribute("poster", poster);
  });
})();
function setTitleGate(on) {
  els.title.classList.toggle("gate", on);
  els.title.classList.toggle("menu", !on);
  document.body.classList.toggle("mx-title-gate", on && screen === "title");
  updateTitleFsHint();
}
function updateTitleFsHint() {
  // fx3-177 全屏提示膠囊已收起；撳畫面入全屏流程照舊，唔再顯示提示
  var bootHint = $("mxBootFsHint");
  if (bootHint) bootHint.classList.remove("on");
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
  if (titleLoopIdx < 0) titleLoopIdx = Math.floor(Math.random() * TITLE_LOOPS.length);
  fetchTitleMedia(TITLE_LOOPS[titleLoopIdx]).catch(function () {});
}
var titlePlayRetries = 0;
function playTitleVideo(v) {
  if (!v) return;
  // fx3-90：開場片靜音自動播，用戶撳過畫面先開聲（設定音效關就保持靜音）
  v.muted = !(titleSoundOn && v === titleIntroVideo());
  v.defaultMuted = v.muted;
  try { v.playsInline = true; } catch (e) {}
  var p = null;
  try { p = v.play(); } catch (e) {}
  if (p && p.catch) p.catch(function () {
    // autoplay 俾擋（省電／瀏覽器政策）：尾格圖墊底，隔一陣自動再試，
    // 用戶撳畫面任何位置亦會即刻再試（見下面 pointerdown），唔使等撳入選單。
    if (screen === "title" && !titlePosterOnly && !titleAwaitFs && !titleFsStartPending) {
      setTitleLoad(v.readyState >= 2 ? "撳畫面播放動畫" : "影片背景載入中…", true);
    }
    if (titlePlayRetries < 6 && screen === "title" && !titlePosterOnly) {
      titlePlayRetries++;
      setTimeout(function () { resumeTitleVideo(); }, 900);
    }
  });
}
function pauseTitleVideos() {
  [titleIntroVideo(), titleIdleVideo(), titleIdleVideo2()].forEach(function (v) {
    if (v && !v.paused) { try { v.pause(); } catch (e) {} }
  });
}
function setTitlePosterSharp(on) {
  var img = $("titlePoster");
  if (img) img.classList.toggle("off", !on);
}
function showTitleIdle() {
  titleAwaitFs = false;
  hideTitleDl();
  var intro = titleIntroVideo(), idle = titleIdleVideo();
  if (titlePosterOnly || titleIdleFailed) {
    titleVideoMode = "poster";
    if (intro) intro.classList.remove("on");
    if (idle) idle.classList.remove("on");
    if (titleIdleVideo2()) titleIdleVideo2().classList.remove("on");
    pauseTitleVideos();
    setTitlePosterSharp(true);
    setTitleLoad(titleIdleFailed ? "影片載入失敗，顯示封面" : "", !!titleIdleFailed);
    return;
  }
  // fx3-177 主選單七片輪播保留：隨機一條開始順序播，只預載下一條；
  // 轉片經水墨暗底淡出淡入，任何一刻唔會兩片同時可見（唔再雙標題重影）。
  titleVideoMode = "idle";
  if (titleLoopIdx < 0) titleLoopIdx = Math.floor(Math.random() * TITLE_LOOPS.length);
  if (titleIdleActive && titleIdleActive.classList.contains("on")) {
    setTitlePosterSharp(false);
    if (titleIdleActive.paused && !titleIdleSwapping && !titleCarouselPaused())
      playTitleVideo(titleIdleActive);
    return;
  }
  var idx = titleLoopIdx;
  var introWasOn = !!(intro && intro.classList.contains("on"));
  if (intro) {
    intro.classList.remove("on");
    setTimeout(function () {
      if (titleVideoMode !== "intro" && !intro.paused) { try { intro.pause(); } catch (e) {} }
    }, 420);
  }
  setTitlePosterSharp(false);
  fetchTitleMedia(TITLE_LOOPS[idx]).then(function (url) {
    if (titleVideoMode !== "idle" || titleLoopIdx !== idx) return;
    titleLoopFails = 0;
    titleIdleActive = idle; titleIdleSwapping = false;
    if (titleIdleVideo2()) {
      titleIdleVideo2().classList.remove("on");
      if (!titleIdleVideo2().paused) { try { titleIdleVideo2().pause(); } catch (e) {} }
    }
    if (idle.dataset.mxLoop !== String(idx) || idle.getAttribute("src") !== url) {
      idle.dataset.mxLoop = String(idx);
      idle.src = url;
      try { idle.load(); } catch (e) {}
    }
    var show = function () {
      if (titleVideoMode !== "idle") return;
      idle.classList.add("on");
      setTitleLoad("", false);
      if (!titleCarouselPaused()) playTitleVideo(idle);
      preloadNextLoop();
    };
    // 開場片先淡走（暗底短暫），先淡入第一條 loop，唔疊標題
    if (introWasOn) setTimeout(show, 420); else show();
  }).catch(function () {
    titleLoopFails++;
    if (titleLoopFails >= TITLE_LOOPS.length) {
      titleIdleFailed = true; showTitleIdle(); return;
    }
    titleLoopIdx = (idx + 1) % TITLE_LOOPS.length;
    if (titleVideoMode === "idle") showTitleIdle();
  });
}

function preloadNextLoop() {
  var next = (titleLoopIdx + 1) % TITLE_LOOPS.length;
  fetchTitleMedia(TITLE_LOOPS[next]).then(function (url) {
    titleLoopNextUrl = url;
  }).catch(function () { titleLoopNextUrl = ""; });
}
function advanceTitleLoop(v) {
  if (titleVideoMode !== "idle" || titleIdleSwapping || v !== titleIdleActive) return;
  var idle = titleIdleVideo(), idle2 = titleIdleVideo2();
  var other = v === idle ? idle2 : idle;
  if (!other) return;
  var next = (titleLoopIdx + 1) % TITLE_LOOPS.length;
  titleIdleSwapping = true;
  fetchTitleMedia(TITLE_LOOPS[next]).then(function (url) {
    if (titleVideoMode !== "idle") { titleIdleSwapping = false; return; }
    // fx3-177 經暗底轉接：舊片先淡走，暗底短暫，先淡入新片；
    // 兩片 opacity 永遠唔同時 >0，唔會雙標題重影。
    v.classList.remove("on");
    setTimeout(function () {
      if (titleVideoMode !== "idle") { titleIdleSwapping = false; return; }
      titleLoopIdx = next;
      other.dataset.mxLoop = String(next);
      if (other.getAttribute("src") !== url) { other.src = url; try { other.load(); } catch (e) {} }
      try { other.currentTime = 0; } catch (e) {}
      v.classList.remove("on");
      if (!v.paused) { try { v.pause(); } catch (e) {} }
      titleIdleActive = other;
      other.classList.add("on");
      if (!titleCarouselPaused()) playTitleVideo(other);
      preloadNextLoop();
      setTimeout(function () {
        titleIdleSwapping = false;
        if (v !== titleIdleActive && !v.paused) { try { v.pause(); } catch (e) {} }
      }, 420);
    }, 420);
  }).catch(function () {
    titleIdleSwapping = false;
    titleLoopFails++;
    if (titleLoopFails >= TITLE_LOOPS.length) { titleIdleFailed = true; showTitleIdle(); return; }
    titleLoopIdx = next;
    advanceTitleLoop(v);
  });
}

function resumeTitleVideo() {
  if (titlePosterOnly || screen !== "title" || els.title.classList.contains("hidden")) return;
  if (titleFsStartPending) { updateTitleFsHint(); return; }
  if (titleAwaitFs) {
    // 等撳全屏期間唔好偷播；但已入全屏又橫返屏（手動轉）就直接由頭播，唔好卡死。
    if (isImmersiveTitle() && isLandscape()) startTitleIntroFromHead();
    else updateTitleFsHint();
    return;
  }
  if (titleVideoMode === "intro") {
    var intro = titleIntroVideo();
    if (intro && intro.ended) enterTitleMenu(); else playTitleVideo(intro);
  } else if (titleVideoMode === "idle") {
    if (!titleIdleSwapping && !titleCarouselPaused())
      playTitleVideo(titleIdleActive || titleIdleVideo());
  }
}
function staggerTitleMenu() {
  var btns = els.title.querySelectorAll("#titleBtns .titleBtn:not(.hidden), #titleSmallBtns .titleSmallBtn:not(.hidden)");
  btns.forEach(function (b, i) { b.style.animationDelay = (i * 0.07) + "s"; });
}
function startTitleIntroFromHead() {
  // 正式播開場：由頭播，播完轉待機循環，仍只顯示「進入遊戲」。
  if (titleFsStartTimer) { clearTimeout(titleFsStartTimer); titleFsStartTimer = 0; }
  titleFsStartPending = false;
  if (screen !== "title" || titlePhase !== "gate" || titlePosterOnly) return;
  if (!isLandscape()) { titleAwaitFs = true; updateTitleFsHint(); return; } // 轉返直屏：等橫返先提示全屏
  titleAwaitFs = false;
  titleFsReplayed = true;
  titlePlayRetries = 0;
  titleVideoMode = "intro";
  var intro = titleIntroVideo(), idle = titleIdleVideo();
  if (idle) { idle.classList.remove("on"); if (!idle.paused) { try { idle.pause(); } catch (e) {} } }
  if (titleIdleVideo2()) { titleIdleVideo2().classList.remove("on"); if (!titleIdleVideo2().paused) { try { titleIdleVideo2().pause(); } catch (e) {} } }
  // fx3-176 第3步：查快取，有即播；冇顯示進度下載入快取，
  // 「先入選單」常駐，失敗重試一次、逾時 25 秒跌返靜態圖入選單。
  var dlToken = ++titleIntroDlToken;
  var playIntro = function (url) {
    if (dlToken !== titleIntroDlToken || screen !== "title" || titlePhase !== "gate") return;
    hideTitleDl();
    if (intro && intro.getAttribute("src") !== url) {
      intro.src = url;
      try { intro.load(); } catch (e) {}
    }
    if (intro) {
      try { intro.currentTime = 0; } catch (e) {}
      setTitlePosterSharp(false);
      if (intro.readyState >= 3) intro.classList.add("on");
      playTitleVideo(intro);
    }
    startTitleAssetPreload(); // 第4步：播緊下載基本素材
    preloadTitleIdle();
  };
  var tryDl = function (attempt) {
    fetchTitleMedia(TITLE_INTRO_SRC, function (loaded, total) {
      if (dlToken === titleIntroDlToken && titlePhase === "gate") showTitleDl(loaded, total);
    }, 25000).then(playIntro).catch(function () {
      if (dlToken !== titleIntroDlToken || titlePhase !== "gate") return;
      if (attempt < 1) { tryDl(attempt + 1); return; }
      hideTitleDl();
      setTitleLoad("開場影片載入失敗，顯示封面", true);
      enterTitleMenu();
    });
  };
  if (titleMediaUrls[TITLE_INTRO_SRC]) playIntro(titleMediaUrls[TITLE_INTRO_SRC]);
  else {
    // 先查快取（命中唔出進度條），未命中先出進度下載
    var cacheChecked = false;
    if (window.caches) {
      caches.open(TITLE_MEDIA_CACHE).then(function (c) {
        return c.match(titleMediaCacheKey(TITLE_INTRO_SRC));
      }).then(function (hit) {
        cacheChecked = true;
        if (hit) tryDl(0); // fetchTitleMedia 會命中快取即返，唔出進度
        else { showTitleDl(0, 0); tryDl(0); }
      }).catch(function () { if (!cacheChecked) { showTitleDl(0, 0); tryDl(0); } });
    } else { showTitleDl(0, 0); tryDl(0); }
  }
  // 保底：開場片卡住／播唔完都轉待機循環，唔好停喺黑屏；真正播起會重計時。
  if (titleIntroTimer) clearTimeout(titleIntroTimer);
  titleIntroTimer = setTimeout(function () {
    if (titleVideoMode === "intro") enterTitleMenu();
  }, 25000);
  updateTitleFsHint();
  updateFsBtn();
}
function titleFsWatchTap() {
  // 橫屏開場期間撳畫面任何位置（進入遊戲掣除外）：即刻 requestFullscreen
  // ＋鎖橫屏，入到全屏先由頭正式播；全屏俾擋就照由頭播，唔卡喺封面。
  if (screen !== "title" || titlePhase !== "gate" || titlePosterOnly) return;
  if (titleFsStartPending) { updateTitleFsHint(); return; }
  if (isImmersiveTitle()) { // PWA 已全屏唔重播；等緊全屏嗰陣入到就由頭播
    if (titleAwaitFs) startTitleIntroFromHead(); else updateTitleFsHint();
    return;
  }
  window.__mxFsWatch = true;
  if (!titleAwaitFs && titleFsReplayed) {
    // 已為全屏由頭播過但入唔到全屏：再撳只重試全屏，唔好由頭播過。
    goFullscreen(true).then(updateTitleFsHint, updateTitleFsHint);
    lockLandscape();
    return;
  }
  titleFsStartPending = true;
  pauseTitleVideos();
  setTitleLoad("進入全屏中…", true);
  goFullscreen(true).then(function () {
    if (titleFsStartPending) startTitleIntroFromHead();
  }, function () {
    if (titleFsStartPending) startTitleIntroFromHead();
  });
  lockLandscape();
  // 全屏請求冇回音（瀏覽器擋／iframe）都唔好等：逾時照由頭播，提示保留可再撳。
  titleFsStartTimer = setTimeout(function () {
    if (titleFsStartPending) startTitleIntroFromHead();
  }, 1400);
}
function maybeStartTitleIntro() {
  if (screen !== "title") return;
  if (titlePhase !== "pending") { resumeTitleVideo(); return; }
  var reduce = false;
  try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  try { if (navigator.connection && navigator.connection.saveData) reduce = true; } catch (e) {} // fx3-176 慳流量靜態圖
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
  titleVideoMode = "intro";
  setTitleGate(true);
  if (isImmersiveTitle() || !fsSupported()) {
    // PWA 已全屏橫屏：直接正常啟動，開場由頭播，唔使撳、唔重播。
    // 瀏覽器唔支援全屏 API（iPhone Safari）：照播，唔好卡喺封面等唔到嘅全屏。
    startTitleIntroFromHead();
    return;
  }
  // 瀏覽器橫屏未全屏：停喺封面＋「撳畫面全屏觀賞」，等撳一下先正式播。
  // 開場片照背景預載，撳完入全屏即刻由頭播到。
  titleAwaitFs = true;
  titleFsReplayed = false;
  var intro = titleIntroVideo();
  if (intro) {
    intro.classList.remove("on");
    if (!intro.paused) { try { intro.pause(); } catch (e) {} }
    try { intro.currentTime = 0; } catch (e) {}
  }
  setTitleLoad("", false);
  updateTitleFsHint();
  updateFsBtn();
}
function enterTitleMenu() {
  titleIntroDlToken++;
  hideTitleDl();
  if (titlePhase === "menu") { resumeTitleVideo(); return; }
  titlePhase = "menu";
  titleAwaitFs = false;
  titleFsStartPending = false;
  if (titleFsStartTimer) { clearTimeout(titleFsStartTimer); titleFsStartTimer = 0; }
  if (titleIntroTimer) { clearTimeout(titleIntroTimer); titleIntroTimer = 0; }
  setTitleGate(false);
  renderTitle();
  staggerTitleMenu();
  showTitleIdle();
  updateFsBtn();
}
["pointerdown", "pointerenter", "focus"].forEach(function (ev) {
  $("titleEnterBtn").addEventListener(ev, preloadTitleIdle);
});
$("titleEnterBtn").addEventListener("click", function () {
  // 撳進入遊戲照舊入選單（唔重播開場）；順手用呢個手勢入全屏鎖橫屏。
  preloadTitleIdle();
  ensureAudio(); sfx("click");
  enterTitleMenu();
  if (!isImmersiveTitle()) { goFullscreen(true); lockLandscape(); }
});
(function bindTitleVideos() {
  var intro = titleIntroVideo(), idle = titleIdleVideo(), idle2 = titleIdleVideo2();
  function retryOnce(v, mode, onFail) {
    // 載入出錯先用修正 MIME 嘅來源重載一次，仲失敗先跌返尾格圖
    if (v && !v.dataset.mxRetried) {
      v.dataset.mxRetried = "1";
      var src = normalizeTitleSrc(v.getAttribute("src") || "");
      if (src) {
        v.removeAttribute("src");
        v.src = src;
        try { v.load(); } catch (e) {}
        if (titleVideoMode === mode && !titleAwaitFs && !titleFsStartPending) playTitleVideo(v);
        return;
      }
    }
    onFail();
  }
  [intro, idle, idle2].forEach(function (v) {
    if (!v) return;
    var mode = v === intro ? "intro" : "idle";
    v.addEventListener("playing", function () {
      if (titleVideoMode !== mode) return;
      // fx3-177 轉片淡出中嘅舊 loop 唔准俾 playing 事件加返 .on，否則雙標題重影
      if (mode === "idle" && (titleIdleSwapping || v !== titleIdleActive)) return;
      v.classList.add("on"); // 載到同真正播起先由 poster 淡入
      setTitleLoad("", false);
      updateTitleFsHint();
    });
    v.addEventListener("waiting", function () {
      if (titleAwaitFs || titleFsStartPending) return; // 等全屏期間唔好彈載入提示遮住全屏提示
      if (titleVideoMode === mode && !v.classList.contains("on")) {
        setTitleLoad(mode === "idle" ? "待機畫面載入中…" : "影片背景載入中…", true);
      }
    });
    v.addEventListener("stalled", function () {
      if (titleAwaitFs || titleFsStartPending) return;
      if (titleVideoMode === mode && !v.classList.contains("on")) {
        setTitleLoad("影片載入較耐，封面可先進入…", true);
      }
    });
  });
  if (intro) {
    intro.addEventListener("ended", function () {
      if (titleVideoMode === "intro") {
        titleFsReplayed = false;
        enterTitleMenu(); // fx3-177 開場播完自動入選單，選單七片輪播做背景
        updateTitleFsHint();
      }
    });
    intro.addEventListener("playing", function () {
      titlePlayRetries = 0;
      // 保底計時由真正播起先計，遲起播唔會播到一半俾切走
      if (titleIntroTimer) clearTimeout(titleIntroTimer);
      var remain = (isFinite(intro.duration) ? intro.duration - intro.currentTime : 12) + 2.5;
      titleIntroTimer = setTimeout(function () {
        if (titleVideoMode === "intro") enterTitleMenu();
      }, Math.max(3000, remain * 1000));
    });
    intro.addEventListener("canplay", function () {
      if (titleVideoMode === "intro" && intro.paused && !intro.ended &&
          !titleAwaitFs && !titleFsStartPending) playTitleVideo(intro);
    });
    intro.addEventListener("error", function () {
      intro.classList.remove("on");
      if (titleVideoMode === "intro") {
        if (!titleAwaitFs) setTitleLoad("開場影片載入失敗，顯示封面", true);
        try {
          if (window.caches) caches.open(TITLE_MEDIA_CACHE).then(function (c) {
            c.delete(titleMediaCacheKey(TITLE_INTRO_SRC));
          });
        } catch (e) {}
        delete titleMediaUrls[TITLE_INTRO_SRC];
        if (!titleAwaitFs) enterTitleMenu();
      }
    });
  }
  [idle, idle2].forEach(function (v) {
    if (!v) return;
    v.addEventListener("canplay", function () {
      if (titleVideoMode === "idle" && v === (titleIdleActive || idle) && v.paused) playTitleVideo(v);
    });
    v.addEventListener("timeupdate", function () {
      // fx3-177 輪播接位：尾段經暗底淡出淡入，唔雙片同時可見
      if (titleVideoMode !== "idle" || titleIdleSwapping || v !== titleIdleActive) return;
      if (!isFinite(v.duration) || v.duration - v.currentTime > 0.55) return;
      advanceTitleLoop(v);
    });
    v.addEventListener("ended", function () {
      if (titleVideoMode === "idle" && v === titleIdleActive && !titleIdleSwapping) advanceTitleLoop(v);
    });
    v.addEventListener("error", function () {
      if (v === titleIdleActive && titleVideoMode === "idle") {
        titleLoopFails++;
        if (titleLoopFails >= TITLE_LOOPS.length) {
          titleIdleFailed = true;
          setTitleLoad("影片載入失敗，顯示封面", true);
          showTitleIdle();
        } else {
          titleLoopIdx = (titleLoopIdx + 1) % TITLE_LOOPS.length;
          showTitleIdle();
        }
      }
    });
  });
  // 撳標題畫面任何位置（唔係掣）：全屏流程由上面 titleFsWatchTap 處理；
  // 呢度只喺已正式播緊時再試播（解除 autoplay 限制），唔跳過、唔入遊戲。
  els.title.addEventListener("pointerdown", function (e) {
    if (e.target && e.target.closest && e.target.closest("button")) return;
    titlePlayRetries = 0;
    // fx3-90 用戶手勢後開場片開聲（設定音效開先）
    if (typeof settings === "undefined" || !settings || settings.sound !== false) {
      titleSoundOn = true;
      var iv = titleIntroVideo();
      if (iv && titleVideoMode === "intro" && !iv.paused) iv.muted = false;
    }
    resumeTitleVideo();
  });
  var dlSkipBtn = $("titleDlSkip");
  if (dlSkipBtn) dlSkipBtn.addEventListener("click", function () {
    ensureAudio(); sfx("click");
    enterTitleMenu(); // fx3-176 先入選單，唔等開場片下載
  });
  var skipBtn = $("titleSkipBtn");
  if (skipBtn) skipBtn.addEventListener("click", function () {
    ensureAudio(); sfx("click");
    enterTitleMenu(); // 跳過開場直接入選單，唔阻進入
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
  recolorCreateHero();
}
// fx3-9 角色預覽換色：底圖衣袍藍色像素色相偏移去所揀袍色，頭髮深色像素染所揀髮色，
// 膚色/腰帶/靴唔郁。底圖未載入完就等 onload 再畫。
function hexRgb(hex) {
  var n = parseInt(hex.slice(1), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function recolorCreateHero() {
  var img = $("createHeroImg"), cv = $("createHeroCv");
  if (!img || !cv) return;
  if (!img.complete || !img.naturalWidth) { img.onload = recolorCreateHero; return; }
  var ctx = cv.getContext("2d");
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.drawImage(img, 0, 0, cv.width, cv.height);
  var robe = hexRgb(ROBES[selRobe].robe), hair = hexRgb(HAIRS[selHair]);
  var base = [49, 85, 110]; // 底圖袍色約江湖藍
  var id;
  try { id = ctx.getImageData(0, 0, cv.width, cv.height); } catch (e) { return; }
  var d = id.data;
  for (var i = 0; i < d.length; i += 4) {
    var r = d[i], g = d[i + 1], b = d[i + 2], a = d[i + 3];
    if (a < 20) continue;
    var y = (i / 4 / cv.width) | 0;
    if (b > r + 6 && b >= g && b > 45) { // 藍袍像素（灰藍 b-r 6–16，門檻 6 同 heroSpriteFrom 一致）：按明暗比例換色，保留陰影
      var k = Math.max(r, g, b) / 110;
      d[i] = Math.min(255, robe[0] * k); d[i + 1] = Math.min(255, robe[1] * k);
      d[i + 2] = Math.min(255, robe[2] * k);
    } else if (y < cv.height * 0.30 && r < 95 && g < 90 && b < 95 &&
        Math.abs(r - g) < 28 && Math.abs(g - b) < 28) { // 頭髮深色像素染色
      var k2 = Math.max(r, g, b) / 60;
      d[i] = Math.min(255, hair[0] * k2 + 12); d[i + 1] = Math.min(255, hair[1] * k2 + 10);
      d[i + 2] = Math.min(255, hair[2] * k2 + 8);
    }
  }
  ctx.putImageData(id, 0, 0);
}
var HERO_BASE_SRC = "assets/create-hero-male.webp?v=2026.12.17-a1";
var HERO_VARIANTS = { blade: "assets/create-hero-blade.webp?v=2026.12.17-a1", sword: "assets/create-hero-sword.webp?v=2026.12.17-a1", spear: "assets/create-hero-spear.webp?v=2026.12.17-a1", fist: "assets/create-hero-fist.webp?v=2026.12.17-a1", bow: "assets/create-hero-bow.webp?v=2026.12.17-a1", dart: "assets/create-hero-dart.webp?v=2026.12.17-a1" }; // 六把武器連握手生成版齊全
var SET_PORTRAITS = { bohai: "assets/hero-set-bohai.webp?v=2026.12.17-a1", taishan: "assets/hero-set-taishan.webp?v=2026.12.17-a1", longmen: "assets/hero-set-longmen.webp?v=2026.12.17-a1", kaifeng: "assets/hero-set-kaifeng.webp?v=2026.12.17-a1", river: "assets/hero-set-river.webp?v=2026.12.17-a1", qin: "assets/hero-set-qin.webp?v=2026.12.17-a1" }; // fx3-49 套裝造型人像（四件同套先顯示，混搭用武器人像）
var HERO_WALK = { blade: {"front-idle": "assets/hero-blade-front-idle.webp?v=2026.12.17-a1", "front-walk1": "assets/hero-blade-front-walk1.webp?v=2026.12.17-a1", "front-walk2": "assets/hero-blade-front-walk2.webp?v=2026.12.17-a1", "front-walk3": "assets/hero-blade-front-walk3.webp?v=2026.12.17-a1", "front-walk4": "assets/hero-blade-front-walk4.webp?v=2026.12.17-a1", "back-idle": "assets/hero-blade-back-idle.webp?v=2026.12.17-a1", "back-walk1": "assets/hero-blade-back-walk1.webp?v=2026.12.17-a1", "back-walk2": "assets/hero-blade-back-walk2.webp?v=2026.12.17-a1", "back-walk3": "assets/hero-blade-back-walk3.webp?v=2026.12.17-a1", "back-walk4": "assets/hero-blade-back-walk4.webp?v=2026.12.17-a1", "left-idle": "assets/hero-blade-left-idle.webp?v=2026.12.17-a1", "left-walk1": "assets/hero-blade-left-walk1.webp?v=2026.12.17-a1", "left-walk2": "assets/hero-blade-left-walk2.webp?v=2026.12.17-a1", "left-walk3": "assets/hero-blade-left-walk3.webp?v=2026.12.17-a1", "left-walk4": "assets/hero-blade-left-walk4.webp?v=2026.12.17-a1", "right-idle": "assets/hero-blade-right-idle.webp?v=2026.12.17-a1", "right-walk1": "assets/hero-blade-right-walk1.webp?v=2026.12.17-a1", "right-walk2": "assets/hero-blade-right-walk2.webp?v=2026.12.17-a1", "right-walk3": "assets/hero-blade-right-walk3.webp?v=2026.12.17-a1", "right-walk4": "assets/hero-blade-right-walk4.webp?v=2026.12.17-a1"}, sword: {"front-idle": "assets/hero-sword-front-idle.webp?v=2026.12.17-a1", "front-walk1": "assets/hero-sword-front-walk1.webp?v=2026.12.17-a1", "front-walk2": "assets/hero-sword-front-walk2.webp?v=2026.12.17-a1", "front-walk3": "assets/hero-sword-front-walk3.webp?v=2026.12.17-a1", "front-walk4": "assets/hero-sword-front-walk4.webp?v=2026.12.17-a1", "back-idle": "assets/hero-sword-back-idle.webp?v=2026.12.17-a1", "back-walk1": "assets/hero-sword-back-walk1.webp?v=2026.12.17-a1", "back-walk2": "assets/hero-sword-back-walk2.webp?v=2026.12.17-a1", "back-walk3": "assets/hero-sword-back-walk3.webp?v=2026.12.17-a1", "back-walk4": "assets/hero-sword-back-walk4.webp?v=2026.12.17-a1", "left-idle": "assets/hero-sword-left-idle.webp?v=2026.12.17-a1", "left-walk1": "assets/hero-sword-left-walk1.webp?v=2026.12.17-a1", "left-walk2": "assets/hero-sword-left-walk2.webp?v=2026.12.17-a1", "left-walk3": "assets/hero-sword-left-walk3.webp?v=2026.12.17-a1", "left-walk4": "assets/hero-sword-left-walk4.webp?v=2026.12.17-a1", "right-idle": "assets/hero-sword-right-idle.webp?v=2026.12.17-a1", "right-walk1": "assets/hero-sword-right-walk1.webp?v=2026.12.17-a1", "right-walk2": "assets/hero-sword-right-walk2.webp?v=2026.12.17-a1", "right-walk3": "assets/hero-sword-right-walk3.webp?v=2026.12.17-a1", "right-walk4": "assets/hero-sword-right-walk4.webp?v=2026.12.17-a1"}, spear: {"front-idle": "assets/hero-spear-front-idle.webp?v=2026.12.17-a1", "front-walk1": "assets/hero-spear-front-walk1.webp?v=2026.12.17-a1", "front-walk2": "assets/hero-spear-front-walk2.webp?v=2026.12.17-a1", "front-walk3": "assets/hero-spear-front-walk3.webp?v=2026.12.17-a1", "front-walk4": "assets/hero-spear-front-walk4.webp?v=2026.12.17-a1", "back-idle": "assets/hero-spear-back-idle.webp?v=2026.12.17-a1", "back-walk1": "assets/hero-spear-back-walk1.webp?v=2026.12.17-a1", "back-walk2": "assets/hero-spear-back-walk2.webp?v=2026.12.17-a1", "back-walk3": "assets/hero-spear-back-walk3.webp?v=2026.12.17-a1", "back-walk4": "assets/hero-spear-back-walk4.webp?v=2026.12.17-a1", "left-idle": "assets/hero-spear-left-idle.webp?v=2026.12.17-a1", "left-walk1": "assets/hero-spear-left-walk1.webp?v=2026.12.17-a1", "left-walk2": "assets/hero-spear-left-walk2.webp?v=2026.12.17-a1", "left-walk3": "assets/hero-spear-left-walk3.webp?v=2026.12.17-a1", "left-walk4": "assets/hero-spear-left-walk4.webp?v=2026.12.17-a1", "right-idle": "assets/hero-spear-right-idle.webp?v=2026.12.17-a1", "right-walk1": "assets/hero-spear-right-walk1.webp?v=2026.12.17-a1", "right-walk2": "assets/hero-spear-right-walk2.webp?v=2026.12.17-a1", "right-walk3": "assets/hero-spear-right-walk3.webp?v=2026.12.17-a1", "right-walk4": "assets/hero-spear-right-walk4.webp?v=2026.12.17-a1"}, fist: {"front-idle": "assets/hero-fist-front-idle.webp?v=2026.12.17-a1", "front-walk1": "assets/hero-fist-front-walk1.webp?v=2026.12.17-a1", "front-walk2": "assets/hero-fist-front-walk2.webp?v=2026.12.17-a1", "front-walk3": "assets/hero-fist-front-walk3.webp?v=2026.12.17-a1", "front-walk4": "assets/hero-fist-front-walk4.webp?v=2026.12.17-a1", "back-idle": "assets/hero-fist-back-idle.webp?v=2026.12.17-a1", "back-walk1": "assets/hero-fist-back-walk1.webp?v=2026.12.17-a1", "back-walk2": "assets/hero-fist-back-walk2.webp?v=2026.12.17-a1", "back-walk3": "assets/hero-fist-back-walk3.webp?v=2026.12.17-a1", "back-walk4": "assets/hero-fist-back-walk4.webp?v=2026.12.17-a1", "left-idle": "assets/hero-fist-left-idle.webp?v=2026.12.17-a1", "left-walk1": "assets/hero-fist-left-walk1.webp?v=2026.12.17-a1", "left-walk2": "assets/hero-fist-left-walk2.webp?v=2026.12.17-a1", "left-walk3": "assets/hero-fist-left-walk3.webp?v=2026.12.17-a1", "left-walk4": "assets/hero-fist-left-walk4.webp?v=2026.12.17-a1", "right-idle": "assets/hero-fist-right-idle.webp?v=2026.12.17-a1", "right-walk1": "assets/hero-fist-right-walk1.webp?v=2026.12.17-a1", "right-walk2": "assets/hero-fist-right-walk2.webp?v=2026.12.17-a1", "right-walk3": "assets/hero-fist-right-walk3.webp?v=2026.12.17-a1", "right-walk4": "assets/hero-fist-right-walk4.webp?v=2026.12.17-a1"}, bow: {"front-idle": "assets/hero-bow-front-idle.webp?v=2026.12.17-a1", "front-walk1": "assets/hero-bow-front-walk1.webp?v=2026.12.17-a1", "front-walk2": "assets/hero-bow-front-walk2.webp?v=2026.12.17-a1", "front-walk3": "assets/hero-bow-front-walk3.webp?v=2026.12.17-a1", "front-walk4": "assets/hero-bow-front-walk4.webp?v=2026.12.17-a1", "back-idle": "assets/hero-bow-back-idle.webp?v=2026.12.17-a1", "back-walk1": "assets/hero-bow-back-walk1.webp?v=2026.12.17-a1", "back-walk2": "assets/hero-bow-back-walk2.webp?v=2026.12.17-a1", "back-walk3": "assets/hero-bow-back-walk3.webp?v=2026.12.17-a1", "back-walk4": "assets/hero-bow-back-walk4.webp?v=2026.12.17-a1", "left-idle": "assets/hero-bow-left-idle.webp?v=2026.12.17-a1", "left-walk1": "assets/hero-bow-left-walk1.webp?v=2026.12.17-a1", "left-walk2": "assets/hero-bow-left-walk2.webp?v=2026.12.17-a1", "left-walk3": "assets/hero-bow-left-walk3.webp?v=2026.12.17-a1", "left-walk4": "assets/hero-bow-left-walk4.webp?v=2026.12.17-a1", "right-idle": "assets/hero-bow-right-idle.webp?v=2026.12.17-a1", "right-walk1": "assets/hero-bow-right-walk1.webp?v=2026.12.17-a1", "right-walk2": "assets/hero-bow-right-walk2.webp?v=2026.12.17-a1", "right-walk3": "assets/hero-bow-right-walk3.webp?v=2026.12.17-a1", "right-walk4": "assets/hero-bow-right-walk4.webp?v=2026.12.17-a1"}, dart: {"front-idle": "assets/hero-dart-front-idle.webp?v=2026.12.17-a1", "front-walk1": "assets/hero-dart-front-walk1.webp?v=2026.12.17-a1", "front-walk2": "assets/hero-dart-front-walk2.webp?v=2026.12.17-a1", "front-walk3": "assets/hero-dart-front-walk3.webp?v=2026.12.17-a1", "front-walk4": "assets/hero-dart-front-walk4.webp?v=2026.12.17-a1", "back-idle": "assets/hero-dart-back-idle.webp?v=2026.12.17-a1", "back-walk1": "assets/hero-dart-back-walk1.webp?v=2026.12.17-a1", "back-walk2": "assets/hero-dart-back-walk2.webp?v=2026.12.17-a1", "back-walk3": "assets/hero-dart-back-walk3.webp?v=2026.12.17-a1", "back-walk4": "assets/hero-dart-back-walk4.webp?v=2026.12.17-a1", "left-idle": "assets/hero-dart-left-idle.webp?v=2026.12.17-a1", "left-walk1": "assets/hero-dart-left-walk1.webp?v=2026.12.17-a1", "left-walk2": "assets/hero-dart-left-walk2.webp?v=2026.12.17-a1", "left-walk3": "assets/hero-dart-left-walk3.webp?v=2026.12.17-a1", "left-walk4": "assets/hero-dart-left-walk4.webp?v=2026.12.17-a1", "right-idle": "assets/hero-dart-right-idle.webp?v=2026.12.17-a1", "right-walk1": "assets/hero-dart-right-walk1.webp?v=2026.12.17-a1", "right-walk2": "assets/hero-dart-right-walk2.webp?v=2026.12.17-a1", "right-walk3": "assets/hero-dart-right-walk3.webp?v=2026.12.17-a1", "right-walk4": "assets/hero-dart-right-walk4.webp?v=2026.12.17-a1"} }; // fx3-21 六武器四方向行走
var GEAR_ICON = { armor_kaifeng: "assets/gear-armor_kaifeng.webp?v=2026.12.17-a1", blade_kaifeng: "assets/gear-blade_kaifeng.webp?v=2026.12.17-a1", bow_kaifeng: "assets/gear-bow_kaifeng.webp?v=2026.12.17-a1", dart_kaifeng: "assets/gear-dart_kaifeng.webp?v=2026.12.17-a1", fist_kaifeng: "assets/gear-fist_kaifeng.webp?v=2026.12.17-a1", head_kaifeng: "assets/gear-head_kaifeng.webp?v=2026.12.17-a1", shoes_kaifeng: "assets/gear-shoes_kaifeng.webp?v=2026.12.17-a1", spear_kaifeng: "assets/gear-spear_kaifeng.webp?v=2026.12.17-a1", trinket_kaifeng: "assets/gear-trinket_kaifeng.webp?v=2026.12.17-a1", sword_kaifeng: "assets/gear-sword_kaifeng.webp?v=2026.12.17-a1", armor_bohai: "assets/gear-armor_bohai.webp?v=2026.12.17-a1", blade_bohai: "assets/gear-blade_bohai.webp?v=2026.12.17-a1", bow_bohai: "assets/gear-bow_bohai.webp?v=2026.12.17-a1", dart_bohai: "assets/gear-dart_bohai.webp?v=2026.12.17-a1", fist_bohai: "assets/gear-fist_bohai.webp?v=2026.12.17-a1", head_bohai: "assets/gear-head_bohai.webp?v=2026.12.17-a1", shoes_bohai: "assets/gear-shoes_bohai.webp?v=2026.12.17-a1", spear_bohai: "assets/gear-spear_bohai.webp?v=2026.12.17-a1", sword_bohai: "assets/gear-sword_bohai.webp?v=2026.12.17-a1", trinket_bohai: "assets/gear-trinket_bohai.webp?v=2026.12.17-a1", armor_longmen: "assets/gear-armor_longmen.webp?v=2026.12.17-a1", armor_qin: "assets/gear-armor_qin.webp?v=2026.12.17-a1", armor_river: "assets/gear-armor_river.webp?v=2026.12.17-a1", armor_taishan: "assets/gear-armor_taishan.webp?v=2026.12.17-a1", blade_longmen: "assets/gear-blade_longmen.webp?v=2026.12.17-a1", blade_qin: "assets/gear-blade_qin.webp?v=2026.12.17-a1", blade_river: "assets/gear-blade_river.webp?v=2026.12.17-a1", blade_taishan: "assets/gear-blade_taishan.webp?v=2026.12.17-a1", bow_longmen: "assets/gear-bow_longmen.webp?v=2026.12.17-a1", bow_qin: "assets/gear-bow_qin.webp?v=2026.12.17-a1", bow_river: "assets/gear-bow_river.webp?v=2026.12.17-a1", bow_taishan: "assets/gear-bow_taishan.webp?v=2026.12.17-a1", dart_longmen: "assets/gear-dart_longmen.webp?v=2026.12.17-a1", dart_qin: "assets/gear-dart_qin.webp?v=2026.12.17-a1", dart_river: "assets/gear-dart_river.webp?v=2026.12.17-a1", dart_taishan: "assets/gear-dart_taishan.webp?v=2026.12.17-a1", fist_longmen: "assets/gear-fist_longmen.webp?v=2026.12.17-a1", fist_qin: "assets/gear-fist_qin.webp?v=2026.12.17-a1", fist_river: "assets/gear-fist_river.webp?v=2026.12.17-a1", fist_taishan: "assets/gear-fist_taishan.webp?v=2026.12.17-a1", head_cloth: "assets/gear-head_cloth.webp?v=2026.12.17-a1", head_douli: "assets/gear-head_douli.webp?v=2026.12.17-a1", head_jadezan: "assets/gear-head_jadezan.webp?v=2026.12.17-a1", head_longmen: "assets/gear-head_longmen.webp?v=2026.12.17-a1", head_qin: "assets/gear-head_qin.webp?v=2026.12.17-a1", head_river: "assets/gear-head_river.webp?v=2026.12.17-a1", head_snow: "assets/gear-head_snow.webp?v=2026.12.17-a1", head_taishan: "assets/gear-head_taishan.webp?v=2026.12.17-a1", shoes_longmen: "assets/gear-shoes_longmen.webp?v=2026.12.17-a1", shoes_qin: "assets/gear-shoes_qin.webp?v=2026.12.17-a1", shoes_river: "assets/gear-shoes_river.webp?v=2026.12.17-a1", shoes_taishan: "assets/gear-shoes_taishan.webp?v=2026.12.17-a1", spear_longmen: "assets/gear-spear_longmen.webp?v=2026.12.17-a1", spear_qin: "assets/gear-spear_qin.webp?v=2026.12.17-a1", spear_river: "assets/gear-spear_river.webp?v=2026.12.17-a1", spear_taishan: "assets/gear-spear_taishan.webp?v=2026.12.17-a1", sword_longmen: "assets/gear-sword_longmen.webp?v=2026.12.17-a1", sword_qin: "assets/gear-sword_qin.webp?v=2026.12.17-a1", sword_river: "assets/gear-sword_river.webp?v=2026.12.17-a1", sword_taishan: "assets/gear-sword_taishan.webp?v=2026.12.17-a1", trinket_bell: "assets/gear-trinket_bell.webp?v=2026.12.17-a1", trinket_jade: "assets/gear-trinket_jade.webp?v=2026.12.17-a1", trinket_longmen: "assets/gear-trinket_longmen.webp?v=2026.12.17-a1", trinket_qin: "assets/gear-trinket_qin.webp?v=2026.12.17-a1", trinket_river: "assets/gear-trinket_river.webp?v=2026.12.17-a1", trinket_sachet: "assets/gear-trinket_sachet.webp?v=2026.12.17-a1", trinket_taishan: "assets/gear-trinket_taishan.webp?v=2026.12.17-a1", trinket_wood: "assets/gear-trinket_wood.webp?v=2026.12.17-a1", armor_sand: "assets/gear-armor_sand.webp?v=2026.12.17-a1", armor_silk: "assets/gear-armor_silk.webp?v=2026.12.17-a1", armor_snow: "assets/gear-armor_snow.webp?v=2026.12.17-a1", blade_gold: "assets/gear-blade_gold.webp?v=2026.12.17-a1", bow_basic: "assets/gear-bow_basic.webp?v=2026.12.17-a1", bow_eagle: "assets/gear-bow_eagle.webp?v=2026.12.17-a1", bow_horn: "assets/gear-bow_horn.webp?v=2026.12.17-a1", chain: "assets/gear-chain.webp?v=2026.12.17-a1", cloth: "assets/gear-cloth.webp?v=2026.12.17-a1", cloth_shoes: "assets/gear-cloth_shoes.webp?v=2026.12.17-a1", dart_basic: "assets/gear-dart_basic.webp?v=2026.12.17-a1", dart_soul: "assets/gear-dart_soul.webp?v=2026.12.17-a1", dart_steel: "assets/gear-dart_steel.webp?v=2026.12.17-a1", fist_cloth: "assets/gear-fist_cloth.webp?v=2026.12.17-a1", fist_gold: "assets/gear-fist_gold.webp?v=2026.12.17-a1", fist_iron: "assets/gear-fist_iron.webp?v=2026.12.17-a1", iron_sword: "assets/gear-iron_sword.webp?v=2026.12.17-a1", leather: "assets/gear-leather.webp?v=2026.12.17-a1", shoes_cloud: "assets/gear-shoes_cloud.webp?v=2026.12.17-a1", spear_dragon: "assets/gear-spear_dragon.webp?v=2026.12.17-a1", spear_iron: "assets/gear-spear_iron.webp?v=2026.12.17-a1", spear_steel: "assets/gear-spear_steel.webp?v=2026.12.17-a1", spear_wood: "assets/gear-spear_wood.webp?v=2026.12.17-a1", steel_sword: "assets/gear-steel_sword.webp?v=2026.12.17-a1", sword_iron: "assets/gear-sword_iron.webp?v=2026.12.17-a1", sword_jade: "assets/gear-sword_jade.webp?v=2026.12.17-a1", sword_steel: "assets/gear-sword_steel.webp?v=2026.12.17-a1", sword_wood: "assets/gear-sword_wood.webp?v=2026.12.17-a1", wind_shoes: "assets/gear-wind_shoes.webp?v=2026.12.17-a1", wood_sword: "assets/gear-wood_sword.webp?v=2026.12.17-a1" }; // fx3-41 裝備圖示 98 件全齊（開封/渤海/泰山/龍門/秦陵/黃河套＋基本30）
function gearDefId(def) { for (var k in GEAR_DEFS) if (GEAR_DEFS[k] === def) return k; return null; }
function gearIconHtml(defId, def) { var s = (typeof GEAR_ICON !== "undefined") ? GEAR_ICON[defId] : null; return s ? '<span class="mxGearWrap"><img class="mxGearImg" src="' + s + '" alt="" draggable="false"></span>' : mxIcon(mxGearIconName(def)); } // fx3-26 wrapper裁留白放大圖示
// fx3-23 武器圖揮動設定表：普攻用獨立武器圖揮動（先槍試點，其餘武器之後加）。
// ax/ay = 圖入面握柄錨點比例；axis = 圖入面武器軸向角（槍尖向右上約 -44°）；
// size = 畫布邊長（人物高96，槍長約其1.0倍）；arcFrom/arcTo = 相對攻擊方向揮動弧度。
var WEAPON_SWING = {
  spear: { ax: 0.30, ay: 0.70, axis: -0.77, size: 88, arcFrom: 0.65, arcTo: -0.55 }
};
var _weaponSwingImgs = {};
function weaponSwingSrc(wt) {
  if (!char || !WEAPON_SWING[wt] || typeof GEAR_ICON === "undefined") return null;
  var g = equippedGear(char, "weapon");
  return (g && GEAR_ICON[g.def]) || null;
}
function weaponSwingImg(wt) {
  var src = weaponSwingSrc(wt);
  if (!src) return null;
  var hit = _weaponSwingImgs[src];
  if (hit) return hit.ready ? hit.img : null;
  var entry = { ready: false, img: new Image() };
  _weaponSwingImgs[src] = entry;
  entry.img.onload = function () { entry.ready = true; };
  entry.img.src = src;
  return null;
}
function buildCreateWeapons() {
  var box = $("createWeapons");
  if (!box) return;
  box.innerHTML = "";
  WEAPON_ORDER.forEach(function (wt) {
    var w = WEAPON_TYPES[wt], sk = starterSkillDef(wt);
    var b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-pressed", String(wt === selWeapon));
    b.setAttribute("aria-label", "揀" + w.name);
    b.innerHTML = w.icon + "<small>" + w.name + " · " + sk.name + "</small>";
    b.addEventListener("click", function () {
      selWeapon = wt; buildCreateWeapons(); sfx("click");
    });
    box.appendChild(b);
  });
  var w2 = WEAPON_TYPES[selWeapon], sk2 = starterSkillDef(selWeapon);
  $("createWeaponInfo").innerHTML = "<b>" + w2.name + "</b> · " + w2.desc +
    "<br/>主線免費第一招：<b>《" + sk2.name + "》</b>" + sk2.desc;
  var heroImg = $("createHeroImg"), wantSrc = HERO_VARIANTS[selWeapon] || HERO_BASE_SRC;
  if (heroImg && heroImg.getAttribute("src") !== wantSrc) {
    heroImg.setAttribute("src", wantSrc);
    heroImg.onload = recolorCreateHero;
  }
  recolorCreateHero();
}
function openCreate(slot) {
  var target = slot || firstEmptySlot();
  if (!target) {
    showToast("三個角色槽已滿，先入客棧刪一個角色", 3600);
    openInn();
    return;
  }
  if (slotSummary(target)) {
    showToast("槽" + target + "已有角色，唔會覆蓋；揀空房新建", 3600);
    openInn();
    return;
  }
  pendingCreateSlot = target;
  try { mxPreloadZone("city", selWeapon); } catch (e) {}
  createOpen = true; createWarned = false;
  $("createWarn").classList.add("hidden");
  $("charName").value = "";
  var ct = document.querySelector(".createTitle");
  if (ct) ct.textContent = "創建角色 · 槽" + target;
  buildSwatches();
  buildCreateWeapons();
  layout();
}
function closeCreate() {
  createOpen = false;
  if (innOpen) renderInn();
  layout();
}
$("createCancel").addEventListener("click", closeCreate);
$("createConfirm").addEventListener("click", function () {
  var name = $("charName").value.trim();
  var warn = $("createWarn");
  if (name.length < 2 || name.length > 8) {
    warn.textContent = "角色名要 2–8 個字。";
    warn.classList.remove("hidden");
    return;
  }
  var target = pendingCreateSlot || firstEmptySlot();
  if (!target || slotSummary(target)) {
    warn.textContent = "呢個角色槽已有角色，唔會覆蓋。返客棧揀空房，或者先刪一個角色。";
    warn.classList.remove("hidden");
    return;
  }
  switchToSlot(target);
  char = newChar(name, selRobe, selHair, selWeapon);
  zone = "city"; examState = null; wildMonsters = null;
  zoneMonsters = {}; projectiles = []; skillCd = {}; buffs = {};
  player.x = SPAWN.x; player.y = SPAWN.y; player.facing = "up";
  monsters = monstersForZone("wild");
  target = null; autoAtk = false; sitting = false; dead = false;
  createOpen = false;
  innOpen = false;
  persist(true);
  renderTitle();
  // fx3-180 創角入蘭州城同樣先預載＋蘭州風景圖載入畫面
  mxEnterWithZoneLoad("city", selWeapon, function () { startGame(true); });
});
$("continueBtn").addEventListener("click", function () {
  ensureAudio(); sfx("click");
  openInn();
});
$("innBackBtn").addEventListener("click", function () {
  ensureAudio(); sfx("click");
  closeInn();
});
$("titleNotesBtn").addEventListener("click", function () {
  ensureAudio(); sfx("click");
  openUpdateNotes();
});
$("innOverlay").addEventListener("click", function (e) {
  var del = e.target.closest ? e.target.closest("[data-inn-del]") : null;
  if (del) { ensureAudio(); sfx("click"); openDeleteSlot(Number(del.getAttribute("data-inn-del"))); return; }
  var go = e.target.closest ? e.target.closest("[data-inn-go]") : null;
  if (go) { ensureAudio(); sfx("click"); enterSlot(Number(go.getAttribute("data-inn-go"))); return; }
  var nw = e.target.closest ? e.target.closest("[data-inn-new]") : null;
  if (nw) { ensureAudio(); sfx("click"); openCreate(Number(nw.getAttribute("data-inn-new"))); return; }
  // 點選角色／空房只高亮出掣，唔自動入遊戲
  var card = e.target.closest ? e.target.closest("[data-inn-slot],[data-inn-empty]") : null;
  if (card) {
    ensureAudio(); sfx("click");
    innSelSlot = Number(card.getAttribute("data-inn-slot") || card.getAttribute("data-inn-empty"));
  try { mxPreloadSlot(innSelSlot); } catch (e) {} // fx3-180 點選邊個預載邊個所在區
    try { mxPreloadSlot(innSelSlot); } catch (e) {} // fx3-180 點選邊個預載邊個所在區
    renderInn();
  }
});
$("innOverlay").addEventListener("keydown", function (e) {
  if (e.key !== "Enter" && e.key !== " ") return;
  if (e.target.closest && e.target.closest("button")) return; // 掣自己處理
  var card = e.target.closest ? e.target.closest("[data-inn-slot],[data-inn-empty]") : null;
  if (!card) return;
  e.preventDefault();
  innSelSlot = Number(card.getAttribute("data-inn-slot") || card.getAttribute("data-inn-empty"));
  try { mxPreloadSlot(innSelSlot); } catch (e) {} // fx3-180 點選邊個預載邊個所在區
  renderInn();
});
$("deleteCancel").addEventListener("click", function () { deleteOpen = false; layout(); });
$("deleteConfirm").addEventListener("click", function () {
  var i = deleteTargetSlot || activeSlot;
  var sm = slotSummary(i);
  if (!sm) { deleteOpen = false; layout(); return; }
  if ($("deleteName").value.trim() !== sm.name) {
    var warn = $("deleteWarn");
    warn.textContent = "角色名唔啱，刪唔到。";
    warn.classList.remove("hidden");
    return;
  }
  deleteSlot(i);
  deleteOpen = false;
  renderTitle();
  if (innOpen) renderInn();
  layout();
  showToast("槽" + i + "角色已刪除");
});


function startGame(isNew) {
  innOpen = false;
  pauseTitleVideos(); // 入遊戲停播輪播，返客棧／選單續播
  hideTitleDl();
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
    chatLog = []; chatLogAt = [];
    pushChat("[系統] 歡迎來到蘭州城，城內係安全區，唔可以動手。跟住上面主線膠囊行就得。");
    pushChat("[系統] 開局 50 文唔使急住買嘢：跟主線打 5 隻小呆呆，里正俾 300 文，仲免費送你所揀武器嘅第一招。之後銀兩嚟自主線、懸賞同打怪。");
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
var hudStaticCache = "", hudBuffCache = null, hudAvatarCache = "";
function renderHud() {
  if (!char) return;
  var d = derived(char);
  // fx3-105：血／護體／內力持續回復令舊 key 每 140ms 都變，成個 HUD＋技能掣
  // 全量重寫 DOM。分拆：數值條有變先寫條；靜態資料／技能掣有變先重寫。
  var barKey = [Math.ceil(char.hp), d.maxHp, Math.ceil(char.shield), d.maxSh,
    Math.ceil(char.mp), d.maxMp, char.exp, char.level].join("|");
  var key = [char.name, char.level, zone, char.silver, char.learnedWhirl, char.whirlLayer,
    char.furyManual, char.furyLayer, char.potions, char.potionsMp, sitting, char.points,
    currentWeaponType(char), char.robe, char.hair, char.pkMode, Math.ceil(buffs.jinzhong || 0), Math.ceil(buffs.tuna || 0),
    moonNight, isSafeHere(), char.m7 && char.m7.faction, char.m7 && char.m7.lightOn, Math.ceil(skillCd.god || 0), Math.ceil(buffs.wuhe || 0), typeof towerState !== "undefined" && towerState ? towerState.floor : 0,
    char.mp >= 0 ? Math.floor(char.mp / 10) : 0].join("|");
  var barsChanged = barKey !== hudCache;
  var staticChanged = key !== hudStaticCache;
  if (!barsChanged && !staticChanged) return;
  hudCache = barKey;
  if (barsChanged) {
    setBar("hp", char.hp, d.maxHp, "生命");
    setBar("sh", char.shield, d.maxSh, "護體");
    setBar("mp", char.mp, d.maxMp, "內力");
    $("expFill").style.width = Math.min(100, char.exp / expNeed(char.level) * 100) + "%";
  }
  if (!staticChanged) return;
  hudStaticCache = key;
  $("hudName").textContent = char.name;
  $("hudLv").textContent = "Lv." + char.level;
  $("hudZone").textContent = zoneDisplayName(zone);
  $("hudName").style.color = nameColor();
  $("minimapCap").textContent = MAP_DEFS[zone] ? MAP_DEFS[zone].name : zone;
  var bb = $("buffBar");
  if (bb) { var bh = buffBarHtml();
    if (bh !== hudBuffCache) { hudBuffCache = bh; bb.innerHTML = bh; bb.classList.toggle("hidden", !bh); } }
  document.documentElement.style.setProperty("--robeCol", ROBES[char.robe].robe);
  // fx3-27 HUD 頭像換新人物頭部裁切（front idle 上半），跟武器換圖
  var _av = $("avatar"), _avWt = currentWeaponType(char);
  if (_av && _avWt !== hudAvatarCache && typeof HERO_WALK !== "undefined" && HERO_WALK[_avWt]) {
    hudAvatarCache = _avWt;
    _av.classList.add("mxNewAvatar");
    _av.style.backgroundImage = "url(" + HERO_WALK[_avWt]["front-idle"] + ")";
  }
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

// ===== fx3-17 更新詳情＋離開太耐自動更新 =====
// 更新詳情用人話寫，唔講技術嘢；新版本加條目喺最前。
var UPDATE_NOTES = [
  { version: "2026.12.17-fx3-180", title: "客棧預載所在區＋版權聲明＋返回選單", items: [
    "客棧撳「繼續」先顯示角色所在區風景圖加區名同載入進度，入客棧同點選角色嗰陣已背景預載該區地圖、道具、怪物同人物素材，載完淡入遊戲，唔再入到先逐樣出。創角入蘭州城同樣顯示蘭州風景圖。",
    "正式版加入版權聲明：選單同設定頁細字、程式檔同 NOTICE 檔都有，寫明擁有人及獲授權協作者可以修改同發布。",
    "設定頁新增「返回選單」：存檔後返主選單，組隊中會先提示確認離隊。"
  ] },
  { version: "2026.12.17-fx3-179", title: "選單文字＋客棧點選先出掣", items: [
    "開場畫面「進入遊戲」掣改左下方，文字改「開啟遊戲」；主選單「繼續遊戲」改「進入江湖」，選單唔再顯示「新建角色」，創角去客棧空房。",
    "客棧改點選先出掣：入客棧唔直接顯示刪除掣，點選角色先高亮（腳下金圈、人物光暈），再顯示「繼續／刪除」，撳「繼續」先入遊戲；空房點選高亮後顯示「新建角色」。",
    "三角色槽存檔、輪播填滿、更新詳情紅點同匯入揀槽照舊；玩法、數值同連線冇改。"
  ] },
  { version: "2026.12.17-fx3-178", title: "選單影片填滿＋客棧人物企房內", items: [
    "開場片、主選單七條輪播片同海報改回填滿全屏顯示，唔再兩邊留模糊襯邊；轉片經水墨暗底淡出淡入、開場播完自動入選單照舊。",
    "客棧換返室內開房背景，取消角色卡框：三個人物直接企喺房內地面，名、等級、武器、地區同上次存檔時間顯示喺人物下方，字放大易讀；未創角色嘅空房顯示人物剪影加新建掣，刪除掣喺人物旁邊照舊要輸入角色名確認。",
    "三角色槽存檔、選單按鈕、更新詳情紅點同匯入揀槽照舊；玩法、數值同連線冇改。"
  ] },
  { version: "2026.12.17-fx3-177", title: "選單重排＋客棧三角色槽", items: [
    "開場影片播完自動入主選單，唔再停喺開場狀態重複播；入選單後七條江湖風景片照舊輪播做背景，轉片改經水墨暗底淡出淡入，唔再兩片同時顯示出雙標題重影。開場片同七條輪播片完整顯示唔裁標題，兩邊用水墨暗底襯邊。",
    "主選單收起操作說明、全屏提示同 PWA 狀態膠囊，只留下方中央「繼續遊戲／新建角色」兩個大掣、右下角細掣（更新詳情、匯入存檔碼、檢查更新、加到主畫面）同細字版本號。更新詳情唔再自動彈出，撳掣先開，有未睇新版掣上有紅點，睇過消失；強制更新收放入更新詳情窗入面。",
    "新增客棧三角色槽：撳「繼續遊戲」入客棧，三張角色卡橫排顯示人物、名、等級、武器、地區同上次存檔時間，撳卡入遊戲，空房可以新建，刪除喺卡角落要輸入角色名雙重確認。現有角色自動遷入第一槽，舊存檔 key 保留做回退唔會刪；三槽獨立存檔互唔干擾，設定三槽共用，匯入存檔碼可以揀入邊槽，匯出跟當前角色。遊戲內設定新增「返客棧切換角色」。",
    "玩法、數值、判定同連線協議冇改；測試空間跟當前角色照舊。"
  ] },
  { version: "2026.12.17-fx3-176", title: "入場流程優化＋主選單七片輪播", items: [
    "第一次入／清快取後，開場影片下載有進度條同百分比，唔想等可以撳「先入選單」；下載過之後第二次入即刻播，唔再等。開場播緊會背景下載基本素材，右下角細字顯示進度，撳進入遊戲唔會俾佢攔住。",
    "主選單背景改七條江湖風景片輪播，每次隨機一條開始、順序淡化切換；開設定、創角或者更新彈窗會暫停，入遊戲停播。減少動態或者慳流量模式用靜態封面。",
    "判定、數值、連線同存檔冇改，舊存檔照用。"
  ] },
  { version: "2026.12.17-fx3-175", title: "大套用：測試空間特效入正式玩法", items: [
    "測試空間試好嘅素材特效正式套用：普攻/連擊/抬手、怪物普攻、投射物火花、buff 環、星塵、天氣、狀態、打坐盤腿、鎖定同任務記號，設定「技能特效」可以切返程式版。",
    "死亡唔再彈窗：化墨倒地，浮字「你已倒下」加人物旁原地／安全區復活細掣；主動傳送（馬車）有出入漩渦；升級光柱更高更長，提示等光柱播完先出。普攻擊中圓圈移除，技能圈照舊。",
    "袍色換色修好：灰藍底袍全換你揀嘅顏色，行走、打坐、倒下一致，唔再殘留藍影。分層換裝仍喺測試空間試，正式判定、數值同存檔冇改，舊存檔照用。"
  ] },
  { version: "2026.12.17-fx3-174", title: "分層防具首批布衣沙行衣入測試空間", items: [
    "測試空間「分層換裝」套裝加布衣同沙行衣，同藍袍、華清套並列：刀槍弓四方向企／走／攻／坐各 108 格，跑動中一撳切換即收面板，唔停動作唔跳位；逐格檢視跟當前套裝定格抽查。",
    "染色五色只染防具連下襬，皮膚頭髮唔變色；自動輪換改四套循環（藍袍→華清套→布衣→沙行衣，每 2 秒）；頂欄細字顯示當前套裝。劍拳暗器未入分層，切過去照舊藍袍。",
    "入測試空間預載包埋三張新圖集，進度變 280 張。只喺測試空間試，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-173", title: "倒下復活人物圖＋主畫面直入測試空間", items: [
    "測試空間死亡流程換真人物圖：化墨播完人物倒地（六武器四方向，跟你武器同方向，袍色照換），浮動字「你已倒下」加人物旁原地／安全區復活細掣照舊；撳復活金焰頭段維持倒地、中段半跪撐起、尾段企返起身，期間無敵鎖操作，安全區復活傳送到埗先金焰半跪。面板「衝突審查」有人物圖開關返灰化佔位對照，半跪切入時點可以調。",
    "主畫面右上小地圖下方加「測試空間」細掣，撳即載素材入場，唔使再入設定頁搵；設定頁舊入口保留。入測試空間預載包埋 48 張倒下復活圖，進度變 277 張。",
    "只喺測試空間試，正式玩法死亡／復活流程、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-172", title: "升級光柱更高更長＋死亡唔彈窗入測試空間", items: [
    "真機回饋其餘測試通過，今輪只改兩項入測試空間試：升級光柱拉高約 1.75 倍、播約 1.9 秒，加上升金粒、地面擴散環同頂部光暈，一望知升級；面板「衝突審查」有高度同時長滑桿，關開關返舊版對照，升級提示照舊延遲到光柱播完先出。",
    "死亡流程改唔彈窗：化墨灰化後人物上方浮動字「你已倒下」停留，人物兩旁細掣「原地復活／安全區復活」，倒下期間唔郁得唔出得招；原地復活金焰淡入期間無敵，安全區復活先傳送去場地入口安全位再金焰。人物倒下同復活動作素材稍後製作，暫用灰化淡出。",
    "只喺測試空間試，正式玩法死亡／復活／升級流程、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-171", title: "分層換裝試點入測試空間", items: [
    "測試空間新增「分層換裝」分頁：華清套（絲甲、玉簪、踏雲靴）分層人物試點，刀槍弓四方向企／走／攻／坐共 108 格，跑動中一撳切藍袍／華清套、武器同防具染色，即收面板返場景睇，唔中斷動作唔跳位。",
    "染色只染華清絲甲，皮膚頭髮唔變色；有自動輪換（每 2 秒藍袍華清互切）同逐格檢視定格，快速驗 108 格；頂欄細字顯示當前套裝武器染色。劍拳暗器未入試點，切過去照舊藍袍。",
    "入測試空間預載包埋三張分層圖集，進度變 229 張。順手抹走劍右向抬手靴後一粒啡色雜點。只喺測試空間試，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-170", title: "打坐盤腿人物圖入測試空間", items: [
    "測試空間打坐換盤腿人物圖：六武器四方向共 24 張，盤腿結印、武器橫放身前，跟當前武器同方向，坐底對腳底起身唔跳位；袍色髮色照你揀嘅顏色，武器光暈同防具光邊照舊。",
    "面板「人物互動」分頁加「打坐盤腿人物圖」開關：開係盤腿圖加氣流環，關返 fx3-169 舊版企姿壓縮加氣流環對照，氣流環開關獨立。",
    "入測試空間預載清單自動包埋 24 張盤腿圖，進度變 226 張。只喺測試空間試，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-169", title: "人物互動三款入測試空間", items: [
    "測試空間新增「人物互動」分頁：打坐氣流環／被鎖定閃現／任務可交金感嘆號三款逐款開關試放，大小同循環時間可以調，關開關即返程式版對照。",
    "打坐接真打坐狀態，青綠氣流環腳底錨取代程式綠橢圓加上升粒子，人物企姿壓縮維持；被鎖定只喺新怪首次鎖定嗰吓紅準星閃現 0.6 秒，持續鎖定唔常駐唔重播；任務可交金感嘆號錨 NPC 頭頂取代程式記號，唔遮名牌，面板可以召假 NPC 試睇。",
    "入測試空間預載清單自動包埋新三張素材，進度變 202 張。只喺測試空間試，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-168", title: "人物一次性八款＋衝突審查流程入測試空間", items: [
    "測試空間新增「衝突審查」分頁：升級光柱／死亡化墨／復活金焰／傳送出入漩渦／聚氣完成青環／受擊白閃／真技會心爆發八款一次性素材，連素材衝突審查 16 項流程修改逐項開關試放，時間滑桿可以自己調。",
    "流程試點：主動傳送先淡出切圖再淡入（行路過邊界唔播）、死亡先化墨灰化先彈視窗留墨痕、復活金焰淡入期間無敵、升級提示延遲到光柱播完、聚氣完成陣法掣脈動同步、會心爆發只用真技會心、持久陣圖原地展開、室內停天氣、地面環半徑分級、星塵前搖先亮爆發降淡、箭雨程式線、群怪普攻上限遠怪降淡、開面板氣場降幀。全部係測試空間模擬，唔真切圖唔真死。",
    "入測試空間預載清單自動包埋新八張素材，進度變 199 張。只喺測試空間試，正式玩法傳送／死亡／升級流程、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-167", title: "人物持續狀態十款入測試空間", items: [
    "測試空間新增「人物狀態」分頁：護體／治療／中毒／燃燒／冰凍／暈眩／加速／攻升／防升／無敵十款持續狀態素材逐款開關試放，十六格循環，純視覺唔真加狀態效果。",
    "疊加規則：全身型（無敵＞護體＞燃燒＞中毒＞攻升＞防升）同一時間只顯示最重要一款，其餘降做腳下染色煙霧環加 HUD 圖示；局部型治療／冰凍／暈眩／加速照顯示。有狀態開住化境／極魔氣場自動降一半透明，燃燒係貼身細圈同氣場大火焰分得開。面板有四個組合預設一撳套用。",
    "入測試空間預載清單自動包埋新十張素材，進度變 191 張。只喺測試空間試，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-166", title: "測試空間取消三樣程式畫", items: [
    "規劃第一步入測試空間：出招前搖收縮光圈預設取消，淨留十字敵我記號同抬手動作；技能補充粒子（前搖吸入、命中補充批）預設取消，命中火花、真技粒子同拖尾保留，素材主體照播。",
    "水面波紋預設取消，面板有「試放水面波紋對照」畫一池水試俾你睇；三樣都可以喺面板逐項開返對照。",
    "只喺測試空間，正式玩法、前搖時間、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-165", title: "層數星塵／buff煙霧環／天氣紋理入測試空間", items: [
    "層數光環改款星塵環繞入測試空間：出招先出現、平時唔常駐，按武器染色，層數越高光點越密越亮、高層加拖尾；同化境／極魔火焰氣場常駐分工疊加。面板可以指定試放層數（1–10）或者撳試放掣純視覺睇兩秒。",
    "buff 常駐腳下環換煙霧環素材壓扁貼地、按主題染色、多個 buff 分圈分色，加上升光點素材；金鐘前後分層、HUD 倒數、尾段閃爍照舊。",
    "天氣雨／雪／花瓣紋理入測試空間：面板切換三款或者關閉，全屏平鋪。逐項可以開關對照程式版；只喺測試空間，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-164", title: "測試空間介面優化", items: [
    "測試空間畫面大掃除：導航／打怪、聊天框同輸入列、社交／選單／小地圖／在線人數、右下普攻技能掣區、陣法掣全部收起，狀態框只留生命／護體／內力三條，唔再遮木人同戰鬥；離開測試空間全部原樣還原，正式玩法介面冇改。",
    "FPS／控制面板／離開移去右上角；下方置中新增分類列——刀／劍／槍／拳／弓／暗器／內功／陣法／普攻／召喚十類，撳分類即刻展開全部技能圖示，撳招即刻試放（自動切武器、冷卻清零方便連試），陣法撳即試放、普攻撳武器即切換出招、召喚直接召真怪。控制面板照舊調參數。",
    "順手修 FPS 數字唔合理（開關面板會疊加計幀，顯示過千），而家係真實幀率；群體木人樁只顯示血條，名牌唔再互相重疊。只改測試空間，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-163", title: "測試空間真技閃光、地面衝擊波入駐", items: [
    "測試空間「投射物火花」分頁新增真技閃光同地面衝擊波素材：真技觸發嗰刻播素材閃光加壓扁貼地面擴散嘅衝擊波，取代程式全屏閃光同金紅雙環；「真・招式名」大字、震屏、判定、傷害同真技加成全部照舊，唔遮傷害數字同大字。",
    "面板可以逐款開關對照程式版（兩款齊開先完全取代，淨開一款疊住對照），大小倍率可以調，亦有「試放真技閃光衝擊波」掣純視覺觸發一次唔扣血；真打法開技能分頁「真技臨時解鎖」再放招一樣行素材版。層數光環維持程式版。",
    "入測試空間預載清單自動包埋新兩張素材，進度變 175 張。只喺測試空間試，正式玩法真技照舊程式版，判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-162", title: "測試空間投射物本體、命中火花入駐", items: [
    "測試空間新增「投射物火花」分頁：投射物本體換素材圖——弓箭矢、暗器技飛鏢（飛行自轉）、暗器內功連射針、內功氣勁同怪物遠程噴吐氣勁彈（怪物款染色），按飛行方向旋轉，取代程式線條；判定、速度同傷害冇改，暗器普攻即時命中照舊。面板逐款開關對照程式版，亦可以逐款試射睇方向。",
    "命中火花換素材：普通命中白灰細火花、會心金色大爆發、格擋藍色盾光紋（怪打你護盾吸收嗰陣出），取代程式命中環同粒子，快播約 0.2 秒最盛嗰格對準命中，唔遮傷害數字，群戰同時最多出 12 張唔會眼花爆幀。面板逐款試放，召喚噴吐怪同 Boss 試遠程同格擋。",
    "入測試空間預載清單自動包埋新七張素材，進度變 173 張。只喺測試空間試，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-161", title: "測試空間八陣持久齊套、預警紋理、召喚真怪", items: [
    "測試空間陣法持久陣圖同聚氣邊界八陣齊套：一字長蛇、四象、八卦、雁行、風后、火麟連地載、天罡，聚氣階段邊界素材取代程式虛線框（八卦八邊形、四象金菱形、雁行人字羽翼、風后青旋渦、火麟火焰環、長蛇青綠蛇環），持續陣期間持久陣圖地面常駐循環取代程式地面環，爆發陣試放後純視覺預覽；逐陣開關同試放邊界對照程式版，中心留空唔遮人物。",
    "敵人預警新紋理試點：形狀、鋸齒邊同填充進度照舊，輪廓即判定範圍；煞氣紋理裁剪入預警形狀入面，濃度跟倒數由淡到深，地面裂紋由疏到密，落招前閃爍，普通怪淡紅、Boss 深紅加金邊。面板可以試放普通直線同 Boss 紅圈預警，關開關即返程式版。",
    "測試空間可以直接召喚真怪試打：爪擊小呆呆、咬擊野狼、噴吐月牙白鷺、重擊沙蠍（衝鋒有直線預警），Boss 可以揀華清黃虎、刑天、渤海蛟王，大招預警照真打法出。真 AI 追打，試怪物普攻特效、預警同陣法實戰；擊殺冇經驗銀兩掉落、唔寫存檔，打死自動重生，可以一鍵清場；玩家可以開無敵，或者照食傷害但低血自動回滿，唔會真死出空間。",
    "入測試空間預載清單自動包埋新素材，進度變 166 張。以上全部只喺測試空間試，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-160", title: "測試空間地載／天罡持久陣圖＋聚氣邊界", items: [
    "測試空間陣法分頁新增地載同天罡嘅持久陣圖同聚氣邊界素材：聚氣階段邊界素材取代程式虛線框——地載方形流光邊、天罡紫紅細環，覆蓋成個聚氣圈範圍、壓扁貼地面；面板可以逐款試放邊界常駐預覽幾秒，關咗素材開關同一掣出程式虛線版對照。",
    "地載發動後持續期間，持久陣圖喺地面常駐循環取代程式地面環，倒數照舊；天罡係爆發陣冇持續時間，試放後持久陣圖純視覺常駐預覽幾秒（時間可以喺面板調，熄開關即停），唔改判定。中心留空唔遮人物，顏色去背實色唔會喺淺色地面洗淡。",
    "入測試空間預載清單自動包埋新四張素材，進度變 152 張。只喺測試空間試，正式玩法聚氣虛線同程式地面環照舊；判定、數值同存檔完全冇改。其餘六陣持久素材之後再入。"
  ] },
  { version: "2026.12.17-fx3-159", title: "入測試空間先載齊素材", items: [
    "入測試空間改成先下載全部測試素材、顯示進度，載齊先入場：技能特效、陣法、六武器普攻三段、怪物同 Boss 普攻、六武器四方向抬手、化境同極魔氣場共 148 張，進度畫面有進度條、百分比、已載張數同載緊邊類，唔再入到去切武器或者試放先慢慢載。",
    "載入期間可以取消，取消即刻返原地，位置同狀態冇郁過；有素材載入失敗會自動重試，仍然失敗會停喺進度畫面講明邊張，俾你揀重試或者取消入場，唔會唔齊都入去。第二次入測試空間素材已喺快取，進度會好快行完。",
    "只改測試空間入場流程，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-158", title: "測試空間控制面板捲得郁", items: [
    "修好測試空間控制面板手指滑唔郁：全域觸控攔截漏咗放行測試面板，內容超出面板底都捲唔到下面開關，而家補返，連共用彈窗一齊放行防再漏。",
    "面板改成標題同分頁列固定、內容區獨立捲動，捲到幾底都撳得返分頁同關閉；撳開關或者選項唔會跳返頂。滑桿直拖捲面板、橫拖調值，唔會打架。",
    "只修面板捲動，正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-157", title: "測試空間化境／極魔氣場入駐", items: [
    "測試空間新增「境界氣場」分頁：化境金色氣場、極魔紅黑魔氣十六格無縫循環纏身，取代程式雙環光點同腳下黃圈。後層全圖喺人物後、前層只裁腳邊下半截淡疊喺人物前，唔遮上半身同名牌，企喺野外有前後深度又唔似貼圖。",
    "跟境界自動揀款，亦可以喺面板預覽另一款對照（未行儀式都試得到）；大小同循環時間可以即時調，亮度照素材本身刻意弱，打怪出招唔搶技能特效。顏色喺淺色地面直接疊加會冇咗黑煙層次，所以改用透明底正常疊加保實色，載入失敗自動補返程式圓圈。",
    "氣場只喺測試空間入面試，正式玩法照舊程式圓圈；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-156", title: "測試空間六武器抬手三格入駐", items: [
    "測試空間新增「抬手動作」分頁：刀、劍、槍、拳、弓、暗器普攻同技能出招播抬手三格——起勢、出手、收勢，四方向全長武器，出手嗰格對準命中時刻同普攻特效最盛格（弓對放箭、暗器對擲出），收勢後接返行走圖；連擊三段共用同一組抬手，靠特效分段。人物中心同腳底對位，唔會跳位，袍色髮色跟你揀嘅色。",
    "面板有全體加逐武器開關對照冇抬手版（行走圖加程式武器揮動）；抬手播緊嗰陣程式揮動收起，唔會雙武器。套裝人像只喺裝備頁大圖，地圖本來係基本衫，所以抬手照播基本衫版，唔會突然換衫，武器光暈同防具光邊照舊。",
    "抬手只喺測試空間入面試，正式玩法照舊；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-155", title: "任務重排修復：舊存檔尾獎補足、華清自選唔卡死", items: [
    "進行中舊存檔交章補足全額：第五、六章尾獎分段派之後，舊版打到一半嘅玩家交章嗰陣會一次過補返未派嘅段，總額同舊全額一樣（第六章 150000 文、技能點 1200、經驗 120000），唔會縮水；已全通嘅唔會重派。",
    "華清自選三件：已經擁有嘅件數計入三件，揀少啲、其餘折現，擁有三件以上都領得齊清走；補領唔會自動換走你強化 +3 以上或者高階現裝。",
    "新功能解鎖提示：睇幾耐先撳「去試下」都開返啱嗰條引導；同 NPC 對話、開商店或者面板嗰陣唔會搶畫面，閂咗先彈。組隊引導改用真組隊狀態判定，受邀入隊都計完成，隊長一個人唔計。",
    "硬門檻唔可以經 NPC 對話繞過；章節鎖住期間任務標記同自動尋路唔會送你入高級區；未夠級支線唔再擋 NPC 本職（Lv.7–10 照學到金鐘）；三條新支線調查點移離 Boss 仇恨範圍。"
  ] },
  { version: "2026.12.17-fx3-154", title: "測試空間怪物普攻特效入駐、普攻命中圈移除", items: [
    "測試空間新增「怪普攻特效」分頁：普通怪爪擊、咬擊、遠程噴吐、重擊拍地，加 Boss 巨爪撕裂、拍地衝擊波、扇形吐息、遠程爆發共八款素材入駐，逐款有開關對照程式版，亦可以逐款即刻試放，播放時間、大小、亮度可以即時調校。播約四分一秒（Boss 略長），最盛嗰格對準命中，方向跟住目標轉；Boss 拍地同遠程爆發喺中心爆發唔旋轉。",
    "素材本身係中性白灰，程式按怪物五行染色，金木水火土各有色；面板可以揀五行試染色。普通怪氣勢約玩家普攻，Boss 略光但低過技能，唔搶技能氣勢；顏色喺淺色地面直接疊加會洗淡，改用透明底正常疊加保實色，載入失敗自動補返程式版。",
    "六武器連擊三段各用對應素材：第二段變化同亮、第三段略光氣勢遞增，唔再三段共用一張；第三段附加打擊（劍追加劍氣、弓第二支箭、暗器第二隻）唔再程式混搭，附加傷害照舊。",
    "測試空間入面普通攻擊命中圓圈已移除：玩家普攻同怪物普攻、素材版同程式版命中都唔再畫衝擊圓圈，淨返特效本身加傷害數字；技能命中圈照舊。怪普攻素材同命中圈移除只喺測試空間生效，正式玩法照舊，判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-153", title: "任務大重排：六類、硬門檻、拆細章", items: [
    "任務分六類：新手、新功能、主線、支線、懸賞、特殊，任務頁六分頁。原一二章變新手畢業；打造、招募、陣法、比武、開紅洗名、學內功、幫會、組隊邀請抽去新功能逐步引導，真用一次先完成，可跳過可重做。",
    "主線硬門檻：第三章 Lv.6、第五章拆三段（20／25／31）、第六章拆五段（34／38／44／48／52，化境儀式做少林段結尾）。未夠級章節灰掉，追蹤器主動建議刷怪、懸賞、演武、試煉塔、刷裝強化，夠級自動開；每段尾獎分段派，總額不變。第六章唔再 Lv.30 後門入。",
    "移除換武器任務：揀邊把武器一直用落去，老馬改俾補給講消息。第三章完成送華清珍寶套自選三件（交章銀兩改 3000），武器跟你而家嗰把，同階六武器都計套裝件，九套一齊修；舊存檔已過第三章可補領。",
    "支線新增六條填等級空檔（鳴沙、塔爾寺、華清、黃河、秦陵、龍門），全部標建議級同難度；只有三條送裝備：華清玉簪、鄭州華清香囊、南戴河渤海潮生甲。舊存檔進度自動對應新細章，唔會爛檔。"
  ] },
  { version: "2026.12.17-fx3-152", title: "測試空間六武器普攻特效素材入駐", items: [
    "測試空間新增「普攻特效」分頁：刀劍槍拳弓暗器六武器普通攻擊素材版入駐，逐武器開關對照程式普攻，武器即切即試，連擊二三段共用同一張。播約四分一秒起勢快、最盛嗰格對準命中、之後快速消散，連打唔疊眼花；旋轉跟攻擊方向、大小跟判定範圍。",
    "弓普攻只出離弦氣勁、箭照舊程式畫；暗器銀光跟住飛向目標。素材整體刻意弱過技能特效，唔搶技能氣勢；顏色喺淺色地面直接疊加會洗淡，所以改用透明底正常疊加保實色，載入失敗自動補返程式普攻。",
    "普攻素材只喺測試空間入面試，正式玩法普攻照舊；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-151", title: "特效開關同陣法判定修正", items: [
    "設定「顯示」嘅「技能特效」開關開機即刻有得揀，唔使撳其他開關先出現；低階機覺得窒可以即刻切返程式版。",
    "陣法判定改返即時生效：全隊同步撳成功嗰刻護體、閃避、傷害即刻套用，唔理素材版定程式版、陣圖載入完未；陣圖照舊喺地面展開，純視覺。房主同客人判定時刻一致，切程式版唔會快啲。",
    "聯機隊友出招素材跟返前搖節奏起播，最盛嗰格同傷害數字對齊，箭雨類唔再早爆。判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-150", title: "成套技能特效素材入正式玩法", items: [
    "四十招技能特效換上新素材版：刀劍槍拳弓暗器六武器全招加內功十招，施放時素材本身交代起勢同爆發，唔再有前奏圓圈同突進紅線；真技閃光減弱，層次清楚啲。隊友招式、醫者治療同聯機隊友出招都見到素材版。",
    "八陣發動有陣圖喺地面展開，覆蓋成個聚氣圈、壓扁貼地面唔遮人物，最盛嗰格先發動陣技；持續陣同金鐘、吐納、回春、厚土、五合等持續效果改新顯示：腳下主題色地面環加上升光點（金鐘仲有前後拆層罩住人），左邊有圖示倒數，舊文字膠囊收起。",
    "設定「顯示」新增「技能特效」開關，預設素材版；低階機覺得窒或者唔鍾意新版，可以切返程式版舊特效，持續效果顯示跟住切換。素材按需下載，唔會一次過載晒；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-149", title: "測試空間烏龍擺尾特效素材入駐", items: [
    "烏龍擺尾重做版素材入駐測試空間：墨灰龍尾配銀灰邊，尾鰭同鱗紋讀得出，向右扇形橫掃，連之前三十九招，技能特效素材四十招齊晒。逐招開關、播放時間、大小、亮度滑桿照舊即時調校，切槍即試。",
    "素材顏色喺淺色地面直接疊加會洗淡，所以同其他招一樣改用透明底正常疊加，保住龍尾鱗紋層次；素材版唔畫程式前奏圓圈，載入失敗自動補返程式特效，唔會成招隱形。",
    "素材只喺測試空間入面試，正式玩法照舊程式特效；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-148", title: "測試空間陣法八陣陣圖素材入駐", items: [
    "測試空間新增「陣法特效」分頁：一字長蛇、四象、八卦、雁行、天罡、地載、風后、火麟八陣陣圖素材入駐，逐陣有開關對照程式版，亦可以逐陣即刻試放，唔使等聚氣同隊友；播放時間、大小、縱向壓扁同亮度都可以即時調校。試放嗰陣先見到照舊嘅程式聚氣圈，陣圖喺地面展開、最盛嗰格先發動陣技，中心對準聚氣圈中心、大小啱啱覆蓋成個圈，縱向壓扁貼住地面，人物企喺陣圖上面唔會俾佢遮住。",
    "八陣陣圖顏色喺淺色地面直接疊加會洗淡，所以同技能素材一樣改用透明底正常疊加，青綠、金色、藍灰、紫紅、土黃、火橙陣紋都保得住實色；素材載入失敗會自動補返程式特效，唔會成陣冇咗。",
    "持續型四象、地載、雁行、風后發動之後唔會常駐播完整陣圖，改做主題色地面環圍住全隊範圍慢慢呼吸、少量光點上升，畫面左邊有陣法細圖示加倒數圈同秒數，就快完會閃；幾個持續效果一齊開會分圈分色，舊文字膠囊會收起唔重疊。逐陣關素材或者關「持續效果顯示」，即刻返程式版同舊膠囊對照。",
    "陣圖同新顯示只喺測試空間入面試，正式玩法聚氣、發動同程式特效照舊；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-147", title: "測試空間持續效果倒數排版修正", items: [
    "測試空間入面開住「持續效果顯示」嗰陣，舊嗰排金鐘、吐納、回春、厚土、五合文字膠囊會收起，唔再同新嘅圖示倒數兩套疊埋一齊；幫會嗰粒膠囊照舊顯示，關咗新顯示或者離開測試空間，舊嗰排即刻返嚟。",
    "圖示倒數由左邊直排改做狀態框同聊天框下面橫排換行，幾個持續效果一齊開會排做兩行，介面大小調到最大都唔會壓住搖桿或者凸出畫面底邊；自己拖過介面位置嘅，倒數排會跟返實際位置讓開。",
    "金鐘拆層、腳下分色環同上升粒子、就快完閃兩下全部照舊；正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-146", title: "測試空間內功十招特效素材入駐", items: [
    "測試空間技能特效試點再加內功十招：金鐘護體、吐納回元、紅蓮吐焰、雪燕歸巢、風雷破、回春訣、厚土護身、大漠孤煙、滄海潮生、五合歸元，連之前二十九招共三十九招，都可以逐招或者全體切換素材版／程式版，播放時間、大小、亮度滑桿照舊即時調校；內功唔限武器，入場全招已臨時解鎖即試。烏龍擺尾素材重做中，暫時照舊程式版。五合歸元用真技規格播耐啲，雪燕、風雷、滄海喺目標位置爆發，風雷道雷由上劈落。",
    "十招素材顏色喺淺色地面直接疊加會洗淡，所以同之前一樣改用透明底正常疊加，金鐘、紅蓮、滄海啲顏色都保得住實色；素材版照舊唔畫程式前奏圓圈同護體罩，載入失敗自動補返程式特效，唔會成招隱形。",
    "持續效果顯示新方案一齊試：金鐘、吐納、回春、厚土、五合施放嗰下播完整素材一次，之後常駐唔再播完整圖，改做腳下主題色橢圓環加少量上升粒子、透明度慢慢呼吸；金鐘罩前後拆層，後層成個鐘喺人物後面、前層下半截弧線喺人物前面淡啲，唔似一張圖貼喺身上。畫面左邊有技能細圖示加倒數圈同秒數，就快完會閃兩下；幾個持續效果一齊開，腳環會分圈分色。控制面板「持續效果顯示」可以開關對照舊顯示。",
    "素材同新顯示只喺測試空間入面試，正式玩法照舊程式特效；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-145", title: "測試空間落日弓素材播放修正", items: [
    "測試空間入面落日弓素材版之前頭四分一秒完全冇畫面，要等好耐先見箭影，而家提早起播：撳掣好快就見落日弓起勢，最盛嗰格啱啱對準放箭一刻，之後陪住雙箭飛向目標，成招完整播出。判定、傷害同冷卻完全冇改。",
    "漫天花雨同孔雀翎中心白光略強，預設亮度微降少少，羽紋同針芒銳利啲又唔過曝；亮度滑桿照舊可以再調。介面大小調到最大嗰陣，測試空間目標血條再上移少少，唔再掂到木人樁頭頂標籤。",
    "素材仍然只喺測試空間試，正式玩法照舊程式特效；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-144", title: "測試空間弓系暗器系十招特效素材入駐", items: [
    "測試空間技能特效試點再加十招：弓系穿雲箭、連珠箭、暴雨梨花、落日弓、羿射九日，同暗器系七月流火、銀鞍照影、破魂針、漫天花雨、孔雀翎，連之前十九招共二十九招，都可以逐招或者全體切換素材版／程式版，播放時間、大小、亮度滑桿照舊即時調校；切弓切暗器即試，唔使學識都放得出。烏龍擺尾素材重做中，暫時照舊程式版。",
    "十招素材顏色喺淺色地面直接疊加會洗淡，所以同劍系一樣改用透明底正常疊加，箭光、箭雨同鏢影都保得住實色；暗器五招預設放大少少補返邊距，箭雨對準落點範圍中心。素材版照舊唔畫程式前奏圓圈同線條，箭同鏢嘅程式畫面亦收起、由素材交代，但飛行判定同傷害照舊；載入失敗自動補返程式特效，唔會成招隱形；羿射九日同孔雀翎真技閃光照舊減弱。",
    "素材只喺測試空間入面試，正式玩法照舊程式特效；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-143", title: "測試空間彈窗同大介面排版修正", items: [
    "入咗測試空間之後，更新詳情唔會再遲一秒先彈出嚟蓋住畫面；嗰版詳情會記低已睇，離場唔會再彈，之後想睇返可以喺設定打開。",
    "介面大小調到最大嗰陣，測試空間頂部控制條、目標血條同陣法掣重新讓開位置，唔再遮住導航打怪掣、角色同江湖在線膠囊；平時預設大小同自己拖過嘅介面位置照舊唔受影響。",
    "真技素材版播放再順啲：冇調亮度嗰陣唔再逐格做多餘嘅影像處理，減弱咗嘅真技閃光亦唔再加貴價光暈，觀感照舊。判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-142", title: "測試空間槍系拳系九招特效素材入駐", items: [
    "測試空間技能特效試點再加九招：槍系橫掃千軍、風馳電掣、毒蛇出洞、回馬槍，同拳系野球亂舞、闖少林、羅漢推山、分筋錯骨、降龍十八掌，連刀劍十招共十九招，都可以逐招或者全體切換素材版／程式版，播放時間、大小、亮度滑桿照舊即時調校；切槍切拳即試，唔使學識都放得出。烏龍擺尾素材重做中，暫時照舊程式版。",
    "九招素材顏色喺淺色地面直接疊加會洗淡，所以同劍系一樣改用透明底正常疊加，槍芒、掌風同降龍金橙光芒都保得住實色；拳系五招預設放大少少補返邊距，掌風圈對準判定圈中心。素材版照舊唔畫程式前奏圓圈同線條，載入失敗自動補返程式特效，唔會成招隱形；回馬槍同降龍十八掌真技閃光照舊減弱。",
    "素材只喺測試空間入面試，正式玩法照舊程式特效；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-141", title: "測試空間隔離同十招特效微調", items: [
    "測試空間隔離漏洞封死：之前入面打出連擊里程碑會派技能點同銀兩，而家連擊數照顯示，但唔派獎、唔寫入進度；順手全面檢查過其他派獎同寫入路徑，經驗、擊殺獎勵、成就、存檔照舊全部擋住，點試都唔影響進度。",
    "測試空間介面唔再重疊：入場自動收起主線任務條同更新詳情彈窗，連擊膠囊移去唔遮木人樁血條嘅位置，離場全部還原。",
    "特效微調：斷浪斬亮度降低少少，中心唔再過曝蓋住角色；破軍斬同狂龍斬突進之後，漩渦同龍氣跟住落點，唔留喺起點；天外飛仙真技素材版全屏閃光減弱，素材層次睇得清啲、幀率穩啲。其餘十招表現理想冇郁，正式玩法、判定同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-140", title: "測試空間劍系五招特效素材入駐", items: [
    "測試空間技能特效試點再加劍系五招：蒼松迎客、月迷津渡、三燕投林、流星趕月、天外飛仙，連刀系五招共十招，都可以逐招或者全體切換素材版／程式版，播放時間、大小、亮度滑桿照舊即時調校；切劍即試，唔使學識都放得出。",
    "劍系五招素材顏色較淺，直接疊加喺淺色地面會洗淡，所以同怒劈華山一樣改用透明底正常疊加，綠色劍氣、藍色劍陣同天外飛仙金紅光芒都保得住實色。素材版照舊唔畫程式前奏圓圈同線條，成招由素材本身交代；素材載入失敗會自動補返程式特效，唔會成招隱形。",
    "素材只喺測試空間入面試，正式玩法照舊程式特效；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-139", title: "測試空間怒劈華山素材顯示修正", items: [
    "測試空間入面怒劈華山素材版之前幾乎睇唔到：純紅扇形用疊加混合畫喺淺色地面會洗成淡色，而家改用透明底正常疊加，實紅扇形連山峰裂痕清楚顯示，朝攻擊方向放出。",
    "五招素材版加保底：素材載入失敗或者爛圖嗰陣自動補返程式特效，唔會成招隱形。其餘四招同程式版照舊，判定、數值同存檔完全冇改，素材仍然只喺測試空間試。"
  ] },
  { version: "2026.12.17-fx3-138", title: "測試空間刀系五招特效素材齊", items: [
    "測試空間技能特效試點由兩招加到刀系五招齊：旋風斬、怒劈華山、破軍斬新加入素材版，斷浪斬換上正式素材檔，連狂龍斬共五招都可以逐招或者全體切換素材版／程式版，播放時間、大小、亮度滑桿照舊即時調校。",
    "五招素材版都唔畫程式前奏圓圈同蓄力粒子，突進招亦唔再有紅色橫線，成招由素材本身交代；切返程式版就照舊有齊。斷浪斬正式檔本身較光，預設亮度相應調低，唔會過曝。",
    "素材只喺測試空間入面試，正式玩法照舊程式特效；判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-137", title: "測試空間特效修正，紅線同前奏圈消失", items: [
    "測試空間入面狂龍斬素材版嗰條橫貫成個特效嘅紅色橫線冇咗，狂龍斬同斷浪斬素材版施放前奏嗰個程式圓圈都唔再畫，成招由素材本身交代；切返程式版就照舊有齊紅線同圓圈，其他招完全唔受影響。",
    "斷浪斬素材版改善：浪心移向目標嗰邊，唔再一半打空地、一半遮住自己；分浪方向跟攻擊方向，浪形睇得清；預設大小收細、亮度同對比提高，唔再偏淡偏大。大小亮度滑桿照舊即時調校。",
    "測試空間隔離再收緊：入面打出幾高連擊都唔會觸發成就、唔出成就提示、唔派成就獎勵，離場連擊狀態還原入場前。正式玩法、判定、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-136", title: "獨立測試空間，首試技能特效素材", items: [
    "設定「遊戲」分類加咗「測試空間」：入去試新項目初期版本，入場會影低你嘅位置、生命、內力、冷卻同狀態，離場原樣還原。測試空間入面唔寫存檔、冇經驗銀兩掉落、唔入聯機、NPC 隊友唔跟入，點試都唔影響進度；離開掣常駐畫面頂，FPS 亦常駐顯示。",
    "場地係空地加地面距離標尺圈（100／200／300）同方向標記，有單體、群體（一圈多隻）同 Boss 體型三種木人樁，顯示血量同受擊數字；可以切換無敵或者可擊殺自動重生，木人樁數量可以調高做壓力測試。",
    "首批入駐係技能特效素材試點：狂龍斬同斷浪斬可以切換素材版／程式版（全體或者逐招），播放時間、大小、亮度即時調校；全招臨時解鎖試放、武器即時切換、真技可以臨時解鎖，全部唔改存檔學習狀態。之後新項目會登記入控制面板相應分頁。正式玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-135", title: "招式頁最後細修，來源唔再重複", items: [
    "招式頁武器分頁行同下面詳情、列表框架之間嗰段多餘空間收窄返，騰返高度俾下面內容；左邊詳情招式名加大到標題大小，一眼睇清，陣法頁陣名同樣加大。",
    "招式詳情來源提示唔再重複兩段：已經學識嘅招唔再顯示來源同點學；未學嘅招只留一行金色細字「點學」提示，撳開先睇去邊度買秘籍、去邊考演武嘅詳細指導。內功、被動、真招輕功同一處理。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-134", title: "招式詳情再收緊，未學卡唔再出下一步", items: [
    "招式詳情刪走招名下面多餘嗰行（邊把武器、幾多層，上面分頁同左邊大圖下面已經講明），內功詳情只留屬性；「上格」掣搬去招名右邊同一行，掣再收細，陣法頁「選用此陣」掣同樣搬去陣名右邊收細，詳情資料自然上移排緊，唔再留大空白。",
    "右邊列表未買秘籍或者未考演武嘅招卡，唔再喺卡底顯示下一步去邊度買書嗰段，只顯示招名、圖同未買／未考狀態；撳入左邊詳情先會顯示點學提示同來源。已學招數值、熟練同上格全部照舊，玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-133", title: "招式詳情重排，未學招唔顯示數值", items: [
    "招式詳情右邊資料欄重新排過：招名、狀態、描述、內力冷卻威力範圍四格、層數加成同來源收緊排好，唔使捲上捲落就睇晒；熟練度搬咗去左邊大圖下面，層數同進度條一齊睇。「上格」掣同陣法頁「選用此陣」掣收返正常大小，唔再一粒巨掣撐滿成欄。",
    "未買秘籍或者未考演武嘅招式，而家列表卡同詳情都唔再顯示內力、冷卻、威力等數值，只顯示招名、圖同未買／未考狀態，點學下一步照舊寫明；學識之後數值同熟練照舊全部顯示。內功、被動、真招輕功未學同樣處理。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-132", title: "招式頁排版修正，角標移出圈外", items: [
    "招式層數同金瘡藥數量改喺圓掣右下角外面顯示，唔再遮住掣面圖示；技能掣同陣法掣圖示放大填滿成個圓，一眼認招。陣法頁同招式頁撳卡揀詳情，右邊列表唔會再自動捲返頂，停喺邊就留喺邊。",
    "招式頁普攻描述搬去武器分頁掣右邊同一行細字，武器掣收窄，騰返空間俾詳情同招式卡；左邊詳情字體收返同其他面板一致，大圖完整入框唔再穿出框底，「上格」掣固定喺詳情框入面，來源掣收返入詳情欄，唔再浮喺右下角遮住卡。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-131", title: "招式頁重排，技能掣圖示佔滿", items: [
    "招式頁重新設計，照陣法頁一樣左邊睇詳情、右邊揀卡：左邊大圖同招式資料左右各佔一半，招名、層數、內力、冷卻、威力、範圍、來源同「上格」掣一目了然；右邊兩欄招式卡自己捲動，撳卡只換左邊詳情，列表唔會再自動捲返頂。武器招式、內功、被動、真招·輕功四個分頁同一排法，學招、買秘籍、考演武、上格輪換、被動升階、買真傳、學輕功同開關全部照舊喺詳情區撳得到。陣法頁撳陣卡同樣唔再捲返頂。",
    "右下角技能掣同陣法掣唔再顯示文字，圖示佔滿成個圓掣，一眼認招；層數改細角標喺掣角，鎖定灰化、冷卻遮罩、陣法聚氣環同百分比照舊。普攻、打坐、藥同神技掣冇改。另外圖示載入成功後，圖後面嘅單字後備會收起，唔會再透字出嚟；萬一圖載入失敗先會露返單字，唔會空白。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-130", title: "招式陣法有圖，組隊彈窗再收細", items: [
    "40 招招式（連五合歸元）同 8 個陣法全部有專屬圖示：招式頁列表同詳情、右下角技能圓掣、陣法卡、陣法詳情大圖同右下角陣法掣都換咗圖，招名陣名照舊喺掣下方，鎖定同冷卻顯示冇改。圖係用先載入，唔會拖慢入遊戲。",
    "陣法頁左邊改做陣法詳情：撳右邊陣卡，左邊即刻顯示嗰個陣嘅大圖、解鎖等級同陣技效果，圖同文字左右各佔一半；唔再顯示規則長文同聚氣狀態（聚氣睇右下角陣法掣就得）。想用邊個陣，喺詳情撳「選用此陣」。",
    "組隊彈窗再收窄收矮，字體同按鈕同角色狀態框睇齊，唔再佔成個右邊畫面。另外加咗人物圖保底：萬一人物圖喺部機載入出問題變透明，而家會自動偵測重載，期間用後備樣顯示，唔會再剩返個名牌。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-129", title: "組隊介面改細，跟返遊戲風格", items: [
    "組隊邀請橫幅同彈窗重新設計：唔再係深啡色大橫幅同大掣大字，改返同主線任務牌、角色面板同一種米紙金邊風格，字體同按鈕大小跟足其他介面。橫幅縮細到啱啱好包住文字，唔再遮住頂部任務提示；組隊彈窗入面接受、拒絕、組隊、解散等掣都改返正常大小，唔再一粒掣佔成行。",
    "線上人數掣展開顯示完整人數嗰陣，會識得向入面展開：掣喺畫面右邊就向左生，搬過位置去左邊就向右生，唔會再俾畫面邊裁走一半字。組隊邀請流程、四色狀態、倒數、彈窗捲動同所有玩法數值完全冇改，存檔照舊。"
  ] },
  { version: "2026.12.17-fx3-128", title: "組隊彈窗可捲動，倒數逐秒顯示", items: [
    "組隊彈窗細節修正：朋友在線多或者收到多個邀請，彈窗內容高過畫面嗰陣，而家手指上下拖得郁、捲得到落去睇齊所有人。開住彈窗嗰陣，拒絕後再邀請嘅冷卻秒數同收到邀請嘅剩餘秒數會逐秒跳，唔會定住唔郁等夠鐘先消失。組隊邀請其他玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-127", title: "組隊改邀請制，撳線上人數組隊", items: [
    "組隊唔再要約定暗號：撳右上角線上人數，出小型人名彈窗，撳「組隊」你就係隊長，再撳在線朋友名旁邊嘅「邀請」掣就得。邀請掣顏色分狀態：灰藍未邀請、黃色已邀請等回覆、綠色已入隊、紅灰係對方拒咗（等一陣先可以再邀請）。",
    "收到邀請嗰陣，線上人數掣會閃，畫面頂部亦有橫幅提示邊個邀請你，撳橫幅開彈窗接受或者拒絕，唔會誤觸入隊；邀請 30 秒內有效。接受即刻傳送到隊長身邊，之後跟隊長切區；已經喺隊伍入面接受新邀請，會退出現隊伍加入新隊，彈窗會講明。離隊、解散、隊長踢人都喺同一個彈窗搞掂，聊天照用底部頻道掣切「房間」。組隊打怪收益全員全額、斷線自動重連、陣法聚氣同步撳掣全部照舊。邀請提示音可以喺設定關閉。存檔照舊。"
  ] },
  { version: "2026.12.17-fx3-126", title: "陣法數值平衡，火麟灼燒修正", items: [
    "陣法聚氣 8 秒、同步窗口 3 秒照舊，但輔助同防禦陣唔再近乎常駐：四象護體同雁行加速持續改 5 秒，地載霸體改 4 秒而且回護體至六成唔再回滿，八卦改回內力上限三成、技能剩餘冷卻減三成。火麟陣首段加強到全隊攻擊力合算 ×1.5，連 4 秒燃燒對得住最高解鎖等級；風后陣定位做脫困走位，聚攏同時清走緩速，閃避同移速提升 5 秒。一字長蛇同天罡數值冇改。",
    "火麟陣燃燒浮字修正：而家正確顯示橙色「燃」，唔會再誤出流血字樣，亦唔會同其他火招燃燒重複疊加。地上聚氣圈上下拉高咗，邊界更貼近實際判定範圍，企喺隊長正上或者正下都睇得清自己喺唔喺圈內，形狀同顏色照舊按陣法分。組隊時朋友中途升級或者換裝，陣法威力會即時跟返新攻擊力，唔使重新入隊。存檔照舊。"
  ] },
  { version: "2026.12.17-fx3-125", title: "陣法掣搬右下，聚氣圈按陣變形變色", items: [
    "陣法技掣唔再係畫面中央大掣遮住戰鬥：搬去右下角技能位置，同正常技能同一設計嘅圓形掣，掣面單字「陣」、下方係陣名。聚氣進度睇掣外圈環同右上角百分比；儲滿掣會高亮脈動；同步窗口期間外圈倒數，掣底細點顯示邊個撳咗邊個未撳（綠點已撳、黃點圈內未撳、橙點圈外），自己嗰點有白圈。未儲滿撳掣會講明差邊個入圈或者安全區唔聚氣。左邊重複嘅聚氣百分比牌移除咗。陣法掣照樣可以喺自定義介面位置入面拖，之前自定義過舊大掣位置嘅會自動返去新預設位。",
    "地上聚氣圈大小同判定冇變，但形狀同顏色按陣法唔同：一字長蛇青綠長橢圓、四象金色菱形、八卦藍灰八邊形、雁行天藍人字形、天罡紫紅圓加星芒、地載土黃方形、風后青色旋風弧、火麟橙紅火焰邊。有人喺圈外圈邊會轉橙色提醒。隊伍頁陣法卡同時顯示對應形狀顏色小圖示。聚氣時間、同步窗口、NPC 跟撳同 8 個陣技數值完全冇改。"
  ] },
  { version: "2026.12.17-fx3-124", title: "陣法改聚氣同步撳掣，合擊移除", items: [
    "陣法大改第一期：合擊移除，陣法唔再企陣位、冇被動加成，威力放晒落主動陣法技。全隊存活隊友留喺隊長身邊聚氣圈（半徑 260，地上見到圈）入面約 8 秒儲滿，陣法技掣會高亮顯示陣名；第一位隊友撳掣開始 3 秒倒數，全隊喺窗口內撳齊先發動，掣旁即時顯示邊個撳咗邊個未撳；逾時未齊就失敗，能量清零重新聚氣，冇額外懲罰。有人出圈進度暫停，離開超過 2 秒能量慢慢倒退，唔會即刻清零。安全區、茶館同演武場唔聚氣，野外同打 Boss 可以；單人冇隊友聚唔到氣。",
    "8 個陣各有主動技：一字長蛇全隊突進穿透、四象護體減傷、八卦回內力減冷卻、雁行移速攻速提升、天罡大範圍爆發、地載強護體霸體、風后全隊聚攏加閃避、火麟火焰持續傷害。單機 NPC 隊友會按好感延遲 0.6–1.2 秒自動跟撳，好感越高越快，成功發動出戰隊友好感 +1。真人組隊用隊長嘅陣法，隊長判定聚氣同成敗，彈窗同畫面都見到陣名，隊員改自己陣法唔影響房間。陣法技掣可以喺自定義介面位置入面拖。舊存檔已選陣法同解鎖等級照舊保留，連擊系統冇改。"
  ] },
  { version: "2026.12.17-fx3-123", title: "自定義位置唔再疊左上角", items: [
    "仔細審視咗自定義介面位置編輯器：如果之前儲存嘅位置有損壞（成套掣貼住左上角 0,0），而家入遊戲會自動清走損壞位置返預設，唔再全部疊喺左上角，唔使自己還原預設；真係自己拖去左上角嘅一兩個掣會保留，唔會誤刪。",
    "入編輯嗰下改做關選單之後等版面定格先量度，放好位再逐個驗證座標，唔啱就還原預設，唔會留低疊位；編輯期間畫面尺寸有變亦唔會再搶你拖緊嘅掣。自動吸附、攻擊技能成組移動、儲存／取消／還原預設照舊，玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-122", title: "自定義位置修好兼自動吸附", items: [
    "自定義介面位置五樣修好：一撳「自定義位置」，右上角菜單、社交、小地圖同線上人數唔再疊埋一齊，全部留喺原位俾你拖；完成儲存之後，下方聊天輸入框架唔會自己右移，冇拖過就保持置中；開選單嗰陣角色狀態框會收埋，唔再疊住選單內容。",
    "拖動加咗自動吸附：拖近畫面邊、畫面中心，或者其他任何按鈕嘅左右上下旁邊，都會自動吸埋去對齊，留返一致間距，仲有金色線提示吸緊邊度，鬆手就啱啱好。右下角普攻同三個技能掣改做一體，成組一齊移動，唔再逐個散開；技能四、技能頁、打坐同神技就保持獨立。之前已經自訂過技能位置嘅，會自動跟返普攻位置成組搬，唔使重新設定。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-121", title: "幫會入口修好", items: [
    "幫會唔再埋喺隊伍頁「隊友」最底嘅摺疊組入面：隊伍頁頂部而家有「陣法／隊友／招募／幫會」四個分頁，撳「幫會」即刻見到創幫表單，唔使碌幾版隊友卡先搵到。幫會總管同社交頁「幫會」嗰個掣，都會直接跳去幫會分頁。",
    "創唔到幫會會講明原因：銀兩唔夠會寫明仲差幾多文，等級唔夠會寫明仲差幾多級，幫名未填會有提示，創幫掣唔再無聲變灰。打緊嘅幫名改咗深色字睇得清，連同揀咗嘅旗色，畫面點刷新都唔會唔見。已經有幫會嘅會清楚顯示幫名同等級。創幫條件、幫會獎勵同加成完全冇改，存檔照舊。"
  ] },
  { version: "2026.12.17-fx3-120", title: "介面位置自己話事", items: [
    "設定頁加咗「介面位置」：撳「自定義位置」入編輯模式，狀態框、導航打怪、聊天框、輸入框架、小地圖、菜單、社交、線上人數、任務追蹤、技能掣、普攻、打坐、神技同搖桿，全部可以自己拖去鍾意嘅位置，撳「儲存」記住喺呢部機，更新唔會洗走；唔啱用撳「還原預設」一鍵返晒原位。編輯期間選單收埋、搖桿停用，唔會打怪誤觸，掣亦拖唔出畫面。",
    "搖桿改做左下角固定顯示（左手模式就右下角），唔再左半邊畫面任意撳都出搖桿；底座固定喺原位，推幾遠行幾快照舊。快捷訊息今次真係左右滑得到，滑完唔會誤送；下方輸入框架置中，平時高透明唔遮地圖，點擊先正常顯示，送出或者撳返出面就淡返。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-119", title: "聊天同 HUD 再整理", items: [
    "聊天記錄搬去左上角、角色狀態下面，完整顯示唔使展開收起，平時半透明唔遮地圖；有新訊息嗰句會亮起幾秒，之後自己淡返，連續有人講嘢就逐句亮、逐句淡。上面係舊訊息、下面係新訊息，分類標籤跟住每句顯示，唔再佔一行說明。",
    "畫面中間下方只剩快捷訊息同打字框，字體同掣縮返同其他介面一樣大，快捷訊息可以左右滑動揀。頻道掣、自訂短句、防洗版照舊，更新公告照舊唔入聊天。",
    "「導航」「打怪」搬去角色狀態右邊置頂，唔再寫開定關：邊框亮金色即係開緊，灰灰暗暗即係關咗。左邊唔再顯示境界神技就緒同輕功級數嗰排字，功能完全冇改，玩法、數值同存檔一樣冇改。"
  ] },
  { version: "2026.12.17-fx3-118", title: "聊天介面重做", items: [
    "聊天介面重新設計：展開之後頂部有清楚嘅「收起」掣，撳一下收返底部窄 bar，唔再成版遮住地圖；訊息記錄有固定高度可以捲，快捷語一行橫捲唔再疊幾行佔位。",
    "訊息按類別用顏色分開：系統金、江湖藍、房間同組隊綠、戰鬥紅、任務紫，一眼分到邊句係邊類。版本更新公告唔再入聊天欄，只喺更新詳情同設定頁睇，聊天只留玩家說話同即時訊息。",
    "右上角在線人數預設摺疊，簡單顯示同區／在線例如「2/2」；有人上線、離線或者入嚟同區嗰陣先展開完整字樣幾秒，然後自動收起，撳掣開彈窗照舊。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-117", title: "聊天再順手啲", items: [
    "聊天欄收起時留一條窄 bar 顯示最新一句，邊個講、邊個頻道一眼睇到，撳先展開；展開定收起會記住，入返遊戲保持。打怪唔展開都睇到最新一句，唔遮搖桿同技能掣。",
    "常用短句之外加自訂 3 句：展開聊天撳「自訂」輸入儲存，一撳即送，更新唔會洗走；講得太快照舊會等一等防洗版。",
    "輸入框左邊有頻道掣，江湖／房間一撳切換，未入隊就只有江湖；唔使入彈窗，底部欄直接講到房間話，彈窗同底部欄同步顯示，唔會重複。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-116", title: "連線聊天順手好多", items: [
    "房間聊天而家同江湖聊天一樣，朋友頭頂會出說話泡；收起彈窗打緊怪都喺底部聊天欄睇到，唔使開返彈窗先知朋友講咗乜。",
    "長訊息說話泡會自動換行，停留耐啲睇得切；彈窗聊天分色標明［系統］［江湖］［房間］，自己同朋友唔同色，睇緊舊訊息唔會俾新訊息搶走捲動。",
    "加咗常用短句掣（嚟啦／等我一陣／打呢隻／撤退／多謝／好嘢）一撳即送，輸入框有字數顯示，講得太快會等一等防洗版。玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-115", title: "頭目都可以組隊打", items: [
    "組隊而家連頭目都打得：隊員出招交隊長判定，傷害數字、血條、死亡全房一致，收益全員全額即時入各自存檔，斷線期間打倒都會補發，唔會重複入帳。",
    "頭目會跟仇恨追人，蓄力衝鋒之前全房都見到預警，行開就避得到；俾頭目打中照自己防禦扣血，記得自己飲藥，NPC 隊友入隊照舊收起。",
    "江湖人仍然唔組隊打，自動輔助亦唔會鎖江湖人。頭目血量同難度冇改，單機玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-114", title: "組隊擴大到全部地圖", items: [
    "組隊唔再限蘭州城同蘭州郊：全部城市同野外地圖都可以組隊、跟隊長切區、同區相遇聊天，一齊打普通怪，收益照舊全員全額即時入帳。",
    "頭目同江湖人仍然唔組隊打；茶館、演武場等特殊場景保留單機，組隊期間唔入，離隊先去。",
    "斷線重連、收益補發、仇恨追擊全部地圖通用。單機玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-113", title: "重連小修", items: [
    "組隊斷線重連之後，房間名單唔會再多一個「斷線重連中」嘅重複朋友，江湖朋友列表亦唔會留低鬼影。",
    "隊員斷線重連期間出招，唔會再誤入單機傷害同收益；重連返嚟頭幾下攻擊亦會正常判定，唔會俾食咗。",
    "江湖人喺地圖出現嗰陣唔再載錯圖。組隊收益照舊全員全額，單機玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-112", title: "斷線重連＋仇恨追擊", items: [
    "組隊打怪斷線唔使驚：切後台、網絡斷或者重開遊戲，90 秒內會自動重連返同一間房，唔使重新入邀請；斷線期間打倒怪物嘅收益會補發俾你，唔會蝕，亦唔會重複入帳。",
    "隊長斷線房間會保留 90 秒等佢返，隊員會有提示唔會無故卡住；隊長真係返唔到先散房，大家退回江湖世界留喺當前地圖照玩，NPC 隊友自動返嚟。撳「離隊」就即刻走，唔等。",
    "怪物識得跟仇恨追人：隊員拉到怪，怪物會追隊員打，唔再永遠追隊長；遠程怪射隊員嗰陣，隊員會見到投射物飛埋嚟。",
    "組隊收益照舊全員全額，企喺度都有，唔按傷害分。單機玩法、數值同存檔完全冇改。"
  ] },
  { version: "2026.12.17-fx3-111", title: "組隊打怪小修", items: [
    "組隊打倒怪物之後，得到幾多銀兩、經驗同掉落，而家會正確顯示喺遊戲底部聊天欄，唔再走錯去連線。",
    "隊員放群攻技能同時掃中幾隻怪，而家每一隻都會正常食到傷害，唔再得第一隻有反應。",
    "其他玩法、數值同存檔完全冇改，世界層同房間聊天照舊。"
  ] },
  { version: "2026.12.17-fx3-110", title: "組隊打怪", items: [
    "組隊入隊開始之後，去蘭州郊可以一齊打同一隻普通怪：邊個出招大家都睇到特效同傷害數字，怪物血量同死亡全房一致。",
    "打倒怪物全員都有經驗同銀兩，即時入自己存檔；裝備、材料同藥各自獨立跌，唔使搶。斷線或者散房都唔會蝕收益，亦唔會重複入帳。",
    "真人朋友佔隊位，NPC 隊友入隊會收起（包括醫者治療），記得自己帶藥飲；全隊留喺隊長聚氣圈內儲滿，一齊撳掣放陣法技（用隊長嘅陣法）。",
    "怪物埋身會打隊員，血量同死亡跟返單機規則，復活後返嚟繼續打。頭目同江湖人今次唔組隊打，單機玩法同數值完全冇改。"
  ] },
  { version: "2026.12.17-fx3-109", title: "江湖世界更順暢", items: [
    "唔組隊喺江湖同區見到朋友嗰陣，朋友行走同步加密到同組隊房間一樣，移動速度穩定啲，少咗一追一停。",
    "朋友企定、離開畫面或者狀態冇變嗰陣，遊戲唔再做無謂處理，行走同打怪應該再順少少，單機一樣受惠。",
    "入遊戲連接江湖世界唔再預載彈窗背景圖同你爭頻寬，開彈窗先載；連唔到網絡照舊自動離線照玩，唔卡入 game。",
    "私隱同玩法冇改：未組隊一樣唔顯示等級同精確血量，房間組隊、聊天、轉區照舊。"
  ] },
  { version: "2026.12.17-fx3-108", title: "HUD 改位＋江湖私隱", items: [
    "右上角重新排位：小地圖去到最右上角，菜單同社交掣喺小地圖左邊，線上人數掣喺佢哋下方。",
    "左邊狀態框貼邊啲：異形屏安全區唔再成條留白，鏡頭位照樣避開。",
    "連線講清楚：左邊「江湖朋友」係世界層，未組隊都見到，唔係房入面嘅人；中央係組隊預覽，入咗房先叫房間玩家。",
    "江湖私隱：未組隊唔再顯示其他人等級同精確血量，朋友列表只睇到地點、在線同粗略狀態（健康／受傷／重傷）；入咗同一間房先顯示等級。"
  ] },
  { version: "2026.12.17-fx3-107", title: "連線排位修好", items: [
    "連線重新排位：朋友列表搬去左邊，組隊設定同聊天並排，提示文字唔再俾玩家卡壓住重疊。",
    "地圖右邊人數掣講清楚：「江湖在線」係成個江湖有幾多人，「同區」先係同你同一地圖嘅人數。",
    "離線朋友成張卡變灰，血量條唔再綠色扮在線；同區朋友會標明「同區」。"
  ] },
  { version: "2026.12.17-fx3-106", title: "持久世界：入江湖見朋友", items: [
    "入遊戲預設連接江湖世界，唔使組隊：蘭州城／蘭州郊同區會見到朋友行走，講嘢有對話泡。",
    "撳「江湖」掣開連線，朋友列表睇到邊個在線、血量幾多、身處邊度；轉區會自動更新。",
    "世界層唔同步怪物，各自打自己嘅怪；要組隊同打一隻怪就照舊組隊。隊長離開散房會退回江湖世界照玩，唔使切區。",
    "唔想連線可以喺設定關閉「持久世界」，關咗就純單機，完全冇影響；連唔到網絡亦會自動離線照玩。"
  ] },
  { version: "2026.12.17-fx3-105", title: "畫面處理輕咗", items: [
    "血條、小地圖同技能掣唔再成日重畫成個畫面，行走同打怪應該再順啲，連線同單機一齊受惠。",
    "朋友跟隊長世界嗰陣，怪物同 NPC 唔再自己亂行同隊長打架，走位跟隊長更貼。",
    "同步緩衝時間重新調校，朋友同怪物移動速度穩定啲，少咗一追一停。"
  ] },
  { version: "2026.12.17-fx3-104", title: "連線移動再順啲", items: [
    "朋友同 NPC／怪物移動改用預測式同步：網絡有少少抖動都唔再一追一停，行路速度穩定好多。",
    "打怪同行走嗰陣同步自動再加密少少，企定就疏返，唔浪費流量。",
    "隊長同朋友兩邊一齊受惠，單機玩法冇改。"
  ] },
  { version: "2026.12.17-fx3-103", title: "整體更順暢", items: [
    "連線時朋友同 NPC／怪物移動再順啲：打怪嗰陣同步自動加密，企定就自動疏返，唔浪費流量。",
    "朋友角色移動跟返你部機嘅畫面更新速度，唔再一追一停。",
    "畫面上嘅名牌同連線資料處理輕咗，隊長同朋友兩邊都順啲，單機一樣受惠。"
  ] },
  { version: "2026.12.17-fx3-102", title: "連線細修", items: [
    "連線隊長提示文字縮短，唔再折行壓住玩家卡。",
    "聊天框同玩家卡之間留返間距，唔再輕微重疊。",
    "傳送去隊長身邊加防呆，特殊情況都唔會出錯。"
  ] },
  { version: "2026.12.17-fx3-101", title: "連線重排＋怪物同步修復", items: [
    "連線組隊前版面重新排位：玩家卡同組隊／入隊設定唔再重疊，伺服器地址收起做摺疊，未入隊唔再顯示聊天行。",
    "朋友嗰邊 NPC 同怪物移動平滑咗：逐幀插值跟隊長走位，唔再一跳一跳。",
    "隊長殺死怪物，朋友嗰邊即刻同步消失；怪物重生跟隊長時間，唔再自己生返出嚟。"
  ] },
  { version: "2026.12.17-fx3-100", title: "修復朋友見唔到隊長＋彈窗新排位", items: [
    "修復朋友入隊見唔到隊長、人數顯示得 1 人：房間狀態唔再因伺服器休眠遺失，入隊即刻見到隊長，開始後傳送去隊長身邊。",
    "連線換上客棧背景圖（四款色調，組隊隨機一款，全房同一款），版面重新排位：隊伍上方中央、玩家企位卡中央一排、聊天同開始掣下方。",
    "朋友嗰邊遊戲更順暢：同步插值同畫面更新節流，唔再頻密重繪。"
  ] },
  { version: "2026.12.17-fx3-99", title: "連線＋同步隊長地圖", items: [
    "撳「連線」開全屏彈窗：組隊／邀請、隊伍狀態、玩家企位卡、聊天齊晒；隊員撳「準備」，隊長撳「開始」全員一齊傳送到隊長身邊入地圖。",
    "開始後所有人同步隊長地圖：NPC 同怪物走位跟隊長，隊長切去蘭州郊／返蘭州城，朋友自動跟住切；遲入隊都會直接傳送去隊長身邊。",
    "修復朋友入隊見唔到隊長：開始時全員企埋一齊，唔再各企各處。"
  ] },
  { version: "2026.12.17-fx3-98", title: "連線入隊流程清楚啲", items: [
    "入隊後面板頂部即刻見到玩家列表同「開始同場」掣，撳咗收起面板行走就見到朋友；關面板唔會離隊，只有撳「離隊」先真係走。",
    "喺房入面時「連線」掣會有綠點同人數，朋友入隊會有提示。"
  ] },
  { version: "2026.12.17-fx3-97", title: "連線面板修復", items: [
    "修復連線面板撳組隊／離隊冇反應：組隊即刻俾邀請，狀態提示搬去面板上面，離隊會關面板，面板加咗 ✕ 關閉掣。"
  ] },
  { version: "2026.12.17-fx3-96", title: "連線試點開通", items: [
    "連線伺服器已經開通：撳「連線」組隊攞邀請，朋友接受邀請入隊，喺蘭州城同蘭州郊同場行走聊天，唔使再填伺服器地址。"
  ] },
  { version: "2026.12.17-fx3-95", title: "連線試點：組隊同場行走聊天", items: [
    "新增「連線」掣：組隊攞邀請、朋友接受邀請入隊，喺蘭州城同蘭州郊見到彼此行走，可以聊天。",
    "試點階段，唔入隊照舊單機，存檔唔受影響；入隊前會自動備份存檔。"
  ] },
  { version: "2026.12.17-fx3-94", title: "陣法陣位唔疊字", items: [
    "一字長蛇陣同火麟陣縱向陣位拉開，名同陣位字唔再壓住下面個圓。"
  ] },
  { version: "2026.12.17-fx3-93", title: "地圖／內功／陣法排版收口", items: [
    "地圖頁安全同遊景點搬入左欄捲動區，路線圖同風景預覽唔再俾壓扁。",
    "內功頁橫幅標題唔再擠成直向；一字長蛇陣陣位拉開唔疊字。"
  ] },
  { version: "2026.12.17-fx3-92", title: "全頁面介面統一重新設計", items: [
    "所有頁面用同一套排版：分頁掣、按鈕、卡片同間距全遊戲一致，相近功能頁唔再各有各樣。",
    "背包、招式、招募、地圖、任務左右兩欄各自捲動，右邊詳情固定唔跟住碌，未揀嘢都有總覽唔留白。",
    "「來源」掣改做詳情入面一行小掣，唔再單獨佔一整行；裝備名、招式名唔再折行。",
    "陣法圖完整入框唔裁頭，陣法未生效會講明原因；套裝頁來源掣排版 bug 修好，內容填滿唔再大半空白。"
  ] },
  { version: "2026.12.17-fx3-91", title: "鄭州風景圖補齊", items: [
    "補上鄭州轉區風景圖同地圖頁預覽，16 區風景圖齊晒。"
  ] },
  { version: "2026.12.17-fx3-90", title: "改名《墨染江湖 Online》＋新開場", items: [
    "遊戲改名《墨染江湖 Online》，換上新開場動畫同待機循環（撳畫面開聲，可跳過，設定可關）；去唔同地點會顯示當地風景圖，地圖頁預覽亦換上同一批風景。存檔照舊保留。"
  ] },
  { version: "2026.12.17-fx3-89", title: "素問治療微調", items: [
    "素問喺 Boss 戰治療玩家嘅量由最大生命 18% 調至 12.5%（治療節奏不變）；普通戰鬥同治療隊友嘅量冇變。"
  ] },
  { version: "2026.12.17-fx3-88", title: "真技同技能點修正", items: [
    "真技總傷害修正返定版 +45%（段數照舊加，每段傷害按比例調整）；前期打怪技能點改小數累積，唔再四捨五入歸零，儲夠 1 點自動入帳。"
  ] },
  { version: "2026.12.17-fx3-87", title: "景物推廣最後一批", items: [
    "白馬寺、南戴河、蘭州城加新景物（純裝飾，避開現有建築、海面、街道同怪出生點），全地圖景物推廣完成。"
  ] },
  { version: "2026.12.17-fx3-86", title: "景物推廣第三批", items: [
    "少林山道、開封、泰山加新景物（純裝飾，避開現有建築、石板路、溪水同怪出生點）。"
  ] },
  { version: "2026.12.17-fx3-85", title: "景物推廣第二批", items: [
    "黃河渡口、秦陵、龍門、莫高窟加新景物（純裝飾，避開現有建築、石板路、水面同怪出生點）。"
  ] },
  { version: "2026.12.17-fx3-84", title: "景物位置微調", items: [
    "玉門關烽火台、塔爾寺經幡、華清池涼亭同湯屋移開原有建築、石板路同樹冠，唔再重疊遮擋。"
  ] },
  { version: "2026.12.17-fx3-83", title: "景物推廣第一批", items: [
    "玉門關、鳴沙山、塔爾寺、華清池加新景物（純裝飾，避開主路同怪出生點）；開選單時提示條自動收埋，唔再壓住選單。"
  ] },
  { version: "2026.12.17-fx3-82", title: "試點收口", items: [
    "提示條層級降至選單之下；路牌移去橋西；更新詳情加關閉掣。"
  ] },
  { version: "2026.12.17-fx3-81", title: "景物試點微調", items: [
    "草叢移離河道、白楊移離主路、路牌縮細移位、茅屋避開怪出生點；提示條唔再壓選單分頁。"
  ] },
  { version: "2026.12.17-fx3-80", title: "蘭州郊景物試點", items: [
    "蘭州郊加新景物：茅屋、白楊、路牌、岩石、草叢（試點，純裝飾）。"
  ] },
  { version: "2026.12.17-fx3-79", title: "開機記憶體峰值優化", items: [
    "開機唔再預建全區地面，入區先建；精靈回收保留當前區怪圖唔閃。"
  ] },
  { version: "2026.12.17-fx3-78", title: "記憶體優化", items: [
    "地面畫布按區載入同釋放，美術快取獨立長駐，日常更新唔使重載圖片。"
  ] },
  { version: "2026.12.17-fx3-77", title: "效能優化", items: [
    "地表紋理改為一次合成，唔再每幀疊加，減少掉幀。"
  ] },
  { version: "2026.12.17-fx3-76", title: "入區預載怪物圖", items: [
    "切區即預載當區怪物同地表材質，減少首見等待。"
  ] },
  { version: "2026.12.17-fx3-75", title: "地圖材質接駁修正", items: [
    "新地表材質正確套入各區地面；怪物名牌拉低貼近頭頂；轉向行路唔再閃回舊怪；修復入江湖人區報錯。"
  ] },
  { version: "2026.12.17-fx3-74", title: "地圖怪物材質升級", items: [
    "53種怪物專屬四方向行走圖、地圖地表/道路材質全套套用，懶載入唔拖慢開機；佈局碰撞出生點不變。"
  ] },
  { version: "2026.12.17-fx3-73", title: "封版＋資源快取優化", items: [
    "介面大翻新收官封版。圖片/影片資源版本固定，之後日常更新唔使重新下載成套美術，只下載程式碼。"
  ] },
  { version: "2026.12.17-fx3-72", title: "打造頁收官微調", items: [
    "打造頂列預留關閉掣位唔再遮氣運徽章；揀裝備標題同篩選掣上下兩行，全部/武器完整顯示；組合底部改純點擊步驟。"
  ] },
  { version: "2026.12.17-fx3-71", title: "打造頁最終收尾", items: [
    "打造頁右上加返關閉圓掣；強化/分解中央唔再顯示組合三槽，改顯示強化箭咀/分解警示；滿級洗玉禁用（今次改啱生效嗰份程式）；分解高價值警示同三條防損規則直出；篩選掣單行滑動。"
  ] },
  { version: "2026.12.17-fx3-70", title: "打造頁深度收尾", items: [
    "打造頁唔再顯示功能表頂欄，釋放高度；成功率改深琥珀色；滿級/氣運滿時洗玉掣禁用並標明80%+30；+7強化失敗訊息補玉屑；分解紫裝/已強化加紅色警示條；組合改純點擊步驟說明；遠離鐵匠提示顯示本地鐵匠名。"
  ] },
  { version: "2026.12.17-fx3-69", title: "設定頁收尾", items: [
    "設定開關同按鈕觸控高度加大；說明卡橫跨兩欄減少捲動；提示橫條開面板時改放頂部唔疊內容；強制更新標題簡化；後備標籤字級下限。"
  ] },
  { version: "2026.12.17-fx3-68", title: "地圖/隊伍頁收尾", items: [
    "地圖節點收緊，667x375兩行節點等級字唔再被圖例截；提示橫條上移唔疊圖例/待命掣；陣法陣位名加間距；隊友細字下限；招募頭像收細。"
  ] },
  { version: "2026.12.17-fx3-67", title: "功能表重構：打造搵鐵匠", items: [
    "功能表移除社交同打造分頁（剩7個更寬鬆）；社交用主畫面右上掣，打造改為必須去鐵匠NPC身邊交談開啟，背包/裝備入面撳打造會提示去搵鐵匠。地圖圖例收緊、預覽框收矮。"
  ] },
  { version: "2026.12.17-fx3-66", title: "任務頁收尾", items: [
    "來源按鈕喺背包/招式詳情卡恢復全寬單行，唔再縮窄折行推走操作掣；主線卡右側預留書籤位，推薦等級唔再被遮；任務輔助字加下限。"
  ] },
  { version: "2026.12.17-fx3-65", title: "招式頁收尾", items: [
    "窄橫屏招式/背包保持雙欄，詳情卡唔再蓋住清單；來源按鈕收入右邊唔再橫跨壓截；背包操作掣固定詳情卡底；江湖殺氣深磚紅（今次改啱元素）；材料名一行顯示；提示橫條移去底部唔壓分頁。"
  ] },
  { version: "2026.12.17-fx3-64", title: "背包頁收尾", items: [
    "材料數量膠囊移去卡片右下唔再遮物品名；背包右側詳情高度跟螢幕，操作掣唔再被裁；材料/藥品分類隱藏批量賣白裝；江湖殺氣標題深磚紅；換裝彈窗關閉掣44x44正圓；細字下限再補。"
  ] },
  { version: "2026.12.17-fx3-63", title: "角色頁收尾", items: [
    "移除遮字嘅套裝效果浮動膠囊（保留底部漸層提示）；換裝彈窗關閉掣鎖返正圓；江湖殺氣改深磚紅；頂欄藥丸加內距唔貼邊；角色頁按鈕高度同細字加下限保護；捲動區右側留白唔壓卡。"
  ] },
  { version: "2026.12.17-fx3-62", title: "裝備頁收尾微調", items: [
    "換裝彈窗按鈕高度預放大，uiScale 縮放後仍達觸控標準；品質標籤最小字級；右欄再收緊加套裝效果捲動提示；長裝備名減少截斷；社交頁關閉掣實底唔遮卡；提示橫條移去頂部。"
  ] },
  { version: "2026.12.17-fx3-61", title: "實測清單修正", items: [
    "放風箏台詞修正（之前誤貼猜燈謎）；同遊景點簡介補放風箏/猜燈謎。",
    "裝備頁：右欄收緊一屏睇到套裝效果＋捲動提示、深色欄品質高亮色、等級標籤最小字級、關閉掣同操作掣加大防誤觸、disabled掣改深底。",
    "社交：好感達標進階掣紅金高亮、已回覆飛鴿改重溫信件淡化、日常信避撞句、相冊橫向排布。"
  ] },
  { version: "2026.12.17-fx3-60", title: "存檔碼縮短", items: [
    "新存檔碼 MXSAVE2: 經壓縮，通常短六至八成，複製貼上冇咁易出錯；舊 MXSAVE1: 存檔碼照樣匯入到。"
  ] },
  { version: "2026.12.17-fx3-59", title: "功能表修復＋社交新活動", items: [
    "修復功能表被社交頁截住：右上選單永遠開普通分頁，社交用返自己個掣。",
    "同遊新活動放風箏、猜燈謎（11位專屬台詞）；茶館活動加群像事件（每日一則，5則輪換，選擇影響多人好感）同節日聚首（中秋/冬至/新年，11位祝福，全員好感+1每日一次）。"
  ] },
  { version: "2026.12.17-fx3-58", title: "茶館掌櫃標籤", items: [
    "茶館掌櫃對話標籤改為「茶館」，唔再因為個名帶掌櫃就貼商店標籤。"
  ] },
  { version: "2026.12.17-fx3-57", title: "社交細節打磨", items: [
    "世界頻道友人回覆五句輪換；幫會未創幫按鈕置中；到達安全區唔再重複顯示「建議 安全區」。"
  ] },
  { version: "2026.12.17-fx3-56", title: "社交實測清單修正", items: [
    "和好事件只喺真係觸怒對方先出現，每日一次、獎勵只首次，唔再初見彈出同無限刷。",
    "主動飛鴿每位每日一次；飛鴿信件按角色專屬池抽，唔再串台；節日回覆按信件內容配組、選項打亂、負好感有失落回應。",
    "同遊途中入茶館會問結束同遊直接入；幫會未創幫加前往隊伍頁掣；私聊可以揀對象；世界頻道有江湖友人回覆；社交掣尺寸對齊唔折行。"
  ] },
  { version: "2026.12.17-fx3-55", title: "社交掣＋社交頁介面修", items: [
    "遊戲畫面右上新增「社交」圓掣（連飛鴿未讀角標），直接撳入社交全屏頁，唔使入選單。",
    "社交頁介面修：標題唔再俾 ✕ 遮住、子頁籤同卡片加大、按鈕加高、卡片內容對齊底部，善用全屏空間。"
  ] },
  { version: "2026.12.17-fx3-54", title: "社交獨立全屏頁", items: [
    "社交同裝備頁一樣獨立分拆：撳社交開全屏頁，唔再困喺一般面板，知交名錄／同遊／飛鴿／茶館／幫會／聊天／相冊空間大好多，右上 ✕ 關閉。"
  ] },
  { version: "2026.12.17-fx3-53", title: "閒聊回覆配對修正", items: [
    "閒聊回應唔再係五句通用罐頭：44 句話題台詞各有三個貼合內容嘅回應（啱性格／普通／踩雷），次序每日打亂。",
    "飛鴿傳書回覆按日常／邀約／節日各有三組貼合回應，唔再得兩句通用。"
  ] },
  { version: "2026.12.17-fx3-52", title: "套裝造型人像六套齊全", items: [
    "黃河、秦陵兩套造型人像加入，六套齊晒：著齊頭飾、衣甲、佩飾、鞋四件同套，裝備頁人像即換該套造型；混搭用返武器人像。"
  ] },
  { version: "2026.12.17-fx3-51", title: "套裝造型人像加三套", items: [
    "泰山封禪、龍門、開封府三套造型人像加入：著齊四件同套，裝備頁人像換成該套造型。秦陵、黃河兩套製作中。"
  ] },
  { version: "2026.12.17-fx3-50", title: "聊天情緒動畫", items: [
    "同江湖人傾偈，頭像會按當前情緒播放動畫（大笑、落淚、說話等）；只下載當前一條，唔會一次過載入全部。"
  ] },
  { version: "2026.12.17-fx3-49", title: "渤海套裝造型人像", items: [
    "著齊頭飾、衣甲、佩飾、鞋四件同套，裝備頁人像換成套裝造型（先行渤海潮生套）；混搭用返武器人像。"
  ] },
  { version: "2026.12.17-fx3-48", title: "社交投稿整合第一批", items: [
    "江湖事件每位再加 2 個，共 44 個小故事抉擇輪住發生。",
    "好感跌穿 20 有和好事件；好感到 25／75／100 有專屬里程碑台詞；飛鴿傳書加 15 封新信。"
  ] },
  { version: "2026.12.17-fx3-47", title: "社交深化：喜好、送禮、事件", items: [
    "11 位江湖人各有喜好忌諱：送啱心頭好感大升，送錯會跌，試過嘅禮物會記低標示。",
    "閒聊之後有回應選擇，啱性格加好感，潑冷水會扣；每位每日心情唔同，影響好感增減。",
    "新增江湖事件：每位 2 個小故事抉擇，結果有加有減，仲有銀兩、材料、技能點獎勵，美好回憶入回憶相冊。"
  ] },
  { version: "2026.12.17-fx3-46", title: "背包卡排版修正", items: [
    "背包卡名喺圖右、數值全寬喺下面、對比標籤唔再直排。"
  ] },
  { version: "2026.12.17-fx3-45", title: "換裝頁跟參考排版", items: [
    "詳情裝備圖喺左、名喺右、屬性全寬兩欄；背包卡圖左名右、數值喺下面。"
  ] },
  { version: "2026.12.17-fx3-44", title: "換裝頁排版再執", items: [
    "換裝頁關閉掣唔再佔一行；詳情裝備圖喺左、名同屬性喺右；背包對比數值格仔對齊。"
  ] },
  { version: "2026.12.17-fx3-43", title: "換裝頁大圖排版", items: [
    "換裝頁裝備圖改橫幅大圖食滿卡寬，詳情同背包卡都善用空間，唔再細圖加留白。"
  ] },
  { version: "2026.12.17-fx3-42", title: "換裝頁細執", items: [
    "換裝頁按鈕縮細、文字排齊，裝備圖加大加闊，撳裝備圖可以放大睇。",
    "換裝頁開住嗰陣收起後面角色頁關閉掣，先閂換裝頁再閂角色頁；獲取途徑要撳開先出現。",
    "入茶館預載江湖人圖，載入失敗會自動重試。"
  ] },
  { version: "2026.12.17-fx3-41", title: "裝備圖示同江湖人專屬行走圖", items: [
    "裝備圖示 98 件全齊：六套裝加基本裝備，裝備頁、背包、商店全部用返專屬圖示。",
    "11 位江湖人有專屬四方向行走圖：世界、隊伍、茶館入面都係本人樣，唔再用通用原型。圖用先下載，唔拖慢載入。"
  ] },
  { version: "2026.12.17-fx3-40", title: "換裝頁俾返高度內容", items: [
    "換裝彈窗拎走頂部部位標題同下方關閉提示，高度全俾左邊裝備詳情同右邊背包，睇多啲唔使碌咁多。"
  ] },
  { version: "2026.12.17-fx3-39", title: "載入錯誤根源修正", items: [
    "跟進真機錯誤位置修正：圖示同隊伍初始化加守衛，個別存檔狀態唔再令成頁載入失敗；錯誤訊息改顯示第一個出錯位置。存檔唔受影響，更新完重新整理入返。"
  ] },
  { version: "2026.12.17-fx3-38", title: "開機唔再卡封面", items: [
    "再修正個別存檔載入出錯卡喺封面：開機每一步分開處理，邊一步有問題都唔會拖死成頁，照入到遊戲；出錯訊息會講明邊個檔案邊一行，方便跟進。存檔唔受影響。"
  ] },
  { version: "2026.12.17-fx3-37", title: "載入穩定性修正", items: [
    "修正個別手機更新後載入出錯入唔到遊戲：程式檔改做每次先攞最新版，唔再俾發布途中嘅半新半舊檔案卡住。存檔唔受影響，唔使清瀏覽資料，更新完重新整理就入得返。"
  ] },
  { version: "2026.12.17-fx3-36", title: "換裝同更新詳情細執", items: [
    "換裝嗰版執返好：背包可替換嘅裝備卡唔再疊埋一齊，名同對比數字睇得清楚，裝備同賣掣並排；左邊裝備中詳情嘅屬性牌會自動換行，卸下、打造、賣三個掣唔再直排。更新詳情嘅版本標題改返深色，喺米色底上面睇得清。右上角選單掣入返普通選單，唔會再一撳就入裝備全屏頁——裝備頁照舊撳左上角角色狀態開。"
  ] },
  { version: "2026.12.17-fx3-35", title: "裝備頁徹底分拆", items: [
    "裝備全屏頁同角色面板正式分家：裝備頁頂唔再有分頁掣，你個名、銀兩、技能點同氣運移到人物旁邊，舞台再高一截；角色面板嗰邊亦唔再顯示裝備掣，要睇裝備就撳左上角角色狀態。右邊屬性加埋圖示、五行攻同攻速間隔。撳部位改成左右兩欄：左邊係裝備中嗰件嘅詳情，右邊係背包可替換嘅裝備，換裝即時生效。"
  ] },
  { version: "2026.12.17-fx3-34", title: "裝備獨立全屏頁", items: [
    "角色裝備而家有自己嘅獨立全屏頁：喺遊戲畫面撳左上角你嘅角色狀態（頭像、名、血條嗰度），就直接展開裝備頁，唔再困喺選單面板入面，左邊裝備清單、人物同右邊屬性套裝效果全部有大把空間，唔再擠埋裁字。右上角撳 ✕ 返去遊戲；裝備頁頂仲可以切去屬性、套裝、修煉嗰啲角色頁。"
  ] },
  { version: "2026.12.17-fx3-33", title: "裝備頁參考獵人版式", items: [
    "角色裝備頁跟參考圖再改：深色場景底，左邊裝備清單直排（武器、頭飾、衣甲、佩飾、鞋、套裝總覽），人物企正中大圖，右邊即時睇屬性同套裝效果，邊件套裝加成生效一眼睇到。撳邊件裝備，右邊就出嗰件詳情同背包可替換嘅裝備，換完即時更新。"
  ] },
  { version: "2026.12.17-fx3-32", title: "裝備頁大執位", items: [
    "角色裝備頁成個版面重新排過：左右各三格等高裝備卡，唔再太大、唔再裁走下半截；右下加咗套裝總覽格，一眼睇到著緊邊套幾多件、總強化幾多，撳入去就係套裝頁。人物企喺水墨山水舞台正中放大咗，撳裝備格嘅詳情彈窗會貼住嗰邊彈出，箭咀指返你揀嗰格。"
  ] },
  { version: "2026.12.17-fx3-31", title: "裝備頁月洞門舞台", items: [
    "角色裝備頁再升級：人物企喺月洞門水墨舞台正中，左右裝備卡大咗清楚咗；撳邊格，詳情彈窗就貼住嗰格彈出，唔再遮住成個人，背包可替換嘅裝備一格格排好俾你揀，撳外面就閂返。"
  ] },
  { version: "2026.12.17-fx3-30", title: "裝備頁改彈窗", items: [
    "角色裝備頁改彈窗睇詳情：主畫面只留人物大圖企正中，頭飾、衣甲、飾物、武器、鞋五格分左右環繞，唔再疊埋一齊；撳邊格就彈窗出邊件裝備詳情同背包替換，撳外面或者右上角就閂返。"
  ] },
  { version: "2026.12.17-fx3-28", title: "裝備頁再設計 · 更新詳情分版本", items: [
    "角色裝備頁重新設計：人物大圖企左邊做主角，頭飾、衣甲、武器、鞋、飾物改細格圖示環繞人物，撳邊格右邊就出邊件詳情；替換清單自己捲，唔再擠埋一齊或者裁一半。",
    "更新詳情分版本顯示：最新版本展開，舊版本摺埋，撳版本標題先展開睇返以前改過乜。"
  ] },
  { version: "2026.12.17-fx3-27", title: "圖示放大 · 全遊戲人物新形象", items: [
    "裝備圖示放大咗：背包、裝備頁、商店同測試武器面板嘅武器裝備圖都大隻清楚好多，名亦改返深色字睇得清。角色裝備頁換咗新人物企中間，裝備卡分左右排，唔再疊住個人。",
    "全遊戲人物同步換新形象：城入面同野外嘅 NPC、江湖人、隊友、茶館同同遊嘅朋友，全部同你一樣係新造型，行路有四方向腳步；左上角頭像同對話框入面嘅人物都換埋。怪物照舊，呆呆唔會變樣。"
  ] },
  { version: "2026.12.17-fx3-26 或之前", title: "創角新客棧 · 武器自由揀", items: [
    "建立角色畫面換咗新客棧背景，有燈籠光、窗外雨同慢慢推近嘅效果。",
    "開局六把武器自由揀：刀、劍、槍、拳、弓、暗器，揀邊把人物手上就拎邊把。",
    "主線免費送你所揀武器嘅第一招，唔使再買書。",
    "第二章任務跟你把武器改：買邊把武器嘅第二招秘籍、考邊招演武，全部跟返你嘅武器，唔會再叫暗器玩家去學刀招。沈掌櫃齊六種武器第一、二招秘籍。",
    "遊戲入面人物換咗新造型，同建立角色嗰個係同一個人，換武器、袍色、髮色都會跟住變。",
    "普攻效果按武器改返：暗器即時命中細閃光、弓箭直線飛、刀短弧斬、劍窄劍氣、槍長槍芒、拳細圈拳風，唔會再有跨半個畫面嘅大弧線。",
    "離開遊戲太耐再返嚟，會自動檢查有冇新版本，有就更新好先俾你繼續玩，進度唔會唔見。更新完會彈出呢個更新詳情，之後亦可以喺設定入面隨時打開睇返。",
    "六把武器人物都有四方向行走動作：上下左右行都係啱方向，有真腳步，唔再淨係正面飄移。",
    "開封套裝備有新圖示：背包、裝備頁同商店睇到實物圖，唔再淨係文字格。其他套裝之後陸續跟上。",
    "槍嘅普通攻擊改用真武器圖揮動：開封槍揮出去睇到成支槍，唔再係一條粗光柱。其他武器之後陸續跟上。",
    "武器裝備級別喺地圖睇得出：高級武器有光暈，愈高級愈光，強化到 +10 仲會一閃一閃；高級防具衣紋有光邊。背包、裝備頁同商店亦加咗級別標籤同品質邊框，一眼分到邊件勁啲。",
    "開封劍圖示補齊，開封套十件齊晒；渤海套裝備亦有新圖示，背包、裝備頁同商店都睇到實物圖。",
    "設定加咗「測試武器」：直接拎任何一把武器上手測試行走、揮動同光暈，唔理等級；原本武器會保留，撳「還原原本武器」就換返，關遊戲再入亦會自動還原。"
  ] }
];
function openUpdateNotes() {
  // fx3-143：更新詳情係開機後非同步彈出（setTimeout 1600ms），
  // 入場嗰刻收起會關空。掛載前先查：已入測試空間就徹底唔顯示，
  // 記低已睇版本，離場唔會再彈；測試外照舊顯示。
  if (typeof mxTest !== "undefined" && mxTest.active) {
    try { localStorage.setItem(NOTES_SEEN_KEY, window.BUILD_VERSION || ""); } catch (e) {}
    return;
  }
  try { localStorage.setItem(NOTES_SEEN_KEY, window.BUILD_VERSION || ""); } catch (e) {}
  refreshNotesDot();
  var old = document.getElementById("updateNotesOverlay");
  if (old) old.remove();
  var ov = document.createElement("div");
  ov.id = "updateNotesOverlay";
  ov.className = "overlay";
  ov.style.zIndex = "90";
  var html = '<div class="card" role="dialog" aria-label="更新詳情" style="max-height:88%;overflow-y:auto;position:relative">' +
    '<button id="updateNotesX" class="mxPopClose mxNotesClose" type="button" aria-label="關閉">✕</button>' +
    '<h2>更新詳情</h2>';
  // fx3-28 分版本：最新展開，舊版本摺疊，撳標題展開
  UPDATE_NOTES.forEach(function (n, idx) {
    html += '<details class="mxNotesVer"' + (idx === 0 ? " open" : "") + '>' +
      '<summary style="cursor:pointer;text-align:left;font-weight:900;color:#8a4a12;' +
      'font-size:calc(var(--u)*14px);padding:calc(var(--u)*6px) 0">' +
      escapeHtml(n.version) + " · " + escapeHtml(n.title) + "</summary>" +
      '<ul style="margin:0 0 10px;padding-left:20px;line-height:1.75;font-size:calc(var(--u)*11.5px)">';
    n.items.forEach(function (it) { html += "<li>" + escapeHtml(it) + "</li>"; });
    html += "</ul></details>";
  });
  html += '<div class="cardBtns"><button id="forceUpdateNotesBtn" type="button">強制更新（清舊快取，保留存檔）</button>' +
    '<button id="updateNotesClose" class="primary" type="button">知道啦</button></div></div>';
  ov.innerHTML = html;
  document.body.appendChild(ov);
  document.getElementById("forceUpdateNotesBtn").addEventListener("click", function () {
    if (window.__mxForceUpdate) window.__mxForceUpdate(this);
  });
  document.getElementById("updateNotesX").addEventListener("click", function () {
    document.getElementById("updateNotesClose").click();
  });
  document.getElementById("updateNotesClose").addEventListener("click", function () {
    try { localStorage.setItem(NOTES_SEEN_KEY, window.BUILD_VERSION || ""); } catch (e) {}
    ov.remove();
    refreshNotesDot();
    if (typeof sfx === "function") sfx("click");
  });
}
function maybeShowUpdateNotes() {
  // fx3-177 更新詳情唔自動彈出，只更新選單紅點
  refreshNotesDot();
}

// 離開太耐（切背景／鎖屏）返嚟：超過 10 分鐘先檢查新版本，
// 有新版就存檔、提示、重新載入；冇新版乜都唔做，唔打擾。
var _mxLeftAt = 0, _mxUpdateChecking = false;
function mxCheckUpdateAfterAway() {
  if (!_mxLeftAt || _mxUpdateChecking) return;
  var away = Date.now() - _mxLeftAt;
  _mxLeftAt = 0;
  if (away < 10 * 60 * 1000) return;
  _mxUpdateChecking = true;
  try { if (typeof persist === "function") persist(); } catch (e) {}
  fetch("version.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (v) {
      _mxUpdateChecking = false;
      if (!v || !v.version || v.version === window.BUILD_VERSION) return;
      try { if (sessionStorage.getItem("mx-away-reloaded") === v.version) return;
        if (sessionStorage.getItem("mx-force-updated") === window.BUILD_VERSION) return;
        sessionStorage.setItem("mx-away-reloaded", v.version); } catch (e) {}
      try { if (typeof persist === "function") persist(); } catch (e) {}
      var tip = document.createElement("div");
      tip.className = "overlay"; tip.style.zIndex = "95";
      tip.innerHTML = '<div class="card" role="status"><h2>有新版本</h2>' +
        '<div class="cardSub">正在更新，進度已經保存好，唔會唔見。更新完會自動返入遊戲。</div></div>';
      document.body.appendChild(tip);
      setTimeout(function () {
        try {
          var u = new URL(location.href);
          u.searchParams.set("v", v.version);
          u.searchParams.set("t", String(Date.now()));
          location.replace(u.toString());
        } catch (e) { location.reload(); }
      }, 900);
    })
    .catch(function () { _mxUpdateChecking = false; });
}
document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "updateNotesBtn") { openUpdateNotes(); }
  if (e.target && e.target.id === "testWeaponBtn") { openTestWeapons(); }
  if (e.target && e.target.id === "testWeaponClose") {
    var ov = document.getElementById("testWeaponOverlay");
    if (ov) ov.remove();
  }
  if (e.target && e.target.id === "testWeaponRestore") { restoreTestWeapon(); }
  var tw = e.target && e.target.closest ? e.target.closest("[data-testweapon]") : null;
  if (tw) equipTestWeapon(tw.getAttribute("data-testweapon"));
});
// ===== fx3-25 測試武器專用介面 =====
// 安全做法：測試武器唔入 char.gear 背包、唔覆蓋 char.equipped.weapon，
// 只喺 char.testWeapon 記低測試邊把（連原本武器 uid）；equippedGear
// 喺測試期間回傳測試武器物件，行走圖／普攻揮動／光暈／數值即時跟住變。
// normalizeChar 載入存檔時清走 testWeapon：中途關遊戲再入自動還原原本武器，
// 原本武器由始至終留喺背包同裝備欄，唔會唔見、唔會複製。
var _testGearObj = null;
function testWeaponGear(c) {
  if (!c || !c.testWeapon || !GEAR_DEFS[c.testWeapon.def]) return null;
  if (!_testGearObj || _testGearObj.def !== c.testWeapon.def) {
    _testGearObj = makeGear(c.testWeapon.def);
    _testGearObj.uid = "test-weapon";
    _testGearObj.test = true;
  }
  return _testGearObj;
}
function equipTestWeapon(defId) {
  if (!char || !GEAR_DEFS[defId] || GEAR_DEFS[defId].slot !== "weapon") return;
  var origUid = char.testWeapon ? char.testWeapon.origUid : char.equipped.weapon;
  char.testWeapon = { def: defId, origUid: origUid || null };
  _testGearObj = null;
  if (typeof renderSkills === "function") renderSkills();
  refreshAfterGearChange("測試武器：" + GEAR_DEFS[defId].name +
    "（原本武器已保留，撳「還原原本武器」換返）");
  openTestWeapons(true);
}
function restoreTestWeapon() {
  if (!char || !char.testWeapon) return;
  char.testWeapon = null;
  _testGearObj = null;
  if (typeof renderSkills === "function") renderSkills();
  refreshAfterGearChange("已還原原本武器");
  openTestWeapons(true);
}
function openTestWeapons(keepScroll) {
  var old = document.getElementById("testWeaponOverlay");
  var scrollTop = 0;
  if (old) {
    var oldBody = old.querySelector(".mxTestWepBody");
    if (keepScroll && oldBody) scrollTop = oldBody.scrollTop;
    old.remove();
  }
  if (!char) { showToast("未有角色，入到遊戲先可以用測試武器", 2600); return; }
  var curTest = char.testWeapon ? char.testWeapon.def : null;
  var origGear = null;
  if (char.testWeapon && char.testWeapon.origUid)
    origGear = char.gear.filter(function (g) { return g.uid === char.testWeapon.origUid; })[0] || null;
  if (!origGear && !char.testWeapon) origGear = equippedGear(char, "weapon");
  var html = '<div class="card mxTestWepCard" role="dialog" aria-label="測試武器">' +
    '<h2>測試武器</h2>' +
    '<div class="cardSub">撳一件即刻拎上手測試，唔理等級。原本武器會保留，唔入背包、唔會複製；' +
    '關遊戲再入會自動還原原本武器。</div>' +
    '<div class="mxTestWepNow">' +
    (curTest
      ? "而家測試緊：<b>" + escapeHtml(GEAR_DEFS[curTest].name) + "</b>" +
        (origGear ? "（原本：" + escapeHtml(gearDisplayName(origGear)) + "）" : "")
      : "而家用緊原本武器" + (origGear ? "：<b>" + escapeHtml(gearDisplayName(origGear)) + "</b>" : "")) +
    '</div><div class="cardBtns">' +
    '<button id="testWeaponRestore" class="primary" type="button"' +
    (curTest ? "" : " disabled") + '>還原原本武器</button>' +
    '<button id="testWeaponClose" type="button">關閉</button></div>' +
    '<div class="mxTestWepBody">';
  WEAPON_ORDER.forEach(function (wt) {
    var ids = Object.keys(GEAR_DEFS).filter(function (id) {
      return GEAR_DEFS[id].slot === "weapon" && GEAR_DEFS[id].wtype === wt;
    }).sort(function (a, b) { return (GEAR_DEFS[a].lv || 1) - (GEAR_DEFS[b].lv || 1); });
    html += '<div class="mxTestWepGroup">' + WEAPON_TYPES[wt].name + "（" + ids.length + " 把）</div>" +
      '<div class="mxTestWepGrid">';
    ids.forEach(function (id) {
      var def = GEAR_DEFS[id];
      html += '<button class="mxTestWepCell' + (id === curTest ? " on" : "") +
        '" type="button" data-testweapon="' + id + '" aria-pressed="' +
        String(id === curTest) + '">' +
        '<span class="mxTestWepIcon" style="background:' + def.color + '">' +
        gearIconHtml(id, def) + '</span>' +
        '<span class="mxTestWepName">' + escapeHtml(def.name) + '</span>' +
        gearLvTagHtml(def) + '</button>';
    });
    html += '</div>';
  });
  html += '</div></div>';
  var ov = document.createElement("div");
  ov.id = "testWeaponOverlay";
  ov.className = "overlay";
  ov.style.zIndex = "92";
  ov.innerHTML = html;
  document.body.appendChild(ov);
  var body = ov.querySelector(".mxTestWepBody");
  if (body && scrollTop) body.scrollTop = scrollTop;
}

setTimeout(function () { try { refreshNotesDot(); } catch (e) {} }, 1600);
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "hidden") {
    _mxLeftAt = Date.now();
    try { if (typeof persist === "function") persist(); } catch (e) {}
  } else if (document.visibilityState === "visible") {
    mxCheckUpdateAfterAway();
  }
});
window.addEventListener("focus", mxCheckUpdateAfterAway);
window.addEventListener("blur", function () { if (!_mxLeftAt) _mxLeftAt = Date.now(); });

function questText() {
  if (!char) return "";
  if (examState && !examState.finished) {
    var alive = monsters.filter(function (m) { return !m.dead; }).length;
    return (examState.challenge ? "演武挑戰" :
      "演武《" + (examState.skillId && skillDef(examState.skillId) ? skillDef(examState.skillId).name : secondSkillDef().name) + "》") +
      "：第 " + examState.wave + "/" + examState.totalWaves +
      " 波 · 剩 " + alive + " 隻 · " + formatTime(examState.timeLeft) + " · 唔准食藥";
  }
  var q = char.quest;
  if (q.stage === 0) return "新手：去搵里正周伯（廣場南邊）";
  if (q.stage === 1) return "新手：出城去蘭州郊，打小呆呆 " + Math.min(q.kills, 5) + "/5";
  if (q.stage === 2) return "新手：返蘭州城向里正周伯交任務";
  if (q.stage === 3) return "新手：返去搵里正周伯，免費學《" + starterSkillDef().name + "》";
  if (q.stage === 4) return "新手：去振威武館搵演武使秦教頭";
  if (q.stage === 5 && !secondQuestState().manual)
    return "新手：去沈掌櫃買《" + secondSkillDef().name + "》秘籍（" + SECOND_QUEST_PRICE + " 文）";
  if (q.stage === 5) return "新手：《" + secondSkillDef().name + "》0 層，去秦教頭考演武";
  if (q.stage === 6) return "新手：考過演武，返去向里正周伯報喜";
  if (q.stage === 7) return "新手：去廣場南邊睇懸賞榜";
  if (q.stage === 8) return "新手：出城打大呆呆 " + Math.min(q.kills, 3) + "/3";
  if (q.stage === 9) return "新手：返蘭州城向里正周伯交任務";
  if (q.stage === 10) return char.level >= 6 ? "主線第三章《西行》：去搵里正周伯接任務（建議 Lv.6，Boss 黃虎建議 Lv.20）" : "主線第三章《西行》未開：要 Lv.6（你 Lv." + char.level + "），先刷怪／懸賞／演武升到 Lv.6";
  if (q.stage === 11) return "主線第三章：搭馬車（廣場東南阿福）或行東邊路口去玉門關";
  if (q.stage === 12) return "主線第三章：去玉門驛站搵驛丞老馬攞補給、打聽消息";
  if (q.stage === 13) return "主線第三章：用自己武器喺玉門關打倒沙蠍／刀客 " + Math.min(q.kills, 3) + "/3";
  if (q.stage === 14) return "主線第三章：去鳴沙山月牙泉搵守泉人阿月學內功";
  if (q.stage === 15) return "主線第三章：放一次《金鐘護體》（技能頁二）";
  if (q.stage === 16) return "主線第三章：去塔爾寺打倒雪猿／寺僧傀儡 " + Math.min(q.kills, 3) + "/3";
  if (q.stage === 17) return "主線第三章：去華清池打倒頭目華清黃虎（建議 Lv.20）";
  if (q.stage === 18) return "主線第三章：開紅（角色面板）擊退蒙面江湖人";
  if (q.stage === 19) return "主線第三章：返蘭州城向里正周伯交任務";
   var m7t = m7QuestText();
if (q.stage >= 20 && m7().ch6 >= 1 && m7t) return m7t;
var cq = craftQuestText();
if (q.stage >= 20 && cq) return cq;
   var m6t = m6QuestText();
if (q.stage >= 20 && m6t) return m6t;
if (q.stage >= 20 && m7t) return m7t;
  if (q.stage >= 20 && char.craftQuest.stage === 0 && char.level >= 10)
    return "新功能《打造》：去蘭州城西南鐵匠鋪搵鐵匠老魯學打造";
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
  if (st === 3 || (st === 5 && !secondQuestState().manual)) return { zone: "city", x: 1652, y: 762 };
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

// fx3-130 招式/陣法圖示：assets/icons 懶載入（大圖 448/細圖 160 webp），
// 唔入 PWA precache。fx3-131：圖載入成功即隱藏底層單字後備（唔再透字），
// 載入失敗先移除 img 露返單字；已載入 src 記低，重繪唔閃後備字。
var MX_ART_LOADED = {};
function mxArtOnLoad(img) {
  MX_ART_LOADED[img.getAttribute("src")] = true;
  if (img.parentNode) img.parentNode.classList.add("mxArtLoaded");
}
function mxArtOnError(img) {
  delete MX_ART_LOADED[img.getAttribute("src")];
  img.remove();
}
var MX_FORM_ICON = { snake: "snake", four: "sixiang", bagua: "bagua", yan: "yanxing",
  tiangang: "tiangang", dizai: "dizai", fenghou: "fenghou", huolin: "huolin" };

// fx3-180 材料／藥品圖示（24張收貨；未有圖嘅進階玉／令牌單字後備）
var MX_MAT_ART = { enh1: 1, enh2: 1, enh3: 1, st_atk: 1, st_crit: 1, st_str: 1, st_agi: 1, st_elem: 1, st_def: 1, st_hp: 1, st_sh: 1, st_mp: 1, st_vit: 1, st_mind: 1, luck_jade: 1, iron_scrap: 1, silk_thread: 1, jade_shard: 1, river_fish: 1, herb: 1, pearl: 1, wash_name: 1, hp: 1, mp: 1 };
function mxMatIconImg(id, size, cls) {
  return mxIconImg("mat", id, size || "small", cls || "mxMatArt",
    MAT_DEFS[id] ? MAT_DEFS[id].icon : "");
}
function mxPotionIconImg(isMp, size, cls) {
  return mxIconImg("potion", isMp ? "mp" : "hp", size || "small",
    cls || "mxMatArt", isMp ? "氣" : "藥");
}

// fx3-180 材料／藥品圖示（24張收貨；未有圖嘅進階玉／令牌單字後備）
var MX_MAT_ART = { enh1: 1, enh2: 1, enh3: 1, st_atk: 1, st_crit: 1, st_str: 1, st_agi: 1, st_elem: 1, st_def: 1, st_hp: 1, st_sh: 1, st_mp: 1, st_vit: 1, st_mind: 1, luck_jade: 1, iron_scrap: 1, silk_thread: 1, jade_shard: 1, river_fish: 1, herb: 1, pearl: 1, wash_name: 1, hp: 1, mp: 1 };
function mxMatIconImg(id, size, cls) {
  return mxIconImg("mat", id, size || "small", cls || "mxMatArt",
    MAT_DEFS[id] ? MAT_DEFS[id].icon : "");
}
function mxPotionIconImg(isMp, size, cls) {
  return mxIconImg("potion", isMp ? "mp" : "hp", size || "small",
    cls || "mxMatArt", isMp ? "氣" : "藥");
}
function mxIconSrc(kind, id, size) {
  if ((kind === "mat" || kind === "potion") && !MX_MAT_ART[id]) return "";
  if ((kind === "mat" || kind === "potion") && !MX_MAT_ART[id]) return "";
  var stem = kind === "formation" ? MX_FORM_ICON[id] : id;
  if (!stem) return "";
  return "assets/icons/" + kind + "-" + stem + "-" + (size || "small") +
    ".webp?v=" + (window.BUILD_VERSION || "");
}
function mxIconImg(kind, id, size, cls, fallback) {
  var src = mxIconSrc(kind, id, size);
  return '<span class="mxArtIco ' + (cls || "") +
    (src && MX_ART_LOADED[src] ? " mxArtLoaded" : "") + '">' +
    '<span class="mxArtFallback" aria-hidden="true">' + (fallback || "") + "</span>" +
    (src ? '<img src="' + src + '" alt="" loading="lazy" decoding="async" ' +
      'onload="mxArtOnLoad(this)" onerror="mxArtOnError(this)" />' : "") + "</span>";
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
    var iconId = "", iconFallback = "", layerN = 0, countBadge = "";
    // fx3-131 圖示佔滿圓掣唔顯示招名；fx3-132 層數/藥數量角標移圈外右下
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
      iconId = isHp ? "__php" : "__pmp"; iconFallback = isHp ? "藥" : "氣";
      sub.textContent = isHp ? "金瘡藥" : "回氣丹";
      countBadge = "×" + (isHp ? (char ? char.potions : 0) : (char ? char.potionsMp : 0));
      locked = zone === "arena";
      badgeText = "禁";
      btn.setAttribute("aria-label", locked ? "演武場唔准食藥" : sub.textContent + " " + countBadge);
    } else if (item) {
      var st = skillState(item.id);
      iconId = item.id; iconFallback = item.icon;
       if (st.layer > 0) {
        layerN = st.layer;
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
    // fx3-130：掣面換招式細圖（只喺招式變嗰陣換 img，唔好每幀重載）
    if (main.getAttribute("data-ico") !== iconId) {
      main.setAttribute("data-ico", iconId);
      if (iconId === "__php" || iconId === "__pmp") main.innerHTML = mxPotionIconImg(iconId === "__pmp", "small", "mxBtnArt");
      else if (iconId === "__php" || iconId === "__pmp") main.innerHTML = mxPotionIconImg(iconId === "__pmp", "small", "mxBtnArt");
      else if (iconId) main.innerHTML = mxIconImg("skill", iconId, "small", "mxBtnArt", iconFallback);
    }
    btn.classList.toggle("locked", locked);
    btn.classList.toggle("mxArtBtn", !!iconId);
    badge.textContent = badgeText;
    badge.classList.toggle("hidden", !locked);
    var layerBadge = btn.querySelector(".layerBadge");
    if (layerBadge) {
      layerBadge.textContent = countBadge || (layerN > 0 ? layerN + "層" : "");
      layerBadge.classList.toggle("hidden", !(countBadge || (iconId && layerN > 0)));
    }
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
  hudCache = ""; hudStaticCache = ""; hudBuffCache = null; hudAvatarCache = "";
  // fx3-38 逐件守衛：一件出錯唔拖死其他介面同開機
  [renderHud, renderTracker, renderSkills, renderTarget, renderChat].forEach(function (fn) {
    try { fn(); } catch (e) { if (window.console) console.error("[renderAll]", e); }
  });
  if (panelOpen) { try { renderPanel(); } catch (e) { if (window.console) console.error("[renderPanel]", e); } }
}

// ---------- settings ----------
function applySettings() {
  document.body.classList.toggle("left-hand", !!settings.leftHand);
  els.cluster.style.opacity = settings.skillOpacity;
  if (els.titleHint) els.titleHint.textContent = (settings.leftHand ? "右搖桿移動" : "左搖桿移動") +
    " · 右邊普攻打怪 · 電腦可用 WASD 加空白鍵";
  $("swLeftHand").setAttribute("aria-checked", String(!!settings.leftHand));
  $("swDamage").setAttribute("aria-checked", String(!!settings.damageNumbers));
  $("swVibration").setAttribute("aria-checked", String(!!settings.vibration));
  $("swSound").setAttribute("aria-checked", String(!!settings.sound));
  if ($("swTitleAnim")) $("swTitleAnim").setAttribute("aria-checked", String(settings.titleAnim !== false));
  if ($("swPortraitAnim")) $("swPortraitAnim").setAttribute("aria-checked", String(settings.portraitAnim !== false));
  if ($("swWorldOnline")) $("swWorldOnline").setAttribute("aria-checked", String(settings.worldOnline !== false));
  if ($("swInviteSound")) $("swInviteSound").setAttribute("aria-checked", String(settings.inviteSound !== false));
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
  var battleWas = !!settings.autoBattle;
  for (var k in patch) settings[k] = patch[k];
  // social-2：邊度開自動打怪都即刻重置自檢；人手鎖定普通怪交俾自動接手，
  // 頭目／江湖人仍然讓路（mxAutoBattleEnabled 入面把關）。
  if (patch && patch.autoBattle != null && !!patch.autoBattle !== battleWas &&
      typeof mxAutoBattleEnabled === "function")
    mxAutoBattleEnabled(!!patch.autoBattle);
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
if ($("swPortraitAnim")) $("swPortraitAnim").addEventListener("click", function () { updateSettings({ portraitAnim: settings.portraitAnim === false }); });
if ($("swWorldOnline")) $("swWorldOnline").addEventListener("click", function () { updateSettings({ worldOnline: settings.worldOnline === false }); });
if ($("swInviteSound")) $("swInviteSound").addEventListener("click", function () { updateSettings({ inviteSound: settings.inviteSound === false }); });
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
// fx3-60 存檔碼壓縮：LZ77 + base64url，MXSAVE2: 開頭，通常短六至八成；舊 MXSAVE1: 照樣匯入到
function mxLzCompress(bytes) {
  var out = [], i = 0;
  while (i < bytes.length) {
    var flagPos = out.length; out.push(0); var flag = 0;
    for (var b = 0; b < 8 && i < bytes.length; b++) {
      var bestLen = 0, bestOff = 0, start = Math.max(0, i - 4096);
      for (var j = start; j < i; j++) {
        var len = 0;
        while (len < 18 && i + len < bytes.length && bytes[j + len] === bytes[i + len]) len++;
        if (len > bestLen) { bestLen = len; bestOff = i - j; if (len >= 18) break; }
      }
      if (bestLen >= 3) {
        flag |= (1 << b);
        out.push(((bestOff - 1) >> 4) & 0xff, (((bestOff - 1) & 0xf) << 4) | (bestLen - 3));
        i += bestLen;
      } else { out.push(bytes[i]); i++; }
    }
    out[flagPos] = flag;
  }
  return new Uint8Array(out);
}
function mxLzDecompress(bytes) {
  var out = [], i = 0;
  while (i < bytes.length) {
    var flag = bytes[i++];
    for (var b = 0; b < 8 && i < bytes.length; b++) {
      if (flag & (1 << b)) {
        var off = (((bytes[i] << 4) | (bytes[i + 1] >> 4)) + 1), len = (bytes[i + 1] & 0xf) + 3; i += 2;
        var st = out.length - off;
        for (var k = 0; k < len; k++) out.push(out[st + k]);
      } else out.push(bytes[i++]);
    }
  }
  return new Uint8Array(out);
}
function mxBytesToB64url(bytes) {
  var bin = "";
  for (var i = 0; i < bytes.length; i += 8192)
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function mxB64urlToBytes(text) {
  var b64 = text.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  var bin = atob(b64), bytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}
function makeSaveCode() {
  persist();
  var json = JSON.stringify({ v: 6, rev: lastKnownRev, char: char, settings: settings, savedAt: lastKnownSavedAt });
  try {
    return "MXSAVE2:" + mxBytesToB64url(mxLzCompress(new TextEncoder().encode(json)));
  } catch (e) {
    return "MXSAVE1:" + btoa(unescape(encodeURIComponent(json)));
  }
}
function parseSaveCode(raw) {
  try {
    var text = String(raw || "").trim();
    var at2 = text.indexOf("MXSAVE2:");
    var parsed;
    if (at2 >= 0) {
      var body2 = text.slice(at2 + 8).replace(/\s+/g, "");
      if (!body2) return null;
      parsed = JSON.parse(new TextDecoder().decode(mxLzDecompress(mxB64urlToBytes(body2))));
    } else {
      var at = text.indexOf("MXSAVE1:");
      var body = (at >= 0 ? text.slice(at + 8) : text).replace(/\s+/g, "");
      if (!body) return null;
      parsed = JSON.parse(decodeURIComponent(escape(atob(body))));
    }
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
function applyImportedSave(parsed, enterGame, targetSlot) {
  targetSlot = targetSlot || activeSlot;
  if (targetSlot !== activeSlot && !enterGame) {
    // 設定頁匯入去其他槽：只寫嗰槽，唔郁當前角色同遊戲狀態
    var prev = readSlotPayload(targetSlot);
    var payload = JSON.stringify({ v: 6, rev: (prev ? Number(prev.rev) || 0 : 0) + 1,
      char: normalizeChar(parsed.char), settings: settings, savedAt: Date.now(), slot: targetSlot });
    try {
      slotBakKeys(targetSlot).forEach(function (k) { localStorage.removeItem(k); });
      localStorage.setItem(LS_SLOT_KEYS[targetSlot - 1], payload);
      localStorage.setItem(slotBakKeys(targetSlot)[0], payload);
    } catch (e) { showToast("匯入寫入失敗，請再試", 4200); return; }
    renderTitle();
    if (innOpen) renderInn();
    showToast("已匯入去槽" + targetSlot + "：" + parsed.char.name + " Lv." + parsed.char.level +
      "，當前角色冇變", 4600);
    pushChat("[存檔] 已匯入 " + parsed.char.name + " Lv." + parsed.char.level + " 去槽" + targetSlot + "。");
    return;
  }
  if (targetSlot !== activeSlot) switchToSlot(targetSlot);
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
  if (enterGame) { importOpen = false; innOpen = false; enterGameFromTitle(); }
  layout();
  showToast("已匯入存檔去槽" + targetSlot + "：" + char.name + " Lv." + char.level + (enterGame ? "，繼續遊戲" : ""), 4600);
  pushChat("[存檔] 已匯入 " + char.name + " Lv." + char.level + " 去槽" + targetSlot + "，並寫入主存檔＋備份。");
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
  if (code.indexOf("MXSAVE") !== 0) {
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
  var targetSlot = settingsImportTargetSlot || activeSlot;
  var occupant = slotSummary(targetSlot);
  if (occupant && importArmedRaw !== raw + "|" + targetSlot) {
    importArmedRaw = raw + "|" + targetSlot;
    btn.classList.add("armed");
    btn.textContent = "確認覆蓋槽" + targetSlot + "？";
    showToast("會用存檔碼入面嘅 " + parsed.char.name + " Lv." + parsed.char.level +
      " 覆蓋槽" + targetSlot + "嘅 " + occupant.name + " Lv." + occupant.level + "，再撳一次確認", 5600);
    clearTimeout(importArmTimer);
    importArmTimer = setTimeout(resetSettingsImportArm, 8000);
    return;
  }
  resetSettingsImportArm();
  applyImportedSave(parsed, false, targetSlot);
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
  if (!importTargetSlot) importTargetSlot = firstEmptySlot() || activeSlot;
  $("titleSaveCode").value = "";
  $("importInfo").textContent = "貼上舊機存檔碼，揀匯入去邊個角色槽：空槽直接入，槽入面已有角色會先講明邊個會被覆蓋，再確認先匯入。";
  renderImportSlotPickers();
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
    titleImportWarn(String(window.BUILD_VERSION || "").indexOf("beta") >= 0
      ? "存檔碼唔正確，匯入唔到。內測只接受 MXBETA1: 開頭嘅內測存檔碼，正式版存檔碼唔可以用。"
      : "存檔碼唔正確，匯入唔到。檢查吓有冇貼漏或者貼多咗字，要 MXSAVE2:（或舊 MXSAVE1:）開頭成串貼晒。");
    return;
  }
  var targetSlot = importTargetSlot || firstEmptySlot() || activeSlot;
  var occupant = slotSummary(targetSlot);
  if (titleImportArmedRaw !== raw + "|" + targetSlot) {
    titleImportArmedRaw = raw + "|" + targetSlot;
    btn.classList.add("armed");
    btn.textContent = "確認匯入";
    titleImportWarn(occupant
      ? "會用「" + parsed.char.name + "」Lv." + parsed.char.level + " 覆蓋槽" + targetSlot +
        "現有「" + occupant.name + "」Lv." + occupant.level + "，再撳一次「確認匯入」。"
      : "匯入「" + parsed.char.name + "」Lv." + parsed.char.level + " 去槽" + targetSlot +
        "（空房），再撳一次「確認匯入」就入遊戲。");
    return;
  }
  resetTitleImportArm();
  titleImportWarn("");
  applyImportedSave(parsed, true, targetSlot);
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
  if (innOpen) renderInn();
  showToast("已還原槽" + activeSlot + "存檔：" + char.name + " Lv." + char.level, 4200);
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
if ($("returnInnBtn")) $("returnInnBtn").addEventListener("click", function () {
  ensureAudio(); sfx("click");
  returnToInnFromGame();
});
var returnMenuArmTimer = 0;
if ($("returnMenuBtn")) $("returnMenuBtn").addEventListener("click", function () {
  ensureAudio();
  var btn = $("returnMenuBtn");
  var team = null;
  try { team = window.__mxTeamState ? window.__mxTeamState() : null; } catch (e) {}
  if (team && team.inTeam && !btn.classList.contains("armed")) {
    btn.classList.add("armed");
    btn.textContent = "組隊中：再撳一次確認離隊返回選單";
    sfx("click");
    clearTimeout(returnMenuArmTimer);
    returnMenuArmTimer = setTimeout(function () {
      btn.classList.remove("armed"); btn.textContent = "返回選單";
    }, 4000);
    return;
  }
  clearTimeout(returnMenuArmTimer);
  btn.classList.remove("armed"); btn.textContent = "返回選單";
  sfx("click");
  returnToMenuFromGame();
});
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
  travelTo(hz, hsp.x, hsp.y, "已脫困，返到安全區",
    { fx: true }); // fx3-175 主動傳送播出入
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
  // fx3-36 右上選單掣入返普通面板，唔好俾上次嘅裝備全屏頁截住
  if (typeof mxCharTab !== "undefined" && mxCharTab === "equip") mxCharTab = "attr";
  // fx3-59 功能表唔好俾社交全屏頁截住：社交有自己右上掣，選單永遠開普通分頁
  var menuTab = panelTab === "social" ? "char" : panelTab;
  setPanel(panelOpen && panelTab !== "social" ? false : true,
    char && char.points > 0 ? "char" : menuTab);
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
  if (layer >= 10) return { pct: 100, text: "10 層 · 已滿" };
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
          ";border-color:" + q.color +
          (gearQuality(g) >= 2 ? ";box-shadow:0 0 calc(var(--u)*7px) " + q.color : "") +
          '">' + def.icon + '</div><div class="iMain"><div class="iName" style="color:' +
          q.color + '">' + escapeHtml(gearDisplayName(g)) + " " + gearLvTagHtml(def) +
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
    html += itemRow(mxPotionIconImg(false, "small", "mxRowArt"), "#b03a2e", "金瘡藥 × " + char.potions,
      "回復生命上限 18%（至少 " + POTION_HEAL + "；技能格三／Q；演武場禁用）",
      '<button class="useBtn" type="button" data-use="potion"' + (char.potions > 0 && zone !== "arena" ? "" : " disabled") + ">服用</button>");
    html += itemRow(mxPotionIconImg(true, "small", "mxRowArt"), "#31556e", "回氣丹 × " + char.potionsMp,
      "回復內力上限 25%（至少 " + MP_POTION_RESTORE + "；技能格四／E；演武場禁用）",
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
        html += itemRow(mxMatIconImg(id, "small", "mxRowArt"), mdef.color, mdef.name + " × " + matCount(id), mdef.desc, btns);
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
    html += '<div class="kvRow"><span class="k">《' + secondSkillDef().name + '》</span><span class="v">' +
      (secondQuestState().layer > 0 ? secondQuestState().layer + " 層"
        : secondQuestState().manual ? "0 層，未考" : "未買書") + "</span></div>";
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
    if (eg && char.testWeapon && GEAR_DEFS[eg.def].slot === "weapon") {
      showToast("測試武器使用中：先去設定還原原本武器，先可以換背包武器", 2800); return;
    }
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
    if (ug && char.testWeapon && GEAR_DEFS[ug.def].slot === "weapon") {
      showToast("測試武器使用中：先去設定還原原本武器", 2800); return;
    }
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
      travelTo(tz, sp.x, sp.y, "馬車到達" + tdef.name,
        { fx: true }); // fx3-175 主動傳送播出入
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
        char.name + "，嚟得啱好。城外蘭州郊啲小呆呆越嚟越多，阻住商隊條路。你去打 5 隻小呆呆返嚟，我俾 300 文你，仲免費教你手上武器嘅第一招傍身。",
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
      var freeSk = starterSkillDef();
      openDialogue("里正周伯", "打得好！呢度 300 文，另外我免費教你《" + freeSk.name + "》——你手上" + WEAPON_TYPES[currentWeaponType(char)].name + "嘅第一招，即學即用，唔使買書唔使考演武。學識先闖得遠。",
        [{ label: "交任務 · 領 300 文，免費學《" + freeSk.name + "》", fn: function () {
            char.silver += 300;
            gainExp(40);
            var fst = skillState(freeSk.id);
            if (fst.layer < 1) { fst.manual = true; fst.layer = 1; fst.exp = 0; }
            syncLegacySkills(char);
            setStage(4);
            sfx("level");
            pushChat("[任務] 交任務完成，得到 300 文，免費學識《" + freeSk.name + "》1 層！");
            showToast("學識《" + freeSk.name + "》1 層！", 3200);
            renderHud(); renderSkills();
            openDialogue("里正周伯", "招式學識啦。去振威武館搵演武使秦教頭報到，佢會教你之後嘅招點考演武。",
              [{ label: "多謝里正", fn: closeDialogue }]);
          } }]);
    } else if (q.stage === 3) {
      openDialogue("里正周伯", "返嚟啦？我免費教你《" + starterSkillDef().name + "》，即學即用。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 4) {
      openDialogue("里正周伯", "去振威武館搵演武使秦教頭，佢會同你講演武嘅規矩。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 5) {
      openDialogue("里正周伯", secondQuestState().manual
        ? "聽講你食咗《" + secondSkillDef().name + "》，而家 0 層。唔好心急，食書唔等於識招，去秦教頭考過演武先放得出。"
        : "第二章開始啦。沈掌櫃新入咗《" + secondSkillDef().name + "》，啱你手上把" +
          WEAPON_TYPES[currentWeaponType(char)].name + "，" + SECOND_QUEST_PRICE +
          " 文。買書食咗都只係 0 層，要考演武先學得成，記住。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 6) {
      openDialogue("里正周伯",
        "好！考過演武，《" + secondSkillDef().name + "》學成，蘭州後生有出息。廣場南邊新立咗懸賞榜，你去睇吓，接榜打怪有銀有經驗，仲可以儲技能點。",
        [{ label: "去睇懸賞榜", fn: function () {
            setStage(7);
            closeDialogue();
          } }]);
    } else if (q.stage === 7) {
      openDialogue("里正周伯", "懸賞榜喺廣場南邊，木牌嗰度就係。睇完榜，返嚟話我知邊張啱你。",
        [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 8) {
      openDialogue("里正周伯", "大呆呆打咗 " + Math.min(q.kills, 3) + "/3 隻。紫色嗰啲血厚，記得用《" + starterSkillDef().name + "》同《" + secondSkillDef().name + "》輪住出，唔好硬食。",
        [{ label: "繼續去打", fn: closeDialogue }]);
    } else if (q.stage === 9) {
      openDialogue("里正周伯", "三隻大呆呆都俾你收拾咗，商隊條路通晒。呢度 900 文、回氣丹三支，仲有技能點，攞去升被動啦。",
        [{ label: "交任務 · 領獎勵", fn: function () {
            char.silver += 900;
            char.potionsMp += 3;
            char.skillPoints += 30;
            gainExp(450);
            setStage(10);
            sfx("quest");
            pushChat("[任務] 第二章完成！得到 900 文、回氣丹 ×3、技能點 30、經驗 450。");
            renderHud(); renderSkills();
            openDialogue("里正周伯", "之後懸賞榜日日有榜，野狼嶺亦開咗路。演武場仲有挑戰模式，考自己手勢就去搵秦教頭。",
              [{ label: "多謝里正", fn: closeDialogue }]);
          } }]);
    } else if (q.stage === 10) {
      if (char.level < 6) {
        openDialogue("里正周伯",
          "新手畢業啦，但西行唔係講笑：玉門關沙蠍刀客 Lv.7 起，第三章要 Lv.6 先接得（你而家 Lv." + char.level + "）。" +
          "先出城刷怪、接懸賞、去演武場練吓，升到 Lv.6 再嚟，我等你。",
          [{ label: "去刷怪升級", fn: closeDialogue },
           { label: "睇懸賞榜", ghost: true, fn: function () { closeDialogue(); mxQuestTab = "bounty"; setPanel(true, "quest"); renderPanel(); } }]);
        return;
      }
      openDialogue("里正周伯",
        "主線第三章《西行》啦，西邊條商路要人護送。玉門關、鳴沙山月牙泉、塔爾寺、華清池，一站一站去，學內功、識開紅。" +
        "你揀邊把武器就用邊把，唔使中途換。廣場東南馬車夫阿福有車去玉門關；唔想俾錢就出南門，蘭州郊東邊路口自己行過去。",
        [{ label: "接第三章 · 去玉門關", fn: function () {
            setStage(11);
            closeDialogue();
          } },
         { label: "遲啲先", ghost: true, fn: closeDialogue }]);
    } else if (q.stage >= 11 && q.stage <= 18) {
      var hints = { 11: "去玉門關啦，阿福架車喺廣場東南。", 12: "玉門驛站驛丞老馬等緊你，攞補給打聽消息。",
        13: "用自己武器打沙蠍同刀客清路。", 14: "去月牙泉搵阿月學內功。",
        15: "放一次金鐘護體，技能頁二。", 16: "塔爾寺雪猿傀儡，嗰邊開始有人開紅，小心。",
        17: "華清黃虎係頭目，血厚攻高，記得開金鐘、帶藥。", 18: "開紅擊退蒙面人，之後返嚟報喜。" };
      openDialogue("里正周伯", hints[q.stage] || "西行小心啲。", [{ label: "知道啦", fn: closeDialogue }]);
    } else if (q.stage === 19) {
      openDialogue("里正周伯",
        "好！黃虎除咗，蒙面人退咗，你仲學識開紅同收刀。呢度 3000 文、技能點 80，仲有本《吐納回元》送你，另加華清珍寶套自選三件——" +
        "如果已經買咗就折現。惡名記得返城慢慢退，唔好變紅名俾捕快追。",
        [{ label: "交第三章 · 領獎勵", fn: function () {
            char.silver += 3000;
            char.skillPoints += 80;
            var tuna = skillState("tuna");
            if (!tuna.manual) { tuna.manual = true; pushChat("[任務] 得到《吐納回元》秘籍（0 層，去考演武）。"); }
            else char.silver += 800;
            gainExp(5000);
            setStage(20);
            sfx("quest");
            pushChat("[任務] 第三章完成！得到 3000 文、技能點 80、經驗 5000，華清珍寶套自選三件。"); if (typeof mxQGrantHuaqing === "function") mxQGrantHuaqing();
            renderHud(); renderSkills();
            openDialogue("里正周伯", "華清珍寶套五件任揀三件，武器跟你而家把武器。揀好先走，未揀兩件去華清池玉娘度買，或者做支線補。之後想再勁啲，去西南鐵匠鋪搵老魯學打造（新功能引導）。",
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
    if (q.stage === 12) {
      openDialogue("驛丞老馬",
        "里正叫你西行？玉門關風沙大，呢度有補給：金瘡藥、回氣丹各兩支。消息就係——沙蠍會衝鋒，刀客識遠程，關外條路俾佢哋塞住。" +
        "你用自己把" + WEAPON_TYPES[currentWeaponType(char)].name + "清路，打倒沙蠍／刀客 3 隻，之後去鳴沙山月牙泉搵阿月學內功。想試其他武器係自願嘅，商店買裝備換就得，唔係任務。",
        [{ label: "領補給 · 去清路", fn: function () {
            char.potions += 2; char.potionsMp += 2;
            char.quest.kills = 0; setStage(13);
            persist(); renderHud();
            pushChat("[任務] 老馬俾咗補給。西邊商路消息：沙蠍刀客塞路，用自己武器打倒 3 隻。");
            closeDialogue();
          } },
         { label: "遲啲先", ghost: true, fn: closeDialogue }]);
      return;
    }
    if (q.stage < 12) {
      openDialogue("驛丞老馬", "玉門關風沙大。兵器商胡三有弓、暗器同內功秘籍，懸賞榜喺安全區東邊。想換武器自己去商店買，唔使做任務。", [{ label: "知道啦", fn: closeDialogue }]);
      return;
    }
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
function talkYanwu() {
  var q = char.quest;
  if (q.stage === 4) {
    openDialogue("演武使秦教頭",
      "學識《" + starterSkillDef().name + "》啦？好。記住江湖規矩：第一招免費學，之後嘅招，食書只係 0 層，要入演武場考試先學得成。去沈掌櫃買《" + secondSkillDef().name + "》（" + SECOND_QUEST_PRICE + " 文），食咗再嚟搵我登記。",
      [{ label: "完成主線", fn: function () {
          char.silver += 100;
          char.potions += 2;
          gainExp(60);
          setStage(5);
          sfx("quest");
          pushChat("[任務] 第一條主線完成！");
          renderHud();
          openDialogue("演武使秦教頭", "呢 100 文同兩支金瘡藥攞去傍身。儲夠 " + SECOND_QUEST_PRICE + " 文就去買《" + secondSkillDef().name + "》，唔夠就接懸賞、打大呆呆同野狼。",
            [{ label: "多謝教頭", fn: closeDialogue }]);
        } }]);
    return;
  }
  if (q.stage < 4) {
    openDialogue("演武使秦教頭", "想考演武？先跟里正做完主線，學識第一招《" + starterSkillDef().name + "》先。冇招式入場都係白打。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return;
  }
  var record = "考試 " + char.exam.attempts + " 次" +
    (char.exam.best ? "，最佳 " + formatTime(char.exam.best) : "") +
    (char.exam.challengeWins ? "；挑戰勝場 " + char.exam.challengeWins + "，最佳 " + formatTime(char.exam.challengeBest) : "") + "。";
  var pending = pendingExamSkills();
  var opts = pending.map(function (def) {
    var fee = examFeeFor(def.id);
    var wrongWeapon = def.weapon !== "internal" && currentWeaponType(char) !== def.weapon;
    return {
      label: "考《" + def.name + "》" + (def.weapon === "internal" ? "（內功）" : "（" + WEAPON_TYPES[def.weapon].name + "招）") +
        (fee === 0 ? " · 免費" : " · " + fee + " 文") + (wrongWeapon ? " · 要換" + WEAPON_TYPES[def.weapon].name : ""),
      fn: function () { startExamForSkill(def.id); }
    };
  });
   trueExamPending().forEach(function (wt) {
var tdef = skillDef(TRUE_SKILL_OF[wt]);
opts.push({ label: "考真招《真・" + tdef.name + "》（" + WEAPON_TYPES[wt].name + "）· 5000 文" +
(currentWeaponType(char)!== wt? " · 要換" + WEAPON_TYPES[wt].name: ""),
fn: function () { startTrueExam(wt);}});
});
opts.push({ label: "演武挑戰 · 免費（獎 500 文）", fn: function () { startExam(true);}});
  opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
  openDialogue("演武使秦教頭",
    (pending.length
      ? "有 " + pending.length + " 本書等緊考：" + pending.map(function (d) { return "《" + d.name + "》"; }).join("、") +
        "。規矩照舊：限時四波、唔准食藥、黑呆呆回滿。武器招要拎啱武器，內功唔限。"
      : "冇書等考。買咗秘籍食咗係 0 層，返嚟搵我登記先放得出。想試身手就打挑戰模式。") + record,
    opts);
}
function openBountyBoard(note) {
  if (char.quest.stage === 7) {
    setStage(8);
    char.quest.kills = 0;
    note = "里正叫你嚟睇榜？榜上三張任揀一張，接咗先計數。主線另外要打大呆呆 3 隻。";
  }
  var active = bountyDef(char.bounty.activeId);
  var opts = [];
  if (active && char.bounty.progress >= active.need) {
    opts.push({ label: "交榜「" + active.name + "」· 領 " + active.silver + " 文", fn: handInBounty });
  }
  BOUNTY_DEFS.filter(function (b) {
    return zone === "city" ? !b.zone : b.zone === zone;
  }).forEach(function (b) {
    var isActive = active && active.id === b.id;
    opts.push({
      label: (isActive ? "進行中 " : "接榜 ") + b.name + " " + b.lv + " · " +
        (MAP_DEFS[b.zone || "wild"] ? MAP_DEFS[b.zone || "wild"].name : "") + " · " + b.silver + " 文／經驗 " +
        b.exp + "／技能點 " + b.skill + "（有機會跌頭飾／飾物）",
      disabled: !!active,
      fn: function () { acceptBounty(b.id); }
    });
  });
  if (active && char.bounty.progress < active.need) {
    opts.push({ label: "放棄「" + active.name + "」", ghost: true, fn: function () {
      char.bounty.activeId = null; char.bounty.progress = 0;
      persist(); renderTracker();
      openBountyBoard("已放棄懸賞，進度清零。可以再揀過。");
    } });
  }
  opts.push({ label: "離開", ghost: true, fn: closeDialogue });
  var text = (note ? note + " " : "") +
    (active
      ? "進行中：「" + active.name + "」" + active.desc + "（" + Math.min(char.bounty.progress, active.need) + "/" + active.need +
        "），獎勵 " + active.silver + " 文、經驗 " + active.exp + "、技能點 " + active.skill + "。" +
        (char.bounty.progress >= active.need ? "已經打夠，撳交榜領獎。" : "打夠返嚟交榜。")
      : "呢度嘅榜任揀一張，完成交榜即刻可以再接，榜會刷新。邊個地圖嘅榜就去邊度打。");
  openDialogue("懸賞榜", text, opts);
}
function acceptBounty(id) {
  var b = bountyDef(id);
  if (!b || char.bounty.activeId) return;
  char.bounty.activeId = id;
  char.bounty.progress = 0;
  sfx("quest");
  pushChat("[懸賞] 接咗「" + b.name + "」：" + b.desc + "。");
  persist(); renderTracker();
  openBountyBoard("接咗「" + b.name + "」。" + b.desc + "，目標喺" +
    (MAP_DEFS[b.zone || "wild"] ? MAP_DEFS[b.zone || "wild"].name : "野外") +
    "。獎勵 " + b.silver + " 文、經驗 " + b.exp + "、技能點 " + b.skill +
    "，另有機會跌合等級頭飾／飾物。打夠返任何懸賞榜交榜。");
}
function handInBounty() {
  var b = bountyDef(char.bounty.activeId);
  if (!b || char.bounty.progress < b.need) return;
  char.silver += b.silver;
  char.skillPoints += b.skill;
   var bountyLv = parseInt((b.lv.match(/\d+/) || ["1"])[0], 10);
var bountyStone = bountyLv >= 18? "enh3": bountyLv >= 11? "enh2": "enh1";
  addMat(bountyStone, 1);
  var bountyStone2 = Math.random() < 0.35
    ? COMBINE_STONE_IDS[Math.floor(Math.random() * COMBINE_STONE_IDS.length)] : null;
  if (bountyStone2) addMat(bountyStone2, 1);
  var bountyGear = null;
  if (Math.random() < (b.need === 1 ? 0.6 : 0.25)) {
    var bSlot = Math.random() < 0.5 ? "head" : "trinket";
    bountyGear = mx15GiveGear(char, mx15GearForLevel(bSlot, Math.max(5, bountyLv)), 0) ||
      mx15GiveGear(char, mx15GearForLevel(bSlot === "head" ? "trinket" : "head", Math.max(5, bountyLv)), 0);
  }
  char.bounty.completions[b.id] = (char.bounty.completions[b.id] || 0) + 1;
  char.bounty.activeId = null;
  char.bounty.progress = 0;
  gainExp(b.exp);
  sfx("coin");
  pushChat("[懸賞] 「" + b.name + "」完成，得到 " + b.silver + " 文、經驗 " + b.exp + "、技能點 " + b.skill +
    "、" + MAT_DEFS[bountyStone].name + " ×1" +
    (bountyStone2 ? "、" + MAT_DEFS[bountyStone2].name + " ×1" : "") +
    (bountyGear ? "、" + GEAR_DEFS[bountyGear.def].name + "（入背包）" : "") + "。");
  if (bountyGear) showToast("懸賞獎勵：" + GEAR_DEFS[bountyGear.def].name + " 入咗背包", 3800);
  persist(); renderHud(); renderTracker();
  openBountyBoard("交榜完成，獎勵收好。榜已刷新，可以再接。");
}
function openShop(note) { openGenericShop("書籍商人沈掌櫃", note); }
function buyManual() {
  var def = starterSkillDef(), st = skillState(def.id);
  if (st.layer > 0) { openShop("你已經學識《" + def.name + "》啦，唔使再買。"); return; }
  if (char.silver < MANUAL_PRICE) {
    sfx("hurt");
    openShop("銀兩唔夠，秘籍要 " + MANUAL_PRICE + " 文，你得 " + char.silver + " 文。");
    return;
  }
  char.silver -= MANUAL_PRICE;
  st.manual = true; st.layer = 1; st.exp = 0;
  syncLegacySkills(char);
  if (char.quest.stage === 3) setStage(4);
  sfx("level");
  pushChat("[系統] 學識《" + def.name + "》1 層！");
  showToast("學識《" + def.name + "》1 層！", 3200);
  persist(); renderHud(); renderSkills();
  openShop("好眼光！《" + def.name + "》即刻學識。");
}
function buyFuryManual() {
  var def = secondSkillDef(), st = skillState(def.id);
  if (st.manual) { openShop("你已經食咗《" + def.name + "》，去考演武啦。"); return; }
  if (char.silver < SECOND_QUEST_PRICE) {
    sfx("hurt");
    openShop("銀兩唔夠，《" + def.name + "》要 " + SECOND_QUEST_PRICE + " 文，你得 " + char.silver +
      " 文。接懸賞、打大呆呆同野狼儲吓先。");
    return;
  }
  char.silver -= SECOND_QUEST_PRICE;
  st.manual = true; st.layer = 0; st.exp = 0;
  syncLegacySkills(char);
  sfx("level");
  pushChat("[系統] 食咗《" + def.name + "》秘籍，而家 0 層：記得口訣，但放唔出。要去秦教頭考演武。");
  showToast("《" + def.name + "》0 層 · 去考演武", 3600);
  persist(); renderHud(); renderSkills(); renderTracker();
  openShop("書你食咗啦，不過講明：0 層放唔出，去振威武館搵秦教頭登記演武。");
}
function buyPotion() {
  if (char.silver < POTION_PRICE) {
    sfx("hurt");
    openShop("銀兩唔夠，金瘡藥要 " + POTION_PRICE + " 文。");
    return;
  }
  char.silver -= POTION_PRICE;
  char.potions++;
  sfx("coin");
  persist(); renderHud(); renderSkills();
  openShop("金瘡藥一支，收好。打怪嗰陣撳技能格三或者 Q。演武場入面唔准食。");
}
function buyMpPotion() {
  if (char.silver < MP_POTION_PRICE) {
    sfx("hurt");
    openShop("銀兩唔夠，回氣丹要 " + MP_POTION_PRICE + " 文。");
    return;
  }
  char.silver -= MP_POTION_PRICE;
  char.potionsMp++;
  sfx("coin");
  persist(); renderHud(); renderSkills();
  openShop("回氣丹一支，收好。內力唔夠撳技能格四或者 E。演武場入面唔准食。");
}
function buyGear(defId) {
  var def = GEAR_DEFS[defId];
  if (!def || char.gear.some(function (g) { return g.def === defId; })) { openShop("呢件你已經有啦。"); return; }
  if (char.gear.length >= 30) { openShop("背包裝備滿咗，先賣走啲唔用嘅。"); return; }
  if (char.silver < def.price) {
    sfx("hurt");
    openShop("銀兩唔夠，" + def.name + "要 " + def.price + " 文，你得 " + char.silver + " 文。");
    return;
  }
  var oldGear = equippedGear(char, def.slot);
  char.silver -= def.price;
  var g = makeGear(defId);
  char.gear.push(g);
  char.equipped[def.slot] = g.uid;
  sfx("coin");
  pushChat("[背包] 買咗" + def.name + "並即刻裝備（" + gearDesc(def) + "）。" +
    (oldGear ? "舊裝備《" + gearDisplayName(oldGear) + "》仲喺背包，隨時換得返。" : ""));
  hudCache = "";
  persist(); renderHud(); renderSkills();
  openShop(def.name + "買好，已經幫你裝備咗。" + gearDesc(def) + "。" +
    (oldGear ? "舊裝備《" + gearDisplayName(oldGear) + "》仲喺背包，唔會唔見，開背包撳「裝備」就換得返。" : ""));
}
function sellAllUnequipped(confirmed) {
  var sellable = char.gear.filter(function (g) { return char.equipped[GEAR_DEFS[g.def].slot] !== g.uid; });
  if (!sellable.length) { openShop("冇未裝備裝備可賣。"); return; }
  var total = sellable.reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
  if (!confirmed) {
    openDialogue("書籍商人沈掌櫃",
      "真係賣走全部 " + sellable.length + " 件未裝備裝備？包括：" +
      sellable.slice(0, 8).map(function (g) { return "《" + gearDisplayName(g) + "》"; }).join("、") +
      (sellable.length > 8 ? " 等" : "") +
      "。賣咗就冇得換返，合共 +" + total + " 文。",
      [{ label: "確認賣走 " + sellable.length + " 件 · +" + total + " 文",
         fn: function () { sellAllUnequipped(true); } },
       { label: "唔賣，留返換武器", ghost: true, fn: function () { openShop("好，裝備留返喺背包。"); } }]);
    return;
  }
  char.gear = char.gear.filter(function (g) { return char.equipped[GEAR_DEFS[g.def].slot] === g.uid; });
  char.silver += total;
  sfx("coin");
  pushChat("[背包] 賣走 " + sellable.length + " 件未裝備裝備，得到 " + total + " 文。");
  persist(); renderHud();
  openShop("收好，賣裝備得 " + total + " 文。");
}

els.talkBtn.addEventListener("click", function () {
  if (nearNpc) talkTo(nearNpc);
});
// fx3-119：聊天記錄框常駐顯示，入 game 即畫一次（之後 pushChat 即時更新＋逐條高亮）
renderChat();

// ---------- 演武場 ----------
function startExam(challenge) {
  if (!char || dead || zone === "arena") return;
  if (!challenge) { startExamForSkill(secondSkillDef().id); return; }
  var fee = 0;
  if (char.silver < fee) {
    sfx("hurt");
    openDialogue("演武使秦教頭",
      "考試費要 " + fee + " 文，你得 " + char.silver + " 文，唔夠。去接懸賞或者打大呆呆儲夠再嚟，唔好賒數。",
      [{ label: "儲夠再嚟", fn: closeDialogue }]);
    return;
  }
  char.silver -= fee;
  char.exam.attempts++;
  closeDialogue();
  setPanel(false);
  wildMonsters = monsters;
  monsters = [];
  zone = "arena";
  player.x = 1200; player.y = 1000; player.facing = "up";
  unstuckPlayer();
  var d = derived(char);
  char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
  examState = {
    challenge: !!challenge, skillId: null, wave: 0, totalWaves: 4,
    timeLeft: challenge ? 120 : 150, elapsed: 0, finished: false, fee: fee
  };
  clearTarget(); autoAtk = false; sitting = false;
  whirlCd = 0; furyCd = 0; portalCd = 2;
  cam.snapped = false;
  sfx("gong");
  pushChat("[演武] " + (challenge ? "挑戰模式" : "考試") + "開始：限時 " +
    formatTime(examState.timeLeft) + "，四波呆呆，唔准食藥。黑呆呆回滿，其他色回四成。");
  spawnExamWave(1);
  persist(); renderAll(); layout();
}
function spawnExamWave(wave) {
  if (!examState) return;
  examState.wave = wave;
  var hard = examState.challenge;
  var id = wave * 100;
  var specs = [];
  if (wave === 1) {
    specs = [
      ["small", "green", "綠呆呆", 820, 700], ["small", "green", "綠呆呆", 1580, 700],
      ["small", "green", "綠呆呆", 980, 520], ["small", "green", "綠呆呆", 1420, 520]
    ];
  } else if (wave === 2) {
    specs = [
      ["small", "purple", "紫呆呆", 760, 640], ["small", "purple", "紫呆呆", 1640, 640],
      ["small", "purple", "紫呆呆", 1200, 470], ["small", "black", "黑呆呆", 1200, 790]
    ];
  } else if (wave === 3) {
    specs = [
      ["big", "red", "紅大呆呆", 780, 600], ["big", "red", "紅大呆呆", 1620, 600],
      ["small", "blue", "藍呆呆", 1020, 800], ["small", "blue", "藍呆呆", 1380, 800],
      ["small", "black", "黑呆呆", 1200, 470]
    ];
  } else {
    specs = [
      ["big", "gold", "演武大呆呆", 1200, 580],
      ["small", "purple", "紫呆呆", 820, 780], ["small", "purple", "紫呆呆", 1580, 780],
      ["small", "black", "黑呆呆", 1200, 920]
    ];
  }
  monsters = specs.map(function (sp) {
    var big = sp[0] === "big";
    var hp = sp[1] === "gold" ? 560 : big ? 300 : sp[1] === "black" ? 150 : sp[1] === "purple" ? 145 : sp[1] === "blue" ? 135 : 95;
    var atk = sp[1] === "gold" ? 25 : big ? 20 : sp[1] === "purple" ? 13 : 11;
    if (hard) { hp = Math.round(hp * 1.35); atk = Math.round(atk * 1.22); }
     var examDef = examState.skillId? skillDef(examState.skillId): null;
if (examState.trueWeapon) { hp = Math.round(hp * 3.4); atk = Math.round(atk * 2.1);}
if (examDef) {
      var tierMult = [0, 0.85, 1.05, 1.3, 1.62, 1.98][examDef.tier] || 1;
      hp = Math.round(hp * tierMult);
      atk = Math.round(atk * (0.9 + examDef.tier * 0.12));
    }
    return monster(id++, sp[0], sp[3], sp[4], {
      name: sp[2], color: sp[1], big: big,
       lv: examState.trueWeapon? 34: sp[1] === "gold"? 10: big? 8: 6,
      hp: hp, atk: atk, exp: 0, arena: true, aggro: true,
      restore: sp[1] === "black" ? 1 : 0.4,
      speed: big ? 98 : 116, aggroRange: 9999
    });
  });
  clearTarget();
  sfx("gong");
  showToast("演武第 " + wave + " 波" + (wave === 4 ? " · 演武大呆呆出場" : ""), 2600);
  pushChat("[演武] 第 " + wave + "/" + examState.totalWaves + " 波開始。");
  renderTracker(); renderTarget();
}
function checkExamWave() {
  if (!examState || examState.finished || zone !== "arena") return;
  if (monsters.some(function (m) { return !m.dead; })) { renderTracker(); return; }
  if (examState.wave >= examState.totalWaves) {
    finishExam(true, "clear");
  } else {
    spawnExamWave(examState.wave + 1);
  }
}
function finishExam(passed, reason) {
  if (!examState || examState.finished) return;
  examState.finished = true;
  examState.passed = !!passed;
  var challenge = examState.challenge;
  var elapsed = examState.elapsed;
  var title, text;
  autoAtk = false; sitting = false; clearTarget();
  if (passed) {
    if (challenge) {
      char.silver += 500;
      char.skillPoints += 25;
      char.exam.challengeWins++;
      if (!char.exam.challengeBest || elapsed < char.exam.challengeBest) char.exam.challengeBest = Math.round(elapsed);
      title = "演武挑戰通過";
      text = "四波全清，用時 " + formatTime(elapsed) + "。獎勵 500 文、技能點 25。" +
        "最佳挑戰時間 " + formatTime(char.exam.challengeBest) + "。";
      pushChat("[演武] 挑戰通過，用時 " + formatTime(elapsed) + "，得到 500 文、技能點 25。");
    } else if (examState.trueWeapon) {
var twt = examState.trueWeapon;
var tdef2 = skillDef(TRUE_SKILL_OF[twt]);
m7().trueSkills[twt] = true;
m7().trueManuals[twt] = true;
if (!char.exam.best || elapsed < char.exam.best) char.exam.best = Math.round(elapsed);
title = "真招學成";
text = "四波全清，用時 " + formatTime(elapsed) + "。《真・" + tdef2.name + "》學成：同一格，傷害 +45%、距離更遠、段數更多，層數照練。";
pushChat("[真招] 《真・" + tdef2.name + "》學成！第五招已經係真招，同一格放得出。");
} else {
var sid = examState.skillId || secondSkillDef().id;
      var sdef = skillDef(sid);
      var st = skillState(sid);
      st.layer = Math.max(1, st.layer);
      syncLegacySkills(char);
      char.exam.passed = true;
      if (!char.exam.best || elapsed < char.exam.best) char.exam.best = Math.round(elapsed);
      if (sid === secondSkillDef().id && char.quest.stage === 5) char.quest.stage = 6;
      title = "演武通過";
      text = "四波全清，用時 " + formatTime(elapsed) + "。《" + sdef.name + "》正式學成，升為 1 層。" +
        sdef.desc.replace(/要考演武。?$/, "") +
        (char.quest.stage === 6 ? " 返去向里正周伯報喜啦。" : " 換啱武器，技能頁就放得出。");
      pushChat("[演武] 考試通過！《" + sdef.name + "》1 層，用時 " + formatTime(elapsed) + "。");
    }
    sfx("level");
  } else {
    var reasonText = reason === "timeout" ? "時間到，未清晒四波。" :
      reason === "death" ? "你喺場入面倒下咗。" :
      reason === "abandon" ? "你離場棄權。" : "未通過。";
    title = challenge ? "演武挑戰失敗" : "演武未通過";
    text = reasonText + "用時 " + formatTime(elapsed) + "，打到第 " + examState.wave + " 波。" +
      (challenge ? "挑戰唔收費，休息好再嚟。" :
         examState.fee > 0? "今次考試費 " + examState.fee + " 文已扣。再考要再交 " +
(examState.trueWeapon? 5000: examState.skillId? examFeeFor(examState.skillId): EXAM_RETRY_FEE) + " 文。":
          "第一次考試免費。再考要交 " + (examState.skillId ? examFeeFor(examState.skillId) : EXAM_RETRY_FEE) + " 文。") +
      "記住：黑呆呆回滿，其他色回四成；群攻清群，普攻補刀，唔好浪費內力。";
    pushChat("[演武] " + title + "：" + reasonText);
    sfx("die");
  }
  var d = derived(char);
  if (passed || reason !== "death") {
    char.hp = Math.max(char.hp, d.maxHp * 0.5);
  } else {
    char.hp = d.maxHp * 0.5;
  }
  char.shield = Math.max(char.shield, d.maxSh * 0.5);
  char.mp = Math.max(char.mp, d.maxMp * 0.5);
  $("examResultTitle").textContent = title;
  $("examResultText").textContent = text;
  persist(); renderAll(); layout();
}
function returnFromExam() {
  if (wildMonsters) monsters = wildMonsters;
  zoneMonsters.city = zoneMonsters.city || monsters;
  wildMonsters = null;
  examState = null;
  zone = "city";
  player.x = ARENA_EXIT.x; player.y = ARENA_EXIT.y; player.facing = "up";
  unstuckPlayer();
  dead = false; sitting = false; autoAtk = false;
  clearTarget();
  cam.snapped = false; portalCd = 1;
  persist(); renderAll(); layout();
  showToast("返到蘭州城 · 振威武館", 2400);
}
$("examReturnBtn").addEventListener("click", function () {
  sfx("click");
  returnFromExam();
});

// ---------- combat ----------
function isJianghuPerson(m) {
  return !!(m && !m.duelist && (m.hero || m.type === "jianghu" || m.behavior === "human"));
}
function canAutoSelect(m) { return !!(m && !m.dead && !isJianghuPerson(m)); }
var manualTarget = false;
function clearTarget() {
  if (target) target.isTarget = false;
  target = null; manualTarget = false;
  renderTarget();
}
function lockTarget(m, manual) {
  var keepManual = !!(m && m === target && manualTarget);
  if (target) target.isTarget = false;
  target = m; manualTarget = !!manual || keepManual;
  if (m) m.isTarget = true;
  renderTarget();
}
function nearestMonster(range) {
  var best = null, bestD = range;
  monsters.forEach(function (m) {
    if (!canAutoSelect(m)) return; // 江湖人永不自動選擇，開紅後都要玩家自己點選
    var d = Math.hypot(m.x - player.x, m.y - player.y);
    if (d < bestD) { bestD = d; best = m; }
  });
  return best;
}
// 自動選怪優先：主線任務目標 > 懸賞目標 > 最近怪獸。江湖人永不入選（開紅都一樣，要自己點）。
function questTargetTypes() {
  var main = [];
  if (!char) return { main: main, bounty: [] };
  var st = char.quest.stage;
  if (st < 20) {
    main = { 1: ["small"], 8: ["big"], 13: ["scorpion", "bandit"],
      16: ["snowape", "puppet", "crow"], 17: ["tiger"] }[st] || [];
  } else if (typeof m7 === "function" && m7().ch6 >= 1 && m7().ch6 <= 15) {
    main = { 2: ["mogaoyao", "feitian", "feitianpuppet"], 3: ["heijishizhe"],
      5: ["muren", "luohan", "shandao_tiger"], 6: ["damoying"],
      9: ["shiyuan", "yunhaiying", "fengchan"], 10: ["taishanjun"],
      11: ["baima_puppet", "zhongloubat", "foguang"], 12: ["baimashenju"],
      13: ["haichaoxie", "yugang", "zhenzhu"], 14: ["heijizhenshen"] }[m7().ch6] || [];
  } else if (typeof m6 === "function") {
    main = { 4: ["riverbandit", "carp"], 5: ["ghost"],
      6: ["qinshibing", "qincaster", "qinbat"], 7: ["xingtian"],
      8: ["longmenape", "longmenbandit", "waterdragon"], 9: ["dwarf"] }[m6().ch5] || [];
  }
  var b = bountyDef(char.bounty.activeId), bounty = [];
  if (b && char.bounty.progress < b.need && b.type !== "hero" && b.type !== "jianghu")
    bounty = [b.type];
  return { main: main, bounty: bounty };
}
function questTargetRank(m) {
  var q = questTargetTypes();
  if (q.main.indexOf(m.type) >= 0) return 0;
  if (q.bounty.indexOf(m.type) >= 0) return 1;
  return 2;
}
// 由 (x,y) 揀：任務目標（questRange 內）優先，其次最近（nearRange 內）。
// opts.ordinaryOnly = 自動戰鬥用，連頭目都唔揀（頭目人手打）。
function pickAutoTargetFrom(x, y, questRange, nearRange, opts) {
  opts = opts || {};
  var best = null, bestRank = 3, bestD = Infinity;
  monsters.forEach(function (m) {
    if (!canAutoSelect(m)) return;
    if (opts.ordinaryOnly && m.boss) return;
    if (opts.filter && !opts.filter(m)) return;
    var d = Math.hypot(m.x - x, m.y - y), rank = questTargetRank(m);
    var limit = rank < 2 ? questRange : nearRange;
    if (d > limit) return;
    if (rank < bestRank || (rank === bestRank && d < bestD)) {
      best = m; bestRank = rank; bestD = d;
    }
  });
  return best;
}
function pickAutoTarget(questRange, nearRange, opts) {
  return pickAutoTargetFrom(player.x, player.y, questRange, nearRange, opts);
}
function faceToward(x, y) {
  var dx = x - player.x, dy = y - player.y;
  player.facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  return Math.atan2(dy, dx);
}
function addFloater(x, y, text, color, size) {
  if (!settings.damageNumbers) return;
  floaters.push({ x: x + (Math.random() - 0.5) * 22, y: y, text: text, color: color,
    life: 0, max: 0.95, size: size || 21 });
}

// ===== 招式特效 v2（batch3b-24 玩家六武器；batch3b-25 敵方預警＋隊友＋怪物命中同步）=====
// 文法六形：bolt 直線彈／zone 掌風圈／circle 圓斬／beam 槍芒／shield 護體／dash 位移。
// 白芯＋代表色光暈、內透外實、暗色描邊、友方十字記號、敵方紅色鋸齒邊（唔靠顏色分敵我）；
// 傷害喺命中幀先判定，目標走開可落空；Boss／江湖人／頭目大招先出鋸齒預警（0.6–1 秒）先落傷害。
// 數值平衡（經驗／金錢／傷害曲線／冷卻／內力）同存檔 key 全部唔郁。
var MXFX_WEAPON = {
  blade: { color: "#d63a2e", form: "circle" },  // 刀：硃砂紅 · 圓斬
  sword: { color: "#35a7e8", form: "bolt" },    // 劍：劍氣藍 · 直線彈
  spear: { color: "#f0a51c", form: "beam" },    // 槍：槍芒金 · 光束
  fist:  { color: "#e07b24", form: "zone" },    // 拳：掌風橙 · 圈
  bow:   { color: "#63b83a", form: "bolt" },    // 弓：獵弓綠 · 直線彈
  dart:  { color: "#9a6ae0", form: "bolt" }     // 暗器：追魂紫 · 直線彈
};
var mxFxQueue = [], mxFxWindups = [], mxFxMissAt = 0;
function mxFxSaver() { return settings.quality === "saver"; }
function mxFxCap() { return mxFxSaver() ? 90 : 220; }
function mxFxParticle(p) {
  if (particles.length >= mxFxCap()) particles.splice(0, particles.length - mxFxCap() + 1);
  particles.push(p);
}
function mxFxColor(def) {
  if (def && def.weapon && MXFX_WEAPON[def.weapon]) return MXFX_WEAPON[def.weapon].color;
  if (def && def.element && ELEMENTS[def.element]) return ELEMENTS[def.element].color;
  return (def && def.color) || "#f2d16b";
}
function mxFxForm(def) {
  switch (def.kind) {
    case "aoe": return def.weapon === "fist" ? "zone" : "circle";
    case "dash": return "dash";
    case "volley": case "dot": case "slow": return "bolt";
    case "buff": case "regen": return "shield";
    case "multi": return def.weapon === "sword" ? "bolt" : "circle";
    case "stun": return def.weapon === "spear" ? "beam" : (def.range > 220 ? "bolt" : "circle");
    default: return "circle";
  }
}
function mxFxWindupTime(def) {
  var base = def.tier <= 1 ? 0.15 : def.tier === 2 ? 0.25 : 0.35;
  var w = def.weapon && WEAPON_TYPES[def.weapon];
  return Math.round(base * (w && w.wind ? w.wind : 1) * 1000) / 1000;
}
// ===== 攻擊節奏（普攻即時、技能前搖）＋ v3 六武器間隔 =====
// 玩家普攻撳掣即揮、命中幀（0.09s）結算，唔加前搖；間隔即 v3 確認值逐武器固定。
// 技能前搖分階（0.15/0.25/0.35）再乘武器前搖倍率。
var MX_BASIC_BASE = { fist: 0.70, dart: 0.80, sword: 0.85, spear: 0.98, blade: 1.02, bow: 1.05 };
function mxBasicInterval(wt, agi, comboIdx) {
  return MX_BASIC_BASE[wt] || 0.85; // v3：間隔即確認值，逐武器固定
}
// 敵人普攻間隔（揮斬弧光即時出，0.14s 命中幀，唔加長前搖；大招鋸齒預警不變）
// fx3-6 再調慢約一成：普通怪 2.05–2.30s／大怪 1.90–2.10s／狼 1.85–2.05s
// 頭目 Boss 1.50–1.65s／江湖人 1.45–1.60s；遠程 2.45s／法系 3.0s
function mxEnemyBasicRange(m) {
  if (!m) return [2.05, 2.30];
  if (m.boss) return [1.50, 1.65];
  if (m.type === "jianghu" || m.type === "hero" || m.hero) return [1.45, 1.60];
  if (m.type === "wolf") return [1.85, 2.05];
  if (m.big) return [1.90, 2.10];
  return [2.05, 2.30];
}
function mxEnemyShootInterval(m) {
  if (m && m.boss) return 2.15;
  if (m && (m.hero || m.type === "jianghu" || m.type === "hero")) return 2.2;
  return m && m.behavior === "caster" ? 3.0 : 2.45;
}
function mxEnemyBasicInterval(m) {
  var r = mxEnemyBasicRange(m);
  return r[0] + Math.random() * (r[1] - r[0]);
}
// 隊友普攻同步拉長：1.25–1.55s（每四下招式前搖 0.25s 不變）；醫者近身還手 1.7s
var MX_MATE_BASIC_RANGE = [1.25, 1.55];
function mxMateBasicInterval() {
  return MX_MATE_BASIC_RANGE[0] +
    Math.random() * (MX_MATE_BASIC_RANGE[1] - MX_MATE_BASIC_RANGE[0]);
}
function mxPacingState() {
  var agi = char ? char.stats.agi : 8;
  var wt = char ? currentWeaponType(char) : "blade";
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var weapons = {};
  WEAPON_ORDER.forEach(function (w) {
    weapons[w] = { base: MX_BASIC_BASE[w], range: WEAPON_TYPES[w].range,
      dmg: WEAPON_TYPES[w].dmg, wind: WEAPON_TYPES[w].wind,
      interval: r2(mxBasicInterval(w, agi, 0)),
      combo: [0, 1, 2].map(function (c) { return r2(mxBasicInterval(w, agi, c)); }),
      capped: r2(mxBasicInterval(w, 9999, 0)) };
  });
  return { version: window.BUILD_VERSION, agi: agi, weapon: wt,
    playerBasic: weapons[wt], weapons: weapons,
    atkCd: r2(atkCd), combo: combo,
    enemyBasic: { normal: mxEnemyBasicRange({}), big: mxEnemyBasicRange({ big: true }),
      wolf: mxEnemyBasicRange({ type: "wolf" }), boss: mxEnemyBasicRange({ boss: true }),
      jianghu: mxEnemyBasicRange({ type: "jianghu" }),
      ranged: 2.2, caster: 2.7, guard: 1.5, swingHitDelay: 0.14 },
    mateBasic: MX_MATE_BASIC_RANGE.slice(), mateHealPoke: 1.7,
    skillWindups: [1, 2, 3].map(function (t) { return mxFxWindupTime({ tier: t, weapon: wt }); }),
    windupByWeapon: (function () { var o = {}; WEAPON_ORDER.forEach(function (w) {
      o[w] = [1, 2, 3].map(function (t) { return mxFxWindupTime({ tier: t, weapon: w }); }); }); return o; })() };
}
function mxFxDelay(t, fn) { mxFxQueue.push({ t: t, fn: fn }); }
function mxFxStartWindup(def, angle, onRelease, opts) {
  opts = opts || {};
  var dur = opts.dur || mxFxWindupTime(def);
  var ranged = def.weapon === "bow" || def.weapon === "dart" ||
    def.kind === "volley" || def.kind === "dot" || def.kind === "slow";
  var step = opts.step != null ? opts.step : (def.kind === "buff" || def.kind === "regen") ? 0 :
    (ranged ? 10 : 16) + (def.tier >= 3 ? 10 : def.tier === 2 ? 5 : 0);
  mxFxWindups.push({ t: 0, dur: dur, color: opts.color || mxFxColor(def),
    form: opts.form || mxFxForm(def), angle: angle, tier: def.tier || 1,
    step: step, moved: 0, spawn: 0, sid: opts.sid || def.id,
    follow: opts.follow || null, hostile: !!opts.hostile });
  mxFxDelay(dur, onRelease);
}
function mxFxMiss(x, y) {
  var nowMs = performance.now();
  if (nowMs - mxFxMissAt < 260) return;
  mxFxMissAt = nowMs;
  addFloater(x, y - 84, "落空", "#cfc4ae", 18);
}
function mxFxReleaseAt(x, y, form, color, angle, range, tx, ty, full, hostile, half) {
  effects.push({ kind: "v2", form: form, color: color, x: x, y: y,
    angle: angle, range: range || 120, tx: tx, ty: ty, full: !!full, half: half,
    hostile: !!hostile, life: 0, max: form === "shield" ? 0.55 : 0.4 });
}
function mxFxRelease(form, color, angle, range, tx, ty, full, half) {
  mxFxReleaseAt(player.x, player.y - 34, form, color, angle, range, tx, ty, full, false, half);
}
// fx3-17 普攻特效按武器特性：暗器即時細閃、弓箭影直線、刀短弧、劍窄直線、
// 槍長窄槍芒、拳細圈。唔再用武器距離做弧半徑（暗器 290 變巨弧似範圍攻）。
function mxBasicFx(wt, color, ang, tgt) {
  if (wt === "dart") { mxFxImpact(tgt, color, false,
    { basicHit: true }); return; } // fx3-175 普攻命中唔畫圓圈
  if (wt === "bow") return; // 箭矢本身就係特效，命中細閃
  // fx3-23：有武器圖嘅槍改用武器圖揮動（drawBlade 畫），唔再出光柱；
  // 冇圖嘅槍用窄 bolt 代替粗 beam，長度收細；刀劍拳範圍一併收細，唔好過粗。
  if (wt === "spear" && weaponSwingSrc(wt)) return;
  if (wt === "blade") mxFxRelease("circle", color, ang, 96, tgt.x, tgt.y - 36, false, 0.8);
  else if (wt === "sword") mxFxRelease("bolt", color, ang, 92, tgt.x, tgt.y - 36, false);
  else if (wt === "spear") mxFxRelease("bolt", color, ang, 84, tgt.x, tgt.y - 36, false);
  else if (wt === "fist") mxFxRelease("zone", color, ang, 64, tgt.x, tgt.y - 36, false, 0.85);
}
function mxFxImpact(m, color, big, opts) {
  opts = opts || {};
  effects.push({ kind: "v2", form: "impact", color: opts.fxTrue ? "#f2d16b" : (color || "#ffffff"),
    x: m.x, y: m.y - 36, angle: 0, range: opts.fxTrue ? 88 : big ? 64 : 44,
    layer: opts.fxLayer || 0, trueHit: !!opts.fxTrue, life: 0, max: 0.26 });
  var n = (mxFxSaver() ? 3 : (big ? 10 : 6)) + Math.min(10, opts.fxLayer || 0) +
    (opts.fxTrue ? (mxFxSaver() ? 6 : 16) : 0);
  for (var i = 0; i < n; i++) {
    var a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * (opts.fxTrue ? 260 : 150);
    mxFxParticle({ x: m.x, y: m.y - 36, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
      life: 0, max: 0.38, kind: "burst",
      color: opts.fxTrue ? (i % 2 ? "#c0392b" : "#f2d16b") : (color || "#f2d16b") });
  }
}
function mxFxAim(x, y, m, speed) {
  var dist = Math.hypot(m.x - x, (m.y - 36) - y);
  var t = dist / Math.max(1, speed);
  var vx = m.mxVx || 0, vy = m.mxVy || 0;
  var cap = (m.speed || 120) * 1.25, vm = Math.hypot(vx, vy);
  if (vm > cap) { vx = vx / vm * cap; vy = vy / vm * cap; }
  return { x: m.x + vx * t * 0.85, y: (m.y - 36) + vy * t * 0.85 };
}

// ===== 招式特效 v3（fx3-1）：六武器技能形狀分化，判定形狀＝特效形狀，命中幀同步 =====
// 劍 劍氣／劍陣圈／穿身；刀 旋風圓斬／重弧／三段旋；槍 直線槍芒／橫掃／衝刺貫穿；
// 拳 近身爆發（連擊）／掌風圈；弓 三連箭／箭雨兩段／貫穿箭；暗器 五鏢齊發／扇形散射／十二鏢散射。
// 四、五階係同形強化版。層數光環細微漸變；真技金紅雙環＋全屏閃光＋衝擊波＋大字＋大震屏。
var MXFX3_SHAPES = {
  cangsong: { shape: "boltLine", label: "劍氣", hits: 3, width: 64 },
  yuemi: { shape: "zone", label: "劍陣圈", radius: 165 },
  sanyan: { shape: "dashThrough", label: "穿身", hits: 5, firstPer: 0.62, extraPer: 0.62 },
  liuxing: { shape: "boltLine", label: "劍氣連發", hits: 6, width: 64 },
  tianwai: { shape: "dashThrough", label: "穿身", hits: 1, firstPer: 0.5, extraPer: 0.3 },
  whirl: { shape: "spin", label: "旋風圓斬" },
  fury: { shape: "fan", label: "重弧", half: 1.0 },
  pojun: { shape: "spinDash", label: "三段旋", hits: 3, per: 0.4, radius: 155 },
  duanlang: { shape: "spin", label: "旋風圓斬" },
  kuanglong: { shape: "spinDash", label: "三段旋", hits: 3, per: 0.32, radius: 170 },
  hengsao: { shape: "fan", label: "橫掃", half: 1.25 },
  wulong: { shape: "fan", label: "橫掃", half: 1.05 },
  fengchi: { shape: "dashPierce", label: "衝刺貫穿", hits: 3, firstPer: 0.34, extraPer: 0.22 },
  dushe: { shape: "beamLine", label: "直線槍芒", width: 72 },
  huima: { shape: "dashPierce", label: "衝刺貫穿", hits: 4, firstPer: 0.34, extraPer: 0.22 },
  yeqiu: { shape: "combo", label: "近身爆發", hits: 4 },
  chuanshaolin: { shape: "palmZone", label: "掌風圈", radius: 140, offset: 90 },
  luohan: { shape: "palmZone", label: "掌風圈", radius: 155, offset: 60 },
  fenjin: { shape: "combo", label: "六連擊", hits: 6, per: 0.24 },
  xianglong: { shape: "palmZone", label: "掌風圈", radius: 200, offset: 70 },
  chuanyun: { shape: "pierceArrow", label: "貫穿箭", hits: 1 },
  lianzhu: { shape: "tripleArrow", label: "三連箭", hits: 3 },
  baoyu: { shape: "rain", label: "箭雨兩段", radius: 165, waves: 2, perWave: 1.7 },
  luori: { shape: "pierceArrow", label: "貫穿箭", hits: 2, spread: 0.09 },
  yishe: { shape: "rain", label: "箭雨兩段", radius: 185, waves: 2, perWave: 2.4 },
  qiyue: { shape: "darts", label: "五鏢齊發", hits: 5, per: 0.3, fanHalf: 0.34 },
  yinan: { shape: "fanDash", label: "扇形散射", hits: 7, per: 0.28, fanHalf: 0.55 },
  pohun: { shape: "darts", label: "五鏢齊發", hits: 5, per: 0.3, fanHalf: 0.3 },
  mantian: { shape: "darts", label: "扇形散射", hits: 7, per: 0.55, fanHalf: 0.58 },
  kongque: { shape: "darts", label: "十二鏢散射", hits: 12, per: 0.26, fanHalf: 0.62 }
};
function mxFx3Shape(def) { return def && MXFX3_SHAPES[def.id] || null; }
function mxFx3AuraLayer() {
  if (!char || !char.skills) return 0;
  var wt = currentWeaponType(char), best = 0;
  SKILL_DEFS.forEach(function (def) {
    if (def.weapon !== wt) return;
    var st = char.skills[def.id];
    if (st && st.layer > best) best = st.layer;
  });
  return Math.min(10, best);
}
function mxFx3TrueActive() {
  if (!char || !char.m7 || !char.m7.trueSkills) return false;
  return !!char.m7.trueSkills[currentWeaponType(char)];
}
function mxFx3DrawAura(time) {
  if (!char || dead) return;
  var layer = mxFx3AuraLayer(), isTrue = mxFx3TrueActive();
  if (layer <= 0 && !isTrue) return;
  var wt = currentWeaponType(char);
  var col = MXFX_WEAPON[wt] ? MXFX_WEAPON[wt].color : "#f2d16b";
  ctx.save();
  ctx.lineCap = "round";
  if (layer > 0) {
    // 層數細微：光環隨層數漸亮漸大，唔跳變；10 層加金邊
    var r = 34 + layer * 1.7;
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.16 + layer * 0.035;
    ctx.lineWidth = 2 + layer * 0.22;
    ctx.shadowColor = col; ctx.shadowBlur = 4 + layer * 1.1;
    ctx.beginPath(); ctx.ellipse(player.x, player.y + 3, r, r * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
    if (layer >= 10) {
      ctx.strokeStyle = "#f2d16b"; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.8;
      ctx.shadowColor = "#f2d16b"; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.ellipse(player.x, player.y + 3, r + 5, (r + 5) * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.shadowBlur = 0;
  }
  if (isTrue) {
    // 真技明顯：金紅雙脈衝環＋環繞光點
    var pu = 1 + Math.sin(time * 5.2) * 0.07;
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = "#c0392b"; ctx.globalAlpha = 0.9; ctx.lineWidth = 5;
    ctx.shadowColor = "#c0392b"; ctx.shadowBlur = 22;
    ctx.beginPath(); ctx.ellipse(player.x, player.y + 3, 58 * pu, 21 * pu, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#f2d16b"; ctx.globalAlpha = 0.95; ctx.lineWidth = 3.4;
    ctx.shadowColor = "#f2d16b"; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.ellipse(player.x, player.y + 3, 44 * pu, 16 * pu, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0;
    for (var i = 0; i < 3; i++) {
      var a = time * 2.6 + i * Math.PI * 2 / 3;
      ctx.fillStyle = i % 2 ? "#ff7a5a" : "#f2d16b"; ctx.globalAlpha = 0.95;
      ctx.beginPath();
      ctx.arc(player.x + Math.cos(a) * 52, player.y - 30 + Math.sin(a) * 30, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
var mxFx3AuraAcc = 0;
function mxFx3AuraTick(dt) {
  var layer = mxFx3AuraLayer();
  if (layer <= 0 || dead || isSafeHere()) return;
  mxFx3AuraAcc += dt * layer * (mxFxSaver() ? 0.7 : 1.5); // 粒子逐層微增
  var col = MXFX_WEAPON[currentWeaponType(char)].color;
  while (mxFx3AuraAcc >= 1) {
    mxFx3AuraAcc -= 1;
    var a = Math.random() * Math.PI * 2, r = 30 + layer * 1.7;
    mxFxParticle({ x: player.x + Math.cos(a) * r, y: player.y + 2 + Math.sin(a) * r * 0.36,
      vx: (Math.random() - 0.5) * 14, vy: -26 - Math.random() * 22,
      life: 0, max: 0.75, kind: "charge", color: col });
  }
}
function mxFx3TrueRelease(def) {
  effects.push({ kind: "v2", form: "trueflash", color: "#f2d16b",
    x: player.x, y: player.y - 34, angle: 0, range: 120, life: 0, max: 0.7, trueHit: true });
  floaters.push({ x: player.x, y: player.y - 152, text: "真・" + def.name,
    color: "#f2d16b", life: 0, max: 1.5, size: 42 });
  if (settings.screenShake && typeof mx16Shake !== "undefined")
    mx16Shake = Math.max(mx16Shake, 12);
  if (settings.vibration && navigator.vibrate) navigator.vibrate(60);
  for (var i = 0; i < (mxFxSaver() ? 10 : 26); i++) {
    var a = Math.random() * Math.PI * 2, sp = 120 + Math.random() * 240;
    mxFxParticle({ x: player.x, y: player.y - 36, vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 50, life: 0, max: 0.55, kind: "burst",
      color: i % 2 ? "#c0392b" : "#f2d16b" });
  }
  sfx("gong");
}
function mxFx3Fx(form, color, angle, range, x, y, tx, ty, full, half, layer, isTrue) {
  effects.push({ kind: "v2", form: form, color: color, x: x, y: y, angle: angle,
    range: range || 120, tx: tx, ty: ty, full: !!full, half: half || null,
    layer: layer || 0, trueHit: !!isTrue, life: 0,
    max: form === "rain" ? 0.8 : form === "spin" ? 0.5 : 0.42 });
}
function mxFx3CanHit(o, main) {
  return o && !o.dead && (!isJianghuPerson(o) || (o === main && char.pkMode));
}
function mxFx3Cast(c) {
  var def = c.def, sh = mxFx3Shape(def);
  if (!sh) return false;
  var st = c.st, isTrue = c.isTrue, skillRange = c.skillRange;
  var rawBase = c.d.atk * c.mult;
  var opts = { element: def.element || activeElement(), dot: def.dot, slow: def.slow,
    knock: def.knock, fxColor: c.fxColor, fxBig: def.tier >= 3,
    fxTrue: isTrue, fxLayer: st.layer };
  var extraHits = isTrue ? 2 : 0; // 真技段數 +2（視覺/手感保留）
  // fx3-88：mult 已含真技 1.45×，加段時每段按比例縮返，總傷歸一 1.45×
  if (isTrue) {
    var trueScale = 1;
    if (sh.shape === "rain") trueScale = sh.waves / (sh.waves + 1);
    else if (sh.shape === "dashThrough" || sh.shape === "dashPierce") {
      var fp = sh.firstPer || 0.62, ep = sh.extraPer || 0.62;
      trueScale = (fp + Math.max(0, sh.hits - 1) * ep) / (fp + (sh.hits + 1) * ep);
    } else if (sh.hits) trueScale = sh.hits / (sh.hits + 2);
    rawBase *= trueScale;
  }
  var m = c.m;
  function eligible(main) {
    return monsters.filter(function (o) { return mxFx3CanHit(o, main); });
  }
  function stunMain(main) {
    if (def.kind === "stun" && main && !main.dead) {
      main.stun = Math.max(main.stun || 0, 1.7 + st.layer * 0.18);
      addFloater(main.x, main.y - 128, "暈眩", "#f2d16b", 23);
      sfx("stun");
    }
  }
  function hitList(list, raw, main) {
    if (!list.length) { mxFxMiss(player.x, player.y); return; }
    list.slice().forEach(function (o) {
      damageMonster(o, raw * (0.92 + Math.random() * 0.16), false, opts);
    });
    if (main && list.indexOf(main) >= 0) stunMain(main);
  }
  function circleHits(cx, cy, r, main) {
    return eligible(main).filter(function (o) {
      return Math.hypot(o.x - cx, o.y - cy) <= r;
    });
  }
  function lineHits(x, y, angle, len, width, main) {
    return eligible(main).filter(function (o) {
      return mxInLine(o.x, o.y, x, y, angle, len, width, 26);
    });
  }
  function fanHits(angle, r, half, main) {
    return eligible(main).filter(function (o) {
      return Math.hypot(o.x - player.x, o.y - player.y) <= r &&
        Math.abs(mxAngDiff(Math.atan2(o.y - player.y, o.x - player.x), angle)) <= half;
    });
  }
  // 自身圓斬：唔使鎖定，附近有怪就放得出
  if (sh.shape === "spin") {
    if (!circleHits(player.x, player.y, skillRange, m).length) {
      showToast("附近冇怪，唔好浪費內力。行埋啲怪先放。"); return true;
    }
    var spinAngle = m ? Math.atan2(m.y - player.y, m.x - player.x) : c.atkAngle;
    c.beginWindup(spinAngle, function () {
      mxFx3Fx("spin", c.fxColor, spinAngle, skillRange, player.x, player.y - 34,
        null, null, true, null, st.layer, isTrue);
      sfx("whirl");
      if (settings.screenShake && def.tier >= 3 && typeof mx16Shake !== "undefined")
        mx16Shake = Math.max(mx16Shake, 4);
      mxFxDelay(0.09, function () {
        hitList(circleHits(player.x, player.y, skillRange, m), rawBase, m);
      });
    });
    return true;
  }
  if (!m) { showToast("附近冇目標，行近啲怪先放" + def.name + "。"); return true; }
  var dist = Math.hypot(m.x - player.x, m.y - player.y);
  if (dist > skillRange) {
    lockTarget(m);
    showToast("目標太遠，行近啲先打得中。已鎖定" + m.name + "。", 2600);
    return true;
  }
  lockTarget(m);
  var castAngle = Math.atan2(m.y - player.y, m.x - player.x);
  faceToward(m.x, m.y);
  c.beginWindup(castAngle, function () {
    if (m.dead && sh.shape !== "rain" && sh.shape !== "zone") return;
    var angle = Math.atan2(m.y - player.y, m.x - player.x);
    atkAngle = angle; faceToward(m.x, m.y);
    sfx(def.weapon === "bow" || def.weapon === "dart" ? "swing" : "fury");
    if (settings.vibration && navigator.vibrate) navigator.vibrate(36);
    var i, n;
    if (sh.shape === "boltLine" || sh.shape === "beamLine") {
      n = (sh.hits || 1) + (sh.shape === "boltLine" ? extraHits : 0);
      for (i = 0; i < n; i++) (function (idx) {
        mxFxDelay(idx * 0.1, function () {
          if (m.dead) return;
          var a2 = Math.atan2(m.y - player.y, m.x - player.x);
          mxFx3Fx(sh.shape === "beamLine" ? "beam" : "bolt", c.fxColor, a2,
            skillRange, player.x, player.y - 34,
            player.x + Math.cos(a2) * skillRange,
            player.y - 34 + Math.sin(a2) * skillRange, false, null, st.layer, isTrue);
          mxFxDelay(0.07, function () {
            hitList(lineHits(player.x, player.y, a2, skillRange, sh.width || 64, m),
              rawBase, m);
          });
        });
      })(i);
    } else if (sh.shape === "fan") {
      mxFx3Fx("circle", c.fxColor, angle, skillRange, player.x, player.y - 34,
        null, null, false, sh.half, st.layer, isTrue);
      if (settings.screenShake && def.tier >= 3 && typeof mx16Shake !== "undefined")
        mx16Shake = Math.max(mx16Shake, 4);
      mxFxDelay(0.09, function () {
        hitList(fanHits(angle, skillRange, sh.half, m), rawBase, m);
      });
    } else if (sh.shape === "zone" || sh.shape === "palmZone") {
      var cx = sh.shape === "zone" ? m.x : player.x + Math.cos(angle) * (sh.offset || 70);
      var cy = sh.shape === "zone" ? m.y : player.y + Math.sin(angle) * (sh.offset || 70);
      var zr = sh.radius + (isTrue ? 35 : 0);
      mxFx3Fx("zone", c.fxColor, angle, zr, cx, cy - 34, null, null, true,
        null, st.layer, isTrue);
      mxFxDelay(0.12, function () { hitList(circleHits(cx, cy, zr, m), rawBase, m); });
    } else if (sh.shape === "combo") {
      n = sh.hits + extraHits;
      for (i = 0; i < n; i++) (function (idx) {
        mxFxDelay(idx * 0.09, function () {
          if (m.dead) return;
          var a2 = Math.atan2(m.y - player.y, m.x - player.x);
          mxFx3Fx("circle", c.fxColor, a2, 104, player.x, player.y - 34,
            m.x, m.y - 36, false, 1.0, st.layer, isTrue);
          if (Math.hypot(m.x - player.x, m.y - player.y) <= skillRange + 44) {
            damageMonster(m, rawBase * (sh.per || 1) * (0.9 + Math.random() * 0.2), false, opts);
            if (idx === n - 1) stunMain(m);
          } else mxFxMiss(m.x, m.y);
        });
      })(i);
    } else if (sh.shape === "dashThrough" || sh.shape === "dashPierce") {
      var fromX = player.x, fromY = player.y;
      var len = Math.hypot(m.x - player.x, m.y - player.y) || 1;
      var dashLen = Math.min(skillRange + 76, len + 76);
      moveWithSlide(player, Math.cos(angle) * dashLen, Math.sin(angle) * dashLen, 12, zone);
      effects.push({ kind: "v2", form: "dash", color: c.fxColor, x: fromX, y: fromY - 34,
        angle: angle, range: dashLen, tx: player.x, ty: player.y - 34,
        layer: st.layer, trueHit: isTrue, life: 0, max: 0.36 });
      hitList(lineHits(fromX, fromY, angle, dashLen, 82, m),
        rawBase * (sh.firstPer || 0.62), m);
      n = Math.max(0, sh.hits - 1) + extraHits;
      for (i = 0; i < n; i++) (function (idx) {
        mxFxDelay(0.1 + idx * 0.09, function () {
          if (m.dead) return;
          var a2 = Math.atan2(m.y - player.y, m.x - player.x);
          mxFx3Fx(sh.shape === "dashPierce" ? "beam" : "bolt", c.fxColor, a2,
            Math.min(skillRange, 220), player.x, player.y - 34, m.x, m.y - 36,
            false, null, st.layer, isTrue);
          if (Math.hypot(m.x - player.x, m.y - player.y) <= skillRange + 60)
            damageMonster(m, rawBase * (sh.extraPer || 0.62) * (0.9 + Math.random() * 0.2), false, opts);
          else mxFxMiss(m.x, m.y);
        });
      })(i);
      if (settings.screenShake && def.tier >= 3 && typeof mx16Shake !== "undefined")
        mx16Shake = Math.max(mx16Shake, 5);
    } else if (sh.shape === "spinDash" || sh.shape === "fanDash") {
      var dlen = Math.hypot(m.x - player.x, m.y - player.y) || 1;
      var stop = Math.max(0, dlen - (sh.shape === "fanDash" ? 100 : 62));
      var fx0 = player.x, fy0 = player.y;
      moveWithSlide(player, Math.cos(angle) * stop, Math.sin(angle) * stop, 12, zone);
      effects.push({ kind: "v2", form: "dash", color: c.fxColor, x: fx0, y: fy0 - 34,
        angle: angle, range: stop, tx: player.x, ty: player.y - 34,
        layer: st.layer, trueHit: isTrue, life: 0, max: 0.34 });
      if (sh.shape === "spinDash") {
        n = sh.hits + extraHits;
        for (i = 0; i < n; i++) (function (idx) {
          mxFxDelay(idx * 0.22, function () {
            var r = sh.radius + idx * 12 + (isTrue ? 20 : 0);
            mxFx3Fx("spin", c.fxColor, angle, r, player.x, player.y - 34,
              null, null, true, null, st.layer, isTrue);
            mxFxDelay(0.08, function () {
              hitList(circleHits(player.x, player.y, r, m), rawBase * sh.per, m);
            });
          });
        })(i);
      } else {
        mxFx3Fx("circle", c.fxColor, angle, skillRange * 0.8, player.x, player.y - 34,
          null, null, false, sh.fanHalf, st.layer, isTrue);
        mxFx3Darts(c, sh, m, angle, rawBase, opts, extraHits);
      }
    } else if (sh.shape === "darts") {
      mxFx3Fx("circle", c.fxColor, angle, skillRange * 0.85, player.x, player.y - 34,
        null, null, false, sh.fanHalf, st.layer, isTrue);
      mxFx3Darts(c, sh, m, angle, rawBase, opts, extraHits);
    } else if (sh.shape === "pierceArrow" || sh.shape === "tripleArrow") {
      n = sh.hits + extraHits;
      for (i = 0; i < n; i++) (function (idx) {
        mxFxDelay(idx * 0.13, function () {
          if (m.dead) return;
          var speed = 760;
          var off = sh.shape === "pierceArrow" && n > 1 ?
            (idx - (n - 1) / 2) * (sh.spread || 0.08) : (idx - (n - 1) / 2) * 0.045;
          var aim = mxFxAim(player.x, player.y - 36, m, speed);
          var a2 = Math.atan2(aim.y - (player.y - 36), aim.x - player.x) + off;
          var reach = sh.shape === "pierceArrow" ? skillRange + 40 :
            Math.hypot(m.x - player.x, m.y - player.y) + 30;
          spawnProjectile(player.x, player.y - 36, m,
            rawBase * (0.92 + Math.random() * 0.16),
            { element: opts.element, dot: def.dot, slow: def.slow,
              color: c.fxColor, fxColor: c.fxColor, fxBig: def.tier >= 3,
              fxTrue: isTrue, fxLayer: st.layer,
              pierce: sh.shape === "pierceArrow",
              straight: true, speed: speed,
              aimX: player.x + Math.cos(a2) * reach,
              aimY: player.y - 36 + Math.sin(a2) * reach });
        });
      })(i);
    } else if (sh.shape === "rain") {
      var rcx = m.x, rcy = m.y, rr = sh.radius + (isTrue ? 30 : 0);
      mxFx3Fx("rain", c.fxColor, angle, rr, rcx, rcy - 34, null, null, true,
        null, st.layer, isTrue);
      var waves = sh.waves + (isTrue ? 1 : 0); // 箭雨兩段；真技多一段
      for (i = 0; i < waves; i++) (function (idx) {
        mxFxDelay(0.28 + idx * 0.3, function () {
          var list = eligible(m).filter(function (o) {
            var dx = (o.x - rcx) / rr, dy = (o.y - rcy) / (rr * 0.62);
            return dx * dx + dy * dy <= 1;
          });
          hitList(list, rawBase * sh.perWave, m);
        });
      })(i);
    }
  });
  return true;
}
function mxFx3Darts(c, sh, m, angle, rawBase, opts, extraHits) {
  var def = c.def, n = sh.hits + extraHits;
  for (var i = 0; i < n; i++) (function (idx) {
    mxFxDelay(idx * 0.045, function () {
      if (m.dead) return;
      var off = n > 1 ? (idx / (n - 1) - 0.5) * 2 * sh.fanHalf : 0;
      var a2 = angle + off, speed = 800;
      spawnProjectile(player.x, player.y - 36, m,
        rawBase * sh.per * (0.92 + Math.random() * 0.16),
        { element: opts.element, dot: def.dot, slow: def.slow,
          stun: def.kind === "stun" ? 1.7 + c.st.layer * 0.18 : 0,
          color: c.fxColor, fxColor: c.fxColor, fxBig: def.tier >= 3,
          fxTrue: c.isTrue, fxLayer: c.st.layer,
          straight: true, speed: speed,
          aimX: player.x + Math.cos(a2) * (c.skillRange + 30),
          aimY: player.y - 36 + Math.sin(a2) * (c.skillRange + 30) });
    });
  })(i);
}
window.__mxFx3 = {
  state: function () {
    var weapons = {}, shapes = {};
    WEAPON_ORDER.forEach(function (w) {
      weapons[w] = { range: WEAPON_TYPES[w].range, interval: mxBasicInterval(w, 0, 0),
        dmg: WEAPON_TYPES[w].dmg, wind: WEAPON_TYPES[w].wind,
        windups: [1, 2, 3].map(function (t) { return mxFxWindupTime({ tier: t, weapon: w }); }) };
    });
    SKILL_DEFS.forEach(function (def) {
      var sh = mxFx3Shape(def);
      if (sh) shapes[def.id] = { weapon: def.weapon, tier: def.tier,
        shape: sh.shape, label: sh.label };
    });
    return { version: window.BUILD_VERSION, weapons: weapons, shapes: shapes,
      layerMult: [0, 1, 5, 10].map(function (l) { return Math.round(layerDamageMult(l) * 1000) / 1000; }),
      layerCap: 10, trueMult: 1.45, auraLayer: mxFx3AuraLayer(),
      trueActive: mxFx3TrueActive() };
  }
};

function mxFxTick(dt) {
  if (!char || screen !== "game") return;
  // 怪速度追蹤（俾直線彈道少少預判，唔係追蹤）
  monsters.forEach(function (m) {
    if (m.mxPx == null) { m.mxPx = m.x; m.mxPy = m.y; m.mxVx = 0; m.mxVy = 0; }
    else if (dt > 0) {
      m.mxVx = m.mxVx * 0.6 + ((m.x - m.mxPx) / dt) * 0.4;
      m.mxVy = m.mxVy * 0.6 + ((m.y - m.mxPy) / dt) * 0.4;
      m.mxPx = m.x; m.mxPy = m.y;
    }
    if (m.mxLeanT > 0) m.mxLeanT -= dt;
  });
  if (mxPlayerLeanT > 0) mxPlayerLeanT -= dt;
  if (dead) { mxTele.length = 0; return; }
  if (panelOpen || dlgOpen) return; // 前搖／判定喺面板期間暫停，唔會隔住面板打中
  mxFx3AuraTick(dt);
  mxTeleTick(dt);
  mxEnemySkillTick(dt);
  for (var i = mxFxQueue.length - 1; i >= 0; i--) {
    mxFxQueue[i].t -= dt;
    if (mxFxQueue[i].t <= 0) { var job = mxFxQueue.splice(i, 1)[0]; job.fn(); }
  }
  for (var wi = mxFxWindups.length - 1; wi >= 0; wi--) {
    var w = mxFxWindups[wi];
    w.t += dt;
    var k = Math.min(1, w.t / w.dur);
    var want = w.step * (1 - (1 - k) * (1 - k)); // 踏前一步，ease-out（只玩家自己行，隊友／敵人企定蓄力）
    var delta = want - w.moved;
    if (delta > 0 && !w.follow) {
      moveWithSlide(player, Math.cos(w.angle) * delta, Math.sin(w.angle) * delta, 12, zone);
      w.moved = want;
    }
    var wpx = w.follow ? w.follow.x : player.x, wpy = w.follow ? w.follow.y : player.y;
    w.spawn -= dt;
    if (w.spawn <= 0 && k < 1) {
      w.spawn = mxFxSaver() ? 0.055 : 0.028;
      var a = Math.random() * Math.PI * 2, rad = 58 + Math.random() * 26;
      var remain = Math.max(0.06, w.dur - w.t);
      var sp = Math.min(430, rad / remain);
      mxFxParticle({ x: wpx + Math.cos(a) * rad, y: wpy - 34 + Math.sin(a) * rad * 0.8,
        vx: -Math.cos(a) * sp, vy: -Math.sin(a) * sp * 0.8,
        life: 0, max: remain + 0.04, kind: "charge", color: w.color });
    }
    if (w.t >= w.dur) mxFxWindups.splice(wi, 1);
  }
  if (particles.length > mxFxCap()) particles.splice(0, particles.length - mxFxCap());
}
// 輕後仰：命中時成隻怪向後仰一仰（連同 damageMonster 嘅閃白／擊退同步）
var mxFxOrigDrawMonster = drawMonster;
drawMonster = function (ctx2, m, time) {
  if (m.mxLeanT > 0) {
    var k = Math.sin(Math.min(1, m.mxLeanT / 0.22) * Math.PI);
    var dirx = Math.cos(m.mxLeanAng || 0);
    ctx2.save();
    ctx2.translate(m.x + dirx * 7 * k, m.y);
    ctx2.rotate(dirx * 0.06 * k);
    ctx2.translate(-m.x, -m.y);
    mxFxOrigDrawMonster(ctx2, m, time);
    ctx2.restore();
  } else mxFxOrigDrawMonster(ctx2, m, time);
};
function mxFxCross(x, y, s, color, alpha) {
  ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = 2.6; ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x + s, y);
  ctx.moveTo(x, y - s); ctx.lineTo(x, y + s);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function mxFxSawRing(x, y, r, teeth, depth, color, alpha, lw) {
  ctx.save();
  ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = lw; ctx.lineJoin = "round";
  ctx.beginPath();
  for (var i = 0; i <= teeth * 2; i++) {
    var a = i / (teeth * 2) * Math.PI * 2;
    var rr = i % 2 ? r - depth : r;
    var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.stroke();
  ctx.restore();
}
function mxFxDrawWindups() {
  mxFxWindups.forEach(function (w) {
    var k = Math.min(1, w.t / w.dur);
    var r = 82 - 34 * k;
    var wx = w.follow ? w.follow.x : player.x, wy = w.follow ? w.follow.y : player.y;
    ctx.save();
    ctx.translate(wx, wy - 34);
    ctx.scale(1, 0.72);
    ctx.strokeStyle = "rgba(43,33,24," + (0.55 + 0.4 * k) + ")"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = w.color; ctx.globalAlpha = 0.55 + 0.45 * k; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.globalAlpha = 0.35 + 0.55 * k; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, r - 5, 0, Math.PI * 2); ctx.stroke();
    if (w.tier >= 3) {
      ctx.strokeStyle = w.color; ctx.globalAlpha = 0.5; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, r + 13, w.t * 5, w.t * 5 + Math.PI * 1.3); ctx.stroke();
    }
    ctx.restore();
    if (w.hostile) mxFxSawRing(wx, wy - 34, r + 9, 18, 11, "#e5484d", 0.55 + 0.45 * k, 3.4);
    else mxFxCross(wx, wy - 34 - r * 0.72, 6, "#ffffff", 0.5 + 0.5 * k);
  });
  mxTeleDraw();
}
function mxFxDrawEffect(ef, t) {
  var a = 1 - t, col = ef.color;
  var lwMul = 1 + (ef.layer || 0) * 0.014 + (ef.trueHit ? 0.35 : 0); // 層數細微加寬，真技明顯加粗
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (ef.form === "circle" || ef.form === "zone") {
    var ground = ef.form === "zone";
    var cy = ground ? ef.y + 34 : ef.y;
    var r = ef.range * (0.72 + 0.34 * t);
    ctx.translate(ef.x, cy); // 唔壓扁：輪廓＝實際判定範圍
    if (!ef.full) ctx.rotate(ef.angle);
    // 內透：半透明填色（精確命中輪廓）
    ctx.fillStyle = col; ctx.globalAlpha = 0.24 * a;
    ctx.beginPath();
    if (ef.full) ctx.arc(0, 0, r, 0, Math.PI * 2);
    else { ctx.moveTo(0, 0); ctx.arc(0, 0, r, -(ef.half || 1.15), ef.half || 1.15); ctx.closePath(); }
    ctx.fill();
    // 外實：暗描邊＋代表色邊＋白芯邊
    var passes = [[11, "rgba(43,33,24,0.85)", 1], [7, col, 1], [2.4, "#ffffff", 0.95]];
    for (var pi = 0; pi < passes.length; pi++) {
      
      ctx.strokeStyle = passes[pi][1]; ctx.lineWidth = passes[pi][0] * lwMul;
      ctx.globalAlpha = passes[pi][2] * a;
      ctx.beginPath();
      if (ef.full) ctx.arc(0, 0, r, 0, Math.PI * 2);
      else ctx.arc(0, 0, r, -(ef.half || 1.15) + t * 0.5, (ef.half || 1.15) + t * 0.5);
      ctx.stroke();
    }
    if (ef.trueHit) {
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "#c0392b"; ctx.globalAlpha = 0.85 * a; ctx.lineWidth = 4.5;
      ctx.beginPath();
      if (ef.full) ctx.arc(0, 0, r + 9, 0, Math.PI * 2);
      else ctx.arc(0, 0, r + 9, -(ef.half || 1.15), ef.half || 1.15);
      ctx.stroke();
      ctx.strokeStyle = "#f2d16b"; ctx.globalAlpha = 0.9 * a; ctx.lineWidth = 2.6;
      ctx.beginPath();
      if (ef.full) ctx.arc(0, 0, r + 16, 0, Math.PI * 2);
      else ctx.arc(0, 0, r + 16, -(ef.half || 1.15), ef.half || 1.15);
      ctx.stroke();
    }
    ctx.restore();
    // 友方十字記號／敵方鋸齒邊（唔靠顏色分敵我）
    if (ef.hostile) {
      if (ef.full) mxFxSawRing(ef.x, cy, r, 22, 13, "#e5484d", 0.9 * a, 3.6);
      else {
        ctx.save(); ctx.strokeStyle = "#e5484d"; ctx.globalAlpha = 0.9 * a;
        ctx.lineWidth = 3.4; ctx.lineJoin = "round"; ctx.beginPath();
        for (var ti = 0; ti <= 24; ti++) {
          var ta = ef.angle - 1.15 + ti / 24 * 2.3;
          var tr = ti % 2 ? r - 13 : r;
          var tpx = ef.x + Math.cos(ta) * tr, tpy = cy + Math.sin(ta) * tr;
          if (ti === 0) ctx.moveTo(tpx, tpy); else ctx.lineTo(tpx, tpy);
        }
        ctx.stroke(); ctx.restore();
      }
    } else if (ef.full) {
      var ry = r;
      mxFxCross(ef.x - r, cy, 7, "#ffffff", 0.85 * a);
      mxFxCross(ef.x + r, cy, 7, "#ffffff", 0.85 * a);
      mxFxCross(ef.x, cy - ry, 7, "#ffffff", 0.85 * a);
      mxFxCross(ef.x, cy + ry, 7, "#ffffff", 0.85 * a);
    } else {
      mxFxCross(ef.x + Math.cos(ef.angle) * r, cy + Math.sin(ef.angle) * r,
        7, "#ffffff", 0.85 * a);
    }
    return;
  }
  if (ef.form === "beam" || ef.form === "dash" || ef.form === "bolt") {
    var ex = ef.tx != null ? ef.tx : ef.x + Math.cos(ef.angle) * ef.range;
    var ey = ef.ty != null ? ef.ty : ef.y + Math.sin(ef.angle) * ef.range;
    if (ef.form === "bolt") { ex = ef.x + (ex - ef.x) * 0.82; ey = ef.y + (ey - ef.y) * 0.82; }
    var wMul = ef.form === "beam" ? 1 : ef.form === "dash" ? 0.8 : 0.5;
    var lines = [[28 * wMul, "rgba(43,33,24,0.8)", 1], [19 * wMul, col, 1], [7 * wMul, "#ffffff", 0.95]];
    for (var li = 0; li < lines.length; li++) {
      
      ctx.strokeStyle = lines[li][1]; ctx.lineWidth = Math.max(1.6, lines[li][0] * lwMul * (1 - t * 0.55));
      ctx.globalAlpha = lines[li][2] * a;
      ctx.beginPath(); ctx.moveTo(ef.x, ef.y); ctx.lineTo(ex, ey); ctx.stroke();
    }
    if (ef.form === "dash") { // 殘影
      ctx.fillStyle = col;
      for (var gi = 1; gi <= 3; gi++) {
        ctx.globalAlpha = 0.28 * a;
        ctx.beginPath();
        ctx.ellipse(ef.x + (ex - ef.x) * gi / 4, ef.y + 30 + (ey - ef.y) * gi / 4,
          20, 30, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    return;
  }
  if (ef.form === "shield") {
    ctx.translate(ef.x, ef.y + 30);
    var sr = 52 + 14 * t;
    ctx.fillStyle = col; ctx.globalAlpha = 0.14 * a;
    ctx.beginPath(); ctx.ellipse(0, -26, sr, sr * 1.12, 0, Math.PI, Math.PI * 2); ctx.fill();
    var sp2 = [[8, "rgba(43,33,24,0.7)", 1], [5, col, 0.95], [2, "#ffffff", 0.9]];
    for (var si = 0; si < sp2.length; si++) {
      
      ctx.strokeStyle = sp2[si][1]; ctx.lineWidth = sp2[si][0]; ctx.globalAlpha = sp2[si][2] * a;
      ctx.beginPath(); ctx.ellipse(0, -26, sr, sr * 1.12, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 2, sr, sr * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    mxFxCross(ef.x, ef.y - 30 - sr * 1.12, 7, "#ffffff", 0.9 * a);
    return;
  }
  if (ef.form === "spin") {
    var sr2 = ef.range * (0.78 + 0.28 * t), cy2 = ef.y + 34;
    ctx.translate(ef.x, cy2);
    ctx.fillStyle = col; ctx.globalAlpha = 0.13 * a;
    ctx.beginPath(); ctx.arc(0, 0, sr2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(43,33,24,0.8)"; ctx.lineWidth = 8 * lwMul; ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(0, 0, sr2, 0, Math.PI * 2); ctx.stroke();
    ctx.globalCompositeOperation = "lighter";
    for (var spi = 0; spi < 3; spi++) {
      var sa = t * 9 + spi * Math.PI * 2 / 3;
      ctx.strokeStyle = col; ctx.lineWidth = 11 * lwMul; ctx.globalAlpha = 0.55 * a;
      ctx.beginPath(); ctx.arc(0, 0, sr2 - 6, sa, sa + 1.9); ctx.stroke();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4 * lwMul; ctx.globalAlpha = 0.9 * a;
      ctx.beginPath(); ctx.arc(0, 0, sr2 - 6, sa + 0.25, sa + 1.9); ctx.stroke();
    }
    if (ef.trueHit) {
      ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 4.5; ctx.globalAlpha = 0.85 * a;
      ctx.beginPath(); ctx.arc(0, 0, sr2 + 9, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#f2d16b"; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.9 * a;
      ctx.beginPath(); ctx.arc(0, 0, sr2 + 16, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    mxFxCross(ef.x - sr2, cy2, 7, "#ffffff", 0.85 * a);
    mxFxCross(ef.x + sr2, cy2, 7, "#ffffff", 0.85 * a);
    mxFxCross(ef.x, cy2 - sr2, 7, "#ffffff", 0.85 * a);
    mxFxCross(ef.x, cy2 + sr2, 7, "#ffffff", 0.85 * a);
    return;
  }
  if (ef.form === "rain") {
    var rr2 = ef.range, rcy2 = ef.y + 34;
    ctx.translate(ef.x, rcy2);
    ctx.fillStyle = col; ctx.globalAlpha = 0.16 * a;
    ctx.beginPath(); ctx.ellipse(0, 0, rr2, rr2 * 0.62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(43,33,24,0.8)"; ctx.lineWidth = 7 * lwMul; ctx.globalAlpha = a;
    ctx.beginPath(); ctx.ellipse(0, 0, rr2, rr2 * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = col; ctx.lineWidth = 3.4 * lwMul; ctx.globalAlpha = 0.9 * a;
    ctx.beginPath(); ctx.ellipse(0, 0, rr2, rr2 * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
    for (var rai = 0; rai < 22; rai++) {
      var rx = ((rai * 67) % 200 - 100) / 100 * rr2 * 0.92;
      var ry = -190 + ((t * 340 + rai * 53) % 300);
      if (ry > rr2 * 0.62) continue;
      ctx.strokeStyle = rai % 3 ? "#ffffff" : col;
      ctx.lineWidth = 3 * lwMul; ctx.globalAlpha = 0.85 * a;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 13, ry + 38); ctx.stroke();
    }
    if (ef.trueHit) {
      ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 4.5; ctx.globalAlpha = 0.85 * a;
      ctx.beginPath(); ctx.ellipse(0, 0, rr2 + 10, (rr2 + 10) * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#f2d16b"; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.9 * a;
      ctx.beginPath(); ctx.ellipse(0, 0, rr2 + 18, (rr2 + 18) * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    mxFxCross(ef.x, rcy2 - rr2 * 0.62, 7, "#ffffff", 0.85 * a);
    mxFxCross(ef.x, rcy2 + rr2 * 0.62, 7, "#ffffff", 0.85 * a);
    return;
  }
  if (ef.form === "trueflash") {
    // fx3-141：dimMul 俾測試空間素材模式減弱全屏閃光（預設 1，
    // 正式玩法照舊）；素材本身夠氣勢，閃光唔洗淡層次、唔跌 FPS。
    var dimMul = ef.dimMul != null ? ef.dimMul : 1;
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "#fff3c9"; ctx.globalAlpha = (1 - t) * 0.42 * dimMul;
    ctx.fillRect(ef.x - 1500, ef.y - 1000, 3000, 2000); // 全屏閃光
    ctx.globalAlpha = 1;
    var wr = 60 + t * 420;
    ctx.strokeStyle = "#f2d16b"; ctx.lineWidth = 8; ctx.globalAlpha = 0.9 * a * dimMul;
    // fx3-143：減弱閃光（素材模式）唔加 shadowBlur——軟件渲染最貴
    // 嘅操作之一，閃光本身已減弱，光暈有冇都睇唔出；正式照舊。
    ctx.shadowColor = "#c0392b"; ctx.shadowBlur = dimMul < 1 ? 0 : 26;
    ctx.beginPath(); ctx.ellipse(ef.x, ef.y + 34, wr, wr * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 5; ctx.globalAlpha = 0.85 * a * dimMul;
    ctx.beginPath(); ctx.ellipse(ef.x, ef.y + 34, wr * 0.74, wr * 0.31, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();
    return;
  }
  // impact：命中衝擊環
  ctx.translate(ef.x, ef.y);
  var ir = ef.range * (0.35 + 0.85 * t);
  var ip = [[8, "rgba(43,33,24,0.8)", 1], [5.5, col, 1], [2.2, "#ffffff", 0.95]];
  for (var ii = 0; ii < ip.length; ii++) {
    
    ctx.strokeStyle = ip[ii][1]; ctx.lineWidth = ip[ii][0]; ctx.globalAlpha = ip[ii][2] * a;
    ctx.beginPath(); ctx.arc(0, 0, ir, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

// ===== batch3b-25：敵方鋸齒預警（Boss／江湖人／頭目大招）=====
// 預警輪廓＝實際判定範圍：circle 圈／fan 扇形／line 直線，0.6–1 秒後先落傷害，行開可閃。
// 友方十字、敵方鋸齒，唔靠顏色都分到敵我。傷害數值沿用原本大招倍率，唔改平衡。
var mxTele = [], mxPlayerLeanT = 0, mxPlayerLeanAng = 0;
function mxAngDiff(a, b) {
  var d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}
function mxInLine(px, py, x, y, angle, len, width, back) {
  var dx = px - x, dy = py - y;
  var proj = dx * Math.cos(angle) + dy * Math.sin(angle);
  var perp = -dx * Math.sin(angle) + dy * Math.cos(angle);
  return proj >= -(back || 0) && proj <= len && Math.abs(perp) <= width / 2;
}
function mxTeleContains(t, px, py) {
  if (t.shape === "circle") return Math.hypot(px - t.x, py - t.y) <= t.r;
  if (t.shape === "fan") {
    return Math.hypot(px - t.x, py - t.y) <= t.r &&
      Math.abs(mxAngDiff(Math.atan2(py - t.y, px - t.x), t.angle)) <= t.half;
  }
  return mxInLine(px, py, t.x, t.y, t.angle, t.len, t.width, 30);
}
function mxTeleAdd(t) {
  t.t = t.dur; t.zone = zone;
  mxTele.push(t);
  if (t.src && !t.src.dead) {
    mxFxStartWindup({ tier: 3, weapon: t.weapon || "blade", kind: "aoe" },
      t.angle || 0, function () {},
      { dur: t.dur, follow: t.src, hostile: true, step: 0,
        color: "#e5484d", form: "circle", sid: "enemy-tele" });
  }
  if (t.label) addFloater(t.src ? t.src.x : t.x, (t.src ? t.src.y : t.y) - 128,
    t.label, "#ffb36b", 21);
  sfx("gong");
  return t;
}
function mxTeleResolve(t) {
  var cx = t.shape === "circle" ? t.x :
    t.x + Math.cos(t.angle) * (t.shape === "line" ? t.len / 2 : t.r * 0.55);
  var cy = t.shape === "circle" ? t.y :
    t.y + Math.sin(t.angle) * (t.shape === "line" ? t.len / 2 : t.r * 0.55);
  if (t.shape === "line") {
    mxFxReleaseAt(t.x, t.y - 30, "beam", "#e5484d", t.angle, t.len,
      t.x + Math.cos(t.angle) * t.len, t.y - 30 + Math.sin(t.angle) * t.len, false, true);
  } else {
    mxFxReleaseAt(t.shape === "fan" ? t.x : t.x,
      (t.shape === "fan" ? t.y - 30 : t.y), t.shape === "fan" ? "circle" : "zone",
      "#e5484d", t.angle || 0, t.r, null, null, t.shape === "circle", true);
  }
  var hit = !dead && !isSafeHere() && mxTeleContains(t, player.x, player.y);
  if (hit) {
    damagePlayer(t.raw, { fromX: t.src ? t.src.x : cx, fromY: t.src ? t.src.y : cy,
      lv: t.src ? t.src.lv : null, color: "#e5484d", big: true, knock: 16 });
    if (t.trait && typeof mx17TraitHit === "function" && t.src) mx17TraitHit(t.src);
    addFloater(player.x, player.y - 124, (t.hitLabel || "大招命中！"), "#ff7a5a", 24);
    if (settings.screenShake && typeof mx16Shake !== "undefined")
      mx16Shake = Math.max(mx16Shake, 9);
  } else if (!dead && Math.hypot(player.x - cx, player.y - cy) < (t.r || t.len || 200) + 160) {
    addFloater(cx, cy - 56, "避開咗", "#8fe388", 19);
  }
  sfx("hit");
}
function mxTeleTick(dt) {
  for (var i = mxTele.length - 1; i >= 0; i--) {
    var t = mxTele[i];
    if (t.zone !== zone || (t.src && t.src.dead)) { mxTele.splice(i, 1); continue; }
    t.t -= dt;
    if (t.t <= 0) { mxTele.splice(i, 1); mxTeleResolve(t); }
  }
}
function mxTelePath(t) {
  ctx.beginPath();
  if (t.shape === "circle") {
    var teeth = 26;
    for (var i = 0; i <= teeth * 2; i++) {
      var a = i / (teeth * 2) * Math.PI * 2;
      var rr = i % 2 ? t.r - 15 : t.r;
      var px = t.x + Math.cos(a) * rr, py = t.y + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  } else if (t.shape === "fan") {
    ctx.moveTo(t.x, t.y);
    var steps = 26;
    for (var j = 0; j <= steps; j++) {
      var fa = t.angle - t.half + j / steps * t.half * 2;
      var fr = j % 2 ? t.r - 15 : t.r;
      ctx.lineTo(t.x + Math.cos(fa) * fr, t.y + Math.sin(fa) * fr);
    }
    ctx.closePath();
  } else {
    var ux = Math.cos(t.angle), uy = Math.sin(t.angle);
    var vx = -uy, vy = ux, hw = t.width / 2, seg = 14;
    for (var k2 = 0; k2 <= seg; k2++) {
      var along = -30 + (t.len + 30) * k2 / seg;
      var inset = k2 % 2 ? 13 : 0;
      var lx = t.x + ux * along + vx * (hw - inset);
      var ly = t.y + uy * along + vy * (hw - inset);
      if (k2 === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
    }
    for (var k3 = seg; k3 >= 0; k3--) {
      var along2 = -30 + (t.len + 30) * k3 / seg;
      var inset2 = k3 % 2 ? 13 : 0;
      ctx.lineTo(t.x + ux * along2 - vx * (hw - inset2),
        t.y + uy * along2 - vy * (hw - inset2));
    }
    ctx.closePath();
  }
}
function mxTeleDrawOne(t) {
  var k = 1 - Math.max(0, t.t) / t.dur; // 0→1 倒數填充
  ctx.save();
  ctx.lineJoin = "round";
  mxTelePath(t);
  ctx.fillStyle = "rgba(229,72,77," + (0.16 + 0.22 * k) + ")";
  ctx.fill();
  ctx.strokeStyle = "rgba(43,33,24,0.85)"; ctx.lineWidth = 7; ctx.stroke();
  mxTelePath(t);
  ctx.strokeStyle = "#e5484d"; ctx.lineWidth = 3.6; ctx.stroke();
  // 倒數填充：由中心向外填滿，填滿一刻落傷害
  ctx.save();
  mxTelePath(t); ctx.clip();
  ctx.fillStyle = "rgba(255,90,60," + (0.28 * k) + ")";
  if (t.shape === "circle") {
    ctx.beginPath(); ctx.arc(t.x, t.y, t.r * k, 0, Math.PI * 2); ctx.fill();
  } else if (t.shape === "line") {
    var ux = Math.cos(t.angle), uy = Math.sin(t.angle);
    ctx.beginPath();
    ctx.arc(t.x + ux * t.len * k, t.y + uy * t.len * k, t.width * 0.75, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(t.x, t.y, t.r * k, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}
function mxTeleDraw() {
  mxTele.forEach(mxTeleDrawOne);
  // 衝鋒預警線：蓄力期間畫直線鋸齒，輪廓＝衝鋒判定
  monsters.forEach(function (m) {
    if (m.dead || m.chargeState !== 1) return;
    mxTeleDrawOne({ shape: "line", x: m.x, y: m.y,
      angle: Math.atan2(m.chargeDy || 0, m.chargeDx || 1),
      len: 250, width: 110, t: Math.max(0, m.chargeT),
      dur: m.boss ? 0.95 : 0.55 });
  });
  // 試煉塔蓄力重擊：同款鋸齒圈（判定＝圈內）
  monsters.forEach(function (m) {
    if (m.dead || !m.mx16Telegraph) return;
    var tt = m.mx16Telegraph;
    mxTeleDrawOne({ shape: "circle", x: tt.x, y: tt.y, r: tt.r,
      t: Math.max(0, tt.t), dur: 0.95 });
  });
}
// Boss／頭目／蒙面江湖人定期大招：形狀輪替（圈→扇→直線），預警 0.7–0.95 秒
function mxEnemySkillTick(dt) {
  if (!char || isSafeHere() || zone === "city") return;
  monsters.forEach(function (m) {
    if (m.dead || !m.aggro || m.stun > 0 || m.chargeState) return;
    var isBoss = !!m.boss;
    var isJianghu = m.type === "jianghu" && !m.hero;
    if (!isBoss && !isJianghu) return;
    if (m.mx16Mech && m.mx16Mech.charge) return; // 試煉塔頭目用返佢自己嘅蓄力重擊預警
    if (m.mxTeleCd == null) m.mxTeleCd = isBoss ? 5.5 : 6.5;
    m.mxTeleCd -= dt;
    if (m.mxTeleCd > 0) return;
    var dist = Math.hypot(player.x - m.x, player.y - m.y);
    if (dist > 560) { m.mxTeleCd = 0.6; return; }
    m.mxTeleCd = isBoss ? 9 : 8;
    m.mxTeleShape = ((m.mxTeleShape || 0) + 1) % 3;
    var ang = Math.atan2(player.y - m.y, player.x - m.x);
    var raw = m.atk * 1.5;
    if (m.mxTeleShape === 0) {
      mxTeleAdd({ shape: "circle", x: player.x, y: player.y, r: isBoss ? 140 : 120,
        dur: 0.95, src: m, raw: raw, trait: m.trait,
        label: (isBoss ? "頭目大招！" : "江湖人絕招！") + " 紅圈行開",
        hitLabel: "大招命中！" });
    } else if (m.mxTeleShape === 1) {
      mxTeleAdd({ shape: "fan", x: m.x, y: m.y, r: isBoss ? 225 : 200,
        angle: ang, half: 0.68, dur: 0.8, src: m, raw: raw, trait: m.trait,
        label: "扇形斬！行開", hitLabel: "扇形斬命中！" });
    } else {
      mxTeleAdd({ shape: "line", x: m.x, y: m.y, len: isBoss ? 360 : 320,
        width: 96, angle: ang, dur: 0.7, src: m, raw: raw, trait: m.trait,
        label: "直線突襲！側閃", hitLabel: "突襲命中！" });
    }
  });
}

function pressAttack() {
  if (!char || dead || panelOpen || dlgOpen || screen !== "game") return;
  if (examState && examState.finished) return;
  ensureAudio();
  if (isSafeHere()) {
    showToast(zoneDisplayName(zone) + "唔可以攻擊，行出安全區先打得。", 2600);
    if (settings.vibration && navigator.vibrate) navigator.vibrate(18);
    return;
  }
  if (target && !target.dead && isJianghuPerson(target) && !char.pkMode) {
    autoAtk = false;
    showToast(target.name + "係江湖人，未開紅唔會打佢。要打先開紅，再自己點選佢。", 3400);
    return;
  }
  sitting = false; renderSkills();
  if (!target || target.dead) {
    var m = pickAutoTarget(650, 420);
    if (!m) { showToast("附近冇怪，行近啲再撳普攻（江湖人唔會自動鎖定）"); return; }
    lockTarget(m);
  }
  autoAtk = true;
  tryAttackHit();
}
function tryAttackHit() {
  if (!target || target.dead || atkCd > 0 || dead) return;
  var wt = currentWeaponType(char);
  var wdef = WEAPON_TYPES[wt];
  var dist = Math.hypot(target.x - player.x, target.y - player.y);
  if (dist > wdef.range) return;
  var d = derived(char);
  var tgt = target, comboNow = combo;
  atkAngle = faceToward(tgt.x, tgt.y);
  var ang = atkAngle;
  atkAnim = 0.24;
  // 普攻即時：撳掣即揮，唔入前搖隊列；節奏靠間隔＋三連頓挫（batch3b-26）
  atkCd = mxBasicInterval(wt, char.stats.agi, comboNow) *
    ((typeof buffs !== "undefined" && buffs && buffs.formYan > 0) ? 0.83 : 1); // fx3-124 雁行攻速 +20%
  var mult = [1, 1.12, 1.55][comboNow];
  var fxColor = MXFX_WEAPON[wt].color;
  mxBasicFx(wt, fxColor, ang, tgt);
  sfx("swing");
  gainWeaponProf(wt, 1);
  var raw = d.atk * mult * (0.92 + Math.random() * 0.16);
  var opts = { element: activeElement(), fxColor: fxColor,
    basicHit: true }; // fx3-175 普攻標記：命中火花/粒子代替圓圈
  if (wt === "dart") {
    // 暗器即時命中：唔等投射物飛，細閃光＋即時傷害；第三下多打一隻附近怪
    damageMonster(tgt, raw, false, opts);
    if (comboNow === 2) {
      var others = monsters.filter(function (o) {
        return o !== tgt && canAutoSelect(o) && Math.hypot(o.x - tgt.x, o.y - tgt.y) < 220;
      });
      var tgt2 = others[0];
      if (tgt2 && !tgt2.dead) {
        mxFxImpact(tgt2, "#f2d16b", false, { basicHit: true });
        damageMonster(tgt2, raw * 0.6, false, opts);
      }
    }
  } else if (wdef.proj) {
    // 弓：箭矢直線短飛行，箭形繪製，命中細閃
    var speed = 1150;
    var aim = mxFxAim(player.x, player.y - 36, tgt, speed);
    spawnProjectile(player.x, player.y - 36, tgt, raw,
      { element: opts.element, color: fxColor, fxColor: fxColor, straight: true,
        basicHit: true,
        shape: "arrow", aimX: aim.x, aimY: aim.y, speed: speed });
    if (comboNow === 2) {
      mxFxDelay(0.12, function () {
        if (tgt.dead) return;
        var aim2 = mxFxAim(player.x, player.y - 36, tgt, speed);
        spawnProjectile(player.x, player.y - 36, tgt, raw * 0.6,
          { element: opts.element, color: "#f2d16b", fxColor: fxColor, straight: true,
            basicHit: true,
            shape: "arrow", aimX: aim2.x, aimY: aim2.y, speed: speed });
      });
    }
  } else {
    // 近戰命中同步：弧光揮到中段（0.09s）先判定，嗰陣目標走出範圍／背後就落空
    mxFxDelay(0.09, function () {
      if (tgt.dead || dead) return;
      var dd = Math.hypot(tgt.x - player.x, tgt.y - player.y);
      var da = Math.atan2(tgt.y - player.y, tgt.x - player.x) - ang;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      if (dd > wdef.range + 30 || Math.abs(da) > 1.3) { mxFxMiss(tgt.x, tgt.y); return; }
      damageMonster(tgt, raw, comboNow === 2 && (wt === "blade" || wt === "spear"),
        { element: opts.element, fxColor: fxColor, basicHit: true,
          knock: comboNow === 2 && wt === "fist" ? 70 : 0 });
      if (comboNow === 2 && wt === "sword" && !tgt.dead) {
        mxFxDelay(0.09, function () {
          if (tgt.dead) return;
          mxFxRelease("bolt", fxColor, Math.atan2(tgt.y - player.y, tgt.x - player.x),
            120, tgt.x, tgt.y - 36, false);
          if (Math.hypot(tgt.x - player.x, tgt.y - player.y) <= wdef.range + 44)
            damageMonster(tgt, raw * 0.55, false, opts);
          else mxFxMiss(tgt.x, tgt.y);
        });
      }
    });
  }
  combo = (combo + 1) % 3;
  comboTimer = 2.2; // 節奏拉長後俾多啲時間追目標接三連
}
function damageMonster(m, raw, aoe, opts) {
  if (m.dead) return;
  opts = opts || {};
  if ((m.type === "jianghu" || m.hero) && !m.duelist && !char.pkMode) {
    addFloater(m.x, m.y - 110, "要開紅先打得", "#ffb3a8", 20);
    showToast(m.name + "係白名江湖人，要開紅先打得（選單 → 角色 → 開紅），殺咗加惡名", 3400);
    return;
  }
  var elMult = elementMult(opts.element, m.element);

var lifestealRate = (!opts.remote && char.m7 && char.m7.faction === "jimo")? 0.04: 0; // fx3-110 房主代客人判定唔吸血俾房主
  var dNow = derived(char);
  var crit = Math.random() < (opts.remote ? 0.06 : 0.06 + profLv(char, currentWeaponType(char)) * 0.002 + (dNow.crit || 0)); // fx3-110 客人會心跟基礎率，唔食房主熟練/裝備
  var elemBonus = (opts.element && !opts.remote) ? 1 + (dNow.elemBonus || 0) : 1; // fx3-110 客人招式唔食房主五行加成
  var dmg = Math.max(1, Math.round(raw * elMult * elemBonus * (crit ? 1.55 : 1)));
  // batch3b-30 等級壓制：越級打怪唔入肉（演武/比武/切磋豁免）
  if (zone !== "arena" && !m.duelist && !m.spar) {
    var mx30Diff = (m.lv || 0) - (opts.atkLv != null ? opts.atkLv : (char ? char.level : 0)); // fx3-110 等級壓制跟出招者等級
    if (mx30Diff < 0 && !m.boss && !m.big && m.type !== "jianghu" && !m.hero) {
      // fx3-8 等級差距輔助（只限普通怪）：高過怪每級+4%，上限+40%
      dmg = Math.round(dmg * (1 + Math.min(0.40, -mx30Diff * 0.04)));
    }
    if (mx30Diff > 0) {
      dmg = Math.max(1, Math.round(dmg * mx30OutMult(m.lv)));
      if (mx30Diff >= 5 && (!m.mx30HintAt || Date.now() - m.mx30HintAt > 6000)) {
        m.mx30HintAt = Date.now();
        addFloater(m.x, m.y - 150, "等級壓制 · 高你 " + mx30Diff + " 級", "#ffb3a8", 19);
      }
    }
  }
  // 五行護盾（試煉塔頭目層／江湖 BOSS）：要用剋制屬性打先破得，
  // 其他屬性同無屬性普攻只剩四分一傷；破盾後有一段脆弱期
  if (m.mx16Shield > 0) {
    if (opts.element === m.mx16ShieldEl || opts.element === "wuhe") {
      m.mx16Shield--;
      addFloater(m.x, m.y - 140, m.mx16Shield > 0 ? "破盾 " + m.mx16Shield : "護盾破咗！脆弱期",
        "#8fe388", 22);
      if (m.mx16Shield <= 0) { m.mx16VulnUntil = Date.now() + 8000; sfx("stun"); }
    } else {
      dmg = Math.max(1, Math.round(dmg * 0.25));
      if (!m.mx16ShieldHintAt || Date.now() - m.mx16ShieldHintAt > 2600) {
        m.mx16ShieldHintAt = Date.now();
        addFloater(m.x, m.y - 140, "護盾擋住 · 用" +
          (ELEMENTS[m.mx16ShieldEl] ? ELEMENTS[m.mx16ShieldEl].name : "") + "剋佢",
          "#7ac7f2", 20);
      }
    }
  } else if (m.mx16VulnUntil && Date.now() < m.mx16VulnUntil) {
    dmg = Math.round(dmg * 1.25);
  }
   m.hp -= dmg;
if (lifestealRate > 0 &&!dead) {
var dSteal = derived(char);
char.hp = Math.min(dSteal.maxHp, char.hp + dmg * lifestealRate);
}
m.flash = 0.18;
  m.mxLeanT = 0.22;
  m.mxLeanAng = Math.atan2(m.y - (opts.fromY != null ? opts.fromY : player.y),
    m.x - (opts.fromX != null ? opts.fromX : player.x));
  if (opts.fxColor) mxFxImpact(m, opts.fxColor, !!opts.fxBig, opts);
  m.aggro = true;
  m.mxReturn = false; // 歸位途中俾人打即返身追（玩家主動再開戰）
  mx32TouchCombat(m, 4); // 拖打承諾：持續打中就唔會脫戰歸位
  addFloater(m.x, m.y - (m.big || m.type === "wolf" ? 108 : 82),
    (crit ? "會心！ " : "") + dmg + (elMult > 1 ? " 相剋" : elMult < 1 ? " 被剋" : ""),
    crit ? "#ffd94a" : elMult > 1 ? "#ff9a3d" : elMult < 1 ? "#9ab8d8" : "#ffffff",
    crit ? 29 : elMult !== 1 ? 23 : 21);
  sfx("hit");
  if (opts.dot && !m.dots.some(function (dd) { return dd.kind === opts.dot; })) {
    m.dots.push({ kind: opts.dot, t: 4, tick: 0, dps: Math.max(4, dmg * 0.16) });
  }
  if (opts.slow) m.slow = Math.max(m.slow || 0, opts.slow);
  var dx = m.x - (opts.fromX != null ? opts.fromX : player.x),
    dy = m.y - (opts.fromY != null ? opts.fromY : player.y), len = Math.hypot(dx, dy) || 1;
  var kb = 11 + (opts.knock || 0);
  var kx = m.x + dx / len * kb, ky = m.y + dy / len * kb;
  if (!collides(kx, ky, 14, zone) && !isSafeHere(zone, kx, ky)) { m.x = kx; m.y = ky; }
  if (aoe) {
    monsters.slice().forEach(function (o) {
      if (o !== m && !o.dead && (!isJianghuPerson(o) || o === target) &&
          Math.hypot(o.x - m.x, o.y - m.y) < 105) {
        damageMonster(o, raw * 0.55, false, opts);
      }
    });
  }
  if (m.hp <= 0) killMonster(m);
  renderTarget();
  return { dmg: dmg, crit: crit, elMult: elMult }; // fx3-110 房主廣播傷害數字用（舊呼叫忽略）
}
