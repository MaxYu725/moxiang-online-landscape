/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */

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
      ["exam", "《" + secondSkillDef().name + "》", secondQuestState().layer > 0 ? secondQuestState().layer + " 層" : secondQuestState().manual ? "0 層，未考" : "未買書", "#8c2b21"],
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
      (pending.length ? "考《" + pending[0].name + "》" : secondQuestState().layer < 5 ? "《" + secondSkillDef().name + "》升層" : "試煉塔衝層") +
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
      desc: g ? (g.taskClaimed ? "今日已領獎。" : "野外打怪 10 隻，領跟等級銀兩、技能點 80、高級強化石。去隊伍面板領。")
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
  var rewardPreview = ["", "約 300 文＋經驗", "約 900 文＋技能點 30＋藥", "約 6000 文＋技能點 80＋秘籍",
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
    (typeof mx90TransSrc === "function" && mx90TransSrc(sel)
      ? '<img src="' + mx90TransSrc(sel) + '" alt="" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" />'
      : "") +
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
var mxFormSel = null; // fx3-130 陣法詳情點選（唔等於已選用陣法）
mxPartyHtml = function () {
  var m = m6();
  var fst = (typeof mxFormState === "function") ? mxFormState() : null;
  var html = mxPageHead("party", "隊伍", "data-mxpartytab",
    [["formation", "陣法", "formation"], ["mates", "隊友", "party"],
     ["recruit", "招募", "plus"], ["guild", "幫會", "flag"]], mxPartyTab,
    mxChip("party", "出戰 " + (activeParty().length + 1) + "/3 人") +
    mxChip("formation", formationDef(fst ? fst.fid : m.formation).name +
      (fst && fst.phase === "ready" ? "就緒" : fst && fst.phase === "window" ? "同步撳掣" :
       fst && fst.parts.length >= 2 && fst.phase !== "blocked" ? "聚氣 " + Math.floor(fst.energy) + "%" : ""),
      fst && (fst.phase === "ready" || fst.phase === "window") ? "green" : "dim") +
    mxChip("coin", char.silver + " 文"));
  if (mxPartyTab === "formation") {
    // fx3-130 左邊改陣法詳情（大圖＋資料，圖文左右各半），唔再顯示
    // 規則長文/聚氣/圈內名單（聚氣睇右下陣掣）；撳陣卡切換詳情，
    // 詳情區「選用此陣」先真係換陣。
    var isGuestRoom = fst && fst.mode === "guest";
    if (!mxFormSel || !formationDef(mxFormSel)) mxFormSel = m.formation;
    var selDef = formationDef(mxFormSel);
    var selLocked = selDef.lvReq && char.level < selDef.lvReq;
    var selCurrent = m.formation === selDef.id;
    var leaderCurrent = fst && fst.fid === selDef.id;
    var stateText = selLocked ? "未解鎖 · 要 Lv." + selDef.lvReq + "（而家 Lv." + char.level + "）"
      : isGuestRoom ? (leaderCurrent ? "隊長陣法使用中" : selCurrent ? "你嘅陣法（隊伍用隊長嗰個）" : "已解鎖")
      : selCurrent ? "使用中" : "已解鎖";
    var detail = '<div class="mxFormDetail">' +
      '<div class="mxFormDetailArt">' +
        mxIconImg("formation", selDef.id, "large", "mxFormArt", selDef.icon) +
      "</div>" +
      '<div class="mxFormDetailTx"><div class="mxDetailScroll">' +
        // fx3-134：選用掣搬去陣名右邊同一行，同招式上格掣一致收細
        '<div class="mxDetailNameRow"><div class="mxFormDetailName">' + selDef.name + "</div>" +
        '<button class="mxBtn' + (selCurrent || selLocked ? "" : " primary") +
          ' mxFormUseBtn mxHeadBtn" type="button" data-formation="' + selDef.id + '"' +
          (selCurrent || selLocked ? " disabled" : "") + ">" +
          (selLocked ? "未解鎖" : selCurrent ? "使用中" : "選用此陣") + "</button></div>" +
        '<div class="mxFormDetailMeta">' +
          (selDef.lvReq ? "解鎖 Lv." + selDef.lvReq : "初始陣法") +
          " · " + stateText + "</div>" +
        '<div class="mxFormDetailDesc">' + escapeHtml(selDef.desc) + "</div>" +
        '<div class="mxFormDetailNote">全隊留喺隊長聚氣圈內儲滿，一齊撳右下陣法掣發動；' +
          "切換陣法冷卻 8 秒。" +
          (isGuestRoom ? "而家用緊隊長嘅陣法，你改自己陣法唔影響隊伍。" : "") + "</div></div>" +
      "</div></div>";
    html += '<div class="mxPartyTop">' + detail + "<div>" +
      '<div class="mxFormGrid">' + FORMATION_DEFS.map(function (f) {
        var locked = f.lvReq && char.level < f.lvReq;
        var selected = fst && fst.fid === f.id;
        return '<button class="mxFormCard' + (mxFormSel === f.id ? " sel" : "") +
          '" type="button" data-formsel="' + f.id + '" aria-pressed="' +
          String(mxFormSel === f.id) + '">' +
          '<span class="glyph">' + mxIconImg("formation", f.id, "small", "mxFormCardArt", f.icon) +
          '</span><span class="ftx"><span class="fname">' + f.name + "</span>" +
          '<span class="fdesc">' + escapeHtml(f.desc) + (locked ? "（未解鎖）" :
            selected ? (isGuestRoom ? " · 隊長陣法使用中" : " · 已選用") :
            m.formation === f.id ? " · 你嘅陣法（隊伍用隊長嗰個）" : "") + "</span></span></button>";
      }).join("") + "</div></div></div>";
    html += '<div class="mxPartyBar"><span class="lab">隊伍指令</span><span class="mxSubTabs">' +
      [["follow", "跟隨", "party"], ["attack", "攻擊", "atk"], ["stay", "待命", "shield"]].map(function (o) {
        return '<button class="mxSubTab" type="button" data-order="' + o[0] + '" aria-pressed="' +
          String(m.order === o[0]) + '">' + mxIcon(o[2]) + o[1] + "</button>";
      }).join("") + '</span><span class="sp"><span class="lab">自動輔助</span>' +
      '<button class="mxBtn' + (settings.autoNav ? " primary" : "") + '" type="button" data-auto="nav" ' +
      'title="自動行去任務目標／怪，自動選怪先揀任務目標、再揀最近怪；人手鎖定／頭目讓路，演武／比武／開紅停用，推搖桿即取消，江湖人永遠唔自動鎖定">' +
      mxIcon("nav") + "導航" + (settings.autoNav ? "開" : "關") + "</button>" +
      '<button class="mxBtn' + (settings.autoBattle ? " primary" : "") + '" type="button" data-auto="battle" ' +
      'title="野外普通怪自動普攻加放招，先揀任務目標、再揀最近怪；HUD 顯示狀態，冇動作自動重新搜敵，頭目／江湖人讓路，推搖桿接管">' +
      mxIcon("atk") + "戰鬥" + (settings.autoBattle ? "開" : "關") + "</button></span></div>" +
      '<div class="mxNote" style="margin-top:calc(var(--u)*5px)">跟隨：跟實你，怪埋身先還手，陣法就緒會主動入圈。攻擊：主動打你嘅目標同附近怪。待命：企定唔郁。醫者治療全隊；隊友倒下返安全區復活。</div>';
    return html;
  }
  if (mxPartyTab === "mates") {
    html += '<div class="mxSecT" style="margin-top:0">' + mxIcon("party") +
      "隊友（出戰 " + (activeParty().length + 1) + "/3 人連你 · 後備 " + benchParty().length + " 位 · 名冊 " + m.party.length + "/" + COMPANION_DEFS.length + "）</div>" +
      '<div class="mxNote" style="margin-bottom:calc(var(--u)*6px)">出戰最多3人包括自己：兩位隊友出戰，其餘做後備；名冊可招齊' + COMPANION_DEFS.length + '位江湖人。撳「上陣／落後備」換人，後備都有半經驗唔甩級。</div>';
    if (!m.party.length) html += '<div class="mxCard mxEmpty">未有隊友。去「招募」頁揀人，有隊友先聚到氣放陣法技。</div>';
    else {
      ensurePartyRuntime();
      html += '<div class="mxCompGrid">' + m.party.map(function (member) {
        var def = companionDef(member.id), rt = partyRuntime.members[member.id];
        var hpPct = rt ? Math.max(0, Math.round(rt.hp / companionMaxHp(member) * 100)) : 100;
        var el = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
        return '<div class="mxComp mxMateCard"><div class="mxCompTop">' + mxCompFace(def) +
          '<div style="min-width:0"><div class="mxCompName">' + escapeHtml(def.name) + " Lv." + member.lv +
          ' <span class="mxMateState' + (member.active ? " on" : "") + '">' +
          (member.active ? "出戰中" : "後備") + "</span></div>" +
          '<div class="mxCompMeta">' + mxIcon(mxRoleIcon(def.role)) + " " + mxRoleLab(def.role) + " · " +
          WEAPON_TYPES[def.weapon].name + (el ? " · " + el.name : "") + "<br>" + companionGearName(member) + "</div></div></div>" +
          '<div class="mxBar hp"><i style="width:' + hpPct + '%"></i></div>' +
          '<div class="mxCompMeta">' + (member.active ? "生命 " + hpPct + "%" : "後備休息中") +
          " · " + companionExpText(member) + "</div>" +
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
    return html;
  }
  if (mxPartyTab === "guild") {
    // fx3-121：幫會獨立子分頁，唔再埋喺隊友頁底摺疊組（11 位隊友時要碌幾版先搵到）
    html += '<div class="mxLegacy">' + m7GuildPanelHtml() + "</div>";
    return html;
  }
  // recruit grouped by role
  html += '<div class="mxPartyStrip"><span><span class="k">出戰</span> <span class="v">' + (activeParty().length + 1) +
    '/3 人</span></span><span><span class="k">陣法</span> <span class="v">' + formationDef(m.formation).name +
    '</span></span><span><span class="k">出戰隊友</span> <span class="v">' +
    (activeParty().length ? activeParty().map(function (mem) { return companionDef(mem.id).name; }).join("、") : "未有") +
    '</span></span><span><span class="k">後備</span> <span class="v">' +
    (benchParty().length ? benchParty().map(function (mem) { return companionDef(mem.id).name; }).join("、") : "未有") +
    '</span></span><span class="mxNote">出戰最多3人包括自己，出戰滿咗新人自動入後備，名冊可招齊全部江湖人；招募費一次性，醫者會幫你加血。</span></div>';
  if (m.party.length >= COMPANION_DEFS.length) html += '<div class="mxCard mxEmpty">名冊已滿（' + COMPANION_DEFS.length + '位江湖人已招齊：出戰2位＋其餘後備）。去「隊友」頁換人上陣。</div>';
  var recruitAnyCan = COMPANION_DEFS.some(function (def) {
    return !m.party.some(function (pp) { return pp.id === def.id; }) &&
      m.party.length < COMPANION_DEFS.length && char.level >= def.lvReq && char.silver >= def.cost;
  });
  ["dmg", "tank", "heal"].forEach(function (role) {
    var list = COMPANION_DEFS.filter(function (def) { return def.role === role; });
    if (!list.length) return;
    var canAny = list.some(function (def) {
      return !m.party.some(function (p) { return p.id === def.id; }) &&
        m.party.length < COMPANION_DEFS.length && char.level >= def.lvReq && char.silver >= def.cost;
    });
    var joinedN = list.filter(function (def) {
        return m.party.some(function (pp) { return pp.id === def.id; });
      }).length;
    html += mxGroup(mxRoleIcon(role), mxRoleLab(role),
        list.length + " 位" + (joinedN ? " · 已入隊 " + joinedN : ""),
      '<div class="mxCompGrid">' + list.map(function (def) {
        var joined = m.party.some(function (p) { return p.id === def.id; });
        var can = !joined && m.party.length < COMPANION_DEFS.length && char.level >= def.lvReq && char.silver >= def.cost;
        var el = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
        return '<div class="mxComp mxMateCard"><div class="mxCompTop">' + mxCompFace(def) +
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
  fxState: function () {
    return { queue: mxFxQueue.length,
      windups: mxFxWindups.map(function (w) {
        return { sid: w.sid, form: w.form, color: w.color, t: w.t, dur: w.dur, tier: w.tier };
      }),
      particles: particles.length, particleCap: mxFxCap(),
      effects: effects.map(function (e) { return e.kind + ":" + (e.form || ""); }),
      projectiles: projectiles.map(function (pr) {
        return { straight: !!pr.straight, hostile: !!pr.hostile, x: Math.round(pr.x), y: Math.round(pr.y) };
      }),
      weaponFx: MXFX_WEAPON,
      windupTimes: [1, 2, 3].map(function (tier) { return mxFxWindupTime({ tier: tier }); }) };
  },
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
      mxMatIconImg(it.id) + '</span><div style="min-width:0">' +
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
        ["回復", isMp ? "內力上限 25%" : "生命上限 18%"],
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
  if (bagWrap) {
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
    // fx3-92：尾隨嘅來源／圖鑑掣收入右詳情欄底，唔再獨佔一整行、唔阻 split
    while (tc.children.length > 1) {
      var extra = tc.children[1];
      extra.classList.add("mx92SrcRow");
      bagWrap.children[1].appendChild(extra);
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
  // fx3-131 招式新骨架（左詳情右列表）自己排好，唔好搬 DOM
  if (tc.querySelector(":scope > .mxSkillWrap2")) {
    tc.classList.add("mxSplitHost");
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
    while (tc.children.length > 1) {
      var sExtra = tc.children[1];
      sExtra.classList.add("mx92SrcRow");
      skillWrap.children[1].appendChild(sExtra);
    }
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
    "#panelBody .mxScroll, #panelBody .mxBagListCol, #panelBody .mxSkillListCol," +
    " #panelBody .mxSkillCardList"));
}
// fx3-131：捲動 key 用穩定 class token，唔好用成串 className——
// polish 之後加嘅 class（mx29FormFill 等）會令還原搵唔返，點選即捲返頂。
function mxScrollerKey13(el) {
  var toks = ["mxScroll", "mxBagListCol", "mxSkillListCol", "mxSkillCardList"];
  for (var i = 0; i < toks.length; i++)
    if (el.classList.contains(toks[i])) return toks[i];
  return el.className;
}
var mxOrigRenderPanel13 = renderPanel;
renderPanel = function () {
  var reset = mxScrollReset;
  var save = {};
  mxPanelScrollers13().forEach(function (el) {
    save[mxScrollerKey13(el)] = el.scrollTop;
  });
  if (Object.keys(save).length) mxScrollSave13[mxScrollKey || panelTab] = save;
  mxOrigRenderPanel13();
  mxFixPanelLayout13();
  var restore = reset ? null : mxScrollSave13[mxScrollKey || panelTab];
  mxPanelScrollers13().forEach(function (el) {
    var v = restore && restore[mxScrollerKey13(el)] ? restore[mxScrollerKey13(el)] : 0;
    el.scrollTop = v;
    if (v > 0) requestAnimationFrame(function () {
      // 圖懶載入後高度先定；若仍停喺頂（俾 clamp），補還原一次
      if (el.isConnected && el.scrollTop === 0) el.scrollTop = v;
    });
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
  var sparExprId = typeof mxExprIdForName === "function" ? mxExprIdForName(hero.name) : null;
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
  if (sparExprId) {
    mxExprSet(sparExprId, won ? "堅定" : "微笑");
    openDialogue(hero.name, won
      ? "佢抱拳：「好身手，輸得心服。點到即止，唔加惡名。」"
      : "佢收手微笑：「點到即止，你已經好勁。休養吓再嚟。」",
      [{ label: "告辭", fn: closeDialogue }]);
  }
}
var mxOrigDamageMonster15 = damageMonster;
damageMonster = function (m, raw, aoe, opts) {
  if (m && m.spar && mxSparHero === m && m.hp < m.maxHp * 0.42) { mxEndSpar(true); return; }
  mxOrigDamageMonster15(m, raw, aoe, opts);
  if (m && m.spar && mxSparHero === m && !m.dead && m.hp < m.maxHp * 0.35) mxEndSpar(true);
};
var mxOrigDamagePlayer15 = damagePlayer;
damagePlayer = function (raw, opts) {
  if (mxSparHero && char && char.hp < derived(char).maxHp * 0.3) {
    char.hp = Math.max(char.hp, derived(char).maxHp * 0.35);
    mxEndSpar(false);
    return;
  }
  mxOrigDamagePlayer15(raw, opts);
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
        mxExprSet(hero.name, "堅定");
        openDialogue(hero.name, "「" + WEAPON_TYPES[hero.weapon].name + "要訣在於出手前先睇對方肩膊。」你聽完若有所悟，技能點 +" +
          skill + "，" + WEAPON_TYPES[hero.weapon].name + "熟練提升，好感 +1。",
          [{ label: "多謝指教", fn: closeDialogue }]);
      } },
    { label: "贈禮（金瘡藥 ×1，好感 +1）", disabled: char.potions <= 0, fn: function () { mxHeroGift(hero, "potion"); } },
    { label: "贈禮（500 文，好感 +1）", disabled: char.silver < 500, fn: function () { mxHeroGift(hero, "silver"); } },
    { label: "告辭", ghost: true, fn: closeDialogue }
  ];
  mxExprSet(hero.name, char.pkMode ? "戒備" : "平靜");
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
  mxExprSet(hero.name, back ? "大笑" : "微笑");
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
  box.innerHTML = "<summary>本輪平衡調整（batch3b-30 數值節奏）</summary>" +
    "<table>" +
    "<tr><td>原則</td><td>唔削已有裝備、銀兩、技能點；只調未來產出同消耗出口。</td></tr>" +
    "<tr><td>升級</td><td>經驗曲線拉長：每級同級擊殺約 Lv.10 24隻、Lv.20 35隻、Lv.30 47隻、Lv.40 55隻、Lv.50 65隻；主線一章約本級 25–32% 經驗，唔再一交連升。唔跌級、唔扣已有經驗。</td></tr>" +
    "<tr><td>金錢</td><td>怪掉銀約 ×1.7–2.0（取消舊後期下調）、重複跌裝折現、後期地圖補跌裝表、每日/幫會獎勵跟等級；每級收入夠買藥學招儲招募，中高級石同招募費加價做目標。</td></tr>" +
    "<tr><td>怪強度</td><td>同級怪血/攻上調（普攻約 6–10 下、承傷約血池 5%/下）；等級壓制：越5級打佢約 ×0.63、佢打你約 ×1.4，越10級約 ×0.40／×2.0，基本打唔郁。演武/比武/切磋豁免壓制。</td></tr>" +
    "<tr><td>懸賞</td><td>獎勵經驗=擊殺經驗×0.55、獎勵銀=擊殺掉銀×1.25，連殺怪約純刷怪 1.55 倍效率；交榜送石/跌裝不變。</td></tr>" +
    "<tr><td>隊友/藥</td><td>隊友經驗需求跟玩家新曲線（32%），超額經驗照舊逐級兌換唔削；金瘡藥回生命上限 18%、回氣丹回內力上限 25%，藥價不變。</td></tr>" +
    "<tr><td>攻擊節奏</td><td>招式特效 v3：六武器距離／普攻間隔／傷害倍率——拳 80/0.70秒/0.83、劍 94/0.85秒/0.94、刀 100/1.02秒/1.07、槍 138/0.98秒/0.96、暗器 290/0.80秒/0.84、弓 340/1.05秒/0.97；技能前搖分階 0.15/0.25/0.35 秒再乘武器倍率（暗器×0.7、拳×0.75、劍×0.85、槍×1.05、弓×1.15、刀×1.3）。招式層數每層傷害 +3.5%（滿 10 層 +35%），腳下光環隨層數漸亮；真技傷害再 +45%，金紅雙環、全屏閃光、衝擊波同大字演出。普通怪／Boss 攻擊節奏維持調慢版。</td></tr>" +
    "<tr><td>模擬對照</td><td>基準：刀客 5力1體、合等級裝備、普攻三連平均；收入係怪掉銀/小時（Lv.10 以 150 殺/時、Lv.20–30 以 220 殺/時、Lv.40–50 以 200 殺/時計，懸賞循環每殺總收入約再 ×2.25，未計往返）。<br>" +
    "Lv.10：每級擊殺 2.4→24 隻；收入 10,200→19,380 文/時；越5級 3.9下/承傷4.0%→18.0下/14.0%；越10級 7.7下/7.1%→40.4下/34.0%。<br>" +
    "Lv.20：每級擊殺 1.4→35 隻；收入 52,800→89,760 文/時；越5級 5.1下/2.6%→15.7下/12.5%；越10級 5.8下/3.5%→28.3下/22.6%。<br>" +
    "Lv.30：每級擊殺 1.9→47 隻；收入 61,600→133,980 文/時；越5級 7.1下/2.1%→16.5下/11.8%；越10級 11.0下/3.2%→33.6下/22.8%。<br>" +
    "Lv.40：每級擊殺 1.9→55 隻；收入 107,900→307,100 文/時；越5級 10.0下/2.3%→18.9下/12.6%；越10級 11.9下/3.0%→34.3下/22.2%。<br>" +
    "Lv.50：每級擊殺 2.2→65 隻；收入 178,750→522,500 文/時；越5級 11.2下/1.5%→20.2下/10.1%；越10級 11.2下/1.5%→31.5下/15.9%。</td></tr>" +
    "<tr><td>五行</td><td>相剋 +15%→+18%，被剋 -10%→-12%；目標框會提示邊種屬性剋佢。</td></tr>" +
    "<tr><td>頭目</td><td>血約 ×1.15–1.4、攻約 ×1.7，要走位食藥；試煉塔內倍率收窄，塔難度約維持舊水平。</td></tr>" +
    "<tr><td>比武</td><td>新增三位後期對手（Lv.42/47/52），後期對手生命/攻擊曲線提升。</td></tr>" +
    "<tr><td>試煉塔</td><td>塔內怪倍率收窄抵銷怪表上調，難度約維持舊水平；每層銀 1200+層數×900、經驗約該層等級需求 6%；每日首清 +3000 文、每週 10 層 +18000 文。</td></tr>" +
    "<tr><td>幫會/BOSS</td><td>幫會每日銀兩跟等級（1500+等級×150）；世界 BOSS 血攻跟新曲線，首殺獎不變。</td></tr>" +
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
var mx16Trail = [], mx16TrailAt = 0; // fx3-124 合擊充能移除，連擊保留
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
    // 試煉塔蓄力重擊鋸齒圈由 mxTeleDraw 畫（輪廓＝判定），呢度唔再畫橢圓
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

// ---- 3. 戰鬥手感：命中停頓／震屏／連擊（合擊已移除，陣法技見下）----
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
  mx16ComboPill();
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
damagePlayer = function (raw, opts) {
  var hpBefore = char ? char.hp : 0;
  var out = mx16OrigDamagePlayer(raw, opts);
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
// ================= fx3-124 陣法大改第一期「陣法試點」 =================
// 合擊移除、陣位/被動取消。新規則（用戶定案）：全隊存活隊友留喺隊長聚氣圈
// （半徑 260）內約 8 秒儲滿 → 陣法技掣高亮 → 第一位撳掣開 3 秒同步窗口 →
// 全隊窗口內撳齊先發動；逾時失敗、能量清零重新儲蓄，冇額外懲罰。
// 單機 NPC 按好感 0.6–1.2 秒自動跟撳（存活＋圈內保證）；真人房房主判定，
// 客人位置延遲寬容 +40（判定半徑 300），客人撳掣經 formtap 送意圖。
var MX_FORM_CHARGE_T = 8, MX_FORM_WINDOW_T = 3, MX_FORM_GUEST_TOL = 40;
var mxForm = { phase: "idle", energy: 0, fid: "snake", parts: [], leader: null,
  inCount: 0, windowT: 0, outT: 0, reason: "", result: "", resultT: 0,
  mode: "solo", bcastT: 0, npcDelay: {}, readyToasted: false, btnCache: "" };
function mxFormNet() { return (typeof MX_FORM_NET !== "undefined" && MX_FORM_NET) ? MX_FORM_NET : null; }
function mxFormState() { return mxForm; }
function mxFormBlockedReason() {
  if (!char) return "未入遊戲";
  if (zone === "arena") return "演武場唔聚氣";
  if (typeof mxSInst !== "undefined" && mxSInst) return "茶館／社交內景唔聚氣";
  if (typeof duelState !== "undefined" && duelState) return "比武期間唔聚氣";
  if (typeof examState !== "undefined" && examState) return "考試期間唔聚氣";
  if (isSafeHere()) return "安全區唔聚氣，去野外先儲到";
  return "";
}
// 參與者（權威端：單機/房主自己計；客人用房主廣播鏡像）
function mxFormParticipants() {
  var net = mxFormNet();
  if (net && net.roomStarted()) {
    mxForm.mode = net.isHost() ? "host" : "guest";
    if (!net.isHost()) return null; // 客人唔自己計
    var parts = [{ id: "me", name: char.name, x: player.x, y: player.y,
      atk: derived(char).atk, kind: "me", tapped: false }];
    net.peers().forEach(function (p) {
      if (p.away || p.dead || p.zone !== zone) return;
      parts.push({ id: p.id, name: p.name, x: p.tx, y: p.ty,
        atk: p.atk || 0, kind: "peer", tapped: false });
    });
    return parts;
  }
  mxForm.mode = "solo";
  if (!char || !char.m6) return [];
  ensurePartyRuntime();
  var out = [{ id: "me", name: char.name, x: player.x, y: player.y,
    atk: derived(char).atk, kind: "me", tapped: false }];
  activeParty().forEach(function (member) {
    var rt = partyRuntime.members[member.id];
    if (!rt || rt.hp <= 0) return;
    var def = companionDef(member.id);
    out.push({ id: "npc:" + member.id, name: def ? def.name : member.id,
      x: rt.x, y: rt.y, atk: companionAtk(member), kind: "npc", tapped: false });
  });
  return out;
}
function mxFormReset(why) {
  mxForm.phase = "idle"; mxForm.energy = 0; mxForm.windowT = 0;
  mxForm.outT = 0; mxForm.npcDelay = {}; mxForm.readyToasted = false;
  mxForm.parts.forEach(function (p) { p.tapped = false; });
  if (why) mxForm.reason = why;
  mxFormBtn();
}
function mxFormOnFormationChanged() {
  // 變陣唔清能量（聚氣係全隊默契），但就緒/窗口中變陣要重新儲，防臨門換技
  if (mxForm.phase === "ready" || mxForm.phase === "window") {
    mxFormReset("變陣要重新聚氣");
    showToast("變陣要重新聚氣", 2600);
  }
  var net = mxFormNet();
  if (net && net.roomStarted() && net.isHost()) mxFormBroadcast(true);
  mxFormBtn();
}
function mxFormBroadcast(force) {
  var net = mxFormNet();
  if (!net || !net.roomStarted() || !net.isHost()) return;
  net.broadcastState({
    fid: mxForm.fid, phase: mxForm.phase, energy: Math.round(mxForm.energy),
    windowT: Math.round(mxForm.windowT * 10) / 10, reason: mxForm.reason,
    result: mxForm.resultT > 0 ? mxForm.result : "",
    leader: { x: Math.round(player.x), y: Math.round(player.y) },
    parts: mxForm.parts.map(function (p) {
      return { id: p.id === "me" ? net.myId() : p.id, name: p.name,
        inRing: !!p.inRing, tapped: !!p.tapped };
    })
  });
}
// 客人收到房主狀態鏡像
function mxFormNetState(m) {
  var net = mxFormNet();
  if (!net || net.isHost()) return;
  mxForm.mode = "guest";
  mxForm.fid = m.fid || mxForm.fid;
  mxForm.phase = m.phase || "idle";
  mxForm.energy = Math.max(0, Math.min(100, +m.energy || 0));
  mxForm.windowT = +m.windowT || 0;
  mxForm.reason = m.reason || "";
  mxForm.leader = m.leader || null;
  mxForm.parts = (m.parts || []).map(function (p) {
    return { id: p.id, name: p.name, inRing: !!p.inRing, tapped: !!p.tapped,
      kind: p.id === net.myId() ? "me" : "peer" };
  });
  mxForm.inCount = mxForm.parts.filter(function (p) { return p.inRing; }).length;
  if (m.result && m.result !== mxForm.result) {
    mxForm.result = m.result; mxForm.resultT = 2.6;
    if (m.result === "fail") {
      showToast("陣法同步失敗：有人未撳掣，能量清零重新聚氣", 3600);
      sfx("hurt");
    }
  }
  mxFormBtn();
}
function mxFormNetReset(why) {
  if (mxForm.mode === "guest" || why) mxFormReset(why || "");
}
function mxFormFail(why) {
  mxForm.energy = 0; mxForm.phase = "charging"; mxForm.windowT = 0;
  mxForm.outT = 0; mxForm.npcDelay = {}; mxForm.readyToasted = false;
  mxForm.parts.forEach(function (p) { p.tapped = false; });
  mxForm.result = "fail"; mxForm.resultT = 2.6;
  addFloater(player.x, player.y - 130, "陣法同步失敗", "#ff8a7a", 26);
  showToast("陣法同步失敗：" + (why || "有人未喺 3 秒內撳掣") + "，能量清零重新聚氣", 3800);
  pushChat("[陣法] 同步撳掣失敗，能量清零，要重新聚氣。");
  sfx("hurt");
  mxFormBroadcast(true);
  mxFormBtn();
}
function mxFormTap(id) {
  // 權威端（單機/房主）處理一吓撳掣；id = "me" / "npc:xx" / 客人 id
  if (mxForm.phase !== "ready" && mxForm.phase !== "window") return false;
  var part = null;
  mxForm.parts.forEach(function (p) { if (p.id === id) part = p; });
  if (!part || part.tapped) return false;
  if (!part.inRing) {
    if (id === "me") showToast("要入返聚氣圈先撳得陣法技", 2600);
    return false;
  }
  part.tapped = true;
  sfx("click");
  if (mxForm.phase === "ready") {
    mxForm.phase = "window";
    mxForm.windowT = MX_FORM_WINDOW_T;
    // 單機 NPC 自動跟撳：好感越高越快 0.6–1.2 秒（用戶定案，唔玩隨機失敗）
    mxForm.npcDelay = {};
    mxForm.parts.forEach(function (p) {
      if (p.kind !== "npc") return;
      var favor = mx16Comp(p.id.slice(4)).favor;
      mxForm.npcDelay[p.id] = 1.2 - (favor / 100) * 0.6;
    });
    var waiting = mxForm.parts.filter(function (p) { return !p.tapped; })
      .map(function (p) { return p.name; }).join("、");
    showToast(formationDef(mxForm.fid).name + "：等" + waiting + "喺 3 秒內撳掣！", 3200);
  }
  mxFormBroadcast(true);
  mxFormBtn();
  if (mxForm.parts.length >= 2 && mxForm.parts.every(function (p) { return p.tapped; }))
    mxFormFire();
  return true;
}
function mxFormPlayerTap() {
  if (dead || !char) return;
  var net = mxFormNet();
  if (mxForm.phase !== "ready" && mxForm.phase !== "window") {
    var miss = mxForm.parts.filter(function (p) { return !p.inRing; })
      .map(function (p) { return p.name; });
    showToast(mxForm.reason || (miss.length
      ? "等" + miss.join("、") + "入返聚氣圈先儲到氣（而家 " +
        Math.floor(mxForm.energy) + "%）"
      : "陣法聚氣中 " + Math.floor(mxForm.energy) +
        "%：全隊留喺圈內儲滿先撳得"), 2800);
    return;
  }
  if (net && net.roomStarted() && !net.isHost()) { net.sendTap(); return; }
  mxFormTap("me");
}
function mxFormTick(dt) {
  if (!char) return;
  if (mxForm.resultT > 0) mxForm.resultT -= dt;
  var net = mxFormNet();
  if (net && net.roomStarted() && !net.isHost()) {
    // 客人：鏡像倒數本地行，狀態以房主廣播為準
    if (mxForm.phase === "window") mxForm.windowT = Math.max(0, mxForm.windowT - dt);
    mxFormBtn();
    return;
  }
  mxForm.fid = (char.m6 && char.m6.formation) || "snake";
  var prevTapped = {};
  mxForm.parts.forEach(function (p) { if (p.tapped) prevTapped[p.id] = true; });
  var parts = mxFormParticipants() || [];
  parts.forEach(function (p) { p.tapped = !!prevTapped[p.id]; });
  mxForm.parts = parts;
  mxForm.leader = { x: player.x, y: player.y };
  var radius = (typeof MX_FORM_RADIUS !== "undefined" ? MX_FORM_RADIUS : 260);
  parts.forEach(function (p) {
    var tol = p.kind === "peer" ? MX_FORM_GUEST_TOL : 0;
    p.inRing = Math.hypot(p.x - player.x, p.y - player.y) <= radius + tol;
  });
  mxForm.inCount = parts.filter(function (p) { return p.inRing; }).length;
  var blocked = dead ? "倒下咗，陣法散咗" : mxFormBlockedReason();
  if (parts.length < 2) {
    if (mxForm.phase === "window") { mxFormFail("隊友離開咗"); return; }
    mxForm.phase = "blocked";
    mxForm.reason = mxForm.mode === "host"
      ? "等真人隊友入隊同區先聚到氣" : "單人唔聚氣：帶出戰隊友（或組真人隊）先放得陣法技";
    mxForm.energy = 0; mxForm.readyToasted = false;
    parts.forEach(function (p) { p.tapped = false; });
  } else if (blocked) {
    if (mxForm.phase === "window") { mxFormFail(blocked); return; }
    mxForm.phase = "blocked"; mxForm.reason = blocked;
    mxForm.outT += dt;
    if (mxForm.outT > 2) mxForm.energy = Math.max(0, mxForm.energy - 10 * dt);
    if (mxForm.energy < 100) mxForm.readyToasted = false;
    parts.forEach(function (p) { p.tapped = false; });
  } else if (mxForm.phase === "window") {
    mxForm.reason = "";
    mxForm.windowT -= dt;
    // NPC 跟撳倒數（圈外等入圈先撳，companionTick 會主動靠攏）
    Object.keys(mxForm.npcDelay).forEach(function (id) {
      mxForm.npcDelay[id] -= dt;
      if (mxForm.npcDelay[id] <= 0) {
        var p = parts.filter(function (q) { return q.id === id; })[0];
        if (p && !p.tapped && p.inRing) { delete mxForm.npcDelay[id]; mxFormTap(id); }
        else if (!p) delete mxForm.npcDelay[id];
      }
    });
    if (mxForm.phase !== "window") return; // 已發動
    if (mxForm.windowT <= 0) {
      var missing = parts.filter(function (p) { return !p.tapped; })
        .map(function (p) { return p.name; }).join("、");
      mxFormFail(missing + "未撳掣");
      return;
    }
  } else {
    mxForm.reason = "";
    var allIn = mxForm.inCount >= parts.length;
    if (allIn) {
      mxForm.outT = 0;
      if (mxForm.energy < 100)
        mxForm.energy = Math.min(100, mxForm.energy + 100 / MX_FORM_CHARGE_T * dt);
    } else {
      mxForm.outT += dt;
      if (mxForm.outT > 2) mxForm.energy = Math.max(0, mxForm.energy - 10 * dt);
    }
    if (mxForm.energy >= 100) {
      mxForm.phase = "ready";
      if (!mxForm.readyToasted) {
        mxForm.readyToasted = true;
        var def = formationDef(mxForm.fid);
        addFloater(player.x, player.y - 140, def.name + "就緒！全隊撳掣", "#8fe388", 26);
        showToast(def.name + "聚氣完成：全隊一齊撳陣法技掣（第一下開 3 秒窗口）", 3600);
        sfx("quest");
        mxFormBroadcast(true);
      }
    } else {
      mxForm.phase = "charging";
      mxForm.readyToasted = false;
      parts.forEach(function (p) { p.tapped = false; });
    }
  }
  if (mxForm.mode === "host") {
    mxForm.bcastT -= dt;
    if (mxForm.bcastT <= 0) { mxForm.bcastT = 0.25; mxFormBroadcast(false); }
  }
  mxFormBtn();
}
// ---- 陣技發動（權威端計傷害；客人收 formfire 只套 buff/特效）----
function mxFormFire() {
  var fid = mxForm.fid, def = formationDef(fid);
  var t = target && !target.dead && target.hp > 0 ? target : null;
  var fv = facingVec();
  var angle = t ? Math.atan2(t.y - player.y, t.x - player.x) : Math.atan2(fv[1], fv[0]);
  mxForm.energy = 0; mxForm.phase = "charging"; mxForm.windowT = 0;
  mxForm.outT = 0; mxForm.npcDelay = {}; mxForm.readyToasted = false;
  mxForm.parts.forEach(function (p) { p.tapped = false; });
  mxForm.result = "success"; mxForm.resultT = 2.6;
  addFloater(player.x, player.y - 150, def.name + "！", def.color || "#ffd94a", 30);
  pushChat("[陣法] " + def.name + "發動：" + def.desc + "。");
  sfx("skill");
  if (settings.screenShake) mx16Shake = Math.max(mx16Shake, 6);
  // 單機：成功發動出戰隊友好感 +1（取代舊合擊好感來源）
  if (mxForm.mode === "solo") {
    activeParty().forEach(function (member) {
      var rt = partyRuntime.members[member.id];
      if (!rt || rt.hp <= 0) return;
      var c = mx16Comp(member.id);
      c.favor = Math.min(100, c.favor + 1);
    });
    pushChat("[陣法] 全隊默契加深，出戰隊友好感 +1。");
  }
  var net = mxFormNet();
  if (net && net.roomStarted() && net.isHost())
    net.broadcastFire({ fid: fid, x: Math.round(player.x), y: Math.round(player.y),
      angle: Math.round(angle * 100) / 100 });
  mxFormApplySkill(fid, angle, false);
  mxFormBroadcast(true);
  persist(); mxFormBtn(); renderHud();
}
function mxFormNetFire(m) {
  // 客人：套自己 buff/特效，傷害由房主判定廣播（唔另開收益路徑）
  var def = formationDef(m.fid);
  mxForm.energy = 0; mxForm.phase = "charging"; mxForm.windowT = 0;
  mxForm.parts.forEach(function (p) { p.tapped = false; });
  mxForm.result = "success"; mxForm.resultT = 2.6;
  addFloater(player.x, player.y - 150, def.name + "！", def.color || "#ffd94a", 30);
  pushChat("[陣法] " + def.name + "發動：" + def.desc + "。");
  sfx("skill");
  mxFormApplySkill(m.fid, +m.angle || 0, true, m);
  mxFormBtn(); renderHud();
}
function mxFormPartyPower() {
  var power = derived(char).atk;
  mxForm.parts.forEach(function (p) {
    if (p.kind !== "me") power += (p.atk || 0) * 0.8;
  });
  return power;
}
function mxFormTargets() {
  // 江湖人永不自動選：只有開紅＋手動鎖定嗰位先入陣技範圍
  return monsters.filter(function (m) {
    if (!m || m.dead) return false;
    if (m.duelist || m.arena || m.spar) return false;
    if (m.hero || m.type === "jianghu" || m.type === "hero")
      return !!(char.pkMode && target === m);
    return true;
  });
}
function mxFormApplySkill(fid, angle, remote, fireMsg) {
  var def = formationDef(fid), color = def.color || "#ffd94a";
  var d = derived(char);
  var lx = remote && fireMsg ? fireMsg.x : player.x;
  var ly = remote && fireMsg ? fireMsg.y : player.y;
  // 全隊視覺：每位參與者身邊一圈陣光（客人用自己位置＋房主位置）
  mxFxReleaseAt(player.x, player.y - 34, "zone", color, angle, 150, null, null, true, false);
  if (remote) mxFxReleaseAt(lx, ly - 34, "zone", color, angle, 220, null, null, true, false);
  if (!remote) mxForm.parts.forEach(function (p) {
    if (p.kind !== "me")
      mxFxReleaseAt(p.x, p.y - 34, "shield", color, 0, 72, null, null, false, false);
  });
  var power = mxFormPartyPower();
  if (fid === "four") {
    buffs.formFour = 5;
    char.shield = Math.max(char.shield, derived(char).maxSh * 0.6);
    addFloater(player.x, player.y - 112, "四象護體 · 減傷25% 5秒", color, 21);
    mxFormNpcBuff(function (rt) { rt.formGuard = 0.75; rt.formGuardT = 5; });
  } else if (fid === "dizai") {
    buffs.formDizai = 4;
    char.shield = Math.max(char.shield, derived(char).maxSh * 0.6);
    addFloater(player.x, player.y - 112, "地載霸體 · 減傷40% 4秒", color, 21);
    mxFormNpcBuff(function (rt) { rt.formGuard = 0.6; rt.formGuardT = 4; });
  } else if (fid === "bagua") {
    var mpGain = Math.round(d.maxMp * 0.3);
    char.mp = Math.min(d.maxMp, char.mp + mpGain);
    if (typeof skillCd !== "undefined")
      Object.keys(skillCd).forEach(function (k) { if (skillCd[k] > 0) skillCd[k] *= 0.7; });
    addFloater(player.x, player.y - 112, "八卦回氣 · 內力+" + mpGain + " 冷卻減30%", color, 21);
    if (typeof renderSkills === "function") renderSkills();
  } else if (fid === "yan") {
    buffs.formYan = 5;
    addFloater(player.x, player.y - 112, "雁行疾風 · 移速攻速提升 5秒", color, 21);
    mxFormNpcBuff(function (rt) { rt.formYanT = 5; });
  } else if (fid === "fenghou") {
    buffs.formFenghou = 5;
    if (typeof partyRuntime !== "undefined") {
      partyRuntime.slowT = 0; // fx3-126 清緩速脫困
      partyRuntime.slowIceT = 0; // fx3-175 冰凍圖標記同步清
    }
    mxFormNpcBuff(function (rt) { rt.formFenghouT = 5; });
    addFloater(player.x, player.y - 112, "風后聚攏 · 閃避+35% 移速+25% 5秒", color, 21);
    if (remote) {
      // 客人瞬移去房主身邊（跟 goToHost 錯位邏輯一致，唔疊位）
      var net = mxFormNet();
      if (net && net.gatherTo) net.gatherTo(lx, ly);
    } else {
      // 單機 NPC / 房主自己：NPC 瞬移聚攏身邊
      activeParty().forEach(function (member, i) {
        var rt = partyRuntime.members[member.id];
        if (!rt || rt.hp <= 0) return;
        mxFxReleaseAt(rt.x, rt.y - 34, "zone", color, 0, 70, null, null, false, false);
        rt.x = player.x + (i ? 64 : -64); rt.y = player.y + 36;
        if (typeof lzPullOutOfRiver === "function") lzPullOutOfRiver(rt);
      });
    }
  } else if (!remote && fid === "snake") {
    // 一線突進：沿方向 420 長、90 闊穿透；玩家同 NPC 一齊踏前
    mxFxReleaseAt(player.x, player.y - 34, "beam", color, angle, 420,
      player.x + Math.cos(angle) * 420, player.y + Math.sin(angle) * 420 - 34, true, false);
    var rawS = power * 1.5;
    mxFormTargets().forEach(function (m) {
      var dx = m.x - player.x, dy = m.y - player.y;
      var along = dx * Math.cos(angle) + dy * Math.sin(angle);
      var side = Math.abs(-dx * Math.sin(angle) + dy * Math.cos(angle));
      if (along > -30 && along < 450 && side < 95)
        damageMonster(m, rawS, false, { element: activeElement(), fxColor: color,
          fxBig: true, knock: 36, fromX: player.x, fromY: player.y });
    });
    moveWithSlide(player, Math.cos(angle) * 170, Math.sin(angle) * 170, 12, zone);
    activeParty().forEach(function (member) {
      var rt = partyRuntime.members[member.id];
      if (rt && rt.hp > 0) moveWithSlide(rt, Math.cos(angle) * 150, Math.sin(angle) * 150, 12, zone);
    });
  } else if (!remote && fid === "tiangang") {
    mxFxReleaseAt(player.x, player.y, "zone", color, angle, 300, null, null, true, false);
    var rawT = power * 2.2;
    mxFormTargets().forEach(function (m) {
      if (Math.hypot(m.x - player.x, m.y - player.y) <= 300)
        damageMonster(m, rawT, false, { element: activeElement(), fxColor: color,
          fxBig: true, knock: 44, fromX: player.x, fromY: player.y });
    });
    if (settings.hitStop) mx16HitStop = Math.max(mx16HitStop, 0.08);
  } else if (!remote && fid === "huolin") {
    mxFxReleaseAt(player.x, player.y, "zone", color, angle, 280, null, null, true, false);
    var rawH = power * 1.5;
    mxFormTargets().forEach(function (m) {
      if (Math.hypot(m.x - player.x, m.y - player.y) <= 280)
        damageMonster(m, rawH, false, { element: "fire", fxColor: color,
          fxBig: true, knock: 24, dot: "burn", fromX: player.x, fromY: player.y });
    });
  } else if (remote && (fid === "snake" || fid === "tiangang" || fid === "huolin")) {
    // 客人睇到陣技特效（傷害數字跟房主 hit 廣播）
    if (fid === "snake")
      mxFxReleaseAt(lx, ly - 34, "beam", color, angle, 420,
        lx + Math.cos(angle) * 420, ly + Math.sin(angle) * 420 - 34, true, false);
    else
      mxFxReleaseAt(lx, ly, "zone", color, angle, fid === "tiangang" ? 300 : 280,
        null, null, true, false);
    if (fid === "snake") moveWithSlide(player, Math.cos(angle) * 170, Math.sin(angle) * 170, 12, zone);
  }
  hudCache = ""; renderHud();
}
function mxFormNpcBuff(fn) {
  if (mxForm.mode !== "solo") return;
  activeParty().forEach(function (member) {
    var rt = partyRuntime.members[member.id];
    if (rt && rt.hp > 0) fn(rt, member);
  });
}
// ---- 陣法技掣（fx3-125：右下技能簇圓形掣，單字「陣」＋下方陣名，
// 同正常技能同一設計；圓形技能圖示美術之後加入，.mxFormGlyph 預留換圖位。
// 入 HUD 版面編輯器「陣法技」項可拖/吸附）----
function mxFormBtn() {
  var btn = document.getElementById("mxFormSkillBtn");
  if (!btn) {
    if (!document.body) return;
    btn = document.createElement("button");
    btn.id = "mxFormSkillBtn"; btn.type = "button";
    btn.className = "skillBtn hidden";
    btn.setAttribute("aria-label", "陣法技");
    btn.style.setProperty("--dx", "132");
    btn.style.setProperty("--dy", "212");
    btn.style.setProperty("--btn", "58");
    btn.addEventListener("click", mxFormPlayerTap);
    var cluster = document.getElementById("cluster");
    (cluster || document.body).appendChild(btn);
  }
  var st = mxForm;
  var show = !!(char && !dead);
  var def = formationDef(st.fid);
  var cls = "", badge = "", pct = 0, dots = "";
  if (show) {
    pct = Math.max(0, Math.min(100, st.energy || 0));
    if (st.parts.length >= 2 && (st.phase === "ready" || st.phase === "window" ||
        st.phase === "charging")) {
      dots = st.parts.map(function (p) {
        var me = p.kind === "me";
        return '<i class="' + (p.tapped ? "on" : p.inRing ? "in" : "out") +
          (me ? " me" : "") + '" title="' + escapeHtml(p.name) + '"></i>';
      }).join("");
    }
    if (st.phase === "ready" && st.parts.length >= 2) {
      cls = "ready"; badge = "滿"; pct = 100;
    } else if (st.phase === "window" && st.parts.length >= 2) {
      var meTapped = st.parts.some(function (p) { return p.kind === "me" && p.tapped; });
      cls = "ready window" + (meTapped ? " tapped" : "");
      badge = Math.max(0, st.windowT).toFixed(1);
      pct = Math.max(0, Math.min(100, st.windowT / MX_FORM_WINDOW_T * 100));
    } else if (st.parts.length < 2 || st.phase === "blocked") {
      cls = "blocked"; badge = ""; pct = Math.min(pct, 99);
    } else {
      var missing = st.parts.filter(function (p) { return !p.inRing; });
      cls = missing.length ? "waiting" : "charging";
      badge = Math.floor(pct) + "%";
    }
    if (st.resultT > 0 && st.result === "fail" && st.phase !== "window" &&
        st.phase !== "ready") {
      cls = "failed"; badge = "敗";
    }
    if (st.resultT > 0 && st.result === "success") { cls = "fired"; badge = "發"; }
  }
  // fx3-131：圖示佔滿圓掣，唔顯示陣名（aria-label 講明）；聚氣環/%/點照舊
  var html = '<span class="mxFormRing" aria-hidden="true"></span>' +
    '<span class="main mxFormGlyph">' +
    (typeof mxIconImg === "function" ? mxIconImg("formation", def.id, "small", "mxBtnArt", "陣") : "陣") +
    "</span>" +
    (badge ? '<span class="mxFormBadge">' + badge + "</span>" : "") +
    (dots ? '<span class="mxFormDots">' + dots + "</span>" : "");
  var key = show + "|" + cls + "|" + html + "|" + Math.round(pct) + "|" +
    (def.ringColor || "");
  if (key === st.btnCache) return;
  st.btnCache = key;
  btn.className = "skillBtn" + (show ? "" : " hidden") + (cls ? " " + cls : "");
  if (show) btn.setAttribute("aria-label", "陣法技 " + def.name +
    (badge ? "（" + badge + "）" : ""));
  btn.style.setProperty("--formPct", pct);
  btn.style.setProperty("--formCol", def.ringColor || "#e8b93d");
  if (show) btn.innerHTML = html;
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
  // batch3b-22：隊友詳情卡分區——頭像名狀態／被動／配置／贈禮，唔再擠埋一堆
  var html = '<div class="mx22Sec">隊友好感 · 被動 · 裝備配置' +
    '<span class="mx22SecSub">名冊 ' + char.m6.party.length + ' 位</span></div>';
  char.m6.party.forEach(function (member) {
    var def = companionDef(member.id);
    var c = mx16Comp(member.id);
    if (c.giftDate !== todayStr()) { c.giftDate = todayStr(); c.gifts = 0; }
    var gearNames = ["布衣", "精良裝", "名匠裝", "傳世裝"];
    var modeNames = { atk: "攻", def: "守", spd: "速" };
    html += '<div class="mx16Card mxMateDetailCard" style="margin-top:calc(var(--u)*7px)">' +
      '<div class="mxMateDetailHead">' + mxCompFace(def) + '<div>' +
      '<div class="t">' + def.name +
      '<span class="mxTag22 ' + (member.active ? "ready" : "locked") + '">' +
      (member.active ? "出戰中" : "後備") + "</span>" +
      '<span class="mxTag22 active">好感 ' + c.favor + "/100</span>" +
      '<span class="mxTag22">' + gearNames[c.gear] + "（" + modeNames[c.mode] + "向）</span></div>" +
      '<div class="mxBar mxMateFavorBar"><i style="width:' + c.favor + '%"></i></div>' +
      '<div class="d">' + mx16PassiveText(def, c) + "<br>戰鬥同贈禮都加好感；" +
      "裝備配置升級加攻／守，模式隨時轉。</div></div></div>" +
      '<div class="mx16TitleRow"><span class="mxMateRowLab">配置</span>' +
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
      '<div class="mx16TitleRow mxMateGiftRow"><span class="mxMateRowLab">贈禮（今日 ' +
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
  var silver = 1200 + floor * 900, skill = 6 + floor * 2, exp = Math.round(expNeed(Math.min(60, 24 + floor * 2)) * 0.06); // batch3b-30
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
      { label: "去隊伍頁「幫會」：日常鏈／商店／旗幟", fn: function () {
          closeDialogue(); mxPartyTab = "guild"; setPanel(true, "party"); } },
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
function mx16CheckAch() {
  if (!char) return;
  var m = mx16();
  var newly = [];
  MX16_ACH.forEach(function (ach) {
    if (m.ach[ach.id]) return;
    var cur = 0;
    try { cur = ach.get(); } catch (e) { cur = 0; }
    if (cur >= ach.need) {
      m.ach[ach.id] = todayStr();
      newly.push(ach);
    }
  });
  if (!newly.length) return;
  newly.forEach(function (ach) {
    char.silver += 1000; char.skillPoints += 20;
    pushChat("[成就] 「" + ach.name + "」達成，解鎖稱號「" + ach.title +
      "」（銀兩 +1000、技能點 +20）。去角色頁「江湖志」裝備稱號。");
  });
  if (!mx16AchSilent)
    showToast("成就達成：「" + newly[0].name + "」稱號「" + newly[0].title + "」", 4600);
  else if (newly.length)
    showToast("江湖志更新：解鎖咗 " + newly.length + " 個成就稱號，去角色頁睇。", 4600);
  sfx("level");
  persist(); renderHud();
  if (panelOpen) renderPanel();
}
function mx16EquippedTitle() {
  var m = mx16();
  if (!m || !m.title || !m.ach[m.title]) return null;
  var ach = MX16_ACH.filter(function (a) { return a.id === m.title; })[0];
  return ach ? ach.title : null;
}
var mx16OrigDrawNameTag = drawNameTag;
drawNameTag = function (ctx2, x, y, text, color, priority, force) {
  var title = char ? mx16EquippedTitle() : null;
  var isPlayer = title && Math.abs(x - player.x) < 2 &&
    text.indexOf(char.name + " Lv.") >= 0;
  if (!isPlayer) return mx16OrigDrawNameTag(ctx2, x, y, text, color, priority, force);
  var out = mx16OrigDrawNameTag(ctx2, x, y - 24, text, color, priority, force);
  ctx2.save();
  ctx2.font = "900 14px 'Noto Serif TC','Songti TC',serif";
  ctx2.textAlign = "center"; ctx2.textBaseline = "middle";
  var w = ctx2.measureText(title).width + 22;
  ctx2.fillStyle = "rgba(43,33,24,.88)";
  ctx2.strokeStyle = "#d9a441"; ctx2.lineWidth = 1.6;
  rr(ctx2, x - w / 2, y - 20, w, 20, 10); ctx2.fill(); ctx2.stroke();
  ctx2.fillStyle = "#ffe9a8";
  ctx2.fillText(title, x, y - 9);
  ctx2.restore();
  return out;
};
// ---- 探索度：各地圖地標打卡 ----
var MX16_LANDMARKS = {
  city: [["蘭州城門", 430, 820], ["鐵匠鋪前", 525, 1250], ["聽雨茶館", 2050, 850]],
  wild: [["北門官道", 1162, 300], ["圓池南岸", 416, 1240], ["野狼嶺", 1850, 1050]],
  yumen: [["玉門驛站", 430, 820], ["大漠驛道", 1250, 800], ["烽火台下", 2020, 520]],
  mingsha: [["泉邊茶寮", 430, 820], ["鳴沙山脊", 1250, 800], ["月牙泉畔", 1650, 845]],
  taer: [["塔爾寺山門", 430, 820], ["經幡坡", 1250, 800], ["大金瓦殿前", 1950, 950]],
  huaqing: [["華清行宮", 430, 820], ["溫泉徑", 1250, 800], ["飛霜殿前", 1650, 905]],
  zhengzhou: [["知府衙門", 430, 820], ["鄭州市集", 1250, 800], ["比武場", 1950, 950]],
  huanghe: [["黃河渡口", 430, 820], ["黃河棧橋", 1250, 800], ["東岸漁村", 1950, 950]],
  qinling: [["守陵營", 430, 820], ["兵俑坑", 1250, 800], ["陵墓深處", 1950, 950]],
  longmen: [["石窟入口", 430, 820], ["伊水河畔", 1250, 950], ["盧舍那大佛前", 1950, 950]],
  mogao: [["守窟人營", 430, 820], ["壁畫長廊", 1250, 800], ["九層樓下", 1950, 950]],
  shaolin: [["少林山門", 430, 820], ["木人巷", 1250, 800], ["達摩洞前", 1950, 950]],
  kaifeng: [["開封府衙", 430, 820], ["化境台", 880, 800], ["開封夜市", 1950, 950]],
  taishan: [["山腳驛站", 430, 820], ["十八盤", 1250, 800], ["封禪台", 1950, 950]],
  baima: [["白馬寺山門", 430, 820], ["齊雲塔下", 1250, 800], ["佛光林", 1950, 950]],
  nandaihe: [["南戴河漁港", 430, 820], ["望海樓", 1250, 800], ["渤海潮頭", 1950, 1050]]
};
function mx16CheckExplore() {
  if (!char || dead || towerState) return;
  var marks = MX16_LANDMARKS[zone];
  if (!marks) return;
  var m = mx16();
  if (!Array.isArray(m.explore[zone])) m.explore[zone] = [];
  marks.forEach(function (mark, idx) {
    if (m.explore[zone].indexOf(idx) >= 0) return;
    var dx = player.x - mark[1], dy = player.y - mark[2];
    if (dx * dx + dy * dy > 150 * 150) return;
    m.explore[zone].push(idx);
    var route = ROUTE_ZONES.indexOf(zone);
    var silver = 120 + Math.max(0, route) * 40;
    char.silver += silver; char.skillPoints += 5;
    mx16Daily().life++;
    mx16GuildChain().life++;
    pushChat("[探索] 地標打卡：" + MAP_DEFS[zone].name + "・" + mark[0] +
      "（" + m.explore[zone].length + "/3）。銀兩 +" + silver + "、技能點 +5。");
    showToast("探索打卡：" + mark[0] + "（" + MAP_DEFS[zone].name + " " +
      m.explore[zone].length + "/3）", 3800);
    addFloater(player.x, player.y - 110, "探索打卡 · " + mark[0], "#8fe388", 22);
    sfx("coin");
    persist(); renderHud();
    mx16CheckAch();
  });
}
var mx16OrigMapHtml = mxMapHtml;
mxMapHtml = function () {
  var html = mx16OrigMapHtml();
  var m = mx16();
  var total = mx16ExploreCount();
  var sel = (typeof mxMapSel !== "undefined" && mxMapSel) || zone;
  var marks = MX16_LANDMARKS[sel] || [];
  var got = (m && Array.isArray(m.explore[sel])) ? m.explore[sel] : [];
  var extra = '<div class="mx16Strip"><span class="k">探索度</span><span class="v">' +
    total + "/48 地標</span><span>" +
    (MAP_DEFS[sel] ? MAP_DEFS[sel].name : sel) + "：" +
    marks.map(function (mark, idx) {
      return (got.indexOf(idx) >= 0 ? "✓ " : "○ ") + mark[0];
    }).join(" · ") + "</span></div>";
  var wrapMarker = '<div class="mxMapWrap">';
  if (html.indexOf(wrapMarker) >= 0) return html.replace(wrapMarker, extra + wrapMarker);
  var detailMarker = '<div class="mxCard mxMapDetail">';
  if (html.indexOf(detailMarker) >= 0) return html.replace(detailMarker, extra + detailMarker);
  return html + extra;
};
// ---- 釣魚／採藥小互動 ----
var MX16_LIFE_SPOTS = {
  city: [{ kind: "herb", name: "城內藥圃", x: 700, y: 1220 }],
  wild: [{ kind: "fish", name: "圓池南岸釣魚", x: 416, y: 1255 },
         { kind: "herb", name: "野外藥圃", x: 790, y: 830 }],
  mingsha: [{ kind: "fish", name: "月牙泉邊釣魚", x: 1650, y: 845 },
            { kind: "herb", name: "泉邊藥圃", x: 790, y: 830 }],
  huaqing: [{ kind: "fish", name: "溫泉池邊釣魚", x: 1650, y: 905 },
            { kind: "herb", name: "行宮藥圃", x: 790, y: 830 }],
  huanghe: [{ kind: "fish", name: "渡口釣魚", x: 1050, y: 920 },
            { kind: "herb", name: "河畔藥圃", x: 790, y: 830 }],
  longmen: [{ kind: "fish", name: "伊水河畔釣魚", x: 1250, y: 970 },
            { kind: "herb", name: "石窟藥圃", x: 790, y: 830 }],
  nandaihe: [{ kind: "fish", name: "海邊釣魚", x: 1950, y: 1070 },
             { kind: "herb", name: "漁港藥圃", x: 790, y: 830 }]
};
["yumen", "taer", "zhengzhou", "qinling", "mogao", "shaolin", "kaifeng",
 "taishan", "baima"].forEach(function (z) {
  MX16_LIFE_SPOTS[z] = [{ kind: "herb", name: "藥圃採藥", x: 790, y: 830 }];
});
function mx16NearLifeSpot() {
  if (!char || dead || towerState || panelOpen || dlgOpen || mx16LifeOpen) return null;
  var spots = MX16_LIFE_SPOTS[zone] || [];
  for (var i = 0; i < spots.length; i++) {
    var s = spots[i];
    var dx = player.x - s.x, dy = player.y - s.y;
    if (dx * dx + dy * dy < 140 * 140) return s;
  }
  return null;
}
function mx16LifeBtn() {
  var btn = document.getElementById("mxLifeBtn");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "mxLifeBtn"; btn.type = "button"; btn.className = "hidden";
    btn.addEventListener("click", function () {
      var spot = mx16NearLifeSpot();
      if (spot) mx16OpenLifeGame(spot);
    });
    document.body.appendChild(btn);
  }
  var spot = mx16NearLifeSpot();
  var heroBtn = document.getElementById("mxHeroBtn");
  var heroShown = heroBtn && !heroBtn.classList.contains("hidden");
  if (spot && !heroShown) {
    var cd = (mx16SpotCd[zone + ":" + spot.kind] || 0) - Date.now();
    btn.textContent = cd > 0
      ? spot.name + "（休息 " + Math.ceil(cd / 1000) + " 秒）"
      : (spot.kind === "fish" ? "釣魚" : "採藥") + " · " + spot.name;
    btn.classList.remove("hidden");
  } else btn.classList.add("hidden");
}
function mx16OpenLifeGame(spot) {
  var cdKey = zone + ":" + spot.kind;
  if ((mx16SpotCd[cdKey] || 0) > Date.now()) {
    showToast("呢個位啱啱用完，等一陣先有收穫。", 3000);
    return;
  }
  mx16LifeOpen = true;
  dlgOpen = true;
  document.body.classList.add("dialogue-open");
  var wrap = document.createElement("div");
  wrap.id = "mxLifeGame";
  var greenL = 38, greenW = 24, perfectL = 47, perfectW = 6;
  wrap.innerHTML = '<div class="card" role="dialog" aria-label="' + spot.name + '">' +
    "<h2>" + spot.name + "</h2>" +
    '<div class="cardSub">指針掃過嚟，撳「出手」停喺綠區收穫 ×2，金區完美 ×3' +
    (spot.kind === "fish" ? "，仲有機會釣到河珠" : "") + "。</div>" +
    '<div class="mxLifeBar"><div class="zone" style="left:' + greenL + "%;width:" +
    greenW + '%"></div><div class="perfect" style="left:' + perfectL + "%;width:" +
    perfectW + '%"></div><div class="needle" id="mxLifeNeedle" style="left:0%"></div></div>' +
    '<div style="display:flex;gap:calc(var(--u)*8px);justify-content:flex-end">' +
    '<button type="button" class="mxChip" id="mxLifeCancel">唔玩住</button>' +
    '<button type="button" class="mxChip on" id="mxLifeGo">出手！</button></div></div>';
  document.body.appendChild(wrap);
  var needle = wrap.querySelector("#mxLifeNeedle");
  var pos = 0, dir = 1, last = performance.now(), raf = 0, done = false;
  function step(now) {
    if (done) return;
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    pos += dir * dt * 95;
    if (pos > 100) { pos = 100; dir = -1; }
    if (pos < 0) { pos = 0; dir = 1; }
    needle.style.left = pos + "%";
    raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
  function finish(result) {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    wrap.remove();
    mx16LifeOpen = false;
    dlgOpen = false;
    document.body.classList.remove("dialogue-open");
    if (result === null) return;
    mx16SpotCd[cdKey] = Date.now() + 45000;
    var m = mx16();
    var perfect = pos >= perfectL && pos <= perfectL + perfectW;
    var good = pos >= greenL && pos <= greenL + greenW;
    var n = perfect ? 3 : good ? 2 : 1;
    if (spot.kind === "fish") {
      addMat("river_fish", n);
      m.stats.fish++;
      var pearl = perfect && Math.random() < 0.45;
      if (pearl) addMat("pearl", 1);
      pushChat("[生活] 釣魚" + (perfect ? "完美時機" : good ? "成功" : "勉強") +
        "：河魚 ×" + n + (pearl ? "，仲釣到河珠 ×1！" : "。"));
      showToast((perfect ? "完美！" : good ? "釣到喇" : "勉強釣到") + " 河魚 ×" + n +
        (pearl ? " + 河珠" : ""), 3800);
      addFloater(player.x, player.y - 110, "河魚 ×" + n, "#7ac7f2", 22);
    } else {
      addMat("herb", n);
      m.stats.herb++;
      var bonus = perfect && Math.random() < 0.4;
      if (bonus) addMat("luck_jade", 1);
      pushChat("[生活] 採藥" + (perfect ? "完美時機" : good ? "成功" : "勉強") +
        "：藥草 ×" + n + (bonus ? "，仲執到氣運玉 ×1！" : "。"));
      showToast((perfect ? "完美！" : good ? "採到喇" : "勉強採到") + " 藥草 ×" + n +
        (bonus ? " + 氣運玉" : ""), 3800);
      addFloater(player.x, player.y - 110, "藥草 ×" + n, "#8fe388", 22);
    }
    m.stats.life++;
    mx16Daily().life++;
    mx16GuildChain().life++;
    sfx("coin");
    persist(); renderHud();
    mx16CheckAch();
  }
  wrap.querySelector("#mxLifeGo").addEventListener("click", function () { finish(true); });
  wrap.querySelector("#mxLifeCancel").addEventListener("click", function () { finish(null); });
}
// ---- 江湖志分頁（角色頁） ----
function mx16LifeHtml() {
  var m = mx16();
  var title = mx16EquippedTitle();
  // batch3b-22：頂部跳轉掣 + 吸頂分區標題，長頁唔再唔知捲到邊
  var html = '<div class="mx22Jump"><span class="lab">江湖志</span>' +
    '<button type="button" data-mx22jump="title">稱號</button>' +
    '<button type="button" data-mx22jump="ach">成就</button>' +
    '<button type="button" data-mx22jump="explore">探索</button>' +
    '<button type="button" data-mx22jump="people">人物誌</button></div>';
  html += '<div class="mx22Sec" data-mx22sec="title">稱號' +
    '<span class="mx22SecSub">顯示喺名牌下面</span></div>';
  html += '<div class="mx16Strip"><span class="k">而家稱號</span><span class="v">' +
    (title || "未裝備") + "</span><span>成就 " +
    Object.keys(m.ach).length + "/" + MX16_ACH.length + " · 探索 " +
    mx16ExploreCount() + "/48 地標 · 釣魚 " + m.stats.fish + " 次 · 採藥 " +
    m.stats.herb + " 次 · 最高連擊 " + m.stats.comboBest + "</span></div>";
  html += '<div class="mx16TitleRow" style="margin-top:calc(var(--u)*7px)">' +
    '<button type="button" class="mxChip' + (!title ? " on" : "") +
    '" data-mx16title="">唔用稱號</button>';
  MX16_ACH.forEach(function (ach) {
    if (!m.ach[ach.id]) return;
    html += '<button type="button" class="mxChip' + (m.title === ach.id ? " on" : "") +
      '" data-mx16title="' + ach.id + '">' + ach.title + "</button>";
  });
  html += "</div>";
  html += '<div class="mx22Sec" data-mx22sec="ach">成就' +
    '<span class="mx22SecSub">' + Object.keys(m.ach).length + "/" +
    MX16_ACH.length + ' 已達成</span></div><div class="mx16Grid">';
  MX16_ACH.forEach(function (ach) {
    var done = !!m.ach[ach.id];
    var cur = 0;
    try { cur = ach.get(); } catch (e) { cur = 0; }
    var pct = Math.min(100, Math.round(Math.min(cur, ach.need) / ach.need * 100));
    html += '<div class="mx16Card' + (done ? " done" : "") + '"><div class="t">' +
      ach.name + (done ? " ✓" : "") + '</div><div class="d">' + ach.unit + " " +
      Math.min(cur, ach.need) + "/" + ach.need + " · 稱號「" + ach.title + "」" +
      (done ? "（" + m.ach[ach.id] + " 達成）" : "") + "</div>" +
      '<div class="mxBar mxAchBar"><i style="width:' + pct + '%"></i></div></div>';
  });
  html += "</div>";
  html += '<div class="mx22Sec" data-mx22sec="explore">探索度' +
    '<span class="mx22SecSub">每圖 3 地標 · 行近自動打卡</span></div>' +
    '<div class="mx16Grid">';
  ROUTE_ZONES.forEach(function (z) {
    var marks = MX16_LANDMARKS[z] || [];
    var got = Array.isArray(m.explore[z]) ? m.explore[z] : [];
    html += '<div class="mx16Card' + (got.length >= 3 ? " done" : "") + '"><div class="t">' +
      MAP_DEFS[z].name + " " + got.length + '/3</div><div class="d">' +
      marks.map(function (mark, idx) {
        return (got.indexOf(idx) >= 0 ? "✓ " : "○ ") + mark[0];
      }).join(" · ") + "</div>" +
      '<div class="mxBar mxAchBar"><i style="width:' +
      Math.round(got.length / 3 * 100) + '%"></i></div></div>';
  });
  html += "</div>";
  var spots = MX16_LIFE_SPOTS[zone] || [];
  html += '<div class="mx16Strip" style="margin-top:calc(var(--u)*8px)">' +
    '<span class="k">江湖生活</span><span>' +
    (spots.length
      ? "而家喺" + MAP_DEFS[zone].name + "，行近" +
        spots.map(function (s) { return s.name; }).join("／") + "就有掣玩時機條。"
      : "去河邊／池邊釣魚、藥圃採藥，行近就有掣。") +
    "河魚同藥草可以賣、送隊友、交幫會日常鏈。</span></div>";
  return html;
}
// ---- 計數鉤子：打怪／打造／懸賞／移動 ----
var mx16OrigKillMonster = killMonster;
killMonster = function (m) {
  var wasDead = m.dead;
  var out = mx16OrigKillMonster(m);
  if (!char || wasDead || !m.dead || m.mx16Counted) return out;
  m.mx16Counted = true;
  if (m.duelist || zone === "arena" && !m.tower) { mx16CheckAch(); return out; }
  var m16 = mx16();
  m16.stats.kills++;
  if (m.boss) m16.stats.boss++;
  if (!m.tower && !m.jianghu) {
    mx16Daily().kills++;
    mx16GuildChain().kills++;
  }
  if (char.m6 && activeParty().length && !m.tower) {
    activeParty().forEach(function (member) {
      var c = mx16Comp(member.id);
      c.killCount = (c.killCount || 0) + 1;
      if (c.killCount % 15 === 0 && c.favor < 100) {
        c.favor++;
        if (typeof mxAnimFavorCheck === "function") mxAnimFavorCheck(member.id, c.favor - 1, c.favor);
        if (c.favor === 30 || c.favor === 80) {
          var def = companionDef(member.id);
          pushChat("[隊友] " + def.name + " 好感升到 " + c.favor + "，專屬被動解鎖！");
          showToast(def.name + " 好感 " + c.favor + "，被動解鎖", 4200);
        }
      }
    });
  }
  if (m.worldBoss) {
    var frac = m.maxHp ? (m16.wbContrib || 0) / m.maxHp : 0;
    var grade = frac >= 0.6 ? "甲" : frac >= 0.35 ? "乙" : frac >= 0.15 ? "丙" : "丁";
    var silver = grade === "甲" ? 9000 : grade === "乙" ? 5500 : grade === "丙" ? 3000 : 1200;
    var skill = grade === "甲" ? 160 : grade === "乙" ? 100 : grade === "丙" ? 55 : 25;
    char.silver += silver; char.skillPoints += skill;
    if (grade === "甲" || grade === "乙") addMat("enh3", 1);
    if (grade === "甲") addMat("luck_jade", 1);
    pushChat("[江湖] BOSS 貢獻評級：" + grade + "等（你打咗約 " +
      Math.round(frac * 100) + "% 血量）。額外獎勵：銀兩 +" + silver +
      " 文、技能點 +" + skill +
      (grade === "甲" || grade === "乙" ? "、三級強化石 ×1" : "") +
      (grade === "甲" ? "、氣運玉 ×1" : "") + "。");
    showToast("BOSS 貢獻 " + grade + "等獎勵到手", 4600);
    m16.wbContrib = 0;
  }
  mx16ComboT = Math.max(mx16ComboT, 2);
  mx16CheckAch();
  return out;
};
var mx16OrigNoteCraft = noteCraftAction;
noteCraftAction = function () {
  mx16OrigNoteCraft();
  if (!char) return;
  mx16GuildChain().craft++;
  mx16CheckAch();
};
var mx16OrigHandInBounty = handInBounty;
handInBounty = function () {
  var before = char && char.bounty ? char.bounty.completions || 0 : 0;
  var out = mx16OrigHandInBounty();
  var after = char && char.bounty ? char.bounty.completions || 0 : 0;
  if (char && after > before) {
    mx16Daily().bounty++;
    if (mx16DailyReady())
      showToast("每日任務鏈完成晒，去任務頁「每日」領獎勵箱。", 4600);
  }
  return out;
};
var mx16OrigTravelTo = travelTo;
travelTo = function (z, x, y, reason) {
  var out = mx16OrigTravelTo(z, x, y, reason);
  mx16ComboN = 0; mx16ComboMarks = {}; mx16ComboPill();
  setTimeout(mx16CheckExplore, 350);
  return out;
};
// ---- 每幀 tick：塔頭目機制／連擊衰減／預告／探索／生活掣 ----
function mx16Tick(dt) {
  mxFormTick(dt); // fx3-124 陣法聚氣狀態機（死亡都要行，唔好卡窗口）
  if (!char || dead) return;
  // 連擊衰減
  if (mx16ComboN > 0) {
    mx16ComboT -= dt;
    if (mx16ComboT <= 0) {
      mx16ComboN = 0; mx16ComboMarks = {};
      mx16ComboPill();
    }
  }
  // 醫者好感 80 被動：定期回血
  mx16HealAcc += dt;
  if (mx16HealAcc >= 6) {
    mx16HealAcc = 0;
    var hasHealer = char.m6 && char.m6.party.some(function (member) {
      var def = companionDef(member.id);
      return def && def.role === "heal" && mx16Comp(member.id).favor >= 80 &&
        partyRuntime.members[member.id] && partyRuntime.members[member.id].hp > 0;
    });
    if (hasHealer && zone !== "arena") {
      var d = derived(char);
      if (char.hp < d.maxHp) {
        char.hp = Math.min(d.maxHp, char.hp + d.maxHp * 0.03);
        addFloater(player.x, player.y - 96, "隊友療傷", "#8fe388", 18);
        renderHud();
      }
    }
  }
  // 試煉塔頭目機制
  if (towerState) {
    monsters.forEach(function (m) {
      if (!m.tower || !m.boss || m.dead || !m.mx16Mech) return;
      var mech = m.mx16Mech;
      if (mech.summon) {
        [0.66, 0.33].forEach(function (th) {
          if (m.hp / m.maxHp <= th && !m.mx16Summoned[th]) {
            m.mx16Summoned[th] = true;
            var type = towerMonsterType(Math.max(1, m.towerFloor - 1));
            var base = MONSTER_TYPES[type];
            for (var i = 0; i < 2; i++) {
              var minion = monster(8100 + m.towerFloor * 10 + i +
                (th === 0.33 ? 5 : 0), type,
                m.x + (i ? 190 : -190), m.y + 60, {
                  name: "試煉塔・" + base.name, lv: 24 + m.towerFloor * 2,
                  hp: Math.round(m.maxHp * 0.16), atk: Math.round(m.atk * 0.55),
                  aggro: true, aggroRange: 9999, exp: 0, speed: base.speed
                });
              minion.tower = true; minion.towerFloor = m.towerFloor;
              minion.silverMin = 0; minion.silverMax = 0; minion.skillPts = 0;
              monsters.push(minion);
            }
            pushChat("[試煉塔] 頭目召喚小怪！清晒先過到層。");
            showToast("頭目召喚小怪！", 3600);
            sfx("gong");
          }
        });
      }
      if (mech.charge) {
        if (m.mx16Telegraph) {
          m.mx16Telegraph.t -= dt;
          if (m.mx16Telegraph.t <= 0) {
            var t = m.mx16Telegraph;
            m.mx16Telegraph = null;
            var dx = player.x - t.x, dy = player.y - t.y;
            if (dx * dx + dy * dy < t.r * t.r) {
              damagePlayer(Math.round(m.atk * 1.7),
                { fromX: m.x, fromY: m.y, lv: m.lv, color: "#e5484d", big: true, knock: 16 });
              addFloater(player.x, player.y - 120, "蓄力重擊命中！", "#ff7a5a", 26);
              if (settings.screenShake) mx16Shake = 12;
            } else {
              addFloater(t.x, t.y - 60, "避開咗重擊", "#8fe388", 20);
            }
            sfx("hit");
          }
        } else {
          m.mx16ChargeCd -= dt;
          var dist = Math.hypot(player.x - m.x, player.y - m.y);
          if (m.mx16ChargeCd <= 0 && dist < 520) {
            m.mx16ChargeCd = 11;
            m.mx16Telegraph = { x: player.x, y: player.y, r: 135, t: 0.95 };
            addFloater(m.x, m.y - 150, "蓄力重擊！紅圈行開", "#ff7a5a", 24);
            sfx("gong");
          }
        }
      }
    });
  }
  // 世界 BOSS 三分鐘預告（講明弱點）
  if (char.level >= 30 && zone !== "arena" && !isSafeHere()) {
    if (m7Runtime.worldBossT > 300) mx16WbWarned180 = false;
    if (m7Runtime.worldBossT <= 180 && m7Runtime.worldBossT > 60 && !mx16WbWarned180 &&
        !monsters.some(function (mm) { return mm.worldBoss && !mm.dead; })) {
      mx16WbWarned180 = true;
      pushChat("[江湖] 風聲：黑姬影將約三分鐘後現身，今次弱點五行係" +
        ELEMENTS[mx16CounterEl(mx16NextWbEl)].name + "，預備定相剋招式破盾。");
      showToast("江湖 BOSS 約 3 分鐘後現身 · 弱點：" +
        ELEMENTS[mx16CounterEl(mx16NextWbEl)].name, 4600);
    }
  }
  // 節流檢查：探索打卡 + 生活掣 + 陣法技掣
  mx16TickAcc += dt;
  if (mx16TickAcc >= 0.35) {
    mx16TickAcc = 0;
    mx16CheckExplore();
    mx16LifeBtn();
    mxFormBtn();
    mx16CheckAch();
    monsters.forEach(function (m) { if (!m.dead) m.mx16Counted = false; });
  }
}
var mx16OrigM7Tick = m7Tick;
m7Tick = function (dt) {
  mx16OrigM7Tick(dt);
  mx16Tick(dt);
};
// ---- Buff 條附加：套裝／旗幟／每日箱 ----
var mx16OrigBuffPills = m7BuffPills;
m7BuffPills = function () {
  var html = mx16OrigBuffPills();
  if (!char) return html;
  var fx = mx16WornSetFx();
  if (fx && fx.count >= 5)
    html += '<span class="buffPill">' + fx.setName + " 5 件 · " + fx.name + "</span>";
  var guild = m7().guild;
  if (guild) {
    var g = mx16GuildChain();
    if (g.flagLv > 1)
      html += '<span class="buffPill">旗幟 ' + g.flagLv + " 級</span>";
  }
  if (mx16DailyReady())
    html += '<span class="buffPill">每日獎勵箱可領</span>';
  return html;
};
// ---- 設定頁：命中停頓／震屏開關 + 本輪深化說明 ----
function mx16EnsureSettingsRows() {
  if (document.getElementById("swHitStop")) return;
  var anchor = document.getElementById("swDamage");
  if (!anchor) return;
  var row = anchor.closest(".row") || anchor.parentElement;
  if (!row || !row.parentElement) return;
  var html =
    '<div class="row"><div><div class="lab">命中停頓</div>' +
    '<div class="desc">技能／擊殺頭目時短暫慢動作，打擊感更實在</div></div>' +
    '<button id="swHitStop" class="switch" type="button" role="switch" aria-checked="true" aria-label="命中停頓"><i></i></button></div>' +
    '<div class="row"><div><div class="lab">震屏</div>' +
    '<div class="desc">打頭目／受重擊時畫面輕震</div></div>' +
    '<button id="swShake" class="switch" type="button" role="switch" aria-checked="true" aria-label="震屏"><i></i></button></div>';
  row.insertAdjacentHTML("afterend", html);
  document.getElementById("swHitStop").addEventListener("click", function () {
    updateSettings({ hitStop: !settings.hitStop });
  });
  document.getElementById("swShake").addEventListener("click", function () {
    updateSettings({ screenShake: !settings.screenShake });
  });
  var sec = document.getElementById("settingsSection");
  var scroll = sec ? (sec.querySelector(":scope > .mxScroll") || sec) : null;
  if (scroll && !document.getElementById("mx16Notes")) {
    var box = document.createElement("details");
    box.className = "mxBalanceBox";
    box.id = "mx16Notes";
    box.innerHTML = "<summary>本輪深化（後期循環／戰鬥手感／江湖生活）</summary><table>" +
      "<tr><td>套裝特效</td><td>著齊 2 件衣身有紋樣、3 件紋樣發光、5 件護體紋＋移動拖尾＋技能光色。套裝頁有預覽。</td></tr>" +
      "<tr><td>試煉塔</td><td>每 5 層頭目機制：5 層五行護盾、10 層召喚、15 層蓄力重擊、20 層三機制齊；每層三選一獎勵。</td></tr>" +
      "<tr><td>江湖 BOSS</td><td>3 分鐘同 1 分鐘預告講明弱點五行；護盾要用弱點屬性破；貢獻甲乙丙丁四級額外獎。</td></tr>" +
      "<tr><td>幫會</td><td>日常鏈三步（巡山／工坊／生活）全清有獎勵箱；貢獻兌換商店；旗幟升級有折扣同獎勵加成。</td></tr>" +
      "<tr><td>每日鏈</td><td>打造／打怪／懸賞／生活四項做齊，任務頁「每日」領獎勵箱。</td></tr>" +
      "<tr><td>戰鬥手感</td><td>放招有前搖（一階 0.15 秒／二階 0.25 秒／大招 0.35 秒，再乘武器倍率：暗器×0.7、拳×0.75、劍×0.85、槍×1.05、弓×1.15、刀×1.3）蓄力踏前，傷害喺特效命中一刻先判定，目標走開會落空；普攻即時出招唔使前搖，間隔跟武器（拳 0.70／暗器 0.80／劍 0.85／槍 0.98／刀 1.02／弓 1.05 秒），距離同傷害倍率亦逐武器唔同，弧線邊即係判定範圍；六武器技能形狀各異（劍氣／劍陣圈／穿身、旋風圓斬／重弧／三段旋、槍芒／橫掃／衝刺貫穿、掌風圈／連擊、三連箭／箭雨兩段／貫穿箭、五鏢／扇形散射／十二鏢），判定跟形狀走；招式層數每層傷害 +3.5%（滿 10 層 +35%），光環隨層數漸亮漸大；真技傷害再 +45%，金紅雙環、全屏閃光、衝擊波、大字同大震屏；敵人普攻約 1.45–2.3 秒一下（普通怪最慢、頭目江湖人略快），隊友同步放慢；怪發現你嘅範圍（索敵）同活動範圍唔同：被打／索敵後拖幾遠都照追，只有你持續拉開到索敵範圍以外一段距離（或者入安全區）先脫戰歸位，而且唔會滿血歸位——普通怪唔自動回血，殘血保留，轉地圖先重置；Boss／江湖人脫戰後先非常緩慢回血。自動打怪會跟節奏放招（群攻等怪聚埋、護盾回復低先放、位移招唔亂用）、自動行出大招預警圈、低血食藥，冇藥又危險會停低提示。普攻三連弧光加輕後仰。Boss／江湖人／頭目大招先出紅色鋸齒預警（圈／扇形／直線，0.6–1 秒）先落傷害，輪廓即係判定範圍，行開就閃到；友方招式用十字記號，敵方用鋸齒邊。隊友招式跟衫色前搖。命中停頓、震屏可開關，畫質揀「省」減粒子；連擊 10／25／50／100 有獎；陣法唔再企位：全隊留喺隊長聚氣圈（半徑 260）內約 8 秒儲滿，陣法技掣高亮，第一位撳掣開 3 秒窗口，全隊撳齊先發動，逾時失敗清零重儲。</td></tr>" +
      "<tr><td>江湖生活</td><td>成就稱號（角色頁「江湖志」裝備，顯示名牌下）；每圖 3 地標打卡；河邊釣魚、藥圃採藥時機條。</td></tr>" +
      "<tr><td>隊友</td><td>好感（戰鬥／贈禮）、30／80 被動、裝備配置攻守速三向升級。</td></tr>" +
      "</table>";
    scroll.appendChild(box);
  }
}
var mx16OrigApplySettings = applySettings;
applySettings = function () {
  mx16OrigApplySettings();
  mx16EnsureSettingsRows();
  var a = document.getElementById("swHitStop");
  var b = document.getElementById("swShake");
  if (a) a.setAttribute("aria-checked", settings.hitStop ? "true" : "false");
  if (b) b.setAttribute("aria-checked", settings.screenShake ? "true" : "false");
};
// ---- 面板點擊：新掣統一處理 ----
document.getElementById("panelBody").addEventListener("click", function (e) {
  var t;
  if ((t = e.target.closest("[data-mx16title]"))) {
    var m = mx16();
    m.title = t.getAttribute("data-mx16title") || null;
    sfx("click"); persist(); renderPanel();
    showToast(m.title ? "稱號「" + mx16EquippedTitle() + "」裝備咗" : "稱號除咗", 3000);
    return;
  }
  if ((t = e.target.closest("[data-mx16dailybox]"))) { mx16ClaimDailyBox(); return; }
  if ((t = e.target.closest("[data-mx16guildclaim]"))) {
    mx16GuildClaimStep(t.getAttribute("data-mx16guildclaim")); return;
  }
  if ((t = e.target.closest("[data-mx16guildshop]"))) {
    mx16GuildBuy(t.getAttribute("data-mx16guildshop")); return;
  }
  if ((t = e.target.closest("[data-mx16flagup]"))) { mx16FlagUpgrade(); return; }
  if ((t = e.target.closest("[data-mx16compmode]"))) {
    var parts = t.getAttribute("data-mx16compmode").split(":");
    mx16Comp(parts[0]).mode = parts[1];
    sfx("click"); persist(); renderPanel();
    return;
  }
  if ((t = e.target.closest("[data-mx16compgear]"))) {
    var id = t.getAttribute("data-mx16compgear");
    var c = mx16Comp(id);
    if (c.gear >= 3) return;
    var cost = MX16_GEAR_COST[c.gear + 1];
    var lack = char.silver < cost.silver || Object.keys(cost.mats).some(function (mid) {
      return (char.mats[mid] || 0) < cost.mats[mid];
    });
    if (lack) {
      showToast("材料或者銀兩唔夠升級隊友裝備。", 3400);
      return;
    }
    char.silver -= cost.silver;
    Object.keys(cost.mats).forEach(function (mid) { char.mats[mid] -= cost.mats[mid]; });
    c.gear++;
    var def = companionDef(id);
    pushChat("[隊友] " + def.name + " 裝備配置升到 " + c.gear + " 階。");
    sfx("level"); persist(); renderHud(); renderPanel();
    return;
  }
  if ((t = e.target.closest("[data-mx16compgift]"))) {
    var gp = t.getAttribute("data-mx16compgift").split(":");
    var gc = mx16Comp(gp[0]);
    if (gc.giftDate !== todayStr()) { gc.giftDate = todayStr(); gc.gifts = 0; }
    if (gc.gifts >= 3) { showToast("今日送夠喇，聽日再送。", 3000); return; }
    var gain = 0;
    if (gp[1] === "potion") {
      if (char.potions < 1) { showToast("冇金瘡藥。", 3000); return; }
      char.potions--; gain = 3;
    } else if (gp[1] === "herb") {
      if ((char.mats.herb || 0) < 2) { showToast("藥草唔夠 2 棵，去藥圃採。", 3200); return; }
      char.mats.herb -= 2; gain = 4;
    } else if (gp[1] === "fish") {
      if ((char.mats.river_fish || 0) < 2) { showToast("河魚唔夠 2 條，去河邊釣。", 3200); return; }
      char.mats.river_fish -= 2; gain = 4;
    } else {
      if (char.silver < 500) { showToast("銀兩唔夠。", 3000); return; }
      char.silver -= 500; gain = 2;
    }
    gc.gifts++;
    var gcFavorBefore = gc.favor;
    gc.favor = Math.min(100, gc.favor + gain);
    var gdef = companionDef(gp[0]);
    pushChat("[隊友] 送禮俾" + gdef.name + "，好感 +" + gain + "（" + gc.favor + "/100）。");
    showToast(gdef.name + " 好感 +" + gain, 3200);
    if (typeof mxAnimFavorCheck === "function") mxAnimFavorCheck(gp[0], gcFavorBefore, gc.favor);
    sfx("coin"); persist(); renderHud(); renderPanel();
    mx16CheckAch();
    return;
  }
});
// ---- 入遊戲初始化：舊存檔自動補、成就追溯 ----
var mx16OrigStartGame = startGame;
startGame = function () {
  var out = mx16OrigStartGame();
  if (char) {
    mx16(); mx16Daily(); mx16GuildChain();
    mx16AchSilent = true;
    mx16CheckAch();
    mx16AchSilent = false;
    mx16EnsureSettingsRows();
    // fx3-118：更新公告唔入聊天，詳情喺設定頁「本輪深化」／更新詳情睇
  }
  return out;
};
// 除錯／驗證接口（跟 __mxM4 同類，唔影響正常遊玩）
window.__mx16 = {
  state: function () {
    return {
      mx16: char ? char.mx16 : null,
      setFx: mx16WornSetFx(),
      combo: mx16ComboN, formEnergy: mxForm.energy, formPhase: mxForm.phase,
      daily: char ? mx16DailySteps() : null,
      exploreTotal: char ? mx16ExploreCount() : 0,
      title: char ? mx16EquippedTitle() : null,
      nextWbWeak: ELEMENTS[mx16CounterEl(mx16NextWbEl)].name,
      worldBossT: m7Runtime.worldBossT
    };
  },
  openLife: function () {
    var spot = (MX16_LIFE_SPOTS[zone] || [])[0];
    if (spot) { player.x = spot.x; player.y = spot.y; mx16OpenLifeGame(spot); }
    return !!spot;
  },
  checkAch: mx16CheckAch
};


// ================= 第十七輪：NPC 巨大人像＋表情動作／地圖加大／地形分區／怪物特性 =================
// 對話：左邊大半身人像（身份衣著髮型鬍鬚道具），表情動作跟台詞情緒同 NPC 性格；
// 地圖向東／南擴展（原座標不變，存檔唔卡牆），新區分林地／高台／營地／廢墟／
// 河岸／山道，群居怪密集、強怪獨行、遠程守高台、精英巡邏守寶箱。

// ---- NPC 造型判定（身份 → 髮型／鬍鬚／道具／紋樣）----
function mx17NpcLook(name) {
  var robe = null, sash = null, wt = "blade";
  NPC_DEFS.forEach(function (n) { if (n.name === name) { robe = n.robe; sash = n.sash; } });
  Object.keys(MAP_DEFS).forEach(function (z) {
    ((MAP_DEFS[z] || {}).npcs || []).forEach(function (n) {
      if (n.name === name) { robe = n.robe; sash = n.sash; }
    });
  });
  if (typeof COMPANION_DEFS !== "undefined") COMPANION_DEFS.forEach(function (c) {
    if (c.name === name) { robe = c.robe || robe; sash = c.sash || sash; wt = c.weapon || wt; }
  });
  var h = 0;
  for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997;
  if (!robe) robe = ["#7a5a34", "#31556e", "#2e7d74", "#8c2b21", "#7a3b6e", "#4a7a3a"][h % 6];
  if (!sash) sash = "#f2d16b";
  var kind = "hero", hair = "topknot", beard = "none", prop = "sword", pattern = "cloud";
  var female = /娘|少女|阿月|小滿|丹青|素問|舞劍|女俠|玉手/.test(name);
  if (/懸賞榜|告示/.test(name)) { kind = "board"; }
  else if (/鐵匠|匠/.test(name)) { kind = "smith"; hair = "headband"; beard = "short"; prop = "hammer"; pattern = "flame"; }
  else if (/教頭|演武|比武/.test(name)) { kind = "instructor"; hair = "headband"; beard = "short"; prop = "sword"; pattern = "flame"; }
  else if (/知府|府尹/.test(name)) { kind = "official"; hair = "official"; beard = "moustache"; prop = "scroll"; pattern = "cloud"; }
  else if (/僧|方丈|慧明|洛桑/.test(name)) { kind = "monk"; hair = "bald"; prop = "beads"; pattern = "none"; }
  else if (/阿婆|婆婆/.test(name)) { kind = "granny"; hair = "bunGrey"; prop = "basket"; pattern = "flower"; female = true; }
  else if (/商|掌櫃|扎西|金三|胡三|鄭大|阿浪|蘇婆|錢滿倉/.test(name)) {
    kind = "shop"; hair = /蘇婆/.test(name) ? "bunGrey" : female ? "bunF" : "capShop";
    beard = female || /蘇婆/.test(name) ? "none" : "moustache";
    prop = female ? "fan" : "abacus"; pattern = "coin";
  }
  else if (/小二|阿順/.test(name)) { kind = "waiter"; hair = "capWaiter"; prop = "teapot"; pattern = "none"; }
  else if (/貨郎|挑擔/.test(name)) { kind = "porter"; hair = "straw"; prop = "pole"; pattern = "none"; }
  else if (/捕快|捕頭/.test(name)) { kind = "constable"; hair = "capConstable"; prop = "sword"; pattern = "cloud"; }
  else if (/書生|柳文/.test(name)) { kind = "scholar"; hair = "capScholar"; prop = "book"; pattern = "cloud"; }
  else if (/算命|天機子|塔老/.test(name)) { kind = "sage"; hair = "capFortune"; beard = "long"; prop = "banner"; pattern = "cloud"; }
  else if (/馬車夫|船家|老黃/.test(name)) { kind = "carriage"; hair = "straw"; beard = "short"; prop = "whip"; pattern = "wave"; }
  else if (/鏢師/.test(name)) { kind = "escort"; hair = "headband"; beard = "short"; prop = "sword"; pattern = "cloud"; }
  else if (/里正|驛丞|守|老馬|老秦|莫老|管事|周伯/.test(name)) {
    kind = "elder"; hair = female ? "bunF" : "capElder";
    beard = female ? "none" : "long"; prop = female ? "fan" : "staff"; pattern = "cloud";
  }
  else if (female || /招募使/.test(name)) { kind = "heroine"; hair = "bunF"; prop = "sword"; pattern = "flower"; female = true; }
  var skin = ["#f6cf9f", "#f2c79b", "#eebd8f", "#f8d7ae"][h % 4];
  var hairCol = hair === "bunGrey" || beard === "long" && kind === "elder" ? "#c9c2b4" :
    female ? "#3a2418" : "#241a12";
  return { name: name, robe: robe, sash: sash, wt: wt, kind: kind, hair: hair,
    beard: beard, prop: prop, pattern: pattern, female: female, skin: skin,
    hairCol: hairCol, hash: h };
}

// ---- 巨大人像 SVG（半身，部件分組俾 CSS 做表情動作）----
function mx17PortraitSvg(look) {
  var robe = look.robe, sash = look.sash, skin = look.skin, hc = look.hairCol;
  var dark = "rgba(0,0,0,.22)", line = "#2b2118";
  if (look.kind === "board") {
    var ch = /告示/.test(look.name) ? "告" : "榜";
    return '<svg style="width:100%;height:100%;display:block" viewBox="0 0 240 330" role="img" aria-label="' + escapeHtml(look.name) + '">' +
      '<circle cx="120" cy="150" r="104" fill="rgba(246,236,210,.10)"/>' +
      '<circle cx="120" cy="150" r="104" fill="none" stroke="rgba(217,164,65,.5)" stroke-width="3"/>' +
      '<g class="mx17Fig"><ellipse cx="120" cy="306" rx="76" ry="12" fill="rgba(0,0,0,.35)"/>' +
      '<rect x="58" y="120" width="16" height="182" rx="5" fill="#6e4a2f"/>' +
      '<rect x="166" y="120" width="16" height="182" rx="5" fill="#6e4a2f"/>' +
      '<path d="M34 62 L206 62 L196 40 L44 40 Z" fill="#8c4a2f"/>' +
      '<rect x="42" y="62" width="156" height="150" rx="8" fill="#7a5a34" stroke="#54371f" stroke-width="4"/>' +
      '<rect x="56" y="76" width="128" height="122" rx="4" fill="#f6ecd2"/>' +
      '<text x="120" y="152" text-anchor="middle" font-size="72" font-weight="900" ' +
      'font-family="\'Noto Serif TC\',serif" fill="#8c2b21">' + ch + '</text>' +
      '<path d="M70 172 h100 M78 186 h84" stroke="#8a7a5a" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="150" y="160" width="24" height="24" rx="3" fill="#c0392b"/>' +
      '<text x="162" y="178" text-anchor="middle" font-size="14" font-weight="900" fill="#fff7e0">印</text>' +
      '<circle cx="56" cy="76" r="4" fill="#d9a441"/><circle cx="184" cy="76" r="4" fill="#d9a441"/>' +
      '<circle cx="56" cy="198" r="4" fill="#d9a441"/><circle cx="184" cy="198" r="4" fill="#d9a441"/>' +
      '</g></svg>';
  }
  // 紋樣
  var pat = "";
  if (look.pattern === "cloud") pat =
    '<path d="M84 196 q12-12 24 0 q12-12 24 0 M96 224 q12-12 24 0 q12-12 24 0" fill="none" stroke="rgba(246,236,210,.55)" stroke-width="4" stroke-linecap="round"/>';
  else if (look.pattern === "coin") pat =
    '<circle cx="92" cy="198" r="9" fill="none" stroke="rgba(242,209,107,.8)" stroke-width="3.5"/>' +
    '<circle cx="148" cy="198" r="9" fill="none" stroke="rgba(242,209,107,.8)" stroke-width="3.5"/>' +
    '<circle cx="120" cy="228" r="9" fill="none" stroke="rgba(242,209,107,.65)" stroke-width="3.5"/>';
  else if (look.pattern === "flame") pat =
    '<path d="M92 232 q6-20 14-26 q-2 14 6 20 q8-8 6-18 q12 12 8 24 q-16 8-34 0z" fill="rgba(255,150,80,.75)"/>' +
    '<path d="M132 232 q6-16 12-20 q0 10 6 14 q6-6 5-14 q10 10 6 20 q-14 6-29 0z" fill="rgba(255,190,90,.7)"/>';
  else if (look.pattern === "wave") pat =
    '<path d="M70 210 q14-14 28 0 q14 14 28 0 q14-14 28 0 q14 14 28 0" fill="none" stroke="rgba(160,220,240,.75)" stroke-width="4.5" stroke-linecap="round"/>' +
    '<path d="M78 234 q14-14 28 0 q14 14 28 0 q14-14 28 0" fill="none" stroke="rgba(160,220,240,.5)" stroke-width="4.5" stroke-linecap="round"/>';
  else if (look.pattern === "flower") pat =
    '<g fill="rgba(246,200,220,.85)"><circle cx="90" cy="200" r="6"/><circle cx="102" cy="200" r="6"/>' +
    '<circle cx="96" cy="191" r="6"/><circle cx="96" cy="209" r="6"/></g><circle cx="96" cy="200" r="4" fill="#f2d16b"/>' +
    '<g fill="rgba(246,200,220,.7)"><circle cx="142" cy="228" r="5"/><circle cx="152" cy="228" r="5"/>' +
    '<circle cx="147" cy="220" r="5"/><circle cx="147" cy="236" r="5"/></g><circle cx="147" cy="228" r="3.4" fill="#f2d16b"/>';
  // 道具（右手組內，動作時跟住郁）
  var propR = "", propL = "", backProp = "";
  if (look.prop === "hammer") propR =
    '<rect x="176" y="118" width="9" height="58" rx="4" fill="#8a6a42" transform="rotate(14 180 166)"/>' +
    '<rect x="158" y="100" width="44" height="24" rx="5" fill="#5a5a66" stroke="#34343f" stroke-width="3" transform="rotate(14 180 112)"/>';
  else if (look.prop === "sword") propR =
    '<path d="M186 168 L214 84 L222 78 L202 166 Z" fill="#d8dee6" stroke="#8a94a2" stroke-width="2.5"/>' +
    '<rect x="172" y="160" width="26" height="8" rx="3" fill="#d9a441" transform="rotate(-24 185 164)"/>' +
    '<rect x="178" y="166" width="9" height="22" rx="4" fill="#54371f" transform="rotate(-24 182 176)"/>' +
    '<circle cx="176" cy="190" r="5" fill="#c0392b"/>';
  else if (look.prop === "staff") propR =
    '<rect x="188" y="66" width="8" height="218" rx="4" fill="#7a5a34"/>' +
    '<circle cx="192" cy="60" r="11" fill="none" stroke="#d9a441" stroke-width="4"/>' +
    '<circle cx="192" cy="60" r="4" fill="#c0392b"/>';
  else if (look.prop === "abacus") propR =
    '<rect x="152" y="140" width="58" height="40" rx="5" fill="#8a6a42" stroke="#54371f" stroke-width="3.5"/>' +
    '<path d="M152 154 h58" stroke="#54371f" stroke-width="3"/>' +
    '<g fill="#f2d16b"><circle cx="164" cy="147" r="4.5"/><circle cx="178" cy="147" r="4.5"/><circle cx="196" cy="147" r="4.5"/>' +
    '<circle cx="164" cy="167" r="4.5"/><circle cx="186" cy="167" r="4.5"/><circle cx="200" cy="167" r="4.5"/></g>';
  else if (look.prop === "fan") propR =
    '<path d="M182 168 L146 116 A52 52 0 0 1 216 112 Z" fill="#f6ecd2" stroke="#c9557a" stroke-width="3"/>' +
    '<path d="M182 168 L164 122 M182 168 L182 116 M182 168 L200 120" stroke="#d9a441" stroke-width="2.5"/>' +
    '<circle cx="182" cy="130" r="7" fill="rgba(201,85,122,.55)"/>';
  else if (look.prop === "scroll") propR =
    '<rect x="158" y="146" width="52" height="26" rx="12" fill="#f6ecd2" stroke="#c9a86a" stroke-width="3"/>' +
    '<rect x="178" y="146" width="10" height="26" fill="#c0392b"/>';
  else if (look.prop === "book") propR =
    '<path d="M156 142 q14-8 28 0 v36 q-14-8-28 0z" fill="#31556e"/>' +
    '<path d="M212 142 q-14-8-28 0 v36 q14-8 28 0z" fill="#3a6e8a"/>' +
    '<path d="M184 142 v36" stroke="#f6ecd2" stroke-width="3"/>' +
    '<path d="M164 152 h14 M164 162 h14 M192 152 h14 M192 162 h14" stroke="#f6ecd2" stroke-width="2.6" stroke-linecap="round"/>';
  else if (look.prop === "banner") propR =
    '<rect x="196" y="34" width="7" height="240" rx="3.5" fill="#7a5a34"/>' +
    '<path d="M203 40 h30 v74 l-15-12 l-15 12z" fill="#f6ecd2" stroke="#8c2b21" stroke-width="3"/>' +
    '<text x="218" y="86" text-anchor="middle" font-size="26" font-weight="900" ' +
    'font-family="\'Noto Serif TC\',serif" fill="#8c2b21">籤</text>';
  else if (look.prop === "whip") propR =
    '<path d="M184 166 q34-6 30-44 q-2-22 14-30" fill="none" stroke="#54371f" stroke-width="5" stroke-linecap="round"/>' +
    '<rect x="176" y="160" width="9" height="26" rx="4" fill="#8a6a42" transform="rotate(18 180 172)"/>';
  else if (look.prop === "teapot") propR =
    '<ellipse cx="186" cy="158" rx="24" ry="18" fill="#7a9aaa" stroke="#4a6e7d" stroke-width="3"/>' +
    '<path d="M164 152 l-16-8 l4 14z" fill="#7a9aaa"/><path d="M208 148 q16 2 10 18" fill="none" stroke="#4a6e7d" stroke-width="4.5"/>' +
    '<circle cx="186" cy="138" r="5" fill="#4a6e7d"/>';
  if (look.prop === "basket") propL =
    '<path d="M22 178 h62 l-9 40 h-44z" fill="#b08a5e" stroke="#7a5a34" stroke-width="3.5"/>' +
    '<path d="M28 192 h50 M34 206 h38" stroke="#7a5a34" stroke-width="3"/>' +
    '<path d="M34 178 q19-30 38 0" fill="none" stroke="#7a5a34" stroke-width="4.5"/>' +
    '<g><circle cx="40" cy="168" r="9" fill="#d96a8a"/><circle cx="58" cy="160" r="10" fill="#f2d16b"/>' +
    '<circle cx="74" cy="168" r="9" fill="#c9557a"/><circle cx="49" cy="174" r="7" fill="#8e5aa8"/></g>';
  if (look.prop === "pole") backProp =
    '<rect x="8" y="86" width="224" height="9" rx="4.5" fill="#8a6a42" transform="rotate(-4 120 90)"/>' +
    '<path d="M26 92 l-12 44 h44 l-10-44z" fill="#c9a86a" stroke="#8a6a42" stroke-width="3"/>' +
    '<path d="M196 76 l-8 44 h42 l-12-44z" fill="#a8b89a" stroke="#6e7d5e" stroke-width="3"/>';
  if (look.kind === "waiter") backProp +=
    '<path d="M78 92 q-16 44-8 84 l22 4 q-6-44 2-82z" fill="#f6ecd2" stroke="#c9b48a" stroke-width="2.5"/>';
  // 髮型／帽
  var hairBack = "", hairTop = "";
  if (look.female) hairBack =
    '<path d="M82 40 q-10 70 2 118 l20 0 q-8-60-4-112z" fill="' + hc + '"/>' +
    '<path d="M158 40 q10 70-2 118 l-20 0 q8-60 4-112z" fill="' + hc + '"/>';
  if (look.hair === "bunF" || look.hair === "bunGrey") {
    var bc = look.hair === "bunGrey" ? "#c9c2b4" : hc;
    hairTop = '<path d="M84 52 a36 34 0 0 1 72 0 l-6-8 q-30-16-60 0z" fill="' + bc + '"/>' +
      '<circle cx="120" cy="16" r="15" fill="' + bc + '"/>' +
      '<rect x="96" y="12" width="48" height="6" rx="3" fill="#d9a441"/>' +
      '<circle cx="146" cy="15" r="6" fill="#c9557a"/>' +
      '<g class="mx17Ribbon"><path d="M146 20 q8 22 2 40 l-10-4 q4-18 0-34z" fill="#d96a8a"/></g>';
  } else if (look.hair === "bald") {
    hairTop = '<path d="M92 40 a30 26 0 0 1 56 0 q-28-12-56 0z" fill="rgba(255,255,255,.28)"/>' +
      '<circle cx="104" cy="30" r="3" fill="#8c4a2f"/><circle cx="120" cy="26" r="3" fill="#8c4a2f"/>' +
      '<circle cx="136" cy="30" r="3" fill="#8c4a2f"/>';
  } else if (look.hair === "official") {
    hairTop = '<ellipse cx="72" cy="34" rx="26" ry="11" fill="#2b2b33" transform="rotate(-16 72 34)"/>' +
      '<ellipse cx="168" cy="34" rx="26" ry="11" fill="#2b2b33" transform="rotate(16 168 34)"/>' +
      '<path d="M86 48 a34 32 0 0 1 68 0 l-4 6 h-60z" fill="#2b2b33"/>' +
      '<rect x="104" y="18" width="32" height="16" rx="5" fill="#34343f"/>' +
      '<circle cx="120" cy="38" r="7" fill="#d9a441"/>';
  } else if (look.hair === "headband") {
    hairTop = '<path d="M84 50 a36 34 0 0 1 72 0 l-6-8 q-30-16-60 0z" fill="' + hc + '"/>' +
      '<rect x="82" y="34" width="76" height="15" rx="7" fill="#c0392b"/>' +
      '<path d="M156 40 q18 4 22 20 l-12 4 q-4-12-14-16z" fill="#96281b"/>' +
      '<circle cx="120" cy="41" r="6" fill="#f2d16b"/>';
  } else if (look.hair === "straw") {
    hairTop = '<ellipse cx="120" cy="36" rx="62" ry="16" fill="#e3c88f" stroke="#b89a62" stroke-width="3"/>' +
      '<path d="M92 34 a28 22 0 0 1 56 0z" fill="#d9b478"/>' +
      '<path d="M92 34 h56" stroke="#8c2b21" stroke-width="5"/>';
  } else if (look.hair === "capScholar") {
    hairTop = '<path d="M88 46 v-24 h64 v24 q-32-12-64 0z" fill="#31556e"/>' +
      '<rect x="82" y="42" width="76" height="9" rx="4" fill="#23404f"/>' +
      '<path d="M152 30 q16 10 14 30 l-11-3 q1-16-8-24z" fill="#31556e"/>';
  } else if (look.hair === "capFortune") {
    hairTop = '<path d="M86 48 a34 34 0 0 1 68 0 l-6 5 h-56z" fill="#4a4a5a"/>' +
      '<circle cx="120" cy="16" r="9" fill="#4a4a5a"/>' +
      '<circle cx="120" cy="34" r="7" fill="#f6ecd2"/><path d="M113 34 a7 7 0 0 1 14 0z" fill="#2b2118"/>';
  } else if (look.hair === "capConstable") {
    hairTop = '<path d="M86 48 a34 32 0 0 1 68 0 l-5 6 h-58z" fill="#31556e"/>' +
      '<rect x="84" y="44" width="72" height="10" rx="5" fill="#c0392b"/>' +
      '<circle cx="120" cy="32" r="8" fill="#d9a441"/>';
  } else if (look.hair === "capWaiter") {
    hairTop = '<path d="M88 48 a32 30 0 0 1 64 0 l-6 5 h-52z" fill="' + hc + '"/>' +
      '<rect x="94" y="24" width="52" height="14" rx="7" fill="#f6ecd2" stroke="#c9b48a" stroke-width="2.5"/>';
  } else { // capElder / capShop / topknot
    hairTop = '<path d="M84 52 a36 34 0 0 1 72 0 l-6-8 q-30-16-60 0z" fill="' + hc + '"/>' +
      '<path d="M94 34 a26 22 0 0 1 52 0 l-4 8 h-44z" fill="' + (look.hair === "capShop" ? "#6e4a2f" : "#5a4630") + '"/>' +
      '<circle cx="120" cy="14" r="9" fill="' + (look.hair === "capShop" ? "#6e4a2f" : "#5a4630") + '"/>';
  }
  // 鬍鬚
  var beardSvg = "";
  if (look.beard === "long") beardSvg =
    '<path d="M94 66 q26 16 52 0 q-4 52-26 66 q-22-14-26-66z" fill="#d8d2c4"/>' +
    '<path d="M108 84 q2 30 12 42 M132 84 q-2 30-12 42" stroke="#b8b0a0" stroke-width="3" fill="none"/>';
  else if (look.beard === "short") beardSvg =
    '<path d="M96 68 q24 14 48 0 q-4 30-24 36 q-20-6-24-36z" fill="#3a2c20"/>';
  else if (look.beard === "moustache") beardSvg =
    '<path d="M120 72 q-16-8-26 2 q14 8 26 2zM120 72 q16-8 26 2 q-14 8-26 2z" fill="#3a2c20"/>';
  // 五官（表情組，CSS 開關）
  var browCol = look.hair === "bunGrey" ? "#a89f8e" : "#2b2118";
  var face =
    '<g class="mx17Brow brow-normal" stroke="' + browCol + '" stroke-width="4.5" stroke-linecap="round" fill="none">' +
    '<path d="M94 46 q12-6 24-1"/><path d="M122 45 q12-5 24 1"/></g>' +
    '<g class="mx17Brow brow-happy" stroke="' + browCol + '" stroke-width="4.5" stroke-linecap="round" fill="none">' +
    '<path d="M94 42 q12-8 24-2"/><path d="M122 40 q12-6 24 2"/></g>' +
    '<g class="mx17Brow brow-stern" stroke="' + browCol + '" stroke-width="5" stroke-linecap="round" fill="none">' +
    '<path d="M94 40 l24 9"/><path d="M146 40 l-24 9"/></g>' +
    '<g class="mx17Brow brow-worried" stroke="' + browCol + '" stroke-width="4.5" stroke-linecap="round" fill="none">' +
    '<path d="M94 48 l24-9"/><path d="M146 48 l-24-9"/></g>' +
    '<g class="mx17Brow brow-surprised" stroke="' + browCol + '" stroke-width="4.5" stroke-linecap="round" fill="none">' +
    '<path d="M94 38 q12-7 24-1"/><path d="M122 37 q12-6 24 1"/></g>' +
    '<g class="mx17Eyes eyes-normal"><g class="mx17EyeN">' +
    '<ellipse cx="106" cy="58" rx="8.5" ry="9.5" fill="#fff"/><ellipse cx="134" cy="58" rx="8.5" ry="9.5" fill="#fff"/>' +
    '<circle cx="106" cy="59" r="4.4" fill="' + line + '"/><circle cx="134" cy="59" r="4.4" fill="' + line + '"/>' +
    '<circle cx="107.5" cy="57.5" r="1.5" fill="#fff"/><circle cx="135.5" cy="57.5" r="1.5" fill="#fff"/></g></g>' +
    '<g class="mx17Eyes eyes-happy" stroke="' + line + '" stroke-width="4.5" stroke-linecap="round" fill="none">' +
    '<path d="M97 60 q9-10 18 0"/><path d="M125 60 q9-10 18 0"/></g>' +
    '<g class="mx17Eyes eyes-calm" stroke="' + line + '" stroke-width="4.2" stroke-linecap="round" fill="none">' +
    '<path d="M97 57 q9 5 18 0"/><path d="M125 57 q9 5 18 0"/></g>' +
    '<g class="mx17Eyes eyes-stern">' +
    '<path d="M97 54 h18 l-3 8 h-12z" fill="#fff"/><path d="M143 54 h-18 l3 8 h12z" fill="#fff"/>' +
    '<circle cx="106" cy="59" r="3.6" fill="' + line + '"/><circle cx="134" cy="59" r="3.6" fill="' + line + '"/></g>' +
    '<g class="mx17Eyes eyes-wide">' +
    '<ellipse cx="106" cy="58" rx="9.5" ry="11" fill="#fff"/><ellipse cx="134" cy="58" rx="9.5" ry="11" fill="#fff"/>' +
    '<circle cx="106" cy="60" r="3.4" fill="' + line + '"/><circle cx="134" cy="60" r="3.4" fill="' + line + '"/></g>' +
    '<g class="mx17Eyes eyes-fear">' +
    '<ellipse cx="106" cy="58" rx="10" ry="11.5" fill="#fff"/><ellipse cx="134" cy="58" rx="10" ry="11.5" fill="#fff"/>' +
    '<circle cx="106" cy="61" r="2.6" fill="' + line + '"/><circle cx="134" cy="61" r="2.6" fill="' + line + '"/></g>' +
    '<path d="M120 62 q4 8-2 12" fill="none" stroke="rgba(160,110,70,.8)" stroke-width="3" stroke-linecap="round"/>' +
    '<g class="mx17Blush" fill="rgba(240,140,150,.55)">' +
    '<ellipse cx="92" cy="72" rx="10" ry="6"/><ellipse cx="148" cy="72" rx="10" ry="6"/></g>' +
    '<g class="mx17Sweat"><path d="M162 44 q8 12 0 18 q-8-6 0-18z" fill="#7ac7f2"/></g>' +
    '<g class="mx17Vein" stroke="#c0392b" stroke-width="3.6" stroke-linecap="round">' +
    '<path d="M158 30 v14 M151 37 h14 M153 32 l10 10 M163 32 l-10 10"/></g>';
  var mouthY = look.beard === "long" || look.beard === "short" ? 80 : 82;
  var mouths =
    '<path class="mx17Mouth mouth-neutral" d="M108 ' + mouthY + ' q12 7 24 0" fill="none" stroke="#8a4a3a" stroke-width="4" stroke-linecap="round"/>' +
    '<path class="mx17Mouth mouth-calm" d="M110 ' + mouthY + ' q10 5 20 0" fill="none" stroke="#8a4a3a" stroke-width="3.6" stroke-linecap="round"/>' +
    '<path class="mx17Mouth mouth-happy" d="M104 ' + (mouthY - 2) + ' q16 16 32 0 q-4 14-16 14 q-12 0-16-14z" fill="#7a3428"/>' +
    '<g class="mx17Mouth mouth-laugh"><path d="M100 ' + (mouthY - 3) + ' q20 22 40 0 q-5 20-20 20 q-15 0-20-20z" fill="#7a3428"/>' +
    '<ellipse cx="120" cy="' + (mouthY + 11) + '" rx="10" ry="5" fill="#d96a7a"/></g>' +
    '<path class="mx17Mouth mouth-stern" d="M107 ' + (mouthY + 2) + ' h26" stroke="#8a4a3a" stroke-width="4.4" stroke-linecap="round"/>' +
    '<path class="mx17Mouth mouth-worried" d="M106 ' + (mouthY + 3) + ' q7-6 14 0 q7 6 14 0" fill="none" stroke="#8a4a3a" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse class="mx17Mouth mouth-surprised" cx="120" cy="' + (mouthY + 3) + '" rx="8" ry="10" fill="#7a3428"/>' +
    '<path class="mx17Mouth mouth-fear" d="M107 ' + (mouthY + 2) + ' q6-7 13 0 q6 7 13 0 l-3 8 h-20z" fill="#7a3428"/>' +
    '<path class="mx17Mouth mouth-sad" d="M108 ' + (mouthY + 7) + ' q12-8 24 0" fill="none" stroke="#8a4a3a" stroke-width="4" stroke-linecap="round"/>' +
    '<path class="mx17Mouth mouth-proud" d="M106 ' + (mouthY + 1) + ' q16 4 28-5" fill="none" stroke="#8a4a3a" stroke-width="4.2" stroke-linecap="round"/>';
  var apron = look.kind === "smith" ?
    '<path d="M92 108 h56 l8 118 h-72z" fill="#4a3a2c" opacity=".92"/>' +
    '<rect x="104" y="150" width="32" height="26" rx="4" fill="none" stroke="#8a6a42" stroke-width="3"/>' : "";
  var beads = look.prop === "beads" ?
    '<g fill="#8c4a2f"><circle cx="98" cy="104" r="5"/><circle cx="108" cy="114" r="5"/>' +
    '<circle cx="120" cy="118" r="5.5"/><circle cx="132" cy="114" r="5"/><circle cx="142" cy="104" r="5"/></g>' : "";
  var monkSash = look.kind === "monk" ?
    '<path d="M84 96 L156 150 L148 168 L76 114z" fill="#8c2b21" opacity=".9"/>' : "";
  return '<svg style="width:100%;height:100%;display:block" viewBox="0 0 240 330" role="img" aria-label="' + escapeHtml(look.name) + '人像">' +
    '<circle cx="120" cy="152" r="106" fill="rgba(246,236,210,.10)"/>' +
    '<circle cx="120" cy="152" r="106" fill="none" stroke="rgba(217,164,65,.5)" stroke-width="3"/>' +
    '<path d="M36 96 q18-16 36 0 M168 84 q18-16 36 0 M44 236 q16-14 32 0" fill="none" ' +
    'stroke="rgba(246,236,210,.28)" stroke-width="5" stroke-linecap="round"/>' +
    '<g class="mx17Fig">' +
    '<ellipse cx="120" cy="310" rx="74" ry="12" fill="rgba(0,0,0,.35)"/>' + backProp +
    '<path d="M94 238 h22 v52 h-22zM124 238 h22 v52 h-22z" fill="#3a3a44"/>' +
    '<path d="M86 288 h36 v13 h-38zM118 288 h36 v13 h-38z" fill="#2b2118"/>' +
    '<g class="mx17Torso">' +
    '<path d="M76 148 L164 148 L180 254 Q120 270 60 254 Z" fill="' + robe + '"/>' +
    '<path d="M120 148 L164 148 L180 254 Q150 262 120 264 Z" fill="' + dark + '"/>' +
    pat +
    '<path d="M62 242 Q120 258 178 242 L180 254 Q120 270 60 254 Z" fill="' + sash + '" opacity=".9"/>' +
    '<path d="M74 94 Q120 78 166 94 L170 156 Q120 170 70 156 Z" fill="' + robe + '"/>' +
    '<path d="M120 84 Q150 84 166 94 L170 156 Q146 164 120 166 Z" fill="' + dark + '"/>' +
    apron + monkSash +
    '<path d="M96 86 L120 116 L144 86 L132 80 L120 98 L108 80 Z" fill="#f6ecd2"/>' +
    '<path d="M96 86 L120 116 L144 86" fill="none" stroke="' + sash + '" stroke-width="5" stroke-linejoin="round"/>' +
    beads +
    '<rect x="70" y="146" width="100" height="17" rx="4" fill="' + sash + '"/>' +
    '<rect x="110" y="148" width="20" height="13" rx="3" fill="#d9a441" stroke="rgba(0,0,0,.35)"/>' +
    '<path d="M138 163 h15 l-3 34 h-10z" fill="' + sash + '"/>' +
    '</g>' +
    '<g class="mx17ArmL"><path d="M78 96 L44 158 L70 172 L90 120 Z" fill="' + robe + '"/>' +
    '<path d="M44 158 L70 172 L66 182 L40 168 Z" fill="' + sash + '"/>' +
    '<circle cx="54" cy="178" r="12" fill="' + skin + '"/>' + propL + '</g>' +
    '<g class="mx17ArmR"><path d="M162 96 L196 158 L170 172 L150 120 Z" fill="' + robe + '"/>' +
    '<path d="M196 158 L170 172 L174 182 L200 168 Z" fill="' + sash + '"/>' +
    propR + '<circle cx="186" cy="178" r="12" fill="' + skin + '"/></g>' +
    '<g class="mx17Head">' + hairBack +
    '<rect x="108" y="82" width="24" height="22" rx="7" fill="' + skin + '"/>' +
    '<circle cx="84" cy="58" r="9" fill="' + skin + '"/><circle cx="156" cy="58" r="9" fill="' + skin + '"/>' +
    '<ellipse cx="120" cy="56" rx="37" ry="41" fill="' + skin + '"/>' +
    beardSvg + face + mouths + hairTop +
    '</g></g></svg>';
}


// fx3-27 對話框人物換新形象：非江湖人 NPC 用四方向圖 front idle 大圖
// （換袍色／髮色快取 canvas），懸賞榜告示保留舊 SVG；江湖人表情圖／影片唔郁。
var mx27DlgSeq = 0;
function mx27DlgPortrait(look) {
  var set = (typeof HERO_WALK !== "undefined") ? HERO_WALK[look.wt || "blade"] : null;
  if (!set) return mx17PortraitSvg(look);
  var id = "mx27DlgImg" + (++mx27DlgSeq);
  var robe = look.robe, hair = look.hairCol || "#241a12";
  function fill(tries) {
    var el = document.getElementById(id);
    if (!el) return;
    var cv = (typeof heroSpriteFrom === "function")
      ? heroSpriteFrom("npcwalk|" + (look.wt || "blade") + "|front-idle|" + robe + "|" + hair,
          set["front-idle"], robe, hair) : null;
    if (cv) { try { el.src = cv.toDataURL(); } catch (e) {} return; }
    if (tries < 20) setTimeout(function () { fill(tries + 1); }, 150);
  }
  setTimeout(function () { fill(0); }, 0);
  return '<div class="mx27DlgFig"><img id="' + id + '" src="' + set["front-idle"] +
    '" alt="' + escapeHtml(look.name) + '" draggable="false"></div>';
}

// ---- 表情動作判定（台詞情緒 + NPC 性格 + 玩家境界／惡名）----
function mx17Emotion(name, text, options, look) {
  var t = String(text || "");
  var opts = (options || []).map(function (o) { return o.label || ""; }).join(" ");
  var hash = look.hash + t.length;
  function pick(arr) { return arr[hash % arr.length]; }
  var civilian = ["elder", "shop", "granny", "waiter", "porter", "carriage", "scholar"].indexOf(look.kind) >= 0;
  var jimo = false;
  try { jimo = typeof factionDef === "function" && factionDef() && factionDef().name === "極魔"; } catch (e) {}
  if (look.kind === "board") return ["neutral", "none"];
  if (char && civilian && (char.infamy >= 60 || jimo) &&
      /極魔|惡名|紅名|嚇|官府|告示|唔好喺城/.test(t + name)) return ["fear", "plead"];
  if (char && civilian && char.infamy >= 60) return ["worried", "plead"];
  if (/哈哈|笑死|好笑/.test(t)) return ["laugh", "laugh"];
  if (/交任務|領獎勵|領 300|領 600|領 2500|打得好|後生可畏|恭喜|成功啦|除咗|通晒|有出息/.test(t + opts))
    return ["happy", pick(["nod", "wave", "bow"])];
  if (/吓|竟然|原來你|乜嘢|唔係掛|點解會/.test(t)) return ["surprised", "wave"];
  if (/危險|血唔夠|唔夠銀|銀兩唔夠|小心啲|愁|病|唔好心急/.test(t))
    return ["worried", pick(["shake", "think", "explain"])];
  if (/唔准|規矩|警告|唔好惹|追捕|官府|考試|考過|唔合格|開紅.*小心|小心開紅/.test(t))
    return ["stern", pick(["point", "hips", "shake"])];
  if (/唉|可惜|冇辦法|遲啲先|唔好意思/.test(t)) return ["sad", "sigh"];
  if (/歡迎|客官|請入|隨便睇|新入|招牌|老字號|鎮店|平靚正/.test(t))
    return ["happy", look.kind === "shop" ? "welcome" : pick(["wave", "nod"])];
  if (/多謝|唔該|好膽識|好！|啱好|夠你忙|夠俾/.test(t)) return ["happy", pick(["nod", "bow", "wave"])];
  if (look.kind === "monk") return ["calm", "bow"];
  if (look.kind === "official" || look.kind === "constable") return ["stern", pick(["explain", "point"])];
  if (look.kind === "instructor" || look.kind === "escort") return ["proud", pick(["hips", "point"])];
  if (look.kind === "smith") return ["proud", pick(["hips", "explain"])];
  if (look.kind === "shop" || look.kind === "waiter") return ["happy", pick(["welcome", "explain"])];
  if (look.kind === "elder" || look.kind === "sage") return ["neutral", pick(["beard", "explain", "nod"])];
  if (look.kind === "heroine") return ["happy", pick(["wave", "hips", "nod"])];
  if (look.kind === "granny") return ["happy", pick(["nod", "wave"])];
  if (look.kind === "carriage" || look.kind === "porter") return ["neutral", pick(["explain", "wave"])];
  if (look.kind === "scholar") return ["neutral", pick(["think", "explain"])];
  return ["neutral", pick(["nod", "explain", "bow"])];
}

// ---- 對話 DOM 重排：左人像舞台（名＋身份牌喺像下），右文字＋選項 ----
var mx17StageEl = null;
function mx17EnsureDlgDom() {
  var dlg = $("dialogue");
  if (!dlg || mx17StageEl) return;
  var head = dlg.querySelector(".mxDlgHead");
  var body = dlg.querySelector(".mxDlgBody");
  var opts = $("dlgOpts");
  if (!head || !body || !opts) return;
  var stage = document.createElement("div");
  stage.className = "mx17Stage emo-neutral ges-none";
  stage.id = "mx17Stage";
  stage.innerHTML = '<div class="mx17StageSvg" style="flex:1 1 auto;min-height:0;width:100%;display:flex"></div>';
  var main = document.createElement("div");
  main.className = "mx17Main";
  dlg.insertBefore(stage, dlg.firstChild);
  dlg.appendChild(main);
  stage.appendChild(head);
  main.appendChild(body);
  main.appendChild(opts);
  mx17StageEl = stage;
}

// ---- batch3b-15/16/17 江湖人表情條（十一位全齊：青衣／阿鐵／長槍趙／鐵拳嫂／
// 小燕／無影／素問／玄僧／莫高畫師／開封捕頭／泰山劍客）----
// 每人一張 3×4 共 12 格（social-3 起 11/11 新臉全 960×1200 全幅格線），順序固定：
// 平靜、微笑、堅定、怒喝、落淚、驚訝、羞澀、疲倦、戒備、大笑、負傷、安睡。
// 圖係獨立檔案（expr 資料夾每人一張 webp，唔 base64 入 JS；分拆版 PWA precache、
// 單檔版 embed 跟 title 影片做法，由 split_web.py 處理）。grid 係每張圖格線
// 範圍（像素，逐張量度），裁格時每邊收窄約 8% 避開薄墨邊框同間距。
// 舊玄僧闊扁帶 zoom／無影 900 寬修正已隨 social-3 新圖移除。
// 表情規則：一般對話平靜；故事章節／好感節點由 mxExprSet 指定；
// 切磋／贈禮／請教結果指定相應表情；人物誌平靜；冇指定一律平靜。
var MX_EXPR_NAMES = ["平靜", "微笑", "堅定", "怒喝", "落淚", "驚訝",
  "羞澀", "疲倦", "戒備", "大笑", "負傷", "安睡"];
var MX_EXPR_DEFS = {
  // social-2 首批三位＋social-3 餘下八位新臉，11/11 全換：960×1200 全幅
  // 3×4 格線貼邊，grid 用全幅，裁格收窄避墨邊，唔拉伸；影片頭像維持舊臉。
  qingyi:     { name: "青衣",   src: "assets/expr/qingyi.webp?v=2026.12.17-a1",     grid: [0, 960, 0, 1200] },
  atie:       { name: "阿鐵",   src: "assets/expr/atie.webp?v=2026.12.17-a1",       grid: [0, 960, 0, 1200] },
  changqiang: { name: "長槍趙", src: "assets/expr/changqiang.webp?v=2026.12.17-a1", grid: [0, 960, 0, 1200] },
  tiequan:    { name: "鐵拳嫂", src: "assets/expr/tiequan.webp?v=2026.12.17-a1",    grid: [0, 960, 0, 1200] },
  xiaoyan:    { name: "小燕",   src: "assets/expr/xiaoyan.webp?v=2026.12.17-a1",    grid: [0, 960, 0, 1200] },
  wuying:     { name: "無影",   src: "assets/expr/wuying.webp?v=2026.12.17-a1",     grid: [0, 960, 0, 1200] },
  suwen:      { name: "素問",     src: "assets/expr/suwen.webp?v=2026.12.17-a1",        grid: [0, 960, 0, 1200] },
  xuanseng:   { name: "玄僧",     src: "assets/expr/xuanseng.webp?v=2026.12.17-a1",     grid: [0, 960, 0, 1200] },
  huashi:     { name: "莫高畫師", src: "assets/expr/huashi.webp?v=2026.12.17-a1",       grid: [0, 960, 0, 1200] },
  butou:      { name: "開封捕頭", src: "assets/expr/butou.webp?v=2026.12.17-a1",        grid: [0, 960, 0, 1200] },
  taishanjianke: { name: "泰山劍客", src: "assets/expr/taishanjianke.webp?v=2026.12.17-a1", grid: [0, 960, 0, 1200] }
};
var mxExprNext = null; // 一次性指定：{id, idx}，下一個對話用完即清
function mxExprIdx(expr) {
  if (typeof expr === "number") return Math.max(0, Math.min(11, Math.floor(expr)));
  var i = MX_EXPR_NAMES.indexOf(expr);
  return i >= 0 ? i : 0;
}
function mxExprIdForName(name) {
  var n = String(name || "");
  for (var id in MX_EXPR_DEFS) {
    var dn = MX_EXPR_DEFS[id].name;
    if (n === dn || n.indexOf(dn + " ") === 0 || n.indexOf(dn + "·") === 0 ||
        n.indexOf(dn + " ·") === 0) return id;
  }
  return null;
}
// 指定下一個對話嘅表情（故事／好感節點／切磋贈禮請教結果用）
function mxExprSet(idOrName, expr) {
  var id = MX_EXPR_DEFS[idOrName] ? idOrName : mxExprIdForName(idOrName);
  mxExprNext = id ? { id: id, idx: mxExprIdx(expr) } : null;
}
function mxExprStyle(id, expr) {
  var def = MX_EXPR_DEFS[id];
  if (!def) return "";
  var idx = mxExprIdx(expr), col = idx % 3, row = Math.floor(idx / 3);
  var W = def.w || 960, H = def.h || 1200; // 無影 900×1200，唔用實際尺寸裁格會走樣
  var g = def.grid, cellW = (g[1] - g[0]) / 3 / W, cellH = (g[3] - g[2]) / 4 / H;
  var winW = cellW * 0.84 * (def.zoom || 1), winH = winW * (W / H); // 正方形框：高窗 = 寬窗 × 圖寬高比
  var cx = g[0] / W + cellW * (col + 0.5);
  var cy = g[2] / H + cellH * (row + 0.5);
  var px = (cx - winW / 2) / (1 - winW) * 100;
  var py = (cy - winH / 2) / (1 - winH) * 100;
  return "background-image:url(" + def.src + ");background-size:" +
    (100 / winW).toFixed(2) + "% auto;background-position:" +
    px.toFixed(2) + "% " + py.toFixed(2) + "%";
}
var mxExprLoaded = {}, mxExprLoading = {};
function mxExprMarkReady(id) {
  mxExprLoaded[id] = true; delete mxExprLoading[id];
  var els = document.querySelectorAll('[data-mxexpr^="' + id + ':"]');
  for (var i = 0; i < els.length; i++) els[i].classList.add("mxExprReady");
}
// social-2：表情圖背景預載（低優先，唔阻開機）；未載入完先顯示水墨佔位，
// 載入完即淡出佔位。首次打開知交名錄唔再空白圓圈、唔使重開先齊。
function mxExprPreload(ids) {
  var list = ids && ids.length ? ids : Object.keys(MX_EXPR_DEFS);
  list.forEach(function (id) {
    var def = MX_EXPR_DEFS[id];
    if (!def || mxExprLoaded[id] || mxExprLoading[id]) return;
    mxExprLoading[id] = true;
    var img = new Image();
    try { img.fetchPriority = "low"; } catch (e) {}
    img.decoding = "async";
    img.onload = function () { mxExprMarkReady(id); };
    img.onerror = function () { delete mxExprLoading[id]; }; // 失敗保留佔位，下次再試
    img.src = def.src;
    if (img.complete && img.naturalWidth > 0) mxExprMarkReady(id);
  });
}
function mxExprPreloadIdle() {
  var run = function () { mxExprPreload(); };
  if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 2500 });
  else setTimeout(run, 600);
}
function mxExprHtml(id, expr, cls) {
  var def = MX_EXPR_DEFS[id];
  if (!def) return "";
  if (!mxExprLoaded[id]) mxExprPreload([id]);
  return '<span class="mxExprFace' + (cls ? " " + cls : "") +
    (mxExprLoaded[id] ? " mxExprReady" : "") +
    '" role="img" aria-label="' + def.name + " · " + MX_EXPR_NAMES[mxExprIdx(expr)] +
    '" data-mxexpr="' + id + ":" + mxExprIdx(expr) +
    '" data-initial="' + def.name.charAt(0) +
    '" style="' + mxExprStyle(id, expr) + '"></span>';
}
mxExprPreloadIdle();

// ---- batch3b-20/21 影片頭像（十一位全齊：青衣／阿鐵／長槍趙／鐵拳嫂／
// 小燕／無影／素問／玄僧／莫高畫師／開封捕頭／泰山劍客）----
// 480×432 來回循環 10 秒靜音 mp4，獨立 anim 資料夾每人一條，唔 base64、
// 唔入 PWA precache；懶載入：入到畫面先 set src 下載，離開即暫停。
// 用喺人物誌大圖、招募確認、故事章節開頭、好感升級；日常對話靜態表情條。
// 墊底係表情條平靜格（兼做 poster）：載入失敗／設定關閉／減少動態一律
// 維持靜態。單檔版 split_web.py 將 anim src 清空，自動靜態，唔爆大檔案。
var MX_ANIM_DEFS = {
  qingyi: "assets/anim/qingyi.mp4?v=2026.12.17-a1",
  atie: "assets/anim/atie.mp4?v=2026.12.17-a1",
  changqiang: "assets/anim/changqiang.mp4?v=2026.12.17-a1",
  tiequan: "assets/anim/tiequan.mp4?v=2026.12.17-a1",
  xiaoyan: "assets/anim/xiaoyan.mp4?v=2026.12.17-a1",
  wuying: "assets/anim/wuying.mp4?v=2026.12.17-a1",
  suwen: "assets/anim/suwen.mp4?v=2026.12.17-a1",
  xuanseng: "assets/anim/xuanseng.mp4?v=2026.12.17-a1",
  huashi: "assets/anim/huashi.mp4?v=2026.12.17-a1",
  butou: "assets/anim/butou.mp4?v=2026.12.17-a1",
  taishanjianke: "assets/anim/taishanjianke.mp4?v=2026.12.17-a1"
};
var mxAnimNext = null; // 一次性指定：下一個對話舞台用影片頭像（招募確認／故事開頭）
function mxAnimEnabled() {
  if (typeof settings !== "undefined" && settings && settings.portraitAnim === false) return false;
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  } catch (e) {}
  return true;
}
function mxAnimHas(id) { return !!(MX_ANIM_DEFS[id] && MX_ANIM_DEFS[id]); }
// 影片頭像 HTML；冇影片／已關閉就直接俾靜態表情（staticCls 尺寸）
function mxAnimHtml(id, cls, staticCls) {
  if (!mxAnimHas(id) || !mxAnimEnabled()) return mxExprHtml(id, "平靜", staticCls || cls);
  return '<span class="mxAnimWrap' + (cls ? " " + cls : "") + '" data-mxanimwrap="' + id + '">' +
    mxExprHtml(id, "平靜", "mxAnimUnder") +
    '<video class="mxAnimVid" data-mxanim="' + id + '" data-src="' + MX_ANIM_DEFS[id] +
    '" muted loop playsinline autoplay preload="none" aria-hidden="true" tabindex="-1"></video></span>';
}
var MX_EMO_FILE = ["shuohua", "shuohua", "jianjue", "dahan", "beishang",
  "jingya", "haixiu", "pilao", "sikao", "daxiao", "pilao", "pilao"];
function mxEmoAnimHtml(id, exprIdx) {
  var emo = MX_EMO_FILE[mxExprIdx(exprIdx)] || "shuohua";
  return '<span class="mxAnimWrap mxAnimStage" data-mxanimwrap="' + id + '">' +
    mxExprHtml(id, exprIdx, "mxAnimUnder") +
    '<video class="mxAnimVid" data-mxanim="' + id + '" data-src="assets/anim-emo/' +
    id + "-" + emo + '.mp4?v=2026.12.17-fx3-123" muted loop playsinline autoplay ' +
    'preload="none" aria-hidden="true" tabindex="-1"></video></span>';
}
var mxAnimIO = null;
function mxAnimPlay(v) {
  if (!mxAnimEnabled()) return;
  if (!v.getAttribute("src")) { v.src = v.getAttribute("data-src"); }
  v.muted = true;
  var pr = v.play();
  if (pr && pr.catch) pr.catch(function () { v.classList.remove("on"); });
}
function mxAnimBind(v) {
  if (v.getAttribute("data-mxanim-bound")) return;
  v.setAttribute("data-mxanim-bound", "1");
  v.addEventListener("playing", function () { v.classList.add("on"); });
  v.addEventListener("error", function () { v.classList.remove("on"); v.style.display = "none"; }, true);
  if (!mxAnimIO && "IntersectionObserver" in window) {
    mxAnimIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) mxAnimPlay(en.target);
        else en.target.pause(); // 離開畫面／對話關閉即暫停
      });
    }, { threshold: 0.05 });
  }
  if (mxAnimIO) mxAnimIO.observe(v); else mxAnimPlay(v);
}
function mxAnimScan(root) {
  var scope = root && root.querySelectorAll ? root : document;
  var vids = scope.querySelectorAll("video[data-mxanim]");
  for (var i = 0; i < vids.length; i++) mxAnimBind(vids[i]);
}
function mxAnimPauseAll() {
  var vids = document.querySelectorAll("video[data-mxanim]");
  for (var i = 0; i < vids.length; i++) vids[i].pause();
}
// 設定開關即時生效：關閉暫停兼收起影片（靜態墊底即刻現身）；開啟重新掃描播放
function mxAnimRefresh() {
  var vids = document.querySelectorAll("video[data-mxanim]");
  for (var i = 0; i < vids.length; i++) {
    if (mxAnimEnabled()) { vids[i].style.display = ""; mxAnimBind(vids[i]); }
    else { vids[i].pause(); vids[i].classList.remove("on"); }
  }
  if (mxAnimEnabled()) mxAnimScan(document);
}
if ("MutationObserver" in window) {
  var mxAnimMoTimer = 0;
  new MutationObserver(function () {
    if (mxAnimMoTimer) return;
    mxAnimMoTimer = setTimeout(function () { mxAnimMoTimer = 0; mxAnimScan(document); }, 60);
  }).observe(document.documentElement, { childList: true, subtree: true });
}
document.addEventListener("visibilitychange", function () {
  if (document.hidden) mxAnimPauseAll(); else mxAnimRefresh();
});
var mxAnimOrigApplySettings = applySettings;
applySettings = function () { mxAnimOrigApplySettings(); mxAnimRefresh(); };
var mxAnimOrigCloseDialogue = closeDialogue;
closeDialogue = function () { mxAnimPauseAll(); mxAnimOrigCloseDialogue(); };
// ---- 好感升級：跨門檻彈影片頭像小卡（唔阻操作，4 秒自動收）----
var mxAnimPopTimer = 0;
function mxAnimFavorCheck(id, before, after) {
  var marks = [[5, "故事第一章解鎖"], [25, "故事第二章解鎖"], [30, "專屬被動解鎖"],
               [50, "故事第三章解鎖"], [80, "專屬被動再強化"]];
  var hit = null;
  marks.forEach(function (m) { if (before < m[0] && after >= m[0]) hit = m; });
  if (!hit || !MX_EXPR_DEFS[id]) return;
  var old = document.getElementById("mxAnimPop");
  if (old) old.remove();
  var pop = document.createElement("div");
  pop.id = "mxAnimPop";
  pop.innerHTML = mxAnimHtml(id, "mxAnimPopFace", "mxAnimPopFace") +
    '<div><div class="t">' + escapeHtml(MX_EXPR_DEFS[id].name) + " · 好感 " + after + "</div>" +
    '<div class="d">' + hit[1] + "（好感 " + hit[0] + "）</div></div>";
  document.body.appendChild(pop);
  mxAnimScan(pop);
  clearTimeout(mxAnimPopTimer);
  mxAnimPopTimer = setTimeout(function () {
    var el = document.getElementById("mxAnimPop");
    if (el) el.remove();
  }, 4200);
}
// ---- 招募確認：撳招募先開確認對話（影片頭像大圖），確認先扣銀加入 ----
var mxAnimOrigRecruit = recruitCompanion;
recruitCompanion = function (id) {
  var def = companionDef(id), m = m6();
  if (!def || !char) return mxAnimOrigRecruit(id);
  if (m.party.some(function (p) { return p.id === id; }) ||
      m.party.length >= COMPANION_DEFS.length ||
      char.level < def.lvReq || char.silver < def.cost) {
    return mxAnimOrigRecruit(id); // 唔合資格：原有提示照出，唔開確認
  }
  var goActive = activeParty().length < 2;
  setPanel(false);
  mxAnimNext = id;
  mxExprSet(id, "微笑");
  openDialogue(def.name + " · 招募確認",
    def.desc + " · " + WEAPON_TYPES[def.weapon].name + "\n" +
    "招募費 " + def.cost + " 文（你有 " + char.silver + " 文），加入" +
    (goActive ? "出戰（連你 " + (activeParty().length + 2) + "/3 人）" : "後備（出戰已滿 3/3，去隊伍頁換人上陣）") +
    "。好感 5／25／50 解鎖佢嘅三章故事。",
    [{ label: "確認招募 · " + def.cost + " 文", fn: function () {
        closeDialogue();
        var ok = mxAnimOrigRecruit(id);
        mxPartyTab = ok ? "mates" : "recruit";
        setPanel(true, "party"); renderPanel();
      } },
     { label: "再諗下", ghost: true, fn: function () {
        closeDialogue();
        mxPartyTab = "recruit";
        setPanel(true, "party"); renderPanel();
      } }]);
  return false;
};

var mx17OrigOpenDialogue = openDialogue;
openDialogue = function (name, text, options) {
  mx17EnsureDlgDom();
  mx17OrigOpenDialogue(name, text, options);
  var dlg = $("dialogue");
  if (!dlg || !mx17StageEl) return;
  dlg.classList.add("mx17Dlg");
  var look = mx17NpcLook(name);
  var eg = mx17Emotion(name, text, options, look);
  var svgBox = mx17StageEl.querySelector(".mx17StageSvg");
  var exprId = mxExprIdForName(name);
  var exprIdx = 0; // 冇指定一律平靜
  if (mxExprNext && exprId && mxExprNext.id === exprId) exprIdx = mxExprNext.idx;
  mxExprNext = null;
  // fx3-50：聊天介面播情緒影片（用戶要求多啲機會睇到動畫）；
  // 按當前表情揀對應情緒片，懶載入只下載當前一條，靜態表情墊底。
  var animId = (exprId && mxAnimEnabled()) ? exprId : null;
  mxAnimNext = null;
  if (svgBox && exprId) {
    svgBox.innerHTML = '<div class="mxExprStage">' +
      (animId ? mxEmoAnimHtml(animId, exprIdx) : mxExprHtml(exprId, exprIdx)) + "</div>";
    if (animId) mxAnimScan(svgBox);
    mx17StageEl.setAttribute("data-mxexpr", exprId + ":" + exprIdx);
  } else {
    if (svgBox) svgBox.innerHTML = look.kind === "board" ? mx17PortraitSvg(look) : mx27DlgPortrait(look);
    mx17StageEl.removeAttribute("data-mxexpr");
  }
  mx17StageEl.className = "mx17Stage";
  void mx17StageEl.offsetWidth; // 重啟動作動畫，每句台詞都郁
  mx17StageEl.className = "mx17Stage emo-" + eg[0] + " ges-" + eg[1];
  mx17StageEl.setAttribute("data-mx17emo", eg[0]);
  mx17StageEl.setAttribute("data-mx17ges", eg[1]);
  mx17StageEl.setAttribute("data-mx17kind", look.kind);
};


// ---- 地圖擴展：分區地形 + 怪群分佈 + 寶箱／採集點 ----
MX17_CHESTS = MX17_CHESTS || {};    // zone -> [{id,x,y,kind,label}]
MX17_PLATFORMS = MX17_PLATFORMS || {}; // zone -> [{x,y,w,h,label}]
MX17_SIGNS = MX17_SIGNS || {};     // zone -> [{x,y,title,sub}]
function mx17Rand(seed) {
  var s = seed * 7919 + 12345;
  return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
}
function mx17TraitDefaults() {
  var table = {
    scorpion: "poison", reed: "poison", flower: "poison", foguang: "poison",
    dunefox: "fire", feitian: "fire", fengchan: "fire", shandao_tiger: "fire",
    snowape: "ice", crow: "ice", zhongloubat: "ice", nightbat: "ice",
    puppet: "summon", qincaster: "summon", mogaoyao: "summon", zhenzhu: "summon",
    egret: "flee", carp: "flee", haichaoxie: "flee", small: null
  };
  Object.keys(table).forEach(function (t) {
    if (MONSTER_TYPES[t] && table[t]) MONSTER_TYPES[t].trait = table[t];
  });
}
function mx17EliteOpts(type, extra) {
  var b = MONSTER_TYPES[type] || {};
  var o = { name: (b.name || type) + "·精英", elite: true,
    hp: Math.round((b.hp || 100) * 2.4), atk: Math.round((b.atk || 10) * 1.25),
    exp: Math.round((b.exp || 10) * 3), silverMin: (b.silverMin || 10) * 3,
    silverMax: (b.silverMax || 20) * 3, skillPts: (b.skill || 1) * 2,
    aggroRange: Math.max(b.aggroRange || 200, 300) };
  if (extra) for (var k in extra) o[k] = extra[k];
  return o;
}
function mx17AddChest(z, id, x, y, kind, label) {
  if (!MX17_CHESTS[z]) MX17_CHESTS[z] = [];
  MX17_CHESTS[z].push({ id: z + "-" + id, x: x, y: y, kind: kind || "chest",
    label: label || (kind === "herb" ? "藥草" : "寶箱") });
}
function mx17AddSign(z, x, y, title, sub) {
  if (!MX17_SIGNS[z]) MX17_SIGNS[z] = [];
  MX17_SIGNS[z].push({ x: x, y: y, title: title, sub: sub });
}
// 地形物件：野外圖入 def.trees/rocks（繪製＋碰撞共用）；第二批美術圖入 B2_LAYOUT
function mx17Terrain(z, def, kind, x, y, r) {
  if (z === "nandaihe" && ((x >= 2752 && y >= 576 && y <= 1023) ||
      (x >= 2944 && y <= 575) || (x >= 3008 && y >= 1536) || y >= 2176))
    return; // 海面唔種樹／唔放礁，唔好喺碼頭邊形成卡位袋口
  if (typeof B2_ZONES !== "undefined" && B2_ZONES[z]) {
    var treeIds = { yumen: ["common_nature_dead_poplar_01"],
      mingsha: ["common_nature_poplar_01", "common_nature_dead_poplar_01"],
      taer: ["common_nature_pine_01"],
      huaqing: ["huaqing_nature_crabapple_01", "common_nature_willow_01"],
      mogao: ["common_nature_dead_poplar_01"],
      shaolin: ["common_nature_pine_01"],
      kaifeng: ["common_nature_pine_01", "common_nature_poplar_01", "common_nature_willow_01"],
      taishan: ["common_nature_pine_01", "taishan_nature_welcoming_pine_01"],
      baima: ["baima_nature_ginkgo_01", "common_nature_pine_01"],
      nandaihe: ["common_nature_willow_01", "common_nature_poplar_01"] };
    var ids = kind === "tree"
      ? (treeIds[z] || ["common_nature_pine_01", "common_nature_poplar_01", "common_nature_willow_01"])
      : ["common_nature_rock_01", "common_nature_rock_02"];
    var id = ids[Math.abs(Math.round(x + y)) % ids.length];
    B2_LAYOUT[z].push([id, x, y + (kind === "rock" ? 24 : 8), null, null, {}]);
  } else if (kind === "tree") {
    def.trees = def.trees || []; def.trees.push([x, y, r || 44]);
  } else {
    def.rocks = def.rocks || []; def.rocks.push({ x: x, y: y, r: r || 48 });
  }
}
function mx17Pack(def, type, cx, cy, n, rad, rnd, optsEach) {
  for (var i = 0; i < n; i++) {
    var ang = i / n * Math.PI * 2 + rnd() * 0.7;
    var rr2 = rad * (0.45 + rnd() * 0.55);
    var x = Math.round(cx + Math.cos(ang) * rr2);
    var y = Math.round(cy + Math.sin(ang) * rr2 * 0.72);
    def.spawns.push([type, x, y, optsEach || {}]);
  }
}
// 六種分區（參考最初版本：林地／高台／營地／廢墟／河岸／山道），
// 每圖按 route 輪換位置，唔係複製貼上；障礙有迷宮感但留足缺口唔卡路。
function mx17Feature(z, def, kind, cx, cy, types, rnd) {
  var A = types.melee, B = types.strong, C = types.ranged, D = types.charger;
  var i, ang;
  if (kind === "forest") {
    for (i = 0; i < 9; i++) {
      ang = i / 9 * Math.PI * 2;
      if (i === 4) continue; // 南邊入口缺口
      mx17Terrain(z, def, "tree", Math.round(cx + Math.cos(ang) * 205),
        Math.round(cy + Math.sin(ang) * 150), 42 + (i % 3) * 5);
    }
    mx17Terrain(z, def, "tree", cx - 120, cy - 70, 46);
    mx17Terrain(z, def, "tree", cx + 130, cy + 60, 44);
    mx17Pack(def, A, cx, cy, 6, 88, rnd); // 群居密集一窩
    mx17AddSign(z, cx - 210, cy + 185, "林地", "群居怪密集");
  } else if (kind === "platform") {
    if (!MX17_PLATFORMS[z]) MX17_PLATFORMS[z] = [];
    MX17_PLATFORMS[z].push({ x: cx - 170, y: cy - 110, w: 340, h: 220, label: "高台" });
    [[-185, -95], [185, -95], [-185, 105], [185, 105]].forEach(function (p) {
      mx17Terrain(z, def, "rock", cx + p[0], cy + p[1], 44);
    });
    mx17Pack(def, C, cx, cy - 20, 4, 95, rnd); // 遠程怪守高台
    mx17Pack(def, A, cx, cy + 185, 2, 70, rnd);
    mx17AddSign(z, cx - 230, cy + 150, "高台", "遠程怪守台");
  } else if (kind === "camp") {
    for (i = 0; i < 10; i++) {
      ang = i / 10 * Math.PI * 2;
      if (i === 2 || i === 3) continue; // 營門缺口（東南）
      mx17Terrain(z, def, i % 2 ? "rock" : "tree",
        Math.round(cx + Math.cos(ang) * 215), Math.round(cy + Math.sin(ang) * 158), 44);
    }
    mx17AddChest(z, "camp", cx, cy - 30, "chest", "營地寶箱");
    def.spawns.push([B, cx + 60, cy + 55,
      mx17EliteOpts(B, { guardX: cx, guardY: cy - 30,
        trait: (MONSTER_TYPES[B] || {}).behavior === "caster" ? "summon" : "charge",
        behavior: (MONSTER_TYPES[B] || {}).behavior === "caster" ? "caster" : "charger" })]);
    mx17Pack(def, A, cx - 90, cy + 80, 3, 65, rnd);
    mx17AddSign(z, cx + 245, cy + 120, "營地", "精英守寶箱");
  } else if (kind === "ruins") {
    // 石牆迷宮：三行錯位石牆，每行留缺口，盡頭死胡同有寶箱
    var gaps = [1, 4, 2];
    for (var row = 0; row < 3; row++) {
      for (i = 0; i < 6; i++) {
        if (i === gaps[row]) continue;
        mx17Terrain(z, def, "rock", cx - 265 + i * 106, cy - 130 + row * 118, 50);
      }
    }
    mx17Terrain(z, def, "rock", cx - 300, cy - 190, 52);
    mx17Terrain(z, def, "rock", cx + 300, cy - 190, 52);
    mx17Terrain(z, def, "tree", cx - 330, cy + 60, 44);
    mx17Terrain(z, def, "tree", cx + 330, cy + 60, 44);
    mx17AddChest(z, "ruins", cx + 40, cy - 205, "chest", "廢墟寶箱");
    def.spawns.push([B, cx - 60, cy - 185, mx17EliteOpts(B, { guardX: cx + 40, guardY: cy - 205 })]);
    mx17Pack(def, A, cx, cy + 215, 3, 80, rnd);
    mx17AddSign(z, cx - 320, cy + 190, "廢墟", "死胡同有寶箱");
  } else if (kind === "marsh") {
    [[-190, -90], [-70, -130], [90, -110], [200, -60], [-160, 90], [170, 100]].forEach(function (p) {
      mx17Terrain(z, def, "tree", cx + p[0], cy + p[1], 44);
    });
    mx17Terrain(z, def, "rock", cx + 40, cy + 130, 46);
    mx17AddChest(z, "herb1", cx - 110, cy + 40, "herb", "藥草");
    mx17AddChest(z, "herb2", cx + 150, cy - 20, "herb", "藥草");
    mx17Pack(def, C, cx, cy, 5, 105, rnd, { trait: "flee" }); // 膽小群居，殘血逃跑
    mx17AddSign(z, cx - 240, cy + 165, "河岸", "採藥點 · 膽小怪群");
  } else if (kind === "mountain") {
    for (i = 0; i < 6; i++) {
      if (i !== 2) mx17Terrain(z, def, "rock", cx - 250 + i * 100, cy - 90 + i * 26, 52);
      if (i !== 4) mx17Terrain(z, def, "rock", cx - 200 + i * 100, cy + 60 + i * 26, 50);
    }
    mx17Terrain(z, def, "tree", cx - 290, cy + 150, 44);
    mx17Terrain(z, def, "tree", cx + 300, cy - 140, 44);
    mx17Pack(def, D, cx + 30, cy + 10, 4, 95, rnd); // 衝鋒怪守山道
    def.spawns.push([B, cx + 250, cy + 170,
      mx17EliteOpts(B, { patrol: [[cx - 260, cy + 190], [cx + 280, cy + 190],
        [cx + 280, cy - 190], [cx - 260, cy - 190]] })]); // 精英巡邏路線
    mx17AddSign(z, cx - 300, cy + 215, "山道", "精英巡邏");
  }
}
function mx17ExpandZone(z) {
  var def = MAP_DEFS[z];
  if (!def || !def.spawns) return;
  var rnd = mx17Rand(def.route || 1);
  var uniq = [];
  def.spawns.forEach(function (sp) {
    if (uniq.indexOf(sp[0]) < 0 && !(MONSTER_TYPES[sp[0]] || {}).boss) uniq.push(sp[0]);
  });
  if (!uniq.length) return;
  function byBeh(list, fallback) {
    for (var i = 0; i < uniq.length; i++)
      if (list.indexOf((MONSTER_TYPES[uniq[i]] || {}).behavior) >= 0) return uniq[i];
    return fallback;
  }
  var types = {
    melee: byBeh(["melee"], uniq[0]),
    ranged: byBeh(["ranged", "caster"], uniq[uniq.length - 1]),
    charger: byBeh(["charger"], byBeh(["melee"], uniq[0])),
    strong: uniq.slice().sort(function (a, b) {
      return ((MONSTER_TYPES[b] || {}).hp || 0) - ((MONSTER_TYPES[a] || {}).hp || 0);
    })[0]
  };
  var slots = [[2880, 430], [3020, 1150], [2880, 1930], [1780, 1970], [760, 1970], [2560, 1580]];
  if (z === "huanghe") slots[0] = [2880, 660]; // 黃河水面以南河岸
  if (z === "longmen") slots[0] = [2900, 520];
  if (z === "nandaihe") {
    // batch3b-3：河岸分區原本落漁船南邊海面（柳樹種入水、怪群封碼頭），
    // 搬去西南沙灘陸地；東北格亦避開海面／燈塔礁岸。
    slots[0] = [2350, 430];
    slots[1] = [2320, 1280];
  }
  var kinds = ["forest", "platform", "camp", "ruins", "marsh", "mountain"];
  var rot = (def.route || 0) % kinds.length;
  kinds.forEach(function (kind, i) {
    var slot = slots[(i + rot) % slots.length];
    // 高台／營地唔好貼東邊傳送口；廢墟要夠闊，固定放南邊兩格
    if (kind === "ruins") slot = rot % 2 ? slots[3] : slots[2];
    if (kind === "camp" && slot === slots[1]) slot = slots[2];
    mx17Feature(z, def, kind, slot[0], slot[1], types, rnd);
  });
  // 獨行強怪：東北同西南各一隻分散，唔成群
  def.spawns.push([types.strong, 2520, 300, mx17EliteOpts(types.strong, {})]);
  def.spawns.push([types.strong, 420, 1980, {}]);
  if (z === "qinling" && def.traps) {
    def.traps.push({ x: 2880, y: 1150, r: 100, dmg: 80 });
    def.traps.push({ x: 1780, y: 1750, r: 100, dmg: 85 });
  }
  if (def.nightSpawns) { // 月牙泉夜晚新區都有夜怪群
    var nightTypes = [];
    def.nightSpawns.forEach(function (sp) {
      if (nightTypes.indexOf(sp[0]) < 0) nightTypes.push(sp[0]);
    });
    var saveSpawns = def.spawns;
    def.spawns = def.nightSpawns;
    mx17Pack(def, nightTypes[0], 2880, 430, 5, 90, rnd);
    mx17Pack(def, nightTypes[nightTypes.length - 1], 1780, 1970, 4, 85, rnd);
    def.spawns.push([nightTypes[nightTypes.length - 1], 2880, 1930,
      mx17EliteOpts(nightTypes[nightTypes.length - 1], { guardX: 2880, guardY: 1900 })]);
    def.spawns = saveSpawns;
  }
}
// 鄭州：城東市集＋城南新街（安全區同步擴大），東南郊外盜匪營
function mx17ExpandZhengzhou() {
  var def = MAP_DEFS.zhengzhou;
  def.safe = { x: 100, y: 470, w: 2350, h: 980 };
  def.spawns = def.spawns.filter(function (sp) { return sp[1] > 2450 || sp[2] > 1450; });
  var rnd = mx17Rand(66);
  mx17Pack(def, "riverbandit", 2920, 1780, 5, 95, rnd);
  def.spawns.push(["riverbandit", 2920, 1650,
    mx17EliteOpts("riverbandit", { guardX: 2920, guardY: 1780, trait: "charge", behavior: "charger" })]);
  mx17Pack(def, "carp", 1500, 1820, 4, 90, rnd, { trait: "flee" });
  mx17AddChest("zhengzhou", "camp", 2920, 1780, "chest", "盜匪營寶箱");
  mx17AddChest("zhengzhou", "herb1", 760, 1820, "herb", "藥草");
  mx17AddSign("zhengzhou", 2580, 1520, "城東郊", "盜匪營 · 小心");
  var L = B2_LAYOUT.zhengzhou;
  [2520, 2790, 3060].forEach(function (x) {
    L.push(["zhengzhou_building_city_wall_01", x, 192, null, null, {}]);
    L.push(["common_nature_pine_01", x - 120, 150, null, null, {}]);
  });
  L.push(["common_building_stable_01", 2620, 745, "東市馬廄", -70, {}]);
  L.push(["zhengzhou_building_weapons_stall_01", 2620, 1010, "兵器", -140, {}]);
  L.push(["zhengzhou_building_herbal_stall_01", 2980, 1010, "藥材", -140, {}]);
  L.push(["zhengzhou_building_recruitment_hall_01", 2980, 560, "東市客棧", null, {}]);
  L.push(["common_object_signpost_01", 2480, 880, null, 0, { sign: ["鄭州東市", "市集街區"] }]);
  L.push(["common_object_well_01", 2800, 1180, null, null, {}]);
  [2560, 2800, 3040].forEach(function (x) {
    L.push(["common_object_lantern_post_01", x, 880, null, null, {}]);
    L.push(["common_object_crate_01", x - 90, 820, null, null, {}]);
  });
  L.push(["common_object_signpost_01", 1200, 1560, null, 0, { sign: ["城南新街", "市集 · 藥圃"] }]);
  L.push(["zhengzhou_building_herbal_stall_01", 900, 1720, "藥材", -140, {}]);
  L.push(["zhengzhou_building_weapons_stall_01", 1900, 1720, "兵器", -140, {}]);
  L.push(["common_object_well_01", 1500, 1800, null, null, {}]);
  [420, 760, 1300, 1750, 2150].forEach(function (x, i) {
    L.push([i % 2 ? "common_nature_willow_01" : "common_nature_poplar_01", x, 1880, null, null, {}]);
    L.push(["common_object_lantern_post_01", x + 160, 1640, null, null, {}]);
  });
  // 東南盜匪營地形
  [[2720, 1620], [3120, 1620], [2720, 1960], [3120, 1960]].forEach(function (p, i) {
    L.push([i % 2 ? "common_nature_rock_01" : "common_nature_pine_01", p[0], p[1], null, null, {}]);
  });
}
// 蘭州城東市 NPC + 台詞
function mx17CityNpcs() {
  NPC_DEFS.push(
    { name: "東市掌櫃錢滿倉", robe: "#8a6a2e", sash: "#f2d16b", homeX: 2980, homeY: 860, radius: 0, role: "shop", fixed: true },
    { name: "酒樓小二阿順", robe: "#4a7a3a", sash: "#f3e5c3", homeX: 2620, homeY: 880, radius: 170 },
    { name: "東市婆婆", robe: "#7a3b6e", sash: "#f6ecd2", homeX: 2800, homeY: 1220, radius: 190 }
  );
  FLAVOUR["酒樓小二阿順"] = [
    "客官，東市新開張！酒樓喺北邊，錢掌櫃嗰度乜都有得賣，歡迎隨便睇。",
    "城東加咗成條街，行去東邊就到。南門出城去蘭州郊，而家東林南澤都多咗怪，客官小心啲。",
    "聽講郊外營地有寶箱，不過有精英怪守住。冇返咁上下功夫，唔好亂闖。"
  ];
  FLAVOUR["東市婆婆"] = [
    "後生，東市啲街新鋪好，行路都順啲。你去郊外記得帶藥，河岸邊有藥草採。",
    "我後生嗰陣，蘭州郊東邊成片林，而家啲小呆呆成窩成窩咁，嚇死人。",
    "廢墟死胡同有寶箱㗎，不過石牆迷宮咁，入到去要記住點出嚟。"
  ];
  if (NOTICE_BOARDS.city) NOTICE_BOARDS.city.text +=
    " 城東新開東市街區，錢掌櫃有貨賣；蘭州郊向東向南擴大咗，東林、南澤、廢墟、狼營都有新怪群同寶箱。";
}
// 蘭州城東市／蘭州郊新區物件（美術素材重用）
function mx17LzProps(zone, list, lzProp) {
  var treeTypes = ["nature_broadleaf_01", "nature_poplar_01", "nature_willow_01", "nature_pine_01"];
  if (zone === "city") {
    [2500, 2770, 3040].forEach(function (wx) {
      list.push(lzProp("building_city_wall_01", wx, 1596));
      list.push(lzProp("building_city_wall_01", wx, 64));
    });
    list.push(lzProp("building_residence_02", 2620, 520, "東市酒樓"));
    list.push(lzProp("building_residence_01", 2980, 520, "雜貨行", -64));
    list.push(lzProp("building_residence_01", 2620, 1220, "民居", -64));
    list.push(lzProp("building_residence_02", 2980, 1220, "東市客棧"));
    list.push(lzProp("building_cloth_stall_01", 2780, 967, "布匹", -60));
    list.push(lzProp("building_bun_stall_01", 2980, 967, "包子", -60));
    list.push(lzProp("building_bun_stall_01", 2560, 702, "糖葫蘆", -88));
    list.push(lzProp("object_signpost_01", 2480, 800, null, 0, { sign: ["蘭州東市", "市集街區"] }));
    list.push(lzProp("object_well_01", 2800, 1120));
    [2520, 2800, 3080].forEach(function (x, i) {
      list.push(lzProp("object_lantern_post_01", x, 880));
      list.push(lzProp(treeTypes[i % 4], x - 140, 1330));
      list.push(lzProp(i % 2 ? "object_barrel_01" : "object_crate_01", x + 90, 820));
    });
    return;
  }
  // 蘭州郊東林／南澤／南嶺廢墟／狼營
  [[2700, 300], [2950, 260], [3150, 430], [2600, 540], [3000, 560], [2780, 640],
   [500, 1850], [900, 2080], [1250, 1880], [2100, 2080], [2500, 1880], [3180, 2080],
   [2620, 1400], [3150, 1450]].forEach(function (p, i) {
    list.push(lzProp(treeTypes[(i + 2) % 4], p[0], p[1] + 8));
  });
  [[2550, 1050], [2850, 1250], [3150, 1100], [1550, 2050], [2000, 2050],
   [1650, 1820], [1950, 1820], [2680, 2050], [3080, 2050]].forEach(function (p, i) {
    list.push(lzProp(i % 2 ? "nature_rock_02" : "nature_rock_01", p[0], p[1] + 24));
  });
  list.push(lzProp("building_residence_01", 2880, 1760, "獵戶營地", -64));
  list.push(lzProp("object_signpost_01", 2560, 700, null, 0, { sign: ["東林", "小呆呆成窩"] }));
  list.push(lzProp("object_signpost_01", 760, 1760, null, 0, { sign: ["南澤", "採藥點"] }));
  list.push(lzProp("object_signpost_01", 1780, 1780, null, 0, { sign: ["南嶺廢墟", "寶箱 · 大呆呆守"] }));
  list.push(lzProp("object_signpost_01", 2620, 1980, null, 0, { sign: ["狼營", "狼王精英巡邏"] }));
  list.push(lzProp("object_lantern_post_01", 2820, 800));
  list.push(lzProp("object_lantern_post_01", 1850, 1980));
  [[2760, 1820, 0], [3000, 1820, 1], [700, 2020, 0]].forEach(function (c) {
    list.push(lzProp(c[2] ? "object_barrel_01" : "object_crate_01", c[0], c[1]));
  });
}
// 蘭州郊新區怪群
var mx17OrigMakeMonsters = makeMonsters;
makeMonsters = function () {
  var list = mx17OrigMakeMonsters();
  var id = 200;
  function pack(type, cx, cy, n, rad, opts) {
    for (var i = 0; i < n; i++) {
      var ang = i / n * Math.PI * 2 + 0.6;
      var x = Math.round(cx + Math.cos(ang) * rad * (0.5 + (i % 3) * 0.28));
      var y = Math.round(cy + Math.sin(ang) * rad * 0.72 * (0.5 + (i % 3) * 0.28));
      var m = monster(id++, type, x, y, opts || {});
      list.push(m);
    }
  }
  pack("small", 2880, 430, 6, 92);                    // 東林群居一窩
  pack("small", 760, 1980, 5, 100, { trait: "flee" }); // 南澤膽小群
  pack("wolf", 2920, 1960, 5, 100);                   // 狼營
  list.push(monster(id++, "big", 2620, 1180));        // 獨行大呆呆
  list.push(monster(id++, "big", 1780, 1960,
    mx17EliteOpts("big", { guardX: 1780, guardY: 1900 }))); // 廢墟守寶箱
  list.push(monster(id++, "wolf", 2880, 1720,
    mx17EliteOpts("wolf", { name: "狼王·精英", behavior: "charger", trait: "charge",
      patrol: [[2620, 1720], [3120, 1720], [3120, 2120], [2620, 2120]] })));
  return list;
};
mx17AddChest("wild", "forest", 2880, 360, "chest", "東林寶箱");
mx17AddChest("wild", "ruins", 1780, 1900, "chest", "廢墟寶箱");
mx17AddChest("wild", "camp", 2920, 1960, "chest", "狼營寶箱");
mx17AddChest("wild", "herb1", 660, 2050, "herb", "藥草");
mx17AddChest("wild", "herb2", 880, 1920, "herb", "藥草");

// ---- 寶箱／採集繪製、碰撞、小地圖、互動 ----
function mx17ChestState(c) {
  if (!char || !char.mx17 || !char.mx17.opened) return true;
  var at = char.mx17.opened[c.id] || 0;
  var cd = c.kind === "herb" ? 6 * 60 * 1000 : 12 * 60 * 1000;
  return Date.now() - at >= cd;
}
function mx17Collides(x, y, fr, z) {
  var list = MX17_CHESTS[z] || [];
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    if (c.kind !== "chest") continue;
    var dx = x - c.x, dy = y - c.y;
    if (dx * dx + dy * dy < (fr + 26) * (fr + 26)) return true;
  }
  return false;
}
function mx17MinimapDots(ctx, s, oy, z) {
  (MX17_CHESTS[z] || []).forEach(function (c) {
    ctx.fillStyle = c.kind === "herb" ? "#7ac74f" : "#f2d16b";
    ctx.beginPath(); ctx.arc(c.x * s, oy + c.y * s, 3, 0, Math.PI * 2); ctx.fill();
  });
  (MX17_PLATFORMS[z] || []).forEach(function (p) {
    ctx.fillStyle = "rgba(246,236,210,.55)";
    ctx.fillRect(p.x * s, oy + p.y * s, p.w * s, p.h * s);
  });
}
function mx17FieldGround(ctx, def, time) {
  var z = def._zone;
  (MX17_PLATFORMS[z] || []).forEach(function (p) {
    ctx.fillStyle = "rgba(0,0,0,.22)";
    rr(ctx, p.x + 8, p.y + 16, p.w, p.h, 18); ctx.fill();
    ctx.fillStyle = def.alt;
    rr(ctx, p.x, p.y, p.w, p.h, 18); ctx.fill();
    ctx.strokeStyle = def.accent; ctx.lineWidth = 4;
    rr(ctx, p.x, p.y, p.w, p.h, 18); ctx.stroke();
    ctx.strokeStyle = "rgba(90,64,36,.55)"; ctx.lineWidth = 3;
    for (var i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(p.x + 18, p.y + p.h * i / 4);
      ctx.lineTo(p.x + p.w - 18, p.y + p.h * i / 4);
      ctx.stroke();
    }
    // 南邊石階入口
    ctx.fillStyle = def.path;
    ctx.fillRect(p.x + p.w / 2 - 52, p.y + p.h - 6, 104, 34);
    ctx.strokeStyle = "rgba(90,64,36,.7)";
    ctx.strokeRect(p.x + p.w / 2 - 52, p.y + p.h - 6, 104, 34);
    ctx.fillStyle = "rgba(43,33,24,.88)";
    ctx.font = "900 20px 'Noto Serif TC','Songti TC',serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(p.label, p.x + p.w / 2, p.y + 26);
  });
}
function mx17DrawChest(ctx, c, time) {
  var ready = mx17ChestState(c);
  ctx.fillStyle = "rgba(0,0,0,.3)";
  ctx.beginPath(); ctx.ellipse(c.x, c.y + 16, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
  if (c.kind === "herb") {
    ctx.strokeStyle = "#38602c"; ctx.lineWidth = 5; ctx.linecap = "round";
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(c.x + i * 11, c.y + 14);
      ctx.quadraticCurveTo(c.x + i * 15, c.y - 12, c.x + i * 19, c.y - 30 - Math.abs(i) * -4);
      ctx.stroke();
    }
    ctx.fillStyle = ready ? "#7ac74f" : "#9aa48a";
    [[-24, -26], [0, -38], [24, -26], [-12, -16], [14, -18]].forEach(function (p) {
      ctx.beginPath(); ctx.ellipse(c.x + p[0], c.y + p[1], 13, 8, p[0] * 0.02, 0, Math.PI * 2); ctx.fill();
    });
    if (ready) drawNameTag(ctx, c.x, c.y - 62, c.label, "#b8e6a8", false);
    return;
  }
  if (ready) {
    var pulse = 0.55 + Math.sin(time * 3.2) * 0.25;
    ctx.fillStyle = "rgba(242,209,107," + pulse * 0.35 + ")";
    ctx.beginPath(); ctx.ellipse(c.x, c.y - 6, 58, 40, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = "#7a4a2f";
  rr(ctx, c.x - 38, c.y - 18, 76, 38, 7); ctx.fill();
  ctx.strokeStyle = "#54371f"; ctx.lineWidth = 3.5; ctx.stroke();
  ctx.fillStyle = ready ? "#8c5a34" : "#6e5138";
  if (ready) { rr(ctx, c.x - 38, c.y - 40, 76, 26, 10); ctx.fill(); ctx.stroke(); }
  else {
    ctx.save();
    ctx.translate(c.x - 38, c.y - 18); ctx.rotate(-0.5);
    rr(ctx, 0, -24, 76, 24, 10); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#3a2c20";
    ctx.fillRect(c.x - 30, c.y - 20, 60, 8);
  }
  ctx.fillStyle = "#d9a441";
  ctx.fillRect(c.x - 7, c.y - 26, 14, 22);
  ctx.beginPath(); ctx.arc(c.x, c.y - 12, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#54371f"; ctx.fill();
  if (ready) drawNameTag(ctx, c.x, c.y - 66, c.label, "#ffe9a8", false);
}
function mx17ZoneDrawables(drawables, z) {
  (MX17_SIGNS[z] || []).forEach(function (sg) {
    drawables.push({ baseY: sg.y, draw: function () {
      drawSignpost(ctx, sg.x, sg.y, sg.title, sg.sub);
    } });
  });
  (MX17_CHESTS[z] || []).forEach(function (c) {
    drawables.push({ baseY: c.y + 20, draw: function () {
      mx17DrawChest(ctx, c, performance.now() / 1000);
    } });
  });
}
var mx17NearChest = null;
function mx17EnsureChar() {
  if (char && !char.mx17) char.mx17 = { opened: {} };
  if (char && !char.mx17.opened) char.mx17.opened = {};
}
function mx17OpenChest(c) {
  if (!char || !mx17ChestState(c)) return;
  mx17EnsureChar();
  char.mx17.opened[c.id] = Date.now();
  var route = (MAP_DEFS[zone] || {}).route || 1;
  if (c.kind === "herb") {
    addMat("herb", 2);
    addFloater(player.x, player.y - 96, "藥草 ×2", "#b8e6a8", 20);
    pushChat("[採集] 採到藥草 ×2，藥圃嗰邊嘅藥草差唔多。");
    sfx("quest");
  } else {
    var silver = Math.round((170 + route * 175) * (0.85 + Math.random() * 0.5));
    char.silver += silver;
    var extra = "";
    if (Math.random() < 0.6) { char.potions++; extra += "、金瘡藥 ×1"; }
    if (Math.random() < 0.45) { char.skillPoints += 4 + route; extra += "、技能點 " + (4 + route); }
    addFloater(player.x, player.y - 96, "+" + silver + " 文", "#f2d16b", 21);
    pushChat("[寶箱] 開咗" + c.label + "，得到 " + silver + " 文" + extra + "。");
    showToast("開咗" + c.label + "：+" + silver + " 文" + extra, 3400);
    sfx("coin");
  }
  persist(); renderHud();
}

// ---- 怪物特性運行：毒／火／冰附加、召喚、巡邏、守護 ----
var mx17Dots = {};
function mx17TraitHit(m) {
  if (!m || !m.trait || dead || isSafeHere()) return;
  var atk = m.atk || 10;
  if (m.trait === "poison" && !mx17Dots.poison) {
    mx17Dots.poison = { t: 4, tick: 0, dps: Math.max(2, atk * 0.12) };
    addFloater(player.x, player.y - 122, "中毒！", "#7ac74f", 20);
  } else if (m.trait === "fire" && !mx17Dots.burn) {
    mx17Dots.burn = { t: 3, tick: 0, dps: Math.max(3, atk * 0.16) };
    addFloater(player.x, player.y - 122, "燃燒！", "#ff9a5a", 20);
  } else if (m.trait === "ice") {
    if (typeof partyRuntime !== "undefined") {
      partyRuntime.slowT = Math.max(partyRuntime.slowT || 0, 2.2);
      // fx3-175 冰凍圖來源標記：分開機關減速（只 slowT），
      // 減速判定照舊睇 slowT，呢個純顯示用
      partyRuntime.slowIceT =
        Math.max(partyRuntime.slowIceT || 0, 2.2);
    }
    addFloater(player.x, player.y - 122, "凍結減速", "#7ac7f2", 20);
  }
}
var mx17OrigUpdateMonsters = updateMonsters;
updateMonsters = function (dt) {
  // 巡邏／守護：未激怒時按路線行、離守護點太遠就行返去
  monsters.forEach(function (m) {
    if (m.dead || m.aggro) return;
    if (m.patrol && m.patrol.length) {
      m.mx17PatrolI = m.mx17PatrolI || 0;
      var wp = m.patrol[m.mx17PatrolI % m.patrol.length];
      if (Math.hypot(m.x - wp[0], m.y - wp[1]) < 46) {
        m.mx17PatrolI++;
        wp = m.patrol[m.mx17PatrolI % m.patrol.length];
      }
      m.tx = wp[0]; m.ty = wp[1]; m.wait = 0;
    } else if (m.guardX != null &&
        Math.hypot(m.x - m.guardX, m.y - m.guardY) > 330) {
      m.tx = m.guardX + 50; m.ty = m.guardY + 70; m.wait = 0;
    }
  });
  mx17OrigUpdateMonsters(dt);
  // 召喚：施法怪激怒後定期召小怪（上限防爆怪）
  var summonedAlive = monsters.filter(function (m) { return m.summoned && !m.dead; }).length;
  monsters.slice().forEach(function (m) {
    if (m.dead || !m.aggro || m.trait !== "summon") return;
    m.mx17SummonCd = (m.mx17SummonCd == null ? 5 : m.mx17SummonCd) - dt;
    if (m.mx17SummonCd > 0) return;
    m.mx17SummonCd = 14;
    if (summonedAlive >= 4 || monsters.length >= 44) return;
    var base = MONSTER_TYPES[m.type] || {};
    for (var i = 0; i < 2; i++) {
      var minion = monster(5000 + Math.floor(Math.random() * 4000), m.type,
        m.x + (i ? 95 : -95), m.y + 60, {
          name: (base.name || m.name) + "·召喚", hp: Math.round((base.hp || 100) * 0.42),
          atk: Math.round((base.atk || 10) * 0.7), exp: Math.round((base.exp || 10) * 0.3),
          trait: null, aggro: true
        });
      minion.mx32CommitT = 5;
      minion.summoned = true;
      monsters.push(minion);
      summonedAlive++;
    }
    addFloater(m.x, m.y - 128, "召喚！", "#c9a8e8", 21);
    sfx("fury");
  });
  // 召喚怪死咗即清走，唔重生
  for (var i = monsters.length - 1; i >= 0; i--) {
    if (monsters[i].summoned && monsters[i].dead) {
      if (target === monsters[i]) clearTarget();
      monsters.splice(i, 1);
    }
  }
  // 玩家毒／燃燒持續傷害（唔會毒死，留 1 血）
  if (char && !dead) {
    ["poison", "burn"].forEach(function (kind) {
      var dot = mx17Dots[kind];
      if (!dot) return;
      dot.t -= dt; dot.tick -= dt;
      if (dot.tick <= 0) {
        dot.tick = 1;
        if (!isSafeHere()) {
          char.hp = Math.max(1, char.hp - dot.dps);
          addFloater(player.x, player.y - 104,
            (kind === "poison" ? "毒 " : "燃 ") + Math.round(dot.dps),
            kind === "poison" ? "#7ac74f" : "#ff9a5a", 17);
          renderHud();
        }
      }
      if (dot.t <= 0) delete mx17Dots[kind];
    });
  }
};

// ---- 初始化：擴展全部地圖、清快取、重建怪／NPC、存檔位置保險 ----
mx17TraitDefaults();
Object.keys(MAP_DEFS).forEach(function (z) { MAP_DEFS[z]._zone = z; });
["yumen", "mingsha", "taer", "huaqing", "huanghe", "qinling", "longmen",
 "mogao", "shaolin", "kaifeng", "taishan", "baima", "nandaihe"].forEach(mx17ExpandZone);
mx17ExpandZhengzhou();
mx17CityNpcs();
npcs = makeNpcs();
LZ_PROPS_CACHE = {}; LZ_RECTS = {}; B2_CACHE = {};
zoneMonsters = {}; zoneNpcsCache = {};
if (typeof autoGridCache !== "undefined") autoGridCache = {};
if (zone !== "arena") monsters = monstersForZone(zone);
if (typeof player !== "undefined" && player) {
  player.x = Math.max(60, Math.min(mapW(zone) - 60, player.x));
  player.y = Math.max(60, Math.min(mapH(zone) - 60, player.y));
  unstuckPlayer();
}
mx17EnsureChar();
// 寶箱／採集互動掣
var mx17ActBtn = document.createElement("button");
mx17ActBtn.id = "mx17ActBtn";
mx17ActBtn.type = "button";
document.body.appendChild(mx17ActBtn);
mx17ActBtn.addEventListener("click", function () {
  if (mx17NearChest) { sfx("click"); mx17OpenChest(mx17NearChest); }
});
setInterval(function () {
  mx17NearChest = null;
  if (char && !dead && !dlgOpen && !panelOpen && !craftOpen && zone !== "arena") {
    var best = 105;
    (MX17_CHESTS[zone] || []).forEach(function (c) {
      if (!mx17ChestState(c)) return;
      var d = Math.hypot(c.x - player.x, c.y - player.y);
      if (d < best) { best = d; mx17NearChest = c; }
    });
  }
  if (mx17NearChest) {
    mx17ActBtn.textContent = (mx17NearChest.kind === "herb" ? "採藥 · " : "開寶箱 · ") +
      mx17NearChest.label;
    mx17ActBtn.classList.add("show");
  } else mx17ActBtn.classList.remove("show");
}, 150);
var mx17OrigStartGame = startGame;
startGame = function () {
  var out = mx17OrigStartGame.apply(null, arguments);
  mx17EnsureChar();
  // fx3-118：更新公告唔入聊天，只喺更新詳情／設定頁出現
  return out;
};
window.__mx17 = {
  state: function () {
    return { zone: zone, mapW: mapW(zone), mapH: mapH(zone),
      monsters: monsters.length,
      chests: (MX17_CHESTS[zone] || []).length,
      platforms: (MX17_PLATFORMS[zone] || []).length,
      emo: mx17StageEl ? mx17StageEl.getAttribute("data-mx17emo") : null,
      ges: mx17StageEl ? mx17StageEl.getAttribute("data-mx17ges") : null,
      kind: mx17StageEl ? mx17StageEl.getAttribute("data-mx17kind") : null };
  },
  zoneInfo: function (z) {
    var def = MAP_DEFS[z];
    return { w: mapW(z), h: mapH(z), spawns: def && def.spawns ? def.spawns.length : 0,
      chests: (MX17_CHESTS[z] || []).length,
      platforms: (MX17_PLATFORMS[z] || []).length,
      signs: (MX17_SIGNS[z] || []).length };
  },
  portrait: function (name, text) {
    var look = mx17NpcLook(name);
    return { kind: look.kind, hair: look.hair, beard: look.beard, prop: look.prop,
      eg: mx17Emotion(name, text || "", [], look) };
  }
};


// ================= 獲取指導（batch3b-4，batch3b-6 改來源掣＋彈窗）=================
// 全部來源由現有數據表即時生成：商店貨架（LANZHOU_SHOP／MAP_DEFS.shop）、
// 怪跌落表（解析 maybeDropGear 本身）、出沒地圖（MAP_DEFS.spawns）、
// 分解產出（decomposeYield 試算）、懸賞／每日／幫會／試煉塔獎勵規則。
// 唔改存檔、唔改平衡、唔改 75%/60% 介面比例。冇固定來源就明講限定／待開放。
var mxGuideNavTarget = null;   // {zone,x,y,name} 安全區 NPC 導航目標
var mxGuideDropCache = null;
var mxGuideDlgGuard = false;

function mxGuideZoneName(z) { return (MAP_DEFS[z] && MAP_DEFS[z].name) || z; }
function mxGuideRoute(z) { var r = MAP_DEFS[z] && MAP_DEFS[z].route; return typeof r === "number" ? r : 99; }
// 搵某圖某 role 嘅 NPC（城用 NPC_DEFS，野外圖用 MAP_DEFS.npcs）；nameRe 可按名搵
function mxGuideNpc(z, role, nameRe) {
  var list = z === "city"
    ? NPC_DEFS.map(function (n) { return { name: n.name, role: n.role, x: n.homeX, y: n.homeY }; })
    : ((MAP_DEFS[z] && MAP_DEFS[z].npcs) || []);
  for (var i = 0; i < list.length; i++) {
    if (nameRe && nameRe.test(list[i].name)) return list[i];
    if (!nameRe && list[i].role === role) return list[i];
  }
  return null;
}
function mxGuideNpcAnywhere(nameRe) {
  var zones = ["city"].concat(ROUTE_ZONES);
  for (var i = 0; i < zones.length; i++) {
    var n = mxGuideNpc(zones[i], null, nameRe);
    if (n) return { zone: zones[i], npc: n };
  }
  return null;
}
// 全部商店：蘭州 + 各圖 shop 貨架，連賣家 NPC
function mxGuideShops() {
  var out = [{ zone: "city", shop: LANZHOU_SHOP, seller: mxGuideNpc("city", "shop") }];
  Object.keys(MAP_DEFS).forEach(function (z) {
    var def = MAP_DEFS[z];
    if (def && def.shop) out.push({ zone: z, shop: def.shop, seller: mxGuideNpc(z, "shop") });
  });
  out.sort(function (a, b) { return mxGuideRoute(a.zone) - mxGuideRoute(b.zone); });
  return out;
}
// 鐵匠鋪石貨架：base 清單由 smithStones 本身解析，唔抄死
function mxGuideSmithBase() {
  try {
    var m = String(smithStones).match(/base\s*=\s*\[([^\]]*)\]/);
    if (m) return m[1].match(/"([a-z0-9_]+)"/g).map(function (s) { return s.replace(/"/g, ""); });
  } catch (e) {}
  return [];
}
// 怪跌裝表：解析 maybeDropGear 本身嘅 table，機會率 = 累計門檻差
function mxGuideDropTable() {
  if (mxGuideDropCache) return mxGuideDropCache;
  var table = {};
  try {
    var src = String(maybeDropGear);
    var re = /(\w+):\s*\[((?:\[[^\]]*\],?\s*)+)\]/g, m;
    while ((m = re.exec(src))) {
      var entries = [], prev = 0, em, ere = /\[\s*([\d.]+)\s*,\s*"([a-z0-9_]+)"\s*\]/g;
      while ((em = ere.exec(m[2]))) {
        var p = parseFloat(em[1]);
        entries.push({ defId: em[2], chance: Math.max(0, p - prev) });
        prev = p;
      }
      if (entries.length) table[m[1]] = entries;
    }
  } catch (e) {}
  mxGuideDropCache = table;
  return table;
}
// 怪出沒地圖（跟 spawns／nightSpawns 即時表；蘭州郊係 makeMonsters 固定三種）
function mxGuideMonsterZones(type) {
  var out = [];
  if (type === "small" || type === "big" || type === "wolf") out.push({ zone: "wild", night: false });
  Object.keys(MAP_DEFS).forEach(function (z) {
    var def = MAP_DEFS[z];
    if (!def) return;
    var day = (def.spawns || []).some(function (sp) { return sp[0] === type; });
    var night = (def.nightSpawns || []).some(function (sp) { return sp[0] === type; });
    if (day || night) out.push({ zone: z, night: night && !day });
  });
  out.sort(function (a, b) { return mxGuideRoute(a.zone) - mxGuideRoute(b.zone); });
  return out;
}
// ---- 來源列 HTML：btn 種類 nav（安全區自動行去）／map（野外只睇地圖，唔送死）／tab／craft ----
function mxGuideBtn(btn) {
  if (!btn) return "";
  var lab = btn.label || (btn.kind === "nav" ? "前往" : btn.kind === "map" ? "睇地圖" : "去睇");
  var code = btn.kind === "nav" ? "nav|" + btn.zone + "|" + Math.round(btn.x) + "|" + Math.round(btn.y) + "|" + btn.name
    : btn.kind === "map" ? "map|" + btn.zone
    : btn.kind === "tab" ? "tab|" + btn.tab + "|" + (btn.sub || "")
    : btn.kind === "skill" ? "skill|" + btn.id + "|" + (btn.grp || "")
    : "craft";
  return '<button class="mxBtn mxGuideBtn" type="button" data-mxg="' + escapeHtml(code) + '">' +
    mxIcon(btn.kind === "nav" ? "nav" : btn.kind === "map" ? "map" : btn.kind === "craft" ? "craft" : "eye") +
    escapeHtml(lab) + "</button>";
}
function mxGuideNavBtn(z, npc, label) {
  if (!npc) return { kind: "map", zone: z };
  return { kind: "nav", zone: z, x: npc.x, y: npc.y, name: npc.name, label: label || "前往" };
}
function mxGuideRow(icon, color, title, detail, btn) {
  return '<div class="mxGuideRow"><span class="mxGuideIco" style="background:' + color + '">' +
    mxIcon(icon) + '</span><div class="mxGuideMain"><div class="mxGuideName">' + escapeHtml(title) +
    '</div><div class="mxGuideDet">' + escapeHtml(detail) + "</div></div>" + mxGuideBtn(btn) + "</div>";
}
function mxGuideBlockHtml(title, rows, note, compact) {
  if (!rows.length && !note) return "";
  return '<div class="mxGuide' + (compact ? " compact" : "") + '"><div class="mxGuideT">' +
    mxIcon("eye") + escapeHtml(title || "獲取途徑") + "</div>" + rows.join("") +
    (note ? '<div class="mxGuideNote">' + escapeHtml(note) + "</div>" : "") + "</div>";
}
// batch3b-6：詳情只顯示一粒「來源」掣，撳先彈窗睇清單，唔佔版面唔裁底
var mxSrcRegistry = {}, mxSrcSeq = 0;
function mxSrcButton(title, html, linkText) {
  if (!html) return "";
  var id = "s" + (++mxSrcSeq);
  mxSrcRegistry[id] = { title: title || "來源", html: html };
  var keys = Object.keys(mxSrcRegistry);
  if (keys.length > 240) keys.slice(0, keys.length - 240).forEach(function (k) {
    delete mxSrcRegistry[k];
  });
  // fx3-135：linkText 有值就出細金字連結（同「技能格點分頁／
  // 點學新招？」同風格），唔再係紅框 pill；撳開照舊彈指導窗
  if (linkText)
    return '<button class="mxSrcBtn mxSrcLink" type="button" data-mxsrc="' + id + '">' +
      escapeHtml(linkText) + "</button>";
  return '<button class="mxSrcBtn" type="button" data-mxsrc="' + id + '">' + mxIcon("eye") +
    '<span class="mxSrcName">來源 · ' + escapeHtml(title || "獲取途徑") + "</span>" +
    '<span class="mxSrcHint">撳開睇 ›</span></button>';
}
function mxGuideBlock(title, rows, note, compact, linkText) {
  return mxSrcButton(title, mxGuideBlockHtml(title, rows, note, compact), linkText);
}
function mxSrcModalEl() {
  var el = document.getElementById("mxSrcModal");
  if (!el) {
    el = document.createElement("div");
    el.id = "mxSrcModal";
    el.className = "hidden";
    el.innerHTML = '<div class="mxSrcBox" role="dialog" aria-modal="true">' +
      '<div class="mxSrcHead"><div class="mxSrcTitle"></div>' +
      '<button class="mxSrcClose" type="button" aria-label="關閉來源">✕</button></div>' +
      '<div class="mxSrcBody"></div></div>';
    document.body.appendChild(el);
    el.addEventListener("click", function (e) {
      if (e.target === el || e.target.closest(".mxSrcClose")) mxSrcClose();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") mxSrcClose();
    });
  }
  return el;
}
function mxSrcOpen(id) {
  var entry = mxSrcRegistry[id];
  if (!entry) return;
  var el = mxSrcModalEl();
  el.querySelector(".mxSrcTitle").textContent = entry.title;
  var body = el.querySelector(".mxSrcBody");
  body.innerHTML = entry.html;
  body.scrollTop = 0;
  el.classList.remove("hidden");
}
function mxSrcClose() {
  var el = document.getElementById("mxSrcModal");
  if (el) el.classList.add("hidden");
}
function mxGuidePct(c) { return "約 " + Math.max(1, Math.round(c * 100)) + "%"; }
function mxGuideOwnedGear(defId) {
  return !!(char && char.gear.some(function (g) { return g.def === defId; }));
}

// ---- 裝備來源 ----
function mxGuideGearRows(defId) {
  var def = GEAR_DEFS[defId], rows = [];
  if (!def) return rows;
  if (defId === "wood_sword" || defId === "cloth")
    rows.push(mxGuideRow("home", "#3f7a34", "開局裝備", "新角色一出世就著緊，唔使買。", null));
  mxGuideShops().forEach(function (s) {
    if ((s.shop.gear || []).indexOf(defId) < 0) return;
    rows.push(mxGuideRow("bag", "#8a5a34", "商店購買 · " + mxGuideZoneName(s.zone),
      (s.seller ? "搵「" + s.seller.name + "」" : "商店") + " · " + def.price + " 文 · 要 Lv." +
      (def.lv || 1) + " 先買得著得" + (char && char.level < (def.lv || 1) ? "（你而家 Lv." + char.level + "）" : ""),
      mxGuideNavBtn(s.zone, s.seller)));
  });
  var drops = mxGuideDropTable();
  Object.keys(drops).forEach(function (type) {
    drops[type].forEach(function (e) {
      if (e.defId !== defId) return;
      var mt = MONSTER_TYPES[type];
      if (type === "jianghu") {
        rows.push(mxGuideRow("pk", "#96281b", "開紅擊退蒙面江湖人",
          "Lv." + (mt ? mt.lv : 16) + " · 跌落機會" + mxGuidePct(e.chance) +
          "。要開紅先打得，唔會自動鎖定，野外小心惡名。", { kind: "tab", tab: "map" }));
        return;
      }
      if (type === "hero") {
        var hz = Object.keys(typeof HERO_SPOTS !== "undefined" ? HERO_SPOTS : {});
        rows.push(mxGuideRow("party", "#7a3b4f", "江湖人跌落",
          "各地江湖人（" + hz.map(mxGuideZoneName).join("、") + "）擊退有機會跌 · " + mxGuidePct(e.chance) +
          "；送禮好感高亦有回禮送合等級頭飾／飾物。", hz.length ? { kind: "map", zone: hz[0] } : null));
        return;
      }
      var zones = mxGuideMonsterZones(type);
      var ztxt = zones.length
        ? zones.map(function (z) { return mxGuideZoneName(z.zone) + (z.night ? "（夜晚）" : ""); }).join("、")
        : "野外";
      rows.push(mxGuideRow(mt && mt.boss ? "boss" : "monster", mt && mt.boss ? "#8c2b21" : "#4a7a3a",
        (mt && mt.boss ? "頭目跌落 · " : "打怪跌落 · ") + (mt ? mt.name : type),
        ztxt + " · 怪 Lv." + (mt ? mt.lv : "?") + " · 機會" + mxGuidePct(e.chance) +
        "，品質有機會升一至兩級" + (mt && mt.boss ? "，頭目保底升一級" : "") +
        "。野外唔自動導航送死，睇地圖自己揀路。",
        zones.length ? { kind: "map", zone: zones[0].zone } : null));
    });
  });
  if (def.slot === "head" || def.slot === "trinket")
    rows.push(mxGuideRow("bounty", "#31556e", "懸賞交榜獎勵",
      "交榜有機會送合等級" + (def.slot === "head" ? "頭飾" : "飾物") +
      "（普通榜約 25%、頭目榜約 60%），等級跟懸賞走。去各地安全區懸賞榜接榜。",
      { kind: "tab", tab: "quest", sub: "bounty" }));
  if (!rows.length)
    rows.push(mxGuideRow("lock", "#5a4630", "暫無固定來源",
      "而家數據表入面冇商店、冇怪跌、冇任務獎勵出呢件，屬活動／限定或者待開放，唔好白行。", null));
  rows.push(mxGuideRow("craft", "#c97b2d", "打造提升（唔係配方）",
    "呢件冇打造配方，靠買／跌返嚟；打造頁可以強化（Lv." + CRAFT_UNLOCK.enhance +
    " 解鎖）、鑲組合石（Lv." + CRAFT_UNLOCK.combine + "）、分解（Lv." + CRAFT_UNLOCK.decompose +
    "）。強化石、組合石來源撳背包粒石睇。", { kind: "craft" }));
  return rows;
}
function mxGuideGearBlock(defId, compact) {
  var def = GEAR_DEFS[defId];
  var set = typeof setOfDef === "function" ? setOfDef(defId) : null;
  var note = set ? "套裝「" + set.name + "」其中一件：著齊 2／3／5 件有加成，未齊嘅件去角色頁「套裝」睇點集齊。" : "";
  return mxGuideBlock("獲取途徑 · " + (def ? def.name : defId), mxGuideGearRows(defId), note, compact);
}
// 一句版（套裝缺件／圖鑑用）：第一個真來源
function mxGuideGearShort(defId) {
  var def = GEAR_DEFS[defId];
  if (defId === "wood_sword" || defId === "cloth")
    return { text: "開局裝備，新角色一出世就著緊", btn: null };
  var shop = mxGuideShops().filter(function (s) { return (s.shop.gear || []).indexOf(defId) >= 0; })[0];
  if (shop) return { text: mxGuideZoneName(shop.zone) + "「" + (shop.seller ? shop.seller.name : "商店") +
    "」買 · " + def.price + " 文", btn: mxGuideNavBtn(shop.zone, shop.seller) };
  var drops = mxGuideDropTable(), found = null;
  Object.keys(drops).forEach(function (type) {
    if (found) return;
    drops[type].forEach(function (e) { if (e.defId === defId) found = { type: type, chance: e.chance }; });
  });
  if (found) {
    var mt = MONSTER_TYPES[found.type], zones = mxGuideMonsterZones(found.type);
    return { text: (zones.length ? mxGuideZoneName(zones[0].zone) + "打" : "打") +
      (mt ? mt.name : found.type) + " Lv." + (mt ? mt.lv : "?") + " 跌 · " + mxGuidePct(found.chance),
      btn: zones.length ? { kind: "map", zone: zones[0].zone } : null };
  }
  if (def && (def.slot === "head" || def.slot === "trinket"))
    return { text: "交懸賞有機會送合等級件", btn: { kind: "tab", tab: "quest", sub: "bounty" } };
  return { text: "暫無固定來源（活動／限定／待開放）", btn: null };
}

// ---- 材料／消耗品／寶石來源 ----
function mxGuideMatRows(id) {
  var rows = [], m = MAT_DEFS[id];
  if (id === "potion" || id === "mpPotion") {
    var price = id === "potion" ? POTION_PRICE : MP_POTION_PRICE;
    var citySeller = mxGuideNpc("city", "shop");
    rows.push(mxGuideRow("bag", "#8a5a34", "各城商店都有賣",
      "蘭州城「" + (citySeller ? citySeller.name : "書籍商人沈掌櫃") + "」同各地商店 NPC · " + price + " 文一支。",
      mxGuideNavBtn("city", citySeller)));
    if (id === "potion") {
      rows.push(mxGuideRow("gem", "#7a3b6e", "野外寶箱／每日獎勵箱",
        "開寶箱有機會出金瘡藥；每日任務鏈獎勵箱送金瘡藥 ×2。", { kind: "tab", tab: "quest", sub: "daily" }));
      if (typeof MX16_GUILD_SHOP !== "undefined")
        rows.push(mxGuideRow("flag", "#8c2b21", "幫會商店", "幫會貢獻換金瘡藥 ×5，要先創幫（Lv.30）。",
          { kind: "tab", tab: "party", sub: "guild" }));
    }
    return rows;
  }
  if (!m) return rows;
  mxGuideShops().forEach(function (s) {
    if ((s.shop.stones || []).indexOf(id) < 0) return;
    rows.push(mxGuideRow("bag", "#8a5a34", "商店購買 · " + mxGuideZoneName(s.zone),
      (s.seller ? "搵「" + s.seller.name + "」" : "商店") + " · " + m.price + " 文。",
      mxGuideNavBtn(s.zone, s.seller)));
  });
  if (mxGuideSmithBase().indexOf(id) >= 0) {
    var smith = mxGuideNpc("city", "smith");
    rows.push(mxGuideRow("craft", "#c97b2d", "鐵匠鋪買石",
      "各地鐵匠「買石頭」都有基本石架；蘭州城搵「" + (smith ? smith.name : "鐵匠老魯") + "」· " + m.price + " 文。",
      mxGuideNavBtn("city", smith)));
  }
  if (typeof MX16_GUILD_SHOP !== "undefined") {
    MX16_GUILD_SHOP.forEach(function (it) {
      if (it.mat !== id) return;
      rows.push(mxGuideRow("flag", "#8c2b21", "幫會商店",
        "幫會貢獻 " + it.cost + " 換「" + it.name + "」，要先創幫（Lv.30 + 10000 文）。",
        { kind: "tab", tab: "party", sub: "guild" }));
    });
  }
  // 打怪跌石（maybeDropMats 規則）
  if (m.kind === "enh") {
    var lvTxt = id === "enh1" ? "Lv.10 以下怪為主" : id === "enh2" ? "Lv.10 以上怪" : "Lv.16 以上怪";
    rows.push(mxGuideRow("monster", "#4a7a3a", "打怪跌落",
      lvTxt + "打倒有機會跌強化石；頭目必跌高級強化石 ×2。另交懸賞必送一粒合等級強化石。",
      { kind: "tab", tab: "quest", sub: "bounty" }));
  }
  if (m.kind === "combine")
    rows.push(mxGuideRow("monster", "#4a7a3a", "打怪跌落（隨機組合石）",
      "普通怪約 7%、大怪約 11% 跌一粒隨機組合石，頭目必跌一粒；交懸賞約 35% 另送一粒隨機組合石。",
      { kind: "tab", tab: "quest", sub: "bounty" }));
  if (id === "luck_jade")
    rows.push(mxGuideRow("luck", "#c9557a", "打怪／獎勵箱",
      "打怪約 3% 跌洗玉，頭目約 60%；每日打造、每日任務鏈、幫會日常鏈全清、試煉塔每週獎都有。",
      { kind: "tab", tab: "quest", sub: "daily" }));
  if (id === "enh2" || id === "enh3" || id === "luck_jade")
    rows.push(mxGuideRow("sun", "#c9930a", "每日／試煉塔獎勵",
      id === "enh2" ? "每日任務鏈獎勵箱送二級強化石 ×2；每日打造懸賞按等級送石 ×2。"
        : id === "enh3" ? "試煉塔每日首清送高級強化石 ×1、每週清到 10 層送 ×3；幫會日常鏈全清送 ×1。"
        : "每日打造懸賞、每日任務鏈獎勵箱、試煉塔每週獎都送洗玉。",
      { kind: "tab", tab: "quest", sub: "daily" }));
  if (id === "enh1" || id === "st_atk" || id === "st_def") {
    var smith2 = mxGuideNpc("city", "smith");
    rows.push(mxGuideRow("quest", "#7a5a34", "第四章任務送",
      "Lv.10 去蘭州城鐵匠鋪接第四章，老魯送初級強化石 ×3、逆根石 ×1、玄玉 ×1（一次過）。",
      mxGuideNavBtn("city", smith2)));
  }
  // 分解產出（decomposeYield 試算邊種品質出）
  var decomp = [];
  for (var q = 0; q <= 3; q++) {
    var y = decomposeYield({ def: Object.keys(GEAR_DEFS)[0], quality: q, plus: 0 });
    if (y[id]) decomp.push(QUALITY_DEFS[q].name + "裝 ×" + y[id]);
  }
  if (decomp.length)
    rows.push(mxGuideRow("stone", "#6e6258", "分解裝備",
      "打造頁分解（Lv." + CRAFT_UNLOCK.decompose + " 解鎖）：" + decomp.join("、") +
      (id === "iron_scrap" ? "；強化加號愈高額外碎鐵愈多" : "") + "。已裝備要先卸下。",
      { kind: "craft" }));
  // 生活採集／釣魚
  if ((id === "river_fish" || id === "pearl" || id === "herb") &&
      typeof MX16_LIFE_SPOTS !== "undefined") {
    var kind = id === "herb" ? "herb" : "fish", spots = [];
    Object.keys(MX16_LIFE_SPOTS).forEach(function (z) {
      (MX16_LIFE_SPOTS[z] || []).forEach(function (sp) {
        if (sp.kind === kind) spots.push({ zone: z, name: sp.name });
      });
    });
    spots.sort(function (a, b) { return mxGuideRoute(a.zone) - mxGuideRoute(b.zone); });
    if (spots.length)
      rows.push(mxGuideRow(kind === "fish" ? "drop" : "tree", kind === "fish" ? "#3a7ca5" : "#4a7a3a",
        kind === "fish" ? "河邊釣魚" : "藥圃採藥",
        spots.slice(0, 6).map(function (sp) { return mxGuideZoneName(sp.zone) + "「" + sp.name + "」"; }).join("、") +
        (spots.length > 6 ? " 等" : "") + "，行近就有掣玩時機條" +
        (id === "pearl" ? "；河珠要完美時機先偶然釣到" : "") + "。野外位唔自動導航，睇地圖去。",
        { kind: "map", zone: spots[0].zone }));
  }
  if (id === "herb" && typeof MX17_CHESTS !== "undefined") {
    var hz = Object.keys(MX17_CHESTS).filter(function (z) {
      return (MX17_CHESTS[z] || []).some(function (c) { return c.kind === "herb"; });
    });
    if (hz.length)
      rows.push(mxGuideRow("tree", "#4a7a3a", "野外採集點",
        hz.map(mxGuideZoneName).join("、") + "有藥草採集點，採到藥草 ×2（有冷卻）。",
        { kind: "map", zone: hz[0] }));
  }
  if (id === "wash_name") {
    var yamen = mxGuideNpcAnywhere(/知府|府尹/);
    rows.push(mxGuideRow("wash", "#4a90c2", "鄭州知府洗名",
      "唔想食丹可以去鄭州搵知府俾錢清零惡名；洗名丹一粒惡名 -40。",
      yamen ? mxGuideNavBtn(yamen.zone, yamen.npc) : { kind: "map", zone: "zhengzhou" }));
  }
  if (!rows.length)
    rows.push(mxGuideRow("lock", "#5a4630", "暫無固定來源",
      "而家數據表入面冇商店、冇跌落、冇採集出呢樣，屬活動／限定或者待開放，唔好白行。", null));
  return rows;
}
function mxGuideMatBlock(id, compact) {
  var name = id === "potion" ? "金瘡藥" : id === "mpPotion" ? "回氣丹"
    : (MAT_DEFS[id] && MAT_DEFS[id].name) || id;
  return mxGuideBlock("獲取途徑 · " + name, mxGuideMatRows(id), "", compact);
}

// ---- 技能／招式／內功：點學、下一步 ----
function mxGuideSkillNext(def) {
  var st = skillState(def.id);
  if (st.layer > 0) return st.layer >= 10 ? "已滿 10 層" : "已學 " + st.layer + " 層，放招練熟練升層";
  if (st.manual) return "下一步：換啱武器去蘭州秦教頭考演武（" +
    (examFeeFor(def.id) ? "考試費 " + examFeeFor(def.id) + " 文" : "免費") + "）";
  var shop = mxGuideShops().filter(function (s) {
    return (s.shop.manuals || []).indexOf(def.id) >= 0;
  })[0];
  if (def.id === "whirl" || def.id === "fury")
    return "下一步：去蘭州城沈掌櫃買秘籍 " + def.price + " 文" + (def.instant ? "，即買即學" : "，食咗考演武");
  if (shop) return "下一步：去" + mxGuideZoneName(shop.zone) + "「" +
    (shop.seller ? shop.seller.name : "商店") + "」買秘籍 " + def.price + " 文（Lv." + def.lv + "+），食咗考演武";
  return "下一步：暫無商店賣呢本秘籍（活動／限定／待開放）";
}
function mxGuideSkillRows(def) {
  var rows = [], st = skillState(def.id);
  var wtName = def.weapon === "internal" ? "內功（唔限武器）" : WEAPON_TYPES[def.weapon].name + "招";
  if (def.id === "whirl" || def.id === "fury") {
    var shen = mxGuideNpc("city", "shop");
    rows.push(mxGuideRow("manual", "#7a3b6e", "買秘籍 · 蘭州城",
      "書籍商人「" + (shen ? shen.name : "沈掌櫃") + "」· " + def.price + " 文 · Lv." + def.lv + "+" +
      (def.instant ? " · 即買即學，唔使考" : " · 食咗係 0 層，要考演武"),
      mxGuideNavBtn("city", shen)));
  } else {
    mxGuideShops().forEach(function (s) {
      if ((s.shop.manuals || []).indexOf(def.id) < 0) return;
      rows.push(mxGuideRow("manual", "#7a3b6e", "買秘籍 · " + mxGuideZoneName(s.zone),
        (s.seller ? "搵「" + s.seller.name + "」" : "商店") + " · " + def.price + " 文 · Lv." + def.lv +
        "+ 先買得，食咗係 0 層" + (char && char.level < def.lv ? "（你而家 Lv." + char.level + "）" : ""),
        mxGuideNavBtn(s.zone, s.seller)));
    });
  }
  if (def.id === "wuhe")
    rows.push(mxGuideRow("orb", "#c9a441", "前置：集齊五行內功",
      "要金木水火土五線內功各學識一招先買得" +
      (typeof wuheMissingText === "function" && wuheMissingText() ? "。未齊：" + wuheMissingText() : "。你已經齊晒") + "。",
      { kind: "skill", id: def.id, grp: "internal" }));
  if (!def.instant) {
    var qin = mxGuideNpc("city", "yanwu");
    rows.push(mxGuideRow("exam", "#8c2b21", "考演武升 1 層 · 蘭州城",
      "振威武館「" + (qin ? qin.name : "演武使秦教頭") + "」· 考試費 " +
      (examFeeFor(def.id) ? examFeeFor(def.id) + " 文" : "免費") + " · " +
      (def.weapon === "internal" ? "內功唔限武器" : "要拎" + WEAPON_TYPES[def.weapon].name + "先考得，放招亦要拎" +
        WEAPON_TYPES[def.weapon].name) + " · 演武場唔准食藥。",
      mxGuideNavBtn("city", qin)));
  }
  rows.push(mxGuideRow("exp", "#d9822b", "升層／熟練",
    st.layer > 0 ? "而家 " + st.layer + " 層，放招儲熟練升層（滿 10 層，每層傷害 +3.5%）；" + wtName + "。"
      : "考過 1 層之後放招儲熟練升層，滿 10 層（每層傷害 +3.5%，滿層 +35%）；" + wtName + "。技能點嚟自主線、懸賞同打怪，用嚟升被動。",
    null));
  // 真招（第五招）
  if (typeof TRUE_SKILL_OF !== "undefined" && def.weapon !== "internal" &&
      TRUE_SKILL_OF[def.weapon] === def.id) {
    var m7s = typeof m7 === "function" ? m7() : {};
    rows.push(mxGuideRow("bolt", "#7a2e22", "真招《真・" + def.name + "》",
      (m7s.trueSkills && m7s.trueSkills[def.weapon] ? "已學成，同一格放得出。"
        : "條件：Lv.30 + 第六章去到少林 + 學識呢招。少林方丈送而家把武器真傳殘頁，其他武器喺招式頁「真招 · 輕功」12000 文買，再去秦教頭考真招 5000 文。"),
      { kind: "tab", tab: "skills", sub: "true" }));
  }
  if (!rows.length)
    rows.push(mxGuideRow("lock", "#5a4630", "暫無固定來源", "活動／限定／待開放。", null));
  return rows;
}
function mxGuideSkillBlock(def, compact, linkText) {
  return mxGuideBlock("點學 · 《" + def.name + "》", mxGuideSkillRows(def),
    mxGuideSkillNext(def) + "。", compact, linkText);
}

// ---- 任務：接任務指導 ----
function mxGuideQuestRows() {
  var rows = [], t = questText(),
    mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
  if (t) {
    var loc = mark ? mxGuideZoneName(mark.zone) : mxGuideZoneName(zone);
    rows.push(mxGuideRow("quest", "#8c2b21", "而家呢步 · " + loc, t +
      "。撳「前往」自動導航去目標（推搖桿即取消）；獎勵跟住主線俾銀兩／經驗／技能點。",
      { kind: "track", label: "前往" }));
  }
  var lizheng = mxGuideNpc("city", "quest"), smith = mxGuideNpc("city", "smith");
  var zhifu = mxGuideNpc("zhengzhou", null, /知府/) || mxGuideNpcAnywhere(/知府/) && mxGuideNpcAnywhere(/知府/).npc;
  var fuyin = mxGuideNpcAnywhere(/府尹/);
  rows.push(mxGuideRow("quest", "#7a5a34", "第一至三章 · 蘭州城里正",
    "開局去廣場南邊「" + (lizheng ? lizheng.name : "里正周伯") +
    "」接主線，跟追蹤一步步做：打怪、買秘籍、考演武、睇懸賞榜、西行玉門關至華清池。",
    mxGuideNavBtn("city", lizheng)));
  rows.push(mxGuideRow("craft", "#c97b2d", "第四章 · 打造（Lv.10）",
    "蘭州城西南鐵匠鋪「" + (smith ? smith.name : "鐵匠老魯") +
    "」接：強化 +3、鑲一粒石、分解一件，返去交。獎勵銀兩、技能點同石。",
    mxGuideNavBtn("city", smith)));
  rows.push(mxGuideRow("party", "#31556e", "第五章 · 中原（Lv.18）",
    "去鄭州搵知府接：組隊陣法、黃河四鬼、秦陵、龍門、比武、開紅洗名。",
    zhifu ? mxGuideNavBtn("zhengzhou", zhifu) : { kind: "map", zone: "zhengzhou" }));
  rows.push(mxGuideRow("boss", "#4a3a5e", "第六章 · 黑姬（Lv.30 或做完第五章）",
    "蘭州里正／鄭州知府／開封府尹接：莫高窟、少林真招、開封 Lv.40 化境／極魔儀式、泰山、白馬寺、南戴河決戰。",
    fuyin ? mxGuideNavBtn(fuyin.zone, fuyin.npc) : mxGuideNavBtn("city", lizheng)));
  return rows;
}
function mxGuideBountyRows() {
  var boardHere = mxGuideNpc(zone, "bounty");
  var z = boardHere ? zone : "city";
  var board = boardHere || mxGuideNpc("city", "bounty");
  return [
    mxGuideRow("bounty", "#31556e", "去邊接榜",
      "各地安全區都有懸賞榜，榜跟地圖等級：蘭州城、玉門關、鳴沙山、塔爾寺、華清池一路去到南戴河都有。" +
      "一次接一張，打夠返任何懸賞榜交榜，即刻可以再接。",
      mxGuideNavBtn(z, board, "前往懸賞榜")),
    mxGuideRow("coin", "#c9930a", "獎勵預覽",
      "每張榜卡寫明銀兩／經驗／技能點；交榜另送合等級強化石一粒，約 35% 另送隨機組合石，" +
      "約 25%（頭目榜約 60%）送合等級頭飾／飾物。", null),
    mxGuideRow("monster", "#4a7a3a", "目標去邊打",
      "每張卡寫明目標地圖同怪等級；撳卡下面「睇地圖」睇位置，野外唔自動導航送死，自己揀路入去。",
      null)
  ];
}
function mxGuideDailyRows() {
  var smith = mxGuideNpc(zone, "smith") || mxGuideNpc("city", "smith");
  var smithZone = mxGuideNpc(zone, "smith") ? zone : "city";
  var tower = mxGuideNpcAnywhere(/塔老/);
  return [
    mxGuideRow("craft", "#c97b2d", "每日打造懸賞 · 鐵匠",
      "今日打造任意三次（強化／組合／分解，失敗都計），返鐵匠領 600 文、合等級強化石 ×2、洗玉 ×1。",
      mxGuideNavBtn(smithZone, smith)),
    mxGuideRow("sun", "#c9930a", "每日任務鏈",
      "打造 3 次、野外打怪 15 隻、交懸賞 1 次、江湖生活 1 次（釣魚／採藥／打卡），" +
      "全清領獎勵箱：銀兩、技能點、二級強化石 ×2、洗玉 ×1、金瘡藥 ×2。", null),
    mxGuideRow("flag", "#8c2b21", "幫會每日／日常鏈",
      "Lv.30 + 10000 文創幫之後：每日打怪領獎，日常鏈巡山／工坊／生活三步，全清另有獎勵箱同貢獻換石。",
      { kind: "tab", tab: "party", sub: "guild" }),
    mxGuideRow("tower", "#4a4a5a", "試煉塔／江湖 BOSS",
      "開封塔老入塔（入塔費 800 文、每日首次免費），每層獎銀兩技能點，每日首清同每週 10 層另有強化石。" +
      "江湖 BOSS 野外定時現身，貢獻評級另有獎。",
      tower ? mxGuideNavBtn(tower.zone, tower.npc) : { kind: "map", zone: "kaifeng" })
  ];
}
function mxGuideExamRows() {
  var qin = mxGuideNpc("city", "yanwu");
  var pending = typeof pendingExamSkills === "function" ? pendingExamSkills() : [];
  return [
    mxGuideRow("exam", "#8c2b21", "去邊考演武 · 蘭州城",
      "振威武館「" + (qin ? qin.name : "演武使秦教頭") + "」。買秘籍食咗係 0 層，換啱武器先考得；" +
      "考試費跟招式走，演武場唔准食藥。",
      mxGuideNavBtn("city", qin)),
    mxGuideRow("manual", "#7a3b6e", pending.length ? "待考：" + pending.map(function (d) {
        return "《" + d.name + "》";
      }).join("、") : "未有待考招式",
      pending.length ? "換啱武器去秦教頭考，過關升 1 層先放得出。"
        : "去商店買秘籍食咗先有得考；每招來源喺招式頁撳「來源」掣睇「點學」。",
      { kind: "tab", tab: "skills" })
  ];
}

// ---- 導航：安全區 NPC 自動行去；野外只開地圖 ----
function mxGuideGo(z, x, y, name) {
  if (!char || dead || zone === "arena") { showToast("而家去唔到，考完／復活先。", 3000); return; }
  // 跨圖唔行野外送死：安全區搭馬車去到嗰圖安全區，先自動行去 NPC
  if (z !== zone) {
    if (!isSafeHere()) {
      showToast("野外冇馬車：返安全區先搭車去" + mxGuideZoneName(z) + "，或者睇地圖自己行邊緣路口", 4200);
      mxGuideOpenMap(z);
      return;
    }
    var cost = carriageCost(z);
    if (char.silver < cost) {
      showToast("銀兩唔夠搭馬車去" + mxGuideZoneName(z) + "（車費 " + cost + " 文，你有 " +
        char.silver + " 文），儲夠或者行邊緣路口", 4200);
      mxGuideOpenMap(z);
      return;
    }
    char.silver -= cost;
    var sp = (MAP_DEFS[z] && MAP_DEFS[z].spawn) || (z === "city" ? SPAWN : { x: 1162, y: 300 });
    if (dlgOpen) closeDialogue();
    if (craftOpen) closeCraft();
    setPanel(false);
    travelTo(z, sp.x, sp.y, "馬車到達" + mxGuideZoneName(z) + "（車費 " + cost + " 文）",
      { fx: true }); // fx3-175 主動傳送播出入
  }
  mxGuideNavTarget = { zone: z, x: x, y: y, name: name };
  if (dlgOpen) closeDialogue();
  if (craftOpen) closeCraft();
  setPanel(false);
  updateSettings({ autoNav: true });
  showToast("獲取指導導航：自動行去" + mxGuideZoneName(z) + "「" + name + "」，推搖桿即取消", 3600);
  pushChat("[獲取指導] 導航去" + mxGuideZoneName(z) + "「" + name + "」。");
  hudCache = ""; renderHud(); renderTracker();
}
function mxGuideOpenMap(z) {
  if (dlgOpen) closeDialogue();
  if (craftOpen) closeCraft();
  mxMapSel = z;
  setPanel(true, "map");
  renderPanel();
}
function mxGuideOpenTab(tab, sub) {
  if (dlgOpen) closeDialogue();
  if (craftOpen) closeCraft();
  if (tab === "quest" && sub) mxQuestTab = sub;
  if (tab === "skills" && sub) mxSkillCat = sub;
  if (tab === "party" && sub) mxPartyTab = sub;
  setPanel(true, tab);
  renderPanel();
}
document.addEventListener("click", function (e) {
  var srcBtn = e.target.closest && e.target.closest("[data-mxsrc]");
  if (srcBtn) {
    e.preventDefault(); e.stopPropagation();
    sfx("click");
    mxSrcOpen(srcBtn.getAttribute("data-mxsrc"));
    return;
  }
  var t = e.target.closest && e.target.closest("[data-mxg],[data-mxguide-track]");
  if (!t) return;
  e.preventDefault(); e.stopPropagation();
  sfx("click");
  mxSrcClose();
  if (t.hasAttribute("data-mxguide-track")) {
    if (typeof mx31StartNav === "function") mx31StartNav();
    return;
  }
  var p = String(t.getAttribute("data-mxg") || "").split("|");
  if (p[0] === "nav") mxGuideGo(p[1], Number(p[2]), Number(p[3]), p.slice(4).join("|"));
  else if (p[0] === "map") mxGuideOpenMap(p[1]);
  else if (p[0] === "tab") mxGuideOpenTab(p[1], p[2]);
  else if (p[0] === "skill") {
    if (dlgOpen) closeDialogue();
    if (craftOpen) closeCraft();
    mxSkillSel = p[1];
    if (p[2]) { mxSkillGrp = p[2]; mxSkillCat = p[2] === "internal" ? "internal" : "weapon"; }
    setPanel(true, "skills"); renderPanel();
  } else if (p[0] === "craft") {
    if (dlgOpen) closeDialogue();
    setPanel(false);
    openCraft();
  } else if (p[0] === "track") {
    if (dlgOpen) closeDialogue();
    setPanel(false);
    if (typeof mx31StartNav === "function") mx31StartNav();
  }
}, true);
// 導航目標接落 questMarkPos：autoTick／追蹤距離自動跟住行；到達即停，唔會衝去任務點
var mxGuideOrigQuestMark = (typeof questMarkPos === "function")
  ? questMarkPos : function () { return null; };
questMarkPos = function () {
  if (mxGuideNavTarget && char && zone !== "arena") return mxGuideNavTarget;
  return mxGuideOrigQuestMark();
};