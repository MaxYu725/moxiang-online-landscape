// ===== 連線（fx3-95 試點，fx3-99 全屏大廳＋房主世界同步，fx3-100 修客人見唔到房主，fx3-101 大廳重排＋客人平滑＋死亡同步，fx3-104 快照預測，fx3-106 持久世界層，fx3-109 世界層流暢度，fx3-110 組隊打怪房主判定）=====
// 規劃：online-pilot-plan-v1.md v1.1。世界層管相遇同狀態（入 game 預設連接、設定可關、
// 同區見到朋友＋聊天泡、朋友狀態跨區、唔同步 NPC／怪物）；房間層管組隊判定，兩層並存。
// 流程：撳「連線」開全屏大廳 → 開房／入碼 → 客人準備 → 房主撳「開始」
//       → 全員傳送到房主所在區同位置附近 → 房主廣播 NPC／怪物走位，客人跟房主世界。
// 試點範圍：蘭州城（city）＋蘭州郊（wild）；連線期間唔可以去其他區（跟房主切區）。
// fx3-110 組隊打怪（試點第二步）：蘭州郊普通怪房主判定——客人出招本地即播動作/特效，
// 傷害請求俾房主計（血量/死亡/掉落），房主廣播傷害數字＋擊殺收益事件（唯一編號），
// 各人即時入自己存檔（全員同等經驗/銀基準、掉落各自獨立擲），防重複入帳。
// NPC 隊友入房收起（真人佔隊位、三人陣朋友企陣位），怪物埋身客人由房主判定打邊個，
// 客人血量/死亡跟單機規則自己扣。Boss/江湖人唔組隊打，PK 唔做。
// fx3-112 試點第三步：斷線（切後台／網絡斷／重開 game）90 秒內自動重連返同一間房，
// 唔使重新入碼；房主斷線房間保留等佢返，客人有提示唔卡住，90 秒唔返先散房退世界層。
// 客人斷線期間擊殺收益後端入隊列，重連補發（eid 防重複）。撳「離房」先即刻走／散。
// 仇恨追擊：怪物跟仇恨追客人（MX_CHASE 覆寫 03 目標座標），遠程怪客人見投射物視覺。
var MX_ONLINE_GUEST_SYNC = false; // fx3-105：客人跟房主世界時俾 frame 知，跳過本地 AI
var MX_ONLINE_ROOM_STARTED = false; // fx3-110：房間開始咗（NPC 隊友收起＋陣法真人企位）
var MX_ONLINE_PEERS = null; // fx3-110：俾 formationStatus 查朋友位置（07 內賦值）
var MX_ONLINE_SERVER = "wss://moran-online-signal.max-yu-jp.workers.dev";

(function () {
  "use strict";
  var PILOT_ZONES = { city: true, wild: true };
  var WT_NAME = { blade: "刀", sword: "劍", spear: "槍", fist: "拳", bow: "弓", dart: "暗器" };
  // 大廳背景四款色調（客棧大堂）：開房時房主隨機揀一款廣播全房，同一房同一款
  var LOBBY_BGS = ["base", "amber", "dawn", "night"].map(function (n) {
    return "assets/lobby-bg-" + n + ".webp?v=2026.12.17-a3";
  });
  var lobbyBg = 0;
  function applyLobbyBg(i) {
    lobbyBg = Math.max(0, Math.min(3, i | 0));
    if (!ui) return;
    // 圖＋半透明深色罩，保證淺色文字可讀（四款都係暗調，平均亮度 24–46）
    ui.lobby.style.background =
      "linear-gradient(rgba(20,14,8,.55),rgba(20,14,8,.68)),url('" + LOBBY_BGS[lobbyBg] + "') center/cover no-repeat #241c13";
  }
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
  // fx3-110 組隊打怪狀態
  var atkSeq = 0; // 客人攻擊請求序號（房主防重複判定）
  var guestAtkSeen = {}; // 房主：guestId -> 最後處理 seq
  var guestAtkAt = {}; // 房主：guestId:mid -> 上次請求時間（按目標限頻，群攻掃多隻唔互擋）
  var killCounter = 0, hostNonce = ""; // 收益事件唯一編號材料
  var threat = {}; // 房主：monsterId -> {playerId: 累計傷害}（怪物打邊個客人）
  var guestHurtCd = {}; // 房主：monsterId -> 下次可打客人時間
  var reviveGrace = false, wasDead = false; // 客人死亡復活傳送放行一次
  var lastPilotToastAt = 0;
  // fx3-112 斷線重連狀態：reconnecting 期間保留房間狀態（NPC 隊友照收起、
  // 客人本地怪物 AI 照凍結），90 秒唔到先真正退回世界層
  var reconnecting = false, reconnectDeadline = 0, reconnectTimer = 0, reconnectDelay = 1500;
  var hostAway = false, intentionalClose = false;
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
  function inPilot() { return typeof zone !== "undefined" && PILOT_ZONES[zone]; }
  function toast(msg) { if (typeof showToast === "function") showToast(msg, 3400); }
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
    };
  }
  function myHello() {
    var l = myLook();
    var myAtk = 0;
    try { myAtk = Math.round(derived(char).atk); } catch (e) {}
    return { t: "hello", name: l.name, level: l.level, atk: myAtk, wt: l.wt, robe: l.robe, hair: l.hair, bg: lobbyBg,
      zone: inPilot() ? zone : "city",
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
      atk: p.atk || 0, dead: !!p.dead, away: !!p.away,
    };
    // fx3-103：渲染用 look/style/名牌字串入房時整定，逐幀唔再重建物件
    q.look = { wt: q.wt, robe: q.robe, hair: q.hair };
    q.style = { robe: q.robe, sash: "#e8e0c8", skin: "#f6cf9f", hair: q.hair };
    // fx3-108 私隱：世界層名牌只出名，唔出等級；入咗同一間房先顯示 Lv.
    q.tag = world ? q.name : q.name + " Lv." + q.level + (q.host ? " · 房主" : "");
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
  // 世界層聊天泡：同區朋友講嘢，頭頂出泡 4 秒
  function drawBubble(x, y, bubble) {
    if (typeof ctx === "undefined") return;
    var text = bubble.text;
    ctx.save();
    ctx.font = "700 15px sans-serif";
    // fx3-109：泡闊度計一次存喺泡物件（舊版 4 秒泡每幀 measureText，90fps 即 360 次）
    var w = bubble.w || (bubble.w = Math.min(260, ctx.measureText(text).width + 22)), h = 28;
    ctx.fillStyle = "rgba(255,250,238,.94)";
    ctx.strokeStyle = "rgba(122,100,64,.8)"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - w / 2, y - h, w, h, 9);
    else ctx.rect(x - w / 2, y - h, w, h);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a2c1c"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, x, y - h / 2 + 1, w - 14);
    ctx.restore();
  }
  function hostPeer() {
    for (var i = 0; i < peerArr.length; i++) if (peerArr[i].host) return peerArr[i];
    return null;
  }
  var lastSendXY = null; // fx3-104：計自己速度俾對方外推預測
  function sendPos(force) {
    if (!ws || ws.readyState !== 1 || !inPilot()) return;
    var nowMs = performance.now(), vx = 0, vy = 0;
    if (lastSendXY && player.moving && nowMs > lastSendXY.at + 30) {
      var sdt = (nowMs - lastSendXY.at) / 1000;
      vx = Math.round((player.x - lastSendXY.x) / sdt);
      vy = Math.round((player.y - lastSendXY.y) / sdt);
      var ssp = Math.hypot(vx, vy);
      if (ssp > 460) { vx = Math.round(vx / ssp * 460); vy = Math.round(vy / ssp * 460); }
    }
    lastSendXY = { x: player.x, y: player.y, at: nowMs };
    var payload = JSON.stringify({ t: "pos", zone: zone, x: Math.round(player.x), y: Math.round(player.y),
      vx: vx, vy: vy, dead: (typeof dead !== "undefined" && dead) ? 1 : 0,
      facing: FACE_CODE[player.facing] || 0, moving: !!player.moving });
    if (!force && payload === lastSent && !player.moving) return;
    lastSent = payload;
    try { ws.send(payload); } catch (e) {}
  }

  // ---- 傳送去房主身邊（開始／遲入房／跟切區共用）----
  function goToHost(z, hx, hy, why) {
    if (!PILOT_ZONES[z] || typeof travelTo !== "function") return;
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
    if (!base) { setStatus("未設定伺服器地址。"); return; }
    if (!char) { setStatus("要先有角色先入到房。"); return; }
    if (create && !resume && !inPilot()) { setStatus("試點只限蘭州城／蘭州郊開房，先去到嗰兩區。"); return; }
    backupSave();
    if (!resume) disconnect(true); // 重連唔清房間狀態（started／peers 保留等 welcome 對齊）
    roomCode = code; if (!resume) { isHost = !!create; started = false; myReady = false; }
    syncTries = 0; syncRoomFlag();
    if (!resume) {
      atkSeq = 0; killCounter = 0;
      hostNonce = Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
    }
    if (create) applyLobbyBg(Math.floor(Math.random() * LOBBY_BGS.length));
    setStatus(resume ? "斷線重連中…唔使重新入碼" : create ? "開房中…" : "入房中…");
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
        if (!isHost && m.bg != null) applyLobbyBg(m.bg);
        // fx3-100：客人 peer 列表空＝漏咗房主資料，要求伺服器重同步（最多 5 次）
        if (!isHost && !peerArr.length && syncTries < 5) {
          syncTries++;
          setTimeout(function () {
            if (ws && ws.readyState === 1 && !isHost && !peerArr.length) {
              try { ws.send(JSON.stringify({ t: "sync" })); } catch (e) {}
            }
          }, 1200);
        }
        if (wasReconnecting) toast("重連成功，返到房 " + roomCode + "，收益冇蝕冇重複");
        if (isHost) {
          setStatus(started ? "已重連返房，繼續跟朋友同場。" : "已開房。俾邀請碼朋友入房準備，你再撳「開始」入地圖。");
          if (wasReconnecting && started) { sendPos(true); sendWorld(true); }
        } else if (started && (!wasStarted || wasReconnecting)) {
          setStatus(hostAway ? "已入房，房主斷線中，房間保留等佢返（90 秒）。" : "已入房，遊戲進行中——傳送去房主身邊。");
          var hp = hostPeer();
          if (hp && !hp.away && (zone !== hp.zone ||
              Math.hypot(player.x - hp.tx, player.y - hp.ty) > 900))
            goToHost(hp.zone, hp.tx, hp.ty, "已傳送到房主身邊");
          hideLobby(true);
        } else {
          setStatus("已入房。撳「準備」，等房主撳「開始」全員一齊入地圖。");
        }
        pushLobbyChat("系統", "入咗房 " + roomCode);
        startSending();
        renderLobby();
      } else if (m.t === "peer_join") {
        addPeer(m.peer); pushLobbyChat("系統", m.peer.name + " 入咗房");
        toast(m.peer.name + " 入咗房");
        // 新人入嚟即刻補發自己位置，企定唔郁對方都知你喺邊（fx3-98 客人見唔到房主修復）
        sendPos(true);
        if (isHost && started) sendWorld(true);
        renderLobby();
      } else if (m.t === "peer_leave") {
        var p = peers[m.id]; delete peers[m.id]; rebuildPeerArr();
        if (p) { pushLobbyChat("系統", p.name + " 離開咗房"); toast(p.name + " 離開咗房"); }
        renderLobby();
      } else if (m.t === "peer_away") {
        var ap = peers[m.id];
        if (ap) { ap.away = true; ap.moving = false; }
        if (m.host) {
          hostAway = true;
          toast("房主斷線，房間保留 90 秒等佢自動重連，唔好走開");
          pushLobbyChat("系統", "房主斷線，房間保留 90 秒等佢返；期間怪物唔會郁，收益照入帳。");
        } else {
          toast((m.name || "朋友") + " 斷線，等佢自動重連（90 秒）");
          pushLobbyChat("系統", (m.name || "朋友") + " 斷線，名額保留 90 秒等佢返。");
        }
        renderLobby();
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
        if (m.peer.host) { hostAway = false; toast("房主重連返嚟啦，繼續打"); }
        else toast(m.peer.name + " 重連返嚟啦");
        pushLobbyChat("系統", m.peer.name + " 重連返房。");
        sendPos(true);
        if (isHost && started) sendWorld(true);
        renderLobby();
      } else if (m.t === "pos") {
        var q = peers[m.id];
        if (q) { q.zone = m.zone; q.tx = m.x; q.ty = m.y; q.facing = faceName(m.facing); q.moving = !!m.moving;
          var qDead = !!m.dead;
          if (qDead !== !!q.dead) {
            q.dead = qDead;
            pushLobbyChat("系統", q.name + (qDead ? " 倒下咗，等佢復活返嚟" : " 復活返嚟啦"));
            if (qDead) toast(q.name + " 倒下咗");
          }
          pushSnap(q, m.x, m.y, m.moving ? m.vx : 0, m.moving ? m.vy : 0, 60); }
      } else if (m.t === "ready") {
        var r = peers[m.id];
        if (r) { r.ready = !!m.ready; renderLobby(); }
      } else if (m.t === "start") {
        // 客人收到房主開始：傳送到房主區同位置附近，全員同步入地圖
        started = true; syncRoomFlag();
        if (m.bg != null) applyLobbyBg(m.bg);
        toast("組隊打怪：蘭州郊普通怪一齊打，收益即時入自己存檔；NPC 隊友收起，自己飲藥");
        goToHost(m.zone, m.x, m.y, "開始！已傳送到房主身邊");
        hideLobby(true);
        pushLobbyChat("系統", "房主開始咗，跟住房主行就得（NPC／怪物跟房主世界）。");
      } else if (m.t === "world") {
        applyWorld(m);
      } else if (m.t === "chat") {
        pushLobbyChat(m.name, m.text);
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
      } else if (m.t === "room_closed") {
        var timeout = m.reason === "host_timeout";
        pushLobbyChat("系統", timeout ? "房主斷線超過 90 秒，房間已解散。" : "房主離開，房間已解散。");
        // fx3-106/112 散房結算：退回世界層留喺當前地圖，收益已即時入帳唔蝕唔重複，
        // NPC 隊友自動返嚟（MX_ONLINE_ROOM_STARTED 歸零），狀態無殘留
        toast(timeout ? "房主冇返到，已散房退回江湖世界，收益照入帳"
          : wws ? "房主離開已散房，退回江湖世界照玩" : "房主離開，房間已解散");
        clearRoomSession();
        disconnect(true, true); setStatus("房間已解散。可以再開新房。"); renderLobby();
      } else if (m.t === "error") {
        var wasCreate = isHost && !reconnecting;
        if (m.code === "code_taken" && wasCreate) { disconnect(true, true); connect(makeRoomCode(), true); return; }
        // 重連唔到（房已散／寬限過）：唔再無限重試，退回世界層講清楚
        clearRoomSession();
        disconnect(true, true);
        toast(m.msg || "入房失敗");
        setStatus(m.msg || "入房失敗");
        renderLobby();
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
          toast("斷線，自動重連返房中…唔使重新入碼");
          pushLobbyChat("系統", "斷線，自動重連中（90 秒內返到就繼續，收益唔蝕）。");
        }
        syncRoomFlag(); renderLobby();
        scheduleReconnect();
      } else {
        peers = {}; peerArr = []; started = false; syncRoomFlag(); renderLobby();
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
      setStatus("重連唔到，房間已解散。可以再開新房。");
      renderLobby();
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
    if (!silent) { clearRoomSession(); setStatus("已離房，返單機。"); renderLobby(); }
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
    renderFriends();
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
        updateHud(); renderFriends(); renderLobby();
      } else if (m.t === "wpeer_join") {
        wAddPeer(m.peer, true); updateHud();
      } else if (m.t === "wpeer_leave") {
        var p = wPeers[m.id];
        if (p) { p.online = false; p.moving = false; }
        updateHud(); renderFriends();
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
          if (changed) renderFriends();
        }
      } else if (m.t === "wchat") {
        var c = wPeers[m.id];
        if (c) c.bubble = { text: m.text, until: performance.now() + 4000 };
        pushLobbyChat(m.name + "（江湖）", m.text);
      }
    };
    sock.onclose = function () {
      if (wws === sock) {
        wws = null; wMyId = null;
        wPeerArr.forEach(function (p) { p.online = false; p.moving = false; });
        updateHud(); renderFriends();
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
  function disconnectWorld() {
    if (wws) { var s = wws; wws = null; try { s.close(); } catch (e) {} }
    wMyId = null;
    wPeerArr.forEach(function (p) { p.online = false; p.moving = false; });
    updateHud(); renderFriends();
  }
  function sendWorldPos(force) {
    if (!wws || wws.readyState !== 1 || !char) return;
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
    if (!isHost || !started || !ws || ws.readyState !== 1 || !inPilot()) return;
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
    if (m.zone && PILOT_ZONES[m.zone] && m.zone !== zone) {
      npcTargets = {}; monTargets = {}; npcEntries = []; monEntries = [];
      goToHost(m.zone, m.hx, m.hy, "跟房主去" + (m.zone === "wild" ? "蘭州郊" : "蘭州城"));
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

  // ---- 連線期間切區守衛：試點只限城／郊，客人跟房主切，唔自己走 ----
  if (typeof travelTo === "function") {
    var origTravelTo = travelTo;
    travelTo = function (z, x, y, msg) {
      if (ws && started && !allowTravel && !(typeof dead !== "undefined" && dead) && !reviveGrace) {
        if (!PILOT_ZONES[z]) { toast("連線試點只限蘭州城／蘭州郊，離房先去其他區"); return false; }
        if (!isHost && z !== zone) { toast("跟房主切區，房主去邊你去邊"); return false; }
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
  function roomCombat() { return !!((ws || reconnecting) && started && zone === "wild"); }
  function pilotMonster(m) { return m && !m.boss && !m.hero && m.type !== "jianghu"; }
  function monById(id) {
    if (typeof monsters === "undefined" || !monsters) return null;
    for (var i = 0; i < monsters.length; i++) if (monsters[i].id === id) return monsters[i];
    return null;
  }
  function sendRoom(obj) {
    if (ws && ws.readyState === 1) { try { ws.send(JSON.stringify(obj)); } catch (e) {} }
  }

  // 房主判定客人攻擊請求：驗證目標存在/普通怪/距離/頻率/序號/傷害上限（朋友圈信任制基本防呆）
  function hostJudgeAttack(m) {
    if (!isHost || !started || zone !== "wild") return;
    var guest = peers[m.from];
    if (!guest || guest.zone !== "wild" || guest.dead) return;
    var seq = m.seq | 0;
    if (seq <= (guestAtkSeen[m.from] || 0)) return; // 重複請求唔重複判定
    var now = Date.now();
    var rk = m.from + ":" + m.mid; // fx3-111：按玩家＋目標怪限頻，群攻同一幀掃多隻全部判定
    if (now - (guestAtkAt[rk] || 0) < 50) return; // 多段技最密 70ms，50ms 下限防單隻刷傷
    var mon = monById(m.mid);
    if (!mon || mon.dead || !pilotMonster(mon)) return;
    var dist = Math.hypot(mon.x - guest.tx, mon.y - guest.ty);
    if (dist > 560) return; // 最遠技能/弓 340＋走位誤差，太遠當落空
    guestAtkSeen[m.from] = seq; guestAtkAt[rk] = now;
    var cap = Math.max(50, (guest.atk || 0) * 5); // 真技總倍率封頂約 4.5 倍內
    var raw = Math.max(1, Math.min(cap, +m.raw || 1));
    damageMonster(mon, raw, !!m.aoe, {
      element: m.el || null, dot: m.dot || null, slow: +m.slow || 0,
      knock: +m.knock || 0, fxColor: m.fxColor || null, fxBig: !!m.fxBig,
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
    char.killQi = Math.min(999, (char.killQi || 0) + (m.big ? 3 : 1));
    var skillGain = 0;
    if (Math.abs(lv - char.level) <= 9) {
      char.spFrac = (Number(char.spFrac) || 0) + (m.skillPts || (m.big ? 3 : 1)) * 0.08;
      skillGain = Math.floor(char.spFrac);
      char.spFrac -= skillGain;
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
    if (typeof mxFxReleaseAt === "function") {
      mxFxReleaseAt(p.x, p.y - 34, m.form || "circle", m.color || "#f2d16b",
        +m.angle || 0, +m.range || 110,
        m.tx != null ? m.tx : null, m.ty != null ? m.ty - 36 : null, !!m.full, false);
    }
    if (m.name && typeof addFloater === "function")
      addFloater(p.x, p.y - 112, m.name, "#9fd8ff", 18);
    if (typeof sfx === "function") sfx("swing");
  }
  function sendMyFx(name, form, color, angle, range, tx, ty, full) {
    if (!ws || !started) return;
    sendRoom({ t: "fx", name: name || "", form: form, color: color,
      angle: Math.round(angle * 100) / 100, range: Math.round(range),
      tx: tx != null ? Math.round(tx) : null, ty: ty != null ? Math.round(ty) : null,
      full: full ? 1 : 0, facing: FACE_CODE[player.facing] || 0 });
  }

  // 房主 tick：仇恨追擊（fx3-112）——怪物追擊目標跟仇恨轉移，客人拉怪怪物追客人，
  // 唔再永遠追房主。MX_CHASE 覆寫 03 updateMonsters 嘅目標座標（單機冇呢個表，零影響）；
  // 埋身／遠程射程內由呢度判定打客人（遠程帶投射物視覺），03 嗰邊唔再打房主。
  function hostGuestCombatTick() {
    if (typeof MX_CHASE !== "undefined") MX_CHASE = {};
    if (!ws || !isHost || !started || zone !== "wild" ||
        typeof monsters === "undefined" || !monsters) return; // 斷線中唔追鬼影
    var guests = peerArr.filter(function (p) { return p.zone === "wild" && !p.dead && !p.away; });
    var now = Date.now();
    monsters.forEach(function (mon) {
      if (mon.dead || !pilotMonster(mon)) return;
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
              !(typeof isSafeHere === "function" && isSafeHere("wild", g.tx, g.ty))) {
            if (!chase || d < Math.hypot(mon.x - chase.tx, mon.y - chase.ty)) chase = g;
          }
        });
      }
      // 客人拉到脫戰距離外／入安全區：清仇恨俾怪物脫戰歸位，唔無限追（跟單機規則）
      if (chase && !(mon.mx32CommitT > 0) &&
          (Math.hypot(mon.x - chase.tx, mon.y - chase.ty) >
            (typeof mx32DropRange === "function" ? mx32DropRange(mon) : 900) ||
           (typeof isSafeHere === "function" && isSafeHere("wild", chase.tx, chase.ty)))) {
        if (threat[mon.id]) delete threat[mon.id][chase.id];
        chase = null;
      }
      if (chase) {
        mon.aggro = true;
        if (typeof MX_CHASE !== "undefined")
          MX_CHASE[mon.id] = { x: chase.tx, y: chase.ty, id: chase.id };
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
        big: mon.big ? 1 : 0, ranged: ranged ? 1 : 0,
        color: mon.trait === "poison" ? "#7ac74f" : mon.trait === "fire" ? "#ff7a3a" :
          mon.trait === "ice" ? "#7ac7f2" : "#e5484d" });
    });
  }

  // ---- 房主殺怪即刻廣播死亡（唔等下一個 200ms world tick）----
  if (typeof killMonster === "function") {
    var origKillMonster = killMonster;
    killMonster = function (m) {
      // fx3-110：房主擊殺普通怪先廣播收益事件（唯一編號），客人即時入帳；
      // 房主自己收益照單機 killMonster 入帳。Boss/江湖人唔組隊，唔派收益。
      if (isHost && started && ws && zone === "wild" && pilotMonster(m)) {
        killCounter++;
        sendRoom({ t: "kill", eid: roomCode + "-" + hostNonce + "-" + killCounter,
          mid: m.id, name: m.name, type: m.type, lv: m.lv, big: m.big ? 1 : 0,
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
        if (!pilotMonster(m)) {
          if (Date.now() - lastPilotToastAt > 3000) {
            lastPilotToastAt = Date.now();
            toast("組隊試點只打蘭州郊普通怪，頭目/江湖人唔組隊打");
          }
          return;
        }
        if (m.dead) return;
        m.flash = 0.18; // 手感：即時閃一下，數字以房主判定為準
        atkSeq++;
        sendRoom({ t: "atk", mid: m.id, raw: Math.round(raw), aoe: aoe ? 1 : 0,
          el: opts.element || null, dot: opts.dot || null,
          slow: opts.slow || 0, knock: opts.knock || 0, stun: opts.stun || 0,
          fxColor: opts.fxColor || null, fxBig: opts.fxBig ? 1 : 0, seq: atkSeq });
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
          tgt ? tgt.x : null, tgt ? tgt.y : null, def.kind === "aoe");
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
      if (!inPilot()) return;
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

  // ---- UI：連線掣＋全屏大廳（似創角畫面：左玩家企位、右聊天＋操作）----
  var BTN = "padding:12px 10px;border-radius:999px;font-weight:900;font-size:15px;touch-action:manipulation;cursor:pointer";
  function buildUi() {
    if (ui) return ui;
    var btn = document.createElement("button");
    btn.type = "button"; btn.id = "mxOnlineBtn"; btn.textContent = "連線";
    btn.setAttribute("aria-label", "開啟連線大廳");
    // fx3-108：線上人數掣入 #topRight 下方 slot（菜單/社交/小地圖成行之下），唔再 fixed 浮住
    btn.style.cssText = "padding:7px 13px;border-radius:999px;border:1.5px solid rgba(122,100,64,.8);" +
      "background:rgba(43,33,24,.85);color:#f0d9a8;font-weight:900;font-size:13px;touch-action:manipulation;cursor:pointer";
    var lobbyBgPreloaded = false;
    btn.onclick = function () {
      if (lobby.style.display === "none") {
        lobby.style.display = "flex";
        if (!lobbyBgPreloaded) {
          lobbyBgPreloaded = true;
          LOBBY_BGS.forEach(function (u) { var im = new Image(); im.src = u; });
        }
        renderLobby();
      }
      else hideLobby(false);
    };
    (document.getElementById("mxOnlineSlot") || document.body).appendChild(btn);

    var lobby = document.createElement("div");
    lobby.id = "mxOnlineLobby";
    lobby.style.cssText = "position:fixed;inset:0;z-index:60;display:none;flex-direction:column;" +
      "background:radial-gradient(120% 90% at 50% 0%,#3a2f22 0%,#241c13 55%,#171208 100%);" +
      "color:#f3e5c3;font-size:14px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px calc(env(safe-area-inset-bottom,0px) + 12px);box-sizing:border-box";
    // fx3-100 重新排位：配合客棧背景構圖——房間碼上方中央、玩家卡中央空地一排、
    // 聊天＋主掣下方、離房／✕ 收角落。唔壓縮高度、唔單掣佔全行。
    lobby.innerHTML =
      // 頂欄：左標題細字、中央房間碼大字、右 ✕ 角落
      '<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:start;gap:8px">' +
      '<div style="font-weight:900;font-size:15px;letter-spacing:2px;opacity:.92;padding-top:6px">連線大廳' +
      '<div style="font-size:11px;font-weight:400;opacity:.75;letter-spacing:0;white-space:nowrap">蘭州城／蘭州郊同場 · 跟房主世界</div></div>' +
      '<div style="text-align:center">' +
      '<div id="mxLobbyCode" style="font-weight:900;font-size:30px;color:#ffd98a;letter-spacing:5px;text-shadow:0 2px 8px rgba(0,0,0,.8);min-height:38px"></div>' +
      '<div id="mxLobbyStatus" style="font-weight:700;font-size:13px;line-height:1.35;color:#ffe9bb;text-shadow:0 1px 5px rgba(0,0,0,.85);max-width:66vw"></div></div>' +
      '<div style="text-align:right"><button id="mxLobbyClose" type="button" aria-label="關閉大廳" ' +
      'style="width:36px;height:36px;border-radius:50%;border:1px solid rgba(240,217,168,.55);background:rgba(20,14,8,.45);color:#f0d9a8;font-weight:900;font-size:15px;touch-action:manipulation">✕</button></div></div>' +
      // 中央空地：左邊欄江湖朋友、中央玩家企位卡一排企開（fx3-107：朋友唔再佔一整行，
      // 橫屏 390 高先唔會令玩家卡溢出壓住上方狀態提示）
      '<div style="flex:1;display:flex;gap:10px;min-height:0">' +
      '<div id="mxLobbyFriends" style="flex:0 0 146px;display:flex;flex-direction:column;min-height:0">' +
      '<div style="font-size:11px;font-weight:900;letter-spacing:2px;opacity:.85;text-shadow:0 1px 4px rgba(0,0,0,.8)">江湖朋友 · 世界層</div>' +
      '<div style="font-size:10px;opacity:.7;line-height:1.35;padding:2px 2px 4px">未開房都見到，唔係房入面嘅人</div>' +
      '<div id="mxLobbyFriendList" style="display:flex;flex-direction:column;gap:8px;overflow-y:auto;overflow-x:hidden;padding:5px 2px;min-height:0"></div></div>' +
      '<div style="flex:1;min-width:0;min-height:0;display:flex;flex-direction:column">' +
      '<div id="mxLobbyPlayersLabel" style="text-align:center;font-size:11px;font-weight:900;letter-spacing:2px;opacity:.85;text-shadow:0 1px 4px rgba(0,0,0,.8)">開房預覽 · 未入房</div>' +
      '<div id="mxLobbyPlayers" style="flex:1;min-width:0;min-height:0;display:flex;flex-wrap:nowrap;gap:12px;justify-content:center;align-items:center;overflow-x:auto;overflow-y:hidden;padding:6px 4px"></div></div></div>' +
      // 下方一排：未入房設定（開房／邀請碼／入房）同聊天並排，唔疊行慳高度
      '<div id="mxLobbyLower" style="display:flex;gap:10px;align-items:end;justify-content:center">' +
      '<div id="mxLobbySetup" style="flex:0 1 440px;min-width:0;background:rgba(20,14,8,.55);border:1px solid rgba(217,164,65,.4);border-radius:14px;padding:10px 12px">' +
      '<div style="display:flex;gap:8px">' +
      '<button id="mxLobbyCreate" type="button" style="flex:1;' + BTN + ';border:none;background:#2e7d74;color:#fff">開房</button>' +
      '<input id="mxLobbyCodeIn" type="text" maxlength="6" placeholder="邀請碼" ' +
      'style="width:112px;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #7a6440;background:rgba(28,22,16,.9);color:#f3e5c3;text-transform:uppercase;text-align:center;font-size:16px;letter-spacing:2px">' +
      '<button id="mxLobbyJoin" type="button" style="flex:1;' + BTN + ';border:none;background:#8a5a10;color:#fff">入房</button></div>' +
      '<details style="opacity:.8;font-size:11px;margin-top:7px"><summary style="cursor:pointer">伺服器地址（已寫入遊戲，一般唔使改）</summary>' +
      '<input id="mxLobbyServer" type="text" placeholder="wss://…workers.dev" ' +
      'style="width:100%;box-sizing:border-box;margin-top:4px;padding:6px;border-radius:8px;border:1px solid rgba(122,100,64,.7);background:rgba(28,22,16,.85);color:#f3e5c3"></details></div>' +
      // 下方：左聊天、中央主掣當眼、右下角離房細掣
      '<div id="mxLobbyBottom" style="flex:1;min-width:0;display:grid;grid-template-columns:1fr auto 1fr;align-items:end;gap:10px">' +
      '<div style="min-width:0">' +
      '<div id="mxLobbyChat" style="height:60px;overflow:auto;background:rgba(0,0,0,.45);border:1px solid rgba(217,164,65,.35);border-radius:10px;padding:7px 9px;margin-bottom:7px"></div>' +
      '<div style="display:flex;gap:7px">' +
      '<input id="mxLobbyChatIn" type="text" maxlength="120" placeholder="講句嘢…" ' +
      'style="flex:1;min-width:0;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid #7a6440;background:rgba(28,22,16,.9);color:#f3e5c3">' +
      '<button id="mxLobbyChatSend" type="button" style="padding:9px 16px;border-radius:999px;border:none;background:#2e7d74;color:#fff;font-weight:900;touch-action:manipulation">送出</button></div></div>' +
      '<div id="mxLobbyRoomActions" style="display:none;text-align:center;padding-bottom:2px">' +
      '<button id="mxLobbyMain" type="button" style="min-width:230px;padding:16px 30px;border-radius:999px;border:none;background:#2e7d74;color:#fff;font-weight:900;font-size:19px;touch-action:manipulation;box-shadow:0 4px 18px rgba(0,0,0,.5)">開始</button></div>' +
      '<div style="text-align:right;padding-bottom:2px">' +
      '<button id="mxLobbyLeave" type="button" style="display:none;padding:8px 16px;border-radius:999px;border:1px solid rgba(240,217,168,.5);background:rgba(20,14,8,.45);color:#e8d5ae;font-weight:700;font-size:13px;touch-action:manipulation">離房</button></div></div></div>';
    document.body.appendChild(lobby);

    var serverIn = lobby.querySelector("#mxLobbyServer");
    serverIn.value = serverUrl();
    serverIn.onchange = function () {
      try { localStorage.setItem("mx-online-server", serverIn.value.trim()); } catch (e) {}
      setStatus("伺服器地址已記住。");
    };
    lobby.querySelector("#mxLobbyCreate").onclick = function () {
      if (ws) { setStatus("你已經喺房 " + roomCode + " 入面；想開新房先撳「離房」。"); return; }
      connect(makeRoomCode(), true);
    };
    lobby.querySelector("#mxLobbyJoin").onclick = function () {
      if (ws) { setStatus("你已經喺房 " + roomCode + " 入面；想入其他房先撳「離房」。"); return; }
      var code = lobby.querySelector("#mxLobbyCodeIn").value.trim().toUpperCase();
      if (!/^[A-Z0-9]{6}$/.test(code)) { setStatus("邀請碼係 6 位英數字。"); return; }
      connect(code, false);
    };
    lobby.querySelector("#mxLobbyLeave").onclick = function () {
      disconnect(false);
      lobby.style.display = "none";
      toast(wws ? "已離房，返江湖世界" : "已離房，返單機");
    };
    lobby.querySelector("#mxLobbyMain").onclick = function () {
      if (!ws) return;
      if (started) { hideLobby(false); return; }
      if (isHost) {
        if (!inPilot()) { setStatus("試點只限蘭州城／蘭州郊開始，先去到嗰兩區。"); return; }
        started = true; syncRoomFlag();
        try { ws.send(JSON.stringify({ t: "start", zone: zone,
          x: Math.round(player.x), y: Math.round(player.y) })); } catch (e) {}
        lastWorldSent = {}; sendWorld(true); sendPos(true);
        hideLobby(true);
        toast("開始！朋友傳送到你身邊；蘭州郊一齊打普通怪，收益即時入帳，NPC 隊友收起");
        renderLobby();
      } else {
        myReady = !myReady;
        try { ws.send(JSON.stringify({ t: "ready", ready: myReady })); } catch (e) {}
        setStatus(myReady ? "已準備，等房主撳「開始」。" : "取消準備。");
        renderLobby();
      }
    };
    lobby.querySelector("#mxLobbyClose").onclick = function () { hideLobby(false); };
    function sendChat() {
      var inp = lobby.querySelector("#mxLobbyChatIn");
      var text = inp.value.trim();
      if (!text) return;
      if (ws && ws.readyState === 1) {
        // 房間層聊天（大廳／同場）
        try { ws.send(JSON.stringify({ t: "chat", text: text })); } catch (e) {}
        pushLobbyChat((char ? char.name : "我"), text);
      } else if (wws && wws.readyState === 1) {
        // 世界層聊天：同區朋友頭頂出泡
        try { wws.send(JSON.stringify({ t: "wchat", text: text })); } catch (e) {}
        myBubble = { text: text, until: performance.now() + 4000 };
        pushLobbyChat((char ? char.name : "我") + "（江湖）", text);
      } else { setStatus("未連到江湖世界，遲啲再試或者開房入房講。"); return; }
      inp.value = "";
    }
    lobby.querySelector("#mxLobbyChatSend").onclick = sendChat;
    lobby.querySelector("#mxLobbyChatIn").addEventListener("keydown", function (e) {
      if (e.key === "Enter") sendChat();
      e.stopPropagation();
    });

    ui = { btn: btn, lobby: lobby, els: {} };
    // fx3-109：大廳元素引用入 ui 時查定，之後唔再逐次 querySelector
    ["mxLobbyCode", "mxLobbyStatus", "mxLobbySetup", "mxLobbyBottom", "mxLobbyPlayersLabel",
     "mxLobbyFriendList", "mxLobbyRoomActions", "mxLobbyLeave", "mxLobbyMain",
     "mxLobbyPlayers", "mxLobbyChat"].forEach(function (id) {
      ui.els[id] = lobby.querySelector("#" + id);
    });
    applyLobbyBg(lobbyBg);
    // fx3-109：四款大廳背景（合共約 165KB）唔再喺入 game 時預載同啟動爭頻寬，
    // 第一次開大廳先預載其餘三款（當前款 CSS 已即時載入）
    setInterval(function () {
      var show = typeof screen !== "undefined" && screen === "game" && !!char;
      btn.style.display = show ? "" : "none";
      if (!show) lobby.style.display = "none";
      worldHousekeep(); // 世界層預設連接／退避重連／設定關閉即斷
      // fx3-112 重開 game 自動重連：100 秒內有房間 session 就自己返房，唔使入碼
      if (show && !ws && !reconnecting) {
        var sess = loadRoomSession();
        if (sess) { reconnecting = true; reconnectDeadline = Date.now() + 85000;
          isHost = !!sess.host; connect(sess.code, !!sess.host, true); }
      }
      updateHud();
    }, 600);
    return ui;
  }

  function hideLobby(silent) {
    if (!ui) return;
    ui.lobby.style.display = "none";
    if (ws && !silent) toast(started
      ? "已收起大廳，仍喺房 " + roomCode + "（" + (peerArr.length + 1) + " 人）"
      : "已收起大廳，仍喺房 " + roomCode + "，撳「連線」返大廳");
  }
  var lastHud = "";
  function updateHud() {
    if (!ui) return;
    // fx3-109：一次過數在線＋同區（舊版掃兩次 wPeerArr）；DOM 照舊有變先寫
    var wCount = 0, sameCount = 0;
    if (wws) {
      wCount = 1; sameCount = 1;
      for (var i = 0; i < wPeerArr.length; i++) {
        if (!wPeerArr[i].online) continue;
        wCount++;
        if (typeof zone !== "undefined" && wPeerArr[i].zone === zone) sameCount++;
      }
    }
    var hudKey = reconnecting ? "reconnecting"
      : ws ? "room" + (peerArr.length + 1)
      : (wws ? "world" + wCount + "-" + sameCount + "-" + (typeof zone !== "undefined" ? zone : "") : "off");
    if (hudKey === lastHud) return; // fx3-100：冇變唔重寫 DOM
    lastHud = hudKey;
    var dot = '<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#4ade80;margin-right:6px;vertical-align:1px"></span>';
    // fx3-107：講清楚係江湖在線總數定同區人數，唔同地圖顯示總數唔再令人誤會
    ui.btn.innerHTML = reconnecting ? "重連中…"
      : ws ? dot + "連線·" + (peerArr.length + 1) + "人"
      : wws ? dot + "江湖在線" + wCount + "人·同區" + sameCount + "人"
      : "連線";
    ui.btn.style.borderColor = reconnecting ? "rgba(245,197,66,.95)" : (ws || wws) ? "rgba(74,222,128,.9)" : "rgba(122,100,64,.8)";
  }
  // 朋友狀態列表：大廳入面一排 chips（在線綠點／離線灰、血量條、地點）
  var lastFriendsHtml = "", friendsDirty = false;
  function renderFriends() {
    if (!ui) return;
    // fx3-109：大廳收起時唔排序唔砌 HTML，標 dirty 開大廳先畫（舊版朋友狀態
    // 每變一次就喺背景重砌成排 chips，DOM 雖有 html 守門，砌字串照做）
    if (ui.lobby.style.display === "none") { friendsDirty = true; return; }
    friendsDirty = false;
    var box = ui.els.mxLobbyFriendList;
    if (!box) return;
    var html;
    if (!worldEnabled()) {
      html = '<div style="opacity:.75;font-size:12px;padding:4px 2px">持久世界已喺設定關閉（純單機）。</div>';
    } else if (!wws) {
      html = '<div style="opacity:.75;font-size:12px;padding:4px 2px">連接江湖世界中…連唔到會自動離線照玩。</div>';
    } else if (!wPeerArr.length) {
      html = '<div style="opacity:.75;font-size:12px;padding:4px 2px">暫時未有朋友在線，叫朋友入 game 就會喺度見到。</div>';
    } else {
      html = wPeerArr.slice().sort(function (a, b) {
        return (b.online - a.online) || a.name.localeCompare(b.name);
      }).map(function (p) {
        // fx3-108 私隱：世界層 chip 唔出等級、唔出精確血量條，只出粗略狀態
        var hpState = p.hpState != null ? p.hpState : (p.hpPct > 50 ? 2 : p.hpPct > 25 ? 1 : 0);
        var hpTxt = !p.online ? "" : hpState >= 2 ? " · 健康" : hpState === 1 ? " · 受傷" : " · 重傷";
        var hpColor = hpState >= 2 ? "#4ade80" : hpState === 1 ? "#f5c542" : "#e05252";
        var locTxt = !p.online ? "離線"
          : esc(zoneName(p.zone)) + (typeof zone !== "undefined" && p.zone === zone ? " · 同區" : "");
        return '<div style="flex:0 0 auto;padding:6px 9px;border-radius:10px;' +
          'background:rgba(0,0,0,.38);border:1px solid ' + (p.online ? "rgba(217,164,65,.4)" : "rgba(140,128,105,.35)") +
          ';opacity:' + (p.online ? 1 : 0.55) + ';color:' + (p.online ? "inherit" : "#b8ab90") + '">' +
          '<div style="font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;background:' +
          (p.online ? "#4ade80" : "#8a7a5c") + '"></span>' + esc(p.name) + "</div>" +
          '<div style="font-size:11px;opacity:.9;white-space:nowrap">' + locTxt +
          '<span style="color:' + hpColor + ';font-weight:700">' + hpTxt + "</span></div></div>";
      }).join("");
    }
    if (html === lastFriendsHtml) return;
    lastFriendsHtml = html;
    box.innerHTML = html;
  }
  function setStatus(msg) {
    buildUi();
    var el = ui.els.mxLobbyStatus;
    if (el && el.textContent !== msg) el.textContent = msg;
  }
  function pushLobbyChat(name, text) {
    chatLines.push({ name: name, text: text });
    if (chatLines.length > 80) chatLines.shift();
    buildUi();
    var box = ui.els.mxLobbyChat;
    if (box) {
      // fx3-103：只 append 新一行（舊版每句重建成個聊天 DOM，80 行全重排）
      var line = document.createElement("div");
      line.innerHTML = "<b>" + esc(name) + "</b>：" + esc(text);
      box.appendChild(line);
      while (box.childNodes.length > 80) box.removeChild(box.firstChild);
      // fx3-109：大廳收起唔讀 scrollHeight（強制排版），開返大廳 renderLobby 補捲
      if (ui.lobby.style.display !== "none") box.scrollTop = box.scrollHeight;
    }
  }

  function playerCard(p, isMe) {
    var readyTxt = p.away ? "斷線重連中…" : !ws && !reconnecting ? "未入房" : p.host ? "房主" : (started ? "同場中" : (p.ready ? "✓ 已準備" : "未準備"));
    var readyColor = p.away ? "#f5c542" : p.host ? "#ffd98a" : (started || p.ready ? "#4ade80" : "#c9b896");
    return '<div style="width:132px;padding:10px 8px 8px;border-radius:12px;text-align:center;' +
      'background:rgba(0,0,0,.32);border:1.5px solid ' + (isMe ? "rgba(74,222,128,.75)" : "rgba(217,164,65,.45)") + '">' +
      '<canvas class="mxLobbyFig" width="96" height="100" data-robe="' + esc(p.robe) + '" data-hair="' + esc(p.hair) + '"></canvas>' +
      '<div style="font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(p.name) + (isMe ? "（你）" : "") + "</div>" +
      '<div style="opacity:.85">Lv.' + p.level + " · " + esc(WT_NAME[p.wt] || p.wt || "") + "</div>" +
      '<div style="font-weight:900;color:' + readyColor + '">' + readyTxt + "</div></div>";
  }
  var lobbyDirty = false, lastPlayersHtml = "";
  function renderLobby() {
    if (!ui) return;
    updateHud();
    // fx3-109：大廳收起時唔重建玩家卡 DOM（舊版入江湖 wwelcome／朋友進出
    // 都喺背景成排 innerHTML 重寫）；標 dirty，開大廳嗰刻先畫
    if (ui.lobby.style.display === "none") { lobbyDirty = true; friendsDirty = true; return; }
    lobbyDirty = false;
    var codeEl = ui.els.mxLobbyCode;
    var codeTxt = (ws || reconnecting) && roomCode ? "房間碼 " + roomCode : "";
    if (codeEl && codeEl.textContent !== codeTxt) codeEl.textContent = codeTxt;
    var setup = ui.els.mxLobbySetup;
    var actions = ui.els.mxLobbyRoomActions;
    var main = ui.els.mxLobbyMain;
    if (setup) setup.style.display = (ws || reconnecting) ? "none" : "";
    // fx3-101 開房前重排：未入房收起主掣／離房；fx3-106 世界層連到就顯示聊天行（江湖聊天泡）
    var bottom = ui.els.mxLobbyBottom;
    if (bottom) {
      bottom.style.display = (ws || reconnecting || wws) ? "grid" : "none";
      // 未入房得聊天一欄，唔好預留主掣／離房欄位擠窄聊天
      bottom.style.gridTemplateColumns = (ws || reconnecting) ? "1fr auto 1fr" : "1fr";
    }
    var statusEl = ui.els.mxLobbyStatus;
    if (!ws && statusEl && !statusEl.textContent) statusEl.textContent = "未入房：開房俾碼朋友，或入碼入朋友房一齊打怪。";
    var plLabel = ui.els.mxLobbyPlayersLabel;
    if (plLabel) plLabel.textContent = (ws || reconnecting) ? "房間玩家" : "開房預覽 · 未入房";
    renderFriends();
    if (actions) actions.style.display = (ws || reconnecting) ? "block" : "none";
    var leaveBtn = ui.els.mxLobbyLeave;
    if (leaveBtn) leaveBtn.style.display = (ws || reconnecting) ? "" : "none";
    if (main) {
      main.textContent = started ? "返地圖行走"
        : isHost ? "開始（全員入地圖）"
        : myReady ? "✓ 已準備（撳取消）" : "準備";
      main.style.background = (!isHost && myReady && !started) ? "#8a5a10" : "#2e7d74";
    }
    var box = ui.els.mxLobbyPlayers;
    if (!box) return;
    if (!char) { if (lastPlayersHtml) { lastPlayersHtml = ""; box.innerHTML = ""; } return; }
    var me = myLook();
    me.host = isHost; me.ready = myReady;
    var html = playerCard(me, true);
    peerArr.forEach(function (p) { html += playerCard(p, false); });
    if (!ws) {
      html += '<div style="width:132px;padding:10px 8px;border-radius:12px;text-align:center;opacity:.55;' +
        'background:rgba(0,0,0,.2);border:1.5px dashed rgba(217,164,65,.4)">' +
        '<div style="height:100px;display:flex;align-items:center;justify-content:center;font-size:34px">？</div>' +
        '<div style="font-weight:900">等朋友入房</div><div>開房後俾碼朋友</div></div>';
    }
    // fx3-109：玩家卡 HTML 有變先寫 DOM（舊版每次 renderLobby 成排重寫＋重畫 canvas）
    var playersChanged = html !== lastPlayersHtml;
    if (playersChanged) { lastPlayersHtml = html; box.innerHTML = html; }
    var chatBox = ui.els.mxLobbyChat;
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    // 企位圖：用現有 drawCharacter 畫袍色／髮色（大廳收起時唔畫，省效能）
    if (playersChanged && typeof drawCharacter === "function") {
      Array.prototype.forEach.call(box.querySelectorAll(".mxLobbyFig"), function (cv) {
        var c = cv.getContext("2d");
        c.clearRect(0, 0, cv.width, cv.height);
        try {
          drawCharacter(c, 48, 94, "down", 0, false, false,
            { robe: cv.getAttribute("data-robe"), sash: "#e8e0c8", skin: "#f6cf9f", hair: cv.getAttribute("data-hair") });
        } catch (e) {}
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildUi);
  } else {
    buildUi();
  }
})();
