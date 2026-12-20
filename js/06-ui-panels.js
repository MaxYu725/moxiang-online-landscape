/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */

var mxGuideOrigCancelAuto = cancelAuto;
cancelAuto = function (reason) {
  mxGuideNavTarget = null;
  mxGuideOrigCancelAuto(reason);
};
var mxGuideOrigAutoTick = autoTick;
autoTick = function (dt) {
  if (mxGuideNavTarget && char) {
    if (dead || zone === "arena") { mxGuideNavTarget = null; }
    else if (zone === mxGuideNavTarget.zone &&
        Math.hypot(mxGuideNavTarget.x - player.x, mxGuideNavTarget.y - player.y) < 90) {
      var name = mxGuideNavTarget.name;
      mxGuideNavTarget = null;
      settings.autoNav = false;
      applySettings(); persist();
      showToast("到咗「" + name + "」附近，撳佢對話啦", 3600);
      pushChat("[獲取指導] 到達「" + name + "」。");
      hudCache = ""; renderHud(); renderTracker();
      return;
    }
  }
  mxGuideOrigAutoTick(dt);
};

// ---- 注入各頁：背包詳情（裝備／材料／藥品／秘籍）----
var mxGuideOrigBagDetail = mxBagDetail;
mxBagDetail = function (it) {
  var html = mxGuideOrigBagDetail(it);
  if (!it || !char) return html;
  var block = "";
  if (it.kind === "gear") block = mxGuideGearBlock(it.g.def, true);
  else if (it.kind === "mat") block = mxGuideMatBlock(it.id, true);
  else if (it.kind === "potion") block = mxGuideMatBlock(it.id, true);
  else if (it.kind === "manual" && skillDef(it.id)) block = mxGuideSkillBlock(skillDef(it.id), true);
  if (!block) return html;
  var spacer = '<div class="mxBagDetailSpacer"></div>';
  return html.indexOf(spacer) >= 0 ? html.replace(spacer, block + spacer)
    : html.replace(/<\/div>$/, block + "</div>");
};
// ---- 角色裝備詳情（未裝備就俾合等級建議件來源）----
var mxGuideOrigEqDetail = mxEqDetailHtml;
mxEqDetailHtml = function (slot, slotLab, cur) {
  var html = mxGuideOrigEqDetail(slot, slotLab, cur);
  if (!char) return html;
  var block;
  if (cur) block = mxGuideGearBlock(cur.def, true);
  else {
    var best = typeof mx15GearForLevel === "function" ? mx15GearForLevel(slot, Math.max(5, char.level)) : null;
    block = best ? mxGuideBlock("獲取途徑 · " + slotLab + "未裝備",
      [mxGuideRow("eye", "#8a5a34", "建議入手：" + GEAR_DEFS[best].name,
        "合你而家 Lv." + char.level + " 嘅" + slotLab + "。", null)].concat(mxGuideGearRows(best)), "", true)
      : "";
  }
  return block ? html.replace(/<\/div>$/, block + "</div>") : html;
};
// ---- 套裝卡：未齊件逐件講點集齊 ----
var mxGuideOrigSetCard = mxSetCard;
mxSetCard = function (st) {
  var html = mxGuideOrigSetCard(st);
  if (!char || !st || !st.set) return html;
  var missing = st.set.pieces.filter(function (pid) { return !mxGuideOwnedGear(pid); });
  var block;
  if (!missing.length) {
    block = mxGuideBlock("集齊指導 · " + st.set.name,
      [mxGuideRow("check", "#3f7a34", "五件集齊", "著齊 5 件有齊 2／3／5 件加成同套裝外觀。", null)], "", true);
  } else {
    block = mxGuideBlock("集齊指導 · 仲差 " + missing.length + " 件",
      missing.map(function (pid) {
        var s = mxGuideGearShort(pid);
        return mxGuideRow("gem", GEAR_DEFS[pid].color, GEAR_DEFS[pid].name + "（未有）",
          s.text + " · Lv." + (GEAR_DEFS[pid].lv || 1) + "+", s.btn);
      }), "買到／跌到入背包，返角色頁著上先計套裝件數。", true);
  }
  return html.replace(/<\/div>$/, block + "</div>");
};
// ---- 招式卡 ----
// fx3-134：未學卡唔再喺卡底顯示「下一步」點學段，只出招名、
// 灰化圖同未買/未考狀態；點選後左邊詳情先顯示點學提示＋來源入口
// （mxSkillsHtml wrapper 嘅 mxGuideSkillBlock 照舊填入詳情 slot）。
// ---- 招式頁：揀中招完整點學；被動／真招輕功神技指導 ----
var mxGuideOrigSkillsHtml = mxSkillsHtml;
// fx3-132：來源 pill 填入詳情文字欄 slot，唔再 append 喺頁尾浮右下
function mxSkillSrcFill(html, block) {
  if (html.indexOf("mxSkillSrcSlot") < 0) return html + block;
  return html.replace('<span class="mxSkillSrcSlot"></span>', block);
}
mxSkillsHtml = function () {
  var html = mxGuideOrigSkillsHtml();
  if (!char) return html;
  // fx3-135：已學詳情完全唔出來源/點學；未學只留一段金字連結
  // （同「技能格點分頁／點學新招？」同風格），撳開先睇指導詳情
  if (mxSkillCat === "passive") {
    var pSel2 = PASSIVE_DEFS.filter(function (d) { return d.id === mxPassiveSel; })[0];
    if (pSel2 && (char.passives[pSel2.id] || 0) > 0) return html;
    return mxSkillSrcFill(html, mxGuideBlock("點學 · 被動", [
      mxGuideRow("exp", "#d9822b", "技能點升階",
        "被動唔使買書、唔使考演武，撳升階即時生效。技能點嚟自主線、懸賞、打怪、試煉塔同江湖 BOSS。",
        { kind: "tab", tab: "quest", sub: "bounty" })
    ], "", true, "▸ 點學 · 被動？"));
  }
  if (mxSkillCat === "true") {
    var m7t = m7(), tKey = mxTrueSel || "";
    var tLearned = tKey.indexOf("true-") === 0 ? !!m7t.trueSkills[tKey.slice(5)]
      : tKey.indexOf("light-") === 0 ? m7t.lightTier >= Number(tKey.slice(6))
      : tKey === "light-toggle" ? m7t.lightTier > 0
      : tKey === "wuhe" ? skillState("wuhe").layer > 0 : false;
    if (tLearned) return html;
    var fac = typeof factionDef === "function" ? factionDef() : null;
    var rows = [
      mxGuideRow("bolt", "#7a2e22", "真招點學",
        "Lv.30 + 第六章去到少林開放：先學識第五招，少林方丈送而家把武器真傳殘頁，" +
        "其他武器 12000 文買殘頁，再去蘭州秦教頭考真招 5000 文。",
        mxGuideNavBtn("city", mxGuideNpc("city", "yanwu"))),
      mxGuideRow("speed", "#2e7d74", "輕功《神行百變》點學",
        LIGHTNESS_TIERS.map(function (t) {
          return "第" + t.tier + "級 Lv." + t.lv + "、" + t.cost + " 技能點、跑速 +" +
            Math.round(t.speed * 100) + "%";
        }).join("；") + "。喺呢頁直接學，唔使買書。", null),
      mxGuideRow("orb", "#c9a441", "神技點嚟",
        fac ? "你揀咗" + fac.name + "，神技《" + fac.godName + "》：" + fac.godText + "。不可逆，冇得改。"
          : "第六章 Lv.40 去開封化境台搵天機子行儀式，揀化境《天光普照》或極魔《魔焰噬天》，不可逆。",
        fac ? null : { kind: "map", zone: "kaifeng" })
    ];
    return mxSkillSrcFill(html, mxGuideBlock("點學 · 真招／輕功／神技", rows, "", true,
      "▸ 點學 · 真招／輕功？"));
  }
  var grp = mxSkillCat === "internal" ? "internal" : mxSkillGrp;
  var groupSkills = SKILL_DEFS.filter(function (d) { return d.weapon === grp; });
  var sel = skillDef(mxSkillSel);
  if (!sel || sel.weapon !== grp) sel = groupSkills[0] || null;
  if (!sel || skillState(sel.id).layer > 0) return html;
  return mxSkillSrcFill(html, mxGuideSkillBlock(sel, false, "▸ 點學《" + sel.name + "》？"));
};

// ---- 任務頁＋懸賞卡：接任務指導 ----
var mxGuideOrigQuestHtml = mxQuestHtml;
mxQuestHtml = function () {
  var html = mxGuideOrigQuestHtml();
  if (!char) return html;
  var block = mxQuestTab === "bounty" ? mxGuideBlock("接懸賞指導", mxGuideBountyRows(), "", true)
    : mxQuestTab === "daily" ? mxGuideBlock("每日任務指導", mxGuideDailyRows(), "", true)
    : mxQuestTab === "exam" ? mxGuideBlock("演武指導", mxGuideExamRows(), "", true)
    : mxGuideBlock("接任務指導", mxGuideQuestRows(),
        "主線跟追蹤做就得；懸賞、每日、演武喺上面分頁睇接法同獎勵。", true);
  return html + block;
};
var mxGuideOrigBountyCard = mxBountyCard;
mxBountyCard = function (b) {
  var html = mxGuideOrigBountyCard(b);
  if (!char || !b) return html;
  var z = typeof mxBountyZone === "function" ? mxBountyZone(b) : (b.zone || "wild");
  var boardZone = mxGuideNpc(z, "bounty") ? z : "city";
  var board = mxGuideNpc(boardZone, "bounty");
  var active = char.bounty.activeId === b.id;
  var line = '<div class="mxGuideLine">' + mxIcon("eye") + "<span>" +
    escapeHtml(active
      ? (char.bounty.progress >= b.need ? "已打夠：返任何懸賞榜交榜領獎。" :
          "進行中：去" + mxGuideZoneName(z) + "打目標，打夠返懸賞榜交。")
      : "接榜：去" + mxGuideZoneName(boardZone) + "懸賞榜接呢張（" + b.lv + "）") +
    "</span>" + mxGuideBtn(active && char.bounty.progress < b.need
      ? { kind: "map", zone: z }
      : mxGuideNavBtn(boardZone, board, "前往接榜")) + "</div>";
  return html.replace(/<\/div>$/, line + "</div>");
};
// ---- 背包圖鑑：全部裝備擁有／未擁有＋來源（摺疊，唔阻日常操作）----
var mxGuideOrigBagHtml = mxBagHtml;
mxBagHtml = function () {
  var html = mxGuideOrigBagHtml();
  if (!char) return html;
  var slots = [["weapon", "武器"], ["armor", "衣甲"], ["shoes", "鞋"], ["head", "頭飾"], ["trinket", "飾物"]];
  var total = 0, owned = 0;
  var groups = slots.map(function (sl) {
    var ids = Object.keys(GEAR_DEFS).filter(function (id) { return GEAR_DEFS[id].slot === sl[0]; })
      .sort(function (a, b) { return (GEAR_DEFS[a].lv || 1) - (GEAR_DEFS[b].lv || 1); });
    var own = ids.filter(mxGuideOwnedGear).length;
    total += ids.length; owned += own;
    var rows = ids.map(function (id) {
      var has = mxGuideOwnedGear(id), s = mxGuideGearShort(id);
      return '<div class="mxGuideRow"><span class="mxGuideIco" style="background:' +
        GEAR_DEFS[id].color + '">' + gearIconHtml(gearDefId(GEAR_DEFS[id]), GEAR_DEFS[id]) +
        '</span><div class="mxGuideMain"><div class="mxGuideName' + (has ? "" : " miss") + '">' +
        escapeHtml(GEAR_DEFS[id].name) + (has ? " ✓ 有" : " 未有") + " · Lv." + (GEAR_DEFS[id].lv || 1) +
        '</div><div class="mxGuideDet">' + escapeHtml(s.text) + "</div></div>" +
        mxGuideBtn(s.btn) + "</div>";
    }).join("");
    return "<details><summary>" + sl[1] + "圖鑑 · 收集 " + own + "/" + ids.length +
      "</summary>" + rows + "</details>";
  }).join("");
  return html + mxSrcButton("裝備圖鑑（收集 " + owned + "/" + total + "）",
    '<div class="mxGuide mxGuideCodex"><div class="mxGuideT">' + mxIcon("eye") +
    "裝備圖鑑 · 獲取指導（收集 " + owned + "/" + total + "）</div>" +
    '<div class="mxGuideNote">未有嘅件寫明去邊買／邊隻怪跌；安全區商店撳「前往」自動行去，野外怪撳「睇地圖」自己揀路，唔自動送死。</div>' +
    groups + "</div>");
};
// ---- 江湖志（收藏）：成就／地標未達成指導 ----
var mxGuideOrigLifeHtml = mx16LifeHtml;
mx16LifeHtml = function () {
  var html = mxGuideOrigLifeHtml();
  if (!char) return html;
  var m = mx16(), rows = [];
  if (typeof MX16_ACH !== "undefined") {
    var todo = MX16_ACH.filter(function (a) { return !m.ach[a.id]; }).slice(0, 6);
    todo.forEach(function (a) {
      var cur = 0;
      try { cur = a.get(); } catch (e) {}
      rows.push(mxGuideRow("sun", "#c9930a", "成就「" + a.name + "」未達成",
        a.unit + " " + Math.min(cur, a.need) + "/" + a.need + "，做到解鎖稱號「" + a.title + "」。",
        a.id.indexOf("tower") === 0 ? { kind: "tab", tab: "quest", sub: "daily" }
          : a.id.indexOf("set") === 0 ? { kind: "tab", tab: "char" }
          : a.id.indexOf("explore") === 0 || a.id.indexOf("life") === 0 ? { kind: "tab", tab: "map" }
          : null));
    });
  }
  if (typeof MX16_LANDMARKS !== "undefined") {
    ROUTE_ZONES.forEach(function (z) {
      var marks = MX16_LANDMARKS[z] || [], got = (m.explore && m.explore[z]) || [];
      var miss = marks.filter(function (mark, idx) { return got.indexOf(idx) < 0; });
      if (miss.length)
        rows.push(mxGuideRow("map", "#31556e", mxGuideZoneName(z) + "地標未打卡 " + miss.length + "/3",
          miss.map(function (mark) { return mark[0]; }).join("、") + "，行近自動打卡，另有銀兩獎。",
          { kind: "map", zone: z }));
    });
  }
  return rows.length ? html + mxGuideBlock("收藏指導 · 未達成點做", rows, "", true) : html;
};
// ---- 追蹤膠囊：加「前往」掣 ----
var mxGuideOrigRenderTracker = renderTracker;
renderTracker = function () {
  mxGuideOrigRenderTracker();
  if (!char || screen !== "game" || els.tracker.classList.contains("hidden")) return;
  if (els.tracker.classList.contains("mxTrackerMini")) return;
  if (els.tracker.querySelector("[data-mxguide-track]")) return;
  var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
  if (!mark) return;
  var b = document.createElement("button");
  b.type = "button";
  b.className = "mxGuideTrackBtn";
  b.setAttribute("data-mxguide-track", "1");
  b.textContent = mxGuideNavTarget ? "前往「" + mxGuideNavTarget.name + "」中" : "前往";
  els.tracker.appendChild(b);
};

// ---- 打造頁：揀中裝備來源＋今個分頁要用嘅材料來源 ----
var mxGuideOrigRenderCraft = renderCraft;
renderCraft = function () {
  mxGuideOrigRenderCraft();
  if (!char) return;
  var host = document.querySelector("#craftRight .mxCraftRightScroll") || $("craftRight");
  if (!host || host.querySelector(".mxGuide,.mxSrcBtn")) return;
  var g = typeof craftGear === "function" ? craftGear() : null;
  var rows = [];
  if (g) rows = rows.concat(mxGuideGearRows(g.def));
  var matIds = craftTab === "enhance"
    ? [enhStoneFor(g ? (g.plus || 0) : 0), "jade_shard", "luck_jade"]
    : craftTab === "combine"
      ? [(typeof craftStoneId !== "undefined" && craftStoneId) || "st_atk", "luck_jade"]
      : ["iron_scrap", "silk_thread", "jade_shard"];
  matIds.forEach(function (id) {
    if (!MAT_DEFS[id]) return;
    var src = mxGuideMatRows(id);
    rows.push('<div class="mxGuideName" style="padding:6px 2px 0">' +
      escapeHtml((craftTab === "decompose" ? "分解產出 · " : "材料 · ") +
        MAT_DEFS[id].name + "（有 " + matCount(id) + "）") + "</div>" +
      (src.length ? src[0] : mxGuideRow("gem", MAT_DEFS[id].color, "暫無固定來源",
        "活動／限定或者待開放，唔好白行。", null)));
  });
  var div = document.createElement("div");
  div.innerHTML = mxGuideBlock("獲取指導" + (g ? " · " + GEAR_DEFS[g.def].name : ""), rows,
    "打造係強化／鑲石／分解，裝備本身靠商店買同打怪跌，冇配方。", true);
  host.appendChild(div.firstChild);
};
// ---- 商店／鐵匠／懸賞榜對話：加「獲取指導」選項 ----
function mxGuideDialogue(name, backArgs) {
  mxGuideDlgGuard = true;
  var shop = mxGuideShops().filter(function (s) { return s.zone === zone; })[0];
  var gearNames = shop ? (shop.shop.gear || []).map(function (id) {
    return GEAR_DEFS[id] ? GEAR_DEFS[id].name : id;
  }) : [];
  var manualNames = shop ? (shop.shop.manuals || []).map(function (id) {
    var d = skillDef(id); return d ? "《" + d.name + "》" : id;
  }) : [];
  var text = "呢度係" + mxGuideZoneName(zone) + "「" + name + "」。" +
    (gearNames.length ? "本店裝備：" + gearNames.join("、") + "。" : "") +
    (manualNames.length ? "本店秘籍：" + manualNames.join("、") + "。" : "") +
    "買唔到嘅唔使估：裝備打怪／頭目會跌，頭飾飾物交懸賞有機會送；" +
    "石同材料商店、鐵匠、打怪、懸賞、每日獎勵都有；秘籍食咗要去蘭州秦教頭考演武。" +
    "每件物品喺背包撳開都有「來源」掣，撳開彈窗睇獲取途徑，安全區商店可以撳「前往」自動行去，野外怪只睇地圖唔送死。";
  openDialogue("獲取指導", text, [
    { label: "去背包睇每件來源", fn: function () { closeDialogue(); setPanel(true, "bag"); renderPanel(); } },
    { label: "去任務頁睇接法", fn: function () { closeDialogue(); mxQuestTab = "bounty"; setPanel(true, "quest"); renderPanel(); } },
    { label: "去地圖睇邊度有怪", fn: function () { closeDialogue(); mxMapSel = zone; setPanel(true, "map"); renderPanel(); } },
    { label: "返去", ghost: true, fn: function () {
        if (backArgs) openDialogue(backArgs[0], backArgs[1], backArgs[2]);
        else closeDialogue();
      } }
  ]);
  mxGuideDlgGuard = false;
}
var mxGuideOrigOpenDialogue = openDialogue;
openDialogue = function (name, text, options) {
  var opts = options;
  if (!mxGuideDlgGuard && char && Array.isArray(options) && options.length > 3) {
    var labels = options.map(function (o) { return o.label || ""; }).join(" ");
    var isShop = /買|金瘡藥|賣走|買石頭/.test(labels);
    var isBoard = name === "懸賞榜";
    var isSmith = /打造|買石頭|每日打造/.test(labels);
    if ((isShop || isBoard || isSmith) && !/獲取指導/.test(labels)) {
      var back = [name, text, options];
      opts = options.slice();
      var leaveIdx = opts.length - 1;
      var guideOpt = { label: isBoard ? "獲取指導：點接榜／獎勵" : "獲取指導：買唔到去邊搵",
        fn: function () { mxGuideDialogue(name, back); } };
      if (leaveIdx > 0 && /離開|告辭/.test(opts[leaveIdx].label || "")) opts.splice(leaveIdx, 0, guideOpt);
      else opts.push(guideOpt);
    }
  }
  mxGuideOrigOpenDialogue(name, text, opts);
};
// 驗證用（唔影響玩法）：抽查來源生成
window.__mxGuide = {
  gear: function (id) { return mxGuideGearRows(id).length; },
  mat: function (id) { return mxGuideMatRows(id).length; },
  skill: function (id) { var d = skillDef(id); return d ? mxGuideSkillNext(d) : null; },
  drops: function () { return Object.keys(mxGuideDropTable()).length; },
  nav: function () { return mxGuideNavTarget; },
  srcCount: function () { return Object.keys(mxSrcRegistry).length; },
  srcOpen: function () {
    var el = document.getElementById("mxSrcModal");
    return !!(el && !el.classList.contains("hidden"));
  }
};
window.__mxParty3 = {
  active: function () { return activeParty().map(function (m) { return m.id; }); },
  bench: function () { return benchParty().map(function (m) { return m.id; }); },
  formation: function () { return formationStatus(); },
  slots: function () { return formationSlots().length; },
  formEnergy: function () { return mxForm.energy; },
  formPhase: function () { return mxForm.phase; }
};


// ================= 第十八輪：新支線鏈 + 江湖人故事（batch3b-8，唔開 M8）=================
// 8 條支線分佈蘭州／玉門／鄭州／開封／南戴河／少林／泰山／白馬寺，每條 3–4 步：
// 搵人、送信、調查、護送、切磋、收集、抉擇分支（結局獎勵唔同）。
// 江湖人故事：11 位隊友各有 3 章背景故事，好感分段（5／25／50）解鎖對話同個人任務，
// 完成俾技能點／材料／禮物／稱號，仲有「江湖羈絆」被動（每完成一位，攻擊同生命 +0.3%）。
// 任務頁加「支線」「江湖人故事」分頁；江湖志加「人物誌」；未接支線 NPC 頭上有「支」標記。
// 新數據全部放 char.mx18，舊存檔自動補，唔洗檔；保留水墨介面、隊伍 3 人、75%/60%。
var MX18_SIDE = [
  { id: "lz_flower", name: "賣花阿婆嘅桃花", zone: "city", lv: 3, giver: "賣花阿婆", color: "#d96a8a",
    intro: "後生，阿婆啲桃花三日賣唔出一枝。書生柳文平時日日嚟買，呢三日冇影；我個花籃今朝又唔見咗。你幫阿婆去問吓柳文，順便睇吓花籃跌咗去邊，好唔好？",
    steps: [
      { type: "talk", zone: "city", npc: "書生柳文",
        obj: "去東邊茶館一帶搵書生柳文，問佢點解冇買花",
        text: "柳文面有難色：「唔係唔想買，係俸祿未出，唔敢賒阿婆嘅花。對唔住……啊，今朝我喺東市水井邊見過阿婆個花籃，唔知係咪佢老人家跌咗。」" },
      { type: "investigate", zone: "city", x: 2800, y: 1120, label: "東市水井",
        obj: "去東市水井邊調查，搵返阿婆嘅花籃",
        text: "花籃果然喺井邊，桃花仲新鮮。籃底壓住一封舊詩箋，紙都黃晒，落款係年輕時嘅柳文——原來幾十年前，柳文同阿婆……詩入面寫住「桃花年年開，人面年年來」。阿婆一直收住，今朝唔小心跌咗出嚟。" },
      { type: "choice", zone: "city", npc: "賣花阿婆",
        obj: "返去搵賣花阿婆，決定點處理嗰封詩箋",
        text: "阿婆見到花籃，鬆一口氣：「搵返就好，搵返就好。」佢望住籃底，欲言又止。你手入面仲揸住嗰封詩箋。",
        choices: [
          { label: "將詩箋俾阿婆睇，講明柳文嘅心意",
            text: "阿婆接過詩箋，手有啲震，笑住抹眼淚：「呢個傻仔，俸祿未出就唔敢嚟……我啲花，幾時要佢俾錢㗎。」佢摘咗最靚嗰枝桃花俾你：「後生，多謝你。桃花送俾有緣人。」",
            reward: { silver: 800, skill: 20, mats: { luck_jade: 2 } } },
          { label: "靜靜還花籃，唔提詩箋",
            text: "你將詩箋悄悄塞返籃底。阿婆抱住花籃，望住東邊茶館方向，輕輕講：「聽日……佢應該會嚟嘅。」有些事，唔使講穿，桃花自己會開。柳文後來託茶館小二送咗份謝禮俾你。",
            reward: { silver: 400, skill: 45, mats: { pearl: 1 } } }
        ] }
    ],
    reward: { exp: 300 } },
  { id: "ym_beacon", name: "烽火台嘅狼煙", zone: "yumen", lv: 8, giver: "驛丞老馬", color: "#a35f1f",
    intro: "嚟得啱！驛站有封急信要俾兵器商胡三，順便——烽火台啲狼煙柴俾人淋濕晒，唔知係刀客搞鬼定點。你送完信，去烽火台下睇吓，查清楚返嚟話我知。",
    steps: [
      { type: "deliver", zone: "yumen", npc: "兵器商胡三",
        obj: "將急信送俾兵器商胡三（玉門驛站東邊）",
        text: "胡三拆信睇完，面色一沉：「關外商隊改道，呢批兵器要遲三日。唔該你。烽火台嗰邊我都聽講，狼煙柴濕晒，守台嘅話夜晚聽到窸窣聲。」" },
      { type: "investigate", zone: "yumen", x: 2020, y: 520, label: "烽火台下",
        obj: "去烽火台下調查淋濕狼煙柴嘅原因",
        text: "柴堆底下有個沙蠍巢，水囊俾沙蠍鉗穿咗，水漏落柴度。唔係刀客，係沙蠍安咗家。烽火台鐵架仲俾蠍毒蝕到生鏽，要鐵匠整返先穩陣。" },
      { type: "collect", zone: "yumen", npc: "鐵匠胡二", mat: "enh1", n: 2,
        obj: "帶初級強化石 ×2 俾鐵匠胡二，整返烽火台鐵架",
        guide: "初級強化石：各地商店有售，打怪同交懸賞都會跌。",
        text: "胡二拎住強化石敲敲打打：「沙蠍巢我叫人清咗，鐵架加固埋。以後狼煙柴唔怕濕，玉門關嘅眼睛又光返啦。」" },
      { type: "talk", zone: "yumen", npc: "驛丞老馬",
        obj: "返驛站向驛丞老馬交差",
        text: "老馬聽完，哈哈大笑：「原來係沙蠍，嚇得我以為刀客摸到嚟。查得清楚，做得好！呢份係驛站嘅謝禮，收下啦。」" }
    ],
    reward: { silver: 1800, exp: 1500, skill: 35, mats: { enh2: 2 } } },
  { id: "zz_escort", name: "招賢館嘅小滿", zone: "zhengzhou", lv: 20, giver: "招募使小滿", color: "#2e7d74",
    intro: "大俠！我要送一批招募告示去比武場俾雷震教頭，條路有醉漢成日纏住我。你護送我過去好唔好？我跟住你行，你唔好走太遠呀。",
    steps: [
      { type: "escort", zone: "zhengzhou", npc: "招募使小滿", x: 1950, y: 950, label: "比武場",
        robe: "#2e7d74", sash: "#f6ecd2",
        obj: "護送招募使小滿去比武場（東邊，佢會跟住你行）",
        text: "小滿抱住告示跟實你：「有大俠喺度，醉漢都唔敢埋嚟。」行到比武場，佢鬆一口氣：「到啦！雷震教頭喺入面，你同佢傾吓告示內容先。」" },
      { type: "talk", zone: "zhengzhou", npc: "比武教頭雷震",
        obj: "同比武教頭雷震傾告示內容",
        text: "雷震睇完告示，眉頭一皺：「日子寫錯咗！比武大會係下月初三，唔係初十。改好之後，要拎去府衙俾知府蓋印先貼得。麻煩你走一趟。」" },
      { type: "deliver", zone: "zhengzhou", npc: "鄭州知府",
        obj: "將改好嘅告示送去府衙，俾鄭州知府蓋印",
        text: "知府睇完，點點頭，拎起大印「砰」一聲蓋落去：「招賢納士，鄭州之福。告示貼出去，江湖好漢自然嚟。辛苦你跑嚟跑去。」" },
      { type: "talk", zone: "zhengzhou", npc: "招募使小滿",
        obj: "返招賢館向招募使小滿交差",
        text: "小滿接過蓋好印嘅告示，笑到見牙唔見眼：「搞掂晒！以後招募到好隊友，都有你一份功勞。呢份謝禮，唔好推呀。」" }
    ],
    reward: { silver: 5200, exp: 6000, skill: 90, mats: { silk_thread: 3, luck_jade: 2 } } },
  { id: "sl_spar", name: "木人巷嘅約定", zone: "shaolin", lv: 38, giver: "少林方丈玄慈", color: "#c97b2d",
    intro: "阿彌陀佛。寺中俗家弟子近日心浮氣躁，木人巷機關又成日卡住。老衲想請施主以武會友——同江湖人切磋一場，點到即止；再去木人巷睇吓機關點解卡住。唔好傷人，和氣為貴。",
    steps: [
      { type: "spar", zone: "shaolin",
        obj: "同任意一位江湖人切磋勝出（野外行近江湖人撳對話揀「切磋」，唔加惡名）",
        text: "切磋勝出，點到即止。對方抱拳：「好身手，輸得心服。」武學之道，勝而不驕，方丈嘅考驗你過咗第一關。" },
      { type: "investigate", zone: "shaolin", x: 1250, y: 800, label: "木人巷",
        obj: "去木人巷調查，睇吓木人機關點解成日卡住",
        text: "木人樁底塞住一張字條，係弟子偷懶寫嘅：「木人太勁，卡住佢先有得抖。」原來機關唔係壞，係俾人做咗手腳。字條上面仲有幾個弟子嘅名。" },
      { type: "choice", zone: "shaolin", npc: "少林方丈玄慈",
        obj: "返去向少林方丈玄慈覆命，決定點講字條嘅事",
        text: "方丈合十：「施主，切磋如何？木人巷又如何？」你手入面揸住嗰張字條。",
        choices: [
          { label: "如實講出字條同弟子偷懶嘅事",
            text: "方丈睇完字條，微微一笑：「知錯能改，善莫大焉。老衲會叫佢哋去挑水磨性，木人巷亦會調返合適難度。施主坦誠，少林欠你一個人情。」",
            reward: { silver: 9000, skill: 160, mats: { enh3: 2 } } },
          { label: "幫弟子遮掩，只講機關老化",
            text: "你話機關年久老化，已經整返。方丈望住你，眼神瞭然，卻冇拆穿：「施主慈悲。木人巷通返就好。」嗰幾個弟子後來悄悄送咗份謝禮嚟，仲話以後唔敢偷懶。",
            reward: { silver: 6000, skill: 240, mats: { luck_jade: 3 } } }
        ] }
    ],
    reward: { exp: 26000 } },
  { id: "kf_letter", name: "夜市嘅失物", zone: "kaifeng", lv: 42, giver: "開封府尹", color: "#31556e",
    intro: "本府有件小案：夜市有位老婦報失一隻祖傳玉佩，話係俾人偷咗。開封府人手緊，勞煩大俠去夜市查一查。查到真相，府衙有賞。",
    steps: [
      { type: "investigate", zone: "kaifeng", x: 1950, y: 950, label: "開封夜市",
        obj: "去開封夜市調查玉佩失竊線索",
        text: "老婦擺攤嘅位置，地上有細細嘅貓腳印，仲有魚腥味。玉佩唔似俾人偷，似俾一隻饞嘴嘅貓叼走咗。腳印一路向兵器商汴梁間鋪頭去。" },
      { type: "collect", zone: "kaifeng", npc: "兵器商汴梁", mat: "river_fish", n: 3,
        obj: "帶河魚 ×3 俾兵器商汴梁，用魚換返佢隻貓叼走嘅玉佩",
        guide: "河魚：去河邊／池邊釣魚（行近釣魚點就有掣），或者蘭州郊圓池、月牙泉邊。",
        text: "汴梁一拍大腿：「我隻貓！成日叼人嘢返嚟。」佢拎河魚引隻貓出嚟，玉佩果然喺貓窩入面，完好無缺。「唔該大俠，呢隻貓以後要睇實啲。」" },
      { type: "choice", zone: "kaifeng", npc: "開封府尹",
        obj: "將玉佩交還開封府尹，決定點領賞",
        text: "府尹聽完來龍去脈，忍唔住笑：「原來係貓犯案，開封府第一奇案。玉佩已還老婦。賞銀在此，大俠收下；或者，府衙欠你一個人情，他日有用得著嘅地方，儘管開口。」",
        choices: [
          { label: "收賞銀，銀貨兩訖",
            text: "府尹點頭：「爽快。」賞銀入手，開封府嘅告示板多咗你個名——「尋回玉佩，貓犯落網」。",
            reward: { silver: 16000, skill: 120, mats: { enh3: 2 } } },
          { label: "唔收賞銀，換府衙人情",
            text: "府尹肅然起敬：「大俠高義。呢個人情，開封府記住。」佢另外送咗兩粒河珠俾你做信物，話係老婦堅持要送嘅。",
            reward: { silver: 4000, skill: 300, mats: { pearl: 2, luck_jade: 2 } } }
        ] }
    ],
    reward: { exp: 34000 } },
  { id: "ts_herb", name: "封禪台嘅松子", zone: "taishan", lv: 46, giver: "守山人岱老", color: "#5a6e4a",
    intro: "後生，岱老我年年上封禪台拜祭，今次欠山貨商松子嘅松子酒，腳又唔爭氣。你幫我採啲藥草換酒，再護送我上封禪台，好唔好？",
    steps: [
      { type: "collect", zone: "taishan", npc: "山貨商松子", mat: "herb", n: 5,
        obj: "採藥草 ×5 俾山貨商松子，換松子酒",
        guide: "藥草：各地藥圃採藥（行近藥圃就有掣玩時機條），泰山藥圃喺安全區東邊。",
        text: "松子接過藥草，拎出一壺松子酒：「岱老年年拜祭，風雨不改。呢壺酒我特登留俾佢嘅，唔收錢——藥草就當你請我飲茶啦。」" },
      { type: "escort", zone: "taishan", npc: "守山人岱老", x: 1950, y: 950, label: "封禪台",
        robe: "#5a6e4a", sash: "#f2d16b",
        obj: "護送守山人岱老上封禪台（東邊，佢會跟住你行）",
        text: "岱老拄住杖，一步一步上封禪台，喺台前斟酒三杯，望住雲海：「泰山唔言，人自敬之。」拜祭完，佢話落山嗰陣順便去十八盤睇吓，石階好似裂咗。" },
      { type: "investigate", zone: "taishan", x: 1250, y: 800, label: "十八盤",
        obj: "去十八盤調查石階裂縫",
        text: "裂縫入面卡住一支舊登山杖，杖身刻住「山高人為峰」五個字，唔知係邊位前人留低嘅。石階裂縫唔深，修補吓就得，登山杖就留俾有緣人。" },
      { type: "talk", zone: "taishan", npc: "守山人岱老",
        obj: "返山腳向守山人岱老交差",
        text: "岱老聽完，摸住鬍鬚笑：「『山高人為峰』，好字。石階我會叫人修。後生，泰山記住你啦，呢份謝禮收下。」" }
    ],
    reward: { silver: 15000, exp: 52000, skill: 220, mats: { jade_shard: 2, luck_jade: 2 } } },
  { id: "bm_bell", name: "齊雲塔嘅鐘聲", zone: "baima", lv: 50, giver: "白馬寺住持", color: "#8c2b21",
    intro: "阿彌陀佛。齊雲塔嘅鐘，半夜自己響咗三晚，香客議論紛紛。老衲唔想驚動眾人，勞煩施主暗中查一查，睇吓係風，定係人。",
    steps: [
      { type: "investigate", zone: "baima", x: 1250, y: 800, label: "齊雲塔下",
        obj: "去齊雲塔下調查半夜鐘聲來源",
        text: "塔簷掛住一條風箏線，線尾纏住塔鈴。夜風一吹，線扯動銅鈴，就叮叮噹噹響。唔係神怪，係有人放風箏纏住咗。風箏上面畫住一隻小沙彌嘅塗鴉。" },
      { type: "talk", zone: "baima", npc: "法器商白馬",
        obj: "去法器商白馬度問銅鈴同風箏嘅來歷",
        text: "法器商壓低聲：「嗰隻風箏係小沙彌慧空嘅，佢驚俾住持罰，唔敢認。銅鈴係我賣俾寺入面嘅，質量冇問題。施主，你睇點同住持講好？」" },
      { type: "choice", zone: "baima", npc: "白馬寺住持",
        obj: "返去向白馬寺住持覆命，決定點講鐘聲真相",
        text: "住持合十：「施主，查到咩？」你諗起小沙彌驚青嘅樣。",
        choices: [
          { label: "如實講明係風箏線纏住塔鈴",
            text: "住持聽完，哈哈大笑：「原來係慧空隻風箏。佛門清淨地，笑聲都係修行。」佢冇罰小沙彌，只叫佢以後去空地放。真相大白，香客安心，住持重賞你。",
            reward: { silver: 18000, skill: 260, mats: { enh3: 2 } } },
          { label: "幫小沙彌遮掩，只講係夜風吹鈴",
            text: "你話夜風吹動塔鈴，已經整返。住持望住你，意味深長：「風有心，人有情。施主慈悲。」小沙彌後來偷偷塞咗兩粒河珠俾你，話係佢儲咗好耐嘅寶貝。",
            reward: { silver: 8000, skill: 380, mats: { pearl: 2, luck_jade: 2 } } }
        ] }
    ],
    reward: { exp: 70000 } },
  { id: "ndh_tide", name: "望海樓嘅潮信", zone: "nandaihe", lv: 54, giver: "漁港老大海伯", color: "#2e6e8a",
    intro: "後生，海伯我收到潮信：渤海蛟王翻身之前，珍珠蚌精會上岸。珍寶商珍珠要織潮網欠天蠶絲，你幫我湊齊，再去潮頭睇吓，查清楚返嚟話我知。",
    steps: [
      { type: "collect", zone: "nandaihe", npc: "珍寶商珍珠", mat: "silk_thread", n: 4,
        obj: "帶天蠶絲 ×4 俾珍寶商珍珠織潮網",
        guide: "天蠶絲：分解綠、藍裝得嚟（打造頁分解），或者打怪跌裝分解。",
        text: "珍珠接過天蠶絲，手指翻飛開始織網：「潮網織好，蚌精上岸都唔怕。海伯嗰邊，你順便幫我問吓，潮信到底準唔準。」" },
      { type: "spar", zone: "nandaihe",
        obj: "同任意一位江湖人切磋勝出，試吓潮網手勢（望海樓一帶有江湖人，行近撳對話揀「切磋」）",
        text: "切磋勝出，你將潮網嘅撒網手勢融入招式，對方都讚你身手靈活。潮網未織完，你已經試好手勢。" },
      { type: "investigate", zone: "nandaihe", x: 1950, y: 1050, label: "渤海潮頭",
        obj: "去渤海潮頭調查潮信",
        text: "潮頭退去，露出舊沉船嘅桅杆，上面刻住一個名——係海伯後生時嘅名，仲有「同舟共濟」四個字。原來海伯後生時喺呢度沉過船，成船人靠佢救返。潮信係真嘅，蚌精腳印已經喺沙灘出現。" },
      { type: "choice", zone: "nandaihe", npc: "漁港老大海伯",
        obj: "返漁港向海伯覆命，決定提唔提沉船刻字",
        text: "海伯望住海：「潮信點呀？」你諗起桅杆上面嘅刻字。",
        choices: [
          { label: "將沉船刻字話俾海伯知",
            text: "海伯沉默咗好耐，望住海平線：「嗰年……我以為自己會死喺海入面。『同舟共濟』，係我阿爹刻嘅。」佢拍拍你膊頭：「後生，多謝你話我知桅杆仲喺度。潮網已經織好，蚌精嚟都唔怕。」",
            reward: { silver: 26000, skill: 320, mats: { enh3: 3 } } },
          { label: "唔提舊事，只報潮信同蚌精腳印",
            text: "你只講潮信準確、蚌精腳印已現。海伯點點頭，佈置漁民戒備。有些舊事，留俾海自己講。珍珠後來送咗份厚禮嚟，話海伯交代嘅。",
            reward: { silver: 14000, skill: 520, mats: { jade_shard: 3, luck_jade: 2 } } }
        ] }
    ],
    reward: { exp: 110000 } }
];
// 江湖人故事：每位隊友 3 章，好感 5／25／50 解鎖
var MX18_STORY_FAVOR = [5, 25, 50];
var MX18_STORIES = {
  atie: { title: "鐵字刀鞘", chapters: [
    { name: "第一章 · 修刀", intro: "阿鐵摸住刀鞘上面個「鐵」字：「呢把刀係師父留低嘅。刀口崩咗，我想修返佢——要啲碎鐵，你幫我湊吓？」",
      task: { type: "collect", mat: "iron_scrap", n: 5, obj: "帶碎鐵 ×5 俾阿鐵修刀", guide: "碎鐵：分解裝備得嚟（打造頁分解）。" },
      outro: "阿鐵修好刀，揮咗兩下：「順手晒。師父話，刀修得好，人先企得穩。多謝你。」" },
    { name: "第二章 · 野狼嶺", intro: "阿鐵望住遠方：「師父押鏢失蹤嗰年，最後有人喺蘭州郊野狼嶺見過佢。我想去嗰度睇吓，你陪我去調查吓好唔好？」",
      task: { type: "visit", zone: "wild", x: 1850, y: 1050, label: "野狼嶺", obj: "去蘭州郊野狼嶺調查阿鐵師父嘅線索" },
      outro: "野狼嶺石縫入面有塊舊鏢旗碎片，繡住「鐵」字。阿鐵揸實碎片：「師父嚟過呢度。佢未死，我感覺到。條路，我會繼續搵落去——有你陪我，唔孤單。」" },
    { name: "第三章 · 刀法", intro: "阿鐵抱拳：「師父話，刀法要同人切磋先知深淺。你去同江湖人切磋一場，贏返嚟話我知心得，我請你飲酒。」",
      task: { type: "spar", obj: "同任意一位江湖人切磋勝出，返嚟同阿鐵分享心得" },
      outro: "阿鐵聽完你嘅心得，若有所悟，拔刀舞咗一套：「師父嘅刀法，我終於摸到門路。呢份禮物你收下——以後我把刀，護你周全。」" }
  ] },
  qingyi: { title: "青衣尋妹", chapters: [
    { name: "第一章 · 打聽", intro: "青衣輕聲講：「我嚟西北，係搵失散多年嘅阿妹。蘭州賣花阿婆見人多，你幫我去問吓佢，有冇見過一個戴青色劍穗嘅姑娘？」",
      task: { type: "talkNpc", zone: "city", npc: "賣花阿婆", obj: "去蘭州城問賣花阿婆，打聽青衣阿妹嘅消息",
        npcText: "賣花阿婆諗咗陣：「戴青色劍穗嘅姑娘？上個月有個，喺我度買咗枝桃花，話要去月牙泉睇月亮。後生，叫青衣唔好放棄。」" },
      outro: "青衣眼眶微紅：「月牙泉……阿妹細個最鍾意睇月亮。多謝你，條線索好重要。」" },
    { name: "第二章 · 傷藥", intro: "青衣手腕有舊傷：「練劍留低嘅。要啲藥草敷吓，你幫我採啲返嚟？」",
      task: { type: "collect", mat: "herb", n: 4, obj: "帶藥草 ×4 俾青衣敷傷", guide: "藥草：各地藥圃採藥。" },
      outro: "青衣敷好藥，活動吓手腕：「好多啦。阿妹以前成日幫我敷藥……等搵到佢，我要話佢知，我冇放棄過。」" },
    { name: "第三章 · 月牙泉", intro: "青衣望住月亮：「我想去月牙泉畔睇吓，阿妹可能留低咗啲乜。你去幫我調查吓好唔好？」",
      task: { type: "visit", zone: "mingsha", x: 1650, y: 845, label: "月牙泉畔", obj: "去鳴沙山月牙泉畔調查青衣阿妹嘅線索" },
      outro: "泉邊石頭壓住一條青色劍穗，同青衣嗰條一模一樣，仲有張字條：「姐姐，我喺南邊學藝，安好，勿念。」青衣揸住劍穗，笑住喊：「佢安好……佢安好就夠。呢份禮物，多謝你陪我搵到答案。」" }
  ] },
  changqiang: { title: "玉門老槍", chapters: [
    { name: "第一章 · 練兵", intro: "長槍趙拄住槍：「我以前喺玉門守關，槍法唔練就生疏。陪我打返啲怪練兵——你打倒 30 隻怪，我喺旁邊睇你身手，順便指點。」",
      task: { type: "kills", n: 30, obj: "打倒任意怪物 30 隻（長槍趙陪練）" },
      outro: "長槍趙點頭：「身手唔錯，有守關嘅料。我後生嗰陣，一支槍守一座關，冇退過一步。」" },
    { name: "第二章 · 烽火台", intro: "長槍趙望住西邊：「我想返玉門烽火台睇吓，嗰度係我守咗十年嘅地方。你去幫我調查吓，烽火台而家點？」",
      task: { type: "visit", zone: "yumen", x: 2020, y: 520, label: "烽火台下", obj: "去玉門關烽火台下調查，替長槍趙睇吓舊地" },
      outro: "烽火台狼煙柴整齊，守台士兵精神。長槍趙聽完，長舒一口氣：「有人接班，我放心啦。呢支槍，以後跟你闖江湖。」" },
    { name: "第三章 · 磨槍", intro: "長槍趙摸住槍頭：「槍頭鈍咗。要啲強化石磨返利，你幫我湊吓？」",
      task: { type: "collect", mat: "enh2", n: 2, obj: "帶中級強化石 ×2 俾長槍趙磨槍", guide: "中級強化石：商店有售，交懸賞都會跌。" },
      outro: "槍頭磨到發亮。長槍趙舞咗一套槍法，虎虎生風：「好槍！以後邊個敢埋你身，先問過我支槍。呢份禮物，收下啦。」" }
  ] },
  tiequan: { title: "麵檔鐵拳", chapters: [
    { name: "第一章 · 食材", intro: "鐵拳嫂笑呵呵：「我以前開麵檔，拳法係揉麵練返嚟嘅。想整碗麵俾大家食，欠啲食材——你去釣魚採藥，湊夠 4 次收穫返嚟？」",
      task: { type: "life", n: 4, obj: "釣魚／採藥收穫 4 次，替鐵拳嫂湊食材" },
      outro: "鐵拳嫂煮咗一大煲麵，香到成隊人流口水：「食飽先有力打怪！我啲拳，揉麵揉到鐵咁硬，邊個敢欺負我哋，一拳一個。」" },
    { name: "第二章 · 河魚", intro: "鐵拳嫂搓住手：「想整魚湯麵，欠河魚。你釣啲返嚟好唔好？」",
      task: { type: "collect", mat: "river_fish", n: 3, obj: "帶河魚 ×3 俾鐵拳嫂整魚湯麵", guide: "河魚：河邊／池邊釣魚。" },
      outro: "魚湯麵鮮甜到不得了。鐵拳嫂講起往事：「麵檔俾惡霸砸咗嗰日，我一拳打到佢哋唔敢再嚟。由嗰日開始，我就知，拳頭要嚟護人，唔係欺人。」" },
    { name: "第三章 · 試拳", intro: "鐵拳嫂擺開架勢：「我想知自己拳法去到邊。你去同江湖人切磋一場，贏返嚟，我請你食十碗麵！」",
      task: { type: "spar", obj: "同任意一位江湖人切磋勝出，返嚟同鐵拳嫂分享" },
      outro: "鐵拳嫂聽完，哈哈大笑，一拳打碎塊磚：「好！我啲拳未老。呢份禮物你收下，以後邊個蝦你，嫂幫你出頭！」" }
  ] },
  xiaoyan: { title: "獵戶小燕", chapters: [
    { name: "第一章 · 圓池", intro: "小燕背住弓：「把弓係阿爹留低嘅。蘭州郊圓池南岸係我細個練箭嘅地方，你去幫我睇吓，嗰棵老樹仲喺唔喺度？」",
      task: { type: "visit", zone: "wild", x: 416, y: 1240, label: "圓池南岸", obj: "去蘭州郊圓池南岸調查，替小燕睇吓練箭舊地" },
      outro: "老樹仲喺度，樹幹上面有小燕細個刻嘅箭痕。小燕摸住弓：「阿爹話，箭要射得準，心要定。呢句話，我記到而家。」" },
    { name: "第二章 · 藥草", intro: "小燕皺眉：「箭囊入面要放藥草防潮，冇晒啦。你幫我採啲返嚟？」",
      task: { type: "collect", mat: "herb", n: 5, obj: "帶藥草 ×5 俾小燕放箭囊防潮", guide: "藥草：各地藥圃採藥。" },
      outro: "小燕將藥草塞入箭囊：「香晒。阿爹教嘅法子，箭羽唔會潮。獵戶嘅智慧，都係生活逼出嚟嘅。」" },
    { name: "第三章 · 獵手", intro: "小燕眼神銳利：「我想證明自己係合格獵手。你打倒 40 隻怪，我喺遠處掩護你——等我睇吓我哋配合成點。」",
      task: { type: "kills", n: 40, obj: "打倒任意怪物 40 隻（小燕掩護）" },
      outro: "小燕收弓，笑得燦爛：「配合得天衣無縫！阿爹如果見到，一定好安慰。呢份禮物你收下，以後我支箭，永遠掩護你。」" }
  ] },
  wuying: { title: "無影洗手", chapters: [
    { name: "第一章 · 捕快", intro: "無影壓低聲：「我以前……做過啲唔見得光嘅事。而家想洗手。蘭州巡城捕快嗰邊，你幫我去打聽吓，官府仲有冇追查緊我？」",
      task: { type: "talkNpc", zone: "city", npc: "巡城捕快", obj: "去蘭州城問巡城捕快，打聽無影嘅舊案",
        npcText: "巡城捕快諗咗陣：「無影？嗰單案三年前已經結咗，真兇另有其人。叫佢唔使再躲，堂堂正正做人啦。」" },
      outro: "無影沉默良久，長舒一口氣：「結案……原來我躲咗三年，躲嘅係自己個心。多謝你。」" },
    { name: "第二章 · 切磋", intro: "無影摸住暗器囊：「暗器出手要快，但而家我想學識收手。你去切磋一場，點到即止，話我知收手嘅感覺。」",
      task: { type: "spar", obj: "同任意一位江湖人切磋勝出（點到即止），返嚟同無影分享" },
      outro: "無影聽完，點點頭：「贏到又收得住，先係高手。我啲暗器，以後只護人，唔傷人。」" },
    { name: "第三章 · 還債", intro: "無影望住東邊：「開封夜市有位老婦，我以前……欠佢一個人情。你去夜市幫我睇吓，佢間攤檔仲喺唔喺度？」",
      task: { type: "visit", zone: "kaifeng", x: 1950, y: 950, label: "開封夜市", obj: "去開封夜市調查，替無影睇吓老婦攤檔" },
      outro: "老婦攤檔仲喺度，生意唔錯，仲話當年有個蒙面人暗中幫過佢。無影聽完，眼眶微紅：「佢記得……咁就夠。呢份禮物你收下，以後我嘅影，只跟住你。」" }
  ] },
  suwen: { title: "素問行醫", chapters: [
    { name: "第一章 · 藥草", intro: "素問背住藥箱：「師父係遊方郎中，教我醫人先醫心。藥箱入面藥草唔夠，你幫我採啲返嚟？」",
      task: { type: "collect", mat: "herb", n: 6, obj: "帶藥草 ×6 俾素問補藥箱", guide: "藥草：各地藥圃採藥。" },
      outro: "素問整理藥箱，動作溫柔：「藥齊啦。師父話，藥箱唔可以空，因為你唔知幾時有人等住救命。」" },
    { name: "第二章 · 採藥", intro: "素問微笑：「想學識認藥，跟我去釣魚採藥，收穫 6 次，我教你分邊啲藥醫邊啲病。」",
      task: { type: "life", n: 6, obj: "釣魚／採藥收穫 6 次，跟素問學認藥" },
      outro: "素問逐樣講解藥性，你聽得入神。「你學得好快。師父如果見到，一定收你做徒弟。」" },
    { name: "第三章 · 蘇婆", intro: "素問望住西邊：「月牙泉藥材商蘇婆，係師父嘅舊識。你去幫我問吓，師父近來有冇消息？」",
      task: { type: "talkNpc", zone: "mingsha", npc: "藥材商蘇婆", obj: "去鳴沙山問藥材商蘇婆，打聽素問師父消息",
        npcText: "藥材商蘇婆笑住講：「你師父上個月嚟過，身體好硬朗，仲話收咗個好徒弟叫素問。叫佢唔使掛心，行醫救人就係最好嘅孝順。」" },
      outro: "素問眼眶濕潤，笑住點頭：「師父安好……咁就夠。呢份禮物你收下，以後你受傷，我第一個到。」" }
  ] },
  xuanseng: { title: "玄僧還俗", chapters: [
    { name: "第一章 · 木人巷", intro: "玄僧合十：「貧僧……我以前喺少林出家，後來還俗。木人巷係我修行嘅地方，你去幫我睇吓，木人仲轉唔轉？」",
      task: { type: "visit", zone: "shaolin", x: 1250, y: 800, label: "木人巷", obj: "去少林木人巷調查，替玄僧睇吓修行舊地" },
      outro: "木人巷機關運轉如常。玄僧聽完，微微一笑：「木人轉，人心定。我還俗唔係離開佛，係將佛帶入江湖。」" },
    { name: "第二章 · 護生", intro: "玄僧望住遠方：「還俗之後，我發願護生。你打倒 50 隻為害嘅怪，我喺旁邊為佢哋念經超度。」",
      task: { type: "kills", n: 50, obj: "打倒任意怪物 50 隻（玄僧超度）" },
      outro: "玄僧念完經，合十：「殺生護生，兩難全。但護住無辜，就係我嘅修行。多謝你陪我行呢條路。」" },
    { name: "第三章 · 袈裟", intro: "玄僧摸住舊袈裟：「袈裟破咗，想補返。要啲天蠶絲，你幫我湊吓？」",
      task: { type: "collect", mat: "silk_thread", n: 3, obj: "帶天蠶絲 ×3 俾玄僧補袈裟", guide: "天蠶絲：分解綠、藍裝得嚟。" },
      outro: "袈裟補好，玄僧披上身，寶相莊嚴：「袈裟補得好，心就補得好。呢份禮物你收下，以後我企你前面，邊個都過唔到。」" }
  ] },
  huashi: { title: "飛天畫師", chapters: [
    { name: "第一章 · 壁畫", intro: "莫高畫師望住天空：「我修復莫高窟壁畫十年，飛天成日入我夢。壁畫長廊嗰幅飛天圖，你去幫我睇吓，顏色有冇褪？」",
      task: { type: "visit", zone: "mogao", x: 1250, y: 800, label: "壁畫長廊", obj: "去莫高窟壁畫長廊調查，替畫師睇吓飛天圖" },
      outro: "飛天圖顏色鮮豔如新。畫師聽完，眼睛發光：「飛天冇褪色，就好似佢真係活過嚟一樣。修復壁畫，係同古人對話。」" },
    { name: "第二章 · 顏料", intro: "畫師攤開畫具：「顏料入面要加玉屑先有光澤，冇晒啦。你幫我湊啲返嚟？」",
      task: { type: "collect", mat: "jade_shard", n: 2, obj: "帶玉屑 ×2 俾莫高畫師調顏料", guide: "玉屑：分解紫裝得嚟。" },
      outro: "畫師調好顏料，畫咗一幅小飛天送俾你：「呢幅畫送你。飛天會保佑你，江湖路上一帆風順。」" },
    { name: "第三章 · 莫老", intro: "畫師輕聲講：「守窟人莫老守咗莫高窟一世，我想知佢點睇我啲畫。你去幫我問吓佢？」",
      task: { type: "talkNpc", zone: "mogao", npc: "守窟人莫老", obj: "去莫高窟問守窟人莫老，點睇畫師嘅畫",
        npcText: "守窟人莫老摸住鬍鬚：「畫師啲畫，有魂。飛天喺佢筆下，好似真係識飛。叫佢唔好走，莫高窟需要佢。」" },
      outro: "畫師聽完，眼淚滴落畫紙，化開一朵花：「莫老話我啲畫有魂……十年，值啦。呢份禮物你收下，以後我嘅畫筆，同你一齊闖江湖。」" }
  ] },
  butou: { title: "開封捕頭", chapters: [
    { name: "第一章 · 府尹", intro: "開封捕頭按住刀柄：「黑姬單案，我查咗三年。府尹嗰邊有冇新消息？你幫我去問吓。」",
      task: { type: "talkNpc", zone: "kaifeng", npc: "開封府尹", obj: "去開封府問開封府尹，打聽黑姬案消息",
        npcText: "開封府尹沉聲講：「黑姬真身喺南戴河一帶，捕頭查案辛苦。叫佢唔好孤身犯險，有隊友就帶隊友。」" },
      outro: "捕頭握緊刀柄：「南戴河……三年嘅案，終於有眉目。有你哋喺度，我唔孤單。」" },
    { name: "第二章 · 夜市", intro: "捕頭望住夜市方向：「開封夜市魚龍混雜，黑姬嘅眼線可能喺嗰度。你去調查吓，有冇可疑人物？」",
      task: { type: "visit", zone: "kaifeng", x: 1950, y: 950, label: "開封夜市", obj: "去開封夜市調查黑姬眼線線索" },
      outro: "夜市攤檔邊有黑衣人留低嘅記號，同黑姬令上面嘅紋一樣。捕頭眼神銳利：「果然有眼線。呢條線，我跟硬啦——有你幫手，查得快好多。」" },
    { name: "第三章 · 試刀", intro: "捕頭拔刀半寸：「查案之前，要試吓刀鋒唔鋒利。你去切磋一場，贏返嚟，我哋就出發查案。」",
      task: { type: "spar", obj: "同任意一位江湖人切磋勝出，返嚟同捕頭匯報" },
      outro: "捕頭收刀入鞘，點頭：「身手好，膽識夠。呢份禮物你收下，以後查案，我企你前面擋刀。」" }
  ] },
  taishanjianke: { title: "泰山悟劍", chapters: [
    { name: "第一章 · 十八盤", intro: "泰山劍客望住山頂：「我喺十八盤悟劍三年，劍法先至大成。你去十八盤睇吓，石階上面仲有冇我嘅劍痕？」",
      task: { type: "visit", zone: "taishan", x: 1250, y: 800, label: "十八盤", obj: "去泰山十八盤調查劍客悟劍舊地" },
      outro: "石階上面劍痕縱橫，深淺不一，記錄住三年苦練。劍客聽完，微微一笑：「劍痕喺度，我嘅三年就冇白費。」" },
    { name: "第二章 · 試劍", intro: "劍客拔劍：「劍法大成，要試劍。你打倒 60 隻怪，我喺旁邊睇我哋劍招配合。」",
      task: { type: "kills", n: 60, obj: "打倒任意怪物 60 隻（泰山劍客試劍）" },
      outro: "劍客收劍，讚嘆：「配合得天衣無縫。泰山之巔嘅劍，今日先算真正出鞘。」" },
    { name: "第三章 · 切磋", intro: "劍客抱拳：「最後一關——你去同江湖人切磋，贏返嚟，我將悟劍心得傳俾你。」",
      task: { type: "spar", obj: "同任意一位江湖人切磋勝出，返嚟向泰山劍客匯報" },
      outro: "劍客聽完心得，將一本手抄劍譜交俾你：「呢本係我三年悟劍嘅心得，送俾你。呢份禮物收下，以後我把劍，護你登頂。」" }
  ] }
};
function mx18() {
  if (!char) return null;
  if (!char.mx18 || typeof char.mx18 !== "object") char.mx18 = {};
  var m = char.mx18;
  if (!m.side || typeof m.side !== "object") m.side = {};
  if (!m.sideDone || typeof m.sideDone !== "object") m.sideDone = {};
  if (!m.story || typeof m.story !== "object") m.story = {};
  m.sparWins = Math.max(0, Math.floor(Number(m.sparWins) || 0));
  if (typeof m.pin !== "string") m.pin = null;
  return m;
}
function mxQSideOk(def) {
  // 內測只出內測區、Lv.10 內支線（蘭州桃花、玉門狼煙），分頁同 NPC 派任務一致
  if (typeof MXQ_BETA === "undefined" || !MXQ_BETA) return true;
  return def.lv <= 10 && ["city", "wild", "yumen", "mingsha"].indexOf(def.zone) >= 0;
}
function mx18SideDef(id) {
  for (var i = 0; i < MX18_SIDE.length; i++) if (MX18_SIDE[i].id === id) return MX18_SIDE[i];
  return null;
}
function mx18SideState(id) { var m = mx18(); return m ? m.side[id] || null : null; }
function mx18SideDone(id) { var m = mx18(); return !!(m && m.sideDone[id]); }
function mx18SideStep(def) {
  var st = mx18SideState(def.id);
  if (!st) return null;
  return def.steps[Math.min(st.step, def.steps.length - 1)] || null;
}
function mx18NpcPos(z, name) {
  var n = (typeof mxGuideNpc === "function")
    ? mxGuideNpc(z, null, new RegExp("^" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$")) : null;
  return n ? { zone: z, x: n.x, y: n.y, name: name } : { zone: z, x: 430, y: 820, name: name };
}
function mx18StepTarget(def) {
  var st = mx18SideState(def.id), step = mx18SideStep(def);
  if (!step) return null;
  if (step.type === "investigate") return { zone: step.zone, x: step.x, y: step.y, name: step.label };
  if (step.type === "escort")
    return st.escort ? { zone: step.zone, x: step.x, y: step.y, name: step.label }
      : mx18NpcPos(step.zone, step.npc);
  if (step.type === "spar") return { zone: step.zone, x: 1500, y: 900, name: "江湖人（切磋）" };
  return mx18NpcPos(step.zone, step.npc);
}
function mx18StepObj(def) {
  var step = mx18SideStep(def);
  if (!step) return "";
  var obj = step.obj;
  if (step.type === "collect")
    obj += "（" + MAT_DEFS[step.mat].name + " " + Math.min(matCount(step.mat), step.n) + "/" + step.n + "）";
  return obj;
}
function mx18RewardText(r) {
  if (!r) return "";
  var parts = [];
  if (r.silver) parts.push(r.silver + " 文");
  if (r.exp) parts.push("經驗 " + r.exp);
  if (r.skill) parts.push("技能點 " + r.skill);
  if (r.mats) Object.keys(r.mats).forEach(function (id) {
    if (MAT_DEFS[id]) parts.push(MAT_DEFS[id].name + " ×" + r.mats[id]);
  });
  return parts.join("、");
}
function mx18Grant(r, label) {
  if (!r) return "";
  if (r.silver) char.silver += r.silver;
  if (r.skill) char.skillPoints += r.skill;
  if (r.mats) Object.keys(r.mats).forEach(function (id) { addMat(id, r.mats[id]); });
  if (r.exp) gainExp(r.exp);
  var txt = mx18RewardText(r);
  if (txt) pushChat("[" + label + "] 得到：" + txt + "。");
  return txt;
}
function mx18ActiveSides() {
  var m = mx18(); if (!m) return [];
  return MX18_SIDE.filter(function (d) { return !!m.side[d.id]; });
}
function mx18CompleteSide(def, choiceIdx) {
  var m = mx18();
  var step = mx18SideStep(def);
  var reward = {};
  Object.keys(def.reward || {}).forEach(function (k) { reward[k] = def.reward[k]; });
  var choiceText = "";
  if (step && step.type === "choice" && step.choices && step.choices[choiceIdx]) {
    var cr = step.choices[choiceIdx].reward || {};
    ["silver", "exp", "skill"].forEach(function (k) {
      if (cr[k]) reward[k] = (reward[k] || 0) + cr[k];
    });
    if (cr.mats) {
      reward.mats = reward.mats || {};
      Object.keys(cr.mats).forEach(function (id) { reward.mats[id] = (reward.mats[id] || 0) + cr.mats[id]; });
    }
    choiceText = step.choices[choiceIdx].text;
  }
  delete m.side[def.id];
  m.sideDone[def.id] = { choice: choiceIdx == null ? -1 : choiceIdx, date: todayStr() };
  if (m.pin === def.id) {
    var rest = mx18ActiveSides();
    m.pin = rest.length ? rest[0].id : null;
  }
  mx18Escort = null;
  var txt = mx18Grant(reward, "支線");
  sfx("quest");
  pushChat("[支線] 「" + def.name + "」完成！" + (txt ? "獎勵：" + txt + "。" : ""));
  showToast("支線完成：「" + def.name + "」", 4600);
  persist(); renderHud(); renderTracker();
  if (typeof mx16CheckAch === "function") mx16CheckAch();
  return choiceText;
}
function mx18AdvanceSide(def, doneText) {
  var m = mx18(), st = m.side[def.id];
  if (!st) return;
  st.step++;
  st.escort = false;
  mx18Escort = null;
  if (st.step >= def.steps.length) { mx18CompleteSide(def, null); return; }
  var obj = mx18StepObj(def);
  pushChat("[支線] 「" + def.name + "」下一步：" + obj);
  showToast("支線下一步：" + obj, 4200);
  sfx("quest");
  persist(); renderTracker();
}
function mx18AcceptSide(def) {
  var m = mx18();
  m.side[def.id] = { step: 0, escort: false };
  m.pin = def.id;
  pushChat("[支線] 接咗「" + def.name + "」：" + mx18StepObj(def) +
    "（任務頁「支線」分頁有指導同前往掣，追蹤膠囊會跟住呢條支線。）");
  showToast("接咗支線：「" + def.name + "」", 4200);
  sfx("quest");
  persist(); renderTracker();
}
// ---- 支線對話（接任務／步驟／抉擇）----
function mx18SideDialogue(def, npcName, origFn) {
  var m = mx18(), st = m.side[def.id];
  var opts = [];
  if (!st && !mx18SideDone(def.id)) {
    if (char.level < def.lv) {
      // 未夠級支線唔擋 NPC 本職（例：Lv.7–10 搵阿月學金鐘）：有本職對話就行本職，
      // 冇先出等級提示。支線卡同「支」標記照舊提示等級。
      if (origFn) return false;
      openDialogue(def.giver, "「" + def.name + "」呢件事，要 Lv." + def.lv +
        " 先應付得嚟（你而家 Lv." + char.level + "）。練多陣再嚟搵我啦，唔好勉強。",
        [{ label: "知道啦", fn: closeDialogue }]);
      return true;
    }
    opts.push({ label: "接支線「" + def.name + "」", fn: function () {
      mx18AcceptSide(def);
      openDialogue(def.giver, "好，拜託你啦。第一步：" + mx18StepObj(def) +
        "。任務頁「支線」分頁隨時睇到進度，撳「前往」會自動行去目標附近。",
        [{ label: "出發", fn: closeDialogue }]);
    } });
    opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
    if (origFn) opts.splice(1, 0, { label: "講返原本嘅事", fn: origFn });
    openDialogue(def.giver + " · 支線", def.intro, opts);
    return true;
  }
  if (!st) return false;
  var step = mx18SideStep(def);
  if (!step || step.npc !== npcName || step.zone !== zone) return false;
  if (step.type === "choice") {
    step.choices.forEach(function (c, idx) {
      opts.push({ label: c.label, fn: function () {
        var txt = mx18CompleteSide(def, idx);
        openDialogue(npcName, txt || c.text, [{ label: "多謝", fn: closeDialogue }]);
      } });
    });
    opts.push({ label: "等我諗諗先", ghost: true, fn: closeDialogue });
    if (origFn) opts.splice(opts.length - 1, 0, { label: "講返原本嘅事", fn: origFn });
    openDialogue(npcName + " · 支線「" + def.name + "」", step.text, opts);
    return true;
  }
  if (step.type === "collect") {
    var have = matCount(step.mat);
    if (have >= step.n) {
      opts.push({ label: "交出" + MAT_DEFS[step.mat].name + " ×" + step.n, fn: function () {
        addMat(step.mat, -step.n);
        var last = st.step >= def.steps.length - 1;
        if (last) {
          mx18CompleteSide(def, null);
          openDialogue(npcName, step.text, [{ label: "多謝", fn: closeDialogue }]);
        } else {
          mx18AdvanceSide(def, step.text);
          openDialogue(npcName, step.text + "\n\n下一步：" + mx18StepObj(def),
            [{ label: "知道啦", fn: closeDialogue }]);
        }
      } });
    } else {
      opts.push({ label: "仲差 " + (step.n - have) + " 個，陣間返嚟", fn: closeDialogue });
    }
    if (origFn) opts.push({ label: "講返原本嘅事", fn: origFn });
    openDialogue(npcName + " · 支線「" + def.name + "」",
      step.obj + "。你而家有" + MAT_DEFS[step.mat].name + " " + have + "/" + step.n + "。" +
      (step.guide ? step.guide : ""), opts);
    return true;
  }
  if (step.type === "escort") {
    if (st.escort) {
      openDialogue(npcName, "我跟住你行㗎啦，去" + step.label + "啦，唔好走太遠呀。",
        [{ label: "跟實我", fn: closeDialogue }]);
      return true;
    }
    opts.push({ label: "開始護送去" + step.label, fn: function () {
      st.escort = true;
      mx18Escort = { questId: def.id, x: player.x - 60, y: player.y + 40, phase: 0,
        facing: "down", moving: false, name: step.npc, robe: step.robe || "#6e4a2f",
        sash: step.sash || "#f2d16b", zone: zone };
      persist(); renderTracker();
      pushChat("[支線] 開始護送" + step.npc + "去" + step.label + "，佢會跟住你行，唔好走太遠。");
      closeDialogue();
      showToast("護送開始：帶" + step.npc + "去" + step.label, 4200);
    } });
    opts.push({ label: "陣間先", ghost: true, fn: closeDialogue });
    if (origFn) opts.splice(1, 0, { label: "講返原本嘅事", fn: origFn });
    openDialogue(npcName + " · 支線「" + def.name + "」",
      step.obj + "。我跟住你行，你行到邊我跟到邊，去到" + step.label + "就搞掂。", opts);
    return true;
  }
  // talk / deliver
  opts.push({ label: "繼續", fn: function () {
    var last = st.step >= def.steps.length - 1;
    if (last) {
      mx18CompleteSide(def, null);
      openDialogue(npcName, step.text, [{ label: "多謝", fn: closeDialogue }]);
    } else {
      mx18AdvanceSide(def, step.text);
      openDialogue(npcName, step.text + "\n\n下一步：" + mx18StepObj(def),
        [{ label: "知道啦", fn: closeDialogue }]);
    }
  } });
  if (origFn) opts.push({ label: "講返原本嘅事", fn: origFn });
  openDialogue(npcName + " · 支線「" + def.name + "」", step.text, opts);
  return true;
}
// ---- 江湖人故事 ----
function mx18StoryState(id) {
  var m = mx18(); if (!m) return { stage: 0, active: false, base: 0, taskDone: false };
  if (!m.story[id] || typeof m.story[id] !== "object")
    m.story[id] = { stage: 0, active: false, base: 0, taskDone: false };
  var s = m.story[id];
  s.stage = Math.max(0, Math.min(3, Math.floor(Number(s.stage) || 0)));
  s.active = !!s.active; s.taskDone = !!s.taskDone;
  s.base = Math.max(0, Math.floor(Number(s.base) || 0));
  return s;
}
function mx18StoryTaskDone(id) {
  var def = MX18_STORIES[id]; if (!def) return false;
  var s = mx18StoryState(id);
  if (!s.active) return false;
  if (s.taskDone) return true;
  var ch = def.chapters[s.stage]; if (!ch) return false;
  var t = ch.task;
  if (t.type === "collect") return matCount(t.mat) >= t.n;
  if (t.type === "spar") return mx18().sparWins > s.base;
  if (t.type === "kills") return (mx16().stats.kills - s.base) >= t.n;
  if (t.type === "life") return ((mx16().stats.fish + mx16().stats.herb) - s.base) >= t.n;
  return false;
}
function mx18StoryTaskProg(id) {
  var def = MX18_STORIES[id], s = mx18StoryState(id);
  var ch = def && def.chapters[s.stage];
  if (!ch) return "";
  var t = ch.task;
  if (t.type === "collect") return MAT_DEFS[t.mat].name + " " + Math.min(matCount(t.mat), t.n) + "/" + t.n;
  if (t.type === "kills") return "打怪 " + Math.min(mx16().stats.kills - s.base, t.n) + "/" + t.n;
  if (t.type === "life") return "收穫 " + Math.min(mx16().stats.fish + mx16().stats.herb - s.base, t.n) + "/" + t.n;
  if (t.type === "spar") return mx18StoryTaskDone(id) ? "切磋已勝" : "未切磋勝出";
  return mx18StoryTaskDone(id) ? "已完成，返嚟交差" : "進行中";
}
// batch3b-15/16/17：故事章節表情（每章 [intro, outro]，按劇情揀；冇表嘅人／章節一律平靜）
var MX18_STORY_EXPR = {
  atie:       [["堅定", "微笑"], ["落淚", "堅定"], ["堅定", "大笑"]],
  qingyi:     [["平靜", "落淚"], ["負傷", "微笑"], ["平靜", "落淚"]],
  changqiang: [["堅定", "微笑"], ["平靜", "微笑"], ["堅定", "微笑"]],
  tiequan:    [["大笑", "大笑"], ["微笑", "堅定"], ["堅定", "大笑"]],
  xiaoyan:    [["平靜", "微笑"], ["戒備", "微笑"], ["堅定", "大笑"]],
  wuying:     [["戒備", "微笑"], ["平靜", "堅定"], ["平靜", "落淚"]],
  suwen:      [["平靜", "微笑"], ["微笑", "微笑"], ["戒備", "落淚"]],
  xuanseng:   [["平靜", "微笑"], ["堅定", "平靜"], ["平靜", "堅定"]],
  huashi:     [["平靜", "微笑"], ["平靜", "微笑"], ["平靜", "落淚"]],
  butou:      [["戒備", "堅定"], ["戒備", "堅定"], ["堅定", "微笑"]],
  taishanjianke: [["平靜", "微笑"], ["堅定", "微笑"], ["堅定", "微笑"]]
};
function mx18StoryExpr(id, stage, part) {
  var t = MX18_STORY_EXPR[id];
  return t && t[stage] ? t[stage][part] : "平靜";
}
function mx18StoryDialogue(id) {
  var def = companionDef(id), story = MX18_STORIES[id];
  if (!def || !story) return;
  var s = mx18StoryState(id), favor = mx16Comp(id).favor;
  var backOpt = { label: "返隊伍頁", ghost: true, fn: function () {
    closeDialogue(); mxPartyTab = "mates"; setPanel(true, "party"); renderPanel();
  } };
  if (s.stage >= 3) {
    mxExprSet(id, "微笑");
    openDialogue(def.name + " · 故事《" + story.title + "》",
      "故事已經講完。 " + def.name + "望住你：「有你呢個知己，江湖再大都唔孤單。」江湖羈絆被動生效中（每完成一位故事，攻擊同生命 +0.3%）。",
      [backOpt, { label: "告辭", fn: closeDialogue }]);
    return;
  }
  var ch = story.chapters[s.stage];
  if (s.active) {
    if (mx18StoryTaskDone(id)) {
      mxExprSet(id, mx18StoryExpr(id, s.stage, 1));
      openDialogue(def.name + " · " + ch.name, ch.outro, [
        { label: "完成呢一章 · 領獎勵", fn: function () {
          var t = ch.task;
          if (t.type === "collect") addMat(t.mat, -t.n);
          s.stage++; s.active = false; s.taskDone = false;
          var c = mx16Comp(id);
          var cFavorBefore = c.favor;
          c.favor = Math.min(100, c.favor + 3);
          if (typeof mxAnimFavorCheck === "function") mxAnimFavorCheck(id, cFavorBefore, c.favor);
          var reward = s.stage >= 3
            ? { skill: 150, mats: { luck_jade: 2, enh3: 1 } }
            : s.stage === 2 ? { skill: 80, mats: { enh2: 2 } }
            : { skill: 40, mats: { luck_jade: 1 } };
          var txt = mx18Grant(reward, "江湖人故事");
          var giftTxt = "";
          if (s.stage >= 3 && typeof mx15GiveGear === "function" && typeof mx15GearForLevel === "function") {
            var slot = def.role === "heal" ? "trinket" : "head";
            var g = mx15GiveGear(char, mx15GearForLevel(slot, Math.max(5, char.level)), 0);
            if (g) giftTxt = def.name + "送咗《" + GEAR_DEFS[g.def].name + "》入你背包做紀念！";
          }
          sfx("quest");
          pushChat("[江湖人故事] " + def.name + "《" + story.title + "》" + ch.name +
            "完成（" + s.stage + "/3），好感 +3。" + (txt ? "獎勵：" + txt + "。" : "") + giftTxt);
          showToast(def.name + "故事 " + s.stage + "/3 完成", 4600);
          persist(); renderHud();
          if (typeof mx16CheckAch === "function") mx16CheckAch();
          mxExprSet(id, s.stage >= 3 ? "大笑" : "微笑");
          openDialogue(def.name, (giftTxt ? giftTxt + "\n\n" : "") +
            (s.stage >= 3
              ? "《" + story.title + "》全篇完。江湖羈絆被動再加一層（攻擊同生命 +0.3%），稱號去角色頁「江湖志」裝備。"
              : "下一章要好感 " + MX18_STORY_FAVOR[s.stage] + " 先解鎖（你而家同" + def.name +
                "好感 " + c.favor + "）。贈禮、成功發動陣法技、並肩打怪都會加好感。"),
            [backOpt, { label: "多謝", fn: closeDialogue }]);
        } },
        backOpt
      ]);
    } else {
      openDialogue(def.name + " · " + ch.name,
        "進行中：" + ch.task.obj + "（" + mx18StoryTaskProg(id) + "）。" +
        (ch.task.guide ? ch.task.guide : "") +
        "做完返嚟隊伍頁撳「故事」交差，或者任務頁「江湖人故事」分頁睇進度。",
        [backOpt, { label: "知道啦", fn: closeDialogue }]);
    }
    return;
  }
  var needFavor = MX18_STORY_FAVOR[s.stage];
  if (favor < needFavor) {
    openDialogue(def.name + " · 故事《" + story.title + "》",
      ch.name + "要好感 " + needFavor + " 先解鎖（你而家同" + def.name + "好感 " + favor + "/100）。" +
      "加好感方法：隊伍頁贈禮（每日 3 次）、成功發動陣法技（出戰隊友好感 +1）、帶佢出戰打怪。好感越高，陣法同步窗口入面 NPC 跟撳越快（0.6–1.2 秒）。好感夠咗，返嚟撳「故事」就聽到新一章。",
      [backOpt, { label: "知道啦", fn: closeDialogue }]);
    return;
  }
  mxExprSet(id, mx18StoryExpr(id, s.stage, 0));
  mxAnimNext = id; // batch3b-20：故事章節開頭用影片頭像（冇影片自動靜態）
  openDialogue(def.name + " · " + ch.name, ch.intro, [
    { label: "接個人任務：" + ch.task.obj, fn: function () {
      s.active = true; s.taskDone = false;
      var t = ch.task;
      s.base = t.type === "spar" ? mx18().sparWins
        : t.type === "kills" ? mx16().stats.kills
        : t.type === "life" ? mx16().stats.fish + mx16().stats.herb : 0;
      persist();
      pushChat("[江湖人故事] " + def.name + " " + ch.name + "：" + t.obj + "。做完返隊伍頁交差。");
      showToast("故事任務：" + t.obj, 4600);
      closeDialogue();
    } },
    { label: "遲啲先", ghost: true, fn: closeDialogue },
    backOpt
  ]);
}
function mx18StoryDoneCount() {
  var m = mx18(); if (!m) return 0;
  return Object.keys(MX18_STORIES).filter(function (id) {
    return m.story[id] && m.story[id].stage >= 3;
  }).length;
}
// ---- 稱號（入成就表，江湖志自動有裝備掣）----
if (typeof MX16_ACH !== "undefined") {
  MX16_ACH.push(
    { id: "mx18side1", name: "熱心俠客", title: "熱心俠客", need: 1, unit: "支線完成",
      get: function () { var m = mx18(); return m ? Object.keys(m.sideDone).length : 0; } },
    { id: "mx18side4", name: "仗義行俠", title: "仗義行俠", need: 4, unit: "支線完成",
      get: function () { var m = mx18(); return m ? Object.keys(m.sideDone).length : 0; } },
    { id: "mx18side8", name: "人間煙火", title: "人間煙火", need: 8, unit: "支線完成",
      get: function () { var m = mx18(); return m ? Object.keys(m.sideDone).length : 0; } },
    { id: "mx18story1", name: "江湖知己", title: "江湖知己", need: 1, unit: "故事全篇",
      get: function () { return mx18StoryDoneCount(); } },
    { id: "mx18storyAll", name: "知己遍天下", title: "知己遍天下", need: 11, unit: "故事全篇",
      get: function () { return mx18StoryDoneCount(); } }
  );
}
// ---- 江湖羈絆被動：每完成一位故事，攻擊同生命 +0.3%（上限 11 位，滿級都有用）----
var mx18OrigDerived = derived;
derived = function (c) {
  var d = mx18OrigDerived(c);
  if (c === char && char) {
    var n = mx18StoryDoneCount();
    if (n > 0) {
      d.atk *= 1 + n * 0.003;
      d.maxHp = Math.round(d.maxHp * (1 + n * 0.003));
    }
  }
  return d;
};
// ---- 對話攔截：支線接取／步驟／故事搵人 ----
var mx18OrigTalkTo = talkTo;
talkTo = function (npc) {
  if (char && !dead && npc && npc.def && npc.def.name) {
    var name = npc.def.name;
    var origFn = function () { mx18OrigTalkTo(npc); };
    // 故事搵人任務
    var storyIds = Object.keys(MX18_STORIES);
    for (var i = 0; i < storyIds.length; i++) {
      var sid = storyIds[i], ss = mx18StoryState(sid);
      if (!ss.active || ss.taskDone) continue;
      var ch = MX18_STORIES[sid].chapters[ss.stage];
      if (ch && ch.task.type === "talkNpc" && ch.task.npc === name && ch.task.zone === zone) {
        ss.taskDone = true;
        persist();
        var cname = companionDef(sid).name;
        pushChat("[江湖人故事] " + cname + "嘅事問清楚啦，返隊伍頁同" + cname + "交差。");
        openDialogue(name + " · " + cname + "嘅事", ch.task.npcText,
          [{ label: "多謝，返去話" + cname + "知", fn: closeDialogue },
           { label: "講返原本嘅事", fn: origFn }]);
        return;
      }
    }
    // 支線：進行中步驟優先，其次未接
    var actives = mx18ActiveSides();
    for (var j = 0; j < actives.length; j++) {
      var step = mx18SideStep(actives[j]);
      if (step && step.npc === name && step.zone === zone &&
          mx18SideDialogue(actives[j], name, origFn)) return;
    }
    for (var k = 0; k < MX18_SIDE.length; k++) {
      var def = MX18_SIDE[k];
      if (mxQSideOk(def) && def.giver === name && def.zone === zone && !mx18SideState(def.id) &&
          !mx18SideDone(def.id) && mx18SideDialogue(def, name, origFn)) return;
    }
  }
  mx18OrigTalkTo(npc);
};
// ---- NPC 頭上標記：未接「支」、步驟目標「?」----
var mx18OrigNpcMark = npcMark;
npcMark = function (npc) {
  var orig = mx18OrigNpcMark(npc);
  if (!char || !npc || !npc.def) return orig;
  var name = npc.def.name;
  var actives = mx18ActiveSides();
  for (var i = 0; i < actives.length; i++) {
    var step = mx18SideStep(actives[i]);
    if (step && step.npc === name && step.zone === zone) return "?";
  }
  var storyIds = Object.keys(MX18_STORIES);
  for (var j = 0; j < storyIds.length; j++) {
    var ss = mx18StoryState(storyIds[j]);
    if (!ss.active || ss.taskDone) continue;
    var ch = MX18_STORIES[storyIds[j]].chapters[ss.stage];
    if (ch && ch.task.type === "talkNpc" && ch.task.npc === name && ch.task.zone === zone) return "?";
  }
  if (orig) return orig;
  for (var k = 0; k < MX18_SIDE.length; k++) {
    var def = MX18_SIDE[k];
    if (!mxQSideOk(def)) continue;
    if (def.giver === name && def.zone === zone && !mx18SideState(def.id) &&
        !mx18SideDone(def.id)) return "支";
  }
  return null;
};
// ---- 追蹤膠囊 + 任務標記：追蹤中支線優先 ----
function mx18PinnedDef() {
  var m = mx18(); if (!m || !m.pin) return null;
  var def = mx18SideDef(m.pin);
  return def && m.side[def.id] ? def : null;
}
var mx18SuppressPin = false;
var mx18OrigQuestText = questText;
questText = function () {
  var pin = char && !mx18SuppressPin ? mx18PinnedDef() : null;
  if (pin) return "支線「" + pin.name + "」：" + mx18StepObj(pin);
  var t = mx18OrigQuestText();
  if (!t && char) {
    var actives = mx18ActiveSides();
    if (actives.length) return "支線「" + actives[0].name + "」：" + mx18StepObj(actives[0]);
  }
  return t;
};
var mx18OrigQuestMark = (typeof questMarkPos === "function")
  ? questMarkPos : function () { return null; };
questMarkPos = function () {
  if (typeof mxGuideNavTarget !== "undefined" && mxGuideNavTarget) return mx18OrigQuestMark();
  var pin = char && !mx18SuppressPin ? mx18PinnedDef() : null;
  if (pin) return mx18StepTarget(pin);
  var mark = mx18OrigQuestMark();
  if (!mark && char) {
    var actives = mx18ActiveSides();
    if (actives.length) return mx18StepTarget(actives[0]);
  }
  return mark;
};
// ---- 切磋勝出：推進支線切磋步 + 故事切磋任務 ----
var mx18OrigEndSpar = mxEndSpar;
mxEndSpar = function (won) {
  mx18OrigEndSpar(won);
  if (!won || !char) return;
  mx18().sparWins++;
  mx18ActiveSides().slice().forEach(function (def) {
    var step = mx18SideStep(def);
    if (step && step.type === "spar") {
      pushChat("[支線] 「" + def.name + "」切磋完成！");
      var st = mx18SideState(def.id);
      if (st && st.step >= def.steps.length - 1) {
        mx18CompleteSide(def, null);
        openDialogue("支線「" + def.name + "」", step.text, [{ label: "多謝", fn: closeDialogue }]);
      } else {
        mx18AdvanceSide(def, step.text);
        openDialogue("支線「" + def.name + "」", step.text + "\n\n下一步：" + mx18StepObj(def),
          [{ label: "知道啦", fn: closeDialogue }]);
      }
    }
  });
  persist();
};
// ---- 護送跟隨者 + 調查點（畫面 + 移動 + 接近掣）----
var mx18Escort = null;
var mx18Btn = document.createElement("button");
mx18Btn.id = "mx18Btn"; mx18Btn.type = "button"; mx18Btn.className = "hidden";
document.body.appendChild(mx18Btn);
var mx18BtnAction = null;
mx18Btn.addEventListener("click", function () { if (mx18BtnAction) mx18BtnAction(); });
function mx18InvestigateTargets() {
  var out = [];
  mx18ActiveSides().forEach(function (def) {
    var step = mx18SideStep(def);
    if (step && step.type === "investigate" && step.zone === zone)
      out.push({ kind: "side", def: def, step: step, x: step.x, y: step.y, label: step.label });
  });
  Object.keys(MX18_STORIES).forEach(function (id) {
    var s = mx18StoryState(id);
    if (!s.active || s.taskDone) return;
    var ch = MX18_STORIES[id].chapters[s.stage];
    if (ch && ch.task.type === "visit" && ch.task.zone === zone)
      out.push({ kind: "story", id: id, ch: ch, x: ch.task.x, y: ch.task.y, label: ch.task.label });
  });
  return out;
}
function mx18DoInvestigate(t) {
  if (t.kind === "side") {
    var def = t.def, st = mx18SideState(def.id);
    if (!st) return;
    if (st.step >= def.steps.length - 1) {
      mx18CompleteSide(def, null);
      openDialogue("調查 · " + t.label, t.step.text, [{ label: "多謝", fn: closeDialogue }]);
    } else {
      mx18AdvanceSide(def, t.step.text);
      openDialogue("調查 · " + t.label, t.step.text + "\n\n下一步：" + mx18StepObj(def),
        [{ label: "知道啦", fn: closeDialogue }]);
    }
  } else {
    var s = mx18StoryState(t.id);
    s.taskDone = true;
    persist();
    var cname = companionDef(t.id).name;
    pushChat("[江湖人故事] " + t.label + "調查完成，返隊伍頁同" + cname + "交差。");
    openDialogue("故事調查 · " + t.label,
      "調查完成。返隊伍頁撳「故事」，同" + cname + "講返你見到嘅嘢。",
      [{ label: "知道啦", fn: closeDialogue }]);
  }
}
setInterval(function () {
  if (!char || screen !== "game" || dead) { mx18Btn.classList.add("hidden"); return; }
  // 護送移動
  var pinEscort = null;
  mx18ActiveSides().forEach(function (def) {
    var st = mx18SideState(def.id), step = mx18SideStep(def);
    if (st && st.escort && step && step.type === "escort") pinEscort = { def: def, step: step, st: st };
  });
  if (pinEscort && zone === pinEscort.step.zone && !dlgOpen && !panelOpen) {
    if (!mx18Escort || mx18Escort.questId !== pinEscort.def.id || mx18Escort.zone !== zone) {
      mx18Escort = { questId: pinEscort.def.id, x: player.x - 60, y: player.y + 40, phase: 0,
        facing: "down", moving: false, name: pinEscort.step.npc,
        robe: pinEscort.step.robe || "#6e4a2f", sash: pinEscort.step.sash || "#f2d16b", zone: zone };
      pushChat("[支線] " + pinEscort.step.npc + "跟返上嚟啦，帶佢去" + pinEscort.step.label + "。");
    }
    var e = mx18Escort;
    var dx = player.x - e.x, dy = player.y - e.y, dist = Math.hypot(dx, dy);
    if (dist > 640) { e.x = player.x - 60; e.y = player.y + 40; }
    else if (dist > 72) {
      var sp = Math.min(330, 150 + dist * 0.9) * 0.06;
      var nx = e.x + dx / dist * sp, ny = e.y + dy / dist * sp;
      if (!collides(nx, ny, 12, zone)) { e.x = nx; e.y = ny; }
      else if (!collides(nx, e.y, 12, zone)) e.x = nx;
      else if (!collides(e.x, ny, 12, zone)) e.y = ny;
      e.moving = true; e.phase += 0.32;
      e.facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    } else e.moving = false;
    var destD = Math.hypot(pinEscort.step.x - e.x, pinEscort.step.y - e.y);
    var playerD = Math.hypot(pinEscort.step.x - player.x, pinEscort.step.y - player.y);
    if (destD < 130 && playerD < 190 && !dlgOpen) {
      var def2 = pinEscort.def, step2 = pinEscort.step, st2 = pinEscort.st;
      mx18Escort = null;
      if (st2.step >= def2.steps.length - 1) {
        mx18CompleteSide(def2, null);
        openDialogue(step2.npc, step2.text, [{ label: "多謝", fn: closeDialogue }]);
      } else {
        mx18AdvanceSide(def2, step2.text);
        openDialogue(step2.npc, step2.text + "\n\n下一步：" + mx18StepObj(def2),
          [{ label: "知道啦", fn: closeDialogue }]);
      }
    }
  } else if (!pinEscort) mx18Escort = null;
  // 調查接近掣
  var show = null;
  if (!panelOpen && !dlgOpen && zone !== "arena") {
    var targets = mx18InvestigateTargets();
    for (var i = 0; i < targets.length; i++) {
      var t = targets[i];
      if (Math.hypot(t.x - player.x, t.y - player.y) < 150) { show = t; break; }
    }
  }
  if (show) {
    mx18Btn.textContent = (show.kind === "side" ? "調查 · " : "故事調查 · ") + show.label;
    mx18BtnAction = (function (tt) { return function () { mx18DoInvestigate(tt); }; })(show);
    mx18Btn.classList.remove("hidden");
  } else {
    mx18Btn.classList.add("hidden");
    mx18BtnAction = null;
  }
}, 60);
// 畫護送者 + 調查點標記（跟鏡頭 transform）
var mx18OrigFrame = frame;
frame = function (now) {
  mx18OrigFrame(now);
  if (!char || screen !== "game" || zone === "arena") return;
  var targets = mx18InvestigateTargets();
  var hasEscort = mx18Escort && mx18Escort.zone === zone;
  if (!targets.length && !hasEscort) return;
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  var scale = lastView.scale || 1;
  ctx.save();
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, -cam.x * dpr * scale, -cam.y * dpr * scale);
  targets.forEach(function (t) {
    var pulse = 1 + Math.sin(now / 300) * 0.12;
    ctx.strokeStyle = "#b03a24"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(t.x, t.y, 34 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "rgba(176,58,36,.16)";
    ctx.beginPath(); ctx.arc(t.x, t.y, 34 * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f7ecd2"; ctx.strokeStyle = "#86291a"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(t.x, t.y - 52, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b03a24";
    ctx.font = "900 15px 'Noto Serif TC','Songti TC',serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("查", t.x, t.y - 51);
  });
  if (hasEscort) {
    var e = mx18Escort;
    drawPersonNew(e.x, e.y, e.facing, e.phase, e.moving,
      npcLookFor(e.name, { robe: e.robe }),
      { robe: e.robe, sash: e.sash, skin: "#f2c79b", hair: "#2b2118" });
    drawNameTag(ctx, e.x, e.y - 82, e.name + "（護送中）", "#f2d16b", true);
  }
  ctx.restore();
};
// ---- 任務頁：支線 / 江湖人故事分頁 ----
function mx18QuestTabsHtml(cur) {
  var tabs = [["main", "主線", "quest"], ["side", "支線", "flag"], ["story", "江湖人故事", "party"],
    ["other", "其他進行中", "flag"], ["bounty", "懸賞", "bounty"], ["exam", "演武", "exam"],
    ["daily", "每日", "sun"]];
  var activeB = bountyDef(char.bounty.activeId);
  return mxPageHead("quest", "任務", "data-mxquesttab", tabs, cur,
    mxChip("char", "Lv." + char.level) +
    (activeB ? mxChip("bounty", "懸賞：" + activeB.name, "red") : mxChip("bounty", "未接懸賞", "dim")));
}
function mx18SideCardHtml(def) {
  var m = mx18(), st = m.side[def.id], done = m.sideDone[def.id];
  var status = done ? "已完成" : st ? "進行中 " + (st.step + 1) + "/" + def.steps.length
    : char.level >= def.lv ? "未接" : "Lv." + def.lv + " 解鎖";
  var rewardPreview = mx18RewardText(def.reward) +
    (def.steps.some(function (s) { return s.type === "choice"; }) ? "＋抉擇獎勵（揀唔同結局唔同）" : "");
  var body = "";
  if (done) {
    var lastStep = def.steps[def.steps.length - 1];
    body = '<div class="mxBDesc">已經完成' +
      (done.choice >= 0 && lastStep.choices ? "，你揀咗：「" + escapeHtml(lastStep.choices[done.choice].label) + "」" : "") +
      "。獎勵已經入袋。</div>";
  } else if (st) {
    var target = mx18StepTarget(def);
    body = '<div class="mxBDesc">而家一步：' + escapeHtml(mx18StepObj(def)) + "</div>" +
      '<div class="mxGuideLine">' + mxIcon("eye") + "<span>" +
      escapeHtml("去" + mxGuideZoneName(target.zone) + "搵「" + target.name + "」") + "</span>" +
      (mx18SideStep(def).type === "spar"
        ? mxGuideBtn({ kind: "map", zone: target.zone, label: "睇地圖" })
        : mxGuideBtn({ kind: "nav", zone: target.zone, x: target.x, y: target.y, name: target.name, label: "前往" })) +
      '<button class="mxBtn" type="button" data-mx18pin="' + def.id + '">' +
      mxIcon("nav") + (m.pin === def.id ? "追蹤中（撳取消）" : "追蹤呢條") + "</button></div>";
  } else {
    var giverPos = mx18NpcPos(def.zone, def.giver);
    body = '<div class="mxBDesc">' + escapeHtml(def.intro.slice(0, 72)) + "……</div>" +
      '<div class="mxGuideLine">' + mxIcon("eye") + "<span>" +
      escapeHtml("接任務：去" + mxGuideZoneName(def.zone) + "搵「" + def.giver + "」（頭上有「支」標記）") +
      "</span>" +
      mxGuideBtn({ kind: "nav", zone: def.zone, x: giverPos.x, y: giverPos.y, name: def.giver, label: "前往" }) +
      "</div>";
  }
  return '<div class="mxBounty' + (st ? " active" : "") + '">' +
    '<div class="mxBTop"><span class="mxBIco" style="background:' + def.color + '">' + mxIcon("flag") +
    '</span><div style="min-width:0"><div class="mxBName">' + escapeHtml(def.name) + "</div>" +
    '<div class="mxBMeta">Lv.' + def.lv + "+ · " + escapeHtml(mxGuideZoneName(def.zone)) + " · " +
    escapeHtml(def.giver) + " · " + def.steps.length + " 步 · " + status + "</div></div></div>" +
    body +
    '<div class="mxBFoot">' + mxChip("coin", rewardPreview || "獎勵") + "</div></div>";
}
function mx18SideHtml() {
  var m = mx18();
  var sides = MX18_SIDE.filter(mxQSideOk);
  var doneN = sides.filter(function (d) { return !!m.sideDone[d.id]; }).length;
  var html = mx18QuestTabsHtml("side");
  html += '<div class="mx16Strip"><span class="k">支線</span><span>完成 ' + doneN + "/" +
    sides.length + " 條 · 進行中 " + mx18ActiveSides().filter(mxQSideOk).length +
    " 條。未接支線嘅 NPC 頭上有「支」標記，撳「前往」自動行去佢附近（跨圖先搭馬車）。</span></div>";
  html += '<div class="mxBountyGrid" style="margin-top:calc(var(--u)*7px)">' +
    sides.map(mx18SideCardHtml).join("") + "</div>";
  html += mxGuideBlock("支線指導 · 點玩", [
    mxGuideRow("flag", "#b03a24", "接任務", "去各城搵頭上有「支」標記嘅 NPC 對話接支線；等級未夠會提示，唔會卡死。", null),
    mxGuideRow("nav", "#31556e", "追蹤同前往", "接咗之後追蹤膠囊會顯示支線目標；任務頁撳「前往」自動導航，撳「追蹤呢條」切換追蹤邊條。", null),
    mxGuideRow("eye", "#8a5a10", "調查／護送／切磋", "調查點有紅圈「查」標記，行近撳掣；護送時 NPC 會跟住你行，唔好走太遠；切磋去野外行近江湖人撳對話揀「切磋」，點到即止唔加惡名。", null),
    mxGuideRow("gem", "#7a3b6e", "抉擇分支", "有啲支線最後要揀結局，揀唔同獎勵唔同（銀兩／技能點／材料），揀咗冇得改，諗清楚先撳。", null)
  ], "", true);
  return html;
}
function mx18StoryCardHtml(def) {
  var story = MX18_STORIES[def.id], s = mx18StoryState(def.id);
  var recruited = m6().party.some(function (mem) { return mem.id === def.id; });
  var favor = mx16Comp(def.id).favor;
  var status = !recruited ? "未招募"
    : s.stage >= 3 ? "故事全篇完成"
    : s.active ? "第 " + (s.stage + 1) + " 章進行中 · " + mx18StoryTaskProg(def.id)
    : favor >= MX18_STORY_FAVOR[s.stage] ? "第 " + (s.stage + 1) + " 章可接"
    : "第 " + (s.stage + 1) + " 章要好感 " + MX18_STORY_FAVOR[s.stage];
  var ch = story.chapters[Math.min(s.stage, 2)];
  return '<div class="mxBounty' + (s.active ? " active" : "") + '">' +
    '<div class="mxBTop"><span class="mxBIco" style="background:' + def.robe + '">' + mxIcon("party") +
    '</span><div style="min-width:0"><div class="mxBName">' + escapeHtml(def.name) +
    "《" + escapeHtml(story.title) + "》</div>" +
    '<div class="mxBMeta">' + escapeHtml(def.desc) + " · 好感 " + favor + "/100 · 故事 " +
    s.stage + "/3 · " + status + "</div></div></div>" +
    '<div class="mxBar"><i style="width:' + favor + '%"></i></div>' +
    '<div class="mxBDesc">' + (recruited
      ? escapeHtml(s.stage >= 3 ? "故事講完，江湖羈絆被動生效中。" : ch.name + "：" + ch.task.obj)
      : "Lv." + def.lvReq + " + " + def.cost + " 文，去鄭州招賢館／開封招募使度招募。") + "</div>" +
    (recruited
      ? '<div class="mxGuideLine">' + mxIcon("eye") + "<span>" +
        escapeHtml(s.active ? (mx18StoryTaskDone(def.id) ? "任務做完，撳「故事」交差領獎。" : "做完任務返嚟撳「故事」交差。")
          : s.stage >= 3 ? "去角色頁「江湖志」人物誌睇記錄。" : "撳「故事」聽新一章同接個人任務。") +
        '</span><button class="mxBtn primary" type="button" data-mx18story="' + def.id + '">' +
        mxIcon("party") + "故事</button></div>"
      : "") + "</div>";
}
function mx18StoryHtml() {
  var html = mx18QuestTabsHtml("story");
  html += '<div class="mx16Strip"><span class="k">江湖人故事</span><span>完成 ' +
    mx18StoryDoneCount() + "/11 位全篇 · 江湖羈絆被動：攻擊同生命 +" +
    (mx18StoryDoneCount() * 0.3).toFixed(1) + "%（每完成一位 +0.3%）。好感 5／25／50 解鎖三章。</span></div>";
  html += '<div class="mxBountyGrid" style="margin-top:calc(var(--u)*7px)">' +
    COMPANION_DEFS.map(mx18StoryCardHtml).join("") + "</div>";
  html += mxGuideBlock("故事指導 · 好感點升", [
    mxGuideRow("party", "#2e7d74", "贈禮", "隊伍頁「隊友」分頁贈禮，每位每日 3 次：金瘡藥 +3、藥草／河魚 +4、500 文 +2。", { kind: "tab", tab: "party" }),
    mxGuideRow("bolt", "#b03a24", "陣法聚氣同並肩作戰", "全隊留喺隊長聚氣圈（半徑 260）內約 8 秒儲滿，陣法技掣高亮，第一位撳掣開 3 秒窗口，全隊撳齊先發動，逾時失敗清零重儲；成功發動出戰隊友好感 +1，NPC 按好感 0.6–1.2 秒自動跟撳。帶隊友出戰打怪，每 15 隻好感 +1。隊伍最多 3 人（你 + 2 位出戰），後備都可以贈禮升好感。", null),
    mxGuideRow("sun", "#c9930a", "獎勵", "每章俾技能點同材料，第三章有禮物裝備；全篇完成解鎖稱號，仲有江湖羈絆被動，滿級都有用。人物誌喺角色頁「江湖志」。", null)
  ], "", true);
  return html;
}
var mx18OrigQuestHtml = mxQuestHtml;
mxQuestHtml = function () {
  if (char && mxQuestTab === "side") return mx18SideHtml();
  if (char && mxQuestTab === "story") return mx18StoryHtml();
  mx18SuppressPin = true;
  var html;
  try { html = mx18OrigQuestHtml(); } finally { mx18SuppressPin = false; }
  if (!char) return html;
  var extra = '<button class="mxSubTab" type="button" data-mxquesttab="side" aria-pressed="false">' +
    mxIcon("flag") + '支線</button>' +
    '<button class="mxSubTab" type="button" data-mxquesttab="story" aria-pressed="false">' +
    mxIcon("party") + "江湖人故事</button>";
  return html.replace(/(data-mxquesttab="other"[^>]*>[\s\S]*?<\/button>)/, "$1" + extra);
};
// ---- 隊伍頁：故事掣 ----
var mx18OrigPartyHtml = mxPartyHtml;
mxPartyHtml = function () {
  var html = mx18OrigPartyHtml();
  if (!char || mxPartyTab !== "mates" || !char.m6.party.length) return html;
  // batch3b-22：故事改整齊兩欄格仔——名／故事名／進度／狀態標籤分明，
  // 可接同進行中排前突出，唔再係一牆掣。
  var items = char.m6.party.map(function (member) {
    var def = companionDef(member.id), story = MX18_STORIES[member.id];
    if (!def || !story) return null;
    var s = mx18StoryState(member.id), favor = mx16Comp(member.id).favor;
    var state, rank, tag;
    if (s.stage >= 3) { state = "done"; rank = 3; tag = "全篇完成 ✓"; }
    else if (s.active) {
      state = "active"; rank = 0;
      tag = mx18StoryTaskDone(member.id) ? "可交差" : "進行中 " + mx18StoryTaskProg(member.id);
    } else if (favor >= MX18_STORY_FAVOR[s.stage]) {
      state = "ready"; rank = 0; tag = "新章可接";
    } else {
      state = "locked"; rank = 2;
      tag = "好感 " + favor + "/" + MX18_STORY_FAVOR[s.stage] + " 解鎖";
    }
    var chapter = s.stage >= 3 ? "三章講完，江湖羈絆生效中"
      : story.chapters[s.stage].name;
    return { id: member.id, def: def, story: story, s: s, favor: favor,
      state: state, rank: rank, tag: tag, chapter: chapter };
  }).filter(Boolean);
  items.sort(function (a, b) {
    return a.rank - b.rank || b.favor - a.favor;
  });
  var readyN = items.filter(function (x) { return x.state === "ready" || x.state === "active"; }).length;
  var rows = items.map(function (x) {
    return '<button type="button" class="mxStoryRow ' + x.state +
      '" data-mx18story="' + x.id + '" aria-label="' +
      escapeHtml(x.def.name + "故事《" + x.story.title + "》，" + x.tag) + '">' +
      '<span class="mxStoryName">' + escapeHtml(x.def.name) + "</span>" +
      '<span class="mxStoryTitle">《' + escapeHtml(x.story.title) + "》· " +
      escapeHtml(x.chapter) + "</span>" +
      '<span class="mxTag22 ' + x.state + '">' + escapeHtml(x.tag) + "</span>" +
      '<span class="mxStoryMeta">故事 ' + x.s.stage + "/3 · 好感 " + x.favor + "/100</span>" +
      "</button>";
  }).join("");
  return html + '<div class="mx22Sec">江湖人故事' +
    '<span class="mx22SecSub">' + (readyN ? readyN + " 位有新章／進行中" : "好感 5／25／50 解鎖三章") +
    '</span></div><div class="mx16Card mxStoryBox">' +
    '<div class="d">完成俾技能點、材料、禮物同稱號，仲有江湖羈絆被動。' +
    "撳一位聽故事／交差；贈禮升好感喺上面隊友卡。</div>" +
    '<div class="mxStoryGrid">' + rows + "</div></div>";
};
// ---- 江湖志：人物誌 ----
function mx18PeopleHtml() {
  // batch3b-22：人物誌卡分行——名＋狀態標籤一行、定位一行、好感／故事一行
  var html = '<div class="mx22Sec" data-mx22sec="people">人物誌 · 江湖人' +
    '<span class="mx22SecSub">故事全篇 ' + mx18StoryDoneCount() + '/11 位</span></div>' +
    '<div class="mx16Strip"><span class="k">江湖羈絆</span><span>攻擊同生命 +' +
    (mx18StoryDoneCount() * 0.3).toFixed(1) +
    "%。好感 5／25／50 解鎖故事三章，隊伍頁撳「故事」聽同交差。</span></div>" +
    '<div class="mx16Grid" style="margin-top:calc(var(--u)*7px)">';
  COMPANION_DEFS.forEach(function (def) {
    var story = MX18_STORIES[def.id], s = mx18StoryState(def.id);
    var recruited = m6().party.some(function (mem) { return mem.id === def.id; });
    var favor = mx16Comp(def.id).favor;
    var dots = [0, 1, 2].map(function (i) { return i < s.stage ? "●" : "○"; }).join("");
    var exprFace = recruited && typeof mxAnimHtml === "function"
      ? mxAnimHtml(def.id, "mxAnimPeople", "mxExprMini") : "";
    var state = !recruited ? ["locked", "未招募"]
      : s.stage >= 3 ? ["done", "全篇完成"]
      : s.active ? ["active", story.chapters[s.stage].name + "進行中"]
      : favor >= MX18_STORY_FAVOR[s.stage] ? ["ready", story.chapters[s.stage].name + "可接"]
      : ["locked", "下一章要好感 " + MX18_STORY_FAVOR[s.stage]];
    html += '<div class="mx16Card mxPeopleCard' + (s.stage >= 3 ? " done" : "") + '">' +
      '<div class="mxPeopleTop">' + exprFace + '<div class="mxPeopleTx">' +
      '<div class="t">' + (recruited
        ? escapeHtml(def.name) + "《" + escapeHtml(story.title) + "》"
        : "？？？（未招募）") +
      '<span class="mxTag22 ' + state[0] + '">' + escapeHtml(state[1]) + "</span></div>" +
      '<div class="d mxPeopleRole">' + (recruited
        ? escapeHtml(def.desc) + " · " + WEAPON_TYPES[def.weapon].name
        : "Lv." + def.lvReq + " + " + def.cost + " 文招募（鄭州招賢館／開封招募使）") +
      "</div>" +
      '<div class="d mxPeopleFavor">' + (recruited
        ? "好感 " + favor + "/100 · 故事 " + dots + " " + s.stage + "/3" +
          (s.active ? " · " + mx18StoryTaskProg(def.id)
            : state[0] === "ready" ? " · 去隊伍頁撳「故事」" : "")
        : escapeHtml(def.desc) + "，招募之後先知佢嘅故事。") +
      "</div></div></div>" +
      (recruited ? '<div class="mxBar"><i style="width:' + favor + '%"></i></div>' : "") +
      "</div>";
  });
  html += "</div>";
  var heroFavor = (char.mx15 && char.mx15.heroFavor) || {};
  var heroNames = Object.keys(heroFavor).filter(function (n) { return heroFavor[n] > 0; });
  if (heroNames.length) {
    html += '<div class="mx22Sec">野外江湖人好感</div>' +
      '<div class="mx16Strip"><span>' + heroNames.map(function (n) {
        return escapeHtml(n) + " 好感 " + heroFavor[n];
      }).join(" · ") + "。贈禮／切磋／請教都會加好感，好感高有回禮。</span></div>";
  }
  var doneN = Object.keys(mx18().sideDone).length;
  html += '<div class="mx16Strip" style="margin-top:calc(var(--u)*8px)">' +
    '<span class="k">支線記錄</span><span>完成 ' + doneN + "/" +
    MX18_SIDE.length + " 條：" +
    MX18_SIDE.map(function (d) {
      return (mx18SideDone(d.id) ? "✓ " : mx18SideState(d.id) ? "… " : "○ ") + escapeHtml(d.name);
    }).join(" · ") + "。任務頁「支線」分頁有指導同前往。</span></div>";
  return html;
}
var mx18OrigLifeHtml = mx16LifeHtml;
mx16LifeHtml = function () {
  var html = mx18OrigLifeHtml();
  if (!char) return html;
  return html + mx18PeopleHtml();
};
// ---- 掣：故事 / 追蹤 ----
document.addEventListener("click", function (e) {
  if (!char || !e.target.closest) return;
  var storyBtn = e.target.closest("[data-mx18story]");
  if (storyBtn) {
    e.preventDefault(); e.stopPropagation();
    sfx("click");
    setPanel(false);
    mx18StoryDialogue(storyBtn.getAttribute("data-mx18story"));
    return;
  }
  var pinBtn = e.target.closest("[data-mx18pin]");
  if (pinBtn) {
    e.preventDefault(); e.stopPropagation();
    sfx("click");
    var m = mx18(), id = pinBtn.getAttribute("data-mx18pin");
    m.pin = m.pin === id ? null : id;
    persist(); renderTracker(); renderPanel();
    showToast(m.pin ? "追蹤支線：「" + mx18SideDef(id).name + "」，追蹤膠囊跟住呢條行"
      : "取消追蹤支線", 3200);
  }
}, true);
// ---- 設定頁說明 ----
(function mx18Notes() {
  var sec = document.getElementById("settingsSection");
  if (!sec || document.getElementById("mx18Notes")) return;
  var scroll = sec.querySelector(":scope > .mxScroll") || sec;
  var box = document.createElement("details");
  box.className = "mxBalanceBox"; box.id = "mx18Notes";
  box.innerHTML = "<summary>本輪內容（新支線／江湖人故事）</summary><table>" +
    "<tr><td>支線</td><td>8 條分佈蘭州／玉門／鄭州／開封／南戴河／少林／泰山／白馬寺，每條 3–4 步：搵人、送信、調查、護送、切磋、收集、抉擇分支。未接 NPC 頭上有「支」標記，任務頁「支線」分頁有指導同前往。</td></tr>" +
    "<tr><td>江湖人故事</td><td>11 位隊友各有 3 章背景故事，好感 5／25／50 解鎖對話同個人任務；完成俾技能點、材料、禮物、稱號同江湖羈絆被動（每位攻擊／生命 +0.3%）。</td></tr>" +
    "<tr><td>人物誌</td><td>角色頁「江湖志」新增人物誌：已識江湖人、好感、故事進度、野外江湖人好感同支線記錄。</td></tr>" +
    "<tr><td>影片頭像</td><td>十一位江湖人全有影片頭像：人物誌、招募確認、故事章節開頭、好感升級會眨眼微笑（淡山水背景）；日常對話維持靜態表情。設定「頭像動畫」可關，關咗唔下載影片。</td></tr>" +
    "<tr><td>平衡</td><td>獎勵以稱號、材料、技能點、收藏為主，唔出超模裝備；滿級做支線同故事都有用。存檔、隊伍 3 人、水墨介面、75%/60% 不變。</td></tr>" +
    "</table>";
  scroll.appendChild(box);
})();
// ---- 樣式（水墨宣紙，唔郁 75%/60%）----
(function mx18Style() {
  var st = document.createElement("style");
  st.textContent =
    "#mx18Btn{position:absolute;bottom:calc(var(--safeB) + var(--u)*186px);left:50%;transform:translateX(-50%);" +
    "z-index:32;padding:calc(var(--u)*9px) calc(var(--u)*18px);border-radius:999px;cursor:pointer;" +
    "background:linear-gradient(180deg,#f7ecd2,#e8d9b8);color:#2b2118;border:1.5px solid #b03a24;" +
    "font-family:var(--kai);font-weight:900;font-size:calc(var(--u)*15px);" +
    "box-shadow:0 4px 14px rgba(43,33,24,.4)}" +
    "body.panel-open #mx18Btn,body.chat-open #mx18Btn{display:none!important}" +
    "button[data-mxquesttab]{flex:0 1 auto!important;font-size:calc(var(--u)*13px)!important;" +
    "padding:0 calc(var(--u)*7px)!important}";
  document.head.appendChild(st);
})();
window.__mx18 = {
  sideCount: function () { return MX18_SIDE.length; },
  storyCount: function () { return Object.keys(MX18_STORIES).length; },
  state: function () { return char ? JSON.parse(JSON.stringify(mx18())) : null; },
  active: function () { return mx18ActiveSides().map(function (d) { return d.id; }); },
  done: function () { return char ? Object.keys(mx18().sideDone) : []; },
  storyDone: function () { return mx18StoryDoneCount(); },
  pin: function () { return char ? mx18().pin : null; },
  escort: function () { return !!mx18Escort; }
};

// ================= batch3b-22：介面清晰化（捲動／對話底欄）=================
// 江湖志分區跳轉：固定表頭下，內容區自己捲去分區標題，第一行完整顯示。
document.addEventListener("click", function (e) {
  var t = e.target && e.target.closest && e.target.closest("[data-mx22jump]");
  if (!t) return;
  var key = t.getAttribute("data-mx22jump");
  var sec = document.querySelector('[data-mx22sec="' + key + '"]');
  var sc = sec && sec.closest(".mxScroll");
  if (!sec || !sc) return;
  e.preventDefault();
  sfx("click");
  var top = sec.offsetTop - sc.offsetTop;
  // offsetParent 可能唔係捲動區，逐層計返相對位置
  var node = sec, acc = 0;
  while (node && node !== sc) { acc += node.offsetTop; node = node.offsetParent; }
  if (node === sc) top = acc;
  sc.scrollTo({ top: Math.max(0, top - 2), behavior: "smooth" });
});
// NPC 對話：多選項／長選項用高版面（改長闊比例，唔壓字），
// 離開掣搬入固定底欄，選項區自己捲，卡高跟內容。
var mx22OrigOpenDialogue = openDialogue;
openDialogue = function (name, text, options) {
  mx22OrigOpenDialogue(name, text, options);
  var dlg = $("dialogue"), box = $("dlgOpts");
  if (!dlg || !box) return;
  var opts = Array.isArray(options) ? options : [];
  var longOpt = opts.some(function (o) { return (o.label || "").length > 26; });
  dlg.classList.toggle("mxDlgTall", opts.length > 3 || longOpt);
  box.scrollTop = 0;
  if (dlg.classList.contains("mxDlgShop") || opts.length <= 3) return;
  if (dlg.querySelector(".mxDlgFoot")) return;
  var exitBtn = null;
  Array.prototype.forEach.call(box.children, function (btn) {
    if (/^(離開|告辭|返去|唔買|走先)$/.test((btn.getAttribute("aria-label") || "").trim()))
      exitBtn = btn;
  });
  if (!exitBtn) return;
  var foot = document.createElement("div");
  foot.className = "mxDlgFoot";
  foot.appendChild(exitBtn);
  dlg.appendChild(foot);
};

// ===== batch3b-25 收尾：玩家受擊後仰繪製＋探針接口 =====
var mxFx2OrigDrawCharacter = drawCharacter;
drawCharacter = function (ctx2, x, y, facing, phase, moving, running, style) {
  if (mxPlayerLeanT > 0 && char && screen === "game" &&
      Math.abs(x - player.x) < 1.5 && Math.abs(y - player.y) < 1.5) {
    var lk = Math.sin(Math.min(1, mxPlayerLeanT / 0.26) * Math.PI);
    var ldx = Math.cos(mxPlayerLeanAng || 0);
    ctx2.save();
    ctx2.translate(x + ldx * 8 * lk, y);
    ctx2.rotate(ldx * 0.07 * lk);
    ctx2.translate(-x, -y);
    mxFx2OrigDrawCharacter(ctx2, x, y, facing, phase, moving, running, style);
    ctx2.restore();
  } else {
    mxFx2OrigDrawCharacter(ctx2, x, y, facing, phase, moving, running, style);
  }
};
window.__mxFx2 = {
  state: function () {
    return {
      version: window.BUILD_VERSION,
      telegraphs: mxTele.map(function (t) {
        return { shape: t.shape, x: Math.round(t.x), y: Math.round(t.y),
          r: t.r || null, len: t.len || null, width: t.width || null,
          angle: t.angle != null ? Math.round(t.angle * 100) / 100 : null,
          t: Math.round(t.t * 100) / 100, dur: t.dur,
          src: t.src ? t.src.name : null, raw: Math.round(t.raw),
          playerInside: mxTeleContains(t, player.x, player.y) };
      }),
      windups: mxFxWindups.map(function (w) {
        return { sid: w.sid, hostile: !!w.hostile, color: w.color,
          t: Math.round(w.t * 100) / 100, dur: w.dur,
          follow: w.follow ? { x: Math.round(w.follow.x), y: Math.round(w.follow.y) } : "player" };
      }),
      effects: effects.map(function (e) {
        return e.kind + ":" + (e.form || "") + (e.hostile ? ":hostile" : "") + ":" + (e.color || "");
      }),
      particles: particles.length, particleCap: mxFxCap(),
      playerLeanT: Math.round(mxPlayerLeanT * 100) / 100,
      pacing: mxPacingState(),
      hp: char ? Math.round(char.hp) : null,
      mates: (char && char.m6 ? activeParty() : []).map(function (member) {
        var rt = partyRuntime.members[member.id];
        var def = companionDef(member.id);
        return { id: member.id, robe: def ? def.robe : null,
          atkN: rt ? (rt.mxAtkN || 0) : null, hp: rt ? Math.round(rt.hp) : null };
      })
    };
  },
  bossTele: function (shape) {
    var boss = monsters.filter(function (m) { return m.boss && !m.dead; })[0] ||
      monsters.filter(function (m) { return !m.dead; })[0];
    if (!boss) return null;
    boss.aggro = true;
    var ang = Math.atan2(player.y - boss.y, player.x - boss.x);
    if (shape === "fan") mxTeleAdd({ shape: "fan", x: boss.x, y: boss.y, r: 225,
      half: 0.68, angle: ang, dur: 0.8, src: boss, raw: boss.atk * 1.5, label: "探針扇形" });
    else if (shape === "line") mxTeleAdd({ shape: "line", x: boss.x, y: boss.y,
      len: 360, width: 96, angle: ang, dur: 0.7, src: boss, raw: boss.atk * 1.5, label: "探針直線" });
    else mxTeleAdd({ shape: "circle", x: player.x, y: player.y, r: 140, dur: 0.95,
      src: boss, raw: boss.atk * 1.5, label: "探針紅圈" });
    return boss.name;
  },
  pacing: function () { return mxPacingState(); },
  formReady: function () { mxForm.energy = 100; mxForm.phase = "ready"; mxFormBtn(); },
  formTap: function () { mxFormPlayerTap(); }
};


// ================= batch3b-27：甲乙組版面修（丙組唔郁） =================
// 甲：地圖圖例唔切＋方向直觀、打造入主分頁、鐵匠買石停留分頁、面板統一。
// 乙：江湖志／設定真子分頁、任務 7→4、地圖合頁、背包一行、招募左清單右詳情、
//     大畫面面板跟高度放大（CSS）。存檔／數值／節奏／特效／自動規則一律唔郁。
function mx27Parse(html) {
  var d = document.createElement("div");
  d.innerHTML = html;
  return d;
}
function mx27TabBtn(attr, val, icon, label, cur) {
  return '<button class="mxSubTab" type="button" ' + attr + '="' + val +
    '" aria-pressed="' + String(cur === val) + '">' + mxIcon(icon) + label + "</button>";
}

// ---- 任務：7 個子分頁合併做 4 個（主線／支線／懸賞／日常・演武）----
// 內層內容全部保留：支線頁內切 支線|江湖人故事|其他進行中；日常頁內切 每日|演武。
var mx27OrigQuestHtml = mxQuestHtml;
mxQuestHtml = function () {
  var html = mx27OrigQuestHtml();
  if (!char) return html;
  var group = (mxQuestTab === "side" || mxQuestTab === "story" || mxQuestTab === "other")
    ? "side" : (mxQuestTab === "daily" || mxQuestTab === "exam") ? "daily" : mxQuestTab;
  var doc = mx27Parse(html);
  var tabs = doc.querySelector(".mxPageHead .mxPageTabs");
  if (tabs) {
    tabs.innerHTML =
      mx27TabBtn("data-mxquesttab", "main", "quest", "主線", group) +
      mx27TabBtn("data-mxquesttab", "side", "flag", "支線", group) +
      mx27TabBtn("data-mxquesttab", "bounty", "bounty", "懸賞", group) +
      mx27TabBtn("data-mxquesttab", "daily", "sun", "日常・演武", group);
  }
  var inner = "";
  if (group === "side") {
    inner = '<div class="mxStickyTabs mx27InnerTabs"><span class="lab">支線內容</span>' +
      '<span class="mxSubTabs">' +
      mx27TabBtn("data-mxquesttab", "side", "flag", "支線", mxQuestTab) +
      mx27TabBtn("data-mxquesttab", "story", "party", "江湖人故事", mxQuestTab) +
      mx27TabBtn("data-mxquesttab", "other", "quest", "其他進行中", mxQuestTab) +
      "</span></div>";
  } else if (group === "daily") {
    inner = '<div class="mxStickyTabs mx27InnerTabs"><span class="lab">日常內容</span>' +
      '<span class="mxSubTabs">' +
      mx27TabBtn("data-mxquesttab", "daily", "sun", "每日", mxQuestTab) +
      mx27TabBtn("data-mxquesttab", "exam", "exam", "演武", mxQuestTab) +
      "</span></div>";
  }
  if (inner) {
    var head = doc.querySelector(".mxPageHead");
    if (head) head.insertAdjacentHTML("afterend", inner);
  }
  return doc.innerHTML;
};

// ---- 地圖：路線＋地點詳情合一頁（左格右詳情），圖例固定底部 ----
// 路線一律左至右、序號＋箭頭，唔再第二行右至左。
var mx27OrigMapHtml = mxMapHtml;
mxMapHtml = function () {
  if (!char) return mx27OrigMapHtml();
  if (mxMapTab === "elem") {
    var elemDoc = mx27Parse(mx27OrigMapHtml());
    var elemTabs = elemDoc.querySelector(".mxPageHead .mxPageTabs");
    if (elemTabs) elemTabs.innerHTML =
      mx27TabBtn("data-mxmaptab", "route", "map", "路線・詳情", "elem") +
      mx27TabBtn("data-mxmaptab", "elem", "orb", "五行相剋", "elem");
    return elemDoc.innerHTML;
  }
  mxMapTab = "route";
  var routeDoc = mx27Parse(mx27OrigMapHtml());
  mxMapTab = "detail";
  var detailDoc = mx27Parse(mx27OrigMapHtml());
  mxMapTab = "route";
  var head = routeDoc.querySelector(".mxPageHead");
  var headTabs = head ? head.querySelector(".mxPageTabs") : null;
  if (headTabs) headTabs.innerHTML =
    mx27TabBtn("data-mxmaptab", "route", "map", "路線・詳情", "route") +
    mx27TabBtn("data-mxmaptab", "elem", "orb", "五行相剋", "route");
  var explore = routeDoc.querySelector(".mx16Strip");
  var nodes = Array.prototype.slice.call(routeDoc.querySelectorAll("[data-mxmapsel]"));
  nodes.sort(function (a, b) {
    return ROUTE_ZONES.indexOf(a.getAttribute("data-mxmapsel")) -
      ROUTE_ZONES.indexOf(b.getAttribute("data-mxmapsel"));
  });
  nodes.forEach(function (node, i) {
    var no = document.createElement("span");
    no.className = "mx27NodeNo";
    no.textContent = (i + 1) + "/" + nodes.length;
    node.insertBefore(no, node.firstChild);
    node.setAttribute("aria-label",
      "第 " + (i + 1) + " 站：" + (node.getAttribute("aria-label") || ""));
  });
  var routeGrid = document.createElement("div");
  routeGrid.className = "mx27Route";
  nodes.forEach(function (node) { routeGrid.appendChild(node); });
  var legendStrip = routeDoc.querySelector(".mxMapStrip");
  var detailCard = detailDoc.querySelector(".mxMapDetail");
  var detailStrip = detailDoc.querySelector(".mxMapStrip");
  if (detailCard) {
    Array.prototype.forEach.call(detailCard.querySelectorAll("[data-mxmaptab]"),
      function (b) { b.remove(); });
  }
  var out = document.createElement("div");
  if (head) out.appendChild(head);
  var grid = document.createElement("div");
  grid.className = "mx27MapGrid";
  var left = document.createElement("div");
  left.className = "mx27MapLeft";
  if (explore) left.appendChild(explore);
  left.appendChild(routeGrid);
  var right = document.createElement("div");
  right.className = "mx27MapRight";
  if (detailCard) right.appendChild(detailCard);
  if (detailStrip) right.appendChild(detailStrip);
  grid.appendChild(left);
  grid.appendChild(right);
  out.appendChild(grid);
  var legend = document.createElement("div");
  legend.className = "mx27MapLegend";
  legend.setAttribute("data-mx27legend", "1");
  legend.innerHTML = '<span class="k">圖例</span>' +
    '<span class="mxNote">路線由左至右，序號跟住行；下一行由左邊繼續。撳節點右邊即睇詳情。</span>';
  if (legendStrip) {
    Array.prototype.slice.call(legendStrip.childNodes).forEach(function (node) {
      legend.appendChild(node);
    });
  }
  out.appendChild(legend);
  return out.innerHTML;
};

// ---- 江湖志：章節掣改真正子分頁（稱號／成就／探索／人物誌）----
var mx27LifeTab = "title";
var mx27OrigLifeHtml = mx16LifeHtml;
mx16LifeHtml = function () {
  var html = mx27OrigLifeHtml();
  if (!char) return html;
  var doc = mx27Parse(html);
  var panes = { title: [], ach: [], explore: [], people: [] };
  var cur = "title";
  Array.prototype.slice.call(doc.childNodes).forEach(function (node) {
    if (node.nodeType === 1 && node.classList.contains("mx22Jump")) return;
    if (node.nodeType === 1 && node.getAttribute("data-mx22sec")) {
      cur = node.getAttribute("data-mx22sec");
      if (!panes[cur]) cur = "title";
    }
    if (node.nodeType === 1 && node.classList.contains("mxSrcBtn")) {
      panes.ach.push(node);
      return;
    }
    panes[cur].push(node);
  });
  if (!panes[mx27LifeTab]) mx27LifeTab = "title";
  var bar = '<div class="mx27InnerTabs mx27LifeTabs"><span class="lab">江湖志</span>' +
    '<span class="mxSubTabs">' +
    mx27TabBtn("data-mx27life", "title", "sun", "稱號", mx27LifeTab) +
    mx27TabBtn("data-mx27life", "ach", "check", "成就", mx27LifeTab) +
    mx27TabBtn("data-mx27life", "explore", "map", "探索", mx27LifeTab) +
    mx27TabBtn("data-mx27life", "people", "party", "人物誌", mx27LifeTab) +
    "</span></div>";
  var body = document.createElement("div");
  panes[mx27LifeTab].forEach(function (node) { body.appendChild(node); });
  return bar + body.innerHTML;
};
document.addEventListener("click", function (e) {
  var t = e.target && e.target.closest && e.target.closest("[data-mx27life]");
  if (!t) return;
  mx27LifeTab = t.getAttribute("data-mx27life");
  mxScrollReset = true;
  sfx("click");
  renderPanel();
});

// ---- 背包：篩選＋排序合成一行 ----
var mx27OrigBagHtml = mxBagHtml;
mxBagHtml = function () {
  var html = mx27OrigBagHtml();
  if (!char) return html;
  var doc = mx27Parse(html);
  var head = doc.querySelector(".mxPageHead");
  var tabs = head ? head.querySelector(".mxPageTabs") : null;
  var sortBtn = doc.querySelector("[data-bagsort]");
  if (head && tabs && sortBtn) {
    head.classList.add("mx27BagHead");
    sortBtn.classList.add("mx27BagSort");
    tabs.appendChild(sortBtn);
    var sticky = doc.querySelector(".mxStickyTabs");
    if (sticky && !sticky.children.length) sticky.remove();
  }
  return doc.innerHTML;
};

// ---- 招募：左清單右詳情（隊友頁唔大改，丙組）----
var mx27RecruitSel = null;
var mx27OrigPartyHtml = mxPartyHtml;
mxPartyHtml = function () {
  if (!char || mxPartyTab !== "recruit") return mx27OrigPartyHtml();
  var m = m6(), fs = formationStatus();
  var html = mxPageHead("party", "隊伍", "data-mxpartytab",
    [["formation", "陣法", "formation"], ["mates", "隊友", "party"],
     ["recruit", "招募", "plus"], ["guild", "幫會", "flag"]], mxPartyTab,
    mxChip("party", "出戰 " + (activeParty().length + 1) + "/3 人") +
    mxChip("formation", formationDef(m.formation).name + (fs.active ? "就緒" : ""),
      fs.active ? "green" : "dim") +
    mxChip("coin", char.silver + " 文"));
  html += '<div class="mxPartyStrip"><span><span class="k">出戰</span> <span class="v">' +
    (activeParty().length + 1) + '/3 人</span></span><span><span class="k">陣法</span> ' +
    '<span class="v">' + formationDef(m.formation).name + '</span></span>' +
    '<span class="mxNote">左邊揀人，右邊睇詳情同招募。出戰最多 3 人包括自己，' +
    '出戰滿咗新人自動入後備，名冊可招齊全部江湖人；招募費一次性，醫者會幫你加血。</span></div>';
  if (!COMPANION_DEFS.some(function (d) { return d.id === mx27RecruitSel; }))
    mx27RecruitSel = COMPANION_DEFS[0].id;
  var list = "";
  ["dmg", "tank", "heal"].forEach(function (role) {
    var defs = COMPANION_DEFS.filter(function (d) { return d.role === role; });
    if (!defs.length) return;
    list += '<div class="mx27RecruitRole">' + mxIcon(mxRoleIcon(role)) + mxRoleLab(role) +
      "（" + defs.length + " 位）</div>";
    list += defs.map(function (def) {
      var member = m.party.filter(function (p) { return p.id === def.id; })[0];
      var state = member ? (member.active ? "出戰中" : "後備中")
        : char.level < def.lvReq ? "Lv." + def.lvReq + "+"
        : char.silver < def.cost ? def.cost + " 文" : "可招募";
      var el = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
      return '<button class="mx27RecruitRow" type="button" data-mx27recruitsel="' + def.id +
        '" aria-pressed="' + String(mx27RecruitSel === def.id) + '">' + mxCompFace(def) +
        '<span style="min-width:0"><span class="nm">' + escapeHtml(def.name) + '</span><br>' +
        '<span class="mt">' + mxRoleLab(def.role) + " · " + WEAPON_TYPES[def.weapon].name +
        (el ? " · " + el.name : "") + " · Lv." + def.lvReq + "+ · " + def.cost + ' 文</span></span>' +
        '<span class="st">' + state + "</span></button>";
    }).join("");
  });
  var def = companionDef(mx27RecruitSel);
  var member = m.party.filter(function (p) { return p.id === def.id; })[0];
  var can = !member && m.party.length < COMPANION_DEFS.length &&
    char.level >= def.lvReq && char.silver >= def.cost;
  var el2 = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
  var favor = (typeof mx16Comp === "function") ? mx16Comp(def.id).favor : 0;
  var story = (typeof MX18_STORIES !== "undefined") ? MX18_STORIES[def.id] : null;
  var storyState = (typeof mx18StoryState === "function") ? mx18StoryState(def.id) : null;
  var lack = member ? ""
    : m.party.length >= COMPANION_DEFS.length ? "名冊已滿，去「隊友」頁換人上陣。"
    : char.level < def.lvReq ? "要 Lv." + def.lvReq + " 先招募到，你而家 Lv." + char.level + "。"
    : char.silver < def.cost ? "銀兩唔夠：要 " + def.cost + " 文，你有 " + char.silver + " 文。"
    : "";
  var detail = '<div class="mxCard"><div class="mx27RecruitTop">' + mxCompFace(def) +
    '<div style="min-width:0"><div class="mx27RecruitName">' + escapeHtml(def.name) + "</div>" +
    '<div class="mxCompMeta">' + mxRoleLab(def.role) + " · " + WEAPON_TYPES[def.weapon].name +
    (el2 ? " · " + el2.name + "屬性" : "") + "</div>" +
    '<div class="mxCompMeta">' + escapeHtml(def.desc) + "</div></div></div>" +
    mxKvRows([
      ["招募條件", "Lv." + def.lvReq + "+ · " + def.cost + " 文（一次性）"],
      ["加入位置", member ? (member.active ? "出戰中" : "後備中")
        : activeParty().length >= 2 ? "後備（出戰已滿 3/3）" : "出戰（連你 " +
          (activeParty().length + 2) + "/3 人）"],
      ["好感", favor + "/100（贈禮／並肩作戰提升，30／80 解鎖專屬被動）"],
      story ? ["故事", "《" + story.title + "》" +
        (storyState ? " · 進度 " + storyState.stage + "/3" : "") +
        "，好感 5／25／50 解鎖三章"] : null,
      ["銀兩", char.silver + " 文"]
    ]) +
    (lack ? '<div class="mxNote">' + escapeHtml(lack) + "</div>" : "") +
    '<div class="mx27RecruitBtns">' +
    (member
      ? '<button class="mxBtn" type="button" disabled>' + mxIcon("check") +
        (member.active ? "已出戰" : "已入後備") + "</button>" +
        '<button class="mxBtn" type="button" data-mxpartytab="mates">' +
        mxIcon("party") + "去隊友頁</button>"
      : '<button class="mxBtn primary" type="button" data-recruit="' + def.id + '"' +
        (can ? "" : " disabled") + ">" + mxIcon("plus") +
        (activeParty().length >= 2 ? "招募入後備" : "招募出戰") + " · " + def.cost + " 文</button>") +
    "</div></div>";
  html += '<div class="mx27RecruitGrid"><div class="mx27RecruitList">' + list +
    '</div><div class="mx27RecruitDetail">' + detail + "</div></div>";
  return html;
};
document.addEventListener("click", function (e) {
  var t = e.target && e.target.closest && e.target.closest("[data-mx27recruitsel]");
  if (!t) return;
  mx27RecruitSel = t.getAttribute("data-mx27recruitsel");
  sfx("click");
  renderPanel();
});

// ---- 設定：左分類子分頁（遊戲／顯示／聲音／存檔／系統），脫困入系統 ----
var mx27SetCat = "game";
function mx27SettingsInit() {
  var sec = $("settingsSection");
  if (!sec || sec.querySelector(".mx27SetWrap")) return;
  var scroll = sec.querySelector(":scope > .mxScroll");
  if (!scroll) return;
  var pool = [];
  Array.prototype.slice.call(scroll.childNodes).forEach(function (node) {
    if (node.nodeType !== 1) return;
    if (node.classList.contains("mxSetDetails")) {
      var body = node.querySelector(".mxSetDetailsBody");
      if (body) Array.prototype.slice.call(body.childNodes).forEach(function (child) {
        if (child.nodeType === 1 &&
            !child.classList.contains("mxSetGroup")) pool.push(child);
      });
    } else pool.push(node);
  });
  var byLab = {}, byId = {}, qualityRows = [], others = [];
  pool.forEach(function (node) {
    if (node.id) byId[node.id] = node;
    var lab = node.querySelector ? node.querySelector(".lab") : null;
    if ((node.classList.contains("row") || node.classList.contains("sliderRow")) && lab)
      byLab[lab.textContent.trim()] = node;
    else if (node.classList.contains("qualityRow")) qualityRows.push(node);
    else if (!node.id) others.push(node);
  });
  function dangerBox(title, nodes) {
    var box = document.createElement("div");
    box.className = "mx27Danger";
    box.innerHTML = '<div class="mx27DangerT">' + mxIcon("boss") + title + "</div>";
    nodes.forEach(function (n) { if (n) box.appendChild(n); });
    return box;
  }
  var saveQuality = null, pwaQuality = null, forceQuality = null, testQuality = null, testSpaceQuality = null;
  qualityRows.forEach(function (row) {
    if (row.querySelector("#saveNowBtn")) saveQuality = row;
    else if (row.querySelector("#forceUpdateSettingsBtn")) forceQuality = row;
    else if (row.querySelector("#testWeaponBtn")) testQuality = row;
    else if (row.querySelector("#testSpaceBtn")) testSpaceQuality = row;
    else pwaQuality = row;
  });
  var panes = { game: [], display: [], sound: [], save: [], system: [] };
  function put(cat, node) { if (node) panes[cat].push(node); }
  ["自動導航（輔助）", "自動戰鬥（輔助）", "左手模式", "搖桿大小", "命中停頓", "震屏", "測試武器", "測試空間", "持久世界"]
    .forEach(function (name) { put("game", byLab[name]); });
  put("game", testQuality);
  put("game", testSpaceQuality);
  ["視角縮放", "介面大小", "技能掣透明度", "傷害數字", "畫質", "開場動畫", "頭像動畫"]
    .forEach(function (name) { put("display", byLab[name]); });
  put("sound", byLab["音效"]);
  put("sound", byLab["震動"]);
  var soundNote = document.createElement("div");
  soundNote.className = "mxNote mx27SetWide";
  soundNote.textContent = "音效同震動即時生效。打擊感嘅命中停頓／震屏喺「遊戲」分類。";
  panes.sound.push(soundNote);
  put("save", byLab["存檔"]);
  put("save", byId.importSlotSettingsRow); // fx3-177 匯入選槽跟存檔碼同頁
  put("save", byId.saveCode);
  put("save", saveQuality);
  put("save", byId.backupList);
  put("system", byLab["版本 · 強制更新"]);
  put("system", pwaQuality);
  panes.system.push(dangerBox("脫困（唔小心撳都冇損失）",
    [byId.homeBtn, byId.homeDesc]));
  panes.system.push(dangerBox("切換角色",
    [byId.returnInnBtn, byId.returnInnDesc])); // fx3-177 返客棧
  panes.system.push(dangerBox("強制更新", [forceQuality]));
  put("system", byLab["關於"]); // fx3-180 版權聲明入系統頁
  panes.system.push(dangerBox("返回選單", [byId.returnMenuBtn, byId.returnMenuDesc]));
  put("system", byId.settingsNote);
  others.forEach(function (node) { panes.system.push(node); });
  Object.keys(byId).forEach(function (id) {
    var node = byId[id];
    var placed = Object.keys(panes).some(function (cat) {
      return panes[cat].indexOf(node) >= 0 ||
        panes[cat].some(function (p) { return p.contains && p.contains(node); });
    });
    if (!placed && node !== scroll) panes.system.push(node);
  });
  var cats = [["game", "遊戲", "auto"], ["display", "顯示", "eye"],
    ["sound", "聲音", "sound"], ["save", "存檔", "save"], ["system", "系統", "settings"]];
  var wrap = document.createElement("div");
  wrap.className = "mx27SetWrap";
  var nav = document.createElement("div");
  nav.className = "mx27SetNav";
  nav.setAttribute("role", "tablist");
  nav.setAttribute("aria-label", "設定分類");
  nav.innerHTML = cats.map(function (c) {
    return '<button type="button" data-mx27setcat="' + c[0] + '" aria-pressed="' +
      String(mx27SetCat === c[0]) + '">' + mxIcon(c[2]) + c[1] + "</button>";
  }).join("");
  sec.insertBefore(wrap, scroll);
  wrap.appendChild(nav);
  wrap.appendChild(scroll);
  scroll.innerHTML = "";
  cats.forEach(function (c) {
    var pane = document.createElement("div");
    pane.className = "mx27SetPane" + (mx27SetCat === c[0] ? " on" : "");
    pane.setAttribute("data-mx27setpane", c[0]);
    panes[c[0]].forEach(function (node) { pane.appendChild(node); });
    scroll.appendChild(pane);
  });
}
document.addEventListener("click", function (e) {
  var t = e.target && e.target.closest && e.target.closest("[data-mx27setcat]");
  if (!t) return;
  mx27SetCat = t.getAttribute("data-mx27setcat");
  sfx("click");
  Array.prototype.forEach.call(document.querySelectorAll("[data-mx27setcat]"),
    function (b) {
      b.setAttribute("aria-pressed",
        String(b.getAttribute("data-mx27setcat") === mx27SetCat));
    });
  Array.prototype.forEach.call(document.querySelectorAll("[data-mx27setpane]"),
    function (p) {
      p.classList.toggle("on", p.getAttribute("data-mx27setpane") === mx27SetCat);
    });
  var sc = document.querySelector("#settingsSection .mxScroll");
  if (sc) sc.scrollTop = 0;
});
var mx27OrigApplySettings = applySettings;
applySettings = function () {
  mx27OrigApplySettings();
  // 之後先加嘅說明盒／行，唔好漏喺分類外面
  var scroll = document.querySelector("#settingsSection .mxScroll");
  var systemPane = document.querySelector('[data-mx27setpane="system"]');
  if (scroll && systemPane) {
    Array.prototype.slice.call(scroll.children).forEach(function (node) {
      if (!node.classList.contains("mx27SetPane")) systemPane.appendChild(node);
    });
  }
  var sec27 = $("settingsSection");
  if (sec27 && systemPane) {
    Array.prototype.slice.call(sec27.children).forEach(function (node) {
      if (!node.classList.contains("mxSetHead") &&
          !node.classList.contains("mx27SetWrap"))
        systemPane.appendChild(node);
    });
  }
  // 命中停頓／震屏係之後先加嘅行，歸返「遊戲」分類
  var gamePane = document.querySelector('[data-mx27setpane="game"]');
  if (gamePane) {
    ["swHitStop", "swShake"].forEach(function (id) {
      var sw = document.getElementById(id);
      var row = sw && sw.closest(".row");
      if (row && row.parentElement !== gamePane) gamePane.appendChild(row);
    });
  }
};
mx27SettingsInit();

// ---- 打造入主分頁列：唔再獨立彈窗疊頁，Esc 同其他頁一致閂成個面板 ----
function mx27RescueCraft() {
  var card = $("craftCard"), overlay = $("craftOverlay");
  if (card && overlay && card.parentElement !== overlay) overlay.appendChild(card);
  if (overlay) overlay.classList.add("hidden");
}
var mx27OrigRenderPanel = renderPanel;
renderPanel = function () {
  mx27RescueCraft();
  if (panelTab !== "craft") craftOpen = false;
  mx27OrigRenderPanel();
  if (panelTab === "settings") mx27SettingsInit();
  if (panelOpen && panelTab === "map") {
    var legend = document.querySelector("#tabContent [data-mx27legend]");
    var foot = $("panelFoot");
    if (legend && foot) {
      foot.appendChild(legend);
      foot.classList.remove("hidden");
    }
  }
  if (panelOpen && panelTab === "craft" && char) {
    var tc = $("tabContent"), card = $("craftCard");
    if (tc && card) {
      tc.innerHTML = "";
      tc.appendChild(card);
      craftOpen = true;
      renderCraft();
    }
  }
  requestAnimationFrame(updatePanelScrollHint);
};
var mx27OrigSetPanel = setPanel;
setPanel = function (open, tab) {
  if (!open) { craftOpen = false; mx27RescueCraft(); }
  mx27OrigSetPanel(open, tab);
  try { document.getElementById("panel").classList.toggle("mxCraftFull", !!(open && tab === "craft")); } catch (e) {}
  if (!open) { craftOpen = false; mx27RescueCraft(); }
};
openCraft = function (tab) {
  if (!char || dead) return;
  // fx3-67 打造獨立頁：必須喺鐵匠 NPC 身邊開啟
  var smithHere = null;
  try {
    var lst = zone === "city"
      ? NPC_DEFS.map(function (n) { return { name: n.name, role: n.role, x: n.homeX, y: n.homeY }; })
      : ((MAP_DEFS[zone] && MAP_DEFS[zone].npcs) || []);
    for (var si = 0; si < lst.length; si++)
      if (lst[si].role === "smith" &&
          Math.hypot(lst[si].x - player.x, lst[si].y - player.y) < 340) { smithHere = lst[si]; break; }
  } catch (e) {}
  if (!smithHere) {
    setPanel(false);
    var smithNear = null;
    try { smithNear = (zone === "city" ? NPC_DEFS.filter(function(n){return n.role==="smith";})[0]
      : ((MAP_DEFS[zone] && MAP_DEFS[zone].npcs) || []).filter(function(n){return n.role==="smith";})[0]) || null; } catch (e) {}
    openDialogue("鐵匠鋪 · 打造", smithNear
      ? "打造要去鐵匠身邊先開得。呢度嘅鐵匠係「" + smithNear.name + "」，行到佢身邊撳「交談」揀打開打造。"
      : "打造要去鐵匠鋪搵鐵匠先開得。蘭州城西南有鐵匠老魯，其他城鎮亦有鐵匠，行到佢身邊撳「交談」揀打開打造。",
      [{ label: "知道，去搵鐵匠", fn: closeDialogue }]);
    return;
  }
  if (zone === "arena") {
    showToast("演武場唔可以打造，考完試先。", 3000);
    return;
  }
  ensureAudio();
  if (tab) craftTab = tab;
  craftConfirmDecomp = false;
  var g = craftGear();
  if (g) {
    ensureSockets(g);
    var empty = g.sockets.indexOf(null);
    craftSocket = empty >= 0 ? empty : 0;
  }
  setPanel(true, "craft");
};
closeCraft = function () {
  if (panelOpen && panelTab === "craft") { setPanel(false); return; }
  craftOpen = false;
  mx27RescueCraft();
  hudCache = "";
  renderHud(); renderSkills(); renderTracker();
};

// ---- 鐵匠：買石後停留石材分頁；結果獨立一行；銀兩唔重複 ----
var mx27DlgCatByTitle = {};
document.addEventListener("click", function (e) {
  var t = e.target && e.target.closest && e.target.closest("[data-mxdlgcat]");
  if (!t) return;
  var name = $("dlgName") ? $("dlgName").textContent : "";
  if (name) mx27DlgCatByTitle[name] = t.getAttribute("data-mxdlgcat");
});
var mx27OrigOpenDialogue = openDialogue;
openDialogue = function (name, text, options) {
  mx27OrigOpenDialogue(name, text, options);
  var oldResult = document.querySelector(".mx27DlgResult");
  if (oldResult) oldResult.remove();
  // 銀兩已經喺右上角牌顯示，對白入面唔再重複
  var roleEl = $("mxDlgRole"), textEl = $("dlgText");
  if (roleEl && textEl && char && roleEl.textContent.indexOf(char.silver + " 文") >= 0) {
    textEl.textContent = textEl.textContent
      .replace(/你有\s*\d+\s*文。?/g, "")
      .replace(/，銀\s*\d+\s*文。?/g, "。")
      .replace(/銀\s*\d+\s*文。?/g, "")
      .replace(/。。+/g, "。").replace(/\s{2,}/g, " ").trim();
  }
  var bar = document.querySelector(".mxDlgCats");
  if (!bar || !Array.isArray(options)) return;
  var desired = mx27DlgCatByTitle[name] || null;
  if (!desired && typeof mxDlgOptCat === "function") {
    var counts = {};
    options.forEach(function (o) {
      var c = mxDlgOptCat(o.label || "");
      if (c !== "exit" && c !== "service" && c !== "other")
        counts[c] = (counts[c] || 0) + 1;
    });
    Object.keys(counts).forEach(function (c) {
      if (counts[c] >= Math.ceil(options.length / 2) && counts[c] > 1) desired = c;
    });
  }
  if (!desired) return;
  var btn = bar.querySelector('[data-mxdlgcat="' + desired + '"]');
  if (btn && btn.getAttribute("aria-pressed") !== "true") btn.click();
};
function mx27DlgResult(note) {
  if (!note) return;
  var textEl = $("dlgText");
  if (!textEl || !textEl.parentElement) return;
  var old = document.querySelector(".mx27DlgResult");
  if (old) old.remove();
  var div = document.createElement("div");
  div.className = "mx27DlgResult";
  div.setAttribute("role", "status");
  div.textContent = note;
  textEl.parentElement.insertBefore(div, textEl);
}
var mx27OrigTalkSmith = talkSmith;
talkSmith = function (name, note) {
  mx27OrigTalkSmith(name, "");
  mx27DlgResult(note);
};
var mx27OrigOpenSmithShop = openSmithShop;
openSmithShop = function (name, note) {
  mx27OrigOpenSmithShop(name, "");
  mx27DlgResult(note);
};
var mx27OrigOpenGenericShop = openGenericShop;
openGenericShop = function (name, note) {
  mx27OrigOpenGenericShop(name, "");
  mx27DlgResult(note);
};

window.__mx27 = {
  state: function () {
    return {
      version: window.BUILD_VERSION,
      panelOpen: panelOpen, panelTab: panelTab, craftOpen: craftOpen,
      craftInPanel: !!document.querySelector("#tabContent > #craftCard"),
      questTab: mxQuestTab, mapTab: mxMapTab, lifeTab: mx27LifeTab,
      setCat: mx27SetCat, recruitSel: mx27RecruitSel,
      panelSize: (function () {
        var p = $("panel");
        return p ? [Math.round(p.getBoundingClientRect().width),
          Math.round(p.getBoundingClientRect().height)] : null;
      })()
    };
  }
};

// ================= batch3b-28：子分頁唔斷行＋高面板內容填滿 =================
// 掣闊度按字數比例分配；內容少嘅頁加相關資訊區（CSS 只喺高面板顯示，
// 手機 75% 版面不變）。全部讀現有數據，唔改存檔／數值／玩法。
function mx28SizeTabs() {
  var boxes = document.querySelectorAll(
    "#panel .mxPageTabs, #panel .mxCharTabs, #panel .mxSubTabs, #craftTabs");
  Array.prototype.forEach.call(boxes, function (box) {
    Array.prototype.forEach.call(box.querySelectorAll(":scope > button"),
      function (btn) {
        btn.style.whiteSpace = "nowrap";
        if (btn.hasAttribute("data-bagsort") ||
            btn.classList.contains("mx27BagSort")) {
          btn.style.setProperty("flex", "0 0 auto", "important");
          return;
        }
        var clone = btn.cloneNode(true);
        Array.prototype.forEach.call(
          clone.querySelectorAll(".mxIco,.mxTabBadge"),
          function (n) { n.remove(); });
        var len = clone.textContent.replace(/\s+/g, "").length;
        btn.style.setProperty("flex",
          Math.max(2.4, len + 1.4) + " 1 0", "important");
      });
  });
}
function mx28RoadHtml() {
  var names = ["第一章", "第二章 · 演武", "第三章 · 西行",
    "第四章 · 打造", "第五章 · 中原", "第六章 · 黑姬"];
  var rec = ["Lv.1–5", "Lv.5–9", "Lv.9–20", "Lv.10+", "Lv.20–38", "Lv.34–60"];
  var reward = ["約 300 文＋經驗", "約 900 文＋技能點 30＋藥",
    "約 6000 文＋技能點 80＋秘籍", "解鎖打造（組合／強化／分解）",
    "銀兩／技能點／石／隊伍同陣法", "銀兩／技能點／境界同真招"];
  var chapter = (typeof mxQuestChapter === "function") ? mxQuestChapter() : 0;
  var cards = names.map(function (n, i) {
    var cls = chapter && i + 1 < chapter ? "done"
      : chapter && i + 1 === chapter ? "now" : "todo";
    var st = cls === "done" ? "已完成 ✓" : cls === "now" ? "進行中" : "未到";
    return '<div class="mx28Chap ' + cls + '"><div class="t">' + n +
      '<span class="st">' + st + '</span></div><div class="d">推薦 ' + rec[i] +
      "（你 Lv." + char.level + "）<br>獎勵／解鎖：" + reward[i] +
      "</div></div>";
  }).join("");
  return '<div class="mx28Extra mx28Road"><div class="mx28SecT">' +
    mxIcon("map") + '主線章節路線<span class="mxNote">跟上面目標做，章節自動推進</span></div>' +
    '<div class="mx28RoadGrid">' + cards + "</div></div>";
}
function mx28NextTitlesHtml() {
  var m = mx16();
  var rows = MX16_ACH.filter(function (a) { return !m.ach[a.id]; })
    .map(function (a) {
      var cur = 0;
      try { cur = a.get(); } catch (e) { cur = 0; }
      cur = Math.min(cur, a.need);
      return { a: a, cur: cur, pct: Math.round(cur / a.need * 100) };
    })
    .sort(function (x, y) { return y.pct - x.pct || x.a.need - y.a.need; })
    .slice(0, 6);
  var body = rows.length
    ? '<div class="mx28NextGrid">' + rows.map(function (r) {
        return '<div class="mx28NextCard"><div class="t">' +
          escapeHtml(r.a.name) + ' · 稱號「' + escapeHtml(r.a.title) +
          '」</div><div class="d">' + escapeHtml(r.a.unit) + " " + r.cur +
          "/" + r.a.need + "（" + r.pct + "%），做到即解鎖，返嚟呢頁裝備。</div>" +
          '<div class="mxBar"><i style="width:' + r.pct + '%"></i></div></div>';
      }).join("") + "</div>"
    : '<div class="mxCard mxEmpty">全部成就稱號已經解鎖晒。</div>';
  return '<div class="mx28Extra mx28Next"><div class="mx28SecT">' +
    mxIcon("sun") + '就嚟解鎖嘅稱號<span class="mxNote">按進度排，最接近嘅排先</span></div>' +
    body + '<div class="mx28NextFoot"><span class="mxNote">成就 ' +
    Object.keys(m.ach).length + "/" + MX16_ACH.length +
    ' 已達成；每個成就達成另有銀兩 +1000、技能點 +20。</span>' +
    '<button class="mxBtn" type="button" data-mx27life="ach">' +
    mxIcon("check") + "睇全部成就</button></div></div>";
}
function mx28BagCounts() {
  var matKinds = 0, matTotal = 0;
  Object.keys(MAT_DEFS).forEach(function (id) {
    var n = matCount(id);
    if (n > 0) { matKinds++; matTotal += n; }
  });
  return { matKinds: matKinds, matTotal: matTotal,
    worn: Object.keys(char.equipped || {}).filter(function (slot) {
      return !!char.equipped[slot];
    }).length };
}
function mx28PolishBag() {
  var c = mx28BagCounts();
  var scroll = document.querySelector("#tabContent > .mxScroll");
  if (scroll) scroll.classList.add("mx28Fill");
  // 少物品時左欄補背包總覽填空白（圖鑑來源掣令舊 split 分支行唔到）
  var wrap = document.querySelector("#tabContent .mxBagGridWrap");
  var left = wrap ? wrap.children[0] : null;
  if (left && !left.querySelector(".mxBagOverview") &&
      left.querySelectorAll(".mxCell:not(.mxCellEmpty)").length <= 9 &&
      typeof mxBagOverviewHtml === "function") {
    var holder = document.createElement("div");
    holder.innerHTML = mxBagOverviewHtml();
    holder.firstChild.classList.add("mx28Extra");
    var note = left.querySelector(":scope > .mxNote");
    if (note) left.insertBefore(holder.firstChild, note);
    else left.appendChild(holder.firstChild);
  }
  var ov = document.querySelector("#tabContent .mxBagOverview");
  if (ov && !ov.querySelector(".mx28BagExtra")) {
    var extra = document.createElement("div");
    extra.className = "mx28Extra mx28BagExtra";
    extra.innerHTML =
      '<span>金瘡藥 <b>' + char.potions + ' 支</b></span>' +
      '<span>回氣丹 <b>' + char.potionsMp + ' 支</b></span>' +
      '<span>材料 <b>' + c.matTotal + ' 粒 · ' + c.matKinds + ' 種</b></span>';
    var help = ov.querySelector(":scope > .mxBagHelp");
    if (help) ov.insertBefore(extra, help); else ov.appendChild(extra);
  }
  var card = document.querySelector("#tabContent .mxBagDetailCard");
  var spacer = card ? card.querySelector(":scope > .mxBagDetailSpacer") : null;
  if (card && spacer && !card.querySelector(".mx28DetailExtra")) {
    var pct = Math.min(100, Math.round(char.gear.length / 30 * 100));
    var box = document.createElement("div");
    box.className = "mx28Extra mx28DetailExtra";
    box.innerHTML = '<div class="mx28SecT">' + mxIcon("bag") +
      '背包清點<span class="mxNote">揀中物品操作喺卡底</span></div>' +
      '<div class="mx28CapRow"><span class="k">裝備容量</span>' +
      '<span class="mxBar"><i style="width:' + pct + '%"></i></span>' +
      '<span class="v">' + char.gear.length + " / 30 件</span></div>" +
      '<div class="mxBagOvGrid">' +
      '<div class="mxBagOvCell">銀兩<b>' + char.silver + ' 文</b></div>' +
      '<div class="mxBagOvCell">著緊裝備<b>' + c.worn + ' / 5 件</b></div>' +
      '<div class="mxBagOvCell">藥品<b>' +
      (char.potions + char.potionsMp) + ' 支</b></div>' +
      '<div class="mxBagOvCell">材料<b>' + c.matTotal + " 粒</b></div></div>";
    card.insertBefore(box, spacer);
  }
}
function mx28Polish() {
  if (!panelOpen || !char) return;
  mx28SizeTabs();
  var scroll = document.querySelector("#tabContent > .mxScroll");
  if (panelTab === "bag") { mx28PolishBag(); return; }
  if (!scroll) return;
  if (panelTab === "quest" &&
      ["main", "other", "daily", "exam"].indexOf(mxQuestTab) >= 0) {
    scroll.classList.add("mx28Fill");
    var qStrip = scroll.querySelector(":scope > .mxQuestStrip");
    var qSrc = scroll.querySelector(":scope > .mxSrcBtn");
    if (qStrip && qSrc) qStrip.appendChild(qSrc);
    if (mxQuestTab === "main" && !scroll.querySelector(".mx28Road")) {
      var strip = scroll.querySelector(":scope > .mxQuestStrip");
      var holder = document.createElement("div");
      holder.innerHTML = mx28RoadHtml();
      if (strip) scroll.insertBefore(holder.firstChild, strip);
      else scroll.appendChild(holder.firstChild);
    }
  } else if (panelTab === "char" && mxCharTab === "life") {
    scroll.classList.add("mx28Life");
    if (mx27LifeTab === "title") {
      scroll.classList.add("mx28Fill");
      if (!scroll.querySelector(".mx28Next")) {
        var h2 = document.createElement("div");
        h2.innerHTML = mx28NextTitlesHtml();
        scroll.appendChild(h2.firstChild);
      }
    }
  } else if (panelTab === "map" && mxMapTab === "elem") {
    scroll.classList.add("mx28Fill");
    var elemKeys = ["metal", "wood", "earth", "water", "fire"];
    Array.prototype.forEach.call(
      scroll.querySelectorAll(".mxElemGrid .mxBounty"),
      function (card, i) {
        if (card.querySelector(".mx28CardExtra")) return;
        var box = document.createElement("div");
        box.className = "mx28Extra mx28CardExtra";
        if (i < elemKeys.length) {
          var skills = SKILL_DEFS.filter(function (s) {
            return s.element === elemKeys[i];
          }).map(function (s) { return "《" + s.name + "》"; });
          var mons = Object.keys(MONSTER_TYPES).filter(function (id) {
            return MONSTER_TYPES[id].element === elemKeys[i];
          }).map(function (id) { return MONSTER_TYPES[id].name; });
          box.innerHTML =
            '<div class="mx28MiniRow"><span class="k">呢個屬性嘅招式</span>' +
            '<span class="v">' + escapeHtml(skills.join(" ") || "暫無") +
            "</span></div>" +
            '<div class="mx28MiniRow"><span class="k">呢個屬性嘅怪</span>' +
            '<span class="v">' +
            escapeHtml(mons.slice(0, 6).join("、") || "暫無") +
            (mons.length > 6 ? " 等 " + mons.length + " 種" : "") +
            "</span></div>";
        } else {
          box.innerHTML =
            '<div class="mx28MiniRow"><span class="k">打怪點揀</span>' +
            '<span class="v">懸賞卡寫明五行，換剋制招式</span></div>' +
            '<div class="mx28MiniRow"><span class="k">傷害修正</span>' +
            '<span class="v">剋 +15% · 被剋 -10%</span></div>';
        }
        card.appendChild(box);
      });
  } else if (panelTab === "skills" && mxSkillCat === "passive") {
    scroll.classList.add("mx28Fill");
    Array.prototype.forEach.call(
      scroll.querySelectorAll(".mxPassiveGrid .mxSkillCard"),
      function (card, i) {
        if (card.querySelector(".mx28CardExtra")) return;
        var def = PASSIVE_DEFS[i];
        if (!def) return;
        var rank = char.passives[def.id] || 0;
        var box = document.createElement("div");
        box.className = "mx28Extra mx28CardExtra";
        box.innerHTML =
          '<div class="mx28MiniRow"><span class="k">三階成本</span>' +
          '<span class="v">' + def.costs.join(" / ") + " 點</span></div>" +
          '<div class="mx28MiniRow"><span class="k">而家進度</span>' +
          '<span class="v">' + rank + "/3 階" +
          (rank < 3 ? " · 下一階 " + def.costs[rank] + " 點" : " · 已滿階") +
          "</span></div>";
        var btn = card.querySelector(".mxBtn");
        if (btn) card.insertBefore(box, btn); else card.appendChild(box);
      });
  }
}
var mx28OrigRenderPanel = renderPanel;
renderPanel = function () {
  mx28OrigRenderPanel();
  mx28Polish();
};
window.__mx28 = {
  state: function () {
    var scroll = document.querySelector("#tabContent > .mxScroll");
    var blank = null;
    if (scroll && scroll.scrollHeight <= scroll.clientHeight + 2 &&
        scroll.lastElementChild) {
      blank = Math.round(scroll.getBoundingClientRect().bottom -
        scroll.lastElementChild.getBoundingClientRect().bottom);
    }
    return {
      version: window.BUILD_VERSION, panelOpen: panelOpen,
      panelTab: panelTab, questTab: mxQuestTab, charTab: mxCharTab,
      lifeTab: mx27LifeTab,
      panelSize: (function () {
        var p = $("panel");
        return p ? [Math.round(p.getBoundingClientRect().width),
          Math.round(p.getBoundingClientRect().height)] : null;
      })(),
      tabs: Array.prototype.map.call(
        document.querySelectorAll(
          "#panel .mxPageTabs > button, #panel .mxCharTabs > button," +
          " #panel .mxSubTabs > button"),
        function (b) {
          var r = b.getBoundingClientRect();
          return { text: b.textContent.replace(/\s+/g, ""),
            w: Math.round(r.width), h: Math.round(r.height),
            nowrap: getComputedStyle(b).whiteSpace };
        }),
      scroll: scroll ? { clientH: scroll.clientHeight,
        scrollH: scroll.scrollHeight, blankBottom: blank } : null
    };
  }
};


// ================= batch3b-29：整合報告未修清單（版面＋經驗顯示） =================
// 地圖／陣法主格拉高（CSS mx29MapFill／mx29FormFill，大畫面限定）；
// 手機地圖捲動區底部留白＋圖例底欄不透明分隔；設定聲音補說明卡、
// 日常任務卡補獎勵／做法行（大畫面限定，手機緊湊不變）。
function mx29SoundExtraHtml() {
  var onOff = function (v) { return v ? "開" : "關"; };
  return '<div class="mx29SoundGrid">' +
    '<div class="mx29SoundCard"><div class="t">' + mxIcon("sound") +
    '音效包乜</div><div class="d">普攻、受擊、升級、任務完成、買賣同打造嘅提示聲，撳開關即時生效。關咗音效唔影響任何玩法同數值，夜晚靜靜玩都得。</div></div>' +
    '<div class="mx29SoundCard"><div class="t">' + mxIcon("vib") +
    '震動包乜</div><div class="d">撳掣、受擊同重擊嗰陣輕震一下，幫手確認打中咗。裝置或者瀏覽器唔支援震動時會自動略過，唔使另外設定。</div></div>' +
    '<div class="mx29SoundCard"><div class="t">' + mxIcon("atk") +
    '打擊感喺邊調</div><div class="d">命中停頓同震屏唔喺聲音分類，喺左邊「遊戲」分類入面，同音效、震動分開調：想要打擊感但唔想出聲，熄音效保留嗰兩個就得。</div></div>' +
    '</div><div class="mx29SoundState"><span>而家狀態</span>' +
    '<span>音效 <b>' + onOff(settings.sound) + '</b></span>' +
    '<span>震動 <b>' + onOff(settings.vibration) + '</b></span>' +
    '<span>命中停頓 <b>' + onOff(settings.hitStop) + '</b></span>' +
    '<span>震屏 <b>' + onOff(settings.screenShake) + '</b></span></div>';
}
function mx29EnsureSoundExtra() {
  var pane = document.querySelector('[data-mx27setpane="sound"]');
  if (!pane) return;
  var extra = pane.querySelector(".mx29SoundExtra");
  if (!extra) {
    extra = document.createElement("div");
    extra.className = "mx29SoundExtra";
    pane.appendChild(extra);
  }
  extra.innerHTML = mx29SoundExtraHtml();
}
function mx29DailyExtraRows(i) {
  var guild = (typeof m7 === "function") ? m7().guild : null;
  var rows = [
    [["獎勵", "銀兩跟等級・強化石 ×2・洗玉 ×1・經驗約本級 4%"],
     ["點做", "打造頁強化／組合／分解都計，失敗都計；做夠返鐵匠領"]],
    guild
      ? [["獎勵", "銀兩跟等級・技能點 80・高級強化石"],
         ["點做", "野外打怪 10 隻，去隊伍面板領獎"]]
      : [["創幫", "Lv.30 ＋ 10000 文，喺隊伍面板創幫"],
         ["之後", "每日打怪 10 隻，領跟等級銀兩・技能點 80・高級強化石"]],
    [["獎勵", "銀兩・經驗・技能點・合等級強化石"],
     ["點做", "各地安全區懸賞榜接榜，打夠返任何懸賞榜交榜"]],
    [["每日首清", "+3000 文・技能點 70・高級強化石 ×1"],
     ["入口", "開封塔老入塔（每日首次免費）；江湖 BOSS 野外定時現身"]]
  ];
  return (rows[i] || rows[0]).map(function (kv) {
    return '<div class="mx28MiniRow"><span class="k">' + kv[0] +
      '</span><span class="v">' + kv[1] + "</span></div>";
  }).join("");
}
function mx29Polish() {
  mx29EnsureSoundExtra();
  if (!panelOpen || !char) return;
  // 隊友經驗：開面板即 normalize（玩家升咗級，儲起嘅經驗即刻兌換升級）
  if (panelTab === "party" && char.m6 && Array.isArray(char.m6.party)) {
    var before = JSON.stringify(char.m6.party);
    char.m6.party.forEach(function (mem) {
      normalizeCompanionExp(mem, char.level);
    });
    if (JSON.stringify(char.m6.party) !== before) persist();
  }
  var scroll = document.querySelector("#tabContent > .mxScroll");
  if (!scroll) return;
  if (panelTab === "map" && mxMapTab === "route") {
    scroll.classList.add("mx29MapFill", "mx29MapScroll");
  } else if (panelTab === "party" && mxPartyTab === "formation") {
    scroll.classList.add("mx29FormFill");
  } else if (panelTab === "quest" && mxQuestTab === "daily") {
    scroll.classList.add("mx29DailyFill");
    Array.prototype.forEach.call(
      scroll.querySelectorAll(".mxBountyGrid .mxBounty"),
      function (card, i) {
        if (card.querySelector(".mx29DailyExtra")) return;
        var box = document.createElement("div");
        box.className = "mx28Extra mx28CardExtra mx29DailyExtra";
        box.innerHTML = mx29DailyExtraRows(i);
        card.appendChild(box);
      });
  }
}
var mx29OrigRenderPanel = renderPanel;
renderPanel = function () {
  mx29OrigRenderPanel();
  mx29Polish();
};
mx29EnsureSoundExtra();
window.__mx29 = {
  normalize: function (member, playerLv) {
    var m = normalizeCompanionExp(
      { id: member.id, lv: member.lv, exp: member.exp }, playerLv);
    return { lv: m.lv, exp: m.exp, need: companionExpNeed(m.lv),
      text: m.lv >= 60 ? "經驗滿級"
        : "經驗 " + Math.min(m.exp, companionExpNeed(m.lv)) + "/" +
          companionExpNeed(m.lv) };
  },
  state: function () {
    var scroll = document.querySelector("#tabContent > .mxScroll");
    var foot = $("panelFoot");
    var blank = null, footGap = null;
    if (scroll && scroll.lastElementChild) {
      blank = Math.round(scroll.getBoundingClientRect().bottom -
        scroll.lastElementChild.getBoundingClientRect().bottom);
    }
    if (scroll && foot && !foot.classList.contains("hidden")) {
      footGap = Math.round(foot.getBoundingClientRect().top -
        scroll.getBoundingClientRect().bottom);
    }
    return {
      version: window.BUILD_VERSION, panelOpen: panelOpen,
      panelTab: panelTab, mapTab: mxMapTab, partyTab: mxPartyTab,
      questTab: mxQuestTab,
      party: (char && char.m6 && char.m6.party || []).map(function (mem) {
        return { id: mem.id, lv: mem.lv, exp: mem.exp,
          need: companionExpNeed(mem.lv), text: companionExpText(mem) };
      }),
      scroll: scroll ? { clientH: scroll.clientHeight,
        scrollH: scroll.scrollHeight, blankBottom: blank,
        padBottom: getComputedStyle(scroll).paddingBottom } : null,
      footGap: footGap,
      footBg: foot ? getComputedStyle(foot).backgroundImage : null,
      soundExtra: !!document.querySelector(".mx29SoundExtra"),
      dailyExtra: document.querySelectorAll(".mx29DailyExtra").length
    };
  }
};

// batch3b-30 探針：數值節奏驗證（曲線/壓制/怪表/懸賞/招募價）
window.__mx30 = {
  state: function () {
    var pick = function (id) { var m = MONSTER_TYPES[id] || {};
      return { lv: m.lv, hp: m.hp, atk: m.atk, exp: m.exp,
        silver: [m.silverMin, m.silverMax] }; };
    return {
      version: window.BUILD_VERSION,
      expNeed: [1, 5, 10, 20, 30, 40, 50, 55, 59].map(function (l) { return expNeed(l); }),
      companionNeed: [15, 20, 40, 55].map(function (l) { return companionExpNeed(l); }),
      outMult: [0, 5, 10].map(function (d) {
        return Math.round(1 / (1 + d * 0.09 + d * d * 0.006) * 1000) / 1000; }),
      inMult: [0, 5, 10].map(function (d) {
        return Math.round((1 + d * 0.06 + d * d * 0.004) * 1000) / 1000; }),
      monsters: { small: pick("small"), big: pick("big"), wolf: pick("wolf"),
        guard: pick("guard"), tiger: pick("tiger"), luohan: pick("luohan"),
        foguang: pick("foguang"), heijizhenshen: pick("heijizhenshen") },
      bounty: BOUNTY_DEFS.filter(function (b) {
        return ["small8", "mogao5", "foguang6"].indexOf(b.id) >= 0;
      }).map(function (b) { return { id: b.id, need: b.need, silver: b.silver,
        exp: b.exp, skill: b.skill }; }),
      recruit: (typeof COMPANION_DEFS !== "undefined" ? COMPANION_DEFS : []).map(
        function (d) { return { id: d.id, cost: d.cost, lvReq: d.lvReq }; }),
      stones: { enh1: MAT_DEFS.enh1.price, enh2: MAT_DEFS.enh2.price,
        enh3: MAT_DEFS.enh3.price, luck: MAT_DEFS.luck_jade.price }
    };
  }
};

// ================= batch3b-31：任務導航修復＋HUD 自動掣 =================
// 根因：#tracker pointer-events:none，「前往」掣撳唔到；跨圖目的地停喺
// 傳送觸發線外；人手鎖定／頭目戰讓路時靜默。以下全部俾返原因提示。
function mx31BlockReason() {
  if (!char) return "未入遊戲，開咗角色先。";
  if (dead) return "你而家倒下咗，復活先用自動輔助。";
  if (zone === "arena" || (typeof examState !== "undefined" && examState))
    return "演武場停用自動輔助，自己打先考得過。";
  if (typeof duelState !== "undefined" && duelState) return "比武中停用自動輔助。";
  if (typeof towerState !== "undefined" && towerState) return "試煉塔停用自動輔助。";
  if (char.pkMode) return "開紅狀態停用自動輔助，熄紅先開得。";
  if (typeof mxSInst !== "undefined" && mxSInst)
    return "同遊／茶館係安全社交區，結束返原地先開自動打怪。";
  return null;
}
function mx31ZoneName(z) { return (MAP_DEFS[z] && MAP_DEFS[z].name) || z; }
function mx31RouteText(mark) {
  if (!mark || mark.zone === zone) return "自動行去任務目標";
  var cur = ROUTE_ZONES.indexOf(zone), dst = ROUTE_ZONES.indexOf(mark.zone);
  var via = "";
  if (zone === "city") via = "經南門出城";
  else if (zone === "wild" && mark.zone === "city") via = "經北門返城";
  else if (dst > cur) via = "經東邊路口";
  else if (dst >= 0 && cur >= 0) via = "經西邊路口";
  var hops = (cur >= 0 && dst >= 0) ? Math.abs(dst - cur) : 0;
  return "自動導航" + (via ? via : "") + "去" + mx31ZoneName(mark.zone) +
    (hops > 1 ? "（共 " + hops + " 張圖，逐站行）" : "") + "嘅任務目標";
}
function mx31StartNav() {
  var block = mx31BlockReason();
  if (block) { showToast(block, 3400); return false; }
  var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
  if (!mark) {
    showToast("而家未有任務目標可以導航，接咗主線／懸賞先撳「前往」。", 3600);
    return false;
  }
  if (mark.zone === zone &&
      Math.hypot(mark.x - player.x, mark.y - player.y) < 85) {
    showToast("任務目標就喺附近，唔使導航，望吓周圍啦。", 3200);
    return false;
  }
  // 用戶親手撳「前往」＝明確指令：普通怪人手鎖定唔再靜默擋住導航
  if (target && !target.dead && manualTarget && !target.boss &&
      !(typeof isJianghuPerson === "function" && isJianghuPerson(target))) {
    clearTarget();
  }
  if (dlgOpen) closeDialogue();
  if (craftOpen) closeCraft();
  setPanel(false);
  updateSettings({ autoNav: true });
  var yielding = (typeof autoMustYield === "function") && autoMustYield();
  showToast(yielding
    ? "自動導航已開，但頭目／江湖人戰鬥中先讓路，打完自動繼續行去" +
      mx31ZoneName(mark.zone) + "（推搖桿取消）"
    : mx31RouteText(mark) + "，推搖桿即取消", 4200);
  pushChat("[系統] " + mx31RouteText(mark) + "。");
  hudCache = ""; renderHud(); renderTracker();
  return true;
}
function mx31SyncAutoBtns() {
  var nav = $("mxAutoNavBtn"), bat = $("mxAutoBattleBtn");
  if (nav) {
    nav.classList.toggle("on", !!settings.autoNav);
    nav.setAttribute("aria-pressed", String(!!settings.autoNav));
    nav.title = "自動導航：" + (settings.autoNav ? "開" : "關"); // fx3-119 唔顯示開/關字，線色高亮＝開、灰暗淡＝關
  }
  if (bat) {
    bat.classList.toggle("on", !!settings.autoBattle);
    bat.setAttribute("aria-pressed", String(!!settings.autoBattle));
    bat.title = "自動打怪：" + (settings.autoBattle ? "開" : "關");
  }
  var st = $("mxAutoStatus");
  if (st) {
    if (!settings.autoBattle) { st.textContent = ""; st.classList.remove("on"); }
    else if (!st.textContent && typeof mx32Auto !== "undefined" && mx32Auto.status) {
      st.textContent = mx32Auto.status; st.classList.add("on");
    } else st.classList.toggle("on", !!st.textContent);
  }
  mx31PlaceAutoBtns();
}
function mx31PlaceAutoBtns() {
  var wrap = $("mxAutoBtns"), hud = $("hud");
  if (!wrap || !hud) return;
  // fx3-119：導航／打怪移到角色狀態 HUD 右方並置頂（同 HUD 頂對齊）
  if (!wrap.dataset.mxCustom) { // fx3-120 自訂位置唔好俾自動排位覆蓋
    wrap.style.top = hud.offsetTop + "px";
    wrap.style.left = (hud.offsetLeft + hud.offsetWidth + 6) + "px";
  }
  // fx3-119：聊天記錄框喺狀態 HUD 下方（左上）；狀態標籤列再排喺聊天框下面，唔疊字
  var hudBottom = hud.offsetTop + hud.offsetHeight;
  var chat = $("chatBox");
  var chatBottom = hudBottom;
  if (chat) {
    if (!chat.dataset.mxCustom) { // fx3-120 自訂位置唔好俾自動排位覆蓋
      chat.style.top = (hudBottom + 6) + "px";
      chat.style.left = hud.offsetLeft + "px";
    }
    chatBottom = chat.offsetTop + chat.offsetHeight;
  }
  var bb = $("buffBar");
  if (bb) bb.style.top = (chatBottom + 5) + "px";
}
var mx31OrigApplySettings = applySettings;
applySettings = function () {
  mx31OrigApplySettings();
  mx31SyncAutoBtns();
};
var mx31OrigRenderHud = renderHud;
renderHud = function () {
  mx31OrigRenderHud();
  mx31PlaceAutoBtns();
};
window.addEventListener("resize", mx31PlaceAutoBtns);
$("mxAutoNavBtn").addEventListener("click", function () {
  sfx("click");
  if (settings.autoNav) {
    updateSettings({ autoNav: false });
    if (typeof mxGuideNavTarget !== "undefined") mxGuideNavTarget = null;
    showToast("自動導航關", 2400);
    hudCache = ""; renderHud(); renderTracker();
    return;
  }
  mx31StartNav();
});
$("mxAutoBattleBtn").addEventListener("click", function () {
  sfx("click");
  if (settings.autoBattle) {
    updateSettings({ autoBattle: false });
    autoAtk = false;
    showToast("自動打怪關", 2400);
    hudCache = ""; renderHud(); renderTracker();
    return;
  }
  var block = mx31BlockReason();
  if (block) { showToast(block, 3400); return; }
  updateSettings({ autoBattle: true });
  var yielding = (typeof autoMustYield === "function") && autoMustYield();
  showToast(isSafeHere()
    ? "自動打怪已開：安全區停低，行出野外即搜敵追打普通怪（江湖人永不自動選擇）"
    : yielding
      ? "自動打怪已開，但頭目／江湖人戰先讓路，HUD 會顯示原因，打完自動恢復"
      : "自動打怪開：即刻搜敵追打、跟節奏放招、自動閃預警圈、低血食藥；HUD 顯示狀態，推搖桿取消", 4200);
  hudCache = ""; renderHud(); renderTracker();
});
// 到達停低＋搵唔到路／卡住俾原因，唔好靜默原地磨
var mx31FailKey = "", mx31DetourSeen = 0, mx31DetourCount = 0;
var mx31DetourX = 0, mx31DetourY = 0, mx31DetourZone = "";
var mx31OrigAutoTick = autoTick;
autoTick = function (dt) {
  if (settings.autoNav && char && !dead &&
      !(typeof mxGuideNavTarget !== "undefined" && mxGuideNavTarget)) {
    var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
    if (mark && mark.zone === zone &&
        Math.hypot(mark.x - player.x, mark.y - player.y) < 85 &&
        !(typeof autoMustYield === "function" && autoMustYield())) {
      settings.autoNav = false;
      applySettings(); persist();
      player.moving = false;
      showToast("到咗任務目標附近（" + mx31ZoneName(zone) + "），自動導航停低", 3600);
      pushChat("[系統] 自動導航到達任務目標附近。");
      hudCache = ""; renderHud(); renderTracker();
      if (!settings.autoBattle) return;
    }
  }
  mx31OrigAutoTick(dt);
  if (!settings.autoNav || !char || dead) return;
  // A* 搵唔到路：即刻講明原因同停低，唔直撞牆
  if (autoPath === null && autoPathKey && autoPathKey !== mx31FailKey &&
      performance.now() - autoPathAt < 250) {
    mx31FailKey = autoPathKey;
    settings.autoNav = false;
    applySettings(); persist();
    showToast("搵唔到路去任務目標，自動導航停低。自己行近啲／換個位置再撳「前往」，或者睇地圖揀路。", 4600);
    pushChat("[系統] 自動導航搵唔到路，已停低。");
    hudCache = ""; renderHud(); renderTracker();
    return;
  }
  // 連續繞行三次都過唔到：停低俾原因，唔無限磨牆
  if (autoStuck.detourUntil > mx31DetourSeen) {
    mx31DetourSeen = autoStuck.detourUntil;
    if (mx31DetourZone !== zone ||
        Math.hypot(player.x - mx31DetourX, player.y - mx31DetourY) > 320) {
      mx31DetourCount = 0; mx31DetourX = player.x; mx31DetourY = player.y;
      mx31DetourZone = zone;
    }
    mx31DetourCount++;
    if (mx31DetourCount >= 3) {
      mx31DetourCount = 0;
      settings.autoNav = false;
      applySettings(); persist();
      showToast("自動導航卡住咗，停低先。自己行開少少再撳「前往」，推搖桿可以人手接管。", 4600);
      pushChat("[系統] 自動導航卡住，已停低。");
      hudCache = ""; renderHud(); renderTracker();
    }
  }
};
window.__mx31 = {
  state: function () {
    var hud = $("hud"), wrap = $("mxAutoBtns");
    return {
      version: window.BUILD_VERSION,
      enemyBasic: {
        normal: mxEnemyBasicRange({}), big: mxEnemyBasicRange({ big: true }),
        wolf: mxEnemyBasicRange({ type: "wolf" }),
        boss: mxEnemyBasicRange({ boss: true }),
        jianghu: mxEnemyBasicRange({ type: "jianghu" }),
        ranged: mxEnemyShootInterval({ behavior: "ranged" }),
        caster: mxEnemyShootInterval({ behavior: "caster" })
      },
      aggro: {
        small: monster(1, "small", 0, 0).aggroRange,
        dunefox: monster(2, "dunefox", 0, 0).aggroRange,
        egret: monster(3, "egret", 0, 0).aggroRange,
        tigerBoss: monster(4, "tiger", 0, 0).aggroRange,
        jianghu: monster(5, "jianghu", 0, 0).aggroRange,
        scripted: monster(6, "small", 0, 0, { aggroRange: 9999 }).aggroRange
      },
      leash: { activity: "unlimited",
        dropSmall: Math.round(mx32DropRange(monster(1, "small", 0, 0))),
        dropDunefox: Math.round(mx32DropRange(monster(2, "dunefox", 0, 0))),
        dropTigerBoss: Math.round(mx32DropRange(monster(4, "tiger", 0, 0))),
        dropJianghu: Math.round(mx32DropRange(monster(5, "jianghu", 0, 0))),
        graceNormal: mx32DropGrace({}), graceBossLike: mx32DropGrace({ boss: true }),
        regenNormal: mx32RegenRate({}), regenBossLike: mx32RegenRate({ boss: true }) },
      zone: zone, player: { x: Math.round(player.x), y: Math.round(player.y) },
      mark: (typeof questMarkPos === "function") ? questMarkPos() : null,
      autoNav: !!settings.autoNav, autoBattle: !!settings.autoBattle,
      trackerPointerEvents: getComputedStyle(els.tracker).pointerEvents,
      trackerBtn: !!els.tracker.querySelector("[data-mxguide-track]"),
      autoBtns: wrap ? {
        navOn: $("mxAutoNavBtn").classList.contains("on"),
        battleOn: $("mxAutoBattleBtn").classList.contains("on"),
        top: wrap.offsetTop, hudBottom: hud ? hud.offsetTop + hud.offsetHeight : null,
        visible: wrap.offsetParent !== null,
        rect: (function () { var r = wrap.getBoundingClientRect();
          return { x: Math.round(r.x), y: Math.round(r.y),
            w: Math.round(r.width), h: Math.round(r.height) }; })(),
        buffRect: (function () { var b = $("buffBar");
          if (!b || b.classList.contains("hidden")) return null;
          var r = b.getBoundingClientRect();
          return { x: Math.round(r.x), y: Math.round(r.y),
            w: Math.round(r.width), h: Math.round(r.height),
            text: b.textContent }; })()
      } : null,
      hudSize: hud ? { w: hud.offsetWidth, h: hud.offsetHeight } : null
    };
  },
  startNav: function () { return mx31StartNav(); },
  blockReason: function () { return mx31BlockReason(); }
};

window.__mx32 = {
  state: function () {
    return {
      version: window.BUILD_VERSION, zone: zone,
      player: { x: Math.round(player.x), y: Math.round(player.y),
        hp: char ? Math.round(char.hp) : null, potions: char ? char.potions : null },
      auto: { autoNav: !!settings.autoNav, autoBattle: !!settings.autoBattle,
        castLock: Math.round(mx32Auto.castLock * 100) / 100,
        lastCast: mx32Auto.lastCast, windup: mx32PlayerWindup(),
        threats: mx32Threats().length, combo: combo,
        atkCd: Math.round(atkCd * 100) / 100,
        status: mx32Auto.status, statusCode: mx32Auto.statusCode,
        statusEl: (function () { var e = document.getElementById("mxAutoStatus");
          return e ? { text: e.textContent, on: e.classList.contains("on") } : null; })(),
        idleT: Math.round(mx32Auto.idleT * 100) / 100,
        noTargetT: Math.round(mx32Auto.noTargetT * 100) / 100,
        yieldT: Math.round(mx32Auto.yieldT * 100) / 100,
        progressT: Math.round(mx32Auto.progressT * 100) / 100,
        recoveries: mx32Auto.recoveries,
        wide: performance.now() < mx32Auto.wideUntil,
        manualTarget: !!manualTarget, safe: isSafeHere(),
        block: mxAutoBlockReason(), yieldReason: mxAutoYieldReason(),
        target: target ? target.name : null,
        targetDist: target ? Math.round(Math.hypot(target.x - player.x,
          target.y - player.y)) : null },
      model: {
        dropSmall: Math.round(mx32DropRange(monster(1, "small", 0, 0))),
        dropDunefox: Math.round(mx32DropRange(monster(2, "dunefox", 0, 0))),
        dropTigerBoss: Math.round(mx32DropRange(monster(4, "tiger", 0, 0))),
        dropJianghu: Math.round(mx32DropRange(monster(5, "jianghu", 0, 0))),
        graceNormal: mx32DropGrace({}), graceBossLike: mx32DropGrace({ boss: true }),
        regenNormal: mx32RegenRate({}), regenBossLike: mx32RegenRate({ boss: true }),
        regenOocDelay: 4 },
      monsters: monsters.map(function (m, i) {
        return { i: i, name: m.name, type: m.type, boss: !!m.boss, hero: !!m.hero,
          hp: Math.round(m.hp * 10) / 10, maxHp: m.maxHp, dead: m.dead,
          aggro: m.aggro, mxReturn: !!m.mxReturn,
          aggroRange: m.aggroRange,
          dropRange: isFinite(mx32DropRange(m)) ? Math.round(mx32DropRange(m)) : null,
          commitT: Math.round((m.mx32CommitT || 0) * 100) / 100,
          lostT: Math.round((m.mx32LostT || 0) * 100) / 100,
          oocT: Math.round((m.mx32OocT || 0) * 100) / 100,
          x: Math.round(m.x), y: Math.round(m.y),
          homeX: Math.round(m.homeX), homeY: Math.round(m.homeY),
          distHome: Math.round(Math.hypot(m.x - m.homeX, m.y - m.homeY)),
          distPlayer: Math.round(Math.hypot(m.x - player.x, m.y - player.y)) };
      })
    };
  },
  setMonster: function (i, patch) {
    if (!monsters[i]) return null;
    Object.assign(monsters[i], patch || {});
    return window.__mx32.state().monsters[i];
  },
  hitMonster: function (i, raw) {
    if (monsters[i]) damageMonster(monsters[i], raw || 10, false);
    return window.__mx32.state().monsters[i];
  },
  deaggro: function (i) {
    if (monsters[i]) mx32Deaggro(monsters[i]);
    return window.__mx32.state().monsters[i];
  },
  resetZone: function () { mx32ResetZone(monsters); return window.__mx32.state(); }
};


// ================= social-1：完整社交系統 =================
// 同遊／閒聊／關係／飛鴿／茶館／幫會深化／聊天頻道／知交名錄／相冊。
// 新增欄位全部掛 char.mxS，舊存檔自動補齊；唔郁戰鬥曲線、自動規則、
// 江湖人永不自動選擇、UI 75%／zoom。關係被動係社交小加成（每段 +0.4%，封頂 2%）。
(function () {
  var style = document.createElement("style");
  style.textContent =
    "#mxSocialHud{position:absolute;left:50%;top:calc(var(--safeT) + var(--u)*8px);transform:translateX(-50%);z-index:21;display:flex;flex-direction:row;align-items:center;gap:calc(var(--u)*8px);" +
    "body.mx-social #cluster{display:none!important}" +
    "background:rgba(243,234,208,.95);border:1.5px solid rgba(43,33,24,.75);border-radius:calc(var(--u)*12px);" +
    "padding:calc(var(--u)*7px) calc(var(--u)*10px);color:#2b2118;max-width:min(94vw,calc(var(--u)*620px));box-shadow:0 4px 14px rgba(43,33,24,.25)}" +
    "#mxSocialHud .t{font-weight:900;font-size:calc(var(--u)*13px)}" +
    "#mxSocialHud .d{font-size:calc(var(--u)*11px);line-height:1.45;color:#5a4630}" +
    "#mxSocialHud .row{display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap}" +
    "#mxSocialHud button{cursor:pointer;border:1.5px solid #7a6440;background:rgba(43,33,24,.06);color:#2b2118;" +
    "border-radius:calc(var(--u)*8px);padding:calc(var(--u)*6px) calc(var(--u)*9px);font-weight:800;font-size:calc(var(--u)*12px)}" +
    "#mxSocialHud button.primary{background:linear-gradient(180deg,#b03a24,#86291a);color:#f7ecd2;border-color:#7a6440}" +
    "body.panel-open #mxSocialHud,body.dialogue-open #mxSocialHud{display:none!important}" +
    ".mxSGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*250px),1fr));gap:calc(var(--u)*8px);margin-top:calc(var(--u)*8px)}" +
    ".mxSCard{border:1.5px solid rgba(122,100,64,.75);border-radius:calc(var(--u)*12px);background:rgba(255,250,235,.55);padding:calc(var(--u)*10px)}" +
    ".mxSCard .t{font-weight:900;font-size:calc(var(--u)*13.5px)}" +
    ".mxSCard .d{font-size:calc(var(--u)*11.5px);line-height:1.55;color:#5a4630;margin-top:calc(var(--u)*3px)}" +
    ".mxSBtns{display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap;margin-top:calc(var(--u)*7px)}" +
    ".mxSMail{border-left:calc(var(--u)*4px) solid #c9a441}" +
    ".mxSMail.unread{background:rgba(255,243,205,.85)}" +
    ".mxSAlbum{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*200px),1fr));gap:calc(var(--u)*8px);margin-top:calc(var(--u)*8px)}" +
    ".mxSPhoto{border:1.5px solid rgba(122,100,64,.8);border-radius:calc(var(--u)*10px);background:#fffaf0;padding:calc(var(--u)*8px);text-align:center}" +
    ".mxSPhoto .cap{font-size:calc(var(--u)*11.5px);line-height:1.5;color:#5a4630;margin-top:calc(var(--u)*5px)}" +
    ".mxSChatTabs{display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;margin-bottom:calc(var(--u)*5px)}" +
    ".mxSChatTabs button,.mxSPreset button{cursor:pointer;border:1.5px solid #7a6440;background:rgba(43,33,24,.06);color:#2b2118;" +
    "border-radius:calc(var(--u)*999px);padding:calc(var(--u)*3px) calc(var(--u)*9px);font-weight:800;font-size:calc(var(--u)*11.5px)}" +
    ".mxSChatTabs button[aria-pressed='true']{background:linear-gradient(180deg,#b03a24,#86291a);color:#f7ecd2}" +
    ".mxSPreset{display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;margin-top:calc(var(--u)*5px)}" +
    ".mxSTabBadge{display:inline-block;min-width:calc(var(--u)*16px);border-radius:999px;background:#b03a24;color:#fff;" +
    "font-size:calc(var(--u)*10px);font-weight:900;padding:0 calc(var(--u)*4px);margin-left:calc(var(--u)*3px)}";
  document.head.appendChild(style);
})();

// ---- 景點（social-4：獨立安全小地圖，各有景物，唔再借野外地圖）----
var MXS_SPOTS = [
  { id: "yueya", name: "月牙泉畔", zone: "mxyueya", x: 840, y: 880, desc: "沙山環抱一彎清泉，晝夜都靚。", flavor: "泉水映住沙脊，風吹沙鳴好似琴聲。" },
  { id: "fengchan", name: "泰山封禪台", zone: "mxfengchan", x: 840, y: 880, desc: "登高望遠，雲海喺腳下翻。", flavor: "山風獵獵，遠山一層淡過一層。" },
  { id: "wanghai", name: "南戴河望海樓", zone: "mxwanghai", x: 760, y: 920, desc: "望渤海潮起潮落，聽浪聲。", flavor: "海天一色，潮聲一陣一陣推埋嚟。" },
  { id: "yeshi", name: "開封夜市", zone: "mxyeshi", x: 840, y: 920, desc: "燈火、食肆、雜耍，人間煙火。", flavor: "燈籠成串，糖炒栗子同羊肉湯嘅香氣混埋一齊。" },
  { id: "mogao", name: "莫高窟九層樓", zone: "mxmogao", x: 840, y: 880, desc: "壁畫飛天，千年一瞬。", flavor: "窟簷下風鈴輕響，壁畫嘅顏色靜靜發光。" },
  { id: "huanghe", name: "黃河渡口", zone: "mxhuanghe", x: 840, y: 880, desc: "大河滔滔，渡船來往。", flavor: "黃河水聲轟隆，船家號子遠遠傳嚟。" },
  { id: "huaqing", name: "華清池飛霜殿", zone: "mxhuaqing", x: 840, y: 900, desc: "溫泉水滑，行宮舊夢。", flavor: "溫泉霧氣裊裊，花香淡淡。" }
];
var MXS_ACTS = [
  { id: "view", name: "賞景", icon: "sun", dx: 0, dy: -150, expr: "驚訝" },
  { id: "tea", name: "品茶", icon: "chat", dx: -230, dy: 60, expr: "安睡" },
  { id: "fish", name: "釣魚", icon: "drop", dx: 240, dy: 80, expr: "驚訝" },
  { id: "poem", name: "對詩閒聊", icon: "manual", dx: -150, dy: -190, expr: "羞澀" },
  { id: "pot", name: "投壺", icon: "target", dx: 170, dy: -180, expr: "大笑" }
];
var MXS_TOPICS = [
  { id: "news", name: "江湖見聞", expr: "微笑" },
  { id: "wu", name: "武學心得", expr: "堅定" },
  { id: "heart", name: "心事", expr: "落淚" },
  { id: "joke", name: "講笑", expr: "大笑" }
];
// 關係適配：結義／拜師／知己，唔全部情緣
var MXS_REL = {
  atie: { kind: "結義", need: 50, title: "義結金蘭", passive: "攻擊同生命 +0.4%" },
  qingyi: { kind: "知己", need: 50, title: "青衫知己", passive: "攻擊同生命 +0.4%" },
  changqiang: { kind: "結義", need: 50, title: "槍膽義結", passive: "攻擊同生命 +0.4%" },
  tiequan: { kind: "結義", need: 50, title: "拳義金蘭", passive: "攻擊同生命 +0.4%" },
  xiaoyan: { kind: "知己", need: 50, title: "燕語知己", passive: "攻擊同生命 +0.4%" },
  wuying: { kind: "拜師", need: 50, title: "無影門下", passive: "攻擊同生命 +0.4%" },
  suwen: { kind: "知己", need: 50, title: "素心知己", passive: "攻擊同生命 +0.4%" },
  xuanseng: { kind: "拜師", need: 50, title: "玄僧門下", passive: "攻擊同生命 +0.4%" },
  huashi: { kind: "知己", need: 50, title: "飛天知己", passive: "攻擊同生命 +0.4%" },
  butou: { kind: "結義", need: 50, title: "鐵面義結", passive: "攻擊同生命 +0.4%" },
  taishanjianke: { kind: "拜師", need: 50, title: "泰山門下", passive: "攻擊同生命 +0.4%" }
};

// ---- 十一位性格台詞：活動五種＋閒聊四話題，逐位唔同 ----
var MXS_LINES = {
  atie: { view: "嘩，呢度望出去，心都闊晒。平時淨係顧住斬怪，原來江湖仲有咁嘅景。",
    tea: "茶淡咗啲，不過同你飲，淡都變甜。嚟，碰杯——當酒飲！",
    fish: "魚上釣啦！睇我一刀……唔係，慢慢拉，慢慢拉，唔好嚇走佢。",
    poem: "對詩我唔識，不過你念一句，我接一句「好！」都算對咗掛？",
    pot: "投壺我最拿手！睇我一箭入壺——唔入就當冇事發生。",
    chat: ["最近聽講黃河邊有水匪扮船家，你出門小心啲，有事叫我。",
      "刀法唔使花巧，劈得準、收得快就夠。你嗰招三連，節奏再穩啲就勁。",
      "我細個俾師父鬧到大，而家先知佢係驚我學壞。……唔講啦，飲茶。",
      "你知唔知點解刀客唔驚黑？因為佢有『刀光』照路啊，哈哈！"] },
  qingyi: { view: "山水如畫，劍客嘅心都要留一角俾風月。今日呢一幕，我記低咗。",
    tea: "茶要慢慢品，好似劍招要慢慢練。呢一杯，有回甘。",
    fish: "魚兒咬餌嗰下，同出劍嗰下一樣，要等，要準。……上釣啦。",
    poem: "你出上句，我對下句。對得唔好，你唔准笑我。……笑都得，細聲啲。",
    pot: "投壺講手腕同心定，同劍一樣。睇我呢一投——入唔入都唔好起哄。",
    chat: ["聽講莫高窟壁畫夜晚會發光，有機會同你去睇一次。",
      "劍貴在意不在招。你心定，招自然就準。",
      "我離開師門嗰日，師父冇講嘢，淨係遞咗把劍俾我。嗰下我差啲喊。",
      "你笑起嚟好似……冇嘢，當我冇講。飲茶啦。"] },
  changqiang: { view: "企得高望得遠，槍客就係要睇清成個戰場——同埋成片山河。",
    tea: "茶好，解渴又醒神。行軍嗰陣有杯熱茶，係福氣。",
    fish: "釣魚同守陣一樣，耐性行先。魚唔上釣，就當練定力。",
    poem: "對詩？我識一句：『長槍在手，天下我有』——係咪好有氣勢？",
    pot: "投壺距離咁近，我閉眼都入。……唔入嗰陣你當睇唔到。",
    chat: ["邊關最近平靜，係好事。太平日子先係我哋拚命嘅理由。",
      "槍要長，人要穩。企唔穩，幾長嘅槍都係擺設。",
      "我守過三年關，屋企人嘅樣都差唔多唔記得。好彩而家有你哋。",
      "我支槍咁長，轉身成日打到人。嗰次打到阿鐵，佢追咗我三條街。"] },
  tiequan: { view: "景靚！等我打套拳助興——唔好走，睇完先走！",
    tea: "茶太淡啦，下次帶我屋企嘅薑茶嚟，辣到你出汗，先叫過癮。",
    fish: "魚！睇我一拳……唔得唔得，釣魚要溫柔。慢慢嚟，慢慢嚟。",
    poem: "對詩我嚟：『拳頭大，道理大』——邊個唔服，出嚟講。",
    pot: "投壺？睇我一嘢擲入去！擲唔入就擲多次，擲到入為止！",
    chat: ["市集嗰檔燒餅越嚟越細塊，唔公道！下次我去同佢理論。",
      "拳法冇捷徑，一日打三千拳，打到手唔痛就入門啦。",
      "我男人走得早，一個人拉扯大個仔。捱過嚟啦，而家咩都唔驚。",
      "你嗰樣好似我隔籬檔賣菜嘅——唔好嬲，我係讚你親切！"] },
  xiaoyan: { view: "嘩——好靚呀！等我飛上去望吓……講笑咋，我冇翼，不過心飛咗上去啦。",
    tea: "呢杯茶有花香！你聞吓，係咪好似春天？",
    fish: "魚魚魚！快啲拉——哎呀，俾佢走咗。不過唔緊要，開心就得。",
    poem: "對詩我最鍾意！你一句我一句，唔准諗太耐，諗太耐罰飲茶。",
    pot: "投壺我百發百中㗎，弓手嘅眼唔會錯。睇住啦——",
    chat: ["我喺樹上見到隻白鷺生咗蛋，過幾日帶你去睇，唔准嚇佢。",
      "射箭要睇風，風向變，箭就偏。做人一樣，要識轉彎。",
      "我細個成日俾人笑矮，而家我射得最遠。哼，唔好睇小人。",
      "你知唔知燕子點解飛咁低？因為佢想同我打招呼呀！"] },
  wuying: { view: "……景唔錯。企喺呢度，冇人搵到我哋。幾好。",
    tea: "茶，我鍾意。苦，醒神。……多謝你陪我飲。",
    fish: "釣魚要靜。你已經好靜，唔錯。魚嚟啦，收線。",
    poem: "對詩……我唔識。不過你念，我聽。聽得明嘅。",
    pot: "投壺。暗器手嘅基本功。睇好——入咗。唔使拍手。",
    chat: ["最近有人喺黑市買江湖人嘅行蹤，你小心啲，唔好行夜路。",
      "出手之前先諗退路。冇退路嘅招，唔好出。",
      "我冇名，冇家。『無影』係人哋叫嘅。……你叫我，我會應。",
      "笑話？我唔識講。不過你笑嗰陣，我……唔講啦。"] },
  suwen: { view: "山水養人。望多陣，心火都降啲。你最近瞓得好唔好？",
    tea: "呢茶加咗菊花，清肝明目。你成日打打殺殺，要飲多啲。",
    fish: "魚上釣啦，輕手啲，唔好整傷佢。釣完放返佢都得，開心就好。",
    poem: "對詩好呀，養心。你一句，我一句，慢慢嚟，唔使急。",
    pot: "投壺我唔叻，不過陪你玩。入唔入都唔緊要，笑吓就好。",
    chat: ["最近天氣轉涼，記得加衣。傷風唔好硬撐，嚟搵我開藥。",
      "醫者先醫心。你心亂，招就亂。深呼吸，慢慢嚟。",
      "我救過好多人，救唔到嘅都唔少。夜晚諗起，仲會唔開心。",
      "你笑起嚟，病都好一半。呢句係醫囑，唔准唔聽。"] },
  xuanseng: { view: "阿彌陀佛。山河大地，皆是禪機。施主，你睇到咩？",
    tea: "茶禪一味。呢一杯，飲嘅係清淨。善哉。",
    fish: "釣魚而不殺生，釣起放生，功德無量。施主有慧根。",
    poem: "對詩好。『菩提本無樹』——施主接下句，唔使急，慢慢悟。",
    pot: "投壺亦是修行，心定手穩。入與不入，皆是緣法。……入咗，善哉。",
    chat: ["少林山道最近多咗遊人，方丈話，熱鬧都係修行。",
      "武功到最後，練嘅係心。心定，金鐘自響。",
      "貧僧出家前都有牽掛。放低唔係忘記，係唔再俾佢綁住。",
      "施主笑口常開，福報自來。貧僧呢句唔係笑話，係真心話。"] },
  huashi: { view: "呢個光影、呢個構圖——等我記低，返去畫入壁畫入面，要有你個背影。",
    tea: "茶煙裊裊，好似飛天嘅衣帶。飲茶都飲出畫意，你幾識揀地方。",
    fish: "魚躍出水面嗰下，弧線好靚！可惜冇帶筆，記喺心入面先。",
    poem: "對詩？詩畫本一家。你念詩，我喺心入面畫。念啦。",
    pot: "投壺嘅姿勢要靚，入唔入其次。……入咗！姿勢同結果都靚。",
    chat: ["莫高窟新修復咗一幅飛天，顏色靚到唔捨得眨眼。",
      "畫畫同練武一樣，手要穩，心要活。你嘅招有畫意。",
      "我畫咗半世飛天，飛天唔識笑。我想畫一幅識笑嘅，似你咁。",
      "你企定唔好郁，我幫你畫個像——講笑咋，你郁都得，我記得住。"] },
  butou: { view: "景係靚，不過企高望遠，順便睇吓有冇可疑人物。職業病，唔好介意。",
    tea: "茶好。開封府嘅茶冇咁香。難得唔使查案，慢慢飲。",
    fish: "釣魚同查案一樣，要等，要忍。魚同犯人一樣，急唔嚟。",
    poem: "對詩我唔叻，不過公文寫得多。……你念，我聽，聽完俾意見。",
    pot: "投壺講準頭，同擲鐵尺一樣。睇我呢一投，唔入就……再投。",
    chat: ["開封最近太平，夜市都熱鬧咗。太平就係我哋嘅功勞，唔好驕傲。",
      "刀法要正，心要正。心唔正，刀再快都係歪。",
      "我查過一宗冤案，差啲害咗好人。嗰次之後，我查案慢咗，但準咗。",
      "你笑起嚟唔似壞人。呢句係捕頭嘅專業判斷，唔准笑。"] },
  taishanjianke: { view: "泰山之巔，雲海翻騰。劍客登高，心劍合一。今日同你嚟，值。",
    tea: "山泉泡茶，清冽。飲完呢杯，劍意都清啲。",
    fish: "釣魚練心。心唔靜，魚唔嚟；心唔靜，劍唔準。同一道理。",
    poem: "對詩好。『會當凌絕頂』——你接下句，接得好，我教你一招。",
    pot: "投壺如出劍，一擊即中。睇好——入。唔錯，你都試吓。",
    chat: ["泰山十八盤最近有劍客比劍，輸嘅請飲酒。江湖就係咁熱鬧。",
      "劍要快，更要準。快而不準，係莽夫；準而不快，係書生。",
      "我喺泰山練劍十年，師父走嗰日，山上落雪。我企咗成晚。",
      "你笑嗰陣，劍氣都柔咗。呢句唔係笑話，係觀察。"] }
};
var MXS_REL_LINES = {
  atie: "今日起，你我義結金蘭！有福同享，有難同當，邊個蝦你，先問過我把刀！",
  qingyi: "知己難求。往後山水江湖，有你同行，我嘅劍就唔孤單啦。",
  changqiang: "結義！我支槍守邊關，也守你呢個兄弟姊妹。講得出，做得到。",
  tiequan: "結義啦！以後你就係我屋企人，邊個欺負你，我一拳打過去！",
  xiaoyan: "知己！以後有好玩嘅第一時間叫你，有唔開心都要同我講，唔准收埋。",
  wuying: "拜師……我冇教過人。不過你肯學，我就教。暗器同做人，一齊教。",
  suwen: "知己。往後你受傷我醫，你開心我陪。呢句說話，講一世。",
  xuanseng: "施主拜入貧僧門下，修武更修心。阿彌陀佛，善哉善哉。",
  huashi: "知己。我會將你畫入壁畫，千年之後，人哋都知我哋一齊睇過山水。",
  butou: "結義！公事公辦，私交私交。邊個冤枉你，我查到底。",
  taishanjianke: "拜入泰山門下，劍要正，心要正。往後我教你劍，你教我笑。"
};
var MXS_MAIL_LINES = {
  daily: ["今日天氣好，諗起你。江湖路遠，記得食飯瞓覺，唔好成日打打殺殺。",
    "路過市集見到好嘢，諗起你。得閒嚟坐吓，茶我請。",
    "昨晚發夢同你去遊山玩水，醒咗笑咗。幾時真係去一次？"],
  invite: ["得閒唔得閒？想約你去遊玩吓，賞景品茶，唔打怪嗰種。你話事，去邊都得。",
    "我發現個好地方，景靚人少。想同你去，唔帶刀嗰種去法。"],
  festival: ["佳節將至，問候一聲。願你歲歲平安，江湖順遂，笑口常開。",
    "節日快樂！記得食好啲，唔好掛住練功。身體要緊。"]
};

// ===== social-4：獨立地圖場景（茶館內景＋七景點）=====
// 活動點係絕對座標，坐落景物旁；黃圈／標籤可撳，唔使企啱位。
var MXS_SCENES = {
  mxtea: { exit: [780, 1015],
    rects: [[0, 0, 1560, 215], [120, 250, 400, 190], [1080, 250, 360, 155],
      [1090, 680, 180, 95], [1275, 515, 160, 65]],
    circles: [[430, 720, 64], [760, 620, 64], [1080, 905, 64], [180, 520, 26], [1380, 520, 26]] },
  mxyueya: { exit: [840, 1040], rects: [], circles: [],
    acts: { view: [840, 200], tea: [430, 875], fish: [840, 645], poem: [1250, 830], pot: [1290, 295] } },
  mxfengchan: { exit: [840, 1040], rects: [], circles: [],
    acts: { view: [840, 455], tea: [370, 790], fish: [1260, 925], poem: [420, 455], pot: [1250, 455] } },
  mxwanghai: { exit: [840, 1040], circles: [],
    rects: [[0, 0, 620, 300], [780, 0, 900, 300]],
    acts: { view: [1350, 625], tea: [370, 800], fish: [700, 315], poem: [380, 500], pot: [1050, 880] } },
  mxyeshi: { exit: [840, 1045], rects: [], circles: [],
    acts: { view: [840, 455], tea: [350, 650], fish: [1320, 645], poem: [840, 790], pot: [350, 920] } },
  mxmogao: { exit: [840, 1040], rects: [], circles: [],
    acts: { view: [850, 575], tea: [370, 800], fish: [1280, 935], poem: [420, 520], pot: [1250, 520] } },
  mxhuanghe: { exit: [840, 1040], rects: [], circles: [],
    acts: { view: [420, 540], tea: [370, 855], fish: [845, 305], poem: [1250, 560], pot: [1260, 870] } },
  mxhuaqing: { exit: [840, 1040], rects: [], circles: [],
    acts: { view: [840, 735], tea: [360, 820], fish: [1290, 710], poem: [390, 540], pot: [1280, 935] } }
};
function mxSScene(z) { return MXS_SCENES[z || zone] || null; }
function mxSIsSocialZone(z) { return !!MXS_SCENES[z || zone]; }
function mxSText(x, y, text, size, color) {
  ctx.fillStyle = color || "#ffe9a8";
  ctx.font = "900 " + size + "px 'Noto Serif TC','Songti TC',serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}
function mxSBox(x, y, w, h, fill, stroke, rad) {
  ctx.fillStyle = fill; rr(ctx, x, y, w, h, rad || 8); ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); }
}
function mxSWaves(x0, x1, y0, rows, gap, time, color) {
  ctx.strokeStyle = color || "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.lineCap = "round";
  for (var r = 0; r < rows; r++) {
    var y = y0 + r * gap + Math.sin(time * 1.6 + r * 2.1) * 4;
    for (var x = x0 + (r % 3) * 90; x < x1 - 90; x += 270) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 45, y - 10, x + 90, y);
      ctx.quadraticCurveTo(x + 135, y + 10, x + 180, y);
      ctx.stroke();
    }
  }
}
function mxSReeds(x, y) {
  ctx.strokeStyle = "#3f7a34"; ctx.lineWidth = 4; ctx.lineCap = "round";
  for (var i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 11, y + 16);
    ctx.quadraticCurveTo(x + i * 14, y - 18, x + i * 19, y - 44 - Math.abs(i) * 3);
    ctx.stroke();
  }
  ctx.fillStyle = "#8a5a34";
  ctx.beginPath(); ctx.ellipse(x, y - 48, 6, 15, 0, 0, Math.PI * 2); ctx.fill();
}
function mxSTableProp(x, y) {
  ctx.fillStyle = "rgba(50,40,20,.28)";
  ctx.beginPath(); ctx.ellipse(x, y + 34, 66, 16, 0, 0, Math.PI * 2); ctx.fill();
  [[-58, 26], [58, 26], [-58, -22], [58, -22]].forEach(function (s) {
    ctx.fillStyle = "#7a4a2f";
    ctx.beginPath(); ctx.ellipse(x + s[0], y + s[1], 17, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#96603a";
    ctx.beginPath(); ctx.ellipse(x + s[0], y + s[1] - 4, 17, 10, 0, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = "#6e4a2f";
  ctx.beginPath(); ctx.ellipse(x, y + 8, 52, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#a67c52";
  ctx.beginPath(); ctx.ellipse(x, y, 54, 31, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#6e4a2f"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "#31556e";
  ctx.beginPath(); ctx.ellipse(x - 8, y - 8, 15, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x - 8, y - 19, 5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#31556e"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 5, y - 12); ctx.lineTo(x + 20, y - 18); ctx.stroke();
  ctx.fillStyle = "#f6ecd2";
  [[-30, 8], [24, 10], [2, 16]].forEach(function (c) {
    ctx.beginPath(); ctx.ellipse(x + c[0], y + c[1], 9, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8a6a42"; ctx.lineWidth = 1.6; ctx.stroke();
  });
  ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 26);
  ctx.quadraticCurveTo(x - 18, y - 40, x - 10, y - 52);
  ctx.stroke();
}
function mxSSteleProp(x, y, label) {
  ctx.fillStyle = "rgba(50,40,20,.28)";
  ctx.beginPath(); ctx.ellipse(x, y + 30, 44, 12, 0, 0, Math.PI * 2); ctx.fill();
  mxSBox(x - 34, y - 78, 68, 112, "#9a9284", "#5a4630", 12);
  mxSBox(x - 26, y - 68, 52, 88, "#b8b0a0", null, 8);
  mxSText(x, y - 34, label, 21, "#4a3826");
  ctx.strokeStyle = "rgba(74,56,38,.6)"; ctx.lineWidth = 2;
  for (var i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(x - 16, y + 2 + i * 13); ctx.lineTo(x + 16, y + 2 + i * 13); ctx.stroke();
  }
}
function mxSPotProp(x, y) {
  ctx.fillStyle = "rgba(50,40,20,.28)";
  ctx.beginPath(); ctx.ellipse(x, y + 26, 40, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#8c4a2f";
  ctx.beginPath();
  ctx.moveTo(x - 24, y + 24); ctx.lineTo(x - 13, y - 26); ctx.lineTo(x + 13, y - 26); ctx.lineTo(x + 24, y + 24);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#5e2c1c"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = "#3a2418";
  ctx.beginPath(); ctx.ellipse(x, y - 26, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#c9a441"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
  [[-8, -64], [6, -72]].forEach(function (a) {
    ctx.beginPath(); ctx.moveTo(x + a[0] * 0.3, y - 28); ctx.lineTo(x + a[0], y + a[1]); ctx.stroke();
    ctx.fillStyle = "#c0392b";
    ctx.beginPath(); ctx.arc(x + a[0], y + a[1], 5, 0, Math.PI * 2); ctx.fill();
  });
  mxSText(x, y + 6, "壺", 17, "#ffe9a8");
}
function mxSLanternProp(x, y, color, time) {
  var sway = Math.sin(time * 1.7 + x * 0.01) * 4;
  ctx.strokeStyle = "rgba(43,33,24,.8)"; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x, y - 58); ctx.lineTo(x + sway, y - 24); ctx.stroke();
  ctx.fillStyle = "rgba(255,190,80,.20)";
  ctx.beginPath(); ctx.arc(x + sway, y, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color || "#c0392b";
  ctx.beginPath(); ctx.ellipse(x + sway, y, 21, 25, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#7a2418"; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = "rgba(255,233,168,.65)"; ctx.lineWidth = 1.8;
  [-12, 0, 12].forEach(function (dx) {
    ctx.beginPath();
    ctx.moveTo(x + sway + dx, y - 22);
    ctx.quadraticCurveTo(x + sway + dx * 1.35, y, x + sway + dx, y + 22);
    ctx.stroke();
  });
  mxSText(x + sway, y, "燈", 16, "#ffe9a8");
  ctx.strokeStyle = "#c9a441"; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(x + sway, y + 25); ctx.lineTo(x + sway, y + 42); ctx.stroke();
}
function mxSLanternString(drawables, x0, x1, y, n, time) {
  drawables.push({ baseY: y + 60, draw: function () {
    ctx.strokeStyle = "rgba(43,33,24,.75)"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x0, y - 66);
    ctx.quadraticCurveTo((x0 + x1) / 2, y - 26, x1, y - 66); ctx.stroke();
    var cols = ["#c0392b", "#e8a33d", "#c9557a", "#2e7d74"];
    for (var i = 0; i < n; i++) {
      var t = n === 1 ? 0.5 : i / (n - 1);
      var lx = x0 + (x1 - x0) * t;
      var ly = y - 66 + Math.sin(t * Math.PI) * 40 + 58;
      mxSLanternProp(lx, ly, cols[i % cols.length], time);
    }
  } });
}
function mxSBoatProp(x, y, label) {
  ctx.fillStyle = "rgba(30,50,60,.30)";
  ctx.beginPath(); ctx.ellipse(x, y + 34, 118, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#7a4a2f";
  ctx.beginPath();
  ctx.moveTo(x - 118, y); ctx.lineTo(x + 118, y); ctx.lineTo(x + 82, y + 38); ctx.lineTo(x - 82, y + 38);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#4a2c1c"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#a67c52"; ctx.fillRect(x - 104, y - 10, 208, 13);
  ctx.fillStyle = "#8c2b21";
  ctx.beginPath();
  ctx.moveTo(x - 52, y - 12); ctx.quadraticCurveTo(x, y - 66, x + 52, y - 12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#5e1c12"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = "#4a2c1c"; ctx.lineWidth = 5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x + 92, y - 34); ctx.lineTo(x + 128, y + 30); ctx.stroke();
  if (label) mxSText(x, y + 20, label, 17, "#ffe9a8");
}
function mxSBlossomProp(x, y, r, time) {
  ctx.fillStyle = "rgba(50,40,20,.22)";
  ctx.beginPath(); ctx.ellipse(x, y + 8, r * 0.9, r * 0.26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#5e4030"; ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.quadraticCurveTo(x + 8, y - r * 0.8, x - 6, y - r * 1.35); ctx.stroke();
  [[0, -1.55, 1], [-0.72, -1.2, 0.72], [0.72, -1.25, 0.78]].forEach(function (c) {
    ctx.fillStyle = "#e8a8c0";
    ctx.beginPath(); ctx.arc(x + c[0] * r, y + c[1] * r, r * c[2], 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f6c8dc";
    ctx.beginPath(); ctx.arc(x + c[0] * r - r * 0.25, y + c[1] * r - r * 0.25, r * c[2] * 0.55, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = "rgba(246,200,220,.85)";
  for (var i = 0; i < 6; i++) {
    var px = x - r + ((i * 53 + Math.floor(time * 14)) % (r * 2));
    var py = y - r * 0.4 + ((i * 37 + Math.floor(time * 22)) % 70);
    ctx.beginPath(); ctx.ellipse(px, py, 6, 3.4, 0.6, 0, Math.PI * 2); ctx.fill();
  }
}
function mxSSceneGround(ctx2, camX, camY, vw, vh, time, def) {
  var z = def._zone, W = mapW(z), H = mapH(z);
  ctx.fillStyle = (z === "mxtea" || z === "mxyeshi") ? "#241c2e" : "#3a3226";
  ctx.fillRect(camX, camY, vw, vh);
  if (z === "mxtea") {
    // 木地板
    ctx.fillStyle = "#a67c52"; ctx.fillRect(0, 0, W, H);
    for (var fy = 215; fy < H; fy += 46) {
      ctx.fillStyle = ((fy / 46) % 2 === 0) ? "rgba(255,240,210,.10)" : "rgba(90,55,25,.12)";
      ctx.fillRect(0, fy, W, 46);
      ctx.strokeStyle = "rgba(90,55,25,.45)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(W, fy); ctx.stroke();
    }
    for (var fx = 90; fx < W; fx += 180) {
      ctx.strokeStyle = "rgba(90,55,25,.28)";
      ctx.beginPath(); ctx.moveTo(fx, 215); ctx.lineTo(fx, H); ctx.stroke();
    }
    // 後牆：窗格、招牌、對聯
    ctx.fillStyle = "#f3e5c3"; ctx.fillRect(0, 0, W, 215);
    ctx.fillStyle = "#6e4a2f"; ctx.fillRect(0, 198, W, 17);
    ctx.fillRect(0, 0, W, 26);
    [150, 470, 950, 1270].forEach(function (wx) {
      mxSBox(wx, 52, 150, 118, "#cfe4e0", "#6e4a2f", 6);
      ctx.strokeStyle = "rgba(110,74,47,.75)"; ctx.lineWidth = 3;
      for (var i = 1; i < 4; i++) {
        ctx.beginPath(); ctx.moveTo(wx + i * 37.5, 52); ctx.lineTo(wx + i * 37.5, 170); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx, 52 + i * 29.5); ctx.lineTo(wx + 150, 52 + i * 29.5); ctx.stroke();
      }
    });
    mxSBox(W / 2 - 205, 42, 410, 92, "#2b2118", "#c9a441", 10);
    mxSText(W / 2, 80, "聽雨茶館", 44, "#ffe9a8");
    mxSText(W / 2, 116, "江湖茶館 · 唔打唔殺", 19, "#e8d5a0");
    [[W / 2 - 268, "茶"], [W / 2 + 238, "酒"]].forEach(function (sc) {
      mxSBox(sc[0], 42, 52, 150, "#8c2b21", "#c9a441", 6);
      mxSText(sc[0] + 26, 92, sc[1], 30, "#ffe9a8");
      mxSText(sc[0] + 26, 142, sc[1] === "茶" ? "香" : "暖", 30, "#ffe9a8");
    });
    // 地氈＋說書台面
    ctx.fillStyle = "rgba(140,43,33,.30)";
    rr(ctx, 470, 540, 620, 360, 26); ctx.fill();
    ctx.strokeStyle = "rgba(201,164,65,.8)"; ctx.lineWidth = 3;
    ctx.setLineDash([16, 11]); rr(ctx, 470, 540, 620, 360, 26); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#8a5a34"; ctx.fillRect(120, 250, 400, 190);
    ctx.fillStyle = "#96603a"; ctx.fillRect(120, 250, 400, 150);
    ctx.strokeStyle = "rgba(90,55,25,.5)"; ctx.lineWidth = 2;
    for (var sy = 285; sy < 440; sy += 36) {
      ctx.beginPath(); ctx.moveTo(120, sy); ctx.lineTo(520, sy); ctx.stroke();
    }
    mxSBox(168, 262, 304, 104, "#f6ecd2", "#7a4a2f", 8);
    ctx.strokeStyle = "rgba(74,90,70,.75)"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(190, 340); ctx.lineTo(255, 292); ctx.lineTo(315, 332); ctx.lineTo(380, 288); ctx.lineTo(450, 340);
    ctx.stroke();
    mxSText(320, 282, "說書", 24, "#8c2b21");
    // 側牆陰影
    ctx.fillStyle = "rgba(70,45,25,.35)";
    ctx.fillRect(0, 215, 54, H - 215); ctx.fillRect(W - 54, 215, 54, H - 215);
    ctx.strokeStyle = "#4a2c1c"; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, H - 8);
    return;
  }
  ctx.fillStyle = def.ground; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = def.alt;
  for (var i2 = 0; i2 < 26; i2++) {
    var ax = (i2 * 397) % (W - 160) + 80, ay = (i2 * 271) % (H - 160) + 80;
    ctx.beginPath(); ctx.ellipse(ax, ay, 120, 44, (i2 % 5) * 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = def.path; ctx.globalAlpha = 0.55;
  ctx.fillRect(W / 2 - 72, 150, 144, H - 150);
  ctx.fillRect(150, H - 300, W - 300, 110);
  ctx.globalAlpha = 1;
  if (z === "mxyueya") {
    ctx.fillStyle = "#e2c384";
    [[300, 190, 430, 120], [1380, 180, 460, 130], [840, 90, 620, 110], [180, 560, 300, 90], [1500, 560, 300, 90]]
      .forEach(function (d) {
        ctx.beginPath(); ctx.ellipse(d[0], d[1], d[2], d[3], 0, 0, Math.PI * 2); ctx.fill();
      });
    ctx.strokeStyle = "rgba(163,95,31,.55)"; ctx.lineWidth = 4;
    [[300, 190, 430], [1380, 180, 460], [840, 90, 620]].forEach(function (d) {
      ctx.beginPath(); ctx.ellipse(d[0], d[1], d[2], d[2] * 0.28, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    });
    // 月牙泉：一彎清泉，沙丘咬入東北角
    ctx.fillStyle = "#2e8aa5";
    ctx.beginPath(); ctx.ellipse(840, 430, 330, 170, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4ab5c9";
    ctx.beginPath(); ctx.ellipse(800, 415, 285, 138, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = def.ground;
    ctx.beginPath(); ctx.ellipse(985, 345, 305, 152, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(163,95,31,.7)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(985, 345, 305, 152, -0.35, Math.PI * 0.55, Math.PI * 1.25); ctx.stroke();
    mxSWaves(560, 900, 470, 3, 42, time);
  } else if (z === "mxfengchan") {
    ctx.fillStyle = "#9a9284";
    rr(ctx, 500, 385, 680, 105, 14); ctx.fill();
    ctx.fillStyle = "#b0a892"; rr(ctx, 545, 385, 590, 72, 12); ctx.fill();
    ctx.strokeStyle = "rgba(90,70,48,.65)"; ctx.lineWidth = 3;
    for (var sx = 590; sx < 1100; sx += 64) {
      ctx.beginPath(); ctx.moveTo(sx, 390); ctx.lineTo(sx, 452); ctx.stroke();
    }
    ctx.fillStyle = "#3a9ab5";
    ctx.beginPath(); ctx.ellipse(1260, 790, 185, 100, 0, 0, Math.PI * 2); ctx.fill();
    mxSWaves(1130, 1360, 760, 2, 44, time);
    ctx.fillStyle = "rgba(255,255,255,.82)";
    [[180, 1030], [520, 1075], [1180, 1075], [1520, 1020], [120, 330], [1560, 300]].forEach(function (c, ci) {
      var cx = c[0] + Math.sin(time * 0.5 + ci * 1.7) * 16;
      ctx.beginPath();
      ctx.ellipse(cx, c[1], 150, 42, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - 80, c[1] + 12, 95, 32, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 85, c[1] + 10, 100, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (z === "mxwanghai") {
    ctx.fillStyle = "#2e7d9a"; ctx.fillRect(0, 0, W, 300);
    ctx.fillStyle = "#3a96b5"; ctx.fillRect(0, 190, W, 110);
    mxSWaves(40, W - 40, 70, 5, 46, time);
    ctx.fillStyle = "#f2e3b8"; ctx.fillRect(0, 300, W, 42);
    ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 5;
    ctx.beginPath();
    for (var wx2 = 0; wx2 <= W; wx2 += 60)
      ctx.lineTo(wx2, 304 + Math.sin(wx2 * 0.02 + time * 2) * 5);
    ctx.stroke();
    // 棧橋
    ctx.fillStyle = "#8a5a34"; ctx.fillRect(620, 205, 160, 210);
    ctx.fillStyle = "#a67c52";
    for (var py = 215; py < 410; py += 30) ctx.fillRect(628, py, 144, 20);
    ctx.fillStyle = "#6e4a2f";
    ctx.fillRect(612, 205, 12, 210); ctx.fillRect(776, 205, 12, 210);
  } else if (z === "mxyeshi") {
    ctx.fillStyle = "rgba(255,190,80,.13)";
    [[420, 520], [840, 620], [1260, 520], [420, 900], [1260, 900]].forEach(function (g) {
      ctx.beginPath(); ctx.ellipse(g[0], g[1], 300, 130, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#2e4a7a";
    ctx.beginPath(); ctx.ellipse(1320, 500, 175, 95, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,200,100,.85)";
    for (var li = 0; li < 9; li++) {
      ctx.beginPath();
      ctx.arc(1210 + (li * 47) % 220, 455 + (li * 31) % 85, 5, 0, Math.PI * 2); ctx.fill();
    }
    mxSWaves(1200, 1420, 490, 2, 40, time, "rgba(200,220,255,.5)");
  } else if (z === "mxmogao") {
    ctx.fillStyle = "#c98a5a"; ctx.fillRect(0, 0, W, 305);
    ctx.strokeStyle = "rgba(120,70,35,.55)"; ctx.lineWidth = 4;
    [70, 140, 215, 285].forEach(function (ly) {
      ctx.beginPath(); ctx.moveTo(0, ly);
      for (var lx = 0; lx <= W; lx += 120) ctx.lineTo(lx, ly + Math.sin(lx * 0.01 + ly) * 7);
      ctx.stroke();
    });
    // 窟龕兩排（九層樓遮住中間）
    for (var row = 0; row < 2; row++) {
      for (var col = 0; col < 9; col++) {
        var nx = 95 + col * 185, ny = 62 + row * 128;
        if (nx > 620 && nx < 1080) continue;
        ctx.fillStyle = "#5e3a22";
        ctx.beginPath();
        ctx.moveTo(nx - 42, ny + 78); ctx.lineTo(nx - 42, ny + 8);
        ctx.quadraticCurveTo(nx, ny - 38, nx + 42, ny + 8);
        ctx.lineTo(nx + 42, ny + 78); ctx.closePath(); ctx.fill();
        ctx.fillStyle = ["#c9557a", "#2e7d74", "#c9a441", "#7a3b6e"][(col + row) % 4];
        ctx.beginPath(); ctx.arc(nx, ny + 30, 17, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#f2c79b";
        ctx.beginPath(); ctx.arc(nx, ny + 8, 9, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = "#3a9ab5";
    ctx.beginPath(); ctx.ellipse(1280, 805, 180, 100, 0, 0, Math.PI * 2); ctx.fill();
    mxSWaves(1150, 1380, 780, 2, 42, time);
  } else if (z === "mxhuanghe") {
    ctx.fillStyle = "#c9974a"; ctx.fillRect(0, 190, W, 190);
    ctx.fillStyle = "#b87f38"; ctx.fillRect(0, 190, W, 46);
    mxSWaves(40, W - 40, 255, 3, 44, time, "rgba(255,240,210,.6)");
    ctx.fillStyle = "#a88a5e"; ctx.fillRect(0, 380, W, 34);
    // 渡口棧橋
    ctx.fillStyle = "#8a5a34"; ctx.fillRect(760, 185, 170, 255);
    ctx.fillStyle = "#a67c52";
    for (var py2 = 195; py2 < 435; py2 += 30) ctx.fillRect(768, py2, 154, 20);
    ctx.fillStyle = "#6e4a2f";
    ctx.fillRect(752, 185, 12, 255); ctx.fillRect(926, 185, 12, 255);
  } else if (z === "mxhuaqing") {
    ctx.fillStyle = "#8a7a62";
    ctx.beginPath(); ctx.ellipse(840, 482, 352, 184, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4ab5a5";
    ctx.beginPath(); ctx.ellipse(840, 475, 335, 170, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#7ad0c0";
    ctx.beginPath(); ctx.ellipse(800, 460, 270, 128, 0, 0, Math.PI * 2); ctx.fill();
    mxSWaves(600, 1020, 470, 3, 44, time);
    ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 5; ctx.lineCap = "round";
    for (var si = 0; si < 5; si++) {
      var sx2 = 640 + si * 100, sway2 = Math.sin(time * 1.3 + si * 1.9) * 12;
      ctx.beginPath();
      ctx.moveTo(sx2, 430);
      ctx.quadraticCurveTo(sx2 + sway2, 385, sx2 - sway2, 338);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = "rgba(90,64,36,.85)"; ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, W - 72, H - 72);
}
function mxSTeaSeats() {
  return [[348, 700, 1], [512, 700, 1], [678, 600, 1], [842, 600, 1],
    [610, 485, 0], [1180, 905, 1]];
}
function mxSSceneProps(drawables, time) {
  var z = zone, sc = mxSScene(z);
  if (!sc) return;
  function push(baseY, fn) { drawables.push({ baseY: baseY, draw: fn }); }
  if (z === "mxtea") {
    // 說書台桌＋醒木
    push(438, function () {
      mxSBox(245, 392, 150, 34, "#6e4a2f", "#4a2c1c", 6);
      mxSBox(300, 378, 42, 16, "#2b2118", "#c9a441", 4);
      mxSText(320, 410, "醒木一拍", 16, "#ffe9a8");
    });
    // 櫃台＋酒罈茶罐架
    push(408, function () {
      mxSBox(1080, 292, 360, 112, "#7a4a2f", "#4a2c1c", 8);
      mxSBox(1066, 278, 388, 30, "#96603a", "#4a2c1c", 8);
      for (var i = 0; i < 5; i++) {
        var jx = 1125 + i * 66;
        ctx.fillStyle = ["#31556e", "#8c2b21", "#4a7a3a", "#c97b2d", "#7a3b6e"][i];
        ctx.beginPath(); ctx.ellipse(jx, 262, 21, 25, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#2b2118"; ctx.fillRect(jx - 10, 232, 20, 10);
      }
      mxSText(1260, 352, "櫃台", 24, "#ffe9a8");
    });
    // 留言板
    push(628, function () {
      ctx.fillStyle = "#6e4a2f";
      ctx.fillRect(1292, 545, 14, 86); ctx.fillRect(1394, 545, 14, 86);
      mxSBox(1275, 500, 160, 104, "#8a5a34", "#4a2c1c", 8);
      mxSBox(1287, 512, 136, 80, "#f6ecd2", null, 5);
      mxSText(1355, 528, "留言板", 20, "#8c2b21");
      ctx.strokeStyle = "rgba(90,70,48,.7)"; ctx.lineWidth = 2.4;
      [548, 566, 584].forEach(function (ly, i2) {
        ctx.beginPath(); ctx.moveTo(1302, ly); ctx.lineTo(1408 - i2 * 22, ly); ctx.stroke();
      });
    });
    // 棋桌
    push(778, function () {
      ctx.fillStyle = "rgba(50,40,20,.28)";
      ctx.beginPath(); ctx.ellipse(1180, 778, 96, 18, 0, 0, Math.PI * 2); ctx.fill();
      mxSBox(1090, 680, 180, 92, "#a67c52", "#6e4a2f", 8);
      mxSBox(1112, 692, 136, 68, "#e8d5a0", "#8a6a42", 4);
      ctx.strokeStyle = "rgba(90,70,48,.8)"; ctx.lineWidth = 1.8;
      for (var i3 = 1; i3 < 6; i3++) {
        ctx.beginPath(); ctx.moveTo(1112 + i3 * 22.6, 692); ctx.lineTo(1112 + i3 * 22.6, 760); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(1112, 692 + i3 * 11.3); ctx.lineTo(1248, 692 + i3 * 11.3); ctx.stroke();
      }
      [[1157, 715, "#c0392b"], [1203, 726, "#2b2118"], [1180, 748, "#c0392b"], [1225, 704, "#2b2118"]]
        .forEach(function (pc) {
          ctx.fillStyle = "#f6ecd2";
          ctx.beginPath(); ctx.arc(pc[0], pc[1], 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = pc[2]; ctx.lineWidth = 2; ctx.stroke();
          mxSText(pc[0], pc[1], pc[2] === "#c0392b" ? "車" : "馬", 12, pc[2]);
        });
      mxSText(1180, 788, "棋桌", 17, "#5a4630");
    });
    [[430, 720], [760, 620], [1080, 905]].forEach(function (t) {
      push(t[1] + 36, function () { mxSTableProp(t[0], t[1]); });
    });
    // 柱＋燈籠串＋門口
    [[180, 520], [1380, 520]].forEach(function (pl) {
      push(pl[1] + 10, function () {
        ctx.fillStyle = "#8c2b21"; ctx.fillRect(pl[0] - 17, pl[1] - 215, 34, 225);
        ctx.fillStyle = "#6e2118"; ctx.fillRect(pl[0] - 23, pl[1] - 215, 46, 20);
        ctx.fillRect(pl[0] - 23, pl[1] - 12, 46, 22);
        mxSText(pl[0], pl[1] - 120, "茶", 24, "#ffe9a8");
      });
    });
    mxSLanternString(drawables, 240, 700, 300, 4, time);
    mxSLanternString(drawables, 860, 1320, 300, 4, time);
    push(1080, function () {
      ctx.fillStyle = "#4a2c1c";
      ctx.fillRect(672, 918, 26, 162); ctx.fillRect(862, 918, 26, 162);
      mxSBox(648, 884, 264, 46, "#2b2118", "#c9a441", 10);
      mxSText(780, 907, "門口 · 返原地", 24, "#ffe9a8");
      ctx.fillStyle = "rgba(74,122,58,.85)";
      ctx.fillRect(698, 930, 52, 118); ctx.fillRect(810, 930, 52, 118);
      ctx.strokeStyle = "rgba(43,33,24,.6)"; ctx.lineWidth = 2;
      for (var i4 = 1; i4 < 4; i4++) {
        ctx.beginPath(); ctx.moveTo(698 + i4 * 13, 930); ctx.lineTo(698 + i4 * 13, 1048); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(810 + i4 * 13, 930); ctx.lineTo(810 + i4 * 13, 1048); ctx.stroke();
      }
    });
    return;
  }
  // 同遊景點共通景物：茶桌／詩碑／投壺壺坐落活動點旁
  var acts = sc.acts;
  push(acts.tea[1] - 10, function () { mxSTableProp(acts.tea[0], acts.tea[1] - 46); });
  push(acts.poem[1] - 60, function () { mxSSteleProp(acts.poem[0], acts.poem[1] - 52, "詩"); });
  push(acts.pot[1] - 20, function () { mxSPotProp(acts.pot[0], acts.pot[1] - 44); });
  push(952, function () {
    drawSignpost(ctx, 620, 952, MAP_DEFS[z].name, "安全區 · 撳黃圈玩");
  });
  if (z === "mxyueya") {
    [[545, 565], [620, 600], [1075, 575], [1150, 540]].forEach(function (r) {
      push(r[1] + 18, function () { mxSReeds(r[0], r[1]); });
    });
  } else if (z === "mxfengchan") {
    push(acts.view[1] + 8, function () {
      ctx.fillStyle = "#6e4a2f";
      ctx.beginPath(); ctx.ellipse(acts.view[0], acts.view[1] - 58, 34, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c9a441";
      ctx.beginPath(); ctx.ellipse(acts.view[0], acts.view[1] - 68, 30, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(acts.view[0], acts.view[1] - 78);
      ctx.quadraticCurveTo(acts.view[0] + Math.sin(time * 1.6) * 12, acts.view[1] - 118,
        acts.view[0] - Math.sin(time * 1.6) * 10, acts.view[1] - 152);
      ctx.stroke();
    });
    [[1120, 880], [1405, 855]].forEach(function (r) {
      push(r[1] + 18, function () { mxSReeds(r[0], r[1]); });
    });
  } else if (z === "mxwanghai") {
    push(300, function () { mxSBoatProp(430, 235, "漁船"); });
    push(acts.fish[1] + 6, function () { mxSReeds(acts.fish[0] - 105, acts.fish[1] + 30); });
  } else if (z === "mxyeshi") {
    mxSLanternString(drawables, 220, 760, 470, 5, time);
    mxSLanternString(drawables, 920, 1460, 470, 5, time);
    mxSLanternString(drawables, 420, 1260, 700, 6, time);
  } else if (z === "mxmogao") {
    [[1120, 880], [1445, 860]].forEach(function (r) {
      push(r[1] + 18, function () { mxSReeds(r[0], r[1]); });
    });
    push(acts.view[1] - 120, function () {
      mxSBox(acts.view[0] - 86, acts.view[1] - 96, 172, 62, "#f6ecd2", "#8a5a34", 8);
      mxSText(acts.view[0], acts.view[1] - 72, "飛天壁畫", 21, "#8c2b21");
      ctx.strokeStyle = "#c9557a"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(acts.view[0] - 58, acts.view[1] - 48);
      ctx.quadraticCurveTo(acts.view[0], acts.view[1] - 70, acts.view[0] + 58, acts.view[1] - 48);
      ctx.stroke();
    });
  } else if (z === "mxhuanghe") {
    push(340, function () { mxSBoatProp(1085, 285, "渡船"); });
    [[180, 420], [300, 445], [1420, 430]].forEach(function (r) {
      push(r[1] + 18, function () { mxSReeds(r[0], r[1]); });
    });
  } else if (z === "mxhuaqing") {
    [[260, 705], [1450, 525], [300, 255], [1420, 900]].forEach(function (t) {
      push(t[1] + 10, function () { mxSBlossomProp(t[0], t[1], 52, time); });
    });
  }
}
function mxSDrawRing(x, y, label, done, time, exitRing) {
  var pulse = 1 + Math.sin(time * 3.2) * 0.07;
  ctx.save();
  ctx.strokeStyle = exitRing ? "rgba(46,125,116,.95)"
    : done ? "rgba(122,100,64,.75)" : "rgba(217,164,65,.98)";
  ctx.fillStyle = exitRing ? "rgba(120,220,200,.22)"
    : done ? "rgba(122,100,64,.14)" : "rgba(255,233,168,.32)";
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, y, 64 * pulse, 38 * pulse, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.ellipse(x, y, 48 * pulse, 27 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = exitRing ? "#2e7d74" : done ? "#7a6440" : "#d9a441";
  ctx.beginPath(); ctx.arc(x, y - 62 + Math.sin(time * 3.2) * 5, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#fff7e0"; ctx.lineWidth = 2.4; ctx.stroke();
  mxSText(x, y - 61 + Math.sin(time * 3.2) * 5, exitRing ? "出" : done ? "✓" : "撳", 14, "#fff7e0");
  ctx.restore();
  if (label) drawNameTag(ctx, x, y - 92, label + (done ? " ✓" : ""),
    exitRing ? "#b8e6d8" : done ? "#d8c9a3" : "#ffe9a8", true);
}
// 撳黃圈／標籤／景物即觸發（唔使企啱位）
function mxSTapWorld(wx, wy) {
  if (!char || dead || panelOpen || dlgOpen) return false;
  function hit(x, y, rx, ry) {
    var dx = (wx - x) / rx, dy = (wy - y) / ry;
    return dx * dx + dy * dy < 1;
  }
  var sc = mxSScene(zone);
  if (mxSInst && mxSInst.kind === "tour" && sc && sc.acts) {
    for (var i = 0; i < MXS_ACTS.length; i++) {
      var a = MXS_ACTS[i], p = mxSActPos(a);
      if (hit(p.x, p.y - 34, 112, 104)) {
        var rt = mxSInst.rt;
        if (rt && Math.hypot(rt.x - p.x, rt.y - p.y) > 150) { rt.x = p.x - 76; rt.y = p.y + 40; }
        addFloater(p.x, p.y - 116, a.name, "#ffe9a8", 22);
        sfx("click");
        mxSDoAct(a.id);
        return true;
      }
    }
    if (hit(sc.exit[0], sc.exit[1] - 30, 105, 100)) { mxSEndInst(true); return true; }
    return false; // fx3-6：唔撳人開聊，免同滑桿衝突；閒聊用 HUD 掣
  }
  if (mxSInst && mxSInst.kind === "tea") {
    // fx3-6：遠遠撳人唔開聊（同滑桿移動衝突）；行到身邊先出「聊天」掣
    var npcsHere = currentNpcs();
    for (var n = 0; n < npcsHere.length; n++) {
      if (hit(npcsHere[n].x, npcsHere[n].y - 40, 80, 92)) {
        showToast("行到" + npcsHere[n].def.name + "身邊，撳「交談」先開始", 2400); return true;
      }
    }
    var gathered = mxSTeaGathered(), seats = mxSTeaSeats();
    for (var g = 0; g < gathered.length && g < seats.length; g++) {
      if (hit(seats[g][0], seats[g][1] - 40, 78, 90)) {
        showToast("行到" + gathered[g].name + "身邊，撳「交談」先開始", 2400); return true;
      }
    }
    if (hit(780, 985, 130, 105)) { mxSEndInst(true); return true; }
    if (wx > 110 && wx < 530 && wy > 240 && wy < 455) { mxSTeaStory(); return true; }
    if (wx > 1060 && wx < 1460 && wy > 225 && wy < 420) { mxSTeaMenu(); return true; }
    if (wx > 1075 && wx < 1285 && wy > 660 && wy < 795) { mxSTeaChess(); return true; }
    if (wx > 1260 && wx < 1450 && wy > 485 && wy < 640) { mxSBoardMenu(); return true; }
    var tables = [[430, 720], [760, 620], [1080, 905]];
    for (var t = 0; t < tables.length; t++) {
      if (hit(tables[t][0], tables[t][1] - 16, 105, 88)) {
        showToast("行到江湖人身邊，撳「交談」先開始", 2400); return true;
      }
    }
    return false;
  }
  if (!mxSInst && sc) {
    if (hit(sc.exit[0], sc.exit[1] - 30, 120, 110)) { mxSLeaveOrphan(); return true; }
  }
  return false;
}
function mxSLeaveOrphan() {
  var ret = char ? mxS().instRet : null;
  if (char) mxS().instRet = null;
  var ok = ret && MAP_DEFS[ret.zone] && !mxSIsSocialZone(ret.zone);
  travelTo(ok ? ret.zone : "city", ok ? ret.x : SPAWN.x, ok ? ret.y : SPAWN.y, "返到原地");
  if (typeof mxMapSel !== "undefined") mxMapSel = zone;
  persist(); renderHud();
  return true;
}
document.addEventListener("pointerdown", function (e) {
  if (!char || screen !== "game" || (!mxSInst && !mxSIsSocialZone())) return;
  if (!e.target || e.target.id !== "cv") return; // fx3-6：滑桿區唔觸發世界點擊
  var rect = els.cv.getBoundingClientRect();
  var wx = cam.x + (e.clientX - rect.left) / lastView.scale;
  var wy = cam.y + (e.clientY - rect.top) / lastView.scale;
  if (mxSTapWorld(wx, wy)) { e.preventDefault(); e.stopPropagation(); }
}, true);
// 自訂地面／碰撞／茶館 NPC 交談
var mxSOrigDrawFieldGround = drawFieldGround;
drawFieldGround = function (ctx2, camX, camY, vw, vh, time, def) {
  if (def && def.mxSocial) { mxSSceneGround(ctx2, camX, camY, vw, vh, time, def); return; }
  mxSOrigDrawFieldGround(ctx2, camX, camY, vw, vh, time, def);
};
var mxSOrigCollides = collides;
collides = function (x, y, r, zoneArg) {
  var z = zoneArg || zone, sc = MXS_SCENES[z];
  if (sc) {
    var fr = Math.min(11, Math.max(6, (r || 16) * 0.55));
    if (x < 54 + fr || x > mapW(z) - 54 - fr || y < 46 + fr || y > mapH(z) - 40 - fr) return true;
    for (var i = 0; i < sc.rects.length; i++) {
      var rc = sc.rects[i];
      if (circleRectHit(x, y, fr, rc[0], rc[1], rc[2], rc[3])) return true;
    }
    for (var j = 0; j < sc.circles.length; j++) {
      var cc = sc.circles[j], dx = x - cc[0], dy = y - cc[1];
      if (dx * dx + dy * dy < (fr + cc[2]) * (fr + cc[2])) return true;
    }
  }
  return mxSOrigCollides(x, y, r, zoneArg);
};
var mxSOrigTalkTo = talkTo;
talkTo = function (npc) {
  if (npc && npc.role === "teaComp") { mxSChatMenu(npc.compId); return; }
  if (zone === "mxtea" && npc && npc.def) {
    if (npc.def.name === "說書先生") { mxSTeaStory(); return; }
    if (npc.def.name === "茶館掌櫃") { mxSTeaMenu(); return; }
    if (npc.def.name === "棋客老棋") { mxSTeaChess(); return; }
    if (npc.def.name === "茶館小二") {
      openDialogue("茶館小二",
        "客官，茶嚟啦！行到江湖朋友身邊撳「交談」就可以閒聊，說書台聽古，棋桌對弈，留言板留字。門口喺南邊，行出去就返原地。",
        [{ label: "茶館活動", fn: function () { mxSTeaMenu(); } },
         { label: "唔該晒", ghost: true, fn: closeDialogue }]);
      return;
    }
  }
  mxSOrigTalkTo(npc);
};

// ---- 狀態（char.mxS，舊存檔自動補齊）----
function mxS() {
  if (!char) return null;
  if (!char.mxS || typeof char.mxS !== "object") char.mxS = {};
  var m = char.mxS;
  if (!m.tour || typeof m.tour !== "object") m.tour = {};
  if (!m.rel || typeof m.rel !== "object") m.rel = {};
  if (!Array.isArray(m.mail)) m.mail = [];
  if (!Array.isArray(m.album)) m.album = [];
  if (!Array.isArray(m.board)) m.board = [];
  if (!m.lastTalk || typeof m.lastTalk !== "object") m.lastTalk = {};
  if (!m.trial || typeof m.trial !== "object") m.trial = {};
  if (!m.spotsVisited || typeof m.spotsVisited !== "object") m.spotsVisited = {};
  m.totalTours = Math.max(0, Math.floor(Number(m.totalTours) || 0));
  m.teaVisits = Math.max(0, Math.floor(Number(m.teaVisits) || 0));
  m.chessWins = Math.max(0, Math.floor(Number(m.chessWins) || 0));
  m.mailReplied = Math.max(0, Math.floor(Number(m.mailReplied) || 0));
  m.chatSent = Math.max(0, Math.floor(Number(m.chatSent) || 0));
  m.guildActs = Math.max(0, Math.floor(Number(m.guildActs) || 0));
  if (!m.daily || typeof m.daily !== "object" || m.daily.date !== todayStr())
    m.daily = { date: todayStr(), chat: {}, tourFavor: {}, mailGen: false,
      guildAct: {}, teaFavor: 0 };
  if (!m.daily.chat) m.daily.chat = {};
  if (!m.daily.tourFavor) m.daily.tourFavor = {};
  if (!m.daily.guildAct) m.daily.guildAct = {};
  return m;
}
function mxSRecruited(id) {
  return !!(char && char.m6 && Array.isArray(char.m6.party) &&
    char.m6.party.some(function (p) { return p.id === id; }));
}
function mxSFavor(id) { return mx16Comp(id).favor; }
function mxSAddFavor(id, n, why) {
  var c = mx16Comp(id), before = c.favor;
  c.favor = Math.max(0, Math.min(100, c.favor + n));
  var gain = c.favor - before;
  if (gain > 0) {
    var def = companionDef(id);
    pushChat("[社交] " + (def ? def.name : id) + " 好感 +" + gain +
      "（" + c.favor + "/100）" + (why ? " · " + why : ""));
    if (typeof mxAnimFavorCheck === "function") mxAnimFavorCheck(id, before, c.favor);
  }
  mxS().lastTalk[id] = todayStr();
  return gain;
}
function mxSTourRec(id) {
  var m = mxS();
  if (!m.tour[id] || typeof m.tour[id] !== "object")
    m.tour[id] = { count: 0, spots: {}, lastSpot: "", lastDate: "", memory: "" };
  if (!m.tour[id].spots) m.tour[id].spots = {};
  return m.tour[id];
}
function mxSAlbumAdd(id, spotName, text, expr) {
  var m = mxS(), def = companionDef(id);
  m.album.unshift({ date: todayStr(), comp: id, compName: def ? def.name : id,
    spot: spotName, text: text, expr: expr || "微笑" });
  if (m.album.length > 60) m.album.length = 60;
}
function mxSSpot(id) {
  for (var i = 0; i < MXS_SPOTS.length; i++) if (MXS_SPOTS[i].id === id) return MXS_SPOTS[i];
  return MXS_SPOTS[0];
}
function mxSExpr(id, expr) { if (typeof mxExprSet === "function") mxExprSet(id, expr); }
function mxSDialogue(id, text, opts, expr) {
  var def = companionDef(id);
  mxSExpr(id, expr || "平靜");
  openDialogue(def ? def.name : id, text, opts);
}

// ---- 同遊／茶館實例（安全區：無怪無 PK，結束返原地）----
var mxSInst = null; // {kind, compId, spot, ret:{zone,x,y}, savedMonsters, pkWas, rt, actsDone:{}}
var mxSHudEl = null;
function mxSHud() {
  if (!mxSHudEl) {
    mxSHudEl = document.createElement("div");
    mxSHudEl.id = "mxSocialHud";
    mxSHudEl.className = "hidden";
    document.getElementById("game").appendChild(mxSHudEl);
    mxSHudEl.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-mxs-hud]") : null;
      if (!b) return;
      var act = b.getAttribute("data-mxs-hud");
      sfx("click");
      if (act === "end") mxSEndInst(true);
      else if (act === "near") { var na = mxSNearAct(); if (na) mxSDoAct(na.id); }
      else if (act === "acts") mxSActMenu();
      else if (act === "chat" && mxSInst && mxSInst.compId) mxSChatMenu(mxSInst.compId);
      else if (act === "teaChat") { var cid = b.getAttribute("data-id"); if (cid) mxSChatMenu(cid); }
      else if (act === "tea") mxSTeaMenu();
    });
  }
  return mxSHudEl;
}
var mxSHudSig = "";
function mxSNearTeaComp() {
  if (!mxSInst || mxSInst.kind !== "tea") return null;
  var gathered = mxSTeaGathered(), seats = mxSTeaSeats(), best = null, bd = 195;
  for (var i = 0; i < gathered.length && i < seats.length; i++) {
    var d = Math.hypot(seats[i][0] - player.x, seats[i][1] - player.y);
    if (d < bd) { bd = d; best = gathered[i]; }
  }
  return best;
}
function mxSHudRender() {
  var el = mxSHud();
  document.body.classList.toggle("mx-social", !!mxSInst);
  if (!mxSInst || !char) {
    if (mxSHudSig !== "hidden") { mxSHudSig = "hidden"; el.classList.add("hidden"); }
    return;
  }
  var near0 = mxSNearAct();
  var sig = mxSInst.kind + "|" + (mxSInst.compId || "") + "|" + (near0 ? near0.id : "");
  if (sig === mxSHudSig && !el.classList.contains("hidden")) return;
  mxSHudSig = sig;
  var near = mxSNearAct();
  // fx3-7：社交 HUD 只剩一排掣，唔再用大面板遮畫面；聊天用正常「交談」掣
  el.innerHTML =
    '<div class="row">' +
    (mxSInst.kind === "tea"
      ? '<button type="button" data-mxs-hud="tea">茶館活動</button>'
      : (near ? '<button type="button" class="primary" data-mxs-hud="near">玩' +
          escapeHtml(near.name) + "</button>" : "") +
        '<button type="button" data-mxs-hud="acts">活動</button>' +
        '<button type="button" data-mxs-hud="chat">閒聊</button>') +
    '<button type="button" data-mxs-hud="end">結束返原地</button></div>';
  el.classList.remove("hidden");
}
function mxSActPos(act) {
  var sc = mxSInst ? mxSScene(mxSInst.spot.zone) : null;
  if (sc && sc.acts && sc.acts[act.id])
    return { x: sc.acts[act.id][0], y: sc.acts[act.id][1] };
  var s = mxSInst.spot;
  return { x: s.x + act.dx, y: s.y + act.dy };
}
function mxSNearAct() {
  if (!mxSInst || mxSInst.kind !== "tour") return null;
  var best = null, bd = 280;
  MXS_ACTS.forEach(function (a) {
    var p = mxSActPos(a), d = Math.hypot(p.x - player.x, p.y - player.y);
    if (d < bd) { bd = d; best = a; }
  });
  return best;
}
function mxSCanStart() {
  if (!char || dead) return "而家唔可以出發。";
  if (zone === "arena" || duelState || examState ||
      (typeof towerState !== "undefined" && towerState))
    return "演武／比武／試煉塔入面唔可以同遊，出去先。";
  if (mxSInst) return "已經同遊／喺茶館緊，結束先再出發。";
  if (mxSIsSocialZone()) return "而家喺社交地圖，行去門口返原地先再出發。";
  return null;
}
function mxSStartTour(compId, spotId) {
  var why = mxSCanStart();
  if (why) { showToast(why, 3200); return false; }
  var def = companionDef(compId), spot = mxSSpot(spotId), m = mxS();
  if (!def) return false;
  var recruited = mxSRecruited(compId);
  if (!recruited && m.trial[compId]) {
    showToast(def.name + "試遊過啦，招募佢先可以再同遊。", 3600);
    return false;
  }
  if (!recruited) m.trial[compId] = todayStr();
  var ret = { zone: zone, x: Math.round(player.x), y: Math.round(player.y) };
  var pkWas = !!char.pkMode;
  closeDialogue(); setPanel(false);
  char.pkMode = false;
  settings.autoNav = false; settings.autoBattle = false;
  if (typeof applySettings === "function") applySettings();
  m.instRet = ret;
  travelTo(spot.zone, spot.x, spot.y, "同遊 · " + spot.name + "（安全區）");
  if (typeof mxMapSel !== "undefined") mxMapSel = ret.zone;
  mxSInst = { kind: "tour", compId: compId, spot: spot, ret: ret,
    pkWas: pkWas, actsDone: {}, startedAt: performance.now(),
    rt: { x: player.x - 76, y: player.y + 44, phase: 0, facing: "down", moving: false } };
  zoneMonsters[spot.zone] = []; monsters = [];
  clearTarget(); autoAtk = false;
  var rec = mxSTourRec(compId);
  rec.count++; rec.spots[spot.id] = (rec.spots[spot.id] || 0) + 1;
  rec.lastSpot = spot.name; rec.lastDate = todayStr();
  rec.memory = "同" + def.name + "去" + spot.name + "，風景好，人更好。";
  m.totalTours++; m.spotsVisited[spot.id] = true; m.lastTalk[compId] = todayStr();
  mxSAlbumAdd(compId, spot.name, rec.memory, "微笑");
  pushChat("[同遊] 同" + def.name + "到" + spot.name + "。安全區無怪無 PK，賞景品茶釣魚對詩投壺放風箏猜燈謎，慢慢玩。");
  showToast("同遊開始：" + def.name + " · " + spot.name, 3800);
  sfx("quest"); persist(); renderHud(); mxSHudRender();
  mxSCheckAch();
  mxSDialogue(compId, spot.flavor + "\n\n「" + MXS_LINES[compId].view + "」",
    [{ label: "開始遊玩（活動）", fn: function () { mxSActMenu(); } },
     { label: "先散步行吓", ghost: true, fn: closeDialogue }], "驚訝");
  return true;
}
function mxSStartTea() {
  var why = mxSCanStart();
  if (why) { showToast(why, 3200); return false; }
  var ret = { zone: zone, x: Math.round(player.x), y: Math.round(player.y) };
  var pkWas = !!char.pkMode;
  closeDialogue(); setPanel(false);
  char.pkMode = false;
  settings.autoNav = false; settings.autoBattle = false;
  if (typeof applySettings === "function") applySettings();
  mxS().instRet = ret;
  travelTo("mxtea", 780, 900, "入到江湖茶館內景 · 安全社交區");
  if (typeof mxMapSel !== "undefined") mxMapSel = ret.zone;
  mxSInst = { kind: "tea", compId: null,
    spot: { id: "teahouse", name: "江湖茶館", zone: "mxtea", x: 780, y: 900 },
    ret: ret, pkWas: pkWas, actsDone: {}, rt: null, startedAt: performance.now() };
  zoneMonsters.mxtea = []; monsters = [];
  clearTarget(); autoAtk = false;
  mxS().teaVisits++;
  pushChat("[茶館] 推門入到茶館入面。江湖人圍住茶桌，說書台、棋桌、留言板齊晒，唔打唔殺。");
  showToast("江湖茶館：安全社交區", 3600);
  sfx("quest"); persist(); renderHud(); mxSHudRender(); mxSCheckAch();
  openDialogue("茶館掌櫃",
    "客官請坐！入到嚟就係自己人。撳茶桌同朋友閒聊、說書台聽古、棋桌對弈、留言板留字，隨便玩，唔准動手。南邊門口行出去就返原地。",
    [{ label: "茶館活動", fn: function () { mxSTeaMenu(); } },
     { label: "先行吓睇吓", ghost: true, fn: closeDialogue }]);
  return true;
}
function mxSEndInst(farewell) {
  if (!mxSInst) return false;
  var inst = mxSInst;
  mxSInst = null;
  mxSHudRender();
  if (char) mxS().instRet = null;
  zoneMonsters[inst.spot.zone] = [];
  if (zone === inst.spot.zone) monsters = [];
  if (char) char.pkMode = inst.pkWas;
  var def = inst.compId ? companionDef(inst.compId) : null;
  travelTo(inst.ret.zone, inst.ret.x, inst.ret.y,
    inst.kind === "tea" ? "離開茶館，返到原地" : "同遊結束，返到原地");
  // social-2：同遊結束清走社交殘留對自動打怪嘅影響，開住就即刻重新搜敵
  if (typeof mxAutoResetWatchdog === "function") {
    mxAutoResetWatchdog(true);
    if (settings.autoBattle && typeof mxAutoSetStatus === "function")
      mxAutoSetStatus("search", isSafeHere() ? "安全區停低" : "搜敵中");
  }
  persist(); renderHud();
  if (farewell && def) {
    mxSDialogue(def.id,
      "今日玩得好開心，有啲攰，不過心好滿。下次再約我，唔好淨係打怪先諗起我。",
      [{ label: "一定，下次再同遊", fn: closeDialogue }], "疲倦");
    pushChat("[同遊] 同" + def.name + "喺" + inst.spot.name + "玩完，返到原地。回憶記入人物誌同相冊。");
  } else if (farewell) {
    showToast("離開茶館，返到原地", 3000);
  }
  return true;
}
function mxSInviteMenu(compId) {
  var def = companionDef(compId);
  if (!def) return;
  var opts = MXS_SPOTS.map(function (s) {
    return { label: s.name + " · " + s.desc, fn: function () { mxSStartTour(compId, s.id); } };
  });
  opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
  mxSDialogue(compId,
    (mxSRecruited(compId) ? "邀請我去遊玩？好呀，唔使等咩故事，想去邊就去邊。"
      : "我哋未正式同行過，不過試遊一次無妨。揀個地方，唔打怪嗰種。") +
    "\n\n安全景點無怪無 PK，賞景、品茶、釣魚、對詩、投壺、放風箏、猜燈謎都有。",
    opts, "微笑");
}
function mxSSpotMenu(spotId) {
  var spot = mxSSpot(spotId), m = mxS();
  var opts = COMPANION_DEFS.filter(function (d) {
    return mxSRecruited(d.id) || !m.trial[d.id];
  }).map(function (d) {
    return { label: (mxSRecruited(d.id) ? "" : "試遊 · ") + d.name +
      "（好感 " + mxSFavor(d.id) + "）",
      fn: function () { mxSStartTour(d.id, spot.id); } };
  });
  if (!opts.length) opts.push({ label: "未有可邀請嘅江湖人", disabled: true, fn: function () {} });
  opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
  openDialogue(spot.name,
    spot.desc + "\n\n" + spot.flavor + "\n\n揀一位江湖友人一齊去，唔使好感門檻。",
    opts);
}

// ---- 同遊活動 ----
function mxSActMenu() {
  if (!mxSInst || mxSInst.kind !== "tour") return;
  var def = companionDef(mxSInst.compId);
  var opts = MXS_ACTS.map(function (a) {
    var p = mxSActPos(a);
    var d = Math.round(Math.hypot(p.x - player.x, p.y - player.y) / 10);
    var done = !!mxSInst.actsDone[a.id];
    return { label: a.name + (done ? "（玩過，再玩唔加好感）" : "") +
        (d > 28 ? " · 撳即玩（約" + d + "步外）" : " · 就喺附近"),
      fn: function () { mxSDoAct(a.id); } };
  });
  opts.push({ label: "閒聊", fn: function () { mxSChatMenu(def.id); } });
  opts.push({ label: "結束同遊返原地", ghost: true, fn: function () { mxSEndInst(true); } });
  opts.push({ label: "繼續散步", ghost: true, fn: closeDialogue });
  mxSDialogue(def.id,
    mxSInst.spot.name + "，想玩咩？撳黃圈活動點即玩，唔使企啱位；活動有專屬對話同好感（每日上限，唔取代贈禮）。",
    opts, "微笑");
}
function mxSActFavor(actId) {
  var m = mxS(), id = mxSInst.compId;
  if (mxSInst.actsDone[actId]) return 0;
  mxSInst.actsDone[actId] = true;
  var used = m.daily.tourFavor[id] || 0;
  if (used >= 5) return 0;
  m.daily.tourFavor[id] = used + 1;
  return mxSAddFavor(id, 1, "同遊活動");
}
function mxSDoAct(actId) {
  if (!mxSInst || mxSInst.kind !== "tour") return false;
  var id = mxSInst.compId, def = companionDef(id), spot = mxSInst.spot;
  var line = MXS_LINES[id][actId];
  if (actId === "pot") {
    var wind = ["冇風", "微風向左", "微風向右"][Math.floor(Math.random() * 3)];
    mxSDialogue(id, "投壺啦！壺口唔大，風向：" + wind + "。揀力度，入壺有掌聲，唔入有笑聲。",
      ["輕輕一投", "中力一投", "大力一投"].map(function (lab, i) {
        return { label: lab, fn: function () {
          var hit = Math.random() < (i === 1 ? 0.62 : 0.42);
          var gain = mxSActFavor("pot");
          var rec = mxSTourRec(id);
          rec.memory = "同" + def.name + "喺" + spot.name + "投壺，" +
            (hit ? "一投入壺，笑到拍手。" : "投唔入，笑到碌地。");
          mxSAlbumAdd(id, spot.name, rec.memory, hit ? "大笑" : "怒喝");
          addFloater(player.x, player.y - 110, hit ? "入壺！" : "唔入…",
            hit ? "#8fe388" : "#ffb3a8", 22);
          sfx(hit ? "quest" : "click");
          persist(); mxSHudRender();
          mxSDialogue(id, "「" + line + "」\n\n" +
            (hit ? "入壺啦！好嘢，呢下要記入相冊。" : "唔入！……唔准笑咁大聲。好啦，笑啦，開心就得。") +
            (gain ? "\n\n好感 +" + gain : "\n\n（今日同遊好感已到上限，開心照舊。）"),
            [{ label: "再玩其他活動", fn: function () { mxSActMenu(); } },
             { label: "繼續散步", ghost: true, fn: closeDialogue }], hit ? "大笑" : "怒喝");
        } };
      }).concat([{ label: "唔玩啦", ghost: true, fn: function () { mxSActMenu(); } }]),
      "堅定");
    return true;
  }
  if (actId === "fish") {
    mxSDialogue(id, "拋竿啦。水面靜靜，等魚咬餌嗰下——你估幾時收線？",
      [{ label: "即刻收線", fn: function () { mxSFishResult(false); } },
       { label: "等浮標沉先收", fn: function () { mxSFishResult(true); } },
       { label: "唔釣啦", ghost: true, fn: function () { mxSActMenu(); } }], "平靜");
    return true;
  }
  var gain2 = mxSActFavor(actId);
  var expr = { view: "驚訝", tea: "安睡", poem: "羞澀" }[actId] || "微笑";
  var rec2 = mxSTourRec(id);
  var actName = MXS_ACTS.filter(function (a) { return a.id === actId; })[0].name;
  rec2.memory = "同" + def.name + "喺" + spot.name + actName + "，記得佢嗰句話。";
  mxSAlbumAdd(id, spot.name, rec2.memory, expr);
  addFloater(player.x, player.y - 110, actName, "#ffe9a8", 20);
  sfx("quest"); persist(); mxSHudRender();
  mxSDialogue(id, spot.flavor + "\n\n「" + line + "」" +
    (gain2 ? "\n\n好感 +" + gain2 : "\n\n（今日同遊好感已到上限，開心照舊。）"),
    [{ label: "再玩其他活動", fn: function () { mxSActMenu(); } },
     { label: "閒聊", fn: function () { mxSChatMenu(id); } },
     { label: "繼續散步", ghost: true, fn: closeDialogue }], expr);
  return true;
}
function mxSFishResult(patient) {
  var id = mxSInst.compId, def = companionDef(id), spot = mxSInst.spot;
  var hit = patient ? Math.random() < 0.8 : Math.random() < 0.3;
  var gain = mxSActFavor("fish");
  var rec = mxSTourRec(id);
  rec.memory = "同" + def.name + "喺" + spot.name + "釣魚，" +
    (hit ? "釣到大魚，放返佢走。" : "魚走咗，笑聲留低。");
  mxSAlbumAdd(id, spot.name, rec.memory, "驚訝");
  if (hit && typeof addMat === "function" && MAT_DEFS.river_fish) addMat("river_fish", 1);
  addFloater(player.x, player.y - 110, hit ? "釣到魚！" : "魚走咗",
    hit ? "#8fe388" : "#ffb3a8", 22);
  sfx(hit ? "coin" : "click"); persist(); mxSHudRender();
  mxSDialogue(id, "「" + MXS_LINES[id].fish + "」\n\n" +
    (hit ? "釣到啦！河魚一條，入背包。今晚加餸，或者送俾我都得。" : "走咗……唔緊要，釣魚釣嘅係心情。") +
    (gain ? "\n\n好感 +" + gain : ""),
    [{ label: "再玩其他活動", fn: function () { mxSActMenu(); } },
     { label: "繼續散步", ghost: true, fn: closeDialogue }], "驚訝");
}
// ---- 隨時閒聊 ----
function mxSChatMenu(id) {
  var def = companionDef(id);
  if (!def) return;
  var m = mxS(), used = m.daily.chat[id] || 0;
  var opts = MXS_TOPICS.map(function (t, i) {
    return { label: t.name + (used >= 3 ? "（今日好感已滿，照傾）" : ""),
      fn: function () { mxSDoChat(id, i); } };
  });
  if (mxSInst && mxSInst.kind === "tour" && mxSInst.compId === id)
    opts.push({ label: "返活動", fn: function () { mxSActMenu(); } });
  opts.push({ label: "講完啦", ghost: true, fn: closeDialogue });
  mxSDialogue(id,
    "想傾咩？唔使等故事章節，隨時傾。今日閒聊好感 " + Math.min(used, 3) + "/3。",
    opts, "微笑");
}
function mxSDoChat(id, topicIdx) {
  var def = companionDef(id), topic = MXS_TOPICS[topicIdx], m = mxS();
  var used = m.daily.chat[id] || 0, gain = 0;
  if (used < 3) { m.daily.chat[id] = used + 1; gain = mxSAddFavor(id, 1, "閒聊・" + topic.name); }
  else m.lastTalk[id] = todayStr();
  sfx("click"); persist();
  if (panelOpen) renderPanel();
  mxSDialogue(id, "「" + MXS_LINES[id].chat[topicIdx] + "」" +
    (gain ? "\n\n好感 +" + gain + "（今日閒聊 " + Math.min(used + 1, 3) + "/3）"
      : "\n\n（今日閒聊好感已滿，傾偈照舊。）"),
    [{ label: "再傾其他話題", fn: function () { mxSChatMenu(id); } },
     { label: "邀請同遊", fn: function () { mxSInviteMenu(id); } },
     { label: "講完啦", ghost: true, fn: closeDialogue }], topic.expr);
  return true;
}

// ---- 關係進階 ----
function mxSRelation(id) { return mxS().rel[id] || null;}
function mxSRelationCount() { return Object.keys(mxS().rel).length;}
function mxSRelationMenu(id) {
var def = companionDef(id), relDef = MXS_REL[id], cur = mxSRelation(id);
var favor = mxSFavor(id);
if (cur) {
mxSDialogue(id, "我哋已經" + cur.kind + "啦，稱號「" + cur.title + "」。" +
"\n\n「" + MXS_REL_LINES[id] + "」",
[{ label: "閒聊", fn: function () { mxSChatMenu(id);}},
{ label: "邀請同遊", fn: function () { mxSInviteMenu(id);}},
{ label: "好", ghost: true, fn: closeDialogue}], "大笑");
return;
}
if (!mxSRecruited(id) || favor < relDef.need) {
mxSDialogue(id,
"我哋嘅關係可以進階做「" + relDef.kind + "」，稱號「" + relDef.title +
"」，被動：" + relDef.passive + "。\n\n條件：已招募＋好感 " + relDef.need +
"（而家 " + favor + "/100）。同遊、閒聊、飛鴿、贈禮都可以升好感。",
[{ label: "閒聊升好感", fn: function () { mxSChatMenu(id);}},
{ label: "邀請同遊", fn: function () { mxSInviteMenu(id);}},
{ label: "遲啲先", ghost: true, fn: closeDialogue}], "平靜");
return;
}
mxSDialogue(id,
"好感已經 " + favor + "。你想同我" + relDef.kind + "？稱號「" + relDef.title +
"」，被動：" + relDef.passive + "（每段關係封頂合計 +2%）。",
[{ label: "好，" + relDef.kind + "！", fn: function () { mxSDoRelation(id);}},
{ label: "諗吓先", ghost: true, fn: closeDialogue}], "羞澀");
}
function mxSDoRelation(id) {
var def = companionDef(id), relDef = MXS_REL[id], m = mxS();
if (m.rel[id]) return false;
m.rel[id] = { kind: relDef.kind, title: relDef.title, date: todayStr()};
m.lastTalk[id] = todayStr();
mxSAlbumAdd(id, "關係進階", "同" + def.name + relDef.kind + "，稱號「" + relDef.title + "」。", "大笑");
pushChat("[關係] 同" + def.name + relDef.kind + "！稱號「" + relDef.title +
"」，被動 " + relDef.passive + "。人物誌同知交名錄有顯示。");
showToast(relDef.kind + "成功：" + def.name + " · " + relDef.title, 4600);
sfx("level"); persist(); renderHud(); mxSCheckAch();
if (panelOpen) renderPanel();
mxSDialogue(id, "「" + MXS_REL_LINES[id] + "」\n\n稱號「" + relDef.title +
"」到手，被動 " + relDef.passive + " 生效。",
[{ label: "以後多多指教", fn: closeDialogue}], "大笑");
return true;
}
// ---- 飛鴿傳書 ----
function mxSMailGen(force) {
var m = mxS();
if (!char) return 0;
if (m.daily.mailGen &&!force) return 0;
var recruited = COMPANION_DEFS.filter(function (d) { return mxSRecruited(d.id);});
if (!recruited.length) return 0;
m.daily.mailGen = true;
var now = new Date();
var festival = [0, 1, 14].indexOf(now.getDate()) >= 0 || now.getMonth() === 0;
var kinds = festival? ["festival", "invite"]: ["daily", "invite"];
var made = 0;
kinds.forEach(function (kind, i) {
var def = recruited[(now.getDate() + i * 3) % recruited.length];
var lines = MXS_MAIL_LINES[kind];
m.mail.unshift({ id: "m" + Date.now() + "_" + i + "_" + Math.floor(Math.random() * 9999),
from: def.id, kind: kind, date: todayStr(), read: false, replied: false,
text: lines[(now.getDate() + i) % lines.length]});
made++;
});
if (m.mail.length > 40) m.mail.length = 40;
if (made) {
pushChat("[飛鴿] 收到 " + made + " 封飛鴿傳書，去社交頁「飛鴿」收件箱回覆。");
showToast("飛鴿傳書到咗 " + made + " 封", 3800);
persist();
}
return made;
}
function mxSUnreadMail() {
return mxS().mail.filter(function (x) { return!x.read;}).length;
}
function mxSMailOpen(mailId) {
var m = mxS();
var mail = m.mail.filter(function (x) { return x.id === mailId;})[0];
if (!mail) return;
mail.read = true;
var def = companionDef(mail.from);
persist();
var opts = [];
if (!mail.replied) {
opts.push({ label: "回覆：多謝掛心，我都諗起你（好感+2）", fn: function () {
mxSMailReply(mail, 2, "多謝掛心，我都諗起你。得閒見面慢慢傾。");}});
opts.push({ label: "回覆：收到，江湖見（好感+1）", fn: function () {
mxSMailReply(mail, 1, "收到，江湖見。保重。");}});
}
if (mail.kind === "invite")
opts.push({ label: "應邀同遊", fn: function () { mxSInviteMenu(mail.from);}});
opts.push({ label: "閒聊", fn: function () { mxSChatMenu(mail.from);}});
opts.push({ label: "收起封信", ghost: true, fn: function () {
closeDialogue(); setPanel(true, "social");}});
mxSDialogue(mail.from,
"\n\n" + def.name + "：「" + mail.text + "」" +
(mail.replied? "\n\n（已回覆）": ""),
opts, "微笑");
}
function mxSMailReply(mail, favorGain, text) {
if (mail.replied) return false;
mail.replied = true; mail.read = true;
var m = mxS();
m.mailReplied++;
var gain = mxSAddFavor(mail.from, favorGain, "飛鴿回覆");
pushChat("[飛鴿] 回覆" + companionDef(mail.from).name + "：「" + text + "」好感 +" + gain + "。");
sfx("quest"); persist(); mxSCheckAch();
mxSDialogue(mail.from, "收到你回信啦。鴿子飛得快，我心跳得仲快。" +
(gain? "\n\n好感 +" + gain: ""),
[{ label: "邀請同遊", fn: function () { mxSInviteMenu(mail.from);}},
{ label: "返收件箱", ghost: true, fn: function () {
closeDialogue(); setPanel(true, "social");}}], "羞澀");
return true;
}
function mxSSendMail(id) {
var def = companionDef(id);
mxSDialogue(id, "飛鴿傳書俾" + def.name + "，寫咩好？",
[{ label: "寄：得閒一齊遊玩，唔打怪嗰種", fn: function () { mxSDoSendMail(id, "invite");}},
{ label: "寄：問候一聲，江湖保重", fn: function () { mxSDoSendMail(id, "daily");}},
{ label: "唔寄啦", ghost: true, fn: closeDialogue}], "平靜");
}
function mxSDoSendMail(id, kind) {
var m = mxS(), def = companionDef(id);
var lines = MXS_MAIL_LINES[kind] || MXS_MAIL_LINES.daily;
m.mail.unshift({ id: "m" + Date.now() + "_r" + Math.floor(Math.random() * 9999),
from: id, kind: kind, date: todayStr(), read: false, replied: false,
text: "收到你封信啦。" + lines[Math.floor(Math.random() * lines.length)]});
if (m.mail.length > 40) m.mail.length = 40;
m.lastTalk[id] = todayStr();
pushChat("[飛鴿] 寄咗信俾" + def.name + "，佢回信入咗收件箱。");
showToast("飛鴿寄出，" + def.name + "回信到咗", 3600);
sfx("quest"); persist();
closeDialogue(); setPanel(true, "social");
return true;
}

// ---- 江湖茶館 ----
function mxSTeaGathered() {
var recruited = COMPANION_DEFS.filter(function (d) { return mxSRecruited(d.id);});
return (recruited.length? recruited: COMPANION_DEFS.slice(0, 4)).slice(0, 6);
}
function mxSTeaMenu() {
openDialogue("江湖茶館",
"茶香、書聲、棋聲。江湖朋友聚集喺度，唔打唔殺，慢慢玩。想傾偈就行到佢身邊，撳「交談」。",
[{ label: "行去搵江湖友人傾偈", ghost: true, fn: closeDialogue},
{ label: "聽書（說書先生講古）", fn: function () { mxSTeaStory();}},
{ label: "棋局小遊戲（同棋客對弈）", fn: function () { mxSTeaChess();}},
{ label: "留言板（睇／留字）", fn: function () { mxSBoardMenu();}},
{ label: "結束返原地", ghost: true, fn: function () { mxSEndInst(true);}},
{ label: "繼續坐吓", ghost: true, fn: closeDialogue}]);
}
function mxSTeaChatMenu() {
var opts = mxSTeaGathered().map(function (d) {
return { label: d.name + "（好感 " + mxSFavor(d.id) + "）",
fn: function () { mxSChatMenu(d.id);}};
});
opts.push({ label: "返茶館活動", ghost: true, fn: function () { mxSTeaMenu();}});
openDialogue("茶桌閒聊", "邊位坐你對面？揀一位，隨時傾，唔使等故事。", opts);
}
var MXS_STORIES = [
"說書先生一拍醒木：「話說當年，月牙泉邊有位劍客，唔打怪，淨係陪知己睇咗三日沙山。江湖人笑佢，佢話：『劍可以慢，心唔可以空。』」",
"說書先生講到泰山封禪：「劍客登高唔為出名，為咗同朋友講一句：『你睇，山河咁大，我哋唔孤單。』」",
"說書先生講開封夜市：「捕頭查案查到夜市，結果俾糖炒栗子收買咗——唔係貪，係人間煙火太香。」",
"說書先生講莫高飛天：「畫師畫咗半世飛天，最後畫咗自己朋友嘅笑臉。千年之後，笑臉仲喺度。」"
];
function mxSTeaStory() {
// fx3-7：說書先生就係說書先生，唔再隨機抽一位江湖人做對話介面
var story = MXS_STORIES[Math.floor(Math.random() * MXS_STORIES.length)];
sfx("quest");
openDialogue("說書先生", story,
[{ label: "再聽一段", fn: function () { mxSTeaStory();}},
{ label: "返茶館活動", fn: function () { mxSTeaMenu();}},
{ label: "繼續坐吓", ghost: true, fn: closeDialogue}]);
}
function mxSTeaChess() {
openDialogue("棋客老棋",
"後生，嚟一局？唔使真棋盤，估我下一步：我隻車喺中路，你點應？",
[{ label: "出馬護中路", fn: function () { mxSTeaChessResult(0);}},
{ label: "飛象守門", fn: function () { mxSTeaChessResult(1);}},
{ label: "棄車攻炮", fn: function () { mxSTeaChessResult(2);}},
{ label: "唔下啦", ghost: true, fn: function () { mxSTeaMenu();}}]);
}
function mxSTeaChessResult(move) {
var m = mxS();
var win = Math.random() < (move === 2? 0.55: 0.45);
if (win) { m.chessWins++; char.silver += 200;}
sfx(win? "quest": "click"); persist(); renderHud(); mxSCheckAch();
openDialogue("棋客老棋",
win? "好棋！你呢步攻守兼備，我認輸。贏棋獎 200 文，茶我請。棋局勝場 " + m.chessWins + "。"
: "哈哈，你中計啦。唔緊要，棋局如江湖，輸一局學一招。再嚟過？",
[{ label: "再下一局", fn: function () { mxSTeaChess();}},
{ label: "返茶館活動", fn: function () { mxSTeaMenu();}},
{ label: "繼續坐吓", ghost: true, fn: closeDialogue}]);
}
var MXS_BOARD_SEED = [
{ from: "守泉人阿月", text: "月牙泉水清，歡迎嚟賞景，唔好喺泉邊打怪。"},
{ from: "茶館掌櫃", text: "茶館唔准動手，動口可以，講笑最歡迎。"},
{ from: "無名劍客", text: "江湖路遠，有知己同行，先唔孤單。"}
];
function mxSBoardMenu() {
var m = mxS();
var all = m.board.concat(MXS_BOARD_SEED).slice(0, 6);
var text = all.map(function (b) { return "" + b.text;}).join("\n");
openDialogue("留言板", text + "\n\n留一句俾江湖朋友？",
["留：江湖路遠，一齊遊玩", "留：茶館好地方，下次再嚟", "留：唔打唔殺，開心就好"].map(function (lab) {
return { label: lab, fn: function () {
m.board.unshift({ from: char.name, text: lab.slice(2), date: todayStr()});
if (m.board.length > 20) m.board.length = 20;
pushChat("[茶館] 喺留言板留咗字：「" + lab.slice(2) + "」");
sfx("quest"); persist(); mxSBoardMenu();
}};
}).concat([{ label: "返茶館活動", ghost: true, fn: function () { mxSTeaMenu();}}]));
}
// ---- 幫會深化 ----
var MXS_GUILD_ROLES = [
{ name: "副幫主阿青", role: "副幫主", contrib: 3200},
{ name: "長老玄機", role: "長老", contrib: 2800},
{ name: "堂主鐵牛", role: "堂主", contrib: 2400},
{ name: "堂主小燕", role: "堂主", contrib: 2200},
{ name: "藥師素心", role: "藥師", contrib: 1800},
{ name: "斥候無影", role: "斥候", contrib: 1600},
{ name: "弟子阿九", role: "弟子", contrib: 900},
{ name: "弟子小滿", role: "弟子", contrib: 700}
];
var MXS_GUILD_ACTS = [
{ id: "tea", name: "幫會茶會", desc: "成員聚埋飲茶吹水，貢獻 +30", contrib: 30, silver: 300},
{ id: "escort", name: "護鏢巡邏", desc: "幫會護鏢，貢獻 +50、銀兩", contrib: 50, silver: 800},
{ id: "spar", name: "切磋大會", desc: "幫內切磋交流，貢獻 +40", contrib: 40, silver: 500}
];
function mxSGuildAct(actId) {
var guild = m7().guild, m = mxS();
if (!guild) { showToast("未創幫，Lv.30 去隊伍頁創幫先。", 3400); return false;}
if (m.daily.guildAct[actId]) { showToast("今日呢個幫會活動做過啦，聽日再嚟。", 3200); return false;}
var act = MXS_GUILD_ACTS.filter(function (a) { return a.id === actId;})[0];
m.daily.guildAct[actId] = true;
m.guildActs++;
guild.contrib += act.contrib;
guild.exp += act.contrib;
char.silver += act.silver;
if (typeof mx16GuildLevelUpCheck === "function") mx16GuildLevelUpCheck(guild);
pushChat("[幫會] 參加「" + act.name + "」，貢獻 +" + act.contrib + "、銀兩 +" + act.silver + " 文。");
showToast(act.name + "完成，貢獻 +" + act.contrib, 3800);
sfx("quest"); persist(); renderHud(); mxSCheckAch();
if (panelOpen) renderPanel();
return true;
}
function mxSGuildBoard() {
var guild = m7().guild;
var rows = MXS_GUILD_ROLES.map(function (r) {
return { name: r.name, role: r.role, contrib: r.contrib};
});
if (guild) rows.push({ name: char.name + "（幫主）", role: "幫主", contrib: guild.contrib});
rows.sort(function (a, b) { return b.contrib - a.contrib;});
return rows;
}
// ---- 聊天頻道 ----
var mxSChannel = "world";
var MXS_CHANNELS = [
{ id: "world", name: "世界", prefix: "[江湖]"},
{ id: "guild", name: "幫會", prefix: "[幫會]"},
{ id: "party", name: "隊伍", prefix: "[隊伍]"},
{ id: "private", name: "私聊", prefix: "[私聊]"}
];
var MXS_PRESETS = ["大家好，江湖見！", "一齊去遊玩，唔打怪嗰種", "茶館集合，飲茶吹水",
"好景！影張相先", "哈哈，笑死我", "保重，江湖路遠"];
var MXS_EMOTES = ["微笑", "大笑", "驚訝", "羞澀", "堅定", "安睡"];
function mxSChannelOf(msg) {
if (msg.indexOf("[幫會]") === 0) return "guild";
if (msg.indexOf("[隊伍]") === 0) return "party";
if (msg.indexOf("[私聊]") === 0) return "private";
return "world";
}
function mxSSendChat(text, channel) {
channel = channel || mxSChannel;
var ch = MXS_CHANNELS.filter(function (c) { return c.id === channel;})[0];
if (channel === "guild" &&!m7().guild) {
showToast("未創幫，幫會頻道未開。Lv.30 去隊伍頁創幫。", 3400); return false;
}
var target = null;
if (channel === "private") {
var recruited = COMPANION_DEFS.filter(function (d) { return mxSRecruited(d.id);});
target = recruited.length? recruited[0]: COMPANION_DEFS[0];
}
pushChat(ch.prefix + " " + char.name + (target? " → " + target.name: "") + "：" + text);
mxS().chatSent++;
persist(); mxSCheckAch();
var replies = {
world: ["[江湖] 守泉人阿月：講得好，江湖就係要熱鬧！",
"[江湖] 行宮管事：茶館今日有位，嚟坐吓啦。"],
guild: ["[幫會] 副幫主阿青：幫主講得啱，收到！",
"[幫會] 堂主鐵牛：哈哈，幫會就係要咁熱鬧。"],
party: null, private: null
};
setTimeout(function () {
if (!char) return;
if (channel === "party") {
var mates = activeParty();
if (mates.length) {
var d = companionDef(mates[0].id);
pushChat("[隊伍] " + d.name + "：收到，跟實你。唔打怪嗰陣都記得叫我。");
} else pushChat("[隊伍] 未有出戰隊友，去隊伍頁招募啦。");
} else if (channel === "private" && target) {
pushChat("[私聊] " + target.name + "：收到你訊息啦。得閒一齊去遊玩，唔好淨係打怪。");
mxS().lastTalk[target.id] = todayStr();
} else {
var pool = replies[channel] || replies.world;
pushChat(pool[Math.floor(Math.random() * pool.length)]);
}
if (panelOpen && panelTab === "social") renderPanel();
}, 900);
if (panelOpen && panelTab === "social") renderPanel();
return true;
}

// ---- 社交成就／稱號 ----
if (typeof MX16_ACH!== "undefined") {
MX16_ACH.push(
{ id: "mxsTour1", name: "結伴同遊", title: "結伴同遊", need: 1, unit: "同遊次數",
get: function () { return mxS().totalTours;}},
{ id: "mxsSpot6", name: "山水知己", title: "山水知己", need: 6, unit: "同遊景點",
get: function () { return Object.keys(mxS().spotsVisited).length;}},
{ id: "mxsRel1", name: "義結金蘭", title: "江湖義氣", need: 1, unit: "關係進階",
get: function () { return mxSRelationCount();}},
{ id: "mxsMail5", name: "鴻雁傳書", title: "鴻雁傳書", need: 5, unit: "飛鴿回覆",
get: function () { return mxS().mailReplied;}},
{ id: "mxsTea", name: "茶館常客", title: "茶館常客", need: 3, unit: "茶館到訪",
get: function () { return mxS().teaVisits;}},
{ id: "mxsGuild", name: "幫會熱心人", title: "幫會熱心人", need: 5, unit: "幫會活動",
get: function () { return mxS().guildActs;}}
);
}
function mxSCheckAch() { if (typeof mx16CheckAch === "function") mx16CheckAch();}
// ---- 社交分頁 ----
var mxSSocialTab = "friends";
function mxSSocialHtml() {
var m = mxS();
var unread = mxSUnreadMail();
var tabs = [["friends", "知交名錄"], ["tour", "同遊景點"],
["mail", "飛鴿" + (unread? "（" + unread + "）": "")],
["tea", "江湖茶館"], ["guild", "幫會"], ["chat", "聊天頻道"], ["album", "回憶相冊"]];
var html = mxHead("chat", "社交 · 江湖友人",
mxChip("party", "關係 " + mxSRelationCount() + " 段") +
mxChip("map", "同遊 " + m.totalTours + " 次") +
mxChip("quest", "飛鴿未讀 " + unread));
html += '<div class="mx27InnerTabs"><span class="lab">社交</span><span class="mxSubTabs">' +
tabs.map(function (t) {
return '<button class="mxSubTab" type="button" data-mxs-tab="' + t[0] +
'" aria-pressed="' + String(mxSSocialTab === t[0]) + '">' + t[1] + "</button>";
}).join("") + "</span></div>";
if (mxSSocialTab === "friends") html += mxSFriendsHtml();
else if (mxSSocialTab === "tour") html += mxSTourHtml();
else if (mxSSocialTab === "mail") html += mxSMailHtml();
else if (mxSSocialTab === "tea") html += mxSTeaHtml();
else if (mxSSocialTab === "guild") html += mxSGuildHtml();
else if (mxSSocialTab === "chat") html += mxSChatHtml();
else if (mxSSocialTab === "album") html += mxSAlbumHtml();
return html;
}
function mxSFriendsHtml() {
var m = mxS();
var html = '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">' +
"唔使等好感故事，隨時閒聊、邀請同遊、飛鴿傳書。好感夠可以結義／拜師／知己。" +
"未招募江湖人可以試遊一次。</div><div class=\"mxSGrid\">";
COMPANION_DEFS.forEach(function (def) {
var recruited = mxSRecruited(def.id), favor = mxSFavor(def.id);
var rel = mxSRelation(def.id), relDef = MXS_REL[def.id];
var rec = m.tour[def.id];
html += '<div class="mxSCard"><div style="display:flex;gap:calc(var(--u)*8px);align-items:center">' +
mxCompFace(def) + '<div style="min-width:0"><div class="t">' + escapeHtml(def.name) +
(rel? ' <span class="mxTag22 ready">' + escapeHtml(rel.kind) + " · " + escapeHtml(rel.title) + "</span>": "") +
'</div><div class="d">' + escapeHtml(def.desc) + " · " +
(recruited? "好感 " + favor + "/100": "未招募" + (m.trial[def.id]? " · 已試遊": " · 可試遊一次")) +
"<br>最近互動：" + (m.lastTalk[def.id] || "未有") +
(rec && rec.count? " · 同遊 " + rec.count + " 次（" + escapeHtml(rec.lastSpot) + "）": "") +
(rel? "<br>關係：" + escapeHtml(rel.kind) + "（" + escapeHtml(rel.date) + "）· 被動 " + relDef.passive
: "<br>可進階：" + relDef.kind + "「" + relDef.title + "」（好感 " + relDef.need + "）") +
'</div></div></div>' +
(recruited? '<div class="mxBar"><i style="width:' + favor + '%"></i></div>': "") +
'<div class="mxSBtns">' +
(recruited? '<button type="button" class="mxChip" data-mxs-chat="' + def.id + '">閒聊</button>': "") +
'<button type="button" class="mxChip" data-mxs-invite="' + def.id + '"' +
(!recruited && m.trial[def.id]? " disabled": "") + ">" +
(recruited? "邀請同遊": "試遊一次") + "</button>" +
(recruited? '<button type="button" class="mxChip" data-mxs-mail="' + def.id + '">飛鴿傳書</button>' +
'<button type="button" class="mxChip' + (!rel && favor >= relDef.need ? " mxChipReady" : "") +
'" data-mxs-rel="' + def.id + '">' +
(rel? "關係": relDef.kind + (favor >= relDef.need ? " ●可進階" : "（好感" + relDef.need + "）")) + "</button>": "") +
"</div></div>";
});
return html + "</div>";
}
function mxSTourHtml() {
var m = mxS();
var html = '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">' +
"安全遊玩地圖：無怪無 PK，唔使好感門檻。活動：賞景、品茶、釣魚、對詩閒聊、投壺、放風箏、猜燈謎。" +
"已去景點 " + Object.keys(m.spotsVisited).length + "/" + MXS_SPOTS.length + "。</div>" +
'<div class="mxSGrid">';
MXS_SPOTS.forEach(function (s) {
html += '<div class="mxSCard"><div class="t">' + escapeHtml(s.name) +
(m.spotsVisited[s.id]? ' <span class="mxTag22 ready">去過</span>': "") +
'</div><div class="d">' + escapeHtml(s.desc) + "<br>" + escapeHtml(s.flavor) +
'</div><div class="mxSBtns"><button type="button" class="mxChip" data-mxs-spot="' +
s.id + '">揀友人同遊</button></div></div>';
});
return html + "</div>";
}
function mxSMailHtml() {
var m = mxS();
var html = '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">' +
"江湖人會主動寄信：日常問候、邀請同遊、節日問候。回覆即時加好感。" +
"今日已回覆累計 " + m.mailReplied + " 封。</div>";
if (!m.mail.length)
html += '<div class="mxCard mxEmpty">收件箱空空。招募江湖人之後，飛鴿會每日嚟信；' +
"亦可以喺知交名錄主動傳書。</div>";
html += '<div class="mxSGrid">';
m.mail.forEach(function (mail) {
var def = companionDef(mail.from);
html += '<div class="mxSCard mxSMail' + (mail.read? "": " unread") + '">' +
'<div class="t">' + escapeHtml(def? def.name: mail.from) + " · " +
({ daily: "日常問候", invite: "邀請同遊", festival: "節日問候"}[mail.kind] || "來信") +
(mail.read? "": ' <span class="mxTag22 ready">未讀</span>') +
(mail.replied? ' <span class="mxTag22">已回覆</span>': "") + "</div>" +
'<div class="d">' + escapeHtml(mail.date) + "<br>「" + escapeHtml(mail.text) + "」</div>" +
 '<div class="mxSBtns"><button type="button" class="mxChip' + (mail.replied? " mxChipDim": "") + '" data-mxs-openmail="' +
mail.id + '">' + (mail.replied? "重溫信件": "開信回覆") + "</button></div></div>";
});
return html + "</div>";
}
function mxSTeaHtml() {
var m = mxS();
return '<div class="mxSGrid"><div class="mxSCard"><div class="t">江湖茶館 · 安全社交地圖</div>' +
'<div class="d">推門入茶館內景，江湖人圍住茶桌。撳茶桌閒聊、說書台聽書、棋桌對弈、留言板留字，' +
"唔打唔殺。已到訪 " + m.teaVisits + " 次 · 棋局勝場 " + m.chessWins + "。</div>" +
'<div class="mxSBtns"><button type="button" class="mxChip" data-mxs-tea="1">入茶館</button></div></div>' +
'<div class="mxSCard"><div class="t">留言板</div><div class="d">' +
m.board.concat(MXS_BOARD_SEED).slice(0, 4).map(function (b) {
return "" + escapeHtml(b.text);
}).join("<br>") + "</div></div></div>";
}
function mxSGuildHtml() {
var guild = m7().guild, m = mxS();
if (!guild)
return '<div class="mxCard mxEmpty">未創幫。Lv.30 ＋ 10000 文，去隊伍頁「幫會」分頁創幫，' +
"之後有成員職位、幫會聊天、幫會活動、貢獻排行榜。</div>";
var html = '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">幫會「' +
escapeHtml(guild.name) + "」" + guild.level + " 級 · 你嘅貢獻 " + guild.contrib +
" · 幫會活動累計 " + m.guildActs + " 次。</div>" +
'<div class="mxSecT">幫會活動（每日各一次）</div><div class="mxSGrid">';
MXS_GUILD_ACTS.forEach(function (a) {
var done =!!m.daily.guildAct[a.id];
html += '<div class="mxSCard"><div class="t">' + a.name + "</div>" +
'<div class="d">' + a.desc + " · 銀兩 +" + a.silver + " 文</div>" +
'<div class="mxSBtns"><button type="button" class="mxChip" data-mxs-guildact="' +
a.id + '"' + (done? " disabled": "") + ">" + (done? "今日做過": "參加") +
"</button></div></div>";
});
html += '</div><div class="mxSecT">成員職位 · 貢獻排行榜</div><div class="mxSGrid">';
mxSGuildBoard().forEach(function (r, i) {
html += '<div class="mxSCard"><div class="t">' + (i + 1) + ". " + escapeHtml(r.name) +
'</div><div class="d">職位：' + escapeHtml(r.role) + " · 貢獻 " + r.contrib + "</div></div>";
});
html += '</div><div class="mxSecT">幫會聊天</div>' + mxSPresetHtml("guild");
return html;
}
function mxSPresetHtml(channel) {
return '<div class="mxSPreset">' + MXS_PRESETS.map(function (p) {
return '<button type="button" data-mxs-send="' + channel + ":" + escapeHtml(p) + '">' +
escapeHtml(p) + "</button>";
}).join("") + MXS_EMOTES.map(function (e) {
return '<button type="button" data-mxs-send="' + channel + ":[" + e + ']">[' + e + "]</button>";
}).join("") + "</div>";
}
function mxSChatHtml() {
var msgs = chatLog.filter(function (msg) { return mxSChannelOf(msg) === mxSChannel;}).slice(-10);
var html = '<div class="mxSChatTabs" style="margin-top:calc(var(--u)*8px)">' +
MXS_CHANNELS.map(function (c) {
return '<button type="button" data-mxs-channel="' + c.id + '" aria-pressed="' +
String(mxSChannel === c.id) + '">' + c.name + "</button>";
}).join("") + "</div>" +
'<div class="mxSCard"><div class="d" style="font-size:calc(var(--u)*12.5px)">' +
(msgs.length? msgs.map(function (msg) { return typeof chatTagHtml === "function" ? chatTagHtml(msg) : escapeHtml(msg);}).join("<br>")
: "呢個頻道未有訊息，發句預設短句或者表情啦。") + "</div></div>" +
'<div class="mxNote" style="margin-top:calc(var(--u)*6px)">預設短句＋表情，撳就發，江湖友人會回覆。</div>' +
mxSPresetHtml(mxSChannel);
return html;
}
function mxSAlbumHtml() {
var m = mxS();
if (!m.album.length)
return '<div class="mxCard mxEmpty">相冊空空。去同遊、結義拜師知己，回憶會自動入相冊。</div>';
return '<div class="mxSAlbum">' + m.album.map(function (p) {
return '<div class="mxSPhoto">' +
(typeof mxExprHtml === "function" && MX_EXPR_DEFS[p.comp]
? mxExprHtml(p.comp, p.expr, "mxExprCard"): "") +
'<div class="cap"><b>' + escapeHtml(p.spot) + "</b> · " + escapeHtml(p.date) +
"<br>" + escapeHtml(p.text) + "</div></div>";
}).join("") + "</div>";
}

// ---- 接入現有系統 ----
// 社交主分頁掣
(function mxSAddTab() {
  return; // fx3-67 社交獨立頁，功能表唔再出社交分頁
  var head = document.getElementById("panelHead");
  if (!head || head.querySelector("[data-tab='social']")) return;
  var btn = document.createElement("button");
  btn.className = "tabBtn";
  btn.type = "button";
  btn.setAttribute("data-tab", "social");
  btn.setAttribute("aria-pressed", "false");
  btn.innerHTML = (typeof mxIcon === "function" ? mxIcon("chat") : "") +
    "<span>社交</span><span class=\"mxSTabBadge hidden\" id=\"mxSMailBadge\"></span>";
  var settingsBtn = head.querySelector("[data-tab='settings']");
  head.insertBefore(btn, settingsBtn);
  btn.addEventListener("click", function () {
    sfx("click");
    panelTab = "social";
    mxScrollReset = true;
    renderPanel();
  });
})();
function mxSBadge() {
  var n = char ? mxSUnreadMail() : 0;
  ["mxSMailBadge", "socialMailBadge"].forEach(function (bid) {
    var badge = document.getElementById(bid);
    if (!badge) return;
    badge.textContent = n > 9 ? "9+" : String(n);
    badge.classList.toggle("hidden", !n);
  });
}
// fx3-55 社交掣拆出嚟：遊戲畫面右上直接撳，唔使入選單
(function mxSSocialBtn() {
  var btn = document.getElementById("socialBtn");
  if (!btn || btn.getAttribute("data-bound")) return;
  btn.setAttribute("data-bound", "1");
  btn.addEventListener("click", function () {
    if (!char || dead) return;
    sfx("click");
    panelTab = "social";
    mxScrollReset = true;
    setPanel(true, "social");
  });
})();
var mxSOrigRenderPanel = renderPanel;
renderPanel = function () {
  mxSOrigRenderPanel();
  // fx3-54 社交獨立全屏頁（同裝備頁一樣分拆，唔理頂主分頁列）
  var panelEl = document.getElementById("panel");
  if (panelEl) panelEl.classList.toggle("mxSocialFull",
    panelOpen && panelTab === "social");
  mxSBadge();
  if (!char || panelTab !== "social" || !panelOpen) return;
  if (typeof mxExprPreload === "function") mxExprPreload(); // 名錄頭像預載
  mxSMailGen(false);
  var scroll = document.querySelector("#tabContent > .mxScroll");
  var target = scroll || document.getElementById("tabContent");
  if (target) target.innerHTML = mxSSocialHtml();
  mxSBadge();
  requestAnimationFrame(updatePanelScrollHint);
};
// 隊友詳情（mates）加交流入口
var mxSOrigPartyHtml = mxPartyHtml;
mxPartyHtml = function () {
  var html = mxSOrigPartyHtml();
  if (!char || mxPartyTab !== "mates" || !char.m6.party.length) return html;
  var extra = '<div class="mxSecT">' + mxIcon("chat") + "交流 · 同遊（唔使等故事）</div>" +
    '<div class="mxSGrid">' + char.m6.party.map(function (member) {
      var def = companionDef(member.id), rel = mxSRelation(def.id);
      return '<div class="mxSCard"><div class="t">' + escapeHtml(def.name) +
        (rel ? " · " + escapeHtml(rel.kind) : "") + '</div><div class="d">好感 ' +
        mxSFavor(def.id) + "/100 · 最近互動 " + (mxS().lastTalk[def.id] || "未有") +
        '</div><div class="mxSBtns">' +
        '<button type="button" class="mxChip" data-mxs-chat="' + def.id + '">閒聊</button>' +
        '<button type="button" class="mxChip" data-mxs-invite="' + def.id + '">邀請同遊</button>' +
        '<button type="button" class="mxChip" data-mxs-mail="' + def.id + '">飛鴿</button>' +
        '<button type="button" class="mxChip" data-mxs-rel="' + def.id + '">關係</button>' +
        "</div></div>";
    }).join("") + "</div>";
  return html + extra;
};
// 人物誌加同遊回憶＋交流入口
var mxSOrigPeopleHtml = mx18PeopleHtml;
mx18PeopleHtml = function () {
  var html = mxSOrigPeopleHtml();
  if (!char) return html;
  var m = mxS();
  var extra = '<div class="mx22Sec">同遊回憶 · 關係</div><div class="mxSGrid">';
  COMPANION_DEFS.forEach(function (def) {
    var rec = m.tour[def.id], rel = mxSRelation(def.id);
    if (!rec && !rel && !mxSRecruited(def.id)) return;
    extra += '<div class="mxSCard"><div class="t">' + escapeHtml(def.name) +
      (rel ? " · " + escapeHtml(rel.kind) + "「" + escapeHtml(rel.title) + "」" : "") +
      '</div><div class="d">' +
      (rec && rec.count
        ? "同遊 " + rec.count + " 次 · 去過 " +
          Object.keys(rec.spots).map(function (sid) { return mxSSpot(sid).name; }).join("、") +
          "<br>回憶：" + escapeHtml(rec.memory || "—")
        : "未同遊過，邀請佢去安全景點玩啦。") +
      '</div><div class="mxSBtns">' +
      (mxSRecruited(def.id)
        ? '<button type="button" class="mxChip" data-mxs-chat="' + def.id + '">閒聊</button>' : "") +
      '<button type="button" class="mxChip" data-mxs-invite="' + def.id + '"' +
      (!mxSRecruited(def.id) && m.trial[def.id] ? " disabled" : "") + ">邀請同遊</button>" +
      "</div></div>";
  });
  return html + extra + "</div>";
};
// 地圖景點入口
var mxSOrigMapHtml = mxMapHtml;
mxMapHtml = function () {
  var html = mxSOrigMapHtml();
  if (!char) return html;
  var extra = '<div class="mxSecT">' + mxIcon("sun") + "安全同遊景點（無怪無 PK）</div>" +
    '<div class="mxSGrid">' + MXS_SPOTS.map(function (s) {
      return '<div class="mxSCard"><div class="t">' + escapeHtml(s.name) + "</div>" +
        '<div class="d">' + escapeHtml(s.desc) + '</div><div class="mxSBtns">' +
        '<button type="button" class="mxChip" data-mxs-spot="' + s.id + '">揀友人同遊</button>' +
        "</div></div>";
    }).join("") +
    '<div class="mxSCard"><div class="t">江湖茶館</div><div class="d">安全社交地圖：茶桌閒聊、聽書、棋局、留言板。</div>' +
    '<div class="mxSBtns"><button type="button" class="mxChip" data-mxs-tea="1">入茶館</button></div></div></div>';
  // fx3-93：景點入左欄捲動區底，唔同主 56/44 split 爭高度
  var doc = mx27Parse(html);
  var left = doc.querySelector(".mx27MapLeft");
  if (left) { left.insertAdjacentHTML("beforeend", extra); return doc.innerHTML; }
  return html + '<details class="mxHelp"><summary>▸ 安全同遊景點（無怪無 PK）</summary>' + extra + "</details>";
};
// 關係被動（小加成，封頂 +2%）
var mxSOrigDerived = derived;
derived = function (c) {
  var d = mxSOrigDerived(c);
  if (c === char && char && char.mxS) {
    var n = Math.min(5, mxSRelationCount());
    if (n > 0) {
      d.atk *= 1 + n * 0.004;
      d.maxHp = Math.round(d.maxHp * (1 + n * 0.004));
    }
  }
  return d;
};
// 每幀：同行跟隨、安全保證、離開景點自動結束
var mxSOrigM6Tick = m6Tick;
m6Tick = function (dt) {
  mxSOrigM6Tick(dt);
  if (!mxSInst || !char) return;
  if (zone !== mxSInst.spot.zone) {
    // 傳送走／搭馬車離開：社交地圖怪表清空，唔再拉返原地（玩家自己行走咗）
    zoneMonsters[mxSInst.spot.zone] = [];
    if (char) { char.pkMode = mxSInst.pkWas; mxS().instRet = null; }
    mxSInst = null;
    mxSHudRender();
    showToast("離開社交地圖，同遊結束", 3200);
    return;
  }
  if (monsters.length) { zoneMonsters[zone] = []; monsters = []; }
  // 行入門口／返原地圈即離開（入場頭幾秒唔觸發，防誤觸）
  var esc = mxSScene(zone);
  if (esc && performance.now() - (mxSInst.startedAt || 0) > 2500 &&
      !panelOpen && !dlgOpen &&
      Math.hypot(player.x - esc.exit[0], player.y - esc.exit[1]) < 62) {
    mxSEndInst(true);
    return;
  }
  char.pkMode = false;
  if (target) clearTarget();
  autoAtk = false;
  var rt = mxSInst.rt;
  if (rt && !panelOpen && !dlgOpen) {
    var tx = player.x - 76, ty = player.y + 44;
    var dx = tx - rt.x, dy = ty - rt.y, dist = Math.hypot(dx, dy);
    if (dist > 340) { rt.x = tx; rt.y = ty; rt.moving = false; }
    else if (dist > 26) {
      var sp = Math.min(300, 90 + dist * 1.6);
      rt.x += dx / dist * sp * dt;
      rt.y += dy / dist * sp * dt;
      rt.moving = true;
      rt.phase += dt * 9;
      rt.facing = Math.abs(dx) >= Math.abs(dy)
        ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    } else {
      rt.moving = false;
      rt.phase += dt * 2;
      rt.facing = Math.abs(player.x - rt.x) >= Math.abs(player.y - rt.y)
        ? (player.x < rt.x ? "left" : "right") : (player.y < rt.y ? "up" : "down");
    }
  }
  mxSHudRender();
};
// 繪圖：social-4 獨立地圖景物＋可撳黃圈＋同行友人＋茶館聚集
var mxSOrigM6Drawables = m6Drawables;
m6Drawables = function (drawables, time, saver) {
  mxSOrigM6Drawables(drawables, time, saver);
  if (!char || !mxSIsSocialZone()) return;
  mxSSceneProps(drawables, time);
  var sc = mxSScene(zone);
  if (sc) {
    drawables.push({ baseY: 1090, draw: function () {
      mxSDrawRing(sc.exit[0], sc.exit[1],
        zone === "mxtea" ? "" : "返原地", false, time, true);
    } });
  }
  if (!mxSInst) return;
  if (mxSInst.kind === "tour") {
    MXS_ACTS.forEach(function (a) {
      var p = mxSActPos(a);
      var done = !!mxSInst.actsDone[a.id];
      drawables.push({ baseY: p.y + 30, draw: function () {
        mxSDrawRing(p.x, p.y, a.name, done, time, false);
      } });
    });
    var def = companionDef(mxSInst.compId), rt = mxSInst.rt;
    var isActive = activeParty().some(function (mem) { return mem.id === def.id; });
    if (def && rt && !isActive) {
      drawables.push({ baseY: rt.y, draw: function () {
        drawPersonNew(rt.x, rt.y, rt.facing, rt.phase, rt.moving,
          npcLookFor(def.name, def),
          { robe: def.robe, sash: def.sash, skin: "#f2c79b", hair: "#2b2118" });
        drawNameTag(ctx, rt.x, rt.y - 82, def.name + " · 同遊", "#ffe9a8", true);
      } });
    }
  } else if (mxSInst.kind === "tea") {
    var seats = mxSTeaSeats();
    mxSTeaGathered().forEach(function (def, i) {
      var _lk = npcLookFor(def.name, def); // fx3-42 入茶館預載江湖人圖，入到即刻本人樣
      if (_lk && _lk.jh) heroSpriteFrom("jhwalk|" + _lk.jh + "|front-idle",
        "assets/hero-" + _lk.jh + "-front-idle.webp?v=" + (window.BUILD_VERSION || ""), null, null, true);
      var seat = seats[i % seats.length];
      var x = seat[0], y = seat[1], seated = seat[2];
      drawables.push({ baseY: y, draw: function () {
        if (seated) {
          ctx.save();
          ctx.translate(x, y); ctx.scale(1, 0.84); ctx.translate(-x, -y);
          drawPersonNew(x, y, "down", time * 2 + i * 1.7, false,
            npcLookFor(def.name, def),
            { robe: def.robe, sash: def.sash, skin: "#f2c79b", hair: "#2b2118" });
          ctx.restore();
        } else {
          drawPersonNew(x, y, "down", time * 2 + i * 1.7, false,
            npcLookFor(def.name, def),
            { robe: def.robe, sash: def.sash, skin: "#f2c79b", hair: "#2b2118" });
        }
        drawNameTag(ctx, x, y - 82, def.name, "#ffe9a8", true);
      } });
    });
  }
};
// fx3-118 聊天盒重做：唔再塞頻道分頁＋成版預設短句入聊天盒（嗰啲喺社交頁保留），
// 記錄區＋收起掣＋類別分色由 02-data renderChat 一手包辦，呢度唔再覆寫內容。
var mxSOrigRenderChat = renderChat;
renderChat = function () { mxSOrigRenderChat(); };
// 全域點擊
document.addEventListener("click", function (e) {
  if (!char || !e.target.closest) return;
  var t;
  if ((t = e.target.closest("[data-mxs-tab]"))) {
    mxSSocialTab = t.getAttribute("data-mxs-tab");
    mxScrollReset = true; sfx("click"); renderPanel(); return;
  }
  if ((t = e.target.closest("[data-mxs-chat]"))) {
    setPanel(false); mxSChatMenu(t.getAttribute("data-mxs-chat")); return;
  }
  if ((t = e.target.closest("[data-mxs-invite]"))) {
    setPanel(false); mxSInviteMenu(t.getAttribute("data-mxs-invite")); return;
  }
  if ((t = e.target.closest("[data-mxs-spot]"))) {
    setPanel(false); mxSSpotMenu(t.getAttribute("data-mxs-spot")); return;
  }
  if ((t = e.target.closest("[data-mxs-mail]"))) {
    setPanel(false); mxSSendMail(t.getAttribute("data-mxs-mail")); return;
  }
  if ((t = e.target.closest("[data-mxs-rel]"))) {
    setPanel(false); mxSRelationMenu(t.getAttribute("data-mxs-rel")); return;
  }
  if ((t = e.target.closest("[data-mxs-openmail]"))) {
    setPanel(false); mxSMailOpen(t.getAttribute("data-mxs-openmail")); return;
  }
  if (e.target.closest("[data-mxs-tea]")) { mxSStartTea(); return; }
  if ((t = e.target.closest("[data-mxs-guildact]"))) {
    mxSGuildAct(t.getAttribute("data-mxs-guildact")); return;
  }
  if ((t = e.target.closest("[data-mxs-channel]"))) {
    mxSChannel = t.getAttribute("data-mxs-channel");
    sfx("click"); renderChat();
    if (panelOpen && panelTab === "social") renderPanel();
    return;
  }
  if ((t = e.target.closest("[data-mxs-send]"))) {
    var raw = t.getAttribute("data-mxs-send");
    var cut = raw.indexOf(":");
    mxSSendChat(raw.slice(cut + 1), raw.slice(0, cut));
    return;
  }
});
// 開機：生成今日飛鴿（有招募先寄）
var mxSOrigStartGame = startGame;
startGame = function () {
  var out = mxSOrigStartGame.apply(this, arguments);
  if (char && mxSIsSocialZone() && !mxSInst) {
    // 喺茶館／景點入面閂頁重入：返保存嘅原地，唔卡喺社交地圖
    mxSLeaveOrphan();
    showToast("返到原地（社交地圖唔留宿）", 3200);
  }
  if (char) { mxS(); mxSMailGen(false); mxSBadge(); }
  if (typeof mxExprPreloadIdle === "function") mxExprPreloadIdle();
  if (settings.autoBattle && typeof mxAutoBattleEnabled === "function")
    mxAutoBattleEnabled(true); // 存檔開住自動打怪：入遊戲即搜敵，唔企定
  return out;
};
// 探針
window.__mxSocial = {
  state: function () {
    var m = char ? mxS() : null;
    return {
      version: window.BUILD_VERSION,
      panelTab: panelTab, socialTab: mxSSocialTab,
      inst: mxSInst ? { kind: mxSInst.kind, compId: mxSInst.compId,
        spot: mxSInst.spot.name, zone: zone,
        monsters: monsters.length, pkMode: !!char.pkMode,
        actsDone: Object.keys(mxSInst.actsDone),
        rt: mxSInst.rt ? { x: Math.round(mxSInst.rt.x), y: Math.round(mxSInst.rt.y) } : null,
        ret: mxSInst.ret } : null,
      player: { x: Math.round(player.x), y: Math.round(player.y), zone: zone },
      totalTours: m ? m.totalTours : 0,
      spotsVisited: m ? Object.keys(m.spotsVisited) : [],
      relations: m ? m.rel : {},
      mail: m ? m.mail.map(function (x) {
        return { id: x.id, from: x.from, kind: x.kind, read: x.read, replied: x.replied };
      }) : [],
      album: m ? m.album.length : 0,
      teaVisits: m ? m.teaVisits : 0, chessWins: m ? m.chessWins : 0,
      guildActs: m ? m.guildActs : 0, chatSent: m ? m.chatSent : 0,
      channel: mxSChannel,
      hudVisible: !!(mxSHudEl && !mxSHudEl.classList.contains("hidden")),
      socialTabBtn: !!document.querySelector("[data-tab='social']"),
      expr: { loaded: Object.keys(mxExprLoaded), loading: Object.keys(mxExprLoading),
        faces: Array.prototype.map.call(
          document.querySelectorAll(".mxExprFace"), function (e) {
            return { id: e.getAttribute("data-mxexpr"),
              initial: e.getAttribute("data-initial"),
              ready: e.classList.contains("mxExprReady") };
          }) },
      lines: Object.keys(MXS_LINES).length,
      scene: (function () {
        var sc = mxSScene(zone);
        if (!sc) return null;
        var acts = {};
        if (sc.acts) Object.keys(sc.acts).forEach(function (k) { acts[k] = sc.acts[k]; });
        return { zone: zone, name: MAP_DEFS[zone] ? MAP_DEFS[zone].name : zone,
          acts: acts, exit: sc.exit, monsters: monsters.length,
          safe: isSafeHere(), instRet: char ? mxS().instRet : null };
      })(),
      spots: MXS_SPOTS.map(function (s) { return s.name; })
    };
  },
  startTour: function (id, spot) { return mxSStartTour(id, spot); },
  act: function (id) { return mxSDoAct(id); },
  chat: function (id, topic) { return mxSDoChat(id, topic || 0); },
  end: function () { return mxSEndInst(true); },
  tea: function () { return mxSStartTea(); },
  teaMenu: function () { mxSTeaMenu(); },
  chess: function (move) { mxSTeaChessResult(move || 0); },
  board: function () { mxSBoardMenu(); },
  relation: function (id) { return mxSDoRelation(id); },
  mailGen: function () { return mxSMailGen(true); },
  mailOpen: function (id) { mxSMailOpen(id); },
  sendChat: function (text, ch) { return mxSSendChat(text, ch); },
  guildAct: function (id) { return mxSGuildAct(id); },
  tap: function (x, y) { return mxSTapWorld(x, y); },
  actPos: function (id) {
    var a = MXS_ACTS.filter(function (x) { return x.id === id; })[0];
    return a && mxSInst ? mxSActPos(a) : null;
  },
  openSocial: function (tab) {
    if (tab) mxSSocialTab = tab;
    setPanel(true, "social");
  },
  teleport: function (x, y) { player.x = x; player.y = y; }
};


// fx3-38 開機守衛：個別存檔狀態令某一步出錯，唔准成頁卡喺封面；
// 逐步試，邊步失敗記低，其餘照行，最後照完成開機俾玩家入遊戲。
var mxBootErrors = [];
[["applySettings", applySettings], ["renderTitle", renderTitle],
 ["renderChat", renderChat],
 ["renderAll", function () { if (char) renderAll(); }],
 ["layout", layout]].forEach(function (step) {
  try { step[1](); } catch (e) {
    mxBootErrors.push(step[0] + ": " + (e && e.message));
    if (window.console) console.error("[boot]", step[0], e);
  }
});
finishMxBoot();
if (mxBootErrors.length) {
  var bt = document.getElementById("mxBootText");
  if (bt) bt.textContent = "部分載入出錯（" + mxBootErrors[0] + "），照入遊戲試下";
}
requestAnimationFrame(frame);

// ===== social-5（fx3-47）：性格喜好、送禮反應、對話選擇、江湖事件 =====
// 每位江湖人有喜好／忌諱：送啱禮好感大升，送錯會跌；閒聊之後有回應選擇，
// 啱性格加好感，潑冷水會扣；江湖事件係小故事抉擇，結果有加有減有獎勵。
var MXS2_GIFTS = [
  { id: "potion", name: "金瘡藥 ×1", test: function () { return char.potions >= 1; },
    take: function () { char.potions--; } },
  { id: "herb", name: "藥草 ×2", test: function () { return (char.mats.herb || 0) >= 2; },
    take: function () { char.mats.herb -= 2; } },
  { id: "fish", name: "河魚 ×2", test: function () { return (char.mats.river_fish || 0) >= 2; },
    take: function () { char.mats.river_fish -= 2; } },
  { id: "enh1", name: "初級強化石 ×1", test: function () { return (char.mats.enh1 || 0) >= 1; },
    take: function () { char.mats.enh1--; } },
  { id: "jade", name: "玉屑 ×1", test: function () { return (char.mats.jade_shard || 0) >= 1; },
    take: function () { char.mats.jade_shard--; } },
  { id: "silk", name: "天蠶絲 ×1", test: function () { return (char.mats.silk_thread || 0) >= 1; },
    take: function () { char.mats.silk_thread--; } },
  { id: "iron", name: "碎鐵 ×2", test: function () { return (char.mats.iron_scrap || 0) >= 2; },
    take: function () { char.mats.iron_scrap -= 2; } },
  { id: "silver", name: "銀兩 500 文", test: function () { return char.silver >= 500; },
    take: function () { char.silver -= 500; } }
];
// reply: 啱性格嘅回應風格（warm 體貼 / fun 打趣 / wu 論武 / calm 沉穩）
var MXS2_PREF = {
  atie:        { love: ["fish"], like: ["potion", "iron"], hate: ["jade"], reply: "fun" },
  qingyi:      { love: ["jade"], like: ["silk", "herb"], hate: ["silver"], reply: "warm" },
  changqiang:  { love: ["iron"], like: ["potion", "enh1"], hate: ["silk"], reply: "wu" },
  tiequan:     { love: ["fish"], like: ["potion", "silver"], hate: ["jade"], reply: "fun" },
  xiaoyan:     { love: ["silk"], like: ["fish", "jade"], hate: ["iron"], reply: "fun" },
  wuying:      { love: ["iron"], like: ["enh1", "herb"], hate: ["silver"], reply: "calm" },
  suwen:       { love: ["herb"], like: ["jade", "silk"], hate: ["fish"], reply: "warm" },
  xuanseng:    { love: ["herb"], like: ["jade"], hate: ["silver", "fish"], reply: "calm" },
  huashi:      { love: ["jade"], like: ["silk"], hate: ["iron"], reply: "warm" },
  butou:       { love: ["enh1"], like: ["iron", "potion"], hate: ["silver"], reply: "wu" },
  taishanjianke:{ love: ["enh1"], like: ["jade", "iron"], hate: ["silver"], reply: "wu" }
};
var MXS2_GIFT_LINES = {
  love: ["呢個……正係我最鍾意嘅！你點知㗎？多謝你，真係多謝。",
    "嘩！呢份禮送到我心坎入面啦。記住你呢份心意。"],
  like: ["多謝，啱用。我收下啦，你有心。", "唔錯，係我用得著嘅嘢。多謝你。"],
  ok: ["多謝你嘅心意，我收下啦。", "嗯，收到。多謝。"],
  hate: ["……呢個我真係唔鍾意。下次唔使破費啦。", "心意我領，但呢樣嘢……唉，算啦。"]
};
function mxS2Pref(id) { return MXS2_PREF[id] || { love: [], like: [], hate: [], reply: "warm" }; }
function mxS2Mood(id) {
  var s = todayStr() + id, h = 0;
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return ["心情低落", "心情平常", "心情平常", "心情唔錯", "心情大好"][h % 5];
}
function mxS2State() {
  var m = mxS();
  if (!m.s2 || typeof m.s2 !== "object") m.s2 = { events: {}, giftSeen: {} };
  if (!m.s2.events) m.s2.events = {};
  if (!m.s2.giftSeen) m.s2.giftSeen = {};
  return m.s2;
}
// 好感增減都要出聲（原本只報加）
var mxS2OrigAddFavor = mxSAddFavor;
mxSAddFavor = function (id, n, why) {
  var before = mx16Comp(id).favor;
  var gain = mxS2OrigAddFavor(id, n, why);
  if (gain < 0) {
    var def = companionDef(id);
    pushChat("[社交] " + (def ? def.name : id) + " 好感 " + gain +
      "（" + mx16Comp(id).favor + "/100）" + (why ? " · " + why : ""));
  }
  return gain;
};
function mxS2GiftMenu(id) {
  var def = companionDef(id), gc = mx16Comp(id);
  if (gc.giftDate !== todayStr()) { gc.giftDate = todayStr(); gc.gifts = 0; }
  var seen = mxS2State().giftSeen[id] || {};
  var opts = MXS2_GIFTS.map(function (g) {
    var mark = seen[g.id] === "love" ? " ♥最愛" : seen[g.id] === "like" ? " ♡喜歡"
      : seen[g.id] === "hate" ? " ✕唔鍾意" : "";
    return { label: "送" + g.name + mark, disabled: !g.test() || gc.gifts >= 3,
      fn: function () { mxS2DoGift(id, g.id); } };
  });
  opts.push({ label: "返去傾偈", ghost: true, fn: function () { mxSChatMenu(id); } });
  mxSDialogue(id, "送禮俾我？今日仲可以送 " + Math.max(0, 3 - gc.gifts) +
    " 次。送啱心頭好，好感升得快；送錯……我會唔開心㗎。", opts, "微笑");
}
function mxS2DoGift(id, giftId) {
  var def = companionDef(id), gc = mx16Comp(id), pref = mxS2Pref(id);
  var gift = MXS2_GIFTS.filter(function (g) { return g.id === giftId; })[0];
  if (!gift || !gift.test()) { showToast("冇呢樣嘢送。", 2600); return; }
  if (gc.giftDate !== todayStr()) { gc.giftDate = todayStr(); gc.gifts = 0; }
  if (gc.gifts >= 3) { showToast("今日送夠喇，聽日再送。", 3000); return; }
  gift.take(); gc.gifts++;
  var tier = pref.love.indexOf(giftId) >= 0 ? "love"
    : pref.like.indexOf(giftId) >= 0 ? "like"
    : pref.hate.indexOf(giftId) >= 0 ? "hate" : "ok";
  var base = { love: 6, like: 3, ok: 1, hate: -2 }[tier];
  var mood = mxS2Mood(id);
  if (base > 0 && mood === "心情大好") base += 1;
  if (base > 0 && mood === "心情低落") base = Math.max(1, base - 1);
  var st = mxS2State();
  if (!st.giftSeen[id]) st.giftSeen[id] = {};
  st.giftSeen[id][giftId] = tier;
  var gain = mxSAddFavor(id, base, "送禮・" + gift.name);
  var lines = MXS2_GIFT_LINES[tier];
  var line = lines[Math.floor(Math.random() * lines.length)];
  sfx(tier === "hate" ? "click" : "coin"); persist(); renderHud();
  if (panelOpen) renderPanel();
  mxSDialogue(id, "「" + line + "」\n\n好感 " + (gain > 0 ? "+" : "") + gain +
    "（" + mx16Comp(id).favor + "/100）· " + mood,
    [{ label: "再送其他", fn: function () { mxS2GiftMenu(id); } },
     { label: "返去傾偈", fn: function () { mxSChatMenu(id); } },
     { label: "講完啦", ghost: true, fn: closeDialogue }],
    tier === "love" ? "大笑" : tier === "like" ? "微笑" : tier === "hate" ? "落淚" : "平靜");
}
// ---- 閒聊回應選擇 ----
var MXS2_REPLIES = [
  { id: "warm", label: "體貼回應：「我明白你嘅感受。」" },
  { id: "fun", label: "打趣回應：「哈哈，你又嚟啦！」" },
  { id: "wu", label: "論武回應：「講起武功，我都有心得。」" },
  { id: "calm", label: "沉穩回應：「嗯，我喺度聽住。」" },
  { id: "cold", label: "潑冷水：「呢啲小事唔使講啦。」" }
];
var MXS2_REPLY_LINES = {
  good: "「你真係明我。今日同你傾偈，好開心。」",
  ok: "「嗯，傾得幾開心。」",
  bad: "「……算啦，當我冇講過。」"
};
var mxS2OrigDoChat = mxSDoChat;
mxSDoChat = function (id, topicIdx) {
  var def = companionDef(id), topic = MXS_TOPICS[topicIdx];
  var opts = MXS2_REPLIES.map(function (r) {
    return { label: r.label, fn: function () { mxS2ChatReply(id, topicIdx, r.id); } };
  });
  mxSDialogue(id, "「" + MXS_LINES[id].chat[topicIdx] + "」", opts, topic.expr);
  return true;
};
function mxS2ChatReply(id, topicIdx, replyId) {
  var m = mxS(), used = m.daily.chat[id] || 0, gain = 0;
  var pref = mxS2Pref(id);
  var delta = replyId === "cold" ? -2 : replyId === pref.reply ? 2 : 1;
  if (used < 3) {
    m.daily.chat[id] = used + 1;
    gain = mxSAddFavor(id, delta, "閒聊・" + MXS_TOPICS[topicIdx].name);
  } else if (delta < 0) {
    gain = mxSAddFavor(id, delta, "閒聊潑冷水");
  } else m.lastTalk[id] = todayStr();
  sfx("click"); persist();
  if (panelOpen) renderPanel();
  var kind = delta >= 2 ? "good" : delta < 0 ? "bad" : "ok";
  mxSDialogue(id, MXS2_REPLY_LINES[kind] + "\n\n好感 " + (gain > 0 ? "+" : "") + gain +
    "（" + mx16Comp(id).favor + "/100）" +
    (used >= 3 && delta > 0 ? "（今日閒聊好感已滿）" : ""),
    [{ label: "再傾其他話題", fn: function () { mxSChatMenu(id); } },
     { label: "送禮", fn: function () { mxS2GiftMenu(id); } },
     { label: "邀請同遊", fn: function () { mxSInviteMenu(id); } },
     { label: "講完啦", ghost: true, fn: closeDialogue }],
    kind === "good" ? "大笑" : kind === "bad" ? "落淚" : "微笑");
}
// ---- 江湖事件：每位 2 個小故事抉擇 ----
function mxS2Ev(title, text, choices) { return { title: title, text: text, choices: choices }; }
function mxS2Ch(label, favor, reply, reward) {
  return { label: label, favor: favor, reply: reply, reward: reward || null };
}
var MXS2_EVENTS = {
  atie: [
    mxS2Ev("刀鋒缺口", "阿鐵望住自己把刀，刀鋒有個缺口：「上次斬怪崩嘅。磨唔磨好呢，磨咗就冇咗嗰段回憶。」",
      [mxS2Ch("「磨啦，刀要利先護到人。」", 3, "「啱！回憶喺心入面，刀要利。」佢即刻磨刀，笑得好開心。"),
       mxS2Ch("「留住啦，係你嘅戰績。」", 2, "「哈哈，你明我！呢個缺口係勳章。」"),
       mxS2Ch("「一把刀啫，換過把啦。」", -2, "「……呢把刀跟咗我十年。你唔明就算。」")]),
    mxS2Ev("市集糾紛", "市集有檔主同阿鐵拗燒餅細咗。阿鐵擼起衫袖，你點做？",
      [mxS2Ch("拉住佢：「講道理，唔好郁手。」", 3, "「……好，聽你嘅。」檔主賠咗多個燒餅，皆大歡喜。", { silver: 300 }),
       mxS2Ch("企喺佢身邊撐場", 2, "「有你撐我，邊個都唔驚！」"),
       mxS2Ch("「為個燒餅，值咩？」", -2, "「唔係燒餅嘅問題，係公道！」佢嬲咗半日。")])
  ],
  qingyi: [
    mxS2Ev("劍穗心事", "青衣摸住劍穗出神：「師姐嗰條同我一樣。唔知佢而家喺邊……」",
      [mxS2Ch("「我陪你搵，江湖再大都搵到。」", 3, "「……多謝你。有你呢句，我安心好多。」"),
       mxS2Ch("靜靜陪佢企一陣", 2, "佢冇講嘢，但企近咗你少少。"),
       mxS2Ch("「諗咁多做咩，練劍啦。」", -3, "「……係我多愁善感，唔好意思。」佢收起劍穗，唔再出聲。")]),
    mxS2Ev("壁畫之約", "青衣話莫高窟壁畫夜晚發光：「你信唔信？」",
      [mxS2Ch("「信，幾時帶我去睇？」", 3, "「一言為定！」佢眼睛都亮咗。", { mat: "jade_shard", n: 1 }),
       mxS2Ch("「半信半疑，要親眼睇。」", 1, "「好，親眼睇過你就知。」"),
       mxS2Ch("「邊有咁嘅事，呃人嘅。」", -2, "「……你唔信就算啦。」")])
  ],
  changqiang: [
    mxS2Ev("守關舊事", "長槍趙望住遠山：「守關三年，最怕唔係敵人，係夜晚靜到聽到自己心跳。」",
      [mxS2Ch("「而家唔使一個人守啦。」", 3, "「係啊……而家有你哋。」佢拍拍你膊頭。"),
       mxS2Ch("「敬你一杯，守關嘅人。」", 2, "「好！呢杯，我飲晒！」"),
       mxS2Ch("「過去啦，唔好諗。」", -1, "「……嗯，過去啦。」佢唔再講落去。")]),
    mxS2Ev("槍法傳人", "有後生仔想拜長槍趙為師，佢問你意見。",
      [mxS2Ch("「教啦，槍法要有人傳。」", 3, "「好！就等你呢句。」", { skill: 2 }),
       mxS2Ch("「睇佢資質同品性先。」", 2, "「穩陣，同我諗法一樣。」"),
       mxS2Ch("「教徒弟好麻煩㗎。」", -2, "「麻煩？我當年師父都冇嫌我麻煩。」")])
  ],
  tiequan: [
    mxS2Ev("薑茶之約", "鐵拳嫂拎住壺薑茶：「我煲嘅，辣到飛起，敢唔敢飲？」",
      [mxS2Ch("一啖飲晒：「好茶！」", 3, "「夠膽！以後你就係我親人！」", { mat: "herb", n: 2 }),
       mxS2Ch("細細啖慢慢飲", 1, "「慢慢嚟，辣味要品㗎。」"),
       mxS2Ch("「唔飲啦，驚辣。」", -2, "「哼，冇膽鬼。薑茶都唔敢飲，點闖江湖？」")]),
    mxS2Ev("個仔來信", "鐵拳嫂收到個仔封信，睇到眼濕濕：「佢話喺外面一切安好……」",
      [mxS2Ch("「你教得好，佢先咁懂事。」", 3, "「係咩？哈哈……多謝你。」佢抹吓眼角，笑咗。"),
       mxS2Ch("陪佢坐吓，唔出聲", 2, "佢拍拍你隻手，冇講嘢，但好感激。"),
       mxS2Ch("「安好咪得囉，喊咩？」", -3, "「你唔做人阿媽，你唔明！」佢拎住封信走咗。")])
  ],
  xiaoyan: [
    mxS2Ev("白鷺蛋", "小燕拉住你：「樹上白鷺生咗蛋，細細聲，唔好嚇親佢哋。」",
      [mxS2Ch("踮起腳尖，靜靜睇", 3, "「你睇，幾得意！」佢壓低聲，笑得好甜。"),
       mxS2Ch("「等佢哋大個，我哋再嚟。」", 2, "「一言為定，唔准唔記得！」"),
       mxS2Ch("大聲講：「邊度呀？」", -3, "白鷺嚇飛咗。小燕嬲到唔出聲：「你……你走啦。」")]),
    mxS2Ev("射箭比試", "小燕舉起弓：「比吓邊個射得準？輸嘅請飲茶！」",
      [mxS2Ch("「嚟！輸咗我請十杯。」", 3, "「爽快！」結果佢贏咗，笑到見牙唔見眼。", { silver: -200 }),
       mxS2Ch("「我認輸，你最準。」", 1, "「哼，算你識做。」"),
       mxS2Ch("「唔比啦，冇意思。」", -2, "「冇意思？同我玩冇意思？」佢扁住嘴走開。")])
  ],
  wuying: [
    mxS2Ev("黑市消息", "無影壓低聲：「有人喺黑市買你嘅行蹤。我查到係邊個，你想點？」",
      [mxS2Ch("「唔好打草驚蛇，睇住佢。」", 3, "「……同我諗法一樣。你好冷靜。」", { mat: "iron_scrap", n: 2 }),
       mxS2Ch("「多謝你話我知，小心啲就得。」", 2, "「嗯。我會睇住你背後。」"),
       mxS2Ch("「邊個？即刻去打佢！」", -2, "「衝動。咁樣會害死你自己。」佢搖頭走開。")]),
    mxS2Ev("冇名嘅人", "無影望住月亮：「如果有一日我唔見咗，冇人會記得我。」",
      [mxS2Ch("「我記得。無影，我朋友。」", 3, "佢沉默咗好耐，先細聲講：「……多謝。」"),
       mxS2Ch("「唔好講呢啲，飲茶。」", 1, "「嗯。飲茶。」"),
       mxS2Ch("「做暗器手係咁㗎啦。」", -3, "「……係咁㗎啦。」佢轉身消失喺夜色入面。")])
  ],
  suwen: [
    mxS2Ev("藥圃新苗", "素問蹲喺藥圃邊：「新苗出咗，呢味藥救人好靈。你幫我淋水好唔好？」",
      [mxS2Ch("小心翼翼幫手淋水", 3, "「你好溫柔，苗都鍾意你。」", { mat: "herb", n: 3 }),
       mxS2Ch("「我睇住你淋，學吓嘢。」", 1, "「好呀，慢慢學。」"),
       mxS2Ch("「淋水咁小事，自己嚟啦。」", -2, "「……嗯，我自己嚟。」佢低頭唔出聲。")]),
    mxS2Ev("救唔到嘅人", "素問望住藥箱出神：「上個月有個病人，我救唔到……」",
      [mxS2Ch("「你盡咗力，唔好怪自己。」", 3, "「多謝你……有你呢句，我好啲啦。」"),
       mxS2Ch("靜靜陪佢坐", 2, "佢靠住你膊頭，休息咗一陣。"),
       mxS2Ch("「生死有命，睇開啲啦。」", -2, "「睇開……講就易。」佢收起藥箱走咗。")])
  ],
  xuanseng: [
    mxS2Ev("袈裟補丁", "玄僧補緊袈裟：「補丁多，袈裟先有故事。施主點睇？」",
      [mxS2Ch("「補嘅係布，修嘅係心。」", 3, "「阿彌陀佛，施主有慧根。」", { skill: 2 }),
       mxS2Ch("幫手穿針引線", 2, "「多謝施主。針腳齊，心就齊。」"),
       mxS2Ch("「買件新嘅啦，補嚟做咩？」", -2, "「施主未明。善哉，慢慢悟啦。」")]),
    mxS2Ev("放生之魚", "玄僧買咗條魚準備放生，問你去唔去河邊。",
      [mxS2Ch("「去，我陪你放生。」", 3, "「功德無量。魚兒多謝你。」"),
       mxS2Ch("「你去啦，我喺度等。」", 1, "「好，貧僧去去就返。」"),
       mxS2Ch("「放生不如煮咗食。」", -3, "「施主！……阿彌陀佛，罪過罪過。」佢抱住條魚走快兩步。")])
  ],
  huashi: [
    mxS2Ev("未完成嘅飛天", "畫師望住幅未畫完嘅飛天：「總係差少少，佢唔識笑。」",
      [mxS2Ch("「諗吓開心嘅事，先落筆。」", 3, "「開心嘅事……同你睇山水嗰日！」佢即刻落筆，飛天笑咗。", { mat: "jade_shard", n: 1 }),
       mxS2Ch("「慢慢嚟，唔好急。」", 1, "「嗯，急唔嚟嘅。」"),
       mxS2Ch("「畫唔到就唔好畫啦。」", -3, "「唔畫？我畫咗半世……你唔明。」佢收起畫筆。")]),
    mxS2Ev("畫像邀請", "畫師拎起筆：「企定，我幫你畫幅像，唔收錢。」",
      [mxS2Ch("企定任佢畫，仲擺個靚姿勢", 3, "「好！呢幅畫我要留一世。」"),
       mxS2Ch("「畫得唔好唔准笑我。」", 2, "「放心，我畫嘅人冇唔靚嘅。」"),
       mxS2Ch("「唔畫啦，浪費時間。」", -2, "「浪費……好啦，當我冇講。」")])
  ],
  butou: [
    mxS2Ev("冤案心結", "捕頭望住卷宗：「當年嗰宗冤案，我差啲害咗好人。諗起都心寒。」",
      [mxS2Ch("「你知錯能改，先係好捕頭。」", 3, "「……多謝你。呢句說話，我等咗好耐。」"),
       mxS2Ch("「而家查案準咗，就係補償。」", 2, "「啱，慢慢補償，查到底。」"),
       mxS2Ch("「過去啦，唔好再提。」", -1, "「……嗯，唔提啦。」佢合上卷宗。")]),
    mxS2Ev("夜市巡邏", "捕頭邀你一齊巡夜市：「太平唔係天跌落嚟嘅，係巡出嚟嘅。」",
      [mxS2Ch("「去！我陪你巡到天光。」", 3, "「好膽識！今晚夜市，邊個都唔敢搞事。」", { silver: 400 }),
       mxS2Ch("「巡一陣就好，唔好太夜。」", 1, "「好，巡一陣。」"),
       mxS2Ch("「巡邏咁悶，唔去啦。」", -2, "「悶？太平就係咁悶出嚟嘅。」佢自己去咗。")])
  ],
  taishanjianke: [
    mxS2Ev("雪夜悟劍", "泰山劍客望住山巔：「師父走嗰晚落雪，我企咗成晚，悟到一劍。」",
      [mxS2Ch("「嗰一劍，教我。」", 3, "「好。呢一劍，唔傳外人——你唔係外人。」", { skill: 3 }),
       mxS2Ch("「師父喺天之靈會安慰。」", 2, "「……多謝你。」"),
       mxS2Ch("「企成晚唔凍咩？」", -2, "「……你關注嘅點，幾特別。」佢唔再講落去。")]),
    mxS2Ev("比劍之約", "劍客拔劍：「同我比一場，唔用內力，純劍招。」",
      [mxS2Ch("「嚟！輸咗我請飲酒。」", 3, "打到難分難解，佢收劍大笑：「痛快！酒我請！」", { silver: 300 }),
       mxS2Ch("「我認輸，你劍法高。」", 1, "「未打先認輸，唔係劍客所為。不過算啦。」"),
       mxS2Ch("「唔比啦，驚傷到你。」", -2, "「驚傷到我？你好大口氣。」佢收劍走人。")])
  ]
};
function mxS2EventMenu(id) {
  var def = companionDef(id), st = mxS2State();
  var evs = MXS2_EVENTS[id] || [];
  var today = todayStr();
  var avail = evs.map(function (ev, i) { return { ev: ev, i: i }; }).filter(function (x) {
    var rec = st.events[id + ":" + x.i];
    return !rec || rec !== today;
  });
  if (!avail.length) {
    mxSDialogue(id, "今日已經發生過事啦，聽日再嚟搵我，江湖每日都有新故事。",
      [{ label: "返去傾偈", fn: function () { mxSChatMenu(id); } },
       { label: "講完啦", ghost: true, fn: closeDialogue }], "微笑");
    return;
  }
  var pick = avail[Math.floor(Math.random() * avail.length)];
  var ev = pick.ev;
  var opts = ev.choices.map(function (ch) {
    return { label: ch.label, fn: function () { mxS2EventChoice(id, pick.i, ch); } };
  });
  mxSDialogue(id, "【江湖事件・" + ev.title + "】\n" + ev.text, opts, "平靜");
}
function mxS2EventChoice(id, evIdx, ch) {
  var st = mxS2State();
  st.events[id + ":" + evIdx] = todayStr();
  var gain = mxSAddFavor(id, ch.favor, "江湖事件");
  var rewardTxt = "";
  if (ch.reward) {
    if (ch.reward.silver) {
      char.silver = Math.max(0, char.silver + ch.reward.silver);
      rewardTxt = ch.reward.silver > 0 ? "銀兩 +" + ch.reward.silver + " 文"
        : "銀兩 " + ch.reward.silver + " 文";
    }
    if (ch.reward.mat) {
      addMat(ch.reward.mat, ch.reward.n || 1);
      rewardTxt = (MAT_DEFS[ch.reward.mat] ? MAT_DEFS[ch.reward.mat].name : ch.reward.mat) +
        " ×" + (ch.reward.n || 1);
    }
    if (ch.reward.skill) {
      char.skillPoints += ch.reward.skill;
      rewardTxt = "技能點 +" + ch.reward.skill;
    }
  }
  var ev = (MXS2_EVENTS[id] || [])[evIdx];
  if (ev && gain > 0) mxSAlbumAdd(id, "江湖事件", ev.title + "：" + ch.reply,
    gain >= 3 ? "大笑" : "微笑");
  sfx(gain >= 0 ? "quest" : "click"); persist(); renderHud();
  if (panelOpen) renderPanel();
  mxSDialogue(id, ch.reply + "\n\n好感 " + (gain > 0 ? "+" : "") + gain +
    "（" + mx16Comp(id).favor + "/100）" + (rewardTxt ? " · " + rewardTxt : ""),
    [{ label: "返去傾偈", fn: function () { mxSChatMenu(id); } },
     { label: "講完啦", ghost: true, fn: closeDialogue }],
    gain >= 3 ? "大笑" : gain > 0 ? "微笑" : gain < 0 ? "落淚" : "平靜");
}
// ---- 閒聊選單加入送禮／事件／心情 ----
var mxS2OrigChatMenu = mxSChatMenu;
mxSChatMenu = function (id) {
  var def = companionDef(id);
  if (!def) return;
  var m = mxS(), used = m.daily.chat[id] || 0;
  var opts = MXS_TOPICS.map(function (t, i) {
    return { label: t.name + (used >= 3 ? "（今日好感已滿，照傾）" : ""),
      fn: function () { mxSDoChat(id, i); } };
  });
  opts.push({ label: "送禮（今日仲送得 " +
    Math.max(0, 3 - ((mx16Comp(id).giftDate === todayStr()) ? mx16Comp(id).gifts : 0)) + " 次）",
    fn: function () { mxS2GiftMenu(id); } });
  opts.push({ label: "江湖事件（小故事抉擇）", fn: function () { mxS2EventMenu(id); } });
  if (mxSInst && mxSInst.kind === "tour" && mxSInst.compId === id)
    opts.push({ label: "返活動", fn: function () { mxSActMenu(); } });
  opts.push({ label: "講完啦", ghost: true, fn: closeDialogue });
  mxSDialogue(id,
    def.name + "今日" + mxS2Mood(id) + "。想傾咩？今日閒聊好感 " +
    Math.min(used, 3) + "/3，好感 " + mx16Comp(id).favor + "/100。",
    opts, "微笑");
};

// ===== social-6（fx3-48）：其他 AI 投稿審批通過後整合（事件續寫／和好／里程碑／飛鴿）=====
MXS2_EVENTS.atie.push(mxS2Ev("烤魚爭奪戰","阿鐵喺河邊架起火堆，一條烤得金黃嘅河魚啱啱出爐，佢望住你吞咗啖口水：「我唔客氣啦——定你都想分半條？」",[mxS2Ch("「一人一半，邊個搶輸邊個洗鍋！」",3,"「哈哈，夠爽快！我就係鍾意同你呢啲唔扮嘢嘅拍檔！」",{"mat": "river_fish", "n": 1}),mxS2Ch("「你先食啦，我晏啲再釣。」",1,"「咁唔客氣囉，唔好話我食獨食。」",null),mxS2Ch("「河魚咁腥，唔如換塊玉屑抵佢？」",-2,"「食飯講乜鬼玉屑？你係咪專登嚟掃興？」",null)]));
MXS2_EVENTS.atie.push(mxS2Ev("舊護腕","阿鐵甩低個甩咗線嘅皮護腕喺檯面，眉頭一皺：「當年結義兄弟送嘅，綁唔實啦。」",[mxS2Ch("「我幫你搵皮繩縫返好，唔使丟。」",3,"「夠義氣！有呢條舊繩綁住，斬怪都有力啲。」",{"silver": 200}),mxS2Ch("「掛喺腰間做個紀念都好呀。」",1,"「嗯，總算唔會唔見。」",null),mxS2Ch("「破成咁仲留？買對新嘅咪算。」",-2,"「……嘢舊唔緊要，情義唔係銀兩買到。」",null)]));
MXS2_EVENTS.qingyi.push(mxS2Ev("斷絃舊琴","青衣喺窗邊輕撫一把斷咗一絃嘅古琴，眼神微垂：「昔日故人教我彈呢首曲，可惜如今曲未終……」",[mxS2Ch("「唔急，等你得閒我陪你搵返條合適嘅絃。」",3,"「多謝你……你總係唔會逼我講唔想講嘅事。」",{"mat": "jade_shard", "n": 1}),mxS2Ch("「斷咗一絃都仲有六絃，靜靜坐低聽下風聲吧。」",1,"「係呀，有時留白都係一種音律。」",null),mxS2Ch("「我畀你幾百兩去買把新琴咪得。」",-3,"「……我講緊故人，唔係講銀兩。收返你啲錢。」",null)]));
MXS2_EVENTS.qingyi.push(mxS2Ev("雨夜燈籠","落緊微雨，青衣撐住油紙傘企喺茶館門廊，望住燈籠啲光：「每逢落雨，舊事特別多。」",[mxS2Ch("「我陪你企多陣，等雨細啲先走。」",3,"「有你喺度，呢場雨好似冇咁凍。」",{"skill": 1}),mxS2Ch("「要唔要入去叫壺熱茶暖下身？」",2,"「好呀，坐低唞陣。」",null),mxS2Ch("「落雨行快啲啦，企喺度感傷做乜？」",-2,"「係我多愁善感，打擾你趕路喇。」",null)]));
MXS2_EVENTS.changqiang.push(mxS2Ev("關口夜巡","長槍趙抹乾淨槍尖嘅露水，望住城牆外：「今晚風向唔對，賊人可能想摸夜入關。」",[mxS2Ch("「我幫你睇住西角，你守正門，互相照應。」",3,"「好配合！守關最緊要就係陣勢唔亂。」",{"mat": "iron_scrap", "n": 2}),mxS2Ch("「要唔要加多盞烽火燈照清楚啲？」",1,"「可行，多一雙眼總係穩陣。」",null),mxS2Ch("「不如用條天蠶絲拉個花哨網仔擋住？」",-2,"「戰場講硬碰硬，拉埋啲軟綿綿嘅絲做乜？」",null)]));
MXS2_EVENTS.changqiang.push(mxS2Ev("槍術瓶頸","長槍趙收槍企定，長長吐咗口氣：「近排回馬槍收勢慢咗半拍，唔知係重心定步法問題。」",[mxS2Ch("「你腰馬夠穩，試下收槍嗰陣先鬆前手。」",3,"「一語道破！啱啱試過，果然快咗唔少！」",{"skill": 2}),mxS2Ch("「可能練得太密，唞返一晚再試。」",1,"「嗯，急則亂，係我太心急。」",null),mxS2Ch("「慢少少咪慢少少，打得贏就得啦。」",-2,"「高手過招，半拍足以決定生死。你唔明就唔好亂講。」",null)]));
MXS2_EVENTS.tiequan.push(mxS2Ev("街坊阿弟發燒","鐵拳嫂急急腳打包兩碗熱粥，見到你即刻叫住：「巷尾阿弟燒到面紅，你幫唔幫手拎碗薑茶過去？」",[mxS2Ch("「冇問題！順便幫你兜條新鮮河魚煲粥。」",3,"「乖！你個嘴咁甜，等我煮完請你食大餐！」",{"silver": 250}),mxS2Ch("「我幫你行一轉，順手睇下仲缺乜嘢。」",2,"「好呀，有你搭把手我就放心晒。」",null),mxS2Ch("「你日日管閒事，唔攰咩？」",-2,"「街坊鄰里互相照應，你呢啲冇人情味嘅講咩啫。」",null)]));
MXS2_EVENTS.tiequan.push(mxS2Ev("砂袋穿窿","鐵拳嫂一拳打落練功砂袋，入面啲鐵砂漏晒出嚟，佢雙手叉腰：「哎呀，今日先補過又穿！」",[mxS2Ch("「阿嫂你隻拳重過鐵錘，砂袋都驚咗你。」",3,"「哈哈！識貨！咁先證明我冇偷懶！」",{"mat": "river_fish", "n": 2}),mxS2Ch("「我幫你掃埋啲砂，搵塊厚布補返實。」",2,"「真係細心，多謝晒呀。」",null),mxS2Ch("「係咪你買錯爛貨？貪平就係咁。」",-2,"「唓，係我拳勁太猛啫，唔識嘢就咪亂噏。」",null)]));
MXS2_EVENTS.xiaoyan.push(mxS2Ev("新買嘅弓絃飾物","小燕舉起條織咗雀仔圖案嘅弓絃結，眼中閃閃發亮：「好睇唔好睇？我編咗成個下晝㗎！」",[mxS2Ch("「靚到啲麻雀都唔敢飛埋嚟啦！」",3,"「嘻嘻！你講到咁誇張，我都唔好意思啦。」",{"mat": "silk_thread", "n": 1}),mxS2Ch("「手工幾細緻，幾襯你把弓。」",2,"「係呀？咁下次我編多個送俾你。」",null),mxS2Ch("「整啲花哩胡哨嘢，仲重過塊碎鐵。」",-2,"「哼！你完全唔識欣賞！唔睬你喇！」",null)]));
MXS2_EVENTS.xiaoyan.push(mxS2Ev("箭靶連中三環","小燕氣鼓鼓收起把弓：「今日風咁大，射十支有七支偏咗去右邊，真係唔忿氣！」",[mxS2Ch("「我幫你插支小旗測風向，下次包你百發百中。」",3,"「呢個主意正！你快啲幫我插好佢！」",{"skill": 1}),mxS2Ch("「風大本身就難瞄，抖一陣再射。」",1,"「好啦，飲啖水再嚟過。」",null),mxS2Ch("「你準頭唔掂就認啦，賴乜鬼風。」",-3,"「你……你試下射呀！講就天下無敵！」",null)]));
MXS2_EVENTS.wuying.push(mxS2Ev("影子破綻","無影企喺屋簷暗處，頭都唔回：「你跟咗我三條街，左腳落得太重。」",[mxS2Ch("「請師父指點，收力嗰陣腳跟點落先無聲。」",3,"「嗯……肯問，仲有得教。睇清楚。」",{"mat": "iron_scrap", "n": 2}),mxS2Ch("「我下次再放慢啲呼吸試下。」",1,"「尚可。」",null),mxS2Ch("「呢啲銀兩當學費，師父教我絕招。」",-3,"「收起。我門下唔賣武功。」",null)]));
MXS2_EVENTS.wuying.push(mxS2Ev("磨損飛鏢","無影低頭檢視一排舊飛鏢，其中一枚鋒口卷咗：「呢枚唔再用得。」",[mxS2Ch("「留低比我練準頭，唔好浪費師父心血。」",3,"「……你倒懂得珍惜舊物。」",{"skill": 2}),mxS2Ch("「我幫你收起，免得割傷手。」",1,"「放埋一邊。」",null),mxS2Ch("「扔咗佢啦，再買十打新嘅仲方便。」",-2,"「唔識器物之道，點控暗器。」",null)]));
MXS2_EVENTS.suwen.push(mxS2Ev("晾曬當歸","素問蹲喺藥架前逐條翻開曬乾嘅藥草，額頭滲咗汗：「呢批當歸最怕回潮，遲半日收就會發霉。」",[mxS2Ch("「我幫你睇住個天色，一轉陰即刻幫你搬入屋。」",3,"「有你幫手，我真係鬆咗一口氣。」",{"mat": "herb", "n": 2}),mxS2Ch("「你坐低飲杯花茶，剩低我同你一齊收。」",2,"「多謝，唔好整到你隻手呀。」",null),mxS2Ch("「成日整啲草，不如去街市買條河魚煮好過。」",-2,"「……我最怕嗰陣腥味，你係唔係唔記得咗。」",null)]));
MXS2_EVENTS.suwen.push(mxS2Ev("失眠藥方","素問合埋本醫書，輕聲嘆氣：「近排好多街坊話夜晚瞓唔著，我喺度諗緊有冇溫和啲嘅方子。」",[mxS2Ch("「你可能自己都熬夜太密，記得配返劑安神茶。」",3,"「被你睇穿添……好啦，今晚我早啲歇。」",{"mat": "herb", "n": 1}),mxS2Ch("「試下加減少少酸棗仁？或者溫和啲。」",2,"「嗯，正合我意，多謝提醒。」",null),mxS2Ch("「瞓唔著數綿羊啦，開咩鬼藥方。」",-2,"「疾苦唔係講笑，希望你唔好咁隨便。」",null)]));
MXS2_EVENTS.xuanseng.push(mxS2Ev("掃地落葉","玄僧喺寺前慢慢掃住秋葉，掃完一陣風吹又跌返幾片：「風又吹亂咗，掃嚟做乜呢？」",[mxS2Ch("「葉落係自然，掃係修行，心靜就唔會覺得白費。」",3,"「善哉，你倒悟到少少禪意。」",{"mat": "herb", "n": 2}),mxS2Ch("「掃乾淨當強身健體都唔錯呀。」",1,"「嗯，動靜皆宜，亦是一法。」",null),mxS2Ch("「我畀錢請個小工幫你掃，唔好浪費時間。」",-3,"「修行豈可假手於人。收起銀兩，阿彌陀佛。」",null)]));
MXS2_EVENTS.xuanseng.push(mxS2Ev("木魚裂痕","玄僧捧住個有細紋嘅木魚，眉目平靜：「師兄話敲咗十幾年，聲音冇咁脆。」",[mxS2Ch("「敲嘅係念頭，聲沉反而更有定力。」",3,"「施主……啊唔係，徒弟，講得好。」",{"skill": 1}),mxS2Ch("「我幫你小心擺好，唔好再撞裂。」",1,"「有心了。」",null),mxS2Ch("「木魚啫，配個河魚飯一齊供奉算啦。」",-3,"「……休得對佛門失敬！」",null)]));
MXS2_EVENTS.huashi.push(mxS2Ev("缺咗嘅群青色","莫高畫師對住幅未完成嘅山水畫皺眉：「雲海缺咗一抹青，調極都差少少神韻。」",[mxS2Ch("「唔急，等你得閒我陪你去山谷睇一次日出搵靈感。」",3,"「知我者莫若你！大漠同山谷嘅光影，真係唔同。」",{"mat": "jade_shard", "n": 1}),mxS2Ch("「要唔要試下混少少玉屑粉，睇下個光澤？」",2,"「妙！玉屑帶靈氣，呢筆肯定點睛！」",null),mxS2Ch("「唔好咁執著啦，畫啲碎鐵塊頂住先。」",-2,"「……鐵鏽氣會破壞整幅畫嘅意境，算啦。」",null)]));
MXS2_EVENTS.huashi.push(mxS2Ev("寫生風大","畫紙被風吹得沙沙響，莫高畫師單手壓住畫板，另一手仲想落筆：「呢道暮色轉瞬即逝！」",[mxS2Ch("「我企喺迎風位幫你擋住，你專心畫！」",3,"「多謝！有你呢道『屏風』，呢幅暮色一定傳神！」",{"silver": 300}),mxS2Ch("「幫你搵兩舊石頭壓實四隻角。」",2,"「聰明，唔阻住我起筆。」",null),mxS2Ch("「風咁大仲畫？求其影落腦度返去畫算啦。」",-2,"「光影一刻千金，你唔會明錯過咗就再冇。」",null)]));
MXS2_EVENTS.butou.push(mxS2Ev("巷口可疑腳印","開封捕頭蹲喺泥地度比劃腳印深淺：「呢個賊仔步幅大、左腳深，肯定揹住重嘢逃走。」",[mxS2Ch("「我沿屋頂追，你封住南巷口，包抄佢！」",3,"「配合天衣無縫！行動！」",{"mat": "enh1", "n": 1}),mxS2Ch("「要唔要順便問下附近更夫有冇見過？」",1,"「穩妥，查案最緊要人證物證。」",null),mxS2Ch("「捉到賊仔，係咪可以同佢私下收啲銀兩放生？」",-3,"「胡鬧！公門中人豈可貪贓枉法！」",null)]));
MXS2_EVENTS.butou.push(mxS2Ev("夜審筆錄","開封捕頭檯面疊高高案卷，揉一揉太陽穴：「案情仲差一條線，點樣都串唔埋。」",[mxS2Ch("「講一次經過畀我聽，當切磋推敲，或者漏咗細節。」",3,"「好，結義兄弟信得過，我就同你由頭捋一次。」",{"mat": "enh1", "n": 1}),mxS2Ch("「先食碗麵頂下肚，唔好捱壞身子。」",1,"「嗯，查案都要有體力。」",null),mxS2Ch("「隨便拉個嫌疑人簽名結案咪算囉。」",-3,"「冤假錯案係捕快大忌，呢種說話以後唔好再講！」",null)]));
MXS2_EVENTS.taishanjianke.push(mxS2Ev("試劍石上嘅舊痕","泰山劍客撫過一塊刻滿劍痕嘅大石：「呢道最深嘅痕，係先師當年留落。」",[mxS2Ch("「劍勢厚重而唔失銳氣，請師父教我先師嘅起手式。」",3,"「眼力尚可！肯敬師承，我先教你三成。」",{"mat": "enh1", "n": 1}),mxS2Ch("「呢道劍意的確凌厲，令後輩佩服。」",1,"「嗯，知道差距就係進步嘅開端。」",null),mxS2Ch("「我畀錢買呢套劍譜，唔使拜咁多禮。」",-3,"「放肆！泰山一脈唔係街邊攤檔！」",null)]));
MXS2_EVENTS.taishanjianke.push(mxS2Ev("拂曉練劍","天未光，泰山劍客已經喺崖邊出劍三百次：「劍鋒唔穩，係因為你心浮。」",[mxS2Ch("「請師父再演示一次，我盯住師父腕力點收。」",3,"「好，睇緊！呢一劍唔會有第二次。」",{"skill": 2}),mxS2Ch("「我再企多半個時辰馬步穩住下盤。」",1,"「去吧，基本功最難呃人。」",null),mxS2Ch("「天咁早邊個有心機練，晏晝先啦。」",-2,"「貪圖安逸，永遠摸唔到劍道門檻。」",null)]));
var MXS2_REPAIR = {};
MXS2_REPAIR.atie = mxS2Ev("遲來嘅一壺酒","阿鐵見你行埋嚟，收斂咗平時笑容，別過頭：「哦，係你呀。搵我有事？」",[mxS2Ch("「上次係我講錯嘢，我帶咗你最鍾意嘅烤河魚嚟賠罪。」",3,"「……哼，算你有啲誠意。坐低啦，下不為例。」",{"mat": "river_fish", "n": 1}),mxS2Ch("「係我唔啱，得罪咗老友。」",1,"「嗯，認錯就係漢子，翻篇啦。」",null),mxS2Ch("「你咁小氣，仲話自己豪爽？」",-2,"「你走啦，唔想見到你。」",null)]);
MXS2_REPAIR.qingyi = mxS2Ev("寂靜茶席","青衣正喺度慢慢沖茶，見到你連頭都冇擡：「呢壺茶淡咗，可能唔合你胃口。」",[mxS2Ch("「對唔住，上次我太急躁，傷咗你心。我陪你靜靜坐陣。」",3,"「……唔緊要喇。茶仲暖，坐低飲一杯吧。」",null),mxS2Ch("「唔好介意，我今次唔會再亂講。」",1,"「嗯，我知道。」",null),mxS2Ch("「我都未話你，你反而擺款？」",-2,"「請回吧，我唔想再爭拗。」",null)]);
MXS2_REPAIR.changqiang = mxS2Ev("關口前嘅沉默","長槍趙直直站喺槍架前，聲線冷硬：「守關緊要，閒雜事唔好阻住我。」",[mxS2Ch("「上次我輕視武道，對唔住。今日我專登嚟幫你打磨槍頭認錯。」",3,"「……知錯能改，尚算有骨氣。過嚟遞布。」",{"mat": "iron_scrap", "n": 1}),mxS2Ch("「係我失言，望兄弟唔好放喺心上。」",1,"「罷了，以後說話要謹慎。」",null),mxS2Ch("「守個關口啫，擺咁大架子做乜？」",-2,"「退下！此處唔歡迎你。」",null)]);
MXS2_REPAIR.tiequan = mxS2Ev("冷咗嘅湯","鐵拳嫂喺廚房忙緊，背向住你：「今日冇多餘飯菜，你去街口食啦。」",[mxS2Ch("「阿嫂我錯喇！我特登買咗條新鮮河魚，幫我哋兩個重新煲鍋好唔好？」",3,"「……哎呀，衰鬼知錯就好啦，快啲去洗乾淨條魚！」",{"silver": 150}),mxS2Ch("「上次我口快快，對唔住阿嫂。」",1,"「唔係唔原諒你，只係唔想你學壞啫。」",null),mxS2Ch("「唔煮咪唔煮囉，大不了我去第度食。」",-2,"「走呀！唔好喺我廚房阻地方！」",null)]);
MXS2_REPAIR.xiaoyan = mxS2Ev("轉身就走","小燕一見到你即刻拎起弓轉身：「哼！邊個叫你行埋嚟㗎？」",[mxS2Ch("「我知錯喇，帶咗你最鍾意嘅天蠶絲嚟賠罪，幫我編多條飾物好唔好？」",3,"「……哼，唔係因為條絲我先唔睬你……算啦，只此一次！」",{"mat": "silk_thread", "n": 1}),mxS2Ch("「對唔住，上次係我唔識讚你。」",1,"「好啦，聽住下次唔准再亂講！」",null),mxS2Ch("「你仲咁細路仔，唔氹你喇。」",-2,"「走開呀！以後都唔好同我講嘢！」",null)]);
MXS2_REPAIR.wuying = mxS2Ev("影子冷淡","無影企喺窗邊，完全當你透明，連一絲氣息都冇轉過嚟。",[mxS2Ch("「師父，上次徒弟失禮。呢包碎鐵係我搵嚟嘅，唔係收買，係誠意。」",3,"「……放喺檯面。明日寅時，照舊。」",null),mxS2Ch("「徒弟知錯，請師父責罰。」",1,"「記住今日教訓。」",null),mxS2Ch("「算啦，畀兩錠銀你當賠罪。」",-3,"「滾。再犯，永不錄用。」",null)]);
MXS2_REPAIR.suwen = mxS2Ev("熄咗半盞嘅燈","素問垂眼整理藥包，語氣禮貌但疏離：「如果係拎藥，擺低名就得。」",[mxS2Ch("「素問，上次我講得太隨便，唔該你唔好嬲。我帶咗啱曬乾嘅藥草嚟。」",3,"「……你肯返嚟解釋，我其實已經好開心。坐低啦。」",{"mat": "herb", "n": 1}),mxS2Ch("「係我唔夠體貼，唔好意思。」",1,"「無妨，我只係唔想見你咁唔愛惜自己。」",null),mxS2Ch("「醫者唔係應該最寬容咩，仲記仇？」",-2,"「診所尚有病人，請你先走。」",null)]);
MXS2_REPAIR.xuanseng = mxS2Ev("木魚唔再響","玄僧合十，目光望向地面：「施主若無他事，貧僧要繼續做早課。」",[mxS2Ch("「師父，上次係弟子無禮，願留低靜心掃地三日贖過。」",3,"「知錯即改，善哉。攞起掃把，由大門開始。」",null),mxS2Ch("「弟子冒犯了，望師父見諒。」",1,"「心無掛礙，便無怨恨。去吧。」",null),mxS2Ch("「和尚都記仇？咁修乜嘢禪！」",-3,"「緣淺則散，請施主自行離去。」",null)]);
MXS2_REPAIR.huashi = mxS2Ev("捲起嘅畫卷","莫高畫師將桌上面嘅畫紙一卷卷收起：「冇咩靈感，今日唔見客。」",[mxS2Ch("「上次我唔識珍惜你嘅心血，呢盒玉屑粉我特登搵返嚟，希望補到少少。」",3,"「……你真係記得我鍾意嘅色？好吧，陪我再坐一陣。」",{"mat": "jade_shard", "n": 1}),mxS2Ch("「抱歉，係我太俗氣，講錯說話。」",1,"「嗯，既然誠心，我唔會一直放在心上。」",null),mxS2Ch("「一幅畫啫，發咩脾氣。」",-2,"「你走吧，道不同不相為謀。」",null)]);
MXS2_REPAIR.butou = mxS2Ev("案頭冷眼","開封捕頭望住你企喺門口，冷冷放下毛筆：「呢度係公門，唔係茶館。」",[mxS2Ch("「兄弟我上次講錯話，失咗原則，特登嚟同你負荊請罪。」",3,"「……正直人最難得係認得低威。坐低，幫我對份口供！」",{"mat": "enh1", "n": 1}),mxS2Ch("「我知錯，以後唔會再踩你底線。」",1,"「好，我希望呢次你講真。」",null),mxS2Ch("「大家相識一場，洗唔洗咁絕？」",-2,"「公事公辦，你唔好令我難做。」",null)]);
MXS2_REPAIR.taishanjianke = mxS2Ev("收劍歸鞘","泰山劍客合上劍鞘，眼神如霜：「我泰山門下，唔收唔識規矩嘅人。」",[mxS2Ch("「師父息怒，弟子上次輕狂，願罰企馬步兩個時辰認錯。」",3,"「……還算有幾分骨氣。馬步紮穩，唔准晃！」",null),mxS2Ch("「弟子知罪，請師父再畀一次機會。」",1,"「念你初犯，下不為例。」",null),mxS2Ch("「唔教咪唔教囉，大把人教我！」",-3,"「即刻落山，唔好再提泰山之名。」",null)]);
var MXS2_MILESTONE = {"atie": ["嘿，你呢個人唔錯，傾得埋！", "有咩大鑊嘢叫我阿鐵，絕對唔會縮沙！", "生死結義，呢條命交畀你背脊，我絕對放心！"], "qingyi": ["你係少數唔會亂問我往事嘅人。", "喺呢個嘈雜江湖，有你喺側邊特別安心。", "知己難求。無論去到邊，我都願意等你講完你嘅故事。"], "changqiang": ["你身手有基礎，唔似一般混江湖嘅。", "守關咁多年，能同你並肩係我榮幸。", "結義之名，重如泰山。只要你叫一聲，槍出如龍！"], "tiequan": ["睇你眉清目秀，似個實誠人。", "你已經係我屋企人咁，得閒就要返嚟報平安！", "以後阿嫂個門永遠為你開，出面受氣即刻返嚟！"], "xiaoyan": ["你幾好笑喎，我鍾意同你一齊玩！", "如果冇你喺度，好多地方都唔好玩喇。", "哼，你係我最信得過嘅拍檔，唔准拋低我去第度！"], "wuying": ["……尚可。至少唔煩。", "你嘅腳步聲，我唔會認錯。", "……你係唯一配得上我全數相授之人。莫負。"], "suwen": ["你每次都好配合醫囑，真係省心。", "每次見你平平安安返嚟，我就安心晒。", "唔管風雨幾大，只要你需要，素問嘅燈長亮。"], "xuanseng": ["施主……嗯，你很有慧根。", "能與你同行一段，亦是前世修來之緣。", "一師一徒，相契於心。願你往後平安自在。"], "huashi": ["你睇畫嘅眼光，比好多文人都準。", "好多時候未落筆，我已經知你會點評。", "你唔止係我嘅知己，仲係我筆下永遠唔會褪色嘅靈感。"], "butou": ["你查案嗰種直覺，有我幾分影子。", "有你幫忙，開封城少咗好多未破之案。", "結義之情銘記於心。正邪路上，我永撐你！"], "taishanjianke": ["基礎尚算紮實，冇丟我泰山面子。", "今日你嗰一劍，竟然令我睇到少少當年先師嘅神韻。", "衣缽相傳，此生無憾。以後泰山一脈，由你發揚。"]};
MXS_MAIL_LINES.daily.push.apply(MXS_MAIL_LINES.daily,["今日喺河邊釣咗條成手臂長嘅大魚，差啲甩鉤。可惜你唔喺度，唔係肯定分你一半。記住得閒返嚟開餐！", "茶館窗外隻桂花開咗，香氣飄到我桌前。寫封信問下你近排順唔順利，唔好淨係顧住趕路，間中都要唞下。", "呢兩日轉季，好多人傷風。我幫你留咗一包潤肺花茶喺茶館，經過記住嚟拎，唔好成日忘記飲水。", "今日捉咗個喺街市扒銀包嘅滑頭賊，佢仲話識你個名添！查清楚原來亂噏，放心。得閒返嚟飲杯茶，有單舊案想同你傾。", "今早落霜，我喺崖邊練咗百式泰山劍。比昨日順咗半分。你呢？唔好因為江湖太平就荒廢功課。"]);
MXS_MAIL_LINES.invite.push.apply(MXS_MAIL_LINES.invite,["喂！聽日市集有雜耍同放風箏呀，我已經留好兩隻靚紙鳶！快啲嚟，遲到罰你請食糖葫蘆！", "黃昏山崖嘅雲彩肯定會變紫紅色，難得一見。可唔可以抽個時辰陪我去寫生？冇你喺側邊，呢幅畫總似少咗點神韻。", "明日換防，下晝得兩個時辰空檔。如果你唔忙，過嚟校場同我過幾招槍法，比一個人對住草靶有用得多。", "子時。茶館後巷老地方。有樣暗器收勢問題，你上次未睇清。唔嚟隨你。", "阿嫂今日燉咗老火湯，仲整咗你鍾意嗰味小菜！黃昏早啲返嚟茶館，遲咗俾阿鐵嗰班掃光㗎！"]);
MXS_MAIL_LINES.festival.push.apply(MXS_MAIL_LINES.festival,["今晚明月照空院，師父煮咗清茶，唔知你身在何方。無論行到邊度，記得擡頭望下月色，阿彌陀佛。", "冬至大過年，千祈唔好淨係咬乾糧呀！如果返唔到嚟，記得搵間熱店食碗湯圓，唔好凍親！", "炮竹一響，又係新一年。過去一年辛苦你喇，願你新歲唔止有江湖風雨，仲有安穩嘅歸處。", "新年快樂呀！我幫你折咗隻幸運紙鶴夾喺信入面，記得放喺身邊，今年包你唔會走漏眼！", "大漠月圓大如銀盤，我喺沙丘上面趕緊畫一幅寄返去畀你。到時記住同我講，邊度嘅月色最靚。"]);

function mxS2RepairMenu(id) {
  var ev = MXS2_REPAIR[id]; if (!ev) return;
  var opts = ev.choices.map(function (ch) {
    return { label: ch.label, fn: function () { mxS2RepairChoice(id, ch); } };
  });
  mxSDialogue(id, "【和好事件・" + ev.title + "】\n" + ev.text, opts, "落淚");
}
function mxS2RepairChoice(id, ch) {
  var gain = mxSAddFavor(id, ch.favor, "和好事件");
  var rewardTxt = "";
  if (ch.reward && gain > 0) {
    if (ch.reward.silver) { char.silver += ch.reward.silver; rewardTxt = "銀兩 +" + ch.reward.silver; }
    if (ch.reward.mat) { addMat(ch.reward.mat, ch.reward.n || 1);
      rewardTxt = (MAT_DEFS[ch.reward.mat] ? MAT_DEFS[ch.reward.mat].name : ch.reward.mat) + " ×" + (ch.reward.n || 1); }
  }
  sfx(gain >= 0 ? "quest" : "click"); persist(); renderHud();
  if (panelOpen) renderPanel();
  mxSDialogue(id, ch.reply + "\n\n好感 " + (gain > 0 ? "+" : "") + gain +
    "（" + mx16Comp(id).favor + "/100）" + (rewardTxt ? " · " + rewardTxt : ""),
    [{ label: "返去傾偈", fn: function () { mxSChatMenu(id); } },
     { label: "講完啦", ghost: true, fn: closeDialogue }],
    gain >= 3 ? "微笑" : gain > 0 ? "平靜" : "落淚");
}
// 好感里程碑台詞（跨過 25/75/100 觸發）
var mxS2OrigAddFavor2 = mxSAddFavor;
mxSAddFavor = function (id, n, why) {
  var before = mx16Comp(id).favor;
  var gain = mxS2OrigAddFavor2(id, n, why);
  var after = mx16Comp(id).favor, lines = MXS2_MILESTONE[id];
  if (lines && gain > 0) {
    [25, 75, 100].forEach(function (mark, i) {
      if (before < mark && after >= mark) {
        var def = companionDef(id);
        pushChat("[社交] " + (def ? def.name : id) + " 好感到 " + mark + "：「" + lines[i] + "」");
        showToast((def ? def.name : id) + " 好感 " + mark + "！", 3600);
        mxSExpr(id, mark >= 75 ? "大笑" : "微笑");
      }
    });
  }
  return gain;
};
// 低好感時閒聊選單出現和好事件
var mxS2OrigChatMenu2 = mxSChatMenu;
mxSChatMenu = function (id) {
  if (mx16Comp(id).favor < 20 && MXS2_REPAIR[id]) {
    var def = companionDef(id);
    mxSDialogue(id, def.name + "好似仲嬲緊你（好感 " + mx16Comp(id).favor +
      "/100）。要唔要試下和好？",
      [{ label: "和好事件", fn: function () { mxS2RepairMenu(id); } },
       { label: "照常傾偈", fn: function () { mxS2OrigChatMenu2(id); } },
       { label: "講完啦", ghost: true, fn: closeDialogue }], "落淚");
    return;
  }
  mxS2OrigChatMenu2(id);
};


// ===== social-7（fx3-53）：閒聊／飛鴿回覆配對修正（其他 AI 投稿審批通過）=====
var MXS3_CHAT_REPLIES = {"atie": [[["有你呢句就穩陣！遇到水匪我即刻搵你幫手。", 2], ["收到，經過黃河邊我會多啲留神。", 1], ["水匪扮船家都算新聞？我行江湖唔驚呢啲。", -2]], [["講得好！得閒同我練兩手，幫我睇下個節奏？", 2], ["多謝提點，我之後練招會留意。", 1], ["劈得準有鬼用，招式唔夠型點震到人。", -2]], [["好，飲茶唔再提——不過你師父對你真係唔錯。", 2], ["長輩有時係口硬心軟，唔好放喺心上。", 1], ["咁大個人仲諗返細個俾人鬧，你都幾玻璃心。", -2]], [["哈哈！咁劍客咪要帶把『劍光』先敢行夜路？", 2], ["幾好笑喎，下次講多幾個。", 1], ["好冷呀，笑話唔好笑，刀光又唔係燈籠。", -2]]], "qingyi": [[["好呀，得閒我同你一齊去靜靜睇一次。", 2], ["聽落幾特別，有機會真係想見識下。", 1], ["壁畫識發光？肯定係有人亂傳，晒氣啦。", -2]], [["多謝你，每次心浮聽你講一句就會靜落嚟。", 2], ["明白，心態穩啲的確好緊要。", 1], ["講咁多意境做乜，招式勁咪打得贏囉。", -2]], [["嗰份唔講出口嘅牽掛，先最難忘。我陪你坐陣。", 2], ["師父雖然唔多言，但一定好緊張你。", 1], ["遞把劍就想喊？你師門啲人咁鍾意煽情㗎？", -2]], [["唔講都唔緊要，呢壺茶我陪你慢慢飲。", 2], ["好呀，你快啲趁熱飲杯茶。", 1], ["講到一半又唔講，吊人胃口好玩咩？", -2]]], "changqiang": [[["講得啱，守住呢份太平，辛苦嘅人都值回票價。", 2], ["係呀，太平總好過打仗。", 1], ["太太平平咪好悶，無仗打點顯得我哋威風。", -2]], [["有道理，下盤紮穩先控到長槍重心。", 2], ["明白，基本功的確最緊要。", 1], ["只要夠快夠狠，企唔穩咪一樣捅到人。", -2]], [["呢度一直係你落腳嘅地方，大家唔會散。", 2], ["守關辛苦喇，而家終於可以安安穩穩。", 1], ["三年都唔記得屋企人？你記性咁差㗎？", -2]], [["哈哈，咁叫『橫掃千軍』，阿鐵今次領教到你槍法啦！", 2], ["哈哈，以後轉身記得望清楚後面。", 1], ["你支槍咁麻煩，行路都唔識睇位，抵阿鐵追你。", -2]]], "tiequan": [[["哈哈，阿嫂你一拍檯，佢肯定即刻畀返兩塊大嘅你！", 2], ["係呀，做生意最緊要老實。", 1], ["一塊燒餅啫，為少少嘢嘈唔覺得失禮咩？", -2]], [["阿嫂真係狠人！睇嚟我都要跟住加操唔偷懶先得！", 2], ["嗯，苦練一定有回報。", 1], ["一日打三千拳？你當個手唔係肉造㗎咩？", -2]], [["阿嫂你真係犀利，呢份骨氣夠晒照亮成條街！", 2], ["辛苦晒你，好彩而家一切都順順利利。", 1], ["捱過咪算，唔好日日拎出嚟講自己幾慘。", -2]], [["哈哈，咁下次我去幫襯，阿嫂幫我講價搭多兩棵蔥！", 2], ["哈哈，親切都係好事嚟嘅。", 1], ["唓，乜你讚人都唔識講句好聽嘅。", -2]]], "xiaoyan": [[["嘩，包我躡手躡腳行過去，唔驚走隻白鷺媽媽！", 2], ["好呀，得閒一齊去遠處望下。", 1], ["兩隻鳥蛋有咩好睇，又唔係金蛋。", -2]], [["估唔到小燕弓手仲係個小哲學家，受教啦！", 2], ["有道理，順勢而為的確冇咁易撞板。", 1], ["箭射偏係你技術唔掂，唔好賴風向喎。", -2]], [["係啦係啦，最矮嗰個先係全場最準嘅神箭手！", 2], ["唔好理人點講，你有實力最實際。", 1], ["射得遠又點，身高都係生唔高㗎啦。", -2]], [["咁下次佢飛低，記得幫我叫佢唔好喺我頭頂跌嘢！", 2], ["哈哈，你講得幾可愛喎。", 1], ["燕子飛低係因為要落雨，唔係得閒同你打招呼。", -2]]], "wuying": [[["明白，師父提醒我記住。有異樣我即刻收聲避開。", 2], ["多謝提醒，我呢排會早啲返嚟。", 1], ["行蹤被人買咪買囉，我行得正企得正唔驚。", -2]], [["受教。以後出手前，我必先確認落腳點。", 2], ["嗯，凡事留條後路會穩陣啲。", 1], ["打架諗住點走？咁咪未打已經輸咗氣勢。", -2]], [["嗯，我知道。無論幾時，只要我叫，你都喺度。", 2], ["名字只係稱號，你喺度就夠。", 1], ["咁神秘做乜，連個真名都冇，點叫你呀？", -2]], [["唔使講出嚟我都明。有師父喺度，我自然安心。", 2], ["你唔識講笑都唔緊要，我唔會介意。", 1], ["唔識講笑就唔好夾硬講啦，場面好尷尬。", -2]]], "suwen": [[["多謝素問掛心，我自己會留意，你自己都記得唔好凍親。", 2], ["收到，轉涼係要著多件衫。", 1], ["我身體壯過牛，洗乜成日怕傷風搵你開藥。", -2]], [["有道理，同你傾完計，我覺得個心定咗好多。", 2], ["好，我下次會試下放慢個呼吸。", 1], ["打緊架邊有時間慢慢深呼吸，比人劈中點算。", -2]], [["你已經盡咗全力。如果夜晚心唔安，記得搵我講兩句。", 2], ["世事總有遺憾，唔好咩責任都攬上身。", 1], ["做醫者日日見生離死別，仲唔開心咪太唔專業。", -2]], [["咁多謝素問大夫咁溫柔嘅方子，我一定乖乖照做。", 2], ["哈哈，咁我以後會多啲笑。", 1], ["笑可以醫病咩？你個大夫幾時變咗江湖郎中。", -2]]], "xuanseng": [[["身在鬧市而心不動，確實係更高一層嘅定力。", 2], ["方丈呢句講得幾有道理。", 1], ["咁多遊人嘈到死，仲點靜心唸經呀。", -2]], [["明白，師父講得透徹。弟子會先把心收斂好。", 2], ["嗯，修心比淨練招式更長遠。", 1], ["淨坐喺度修心唔練功，金鐘點會自己響。", -2]], [["講得真好。保留念想，同時唔被困住，已係自在。", 2], ["能睇得咁開，的確唔容易。", 1], ["講到尾仲係記掛住，咁出家嚟做乜？", -2]], [["承師父吉言，心寬自得安穩。", 2], ["多謝，你呢句話聽落好舒服。", 1], ["齋笑就有福報？咁邊個仲肯做善事。", -2]]], "huashi": [[["好想親眼睇下！有你帶路講解，肯定更明白當中神韻。", 2], ["修復壁畫唔容易，有機會真係想見識下。", 1], ["牆上面嘅舊畫啫，翻新完咪都係一堆顏料。", -2]], [["俾畫師咁樣讚，我覺得呢套招式真係冇白練。", 2], ["多謝誇獎，我以後會繼續琢磨。", 1], ["打架係講實力，有『畫意』唔會痛㗎喎。", -2]], [["能夠入到你畫紙，我榮幸至極。幾時得閒我幫你擺好個神態。", 2], ["呢個念頭幾有意思，期待睇到你呢幅新畫。", 1], ["畫飛天咪畫飛天，畫我做乜，咁奇怪。", -2]], [["咁我唔客氣，等住睇大畫師憑記憶畫出嚟嘅傑作！", 2], ["哈哈，記性咁好，真係佩服你。", 1], ["唔畫就唔畫啦，成日講啲唔切實際嘅說話。", -2]]], "butou": [[["放心，越太平越唔可以鬆懈，巡防一樣照足規矩！", 2], ["夜市熱鬧係好事，證明百姓過得安心。", 1], ["成日話太平，其實係你哋懶咗冇捉賊咋嘛。", -2]], [["捕頭講得啱，正氣先係壓陣嘅根本，受教！", 2], ["明白，做人同練武都要企得正。", 1], ["打贏敵人唔使講咁多正邪，快刀斬亂麻先實際。", -2]], [["寧慢勿錯，咁先對得住手上塊令牌同百姓。", 2], ["肯反省又肯改進，呢種心態好難得。", 1], ["查案咁慢，賊仔早走晒啦，驚咁多做乜。", -2]], [["多謝捕頭大人『明察秋毫』！睇嚟我冇入錯行。", 2], ["哈哈，多謝捕頭認可我係好人。", 1], ["乜你做捕頭單憑個樣判斷好人壞人？咁點破案。", -2]]], "taishanjianke": [[["切磋論劍、輸贏灑脫，呢種風範先算真正劍客！", 2], ["聽落幾有意思，有機會都想睇下熱鬧。", 1], ["為咗一餐酒比劍，咁咪好兒戲？", -2]], [["一針見血！請師父指點，點樣平衡出劍嘅速度同準繩？", 2], ["嗯，快與準缺一不可。", 1], ["邊個得閒理莽夫定書生，贏到就係好劍。", -2]], [["師恩如山，呢份傳承師父一定睇到。弟子必不負所託。", 2], ["師父對你意義重大，記得佢嘅教誨就夠。", 1], ["落雪企成晚會凍病㗎，人死不能復生啦。", -2]], [["劍隨心動，能被師父睇出變化，說明弟子又進咗一步。", 2], ["哈哈，原來我笑起嚟會影響劍氣。", 1], ["你講呢啲算乜觀察，硬係要講到咩都同劍有關。", -2]]]};
var MXS3_MAIL_REPLIES = {"daily": [[["收到你隻信鴿，知道你平安我就安心。你都記得準時食飯唞下。", 2], ["多謝你寫信講近況，得閒返茶館再聚。", 1], ["呢啲雞毛蒜皮事都寄隻鴿過嚟，唔嫌麻煩咩。", -1]], [["天氣成日轉，你喺外面千祈唔好硬撐，返嚟記得飲返杯熱茶。", 2], ["收到，多謝提醒，你都多保重。", 1], ["我都咁大個人，唔使你封封信都提住。", -1]], [["聽你講完我都好似去咗現場一樣！下次有呢啲奇聞記得留起等我返嚟再傾。", 2], ["收到，睇嚟你呢排幾豐富喎。", 1], ["聽落好悶，下次有要緊事再傳書啦。", -1]]], "invite": [[["一定到！我好期待同你一齊去，記得留定個位俾我！", 2], ["收到，得閒我會過去搵你。", 1], ["我咁忙，邊有時間陪你周圍行。", -1]], [["正合我意！準時到場，唔好手下留情！", 2], ["收到，到時見。", 1], ["唔想去啦，你自己一個人搞掂咪得。", -1]], [["你開口點會唔去！記住唔好偷步開動，等埋我嚟！", 2], ["好呀，如果趕得切我就過嚟。", 1], ["下回先啦，淨係坐喺度飲茶好浪費時間。", -1]]], "festival": [[["中秋快樂！就算隔住千里，擡頭見到嘅都係同一輪明月，願你歲歲平安。", 2], ["收到你祝福，祝你中秋快樂。", 1], ["仲有心情寫信過節，我忙到連月餅都冇時間食。", -1]], [["冬至安康！千祈唔好淨係忙住趕路，記住食碗暖湯圓先好返去歇。", 2], ["多謝，冬至快樂，你都添多件衫。", 1], ["年年冬至都講呢句，有冇啲新意。", -1]], [["新歲大吉！多謝過去一年有你同行，願你今年平安順遂、所願皆得！", 2], ["新年快樂，祝你萬事如意。", 1], ["又大一歲有咩好恭喜，睇下封信就算啦。", -1]]]};
mxSDoChat = function (id, topicIdx) {
  var topic = MXS_TOPICS[topicIdx];
  var reps = (MXS3_CHAT_REPLIES[id] || [])[topicIdx];
  if (!reps) return mxS2OrigDoChat(id, topicIdx);
  var order = reps.map(function (r, i) { return i; });
  // 每日固定打亂次序，唔好第一個永遠係啱性格
  var seed = 0, key = id + topicIdx + todayStr();
  for (var i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) % 997;
  order.sort(function (a, b) { return ((seed + a * 7) % 5) - ((seed + b * 7) % 5); });
  var opts = order.map(function (i) {
    return { label: "「" + reps[i][0] + "」",
      fn: function () { mxS3ChatReply(id, topicIdx, reps[i][1]); } };
  });
  mxSDialogue(id, "「" + MXS_LINES[id].chat[topicIdx] + "」", opts, topic.expr);
  return true;
};
function mxS3ChatReply(id, topicIdx, delta) {
  var m = mxS(), used = m.daily.chat[id] || 0, gain = 0;
  if (used < 3) {
    m.daily.chat[id] = used + 1;
    gain = mxSAddFavor(id, delta, "閒聊・" + MXS_TOPICS[topicIdx].name);
  } else if (delta < 0) gain = mxSAddFavor(id, delta, "閒聊踩雷");
  else m.lastTalk[id] = todayStr();
  sfx("click"); persist();
  if (panelOpen) renderPanel();
  var kind = delta >= 2 ? "good" : delta < 0 ? "bad" : "ok";
  mxSDialogue(id, MXS2_REPLY_LINES[kind] + "\n\n好感 " + (gain > 0 ? "+" : "") + gain +
    "（" + mx16Comp(id).favor + "/100）" +
    (used >= 3 && delta > 0 ? "（今日閒聊好感已滿）" : ""),
    [{ label: "再傾其他話題", fn: function () { mxSChatMenu(id); } },
     { label: "送禮", fn: function () { mxS2GiftMenu(id); } },
     { label: "邀請同遊", fn: function () { mxSInviteMenu(id); } },
     { label: "講完啦", ghost: true, fn: closeDialogue }],
    kind === "good" ? "大笑" : kind === "bad" ? "落淚" : "微笑");
}
var mxS3OrigMailOpen = mxSMailOpen;
mxSMailOpen = function (mailId) {
  var m = mxS();
  var mail = m.mail.filter(function (x) { return x.id === mailId; })[0];
  if (!mail || mail.replied || !MXS3_MAIL_REPLIES[mail.kind]) return mxS3OrigMailOpen(mailId);
  mail.read = true;
  var def = companionDef(mail.from);
  persist();
  var groups = MXS3_MAIL_REPLIES[mail.kind];
  var h = 0; for (var i = 0; i < mail.id.length; i++) h = (h * 31 + mail.id.charCodeAt(i)) % 997;
  var reps = groups[h % groups.length];
  var opts = reps.map(function (r) {
    return { label: "回覆：「" + r[0] + "」",
      fn: function () { mxSMailReply(mail, r[1], r[0]); } };
  });
  if (mail.kind === "invite")
    opts.push({ label: "應邀同遊", fn: function () { mxSInviteMenu(mail.from); } });
  opts.push({ label: "閒聊", fn: function () { mxSChatMenu(mail.from); } });
  opts.push({ label: "收起封信", ghost: true, fn: function () {
    closeDialogue(); setPanel(true, "social"); } });
  mxSDialogue(mail.from, "\n\n" + def.name + "：「" + mail.text + "」", opts, "微笑");
};

// ===== social-8（fx3-56）：其他 AI 實測清單修正（P0/P1/P2）=====
// 1. 和好事件：只喺曾觸怒先觸發，每日一次，獎勵只首次
var mxS4OrigAddFavor = mxSAddFavor;
mxSAddFavor = function (id, n, why) {
  var gain = mxS4OrigAddFavor(id, n, why);
  var m = mxS();
  if (!m.upset) m.upset = {};
  if (n < 0) m.upset[id] = true;
  if (mx16Comp(id).favor >= 20) m.upset[id] = false;
  return gain;
};
var mxS4OrigChatMenu = mxSChatMenu;
mxSChatMenu = function (id) {
  var m = mxS();
  var canRepair = m.upset && m.upset[id] && mx16Comp(id).favor < 20 &&
    MXS2_REPAIR[id] && !(m.daily.repair && m.daily.repair[id]);
  if (canRepair) {
    var def = companionDef(id);
    mxSDialogue(id, def.name + "好似仲嬲緊你（好感 " + mx16Comp(id).favor +
      "/100）。要唔要試下和好？",
      [{ label: "和好事件", fn: function () { mxS2RepairMenu(id); } },
       { label: "照常傾偈", fn: function () { mxS2OrigChatMenu2(id); } },
       { label: "講完啦", ghost: true, fn: closeDialogue }], "落淚");
    return;
  }
  mxS2OrigChatMenu2(id);
};
var mxS4OrigRepairChoice = mxS2RepairChoice;
mxS2RepairChoice = function (id, ch) {
  var m = mxS();
  if (!m.daily.repair) m.daily.repair = {};
  if (m.daily.repair[id]) { showToast("今日已經和好過，聽日再嚟。", 3000); return; }
  m.daily.repair[id] = true;
  if (!m.repairRewarded) m.repairRewarded = {};
  var ch2 = { label: ch.label, favor: ch.favor, reply: ch.reply,
    reward: m.repairRewarded[id] ? null : ch.reward };
  if (ch.reward) m.repairRewarded[id] = true;
  mxS4OrigRepairChoice(id, ch2);
  if (ch.favor > 0 && m.upset) m.upset[id] = false;
  persist();
};
// 2. 主動飛鴿每位每日一次
var mxS4OrigDoSendMail = mxSDoSendMail;
mxSDoSendMail = function (id, kind) {
  var m = mxS();
  if (!m.daily.sendMail) m.daily.sendMail = {};
  if (m.daily.sendMail[id]) {
    showToast("今日已經寄過信俾" + companionDef(id).name + "，聽日再傳書。", 3400);
    return false;
  }
  m.daily.sendMail[id] = true;
  return mxS4OrigDoSendMail(id, kind);
};
// 3. 飛鴿專屬信件池（fx3-48 十五封按角色分返，唔再串台）
var MXS_MAIL_BY_CHAR = {
  atie: { daily: ["今日喺河邊釣咗條成手臂長嘅大魚，差啲甩鉤。可惜你唔喺度，唔係肯定分你一半。記住得閒返嚟開餐！"] },
  qingyi: { daily: ["茶館窗外隻桂花開咗，香氣飄到我桌前。寫封信問下你近排順唔順利，唔好淨係顧住趕路，間中都要唞下。"],
    festival: ["炮竹一響，又係新一年。過去一年辛苦你喇，願你新歲唔止有江湖風雨，仲有安穩嘅歸處。"] },
  suwen: { daily: ["呢兩日轉季，好多人傷風。我幫你留咗一包潤肺花茶喺茶館，經過記住嚟拎，唔好成日忘記飲水。"] },
  butou: { daily: ["今日捉咗個喺街市扒銀包嘅滑頭賊，佢仲話識你個名添！查清楚原來亂噏，放心。得閒返嚟飲杯茶，有單舊案想同你傾。"] },
  taishanjianke: { daily: ["今早落霜，我喺崖邊練咗百式泰山劍。比昨日順咗半分。你呢？唔好因為江湖太平就荒廢功課。"] },
  xiaoyan: { invite: ["喂！聽日市集有雜耍同放風箏呀，我已經留好兩隻靚紙鳶！快啲嚟，遲到罰你請食糖葫蘆！"],
    festival: ["新年快樂呀！我幫你折咗隻幸運紙鶴夾喺信入面，記得放喺身邊，今年包你唔會走漏眼！"] },
  huashi: { invite: ["黃昏山崖嘅雲彩肯定會變紫紅色，難得一見。可唔可以抽個時辰陪我去寫生？冇你喺側邊，呢幅畫總似少咗點神韻。"],
    festival: ["大漠月圓大如銀盤，我喺沙丘上面趕緊畫一幅寄返去畀你。到時記住同我講，邊度嘅月色最靚。"] },
  changqiang: { invite: ["明日換防，下晝得兩個時辰空檔。如果你唔忙，過嚟校場同我過幾招槍法，比一個人對住草靶有用得多。"] },
  wuying: { invite: ["子時。茶館後巷老地方。有樣暗器收勢問題，你上次未睇清。唔嚟隨你。"] },
  tiequan: { invite: ["阿嫂今日燉咗老火湯，仲整咗你鍾意嗰味小菜！黃昏早啲返嚟茶館，遲咗俾阿鐵嗰班掃光㗎！"],
    festival: ["冬至大過年，千祈唔好淨係咬乾糧呀！如果返唔到嚟，記得搵間熱店食碗湯圓，唔好凍親！"] },
  xuanseng: { festival: ["今晚明月照空院，師父煮咗清茶，唔知你身在何方。無論行到邊度，記得擡頭望下月色，阿彌陀佛。"] }
};
// 由全局池剔走專屬句，通用池只剩通用句
Object.keys(MXS_MAIL_BY_CHAR).forEach(function (cid) {
  Object.keys(MXS_MAIL_BY_CHAR[cid]).forEach(function (kind) {
    MXS_MAIL_BY_CHAR[cid][kind].forEach(function (line) {
      var i = MXS_MAIL_LINES[kind].indexOf(line);
      if (i >= 0) MXS_MAIL_LINES[kind].splice(i, 1);
    });
  });
});
function mxS4MailLine(id, kind) {
  var own = MXS_MAIL_BY_CHAR[id] && MXS_MAIL_BY_CHAR[id][kind];
  var pool = (own && own.length && Math.random() < 0.7) ? own
    : (MXS_MAIL_LINES[kind] || MXS_MAIL_LINES.daily);
  var recent = (char && mxS() ? mxS().mail.slice(0, 10).map(function (x) { return x.text; }) : []);
  var fresh = pool.filter(function (line) {
    return recent.every(function (t) { return t.indexOf(line) < 0; });
  });
  var use = fresh.length ? fresh : pool;
  return use[Math.floor(Math.random() * use.length)];
}
var mxS4OrigMailGen = mxSMailGen;
mxSMailGen = function (force) {
  var before = mxS().mail.length;
  var made = mxS4OrigMailGen(force);
  // 新生成嘅信改抽專屬池（原函數已入箱，逐封換文案）
  var m = mxS(), fresh = m.mail.slice(0, Math.max(0, m.mail.length - before));
  fresh.forEach(function (mail) { mail.text = mxS4MailLine(mail.from, mail.kind); });
  if (fresh.length) persist();
  return made;
};
// 主動寄信回信同樣用專屬池：攔截入箱後換文案
var mxS4OrigDoSendMail2 = mxSDoSendMail;
mxSDoSendMail = function (id, kind) {
  var ok = mxS4OrigDoSendMail2(id, kind);
  if (ok) {
    var m = mxS();
    if (m.mail[0] && m.mail[0].from === id)
      m.mail[0].text = "收到你封信啦。" + mxS4MailLine(id, kind);
    persist();
  }
  return ok;
};
// 4. 飛鴿回覆：節日按內容揀組、選項打亂、負好感文案同格式
var mxS4OrigMailOpen = mxSMailOpen;
mxSMailOpen = function (mailId) {
  var m = mxS();
  var mail = m.mail.filter(function (x) { return x.id === mailId; })[0];
  if (!mail || mail.replied || !MXS3_MAIL_REPLIES[mail.kind])
    return mxS4OrigMailOpen(mailId);
  mail.read = true;
  var def = companionDef(mail.from);
  persist();
  var groups = MXS3_MAIL_REPLIES[mail.kind], reps;
  if (mail.kind === "festival") {
    var t = mail.text;
    reps = /冬至|湯圓/.test(t) ? groups[1] :
      /新年|新歲|炮竹|紙鶴/.test(t) ? groups[2] : groups[0];
  } else {
    var h = 0; for (var i = 0; i < mail.id.length; i++)
      h = (h * 31 + mail.id.charCodeAt(i)) % 997;
    reps = groups[h % groups.length];
  }
  var order = reps.map(function (r, i) { return i; });
  var seed = 0, key = mail.id;
  for (var j = 0; j < key.length; j++) seed = (seed * 31 + key.charCodeAt(j)) % 997;
  order.sort(function (a, b) { return ((seed + a * 7) % 5) - ((seed + b * 7) % 5); });
  var opts = order.map(function (i) {
    return { label: "回覆：「" + reps[i][0] + "」",
      fn: function () { mxSMailReply(mail, reps[i][1], reps[i][0]); } };
  });
  if (mail.kind === "invite")
    opts.push({ label: "應邀同遊", fn: function () { mxSInviteMenu(mail.from); } });
  opts.push({ label: "閒聊", fn: function () { mxSChatMenu(mail.from); } });
  opts.push({ label: "收起封信", ghost: true, fn: function () {
    closeDialogue(); setPanel(true, "social"); } });
  mxSDialogue(mail.from, def.name + "：「" + mail.text + "」", opts, "微笑");
};
mxSMailReply = function (mail, favorGain, text) {
  if (mail.replied) return false;
  mail.replied = true; mail.read = true;
  var m = mxS();
  m.mailReplied++;
  var gain = mxSAddFavor(mail.from, favorGain, "飛鴿回覆");
  pushChat("[飛鴿] 回覆" + companionDef(mail.from).name + "：「" + text +
    "」好感 " + (gain > 0 ? "+" : "") + gain + "。");
  sfx("quest"); persist(); mxSCheckAch();
  var line = favorGain >= 2 ? "收到你回信啦。鴿子飛得快，我心跳得仲快。"
    : favorGain >= 1 ? "收到，多謝你回信。江湖見。"
    : "……收到。原來你咁忙，唔打擾你啦。";
  mxSDialogue(mail.from, line + "\n\n好感 " + (gain > 0 ? "+" : "") + gain +
    "（" + mx16Comp(mail.from).favor + "/100）",
    [{ label: "邀請同遊", fn: function () { mxSInviteMenu(mail.from); } },
     { label: "返收件箱", ghost: true, fn: function () {
       closeDialogue(); setPanel(true, "social"); } }],
    favorGain >= 2 ? "羞澀" : favorGain >= 1 ? "微笑" : "落淚");
  return true;
};
// 5. 同遊途中入茶館：確認結束同遊直接入
var mxS4OrigStartTea = mxSStartTea;
mxSStartTea = function () {
  if (mxSInst && mxSInst.kind === "tour") {
    var def = companionDef(mxSInst.compId);
    setPanel(false);
    openDialogue("江湖茶館", "而家同緊" + (def ? def.name : "友人") +
      "同遊，要唔要結束同遊直接入茶館？",
      [{ label: "結束同遊，入茶館", fn: function () {
          mxSEndInst(false); mxS4OrigStartTea(); } },
       { label: "取消，繼續同遊", ghost: true, fn: closeDialogue }]);
    return false;
  }
  return mxS4OrigStartTea();
};
// 6. 未招募口徑對齊（方案 A）：名錄頂部補說明
var mxS4OrigFriendsHtml = mxSFriendsHtml;
mxSFriendsHtml = function () {
  return mxS4OrigFriendsHtml().replace("未招募江湖人可以試遊一次。",
    "未招募江湖人可以試遊一次，亦可以去江湖茶館偶遇傾偈。");
};
// 8. 幫會未創幫加前往隊伍頁掣
var mxS4OrigGuildHtml = mxSGuildHtml;
mxSGuildHtml = function () {
  var html = mxS4OrigGuildHtml();
  if (!m7().guild)
    html = html.replace("之後有成員職位、幫會聊天、幫會活動、貢獻排行榜。</div>",
      "之後有成員職位、幫會聊天、幫會活動、貢獻排行榜。" +
      '<div class="mxSBtns"><button type="button" class="mxChip" ' +
      'data-mxs-goparty="1">去隊伍頁「幫會」創幫</button></div></div>');
  return html;
};
document.addEventListener("click", function (e) {
  var t = e.target.closest ? e.target.closest("[data-mxs-goparty]") : null;
  if (t) { sfx("click"); mxPartyTab = "guild"; setPanel(true, "party"); }
  var p = e.target.closest ? e.target.closest("[data-mxs-private]") : null;
  if (p) { mxSPrivateTarget = p.getAttribute("data-mxs-private"); sfx("click"); renderPanel(); }
});
// 私聊揀對象＋世界頻道友人回覆
var mxSPrivateTarget = null;
var mxS4OrigChatHtml = mxSChatHtml;
mxSChatHtml = function () {
  var html = mxS4OrigChatHtml();
  if (mxSChannel === "private") {
    var recruited = COMPANION_DEFS.filter(function (d) { return mxSRecruited(d.id); });
    var list = recruited.length ? recruited : COMPANION_DEFS;
    if (!mxSPrivateTarget) mxSPrivateTarget = list[0].id;
    var chips = '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">私聊對象：</div>' +
      '<div class="mxSBtns">' + list.map(function (d) {
        return '<button type="button" class="mxChip" data-mxs-private="' + d.id +
          '" aria-pressed="' + String(mxSPrivateTarget === d.id) + '">' +
          escapeHtml(d.name) + "</button>";
      }).join("") + "</div>";
    html = html.replace('<div class="mxSCard">', chips + '<div class="mxSCard">');
  }
  return html;
};
var mxS4OrigSendChat = mxSSendChat;
mxSSendChat = function (text, channel) {
  channel = channel || mxSChannel;
  if (channel === "private" && mxSPrivateTarget) {
    var def = companionDef(mxSPrivateTarget);
    pushChat("[私聊] " + char.name + " → " + def.name + "：" + text);
    mxS().chatSent++;
    persist(); mxSCheckAch();
    setTimeout(function () {
      if (!char) return;
      pushChat("[私聊] " + def.name + "：收到你訊息啦。得閒一齊去遊玩，唔好淨係打怪。");
      mxS().lastTalk[def.id] = todayStr();
      if (panelOpen && panelTab === "social") renderPanel();
    }, 600);
    if (panelOpen && panelTab === "social") renderPanel();
    return true;
  }
  var ok = mxS4OrigSendChat(text, channel);
  if (ok && channel === "world") {
    setTimeout(function () {
      if (!char) return;
      var recruited = COMPANION_DEFS.filter(function (d) { return mxSRecruited(d.id); });
      var pool = recruited.length ? recruited : COMPANION_DEFS;
      var d = pool[Math.floor(Math.random() * pool.length)];
      var wr = ["講得好，茶館見！唔打怪嗰種。", "收到！得閒一齊去遊玩。",
        "哈哈，江湖就係要咁熱鬧。", "保重，路上小心，有事叫我。",
        "好景記得影張相，返嚟俾我睇。"];
      pushChat("[江湖] " + d.name + "：" + wr[Math.floor(Math.random() * wr.length)]);
      if (panelOpen && panelTab === "social") renderPanel();
    }, 1400);
  }
  return ok;
};

// ---- social-9 fx3-59：放風箏/猜燈謎新活動 + 茶館群像5則 + 節日聚首3則 ----
var MXS9_KITE = {"atie": "嘩！隻大鷹飛高過茶館個屋頂喇！睇我再放多半卷線！", "qingyi": "線喺手度，風喺天度……原來放得太高，反而唔捨得收返。", "changqiang": "順風借力，拉線如控槍，唔使死力先穩。", "tiequan": "哈哈，扯到隻手都酸，好似拖緊個唔肯行嘅百厭仔！", "xiaoyan": "哇哇哇！我隻蝴蝶風箏飛贏你嗰隻啦！唔准扯我條線！", "wuying": "……風向轉東北。收線三尺，否則纏樹。", "suwen": "吹下秋風鬆下肩頸，幾好，記得唔好跑太急。", "xuanseng": "風箏乘風而起，亦因線而定，與人心無異。", "huashi": "呢抹晴空配紙鳶，簡直係活嘅水墨畫！", "butou": "喺半空望落去，成個開封城嘅巷口都一清二楚。", "taishanjianke": "紙鳶借勢而已，但求穩唔求花巧，尚有可取之處。"};
var MXS9_RIDDLE = {"atie": "繞咁大個彎做乜？直接講答案咪快囉——哎，唔准笑我估錯！", "qingyi": "呢句謎面藏咗雙關，我好似估到少少……你又點睇？", "changqiang": "『有頭無尾，直來直往』……唔係槍頭係乜？", "tiequan": "哈哈，猜中嗰條係『鍋蓋』！阿嫂成日掂廚房點會輸！", "xiaoyan": "唔准偷睇後面呀！呢條我一定自己估中！", "wuying": "……謎底係『影子』。太淺。", "suwen": "原來係一味藥材名，設計燈謎嘅人好用心。", "xuanseng": "謎即是執，破謎即見真，呢盞燈有趣。", "huashi": "燈影搖曳，呢啲字句比畫更令人回味。", "butou": "推敲燈謎同查案一樣，線索永遠喺最唔起眼嗰句。", "taishanjianke": "字面雕蟲小技，但求心機縝密，算你答得快。"};
var MXS9_GROUPS = [{"title": "河魚定藥草？（阿鐵 × 素問）", "scene": "阿鐵拎住條鮮跳河魚衝入茶館叫掌櫃清蒸，隔籬檯嘅素問即刻蹙眉掩鼻：「魚腥味好影響我聞啲藥香……」兩人互相望住，氣氛有啲尷尬。", "opts": [{"label": "建議坐去茶館後院，阿鐵坐上風位食魚、素問坐屋簷下晾藥。", "deltas": {"atie": 2, "suwen": 2}}, {"label": "笑住幫阿鐵搶過條魚話：「今日我請食清淡豆腐，河魚留返聽日河邊烤。」", "deltas": {"atie": -1, "suwen": 3}}, {"label": "拍檯大笑：「素問你太嬌氣，阿鐵快啲叫掌櫃多落啲薑！」", "deltas": {"atie": 3, "suwen": -2}}]}, {"title": "槍與劍嘅嘴上比試（長槍趙 × 泰山劍客）", "scene": "長槍趙同泰山劍客坐埋一檯飲茶，講起「一寸長一寸強」定「劍走偏鋒快」，兩個人眼神越來越銳利，茶杯都幾乎震起來。", "opts": [{"label": "笑住話：「唔如點到為止，用筷子當兵器較量三招？」", "deltas": {"changqiang": 2, "taishanjianke": 2}}, {"label": "企喺長槍趙嗰邊：「關口實戰，長槍守陣的確穩啲。」", "deltas": {"changqiang": 3, "taishanjianke": -2}}, {"label": "話：「兩位咁嘈，唔如靜靜飲茶啦。」", "deltas": {"changqiang": -1, "taishanjianke": -1}}]}, {"title": "畫稿上嘅箭窿（小燕 × 莫高畫師）", "scene": "小燕喺後院試新箭，唔小心一支流箭擦過莫高畫師啱啱晾開嘅山水畫邊緣。小燕嚇到面青，畫師呆咗望住嗰道缺口。", "opts": [{"label": "體貼打圓場：「呢道缺口啱啱好補隻飛燕，叫《秋山驚燕》！」", "deltas": {"xiaoyan": 3, "huashi": 3}}, {"label": "幫小燕認錯，陪佢去搵新紙同玉屑補畫。", "deltas": {"xiaoyan": 2, "huashi": 1}}, {"label": "笑小燕：「射到畫紙度，仲點算弓手呀！」", "deltas": {"xiaoyan": -2, "huashi": 1}}]}, {"title": "銀兩試探（開封捕頭 × 青衣 × 玄僧）", "scene": "茶館角落有個豪客丟低一大錠銀子話要包場兼請三位飲酒，青衣眼神微冷，玄僧合十唔語，開封捕頭已經準備起身問話。", "opts": [{"label": "沉穩幫佢哋擋低：「三位只飲清茶，呢錠銀請閣下收返。」", "deltas": {"butou": 3, "qingyi": 2, "xuanseng": 2}}, {"label": "笑住接過：「我幫你問清楚係咪正當來歷先再講。」", "deltas": {"butou": 1, "qingyi": -1, "xuanseng": -1}}, {"label": "叫大家唔使客氣，照收當加餸。", "deltas": {"butou": -3, "qingyi": -2, "xuanseng": -3}}]}, {"title": "暗角茶香與母性叮囑（鐵拳嫂 × 無影）", "scene": "無影照舊縮喺茶館最暗嘅角落淨飲白開水，鐵拳嫂睇唔過眼，捧住一大碗熱湯行埋去：「後生仔面青口唇白，飲碗湯先！」無影成個人僵咗一秒。", "opts": [{"label": "平靜幫口：「湯係熱嘅，師父唞一陣再行。」", "deltas": {"tiequan": 2, "wuying": 2}}, {"label": "同鐵拳嫂打趣：「阿嫂你連無影大師都敢管，佢驚你多過驚敵人！」", "deltas": {"tiequan": 3, "wuying": -1}}, {"label": "話：「阿嫂由佢啦，暗器手唔鍾意有人煩佢。」", "deltas": {"tiequan": -2, "wuying": 1}}]}];
var MXS9_FESTS = [{"name": "中秋", "title": "茶館賞月宴", "scene": "八月十五，茶館掛滿紙燈籠，桂花飄香。眾人難得放低兵器聚首，望住圓月舉杯（有茶有酒，素食清齋另備）。", "lines": {"atie": "人圓月圓，願我哋結義情長，歲歲都咁爽快！", "qingyi": "但願今夜清輝長留，你我心事皆有歸處。", "changqiang": "守關多年，願今年中秋城內城外都平安。", "tiequan": "多食件月餅呀，瘦咗我會心痛㗎！", "xiaoyan": "中秋快樂！睇下邊個嘅燈籠最搶眼！", "wuying": "……月光太亮，今日唔出任務。祝你平安。", "suwen": "入秋涼意重，賞完月記得添衣，身體最緊要。", "xuanseng": "月有陰晴圓缺，願你心燈長明，阿彌陀佛。", "huashi": "今晚銀漢無聲，願你往後所見皆是好風景。", "butou": "願天下太平，少幾宗案，多幾晚似今晚咁安穩。", "taishanjianke": "月下飲茶，難得清靜。望你劍心不染塵。"}}, {"name": "冬至", "title": "茶館團圓湯圓", "scene": "冬至寒風凜凜，茶館熱氣騰騰，大鍋滾住桂花湯圓，大夥圍埋一爐暖手。", "lines": {"atie": "大過年！食多兩碗湯圓，出年力氣仲大！", "qingyi": "寒夜有熱湯，有你陪住，冬日都唔覺冷。", "changqiang": "關外落雪，能返嚟食碗暖湯圓，已係大幸。", "tiequan": "快啲趁熱食！唔夠爐度仲有兩鍋！", "xiaoyan": "嘩，我嗰粒包咗花生餡！祝你甜甜密密呀！", "wuying": "……暖身。留一碗，夠了。", "suwen": "冬至進補啱時候，飲埋啖薑汁湯先好返去。", "xuanseng": "一碗清甜湯圓，暖身亦暖心，冬至吉祥。", "huashi": "雪白湯圓似初雪，願你來歲順遂安康。", "butou": "兄弟圍爐，最難得嘅係安心。冬至快樂！", "taishanjianke": "寒冬正是練志之時。來年再看你進境。"}}, {"name": "新年", "title": "茶館迎春聚首", "scene": "年初一，鞭炮聲仲喺街尾響，茶館門楣貼好新春揮春，眾人齊集拜年。", "lines": {"atie": "新年快樂！願你刀鋒所向無敵，橫財就手！", "qingyi": "新歲初啟，願你歲歲常歡愉，萬事皆如願。", "changqiang": "開春大吉，步步為營，萬事穩妥！", "tiequan": "乖！新一年要健健康康，有咩難處記住返嚟搵阿嫂！", "xiaoyan": "恭喜發財！今年我一定射得比舊年仲準！", "wuying": "……新歲平安。出門小心。", "suwen": "願你來年無病無痛，平安喜樂。", "xuanseng": "一元復始，願你煩惱盡去，自在安然。", "huashi": "春風一吹，萬象更新，願你嘅日子如畫繽紛。", "butou": "新春大吉，願江湖正氣長存，好人有好報！", "taishanjianke": "新歲當有新境界，望你唔好原地踏步。"}}];
(function () {
  MXS_ACTS.push({ id: "kite", name: "放風箏", icon: "sun", dx: -260, dy: -120, expr: "大笑" });
  MXS_ACTS.push({ id: "riddle", name: "猜燈謎", icon: "manual", dx: 260, dy: -60, expr: "驚訝" });
  Object.keys(MXS9_KITE).forEach(function (id) {
    if (MXS_LINES[id]) { MXS_LINES[id].kite = MXS9_KITE[id]; MXS_LINES[id].riddle = MXS9_RIDDLE[id]; }
  });
})();
function mxS9DaySeed() {
  var t = todayStr(), h = 0;
  for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 9973;
  return h;
}
function mxS9GroupMenu() {
  var m = mxS();
  if (m.daily.groupTea) {
    openDialogue("江湖茶館", "今日茶館已經熱鬧過一輪啦，聽日再嚟睇吓有咩新鮮事。",
      [{ label: "返茶館活動", fn: function () { mxSTeaMenu(); } },
       { label: "繼續坐吓", ghost: true, fn: closeDialogue }]);
    return;
  }
  var g = MXS9_GROUPS[mxS9DaySeed() % MXS9_GROUPS.length];
  openDialogue("茶館群像 · " + g.title, g.scene,
    g.opts.map(function (o) {
      return { label: o.label, fn: function () {
        m.daily.groupTea = true;
        var notes = [];
        Object.keys(o.deltas).forEach(function (id) {
          var gain = mxSAddFavor(id, o.deltas[id], "茶館群像");
          var def = companionDef(id);
          notes.push((def ? def.name : id) + " 好感 " + (gain >= 0 ? "+" : "") + gain);
        });
        mxSAlbumAdd(Object.keys(o.deltas)[0], "江湖茶館", "茶館群像「" + g.title + "」：" + o.label, "微笑");
        persist(); mxSHudRender();
        openDialogue("茶館群像 · " + g.title,
          "眾人笑住散開，茶香照舊。\n\n" + notes.join("、"),
          [{ label: "返茶館活動", fn: function () { mxSTeaMenu(); } },
           { label: "繼續坐吓", ghost: true, fn: closeDialogue }]);
      } };
    }).concat([{ label: "唔摻和，靜靜飲茶", ghost: true, fn: function () { mxSTeaMenu(); } }]));
}
function mxS9FestMenu() {
  var m = mxS(), mo = new Date().getMonth() + 1;
  var idx = (mo === 9 || mo === 10) ? 0 : (mo === 12) ? 1 : (mo <= 2) ? 2 : (mxS9DaySeed() % 3);
  var f = MXS9_FESTS[idx];
  var done = !!m.daily.festTea;
  var lines = Object.keys(f.lines).map(function (id) {
    var def = companionDef(id);
    return (def ? def.name : id) + "：「" + f.lines[id] + "」";
  }).join("\n");
  openDialogue(f.name + " · " + f.title,
    f.scene + "\n\n" + lines + (done ? "\n\n（今日已經聚首過，好感聽日再計。）" : ""),
    [{ label: done ? "返茶館活動" : "同眾人舉杯（全員好感 +1）", fn: function () {
        if (!done) {
          m.daily.festTea = true;
          Object.keys(f.lines).forEach(function (id) { mxSAddFavor(id, 1, "節日聚首"); });
          mxSAlbumAdd("atie", "江湖茶館", f.name + "茶館聚首「" + f.title + "」，眾人逐位送上祝福。", "大笑");
          persist(); mxSHudRender();
        }
        mxSTeaMenu();
      } },
     { label: "繼續坐吓", ghost: true, fn: closeDialogue }]);
}
var mxS9OrigTeaMenu = mxSTeaMenu;
mxSTeaMenu = function () {
  openDialogue("江湖茶館",
    "茶香、書聲、棋聲。江湖朋友聚集喺度，唔打唔殺，慢慢玩。想傾偈就行到佢身邊，撳「交談」。",
    [{ label: "行去搵江湖友人傾偈", ghost: true, fn: closeDialogue },
     { label: "茶館群像（每日一則）", fn: function () { mxS9GroupMenu(); } },
     { label: "節日聚首（中秋／冬至／新年）", fn: function () { mxS9FestMenu(); } },
     { label: "聽書（說書先生講古）", fn: function () { mxSTeaStory(); } },
     { label: "棋局小遊戲（同棋客對弈）", fn: function () { mxSTeaChess(); } },
     { label: "留言板（睇／留字）", fn: function () { mxSBoardMenu(); } },
     { label: "結束返原地", ghost: true, fn: function () { mxSEndInst(true); } },
     { label: "繼續坐吓", ghost: true, fn: closeDialogue }]);
};

// ---- fx3-74 地圖+怪物材質全套整合（懶載入，失敗 fallback 程式繪製）----
var MX74_SPRITES = {};
function mx74Img(src) {
  var im = MX74_SPRITES[src];
  if (!im) { im = new Image(); im.src = src + "?v=2026.12.17-a2"; MX74_SPRITES[src] = im; }
  return im.complete && im.naturalWidth ? im : null;
}
function mx74DrawMob(ctx, m, time) {
  if (!m || !m.type) return false;
  // fx3-113：江湖人 type=hero/jianghu 冇 mob 圖（行程式繪製/行走圖），唔好請求 mob-hero-*.webp 404
  if (m.type === "hero" || m.type === "jianghu" || m.hero) return false;
  var dir = m.facing === "left" ? "left" : m.facing === "right" ? "right"
    : m.facing === "up" ? "back" : "front";
  var frame = m.moving ? (Math.floor(time * 6 + (m.id || 0)) % 2 ? "walk1" : "walk2") : "idle";
  var im = mx74Img("assets/mob/mob-" + m.type + "-" + dir + "-" + frame + ".webp")
    || mx74Img("assets/mob/mob-" + m.type + "-" + dir + "-idle.webp")
    || mx74Img("assets/mob/mob-" + m.type + "-front-idle.webp");
  if (!im) return false;
  var boss = im.naturalWidth > 300;
  var h = boss ? 190 : (m.big || m.type === "big" ? 150 : 118);
  var w = h * im.naturalWidth / im.naturalHeight;
  var foot = boss ? 368 / 384 : 240 / 256;
  ctx.save();
  ctx.fillStyle = "rgba(50,60,30,0.3)";
  ctx.beginPath(); ctx.ellipse(m.x, m.y + 4, w * 0.32, w * 0.1, 0, 0, Math.PI * 2); ctx.fill();
  if (m.flash > 0) ctx.globalAlpha = 0.65;
  ctx.drawImage(im, m.x - w / 2, m.y - h * foot, w, h);
  ctx.restore();
  var topY = m.y - h * (boss ? 0.74 : 0.72) - 6 - ((m.id || 0) % 2) * 13;
  if (typeof drawNameTag === "function")
    topY = drawNameTag(ctx, m.x, topY, m.name + " Lv." + m.lv,
      m.boss ? "#ffe9a8" : "#eaf5d8", m.isTarget || m.boss) || topY;
  if (m.stun > 0 && typeof drawStunIcon === "function") drawStunIcon(ctx, m.x, topY - 24, time);
  if (m.hp < m.maxHp || m.isTarget) {
    var bw = boss ? 92 : 60;
    ctx.fillStyle = "rgba(43,33,24,0.72)";
    rr(ctx, m.x - bw / 2, topY + 3, bw, 9, 4.5); ctx.fill();
    ctx.fillStyle = m.isTarget ? "#ff7a6b" : "#e5484d";
    if (m.hp > 0) { rr(ctx, m.x - bw / 2 + 1.5, topY + 4.5, (bw - 3) * Math.max(0, m.hp / m.maxHp), 6, 3); ctx.fill(); }
  }
  if (m.isTarget) {
    ctx.strokeStyle = "rgba(242,209,107,0.95)"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y + 3, w * 0.42, w * 0.14, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  return true;
}
var mx74OrigDrawMonster = drawMonster;
drawMonster = function (ctx, m, time) {
  if (!mx74DrawMob(ctx, m, time)) mx74OrigDrawMonster(ctx, m, time);
};
if (typeof drawFieldMonster === "function") {
  var mx74OrigField = drawFieldMonster;
  drawFieldMonster = function (ctx, m, time) {
    if (!mx74DrawMob(ctx, m, time)) mx74OrigField(ctx, m, time);
  };
}
var MX74_MAPZONES = ["city","wild","yumen","mingsha","taer","huaqing","huanghe","qinling",
  "longmen","mogao","shaolin","kaifeng","taishan","baima","nandaihe"];
var MX74_TEX_DONE = {};
function mx74GroundTex(ctx, zone, camX, camY, vw, vh) {
  // fx3-77 效能：紋理一次過合成入預渲染地面畫布，之後每幀零成本
  if (!zone || MX74_MAPZONES.indexOf(zone) < 0) return;
  var cv = (typeof LZ_GROUND !== "undefined" && LZ_GROUND[zone]) ||
           (typeof B2_GROUND !== "undefined" && B2_GROUND[zone]);
  if (!cv || MX74_TEX_DONE[zone] === cv) return;
  var g = mx74Img("assets/map/map-" + zone + "-ground.webp");
  if (!g) return;
  try {
    var c2 = cv.getContext("2d");
    c2.save(); c2.globalAlpha = 0.38;
    var pat = c2.createPattern(g, "repeat");
    if (pat) { c2.fillStyle = pat; c2.fillRect(0, 0, cv.width, cv.height); }
    c2.restore();
    MX74_TEX_DONE[zone] = cv;
  } catch (e) {}
}
if (typeof lzDrawGround === "function") {
  var mx74OrigLz = lzDrawGround;
  lzDrawGround = function (ctx, zone, camX, camY, vw, vh) {
    var r = mx74OrigLz(ctx, zone, camX, camY, vw, vh);
    if (r) mx74GroundTex(ctx, zone, camX, camY, vw, vh);
    return r;
  };
}
if (typeof b2DrawGround === "function") {
  var mx74OrigB2 = b2DrawGround;
  b2DrawGround = function (g, zone, camX, camY, vw, vh) {
    var r = mx74OrigB2(g, zone, camX, camY, vw, vh);
    mx74GroundTex(g, zone, camX, camY, vw, vh);
    return r;
  };
}
var mx74OrigGround = drawFieldGround;
drawFieldGround = function (ctx, camX, camY, vw, vh, time, def) {
  mx74OrigGround(ctx, camX, camY, vw, vh, time, def);
  mx74GroundTex(ctx, def && def._zone, camX, camY, vw, vh);
};

// fx3-76 入區預載當區怪物 front-idle
if (typeof onArriveZone === "function") {
  var mx76OrigArrive = onArriveZone;
  onArriveZone = function (z) {
    mx76OrigArrive(z);
    try {
      var seen = {};
      (typeof monsters !== "undefined" ? monsters : []).forEach(function (m) {
        if (m && m.type && m.type !== "hero" && m.type !== "jianghu" && !seen[m.type]) {
          seen[m.type] = 1;
          mx74Img("assets/mob/mob-" + m.type + "-front-idle.webp");
        }
      });
      if (z) mx74Img("assets/map/map-" + z + "-ground.webp");
    } catch (e) {}
  };
}

// fx3-78 效能：地面畫布按區懶渲染+釋放、精靈快取上限
function mx78ReleaseGrounds(keep) {
  [typeof LZ_GROUND !== "undefined" ? LZ_GROUND : null,
   typeof B2_GROUND !== "undefined" ? B2_GROUND : null].forEach(function (store) {
    if (!store) return;
    Object.keys(store).forEach(function (z) {
      if (keep.indexOf(z) >= 0) return;
      try { store[z].width = 0; store[z].height = 0; } catch (e) {}
      delete store[z];
      if (MX74_TEX_DONE[z]) delete MX74_TEX_DONE[z];
    });
  });
}
var mx78PrevZone = null;
var mx78OrigArrive = onArriveZone;
onArriveZone = function (z) {
  mx78OrigArrive(z);
  // 首次入區先建地面畫布
  try {
    if ((z === "city" || z === "wild") && typeof lzPrerender === "function" &&
        typeof LZ_GROUND !== "undefined" && !LZ_GROUND[z] &&
        typeof LZ_READY !== "undefined" && LZ_READY) lzPrerender(z);
    if (typeof b2Prerender === "function" && typeof B2_GROUND !== "undefined" &&
        !B2_GROUND[z] && typeof B2_READY !== "undefined" && B2_READY &&
        typeof B2_ZONES !== "undefined" && B2_ZONES[z]) b2Prerender(z);
  } catch (e) {}
  mx78ReleaseGrounds([z, mx78PrevZone].filter(Boolean));
  mx78PrevZone = z;
};
// 開機後釋放預建嘅非當前區畫布（等首幀定咗 zone）
setTimeout(function () {
  try { mx78ReleaseGrounds([typeof zone !== "undefined" ? zone : "city"]); } catch (e) {}
}, 4000);
// 精靈快取上限
var mx78OrigImg = mx74Img;
mx74Img = function (src) {
  if (Object.keys(MX74_SPRITES).length > 180) {
    var keepTypes = {};
    try { (typeof monsters !== "undefined" ? monsters : []).forEach(function (m) {
      if (m && m.type) keepTypes[m.type] = 1; }); } catch (e) {}
    Object.keys(MX74_SPRITES).forEach(function (k) {
      var mm = k.match(/mob-(.+)-(front|back|left|right)-/);
      if (!mm || !keepTypes[mm[1]]) delete MX74_SPRITES[k];
    });
  }
  return mx78OrigImg(src);
};

// fx3-80 蘭州郊景物擺位試點（純裝飾，唔改碰撞/佈局）；
// fx3-83 第一批推廣：玉門關／鳴沙山／塔爾寺／華清池（路線順序 2–5，
// 避水面／主路／出生點／NPC／傳送口／現有景物，純裝飾同試點標準）；
// fx3-85 第二批推廣：黃河渡口／秦陵／龍門／莫高窟（避現有景物佔地／
// 石板路／水面／出生點／mx17 分區；渡船、石橋、九層樓同現有地標重複，跳過）；
// fx3-86 第三批推廣：少林山道／開封／泰山（footprint 核對同上；少林溪橋、
// 開封汴橋同城門、泰山南天門同石階同現有地標重複／誤導可行，跳過）
// fx3-87 最後一批推廣：白馬寺／南戴河／蘭州城（footprint 核對同上；
// 白馬大殿同山門、南戴河棧橋同漁船、蘭州城城門同店鋪同現有地標重複，跳過）
var MX83_ZONE_PROPS = {
  wild: [
    ["hut", 360, 1590, 270], ["poplar", 940, 1420, 300], ["poplar", 2620, 620, 300],
    ["poplar", 2980, 1680, 300], ["signpost", 1420, 980, 110],
    ["rocks", 980, 1760, 120], ["rocks", 2380, 1420, 120],
    ["grass", 620, 1180, 110], ["grass", 1380, 1620, 110], ["grass", 2760, 1080, 110]
  ],
  yumen: [
    ["gate", 1750, 1500, 320], ["inn", 1200, 1700, 320],
    ["watchtower", 2380, 1480, 330], ["poplar", 1180, 290, 300],
    ["poplar", 300, 1400, 300], ["rocks", 2150, 1050, 130],
    ["rocks", 800, 1550, 130], ["grass", 1550, 1080, 120],
    ["grass", 2150, 1820, 120]
  ],
  mingsha: [
    ["pavilion", 2280, 1180, 300], ["shelter", 1280, 1820, 340],
    ["poplar", 1150, 300, 300], ["poplar", 2080, 1600, 300],
    ["camelthorn", 1450, 1500, 150], ["camelthorn", 2620, 1040, 150],
    ["reed", 1780, 1420, 130], ["rocks", 2400, 650, 130],
    ["rocks", 600, 1550, 130]
  ],
  taer: [
    ["hall", 1250, 1720, 320], ["stupa", 2550, 1150, 300],
    ["prayerwheel", 820, 1240, 260], ["flags", 600, 380, 230],
    ["pine", 2250, 1850, 300], ["pine", 450, 1620, 300],
    ["rocks", 1580, 1480, 130], ["rocks", 1950, 1550, 130]
  ],
  huaqing: [
    ["bathhouse", 1080, 1500, 360], ["pavilion", 230, 1480, 290],
    ["crabapple", 1480, 1500, 280], ["crabapple", 2250, 1900, 280],
    ["lantern", 300, 1200, 170], ["reeds", 1850, 1550, 140],
    ["rocks", 1300, 1850, 150], ["rocks", 500, 380, 150]
  ],
  huanghe: [
    ["pilings", 620, 480, 180], ["reeds", 180, 620, 140],
    ["reeds", 2400, 680, 140], ["rocks", 900, 1600, 140],
    ["rocks", 2050, 1600, 140], ["teahut", 450, 1750, 320],
    ["willow", 1150, 1800, 300], ["willow", 3150, 1650, 300]
  ],
  qinling: [
    ["balustrade", 1350, 1450, 280], ["burial-mound", 1550, 280, 320],
    ["dead-tree", 650, 450, 300], ["dead-tree", 2350, 1550, 300],
    ["eternal-lamp", 1855, 1650, 170], ["eternal-lamp", 660, 1560, 170],
    ["relics", 1020, 1600, 150], ["relics", 2450, 850, 150],
    ["tomb-gate", 350, 1550, 340]
  ],
  longmen: [
    ["grass", 1900, 1250, 130], ["grass", 1250, 1850, 130],
    ["grotto-cliff", 420, 1720, 320], ["pine", 2850, 680, 300],
    ["rocks", 950, 1550, 150], ["rocks", 2300, 1150, 150],
    ["shrine-niche", 2550, 950, 300]
  ],
  mogao: [
    ["brazier", 1250, 2150, 180], ["brazier", 2750, 1100, 180],
    ["camelthorn", 2350, 1350, 150], ["camelthorn", 300, 1850, 150],
    ["camelthorn", 3280, 560, 150], ["grotto-cliff", 1230, 1880, 300],
    ["mural-fragments", 2550, 1250, 160], ["mural-fragments", 650, 1250, 160],
    ["poplar", 1850, 1600, 300]
  ],
  shaolin: [
    ["gate", 3000, 1350, 320], ["pine", 350, 380, 300], ["pine", 1250, 1750, 300],
    ["training-post", 1450, 1550, 240], ["training-post", 1630, 1550, 240],
    ["stone-lantern", 1250, 1020, 170], ["stone-lantern", 3050, 1020, 170],
    ["rocks", 650, 1550, 140], ["rocks", 1700, 300, 140]
  ],
  kaifeng: [
    ["restaurant", 420, 1720, 340], ["market-stall", 780, 1680, 260],
    ["market-stall", 2000, 1600, 260], ["willow", 1550, 1750, 300],
    ["willow", 2500, 1350, 300], ["rocks", 1050, 1650, 140],
    ["rocks", 2400, 600, 140], ["rocks", 2400, 2050, 140]
  ],
  taishan: [
    ["blank-cliff-stele", 620, 1750, 260], ["welcoming-pine", 250, 2100, 280],
    ["cloud-rocks", 1250, 1950, 170], ["cloud-rocks", 850, 2050, 170],
    ["cloud-rocks", 2300, 1900, 170], ["stone-lantern", 1250, 1050, 170],
    ["stone-lantern", 2250, 1350, 170], ["stone-lantern", 650, 1250, 170]
  ],
  baima: [
    ["pagoda", 2350, 420, 340], ["stone-horse", 2250, 1650, 240],
    ["pine-cypress", 200, 300, 300], ["pine-cypress", 1250, 2250, 300],
    ["stone-lantern", 950, 1750, 170], ["stone-lantern", 2600, 1550, 170]
  ],
  nandaihe: [
    ["sea-pavilion", 2300, 300, 300], ["reefs", 3200, 1650, 150],
    ["reefs", 2350, 2250, 150], ["pebbles", 700, 1500, 130],
    ["pebbles", 200, 2150, 130], ["shells-seaweed", 2050, 900, 140],
    ["shells-seaweed", 1450, 250, 140]
  ],
  city: [
    ["stall", 2800, 1500, 240], ["elm", 700, 300, 280], ["elm", 1750, 300, 280],
    ["grass", 800, 1510, 120], ["grass", 2500, 320, 120], ["rocks", 2450, 1050, 140]
  ]
};
function mx83AddZoneProps(drawables, zone) {
  var list = MX83_ZONE_PROPS[zone];
  if (!list) return;
  list.forEach(function (pr) {
    var im = mx74Img("assets/map/map-" + zone + "-prop-" + pr[0] + ".webp");
    if (!im) return;
    drawables.push({ baseY: pr[2], tie: 0, draw: function () {
      var h = pr[3], w = h * im.naturalWidth / im.naturalHeight;
      ctx.drawImage(im, pr[1] - w / 2, pr[2] - h * 0.92, w, h);
    } });
  });
}
if (typeof lzAddDrawables === "function") {
  var mx83OrigLzAdd = lzAddDrawables;
  lzAddDrawables = function (drawables, zone) {
    mx83OrigLzAdd(drawables, zone);
    mx83AddZoneProps(drawables, zone);
  };
}
if (typeof b2AddDrawables === "function") {
  var mx83OrigB2Add = b2AddDrawables;
  b2AddDrawables = function (drawables, zone) {
    mx83OrigB2Add(drawables, zone);
    mx83AddZoneProps(drawables, zone);
  };
}

// ---- fx3-90 切區風景圖（fx3-91 補齊鄭州，16 區齊）----
var MX90_TRANS_ZONES = ["city","wild","yumen","mingsha","taer","huaqing","zhengzhou","huanghe",
  "qinling","longmen","mogao","shaolin","kaifeng","taishan","baima","nandaihe"];
function mx90TransSrc(z) {
  return MX90_TRANS_ZONES.indexOf(z) >= 0
    ? "assets/map/map-" + z + "-transition.webp?v=2026.12.17-a3" : null;
}
var mx90TransImgs = {};
function mx90PreloadTrans(z) {
  var src = mx90TransSrc(z);
  if (!src || mx90TransImgs[z]) return;
  var im = new Image(); im.src = src; mx90TransImgs[z] = im;
}
function mx90PreloadAdjacent(z) {
  var run = function () {
    mx90PreloadTrans(z);
    var i = (typeof ROUTE_ZONES !== "undefined") ? ROUTE_ZONES.indexOf(z) : -1;
    if (i > 0) mx90PreloadTrans(ROUTE_ZONES[i - 1]);
    if (i >= 0 && i < ROUTE_ZONES.length - 1) mx90PreloadTrans(ROUTE_ZONES[i + 1]);
  };
  if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 2500 });
  else setTimeout(run, 600);
}
var mx90TransTimer = 0;
function mx90ShowTransition(z) {
  var el = document.getElementById("mxZoneTrans");
  if (!el) {
    el = document.createElement("div");
    el.id = "mxZoneTrans"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<img alt="" /><div class="shade"></div>' +
      '<div class="nm"></div><div class="hint">江湖載入中…</div>';
    document.body.appendChild(el);
  }
  var src = mx90TransSrc(z);
  var img = el.querySelector("img");
  if (src) { img.style.display = ""; if (img.getAttribute("src") !== src) img.src = src; }
  else img.style.display = "none"; // 冇圖：純色底+區名，唔阻入區
  el.querySelector(".nm").textContent =
    (typeof MAP_DEFS !== "undefined" && MAP_DEFS[z]) ? MAP_DEFS[z].name : z;
  el.classList.add("on");
  if (mx90TransTimer) clearTimeout(mx90TransTimer);
  mx90TransTimer = setTimeout(function () { el.classList.remove("on"); }, 1100);
}
if (typeof travelTo === "function") {
  var mx90OrigTravel = travelTo;
  travelTo = function (z, x, y, msg) {
    var changed = z !== zone;
    var ok = mx90OrigTravel(z, x, y, msg); // 先入區，遮罩只係蓋住過場，唔等圖
    if (ok && changed) {
      try { mx90ShowTransition(z); mx90PreloadAdjacent(z); } catch (e) {}
    }
    return ok;
  };
}
setTimeout(function () {
  try { mx90PreloadAdjacent(typeof zone !== "undefined" ? zone : "city"); } catch (e) {}
}, 1500);

// ================= fx3-120 自定義介面按鈕位置（fx3-122 修訂） =================
// 設定頁「介面位置」入編輯模式：拖動主要 HUD 元素，儲存本地（相對座標，
// 適應唔同螢幕），有還原預設。編輯期間選單收埋、搖桿停用，唔會打怪誤觸；
// 位置鉗喺畫面安全範圍內，唔會拖出畫面搵唔返。之後改版面只需改樣式，
// 用戶自訂位置照樣生效。
// fx3-122 修真機五點：
//  1 入編輯先影低全部元素原位先逐個固定——舊版逐個量逐個固定，右上
//    flex 行一抽走菜單，社交／小地圖即刻塌埋去右邊疊起。
//  2 只儲存真係拖過嘅元素；冇拖過保持預設（輸入框架保持置中）。
//    舊版 chatWrap 有 left:50%!important 擋住 inline left、transform 又俾
//    移除，框架成個右移半個闊度。
//  3 編輯 z-index 只喺編輯模式 CSS 生效，唔再寫入 inline 殘留疊面板；
//    開選單時狀態框收埋。
//  4 拖動自動吸附：畫面邊／中心線／每個其他按鈕旁邊（左右上下貼邊，
//    留一致間距）同邊緣對齊，有金色吸附線提示，鬆手對齊。
//  5 普攻＋技能一至三成組一體拖動，唔再獨立移動；技能四／技能頁／
//    打坐／神技保持獨立。舊版 atk/skill1-3 獨立位置自動遷移成組。
// fx3-123 入編輯全部疊左上角仔細審視：
//  模擬實證新入編輯座標本身正確（各尺寸／對話開住都一致），疊左上係
//  儲存版面入面有 0,0 毒值時成套元素俾套去左上角，而且儲存只寫拖過
//  嘅、其餘照抄舊儲存，毒值永遠唔自癒，入編輯見到就係全部疊左上。
//  修：讀儲存時驗證＋毒值自癒（三個或以上非左上元素同時貼 0,0 就
//  當損壞清走，單一真係拖去左上角嘅保留）；入編輯關選單後等兩幀
//  版面定格先量度，放位後逐個驗證座標，唔啱就還原預設唔留疊位；
//  編輯期間 resize/layout 唔再套儲存版面搶拖動。
var MX120_LAY_KEY = "mx-hud-layout-v1";
var MX122_SNAP_PX = 12;   // 吸附觸發距離
var MX122_SNAP_GAP = 6;   // 吸到其他按鈕旁邊時留嘅一致間距
var MX120_ITEMS = [
  { id: "hud", label: "狀態框", sel: "#hud" },
  { id: "auto", label: "導航打怪", sel: "#mxAutoBtns" },
  { id: "chatBox", label: "聊天框", sel: "#chatBox" },
  { id: "chatWrap", label: "輸入框架", sel: "#chatWrap" },
  { id: "minimap", label: "小地圖", sel: "#minimapWrap" },
  { id: "menu", label: "菜單", sel: "#menuBtn" },
  { id: "social", label: "社交", sel: "#socialBtn" },
  { id: "online", label: "線上人數", sel: "#mxOnlineBtn" },
  { id: "tracker", label: "任務追蹤", sel: "#tracker" },
  { id: "talk", label: "交談", sel: "#talkBtn" },
  { id: "atkGroup", label: "攻擊技能組", group: ["#atkBtn",
    '.skBtn[data-slot="1"]', '.skBtn[data-slot="2"]', '.skBtn[data-slot="3"]'] },
  { id: "skill4", label: "技能四", sel: '.skBtn[data-slot="4"]' },
  { id: "page", label: "技能頁", sel: "#pageBtn" },
  { id: "sit", label: "打坐", sel: "#sitBtn" },
  { id: "god", label: "神技", sel: "#godBtn" },
  { id: "formSkill", label: "陣法技", sel: "#mxFormSkillBtn" }, // fx3-125 右下技能簇圓掣，可拖/吸附
  { id: "joy", label: "搖桿", sel: "#joyBase", joy: true }
];
function mx122ItemEls(it) {
  if (it.group) {
    return it.group.map(function (s) { return document.querySelector(s); })
      .filter(function (el) { return !!el; });
  }
  var el = document.querySelector(it.sel);
  return el ? [el] : [];
}
// fx3-123 儲存版面驗證＋毒值自癒：非有限／出界值清走；三個或以上
// 本來唔喺左上角嘅元素同時貼住 0,0，係量度失敗寫入嘅損壞簽名
// （真係拖去左上角最多一兩個，吸附貼邊亦會留間距唔會三個同點），
// 成批清走返預設，唔好成套疊喺左上角又永遠唔自癒。
var MX123_TL_DEFAULT = { hud: 1, auto: 1, chatBox: 1 };
function mx123SanitizeLayout(lay) {
  if (!lay || typeof lay !== "object") return null;
  var dropped = false, zeroKeys = [];
  Object.keys(lay).forEach(function (k) {
    var v = lay[k];
    if (!v || typeof v !== "object" || !isFinite(v.x) || !isFinite(v.y) ||
        v.x < -0.05 || v.x > 1.05 || v.y < -0.05 || v.y > 1.05) {
      delete lay[k]; dropped = true; return;
    }
    if (v.x < 0.01 && v.y < 0.01 && !MX123_TL_DEFAULT[k]) zeroKeys.push(k);
  });
  if (zeroKeys.length >= 3) {
    Object.keys(lay).forEach(function (k) {
      var v = lay[k];
      if (v && v.x < 0.01 && v.y < 0.01) { delete lay[k]; dropped = true; }
    });
  }
  if (dropped) {
    try { localStorage.setItem(MX120_LAY_KEY, JSON.stringify(lay)); } catch (e) {}
  }
  return lay;
}
function mx120LoadLayout() {
  try {
    var raw = JSON.parse(localStorage.getItem(MX120_LAY_KEY) || "null");
    var lay = (raw && typeof raw === "object") ? mx123SanitizeLayout(raw) : null;
    // fx3-125：陣法掣由中央大藥丸搬去右下技能簇圓掣。舊自定義位置
    // （冇 v:125 標記）清走返新預設，唔好彈去畫面中央；新版拖過嘅
    // 位置帶標記，照常保留。
    if (lay && lay.formSkill && lay.formSkill.v !== 125) {
      delete lay.formSkill;
      localStorage.setItem(MX120_LAY_KEY, JSON.stringify(lay));
    }
    return lay;
  } catch (e) { return null; }
}
function mx120ClampPos(el, x, y) {
  // 相對座標鉗制：成個元素留喺畫面內（最少留邊 2px），唔會拖走搵唔返
  var vw = window.innerWidth, vh = window.innerHeight;
  var w = el ? el.offsetWidth : 0, h = el ? el.offsetHeight : 0;
  var maxX = Math.max(0, 1 - (w + 2) / vw), maxY = Math.max(0, 1 - (h + 2) / vh);
  return {
    x: Math.min(Math.max(x, 2 / vw), maxX),
    y: Math.min(Math.max(y, 2 / vh), maxY)
  };
}
function mx120PlaceEl(el, pos) {
  if (!el || !pos || !isFinite(pos.x) || !isFinite(pos.y)) return;
  if (!(window.innerWidth > 0) || !(window.innerHeight > 0)) return; // 視窗尺寸未定唔好寫位
  var c = mx120ClampPos(el, pos.x, pos.y);
  el.style.position = "fixed";
  // left/top 用 !important：chatWrap 有 left:50% 規則，普通 inline 贏唔到，
  // 舊版就係咁令輸入框架儲存後右移。clear 時 removeProperty 一併清走。
  el.style.setProperty("left", (c.x * 100) + "%", "important");
  el.style.setProperty("top", (c.y * 100) + "%", "important");
  el.style.right = "auto";
  el.style.bottom = "auto";
  el.style.margin = "0";
  el.style.transform = "none";
  el.style.zIndex = ""; // fx3-122：唔留 inline z-index 殘留疊面板
  el.dataset.mxCustom = "1";
}
function mx120ClearEl(el) {
  if (!el) return;
  ["position", "right", "bottom", "margin", "transform", "zIndex"]
    .forEach(function (k) { el.style[k] = ""; });
  el.style.removeProperty("left");
  el.style.removeProperty("top");
  delete el.dataset.mxCustom;
}
// 攻擊技能組：以普攻左上角做錨點，成員相對偏移一齊儲存，組形不變
function mx122GroupSaveVal(els) {
  var vw = window.innerWidth, vh = window.innerHeight;
  var rects = els.map(function (el) { return el.getBoundingClientRect(); });
  if (!rects.length || rects[0].width === 0) return null;
  return {
    x: rects[0].left / vw, y: rects[0].top / vh,
    m: rects.map(function (r) {
      return [(r.left - rects[0].left) / vw, (r.top - rects[0].top) / vh];
    })
  };
}
function mx122PlaceGroup(els, val) {
  if (!els.length || !val || !isFinite(val.x) || !isFinite(val.y)) return;
  var vw = window.innerWidth, vh = window.innerHeight;
  // 先影低成員現位計偏移（舊格式冇 m 就用現時組形）
  var rects = els.map(function (el) { return el.getBoundingClientRect(); });
  var offs = (val.m && val.m.length === els.length) ? val.m : rects.map(function (r) {
    return [(r.left - rects[0].left) / vw, (r.top - rects[0].top) / vh];
  });
  // 成組鉗入畫面：計組包圍盒，錨點唔好令任何成員出界
  var minDx = 0, minDy = 0, maxDx = 0, maxDy = 0;
  els.forEach(function (el, i) {
    var dx = offs[i][0] * vw, dy = offs[i][1] * vh;
    minDx = Math.min(minDx, dx); minDy = Math.min(minDy, dy);
    maxDx = Math.max(maxDx, dx + el.offsetWidth);
    maxDy = Math.max(maxDy, dy + el.offsetHeight);
  });
  var ax = Math.min(Math.max(val.x * vw, 2 - minDx), vw - 2 - maxDx);
  var ay = Math.min(Math.max(val.y * vh, 2 - minDy), vh - 2 - maxDy);
  els.forEach(function (el, i) {
    mx120PlaceEl(el, { x: (ax + offs[i][0] * vw) / vw, y: (ay + offs[i][1] * vh) / vh });
  });
}
// 舊版（fx3-120/121）atk/skill1-3 獨立位置遷移：以有儲存嘅第一個成員
// 同現位嘅差做成組位移，組內相對位置回復預設組形，唔再各自散開。
function mx122MigrateGroup(lay, els) {
  if (!lay || lay.atkGroup || !els.length) return null;
  var keys = ["atk", "skill1", "skill2", "skill3"];
  var rects = els.map(function (el) { return el.getBoundingClientRect(); });
  for (var i = 0; i < keys.length; i++) {
    var old = lay[keys[i]];
    if (old && isFinite(old.x) && isFinite(old.y) && rects[i] && rects[i].width > 0) {
      var vw = window.innerWidth, vh = window.innerHeight;
      var dx = old.x * vw - rects[i].left, dy = old.y * vh - rects[i].top;
      return {
        x: (rects[0].left + dx) / vw, y: (rects[0].top + dy) / vh,
        m: rects.map(function (r) {
          return [(r.left - rects[0].left) / vw, (r.top - rects[0].top) / vh];
        })
      };
    }
  }
  return null;
}
function mx120ApplyLayout(force) {
  // fx3-123 編輯期間 resize/layout 唔好套儲存版面搶拖動／重疊位；
  // 退出編輯（儲存／取消／還原）先 force 套返。
  if (mx120Editing && !force) return;
  var lay = mx120LoadLayout();
  window.MX120_JOY = (lay && lay.joy && isFinite(lay.joy.x) && isFinite(lay.joy.y))
    ? { x: lay.joy.x, y: lay.joy.y } : null;
  // 搖桿操作區跟自訂中心走（底座顯示由 drawJoy 負責）
  var zone = document.getElementById("joyZone");
  if (zone) {
    if (window.MX120_JOY) {
      var zw = zone.offsetWidth || 120, zh = zone.offsetHeight || 120;
      zone.style.left = "calc(" + (window.MX120_JOY.x * 100) + "% - " + (zw / 2) + "px)";
      zone.style.top = "calc(" + (window.MX120_JOY.y * 100) + "% - " + (zh / 2) + "px)";
      zone.style.right = "auto";
      zone.style.bottom = "auto";
    } else {
      zone.style.left = ""; zone.style.top = "";
      zone.style.right = ""; zone.style.bottom = "";
    }
  }
  if (!lay) return;
  MX120_ITEMS.forEach(function (it) {
    if (it.joy) return;
    var els = mx122ItemEls(it);
    if (!els.length || els[0].offsetWidth === 0) return; // 面板開住收埋嗰陣唔好亂套位
    if (it.group) {
      var val = lay.atkGroup || mx122MigrateGroup(lay, els);
      if (val) mx122PlaceGroup(els, val);
      return;
    }
    if (lay[it.id]) mx120PlaceEl(els[0], lay[it.id]);
  });
  if (typeof drawJoy === "function") drawJoy();
}
var mx120Editing = false, mx120PrevLayout = null, mx120Ghosts = [];
var mx122Dirty = {}; // 今次編輯真係拖過嘅元素 id，儲存只寫呢啲
function mx122SnapGuides(show, gx, gy) {
  ["mxSnapGuideV", "mxSnapGuideH"].forEach(function (id) {
    var g = document.getElementById(id);
    if (!show) { if (g) g.remove(); return; }
    if (!g) {
      g = document.createElement("div");
      g.id = id;
      g.className = "mxSnapGuide " + (id === "mxSnapGuideV" ? "v" : "h");
      document.body.appendChild(g);
    }
    if (id === "mxSnapGuideV") {
      g.style.display = (gx == null) ? "none" : "block";
      if (gx != null) g.style.left = gx + "px";
    } else {
      g.style.display = (gy == null) ? "none" : "block";
      if (gy != null) g.style.top = gy + "px";
    }
  });
}
// 吸附計算：box 係拖緊元素（或成組）包圍盒 {left,top,width,height}，
// others 係其他每個按鈕/元素嘅 rect。候選：畫面邊、中心線、其他元素
// 左右上下旁邊（貼邊留 MX122_SNAP_GAP 間距）同邊緣/中心對齊。
// 回傳修正後 left/top 同吸附線位置（冇吸到就 null）。
function mx122Snap(box, others, vw, vh) {
  var gap = MX122_SNAP_GAP, th = MX122_SNAP_PX;
  var candX = [
    { pos: 2, guide: 2 },
    { pos: vw - box.width - 2, guide: vw - 2 },
    { pos: vw / 2 - box.width / 2, guide: vw / 2 }
  ];
  var candY = [
    { pos: 2, guide: 2 },
    { pos: vh - box.height - 2, guide: vh - 2 },
    { pos: vh / 2 - box.height / 2, guide: vh / 2 }
  ];
  others.forEach(function (o) {
    if (!o || o.width === 0) return;
    candX.push(
      { pos: o.right + gap, guide: o.right },              // 貼佢右邊
      { pos: o.left - gap - box.width, guide: o.left },    // 貼佢左邊
      { pos: o.left, guide: o.left },                      // 左邊對齊
      { pos: o.right - box.width, guide: o.right },        // 右邊對齊
      { pos: o.left + o.width / 2 - box.width / 2, guide: o.left + o.width / 2 }
    );
    candY.push(
      { pos: o.bottom + gap, guide: o.bottom },            // 貼佢下面
      { pos: o.top - gap - box.height, guide: o.top },     // 貼佢上面
      { pos: o.top, guide: o.top },                        // 上邊對齊
      { pos: o.bottom - box.height, guide: o.bottom },     // 下邊對齊
      { pos: o.top + o.height / 2 - box.height / 2, guide: o.top + o.height / 2 }
    );
  });
  function pick(cands, cur) {
    var best = null, bestD = th + 1;
    cands.forEach(function (c) {
      var d = Math.abs(c.pos - cur);
      if (d < bestD) { bestD = d; best = c; }
    });
    return best;
  }
  var bx = pick(candX, box.left), by = pick(candY, box.top);
  return {
    left: bx ? bx.pos : box.left,
    top: by ? by.pos : box.top,
    guideX: bx ? bx.guide : null,
    guideY: by ? by.guide : null
  };
}
function mx120ExitEditor(restore) {
  mx120Editing = false;
  document.body.classList.remove("mxLayEditing");
  mx122SnapGuides(false);
  var bar = document.getElementById("mxLayBar");
  if (bar) bar.remove();
  MX120_ITEMS.forEach(function (it) {
    mx122ItemEls(it).forEach(function (el) {
      el.classList.remove("mxLayItem");
      el.removeAttribute("data-mxlay-label");
      el.style.zIndex = "";
      if (el._mxLayDrag) {
        el.removeEventListener("pointerdown", el._mxLayDrag, true);
        el._mxLayDrag = null;
      }
    });
  });
  mx120Ghosts.forEach(function (el) { el.classList.add("hidden"); el.style.opacity = ""; });
  mx120Ghosts = [];
  if (restore) {
    // 取消／還原：清走編輯期間嘅固定定位，再套返儲存版（冇儲存就預設）
    MX120_ITEMS.forEach(function (it) {
      if (!it.joy) mx122ItemEls(it).forEach(mx120ClearEl);
    });
    mx120ApplyLayout(true);
    if (typeof mx31PlaceAutoBtns === "function") mx31PlaceAutoBtns();
    if (typeof drawJoy === "function") drawJoy();
  }
}
var mx123Opening = false;
function mx120OpenEditor() {
  if (mx120Editing || mx123Opening) return;
  if (typeof screen !== "undefined" && screen !== "game") {
    if (typeof showToast === "function") showToast("入咗遊戲先可以調整介面位置", 2600);
    return;
  }
  // 先正經關選單：panel-open 會 display:none 技能簇/聊天等，量唔到真位，
  // 亦係舊版入編輯疊埋嘅幫兇。關完等兩幀版面定格先影原位（fx3-123：
  // 關面板／全屏／視窗尺寸喺同一幀未定，量到嘅位唔可信）。
  if (typeof setPanel === "function") setPanel(false);
  if (typeof closeDialogue === "function") closeDialogue();
  mx123Opening = true;
  var go = function () { mx123Opening = false; mx123OpenEditorNow(); };
  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(function () { requestAnimationFrame(go); });
  } else setTimeout(go, 32);
}
function mx123OpenEditorNow() {
  if (mx120Editing) return;
  if (typeof screen !== "undefined" && screen !== "game") return;
  mx120Editing = true;
  mx122Dirty = {};
  mx120PrevLayout = mx120LoadLayout();
  document.body.classList.add("mxLayEditing");
  if (typeof endJoy === "function" && typeof joy !== "undefined" && joy) endJoy();
  var vw = window.innerWidth, vh = window.innerHeight;
  // 第一階段：顯示平時收起嘅掣，影低全部元素原位（未郁任何一個）
  var snaps = MX120_ITEMS.map(function (it) {
    var els = mx122ItemEls(it);
    els.forEach(function (el) {
      if (el.classList.contains("hidden")) {
        el.classList.remove("hidden");
        el.style.opacity = ".55";
        mx120Ghosts.push(el);
      }
    });
    return {
      it: it, els: els,
      rects: els.map(function (el) { return el.getBoundingClientRect(); })
    };
  });
  // 第二階段：跟影低嘅原位逐個固定，右上 flex 行唔會再塌埋疊起
  snaps.forEach(function (sn) {
    sn.els.forEach(function (el, i) {
      var r = sn.rects[i];
      if (r.width > 0 && r.height > 0) {
        if (sn.it.joy) {
          window.MX120_JOY = { x: (r.left + r.width / 2) / vw, y: (r.top + r.height / 2) / vh };
        } else {
          mx120PlaceEl(el, { x: r.left / vw, y: r.top / vh });
        }
      }
      el.classList.add("mxLayItem");
      // 標籤只掛第一個成員（技能組唔好四個標籤疊埋）
      if (i === 0) el.setAttribute("data-mxlay-label", sn.it.label);
    });
  });
  // fx3-123 放位驗證：逐個對返影低嘅原位，唔啱就還原預設，唔留疊位。
  // 大批唔啱（量度／定位系統性失敗）就成套清走套返儲存版，拖動照綁。
  var bad = [];
  snaps.forEach(function (sn) {
    if (sn.it.joy) return;
    sn.els.forEach(function (el, i) {
      var want = sn.rects[i];
      if (!(want.width > 0 && want.height > 0)) return;
      var got = el.getBoundingClientRect();
      if (Math.abs(got.left - want.left) > 4 || Math.abs(got.top - want.top) > 4) {
        bad.push(el);
      }
    });
  });
  if (bad.length >= 3) {
    MX120_ITEMS.forEach(function (it) {
      if (!it.joy) mx122ItemEls(it).forEach(mx120ClearEl);
    });
    mx120ApplyLayout(true);
    if (typeof mx31PlaceAutoBtns === "function") mx31PlaceAutoBtns();
  } else {
    bad.forEach(mx120ClearEl);
  }
  // 第三階段：綁拖動（技能組任何一個成員拖都成組郁）
  snaps.forEach(function (sn) {
    sn.els.forEach(function (el) {
      el._mxLayDrag = function (e) {
        e.preventDefault(); e.stopPropagation();
        var startRects = sn.els.map(function (m) { return m.getBoundingClientRect(); });
        var box = {
          left: Math.min.apply(null, startRects.map(function (r) { return r.left; })),
          top: Math.min.apply(null, startRects.map(function (r) { return r.top; })),
          right: Math.max.apply(null, startRects.map(function (r) { return r.right; })),
          bottom: Math.max.apply(null, startRects.map(function (r) { return r.bottom; }))
        };
        box.width = box.right - box.left;
        box.height = box.bottom - box.top;
        var offX = e.clientX - box.left, offY = e.clientY - box.top;
        // 其他每個按鈕/元素嘅現位做吸附目標（拖緊嗰組自己唔計）
        var others = [];
        MX120_ITEMS.forEach(function (oit) {
          if (oit === sn.it) return;
          mx122ItemEls(oit).forEach(function (oel) {
            var r = oel.getBoundingClientRect();
            if (r.width > 0) others.push(r);
          });
        });
        try { el.setPointerCapture(e.pointerId); } catch (err) {}
        function move(ev) {
          ev.preventDefault();
          var want = {
            left: ev.clientX - offX, top: ev.clientY - offY,
            width: box.width, height: box.height
          };
          var snapped = mx122Snap(want, others, window.innerWidth, window.innerHeight);
          mx122SnapGuides(true, snapped.guideX, snapped.guideY);
          var dx = snapped.left - box.left, dy = snapped.top - box.top;
          // 成組/成個元素鉗入畫面
          dx = Math.min(Math.max(dx, 2 - box.left), window.innerWidth - 2 - box.right);
          dy = Math.min(Math.max(dy, 2 - box.top), window.innerHeight - 2 - box.bottom);
          if (Math.abs(dx) + Math.abs(dy) > 2) mx122Dirty[sn.it.id] = true;
          if (sn.it.joy) {
            var cx = box.left + box.width / 2 + dx, cy = box.top + box.height / 2 + dy;
            window.MX120_JOY = { x: cx / window.innerWidth, y: cy / window.innerHeight };
            var zone = document.getElementById("joyZone");
            if (zone) {
              zone.style.left = "calc(" + (window.MX120_JOY.x * 100) + "% - " + (zone.offsetWidth / 2) + "px)";
              zone.style.top = "calc(" + (window.MX120_JOY.y * 100) + "% - " + (zone.offsetHeight / 2) + "px)";
              zone.style.right = "auto"; zone.style.bottom = "auto";
            }
            if (typeof drawJoy === "function") drawJoy();
          } else {
            sn.els.forEach(function (m, i) {
              mx120PlaceEl(m, {
                x: (startRects[i].left + dx) / window.innerWidth,
                y: (startRects[i].top + dy) / window.innerHeight
              });
            });
          }
        }
        function up() {
          mx122SnapGuides(false);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
        }
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
      };
      el.addEventListener("pointerdown", el._mxLayDrag, true);
      if (!el._mxLayClickGuard) {
        el._mxLayClickGuard = true;
        el.addEventListener("click", function (e) {
          if (mx120Editing) { e.preventDefault(); e.stopPropagation(); }
        }, true);
      }
    });
  });
  if (typeof drawJoy === "function") drawJoy();
  var bar = document.createElement("div");
  bar.id = "mxLayBar";
  bar.innerHTML = "<span>拖動掣改位置（會自動吸附）</span>" +
    '<button type="button" class="mxLaySave" id="mxLaySave">儲存</button>' +
    '<button type="button" id="mxLayCancel">取消</button>' +
    '<button type="button" id="mxLayReset">還原預設</button>';
  document.body.appendChild(bar);
  bar.querySelector("#mxLaySave").onclick = function () {
    // 只寫真係拖過嘅元素，其餘保留舊儲存/預設——冇拖過嘅輸入框架
    // 保持置中，唔會俾編輯器影低嘅位置寫死再自己移位。
    var lay = {};
    var prev = mx120PrevLayout || {};
    Object.keys(prev).forEach(function (k) { lay[k] = prev[k]; });
    var vw2 = window.innerWidth, vh2 = window.innerHeight;
    MX120_ITEMS.forEach(function (it) {
      if (!mx122Dirty[it.id]) return;
      var els = mx122ItemEls(it);
      if (!els.length) return;
      if (it.joy) {
        if (window.MX120_JOY) lay.joy = { x: window.MX120_JOY.x, y: window.MX120_JOY.y };
        return;
      }
      if (it.group) {
        var val = mx122GroupSaveVal(els);
        if (val) lay.atkGroup = val;
        return;
      }
      var r = els[0].getBoundingClientRect();
      if (r.width > 0) {
        lay[it.id] = { x: r.left / vw2, y: r.top / vh2 };
        if (it.id === "formSkill") lay[it.id].v = 125; // fx3-125 新圓掣位標記
      }
    });
    // 舊獨立技能位置遷移入組格式，唔再留舊鍵
    if (lay.atk || lay.skill1 || lay.skill2 || lay.skill3) {
      if (!lay.atkGroup) {
        var gEls = mx122ItemEls(MX120_ITEMS.filter(function (i) { return i.group; })[0]);
        var gv = mx122GroupSaveVal(gEls);
        if (gv) lay.atkGroup = gv;
      }
      delete lay.atk; delete lay.skill1; delete lay.skill2; delete lay.skill3;
    }
    try { localStorage.setItem(MX120_LAY_KEY, JSON.stringify(lay)); } catch (e) {}
    mx120ExitEditor(false);
    // 清走編輯固定定位再套儲存版：冇拖過嘅元素返預設位（如輸入框架置中）
    MX120_ITEMS.forEach(function (it) {
      if (!it.joy) mx122ItemEls(it).forEach(mx120ClearEl);
    });
    mx120ApplyLayout(true);
    if (typeof mx31PlaceAutoBtns === "function") mx31PlaceAutoBtns();
    if (typeof drawJoy === "function") drawJoy();
    if (typeof showToast === "function") showToast("介面位置已儲存，更新唔會洗走", 2800);
  };
  bar.querySelector("#mxLayCancel").onclick = function () {
    mx120ExitEditor(true);
    if (typeof showToast === "function") showToast("已取消，介面位置冇改", 2400);
  };
  bar.querySelector("#mxLayReset").onclick = function () {
    try { localStorage.removeItem(MX120_LAY_KEY); } catch (e) {}
    window.MX120_JOY = null;
    mx120ExitEditor(true);
    if (typeof showToast === "function") showToast("介面位置已還原預設", 2600);
  };
}
// 設定頁入口：插喺「持久世界」行之後；分類重組後跟住行走，唔會唔見
(function mx120SettingsEntry() {
  function inject() {
    if (document.getElementById("mxLayoutEditBtn")) return true;
    var sw = document.getElementById("swWorldOnline");
    var row = sw && sw.closest(".row");
    if (!row || !row.parentElement) return false;
    var div = document.createElement("div");
    div.className = "row";
    div.innerHTML = "<div><div class=\"lab\">介面位置</div>" +
      "<div class=\"desc\">自己拖動狀態框、聊天框、小地圖、攻擊技能組、搖桿等所有介面按鈕去鍾意嘅位置，拖近其他按鈕或者畫面邊會自動吸附對齊，儲存喺呢部機，更新唔會洗走；唔啱用可以還原預設</div></div>" +
      '<button type="button" id="mxLayoutEditBtn" aria-label="自定義介面按鈕位置">自定義位置</button>';
    row.parentElement.insertBefore(div, row.nextSibling);
    div.querySelector("#mxLayoutEditBtn").addEventListener("click", function () {
      if (typeof sfx === "function") sfx("click");
      mx120OpenEditor();
    });
    return true;
  }
  if (!inject()) {
    var tries = 0;
    var timer = setInterval(function () {
      if (inject() || ++tries > 40) clearInterval(timer);
    }, 500);
  }
  // 入 game／元素齊晒之後套用自訂位置（線上人數掣係 07 之後先建，遲啲再套一次）
  [300, 1200, 3000].forEach(function (ms) { setTimeout(mx120ApplyLayout, ms); });
  window.addEventListener("resize", mx120ApplyLayout);
})();

// ================= fx3-153 任務重排：六類／硬門檻／拆細章／華清自選／新功能引導 =================
// 舊 stage 狀態機保留做底（存檔唔使遷移數據），呢層負責分類、門檻、細章、獎勵分段。
var MXQ_BETA = !!window.MX_BETA;
var MXQ_CHAPTERS = [
  { id: "ch3", name: "第三章《西行》", gate: 6, boss: "華清黃虎", bossLv: 20 },
  { id: "5a", name: "第五章上《黃河四鬼》", gate: 20, boss: "黃河四鬼", bossLv: 23 },
  { id: "5b", name: "第五章中《秦陵刑天》", gate: 25, boss: "刑天", bossLv: 29 },
  { id: "5c", name: "第五章下《龍門校尉》", gate: 31, boss: "矮人校尉", bossLv: 35 },
  { id: "6a", name: "第六章一《莫高黑姬令》", gate: 34, boss: "黑姬使者", bossLv: 37 },
  { id: "6b", name: "第六章二《少林達摩影·化境》", gate: 38, boss: "達摩影", bossLv: 41 },
  { id: "6c", name: "第六章三《泰山君》", gate: 44, boss: "泰山君", bossLv: 47 },
  { id: "6d", name: "第六章四《白馬神駒》", gate: 48, boss: "白馬神駒", bossLv: 51 },
  { id: "6e", name: "第六章五《南戴河黑姬真身》", gate: 52, boss: "黑姬真身", bossLv: 57 }
];
function mxQ() {
  if (!char) return null;
  if (!char.mxQuest || typeof char.mxQuest !== "object") char.mxQuest = {};
  var q = char.mxQuest;
  if (!q.guide || typeof q.guide !== "object") q.guide = {};
  if (!q.subPaid || typeof q.subPaid !== "object") q.subPaid = {};
  if (!q.huaqing || typeof q.huaqing !== "object") q.huaqing = { pending: false, claimed: false, sel: null };
  if (!Array.isArray(q.sideGearPending)) q.sideGearPending = [];
  if (!q.migrated) {
    q.migrated = true;
    q.migFix155 = true;
    // 舊存檔尾獎：舊版全章尾先派全額，進行中玩家未收過已過細章嗰份，
    // 唔可以標已派（會永久縮水）；只全章完成先標，進行中嘅未派份額
    // 交章嗰陣由 mxQChapterTurnIn 一次過補足，總額同舊全額一樣。
    var m6v = (typeof m6 === "function") ? m6() : { ch5: 0 };
    var m7v = (typeof m7 === "function") ? m7() : { ch6: 0 };
    if (m6v.ch5 >= 14) { q.subPaid["5a"] = true; q.subPaid["5b"] = true; q.subPaid["5c"] = true; }
    if (m7v.ch6 >= 16) { q.subPaid["6a"] = true; q.subPaid["6b"] = true; q.subPaid["6c"] = true; q.subPaid["6d"] = true; q.subPaid["6e"] = true; }
    if (m6v.ch5 === 2 || m6v.ch5 === 3) { m6v.ch5 = 4; m6v.ch5Kills = 0; }
    if (m6v.ch5 >= 10 && m6v.ch5 <= 12) { m6v.ch5 = 13; m6v.ch5Kills = 0; }
    // 已過第三章未領華清自選：補領（正式版）
    if (!MXQ_BETA && char.quest && char.quest.stage >= 20 && !q.huaqing.claimed) q.huaqing.pending = true;
  }
  if (!q.migFix155) {
    // fx3-155 修復：fx3-153/154 遷移曾將進行中章節已過細章誤標已派，
    // 未完成章節嘅標記清走，交章補足全額；已全通（99999）唔郁，唔重派。
    q.migFix155 = true;
    var m6f = (typeof m6 === "function") ? m6() : { ch5: 0 };
    var m7f = (typeof m7 === "function") ? m7() : { ch6: 0 };
    if (m6f.ch5 < 14) { delete q.subPaid["5a"]; delete q.subPaid["5b"]; delete q.subPaid["5c"]; }
    if (m7f.ch6 < 16) { delete q.subPaid["6a"]; delete q.subPaid["6b"]; delete q.subPaid["6c"]; delete q.subPaid["6d"]; delete q.subPaid["6e"]; }
  }
  return q;
}
function mxQChapterState(id) {
  if (!char) return "locked";
  var st = char.quest ? char.quest.stage : 0;
  var c5 = (typeof m6 === "function") ? m6().ch5 : 0;
  var c6 = (typeof m7 === "function") ? m7().ch6 : 0;
  switch (id) {
    case "ch3": return st >= 20 ? "done" : st >= 10 ? "now" : "locked";
    case "5a": return c5 >= 6 ? "done" : (st >= 20 && c5 >= 0 && c5 < 6) ? "now" : "locked";
    case "5b": return c5 >= 8 ? "done" : c5 >= 6 ? "now" : "locked";
    case "5c": return c5 >= 14 ? "done" : c5 >= 8 ? "now" : "locked";
    case "6a": return c6 >= 4 ? "done" : c6 >= 1 ? "now" : (c5 >= 14 ? "now" : "locked");
    case "6b": return c6 >= 9 ? "done" : c6 >= 4 ? "now" : "locked";
    case "6c": return c6 >= 11 ? "done" : c6 >= 9 ? "now" : "locked";
    case "6d": return c6 >= 13 ? "done" : c6 >= 11 ? "now" : "locked";
    case "6e": return c6 >= 16 ? "done" : c6 >= 13 ? "now" : "locked";
  }
  return "locked";
}
function mxQLocked(id) {
  var def = MXQ_CHAPTERS.filter(function (c) { return c.id === id; })[0];
  if (!def || !char) return false;
  return mxQChapterState(id) === "now" && char.level < def.gate &&
    // 已深入該細章（打緊怪）唔中途鎖，只鎖入口段
    mxQAtGate(id);
}
function mxQAtGate(id) {
  var c5 = (typeof m6 === "function") ? m6().ch5 : 0;
  var c6 = (typeof m7 === "function") ? m7().ch6 : 0;
  if (id === "5b") return c5 === 6;
  if (id === "5c") return c5 === 8;
  if (id === "6b") return c6 === 4;
  if (id === "6c") return c6 === 9;
  if (id === "6d") return c6 === 11;
  if (id === "6e") return c6 === 13;
  return false;
}
function mxQLockCheck(id, gate, name) {
  if (char && char.level < gate) {
    showToast(name + "要 Lv." + gate + " 先開（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔／刷裝強化", 5200);
    pushChat("[主線] " + name + "硬門檻 Lv." + gate + "，你而家 Lv." + char.level + "。先刷怪、做懸賞、打演武同試煉塔、刷裝備強化，夠級自動開。");
  } else if (char) {
    showToast(name + "已開，繼續主線", 3600);
  }
  renderTracker();
}
function mxQMarkSubPaid(id) { var q = mxQ(); if (q) q.subPaid[id] = true; }
var MXQ_SUB_REWARDS = {
  "5a": [6000, 30, 5000], "5b": [9000, 45, 8000], "5c": [15000, 75, 15000],
  "6a": [20000, 200, 15000], "6b": [25000, 250, 20000], "6c": [30000, 250, 25000],
  "6d": [35000, 250, 28000], "6e": [40000, 250, 32000]
};
// 交章派未派細章總和（新玩家逐段已派就只剩尾段；舊存檔進行中補足舊全額）
function mxQChapterTurnIn(ids) {
  var q = mxQ(), out = { silver: 0, skill: 0, exp: 0 };
  ids.forEach(function (id) {
    if (q && !q.subPaid[id] && MXQ_SUB_REWARDS[id]) {
      q.subPaid[id] = true;
      out.silver += MXQ_SUB_REWARDS[id][0];
      out.skill += MXQ_SUB_REWARDS[id][1];
      out.exp += MXQ_SUB_REWARDS[id][2];
    }
  });
  return out;
}
function mxQSubReward(id, silver, skill, exp, label) {
  var q = mxQ(); if (!q || q.subPaid[id]) return;
  q.subPaid[id] = true;
  char.silver += silver; char.skillPoints += skill;
  pushChat("[主線] " + label + "！得到 " + silver + " 文、技能點 " + skill + "、經驗 " + exp + "。");
  showToast(label + "，獎勵入袋", 4600);
  gainExp(exp);
  persist(); renderHud();
}
function mxQGrindText() {
  // 未夠級追蹤器主動建議（入口喺任務頁主線卡）
  if (!char) return "";
  var st = char.quest ? char.quest.stage : 0;
  if (st === 10 && char.level < 6) return "主線第三章《西行》未開（要 Lv.6，你 Lv." + char.level + "）：先刷怪／懸賞／演武升級，任務頁主線有入口";
  var c5 = (typeof m6 === "function") ? m6().ch5 : 0;
  var c6 = (typeof m7 === "function") ? m7().ch6 : 0;
  if (st >= 20 && c5 === 0 && char.level < 20 && !MXQ_BETA)
    return "主線第五章上《黃河四鬼》未開（要 Lv.20，你 Lv." + char.level + "）：先刷怪／懸賞／演武／試煉塔／刷裝強化";
  var locks = [["5b", 25, "第五章中《秦陵刑天》"], ["5c", 31, "第五章下《龍門校尉》"],
    ["6b", 38, "第六章二《少林達摩影·化境》"], ["6c", 44, "第六章三《泰山君》"],
    ["6d", 48, "第六章四《白馬神駒》"], ["6e", 52, "第六章五《南戴河黑姬真身》"]];
  for (var i = 0; i < locks.length; i++)
    if (mxQLocked(locks[i][0]))
      return "主線" + locks[i][2] + "未開（要 Lv." + locks[i][1] + "，你 Lv." + char.level + "）：先刷怪／懸賞／演武／試煉塔／刷裝強化，夠級自動開";
  if (st >= 20 && c5 >= 14 && c6 === 0 && char.level < 34 && !MXQ_BETA)
    return "主線第六章一《莫高黑姬令》未開（要 Lv.34，你 Lv." + char.level + "）：先刷怪／懸賞／演武／試煉塔／刷裝強化";
  return "";
}
// ---- 華清珍寶套自選三件 ----
var MXQ_HQ_SLOTS = ["weapon", "armor", "shoes", "head", "trinket"];
function mxQHuaqingDefs() {
  var wt = currentWeaponType(char);
  var weaponId = Object.keys(GEAR_DEFS).filter(function (id) {
    var d = GEAR_DEFS[id];
    return d.slot === "weapon" && d.wtype === wt && d.lv === 16;
  })[0] || "sword_jade";
  return { weapon: weaponId, armor: "armor_silk", shoes: "shoes_cloud", head: "head_jadezan", trinket: "trinket_sachet" };
}
function mxQGrantHuaqing() {
  var q = mxQ(); if (!q || q.huaqing.claimed) return;
  q.huaqing.pending = true;
  persist();
  setTimeout(function () { mxQOpenHuaqing(); }, 350);
}
function mxQGearStatText(defId) {
  var d = GEAR_DEFS[defId], parts = [];
  var mult = QUALITY_DEFS[gearBaseQuality(d)].mult;
  [["atk", "攻擊"], ["def", "防禦"], ["hp", "生命"], ["shield", "護體"], ["mp", "內力"]].forEach(function (kv) {
    if (d[kv[0]]) parts.push(kv[1] + " " + Math.round(d[kv[0]] * mult));
  });
  if (d.speed) parts.push("移速 " + Math.round(d.speed * mult * 100) + "%");
  if (d.crit) parts.push("會心 " + (d.crit * mult * 100).toFixed(1) + "%");
  if (d.elem) parts.push("五行 " + (d.elem * mult * 100).toFixed(1) + "%");
  return parts.join(" · ");
}
function mxQOpenHuaqing() {
  var q = mxQ(); if (!q || !q.huaqing.pending || q.huaqing.claimed) return;
  var defs = mxQHuaqingDefs();
  if (!Array.isArray(q.huaqing.sel)) q.huaqing.sel = ["weapon", "armor", "shoes"];
  var owned = {};
  MXQ_HQ_SLOTS.forEach(function (slot) {
    owned[slot] = char.gear.some(function (g) { return g.def === defs[slot]; });
  });
  q.huaqing.sel = q.huaqing.sel.filter(function (s) { return !owned[s]; });
  // 已擁有件數計入三件：揀少啲，其餘折現，唔會揀唔齊卡死 pending
  var ownedSlots = MXQ_HQ_SLOTS.filter(function (s) { return owned[s]; });
  var needPick = Math.max(0, 3 - ownedSlots.length);
  var cashSlots = ownedSlots.slice(0, 3);
  var cash = cashSlots.reduce(function (sum, s) { return sum + (GEAR_DEFS[defs[s]].sell || 0); }, 0);
  if (q.huaqing.sel.length > needPick) q.huaqing.sel = q.huaqing.sel.slice(0, needPick);
  if (!q.huaqing.sel.length && needPick > 0)
    q.huaqing.sel = MXQ_HQ_SLOTS.filter(function (s) { return !owned[s]; }).slice(0, needPick);
  var html = '<div class="mxQPickWrap"><div class="mxQPickTitle">華清珍寶套 · 自選三件</div>' +
    '<div class="mxQPickSub">五揀三，武器跟你而家把' + WEAPON_TYPES[currentWeaponType(char)].name +
    '，同階武器都計套裝件。已揀 <b id="mxQPickN">' + q.huaqing.sel.length + '</b>/' + needPick + ' 件' +
    (ownedSlots.length ? '（已擁有 ' + ownedSlots.length + ' 件計入三件' +
      (cash ? '，折現 ' + cash + ' 文' : '') + '）' : '') +
    '。未揀嘅之後去華清池玉娘買，或者做支線補（玉簪／香囊）。關閉唔會冇咗，返里正或者任務頁主線再開。</div>' +
    '<div class="mxQPickGrid">' + MXQ_HQ_SLOTS.map(function (slot) {
      var d = GEAR_DEFS[defs[slot]];
      var cur = equippedGear(char, slot);
      var curTxt = cur ? "而家：" + gearDisplayName(cur) : "而家：冇裝備";
      var sel = q.huaqing.sel.indexOf(slot) >= 0;
      return '<button type="button" class="mxQPickCard' + (sel ? " sel" : "") + (owned[slot] ? " owned" : "") +
        '" data-mxqpick="' + slot + '"' + (owned[slot] ? " disabled" : "") + '>' +
        '<span class="mxQPickName">' + escapeHtml(d.name) + (slot === "weapon" || slot === "armor" || slot === "shoes" ? ' <i>推薦</i>' : "") + "</span>" +
        '<span class="mxQPickMeta">' + MX15_SLOT_NAME[slot] + " · Lv." + d.lv + " · 商店價 " + d.price + " 文" + (owned[slot] ? " · 已擁有" : "") + "</span>" +
        '<span class="mxQPickStat">' + escapeHtml(mxQGearStatText(defs[slot])) + "</span>" +
        '<span class="mxQPickCur">' + escapeHtml(curTxt) + "</span></button>";
    }).join("") + "</div>" +
    '<div class="mxQPickFoot"><button type="button" class="mxPopBtn" data-mxqpickclose="1">遲啲再揀</button>' +
    '<button type="button" class="mxPopBtn primary" data-mxqpickok="1">確認領取</button></div></div>';
  var old = document.getElementById("mxQPick");
  if (old) old.remove();
  var box = document.createElement("div");
  box.id = "mxQPick";
  box.innerHTML = '<div class="mxQPickPanel mxPopPanel" style="display:block;top:auto;right:auto">' + html + "</div>";
  document.body.appendChild(box);
  box.addEventListener("click", function (e) {
    var card = e.target.closest && e.target.closest("[data-mxqpick]");
    if (card && !card.disabled) {
      var slot = card.getAttribute("data-mxqpick");
      var i = q.huaqing.sel.indexOf(slot);
      if (i >= 0) q.huaqing.sel.splice(i, 1);
      else if (q.huaqing.sel.length >= needPick) { showToast("已經揀齊，先取消一件", 2600); return; }
      else q.huaqing.sel.push(slot);
      persist();
      // 只更新卡片狀態，唔重建成個面板
      card.classList.toggle("sel", q.huaqing.sel.indexOf(slot) >= 0);
      var n = document.getElementById("mxQPickN");
      if (n) n.textContent = q.huaqing.sel.length;
      sfx("click");
      return;
    }
    if (e.target.closest && e.target.closest("[data-mxqpickclose]")) { box.remove(); persist(); return; }
    if (e.target.closest && e.target.closest("[data-mxqpickok]")) {
      if (q.huaqing.sel.length !== needPick) { showToast("要揀齊 " + needPick + " 件先領得（而家 " + q.huaqing.sel.length + " 件）", 3000); return; }
      if (char.gear.length + needPick > 30) { showToast("背包裝備位唔夠（" + char.gear.length + "/30），先賣走或者分解啲唔用嘅再嚟揀", 4200); return; }
      var names = [];
      q.huaqing.sel.forEach(function (slot) {
        var g = makeGear(defs[slot]);
        char.gear.push(g);
        names.push(GEAR_DEFS[defs[slot]].name);
        // 一鍵換上保護：強化 +3 以上、或者高階現裝（Lv.17+）唔自動換，唔靜靜換走高階裝
        var cur = equippedGear(char, slot);
        var curDef = cur ? GEAR_DEFS[cur.def] : null;
        if (!cur || ((cur.plus || 0) < 3 && (!curDef || (curDef.lv || 1) <= 16)))
          char.equipped[slot] = g.uid;
      });
      if (cash) char.silver += cash;
      q.huaqing.pending = false; q.huaqing.claimed = true; q.huaqing.sel = null;
      box.remove();
      sfx("quest");
      pushChat("[主線] 華清珍寶套自選到手：" + (names.length ? names.join("、") : "已擁有件數已夠") +
        (cash ? "，已擁有件折現 " + cash + " 文" : "") + "。未揀嘅去華清池玉娘買，或者支線補玉簪／香囊。");
      showToast("華清套到手" + (names.length ? "：" + names.join("、") : "") + (cash ? "，折現 " + cash + " 文" : ""), 5200);
      persist(); renderHud(); renderSkills();
    }
  });
}
// ---- 新功能引導 ----
var MXQ_GUIDES = [
  { id: "inner", name: "學內功", lv: 1, beta: true, desc: "月牙泉阿月傳《金鐘護體》，放一次先算學識。",
    unlock: function () { return char.quest.stage >= 14; },
    done: function () { return skillState("jinzhong").layer > 0 &&
      (char.quest.stage >= 16 || (MXQ_BETA && char.betaMainDone)); },
    steps: [["去鳴沙山月牙泉搵守泉人阿月", null], ["切去技能頁二，撳《金鐘護體》放一次", null], ["護體係第二條血，開打之前先開金鐘", null]] },
  { id: "craft", name: "打造", lv: 10, beta: true, desc: MXQ_BETA ? "鐵匠老魯教強化同組合鑲石。" : "鐵匠老魯教強化、組合鑲石、分解。",
    unlock: function () { return char.level >= 10; },
    done: function () { return char.craftQuest && char.craftQuest.stage >= 5; },
    steps: MXQ_BETA
      ? [["去蘭州城西南鐵匠鋪搵鐵匠老魯接引導", null], ["強化一件裝備到 +3（失敗唔碎裝）", null], ["組合鑲一粒石入裝備", null], ["返鐵匠鋪交任務領獎", null]]
      : [["去蘭州城西南鐵匠鋪搵鐵匠老魯接引導", null], ["強化一件裝備到 +3（失敗唔碎裝）", null], ["組合鑲一粒石，再分解一件唔用嘅裝備", null], ["返鐵匠鋪交任務領獎", null]] },
  { id: "recruit", name: "招募隊友", lv: 15, desc: "招賢館／隊伍頁招募江湖人出戰。",
    unlock: function () { return char.level >= 15; },
    done: function () { return m6().party.length >= 1; },
    steps: [["開選單去隊伍頁，睇招募名單同等級銀兩要求", "[data-tab='party']"], ["揀一位啱你武器同定位嘅隊友招募", null], ["出戰最多你加兩位，後備隨時換人", null]] },
  { id: "formation", name: "陣法", lv: 15, desc: "全隊入聚氣圈儲氣，同步撳掣放陣法技。",
    unlock: function () { return m6().party.length >= 1; },
    done: function () { return !!(char.mxQuest && char.mxQuest.formFired); },
    steps: [["隊伍頁揀一個陣法（唔使企陣位，冇被動加成）", "[data-tab='party']"], ["野外全隊留喺隊長聚氣圈內約 8 秒儲滿", null], ["陣法掣高亮，第一位撳掣開 3 秒窗口，全隊撳齊發動；NPC 會自動跟撳", null]] },
  { id: "duel", name: "比武", lv: 18, desc: "比武場贏一場，唔跌裝唔加惡名。",
    unlock: function () { return char.level >= 18; },
    done: function () { return m6().duel.wins >= 1; },
    steps: [["去鄭州比武場搵雷震，或者蘭州比武教頭", null], ["三局兩勝，唔准食藥，隊友唔入場", null], ["贏一場完成引導，排名分之後慢慢升", null]] },
  { id: "pk", name: "開紅＋洗名", lv: 1, desc: "開紅先打得江湖人，惡名高要洗名。",
    unlock: function () { return !!char.pkUnlocked; },
    done: function () { return (char.infamy || 0) < 20 && !!(char.mxQuest && char.mxQuest.pkDone); },
    steps: [["角色面板開紅掣，開紅後自己點選江湖人先鎖定（永不自動選）", "[data-tab='char']"], ["擊退一位江湖人，留意惡名上升", null], ["惡名 20 黃名、60 紅名；洗名丹／知府／安全區慢慢退到低過 20", null]] },
  { id: "guild", name: "幫會", lv: 30, desc: "Lv.30 + 10000 文創幫，每日任務同幫會商店。",
    unlock: function () { return char.level >= 30; },
    done: function () { return !!(m7().guild && m7().guild.name); },
    steps: [["隊伍頁幫會分頁，諗幫名同旗色", "[data-tab='party']"], ["Lv.30 + 10000 文創幫", null], ["每日打怪 10 隻領幫會任務獎，貢獻升幫會等級", null]] },
  { id: "team", name: "組隊邀請", lv: 1, desc: "撳線上人數邀請朋友組隊打怪。",
    unlock: function () { return true; },
    done: function () { return !!(char.mxQuest && char.mxQuest.teamDone); },
    steps: [["撳右上線上人數，開組隊彈窗（只顯示名）", null], ["撳朋友名旁邊組隊掣發邀請，對方 30 秒內接受", null], ["接受後傳送去隊長身邊，跟住隊長轉區；陣法同步撳都係呢隊", null]] }
];
function mxQGuideState(id) {
  var q = mxQ(); if (!q) return { state: "locked", step: 0 };
  if (!q.guide[id]) q.guide[id] = { state: "new", step: 0, seen: false };
  return q.guide[id];
}
function mxQGuideStatus(def) {
  var st = mxQGuideState(def.id);
  if (st.state === "done" || def.done()) return "done";
  if (!def.unlock()) return "locked";
  if (st.state === "skipped") return "skipped";
  if (st.state === "doing") return "doing";
  return "ready";
}
var mxQGuideActive = null;
function mxQStartGuide(id) {
  var def = MXQ_GUIDES.filter(function (g) { return g.id === id; })[0];
  if (!def) return;
  var st = mxQGuideState(id);
  st.state = "doing"; st.step = 0; st.seen = true;
  persist();
  mxQGuideActive = id;
  mxQRenderGuide();
}
function mxQRenderGuide() {
  var old = document.getElementById("mxQGuide");
  if (old) old.remove();
  document.querySelectorAll(".mxQHi").forEach(function (el) { el.classList.remove("mxQHi"); });
  if (!mxQGuideActive) return;
  var def = MXQ_GUIDES.filter(function (g) { return g.id === mxQGuideActive; })[0];
  var st = mxQGuideState(def.id);
  var step = def.steps[Math.min(st.step, def.steps.length - 1)];
  var last = st.step >= def.steps.length - 1;
  var box = document.createElement("div");
  box.id = "mxQGuide";
  box.innerHTML = '<div class="mxQGuideCard mxPopPanel" style="display:block;top:auto;right:auto">' +
    '<div class="mxQGuideTitle">新功能引導 · ' + escapeHtml(def.name) + '</div>' +
    '<div class="mxQGuideStep">第 ' + (st.step + 1) + "/" + def.steps.length + " 步</div>" +
    '<div class="mxQGuideText">' + escapeHtml(step[0]) + "</div>" +
    '<div class="mxQGuideFoot"><button type="button" class="mxPopBtn" data-mxqg="skip">跳過</button>' +
    (last
      ? '<button type="button" class="mxPopBtn primary" data-mxqg="finish">我做完咗，檢查</button>'
      : '<button type="button" class="mxPopBtn primary" data-mxqg="next">下一步</button>') +
    "</div></div>";
  document.body.appendChild(box);
  if (step[1]) {
    var target = document.querySelector(step[1]);
    if (target) { target.classList.add("mxQHi"); target.scrollIntoView({ block: "center" }); }
  }
  box.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-mxqg]");
    if (!btn) return;
    var act = btn.getAttribute("data-mxqg");
    if (act === "skip") {
      st.state = "skipped"; mxQGuideActive = null; persist(); mxQRenderGuide();
      showToast("引導已跳過，任務頁新功能隨時重做", 3200);
    } else if (act === "next") {
      st.step++; persist(); mxQRenderGuide();
    } else if (act === "finish") {
      if (def.done()) {
        st.state = "done"; mxQGuideActive = null; persist(); mxQRenderGuide();
        sfx("quest"); showToast("新功能引導完成：" + def.name, 4200);
        pushChat("[新功能] 引導完成：" + def.name + "。");
        if (typeof renderPanel === "function") renderPanel();
      } else {
        showToast("未真係用過一次喎：跟住最後一步做完先完成到", 4200);
      }
    }
  });
}
function mxQCheckGuideUnlocks() {
  if (!char || screen !== "game" || dead) return;
  // 開緊對話／面板／商店／打造／自選／引導卡唔搶畫面，等閂咗先彈（seen 未標，唔會唔見）
  if (typeof dlgOpen !== "undefined" && dlgOpen) return;
  if (typeof panelOpen !== "undefined" && panelOpen) return;
  if (typeof craftOpen !== "undefined" && craftOpen) return;
  if (mxQGuideActive || document.getElementById("mxQPick")) return;
  // 野外戰鬥唔彈：有怪激怒緊就等
  if (typeof monsters !== "undefined" && monsters.some(function (m) { return !m.dead && m.aggro; })) return;
  if (typeof isSafeHere === "function" && !isSafeHere()) return;
  for (var i = 0; i < MXQ_GUIDES.length; i++) {
    var def = MXQ_GUIDES[i];
    if (MXQ_BETA && !def.beta) continue;
    var st = mxQGuideState(def.id);
    if (!st.seen && def.unlock() && !def.done()) {
      st.seen = true; persist();
      // IIFE 鎖 def：睇幾耐先撳都開返啱嗰條，唔會變最後一條組隊引導
      (function (d) {
        openDialogue("新功能解鎖 · " + d.name, d.desc + "\n\n逐步引導帶你真用一次，可跳過，任務頁新功能隨時重做。",
          [{ label: "去試下", fn: function () { closeDialogue(); mxQStartGuide(d.id); } },
           { label: "遲啲先", ghost: true, fn: closeDialogue }]);
      })(def);
      return;
    }
  }
}
// ---- 支線：難度＋新增6條＋三條送裝 ----
var MXQ_SIDE_DIFF = { lz_flower: "易", ym_beacon: "中", zz_escort: "中", sl_spar: "中", kf_letter: "易",
  ts_herb: "中", bm_bell: "易", ndh_tide: "中" };
var MXQ_SIDE_GEAR = { hq_zan: "head_jadezan", zz_escort: "trinket_sachet", ndh_tide: "armor_bohai" };
(function mxQSideAdd() {
  if (typeof MX18_SIDE === "undefined") return;
  MX18_SIDE.forEach(function (d) { if (!d.diff) d.diff = MXQ_SIDE_DIFF[d.id] || "中"; });
  var add = [
    { id: "ms_lamp", name: "月牙泉嘅蘆葦燈", zone: "mingsha", lv: 11, giver: "守泉人阿月", color: "#2e7d74", diff: "中",
      intro: "月牙泉夜晚蘆葦燈唔亮，夜蝠就嚟。幫我去泉邊睇吓燈芯，再帶啲藥草嚟做燈油，好唔好？",
      steps: [
        { type: "investigate", zone: "mingsha", x: 1650, y: 845, label: "月牙泉畔", obj: "去月牙泉畔調查蘆葦燈", text: "燈芯俾蘆葦精啲孢子塞住，清理吓就得。阿月話藥草油可以防孢子。" },
        { type: "collect", zone: "mingsha", npc: "守泉人阿月", mat: "herb", n: 3, obj: "帶藥草 ×3 俾阿月做燈油", guide: "藥草：各地藥圃採藥。", text: "阿月點起蘆葦燈，泉面金光閃閃：「今晚夜蝠唔敢嚟啦，多謝你。」" }],
      reward: { silver: 1500, exp: 2200, skill: 30 } },
    { id: "taer_crow", name: "大金瓦殿嘅寒鴉", zone: "taer", lv: 14, giver: "知客僧慧明", color: "#c97b2d", diff: "中",
      intro: "大金瓦殿寒鴉成群，啄走供燈嘅酥油。施主幫忙去殿前睇吓，再帶啲強化石修返燈架。",
      steps: [
        { type: "investigate", zone: "taer", x: 1500, y: 800, label: "大金瓦殿前", obj: "去大金瓦殿前調查寒鴉", text: "寒鴉巢入面有發光嘅酥油燈芯，原來佢哋當寶物叼返巢。燈架亦俾啄鬆咗。" },
        { type: "collect", zone: "taer", npc: "知客僧慧明", mat: "enh1", n: 2, obj: "帶初級強化石 ×2 俾慧明修燈架", guide: "初級強化石：商店有售，打怪交懸賞都跌。", text: "慧明修好燈架，合十道謝：「寒鴉有靈，唔傷佢哋，燈架加固就好。」" }],
      reward: { silver: 2200, exp: 3400, skill: 40, mats: { luck_jade: 1 } } },
    { id: "hq_zan", name: "玉娘嘅飛霜殿", zone: "huaqing", lv: 17, giver: "珍寶商玉娘", color: "#c9557a", diff: "中",
      intro: "飛霜殿溫泉水位跌咗，我支玉簪又跌咗入泉眼。幫我去殿前睇吓水位，搵返玉簪——搵到就送俾你，襯你套華清裝。",
      steps: [
        { type: "investigate", zone: "huaqing", x: 1680, y: 1120, label: "飛霜殿前", obj: "去飛霜殿前調查溫泉水位同玉簪", text: "泉眼俾落葉塞住，水位先跌。清理落葉，玉簪喺泉底閃閃發光，完好無缺。" },
        { type: "talk", zone: "huaqing", npc: "珍寶商玉娘", obj: "返去向玉娘交差", text: "玉娘接過玉簪，笑住插返你頭上：「送俾你啦，華清珍寶套頭飾，襯晒。溫泉水位都返返嚟，多謝你。」" }],
      reward: { silver: 2600, exp: 4200, skill: 45 } },
    { id: "hh_tide", name: "河神廟嘅潮汛牌", zone: "huanghe", lv: 24, giver: "渡口船家老黃", color: "#2e6e8a", diff: "難",
      intro: "河神廟潮汛牌俾四鬼啲手下搬走咗，船家唔知潮汐好危險。廟喺東邊，潮汛牌喺廟後，你去查吓，再帶天蠶絲綁返塊牌？",
      steps: [
        { type: "investigate", zone: "huanghe", x: 1720, y: 470, label: "河神廟後", obj: "去河神廟後調查潮汛牌", text: "潮汛牌俾人綁喺廟柱後面，繩已經霉晒。要天蠶絲先綁得穩，潮汐刻度亦要重新校。" },
        { type: "collect", zone: "huanghe", npc: "渡口船家老黃", mat: "silk_thread", n: 2, obj: "帶天蠶絲 ×2 俾老黃綁潮汛牌", guide: "天蠶絲：分解綠、藍裝得嚟。", text: "老黃綁好潮汛牌，拍拍你膊頭：「廟後都俾你搵到，有膽識！船家以後睇潮汐就靠呢塊牌啦。」" }],
      reward: { silver: 6500, exp: 9000, skill: 110, mats: { enh2: 2 } } },
    { id: "ql_map", name: "地宮門嘅機關圖", zone: "qinling", lv: 28, giver: "守陵人老秦", color: "#6e3822", diff: "中",
      intro: "地宮門機關圖俾祭俑啲紙灰遮住，守陵人睇唔清邊度係陷阱。幫我去地宮門睇吓，再帶強化石加固警告牌。",
      steps: [
        { type: "investigate", zone: "qinling", x: 1780, y: 430, label: "地宮門外石碑", obj: "去地宮門調查機關圖", text: "機關圖刻喺石門邊，紙灰遮住一半。清理之後，陷阱位置一清二楚，警告牌就鬆咗。" },
        { type: "collect", zone: "qinling", npc: "守陵人老秦", mat: "enh2", n: 2, obj: "帶中級強化石 ×2 俾老秦加固警告牌", guide: "中級強化石：商店有售，交懸賞都跌。", text: "老秦加固好警告牌：「以後入陵嘅人唔會誤踩機關啦，多謝你。」" }],
      reward: { silver: 8000, exp: 13000, skill: 130, mats: { luck_jade: 2 } } },
    { id: "lm_carp", name: "奉先寺嘅鯉紋", zone: "longmen", lv: 33, giver: "石窟守僧", color: "#8c2b21", diff: "中",
      intro: "奉先寺石階鯉紋俾石猿磨花咗，香客成日跣腳。施主去寺前睇吓，再帶玉屑補返鯉紋防滑。",
      steps: [
        { type: "investigate", zone: "longmen", x: 1720, y: 420, label: "奉先寺石階", obj: "去奉先寺石階調查鯉紋", text: "鯉紋磨到平晒，石階又濕，難怪跣腳。玉屑粉溝石粉可以補返紋路。" },
        { type: "collect", zone: "longmen", npc: "石窟守僧", mat: "jade_shard", n: 1, obj: "帶玉屑 ×1 俾守僧補鯉紋", guide: "玉屑：分解紫裝得嚟。", text: "守僧補好鯉紋，合十道謝：「鯉躍龍門，紋路返嚟，香客行得穩啦。」" }],
      reward: { silver: 11000, exp: 20000, skill: 170, mats: { enh3: 1 } } }
  ];
  add.forEach(function (d) {
    if (!MX18_SIDE.some(function (x) { return x.id === d.id; })) MX18_SIDE.push(d);
  });
  MX18_SIDE.sort(function (a, b) { return a.lv - b.lv; });
})();
function mxQGrantSideGear(def) {
  var gearId = MXQ_SIDE_GEAR[def.id];
  if (!gearId) return;
  var q = mxQ();
  if (char.gear.some(function (g) { return g.def === gearId; })) {
    char.silver += GEAR_DEFS[gearId].sell;
    pushChat("[支線] 你已經有《" + GEAR_DEFS[gearId].name + "》，折現 " + GEAR_DEFS[gearId].sell + " 文。");
    return;
  }
  if (char.gear.length >= 30) {
    if (q.sideGearPending.indexOf(gearId) < 0) q.sideGearPending.push(gearId);
    pushChat("[支線] 背包滿咗，《" + GEAR_DEFS[gearId].name + "》暫存任務頁支線，清理背包後撳領取。");
    showToast("背包滿，支線裝備暫存任務頁", 4200);
    persist();
    return;
  }
  char.gear.push(makeGear(gearId));
  pushChat("[支線] 得到裝備《" + GEAR_DEFS[gearId].name + "》，入背包啦。");
  showToast("支線裝備到手：《" + GEAR_DEFS[gearId].name + "》", 4600);
  persist(); renderHud();
}
if (typeof mx18CompleteSide === "function") {
  var mxQOrigCompleteSide = mx18CompleteSide;
  mx18CompleteSide = function (def, choiceIdx) {
    var wasDone = mx18SideDone(def.id);
    var txt = mxQOrigCompleteSide(def, choiceIdx);
    if (!wasDone) mxQGrantSideGear(def);
    return txt;
  };
}
if (typeof mx18SideCardHtml === "function") {
  var mxQOrigSideCard = mx18SideCardHtml;
  mx18SideCardHtml = function (def) {
    var html = mxQOrigSideCard(def);
    var gearId = MXQ_SIDE_GEAR[def.id];
    var extra = '<div class="mxQSideMeta">' + mxChip("flag", "建議 Lv." + def.lv) +
      mxChip("boss", "難度：" + (def.diff || "中")) +
      (gearId ? mxChip("gem", "送裝備：《" + GEAR_DEFS[gearId].name + "》") : mxChip("coin", "獎勵：銀兩／經驗／技能點／材料")) +
      "</div>";
    return html.replace('<div class="mxBFoot">', extra + '<div class="mxBFoot">');
  };
}
// ---- 六類任務頁 ----
function mxQTabsHtml(cur) {
  var tabs = [["newbie", "新手", "quest"], ["feature", "新功能", "bolt"], ["main", "主線", "flag"],
    ["side", "支線", "party"], ["bounty", "懸賞", "bounty"], ["special", "特殊", "sun"]];
  if (MXQ_BETA) tabs = tabs.filter(function (t) { return ["newbie", "feature", "main", "side", "bounty", "special"].indexOf(t[0]) >= 0; });
  return mxPageHead("quest", "任務", "data-mxquesttab", tabs, cur,
    mxChip("char", "Lv." + char.level));
}
function mxQNewbieHtml() {
  var st = char.quest.stage;
  var steps = ["搵里正周伯接任務", "蘭州郊打小呆呆 5 隻", "交任務領 300 文", "免費學武器第一招",
    "搵演武使秦教頭", "沈掌櫃買第二招秘籍", "考演武學第二招", "向里正報喜", "睇懸賞榜", "打大呆呆 3 隻交任務畢業"];
  var stageStep = [0, 1, 2, 3, 4, 5, 5, 7, 8, 9];
  var cur = st >= 10 ? 10 : stageStep[Math.min(st, 9)];
  var html = mxQTabsHtml("newbie");
  html += '<div class="mx16Strip"><span class="k">新手</span><span>' +
    (st >= 10 ? "新手畢業啦，主線第三章 Lv.6 開。" : "跟住做，畢業先開主線第三章（Lv.6）。而家：" + escapeHtml(questText())) + "</span></div>";
  html += '<div class="mxBountyGrid" style="margin-top:calc(var(--u)*7px)">' + steps.map(function (name, i) {
    var state = i < cur ? "已完成 ✓" : i === cur ? "進行中" : "未到";
    return '<div class="mxBounty' + (i === cur ? " active" : "") + '"><div class="mxBTop">' +
      '<span class="mxBIco" style="background:#7a5a34">' + mxIcon("quest") + '</span><div>' +
      '<div class="mxBName">' + (i + 1) + ". " + escapeHtml(name) + '</div>' +
      '<div class="mxBMeta">' + state + "</div></div></div></div>";
  }).join("") + "</div>";
  return html;
}
function mxQFeatureHtml() {
  var html = mxQTabsHtml("feature");
  html += '<div class="mx16Strip"><span class="k">新功能</span><span>解鎖先彈引導卡，逐步高亮帶你真用一次。可跳過，呢度隨時重做。</span></div>';
  html += '<div class="mxBountyGrid" style="margin-top:calc(var(--u)*7px)">' +
    MXQ_GUIDES.filter(function (def) { return !MXQ_BETA || def.beta; }).map(function (def) {
      var status = mxQGuideStatus(def);
      var label = status === "done" ? "已完成 ✓" : status === "locked" ? "Lv." + def.lv + "／條件未到解鎖"
        : status === "skipped" ? "已跳過，可重做" : status === "doing" ? "引導進行中" : "可開始引導";
      return '<div class="mxBounty' + (status === "ready" || status === "doing" ? " active" : "") + '">' +
        '<div class="mxBTop"><span class="mxBIco" style="background:#31556e">' + mxIcon("bolt") + '</span><div>' +
        '<div class="mxBName">' + escapeHtml(def.name) + '</div><div class="mxBMeta">' + label + "</div></div></div>" +
        '<div class="mxBDesc">' + escapeHtml(def.desc) + "</div>" +
        (status !== "locked"
          ? '<div class="mxGuideLine"><button class="mxBtn primary" type="button" data-mxqguide="' + def.id + '">' +
            (status === "done" ? "重做引導" : "開始引導") + "</button></div>" : "") +
        "</div>";
    }).join("") + "</div>";
  return html;
}
function mxQMainCardsHtml() {
  var q = mxQ();
  var chapters = MXQ_BETA ? MXQ_CHAPTERS.slice(0, 1) : MXQ_CHAPTERS;
  var html = '<div class="mx16Strip"><span class="k">主線章節</span><span>硬門檻：未夠級灰掉，刷怪／懸賞／演武／試煉塔／刷裝強化升夠自動開。每段尾獎分段派。</span></div>';
  if (q.huaqing.pending && !q.huaqing.claimed)
    html += '<div class="mx16Strip"><span class="k">華清套</span><span>自選三件未領。</span>' +
      '<button class="mxBtn primary" type="button" data-mxqhqq="1">揀三件</button></div>';
  if (q.sideGearPending.length)
    html += '<div class="mx16Strip"><span class="k">支線裝備</span><span>暫存 ' + q.sideGearPending.length + ' 件（背包滿）。</span>' +
      '<button class="mxBtn primary" type="button" data-mxqclaimgear="1">領取</button></div>';
  html += '<div class="mxBountyGrid" style="margin-top:calc(var(--u)*7px)">' + chapters.map(function (c) {
    var state = mxQChapterState(c.id);
    var locked = state !== "done" && char.level < c.gate;
    var label = state === "done" ? "已完成 ✓" : locked
      ? "未開：建議 Lv." + c.gate + "（你 Lv." + char.level + "）"
      : state === "now" ? "進行中 · 建議 Lv." + c.gate + "（你 Lv." + char.level + "）" : "未到 · 建議 Lv." + c.gate;
    return '<div class="mxBounty' + (state === "now" && !locked ? " active" : "") + (locked ? " mxQLocked" : "") + '">' +
      '<div class="mxBTop"><span class="mxBIco" style="background:#8c2b21">' + mxIcon("flag") + '</span><div>' +
      '<div class="mxBName">' + escapeHtml(c.name) + '</div><div class="mxBMeta">' + label + "</div></div></div>" +
      '<div class="mxBDesc">Boss ' + escapeHtml(c.boss) + " 建議 Lv." + c.bossLv + " 先打。</div>" +
      (locked ? '<div class="mxGuideLine">' +
        '<button class="mxBtn" type="button" data-mxqgo="bounty">去懸賞</button>' +
        '<button class="mxBtn" type="button" data-mxqgo="special">演武／試煉塔</button>' +
        '<button class="mxBtn" type="button" data-mxqgo="feature">刷裝強化（打造）</button></div>' : "") +
      "</div>";
  }).join("") + "</div>";
  return html;
}
var mxQOrigQuestHtml = mxQuestHtml;
mxQuestHtml = function () {
  if (!char) return mxQOrigQuestHtml();
  mxQ();
  var tab = mxQuestTab;
  if (tab === "newbie") return mxQNewbieHtml();
  if (tab === "feature") return mxQFeatureHtml();
  // 舊分頁映射入六類
  var group = tab === "main" ? "main"
    : (tab === "side" || tab === "story" || tab === "other") ? "side"
    : tab === "bounty" ? "bounty"
    : (tab === "daily" || tab === "exam" || tab === "special") ? "special" : "main";
  if (tab === "special") mxQuestTab = "daily";
  var html = mxQOrigQuestHtml();
  mxQuestTab = tab;
  var doc = mx27Parse(html);
  var tabs = doc.querySelector(".mxPageHead .mxPageTabs");
  if (tabs) {
    var head = mxQTabsHtml(group);
    var headDoc = mx27Parse(head);
    var newTabs = headDoc.querySelector(".mxPageTabs");
    if (newTabs) tabs.innerHTML = newTabs.innerHTML;
  }
  var out = doc.innerHTML;
  if (group === "main") out += mxQMainCardsHtml();
  return out;
};
// 追蹤器：未夠級主動建議刷怪（支線追蹤優先唔變）
var mxQOrigQuestText = questText;
questText = function () {
  var t = mxQOrigQuestText();
  if (t && t.indexOf("支線") === 0) return t;
  var grind = mxQGrindText();
  if (grind && (!t || /未開/.test(t))) return grind;
  return t || grind;
};
// 陣法發動／組隊完成標記（引導真用一次判定）
if (typeof mxFormFire === "function") {
  var mxQOrigFormFire = mxFormFire;
  mxFormFire = function () {
    var r = mxQOrigFormFire.apply(this, arguments);
    var q = mxQ(); if (q) { q.formFired = true; persist(); }
    return r;
  };
}
document.addEventListener("click", function (e) {
  if (!char || !e.target.closest) return;
  var g = e.target.closest("[data-mxqguide]");
  if (g) { e.preventDefault(); setPanel(false); mxQStartGuide(g.getAttribute("data-mxqguide")); return; }
  var go = e.target.closest("[data-mxqgo]");
  if (go) { e.preventDefault(); mxQuestTab = go.getAttribute("data-mxqgo"); renderPanel(); return; }
  if (e.target.closest("[data-mxqhqq]")) { e.preventDefault(); setPanel(false); mxQOpenHuaqing(); return; }
  if (e.target.closest("[data-mxqclaimgear]")) {
    e.preventDefault();
    var q = mxQ();
    while (q.sideGearPending.length && char.gear.length < 30) {
      var gearId = q.sideGearPending.shift();
      if (!char.gear.some(function (x) { return x.def === gearId; })) char.gear.push(makeGear(gearId));
    }
    persist(); renderHud(); renderPanel();
    showToast(q.sideGearPending.length ? "背包仲係滿，剩 " + q.sideGearPending.length + " 件" : "支線裝備領齊", 3600);
  }
}, true);
// 開紅擊退標記：惡名變化時記低做過
setInterval(function () {
  if (!char) return;
  mxQ();
  if ((char.pkKills || 0) > 0 || (char.m6 && char.m6.pkKills > 0)) char.mxQuest.pkDone = true;
  var ts = (typeof window !== "undefined" && window.__mxTeamState) ? window.__mxTeamState() : null;
  if (ts && ts.inTeam && ts.peers >= 1) char.mxQuest.teamDone = true;
  mxQCheckGuideUnlocks();
}, 4000);
// 樣式：--u／tokens，零寫死 px 字體
(function mxQStyle() {
  var st = document.createElement("style");
  st.textContent =
    ".mxQLocked{opacity:.55;filter:grayscale(.6)}" +
    ".mxQSideMeta{display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap;margin-top:calc(var(--u)*6px)}" +
    "#mxQPick{position:fixed;inset:0;z-index:90;background:rgba(20,14,8,.55);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*14px)}" +
    ".mxQPickPanel{position:relative;display:block;top:auto;right:auto;width:min(calc(var(--u)*720px),94vw);max-height:92vh;overflow:auto;padding:calc(var(--u)*14px)}" +
    ".mxQPickTitle{font-size:calc(var(--u)*18px);font-weight:900}" +
    ".mxQPickSub{font-size:calc(var(--u)*12px);margin:calc(var(--u)*6px) 0 calc(var(--u)*10px)}" +
    ".mxQPickGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(var(--u)*150px),1fr));gap:calc(var(--u)*8px)}" +
    ".mxQPickCard{display:flex;flex-direction:column;gap:calc(var(--u)*4px);text-align:left;padding:calc(var(--u)*10px);border-radius:calc(var(--u)*10px);cursor:pointer;font-size:calc(var(--u)*12px)}" +
    ".mxQPickCard.sel{outline:calc(var(--u)*3px) solid #b03a24}" +
    ".mxQPickCard.owned{opacity:.5}" +
    ".mxQPickName{font-size:calc(var(--u)*15px);font-weight:900}.mxQPickName i{color:#b03a24;font-style:normal;font-size:calc(var(--u)*11px)}" +
    ".mxQPickMeta,.mxQPickCur{font-size:calc(var(--u)*11px);opacity:.8}" +
    ".mxQPickFoot{display:flex;gap:calc(var(--u)*8px);justify-content:flex-end;margin-top:calc(var(--u)*12px)}" +
    "#mxQGuide{position:fixed;left:50%;bottom:calc(var(--safeB,0px) + var(--u)*18px);transform:translateX(-50%);z-index:95;width:min(calc(var(--u)*430px),92vw)}" +
    ".mxQGuideCard{position:relative;display:block;top:auto;right:auto;padding:calc(var(--u)*12px)}" +
    ".mxQGuideTitle{font-size:calc(var(--u)*15px);font-weight:900}" +
    ".mxQGuideStep{font-size:calc(var(--u)*11px);opacity:.75;margin:calc(var(--u)*3px) 0}" +
    ".mxQGuideText{font-size:calc(var(--u)*13px)}" +
    ".mxQGuideFoot{display:flex;gap:calc(var(--u)*8px);justify-content:flex-end;margin-top:calc(var(--u)*10px)}" +
    ".mxQHi{outline:calc(var(--u)*3px) solid #b03a24!important;outline-offset:calc(var(--u)*2px)}";
  document.head.appendChild(st);
})();
window.__mxQ = {
  chapters: function () { return MXQ_CHAPTERS.map(function (c) { return { id: c.id, gate: c.gate, state: mxQChapterState(c.id), locked: mxQLocked(c.id) }; }); },
  grind: mxQGrindText,
  guides: function () { return MXQ_GUIDES.map(function (g) { return { id: g.id, status: mxQGuideStatus(g) }; }); },
  sideCount: function () { return MX18_SIDE.length; },
  state: function () { return char ? JSON.parse(JSON.stringify(mxQ())) : null; }
};
