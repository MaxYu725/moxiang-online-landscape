
// ---- 舊 itemRow 圖示化（幫會／真招／輕功等沿用）----
var MX_GLYPH_ICON = { "紅": "pk", "洗": "wash", "藥": "potion", "氣": "drop", "書": "manual",
  "幫": "flag", "輕": "speed", "合": "orb", "導": "nav", "戰": "atk", "坐": "mind", "普": "atk" };
itemRow = function (icon, color, name, desc, btn) {
  var ico = MX_GLYPH_ICON[icon] ? mxIcon(MX_GLYPH_ICON[icon]) : escapeHtml(icon);
  return '<div class="itemRow"><div class="itemIcon" style="background:' + color + '">' + ico + "</div>" +
    '<div class="iMain"><div class="iName">' + escapeHtml(name) + '</div><div class="iDesc">' +
    desc + "</div></div>" + (btn || "") + "</div>";
};

// ---- Toast / 任務追蹤 / HUD 圖示 ----
var mxOrigToast = showToast;
showToast = function (msg, ms) {
  mxOrigToast(msg, ms);
  var ic = /銀|文|賣|買/.test(msg) ? "coin" : /升級|經驗/.test(msg) ? "exp" :
    /任務|懸賞/.test(msg) ? "quest" : /打造|強化|組合|分解/.test(msg) ? "craft" :
    /惡名|紅名|開紅/.test(msg) ? "pk" : /存檔/.test(msg) ? "save" : "luck";
  els.toast.innerHTML = mxIcon(ic) + "<span>" + escapeHtml(msg) + "</span>";
};
var mxOrigTracker = renderTracker;
renderTracker = function () {
  mxOrigTracker();
  var t = els.tracker.textContent;
  if (t) els.tracker.innerHTML = mxIcon("quest") + "<span>" + escapeHtml(t) + "</span>";
};
var mxOrigHud = renderHud;
renderHud = function () {
  mxOrigHud();
  if (!char) return;
  var sn = $("silverNum");
  if (sn && sn.dataset.v !== sn.textContent) {
    sn.dataset.v = sn.textContent;
    sn.innerHTML = mxIcon("coin") + escapeHtml(sn.dataset.v);
  }
  var hz = $("hudZone");
  if (hz && hz.dataset.v !== hz.textContent) {
    hz.dataset.v = hz.textContent;
    hz.innerHTML = mxIcon("map") + " " + escapeHtml(hz.dataset.v);
  }
};

// ---- 靜態裝飾：分頁圖示 / 選單掣 / 血條圖示 / 對話頭 / 設定頭 / 小彈窗 ----
(function mxDecorate() {
  var tabIcons = { char: "char", bag: "bag", skills: "skills", quest: "quest",
    map: "map", craft: "craft", party: "party", settings: "settings" };
  Array.prototype.forEach.call(document.querySelectorAll(".tabBtn"), function (btn) {
    var tab = btn.getAttribute("data-tab");
    btn.innerHTML = mxIcon(tabIcons[tab] || "grid") + "<span>" + btn.textContent + "</span>";
  });
  var menuBtn = $("menuBtn");
  if (menuBtn) {
    var badge = $("pointsBadge");
    menuBtn.innerHTML = mxIcon("grid");
    if (badge) menuBtn.appendChild(badge);
  }
  var barIcons = ["heart", "shield", "drop"];
  Array.prototype.forEach.call(document.querySelectorAll(".bar .lab"), function (lab, i) {
    lab.innerHTML = mxIcon(barIcons[i] || "heart") + lab.textContent;
  });
  var expLab = document.querySelector("#expRow .lab");
  if (expLab) expLab.innerHTML = mxIcon("exp") + expLab.textContent;
  // 對話頭：肖像 + 名 + 角色牌；文字入 body
  var dlg = $("dialogue");
  if (dlg && !$("mxDlgPortrait")) {
    var head = document.createElement("div");
    head.className = "mxDlgHead";
    head.innerHTML = '<span class="mxPortrait" id="mxDlgPortrait" aria-hidden="true"></span>' +
      '<div style="min-width:0"><div id="dlgName2"></div><div id="mxDlgRole" style="display:flex;gap:calc(var(--u)*4px);margin-top:calc(var(--u)*3px);flex-wrap:wrap"></div></div>';
    var body = document.createElement("div");
    body.className = "mxDlgBody";
    var nameEl = $("dlgName"), textEl = $("dlgText"), optsEl = $("dlgOpts");
    dlg.insertBefore(head, dlg.firstChild);
    head.querySelector("#dlgName2").appendChild(nameEl);
    dlg.insertBefore(body, optsEl);
    body.appendChild(textEl);
  }
  // 設定頭 + 每行圖示
  var sec = $("settingsSection");
  if (sec && !sec.querySelector(".mxSetHead")) {
    var sh = document.createElement("div");
    sh.className = "mxSetHead";
    sh.innerHTML = mxHead("settings", "設定", mxChip("save", "自動儲存"));
    sec.insertBefore(sh, sec.firstChild);
    var setIcons = { "左手模式": "hand", "視角縮放": "zoom", "介面大小": "ui", "搖桿大小": "joy",
      "技能掣透明度": "eye", "傷害數字": "atk", "震動": "vib", "音效": "sound", "畫質": "quality",
      "自動導航（輔助）": "nav", "自動戰鬥（輔助）": "auto", "存檔": "save" };
    Array.prototype.forEach.call(sec.querySelectorAll(".lab"), function (lab) {
      var ic = setIcons[lab.textContent.trim()];
      if (ic) lab.innerHTML = mxIcon(ic) + "<span>" + lab.textContent + "</span>";
    });
    // 分組：顯示／操作／聲音／存檔（只搬 DOM，id 同事件唔郁）
    var rowByLab = {};
    Array.prototype.forEach.call(sec.querySelectorAll(".row,.sliderRow"), function (row) {
      var lab = row.querySelector(".lab");
      if (lab) rowByLab[lab.textContent.trim()] = row;
    });
    var homeBtnEl = $("homeBtn"), saveRowEl = rowByLab["存檔"];
    [["顯示", "eye", ["視角縮放", "介面大小", "技能掣透明度", "傷害數字", "畫質"]],
     ["操作", "hand", ["左手模式", "搖桿大小", "震動", "自動導航（輔助）", "自動戰鬥（輔助）"]],
     ["聲音", "sound", ["音效"]]].forEach(function (grp) {
      var gh = document.createElement("div");
      gh.className = "mxSetGroup";
      gh.innerHTML = mxIcon(grp[1]) + grp[0];
      sec.insertBefore(gh, saveRowEl);
      grp[2].forEach(function (name) {
        if (rowByLab[name]) sec.insertBefore(rowByLab[name], saveRowEl);
      });
      if (grp[0] === "操作") {
        sec.insertBefore(homeBtnEl, saveRowEl);
        if ($("homeDesc")) sec.insertBefore($("homeDesc"), saveRowEl);
      }
    });
    if (rowByLab["存檔"]) {
      var sh2 = document.createElement("div");
      sh2.className = "mxSetGroup";
      sh2.innerHTML = mxIcon("save") + "存檔";
      sec.insertBefore(sh2, rowByLab["存檔"]);
    }
  }
  // 小彈窗標題圖示
  [["createOverlay", "char"], ["deleteOverlay", "x"], ["deathOverlay", "heart"], ["examResult", "exam"]]
    .forEach(function (pair) {
      var ov = $(pair[0]);
      if (!ov) return;
      var h2 = ov.querySelector("h2");
      if (h2 && !h2.querySelector(".mxIco")) h2.innerHTML = mxIcon(pair[1]) + "<span>" + h2.textContent + "</span>";
    });
  // 儀式卡圖示
  [["ceremonyCard-huajing", "sun"], ["ceremonyCard-jimo", "pk"]].forEach(function (pair) {
    var el = $(pair[0]);
    if (!el) return;
    var big = el.querySelector(".big");
    if (big && !big.querySelector(".mxIco"))
      big.innerHTML = mxIcon(pair[1], "lg") + " " + big.textContent;
  });
  // 面板遮罩（撳出面關閉）
  var panel = $("panel");
  if (panel && !$("panelScrim")) {
    var scrim = document.createElement("div");
    scrim.id = "panelScrim";
    scrim.className = "hidden";
    panel.parentNode.insertBefore(scrim, panel);
    scrim.addEventListener("click", function () { sfx("click"); setPanel(false); });
  }
})();
var mxOrigSetPanel = setPanel;
setPanel = function (open, tab) {
  if (open) mxScrollReset = true; // 開頁停喺頂，唔還原上次捲動位置
  mxOrigSetPanel(open, tab);
  var scrim = $("panelScrim");
  if (scrim) scrim.classList.toggle("hidden", !open);
};

// Debug/verification hook (not user-facing).

// ================= 第三輪：長列表分類（子頁籤／摺疊組） =================
var mxCharTab = "equip", mxBagSub = "all", mxSkillCat = "weapon";
var mxMapTab = "route", mxPartyTab = "formation", mxCraftSlotFilter = "all";
var mxScrollPos = {}, mxScrollKey = "", mxScrollReset = false;
function mxTabs(attr, tabs, cur) {
  return '<div class="mxStickyTabs"><span class="mxSubTabs">' + tabs.map(function (t) {
    return '<button class="mxSubTab" type="button" ' + attr + '="' + t[0] + '" aria-pressed="' +
      String(cur === t[0]) + '">' + mxIcon(t[2]) + t[1] + (t[3] ? " " + t[3] : "") + "</button>";
  }).join("") + "</span></div>";
}
// 其他頁頂欄（跟角色頁 mxCharHead 同一佈局）：標題｜分段條｜平面讀數 一行
function mxPageHead(icon, title, attr, tabs, cur, readoutsHtml) {
  return '<div class="mxPageHead"><span class="mxPageId">' + mxIcon(icon) +
    escapeHtml(title) + '</span><span class="mxSubTabs mxPageTabs">' + tabs.map(function (t) {
      return '<button class="mxSubTab" type="button" ' + attr + '="' + t[0] +
        '" aria-pressed="' + String(cur === t[0]) + '">' + mxIcon(t[2]) + t[1] +
        (t[3] ? " " + t[3] : "") + "</button>";
    }).join("") + '</span><span class="mxPageRes">' + (readoutsHtml || "") + "</span></div>";
}
var mxFoldState = {}; // 摺疊狀態記住（唔入存檔）：撳過就跟用戶，唔再每次重開重置
function mxGroup(icon, title, count, body, open, key) {
  var isFold = key && key.indexOf("f:") === 0;
  if (isFold && key in mxFoldState) open = mxFoldState[key];
  return '<details class="mxGroup"' + (open ? " open" : "") + '><summary' +
    (key ? (isFold ? ' data-foldkey="' + key + '"' : ' data-setgroup="' + key + '"') : "") + '>' + mxIcon(icon) +
    escapeHtml(title) + '<span class="mxGroupCount">' + (count || "") + '</span>' +
    '<span class="mxGroupArrow">▸</span></summary><div class="mxGroupBody">' + body + "</div></details>";
}
document.addEventListener("click", function (e) {
  var sum = e.target.closest && e.target.closest("[data-foldkey]");
  if (!sum) return;
  var det = sum.parentElement;
  if (det) mxFoldState[sum.getAttribute("data-foldkey")] = !det.open;
});
function mxScrollKeyNow() {
  return [panelTab, mxCharTab, bagFilter, mxBagSub, mxSkillCat, mxSkillGrp, mxQuestTab,
    mxBountyFilter, mxMapTab, mxPartyTab].join("|");
}
var mxOrigRenderPanel3 = renderPanel;
renderPanel = function () {
  var body = $("panelBody");
  if (body && mxScrollKey) mxScrollPos[mxScrollKey] = body.scrollTop;
  mxOrigRenderPanel3();
  mxScrollKey = mxScrollKeyNow();
  if (body) {
    body.scrollTop = mxScrollReset ? 0 : (mxScrollPos[mxScrollKey] || 0);
    mxScrollReset = false;
    requestAnimationFrame(updatePanelScrollHint);
  }
};
// 切分類時捲返頂（capture 先記低，舊 handler render 時一齊生效）
$("panelBody").addEventListener("click", function (e) {
  if (!e.target.closest) return;
  if (e.target.closest("[data-bagfilter]")) mxBagSub = "all";
  if (e.target.closest("[data-mxmapsel]") && !e.target.closest("[data-travel]")) mxMapTab = "detail";
  if (e.target.closest("[data-bagfilter],[data-mxquesttab],[data-mxbountyfilter],[data-mxskillgrp],[data-mxmapsel]"))
    mxScrollReset = true;
}, true);
$("panelBody").addEventListener("click", function (e) {
  if (!char || !e.target.closest) return;
  var t;
  if ((t = e.target.closest("[data-mxchartab]"))) { mxCharTab = t.getAttribute("data-mxchartab"); mxScrollReset = true; sfx("click"); renderPanel(); return; }
  if ((t = e.target.closest("[data-mxbagsub]"))) { mxBagSub = t.getAttribute("data-mxbagsub"); mxScrollReset = true; sfx("click"); renderPanel(); return; }
  if ((t = e.target.closest("[data-mxgotoskill]"))) { panelTab = "skills"; mxSkillCat = t.getAttribute("data-mxgotoskill"); mxScrollReset = true; sfx("click"); renderPanel(); return; }
  if ((t = e.target.closest("[data-mxskillcat]"))) { mxSkillCat = t.getAttribute("data-mxskillcat"); mxScrollReset = true; sfx("click"); renderPanel(); return; }
  if ((t = e.target.closest("[data-mxmaptab]"))) { mxMapTab = t.getAttribute("data-mxmaptab"); mxScrollReset = true; sfx("click"); renderPanel(); return; }
  if ((t = e.target.closest("[data-mxpartytab]"))) { mxPartyTab = t.getAttribute("data-mxpartytab"); mxScrollReset = true; sfx("click"); renderPanel(); return; }
  if ((t = e.target.closest("[data-mxgotab]"))) { panelTab = t.getAttribute("data-mxgotab"); mxScrollReset = true; sfx("click"); renderPanel(); return; }
});


// ---- 第四輪：裝備詳情／替換比較／屬性收益（只計顯示，唔改平衡）----
function mxGearKeyStatShort(g) {
  var def = GEAR_DEFS[g.def];
  if (def.slot === "weapon") return "攻擊 +" + Math.round(gearStatValue(g, "atk"));
  if (def.slot === "armor") return "防+" + Math.round(gearStatValue(g, "def")) +
    (gearStatValue(g, "hp") ? " 命+" + Math.round(gearStatValue(g, "hp")) : "");
  if (def.slot === "head") return "護+" + Math.round(gearStatValue(g, "shield")) +
    " 內+" + Math.round(gearStatValue(g, "mp"));
  if (def.slot === "trinket") return "會心+" + Math.round(gearStatValue(g, "crit") * 1000) / 10 + "%";
  return "移速+" + Math.round(gearStatValue(g, "speed") * 100) + "%";
}
function mxCompareHtml(g) {
  var def = GEAR_DEFS[g.def], cur = equippedGear(char, def.slot);
  if (!cur || cur.uid === g.uid) return "";
  var parts = [];
  ["atk", "def", "hp", "shield", "mp", "mind"].forEach(function (k) {
    var diff = Math.round(gearStatValue(g, k) - gearStatValue(cur, k));
    if (diff) parts.push('<span class="' + (diff > 0 ? "mxCmpPos" : "mxCmpNeg") + '">' +
      STAT_LABELS[k] + " " + (diff > 0 ? "+" : "") + diff + "</span>");
  });
  ["crit", "elem"].forEach(function (k) {
    var diff = Math.round((gearStatValue(g, k) - gearStatValue(cur, k)) * 1000) / 10;
    if (diff) parts.push('<span class="' + (diff > 0 ? "mxCmpPos" : "mxCmpNeg") + '">' +
      STAT_LABELS[k] + " " + (diff > 0 ? "+" : "") + diff + "%</span>");
  });
  var spd = Math.round((gearStatValue(g, "speed") - gearStatValue(cur, "speed")) * 100);
  if (spd) parts.push('<span class="' + (spd > 0 ? "mxCmpPos" : "mxCmpNeg") + '">移速 ' +
    (spd > 0 ? "+" : "") + spd + "%</span>");
  return parts.length ? "對比已裝備：" + parts.join(" · ")
    : '<span class="mxCmpSame">對比已裝備：屬性相同</span>';
}

// ---- 第五輪：彩色圖示圓牌（角色頁統一圖示語言）----
var MX_STAT_STYLE = {
  atk: ["atk", "#c0392b"], crit: ["crit", "#c9930a"],
  elem: ["orb", "#c9a227"],
  hp: ["heart", "#c9557a"], shield: ["shield", "#4a90c2"], def: ["shield", "#2e7d74"],
  mp: ["drop", "#3a7bd5"], speed: ["speed", "#3f9e4d"], aspd: ["bolt", "#d98e04"],
  range: ["bow", "#8e5aa8"], coin: ["coin", "#c9930a"], skill: ["exp", "#d9822b"],
  luck: ["luck", "#b45aa8"], str: ["str", "#b03a2e"], agi: ["agi", "#2e7d74"],
  vit: ["heart", "#c9557a"], mind: ["mind", "#4a90c2"], points: ["plus", "#c0392b"],
  prof: ["blade", "#8a5a34"], gem: ["gem", "#8e5aa8"], set: ["armor", "#3f9e4d"],
  bag: ["bag", "#d9822b"], craft: ["craft", "#d9822b"]
};
// 最後一輪：屬性圖示唔再入圓牌，改平面彩色字形（讀數，唔係掣）
function mxDisc(icon, bg, size) {
  return '<span class="mxGlyph" style="width:calc(var(--u)*' + size + 'px);height:calc(var(--u)*' +
    size + 'px);color:color-mix(in srgb,' + bg + ' 62%,#fff7e0)">' + mxIcon(icon) + "</span>";
}
function mxStatDisc(key, size) {
  var st = MX_STAT_STYLE[key] || ["orb", "#5a4630"];
  return mxDisc(st[0], st[1], size);
}
function mxEqDetailHtml(slot, slotLab, cur) {
  var slotIcon = slot === "weapon" ? currentWeaponType(char) : slot === "armor" ? "armor" : slot === "head" ? "head" : slot === "trinket" ? "trinket" : "boots";
  if (!cur) {
    return '<div class="mxEqDetail"><div class="mxEqDetailTop">' +
      '<span class="mxEqDetailIco" style="background:#5a4630">' + mxIcon(slotIcon) + "</span>" +
      '<div style="min-width:0"><div class="mxEqDetailName" style="color:var(--dim)"><span class="nm">' + slotLab + "未裝備</span></div>" +
      '<div class="mxEqDetailMeta">打怪跌裝、商店買，或者去打造一件著上</div></div></div>' +
      '<div class="mxEqChips"><span class="mxEqChip dim">' + mxStatDisc("set", 22) +
      "著上先有屬性同套裝加成</span></div>" +
      '<div class="mxEqChips"><span class="mxEqChip dim">' + mxDisc("orb", "#5a4630", 22) +
      "鑲槽同強化喺打造頁處理</span></div>" +
      '<div class="mxEqActions"><button class="mxBtn primary" type="button" data-mxcraftopen="1">' +
      mxIcon("craft", "ic-orange") + '打造</button><button class="mxBtn" type="button" data-mxgotab="bag">' +
      mxIcon("bag", "ic-orange") + "去背包揀</button></div></div>";
  }
  var def = GEAR_DEFS[cur.def], q = QUALITY_DEFS[gearQuality(cur)], chips = [], sockChips = [];
  ["atk", "def", "hp", "shield", "mp", "mind"].forEach(function (k) {
    var v = gearStatValue(cur, k);
    if (v) chips.push('<span class="mxEqChip">' + mxStatDisc(k, 22) + STAT_LABELS[k] + " +" + Math.round(v) + "</span>");
  });
  ["crit", "elem"].forEach(function (k) {
    var v = gearStatValue(cur, k);
    if (v) chips.push('<span class="mxEqChip">' + mxStatDisc(k, 22) + STAT_LABELS[k] + " +" +
      Math.round(v * 1000) / 10 + "%</span>");
  });
  var spd = gearStatValue(cur, "speed");
  if (spd) chips.push('<span class="mxEqChip">' + mxStatDisc("speed", 22) + "移速 +" + Math.round(spd * 100) + "%</span>");
  var sockets = Array.isArray(cur.sockets) && cur.sockets.length ? cur.sockets
    : new Array(gearSocketCount(cur)).fill(null);
  sockets.forEach(function (sid) {
    if (sid && MAT_DEFS[sid]) {
      var shortLab = { atk: "攻", def: "防", hp: "命", shield: "護", mp: "內", crit: "會心",
        elem: "五行", str: "力", agi: "敏", vit: "體", mind: "心" }[MAT_DEFS[sid].stat] || STAT_LABELS[MAT_DEFS[sid].stat];
      sockChips.push('<span class="mxEqChip">' +
        mxDisc("gem", MAT_DEFS[sid].color, 22) + MAT_DEFS[sid].name + " " + shortLab +
        statValText(MAT_DEFS[sid].stat, MAT_DEFS[sid].val) + "</span>");
    } else sockChips.push('<span class="mxEqChip dim">' + mxDisc("orb", "#5a4630", 22) + "空槽</span>");
  });
  var set = setOfDef(cur.def);
  if (set) {
    var st = setStatus(char).filter(function (x) { return x.set.id === set.id; })[0];
    sockChips.push('<span class="mxEqChip set">' + mxStatDisc("set", 22) + set.name + " " +
      (st ? st.count : 0) + "/5</span>");
  } else {
    sockChips.push('<span class="mxEqChip dim">' + mxStatDisc("gem", 22) + "鑲槽 " +
      sockets.filter(Boolean).length + "/" + sockets.length + "</span>");
  }
  return '<div class="mxEqDetail"><div class="mxEqDetailTop">' +
    '<span class="mxEqDetailIco" style="background:' + def.color + ";border-color:" + q.color + '">' +
    mxIcon(mxGearIconName(def)) + "</span>" +
    '<div style="min-width:0"><div class="mxEqDetailName" style="color:' + q.color + '">' +
    '<span class="nm">' + escapeHtml(def.name) + "</span>" +
    ((cur.plus || 0) > 0 ? '<span class="mxPlusBadge" style="color:' + plusColor(cur.plus) + '">+' + cur.plus + "</span>" : "") +
    '</div><div class="mxEqDetailMeta">' + slotLab + " · " + q.name + "裝" +
    (def.wtype ? " · " + WEAPON_TYPES[def.wtype].name : "") + " · Lv." + (def.lv || 1) + "+ · " +
    ((cur.plus || 0) > 0 ? "強化 +" + cur.plus : "未強化") + " · 售 " + gearSellValue(cur) + " 文</div></div></div>" +
    '<div class="mxEqChips">' + chips.join("") + "</div>" +
    '<div class="mxEqChips">' + sockChips.join("") + "</div>" +
    '<div class="mxEqActions">' +
    '<button class="mxBtn" type="button" data-unequip="' + cur.uid + '">' + mxIcon("swap", "ic-teal") + "卸下</button>" +
    '<button class="mxBtn" type="button" data-mxcraftopen="1">' + mxIcon("craft", "ic-orange") + "打造</button>" +
    '<button class="mxBtn" type="button" disabled title="先卸下先賣得">' + mxIcon("sell", "ic-gold") +
    "賣 " + gearSellValue(cur) + "</button></div></div>";
}
function mxEqAltHtml(g, cur) {
  var def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
  var cmp = mxCompareHtml(g);
  var lvOk = char.level >= (def.lv || 1);
  var line2 = !lvOk ? '<span class="mxCmpNeg">要 Lv.' + (def.lv || 1) + " 先著得</span>"
    : cmp || '<span class="mxCmpSame">著上即生效</span>';
  return '<div class="mxEqAlt"><span class="mxEqAltIco" style="background:' + def.color +
    ";border-color:" + q.color + '">' + mxIcon(mxGearIconName(def)) + "</span>" +
    '<span class="mxEqAltMain"><span class="mxEqAltName" style="color:' + q.color + '">' +
    '<span class="nm">' + escapeHtml(def.name) + "</span>" +
    ((g.plus || 0) > 0 ? '<span class="mxPlusBadge" style="color:' + plusColor(g.plus) + '">+' + g.plus + "</span>" : "") +
    '<span class="mxEqAltQ">' + q.name + "裝 Lv." + (def.lv || 1) + "</span></span>" +
    '<span class="mxEqAltMeta" style="display:block">' + mxGearKeyStat(g) + " · " + line2 + "</span></span>" +
    '<button class="mxBtn primary" type="button" data-equip="' + g.uid + '"' +
    (lvOk ? "" : " disabled") + ">裝備</button>" +
    '<button class="mxBtn" type="button" data-sell="' + g.uid + '">' +
    (bagSellArmUid === g.uid ? "確認賣" : "賣 " + gearSellValue(g)) + "</button></div>";
}
function mxAttrGainText(stat, d) {
  char.stats[stat]++;
  var d2 = derived(char);
  char.stats[stat]--;
  var parts = [], atkDiff = d2.atk - d.atk;
  if (atkDiff > 0.05) parts.push("攻擊+" + atkDiff.toFixed(1));
  if (d2.maxHp !== d.maxHp) parts.push("生命+" + (d2.maxHp - d.maxHp));
  if (d2.maxSh !== d.maxSh) parts.push("護體+" + (d2.maxSh - d.maxSh));
  if (d2.maxMp !== d.maxMp) parts.push("內力+" + (d2.maxMp - d.maxMp));
  if (Math.abs(d2.def - d.def) > 0.01) parts.push("防禦+" + (d2.def - d.def).toFixed(1));
  if (stat === "agi") {
    var cd = WEAPON_TYPES[currentWeaponType(char)].cd;
    var before = Math.max(0.3, (0.56 - char.stats.agi * 0.004) * cd);
    var after = Math.max(0.3, (0.56 - (char.stats.agi + 1) * 0.004) * cd);
    parts.push(before > after ? "攻速+" + ((before / after - 1) * 100).toFixed(1) + "%" : "攻速已到上限");
  }
  if (!parts.length) parts.push(stat === "str" ? "換刀劍槍拳先食力量" : "換弓／暗器先食敏捷");
  return "每+1：" + parts.join(" ");
}
var mxOrigRenderPanel4 = renderPanel;
renderPanel = function () {
  mxOrigRenderPanel4();
  var fit = panelTab === "char" && (mxCharTab === "equip" || mxCharTab === "attr" ||
    mxCharTab === "train" || mxCharTab === "jianghu");
  $("panel").classList.toggle("mxFit", !!fit);
  requestAnimationFrame(updatePanelScrollHint);
};

// ---- 角色：裝備／屬性／套裝／修煉／江湖 ----
// 套裝分組摺疊狀態：預設只展開「我嘅套裝」，撳過就記住（唔入存檔）
var mxSetOpen = { mine: true };
$("panelBody").addEventListener("click", function (e) {
  var sum = e.target.closest && e.target.closest("[data-setgroup]");
  if (!sum) return;
  var det = sum.parentElement;
  mxSetOpen[sum.getAttribute("data-setgroup")] = !(det && det.open);
});
function mxSetCard(st) {
  var repDef = GEAR_DEFS[st.set.pieces[0]];
  var repQ = QUALITY_DEFS[Math.max(0, Math.min(3, gearBaseQuality(repDef)))];
  var pieces = st.set.pieces.map(function (pid) {
    var def = GEAR_DEFS[pid];
    var has = char.gear.some(function (g) { return g.def === pid; });
    var worn = MX15_SLOTS.some(function (slot) {
      var g = equippedGear(char, slot); return g && g.def === pid;
    });
    var cls = worn ? "worn" : has ? "owned" : "missing";
    var lab = worn ? "✓ 著緊" : has ? "✓ 有" : "未有";
    return '<span class="mxSetPiece ' + cls + '">' +
      '<span class="mxSetPieceIco" style="background:' + def.color + '">' + mxIcon(mxGearIconName(def)) + "</span>" +
      '<span class="tx"><span class="pn">' + escapeHtml(def.name) + '</span>' +
      '<span class="ps">' + lab + "</span></span></span>";
  }).join("");
  var owned = typeof st.owned === "number" ? st.owned
    : st.set.pieces.filter(function (pid) {
        return char.gear.some(function (g) { return g.def === pid; });
      }).length;
  return '<div class="mxSetCard' + (st.count >= 2 ? " active" : "") + '">' +
    '<div class="mxSetLeft"><div class="mxSetHead"><span class="mxSetRepIco" style="background:' +
    repDef.color + ";border-color:" + repQ.color + '">' + mxIcon(mxGearIconName(repDef)) + "</span>" +
    '<span class="mxSetNameCol"><span class="mxCardTitle">' + escapeHtml(st.set.name) + "</span>" +
    '<span class="mxSetPips">' +
    [0, 1, 2, 3, 4].map(function (i) { return '<i class="' + (i < st.count ? "on" : "") + '"></i>'; }).join("") +
    "</span></span></div>" +
    '<div class="mxSetProg"><span>著緊 <b>' + st.count + "/5</b></span>" +
    '<span class="mxBar"><i style="width:' + Math.round(owned / 5 * 100) + '%"></i></span>' +
    "<span>收集 <b>" + owned + "/5</b></span></div></div>" +
    '<div class="mxSetPieces">' + pieces + "</div>" +
    '<div class="mxSetBonus">' +
    '<span class="ln' + (st.count >= 2 ? " on" : "") + '"><span class="tag">2 件' +
    (st.count >= 2 ? " ✓" : "") + '</span><span class="bt">' + escapeHtml(st.set.desc2.replace(/^2\s*件\s*[:：]\s*/, "")) + "</span></span>" +
    '<span class="ln' + (st.count >= 3 ? " on" : "") + '"><span class="tag">3 件' +
    (st.count >= 3 ? " ✓" : "") + '</span><span class="bt">' + escapeHtml(st.set.desc3.replace(/^3\s*件\s*[:：]\s*/, "")) + "</span></span>" +
    (st.set.desc5 ? '<span class="ln' + (st.count >= 5 ? " on" : "") + '"><span class="tag">5 件' +
      (st.count >= 5 ? " ✓" : "") + "</span>" +
      '<span class="bt">' + escapeHtml(st.set.desc5.replace(/^5\s*件\s*[:：]\s*/, "")) + "</span></span>" : "") +
    "</div></div>";
}
// 套裝總覽小卡：填終局組空格，顯示已著套裝加成總計同收集進度
function mxSetOverviewCard(all) {
  var labels = { atk: "攻擊", def: "防禦", hp: "生命", shield: "護體", mp: "內力",
    agi: "敏捷", crit: "會心", elem: "五行攻擊", speed: "移速" };
  var pctKeys = { crit: 1, elem: 1, speed: 1 };
  var total = {};
  all.forEach(function (st) {
    [st.count >= 2 ? st.set.bonus2 : null, st.count >= 3 ? st.set.bonus3 : null, st.count >= 5 ? st.set.bonus5 : null].forEach(function (bonus) {
      if (!bonus) return;
      Object.keys(bonus).forEach(function (k) { total[k] = (total[k] || 0) + bonus[k]; });
    });
  });
  var bonusText = Object.keys(labels).filter(function (k) { return total[k]; }).map(function (k) {
    return labels[k] + " +" + (pctKeys[k] ? Math.round(total[k] * 1000) / 10 + "%" : Math.round(total[k]));
  }).join("、");
  var ownedPieces = all.reduce(function (n, st) { return n + st.owned; }, 0);
  var totalPieces = all.reduce(function (n, st) { return n + st.set.pieces.length; }, 0);
  var fullSets = all.filter(function (st) { return st.owned >= st.set.pieces.length; }).length;
  var wornPieces = all.reduce(function (n, st) { return n + st.count; }, 0);
  var pct = totalPieces ? Math.round(ownedPieces / totalPieces * 100) : 0;
  return '<div class="mxSetOvStrip">' + mxIcon("gem") +
    '<span><span class="k">已著加成 </span><span class="v">' +
    (bonusText ? escapeHtml(bonusText) : "未著齊 2 件，暫無套裝加成") + "</span></span>" +
    '<span><span class="k">收集 </span><span class="v"><b>' + ownedPieces + "</b>/" + totalPieces +
    " 件 · 齊套 <b>" + fullSets + "</b>/" + all.length + " 套（" + pct + "%）</span></span>" +
    '<span class="mxBar"><i style="width:' + pct + '%"></i></span>' +
    '<span><span class="k">著緊 </span><span class="v"><b>' + wornPieces + "</b> 件</span></span></div>";
}
mxCharHtml = function (d) {
  var robe = ROBES[char.robe], hair = HAIRS[char.hair];
  var wg = equippedGear(char, "weapon");
  var wq = wg ? QUALITY_DEFS[gearQuality(wg)].color : "#c9c9c9";
  var charTabs = [["equip", "裝備", "armor", "#d9822b"], ["attr", "屬性", "str", "#b03a2e"],
    ["sets", "套裝", "gem", "#8e5aa8"], ["train", "修煉", "orb", "#2e7d74"],
    ["jianghu", "江湖", "pk", "#96281b"], ["life", "江湖志", "sun", "#4a7a3a"]];
  var html = '<div class="mxCharHead' +
    (mxCharTab === "attr" ? "" : " mxCharHeadFixed") + '">' +
    '<div class="mxCharId">' + mxDisc("char", "#96281b", 24) +
    '<span class="nm">' + escapeHtml(char.name) + '</span><span class="lv">Lv.' + char.level + " · " +
    WEAPON_TYPES[currentWeaponType(char)].name + "</span></div>" +
    '<div class="mxCharTabs">' + charTabs.map(function (t) {
      return '<button class="mxCharTab" type="button" data-mxchartab="' + t[0] + '" aria-pressed="' +
        String(mxCharTab === t[0]) + '">' + mxIcon(t[2]) + t[1] +
        (t[0] === "attr" && char.points > 0 ? '<span class="mxTabBadge">' + char.points + "</span>" : "") +
        "</button>";
    }).join("") + "</div>" +
    '<div class="mxCharRes">' +
    '<span class="mxResChip">' + mxStatDisc("coin", 22) + "<b>" + char.silver + "</b>文</span>" +
    '<span class="mxResChip">' + mxStatDisc("skill", 22) + "技能點<b>" + char.skillPoints + "</b></span>" +
    '<span class="mxResChip">' + mxStatDisc("luck", 22) + "氣運<b>" + Math.floor(char.luck.val) +
    "</b>+" + luckBonusPct(char) + "%</span></div></div>";
  if (mxCharTab === "equip") {
    var slot = mxSlotSel, slotLab = MX15_SLOT_NAME[slot] || "武器";
    var cur = equippedGear(char, slot);
    var alts = char.gear.filter(function (g) {
      return GEAR_DEFS[g.def].slot === slot && (!cur || g.uid !== cur.uid);
    }).sort(function (a, b) { return gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0); });
    var ag = equippedGear(char, "armor"), sg = equippedGear(char, "shoes");
    var hg = equippedGear(char, "head"), tg = equippedGear(char, "trinket");
    var fac = factionDef();
    var auraKind = fac ? (fac.name === "極魔" ? "jimo" : "huajing") : "none";
    html += '<div class="mxEqGrid"><div class="mxDoll mxEqDoll mxEqDoll-' + auraKind + '">' +
      '<div class="mxFigure">' + mxFigure(robe.robe, robe.sash, hair, currentWeaponType(char), wq,
        wg ? (wg.plus || 0) : 0, { aura: auraKind,
          armorQ: ag ? QUALITY_DEFS[gearQuality(ag)].color : null,
          shoesQ: sg ? QUALITY_DEFS[gearQuality(sg)].color : null,
          head: hg ? { look: GEAR_DEFS[hg.def].look || "cloth", color: GEAR_DEFS[hg.def].color,
            q: QUALITY_DEFS[gearQuality(hg)].color } : null,
          trinket: tg ? { color: GEAR_DEFS[tg.def].color,
            q: QUALITY_DEFS[gearQuality(tg)].color } : null,
          setFx: (typeof mx16WornSetFx === "function") ? mx16WornSetFx() : null }) + "</div>" +
      mxSlotCard("head", "頭飾 · 頭", "mxSlotHead") +
      mxSlotCard("armor", "衣甲 · 身軀", "mxSlotArmor") +
      mxSlotCard("weapon", "武器 · 手", "mxSlotWeapon") +
      mxSlotCard("trinket", "飾物 · 腰", "mxSlotAcc") +
      mxSlotCard("shoes", "鞋 · 腳", "mxSlotShoes") +
      '<div class="mxRealmTag mxRealmTag-' + auraKind + '">' +
      mxIcon(auraKind === "jimo" ? "bolt" : auraKind === "huajing" ? "sun" : "orb") +
      (fac ? fac.name + "之身" : "未定境界") + "</div></div>";
    html += '<div class="mxEqRight">' + mxEqDetailHtml(slot, slotLab, cur) +
      '<div class="mxEqAltHead">' + mxIcon("bag") + "背包替換 · " + slotLab + "（" + alts.length + "）" +
      (alts.length > 2 ? '<span class="mxEqAltNote">清單內上下捲</span>' : "") + "</div>";
    if (!alts.length) {
      html += '<div class="mxEqEmpty"><span>背包冇其他' + slotLab +
        "。打怪跌裝、商店買，或者去打造強化而家呢件。</span>" +
        '<button class="mxBtn" type="button" data-mxcraftopen="1">' + mxIcon("craft") + "打造</button></div>";
    } else {
      html += '<div class="mxEqAltList">' + alts.map(function (g) { return mxEqAltHtml(g, cur); }).join("") + "</div>";
    }
    html += "</div></div>";
    var totals = [["atk", "攻擊", Math.round(d.atk)], ["def", "防禦", Math.round(d.def)],
      ["hp", "生命", d.maxHp], ["shield", "護體", d.maxSh], ["mp", "內力", d.maxMp],
      ["speed", "移速", Math.round(d.speed * 100) + "%"]];
    html += '<div class="mxEqTotals">' + totals.map(function (t) {
      return '<div class="mxEqTotal">' + mxStatDisc(t[0], 22) + '<span class="k">' + t[1] +
        '</span><span class="v">' + t[2] + "</span></div>";
    }).join("") + "</div>";
    return html;
  }
  if (mxCharTab === "attr") {
    var need = expNeed(char.level), wt = currentWeaponType(char);
    html += '<div class="mxAtHead">' + mxDisc("exp", "#8e5aa8", 24) +
      '<div class="mxAtExp"><div class="mxAtExpLab"><span>經驗 · 距離 Lv.' + (char.level + 1) +
      " 仲差 " + Math.max(0, need - char.exp) + '</span><span>' + char.exp + " / " + need +
      "（" + Math.min(100, Math.round(char.exp / need * 100)) + "%）</span></div>" +
      '<div class="mxBar exp"><i style="width:' + Math.min(100, char.exp / need * 100) + '%"></i></div></div>' +
      '<div class="mxAtPoints' + (char.points > 0 ? " hot" : "") + '">' + mxStatDisc("points", 22) +
      (char.points > 0 ? "自由點數 <b>" + char.points + "</b> 點未加，撳左邊 + 加點" : "自由點數 <b>0</b>") +
      "</div></div>";
    var defs = [["str", "力量", "刀劍槍拳嘅攻擊", "str", "#b03a2e"], ["agi", "敏捷", "弓暗器攻擊＋攻速", "agi", "#2e7d74"],
      ["vit", "體質", "生命上限＋防禦", "heart", "#c9557a"], ["mind", "心脈", "內力、護體＋回氣", "mind", "#4a90c2"]];
    html += '<div class="mxAtGrid"><div class="mxAtCards">' + defs.map(function (def) {
      var eff = d.statsEff ? d.statsEff[def[0]] : char.stats[def[0]];
      var bonus = eff - char.stats[def[0]];
      return '<div class="mxAtCard"><div class="mxAtCardTop">' +
        mxDisc(def[3], def[4], 40) +
        '<span><span class="mxAtName">' + def[1] + "</span>" +
        (bonus ? '<span class="mxAtEff" style="display:block">裝備 +' + bonus + " · 實際 " + eff + "</span>" : "") +
        '</span><span class="mxAtVal">' + char.stats[def[0]] + "</span></div>" +
        '<div class="mxAtDesc">' + def[2] + "</div>" +
        '<span class="mxAtGain">' + mxAttrGainText(def[0], d) + "</span>" +
        '<button class="allocBtn' + (char.points > 0 ? " mxAllocHot" : "") + '" type="button" data-alloc="' + def[0] +
        '" aria-label="加一點' + def[1] + '"' + (char.points > 0 ? "" : " disabled") + ">+</button></div>";
    }).join("") + "</div>";
    var crit = Math.round((0.06 + profLv(char, wt) * 0.002 + (d.crit || 0)) * 1000) / 10;
    var interval = Math.max(0.3, (0.56 - char.stats.agi * 0.004) * WEAPON_TYPES[wt].cd);
    var profNow = char.weaponProf[wt] || { exp: 0, lv: 1 };
    var groups = [
      ["戰鬥", "rgba(192,57,43,.32)", [["atk", "攻擊", Math.round(d.atk)], ["crit", "會心", crit + "%"],
        ["elem", "五行攻", "+" + Math.round((d.elemBonus || 0) * 1000) / 10 + "%"],
        ["aspd", "攻速間隔", interval.toFixed(2) + "秒"]]],
      ["生存", "rgba(201,85,122,.30)", [["hp", "生命", d.maxHp], ["shield", "護體", d.maxSh],
        ["def", "防禦", Math.round(d.def)], ["mp", "內力", d.maxMp]]],
      ["行動", "rgba(63,158,77,.30)", [["speed", "移速", Math.round(d.speed * 100) + "%"],
        ["range", "射程", WEAPON_TYPES[wt].range],
        ["prof", WEAPON_TYPES[wt].name + "熟練", "Lv." + profLv(char, wt)],
        ["prof", "熟練進度", profNow.exp + "/" + (profNow.lv * 120)]]]
    ];
    html += '<div class="mxAtRight">' + groups.map(function (grp) {
      return '<div class="mxAtGroup"><div class="mxAtGroupLab" style="background:' + grp[1] + '">' + grp[0] + '</div>' +
        '<div class="mxAtTiles">' +
        grp[2].map(function (t) {
          return '<div class="mxAtTile">' + mxStatDisc(t[0], 30) +
            '<span class="tx"><span class="k">' + t[1] + '</span><span class="v">' + t[2] +
            "</span></span></div>";
        }).join("") + "</div></div>";
    }).join("");
    var guideDef = { blade: ["str", "力量", 5, 1], sword: ["str", "力量", 4, 1],
      spear: ["str", "力量", 4, 2], fist: ["str", "力量", 3, 1],
      bow: ["agi", "敏捷", 5, 1], dart: ["agi", "敏捷", 4, 1] }[wt];
    var mainVal = char.stats[guideDef[0]], vitVal = char.stats.vit;
    var ratio = mainVal / Math.max(1, vitVal), want = guideDef[2] / guideDef[3];
    var guideTail = ratio < want * 0.92 ? "未到建議，之後優先加" + guideDef[1] + "。"
      : ratio > want * 1.15 ? guideDef[1] + "已夠，之後補體質保命。"
      : "比例啱啱好，照咁加落去。";
    var allocDefs = [["str", "力", "#b03a2e"], ["agi", "敏", "#2e7d74"],
      ["vit", "體", "#c9557a"], ["mind", "心", "#4a90c2"]];
    var allocVals = allocDefs.map(function (a) { return Math.max(0, char.stats[a[0]] - 8); });
    var allocTotal = allocVals.reduce(function (x, y) { return x + y; }, 0);
    var allocPct = allocVals.map(function () { return 0; });
    if (allocTotal > 0) {
      var rawPct = allocVals.map(function (v) { return v / allocTotal * 100; });
      allocPct = rawPct.map(function (v) { return Math.floor(v); });
      var leftPct = 100 - allocPct.reduce(function (x, y) { return x + y; }, 0);
      rawPct.map(function (v, i) { return [v - Math.floor(v), i]; })
        .sort(function (a, b) { return b[0] - a[0]; })
        .slice(0, leftPct).forEach(function (r) { allocPct[r[1]]++; });
    }
    html += '<div class="mxAtBottom">' +
      '<div class="mxAtGuide"><div class="mxAtGuideT">' + mxDisc(wt, "#8a5a34", 24) + WEAPON_TYPES[wt].name +
      "配點 " + guideDef[2] + guideDef[1] + " " + guideDef[3] + '體質</div>' +
      '<div class="mxAtGuideBody">而家 ' + guideDef[1] + " " + mainVal + " ： 體質 " + vitVal +
      "（" + ratio.toFixed(1) + "：1），" + guideTail + "</div></div>" +
      '<div class="mxAtAlloc"><div class="mxAtAllocT">' + mxStatDisc("points", 24) + "已分配 " + allocTotal + " 點" +
      (char.points > 0 ? " · 未加 " + char.points + " 點" : "") + "</div>" +
      '<div class="mxAtAllocBar">' + allocDefs.map(function (a, i) {
        return '<i style="background:' + a[2] + ";width:" +
          (allocTotal ? allocVals[i] / allocTotal * 100 : 25) + '%"></i>';
      }).join("") + '</div><div class="mxAtAllocLegend">' + allocDefs.map(function (a, i) {
        return "<span><i style=\"background:" + a[2] + '"></i>' + a[1] + " " + allocPct[i] + "%</span>";
      }).join("") + "</div></div></div>";
    html += "</div></div>";
    return html;
  }
  if (mxCharTab === "sets") {
    var all = setStatus(char).map(function (st) {
      st.owned = st.set.pieces.filter(function (pid) {
        return char.gear.some(function (g) { return g.def === pid; });
      }).length;
      st.tierLv = Math.max.apply(null, st.set.pieces.map(function (pid) { return GEAR_DEFS[pid].lv || 1; }));
      return st;
    });
    var mine = all.filter(function (st) { return st.count > 0 || st.owned > 0; });
    function setGroupCount(list) {
      var own = list.reduce(function (n, st) { return n + st.owned; }, 0);
      var worn = list.reduce(function (n, st) { return n + st.count; }, 0);
      return "<span><b>" + list.length + "</b> 套</span><span>收集 <b>" + own + "</b>/" +
        (list.length * 5) + " 件</span>" + (worn ? "<span>著緊 <b>" + worn + "</b> 件</span>" : "");
    }
    html += '<div class="mxSetsWrap">' + mxSetOverviewCard(all);
    html += mxGroup("gem", "我嘅套裝", setGroupCount(mine),
      mine.length ? '<div class="mxSetGrid">' + mine.map(mxSetCard).join("") + "</div>"
        : '<div class="mxCard mxEmpty">未有套裝部件。打怪、商店同打造都會出套裝件，著齊 2 件／3 件／5 件有加成（5 件要埋頭飾同飾物）。</div>',
      mxSetOpen.mine !== false, "mine");
    var tiers = [["初期套裝", 1, 10], ["中期套裝", 11, 25], ["後期套裝", 26, 40], ["終局套裝", 41, 99]];
    tiers.forEach(function (tier, ti) {
      var list = all.filter(function (st) { return st.tierLv > tier[1] - 1 && st.tierLv <= tier[2] && st.tierLv >= tier[1]; });
      if (!list.length) return;
      var key = "tier" + ti;
      html += mxGroup("armor", tier[0] + " Lv." + tier[1] + "–" + Math.min(tier[2], 60),
        setGroupCount(list), '<div class="mxSetGrid">' + list.map(mxSetCard).join("") + "</div>",
        !!mxSetOpen[key], key);
    });
    html += "</div>";
    return html;
  }
  if (mxCharTab === "train") {
    var wtColors = { blade: "#c0392b", sword: "#4a90c2", spear: "#8e5aa8",
      fist: "#d9822b", bow: "#3f9e4d", dart: "#c9930a" };
    html += '<div class="mxTrainWrap"><div class="mxTrainLeft">' +
      '<div class="mxSecT mxTrainSecT">' + mxIcon(currentWeaponType(char)) + "武器熟練</div>" +
      '<div class="mxProfCards">' + WEAPON_ORDER.map(function (wt) {
        var pr = char.weaponProf[wt] || { exp: 0, lv: 1 };
        var isCur = currentWeaponType(char) === wt;
        var need = pr.lv * 120, pct = Math.min(100, Math.round(pr.exp / need * 100));
        var col = wtColors[wt] || "#d9a441";
        return '<div class="mxProfCard' + (isCur ? " cur" : "") + '">' +
          '<span class="mxProfRing" style="background:conic-gradient(' + col + " " + pct +
          "%,rgba(246,236,210,.16) " + pct + '%)"><span class="in" style="color:' + col + '">' +
          mxIcon(wt) + "</span></span>" +
          '<span class="mxProfMain"><span class="mxProfName">' + WEAPON_TYPES[wt].name +
          ' <span class="lv">Lv.' + pr.lv + "</span>" +
          (isCur ? '<span class="mxProfUse">使用中</span>' : "") + "</span>" +
          '<span class="mxBar mxProfBar" style="display:block"><i style="width:' + pct + "%;background:" + col + '"></i></span>' +
          '<span class="mxProfExp" style="display:block">' + pr.exp + " / " + need + "（" + pct + "%）</span></span></div>";
      }).join("") + "</div></div>";
    var m = m7(), f = factionDef();
    var auraKind2 = f ? (f.name === "極魔" ? "jimo" : "huajing") : "none";
    var trueList = WEAPON_ORDER.filter(function (wt) { return m.trueSkills[wt]; })
      .map(function (wt) { return "真・" + skillDef(TRUE_SKILL_OF[wt]).name; });
    var realmBody = f
      ? "<b>" + f.passiveText + "</b><br>神技《" + f.godName + "》：" + f.godText + "。冇得改，冇得洗。"
      : m.ch6 === 8
        ? (char.level >= 40 ? "去開封化境台搵天機子揀化境／極魔。不可逆，諗清楚先。"
          : "第六章到咗儀式，練到 <b>Lv.40</b>（而家 Lv." + char.level + "）去開封化境台。")
        : "未行儀式。第六章 <b>Lv.40</b> 喺開封化境台揀化境（生命護體回復）或極魔（攻擊會心吸血），不可逆。";
    var lightNext = m.lightTier < 3 ? LIGHTNESS_TIERS[m.lightTier] : null;
    html += '<div class="mxTrainRight">' +
      '<div class="mxSecT mxTrainSecT">' + mxIcon("orb") + "境界 · 真招 · 輕功</div>" +
      '<div class="mxTrainCards">' +
      '<div class="mxTrainCard' + (f ? "" : " dim") + '"><div class="mxTrainHead">' +
      '<span class="mxTrainIco mxTrainIco-' + auraKind2 + '">' +
      mxIcon(auraKind2 === "jimo" ? "bolt" : auraKind2 === "huajing" ? "sun" : "orb") + "</span>" +
      '<span class="mxTrainTitle">境界</span>' +
      '<span class="mxTrainStatus' + (f ? " on" : " off") + '">' + (f ? "已定" : "未定") + '</span></div><div class="mxTrainCardMain">' +
      '<div class="mxTrainBig" style="color:' + (auraKind2 === "jimo" ? "#a9341f" : "#8a5a10") + '">' +
      (f ? f.name + "之身" : "未定境界") + "</div>" +
      '<div class="mxTrainBody">' + realmBody + "</div></div></div>" +
      '<div class="mxTrainCard' + (trueList.length ? "" : " dim") + '"><div class="mxTrainHead">' +
      '<span class="mxTrainIco" style="background:#7a2e22">' + mxIcon("skills") + "</span>" +
      '<span class="mxTrainTitle">真招</span>' +
      '<span class="mxTrainStatus' + (trueList.length ? " on" : " off") + '">' +
      (trueList.length ? "已學 " + trueList.length + " 招" : "未學") + '</span></div><div class="mxTrainCardMain">' +
      '<div class="mxTrainBig">' + (trueList.length ? trueList.join("、") : "真招未開放") + "</div>" +
      '<div class="mxTrainBody">' + (trueList.length
        ? "真招喺招式頁「真招 · 輕功」裝備同升級。"
        : "開放條件：<b>Lv.30</b> + 第六章去到少林。") + "</div></div>" +
      '<button class="mxBtn" type="button" data-mxgotoskill="true">' + mxIcon("skills") + "去招式頁</button></div>" +
      '<div class="mxTrainCard' + (m.lightTier ? "" : " dim") + '"><div class="mxTrainHead">' +
      '<span class="mxTrainIco" style="background:#2e7d74">' + mxIcon("speed") + "</span>" +
      '<span class="mxTrainTitle">輕功</span>' +
      '<span class="mxTrainStatus' + (m.lightTier ? " on" : " off") + '">' +
      (m.lightTier ? m.lightTier + " 級 · " + (m.lightOn ? "開" : "關") : "未學") + '</span></div><div class="mxTrainCardMain">' +
      '<div class="mxTrainBig">《神行百變》' + (m.lightTier ? " " + m.lightTier + " 級" : "") + "</div>" +
      '<div class="mxTrainBody">' + (m.lightTier
        ? "跑速 <b>+" + Math.round(LIGHTNESS_TIERS[m.lightTier - 1].speed * 100) + "%</b>" +
          (lightNext ? " · 下一級 Lv." + lightNext.lv + "、" + lightNext.cost + " 文" : " · 已滿級")
        : "未學。去招式頁「真招 · 輕功」學，跑速即刻快啲。") + "</div></div>" +
      '<button class="mxBtn" type="button" data-mxgotoskill="true">' + mxIcon("speed") + "去招式頁</button></div>" +
      "</div></div></div>";
    return html;
  }
  if (mxCharTab === "life" && typeof mx16LifeHtml === "function") {
    html += mx16LifeHtml();
    return html;
  }
  // 江湖：雙欄改排位（左比武+幫會／右隊伍+試煉塔），掣統一右下，
  // 空白填真內容：對手列、隊友頭像+陣法縮略、旗色/條件、20 層格
  var mm = m6(), m7v = m7();
  var nameCls = char.infamy >= 60 ? "red" : char.infamy >= 20 ? "yellow" : "white";
  var nameLab = char.infamy >= 60 ? "紅名" : char.infamy >= 20 ? "黃名" : "白名";
  // 比武：已解鎖最高 + 下一位對手 + 再下一位
  var duelNext = RIVAL_DEFS.findIndex(function (r, i) { return !rivalUnlocked(i); });
  var duelRows = RIVAL_DEFS.map(function (r, i) {
    return { r: r, i: i, unlocked: rivalUnlocked(i) };
  }).filter(function (x) {
    return duelNext === -1 ? x.i >= RIVAL_DEFS.length - 3
      : x.i >= duelNext - 1 && x.i <= duelNext + 1;
  }).map(function (x) {
    var isNext = x.i === duelNext;
    var st = isNext ? "下一位對手"
      : x.unlocked ? "已解鎖 · 可挑戰"
      : "勝" + x.i + "場／" + (x.i * 45) + "分解鎖";
    return '<div class="mxRivalRow' + (isNext ? " next" : x.unlocked ? "" : " locked") + '">' +
      '<span class="rn">' + escapeHtml(x.r.name) + '</span><span class="rm">Lv.' + x.r.lv +
      " · " + WEAPON_TYPES[x.r.weapon].name + '</span><span class="rs">' + st + "</span></div>";
  }).join("");
  // 隊伍：頭像列 + 陣法縮略圖
  var fsJh = formationStatus();
  var mateSlots = [{ name: char.name, robe: ROBES[char.robe].robe, sash: ROBES[char.robe].sash,
      wt: currentWeaponType(char), me: true }]
    .concat(activeParty().map(function (member) {
      var def = companionDef(member.id);
      return def ? { name: def.name, robe: def.robe, sash: def.sash, wt: def.weapon } : null;
    }).filter(Boolean));
  while (mateSlots.length < 3) mateSlots.push(null);
  var mateRow = mateSlots.map(function (mem) {
    return mem
      ? '<span class="mxMate' + (mem.me ? " me" : "") + '">' +
        mxPortrait(mem.robe, mem.sash, "#241a12", mem.wt) +
        '<span class="mn">' + escapeHtml(mem.name) + "</span></span>"
      : '<span class="mxMate empty"><span class="mxPortrait">空位</span>' +
        '<span class="mn">未有出戰隊友</span></span>';
  }).join("");
  var fPos = MX_FORM_POS[mm.formation] || MX_FORM_POS.bagua;
  var formThumb = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
    '<polyline points="' + fPos.map(function (p) { return p[0] + "," + p[1]; }).join(" ") +
    '" fill="none" stroke="rgba(242,209,107,.55)" stroke-width="1.2" stroke-dasharray="3 2.4"/>' +
    fPos.map(function (p, i) {
      var filled = i < mateSlots.filter(Boolean).length;
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.5" fill="' +
        (filled ? "rgba(46,125,116,.75)" : "rgba(0,0,0,.35)") +
        '" stroke="rgba(217,164,65,.7)" stroke-width="1"/>';
    }).join("") + "</svg>";
  // 幫會：有幫顯示旗色+每日進度；未創幫顯示旗色預覽+條件進度
  var guildFill;
  if (m7v.guild) {
    var gcol = guildColorDef(m7v.guild.color);
    var gTask = m7v.guild.taskDate === todayStr() ? Math.min(m7v.guild.taskCount || 0, 10) : 0;
    guildFill = '<div class="mxFlagRow"><span class="mxFlag sel"><i style="background:' +
      gcol.color + '"></i>' + gcol.name + "旗</span>" +
      '<span class="mxFlag"><i style="background:rgba(0,0,0,.25)"></i>成員 ' +
      GUILD_MEMBERS.length + " 人</span>" +
      '<span class="mxFlag"><i style="background:rgba(0,0,0,.25)"></i>貢獻 ' +
      m7v.guild.contrib + "</span></div>" +
      '<div class="mxCondGrid"><div class="mxCondRow' + (gTask >= 10 ? " done" : "") + '"><span class="ck">' +
      (gTask >= 10 ? "✓ " : "") + '每日任務</span><span class="mxBar"><i style="width:' +
      (gTask * 10) + '%"></i></span><span class="cv">野外打怪 ' + gTask + "/10</span></div></div>";
  } else {
    guildFill = '<div class="mxFlagRow">' + GUILD_COLORS.map(function (c) {
      return '<span class="mxFlag"><i style="background:' + c.color + '"></i>' + c.name + "</span>";
    }).join("") + '</div><div class="mxCondGrid">' +
      '<div class="mxCondRow' + (char.level >= 30 ? " done" : "") + '"><span class="ck">' +
      (char.level >= 30 ? "✓ " : "") + '等級 Lv.30</span><span class="mxBar"><i style="width:' +
      Math.min(100, Math.round(char.level / 30 * 100)) + '%"></i></span><span class="cv">Lv.' +
      char.level + "/30</span></div>" +
      '<div class="mxCondRow' + (char.silver >= 10000 ? " done" : "") + '"><span class="ck">' +
      (char.silver >= 10000 ? "✓ " : "") + '創幫費 10000 文</span><span class="mxBar"><i style="width:' +
      Math.min(100, Math.round(char.silver / 10000 * 100)) + '%"></i></span><span class="cv">' +
      char.silver + " 文</span></div></div>";
  }
  // 試煉塔：20 層格 + BOSS 狀態
  var towerCells = "";
  for (var fl = 1; fl <= 20; fl++) {
    towerCells += '<span class="mxTowerCell' + (fl <= m7v.tower.best ? " done" : "") +
      (fl % 5 === 0 ? " boss" : "") +
      (fl === Math.min(20, m7v.tower.best + 1) && m7v.tower.best < 20 ? " next" : "") +
      '">' + fl + "</span>";
  }
  var bossAlive = typeof monsters !== "undefined" && monsters.some(function (mo) {
    return mo.worldBoss && !mo.dead;
  });
  var bossText = bossAlive ? "江湖 BOSS 現身中！"
    : "江湖 BOSS 約 " + Math.max(1, Math.ceil((m7Runtime.worldBossT || 0) / 60)) + " 分鐘後現身";
  html += '<div class="mxJhWrap">' +
    '<div class="mxJhStatus"><div class="mxJhStatusRow">' +
    '<span class="mxJhRead" style="color:#ff9a8a">' + mxIcon("pk") + '殺氣 <b>' + Math.floor(char.killQi) + "</b></span>" +
    '<span class="mxJhRead">' + mxDisc("orb", "#8e5aa8", 20) + '惡名 <b>' + Math.floor(char.infamy) + "</b></span>" +
    '<span class="mxJhName ' + nameCls + '">' + nameLab + "</span>" +
    '<details class="mxJhHelp"><summary><span class="mxGroupArrow">▸</span>規矩</summary>' +
    '<div class="mxJhNote">開紅後江湖人唔自動鎖定，要自己點選目標。惡名高俾官府追，' +
    "洗名丹／返安全區／鄭州知府都可以降惡名；殺白名加惡名，黃名跌材料、紅名跌裝。</div></details>" +
    '<span class="mxJhBtns">' +
    '<button class="mxBtn' + (char.pkMode ? " primary" : "") + '" type="button" data-pk="1"' + (char.pkUnlocked ? "" : " disabled") + ">" +
    mxIcon("pk") + (char.pkMode ? "開紅中 · 收刀" : char.pkUnlocked ? "開紅" : "開紅（第三章學）") + "</button>" +
    '<button class="mxBtn" type="button" data-washname="1"' + (matCount("wash_name") > 0 && char.infamy > 0 ? "" : " disabled") + ">" +
    mxIcon("wash") + "洗名丹 ×" + matCount("wash_name") + "</button>" +
    '<button class="mxBtn" type="button" data-washluck="1"' + (matCount("luck_jade") > 0 ? "" : " disabled") + ">" +
    mxIcon("luck") + "洗玉 ×" + matCount("luck_jade") + "</button></span></div></div>" +
    '<div class="mxJhCols"><div class="mxJhCol">' +
    '<div class="mxJhCard tall"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#7a2e22">' + mxIcon("atk") + "</span>" +
    '<span class="mxJhCardTitle">比武排名</span>' +
    '<span class="mxJhCardNum"><b>' + mm.duel.rank + "</b> 分</span></div>" +
    '<div class="mxJhCardBody"><span class="ln">' + mm.duel.wins + " 勝 " + mm.duel.losses + " 負" +
    (mm.duel.streak > 1 ? " · 連勝 " + mm.duel.streak : "") +
    " · 鄭州雷震／蘭州教頭挑戰，三局兩勝。</span></div>" +
    '<div class="mxJhFill mxRivalList">' + duelRows + "</div>" +
    '<button class="mxBtn" type="button" data-mxgotab="map">' + mxIcon("map") + "去地圖</button></div>" +
    '<div class="mxJhCard"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#8a5a34">' + mxIcon("flag") + "</span>" +
    '<span class="mxJhCardTitle">幫會</span>' +
    '<span class="mxJhCardNum">' + (m7v.guild
      ? "<b>" + m7v.guild.level + "</b> 級 · " + escapeHtml(m7v.guild.name) : "未創幫") + "</span></div>" +
    '<div class="mxJhFill">' + guildFill + "</div>" +
    '<button class="mxBtn" type="button" data-mxgotab="party">' + mxIcon("flag") + "去隊伍頁</button></div>" +
    '</div><div class="mxJhCol">' +
    '<div class="mxJhCard tall"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#2e7d74">' + mxIcon("party") + "</span>" +
    '<span class="mxJhCardTitle">隊伍</span>' +
    '<span class="mxJhCardNum"><b>' + (activeParty().length + 1) + "</b>/3 人出戰</span></div>" +
    '<div class="mxJhFill"><div class="mxJhPartyRow">' +
    '<div class="mxFormThumb">' + formThumb +
    '<span class="fl"><b>' + formationDef(mm.formation).name + "</b> · " +
    (fsJh.active ? "生效中" : "未生效") + "</span>" +
    '<span class="fl">' + escapeHtml(formationDef(mm.formation).desc) + "</span></div>" +
    '<div class="mxMateRow">' + mateRow + "</div></div></div>" +
    '<button class="mxBtn" type="button" data-mxgotab="party">' + mxIcon("party") + "去隊伍頁</button></div>" +
    '<div class="mxJhCard"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#4a3a5e">' + mxIcon("tower") + "</span>" +
    '<span class="mxJhCardTitle">試煉塔 / 江湖 BOSS</span>' +
    '<span class="mxJhCardNum">最佳 <b>' + m7v.tower.best + "</b> 層</span></div>" +
    '<div class="mxJhFill"><div class="mxTowerGrid">' + towerCells + "</div>" +
    '<div class="mxCondRow mxTowerCond"><span class="ck">' + bossText + '</span>' +
    '<span class="cv" style="margin-left:auto">擊退 ' + m7v.worldBoss.kills + " 次 · 每日首清" +
    (m7v.tower.dailyDate === todayStr() ? "已領" : "未領") + "</span></div></div>" +
    '<button class="mxBtn" type="button" data-mxgotab="map">' + mxIcon("boss") + "去地圖</button></div>" +
    "</div></div></div>";
  return html;
};

// ---- 背包：主分類 + 子篩選；材料分組摺疊 ----
function mxMatGroup(id) {
  var m = MAT_DEFS[id];
  if (!m) return "other";
  if (m.kind === "enh") return "enh";
  if (/玉/.test(m.name)) return "jade";
  if (m.kind === "combine") return "combine";
  return "other";
}
mxBagHtml = function () {
  var savedFilter = bagFilter;
  bagFilter = "all";
  var allItems = mxBagItems();
  bagFilter = savedFilter;
  function inCat(it) {
    if (bagFilter === "all") return true;
    if (bagFilter === "mat") return it.kind === "mat";
    if (bagFilter === "use") return it.kind === "potion" || it.kind === "manual";
    return it.kind === "gear" && GEAR_DEFS[it.g.def].slot === bagFilter;
  }
  function inSub(it) {
    if (mxBagSub === "all") return true;
    if (bagFilter === "weapon") return it.kind === "gear" && GEAR_DEFS[it.g.def].wtype === mxBagSub;
    if (bagFilter === "armor" || bagFilter === "shoes" || bagFilter === "head" || bagFilter === "trinket") {
      if (it.kind !== "gear") return false;
      if (mxBagSub === "equipped") return char.equipped[GEAR_DEFS[it.g.def].slot] === it.g.uid;
      if (mxBagSub === "high") return gearQuality(it.g) >= 2;
      if (mxBagSub === "low") return gearQuality(it.g) < 2;
      return true;
    }
    if (bagFilter === "use") return it.kind === mxBagSub;
    if (bagFilter === "mat") return it.kind === "mat" && mxMatGroup(it.id) === mxBagSub;
    return true;
  }
  var items = allItems.filter(function (it) { return inCat(it) && inSub(it); });
  var sel = items.filter(function (it) { return it.kind + ":" + it.id === mxBagSel; })[0] || items[0] || null;
  var selKey = sel ? sel.kind + ":" + sel.id : null;
  var cats = [["all", "全部", "grid"], ["weapon", "武器", currentWeaponType(char)], ["armor", "衣甲", "armor"],
    ["shoes", "鞋", "boots"], ["head", "頭飾", "head"], ["trinket", "飾物", "trinket"],
    ["use", "藥品秘籍", "potion"], ["mat", "材料", "gem"]];
  var html = mxPageHead("bag", "背包", "data-bagfilter", cats, bagFilter,
    mxChip("coin", char.silver + " 文") + mxChip("armor", "裝備 " + char.gear.length + "/30") +
    mxChip("luck", "氣運 " + Math.floor(char.luck.val)));
  html += '<div class="mxStickyTabs" style="top:calc(var(--u)*41px)">' +
    '<button class="mxBtn" type="button" data-bagsort="1" aria-pressed="' + String(bagSort === "quality") + '">' +
    mxIcon("sort") + "排序：" + (bagSort === "quality" ? "品質" : "部位") + "</button>";
  var whiteSellable = char.gear.filter(function (g) {
    return gearQuality(g) === 0 && (g.plus || 0) === 0 && char.equipped[GEAR_DEFS[g.def].slot] !== g.uid;
  });
  if (whiteSellable.length) {
    var whiteTotal = whiteSellable.reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
    html += '<button class="mxBtn" type="button" data-sellwhite="1" aria-pressed="' + String(bagSellWhiteArm) + '">' +
      mxIcon("sell") + (bagSellWhiteArm ? "再撳確認賣 " + whiteSellable.length + " 件白裝 +" + whiteTotal + " 文"
        : "批量賣白裝 " + whiteSellable.length + " 件 +" + whiteTotal + " 文") + "</button>";
  }
  // 子篩選
  var subs = null;
  if (bagFilter === "weapon") {
    subs = [["all", "全部武器", "grid"]].concat(WEAPON_ORDER.filter(function (wt) {
      return allItems.some(function (it) { return it.kind === "gear" && GEAR_DEFS[it.g.def].wtype === wt; });
    }).map(function (wt) { return [wt, WEAPON_TYPES[wt].name, wt]; }));
  } else if (bagFilter === "armor" || bagFilter === "shoes" || bagFilter === "head" || bagFilter === "trinket") {
    subs = [["all", "全部", "grid"], ["equipped", "已裝備", "check"], ["high", "藍紫裝", "gem"], ["low", "白綠裝", "armor"]];
  } else if (bagFilter === "use") {
    subs = [["all", "全部", "grid"], ["potion", "藥品", "potion"], ["manual", "秘籍", "manual"]];
  } else if (bagFilter === "mat") {
    subs = [["all", "全部材料", "grid"], ["enh", "強化石", "stone"], ["combine", "組合石", "gem"],
      ["jade", "玉", "gem"], ["other", "其他", "bag"]];
  }
  if (subs) {
    html += '<span class="mxSubTabs">' + subs.map(function (c) {
      return '<button class="mxSubTab" type="button" data-mxbagsub="' + c[0] + '" aria-pressed="' +
        String(mxBagSub === c[0]) + '">' + mxIcon(c[2]) + c[1] + "</button>";
    }).join("") + "</span>";
  }
  html += "</div>";
  function grid(list) {
    return list.length ? '<div class="mxGrid">' + list.map(function (it) { return mxBagCell(it, selKey); }).join("") + "</div>"
      : '<div class="mxCard mxEmpty">呢類冇物品。打怪有機會跌裝備同石，商店亦有基本裝備賣。</div>';
  }
  function matGroups(list) {
    var groups = [["enh", "強化石", "stone"], ["combine", "組合石", "gem"], ["jade", "玉", "gem"], ["other", "其他材料", "bag"]];
    var selGroup = sel && sel.kind === "mat" ? mxMatGroup(sel.id) : null;
    var firstOwned = groups.filter(function (g) {
      return list.some(function (it) { return mxMatGroup(it.id) === g[0]; });
    })[0];
    return groups.map(function (g) {
      var gl = list.filter(function (it) { return mxMatGroup(it.id) === g[0]; });
      if (!gl.length) return "";
      var open = mxBagSub !== "all" ? mxBagSub === g[0]
        : selGroup ? selGroup === g[0] : firstOwned && firstOwned[0] === g[0];
      return mxGroup(g[2], g[1], gl.length + " 種", grid(gl), !!open, "f:bagmat-" + g[0]);
    }).join("");
  }
  var left = "";
  if (bagFilter === "all") {
    var gear = items.filter(function (it) { return it.kind === "gear"; });
    var use = items.filter(function (it) { return it.kind === "potion" || it.kind === "manual"; });
    var mats = items.filter(function (it) { return it.kind === "mat"; });
    left += mxGroup("armor", "裝備", gear.length + " 件", grid(gear), true, "f:baggear");
    left += mxGroup("potion", "藥品 · 秘籍", use.length + " 種", grid(use), true, "f:baguse");
    if (mats.length) left += '<div class="mxSecT">' + mxIcon("gem") + "材料</div>" + matGroups(mats);
  } else if (bagFilter === "mat") {
    left += items.length ? matGroups(items) : grid(items);
  } else {
    left += grid(items);
  }
  left += '<div class="mxNote" style="margin-top:calc(var(--u)*10px)">換武器唔會刪舊武器；舊武器留喺背包，隨時撳「裝備」換返。邊框色 = 品質（白／綠／藍／紫）。</div>';
  html += '<div class="mxBagGridWrap"><div>' + left + '</div><div class="mxBagDetailCol">' + mxBagDetail(sel) + "</div></div>";
  return html;
};

// ---- 招式：武器招式／內功／被動／真招·輕功 ----
mxSkillsHtml = function () {
  var wt = currentWeaponType(char);
  if (!mxSkillGrp || mxSkillGrp === "internal") mxSkillGrp = wt;
  var pr = char.weaponProf[wt] || { exp: 0, lv: 1 };
  var html = mxPageHead("skills", "招式", "data-mxskillcat",
    [["weapon", "武器招式", wt], ["internal", "內功", "orb"],
     ["passive", "被動", "shield"], ["true", "真招 · 輕功", "speed"]], mxSkillCat,
    mxChip(wt, WEAPON_TYPES[wt].name + "熟練 Lv." + pr.lv) +
    mxChip("exp", "技能點 " + char.skillPoints));
  if (mxSkillCat === "passive") {
    html += '<div class="mxNote" style="margin-bottom:calc(var(--u)*8px)">被動用技能點升階，升咗即時生效。技能點嚟自主線、懸賞同打怪。</div>' +
      '<div class="mxSkillGrid mxPassiveGrid">' + PASSIVE_DEFS.map(function (def) {
        var rank = char.passives[def.id] || 0;
        var cost = rank < 3 ? def.costs[rank] : null;
        return '<div class="mxSkillCard"><div class="mxSKTop"><span class="mxSKIco" style="background:' + def.color + '">' + def.icon +
          '</span><div><div class="mxSKName">' + escapeHtml(def.name) + " " + rank + '/3</div><span class="mxPips">' +
          "●".repeat(rank) + "○".repeat(3 - rank) + '</span></div></div><div class="mxNote">' + escapeHtml(def.desc) + "</div>" +
          (cost == null ? '<button class="mxBtn" type="button" disabled>' + mxIcon("check") + "已滿</button>"
            : '<button class="mxBtn primary" type="button" data-passive="' + def.id + '"' +
              (char.skillPoints >= cost ? "" : " disabled") + ">" + mxIcon("plus") + "升階 " + cost + " 點</button>") + "</div>";
      }).join("") + "</div>";
    return html;
  }
  if (mxSkillCat === "true") {
    var m7s = m7();
    var trueLearned = WEAPON_ORDER.filter(function (wt2) { return m7s.trueSkills[wt2]; }).length;
    var wuheSt2 = skillState("wuhe");
    html += '<div class="mxTrueStrip"><span><span class="k">真招</span> <span class="v"><b>' + trueLearned +
      '</b>/6</span></span><span class="mxBar"><i style="width:' + Math.round(trueLearned / 6 * 100) + '%"></i></span>' +
      '<span><span class="k">輕功</span> <span class="v">' + (m7s.lightTier ? "第 " + m7s.lightTier + " 級 · " + (m7s.lightOn ? "開" : "關") : "未學") + '</span></span>' +
      '<span><span class="k">五合歸元</span> <span class="v">' + (wuheSt2.layer > 0 ? wuheSt2.layer + " 層" : wuheSt2.manual ? "0 層待考" : "未齊五行") + "</span></span></div>";
    html += '<div class="mxLegacy mxLegacyGrid">' + m7SkillsPanelHtml() + "</div>";
    return html;
  }
  var grp = mxSkillCat === "internal" ? "internal" : mxSkillGrp;
  if (mxSkillCat === "weapon") {
    html += '<div class="mxStickyTabs" style="top:calc(var(--u)*41px)"><span class="mxSubTabs">' +
      WEAPON_ORDER.map(function (g) {
        return '<button class="mxSubTab" type="button" data-mxskillgrp="' + g + '" aria-pressed="' +
          String(mxSkillGrp === g) + '">' + mxIcon(g) + WEAPON_TYPES[g].name +
          (g === wt ? " · 使用中" : "") + "</button>";
      }).join("") + "</span></div>";
    var gpr = char.weaponProf[grp] || { exp: 0, lv: 1 };
    html += '<div class="mxCard" style="margin-bottom:calc(var(--u)*8px)"><div class="mxProfRow" style="margin-top:0;border:none;background:none;padding:0">' +
      mxIcon(grp) + "<span><b>" + WEAPON_TYPES[grp].name + "普攻三連</b> · " + WEAPON_TYPES[grp].desc +
      '</span><span class="mxBar"><i style="width:' + Math.min(100, gpr.exp / (gpr.lv * 120) * 100) + '%"></i></span>' +
      '<span class="mxNote">熟練 Lv.' + gpr.lv + " · " + gpr.exp + "/" + (gpr.lv * 120) + "</span></div>" +
      '<details class="mxHelp"><summary>▸ 技能格點分頁／點學新招？</summary>' +
      "右邊技能掣分四頁，撳「1/4」切換：頁一而家把武器頭三招加金瘡藥；頁二內功；頁三武器第四、五招；頁四進階內功。" +
      "撳招式卡睇詳情，撳「上格」自訂頁三／四格位。變暗 = 未學：買秘籍係 0 層，考演武先放得出；銀兩嚟自主線、懸賞同打怪。" +
      "打坐（坐）快速回復，移動／攻擊／被打即中斷。</details></div>";
  } else {
    html += '<div class="mxNote" style="margin-bottom:calc(var(--u)*8px)">內功唔限武器，吃心脈。五行相剋：金克木、木克土、土克水、水克火、火克金（剋 +15%）。</div>';
  }
  var groupSkills = SKILL_DEFS.filter(function (def) { return def.weapon === grp; });
  var selDef = skillDef(mxSkillSel);
  if (!selDef || selDef.weapon !== grp) selDef = groupSkills[0] || null;
  html += '<div class="mxSkillWrap' + (mxSkillCat === "weapon" ? " hasSub" : "") + '"><div class="mxSkillGrid">' + groupSkills.map(mxSkillCard).join("") + '</div><div class="mxSkillDetailCol">';
  if (selDef) {
    var st = skillState(selDef.id), prog = layerProgress(st.layer, st.exp);
    var el2 = selDef.element && ELEMENTS[selDef.element] ? ELEMENTS[selDef.element] : null;
    html += '<div class="mxCard"><div class="mxDetailBig"><span class="mxDetailIco" style="background:' + selDef.color +
      ';font-family:var(--serif);font-size:calc(var(--u)*28px);font-weight:900">' + selDef.icon + "</span>" +
      '<div><div class="mxCardTitle">' + escapeHtml(skillDisplayName(selDef)) + "</div>" +
      '<div class="mxNote">' + (selDef.weapon === "internal" ? "內功（唔限武器）" : WEAPON_TYPES[selDef.weapon].name + "招") +
      (el2 ? " · " + el2.name + "屬性" : "") + "</div></div></div>" +
      '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">' + escapeHtml(selDef.desc) + "</div>" +
      '<div class="mxBagStats">' +
      '<span class="mxBagStat"><span class="k">內力</span><b>' + selDef.mp + "</b></span>" +
      '<span class="mxBagStat"><span class="k">冷卻</span><b>' + selDef.cd + " 秒</b></span>" +
      (selDef.mult ? '<span class="mxBagStat"><span class="k">威力</span><b>×' + selDef.mult +
        (selDef.hits && selDef.hits > 1 ? "×" + selDef.hits + "段" : "") + "</b></span>" : "") +
      (selDef.range ? '<span class="mxBagStat"><span class="k">範圍</span><b>' + selDef.range + "</b></span>" : "") +
      "</div>" +
      mxKvRows([
        ["層數", st.layer > 0 ? st.layer + " 層 · 熟練 " + st.exp +
            (st.layer >= 5 ? " · 已滿層" : " · 升 " + (st.layer + 1) + " 層威力 +12%（" + st.exp + "/" + LAYER_EXP_NEED[st.layer] + "）") +
            (st.layer > 1 ? " · 本層加成 +" + Math.round((layerDamageMult(st.layer) - 1) * 100) + "%" : "")
          : st.manual ? "0 層 · 秘籍已食，未考演武" : "未買秘籍 · " + selDef.price + " 文（Lv." + selDef.lv + "+）"],
        ["來源", st.layer > 0 ? "秘籍已食 · 已考過" :
          st.manual ? "換啱武器去蘭州秦教頭考演武先放得出" :
          manualSourceText(selDef.id) + "買《" + selDef.name + "》，食咗考演武"]
      ]) +
      '<div class="mxSkillProgFoot"><div class="mxSecT">' + mxIcon("exp") + escapeHtml(prog.text) +
      '</div><div class="mxBar"><i style="width:' + prog.pct + '%"></i></div>' +
      (st.layer > 0 ? '<div style="margin-top:calc(var(--u)*8px)"><button class="mxBtn primary" type="button" data-assign="' + selDef.id + '">' +
        mxIcon("swap") + assignLabel(selDef.id) + "（逐格輪換）</button></div>" : "") +
      "</div></div>";
  }
  html += "</div></div>";
  return html;
};

// ---- 任務：主線／其他／懸賞（按等級段摺疊）／演武／每日 ----
mxQuestHtml = function () {
  var tabs = [["main", "主線", "quest"], ["other", "其他進行中", "flag"], ["bounty", "懸賞", "bounty"],
    ["exam", "演武", "exam"], ["daily", "每日", "sun"]];
  var activeB = bountyDef(char.bounty.activeId);
  var html = mxPageHead("quest", "任務", "data-mxquesttab", tabs, mxQuestTab,
    mxChip("char", "Lv." + char.level) +
    (activeB ? mxChip("bounty", "懸賞：" + activeB.name, "red") : mxChip("bounty", "未接懸賞", "dim")));
  if (mxQuestTab === "bounty") {
    var filters = [["all", "全部"], ["rec", "適合我等級"], ["boss", "頭目"], ["done", "完成過"]];
    html += '<div class="mxStickyTabs" style="top:calc(var(--u)*41px)"><span class="mxSubTabs">' + filters.map(function (f) {
      return '<button class="mxSubTab" type="button" data-mxbountyfilter="' + f[0] + '" aria-pressed="' +
        String(mxBountyFilter === f[0]) + '">' + f[1] + "</button>";
    }).join("") + '</span><span class="mxNote">去各地安全區懸賞榜接榜，完成交榜即刻可以再接。</span></div>';
    var list = BOUNTY_DEFS.filter(function (b) {
      if (mxBountyFilter === "rec") return char.level >= mxBountyLv(b) - 2 && char.level <= mxBountyLv(b) + 6;
      if (mxBountyFilter === "boss") return mxBountyIsBoss(b);
      if (mxBountyFilter === "done") return (char.bounty.completions[b.id] || 0) > 0;
      return true;
    }).slice().sort(function (a, b) { return mxBountyLv(a) - mxBountyLv(b); });
    if (!list.length) return html + '<div class="mxCard mxEmpty">呢個篩選暫時冇懸賞。</div>';
    var bands = [[1, 10], [11, 20], [21, 30], [31, 40], [41, 50], [51, 60]];
    bands.sort(function (a, b) {
      function pri(band) {
        var act = BOUNTY_DEFS.some(function (d) {
          return d.lv >= band[0] && d.lv <= band[1] && activeBounty && activeBounty.id === d.id;
        });
        if (act) return 0;
        if (char.level >= band[0] && char.level <= band[1]) return 1;
        return 2;
      }
      return pri(a) - pri(b) || a[0] - b[0];
    });
    var bountyOpened = false;
    html += '<div class="mxBountyBands">';
    bands.forEach(function (band) {
      var gl = list.filter(function (b) { return mxBountyLv(b) >= band[0] && mxBountyLv(b) <= band[1]; });
      if (!gl.length) return;
      var rec = gl.some(function (b) { return char.level >= mxBountyLv(b) - 2 && char.level <= mxBountyLv(b) + 6; });
      var hasActive = gl.some(function (b) { return char.bounty.activeId === b.id; });
      var zones = [];
      gl.forEach(function (b) {
        var zn = MAP_DEFS[mxBountyZone(b)] ? MAP_DEFS[mxBountyZone(b)].name : mxBountyZone(b);
        if (zones.indexOf(zn) < 0) zones.push(zn);
      });
      var openBand = !bountyOpened && (hasActive || rec || mxBountyFilter !== "all");
      if (openBand) bountyOpened = true;
      html += mxGroup("bounty", "Lv." + band[0] + "–" + band[1],
        zones.join("、") + " · " + gl.length + " 張" + (hasActive ? " · 進行中" : rec ? " · 適合你" : ""),
        '<div class="mxBountyGrid">' + gl.map(mxBountyCard).join("") + "</div>",
        openBand, "f:bounty-" + band[0]);
    });
    html += "</div>";
    return html;
  }
  if (mxQuestTab === "exam") {
    var pending = (typeof pendingExamSkills === "function") ? pendingExamSkills() : [];
    var cards = [
      ["exam", "《怒劈華山》", char.furyLayer > 0 ? char.furyLayer + " 層" : char.furyManual ? "0 層，未考" : "未買書", "#8c2b21"],
      ["bounty", "考試次數", char.exam.attempts + " 次", "#31556e"],
      ["sun", "考試最佳", formatTime(char.exam.best), "#c97b2d"],
      ["boss", "挑戰勝場", char.exam.challengeWins + " 勝", "#7a3b6e"],
      ["luck", "挑戰最佳", formatTime(char.exam.challengeBest), "#2e7d74"],
      ["atk", "比武排名", m6().duel.rank + " 分 · " + m6().duel.wins + " 勝 " + m6().duel.losses + " 負", "#b03a2e"],
      ["tower", "試煉塔最佳", m7().tower.best + " 層 / 20", "#4a4a5a"],
      ["boss", "江湖 BOSS", "擊退 " + m7().worldBoss.kills + " 次", "#5d4a3a"]
    ];
    html += '<div class="mxBountyGrid mxExamGrid">' + cards.map(function (c) {
      return '<div class="mxBounty"><div class="mxBTop"><span class="mxBIco" style="background:' + c[3] + '">' + mxIcon(c[0]) +
        '</span><div><div class="mxBName">' + c[1] + '</div><div class="mxBMeta">' + c[2] + "</div></div></div></div>";
    }).join("") + "</div>";
    html += '<div class="mxSecT">' + mxIcon("manual") + "待考演武（0 層）</div>" +
      (pending.length ? '<div style="display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap">' +
        pending.map(function (def) { return mxChip("exam", "《" + def.name + "》"); }).join("") +
        '</div><div class="mxNote" style="margin-top:calc(var(--u)*6px)">換啱武器，去蘭州振威武館搵秦教頭考試。演武場唔准食藥。</div>'
        : '<div class="mxEmpty">冇待考招式。買秘籍食咗之後要考演武先放得出。</div>');
    html += '<div class="mxQuestStrip"><span><span class="k">技能點</span> <span class="v">' +
      char.skillPoints + '</span></span><span><span class="k">待考</span> <span class="v">' +
      pending.length + ' 招</span></span><span><span class="k">下一目標</span> <span class="v">' +
      (pending.length ? "考《" + pending[0].name + "》" : char.furyLayer < 5 ? "《怒劈華山》升層" : "試煉塔衝層") +
      '</span></span><button class="mxBtn" type="button" data-mxgotoskill="weapon">' +
      mxIcon("skills") + "去招式頁</button></div>";
    return html;
  }
  if (mxQuestTab === "daily") {
    var daily = ensureDailyCraft();
    var g = m7().guild;
    var rows = [];
    rows.push({ icon: "craft", color: "#c97b2d", name: "每日打造懸賞", prog: Math.min(daily.count, 3), need: 3,
      desc: daily.claimed ? "今日已領獎，聽日再嚟。" : "今日打造任意三次（強化／組合／分解，失敗都計），返鐵匠領 600 文加石。",
      status: daily.claimed ? "已領獎" : daily.count >= 3 ? "可領獎" : "進行中" });
    rows.push({ icon: "flag", color: "#8c2b21", name: "幫會每日任務",
      prog: g ? Math.min(g.taskCount, 10) : 0, need: 10,
      desc: g ? (g.taskClaimed ? "今日已領獎。" : "野外打怪 10 隻，領 3500 文、技能點 80、高級強化石。去隊伍面板領。")
        : "未創幫。Lv.30 + 10000 文喺隊伍面板創幫，之後每日有任務。",
      status: g ? (g.taskClaimed ? "已領獎" : g.taskCount >= 10 ? "可領獎" : "進行中") : "未創幫" });
    rows.push({ icon: "bounty", color: "#31556e", name: activeB ? "懸賞：" + activeB.name : "懸賞榜",
      prog: activeB ? Math.min(char.bounty.progress, activeB.need) : 0, need: activeB ? activeB.need : 1,
      desc: activeB ? activeB.desc + "。獎勵 " + activeB.silver + " 文、經驗 " + activeB.exp + "。"
        : "未接懸賞。各地安全區都有懸賞榜，榜跟地圖等級。",
      status: activeB ? (char.bounty.progress >= activeB.need ? "可交榜" : "進行中") : "未接" });
    rows.push({ icon: "tower", color: "#4a4a5a", name: "試煉塔 / 江湖 BOSS", prog: m7().tower.best, need: 20,
      desc: "試煉塔最佳 " + m7().tower.best + " 層（開封塔老入塔，入塔費 800 文、每日首次免費；每層獎銀兩技能點，每日首清 +3000 文、每週 10 層 +18000 文）；江湖 BOSS 擊退 " + m7().worldBoss.kills + " 次（野外定時現身，今日首殺 +12000 文／技能點 220）。",
      status: "挑戰" });
    html += '<div class="mxBountyGrid">' + rows.map(function (r) {
      return '<div class="mxBounty"><div class="mxBTop"><span class="mxBIco" style="background:' + r.color + '">' + mxIcon(r.icon) +
        '</span><div><div class="mxBName">' + escapeHtml(r.name) + '</div><div class="mxBMeta">' + r.status + " · " +
        r.prog + "/" + r.need + '</div></div></div><div class="mxBar"><i style="width:' +
        Math.round(r.prog / r.need * 100) + '%"></i></div><div class="mxBDesc">' + escapeHtml(r.desc) + "</div></div>";
    }).join("") + "</div>";
    var dailyDone = rows.filter(function (r) { return r.prog >= r.need; }).length;
    var dailyNext = rows.filter(function (r) { return r.prog < r.need; })[0];
    html += '<div class="mxQuestStrip"><span><span class="k">今日進度</span> <span class="v">' + dailyDone + "/" +
      rows.length + '</span></span><span class="mxBar"><i style="width:' + Math.round(dailyDone / rows.length * 100) +
      '%"></i></span><span><span class="k">下一樣</span> <span class="v">' +
      (dailyNext ? escapeHtml(dailyNext.name) + " " + dailyNext.prog + "/" + dailyNext.need : "全部完成") + "</span></span></div>";
    return html;
  }
  if (mxQuestTab === "other") {
    var side = [];
    var cq = craftQuestText();
    side.push({ icon: "craft", color: "#c97b2d", name: "第四章 · 打造",
      desc: char.craftQuest.stage >= 5 ? "第四章完成。組合會碎石、強化唔碎裝，記住啦。"
        : cq || (char.level >= 10 ? "去蘭州城西南鐵匠鋪搵鐵匠老魯，學組合、強化、分解。"
          : "Lv.10 去鐵匠鋪搵鐵匠老魯學打造（組合 Lv.8、強化 Lv.10、分解 Lv.12 解鎖）。"),
      meta: "強化 " + char.craft.enhanceOk + "/" + char.craft.enhanceTry + " · 組合 " + char.craft.combineOk + "/" +
        char.craft.combineTry + " · 分解 " + char.craft.decompTotal + " 件 · 最高 +" + char.craft.maxPlusEver });
    side.push({ icon: "party", color: "#31556e", name: "第五章 · 中原",
      desc: m6().ch5 >= 14 ? "第五章完成。第六章去莫高窟，Lv.40 開封行儀式，練到 Lv.60。"
        : m6QuestText() || "Lv.18 去鄭州搵知府接第五章：組隊、陣法、黃河四鬼、秦陵刑天、龍門矮人校尉、比武、開紅洗名。",
      meta: "隊伍出戰 " + (activeParty().length + 1) + "/3 · 比武 " + m6().duel.rank + " 分" });
    side.push({ icon: "boss", color: "#4a3a5e", name: "第六章 · 黑姬",
      desc: m7().ch6 >= 16 ? "第六章完成。試煉塔、江湖 BOSS、比武排名、幫會，練到 Lv.60。"
        : m7QuestText() || "Lv.30 或做完第五章，去里正／知府接第六章：莫高窟、少林、開封儀式、泰山、白馬寺、南戴河。",
      meta: (factionDef() ? factionDef().name + " · 《" + factionDef().godName + "》" : "未行儀式") +
        " · 試煉塔最佳 " + m7().tower.best + " 層" });
    if (activeB) side.push({ icon: "bounty", color: "#2e7d74", name: "懸賞：" + activeB.name,
      desc: activeB.desc + (char.bounty.progress >= activeB.need ? "。已完成，返任何懸賞榜交榜。" : "。"),
      meta: Math.min(char.bounty.progress, activeB.need) + "/" + activeB.need + " · " + activeB.silver + " 文" });
    html += '<div class="mxBountyGrid">' + side.map(function (s) {
      return '<div class="mxBounty"><div class="mxBTop"><span class="mxBIco" style="background:' + s.color + '">' + mxIcon(s.icon) +
        '</span><div><div class="mxBName">' + escapeHtml(s.name) + '</div><div class="mxBMeta">' + escapeHtml(s.meta) +
        '</div></div></div><div class="mxBDesc">' + escapeHtml(s.desc) + "</div></div>";
    }).join("") + "</div>";
    var dailyQ = ensureDailyCraft();
    html += '<div class="mxSecT">' + mxIcon("sun") + '今日可以做</div>' +
      '<div style="display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap;align-items:center">' +
      '<button class="mxSubTab" type="button" data-mxquesttab="bounty">' + mxIcon("bounty") +
      (activeB ? "懸賞：" + escapeHtml(activeB.name) + " " + Math.min(char.bounty.progress, activeB.need) + "/" + activeB.need : "去接懸賞") + "</button>" +
      '<button class="mxSubTab" type="button" data-mxquesttab="daily">' + mxIcon("craft") +
      "每日打造 " + Math.min(dailyQ.count, 3) + "/3" + (dailyQ.claimed ? " · 已領獎" : "") + "</button>" +
      '<button class="mxSubTab" type="button" data-mxquesttab="exam">' + mxIcon("exam") +
      "演武／試煉塔最佳 " + m7().tower.best + " 層</button></div>";
    return html;
  }
  // 主線（目標／步驟／地點／導航全部跟 questText + questMarkPos 同一來源）
  var t = questText();
  var chapter = mxQuestChapter();
  var chapterNames = ["第一章", "第二章 · 演武", "第三章 · 西行", "第四章 · 打造", "第五章 · 中原", "第六章 · 黑姬"];
  var objective = t ? t.replace(/^[^：:]+[：:]\s*/, "") : "主線暫時完成。可以接懸賞、練招式層數，或者去演武場挑戰模式。";
  var progM = t ? t.match(/(\d+)\s*\/\s*(\d+)/) : null;
  var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
  var locName = mark && MAP_DEFS[mark.zone] ? MAP_DEFS[mark.zone].name : zoneDisplayName(zone);
  var recLv = ["", "Lv.1–5", "Lv.5–9", "Lv.9–20", "Lv.10+", "Lv.20–38", "Lv.34–60"][chapter || 0] || "";
  var rewardPreview = ["", "約 300 文＋經驗", "約 600 文＋技能點 30＋藥", "約 2500 文＋技能點 80＋秘籍",
    "解鎖打造（組合／強化／分解）", "銀兩／技能點／石／隊伍同陣法", "銀兩／技能點／境界同真招"][chapter || 0] || "銀兩／經驗／技能點";
  var distText = "";
  if (mark && mark.zone === zone) {
    var dxq = mark.x - player.x, dyq = mark.y - player.y;
    var distQ = Math.round(Math.hypot(dxq, dyq) / 10);
    var dirQ = Math.abs(dxq) < 60 && Math.abs(dyq) < 60 ? "就喺附近"
      : (dyq < -60 ? "北" : dyq > 60 ? "南" : "") + (dxq > 60 ? "東" : dxq < -60 ? "西" : "") + "邊";
    distText = "距離約 " + distQ + " 步 · " + dirQ;
  } else if (mark) {
    var routeDiff = Math.abs(ROUTE_ZONES.indexOf(mark.zone) - ROUTE_ZONES.indexOf(zone));
    distText = "隔 " + Math.max(1, routeDiff) + " 站路（安全區搭馬車最快）";
  }
  var step1Done = !!(mark && mark.zone === zone);
  var step2Done = !!(progM && Number(progM[1]) >= Number(progM[2]));
  html += '<div class="mxQuestHero"><div class="mxHeroCard">' +
    '<div style="display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap;margin-bottom:calc(var(--u)*7px)">' +
    mxChip("quest", chapter ? chapterNames[chapter - 1] : "懸賞", "red") + mxChip("map", "目標：" + locName) +
    (distText ? mxChip("nav", distText) : "") +
    (recLv ? mxChip("char", "推薦 " + recLv + "（你 Lv." + char.level + "）") : "") +
    (progM ? mxChip("bounty", "進度 " + progM[1] + "/" + progM[2]) : "") + "</div>" +
    '<div class="mxHeroObj">' + escapeHtml(objective) + "</div>" +
    (progM ? '<div class="mxBar" style="margin-top:calc(var(--u)*9px)"><i style="width:' +
      Math.round(Number(progM[1]) / Math.max(1, Number(progM[2])) * 100) + '%"></i></div>' : "") +
    '<div class="mxSteps">' +
    '<div class="mxStep"><i>' + (step1Done ? "✓" : "1") + '</i><span>去 ' + escapeHtml(locName) +
      (mark && mark.zone !== zone ? "（搭馬車或者行邊緣路口）" : "（而家喺度）") +
      (distText ? " · " + distText : "") + "</span></div>" +
    '<div class="mxStep"><i>' + (step2Done ? "✓" : "2") + '</i><span>' + escapeHtml(objective) +
      (progM ? "（" + progM[1] + "/" + progM[2] + "）" : "") + "</span></div>" +
    '<div class="mxStep"><i>3</i><span>完成後跟住追蹤提示交任務，獎勵預覽：' + rewardPreview + "</span></div></div>" +
    '<div style="display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap;margin-top:calc(var(--u)*10px);align-items:center">' +
    '<span class="mxNote">完成獎勵</span>' + mxChip("coin", rewardPreview) +
    '</div>' + (mark ? '<button class="mxBtn primary mxQuestNav" type="button" data-mxnav="1">' + mxIcon("nav") + "自動導航前往" + escapeHtml(locName) + "</button>" : "") +
    '<div class="mxHeroIco">' + mxIcon(chapter === 4 ? "craft" : chapter === 2 ? "exam" : "quest") + "</div></div>";
  html += '<div class="mxCard"><div class="mxSecT" style="margin-top:0">' + mxIcon("map") + "江湖進度</div>" +
    '<div class="mxChapterRow">' + chapterNames.map(function (n, i) {
      var cls = chapter && i + 1 < chapter ? " done" : chapter && i + 1 === chapter ? " now" : "";
      return '<div class="mxChapter' + cls + '"><i></i>' + n.split(" ")[0] + "</div>";
    }).join("") + "</div>" +
    '<div class="mxNote" style="margin-top:calc(var(--u)*9px)">路線：蘭州 → 玉門關 → 月牙泉 → 塔爾寺 → 華清池 → 鄭州 → 黃河 → 秦陵 → 龍門 → 莫高窟 → 少林 → 開封 → 泰山 → 白馬寺 → 南戴河。</div>' +
    mxKvRows([["而家", chapter ? chapterNames[chapter - 1] : "懸賞"],
      ["目標地點", locName],
      ["去法", mark && mark.zone === zone ? "已經喺目標地圖，跟追蹤標記行" : "安全區搭馬車，或者行地圖邊緣路口"]]) + "</div></div>";
  var dailyQ2 = ensureDailyCraft();
  html += '<div class="mxQuestStrip"><span><span class="k">懸賞</span> <span class="v">' +
    (activeB ? escapeHtml(activeB.name) + " " + Math.min(char.bounty.progress, activeB.need) + "/" + activeB.need : "未接") +
    '</span></span><span><span class="k">每日打造</span> <span class="v">' + Math.min(dailyQ2.count, 3) + "/3" +
    (dailyQ2.claimed ? " · 已領獎" : "") + '</span></span><span><span class="k">試煉塔</span> <span class="v">最佳 ' +
    m7().tower.best + '/20 層</span></span><button class="mxBtn" type="button" data-mxquesttab="daily">' +
    mxIcon("sun") + "睇每日</button></div>";
  return html;
};

// ---- 地圖：路線／地點詳情／五行相剋 ----
mxMapHtml = function () {
  var sel = mxMapSel && MAP_DEFS[mxMapSel] ? mxMapSel : zone;
  var html = mxPageHead("map", "地圖", "data-mxmaptab",
    [["route", "路線", "map"], ["detail", "地點詳情", "pin"], ["elem", "五行相剋", "orb"]],
    mxMapTab,
    mxChip("map", "而家喺：" + zoneDisplayName(zone), "red") + mxChip("coin", char.silver + " 文") +
    (zone === "mingsha" ? mxChip("sun", "晝夜換怪約 3 分鐘") : ""));
  if (mxMapTab === "elem") {
    html += '<div class="mxNote" style="margin-bottom:calc(var(--u)*8px)">招式屬性剋怪物屬性，傷害 +15%；被剋 -10%。接懸賞前睇卡上面嘅五行，換返剋制屬性嘅招式會打得快好多。</div>' +
      '<div class="mxBountyGrid mxElemGrid">' + ["metal", "wood", "earth", "water", "fire"].map(function (k) {
        var e = ELEMENTS[k];
        var beatenBy = ["metal", "wood", "earth", "water", "fire"].filter(function (x) {
          return ELEMENTS[x].beats === k;
        }).map(function (x) { return ELEMENTS[x].name; }).join("");
        return '<div class="mxBounty"><div class="mxBTop"><span class="mxBIco" style="background:' + e.color +
          ';font-family:var(--serif);font-weight:900">' + e.name + '</span><div><div class="mxBName">' + e.name +
          '屬性</div><div class="mxBMeta">剋 ' + ELEMENTS[e.beats].name + "（+15%）· 俾 " + beatenBy +
          " 剋（-10%）</div></div></div></div>";
      }).join("") +
      '<div class="mxBounty"><div class="mxBTop"><span class="mxBIco" style="background:#8a6a42">' + mxIcon("orb") +
      '</span><div><div class="mxBName">五行相剋圈</div><div class="mxBMeta">金 → 木 → 土 → 水 → 火 → 金</div></div></div></div></div>';
    var elemCount = {};
    activeParty().forEach(function (member) {
      var def = companionDef(member.id);
      if (def && def.element) elemCount[def.element] = (elemCount[def.element] || 0) + 1;
    });
    var elemLab = { metal: "金", wood: "木", earth: "土", water: "水", fire: "火" };
    html += '<div class="mxMapStrip"><span><span class="k">出戰隊友五行</span> <span class="v">' +
      (Object.keys(elemCount).length
        ? Object.keys(elemCount).map(function (k) { return elemLab[k] + "×" + elemCount[k]; }).join(" · ")
        : "未有隊友") +
      '</span></span><span class="mxNote">接懸賞前睇卡上面五行，換剋制招式打快好多。</span>' +
      '<span class="sp"><button class="mxBtn" type="button" data-mxquesttab="bounty">' +
      mxIcon("bounty") + "睇懸賞</button></span></div>";
    return html;
  }
  if (mxMapTab === "route") {
    function nodeHtml(z) {
      var def = MAP_DEFS[z], here = zone === z, visited = char.visited.indexOf(z) >= 0;
      var boss = mxZoneHasBoss(z);
      var safeTown = z === "city" || z === "zhengzhou" || z === "kaifeng";
      return '<button class="mxNode' + (here ? " here" : "") + (visited ? " visited" : " unvisited") +
        (safeTown ? " safe" : "") + (boss ? " bossNode" : "") +
        (sel === z ? " sel" : "") + '" type="button" data-mxmapsel="' + z + '" aria-label="' + escapeHtml(def.name) + '">' +
        '<span class="mxNodeDot">' + mxIcon(here ? "char" : safeTown ? "home" : boss ? "boss" : "map") + "</span>" +
        '<span class="mxNodeName">' + escapeHtml(def.name) + (here ? " · 你喺度" : "") +
        '</span><span class="mxNodeLv">' + escapeHtml(def.lv) + "</span>" +
        '<span class="mxNodeTags">' + (def && def.safe ? '<span style="color:#2e7d32">' + mxIcon("home") + "</span>" : "") +
        (z !== "city" ? '<span style="color:#e8b04a">' + mxIcon("tree") + "</span>" : "") +
        (boss ? '<span style="color:#ff9a8a">' + mxIcon("boss") + "</span>" : "") + "</span></button>";
    }
    var row1 = ROUTE_ZONES.slice(0, 8), row2 = ROUTE_ZONES.slice(8).reverse();
    html += '<div class="mxMapWrap"><span class="mxMapTurn" aria-hidden="true"></span>' +
      '<div class="mxMapRow">' + row1.map(nodeHtml).join("") + "</div>" +
      '<div class="mxMapRow rev">' + row2.map(nodeHtml).join("") + "</div></div>";
    var visitedN = ROUTE_ZONES.filter(function (z) { return char.visited.indexOf(z) >= 0; }).length;
    var hereIdx = ROUTE_ZONES.indexOf(zone);
    var questMark2 = (typeof questMarkPos === "function") ? questMarkPos() : null;
    html += '<div class="mxMapStrip">' + mxChip("home", "安全城", "green") + mxChip("boss", "有頭目", "red") +
      mxChip("char", "而家位置", "red") +
      '<span><span class="k">去過</span> <span class="v">' + visitedN + "/" +
      ROUTE_ZONES.length + '</span></span><span class="mxBar"><i style="width:' +
      Math.round(visitedN / ROUTE_ZONES.length * 100) + '%"></i></span>' +
      (hereIdx >= 0 && hereIdx < ROUTE_ZONES.length - 1
        ? '<span><span class="k">下一站</span> <span class="v">' + MAP_DEFS[ROUTE_ZONES[hereIdx + 1]].name + "</span></span>" : "") +
      (questMark2 && MAP_DEFS[questMark2.zone]
        ? '<span><span class="k">任務目標</span> <span class="v">' + MAP_DEFS[questMark2.zone].name + "</span></span>" : "") +
      "</div>";
    return html;
  }
  // detail
  var sdef = MAP_DEFS[sel], here2 = zone === sel, cost = carriageCost(sel);
  var canTravel = !here2 && zone !== "arena" && isSafeHere() && char.silver >= cost;
  var idx = ROUTE_ZONES.indexOf(sel);
  var terrainBg = sdef.ground
    ? "linear-gradient(160deg," + sdef.ground + " 0 55%," + (sdef.alt || sdef.ground) + " 56% 100%)"
    : sel === "city" ? "linear-gradient(160deg,#e2d0a0 0 55%,#8fbf6a 56% 100%)"
    : "linear-gradient(160deg,#a8d88a 0 55%,#7ab35e 56% 100%)";
  var landmarks = sel === "city" ? BUILDINGS.slice(1, 5).map(function (b) { return b.sign; })
    : sel === "wild" ? ["城門", "池塘", "野狼嶺"]
    : (sdef.buildings || []).map(function (b) { return b.sign; });
  var monTypes = [];
  (sdef.spawns || []).concat(sdef.nightSpawns || []).forEach(function (sp) {
    if (monTypes.indexOf(sp[0]) < 0) monTypes.push(sp[0]);
  });
  if (sel === "wild") monTypes = ["small", "big", "wolf"];
  var monNames = monTypes.map(function (t) {
    var mt = MONSTER_TYPES[t];
    return mt ? mt.name + (mt.boss ? "（頭目）" : "") : t;
  });
  var roleLab = { shop: "商店", smith: "鐵匠", carriage: "馬車", bounty: "懸賞榜", guide: "嚮導" };
  var services = sel === "city" ? ["商店", "鐵匠", "馬車", "懸賞榜", "演武", "比武"]
    : (sdef.npcs || []).map(function (n) { return (roleLab[n.role] || n.role) + " " + n.name; });
  html += '<div class="mxCard mxMapDetail">' +
    '<div class="mxTerrain" style="background:' + terrainBg + '">' +
    mxIcon(sel === "city" ? "home" : mxZoneHasBoss(sel) ? "boss" : "tree") +
    '<span class="mxTerrainLab">' + escapeHtml(sdef.lv) + "</span></div>" +
    '<div style="min-width:0"><div class="mxCardTitle">' +
    escapeHtml(sdef.name) + (here2 ? "（而家喺度）" : char.visited.indexOf(sel) >= 0 ? "" : "（未去過）") + "</div>" +
    '<div class="mxNote">建議 ' + escapeHtml(sdef.lv) +
    (idx > 0 ? " · 上一站 " + MAP_DEFS[ROUTE_ZONES[idx - 1]].name : "") +
    (idx >= 0 && idx < ROUTE_ZONES.length - 1 ? " → 下一站 " + MAP_DEFS[ROUTE_ZONES[idx + 1]].name : " · 路線終點") + "</div>" +
    mxKvRows([
      landmarks.length ? ["地標", landmarks.join("、")] : null,
      monNames.length ? ["怪物", monNames.join("、")] : ["怪物", "安全區，冇怪"],
      services.length ? ["服務", services.join("、")] : null,
      ["搭車", here2 ? "已到達" : cost + " 文"]
    ]) + "</div>" +
    '<div class="mxMapDetailBtns">' +
    (here2 ? mxChip("check", "已到達", "green")
      : '<button class="mxBtn primary" type="button" data-travel="' + sel + '"' + (canTravel ? "" : " disabled") + ">" +
        mxIcon("carriage") + "馬車 " + cost + " 文</button>") +
    (!here2 && !canTravel ? '<span class="mxNote">' + (zone === "arena" ? "演武場搭唔到馬車" :
      !isSafeHere() ? returnToSafeText() : "銀兩唔夠") + "</span>" : "") +
    '<button class="mxBtn" type="button" data-mxmaptab="route">' + mxIcon("map") + "返路線圖</button>" +
    "</div></div>";
  html += '<div class="mxMapStrip"><span><span class="k">路線位置</span> <span class="v">' +
    (idx >= 0 ? (idx + 1) + "/" + ROUTE_ZONES.length : "—") + '</span></span><span class="mxBar"><i style="width:' +
    (idx >= 0 ? Math.round((idx + 1) / ROUTE_ZONES.length * 100) : 0) + '%"></i></span>' +
    '<span><span class="k">去過</span> <span class="v">' +
    ROUTE_ZONES.filter(function (z) { return char.visited.indexOf(z) >= 0; }).length + "/" + ROUTE_ZONES.length +
    '</span></span><span class="sp">' +
    (idx > 0 ? '<button class="mxBtn" type="button" data-mxmapsel="' + ROUTE_ZONES[idx - 1] + '">上一站 · ' +
      MAP_DEFS[ROUTE_ZONES[idx - 1]].name + "</button>" : "") +
    (idx >= 0 && idx < ROUTE_ZONES.length - 1 ? '<button class="mxBtn" type="button" data-mxmapsel="' +
      ROUTE_ZONES[idx + 1] + '">下一站 · ' + MAP_DEFS[ROUTE_ZONES[idx + 1]].name + "</button>" : "") +
    "</span></div>";
  return html;
};

// ---- 隊伍：陣法／隊友／招募（按角色分組） ----
mxPartyHtml = function () {
  var m = m6(), fs = formationStatus();
  var html = mxPageHead("party", "隊伍", "data-mxpartytab",
    [["formation", "陣法", "formation"], ["mates", "隊友", "party"],
     ["recruit", "招募", "plus"]], mxPartyTab,
    mxChip("party", "出戰 " + (activeParty().length + 1) + "/3 人") +
    mxChip("formation", formationDef(m.formation).name + (fs.active ? "生效" : "未生效"), fs.active ? "green" : "dim") +
    mxChip("coin", char.silver + " 文"));
  if (mxPartyTab === "formation") {
    var pos = MX_FORM_POS[m.formation] || MX_FORM_POS.bagua;
    var members = [{ name: char.name, robe: ROBES[char.robe].robe, sash: ROBES[char.robe].sash, wt: currentWeaponType(char) }]
      .concat(activeParty().map(function (member) {
        var def = companionDef(member.id);
        return { name: def.name, robe: def.robe, sash: def.sash, wt: def.weapon };
      }));
    var fLinePts = pos.map(function (p) { return p[0] + "," + p[1]; }).join(" ");
    html += '<div class="mxPartyTop"><div class="mxFormation"><span class="mxFName2">' + formationDef(m.formation).name + "</span>" +
      '<svg class="mxFLines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' + fLinePts + '" fill="none" stroke="rgba(242,209,107,.55)" stroke-width="0.7" stroke-dasharray="2.2 1.8"/>' +
      pos.map(function (p) {
        return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4.2" ry="10" fill="rgba(46,125,116,.16)" stroke="rgba(217,164,65,.45)" stroke-width="0.5"/>';
      }).join("") + "</svg>" +
      pos.map(function (p, i) {
        var mem = members[i];
        return '<div class="mxFPos' + (mem ? "" : " empty") + '" style="left:' + p[0] + "%;top:" + p[1] + '%">' +
          (mem ? '<div class="mxFPort">' + mxFigure(mem.robe, mem.sash, "#241a12", mem.wt, "#d9c25a", 0) + "</div>" +
            '<div class="mxFName">' + escapeHtml(mem.name) + "</div>"
            : '<div class="mxFPort">空</div><div class="mxFName" style="color:var(--dim)">陣位</div>') + "</div>";
      }).join("") + "</div><div>" +
      '<div class="mxNote" style="margin-bottom:calc(var(--u)*5px)">' +
      (fs.active ? "陣法生效中（" + fs.inPos + "/" + fs.alive + " 位出戰隊友企啱位" +
          (fs.inPos >= fs.alive ? "，全效" : "，半效") + "）。" :
        activeParty().length ? "未生效：出戰隊友企入地上陣位圈先有加成，一位企啱半效、兩位全效。" :
        "招募隊友先排到陣。") +
      " 三人隊：你加兩位出戰隊友。切換陣法冷卻 8 秒。</div>" +
      '<div class="mxFormGrid">' + FORMATION_DEFS.map(function (f) {
        var locked = f.lvReq && char.level < f.lvReq;
        return '<button class="mxFormCard" type="button" data-formation="' + f.id + '" aria-pressed="' +
          String(m.formation === f.id) + '"' + (locked || m.formation === f.id ? " disabled" : "") + ">" +
          '<span class="glyph">' + f.icon + '</span><span class="ftx"><span class="fname">' + f.name + "</span>" +
          '<span class="fdesc">' + escapeHtml(f.desc) + (locked ? "（未解鎖）" : m.formation === f.id ? " · 使用中" : "") + "</span></span></button>";
      }).join("") + "</div>" +
      "</div></div>";
    html += '<div class="mxPartyBar"><span class="lab">隊伍指令</span><span class="mxSubTabs">' +
      [["follow", "跟隨", "party"], ["attack", "攻擊", "atk"], ["stay", "待命", "shield"]].map(function (o) {
        return '<button class="mxSubTab" type="button" data-order="' + o[0] + '" aria-pressed="' +
          String(m.order === o[0]) + '">' + mxIcon(o[2]) + o[1] + "</button>";
      }).join("") + '</span><span class="sp"><span class="lab">自動輔助</span>' +
      '<button class="mxBtn' + (settings.autoNav ? " primary" : "") + '" type="button" data-auto="nav" ' +
      'title="自動行去任務目標／怪，自動選怪先揀任務目標、再揀最近怪；人手鎖定／頭目讓路，演武／比武／開紅停用，推搖桿即取消，江湖人永遠唔自動鎖定">' +
      mxIcon("nav") + "導航" + (settings.autoNav ? "開" : "關") + "</button>" +
      '<button class="mxBtn' + (settings.autoBattle ? " primary" : "") + '" type="button" data-auto="battle" ' +
      'title="野外普通怪自動普攻加放招，先揀任務目標、再揀最近怪；人手鎖定緊完全讓路，推搖桿接管">' +
      mxIcon("atk") + "戰鬥" + (settings.autoBattle ? "開" : "關") + "</button></span></div>" +
      '<div class="mxNote" style="margin-top:calc(var(--u)*5px)">跟隨：企陣位，怪埋身先還手。攻擊：主動打你嘅目標同附近怪。待命：企定唔郁。醫者治療全隊；隊友倒下返安全區復活。</div>';
    return html;
  }
  if (mxPartyTab === "mates") {
    html += '<div class="mxSecT" style="margin-top:0">' + mxIcon("party") +
      "隊友（出戰 " + (activeParty().length + 1) + "/3 人連你 · 後備 " + benchParty().length + " 位）</div>" +
      '<div class="mxNote" style="margin-bottom:calc(var(--u)*6px)">最多3人包括自己：兩位隊友出戰，其餘做後備。撳「上陣／落後備」換人，後備都有半經驗唔甩級。</div>';
    if (!m.party.length) html += '<div class="mxCard mxEmpty">未有隊友。去「招募」頁揀人，兩個人先排到陣。</div>';
    else {
      ensurePartyRuntime();
      html += '<div class="mxCompGrid">' + m.party.map(function (member) {
        var def = companionDef(member.id), rt = partyRuntime.members[member.id];
        var hpPct = rt ? Math.max(0, Math.round(rt.hp / companionMaxHp(member) * 100)) : 100;
        var el = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
        return '<div class="mxComp"><div class="mxCompTop">' + mxPortrait(def.robe, def.sash, "#241a12", def.weapon) +
          '<div style="min-width:0"><div class="mxCompName">' + escapeHtml(def.name) + " Lv." + member.lv +
          ' <span class="mxMateState' + (member.active ? " on" : "") + '">' +
          (member.active ? "出戰中" : "後備") + "</span></div>" +
          '<div class="mxCompMeta">' + mxIcon(mxRoleIcon(def.role)) + " " + mxRoleLab(def.role) + " · " +
          WEAPON_TYPES[def.weapon].name + (el ? " · " + el.name : "") + "<br>" + companionGearName(member) + "</div></div></div>" +
          '<div class="mxBar hp"><i style="width:' + hpPct + '%"></i></div>' +
          '<div class="mxCompMeta">' + (member.active ? "生命 " + hpPct + "%" : "後備休息中") +
          " · 經驗 " + member.exp + "/" + (120 + member.lv * 45) + "</div>" +
          '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap">' +
          '<button class="mxBtn' + (member.active ? "" : " primary") + '" type="button" data-matetoggle="' + def.id + '">' +
          mxIcon("party") + (member.active ? "落後備" : "上陣出戰") + "</button>" +
          '<button class="mxBtn" type="button" data-dismiss="' + def.id + '">' + mxIcon("x") + "離隊</button></div></div>";
      }).join("") + "</div>";
    }
    html += '<div class="mxSecT">' + mxIcon("atk") + "比武排名</div>" +
      '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap">' +
      mxChip("boss", m.duel.rank + " 分") + mxChip("check", m.duel.wins + " 勝 " + m.duel.losses + " 負" +
        (m.duel.streak > 1 ? " · 連勝 " + m.duel.streak : "")) +
      '<span class="mxNote" style="align-self:center">去鄭州比武場雷震或者蘭州比武教頭挑戰，三局兩勝，唔跌裝唔加惡名。</span></div>';
    html += mxGroup("guild", "幫會", m7().guild ? escapeHtml(m7().guild.name) : "未創幫",
      '<div class="mxLegacy">' + m7GuildPanelHtml() + "</div>", !!m7().guild, "f:guild");
    return html;
  }
  // recruit grouped by role
  html += '<div class="mxPartyStrip"><span><span class="k">出戰</span> <span class="v">' + (activeParty().length + 1) +
    '/3 人</span></span><span><span class="k">陣法</span> <span class="v">' + formationDef(m.formation).name +
    '</span></span><span><span class="k">出戰隊友</span> <span class="v">' +
    (activeParty().length ? activeParty().map(function (mem) { return companionDef(mem.id).name; }).join("、") : "未有") +
    '</span></span><span><span class="k">後備</span> <span class="v">' +
    (benchParty().length ? benchParty().map(function (mem) { return companionDef(mem.id).name; }).join("、") : "未有") +
    '</span></span><span class="mxNote">最多3人包括自己，出戰滿咗新人自動入後備；招募費一次性，醫者會幫你加血。</span></div>';
  if (m.party.length >= 5) html += '<div class="mxCard mxEmpty">名冊已滿（出戰2位＋後備3位）。去「隊友」頁叫一位離隊先招募新人。</div>';
  var recruitAnyCan = COMPANION_DEFS.some(function (def) {
    return !m.party.some(function (pp) { return pp.id === def.id; }) &&
      m.party.length < 5 && char.level >= def.lvReq && char.silver >= def.cost;
  });
  ["dmg", "tank", "heal"].forEach(function (role) {
    var list = COMPANION_DEFS.filter(function (def) { return def.role === role; });
    if (!list.length) return;
    var canAny = list.some(function (def) {
      return !m.party.some(function (p) { return p.id === def.id; }) &&
        m.party.length < 5 && char.level >= def.lvReq && char.silver >= def.cost;
    });
    var joinedN = list.filter(function (def) {
        return m.party.some(function (pp) { return pp.id === def.id; });
      }).length;
    html += mxGroup(mxRoleIcon(role), mxRoleLab(role),
        list.length + " 位" + (joinedN ? " · 已入隊 " + joinedN : ""),
      '<div class="mxCompGrid">' + list.map(function (def) {
        var joined = m.party.some(function (p) { return p.id === def.id; });
        var can = !joined && m.party.length < 5 && char.level >= def.lvReq && char.silver >= def.cost;
        var el = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
        return '<div class="mxComp"><div class="mxCompTop">' + mxPortrait(def.robe, def.sash, "#241a12", def.weapon) +
          '<div style="min-width:0"><div class="mxCompName">' + escapeHtml(def.name) + "</div>" +
          '<div class="mxCompMeta">' + mxIcon(mxRoleIcon(def.role)) + " " + mxRoleLab(def.role) + " · " +
          WEAPON_TYPES[def.weapon].name + (el ? " · " + el.name : "") + "</div></div></div>" +
          '<div class="mxCompMeta">' + escapeHtml(def.desc) + "</div>" +
          '<div style="display:flex;gap:calc(var(--u)*3px);flex-wrap:wrap">' + mxChip("char", "Lv." + def.lvReq + "+") +
          mxChip("coin", def.cost + " 文") + "</div>" +
          (joined ? '<button class="mxBtn" type="button" disabled>' + mxIcon("check") +
              (m.party.some(function (pp) { return pp.id === def.id && pp.active; }) ? "出戰中" : "後備中") + "</button>"
            : '<button class="mxBtn primary" type="button" data-recruit="' + def.id + '"' + (can ? "" : " disabled") + ">" +
              mxIcon("plus") + (activeParty().length >= 2 ? "招募入後備" : "招募出戰") + "</button>") + "</div>";
      }).join("") + "</div>", canAny || (!recruitAnyCan && role === "dmg"), "f:recruit-" + role);
  });
  return html;
};

// ---- 設定：四組摺疊（顯示預設展開）----
(function mxSettingsCollapse() {
  var sec = $("settingsSection");
  if (!sec) return;
  Array.prototype.slice.call(sec.querySelectorAll(".mxSetGroup")).forEach(function (g) {
    if (g.parentElement !== sec) return;
    var title = g.textContent.trim();
    var det = document.createElement("details");
    det.className = "mxSetDetails";
    var foldKey = "f:settings-" + title;
    det.open = (typeof mxFoldState !== "undefined" && foldKey in mxFoldState)
      ? mxFoldState[foldKey] : /顯示/.test(title);
    det.addEventListener("toggle", function () {
      if (typeof mxFoldState !== "undefined") mxFoldState[foldKey] = det.open;
    });
    var sum = document.createElement("summary");
    sum.innerHTML = g.innerHTML + '<span class="mxGroupCount"></span><span class="mxGroupArrow">▸</span>';
    var body = document.createElement("div");
    body.className = "mxSetDetailsBody";
    sec.insertBefore(det, g);
    det.appendChild(sum);
    det.appendChild(body);
    var node = g.nextSibling;
    g.style.display = "none";
    body.appendChild(g);
    while (node && !(node.classList && node.classList.contains("mxSetGroup"))) {
      var next = node.nextSibling;
      body.appendChild(node);
      node = next;
    }
    var rowN = body.querySelectorAll(".row,.sliderRow").length;
    var cnt = sum.querySelector(".mxGroupCount");
    if (cnt && rowN) cnt.textContent = rowN + " 項";
  });
})();

// ---- 對話／商店：長選項分類（離開選項永遠可見）----
var mxDlgCat = "all", mxDlgSig = "";
function mxDlgOptCat(label) {
  if (/離開|告辭|再見|走先|唔買|返回|唔使/.test(label)) return "exit";
  if (/《[^》]+》/.test(label) || /秘籍/.test(label)) return "manual";
  if (/金瘡藥|內力丹|藥/.test(label)) return "potion";
  if (/強化石|組合石|洗玉|洗名丹|玉|石/.test(label)) return "stone";
  for (var id in GEAR_DEFS) if (label.indexOf(GEAR_DEFS[id].name) >= 0) return "gear";
  if (/考|比武|馬車|搭車|挑戰|學|接|交|領|創|加入|切換|開紅|洗|去|打|入塔|儀式|招募|離隊/.test(label)) return "service";
  return "other";
}
var mxOrigOpenDialogue3 = openDialogue;
openDialogue = function (title, text, options) {
  clearDlgCats();
  mxOrigOpenDialogue3(title, text, options);
  clearDlgCats();
  if (!options || options.length <= 6) return;
  // 長選項（商店）：左 NPC＋說話、右分類＋選項捲、離開固定底欄右下
  function mxDlgShopLayout() {
    var dlgEl = $("dialogue"), optsBox = $("dlgOpts");
    if (!dlgEl || !optsBox) return;
    dlgEl.classList.add("mxDlgShop");
    var exitBtn = null;
    Array.prototype.forEach.call(optsBox.children, function (btn) {
      if (mxDlgOptCat(btn.getAttribute("aria-label") || "") === "exit") exitBtn = btn;
    });
    if (exitBtn) {
      exitBtn.style.display = "";
      var foot = document.createElement("div");
      foot.className = "mxDlgFoot";
      foot.appendChild(exitBtn);
      dlgEl.appendChild(foot);
    }
  }
  var cats = options.map(function (o) { return mxDlgOptCat(o.label || ""); });
  var present = ["service", "manual", "potion", "gear", "stone", "other"].filter(function (c) {
    return cats.indexOf(c) >= 0;
  });
  if (present.length <= 1) { mxDlgShopLayout(); return; }
  clearDlgCats();
  var sig = title + "|" + options.length + "|" + present.join(",");
  if (sig !== mxDlgSig) { mxDlgSig = sig; mxDlgCat = present[0]; }
  if (present.indexOf(mxDlgCat) < 0) mxDlgCat = present[0];
  var box = $("dlgOpts");
  if (!box) return;
  var buttons = Array.prototype.slice.call(box.children);
  var btnCats = buttons.map(function (btn) {
    return mxDlgOptCat(btn.getAttribute("aria-label") || btn.textContent || "");
  });
  var bar = document.createElement("div");
  bar.className = "mxDlgCats";
  var catNames = { service: "服務", manual: "秘籍", potion: "藥品", gear: "裝備", stone: "石材", other: "其他" };
  bar.innerHTML = present.map(function (c) {
    var n = cats.filter(function (x) { return x === c; }).length;
    return '<button class="mxDlgCat" type="button" data-mxdlgcat="' + c + '" aria-pressed="' +
      String(mxDlgCat === c) + '">' + catNames[c] + " " + n + "</button>";
  }).join("");
  box.parentNode.insertBefore(bar, box);
  buttons.forEach(function (btn, i) {
    btn.style.display = (btnCats[i] === mxDlgCat) ? "" : "none";
  });
  bar.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-mxdlgcat]");
    if (!t) return;
    mxDlgCat = t.getAttribute("data-mxdlgcat");
    bar.querySelectorAll("[data-mxdlgcat]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-mxdlgcat") === mxDlgCat));
    });
    buttons.forEach(function (btn, i) {
      btn.style.display = (btnCats[i] === "exit" || btnCats[i] === mxDlgCat) ? "" : "none";
    });
    box.scrollTop = 0;
  });
  mxDlgShopLayout();
};

// ---- 打造：部位篩選掣 ----
document.addEventListener("click", function (e) {
  var t = e.target.closest && e.target.closest("[data-mxcraftslot]");
  if (!t) return;
  mxCraftSlotFilter = t.getAttribute("data-mxcraftslot");
  craftConfirmDecomp = false;
  sfx("click");
  renderCraft();
  var gl = document.querySelector("#craftLeft .mxCraftGearList");
  if (gl) gl.scrollTop = 0;
});

window.__mxM4 = {
  getState: function () {
    return {
      screen: screen, zone: zone, landscape: isLandscape(),
      x: Math.round(player.x), y: Math.round(player.y), facing: player.facing,
      moving: player.moving, running: player.running, sitting: sitting, dead: dead,
      char: char ? JSON.parse(JSON.stringify(char)) : null,
      derived: char ? derived(char) : null,
      target: target ? { name: target.name, hp: Math.ceil(target.hp), x: Math.round(target.x), y: Math.round(target.y) } : null,
      autoAtk: autoAtk, whirlCd: Math.round(whirlCd * 10) / 10, furyCd: Math.round(furyCd * 10) / 10,
      exam: examState ? JSON.parse(JSON.stringify(examState)) : null,
      monsters: monsters.map(function (m) { return { name: m.name, type: m.type, color: m.color, hp: Math.ceil(m.hp), dead: m.dead, stun: Math.round((m.stun || 0) * 10) / 10, x: Math.round(m.x), y: Math.round(m.y) }; }),
      monstersAlive: monsters.filter(function (m) { return !m.dead; }).length,
      settings: settings, fullscreen: isFullscreen(),
      fsBtnVisible: !els.fsBtn.classList.contains("hidden"),
      panelOpen: panelOpen, dlgOpen: dlgOpen, storageOK: storageOK,
      weaponType: char ? currentWeaponType(char) : null,
      buffs: JSON.parse(JSON.stringify(buffs)), skillCd: JSON.parse(JSON.stringify(skillCd)),
      projectiles: projectiles.length, moonNight: moonNight, safe: isSafeHere(),
      questText: questText(),
       m7: char? { ch6: m7().ch6, ch6Kills: m7().ch6Kills, faction: m7().faction,
trueSkills: m7().trueSkills, trueManuals: m7().trueManuals,
lightTier: m7().lightTier, lightOn: m7().lightOn, tower: m7().tower,
guild: m7().guild, worldBoss: m7().worldBoss, towerState: towerState,
godCd: skillCd.god || 0, worldBossT: m7Runtime.worldBossT,
ceremonyOpen:!$("ceremonyOverlay").classList.contains("hidden")}: null,
m6: char? { ch5: m6().ch5, party: m6().party, formation: m6().formation, order: m6().order,
        duel: m6().duel, formationStatus: formationStatus(), duelState: duelState,
        heroes: monsters.filter(function (mm) { return mm.hero; }).map(function (mm) {
          return { name: mm.name, hp: Math.ceil(mm.hp), aggro: mm.aggro, dead: mm.dead }; }),
        guards: partyRuntime.guards.length } : null,
      savedRaw: (function () { try { return localStorage.getItem(LS_KEY); } catch (e) { return null; } })()
    };
  },
  enter: function () { if (char) startGame(false); },
  create: function (name) {
    char = newChar(name || "測試俠", 0, 0);
    zone = "city"; player.x = SPAWN.x; player.y = SPAWN.y; player.facing = "up";
    zoneMonsters = {}; projectiles = []; skillCd = {}; buffs = {};
    monsters = monstersForZone("wild"); target = null; autoAtk = false; dead = false; sitting = false;
    examState = null; wildMonsters = null;
    persist(); startGame(true);
  },
  teleport: function (x, y, z) {
    if (z && z !== zone) { travelTo(z, x, y); return; }
    player.x = x; player.y = y; cam.snapped = false; portalCd = 1;
    renderAll();
  },
  travel: travelTo,
  castSkill: castSkill,
  buyManualGeneric: function (sid) { buyManualGeneric(sid, "測試商店"); },
  buyGearGeneric: function (defId) { buyGearGeneric(defId, "測試商店"); },
  startExamForSkill: startExamForSkill,
  togglePk: togglePk,
  revive: function () { $("reviveBtn").click(); },
  openPanel: function (tab) { setPanel(true, tab); return $("tabContent").innerHTML.length; },
  setMoonNight: function (night) { moonClock = night ? 120 : 10; },
  moveSlide: function (dx, dy) { return moveWithSlide(player, dx, dy, 12, zone); },
  setSilver: function (n) { char.silver = n; persist(); renderHud(); },
  setLevel: function (n) { char.level = n; var d = derived(char); char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp; persist(); renderAll(); },
  pressAttack: pressAttack,
  pressWhirl: pressWhirl,
  pressFury: pressFury,
  pressSkill: pressSkill,
  usePotion: usePotion,
  useMpPotion: useMpPotion,
  buyFuryManual: buyFuryManual,
  buyGear: buyGear,
  startExam: startExam,
  finishExam: finishExam,
  returnFromExam: returnFromExam,
  acceptBounty: acceptBounty,
  handInBounty: handInBounty,
  talkRole: function (role) {
    var npc = currentNpcs().filter(function (n) { return n.role === role; })[0];
    if (npc) talkTo(npc);
    return npc ? npc.def.name : null;
  },
  killMonsterAt: function (idx) { if (monsters[idx]) damageMonster(monsters[idx], 99999, false); },
  addGear: function (defId) { var g = makeGear(defId); char.gear.push(g); persist(); return g.uid; },
  equipGear: function (uid) {
    var g = char.gear.filter(function (x) { return x.uid === uid; })[0];
    if (g) { char.equipped[GEAR_DEFS[g.def].slot] = uid; hudCache = ""; persist(); renderHud(); }
    return g ? GEAR_DEFS[g.def].name : null;
  },
  toggleSit: toggleSit,
  talkNearest: function () { if (nearNpc) talkTo(nearNpc); return nearNpc ? nearNpc.def.name : null; },
  giveExp: gainExp,
  setQuest: function (stage, kills) { if (char) { char.quest.stage = stage; char.quest.kills = kills || 0; renderTracker(); persist(); } },
  hurt: damagePlayer,
  persist: persist,
  unstuck: unstuckPlayer,
  collidesAt: function (x, y, z) { return collides(x, y, 12, z || zone); },
  artReady: function () { return lzReady(); },
  clickDialogue: function (idx) {
    var btns = document.querySelectorAll("#dlgOpts .dlgBtn");
    if (btns[idx]) { btns[idx].click(); return btns[idx].textContent; }
    return null;
  },
  dialogueText: function () { return $("dlgName").textContent + "：" + $("dlgText").textContent; },
  dialogueOptions: function () {
    return Array.prototype.map.call(document.querySelectorAll("#dlgOpts .dlgBtn"), function (b) { return b.textContent; });
  },
  arenaExit: ARENA_EXIT,
  spawn: SPAWN,
  openCraft: function (tab) { openCraft(tab); return craftOpen; },
  closeCraft: closeCraft,
  craftState: function () {
    return { open: craftOpen, tab: craftTab, gearUid: craftGearUid, stoneId: craftStoneId,
      socket: craftSocket, msg: craftMsg,
      rateText: ($("craftRate") || {}).textContent || "",
      msgText: ($("craftMsg") || {}).textContent || "" };
  },
  selectCraftGear: function (uid) { craftGearUid = uid; var g = craftGear(); if (g) { ensureSockets(g); var e = g.sockets.indexOf(null); craftSocket = e >= 0 ? e : 0; } if (craftOpen) renderCraft(); return g ? gearDisplayName(g) : null; },
  selectCraftStone: function (id, socket) { craftStoneId = id; if (typeof socket === "number") craftSocket = socket; if (craftOpen) renderCraft(); },
  doEnhance: doEnhance,
  doCombine: doCombine,
  doRemoveStone: doRemoveStone,
  doDecompose: doDecompose,
  washLuck: washLuck,
  giveMat: function (id, n) { addMat(id, n || 1); persist(); return matCount(id); },
  setLuck: function (v, streak) { char.luck.val = v; if (typeof streak === "number") char.luck.failStreak = streak; persist(); if (craftOpen) renderCraft(); },
  rateBreakdown: rateBreakdown,
  stoneFitReason: function (id, uid) {
    var g = char.gear.filter(function (x) { return x.uid === uid; })[0] || craftGear();
    return stoneFitReason(id, g);
  },
  decomposeYield: function (uid) {
    var g = char.gear.filter(function (x) { return x.uid === uid; })[0];
    return g ? decomposeYield(g) : null;
  },
  setStatus: function () { return setStatus(char).map(function (st) { return { id: st.set.id, count: st.count }; }); },
  craftQuestText: craftQuestText,
  talkSmith: function () { talkSmith("鐵匠老魯"); },
  normalize: function (raw) { return normalizeChar(JSON.parse(JSON.stringify(raw))); },
  recruit: recruitCompanion,
  dismiss: dismissCompanion,
  setFormation: setFormation,
  setOrder: setOrder,
  formationStatus: formationStatus,
  startDuel: startDuel,
  washName: washName,
  cycleAssign: cycleAssign,
  setAuto: function (nav, battle) { updateSettings({ autoNav: !!nav, autoBattle: !!battle }); },
  setInfamy: function (n) { char.infamy = n; hudCache = ""; persist(); renderHud(); },
   setCh5: function (stage, kills) { m6().ch5 = stage; m6().ch5Kills = kills || 0; renderTracker(); persist();},
setCh6: function (stage, kills) { m7().ch6 = stage; m7().ch6Kills = kills || 0; renderTracker(); persist();},
openCeremony: openCeremony,
chooseFaction: chooseFaction,
castGodSkill: castGodSkill,
closeDialogue: closeDialogue,
buyTrueManual: buyTrueManual,
startTrueExam: startTrueExam,
buyLightness: buyLightness,
toggleLightness: toggleLightness,
startTower: startTower,
leaveTower: leaveTower,
createGuild: createGuild,
claimGuildTask: claimGuildTask,
spawnWorldBoss: spawnWorldBoss,
  pickAutoTarget: pickAutoTarget, questTargetTypes: questTargetTypes,
  questTargetRank: questTargetRank, lockTarget: lockTarget,
  autoMustYield: autoMustYield, autoTick: autoTick,
  getTarget: function () { return target; },
  isManualTarget: function () { return manualTarget; },
  clearTarget: clearTarget,
setSkillPoints: function (n) { char.skillPoints = n; persist(); renderHud();},
learnSkill: function (sid, layer) { var st = skillState(sid); st.manual = true; st.layer = layer || 1; syncLegacySkills(char); persist(); renderSkills();},
  giveMat2: function (id, n) { addMat(id, n || 1); persist(); return matCount(id); }
};
window.__mxM7 = window.__mxM4;
window.__mxM6 = window.__mxM4;
window.__mxM5 = window.__mxM4;
window.__mxM1 = window.__mxM4;
window.__mxM2 = window.__mxM4;
window.__mxM3 = window.__mxM4;

// ================= 第十三輪：捲動根治 =================
// 頂欄（次分類／工具行／角色分類行）搬出捲動區入 panelSubHead 固定欄，
// 隊伍指令入 panelFoot 固定底欄；背包／招式左右欄各自捲、詳情全高；
// 其餘頁內容包入 .mxScroll 自己捲。裝備／屬性頁結構唔郁（頭唔固定、
// 照舊一屏），只係捲動容器換咗做 .mxScroll，padding 對齊返。
function mxBagOverviewHtml() {
  var qn = [0, 0, 0, 0];
  char.gear.forEach(function (g) { qn[gearQuality(g)]++; });
  var sellGear = char.gear.filter(function (g) {
    return char.equipped[GEAR_DEFS[g.def].slot] !== g.uid;
  }).reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
  var sellMat = Object.keys(MAT_DEFS).reduce(function (sum, id) {
    return sum + matCount(id) * (MAT_DEFS[id].sell || 0);
  }, 0);
  var worn = MX15_SLOTS.filter(function (slot) {
    return !!equippedGear(char, slot);
  }).length;
  var total = Math.max(1, char.gear.length);
  var qBar = qn.map(function (n, i) {
    return n ? '<i style="width:' + Math.round(n / total * 100) + '%;background:' +
      QUALITY_DEFS[i].color + '"></i>' : "";
  }).join("");
  var qLab = qn.map(function (n, i) {
    return '<span style="color:' + QUALITY_DEFS[i].color + '">' +
      QUALITY_DEFS[i].name + " " + n + "</span>";
  }).join(" · ");
  return '<div class="mxBagOverview"><div class="mxBagOvT">背包總覽</div>' +
    '<div class="mxBagOvRow"><span class="k">裝備容量</span><span class="mxBar"><i style="width:' +
      Math.min(100, Math.round(char.gear.length / 30 * 100)) + '%"></i></span>' +
      '<span class="v">' + char.gear.length + " / 30 件</span></div>" +
    '<div class="mxBagOvRow"><span class="k">品質分佈</span><span class="mxBagOvQ">' + qBar +
      '</span><span class="v">' + qLab + "</span></div>" +
    '<div class="mxBagOvGrid">' +
      '<div class="mxBagOvCell">銀兩<b>' + char.silver + ' 文</b></div>' +
      '<div class="mxBagOvCell">著緊裝備<b>' + worn + ' / 5 件</b></div>' +
      '<div class="mxBagOvCell">裝備可賣<b>' + sellGear + ' 文</b></div>' +
      '<div class="mxBagOvCell">材料可賣<b>' + sellMat + ' 文</b></div>' +
    "</div></div>";
}
// 詳情去重排位：頭部一次過講晒部位／品質／等級／強化，屬性做讀數格，
// 鑲槽／套裝／對比各一行，操作掣固定卡底，售價入賣掣——一屏睇晒唔使捲。
mxBagDetail = function (it) {
  if (!it) return '<div class="mxCard mxBagDetailCard"><div class="mxEmpty">撳一件物品睇詳情。</div>' +
    mxBagOverviewHtml() + "</div>";
  var html = '<div class="mxCard mxBagDetailCard">';
  if (it.kind === "gear") {
    var g = it.g, def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
    var equipped = char.equipped[def.slot] === g.uid;
    var slotLab = def.slot === "weapon" ? "武器 · " + WEAPON_TYPES[def.wtype].name
      : MX15_SLOT_NAME[def.slot];
    var stats = [["atk", "攻擊"], ["def", "防禦"], ["hp", "生命"], ["shield", "護體"], ["mp", "內力"], ["mind", "心脈"]]
      .filter(function (kv) { return gearStatValue(g, kv[0]); })
      .map(function (kv) {
        return '<span class="mxBagStat"><span class="k">' + kv[1] + "</span><b>+" +
          Math.round(gearStatValue(g, kv[0])) + "</b></span>";
      });
    if (gearStatValue(g, "speed"))
      stats.push('<span class="mxBagStat"><span class="k">移速</span><b>+' +
        Math.round(gearStatValue(g, "speed") * 100) + "%</b></span>");
    [["crit", "會心"], ["elem", "五行"]].forEach(function (kv) {
      if (gearStatValue(g, kv[0]))
        stats.push('<span class="mxBagStat"><span class="k">' + kv[1] + '</span><b>+' +
          Math.round(gearStatValue(g, kv[0]) * 1000) / 10 + "%</b></span>");
    });
    var filled = (g.sockets || []).filter(Boolean);
    stats.push('<span class="mxBagStat"><span class="k">鑲槽</span><b>' +
      filled.length + "/" + (g.sockets || []).length + "</b></span>");
    var set = setOfDef(g.def);
    var setCount = 0;
    if (set) {
      var st = setStatus(char).filter(function (x) { return x.set.id === set.id; })[0];
      setCount = st ? st.count : 0;
    }
    var cmp = mxCompareHtml(g);
    html += '<div class="mxBagDetailHead"><span class="mxDetailIco" style="background:' + def.color +
      ";border-color:" + q.color + '">' + mxIcon(mxGearIconName(def)) + "</span>" +
      '<div style="min-width:0"><div class="mxBagDetailName" style="color:' + q.color + '">' +
      escapeHtml(gearDisplayName(g)) + (equipped ? " · 已裝備" : "") + "</div>" +
      '<div class="mxBagDetailMeta">' + slotLab + " · " + q.name + "裝 Lv." + (def.lv || 1) + "+" +
      ((g.plus || 0) > 0 ? " · 強化 +" + g.plus : "") +
      (equipped ? " · 先卸下先賣得" : "") + "</div></div></div>" +
      (stats.length ? '<div class="mxBagStats">' + stats.join("") + "</div>" : "") +
      mxKvRows([
        filled.length ? ["鑲石", filled.map(function (sid) {
            return MAT_DEFS[sid].name + " " + STAT_LABELS[MAT_DEFS[sid].stat] +
              statValText(MAT_DEFS[sid].stat, MAT_DEFS[sid].val);
          }).join("、")] : null,
        set ? ["套裝", set.name + " · 著緊 " + setCount + "/5" +
          (set.desc2 ? "<br>" + (set.desc2 + (set.desc3 ? " · " + set.desc3 : "") +
            (set.desc5 ? " · " + set.desc5 : ""))
            .replace(/ 件：/g, "件 ").replace(/、/g, "·") : "（著 2 件／3 件／5 件有加成）")] : null,
        cmp ? ["對比", cmp] : null
      ]) +
      '<div class="mxBagDetailSpacer"></div>' +
      '<div class="mxBagDetailBtns">' +
      (equipped
        ? '<button class="mxBtn primary" type="button" data-unequip="' + g.uid + '">' + mxIcon("swap") + "卸下</button>"
        : '<button class="mxBtn primary" type="button" data-equip="' + g.uid + '"' +
          (char.level < (def.lv || 1) ? " disabled" : "") + ">" + mxIcon("check") + "裝備</button>") +
      '<button class="mxBtn" type="button" data-mxcraftopen="1">' + mxIcon("craft") + "打造</button>" +
      '<button class="mxBtn" type="button" data-sell="' + g.uid + '"' + (equipped ? " disabled" : "") + ">" +
      mxIcon("sell") + (bagSellArmUid === g.uid ? "再撳確認賣" : "賣 " + gearSellValue(g) + " 文") +
      "</button></div>";
  } else if (it.kind === "mat") {
    var m = MAT_DEFS[it.id], n = matCount(it.id);
    html += '<div class="mxBagDetailHead"><span class="mxDetailIco" style="background:' + m.color + '">' +
      mxIcon(mxMatIconName(it.id)) + '</span><div style="min-width:0">' +
      '<div class="mxBagDetailName">' + m.name + " ×" + n + "</div>" +
      '<div class="mxBagDetailMeta">' + m.desc + "</div></div></div>" +
      mxKvRows([
        ["用途", m.kind === "enh" ? "強化裝備（失敗唔碎裝）" : m.kind === "combine" ? "鑲入裝備槽（失敗碎石）" :
          m.kind === "luck" ? "加氣運，提高打造成功率" : "打造材料"],
        ["持有", n + " 粒 · 單價 " + m.sell + " 文 · 總值 " + (n * m.sell) + " 文"]
      ]) +
      '<div class="mxBagDetailSpacer"></div><div class="mxBagDetailBtns">' +
      (it.id === "luck_jade" ? '<button class="mxBtn primary" type="button" data-wash="1">' + mxIcon("luck") + "洗玉加氣運</button>" : "") +
      (m.kind === "enh" || m.kind === "combine" ? '<button class="mxBtn primary" type="button" data-mxcraftopen="1">' + mxIcon("craft") + "去打造</button>" : "") +
      '<button class="mxBtn" type="button" data-sellmat="' + it.id + '">' + mxIcon("sell") + "賣 " + m.sell + " 文</button></div>";
  } else if (it.kind === "potion") {
    var isMp = it.id === "mpPotion", pn = isMp ? char.potionsMp : char.potions;
    html += '<div class="mxBagDetailHead"><span class="mxDetailIco" style="background:' +
      (isMp ? "#31556e" : "#b03a2e") + '">' + mxIcon(isMp ? "drop" : "potion") + '</span>' +
      '<div style="min-width:0"><div class="mxBagDetailName">' + (isMp ? "回氣丹" : "金瘡藥") +
      " ×" + pn + '</div><div class="mxBagDetailMeta">藥品 · 演武場禁用</div></div></div>' +
      mxKvRows([
        ["回復", isMp ? "內力 +" + MP_POTION_RESTORE : "生命 +" + POTION_HEAL],
        ["快捷", isMp ? "技能格四／E" : "技能格三／Q"],
        ["持有", pn + " 支"]
      ]) +
      '<div class="mxBagDetailSpacer"></div><div class="mxBagDetailBtns">' +
      '<button class="mxBtn primary" type="button" data-use="' + it.id + '"' +
      (pn > 0 && zone !== "arena" ? "" : " disabled") + ">" + mxIcon("potion") + "服用</button></div>";
  } else {
    var sdef = skillDef(it.id), sst = skillState(it.id);
    html += '<div class="mxBagDetailHead"><span class="mxDetailIco" style="background:' + sdef.color +
      ';font-family:var(--serif);font-size:calc(var(--u)*24px);font-weight:900">' + sdef.icon + "</span>" +
      '<div style="min-width:0"><div class="mxBagDetailName">《' + escapeHtml(sdef.name) + "》秘籍</div>" +
      '<div class="mxBagDetailMeta">' + escapeHtml(sdef.desc) + "</div></div></div>" +
      mxKvRows([
        ["狀態", sst.layer > 0 ? "已學 " + sst.layer + " 層 · 熟練 " + sst.exp :
          sst.manual ? "已食書 · 0 層，未考演武，放唔出" : "未購買 · " + sdef.price + " 文（Lv." + sdef.lv + "+）"],
        ["下一步", sst.layer > 0 ? "招式頁撳「上格」自訂格位" :
          sst.manual ? "換啱武器去蘭州秦教頭考演武" : "商店買書（" + sdef.price + " 文）食咗再考演武"]
      ]) +
      '<div class="mxBagDetailSpacer"></div><div class="mxBagDetailBtns">' +
      '<button class="mxBtn primary" type="button" data-mxgotab="skills">' + mxIcon("skills") +
      "去招式頁</button></div>";
  }
  return html + "</div>";
};
function mxFixPanelLayout13() {
  var sub = $("panelSubHead"), foot = $("panelFoot"), tc = $("tabContent");
  if (!sub || !foot || !tc) return;
  sub.innerHTML = ""; foot.innerHTML = "";
  sub.classList.add("hidden"); foot.classList.add("hidden");
  tc.classList.remove("mxSplitHost");
  if (panelTab === "settings" || !char) return;
  // 頂欄搬入固定欄（次分類／工具行／角色分類行），唔再 sticky 微滑
  while (tc.firstElementChild &&
      tc.firstElementChild.matches(".mxPageHead,.mxStickyTabs,.mxCharHeadFixed")) {
    var head = tc.firstElementChild;
    head.removeAttribute("style");
    sub.appendChild(head);
  }
  if (sub.children.length) sub.classList.remove("hidden");
  // 隊伍指令搬入固定底欄
  var bar = tc.querySelector(":scope > .mxPartyBar");
  if (bar) { foot.appendChild(bar); foot.classList.remove("hidden"); }
  // 裝備總屬性條搬入固定底欄：舞台＋右欄讓位，一屏完整唔裁半截
  var totals = tc.querySelector(":scope > .mxEqTotals");
  if (totals) { foot.appendChild(totals); foot.classList.remove("hidden"); }
  // 背包：左列表／右詳情各自捲
  var bagWrap = tc.querySelector(":scope > .mxBagGridWrap");
  if (bagWrap && tc.children.length === 1) {
    bagWrap.classList.add("mxSplit");
    tc.classList.add("mxSplitHost");
    var left = bagWrap.children[0];
    left.classList.add("mxBagListCol");
    bagWrap.children[1].classList.add("mxBagDetailCol");
    // 說明摺起移底；少物品時空白填背包總覽
    var note = left.querySelector(":scope > .mxNote");
    var help = null;
    if (note) {
      help = document.createElement("details");
      help.className = "mxBagHelp";
      help.innerHTML = "<summary>▸ 背包說明</summary>";
      note.removeAttribute("style");
      left.insertBefore(help, note);
      help.appendChild(note);
    }
    var cells = left.querySelectorAll(".mxCell:not(.mxCellEmpty)").length;
    if (cells <= 9) {
      var holder = document.createElement("div");
      holder.innerHTML = mxBagOverviewHtml();
      var ov = holder.firstChild;
      if (help) { left.insertBefore(ov, help); ov.appendChild(help); }
      else left.appendChild(ov);
    }
    return;
  }
  // 招式：熟練卡入左欄跟列表捲，右詳情全高各自捲
  var skillWrap = tc.querySelector(":scope > .mxSkillWrap");
  if (skillWrap) {
    var listCol = document.createElement("div");
    listCol.className = "mxSkillListCol";
    while (tc.firstElementChild && tc.firstElementChild !== skillWrap)
      listCol.appendChild(tc.firstElementChild);
    var grid = skillWrap.children[0];
    skillWrap.insertBefore(listCol, grid);
    listCol.appendChild(grid);
    skillWrap.children[1].classList.add("mxSkillDetailCol");
    skillWrap.classList.add("mxSplit");
    tc.classList.add("mxSplitHost");
    return;
  }
  // 其餘頁：內容入 .mxScroll 自己捲，頂欄已固定
  var sc = document.createElement("div");
  sc.className = "mxScroll";
  while (tc.firstChild) sc.appendChild(tc.firstChild);
  tc.appendChild(sc);
}
var mxScrollSave13 = {};
function mxPanelScrollers13() {
  return Array.prototype.slice.call(document.querySelectorAll(
    "#panelBody .mxScroll, #panelBody .mxBagListCol, #panelBody .mxSkillListCol"));
}
var mxOrigRenderPanel13 = renderPanel;
renderPanel = function () {
  var reset = mxScrollReset;
  var save = {};
  mxPanelScrollers13().forEach(function (el) { save[el.className] = el.scrollTop; });
  if (Object.keys(save).length) mxScrollSave13[mxScrollKey || panelTab] = save;
  mxOrigRenderPanel13();
  mxFixPanelLayout13();
  var restore = reset ? null : mxScrollSave13[mxScrollKey || panelTab];
  mxPanelScrollers13().forEach(function (el) {
    el.scrollTop = restore && restore[el.className] ? restore[el.className] : 0;
  });
  requestAnimationFrame(updatePanelScrollHint);
};
updatePanelScrollHint = function () {
  var hint = $("panelScrollHint");
  if (!hint) return;
  var more = panelOpen && mxPanelScrollers13().some(function (el) {
    return el.scrollTop < 48 && el.scrollHeight > el.clientHeight + el.scrollTop + 56;
  });
  hint.classList.toggle("hidden", !more);
};
$("panelBody").addEventListener("scroll", updatePanelScrollHint, true);
// 設定：頭固定喺頂，其餘入 .mxScroll 自己捲（只搬一次，id／事件唔郁）
(function mxSettingsScroll13() {
  var sec = $("settingsSection");
  if (!sec || sec.querySelector(":scope > .mxScroll")) return;
  var sc = document.createElement("div");
  sc.className = "mxScroll";
  Array.prototype.slice.call(sec.childNodes).forEach(function (node) {
    if (node.nodeType === 1 && node.classList.contains("mxSetHead")) return;
    sc.appendChild(node);
  });
  sec.appendChild(sc);
})();
// 打造：篩選行固定、裝備列自己捲；右欄內容捲、掣固定底
// 第十四輪打造大改後 renderCraft 自己起好左右捲動區，呢度唔再搬 DOM，
 // 只保留捲動位置（renderCraft 內部已處理，wrapper 直接轉交）。
var mxOrigRenderCraft13 = renderCraft;
renderCraft = function () { mxOrigRenderCraft13(); };


// ================= 第十五輪：互動體驗（追蹤摺疊／江湖人／送禮提示／平衡表）=================
// 主線追蹤器：可摺疊（撳一下收起做細膠囊，再撳展開），加距離/方向同自動狀態，唔遮畫面
var mxTrackerMini = false;
els.tracker.addEventListener("click", function () {
  mxTrackerMini = !mxTrackerMini;
  sfx("click");
  renderTracker();
});
var mxOrigRenderTracker15 = renderTracker;
renderTracker = function () {
  mxOrigRenderTracker15();
  if (!char || screen !== "game" || els.tracker.classList.contains("hidden")) return;
  var t = questText();
  if (!t) t = craftQuestText();
  if (!t) return;
  var extra = "";
  var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
  if (mark && mark.zone === zone) {
    var dx = mark.x - player.x, dy = mark.y - player.y;
    var dist = Math.round(Math.hypot(dx, dy) / 10);
    if (dist > 8) {
      var dir = (dy < -60 ? "北" : dy > 60 ? "南" : "") + (dx > 60 ? "東" : dx < -60 ? "西" : "");
      extra += " · " + (dir ? dir + "邊" : "") + "約" + dist + "步";
    } else extra += " · 就喺附近";
  } else if (mark && MAP_DEFS[mark.zone]) {
    extra += " · 去" + MAP_DEFS[mark.zone].name;
  }
  if (settings.autoNav || settings.autoBattle) {
    var yielding = (typeof autoMustYield === "function") && autoMustYield();
    extra += " · 自動" + (settings.autoNav && settings.autoBattle ? "導航+戰鬥" : settings.autoNav ? "導航" : "戰鬥") +
      (yielding ? "讓路中（人手/頭目戰）" : "中") + "（推搖桿取消）";
  }
  els.tracker.classList.toggle("mxTrackerMini", mxTrackerMini);
  els.tracker.title = mxTrackerMini ? "撳展開主線追蹤" : "撳收起主線追蹤";
  if (mxTrackerMini) {
    var short = t.split("：")[0] || "主線";
    els.tracker.innerHTML = mxIcon("quest") + "<span>" + escapeHtml(short) + " ▸</span>";
  } else {
    els.tracker.innerHTML = mxIcon("quest") + "<span>" + escapeHtml(t + extra) + "</span>";
  }
};
// 任務完成即時提示下一步
var mxOrigSetStage15 = setStage;
setStage = function (stage) {
  var before = char ? char.quest.stage : 0;
  mxOrigSetStage15(stage);
  if (char && stage > before) {
    var next = questText();
    if (next) pushChat("[任務] 下一步：" + next);
  }
};
// 舊存檔送禮：入遊戲彈飛鴿傳書式提示（只一次）
var mxOrigStartGame15 = startGame;
startGame = function (isNew) {
  mxOrigStartGame15(isNew);
  if (char && char.mx15 && char.mx15.noticePending) {
    var notice = char.mx15.noticePending;
    char.mx15.noticePending = null;
    persist();
    pushChat("[飛鴿傳書] " + notice);
    setTimeout(function () {
      if (screen === "game" && !dlgOpen && !panelOpen) {
        openDialogue("飛鴿傳書", notice, [
          { label: "開角色頁著上", fn: function () { closeDialogue(); setPanel(true, "char"); } },
          { label: "知道啦", ghost: true, fn: closeDialogue }
        ]);
      } else showToast("頭飾/飾物已入背包，開角色頁著上", 4200);
    }, 900);
  }
};
// 試煉塔入場費（銀兩出口，每日首次免費）
var mxOrigStartTower15 = startTower;
startTower = function (floor) {
  if (char && char.level >= 25 && zone !== "arena") {
    var m = m7();
    if (m.tower.feeDate !== todayStr()) {
      if (char.silver < 800) {
        openDialogue("守塔人塔老", "入塔費 800 文（每日首次免費，之後每次 800）。你得 " + char.silver + " 文，儲夠再嚟。",
          [{ label: "知道啦", fn: closeDialogue }]);
        return false;
      }
      char.silver -= 800;
      m.tower.feeDate = todayStr();
      pushChat("[試煉塔] 入塔費 800 文（今日之後再入都係 800，聽日首次免費）。");
      persist(); renderHud();
    }
  }
  return mxOrigStartTower15(floor);
};
// ---- 江湖人互動：切磋／請教／贈禮（唔開紅都得，永不自動選）----
var mxHeroBtn = document.createElement("button");
mxHeroBtn.id = "mxHeroBtn";
mxHeroBtn.type = "button";
mxHeroBtn.className = "hidden";
document.body.appendChild(mxHeroBtn);
var mxNearHero = null, mxSparHero = null;
function mxHeroFavor(name) {
  if (!char.mx15) char.mx15 = {};
  if (!char.mx15.heroFavor) char.mx15.heroFavor = {};
  return char.mx15.heroFavor[name] || 0;
}
function mxEndSpar(won) {
  var hero = mxSparHero;
  mxSparHero = null;
  if (!hero) return;
  hero.aggro = false; hero.spar = false;
  hero.hp = Math.max(hero.hp, hero.maxHp * 0.6);
  if (target === hero) clearTarget();
  autoAtk = false;
  var today = todayStr();
  if (!char.mx15.heroSpar) char.mx15.heroSpar = {};
  var firstToday = char.mx15.heroSpar[hero.name] !== today;
  char.mx15.heroSpar[hero.name] = today;
  if (won) {
    var skill = firstToday ? 10 + Math.round(hero.lv / 2) : 3;
    char.skillPoints += skill;
    char.mx15.heroFavor[hero.name] = mxHeroFavor(hero.name) + 1;
    sfx("level");
    pushChat("[切磋] 你贏咗" + hero.name + "！佢抱拳：「好身手。」技能點 +" + skill + "，好感 +1（唔加惡名）。");
    showToast("切磋勝出！技能點 +" + skill, 3800);
  } else {
    sfx("quest");
    pushChat("[切磋] " + hero.name + "收手：「點到即止，你已經好勁。」切磋唔扣經驗、唔加惡名，休養吓再嚟。");
    showToast("切磋點到即止，冇損失", 3400);
  }
  persist(); renderHud();
}
var mxOrigDamageMonster15 = damageMonster;
damageMonster = function (m, raw, aoe, opts) {
  if (m && m.spar && mxSparHero === m && m.hp < m.maxHp * 0.42) { mxEndSpar(true); return; }
  mxOrigDamageMonster15(m, raw, aoe, opts);
  if (m && m.spar && mxSparHero === m && !m.dead && m.hp < m.maxHp * 0.35) mxEndSpar(true);
};
var mxOrigDamagePlayer15 = damagePlayer;
damagePlayer = function (raw) {
  if (mxSparHero && char && char.hp < derived(char).maxHp * 0.3) {
    char.hp = Math.max(char.hp, derived(char).maxHp * 0.35);
    mxEndSpar(false);
    return;
  }
  mxOrigDamagePlayer15(raw);
};
function mxOpenHeroDialogue(hero) {
  if (!hero || hero.dead) return;
  var favor = mxHeroFavor(hero.name);
  var teachCost = Math.max(100, Math.round((200 + hero.lv * 30) * (1 - Math.min(0.4, favor * 0.05))));
  var taughtToday = char.mx15.heroTeach && char.mx15.heroTeach[hero.name] === todayStr();
  var opts = [
    { label: "切磋（點到即止，唔加惡名）", fn: function () {
        closeDialogue();
        mxSparHero = hero; hero.spar = true; hero.aggro = true;
        hero.hp = Math.max(hero.hp, hero.maxHp * 0.85);
        lockTarget(hero, true);
        pushChat("[切磋] 同" + hero.name + "切磋開始，打到佢剩三成血左右就分勝負。");
        showToast("切磋開始：對" + hero.name, 3200);
      } },
    { label: taughtToday ? "請教（今日已請教過）" : "請教（" + teachCost + " 文，學" + WEAPON_TYPES[hero.weapon].name + "心得）",
      disabled: taughtToday || char.silver < teachCost,
      fn: function () {
        if (char.silver < teachCost) return;
        char.silver -= teachCost;
        if (!char.mx15.heroTeach) char.mx15.heroTeach = {};
        char.mx15.heroTeach[hero.name] = todayStr();
        var skill = 8 + Math.round(hero.lv / 2);
        char.skillPoints += skill;
        gainWeaponProf(hero.weapon, 12);
        char.mx15.heroFavor[hero.name] = favor + 1;
        sfx("quest"); persist(); renderHud(); renderSkills();
        openDialogue(hero.name, "「" + WEAPON_TYPES[hero.weapon].name + "要訣在於出手前先睇對方肩膊。」你聽完若有所悟，技能點 +" +
          skill + "，" + WEAPON_TYPES[hero.weapon].name + "熟練提升，好感 +1。",
          [{ label: "多謝指教", fn: closeDialogue }]);
      } },
    { label: "贈禮（金瘡藥 ×1，好感 +1）", disabled: char.potions <= 0, fn: function () { mxHeroGift(hero, "potion"); } },
    { label: "贈禮（500 文，好感 +1）", disabled: char.silver < 500, fn: function () { mxHeroGift(hero, "silver"); } },
    { label: "告辭", ghost: true, fn: closeDialogue }
  ];
  openDialogue(hero.name + " Lv." + hero.lv,
    "「在下" + hero.name + "，用" + WEAPON_TYPES[hero.weapon].name + "行走江湖。」好感 " + favor +
    "（贈禮／切磋／請教都會加；好感高，請教平啲，仲有回禮）。" +
    (char.pkMode ? "你開緊紅，佢有啲戒備——切磋唔使開紅，唔加惡名。" : "唔開紅都可以切磋請教，唔會加惡名。"),
    opts);
}
function mxHeroGift(hero, kind) {
  if (kind === "potion") { if (char.potions <= 0) return; char.potions--; }
  else { if (char.silver < 500) return; char.silver -= 500; }
  var favor = mxHeroFavor(hero.name) + 1;
  char.mx15.heroFavor[hero.name] = favor;
  sfx("quest");
  var back = "";
  if (favor === 3 || favor === 6 || favor === 10) {
    var slot = favor === 6 ? "trinket" : "head";
    var g = mx15GiveGear(char, mx15GearForLevel(slot, Math.max(5, hero.lv)), 0);
    if (g) back = "佢回禮送咗《" + GEAR_DEFS[g.def].name + "》入你背包！";
    else { addMat("luck_jade", 2); back = "佢回禮送咗洗玉 ×2。"; }
  } else if (Math.random() < 0.3) {
    addMat("enh2", 1); back = "佢回禮送咗中級強化石 ×1。";
  }
  persist(); renderHud(); renderSkills();
  pushChat("[江湖] 送禮俾" + hero.name + "，好感 " + favor + "。" + back);
  openDialogue(hero.name, "「多謝，江湖人最重義氣。」好感而家 " + favor + "。" + back,
    [{ label: "告辭", fn: closeDialogue }]);
}
mxHeroBtn.addEventListener("click", function () {
  if (mxNearHero) mxOpenHeroDialogue(mxNearHero);
});
setInterval(function () {
  var show = null;
  if (char && screen === "game" && !dead && !panelOpen && !dlgOpen && zone !== "arena" && !mxSparHero) {
    var bestD = 150;
    monsters.forEach(function (m) {
      if (!m.hero || m.duelist || m.dead || m.aggro) return;
      var d = Math.hypot(m.x - player.x, m.y - player.y);
      if (d < bestD) { bestD = d; show = m; }
    });
  }
  mxNearHero = show;
  if (show) {
    mxHeroBtn.textContent = "江湖人 · " + show.name + "（切磋／請教／贈禮）";
    mxHeroBtn.classList.remove("hidden");
  } else mxHeroBtn.classList.add("hidden");
}, 300);
// ---- 平衡表（設定頁摺疊，列明本輪改咗邊啲數值）----
(function mxBalanceTable() {
  var sec = $("settingsSection");
  if (!sec || sec.querySelector(".mxBalanceBox")) return;
  var box = document.createElement("details");
  box.className = "mxBalanceBox";
  box.innerHTML = "<summary>本輪平衡調整（頭飾/飾物開放）</summary>" +
    "<table>" +
    "<tr><td>原則</td><td>唔削已有裝備、銀兩、技能點；只調未來產出同消耗出口。</td></tr>" +
    "<tr><td>頭飾/飾物</td><td>五槽全開，Lv.5–57 共十段；頭飾偏護體/內力，飾物偏會心/五行/移速；套裝加 5 件加成。</td></tr>" +
    "<tr><td>怪產出</td><td>Lv.25+ 銀兩 ×0.8、Lv.40+ ×0.65（頭目 ×0.75）；技能點 Lv.25+ ×0.55、Lv.40+ ×0.35（頭目 ×0.5）。</td></tr>" +
    "<tr><td>懸賞</td><td>Lv.20–33 銀 ×0.75／技能 ×0.6；Lv.34+ 銀 ×0.55／技能 ×0.4；交榜有機會跌頭飾/飾物。</td></tr>" +
    "<tr><td>升級</td><td>經驗曲線中期放緩：Lv.20 約 +15%、Lv.40 約 +36%（唔跌級）。</td></tr>" +
    "<tr><td>六武器</td><td>劍攻速間隔 0.86→0.88；槍傷害 ×1.0→1.02；拳 0.68→0.72、傷害 0.82→0.84；弓 1.12→1.08、傷害 0.98→1.02；暗器傷害 0.86→0.84；刀不變。射程不變。</td></tr>" +
    "<tr><td>五行</td><td>相剋 +15%→+18%，被剋 -10%→-12%；目標框會提示邊種屬性剋佢。</td></tr>" +
    "<tr><td>隊友</td><td>攻擊成長略降（每級 4.6→4.2，Lv.40 後額外倍率 3%→2.2%），打頭目加成 1.2→1.1。</td></tr>" +
    "<tr><td>頭目</td><td>Lv.42+ 頭目生命 ×0.9、攻擊 ×1.05（少啲血厚、多啲威脅）。</td></tr>" +
    "<tr><td>比武</td><td>新增三位後期對手（Lv.42/47/52），後期對手生命/攻擊曲線提升。</td></tr>" +
    "<tr><td>試煉塔</td><td>難度曲線重做（高層唔再天文數字血量）；每層銀/技能下調；每日首清 +3000 文、每週 10 層 +18000 文；入塔費 800 文（每日首次免費）。</td></tr>" +
    "<tr><td>幫會/BOSS</td><td>幫會每日 6000→3500 文、技能 150→80，可捐獻；世界 BOSS 首殺 20000→12000 文、技能 400→220。</td></tr>" +
    "<tr><td>打造</td><td>強化成功率後段提升（+9→+10：20%→25%），費用後段增加做銀兩出口；組合 90/75/60→92/78/65。</td></tr>" +
    "<tr><td>閃避</td><td>新增閃避（敏捷+移速，上限 18%；演武/比武/試煉塔唔閃）。</td></tr>" +
    "</table>";
  var sc = sec.querySelector(":scope > .mxScroll");
  (sc || sec).appendChild(box);
})();


// ================= 第十六輪：後期循環／戰鬥手感／江湖生活／隊友深化 =================
// 原則跟上一輪一樣：唔削已有存檔、唔開新世界、介面定版唔郁（只加新分頁同
// 附加條）、手動為主、江湖人永不自動選、分解保護不變。新數據全部放
// char.mx16，舊存檔自動補，唔洗檔。
var mx16HitStop = 0, mx16Shake = 0;
var mx16ComboN = 0, mx16ComboT = 0, mx16ComboMarks = {};
var mx16ComboCharge = 0, mx16Trail = [], mx16TrailAt = 0;
var mx16NextWbEl = null, mx16WbWarned180 = false;
var mx16LifeOpen = false, mx16SpotCd = {}, mx16TickAcc = 0, mx16HealAcc = 0;
var MX16_SET_FX = {
  lanzhou: { color: "#d9a441", pattern: "stripe", name: "俠客雲紋" },
  yumen: { color: "#e8b04a", pattern: "diamond", name: "沙行菱紋" },
  huaqing: { color: "#d98aa8", pattern: "leaf", name: "華清花紋" },
  river: { color: "#5fb0f2", pattern: "wave", name: "黃河浪紋" },
  qin: { color: "#c9a86a", pattern: "diamond", name: "秦陵陶紋" },
  longmen: { color: "#ff7a5a", pattern: "flame", name: "躍鯉焰紋" },
  kaifeng: { color: "#7ac7f2", pattern: "stripe", name: "府衙雲紋" },
  taishan: { color: "#a8d88a", pattern: "leaf", name: "封禪松紋" },
  bohai: { color: "#4ad8c8", pattern: "wave", name: "潮生浪紋" }
};
function mx16() {
  if (!char) return null;
  if (!char.mx16 || typeof char.mx16 !== "object") char.mx16 = {};
  var m = char.mx16;
  if (!m.stats || typeof m.stats !== "object") m.stats = {};
  ["kills", "boss", "fish", "herb", "comboBest", "life"].forEach(function (k) {
    m.stats[k] = Math.max(0, Math.floor(Number(m.stats[k]) || 0));
  });
  if (!m.ach || typeof m.ach !== "object") m.ach = {};
  if (!m.explore || typeof m.explore !== "object") m.explore = {};
  if (!m.comp || typeof m.comp !== "object") m.comp = {};
  if (!m.daily || typeof m.daily !== "object") m.daily = {};
  if (!m.guild || typeof m.guild !== "object") m.guild = {};
  if (typeof m.title !== "string") m.title = null;
  return m;
}
function mx16Daily() {
  var m = mx16(); if (!m) return null;
  if (m.daily.date !== todayStr())
    m.daily = { date: todayStr(), kills: 0, bounty: 0, life: 0, claimed: false };
  return m.daily;
}
function mx16GuildChain() {
  var m = mx16(); if (!m) return null;
  var g = m.guild;
  if (g.date !== todayStr()) {
    g.date = todayStr(); g.kills = 0; g.craft = 0; g.life = 0; g.claimed = {};
  }
  if (!g.claimed || typeof g.claimed !== "object") g.claimed = {};
  g.flagLv = Math.max(1, Math.min(5, Math.floor(Number(g.flagLv) || 1)));
  if (g.shopDate !== todayStr()) { g.shopDate = todayStr(); g.shopBought = {}; }
  if (!g.shopBought || typeof g.shopBought !== "object") g.shopBought = {};
  return g;
}
function mx16Comp(id) {
  var m = mx16(); if (!m) return { favor: 0, gear: 0, mode: "atk" };
  if (!m.comp[id] || typeof m.comp[id] !== "object")
    m.comp[id] = { favor: 0, gear: 0, mode: "atk", giftDate: "", gifts: 0, killCount: 0 };
  var c = m.comp[id];
  c.favor = Math.max(0, Math.min(100, Math.floor(Number(c.favor) || 0)));
  c.gear = Math.max(0, Math.min(3, Math.floor(Number(c.gear) || 0)));
  if (["atk", "def", "spd"].indexOf(c.mode) < 0) c.mode = "atk";
  return c;
}
function mx16CounterEl(el) {
  var keys = ["metal", "wood", "earth", "water", "fire"];
  for (var i = 0; i < keys.length; i++) if (ELEMENTS[keys[i]].beats === el) return keys[i];
  return "metal";
}
// ---- 1. 套裝服裝圖案 + 特效 ----
function mx16WornSetFx() {
  if (!char) return null;
  var best = null;
  setStatus(char).forEach(function (st) {
    if (st.count >= 2 && (!best || st.count > best.count)) best = st;
  });
  if (!best) return null;
  var fx = MX16_SET_FX[best.set.id] || { color: "#d9a441", pattern: "stripe", name: "套裝紋" };
  return { setId: best.set.id, setName: best.set.name, count: best.count,
    color: fx.color, pattern: fx.pattern, name: fx.name };
}
function mx16FigurePattern(fx) {
  var c = fx.color, out = "";
  var op = fx.count >= 5 ? ".95" : fx.count >= 3 ? ".85" : ".6";
  var glow = fx.count >= 3 ? ' style="filter:drop-shadow(0 0 5px ' + c + ')"' : "";
  if (fx.pattern === "wave") {
    [158, 172, 186].forEach(function (y) {
      out += '<path d="M62 ' + y + ' q9 -9 19 0 q9 9 19 0 q9 -9 19 0 q9 9 19 0" fill="none" stroke="' +
        c + '" stroke-width="3.4" opacity="' + op + '"' + glow + "/>";
    });
  } else if (fx.pattern === "flame") {
    [76, 100, 124].forEach(function (x) {
      out += '<path d="M' + (x - 9) + ' 196 q2 -26 9 -38 q7 12 9 38 q-9 -8 -18 0z" fill="' +
        c + '" opacity="' + op + '"' + glow + "/>";
    });
  } else if (fx.pattern === "leaf") {
    [[78, 158], [100, 148], [122, 158], [88, 180], [112, 180]].forEach(function (pt) {
      out += '<ellipse cx="' + pt[0] + '" cy="' + pt[1] + '" rx="9" ry="4.6" transform="rotate(-32 ' +
        pt[0] + " " + pt[1] + ')" fill="' + c + '" opacity="' + op + '"' + glow + "/>";
    });
  } else if (fx.pattern === "diamond") {
    [[100, 150], [76, 170], [124, 170], [100, 188]].forEach(function (pt) {
      out += '<path d="M' + pt[0] + " " + (pt[1] - 10) + " L" + (pt[0] + 8) + " " + pt[1] +
        " L" + pt[0] + " " + (pt[1] + 10) + " L" + (pt[0] - 8) + " " + pt[1] +
        'z" fill="none" stroke="' + c + '" stroke-width="3" opacity="' + op + '"' + glow + "/>";
    });
  } else {
    [152, 168, 184].forEach(function (y) {
      out += '<path d="M60 ' + y + " q20 -12 40 0 q20 12 40 0\" fill=\"none\" stroke=\"" + c +
        '" stroke-width="3.4" opacity="' + op + '"' + glow + "/>";
    });
  }
  if (fx.count >= 5) {
    out += '<ellipse cx="100" cy="138" rx="66" ry="104" fill="none" stroke="' + c +
      '" stroke-width="3" opacity=".75" style="filter:drop-shadow(0 0 9px ' + c + ')"/>' +
      '<ellipse cx="100" cy="138" rx="76" ry="114" fill="none" stroke="' + c +
      '" stroke-width="1.8" opacity=".4"/>';
  }
  return out;
}
var mx16OrigPlayerStyle = m7PlayerStyle;
m7PlayerStyle = function (style) {
  var out = mx16OrigPlayerStyle(style);
  var fx = mx16WornSetFx();
  if (fx) out.setFx = fx;
  return out;
};
var mx16OrigDrawAura = m7DrawAura;
m7DrawAura = function (time) {
  mx16OrigDrawAura(time);
  if (!char || dead) return;
  var fx = mx16WornSetFx();
  // 試煉塔頭目蓄力重擊預警圈
  monsters.forEach(function (m) {
    if (m.mx16Telegraph && !m.dead) {
      var t = m.mx16Telegraph;
      ctx.save();
      ctx.strokeStyle = "rgba(255,90,60,.95)"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(t.x, t.y, t.r, t.r * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(255,90,60,.18)";
      ctx.beginPath(); ctx.ellipse(t.x, t.y, t.r, t.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (m.mx16Shield > 0 && !m.dead) {
      ctx.save();
      ctx.strokeStyle = ELEMENTS[m.mx16ShieldEl] ? ELEMENTS[m.mx16ShieldEl].color : "#7ac7f2";
      ctx.globalAlpha = 0.75; ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(m.x, m.y - 44, 52, 62, 0, time * 2, time * 2 + Math.PI * 1.6);
      ctx.stroke();
      ctx.restore();
    }
  });
  if (!fx || fx.count < 5) { mx16Trail = []; return; }
  // 5 件專屬：移動拖尾 + 護體紋旋轉菱
  if (player.moving && time - mx16TrailAt > 0.045) {
    mx16TrailAt = time;
    mx16Trail.push({ x: player.x, y: player.y - 26, life: 0 });
    while (mx16Trail.length > 14) mx16Trail.shift();
  }
  ctx.save();
  mx16Trail.forEach(function (p) {
    p.life += 0.016;
    var a = Math.max(0, 0.5 - p.life * 0.9);
    if (a <= 0) return;
    ctx.globalAlpha = a; ctx.fillStyle = fx.color;
    ctx.beginPath(); ctx.ellipse(p.x, p.y, 17, 24, 0, 0, Math.PI * 2); ctx.fill();
  });
  mx16Trail = mx16Trail.filter(function (p) { return p.life < 0.6; });
  ctx.globalAlpha = 0.9; ctx.fillStyle = fx.color;
  for (var i = 0; i < 4; i++) {
    var ang = time * 2.4 + i * Math.PI / 2;
    var rx = player.x + Math.cos(ang) * 34, ry = player.y - 34 + Math.sin(ang) * 40;
    ctx.beginPath();
    ctx.moveTo(rx, ry - 6); ctx.lineTo(rx + 4.5, ry); ctx.lineTo(rx, ry + 6);
    ctx.lineTo(rx - 4.5, ry); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
};
var mx16OrigSpawnProjectile = spawnProjectile;
spawnProjectile = function (x, y, targetM, raw, opts) {
  opts = opts || {};
  var fx = mx16WornSetFx();
  if (!opts.hostile && fx && fx.count >= 5) opts = Object.assign({}, opts, { color: fx.color });
  return mx16OrigSpawnProjectile(x, y, targetM, raw, opts);
};
var mx16OrigCastSkill = castSkill;
castSkill = function (sid) {
  var mpBefore = char ? char.mp : 0;
  mx16OrigCastSkill(sid);
  var fx = mx16WornSetFx();
  if (fx && fx.count >= 5 && char && char.mp < mpBefore) {
    // 5 件專屬：技能光色跟套裝
    for (var i = 0; i < 12; i++) {
      var ang = i / 12 * Math.PI * 2;
      particles.push({ x: player.x + Math.cos(ang) * 30, y: player.y - 34 + Math.sin(ang) * 30,
        vx: Math.cos(ang) * 90, vy: Math.sin(ang) * 90 - 30,
        life: 0, max: 0.55, kind: "burst", color: fx.color });
    }
  }
};
// 套裝頁預覽：每張卡加 5 件外觀預覽 + 特效說明
var mx16OrigSetCard = mxSetCard;
mxSetCard = function (st) {
  var html = mx16OrigSetCard(st);
  var fxDef = MX16_SET_FX[st.set.id] || { color: "#d9a441", pattern: "stripe", name: "套裝紋" };
  var robe = ROBES[char.robe], hair = HAIRS[char.hair];
  var wtype = (GEAR_DEFS[st.set.pieces[0]] || {}).wtype || currentWeaponType(char);
  var preview = '<div class="mxSetPreview"><div class="fig">' +
    mxFigure(robe.robe, robe.sash, hair, wtype, fxDef.color, 0,
      { aura: "none", setFx: { count: 5, color: fxDef.color, pattern: fxDef.pattern } }) +
    '</div><div class="tx"><b>' + escapeHtml(st.set.name) + " · 外觀預覽（5 件）· " + fxDef.name + "</b><br>" +
    "2 件：衣身浮現" + fxDef.name + "；3 件：紋樣發光；" +
    "5 件：護體紋環身、移動拖尾、技能光色變套裝色。" +
    (st.count >= 5 ? " <b>而家著緊 5 件，特效生效中。</b>"
      : st.count >= 2 ? " 而家著緊 " + st.count + " 件。"
      : " 著齊 2 件開始有紋樣。") + "</div></div>";
  return html.replace(/<\/div>$/, preview + "</div>");
};

// ---- 3. 戰鬥手感：命中停頓／震屏／連擊／合擊技 ----
function mx16ComboPill() {
  var el = document.getElementById("mxCombo");
  if (!el) {
    el = document.createElement("div");
    el.id = "mxCombo"; el.className = "hidden";
    document.body.appendChild(el);
  }
  if (mx16ComboN >= 3 && !dead) {
    el.textContent = mx16ComboN + " 連擊" +
      (mx16ComboN >= 50 ? " · 勢如破竹" : mx16ComboN >= 25 ? " · 行雲流水" : "");
    el.className = mx16ComboN >= 25 ? "hot" : "";
  } else el.className = "hidden";
}
function mx16ComboHit(m) {
  mx16ComboN++; mx16ComboT = 3;
  mx16ComboCharge = Math.min(100, mx16ComboCharge + 2);
  var m16 = mx16();
  if (m16 && mx16ComboN > m16.stats.comboBest) m16.stats.comboBest = mx16ComboN;
  var marks = [10, 25, 50, 100];
  marks.forEach(function (mark) {
    if (mx16ComboN === mark && !mx16ComboMarks[mark]) {
      mx16ComboMarks[mark] = true;
      if (mark === 10) { char.skillPoints += 5; addFloater(player.x, player.y - 110, "10 連擊 · 技能點 +5", "#f2d16b", 22); }
      if (mark === 25) { var s = 300 + char.level * 10; char.silver += s;
        addFloater(player.x, player.y - 110, "25 連擊 · 銀兩 +" + s + " 文", "#f2d16b", 22); }
      if (mark === 50) { char.skillPoints += 15;
        char.hp = Math.min(derived(char).maxHp, char.hp + derived(char).maxHp * 0.1);
        addFloater(player.x, player.y - 110, "50 連擊 · 技能點 +15 · 回血", "#ffd94a", 24); }
      if (mark === 100) { char.skillPoints += 40; char.silver += 2000;
        addFloater(player.x, player.y - 110, "100 連擊！技能點 +40 · 銀兩 +2000", "#ffd94a", 26);
        pushChat("百連擊達成，江湖傳為佳話。"); }
      renderHud(); mx16CheckAch();
    }
  });
  mx16ComboPill(); mx16ComboBtn();
}
var mx16OrigDamageMonster = damageMonster;
damageMonster = function (m, raw, aoe, opts) {
  var hpBefore = m.hp;
  var out = mx16OrigDamageMonster(m, raw, aoe, opts);
  var dealt = hpBefore - m.hp;
  if (dealt > 0 && char && !m.duelist && zone !== "arena") {
    mx16ComboHit(m);
    if (m.worldBoss && m.maxHp) {
      var m16 = mx16();
      m16.wbContrib = (m16.wbContrib || 0) + dealt;
    }
    if (settings.hitStop && (m.dead || m.boss || dealt > derived(char).atk * 1.5))
      mx16HitStop = Math.max(mx16HitStop, m.dead && m.boss ? 0.09 : 0.045);
    if (settings.screenShake && m.boss) mx16Shake = Math.max(mx16Shake, m.dead ? 9 : 4);
  }
  return out;
};
var mx16OrigDamagePlayer = damagePlayer;
damagePlayer = function (raw) {
  var hpBefore = char ? char.hp : 0;
  var out = mx16OrigDamagePlayer(raw);
  if (char && char.hp < hpBefore) {
    if (settings.screenShake) mx16Shake = Math.max(mx16Shake, 5);
    if (mx16ComboN >= 10) {
      mx16ComboN = Math.floor(mx16ComboN / 2);
      addFloater(player.x, player.y - 96, "連擊被打斷一半", "#9ab8d8", 19);
      mx16ComboPill();
    }
  }
  return out;
};
// Boss 血條階段標記 + 護盾／弱點顯示
var mx16OrigRenderTarget = renderTarget;
renderTarget = function () {
  mx16OrigRenderTarget();
  var track = document.getElementById("targetTrack");
  if (track && !track.querySelector(".mxPhaseTick")) {
    [25, 50, 75].forEach(function (pct) {
      var tick = document.createElement("i");
      tick.className = "mxPhaseTick"; tick.style.left = pct + "%";
      track.appendChild(tick);
    });
  }
  var nameEl = document.getElementById("targetName");
  var t = target && target.hp > 0 ? target : null;
  if (nameEl && t && t.boss) {
    var frac = t.hp / t.maxHp;
    var phase = frac > 0.66 ? "一階段" : frac > 0.33 ? "二階段" : "三階段 · 狂暴";
    var extra = " · " + phase;
    if (t.mx16Shield > 0)
      extra += " · 護盾" + t.mx16Shield + "（用" + ELEMENTS[t.mx16ShieldEl].name + "破）";
    else if (t.mx16VulnUntil && Date.now() < t.mx16VulnUntil) extra += " · 脆弱期 +25%";
    if (t.worldBoss)
      extra += " · 弱點：" + ELEMENTS[mx16CounterEl(t.element)].name;
    nameEl.textContent += extra;
    if (track) track.querySelectorAll(".mxPhaseTick").forEach(function (tick) {
      tick.style.display = "";
    });
  } else if (track) {
    track.querySelectorAll(".mxPhaseTick").forEach(function (tick) {
      tick.style.display = "none";
    });
  }
};
// 合擊技：陣法企啱位充能，手動撳掣，全隊齊打（唔自動選江湖人）
function mx16ComboBtn() {
  var btn = document.getElementById("mxComboBtn");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "mxComboBtn"; btn.type = "button"; btn.className = "hidden";
    btn.addEventListener("click", mx16FireCombo);
    document.body.appendChild(btn);
  }
  var mates = char && char.m6 ? activeParty().length : 0;
  var ready = mx16ComboCharge >= 100;
  var fs = (typeof formationStatus === "function") ? formationStatus() : null;
  var show = char && !dead && zone !== "arena" && mates > 0 &&
    (ready || mx16ComboCharge >= 40);
  btn.classList.toggle("hidden", !show);
  btn.classList.toggle("ready", ready);
  btn.textContent = ready
    ? (fs && fs.active ? "合擊技 · 三人齊心（撳掣放）" : "合擊技已滿 · 隊友企啱陣位先放得")
    : "合擊充能 " + Math.floor(mx16ComboCharge) + "%" +
      (fs && fs.active ? " · 陣法企啱位" : " · 隊友企啱陣位充得快啲");
}
function mx16FireCombo() {
  if (mx16ComboCharge < 100) { showToast("合擊未充滿：打連擊或者企啱陣法位。"); return; }
  var fs = formationStatus();
  // 三人版：至少一位出戰隊友企啱陣眼就放得，兩位企啱威力再加
  if (!fs.active || fs.inPos < 1) {
    showToast("合擊要陣法企啱位：至少一位出戰隊友企啱陣眼。");
    return;
  }
  var t = target && target.hp > 0 && !target.dead ? target : null;
  if (!t || (t.jianghu && !char.pkMode)) {
    showToast("合擊要有鎖定目標（江湖人要開紅先打得）。");
    return;
  }
  mx16ComboCharge = 0;
  var total = derived(char).atk * (fs.inPos >= 2 ? 2.4 : 2.0); // 三人隊補償
  damageMonster(t, total, false, { element: activeElement() });
  activeParty().forEach(function (member) {
    var rt = partyRuntime.members[member.id];
    if (rt && rt.hp > 0 && !t.dead) {
      var def = companionDef(member.id);
      damageMonster(t, companionAtk(member) * 2.6, false,
        { element: def ? def.element : null });
      particles.push({ x: rt.x, y: rt.y - 40, vx: 0, vy: -60, life: 0,
        max: 0.7, kind: "burst", color: "#ffd94a" });
      var c = mx16Comp(member.id);
      c.favor = Math.min(100, c.favor + 1);
    }
  });
  addFloater(t.x, t.y - 150, "合擊技 · 三人齊心！", "#ffd94a", 30);
  pushChat("合擊技放出，三人齊心一擊。出戰隊友好感 +1。");
  if (settings.hitStop) mx16HitStop = 0.1;
  if (settings.screenShake) mx16Shake = 10;
  sfx("skill");
  persist(); mx16ComboBtn();
}
// ---- 5. 隊友深化：好感／被動／裝備配置 ----
var mx16OrigCompanionAtk = companionAtk;
companionAtk = function (member) {
  var base = mx16OrigCompanionAtk(member);
  var c = mx16Comp(member.id);
  var def = companionDef(member.id);
  var mult = 1 + (c.mode === "atk" ? 0.07 * c.gear : c.mode === "spd" ? 0.035 * c.gear : 0.02 * c.gear);
  if (def && def.role === "dmg") mult *= c.favor >= 80 ? 1.16 : c.favor >= 30 ? 1.08 : 1;
  return Math.round(base * mult);
};
var mx16OrigCompanionMaxHp = companionMaxHp;
companionMaxHp = function (member) {
  var base = mx16OrigCompanionMaxHp(member);
  var c = mx16Comp(member.id);
  var def = companionDef(member.id);
  var mult = 1 + (c.mode === "def" ? 0.09 * c.gear : 0.03 * c.gear);
  if (def && (def.role === "tank" || def.role === "heal"))
    mult *= c.favor >= 80 ? 1.2 : c.favor >= 30 ? 1.1 : 1;
  return Math.round(base * mult);
};
function mx16PassiveText(def, c) {
  var role = def.role;
  var p1 = role === "dmg" ? "攻擊 +8%" : role === "tank" ? "生命 +10%" : "生命 +10%";
  var p2 = role === "dmg" ? "攻擊 +16%" : role === "tank" ? "生命 +20%"
    : "生命 +20% · 每 6 秒幫你回 3% 血";
  return "好感 30 被動：" + p1 + (c.favor >= 30 ? "（已解鎖）" : "") +
    "；好感 80：" + p2 + (c.favor >= 80 ? "（已解鎖）" : "");
}
var MX16_GEAR_COST = [
  null,
  { silver: 2000, mats: { iron_scrap: 5 } },
  { silver: 5000, mats: { silk_thread: 3 } },
  { silver: 12000, mats: { jade_shard: 2, herb: 3 } }
];
function mx16PartyExtraHtml() {
  if (mxPartyTab !== "mates" || !char.m6.party.length) return "";
  var html = '<div style="margin-top:calc(var(--u)*10px);font-family:var(--serif);font-weight:900;' +
    'color:#8a5a10;font-size:calc(var(--u)*15px)">隊友好感 · 被動 · 裝備配置</div>';
  char.m6.party.forEach(function (member) {
    var def = companionDef(member.id);
    var c = mx16Comp(member.id);
    if (c.giftDate !== todayStr()) { c.giftDate = todayStr(); c.gifts = 0; }
    var gearNames = ["布衣", "精良裝", "名匠裝", "傳世裝"];
    var modeNames = { atk: "攻", def: "守", spd: "速" };
    html += '<div class="mx16Card" style="margin-top:calc(var(--u)*6px)">' +
      '<div class="t">' + def.name + "（" + (member.active ? "出戰" : "後備") + "）· 好感 " + c.favor + "/100 · " +
      gearNames[c.gear] + "（" + modeNames[c.mode] + "向）</div>" +
      '<div class="d">' + mx16PassiveText(def, c) + "<br>戰鬥同贈禮都加好感；" +
      "裝備配置升級加攻／守，模式隨時轉。</div>" +
      '<div class="mx16TitleRow">' +
      ["atk", "def", "spd"].map(function (mode) {
        return '<button type="button" class="mxChip' + (c.mode === mode ? " on" : "") +
          '" data-mx16compmode="' + member.id + ":" + mode + '">' + modeNames[mode] + "向</button>";
      }).join("");
    if (c.gear < 3) {
      var cost = MX16_GEAR_COST[c.gear + 1];
      var costText = cost.silver + " 文" + Object.keys(cost.mats).map(function (id) {
        return " + " + MAT_DEFS[id].name + "×" + cost.mats[id];
      }).join("");
      html += '<button type="button" class="mxChip" data-mx16compgear="' + member.id +
        '">升級裝備（' + costText + "）</button>";
    }
    html += "</div>" +
      '<div class="mx16TitleRow"><span class="k" style="color:#6f5a3c;font-weight:800">贈禮（今日 ' +
      c.gifts + "/3）</span>" +
      '<button type="button" class="mxChip" data-mx16compgift="' + member.id + ':potion">金瘡藥（好感+3）</button>' +
      '<button type="button" class="mxChip" data-mx16compgift="' + member.id + ':herb">藥草×2（+4）</button>' +
      '<button type="button" class="mxChip" data-mx16compgift="' + member.id + ':fish">河魚×2（+4）</button>' +
      '<button type="button" class="mxChip" data-mx16compgift="' + member.id + ':silver">500 文（+2）</button>' +
      "</div></div>";
  });
  return html;
}
var mx16OrigPartyHtml = mxPartyHtml;
mxPartyHtml = function () {
  return mx16OrigPartyHtml() + mx16PartyExtraHtml();
};

// ---- 2. 後期循環：試煉塔頭目機制 + 三選一 ----
function mx16TowerMech(floor) {
  if (floor % 5 !== 0) return null;
  if (floor >= 20) return { shield: true, summon: true, charge: true, label: "護盾＋召喚＋蓄力重擊" };
  if (floor === 15) return { charge: true, label: "蓄力重擊（紅圈要行開）" };
  if (floor === 10) return { summon: true, label: "殘血召喚小怪" };
  return { shield: true, label: "五行護盾（用剋制屬性破）" };
}
var mx16OrigSpawnTowerFloor = spawnTowerFloor;
spawnTowerFloor = function (floor) {
  mx16OrigSpawnTowerFloor(floor);
  var mech = mx16TowerMech(floor);
  if (!mech) return;
  var boss = monsters.filter(function (m) { return m.tower && m.boss && !m.dead; })[0];
  if (!boss) return;
  boss.mx16Mech = mech;
  boss.mx16Summoned = {};
  boss.mx16ChargeCd = 7;
  if (mech.shield) {
    boss.mx16ShieldEl = mx16CounterEl(boss.element || "earth");
    boss.mx16Shield = 3 + Math.floor(floor / 10);
  }
  pushChat("[試煉塔] 第 " + floor + " 層頭目機制：" + mech.label +
    (mech.shield ? "。護盾要用" + ELEMENTS[boss.mx16ShieldEl].name +
      "屬性招式打先破得（轉五行招／內功）" : "") + "。");
  showToast("頭目層機制：" + mech.label, 4200);
};
towerFloorCleared = function (floor) {
  var m = m7();
  m.tower.clears++;
  m.tower.best = Math.max(m.tower.best, floor);
  var silver = 700 + floor * 380, skill = 24 + floor * 13, exp = 900 + floor * 650;
  var dailyNote = "";
  if (m.tower.dailyDate !== todayStr()) {
    m.tower.dailyDate = todayStr();
    silver += 3000; skill += 70;
    addMat("enh3", 1);
    dailyNote = "每日首清獎：+3000 文、技能點 70、高級強化石 ×1。";
  }
  var weeklyNote = "";
  if (floor >= 10 && m.tower.weeklyStamp !== towerWeekStr()) {
    m.tower.weeklyStamp = towerWeekStr();
    silver += 18000; skill += 350;
    addMat("enh3", 3); addMat("luck_jade", 2);
    weeklyNote = "每週清到 10 層獎：+18000 文、技能點 350、高級強化石 ×3、洗玉 ×2。";
  }
  char.silver += silver; char.skillPoints += skill;
  gainExp(exp);
  sfx("level");
  pushChat("[試煉塔] 清咗第 " + floor + " 層！得到 " + silver + " 文、技能點 " + skill +
    "、經驗 " + exp + "。" + dailyNote + weeklyNote);
  showToast("試煉塔第 " + floor + " 層清咗！", 3800);
  var d = derived(char);
  char.hp = Math.min(d.maxHp, char.hp + d.maxHp * 0.35);
  char.shield = Math.min(d.maxSh, char.shield + d.maxSh * 0.35);
  char.mp = Math.min(d.maxMp, char.mp + d.maxMp * 0.35);
  persist(); renderHud();
  mx16CheckAch();
  if (floor >= 20) {
    pushChat("[試煉塔] 20 層全清！你係試煉塔之巔。");
    showToast("試煉塔 20 層全清！", 5200);
    leaveTower("試煉塔全清，返開封");
    return;
  }
  towerState.floor = floor + 1;
  towerState.cleared++;
  // 層獎勵三選一：揀完先上下一層，唔會俾怪打住揀
  var choices = [
    { label: "銀兩袋（+" + (900 + floor * 220) + " 文）", fn: function () {
        char.silver += 900 + floor * 220; } },
    { label: "技能點（+" + (30 + floor * 8) + "）", fn: function () {
        char.skillPoints += 30 + floor * 8; } },
    { label: "材料包（強化石＋氣運玉）", fn: function () {
        addMat(floor >= 10 ? "enh3" : "enh2", 1); addMat("luck_jade", 1); } },
    { label: "調息回滿（血藍護盾全回）", fn: function () {
        var dd = derived(char);
        char.hp = dd.maxHp; char.mp = dd.maxMp; char.shield = dd.maxSh; } }
  ];
  var start = floor % 4;
  var picks = [choices[start], choices[(start + 1) % 4], choices[(start + 2) % 4]];
  openDialogue("試煉塔 · 第 " + floor + " 層通過",
    "層獎勵三選一，揀完上第 " + (floor + 1) + " 層。最高紀錄 " + m.tower.best + " 層。",
    picks.map(function (pick) {
      return { label: pick.label, fn: function () {
        pick.fn();
        pushChat("[試煉塔] 層獎勵揀咗：" + pick.label + "。");
        persist(); renderHud();
        closeDialogue();
        if (towerState) spawnTowerFloor(towerState.floor);
      } };
    }).concat([{ label: "唔上喇，離開試煉塔", ghost: true, fn: function () {
        closeDialogue(); leaveTower("離開試煉塔");
      } }]));
};
var mx16OrigOpenTowerDialogue = openTowerDialogue;
openTowerDialogue = function () {
  if (char.level < 25) { mx16OrigOpenTowerDialogue(); return; }
  var m = m7();
  var startFloor = Math.max(1, Math.min(20, m.tower.best || 1));
  var opts = [
    { label: "入塔 · 由第 " + startFloor + " 層開始（最佳 " + m.tower.best + " 層）",
      fn: function () { startTower(startFloor); } }
  ];
  if (startFloor > 1)
    opts.push({ label: "由第 1 層開始（刷每日獎）", fn: function () { startTower(1); } });
  opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
  openDialogue("守塔人塔老",
    "試煉塔 20 層，每 5 層頭目有機制：第 5 層五行護盾（要用剋制屬性破）、" +
    "第 10 層殘血召喚、第 15 層蓄力重擊（紅圈行開）、第 20 層三機制齊。" +
    "每層通過有三選一層獎勵。入塔唔准食藥、唔准神技、隊友唔入，倒下唔扣經驗。" +
    "最佳 " + m.tower.best + " 層，清層總數 " + m.tower.clears + "。",
    opts);
};
// ---- 世界 BOSS：定時預告 + 弱點五行 + 貢獻分級 ----
function mx16PickWbEl() {
  var keys = ["metal", "wood", "earth", "water", "fire"];
  mx16NextWbEl = keys[Math.floor(Math.random() * keys.length)];
  mx16WbWarned180 = false;
}
mx16PickWbEl();
var mx16OrigSpawnWorldBoss = spawnWorldBoss;
spawnWorldBoss = function () {
  var ok = mx16OrigSpawnWorldBoss();
  var boss = monsters.filter(function (mm) { return mm.worldBoss && !mm.dead; })[0];
  if (!boss) return ok;
  boss.element = mx16NextWbEl;
  boss.mx16ShieldEl = mx16CounterEl(mx16NextWbEl);
  boss.mx16Shield = 4;
  var m16 = mx16();
  if (m16) m16.wbContrib = 0;
  pushChat("[江湖] BOSS 弱點五行：" + ELEMENTS[boss.mx16ShieldEl].name +
    "——用" + ELEMENTS[boss.mx16ShieldEl].name +
    "屬性招式破佢護盾兼相剋。打得愈多，貢獻獎勵愈高（甲／乙／丙／丁四級）。");
  mx16PickWbEl();
  return ok;
};
// ---- 幫會日常鏈 + 商店 + 旗幟 ----
var MX16_GUILD_STEPS = [
  { id: "kills", name: "幫會巡山", desc: "野外打怪 10 隻", need: 10, key: "kills" },
  { id: "craft", name: "幫會工坊", desc: "打造操作 3 次", need: 3, key: "craft" },
  { id: "life", name: "江湖生活", desc: "釣魚／採藥／地標打卡 2 次", need: 2, key: "life" }
];
var MX16_GUILD_SHOP = [
  { id: "enh2", name: "二級強化石", mat: "enh2", n: 1, cost: 60 },
  { id: "enh3", name: "三級強化石", mat: "enh3", n: 1, cost: 150 },
  { id: "luck", name: "氣運玉", mat: "luck_jade", n: 1, cost: 100 },
  { id: "potion", name: "金瘡藥 ×5", mat: "potion", n: 5, cost: 80 },
  { id: "wash", name: "洗名丹", mat: "wash_name", n: 1, cost: 250 },
  { id: "herbpack", name: "藥草 ×5", mat: "herb", n: 5, cost: 70 }
];
var MX16_FLAG_COST = [null,
  { contrib: 200, silver: 5000 }, { contrib: 450, silver: 12000 },
  { contrib: 800, silver: 25000 }, { contrib: 1300, silver: 50000 }];
function mx16GuildShopCost(item) {
  var g = mx16GuildChain();
  var off = g.flagLv >= 5 ? 0.8 : g.flagLv >= 3 ? 0.9 : 1;
  return Math.round(item.cost * off);
}
function mx16GuildLevelUpCheck(guild) {
  while (guild.level < 5 && guild.exp >= guild.level * 500) {
    guild.level++;
    pushChat("[幫會] 幫會升到 " + guild.level + " 級！全幫加成提升。");
  }
}
function mx16GuildClaimStep(stepId) {
  var guild = m7().guild;
  if (!guild) return;
  var g = mx16GuildChain();
  var step = MX16_GUILD_STEPS.filter(function (s) { return s.id === stepId; })[0];
  if (!step || g.claimed[stepId] || g[step.key] < step.need) {
    showToast("未完成或者已經領咗。", 3000); return;
  }
  g.claimed[stepId] = true;
  var silver = Math.round(800 * (1 + (g.flagLv - 1) * 0.1));
  guild.contrib += 40; guild.exp += 50;
  char.silver += silver;
  pushChat("[幫會] 日常鏈「" + step.name + "」完成：貢獻 +40、銀兩 +" + silver + " 文。");
  if (MX16_GUILD_STEPS.every(function (s) { return g.claimed[s.id]; })) {
    addMat("enh3", 1); addMat("luck_jade", 1); char.silver += 2000;
    pushChat("[幫會] 日常鏈全清獎勵箱：三級強化石 ×1、氣運玉 ×1、銀兩 +2000 文。");
    showToast("幫會日常鏈全清，獎勵箱到手！", 4200);
  }
  mx16GuildLevelUpCheck(guild);
  sfx("coin"); persist(); renderHud(); renderPanel();
}
function mx16GuildBuy(itemId) {
  var guild = m7().guild;
  if (!guild) return;
  var g = mx16GuildChain();
  var item = MX16_GUILD_SHOP.filter(function (s) { return s.id === itemId; })[0];
  if (!item) return;
  var bought = g.shopBought[itemId] || 0;
  if (bought >= 2) { showToast("呢樣今日兌換夠喇（每日 2 次）。", 3000); return; }
  var cost = mx16GuildShopCost(item);
  if (guild.contrib < cost) {
    showToast("貢獻唔夠：要 " + cost + "，你有 " + guild.contrib + "。做幫會日常鏈儲貢獻。", 3600);
    return;
  }
  guild.contrib -= cost;
  g.shopBought[itemId] = bought + 1;
  if (item.mat === "potion") char.potions += item.n;
  else addMat(item.mat, item.n);
  pushChat("[幫會] 商店兌換：" + item.name + "（貢獻 -" + cost + "）。");
  sfx("coin"); persist(); renderHud(); renderPanel();
}
function mx16FlagUpgrade() {
  var guild = m7().guild;
  if (!guild) return;
  var g = mx16GuildChain();
  if (g.flagLv >= 5) { showToast("幫會旗幟已經滿級。", 3000); return; }
  var cost = MX16_FLAG_COST[g.flagLv];
  if (guild.contrib < cost.contrib || char.silver < cost.silver) {
    showToast("升級旗幟要貢獻 " + cost.contrib + " + 銀兩 " + cost.silver + " 文。", 3600);
    return;
  }
  guild.contrib -= cost.contrib;
  char.silver -= cost.silver;
  g.flagLv++;
  pushChat("[幫會] 旗幟升到 " + g.flagLv + " 級！" +
    (g.flagLv === 3 ? "幫會商店 9 折。" : g.flagLv === 5 ? "幫會商店 8 折。" : "日常鏈獎勵提升。"));
  showToast("旗幟 " + g.flagLv + " 級", 3600);
  sfx("level"); persist(); renderHud(); renderPanel();
}
function mx16GuildExtraHtml() {
  var guild = m7().guild;
  if (!guild) return "";
  var g = mx16GuildChain();
  var html = '<div class="mx16Strip"><span class="k">幫會旗幟</span><span class="v">' +
    g.flagLv + " 級</span><span>" +
    (g.flagLv >= 5 ? "商店 8 折 · 日常鏈獎勵 +40%"
      : g.flagLv >= 3 ? "商店 9 折 · 日常鏈獎勵 +" + (g.flagLv - 1) * 10 + "%"
      : "日常鏈獎勵 +" + (g.flagLv - 1) * 10 + "%，3 級商店 9 折、5 級 8 折") +
    "</span>";
  if (g.flagLv < 5) {
    var cost = MX16_FLAG_COST[g.flagLv];
    html += '<button type="button" class="mxChip" data-mx16flagup="1">升級旗幟（貢獻 ' +
      cost.contrib + " + " + cost.silver + " 文）</button>";
  }
  html += "</div>";
  html += '<div style="margin-top:calc(var(--u)*8px);font-weight:900;color:#8a5a10">幫會日常鏈（全清有獎勵箱）</div>' +
    '<div class="mx16Grid" style="margin-top:calc(var(--u)*5px)">';
  MX16_GUILD_STEPS.forEach(function (step) {
    var done = g[step.key] >= step.need;
    var claimed = !!g.claimed[step.id];
    html += '<div class="mx16Card' + (claimed ? " done" : "") + '"><div class="t">' +
      step.name + " " + Math.min(g[step.key], step.need) + "/" + step.need + '</div>' +
      '<div class="d">' + step.desc + "。獎勵：貢獻 +40、銀兩 +" +
      Math.round(800 * (1 + (g.flagLv - 1) * 0.1)) + " 文。</div>" +
      (claimed ? '<div class="d"><b>已領取</b></div>'
        : '<button type="button" class="mxChip" data-mx16guildclaim="' + step.id + '"' +
          (done ? "" : " disabled") + ">領取</button>") + "</div>";
  });
  html += "</div>";
  html += '<div style="margin-top:calc(var(--u)*8px);font-weight:900;color:#8a5a10">幫會商店（貢獻兌換，每樣每日 2 次）</div>' +
    '<div class="mx16TitleRow">';
  MX16_GUILD_SHOP.forEach(function (item) {
    var bought = g.shopBought[item.id] || 0;
    html += '<button type="button" class="mxChip" data-mx16guildshop="' + item.id + '"' +
      (bought >= 2 ? " disabled" : "") + ">" + item.name + " · " +
      mx16GuildShopCost(item) + " 貢獻" + (bought ? "（" + bought + "/2）" : "") + "</button>";
  });
  html += "</div>";
  return html;
}
var mx16OrigGuildPanelHtml = m7GuildPanelHtml;
m7GuildPanelHtml = function () {
  return mx16OrigGuildPanelHtml() + mx16GuildExtraHtml();
};
var mx16OrigOpenGuildDialogue = openGuildDialogue;
openGuildDialogue = function () {
  var guild = m7().guild;
  if (!guild) { mx16OrigOpenGuildDialogue(); return; }
  var g = mx16GuildChain();
  if (guild.taskDate !== todayStr()) {
    guild.taskDate = todayStr(); guild.taskCount = 0; guild.taskClaimed = false;
  }
  var chainText = MX16_GUILD_STEPS.map(function (s) {
    return s.name + " " + Math.min(g[s.key], s.need) + "/" + s.need +
      (g.claimed[s.id] ? "（已領）" : "");
  }).join(" · ");
  openDialogue("幫會 · " + guild.name,
    guild.level + " 級幫會 · 貢獻 " + guild.contrib + " · 旗幟 " + g.flagLv + " 級。\n" +
    "日常鏈：" + chainText + "。\n" +
    "今日野外打怪 " + guild.taskCount + "/10" +
    (guild.taskClaimed ? "（每日獎已領）" : "") + "。",
    [
      { label: "領幫會每日獎勵", disabled: guild.taskCount < 10 || guild.taskClaimed,
        fn: function () { claimGuildTask(); openGuildDialogue(); } },
      { label: "去隊伍頁：日常鏈／商店／旗幟", fn: function () {
          closeDialogue(); setPanel(true, "party"); } },
      { label: "捐獻 5000 文（幫會經驗 +60、貢獻 +25）", disabled: char.silver < 5000,
        fn: function () {
          char.silver -= 5000; guild.exp += 60; guild.contrib += 25;
          mx16GuildLevelUpCheck(guild);
          pushChat("[幫會] 捐獻成功，幫會經驗 +60、貢獻 +25。");
          persist(); renderHud(); openGuildDialogue();
        } },
      { label: "離開", ghost: true, fn: closeDialogue }
    ]);
};
// ---- 每日任務鏈 + 獎勵箱 ----
function mx16DailySteps() {
  var d = mx16Daily();
  var craft = ensureDailyCraft().count;
  return [
    { name: "打造 3 次", cur: craft, need: 3 },
    { name: "野外打怪 15 隻", cur: d.kills, need: 15 },
    { name: "交懸賞 1 次", cur: d.bounty, need: 1 },
    { name: "江湖生活 1 次（釣魚／採藥／打卡）", cur: d.life, need: 1 }
  ];
}
function mx16DailyReady() {
  var d = mx16Daily();
  return d && !d.claimed && mx16DailySteps().every(function (s) { return s.cur >= s.need; });
}
function mx16ClaimDailyBox() {
  var d = mx16Daily();
  if (!mx16DailyReady()) { showToast("每日任務鏈未完成晒。", 3000); return; }
  d.claimed = true;
  var silver = 1500 + char.level * 60;
  var skill = 40 + char.level;
  char.silver += silver; char.skillPoints += skill;
  addMat("enh2", 2); addMat("luck_jade", 1); char.potions += 2;
  pushChat("[每日] 任務鏈獎勵箱：銀兩 +" + silver + " 文、技能點 +" + skill +
    "、二級強化石 ×2、氣運玉 ×1、金瘡藥 ×2。");
  showToast("每日獎勵箱到手！", 4200);
  sfx("coin"); persist(); renderHud(); renderPanel();
}
var mx16OrigQuestHtml = mxQuestHtml;
mxQuestHtml = function () {
  var html = mx16OrigQuestHtml();
  if (mxQuestTab !== "daily") return html;
  var d = mx16Daily();
  var steps = mx16DailySteps();
  var extra = '<div class="mx16Strip"><span class="k">每日任務鏈</span>' +
    steps.map(function (s) {
      return "<span>" + (s.cur >= s.need ? "✓ " : "") + s.name + " " +
        Math.min(s.cur, s.need) + "/" + s.need + "</span>";
    }).join("") +
    (d.claimed ? '<span class="v">獎勵箱已領</span>'
      : '<button type="button" class="mxChip" data-mx16dailybox="1"' +
        (mx16DailyReady() ? "" : " disabled") + ">領獎勵箱</button>") +
    "</div>";
  var marker = '<div class="mxBountyGrid">';
  return html.indexOf(marker) >= 0 ? html.replace(marker, extra + marker) : html + extra;
};

// ---- 4. 江湖生活：成就／稱號 ----
function mx16ExploreCount() {
  var m = mx16(); if (!m) return 0;
  var n = 0;
  Object.keys(m.explore).forEach(function (z) {
    if (Array.isArray(m.explore[z])) n += m.explore[z].length;
  });
  return n;
}
var MX16_ACH = [
  { id: "kill1", name: "初入江湖", title: "江湖新秀", need: 100, unit: "打怪",
    get: function () { return mx16().stats.kills; } },
  { id: "kill2", name: "百戰之身", title: "百戰俠客", need: 500, unit: "打怪",
    get: function () { return mx16().stats.kills; } },
  { id: "kill3", name: "千人斬", title: "千人斬", need: 2000, unit: "打怪",
    get: function () { return mx16().stats.kills; } },
  { id: "boss1", name: "頭目剋星", title: "頭目剋星", need: 5, unit: "打頭目",
    get: function () { return mx16().stats.boss; } },
  { id: "boss2", name: "江湖鎮壓者", title: "江湖鎮壓者", need: 20, unit: "打頭目",
    get: function () { return mx16().stats.boss; } },
  { id: "craft1", name: "匠心初成", title: "小匠人", need: 30, unit: "打造操作",
    get: function () { var c = char.craft;
      return c.enhanceTry + c.combineTry + c.decompTotal; } },
  { id: "craft2", name: "一代宗匠", title: "一代宗匠", need: 120, unit: "打造操作",
    get: function () { var c = char.craft;
      return c.enhanceTry + c.combineTry + c.decompTotal; } },
  { id: "plus7", name: "神兵初現", title: "持兵者", need: 7, unit: "最高強化",
    get: function () { return char.craft.maxPlusEver; } },
  { id: "plus10", name: "十全神兵", title: "十全神兵主", need: 10, unit: "最高強化",
    get: function () { return char.craft.maxPlusEver; } },
  { id: "duel1", name: "演武常勝", title: "演武好手", need: 5, unit: "比武勝場",
    get: function () { return m6().duel.wins; } },
  { id: "duel2", name: "演武宗師", title: "演武宗師", need: 15, unit: "比武勝場",
    get: function () { return m6().duel.wins; } },
  { id: "tower10", name: "登塔十層", title: "登塔者", need: 10, unit: "試煉塔最佳",
    get: function () { return m7().tower.best; } },
  { id: "tower20", name: "試煉塔之巔", title: "試煉塔之巔", need: 20, unit: "試煉塔最佳",
    get: function () { return m7().tower.best; } },
  { id: "explore1", name: "走遍江湖", title: "江湖遊俠", need: 12, unit: "地標打卡",
    get: mx16ExploreCount },
  { id: "explore2", name: "山河盡覽", title: "山河盡覽", need: 36, unit: "地標打卡",
    get: mx16ExploreCount },
  { id: "life1", name: "漁樵耕讀", title: "漁樵隱士", need: 10, unit: "釣魚採藥",
    get: function () { var s = mx16().stats; return s.fish + s.herb; } },
  { id: "life2", name: "江湖百事通", title: "江湖百事通", need: 40, unit: "釣魚採藥",
    get: function () { var s = mx16().stats; return s.fish + s.herb; } },
  { id: "combo25", name: "行雲流水", title: "行雲流水", need: 25, unit: "最高連擊",
    get: function () { return mx16().stats.comboBest; } },
  { id: "combo50", name: "勢如破竹", title: "勢如破竹", need: 50, unit: "最高連擊",
    get: function () { return mx16().stats.comboBest; } },
  { id: "set5", name: "套裝加身", title: "套裝傳人", need: 5, unit: "著齊套裝件數",
    get: function () { var fx = mx16WornSetFx(); return fx ? fx.count : 0; } },
  { id: "favor", name: "肝膽相照", title: "肝膽相照", need: 50, unit: "隊友好感",
    get: function () {
      var m = mx16(), best = 0;
      Object.keys(m.comp).forEach(function (id) {
        best = Math.max(best, m.comp[id].favor || 0);
      });
      return best;
    } },
  { id: "lv60", name: "登峰造極", title: "登峰造極", need: 60, unit: "等級",
    get: function () { return char.level; } }
];
var mx16AchSilent = false;