/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */

function gainSkillLayerExp(kind) {
  if (!char) return;
  var def = skillDef(kind);
  if (!def) return;
  var st = skillState(kind);
  if (st.layer <= 0 || st.layer >= 10) return;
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
    hero: [[0.08, "trinket_river"], [0.16, "shoes_river"], [0.22, "head_river"]],
    // batch3b-30：後期地圖補跌裝表（舊表去到龍門為止，莫高之後冇裝跌、
    // 賣裝收入斷層）；跌合等級裝，賣走/折現都係收入來源。
    mogaoyao: [[0.06, "sword_longmen"], [0.11, "armor_longmen"], [0.15, "head_longmen"]],
    feitian: [[0.06, "bow_longmen"], [0.11, "shoes_longmen"], [0.15, "trinket_longmen"]],
    feitianpuppet: [[0.06, "fist_longmen"], [0.11, "armor_longmen"], [0.15, "head_kaifeng"]],
    heijishizhe: [[0.6, "armor_kaifeng"], [1, "trinket_kaifeng"]],
    muren: [[0.06, "fist_kaifeng"], [0.11, "armor_kaifeng"], [0.15, "head_kaifeng"]],
    luohan: [[0.06, "blade_kaifeng"], [0.11, "shoes_kaifeng"], [0.15, "trinket_kaifeng"]],
    shandao_tiger: [[0.06, "spear_kaifeng"], [0.11, "armor_kaifeng"], [0.15, "head_kaifeng"]],
    damoying: [[0.6, "sword_kaifeng"], [1, "head_kaifeng"]],
    bianhe: [[0.06, "dart_kaifeng"], [0.11, "armor_kaifeng"], [0.15, "trinket_kaifeng"]],
    yeshi: [[0.06, "blade_kaifeng"], [0.11, "shoes_kaifeng"], [0.15, "head_kaifeng"]],
    shiyuan: [[0.06, "fist_taishan"], [0.11, "armor_taishan"], [0.15, "head_taishan"]],
    yunhaiying: [[0.06, "bow_taishan"], [0.11, "shoes_taishan"], [0.15, "trinket_taishan"]],
    fengchan: [[0.06, "sword_taishan"], [0.11, "armor_taishan"], [0.15, "head_taishan"]],
    taishanjun: [[0.6, "spear_taishan"], [1, "trinket_taishan"]],
    baima_puppet: [[0.06, "blade_taishan"], [0.11, "armor_taishan"], [0.15, "head_taishan"]],
    zhongloubat: [[0.06, "dart_taishan"], [0.11, "shoes_taishan"], [0.15, "trinket_taishan"]],
    foguang: [[0.06, "sword_taishan"], [0.11, "armor_taishan"], [0.15, "trinket_taishan"]],
    baimashenju: [[0.6, "bow_taishan"], [1, "head_taishan"]],
    haichaoxie: [[0.06, "fist_bohai"], [0.11, "armor_bohai"], [0.15, "head_bohai"]],
    yugang: [[0.06, "blade_bohai"], [0.11, "shoes_bohai"], [0.15, "trinket_bohai"]],
    zhenzhu: [[0.06, "sword_bohai"], [0.11, "armor_bohai"], [0.15, "head_bohai"]],
    bohaijiaowang: [[0.6, "spear_bohai"], [1, "trinket_bohai"]],
    heijizhenshen: [[0.6, "armor_bohai"], [1, "head_bohai"]],
    heijiyingjiang: [[0.6, "armor_taishan"], [1, "trinket_taishan"]]
  }[m.type] || [];
  var defId = null;
  for (var i = 0; i < table.length; i++) {
    if (roll < table[i][0]) { defId = table[i][1]; break; }
  }
  if (!defId || !GEAR_DEFS[defId]) return null;
  // batch3b-30：重複跌裝/背包滿唔再直接冇咗，折現做銀兩（賣價約四成），
  // 賣裝收入跟刷怪節奏走，唔使為清背包停低。
  if ((char.gear.some(function (g) { return g.def === defId; }) && !m.boss) ||
      char.gear.length >= 30) {
    var cashDef = GEAR_DEFS[defId];
    var cash = Math.round(cashDef.sell * QUALITY_DEFS[gearBaseQuality(cashDef)].mult * 0.4);
    return { name: cashDef.name + "（重複，折現 " + cash + " 文）", cash: cash };
  }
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
  // batch3b-30：取消舊後期銀兩下調；打低級怪銀兩衰減，越級唔加銀（防刷錢）
  silver = Math.max(1, Math.round(silver * mx30SilverMult(m.lv)));
  char.silver += silver;
  // 技能點：每級擊殺量大增，單殺產出收細（普通怪約 1–5 點、頭目保底多啲），
  // 全程總量同被動/輕功成本對得返，唔會一級谷爆。
  var skillBase = m.skillPts || (m.big ? 3 : 1);
  var skillGain = 0;
  if (Math.abs(m.lv - char.level) <= 9) {
    if (m.boss) skillGain = Math.max(5, Math.round(skillBase * 0.35));
    else {
      // fx3-88：小數累積，唔再 round 歸零；總量同舊公式一樣
      char.spFrac = (Number(char.spFrac) || 0) + skillBase * 0.08;
      skillGain = Math.floor(char.spFrac);
      char.spFrac -= skillGain;
    }
    char.skillPoints += skillGain;
  }
  // 經驗等級差：越級略加、低級衰減（隊友經驗跟同一縮放，見 m6OnKill）
  var expGain = Math.max(1, Math.round((m.exp || 0) * mx30ExpMult(m.lv)));
  m.mx30ExpGain = expGain;
  var gotPotion = Math.random() < (m.type === "wolf" ? 0.2 : 0.15);
  var gotMpPotion = Math.random() < 0.1;
  if (gotPotion) char.potions++;
  if (gotMpPotion) char.potionsMp++;
  var dropped = maybeDropGear(m);
  if (dropped && dropped.cash) { char.silver += dropped.cash; silver += dropped.cash; }
  var droppedMats = maybeDropMats(m);
  addFloater(m.x, m.y - 96, "+" + silver + " 文", "#f2d16b", 19);
  if (dropped) addFloater(m.x, m.y - 122, "跌咗" + dropped.name, "#8fe388", 20);
  if (droppedMats.length) addFloater(m.x, m.y - 146, droppedMats.join(" "), "#7ac7f2", 18);
  pushChat("[戰鬥] 打倒" + m.name + "，得到 " + silver + " 文、經驗 " + expGain +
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
      showToast("玉門清路完成！去鳴沙山月牙泉搵阿月學內功", 3800);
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
gainExp(expGain);
delete m.mx30ExpGain;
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
  var healed = Math.min(mx30PotionHeal(d), d.maxHp - char.hp);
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
  var restored = Math.min(mx30MpPotionRestore(d), d.maxMp - char.mp);
  char.mp += restored;
  addFloater(player.x, player.y - 96, "內力 +" + Math.round(restored), "#7ac7f2", 21);
  sfx("quest");
  persist(); renderHud(); renderSkills();
}
function damagePlayer(raw, opts) {
  opts = opts || {};
  if (dead || !char) return;
  var d = derived(char);
  // 閃避：敏捷＋移速加成，上限 18%（演武／比武／試煉塔唔閃，靠操作）
  if (zone !== "arena" && !duelState) {
    var dodgeP = Math.min(0.18, 0.02 + char.stats.agi * 0.0006 + Math.max(0, d.speed - 1) * 0.06);
    if (buffs.formFenghou > 0) dodgeP += 0.35; // fx3-126 風后陣技：5 秒閃避 +35%＋移速 +25%
    if (Math.random() < dodgeP) {
      addFloater(player.x, player.y - 104, "閃避", "#b8e6a8", 21);
      sfx("swing");
      return;
    }
  }
  // batch3b-30 等級壓制：越級怪打玩家更痛（opts.lv 係攻擊者等級）
  if (opts.lv && zone !== "arena" && !duelState) raw = raw * mx30InMult(opts.lv);
  // fx3-124 陣技減傷：四象 −25%、地載 −40%（疊乘）
  if (buffs.formFour > 0) raw *= 0.75;
  if (buffs.formDizai > 0) raw *= 0.6;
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
  // 受擊方向感：閃白／後仰／衝擊環／粒子同傷害數字同一幀，方向跟攻擊者位置
  var fromX = opts.fromX != null ? opts.fromX : player.x - Math.cos(atkAngle || 0) * 60;
  var fromY = opts.fromY != null ? opts.fromY : player.y - Math.sin(atkAngle || 0) * 60;
  mxPlayerLeanT = opts.big ? 0.3 : 0.22;
  mxPlayerLeanAng = Math.atan2(player.y - fromY, player.x - fromX);
  mxFxImpact(player, opts.color || "#e5484d", !!opts.big,
    { basicHit: !!opts.basicHit }); // fx3-175 怪普攻命中唔畫圓圈
  var kb2 = buffs.formDizai > 0 ? 0 : (opts.knock || 0); // 地載霸體：唔擊退
  if (kb2 > 0) moveWithSlide(player, Math.cos(mxPlayerLeanAng) * kb2,
    Math.sin(mxPlayerLeanAng) * kb2, 12, zone);
  if (sitting && !(buffs.formDizai > 0)) { sitting = false; renderSkills(); showToast("被打斷打坐！"); } // 地載霸體：唔打斷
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
    sfx("level");
    // fx3-175 Phase B：素材模式播升級光柱，toast/chat 延遲
    // 到播完（08 mxMatLevelup）；程式模式照舊即出 toast＋
    // 程式 level effect。連升多級只播一次（呢度只叫一次）。
    var matLevel = typeof mxMatLevelup === "function" &&
      mxMatLevelup(char.level);
    if (!matLevel) {
      effects.push({ kind: "level", x: player.x, y: player.y, life: 0, max: 1.1 });
      for (var i = 0; i < 22; i++) {
        particles.push({ x: player.x + (Math.random() - 0.5) * 60, y: player.y - Math.random() * 30,
          vx: (Math.random() - 0.5) * 40, vy: -90 - Math.random() * 90,
          life: 0, max: 1, kind: "burst", color: "#f2d16b" });
      }
      showToast("升級！Lv." + char.level + "，有 6 點自由點數，撳選單加點", 3800);
      pushChat("[系統] 升級到 Lv." + char.level + "，得到 6 點自由點數（選單 → 角色）。");
    }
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

// ---------- 固定搖桿（fx3-120：左下角固定顯示，左手模式右下；位置可喺設定自訂） ----------
function joyRadius() { return 58 * settings.joystickSize * clampUiScale(settings.uiScale); }
function joyCenter() {
  // 自訂位置（相對座標）優先；否則固定操作區正中
  if (window.MX120_JOY && isFinite(window.MX120_JOY.x) && isFinite(window.MX120_JOY.y)) {
    return { x: window.MX120_JOY.x * window.innerWidth,
             y: window.MX120_JOY.y * window.innerHeight };
  }
  var r = els.joyZone.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
function drawJoy() {
  if (!joy) {
    // 固定顯示：未推都見到搖桿底座＋掣喺正中（入咗 game 先畫，標題頁 #game 收起自然唔見）
    if (typeof screen === "undefined" || screen !== "game") {
      els.joyBase.classList.add("hidden"); els.joyKnob.classList.add("hidden"); return;
    }
    var c = joyCenter(), r0 = joyRadius();
    var knob0 = 54 * settings.joystickSize * clampUiScale(settings.uiScale);
    els.joyBase.classList.remove("hidden");
    els.joyKnob.classList.remove("hidden");
    els.joyBase.style.left = (c.x - r0) + "px";
    els.joyBase.style.top = (c.y - r0) + "px";
    els.joyBase.style.width = (r0 * 2) + "px";
    els.joyBase.style.height = (r0 * 2) + "px";
    els.joyKnob.style.left = (c.x - knob0 / 2) + "px";
    els.joyKnob.style.top = (c.y - knob0 / 2) + "px";
    els.joyKnob.style.width = knob0 + "px";
    els.joyKnob.style.height = knob0 + "px";
    return;
  }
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
window.addEventListener("resize", function () { drawJoy(); });
els.joyZone.addEventListener("pointerdown", function (e) {
  if (joy || panelOpen || dlgOpen || dead) return;
  if (!settings.joyHintSeen) updateSettings({ joyHintSeen: true });
  e.preventDefault();
  try { els.joyZone.setPointerCapture(e.pointerId); } catch (err) {}
  var c = joyCenter(); // fx3-120 底座固定，唔跟手指落點漂移；推距由固定中心計
  joy = { id: e.pointerId, baseX: c.x, baseY: c.y, dx: 0, dy: 0, mag: 0 };
  var dx0 = e.clientX - c.x, dy0 = e.clientY - c.y, d0 = Math.hypot(dx0, dy0), r0 = joyRadius();
  if (d0 > 0) {
    var cl = Math.min(d0, r0);
    joy.dx = dx0 / d0 * cl / r0; joy.dy = dy0 / d0 * cl / r0; joy.mag = cl / r0;
  }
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

var MX_CHASE = {}; // fx3-112 連線仇恨追擊：monsterId -> {x,y} 客人位置（07 房主 tick 填，單機空表零影響）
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
          if (m.aggro) mx32TouchCombat(m, 2);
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
        m.aggro = false; m.mxReturn = false; m.mx32CommitT = 0; m.mx32LostT = 0;
        m.tx = m.homeX; m.ty = m.homeY; m.dots = [];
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
    if (isSafeHere(zone, m.x, m.y) && m.aggro) mx32Deaggro(m); // 追入安全區即收手歸位，唔滿血
    if (m.stun > 0) {
      m.stun -= dt;
      m.moving = false;
      m.phase += dt * 3;
      return;
    }
    if (m.mxSwing) {
      m.moving = false;
      m.atkCd -= dt; // 揮斬期間間隔照計，實際節奏＝普攻間隔
      m.mxSwing.t -= dt;
      if (m.mxSwing.t <= 0) {
        var sw = m.mxSwing; m.mxSwing = null;
        var sd = Math.hypot(player.x - m.x, player.y - m.y);
        var sa = Math.abs(mxAngDiff(Math.atan2(player.y - m.y, player.x - m.x), sw.angle));
        if (!MX_CHASE[m.id] && !dead && !isSafeHere() && sd <= sw.reach + 38 && sa <= 1.25) {
          damagePlayer(sw.raw, { fromX: m.x, fromY: m.y, lv: m.lv, basicHit: true,
            color: m.boss ? "#e5484d" : "#ff9a5a", big: !!m.boss, knock: m.boss ? 10 : 5 });
          if (typeof mx17TraitHit === "function") mx17TraitHit(m);
        } else if (!MX_CHASE[m.id] && !dead && sd < sw.reach + 130) {
          addFloater(player.x, player.y - 104, "避開咗", "#8fe388", 18);
        }
      }
      return;
    }
    if (m.mxCast) {
      m.moving = false;
      m.atkCd -= dt;
      m.mxCast.t -= dt;
      if (m.mxCast.t <= 0) { var cast = m.mxCast; m.mxCast = null; monsterShootRelease(m, cast); }
      return;
    }
    var chaseT = MX_CHASE[m.id] || null; // fx3-112 追客人時目標座標換客人位置
    var txp = chaseT ? chaseT.x : player.x, typ = chaseT ? chaseT.y : player.y;
    var dxp = txp - m.x, dyp = typ - m.y;
    var distP = Math.hypot(dxp, dyp);
    var playerSafe = isSafeHere(zone, txp, typ);
    var distHome = Math.hypot(m.x - m.homeX, m.y - m.homeY);
    // batch3b-32：活動範圍無限大——唔再睇離出生點幾遠，拖打幾遠都照追。
    // 只有玩家持續拉開到脫戰距離以外／入安全區，過咗緩衝時間先脫戰歸位，
    // 而且唔滿血：普通怪唔回血，Boss／江湖人脫戰後先慢慢回。
    // 豁免：演武／比武／切磋／試煉塔／劇情鎖定（aggroRange 9999）。
    var mx32Exempt = zone === "arena" || m.arena || m.duelist || m.spar ||
      (typeof duelState !== "undefined" && duelState) ||
      (typeof examState !== "undefined" && examState) ||
      (typeof towerState !== "undefined" && towerState) ||
      (m.aggroRange || 0) >= 9000;
    if (m.mx32CommitT > 0) m.mx32CommitT -= dt;
    if (!m.aggro) {
      m.mx32OocT = (m.mx32OocT || 0) + dt;
      var mx32Regen = mx32RegenRate(m);
      if (mx32Regen > 0 && !mx32Exempt && m.mx32OocT > 4 && m.hp < m.maxHp)
        m.hp = Math.min(m.maxHp, m.hp + m.maxHp * mx32Regen * dt);
    } else m.mx32OocT = 0;
    if (m.mxReturn && (distHome < 70 || mx32Exempt)) m.mxReturn = false;
    if (!m.aggro && !m.mxReturn && distP < m.aggroRange && !playerSafe) {
      m.aggro = true; m.mx32LostT = 0;
    }
    if (!mx32Exempt && m.aggro) {
      var mx32Lost = playerSafe || distP > mx32DropRange(m);
      // 俾人打緊（承諾期內）唔計脫戰——拖打唔歸位；入安全區就照計
      if (mx32Lost && !(m.mx32CommitT > 0 && !playerSafe)) {
        m.mx32LostT = (m.mx32LostT || 0) + dt;
        if (m.mx32LostT >= mx32DropGrace(m)) mx32Deaggro(m);
      } else m.mx32LostT = 0;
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
      if (m.mxChargeCd == null) m.mxChargeCd = 1.4;
      m.mxChargeCd -= dt; // 衝鋒獨立計時，唔再借普攻冷卻（舊寫法埋身會連揮）
      if (!chaseT && (behavior === "charger" || m.boss) && m.chargeState === 0 && distP > 150 && distP < 380 && m.mxChargeCd <= 0 &&
          !(zone === "nandaihe" && nandaiheOnPier(player.x, player.y) && !nandaiheOnPier(m.x, m.y))) {
        m.chargeState = 1; m.chargeT = m.boss ? 0.95 : 0.55; // 頭目蓄力直線鋸齒預警，行開避得到
        if (m.boss) addFloater(m.x, m.y - 128, "蓄力！行開避衝鋒", "#ffb36b", 20);
        m.chargeDx = dxp / distP; m.chargeDy = dyp / distP;
      }
      if (m.chargeState === 1) {
        m.chargeT -= dt; m.moving = false;
        m.mxChargeX = m.x; m.mxChargeY = m.y; // 預警線起點跟蓄力位置，判定同輪廓一致
        if (m.chargeT <= 0) { m.chargeState = 2; m.chargeT = 0.42; }
        return;
      }
      if (m.chargeState === 2) {
        m.chargeT -= dt;
        moveWithSlide(m, m.chargeDx * 520 * speedMult * dt, m.chargeDy * 520 * speedMult * dt, 14, zone);
        m.moving = true; m.phase += dt * 14;
        if (m.atkCd <= 0 && mxInLine(player.x, player.y, m.mxChargeX != null ? m.mxChargeX : m.x,
            m.mxChargeY != null ? m.mxChargeY : m.y,
            Math.atan2(m.chargeDy, m.chargeDx), 250, 110, 30)) {
          m.atkCd = Math.max(m.atkCd, mxEnemyBasicInterval(m));
          damagePlayer(m.atk * (m.boss ? 1.05 : 1.35) * (0.85 + Math.random() * 0.3),
            { fromX: m.x, fromY: m.y, lv: m.lv, color: "#e5484d", big: !!m.boss, knock: 14 });
          if (typeof mx17TraitHit === "function") mx17TraitHit(m);
        }
        if (m.chargeT <= 0) { m.chargeState = 0; m.mxChargeCd = m.boss ? 4.0 : 4.4;
          m.atkCd = Math.max(m.atkCd, m.boss ? 1.15 : 1.4); } // 衝完收招，唔即刻再打（batch3b-31）
        return;
      }
      if (distP > reach) {
        if (zone === "nandaihe" && nandaiheOnPier(player.x, player.y) &&
            !nandaiheOnPier(m.x, m.y)) {
          m.moving = false; return; // 怪唔上棧橋／甲板封路，喺岸邊等
        }
        var steer = lzBridgeSteer(m.x, m.y, txp, typ);
        var mvx = steer ? steer.x - m.x : dxp, mvy = steer ? steer.y - m.y : dyp;
        var mvd = Math.hypot(mvx, mvy) || 1;
        moveWithSlide(m, mvx / mvd * m.speed * speedMult * dt, mvy / mvd * m.speed * speedMult * dt, 14, zone);
        m.moving = true; m.phase += dt * 10;
      } else if (keepAway && distP < keepAway) {
        moveWithSlide(m, -dxp / distP * m.speed * 0.8 * speedMult * dt, -dyp / distP * m.speed * 0.8 * speedMult * dt, 14, zone);
        m.moving = true; m.phase += dt * 10;
        if (!chaseT && m.atkCd <= 0) monsterShoot(m); // 追客人射擊判定喺 07（hurt＋投射物視覺）
      } else {
        m.moving = false;
        if (!chaseT && m.atkCd <= 0) { // 追客人唔喺度打房主，07 判定打客人
          if (behavior === "ranged" || behavior === "caster") {
            monsterShoot(m);
          } else {
            m.atkCd = mxEnemyBasicInterval(m); // batch3b-26 拉長節奏，弧光即時出
            m.phase += 2;
            var swAng = Math.atan2(player.y - m.y, player.x - m.x);
            mxFxReleaseAt(m.x, m.y - 34, "circle", m.boss ? "#e5484d" : "#ff9a5a",
              swAng, reach + 26, null, null, false, true);
            sfx("swing");
            m.mxSwing = { t: 0.14, angle: swAng, reach: reach,
              raw: m.atk * (0.85 + Math.random() * 0.3) };
          }
        }
      }
      return;
    }
    if (m.wait > 0 && !m.mxReturn) { m.wait -= dt; m.moving = false; m.phase += dt * 2; return; }
    var dx = m.tx - m.x, dy = m.ty - m.y, dist = Math.hypot(dx, dy);
    if (m.mxReturn && distHome < 70) { m.mxReturn = false; m.wait = 0.6 + Math.random(); }
    if (dist < 9) {
      if (m.mxReturn) { m.mxReturn = false; m.wait = 0.6 + Math.random(); return; }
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
    var mx31WanderSpeed = m.mxReturn ? (mx32IsBossLike(m) ? 135 : 155) : 42; // 脫戰行返出生點（唔回血）
    moveWithSlide(m, wvx / wvd * mx31WanderSpeed * dt, wvy / wvd * mx31WanderSpeed * dt, 14, zone);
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
  if (m.mxCast) return;
  m.atkCd = mxEnemyShootInterval(m); // batch3b-31 遠程／法系同步調慢
  m.phase += 2;
  var color = m.trait === "poison" ? "#7ac74f" : m.trait === "fire" ? "#ff7a3a" :
    m.trait === "ice" ? "#7ac7f2" :
    m.element && ELEMENTS[m.element] ? ELEMENTS[m.element].color : "#e5484d";
  m.mxCast = { t: 0.3, color: color };
  mxFxStartWindup({ tier: 2, weapon: "dart", kind: "volley" },
    Math.atan2(player.y - m.y, player.x - m.x), function () {},
    { dur: 0.3, follow: m, hostile: true, step: 0, color: color,
      form: "bolt", sid: "enemy-cast" });
}
function monsterShootRelease(m, cast) {
  if (m.dead || dead || isSafeHere() || MX_CHASE[m.id]) return;
  var speed = m.behavior === "caster" ? 430 : 520;
  spawnProjectile(m.x, m.y - 40, null, m.atk * (0.85 + Math.random() * 0.3),
    { hostile: true, straight: true, aimX: player.x, aimY: player.y - 34,
      basicHit: true,
      color: cast.color, speed: speed, trait: m.trait, traitAtk: m.atk, srcLv: m.lv,
      fromX: m.x, fromY: m.y });
  if (m.behavior === "caster" && Math.random() < 0.4) {
    spawnProjectile(m.x, m.y - 40, null, m.atk * 0.7,
      { hostile: true, straight: true, aimX: player.x, aimY: player.y - 34,
        basicHit: true,
        color: cast.color, speed: 430, delay: 0.28, srcLv: m.lv,
        trait: m.trait, traitAtk: m.atk, fromX: m.x, fromY: m.y });
  }
  sfx("swing");
}

function frame(now) {
  requestAnimationFrame(frame);
  var dt = Math.min(0.05, (now - last) / 1000);
  var rawDt = dt;
  // 命中停頓（打擊感，可喺設定關）：短暫慢動作，唔影響輸入判定
  if (typeof mx16HitStop !== "undefined" && mx16HitStop > 0) {
    mx16HitStop -= dt; dt *= 0.12;
  }
  last = now;
  if (screen !== "game" || !isLandscape() || document.visibilityState === "hidden" || !char) return;

  // fx3-105：canvas 尺寸快取（每秒查 4 次）——逐幀讀 clientWidth 會喺 DOM
  // 寫入後強制同步 layout，係周期性卡頓來源之一
  if (!frame._cvAt || now - frame._cvAt > 250) {
    frame._cvAt = now;
    frame._cvW = els.cv.clientWidth; frame._cvH = els.cv.clientHeight;
  }
  var w = frame._cvW, h = frame._cvH;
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

  mxFxTick(rawDt); // 前搖／踏前／命中判定（唔受 hit-stop 拖慢）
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
  // 自動打怪開住而且唔使讓路時，移動／攻擊／閃避全由 autoTick 話事，
  // 呢度唔再重複追擊（舊版兩邊一齊郁，速度疊加又打亂閃避同節奏）
  var mx32AutoOwns = settings.autoBattle &&
    typeof autoMustYield === "function" && !autoMustYield();
  if (!blocked && autoAtk && !isSafeHere() && !mx32AutoOwns) {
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
  var frameDerived = derived(char); // fx3-105：每幀只計一次，下面回復共用
  var speed = (mag === 0 ? 0 : running ? 268 : 118 + mag * 70) * frameDerived.speed * m6SpeedMult();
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
  var d = frameDerived;
  if (!dead) {
    if (sitting) {
      char.hp = Math.min(d.maxHp, char.hp + d.maxHp * 0.045 * dt);
      char.shield = Math.min(d.maxSh, char.shield + d.maxSh * 0.09 * dt);
      char.mp = Math.min(d.maxMp, char.mp + d.maxMp * 0.07 * dt);
      sitFxT -= dt;
      if (sitFxT <= 0 && !saver && !(typeof mxTestInteractSitMatOn === "function" && mxTestInteractSitMatOn())) { // fx3-169 測試打坐素材取代上升粒子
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
  var guestSync = typeof MX_ONLINE_GUEST_SYNC !== "undefined" && MX_ONLINE_GUEST_SYNC;
  if (zone !== "arena" && !guestSync) {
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
  // fx3-105：客人跟房主世界時唔跑本地怪物 AI（位置俾房主快照覆蓋，
  // 本地 AI 只會同覆蓋打架＋浪費每幀工作）；只衰減受擊閃爍
  if (guestSync) { monsters.forEach(function (m) { if (m.flash > 0) m.flash -= dt; }); }
  else updateMonsters(dt);
m6Tick(dt);
m7Tick(dt);

  var nearest = null, nearestDist = 118;
  if (zone !== "arena") {
    // 交談優先最近嗰個（NPC 同告示牌一齊計距離，名牌重疊都揀得啱）
    activeNpcs.forEach(function (npc) {
      var dd = Math.hypot(npc.x - player.x, npc.y - player.y);
      if (dd < nearestDist) { nearestDist = dd; nearest = npc; }
    });
    // fx3-7：茶館江湖人同正常 NPC 一樣，行到身邊出「交談」掣
    if (zone === "mxtea" && typeof mxSTeaGathered === "function" &&
        typeof mxSTeaSeats === "function") {
      var tg = mxSTeaGathered(), ts = mxSTeaSeats(), teaBest = null, teaSeat = null, teaDist = 150;
      for (var ti = 0; ti < tg.length && ti < ts.length; ti++) {
        var td = Math.hypot(ts[ti][0] - player.x, ts[ti][1] - player.y);
        if (td < teaDist) { teaDist = td; teaBest = tg[ti]; teaSeat = ts[ti]; }
      }
      if (teaBest && teaDist < nearestDist + 32) {
        nearest = (nearNpc && nearNpc.role === "teaComp" && nearNpc.compId === teaBest.id)
          ? nearNpc
          : { role: "teaComp", compId: teaBest.id, x: teaSeat[0], y: teaSeat[1],
              def: { name: teaBest.name } };
        nearestDist = teaDist;
      }
    }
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
  var talkHidden = !nearNpc || blocked;
  if (frame._talkHidden !== talkHidden) {
    frame._talkHidden = talkHidden;
    els.talkBtn.classList.toggle("hidden", talkHidden);
  }

  if (!saver && (frame._petals || 0) < 20 && Math.random() < 0.22) { // fx3-105 唔再逐幀 filter 建陣列
    particles.push({
      x: cam.x + Math.random() * vw, y: cam.y - 10,
      vx: -18 - Math.random() * 22, vy: 26 + Math.random() * 26,
      life: 0, max: 7, kind: "petal"
    });
  }
  frame._petals = 0;
  for (var i = particles.length - 1; i >= 0; i--) {
    var p = particles[i];
    if (p.kind === "petal") frame._petals++;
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
    var k = 1 - Math.exp(-dt * 8.5); // fx3-105 鏡頭跟貼啲，減少世界游水感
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
            drawPersonNew(npc.x, npc.y, npc.facing, npc.phase, npc.moving,
              npcLookFor(npc.def.name, npc.def),
              { robe: npc.def.robe, sash: npc.def.sash, skin: "#f2c79b", hair: "#2b2118" });
            drawNameTag(ctx, npc.x, npc.y - 82 - (npc.fixed ? 0 : (npcIdx % 2) * 12), npc.def.name, npc.fixed ? "#f2d16b" : "#ffe9a8", true);
          }
          var mark = npcMark(npc);
          if (mark === "!" && typeof mxTestDrawQuestMark === "function" &&
              mxTestDrawQuestMark(npc.x, npc.y, now / 1000, lzMarkDy(npc))) {
            // fx3-169 測試空間任務感嘆號素材取代程式記號
          } else if (mark) {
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
          drawPersonNew(a[0], a[1], a[1] < 800 ? "down" : "up",
            now / 420 + ai * 1.7, false,
            npcLookFor("演武觀眾" + ai, { robe: a[2] }),
            { robe: a[2], sash: "#f2d16b", skin: "#f2c79b", hair: "#2b2118" }, 88);
        }
      });
    });
    drawables.push({
      baseY: 330,
      draw: function () {
        drawPersonNew(1200, 330, "down", now / 500, false,
          npcLookFor("演武使秦教頭", { robe: "#8c2b21", role: "yanwu" }),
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
            drawPersonNew(npc.x, npc.y, npc.facing, npc.phase, npc.moving,
              npcLookFor(npc.def.name, npc.def),
              { robe: npc.def.robe, sash: npc.def.sash, skin: "#f2c79b", hair: "#2b2118" });
            drawNameTag(ctx, npc.x, npc.y - 82, npc.def.name, "#f2d16b", true);
          }
          var mark = npcMark(npc);
          if (mark === "!" && typeof mxTestDrawQuestMark === "function" &&
              mxTestDrawQuestMark(npc.x, npc.y, now / 1000, lzMarkDy(npc))) {
            // fx3-169 測試空間任務感嘆號素材取代程式記號
          } else if (mark) {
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
      mxFx3DrawAura(now / 1000);
      if (sitting) {
        if (!(typeof mxTestInteractSitMatOn === "function" && mxTestInteractSitMatOn())) { // fx3-169 測試氣流環取代綠橢圓
          ctx.fillStyle = "rgba(63,122,52,0.5)";
          ctx.beginPath(); ctx.ellipse(player.x, player.y + 2, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
        }
        // fx3-170 測試空間盤腿圖已載入就唔壓縮（圖本身坐姿矮過企姿，
        // 坐底錨對腳底）；未載入/關開關/正式玩法照舊企姿壓縮 0.8
        var _pose = typeof mxTestMeditatePoseReady === "function" &&
          mxTestMeditatePoseReady();
        if (!_pose) {
          ctx.save();
          ctx.translate(player.x, player.y);
          ctx.scale(1, 0.8);
          ctx.translate(-player.x, -player.y);
        }
        if (!drawPlayerSprite(player.x, player.y, player.facing, player.phase, false, false))
          drawCharacter(ctx, player.x, player.y, player.facing, player.phase, false, false, style);
        if (!_pose) ctx.restore();
        drawNameTag(ctx, player.x, player.y - 74, char.name + " Lv." + char.level + " · 打坐", "#b8e6a8", true);
      } else {
        var _sprite = drawPlayerSprite(player.x, player.y, player.facing, player.phase, player.moving, player.running);
        if (!_sprite)
          drawCharacter(ctx, player.x, player.y, player.facing, player.phase, player.moving, player.running, style);
        if (!_sprite || atkAnim > 0) drawBlade(); // 人物圖已有武器，普攻揮動先畫武器弧
        if (buffs.jinzhong > 0 &&
            !(typeof mxTestBuffDisplayOn === "function" &&
              mxTestBuffDisplayOn())) {
          // 素材模式金鐘拆層取代程式橢圓，唔雙層鐘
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
  mxFxDrawWindups();
  effects.forEach(function (ef) {
    var t = ef.life / ef.max;
    if (ef.kind === "v2") { mxFxDrawEffect(ef, t); return; }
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
    } else if (p.kind === "charge" || p.kind === "trail") {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = p.color || "#f2d16b"; ctx.globalAlpha = 0.75 * a;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.kind === "charge" ? 4.2 : 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.globalAlpha = 0.85 * a;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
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

  // skill cooldown sweeps（fx3-105：元素快取＋百分比有變先寫 DOM；
  // 舊版逐幀 querySelector＋寫 style，強制 style/layout 重算）
  if (!frame._cdEls) {
    frame._cdEls = [1, 2, 3, 4].map(function (n) {
      return document.querySelector('.skBtn[data-slot="' + n + '"] .cd');
    });
    frame._cdPct = [-1, -1, -1, -1];
  }
  skillSlotsForPage(skillPage).forEach(function (item, idx) {
    var cdEl = frame._cdEls[idx];
    if (!cdEl) return;
    var remain = item && typeof item === "object" ? (skillCd[item.id] || 0) : 0;
    var pct = remain > 0 && item.cd ? Math.round(remain / item.cd * 100) : -1;
    if (pct === frame._cdPct[idx]) return;
    frame._cdPct[idx] = pct;
    cdEl.style.background = pct >= 0
      ? "conic-gradient(rgba(20,14,8,0.72) " + pct + "%, transparent " + pct + "%)"
      : "transparent";
  });

  if (now - minimapAt > 160) {
    minimapAt = now;
    var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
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
  if (npc.role === "shop" && (st === 3 || (st === 5 && !secondQuestState().manual))) return "!";
  if (npc.role === "yanwu" && (st === 4 || (st === 5 && secondQuestState().manual && secondQuestState().layer === 0))) return "!";
  if (npc.role === "bounty" && st === 7) return "!";
  var b = bountyDef(char.bounty.activeId);
  if (npc.role === "bounty" && b && char.bounty.progress >= b.need) return "?";
  return null;
}

// fx3-16 遊戲人物同步創角角色版本：玩家用六把武器人物圖（換袍色/髮色快取），
// 行走浮動、左右翻轉、跑步前傾、打坐壓縮；圖未載入完先用舊繪製人物。
var _heroSpriteCache = {};
// fx3-130 人物變透明保底：真機出現全體人物只剩名牌（朋友機正常）。
// 審計結論：人物身體全部經 heroSpriteFrom 換色快取 canvas；舊碼 onload
// 之後無條件 ready=true，canvas 一旦空白（載入異常 naturalWidth=0、
// Android WebView 記憶體壓力回收 canvas backing store、換色後全透明）
// 就永久畫空白圖，永遠唔行 drawCharacter 後備。alpha 路徑（前景遮擋
// _fade、受傷閃爍、聚氣圈）全部有 save/restore，唔會令身體全透明。
// 保底：載入後驗證非空白、快取定期抽查空白即刪重載、期間行後備繪製、
// 繪製前強制 globalAlpha=1，觸發時留診斷碼（console＋toast＋__mxDiag）。
var _mxSpriteDiagAt = 0;
function mxSpriteDiag(code, key) {
  window.__mxDiag = { code: code, key: key, at: new Date().toISOString(),
    version: window.BUILD_VERSION || "" };
  if (window.console) console.warn("[mxDiag]", code, key);
  var now = Date.now();
  if (now - _mxSpriteDiagAt > 30000 && typeof showToast === "function" &&
      typeof screen !== "undefined" && screen === "game") {
    _mxSpriteDiagAt = now;
    showToast("人物圖自動重載（" + code + "）", 2600);
  }
}
function mxSpriteBlank(cv) {
  if (!cv || cv.width < 2 || cv.height < 2) return true;
  try {
    var d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data;
    for (var i = 3; i < d.length; i += 64) if (d[i] > 24) return false;
    return true;
  } catch (e) { return false; }
}
document.addEventListener("visibilitychange", function () {
  if (document.hidden) return;
  // 返前景即刻抽查全部人物快取，回收咗嘅空白 canvas 下一幀重載
  for (var k in _heroSpriteCache) _heroSpriteCache[k].checkedAt = 0;
});
// hairY0/hairY1：髮色換色縱向帶（畫布高比例，預設頂 30%）；
// fx3-170 盤腿圖頭頂喺畫布約 43% 先開始，傳 0.40–0.56 先換到髮色。
// robeDelta：袍色藍判定門檻（fx3-175 Phase D 預設改 b>r+6）。
// 底圖袍係灰藍（b-r 多數 6–16）：舊預設 18 只換到飽和藍像素，
// 行走/抬手殘留藍影 14–27%、盤腿/倒下圖幾乎唔換（深藍黑帶
// 紅斑，beta 實測）；預設 6 全圖種殘留藍 <1.3%，呼叫方唔傳
// 參數都正確，唔靠逐圖種記住傳 6。武器/靴/髮像素 b-r 細，
// 六武器五袍色逐格驗過唔誤染。
function heroSpriteFrom(key, src, robeHex, hairHex, noRecolor, hairY0, hairY1, robeDelta) {
  var hit = _heroSpriteCache[key];
  if (hit) {
    if (!hit.ready) {
      if (hit.retryAt && Date.now() > hit.retryAt) delete _heroSpriteCache[key];
      else return null;
    } else {
      if (Date.now() - (hit.checkedAt || 0) > 3000) {
        hit.checkedAt = Date.now();
        if (mxSpriteBlank(hit.cv)) {
          delete _heroSpriteCache[key];
          mxSpriteDiag("SPR-BLANK-CACHE", key);
          return null;
        }
      }
      return hit.cv;
    }
  }
  var entry = { ready: false, cv: null, checkedAt: Date.now(), retryAt: 0 };
  _heroSpriteCache[key] = entry;
  var img = new Image();
  entry.img = img; // fx3-159：測試空間預載取消時中止下載用
  img.onload = function () {
    if (!img.naturalWidth || !img.naturalHeight) {
      entry.retryAt = Date.now() + 1500;
      mxSpriteDiag("SPR-LOAD0", key);
      return;
    }
    var cv = document.createElement("canvas");
    // fx3-18: 地圖人物只畫約96px高，縮細畫布先用，避免大圖食爆WebView GPU令地面唔重畫/拉長拖影
    cv.width = 130; cv.height = Math.round(130 * img.naturalHeight / img.naturalWidth);
    var c2 = cv.getContext("2d");
    c2.drawImage(img, 0, 0, cv.width, cv.height);
    try {
      if (noRecolor) throw 0; // fx3-41 江湖人專屬圖唔換色
      var robe = hexRgb(robeHex || ROBES[char.robe].robe), hair = hexRgb(hairHex || HAIRS[char.hair]);
      var id = c2.getImageData(0, 0, cv.width, cv.height), d = id.data;
      for (var i = 0; i < d.length; i += 4) {
        var r = d[i], g = d[i + 1], b = d[i + 2];
        if (d[i + 3] < 20) continue;
        var y = (i / 4 / cv.width) | 0;
        if (b > r + (robeDelta == null ? 6 : robeDelta) && b >= g && b > 45) {
          var k = Math.max(r, g, b) / 110;
          d[i] = Math.min(255, robe[0] * k); d[i + 1] = Math.min(255, robe[1] * k);
          d[i + 2] = Math.min(255, robe[2] * k);
        } else if (y >= cv.height * (hairY0 || 0) &&
            y < cv.height * (hairY1 == null ? 0.30 : hairY1) &&
            r < 95 && g < 90 && b < 95 &&
            Math.abs(r - g) < 28 && Math.abs(g - b) < 28) {
          var k2 = Math.max(r, g, b) / 60;
          d[i] = Math.min(255, hair[0] * k2 + 12); d[i + 1] = Math.min(255, hair[1] * k2 + 10);
          d[i + 2] = Math.min(255, hair[2] * k2 + 8);
        }
      }
      c2.putImageData(id, 0, 0);
    } catch (e) {}
    if (mxSpriteBlank(cv)) { // fx3-130 空白唔准標 ready，隔陣重載
      entry.retryAt = Date.now() + 1500;
      mxSpriteDiag("SPR-BLANK-LOAD", key);
      return;
    }
    entry.cv = cv; entry.ready = true; entry.checkedAt = Date.now();
  };
  img.onerror = function () { // fx3-42 載入失敗隔陣重試，唔好成個session頂舊樣
    entry.retryAt = Date.now() + 4000;
    mxSpriteDiag("SPR-ERR", key);
  };
  img.src = src;
  return null;
}
function heroSprite() {
  if (!char || typeof HERO_VARIANTS === "undefined") return null;
  var wt = currentWeaponType(char);
  return heroSpriteFrom(wt + "|" + char.robe + "|" + char.hair, HERO_VARIANTS[wt] || HERO_BASE_SRC, ROBES[char.robe].robe, HAIRS[char.hair]);
}
// fx3-21 六武器四方向行走：方向+格換圖，換色快取同 heroSprite 共用
function heroWalkSprite(facing, phase, moving) {
  if (!char || typeof HERO_WALK === "undefined") return null;
  var wt = currentWeaponType(char), set = HERO_WALK[wt];
  if (!set) return null;
  var dir = { down: "front", up: "back", left: "left", right: "right" }[facing] || "front";
  var frame = moving ? "walk" + (1 + Math.floor(phase / (Math.PI / 2)) % 4) : "idle";
  var k = dir + "-" + frame;
  return heroSpriteFrom("herowalk|" + wt + "|" + k + "|" + char.robe + "|" + char.hair, set[k], ROBES[char.robe].robe, HAIRS[char.hair]);
}

// fx3-27 同步轉新人物形象：NPC／江湖人／隊友／茶館同遊用四方向行走圖，
// 按身份固定分配武器、袍色、髮色（唔隨機跳），換色快取共用 heroSpriteFrom
// （細畫布防拖影），圖未載入完 fallback 舊 drawCharacter。
function mxHashStr(s) {
  var h = 0; s = String(s || "");
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
  return h;
}
function npcLookFor(name, def) {
  def = def || {};
  var wt = def.weapon || null;
  if (!wt && def.role) wt = { quest: "spear", shop: "sword", yanwu: "blade",
    carriage: "spear", smith: "fist", duel: "blade" }[def.role] || null;
  if (!wt) {
    var n = String(name || "");
    if (/舞劍|劍客|劍仙|書生|柳文|掌櫃|商人/.test(n)) wt = "sword";
    else if (/長槍|槍客|護法|漁俠|鏢師|貨郎|挑擔|里正|周伯/.test(n)) wt = "spear";
    else if (/鐵拳|拳師|武僧|玄僧|僧|鐵匠|小二|阿婆/.test(n)) wt = "fist";
    else if (/弓|小燕|望海/.test(n)) wt = "bow";
    else if (/暗器|無影|鏢囊|算命|天機/.test(n)) wt = "dart";
    else if (/刀|捕快|捕頭|教頭|豪客|衛士|校尉/.test(n)) wt = "blade";
    else wt = ["blade", "sword", "spear", "fist", "bow", "dart"][mxHashStr(n) % 6];
  }
  var hair = def.hairCol || def.hair ||
    (/阿婆|婆婆|周伯|老伯|老馬|老秦|莫老/.test(String(name || "")) ? "#c9c2b4" :
     /娘|少女|小燕|青衣|素問|舞劍|女俠|畫師|黑姬/.test(String(name || "")) ? "#3a2418" : "#241a12");
  // fx3-41 江湖人專屬四方向行走圖（11位）：按 id/名對應，懶載入
  var jh = { atie: "atie", qingyi: "qingyi", changqiang: "changqiangzhao",
    tiequan: "tiequansao", xiaoyan: "xiaoyan", wuying: "wuying", suwen: "suwen",
    xuanseng: "xuanseng", huashi: "huashi", butou: "butou",
    taishanjianke: "taishanjianke" }[def.id] ||
    { "阿鐵": "atie", "青衣": "qingyi", "長槍趙": "changqiangzhao",
      "鐵拳嫂": "tiequansao", "小燕": "xiaoyan", "無影": "wuying",
      "素問": "suwen", "玄僧": "xuanseng", "莫高畫師": "huashi",
      "開封捕頭": "butou", "泰山劍客": "taishanjianke" }[name] || null;
  return { name: name, wt: wt, robe: def.robe || "#31556e", hair: hair, jh: jh };
}
function drawNpcSprite(x, y, facing, phase, moving, look, hgt) {
  if (!look || typeof HERO_WALK === "undefined") return false;
  var set = HERO_WALK[look.wt];
  if (!set) return false;
  var dir = { down: "front", up: "back", left: "left", right: "right" }[facing] || "front";
  var frame = moving ? "walk" + (1 + Math.floor(phase / (Math.PI / 2)) % 4) : "idle";
  var k = dir + "-" + frame;
  var cv = look.jh
    ? heroSpriteFrom("jhwalk|" + look.jh + "|" + k,
        "assets/hero-" + look.jh + "-" + k + ".webp?v=" + (window.BUILD_VERSION || ""),
        null, null, true)
    : heroSpriteFrom("npcwalk|" + look.wt + "|" + k + "|" + look.robe + "|" + look.hair,
        set[k], look.robe, look.hair);
  if (!cv || cv.width < 2 || cv.height < 2) return false;
  var h = hgt || 92, w = h * cv.width / cv.height;
  var bob = moving ? 0 : Math.sin(phase * 0.4) * 1.1;
  ctx.save();
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; // fx3-130 人物 alpha 保底
  ctx.fillStyle = "rgba(50,40,20,0.28)";
  ctx.beginPath(); ctx.ellipse(x, y + 3, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.drawImage(cv, x - w / 2, y - bob - h + 4, w, h);
  ctx.restore();
  return true;
}
function drawPersonNew(x, y, facing, phase, moving, look, style, hgt) {
  if (drawNpcSprite(x, y, facing, phase, moving, look, hgt)) return;
  drawCharacter(ctx, x, y, facing, phase, moving, false, style);
}
function drawPlayerSprite(x, y, facing, phase, moving, running) {
  try { if (char && typeof weaponSwingImg === "function") weaponSwingImg(currentWeaponType(char)); } catch (e) {} // fx3-25 預載武器圖，普攻第一下都有圖揮
  // fx3-21：六武器用四方向行走圖（真左右圖，唔翻轉）；未載入完 fallback 正面人物圖
  var cv = heroWalkSprite(facing, phase, moving);
  var fourDir = !!cv;
  if (!cv) cv = heroSprite();
  if (!cv || cv.width < 2 || cv.height < 2) return false;
  var bob = fourDir ? (moving ? 0 : Math.sin(phase * 0.4) * 1.2)
    : moving ? Math.abs(Math.sin(phase)) * (running ? 5 : 3.5) : Math.sin(phase * 0.4) * 1.2;
  var h = 96, w = h * cv.width / cv.height;
  ctx.save();
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; // fx3-130 本人 alpha 永遠全可見
  ctx.fillStyle = "rgba(50,40,20,0.28)";
  ctx.beginPath(); ctx.ellipse(x, y + 3, 19, 6.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(x, y - bob);
  if (!fourDir && facing === "left") ctx.scale(-1, 1);
  if (running && moving) ctx.rotate(0.08);
  // fx3-20 武器級別光暈：lv5-8 淡白灰、lv9-15 藍、lv16+ 金；
  // 強化 +7 加強、+10 脈衝。細畫布 sprite 加 shadowBlur，唔用大畫布（fx3-18 拖影教訓）
  var _wg = char ? equippedGear(char, "weapon") : null;
  var _wdef = _wg ? GEAR_DEFS[_wg.def] : null;
  var _tier = _wdef ? gearTierOf(_wdef.lv) : 0;
  var _plus = _wg ? (_wg.plus || 0) : 0;
  if (_tier > 0 || _plus >= 7) {
    var _vis = GEAR_TIER_VISUAL[Math.max(1, _tier)];
    var _pulse = _plus >= 10 ? 0.72 + 0.28 * Math.sin(performance.now() / 260) : 1;
    var _blur = (_tier === 1 ? 7 : _tier === 2 ? 11 : 15) + (_plus >= 7 ? 6 : 0) + (_plus >= 10 ? 4 : 0);
    ctx.save();
    ctx.shadowColor = _vis.color;
    ctx.shadowBlur = _blur * _pulse;
    ctx.globalAlpha = (_tier === 1 ? 0.5 : _tier === 2 ? 0.72 : 0.88) * _pulse;
    ctx.drawImage(cv, -w / 2 - 2, -h + 2, w + 4, h + 4);
    ctx.drawImage(cv, -w / 2 - 2, -h + 2, w + 4, h + 4);
    ctx.restore();
  }
  ctx.drawImage(cv, -w / 2, -h + 4, w, h);
  // fx3-20 高級防具（lv13+）衣紋光邊：肩部光點 + 領口/下襬細線，唔遮人物；
  // lv17+ 金邊，lv13-16 銀藍邊。袍色保留玩家揀色。
  var _ag = char ? equippedGear(char, "armor") : null;
  var _adef = _ag ? GEAR_DEFS[_ag.def] : null;
  if (_adef && (_adef.lv || 1) >= 13) {
    var _trim = (_adef.lv >= 17) ? "#f2c14e" : "#bcd6ea";
    ctx.save();
    ctx.strokeStyle = _trim; ctx.fillStyle = _trim;
    ctx.globalAlpha = 0.85; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.shadowColor = _trim; ctx.shadowBlur = 5;
    // 肩部光點
    [-1, 1].forEach(function (s) {
      ctx.beginPath();
      ctx.arc(s * w * 0.30, -h * 0.735, 2.4, 0, Math.PI * 2); ctx.fill();
    });
    // 領口弧線
    ctx.beginPath();
    ctx.arc(0, -h * 0.80, w * 0.17, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    // 下襬細線
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(-w * 0.26, -h * 0.10);
    ctx.quadraticCurveTo(0, -h * 0.055, w * 0.26, -h * 0.10); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  return true;
}

function drawWeaponSwing(wt) {
  // fx3-23：武器圖揮動（先槍）。握柄錨點做旋轉中心，跟攻擊方向快出慢收揮弧。
  var cfg = (typeof WEAPON_SWING !== "undefined") ? WEAPON_SWING[wt] : null;
  if (!cfg || atkAnim <= 0) return false;
  var img = weaponSwingImg(wt);
  if (!img) return false;
  var t = 1 - Math.max(0, atkAnim) / 0.24; // 0→1
  var ease = 1 - Math.pow(1 - t, 3); // 快出慢收
  var ang = atkAngle + cfg.arcFrom + (cfg.arcTo - cfg.arcFrom) * ease;
  var ox = player.facing === "left" ? -13 : 13;
  ctx.save();
  ctx.translate(player.x + ox, player.y - 34);
  ctx.rotate(ang - cfg.axis);
  ctx.globalAlpha = t < 0.75 ? 1 : 1 - (t - 0.75) / 0.25 * 0.55;
  ctx.drawImage(img, -cfg.ax * cfg.size, -cfg.ay * cfg.size, cfg.size, cfg.size);
  ctx.restore();
  return true;
}
function drawBlade() {
  var wt = char ? currentWeaponType(char) : "blade";
  if (drawWeaponSwing(wt)) return;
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
  if (wt === "dart") {
    ctx.strokeStyle = "#5a4a6e"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(hx, hy);
    ctx.lineTo(hx + Math.cos(ang) * 15, hy + Math.sin(ang) * 15); ctx.stroke();
    ctx.fillStyle = "#9a6ae0";
    ctx.beginPath(); ctx.arc(hx + Math.cos(ang) * 16, hy + Math.sin(ang) * 16, 2.6, 0, Math.PI * 2); ctx.fill();
    return;
  }
  var len = wt === "spear" ? 74 : wt === "sword" ? 50 : 46;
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
  // batch3b-32：轉換地圖先重置離開嗰張圖（怪回滿血返出生點）；
  // 同圖傳送／演武塔擂台出入唔重置目的地，殘血喺原圖保留。
  if (z !== zone && zone !== "arena") mx32ResetZone(monsters);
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
  pushChat("[系統] 到達" + zoneDisplayName(z) + (def.lv && def.lv !== "安全區" ? "（建議 " + def.lv + "）" : "") + "。");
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
        travelTo(z, sp.x, sp.y, "馬車到達" + def.name,
          { fx: true }); // fx3-175 主動傳送播出入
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
  if ((LANZHOU_SHOP.manuals || []).indexOf(sid) >= 0) return "蘭州城書籍商人沈掌櫃";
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
  // fx3-17：沈掌櫃齊六武器第一、二招；已學顯示層數唔再賣，第二章任務書統一價
  (shop.manuals || []).forEach(function (sid) {
    var def = skillDef(sid), st = skillState(sid);
    if (!def) return;
    var wname = def.weapon === "internal" ? "內功" : WEAPON_TYPES[def.weapon].name + "招";
    var questBook = zone === "city" && char.quest.stage <= 5 && def.id === secondSkillDef().id;
    var price = questBook ? SECOND_QUEST_PRICE : def.price;
    if (st.layer > 0) {
      opts.push({ label: "《" + def.name + "》已學 " + st.layer + " 層（" + wname + "）", disabled: true, fn: function () {} });
    } else if (st.manual) {
      opts.push({ label: "《" + def.name + "》0 層 · 去蘭州秦教頭考演武", disabled: true, fn: function () {} });
    } else {
      opts.push({
        label: "買《" + def.name + "》（" + wname + (def.tier === 1 ? " · 第一招" : " Lv." + def.lv + "+") + "）· " + price + " 文" +
          (questBook ? "（第二章任務書）" : "") +
          (sid === "wuhe" && !wuheEligible() ? "（未齊五行）" : ""),
        disabled: def.tier > 1 && char.level < def.lv && !questBook,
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
    var sq = QUALITY_DEFS[gearBaseQuality(def)];
    opts.push({
      // fx3-20 商店格按品質邊框色，標籤寫明品質同級別
      borderColor: sq.color, gearTier: gearTierOf(def.lv), gearId: defId,
      label: "買" + def.name + wtag + " " + sq.name + "裝 Lv." + (def.lv || 1) + " · " + def.price + " 文" + (owned ? "（已有）" : ""),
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
    (note ? note + " " : "") + "秘籍食咗係 0 層，要返蘭州振威武館考演武先放得出（第一招免費學嗰本除外）。" +
    (zone === "city"
      ? "我度齊六種武器第一、二招秘籍，你用邊把武器就買邊本，唔使走去第二度。"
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
  if (!def || st.manual || st.layer > 0) { openGenericShop(npcName, "呢本你已經學咗啦，唔使再買。"); return; }
  var questBook = zone === "city" && char.quest.stage <= 5 && def.id === secondSkillDef().id;
  var price = questBook ? SECOND_QUEST_PRICE : def.price;
  if (def.tier > 1 && char.level < def.lv && !questBook) { openGenericShop(npcName, "等級唔夠，《" + def.name + "》要 Lv." + def.lv + "。"); return; }
  if (char.silver < price) {
    sfx("hurt");
    openGenericShop(npcName, "銀兩唔夠，《" + def.name + "》要 " + price + " 文，你得 " + char.silver + " 文。銀兩嚟自主線獎勵、懸賞同打怪，儲夠再嚟。");
    return;
  }
  char.silver -= price;
  st.manual = true; st.exp = 0;
  st.layer = def.tier === 1 && def.weapon !== "internal" ? 1 : 0; // 第一招即買即學
  syncLegacySkills(char);
  sfx("level");
  if (st.layer > 0) {
    pushChat("[系統] 學識《" + def.name + "》1 層！");
    showToast("學識《" + def.name + "》1 層！", 3200);
    persist(); renderHud(); renderSkills(); renderTracker();
    openGenericShop(npcName, "《" + def.name + "》即刻學識，換啱武器就放得出。");
    return;
  }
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
  var mult = def.mult * layerDamageMult(st.layer) * (isTrue ? 1.45 : 1);
  var skillRange = def.range + (isTrue ? 35 : 0);
  var fxColor = mxFxColor(def), fxForm = mxFxForm(def);
  // 前搖：一階 0.15s／二階 0.25s／三階以上大招 0.35s，蓄力倒吸＋踏前一步，
  // 之後先出特效同判定；內力／冷卻撳掣一刻照扣（數值唔郁）。
  function beginWindup(angle, onRelease) {
    sitting = false;
    char.mp -= def.mp; skillCd[sid] = def.cd;
    renderHud(); renderSkills();
    mxFxStartWindup(def, angle, function () {
      if (dead) return;
      atkAnim = 0.42;
      if (isTrue) mxFx3TrueRelease(def);
      onRelease();
      gainSkillLayerExp(sid);
      renderHud(); renderSkills(); renderTarget(); persist();
    });
  }
  // 增益類唔使目標：前搖後護體罩成形先生效
  if (def.kind === "buff" || def.kind === "regen") {
    beginWindup(Math.atan2(player.facing === "down" ? 1 : player.facing === "up" ? -1 : 0,
      player.facing === "left" ? -1 : player.facing === "right" ? 1 : 0), function () {
      buffs[sid] = def.dur + st.layer * 2;
      mxFxRelease("shield", fxColor, 0, 64, null, null, false);
      if (def.kind === "buff") {
        var nd = derived(char);
        char.shield = nd.maxSh;
        showToast(def.name + "！ " + (def.id === "wuhe" ? "五合歸元：攻擊 +22%、五行剋一切" :
          def.id === "houtuo" ? "防禦大增，護體補滿" : "護體上限 +40% 並補滿"), 3000);
      } else {
        showToast(def.name + "，持續回復中", 3000);
      }
      sfx("quest");
      if (char.quest.stage === 15 && sid === "jinzhong") {
        setStage(16); char.quest.kills = 0;
        showToast("內功學成！下一站塔爾寺", 3600);
      }
    });
    return;
  }
  if (target && !target.dead && isJianghuPerson(target) && !char.pkMode) {
    showToast(target.name + "係江湖人，未開紅唔會打佢。要打先開紅，再自己點選佢。", 3400);
    return;
  }
  var m = target && !target.dead ? target : pickAutoTarget(Math.max(650, skillRange + 60), skillRange + 60);
  if (mxFx3Shape(def) && mxFx3Cast({ def: def, st: st, d: d, mult: mult,
      skillRange: skillRange, fxColor: fxColor, isTrue: isTrue, m: m,
      atkAngle: atkAngle, beginWindup: beginWindup })) return;
  if (def.kind === "aoe") {
    var hitsNow = monsters.filter(function (o) {
      return !o.dead && (!isJianghuPerson(o) || (o === target && char.pkMode)) &&
        Math.hypot(o.x - player.x, o.y - player.y) < skillRange;
    });
    if (!hitsNow.length) { showToast("附近冇怪，唔好浪費內力。行埋啲怪先放。"); return; }
    if (!target && hitsNow.length) {
      lockTarget(hitsNow.slice().sort(function (a, b) {
        return questTargetRank(a) - questTargetRank(b) ||
          Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y);
      })[0]);
      m = target;
    }
    var aoeAngle = m ? Math.atan2(m.y - player.y, m.x - player.x) : atkAngle;
    beginWindup(aoeAngle, function () {
      atkAngle = aoeAngle;
      // 命中輪廓＝實際範圍：圈邊到邊判定，行出圈就唔中
      mxFxRelease(fxForm, fxColor, aoeAngle, skillRange, null, null, true);
      sfx(def.element === "fire" ? "fury" : "whirl");
      if (settings.vibration && navigator.vibrate) navigator.vibrate(24);
      if (settings.screenShake && def.tier >= 3 && typeof mx16Shake !== "undefined")
        mx16Shake = Math.max(mx16Shake, 4);
      var hits = monsters.filter(function (o) {
        return !o.dead && (!isJianghuPerson(o) || (o === target && char.pkMode)) &&
          Math.hypot(o.x - player.x, o.y - player.y) < skillRange;
      });
      if (!hits.length) { mxFxMiss(player.x, player.y); return; }
      hits.slice().forEach(function (o) {
        damageMonster(o, d.atk * mult * (0.92 + Math.random() * 0.16), false,
          { element: def.element || activeElement(), dot: def.dot, slow: def.slow,
            knock: def.knock, fxColor: fxColor, fxBig: def.tier >= 3 });
      });
    });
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
  var castAngle = Math.atan2(m.y - player.y, m.x - player.x);
  faceToward(m.x, m.y);
  beginWindup(castAngle, function () {
    atkAngle = Math.atan2(m.y - player.y, m.x - player.x);
    faceToward(m.x, m.y);
    sfx(def.kind === "volley" || def.kind === "dot" ? "swing" : "fury");
    if (settings.vibration && navigator.vibrate) navigator.vibrate(36);
    var opts = { element: def.element || activeElement(), dot: def.dot, slow: def.slow,
      knock: def.knock, fxColor: fxColor, fxBig: def.tier >= 3 };
    var distNow = Math.hypot(m.x - player.x, m.y - player.y);
    if (def.kind === "dash") {
      if (m.dead || distNow > skillRange + 70) { mxFxMiss(m.x, m.y); return; }
      var fromX = player.x, fromY = player.y - 34;
      var dx = m.x - player.x, dy = m.y - player.y, len = Math.hypot(dx, dy) || 1;
      var stop = Math.max(0, len - 62);
      moveWithSlide(player, dx / len * stop, dy / len * stop, 12, zone);
      effects.push({ kind: "v2", form: "dash", color: fxColor, x: fromX, y: fromY,
        angle: atkAngle, range: len, tx: player.x, ty: player.y - 34, life: 0, max: 0.34 });
      var nHits = (def.hits || 1) + (isTrue ? 2 : 0);
      for (var hi = 0; hi < nHits; hi++) {
        (function (hIdx) {
          mxFxDelay(hIdx * 0.07, function () {
            if (m.dead) return;
            mxFxRelease("circle", fxColor, Math.atan2(m.y - player.y, m.x - player.x),
              104, m.x, m.y - 36, false);
            if (Math.hypot(m.x - player.x, m.y - player.y) <= 180)
              damageMonster(m, d.atk * mult / nHits * (0.94 + Math.random() * 0.12), false, opts);
            else mxFxMiss(m.x, m.y);
          });
        })(hi);
      }
    } else if (def.kind === "multi") {
      var nMulti = (def.hits || 3) + (isTrue ? 2 : 0), missed = false;
      for (var mi = 0; mi < nMulti; mi++) {
        (function (mIdx) {
          mxFxDelay(mIdx * 0.09, function () {
            if (m.dead) return;
            var a2 = Math.atan2(m.y - player.y, m.x - player.x);
            mxFxRelease(fxForm, fxColor, a2, fxForm === "bolt" ? 150 : 110, m.x, m.y - 36, false);
            if (Math.hypot(m.x - player.x, m.y - player.y) <= skillRange + 44)
              damageMonster(m, d.atk * mult * ((def.hits || 3) / nMulti) * (0.9 + Math.random() * 0.2), false, opts); // fx3-88 真技加段歸一
            else if (!missed) { missed = true; mxFxMiss(m.x, m.y); }
          });
        })(mi);
      }
    } else if (def.kind === "volley" || def.kind === "dot" || def.kind === "slow" ||
               (def.kind === "stun" && skillRange > 220)) {
      var shots = (def.hits || 1) + (isTrue ? 3 : 0);
      for (var vi = 0; vi < shots; vi++) {
        (function (vIdx) {
          mxFxDelay(vIdx * 0.12, function () {
            if (m.dead && !def.spread) return;
            var tgt = m;
            if (def.spread) {
              var near = monsters.filter(function (o) {
                return !o.dead && (!isJianghuPerson(o) || o === m) &&
                  Math.hypot(o.x - m.x, o.y - m.y) < 190;
              });
              if (near.length) tgt = near[vIdx % near.length];
            }
            if (tgt.dead) return;
            var speed = def.weapon === "dart" ? 780 : 700;
            var aim = mxFxAim(player.x, player.y - 36, tgt, speed);
            spawnProjectile(player.x, player.y - 36, tgt,
              d.atk * mult * ((def.hits || 1) / shots) * (0.92 + Math.random() * 0.16), // fx3-88 真技加段歸一
              { element: opts.element, dot: def.dot, slow: def.slow,
                stun: def.kind === "stun" ? 1.6 + st.layer * 0.18 : 0,
                color: fxColor, fxColor: fxColor, fxBig: def.tier >= 3,
                straight: true, aimX: aim.x, aimY: aim.y, speed: speed });
          });
        })(vi);
      }
    } else { // stun 近戰
      mxFxRelease(fxForm, fxColor, atkAngle,
        fxForm === "beam" ? skillRange + 30 : 118, m.x, m.y - 36, false);
      if (m.dead || distNow > skillRange + 44) { mxFxMiss(m.x, m.y); return; }
      if (settings.screenShake && def.tier >= 3 && typeof mx16Shake !== "undefined")
        mx16Shake = Math.max(mx16Shake, 4);
      damageMonster(m, d.atk * mult * (0.94 + Math.random() * 0.12), false, opts);
      if (!m.dead) {
        m.stun = Math.max(m.stun || 0, 1.7 + st.layer * 0.18);
        addFloater(m.x, m.y - 128, "暈眩", "#f2d16b", 23);
        sfx("stun");
      }
    }
  });
}
function spawnProjectile(x, y, targetM, raw, opts) {
  opts = opts || {};
  var pr = {
    x: x, y: y, target: targetM, raw: raw, opts: opts,
    speed: opts.speed || 620, delay: opts.delay || 0, hostile: !!opts.hostile,
    color: opts.color || "#f2d16b", life: 0, straight: !!opts.straight, travel: 0
  };
  if (pr.straight) {
    var ax = opts.aimX != null ? opts.aimX :
      (pr.hostile ? player.x : (targetM ? targetM.x : x + 200));
    var ay = opts.aimY != null ? opts.aimY :
      (pr.hostile ? player.y - 34 : (targetM ? targetM.y - 36 : y));
    var dx = ax - x, dy = ay - y, len = Math.hypot(dx, dy) || 1;
    pr.vx = dx / len * pr.speed; pr.vy = dy / len * pr.speed;
    pr.maxTravel = len + 110;
  }
  projectiles.push(pr);
}
function updateProjectiles(dt) {
  for (var i = projectiles.length - 1; i >= 0; i--) {
    var pr = projectiles[i];
    if (pr.delay > 0) { pr.delay -= dt; continue; }
    pr.life += dt;
    if (pr.straight) {
      // 直線彈（bolt）：唔追蹤，飛到先判定；目標走開就落空，擦中其他怪照中
      var stepS = pr.speed * dt;
      pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.travel += stepS;
      if (!mxFxSaver() && !(pr.opts && pr.opts.shape === "arrow"))
        mxFxParticle({ x: pr.x, y: pr.y, vx: 0, vy: 0,
          life: 0, max: 0.2, kind: "trail", color: pr.color });
      if (pr.hostile) {
        if (!dead && !isSafeHere() &&
            Math.hypot(player.x - pr.x, (player.y - 34) - pr.y) < 38) {
          damagePlayer(pr.raw, { fromX: pr.opts.fromX != null ? pr.opts.fromX : pr.x - pr.vx * 0.1,
            fromY: pr.opts.fromY != null ? pr.opts.fromY : pr.y - pr.vy * 0.1,
            basicHit: !!(pr.opts && pr.opts.basicHit),
            lv: pr.opts.srcLv || null, color: pr.color, knock: 6 });
          if (pr.opts.trait && typeof mx17TraitHit === "function")
            mx17TraitHit({ trait: pr.opts.trait, atk: pr.opts.traitAtk || pr.raw });
          projectiles.splice(i, 1);
        } else if (pr.travel > pr.maxTravel || pr.life > 2.5) {
          projectiles.splice(i, 1);
        }
        continue;
      }
      if (pr.opts.pierce) {
        if (!pr.hitSet) pr.hitSet = [];
        for (var pmi = 0; pmi < monsters.length; pmi++) {
          var po = monsters[pmi];
          if (po.dead || pr.hitSet.indexOf(po) >= 0 ||
              (isJianghuPerson(po) && po !== pr.target)) continue;
          if (Math.hypot(po.x - pr.x, (po.y - 36) - pr.y) < 42) {
            pr.hitSet.push(po);
            damageMonster(po, pr.raw, false, pr.opts);
          }
        }
        if (pr.travel > pr.maxTravel || pr.life > 2.5) projectiles.splice(i, 1);
        continue;
      }
      var hitM = null, hitD = 40;
      for (var mi2 = 0; mi2 < monsters.length; mi2++) {
        var o = monsters[mi2];
        if (o.dead || (isJianghuPerson(o) && o !== pr.target)) continue;
        var dd = Math.hypot(o.x - pr.x, (o.y - 36) - pr.y);
        if (dd < hitD) { hitD = dd; hitM = o; }
      }
      if (hitM) {
        damageMonster(hitM, pr.raw, false, pr.opts);
        if (pr.opts.stun && !hitM.dead) {
          hitM.stun = Math.max(hitM.stun || 0, pr.opts.stun);
          addFloater(hitM.x, hitM.y - 128, "暈眩", "#f2d16b", 23);
        }
        projectiles.splice(i, 1);
      } else if (pr.travel > pr.maxTravel || pr.life > 2.5) {
        mxFxMiss(pr.x, pr.y + 36);
        projectiles.splice(i, 1);
      }
      continue;
    }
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
          damagePlayer(pr.raw, { lv: pr.opts.srcLv || null,
            basicHit: !!(pr.opts && pr.opts.basicHit) });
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
    var ang;
    if (pr.straight) ang = Math.atan2(pr.vy, pr.vx);
    else if (pr.hostile) ang = Math.atan2((player.y - 34) - pr.y, player.x - pr.x);
    else if (pr.target) ang = Math.atan2((pr.target.y - 36) - pr.y, pr.target.x - pr.x);
    else ang = 0;
    if (pr.opts && pr.opts.shape === "arrow") {
      ctx.save(); ctx.lineCap = "round";
      ctx.strokeStyle = "#8a6a42"; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pr.x - Math.cos(ang) * 26, pr.y - Math.sin(ang) * 26);
      ctx.lineTo(pr.x, pr.y); ctx.stroke();
      ctx.fillStyle = "#dfe6ec";
      ctx.beginPath();
      ctx.moveTo(pr.x + Math.cos(ang) * 7, pr.y + Math.sin(ang) * 7);
      ctx.lineTo(pr.x + Math.cos(ang + 2.6) * 7, pr.y + Math.sin(ang + 2.6) * 7);
      ctx.lineTo(pr.x + Math.cos(ang - 2.6) * 7, pr.y + Math.sin(ang - 2.6) * 7);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      return;
    }
    var tail = pr.hostile ? 20 : 34;
    var tx2 = pr.x - Math.cos(ang) * tail, ty2 = pr.y - Math.sin(ang) * tail;
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(43,33,24,0.7)"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(tx2, ty2); ctx.lineTo(pr.x, pr.y); ctx.stroke();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = pr.color; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(tx2, ty2); ctx.lineTo(pr.x, pr.y); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(tx2, ty2); ctx.lineTo(pr.x, pr.y); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(pr.x, pr.y, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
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
  if (buffs.jinzhong > 0) pills.push('<span class="buffPill" data-buff="jinzhong">金鐘 ' + Math.ceil(buffs.jinzhong) + 's</span>');
  if (buffs.tuna > 0) pills.push('<span class="buffPill" data-buff="tuna">吐納 ' + Math.ceil(buffs.tuna) + 's</span>');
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
    // fx3-166/175 水面波紋取消正式跟（素材模式唔畫，程式模式開返）
    for (var wi = 0; wi < 4 &&
        (typeof mxTestProgFxOn !== "function" ||
         mxTestProgFxOn("waterRipple")); wi++) {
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
    for (var rwi = 0; rwi < 7 &&
        (typeof mxTestProgFxOn !== "function" ||
         mxTestProgFxOn("waterRipple")); rwi++) {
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
    if (m.hero || m.duelist || m.type === "jianghu" || m.type === "hero" || m.boss) {
      drawPersonNew(m.x, m.y, m.facing, m.phase, m.moving,
        npcLookFor(m.name, { weapon: m.weapon, robe: robe }),
        { robe: robe, sash: "#c0392b", skin: "#f2c79b", hair: "#17141c" }, m.boss ? 104 : 94);
    } else {
      drawCharacter(ctx, m.x, m.y, m.facing, m.phase, m.moving, m.moving, { robe: robe, sash: "#c0392b", skin: "#f2c79b", hair: "#17141c" });
    }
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
  if (st === 1) return "新功能《打造》：強化任何裝備到 +3（而家最高 +" + char.craft.maxPlusEver + "）";
  if (st === 2) return "新功能《打造》：組合鑲一粒石入裝備（失敗石會碎，裝備冇事）";
  if (st === 3) return (typeof window !== "undefined" && window.MX_BETA)
    ? "新功能《打造》：返蘭州城鐵匠鋪向鐵匠老魯交任務"
    : "新功能《打造》：分解一件唔用嘅裝備（白裝都得）";
  if (st === 4) return "新功能《打造》：返蘭州城鐵匠鋪向鐵匠老魯交任務";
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
      showToast("新功能《打造》：下一步組合鑲石", 3400);
  }
  if (q.stage === 2 && (char.craft.combineOk > q.base || anyFilledSocket())) {
    // 接任務前分解過都計（同強化 +3、已鑲石一樣，唔使重做）
    // 內測冇分解：鑲石完成直接去交任務段，引導完得到
    if (typeof window !== "undefined" && window.MX_BETA) {
      q.stage = 4; advanced = true;
      showToast("新功能《打造》：返鐵匠鋪交任務", 3400);
    } else {
      q.stage = 3; q.base = char.craft.decompTotal > 0 ? char.craft.decompTotal - 1 : 0; advanced = true;
      showToast("新功能《打造》：下一步分解裝備", 3400);
    }
  }
  if (q.stage === 3 && typeof window !== "undefined" && window.MX_BETA) {
    q.stage = 4; advanced = true; // 舊內測存檔卡喺分解段都放行
  }
  if (q.stage === 3 && char.craft.decompTotal > q.base) {
    q.stage = 4; advanced = true;
      showToast("新功能《打造》：返鐵匠鋪交任務", 3400);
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
      "，只損失" + MAT_DEFS[stoneId].name + (needJade ? "、玉屑 ×1" : "") + "同 " + cost + " 文。（成功率 " + rb.total + "%）" +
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
  if (!craftStoneId) return fail("先撳一粒組合石，會自動選空槽。", true);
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
  var enhChance = lv >= 16 ? 0.24 : lv >= 10 ? 0.22 : lv >= 6 ? 0.2 : 0.16; // batch3b-30 基本強化石跟得上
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
        '<span class="ci" style="background:' + mdef.color + '">'  + mxMatIconImg(id) + "</span>" +
        '<span class="cm"><span class="cn">' + mdef.name + " · " + STAT_LABELS[mdef.stat] +
        statValText(mdef.stat, mdef.val) + '</span><span class="cd" style="display:block">' +
        (reason ? reason : "啱鑲呢件裝備") + '</span></span><span class="cc">×' + matCount(id) + "</span></button>";
    });
  } else if (craftTab === "enhance") {
    left += '<div class="craftSecT">強化石</div>';
    ["enh1", "enh2", "enh3", "jade_shard", "luck_jade"].forEach(function (id) {
      var mdef = MAT_DEFS[id];
      left += '<div class="craftItem"><span class="ci" style="background:' + mdef.color + '">'  + mxMatIconImg(id) +
        '</span><span class="cm"><span class="cn">' + mdef.name + '</span><span class="cd" style="display:block">' +
        mdef.desc + '</span></span><span class="cc">×' + matCount(id) + "</span></div>";
    });
  } else {
    left += '<div class="craftSecT">分解材料</div>';
    ["iron_scrap", "silk_thread", "jade_shard"].forEach(function (id) {
      var mdef = MAT_DEFS[id];
      left += '<div class="craftItem"><span class="ci" style="background:' + mdef.color + '">'  + mxMatIconImg(id) +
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
        (mdef ? mxMatIconImg(sid) : "空") + "<small>" +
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
        "、銀 " + cost + " 文<br>失敗唔碎裝、唔跌級（只扣材料同銀兩）；+7 起多用 1 粒玉屑。</div>";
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
      right += '<div id="craftCost">① 揀裝備 → ② 撳組合石（自動選空槽）→ ③ 開始組合<br>失敗只會碎石，唔會碎裝；已有石可 150 文完整拆返。</div>';
      goLabel = "先揀石"; goDisabled = true;
    }
  } else {
    if (g) {
      var y = decomposeYield(g);
      var returned = (g.sockets || []).filter(Boolean);
      right += '<div id="craftRateLab">分解得到</div><div id="craftRate" style="font-size:calc(var(--u)*30px)">' +
        yieldText(y) + "</div>";
      if (gearQuality(g) === "purple" || (g.plus || 0) >= 1)
        right += '<div style="background:#7a1f14;color:#ffe9b0;font-weight:900;border-radius:8px;padding:6px 8px;margin:4px 0">⚠️ ' +
          QUALITY_DEFS[gearQuality(g)].name + "裝" + ((g.plus || 0) ? " +" + g.plus : "") + "，建議保留，分解冇得返轉頭</div>";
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
    ((matCount("luck_jade") > 0 && !(craftTab === "enhance" && g && (g.plus || 0) >= 10) && char.luck.val < 100) ? "" : " disabled") + ">洗玉加氣運(80%+30) ×" + matCount("luck_jade") + "</button>" +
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
  // batch3b-30：每日獎勵跟等級走，後期唔再係象徵式 600 文
  var dailySilver = 400 + char.level * 120;
  var dailyExp = Math.round(expNeed(char.level) * 0.04);
  char.silver += dailySilver;
  var stoneId = char.level >= 18 ? "enh3" : char.level >= 12 ? "enh2" : "enh1";
  addMat(stoneId, 2);
  addMat("luck_jade", 1);
  gainExp(dailyExp);
  sfx("quest");
  pushChat("[打造] 每日打造懸賞完成，得到 " + dailySilver + " 文、" + MAT_DEFS[stoneId].name + " ×2、洗玉 ×1、經驗 " + dailyExp + "。");
  persist(); renderHud(); renderSkills();
  talkSmith(name, "好手勢！" + dailySilver + " 文、" + MAT_DEFS[stoneId].name + "兩粒、洗玉一粒，收好。聽日再嚟。");
}
function acceptCraftQuest(name) {
  char.craftQuest.stage = 1;
  char.craftQuest.base = 0;
  addMat("enh1", 3);
  addMat("st_atk", 1);
  addMat("st_def", 1);
  sfx("quest");
  pushChat("[新功能] 打造引導開始。老魯送咗初級強化石 ×3、逆根石 ×1、玄玉 ×1。");
  checkCraftQuest();
  persist(); renderTracker(); renderSkills();
  openDialogue(name,
    "新功能引導，學打造。記住三句：組合會碎石、強化唔碎裝、成功率公開。呢度三粒初級強化石、一粒逆根石、一粒玄玉送你。" +
    "第一步：強化任何一件裝備到 +3（著緊嗰件都得，失敗唔跌級）。之後鑲一粒石、分解一件裝備，返嚟交任務。",
    [{ label: "打開打造", fn: function () { openCraft("enhance"); } },
     { label: "遲啲先", ghost: true, fn: closeDialogue }]);
}
function finishCraftQuest(name) {
  char.craftQuest.stage = 5;
  char.silver += 8000;
  char.skillPoints += 40;
  addMat("enh2", 3);
  addMat("luck_jade", 2);
  gainExp(9000);
  sfx("quest");
  pushChat("[新功能] 打造引導完成！得到 8000 文、技能點 40、中級強化石 ×3、洗玉 ×2、經驗 9000。");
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
  { id: "atie", name: "阿鐵", weapon: "blade", role: "dmg", robe: "#6e4a2f", sash: "#c0392b", cost: 6000, lvReq: 15, element: "metal", desc: "刀客，攻守均衡" },
  { id: "qingyi", name: "青衣", weapon: "sword", role: "dmg", robe: "#31556e", sash: "#f6ecd2", cost: 7000, lvReq: 16, element: "water", desc: "劍客，攻速快" },
  { id: "changqiang", name: "長槍趙", weapon: "spear", role: "tank", robe: "#7a3b2e", sash: "#f2d16b", cost: 9000, lvReq: 18, element: "earth", desc: "槍客，血厚頂怪" },
  { id: "tiequan", name: "鐵拳嫂", weapon: "fist", role: "dmg", robe: "#c97b2d", sash: "#8c2b21", cost: 9000, lvReq: 18, element: "fire", desc: "拳師，亂拳打死老師傅" },
  { id: "xiaoyan", name: "小燕", weapon: "bow", role: "dmg", robe: "#4a7a3a", sash: "#f6ecd2", cost: 11000, lvReq: 20, element: "wood", desc: "弓手，遠程支援" },
  { id: "wuying", name: "無影", weapon: "dart", role: "dmg", robe: "#3a3a44", sash: "#c0392b", cost: 13000, lvReq: 22, element: "metal", desc: "暗器手，出手無影" },
  { id: "suwen", name: "素問", weapon: "sword", role: "heal", robe: "#e8e0c8", sash: "#2e7d74", cost: 14000, lvReq: 20, element: "wood", desc: "醫者，治療全隊" },
  { id: "xuanseng", name: "玄僧", weapon: "fist", role: "tank", robe: "#c97b2d", sash: "#8c2b21", cost: 16000, lvReq: 24, element: "earth", desc: "武僧，金鐘護體頂前排" }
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
// fx3-124 陣法大改第一期：唔再企陣位、冇被動加成，威力放晒落主動陣法技。
// 全隊留喺隊長聚氣圈內約 8 秒儲滿，再全隊同步撳掣（3 秒窗口）發動。
var FORMATION_DEFS = [
  { id: "snake", name: "一字長蛇陣", icon: "蛇", color: "#8fe388", ring: "snake", ringColor: "#2fbf9a",
    desc: "陣技：全隊一線突進，穿透沿途敵人（全隊攻擊力合算 ×1.5）" },
  { id: "four", name: "四象陣", icon: "象", color: "#7ac7f2", ring: "diamond", ringColor: "#e8b93d",
    desc: "陣技：5 秒護體上限 +25%、受傷 −25%，即時回護體至六成" },
  { id: "bagua", name: "八卦陣", icon: "卦", color: "#c9a8ff", ring: "octagon", ringColor: "#8fa8c8",
    desc: "陣技：即時回復內力上限 30%，所有技能剩餘冷卻減 30%" },
  { id: "yan", name: "雁行陣", icon: "雁", color: "#ffe08a", ring: "chevron", ringColor: "#4db8e8",
    desc: "陣技：5 秒全隊移速 +25%、攻速 +20%" }
];
function formationDef(id) {
  for (var i = 0; i < FORMATION_DEFS.length; i++) if (FORMATION_DEFS[i].id === id) return FORMATION_DEFS[i];
  return FORMATION_DEFS[0];
}
// fx3-125：聚氣圈形狀/顏色按陣法分（判定半徑 260 不變，形狀外接約等於判定圈）。
// 陣卡小圖示同地上圈用同一形狀語言，玩家學得識對應。
function mxFormRingSvg(f) {
  var c = (f && f.ringColor) || "#e8b93d", sh = (f && f.ring) || "circle";
  var inner = "";
  if (sh === "snake") inner = '<ellipse cx="20" cy="12" rx="18" ry="7"/><path d="M4 12h32"/>';
  else if (sh === "diamond") inner = '<polygon points="20,2 38,12 20,22 2,12"/>';
  else if (sh === "octagon") inner = '<polygon points="12,3 28,3 37,8 37,16 28,21 12,21 3,16 3,8"/><circle cx="20" cy="12" r="3.5"/>';
  else if (sh === "chevron") inner = '<polygon points="2,7 20,20 38,7 30,5 20,12 10,5"/>';
  else if (sh === "star") inner = '<circle cx="20" cy="12" r="8"/><path d="M20 1v5M20 18v5M5 12h6M29 12h6M9 4l4 4M27 16l4 4M31 4l-4 4M13 16l-4 4"/>';
  else if (sh === "square") inner = '<rect x="4" y="3" width="32" height="18"/>';
  else if (sh === "spiral") inner = '<path d="M20 12m-3 0a3 3 0 1 1 3 3a6 6 0 1 1-6-6a9 9 0 1 1 9 9"/>';
  else if (sh === "flame") inner = '<path d="M4 12q4-8 8 0q4-9 8-1q4-8 8 0q4-7 8 1q-2 8-8 8H12q-6 0-8-8z"/>';
  else inner = '<circle cx="20" cy="12" r="9"/>';
  return '<svg class="mxFormRingIco" viewBox="0 0 40 24" aria-hidden="true" fill="none" stroke="' +
    c + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">' + inner + "</svg>";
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
  // batch3b-19：名冊可招齊全部江湖人（11位），出戰仍最多2位（連你3/3），其餘後備唔刪人
  if (m.party.length >= COMPANION_DEFS.length) { showToast("名冊滿咗（" + COMPANION_DEFS.length + "位江湖人已招齊）", 3400); return false; }
  if (char.level < def.lvReq) { showToast("要 Lv." + def.lvReq + " 先請得郁" + def.name, 3200); return false; }
  if (char.silver < def.cost) { showToast("銀兩唔夠，請" + def.name + "要 " + def.cost + " 文", 3200); return false; }
  char.silver -= def.cost;
  var goActive = activeParty().length < 2;
  m.party.push({ id: id, lv: Math.max(def.lvReq, char.level - 2), exp: 0, active: goActive });
  ensurePartyRuntime();
  sfx("quest");
  pushChat("[隊伍] " + def.name + "（" + WEAPON_TYPES[def.weapon].name + "）加入" +
    (goActive ? "出戰" : "後備") + "。出戰 " + (activeParty().length + 1) +
    "/3 人（連你），全隊留喺聚氣圈內儲滿能量，一齊撳掣放陣法技。" +
    (goActive ? "" : "去隊伍頁「隊友」換佢上陣。"));
  showToast(def.name + (goActive ? "加入出戰！" : "加入後備（出戰已滿 3/3）"), 3400);
  if (m.ch5 === 2) m6Ch5Advance(3, "隊友有啦。開隊伍面板揀陣法，全隊入聚氣圈儲氣放陣法技。");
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
  showToast("變陣：" + def.name + "（" + def.desc + "）", 3600);
  pushChat("[陣法] 全隊變" + def.name + "：" + def.desc + "。全隊留喺隊長聚氣圈內約 8 秒儲滿，再一齊撳掣發動。");
  if (typeof mxFormOnFormationChanged === "function") mxFormOnFormationChanged();
  persist();
  if (panelOpen) renderPanel();
}
function setOrder(order) {
  m6().order = order;
  var label = order === "attack" ? "攻擊" : order === "stay" ? "待命" : "跟隨";
  showToast("隊伍指令：" + label, 2400);
  var reply = { attack: "收到！我哋主動搵怪打，江湖人唔會亂掂。", stay: "收到，我哋喺度待命，唔走遠。",
    follow: "收到，跟實你，入返聚氣圈。" }[order] || "收到。";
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
// fx3-124：陣位取消。formationSlots 只保留做隊友跟隨錨點（唔再畫圈、唔計加成），
// 形狀跟返各陣嘅隊形，跟隨時自然排隊；聚氣判定用隊長身邊半徑圈（05 狀態機）。
function formationSlots() {
  var m = m6(), fv = facingVec(), bx = -fv[0], by = -fv[1], px = -fv[1], py = fv[0];
  var OFF = {
    snake:    [[82, -16], [148, 16]],
    four:     [[26, -118], [26, 118]],
    bagua:    [[76, -96], [76, 96]],
    yan:      [[88, -94], [88, 94]],
    tiangang: [[-92, -74], [-92, 74]],
    dizai:    [[14, -82], [14, 82]],
    fenghou:  [[44, -138], [44, 138]],
    huolin:   [[-98, 0], [98, 0]]
  };
  var offs = OFF[m.formation] || OFF.snake;
  return activeParty().map(function (member, i) {
    var o = offs[i] || offs[offs.length - 1];
    return { id: member.id,
      x: player.x + bx * o[0] + px * o[1],
      y: player.y + by * o[0] + py * o[1] };
  });
}
// fx3-124：舊企位狀態退役。active = 陣法能量儲滿/同步窗口中（俾舊呼叫點兼容），
// bonus 永遠空（被動加成已取消）。真狀態機喺 05 mxFormState()。
function formationStatus() {
  var st = (typeof mxFormState === "function") ? mxFormState() : null;
  if (!st) return { active: false, frac: 0, inPos: 0, alive: 0, bonus: {} };
  return { active: st.phase === "ready" || st.phase === "window",
    frac: st.energy / 100, inPos: st.inCount, alive: st.parts.length, bonus: {} };
}
function formationBonus(c) { return {}; } // fx3-124 被動加成取消
function gainCompanionExp(n) {
  var m = m6();
  m.party.forEach(function (member) {
    var rt = partyRuntime.members[member.id];
    if (member.active && rt && rt.hp <= 0) return;
    normalizeCompanionExp(member, char.level);
    if (member.lv >= 60) return; // 滿級凍結累積，唔再谷爆經驗顯示
    member.exp += member.active ? n : Math.ceil(n / 2); // 後備都有半經驗，換人唔甩級
    var cap = companionLevelCap(member, char.level);
    while (member.lv < cap && member.exp >= companionExpNeed(member.lv)) {
      member.exp -= companionExpNeed(member.lv); member.lv++;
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
  var hp = Math.round((650 + lv * 78) * (1 + Math.max(0, lv - 25) * 0.04) * 2.4); // fx3-8 江湖人血×1.5
  var atk = Math.round((26 + lv * 2.1) * (1 + Math.max(0, lv - 25) * 0.015) * 1.7); // batch3b-30 跟新怪曲線
  var m = monster(5000 + idx, "hero", spot[4], spot[5], {
    name: name, lv: lv, hp: hp, atk: atk, aggroRange: opts.aggro ? 320 : 0,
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
  var hp = Math.round((800 + rival.lv * 105) * (1 + Math.max(0, rival.lv - 35) * 0.06) * 2.25) // fx3-8 對手血×1.5, atk = Math.round((30 + rival.lv * 2.5) * (1 + Math.max(0, rival.lv - 35) * 0.02) * 1.6); // batch3b-30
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
  if (m.ch5 === 0) return char.level >= 20 ? "主線第五章上《黃河四鬼》：去鄭州搵知府接任務（建議 Lv.20，Boss 四鬼建議 Lv.23）" : "主線第五章上《黃河四鬼》未開：要 Lv.20（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔／刷裝強化";
  if (m.ch5 === 1) return "主線第五章上《黃河四鬼》：去鄭州府衙搵知府報到";
  if (m.ch5 === 2) return "主線第五章上《黃河四鬼》：去黃河渡口打倒水匪／鯉精";
  if (m.ch5 === 3) return "主線第五章上《黃河四鬼》：去黃河渡口打倒水匪／鯉精";
  if (m.ch5 === 4) return "主線第五章上《黃河四鬼》：去黃河渡口打倒水匪／鯉精 " + Math.min(k, 4) + "/4";
  if (m.ch5 === 5) return "主線第五章上《黃河四鬼》：打倒黃河四鬼 " + Math.min(k, 4) + "/4（建議 Lv.23）";
  if (m.ch5 === 6) return (typeof mxQLocked === "function" && mxQLocked("5b")) ? "主線第五章中《秦陵刑天》未開：要 Lv.25（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔／刷裝強化" : "主線第五章中《秦陵刑天》：去秦陵打倒兵俑／祭俑 " + Math.min(k, 4) + "/4";
  if (m.ch5 === 7) return "主線第五章中《秦陵刑天》：打倒頭目刑天（建議 Lv.29）";
  if (m.ch5 === 8) return (typeof mxQLocked === "function" && mxQLocked("5c")) ? "主線第五章下《龍門校尉》未開：要 Lv.31（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔／刷裝強化" : "主線第五章下《龍門校尉》：去龍門打倒石猿／刀客 " + Math.min(k, 4) + "/4";
  if (m.ch5 === 9) return "主線第五章下《龍門校尉》：打倒頭目矮人校尉（建議 Lv.35）";
  if (m.ch5 === 10) return "主線第五章下《龍門校尉》：返鄭州府衙向知府交任務";
  if (m.ch5 === 11) return "主線第五章下《龍門校尉》：返鄭州府衙向知府交任務";
  if (m.ch5 === 12) return "主線第五章下《龍門校尉》：返鄭州府衙向知府交任務";
  if (m.ch5 === 13) return "主線第五章下《龍門校尉》：返鄭州府衙向知府交任務";
  return "";
}
function m6QuestMark() {
  if (!char || char.quest.stage < 20) return null;
  var m = m6();
  if (m.ch5 === 0 && char.level >= 20) return { zone: "zhengzhou", x: 420, y: 820 };
  if (m.ch5 === 1 || m.ch5 === 12 || m.ch5 === 13) return { zone: "zhengzhou", x: 420, y: 820 };
  if (m.ch5 === 2) return { zone: "zhengzhou", x: 1500, y: 820 };
  if (m.ch5 === 4 || m.ch5 === 5) return { zone: "huanghe", x: 1500, y: 850 };
  if (m.ch5 === 6 || m.ch5 === 7) {
    if (typeof mxQLocked === "function" && mxQLocked("5b")) return null; // 鎖住唔標記唔導航入高級區
    return { zone: "qinling", x: 1600, y: 850 };
  }
  if (m.ch5 === 8 || m.ch5 === 9) {
    if (typeof mxQLocked === "function" && mxQLocked("5c")) return null;
    return { zone: "longmen", x: 1600, y: 900 };
  }
  if (m.ch5 === 10) return { zone: "zhengzhou", x: 940, y: 820 };
  return null;
}
function m6OnKill(mon) {
  if (!char) return;
  gainCompanionExp(Math.max(4, Math.round(((mon.mx30ExpGain != null ? mon.mx30ExpGain : mon.exp) || 20) * 0.35)));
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
  if (stageTypes[m.ch5] && stageTypes[m.ch5].indexOf(mon.type) >= 0 &&
      !(typeof mxQLocked === "function" && ((m.ch5 === 6 && mxQLocked("5b")) || (m.ch5 === 8 && mxQLocked("5c"))))) {
    m.ch5Kills++;
    var need = 4;
    if (m.ch5Kills >= need) {
      var nextMsg = {
        4: "黃河清靜啦。河神廟一帶有黃河四鬼，去收拾佢哋。",
        5: "四鬼除咗！下一站秦陵，小心地上機關圈。",
        6: "秦陵外圍清咗。地宮門前有刑天，帶齊隊友同藥。",
        8: "龍門外圍清咗。矮人校尉喺東邊，係一場硬仗。"
      }[m.ch5];
      var _nx = m.ch5 + 1;
      m6Ch5Advance(_nx, nextMsg);
      if (_nx === 6 && typeof mxQSubReward === "function") mxQSubReward("5a", 6000, 30, 5000, "第五章上《黃河四鬼》完成");
      if (_nx === 6 && typeof mxQLockCheck === "function") mxQLockCheck("5b", 25, "第五章中《秦陵刑天》");
    } else renderTracker();
  }
  if (mon.type === "xingtian" && m.ch5 === 7) {
    m6Ch5Advance(8, "刑天倒下！去龍門，石猿刀客等緊你。");
    if (typeof mxQSubReward === "function") mxQSubReward("5b", 9000, 45, 8000, "第五章中《秦陵刑天》完成");
    if (typeof mxQLockCheck === "function") mxQLockCheck("5c", 31, "第五章下《龍門校尉》");
  }
  if (mon.type === "dwarf" && m.ch5 === 9) {
    m6Ch5Advance(13, "矮人校尉敗咗！返鄭州府衙交任務。比武同開紅洗名去任務頁新功能引導學。");
  }
}
function m6OnArrive(z) {
  if (!char) return;
  m6EnsureHeroes(z);
  ensurePartyRuntime();
  // 隊友跟住傳送，企返身邊陣位附近
  Object.keys(partyRuntime.members).forEach(function (id, i) {
    var rt = partyRuntime.members[id];
    rt.x = player.x - 80 - i * 44; rt.y = player.y + 46 + (i % 2) * 34;
    if (isSafeHere()) rt.hp = companionMaxHp(m6().party.filter(function (p) { return p.id === id; })[0] || { id: id, lv: 1 });
  });
  partyRuntime.guards = [];
  partyRuntime.guardWarned = false;
  if (isSafeHere() && char.infamy >= 60) {
    showToast("紅名入城！捕快嚟緊，商店唔做你生意，快啲洗名", 4200);
    pushChat("[江湖] 紅名入安全區：官府捕快追捕中，商店拒絕交易。洗名丹或者鄭州知府可以洗名。");
  } else if (isSafeHere() && char.infamy >= 20) {
    pushChat("[江湖] 黃名入城，惡名 " + Math.floor(char.infamy) + "，喺安全區慢慢退，唔好再殺人。");
  }
  var m = m6();
  if (m.ch5 === 0 && char.level >= 20 && z === "zhengzhou") {
    m6Ch5Advance(1, "到鄭州啦，去府衙搵知府。");
  }
  renderTracker();
}
function m6NpcMark(npc) {
  if (!char) return null;
  var m = m6();
  if (npc.role === "guide" && zone === "zhengzhou" && (m.ch5 === 1 || m.ch5 === 13)) return m.ch5 === 13 ? "?" : "!";
  if (npc.role === "party" && m.ch5 === 2) return "!";
  if (npc.role === "duel" && m.ch5 === 10) return "!";
  if (npc.role === "quest" && char.quest.stage >= 20 && m.ch5 === 0 && char.level >= 20) return "!";
  return null;
}
function m6Talk(npc) {
  var m = m6();
  if (npc.role === "duel") { openDuelDialogue(npc.def.name); return true; }
  if (npc.role === "party") {
    openDialogue(npc.def.name,
      "江湖路遠，有隊友先行得遠。三人隊：你加兩位出戰隊友，其餘隊友做後備隨時換人；揀啱陣法，全隊入聚氣圈儲氣，一齊撳掣放陣法技。" +
      "隊友會自己打怪、醫者會治療，倒下返安全區就復活。去隊伍面板招募啦。",
      [{ label: "開隊伍面板", fn: function () { closeDialogue(); setPanel(true, "party"); } },
       { label: "遲啲先", ghost: true, fn: closeDialogue }]);
    return true;
  }
  if (npc.role === "quest" && char.quest.stage >= 20 && m.ch5 === 0 && char.level >= 20) {
    openDialogue("里正周伯",
      "主線第五章上《黃河四鬼》啦。鄭州知府出咗招賢榜，之後秦陵刑天、龍門矮人校尉分三段打，夠級先開下一段。" +
      "嗰邊興組隊同陣法，仲有比武排名。搭馬車去鄭州，或者由華清池東邊路口行過去。",
      [{ label: "接第五章上 · 去鄭州", fn: function () {
          m6Ch5Advance(1, "去鄭州府衙搵知府報到。");
          closeDialogue();
        } },
       { label: "遲啲先", ghost: true, fn: closeDialogue }]);
    return true;
  }
  if (npc.role === "guide" && zone === "zhengzhou") {
    var opts = [];
    if (m.ch5 === 1 && char.level < 20) {
      opts.push({ label: "第五章上要 Lv.20 先開（你 Lv." + char.level + "）", fn: function () {
        openDialogue("鄭州知府", "黃河四鬼唔係講笑，第五章上要 Lv.20 先接得。你而家 Lv." + char.level +
          "，先刷怪、接懸賞、打演武同試煉塔、刷裝強化，夠級再嚟，任務等你。",
          [{ label: "去升級", fn: closeDialogue }]);
      } });
    }
    if (m.ch5 === 1 && char.level >= 20) {
      opts.push({ label: "接第五章上《黃河四鬼》", fn: function () {
        m6Ch5Advance(4, "去黃河渡口打水匪鯉精。招募隊友同陣法去任務頁新功能引導學，唔阻主線。");
        openDialogue("鄭州知府",
          "黃河四鬼截船，先清渡口水匪鯉精，再收拾四鬼。秦陵同龍門之後分段開，夠級先去。" +
          "比武場可以練手，野外開紅殺江湖人會加惡名，紅名官府追捕，記得洗名。",
          [{ label: "知道啦", fn: closeDialogue }]);
      } });
    }
    if (m.ch5 === 13) {
      opts.push({ label: "交第五章 · 領獎勵", fn: function () {
        m6().ch5 = 14;
        // 未派細章一次過補足（舊存檔進行中收足舊全額；新玩家只剩尾段）
        var rw = (typeof mxQChapterTurnIn === "function")
          ? mxQChapterTurnIn(["5a", "5b", "5c"]) : { silver: 15000, skill: 75, exp: 15000 };
        char.silver += rw.silver; char.skillPoints += rw.skill;
        addMat("enh3", 3); addMat("wash_name", 2);
        gainExp(rw.exp);
        sfx("quest");
        pushChat("[任務] 第五章完成！得到 " + rw.silver + " 文、技能點 " + rw.skill + "、高級強化石 ×3、洗名丹 ×2、經驗 " + rw.exp + "（三段尾獎總額同舊全額一樣）。");
        persist(); renderHud(); renderTracker();
        openDialogue("鄭州知府",
          "四鬼、刑天、矮人校尉都除咗，比武有排名，開紅識收刀洗名——你已經係一方人物。" +
          "之後龍門練到 Lv.40，五招練層、套裝強化、比武排名，就係你嘅江湖。",
          [{ label: "多謝知府", fn: closeDialogue }]);
      } });
    }
    if (char.infamy > 0) {
      var washCost = Math.max(200, Math.round(char.infamy * 12));
      opts.push({ label: "俾錢洗名 · " + washCost + " 文（惡名清零）", disabled: char.silver < washCost, fn: function () {
        if (char.silver < washCost) return;
        char.silver -= washCost;
        char.infamy = 0;
        sfx("quest");
        pushChat("[江湖] 知府收咗 " + washCost + " 文，惡名清零，回復白名。");
        showToast("洗名完成，白名啦", 3200);
        hudCache = ""; persist(); renderHud();
        m6CheckWashStage();
        closeDialogue();
      } });
      if (matCount("wash_name") > 0) {
        opts.push({ label: "服洗名丹（惡名 -40，有 " + matCount("wash_name") + " 粒）", fn: function () {
          washName(true); closeDialogue();
        } });
      }
    }
    opts.push({ label: "告辭", ghost: true, fn: closeDialogue });
    openDialogue("鄭州知府",
      (m.ch5 === 1 ? "你就係蘭州嚟嘅俠客？第五章嘅事，聽我講。" :
       m.ch5 >= 2 && m.ch5 <= 12 ? "第五章進度：" + m6QuestText() + "。惡名 " + Math.floor(char.infamy) +
         (char.infamy >= 60 ? "，紅名！捕快追緊你，快啲洗名。" : char.infamy >= 20 ? "，黃名，小心啲。" : "，白名，好。") :
       m.ch5 === 13 ? "返嚟啦？四鬼刑天校尉都除咗，嚟領獎啦。" :
       "鄭州係中原門戶：比武場、招賢館、懸賞榜齊全。紅名嚟我度可以俾錢洗名。"),
      opts);
    return true;
  }
  if (npc.role === "guide" && (zone === "huanghe" || zone === "qinling" || zone === "longmen")) {
    var hints = {
      huanghe: "黃河水急，北邊係河，橋喺中間。水匪鯉精 Lv.20+，河神廟一帶有黃河四鬼，四隻都係頭目，帶隊友打穩陣啲。野外有江湖人，開紅先打得，殺咗加惡名。",
      qinling: "秦陵機關多：地上紅圈係陷阱，踩入去扣血減速，繞路行。兵俑祭俑 Lv.25+，地宮門前刑天係頭目。第五招秘籍喺古物商度買，考演武要返蘭州。",
      longmen: "龍門石窟，石猿刀客蛟龍 Lv.32+，矮人校尉喺東邊。練到 Lv.40 就係而家嘅頂。珍寶商有龍門套裝同第五招秘籍。"
    };
    openDialogue(npc.def.name, hints[zone], [{ label: "知道啦", fn: closeDialogue }]);
    return true;
  }
  return false;
}


// ---- 隊伍面板 ----
function renderPartyPanel() {
  var m = m6(), fs = formationStatus();
  var html = '<div class="pTitle">隊伍 · 陣法</div>';
  html += '<div class="pointsBanner" style="text-align:left">出戰 ' + (activeParty().length + 1) + '/3 人隊 · ' +
    formationDef(m.formation).name + (fs.active ? "就緒，全隊撳掣發動" :
      m.party.length ? "聚氣放陣技（全隊入聚氣圈儲滿一齊撳掣）" : "（招募隊友先聚到氣）") + "</div>";
  html += '<div class="pSec"><div class="pTitle">陣法（切換冷卻 8 秒）</div></div>';
  FORMATION_DEFS.forEach(function (f) {
    html += itemRow(f.icon, m.formation === f.id ? "#c0392b" : "#5a4630", f.name,
      f.desc + (m.formation === f.id ? " · 使用中" : ""),
      '<button class="useBtn" type="button" data-formation="' + f.id + '"' +
      (m.formation === f.id ? " disabled" : "") + ">變陣</button>");
  });
  html += '<div class="pSec"><div class="pTitle">隊伍指令</div></div>';
  html += '<div class="filterRow">' +
    [["follow", "跟隨"], ["attack", "攻擊"], ["stay", "待命"]].map(function (o) {
      return '<button class="filterBtn" type="button" data-order="' + o[0] + '" aria-pressed="' +
        String(m.order === o[0]) + '">' + o[1] + "</button>";
    }).join("") + "</div>";
  html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
    "跟隨：跟實你，怪埋身先還手。攻擊：主動打你嘅目標同附近怪。待命：企定唔郁（聚氣要入圈，待命會拖慢）。" +
    "醫者會治療全隊；隊友倒下返安全區復活。</div>";
  html += '<div class="pSec"><div class="pTitle">隊友</div></div>';
  if (!m.party.length) html += '<div class="pSec" style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">未有隊友。招募一位，有隊友先聚到氣放陣法技。</div>';
  ensurePartyRuntime();
  m.party.forEach(function (member) {
    var def = companionDef(member.id), rt = partyRuntime.members[member.id];
    var hpPct = rt ? Math.max(0, Math.round(rt.hp / companionMaxHp(member) * 100)) : 100;
    html += itemRow(WEAPON_TYPES[def.weapon].icon, def.robe,
      def.name + " Lv." + member.lv + "（" + WEAPON_TYPES[def.weapon].name + " · " +
      (def.role === "heal" ? "醫者" : def.role === "tank" ? "前排" : "輸出") + "）",
      def.desc + " · " + companionGearName(member) + " · 生命 " + hpPct + "% · " + companionExpText(member),
      '<button class="useBtn" type="button" data-dismiss="' + def.id + '">離隊</button>');
  });
  html += '<div class="pSec"><div class="pTitle">招募（銀兩 ' + char.silver + " 文）</div></div>";
  COMPANION_DEFS.forEach(function (def) {
    var joined = m.party.some(function (p) { return p.id === def.id; });
    var can = !joined && m.party.length < COMPANION_DEFS.length && char.level >= def.lvReq && char.silver >= def.cost;
    html += itemRow(WEAPON_TYPES[def.weapon].icon, def.robe,
      def.name + "（" + WEAPON_TYPES[def.weapon].name + " · " +
      (def.role === "heal" ? "醫者" : def.role === "tank" ? "前排" : "輸出") + "）",
      def.desc + " · Lv." + def.lvReq + "+ · " + def.cost + " 文",
      joined ? '<button class="useBtn" type="button" disabled>已入隊</button>'
        : '<button class="useBtn" type="button" data-recruit="' + def.id + '"' + (can ? "" : " disabled") + ">招募</button>");
  });
  html += '<div class="pSec"><div class="pTitle">比武排名</div></div>';
  html += '<div class="kvRow"><span class="k">排名分</span><span class="v">' + m.duel.rank + " 分</span></div>";
  html += '<div class="kvRow"><span class="k">勝負</span><span class="v">' + m.duel.wins + " 勝 " + m.duel.losses + " 負" +
    (m.duel.streak > 1 ? " · 連勝 " + m.duel.streak : "") + "</span></div>";
  html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
    "去鄭州比武場雷震或者蘭州比武教頭挑戰，三局兩勝，唔跌裝唔加惡名。</div>";
  html += m7GuildPanelHtml();
html += '<div class="pSec"><div class="pTitle">自動輔助（可選）</div></div>';
  html += itemRow("導", settings.autoNav ? "#2e7d74" : "#5a4630", "自動導航",
    "自動行去任務目標（城內會繞障礙經南門出城）／怪，先揀任務目標、再揀最近怪。人手鎖定／頭目戰自動讓路，打完恢復；演武、比武、開紅停用，推搖桿即取消。",
    '<button class="useBtn" type="button" data-auto="nav">' + (settings.autoNav ? "關閉" : "開啟") + "</button>");
  html += itemRow("戰", settings.autoBattle ? "#c0392b" : "#5a4630", "自動戰鬥",
    "野外普通怪自動普攻加放招，先揀任務目標、再揀最近怪；HUD 顯示狀態原因，冇動作會自動重新搜敵。頭目／江湖人讓路，打完自動恢復；隨時推搖桿接管。",
    '<button class="useBtn" type="button" data-auto="battle">' + (settings.autoBattle ? "關閉" : "開啟") + "</button>");
  return html;
}
// ---- 技能上格（頁三／四自訂）----
var ASSIGN_SLOTS = [[3, 3], [3, 4], [4, 1], [4, 2], [4, 3], [4, 4]];
function assignLabel(sid) {
  var slots = char.skillSlots || {};
  for (var i = 0; i < ASSIGN_SLOTS.length; i++) {
    var p = ASSIGN_SLOTS[i];
    if (slots[p[0]] && slots[p[0]][p[1] - 1] === sid) return "頁" + p[0] + "格" + p[1];
  }
  return "上格";
}
function cycleAssign(sid) {
  if (!char.skillSlots) char.skillSlots = { "3": [null, null, null, null], "4": [null, null, null, null] };
  var cur = -1;
  ASSIGN_SLOTS.forEach(function (p, i) {
    if (char.skillSlots[p[0]] && char.skillSlots[p[0]][p[1] - 1] === sid) cur = i;
  });
  ASSIGN_SLOTS.forEach(function (p) {
    if (char.skillSlots[p[0]] && char.skillSlots[p[0]][p[1] - 1] === sid) char.skillSlots[p[0]][p[1] - 1] = null;
  });
  var def = skillDef(sid);
  if (cur >= ASSIGN_SLOTS.length - 1) {
    showToast("《" + def.name + "》已落格，回復預設版面", 2600);
  } else {
    var p2 = ASSIGN_SLOTS[cur + 1];
    if (!char.skillSlots[p2[0]]) char.skillSlots[p2[0]] = [null, null, null, null];
    char.skillSlots[p2[0]][p2[1] - 1] = sid;
    showToast("《" + def.name + "》放去技能頁" + p2[0] + "格" + p2[1], 2600);
  }
  sfx("click");
  persist(); renderSkills();
  if (panelOpen) renderPanel();
}
function m6BuffPills() {
  var pills = [];
  if (!char) return "";
  if (duelState) pills.push('<span class="buffPill pk">比武 ' + duelState.wins + "：" + duelState.losses + "</span>");
  // fx3-125：聚氣狀態搬晒去右下圓形陣法掣，左邊唔再出重複 pill
  if (buffs.formFour > 0) pills.push('<span class="buffPill" data-formbuff="four">四象護體 ' + Math.ceil(buffs.formFour) + "s</span>");
  if (buffs.formDizai > 0) pills.push('<span class="buffPill" data-formbuff="dizai">地載霸體 ' + Math.ceil(buffs.formDizai) + "s</span>");
  if (buffs.formYan > 0) pills.push('<span class="buffPill" data-formbuff="yan">雁行疾風 ' + Math.ceil(buffs.formYan) + "s</span>");
  if (buffs.formFenghou > 0) pills.push('<span class="buffPill" data-formbuff="fenghou">風后閃避 ' + Math.ceil(buffs.formFenghou) + "s</span>");
  if (settings.autoNav || settings.autoBattle) {
    pills.push('<span class="buffPill">自動' + (settings.autoNav && settings.autoBattle ? "導航+戰鬥" :
      settings.autoNav ? "導航" : "戰鬥") + "</span>");
  }
  if (char.infamy >= 60) pills.push('<span class="buffPill pk">紅名 ' + Math.floor(char.infamy) + "</span>");
  else if (char.infamy >= 20) pills.push('<span class="buffPill">黃名 ' + Math.floor(char.infamy) + "</span>");
  if (buffs.huichun > 0) pills.push('<span class="buffPill" data-buff="huichun">回春 ' + Math.ceil(buffs.huichun) + "s</span>");
  if (buffs.houtuo > 0) pills.push('<span class="buffPill" data-buff="houtuo">厚土 ' + Math.ceil(buffs.houtuo) + "s</span>");
  return pills.join("");
}


// ---- 每幀更新：隊友／江湖人／捕快／機關／自動輔助 ----
function m6SpeedMult() {
  return partyRuntime.slowT > 0 ? 0.55 : 1;
}
function ordinaryMonster(m) {
  return m && !m.dead && !m.boss && !m.hero && m.type !== "jianghu";
}
function autoAllowed() {
  // 自動導航喺安全區／城內都要行到（經南門出城）；自動戰鬥就仍然只限野外。
  // social-2：同遊／茶館實例入面一律停低，唔俾社交狀態殘留拖住自動打怪。
  return char && !dead && !panelOpen && !dlgOpen && !craftOpen && zone !== "arena" &&
    !examState && !duelState && !(typeof towerState !== "undefined" && towerState) &&
    !(typeof mxSInst !== "undefined" && mxSInst) &&
    !char.pkMode && (settings.autoNav || !isSafeHere());
}
// ---- 自動導航尋路：40px 格 A*（碰撞格快取），繞告示／鐵匠鋪／建築，唔直撞卡死 ----
var autoGridCache = {}, autoPath = null, autoPathKey = "", autoPathAt = 0;
var autoStuck = { x: 0, y: 0, t: 0, detourUntil: 0, dx: 0, dy: 0, side: 1 };
function autoGrid(z) {
  if (autoGridCache[z]) return autoGridCache[z];
  var cols = Math.ceil(mapW(z) / 40), rows = Math.ceil(mapH(z) / 40), grid = [];
  for (var cy = 0; cy < rows; cy++) {
    grid.push([]);
    for (var cx = 0; cx < cols; cx++)
      grid[cy].push(collides(cx * 40 + 20, cy * 40 + 20, 12, z) ? 1 : 0);
  }
  autoGridCache[z] = grid;
  return grid;
}
function autoLineFree(x1, y1, x2, y2, z) {
  var dist = Math.hypot(x2 - x1, y2 - y1), steps = Math.max(1, Math.ceil(dist / 16));
  for (var i = 1; i < steps; i++) {
    if (collides(x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps, 12, z)) return false;
  }
  return true;
}
function findAutoPath(sx, sy, tx, ty, z) {
  var grid = autoGrid(z), cols = grid[0].length, rows = grid.length;
  function cellOf(x, y) {
    return [Math.max(0, Math.min(cols - 1, Math.floor(x / 40))),
            Math.max(0, Math.min(rows - 1, Math.floor(y / 40)))];
  }
  function nearestFree(c) {
    if (!grid[c[1]][c[0]]) return c;
    for (var r = 1; r <= 6; r++)
      for (var dy = -r; dy <= r; dy++)
        for (var dx = -r; dx <= r; dx++) {
          var nx = c[0] + dx, ny = c[1] + dy;
          if (nx >= 0 && ny >= 0 && nx < cols && ny < rows && !grid[ny][nx]) return [nx, ny];
        }
    return c;
  }
  var start = nearestFree(cellOf(sx, sy)), goal = nearestFree(cellOf(tx, ty));
  var key = function (cx, cy) { return cy * cols + cx; };
  var open = [{ cx: start[0], cy: start[1], g: 0, f: 0, from: null }];
  var best = {}, closed = {};
  best[key(start[0], start[1])] = open[0];
  var dirs = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  var found = null, guard = 0;
  while (open.length && guard++ < 18000) {
    var bi = 0;
    for (var i = 1; i < open.length; i++) if (open[i].f < open[bi].f) bi = i;
    var cur = open.splice(bi, 1)[0];
    var ck = key(cur.cx, cur.cy);
    if (closed[ck]) continue;
    closed[ck] = true;
    if (cur.cx === goal[0] && cur.cy === goal[1]) { found = cur; break; }
    for (var d = 0; d < dirs.length; d++) {
      var nx = cur.cx + dirs[d][0], ny = cur.cy + dirs[d][1];
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || grid[ny][nx]) continue;
      if (dirs[d][0] && dirs[d][1] && (grid[cur.cy][nx] || grid[ny][cur.cx])) continue;
      var ng = cur.g + (dirs[d][0] && dirs[d][1] ? 1.414 : 1);
      var nk = key(nx, ny);
      if (best[nk] && best[nk].g <= ng) continue;
      var node = { cx: nx, cy: ny, g: ng, from: cur,
        f: ng + Math.hypot(goal[0] - nx, goal[1] - ny) };
      best[nk] = node;
      open.push(node);
    }
  }
  if (!found) return null;
  var pts = [];
  for (var n = found; n; n = n.from) pts.push({ x: n.cx * 40 + 20, y: n.cy * 40 + 20 });
  pts.reverse();
  pts.push({ x: tx, y: ty });
  // 拉直：由而家位置開始，跳過直線可達嘅中間點
  var smooth = [], ax = sx, ay = sy;
  for (var j = 0; j < pts.length; j++) {
    if (j === pts.length - 1 || !autoLineFree(ax, ay, pts[j + 1].x, pts[j + 1].y, z)) {
      smooth.push(pts[j]); ax = pts[j].x; ay = pts[j].y;
    }
  }
  return smooth;
}
// 自動輔助讓路規則（唔取消設定，條件消失即自動恢復）：
// 人手鎖定緊（尤其頭目）／而家目標係頭目或江湖人／有激怒頭目埋身 ——
// 自動導航同自動戰鬥一律唔郁、唔換目標、唔 lockTarget 覆蓋。
// 目標死咗，或者行到 1100 外（frame 清走人手鎖定），先恢復自動選怪：任務目標 > 最近怪。
function autoMustYield() {
  if (target && !target.dead &&
      (manualTarget || target.boss || isJianghuPerson(target))) return true;
  return monsters.some(function (m) {
    return m.boss && m.aggro && !m.dead &&
      Math.hypot(m.x - player.x, m.y - player.y) < 820;
  });
}
function cancelAuto(reason) {
  if (!settings.autoNav && !settings.autoBattle) return;
  settings.autoNav = false; settings.autoBattle = false;
  mx32Auto.castLock = 0; mx32Auto.decideCd = 0; mx32Auto.lowWarned = false;
  mx32Auto.dodgeDest = null;
  if (typeof mxAutoResetWatchdog === "function") mxAutoResetWatchdog();
  applySettings(); persist(); hudCache = ""; renderHud();
  showToast(reason || "自動輔助已取消，人手接管", 2600);
  pushChat("[系統] 自動輔助取消。" + (reason || ""));
}
// ===== batch3b-32：自動打怪優化（配合普攻即時三連／技能前搖／預警特效）=====
// 原則：前搖期間唔重疊放招、命中幀後先決定下一招；三連頓挫期間唔亂切目標；
// 群攻等怪聚埋先放、單體招優先收頭、護盾／回復低先放、位移招只用嚟追擊；
// 企喺敵人大招預警（鋸齒圈／扇／直線／衝鋒線）入面自動行出圈；
// 唔追入安全區、永不自動選擇江湖人（ordinaryMonster 把關，人手鎖定照讓路）。
var mx32Auto = { castLock: 0, decideCd: 0, lowWarned: false, lastCast: null, lastDodgeAt: 0,
  // social-2 自檢：狀態原因／無動作計時／闊搜敵／恢復次數
  status: "", statusCode: "", idleT: 0, noTargetT: 0, yieldT: 0, wideUntil: 0,
  recoveries: 0, lastX: null, lastY: null, lastTarget: null, bestDist: Infinity,
  progressT: 0, lastHp: null };
function mx32PlayerWindup() {
  return mxFxWindups.some(function (w) { return !w.follow && !w.hostile; });
}
// social-2：HUD 顯示自動打怪而家做緊乜／點解停低，唔再靜默企定俾人估。
function mxAutoSetStatus(code, text) {
  if (mx32Auto.statusCode === code && mx32Auto.status === text) return;
  mx32Auto.statusCode = code; mx32Auto.status = text;
  var el = document.getElementById("mxAutoStatus");
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("on", !!settings.autoBattle && !!text);
}
function mxAutoResetWatchdog(keepStatus) {
  mx32Auto.idleT = 0; mx32Auto.noTargetT = 0; mx32Auto.yieldT = 0;
  mx32Auto.wideUntil = 0; mx32Auto.lastX = null; mx32Auto.lastY = null;
  mx32Auto.lastTarget = null; mx32Auto.bestDist = Infinity;
  mx32Auto.progressT = 0; mx32Auto.lastHp = null;
  mx32Auto.castLock = 0; mx32Auto.decideCd = 0; mx32Auto.dodgeDest = null;
  if (!keepStatus) mxAutoSetStatus("", "");
}
function mxAutoBattleEnabled(on) {
  mxAutoResetWatchdog(true);
  monsters.forEach(function (m) { m.mxS2AutoChase = false; });
  if (!on) { mxAutoSetStatus("", ""); return; }
  // 玩家親手開自動打怪＝明確交俾自動：人手鎖定嘅普通怪即刻接手追打；
  // 頭目／江湖人唔郁，照讓路，永不自動選擇江湖人。
  if (target && manualTarget && ordinaryMonster(target) &&
      !isSafeHere(zone, target.x, target.y)) manualTarget = false;
  mxAutoSetStatus("search", "搜敵中");
}
function mxAutoBlockReason() {
  if (!char) return ["wait", "等入遊戲"];
  if (dead) return ["dead", "倒下停低"];
  if (typeof mxSInst !== "undefined" && mxSInst)
    return ["social", mxSInst.kind === "tea" ? "茶館停低" : "同遊停低"];
  if (panelOpen) return ["panel", "面板暫停"];
  if (dlgOpen) return ["dialogue", "對話暫停"];
  if (craftOpen) return ["craft", "打造暫停"];
  if (zone === "arena" || examState) return ["arena", "演武停低"];
  if (duelState) return ["duel", "比武停低"];
  if (typeof towerState !== "undefined" && towerState) return ["tower", "試煉塔停低"];
  if (char.pkMode) return ["pk", "開紅停低"];
  if (settings.autoBattle && !settings.autoNav && isSafeHere())
    return ["safe", "安全區停低"];
  return null;
}
function mxAutoYieldReason() {
  if (target && !target.dead) {
    if (isJianghuPerson(target)) return ["yield-jianghu", "讓路·江湖人"];
    if (target.boss) return ["yield-boss", "讓路·頭目戰"];
    if (manualTarget) return ["yield-manual", "讓路·人手鎖定"];
  }
  var bossNear = monsters.some(function (m) {
    return m.boss && m.aggro && !m.dead &&
      Math.hypot(m.x - player.x, m.y - player.y) < 820;
  });
  return bossNear ? ["yield-boss-near", "讓路·頭目埋身"] : null;
}
// social-2 自檢恢復：清走可能卡住嘅前搖鎖／閃避目的地／舊路徑，
// 人手普通怪鎖定交返自動，之後闊搜敵（成張圖最近普通怪）重新出手。
function mxAutoRecover(why) {
  mx32Auto.recoveries++;
  mx32Auto.idleT = 0; mx32Auto.progressT = 0; mx32Auto.bestDist = Infinity;
  mx32Auto.castLock = 0; mx32Auto.decideCd = 0; mx32Auto.dodgeDest = null;
  mx32Auto.wideUntil = performance.now() + 9000;
  autoPath = null; autoPathKey = "";
  for (var i = mxFxWindups.length - 1; i >= 0; i--) {
    var w = mxFxWindups[i];
    if (!w.follow && !w.hostile && w.t >= w.dur) mxFxWindups.splice(i, 1);
  }
  if (target && (target.dead || isSafeHere(zone, target.x, target.y) ||
      target.boss || isJianghuPerson(target))) {
    if (!manualTarget) clearTarget();
  } else if (target && manualTarget && ordinaryMonster(target)) {
    manualTarget = false;
  }
  mxAutoSetStatus("research", "重新搜敵中");
  return why;
}
function mx32Threats() {
  var list = mxTele.slice();
  monsters.forEach(function (m) {
    if (!m.dead && m.aggro && m.chargeState === 1)
      list.push({ shape: "line", x: m.x, y: m.y,
        angle: Math.atan2(m.chargeDy || 0, m.chargeDx || 1),
        len: 250, width: 110, t: m.chargeT, dur: m.boss ? 0.95 : 0.55, src: m });
  });
  return list;
}
function mx32InThreat(x, y, threats) {
  return threats.some(function (t) { return mxTeleContains(t, x, y); });
}
function mx32InThreatMargin(x, y, threats) {
  // 出口要離預警邊有餘量，唔好企喺圈邊俾判定掃到
  return threats.some(function (t) {
    var big = Object.assign({}, t);
    if (big.shape === "circle" || big.shape === "fan") big.r += 38;
    else { big.width += 56; big.len += 36; }
    return mxTeleContains(big, x, y);
  });
}
function mx32DodgeDest(fightTarget) {
  var threats = mx32Threats();
  if (!threats.length) { mx32Auto.dodgeDest = null; return null; }
  // 閃避目的地要黏住：每幀重揀會喺兩個出口之間來回震，行唔出圈
  var cur = mx32Auto.dodgeDest;
  // 出咗圈都要等預警消失先返去打，唔好喺落招前行返入去
  if (cur && performance.now() < cur.until &&
      !mx32InThreatMargin(cur.x, cur.y, threats)) return cur;
  if (!mx32InThreatMargin(player.x, player.y, threats)) {
    mx32Auto.dodgeDest = null; return null;
  }
  var best = null, bestScore = Infinity;
  for (var i = 0; i < 24; i++) {
    var a = i / 24 * Math.PI * 2;
    [150, 215, 285].forEach(function (r) {
      var x = player.x + Math.cos(a) * r, y = player.y + Math.sin(a) * r;
      if (collides(x, y, 12, zone) || isSafeHere(zone, x, y) ||
          mx32InThreatMargin(x, y, threats)) return;
      var score = r + (fightTarget
        ? Math.hypot(x - fightTarget.x, y - fightTarget.y) * 0.35 : 0);
      monsters.forEach(function (m) {
        if (ordinaryMonster(m) && m.aggro &&
            Math.hypot(m.x - x, m.y - y) < 90) score += 170; // 唔閃入怪堆
      });
      if (score < bestScore) { bestScore = score; best = { x: x, y: y, range: 10, dodge: true }; }
    });
  }
  if (best) {
    best.until = performance.now() + 1600;
    mx32Auto.dodgeDest = best; mx32Auto.lastDodgeAt = performance.now();
    return best;
  }
  // 四面都係預警／牆：向最接近嗰個預警中心反方向硬閃，滑行會沿牆走
  var t0 = threats[0];
  var cx = t0.shape === "circle" ? t0.x : (t0.src ? t0.src.x : t0.x);
  var cy = t0.shape === "circle" ? t0.y : (t0.src ? t0.src.y : t0.y);
  var dx = player.x - cx, dy = player.y - cy, dl = Math.hypot(dx, dy) || 1;
  mx32Auto.lastDodgeAt = performance.now();
  var hard = { x: player.x + dx / dl * 260, y: player.y + dy / dl * 260,
    range: 10, dodge: true, until: performance.now() + 1600 };
  mx32Auto.dodgeDest = hard;
  return hard;
}
function mx32PickAutoTarget(wide) {
  // 任務目標 > 懸賞 > 最近（rank 把關）；同 rank 內優先激怒緊／殘血，
  // 歸位中又遠嘅唔追；江湖人同頭目永不入選，安全區入面嘅唔揀。
  // social-2：近圈 950 冇怪就闊搜成張圖最近普通怪（60% zoom 睇到嘅怪
  // 可以遠過 950，舊版會企定），闊搜以最近為先、任務目標只加權唔跨圖搶。
  var best = null, bestRank = 3, bestScore = Infinity;
  monsters.forEach(function (m) {
    if (!ordinaryMonster(m) || isSafeHere(zone, m.x, m.y)) return;
    var d = Math.hypot(m.x - player.x, m.y - player.y);
    if (!wide && d > 950) return;
    var rank = questTargetRank(m);
    var score = d - (m.aggro ? 130 : 0) - (m.hp / m.maxHp < 0.3 ? 170 : 0) +
      (m.mxReturn && d > 320 ? 320 : 0);
    if (wide) {
      score += rank === 0 ? -260 : rank === 1 ? -140 : 0;
      if (score < bestScore) { best = m; bestScore = score; }
    } else if (rank < bestRank || (rank === bestRank && score < bestScore)) {
      best = m; bestRank = rank; bestScore = score;
    }
  });
  if (best && wide) best.mxS2AutoChase = true;
  return best;
}
function mx32AutoCast(fightTarget, d) {
  var hpPct = d.maxHp ? char.hp / d.maxHp : 1;
  var shPct = d.maxSh ? char.shield / d.maxSh : 1;
  var mpPct = d.maxMp ? char.mp / d.maxMp : 1;
  var dist = Math.hypot(fightTarget.x - player.x, fightTarget.y - player.y);
  var wt = currentWeaponType(char), wrange = WEAPON_TYPES[wt].range;
  if (hpPct > 0.55) mx32Auto.lowWarned = false;
  // 低血先食藥（即時，唔受前搖影響）
  if (hpPct < 0.38 && char.potions > 0 && potionCd <= 0) {
    usePotion();
    mx32Auto.castLock = Math.max(mx32Auto.castLock, 0.3);
    return true;
  }
  if (hpPct < 0.35 && char.potions <= 0 && !mx32Auto.lowWarned) {
    mx32Auto.lowWarned = true;
    showToast("血量偏低又冇金瘡藥，自動打怪會喺危險時停低", 3400);
  }
  // 前搖／命中幀期間唔重疊放招
  if (mx32PlayerWindup() || mx32Auto.castLock > 0) return false;
  var cands = SKILL_DEFS.filter(function (def) {
    var st = skillState(def.id);
    return st.layer > 0 && (def.weapon === wt || def.weapon === "internal") &&
      (skillCd[def.id] || 0) <= 0 && char.mp >= def.mp;
  });
  function doCast(def) {
    castSkill(def.id);
    // 鎖到前搖完＋命中幀之後，先再決定下一招（普攻都等）
    mx32Auto.castLock = mxFxWindupTime(def) + 0.2;
    mx32Auto.lastCast = def.id;
    return true;
  }
  // 護盾／回復：低先放、已生效唔重疊；回復優先過護盾（血危險過護體）
  var support = cands.filter(function (def) {
    return (def.kind === "buff" || def.kind === "regen") && !(buffs[def.id] > 0);
  }).sort(function (a, b) {
    return (a.kind === "regen" ? 0 : 1) - (b.kind === "regen" ? 0 : 1);
  });
  for (var si = 0; si < support.length; si++) {
    var sdef = support[si];
    if (sdef.kind === "regen" && (hpPct < 0.68 || shPct < 0.4 || mpPct < 0.3))
      return doCast(sdef);
    if (sdef.kind === "buff" && (shPct < 0.5 || (hpPct < 0.7 && shPct < 0.75)))
      return doCast(sdef);
  }
  // 冇藥又冇回復招可用、血量危險：停低俾人手處理，唔自動送死
  var regenActive = Object.keys(buffs).some(function (k) {
    var bd = skillDef(k);
    return bd && bd.kind === "regen" && buffs[k] > 0;
  });
  if (hpPct < 0.22 && char.potions <= 0 && !regenActive) {
    cancelAuto("血量太低又冇金瘡藥，自動打怪停低，人手處理先");
    return true;
  }
  // 普攻啱啱揮出（命中幀／三連頓挫）：等佢結算，唔插招打亂節奏；
  // 仲追緊目標（未埋身）就唔使等，位移／遠程招可以照放。
  if (atkCd > 0.16 && dist <= wrange + 24) return false;
  var basicDmg = d.atk * 1.05;
  var targetHpPct = fightTarget.hp / fightTarget.maxHp;
  var scored = [];
  cands.forEach(function (def) {
    if (def.kind === "buff" || def.kind === "regen") return;
    var st = skillState(def.id);
    var range = def.range + (isTrueSkill(def.id) ? 35 : 0);
    var est = d.atk * (def.mult || 1) * layerDamageMult(st.layer) *
      (def.hits ? Math.min(def.hits, 4) : 1);
    var score = -1;
    if (def.kind === "aoe" || (mxFx3Shape(def) &&
        (mxFx3Shape(def).shape === "zone" || mxFx3Shape(def).shape === "rain"))) {
      // 群攻等怪聚埋先放：用招式實際範圍數怪；劍陣圈／箭雨以目標為中心
      var aoeCx = mxFx3Shape(def) && mxFx3Shape(def).shape !== "spin" ? fightTarget.x : player.x;
      var aoeCy = mxFx3Shape(def) && mxFx3Shape(def).shape !== "spin" ? fightTarget.y : player.y;
      var aoeR = mxFx3Shape(def) && mxFx3Shape(def).radius ? mxFx3Shape(def).radius : range;
      var n = monsters.filter(function (o) {
        return ordinaryMonster(o) &&
          Math.hypot(o.x - aoeCx, o.y - aoeCy) < aoeR * 0.94;
      }).length;
      if (n >= 3) score = 90 + n * 8;
      else if (n === 2) score = 62;
      else if (n === 1 && (fightTarget.big || fightTarget.elite) && targetHpPct > 0.55)
        score = 34;
      else return;
      if (fightTarget.hp <= basicDmg && n < 3) return; // 殘血普攻收頭
    } else if (def.kind === "dash") {
      // 位移招只用嚟追擊拉近：已埋身／目標殘血／會衝入安全區都唔用
      if (dist <= wrange + 46 || dist > range * 0.94 || targetHpPct < 0.28) return;
      if (isSafeHere(zone, fightTarget.x, fightTarget.y)) return;
      score = 58;
    } else {
      var margin = (def.kind === "volley" || def.kind === "dot" ||
        def.kind === "slow" || range > 220) ? 0.96 : 0.92;
      if (dist > range * margin) return; // 留餘量，唔好放招先發現太遠
      if (fightTarget.hp <= basicDmg * 1.15) return; // 普攻收頭，唔浪費大招
      score = 50 + def.tier * 4;
      if (def.spread) {
        var nearN = monsters.filter(function (o) {
          return ordinaryMonster(o) &&
            Math.hypot(o.x - fightTarget.x, o.y - fightTarget.y) < 190;
        }).length;
        if (nearN >= 3) score += 34;
        else if (nearN === 2) score += 18;
        else if (targetHpPct < 0.5) return; // 散射打單隻殘血唔抵
      }
      if (def.kind === "stun") {
        if (fightTarget.stun > 0.4) return; // 暈緊唔疊暈
        if (fightTarget.chargeState || fightTarget.mxCast || fightTarget.mxSwing)
          score += 42; // 打斷蓄力／施法
        else if (fightTarget.atkCd < 0.35 && dist < 150) score += 16;
      }
      if (def.kind === "slow" && (fightTarget.speed > 150 ||
          fightTarget.trait === "flee" || fightTarget.behavior === "ranged" ||
          fightTarget.behavior === "caster")) score += 20;
      if (def.kind === "dot") {
        if (targetHpPct < 0.45) return; // 持續傷害打殘血唔抵
        if (fightTarget.dots && fightTarget.dots.length) return;
        score += 8;
      }
      if (est >= fightTarget.hp && fightTarget.hp > basicDmg * 1.6)
        score += 30; // 一招收頭
      if (def.kind === "multi" && targetHpPct < 0.3) score -= 18;
    }
    if (mpPct < 0.28 && score < 78) return; // 留內力俾護盾／回復／收頭
    scored.push({ def: def, score: score });
  });
  if (!scored.length) return false;
  scored.sort(function (a, b) { return b.score - a.score; });
  return doCast(scored[0].def);
}

function autoTick(dt) {
  if (!settings.autoNav && !settings.autoBattle) return;
  var manual = (joy && joy.mag > 0.25) || keys.has("a") || keys.has("d") || keys.has("w") ||
    keys.has("s") || keys.has("arrowleft") || keys.has("arrowright") ||
    keys.has("arrowup") || keys.has("arrowdown");
  if (manual) { cancelAuto("推搖桿，自動輔助取消"); return; }
  if (!autoAllowed()) {
    // social-2：停低要俾原因（安全區／同遊／開紅／面板…），自檢計時唔累積，
    // 條件消失即由搜敵重新開始，唔會俾殘留狀態拖到企定唔出手。
    var block = mxAutoBlockReason();
    if (settings.autoBattle && block) mxAutoSetStatus(block[0], block[1]);
    else if (settings.autoBattle && isSafeHere())
      mxAutoSetStatus("safe-nav", "安全區·導航中");
    mx32Auto.idleT = 0; mx32Auto.noTargetT = 0; mx32Auto.yieldT = 0;
    mx32Auto.progressT = 0; mx32Auto.bestDist = Infinity;
    return;
  }
  if (autoMustYield()) {
    // 頭目／江湖人照讓路；人手鎖定普通怪讓路超過 2.5 秒又冇出手，
    // 自檢就交返自動接手，唔再無限企定（開自動打怪嗰下已即時接手）。
    var yr = mxAutoYieldReason();
    if (settings.autoBattle && yr) mxAutoSetStatus(yr[0], yr[1]);
    mx32Auto.yieldT += dt;
    if (settings.autoBattle && mx32Auto.yieldT > 2.5 &&
        target && manualTarget && ordinaryMonster(target) &&
        !isSafeHere(zone, target.x, target.y)) {
      mxAutoRecover("manual-ordinary");
      manualTarget = false;
    } else return;
  } else mx32Auto.yieldT = 0;
  sitting = false;
  var dest = null, fightTarget = null;
  mx32Auto.castLock = Math.max(0, mx32Auto.castLock - dt);
  mx32Auto.decideCd -= dt;
  if (settings.autoBattle && !isSafeHere()) {
    // 行到呢度代表冇人手鎖定、冇頭目戰。目標黏性：跟住而家嗰隻打到死／
    // 走出範圍／入安全區先換，普攻三連期間唔亂切；冇目標先重新揀。
    var cur = (target && ordinaryMonster(target) &&
      !isSafeHere(zone, target.x, target.y)) ? target : null;
    if (cur) {
      var curDist = Math.hypot(cur.x - player.x, cur.y - player.y);
      // 闊搜揀中嘅目標追到埋身為止；普通黏性目標走出 1000 先放開再搜
      if (curDist > (cur.mxS2AutoChase ? 3400 : 1000)) cur = null;
      else if (cur.mxReturn && curDist > 520 && cur.hp / cur.maxHp > 0.35 &&
          !cur.mxS2AutoChase)
        cur = null; // 歸位中又遠又唔殘血，唔追入去
    }
    fightTarget = cur || mx32PickAutoTarget(false);
    if (!fightTarget) {
      // 近圈冇怪：等 1.2 秒確認唔係啱啱清完場，跟住闊搜成張圖最近普通怪，
      // 行過去打，唔再因為怪喺 950 外（畫面睇得到）就企定 20 秒。
      mx32Auto.noTargetT += dt;
      if (mx32Auto.noTargetT > 1.2 || performance.now() < mx32Auto.wideUntil)
        fightTarget = mx32PickAutoTarget(true);
    } else mx32Auto.noTargetT = 0;
    // 三連完咗先考慮切去收頭：身邊有普攻一下收得嘅殘血怪，而家目標仲好多血
    if (cur && combo === 0 && atkCd <= 0 && !mx32PlayerWindup()) {
      var dFin = derived(char);
      var wFin = WEAPON_TYPES[currentWeaponType(char)].range;
      var fin = null;
      monsters.forEach(function (o) {
        if (o === cur || !ordinaryMonster(o) || isSafeHere(zone, o.x, o.y)) return;
        if (Math.hypot(o.x - player.x, o.y - player.y) <= wFin + 30 &&
            o.hp <= dFin.atk * 1.15 && cur.hp > dFin.atk * 2.2) fin = o;
      });
      if (fin) fightTarget = fin;
    }
  }
  // 敵人大招預警：企喺鋸齒圈／扇／直線入面即刻行出圈（人手鎖定／頭目戰
  // 已喺 autoMustYield 讓路，呢度只係野外普通輔助範圍；前搖唔取消）
  var dodgeDest = isSafeHere() ? null : mx32DodgeDest(fightTarget);
  if (dodgeDest) {
    dest = dodgeDest;
    if (fightTarget && target !== fightTarget) lockTarget(fightTarget);
  } else if (fightTarget) {
    if (target !== fightTarget) lockTarget(fightTarget);
    autoAtk = true;
    var dAuto = derived(char);
    var wtAuto = currentWeaponType(char);
    var wdefAuto = WEAPON_TYPES[wtAuto];
    var fdist = Math.hypot(fightTarget.x - player.x, fightTarget.y - player.y);
    if (mx32Auto.decideCd <= 0) {
      mx32Auto.decideCd = 0.22;
      mx32AutoCast(fightTarget, dAuto);
      if (!settings.autoBattle && !settings.autoNav) return; // 低血停低
    }
    // social-2：已經喺普攻射程就即刻出手，唔等目的地判定／拉開走位，
    // 避免企喺怪隔籬因為 dest.range 對唔上而唔打。
    if (fdist <= wdefAuto.range && !mx32PlayerWindup() &&
        mx32Auto.castLock <= 0 && atkCd <= 0) {
      faceToward(fightTarget.x, fightTarget.y);
      tryAttackHit();
    }
    if (mx32PlayerWindup() && fdist <= wdefAuto.range + 36) {
      dest = { x: player.x, y: player.y, range: 999 }; // 前搖企定蓄力踏前，唔亂行
    } else if (wdefAuto.proj && fdist < 150 && !mx32PlayerWindup()) {
      // 遠程武器俾怪埋身：拉開到射程內側再打，唔退入安全區／預警圈
      var back = Math.max(60, wdefAuto.range * 0.82 - fdist + 30);
      var bx = player.x + (player.x - fightTarget.x) / (fdist || 1) * back;
      var by = player.y + (player.y - fightTarget.y) / (fdist || 1) * back;
      if (!collides(bx, by, 12, zone) && !isSafeHere(zone, bx, by) &&
          !mx32InThreat(bx, by, mx32Threats()))
        dest = { x: bx, y: by, range: 30 };
      else dest = { x: fightTarget.x, y: fightTarget.y, range: wdefAuto.range * 0.85 };
    } else {
      dest = { x: fightTarget.x, y: fightTarget.y,
        range: wdefAuto.proj ? Math.min(wdefAuto.range * 0.85, 265)
          : wdefAuto.range * 0.82 };
    }
  } else if (settings.autoNav) {
    var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
    if (mark && mark.zone === zone) dest = { x: mark.x, y: mark.y, range: 70 };
    else if (mark && mark.zone !== zone) {
      var curRoute = MAP_DEFS[zone] ? MAP_DEFS[zone].route : 0;
      var markRoute = MAP_DEFS[mark.zone] ? MAP_DEFS[mark.zone].route : 0;
      // batch3b-31：目的地要入到傳送觸發範圍（東 x>mapW-78／西 x<78／
      // 南門 y>1490／北門 y<110），舊 range 30 會停喺觸發線外以為到咗。
      if (zone === "city") dest = { x: 1162, y: 1545, range: 15 }; // 經南門出城
      else if (zone === "wild" && mark.zone === "city") dest = { x: 1162, y: 55, range: 15 };
      else if (markRoute > curRoute) dest = { x: mapW(zone) - 45, y: 800, range: 15 };
      else dest = { x: 45, y: 800, range: 15 };
    } else {
      var near = pickAutoTarget(950, 700, { ordinaryOnly: true });
      if (near) dest = { x: near.x, y: near.y, range: 90 };
    }
  }
  // social-2：狀態原因＋自檢看門狗。開住自動打怪但冇移動／冇出手／
  // 追唔近目標超過幾秒，就清卡住狀態、闊搜重新出手，唔再企定 20 秒。
  if (settings.autoBattle) {
    var ftDist = fightTarget
      ? Math.hypot(fightTarget.x - player.x, fightTarget.y - player.y) : Infinity;
    var wRangeNow = WEAPON_TYPES[currentWeaponType(char)].range;
    if (dodgeDest) mxAutoSetStatus("dodge", "閃避預警");
    else if (fightTarget && mx32PlayerWindup())
      mxAutoSetStatus("windup", "蓄力中·" + fightTarget.name);
    else if (fightTarget && ftDist <= wRangeNow)
      mxAutoSetStatus("attack", "攻擊中·" + fightTarget.name);
    else if (fightTarget)
      mxAutoSetStatus("chase", "追擊中·" + fightTarget.name);
    else if (settings.autoNav) mxAutoSetStatus("nav", "導航中");
    else if (isSafeHere()) mxAutoSetStatus("safe", "安全區停低");
    else {
      var anyOrdinary = monsters.some(function (m) {
        return ordinaryMonster(m) && !isSafeHere(zone, m.x, m.y);
      });
      mxAutoSetStatus("search", anyOrdinary ? "搜敵中" : "搜敵中·冇普通怪");
    }
    var movedNow = mx32Auto.lastX == null ? 999
      : Math.hypot(player.x - mx32Auto.lastX, player.y - mx32Auto.lastY);
    var hpDropped = !!(fightTarget && mx32Auto.lastTarget === fightTarget &&
      mx32Auto.lastHp != null && fightTarget.hp < mx32Auto.lastHp);
    if (fightTarget && mx32Auto.lastTarget === fightTarget) {
      if (ftDist < mx32Auto.bestDist - 36 || hpDropped) {
        mx32Auto.bestDist = Math.min(mx32Auto.bestDist, ftDist);
        mx32Auto.progressT = 0;
      } else mx32Auto.progressT += dt;
    } else {
      mx32Auto.bestDist = ftDist; mx32Auto.progressT = 0;
    }
    var acted = movedNow > 1.5 || atkAnim > 0 || mx32PlayerWindup() || hpDropped;
    mx32Auto.idleT = acted ? 0 : mx32Auto.idleT + dt;
    if (dodgeDest) { mx32Auto.idleT = 0; mx32Auto.progressT = 0;
      mx32Auto.bestDist = ftDist; } // 閃避唔計無進展，避完即返去打
    mx32Auto.lastX = player.x; mx32Auto.lastY = player.y;
    mx32Auto.lastTarget = fightTarget;
    mx32Auto.lastHp = fightTarget ? fightTarget.hp : null;
    if (fightTarget && mx32Auto.progressT > 4 && ftDist > wRangeNow + 30 &&
        !dodgeDest) {
      var hasAlt = monsters.some(function (m) {
        return m !== fightTarget && ordinaryMonster(m) &&
          !isSafeHere(zone, m.x, m.y) &&
          Math.hypot(m.x - player.x, m.y - player.y) < 1400;
      });
      if (hasAlt && target === fightTarget && !manualTarget) clearTarget();
      mxAutoRecover("no-progress");
      return;
    }
    if (mx32Auto.idleT > 3 && !dodgeDest) {
      // 冇目標又冇普通怪就唔使無限恢復刷狀態；有怪／有目標先重新搜敵
      var canFight = !!fightTarget || monsters.some(function (m) {
        return ordinaryMonster(m) && !isSafeHere(zone, m.x, m.y);
      });
      if (canFight) { mxAutoRecover("idle"); return; }
      mx32Auto.idleT = 0;
    }
  }
  if (!dest) { player.moving = false; return; }
  var dx = dest.x - player.x, dy = dest.y - player.y, dist = Math.hypot(dx, dy);
  if (dist <= dest.range) {
    // 閃避中唔攻擊；前搖／命中幀鎖定期唔插普攻，等節奏結算先下一招
    if (fightTarget && !dest.dodge && !mx32PlayerWindup() &&
        mx32Auto.castLock <= 0) {
      faceToward(fightTarget.x, fightTarget.y);
      tryAttackHit();
    }
    player.moving = false;
    return;
  }
  // 閃避用返人手跑速，確保預警落招前出到圈
  var speed = (dest.dodge ? 272 : 258) * derived(char).speed * m6SpeedMult();
  var aimX = dest.x, aimY = dest.y;
  var nowMs = performance.now();
  if (!dest.dodge && ((!fightTarget && settings.autoNav) ||
      (fightTarget && settings.autoBattle && dist > 420))) {
    // 尋路跟路點行（城內繞告示／鐵匠鋪，野外繞河岸建築）；
    // social-2 闊搜遠追都用尋路，唔直線磨牆磨到企定。
    var pkey = zone + "|" + Math.round(dest.x / 40) + "," + Math.round(dest.y / 40);
    if ((pkey !== autoPathKey && nowMs - autoPathAt > 700) ||
        nowMs - autoPathAt > 1600 || (autoPath && !autoPath.length)) {
      autoPath = findAutoPath(player.x, player.y, dest.x, dest.y, zone);
      autoPathKey = pkey; autoPathAt = nowMs;
    }
    if (autoPath) {
      while (autoPath.length > 1 &&
             Math.hypot(autoPath[0].x - player.x, autoPath[0].y - player.y) < 30)
        autoPath.shift();
      if (autoPath.length) { aimX = autoPath[0].x; aimY = autoPath[0].y; }
    }
  }
  var asteer = lzBridgeSteer(player.x, player.y, aimX, aimY);
  if (asteer) { aimX = asteer.x; aimY = asteer.y; }
  // 卡住偵測：想行但 0.7 秒郁唔到 18px，就垂直繞行換路，唔原地磨牆
  if (nowMs < autoStuck.detourUntil) { aimX = autoStuck.dx; aimY = autoStuck.dy; }
  var avx = aimX - player.x, avy = aimY - player.y;
  var avd = Math.hypot(avx, avy) || 1;
  player.facing = Math.abs(avx) >= Math.abs(avy) ? (avx < 0 ? "left" : "right") : (avy < 0 ? "up" : "down");
  player.moving = true; player.running = true;
  var beforeX = player.x, beforeY = player.y;
  moveWithSlide(player, avx / avd * speed * dt, avy / avd * speed * dt, 12, zone);
  player.phase += dt * 13;
  autoStuck.t += dt;
  if (autoStuck.t >= 0.7) {
    var movedDist = Math.hypot(player.x - autoStuck.x, player.y - autoStuck.y);
    if (movedDist < 18 && dist > dest.range + 10 && nowMs >= autoStuck.detourUntil) {
      autoStuck.side = -autoStuck.side;
      var px2 = -avy / avd * autoStuck.side, py2 = avx / avd * autoStuck.side;
      var det = findFreeSpot(player.x + px2 * 240, player.y + py2 * 240, zone);
      autoStuck.dx = det ? det.x : player.x + px2 * 240;
      autoStuck.dy = det ? det.y : player.y + py2 * 240;
      autoStuck.detourUntil = nowMs + 2200;
      autoPath = null; autoPathKey = "";
    }
    autoStuck.x = player.x; autoStuck.y = player.y; autoStuck.t = 0;
  }
  void beforeX; void beforeY;
}
function companionTick(dt) {
  if (!char || zone === "arena" || duelState || examState) return;
  // fx3-110 連線房：真人佔隊位，NPC 隊友收起（唔打怪唔治療，自己飲藥）；離房自動返嚟
  if (typeof MX_ONLINE_ROOM_STARTED !== "undefined" && MX_ONLINE_ROOM_STARTED) return;
  ensurePartyRuntime();
  var m = m6(), slots = formationSlots();
  // fx3-124：ch5 陣法步改為「開始聚氣」即推進（唔再等企位生效）
  var formSt = (typeof mxFormState === "function") ? mxFormState() : null;
  if (m.ch5 === 3 && formSt && (formSt.energy > 0 || formSt.phase === "ready" || formSt.phase === "window")) {
    m6Ch5Advance(4, "陣法聚氣成功！去黃河渡口打水匪鯉精，儲滿一齊撳掣放陣法技。");
  }
  m.party.forEach(function (member) {
    var def = companionDef(member.id), rt = partyRuntime.members[member.id];
    if (!def || !rt) return;
    var maxHp = companionMaxHp(member);
    if (rt.hp <= 0) {
      rt.downT -= dt; rt.moving = false;
      if (isSafeHere() || rt.downT <= 0) {
        rt.hp = isSafeHere() ? maxHp : maxHp * 0.5;
        rt.x = player.x - 70; rt.y = player.y + 50; lzPullOutOfRiver(rt);
        pushChat("[隊伍] " + def.name + "緩過氣，重新企起身。");
      }
      return;
    }
    if (isSafeHere()) rt.hp = Math.min(maxHp, rt.hp + maxHp * 0.08 * dt);
    // 怪打隊友（簡化：埋身嘅激怒怪持續扣血）
    if (rt.formGuardT > 0) rt.formGuardT -= dt;
    if (rt.formYanT > 0) rt.formYanT -= dt;
    if (rt.formFenghouT > 0) rt.formFenghouT -= dt;
    monsters.forEach(function (mon) {
      if (mon.dead || !mon.aggro) return;
      if (Math.hypot(mon.x - rt.x, mon.y - rt.y) < 95) {
        // fx3-124 四象/地載陣技：隊友受傷跟住減（formGuard = 0.75 / 0.6）
        rt.hp -= mon.atk * 0.3 * dt * (mon.boss ? (def.role === "tank" ? 0.4 : 0.6) : 1) *
          (rt.formGuardT > 0 ? (rt.formGuard || 1) : 1);
      }
    });
    if (rt.hp <= 0) {
      rt.hp = 0; rt.downT = 45;
      showToast(def.name + "倒下咗！返安全區或者等佢緩過氣", 3600);
      pushChat("[隊伍] " + def.name + "倒下。返安全區即刻復活，或者 45 秒後半血起身。");
      return;
    }
    rt.atkCd -= dt; rt.healCd -= dt;
    // 醫者治療
    if (def.role === "heal" && rt.healCd <= 0) {
      var d = derived(char), worst = null, worstPct = 0.82;
      if (char.hp / d.maxHp < worstPct) { worst = "player"; worstPct = char.hp / d.maxHp; }
      m.party.forEach(function (other) {
        var ort = partyRuntime.members[other.id];
        if (ort && ort.hp > 0 && ort.hp / companionMaxHp(other) < worstPct) {
          worst = other; worstPct = ort.hp / companionMaxHp(other);
        }
      });
      if (worst) {
        var bossFight = monsters.some(function (mm) { return mm.boss && mm.aggro && !mm.dead; });
        rt.healCd = bossFight ? 2.8 : 3.6; // 三人隊補償：醫者回得密啲
        var healWorst = worst, healBoss = bossFight;
        mxFxStartWindup({ tier: 2, weapon: def.weapon, kind: "regen" }, 0, function () {
          if (rt.hp <= 0 || dead) return;
          var dd = derived(char);
          if (healWorst === "player") {
            var heal = dd.maxHp * (healBoss ? 0.125 : 0.14); // fx3-89 單點測試：Boss 戰治療 18%→12.5%（冷卻 2.8s 不變）
            char.hp = Math.min(dd.maxHp, char.hp + heal);
            // fx3-150 醫者治療素材版（回春訣），未載入行程式盾形
            if (!(typeof mxMatCompanionFx === "function" &&
                mxMatCompanionFx(def, rt, player, 0, true)))
              mxFxReleaseAt(player.x, player.y - 34, "shield", def.robe, 0, 64, null, null, false, false);
            addFloater(player.x, player.y - 108, def.name + "治療 +" + Math.round(heal), "#8fe388", 19);
          } else {
            var wrt = partyRuntime.members[healWorst.id];
            if (!wrt || wrt.hp <= 0) return;
            wrt.hp = Math.min(companionMaxHp(healWorst), wrt.hp + companionMaxHp(healWorst) * 0.22);
            if (!(typeof mxMatCompanionFx === "function" &&
                mxMatCompanionFx(def, rt, wrt, 0, true)))
              mxFxReleaseAt(wrt.x, wrt.y - 34, "shield", def.robe, 0, 64, null, null, false, false);
            addFloater(wrt.x, wrt.y - 96, "治療", "#8fe388", 18);
          }
          sfx("quest");
        }, { dur: 0.25, follow: rt, step: 0, color: def.robe, form: "shield", sid: "mate-heal" });
      }
    }
    // 揀目標
    var foe = null;
    if (m.order !== "stay" && !isSafeHere()) {
      if (target && !target.dead && (ordinaryMonster(target) ||
          (isJianghuPerson(target) && char.pkMode) || target.boss)) foe = target;
      else if (m.order === "attack") {
        // 隊友同玩家同一優先：任務目標 > 懸賞 > 最近；江湖人永不自動揀
        foe = pickAutoTargetFrom(rt.x, rt.y, 760, 560,
          { filter: function (mon) { return !isSafeHere(zone, mon.x, mon.y); } });
      } else {
        // 跟隨：跟實玩家，怪好埋身先還手（任務目標優先，其次最近）
        foe = pickAutoTarget(210, 210,
          { filter: function (mon) { return mon.aggro; } });
      }
    }
    lzPullOutOfRiver(rt);
    var slot = slots.filter(function (s) { return s.id === member.id; })[0];
    var destX = slot ? slot.x : player.x - 80, destY = slot ? slot.y : player.y + 50;
    var chasing = false;
    // fx3-124：陣法就緒/同步窗口期間，圈外 NPC 主動向隊長靠攏（保證跟撳有效）
    var formGather = formSt && (formSt.phase === "ready" || formSt.phase === "window") &&
      Math.hypot(rt.x - player.x, rt.y - player.y) > 190;
    if (formGather) { foe = null; destX = player.x; destY = player.y + 30; }
    var ranged = def.weapon === "bow" || def.weapon === "dart" || def.role === "heal";
    if (foe) {
      var fd = Math.hypot(foe.x - rt.x, foe.y - rt.y);
      var wantRange = ranged ? 250 : 74;
      if (fd <= wantRange + 14) {
        rt.moving = false;
        rt.facing = Math.abs(foe.x - rt.x) >= Math.abs(foe.y - rt.y)
          ? (foe.x < rt.x ? "left" : "right") : (foe.y < rt.y ? "up" : "down");
        if (rt.atkCd <= 0 && def.role !== "heal") {
          rt.atkCd = mxMateBasicInterval() * (rt.formYanT > 0 ? 0.83 : 1); // 雁行陣技攻速 +20%
          rt.phase += 2;
          var raw = companionAtk(member) * (0.9 + Math.random() * 0.2) * (foe.boss ? 1.15 : 1); // fx3-124 移除企位 +15%
          var mateFoe = foe, mateRaw = raw;
          rt.mxAtkN = (rt.mxAtkN || 0) + 1;
          var isSkill = rt.mxAtkN % 4 === 0; // 每四下一下招式：前搖＋代表色，傷害同普攻一樣唔加數值
          var mateForm = def.weapon === "spear" ? "beam" : def.weapon === "fist" ? "zone" :
            (def.weapon === "bow" || def.weapon === "dart") ? "bolt" : "circle";
          var mateStrike = function () {
            if (rt.hp <= 0 || mateFoe.dead || dead) return;
            var ang2 = Math.atan2(mateFoe.y - rt.y, mateFoe.x - rt.x);
            // fx3-150 隊友招式素材版（按武器代表招）；普攻照舊程式形
            var mateMat = isSkill &&
              typeof mxMatCompanionFx === "function" &&
              mxMatCompanionFx(def, rt, mateFoe, ang2, false);
            if (!mateMat)
              mxFxReleaseAt(rt.x, rt.y - 34, mateForm, def.robe, ang2,
                ranged ? 150 : 104, mateFoe.x, mateFoe.y - 36, isSkill && !ranged, false);
            if (isSkill) addFloater(rt.x, rt.y - 112, def.name + "招式", def.robe === "#e8e0c8" ? "#2e7d74" : def.robe, 18);
            sfx("swing");
            if (ranged) {
              var aim3 = mxFxAim(rt.x, rt.y - 36, mateFoe, 680);
              spawnProjectile(rt.x, rt.y - 36, mateFoe, mateRaw,
                { element: def.element, color: def.robe, fxColor: def.robe, fxBig: isSkill,
                  basicHit: !isSkill,
                  straight: true, aimX: aim3.x, aimY: aim3.y, speed: 680 });
            } else {
              mxFxDelay(0.09, function () {
                if (mateFoe.dead || dead) return;
                if (Math.hypot(mateFoe.x - rt.x, mateFoe.y - rt.y) > 150) { mxFxMiss(mateFoe.x, mateFoe.y); return; }
                damageMonster(mateFoe, mateRaw, false,
                  { element: def.element, fxColor: def.robe, fxBig: isSkill,
                    basicHit: !isSkill,
                    fromX: rt.x, fromY: rt.y, knock: isSkill ? 36 : 0 });
              });
            }
          };
          if (isSkill) {
            mxFxStartWindup({ tier: 2, weapon: def.weapon, kind: "aoe" },
              Math.atan2(foe.y - rt.y, foe.x - rt.x), mateStrike,
              { dur: 0.25, follow: rt, step: 0, color: def.robe, form: mateForm, sid: "mate-skill" });
          } else mateStrike();
        } else if (rt.atkCd <= 0 && def.role === "heal" && fd < 200) {
          rt.atkCd = 1.7;
          var healFoe = foe;
          mxFxReleaseAt(rt.x, rt.y - 34, "circle", def.robe,
            Math.atan2(foe.y - rt.y, foe.x - rt.x), 96, foe.x, foe.y - 36, false, false);
          sfx("swing");
          mxFxDelay(0.09, function () {
            if (healFoe.dead || dead) return;
            if (Math.hypot(healFoe.x - rt.x, healFoe.y - rt.y) > 240) { mxFxMiss(healFoe.x, healFoe.y); return; }
            damageMonster(healFoe, companionAtk(member), false,
              { element: def.element, fxColor: def.robe, basicHit: true,
                fromX: rt.x, fromY: rt.y });
          });
        }
        return;
      }
      if (m.order === "attack" || foe === target) {
        destX = foe.x; destY = foe.y; chasing = true;
      }
    }
    if (m.order === "stay" && !foe) { rt.moving = false; rt.phase += dt * 2; return; }
    var dx = destX - rt.x, dy = destY - rt.y, dist = Math.hypot(dx, dy);
    if (dist > 950) { rt.x = player.x - 80; rt.y = player.y + 50; lzPullOutOfRiver(rt); return; }
    if (dist > (chasing ? (ranged ? 240 : 68) : 16)) {
      var speed = Math.min(formGather ? 680 : 430, 240 + dist * 0.55) * ((rt.formYanT > 0 || rt.formFenghouT > 0) ? 1.25 : 1);
      var csteer = lzBridgeSteer(rt.x, rt.y, destX, destY);
      var cvx = csteer ? csteer.x - rt.x : dx, cvy = csteer ? csteer.y - rt.y : dy;
      var cvd = Math.hypot(cvx, cvy) || 1;
      moveWithSlide(rt, cvx / cvd * speed * dt, cvy / cvd * speed * dt, 12, zone);
      rt.moving = true; rt.phase += dt * 11;
      rt.facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
    } else {
      rt.moving = false; rt.phase += dt * 2.2;
    }
  });
}
function heroTick(dt) {
  monsters.forEach(function (mon) {
    if (!mon.hero || mon.dead) return;
    if (mon.duelist) {
      mon.heroSkillCd -= dt;
      if (mon.heroSkillCd <= 0 && !dead) {
        mon.heroSkillCd = 6.5;
        var dist0 = Math.hypot(player.x - mon.x, player.y - mon.y);
        if (dist0 < 420) {
          mxTeleAdd({ shape: "fan", x: mon.x, y: mon.y, r: 215, half: 0.72,
            angle: Math.atan2(player.y - mon.y, player.x - mon.x), dur: 0.85,
            src: mon, raw: mon.atk * 1.45, weapon: mon.weapon,
            label: "絕招！扇形紅區行開", hitLabel: "絕招命中！" });
        }
        pushChat("[比武] " + mon.name + "出絕招，紅色鋸齒扇形係判定範圍，行開避！");
      }
      return;
    }
    if (!mon.aggro) return;
    if (!mon.calledAllies) {
      mon.calledAllies = true;
      var allies = monsters.filter(function (o) {
        return o.hero && o !== mon && !o.dead && Math.hypot(o.x - mon.x, o.y - mon.y) < 620;
      });
      if (allies.length) {
        allies.forEach(function (o) {
          o.aggro = true; o.mxReturn = false; mx32TouchCombat(o, 8);
        });
        pushChat("[江湖] " + mon.name + "：「有人開紅打我，兄弟們上！」" + allies.length + " 位江湖人加入戰團。");
        showToast(mon.name + "叫咗同伴！", 3200);
      } else {
        pushChat("[江湖] " + mon.name + "：「開紅打我？嚟啦！」");
      }
    }
    // 血少逃走
    if (mon.hp < mon.maxHp * 0.24) {
      var dx = mon.x - player.x, dy = mon.y - player.y, dist = Math.hypot(dx, dy) || 1;
      if (dist < 560) {
        var fsteer = lzBridgeSteer(mon.x, mon.y, mon.x + dx / dist * 420, mon.y + dy / dist * 420);
        var fvx = fsteer ? fsteer.x - mon.x : dx, fvy = fsteer ? fsteer.y - mon.y : dy;
        var fvd = Math.hypot(fvx, fvy) || 1;
        moveWithSlide(mon, fvx / fvd * mon.speed * 1.18 * dt, fvy / fvd * mon.speed * 1.18 * dt, 14, zone);
        mon.moving = true; mon.phase += dt * 13;
        if (!mon.fleeWarned) {
          mon.fleeWarned = true;
          addFloater(mon.x, mon.y - 122, "好漢饒命！", "#ffe9a8", 20);
          pushChat("[江湖] " + mon.name + "血少逃走，追唔追由你。");
        }
        return;
      }
      // 逃脫成功：脫戰歸位，唔即刻回血——江湖人跟 Boss 規格慢慢回
      mon.calledAllies = false; mon.fleeWarned = false;
      mx32Deaggro(mon);
      return;
    }
    mon.heroSkillCd -= dt;
    if (mon.heroSkillCd <= 0 && !dead && !isSafeHere()) {
      mon.heroSkillCd = 6 + Math.random() * 3;
      var dist2 = Math.hypot(player.x - mon.x, player.y - mon.y);
      var skillNames = { blade: "斷浪斬", sword: "流星趕月", spear: "毒蛇出洞", fist: "分筋錯骨", bow: "連珠箭", dart: "漫天花雨" };
      var skName = skillNames[mon.weapon] || "絕招";
      var skAng = Math.atan2(player.y - mon.y, player.x - mon.x);
      if (mon.weapon === "spear" || mon.weapon === "bow" || mon.weapon === "dart") {
        if (dist2 < 520) mxTeleAdd({ shape: "line", x: mon.x, y: mon.y,
          len: mon.weapon === "spear" ? 320 : 400, width: mon.weapon === "spear" ? 88 : 76,
          angle: skAng, dur: 0.7, src: mon, raw: mon.atk * 1.5, weapon: mon.weapon,
          label: skName + "！直線側閃", hitLabel: skName + "命中！" });
      } else if (dist2 < 300) {
        mxTeleAdd({ shape: "fan", x: mon.x, y: mon.y, r: 205, half: 0.72,
          angle: skAng, dur: 0.8, src: mon, raw: mon.atk * 1.5, weapon: mon.weapon,
          label: skName + "！扇形行開", hitLabel: skName + "命中！" });
      }
    }
  });
}
function guardTick(dt) {
  if (!char || dead) return;
  var inTown = zone === "city" || zone === "zhengzhou" || zone === "kaifeng";
  if (inTown && isSafeHere() && char.infamy >= 60) {
    if (!partyRuntime.guards.length) {
      partyRuntime.guards = [0, 1].map(function (i) {
        return { x: player.x + (i ? 420 : -420), y: player.y - 260, phase: i * 2,
          facing: "down", moving: true, atkCd: 1.2 };
      });
      pushChat("[官府] 紅名現身！捕快出動，洗名或者離城！");
      showToast("捕快嚟緊！洗名或者走", 3600);
    }
    partyRuntime.guards.forEach(function (g) {
      var dx = player.x - g.x, dy = player.y - g.y, dist = Math.hypot(dx, dy) || 1;
      g.atkCd -= dt;
      if (dist > 72) {
        moveWithSlide(g, dx / dist * 285 * dt, dy / dist * 285 * dt, 12, zone);
        g.moving = true; g.phase += dt * 12;
        g.facing = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
      } else {
        g.moving = false;
        if (g.atkCd <= 0) {
          g.atkCd = 1.5; // 捕快普攻節奏同江湖人相若（batch3b-31）
          addFloater(g.x, g.y - 104, "官府拿人！", "#ffb3a8", 19);
          var gAng = Math.atan2(player.y - g.y, player.x - g.x), gg = g;
          mxFxReleaseAt(g.x, g.y - 34, "circle", "#e5484d", gAng, 96, null, null, false, true);
          sfx("swing");
          mxFxDelay(0.12, function () {
            if (dead || isSafeHere()) return;
            if (Math.hypot(player.x - gg.x, player.y - gg.y) <= 118)
              damagePlayer(26 + char.level * 1.6,
                { fromX: gg.x, fromY: gg.y, color: "#e5484d", knock: 8,
                  basicHit: true });
            else addFloater(player.x, player.y - 104, "避開咗", "#8fe388", 18);
          });
        }
      }
    });
  } else if (partyRuntime.guards.length) {
    partyRuntime.guards = [];
    if (char.infamy < 60) pushChat("[官府] 惡名降咗，捕快收隊。");
  }
  // 紅名野外：官府懸賞捕快定期追捕
  if (!isSafeHere() && zone !== "arena" && char.infamy >= 60 && !dead) {
    partyRuntime.hunterT -= dt;
    if (partyRuntime.hunterT <= 0) {
      partyRuntime.hunterT = 90;
      [0, 1].forEach(function (i) {
        var spot = ["官府捕快", "blade", Math.max(18, char.level), "#31556e",
          Math.max(120, Math.min(mapW(zone) - 120, player.x + (i ? 520 : -520))),
          Math.max(140, Math.min(mapH(zone) - 140, player.y - 300))];
        var hunter = spawnHero(spot, 90 + i, { aggro: true, infamyValue: 45 });
        monsters.push(hunter);
      });
      pushChat("[官府] 懸賞追捕：兩名捕快殺到！打贏佢哋惡名仲會升，洗名先係上策。");
      showToast("官府捕快追捕紅名！", 3800);
      sfx("gong");
    }
  }
}
function trapTick(dt) {
  partyRuntime.slowT = Math.max(0, partyRuntime.slowT - dt);
  // fx3-175 冰凍狀態圖來源標記遞減（機關減速唔 set 呢個）
  partyRuntime.slowIceT =
    Math.max(0, (partyRuntime.slowIceT || 0) - dt);
  partyRuntime.trapCd = Math.max(0, partyRuntime.trapCd - dt);
  partyRuntime.formationCd = Math.max(0, partyRuntime.formationCd - dt);
  var def = MAP_DEFS[zone];
  if (!def || !def.traps || dead || partyRuntime.trapCd > 0) return;
  for (var i = 0; i < def.traps.length; i++) {
    var t = def.traps[i];
    if (Math.hypot(player.x - t.x, player.y - t.y) < t.r) {
      partyRuntime.trapCd = 2.2;
      partyRuntime.slowT = 2.5;
      addFloater(player.x, player.y - 116, "機關！", "#ff8a7a", 23);
       pushChat("[" + MAP_DEFS[zone].name + "] 踩中機關，扣血兼減速。地上紅圈要繞路。");
showToast(MAP_DEFS[zone].name + "機關！減速中", 2600);
      damagePlayer(t.dmg);
      break;
    }
  }
}
function m6Tick(dt) {
  if (!char || dead && !duelState) {
    // 死亡期間唔跑 AI（比武倒下已即時處理）
    if (!char) return;
    if (dead) return;
  }
  autoTick(dt);
  companionTick(dt);
  heroTick(dt);
  guardTick(dt);
  trapTick(dt);
  if (duelState) {
    partyRuntime.duelChatT -= dt;
    if (partyRuntime.duelChatT <= 0) {
      partyRuntime.duelChatT = 9 + Math.random() * 6;
      var lines = ["[江湖] 觀眾：好招！", "[江湖] 觀眾：" + duelState.rival.name + "唔好輸啊！",
        "[江湖] 茶館小二：擂台邊賣茶，唔准掟杯。", "[江湖] 觀眾：" + char.name + "加油！"];
      pushChat(lines[Math.floor(Math.random() * lines.length)]);
    }
  }
}
var MX_FORM_RADIUS = 260; // fx3-124 聚氣圈半徑（世界單位）；客人判定寬容 +40 見 05
function m6Drawables(drawables, time, saver) {
  if (!char) return;
  // fx3-124 聚氣圈：以隊長為中心（單機=自己，房間=房主），邊界全隊見到。
  // fx3-126：縱軸比例 0.78，畫面邊界貼近正圓判定（舊 0.45 太扁，上下 180px 似圈外）。
  if (zone !== "arena" && typeof mxFormState === "function") {
    var fst = mxFormState();
    if (fst.parts.length >= 2 && fst.phase !== "blocked" && fst.leader) {
      var lx = fst.leader.x, ly = fst.leader.y;
      var ready = fst.phase === "ready" || fst.phase === "window";
      var allIn = fst.inCount >= fst.parts.length;
      // fx3-125：形狀/顏色按陣法分，判定半徑不變；有人圈外就轉橙色警示
      var fdef = formationDef(fst.fid);
      var ringCol = fdef.ringColor || "#e8b93d";
      var pulse = ready ? 0.75 + Math.sin(time * 6) * 0.25 : 0.85;
      drawables.push({
        baseY: ly - 400,
        draw: function () {
          var R = MX_FORM_RADIUS, ry = R * 0.78, sh = fdef.ring || "circle"; // fx3-126 縱比拉高貼近判定圈
          ctx.save();
          ctx.translate(lx, ly);
          ctx.globalAlpha = pulse;
          ctx.strokeStyle = allIn || ready ? ringCol : "#ff965a";
          ctx.lineWidth = ready ? 4.5 : 3.5;
          ctx.setLineDash([14, 9]);
          ctx.beginPath();
          if (sh === "diamond") {
            ctx.moveTo(R, 0); ctx.lineTo(0, ry); ctx.lineTo(-R, 0); ctx.lineTo(0, -ry);
            ctx.closePath();
          } else if (sh === "square") {
            ctx.rect(-R * 0.94, -ry * 0.94, R * 1.88, ry * 1.88);
          } else if (sh === "octagon") {
            for (var i = 0; i < 8; i++) {
              var a = Math.PI / 8 + i * Math.PI / 4;
              var px = Math.cos(a) * R, py = Math.sin(a) * ry;
              if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else if (sh === "chevron") {
            ctx.moveTo(-R, -ry * 0.35); ctx.lineTo(0, ry); ctx.lineTo(R, -ry * 0.35);
            ctx.lineTo(R * 0.55, -ry * 0.8); ctx.lineTo(0, -ry * 0.05);
            ctx.lineTo(-R * 0.55, -ry * 0.8); ctx.closePath();
          } else if (sh === "flame") {
            for (var j = 0; j <= 48; j++) {
              var fa = j / 48 * Math.PI * 2;
              var fr = 1 + Math.sin(fa * 12) * 0.055;
              var fx2 = Math.cos(fa) * R * fr, fy2 = Math.sin(fa) * ry * fr;
              if (j === 0) ctx.moveTo(fx2, fy2); else ctx.lineTo(fx2, fy2);
            }
            ctx.closePath();
          } else {
            ctx.ellipse(0, 0, R, ry, 0, 0, Math.PI * 2);
          }
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.globalAlpha = ready ? 0.13 : 0.07;
          ctx.fillStyle = ringCol;
          ctx.fill();
          ctx.globalAlpha = pulse;
          // 陣意內紋（唔影響判定）：蛇一字線／天罡星芒／風后旋弧／八卦中心
          ctx.lineWidth = 3;
          ctx.beginPath();
          if (sh === "snake") {
            ctx.moveTo(-R * 0.92, 0); ctx.lineTo(R * 0.92, 0);
            ctx.moveTo(-R * 0.55, -ry * 0.4); ctx.lineTo(-R * 0.38, 0);
            ctx.lineTo(-R * 0.55, ry * 0.4);
            ctx.moveTo(R * 0.38, -ry * 0.4); ctx.lineTo(R * 0.55, 0);
            ctx.lineTo(R * 0.38, ry * 0.4);
          } else if (sh === "star") {
            for (var k = 0; k < 8; k++) {
              var sa = k * Math.PI / 4;
              ctx.moveTo(Math.cos(sa) * R * 0.78, Math.sin(sa) * ry * 0.78);
              ctx.lineTo(Math.cos(sa) * R * 1.02, Math.sin(sa) * ry * 1.02);
            }
          } else if (sh === "spiral") {
            for (var m = 0; m < 3; m++) {
              var a0 = m * Math.PI * 2 / 3 + time * 0.7;
              ctx.moveTo(Math.cos(a0) * R * 0.35, Math.sin(a0) * ry * 0.35);
              ctx.quadraticCurveTo(Math.cos(a0 + 0.9) * R * 0.85,
                Math.sin(a0 + 0.9) * ry * 0.85,
                Math.cos(a0 + 1.7) * R * 0.95, Math.sin(a0 + 1.7) * ry * 0.95);
            }
          } else if (sh === "octagon") {
            ctx.ellipse(0, 0, R * 0.2, ry * 0.2, 0, 0, Math.PI * 2);
          }
          ctx.stroke();
          // 能量弧：跟聚氣進度掃（白金色，同陣色分得開）
          if (fst.energy > 0 && !ready) {
            ctx.globalAlpha = 0.95;
            ctx.strokeStyle = "#fff3c4";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.ellipse(0, 0, R, ry, 0,
              -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, fst.energy / 100));
            ctx.stroke();
          }
          ctx.restore();
        }
      });
    }
  }
  // 隊友（fx3-110 連線房收起，唔畫）
  if (zone !== "arena" && char.m6 && char.m6.party &&
      !(typeof MX_ONLINE_ROOM_STARTED !== "undefined" && MX_ONLINE_ROOM_STARTED)) {
    ensurePartyRuntime();
    char.m6.party.forEach(function (member) {
      var def = companionDef(member.id), rt = partyRuntime.members[member.id];
      if (!def || !rt) return;
      drawables.push({
        baseY: rt.y,
        draw: function () {
          if (rt.hp <= 0) {
            ctx.save();
            ctx.translate(rt.x, rt.y);
            ctx.rotate(1.35);
            ctx.translate(-rt.x, -rt.y);
            drawPersonNew(rt.x, rt.y, "down", 0, false,
              npcLookFor(def.name, def),
              { robe: def.robe, sash: def.sash, skin: "#f2c79b", hair: "#2b2118" });
            ctx.restore();
            drawNameTag(ctx, rt.x, rt.y - 40, def.name + " 倒下", "#ffb3a8");
            return;
          }
          drawPersonNew(rt.x, rt.y, rt.facing, rt.phase, rt.moving,
            npcLookFor(def.name, def),
            { robe: def.robe, sash: def.sash, skin: "#f2c79b", hair: "#2b2118" });
          drawNameTag(ctx, rt.x, rt.y - 82, def.name + " Lv." + member.lv, "#b8e6a8");
          var w = 54, pct = Math.max(0, rt.hp / companionMaxHp(member));
          ctx.fillStyle = "rgba(43,33,24,0.72)";
          rr(ctx, rt.x - w / 2, rt.y - 76, w, 7, 3.5); ctx.fill();
          ctx.fillStyle = pct > 0.35 ? "#8fe388" : "#ff7a6b";
          if (pct > 0) { rr(ctx, rt.x - w / 2 + 1, rt.y - 75, (w - 2) * pct, 5, 2.5); ctx.fill(); }
        }
      });
    });
  }
  // 捕快
  partyRuntime.guards.forEach(function (g) {
    drawables.push({
      baseY: g.y,
      draw: function () {
        drawPersonNew(g.x, g.y, g.facing, g.phase, g.moving,
          npcLookFor("官府捕快", { robe: "#31556e", weapon: "blade" }),
          { robe: "#31556e", sash: "#c0392b", skin: "#f2c79b", hair: "#17141c" });
        drawNameTag(ctx, g.x, g.y - 82, "官府捕快", "#ffb3a8");
      }
    });
  });
}


// ===== M7 丙內容運行模組：化境／極魔、真招、輕功、五合、試煉塔、江湖BOSS、幫會 =====
// 儀式不可逆：揀咗化境／極魔之後冇任何更改、洗點、重置入口（大綱拍板）。
var FACTION_DEFS = {
huajing: { id: "huajing", name: "化境", title: "", robe: "#f2e3b8", sash: "#c9a441",
aura: "#f2d16b", aura2: "#fff7e0", godName: "天光普照", godIcon: "光",
passiveText: "生命 +8%、護體 +12%、持續回復、惡名退得快一倍",
godText: "回復 45% 生命、補滿護體、全隊回復，聖光群傷加暈眩"},
jimo: { id: "jimo", name: "極魔", title: "", robe: "#241a2e", sash: "#c0392b",
aura: "#c0392b", aura2: "#17141c", godName: "魔焰噬天", godIcon: "魔",
passiveText: "攻擊 +12%、會心 +4%、打怪吸血 4%",
godText: "大範圍魔焰重擊，吸返造成傷害嘅生命"}
};