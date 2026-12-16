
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
function talkYanwu() {
  var q = char.quest;
  if (q.stage === 4) {
    openDialogue("演武使秦教頭",
      "學識旋風斬啦？好。記住江湖規矩：第一本書可以即買即用，但之後嘅招，食書只係 0 層，要入演武場考試先學得成。去沈掌櫃買《怒劈華山》（1000 文），食咗再嚟搵我登記。",
      [{ label: "完成主線", fn: function () {
          char.silver += 100;
          char.potions += 2;
          gainExp(60);
          setStage(5);
          sfx("quest");
          pushChat("[任務] 第一條主線完成！");
          renderHud();
          openDialogue("演武使秦教頭", "呢 100 文同兩支金瘡藥攞去傍身。儲夠 1000 文就去買書，唔夠就接懸賞、打大呆呆同野狼。",
            [{ label: "多謝教頭", fn: closeDialogue }]);
        } }]);
    return;
  }
  if (q.stage < 4) {
    openDialogue("演武使秦教頭", "想考演武？先跟里正做完主線，買本《旋風斬》學識先。冇招式入場都係白打。",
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
  if (char.learnedWhirl) { openShop("你已經學識旋風斬啦。"); return; }
  if (char.silver < MANUAL_PRICE) {
    sfx("hurt");
    openShop("銀兩唔夠，秘籍要 " + MANUAL_PRICE + " 文，你得 " + char.silver + " 文。唔使急：跟主線打 5 隻小呆呆向里正交任務有 300 文，夠買呢本書；之後打怪同懸賞都有銀兩。");
    return;
  }
  char.silver -= MANUAL_PRICE;
  var wst = skillState("whirl");
  wst.manual = true; wst.layer = 1; wst.exp = 0;
  syncLegacySkills(char);
  if (char.quest.stage === 3) setStage(4);
  sfx("level");
  pushChat("[系統] 學識《旋風斬》1 層！出城撳技能格一就放得出。");
  showToast("學識旋風斬 1 層！", 3200);
  persist(); renderHud(); renderSkills();
  openShop("好眼光！《旋風斬》即刻學識，出城撳右邊「旋」掣就放得出。");
}
function buyFuryManual() {
  if (char.furyManual) { openShop("你已經食咗《怒劈華山》，去考演武啦。"); return; }
  if (char.silver < FURY_PRICE) {
    sfx("hurt");
    openShop("銀兩唔夠，《怒劈華山》要 " + FURY_PRICE + " 文，你得 " + char.silver +
      " 文。接懸賞、打大呆呆同野狼儲吓先。");
    return;
  }
  char.silver -= FURY_PRICE;
  var fst = skillState("fury");
  fst.manual = true; fst.layer = 0; fst.exp = 0;
  syncLegacySkills(char);
  sfx("level");
  pushChat("[系統] 食咗《怒劈華山》秘籍，而家 0 層：記得口訣，但放唔出。要去秦教頭考演武。");
  showToast("《怒劈華山》0 層 · 去考演武", 3600);
  persist(); renderHud(); renderSkills(); renderTracker();
  openShop("書你食咗啦，不過講明：0 層放唔出，撳「怒」掣都只會提你去考試。去振威武館搵秦教頭登記演武。");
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
els.chatBtn.addEventListener("click", function () {
  chatOpen = !chatOpen;
  document.body.classList.toggle("chat-open", chatOpen);
  els.chatBox.classList.toggle("hidden", !chatOpen);
  els.chatBtn.setAttribute("aria-expanded", String(chatOpen));
  els.chatBtn.setAttribute("aria-label", chatOpen ? "收起聊天" : "展開聊天");
  renderChat();
});

// ---------- 演武場 ----------
function startExam(challenge) {
  if (!char || dead || zone === "arena") return;
  if (!challenge) { startExamForSkill("fury"); return; }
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
var sid = examState.skillId || "fury";
      var sdef = skillDef(sid);
      var st = skillState(sid);
      st.layer = Math.max(1, st.layer);
      syncLegacySkills(char);
      char.exam.passed = true;
      if (!char.exam.best || elapsed < char.exam.best) char.exam.best = Math.round(elapsed);
      if (sid === "fury" && char.quest.stage === 5) char.quest.stage = 6;
      title = "演武通過";
      text = "四波全清，用時 " + formatTime(elapsed) + "。《" + sdef.name + "》正式學成，升為 1 層。" +
        sdef.desc.replace(/要考演武。?$/, "") +
        (sid === "fury" ? " 返去向里正周伯報喜啦。" : " 換啱武器，技能頁就放得出。");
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
  atkAngle = faceToward(target.x, target.y);
  atkAnim = 0.24;
  atkCd = Math.max(0.3, (0.56 - char.stats.agi * 0.004) * wdef.cd);
  var mult = [1, 1.12, 1.55][combo];
  effects.push({ kind: "slash", x: player.x, y: player.y - 34, angle: atkAngle, combo: combo, life: 0, max: 0.22 });
  sfx("swing");
  gainWeaponProf(wt, 1);
  var raw = d.atk * mult * (0.92 + Math.random() * 0.16);
  var opts = { element: activeElement() };
  if (wdef.proj) {
    spawnProjectile(player.x, player.y - 36, target, raw,
      { element: opts.element, color: wt === "bow" ? "#e8d8a8" : "#b8c8d8" });
    if (combo === 2) {
      // 第三下雙發／穿透：多一支打附近第二隻
      var others = monsters.filter(function (o) {
        return o !== target && canAutoSelect(o) && Math.hypot(o.x - target.x, o.y - target.y) < 220;
      });
      spawnProjectile(player.x, player.y - 36, others[0] || target, raw * 0.6,
        { element: opts.element, color: "#f2d16b", delay: 0.1 });
    }
  } else {
    damageMonster(target, raw, combo === 2 && (wt === "blade" || wt === "spear"),
      { element: opts.element, knock: combo === 2 && wt === "fist" ? 70 : 0 });
    if (combo === 2 && wt === "sword" && !target.dead) {
      damageMonster(target, raw * 0.55, false, opts);
    }
  }
  combo = (combo + 1) % 3;
  comboTimer = 1.7;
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
var lifestealRate = (char.m7 && char.m7.faction === "jimo")? 0.04: 0;
  var dNow = derived(char);
  var crit = Math.random() < 0.06 + profLv(char, currentWeaponType(char)) * 0.002 + (dNow.crit || 0);
  var elemBonus = opts.element ? 1 + (dNow.elemBonus || 0) : 1;
  var dmg = Math.max(1, Math.round(raw * elMult * elemBonus * (crit ? 1.55 : 1)));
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
  m.aggro = true;
  addFloater(m.x, m.y - (m.big || m.type === "wolf" ? 108 : 82),
    (crit ? "會心！ " : "") + dmg + (elMult > 1 ? " 相剋" : elMult < 1 ? " 被剋" : ""),
    crit ? "#ffd94a" : elMult > 1 ? "#ff9a3d" : elMult < 1 ? "#9ab8d8" : "#ffffff",
    crit ? 29 : elMult !== 1 ? 23 : 21);
  sfx("hit");
  if (opts.dot && !m.dots.some(function (dd) { return dd.kind === opts.dot; })) {
    m.dots.push({ kind: opts.dot, t: 4, tick: 0, dps: Math.max(4, dmg * 0.16) });
  }
  if (opts.slow) m.slow = Math.max(m.slow || 0, opts.slow);
  var dx = m.x - player.x, dy = m.y - player.y, len = Math.hypot(dx, dy) || 1;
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
}
function gainSkillLayerExp(kind) {
  if (!char) return;
  var def = skillDef(kind);
  if (!def) return;
  var st = skillState(kind);
  if (st.layer <= 0 || st.layer >= 5) return;
  st.exp++;
  if (st.exp >= LAYER_EXP_NEED[st.layer]) {
    st.exp = 0;
    st.layer++;
    sfx("level");
    showToast(def.name + " 升到 " + st.layer + " 層！傷害提升", 3400);
    pushChat("[招式] 《" + def.name + "》熟練提升，升到 " + st.layer + " 層。");
    effects.push({ kind: "level", x: player.x, y: player.y, life: 0, max: 0.9 });
  }
  syncLegacySkills(char);
  renderSkills();
}
function maybeDropGear(m) {
  if (char.gear.length >= 30) return null;
  var roll = Math.random();
  var table = {
    wolf: [[0.07, "steel_sword"], [0.13, "chain"], [0.19, "wind_shoes"], [0.23, "head_douli"]],
    big: [[0.05, "iron_sword"], [0.10, "leather"], [0.14, "cloth_shoes"], [0.18, "head_cloth"], [0.21, "trinket_wood"]],
    small: [[0.03, "cloth_shoes"], [0.06, "leather"]],
    scorpion: [[0.06, "spear_iron"], [0.11, "leather"], [0.15, "trinket_wood"]],
    bandit: [[0.06, "sword_iron"], [0.11, "dart_basic"], [0.15, "cloth_shoes"], [0.19, "head_cloth"]],
    dunefox: [[0.06, "bow_horn"], [0.11, "armor_sand"], [0.15, "trinket_bell"]],
    egret: [[0.05, "dart_steel"], [0.10, "wind_shoes"], [0.14, "head_douli"]],
    reed: [[0.07, "armor_sand"], [0.12, "bow_horn"], [0.16, "trinket_bell"]],
    nightbat: [[0.06, "dart_steel"], [0.11, "chain"], [0.15, "head_snow"]],
    moonwolf: [[0.07, "sword_steel"], [0.13, "armor_sand"], [0.17, "trinket_jade"]],
    snowape: [[0.07, "fist_iron"], [0.13, "armor_snow"], [0.17, "head_snow"]],
    crow: [[0.06, "bow_horn"], [0.11, "wind_shoes"], [0.15, "trinket_jade"]],
    puppet: [[0.07, "spear_steel"], [0.13, "armor_snow"], [0.17, "head_snow"]],
    turtle: [[0.07, "armor_silk"], [0.12, "shoes_cloud"], [0.16, "trinket_sachet"]],
    flower: [[0.07, "sword_jade"], [0.12, "armor_silk"], [0.16, "head_jadezan"]],
    guard: [[0.07, "spear_dragon"], [0.12, "blade_gold"], [0.16, "trinket_sachet"]],
    tiger: [[0.65, "blade_gold"], [1, "trinket_sachet"]],
    jianghu: [[0.35, "dart_soul"], [0.6, "shoes_cloud"], [0.75, "head_jadezan"]],
    riverbandit: [[0.06, "blade_river"], [0.11, "armor_river"], [0.15, "head_river"]],
    carp: [[0.06, "bow_river"], [0.11, "shoes_river"], [0.15, "trinket_river"]],
    ghost: [[0.6, "armor_river"], [1, "trinket_river"]],
    qinshibing: [[0.06, "spear_qin"], [0.11, "armor_qin"], [0.15, "head_qin"]],
    qinbat: [[0.06, "dart_qin"], [0.11, "shoes_qin"], [0.15, "trinket_qin"]],
    qincaster: [[0.06, "sword_qin"], [0.11, "armor_qin"], [0.15, "trinket_qin"]],
    xingtian: [[0.6, "armor_qin"], [1, "head_qin"]],
    longmenape: [[0.06, "fist_longmen"], [0.11, "armor_longmen"], [0.15, "head_longmen"]],
    longmenbandit: [[0.06, "blade_longmen"], [0.11, "shoes_longmen"], [0.15, "trinket_longmen"]],
    waterdragon: [[0.07, "bow_longmen"], [0.12, "armor_longmen"], [0.16, "trinket_longmen"]],
    dwarf: [[0.6, "sword_longmen"], [1, "head_longmen"]],
    hero: [[0.08, "trinket_river"], [0.16, "shoes_river"], [0.22, "head_river"]]
  }[m.type] || [];
  var defId = null;
  for (var i = 0; i < table.length; i++) {
    if (roll < table[i][0]) { defId = table[i][1]; break; }
  }
  if (!defId || !GEAR_DEFS[defId]) return null;
  if (char.gear.some(function (g) { return g.def === defId; }) && !m.boss) return null;
  // 掉落品質浮動：多數跟底品質，偶然升一至兩級（紫封頂）；頭目保底升一級
  var qRoll = Math.random();
  var qUp = qRoll < 0.08 ? 2 : qRoll < 0.3 ? 1 : 0;
  if (m.boss) qUp = Math.max(1, qUp);
  var g = makeGear(defId, gearBaseQuality(GEAR_DEFS[defId]) + qUp);
  char.gear.push(g);
  var out = Object.assign({}, GEAR_DEFS[defId]);
  out.name = (gearQuality(g) > gearBaseQuality(GEAR_DEFS[defId])
    ? QUALITY_DEFS[gearQuality(g)].name + "裝・" : "") + GEAR_DEFS[defId].name;
  return out;
}
function killMonster(m) {
  m.hp = 0; m.dead = true; m.aggro = false; m.stun = 0;
  for (var i = 0; i < (settings.quality === "saver" ? 6 : 14); i++) {
    particles.push({ x: m.x, y: m.y - 34, vx: (Math.random() - 0.5) * 190, vy: -60 - Math.random() * 130,
      life: 0, max: 0.7, kind: "burst",
      color: m.color === "black" ? "#f2d16b" : m.type === "wolf" ? "#d8cbb8" : m.big ? "#c9b3e8" : "#a8d88a" });
  }
  if (m.duelist && duelState) {
    m.hp = 0;
    finishDuelRound(true);
    return;
  }
  if (zone === "arena" && examState) {
    var d = derived(char);
    var ratio = m.restore || 0.4;
    char.hp = Math.min(d.maxHp, char.hp + d.maxHp * ratio);
    char.shield = Math.min(d.maxSh, char.shield + d.maxSh * ratio);
    char.mp = Math.min(d.maxMp, char.mp + d.maxMp * ratio);
    addFloater(player.x, player.y - 104, ratio >= 1 ? "回滿三條" : "回復四成", "#8fe388", 22);
    pushChat("[演武] 打倒" + m.name + "，生命、護體、內力回復" + (ratio >= 1 ? "全滿" : "四成") + "。");
    sfx(ratio >= 1 ? "level" : "quest");
    if (target === m) {
      clearTarget();
      var nextArena = autoAtk ? pickAutoTarget(650, 420) : null;
      if (nextArena) lockTarget(nextArena); else autoAtk = false;
    }
    renderHud(); renderTracker();
    persist();
    setTimeout(checkExamWave, 350);
    return;
  }
  m.respawn = m.hero ? 240 : m.boss ? 180 : m.type === "jianghu" ? 9999 : m.type === "wolf" ? 22 : m.big ? 16 : 9;
  char.killQi = Math.min(999, (char.killQi || 0) + (m.boss ? 20 : m.big ? 3 : 1));
  if (m.type === "jianghu") {
    char.infamy = Math.min(999, (char.infamy || 0) + 25);
    pushChat("[江湖] 擊退蒙面江湖人，惡名 +25（而家 " + Math.floor(char.infamy) + "）。返安全區慢慢退。");
  }
  var silver = m.silverMin + Math.floor(Math.random() * (m.silverMax - m.silverMin + 1));
  // 平衡：Lv.25+ 銀兩 ×0.8、Lv.40+ ×0.65；技能點 Lv.25+ ×0.55、Lv.40+ ×0.35（頭目保底多啲）
  if ((m.lv || 0) >= 40) silver = Math.round(silver * (m.boss ? 0.75 : 0.65));
  else if ((m.lv || 0) >= 25) silver = Math.round(silver * 0.8);
  char.silver += silver;
  var skillGain = m.skillPts || (m.big ? 3 : 1);
  if ((m.lv || 0) >= 40) skillGain = Math.max(1, Math.round(skillGain * (m.boss ? 0.5 : 0.35)));
  else if ((m.lv || 0) >= 25) skillGain = Math.max(1, Math.round(skillGain * 0.55));
  if (Math.abs(m.lv - char.level) <= 9) char.skillPoints += skillGain;
  else skillGain = 0;
  var gotPotion = Math.random() < (m.type === "wolf" ? 0.2 : 0.15);
  var gotMpPotion = Math.random() < 0.1;
  if (gotPotion) char.potions++;
  if (gotMpPotion) char.potionsMp++;
  var dropped = maybeDropGear(m);
  var droppedMats = maybeDropMats(m);
  addFloater(m.x, m.y - 96, "+" + silver + " 文", "#f2d16b", 19);
  if (dropped) addFloater(m.x, m.y - 122, "跌咗" + dropped.name, "#8fe388", 20);
  if (droppedMats.length) addFloater(m.x, m.y - 146, droppedMats.join(" "), "#7ac7f2", 18);
  pushChat("[戰鬥] 打倒" + m.name + "，得到 " + silver + " 文、經驗 " + m.exp +
    (skillGain ? "、技能點 " + skillGain : "") +
    (gotPotion ? "、金瘡藥 ×1" : "") + (gotMpPotion ? "、回氣丹 ×1" : "") +
    (dropped ? "、" + dropped.name : "") +
    (droppedMats.length ? "、" + droppedMats.join("、") : "") + "。");
  sfx("coin");
  if (char.quest.stage === 1 && m.type === "small") {
    char.quest.kills++;
    if (char.quest.kills >= 5) {
      setStage(2);
      sfx("quest");
      showToast("小呆呆打夠 5 隻，返城向里正交任務", 3400);
    } else renderTracker();
  }
  if (char.quest.stage === 13 && (m.type === "scorpion" || m.type === "bandit")) {
    char.quest.kills++;
    if (char.quest.kills >= 3) {
      setStage(14); char.quest.kills = 0;
      sfx("quest");
      showToast("新武器上手！去鳴沙山月牙泉搵阿月學內功", 3800);
    } else renderTracker();
  }
  if (char.quest.stage === 16 && (m.type === "snowape" || m.type === "puppet" || m.type === "crow")) {
    char.quest.kills++;
    if (char.quest.kills >= 3) {
      setStage(17); char.quest.kills = 0;
      sfx("quest");
      showToast("塔爾寺過關！去華清池打華清黃虎", 3800);
    } else renderTracker();
  }
  if (m.type === "tiger" && char.quest.stage === 17) {
    char.pkUnlocked = true;
    setStage(18);
    sfx("quest");
    showToast("黃虎倒下！但有人埋伏……", 4200);
    pushChat("[任務] 第三章：蒙面江湖人埋伏！開紅（選單 → 角色）擊退佢哋。");
    setTimeout(spawnAmbush, 900);
  }
  if (m.type === "jianghu" && char.quest.stage === 18) {
    setStage(19);
    sfx("quest");
    showToast("擊退蒙面人！返蘭州向里正報喜", 4200);
  }
  if (char.quest.stage === 8 && m.type === "big") {
    char.quest.kills++;
    if (char.quest.kills >= 3) {
      setStage(9);
      sfx("quest");
      showToast("大呆呆打夠 3 隻，返城向里正交任務", 3400);
      } else renderTracker();
  }
  var bounty = bountyDef(char.bounty.activeId);
  if (bounty && bounty.type === m.type && char.bounty.progress < bounty.need) {
    char.bounty.progress++;
    if (char.bounty.progress >= bounty.need) {
      sfx("quest");
      showToast("懸賞「" + bounty.name + "」完成，返懸賞榜交榜", 3400);
      pushChat("[懸賞] 「" + bounty.name + "」已打夠，返安全區懸賞榜交榜。");
    }
    renderTracker();
  }
   m6OnKill(m);
m7OnKill(m);
gainExp(m.exp);
  if (target === m) {
    clearTarget();
    var next = autoAtk ? pickAutoTarget(650, 420) : null;
    if (next) lockTarget(next); else autoAtk = false;
  }
  persist(); renderHud(); renderSkills();
}
function pressWhirl() { castSkill("whirl"); }
function pressFury() { castSkill("fury"); }
function pressSkill(slot) {
  var item = skillSlotsForPage(skillPage)[slot - 1];
  if (item === "potion") usePotion();
  else if (item === "mpPotion") useMpPotion();
  else if (item === "craft") openCraft();
  else if (item === "luck") washLuck();
  else if (item) castSkill(item.id);
  else showToast("呢格未開放");
}
function toggleSit() {
  if (!char || dead || panelOpen || dlgOpen || screen !== "game") return;
  if (examState && examState.finished) return;
  sitting = !sitting;
  if (sitting) {
    autoAtk = false;
    sfx("sit");
    showToast(zone === "arena" ? "打坐回復中……考試計時唔會停，被打會中斷" :
      "打坐回復中……推搖桿、攻擊或被打會中斷", 2600);
  } else {
    showToast("收功");
  }
  renderSkills();
}
function usePotion() {
  if (!char || dead) return;
  if (zone === "arena") {
    showToast("演武場唔准食藥。打黑呆呆回滿，其他色回四成，或者打坐回氣。", 3200);
    if (settings.vibration && navigator.vibrate) navigator.vibrate(24);
    return;
  }
  var d = derived(char);
  if (char.potions <= 0) { showToast("冇金瘡藥啦，去安全區商店買（30 文）"); return; }
  if (potionCd > 0) return;
  if (char.hp >= d.maxHp) { showToast("生命已滿，唔使食藥"); return; }
  char.potions--;
  potionCd = 1;
  var healed = Math.min(POTION_HEAL, d.maxHp - char.hp);
  char.hp += healed;
  addFloater(player.x, player.y - 96, "+" + Math.round(healed), "#8fe388", 22);
  sfx("quest");
  persist(); renderHud(); renderSkills();
}
function useMpPotion() {
  if (!char || dead) return;
  if (zone === "arena") {
    showToast("演武場唔准食藥。打黑呆呆回滿，其他色回四成，或者打坐回氣。", 3200);
    if (settings.vibration && navigator.vibrate) navigator.vibrate(24);
    return;
  }
  var d = derived(char);
  if (char.potionsMp <= 0) { showToast("冇回氣丹啦，去安全區商店買（45 文）"); return; }
  if (potionCd > 0) return;
  if (char.mp >= d.maxMp) { showToast("內力已滿，唔使食回氣丹"); return; }
  char.potionsMp--;
  potionCd = 1;
  var restored = Math.min(MP_POTION_RESTORE, d.maxMp - char.mp);
  char.mp += restored;
  addFloater(player.x, player.y - 96, "內力 +" + Math.round(restored), "#7ac7f2", 21);
  sfx("quest");
  persist(); renderHud(); renderSkills();
}
function damagePlayer(raw) {
  if (dead || !char) return;
  var d = derived(char);
  // 閃避：敏捷＋移速加成，上限 18%（演武／比武／試煉塔唔閃，靠操作）
  if (zone !== "arena" && !duelState) {
    var dodgeP = Math.min(0.18, 0.02 + char.stats.agi * 0.0006 + Math.max(0, d.speed - 1) * 0.06);
    if (Math.random() < dodgeP) {
      addFloater(player.x, player.y - 104, "閃避", "#b8e6a8", 21);
      sfx("swing");
      return;
    }
  }
  var dmg = Math.max(1, raw - d.def * 0.6);
  var toShield = 0, toHp = dmg;
  if (char.shield > 0) {
    toShield = Math.min(char.shield, dmg * 0.7);
    toHp = dmg - toShield;
    if (toShield < dmg * 0.7) toHp = dmg - toShield;
  }
  char.shield = Math.max(0, char.shield - toShield);
  char.hp -= toHp;
  noDamageT = 0;
  hurtFlash = 0.4;
  if (sitting) { sitting = false; renderSkills(); showToast("被打斷打坐！"); }
  addFloater(player.x, player.y - 100, "-" + Math.round(dmg), "#ff8a7a", 21);
  sfx("hurt");
  if (settings.vibration && navigator.vibrate) navigator.vibrate(30);
  renderHud();
  if (char.hp <= 0) {
    char.hp = 0;
    autoAtk = false;
    clearTarget();
    sfx("die");
    if (m6DuelPlayerDown()) return;
if (m7TowerPlayerDown()) return;
    if (zone === "arena" && examState && !examState.finished) {
      finishExam(false, "death");
      return;
    }
    dead = true;
    var loss = Math.min(Math.floor(char.exp), Math.floor(expNeed(char.level) * 0.05));
    char.exp -= loss;
    char.deathLoss = loss;
    deathInfo = { zone: zone, loss: loss };
    var dropText = m6DeathDrop();
    var dtEl = $("deathText");
    if (dtEl) dtEl.textContent = "眼前一黑……路人將你抬返" +
      (MAP_DEFS[zone] && MAP_DEFS[zone].field ? MAP_DEFS[zone].name + "安全區" : "蘭州城") +
      "。死亡扣本級所需經驗 5%，今次損失 " + loss + "（唔跌級）。" + dropText;
    pushChat("[系統] 你倒下咗……死亡扣本級所需經驗 5%，損失 " + loss + "，唔跌級。" + dropText);
    persist();
    layout();
  }
}
function gainExp(n) {
if (!char || char.level >= 60) return;
char.exp += n;
var leveled = false;
while (char.level < 60 && char.exp >= expNeed(char.level)) {
    char.exp -= expNeed(char.level);
    char.level++;
    char.points += 6;
    leveled = true;
  }
  if (leveled) {
    var d = derived(char);
    char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
    effects.push({ kind: "level", x: player.x, y: player.y, life: 0, max: 1.1 });
    for (var i = 0; i < 22; i++) {
      particles.push({ x: player.x + (Math.random() - 0.5) * 60, y: player.y - Math.random() * 30,
        vx: (Math.random() - 0.5) * 40, vy: -90 - Math.random() * 90,
        life: 0, max: 1, kind: "burst", color: "#f2d16b" });
    }
    sfx("level");
    showToast("升級！Lv." + char.level + "，有 6 點自由點數，撳選單加點", 3800);
    pushChat("[系統] 升級到 Lv." + char.level + "，得到 6 點自由點數（選單 → 角色）。");
if (char.level === 40 && m7().ch6 === 8 &&!m7().faction)
pushChat("[任務] Lv.40 到啦！去開封化境台搵天機子，揀化境或極魔。不可逆，諗清楚先。");
if (char.level === 30)
pushChat("[系統] Lv.30：做完少林一節可以考真招；幫會亦開放創立（隊伍面板）。");
    if (panelOpen) renderPanel();
  }
  renderHud();
  persist();
}
$("reviveBtn").addEventListener("click", function () {
  if (!char) return;
  var d = derived(char);
  char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
  var rz = deathInfo && MAP_DEFS[deathInfo.zone] && MAP_DEFS[deathInfo.zone].field ? deathInfo.zone : "city";
  deathInfo = null;
  dead = false; sitting = false; autoAtk = false;
  examState = null;
  var rsp = MAP_DEFS[rz].spawn || SPAWN;
  travelTo(rz, rsp.x, rsp.y, "休養好再出發");
  monsters.forEach(function (m) { m.aggro = false; });
});

// ---------- cluster / keyboard / tap-to-lock ----------
$("atkBtn").addEventListener("pointerdown", function (e) { e.preventDefault(); pressAttack(); });
Array.prototype.forEach.call(document.querySelectorAll(".skBtn"), function (btn) {
  btn.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    pressSkill(Number(btn.getAttribute("data-slot")));
  });
});
$("sitBtn").addEventListener("pointerdown", function (e) { e.preventDefault(); toggleSit(); });
els.pageBtn.addEventListener("pointerdown", function (e) {
  e.preventDefault();
  skillPage = (skillPage % 4) + 1;
  sfx("click");
  renderSkills();
});
els.cv.addEventListener("pointerdown", function (e) {
  if (screen !== "game" || isSafeHere() || panelOpen || dlgOpen || dead) return;
  var rect = els.cv.getBoundingClientRect();
  var wx = cam.x + (e.clientX - rect.left) / lastView.scale;
  var wy = cam.y + (e.clientY - rect.top) / lastView.scale;
  var best = null, bestD = 110 / clampZoom(settings.cameraZoom);
  monsters.forEach(function (m) {
    if (m.dead) return;
    var d = Math.hypot(m.x - wx, m.y - 40 - wy);
    if (d < bestD) { bestD = d; best = m; }
  });
  if (best) {
    lockTarget(best, true); // 人手點選：鎖定唔俾自動選怪搶走，直到佢死／行太遠
  }
});
window.addEventListener("keydown", function (e) {
  if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
  var k = e.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].indexOf(k) >= 0) e.preventDefault();
  if (k === "m" || k === "escape") {
    if (screen === "game") {
      if (k === "escape" && typeof craftOpen !== "undefined" && craftOpen) closeCraft();
      else if (dlgOpen) closeDialogue();
      else setPanel(k === "escape" ? false : !panelOpen);
    }
    return;
  }
  if (screen !== "game") return;
  if (k === " ") pressAttack();
  else if (k === "1") pressSkill(1);
  else if (["2", "3", "4"].indexOf(k) >= 0) pressSkill(Number(k));
  else if (k === "g") castGodSkill();
else if (k === "f") toggleLightness();
else if (k === "q") usePotion();
  else if (k === "e") useMpPotion();
  else if (k === "x") toggleSit();
  else keys.add(k);
});
window.addEventListener("keyup", function (e) { keys.delete(e.key.toLowerCase()); });
window.addEventListener("blur", function () { keys.clear(); });

// ---------- floating joystick (M1, multi-touch via pointerId) ----------
function joyRadius() { return 58 * settings.joystickSize * clampUiScale(settings.uiScale); }
function drawJoy() {
  if (!joy) { els.joyBase.classList.add("hidden"); els.joyKnob.classList.add("hidden"); return; }
  var r = joyRadius();
  var knob = 54 * settings.joystickSize * clampUiScale(settings.uiScale);
  els.joyBase.classList.remove("hidden");
  els.joyKnob.classList.remove("hidden");
  els.joyBase.style.left = (joy.baseX - r) + "px";
  els.joyBase.style.top = (joy.baseY - r) + "px";
  els.joyBase.style.width = (r * 2) + "px";
  els.joyBase.style.height = (r * 2) + "px";
  els.joyKnob.style.left = (joy.baseX + joy.dx * r - knob / 2) + "px";
  els.joyKnob.style.top = (joy.baseY + joy.dy * r - knob / 2) + "px";
  els.joyKnob.style.width = knob + "px";
  els.joyKnob.style.height = knob + "px";
}
function endJoy() { joy = null; drawJoy(); persist(); }
els.joyZone.addEventListener("pointerdown", function (e) {
  if (joy || panelOpen || dlgOpen || dead) return;
  if (!settings.joyHintSeen) updateSettings({ joyHintSeen: true });
  e.preventDefault();
  try { els.joyZone.setPointerCapture(e.pointerId); } catch (err) {}
  joy = { id: e.pointerId, baseX: e.clientX, baseY: e.clientY, dx: 0, dy: 0, mag: 0 };
  drawJoy();
});
els.joyZone.addEventListener("pointermove", function (e) {
  if (!joy || joy.id !== e.pointerId) return;
  var dx = e.clientX - joy.baseX, dy = e.clientY - joy.baseY;
  var dist = Math.hypot(dx, dy);
  var r = joyRadius();
  var clamped = Math.min(dist, r);
  if (dist > 0) { dx = dx / dist * clamped; dy = dy / dist * clamped; }
  joy.dx = dist > 0 ? dx / r : 0;
  joy.dy = dist > 0 ? dy / r : 0;
  joy.mag = clamped / r;
  drawJoy();
});
function joyUp(e) { if (joy && joy.id === e.pointerId) endJoy(); }
els.joyZone.addEventListener("pointerup", joyUp);
els.joyZone.addEventListener("pointercancel", joyUp);

// ---------- main loop ----------
var ctx = els.cv.getContext("2d");
var mmCtx = $("minimap").getContext("2d");
var last = performance.now(), minimapAt = 0, dustAt = 0, hudAt = 0;

function updateMonsters(dt) {
  monsters.forEach(function (m) {
    if (m.flash > 0) m.flash -= dt;
    if (m.slow > 0) m.slow -= dt;
    // 持續傷害（流血／燃燒）
    if (!m.dead && m.dots && m.dots.length) {
      for (var di = m.dots.length - 1; di >= 0; di--) {
        var dot = m.dots[di];
        dot.t -= dt; dot.tick -= dt;
        if (dot.tick <= 0) {
          dot.tick = 1;
          m.hp -= dot.dps;
          addFloater(m.x, m.y - 96, (dot.kind === "burn" ? "燃 " : "血 ") + Math.round(dot.dps),
            dot.kind === "burn" ? "#ff9a5a" : "#ff8a7a", 17);
          if (m.hp <= 0) { killMonster(m); break; }
        }
        if (dot.t <= 0) m.dots.splice(di, 1);
      }
      if (m.dead) return;
    }
    if (m.dead) {
      if (m.arena) { m.moving = false; return; }
      m.respawn -= dt;
      if (m.respawn <= 0) {
        m.dead = false; m.hp = m.maxHp; m.x = m.homeX; m.y = m.homeY;
        m.aggro = false; m.tx = m.homeX; m.ty = m.homeY; m.dots = [];
      }
      return;
    }
    lzPullOutOfRiver(m); // 保險：怪／江湖人任何原因入河即刻拉返岸
    if (B2_ZONES[zone] && b2InWater(zone, m.x, m.y)) {
      // 保險：怪／江湖人唔可以企入水，拉返出生點；出生點若喺水入面
      // （舊分區怪群），就近搬去岸上空位做新出生點，唔好喺海面原地閃。
      if ((b2InWater(zone, m.homeX, m.homeY) || collides(m.homeX, m.homeY, 14, zone)) &&
          typeof findFreeSpot === "function") {
        var shore = findFreeSpot(m.homeX, m.homeY, zone);
        if (shore) { m.homeX = shore.x; m.homeY = shore.y; }
      }
      m.x = m.homeX; m.y = m.homeY; m.tx = m.homeX; m.ty = m.homeY;
    }
    if (zone === "city" || dead || (examState && examState.finished)) { m.moving = false; return; }
    if (isSafeHere(zone, m.x, m.y)) { m.aggro = false; }
    if (m.stun > 0) {
      m.stun -= dt;
      m.moving = false;
      m.phase += dt * 3;
      return;
    }
    var dxp = player.x - m.x, dyp = player.y - m.y;
    var distP = Math.hypot(dxp, dyp);
    var playerSafe = isSafeHere();
    if (!m.aggro && distP < m.aggroRange && !playerSafe) m.aggro = true;
    var distHome = Math.hypot(m.x - m.homeX, m.y - m.homeY);
    if (zone !== "arena" && m.aggro && (distP > 640 || distHome > 700 || playerSafe)) {
      m.aggro = false;
      m.hp = Math.min(m.maxHp, m.hp + m.maxHp * 0.5);
    }
    m.atkCd -= dt;
    var speedMult = m.slow > 0 ? 0.45 : 1;
    if (m.boss && m.hp < m.maxHp * 0.4) speedMult *= 1.15; // 頭目殘血發狂（溫和版，留走位空間）
    if (m.aggro) {
      m.facing = Math.abs(dxp) >= Math.abs(dyp) ? (dxp < 0 ? "left" : "right") : (dyp < 0 ? "up" : "down");
      // 特性：殘血逃跑（膽小怪），拉開距離先停
      if (m.trait === "flee" && m.hp < m.maxHp * 0.35 && distP < 300 && distP > 1) {
        moveWithSlide(m, -dxp / distP * m.speed * 1.18 * speedMult * dt,
          -dyp / distP * m.speed * 1.18 * speedMult * dt, 14, zone);
        m.moving = true; m.phase += dt * 12;
        m.facing = Math.abs(dxp) >= Math.abs(dyp) ? (dxp < 0 ? "right" : "left") : (dyp < 0 ? "down" : "up");
        return;
      }
      var behavior = m.behavior || "melee";
      var reach = behavior === "ranged" || behavior === "caster" ? 300 :
        m.type === "wolf" || m.boss ? 84 : m.big ? 78 : 62;
      var keepAway = (behavior === "ranged" || behavior === "caster") ? 190 : 0;
      // 衝鋒：蓄力 0.55 秒（頭上 !）然後直線衝
      if ((behavior === "charger" || m.boss) && m.chargeState === 0 && distP > 150 && distP < 380 && m.atkCd <= -1.2 &&
          !(zone === "nandaihe" && nandaiheOnPier(player.x, player.y) && !nandaiheOnPier(m.x, m.y))) {
        m.chargeState = 1; m.chargeT = m.boss ? 1.15 : 0.55; // 頭目蓄力預警加長，行開避得到
        if (m.boss) addFloater(m.x, m.y - 128, "蓄力！行開避衝鋒", "#ffb36b", 20);
        m.chargeDx = dxp / distP; m.chargeDy = dyp / distP;
      }
      if (m.chargeState === 1) {
        m.chargeT -= dt; m.moving = false;
        if (m.chargeT <= 0) { m.chargeState = 2; m.chargeT = 0.42; }
        return;
      }
      if (m.chargeState === 2) {
        m.chargeT -= dt;
        moveWithSlide(m, m.chargeDx * 520 * speedMult * dt, m.chargeDy * 520 * speedMult * dt, 14, zone);
        m.moving = true; m.phase += dt * 14;
        if (distP < 86 && m.atkCd <= 0) {
          m.atkCd = 1.6;
          damagePlayer(m.atk * (m.boss ? 1.05 : 1.35) * (0.85 + Math.random() * 0.3));
        }
        if (m.chargeT <= 0) { m.chargeState = 0; m.atkCd = Math.max(m.atkCd, 0.8); }
        return;
      }
      if (distP > reach) {
        if (zone === "nandaihe" && nandaiheOnPier(player.x, player.y) &&
            !nandaiheOnPier(m.x, m.y)) {
          m.moving = false; return; // 怪唔上棧橋／甲板封路，喺岸邊等
        }
        var steer = lzBridgeSteer(m.x, m.y, player.x, player.y);
        var mvx = steer ? steer.x - m.x : dxp, mvy = steer ? steer.y - m.y : dyp;
        var mvd = Math.hypot(mvx, mvy) || 1;
        moveWithSlide(m, mvx / mvd * m.speed * speedMult * dt, mvy / mvd * m.speed * speedMult * dt, 14, zone);
        m.moving = true; m.phase += dt * 10;
      } else if (keepAway && distP < keepAway) {
        moveWithSlide(m, -dxp / distP * m.speed * 0.8 * speedMult * dt, -dyp / distP * m.speed * 0.8 * speedMult * dt, 14, zone);
        m.moving = true; m.phase += dt * 10;
        if (m.atkCd <= 0) monsterShoot(m);
      } else {
        m.moving = false;
        if (m.atkCd <= 0) {
          if (behavior === "ranged" || behavior === "caster") {
            monsterShoot(m);
          } else {
            m.atkCd = m.type === "wolf" ? 0.95 : m.boss ? 1.55 : m.big ? 1.35 : 1.1;
            if (behavior === "charger") m.atkCd = -0.4; // 俾衝鋒計時
            m.phase += 2;
            damagePlayer(m.atk * (0.85 + Math.random() * 0.3));
            if (typeof mx17TraitHit === "function") mx17TraitHit(m);
          }
        }
      }
      return;
    }
    if (m.wait > 0) { m.wait -= dt; m.moving = false; m.phase += dt * 2; return; }
    var dx = m.tx - m.x, dy = m.ty - m.y, dist = Math.hypot(dx, dy);
    if (dist < 9) {
      m.wait = 1 + Math.random() * 2.6;
      var ang = Math.random() * Math.PI * 2, rad = Math.random() * 130;
      var tx = m.homeX + Math.cos(ang) * rad, ty = m.homeY + Math.sin(ang) * rad * 0.65;
      var acrossRiver = zone === "wild" &&
        ((m.homeX < 1455 && tx > 1710) || (m.homeX > 1710 && tx < 1455));
      var onWharf = zone === "huanghe" && tx > 1110 && tx < 1290 && ty > 90 && ty < 700;
      if (!acrossRiver && !onWharf && !collides(tx, ty, 14, zone) && !isSafeHere(zone, tx, ty)) { m.tx = tx; m.ty = ty; }
      return;
    }
    if (zone === "nandaihe" && nandaiheOnPier(m.tx, m.ty) &&
        !nandaiheOnPier(m.x, m.y)) { m.tx = m.homeX; m.ty = m.homeY; return; }
    var wsteer = lzBridgeSteer(m.x, m.y, m.tx, m.ty);
    var wvx = wsteer ? wsteer.x - m.x : dx, wvy = wsteer ? wsteer.y - m.y : dy;
    var wvd = Math.hypot(wvx, wvy) || 1;
    moveWithSlide(m, wvx / wvd * 42 * dt, wvy / wvd * 42 * dt, 14, zone);
    m.moving = true;
    m.phase += dt * 8;
    m.facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
  });
  // 軟分離：按體型拉開距離（狼／大怪闊啲），名牌唔疊；推之前查碰撞，唔推入河
  function sepR(m) { return m.type === "wolf" ? 47 : m.big ? 43 : 31; }
  for (var i = 0; i < monsters.length; i++) {
    var a = monsters[i];
    if (a.dead) continue;
    for (var j = i + 1; j < monsters.length; j++) {
      var b = monsters[j];
      if (b.dead) continue;
      var want = sepR(a) + sepR(b);
      var dx2 = b.x - a.x, dy2 = b.y - a.y, d2 = dx2 * dx2 + dy2 * dy2;
      if (d2 < want * want) {
        if (d2 < 1) { dx2 = Math.cos(a.id * 2.4 + b.id); dy2 = Math.sin(a.id * 2.4 + b.id); d2 = 1; }
        var dd = Math.sqrt(d2), push = (want - dd) / dd * 0.34;
        var ax = a.x - dx2 * push * 0.5, ay = a.y - dy2 * push * 0.5;
        var bx = b.x + dx2 * push * 0.5, by = b.y + dy2 * push * 0.5;
        if (!collides(ax, ay, 14, zone)) { a.x = ax; a.y = ay; }
        if (!collides(bx, by, 14, zone)) { b.x = bx; b.y = by; }
      }
    }
    // 玩家同怪軟推：行得過，唔會俾怪身擋死
    var pdx = player.x - a.x, pdy = player.y - a.y, pd2 = pdx * pdx + pdy * pdy;
    if (pd2 > 1 && pd2 < 40 * 40 && zone !== "city") {
      var pd = Math.sqrt(pd2), pp = (40 - pd) / pd * 0.18;
      var nx2 = a.x - pdx * pp, ny2 = a.y - pdy * pp;
      if (!collides(nx2, ny2, 14, zone)) { a.x = nx2; a.y = ny2; }
    }
  }
}
function monsterShoot(m) {
  m.atkCd = m.behavior === "caster" ? 2.1 : 1.7;
  m.phase += 2;
  var color = m.trait === "poison" ? "#7ac74f" : m.trait === "fire" ? "#ff7a3a" :
    m.trait === "ice" ? "#7ac7f2" :
    m.element && ELEMENTS[m.element] ? ELEMENTS[m.element].color : "#e5484d";
  spawnProjectile(m.x, m.y - 40, null, m.atk * (0.85 + Math.random() * 0.3),
    { hostile: true, color: color, speed: m.behavior === "caster" ? 430 : 520,
      trait: m.trait, traitAtk: m.atk });
  if (m.behavior === "caster" && Math.random() < 0.4) {
    spawnProjectile(m.x, m.y - 40, null, m.atk * 0.7,
      { hostile: true, color: color, speed: 430, delay: 0.28 });
  }
  sfx("swing");
}

function frame(now) {
  requestAnimationFrame(frame);
  var dt = Math.min(0.05, (now - last) / 1000);
  // 命中停頓（打擊感，可喺設定關）：短暫慢動作，唔影響輸入判定
  if (typeof mx16HitStop !== "undefined" && mx16HitStop > 0) {
    mx16HitStop -= dt; dt *= 0.12;
  }
  last = now;
  if (screen !== "game" || !isLandscape() || document.visibilityState === "hidden" || !char) return;

  var w = els.cv.clientWidth, h = els.cv.clientHeight;
  if (!w || !h) return;
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  if (els.cv.width !== Math.round(w * dpr) || els.cv.height !== Math.round(h * dpr)) {
    els.cv.width = Math.round(w * dpr);
    els.cv.height = Math.round(h * dpr);
  }
  var scale = Math.min(w / 844, h / 390) * clampZoom(settings.cameraZoom);
  var vw = w / scale, vh = h / scale;
  lastView.scale = scale;
  lastView.vw = vw; lastView.vh = vh;
  var saver = settings.quality === "saver";

  atkCd -= dt; whirlCd -= dt; furyCd -= dt; potionCd -= dt; portalCd -= dt;
  for (var cdId in skillCd) if (skillCd[cdId] > 0) skillCd[cdId] -= dt;
  updateBuffs(dt);
  updateProjectiles(dt);
  // 月牙泉晝夜：約 3 分鐘一輪，換怪表
  moonClock += dt;
  var nowNight = (moonClock % 180) >= 105;
  if (nowNight !== moonNight) {
    moonNight = nowNight;
    if (zone === "mingsha") {
      zoneMonsters.mingsha = makeZoneMonsters("mingsha");
      monsters = zoneMonsters.mingsha;
      clearTarget(); autoAtk = false;
      showToast(moonNight ? "月牙泉入夜：夜蝠同月影狼出嚟啦" : "月牙泉天光：白鷺蘆葦精返嚟啦", 3600);
      pushChat("[系統] 月牙泉" + (moonNight ? "入夜，夜怪出沒。" : "天光，日間怪返嚟。"));
    } else {
      delete zoneMonsters.mingsha;
    }
    hudCache = ""; renderHud();
  }
  // 氣運慢慢消退（約 10 分鐘由滿退到零）；打造介面開住嗰陣唔退，唔好催人
  if (char.luck && char.luck.val > 0 && !craftOpen) {
    char.luck.val = Math.max(0, char.luck.val - dt * 0.17);
  }
  // 惡名／殺氣喺安全區慢慢退
   if (isSafeHere() &&!dead) {
var infamyDecay = (char.m7 && char.m7.faction === "huajing")? 0.7: 0.35;
if (char.infamy > 0) char.infamy = Math.max(0, char.infamy - dt * infamyDecay);
if (char.killQi > 0) char.killQi = Math.max(0, char.killQi - dt * 0.5);
}
  if (zone === "arena" && examState && !examState.finished) {
    examState.elapsed += dt;
    examState.timeLeft -= dt;
    if (examState.timeLeft <= 0) {
      examState.timeLeft = 0;
      finishExam(false, "timeout");
    }
  }
  if (zone !== "arena" && !panelOpen && !dlgOpen) {
    worldChatT -= dt;
    if (worldChatT <= 0) {
      worldChatT = 48 + Math.random() * 36;
      pushChat(WORLD_CHAT[Math.floor(Math.random() * WORLD_CHAT.length)]);
    }
  }
  comboTimer -= dt; if (comboTimer <= 0) combo = 0;
  atkAnim -= dt; hurtFlash -= dt; noDamageT += dt;

  // 保底脫困：無論點樣入咗碰撞框，下一格就推返出最近空位，永遠唔會卡死
  if (lzPullOutOfRiver(player)) cam.snapped = false;
  unstuckPlayer();

  // input
  var ix = 0, iy = 0, mag = 0;
  if (joy && joy.mag > 0.12) { ix = joy.dx; iy = joy.dy; mag = joy.mag; }
  else {
    if (keys.has("a") || keys.has("arrowleft")) ix -= 1;
    if (keys.has("d") || keys.has("arrowright")) ix += 1;
    if (keys.has("w") || keys.has("arrowup")) iy -= 1;
    if (keys.has("s") || keys.has("arrowdown")) iy += 1;
    if (ix !== 0 || iy !== 0) {
      var len = Math.hypot(ix, iy);
      ix /= len; iy /= len;
      mag = keys.has("shift") ? 0.55 : 1;
    }
  }
  var blocked = panelOpen || dlgOpen || craftOpen || dead || !!(examState && examState.finished);
  if (blocked) mag = 0;
  if (mag > 0.25) {
    if (autoAtk) autoAtk = false; // pushing the joystick cancels auto-chase (outline)
    if (sitting) { sitting = false; renderSkills(); }
  }
  // 人手／自動鎖定：目標死咗或者行到 1100 外先放開，唔會俾自動選怪中途搶走
  if (target && (target.dead || Math.hypot(target.x - player.x, target.y - player.y) > 1100)) {
    clearTarget(); autoAtk = false;
  }
  // auto-attack chase (普攻 lock-on; skills stay manual)
  if (!blocked && autoAtk && !isSafeHere()) {
    if (!target || target.dead) { autoAtk = false; clearTarget(); }
    else {
      var tdx = target.x - player.x, tdy = target.y - player.y;
      var tdist = Math.hypot(tdx, tdy);
      var wrange = WEAPON_TYPES[currentWeaponType(char)].range;
      if (tdist > wrange * 0.92 && mag === 0) {
        var csteer2 = lzBridgeSteer(player.x, player.y, target.x, target.y);
        if (csteer2) { tdx = csteer2.x - player.x; tdy = csteer2.y - player.y; tdist = Math.hypot(tdx, tdy) || 1; }
        ix = tdx / tdist; iy = tdy / tdist; mag = tdist > 220 ? 1 : 0.62;
        // 前方有障礙：切線繞行，唔好直壓住牆；耐唔耐換邊試
        var probeX = player.x + ix * 46, probeY = player.y + iy * 46;
        if (collides(probeX, probeY, 12, zone)) {
          chaseBlockedT += dt;
          if (chaseBlockedT > 0.45) {
            chaseDetourT = 0.65;
            chaseDetourSide = -chaseDetourSide;
            chaseBlockedT = 0;
          }
        } else {
          chaseBlockedT = Math.max(0, chaseBlockedT - dt * 2);
        }
        if (chaseDetourT > 0) {
          chaseDetourT -= dt;
          var px = -iy * chaseDetourSide, py = ix * chaseDetourSide;
          ix = ix * 0.45 + px * 0.9;
          iy = iy * 0.45 + py * 0.9;
          var il = Math.hypot(ix, iy) || 1;
          ix /= il; iy /= il;
          mag = 1;
        }
      } else if (tdist <= wrange) {
        chaseBlockedT = 0; chaseDetourT = 0;
        faceToward(target.x, target.y);
        tryAttackHit();
      }
    }
  }

  var running = mag >= 0.68;
  var speed = (mag === 0 ? 0 : running ? 268 : 118 + mag * 70) * derived(char).speed * m6SpeedMult();
  player.moving = mag > 0;
  player.running = running && mag > 0;
  if (mag > 0) {
    if (Math.abs(ix) >= Math.abs(iy)) player.facing = ix < 0 ? "left" : "right";
    else player.facing = iy < 0 ? "up" : "down";
    // M4 滑行移動：腳底判定＋沿牆補速＋繞角，斜行撞牆唔減速唔勾角
    moveWithSlide(player, ix * speed * dt, iy * speed * dt, 12, zone);
    // NPC 軟推：行得過，唔擋路
    currentNpcs().forEach(function (npc) {
      var ndx = player.x - npc.x, ndy = player.y - npc.y;
      var nd2 = ndx * ndx + ndy * ndy;
      if (nd2 > 1 && nd2 < 30 * 30) {
        var nd = Math.sqrt(nd2), push = (30 - nd) / nd * 0.22;
        if (!npc.fixed) { npc.x -= ndx * push; npc.y -= ndy * push; }
      }
    });
    player.phase += dt * (running ? 13.5 : 9);
    if (running && !saver && now - dustAt > 70) {
      dustAt = now;
      particles.push({
        x: player.x - ix * 14 + (Math.random() - 0.5) * 10, y: player.y - 2,
        vx: -ix * 26 + (Math.random() - 0.5) * 18, vy: -14 - Math.random() * 12,
        life: 0, max: 0.55, kind: "dust"
      });
    }
  } else {
    player.phase += dt * 2.2;
  }

  // 演武場南邊離場 = 棄權
  if (!dead && zone === "arena" && examState && !examState.finished &&
      examState.elapsed > 3 && player.y > MAP_H - 145 && player.x > 1040 && player.x < 1360) {
    finishExam(false, "abandon");
  }
  // portal between 蘭州城 (south gate) and 蘭州郊 (north gate)
  if (!dead && portalCd <= 0 && player.x > 1015 && player.x < 1310) {
    if (zone === "city" && player.y > MAP_H - 110) {
      player.facing = "down";
      travelTo("wild", 1162, 190, "蘭州郊 · 野外，小心呆呆");
      pushChat("[系統] 撳怪鎖定，再撳普攻開打。東南野狼嶺 Lv.8–12；東邊路口去玉門關。");
    } else if (zone === "wild" && player.y < 110) {
      player.facing = "up";
      travelTo("city", 1162, MAP_H - 190, "蘭州城 · 安全區");
    }
  }
  // 東西路口傳送（蘭州郊 ↔ 玉門 ↔ 月牙泉 ↔ 塔爾寺 ↔ 華清池）
  if (!dead && portalCd <= 0 && player.y > 640 && player.y < 960) {
    var pdef = MAP_DEFS[zone];
    if (zone === "wild" && player.x > mapW(zone) - 78) {
      travelTo("yumen", 190, 800, "玉門關 · Lv.6–10");
    } else if (pdef && pdef.portals) {
      if (player.x < 78 && pdef.portals.west) {
        var wp = pdef.portals.west;
        travelTo(wp.to, wp.x > 1200 ? mapW(wp.to) - 180 : wp.x, wp.y,
          MAP_DEFS[wp.to].name + " · " + MAP_DEFS[wp.to].lv);
      } else if (player.x > mapW(zone) - 78 && pdef.portals.east) {
        var ep = pdef.portals.east;
        travelTo(ep.to, ep.x > 1200 ? mapW(ep.to) - 180 : ep.x, ep.y,
          MAP_DEFS[ep.to].name + " · " + MAP_DEFS[ep.to].lv);
      }
    }
  }

  // regen / meditation
  var d = derived(char);
  if (!dead) {
    if (sitting) {
      char.hp = Math.min(d.maxHp, char.hp + d.maxHp * 0.045 * dt);
      char.shield = Math.min(d.maxSh, char.shield + d.maxSh * 0.09 * dt);
      char.mp = Math.min(d.maxMp, char.mp + d.maxMp * 0.07 * dt);
      sitFxT -= dt;
      if (sitFxT <= 0 && !saver) {
        sitFxT = 0.34;
        particles.push({ x: player.x + (Math.random() - 0.5) * 44, y: player.y - 6,
          vx: 0, vy: -34 - Math.random() * 22, life: 0, max: 0.9, kind: "burst", color: "#8fe388" });
      }
    } else {
      char.mp = Math.min(d.maxMp, char.mp + (zone === "arena" ? 0.7 : 2 + char.stats.mind * 0.08) * dt);
      if (zone !== "arena" && noDamageT > 4) char.shield = Math.min(d.maxSh, char.shield + d.maxSh * 0.035 * dt);
      char.hp = Math.min(d.maxHp, char.hp + (isSafeHere() ? d.maxHp * 0.01 : 0.2) * dt);
    }
  }
  var saveKey = char.level + "|" + char.exp + "|" + char.quest.stage + "|" + char.silver + "|" +
    char.equipped.weapon + "|" + char.equipped.armor + "|" + char.equipped.shoes + "|" + char.gear.length + "|" +
    (char.m6 ? char.m6.ch5 : 0) + "|" + (char.m7 ? char.m7.ch6 : 0);
  if (saveKey !== lastSaveKey) {
    if (lastSaveKey && now - lastSave > 250) persist();
    lastSaveKey = saveKey;
  }
  if (now - lastSave > 4000) persist();
  if (now - hudAt > 140) { hudAt = now; renderHud(); renderTarget(); if (zone === "arena") renderTracker(); }

  // NPCs (city only; quest NPCs stand still)
  var zoneNpcList = currentNpcs();
  var activeNpcs = saver && zone === "city"
    ? zoneNpcList.filter(function (n) { return n.fixed; }).concat(zoneNpcList.filter(function (n) { return !n.fixed; }).slice(0, 3))
    : zoneNpcList;
  if (zone !== "arena") {
    activeNpcs.forEach(function (npc) {
      if (npc.fixed) {
        npc.moving = false; npc.phase += dt * 2;
        var nd = Math.hypot(player.x - npc.x, player.y - npc.y);
        if (nd < 150) npc.facing = Math.abs(player.x - npc.x) >= Math.abs(player.y - npc.y)
          ? (player.x < npc.x ? "left" : "right") : (player.y < npc.y ? "up" : "down");
        return;
      }
      if (npc.wait > 0) { npc.wait -= dt; npc.moving = false; npc.phase += dt * 2; return; }
      var dx = npc.tx - npc.x, dy = npc.ty - npc.y, dist = Math.hypot(dx, dy);
      if (dist < 8) {
        npc.wait = 1.2 + Math.random() * 2.6;
        for (var tries = 0; tries < 6; tries++) {
          var ang = Math.random() * Math.PI * 2, rad = Math.random() * npc.def.radius;
          var tx = npc.def.homeX + Math.cos(ang) * rad;
          var ty = npc.def.homeY + Math.sin(ang) * rad * 0.55;
          if (!collides(tx, ty, 12, zone)) { npc.tx = tx; npc.ty = ty; break; }
        }
        return;
      }
      moveWithSlide(npc, dx / dist * 56 * dt, dy / dist * 56 * dt, 12, zone);
      npc.moving = true;
      npc.phase += dt * 8;
      npc.facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    });
  }
   updateMonsters(dt);
m6Tick(dt);
m7Tick(dt);

  var nearest = null, nearestDist = 118;
  if (zone !== "arena") {
    // 交談優先最近嗰個（NPC 同告示牌一齊計距離，名牌重疊都揀得啱）
    activeNpcs.forEach(function (npc) {
      var dd = Math.hypot(npc.x - player.x, npc.y - player.y);
      if (dd < nearestDist) { nearestDist = dd; nearest = npc; }
    });
    var notice = noticeInteract();
    if (notice) {
      var nd3 = Math.hypot(notice.x - player.x, notice.y - player.y);
      if (nd3 < nearestDist) { nearestDist = nd3; nearest = notice; }
    }
  }
  if (nearest !== nearNpc) {
    nearNpc = nearest;
    if (nearest) {
      var isNotice = nearest.role === "notice";
      els.talkBtn.textContent = isNotice ? "睇告示" : "交談 · " + nearest.def.name;
      els.talkBtn.setAttribute("aria-label", isNotice ? "睇告示正文" : "同" + nearest.def.name + "交談");
    }
  }
  els.talkBtn.classList.toggle("hidden", !nearNpc || blocked);

  if (!saver && particles.filter(function (p) { return p.kind === "petal"; }).length < 20 && Math.random() < 0.22) {
    particles.push({
      x: cam.x + Math.random() * vw, y: cam.y - 10,
      vx: -18 - Math.random() * 22, vy: 26 + Math.random() * 26,
      life: 0, max: 7, kind: "petal"
    });
  }
  for (var i = particles.length - 1; i >= 0; i--) {
    var p = particles[i];
    p.life += dt;
    p.x += p.vx * dt + (p.kind === "petal" ? Math.sin(now / 480 + i) * 22 * dt : 0);
    p.y += p.vy * dt;
    if (p.kind === "burst") p.vy += 260 * dt;
    if (p.life > p.max) particles.splice(i, 1);
  }
  for (var f = floaters.length - 1; f >= 0; f--) {
    floaters[f].life += dt;
    floaters[f].y -= 44 * dt;
    if (floaters[f].life > floaters[f].max) floaters.splice(f, 1);
  }
  for (var e2 = effects.length - 1; e2 >= 0; e2--) {
    effects[e2].life += dt;
    if (effects[e2].life > effects[e2].max) effects.splice(e2, 1);
  }

  var targetX = Math.max(0, Math.min(mapW(zone) - vw, player.x - vw / 2));
  var targetY = Math.max(0, Math.min(mapH(zone) - vh, player.y - vh * 0.6));
  if (!cam.snapped) { cam.x = targetX; cam.y = targetY; cam.snapped = true; }
  else {
    var k = 1 - Math.exp(-dt * 6.5);
    cam.x += (targetX - cam.x) * k;
    cam.y += (targetY - cam.y) * k;
  }

  var mx16ShakeX = 0, mx16ShakeY = 0;
  if (typeof mx16Shake !== "undefined" && mx16Shake > 0) {
    mx16Shake = Math.max(0, mx16Shake - dt * 26);
    mx16ShakeX = (Math.random() - 0.5) * mx16Shake;
    mx16ShakeY = (Math.random() - 0.5) * mx16Shake;
  }
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale,
    (-cam.x + mx16ShakeX) * dpr * scale, (-cam.y + mx16ShakeY) * dpr * scale);
  if (zone === "city") { if (!lzReady() || !lzDrawGround(ctx, "city", cam.x, cam.y, vw, vh)) drawGround(ctx, cam.x, cam.y, vw, vh); }
  else if (zone === "arena") drawArenaGround(ctx, cam.x, cam.y, vw, vh, now / 1000);
  else if (b2Ready(zone) && b2DrawGround(ctx, zone, cam.x, cam.y, vw, vh)) { /* 第二批地圖地面 */ }
  else if (MAP_DEFS[zone] && MAP_DEFS[zone].field) drawFieldGround(ctx, cam.x, cam.y, vw, vh, now / 1000, MAP_DEFS[zone]);
  else if (!lzReady() || !lzDrawGround(ctx, "wild", cam.x, cam.y, vw, vh)) drawWildGround(ctx, cam.x, cam.y, vw, vh, now / 1000);

  LABEL_RECTS.length = 0;
  LZ_OCCLUDED = false;
  var drawables = [];
  if (zone === "city") {
    if (lzReady()) {
      lzAddDrawables(drawables, "city");
    } else {
      BUILDINGS.forEach(function (b) { drawables.push({ baseY: b.y + b.h, draw: function () { drawBuilding(ctx, b, !saver); } }); });
      STALLS.forEach(function (s) { drawables.push({ baseY: s.y + s.h, draw: function () { drawStall(ctx, s); } }); });
      TREES.forEach(function (t) { drawables.push({ baseY: t.y, draw: function () { drawTree(ctx, t, !saver, now / 1000); } }); });
      LANTERNS.forEach(function (l) { drawables.push({ baseY: l.y, draw: function () { drawLanternPost(ctx, l); } }); });
      drawables.push({ baseY: WELL.y + WELL.r, draw: function () { drawWell(ctx); } });
      drawables.push({ baseY: MAP_H - 30, draw: function () { drawGate(ctx, 1162, MAP_H - 44, "蘭州郊"); } });
    }
    if (typeof mx17ZoneDrawables === "function") mx17ZoneDrawables(drawables, zone);
    activeNpcs.forEach(function (npc, npcIdx) {
      drawables.push({
        baseY: npc.y,
        draw: function () {
          if (npc.role === "bounty") {
            if (lzReady()) lzDrawPropPart(ctx, lzProps("city").filter(function (p) { return p.npcBoard; })[0], "");
            else drawBountyBoard(ctx, npc.x, npc.y, now / 1000);
          } else {
            drawCharacter(ctx, npc.x, npc.y, npc.facing, npc.phase, npc.moving, false,
              { robe: npc.def.robe, sash: npc.def.sash, skin: "#f2c79b", hair: "#2b2118" });
            drawNameTag(ctx, npc.x, npc.y - 82 - (npc.fixed ? 0 : (npcIdx % 2) * 12), npc.def.name, npc.fixed ? "#f2d16b" : "#ffe9a8", true);
          }
          var mark = npcMark(npc);
          if (mark) {
            var bounce = Math.sin(now / 260) * 4;
            ctx.fillStyle = "#f2d16b";
            ctx.strokeStyle = "#8a5a10"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(npc.x, npc.y - lzMarkDy(npc) + bounce, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#8c2b21";
            ctx.font = "700 16px 'Noto Sans TC','PingFang TC',sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(mark, npc.x, npc.y - lzMarkDy(npc) + 1 + bounce);
          }
        }
      });
    });
  } else if (zone === "arena") {
    [[520, 430, "pillar"], [1880, 430, "pillar"], [520, 1170, "pillar"], [1880, 1170, "pillar"],
     [650, 300, "dummy"], [1750, 300, "dummy"], [650, 1330, "dummy"], [1750, 1330, "dummy"],
     [360, 800, "banner"], [2040, 800, "banner"], [820, 250, "banner"], [1580, 250, "banner"]
    ].forEach(function (prop) {
      drawables.push({ baseY: prop[1], draw: function () { drawArenaProp(ctx, prop[0], prop[1], prop[2], now / 1000); } });
    });
    // 觀眾江湖人企喺擂台外圍
    var audience = [
      [430, 300, "#31556e"], [650, 255, "#b03a2e"], [980, 240, "#4a7a3a"], [1420, 240, "#7a3b6e"],
      [1750, 255, "#c97b2d"], [1970, 300, "#2e7d74"], [430, 1300, "#8e5aa8"], [1970, 1300, "#31556e"],
      [760, 1405, "#d96a8a"], [1640, 1405, "#6e4a2f"]
    ];
    audience.forEach(function (a, ai) {
      drawables.push({
        baseY: a[1],
        draw: function () {
          drawCharacter(ctx, a[0], a[1], a[1] < 800 ? "down" : "up",
            now / 420 + ai * 1.7, false, false,
            { robe: a[2], sash: "#f2d16b", skin: "#f2c79b", hair: "#2b2118" });
        }
      });
    });
    drawables.push({
      baseY: 330,
      draw: function () {
        drawCharacter(ctx, 1200, 330, "down", now / 500, false, false,
          { robe: "#8c2b21", sash: "#2b2118", skin: "#f2c79b", hair: "#2b2118" });
        drawNameTag(ctx, 1200, 248, "演武使秦教頭", "#f2d16b", true);
      }
    });
    monsters.forEach(function (m) {
      if (m.dead) return;
      drawables.push({ baseY: m.y, draw: function () { drawMonster(ctx, m, now / 1000); } });
    });
  } else if (MAP_DEFS[zone] && MAP_DEFS[zone].field) {
    var fdef = MAP_DEFS[zone];
    if (b2Ready(zone)) {
      b2AddDrawables(drawables, zone);
    } else {
    (fdef.buildings || []).forEach(function (b) { drawables.push({ baseY: b.y + b.h, draw: function () { drawBuilding(ctx, b, !saver); } }); });
    (fdef.stalls || []).forEach(function (st) { drawables.push({ baseY: st.y + st.h, draw: function () { drawStall(ctx, st); } }); });
    (fdef.trees || []).forEach(function (t, ti) {
      drawables.push({ baseY: t[1], draw: function () {
        drawTree(ctx, { x: t[0], y: t[1], r: t[2], tone: ti % 3 }, !saver, now / 1000);
      } });
    });
    (fdef.rocks || []).forEach(function (rk) { drawables.push({ baseY: rk.y + rk.r * 0.5, draw: function () { drawRock(ctx, rk, !saver); } }); });
    if (fdef.sign) drawables.push({ baseY: 800, draw: function () { drawSignpost(ctx, 760, 800, fdef.sign[0], fdef.sign[1]); } });
    if (fdef.portals && fdef.portals.west) {
      drawables.push({ baseY: 800, draw: function () { drawSignpost(ctx, 150, 800, "← " + fdef.portals.west.label, "行去路口"); } });
    }
    if (fdef.portals && fdef.portals.east) {
      drawables.push({ baseY: 800, draw: function () { drawSignpost(ctx, mapW(zone) - 150, 800, fdef.portals.east.label + " →", "行去路口"); } });
    }
    }
    activeNpcs.forEach(function (npc) {
      drawables.push({
        baseY: npc.y,
        draw: function () {
          if (npc.role === "bounty") {
            if (b2Ready(zone) && b2BoardProp(zone)) b2DrawPart(ctx, b2BoardProp(zone), "");
            else drawBountyBoard(ctx, npc.x, npc.y, now / 1000);
          } else {
            drawCharacter(ctx, npc.x, npc.y, npc.facing, npc.phase, npc.moving, false,
              { robe: npc.def.robe, sash: npc.def.sash, skin: "#f2c79b", hair: "#2b2118" });
            drawNameTag(ctx, npc.x, npc.y - 82, npc.def.name, "#f2d16b", true);
          }
          var mark = npcMark(npc);
          if (mark) {
            var bounce = Math.sin(now / 260) * 4;
            ctx.fillStyle = "#f2d16b"; ctx.strokeStyle = "#8a5a10"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(npc.x, npc.y - lzMarkDy(npc) + bounce, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = "#8c2b21"; ctx.font = "700 16px 'Noto Sans TC','PingFang TC',sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(mark, npc.x, npc.y - lzMarkDy(npc) + 1 + bounce);
          }
        }
      });
    });
    if (typeof mx17ZoneDrawables === "function") mx17ZoneDrawables(drawables, zone);
    monsters.forEach(function (m) {
      if (m.dead) return;
      drawables.push({ baseY: m.y, draw: function () { drawFieldMonster(ctx, m, now / 1000); } });
    });
  } else {
    if (lzReady()) {
      lzAddDrawables(drawables, "wild");
    } else {
      WILD_TREES.forEach(function (t) { drawables.push({ baseY: t.y, draw: function () { drawTree(ctx, t, !saver, now / 1000); } }); });
      ROCKS.forEach(function (rk) { drawables.push({ baseY: rk.y + rk.r * 0.5, draw: function () { drawRock(ctx, rk, !saver); } }); });
      drawables.push({ baseY: 30, draw: function () { drawGate(ctx, 1162, 96, "蘭州城"); } });
      drawables.push({ baseY: 1040, draw: function () { drawSignpost(ctx, 1585, 1040, "野狼嶺", "Lv.8–12 · 小心野狼"); } });
      drawables.push({ baseY: 800, draw: function () { drawSignpost(ctx, mapW("wild") - 150, 800, "玉門關 →", "Lv.6–10"); } });
    }
    if (typeof mx17ZoneDrawables === "function") mx17ZoneDrawables(drawables, zone);
    monsters.forEach(function (m) {
      if (m.dead) return;
      drawables.push({ baseY: m.y, draw: function () { drawMonster(ctx, m, now / 1000); } });
    });
  }
  drawables.push({
    baseY: player.y,
    draw: function () {
       var style = m7PlayerStyle({ robe: ROBES[char.robe].robe, sash: ROBES[char.robe].sash, skin: "#f6cf9f", hair: HAIRS[char.hair]});
       var _hg = equippedGear(char, "head"), _tg = equippedGear(char, "trinket");
       if (_hg) style.head = { look: GEAR_DEFS[_hg.def].look || "cloth", color: GEAR_DEFS[_hg.def].color, q: QUALITY_DEFS[gearQuality(_hg)].color };
       if (_tg) style.trinket = { color: GEAR_DEFS[_tg.def].color, q: QUALITY_DEFS[gearQuality(_tg)].color };
m7DrawAura(now / 1000);
      if (sitting) {
        ctx.fillStyle = "rgba(63,122,52,0.5)";
        ctx.beginPath(); ctx.ellipse(player.x, player.y + 2, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.scale(1, 0.8);
        ctx.translate(-player.x, -player.y);
        drawCharacter(ctx, player.x, player.y, player.facing, player.phase, false, false, style);
        ctx.restore();
        drawNameTag(ctx, player.x, player.y - 74, char.name + " Lv." + char.level + " · 打坐", "#b8e6a8", true);
      } else {
        drawCharacter(ctx, player.x, player.y, player.facing, player.phase, player.moving, player.running, style);
        drawBlade();
        if (buffs.jinzhong > 0) {
          ctx.strokeStyle = "rgba(242,209,107,0.85)"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.ellipse(player.x, player.y - 34, 40, 48, 0, 0, Math.PI * 2); ctx.stroke();
        }
         drawNameTag(ctx, player.x, player.y - 84,
m7PlayerTitle() + char.name + " Lv." + char.level + (char.pkMode? " · 紅": ""), nameColor(), true);
      }
    }
  });
  m6Drawables(drawables, now / 1000, saver);
m7Drawables(drawables, now / 1000, saver);
  drawables.sort(function (a, b) { return (a.baseY - b.baseY) || ((a.tie == null ? 2 : a.tie) - (b.tie == null ? 2 : b.tie)); });
  drawables.forEach(function (dd) {
    if (dd.baseY < cam.y - 340 || dd.baseY > cam.y + vh + 180) return;
    dd.draw();
  });
  if (LZ_OCCLUDED && (zone === "city" || zone === "wild" || B2_ZONES[zone])) {
    // 玩家喺建築／樹後面：前景已半透明，名牌再畫一次確保睇得清
    if (sitting) {
      drawNameTag(ctx, player.x, player.y - 74, char.name + " Lv." + char.level + " · 打坐", "#b8e6a8", true, true);
    } else {
      drawNameTag(ctx, player.x, player.y - 84,
        m7PlayerTitle() + char.name + " Lv." + char.level + (char.pkMode ? " · 紅" : ""), nameColor(), true, true);
    }
  }

  // effects
  effects.forEach(function (ef) {
    var t = ef.life / ef.max;
    if (ef.kind === "slash") {
      var radius = 58 + ef.combo * 13;
      var sweep = -1.15 + t * 2.3;
      ctx.save();
      ctx.translate(ef.x, ef.y);
      ctx.rotate(ef.angle + sweep * (ef.combo === 1 ? -1 : 1));
      ctx.strokeStyle = "rgba(255,244,214," + (0.95 * (1 - t)) + ")";
      ctx.lineWidth = 7 - t * 3;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(0, 0, radius, -0.5, 0.55); ctx.stroke();
      ctx.strokeStyle = "rgba(242,209,107," + (0.8 * (1 - t)) + ")";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, radius - 11, -0.42, 0.48); ctx.stroke();
      ctx.restore();
    } else if (ef.kind === "whirl") {
      ctx.save();
      ctx.translate(ef.x, ef.y + 26);
      ctx.scale(1, 0.42);
      for (var ring = 0; ring < 3; ring++) {
        var rr2 = 34 + t * 118 - ring * 17;
        if (rr2 <= 0) continue;
        ctx.strokeStyle = "rgba(168,230,207," + (0.85 * (1 - t)) + ")";
        ctx.lineWidth = 8 - ring * 2;
        ctx.beginPath();
        ctx.arc(0, 0, rr2, t * 7 + ring, t * 7 + ring + Math.PI * 1.45);
        ctx.stroke();
      }
      ctx.restore();
    } else if (ef.kind === "fury") {
      ctx.save();
      ctx.translate(ef.x, ef.y);
      ctx.rotate(ef.angle);
      ctx.strokeStyle = "rgba(255,214,120," + (0.98 * (1 - t)) + ")";
      ctx.lineWidth = 13 - t * 6;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-72, -88 + t * 58); ctx.lineTo(58, 58 - t * 18); ctx.stroke();
      ctx.strokeStyle = "rgba(192,57,43," + (0.9 * (1 - t)) + ")";
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-52, -104 + t * 58); ctx.lineTo(76, 42 - t * 18); ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.translate(ef.x, ef.y + 38);
      ctx.scale(1, 0.36);
      ctx.strokeStyle = "rgba(140,90,50," + (0.85 * (1 - t)) + ")";
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(0, 0, 24 + t * 92, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    } else if (ef.kind === "level") {
      ctx.save();
      ctx.translate(ef.x, ef.y);
      ctx.strokeStyle = "rgba(242,209,107," + (0.9 * (1 - t)) + ")";
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(0, 0, 30 + t * 76, (30 + t * 76) * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(255,233,168," + (0.32 * (1 - t)) + ")";
      ctx.fillRect(-17, -190 * t - 30, 34, 190 * t + 30);
      ctx.restore();
    }
  });

  drawProjectiles();
  particles.forEach(function (p) {
    var a = 1 - p.life / p.max;
    if (p.kind === "dust") {
      ctx.fillStyle = "rgba(214,192,150," + (0.5 * a) + ")";
      ctx.beginPath(); ctx.arc(p.x, p.y, 5 + p.life * 13, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === "burst") {
      ctx.fillStyle = p.color || "#f2d16b";
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(p.x, p.y, 4.6, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = zone === "wild" ? "rgba(168,216,138," + (0.8 * a) + ")" : "rgba(244,183,205," + (0.85 * a) + ")";
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(now / 420 + p.x);
      ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });

  floaters.forEach(function (fl) {
    var a = 1 - fl.life / fl.max;
    ctx.font = "900 " + fl.size + "px 'Noto Sans TC','PingFang TC',sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(43,33,24," + (0.75 * a) + ")";
    ctx.strokeText(fl.text, fl.x, fl.y);
    ctx.globalAlpha = a;
    ctx.fillStyle = fl.color;
    ctx.fillText(fl.text, fl.x, fl.y);
    ctx.globalAlpha = 1;
  });

  if (hurtFlash > 0) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    var grad = ctx.createRadialGradient(w * dpr / 2, h * dpr / 2, Math.min(w, h) * dpr * 0.32,
      w * dpr / 2, h * dpr / 2, Math.max(w, h) * dpr * 0.72);
    grad.addColorStop(0, "rgba(192,57,43,0)");
    grad.addColorStop(1, "rgba(192,57,43," + (0.42 * Math.min(1, hurtFlash / 0.4)) + ")");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w * dpr, h * dpr);
  }

  // skill cooldown sweeps
  skillSlotsForPage(skillPage).forEach(function (item, idx) {
    var cdEl = document.querySelector('.skBtn[data-slot="' + (idx + 1) + '"] .cd');
    if (!cdEl) return;
    var remain = item && typeof item === "object" ? (skillCd[item.id] || 0) : 0;
    if (remain > 0 && item.cd) {
      var pct = Math.round(remain / item.cd * 100);
      cdEl.style.background = "conic-gradient(rgba(20,14,8,0.72) " + pct + "%, transparent " + pct + "%)";
    } else {
      cdEl.style.background = "transparent";
    }
  });

  if (now - minimapAt > 160) {
    minimapAt = now;
    var mark = questMarkPos();
    drawMinimap(mmCtx, 192, player, activeNpcs, zone, monsters,
      mark && mark.zone === zone ? mark : null);
  }
}
function npcMark(npc) {
if (!char ||!npc.fixed) return null;
var m7mark2 = m7NpcMark(npc);
if (m7mark2) return m7mark2;
var m6mark = m6NpcMark(npc);
  if (m6mark) return m6mark;
  var st = char.quest.stage;
  if (npc.role === "quest" && (st === 0 || st === 6 || st === 10)) return "!";
  if (npc.role === "quest" && st === 19) return "?";
  if (npc.role === "carriage" && st === 11) return "!";
  if (npc.role === "guide" && ((zone === "yumen" && st <= 12) || (zone === "mingsha" && st === 14))) return "!";
  if (npc.role === "yanwu" && pendingExamSkills().length) return "!";
  if (npc.role === "quest" && (st === 2 || st === 9)) return "?";
  if (npc.role === "shop" && (st === 3 || (st === 5 && !char.furyManual))) return "!";
  if (npc.role === "yanwu" && (st === 4 || (st === 5 && char.furyManual && char.furyLayer === 0))) return "!";
  if (npc.role === "bounty" && st === 7) return "!";
  var b = bountyDef(char.bounty.activeId);
  if (npc.role === "bounty" && b && char.bounty.progress >= b.need) return "?";
  return null;
}
function drawBlade() {
  var wt = char ? currentWeaponType(char) : "blade";
  var swing = atkAnim > 0 ? Math.sin((0.24 - Math.max(0, atkAnim)) / 0.24 * Math.PI) : 0;
  var base = { right: 0.55, left: Math.PI - 0.55, down: 0.95, up: -0.55 }[player.facing];
  var ang = atkAnim > 0 ? atkAngle + (0.9 - swing * 1.8) : base;
  var ox = player.facing === "left" ? -15 : 15;
  var oy = -30;
  var hx = player.x + ox + Math.cos(ang) * 13, hy = player.y + oy + Math.sin(ang) * 13;
  ctx.lineCap = "round";
  if (wt === "bow") {
    ctx.strokeStyle = "#6e4a2f"; ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(player.x + ox + Math.cos(ang) * 18, player.y + oy + Math.sin(ang) * 18, 24, ang - 1.25, ang + 1.25);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,244,214,0.9)"; ctx.lineWidth = 1.8;
    var bx = player.x + ox + Math.cos(ang) * 18, by = player.y + oy + Math.sin(ang) * 18;
    ctx.beginPath();
    ctx.moveTo(bx + Math.cos(ang - 1.25) * 24, by + Math.sin(ang - 1.25) * 24);
    ctx.lineTo(bx + Math.cos(ang + 1.25) * 24, by + Math.sin(ang + 1.25) * 24);
    ctx.stroke();
    return;
  }
  if (wt === "fist") {
    ctx.fillStyle = "#c97b2d";
    ctx.beginPath(); ctx.arc(hx, hy, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f2d16b";
    ctx.beginPath(); ctx.arc(hx, hy, 4.5, 0, Math.PI * 2); ctx.fill();
    return;
  }
  var len = wt === "spear" ? 74 : wt === "dart" ? 26 : wt === "sword" ? 50 : 46;
  var tx = player.x + ox + Math.cos(ang) * (13 + len), ty = player.y + oy + Math.sin(ang) * (13 + len);
  ctx.strokeStyle = "#54371f"; ctx.lineWidth = wt === "spear" ? 4.5 : 5;
  ctx.beginPath(); ctx.moveTo(player.x + ox, player.y + oy); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.strokeStyle = wt === "spear" ? "#8a6a42" : "#dfe6ec";
  ctx.lineWidth = wt === "blade" ? 7 : wt === "spear" ? 4.5 : 5;
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
  if (wt === "spear") {
    ctx.fillStyle = "#c0392b";
    ctx.beginPath(); ctx.arc(tx - Math.cos(ang) * 14, ty - Math.sin(ang) * 14, 6, 0, Math.PI * 2); ctx.fill();
  }
}
// ===== M4 運行模組：通用地圖／旅行／商店／演武／放招／內功 =====
function fieldCollides(x, y, fr, def) {
  // 東西邊緣中段係傳送口，唔擋；其餘邊界擋
  var inPortalLane = y > 620 && y < 980;
  var fw = mapW(def && def._zone), fh = mapH(def && def._zone);
  if (y < 40 + fr || y > fh - 34 - fr) return true;
  if ((x < 34 + fr || x > fw - 34 - fr) && !inPortalLane) return true;
  if (x < 10 + fr || x > fw - 10 - fr) return true;
  var i, b, st, t, rk;
  for (i = 0; i < (def.buildings || []).length; i++) {
    b = def.buildings[i];
    if (circleRectHit(x, y, fr, b.x + 26, b.y + b.h - 54, b.w - 52, 48)) return true;
  }
  for (i = 0; i < (def.stalls || []).length; i++) {
    st = def.stalls[i];
    if (circleRectHit(x, y, fr, st.x + 16, st.y + 32, st.w - 32, st.h - 36)) return true;
  }
  for (i = 0; i < (def.trees || []).length; i++) {
    t = def.trees[i];
    var dx = x - t[0], dy = y - (t[1] - 4);
    if (dx * dx + dy * dy < (fr + 4) * (fr + 4)) return true;
  }
  for (i = 0; i < (def.rocks || []).length; i++) {
    rk = def.rocks[i];
    var rdx = x - rk.x, rdy = y - rk.y, rr2 = rk.r * 0.52;
    if (rdx * rdx + rdy * rdy < (fr + rr2) * (fr + rr2)) return true;
  }
  if (def.pond) {
    var pdx = (x - def.pond.x) / (def.pond.rx * 0.84), pdy = (y - def.pond.y) / (def.pond.ry * 0.84);
    if (pdx * pdx + pdy * pdy < 1) return true;
  }
  if (def.river) {
    var inRiver = y > def.river.y + 16 && y < def.river.y + def.river.h - 16;
    var onBridge = x > def.river.bridgeX + 14 && x < def.river.bridgeX + def.river.bridgeW - 14;
    if (inRiver && !onBridge) return true;
  }
  return false;
}
function isSafeHere(z, x, y) {
  z = z || zone; x = x == null ? player.x : x; y = y == null ? player.y : y;
  if (z === "city") return true;
  var def = MAP_DEFS[z];
  if (def && def.safe) {
    var sf = def.safe;
    return x > sf.x && x < sf.x + sf.w && y > sf.y && y < sf.y + sf.h;
  }
  return false;
}
function returnToSafeText() {
  if (zone === "wild") {
    return player.x > 1710
      ? "馬車只喺安全區搭，野外冇馬車夫：野狼嶺返城就向西北行去木橋橋頭，過橋向西再向北入北門返蘭州城。"
      : "馬車只喺安全區搭，野外冇馬車夫：向北行入北門返蘭州城，入到城先有馬車；或者行東邊緣路口去玉門關。";
  }
  if (zone === "city" || zone === "zhengzhou" || zone === "kaifeng")
    return "喺安全區先搭到馬車。";
  var def = MAP_DEFS[zone];
  return "馬車只喺安全區搭，野外冇馬車夫：行返西邊金框安全區（" +
    (def ? def.name : "") + "驛站一帶）先搭到；或者行東／西邊緣路口自己過去，唔使錢。";
}
function zoneDisplayName(z) {
  z = z || zone;
  var def = MAP_DEFS[z];
  var name = def ? def.name : z;
  if (z === "mingsha") name += moonNight ? " · 夜" : " · 日";
  if (z === "arena") {
    if (typeof duelState !== "undefined" && duelState) return "比武場 · 擂台";
    if (typeof towerState !== "undefined" && towerState) return "試煉塔 · 第 " + towerState.floor + " 層";
    return name + " · 考試";
  }
  if (isSafeHere(z)) return name + " · 安全區";
  return name + " · 野外";
}
function npcsForZone(z) {
  if (z === "city") return npcs;
  if (zoneNpcsCache[z]) return zoneNpcsCache[z];
  var def = MAP_DEFS[z];
  var list = ((def && def.npcs) || []).map(function (n, i) {
    return {
      def: { name: n.name, robe: n.robe, sash: n.sash, homeX: n.x, homeY: n.y, radius: 0 },
      x: n.x, y: n.y, tx: n.x, ty: n.y, facing: "down", phase: i * 1.7,
      moving: false, wait: 0, role: n.role, fixed: true, zone: z
    };
  });
  zoneNpcsCache[z] = list;
  return list;
}
function currentNpcs() { return npcsForZone(zone); }
function travelTo(z, x, y, msg) {
  if (!MAP_DEFS[z] || dead) return false;
  if (zone !== "arena") zoneMonsters[zone] = monsters;
  zone = z;
  monsters = monstersForZone(z);
  var def = MAP_DEFS[z];
  player.x = x == null ? (def.spawn ? def.spawn.x : SPAWN.x) : x;
  player.y = y == null ? (def.spawn ? def.spawn.y : SPAWN.y) : y;
  unstuckPlayer();
  clearTarget(); autoAtk = false; sitting = false;
  projectiles = [];
  portalCd = 1.4; cam.snapped = false;
  if (char && char.visited.indexOf(z) < 0) char.visited.push(z);
  if (typeof mxMapSel !== "undefined") mxMapSel = z;
  monsters.forEach(function (m) { if (isSafeHere(z, m.x, m.y)) m.aggro = false; });
  if (msg) showToast(msg, 3000);
  pushChat("[系統] 到達" + zoneDisplayName(z) + "（建議 " + (def.lv || "") + "）。");
   onArriveZone(z);
m6OnArrive(z);
m7OnArrive(z);
  persist(); renderAll(); layout();
  return true;
}
function onArriveZone(z) {
  if (!char) return;
  var q = char.quest;
  if (q.stage === 11 && z === "yumen") {
    setStage(12); char.quest.kills = 0;
    showToast("到玉門關啦，去搵驛丞老馬", 3400);
  } else if (q.stage === 14 && z === "mingsha") {
  } else if (q.stage === 16 && z === "taer") {
    pushChat("[江湖] 塔爾寺一帶開始有人開紅，小心江湖人。");
  } else if (q.stage === 17 && z === "huaqing") {
    pushChat("[任務] 第三章：華清池東邊有黃虎出沒，打倒佢！");
  }
}
function carriageCost(to) {
  var a = MAP_DEFS[zone] ? MAP_DEFS[zone].route : 0;
  var b = MAP_DEFS[to] ? MAP_DEFS[to].route : 0;
  return Math.max(30, Math.abs(a - b) * 40);
}
function openCarriage(note) {
  var opts = [];
  ROUTE_ZONES.forEach(function (z) {
    if (z === zone) return;
    var def = MAP_DEFS[z];
    var cost = carriageCost(z);
    var visited = char.visited.indexOf(z) >= 0;
    opts.push({
      label: "去" + def.name + "（" + def.lv + "）· " + cost + " 文" + (visited ? "" : " · 未去過"),
      disabled: char.silver < cost,
      fn: function () {
        if (char.silver < cost) { openCarriage("銀兩唔夠，車費要 " + cost + " 文。"); return; }
        char.silver -= cost;
        sfx("coin");
        closeDialogue();
        var sp = def.spawn || (z === "city" ? SPAWN : { x: 1162, y: 300 });
        travelTo(z, sp.x, sp.y, "馬車到達" + def.name);
      }
    });
  });
  opts.push({ label: "唔搭啦", ghost: true, fn: closeDialogue });
  openDialogue("馬車夫阿福",
    (note ? note + " " : "") + "路線：蘭州 → 玉門 → 月牙泉 → 塔爾寺 → 華清池 → 鄭州 → 黃河 → 秦陵 → 龍門 → 莫高窟 → 少林 → 開封 → 泰山 → 白馬寺 → 南戴河。" +
    "你而家喺" + zoneDisplayName(zone) + "，有 " + char.silver + " 文。地圖邊緣路口亦可以自己行過去，唔使錢。",
    opts);
}
// ---- 通用商店（每個地圖貨架唔同）----
function manualSourceText(sid) {
  if (sid === "whirl" || sid === "fury") return "蘭州城書籍商人沈掌櫃";
  if ((LANZHOU_SHOP.manuals || []).indexOf(sid) >= 0) return "蘭州城書籍商人沈掌櫃";
  var found = null;
  Object.keys(MAP_DEFS).forEach(function (z) {
    if (found) return;
    var def = MAP_DEFS[z];
    if (def && def.shop && (def.shop.manuals || []).indexOf(sid) >= 0) {
      var seller = (def.npcs || []).filter(function (n) { return n.role === "shop"; })[0];
      found = def.name + (seller ? "「" + seller.name + "」" : "商店");
    }
  });
  return found || "各地商店（招式頁睇來源）";
}
function shopDefForZone(z) {
  if (z === "city") return LANZHOU_SHOP;
  var def = MAP_DEFS[z];
  return (def && def.shop) || { gear: [], manuals: [] };
}
function openGenericShop(npcName, note) {
  if (m6ShopRefused(npcName)) return;
  var shop = shopDefForZone(zone);
  var opts = [];
  if (zone === "city") {
    if (!char.learnedWhirl) opts.push({ label: "買《旋風斬》· " + MANUAL_PRICE + " 文（即買即學）", fn: function () { buyManual(); } });
    if (!char.furyManual) opts.push({ label: "買《怒劈華山》· " + FURY_PRICE + " 文", fn: function () { buyFuryManual(); } });
    else if (char.furyLayer === 0) opts.push({ label: "《怒劈華山》0 層 · 去考演武", disabled: true, fn: function () {} });
  }
  (shop.manuals || []).forEach(function (sid) {
    var def = skillDef(sid), st = skillState(sid);
    if (!def) return;
    var wname = def.weapon === "internal" ? "內功" : WEAPON_TYPES[def.weapon].name + "招";
    if (st.layer > 0) {
      opts.push({ label: "《" + def.name + "》" + st.layer + " 層（" + wname + "）", disabled: true, fn: function () {} });
    } else if (st.manual) {
      opts.push({ label: "《" + def.name + "》0 層 · 去蘭州秦教頭考演武", disabled: true, fn: function () {} });
    } else {
      opts.push({
        label: "買《" + def.name + "》（" + wname + " Lv." + def.lv + "+）· " + def.price + " 文" +
          (sid === "wuhe" && !wuheEligible() ? "（未齊五行）" : ""),
        disabled: char.level < def.lv,
        fn: function () { buyManualGeneric(sid, npcName); }
      });
    }
  });
  opts.push({ label: "金瘡藥 · " + POTION_PRICE + " 文（有 " + char.potions + "）", fn: function () { buyPotionGeneric(npcName); } });
  opts.push({ label: "回氣丹 · " + MP_POTION_PRICE + " 文（有 " + char.potionsMp + "）", fn: function () { buyMpPotionGeneric(npcName); } });
  (shop.gear || []).forEach(function (defId) {
    var def = GEAR_DEFS[defId];
    if (!def) return;
    var owned = char.gear.some(function (g) { return g.def === defId; });
    var wtag = def.wtype ? "（" + WEAPON_TYPES[def.wtype].name + "）" : "";
    opts.push({
      label: "買" + def.name + wtag + " Lv." + (def.lv || 1) + " · " + def.price + " 文" + (owned ? "（已有）" : ""),
      disabled: owned || char.level < (def.lv || 1),
      fn: function () { buyGearGeneric(defId, npcName); }
    });
  });
  (shop.stones || []).forEach(function (mid) {
    var mdef = MAT_DEFS[mid];
    if (!mdef || !mdef.price) return;
    opts.push({
      label: "買" + mdef.name + " · " + mdef.price + " 文（有 " + matCount(mid) + "）",
      disabled: char.silver < mdef.price,
      fn: function () { buyStoneGeneric(mid, npcName); }
    });
  });
  var sellable = char.gear.filter(function (g) { return char.equipped[GEAR_DEFS[g.def].slot] !== g.uid; });
  var sellTotal = sellable.reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
  opts.push({
    label: sellable.length ? "賣走全部未裝備裝備（" + sellable.length + " 件，會再確認）· +" + sellTotal + " 文" : "冇未裝備裝備可賣",
    disabled: !sellable.length,
    fn: function () { sellAllGeneric(npcName); }
  });
  opts.push({ label: "離開", ghost: true, fn: closeDialogue });
  openDialogue(npcName,
    (note ? note + " " : "") + "秘籍食咗係 0 層，要返蘭州振威武館考演武先放得出（旋風斬除外）。" +
    (zone === "city"
      ? "我度有刀、劍、槍、拳秘籍；弓《穿雲箭》同暗器《七月流火》我度冇，要去" +
        manualSourceText("chuanyun") + "買。弓同暗器本身我度有得買。"
      : "") +
    "換武器就換招式：技能頁一自動跟住而家把武器。你有 " + char.silver + " 文。",
    opts);
}
function buyManualGeneric(sid, npcName) {
var def = skillDef(sid), st = skillState(sid);
if (sid === "wuhe" &&!wuheEligible()) {
openGenericShop(npcName, "《五合歸元》要集齊金木水火土五線內功先買得。未齊：" + wuheMissingText() + "。");
return;
}
  if (!def || st.manual) { openGenericShop(npcName, "呢本你已經食咗啦。"); return; }
  if (char.level < def.lv) { openGenericShop(npcName, "等級唔夠，《" + def.name + "》要 Lv." + def.lv + "。"); return; }
  if (char.silver < def.price) {
    sfx("hurt");
    openGenericShop(npcName, "銀兩唔夠，《" + def.name + "》要 " + def.price + " 文，你得 " + char.silver + " 文。銀兩嚟自主線獎勵、懸賞同打怪，儲夠再嚟。");
    return;
  }
  char.silver -= def.price;
  st.manual = true; st.layer = 0; st.exp = 0;
  syncLegacySkills(char);
  sfx("level");
  pushChat("[系統] 食咗《" + def.name + "》秘籍，而家 0 層：放唔出，要去蘭州秦教頭考演武（考試費 " +
    (def.fee === 0 ? "第一次免費" : def.fee + " 文") + "）。");
  showToast("《" + def.name + "》0 層 · 去考演武", 3600);
  persist(); renderHud(); renderSkills(); renderTracker();
  openGenericShop(npcName, "書食咗啦，0 層。記住換啱武器先考得：呢招係" +
    (def.weapon === "internal" ? "內功，唔限武器" : WEAPON_TYPES[def.weapon].name + "招，要拎" + WEAPON_TYPES[def.weapon].name) + "。");
}
function buyPotionGeneric(npcName) {
  if (char.silver < POTION_PRICE) { sfx("hurt"); openGenericShop(npcName, "銀兩唔夠。"); return; }
  char.silver -= POTION_PRICE; char.potions++; sfx("coin");
  persist(); renderHud(); renderSkills();
  openGenericShop(npcName, "金瘡藥一支，收好。");
}
function buyMpPotionGeneric(npcName) {
  if (char.silver < MP_POTION_PRICE) { sfx("hurt"); openGenericShop(npcName, "銀兩唔夠。"); return; }
  char.silver -= MP_POTION_PRICE; char.potionsMp++; sfx("coin");
  persist(); renderHud(); renderSkills();
  openGenericShop(npcName, "回氣丹一支，收好。");
}
function buyGearGeneric(defId, npcName) {
  var def = GEAR_DEFS[defId];
  if (!def || char.gear.some(function (g) { return g.def === defId; })) { openGenericShop(npcName, "呢件你已經有啦。"); return; }
  if (char.gear.length >= 30) { openGenericShop(npcName, "背包裝備滿咗，先賣走啲唔用嘅。"); return; }
  if (char.level < (def.lv || 1)) { openGenericShop(npcName, def.name + "要 Lv." + def.lv + " 先用得。"); return; }
  if (char.silver < def.price) {
    sfx("hurt");
    openGenericShop(npcName, "銀兩唔夠，" + def.name + "要 " + def.price + " 文，你得 " + char.silver + " 文。");
    return;
  }
  var oldGear = equippedGear(char, def.slot);
  char.silver -= def.price;
  var g = makeGear(defId);
  char.gear.push(g);
  char.equipped[def.slot] = g.uid;
  sfx("coin");
  pushChat("[背包] 買咗" + def.name + "並即刻裝備（" + gearDesc(def) + "）。" +
    (oldGear ? "舊裝備《" + gearDisplayName(oldGear) + "》仲喺背包，隨時換得返。" : "") +
    (def.wtype ? "技能頁一已換成" + WEAPON_TYPES[def.wtype].name + "招。" : ""));
  hudCache = "";
  persist(); renderHud(); renderSkills();
  openGenericShop(npcName, def.name + "買好，已經裝備咗。" + gearDesc(def) + "。" +
    (oldGear ? "舊裝備《" + gearDisplayName(oldGear) + "》仲喺背包，唔會唔見，開背包撳「裝備」就換得返。" : ""));
}
function buyStoneGeneric(mid, npcName) {
  var mdef = MAT_DEFS[mid];
  if (!mdef || !mdef.price) return;
  if (char.silver < mdef.price) {
    sfx("hurt");
    openGenericShop(npcName, "銀兩唔夠，" + mdef.name + "要 " + mdef.price + " 文，你得 " + char.silver + " 文。");
    return;
  }
  char.silver -= mdef.price;
  addMat(mid, 1);
  sfx("coin");
  pushChat("[背包] 買咗" + mdef.name + " ×1（而家 " + matCount(mid) + " 粒）。" + mdef.desc);
  persist(); renderHud(); renderSkills();
  openGenericShop(npcName, mdef.name + "收好。" + mdef.desc);
}
function sellAllGeneric(npcName, confirmed) {
  var sellable = char.gear.filter(function (g) { return char.equipped[GEAR_DEFS[g.def].slot] !== g.uid; });
  if (!sellable.length) { openGenericShop(npcName, "冇未裝備裝備可賣。"); return; }
  var total = sellable.reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
  if (!confirmed) {
    openDialogue(npcName,
      "真係賣走全部 " + sellable.length + " 件未裝備裝備？包括：" +
      sellable.slice(0, 8).map(function (g) { return "《" + gearDisplayName(g) + "》"; }).join("、") +
      (sellable.length > 8 ? " 等" : "") +
      "。賣咗就冇得換返，合共 +" + total + " 文。",
      [{ label: "確認賣走 " + sellable.length + " 件 · +" + total + " 文",
         fn: function () { sellAllGeneric(npcName, true); } },
       { label: "唔賣，留返換武器", ghost: true, fn: function () { openGenericShop(npcName, "好，裝備留返喺背包，隨時換得返。"); } }]);
    return;
  }
  char.gear = char.gear.filter(function (g) { return char.equipped[GEAR_DEFS[g.def].slot] === g.uid; });
  char.silver += total;
  sfx("coin");
  pushChat("[背包] 賣走 " + sellable.length + " 件未裝備裝備，得到 " + total + " 文。");
  persist(); renderHud();
  openGenericShop(npcName, "收好，賣裝備得 " + total + " 文。");
}
// ---- 通用演武（每招獨立考試）----
function examFeeFor(sid) {
  var def = skillDef(sid), st = skillState(sid);
  if (!def) return 0;
  if (st.attempts === 0) return def.fee || 0;
  return Math.max(300, def.fee || 0);
}
function pendingExamSkills() {
  return SKILL_DEFS.filter(function (def) {
    var st = skillState(def.id);
    return st.manual && st.layer === 0 && !def.instant;
  });
}
function startExamForSkill(sid) {
  var def = skillDef(sid), st = skillState(sid);
  if (!def || !st.manual || st.layer > 0) return;
  if (def.weapon !== "internal" && currentWeaponType(char) !== def.weapon) {
    openDialogue("演武使秦教頭",
      "《" + def.name + "》係" + WEAPON_TYPES[def.weapon].name + "招，你而家拎緊" +
      WEAPON_TYPES[currentWeaponType(char)].name + "，考唔到。去背包換返把" + WEAPON_TYPES[def.weapon].name + "再嚟。",
      [{ label: "去換武器", fn: closeDialogue }]);
    return;
  }
  var fee = examFeeFor(sid);
  if (char.silver < fee) {
    sfx("hurt");
    openDialogue("演武使秦教頭",
      "《" + def.name + "》考試費要 " + fee + " 文，你得 " + char.silver + " 文。去接懸賞儲夠再嚟。",
      [{ label: "儲夠再嚟", fn: closeDialogue }]);
    return;
  }
  char.silver -= fee;
  st.attempts++;
  char.exam.attempts++;
  closeDialogue(); setPanel(false);
  zoneMonsters[zone] = monsters;
  wildMonsters = monsters;
  monsters = [];
  zone = "arena";
  player.x = 1200; player.y = 1000; player.facing = "up";
  unstuckPlayer();
  var d = derived(char);
  char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
  examState = {
    challenge: false, skillId: sid, wave: 0, totalWaves: 4,
    timeLeft: def.tier >= 5 ? 210 : def.tier >= 4 ? 180 : 150, elapsed: 0, finished: false, fee: fee
  };
  clearTarget(); autoAtk = false; sitting = false;
  skillCd = {}; portalCd = 2;
  cam.snapped = false;
  sfx("gong");
  pushChat("[演武] 《" + def.name + "》考試開始：限時 2 分 30 秒四波呆呆，唔准食藥。黑呆呆回滿，其他色回四成。");
  spawnExamWave(1);
  persist(); renderAll(); layout();
}
// ---- 放招（通用）----
function activeElement() {
if (buffs.wuhe > 0) return "wuhe";
if (buffs.houtuo > 0) return "earth";
  if (buffs.huichun > 0) return "wood";
  if (buffs.jinzhong > 0) return "metal";
  if (buffs.tuna > 0) return "wood";
  return null;
}
function gainWeaponProf(wt, n) {
  if (!char.weaponProf[wt]) char.weaponProf[wt] = { exp: 0, lv: 1 };
  var pr = char.weaponProf[wt];
  if (pr.lv >= 10) return;
  pr.exp += n;
  var need = pr.lv * 120;
  if (pr.exp >= need) {
    pr.exp -= need; pr.lv++;
    showToast(WEAPON_TYPES[wt].name + "熟練升到 Lv." + pr.lv + "，傷害提升", 3000);
    pushChat("[熟練] " + WEAPON_TYPES[wt].name + "熟練 Lv." + pr.lv + "。");
  }
}
function castSkill(sid) {
  if (!char || dead || panelOpen || dlgOpen || screen !== "game") return;
  if (examState && examState.finished) return;
  ensureAudio();
  var def = skillDef(sid), st = skillState(sid);
  if (!def) return;
  if (!st.manual) {
    showToast("未買《" + def.name + "》秘籍（" + def.price + " 文，Lv." + def.lv + "+）。去商店睇吓。", 3200);
    return;
  }
  if (st.layer <= 0) {
    showToast("《" + def.name + "》0 層，未考演武，放唔出。去蘭州振威武館搵秦教頭。", 3600);
    if (settings.vibration && navigator.vibrate) navigator.vibrate(24);
    return;
  }
  if (def.weapon !== "internal" && currentWeaponType(char) !== def.weapon) {
    showToast("《" + def.name + "》要拎" + WEAPON_TYPES[def.weapon].name + "先放得出，而家拎緊" +
      WEAPON_TYPES[currentWeaponType(char)].name + "。", 3000);
    return;
  }
  if (isSafeHere()) { showToast(zoneDisplayName(zone) + "唔可以放招，行出安全區先。", 2600); return; }
  if ((skillCd[sid] || 0) > 0) { showToast(def.name + "冷卻中，仲有 " + skillCd[sid].toFixed(1) + " 秒"); return; }
  if (char.mp < def.mp) { showToast("內力唔夠，" + def.name + "要 " + def.mp + " 內力。打坐回吓氣。", 2600); return; }
   var d = derived(char);
var isTrue = isTrueSkill(sid);
var mult = def.mult * layerDamageMult(st.layer) * (isTrue? 1.45: 1);
var skillRange = def.range + (isTrue? 35: 0);
if (isTrue) addFloater(player.x, player.y - 118, "真・" + def.name, "#f2d16b", 24);
  // 增益類唔使目標
  if (def.kind === "buff" || def.kind === "regen") {
    sitting = false;
    char.mp -= def.mp;
    skillCd[sid] = def.cd;
    buffs[sid] = def.dur + st.layer * 2;
    if (def.kind === "buff") {
      var nd = derived(char);
      char.shield = nd.maxSh;
      effects.push({ kind: "level", x: player.x, y: player.y, life: 0, max: 0.8 });
       showToast(def.name + "！" + (def.id === "wuhe"? "五合歸元：攻擊 +22%、五行剋一切":
def.id === "houtuo"? "防禦大增，護體補滿": "護體上限 +40% 並補滿"), 3000);
    } else {
      showToast(def.name + "，持續回復中", 3000);
    }
    sfx("quest");
    gainSkillLayerExp(sid);
    if (char.quest.stage === 15 && sid === "jinzhong") {
      setStage(16); char.quest.kills = 0;
      showToast("內功學成！下一站塔爾寺", 3600);
    }
    renderHud(); renderSkills(); persist();
    return;
  }
   if (target && !target.dead && isJianghuPerson(target) && !char.pkMode) {
    showToast(target.name + "係江湖人，未開紅唔會打佢。要打先開紅，再自己點選佢。", 3400);
    return;
  }
   var m = target &&!target.dead? target: pickAutoTarget(Math.max(650, skillRange + 60), skillRange + 60);
  if (def.kind === "aoe") {
    var hits = monsters.filter(function (o) {
       return !o.dead && (!isJianghuPerson(o) || (o === target && char.pkMode)) &&
         Math.hypot(o.x - player.x, o.y - player.y) < skillRange;
    });
    if (!hits.length) { showToast("附近冇怪，唔好浪費內力。行埋啲怪先放。"); return; }
    sitting = false;
    char.mp -= def.mp; skillCd[sid] = def.cd; atkAnim = 0.4;
    effects.push({ kind: "whirl", x: player.x, y: player.y - 30, life: 0, max: 0.45 });
    sfx(def.element === "fire" ? "fury" : "whirl");
    if (settings.vibration && navigator.vibrate) navigator.vibrate(24);
    if (!target && hits.length) {
      lockTarget(hits.slice().sort(function (a, b) {
        return questTargetRank(a) - questTargetRank(b) ||
          Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y);
      })[0]);
    }
    hits.slice().forEach(function (o) {
      damageMonster(o, d.atk * mult * (0.92 + Math.random() * 0.16), false,
        { element: def.element || activeElement(), dot: def.dot, slow: def.slow, knock: def.knock });
    });
    gainSkillLayerExp(sid);
    renderHud(); renderSkills(); persist();
    return;
  }
  if (!m) { showToast("附近冇目標，行近啲怪先放" + def.name + "。"); return; }
  var dist = Math.hypot(m.x - player.x, m.y - player.y);
  if (dist > skillRange) {
    lockTarget(m);
    showToast("目標太遠，行近啲先打得中。已鎖定" + m.name + "。", 2600);
    return;
  }
  lockTarget(m);
  sitting = false;
  char.mp -= def.mp; skillCd[sid] = def.cd;
  atkAngle = faceToward(m.x, m.y); atkAnim = 0.42;
  sfx(def.kind === "volley" || def.kind === "dot" ? "swing" : "fury");
  if (settings.vibration && navigator.vibrate) navigator.vibrate(36);
  var opts = { element: def.element || activeElement(), dot: def.dot, slow: def.slow, knock: def.knock };
  if (def.kind === "dash") {
    // 突進到目標身邊（沿路滑行，唔穿牆卡住）
    var dx = m.x - player.x, dy = m.y - player.y, len = Math.hypot(dx, dy) || 1;
    var stop = Math.max(0, len - 62);
    moveWithSlide(player, dx / len * stop, dy / len * stop, 12, zone);
    effects.push({ kind: "fury", x: m.x, y: m.y - 34, angle: atkAngle, life: 0, max: 0.5 });
    var nHits = (def.hits || 1) + (isTrue? 2: 0);
    for (var hi = 0; hi < nHits; hi++) {
      if (!m.dead) damageMonster(m, d.atk * mult / nHits * (0.94 + Math.random() * 0.12), false, opts);
    }
  } else if (def.kind === "multi") {
    effects.push({ kind: "slash", x: player.x, y: player.y - 34, angle: atkAngle, combo: 2, life: 0, max: 0.25 });
    for (var mi = 0; mi < (def.hits || 3) + (isTrue? 2: 0); mi++) {
      if (!m.dead) damageMonster(m, d.atk * mult * (0.9 + Math.random() * 0.2), false, opts);
    }
  } else if (def.kind === "volley" || def.kind === "dot" || def.kind === "slow" ||
             (def.kind === "stun" && skillRange > 220)) {
    var shots = (def.hits || 1) + (isTrue? 3: 0);
    for (var vi = 0; vi < shots; vi++) {
      var tgt = m;
      if (def.spread) {
        var near = monsters.filter(function (o) {
          return !o.dead && (!isJianghuPerson(o) || o === m) &&
            Math.hypot(o.x - m.x, o.y - m.y) < 190;
        });
        if (near.length) tgt = near[vi % near.length];
      }
      spawnProjectile(player.x, player.y - 36, tgt, d.atk * mult * (0.92 + Math.random() * 0.16),
        { element: opts.element, dot: def.dot, slow: def.slow, stun: def.kind === "stun" ? 1.6 + st.layer * 0.18 : 0,
          color: def.color, delay: vi * 0.12 });
    }
  } else { // stun 近戰
    effects.push({ kind: "fury", x: m.x, y: m.y - 34, angle: atkAngle, life: 0, max: 0.5 });
    damageMonster(m, d.atk * mult * (0.94 + Math.random() * 0.12), false, opts);
    if (!m.dead) {
      m.stun = Math.max(m.stun || 0, 1.7 + st.layer * 0.18);
      addFloater(m.x, m.y - 128, "暈眩", "#f2d16b", 23);
      sfx("stun");
    }
  }
  gainSkillLayerExp(sid);
  renderHud(); renderSkills(); renderTarget(); persist();
}
function spawnProjectile(x, y, targetM, raw, opts) {
  opts = opts || {};
  projectiles.push({
    x: x, y: y, target: targetM, raw: raw, opts: opts,
    speed: opts.speed || 620, delay: opts.delay || 0, hostile: !!opts.hostile,
    color: opts.color || "#f2d16b", life: 0
  });
}
function updateProjectiles(dt) {
  for (var i = projectiles.length - 1; i >= 0; i--) {
    var pr = projectiles[i];
    if (pr.delay > 0) { pr.delay -= dt; continue; }
    pr.life += dt;
    var tx, ty;
    if (pr.hostile) { tx = player.x; ty = player.y - 34; }
    else {
      if (!pr.target || pr.target.dead) { projectiles.splice(i, 1); continue; }
      tx = pr.target.x; ty = pr.target.y - 36;
    }
    var dx = tx - pr.x, dy = ty - pr.y, dist = Math.hypot(dx, dy);
    var step = pr.speed * dt;
    if (dist <= Math.max(26, step)) {
      if (pr.hostile) {
        if (!isSafeHere() && !dead) {
          damagePlayer(pr.raw);
          if (pr.opts.trait && typeof mx17TraitHit === "function")
            mx17TraitHit({ trait: pr.opts.trait, atk: pr.opts.traitAtk || pr.raw });
        }
      } else if (pr.target && !pr.target.dead) {
        damageMonster(pr.target, pr.raw, false, pr.opts);
        if (pr.opts.stun && !pr.target.dead) {
          pr.target.stun = Math.max(pr.target.stun || 0, pr.opts.stun);
          addFloater(pr.target.x, pr.target.y - 128, "暈眩", "#f2d16b", 23);
        }
      }
      projectiles.splice(i, 1);
    } else {
      pr.x += dx / dist * step;
      pr.y += dy / dist * step;
    }
    if (pr.life > 2.5) projectiles.splice(i, 1);
  }
}
function drawProjectiles() {
  projectiles.forEach(function (pr) {
    if (pr.delay > 0) return;
    ctx.fillStyle = pr.color;
    ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.hostile ? 6 : 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,244,214,0.8)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(pr.x, pr.y);
    ctx.lineTo(pr.x - 16, pr.y + 5); ctx.stroke();
  });
}
function updateBuffs(dt) {
  var changed = false;
  for (var k in buffs) {
    if (buffs[k] > 0) { buffs[k] -= dt; if (buffs[k] <= 0) { buffs[k] = 0; changed = true; } }
  }
   if ((buffs.tuna > 0 || buffs.huichun > 0 || buffs.wuhe > 0 ||
(char && char.m7 && char.m7.faction === "huajing")) &&!dead && char) {
var d = derived(char);
var regenMult = (buffs.huichun > 0? 2.1: 1) + (buffs.wuhe > 0? 1.4: 0) +
(char.m7 && char.m7.faction === "huajing"? 0.5: 0);
    char.hp = Math.min(d.maxHp, char.hp + d.maxHp * 0.012 * regenMult * dt);
    char.shield = Math.min(d.maxSh, char.shield + d.maxSh * 0.02 * regenMult * dt);
    char.mp = Math.min(d.maxMp, char.mp + d.maxMp * 0.018 * regenMult * dt);
  }
  if (changed) { hudCache = ""; renderHud(); }
}
function buffBarHtml() {
  var pills = [];
  if (char && char.pkMode) pills.push('<span class="buffPill pk">開紅中</span>');
  if (buffs.jinzhong > 0) pills.push('<span class="buffPill">金鐘 ' + Math.ceil(buffs.jinzhong) + 's</span>');
  if (buffs.tuna > 0) pills.push('<span class="buffPill">吐納 ' + Math.ceil(buffs.tuna) + 's</span>');
  return pills.join("") + m6BuffPills() + m7BuffPills();
}
// ---- 通用地圖繪製 ----
function drawFieldGround(ctx, camX, camY, vw, vh, time, def) {
  var night = def.dayNight && moonNight;
  ctx.fillStyle = night ? "#4a4a6e" : def.ground;
  ctx.fillRect(camX, camY, vw, vh);
  var tile = 80, x0 = Math.floor(camX / tile) * tile, y0 = Math.floor(camY / tile) * tile;
  ctx.fillStyle = night ? "#424264" : def.alt;
  for (var x = x0; x < camX + vw; x += tile)
    for (var y = y0; y < camY + vh; y += tile)
      if (((x / tile + y / tile) % 2 + 2) % 2 === 0) ctx.fillRect(x, y, tile, tile);
  // 主路：東西貫通 + 安全區廣場
  ctx.fillStyle = night ? "#6e6288" : def.path;
  ctx.fillRect(0, 720, mapW(def._zone), 160);
  ctx.fillRect(320, 560, 160, 700);
  var sf = def.safe;
  ctx.fillStyle = night ? "rgba(120,110,160,0.55)" : "rgba(246,236,210,0.75)";
  rr(ctx, sf.x, sf.y, sf.w, sf.h, 26); ctx.fill();
  ctx.strokeStyle = def.accent; ctx.lineWidth = 3;
  ctx.setLineDash([14, 10]); rr(ctx, sf.x, sf.y, sf.w, sf.h, 26); ctx.stroke(); ctx.setLineDash([]);
  ctx.font = "900 24px 'Noto Serif TC','Songti TC',serif";
  var stitle2 = def.name + " · 安全休息區";
  var stw2 = ctx.measureText(stitle2).width + 40;
  ctx.fillStyle = "rgba(43,33,24,0.88)";
  rr(ctx, sf.x + sf.w / 2 - stw2 / 2, sf.y - 50, stw2, 38, 19); ctx.fill();
  ctx.strokeStyle = "rgba(242,209,107,0.85)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#ffe9a8";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(stitle2, sf.x + sf.w / 2, sf.y - 30);
  if (def.pond) {
    ctx.fillStyle = "#8a6a42";
    ctx.beginPath(); ctx.ellipse(def.pond.x, def.pond.y + 6, def.pond.rx + 12, def.pond.ry + 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = night ? "#2e4a7a" : "#4a90c2";
    ctx.beginPath(); ctx.ellipse(def.pond.x, def.pond.y, def.pond.rx, def.pond.ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 3;
    for (var wi = 0; wi < 4; wi++) {
      var wy = def.pond.y - 60 + wi * 40 + Math.sin(time * 1.4 + wi * 2) * 4;
      ctx.beginPath();
      ctx.ellipse(def.pond.x - 50 + wi * 32, wy, 54 - wi * 6, 9, 0, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
    if (night) {
      ctx.fillStyle = "rgba(246,236,210,0.9)";
      ctx.beginPath(); ctx.arc(def.pond.x + 90, def.pond.y - 40, 17, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (def.river) {
    ctx.fillStyle = "#c9a86a";
    ctx.fillRect(0, def.river.y - 14, mapW(def._zone), def.river.h + 28);
    ctx.fillStyle = "#4a90c2";
    ctx.fillRect(0, def.river.y, mapW(def._zone), def.river.h);
    ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 3;
    for (var rwi = 0; rwi < 7; rwi++) {
      var rwy = def.river.y + 30 + rwi * 32 + Math.sin(time * 1.6 + rwi * 2.1) * 4;
      ctx.beginPath();
      ctx.moveTo(60 + (rwi % 3) * 320, rwy);
      ctx.lineTo(420 + (rwi % 3) * 320, rwy);
      ctx.moveTo(1450 + (rwi % 2) * 300, rwy + 8);
      ctx.lineTo(1900 + (rwi % 2) * 300, rwy + 8);
      ctx.stroke();
    }
    // 橋
    ctx.fillStyle = "#8a6a42";
    ctx.fillRect(def.river.bridgeX, def.river.y - 26, def.river.bridgeW, def.river.h + 52);
    ctx.fillStyle = "#a67c52";
    for (var bpi = 0; bpi < 9; bpi++) {
      ctx.fillRect(def.river.bridgeX + 8, def.river.y - 18 + bpi * 32, def.river.bridgeW - 16, 20);
    }
    ctx.fillStyle = "#6e4a2f";
    ctx.fillRect(def.river.bridgeX - 6, def.river.y - 26, 12, def.river.h + 52);
    ctx.fillRect(def.river.bridgeX + def.river.bridgeW - 6, def.river.y - 26, 12, def.river.h + 52);
  }
  if (def.traps) {
    def.traps.forEach(function (t) {
      ctx.fillStyle = "rgba(192,57,43,0.16)";
      ctx.beginPath(); ctx.ellipse(t.x, t.y, t.r, t.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(192,57,43,0.8)"; ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.ellipse(t.x, t.y, t.r, t.r * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#8c2b21";
      ctx.font = "900 20px 'Noto Serif TC','Songti TC',serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("機關", t.x, t.y);
      ctx.strokeStyle = "rgba(90,64,36,0.85)"; ctx.lineWidth = 4; ctx.lineCap = "round";
      for (var spi = -2; spi <= 2; spi++) {
        ctx.beginPath();
        ctx.moveTo(t.x + spi * 30 - 8, t.y + 26);
        ctx.lineTo(t.x + spi * 30, t.y + 2);
        ctx.lineTo(t.x + spi * 30 + 8, t.y + 26);
        ctx.stroke();
      }
    });
  }
  // 散佈裝飾（確定性）
  for (var i = 0; i < 300; i++) {
    var fx = (i * 733) % (mapW(def._zone) - 120) + 60;
    var fy = (i * 449) % (mapH(def._zone) - 120) + 60;
    if (fy > 700 && fy < 900) continue;
    ctx.strokeStyle = night ? "rgba(200,200,230,0.5)" : def.accent;
    ctx.globalAlpha = 0.45; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(fx, fy); ctx.lineTo(fx - 4, fy - 10);
    ctx.moveTo(fx + 5, fy); ctx.lineTo(fx + 7, fy - 12);
    ctx.stroke(); ctx.globalAlpha = 1;
  }
  if (typeof mx17FieldGround === "function") mx17FieldGround(ctx, def, time);
  ctx.strokeStyle = "rgba(90,64,36,0.85)"; ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, mapW(def._zone) - 72, mapH(def._zone) - 72);
}
function drawFieldMonster(ctx, m, time) {
  // 人形怪用角色繪製，其餘用通用獸形（顏色／體型跟怪表）
  if (m.humanoid) {
    var robe = m.robe || (m.type === "jianghu" ? "#2b2118" : m.type === "guard" || m.type === "dwarf" ? "#7a3b4f" : "#6e4a2f");
    drawCharacter(ctx, m.x, m.y, m.facing, m.phase, m.moving, m.moving, { robe: robe, sash: "#c0392b", skin: "#f2c79b", hair: "#17141c" });
    var topY = m.y - 96 - (m.id % 2) * 12;
    var el = m.element && ELEMENTS[m.element] ? " · " + ELEMENTS[m.element].name : "";
    topY = drawNameTag(ctx, m.x, topY, (m.boss ? "頭目 " : "") + m.name + " Lv." + m.lv + el,
      m.duelist ? "#ffd76b" : m.hero ? (m.aggro ? "#ff8a7a" : "#ffffff") :
      m.type === "jianghu" ? "#ffb3a8" : "#ffe9a8", m.isTarget || m.boss) || topY;
    drawMonsterHp(ctx, m, topY, time);
    return;
  }
  var palettes = {
    sand: ["#c98a4a", "#ecd2a0", "#8a5a2e"], fox: ["#d97a3a", "#f6e3c8", "#8a4a22"],
    egret: ["#f2f2ea", "#ffffff", "#8a9aaa"], reed: ["#5cab47", "#c8e6a8", "#38602c"],
    bat: ["#4a3a5e", "#8a7aaa", "#2b2138"], moonwolf: ["#5a6e8a", "#c8d8e8", "#34465e"],
    ape: ["#e8e8ea", "#ffffff", "#9aa4ae"], crow: ["#34303a", "#6e6878", "#17141c"],
    puppet: ["#c97b2d", "#f2d8a8", "#8a4a1f"], turtle: ["#4a8a6e", "#b8dcc8", "#2e5e48"],
    flower: ["#d96a9a", "#f6c8dc", "#8a3a5e"], tiger: ["#e09a2e", "#f7e3a8", "#8a5a18"],
    carp: ["#d96a4a", "#f7d8a8", "#8a3a22"], ghost: ["#7ab8c9", "#e0f2f7", "#3a6e7d"],
    terra: ["#b08a62", "#e3cda8", "#6e4f30"], xingtian: ["#8c4a3a", "#e8b89a", "#54301c"],
     dragon: ["#3a8a7a", "#b8e6d8", "#215e50"],
feitian: ["#d98aa8", "#f6e3ec", "#8a4a6e"], bronze: ["#b08a4a", "#e8d8a8", "#6e5422"],
horse: ["#f2f2ea", "#ffffff", "#9aa4ae"], crab: ["#c9552e", "#f6c8a8", "#8a3418"],
pearl: ["#e8d8e8", "#ffffff", "#9a7aaa"], heiji: ["#3a2e4a", "#8a7aaa", "#17141c"],
damo: ["#c97b2d", "#f2d8a8", "#8a4a1f"]
};
  var pal = palettes[m.color] || ["#8fc97a", "#e4f2cf", "#4e7d3a"];
  var R = m.boss ? 58 : m.big ? 44 : 32;
  var flash = m.flash > 0;
  var bob = m.moving ? Math.abs(Math.sin(m.phase)) * 5 : Math.sin(time * 2.4 + m.id) * 2;
  ctx.save(); ctx.translate(m.x, m.y);
  ctx.fillStyle = "rgba(50,40,20,0.3)";
  ctx.beginPath(); ctx.ellipse(0, 4, R * 0.95, R * 0.3, 0, 0, Math.PI * 2); ctx.fill();
  if (m.facing === "left") ctx.scale(-1, 1);
  ctx.translate(0, -bob);
  ctx.fillStyle = flash ? "#ffffff" : pal[2];
  var step = m.moving ? Math.sin(m.phase) * R * 0.3 : 0;
  ctx.beginPath();
  ctx.ellipse(-R * 0.45 + step, -2, R * 0.28, R * 0.16, 0, 0, Math.PI * 2);
  ctx.ellipse(R * 0.45 - step, -2, R * 0.28, R * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = flash ? "#ffffff" : pal[0];
  ctx.beginPath(); ctx.ellipse(0, -R * 0.85, R, R * 0.92, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = flash ? "#ffffff" : pal[1];
  ctx.beginPath(); ctx.ellipse(R * 0.12, -R * 0.58, R * 0.55, R * 0.55, 0, 0, Math.PI * 2); ctx.fill();
  // 耳／角／翼
  ctx.fillStyle = flash ? "#ffffff" : pal[0];
  if (m.type === "nightbat" || m.type === "crow" || m.type === "egret") {
    var flap = Math.sin(time * 9 + m.id) * 0.5;
    for (var sgn = -1; sgn <= 1; sgn += 2) {
      ctx.save(); ctx.translate(sgn * R * 0.7, -R * 1.05); ctx.rotate(sgn * (0.7 + flap * sgn));
      ctx.beginPath(); ctx.ellipse(sgn * R * 0.45, 0, R * 0.62, R * 0.24, sgn * 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  } else {
    for (var s2 = -1; s2 <= 1; s2 += 2) {
      ctx.beginPath();
      ctx.moveTo(s2 * R * 0.5, -R * 1.6);
      ctx.lineTo(s2 * R * 0.82, -R * 2.05);
      ctx.lineTo(s2 * R * 0.18, -R * 1.78);
      ctx.closePath(); ctx.fill();
    }
  }
  if (m.type === "tiger") {
    ctx.strokeStyle = "#5e3a10"; ctx.lineWidth = 6; ctx.lineCap = "round";
    for (var ti = -1; ti <= 1; ti++) {
      ctx.beginPath(); ctx.moveTo(ti * R * 0.45, -R * 1.55);
      ctx.quadraticCurveTo(ti * R * 0.6, -R * 0.95, ti * R * 0.42, -R * 0.45); ctx.stroke();
    }
  }
  if (m.type === "scorpion") {
    ctx.strokeStyle = pal[2]; ctx.lineWidth = 8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-R * 0.8, -R * 0.7);
    ctx.quadraticCurveTo(-R * 1.5, -R * 1.5, -R * 0.9, -R * 1.95); ctx.stroke();
    ctx.fillStyle = "#c0392b";
    ctx.beginPath(); ctx.arc(-R * 0.9, -R * 1.95, 8, 0, Math.PI * 2); ctx.fill();
  }
  // 眼
  var lookX = m.facing === "left" ? -4 : 4;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(R * 0.18 + lookX, -R * 1.12, R * 0.2, 0, Math.PI * 2);
  ctx.arc(R * 0.58 + lookX, -R * 1.12, R * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b2118";
  ctx.beginPath();
  ctx.arc(R * 0.2 + lookX * 1.6, -R * 1.1, R * 0.1, 0, Math.PI * 2);
  ctx.arc(R * 0.6 + lookX * 1.6, -R * 1.1, R * 0.1, 0, Math.PI * 2);
  ctx.fill();
  if (m.aggro) {
    ctx.strokeStyle = "#2b2118"; ctx.lineWidth = 3.6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(R * 0.02 + lookX, -R * 1.42); ctx.lineTo(R * 0.32 + lookX, -R * 1.28);
    ctx.moveTo(R * 0.78 + lookX, -R * 1.42); ctx.lineTo(R * 0.5 + lookX, -R * 1.28);
    ctx.stroke();
  }
  ctx.restore();
  var topY2 = m.y - R * 2.25 - 10 - (m.id % 2) * 12;
  var el2 = m.element && ELEMENTS[m.element] ? " · " + ELEMENTS[m.element].name : "";
  topY2 = drawNameTag(ctx, m.x, topY2, (m.boss ? "頭目 " : "") + m.name + " Lv." + m.lv + el2,
    m.boss ? "#ffd76b" : "#fff3d8", m.isTarget || m.boss) || topY2;
  drawMonsterHp(ctx, m, topY2, time);
}
function drawMonsterHp(ctx, m, topY, time) {
  if (m.stun > 0) drawStunIcon(ctx, m.x, topY - 24, time);
  if (m.hp < m.maxHp || m.isTarget) {
    var w = m.boss ? 110 : m.big ? 78 : 58;
    ctx.fillStyle = "rgba(43,33,24,0.72)";
    rr(ctx, m.x - w / 2, topY + 3, w, 9, 4.5); ctx.fill();
    ctx.fillStyle = m.isTarget ? "#ff7a6b" : "#e5484d";
    if (m.hp > 0) { rr(ctx, m.x - w / 2 + 1.5, topY + 4.5, (w - 3) * Math.max(0, m.hp / m.maxHp), 6, 3); ctx.fill(); }
  }
  if (m.isTarget) {
    ctx.strokeStyle = "rgba(242,209,107,0.95)"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y + 3, (m.boss ? 72 : 52) + Math.sin(time * 5) * 2.5, 17, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (m.chargeState === 1) {
    ctx.fillStyle = "#e5484d";
    ctx.font = "900 26px system-ui,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("!", m.x, topY - 34);
  }
}
function nameColor() {
  if (!char) return "#ffffff";
  if (char.infamy >= 60) return "#ff5a4a";
  if (char.infamy >= 20) return "#ffd76b";
  return "#ffffff";
}
function togglePk() {
  if (!char.pkUnlocked) { showToast("未學識開紅。做第三章去到華清池自然有人教你。", 3200); return; }
  char.pkMode = !char.pkMode;
  if (target && isJianghuPerson(target)) { clearTarget(); autoAtk = false; }
  sfx(char.pkMode ? "fury" : "click");
  showToast(char.pkMode ? "開紅！江湖人唔會自動鎖定，要打邊個自己點選邊個" : "收刀，唔開紅", 3400);
  pushChat("[系統] " + (char.pkMode
    ? "開紅：江湖人唔會自動選擇；要攻擊邊位江湖人，先自己點選佢再撳普攻／放招。殺白名會加惡名。"
    : "關閉開紅。"));
  hudCache = ""; persist(); renderHud(); renderPanel();
}
function spawnAmbush() {
  var spots = [[player.x + 260, player.y - 120], [player.x + 320, player.y + 140]];
  spots.forEach(function (sp, i) {
    var m = monster(900 + i, "jianghu", Math.min(mapW(zone) - 120, sp[0]), Math.max(140, Math.min(mapH(zone) - 140, sp[1])),
      { aggro: true, aggroRange: 9999 });
    monsters.push(m);
  });
  showToast("有蒙面江湖人埋伏！唔開紅打唔到佢哋", 4200);
  pushChat("[江湖] 蒙面江湖人：「華清池嘅路，唔係咁易行！」——開紅後自己點選佢哋先會鎖定（角色面板開紅掣）。");
  sfx("fury");
}

// ===== M5 打造模組：組合／強化／分解／氣運／鐵匠／第四章 =====
var craftOpen = false, craftTab = "enhance", craftGearUid = null, craftStoneId = null;
var craftSocket = 0, craftMsg = "", craftConfirmDecomp = false, craftDragSuppressUntil = 0;
var bagFilter = "all", bagSort = "slot", bagSellWhiteArm = false, bagSellArmUid = null;

function craftGear() {
  if (!char) return null;
  var g = char.gear.filter(function (x) { return x.uid === craftGearUid; })[0];
  if (craftTab === "decompose") {
    // 分解保護：只可以揀未裝備裝備。著緊嘅永遠唔會俾分解頁揀中／顯示／分解；
    // 冇符合篩選嘅未裝備裝備就回 null（中央空狀態、分解掣熄燈）。
    // 唔改 craftGearUid，切返組合／強化仍然係原本揀嗰件。
    var filter = typeof mxCraftSlotFilter !== "undefined" ? mxCraftSlotFilter : "all";
    var pool = char.gear.filter(function (x) {
      return GEAR_DEFS[x.def] && char.equipped[GEAR_DEFS[x.def].slot] !== x.uid &&
        (filter === "all" || GEAR_DEFS[x.def].slot === filter);
    });
    if (g && pool.indexOf(g) >= 0) return g;
    pool.sort(function (a, b) {
      return gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0);
    });
    return pool[0] || null;
  }
  if (g) return g;
  g = equippedGear(char, "weapon") || char.gear[0] || null;
  craftGearUid = g ? g.uid : null;
  return g;
}
function craftQuestText() {
  if (!char || !char.craftQuest) return "";
  var st = char.craftQuest.stage;
  if (st === 1) return "第四章：強化任何裝備到 +3（而家最高 +" + char.craft.maxPlusEver + "）";
  if (st === 2) return "第四章：組合鑲一粒石入裝備（失敗石會碎，裝備冇事）";
  if (st === 3) return "第四章：分解一件唔用嘅裝備（白裝都得）";
  if (st === 4) return "第四章：返蘭州城鐵匠鋪向鐵匠老魯交任務";
  return "";
}
function anyFilledSocket() {
  return char.gear.some(function (g) { return (g.sockets || []).some(Boolean); });
}
function checkCraftQuest() {
  if (!char) return;
  var q = char.craftQuest, advanced = false;
  if (q.stage === 1 && char.craft.maxPlusEver >= 3) {
    q.stage = 2; q.base = char.craft.combineOk; advanced = true;
      showToast("第四章：下一步組合鑲石", 3400);
  }
  if (q.stage === 2 && (char.craft.combineOk > q.base || anyFilledSocket())) {
    // 接任務前分解過都計（同強化 +3、已鑲石一樣，唔使重做）
    q.stage = 3; q.base = char.craft.decompTotal > 0 ? char.craft.decompTotal - 1 : 0; advanced = true;
      showToast("第四章：下一步分解裝備", 3400);
  }
  if (q.stage === 3 && char.craft.decompTotal > q.base) {
    q.stage = 4; advanced = true;
      showToast("第四章：返鐵匠鋪交任務", 3400);
  }
  if (advanced) { sfx("quest"); renderTracker(); }
}
function todayStr() {
  var d = new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function ensureDailyCraft() {
  if (!char.craft.daily) char.craft.daily = { date: "", count: 0, claimed: false };
  if (char.craft.daily.date !== todayStr()) {
    char.craft.daily = { date: todayStr(), count: 0, claimed: false };
  }
  return char.craft.daily;
}
function noteCraftAction() {
  var daily = ensureDailyCraft();
  if (!daily.claimed) daily.count++;
  checkCraftQuest();
}
function afterCraftAttempt(success) {
  char.luck.val = Math.max(0, char.luck.val - 6);
  if (success) char.luck.failStreak = 0;
  else char.luck.failStreak++;
  noteCraftAction();
}
function washLuck(rng) {
  if (!char || dead) return { ok: false, msg: "而家用唔到洗玉。" };
  if (zone === "arena") { showToast("演武場唔可以洗玉。", 2600); return { ok: false, msg: "演武場唔可以洗玉。" }; }
  if (matCount("luck_jade") <= 0) {
    var noMsg = "冇洗玉啦。鐵匠鋪同各商店有得買（260 文），打頭目亦有機會跌。";
    showToast(noMsg, 3200);
    if (craftOpen) { craftMsg = noMsg; renderCraft(); }
    return { ok: false, msg: noMsg };
  }
  addMat("luck_jade", -1);
  var roll = (typeof rng === "number" ? rng : Math.random());
  var gain = roll < 0.8 ? 30 : 8;
  char.luck.val = Math.min(100, char.luck.val + gain);
  char.luck.failStreak = 0;
  sfx("wash");
  var msg = gain >= 30
    ? "洗玉成功！氣運 +" + gain + "，而家 " + Math.floor(char.luck.val) + "（打造成功率 +" + luckBonusPct(char) + "%）。趁熱打鐵！"
    : "洗玉唔多中，氣運 +" + gain + "，而家 " + Math.floor(char.luck.val) + "。";
  pushChat("[打造] " + msg);
  showToast(msg, 3400);
  persist(); renderSkills();
  if (craftOpen) { craftMsg = msg; renderCraft(); }
  return { ok: true, msg: msg, gain: gain };
}
function doEnhance(rng) {
  var g = craftGear();
  function fail(msg) { craftMsg = msg; if (craftOpen) renderCraft(); return { ok: false, msg: msg }; }
  if (!g) return fail("冇裝備可以強化。");
  if (char.level < CRAFT_UNLOCK.enhance)
    return fail("強化要 Lv." + CRAFT_UNLOCK.enhance + " 先解鎖，你而家 Lv." + char.level + "。");
  if ((g.plus || 0) >= 10) return fail(gearDisplayName(g) + " 已經 +10 滿級，唔使再打啦。");
  var stoneId = enhStoneFor(g.plus || 0), cost = enhSilverCost(g.plus || 0);
  var needJade = (g.plus || 0) >= 7;
  if (matCount(stoneId) <= 0)
    return fail("冇" + MAT_DEFS[stoneId].name + "。打怪、交懸賞會跌，鐵匠鋪亦有得買。");
  if (needJade && matCount("jade_shard") <= 0)
    return fail("強化 +" + g.plus + " 要玉屑一粒。分解紫裝有玉屑，華清黃虎亦會跌。");
  if (char.silver < cost)
    return fail("銀兩唔夠，今次要 " + cost + " 文，你得 " + char.silver + " 文。");
  var rb = rateBreakdown(ENH_RATES[g.plus || 0], g);
  addMat(stoneId, -1);
  if (needJade) addMat("jade_shard", -1);
  char.silver -= cost;
  char.craft.enhanceTry++;
  var roll = (typeof rng === "number" ? rng : Math.random()) * 100;
  var success = roll < rb.total;
  var msg;
  if (success) {
    g.plus = (g.plus || 0) + 1;
    char.craft.enhanceOk++;
    char.craft.maxPlusEver = Math.max(char.craft.maxPlusEver, g.plus);
    msg = "強化成功！" + gearDisplayName(g) + "，光芒一閃，屬性上升。（成功率 " + rb.total + "%）";
    sfx("craftOk");
    if (settings.vibration && navigator.vibrate) navigator.vibrate([30, 40, 30]);
    pushChat("[打造] " + msg);
  } else {
    msg = "強化失敗……火花散晒。裝備冇碎、冇跌級，仍然係 " + gearDisplayName(g) +
      "，只損失" + MAT_DEFS[stoneId].name + "同 " + cost + " 文。（成功率 " + rb.total + "%）" +
      (char.luck.failStreak + 1 >= 3 ? "連續失敗三次，氣運已冷——洗玉或者唞吓先。" : "");
    sfx("craftFail");
    if (settings.vibration && navigator.vibrate) navigator.vibrate(50);
    pushChat("[打造] " + msg);
  }
  afterCraftAttempt(success);
  craftMsg = msg;
  hudCache = "";
  persist(); renderHud(); renderSkills();
  if (craftOpen) { renderCraft(); craftFx(success ? "fxOk" : "fxFail"); }
  return { ok: success, msg: msg, rate: rb.total, plus: g.plus };
}
function doCombine(rng) {
  var g = craftGear();
  function fail(msg, rejected) {
    craftMsg = msg; if (craftOpen) renderCraft();
    return { ok: false, msg: msg, rejected: !!rejected };
  }
  if (!g) return fail("冇裝備可以組合。");
  if (char.level < CRAFT_UNLOCK.combine)
    return fail("組合要 Lv." + CRAFT_UNLOCK.combine + " 先解鎖，你而家 Lv." + char.level + "。");
  ensureSockets(g);
  if (craftSocket < 0 || craftSocket >= g.sockets.length) craftSocket = 0;
  if (g.sockets[craftSocket])
    return fail("呢個槽已經鑲咗" + MAT_DEFS[g.sockets[craftSocket]].name + "。要換石先拆出嚟（150 文，石會返背包）。", true);
  if (!craftStoneId) return fail("先喺左邊揀一粒組合石，或者拖粒石入槽。", true);
  var reason = stoneFitReason(craftStoneId, g);
  if (reason) { sfx("hurt"); return fail(reason + "石冇消耗，揀過啱嘅。", true); }
  if (matCount(craftStoneId) <= 0)
    return fail("冇" + MAT_DEFS[craftStoneId].name + "啦。打怪、交懸賞會跌，商店亦有得買。", true);
  var stone = MAT_DEFS[craftStoneId];
  var rb = rateBreakdown(COMBINE_RATES[craftSocket] || 60, g);
  addMat(craftStoneId, -1);
  char.craft.combineTry++;
  var roll = (typeof rng === "number" ? rng : Math.random()) * 100;
  var success = roll < rb.total;
  var msg;
  if (success) {
    g.sockets[craftSocket] = craftStoneId;
    char.craft.combineOk++;
    msg = "組合成功！" + stone.name + "鑲入" + gearDisplayName(g) + "，" +
      STAT_LABELS[stone.stat] + statValText(stone.stat, stone.val) + "。（成功率 " + rb.total + "%）";
    sfx("craftOk");
    if (settings.vibration && navigator.vibrate) navigator.vibrate([30, 40, 30]);
    pushChat("[打造] " + msg);
  } else {
    msg = "組合失敗……「啪」一聲，" + stone.name + "碎咗。裝備" + gearDisplayName(g) +
      "冇事，槽仲係空嘅。（成功率 " + rb.total + "%）" +
      (char.luck.failStreak + 1 >= 3 ? "連續失敗三次，氣運已冷——洗玉或者唞吓先。" : "");
    sfx("stoneBreak");
    if (settings.vibration && navigator.vibrate) navigator.vibrate(60);
    pushChat("[打造] " + msg);
  }
  afterCraftAttempt(success);
  craftMsg = msg;
  hudCache = "";
  persist(); renderHud(); renderSkills();
  if (craftOpen) { renderCraft(); craftFx(success ? "fxOk" : "fxBreak"); }
  return { ok: success, msg: msg, rate: rb.total };
}
function doRemoveStone() {
  var g = craftGear();
  function fail(msg) { craftMsg = msg; if (craftOpen) renderCraft(); return { ok: false, msg: msg }; }
  if (!g) return fail("冇裝備。");
  ensureSockets(g);
  var sid = g.sockets[craftSocket];
  if (!sid) return fail("呢個槽係空嘅，冇石可拆。");
  if (char.silver < 150) return fail("拆石要 150 文，你得 " + char.silver + " 文。");
  char.silver -= 150;
  g.sockets[craftSocket] = null;
  addMat(sid, 1);
  sfx("hammer");
  var msg = "拆出" + MAT_DEFS[sid].name + "，石完整返背包（收費 150 文）。";
  pushChat("[打造] " + msg);
  craftMsg = msg;
  hudCache = "";
  persist(); renderHud();
  if (craftOpen) renderCraft();
  return { ok: true, msg: msg };
}
function doDecompose() {
  var g = craftGear();
  function fail(msg) { craftMsg = msg; if (craftOpen) renderCraft(); return { ok: false, msg: msg }; }
  if (!g) return fail("冇裝備可以分解。");
  if (char.level < CRAFT_UNLOCK.decompose)
    return fail("分解要 Lv." + CRAFT_UNLOCK.decompose + " 先解鎖，你而家 Lv." + char.level + "。");
  var def = GEAR_DEFS[g.def];
  if (char.equipped[def.slot] === g.uid)
    return fail(gearDisplayName(g) + " 著緊喺身，分解唔到。先去背包卸下，或者揀件未裝備嘅。");
  var y = decomposeYield(g);
  var returned = (g.sockets || []).filter(Boolean);
  Object.keys(y).forEach(function (id) { addMat(id, y[id]); });
  returned.forEach(function (sid) { addMat(sid, 1); });
  var name = gearDisplayName(g);
  char.gear = char.gear.filter(function (x) { return x.uid !== g.uid; });
  char.craft.decompTotal++;
  if (craftGearUid === g.uid) craftGearUid = null;
  craftConfirmDecomp = false;
  sfx("hammer");
  var msg = "分解咗" + name + "，得到" + yieldText(y) +
    (returned.length ? "；鑲石彈返出嚟：" + returned.map(function (sid) { return MAT_DEFS[sid].name; }).join("、") : "") + "。";
  pushChat("[打造] " + msg);
  noteCraftAction();
  craftMsg = msg;
  hudCache = "";
  persist(); renderHud();
  if (craftOpen) { renderCraft(); craftFx("fxBreak"); }
  return { ok: true, msg: msg, yield: y };
}
function maybeDropMats(m) {
  var out = [];
  function give(id, n) {
    addMat(id, n);
    out.push(MAT_DEFS[id].name + " ×" + n);
  }
  if (m.boss) {
    give("enh3", 2);
    give(COMBINE_STONE_IDS[Math.floor(Math.random() * COMBINE_STONE_IDS.length)], 1);
    give("jade_shard", 1);
    if (Math.random() < 0.6) give("luck_jade", 1);
    return out;
  }
  var lv = m.lv || 1;
  var enhChance = lv >= 16 ? 0.2 : lv >= 10 ? 0.18 : lv >= 6 ? 0.16 : 0.13;
  if (Math.random() < enhChance) {
    var tierRoll = Math.random();
    var stoneId = lv >= 16 ? (tierRoll < 0.3 ? "enh3" : "enh2")
      : lv >= 10 ? (tierRoll < 0.45 ? "enh2" : "enh1") : "enh1";
    give(stoneId, 1);
  }
  if (Math.random() < (m.big ? 0.11 : 0.07)) {
    give(COMBINE_STONE_IDS[Math.floor(Math.random() * COMBINE_STONE_IDS.length)], 1);
  }
  if (Math.random() < 0.03) give("luck_jade", 1);
  return out;
}
// ---- 打造介面 ----
function openCraft(tab) {
  if (!char || dead) return;
  if (zone === "arena") { showToast("演武場唔可以打造，考完試先。", 3000); return; }
  ensureAudio();
  closeDialogue();
  if (tab) craftTab = tab;
  craftOpen = true;
  craftConfirmDecomp = false;
  var g = craftGear();
  if (g) {
    ensureSockets(g);
    var empty = g.sockets.indexOf(null);
    craftSocket = empty >= 0 ? empty : 0;
  }
  $("craftOverlay").classList.remove("hidden");
  renderCraft();
}
function closeCraft() {
  craftOpen = false;
  $("craftOverlay").classList.add("hidden");
  hudCache = "";
  renderHud(); renderSkills(); renderTracker();
  if (panelOpen) renderPanel();
}
function craftFx(cls) {
  var icon = $("craftBigIcon");
  if (!icon) return;
  icon.classList.remove("fxOk", "fxFail", "fxBreak");
  void icon.offsetWidth;
  icon.classList.add(cls);
}
function luckBarHtml() {
  var cold = luckCold(char);
  return '<div class="craftSecT">氣運 ' + Math.floor(char.luck.val) + " / 100" +
    (cold ? ' · <span style="color:#a9341f">氣運已冷（加成減半）</span>' : "") + "</div>" +
    '<div id="luckTrack"><div id="luckFill" style="width:' + Math.round(char.luck.val) + '%"></div></div>' +
    '<div style="color:var(--dim);font-size:calc(var(--u)*10px);line-height:1.5;margin-top:calc(var(--u)*3px)">' +
    "氣運加成功率 +" + luckBonusPct(char) + "%；每次打造扣 6 點，唔打造會慢慢消退。連續失敗三次氣運已冷。" +
    (char.luck.failStreak ? "而家連續失敗 " + char.luck.failStreak + " 次。" : "") + "</div>";
}
function rateHtml(rb) {
  return '<div id="craftRateLab">成功率（公開）</div><div id="craftRate">' + rb.total + '%</div>' +
    '<div id="craftRateBreak">基礎 ' + rb.base + "% ＋ 氣運 " + rb.luck + "%" +
    (rb.penalty ? ' － 裝備等級高過你 ' + rb.penalty + "%" : "") + " ＝ <b>" + rb.total + "%</b></div>";
}
function renderCraft() {
  if (!char) return;
  Array.prototype.forEach.call(document.querySelectorAll(".craftTab"), function (btn) {
    var tab = btn.getAttribute("data-crafttab");
    btn.setAttribute("aria-pressed", String(tab === craftTab));
    btn.disabled = char.level < CRAFT_UNLOCK[tab];
    btn.textContent = (tab === "combine" ? "組合" : tab === "enhance" ? "強化" : "分解") +
      (char.level < CRAFT_UNLOCK[tab] ? " Lv." + CRAFT_UNLOCK[tab] : "");
  });
  $("craftSilver").textContent = "銀 " + char.silver + " 文 · 氣運 " + Math.floor(char.luck.val);
  var g = craftGear();
  if (g) ensureSockets(g);
  // 左：裝備 + 石（只顯示用得著嘅）
  var left = '<div class="mxCraftGearSec"><div class="craftSecT">' + (craftTab === "decompose" ? "揀裝備分解（已裝備唔顯示）" : "揀裝備") + "</div>" +
    '<div class="mxCraftFilters">' + [["all", "全部"], ["weapon", "武器"], ["armor", "衣甲"], ["shoes", "鞋"], ["head", "頭飾"], ["trinket", "飾物"]].map(function (f) {
      return '<button class="mxCraftFilter" type="button" data-mxcraftslot="' + f[0] + '" aria-pressed="' +
        String((typeof mxCraftSlotFilter !== "undefined" ? mxCraftSlotFilter : "all") === f[0]) + '">' + f[1] + "</button>";
    }).join("") + "</div>";
  var list = char.gear.filter(function (x) {
    return (craftTab !== "decompose" || char.equipped[GEAR_DEFS[x.def].slot] !== x.uid) &&
      (typeof mxCraftSlotFilter === "undefined" || mxCraftSlotFilter === "all" ||
        GEAR_DEFS[x.def].slot === mxCraftSlotFilter);
  }).slice().sort(function (a, b) {
    var ea = char.equipped[GEAR_DEFS[a.def].slot] === a.uid ? 0 : 1;
    var eb = char.equipped[GEAR_DEFS[b.def].slot] === b.uid ? 0 : 1;
    return ea - eb || gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0);
  });
  if (!list.length) left += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
    (craftTab === "decompose" ? "冇未裝備裝備可分解。打怪跌裝，或者去背包卸下唔用嘅。" : "背包冇裝備。") + "</div>";
  list.forEach(function (x) {
    var def = GEAR_DEFS[x.def], q = QUALITY_DEFS[gearQuality(x)];
    var equipped = char.equipped[def.slot] === x.uid;
    left += '<button class="craftItem" type="button" data-craftgear="' + x.uid +
      '" aria-pressed="' + String(g && x.uid === g.uid) + '">' +
      '<span class="ci" style="background:' + def.color + ";border-color:" + q.color + '">' + def.icon + "</span>" +
      '<span class="cm"><span class="cn" style="color:' + q.color + '">' + escapeHtml(gearDisplayName(x)) +
      (equipped ? " · 已裝備" : "") + '</span><span class="cd" style="display:block">' + gearDescFull(x) +
      "</span></span></button>";
  });
  left += '</div><div class="mxCraftMatSec">';
  if (craftTab === "combine") {
    left += '<div class="craftSecT">組合石（撳或者拖入槽）</div>';
    var owned = COMBINE_STONE_IDS.filter(function (id) { return matCount(id) > 0; });
    if (!owned.length) left += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      "未有組合石。打怪、交懸賞會跌；鐵匠鋪同各商店有得買。</div>";
    owned.forEach(function (id) {
      var mdef = MAT_DEFS[id];
      var reason = g ? stoneFitReason(id, g) : null;
      left += '<button class="craftItem craftStoneItem" type="button" data-craftstone="' + id +
        '" aria-pressed="' + String(craftStoneId === id) + '">' +
        '<span class="ci" style="background:' + mdef.color + '">' + mdef.icon + "</span>" +
        '<span class="cm"><span class="cn">' + mdef.name + " · " + STAT_LABELS[mdef.stat] +
        statValText(mdef.stat, mdef.val) + '</span><span class="cd" style="display:block">' +
        (reason ? reason : "啱鑲呢件裝備") + '</span></span><span class="cc">×' + matCount(id) + "</span></button>";
    });
  } else if (craftTab === "enhance") {
    left += '<div class="craftSecT">強化石</div>';
    ["enh1", "enh2", "enh3", "jade_shard", "luck_jade"].forEach(function (id) {
      var mdef = MAT_DEFS[id];
      left += '<div class="craftItem"><span class="ci" style="background:' + mdef.color + '">' + mdef.icon +
        '</span><span class="cm"><span class="cn">' + mdef.name + '</span><span class="cd" style="display:block">' +
        mdef.desc + '</span></span><span class="cc">×' + matCount(id) + "</span></div>";
    });
  } else {
    left += '<div class="craftSecT">分解材料</div>';
    ["iron_scrap", "silk_thread", "jade_shard"].forEach(function (id) {
      var mdef = MAT_DEFS[id];
      left += '<div class="craftItem"><span class="ci" style="background:' + mdef.color + '">' + mdef.icon +
        '</span><span class="cm"><span class="cn">' + mdef.name + '</span><span class="cd" style="display:block">' +
        mdef.desc + '</span></span><span class="cc">×' + matCount(id) + "</span></div>";
    });
  }
  $("craftLeft").innerHTML = left;
  // 中：裝備大圖 + 槽
  var center = "";
  if (g) {
    var def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
    var glow = (g.plus || 0) >= 10 ? " glow10" : (g.plus || 0) >= 7 ? " glow7" : (g.plus || 0) >= 4 ? " glow4" : "";
    center += '<div id="craftBigIcon" class="' + glow.trim() + '" style="background:' + def.color +
      ";border-color:" + q.color + '">' + def.icon +
      ((g.plus || 0) > 0 ? '<span class="plusTag" style="color:' + plusColor(g.plus) + '">+' + g.plus + "</span>" : "") +
      "</div>";
    center += '<div id="craftGearName" style="color:' + q.color + '">' + escapeHtml(gearDisplayName(g)) +
      (char.equipped[def.slot] === g.uid ? " · 已裝備" : "") + "</div>";
    center += '<div id="craftGearDesc">' + gearDescFull(g) +
      (gearCompareText(g) ? "<br>" + gearCompareText(g) : "") + "</div>";
    center += '<div class="mxCraftChips">' + mxChip(mxGearIconName(def), mxGearKeyStat(g)) +
      mxChip("gem", q.name + "裝 Lv." + (def.lv || 1)) +
      mxChip("stone", "槽 " + g.sockets.filter(Boolean).length + "/" + g.sockets.length) +
      ((g.plus || 0) > 0 ? mxChip("plus", "強化 +" + g.plus) : mxChip("plus", "未強化", "dim")) + "</div>";
    center += '<div id="craftSockets">';
    g.sockets.forEach(function (sid, i) {
      var mdef = sid ? MAT_DEFS[sid] : null;
      center += '<button class="socket' + (sid ? " filled" : "") + '" type="button" data-craftsocket="' + i +
        '" aria-pressed="' + String(craftSocket === i) + '" aria-label="鑲槽 ' + (i + 1) +
        (mdef ? "：" + mdef.name : "：空") + '"' +
        (mdef ? ' style="background:' + mdef.color + '"' : "") + ">" +
        (mdef ? mdef.icon : "空") + "<small>" +
        (mdef ? mdef.name : "槽" + (i + 1) + " · " + COMBINE_RATES[i] + "%") + "</small></button>";
    });
    center += "</div>";
    center += '<div style="height:calc(var(--u)*16px)"></div>';
  } else {
    center = '<div id="craftGearDesc">冇裝備揀。</div>';
  }
  $("craftCenter").innerHTML = center;
  // 右：配方／成功率大字／氣運／費用／開始
  var right = "";
  var goLabel = "開始", goDisabled = false, goArmed = false, subBtn = "";
  if (craftTab === "enhance") {
    if (g && (g.plus || 0) < 10) {
      var stoneId = enhStoneFor(g.plus || 0), cost = enhSilverCost(g.plus || 0);
      var rb = rateBreakdown(ENH_RATES[g.plus || 0], g);
      right += rateHtml(rb);
      var before = [], after = [];
      ["atk", "def", "hp", "shield", "mp", "mind", "crit", "elem"].forEach(function (k) {
        var cur = gearStatValue(g, k);
        if (!cur) return;
        var nxt = GEAR_DEFS[g.def][k] * QUALITY_DEFS[gearQuality(g)].mult * enhanceMult((g.plus || 0) + 1);
        var fmt = function (v) { return String(Math.round(v * 10) / 10).replace(/\.0$/, ""); };
        before.push(STAT_LABELS[k] + " " + fmt(cur) + " → " + fmt(nxt));
      });
      if (gearStatValue(g, "speed") || GEAR_DEFS[g.def].slot === "shoes")
        before.push("移速 +" + Math.round(gearStatValue(g, "speed") * 100) + "% → +" +
          Math.round((gearStatValue(g, "speed") + 0.008) * 100) + "%");
      right += '<div id="craftCost">強化 +' + (g.plus || 0) + " → +" + ((g.plus || 0) + 1) + "：" +
        before.join("、") + "<br>費用：" + MAT_DEFS[stoneId].name + " ×1（有 " + matCount(stoneId) + "）" +
        ((g.plus || 0) >= 7 ? "、玉屑 ×1（有 " + matCount("jade_shard") + "）" : "") +
        "、銀 " + cost + " 文<br>失敗唔碎裝、唔跌級，只損失石同銀兩。</div>";
      goLabel = "開始強化";
      goDisabled = matCount(stoneId) <= 0 || char.silver < cost ||
        ((g.plus || 0) >= 7 && matCount("jade_shard") <= 0);
    } else if (g) {
      right += '<div id="craftRateLab">強化</div><div id="craftRate">+10</div>' +
        '<div id="craftRateBreak">已經滿級，江湖罕有。唔使再打啦。</div>';
      goLabel = "已滿級"; goDisabled = true;
    }
  } else if (craftTab === "combine") {
    var socketFilled = g && g.sockets[craftSocket];
    var rb2 = rateBreakdown(COMBINE_RATES[craftSocket] || 60, g);
    right += rateHtml(rb2);
    if (socketFilled) {
      var fm = MAT_DEFS[g.sockets[craftSocket]];
      right += '<div id="craftCost">槽 ' + (craftSocket + 1) + " 鑲咗" + fm.name + "（" +
        STAT_LABELS[fm.stat] + statValText(fm.stat, fm.val) + "）。<br>拆石收費 150 文，石完整返背包。</div>";
      goLabel = "槽已滿"; goDisabled = true;
      subBtn = '<button class="craftSubBtn" type="button" data-removestone="1">拆出鑲石 · 150 文</button>';
    } else if (craftStoneId && MAT_DEFS[craftStoneId]) {
      var sm = MAT_DEFS[craftStoneId];
      var reason2 = g ? stoneFitReason(craftStoneId, g) : null;
      right += '<div id="craftCost">' + sm.name + " → 槽 " + (craftSocket + 1) + "：" +
        STAT_LABELS[sm.stat] + statValText(sm.stat, sm.val) + "（有 " + matCount(craftStoneId) + " 粒）<br>" +
        (reason2 ? '<span style="color:#a9341f">' + reason2 + "</span><br>" : "") +
        "失敗粒石會碎，裝備冇事、槽保持空。</div>";
      goLabel = "開始組合";
      goDisabled = !!reason2 || matCount(craftStoneId) <= 0;
    } else {
      right += '<div id="craftCost">喺左邊揀一粒組合石，或者拖粒石入中間個槽。<br>槽愈後成功率愈低；失敗石碎，裝備冇事。</div>';
      goLabel = "先揀石"; goDisabled = true;
    }
  } else {
    if (g) {
      var y = decomposeYield(g);
      var returned = (g.sockets || []).filter(Boolean);
      right += '<div id="craftRateLab">分解得到</div><div id="craftRate" style="font-size:calc(var(--u)*30px)">' +
        yieldText(y) + "</div>";
      right += '<div id="craftCost">' + QUALITY_DEFS[gearQuality(g)].name + "裝分解" +
        ((g.plus || 0) > 0 ? "（+" + g.plus + " 額外碎鐵 ×" + g.plus + "）" : "") +
        (returned.length ? "<br>鑲石會彈返出嚟：" +
          returned.map(function (sid) { return MAT_DEFS[sid].name; }).join("、") : "") +
        "<br>分解咗就冇得返轉頭，所以要撳兩次確認。</div>";
      goLabel = craftConfirmDecomp ? "確認分解" : "分解";
      goArmed = craftConfirmDecomp;
    } else {
      right += '<div id="craftCost">揀一件未裝備裝備分解。白裝有碎鐵，綠藍有天蠶絲，紫裝有玉屑。</div>';
      goLabel = "先揀裝備"; goDisabled = true;
    }
  }
  right += luckBarHtml();
  right += '<div id="craftBtns">' + subBtn +
    '<button class="craftSubBtn" type="button" data-craftwash="1"' +
    (matCount("luck_jade") > 0 ? "" : " disabled") + ">洗玉加氣運 ×" + matCount("luck_jade") + "</button>" +
    '<button id="craftGo" type="button" class="' + (goArmed ? "armed" : "") + '"' +
    (goDisabled ? " disabled" : "") + ">" + goLabel + "</button></div>";
  $("craftRight").innerHTML = right;
  $("craftMsg").textContent = craftMsg;
}
// 打造介面事件（撳揀 + 拖石入槽）
Array.prototype.forEach.call(document.querySelectorAll(".craftTab"), function (btn) {
  btn.addEventListener("click", function () {
    craftTab = btn.getAttribute("data-crafttab");
    craftConfirmDecomp = false;
    sfx("click");
    craftMsg = "";
    renderCraft();
    document.querySelectorAll("#craftLeft .mxCraftGearList, #craftLeft .mxCraftMatList, " +
      "#craftCenter, #craftRight .mxCraftRightScroll")
      .forEach(function (el) { el.scrollTop = 0; });
  });
});
$("craftClose").addEventListener("click", function () { sfx("click"); closeCraft(); });
$("craftOverlay").addEventListener("click", function (e) {
  if (Date.now() < craftDragSuppressUntil) return;
  var gearBtn = e.target.closest ? e.target.closest("[data-craftgear]") : null;
  if (gearBtn) {
    craftGearUid = gearBtn.getAttribute("data-craftgear");
    craftConfirmDecomp = false;
    var g = craftGear();
    if (g) { ensureSockets(g); var empty = g.sockets.indexOf(null); craftSocket = empty >= 0 ? empty : 0; }
    sfx("click"); renderCraft(); return;
  }
  var stoneBtn = e.target.closest ? e.target.closest("[data-craftstone]") : null;
  if (stoneBtn) {
    craftStoneId = stoneBtn.getAttribute("data-craftstone");
    var g2 = craftGear();
    var reason = g2 ? stoneFitReason(craftStoneId, g2) : null;
    craftMsg = reason ? reason + "石冇消耗。" :
      "揀咗" + MAT_DEFS[craftStoneId].name + "，睇清楚成功率，撳「開始組合」。";
    sfx("click"); renderCraft(); return;
  }
  var socketBtn = e.target.closest ? e.target.closest("[data-craftsocket]") : null;
  if (socketBtn) {
    craftSocket = Number(socketBtn.getAttribute("data-craftsocket")) || 0;
    var g3 = craftGear();
    if (g3 && g3.sockets[craftSocket]) {
      var fm = MAT_DEFS[g3.sockets[craftSocket]];
      craftMsg = "槽 " + (craftSocket + 1) + "：" + fm.name + "（" + STAT_LABELS[fm.stat] +
        statValText(fm.stat, fm.val) + "）。拆出要 150 文。";
    }
    sfx("click"); renderCraft(); return;
  }
  if (e.target.closest && e.target.closest("[data-craftwash]")) { washLuck(); return; }
  if (e.target.closest && e.target.closest("[data-removestone]")) { doRemoveStone(); return; }
  if (e.target.id === "craftGo") {
    ensureAudio();
    if (craftTab === "enhance") doEnhance();
    else if (craftTab === "combine") doCombine();
    else if (!craftConfirmDecomp) {
      craftConfirmDecomp = true;
      var g4 = craftGear();
      craftMsg = g4 ? "真係分解" + gearDisplayName(g4) + "？得到" + yieldText(decomposeYield(g4)) +
        "。再撳「確認分解」先會分解。" : "先揀裝備。";
      sfx("click"); renderCraft();
    } else doDecompose();
  }
});
// 拖石入槽（手指拖；錯槽彈返講原因）
(function () {
  var drag = null;
  $("craftOverlay").addEventListener("pointerdown", function (e) {
    var stoneBtn = e.target.closest ? e.target.closest("[data-craftstone]") : null;
    if (!stoneBtn) return;
    drag = { id: stoneBtn.getAttribute("data-craftstone"), x0: e.clientX, y0: e.clientY, ghost: null };
  });
  $("craftOverlay").addEventListener("pointermove", function (e) {
    if (!drag) return;
    if (!drag.ghost && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 10) {
      var mdef = MAT_DEFS[drag.id];
      drag.ghost = document.createElement("div");
      drag.ghost.className = "dragGhost";
      drag.ghost.style.background = mdef.color;
      drag.ghost.textContent = mdef.icon;
      document.body.appendChild(drag.ghost);
    }
    if (drag.ghost) {
      drag.ghost.style.left = e.clientX + "px";
      drag.ghost.style.top = e.clientY + "px";
    }
  });
  function endDrag(e) {
    if (!drag) return;
    if (e.type === "pointercancel") { // 捲動接管咗手勢，唔當放石
      if (drag.ghost) drag.ghost.remove();
      drag = null;
      return;
    }
    var wasDrag = !!drag.ghost;
    if (drag.ghost) drag.ghost.remove();
    if (wasDrag) {
      craftDragSuppressUntil = Date.now() + 350;
      var el = document.elementFromPoint(e.clientX, e.clientY);
      var socketBtn = el && el.closest ? el.closest("[data-craftsocket]") : null;
      craftStoneId = drag.id;
      if (socketBtn) {
        craftSocket = Number(socketBtn.getAttribute("data-craftsocket")) || 0;
        var g = craftGear();
        var reason = g ? stoneFitReason(craftStoneId, g) : null;
        if (g && g.sockets[craftSocket]) reason = "呢個槽已經有石，拆出先鑲得新嘅。";
        craftMsg = reason ? reason + "石彈返背包，冇消耗。" :
          MAT_DEFS[craftStoneId].name + "放入槽 " + (craftSocket + 1) + "，睇清楚成功率，撳「開始組合」。";
        sfx(reason ? "hurt" : "click");
      } else {
        craftMsg = "揀咗" + MAT_DEFS[craftStoneId].name + "。拖入中間個槽，或者直接撳「開始組合」。";
      }
      renderCraft();
    }
    drag = null;
  }
  $("craftOverlay").addEventListener("pointerup", endDrag);
  $("craftOverlay").addEventListener("pointercancel", endDrag);
})();
// ---- 鐵匠對白／買石／每日懸賞／第四章 ----
function smithStones() {
  var shop = shopDefForZone(zone);
  var base = ["enh1", "enh2", "luck_jade", "st_atk", "st_def", "st_hp", "st_str", "st_agi"];
  (shop.stones || []).forEach(function (id) { if (base.indexOf(id) < 0) base.push(id); });
  return base;
}
function talkSmith(name, note) {
  if (!char || dead) return;
  var daily = ensureDailyCraft();
  var q = char.craftQuest;
  var opts = [
    { label: "打開打造（組合／強化／分解）", fn: function () { openCraft(); } },
    { label: "買石頭", fn: function () { openSmithShop(name, ""); } }
  ];
  if (daily.claimed) {
    opts.push({ label: "每日打造懸賞 · 今日已領", disabled: true, fn: function () {} });
  } else if (daily.count >= 3) {
    opts.push({ label: "交每日打造懸賞 · 領獎勵", fn: function () { claimDailyCraft(name); } });
  } else {
    opts.push({ label: "每日打造懸賞（" + daily.count + "/3）", fn: function () {
      talkSmith(name, "今日打造任意三次（強化、組合、分解都計，失敗都計），返嚟領 600 文加石。");
    } });
  }
  if (q.stage === 0 && char.level >= 10) {
    opts.push({ label: "第四章：學打造", fn: function () { acceptCraftQuest(name); } });
  } else if (q.stage >= 1 && q.stage <= 3) {
    opts.push({ label: "第四章進度", fn: function () { talkSmith(name, craftQuestText() + "。做完返嚟搵我。"); } });
  } else if (q.stage === 4) {
    opts.push({ label: "交第四章 · 領獎勵", fn: function () { finishCraftQuest(name); } });
  }
  opts.push({ label: "告辭", ghost: true, fn: closeDialogue });
  var lines = FLAVOUR["鐵匠老魯"] || ["打造唔使驚，成功率寫到明。"];
  var idx = npcTalkCounts[name] || 0;
  npcTalkCounts[name] = idx + 1;
  openDialogue(name,
    (note ? note + " " : "") + lines[idx % lines.length] +
    " 你而家氣運 " + Math.floor(char.luck.val) + "，銀 " + char.silver + " 文。" +
    (char.level < CRAFT_UNLOCK.combine ? "組合 Lv.8、強化 Lv.10、分解 Lv.12 解鎖，你仲差啲等級。" : ""),
    opts);
}
function openSmithShop(name, note) {
  var opts = smithStones().map(function (mid) {
    var mdef = MAT_DEFS[mid];
    return {
      label: "買" + mdef.name + " · " + mdef.price + " 文（有 " + matCount(mid) + "）",
      disabled: char.silver < mdef.price,
      fn: function () {
        if (char.silver < mdef.price) { sfx("hurt"); openSmithShop(name, "銀兩唔夠。"); return; }
        char.silver -= mdef.price;
        addMat(mid, 1);
        sfx("coin");
        pushChat("[背包] 買咗" + mdef.name + " ×1（而家 " + matCount(mid) + " 粒）。");
        persist(); renderHud(); renderSkills();
        openSmithShop(name, mdef.name + "收好。" + mdef.desc);
      }
    };
  });
  opts.push({ label: "返去", ghost: true, fn: function () { talkSmith(name); } });
  openDialogue(name, (note ? note + " " : "") + "石頭明碼實價。你有 " + char.silver + " 文。", opts);
}
function claimDailyCraft(name) {
  var daily = ensureDailyCraft();
  if (daily.claimed || daily.count < 3) { talkSmith(name, "未做夠三次打造。"); return; }
  daily.claimed = true;
  char.silver += 600;
  var stoneId = char.level >= 18 ? "enh3" : char.level >= 12 ? "enh2" : "enh1";
  addMat(stoneId, 2);
  addMat("luck_jade", 1);
  gainExp(150);
  sfx("quest");
  pushChat("[打造] 每日打造懸賞完成，得到 600 文、" + MAT_DEFS[stoneId].name + " ×2、洗玉 ×1、經驗 150。");
  persist(); renderHud(); renderSkills();
  talkSmith(name, "好手勢！600 文、" + MAT_DEFS[stoneId].name + "兩粒、洗玉一粒，收好。聽日再嚟。");
}
function acceptCraftQuest(name) {
  char.craftQuest.stage = 1;
  char.craftQuest.base = 0;
  addMat("enh1", 3);
  addMat("st_atk", 1);
  addMat("st_def", 1);
  sfx("quest");
  pushChat("[任務] 第四章開始。老魯送咗初級強化石 ×3、逆根石 ×1、玄玉 ×1。");
  checkCraftQuest();
  persist(); renderTracker(); renderSkills();
  openDialogue(name,
    "第四章，學打造。記住三句：組合會碎石、強化唔碎裝、成功率公開。呢度三粒初級強化石、一粒逆根石、一粒玄玉送你。" +
    "第一步：強化任何一件裝備到 +3（著緊嗰件都得，失敗唔跌級）。之後鑲一粒石、分解一件裝備，返嚟交任務。",
    [{ label: "打開打造", fn: function () { openCraft("enhance"); } },
     { label: "遲啲先", ghost: true, fn: closeDialogue }]);
}
function finishCraftQuest(name) {
  char.craftQuest.stage = 5;
  char.silver += 1500;
  char.skillPoints += 40;
  addMat("enh2", 3);
  addMat("luck_jade", 2);
  gainExp(800);
  sfx("quest");
  pushChat("[任務] 第四章完成！得到 1500 文、技能點 40、中級強化石 ×3、洗玉 ×2、經驗 800。");
  persist(); renderHud(); renderTracker(); renderSkills();
  openDialogue(name,
    "好！強化、鑲石、分解都識晒。記住：氣運高先落手，連續失敗三次就洗玉或者唞吓；紫裝分解有玉屑，強化高段要用。" +
    "每日打造三次有懸賞，唔好浪費。之後套裝、+10，就係你自己嘅江湖啦。",
    [{ label: "多謝師傅", fn: closeDialogue }]);
}

// ===== M6 乙內容運行模組：隊伍四陣／開紅江湖人／比武排名／第五章／自動輔助 =====
// 人手為主：自動導航／自動戰鬥只係可選輔助，限野外普通練功；
// 演武、比武、Boss、開紅一律停用，推搖桿即刻取消（大綱拍板）。
var COMPANION_DEFS = [
  { id: "atie", name: "阿鐵", weapon: "blade", role: "dmg", robe: "#6e4a2f", sash: "#c0392b", cost: 1500, lvReq: 15, element: "metal", desc: "刀客，攻守均衡" },
  { id: "qingyi", name: "青衣", weapon: "sword", role: "dmg", robe: "#31556e", sash: "#f6ecd2", cost: 1800, lvReq: 16, element: "water", desc: "劍客，攻速快" },
  { id: "changqiang", name: "長槍趙", weapon: "spear", role: "tank", robe: "#7a3b2e", sash: "#f2d16b", cost: 2200, lvReq: 18, element: "earth", desc: "槍客，血厚頂怪" },
  { id: "tiequan", name: "鐵拳嫂", weapon: "fist", role: "dmg", robe: "#c97b2d", sash: "#8c2b21", cost: 2200, lvReq: 18, element: "fire", desc: "拳師，亂拳打死老師傅" },
  { id: "xiaoyan", name: "小燕", weapon: "bow", role: "dmg", robe: "#4a7a3a", sash: "#f6ecd2", cost: 2600, lvReq: 20, element: "wood", desc: "弓手，遠程支援" },
  { id: "wuying", name: "無影", weapon: "dart", role: "dmg", robe: "#3a3a44", sash: "#c0392b", cost: 3000, lvReq: 22, element: "metal", desc: "暗器手，出手無影" },
  { id: "suwen", name: "素問", weapon: "sword", role: "heal", robe: "#e8e0c8", sash: "#2e7d74", cost: 3200, lvReq: 20, element: "wood", desc: "醫者，治療全隊" },
  { id: "xuanseng", name: "玄僧", weapon: "fist", role: "tank", robe: "#c97b2d", sash: "#8c2b21", cost: 3800, lvReq: 24, element: "earth", desc: "武僧，金鐘護體頂前排" }
];
function companionDef(id) {
if (typeof COMPANION_DEFS === "undefined") return { id: id};
for (var i = 0; i < COMPANION_DEFS.length; i++) if (COMPANION_DEFS[i].id === id) return COMPANION_DEFS[i];
return null;
}
function companionGearName(member) {
return member.lv >= 55? "渤海裝": member.lv >= 48? "泰山裝": member.lv >= 42? "開封裝"
: member.lv >= 36? "龍門裝": member.lv >= 28? "秦陵裝": member.lv >= 20? "黃河裝": "江湖裝";
}
// batch3b-6：全部陣法改三人版（你 + 最多2位出戰隊友），加成補償人少咗
var FORMATION_DEFS = [
  { id: "snake", name: "一字長蛇陣", icon: "蛇", desc: "三人一列，你企陣頭兩隊友跟尾 · 全隊攻擊 +20%", bonus: { atk: 0.2 } },
  { id: "four", name: "四象陣", icon: "象", desc: "兩翼護法左右夾護 · 防禦 +22、護體上限 +22%", bonus: { def: 22, shield: 0.22 } },
  { id: "bagua", name: "八卦陣", icon: "卦", desc: "三才定陰陽，隊友企你身後兩儀位 · 會心 +7%、內力回復加快", bonus: { crit: 0.07, mpRegen: 3.2 } },
  { id: "yan", name: "雁行陣", icon: "雁", desc: "人字雁行，你係雁頭 · 移速 +16%、攻擊 +10%", bonus: { speed: 0.16, atk: 0.1 } }
];
function formationDef(id) {
  for (var i = 0; i < FORMATION_DEFS.length; i++) if (FORMATION_DEFS[i].id === id) return FORMATION_DEFS[i];
  return FORMATION_DEFS[0];
}
var RIVAL_DEFS = [
  { name: "快刀阿九", weapon: "blade", lv: 18, robe: "#6e4a2f" },
  { name: "青衫劍客", weapon: "sword", lv: 21, robe: "#31556e" },
  { name: "槍挑三關", weapon: "spear", lv: 24, robe: "#7a3b2e" },
  { name: "鐵拳無敵", weapon: "fist", lv: 27, robe: "#c97b2d" },
  { name: "百步穿楊", weapon: "bow", lv: 30, robe: "#4a7a3a" },
  { name: "千手觀音", weapon: "dart", lv: 32, robe: "#7a3b6e" },
  { name: "火雲邪神", weapon: "fist", lv: 35, robe: "#8c2b21" },
  { name: "中原第一劍", weapon: "sword", lv: 38, robe: "#2b2118" },
  { name: "開封府捕頭", weapon: "blade", lv: 42, robe: "#31556e" },
  { name: "泰山封禪客", weapon: "spear", lv: 47, robe: "#5a6e4a" },
  { name: "渤海潮生俠", weapon: "sword", lv: 52, robe: "#2e6e8a" }
];
var partyRuntime = { members: {}, guards: [], heroesSpawned: {}, formationCd: 0,
  duelChatT: 6, hunterT: 70, trapCd: 0, slowT: 0, autoCastCd: 0, guardWarned: false };
var duelState = null;

function m6() {
  if (!char.m6) char.m6 = {};
  var m = char.m6;
  if (!Array.isArray(m.party)) m.party = [];
  // batch3b-6 三人隊：出戰最多2位（連你3/3），超額轉後備唔刪資料
  var actN = 0;
  m.party.forEach(function (mem) {
    if (mem.active === undefined) mem.active = actN < 2;
    if (mem.active) { actN++; if (actN > 2) mem.active = false; }
  });
  if (!m.formation) m.formation = "snake";
  if (!m.order) m.order = "follow";
  if (!m.duel) m.duel = { rank: 0, wins: 0, losses: 0, streak: 0 };
  m.ch5 = Math.max(0, Math.floor(Number(m.ch5) || 0));
  m.ch5Kills = Math.max(0, Math.floor(Number(m.ch5Kills) || 0));
  m.pkKills = Math.max(0, Math.floor(Number(m.pkKills) || 0));
  return m;
}
function activeParty() { return m6().party.filter(function (mem) { return mem.active; }); }
function benchParty() { return m6().party.filter(function (mem) { return !mem.active; }); }
function toggleCompanionActive(id) {
  var m = m6(), def = companionDef(id);
  var mem = m.party.filter(function (p) { return p.id === id; })[0];
  if (!mem || !def) return;
  if (mem.active) {
    mem.active = false;
    delete partyRuntime.members[id];
    pushChat("[隊伍] " + def.name + "落後備，出戰 " + (activeParty().length + 1) + "/3 人。");
    showToast(def.name + "落後備", 2600);
  } else {
    if (activeParty().length >= 2) {
      showToast("出戰已滿 3/3（連你）：先叫一位出戰隊友落後備，先換" + def.name + "上陣", 3600);
      return;
    }
    mem.active = true;
    ensurePartyRuntime();
    var rt = partyRuntime.members[id];
    if (rt) { rt.x = player.x - 70; rt.y = player.y + 50; rt.hp = companionMaxHp(mem); }
    pushChat("[隊伍] " + def.name + "上陣出戰，出戰 " + (activeParty().length + 1) + "/3 人。");
    showToast(def.name + "上陣！出戰 " + (activeParty().length + 1) + "/3", 3000);
  }
  sfx("click");
  persist(); hudCache = ""; renderHud();
  if (panelOpen) renderPanel();
}
function companionMaxHp(member) {
  var def = companionDef(member.id);
   // batch3b-6 三人隊補償：隊友血量 ×1.35
   return Math.round((240 + member.lv * 40) * (1 + Math.max(0, member.lv - 40) * 0.025) * 1.35 *
(def && def.role === "tank"? 1.45: def && def.role === "heal"? 0.85: 1));
}
function companionAtk(member) {
  var def = companionDef(member.id);
   // batch3b-6 三人隊補償：隊友攻擊 ×1.6（由五位隊友收做兩位出戰）
   return (20 + member.lv * 4.2) * (1 + Math.max(0, member.lv - 40) * 0.022) * 1.6 *
(def && def.role === "heal"? 0.45: def && def.role === "tank"? 0.8: 1.05);
}
function ensurePartyRuntime() {
  if (!char) return;
  var seen = {};
  activeParty().forEach(function (member, i) {
    seen[member.id] = true;
    if (!partyRuntime.members[member.id]) {
      partyRuntime.members[member.id] = {
        x: player.x - 70 - i * 46, y: player.y + 40 + (i % 2) * 36,
        hp: companionMaxHp(member), phase: i * 1.9, facing: "up", moving: false,
        atkCd: 0.5 + i * 0.2, healCd: 2, downT: 0
      };
    }
  });
  Object.keys(partyRuntime.members).forEach(function (id) {
    if (!seen[id]) delete partyRuntime.members[id];
  });
}
function recruitCompanion(id) {
  var def = companionDef(id), m = m6();
  if (!def) return false;
  if (m.party.some(function (p) { return p.id === id; })) { showToast(def.name + "已經喺隊入面"); return false; }
  if (m.party.length >= 5) { showToast("名冊滿咗（出戰2位＋後備3位）：叫一位離隊先招募新人", 3400); return false; }
  if (char.level < def.lvReq) { showToast("要 Lv." + def.lvReq + " 先請得郁" + def.name, 3200); return false; }
  if (char.silver < def.cost) { showToast("銀兩唔夠，請" + def.name + "要 " + def.cost + " 文", 3200); return false; }
  char.silver -= def.cost;
  var goActive = activeParty().length < 2;
  m.party.push({ id: id, lv: Math.max(def.lvReq, char.level - 2), exp: 0, active: goActive });
  ensurePartyRuntime();
  sfx("quest");
  pushChat("[隊伍] " + def.name + "（" + WEAPON_TYPES[def.weapon].name + "）加入" +
    (goActive ? "出戰" : "後備") + "。出戰 " + (activeParty().length + 1) +
    "/3 人（連你），企啱陣位先有陣法加成。" +
    (goActive ? "" : "去隊伍頁「隊友」換佢上陣。"));
  showToast(def.name + (goActive ? "加入出戰！" : "加入後備（出戰已滿 3/3）"), 3400);
  if (m.ch5 === 2) m6Ch5Advance(3, "隊友有啦。開隊伍面板揀陣法，企入陣位攞加成。");
  persist(); renderHud(); renderTracker();
  if (panelOpen) renderPanel();
  return true;
}
function dismissCompanion(id) {
  var m = m6(), def = companionDef(id);
  var wasActive = m.party.some(function (p) { return p.id === id && p.active; });
  m.party = m.party.filter(function (p) { return p.id !== id; });
  delete partyRuntime.members[id];
  pushChat("[隊伍] " + (def ? def.name : id) + "離隊，江湖再見。");
  if (wasActive && benchParty().length) {
    var up = benchParty()[0];
    up.active = true;
    ensurePartyRuntime();
    var upDef = companionDef(up.id);
    pushChat("[隊伍] 後備" + (upDef ? upDef.name : up.id) + "自動補上出戰，出戰 " +
      (activeParty().length + 1) + "/3 人。唔啱去隊伍頁換人。");
    showToast((upDef ? upDef.name : "") + "補上出戰", 3200);
  }
  persist();
  if (panelOpen) renderPanel();
}
function setFormation(id) {
  var m = m6();
  if (partyRuntime.formationCd > 0) {
    showToast("陣法切換冷卻中，仲有 " + Math.ceil(partyRuntime.formationCd) + " 秒", 2400);
    return;
  }
   if (m.formation === id) return;
var fdef0 = formationDef(id);
if (fdef0.lvReq && char.level < fdef0.lvReq) {
showToast(fdef0.name + "要 Lv." + fdef0.lvReq + " 先解鎖", 3200);
return;
}
m.formation = id;
  partyRuntime.formationCd = 8;
  sfx("gong");
  var def = formationDef(id);
  showToast("變陣：" + def.name + "（" + def.desc + "，企入陣位先生效）", 3600);
  pushChat("[陣法] 全隊變" + def.name + "：" + def.desc + "。隊友企入地上陣位圈先有加成。");
  persist();
  if (panelOpen) renderPanel();
}
function setOrder(order) {
  m6().order = order;
  var label = order === "attack" ? "攻擊" : order === "stay" ? "待命" : "跟隨";
  showToast("隊伍指令：" + label, 2400);
  var reply = { attack: "收到！我哋主動搵怪打，江湖人唔會亂掂。", stay: "收到，我哋喺度待命，唔走遠。",
    follow: "收到，跟實你，企返陣位。" }[order] || "收到。";
  var firstMate = activeParty().length ? companionDef(activeParty()[0].id) : null;
  pushChat("[隊伍] 指令改為「" + label + "」。" + (firstMate ? firstMate.name + "：「" + reply + "」" : ""));
  if (firstMate && partyRuntime.members[firstMate.id]) {
    var frt = partyRuntime.members[firstMate.id];
    addFloater(frt.x, frt.y - 96, label + "！", "#b8e6a8", 19);
  }
  persist();
  if (panelOpen) renderPanel();
}
function facingVec() {
  return { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[player.facing] || [0, -1];
}
function formationSlots() {
  // batch3b-6 三人陣位：你係陣眼，兩位出戰隊友各企一個陣位（跟你面向轉）
  var m = m6(), fv = facingVec(), bx = -fv[0], by = -fv[1], px = -fv[1], py = fv[0];
  // [前後, 左右]：正前後=身後距離，左右=橫向偏移
  var OFF = {
    snake:    [[82, -16], [148, 16]],     // 一字長蛇：身後排成一列
    four:     [[26, -118], [26, 118]],    // 四象：兩翼護法左右夾護
    bagua:    [[76, -96], [76, 96]],      // 八卦：身後兩儀位
    yan:      [[88, -94], [88, 94]],      // 雁行：人字兩翼
    tiangang: [[-92, -74], [-92, 74]],    // 天罡：雙鋒在前
    dizai:    [[14, -82], [14, 82]],      // 地載：貼身護駕
    fenghou:  [[44, -138], [44, 138]],    // 風后：大雁展翅
    huolin:   [[-98, 0], [98, 0]]         // 火麟：一前一後夾擊
  };
  var offs = OFF[m.formation] || OFF.snake;
  return activeParty().map(function (member, i) {
    var o = offs[i] || offs[offs.length - 1];
    return { id: member.id,
      x: player.x + bx * o[0] + px * o[1],
      y: player.y + by * o[0] + py * o[1] };
  });
}
function formationStatus() {
  if (!char || !char.m6 || !Array.isArray(char.m6.party) || !activeParty().length) {
    return { active: false, frac: 0, inPos: 0, alive: 0, bonus: {} };
  }
  ensurePartyRuntime();
  var slots = formationSlots(), inPos = 0, alive = 0;
  activeParty().forEach(function (member) {
    var rt = partyRuntime.members[member.id];
    if (!rt || rt.hp <= 0) return;
    alive++;
    var slot = slots.filter(function (s) { return s.id === member.id; })[0];
    if (slot && Math.hypot(rt.x - slot.x, rt.y - slot.y) < 78) inPos++;
  });
  // 三人版條件：一位隊友企啱位半效，兩位企啱全效（frac 按比例）
  var frac = alive ? inPos / alive : 0;
  var active = alive > 0 && inPos >= 1 && zone !== "arena";
  var base = formationDef(char.m6.formation).bonus, bonus = {};
  if (active) Object.keys(base).forEach(function (k) { bonus[k] = base[k] * frac; });
  return { active: active, frac: frac, inPos: inPos, alive: alive, bonus: bonus };
}
function formationBonus(c) {
  if (!c || c !== char || typeof partyRuntime === "undefined") return {};
  return formationStatus().bonus;
}
function gainCompanionExp(n) {
  var m = m6();
  m.party.forEach(function (member) {
    var rt = partyRuntime.members[member.id];
    if (member.active && rt && rt.hp <= 0) return;
    member.exp += member.active ? n : Math.ceil(n / 2); // 後備都有半經驗，換人唔甩級
    var need = 120 + member.lv * 45;
    while (member.lv < 60 && member.exp >= need) {
      member.exp -= need; member.lv++;
      need = 120 + member.lv * 45;
      var def = companionDef(member.id);
      pushChat("[隊伍] " + (def ? def.name : member.id) + "升到 Lv." + member.lv + "。");
      if (rt) rt.hp = companionMaxHp(member);
    }
  });
}


// ---- 開紅江湖人（模擬俠客：會還手、放招、逃走、叫同伴）----
var HERO_SPOTS = {
  wild: [["刀疤客", "blade", 12, "#6e4a2f", 1360, 600], ["飛燕女俠", "dart", 13, "#c9557a", 1850, 980]],
  yumen: [["沙漠孤狼", "blade", 14, "#8a5a34", 1550, 620], ["玉門劍客", "sword", 15, "#31556e", 1900, 1100]],
  mingsha: [["泉邊俠客", "spear", 15, "#2e7d74", 1400, 950], ["夜行人", "dart", 16, "#3a3a44", 1900, 700]],
  taer: [["雪山飛狐", "sword", 17, "#e8e0c8", 1500, 700], ["金剛僧", "fist", 18, "#c97b2d", 1900, 1100]],
  huaqing: [["溫泉劍客", "sword", 19, "#7a3b4f", 1450, 900], ["花間俠", "bow", 20, "#d96a8a", 1950, 800]],
  zhengzhou: [["鄭州豪客", "blade", 21, "#31556e", 2050, 800]],
  huanghe: [["河上漂", "spear", 22, "#2e6e8a", 1500, 800], ["黃河女俠", "sword", 23, "#3a7ca5", 1850, 1200]],
  qinling: [["摸金校尉", "dart", 27, "#4a4a5a", 1450, 900], ["守陵劍客", "sword", 28, "#6e3822", 1950, 750]],
  longmen: [["龍門刀客首領", "blade", 34, "#8c2b21", 1500, 900], ["石窟俠僧", "fist", 35, "#c97b2d", 2000, 800]]
};
function spawnHero(spot, idx, opts) {
  opts = opts || {};
  var name = spot[0], weapon = spot[1], lv = spot[2];
  var hp = Math.round((650 + lv * 78) * (1 + Math.max(0, lv - 25) * 0.04)), atk = Math.round((26 + lv * 2.1) * (1 + Math.max(0, lv - 25) * 0.015));
  var m = monster(5000 + idx, "hero", spot[4], spot[5], {
    name: name, lv: lv, hp: hp, atk: atk, aggroRange: opts.aggro ? 9999 : 0,
    aggro: !!opts.aggro, behavior: (weapon === "bow" || weapon === "dart") ? "ranged" : "human",
    speed: 148 + (idx % 3) * 8, element: ["metal", "wood", "water", "fire", "earth"][idx % 5]
  });
  m.hero = true; m.weapon = weapon; m.robe = spot[3];
  m.heroSkillCd = 4 + idx; m.calledAllies = false; m.infamyValue = opts.infamyValue || 30;
  return m;
}
function m6EnsureHeroes(z) {
  z = z || zone;
  if (!HERO_SPOTS[z] || partyRuntime.heroesSpawned[z]) return;
  partyRuntime.heroesSpawned[z] = true;
  var list = (z === zone) ? monsters : monstersForZone(z);
  HERO_SPOTS[z].forEach(function (spot, i) {
    if (!list.some(function (m) { return m.hero && m.name === spot[0]; })) {
      list.push(spawnHero(spot, i + (MAP_DEFS[z] ? MAP_DEFS[z].route * 10 : 0)));
    }
  });
}
function washName(useItem) {
  if (char.infamy <= 0) { showToast("你而家白名，唔使洗名"); return false; }
  if (useItem) {
    if (matCount("wash_name") <= 0) { showToast("冇洗名丹，鄭州兵器商有得買（800 文）", 3200); return false; }
    addMat("wash_name", -1);
    char.infamy = Math.max(0, char.infamy - 40);
    sfx("quest");
    pushChat("[系統] 服下洗名丹，惡名 -40，而家 " + Math.floor(char.infamy) +
      (char.infamy >= 60 ? "（仲係紅名）" : char.infamy >= 20 ? "（黃名）" : "（白名）") + "。");
    showToast("惡名降到 " + Math.floor(char.infamy), 3200);
  }
  hudCache = ""; persist(); renderHud();
  if (panelOpen) renderPanel();
  m6CheckWashStage();
  return true;
}
function m6CheckWashStage() {
  var m = m6();
  if (m.ch5 === 12 && char.infamy < 20) {
    m6Ch5Advance(13, "名洗乾淨啦。返鄭州府衙向知府交第五章。");
  }
}
function m6DeathDrop() {
  // 紅名死亡風險：跌一件未裝備裝備或者材料；黃名細機率跌材料
  if (!char || char.infamy < 20) return "";
  var red = char.infamy >= 60;
  if (!red && Math.random() > 0.3) return "";
  var unequipped = char.gear.filter(function (g) {
    return char.equipped[GEAR_DEFS[g.def].slot] !== g.uid;
  });
  if (red && unequipped.length && Math.random() < 0.75) {
    var g = unequipped[Math.floor(Math.random() * unequipped.length)];
    char.gear = char.gear.filter(function (x) { return x.uid !== g.uid; });
    pushChat("[江湖] 紅名死亡，跌咗" + gearDisplayName(g) + "俾人執走！");
    return "紅名跌裝：" + gearDisplayName(g) + "冇咗。";
  }
  var matIds = Object.keys(char.mats || {}).filter(function (id) { return matCount(id) > 0; });
  if (matIds.length) {
    var mid = matIds[Math.floor(Math.random() * matIds.length)];
    var lost = Math.min(matCount(mid), red ? 3 : 1);
    addMat(mid, -lost);
    pushChat("[江湖] " + (red ? "紅" : "黃") + "名死亡，跌咗" + MAT_DEFS[mid].name + " ×" + lost + "。");
    return "跌咗" + MAT_DEFS[mid].name + " ×" + lost + "。";
  }
  return "";
}
function m6ShopRefused(npcName) {
  if (char && char.infamy >= 60 && isSafeHere()) {
    openDialogue(npcName,
      "紅名客官……官府有令，唔敢做你生意。去洗名啦：洗名丹或者鄭州知府俾錢洗，惡名低過 60 先再嚟。",
      [{ label: "知道啦", fn: closeDialogue }]);
    pushChat("[江湖] 紅名入城，商店拒絕交易，捕快隨時到。");
    return true;
  }
  return false;
}
// ---- 比武（擂台三局兩勝，唔跌裝、唔加惡名）----
function rivalUnlocked(i) {
  var d = m6().duel;
  return i === 0 || d.wins >= i || d.rank >= i * 45;
}
function startDuel(idx) {
  var rival = RIVAL_DEFS[idx];
  if (!rival || dead || zone === "arena") return;
  if (!rivalUnlocked(idx)) { showToast("排名唔夠，先贏前面嘅對手", 3000); return; }
  closeDialogue(); setPanel(false);
  duelState = { idx: idx, rival: rival, round: 1, wins: 0, losses: 0,
    returnZone: zone, chatT: 5 };
  zoneMonsters[zone] = monsters;
  zone = "arena";
  player.x = 950; player.y = 800; player.facing = "right";
  var d = derived(char);
  char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
  spawnDuelRival();
  clearTarget(); autoAtk = false; sitting = false; skillCd = {}; portalCd = 2;
  cam.snapped = false;
  sfx("gong");
  pushChat("[比武] 擂台開打：" + char.name + " 對 " + rival.name + "（Lv." + rival.lv + " " +
    WEAPON_TYPES[rival.weapon].name + "），三局兩勝。唔跌裝、唔加惡名、唔准食藥。");
  showToast("比武第一局：對" + rival.name, 3400);
  persist(); renderAll(); layout();
}
function spawnDuelRival() {
  var rival = duelState.rival;
  var hp = Math.round((800 + rival.lv * 105) * (1 + Math.max(0, rival.lv - 35) * 0.06)), atk = Math.round((30 + rival.lv * 2.5) * (1 + Math.max(0, rival.lv - 35) * 0.02));
  var m = monster(7000, "hero", 1450, 800, {
    name: rival.name, lv: rival.lv, hp: hp, atk: atk, aggro: true, aggroRange: 9999,
    behavior: (rival.weapon === "bow" || rival.weapon === "dart") ? "ranged" : "human",
    speed: 156, element: "metal", exp: 0
  });
  m.hero = true; m.duelist = true; m.weapon = rival.weapon; m.robe = rival.robe;
  m.heroSkillCd = 5; m.silverMin = 0; m.silverMax = 0;
  monsters = [m];
  lockTarget(m);
}
function finishDuelRound(playerWon) {
  if (!duelState) return;
  if (playerWon) duelState.wins++; else duelState.losses++;
  sfx(playerWon ? "level" : "die");
  pushChat("[比武] 第 " + duelState.round + " 局" + (playerWon ? "你贏" : duelState.rival.name + "贏") +
    "，總比數 " + duelState.wins + "：" + duelState.losses + "。");
  if (duelState.wins >= 2 || duelState.losses >= 2) { finishDuelMatch(duelState.wins >= 2); return; }
  duelState.round++;
  var d = derived(char);
  char.hp = Math.max(char.hp, d.maxHp * 0.72);
  char.shield = d.maxSh; char.mp = Math.max(char.mp, d.maxMp * 0.7);
  player.x = 950; player.y = 800; player.facing = "right";
  spawnDuelRival();
  showToast("比武第 " + duelState.round + " 局（" + duelState.wins + "：" + duelState.losses + "）", 3200);
  renderAll();
}
function finishDuelMatch(playerWon) {
  var idx = duelState.idx, rival = duelState.rival, ret = duelState.returnZone;
  var d = m6().duel;
  var silver = playerWon ? 400 + idx * 380 : 80;
  var skill = playerWon ? 20 + idx * 14 : 5;
  var rankGain = playerWon ? 30 + idx * 12 : 5;
  char.silver += silver; char.skillPoints += skill;
  d.rank += rankGain;
  if (playerWon) { d.wins++; d.streak++; } else { d.losses++; d.streak = 0; }
  var der = derived(char);
  char.hp = Math.max(char.hp, der.maxHp * 0.6);
  char.shield = Math.max(char.shield, der.maxSh * 0.6);
  duelState = null;
  sfx(playerWon ? "level" : "quest");
  pushChat("[比武] " + (playerWon ? "你贏咗" + rival.name + "！" : rival.name + "技高一籌。") +
    "獎勵 " + silver + " 文、技能點 " + skill + "、排名 +" + rankGain +
    "（而家 " + d.rank + " 分，" + d.wins + " 勝 " + d.losses + " 負）。唔跌裝、唔加惡名。");
  showToast(playerWon ? "比武勝出！排名 " + d.rank + " 分" : "比武落敗，排名 " + d.rank + " 分", 3800);
  if (playerWon && m6().ch5 === 10) {
    m6Ch5Advance(11, "比武贏咗。最後一課：開紅擊退一名江湖人，之後洗名。");
  }
  var rz = MAP_DEFS[ret] && ret !== "arena" ? ret : "city";
  var sp = MAP_DEFS[rz].spawn || SPAWN;
  if (rz === "city") { player.x = ARENA_EXIT.x; player.y = ARENA_EXIT.y; zone = "city"; monsters = monstersForZone("city"); }
  else travelTo(rz, sp.x, sp.y, "比武完，返到" + MAP_DEFS[rz].name);
  dead = false; sitting = false; autoAtk = false; clearTarget();
  cam.snapped = false; portalCd = 1;
  persist(); renderAll(); layout();
}
function m6DuelPlayerDown() {
  if (!duelState) return false;
  char.hp = 1;
  finishDuelRound(false);
  return true;
}
function openDuelDialogue(npcName) {
  var d = m6().duel;
  var opts = RIVAL_DEFS.map(function (rival, i) {
    var unlocked = rivalUnlocked(i);
    return {
      label: (unlocked ? "挑戰 " : "未解鎖 ") + rival.name + " Lv." + rival.lv + "（" +
        WEAPON_TYPES[rival.weapon].name + "）· 獎 " + (400 + i * 380) + " 文",
      disabled: !unlocked,
      fn: function () { startDuel(i); }
    };
  });
  opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
  openDialogue(npcName,
    "擂台規矩：三局兩勝，唔跌裝、唔加惡名、唔准食藥，隊友唔入場。" +
    "你而家排名 " + d.rank + " 分，" + d.wins + " 勝 " + d.losses + " 負" +
    (d.streak > 1 ? "，連勝 " + d.streak + " 場" : "") + "。贏得多，後面對手愈勁，獎勵愈多。",
    opts);
}


// ---- 第五章主線（鄭州→黃河→秦陵→龍門，教隊伍／陣法／比武／開紅洗名）----
function m6Ch5Advance(stage, msg) {
  var m = m6();
  m.ch5 = stage; m.ch5Kills = 0;
  sfx("quest");
  // 下一步只喺頂部主線膠囊顯示，唔再彈窗／底部訊息重複
  void msg;
  renderTracker(); persist();
}
function m6QuestText() {
  if (!char || char.quest.stage < 20) return "";
  var m = m6(), k = m.ch5Kills;
  if (m.ch5 === 0) return char.level >= 18 ? "第五章：去鄭州（華清池東邊／馬車）搵知府接任務" : "";
  if (m.ch5 === 1) return "第五章：去鄭州府衙搵知府報到";
  if (m.ch5 === 2) return "第五章：招募一位隊友（選單 → 隊伍，或招賢館小滿）";
  if (m.ch5 === 3) return "第五章：揀陣法，帶隊友企入地上陣位攞加成";
  if (m.ch5 === 4) return "第五章：去黃河渡口打倒水匪／鯉精 " + Math.min(k, 4) + "/4";
  if (m.ch5 === 5) return "第五章：打倒黃河四鬼 " + Math.min(k, 4) + "/4（河神廟一帶）";
  if (m.ch5 === 6) return "第五章：去秦陵打倒兵俑／祭俑 " + Math.min(k, 4) + "/4（小心機關）";
  if (m.ch5 === 7) return "第五章：打倒頭目刑天（秦陵東邊）";
  if (m.ch5 === 8) return "第五章：去龍門打倒石猿／刀客 " + Math.min(k, 4) + "/4";
  if (m.ch5 === 9) return "第五章：打倒頭目矮人校尉（龍門東邊）";
  if (m.ch5 === 10) return "第五章：去比武場贏一場比武（鄭州雷震／蘭州比武教頭）";
  if (m.ch5 === 11) return "第五章：開紅（角色面板）喺野外擊退一名江湖人";
  if (m.ch5 === 12) return "第五章：洗名到惡名低過 20（洗名丹／鄭州知府），再返府衙交任務";
  if (m.ch5 === 13) return "第五章：返鄭州府衙向知府交任務";
  return "";
}
function m6QuestMark() {
  if (!char || char.quest.stage < 20) return null;
  var m = m6();
  if (m.ch5 === 0 && char.level >= 18) return { zone: "zhengzhou", x: 420, y: 820 };
  if (m.ch5 === 1 || m.ch5 === 12 || m.ch5 === 13) return { zone: "zhengzhou", x: 420, y: 820 };
  if (m.ch5 === 2) return { zone: "zhengzhou", x: 1500, y: 820 };
  if (m.ch5 === 4 || m.ch5 === 5) return { zone: "huanghe", x: 1500, y: 850 };
  if (m.ch5 === 6 || m.ch5 === 7) return { zone: "qinling", x: 1600, y: 850 };
  if (m.ch5 === 8 || m.ch5 === 9) return { zone: "longmen", x: 1600, y: 900 };
  if (m.ch5 === 10) return { zone: "zhengzhou", x: 940, y: 820 };
  return null;
}
function m6OnKill(mon) {
  if (!char) return;
  gainCompanionExp(Math.max(4, Math.round((mon.exp || 20) * 0.35)));
  var m = m6();
  if (mon.hero && !mon.duelist) {
    char.infamy = Math.min(999, (char.infamy || 0) + (mon.infamyValue || 30));
    char.killQi = Math.min(999, (char.killQi || 0) + 15);
    m.pkKills++;
    pushChat("[江湖] 擊退" + mon.name + "，惡名 +" + (mon.infamyValue || 30) + "（而家 " +
      Math.floor(char.infamy) + (char.infamy >= 60 ? "，紅名！官府懸賞追捕" : char.infamy >= 20 ? "，黃名" : "") +
      "）。洗名丹、返安全區、鄭州知府都可以降惡名。");
    if (char.infamy >= 60) showToast("紅名！商店拒絕交易，捕快會追你，快啲洗名", 4200);
    if (m.ch5 === 11) {
      addMat("wash_name", 1);
      pushChat("[任務] 知府預先俾咗你一粒洗名丹。");
      m6Ch5Advance(12, "開紅一課學完。洗名到惡名低過 20，返鄭州交任務。");
    }
    hudCache = "";
  }
  var stageTypes = {
    4: ["riverbandit", "carp"], 5: ["ghost"], 6: ["qinshibing", "qincaster", "qinbat"],
    8: ["longmenape", "longmenbandit", "waterdragon"]
  };
  if (stageTypes[m.ch5] && stageTypes[m.ch5].indexOf(mon.type) >= 0) {
    m.ch5Kills++;
    var need = 4;
    if (m.ch5Kills >= need) {
      var nextMsg = {
        4: "黃河清靜啦。河神廟一帶有黃河四鬼，去收拾佢哋。",
        5: "四鬼除咗！下一站秦陵，小心地上機關圈。",
        6: "秦陵外圍清咗。地宮門前有刑天，帶齊隊友同藥。",
        8: "龍門外圍清咗。矮人校尉喺東邊，係一場硬仗。"
      }[m.ch5];
      m6Ch5Advance(m.ch5 + 1, nextMsg);
    } else renderTracker();
  }
  if (mon.type === "xingtian" && m.ch5 === 7) {
    m6Ch5Advance(8, "刑天倒下！去龍門，石猿刀客等緊你。");
  }
  if (mon.type === "dwarf" && m.ch5 === 9) {
    m6Ch5Advance(10, "矮人校尉敗咗！返鄭州比武場贏一場，證明實力。");
  }
}