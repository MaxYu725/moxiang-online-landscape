/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */
// ===== 連線（fx3-95 試點，fx3-99 全屏大廳＋房主世界同步，fx3-100 修客人見唔到房主，fx3-101 大廳重排＋客人平滑＋死亡同步，fx3-104 快照預測，fx3-106 持久世界層，fx3-109 世界層流暢度，fx3-110 組隊打怪房主判定）=====
// 規劃：online-pilot-plan-v1.md v1.1。世界層管相遇同狀態（入 game 預設連接、設定可關、
// 同區見到朋友＋聊天泡、朋友狀態跨區、唔同步 NPC／怪物）；房間層管組隊判定，兩層並存。
// fx3-127 組隊邀請制：撳線上人數 HUD 出小型人名彈窗 → 撳「組隊」背景建隊（隊長即房主
// 判定，唔使見碼）→ 邀請在線朋友（30 秒有效）→ 對方接受即傳送到隊長身邊跟切區。
// 大廳／準備／入碼退場，引擎（判定／同步／收益／重連／陣法）不變。
// fx3-114 擴大組隊：全部 16 個路線地圖（城市＋野外）開房／相遇／組隊打普通怪；
// 茶館社交內景、演武場等特殊場景保留單機（唔同步、唔開房），朋友列表照顯示地點。
// 連線期間客人跟房主切區，唔自己走。
// fx3-110 組隊打怪：普通怪房主判定（fx3-114 推廣全地圖）——客人出招本地即播動作/特效，
// 傷害請求俾房主計（血量/死亡/掉落），房主廣播傷害數字＋擊殺收益事件（唯一編號），
// 各人即時入自己存檔（全員同等經驗/銀基準、掉落各自獨立擲），防重複入帳。
// NPC 隊友入房收起（真人組隊聚氣放陣法技，用房主陣法），怪物埋身客人由房主判定打邊個，
// 客人血量/死亡跟單機規則自己扣。fx3-115 Boss/頭目開組隊（房主判定同普通怪）；
// 江湖人係社交角色唔組隊打（永不自動選中不變），PK 唔做。
// fx3-112 試點第三步：斷線（切後台／網絡斷／重開 game）90 秒內自動重連返同一間房，
// 唔使重新入碼；房主斷線房間保留等佢返，客人有提示唔卡住，90 秒唔返先散房退世界層。
// 客人斷線期間擊殺收益後端入隊列，重連補發（eid 防重複）。撳「離房」先即刻走／散。
// 仇恨追擊：怪物跟仇恨追客人（MX_CHASE 覆寫 03 目標座標），遠程怪客人見投射物視覺。
var MX_ONLINE_GUEST_SYNC = false; // fx3-105：客人跟房主世界時俾 frame 知，跳過本地 AI
var MX_ONLINE_ROOM_STARTED = false; // fx3-110：房間開始咗（NPC 隊友收起，真人組隊聚氣）
var MX_ONLINE_PEERS = null; // fx3-110：查朋友位置（07 內賦值）
var MX_FORM_NET = null; // fx3-124：陣法聚氣房間協議橋（07 內賦值，05 狀態機用）
var MX_ONLINE_SERVER = "wss://moran-online-signal.max-yu-jp.workers.dev";

(function () {
  "use strict";
  var ONLINE_ZONES = { city:1, wild:1, yumen:1, mingsha:1, taer:1, huaqing:1, zhengzhou:1,
    huanghe:1, qinling:1, longmen:1, mogao:1, shaolin:1, kaifeng:1, taishan:1, baima:1, nandaihe:1 };
  var WT_NAME = { blade: "刀", sword: "劍", spear: "槍", fist: "拳", bow: "弓", dart: "暗器" };
  var ws = null, myId = null, isHost = false, roomCode = null;
  var started = false, myReady = false;
  var peers = {}; // id -> {name,level,wt,robe,hair,zone,x,y,tx,ty,facing,moving,phase,host,ready}
  var peerArr = []; // fx3-103：預算陣列，逐幀唔再 Object.keys(peers)
  function rebuildPeerArr() { peerArr = Object.keys(peers).map(function (id) { return peers[id]; }); }
  // fx3-103 封包瘦身：facing 字串→0-3 代碼（收嗰邊兩種都認，舊版朋友照通）
  var FACE_CODE = { down: 0, up: 1, left: 2, right: 3 };
  var FACE_NAME = ["down", "up", "left", "right"];
  function faceName(v) { return typeof v === "number" ? (FACE_NAME[v] || "down") : (FACE_CODE[v] != null ? v : "down"); }
  // fx3-104 快照緩衝＋速度外推（dead reckoning）：舊版客人用指數追趕／插值重啟，
  // 速度一追一停、永遠落後一個封包，睇落唔順。而家存最近幾個權威快照，
  // 渲染時間 = 而家 - 緩衝（約一個封包間隔），喺快照之間線性插值；
  // 超出最新快照就用速度外推預測（上限封頂＋減速收尾），封包遲到都唔停頓。
  function pushSnap(h, x, y, vx, vy, gapMs) {
    var now = performance.now();
    var snaps = h.snaps || (h.snaps = []);
    var last = snaps[snaps.length - 1];
    // fx3-104 時間去抖：快照時間用名義間隔推算，唔用封包到達時間——
    // 網絡抖動令到達時間忽早忽遲，插值速度跟住忽快忽慢，係唔順主因（模擬速度波動 -80%）
    var at = now;
    if (last && gapMs && now - last.rawAt < 600) {
      at = Math.max(now - 300, Math.min(now + 20, last.at + gapMs));
    }
    if (last && Math.hypot(x - last.x, y - last.y) > 420) snaps.length = 0, last = null; // 傳送／重生唔拉線
    if (vx == null || vy == null) {
      if (last && at > last.at + 20) {
        var dt = (at - last.at) / 1000;
        vx = (x - last.x) / dt; vy = (y - last.y) / dt;
      } else { vx = last ? last.vx : 0; vy = last ? last.vy : 0; }
    }
    var sp = Math.hypot(vx, vy);
    if (sp > 460) { vx = vx / sp * 460; vy = vy / sp * 460; }
    if (last && now - last.rawAt < 25) { last.x = x; last.y = y; last.vx = vx; last.vy = vy; last.at = at; last.rawAt = now; }
    else snaps.push({ x: x, y: y, vx: vx, vy: vy, at: at, rawAt: now });
    while (snaps.length > 2 && now - snaps[0].at > 700) snaps.shift();
    if (snaps.length > 8) snaps.splice(0, snaps.length - 8);
  }
  function sampleSnap(h, now, bufferMs, extrapMs, out) {
    var snaps = h.snaps;
    if (!snaps || !snaps.length) { out.x = h.tx != null ? h.tx : h.x; out.y = h.ty != null ? h.ty : h.y; return out; }
    var rt = now - bufferMs;
    var first = snaps[0], last = snaps[snaps.length - 1];
    if (rt <= first.at) { out.x = first.x; out.y = first.y; return out; }
    if (rt >= last.at) {
      var ext = Math.min(rt - last.at, extrapMs) / 1000, cap = extrapMs / 1000;
      var eff = ext - ext * ext / (2 * cap); // 外推減速收尾，唔好衝過頭再彈返
      out.x = last.x + last.vx * eff; out.y = last.y + last.vy * eff; return out;
    }
    for (var i = snaps.length - 1; i > 0; i--) {
      var a = snaps[i - 1], b = snaps[i];
      if (rt >= a.at && rt <= b.at) {
        var f = (rt - a.at) / Math.max(1, b.at - a.at);
        out.x = a.x + (b.x - a.x) * f; out.y = a.y + (b.y - a.y) * f; return out;
      }
    }
    out.x = last.x; out.y = last.y; return out;
  }
  var chatLines = [];
  // fx3-117 聊天頻道＋自訂快捷語：頻道狀態本地記住；未入房房間頻道停用
  var chatChannel = "world";
  try { if (localStorage.getItem("mx-chat-channel") === "room") chatChannel = "room"; } catch (e) {}
  var lastChatAt = 0; // 底部欄防洗版（0.8s，後端 0.7s）
  var FIXED_QUICK = ["嚟啦！", "等我一陣", "打呢隻", "撤退！", "多謝", "好嘢！"];
  var customQuick = ["", "", ""];
  try {
    var cq = JSON.parse(localStorage.getItem("mx-custom-quick") || "[]");
    if (Array.isArray(cq)) for (var cqi = 0; cqi < 3; cqi++)
      customQuick[cqi] = String(cq[cqi] || "").slice(0, 40);
  } catch (e) {}
  // 聊天入底部欄（後端唔回傳自己，唔會重複）
  function syncChatLine(name, text, kind) {
    if (typeof pushChat === "function")
      pushChat("[" + (kind.indexOf("world") === 0 ? "江湖" : "房間") + "] " + name + "：" + text);
  }
  function sendOnlineChat(text, notify) {
    text = String(text || "").trim();
    if (!text) return false;
    // fx3-117 私隱：房間重連期間唔准講嘢——舊版 ws 暫時 null 會誤跌落江湖 wchat 廣播
    if (reconnecting) { notify("房間重連中，連返先講。"); return false; }
    if (Date.now() - lastChatAt < 800) { notify("講得太快，等一等先。"); return false; }
    var me = char ? char.name : "我";
    if (chatChannel === "room") {
      if (!ws || ws.readyState !== 1) { notify("未組隊，房間頻道停用——組隊先講到房間話。"); return false; }
      try { ws.send(JSON.stringify({ t: "chat", text: text })); } catch (e) {}
      lastChatAt = Date.now(); myBubble = makeBubble(text);
      syncChatLine(me, text, "room-me");
    } else {
      if (!wws || wws.readyState !== 1) { notify("未連到江湖世界，遲啲再試。"); return false; }
      if (!inOnline()) { notify("茶館／演武等特殊場景係單機，江湖聊天去返城市野外先講。"); return false; }
      try { wws.send(JSON.stringify({ t: "wchat", text: text })); } catch (e) {}
      lastChatAt = Date.now(); myBubble = makeBubble(text);
      syncChatLine(me, text, "world-me");
    }
    return true;
  }
  function toggleChatChannel(notify) {
    if (chatChannel === "world") {
      if (!reconnecting && (!ws || ws.readyState !== 1)) { notify("未組隊，房間頻道停用——而家係江湖頻道，同區朋友睇到。"); renderChatUi(true); return; }
      chatChannel = "room";
      notify(reconnecting ? "已切房間頻道：房間重連中，連返先講。" : "已切房間頻道：隊友先睇到。");
    } else {
      chatChannel = "world";
      notify("已切江湖頻道：同區朋友睇到。");
    }
    try { localStorage.setItem("mx-chat-channel", chatChannel); } catch (e) {}
    renderChatUi(true);
  }
  // fx3-110 組隊打怪狀態
  var atkSeq = 0; // 客人攻擊請求序號（房主防重複判定）
  var guestAtkSeen = {}; // 房主：guestId -> 最後處理 seq
  var guestAtkAt = {}; // 房主：guestId:mid -> 上次請求時間（按目標限頻，群攻掃多隻唔互擋）
  var killCounter = 0, hostNonce = ""; // 收益事件唯一編號材料
  var threat = {}; // 房主：monsterId -> {playerId: 累計傷害}（怪物打邊個客人）
  var guestHurtCd = {}; // 房主：monsterId -> 下次可打客人時間
  var reviveGrace = false, wasDead = false; // 客人死亡復活傳送放行一次
  var lastTeamToastAt = 0;
  // fx3-112 斷線重連狀態：reconnecting 期間保留房間狀態（NPC 隊友照收起、
  // 客人本地怪物 AI 照凍結），90 秒唔到先真正退回世界層
  var reconnecting = false, reconnectDeadline = 0, reconnectTimer = 0, reconnectDelay = 1500;
  var hostAway = false, intentionalClose = false;
  // fx3-127 組隊邀請：outInvites[worldId]={state,inviteId,until,cooldownUntil,name}
  // state: pending 已邀請等回覆／accepted 已入隊／declined 拒絕冷卻；inInvites 收到的邀請
  var outInvites = {}, inInvites = [], inviteSeq = 0, joinTeleport = false;
  var INVITE_MS = 30000, DECLINE_COOLDOWN_MS = 15000;
  function syncRoomFlag() { MX_ONLINE_ROOM_STARTED = !!((ws || reconnecting) && started); }
  function saveRoomSession() {
    if (!roomCode) return;
    try { localStorage.setItem("mx-room-session", JSON.stringify(
      { code: roomCode, host: isHost, at: Date.now() })); } catch (e) {}
  }
  function clearRoomSession() {
    try { localStorage.removeItem("mx-room-session"); } catch (e) {}
  }
  function loadRoomSession() {
    try {
      var v = JSON.parse(localStorage.getItem("mx-room-session") || "null");
      if (v && /^[A-Z0-9]{6}$/.test(v.code) && Date.now() - v.at < 100000) return v;
    } catch (e) {}
    return null;
  }
  MX_ONLINE_PEERS = function () {
    return peerArr.filter(function (p) { return !p.away; }).map(function (p) {
      return { x: p.tx, y: p.ty, zone: p.zone, dead: !!p.dead };
    });
  };
  // fx3-124 陣法協議橋：房主判定聚氣/窗口/成敗，客人送撳掣意圖、收狀態鏡像
  MX_FORM_NET = {
    roomStarted: function () { return !!((ws || reconnecting) && started); },
    isHost: function () { return !!isHost; },
    myId: function () { return myId; },
    peers: function () { return peerArr; },
    sendTap: function () { sendRoom({ t: "formtap" }); },
    broadcastState: function (st) { st.t = "formstate"; sendRoom(st); },
    broadcastFire: function (fm) { fm.t = "formfire"; sendRoom(fm); },
    gatherTo: function (hx, hy) {
      // 風后陣技：客人瞬移聚攏房主身邊（錯位唔疊人，同 goToHost 分位）
      var slot = myId ? (parseInt(myId.slice(-2), 16) % 4) : 0;
      if (isNaN(slot)) slot = 0;
      var off = [[-70, 26], [70, 26], [-70, 74], [70, 74]][slot];
      player.x = hx + off[0]; player.y = hy + off[1];
      if (typeof lzPullOutOfRiver === "function") lzPullOutOfRiver(player);
      sendPos(true);
    }
  };
  var sendTimer = 0, lastSent = "", worldTick = 0, syncTries = 0;
  var ui = null;
  // 客人跟房主世界：目標位置表（key = npc index / monster id）
  var npcTargets = {}, monTargets = {}, worldZone = null;
  var npcEntries = [], monEntries = []; // [key,target] 預算，tick 唔再 Object.keys
  var allowTravel = false; // 跟房主切區時放行 travelTo

  function serverUrl() {
    var saved = "";
    try { saved = localStorage.getItem("mx-online-server") || ""; } catch (e) {}
    return (saved || MX_ONLINE_SERVER || "").replace(/\/+$/, "");
  }
  function makeRoomCode() {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", out = "";
    var buf = new Uint8Array(6);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
    else for (var i = 0; i < 6; i++) buf[i] = Math.floor(Math.random() * 256);
    for (var j = 0; j < 6; j++) out += chars[buf[j] % chars.length];
    return out;
  }
  function inOnline() { return typeof zone !== "undefined" && !!ONLINE_ZONES[zone]; }
  function toast(msg) { if (typeof showToast === "function") showToast(msg, 3400); }
  function teamNotice(msg) { if (typeof pushChat === "function") pushChat("[組隊] " + msg); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function backupSave() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) localStorage.setItem(LS_KEY + "-pre-online", raw);
    } catch (e) {}
  }
  function myLook() {
    return {
      name: char ? char.name : "俠客", level: char ? char.level : 1,
      wt: (typeof currentWeaponType === "function" && char) ? currentWeaponType(char) : "blade",
      robe: (char && ROBES[char.robe]) ? ROBES[char.robe].robe : "#31556e",
      hair: (char && HAIRS[char.hair]) ? HAIRS[char.hair] : "#241a12",
      form: (char && char.m6 && char.m6.formation) || "snake",
    };
  }
  var lastSentAtk = null, lastAtkCheckAt = 0, atkCache = 0, atkCacheAt = 0; // fx3-126 客人 atk 變化先更新俾房主
  function currentAtk(force) {
    var now = Date.now();
    if (!force && atkCacheAt && now - atkCacheAt < 400) return atkCache;
    try { atkCache = Math.round(derived(char).atk); } catch (e) { atkCache = lastSentAtk || 0; }
    atkCacheAt = now;
    return atkCache;
  }
  function myHello() {
    var l = myLook();
    var myAtk = currentAtk(true);
    lastSentAtk = myAtk;
    return { t: "hello", name: l.name, level: l.level, atk: myAtk, wt: l.wt, robe: l.robe, hair: l.hair, form: l.form,
      zone: inOnline() ? zone : "city", // 特殊場景組唔到隊，hello 兜底城區
      x: Math.round(player.x), y: Math.round(player.y), facing: player.facing };
  }
  function makePeer(p, world) {
    var q = {
      id: p.id,
      name: p.name, level: p.level, wt: p.wt, robe: p.robe, hair: p.hair, host: !!p.host,
      ready: !!p.ready,
      zone: p.zone, x: p.x, y: p.y, tx: p.x, ty: p.y, snaps: [{ x: p.x, y: p.y, vx: 0, vy: 0, at: performance.now(), rawAt: performance.now() }],
      facing: faceName(p.facing), moving: false, phase: 0,
      hpPct: p.hpPct != null ? p.hpPct : 100, online: true, bubble: null,
      atk: p.atk || 0, dead: !!p.dead, away: !!p.away, form: p.form || "snake",
    };
    // fx3-103：渲染用 look/style/名牌字串入房時整定，逐幀唔再重建物件
    q.look = { wt: q.wt, robe: q.robe, hair: q.hair };
    q.style = { robe: q.robe, sash: "#e8e0c8", skin: "#f6cf9f", hair: q.hair };
    // fx3-108 私隱：世界層名牌只出名，唔出等級；入咗同一間房先顯示 Lv.
    q.tag = world ? q.name : q.name + " Lv." + q.level + (q.host ? " · 隊長" : "");
    q.drawable = { baseY: q.y, draw: function () {
      if (typeof drawPersonNew === "function") {
        drawPersonNew(q.x, q.y, q.facing, q.phase, q.moving, q.look, q.style, 96);
      }
      if (typeof drawNameTag === "function") {
        drawNameTag(ctx, q.x, q.y - 84, q.tag, "#9fd8ff", true);
      }
      if (q.bubble && q.bubble.until > performance.now()) drawBubble(q.x, q.y - 118, q.bubble);
    } };
    return q;
  }
  function addPeer(p) {
    // fx3-113：重連保留原 id（後端），peer_back 另帶 oldId 兜底——
    // 寫入前刪同身份舊紀錄，唔好留「斷線重連中」幽靈卡變多一個人
    if (p.oldId && p.oldId !== p.id) delete peers[p.oldId];
    peers[p.id] = makePeer(p);
    rebuildPeerArr();
  }
  // fx3-116 聊天泡：長訊息換行（舊版 120 字壓入 260px 一行，字細到睇唔到），
  // 最多 3 行、停留跟長度 3–8 秒；闊度/行數計一次存泡物件，逐幀唔再 measure
  function makeBubble(text) {
    return { text: String(text || ""), until: performance.now() + Math.min(8000, 3000 + String(text || "").length * 90) };
  }
  function drawBubble(x, y, bubble) {
    if (typeof ctx === "undefined") return;
    ctx.save();
    ctx.font = "700 15px sans-serif";
    if (!bubble.lines) {
      // fx3-117：用 Array.from 按字元行，唔切爛 emoji surrogate pair 變亂碼
      var raw = bubble.text, chars = Array.from(raw), lines = [], cur = "";
      for (var i = 0; i < chars.length && lines.length < 3; i++) {
        if (ctx.measureText(cur + chars[i]).width > 216 && cur) { lines.push(cur); cur = chars[i]; }
        else cur += chars[i];
      }
      if (lines.length < 3 && cur) lines.push(cur);
      if (lines.length === 3 && chars.length > Array.from(lines.join("")).length)
        lines[2] = Array.from(lines[2]).slice(0, -1).join("") + "…";
      bubble.lines = lines.length ? lines : [raw];
      bubble.w = Math.min(240, Math.max.apply(null, bubble.lines.map(function (l) {
        return ctx.measureText(l).width; })) + 24);
      bubble.h = bubble.lines.length * 19 + 12;
    }
    var w = bubble.w, h = bubble.h;
    ctx.fillStyle = "rgba(255,250,238,.94)";
    ctx.strokeStyle = "rgba(122,100,64,.8)"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - w / 2, y - h, w, h, 9);
    else ctx.rect(x - w / 2, y - h, w, h);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a2c1c"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (var j = 0; j < bubble.lines.length; j++)
      ctx.fillText(bubble.lines[j], x, y - h + 16 + j * 19);
    ctx.restore();
  }
  function hostPeer() {
    for (var i = 0; i < peerArr.length; i++) if (peerArr[i].host) return peerArr[i];
    return null;
  }
  var lastSendXY = null; // fx3-104：計自己速度俾對方外推預測
  function sendPos(force) {
    if (!ws || ws.readyState !== 1 || !inOnline()) return;
    var nowMs = performance.now(), vx = 0, vy = 0;
    if (lastSendXY && player.moving && nowMs > lastSendXY.at + 30) {
      var sdt = (nowMs - lastSendXY.at) / 1000;
      vx = Math.round((player.x - lastSendXY.x) / sdt);
      vy = Math.round((player.y - lastSendXY.y) / sdt);
      var ssp = Math.hypot(vx, vy);
      if (ssp > 460) { vx = Math.round(vx / ssp * 460); vy = Math.round(vy / ssp * 460); }
    }
    lastSendXY = { x: player.x, y: player.y, at: nowMs };
    var atkNow = currentAtk();
    var payload = JSON.stringify({ t: "pos", zone: zone, x: Math.round(player.x), y: Math.round(player.y),
      vx: vx, vy: vy, dead: (typeof dead !== "undefined" && dead) ? 1 : 0, atk: atkNow,
      facing: FACE_CODE[player.facing] || 0, moving: !!player.moving });
    lastSentAtk = atkNow;
    if (!force && payload === lastSent && !player.moving) return;
    lastSent = payload;
    try { ws.send(payload); } catch (e) {}
  }

  // ---- 傳送去房主身邊（開始／遲入房／跟切區共用）----
  function goToHost(z, hx, hy, why) {
    if (!ONLINE_ZONES[z] || typeof travelTo !== "function") return;
    // 企位錯開少少，唔好同房主疊埋；用自己 id 尾碼分位
    var slot = myId ? (parseInt(myId.slice(-2), 16) % 4) : 0;
    if (isNaN(slot)) slot = 0; // 非 hex ID 兜底，唔好拋 TypeError（fx3-102）
    var off = [[-70, 26], [70, 26], [-70, 74], [70, 74]][slot];
    allowTravel = true;
    try { travelTo(z, Math.round(hx + off[0]), Math.round(hy + off[1]), why || null); }
    finally { allowTravel = false; }
    sendPos(true);
  }

  function connect(code, create, resume) {
    var base = serverUrl();
    if (!base) { setStatus("連線未設定。"); return; }
    if (!char) { setStatus("要先有角色先組到隊。"); return; }
    if (create && !resume && !inOnline()) { setStatus("茶館／演武等特殊場景唔組隊，去返城市或野外先組隊。"); toast("特殊場景唔組隊，去返城市或野外先組隊"); return; }
    backupSave();
    if (!resume) disconnect(true); // 重連唔清房間狀態（started／peers 保留等 welcome 對齊）
    roomCode = code; if (!resume) { isHost = !!create; started = false; myReady = false; }
    syncTries = 0; syncRoomFlag();
    if (!resume) {
      atkSeq = 0; killCounter = 0;
      hostNonce = Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
    }
    setStatus(resume ? "斷線重連中…" : create ? "組隊中…" : "入隊中…");
    var url = base + "/ws?room=" + encodeURIComponent(code) + (create && !resume ? "&create=1" : "") +
      "&cid=" + encodeURIComponent(worldCid()) + (resume ? "&resume=1" : "");
    try { ws = new WebSocket(url); } catch (e) { setStatus("連線失敗：地址格式唔啱。"); return; }
    var sock = ws;
    var opened = false;
    var failTimer = setTimeout(function () {
      if (!opened) setStatus("連唔到伺服器（可能未部署／地址錯）。單機照常玩得。");
    }, 8000);
    sock.onopen = function () { opened = true; clearTimeout(failTimer); };
    sock.onmessage = function (e) {
      if (ws !== sock) return;
      var m; try { m = JSON.parse(e.data); } catch (err) { return; }
      if (m.t === "connected") {
        myId = m.id; isHost = !!m.host;
        ws.send(JSON.stringify(myHello()));
      } else if (m.t === "welcome") {
        var wasStarted = started, wasReconnecting = reconnecting;
        reconnecting = false; reconnectDelay = 1500;
        if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = 0; }
        hostAway = !!m.hostAway;
        saveRoomSession();
        peers = {}; peerArr = [];
        (m.peers || []).forEach(addPeer);
        started = !!m.started; syncRoomFlag();
        // fx3-100：客人 peer 列表空＝漏咗房主資料，要求伺服器重同步（最多 5 次）
        if (!isHost && !peerArr.length && syncTries < 5) {
          syncTries++;
          setTimeout(function () {
            if (ws && ws.readyState === 1 && !isHost && !peerArr.length) {
              try { ws.send(JSON.stringify({ t: "sync" })); } catch (e) {}
            }
          }, 1200);
        }
        if (wasReconnecting) toast("重連成功，返到隊伍，收益冇蝕冇重複");
        if (isHost) {
          // fx3-127：隊長建隊即開始，唔使等齊人唔使撳開始；NPC 隊友即刻收起
          if (!started) startTeamNow();
          else { setStatus("已喺隊伍入面，你係隊長。"); if (wasReconnecting) { sendPos(true); sendWorld(true); } }
        } else if (started) {
          setStatus(hostAway ? "已入隊，隊長斷線中，隊伍保留等佢返（90 秒）。" : "已入隊，傳送去隊長身邊。");
          var hp = hostPeer();
          if (hp && !hp.away && (joinTeleport || !wasStarted || wasReconnecting || zone !== hp.zone ||
              Math.hypot(player.x - hp.tx, player.y - hp.ty) > 900))
            goToHost(hp.zone, hp.tx, hp.ty, "已傳送到隊長身邊");
          joinTeleport = false;
          closeTeamPop();
        } else {
          setStatus("已入隊，等隊長開始。");
        }
        teamNotice(isHost ? "隊伍已建立，邀請朋友入隊啦。" : "已加入隊伍。");
        startSending();
        renderTeamPanel();
      } else if (m.t === "peer_join") {
        addPeer(m.peer); teamNotice(m.peer.name + " 加入隊伍");
        toast(m.peer.name + " 加入隊伍");
        markInviteAccepted(m.peer.name);
        // 新人入嚟即刻補發自己位置，企定唔郁對方都知你喺邊（fx3-98 客人見唔到房主修復）
        sendPos(true);
        if (isHost && started) sendWorld(true);
        renderTeamPanel();
      } else if (m.t === "peer_leave") {
        var p = peers[m.id]; delete peers[m.id]; rebuildPeerArr();
        // fx3-124：有人離房，房主下一 tick 重算參與者；窗口唔卡死
        if (p) {
          var leaveTxt = m.kicked ? p.name + " 已被請離隊伍" : p.name + " 離開隊伍";
          teamNotice(leaveTxt); toast(leaveTxt);
          resetInviteByName(p.name);
        }
        renderTeamPanel();
      } else if (m.t === "peer_away") {
        var ap = peers[m.id];
        if (ap) { ap.away = true; ap.moving = false; }
        if (m.host) {
          hostAway = true;
          if (typeof mxFormNetReset === "function") mxFormNetReset("隊長斷線，陣法暫停");
          if (typeof mxFormBtn === "function") mxFormBtn();
          toast("隊長斷線，隊伍保留 90 秒等佢自動重連，唔好走開");
          teamNotice("隊長斷線，隊伍保留 90 秒等佢返；期間怪物唔會郁，收益照入帳。");
        } else {
          toast((m.name || "朋友") + " 斷線，等佢自動重連（90 秒）");
          teamNotice((m.name || "朋友") + " 斷線，名額保留 90 秒等佢返。");
        }
        renderTeamPanel();
      } else if (m.t === "peer_back") {
        // fx3-113：客人重載後 atkSeq 歸零，清房主端序號/限頻紀錄，
        // 唔好頭幾下攻擊俾舊 seq 靜默丟棄
        delete guestAtkSeen[m.peer.id];
        if (m.peer.oldId) delete guestAtkSeen[m.peer.oldId];
        Object.keys(guestAtkAt).forEach(function (k) {
          if (k.indexOf(m.peer.id + ":") === 0 ||
              (m.peer.oldId && k.indexOf(m.peer.oldId + ":") === 0)) delete guestAtkAt[k];
        });
        addPeer(m.peer);
        if (m.peer.host) { hostAway = false; toast("隊長重連返嚟啦，繼續打"); }
        else toast(m.peer.name + " 重連返嚟啦");
        teamNotice(m.peer.name + " 重連返隊伍。");
        sendPos(true);
        if (isHost && started) sendWorld(true);
        renderTeamPanel();
      } else if (m.t === "pos") {
        var q = peers[m.id];
        if (q) { q.zone = m.zone; q.tx = m.x; q.ty = m.y; q.facing = faceName(m.facing); q.moving = !!m.moving;
          if (m.atk != null) q.atk = Math.max(0, Math.min(100000, Math.round(+m.atk || 0))); // fx3-126 party power 即時跟
          var qDead = !!m.dead;
          if (qDead !== !!q.dead) {
            q.dead = qDead;
            teamNotice(q.name + (qDead ? " 倒下咗，等佢復活返嚟" : " 復活返嚟啦"));
            if (qDead) toast(q.name + " 倒下咗");
          }
          pushSnap(q, m.x, m.y, m.moving ? m.vx : 0, m.moving ? m.vy : 0, 60); }
      } else if (m.t === "ready") {
        var r = peers[m.id];
        if (r) { r.ready = !!m.ready; renderTeamPanel(); }
      } else if (m.t === "start") {
        // 客人收到房主開始：傳送到房主區同位置附近，全員同步入地圖
        started = true; syncRoomFlag();
        toast("組隊打怪：普通怪同頭目一齊打，收益即時入自己存檔；NPC 隊友收起，自己飲藥。全隊入隊長聚氣圈儲滿一齊撳掣放陣法技（用隊長陣法）");
        goToHost(m.zone, m.x, m.y, "已傳送到隊長身邊");
        closeTeamPop();
        teamNotice("跟住隊長行就得（NPC／怪物跟隊長世界）。");
      } else if (m.t === "world") {
        applyWorld(m);
      } else if (m.t === "chat") {
        // fx3-116：房間聊天出頭頂泡＋入底部聊天欄
        var cp = peers[m.id]; if (cp) cp.bubble = makeBubble(m.text);
        syncChatLine(m.name, m.text, "room");
      } else if (m.t === "atk") {
        hostJudgeAttack(m);
      } else if (m.t === "hit") {
        applyHit(m);
      } else if (m.t === "kill") {
        applyKillReward(m);
      } else if (m.t === "hurt") {
        applyHurt(m);
      } else if (m.t === "fx") {
        applyPeerFx(m);
      } else if (m.t === "bossfx") {
        applyBossFx(m);
      } else if (m.t === "formtap") {
        // fx3-124 客人撳陣法掣意圖：房主判定（圈內/窗口/齊人）
        if (isHost && started && typeof mxFormTap === "function") mxFormTap(m.from);
      } else if (m.t === "formstate") {
        if (!isHost && typeof mxFormNetState === "function") mxFormNetState(m);
      } else if (m.t === "formfire") {
        if (!isHost && typeof mxFormNetFire === "function") mxFormNetFire(m);
      } else if (m.t === "kicked") {
        // fx3-127 隊長踢人：即刻退隊，NPC 隊友返嚟（started 歸零）
        clearRoomSession(); joinTeleport = false;
        if (typeof mxFormNetReset === "function") mxFormNetReset("");
        disconnect(true, true);
        toast("你已被隊長請離隊伍，NPC 隊友返嚟");
        teamNotice("你已被隊長請離隊伍。");
        setStatus("你已被隊長請離隊伍。");
        renderTeamPanel();
      } else if (m.t === "room_closed") {
        var timeout = m.reason === "host_timeout";
        teamNotice(timeout ? "隊長斷線超過 90 秒，隊伍已解散。" : "隊長離開，隊伍已解散。");
        // fx3-106/112 散房結算：退回世界層留喺當前地圖，收益已即時入帳唔蝕唔重複，
        // NPC 隊友自動返嚟（MX_ONLINE_ROOM_STARTED 歸零），狀態無殘留
        toast(timeout ? "隊長冇返到，隊伍解散退回江湖世界，收益照入帳，NPC 隊友返嚟"
          : "隊長離開，隊伍解散，NPC 隊友返嚟");
        clearRoomSession();
        if (typeof mxFormNetReset === "function") mxFormNetReset("");
        disconnect(true, true); setStatus("隊伍已解散。可以再組新隊。"); renderTeamPanel();
      } else if (m.t === "error") {
        var wasCreate = isHost && !reconnecting;
        if (m.code === "code_taken" && wasCreate) { disconnect(true, true); connect(makeRoomCode(), true); return; }
        // 重連唔到（房已散／寬限過）：唔再無限重試，退回世界層講清楚
        clearRoomSession();
        disconnect(true, true);
        joinTeleport = false;
        toast(m.msg || "入隊失敗");
        setStatus(m.msg || "入隊失敗");
        renderTeamPanel();
      }
    };
    sock.onclose = function () {
      clearTimeout(failTimer);
      if (ws !== sock) return;
      ws = null; myId = null; stopSending();
      if (intentionalClose) { intentionalClose = false; return; }
      // fx3-112 斷線唔即刻散：保留房間狀態自動重連（90 秒寬限，退避 1.5→10 秒）
      if (roomCode && loadRoomSession()) {
        if (!reconnecting) {
          reconnecting = true;
          reconnectDeadline = Date.now() + 85000;
          reconnectDelay = 1500;
          toast("斷線，自動重連返隊伍中…");
          teamNotice("斷線，自動重連中（90 秒內返到就繼續，收益唔蝕）。");
        }
        syncRoomFlag(); renderTeamPanel();
        scheduleReconnect();
      } else {
        peers = {}; peerArr = []; started = false; syncRoomFlag(); renderTeamPanel();
      }
    };
    sock.onerror = function () {
      if (!opened) setStatus("連唔到伺服器（可能未部署／地址錯）。單機照常玩得。");
    };
  }

  function scheduleReconnect() {
    if (reconnectTimer) return;
    if (Date.now() >= reconnectDeadline) {
      // 寬限過咗重連唔到：結算退回世界層，收益已即時入帳唔蝕唔重複，NPC 隊友返嚟
      reconnecting = false; clearRoomSession();
      toast("重連唔到，已退回江湖世界照玩，收益冇蝕");
      disconnect(true, true);
      setStatus("重連唔到，隊伍已解散。可以再組新隊。");
      renderTeamPanel();
      return;
    }
    reconnectTimer = setTimeout(function () {
      reconnectTimer = 0;
      if (!reconnecting || ws) return;
      reconnectDelay = Math.min(10000, reconnectDelay * 1.8);
      connect(roomCode, isHost, true);
      // connect 失敗（onclose）會再 schedule；連上但未 welcome 就斷都一樣
      setTimeout(function () { if (reconnecting && !ws) scheduleReconnect(); }, 300);
    }, reconnectDelay);
  }

  // disconnect(silent, noLeave)：撳離房／轉房先派 leave 即刻走；
  // 散房／錯誤／重連失敗唔派（伺服器嗰邊已經完咗）
  function disconnect(silent, noLeave) {
    MX_ONLINE_GUEST_SYNC = false;
    stopSending();
    reconnecting = false; hostAway = false;
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = 0; }
    if (ws) {
      var w = ws; ws = null; intentionalClose = true;
      if (!noLeave && w.readyState === 1) {
        try { w.send(JSON.stringify({ t: "leave" })); } catch (e) {}
      }
      try { w.close(); } catch (e) {}
    }
    peers = {}; peerArr = []; myId = null; roomCode = null; started = false; myReady = false; syncRoomFlag();
    threat = {}; guestHurtCd = {}; guestAtkSeen = {}; guestAtkAt = {};
    if (typeof MX_CHASE !== "undefined") MX_CHASE = {};
    npcTargets = {}; monTargets = {}; npcEntries = []; monEntries = []; worldZone = null;
    if (!silent) { clearRoomSession(); setStatus("已離隊，NPC 隊友返嚟。"); renderTeamPanel(); }
  }

  // ================= 持久世界層（fx3-106）=================
  // 入 game 預設連接（設定「持久世界」可關，關咗純單機零影響）；冇房主，
  // 同區（蘭州城／蘭州郊）見到朋友行走＋聊天泡，唔同步 NPC／怪物，各自本地 AI；
  // 朋友狀態（在線／血量／地點）跨區更新；斷線指數退避重連，連唔到自動離線照玩。
  var wws = null, wMyId = null, wPeers = {}, wPeerArr = [];
  var wRetryAt = 0, wRetryMs = 2000, wLastPosAt = 0, wLastStatusAt = 0, wLastBeatAt = 0;
  var wSentStatus = "", wLastSentPos = "", wLastSendXY = null, myBubble = null;
  var wSentZone = null, wLastPosKey = "", wStatusHpVal = null, wStatusCacheAt = 0; // fx3-109 瘦身／節流
  function worldEnabled() {
    return typeof settings === "undefined" || !settings || settings.worldOnline !== false;
  }
  function worldCid() {
    try {
      var c = localStorage.getItem("mx-world-cid");
      if (!c) {
        c = "c" + Date.now().toString(36) + Math.floor(Math.random() * 1e9).toString(36);
        localStorage.setItem("mx-world-cid", c);
      }
      return c;
    } catch (e) { return ""; }
  }
  function myHpPct() {
    if (!char) return 100;
    try {
      var d = derived(char);
      return d && d.maxHp ? Math.max(0, Math.min(100, Math.round(char.hp / d.maxHp * 100))) : 100;
    } catch (e) { return 100; }
  }
  function rebuildWPeerArr() { wPeerArr = Object.keys(wPeers).map(function (id) { return wPeers[id]; }); }
  function zoneName(z) {
    return (typeof MAP_DEFS !== "undefined" && MAP_DEFS[z]) ? MAP_DEFS[z].name : z;
  }
  function wAddPeer(p, announce) {
    // fx3-113：世界層同裝置重連保留原 id＋oldId 兜底，刪舊紀錄唔留鬼影朋友
    var old = wPeers[p.id] || (p.oldId ? wPeers[p.oldId] : null);
    if (p.oldId && p.oldId !== p.id) delete wPeers[p.oldId];
    wPeers[p.id] = makePeer(p, true);
    if (old && old.bubble) wPeers[p.id].bubble = old.bubble;
    rebuildWPeerArr();
    if (announce) toast(p.name + " 入咗江湖（" + zoneName(p.zone) + "）");
    renderTeamPanel();
  }
  function connectWorld() {
    var base = serverUrl();
    if (!base || !char || wws) return;
    var url = base + "/ws?world=1";
    try { wws = new WebSocket(url); } catch (e) { wws = null; scheduleWorldRetry(); return; }
    var sock = wws;
    sock.onmessage = function (e) {
      var m; try { m = JSON.parse(e.data); } catch (err) { return; }
      if (m.t === "wconnected") {
        wMyId = m.id;
        var l = myLook();
        // fx3-108 私隱：世界層唔廣播等級，血量只派粗略狀態（2健康/1受傷/0重傷）
        sock.send(JSON.stringify({ t: "whello", cid: worldCid(), name: l.name,
          wt: l.wt, robe: l.robe, hair: l.hair, zone: zone,
          x: Math.round(player.x), y: Math.round(player.y), facing: player.facing, hpState: myHpState() }));
      } else if (m.t === "wwelcome") {
        wRetryMs = 2000; // 連到就重置退避
        // 保留今次 session 見過但而家唔在線嘅朋友（列表顯示離線）
        var seen = {};
        (m.peers || []).forEach(function (p) { seen[p.id] = true; });
        Object.keys(wPeers).forEach(function (id) { if (!seen[id]) wPeers[id].online = false; });
        (m.peers || []).forEach(function (p) { wAddPeer(p, false); });
        wSentStatus = ""; wLastSentPos = ""; wSentZone = null; wLastPosKey = ""; wStatusHpVal = null;
        sendWorldStatus(true); sendWorldPos(true);
        updateHud(); renderTeamPanel(); renderTeamPanel();
      } else if (m.t === "wpeer_join") {
        wAddPeer(m.peer, true); updateHud();
      } else if (m.t === "wpeer_leave") {
        var p = wPeers[m.id];
        if (p) { p.online = false; p.moving = false; }
        updateHud(); renderTeamPanel();
      } else if (m.t === "wpos") {
        var q = wPeers[m.id];
        if (q) {
          q.online = true; q.zone = m.zone; q.tx = m.x; q.ty = m.y;
          q.facing = faceName(m.facing); q.moving = !!m.moving;
          pushSnap(q, m.x, m.y, m.moving ? m.vx : 0, m.moving ? m.vy : 0, 60); // fx3-109 對齊房間層 60ms
        }
      } else if (m.t === "wstatus") {
        var s = wPeers[m.id];
        if (s) {
          var zoneChanged = s.zone !== m.zone;
          var newHpState = m.hpState != null ? m.hpState : (m.hpPct > 50 ? 2 : m.hpPct > 25 ? 1 : 0);
          // fx3-109：心跳重發嘅相同狀態唔再觸發 chips 重建（有變先寫）
          var changed = zoneChanged || !s.online || s.hpState !== newHpState;
          s.online = true; s.zone = m.zone; s.hpState = newHpState;
          s.tag = s.name; // 世界層名牌唔出等級（fx3-108）
          if (m.x != null && zoneChanged) { s.x = s.tx = m.x; s.y = s.ty = m.y; s.snaps = [{ x: m.x, y: m.y, vx: 0, vy: 0, at: performance.now(), rawAt: performance.now() }]; }
          if (changed) renderTeamPanel();
        }
      } else if (m.t === "wchat") {
        var c = wPeers[m.id];
        if (c) c.bubble = makeBubble(m.text);
        syncChatLine(m.name, m.text, "world");
      } else if (m.t === "winvite") {
        onInvite(m);
      } else if (m.t === "winvite_reply") {
        onInviteReply(m);
      } else if (m.t === "winvite_cancel") {
        onInviteCancel(m);
      }
    };
    sock.onclose = function () {
      if (wws === sock) {
        wws = null; wMyId = null;
        wPeerArr.forEach(function (p) { p.online = false; p.moving = false; });
        updateHud(); renderTeamPanel();
        scheduleWorldRetry();
      }
    };
    sock.onerror = function () { try { sock.close(); } catch (e) {} };
  }
  function scheduleWorldRetry() {
    // 指數退避：2→4→8→16→30 秒封頂，連唔到唔卡 game，照玩單機
    wRetryAt = Date.now() + wRetryMs;
    wRetryMs = Math.min(30000, wRetryMs * 2);
  }
  // fx3-177 返客棧切換角色：斷隊伍＋世界層，入遊戲以新角色名重連
  window.__mxOnlineLeave = function () {
    try { disconnect(true, true); } catch (e) {}
    try { disconnectWorld(); } catch (e) {}
  };
  function disconnectWorld() {
    if (wws) { var s = wws; wws = null; try { s.close(); } catch (e) {} }
    wMyId = null;
    wPeerArr.forEach(function (p) { p.online = false; p.moving = false; });
    updateHud(); renderTeamPanel();
  }
  function sendWorldPos(force) {
    if (!wws || wws.readyState !== 1 || !char) return;
    if (!inOnline()) return; // fx3-114 特殊場景保留單機：唔派位置相遇（狀態地點照更新）
    // 房間層開始咗就唔再發世界位置（房內朋友唔雙重顯示＋慳流量），狀態照發
    if (ws && started && !force) return;
    var rx = Math.round(player.x), ry = Math.round(player.y);
    var face = FACE_CODE[player.facing] || 0;
    // fx3-109：企定冇變喺 stringify 之前就走（舊版每 60ms 整成包先知冇變）
    var posKey = zone + "|" + rx + "|" + ry + "|" + face + "|" + (player.moving ? 1 : 0); // moving 入 key：停低嗰包必須發，唔好俾朋友繼續外推
    if (!force && !player.moving && posKey === wLastPosKey) return;
    var nowMs = performance.now(), vx = 0, vy = 0;
    if (wLastSendXY && player.moving && nowMs > wLastSendXY.at + 30) {
      var sdt = (nowMs - wLastSendXY.at) / 1000;
      vx = Math.round((player.x - wLastSendXY.x) / sdt);
      vy = Math.round((player.y - wLastSendXY.y) / sdt);
      var ssp = Math.hypot(vx, vy);
      if (ssp > 460) { vx = Math.round(vx / ssp * 460); vy = Math.round(vy / ssp * 460); }
    }
    wLastSendXY = { x: player.x, y: player.y, at: nowMs };
    // fx3-109 封包瘦身：zone 冇變唔帶（伺服器用已存 zone 路由）、企定唔帶 vx/vy；
    // force（入江湖／轉區／心跳）照帶 zone 做重同步。87→73B 行緊、84→56B 企定。
    var pkt = { t: "wpos", x: rx, y: ry, facing: face, moving: !!player.moving };
    if (force || zone !== wSentZone) pkt.zone = zone;
    if (player.moving) { pkt.vx = vx; pkt.vy = vy; }
    var payload = JSON.stringify(pkt);
    if (!force && payload === wLastSentPos && !player.moving) return;
    wLastSentPos = payload; wLastPosKey = posKey; wSentZone = zone;
    try { wws.send(payload); } catch (e) {}
  }
  function myHpState() { var pct = myHpPct(); return pct > 50 ? 2 : pct > 25 ? 1 : 0; }
  function sendWorldStatus(force) {
    if (!wws || wws.readyState !== 1 || !char) return;
    if (zone === "mxtest") return; // fx3-136 測試空間唔入聯機世界層，狀態位置都唔派
    // fx3-109：血量數值冇變就唔重計 derived()（舊版每秒全計裝備加成）；
    // 最多拖 10 秒重核，換裝改 maxHp 都唔會長期報錯粗略狀態
    if (!force && char.hp === wStatusHpVal && Date.now() - wStatusCacheAt < 10000 &&
        wSentStatus.indexOf(zone + "|") === 0) return;
    wStatusHpVal = char.hp; wStatusCacheAt = Date.now();
    var key = zone + "|" + myHpState(); // fx3-108：只派粗略血量狀態，唔派精確血量/等級
    if (!force && key === wSentStatus) return;
    wSentStatus = key;
    try {
      wws.send(JSON.stringify({ t: "wstatus", zone: zone, hpState: myHpState(),
        x: Math.round(player.x), y: Math.round(player.y) }));
    } catch (e) {}
  }
  // 世界層節流（fx3-109 對齊房間層定版）：行緊 60ms 發位置、企定唔發；
  // 狀態 1 秒檢查一次有變先發；15 秒心跳 ping 防休眠遺失。
  // 流量：行緊 16.7 msg/s ≈ 50 req/min（20:1），行足 2 小時 6000 req＝日額 6%。
  // 模擬裁決（300px/s、TCP 延遲抖動）：60/80 速度波動約舊 80/90 一半、
  // 落後 27→24px、停定 122→100ms、停低/轉向零衝過（唔橡皮筋唔煞停）。
  function worldSendTick() {
    if (!wws) return;
    var now = Date.now();
    if (now - wLastBeatAt >= 15000) {
      wLastBeatAt = now; wLastPosAt = now;
      // fx3-109：房間開始咗心跳唔再 force 世界位置（房內已有 60ms pos，唔雙發）
      if (!(ws && started)) sendWorldPos(true);
      sendWorldStatus(true);
      if (wws.readyState === 1) { try { wws.send(JSON.stringify({ t: "ping", ts: now })); } catch (e) {} }
    } else if (now - wLastPosAt >= 60) {
      wLastPosAt = now;
      sendWorldPos(false);
    }
    if (now - wLastStatusAt >= 1000) {
      wLastStatusAt = now;
      sendWorldStatus(false);
    }
  }
  function worldHousekeep() {
    var inGame = typeof screen !== "undefined" && screen === "game" && !!char;
    if (!worldEnabled()) { if (wws) disconnectWorld(); return; }
    if (inGame && !wws && Date.now() >= wRetryAt) connectWorld();
    worldSendTick();
  }

  // ---- 房主世界廣播：NPC／怪物走位（5Hz，只廣播玩家附近＋狀態有變嘅實體）----
  var lastWorldSent = {}, lastWorldDead = {}; // key -> 上次發嘅 row／死亡狀態，靜止唔重發但生死轉變必發
  var nearPts = []; // fx3-103：每 tick 預算一次玩家座標，唔再逐實體 Object.keys
  function nearAnyPlayer(x, y) {
    for (var i = 0; i < nearPts.length; i++) {
      var dx = x - nearPts[i][0], dy = y - nearPts[i][1];
      if (dx * dx + dy * dy < 1050 * 1050) return true;
    }
    return false;
  }
  function rowChanged(key, row) {
    var prev = lastWorldSent[key];
    if (prev && prev.length === row.length) {
      var same = true;
      for (var i = 0; i < row.length; i++) if (prev[i] !== row[i]) { same = false; break; }
      if (same) return false;
    }
    lastWorldSent[key] = row;
    return true;
  }
  var hostCombat = false; // fx3-103：附近有怪索敵／殘血＝戰鬥，廣播升頻
  var lastEntVel = {}; // fx3-104：房主計實體速度入封包，客人外推預測
  function entVel(key, x, y, moving) {
    var nowMs = performance.now(), prev = lastEntVel[key], vx = 0, vy = 0;
    if (prev && moving && nowMs > prev.at + 40) {
      var dt = (nowMs - prev.at) / 1000;
      vx = Math.round((x - prev.x) / dt / 5) * 5;
      vy = Math.round((y - prev.y) / dt / 5) * 5;
      var sp = Math.hypot(vx, vy);
      if (sp > 460) { vx = Math.round(vx / sp * 460 / 5) * 5; vy = Math.round(vy / sp * 460 / 5) * 5; }
    }
    lastEntVel[key] = { x: x, y: y, at: nowMs };
    return [vx, vy];
  }
  function refreshNearPts() {
    nearPts = [[player.x, player.y]];
    for (var i = 0; i < peerArr.length; i++) {
      if (peerArr[i].zone === zone) nearPts.push([peerArr[i].tx, peerArr[i].ty]);
    }
  }
  function sendWorld(force) {
    if (!isHost || !started || !ws || ws.readyState !== 1 || !inOnline()) return;
    refreshNearPts();
    hostCombat = false;
    var npcsOut = [], monsOut = [];
    if (typeof currentNpcs === "function") {
      currentNpcs().forEach(function (n, i) {
        if (!force && !nearAnyPlayer(n.x, n.y)) return;
        var nv = entVel("n" + i, n.x, n.y, n.moving);
        var row = [i, Math.round(n.x), Math.round(n.y), FACE_CODE[n.facing] || 0, n.moving ? 1 : 0, nv[0], nv[1]];
        if (!force && !rowChanged("n" + i, row)) return;
        if (force) lastWorldSent["n" + i] = row;
        npcsOut.push(row);
      });
    }
    if (typeof monsters !== "undefined" && monsters) {
      monsters.forEach(function (m) {
        var hpPct = m.maxHp ? Math.max(0, Math.round(m.hp / m.maxHp * 100)) : 100;
        var deadChanged = lastWorldDead[m.id] !== (m.dead ? 1 : 0);
        var near = nearAnyPlayer(m.x, m.y);
        if (near && !m.dead && (m.aggro || hpPct < 100)) hostCombat = true;
        if (!force && !deadChanged && !near) return;
        lastWorldDead[m.id] = m.dead ? 1 : 0;
        // fx3-103：生怪唔帶 respawn 尾欄（客人 r[7]||0 兜底），facing 用代碼
        var mv = entVel("m" + m.id, m.x, m.y, m.moving && !m.dead);
        var row = [m.id, Math.round(m.x), Math.round(m.y), FACE_CODE[m.facing] || 0,
          m.moving ? 1 : 0, m.dead ? 1 : 0, hpPct];
        if (m.dead) row.push(Math.max(0, Math.round(m.respawn || 0)));
        row.push(mv[0], mv[1]); // fx3-104 尾欄速度，舊版客人忽略尾欄照通
        if (!force && !rowChanged("m" + m.id, row)) return;
        if (force) lastWorldSent["m" + m.id] = row;
        monsOut.push(row);
      });
    }
    if (!force && !npcsOut.length && !monsOut.length) return;
    // fx3-103：空陣列唔帶；hx/hy 只喺 force（開始／切區／新人入房）先帶，
    // 客人只喺切區嗰陣先用得着，平時每包省返十幾 byte
    var pkt = { t: "world", zone: zone };
    if (force) { pkt.hx = Math.round(player.x); pkt.hy = Math.round(player.y); }
    if (npcsOut.length) pkt.npcs = npcsOut;
    if (monsOut.length) pkt.mons = monsOut;
    try { ws.send(JSON.stringify(pkt)); } catch (e) {}
  }

  // ---- 客人套用房主世界：快照插值（fx3-101）----
  // 房主 5Hz 廣播；客人存「起點→目標＋收到時間」，逐幀喺 220ms 內平滑行過去，
  // 唔再 100ms 一跳追最新點（舊版 NPC／怪物跳格嘅根因）。流量不變，唔加頻率。
  var lastWorldAt = 0, worldEma = 160;
  function snapTarget(t, ent, x, y, vx, vy) {
    t.x = x; t.y = y; t.at = performance.now();
    pushSnap(t, x, y, vx, vy, worldEma);
  }
  var monByIdCache = null, monArrayRef = null;
  function applyWorld(m) {
    if (isHost || !started) return;
    var nowMs = performance.now();
    if (lastWorldAt) {
      var gap = nowMs - lastWorldAt;
      if (gap > 40 && gap < 1500) {
        worldEma = worldEma * 0.7 + gap * 0.3;
      }
    }
    lastWorldAt = nowMs;
    if (m.zone && ONLINE_ZONES[m.zone] && m.zone !== zone) {
      npcTargets = {}; monTargets = {}; npcEntries = []; monEntries = [];
      goToHost(m.zone, m.hx, m.hy, "跟隊長去" + zoneName(m.zone));
    }
    worldZone = m.zone;
    var npcList = typeof currentNpcs === "function" ? currentNpcs() : [];
    (m.npcs || []).forEach(function (r) {
      var t = npcTargets[r[0]];
      if (!t) { t = npcTargets[r[0]] = {}; npcEntries.push([r[0], t]); }
      snapTarget(t, npcList[+r[0]], r[1], r[2], r.length > 5 ? r[5] : null, r.length > 5 ? r[6] : null);
      t.facing = faceName(r[3]); t.moving = !!r[4];
    });
    // fx3-103：monById 只喺 monsters 陣列換咗（切區）先重建，唔再每包重建
    if (typeof monsters !== "undefined" && monsters !== monArrayRef) {
      monArrayRef = monsters; monByIdCache = {};
      if (monsters) monsters.forEach(function (mm) { monByIdCache[mm.id] = mm; });
    }
    var monById = monByIdCache || {};
    (m.mons || []).forEach(function (r) {
      var t = monTargets[r[0]];
      if (!t) { t = monTargets[r[0]] = {}; monEntries.push([r[0], t]); }
      var ent = monById[r[0]];
      var wasDead = !!t.dead;
      snapTarget(t, ent, r[1], r[2],
        r.length > 8 ? r[r.length - 2] : null, r.length > 8 ? r[r.length - 1] : null);
      t.facing = faceName(r[3]); t.moving = !!r[4]; t.dead = !!r[5]; t.hpPct = r[6]; t.respawn = r[7] || 0;
      if (t.dead && !wasDead && ent && !ent.dead && typeof particles !== "undefined") {
        // 死亡即刻播爆散（跟房主 killMonster 視覺），唔等插值
        for (var i = 0; i < 10; i++) particles.push({ x: ent.x, y: ent.y - 34,
          vx: (Math.random() - 0.5) * 190, vy: -60 - Math.random() * 130,
          life: 0, max: 0.7, kind: "burst", color: "#a8d88a" });
      }
    });
  }
  var lastGuestFrame = 0;
  function guestWorldTick() {
    // fx3-112：重連中／房主斷線期間客人本地怪物 AI 照凍結，唔好本地亂行再彈返
    MX_ONLINE_GUEST_SYNC = !!(!isHost && started && worldZone === zone && (ws || reconnecting));
    // 逐幀行（掛喺 m7Drawables render），dt 計平滑，唔跟 100ms interval 跳
    var now = performance.now();
    var dt = Math.min(0.05, (now - (lastGuestFrame || now)) / 1000);
    lastGuestFrame = now;
    if (!ws || isHost || !started || worldZone !== zone) return;
    // fx3-103：離屏實體唔插值（直接貼目標，入畫面唔會拉線）；已到位唔再計
    var viewL = -1e9, viewR = 1e9, viewT = -1e9, viewB = 1e9;
    if (typeof cam !== "undefined" && typeof lastView !== "undefined" && lastView.vw) {
      viewL = cam.x - 220; viewR = cam.x + lastView.vw + 220;
      viewT = cam.y - 260; viewB = cam.y + lastView.vh + 160;
    }
    var sampleOut = { x: 0, y: 0 };
    var bufferMs = Math.max(90, Math.min(170, worldEma * 0.95)); // fx3-105 模擬裁決：緩衝≈廣播間隔最穩（55ms 速度波動98、160ms 得3.7、250ms 落後65px過長）
    function place(ent, t) {
      ent.tx = t.x; ent.ty = t.y; ent.facing = t.facing; ent.moving = t.moving;
      if (t.x < viewL || t.x > viewR || t.y < viewT || t.y > viewB) {
        ent.x = t.x; ent.y = t.y; return;
      }
      sampleSnap(t, now, bufferMs, 210, sampleOut);
      ent.x = sampleOut.x; ent.y = sampleOut.y;
      if (t.moving) ent.phase += dt * 10; // fx3-105 跟房主怪物 phase 速率（8-14）接近
    }
    if (typeof currentNpcs === "function") {
      var list = currentNpcs();
      npcEntries.forEach(function (e) {
        var n = list[+e[0]];
        if (!n) return;
        place(n, e[1]);
        n.wait = 0.4; // 壓住本地遊蕩 AI
      });
    }
    if (typeof monsters !== "undefined" && monsters && monEntries.length) {
      monsters.forEach(function (m) {
        var t = monTargets[m.id];
        if (!t) return;
        if (t.dead) {
          // fx3-101 死亡同步根因：舊版只 set dead，本地 updateMonsters 見 respawn<=0
          // 即刻自己復活返出生點，房主殺咗客人嗰邊仲在。壓住本地重生，跟房主時間。
          m.dead = true; m.hp = 0; m.moving = false; m.aggro = false;
          m.respawn = 9999; m.mxSwing = null; m.mxCast = null;
          m.x = t.x; m.y = t.y;
          return;
        }
        if (m.dead) { // 房主嗰邊重生咗：跟住復活，企返廣播位置
          m.dead = false; m.aggro = false; m.mxReturn = false; m.dots = [];
          m.x = t.x; m.y = t.y;
        }
        place(m, t);
        if (t.hpPct != null && m.maxHp) m.hp = Math.max(1, Math.round(m.maxHp * t.hpPct / 100));
        m.wait = 0.4; m.aggro = false; m.mxReturn = false;
        m.atkCd = Math.max(m.atkCd || 0, 1);
        if (m.mxSwing) m.mxSwing = null;
        if (m.mxCast) m.mxCast = null;
      });
    }
  }

  var lastPosAt = 0, lastWorldSendAt = 0, lastBeatAt = 0;
  function startSending() {
    stopSending();
    lastPosAt = 0; lastWorldSendAt = 0; lastBeatAt = Date.now();
    // fx3-104 自適應頻率：20ms tick 檢查（舊 40ms tick 會將 60ms 目標量化成 80ms，
    // 封包到達時間抖動係唔順嘅主因之一）——位置行緊 60ms、企定唔發；
    // 世界戰鬥 120ms、平時 160ms、冇變化 delta 空唔發。流量見報告。
    sendTimer = setInterval(function () { sendTick(); }, 20);
  }
  // fx3-105：主迴圈 render 都叫 sendTick（performance.now 節流），setInterval 20ms 做後備，
  // 手機 setInterval 飄移唔再令封包間隔忽長忽短；lastPosAt 守門唔會重複發。
  function sendTick() {
    worldSendTick(); // 世界層位置跟主迴圈節流（80ms），同房間層分開計
    syncRoomFlag();
    if (!ws) return;
    // fx3-110：死亡狀態即刻同步＋復活傳送放行；房主判定怪物打客人
    var isDeadNow = typeof dead !== "undefined" && dead;
    if (isDeadNow !== wasDead) {
      wasDead = isDeadNow;
      if (isDeadNow) reviveGrace = true;
      sendPos(true);
    }
    hostGuestCombatTick();
    {
      var now = Date.now();
      // fx3-126：升級/換裝令 atk 變咗先節流補送 pos（500ms 檢查一次，唔每幀洗版）
      if (char && now - lastAtkCheckAt >= 500) {
        lastAtkCheckAt = now;
        if (currentAtk(true) !== lastSentAtk) sendPos(true);
      }
      if (now - lastBeatAt >= 5000) {
        // fx3-100 心跳：每 5 秒強制補發位置＋ping，防連線/房間狀態休眠遺失
        lastBeatAt = now; lastPosAt = now;
        sendPos(true);
        saveRoomSession(); // fx3-112：重開 game 靠呢個記住間房（100 秒內自動重連）
        if (ws && ws.readyState === 1) { try { ws.send(JSON.stringify({ t: "ping", ts: now })); } catch (e) {} }
      } else if (now - lastPosAt >= 60) {
        lastPosAt = now;
        sendPos(false);
      }
      var worldGap = hostCombat ? 120 : 160;
      if (now - lastWorldSendAt >= worldGap) {
        lastWorldSendAt = now;
        sendWorld(false); // 客人插值逐幀行，唔喺度
      }
    }
  }
  function stopSending() { if (sendTimer) { clearInterval(sendTimer); sendTimer = 0; } lastSent = ""; lastWorldSent = {}; lastWorldDead = {}; }

  // ---- 連線期間切區守衛：16 區跟房主切，特殊場景唔入，客人唔自己走 ----
  if (typeof travelTo === "function") {
    var origTravelTo = travelTo;
    travelTo = function (z, x, y, msg) {
      if (ws && started && !allowTravel && !(typeof dead !== "undefined" && dead) && !reviveGrace) {
        if (!ONLINE_ZONES[z]) { toast("茶館／演武等特殊場景組隊期間唔入，離隊先去"); return false; }
        if (!isHost && z !== zone) { toast("跟隊長切區，隊長去邊你去邊"); return false; }
      }
      reviveGrace = false; // fx3-110 復活傳送只放行一次
      var ok = origTravelTo(z, x, y, msg);
      if (ok && ws) { sendPos(true); if (isHost && started) { lastWorldSent = {}; sendWorld(true); } }
      if (ok) { sendWorldStatus(true); sendWorldPos(true); } // 轉區自動換世界房（狀態＋位置即刻更新）
      return ok;
    };
  }


  // ================= fx3-110 組隊打怪（房主判定）=================
  // fx3-113：斷線重連中都算房間戰鬥——客人 ws 暫時 null 唔可以跌落單機傷害/收益
  function roomCombat() { return !!((ws || reconnecting) && started && inOnline()); } // fx3-114 全地圖普通怪
  // fx3-115：普通怪＋Boss/頭目（含江湖 BOSS）可組隊；江湖人（hero/jianghu）社交角色
  // 維持唔組隊打，試煉塔/演武/切磋等特殊場景怪唔入組隊判定。
  function teamMonster(m) {
    return m && !m.hero && m.type !== "jianghu" && m.type !== "hero" &&
      !m.duelist && !m.tower && !m.arena && !m.spar;
  }
  function monById(id) {
    if (typeof monsters === "undefined" || !monsters) return null;
    for (var i = 0; i < monsters.length; i++) if (monsters[i].id === id) return monsters[i];
    return null;
  }
  function sendRoom(obj) {
    if (ws && ws.readyState === 1) { try { ws.send(JSON.stringify(obj)); } catch (e) {} }
  }

  // 房主判定客人攻擊請求：驗證目標存在/可組隊怪（普通怪＋頭目）/距離/頻率/序號/傷害上限
  function hostJudgeAttack(m) {
    if (!isHost || !started || !inOnline()) return;
    var guest = peers[m.from];
    if (!guest || guest.zone !== zone || guest.dead) return;
    var seq = m.seq | 0;
    if (seq <= (guestAtkSeen[m.from] || 0)) return; // 重複請求唔重複判定
    var now = Date.now();
    var rk = m.from + ":" + m.mid; // fx3-111：按玩家＋目標怪限頻，群攻同一幀掃多隻全部判定
    if (now - (guestAtkAt[rk] || 0) < 50) return; // 多段技最密 70ms，50ms 下限防單隻刷傷
    var mon = monById(m.mid);
    if (!mon || mon.dead || !teamMonster(mon)) return;
    var dist = Math.hypot(mon.x - guest.tx, mon.y - guest.ty);
    if (dist > 560) return; // 最遠技能/弓 340＋走位誤差，太遠當落空
    guestAtkSeen[m.from] = seq; guestAtkAt[rk] = now;
    var cap = Math.max(50, (guest.atk || 0) * 5); // 真技總倍率封頂約 4.5 倍內
    var raw = Math.max(1, Math.min(cap, +m.raw || 1));
    damageMonster(mon, raw, !!m.aoe, {
      element: m.el || null, dot: m.dot || null, slow: +m.slow || 0,
      knock: +m.knock || 0, fxColor: m.fxColor || null, fxBig: !!m.fxBig,
      basicHit: !!m.basic,
      fromX: guest.tx, fromY: guest.ty,
      remote: true, atkLv: guest.level, byId: m.from, byName: guest.name,
    });
    if (m.stun && !mon.dead) mon.stun = Math.max(mon.stun || 0, Math.min(3, +m.stun));
  }

  // 客人收到房主判定傷害：出數字＋即時更新血條（唔等 world 廣播）
  function applyHit(m) {
    if (isHost || !started) return;
    var mon = monById(m.mid);
    if (!mon) return;
    var t = monTargets[m.mid];
    if (t && m.hpPct != null) t.hpPct = m.hpPct;
    if (mon.maxHp && m.hpPct != null && !m.dead)
      mon.hp = Math.max(1, Math.round(mon.maxHp * m.hpPct / 100));
    mon.flash = 0.18;
    if (typeof addFloater === "function") {
      var mine = m.by === myId;
      addFloater(mon.x, mon.y - (mon.big || mon.type === "wolf" ? 108 : 82),
        (m.crit ? "會心！ " : "") + m.dmg + (m.el > 1 ? " 相剋" : m.el < 1 ? " 被剋" : ""),
        m.crit ? "#ffd94a" : mine ? "#ffffff" : "#9fd8ff", m.crit ? 29 : mine ? 21 : 18);
    }
    if (typeof sfx === "function") sfx("hit");
  }

  // 客人收益入帳：唯一事件編號防重複（持久化喺存檔 char.onlineEids），即時入帳＋即時存檔，
  // 斷線/散房唔蝕唔重複。全員同等經驗/銀基準（各自跟自己等級差縮放，同單機公式），
  // 掉落（裝/材料/藥）各自獨立擲。任務/懸賞進度試點期唔郁（規劃）。
  function applyKillReward(m) {
    if (isHost || !started || !char || !m.eid) return;
    if (!Array.isArray(char.onlineEids)) char.onlineEids = [];
    if (char.onlineEids.indexOf(m.eid) >= 0) return; // 已入帳，唔重複
    char.onlineEids.push(m.eid);
    if (char.onlineEids.length > 200) char.onlineEids.splice(0, char.onlineEids.length - 200);
    var mon = monById(m.mid);
    var lv = m.lv || (mon && mon.lv) || char.level;
    var expGain = Math.max(1, Math.round((m.exp || 0) *
      (typeof mx30ExpMult === "function" ? mx30ExpMult(lv) : 1)));
    var silver = (m.silverMin || 0) +
      Math.floor(Math.random() * Math.max(1, (m.silverMax || 0) - (m.silverMin || 0) + 1));
    silver = Math.max(1, Math.round(silver *
      (typeof mx30SilverMult === "function" ? mx30SilverMult(lv) : 1)));
    char.silver += silver;
    char.killQi = Math.min(999, (char.killQi || 0) + (m.boss ? 20 : m.big ? 3 : 1)); // fx3-115 頭目跟單機 +20
    var skillGain = 0;
    if (Math.abs(lv - char.level) <= 9) {
      if (m.boss) {
        // fx3-115 頭目技能點跟單機公式（保底 5、skillBase 35%），唔行小數累積
        skillGain = Math.max(5, Math.round((m.skillPts || (m.big ? 3 : 1)) * 0.35));
      } else {
        char.spFrac = (Number(char.spFrac) || 0) + (m.skillPts || (m.big ? 3 : 1)) * 0.08;
        skillGain = Math.floor(char.spFrac);
        char.spFrac -= skillGain;
      }
      char.skillPoints += skillGain;
    }
    var gotPotion = Math.random() < (m.type === "wolf" ? 0.2 : 0.15);
    var gotMpPotion = Math.random() < 0.1;
    if (gotPotion) char.potions++;
    if (gotMpPotion) char.potionsMp++;
    var dropped = null, droppedMats = [];
    if (mon) {
      if (typeof maybeDropGear === "function") dropped = maybeDropGear(mon);
      if (dropped && dropped.cash) { char.silver += dropped.cash; silver += dropped.cash; }
      if (typeof maybeDropMats === "function") droppedMats = maybeDropMats(mon) || [];
    }
    var fx = mon ? mon.x : player.x, fy = mon ? mon.y : player.y;
    if (typeof addFloater === "function") {
      addFloater(fx, fy - 96, "+" + silver + " 文", "#f2d16b", 19);
      if (dropped) addFloater(fx, fy - 122, "跌咗" + dropped.name, "#8fe388", 20);
      if (droppedMats.length) addFloater(fx, fy - 146, droppedMats.join(" "), "#7ac7f2", 18);
    }
    if (m.worldBoss && char.m7 && char.m7.worldBoss) {
      // fx3-115 江湖 BOSS：客人跟房主一樣計擊退次數＋今日首殺獎（全員全額）
      var wb = char.m7.worldBoss;
      wb.kills = Math.max(0, Math.floor(Number(wb.kills) || 0)) + 1;
      var today = typeof todayStr === "function" ? todayStr() : "";
      if (today && wb.dailyDate !== today) {
        wb.dailyDate = today;
        char.silver += 12000; silver += 12000; char.skillPoints += 220;
        if (typeof addMat === "function") { addMat("enh3", 2); addMat("luck_jade", 2); }
        if (typeof pushChat === "function")
          pushChat("[江湖] 今日首殺江湖 BOSS 額外獎：12000 文、技能點 220、高級強化石 ×2、洗玉 ×2。");
      }
    }
    if (typeof pushChat === "function") pushChat("[組隊] 打倒" + (m.name || "怪物") + "，得到 " + silver + " 文、經驗 " + expGain +
      (skillGain ? "、技能點 " + skillGain : "") +
      (gotPotion ? "、金瘡藥 ×1" : "") + (gotMpPotion ? "、回氣丹 ×1" : "") +
      (dropped ? "、" + dropped.name : "") +
      (droppedMats.length ? "、" + droppedMats.join("、") : "") + "。");
    if (typeof sfx === "function") sfx("coin");
    if (typeof gainExp === "function") gainExp(expGain); // 內含 persist
    if (typeof persist === "function") persist();
    if (typeof renderHud === "function") renderHud();
    // 自己鎖定嘅怪死咗：跟單機一樣清鎖，自動輔助先揀下一隻（手動鎖唔俾搶）
    if (mon && typeof target !== "undefined" && target === mon) {
      if (typeof clearTarget === "function") clearTarget();
      if (typeof autoAtk !== "undefined" && autoAtk && typeof pickAutoTarget === "function") {
        var next = pickAutoTarget(650, 420);
        if (next && typeof lockTarget === "function") lockTarget(next);
        else autoAtk = false;
      }
    }
  }

  // 房主判定怪物打客人：客人收到先扣自己血（自己防禦/閃避/護體/死亡規則同單機）
  function applyHurt(m) {
    if (isHost || !started || m.to !== myId) return;
    var doHurt = function () {
      if (typeof damagePlayer === "function") {
        damagePlayer(+m.raw || 1, { fromX: m.fromX, fromY: m.fromY, lv: m.lv,
          basicHit: !!m.basic,
          color: m.big ? "#e5484d" : "#ff9a5a", big: !!m.big, knock: m.big ? 10 : 5 });
      }
      sendPos(true); // 即刻同步死亡狀態俾全房
    };
    if (m.ranged && typeof mxFxReleaseAt === "function") {
      // fx3-112 遠程怪投射物視覺：客人見到飛彈飛埋嚟先扣血（純視覺，判定跟房主）
      mxFxReleaseAt(m.fromX, m.fromY - 40, "bolt", m.color || "#e5484d",
        Math.atan2(player.y - 34 - (m.fromY - 40), player.x - m.fromX),
        Math.hypot(player.x - m.fromX, player.y - m.fromY), player.x, player.y - 34, false, true);
      setTimeout(doHurt, 280);
    } else doHurt();
  }

  // 技能/普攻動作同步：見到朋友出招特效＋招式名（傷害數字另跟房主判定）
  function applyPeerFx(m) {
    if (!started || m.from === myId) return;
    var p = peers[m.from];
    if (!p || p.zone !== zone) return;
    p.facing = faceName(m.facing);
    p.phase += 2;
    // fx3-150 隊友技能素材版：fx 帶技能 id 就出素材，冇就程式形
    var peerMat = m.sid && typeof mxMatPeerFx === "function" &&
      mxMatPeerFx(m.sid, p, +m.angle || 0,
        m.tx != null ? m.tx : null, m.ty != null ? m.ty : null);
    if (!peerMat && typeof mxFxReleaseAt === "function") {
      mxFxReleaseAt(p.x, p.y - 34, m.form || "circle", m.color || "#f2d16b",
        +m.angle || 0, +m.range || 110,
        m.tx != null ? m.tx : null, m.ty != null ? m.ty - 36 : null, !!m.full, false);
    }
    if (m.name && typeof addFloater === "function")
      addFloater(p.x, p.y - 112, m.name, "#9fd8ff", 18);
    if (typeof sfx === "function") sfx("swing");
  }
  // fx3-115 Boss 技能廣播：房主判定蓄力衝鋒，客人見到預警先行開（判定跟房主）
  function applyBossFx(m) {
    if (isHost || !started) return;
    var mon = monById(m.mid);
    if (!mon || mon.dead) return;
    if (m.kind === "charge") {
      if (typeof addFloater === "function")
        addFloater(mon.x, mon.y - 128, "蓄力！行開避衝鋒", "#ffb36b", 20);
      if (typeof mxFxReleaseAt === "function")
        mxFxReleaseAt(mon.x, mon.y - 34, "circle", "#e5484d",
          Math.atan2(m.ty - mon.y, m.tx - mon.x), 150, m.tx, m.ty - 36, false, true);
      if (typeof sfx === "function") sfx("swing");
    }
  }
  function sendMyFx(name, form, color, angle, range, tx, ty, full, sid) {
    if (!ws || !started) return;
    sendRoom({ t: "fx", name: name || "", sid: sid || "", form: form, color: color,
      angle: Math.round(angle * 100) / 100, range: Math.round(range),
      tx: tx != null ? Math.round(tx) : null, ty: ty != null ? Math.round(ty) : null,
      full: full ? 1 : 0, facing: FACE_CODE[player.facing] || 0 });
  }

  // 房主 tick：仇恨追擊（fx3-112）——怪物追擊目標跟仇恨轉移，客人拉怪怪物追客人，
  // 唔再永遠追房主。MX_CHASE 覆寫 03 updateMonsters 嘅目標座標（單機冇呢個表，零影響）；
  // 埋身／遠程射程內由呢度判定打客人（遠程帶投射物視覺），03 嗰邊唔再打房主。
  function hostGuestCombatTick() {
    if (typeof MX_CHASE !== "undefined") MX_CHASE = {};
    if (!ws || !isHost || !started || !inOnline() ||
        typeof monsters === "undefined" || !monsters) return; // 斷線中唔追鬼影
    var guests = peerArr.filter(function (p) { return p.zone === zone && !p.dead && !p.away; });
    var now = Date.now();
    monsters.forEach(function (mon) {
      if (mon.dead || !teamMonster(mon)) return;
      // 清走已離開／死亡／斷線客人嘅仇恨，怪物即刻轉返房主或下一個目標
      if (threat[mon.id]) {
        Object.keys(threat[mon.id]).forEach(function (id) {
          if (!guests.some(function (g) { return g.id === id; })) delete threat[mon.id][id];
        });
      }
      if (!mon.aggro && !(threat[mon.id] && Object.keys(threat[mon.id]).length)) {
        delete threat[mon.id];
      }
      var ranged = mon.behavior === "ranged" || mon.behavior === "caster";
      var reach = ranged ? 300 : mon.type === "wolf" || mon.big ? 84 : 62;
      // 追擊目標：仇恨最高客人優先；冇仇恨但客人入索敵範圍而房主喺範圍外，追客人
      var chase = null, chaseThreat = 0;
      guests.forEach(function (g) {
        var th = (threat[mon.id] && threat[mon.id][g.id]) || 0;
        if (th > chaseThreat) { chaseThreat = th; chase = g; }
      });
      if (!chase && guests.length) {
        var hostDist = Math.hypot(mon.x - player.x, mon.y - player.y);
        guests.forEach(function (g) {
          var d = Math.hypot(mon.x - g.tx, mon.y - g.ty);
          if (d < (mon.aggroRange || 0) && hostDist >= (mon.aggroRange || 0) &&
              !(typeof isSafeHere === "function" && isSafeHere(zone, g.tx, g.ty))) {
            if (!chase || d < Math.hypot(mon.x - chase.tx, mon.y - chase.ty)) chase = g;
          }
        });
      }
      // 客人拉到脫戰距離外／入安全區：清仇恨俾怪物脫戰歸位，唔無限追（跟單機規則）
      if (chase && !(mon.mx32CommitT > 0) &&
          (Math.hypot(mon.x - chase.tx, mon.y - chase.ty) >
            (typeof mx32DropRange === "function" ? mx32DropRange(mon) : 900) ||
           (typeof isSafeHere === "function" && isSafeHere(zone, chase.tx, chase.ty)))) {
        if (threat[mon.id]) delete threat[mon.id][chase.id];
        chase = null;
      }
      if (chase) {
        mon.aggro = true;
        if (typeof MX_CHASE !== "undefined")
          MX_CHASE[mon.id] = { x: chase.tx, y: chase.ty, id: chase.id };
      }
      // fx3-115 Boss 衝鋒追客人：03 衝鋒只對房主觸發，追客人時喺呢度按同一規格
      // 觸發（150–380 距離、蓄力 0.95 秒、冷卻 4 秒），廣播預警俾客人行開；
      // 衝鋒移動由 03 執行，撞到客人喺下面判定 hurt（房主企喺線內照舊俾 03 打）。
      if (mon.boss && chase && mon.chargeState === 0 && mon.aggro && mon.stun <= 0) {
        var cdDist = Math.hypot(mon.x - chase.tx, mon.y - chase.ty);
        if (mon.mxChargeCd == null) mon.mxChargeCd = 1.4;
        if (cdDist > 150 && cdDist < 380 && mon.mxChargeCd <= 0) {
          mon.chargeState = 1; mon.chargeT = 0.95;
          mon.chargeDx = (chase.tx - mon.x) / cdDist;
          mon.chargeDy = (chase.ty - mon.y) / cdDist;
          if (typeof addFloater === "function")
            addFloater(mon.x, mon.y - 128, "蓄力！行開避衝鋒", "#ffb36b", 20);
          sendRoom({ t: "bossfx", mid: mon.id, kind: "charge",
            tx: Math.round(chase.tx), ty: Math.round(chase.ty) });
        }
      }
      if (mon.boss && chase && mon.chargeState === 2 && mon.atkCd <= 0 &&
          Math.hypot(mon.x - chase.tx, mon.y - chase.ty) <= 110 &&
          now >= (guestHurtCd[mon.id] || 0)) {
        guestHurtCd[mon.id] = now + 1150;
        mon.atkCd = Math.max(mon.atkCd, 1.15);
        sendRoom({ t: "hurt", to: chase.id, mid: mon.id,
          raw: Math.round(mon.atk * 1.05 * (0.85 + Math.random() * 0.3) * 10) / 10,
          lv: mon.lv, fromX: Math.round(mon.x), fromY: Math.round(mon.y),
          big: 1, ranged: 0, color: "#e5484d" });
      }
      // 打邊個：追擊目標入射程就打佢；冇追擊目標但客人埋身（怪打緊房主）照舊打客人
      var victim = null;
      if (chase && Math.hypot(mon.x - chase.tx, mon.y - chase.ty) <= reach + 24) victim = chase;
      else if (!ranged) {
        var bestThreat = -1;
        guests.forEach(function (g) {
          var d = Math.hypot(mon.x - g.tx, mon.y - g.ty);
          if (d <= reach + 24) {
            var th = (threat[mon.id] && threat[mon.id][g.id]) || 0;
            if (th > bestThreat) { bestThreat = th; victim = g; }
          }
        });
      }
      if (!mon.aggro || !victim || mon.stun > 0) return;
      if (now < (guestHurtCd[mon.id] || 0)) return;
      var interval = typeof mxEnemyBasicInterval === "function"
        ? mxEnemyBasicInterval(mon) : 1.4;
      guestHurtCd[mon.id] = now + interval * 1000;
      sendRoom({ t: "hurt", to: victim.id, mid: mon.id,
        raw: Math.round(mon.atk * (0.85 + Math.random() * 0.3) * 10) / 10,
        lv: mon.lv, fromX: Math.round(mon.x), fromY: Math.round(mon.y),
        big: mon.big ? 1 : 0, ranged: ranged ? 1 : 0, basic: 1,
        color: mon.trait === "poison" ? "#7ac74f" : mon.trait === "fire" ? "#ff7a3a" :
          mon.trait === "ice" ? "#7ac7f2" : "#e5484d" });
    });
  }

  // ---- 房主殺怪即刻廣播死亡（唔等下一個 200ms world tick）----
  if (typeof killMonster === "function") {
    var origKillMonster = killMonster;
    killMonster = function (m) {
      // fx3-110/115：房主擊殺普通怪/頭目先廣播收益事件（唯一編號），客人即時入帳；
      // 房主自己收益照單機 killMonster 入帳。江湖人唔組隊，唔派收益。
      if (isHost && started && ws && inOnline() && teamMonster(m)) {
        killCounter++;
        sendRoom({ t: "kill", eid: roomCode + "-" + hostNonce + "-" + killCounter,
          mid: m.id, name: m.name, type: m.type, lv: m.lv, big: m.big ? 1 : 0,
          boss: m.boss ? 1 : 0, worldBoss: m.worldBoss ? 1 : 0,
          exp: m.exp || 0, silverMin: m.silverMin || 0, silverMax: m.silverMax || 0,
          skillPts: m.skillPts || 0 });
        delete threat[m.id]; delete guestHurtCd[m.id];
      }
      var r = origKillMonster(m);
      if (isHost && started && ws) sendWorld(true);
      return r;
    };
  }

  // fx3-110 傷害入口攔截：所有玩家傷害（普攻/技能/投射物/群傷）都經 damageMonster。
  // 客人：本地動作特效已由呼叫方即時播，呢度只送請求俾房主判定，數字等房主廣播。
  // 房主：照計，計完廣播傷害數字＋血量俾全房（自己同客人嘅招都播）。
  if (typeof damageMonster === "function") {
    var origDamageMonster = damageMonster;
    damageMonster = function (m, raw, aoe, opts) {
      opts = opts || {};
      if (roomCombat() && !isHost && !opts.remote) {
        if (!ws || ws.readyState !== 1) return; // fx3-113 重連中：唔發 atk、唔落本機傷害收益
        if (!teamMonster(m)) {
          if (Date.now() - lastTeamToastAt > 3000) {
            lastTeamToastAt = Date.now();
            toast("江湖人唔組隊打，頭目可以一齊打");
          }
          return;
        }
        if (m.dead) return;
        m.flash = 0.18; // 手感：即時閃一下，數字以房主判定為準
        atkSeq++;
        sendRoom({ t: "atk", mid: m.id, raw: Math.round(raw), aoe: aoe ? 1 : 0,
          el: opts.element || null, dot: opts.dot || null,
          slow: opts.slow || 0, knock: opts.knock || 0, stun: opts.stun || 0,
          fxColor: opts.fxColor || null, fxBig: opts.fxBig ? 1 : 0,
          basic: opts.basicHit ? 1 : 0, seq: atkSeq });
        return;
      }
      if (roomCombat() && isHost && (!ws || ws.readyState !== 1)) return; // 房主重連中唔好單機殺怪蝕客人收益
      var r = origDamageMonster(m, raw, aoe, opts);
      if (roomCombat() && isHost && r && r.dmg) {
        var byId = opts.byId || myId;
        if (!threat[m.id]) threat[m.id] = {};
        threat[m.id][byId] = (threat[m.id][byId] || 0) + r.dmg;
        sendRoom({ t: "hit", mid: m.id, dmg: r.dmg, crit: r.crit ? 1 : 0,
          el: r.elMult, hpPct: m.maxHp ? Math.max(0, Math.round(m.hp / m.maxHp * 100)) : 0,
          dead: m.dead ? 1 : 0, by: byId });
      }
      return r;
    };
  }

  // fx3-110 出招動作同步：普攻/技能成功出招先廣播特效俾朋友睇
  if (typeof tryAttackHit === "function") {
    var origTryAttackHit = tryAttackHit;
    tryAttackHit = function () {
      var cdBefore = typeof atkCd !== "undefined" ? atkCd : 0;
      origTryAttackHit();
      if (ws && started && typeof atkCd !== "undefined" && atkCd > cdBefore &&
          typeof target !== "undefined" && target) {
        var wt = currentWeaponType(char);
        sendMyFx("", wt === "fist" ? "zone" : wt === "spear" ? "beam" :
          (wt === "bow" || wt === "dart" || wt === "sword") ? "bolt" : "circle",
          (typeof MXFX_WEAPON !== "undefined" && MXFX_WEAPON[wt]) ? MXFX_WEAPON[wt].color : "#f2d16b",
          Math.atan2(target.y - player.y, target.x - player.x),
          wt === "bow" || wt === "dart" ? 150 : 110, target.x, target.y, false);
      }
    };
  }
  if (typeof castSkill === "function") {
    var origCastSkill = castSkill;
    castSkill = function (sid) {
      var mpBefore = char ? char.mp : 0;
      origCastSkill(sid);
      if (ws && started && char && char.mp < mpBefore) {
        var def = typeof skillDef === "function" ? skillDef(sid) : null;
        if (!def) return;
        var tgt = (typeof target !== "undefined" && target && !target.dead) ? target : null;
        sendMyFx(def.name,
          typeof mxFxForm === "function" ? mxFxForm(def) : "circle",
          typeof mxFxColor === "function" ? mxFxColor(def) : "#f2d16b",
          tgt ? Math.atan2(tgt.y - player.y, tgt.x - player.x) : (typeof atkAngle !== "undefined" ? atkAngle : 0),
          def.kind === "aoe" ? def.range : 130,
          tgt ? tgt.x : null, tgt ? tgt.y : null, def.kind === "aoe", sid);
      }
    };
  }

  // ---- 其他玩家渲染：掛入現有 drawables（跟 Y 排序），用現有四方向行走圖 ----
  if (typeof m7Drawables === "function") {
    var origM7Drawables = m7Drawables;
    var lastPeerFrame = 0;
    m7Drawables = function (drawables, time, saver) {
      sendTick(); // fx3-105 主迴圈節流發包
      guestWorldTick(); // fx3-101：NPC／怪物逐幀平滑插值，先更新位置再畫
      origM7Drawables(drawables, time, saver);
      var nowF = performance.now();
      var fdt = Math.min(0.05, (nowF - (lastPeerFrame || nowF)) / 1000);
      lastPeerFrame = nowF;
      if (!inOnline()) return;
      // fx3-104：快照緩衝 80ms＋速度外推，代替指數追趕（一追一停）
      // fx3-109：離屏用權威位置（tx/ty）先裁，唔插值唔繪製（舊版插值完先裁）；
      // 邊界留 360px（緩衝落後＋外推上限約 90px＋角色高），入畫面快照按時間取樣唔拉線。
      // 企定已到位嘅朋友唔再逐幀取樣。
      var pOut = { x: 0, y: 0 };
      var hasView = typeof cam !== "undefined" && typeof lastView !== "undefined" && lastView.vw;
      function placePeer(p, bufferMs) {
        if (hasView &&
            (p.tx < cam.x - 360 || p.tx > cam.x + lastView.vw + 360 ||
             p.ty < cam.y - 420 || p.ty > cam.y + lastView.vh + 300)) return;
        if (p.moving || Math.abs(p.x - p.tx) > 0.6 || Math.abs(p.y - p.ty) > 0.6) {
          sampleSnap(p, nowF, bufferMs, 190, pOut);
          p.x = pOut.x; p.y = pOut.y;
          if (!p.moving && Math.abs(p.x - p.tx) <= 0.6 && Math.abs(p.y - p.ty) <= 0.6) {
            p.x = p.tx; p.y = p.ty; // 到位貼齊，之後逐幀跳過取樣
          }
        }
        if (p.moving) p.phase += fdt * 12; // fx3-105 接近房主跑步 phase 13.5
        if (hasView &&
            (p.x < cam.x - 220 || p.x > cam.x + lastView.vw + 220 ||
             p.y < cam.y - 280 || p.y > cam.y + lastView.vh + 160)) return;
        p.drawable.baseY = p.y;
        drawables.push(p.drawable);
      }
      var roomNames = null; // fx3-109：冇開房唔再逐幀分配物件
      if (ws && started) {
        roomNames = {};
        for (var i = 0; i < peerArr.length; i++) {
          var p = peerArr[i];
          roomNames[p.name] = true;
          if (p.zone !== zone || p.away) continue; // 斷線中唔畫鬼影，等佢重連
          placePeer(p, 80); // fx3-105 模擬裁決：80ms 波動6.7/落後26px
        }
      }
      // 世界層朋友：同區先畫；已經喺房間層同場嘅朋友唔雙重顯示
      // fx3-109：緩衝 90→80ms，同房間層同一套（廣播同為 60ms）
      if (wws) {
        for (var j = 0; j < wPeerArr.length; j++) {
          var w = wPeerArr[j];
          if (!w.online || w.zone !== zone || (roomNames && roomNames[w.name])) continue;
          placePeer(w, 80);
        }
      }
      if (myBubble && myBubble.until > nowF && typeof player !== "undefined") {
        var bx = player.x, by = player.y;
        var bb = myBubble;
        drawables.push({ baseY: by + 1, draw: function () { drawBubble(bx, by - 118, bb); } });
      }
    };
  }


  // ================= fx3-127 組隊邀請 =================
  function inTeam() { return !!(ws || reconnecting); }
  // 組隊引導判定用真狀態：真入隊且至少一位隊友（受邀方計、隊長一人唔計）
  window.__mxTeamState = function () {
    return { inTeam: inTeam(), peers: peerArr.length, isHost: !!isHost };
  };
  function worldSend(obj) {
    if (wws && wws.readyState === 1) { try { wws.send(JSON.stringify(obj)); return true; } catch (e) {} }
    return false;
  }
  function createTeam() {
    if (inTeam()) { setStatus("你已經喺隊伍入面。"); return; }
    if (!wws) { toast("未連到江湖世界，連到先組到隊"); setStatus("未連到江湖世界，連到先組到隊。"); return; }
    if (!inOnline()) { toast("特殊場景唔組隊，去返城市或野外先組隊"); return; }
    outInvites = {};
    connect(makeRoomCode(), true);
    setStatus("組隊中…你係隊長，邀請朋友入隊啦。");
    renderTeamPanel();
  }
  function startTeamNow() {
    // 隊長建隊即開始：NPC 隊友收起、房間聊天開通，唔使等齊人
    started = true; syncRoomFlag();
    sendRoom({ t: "start", zone: zone, x: Math.round(player.x), y: Math.round(player.y) });
    lastWorldSent = {}; sendWorld(true); sendPos(true);
    setStatus("隊伍已建立，你係隊長。邀請朋友入隊，一齊打怪收益全員全額。");
  }
  function sendInvite(peer) {
    if (!ws || !isHost) { toast("先撳「組隊」做隊長，先邀請到朋友"); return; }
    if (!peer || !peer.online) { toast("對方唔在線"); return; }
    var cur = outInvites[peer.id];
    var now = Date.now();
    if (cur && cur.state === "pending" && cur.until > now) return;
    if (cur && cur.state === "accepted") return;
    if (cur && cur.state === "declined" && cur.cooldownUntil > now) {
      toast(peer.name + " 剛拒絕，等 " + Math.ceil((cur.cooldownUntil - now) / 1000) + " 秒先再邀請");
      return;
    }
    if (peerArr.length + 1 >= 6) { toast("隊伍已滿（上限 6 人）"); return; }
    var inviteId = "i" + (++inviteSeq) + "-" + now.toString(36);
    if (!worldSend({ t: "winvite", to: peer.id, code: roomCode, inviteId: inviteId })) {
      toast("邀請送唔出，江湖連線中斷咗"); return;
    }
    outInvites[peer.id] = { state: "pending", inviteId: inviteId,
      until: now + INVITE_MS, cooldownUntil: 0, name: peer.name };
    toast("已邀請 " + peer.name + " 入隊（30 秒內有效）");
    renderTeamPanel();
  }
  function onInvite(m) {
    if (!m.code || !/^[A-Z0-9]{6}$/.test(m.code)) return;
    // 同一隊長重邀：換最新一張，唔疊重複
    inInvites = inInvites.filter(function (v) { return v.fromId !== m.from; });
    inInvites.push({ inviteId: String(m.inviteId || ""), fromId: m.from,
      name: String(m.name || "朋友").slice(0, 16), code: m.code,
      expiresAt: Date.now() + INVITE_MS });
    if (typeof settings === "undefined" || !settings || settings.inviteSound !== false) {
      if (typeof sfx === "function") sfx("coin"); // 輕提示音，跟音效設定，唔震機
    }
    lastHud = ""; updateHud(); renderBanner(); renderTeamPanel();
  }
  function onInviteReply(m) {
    var cur = outInvites[m.from];
    if (!cur || (m.inviteId && cur.inviteId !== m.inviteId)) return;
    if (m.accept) {
      cur.state = "accepted"; cur.until = 0;
      toast((m.name || cur.name) + " 接受邀請，入隊中…");
    } else {
      cur.state = "declined"; cur.until = 0;
      cur.cooldownUntil = Date.now() + DECLINE_COOLDOWN_MS;
      toast((m.name || cur.name) + " 拒絕咗邀請");
    }
    renderTeamPanel();
  }
  function onInviteCancel(m) {
    var before = inInvites.length;
    inInvites = inInvites.filter(function (v) {
      return !(v.fromId === m.from && (!m.inviteId || v.inviteId === m.inviteId));
    });
    if (inInvites.length !== before) toast("組隊邀請已取消");
    lastHud = ""; updateHud(); renderBanner(); renderTeamPanel();
  }
  function acceptInvite(inv) {
    inInvites = inInvites.filter(function (v) { return v !== inv; });
    worldSend({ t: "winvite_reply", to: inv.fromId, inviteId: inv.inviteId, accept: true });
    lastHud = ""; updateHud(); renderBanner();
    if (inTeam()) {
      // 一人一隊：接受新邀請即退舊隊（自己係隊長就散隊）入新隊
      cancelPendingInvites();
      clearRoomSession();
      disconnect(true);
      toast("已退出原隊伍，加入 " + inv.name + " 嘅隊伍");
    }
    joinTeleport = true;
    closeTeamPop();
    connect(inv.code, false);
    setStatus("入隊中…傳送去隊長身邊。");
    renderTeamPanel();
  }
  function declineInvite(inv) {
    inInvites = inInvites.filter(function (v) { return v !== inv; });
    worldSend({ t: "winvite_reply", to: inv.fromId, inviteId: inv.inviteId, accept: false });
    lastHud = ""; updateHud(); renderBanner(); renderTeamPanel();
  }
  function cancelPendingInvites() {
    Object.keys(outInvites).forEach(function (id) {
      var cur = outInvites[id];
      if (cur.state === "pending")
        worldSend({ t: "winvite_cancel", to: id, inviteId: cur.inviteId });
    });
    outInvites = {};
  }
  function markInviteAccepted(name) {
    Object.keys(outInvites).forEach(function (id) {
      if (outInvites[id].name === name) outInvites[id].state = "accepted";
    });
  }
  function resetInviteByName(name) {
    Object.keys(outInvites).forEach(function (id) {
      if (outInvites[id].name === name) delete outInvites[id];
    });
  }
  function leaveTeam() {
    var wasHost = isHost;
    cancelPendingInvites();
    clearRoomSession();
    disconnect(true);
    toast(wasHost ? "隊伍已解散，NPC 隊友返嚟" : "已離隊，NPC 隊友返嚟");
    teamNotice(wasHost ? "隊伍已解散。" : "你已離開隊伍。");
    setStatus(wasHost ? "隊伍已解散。可以再組新隊。" : "已離隊，NPC 隊友返嚟。");
    renderTeamPanel();
  }
  function kickPeer(peer) {
    if (!isHost || !ws || !peer) return;
    sendRoom({ t: "kick", to: peer.id });
    toast("已請 " + peer.name + " 離隊");
  }
  function inviteTick() {
    var now = Date.now(), changed = false;
    Object.keys(outInvites).forEach(function (id) {
      var cur = outInvites[id];
      if (cur.state === "pending" && cur.until <= now) { delete outInvites[id]; changed = true; }
      else if (cur.state === "declined" && cur.cooldownUntil <= now) { delete outInvites[id]; changed = true; }
    });
    var before = inInvites.length;
    inInvites = inInvites.filter(function (v) { return v.expiresAt > now; });
    if (inInvites.length !== before) { changed = true; lastHud = ""; updateHud(); }
    // fx3-128 開住彈窗時倒數逐秒跳（renderTeamPanel 有 html 守門，唔多餘重繪）
    if (!changed && popOpen && (inInvites.length || Object.keys(outInvites).some(function (id) {
      return outInvites[id].state === "declined"; }))) changed = true;
    if (changed) renderTeamPanel();
    renderBanner();
  }

  // ---- UI：線上人數 HUD＋小型組隊彈窗＋邀請橫幅（fx3-127，大廳退場）----
  // fx3-129 尺寸一律用 css/ui.css 共用 class（--u/token），唔准 inline 寫死 px
  var teamStatus = "", popOpen = false;
  function setStatus(msg) {
    teamStatus = msg || "";
    var el = ui && ui.els && ui.els.mxTeamStatus;
    if (el && el.textContent !== teamStatus) el.textContent = teamStatus;
  }
  function openTeamPop() {
    buildUi(); popOpen = true;
    ui.pop.style.display = "block";
    renderTeamPanel(); renderBanner();
  }
  function closeTeamPop() {
    popOpen = false;
    if (ui && ui.pop) ui.pop.style.display = "none";
    renderBanner();
  }
  function renderBanner() {
    if (!ui || !ui.banner) return;
    var now = Date.now();
    var live = inInvites.filter(function (v) { return v.expiresAt > now; });
    if (!live.length || popOpen) { ui.banner.style.display = "none"; return; }
    var latest = live[live.length - 1];
    var remain = Math.max(0, latest.expiresAt - now);
    ui.banner.style.display = "block";
    ui.bannerText.textContent = latest.name + " 邀請你組隊" +
      (live.length > 1 ? "（仲有 " + (live.length - 1) + " 個邀請）" : "") + " · 撳開處理";
    ui.bannerBar.style.width = Math.round(remain / INVITE_MS * 100) + "%";
  }
  function inviteBtnHtml(peer) {
    var cur = outInvites[peer.id], now = Date.now();
    var label = "邀請", st = "", dis = "";
    if (cur && cur.state === "pending") { label = "已邀請"; st = " st-pending"; dis = " disabled"; }
    else if (cur && cur.state === "accepted") { label = "已入隊"; st = " st-accepted"; dis = " disabled"; }
    else if (cur && cur.state === "declined" && cur.cooldownUntil > now) {
      label = "拒絕 " + Math.ceil((cur.cooldownUntil - now) / 1000) + "s";
      st = " st-declined"; dis = " disabled";
    }
    return '<button type="button" class="mxInviteStateBtn' + st +
      '" data-act="invite" data-id="' + esc(peer.id) + '"' + dis + '>' + label + '</button>';
  }
  function renderTeamPanel() {
    if (!ui || !ui.pop) return;
    updateHud();
    if (!popOpen) return;
    var now = Date.now();
    var html = '<div class="mxPopHead"><div class="mxPopTitle">組隊</div>' +
      '<button type="button" class="mxPopClose" data-act="close" aria-label="關閉組隊彈窗">✕</button></div>';
    if (teamStatus) html += '<div id="mxTeamStatus" class="mxPopStatus">' + esc(teamStatus) + '</div>';
    else html += '<div id="mxTeamStatus" style="display:none"></div>';
    // 收到的邀請（逐個處理）
    inInvites.filter(function (v) { return v.expiresAt > now; }).forEach(function (inv) {
      html += '<div class="mxInviteCard">' +
        '<div class="mxInviteHead"><span class="who">' + esc(inv.name) + ' 邀請你組隊</span>' +
        '<span class="mxInviteSecs">' + Math.ceil((inv.expiresAt - now) / 1000) + 's</span></div>' +
        (inTeam() ? '<div class="mxPopWarn">接受會退出而家嘅隊伍，加入新隊。</div>' : '') +
        '<div class="mxPopBtnRow">' +
        '<button type="button" class="mxPopBtn primary" data-act="accept" data-inv="' + esc(inv.inviteId) + '">接受</button>' +
        '<button type="button" class="mxPopBtn" data-act="decline" data-inv="' + esc(inv.inviteId) + '">拒絕</button>' +
        '</div></div>';
    });
    var onlinePeers = wPeerArr.filter(function (q) { return q.online; })
      .sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (inTeam()) {
      var leaderName = isHost ? (char ? char.name : "你") :
        (hostPeer() ? hostPeer().name : "隊長");
      html += '<div class="mxPopMeta">隊伍 ' + (peerArr.length + 1) +
        ' 人 · 隊長 ' + esc(leaderName) + (reconnecting ? ' · 重連中…' : '') + '</div>';
      html += '<div class="mxPopList">';
      html += '<div class="mxPopRow me">' +
        '<span class="mxPopName">' + esc(char ? char.name : "你") + '（你）</span>' +
        '<span class="mxPopRole">' + (isHost ? "隊長" : "隊員") + '</span></div>';
      peerArr.forEach(function (q) {
        html += '<div class="mxPopRow">' +
          '<span class="mxPopName">' + esc(q.name) + '</span>' +
          '<span class="mxPopRole' + (q.away ? " away" : "") + '">' +
          (q.away ? "斷線中" : q.host ? "隊長" : "隊員") + '</span>' +
          (isHost && !q.host ? '<button type="button" class="mxKickBtn" data-act="kick" data-id="' +
            esc(q.id) + '">踢出</button>' : '') +
          '</div>';
      });
      html += '</div>';
      if (isHost) {
        var memberNames = {};
        peerArr.forEach(function (q) { memberNames[q.name] = true; });
        var invitable = onlinePeers.filter(function (q) { return !memberNames[q.name]; });
        html += '<div class="mxPopSecTitle">邀請在線朋友</div>';
        if (!invitable.length)
          html += '<div class="mxPopEmpty">暫時未有其他朋友在線。</div>';
        invitable.forEach(function (q) {
          html += '<div class="mxPopRow plain">' +
            '<span class="mxPopName"><span class="mxOnlineDot"></span>' +
            esc(q.name) + '</span>' + inviteBtnHtml(q) + '</div>';
        });
      }
      html += '<div class="mxPopBtnSolo"><button type="button" class="mxPopBtn danger" data-act="leave">' +
        (isHost ? "解散隊伍" : "離隊") + '</button></div>';
    } else {
      html += '<div class="mxPopBtnSolo start">' +
        '<button type="button" class="mxPopBtn primary" data-act="create">組隊</button></div>' +
        '<div class="mxPopDesc">撳「組隊」做隊長，再邀請在線朋友入隊；朋友接受即傳送到你身邊，一齊打怪收益全員全額。</div>';
      if (!worldEnabled())
        html += '<div class="mxPopEmpty">持久世界已喺設定關閉（純單機），開返先組到隊。</div>';
      else if (!wws)
        html += '<div class="mxPopEmpty">連接江湖世界中…連唔到會自動離線照玩。</div>';
      else if (!onlinePeers.length)
        html += '<div class="mxPopEmpty">暫時未有朋友在線，叫朋友入 game 就會喺度見到。</div>';
      else onlinePeers.forEach(function (q) {
        html += '<div class="mxPopRow plain">' +
          '<span class="mxPopName"><span class="mxOnlineDot"></span>' +
          esc(q.name) + '</span></div>';
      });
    }
    if (html !== ui._popHtml) { ui._popHtml = html; ui.pop.innerHTML = html; }
    ui.els.mxTeamStatus = ui.pop.querySelector("#mxTeamStatus");
  }
  function buildUi() {
    if (ui) return ui;
    if (!document.getElementById("mxTeamStyle")) {
      var st = document.createElement("style");
      st.id = "mxTeamStyle";
      st.textContent = "@keyframes mxInviteFlash{0%,100%{background:rgba(43,33,24,.85);border-color:rgba(245,197,66,.95)}" +
        "50%{background:rgba(201,162,39,.95);border-color:#ffe9a8;color:#2b2118}}" +
        "#mxOnlineBtn.mxInviteFlash{animation:mxInviteFlash .8s ease-in-out infinite}";
      document.head.appendChild(st);
    }
    var btn = document.createElement("button");
    btn.type = "button"; btn.id = "mxOnlineBtn"; btn.textContent = "連線";
    btn.setAttribute("aria-label", "線上人數，撳開組隊");
    btn.onclick = function () { if (popOpen) closeTeamPop(); else openTeamPop(); };
    (document.getElementById("mxOnlineSlot") || document.body).appendChild(btn);

    var pop = document.createElement("div");
    pop.id = "mxTeamPop";
    pop.className = "mxPopPanel";
    document.body.appendChild(pop);
    pop.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-act]") : null;
      if (!b || b.disabled) return;
      var act = b.getAttribute("data-act");
      if (act === "close") closeTeamPop();
      else if (act === "create") createTeam();
      else if (act === "leave") leaveTeam();
      else if (act === "invite") sendInvite(wPeers[b.getAttribute("data-id")]);
      else if (act === "kick") kickPeer(peers[b.getAttribute("data-id")]);
      else if (act === "accept" || act === "decline") {
        var inv = null;
        inInvites.forEach(function (v) { if (v.inviteId === b.getAttribute("data-inv")) inv = v; });
        if (inv) { if (act === "accept") acceptInvite(inv); else declineInvite(inv); }
      }
    });
    document.addEventListener("pointerdown", function (e) {
      if (!popOpen) return;
      if (pop.contains(e.target) || btn.contains(e.target) ||
          (ui && ui.banner && ui.banner.contains(e.target))) return;
      closeTeamPop();
    }, true);

    var banner = document.createElement("button");
    banner.type = "button"; banner.id = "mxInviteBanner";
    banner.setAttribute("aria-label", "組隊邀請，撳開處理");
    banner.className = "mxBannerPill";
    banner.innerHTML = '<span id="mxInviteBannerText"></span>' +
      '<span class="mxBannerBar"></span>';
    document.body.appendChild(banner);
    banner.onclick = function () { openTeamPop(); };

    buildChatComposer();
    ui = { btn: btn, pop: pop, banner: banner,
      bannerText: banner.querySelector("#mxInviteBannerText"),
      bannerBar: banner.querySelector("span:last-child"), els: {}, _popHtml: "" };
    renderQuickChat(); renderChatUi(true);
    setInterval(function () {
      var show = typeof screen !== "undefined" && screen === "game" && !!char;
      btn.style.display = show ? "" : "none";
      if (!show) { closeTeamPop(); banner.style.display = "none"; }
      worldHousekeep();
      if (show && !ws && !reconnecting) {
        var sess = loadRoomSession();
        if (sess) { reconnecting = true; reconnectDeadline = Date.now() + 85000;
          isHost = !!sess.host; connect(sess.code, !!sess.host, true); }
      }
      inviteTick();
      updateHud();
      if (popOpen) renderTeamPanel();
      renderChatUi(false);
    }, 600);
    setInterval(renderBanner, 200);
    return ui;
  }

  // fx3-119 底部中間只剩快捷訊息＋文字輸入列，常駐顯示（記錄框搬咗去左上，冇 ticker、唔摺疊）
  var chatComposer = null, lastChatUiKey = "";
  function buildChatComposer() {
    if (chatComposer) return chatComposer;
    var wrap = document.getElementById("chatWrap");
    if (!wrap) return null;
    var box = document.createElement("div");
    box.id = "mxChatComposer";
    box.innerHTML =
      '<div class="mxChatQuick" id="mxBottomQuick"></div>' +
      '<div class="mxChatEdit hidden" id="mxQuickEdit">' +
      [0, 1, 2].map(function (i) {
        return '<input type="text" maxlength="40" data-custom-quick="' + i +
          '" placeholder="自訂' + (i + 1) + '" aria-label="自訂快捷語' + (i + 1) + '">';
      }).join("") +
      '<button type="button" id="mxQuickSave">儲存</button></div>' +
      '<div class="mxChatRow">' +
      '<button type="button" class="mxChanBtn chan-world" data-chan-btn="1" aria-label="切換聊天頻道">江湖</button>' +
      '<input id="mxBottomChatIn" type="text" maxlength="120" placeholder="江湖聊天…" aria-label="聊天輸入（同區朋友睇到）">' +
      '<span class="mxChatCount" id="mxBottomChatCount">0/120</span>' +
      '<button type="button" class="mxChatSend" id="mxBottomChatSend">送出</button></div>';
    wrap.appendChild(box);
    chatComposer = box;
    var inp = box.querySelector("#mxBottomChatIn");
    function sendBottom(preset) {
      var text = (preset || inp.value).trim();
      if (!text) return;
      if (sendOnlineChat(text, toast)) {
        if (!preset) {
          inp.value = ""; box.querySelector("#mxBottomChatCount").textContent = "0/120";
        }
        if (box._setOpaque) box._setOpaque(false); // fx3-120 送出後返高透明
      }
    }
    box._sendBottom = sendBottom;
    // fx3-120 下方框架預設高透明，點擊／聚焦先正常顯示，離開／送出返高透明
    var wrapEl = document.getElementById("chatWrap");
    function setOpaque(on) { if (wrapEl) wrapEl.classList.toggle("mxOpaque", !!on); }
    box.addEventListener("pointerdown", function () { setOpaque(true); });
    inp.addEventListener("focus", function () { setOpaque(true); });
    document.addEventListener("pointerdown", function (e) {
      if (wrapEl && !wrapEl.contains(e.target)) {
        setOpaque(false);
        if (document.activeElement === inp) inp.blur();
      }
    });
    box._setOpaque = setOpaque;
    box.querySelector("#mxBottomChatSend").onclick = function () { sendBottom(); };
    box.querySelector("[data-chan-btn]").onclick = function () { toggleChatChannel(toast); };
    inp.addEventListener("input", function () {
      box.querySelector("#mxBottomChatCount").textContent = inp.value.length + "/120";
    });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") sendBottom();
      e.stopPropagation();
    });
    box.querySelector("#mxQuickSave").onclick = function () {
      Array.prototype.forEach.call(box.querySelectorAll("[data-custom-quick]"), function (el) {
        customQuick[Number(el.getAttribute("data-custom-quick"))] = el.value.trim().slice(0, 40);
      });
      try { localStorage.setItem("mx-custom-quick", JSON.stringify(customQuick)); } catch (e) {}
      box.querySelector("#mxQuickEdit").classList.add("hidden");
      renderQuickChat();
      toast("自訂快捷語已儲存");
    };
    return box;
  }
  // fx3-120 快捷列橫拖：原生 overflow-x 捲動（touchmove 已豁免聊天區）；
  // 拖過 6px 就吞咗之後嗰下 click，唔好滑完誤送短句；滑鼠拖動手動捲
  function attachQuickDrag(el) {
    if (!el || el._mxDrag) return;
    el._mxDrag = true;
    var startX = 0, startScroll = 0, dragging = false, suppressUntil = 0;
    el.addEventListener("pointerdown", function (e) {
      startX = e.clientX; startScroll = el.scrollLeft; dragging = true;
    });
    el.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 6) suppressUntil = Date.now() + 350;
      if (e.pointerType === "mouse" && Math.abs(dx) > 2) el.scrollLeft = startScroll - dx;
    });
    ["pointerup", "pointercancel"].forEach(function (t) {
      el.addEventListener(t, function () { dragging = false; });
    });
    el.addEventListener("click", function (e) {
      if (Date.now() < suppressUntil) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
  function renderQuickChat() {
    // 固定 6 句＋自訂 3 句（有字先出掣），一撳即送當前頻道
    var bottom = chatComposer && chatComposer.querySelector("#mxBottomQuick");
    function html(dark) {
      var btnStyle = dark
        ? ' class="mxQuickDark"'
        : "";
      var out = FIXED_QUICK.map(function (q) {
        return '<button type="button" data-quick="' + esc(q) + '"' + btnStyle + '>' + esc(q) + '</button>';
      }).join("");
      customQuick.forEach(function (q) {
        if (q) out += '<button type="button" class="mxCustomQuick" data-quick="' + esc(q) + '"' + btnStyle + '>' + esc(q) + '</button>';
      });
      if (!dark) out += '<button type="button" id="mxQuickEditBtn">自訂</button>';
      return out;
    }
    if (bottom) {
      attachQuickDrag(bottom);
      bottom.innerHTML = html(false);
      Array.prototype.forEach.call(bottom.querySelectorAll("[data-quick]"), function (b) {
        b.onclick = function () { chatComposer._sendBottom(b.getAttribute("data-quick")); };
      });
      var eb = bottom.querySelector("#mxQuickEditBtn");
      if (eb) eb.onclick = function () {
        var ed = chatComposer.querySelector("#mxQuickEdit");
        Array.prototype.forEach.call(ed.querySelectorAll("[data-custom-quick]"), function (el) {
          el.value = customQuick[Number(el.getAttribute("data-custom-quick"))] || "";
        });
        ed.classList.toggle("hidden");
      };
    }
  }
  function renderChatUi(force) {
    // 離隊後房間頻道自動退回江湖；未組隊頻道掣講明房間停用
    if (chatChannel === "room" && !ws && !reconnecting) {
      chatChannel = "world";
      try { localStorage.setItem("mx-chat-channel", chatChannel); } catch (e) {}
      force = true;
    }
    var key = chatChannel + "|" + (ws ? 1 : 0) + "|" + (wws ? 1 : 0);
    if (!force && key === lastChatUiKey) return;
    lastChatUiKey = key;
    if (chatComposer) chatComposer.classList.remove("hidden"); // fx3-119 輸入列常駐，唔跟摺疊
    var inRoom = !!(ws && ws.readyState === 1);
    var label = chatChannel === "room" ? "房間" : "江湖";
    var ph = chatChannel === "room" ? "房間聊天…" : "江湖聊天…";
    Array.prototype.forEach.call(document.querySelectorAll("[data-chan-btn]"), function (b) {
      b.textContent = label;
      b.className = "mxChanBtn " + (chatChannel === "room" ? "chan-room" : "chan-world") +
        (!inRoom && chatChannel === "world" ? " chan-off" : "");
      b.title = inRoom ? "撳切換江湖／房間頻道" : "未組隊，房間頻道停用；而家係江湖頻道";
      b.setAttribute("aria-label", "聊天頻道：" + label + (inRoom ? "，撳切換" : "，未組隊房間頻道停用"));
    });
    ["mxBottomChatIn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.placeholder !== ph) el.placeholder = ph;
    });
  }
  var lastHud = "", hudPrevCounts = null, hudExpandedUntil = 0;
  function anchorOnlineBtn(oldRect) {
    if (!ui || !ui.btn || !oldRect || !oldRect.width) return;
    var btn = ui.btn, vw = window.innerWidth;
    if (!(vw > 0)) return;
    var newRect = btn.getBoundingClientRect();
    if (!newRect.width || Math.abs(newRect.width - oldRect.width) < 0.5) return;
    var rightHalf = (oldRect.left + oldRect.width / 2) > vw / 2;
    if (btn.dataset.mxCustom) {
      // 自定義版面用 left% 固定左邊緣：右半邊改錨右邊緣，左半邊錨左邊緣
      var left = rightHalf ? oldRect.right - newRect.width : oldRect.left;
      left = Math.min(Math.max(left, 2), Math.max(2, vw - newRect.width - 2));
      btn.style.setProperty("left", (left / vw * 100) + "%", "important");
    } else {
      // 預設位 slot 已 flex-end 向左生；只鉗出界（窄屏展開太闊）
      var over = newRect.right - (vw - 2);
      btn.style.transform = over > 0 ? "translateX(" + (-over) + "px)" : "";
      var r2 = btn.getBoundingClientRect();
      if (r2.left < 2) btn.style.transform = "translateX(" + (2 - r2.left) + "px)";
    }
  }
  function updateHud() {
    if (!ui) return;
    var wCount = 0, sameCount = 0;
    if (wws) {
      wCount = 1; sameCount = 1;
      for (var i = 0; i < wPeerArr.length; i++) {
        if (!wPeerArr[i].online) continue;
        wCount++;
        if (typeof zone !== "undefined" && wPeerArr[i].zone === zone) sameCount++;
      }
    }
    var inviteN = inInvites.filter(function (v) { return v.expiresAt > Date.now(); }).length;
    var countsKey = (reconnecting ? "reconnecting"
      : ws ? "team" + (peerArr.length + 1)
      : (wws ? "world" + sameCount + "/" + wCount : "off")) + "|inv" + inviteN;
    if (hudPrevCounts !== null && countsKey !== hudPrevCounts) {
      hudExpandedUntil = Date.now() + 4000;
    }
    hudPrevCounts = countsKey;
    var hudExpanded = Date.now() < hudExpandedUntil;
    var hudKey = countsKey + (hudExpanded ? "|open" : "|fold");
    if (hudKey === lastHud) return;
    lastHud = hudKey;
    var dot = '<span class="mxOnlineDot"></span>';
    // fx3-129 展開方向識別擺位：掣喺右半邊就右邊緣固定向左生，
    // 喺左半邊就左邊緣固定向右生；自定義版面（inline left）同預設位都唔出畫面
    var oldRect = ui.btn.getBoundingClientRect();
    ui.btn.innerHTML = reconnecting ? "重連中…"
      : ws ? dot + (hudExpanded ? "隊伍·" + (peerArr.length + 1) + "人" : (peerArr.length + 1) + "人")
      : wws ? dot + (hudExpanded
          ? "江湖在線" + wCount + "人·同區" + sameCount + "人"
          : sameCount + "/" + wCount)
      : "連線";
    ui.btn.classList.toggle("mxInviteFlash", inviteN > 0);
    ui.btn.title = inviteN ? "有組隊邀請，撳開處理"
      : ws ? "隊伍人數，撳開組隊" : wws ? "江湖 同區/在線，撳開組隊" : "連線";
    ui.btn.setAttribute("aria-label", inviteN ? "有 " + inviteN + " 個組隊邀請，撳開處理"
      : reconnecting ? "重連中"
      : ws ? "隊伍 " + (peerArr.length + 1) + " 人，撳開組隊"
      : wws ? "江湖同區 " + sameCount + " 人、在線 " + wCount + " 人，撳開組隊"
      : "連線");
    ui.btn.style.borderColor = inviteN ? "rgba(245,197,66,.95)"
      : reconnecting ? "rgba(245,197,66,.95)" : (ws || wws) ? "rgba(74,222,128,.9)" : "rgba(122,100,64,.8)";
    anchorOnlineBtn(oldRect);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildUi);
  } else {
    buildUi();
  }
})();
