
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
  var html = '<div class="mx16Strip"><span class="k">而家稱號</span><span class="v">' +
    (title || "未裝備") + "</span><span>稱號顯示喺名牌下面。成就 " +
    Object.keys(m.ach).length + "/" + MX16_ACH.length + " · 探索 " +
    mx16ExploreCount() + "/48 地標 · 釣魚 " + m.stats.fish + " 次 · 採藥 " +
    m.stats.herb + " 次 · 最高連擊 " + m.stats.comboBest + "</span></div>";
  html += '<div class="mx16TitleRow">' +
    '<button type="button" class="mxChip' + (!title ? " on" : "") +
    '" data-mx16title="">唔用稱號</button>';
  MX16_ACH.forEach(function (ach) {
    if (!m.ach[ach.id]) return;
    html += '<button type="button" class="mxChip' + (m.title === ach.id ? " on" : "") +
      '" data-mx16title="' + ach.id + '">' + ach.title + "</button>";
  });
  html += "</div>";
  html += '<div style="margin-top:calc(var(--u)*9px);font-weight:900;color:#8a5a10">成就</div>' +
    '<div class="mx16Grid" style="margin-top:calc(var(--u)*5px)">';
  MX16_ACH.forEach(function (ach) {
    var done = !!m.ach[ach.id];
    var cur = 0;
    try { cur = ach.get(); } catch (e) { cur = 0; }
    html += '<div class="mx16Card' + (done ? " done" : "") + '"><div class="t">' +
      ach.name + (done ? " ✓" : "") + '</div><div class="d">' + ach.unit + " " +
      Math.min(cur, ach.need) + "/" + ach.need + " · 稱號「" + ach.title + "」" +
      (done ? "（" + m.ach[ach.id] + " 達成）" : "") + "</div></div>";
  });
  html += "</div>";
  html += '<div style="margin-top:calc(var(--u)*9px);font-weight:900;color:#8a5a10">探索度（每圖 3 地標，行近自動打卡）</div>' +
    '<div class="mx16Grid" style="margin-top:calc(var(--u)*5px)">';
  ROUTE_ZONES.forEach(function (z) {
    var marks = MX16_LANDMARKS[z] || [];
    var got = Array.isArray(m.explore[z]) ? m.explore[z] : [];
    html += '<div class="mx16Card' + (got.length >= 3 ? " done" : "") + '"><div class="t">' +
      MAP_DEFS[z].name + " " + got.length + '/3</div><div class="d">' +
      marks.map(function (mark, idx) {
        return (got.indexOf(idx) >= 0 ? "✓ " : "○ ") + mark[0];
      }).join(" · ") + "</div></div>";
  });
  html += "</div>";
  var spots = MX16_LIFE_SPOTS[zone] || [];
  html += '<div class="mx16Strip"><span class="k">江湖生活</span><span>' +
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
  if (!char || dead) return;
  // 連擊衰減
  if (mx16ComboN > 0) {
    mx16ComboT -= dt;
    if (mx16ComboT <= 0) {
      mx16ComboN = 0; mx16ComboMarks = {};
      mx16ComboPill();
    }
  }
  // 合擊充能：陣法企啱位（三人版一位企啱都充，兩位充得更快）
  if (zone !== "arena" && char.m6 && activeParty().length && mx16ComboCharge < 100) {
    var fs = formationStatus();
    if (fs.active && fs.inPos >= 1)
      mx16ComboCharge = Math.min(100, mx16ComboCharge + dt * (fs.inPos >= 2 ? 2.6 : 1.8));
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
              damagePlayer(Math.round(m.atk * 1.7));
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
            m.mx16Telegraph = { x: player.x, y: player.y, r: 135, t: 1.25 };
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
  // 節流檢查：探索打卡 + 生活掣 + 合擊掣
  mx16TickAcc += dt;
  if (mx16TickAcc >= 0.35) {
    mx16TickAcc = 0;
    mx16CheckExplore();
    mx16LifeBtn();
    mx16ComboBtn();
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
      "<tr><td>戰鬥手感</td><td>命中停頓、震屏可開關；連擊 10／25／50／100 有獎；頭目血條有階段刻度；陣法企啱位充能合擊技，手動撳掣放。</td></tr>" +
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
    gc.favor = Math.min(100, gc.favor + gain);
    var gdef = companionDef(gp[0]);
    pushChat("[隊友] 送禮俾" + gdef.name + "，好感 +" + gain + "（" + gc.favor + "/100）。");
    showToast(gdef.name + " 好感 +" + gain, 3200);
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
    setTimeout(function () {
      if (!char) return;
      pushChat("[江湖] 新一輪深化：套裝紋樣特效、試煉塔頭目機制、江湖 BOSS 弱點預告、" +
        "幫會日常鏈商店旗幟、每日獎勵箱、連擊合擊、成就稱號、探索打卡、釣魚採藥、隊友好感。" +
        "詳情睇設定頁「本輪深化」。");
    }, 1200);
  }
  return out;
};
// 除錯／驗證接口（跟 __mxM4 同類，唔影響正常遊玩）
window.__mx16 = {
  state: function () {
    return {
      mx16: char ? char.mx16 : null,
      setFx: mx16WornSetFx(),
      combo: mx16ComboN, charge: mx16ComboCharge,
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
  if (svgBox) svgBox.innerHTML = mx17PortraitSvg(look);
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
    if (typeof partyRuntime !== "undefined")
      partyRuntime.slowT = Math.max(partyRuntime.slowT || 0, 2.2);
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
          trait: null, aggro: true, aggroRange: 9999
        });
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
  setTimeout(function () {
    if (!char) return;
    pushChat("[江湖] 新一輪：物品詳情改一粒「來源」掣，撳開彈窗睇獲取途徑，唔再佔版面裁底；" +
      "隊伍改三人隊（你加兩位出戰隊友，其餘自動轉後備唔刪，去隊伍頁換人），八個陣法全部三人版、" +
      "加成同隊友攻血加強補償，合擊技一位隊友企啱陣位就放得。");
  }, 1600);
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
function mxSrcButton(title, html) {
  if (!html) return "";
  var id = "s" + (++mxSrcSeq);
  mxSrcRegistry[id] = { title: title || "來源", html: html };
  var keys = Object.keys(mxSrcRegistry);
  if (keys.length > 240) keys.slice(0, keys.length - 240).forEach(function (k) {
    delete mxSrcRegistry[k];
  });
  return '<button class="mxSrcBtn" type="button" data-mxsrc="' + id + '">' + mxIcon("eye") +
    '<span class="mxSrcName">來源 · ' + escapeHtml(title || "獲取途徑") + "</span>" +
    '<span class="mxSrcHint">撳開睇 ›</span></button>';
}
function mxGuideBlock(title, rows, note, compact) {
  return mxSrcButton(title, mxGuideBlockHtml(title, rows, note, compact));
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
          { kind: "tab", tab: "party" }));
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
        { kind: "tab", tab: "party" }));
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
  if (st.layer > 0) return st.layer >= 5 ? "已滿 5 層" : "已學 " + st.layer + " 層，放招練熟練升層";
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
    st.layer > 0 ? "而家 " + st.layer + " 層，放招儲熟練升層（滿 5 層）；" + wtName + "。"
      : "考過 1 層之後放招儲熟練升層，滿 5 層；" + wtName + "。技能點嚟自主線、懸賞同打怪，用嚟升被動。",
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
function mxGuideSkillBlock(def, compact) {
  return mxGuideBlock("點學 · 《" + def.name + "》", mxGuideSkillRows(def),
    mxGuideSkillNext(def) + "。", compact);
}

// ---- 任務：接任務指導 ----
function mxGuideQuestRows() {
  var rows = [], t = questText(), mark = questMarkPos();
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
      { kind: "tab", tab: "party" }),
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
    travelTo(z, sp.x, sp.y, "馬車到達" + mxGuideZoneName(z) + "（車費 " + cost + " 文）");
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
    if (!char || dead || zone === "arena") return;
    updateSettings({ autoNav: true });
    showToast("自動導航開：行去任務目標，推搖桿即取消", 3200);
    hudCache = ""; renderHud(); renderTracker();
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
    updateSettings({ autoNav: true });
    showToast("自動導航開：行去任務目標，推搖桿即取消", 3200);
    hudCache = ""; renderHud(); renderTracker();
  }
}, true);
// 導航目標接落 questMarkPos：autoTick／追蹤距離自動跟住行；到達即停，唔會衝去任務點
var mxGuideOrigQuestMark = questMarkPos;
questMarkPos = function () {
  if (mxGuideNavTarget && char && zone !== "arena") return mxGuideNavTarget;
  return mxGuideOrigQuestMark();
};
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
// ---- 招式卡：未學顯示下一步 ----
var mxGuideOrigSkillCard = mxSkillCard;
mxSkillCard = function (def) {
  var html = mxGuideOrigSkillCard(def);
  if (!char || !def) return html;
  var st = skillState(def.id);
  if (st.layer > 0) return html;
  var line = '<div class="mxGuideLine">' + mxIcon("eye") + "<span>" +
    escapeHtml(mxGuideSkillNext(def)) + "</span></div>";
  return html.replace(/<\/div>$/, line + "</div>");
};
// ---- 招式頁：揀中招完整點學；被動／真招輕功神技指導 ----
var mxGuideOrigSkillsHtml = mxSkillsHtml;
mxSkillsHtml = function () {
  var html = mxGuideOrigSkillsHtml();
  if (!char) return html;
  if (mxSkillCat === "passive") {
    return html + mxGuideBlock("點學 · 被動", [
      mxGuideRow("exp", "#d9822b", "技能點升階",
        "被動唔使買書、唔使考演武，撳升階即時生效。技能點嚟自主線、懸賞、打怪、試煉塔同江湖 BOSS。",
        { kind: "tab", tab: "quest", sub: "bounty" })
    ], "", true);
  }
  if (mxSkillCat === "true") {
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
    return html + mxGuideBlock("點學 · 真招／輕功／神技", rows, "", true);
  }
  var grp = mxSkillCat === "internal" ? "internal" : mxSkillGrp;
  var groupSkills = SKILL_DEFS.filter(function (d) { return d.weapon === grp; });
  var sel = skillDef(mxSkillSel);
  if (!sel || sel.weapon !== grp) sel = groupSkills[0] || null;
  return sel ? html + mxGuideSkillBlock(sel, false) : html;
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
        GEAR_DEFS[id].color + '">' + mxIcon(mxGearIconName(GEAR_DEFS[id])) +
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
  var mark = questMarkPos();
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
  comboCharge: function () { return mx16ComboCharge; }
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
function mx18StoryDialogue(id) {
  var def = companionDef(id), story = MX18_STORIES[id];
  if (!def || !story) return;
  var s = mx18StoryState(id), favor = mx16Comp(id).favor;
  var backOpt = { label: "返隊伍頁", ghost: true, fn: function () {
    closeDialogue(); mxPartyTab = "mates"; setPanel(true, "party"); renderPanel();
  } };
  if (s.stage >= 3) {
    openDialogue(def.name + " · 故事《" + story.title + "》",
      "故事已經講完。 " + def.name + "望住你：「有你呢個知己，江湖再大都唔孤單。」江湖羈絆被動生效中（每完成一位故事，攻擊同生命 +0.3%）。",
      [backOpt, { label: "告辭", fn: closeDialogue }]);
    return;
  }
  var ch = story.chapters[s.stage];
  if (s.active) {
    if (mx18StoryTaskDone(id)) {
      openDialogue(def.name + " · " + ch.name, ch.outro, [
        { label: "完成呢一章 · 領獎勵", fn: function () {
          var t = ch.task;
          if (t.type === "collect") addMat(t.mat, -t.n);
          s.stage++; s.active = false; s.taskDone = false;
          var c = mx16Comp(id);
          c.favor = Math.min(100, c.favor + 3);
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
          openDialogue(def.name, (giftTxt ? giftTxt + "\n\n" : "") +
            (s.stage >= 3
              ? "《" + story.title + "》全篇完。江湖羈絆被動再加一層（攻擊同生命 +0.3%），稱號去角色頁「江湖志」裝備。"
              : "下一章要好感 " + MX18_STORY_FAVOR[s.stage] + " 先解鎖（你而家同" + def.name +
                "好感 " + c.favor + "）。贈禮、合擊、並肩打怪都會加好感。"),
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
      "加好感方法：隊伍頁贈禮（每日 3 次）、放合擊技、帶佢出戰打怪。好感夠咗，返嚟撳「故事」就聽到新一章。",
      [backOpt, { label: "知道啦", fn: closeDialogue }]);
    return;
  }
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
      if (def.giver === name && def.zone === zone && !mx18SideState(def.id) &&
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
var mx18OrigQuestMark = questMarkPos;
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
    drawCharacter(ctx, e.x, e.y, e.facing, e.phase, e.moving, false,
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
      mxGuideBtn({ kind: "nav", zone: def.zone, x: giverPos.x, y: giverPos.y, name: def.giver, label: "前往接任務" }) +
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
  var doneN = Object.keys(m.sideDone).length;
  var html = mx18QuestTabsHtml("side");
  html += '<div class="mx16Strip"><span class="k">支線</span><span>完成 ' + doneN + "/" +
    MX18_SIDE.length + " 條 · 進行中 " + mx18ActiveSides().length +
    " 條。未接支線嘅 NPC 頭上有「支」標記，撳「前往」自動行去佢附近（跨圖先搭馬車）。</span></div>";
  html += '<div class="mxBountyGrid" style="margin-top:calc(var(--u)*7px)">' +
    MX18_SIDE.map(mx18SideCardHtml).join("") + "</div>";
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
    mxGuideRow("bolt", "#b03a24", "合擊同並肩作戰", "放合擊技出戰隊友好感 +1；帶佢出戰打怪，每 15 隻好感 +1。隊伍最多 3 人（你 + 2 位出戰），後備都可以贈禮升好感。", null),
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
  var rows = char.m6.party.map(function (member) {
    var def = companionDef(member.id), story = MX18_STORIES[member.id];
    if (!def || !story) return "";
    var s = mx18StoryState(member.id), favor = mx16Comp(member.id).favor;
    var label = s.stage >= 3 ? "故事完成《" + story.title + "》"
      : s.active ? (mx18StoryTaskDone(member.id) ? "故事可交 · " + story.chapters[s.stage].name
          : "故事進行中 · " + mx18StoryTaskProg(member.id))
      : favor >= MX18_STORY_FAVOR[s.stage] ? "故事新章可接 · " + story.chapters[s.stage].name
      : "故事《" + story.title + "》" + s.stage + "/3（好感 " + favor + "/" + MX18_STORY_FAVOR[s.stage] + " 解鎖）";
    return '<button type="button" class="mxChip" data-mx18story="' + member.id + '">' +
      escapeHtml(def.name + " · " + label) + "</button>";
  }).join("");
  return html + '<div class="mx16Card" style="margin-top:calc(var(--u)*7px)">' +
    '<div class="t">江湖人故事</div><div class="d">好感 5／25／50 解鎖三章背景故事同個人任務，' +
    "完成俾技能點、材料、禮物同稱號，仲有江湖羈絆被動。撳下面聽故事／交差。</div>" +
    '<div class="mx16TitleRow">' + rows + "</div></div>";
};
// ---- 江湖志：人物誌 ----
function mx18PeopleHtml() {
  var html = '<div style="margin-top:calc(var(--u)*10px);font-weight:900;color:#8a5a10">人物誌 · 江湖人</div>' +
    '<div class="mx16Strip"><span class="k">江湖羈絆</span><span>故事全篇 ' + mx18StoryDoneCount() +
    "/11 位 · 攻擊同生命 +" + (mx18StoryDoneCount() * 0.3).toFixed(1) +
    "%。好感 5／25／50 解鎖故事三章，隊伍頁撳「故事」聽同交差。</span></div>" +
    '<div class="mx16Grid" style="margin-top:calc(var(--u)*5px)">';
  COMPANION_DEFS.forEach(function (def) {
    var story = MX18_STORIES[def.id], s = mx18StoryState(def.id);
    var recruited = m6().party.some(function (mem) { return mem.id === def.id; });
    var favor = mx16Comp(def.id).favor;
    var dots = [0, 1, 2].map(function (i) { return i < s.stage ? "●" : "○"; }).join("");
    html += '<div class="mx16Card' + (s.stage >= 3 ? " done" : "") + '"><div class="t">' +
      (recruited ? escapeHtml(def.name) + "《" + escapeHtml(story.title) + "》" : "？？？（未招募）") +
      '</div><div class="d">' +
      (recruited
        ? escapeHtml(def.desc) + " · " + WEAPON_TYPES[def.weapon].name + "<br>好感 " + favor +
          "/100 · 故事 " + dots + " " + s.stage + "/3" +
          (s.stage >= 3 ? " · 全篇完成"
            : s.active ? " · " + story.chapters[s.stage].name + "進行中（" + mx18StoryTaskProg(def.id) + "）"
            : favor >= MX18_STORY_FAVOR[s.stage] ? " · " + story.chapters[s.stage].name + "可接（隊伍頁撳故事）"
            : " · 下一章要好感 " + MX18_STORY_FAVOR[s.stage])
        : "Lv." + def.lvReq + " + " + def.cost + " 文招募（鄭州招賢館／開封招募使）。" +
          escapeHtml(def.desc) + "，招募之後先知佢嘅故事。") +
      "</div>" +
      (recruited ? '<div class="mxBar" style="margin-top:calc(var(--u)*4px)"><i style="width:' +
        favor + '%"></i></div>' : "") + "</div>";
  });
  html += "</div>";
  var heroFavor = (char.mx15 && char.mx15.heroFavor) || {};
  var heroNames = Object.keys(heroFavor).filter(function (n) { return heroFavor[n] > 0; });
  if (heroNames.length) {
    html += '<div style="margin-top:calc(var(--u)*9px);font-weight:900;color:#8a5a10">野外江湖人好感</div>' +
      '<div class="mx16Strip"><span>' + heroNames.map(function (n) {
        return escapeHtml(n) + " 好感 " + heroFavor[n];
      }).join(" · ") + "。贈禮／切磋／請教都會加好感，好感高有回禮。</span></div>";
  }
  var doneN = Object.keys(mx18().sideDone).length;
  html += '<div class="mx16Strip"><span class="k">支線記錄</span><span>完成 ' + doneN + "/" +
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

applySettings();
renderTitle();
renderChat();
if (char) renderAll();
finishMxBoot();
layout();
requestAnimationFrame(frame);
