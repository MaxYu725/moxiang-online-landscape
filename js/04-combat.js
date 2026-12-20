/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */

var TRUE_SKILL_OF = { blade: "kuanglong", sword: "tianwai", spear: "huima",
fist: "xianglong", bow: "yishe", dart: "kongque"};
var LIGHTNESS_TIERS = [
{ tier: 1, lv: 10, cost: 250, speed: 0.10},
{ tier: 2, lv: 25, cost: 750, speed: 0.18},
{ tier: 3, lv: 40, cost: 1800, speed: 0.28}
];
var GUILD_MEMBERS = ["副幫主阿青", "堂主鐵牛", "堂主小燕", "長老玄機", "弟子阿九",
"弟子小滿", "藥師素心", "斥候無影"];
var GUILD_COLORS = [
{ id: "red", name: "赤紅", color: "#c0392b"}, { id: "gold", name: "金黃", color: "#c9a441"},
{ id: "teal", name: "青碧", color: "#2e7d74"}, { id: "blue", name: "靛藍", color: "#31556e"},
{ id: "purple", name: "紫黑", color: "#4a3a5e"}
];
var towerState = null;
var m7Runtime = { worldBossT: 200, worldBossWarned: false, trail: [], trailT: 0,
ceremonySel: null, ceremonyHoldT: 0, ceremonyHolding: false, ceremonyRaf: 0};
function m7() {
if (!char.m7 || typeof char.m7!== "object") char.m7 = {};
var m = char.m7;
if (m.faction!== "huajing" && m.faction!== "jimo") m.faction = null;
if (!m.trueSkills || typeof m.trueSkills!== "object") m.trueSkills = {};
if (!m.trueManuals || typeof m.trueManuals!== "object") m.trueManuals = {};
m.lightTier = Math.max(0, Math.min(3, Math.floor(Number(m.lightTier) || 0)));
m.lightOn =!!m.lightOn && m.lightTier > 0;
m.ch6 = Math.max(0, Math.min(16, Math.floor(Number(m.ch6) || 0)));
m.ch6Kills = Math.max(0, Math.floor(Number(m.ch6Kills) || 0));
if (!m.tower || typeof m.tower!== "object") m.tower = {};
m.tower.best = Math.max(0, Math.min(20, Math.floor(Number(m.tower.best) || 0)));
m.tower.clears = Math.max(0, Math.floor(Number(m.tower.clears) || 0));
if (!m.worldBoss || typeof m.worldBoss!== "object") m.worldBoss = {};
m.worldBoss.kills = Math.max(0, Math.floor(Number(m.worldBoss.kills) || 0));
if (m.guild && typeof m.guild === "object" && m.guild.name) {
m.guild.level = Math.max(1, Math.min(5, Math.floor(Number(m.guild.level) || 1)));
m.guild.exp = Math.max(0, Math.floor(Number(m.guild.exp) || 0));
m.guild.contrib = Math.max(0, Math.floor(Number(m.guild.contrib) || 0));
m.guild.taskCount = Math.max(0, Math.floor(Number(m.guild.taskCount) || 0));
} else m.guild = null;
return m;
}
function factionDef() { return char && char.m7 && char.m7.faction? FACTION_DEFS[char.m7.faction]: null;}
function m7PlayerTitle() { var f = factionDef(); return f? f.title: "";}
function m7PlayerStyle(style) {
var f = factionDef();
if (!f) return style;
return { robe: f.robe, sash: f.sash, skin: style.skin, hair: style.hair};
}
function isTrueSkill(sid) {
if (!char ||!char.m7 ||!char.m7.trueSkills) return false;
for (var wt in TRUE_SKILL_OF)
if (TRUE_SKILL_OF[wt] === sid) return!!char.m7.trueSkills[wt];
return false;
}
function skillDisplayName(def) {
if (!def) return "";
return isTrueSkill(def.id)? "真・" + def.name: def.name;
}
function wuheLines() {
return [
{ el: "金", ids: ["jinzhong", "fenglei"]}, { el: "木", ids: ["tuna", "huichun"]},
{ el: "水", ids: ["xueyan", "canghai"]}, { el: "火", ids: ["honglian", "damo"]},
{ el: "土", ids: ["houtuo"]}
];
}
function wuheMissingText() {
return wuheLines().filter(function (line) {
return!line.ids.some(function (id) { return skillState(id).layer > 0;});
}).map(function (line) { return line.el + "線（" + line.ids.map(function (id) {
return "《" + skillDef(id).name + "》";}).join("／") + "）";}).join("、");
}
function wuheEligible() { return wuheMissingText() === "";}
function m7Ch6Eligible() {
return!!char && char.quest.stage >= 20 && m7().ch6 === 0 &&
(m6().ch5 >= 14 && char.level >= 34);
}
function m7Ch6Advance(stage, msg) {
var m = m7();
m.ch6 = stage; m.ch6Kills = 0;
sfx("quest");
// 下一步只喺頂部主線膠囊顯示，唔再彈窗／底部訊息重複
void msg;
renderTracker(); persist();
}
function m7QuestText() {
if (!char || char.quest.stage < 20) return "";
var m = m7(), k = m.ch6Kills;
if (m.ch6 === 0) return m7Ch6Eligible()
? "主線第六章一《莫高黑姬令》：去蘭州里正／鄭州知府／開封府尹接任務（建議 Lv.34，Boss 黑姬使者建議 Lv.37）": (char.quest.stage >= 20 && m6().ch5 >= 14 && m.ch6 === 0 ? "主線第六章一《莫高黑姬令》未開：要 Lv.34（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔／刷裝強化" : "");
if (m.ch6 === 1) return "主線第六章一《莫高黑姬令》：去莫高窟（龍門東邊／馬車）搵守窟人莫老";
if (m.ch6 === 2) return "主線第六章一《莫高黑姬令》：喺莫高窟打倒沙妖／飛天／傀儡 " + Math.min(k, 5) + "/5";
if (m.ch6 === 3) return "主線第六章一《莫高黑姬令》：打倒頭目黑姬使者攞黑姬令（建議 Lv.37）";
if (m.ch6 === 4) return (typeof mxQLocked === "function" && mxQLocked("6b")) ? "主線第六章二《少林達摩影·化境》未開：要 Lv.38（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔" : "主線第六章二《少林達摩影·化境》：去少林搵方丈玄慈";
if (m.ch6 === 5) return "主線第六章二《少林達摩影·化境》：喺少林打倒木人／銅人／猛虎 " + Math.min(k, 5) + "/5";
if (m.ch6 === 6) return "主線第六章二《少林達摩影·化境》：打倒頭目達摩影（建議 Lv.41）";
if (m.ch6 === 7) return "主線第六章二《少林達摩影·化境》：去開封府向府尹報到，之後化境儀式";
if (m.ch6 === 8) return char.level >= 40
? "主線第六章二結尾：Lv.40 到啦，去開封化境台搵天機子行儀式（不可逆，諗清楚）"
: "主線第六章二結尾：練到 Lv.40 先行儀式（而家 Lv." + char.level +
"；少林、開封城外、懸賞、試煉塔都練得）";
if (m.ch6 === 9) return (typeof mxQLocked === "function" && mxQLocked("6c")) ? "主線第六章三《泰山君》未開：要 Lv.44（你 Lv." + char.level + "），化境後修煉：刷怪／懸賞／演武／試煉塔" : "主線第六章三《泰山君》：去泰山打倒石猿／雲海鷹／祭司 " + Math.min(k, 5) + "/5";
if (m.ch6 === 10) return "主線第六章三《泰山君》：打倒頭目泰山君（建議 Lv.47）";
if (m.ch6 === 11) return (typeof mxQLocked === "function" && mxQLocked("6d")) ? "主線第六章四《白馬神駒》未開：要 Lv.48（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔" : "主線第六章四《白馬神駒》：去白馬寺打倒傀儡／鐘樓蝠／花妖 " + Math.min(k, 5) + "/5";
if (m.ch6 === 12) return "主線第六章四《白馬神駒》：打倒頭目白馬神駒（建議 Lv.51）";
if (m.ch6 === 13) return (typeof mxQLocked === "function" && mxQLocked("6e")) ? "主線第六章五《南戴河黑姬真身》未開：要 Lv.52（你 Lv." + char.level + "），先刷怪／懸賞／演武／試煉塔" : "主線第六章五《南戴河黑姬真身》：去南戴河打倒海潮蟹／海盜／蚌精 " + Math.min(k, 6) + "/6";
if (m.ch6 === 14) return "主線第六章五《南戴河黑姬真身》：黑姬真身現身，決一死戰（建議 Lv.57）";
if (m.ch6 === 15) return "主線第六章五《南戴河黑姬真身》：返開封府向府尹交任務";
return "";
}
function m7QuestMark() {
if (!char || char.quest.stage < 20) return null;
var m = m7();
if (m.ch6 === 0 && m7Ch6Eligible()) return { zone: "kaifeng", x: 420, y: 820};
if (m.ch6 === 1) return { zone: "mogao", x: 400, y: 860};
if (m.ch6 === 2 || m.ch6 === 3) return { zone: "mogao", x: 1600, y: 900};
if (m.ch6 === 4) {
if (typeof mxQLocked === "function" && mxQLocked("6b")) return null; // 鎖住唔標記唔導航入高級區
return { zone: "shaolin", x: 400, y: 860};
}
if (m.ch6 === 5 || m.ch6 === 6) return { zone: "shaolin", x: 1600, y: 900};
if (m.ch6 === 7 || m.ch6 === 15) return { zone: "kaifeng", x: 420, y: 820};
if (m.ch6 === 8) return { zone: "kaifeng", x: 880, y: 820};
if (m.ch6 === 9 || m.ch6 === 10) {
if (typeof mxQLocked === "function" && mxQLocked("6c")) return null;
return { zone: "taishan", x: 1600, y: 900 };
}
if (m.ch6 === 11 || m.ch6 === 12) {
if (typeof mxQLocked === "function" && mxQLocked("6d")) return null;
return { zone: "baima", x: 1600, y: 900 };
}
if (m.ch6 === 13 || m.ch6 === 14) {
if (typeof mxQLocked === "function" && mxQLocked("6e")) return null;
return { zone: "nandaihe", x: 1700, y: 950 };
}
return null;
}
function m7NpcMark(npc) {
if (!char) return null;
var m = m7();
if (npc.role === "ceremony") {
if (m.ch6 === 8 &&!m.faction) return char.level >= 40? "!": "?";
return null;
}
if (npc.role === "guide" && zone === "mogao" && m.ch6 === 1) return "!";
if (npc.role === "guide" && zone === "shaolin" && m.ch6 === 4) return char.level >= 38? "!": null;
if (npc.role === "guide" && zone === "kaifeng" && (m.ch6 === 7 || m.ch6 === 15)) return m.ch6 === 15? "?": "!";
if (npc.role === "quest" && m7Ch6Eligible()) return "!";
if (npc.role === "guide" && zone === "zhengzhou" && m7Ch6Eligible()) return "!";
if (npc.role === "tower" || npc.role === "guild") return null;
return null;
}
function m7StartCh6(npcName) {
m7Ch6Advance(1, "黑姬現世。去莫高窟搵守窟人莫老，查壁畫飛天點解活咗。");
openDialogue(npcName,
"第六章啦。莫高窟壁畫入面嘅飛天走咗出嚟，守窟人話有個黑衣女人——江湖人叫佢黑姬——" +
"喺窟入面留低一句：「化境極魔，一念之間。」去莫高窟搵莫老，龍門東邊路口或者搭馬車都去到。" +
"嗰邊怪 Lv.34 起，冇隊友唔好硬闖。",
[{ label: "接第六章 · 去莫高窟", fn: closeDialogue}]);
}
function m7Talk(npc) {
var m = m7();
if (npc.role === "ceremony") { openCeremonyDialogue(); return true;}
if (npc.role === "tower") { openTowerDialogue(); return true;}
if (npc.role === "guild") { openGuildDialogue(); return true;}
if (npc.role === "quest" && m7Ch6Eligible()) { m7StartCh6("里正周伯"); return true;}
if (npc.role === "guide" && zone === "zhengzhou" && m7Ch6Eligible()) { m7StartCh6("鄭州知府"); return true;}
if (npc.role === "guide" && zone === "mogao") {
if (m.ch6 === 1) {
m7Ch6Advance(2, "莫老話壁畫飛天同沙妖都係黑姬喚醒嘅。先清 5 隻，再搵黑姬使者。");
openDialogue("守窟人莫老",
"你嚟得啱。黑姬喺窟入面住咗三日，走嗰陣壁畫飛天全部活晒，沙妖都出嚟。佢個使者仲喺東邊九層樓下，身上有黑姬令。" +
"先打倒 5 隻沙妖、飛天或者傀儡，熱吓身，再去會使者。壁畫商有龍門裝同第五招秘籍。",
[{ label: "去清怪", fn: closeDialogue}]);
return true;
}
openDialogue("守窟人莫老",
m.ch6 === 2? "沙妖施法、飛天遠程、傀儡血厚。打夠 5 隻，使者就喺東邊。":
m.ch6 === 3? "黑姬使者喺九層樓下，頭目級，帶藥帶隊友。打贏攞黑姬令，去少林搵方丈。":
"莫高窟千年壁畫，黑姬一嚟就亂晒。去少林、開封嗰邊啦，呢度交俾老夫。",
[{ label: "知道啦", fn: closeDialogue}]);
return true;
}
if (npc.role === "guide" && zone === "shaolin") {
if (m.ch6 === 4 && char.level < 38) {
openDialogue("少林方丈玄慈",
"黑姬令老衲知。第六章二《少林達摩影·化境》要 Lv.38 先開（你而家 Lv." + char.level + "），山道木人銅人猛虎唔係而家應付得嚟。先刷怪、懸賞、演武、試煉塔升到 38 再嚟，任務等你。",
[{ label: "去升級", fn: closeDialogue}]);
return true;
}
if (m.ch6 === 4) {
var wt = currentWeaponType(char);
var tdef = skillDef(TRUE_SKILL_OF[wt]);
var gotManual = false;
if (!m.trueManuals[wt] &&!m.trueSkills[wt]) { m.trueManuals[wt] = true; gotManual = true;}
m7Ch6Advance(5, "方丈傳你真傳殘頁。先清少林山道 5 隻怪，再挑戰達摩影。");
persist();
openDialogue("少林方丈玄慈",
"黑姬令……佢係要你揀。化境定極魔，唔係邊個勁啲，係你想做邊種人。開封天機子會同你行儀式，要 Lv.40 先得，揀咗冇得改。" +
(gotManual? "老衲傳你《真・" + tdef.name + "》真傳殘頁：第五招練到真招，同一格，傷害段數都升。考真招要返蘭州秦教頭（5000 文），要 Lv.30 同第五招已學。":
"你已經有真傳殘頁。") +
"先清山道 5 隻木人銅人猛虎，再去達摩洞挑戰達摩影，證明你有資格揀。",
[{ label: "去清山道", fn: closeDialogue}]);
return true;
}
openDialogue("少林方丈玄慈",
m.ch6 === 5? "木人血厚、銅人衝鋒、猛虎快。打夠 5 隻就去達摩洞。":
m.ch6 === 6? "達摩影係老衲年輕時嘅影，唔係真人。打贏佢，去開封府報到。":
"真招喺招式面板買到其他武器嘅真傳（12000 文），考真招搵蘭州秦教頭。化境極魔，諗清楚先揀。",
[{ label: "多謝方丈", fn: closeDialogue}]);
return true;
}
if (npc.role === "guide" && zone === "kaifeng") {
var opts = [];
if (m7Ch6Eligible()) {
opts.push({ label: "接第六章 · 去莫高窟", fn: function () { m7StartCh6("開封府尹");}});
}
if (m.ch6 === 7) {
opts.push({ label: "向府尹報到", fn: function () {
m7Ch6Advance(8, char.level >= 40
? "府尹話化境台天機子等緊你。行儀式之前，諗清楚：不可逆。"
: "府尹話儀式要 Lv.40。你而家 Lv." + char.level + "，先練級：少林、開封城外、懸賞、試煉塔。");
openDialogue("開封府尹",
"黑姬令、達摩影，你都過到。開封化境台天機子主持儀式：化境定極魔，一生一次，冇得改冇得洗。" +
(char.level >= 40? "你已經 Lv.40，去化境台搵天機子啦。未諗清楚就唔好行，冇人逼你。"
: "不過儀式要 Lv.40，你而家 Lv." + char.level + "。去少林、城外汴河、懸賞榜、試煉塔練到 40 先返嚟，任務會等你。"),
[{ label: "知道啦", fn: closeDialogue}]);
}});
}
if (m.ch6 === 15) {
opts.push({ label: "交第六章 · 領獎勵", fn: function () {
m7().ch6 = 16;
// 未派細章一次過補足（舊存檔進行中收足舊全額；新玩家只剩尾段）
var rw6 = (typeof mxQChapterTurnIn === "function")
? mxQChapterTurnIn(["6a", "6b", "6c", "6d", "6e"]) : { silver: 40000, skill: 250, exp: 32000 };
char.silver += rw6.silver; char.skillPoints += rw6.skill;
addMat("enh3", 6); addMat("st_elem2", 1); addMat("luck_jade", 3);
gainExp(rw6.exp);
sfx("level");
pushChat("[任務] 第六章完成！得到 " + rw6.silver + " 文、技能點 " + rw6.skill + "、高級強化石 ×6、五行寶玉 ×1、洗玉 ×3、經驗 " + rw6.exp + "（五段尾獎總額同舊全額一樣）。");
hudCache = ""; persist(); renderHud(); renderTracker();
openDialogue("開封府尹",
"黑姬真身退咗，江湖太平返一陣。你係" + (factionDef()? factionDef().name: "江湖") +
"之身，名動中原。之後試煉塔、江湖 BOSS、比武排名、幫會，練到 Lv.60，就係你嘅傳說。",
[{ label: "多謝府尹", fn: closeDialogue}]);
}});
}
if (char.infamy > 0) {
var washCost = Math.max(200, Math.round(char.infamy * 12));
opts.push({ label: "俾錢洗名 · " + washCost + " 文（惡名清零）", disabled: char.silver < washCost, fn: function () {
if (char.silver < washCost) return;
char.silver -= washCost; char.infamy = 0;
sfx("quest");
pushChat("[江湖] 開封府收咗 " + washCost + " 文，惡名清零，回復白名。");
showToast("洗名完成，白名啦", 3200);
hudCache = ""; persist(); renderHud(); closeDialogue();
}});
if (matCount("wash_name") > 0) {
opts.push({ label: "服洗名丹（惡名 -40，有 " + matCount("wash_name") + " 粒）", fn: function () {
washName(true); closeDialogue();
}});
}
}
opts.push({ label: "告辭", ghost: true, fn: closeDialogue});
var f = factionDef();
openDialogue("開封府尹",
(f? "" + char.name + "，開封府上下都識你。" +
(f.id === "jimo"? "極魔之身，官府盯住你，唔好喺城入面搞事。": "化境之身，百姓見你都安心。") + " ": "") +
(m.ch6 === 7? "你就係打贏達摩影嗰位？嚟報到啦。":
m.ch6 === 8? (char.level >= 40? "化境台天機子等緊你。記住：不可逆。":
"儀式要 Lv.40，你而家 Lv." + char.level + "。少林、城外、懸賞、試煉塔練級啦。"):
m.ch6 >= 9 && m.ch6 <= 14? "第六章進度：" + m7QuestText() + "。":
m.ch6 === 15? "黑姬退咗？嚟領獎啦。":
m.ch6 >= 16? "開封係中原門戶：化境台、試煉塔、幫會總壇、比武場齊全。":
"開封係中原門戶。黑姬嘅事，第六章會講。紅名嚟我度可以俾錢洗名。"),
opts);
return true;
}
if (npc.role === "guide" && (zone === "taishan" || zone === "baima" || zone === "nandaihe")) {
var hints = {
taishan: "泰山石猿血厚、雲海鷹衝鋒、封禪祭司施法，封禪台有泰山君。山貨商有泰山裝。練到 Lv.50 先好去白馬寺。",
baima: "白馬寺傀儡血厚、鐘樓蝠快、佛光花妖施法，齊雲塔下白馬神駒係頭目。法器商有泰山裝同新玉石。",
nandaihe: "南戴河海潮蟹硬、海盜遠程、蚌精施法，望海樓一帶渤海蛟王同黑姬真身都喺度。珍寶商有渤海裝，Lv.57 先著得。呢度練到 Lv.60。"
};
openDialogue(npc.def.name, hints[zone], [{ label: "知道啦", fn: closeDialogue}]);
return true;
}
return false;
}
// ---- 化境／極魔儀式（不可逆，雙重確認：打字 + 長按）----
function openCeremonyDialogue() {
var m = m7(), f = factionDef();
if (f) {
openDialogue("天機子",
"你已經係" + f.name + "之身，稱號" + f.title + "，神技《" + f.godName + "》。" +
"化境極魔一揀定終身，冇得改，冇得洗，邊個都幫唔到你。去行你嘅江湖啦。",
[{ label: "知道啦", fn: closeDialogue}]);
return;
}
if (m.ch6 < 8) {
openDialogue("天機子",
"化境台唔係邊個都上得。先做第六章：莫高窟、少林、開封報到，證明你有資格揀。" +
"到時 Lv.40 先行得儀式，揀咗冇得改。",
[{ label: "知道啦", fn: closeDialogue}]);
return;
}
if (char.level < 40) {
openDialogue("天機子",
"你未到 Lv.40，而家 Lv." + char.level + "，儀式行唔到，任務會等你，唔使急。" +
"練級路線：少林山道、開封城外汴河水妖同夜市刀客、懸賞榜、試煉塔（守塔人塔老）。" +
"諗清楚化境定極魔先，揀咗一生冇得改。",
[{ label: "去練級", fn: closeDialogue}]);
return;
}
openDialogue("天機子",
"Lv.40，第六章到咗化境台。化境：金白光環，生命護體回復，神技《天光普照》。" +
"極魔：黑紅魔焰，攻擊會心吸血，神技《魔焰噬天》。一揀定終身，冇得改，冇得洗。" +
"未諗清楚就走，冇損失；諗清楚先上台。",
[{ label: "上化境台（不可逆）", fn: function () { closeDialogue(); openCeremony();}},
{ label: "未諗清楚，遲啲先", ghost: true, fn: closeDialogue}]);
}
function ceremonyReady() {
return!!char &&!m7().faction && m7().ch6 === 8 && char.level >= 40;
}
function openCeremony() {
if (factionDef()) { openCeremonyDialogue(); return false;}
if (!ceremonyReady()) { openCeremonyDialogue(); return false;}
closeDialogue();
m7Runtime.ceremonySel = null;
m7Runtime.ceremonyHoldT = 0;
m7Runtime.ceremonyHolding = false;
$("ceremonyInput").value = "";
updateCeremonyUi();
$("ceremonyOverlay").classList.remove("hidden");
sfx("gong");
return true;
}
function closeCeremony() {
m7Runtime.ceremonyHolding = false;
m7Runtime.ceremonyHoldT = 0;
$("ceremonyOverlay").classList.add("hidden");
updateCeremonyUi();
}
function updateCeremonyUi() {
var sel = m7Runtime.ceremonySel;
["huajing", "jimo"].forEach(function (id) {
var el = $("ceremonyCard-" + id);
if (el) el.classList.toggle("sel", sel === id);
});
var typed = ($("ceremonyInput").value || "").trim();
var ok =!!sel && typed === FACTION_DEFS[sel].name;
var hold = $("ceremonyHold");
hold.disabled =!ok;
hold.querySelector("span").textContent =!sel? "先揀化境或極魔":
!ok? "打「" + FACTION_DEFS[sel].name + "」兩個字確認":
"長按 2.5 秒，定" + FACTION_DEFS[sel].name + "終身（不可逆）";
$("ceremonyHoldFill").style.width = Math.min(100, m7Runtime.ceremonyHoldT / 2.5 * 100) + "%";
$("ceremonyWarn").textContent = sel
? "你揀咗" + FACTION_DEFS[sel].name + "：" + FACTION_DEFS[sel].passiveText +
"；神技《" + FACTION_DEFS[sel].godName + "》：" + FACTION_DEFS[sel].godText +
"。一揀定終身，冇得改，冇得洗。"
: "化境：生命護體回復。極魔：攻擊會心吸血。一揀定終身，冇得改，冇得洗。";
}
function chooseFaction(id) {
var m = m7();
if (m.faction) return false;
if (!FACTION_DEFS[id] ||!ceremonyReady()) return false;
closeDialogue();
m.faction = id;
m.factionLevel = char.level;
var f = FACTION_DEFS[id];
closeCeremony();
var d = derived(char);
char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
effects.push({ kind: "level", x: player.x, y: player.y, life: 0, max: 1.4});
for (var i = 0; i < 36; i++) {
particles.push({ x: player.x + (Math.random() - 0.5) * 90, y: player.y - Math.random() * 60,
vx: (Math.random() - 0.5) * 60, vy: -80 - Math.random() * 110,
life: 0, max: 1.2, kind: "burst", color: i % 2? f.aura: f.aura2});
}
sfx("level");
pushChat("[江湖] 化境台鐘聲大作：" + char.name + " Lv." + char.level + " 定" + f.name +
"終身，稱號" + f.title + "，神技《" + f.godName + "》開通！不可逆。");
pushChat("[系統] 你而家係" + f.name + "之身：" + f.passiveText +
"。神技《" + f.godName + "》喺技能區左上「神」格（鍵盤 G），冷卻 90 秒。");
showToast(f.title + char.name + " · 神技《" + f.godName + "》開通", 5200);
if (m.ch6 === 8) {
m7Ch6Advance(9, "儀式完成，你係" + f.name + "之身。去泰山，黑姬喺封禪台留咗嘢。"); if (typeof mxQSubReward === "function") mxQSubReward("6b", 25000, 250, 20000, "第六章二《少林達摩影·化境》完成"); if (typeof mxQLockCheck === "function") mxQLockCheck("6c", 44, "第六章三《泰山君》");
}
hudCache = ""; persist(); renderAll();
return true;
}
function renderGodBtn() {
var btn = $("godBtn");
if (!btn) return;
var f = factionDef();
btn.classList.toggle("hidden",!f);
if (!f) return;
btn.querySelector(".main").textContent = f.godIcon;
btn.querySelector(".sub").textContent = f.godName;
btn.style.background = f.id === "huajing"
? "linear-gradient(180deg,#f2d16b,#c9a441)": "linear-gradient(180deg,#4a1f2e,#17141c)";
btn.style.color = f.id === "huajing"? "#5e4308": "#ffb3a8";
var cd = skillCd.god || 0;
var cdEl = btn.querySelector(".cd");
if (cdEl) cdEl.textContent = cd > 0? Math.ceil(cd): "";
btn.classList.toggle("locked", cd > 0 || char.mp < 80);
btn.setAttribute("aria-label", "神技《" + f.godName + "》，內力 80，冷卻 90 秒" +
(cd > 0? "，冷卻中 " + Math.ceil(cd) + " 秒": ""));
}
function castGodSkill() {
var f = factionDef();
if (!char || dead || panelOpen || dlgOpen || screen!== "game") return false;
if (!f) { showToast("未行儀式，冇神技。第六章 Lv.40 去開封化境台。", 3400); return false;}
if (zone === "arena" || examState || duelState) {
showToast("演武／比武／試煉塔唔准用神技，靠真功夫。", 3200); return false;
}
if (isSafeHere()) { showToast("安全區唔可以放神技，行出安全區先。", 2800); return false;}
if ((skillCd.god || 0) > 0) {
showToast("神技《" + f.godName + "》冷卻中，仲有 " + Math.ceil(skillCd.god) + " 秒", 2800);
return false;
}
if (char.mp < 80) { showToast("內力唔夠，神技要 80 內力。打坐回吓氣。", 2800); return false;}
var hits = monsters.filter(function (o) {
return !o.dead && (!isJianghuPerson(o) || (o === target && char.pkMode)) &&
Math.hypot(o.x - player.x, o.y - player.y) < 330;
});
if (f.id === "jimo" &&!hits.length) {
showToast("附近冇怪，唔好浪費神技。行埋啲怪先放。", 2800); return false;
}
sitting = false;
char.mp -= 80;
skillCd.god = 90;
atkAnim = 0.5;
var d = derived(char);
effects.push({ kind: "whirl", x: player.x, y: player.y - 30, life: 0, max: 0.7});
addFloater(player.x, player.y - 128, f.godName + "！", f.aura, 30);
if (f.id === "huajing") {
var heal = d.maxHp * 0.45;
char.hp = Math.min(d.maxHp, char.hp + heal);
char.shield = d.maxSh;
addFloater(player.x, player.y - 104, "+" + Math.round(heal), "#8fe388", 26);
m6().party.forEach(function (member) {
var rt = partyRuntime.members[member.id];
if (rt && rt.hp > 0) {
rt.hp = Math.min(companionMaxHp(member), rt.hp + companionMaxHp(member) * 0.45);
addFloater(rt.x, rt.y - 100, "天光回復", "#8fe388", 19);
}
});
hits.slice().forEach(function (o) {
damageMonster(o, d.atk * 2.6, false, { element: "wuhe"});
if (!o.dead) { o.stun = Math.max(o.stun || 0, 2.2);}
});
sfx("level");
pushChat("[神技] 《天光普照》：回復 " + Math.round(heal) + " 生命、護體補滿、全隊回復，聖光暈眩 " + hits.length + " 隻怪。");
} else {
var total = 0;
hits.slice().forEach(function (o) {
var before = o.hp;
damageMonster(o, d.atk * 4.2, false, { element: "fire", dot: "burn"});
total += Math.max(0, before - Math.max(0, o.hp));
});
var steal = Math.min(d.maxHp - char.hp, total * 0.35);
char.hp += steal;
if (steal > 0) addFloater(player.x, player.y - 104, "吸血 +" + Math.round(steal), "#ff8a7a", 24);
sfx("fury");
pushChat("[神技] 《魔焰噬天》：魔焰燒 " + hits.length + " 隻怪，吸返 " + Math.round(steal) + " 生命。");
}
if (settings.vibration && navigator.vibrate) navigator.vibrate(60);
hudCache = ""; persist(); renderHud(); renderSkills(); renderTarget();
return true;
}
// ---- 真招：第五招升級，同一格，傷害 +45%、距離 +35、段數 +2 ----
function trueExamPending() {
  var m = m7();
  return WEAPON_ORDER.filter(function (wt) {
    return m.trueManuals[wt] && !m.trueSkills[wt] &&
      skillState(TRUE_SKILL_OF[wt]).layer > 0;
  });
}
function buyTrueManual(wt) {
  var m = m7(), def = skillDef(TRUE_SKILL_OF[wt]);
  if (!def) return false;
  if (m.trueSkills[wt]) { showToast("《真・" + def.name + "》已經學成", 3000); return false; }
  if (m.trueManuals[wt]) { showToast("已經有真傳殘頁，去蘭州秦教頭考真招", 3200); return false; }
  if (char.level < 30) { showToast("真招要 Lv.30，而家 Lv." + char.level, 3200); return false; }
  if (m.ch6 < 5) { showToast("真招要做第六章去到少林（方丈傳功）先開放", 3600); return false; }
  if (skillState(def.id).layer <= 0) {
    showToast("先學識第五招《" + def.name + "》（買書考演武）先買真傳", 3600); return false;
  }
  if (char.silver < 12000) { showToast("銀兩唔夠，真傳殘頁要 12000 文", 3200); return false; }
  char.silver -= 12000;
  m.trueManuals[wt] = true;
  sfx("level");
  pushChat("[真招] 買咗《真・" + def.name + "》真傳殘頁。換" + WEAPON_TYPES[wt].name +
    "去蘭州秦教頭考真招（5000 文），過關同一格變真招。");
  showToast("真傳殘頁到手，去考真招", 3600);
  hudCache = ""; persist(); renderHud();
  if (panelOpen) renderPanel();
  return true;
}
function startTrueExam(wt) {
  var m = m7(), def = skillDef(TRUE_SKILL_OF[wt]);
  if (!def || dead || zone === "arena") return false;
  if (m.trueSkills[wt]) { showToast("《真・" + def.name + "》已經學成", 3000); return false; }
  if (!m.trueManuals[wt]) {
    openDialogue("演武使秦教頭",
      "《真・" + def.name + "》要真傳殘頁。少林方丈會傳你而家把武器嗰份，其他武器去招式面板買（12000 文）。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return false;
  }
  if (char.level < 30 || m.ch6 < 5) {
    openDialogue("演武使秦教頭", "真招考試要 Lv.30 同第六章去到少林。你而家 Lv." + char.level + "。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return false;
  }
  if (skillState(def.id).layer <= 0) {
    openDialogue("演武使秦教頭", "先學識第五招《" + def.name + "》先考真招。買書、考演武、練層，唔好跳步。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return false;
  }
  if (currentWeaponType(char) !== wt) {
    openDialogue("演武使秦教頭",
      "《真・" + def.name + "》係" + WEAPON_TYPES[wt].name + "真招，你而家拎緊" +
      WEAPON_TYPES[currentWeaponType(char)].name + "。去背包換返把" + WEAPON_TYPES[wt].name + "再嚟。",
      [{ label: "去換武器", fn: closeDialogue }]);
    return false;
  }
  if (char.silver < 5000) {
    openDialogue("演武使秦教頭", "真招考試費 5000 文，你得 " + char.silver + " 文。接懸賞儲夠再嚟。",
      [{ label: "儲夠再嚟", fn: closeDialogue }]);
    return false;
  }
  char.silver -= 5000;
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
  examState = { challenge: false, skillId: def.id, trueWeapon: wt, wave: 0, totalWaves: 4,
    timeLeft: 210, elapsed: 0, finished: false, fee: 5000 };
  clearTarget(); autoAtk = false; sitting = false;
  skillCd = {}; portalCd = 2;
  cam.snapped = false;
  sfx("gong");
  pushChat("[真招] 《真・" + def.name + "》考試開始：四波強化呆呆，唔准食藥、唔准神技。黑呆呆回滿，其他色回四成。");
  spawnExamWave(1);
  persist(); renderAll(); layout();
  return true;
}
// ---- 輕功《神行百變》：只加跑速同殘影，可開關 ----
function buyLightness() {
  var m = m7();
  if (m.lightTier >= 3) { showToast("輕功《神行百變》已經三級滿", 3000); return false; }
  var next = LIGHTNESS_TIERS[m.lightTier];
  if (char.level < next.lv) {
    showToast("輕功第 " + next.tier + " 級要 Lv." + next.lv + "，而家 Lv." + char.level, 3400);
    return false;
  }
  if (char.skillPoints < next.cost) {
    showToast("技能點唔夠，輕功第 " + next.tier + " 級要 " + next.cost + " 點（有 " + char.skillPoints + " 點）", 3600);
    return false;
  }
  char.skillPoints -= next.cost;
  m.lightTier = next.tier;
  m.lightOn = true;
  sfx("level");
  pushChat("[輕功] 《神行百變》升到第 " + next.tier + " 級：跑速 +" + Math.round(next.speed * 100) +
    "%，有殘影。招式面板或者鍵盤 F 開關。");
  showToast("輕功第 " + next.tier + " 級，跑速 +" + Math.round(next.speed * 100) + "%", 3600);
  hudCache = ""; persist(); renderHud();
  if (panelOpen) renderPanel();
  return true;
}
function toggleLightness() {
  var m = m7();
  if (m.lightTier <= 0) {
    showToast("未學輕功。招式面板買《神行百變》（Lv.10，250 技能點）", 3600);
    return false;
  }
  m.lightOn = !m.lightOn;
  sfx("click");
  showToast(m.lightOn ? "輕功開：跑速 +" + Math.round(LIGHTNESS_TIERS[m.lightTier - 1].speed * 100) + "%，有殘影"
    : "輕功關", 2800);
  hudCache = ""; persist(); renderHud();
  if (panelOpen) renderPanel();
  return true;
}
// ---- 試煉塔：20 層，逐層 Boss 式挑戰，每日／每週獎 ----
function towerWeekStr() {
  var d = new Date();
  var jan1 = new Date(d.getFullYear(), 0, 1);
  var week = Math.ceil((((d - jan1) / 86400000) + jan1.getDay() + 1) / 7);
  return d.getFullYear() + "-W" + week;
}
function openTowerDialogue() {
  var m = m7();
  if (char.level < 25) {
    openDialogue("守塔人塔老", "試煉塔要 Lv.25 先入得，你而家 Lv." + char.level + "。去練吓先，塔唔會走。",
      [{ label: "知道啦", fn: closeDialogue }]);
    return;
  }
  var startFloor = Math.max(1, Math.min(20, m.tower.best || 1));
  var opts = [
    { label: "入塔 · 由第 " + startFloor + " 層開始（最佳 " + m.tower.best + " 層）",
      fn: function () { startTower(startFloor); } }
  ];
  if (startFloor > 1) {
    opts.push({ label: "由第 1 層開始（刷每日獎）", fn: function () { startTower(1); } });
  }
  opts.push({ label: "遲啲先", ghost: true, fn: closeDialogue });
  openDialogue("守塔人塔老",
    "試煉塔 20 層，逐層怪愈嚟愈勁，每 5 層有頭目。入塔唔准食藥、唔准神技、隊友唔入，倒下唔扣經驗，返開封安全區。" +
    "每層獎銀兩約 " + (700 + startFloor * 380) + " 文起、技能點約 " + (24 + startFloor * 13) + " 起；每日首清額外 +3000 文／技能點 70，每週清到第 10 層 +18000 文／技能點 350。入塔費 800 文，每日首次免費。南邊出口離塔。你最佳 " + m.tower.best +
    " 層，清層總數 " + m.tower.clears + "。",
    opts);
}
function towerMonsterType(floor) {
  var table = ["mogaoyao", "feitian", "muren", "luohan", "damoying",
    "bianhe", "yeshi", "shiyuan", "yunhaiying", "taishanjun",
    "baima_puppet", "zhongloubat", "foguang", "fengchan", "baimashenju",
    "haichaoxie", "yugang", "zhenzhu", "heijiyingjiang", "heijizhenshen"];
  return table[Math.max(0, Math.min(19, floor - 1))];
}
function spawnTowerFloor(floor) {
  var type = towerMonsterType(floor);
  var base = MONSTER_TYPES[type];
  var bossFloor = floor % 5 === 0;
  // batch3b-30：怪表血/攻已上調，塔內倍率相應收窄，塔難度約維持舊水平
  // （塔唔准食藥/隊友唔入，唔跟野外同級威脅一齊加倍）。
  var scale = 0.36 + floor * 0.044;
  var hp = Math.round(base.hp * scale * (bossFloor ? 0.85 : 0.8));
  var atk = Math.round(base.atk * (0.34 + floor * 0.021));
  var count = bossFloor ? 1 : floor >= 12 ? 3 : 2;
  monsters = [];
  for (var i = 0; i < count; i++) {
    var m = monster(8000 + floor * 10 + i, type, 1200 + (i - (count - 1) / 2) * 260, 620 - (i % 2) * 120, {
      name: "試煉塔" + floor + "層・" + base.name, lv: 24 + floor * 2,
      hp: Math.round(hp / (count > 1 ? 1.6 : 1)), atk: atk, aggro: true, aggroRange: 9999,
      exp: 0, speed: base.speed
    });
    m.tower = true; m.towerFloor = floor; m.boss = bossFloor;
    m.silverMin = 0; m.silverMax = 0; m.skillPts = 0;
    monsters.push(m);
  }
  clearTarget();
  showToast("試煉塔第 " + floor + " 層" + (bossFloor ? " · 頭目層" : ""), 3200);
  pushChat("[試煉塔] 第 " + floor + "/20 層：" + base.name + " ×" + count + "。唔准食藥，南邊出口離塔。");
  renderTracker();
}
function startTower(floor) {
  if (!char || dead || zone === "arena" || char.level < 25) return false;
  floor = Math.max(1, Math.min(20, Math.floor(floor) || 1));
  closeDialogue(); setPanel(false);
  towerState = { floor: floor, returnZone: zone, returnX: player.x, returnY: player.y, cleared: 0 };
  zoneMonsters[zone] = monsters;
  wildMonsters = monsters;
  zone = "arena";
  player.x = 1200; player.y = 1000; player.facing = "up";
  unstuckPlayer();
  var d = derived(char);
  char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
  clearTarget(); autoAtk = false; sitting = false; skillCd = {}; portalCd = 2;
  cam.snapped = false;
  sfx("gong");
  spawnTowerFloor(floor);
  persist(); renderAll(); layout();
  return true;
}
function leaveTower(reason) {
  if (!towerState) return false;
  var ret = towerState.returnZone, rx = towerState.returnX, ry = towerState.returnY;
  towerState = null;
  examState = null;
  dead = false; sitting = false; autoAtk = false; clearTarget();
  if (!MAP_DEFS[ret] || ret === "arena") ret = "kaifeng";
  travelTo(ret, rx, ry, reason || "離開試煉塔");
  return true;
}
function m7TowerPlayerDown() {
  if (!towerState) return false;
  var d = derived(char);
  char.hp = d.maxHp * 0.6; char.shield = d.maxSh * 0.6; char.mp = d.maxMp * 0.6;
  pushChat("[試煉塔] 你喺第 " + towerState.floor + " 層倒下，唔扣經驗。塔老將你抬返開封。");
  showToast("試煉塔倒下，唔扣經驗", 3800);
  sfx("die");
  leaveTower("返到開封安全區休養");
  return true;
}
function towerFloorCleared(floor) {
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
  if (floor >= 20) {
    pushChat("[試煉塔] 20 層全清！你係試煉塔之巔。");
    showToast("試煉塔 20 層全清！", 5200);
    leaveTower("試煉塔全清，返開封");
    return;
  }
  towerState.floor = floor + 1;
  towerState.cleared++;
  setTimeout(function () { if (towerState) spawnTowerFloor(towerState.floor); }, 900);
}
// ---- 江湖 BOSS：定時事件，公告先行 ----
function spawnWorldBoss() {
  if (!char || dead || zone === "arena" || isSafeHere()) return false;
  if (monsters.some(function (mm) { return mm.worldBoss && !mm.dead; })) return false;
  var lv = Math.max(35, Math.min(60, char.level + 1));
  var hp = Math.round(6800 + lv * lv * 8.8); // batch3b-30
  var m = monster(9500, "heijiyingjiang", Math.max(180, Math.min(mapW(zone) - 180, player.x + 420)),
    Math.max(180, Math.min(mapH(zone) - 180, player.y - 260)), {
      name: "江湖BOSS・黑姬影將", lv: lv, hp: hp, atk: Math.round(20 + lv * 4.6), // batch3b-30 跟新怪攻曲線
      aggro: true, aggroRange: 9999, exp: 6000 + lv * 260, speed: 160
    });
  m.worldBoss = true; m.boss = true;
  m.silverMin = 5000 + lv * 140; m.silverMax = 7500 + lv * 190; m.skillPts = 100 + lv * 2;
  monsters.push(m);
  // 唔取消自動輔助：頭目激怒期間 autoTick 自動讓路，打完自動恢復（見 autoMustYield）
  sfx("gong");
  pushChat("[江湖] 江湖 BOSS 黑姬影將（Lv." + lv + "）喺" + MAP_DEFS[zone].name +
    "現身！打贏有大獎，今日首殺額外獎。");
  showToast("江湖 BOSS 黑姬影將現身！", 5200);
  return true;
}
// ---- 幫會外殼：創幫、旗色、成員、每日任務、幫會加成 ----
// fx3-121：創幫草稿（幫名＋旗色）記喺記憶體，面板 re-render 唔會清走打緊嘅幫名
var mxGuildDraft = { name: "", color: "" };
function guildColorDef(id) {
  for (var i = 0; i < GUILD_COLORS.length; i++) if (GUILD_COLORS[i].id === id) return GUILD_COLORS[i];
  return GUILD_COLORS[0];
}
function createGuild(name, colorId) {
  var m = m7();
  if (m.guild) { showToast("你已經有幫會「" + m.guild.name + "」", 3200); return false; }
  if (char.level < 30) { showToast("創幫要 Lv.30，而家 Lv." + char.level, 3200); return false; }
  if (char.silver < 10000) { showToast("銀兩唔夠：創幫要 10000 文，你得 " + char.silver + " 文，仲差 " + (10000 - char.silver) + " 文", 3800); return false; }
  name = String(name || "").trim().slice(0, 8);
  if (!name) { showToast("幫名唔可以空白", 3000); return false; }
  char.silver -= 10000;
  mxGuildDraft = { name: "", color: "" };
  m.guild = { name: name, color: guildColorDef(colorId).id, level: 1, exp: 0, contrib: 0,
    taskDate: todayStr(), taskCount: 0, taskClaimed: false };
  sfx("level");
  pushChat("[幫會] 「" + name + "」成立！旗色" + guildColorDef(colorId).name +
    "，成員 " + GUILD_MEMBERS.length + " 人。每日野外打怪 10 隻有幫會獎，幫會升級有全隊加成。");
  showToast("幫會「" + name + "」成立！", 4200);
  hudCache = ""; persist(); renderHud();
  if (panelOpen) renderPanel();
  return true;
}
function claimGuildTask() {
  var m = m7(), g = m.guild;
  if (!g) return false;
  if (g.taskDate !== todayStr()) { g.taskDate = todayStr(); g.taskCount = 0; g.taskClaimed = false; }
  if (g.taskClaimed) { showToast("今日幫會任務已經領咗獎", 3000); return false; }
  if (g.taskCount < 10) {
    showToast("幫會每日任務：野外打怪 " + g.taskCount + "/10", 3200); return false;
  }
  g.taskClaimed = true;
  g.contrib += 100;
  g.exp += 120;
  var guildSilver = 1500 + char.level * 150; // batch3b-30 跟等級走
  char.silver += guildSilver; char.skillPoints += 80;
  addMat("enh3", 1);
  var leveled = false;
  while (g.level < 5 && g.exp >= g.level * 500) {
    g.exp -= g.level * 500; g.level++; leveled = true;
  }
  sfx("level");
  pushChat("[幫會] 每日任務完成：" + guildSilver + " 文、技能點 80、高級強化石 ×1、貢獻 +100。" +
    (leveled ? "幫會升到 " + g.level + " 級，全隊加成提升！" : ""));
  showToast("幫會任務獎勵領咗" + (leveled ? "，幫會 " + g.level + " 級！" : ""), 4200);
  hudCache = ""; persist(); renderHud();
  if (panelOpen) renderPanel();
  return true;
}
function openGuildDialogue() {
  var g = m7().guild;
  if (!g) {
    openDialogue("幫會總管",
      "創幫要 Lv.30 同 10000 文。幫名自訂、旗色自揀，八位成員跟你，幫會升級有攻擊、防禦、移速加成，" +
      "每日野外打怪 10 隻有獎。去隊伍面板創幫啦。",
      [{ label: "去隊伍頁「幫會」創幫", fn: function () { closeDialogue(); mxPartyTab = "guild"; setPanel(true, "party"); } },
       { label: "遲啲先", ghost: true, fn: closeDialogue }]);
    return;
  }
  if (g.taskDate !== todayStr()) { g.taskDate = todayStr(); g.taskCount = 0; g.taskClaimed = false; }
  openDialogue("幫會總管",
    "幫主，「" + g.name + "」" + g.level + " 級，旗色" + guildColorDef(g.color).name +
    "，貢獻 " + g.contrib + "。成員：" + GUILD_MEMBERS.join("、") + "。" +
    "今日任務：野外打怪 " + Math.min(g.taskCount, 10) + "/10" + (g.taskClaimed ? "（已領獎）" : "") + "。",
    [{ label: "領每日任務獎（" + (1500 + char.level * 150) + " 文／技能點 80）", fn: function () { claimGuildTask(); closeDialogue(); } },
     { label: "捐獻 5000 文（貢獻 +50、幫會經驗 +60）", disabled: char.silver < 5000, fn: function () {
        if (char.silver < 5000) return;
        char.silver -= 5000; g.contrib += 50; g.exp += 60;
        var lvUp = false;
        while (g.level < 5 && g.exp >= g.level * 500) { g.exp -= g.level * 500; g.level++; lvUp = true; }
        sfx("coin"); persist(); renderHud();
        pushChat("[幫會] 捐獻 5000 文，貢獻 +50（而家 " + g.contrib + "）。" + (lvUp ? "幫會升到 " + g.level + " 級！" : ""));
        showToast("捐獻完成，貢獻 " + g.contrib, 3200);
        openGuildDialogue();
      } },
     { label: "去隊伍頁「幫會」", fn: function () { closeDialogue(); mxPartyTab = "guild"; setPanel(true, "party"); } },
     { label: "告辭", ghost: true, fn: closeDialogue }]);
}
// ---- 擊殺／到達／每幀 ----
function m7OnKill(mon) {
  if (!char || !mon) return;
  var m = m7();
  if (mon.tower && towerState) {
    if (!monsters.some(function (o) { return o.tower && !o.dead; })) {
      towerFloorCleared(towerState.floor);
    }
    return;
  }
  if (mon.worldBoss) {
    m.worldBoss.kills++;
    var bonus = "";
    if (m.worldBoss.dailyDate !== todayStr()) {
      m.worldBoss.dailyDate = todayStr();
      char.silver += 12000; char.skillPoints += 220;
      addMat("enh3", 2); addMat("luck_jade", 2);
      bonus = "今日首殺額外獎：12000 文、技能點 220、高級強化石 ×2、洗玉 ×2。";
    }
    pushChat("[江湖] 你擊退江湖 BOSS 黑姬影將！累計 " + m.worldBoss.kills + " 次。" + bonus);
    showToast("江湖 BOSS 擊退！", 4600);
    sfx("level");
  }
  if (m.guild && !mon.hero && zone !== "arena") {
    var g = m.guild;
    if (g.taskDate !== todayStr()) { g.taskDate = todayStr(); g.taskCount = 0; g.taskClaimed = false; }
    if (!g.taskClaimed && g.taskCount < 10) {
      g.taskCount++;
      if (g.taskCount >= 10) {
        showToast("幫會每日任務完成，去隊伍面板領獎", 3800);
        pushChat("[幫會] 每日任務打夠 10 隻，去隊伍面板或者幫會總管領獎。");
      }
    }
  }
  // 高等級怪掉落對應階裝備（頭目必跌）
  if (!mon.hero && (mon.lv || 0) >= 34 && char.gear.length < 30 &&
      (mon.boss || Math.random() < 0.08)) {
    var tier = mon.lv >= 55 ? "bohai" : mon.lv >= 48 ? "taishan" : "kaifeng";
    var pool = ["blade_", "sword_", "spear_", "fist_", "bow_", "dart_", "armor_", "shoes_", "head_", "trinket_"]
      .map(function (p) { return p + tier; });
    var defId = pool[Math.floor(Math.random() * pool.length)];
    if (GEAR_DEFS[defId]) {
      var g = makeGear(defId, gearBaseQuality(GEAR_DEFS[defId]) + (mon.boss ? 1 : 0));
      char.gear.push(g);
      addFloater(mon.x, mon.y - 122, "跌咗" + GEAR_DEFS[defId].name, "#8fe388", 20);
      pushChat("[背包] 跌咗" + gearDisplayName(g) + "。");
    }
  }
  var stageTypes = {
    2: ["mogaoyao", "feitian", "feitianpuppet"],
    5: ["muren", "luohan", "shandao_tiger"],
    9: ["shiyuan", "yunhaiying", "fengchan"],
    11: ["baima_puppet", "zhongloubat", "foguang"],
    13: ["haichaoxie", "yugang", "zhenzhu"]
  };
  var needs = { 2: 5, 5: 5, 9: 5, 11: 5, 13: 6 };
  if (stageTypes[m.ch6] && stageTypes[m.ch6].indexOf(mon.type) >= 0 &&
      !(typeof mxQLocked === "function" && ((m.ch6 === 9 && mxQLocked("6c")) || (m.ch6 === 11 && mxQLocked("6d")) || (m.ch6 === 13 && mxQLocked("6e"))))) {
    m.ch6Kills++;
    if (m.ch6Kills >= needs[m.ch6]) {
      var next = { 2: [3, "莫高外圍清咗。黑姬使者喺九層樓下，打贏攞黑姬令。"],
        5: [6, "山道清咗。去達摩洞挑戰達摩影。"],
        9: [10, "泰山外圍清咗。封禪台泰山君等緊你。"],
        11: [12, "白馬寺外圍清咗。齊雲塔下白馬神駒現身。"],
        13: [14, "南戴河清咗。東邊黑姬真身現身，決一死戰！"] }[m.ch6];
      m7Ch6Advance(next[0], next[1]);
    } else renderTracker();
  }
  if (mon.type === "heijishizhe" && m.ch6 === 3) {
    addMat("heiji_token", 1);
    pushChat("[任務] 攞到黑姬令。令牌刻住「化境／極魔」。");
    m7Ch6Advance(4, "黑姬使者敗咗，黑姬令到手。去少林搵方丈玄慈，問真招同儀式。");
    if (typeof mxQSubReward === "function") mxQSubReward("6a", 20000, 200, 15000, "第六章一《莫高黑姬令》完成");
    if (typeof mxQLockCheck === "function") mxQLockCheck("6b", 38, "第六章二《少林達摩影·化境》");
  }
  if (mon.type === "damoying" && m.ch6 === 6) {
    m7Ch6Advance(7, "達摩影散咗。去開封府向府尹報到，化境台等緊你。");
  }
  if (mon.type === "taishanjun" && m.ch6 === 10) {
    m7Ch6Advance(11, "泰山君倒下。去白馬寺，神駒同佛光花妖等緊你。");
    if (typeof mxQSubReward === "function") mxQSubReward("6c", 30000, 250, 25000, "第六章三《泰山君》完成");
    if (typeof mxQLockCheck === "function") mxQLockCheck("6d", 48, "第六章四《白馬神駒》");
  }
  if (mon.type === "baimashenju" && m.ch6 === 12) {
    m7Ch6Advance(13, "白馬神駒服咗。去南戴河，黑姬喺海邊等你。");
    if (typeof mxQSubReward === "function") mxQSubReward("6d", 35000, 250, 28000, "第六章四《白馬神駒》完成");
    if (typeof mxQLockCheck === "function") mxQLockCheck("6e", 52, "第六章五《南戴河黑姬真身》");
  }
  if (mon.type === "heijizhenshen" && m.ch6 === 14) {
    m7Ch6Advance(15, "黑姬真身退咗！返開封府向府尹交任務。");
  }
}
function m7OnArrive(z) {
  if (!char) return;
  m6EnsureHeroes(z);
  renderTracker();
}
function m7Tick(dt) {
  if (!char) return;
  // 試煉塔南邊出口離塔
  if (towerState && zone === "arena" && !dead &&
      player.y > MAP_H - 145 && player.x > 1040 && player.x < 1360) {
    leaveTower("離開試煉塔");
    return;
  }
  // 輕功殘影
  var m = m7();
  if (m.lightOn && player.moving && !dead && zone !== "arena") {
    m7Runtime.trailT -= dt;
    var interval = settings.quality === "saver" ? 0.16 : 0.055;
    if (m7Runtime.trailT <= 0) {
      m7Runtime.trailT = interval;
      var f = factionDef();
      m7Runtime.trail.push({ x: player.x, y: player.y, facing: player.facing,
        phase: player.phase, life: 0, max: 0.42,
        robe: f ? f.robe : ROBES[char.robe].robe, sash: f ? f.sash : ROBES[char.robe].sash });
      var cap = settings.quality === "saver" ? 4 : 12;
      while (m7Runtime.trail.length > cap) m7Runtime.trail.shift();
    }
  }
  for (var i = m7Runtime.trail.length - 1; i >= 0; i--) {
    m7Runtime.trail[i].life += dt;
    if (m7Runtime.trail[i].life >= m7Runtime.trail[i].max) m7Runtime.trail.splice(i, 1);
  }
  // 江湖 BOSS 計時（Lv.30 起，安全區／演武延遲）
  if (char.level >= 30 && !dead) {
    if (zone === "arena" || isSafeHere() || panelOpen || dlgOpen) {
      // 延遲，唔倒數
    } else if (monsters.some(function (mm) { return mm.worldBoss && !mm.dead; })) {
      m7Runtime.worldBossT = 720;
      m7Runtime.worldBossWarned = false;
    } else {
      m7Runtime.worldBossT -= dt;
      if (m7Runtime.worldBossT <= 60 && !m7Runtime.worldBossWarned) {
        m7Runtime.worldBossWarned = true;
        pushChat("[江湖] 聽講黑姬影將約一分鐘後喺野外現身，江湖 BOSS 嚟緊，備戰啦。");
        showToast("江湖 BOSS 約 1 分鐘後現身", 4200);
      }
      if (m7Runtime.worldBossT <= 0) {
        m7Runtime.worldBossT = 720;
        m7Runtime.worldBossWarned = false;
        spawnWorldBoss();
      }
    }
  }
}
function m7DrawAura(time) {
  var f = factionDef();
  if (!f || dead) return;
  var pulse = 1 + Math.sin(time * 3.2) * 0.08;
  ctx.save();
  ctx.strokeStyle = f.aura;
  ctx.globalAlpha = 0.75;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(player.x, player.y - 34, 44 * pulse, 54 * pulse, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = f.aura2;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(player.x, player.y - 34, 54 * pulse, 64 * pulse, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = f.aura;
  for (var i = 0; i < 6; i++) {
    var ang = time * 1.8 + i * Math.PI / 3;
    ctx.beginPath();
    ctx.arc(player.x + Math.cos(ang) * 48, player.y - 34 + Math.sin(ang) * 56, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
function m7Drawables(drawables, time, saver) {
  m7Runtime.trail.forEach(function (t) {
    drawables.push({
      baseY: t.y - 1,
      draw: function () {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 0.4 * (1 - t.life / t.max));
        drawPersonNew(t.x, t.y, t.facing, t.phase, true,
          { wt: currentWeaponType(char), robe: t.robe, hair: HAIRS[char.hair] },
          { robe: t.robe, sash: t.sash, skin: "#f6cf9f", hair: HAIRS[char.hair] }, 96);
        ctx.restore();
      }
    });
  });
}
function m7BuffPills() {
  var pills = [];
  if (!char) return "";
  var m = m7();
  // fx3-119：唔再顯示「境界 · 神技就緒」同「輕功 N 級」呢一排資訊（功能照舊，神技格／招式頁睇到）
  if (buffs.wuhe > 0) pills.push('<span class="buffPill" data-buff="wuhe">五合 ' + Math.ceil(buffs.wuhe) + "s</span>");
  if (towerState) pills.push('<span class="buffPill pk">試煉塔 ' + towerState.floor + "/20 層</span>");
  if (m.guild) pills.push('<span class="buffPill">' + escapeHtml(m.guild.name) + " " + m.guild.level + " 級</span>");
  return pills.join("");
}
// ---- M7 面板 ----
function m7CharPanelHtml() {
  var m = m7(), f = factionDef(), html = "";
  html += '<div class="pSec"><div class="pTitle">境界 · 真招 · 輕功</div>';
  if (f) {
    html += '<div class="kvRow"><span class="k">境界（不可逆）</span><span class="v">' +
      f.title + " " + f.name + "之身</span></div>";
    html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      f.passiveText + "。神技《" + f.godName + "》：" + f.godText +
      "（技能區「神」格／鍵盤 G，內力 80，冷卻 90 秒；演武比武試煉塔禁用）。冇得改，冇得洗。</div>";
  } else {
    html += '<div class="kvRow"><span class="k">境界</span><span class="v">未行儀式</span></div>';
    html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      (m.ch6 === 8
        ? (char.level >= 40 ? "去開封化境台搵天機子揀化境／極魔。不可逆，諗清楚先。"
          : "第六章到咗儀式，練到 Lv.40（而家 Lv." + char.level + "）去開封化境台。任務會等你。")
        : "第六章 Lv.40 喺開封化境台揀化境（生命護體回復）或極魔（攻擊會心吸血），不可逆。") + "</div>";
  }
  var trueList = WEAPON_ORDER.filter(function (wt) { return m.trueSkills[wt]; })
    .map(function (wt) { return "真・" + skillDef(TRUE_SKILL_OF[wt]).name; });
  html += '<div class="kvRow"><span class="k">真招</span><span class="v">' +
    (trueList.length ? trueList.join("、") : "未學（招式面板睇）") + "</span></div>";
  html += '<div class="kvRow"><span class="k">輕功《神行百變》</span><span class="v">' +
    (m.lightTier ? m.lightTier + " 級 · " + (m.lightOn ? "開" : "關") + " · 跑速 +" +
      Math.round(LIGHTNESS_TIERS[m.lightTier - 1].speed * 100) + "%" : "未學") + "</span></div>";
  html += '<div class="kvRow"><span class="k">試煉塔 / 江湖BOSS</span><span class="v">最佳 ' +
    m.tower.best + " 層 / 擊退 " + m.worldBoss.kills + " 次</span></div>";
  html += '<div class="kvRow"><span class="k">幫會</span><span class="v">' +
    (m.guild ? escapeHtml(m.guild.name) + " " + m.guild.level + " 級" : "未創幫（隊伍面板）") + "</span></div>";
  html += "</div>";
  return html;
}
function m7SkillsPanelHtml() {
  var m = m7(), html = "";
  html += '<div class="pSec"><div class="pTitle">真招（第五招升級，同一格）</div></div>';
  html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
    "Lv.30 + 第六章去到少林開放。少林方丈送而家把武器真傳；其他武器 12000 文買真傳，去蘭州秦教頭考真招 5000 文。" +
    "真招傷害 +45%、距離 +35、段數 +2，層數照練。</div>";
  WEAPON_ORDER.forEach(function (wt) {
    var def = skillDef(TRUE_SKILL_OF[wt]);
    var learned = m.trueSkills[wt], manual = m.trueManuals[wt];
    var fifth = skillState(def.id).layer > 0;
    var btn = learned ? '<button class="useBtn" type="button" disabled>已學成</button>'
      : manual ? '<button class="useBtn" type="button" disabled>去考真招</button>'
      : '<button class="useBtn" type="button" data-truemanual="' + wt + '"' +
        (char.level >= 30 && m.ch6 >= 5 && fifth && char.silver >= 12000 ? "" : " disabled") +
        ">買真傳 12000</button>";
    html += itemRow(mxIconImg("skill", def.id, "small", "mxRowArt", def.icon), def.color, "真・" + def.name + "（" + WEAPON_TYPES[wt].name + "）",
      learned ? "真招已學成，第五招同一格放得出" :
      manual ? "有真傳殘頁，換" + WEAPON_TYPES[wt].name + "去蘭州秦教頭考真招（5000 文）" :
      !fifth ? "先學識第五招《" + def.name + "》" :
      char.level < 30 ? "要 Lv.30（而家 Lv." + char.level + "）" :
      m.ch6 < 5 ? "要第六章去到少林" : "買真傳殘頁，再考真招", btn);
  });
  html += '<div class="pSec"><div class="pTitle">輕功《神行百變》（只加跑速）</div></div>';
  LIGHTNESS_TIERS.forEach(function (t) {
    var owned = m.lightTier >= t.tier;
    var isNext = m.lightTier === t.tier - 1;
    var btn = owned ? '<button class="useBtn" type="button" disabled>已學</button>'
      : '<button class="useBtn" type="button" data-lightness="1"' +
        (isNext && char.level >= t.lv && char.skillPoints >= t.cost ? "" : " disabled") +
        ">學 " + t.cost + " 點</button>";
    html += itemRow("輕", "#2e7d74", "神行百變 第 " + t.tier + " 級",
      "Lv." + t.lv + "+ · " + t.cost + " 技能點 · 跑速 +" + Math.round(t.speed * 100) +
      "% + 殘影（大綱原價 1000／5000／10000 點，按而家經濟縮放）", btn);
  });
  html += itemRow("輕", m.lightOn ? "#2e7d74" : "#5a4630", "輕功開關",
    m.lightTier ? "而家" + (m.lightOn ? "開" : "關") + "。鍵盤 F 亦開關到；畫質「省」殘影減少。" : "學咗先開關到。",
    '<button class="useBtn" type="button" data-lighttoggle="1"' + (m.lightTier ? "" : " disabled") + ">" +
    (m.lightOn ? "關閉" : "開啟") + "</button>");
  html += '<div class="pSec"><div class="pTitle">五合內功</div></div>';
  var wuheSt = skillState("wuhe");
  html += itemRow(mxIconImg("skill", "wuhe", "small", "mxRowArt", "合"), "#c9a441", "五合歸元",
    wuheSt.layer > 0 ? "已學 " + wuheSt.layer + " 層：25 秒攻擊 +22%、五行剋一切，技能頁四／上格放。" :
    wuheSt.manual ? "0 層，去蘭州秦教頭考演武（8000 文）。" :
    wuheEligible() ? "五線齊啦，去少林／開封／泰山／白馬寺／南戴河商店買書（20000 文，Lv.35+）。" :
    "未齊五行：缺 " + wuheMissingText() + "。集齊先買得書。", null);
  return html;
}
function m7GuildPanelHtml() {
  var m = m7(), g = m.guild, html = "";
  html += '<div class="pSec"><div class="pTitle">幫會</div></div>';
  if (!g) {
    // fx3-121：條件逐項講明差幾多；創幫掣唔再無聲灰色，撳落去會講明邊樣未夠
    var lvOk = char.level >= 30, silverOk = char.silver >= 10000;
    var condText = lvOk && silverOk
      ? "條件齊晒（Lv." + char.level + " · " + char.silver + " 文）：填幫名、揀旗色，撳「創幫」扣 10000 文即刻成立。"
      : "未創得：" + (!lvOk ? "要 Lv.30，你而家 Lv." + char.level + "，仲差 " + (30 - char.level) + " 級" : "等級夠（Lv." + char.level + "）") +
        "；" + (!silverOk ? "銀兩要 10000 文，你得 " + char.silver + " 文，仲差 " + (10000 - char.silver) + " 文" : "銀兩夠（" + char.silver + " 文）") + "。";
    html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
      "Lv.30 + 10000 文創幫：自訂幫名、旗色，八位成員，幫會升級全隊加成，每日野外打怪 10 隻有獎。</div>";
    html += '<div class="mxNote" style="margin:calc(var(--u)*5px) 0">' + condText + "</div>";
    html += '<input id="guildNameInput" type="text" maxlength="8" placeholder="幫名（最多 8 字）" value="' +
      escapeHtml(mxGuildDraft.name || "") + '" ' +
      'style="width:100%;box-sizing:border-box;border-radius:999px;border:1.5px solid var(--gold);' +
      'background:rgba(255,252,240,.7);color:#2b2118;padding:calc(var(--u)*7px) calc(var(--u)*12px);' +
      'font-size:calc(var(--u)*12px);margin:calc(var(--u)*6px) 0" aria-label="幫名" />';
    html += '<div class="filterRow">' + GUILD_COLORS.map(function (c, i) {
      var sel = mxGuildDraft.color ? mxGuildDraft.color === c.id : i === 0;
      return '<button class="filterBtn" type="button" data-guildcolor="' + c.id +
        '" aria-pressed="' + String(sel) + '" style="background:' + c.color + ';color:#fff7e0">' +
        c.name + "</button>";
    }).join("") + "</div>";
    html += itemRow("幫", "#8c2b21", "創立幫會",
      "Lv.30+ · 10000 文 · 而家 Lv." + char.level + "、" + char.silver + " 文",
      '<button class="useBtn" type="button" data-createguild="1">創幫</button>');
    return html;
  }
  html += '<div class="mxNote" style="margin:calc(var(--u)*5px) 0">你已經有幫會「' +
    escapeHtml(g.name) + "」· " + g.level + " 級，唔使再創幫；日常鏈、商店同旗幟喺下面。</div>";
  if (g.taskDate !== todayStr()) { g.taskDate = todayStr(); g.taskCount = 0; g.taskClaimed = false; }
  html += '<div class="kvRow"><span class="k">幫名 / 旗色</span><span class="v">' +
    escapeHtml(g.name) + " · " + guildColorDef(g.color).name + "</span></div>";
  html += '<div class="kvRow"><span class="k">幫會等級 / 貢獻</span><span class="v">' + g.level +
    " 級 · 貢獻 " + g.contrib + (g.level < 5 ? " · 升級經驗 " + g.exp + "/" + (g.level * 500) : " · 已滿級") + "</span></div>";
  html += '<div style="color:var(--dim);font-size:calc(var(--u)*10.5px);line-height:1.55">' +
    "幫會加成：攻擊 +" + (g.level - 1) + "%、防禦 +" + (g.level - 1) * 2 +
    "、移速 +" + ((g.level - 1) * 0.5) + "%。成員：" + GUILD_MEMBERS.join("、") + "。</div>";
  html += itemRow("幫", guildColorDef(g.color).color, "每日任務：野外打怪 " +
    Math.min(g.taskCount, 10) + "/10",
    g.taskClaimed ? "今日已領獎，聽日再嚟。" : "打夠 10 隻領跟等級銀兩、技能點 80、高級強化石、貢獻。",
    '<button class="useBtn" type="button" data-claimguild="1"' +
    (!g.taskClaimed && g.taskCount >= 10 ? "" : " disabled") + ">領獎</button>");
  return html;
}
// ---- 擴充：陣法／隊友／比武對手／江湖人／世界頻道 ----
// fx3-124：進階陣同樣改主動陣技（解鎖等級照舊）
FORMATION_DEFS.push(
  { id: "tiangang", name: "天罡陣", icon: "罡", lvReq: 35, color: "#ffd94a", ring: "star", ringColor: "#c94fd8",
    desc: "Lv.35 · 陣技：半徑 300 大範圍爆發（全隊攻擊力合算 ×2.2）" },
  { id: "dizai", name: "地載陣", icon: "載", color: "#d8b36a", lvReq: 38, ring: "square", ringColor: "#c98a2d",
    desc: "Lv.38 · 陣技：4 秒強護體（上限 +50%，回護體至六成）、受傷 −40%、霸體唔擊退唔打斷" },
  { id: "fenghou", name: "風后陣", icon: "風", lvReq: 42, color: "#a8e6d8", ring: "spiral", ringColor: "#2ec8b8",
    desc: "Lv.42 · 陣技：全隊瞬移聚攏隊長身邊，清緩速，5 秒閃避 +35%、移速 +25%" },
  { id: "huolin", name: "火麟陣", icon: "麟", lvReq: 45, color: "#ff7a3a", ring: "flame", ringColor: "#ff6a2a",
    desc: "Lv.45 · 陣技：半徑 280 火焰爆發（全隊攻擊力合算 ×1.5）＋燃燒 4 秒" }
);
COMPANION_DEFS.push(
  { id: "huashi", name: "莫高畫師", weapon: "sword", role: "heal", robe: "#d98aa8", sash: "#f6ecd2", cost: 45000, lvReq: 36, element: "wood", desc: "飛天畫師，治療全隊" },
  { id: "butou", name: "開封捕頭", weapon: "blade", role: "tank", robe: "#31556e", sash: "#c0392b", cost: 75000, lvReq: 42, element: "metal", desc: "開封府捕頭，血厚頂怪" },
  { id: "taishanjianke", name: "泰山劍客", weapon: "sword", role: "dmg", robe: "#5a6e4a", sash: "#f2d16b", cost: 120000, lvReq: 48, element: "earth", desc: "泰山劍客，輸出驚人" }
);
RIVAL_DEFS.push(
  { name: "莫高飛天", weapon: "dart", lv: 42, robe: "#d98aa8" },
  { name: "少林武僧", weapon: "fist", lv: 46, robe: "#c97b2d" },
  { name: "開封神捕", weapon: "blade", lv: 50, robe: "#31556e" },
  { name: "泰山劍仙", weapon: "sword", lv: 54, robe: "#5a6e4a" },
  { name: "黑姬影衛", weapon: "dart", lv: 58, robe: "#17141c" }
);
Object.assign(HERO_SPOTS, {
  mogao: [["壁畫俠客", "sword", 37, "#c9557a", 1500, 900], ["沙漠刀王", "blade", 38, "#8c4a2f", 2000, 800]],
  shaolin: [["少林俗家弟子", "fist", 41, "#c97b2d", 1500, 900], ["山道劍客", "sword", 42, "#31556e", 2000, 800]],
  kaifeng: [["汴梁豪客", "blade", 43, "#31556e", 2140, 900]],
  taishan: [["泰山俠客", "sword", 47, "#5a6e4a", 1500, 900], ["封禪護法", "spear", 48, "#8c2b21", 2000, 800]],
  baima: [["白馬俠僧", "fist", 51, "#c97b2d", 1500, 900], ["齊雲劍客", "sword", 52, "#31556e", 2000, 800]],
  nandaihe: [["渤海漁俠", "spear", 55, "#2e6e8a", 1500, 900], ["望海樓主", "bow", 56, "#2e4a6e", 2000, 800]]
});
WORLD_CHAT.push(
  "[江湖] 守窟人莫老：莫高窟壁畫飛天活咗，黑姬嚟過。",
  "[江湖] 少林方丈玄慈：真招唔係招式勁啲，係心定啲。",
  "[江湖] 天機子：化境極魔，一揀定終身，諗清楚先上台。",
  "[江湖] 守塔人塔老：試煉塔 20 層，每日首清有獎，夠膽就嚟。",
  "[江湖] 幫會總管：Lv.30 可以創幫，旗色幫名自己揀。",
  "[江湖] 漁港老大海伯：南戴河渤海蛟王同黑姬真身都喺海邊。"
);
try { if (char) { m6EnsureHeroes(zone); } } catch (e) { if (window.console) console.error("[heroes]", e); }
// ---- M7 事件 ----
$("panelBody").addEventListener("click", function (e) {
  if (!char || !e.target.closest) return;
  var tm = e.target.closest("[data-truemanual]");
  if (tm) { buyTrueManual(tm.getAttribute("data-truemanual")); return; }
  if (e.target.closest("[data-lightness]")) { buyLightness(); return; }
  if (e.target.closest("[data-lighttoggle]")) { toggleLightness(); return; }
  var gc = e.target.closest("[data-guildcolor]");
  if (gc) {
    mxGuildDraft.color = gc.getAttribute("data-guildcolor");
    Array.prototype.forEach.call(document.querySelectorAll("[data-guildcolor]"), function (b) {
      b.setAttribute("aria-pressed", String(b === gc));
    });
    return;
  }
  if (e.target.closest("[data-createguild]")) {
    var input = $("guildNameInput");
    var pressed = document.querySelector("[data-guildcolor][aria-pressed='true']");
    var gname = input ? input.value : mxGuildDraft.name;
    if (!String(gname || "").trim()) {
      showToast("幫名唔可以空白：先填幫名（最多 8 字）再撳創幫", 3400);
      if (input) input.focus();
      return;
    }
    createGuild(gname, pressed ? pressed.getAttribute("data-guildcolor") : (mxGuildDraft.color || "red"));
    return;
  }
  if (e.target.closest("[data-claimguild]")) { claimGuildTask(); return; }
});
// fx3-121：打緊嘅幫名即時記入草稿，面板點 re-render 都唔會清走
document.addEventListener("input", function (e) {
  if (e.target && e.target.id === "guildNameInput") mxGuildDraft.name = e.target.value;
});
$("godBtn").addEventListener("pointerdown", function (e) {
  e.preventDefault();
  castGodSkill();
});
["huajing", "jimo"].forEach(function (id) {
  $("ceremonyCard-" + id).addEventListener("click", function () {
    m7Runtime.ceremonySel = id;
    m7Runtime.ceremonyHoldT = 0;
    sfx("click");
    updateCeremonyUi();
  });
});
$("ceremonyInput").addEventListener("input", function () {
  m7Runtime.ceremonyHoldT = 0;
  updateCeremonyUi();
});
$("ceremonyCancel").addEventListener("click", function () {
  sfx("click");
  closeCeremony();
  pushChat("[系統] 你離開化境台，未揀境界，冇損失。諗清楚先返嚟。");
});
function ceremonyHoldLoop() {
  if (!m7Runtime.ceremonyHolding) return;
  m7Runtime.ceremonyHoldT += 1 / 60;
  updateCeremonyUi();
  if (m7Runtime.ceremonyHoldT >= 2.5) {
    var sel = m7Runtime.ceremonySel;
    m7Runtime.ceremonyHolding = false;
    if (sel) chooseFaction(sel);
    return;
  }
  m7Runtime.ceremonyRaf = requestAnimationFrame(ceremonyHoldLoop);
}
$("ceremonyHold").addEventListener("pointerdown", function (e) {
  e.preventDefault();
  if ($("ceremonyHold").disabled) return;
  m7Runtime.ceremonyHolding = true;
  m7Runtime.ceremonyHoldT = 0;
  cancelAnimationFrame(m7Runtime.ceremonyRaf);
  m7Runtime.ceremonyRaf = requestAnimationFrame(ceremonyHoldLoop);
});
["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
  $("ceremonyHold").addEventListener(ev, function () {
    if (m7Runtime.ceremonyHolding) {
      m7Runtime.ceremonyHolding = false;
      m7Runtime.ceremonyHoldT = 0;
      cancelAnimationFrame(m7Runtime.ceremonyRaf);
      updateCeremonyUi();
    }
  });
});

// ---- M6 面板／設定事件 ----
$("panelBody").addEventListener("click", function (e) {
  if (!char || !e.target.closest) return;
  var recruit = e.target.closest("[data-recruit]");
  if (recruit) { recruitCompanion(recruit.getAttribute("data-recruit")); return; }
  var dismiss = e.target.closest("[data-dismiss]");
  if (dismiss) { dismissCompanion(dismiss.getAttribute("data-dismiss")); return; }
  var mateToggle = e.target.closest("[data-matetoggle]");
  if (mateToggle) { toggleCompanionActive(mateToggle.getAttribute("data-matetoggle")); return; }
  var formSel = e.target.closest("[data-formsel]");
  if (formSel) {
    mxFormSel = formSel.getAttribute("data-formsel"); sfx("click");
    if (!mxSwapDetailOnly(mxPartyHtml(), ".mxFormDetail", "data-formsel", mxFormSel))
      renderPanel();
    return;
  }
  var formation = e.target.closest("[data-formation]");
  if (formation) { setFormation(formation.getAttribute("data-formation")); return; }
  var order = e.target.closest("[data-order]");
  if (order) { setOrder(order.getAttribute("data-order")); return; }
  var auto = e.target.closest("[data-auto]");
  if (auto) {
    var kind = auto.getAttribute("data-auto");
    if (kind === "nav") updateSettings({ autoNav: !settings.autoNav });
    else updateSettings({ autoBattle: !settings.autoBattle });
    showToast(kind === "nav"
      ? (settings.autoNav ? "自動導航開：自動行去目標，推搖桿取消" : "自動導航關")
      : (settings.autoBattle ? "自動戰鬥開：即刻搜敵追打，HUD 顯示狀態；頭目／江湖人讓路，打完恢復" : "自動戰鬥關"), 3400);
    hudCache = ""; renderHud(); renderPanel();
    return;
  }
  var assign = e.target.closest("[data-assign]");
  if (assign) { cycleAssign(assign.getAttribute("data-assign")); return; }
  var wash = e.target.closest("[data-washname]");
  if (wash) { washName(true); return; }
  var washLuckBtn = e.target.closest("[data-washluck]");
  if (washLuckBtn) { washLuck(); renderPanel(); return; }
});
var swAutoNavEl = $("swAutoNav"), swAutoBattleEl = $("swAutoBattle");
if (swAutoNavEl) swAutoNavEl.addEventListener("click", function () {
  updateSettings({ autoNav: !settings.autoNav });
  showToast(settings.autoNav ? "自動導航開（推搖桿取消）" : "自動導航關", 3000);
  hudCache = ""; renderHud();
});
if (swAutoBattleEl) swAutoBattleEl.addEventListener("click", function () {
  updateSettings({ autoBattle: !settings.autoBattle });
  showToast(settings.autoBattle ? "自動戰鬥開（只限野外普通怪）" : "自動戰鬥關", 3000);
  hudCache = ""; renderHud();
});
WORLD_CHAT.push(
  "[江湖] 鄭州知府：黃河四鬼、秦陵刑天、龍門矮人校尉，招賢榜出咗啦。",
  "[江湖] 招募使小滿：組隊聚氣，全隊入圈儲滿一齊撳掣，陣法技先放得出。",
  "[江湖] 比武教頭雷震：擂台三局兩勝，唔跌裝唔加惡名，夠膽就嚟。",
  "[江湖] 巡城捕快：紅名入城，捕快招呼；洗名丹同知府都可以洗名。",
  "[江湖] 守陵人老秦：秦陵地上紅圈係機關，踩親扣血減速。",
  "[江湖] 渡口船家老黃：黃河四鬼喺河神廟，冇隊友唔好去惹。"
);
try { if (char) { m6EnsureHeroes(zone); ensurePartyRuntime(); } } catch (e) { if (window.console) console.error("[party]", e); }




// ===== 介面重設計（中央彈窗／紙娃娃／圖示格／任務卡／地圖節點）=====
// 只改顯示層：存檔、玩法、平衡、既有 data-* 動作全部沿用。
var MX_PATHS = {
  blade: '<path d="M21 3 L11.5 10.5 L13.5 13.5 C16.5 11.5 19.5 7.5 21 3z" fill="currentColor" stroke="none"/><path d="M8.5 12.5l3.5 3.5M10 14.5L5 19.5"/><circle cx="4" cy="20.5" r="1.3" fill="currentColor" stroke="none"/>',
  sword: '<path d="M20.5 3.5 L11 13 L13 15 L21 6z" fill="currentColor" stroke="none"/><path d="M8 13l3 3M10.5 15.5L5.5 20.5M4 17l3 3"/>',
  spear: '<path d="M3.5 20.5L14 10"/><path d="M20.5 3.5 C17 4.5 14.5 7 13.5 10.5 L16 13 C19 12 20.5 8 20.5 3.5z" fill="currentColor" stroke="none"/><path d="M12.5 8.5l3 3"/>',
  fist: '<circle cx="12" cy="13" r="6"/><path d="M8 9V6a2 2 0 0 1 4 0M12 8V5a2 2 0 0 1 4 1v3M6 13H4a2 2 0 0 1 2-3"/>',
  bow: '<path d="M8 2.5C14 6 14 18 8 21.5"/><path d="M8 2.5v19M6 12h13M15 8.5L19.5 12 15 15.5M6 9.5L3.5 12 6 14.5"/>',
  dart: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.8" fill="#2b2118" stroke="none"/>',
  armor: '<path d="M8 4L4 7l2 4v9h12v-9l2-4-4-3a4 4 0 0 1-8 0z"/><path d="M12 8v12"/>',
  boots: '<path d="M6 3h5v9l4 3v4H5v-4l1-2z"/><path d="M14 8h4v6l3 2.5V20h-8v-3.5L14 14z"/><path d="M5 19h10M13 19h8"/>',
  potion: '<path d="M10 3h4M11 3v5l-4 6a4 4 0 0 0 3 6h4a4 4 0 0 0 3-6l-4-6V3"/><path d="M8 15h8"/>',
  manual: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
  gem: '<path d="M7 4h10l3 5-8 11L4 9z"/><path d="M4 9h16M12 20L8 9l2-5M12 20l4-11-2-5"/>',
  stone: '<path d="M6 18l-2-6 5-7h7l4 6-3 7z"/><path d="M9 5l3 6 4-5M12 11v7"/>',
  quest: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  bounty: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  map: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.5"/>',
  carriage: '<circle cx="7" cy="18" r="3"/><circle cx="17" cy="18" r="3"/><path d="M4 15V8h13l3 7M4 11h14M17 8l2-3h2"/>',
  party: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5"/><circle cx="17" cy="9" r="2.8"/><path d="M16 14.7c2.8.2 5 2 5 5.3"/>',
  settings: '<path d="M10.2 3h3.6l.5 2.7 2.5-1.1 2.5 2.5-1.1 2.5 2.7.5v3.6l-2.7.5 1.1 2.5-2.5 2.5-2.5-1.1-.5 2.7h-3.6l-.5-2.7-2.5 1.1-2.5-2.5 1.1-2.5-2.7-.5V7.1l2.7-.5-1.1-2.5 2.5-2.5 2.5 1.1z"/><circle cx="12" cy="12" r="3.1"/>',
  craft: '<path d="M13.5 3.5l7 7-3.5 3.5-7-7z" fill="currentColor" stroke="none"/><path d="M11 9L3.5 16.5a2.1 2.1 0 0 0 3 3L14 12"/>',
  skills: '<path d="M4 4l9 9M20 4l-9 9"/><path d="M4 4l3.5.5L7 8zM20 4l-3.5.5L17 8z" fill="currentColor" stroke="none"/><path d="M13 13l4.5 4.5M11 13l-4.5 4.5M15 20.5l2.5-2.5M9 20.5L6.5 18"/>',
  char: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2M9 13h6"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5c.6-1 4.4-1 5 0 .5 1-.8 1.7-2.5 2s-3 1-2.5 2c.6 1 4.4 1 5 0"/>',
  exp: '<path d="M12 3l2.7 5.6 6.1.8-4.4 4.2 1.1 6L12 16.7 6.5 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
  heart: '<path d="M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  drop: '<path d="M12 3c3 4.5 6 8 6 11.5A6 6 0 0 1 6 14.5C6 11 9 7.5 12 3z"/>',
  atk: '<path d="M5 4l11 11M19 4L8 15"/><path d="M4 16l4 4M20 16l-4 4M14 5l5-1-1 5M10 5L5 4l1 5"/>',
  speed: '<path d="M3 8h10a3 3 0 1 0-3-3M2 12h14a3 3 0 1 1-3 3M4 16h7"/>',
  crit: '<circle cx="12" cy="12" r="7"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
  orb: '<circle cx="12" cy="12" r="8"/><path d="M12 4a12 12 0 0 1 0 16M4 12h16"/>',
  str: '<path d="M6 20V9a3 3 0 0 1 6 0v2h3a3 3 0 0 1 3 3v6"/><path d="M6 20h12"/>',
  agi: '<path d="M20 4c-6.5 0-12.5 4.5-14.5 12.5L4 21l4.5-1.5C16.5 17.5 20 11 20 4z"/><path d="M6.5 17.5C9.5 12.5 13.5 8.5 18.5 6"/>',
  mind: '<path d="M12 20c-5 0-8-3-8-7 3 0 5 1 6 3-1-4 0-8 2-11 2 3 3 7 2 11 1-2 3-3 6-3 0 4-3 7-8 7z"/>',
  lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/><circle cx="12" cy="15.5" r="1.4" fill="currentColor"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  x: '<path d="M5 5l14 14M19 5L5 19"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  sell: '<circle cx="12" cy="12" r="8.5"/><path d="M8 15l8-6M8.5 9h.01M15.5 15h.01"/>',
  swap: '<path d="M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4"/>',
  boss: '<path d="M4 18l-1-9 5 4 4-7 4 7 5-4-1 9z"/><path d="M4 21h16"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10M10 20v-6h4v6"/>',
  tree: '<path d="M12 3l5 7h-3l4 6H6l4-6H7z"/><path d="M12 16v5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2"/>',
  exam: '<path d="M5 21V4"/><path d="M5 5h12l-2.5 3.5L17 12H5"/>',
  formation: '<circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="12" r="2.4"/><circle cx="19" cy="12" r="2.4"/><circle cx="12" cy="19" r="2.4"/><path d="M10 6.5L6.5 10M14 6.5L17.5 10M6.5 14L10 17.5M17.5 14L14 17.5"/>',
  heal: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
  nav: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5L13 13l-4.5 2.5L11 11z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  flag: '<path d="M6 21V4"/><path d="M6 5c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',
  tower: '<path d="M8 21V8M16 21V8M8 8h8M6 8V4h3v2h6V4h3v4M10 21v-5a2 2 0 0 1 4 0v5"/>',
  pk: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 9l6 6M15 9l-6 6"/>',
  wash: '<path d="M12 3c3 4.5 6 8 6 11.5A6 6 0 0 1 6 14.5C6 11 9 7.5 12 3z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  luck: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  monster: '<circle cx="12" cy="13" r="7"/><path d="M7 8L5 4l4 2M17 8l2-4-4 2"/><circle cx="9.5" cy="12" r="1" fill="currentColor"/><circle cx="14.5" cy="12" r="1" fill="currentColor"/><path d="M9 16.5c1 1 5 1 6 0"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  sort: '<path d="M7 4v13M4 14l3 3 3-3M17 20V7M14 10l3-3 3 3"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  sound: '<path d="M4 10v4h3l5 4V6l-5 4z"/><path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10"/>',
  vib: '<rect x="9" y="3" width="6" height="18" rx="2"/><path d="M4 8v8M20 8v8M6.5 10v4M17.5 10v4"/>',
  quality: '<path d="M12 3l2.7 5.6 6.1.8-4.4 4.2 1.1 6L12 16.7 6.5 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
  save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  hand: '<path d="M8 12V6a1.8 1.8 0 0 1 3.6 0V5a1.8 1.8 0 0 1 3.6 0v1a1.8 1.8 0 0 1 3.6 1.2V14a7 7 0 0 1-7 7h-.6A7 7 0 0 1 5 15.4V10a1.8 1.8 0 0 1 3-1.4z"/>',
  zoom: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5M11 8.5v5M8.5 11h5"/>',
  ui: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M8 10v9"/>',
  joy: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/>',
  auto: '<path d="M12 4a8 8 0 1 1-7.4 5"/><path d="M4 4v5h5"/>',
  bolt: '<path d="M13 2L4.5 13.5H10L9 22l8.5-11.5H12z" fill="currentColor" stroke="none"/>',
  head: '<path d="M4 15a8 8 0 0 1 16 0"/><path d="M2.5 15h19M9 8.5a3.5 3.5 0 0 1 6 0"/><path d="M12 5V3"/>',
  trinket: '<circle cx="12" cy="15" r="5.5"/><path d="M12 3v4M8.5 5.5L12 9.5l3.5-4"/><circle cx="12" cy="15" r="1.6" fill="currentColor" stroke="none"/>'
};
function mxIcon(name, cls) {
  return '<span class="mxIco' + (cls ? " " + cls : "") + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    ((typeof MX_PATHS !== "undefined" && MX_PATHS && (MX_PATHS[name] || MX_PATHS.orb)) || "") + "</svg></span>";
}
function mxChip(icon, text, cls) {
  return '<span class="mxChip' + (cls ? " " + cls : "") + '">' + mxIcon(icon) + escapeHtml(text) + "</span>";
}
function mxKvRows(rows) {
  return '<div class="mxKvRows">' + rows.filter(Boolean).map(function (r) {
    return '<div class="mxKvRow"><span class="k">' + r[0] + '</span><span class="v">' + r[1] + "</span></div>";
  }).join("") + "</div>";
}
function mxHead(icon, title, chipsHtml) {
  return '<div class="mxHead"><div class="mxTitle">' + mxIcon(icon) + escapeHtml(title) + "</div>" +
    (chipsHtml || "") + "</div>";
}
function mxGearIconName(def) {
  if (!def) return "bag";
  if (def.slot === "weapon") return def.wtype || "blade";
  if (def.slot === "head") return "head";
  if (def.slot === "trinket") return "trinket";
  return def.slot === "armor" ? "armor" : "boots";
}
function mxMatIconName(id) {
  var m = MAT_DEFS[id];
  if (!m) return "stone";
  if (m.kind === "enh") return "stone";
  if (m.kind === "combine") return "gem";
  if (m.kind === "luck") return "luck";
  return id === "jade_shard" ? "gem" : "stone";
}
function mxSockDots(g) {
  if (!g || !g.sockets) return "";
  return '<span class="mxSockDots">' + g.sockets.map(function (sid) {
    return '<i class="' + (sid ? "on" : "") + '"></i>';
  }).join("") + "</span>";
}
function mxGearKeyStat(g) {
  var def = GEAR_DEFS[g.def];
  if (def.slot === "weapon") return "攻擊 +" + Math.round(gearStatValue(g, "atk"));
  if (def.slot === "armor") return "防禦 +" + Math.round(gearStatValue(g, "def")) +
    (gearStatValue(g, "hp") ? " · 生命 +" + Math.round(gearStatValue(g, "hp")) : "");
  if (def.slot === "head") return "護體 +" + Math.round(gearStatValue(g, "shield")) +
    " · 內力 +" + Math.round(gearStatValue(g, "mp"));
  if (def.slot === "trinket") return "會心 +" + Math.round(gearStatValue(g, "crit") * 1000) / 10 +
    "% · 五行 +" + Math.round(gearStatValue(g, "elem") * 1000) / 10 + "%";
  return "移速 +" + Math.round(gearStatValue(g, "speed") * 100) + "%" +
    (gearStatValue(g, "def") ? " · 防禦 +" + Math.round(gearStatValue(g, "def")) : "");
}
function mxWeaponSvg(wt, col, glow) {
  var s = 'stroke="' + col + '" stroke-width="5" stroke-linecap="round" fill="none" ' +
    (glow ? 'style="filter:drop-shadow(0 0 6px ' + glow + ')"' : "");
  if (wt === "sword") return '<path d="M148 138 L186 78" ' + s + '/><path d="M186 78 l8-14 -4 16z" fill="' + col + '"/><path d="M140 130 l14 14" stroke="#d9a441" stroke-width="6" stroke-linecap="round"/>';
  if (wt === "spear") return '<path d="M138 168 L182 52" stroke="#8a6a42" stroke-width="5" stroke-linecap="round"/><path d="M182 52 l10-20 2 22z" fill="' + col + '" ' + (glow ? 'style="filter:drop-shadow(0 0 6px ' + glow + ')"' : "") + "/>";
  if (wt === "fist") return '<circle cx="152" cy="140" r="15" fill="' + col + '" stroke="#2b2118" stroke-width="3"/>';
  if (wt === "bow") return '<path d="M150 74 C182 104 182 150 150 182" ' + s + '/><path d="M150 74 L150 182" stroke="#f6ecd2" stroke-width="2.5"/><path d="M118 128 L168 128" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/><path d="M168 128 l-12-5 2 5-2 5z" fill="#d9a441"/>';
  if (wt === "dart") return '<path d="M138 128 h30 l-4 30 h-22z" fill="' + col + '" stroke="#2b2118" stroke-width="3"/><path d="M168 96 l3 9 9-3-7 7 7 7-9-3-3 9-3-9-9 3 7-7-7-7 9 3z" fill="#d9c25a"/>';
  return '<path d="M192 52 L152 132 L160 142 C176 118 188 86 192 52z" fill="' + col + '" ' +
    (glow ? 'style="filter:drop-shadow(0 0 6px ' + glow + ')"' : "") +
    '/><path d="M144 130 l16 16" stroke="#d9a441" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M150 140 L138 158" stroke="#5d4a3a" stroke-width="8" stroke-linecap="round"/>';
}
function mxHeadSvg(head) {
  var c = head.color, q = head.q;
  if (head.look === "douli")
    return '<path d="M52 34 Q100 2 148 34 L138 40 Q100 22 62 40z" fill="' + c +
      '" stroke="' + q + '" stroke-width="3"/>';
  if (head.look === "fur")
    return '<path d="M66 40 a34 30 0 0 1 68 0 l-4 12 h-60z" fill="' + c +
      '" stroke="' + q + '" stroke-width="3"/><rect x="62" y="46" width="76" height="9" rx="4" fill="' + q + '"/>';
  if (head.look === "zan")
    return '<path d="M84 12 L128 2" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="130" cy="2" r="7" fill="' + q + '" style="filter:drop-shadow(0 0 5px ' + q + ')"/>';
  if (head.look === "band")
    return '<path d="M68 34 a32 28 0 0 1 64 0 l-3 9 h-58z" fill="' + c + '"/>' +
      '<circle cx="100" cy="24" r="7" fill="' + q + '" style="filter:drop-shadow(0 0 5px ' + q + ')"/>';
  if (head.look === "futou")
    return '<path d="M70 38 a30 28 0 0 1 60 0z" fill="' + c + '" stroke="' + q + '" stroke-width="3"/>' +
      '<path d="M74 30 L52 14 M126 30 L148 14" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>';
  if (head.look === "crown")
    return '<path d="M72 36 L78 12 L92 26 L100 6 L108 26 L122 12 L128 36z" fill="' + c +
      '" stroke="' + q + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="30" r="5" fill="' + q + '"/>';
  return '<path d="M68 38 a32 28 0 0 1 64 0 l-4 8 h-56z" fill="' + c +
    '" stroke="' + q + '" stroke-width="2.5"/><path d="M128 40 l14 16 M128 40 l4 20" stroke="' + c +
    '" stroke-width="6" stroke-linecap="round"/>';
}
function mxFigure(robe, sash, hair, wt, qColor, plus, opts) {
  opts = opts || {};
  var glow = plus >= 4 ? qColor : null;
  var f = (typeof factionDef === "function" && char) ? factionDef() : null;
  var auraKind = opts.aura || (f ? (f.name === "極魔" ? "jimo" : "huajing") : null);
  var aura = "";
  if (auraKind) {
    var ac = auraKind === "jimo" ? ["#e5484d", "#17141c", "rgba(229,72,77,.55)"]
      : auraKind === "huajing" ? ["#f2d16b", "#fff7e0", "rgba(242,209,107,.6)"]
      : ["rgba(217,164,65,.55)", "rgba(242,209,107,.35)", "rgba(217,164,65,.3)"];
    aura = '<ellipse cx="100" cy="140" rx="82" ry="122" fill="none" stroke="' + ac[0] +
      '" stroke-width="5" opacity=".8" style="filter:drop-shadow(0 0 12px ' + ac[2] + ')"/>' +
      '<ellipse cx="100" cy="140" rx="70" ry="110" fill="none" stroke="' + ac[1] +
      '" stroke-width="3" opacity=".75"/>' +
      '<ellipse cx="100" cy="248" rx="64" ry="11" fill="none" stroke="' + ac[0] +
      '" stroke-width="3.5" opacity=".85" style="filter:drop-shadow(0 0 8px ' + ac[2] + ')"/>' +
      '<circle cx="34" cy="92" r="3" fill="' + ac[0] + '" opacity=".8"/>' +
      '<circle cx="166" cy="76" r="2.6" fill="' + ac[0] + '" opacity=".8"/>' +
      '<circle cx="158" cy="196" r="3.2" fill="' + ac[0] + '" opacity=".65"/>' +
      '<circle cx="42" cy="210" r="2.4" fill="' + ac[0] + '" opacity=".65"/>';
  }
  var armorQ = opts.armorQ || null, shoesQ = opts.shoesQ || null;
  var trim = armorQ || sash, shoeFill = shoesQ || "#2b2118";
  return '<svg viewBox="0 0 200 264" role="img" aria-label="角色形象">' + aura +
    '<ellipse cx="100" cy="250" rx="58" ry="10" fill="rgba(0,0,0,.35)"/>' +
    '<path d="M76 194 h20 v44 h-20zM104 194 h20 v44 h-20z" fill="#3a3a44"/>' +
    '<path d="M68 236 h34 v12 h-36zM100 236 h34 v12 h-36z" fill="' + shoeFill + '"/>' +
    '<path d="M68 236 h34 v4 h-34zM100 236 h34 v4 h-34z" fill="rgba(0,0,0,.28)"/>' +
    '<path d="M66 82 L42 150 L60 160 L72 114z" fill="' + robe + '"/>' +
    '<path d="M134 82 L154 136 L138 148 L128 114z" fill="' + robe + '"/>' +
    '<path d="M42 150 L60 160 L57 168 L40 158z" fill="' + trim + '"/>' +
    '<path d="M154 136 L138 148 L141 156 L156 144z" fill="' + trim + '"/>' +
    '<circle cx="53" cy="163" r="9.5" fill="#f6cf9f"/><circle cx="146" cy="145" r="10" fill="#f6cf9f"/>' +
    '<path d="M66 76 L134 76 L148 204 L52 204z" fill="' + robe + '"/>' +
    (opts.setFx && opts.setFx.count >= 2 ? mx16FigurePattern(opts.setFx) : "") +
    '<path d="M108 76 L134 76 L148 204 L118 204z" fill="rgba(0,0,0,.16)"/>' +
    (armorQ ? '<path d="M78 84 L122 84 L128 126 L72 126z" fill="' + armorQ + '" opacity=".38"/>' +
      '<path d="M66 76 L84 70 L86 84 L68 90zM134 76 L116 70 L114 84 L132 90z" fill="' + armorQ + '" opacity=".75"/>' : "") +
    '<path d="M80 74 L100 100 L120 74 L109 70 L100 85 L91 70z" fill="#f6ecd2"/>' +
    '<path d="M80 74 L100 100 L120 74" fill="none" stroke="' + trim + '" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect x="60" y="128" width="80" height="15" fill="' + sash + '"/>' +
    '<rect x="92" y="130" width="16" height="11" rx="2" fill="' + trim + '" stroke="rgba(0,0,0,.35)"/>' +
    '<rect x="118" y="143" width="13" height="30" fill="' + sash + '"/>' +
    '<path d="M54 196 L146 196 L148 204 L52 204z" fill="' + trim + '" opacity=".85"/>' +
    '<circle cx="100" cy="44" r="31" fill="' + hair + '"/>' +
    '<circle cx="100" cy="51" r="26" fill="#f6cf9f"/>' +
    '<path d="M73 48 a27 27 0 0 1 54 0 l-5-5 q-22-12-44 0z" fill="' + hair + '"/>' +
    '<rect x="69" y="44" width="10" height="38" rx="5" fill="' + hair + '"/><rect x="121" y="44" width="10" height="38" rx="5" fill="' + hair + '"/>' +
    '<circle cx="100" cy="15" r="11" fill="' + hair + '"/><rect x="87" y="20" width="26" height="5" fill="#d9a441"/>' +
    (opts.head ? mxHeadSvg(opts.head) : "") +
    (opts.trinket ? '<circle cx="124" cy="150" r="7" fill="' + opts.trinket.color +
      '" stroke="' + opts.trinket.q + '" stroke-width="3" style="filter:drop-shadow(0 0 6px ' +
      opts.trinket.q + ')"/><path d="M118 128 L124 143" stroke="#d9a441" stroke-width="3"/>' : "") +
    '<circle cx="90" cy="53" r="3.2" fill="#2b2118"/><circle cx="110" cy="53" r="3.2" fill="#2b2118"/>' +
    '<path d="M93 64 q7 5 14 0" stroke="#2b2118" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
    mxWeaponSvg(wt || "blade", qColor || "#c9c9c9", glow) + "</svg>";
}
function mxPortrait(robe, sash, hair, wt) {
  return '<span class="mxPortrait" aria-hidden="true">' + mxFigure(robe, sash, hair || "#241a12", wt, "#d9c25a", 0) + "</span>";
}
// batch3b-19：隊友卡頭像用表情條平靜圓形大頭像（同人物誌一致）；
// 表情定義未就緒／冇圖就退回舊 SVG 肖像，唔好爆版。
function mxCompFace(def) {
  if (def && typeof MX_EXPR_DEFS !== "undefined" && MX_EXPR_DEFS[def.id] &&
      typeof mxExprHtml === "function")
    return mxExprHtml(def.id, "平靜", "mxExprCard");
  return mxPortrait(def.robe, def.sash, "#241a12", def.weapon);
}
var mxSlotSel = "weapon", mxEqModalSlot = null, mxBagSel = null, mxQuestTab = "main", mxBountyFilter = "all";
var mxSkillGrp = null, mxSkillSel = null, mxMapSel = null;

// ---- 角色：大人物紙娃娃 + 部位槽 + 屬性 ----
function mxSlotCard(slot, lab, cls) {
  var g = equippedGear(char, slot);
  if (!g) {
    return '<button class="mxSlot ' + cls + (mxSlotSel === slot ? " sel" : "") + '" type="button" data-mxslotsel="' + slot +
      '" aria-pressed="' + String(mxSlotSel === slot) + '" aria-label="' + lab + '：未裝備">' +
      (mxSlotSel === slot ? '<span class="mxSelTag">查看中</span>' : "") +
      '<span class="mxSlotIco" style="background:#5a4630">' +
      mxIcon(slot === "weapon" ? "blade" : slot === "armor" ? "armor" : slot === "head" ? "head" : slot === "trinket" ? "trinket" : "boots") + '</span>' +
      '<span class="mxSlotMain"><span class="mxSlotLab">' + lab.split(" · ")[0] + '</span>' +
      '<span class="mxSlotName" style="color:var(--dim)">未裝備</span>' +
      '<span class="mxSlotMeta">撳嚟揀裝備</span></span></button>';
  }
  var def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
  var qCol = cls.indexOf("mxEqTile33") >= 0 ? (q.bright || q.color) : q.color;
  return '<button class="mxSlot ' + cls + (mxSlotSel === slot ? " sel" : "") + '" type="button" data-mxslotsel="' + slot +
    '" style="--mxq:' + q.color + '" aria-pressed="' + String(mxSlotSel === slot) + '" aria-label="' + lab + "：" + escapeHtml(gearDisplayName(g)) + '">' +
    (mxSlotSel === slot ? '<span class="mxSelTag">查看中</span>' : "") +
    '<span class="mxSlotIco" style="background:' + def.color + ";border-color:" + q.color + '">' +
    gearIconHtml(gearDefId(def), def) + '</span>' +
    '<span class="mxSlotMain"><span class="mxSlotLab">' + lab.split(" · ")[0] +
    ' · <span style="color:' + qCol + '">' + q.name + "裝</span></span>" +
    '<span class="mxSlotName" style="color:' + qCol + '"><span class="nm">' + escapeHtml(def.name) + "</span>" +
    gearLvTagHtml(def) +
    ((g.plus || 0) > 0 ? '<span class="mxPlusBadge" style="color:' + plusColor(g.plus) + '">+' + g.plus + "</span>" : "") + "</span>" +
    '<span class="mxSlotMeta"><span>' + mxGearKeyStatShort(g) + '</span>' + mxSockDots(g) +
    "</span></span></button>";
}
function mxCharHtml(d) {
  var robe = ROBES[char.robe], hair = HAIRS[char.hair];
  var wg = equippedGear(char, "weapon");
  var wq = wg ? QUALITY_DEFS[gearQuality(wg)].color : "#c9c9c9";
  var html = mxHead("char", "角色 · 裝備",
    mxChip("coin", char.silver + " 文") + mxChip("exp", "技能點 " + char.skillPoints) +
    (char.points > 0 ? mxChip("plus", char.points + " 點未加", "red") : "") +
    mxChip("luck", "氣運 " + Math.floor(char.luck.val) + "（+" + luckBonusPct(char) + "%）"));
  html += '<div class="mxCharGrid"><div class="mxDoll">' +
    '<div class="mxDollName"><b>' + escapeHtml(char.name) + "</b><span>Lv." + char.level + " · " +
    WEAPON_TYPES[currentWeaponType(char)].name + "</span></div>" +
    '<div class="mxFigure">' + mxFigure(robe.robe, robe.sash, hair, currentWeaponType(char), wq, wg ? (wg.plus || 0) : 0) + "</div>" +
    mxSlotCard("head", "頭飾 · 頭", "mxSlotHead") +
    mxSlotCard("armor", "衣甲 · 身軀", "mxSlotArmor") +
    mxSlotCard("weapon", "武器 · 手", "mxSlotWeapon") +
    mxSlotCard("trinket", "飾物 · 腰", "mxSlotAcc") +
    mxSlotCard("shoes", "鞋 · 腳", "mxSlotShoes") + "</div>";
  // 中欄：選中部位詳情 + 替換
  var slot = mxSlotSel, slotLab = MX15_SLOT_NAME[slot] || "武器";
  var cur = equippedGear(char, slot);
  html += '<div><div class="mxSecT" style="margin-top:0">' + mxIcon(slot === "weapon" ? currentWeaponType(char) : slot === "armor" ? "armor" : "boots") +
    slotLab + "部位</div>";
  if (cur) {
    var cdef = GEAR_DEFS[cur.def], cq = QUALITY_DEFS[gearQuality(cur)];
    html += '<div class="mxCard"><div class="mxDetailBig"><span class="mxDetailIco" style="background:' + cdef.color +
      ";border-color:" + cq.color + '">' + gearIconHtml(gearDefId(cdef), cdef) +
      ((cur.plus || 0) > 0 ? '<span class="plusTag" style="position:absolute;right:calc(var(--u)*-7px);top:calc(var(--u)*-9px);font-weight:900;color:' +
        plusColor(cur.plus) + '">+' + cur.plus + "</span>" : "") + "</span>" +
      '<div style="min-width:0"><div style="font-weight:900;font-size:calc(var(--u)*13px);color:' + cq.color + '">' +
      escapeHtml(gearDisplayName(cur)) + '</div><div class="mxNote">' + gearDescFull(cur) + "</div>" +
      '<div style="margin-top:calc(var(--u)*2px)">' + mxSockDots(cur) + "</div></div></div>" +
      '<div style="display:flex;gap:calc(var(--u)*5px);margin-top:calc(var(--u)*7px);flex-wrap:wrap">' +
      '<button class="mxBtn" type="button" data-unequip="' + cur.uid + '">' + mxIcon("swap") + "卸下</button>" +
      '<button class="mxBtn" type="button" data-mxcraftopen="1">' + mxIcon("craft") + "打造</button>" +
      '<button class="mxBtn" type="button" disabled title="先卸下先賣得">' + mxIcon("sell") + "賣 " + gearSellValue(cur) + "</button></div></div>";
  } else {
    html += '<div class="mxCard mxEmpty">' + slotLab + "未裝備，喺下面揀一件著上。</div>";
  }
  var alts = char.gear.filter(function (g) {
    return GEAR_DEFS[g.def].slot === slot && (!cur || g.uid !== cur.uid);
  }).sort(function (a, b) { return gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0); });
  html += '<div class="mxSecT">' + mxIcon("bag") + "背包替換（" + alts.length + "）</div>";
  if (!alts.length) html += '<div class="mxEmpty">背包冇其他' + slotLab + "。打怪跌裝、商店買，或者去打造。</div>";
  alts.forEach(function (g) {
    var def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
    if (craftTab === "enhance") center += '<div class="mxCraftSockLine">強化 +' + (g.plus || 0) +
      ((g.plus || 0) >= 10 ? " 已滿級" : " → +" + ((g.plus || 0) + 1)) + "</div>";
    if (craftTab === "decompose") center += '<div class="mxCraftSockLine">' +
      (gearQuality(g) === "purple" || (g.plus || 0) >= 1 ? "⚠️ 高價值裝備，分解冇得返轉頭" : "分解產出睇右邊") + "</div>";
    var cmp = gearCompareText(g);
    html += '<div class="mxAltRow"><span class="mxAltIco" style="background:' + def.color + ";border-color:" + q.color + '">' +
      gearIconHtml(gearDefId(def), def) + '</span><span class="mxAltMain"><span class="mxAltName" style="color:' + q.color + '">' +
      escapeHtml(gearDisplayName(g)) + '</span><span class="mxAltMeta" style="display:block">' + mxGearKeyStat(g) +
      " · " + q.name + "裝 " + gearLvTagHtml(def) + (cmp ? "<br>" + cmp : "") + "</span></span>" +
      '<button class="mxBtn primary" type="button" data-equip="' + g.uid + '"' +
      (char.level < (def.lv || 1) ? " disabled" : "") + ">裝備</button>" +
      '<button class="mxBtn" type="button" data-sell="' + g.uid + '">' +
      (bagSellArmUid === g.uid ? "確認賣" : "賣 " + gearSellValue(g)) + "</button></div>";
  });
  html += "</div>";
  // 右欄：屬性 + 衍生 + 套裝 + 熟練
  html += '<div><div class="mxSecT" style="margin-top:0">' + mxIcon("exp") + "經驗 " + char.exp + " / " + expNeed(char.level) + "</div>" +
    '<div class="mxBar exp"><i style="width:' + Math.min(100, char.exp / expNeed(char.level) * 100) + '%"></i></div>';
  var defs = [["str", "力量", "刀劍槍拳攻擊", "str", "#b03a2e"], ["agi", "敏捷", "弓暗器／攻速", "agi", "#2e7d74"],
    ["vit", "體質", "生命上限", "heart", "#c9557a"], ["mind", "心脈", "內力／護體", "mind", "#4a90c2"]];
  defs.forEach(function (def) {
    html += '<div class="mxAttrRow"><span class="mxAttrIco" style="background:' + def[4] + '">' + mxIcon(def[3]) + "</span>" +
      '<div class="sName">' + def[1] + "<small>" + def[2] + '</small></div><div class="sVal">' + char.stats[def[0]] + "</div>" +
      '<button class="allocBtn" type="button" data-alloc="' + def[0] + '" aria-label="加一點' + def[1] + '"' +
      (char.points > 0 ? "" : " disabled") + ">+</button></div>";
  });
  var crit = Math.round((0.06 + profLv(char, currentWeaponType(char)) * 0.002 + (d.crit || 0)) * 1000) / 10;
  var stats = [["atk", "攻擊", Math.round(d.atk)], ["shield", "防禦", Math.round(d.def)],
    ["heart", "生命", d.maxHp], ["shield", "護體", d.maxSh], ["drop", "內力", d.maxMp],
    ["speed", "移速", Math.round(d.speed * 100) + "%"], ["crit", "會心", crit + "%"],
    ["orb", "五行攻", "+" + Math.round((d.elemBonus || 0) * 1000) / 10 + "%"]];
  html += '<div class="mxSecT">' + mxIcon("atk") + '衍生數值</div><div class="mxStatGrid">' +
    stats.map(function (s) {
      return '<div class="mxStatChip">' + mxIcon(s[0]) + '<span class="k">' + s[1] + '</span><span class="v">' + s[2] + "</span></div>";
    }).join("") + "</div>";
  html += '<div class="mxSecT">' + mxIcon("armor") + "套裝</div>";
  setStatus(char).forEach(function (st) {
    html += '<div class="mxSetRow"><span class="mxSetPips">' +
      [0, 1, 2, 3, 4].map(function (i) { return '<i class="' + (i < st.count ? "on" : "") + '"></i>'; }).join("") +
      '</span><b>' + st.set.name + "</b><span class=\"mxNote\">" + st.count + "/3 · " +
      (st.count >= 2 ? "✓ " : "") + st.set.desc2 + "；" + (st.count >= 3 ? "✓ " : "") + st.set.desc3 + "</span></div>";
  });
  html += '<div class="mxSecT">' + mxIcon(currentWeaponType(char)) + "武器熟練</div>";
  WEAPON_ORDER.forEach(function (wt) {
    var pr = char.weaponProf[wt] || { exp: 0, lv: 1 };
    var isCur = currentWeaponType(char) === wt;
    html += '<div class="mxProfRow">' + mxIcon(wt) + "<span" + (isCur ? ' style="color:var(--gold2);font-weight:900"' : "") + ">" +
      WEAPON_TYPES[wt].name + " Lv." + pr.lv + '</span><span class="mxBar"><i style="width:' +
      Math.min(100, pr.exp / (pr.lv * 120) * 100) + '%"></i></span><span class="mxNote">' + pr.exp + "/" + (pr.lv * 120) + "</span></div>";
  });
  html += '<div class="mxSecT" style="color:#9E2F26">' + mxIcon("pk") + "殺氣 " + Math.floor(char.killQi) + " · 惡名 " + Math.floor(char.infamy) +
    (char.infamy >= 60 ? "（紅名）" : char.infamy >= 20 ? "（黃名）" : "（白名）") + "</div>" +
    '<div style="display:flex;gap:calc(var(--u)*5px);flex-wrap:wrap">' +
    '<button class="mxBtn' + (char.pkMode ? " primary" : "") + '" type="button" data-pk="1"' + (char.pkUnlocked ? "" : " disabled") + ">" +
    mxIcon("pk") + (char.pkMode ? "開紅中 · 收刀" : char.pkUnlocked ? "開紅" : "開紅（第三章學）") + "</button>" +
    '<button class="mxBtn" type="button" data-washname="1"' + (matCount("wash_name") > 0 && char.infamy > 0 ? "" : " disabled") + ">" +
    mxIcon("wash") + "洗名丹 ×" + matCount("wash_name") + "</button>" +
    '<button class="mxBtn" type="button" data-washluck="1"' + (matCount("luck_jade") > 0 ? "" : " disabled") + ">" +
    mxIcon("luck") + "洗玉 ×" + matCount("luck_jade") + "</button></div>" +
    '<div class="mxNote" style="margin-top:calc(var(--u)*4px)">開紅後江湖人唔會自動鎖定，要自己點選目標。比武 ' +
    m6().duel.rank + " 分（" + m6().duel.wins + " 勝 " + m6().duel.losses + " 負）· 隊伍 " +
    (activeParty().length + 1) + "/3 · " + formationDef(m6().formation).name + "</div>";
  html += "</div></div>";
  html += '<div class="mxLegacy">' + m7CharPanelHtml() + "</div>";
  html += '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">配法參考：力刀 5 力 1 體；力槍 4 力 2 體；弓／暗器吃敏捷；內功吃心脈。換武器即換技能頁一招式。</div>';
  return html;
}

// ---- 背包：圖示格 + 詳情 ----
function mxBagItems() {
  var items = [];
  var sorted = char.gear.slice().sort(function (a, b) {
    var aEq = char.equipped[GEAR_DEFS[a.def].slot] === a.uid ? 0 : 1;
    var bEq = char.equipped[GEAR_DEFS[b.def].slot] === b.uid ? 0 : 1;
    if (aEq !== bEq) return aEq - bEq;
    if (bagSort === "quality") return gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0);
    var order = { weapon: 0, armor: 1, shoes: 2, head: 3, trinket: 4 };
    return order[GEAR_DEFS[a.def].slot] - order[GEAR_DEFS[b.def].slot] || gearQuality(b) - gearQuality(a);
  });
  sorted.forEach(function (g) { items.push({ kind: "gear", id: g.uid, g: g }); });
  items.push({ kind: "potion", id: "potion" }, { kind: "potion", id: "mpPotion" });
  SKILL_DEFS.forEach(function (def) {
    var st = skillState(def.id);
    if (st.manual || def.id === "whirl" || def.id === "fury") items.push({ kind: "manual", id: def.id });
  });
  Object.keys(MAT_DEFS).forEach(function (id) {
    if (matCount(id) > 0) items.push({ kind: "mat", id: id });
  });
  return items.filter(function (it) {
    if (bagFilter === "all") return true;
    if (bagFilter === "mat") return it.kind === "mat";
    if (bagFilter === "use") return it.kind === "potion" || it.kind === "manual";
    return it.kind === "gear" && GEAR_DEFS[it.g.def].slot === bagFilter;
  });
}
function mxBagCell(it, selKey) {
  var key = it.kind + ":" + it.id, sel = key === selKey;
  var inner = "";
  if (it.kind === "gear") {
    var g = it.g, def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
    var equipped = char.equipped[def.slot] === g.uid;
    inner = (equipped ? '<span class="mxBadge">已裝備</span>' : "") +
      '<span class="mxCellIco" style="background:' + def.color + '">' + gearIconHtml(gearDefId(def), def) + "</span>" +
      '<span class="mxCellTx"><span class="mxCellName" style="color:' + q.color + '">' + escapeHtml(def.name) + "</span>" +
      '<span class="mxCellMeta">' + q.name + "裝 " + gearLvTagHtml(def) + " " + mxSockDots(g) + "</span></span>" +
      ((g.plus || 0) > 0 ? '<span class="mxPlus" style="color:' + plusColor(g.plus) + '">+' + g.plus + "</span>" : "");
    return '<button class="mxCell' + (sel ? " sel" : "") + '" type="button" data-mxbagsel="' + key +
      '" style="border-color:' + q.color +
      (gearQuality(g) >= 2 || gearTierOf(def.lv) >= 3
        ? ";box-shadow:0 0 0 1px " + q.color + ",0 0 calc(var(--u)*8px) " + q.color : "") +
      '" aria-label="' + escapeHtml(gearDisplayName(g)) + '">' + inner + "</button>";
  }
  if (it.kind === "mat") {
    var m = MAT_DEFS[it.id];
    inner = '<span class="mxQty">×' + matCount(it.id) + '</span><span class="mxCellIco" style="background:' + m.color + '">' +
      mxMatIconImg(it.id) + '</span><span class="mxCellTx"><span class="mxCellName">' + m.name + '</span>' +
      '<span class="mxCellMeta">' + (m.kind === "enh" ? "強化石" : m.kind === "combine" ? "組合石" : m.kind === "luck" ? "氣運" : "材料") + "</span></span>";
  } else if (it.kind === "potion") {
    var isMp = it.id === "mpPotion";
    inner = '<span class="mxQty">×' + (isMp ? char.potionsMp : char.potions) + '</span>' +
      '<span class="mxCellIco" style="background:' + (isMp ? "#31556e" : "#b03a2e") + '">' + mxPotionIconImg(isMp) + "</span>" +
      '<span class="mxCellTx"><span class="mxCellName">' + (isMp ? "回氣丹" : "金瘡藥") + '</span><span class="mxCellMeta">藥品</span></span>';
  } else {
    var sdef = skillDef(it.id), st = skillState(it.id);
    inner = '<span class="mxCellIco" style="background:' + sdef.color + '"><span class="glyph">' + sdef.icon + "</span></span>" +
      '<span class="mxCellTx"><span class="mxCellName">《' + escapeHtml(sdef.name) + '》</span>' +
      '<span class="mxCellMeta">' + (st.layer > 0 ? st.layer + " 層" : st.manual ? "0 層 · 未考演武" : "未購買") + "</span></span>";
  }
  return '<button class="mxCell' + (sel ? " sel" : "") + '" type="button" data-mxbagsel="' + key + '">' + inner + "</button>";
}
function mxBagDetail(it) {
  if (!it) return '<div class="mxCard mxEmpty">撳一件物品睇詳情。</div>';
  var html = '<div class="mxCard">';
  if (it.kind === "gear") {
    var g = it.g, def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
    var equipped = char.equipped[def.slot] === g.uid;
    var cmp = gearCompareText(g);
    html += '<div class="mxDetailBig"><span class="mxDetailIco" style="background:' + def.color + ";border-color:" + q.color + '">' +
      gearIconHtml(gearDefId(def), def) + '</span><div style="min-width:0"><div style="font-weight:900;font-size:calc(var(--u)*13px);color:' + q.color + '">' +
      escapeHtml(gearDisplayName(g)) + (equipped ? " · 已裝備" : "") + '</div><div class="mxNote">' + gearDescFull(g) +
      (cmp ? "<br>" + cmp : "") + "</div></div></div>" +
      '<div style="display:flex;gap:calc(var(--u)*5px);margin-top:calc(var(--u)*8px);flex-wrap:wrap">' +
      (equipped
        ? '<button class="mxBtn" type="button" data-unequip="' + g.uid + '">' + mxIcon("swap") + "卸下</button>"
        : '<button class="mxBtn primary" type="button" data-equip="' + g.uid + '"' +
          (char.level < (def.lv || 1) ? " disabled" : "") + ">" + mxIcon("check") + "裝備</button>") +
      '<button class="mxBtn" type="button" data-mxcraftopen="1">' + mxIcon("craft") + "打造</button>" +
      '<button class="mxBtn" type="button" data-sell="' + g.uid + '"' + (equipped ? " disabled" : "") + ">" +
      mxIcon("sell") + (bagSellArmUid === g.uid ? "再撳確認賣" : "賣 " + gearSellValue(g) + " 文") + "</button></div>" +
      (equipped ? '<div class="mxNote" style="margin-top:calc(var(--u)*4px)">著緊嘅裝備要先卸下先賣得。</div>' : "") +
      mxKvRows([
        ["部位", (def.slot === "weapon" ? "武器 · " + WEAPON_TYPES[def.wtype].name : def.slot === "armor" ? "衣甲" : "鞋") +
          " · " + q.name + "裝 Lv." + (def.lv || 1) + "+" + ((g.plus || 0) > 0 ? " · 強化 +" + g.plus : "")],
        ["關鍵屬性", mxGearKeyStat(g)],
        ["鑲槽", (g.sockets || []).filter(Boolean).length + "/" + (g.sockets || []).length +
          ((g.sockets || []).filter(Boolean).length
            ? " · " + g.sockets.filter(Boolean).map(function (sid) {
                return MAT_DEFS[sid].name + " " + STAT_LABELS[MAT_DEFS[sid].stat] + statValText(MAT_DEFS[sid].stat, MAT_DEFS[sid].val);
              }).join("、")
            : " · 未鑲石，去打造組合")],
        setOfDef(g.def) ? ["套裝", setOfDef(g.def).name + "（著 2 件／3 件有加成，角色頁睇）"] : null,
        ["售價", gearSellValue(g) + " 文" + (equipped ? "（先卸下）" : "")]
      ]);
  } else if (it.kind === "mat") {
    var m = MAT_DEFS[it.id];
    html += '<div class="mxDetailBig"><span class="mxDetailIco" style="background:' + m.color + '">' + mxMatIconImg(it.id, "large") +
      '</span><div><div style="font-weight:900;font-size:calc(var(--u)*13px)">' + m.name + " ×" + matCount(it.id) +
      '</div><div class="mxNote">' + m.desc + "</div></div></div>" +
      '<div style="display:flex;gap:calc(var(--u)*5px);margin-top:calc(var(--u)*8px);flex-wrap:wrap">' +
      (it.id === "luck_jade" ? '<button class="mxBtn primary" type="button" data-wash="1">' + mxIcon("luck") + "洗玉加氣運</button>" : "") +
      (m.kind === "enh" || m.kind === "combine" ? '<button class="mxBtn primary" type="button" data-mxcraftopen="1">' + mxIcon("craft") + "去打造</button>" : "") +
      '<button class="mxBtn" type="button" data-sellmat="' + it.id + '">' + mxIcon("sell") + "賣 " + m.sell + " 文</button></div>" +
      mxKvRows([
        ["用途", m.kind === "enh" ? "強化裝備（失敗唔碎裝）" : m.kind === "combine" ? "鑲入裝備槽（失敗碎石）" :
          m.kind === "luck" ? "加氣運，提高打造成功率" : "打造材料"],
        ["持有", matCount(it.id) + " 粒 · 單價 " + m.sell + " 文"]
      ]);
  } else if (it.kind === "potion") {
    var isMp = it.id === "mpPotion";
    html += '<div class="mxDetailBig"><span class="mxDetailIco" style="background:' + (isMp ? "#31556e" : "#b03a2e") + '">' +
      mxPotionIconImg(isMp, "large") + '</span><div><div style="font-weight:900;font-size:calc(var(--u)*13px)">' +
      (isMp ? "回氣丹" : "金瘡藥") + " ×" + (isMp ? char.potionsMp : char.potions) + '</div><div class="mxNote">' +
      (isMp ? "回復內力上限 25%（至少 " + MP_POTION_RESTORE + "；技能格四／E；演武場禁用）" : "回復生命上限 18%（至少 " + POTION_HEAL + "；技能格三／Q；演武場禁用）") +
      '</div></div></div><div style="margin-top:calc(var(--u)*8px)">' +
      '<button class="mxBtn primary" type="button" data-use="' + it.id + '"' +
      ((isMp ? char.potionsMp : char.potions) > 0 && zone !== "arena" ? "" : " disabled") + ">" + mxIcon("potion") + "服用</button></div>" +
      mxKvRows([
        ["回復", isMp ? "內力上限 25%" : "生命上限 18%"],
        ["快捷", isMp ? "技能格四／E" : "技能格三／Q"],
        ["持有", (isMp ? char.potionsMp : char.potions) + " 支 · 演武場禁用"]
      ]);
  } else {
    var sdef = skillDef(it.id), st = skillState(it.id);
    html += '<div class="mxDetailBig"><span class="mxDetailIco" style="background:' + sdef.color +
      ';font-family:var(--serif);font-size:calc(var(--u)*24px);font-weight:900">' + sdef.icon +
      '</span><div><div style="font-weight:900;font-size:calc(var(--u)*13px)">《' + escapeHtml(sdef.name) + '》秘籍</div>' +
      '<div class="mxNote">' + (st.layer > 0 ? "已學 · " + st.layer + " 層，熟練 " + st.exp :
        st.manual ? "已食書 · 0 層，未考演武，放唔出。去蘭州秦教頭考。" :
        "未購買 · " + sdef.price + " 文（Lv." + sdef.lv + "+）") + "<br>" + escapeHtml(sdef.desc) + "</div></div></div>" +
      mxKvRows([
        ["狀態", st.layer > 0 ? "已學 " + st.layer + " 層 · 熟練 " + st.exp : st.manual ? "0 層 · 未考演武" : "未購買"],
        ["下一步", st.layer > 0 ? "招式頁撳「上格」自訂格位" : st.manual ? "換啱武器去蘭州秦教頭考演武" :
          "商店買書（" + sdef.price + " 文）食咗再考演武"]
      ]);
  }
  return html + "</div>";
}
function mxBagHtml() {
  var items = mxBagItems();
  var selKey = mxBagSel;
  var sel = items.filter(function (it) { return it.kind + ":" + it.id === selKey; })[0] || items[0] || null;
  if (sel) selKey = sel.kind + ":" + sel.id;
  var cats = [["all", "全部", "grid"], ["weapon", "武器", currentWeaponType(char)], ["armor", "衣甲", "armor"],
    ["shoes", "鞋", "boots"], ["head", "頭飾", "head"], ["trinket", "飾物", "trinket"],
    ["use", "藥品秘籍", "potion"], ["mat", "材料", "gem"]];
  var html = mxHead("bag", "背包",
    mxChip("coin", char.silver + " 文") + mxChip("armor", "裝備 " + char.gear.length + "/30") +
    mxChip("luck", "氣運 " + Math.floor(char.luck.val)));
  html += '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;align-items:center;margin-bottom:calc(var(--u)*6px)">' +
    '<span class="mxSubTabs">' + cats.map(function (c) {
      return '<button class="mxSubTab" type="button" data-bagfilter="' + c[0] + '" aria-pressed="' +
        String(bagFilter === c[0]) + '">' + mxIcon(c[2]) + c[1] + "</button>";
    }).join("") + "</span>" +
    '<button class="mxSubTab" type="button" data-bagsort="1" aria-pressed="' + String(bagSort === "quality") + '">' +
    mxIcon("sort") + "排序：" + (bagSort === "quality" ? "品質" : "部位") + "</button>";
  var whiteSellable = char.gear.filter(function (g) {
    return gearQuality(g) === 0 && (g.plus || 0) === 0 && char.equipped[GEAR_DEFS[g.def].slot] !== g.uid;
  });
  if (whiteSellable.length) {
    var whiteTotal = whiteSellable.reduce(function (sum, g) { return sum + gearSellValue(g); }, 0);
    html += '<button class="mxSubTab" type="button" data-sellwhite="1" aria-pressed="' + String(bagSellWhiteArm) + '">' +
      mxIcon("sell") + (bagSellWhiteArm ? "再撳確認賣 " + whiteSellable.length + " 件白裝 +" + whiteTotal + " 文"
        : "批量賣白裝 " + whiteSellable.length + " 件 +" + whiteTotal + " 文") + "</button>";
  }
  html += "</div>";
  html += '<div class="mxBagGridWrap"><div>' +
    (items.length ? '<div class="mxGrid">' + items.map(function (it) { return mxBagCell(it, selKey); }).join("") +
      Array(Math.max(0, 21 - items.length)).fill('<div class="mxCell mxCellEmpty" aria-hidden="true">' + mxIcon("grid") + "</div>").join("") + "</div>"
      : '<div class="mxCard mxEmpty">呢類冇物品。打怪有機會跌裝備同石，商店亦有基本裝備賣。</div>') +
    '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">換武器唔會刪舊武器；舊武器留喺背包，隨時撳「裝備」換返。邊框色 = 品質（白／綠／藍／紫）。</div></div>' +
    "<div>" + mxBagDetail(sel) + "</div></div>";
  return html;
}

// ---- 任務：主線英雄卡 + 懸賞卡 + 演武 + 每日 ----
function mxQuestChapter() {
  var t = questText() || "";
  var m = t.match(/第([一二三四五六])章/);
  if (m) return "一二三四五六".indexOf(m[1]) + 1;
  if (t.indexOf("主線") === 0) return 1;
  if (t.indexOf("演武") === 0) return 2;
  if (t.indexOf("懸賞") === 0) return 0;
  return char.quest.stage >= 20 ? 6 : 1;
}
function mxBountyLv(b) { var m = String(b.lv).match(/(\d+)/); return m ? Number(m[1]) : 1; }
function mxBountyZone(b) { return b.zone || "wild"; }
function mxBountyIsBoss(b) {
  var mt = MONSTER_TYPES[b.type];
  return !!(mt && mt.boss) || b.need === 1;
}
function mxBountyCard(b) {
  var active = char.bounty.activeId === b.id;
  var done = char.bounty.completions[b.id] || 0;
  var lv = mxBountyLv(b), boss = mxBountyIsBoss(b);
  var rec = !active && char.level >= lv - 2 && char.level <= lv + 6;
  var mt = MONSTER_TYPES[b.type];
  var el = mt && mt.element && ELEMENTS[mt.element] ? ELEMENTS[mt.element] : null;
  var zoneName = MAP_DEFS[mxBountyZone(b)] ? MAP_DEFS[mxBountyZone(b)].name : mxBountyZone(b);
  var prog = active ? Math.min(char.bounty.progress, b.need) : 0;
  return '<div class="mxBounty' + (active ? " active" : "") + '">' +
    (rec ? '<span class="mxRec">適合等級</span>' : "") +
    '<div class="mxBTop"><span class="mxBIco" style="background:' + (el ? el.color : "#5a4630") + '">' +
    mxIcon(boss ? "boss" : "monster") + "</span>" +
    '<div style="min-width:0"><div class="mxBName">' + escapeHtml(b.name) + '</div>' +
    '<div class="mxBMeta">' + b.lv + " · " + escapeHtml(zoneName) + (boss ? " · 頭目" : "") +
    (el ? " · " + el.name + "屬性" : "") + "</div></div></div>" +
    '<div class="mxBDesc">' + escapeHtml(b.desc) +
    (mt ? "。目標 Lv." + mt.lv + (el ? " · " + el.name + "屬，用" +
      ELEMENTS[["metal","wood","earth","water","fire"].filter(function (k) { return ELEMENTS[k].beats === mt.element; })[0]].name +
      "屬性招式剋佢 +18%" : "") : "") +
    "。交榜另有強化石，另有機會跌合等級頭飾／飾物。</div>" +
    (active ? '<div class="mxBar"><i style="width:' + Math.round(prog / b.need * 100) + '%"></i></div>' : "") +
    '<div class="mxBFoot">' + mxChip("coin", b.silver + " 文") + mxChip("exp", "經驗 " + b.exp) +
    mxChip("skills", "技能點 " + b.skill) +
    '<span class="mxChip ' + (active ? "red" : done ? "green" : "dim") + '">' + mxIcon(active ? "quest" : done ? "check" : "bounty") +
    (active ? (prog >= b.need ? "可交榜 " : "進行中 ") + prog + "/" + b.need : done ? "完成 " + done + " 次" : "去懸賞榜接") +
    "</span></div></div>";
}
function mxQuestHtml() {
  var tabs = [["main", "主線", "quest"], ["bounty", "懸賞", "bounty"], ["exam", "演武", "exam"], ["daily", "每日", "sun"]];
  var activeB = bountyDef(char.bounty.activeId);
  var html = mxHead("quest", "任務",
    mxChip("char", "Lv." + char.level) +
    (activeB ? mxChip("bounty", "懸賞進行中：" + activeB.name, "red") : mxChip("bounty", "未接懸賞", "dim")));
  html += '<div class="mxSubTabs" style="margin-bottom:calc(var(--u)*7px)">' + tabs.map(function (t) {
    return '<button class="mxSubTab" type="button" data-mxquesttab="' + t[0] + '" aria-pressed="' +
      String(mxQuestTab === t[0]) + '">' + mxIcon(t[2]) + t[1] + "</button>";
  }).join("") + "</div>";
  if (mxQuestTab === "bounty") {
    var filters = [["all", "全部"], ["rec", "適合我等級"], ["boss", "頭目"], ["done", "完成過"]];
    html += '<div class="mxSubTabs" style="margin-bottom:calc(var(--u)*8px)">' + filters.map(function (f) {
      return '<button class="mxSubTab" type="button" data-mxbountyfilter="' + f[0] + '" aria-pressed="' +
        String(mxBountyFilter === f[0]) + '">' + f[1] + "</button>";
    }).join("") + '<span class="mxNote" style="align-self:center">去各地安全區懸賞榜接榜，完成交榜即刻可以再接。</span></div>';
    var list = BOUNTY_DEFS.filter(function (b) {
      if (mxBountyFilter === "rec") return char.level >= mxBountyLv(b) - 2 && char.level <= mxBountyLv(b) + 6;
      if (mxBountyFilter === "boss") return mxBountyIsBoss(b);
      if (mxBountyFilter === "done") return (char.bounty.completions[b.id] || 0) > 0;
      return true;
    }).slice().sort(function (a, b) {
      var aa = char.bounty.activeId === a.id ? 0 : 1, bb = char.bounty.activeId === b.id ? 0 : 1;
      return aa - bb || mxBountyLv(a) - mxBountyLv(b);
    });
    html += list.length ? '<div class="mxBountyGrid">' + list.map(mxBountyCard).join("") + "</div>"
      : '<div class="mxCard mxEmpty">呢個篩選暫時冇懸賞。</div>';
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
      (pending.length ? '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap">' +
        pending.map(function (def) { return mxChip("exam", "《" + def.name + "》"); }).join("") +
        '</div><div class="mxNote" style="margin-top:calc(var(--u)*4px)">換啱武器，去蘭州振威武館搵秦教頭考試。演武場唔准食藥。</div>'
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
    html += '<div class="mxBountyGrid" style="grid-template-columns:repeat(2,1fr)">' + rows.map(function (r) {
      return '<div class="mxBounty"><div class="mxBTop"><span class="mxBIco" style="background:' + r.color + '">' + mxIcon(r.icon) +
        '</span><div><div class="mxBName">' + escapeHtml(r.name) + '</div><div class="mxBMeta">' + r.status + " · " +
        r.prog + "/" + r.need + '</div></div></div><div class="mxBar"><i style="width:' +
        Math.round(r.prog / r.need * 100) + '%"></i></div><div class="mxBDesc">' + escapeHtml(r.desc) + "</div></div>";
    }).join("") + "</div>";
    return html;
  }
  // 主線
  var t = questText();
  var chapter = mxQuestChapter();
  var chapterNames = ["第一章", "第二章 · 演武", "第三章 · 西行", "第四章 · 打造", "第五章 · 中原", "第六章 · 黑姬"];
  var objective = t ? t.replace(/^[^：:]+[：:]\s*/, "") : "主線暫時完成。可以接懸賞、練招式層數，或者去演武場挑戰模式。";
  var progM = t ? t.match(/(\d+)\s*\/\s*(\d+)/) : null;
  var mark = (typeof questMarkPos === "function") ? questMarkPos() : null;
  var locName = mark && MAP_DEFS[mark.zone] ? MAP_DEFS[mark.zone].name : zoneDisplayName(zone);
  html += '<div class="mxQuestHero"><div class="mxHeroCard">' +
    '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;margin-bottom:calc(var(--u)*5px)">' +
    mxChip("quest", chapter ? chapterNames[chapter - 1] : "懸賞", "red") + mxChip("map", locName) +
    (progM ? mxChip("bounty", "進度 " + progM[1] + "/" + progM[2]) : "") + "</div>" +
    '<div class="mxHeroObj">' + escapeHtml(objective) + "</div>" +
    (progM ? '<div class="mxBar" style="margin-top:calc(var(--u)*7px)"><i style="width:' +
      Math.round(Number(progM[1]) / Math.max(1, Number(progM[2])) * 100) + '%"></i></div>' : "") +
    '<div class="mxSteps">' +
    '<div class="mxStep"><i>1</i><span>去 ' + escapeHtml(locName) + (mark && mark.zone !== zone ? "（搭馬車或者行邊緣路口）" : "") + "</span></div>" +
    '<div class="mxStep"><i>2</i><span>' + escapeHtml(objective) + (progM ? "（" + progM[1] + "/" + progM[2] + "）" : "") + "</span></div>" +
    '<div class="mxStep"><i>3</i><span>完成後跟住追蹤提示交任務，拎銀兩／經驗／技能點</span></div></div>' +
    '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;margin-top:calc(var(--u)*8px);align-items:center">' +
    '<span class="mxNote">完成獎勵</span>' + mxChip("coin", "銀兩") + mxChip("exp", "經驗") + mxChip("skills", "技能點") +
    (mark ? '<button class="mxBtn primary" type="button" data-mxnav="1">' + mxIcon("nav") + "自動導航前往</button>" : "") +
    '</div><div class="mxHeroIco">' + mxIcon(chapter === 4 ? "craft" : chapter === 2 ? "exam" : "quest") + "</div></div>";
  html += '<div class="mxCard"><div class="mxSecT" style="margin-top:0">' + mxIcon("map") + "江湖進度</div>" +
    '<div class="mxChapterRow">' + chapterNames.map(function (n, i) {
      var cls = chapter && i + 1 < chapter ? " done" : chapter && i + 1 === chapter ? " now" : "";
      return '<div class="mxChapter' + cls + '"><i></i>' + n.split(" ")[0] + "</div>";
    }).join("") + "</div>" +
    '<div class="mxNote" style="margin-top:calc(var(--u)*7px)">路線：蘭州 → 玉門關 → 月牙泉 → 塔爾寺 → 華清池 → 鄭州 → 黃河 → 秦陵 → 龍門 → 莫高窟 → 少林 → 開封 → 泰山 → 白馬寺 → 南戴河。</div>' +
    mxKvRows([["而家", chapter ? chapterNames[chapter - 1] : "懸賞"],
      ["目標地點", locName],
      ["去法", "安全區搭馬車，或者行地圖邊緣路口"]]) + "</div></div>";
  // 其他進行中支線卡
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
  html += '<div class="mxSecT">' + mxIcon("quest") + '其他進行中</div><div class="mxBountyGrid">' +
    side.map(function (s) {
      return '<div class="mxBounty"><div class="mxBTop"><span class="mxBIco" style="background:' + s.color + '">' + mxIcon(s.icon) +
        '</span><div><div class="mxBName">' + escapeHtml(s.name) + '</div><div class="mxBMeta">' + escapeHtml(s.meta) +
        '</div></div></div><div class="mxBDesc">' + escapeHtml(s.desc) + "</div></div>";
    }).join("") + "</div>";
  var dailyQ = ensureDailyCraft();
  html += '<div class="mxSecT">' + mxIcon("sun") + '今日可以做</div>' +
    '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;align-items:center">' +
    '<button class="mxSubTab" type="button" data-mxquesttab="bounty">' + mxIcon("bounty") +
    (activeB ? "懸賞：" + escapeHtml(activeB.name) + " " + Math.min(char.bounty.progress, activeB.need) + "/" + activeB.need : "去接懸賞") + "</button>" +
    '<button class="mxSubTab" type="button" data-mxquesttab="daily">' + mxIcon("craft") +
    "每日打造 " + Math.min(dailyQ.count, 3) + "/3" + (dailyQ.claimed ? " · 已領獎" : "") + "</button>" +
    '<button class="mxSubTab" type="button" data-mxquesttab="exam">' + mxIcon("exam") +
    "演武／試煉塔最佳 " + m7().tower.best + " 層</button>" +
    '<span class="mxNote">撳入去睇詳情同獎勵。</span></div>';
  return html;
}

// ---- 地圖：路線節點 ----
function mxZoneHasBoss(z) {
  var def = MAP_DEFS[z];
  if (def && def.spawns) return def.spawns.some(function (s) { return MONSTER_TYPES[s[0]] && MONSTER_TYPES[s[0]].boss; });
  return BOUNTY_DEFS.some(function (b) { return mxBountyZone(b) === z && mxBountyIsBoss(b); });
}
function mxMapHtml() {
  var sel = mxMapSel && MAP_DEFS[mxMapSel] ? mxMapSel : zone;
  var html = mxHead("map", "地圖 · 練功路線",
    mxChip("map", "而家喺：" + zoneDisplayName(zone), "red") + mxChip("coin", char.silver + " 文") +
    (zone === "mingsha" ? mxChip("sun", "月牙泉晝夜換怪，約 3 分鐘一輪") : ""));
  function mxNodeHtml(z) {
    var def = MAP_DEFS[z], here = zone === z, visited = char.visited.indexOf(z) >= 0;
    var boss = mxZoneHasBoss(z);
    var safeTown = z === "city" || z === "zhengzhou" || z === "kaifeng";
    return '<button class="mxNode' + (here ? " here" : "") + (visited ? " visited" : " unvisited") +
      (safeTown ? " safe" : "") + (boss ? " bossNode" : "") +
      (sel === z ? " sel" : "") + '" type="button" data-mxmapsel="' + z + '" aria-label="' + escapeHtml(def.name) + '">' +
      '<span class="mxNodeDot">' + mxIcon(here ? "char" : safeTown ? "home" : boss ? "boss" : "map") + "</span>" +
      '<span class="mxNodeName">' + escapeHtml(def.name) + '</span><span class="mxNodeLv">' + escapeHtml(def.lv) + "</span>" +
      '<span class="mxNodeTags">' + (def && def.safe ? '<span style="color:#2e7d32">' + mxIcon("home") + "</span>" : "") +
      (z !== "city" ? '<span style="color:#e8b04a">' + mxIcon("tree") + "</span>" : "") +
      (boss ? '<span style="color:#9E2F26">' + mxIcon("boss") + "</span>" : "") + "</span></button>";
  }
  var row1 = ROUTE_ZONES.slice(0, 8), row2 = ROUTE_ZONES.slice(8).reverse();
  html += '<div class="mxMapWrap"><span class="mxMapTurn" aria-hidden="true"></span>' +
    '<div class="mxMapRow">' + row1.map(mxNodeHtml).join("") + "</div>" +
    '<div class="mxMapRow rev">' + row2.map(mxNodeHtml).join("") + "</div></div>";
  html += '<div class="mxLegend"><span class="mxNote">圖例</span>' +
    mxChip("home", "安全城", "green") + mxChip("map", "野外練功") + mxChip("boss", "有頭目", "red") +
    mxChip("char", "而家位置", "red") + '<span class="mxNote">撳節點睇預覽；虛線係練功路線，下行由右至左接落去。</span></div>';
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
    '<div style="min-width:0"><div style="font-weight:900;font-size:calc(var(--u)*13px)">' +
    escapeHtml(sdef.name) + (here2 ? "（而家喺度）" : char.visited.indexOf(sel) >= 0 ? "" : "（未去過）") + "</div>" +
    '<div class="mxNote">建議 ' + escapeHtml(sdef.lv) +
    (idx < ROUTE_ZONES.length - 1 ? " → 下一站 " + MAP_DEFS[ROUTE_ZONES[idx + 1]].name : " · 路線終點") + "</div>" +
    mxKvRows([
      landmarks.length ? ["地標", landmarks.join("、")] : null,
      monNames.length ? ["怪物", monNames.join("、")] : ["怪物", "安全區，冇怪"],
      services.length ? ["服務", services.join("、")] : null
    ]) + "</div>" +
    '<div style="display:flex;flex-direction:column;gap:calc(var(--u)*4px);align-items:stretch;justify-content:center">' +
    (here2 ? mxChip("check", "已到達", "green")
      : '<button class="mxBtn primary" type="button" data-travel="' + sel + '"' + (canTravel ? "" : " disabled") + ">" +
        mxIcon("carriage") + "馬車 " + cost + " 文</button>") +
    (!here2 && !canTravel ? '<span class="mxNote">' + (zone === "arena" ? "演武場搭唔到馬車" :
      !isSafeHere() ? returnToSafeText() : "銀兩唔夠") + "</span>" : "") +
    "</div></div>";
  html += '<div class="mxSecT">' + mxIcon("orb") + '五行相剋</div><div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;align-items:center">' +
    ["metal", "wood", "earth", "water", "fire"].map(function (e) {
      var el = ELEMENTS[e];
      return '<span class="mxChip" style="border-color:' + el.color + '"><span class="mxElemBadge" style="position:static;background:' +
        el.color + '">' + el.name + "</span>克" + ELEMENTS[el.beats].name + "</span>";
    }).join('<span class="mxNote">→</span>') +
    '<span class="mxNote">剋 +15%，被剋 -10%</span></div>';
  return html;
}

// ---- 招式：武器頁籤 + 卡格 + 詳情 ----
function mxSkillCard(def) {
  var st = skillState(def.id);
  var locked = st.layer === 0;
  var tag = (typeof isTrueSkill === "function" && isTrueSkill(def.id) ? "真招 · " : "") +
    (st.layer > 0 ? st.layer + " 層" : st.manual ? "0 層 · 未考演武" : "未買秘籍");
  var el = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
  return '<div class="mxSkillCard' + (locked ? " locked" : "") + (mxSkillSel === def.id ? " sel" : "") +
    '" data-mxskillsel="' + def.id + '" role="button" aria-label="' + escapeHtml(def.name) + '">' +
    '<div class="mxSKTop"><span class="mxSKIco" style="background:' + def.color + '">' +
    mxIconImg("skill", def.id, "small", "mxCardArt", def.icon) +
    (el ? '<span class="mxElemBadge" style="background:' + el.color + '">' + el.name + "</span>" : "") + "</span>" +
    '<div class="mxSKTx"><div class="mxSKName">' + escapeHtml(skillDisplayName(def)) + '</div>' +
    // fx3-133：未學卡唔出層數點/內力/冷卻/價錢，只出名、圖同狀態
    // fx3-134：卡底亦唔出下一步點學段，點選後詳情先顯示
    (locked ? "" : '<span class="mxPips">' + "●".repeat(Math.min(5, st.layer)) +
      "○".repeat(Math.max(0, 5 - st.layer)) + "</span>") + "</div></div>" +
    '<div class="mxSKChips">' + (locked
      ? mxChip("lock", st.manual ? "未考演武" : "未買秘籍", "dim")
      : mxChip("drop", "內力 " + def.mp) + mxChip("sun", "冷卻 " + def.cd + " 秒") +
        mxChip("check", tag, "green")) + "</div>" +
    "</div>";
}
function mxSkillsHtml() {
  var wt = currentWeaponType(char);
  if (!mxSkillGrp) mxSkillGrp = wt;
  var pr = char.weaponProf[wt] || { exp: 0, lv: 1 };
  var html = mxHead("skills", "招式",
    mxChip(wt, WEAPON_TYPES[wt].name + "熟練 Lv." + pr.lv) + mxChip("exp", "技能點 " + char.skillPoints) +
    mxChip("manual", "秘籍 0 層要考演武"));
  html += '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;align-items:center;margin-bottom:calc(var(--u)*6px)">' +
    '<span class="mxSubTabs">' + WEAPON_ORDER.concat(["internal"]).map(function (grp) {
      var name = grp === "internal" ? "內功" : WEAPON_TYPES[grp].name;
      return '<button class="mxSubTab" type="button" data-mxskillgrp="' + grp + '" aria-pressed="' +
        String(mxSkillGrp === grp) + '">' + mxIcon(grp === "internal" ? "orb" : grp) + name +
        (grp === wt ? " · 使用中" : "") + "</button>";
    }).join("") + "</span></div>";
  html += '<div class="mxCard" style="margin-bottom:calc(var(--u)*6px)"><div class="mxProfRow" style="margin-top:0">' +
    mxIcon(wt) + "<span><b>" + WEAPON_TYPES[wt].name + "普攻三連</b> · " + WEAPON_TYPES[wt].desc +
    '</span><span class="mxBar"><i style="width:' + Math.min(100, pr.exp / (pr.lv * 120) * 100) + '%"></i></span>' +
    '<span class="mxNote">熟練 ' + pr.exp + "/" + (pr.lv * 120) + "</span></div>" +
    '<details class="mxHelp"><summary>▸ 技能格點分頁／點學新招？</summary>' +
    "右邊技能掣分四頁，撳「1/4」切換：頁一而家把武器頭三招加金瘡藥；頁二內功；頁三武器第四、五招；頁四進階內功。" +
    "撳招式卡睇詳情，撳「上格」自訂頁三／四格位。變暗 = 未學：買秘籍係 0 層，考演武先放得出；銀兩嚟自主線、懸賞同打怪。" +
    "打坐（坐）快速回復，移動／攻擊／被打即中斷。</details></div>";
  var groupSkills = SKILL_DEFS.filter(function (def) { return def.weapon === mxSkillGrp; });
  var selDef = skillDef(mxSkillSel);
  if (!selDef || selDef.weapon !== mxSkillGrp) selDef = groupSkills[0] || null;
  html += '<div class="mxSkillWrap"><div class="mxSkillGrid">' + groupSkills.map(mxSkillCard).join("") + "</div><div>";
  if (selDef) {
    var st = skillState(selDef.id), prog = layerProgress(st.layer, st.exp);
    var el2 = selDef.element && ELEMENTS[selDef.element] ? ELEMENTS[selDef.element] : null;
    html += '<div class="mxCard"><div class="mxDetailBig"><span class="mxDetailIco" style="background:' + selDef.color +
      ';font-family:var(--serif);font-size:calc(var(--u)*26px);font-weight:900">' + selDef.icon + "</span>" +
      '<div><div style="font-weight:900;font-size:calc(var(--u)*13px)">' + escapeHtml(skillDisplayName(selDef)) + "</div>" +
      '<div class="mxNote">' + (selDef.weapon === "internal" ? "內功（唔限武器）" : WEAPON_TYPES[selDef.weapon].name + "招") +
      (el2 ? " · " + el2.name + "屬性" : "") + "</div></div></div>" +
      '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">' + escapeHtml(selDef.desc) + "</div>" +
      '<div style="display:flex;gap:calc(var(--u)*3px);flex-wrap:wrap;margin-top:calc(var(--u)*6px)">' +
      mxChip("drop", "內力 " + selDef.mp) + mxChip("sun", "冷卻 " + selDef.cd + " 秒") +
      (st.manual ? mxChip("manual", "秘籍已食") : mxChip("coin", "秘籍 " + selDef.price + " 文 · Lv." + selDef.lv + "+")) + "</div>" +
      mxKvRows([
        selDef.mult ? ["威力", "攻擊 × " + selDef.mult + (selDef.hits && selDef.hits > 1 ? " × " + selDef.hits + " 段" : "") +
          (st.layer >= 1 ? "（" + st.layer + " 層加成 +" + layerBonusText(st.layer) + "）" : "")] : null,
        selDef.range ? ["範圍", selDef.range + (selDef.kind === "aoe" ? " · 周圍群攻" : selDef.kind === "dash" ? " · 突進" : "")] : null,
        ["下一層", st.layer >= 10 ? "已滿 10 層（傷害 +35%）" : st.layer === 0 ? "考演武升 1 層先放得出" :
          "升 " + (st.layer + 1) + " 層威力再 +3.5%（熟練 " + st.exp + "/" + LAYER_EXP_NEED[st.layer] + "）"],
        ["來源", st.layer > 0 ? "秘籍已食 · 已考過 " + st.layer + " 層" :
          st.manual ? "秘籍已食 · 未考：換啱武器去蘭州秦教頭考演武" :
          manualSourceText(selDef.id) + "買《" + selDef.name + "》" + selDef.price + " 文（Lv." + selDef.lv + "+），食咗考演武"]
      ]) +
      '<div class="mxSecT">' + mxIcon("exp") + escapeHtml(prog.text) + '</div><div class="mxBar"><i style="width:' + prog.pct + '%"></i></div>' +
      (st.layer > 0 ? '<div style="margin-top:calc(var(--u)*7px)"><button class="mxBtn primary" type="button" data-assign="' + selDef.id + '">' +
        mxIcon("swap") + assignLabel(selDef.id) + "（逐格輪換）</button></div>"
        : '<div class="mxNote" style="margin-top:calc(var(--u)*6px)">' +
          (st.manual ? "0 層：換啱武器去蘭州秦教頭考演武先放得出。" : "未買秘籍：去" + manualSourceText(selDef.id) + "買書食咗，再考演武。") + "</div>") +
      "</div>";
  }
  html += "</div></div>";
  html += '<div class="mxSecT">' + mxIcon("shield") + '被動</div><div class="mxSkillGrid">' +
    PASSIVE_DEFS.map(function (def) {
      var rank = char.passives[def.id] || 0;
      var cost = rank < 3 ? def.costs[rank] : null;
      return '<div class="mxSkillCard"><div class="mxSKTop"><span class="mxSKIco" style="background:' + def.color + '">' + def.icon +
        '</span><div><div class="mxSKName">' + escapeHtml(def.name) + " " + rank + '/3</div><span class="mxPips">' +
        "●".repeat(rank) + "○".repeat(3 - rank) + '</span></div></div><div class="mxNote">' + escapeHtml(def.desc) + "</div>" +
        (cost == null ? '<button class="mxBtn" type="button" disabled>' + mxIcon("check") + "已滿</button>"
          : '<button class="mxBtn primary" type="button" data-passive="' + def.id + '"' +
            (char.skillPoints >= cost ? "" : " disabled") + ">" + mxIcon("plus") + "升階 " + cost + " 點</button>") + "</div>";
    }).join("") + "</div>";
  html += '<div class="mxLegacy mxLegacyGrid">' + m7SkillsPanelHtml() + "</div>";
  return html;
}

// ---- 隊伍：肖像卡 + 陣法圖 ----
// batch3b-6 三人陣圖：[你, 出戰隊友1, 出戰隊友2]
var MX_FORM_POS = {
  snake: [[50, 12], [50, 50], [50, 88]],
  four: [[50, 50], [16, 50], [84, 50]],
  bagua: [[50, 24], [22, 76], [78, 76]],
  yan: [[50, 18], [18, 72], [82, 72]],
  tiangang: [[50, 78], [24, 26], [76, 26]],
  dizai: [[50, 50], [22, 50], [78, 50]],
  fenghou: [[50, 30], [10, 68], [90, 68]],
  huolin: [[50, 50], [50, 14], [50, 86]]
};
function mxRoleLab(role) { return role === "heal" ? "醫者" : role === "tank" ? "前排" : "輸出"; }
function mxRoleIcon(role) { return role === "heal" ? "heal" : role === "tank" ? "shield" : "atk"; }
function mxPartyHtml() {
  var m = m6(), fs = formationStatus();
  var html = mxHead("party", "隊伍 · 陣法",
    mxChip("party", "出戰 " + (activeParty().length + 1) + "/3 人") +
    mxChip("formation", formationDef(m.formation).name + (fs.active ? "就緒" : ""), fs.active ? "green" : "dim") +
    mxChip("coin", char.silver + " 文"));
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
    (fs.active ? "陣法就緒，全隊撳掣發動。" :
      m.party.length ? "全隊入聚氣圈儲滿，一齊撳掣放陣法技。" : "有隊友先聚到氣。") +
    " 切換陣法冷卻 8 秒。</div>" +
    '<div class="mxFormGrid">' + FORMATION_DEFS.map(function (f) {
      var locked = f.lvReq && char.level < f.lvReq;
      return '<button class="mxFormCard" type="button" data-formation="' + f.id + '" aria-pressed="' +
        String(m.formation === f.id) + '"' + (locked || m.formation === f.id ? " disabled" : "") + ">" +
        '<span class="glyph">' + (typeof mxFormRingSvg === "function" ? mxFormRingSvg(f) : f.icon) + '</span><span class="fname">' + f.name + "</span>" +
        '<span class="fdesc">' + escapeHtml(f.desc) + (locked ? "（未解鎖）" : m.formation === f.id ? " · 使用中" : "") + "</span></button>";
    }).join("") + "</div>" +
    '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap;margin-top:calc(var(--u)*7px);align-items:center">' +
    '<span class="mxNote">隊伍指令</span><span class="mxSubTabs">' +
    [["follow", "跟隨", "party"], ["attack", "攻擊", "atk"], ["stay", "待命", "shield"]].map(function (o) {
      return '<button class="mxSubTab" type="button" data-order="' + o[0] + '" aria-pressed="' +
        String(m.order === o[0]) + '">' + mxIcon(o[2]) + o[1] + "</button>";
    }).join("") + "</span></div>" +
    '<div class="mxNote" style="margin-top:calc(var(--u)*4px)">跟隨：跟實你，怪埋身先還手。攻擊：主動打你嘅目標同附近怪。待命：企定唔郁。醫者治療全隊；隊友倒下返安全區復活。</div>' +
    "</div></div>";
  html += '<div class="mxSecT">' + mxIcon("party") + "隊友（出戰 " + activeParty().length + "/2 · 後備 " + benchParty().length + "）</div>";
  if (!m.party.length) html += '<div class="mxCard mxEmpty">未有隊友。招募一位，有隊友先聚到氣放陣法技。</div>';
  else {
    ensurePartyRuntime();
    html += '<div class="mxCompGrid">' + m.party.map(function (member) {
      var def = companionDef(member.id), rt = partyRuntime.members[member.id];
      var hpPct = rt ? Math.max(0, Math.round(rt.hp / companionMaxHp(member) * 100)) : 100;
      var el = def.element && ELEMENTS[def.element] ? ELEMENTS[def.element] : null;
      return '<div class="mxComp mxMateCard"><div class="mxCompTop">' + mxCompFace(def) +
        '<div style="min-width:0"><div class="mxCompName">' + escapeHtml(def.name) + " Lv." + member.lv + "</div>" +
        '<div class="mxCompMeta">' + mxIcon(mxRoleIcon(def.role)) + " " + mxRoleLab(def.role) + " · " +
        WEAPON_TYPES[def.weapon].name + (el ? " · " + el.name : "") + "<br>" + companionGearName(member) + "</div></div></div>" +
        '<div class="mxBar hp"><i style="width:' + hpPct + '%"></i></div>' +
        '<div class="mxCompMeta">生命 ' + hpPct + "% · " + companionExpText(member) + "</div>" +
        '<button class="mxBtn" type="button" data-dismiss="' + def.id + '">' + mxIcon("x") + "離隊</button></div>";
    }).join("") + "</div>";
  }
  html += '<div class="mxSecT">' + mxIcon("plus") + "招募</div>" + '<div class="mxCompGrid">' +
    COMPANION_DEFS.map(function (def) {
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
        (joined ? '<button class="mxBtn" type="button" disabled>' + mxIcon("check") + "已入隊</button>"
          : '<button class="mxBtn primary" type="button" data-recruit="' + def.id + '"' + (can ? "" : " disabled") + ">" +
            mxIcon("plus") + "招募</button>") + "</div>";
    }).join("") + "</div>";
  html += '<div class="mxSecT">' + mxIcon("atk") + "比武排名</div>" +
    '<div style="display:flex;gap:calc(var(--u)*4px);flex-wrap:wrap">' +
    mxChip("boss", m.duel.rank + " 分") + mxChip("check", m.duel.wins + " 勝 " + m.duel.losses + " 負" +
      (m.duel.streak > 1 ? " · 連勝 " + m.duel.streak : "")) +
    '<span class="mxNote" style="align-self:center">去鄭州比武場雷震或者蘭州比武教頭挑戰，三局兩勝，唔跌裝唔加惡名。</span></div>';
  html += '<div class="mxLegacy">' + m7GuildPanelHtml() + "</div>";
  html += '<div class="mxSecT">' + mxIcon("auto") + '自動輔助（可選）</div><div class="mxCompGrid" style="grid-template-columns:1fr 1fr">' +
    '<div class="mxComp"><div class="mxCompName">' + mxIcon("nav") + ' 自動導航</div><div class="mxCompMeta">自動行去任務目標（城內會繞障礙經南門出城）／怪，先揀任務目標、再揀最近怪。人手鎖定／頭目戰自動讓路，打完恢復；演武、比武、開紅停用，推搖桿即取消。</div>' +
    '<button class="mxBtn' + (settings.autoNav ? " primary" : "") + '" type="button" data-auto="nav">' +
    (settings.autoNav ? "關閉" : "開啟") + "</button></div>" +
    '<div class="mxComp"><div class="mxCompName">' + mxIcon("atk") + ' 自動戰鬥</div><div class="mxCompMeta">野外普通怪自動普攻加放招，先揀任務目標、再揀最近怪；HUD 顯示狀態原因，冇動作會自動重新搜敵。頭目／江湖人讓路，打完自動恢復；隨時推搖桿接管。</div>' +
    '<button class="mxBtn' + (settings.autoBattle ? " primary" : "") + '" type="button" data-auto="battle">' +
    (settings.autoBattle ? "關閉" : "開啟") + "</button></div></div>";
  return html;
}

// ---- 面板主渲染（取代舊文字清單版）----
renderPanel = function () {
  Array.prototype.forEach.call(document.querySelectorAll(".tabBtn"), function (btn) {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-tab") === panelTab));
  });
  var isSettings = panelTab === "settings";
  $("settingsSection").classList.toggle("hidden", !isSettings);
  $("tabContent").classList.toggle("hidden", isSettings);
  if (isSettings || !char) { requestAnimationFrame(updatePanelScrollHint); return; }
  var d = derived(char), html = "";
  if (panelTab === "char") html = mxCharHtml(d);
  else if (panelTab === "bag") html = mxBagHtml();
  else if (panelTab === "skills") html = mxSkillsHtml();
  else if (panelTab === "quest") html = mxQuestHtml();
  else if (panelTab === "map") html = mxMapHtml();
  else if (panelTab === "party") html = mxPartyHtml();
  $("tabContent").innerHTML = html;
  requestAnimationFrame(updatePanelScrollHint);
};

// fx3-42 裝備圖點擊放大（大圖檢視，撳任何位置閂）
function mxGearZoomOpen(defId) {
  var def = GEAR_DEFS[defId]; if (!def) return;
  var el = document.getElementById("mxGearZoom");
  if (!el) {
    el = document.createElement("div"); el.id = "mxGearZoom"; el.className = "hidden";
    el.innerHTML = '<div class="mxGearZoomBox" role="dialog" aria-label="裝備大圖">' +
      '<div class="mxGearZoomImg"></div><div class="mxGearZoomName"></div>' +
      '<div class="mxGearZoomHint">撳任何位置關閉</div></div>';
    document.body.appendChild(el);
    el.addEventListener("click", function () { el.classList.add("hidden"); });
  }
  var q = QUALITY_DEFS[gearQuality({ def: defId, plus: 0 })];
  el.querySelector(".mxGearZoomImg").innerHTML = gearIconHtml(defId, def);
  el.querySelector(".mxGearZoomImg").style.background = def.color;
  el.querySelector(".mxGearZoomImg").style.borderColor = q.color;
  el.querySelector(".mxGearZoomName").textContent = def.name;
  el.querySelector(".mxGearZoomName").style.color = q.color;
  el.classList.remove("hidden"); sfx("click");
}
$("panelBody").addEventListener("click", function (e) {
  if (!char || !e.target.closest) return;
  var gz = e.target.closest("[data-mxgearzoom]");
  if (gz) { mxGearZoomOpen(gz.getAttribute("data-mxgearzoom")); return; }
  var slotBtn = e.target.closest("[data-mxslotsel]");
  if (slotBtn) { mxSlotSel = slotBtn.getAttribute("data-mxslotsel"); mxEqModalSlot = mxSlotSel; sfx("click"); renderPanel(); return; }
  var eqClose = e.target.closest("[data-mxeqclose]");
  if (eqClose && (eqClose === e.target || eqClose.classList.contains("mxEqModalX"))) { mxEqModalSlot = null; sfx("click"); renderPanel(); return; }
  var bagBtn = e.target.closest("[data-mxbagsel]");
  if (bagBtn) { mxBagSel = bagBtn.getAttribute("data-mxbagsel"); bagSellArmUid = null; sfx("click"); renderPanel(); return; }
  var qBtn = e.target.closest("[data-mxquesttab]");
  if (qBtn) { mxQuestTab = qBtn.getAttribute("data-mxquesttab"); panelTab = "quest"; mxScrollReset = true; sfx("click"); renderPanel(); return; }
  var bfBtn = e.target.closest("[data-mxbountyfilter]");
  if (bfBtn) { mxBountyFilter = bfBtn.getAttribute("data-mxbountyfilter"); sfx("click"); renderPanel(); return; }
  var sgBtn = e.target.closest("[data-mxskillgrp]");
  if (sgBtn) { mxSkillGrp = sgBtn.getAttribute("data-mxskillgrp"); mxSkillSel = null; sfx("click"); renderPanel(); return; }
  var skBtn = e.target.closest("[data-mxskillsel]");
  if (skBtn && !e.target.closest("[data-assign]")) {
    mxSkillSel = skBtn.getAttribute("data-mxskillsel"); sfx("click");
    if (!mxSwapDetailOnly(mxSkillsHtml(), ".mxSkillDetail2", "data-mxskillsel", mxSkillSel))
      renderPanel();
    return;
  }
  var psBtn = e.target.closest("[data-mxpassivesel]");
  if (psBtn && !e.target.closest("[data-passive]")) {
    mxPassiveSel = psBtn.getAttribute("data-mxpassivesel"); sfx("click");
    if (!mxSwapDetailOnly(mxSkillsHtml(), ".mxSkillDetail2", "data-mxpassivesel", mxPassiveSel))
      renderPanel();
    return;
  }
  var tsBtn = e.target.closest("[data-mxtruesel]");
  if (tsBtn && !e.target.closest("[data-truemanual],[data-lightness],[data-lighttoggle]")) {
    mxTrueSel = tsBtn.getAttribute("data-mxtruesel"); sfx("click");
    if (!mxSwapDetailOnly(mxSkillsHtml(), ".mxSkillDetail2", "data-mxtruesel", mxTrueSel))
      renderPanel();
    return;
  }
  var mapBtn = e.target.closest("[data-mxmapsel]");
  if (mapBtn && !e.target.closest("[data-travel]")) {
    mxMapSel = mapBtn.getAttribute("data-mxmapsel"); sfx("click"); renderPanel(); return;
  }
  if (e.target.closest("[data-mxcraftopen]")) { mxEqModalSlot = null; sfx("click"); openCraft(); return; }
  if (e.target.closest("[data-mxnav]")) {
    setPanel(false);
    if (typeof mx31StartNav === "function") mx31StartNav();
    return;
  }
});

// ---- 對話／商店：NPC 肖像 + 圖示選項格 ----
function mxNpcStyle(name) {
  var found = null;
  if (typeof npcs !== "undefined") found = npcs.filter(function (n) { return n.name === name; })[0];
  if (!found) {
    Object.keys(MAP_DEFS).forEach(function (z) {
      var def = MAP_DEFS[z];
      (def.npcs || []).forEach(function (n) { if (n.name === name) found = n; });
    });
  }
  if (!found && typeof COMPANION_DEFS !== "undefined")
    found = COMPANION_DEFS.filter(function (c) { return c.name === name; })[0];
  if (found) return { robe: found.robe || "#6e4a2f", sash: found.sash || "#f2d16b",
    wt: found.weapon || "blade" };
  var palette = ["#7a5a34", "#31556e", "#2e7d74", "#8c2b21", "#7a3b6e", "#4a7a3a"];
  var h = 0;
  for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997;
  return { robe: palette[h % palette.length], sash: "#f2d16b", wt: "blade" };
}
function mxNpcRole(name) {
  if (name === "茶館掌櫃") return ["chat", "茶館"];
  if (/鐵匠|匠/.test(name)) return ["craft", "鐵匠 · 打造"];
  if (/商|掌櫃|玉娘|龍娘|蘇婆/.test(name)) return ["bag", "商店"];
  if (/懸賞榜/.test(name)) return ["bounty", "懸賞榜"];
  if (/馬車|船家/.test(name)) return ["carriage", "馬車"];
  if (/演武|教頭/.test(name)) return ["exam", "演武／比武"];
  if (/里正|知府|府尹|驛丞|管事|守/.test(name)) return ["quest", "任務"];
  if (/招募|招賢/.test(name)) return ["party", "招募隊友"];
  if (/幫會/.test(name)) return ["flag", "幫會"];
  if (/塔老/.test(name)) return ["tower", "試煉塔"];
  if (/天機子/.test(name)) return ["orb", "化境／極魔"];
  if (/方丈|僧/.test(name)) return ["mind", "少林"];
  if (/捕快|捕頭/.test(name)) return ["shield", "捕快"];
  return ["chat", "江湖人"];
}
function mxDlgOptIcon(label) {
  if (/金瘡藥/.test(label)) return ["potion", "#b03a2e"];
  if (/回氣丹/.test(label)) return ["drop", "#31556e"];
  if (/秘籍|《/.test(label)) return ["manual", "#7a3b6e"];
  if (/打造/.test(label)) return ["craft", "#c97b2d"];
  if (/懸賞/.test(label)) return ["bounty", "#31556e"];
  if (/馬車|^去/.test(label)) return ["carriage", "#7a4a2f"];
  if (/比武|挑戰/.test(label)) return ["atk", "#8c2b21"];
  if (/演武|考/.test(label)) return ["exam", "#8c2b21"];
  if (/隊伍|招募|入隊/.test(label)) return ["party", "#2e7d74"];
  if (/洗名|洗玉/.test(label)) return ["wash", "#4a90c2"];
  if (/開紅|收刀/.test(label)) return ["pk", "#c0392b"];
  if (/甲|衣|袍/.test(label)) return ["armor", "#31556e"];
  if (/鞋|靴/.test(label)) return ["boots", "#7a4a2f"];
  if (/石|玉/.test(label)) return ["gem", "#4a7a3a"];
  if (/賣/.test(label)) return ["sell", "#8a6a2e"];
  if (/幫會|創幫/.test(label)) return ["flag", "#8c2b21"];
  if (/試煉塔|入塔/.test(label)) return ["tower", "#4a4a5a"];
  if (/化境|極魔|儀式/.test(label)) return ["orb", "#c9a441"];
  if (/換|武器|刀|劍|槍|拳|弓|暗器/.test(label)) {
    var wt = /劍/.test(label) ? "sword" : /槍/.test(label) ? "spear" : /拳/.test(label) ? "fist" :
      /弓/.test(label) ? "bow" : /暗器|鏢/.test(label) ? "dart" : "blade";
    return [wt, "#6e4a2f"];
  }
  if (/離開|告辭|遲啲|唔|取消|返回|走/.test(label)) return ["x", "#5a4630"];
  if (/接任務|交任務|領|確認|開始|繼續|知道|好|打開|進入/.test(label)) return ["check", "#3f7a34"];
  if (/任務/.test(label)) return ["quest", "#7a5a34"];
  return ["chat", "#5a4630"];
}
openDialogue = function (name, text, options) {
  dlgOpen = true;
  document.body.classList.add("dialogue-open");
  if (joy) endJoy();
  clearDlgCats();
  var style = mxNpcStyle(name), role = mxNpcRole(name);
  var port = $("mxDlgPortrait");
  if (port) port.innerHTML = mxFigure(style.robe, style.sash, "#241a12", style.wt, "#d9c25a", 0);
  var roleEl = $("mxDlgRole");
  if (roleEl) roleEl.innerHTML = mxChip(role[0], role[1]) +
    (options.length > 5 && char ? mxChip("coin", char.silver + " 文") : "");
  $("dlgName").textContent = name;
  $("dlgText").textContent = text;
  var box = $("dlgOpts");
  box.innerHTML = "";
  box.className = options.length > 5 ? "mxShopGrid" : "";
  var primaryDone = false;
  options.forEach(function (opt) {
    var b = document.createElement("button");
    b.type = "button";
    var isClose = /告辭|離開|取消|返回|遲啲|知道啦|唔使|走啦/.test(opt.label);
    var isPrimary = !opt.ghost && !isClose && !primaryDone && options.length <= 5;
    if (isPrimary) primaryDone = true;
    b.className = "dlgBtn" + (opt.ghost || isClose ? " ghost" : isPrimary ? " primary" : "");
    var ic = mxDlgOptIcon(opt.label);
    var priceM = opt.label.match(/(\d[\d,]*)\s*文/);
    var lab = priceM ? opt.label.replace(/[·・]?\s*\d[\d,]*\s*文/, "").trim() : opt.label;
    // batch3b-22：長選項分行——懸賞榜標題／等級地圖／獎勵詳情分開，
    // 銀兩做右邊標籤，文字完整入卡唔溢出重疊。
    var labHtml = null;
    var bountyM = opt.label.match(/^(接榜|進行中)\s+(.+?)\s+(Lv\.[\d+]+)\s*·\s*([^·]+?)\s*·\s*[\d,]+\s*文／經驗\s*(\d+)／技能點\s*(\d+)（(.+)）$/);
    if (bountyM) {
      labHtml = '<span class="mxDlgOptTitle">' + bountyM[1] + " · " +
        escapeHtml(bountyM[2]) + "</span>" +
        '<span class="mxDlgOptMeta">' + bountyM[3] + " · " + escapeHtml(bountyM[4]) +
        " · 經驗 " + bountyM[5] + " · 技能點 " + bountyM[6] +
        " · " + escapeHtml(bountyM[7]) + "</span>";
    } else if (lab.length > 22 && lab.indexOf("·") > 0) {
      var cut = lab.indexOf("·");
      labHtml = '<span class="mxDlgOptTitle">' + escapeHtml(lab.slice(0, cut).trim()) + "</span>" +
        '<span class="mxDlgOptMeta">' + escapeHtml(lab.slice(cut + 1).trim()) + "</span>";
    } else {
      labHtml = '<span class="mxDlgOptTitle">' + escapeHtml(lab) + "</span>";
    }
    b.innerHTML = '<span class="mxDlgIco" style="background:' + ic[1] + '">' +
      (opt.gearId && typeof GEAR_ICON !== "undefined" && GEAR_ICON[opt.gearId]
        ? '<span class="mxGearWrap"><img class="mxGearImg" src="' + GEAR_ICON[opt.gearId] + '" alt="" draggable="false"></span>'
        : mxIcon(ic[0])) + "</span>" +
      '<span class="mxDlgLab">' + labHtml + "</span>" +
      (priceM ? '<span class="mxPrice">' + mxIcon("coin") + priceM[1] + " 文</span>" : "");
    b.setAttribute("aria-label", opt.label);
    // fx3-20 商店裝備格：品質邊框色，高級（tier2+）加外光
    if (opt.borderColor) {
      b.style.borderColor = opt.borderColor;
      if (opt.gearTier >= 2)
        b.style.boxShadow = "0 0 0 1px " + opt.borderColor + ", 0 0 calc(var(--u)*9px) " + opt.borderColor;
    }
    if (opt.disabled) b.disabled = true;
    b.addEventListener("click", function () { sfx("click"); opt.fn(); });
    box.appendChild(b);
  });
  els.dialogue.classList.remove("hidden");
};

// ---- 打造：左格揀料 / 中大圖鑲槽環 / 右成功率儀表 ----
function mxGauge(rb) {
  var r = 42, len = Math.PI * r;
  var off = len * (1 - rb.total / 100);
  var col = rb.total >= 80 ? "#7ac74f" : rb.total >= 50 ? "#f2d16b" : "#ff7a6b";
  return '<div class="mxGauge"><svg class="mxGaugeSvg" viewBox="0 0 104 66" aria-hidden="true">' +
    '<path d="M10 60 A42 42 0 0 1 94 60" fill="none" stroke="rgba(246,236,210,.18)" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M10 60 A42 42 0 0 1 94 60" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round" ' +
    'stroke-dasharray="' + len.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
    '<div><div id="craftRateLab">成功率（公開）</div><div id="craftRate" style="color:' + col + '">' + rb.total + '%</div>' +
    '<div id="craftRateBreak">基礎 ' + rb.base + "% ＋ 氣運 " + rb.luck + "%" +
    (rb.penalty ? " － 等級差 " + rb.penalty + "%" : "") +
    " ＝ <b>總計 " + rb.total + "%</b></div></div></div>";
}
function mxLuckHtml() {
  var cold = luckCold(char);
  return '<div class="mxCraftLuck"><div class="mxCraftLuckHead">' + mxIcon("luck") +
    "<span>氣運 <b>" + Math.floor(char.luck.val) + " / 100</b></span>" +
    '<span class="mxCraftLuckBonus">成功率 +' + luckBonusPct(char) + "%</span>" +
    (cold ? '<span class="mxCraftCold">已冷 · 加成減半</span>' :
      char.luck.failStreak ? '<span class="mxCraftStreak">連敗 ' + char.luck.failStreak + " 次</span>" : "") +
    '</div><div id="luckTrack"><div id="luckFill" style="width:' +
    Math.round(char.luck.val) + '%"></div></div></div>';
}
function mxCraftRulesHtml() {
  var luckLine = "氣運：洗玉加氣運，成功率最高 +25%；每次打造扣 6 點，唔打造慢慢消退；連續失敗三次氣運已冷，加成減半。";
  var lines = craftTab === "combine" ? [
    "槽位成功率：槽 1 係 90%、槽 2 係 75%、槽 3 係 60%（未計氣運）。",
    "失敗粒石會碎，裝備冇事、槽保持空；錯石會彈返，唔消耗。",
    "同一件裝備唔可以鑲兩粒同類屬性石；拆石收費 150 文，石完整返背包。",
    luckLine
  ] : craftTab === "enhance" ? [
    "基礎成功率逐級跌：+0 係 100%，去到 +9 係 20%（未計氣運）。",
    "失敗唔碎裝、唔跌級，只損失強化石同銀兩；著緊嘅裝備都可以直接打。",
    "初級石打 +0 至 +3、中級 +4 至 +6、高級 +7 至 +9，+7 起每次另要玉屑一粒。",
    luckLine
  ] : [
    "產出按品質：白裝有碎鐵，綠、藍裝有天蠶絲，紫裝有玉屑；強化加號愈高，額外碎鐵愈多。",
    "鑲咗嘅石會完整彈返背包，唔會跟住消失。",
    "已裝備嘅裝備唔可以分解，要先去背包卸下；分解冇得返轉頭，所以要撳兩次確認。"
  ];
  var key = "f:craftrules-" + craftTab;
  var open = typeof mxFoldState !== "undefined" && mxFoldState[key];
  return '<details class="mxCraftRules"' + (open ? " open" : "") + '><summary data-foldkey="' + key + '">' +
    mxIcon("manual") + "規則<span class=\"mxGroupArrow\">▸</span></summary>" +
    '<div class="mxCraftRulesBody">' + lines.map(function (t) {
      return "<p>" + escapeHtml(t) + "</p>";
    }).join("") + "</div></details>";
}
renderCraft = function () {
  if (!char) return;
  var tabIcons = { combine: "gem", enhance: "craft", decompose: "stone" };
  Array.prototype.forEach.call(document.querySelectorAll(".craftTab"), function (btn) {
    var tab = btn.getAttribute("data-crafttab");
    btn.setAttribute("aria-pressed", String(tab === craftTab));
    btn.disabled = char.level < CRAFT_UNLOCK[tab];
    btn.innerHTML = mxIcon(tabIcons[tab]) + (tab === "combine" ? "組合" : tab === "enhance" ? "強化" : "分解") +
      (char.level < CRAFT_UNLOCK[tab] ? " Lv." + CRAFT_UNLOCK[tab] : "");
  });
  $("craftSilver").innerHTML = mxChip("coin", char.silver + " 文") + mxChip("luck", "氣運 " + Math.floor(char.luck.val));
  var g = craftGear();
  if (g) {
    ensureSockets(g);
    if (craftSocket < 0 || craftSocket >= g.sockets.length) craftSocket = 0;
  }
  var slotFilter = typeof mxCraftSlotFilter !== "undefined" ? mxCraftSlotFilter : "all";
  function isEquipped(x) { return char.equipped[GEAR_DEFS[x.def].slot] === x.uid; }
  // ---- 左：揀裝備（標題＋篩選固定，列表自己捲）＋揀石／材料（自己捲）----
  var list = char.gear.filter(function (x) {
    return (craftTab !== "decompose" || !isEquipped(x)) &&
      (slotFilter === "all" || GEAR_DEFS[x.def].slot === slotFilter);
  }).slice().sort(function (a, b) {
    return (isEquipped(a) ? 0 : 1) - (isEquipped(b) ? 0 : 1) ||
      gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0);
  });
  var unequippedCount = char.gear.filter(function (x) { return !isEquipped(x); }).length;
  var equippedCount = char.gear.length - unequippedCount;
  var maxPlus = char.gear.reduce(function (m, x) { return Math.max(m, x.plus || 0); }, 0);
  var left = '<div class="mxCraftGearSec"><div class="mxCraftSecHead"><span class="craftSecT">' +
    (craftTab === "decompose" ? "揀未裝備裝備" : "揀裝備") + '</span><span class="mxCraftSecCount">' +
    list.length + ' 件' + (list.length > 2 ? ' · 可捲' : '') + '</span></div><div class="mxCraftFilters">' +
    [["all", "全部"], ["weapon", "武器"], ["armor", "衣甲"], ["shoes", "鞋"], ["head", "頭飾"], ["trinket", "飾物"]].map(function (f) {
      return '<button class="mxCraftFilter" type="button" data-mxcraftslot="' + f[0] + '" aria-pressed="' +
        String(slotFilter === f[0]) + '">' + f[1] + "</button>";
    }).join("") + '</div><div class="mxCraftGearList">';
  if (!list.length) left += '<div class="mxEmpty">' +
    (craftTab === "decompose"
      ? (unequippedCount ? "呢類冇未裝備裝備，撳「全部」睇其他部位。"
        : "冇未裝備裝備可分解。已裝備唔可以分解——去背包卸下唔用嘅。")
      : "背包冇裝備。") + "</div>";
  left += list.map(function (x) {
    var def = GEAR_DEFS[x.def], q = QUALITY_DEFS[gearQuality(x)];
    ensureSockets(x);
    return '<button class="mxCraftCell" type="button" data-craftgear="' + x.uid + '" aria-pressed="' +
      String(g && x.uid === g.uid) + '" style="border-color:' + q.color + '" aria-label="' +
      escapeHtml(gearDisplayName(x)) + (isEquipped(x) ? "（已裝備）" : "") + '">' +
      '<span class="mxCellIco" style="background:' + def.color + '">' + gearIconHtml(gearDefId(def), def) + "</span>" +
      '<span class="mxCellTx"><span class="mxCellName" style="color:' + q.color + '">' + escapeHtml(def.name) + "</span>" +
      '<span class="mxCellMeta">' + mxGearKeyStat(x) + " · 槽 " +
      x.sockets.filter(Boolean).length + "/" + x.sockets.length + "</span></span>" +
      '<span class="mxCellSide">' +
      ((x.plus || 0) > 0 ? '<span class="mxQty" style="color:' + plusColor(x.plus) + '">+' + x.plus + "</span>" : "") +
      (isEquipped(x) ? '<span class="mxBadge">著緊</span>' : "") + "</span></button>";
  }).join("");
  if (list.length <= 1) left += '<div class="mxCraftOverview"><div class="mxCraftOvT">裝備總覽</div>' +
    '<div class="mxCraftOvGrid">' +
    '<div class="mxCraftOvCell"><span>全部</span><b>' + char.gear.length + ' 件</b></div>' +
    '<div class="mxCraftOvCell"><span>已裝備</span><b>' + equippedCount + ' 件</b></div>' +
    '<div class="mxCraftOvCell"><span>未裝備</span><b>' + unequippedCount + ' 件</b></div>' +
    '<div class="mxCraftOvCell"><span>最高強化</span><b>+' + maxPlus + "</b></div></div></div>";
  left += '</div></div><div class="mxCraftMatSec">';
  if (craftTab === "combine") {
    var owned = COMBINE_STONE_IDS.filter(function (id) { return matCount(id) > 0; });
    left += '<div class="mxCraftSecHead"><span class="craftSecT">組合石</span>' +
      '<span class="mxCraftSecCount">撳揀 · 拖入槽' + (owned.length > 3 ? ' · 可捲' : '') + '</span></div><div class="mxCraftMatList">';
    if (!owned.length) left += '<div class="mxEmpty">未有組合石。打怪、交懸賞會跌；鐵匠鋪同各商店有得買。</div>';
    else {
      var stoneCell = function (id) {
        var mdef = MAT_DEFS[id];
        var reason = g ? stoneFitReason(id, g) : null;
        return '<button class="mxCraftCell craftStoneItem' + (reason ? " bad" : "") + '" type="button" data-craftstone="' + id +
          '" aria-pressed="' + String(craftStoneId === id) + '" aria-label="' + mdef.name + (reason ? "：" + reason : "") + '">' +
          '<span class="mxCellIco" style="background:' + mdef.color + '">' + mxMatIconImg(id) + "</span>" +
          '<span class="mxCellTx"><span class="mxCellName">' + mdef.name + "</span>" +
          '<span class="mxCellMeta">' + STAT_LABELS[mdef.stat] + statValText(mdef.stat, mdef.val) +
          (reason ? "·唔啱" : "") + '</span></span><span class="mxCellSide"><span class="mxQty">×' +
          matCount(id) + "</span></span></button>";
      };
      var wStones = owned.filter(function (id) { return MAT_DEFS[id].slots.indexOf("weapon") >= 0; });
      var aStones = owned.filter(function (id) { return MAT_DEFS[id].slots.indexOf("weapon") < 0; });
      var selSlot = g ? GEAR_DEFS[g.def].slot : "weapon";
      var foldOpen = function (key, dflt) {
        return typeof mxFoldState !== "undefined" && key in mxFoldState ? mxFoldState[key] : dflt;
      };
      if (wStones.length) left += '<details class="mxGroup"' + (foldOpen("f:craftstone-w", selSlot === "weapon") ? " open" : "") +
        '><summary data-foldkey="f:craftstone-w">武器石<span class="mxGroupCount">' + wStones.length +
        ' 種</span><span class="mxGroupArrow">▸</span></summary><div class="mxGroupBody"><div class="mxCraftGrid mxCraftStoneGrid">' +
        wStones.map(stoneCell).join("") + "</div></div></details>";
      if (aStones.length) left += '<details class="mxGroup"' + (foldOpen("f:craftstone-a", selSlot !== "weapon") ? " open" : "") +
        '><summary data-foldkey="f:craftstone-a">防具 · 頭飾 · 飾物石<span class="mxGroupCount">' + aStones.length +
        ' 種</span><span class="mxGroupArrow">▸</span></summary><div class="mxGroupBody"><div class="mxCraftGrid mxCraftStoneGrid">' +
        aStones.map(stoneCell).join("") + "</div></div></details>";
    }
    left += "</div>";
    var stripStone = craftStoneId && MAT_DEFS[craftStoneId] ? MAT_DEFS[craftStoneId] : null;
    left += '<div class="mxCraftStoneStrip">' + (g
      ? "槽 " + (craftSocket + 1) + "：" + (g.sockets[craftSocket]
          ? MAT_DEFS[g.sockets[craftSocket]].name + "（已鑲）"
          : "空 · 基礎 " + COMBINE_RATES[craftSocket] + "%") +
        (stripStone ? " · 已揀 " + stripStone.name + " " +
          STAT_LABELS[stripStone.stat] + statValText(stripStone.stat, stripStone.val)
          : " · 未揀石")
      : "先揀一件裝備") + "</div>";
  } else {
    var matMeta = craftTab === "enhance"
      ? { enh1: "+0~+3 用", enh2: "+4~+6 用", enh3: "+7~+9 用", jade_shard: "高段強化用", luck_jade: "加氣運" }
      : { iron_scrap: "白裝分解", silk_thread: "綠藍紫分解", jade_shard: "紫裝分解" };
    var matIds = craftTab === "enhance" ? ["enh1", "enh2", "enh3", "jade_shard", "luck_jade"]
      : ["iron_scrap", "silk_thread", "jade_shard"];
    left += '<div class="mxCraftSecHead"><span class="craftSecT">' +
      (craftTab === "enhance" ? "強化石 · 材料" : "分解材料") +
      '</span><span class="mxCraftSecCount">擁有數量</span></div><div class="mxCraftMatList"><div class="mxCraftMatGrid">' +
      matIds.map(function (id) {
        var mdef = MAT_DEFS[id];
        return '<div class="mxCraftCell mxCraftMatCell"><span class="mxCellIco" style="background:' + mdef.color + '">' +
          mxMatIconImg(id) + '</span><span class="mxCellTx"><span class="mxCellName">' + mdef.name + "</span>" +
          '<span class="mxCellMeta">' + matMeta[id] + '</span></span><span class="mxCellSide"><span class="mxQty">×' +
          matCount(id) + "</span></span></div>";
      }).join("") + "</div></div>";
  }
  left += "</div>";
  var scrollSave = {};
  ["#craftLeft .mxCraftGearList", "#craftLeft .mxCraftMatList", "#craftCenter",
   "#craftRight .mxCraftRightScroll"].forEach(function (sel) {
    var el = document.querySelector(sel);
    if (el) scrollSave[sel] = el.scrollTop;
  });
  var leftEl = $("craftLeft");
  leftEl.className = "mxCraftLeft-" + craftTab;
  leftEl.innerHTML = left;
  // ---- 中：舞台（裝備圖＋鑲槽環）＋名＋讀數格＋所揀槽 ----
  var center = "";
  if (g) {
    var def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
    var glow = (g.plus || 0) >= 10 ? " glow10" : (g.plus || 0) >= 7 ? " glow7" : (g.plus || 0) >= 4 ? " glow4" : "";
    center += '<div class="mxCraftStage"><span class="mxRing"></span><span class="mxRing2"></span>' +
      '<div id="craftBigIcon" class="' + glow.trim() + '" style="background:' + def.color + ";border-color:" + q.color + '">' +
      gearIconHtml(gearDefId(def), def) +
      ((g.plus || 0) > 0 ? '<span class="plusTag" style="color:' + plusColor(g.plus) + '">+' + g.plus + "</span>" : "") + "</div>" +
      (craftTab === "combine" ? g.sockets : []).map(function (sid, i) {
        var mdef = sid ? MAT_DEFS[sid] : null;
        return '<button class="socket mxSock' + i + (sid ? " filled" : "") + '" type="button" data-craftsocket="' + i +
          '" aria-pressed="' + String(craftSocket === i) + '" aria-label="鑲槽 ' + (i + 1) + (mdef ? "：" + mdef.name : "：空，基礎成功率 " + COMBINE_RATES[i] + "%") + '"' +
          (mdef ? ' style="background:' + mdef.color + '"' : "") + ">" +
          (mdef ? '<span class="mxSockIco">' + mxMatIconImg(sid) + "</span><small>" + mdef.name + "</small>"
            : '<span class="mxSockLab">槽 ' + (i + 1) + '</span><small>空 · ' + COMBINE_RATES[i] + '%</small>') + "</button>";
      }).join("") + "</div>";
    center += '<div id="craftGearName" style="color:' + q.color + '">' + escapeHtml(gearDisplayName(g)) +
      (isEquipped(g) ? '<span class="mxCraftEqBadge">已裝備</span>' : '<span class="mxCraftEqBadge dim">未裝備</span>') + "</div>";
    var keyStat = mxGearKeyStat(g).split(" · ");
    center += '<div class="mxCraftReadGrid">' +
      '<div class="mxCraftRead"><span class="k">品質</span><b style="color:' + q.color + '">' + q.name + "裝" +
        (def.lv > 1 ? " Lv." + def.lv + "+" : "") + "</b></div>" +
      '<div class="mxCraftRead"><span class="k">強化</span><b>' +
        ((g.plus || 0) > 0 ? "+" + g.plus + ((g.plus || 0) >= 10 ? " 滿級" : "") : "未強化") + "</b></div>" +
      '<div class="mxCraftRead"><span class="k">鑲槽</span><b>' +
        g.sockets.filter(Boolean).length + " / " + g.sockets.length + "</b></div>" +
      '<div class="mxCraftRead"><span class="k">主屬性</span><b>' + keyStat[0] + "</b></div></div>";
    var selSid = g.sockets[craftSocket];
    if (craftTab === "combine") center += '<div class="mxCraftSockLine">' + (selSid
      ? "槽 " + (craftSocket + 1) + "：" + MAT_DEFS[selSid].name + " " +
        STAT_LABELS[MAT_DEFS[selSid].stat] + statValText(MAT_DEFS[selSid].stat, MAT_DEFS[selSid].val)
      : "槽 " + (craftSocket + 1) + "：空 · 基礎成功率 " + COMBINE_RATES[craftSocket] + "%") +
      '<span class="mxCraftSockHint">撳槽切換</span></div>';
    var cmp = gearCompareText(g);
    if (cmp) center += '<div class="mxCraftCompare">' + escapeHtml(cmp) + "</div>";
  } else {
    center = '<div class="mxCraftStage mxCraftStageEmpty"><span class="mxRing"></span>' +
      '<div class="mxCraftEmptyIco">' + mxIcon(craftTab === "decompose" ? "stone" : "bag") + "</div></div>" +
      '<div id="craftGearName">' + (craftTab === "decompose" ? "冇可分解裝備" : "冇裝備揀") + "</div>" +
      '<div class="mxCraftEmptyNote">' + (craftTab === "decompose"
        ? "著緊嘅裝備唔可以分解。打怪跌裝，或者去背包卸下唔用嘅，再返嚟分解。"
        : "背包冇裝備。打怪、商店都可以得到裝備。") + "</div>" +
      '<div class="mxCraftReadGrid mxCraftReadGrid2">' +
      '<div class="mxCraftRead"><span class="k">已裝備</span><b>' + equippedCount + ' 件</b></div>' +
      '<div class="mxCraftRead"><span class="k">未裝備</span><b>' + unequippedCount + " 件</b></div></div>";
  }
  $("craftCenter").innerHTML = center;
  // ---- 右：操作台（成功率／費用／產出／氣運／規則摺疊）＋固定底掣 ----
  var right = "", goLabel = "開始", goDisabled = false, goArmed = false, removeBtn = false;
  var step = 1, hint = "";
  function row(k, v, cls) {
    return '<div class="mxCraftRow' + (cls ? " " + cls : "") + '"><span class="k">' + k +
      '</span><span class="v">' + v + "</span></div>";
  }
  function fillCard(title, sub, body) {
    return '<div class="mxCraftFill"><div class="mxCraftFillT">' + title +
      (sub ? '<span class="mxCraftFillSub">' + sub + "</span>" : "") + "</div>" + body + "</div>";
  }
  function fillRow(k, v) {
    return '<div class="mxCraftFillRow"><span class="k">' + k +
      '</span><span class="v">' + v + "</span></div>";
  }
  function matOverviewText() {
    return "強化石" + (matCount("enh1") + matCount("enh2") + matCount("enh3")) +
      "·玉屑" + matCount("jade_shard") + "·洗玉" + matCount("luck_jade");
  }
  function costChip(icon, text, bad) {
    return '<span class="mxChip mxCraftCostChip' + (bad ? " bad" : "") + '">' + mxIcon(icon) +
      escapeHtml(text) + "</span>";
  }
  if (craftTab === "enhance") {
    if (g && (g.plus || 0) < 10) {
      var stoneId = enhStoneFor(g.plus || 0), cost = enhSilverCost(g.plus || 0);
      var needJade = (g.plus || 0) >= 7;
      right += mxGauge(rateBreakdown(ENH_RATES[g.plus || 0], g));
      right += '<div class="mxCraftRows mxCraftPreviewRows">' + row("強化", "+" + (g.plus || 0) + " → +" + ((g.plus || 0) + 1));
      ["atk", "def", "hp", "shield", "mp", "mind", "crit", "elem"].forEach(function (k) {
        var cur = gearStatValue(g, k);
        if (!cur) return;
        var nxt = GEAR_DEFS[g.def][k] * QUALITY_DEFS[gearQuality(g)].mult * enhanceMult((g.plus || 0) + 1);
        var fmt = function (v) { return String(Math.round(v * 10) / 10).replace(/\.0$/, ""); };
        right += row(STAT_LABELS[k], fmt(cur) + " → " + fmt(nxt));
      });
      if (gearStatValue(g, "speed") || GEAR_DEFS[g.def].slot === "shoes")
        right += row("移速", "+" + Math.round(gearStatValue(g, "speed") * 100) + "% → +" +
          Math.round((gearStatValue(g, "speed") + 0.008) * 100) + "%");
      right += "</div>";
      right += '<div class="mxCraftCostLab">消耗</div><div class="mxCraftCostChips">' +
        costChip("stone", MAT_DEFS[stoneId].name + " ×1（有 " + matCount(stoneId) + "）", matCount(stoneId) <= 0) +
        (needJade ? costChip("gem", "玉屑 ×1（有 " + matCount("jade_shard") + "）", matCount("jade_shard") <= 0) : "") +
        costChip("coin", cost + " 文", char.silver < cost) + "</div>";
      goLabel = "開始強化";
      goDisabled = matCount(stoneId) <= 0 || char.silver < cost || (needJade && matCount("jade_shard") <= 0);
      step = goDisabled ? 2 : 3;
      hint = matCount(stoneId) <= 0 ? "冇" + MAT_DEFS[stoneId].name + "，打怪、交懸賞會跌，鐵匠鋪有得買。"
        : needJade && matCount("jade_shard") <= 0 ? "冇玉屑，分解紫裝可以得到。"
        : char.silver < cost ? "銀兩唔夠，今次要 " + cost + " 文。"
        : "睇清楚成功率同消耗，撳「開始強化」。";
    } else if (g) {
      right += '<div id="craftRateLab">強化</div><div id="craftRate">+10</div>' +
        '<div id="craftRateBreak">已經滿級，江湖罕有。唔使再打啦。</div>';
      right += fillCard("滿級成就", "最高 +" + char.craft.maxPlusEver,
        fillRow("戰績", "強化 " + char.craft.enhanceOk + "/" + char.craft.enhanceTry +
          " 組合 " + char.craft.combineOk + "/" + char.craft.combineTry +
          " 分解 " + char.craft.decompTotal + " 件") +
        fillRow("材料總覽", matOverviewText()));
      goLabel = "已滿級"; goDisabled = true;
      step = 4; hint = gearDisplayName(g) + " 已滿級。想再勁啲去「組合」鑲石，唔用嘅去「分解」換材料。";
    } else {
      right += '<div class="mxCraftEmptyNote">冇裝備可以強化。</div>' +
        fillCard("材料總覽", "", fillRow("擁有", matOverviewText()));
      goLabel = "先揀裝備"; goDisabled = true;
      step = 1; hint = "先揀一件裝備。";
    }
  } else if (craftTab === "combine") {
    if (!g) {
      var ownedStones = COMBINE_STONE_IDS.filter(function (id) { return matCount(id) > 0; });
      right += '<div class="mxCraftEmptyNote">冇裝備可以組合。</div>' +
        fillCard("組合石總覽", ownedStones.length + " 種",
          fillRow("擁有", ownedStones.length
            ? ownedStones.reduce(function (n, id) { return n + matCount(id); }, 0) + " 粒"
            : "未有組合石，打怪、交懸賞會跌"));
      goLabel = "先揀裝備"; goDisabled = true;
      step = 1; hint = "先揀一件裝備。";
    } else {
      var socketFilled = !!g.sockets[craftSocket];
      right += mxGauge(rateBreakdown(COMBINE_RATES[craftSocket] || 60, g));
      if (socketFilled) {
        var fm = MAT_DEFS[g.sockets[craftSocket]];
        removeBtn = true;
        goDisabled = char.silver < 150;
        step = 2; hint = "揀空槽鑲新石，或者拆出槽 " + (craftSocket + 1) + " 嘅" + fm.name + "（150 文，石完整返背包）。";
      } else if (craftStoneId && MAT_DEFS[craftStoneId]) {
        var sm = MAT_DEFS[craftStoneId];
        var reason2 = stoneFitReason(craftStoneId, g);
        goLabel = "開始組合";
        goDisabled = !!reason2 || matCount(craftStoneId) <= 0;
        step = goDisabled ? 2 : 3;
        hint = reason2 ? reason2 + "揀過啱嘅石。" :
          matCount(craftStoneId) <= 0 ? "冇" + sm.name + "啦。" :
          "睇清楚成功率，撳「開始組合」。";
      } else {
        right += "";
        goLabel = "先揀石"; goDisabled = true;
        step = 2; hint = "①揀裝 → ②撳組合石（自動選空槽）→ ③開始組合。";
      }
    }
    if (g) {
      var sockTotals = {};
      g.sockets.forEach(function (sid) {
        if (sid && MAT_DEFS[sid]) sockTotals[MAT_DEFS[sid].stat] =
          (sockTotals[MAT_DEFS[sid].stat] || 0) + MAT_DEFS[sid].val;
      });
      var sockTotalText = Object.keys(sockTotals).length
        ? Object.keys(sockTotals).map(function (st) {
            return STAT_LABELS[st] + statValText(st, sockTotals[st]);
          }).join(" · ")
        : "未鑲石";
      right += fillCard("三槽總覽", "已鑲 " + sockTotalText,
        '<div class="mxCraftSockChips">' + g.sockets.map(function (sid, i) {
          var md = sid ? MAT_DEFS[sid] : null;
          return '<button class="mxCraftSockChip" type="button" data-craftsocket="' + i +
            '" aria-pressed="' + String(craftSocket === i) + '" aria-label="切去鑲槽 ' + (i + 1) +
            (md ? "：" + md.name : "：空") + '"><span class="k">槽 ' + (i + 1) +
            (craftSocket === i ? " · 已揀" : "") + "</span><b>" + (md ? md.name : "空") +
            "</b><small>" + (md ? STAT_LABELS[md.stat] + statValText(md.stat, md.val)
              : "基礎 " + COMBINE_RATES[i] + "%") + "</small></button>";
        }).join("") + "</div>");
    }
  } else {
    if (g) {
      var y = decomposeYield(g);
      var returned = (g.sockets || []).filter(Boolean);
      right += '<div id="craftRateLab">分解得到</div><div class="mxYieldRow">' +
        Object.keys(y).map(function (id) {
          var mdef = MAT_DEFS[id];
          return '<span class="mxYield"><span class="mxYieldIco" style="background:' + mdef.color + '">' +
            mxMatIconImg(id) + "</span>" + mdef.name + " ×" + y[id] + "</span>";
        }).join("") +
        returned.map(function (sid) {
          var mdef = MAT_DEFS[sid];
          return '<span class="mxYield"><span class="mxYieldIco" style="background:' + mdef.color + '">' + mxIcon("gem") +
            "</span>" + mdef.name + "（彈返）</span>";
        }).join("") + "</div>";
      right += '<div class="mxCraftRows">' +
        row("分解裝備", escapeHtml(gearDisplayName(g)) + " · " + QUALITY_DEFS[gearQuality(g)].name + "裝") +
        ((g.plus || 0) > 0 ? row("強化加成", "+" + g.plus + " 額外碎鐵 ×" + g.plus) : "") +
        (returned.length ? row("鑲石彈返", returned.map(function (sid) { return MAT_DEFS[sid].name; }).join("、")) : "") +
        "</div>";
      if (craftConfirmDecomp) right += '<div class="mxCraftNote bad">' +
        "真係分解？再撳「確認分解」就會冇咗呢件裝備，冇得返轉頭。</div>";
      var yieldValue = Object.keys(y).reduce(function (n, id) {
        return n + y[id] * (MAT_DEFS[id].sell || 0);
      }, 0);
      var matUse = { iron_scrap: "碎鐵賣商人 25 文/粒", silk_thread: "天蠶絲賣商人 90 文/粒",
        jade_shard: "玉屑強化 +7 起每級用 1 粒" };
      var allYield = {};
      char.gear.forEach(function (x) {
        if (isEquipped(x)) return;
        var yy = decomposeYield(x);
        Object.keys(yy).forEach(function (id) { allYield[id] = (allYield[id] || 0) + yy[id]; });
      });
      if (!craftConfirmDecomp) right += fillCard("產出總值 · 用途", "約 " + yieldValue + " 文",
        fillRow("材料用途", Object.keys(y).map(function (id) { return matUse[id]; })
          .filter(Boolean).join(" · ") + (returned.length ? " · 彈返石可再鑲" : "")) +
        fillRow("全部未裝備", unequippedCount + " 件 · 一齊分解得 " +
          (Object.keys(allYield).length ? yieldText(allYield) : "冇產出")));
      goLabel = craftConfirmDecomp ? "確認分解" : "分解";
      goArmed = craftConfirmDecomp;
      step = craftConfirmDecomp ? 3 : 2;
      hint = craftConfirmDecomp ? "再撳「確認分解」先會分解。" : "睇清楚產出，撳「分解」再確認一次。";
    } else {
      right += '<div id="craftRateLab">分解</div>' +
        '<div class="mxCraftEmptyNote">冇可分解裝備，所以冇產出預覽。已裝備嘅裝備唔可以分解——先去背包卸下唔用嘅，或者打怪跌新裝。</div>' +
        fillCard("分解材料用途", "",
          fillRow("用途", "碎鐵賣 25 文/粒 · 天蠶絲賣 90 文/粒 · 玉屑強化 +7 起每級用 1 粒"));
      goLabel = "冇可分解裝備"; goDisabled = true;
      step = 1; hint = "先揀一件未裝備裝備。";
    }
  }
  right += '<div class="mxCraftNote">' + (craftTab === "combine"
    ? "失敗只碎石，唔會碎裝；已有石可 150 文完整拆返。①揀裝 → ②撳石 → ③開始組合"
    : craftTab === "enhance" ? "失敗唔碎裝、唔跌級（只扣材料同銀兩）；+7 起多用玉屑 ×1"
    : "已鑲嵌嘅石會自動完整退返背包" +
      (g && (gearQuality(g) === "purple" || (g.plus || 0) >= 1)
        ? "。⚠️ 呢件係" + QUALITY_DEFS[gearQuality(g)].name + "裝" + ((g.plus || 0) ? " +" + g.plus : "") + "，建議保留" : "")) + "</div>";
  right += mxCraftRulesHtml();
  if (craftTab !== "decompose") right += mxLuckHtml();
  var btns = "";
  if (craftTab !== "decompose")
    btns += '<button class="craftSubBtn" type="button" data-craftwash="1"' +
      ((matCount("luck_jade") > 0 && !(craftTab === "enhance" && g && (g.plus || 0) >= 10) && char.luck.val < 100) ? "" : " disabled") +
      ">洗玉加氣運 80%+30 ×" + matCount("luck_jade") + "</button>";
  if (removeBtn)
    btns += '<button id="craftGo" type="button" data-removestone="1"' +
      (goDisabled ? " disabled" : "") + ">拆出鑲石 · 150 文</button>";
  else
    btns += '<button id="craftGo" type="button" class="' + (goArmed ? "armed" : "") + '"' +
      (goDisabled ? " disabled" : "") + ">" + goLabel + "</button>";
  $("craftRight").innerHTML = '<div class="mxCraftRightScroll">' + right + '</div><div id="craftBtns">' + btns + "</div>";
  Object.keys(scrollSave).forEach(function (sel) {
    var el = document.querySelector(sel);
    if (el && scrollSave[sel]) el.scrollTop = scrollSave[sel];
  });
  // ---- 底欄：步驟提示＋目前訊息（唔再重複說明）----
  var stepLabels = craftTab === "combine" ? ["揀裝備", "揀石 · 槽", "開始組合"]
    : craftTab === "enhance" ? ["揀裝備", "成功率 · 消耗", "開始強化"]
    : ["揀未裝備", "睇產出", "確認分解"];
  var stepsHtml = '<span class="mxCraftSteps">' + stepLabels.map(function (lab, i) {
    var n = i + 1;
    var cls = step > n ? " done" : step === n ? " cur" : "";
    return (i ? '<span class="mxCraftStepArrow">→</span>' : "") +
      '<span class="mxCraftStep' + cls + '"><i>' + (step > n ? "✓" : n) + "</i>" + lab + "</span>";
  }).join("") + "</span>";
  $("craftMsg").innerHTML = stepsHtml + '<span class="mxCraftMsgText">' +
    escapeHtml(craftMsg || hint) + "</span>";
};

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
var mxCharTab = "attr", mxBagSub = "all", mxSkillCat = "weapon";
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
    '<span class="mxEqDetailIco mxGearZoom" data-mxgearzoom="' + gearDefId(def) +
    '" title="撳放大裝備圖" style="background:' + def.color + ";border-color:" + q.color + '">' +
    gearIconHtml(gearDefId(def), def) + "</span>" +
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
function mxCompareGridHtml(g) {
  var def = GEAR_DEFS[g.def], cur = equippedGear(char, def.slot);
  if (!cur || cur.uid === g.uid) return "";
  var cells = [];
  function cell(lab, diff, suf) {
    if (!diff) return;
    cells.push('<span class="mxCmpCell"><span class="k">' + lab + '</span><b class="' +
      (diff > 0 ? "mxCmpPos" : "mxCmpNeg") + '">' + (diff > 0 ? "+" : "") + diff + suf + "</b></span>");
  }
  ["atk", "def", "hp", "shield", "mp", "mind"].forEach(function (k) {
    cell(STAT_LABELS[k], Math.round(gearStatValue(g, k) - gearStatValue(cur, k)), "");
  });
  ["crit", "elem"].forEach(function (k) {
    cell(STAT_LABELS[k], Math.round((gearStatValue(g, k) - gearStatValue(cur, k)) * 1000) / 10, "%");
  });
  cell("移速", Math.round((gearStatValue(g, "speed") - gearStatValue(cur, "speed")) * 100), "%");
  return cells.length ? '<span class="mxCmpGrid"><span class="mxCmpLab">對比已裝備</span>' +
    cells.join("") + "</span>" : '<span class="mxCmpSame">對比已裝備：屬性相同</span>';
}
function mxEqAltHtml(g, cur) {
  var def = GEAR_DEFS[g.def], q = QUALITY_DEFS[gearQuality(g)];
  var cmp = mxCompareGridHtml(g);
  var lvOk = char.level >= (def.lv || 1);
  var line2 = !lvOk ? '<span class="mxCmpNeg">要 Lv.' + (def.lv || 1) + " 先著得</span>"
    : cmp || '<span class="mxCmpSame">著上即生效</span>';
  return '<div class="mxEqAlt"><span class="mxEqAltIco mxGearZoom" data-mxgearzoom="' + gearDefId(def) +
    '" title="撳放大裝備圖" style="background:' + def.color +
    ";border-color:" + q.color + '">' + gearIconHtml(gearDefId(def), def) + "</span>" +
    '<span class="mxEqAltMain"><span class="mxEqAltName" style="color:' + q.color + '">' +
    '<span class="nm">' + escapeHtml(def.name) + "</span>" +
    ((g.plus || 0) > 0 ? '<span class="mxPlusBadge" style="color:' + plusColor(g.plus) + '">+' + g.plus + "</span>" : "") +
    '<span class="mxEqAltQ">' + q.name + "裝 Lv." + (def.lv || 1) + "</span></span>" +
    '<span class="mxEqAltMeta" style="display:block"><span class="mxEqAltKey">' + mxGearKeyStat(g) +
    "</span>" + line2 + "</span></span>" +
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
    var wtA = currentWeaponType(char);
    var before = mxBasicInterval(wtA, char.stats.agi, 0);
    var after = mxBasicInterval(wtA, char.stats.agi + 1, 0);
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
  // fx3-34 裝備獨立全屏頁（唔理頂主分頁列，空間大好多）
  $("panel").classList.toggle("mxEqFull",
    panelTab === "char" && mxCharTab === "equip");
  // fx3-42 換裝彈窗開住：收起後面角色頁關閉掣，先閂背包頁再閂角色頁
  $("panel").classList.toggle("mxEqModalOpen", !!mxEqModalSlot);
  requestAnimationFrame(updatePanelScrollHint);
};
// fx3-34 撳左上角角色狀態直接展開裝備全屏頁
(function () {
  var hud = $("hud");
  if (!hud) return;
  hud.title = "撳開角色裝備";
  hud.addEventListener("click", function () {
    if (!char || dead) return;
    mxCharTab = "equip"; mxEqModalSlot = null; sfx("click");
    setPanel(true, "char");
  });
})();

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
      '<span class="mxSetPieceIco" style="background:' + def.color + '">' + gearIconHtml(gearDefId(def), def) + "</span>" +
      '<span class="tx"><span class="pn">' + escapeHtml(def.name) + '</span>' +
      '<span class="ps">' + lab + "</span></span></span>";
  }).join("");
  var owned = typeof st.owned === "number" ? st.owned
    : st.set.pieces.filter(function (pid) {
        return char.gear.some(function (g) { return g.def === pid; });
      }).length;
  return '<div class="mxSetCard' + (st.count >= 2 ? " active" : "") + '">' +
    '<div class="mxSetLeft"><div class="mxSetHead"><span class="mxSetRepIco" style="background:' +
    repDef.color + ";border-color:" + repQ.color + '">' + gearIconHtml(gearDefId(repDef), repDef) + "</span>" +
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
// fx3-26 角色裝備頁人物：用當前武器新風格人物圖，換袍色／髮色同創角一致
function mxDrawDollHero() {
  var cv = document.getElementById("mxDollHeroCv");
  if (!cv || !char || typeof HERO_VARIANTS === "undefined") return;
  var wt = currentWeaponType(char);
  var setSrc = null;
  if (typeof SET_PORTRAITS !== "undefined") {
    var slots4 = ["head", "armor", "trinket", "shoes"], suf = null, ok4 = true;
    for (var si = 0; si < 4; si++) {
      var gg = equippedGear(char, slots4[si]);
      var m = gg && /_([a-z]+)$/.exec(gg.def || "");
      if (!m) { ok4 = false; break; }
      if (suf === null) suf = m[1]; else if (suf !== m[1]) { ok4 = false; break; }
    }
    if (ok4 && suf && SET_PORTRAITS[suf]) setSrc = SET_PORTRAITS[suf];
  }
  var img = new Image();
  img.onload = function () {
    if (!document.getElementById("mxDollHeroCv")) return;
    var c2 = cv.getContext("2d");
    c2.clearRect(0, 0, cv.width, cv.height);
    c2.drawImage(img, 0, 0, cv.width, cv.height);
    if (setSrc) return; // 套裝造型唔換袍色，保留套裝原色
    try {
      var robe = hexRgb(ROBES[char.robe].robe), hair = hexRgb(HAIRS[char.hair]);
      var id = c2.getImageData(0, 0, cv.width, cv.height), d = id.data;
      for (var i = 0; i < d.length; i += 4) {
        var r = d[i], g = d[i + 1], b = d[i + 2];
        if (d[i + 3] < 20) continue;
        var y = (i / 4 / cv.width) | 0;
        if (b > r + 6 && b >= g && b > 45) { // fx3-175 門檻 6 同 heroSpriteFrom 一致
          var k = Math.max(r, g, b) / 110;
          d[i] = Math.min(255, robe[0] * k); d[i + 1] = Math.min(255, robe[1] * k);
          d[i + 2] = Math.min(255, robe[2] * k);
        } else if (y < cv.height * 0.30 && r < 95 && g < 90 && b < 95 &&
            Math.abs(r - g) < 28 && Math.abs(g - b) < 28) {
          var k2 = Math.max(r, g, b) / 60;
          d[i] = Math.min(255, hair[0] * k2 + 12); d[i + 1] = Math.min(255, hair[1] * k2 + 10);
          d[i + 2] = Math.min(255, hair[2] * k2 + 8);
        }
      }
      c2.putImageData(id, 0, 0);
    } catch (e) {}
  };
  img.src = setSrc || HERO_VARIANTS[wt] || HERO_BASE_SRC;
}
mxCharHtml = function (d) {
  var robe = ROBES[char.robe], hair = HAIRS[char.hair];
  var wg = equippedGear(char, "weapon");
  var wq = wg ? QUALITY_DEFS[gearQuality(wg)].color : "#c9c9c9";
  var charTabs = [["attr", "屬性", "str", "#b03a2e"],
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
    // fx3-30 裝備頁改彈窗：主畫面只留人物大圖＋五部位格環繞（flex 分欄，絕對唔疊），
    // 撳部位格開彈窗睇詳情＋背包替換；換裝後 renderPanel 重繪，彈窗內容即時更新。
    var testPill = (char.testWeapon && GEAR_DEFS[char.testWeapon.def])
      ? '<div class="mxEqTestPill">測試武器：' + escapeHtml(GEAR_DEFS[char.testWeapon.def].name) +
        '<button type="button" id="testWeaponRestore">還原</button></div>' : "";
    // fx3-33 參考獵人裝備頁：左清單直排（武器行先）＋人物正中＋右屬性/套裝效果；撳部位右邊出詳情紙。
    var wornSlots = ["weapon", "armor", "head", "shoes", "trinket"];
    var wornCount = 0, wornPlus = 0, setCounts = {}, bestSet = null;
    wornSlots.forEach(function (s) {
      var g = equippedGear(char, s);
      if (!g) return;
      wornCount++; wornPlus += (g.plus || 0);
      var st = setOfDef(g.def);
      if (st) {
        setCounts[st.name] = (setCounts[st.name] || 0) + 1;
        if (!bestSet || setCounts[st.name] > setCounts[bestSet]) bestSet = st.name;
      }
    });
    var setTile = '<button class="mxSlot mxEqTile30 mxEqTile31 mxEqTile32 mxEqTile33" type="button" ' +
      'aria-label="套裝總覽">' +
      '<span class="mxSlotIco" style="background:#6a4a7a">' + mxIcon("gem") + '</span>' +
      '<span class="mxSlotMain"><span class="mxSlotLab">套裝 · 總覽</span>' +
      '<span class="mxSlotName">' + (bestSet ? escapeHtml(bestSet) + " " + setCounts[bestSet] + " 件" : "未成套") + '</span>' +
      '<span class="mxSlotMeta">已裝備 ' + wornCount + "/5 · 總強化 +" + wornPlus + "</span></span></button>";
    var eqBackdrop = '<div class="mxEqBackdrop" aria-hidden="true">' +
      '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMax slice">' +
      '<circle cx="512" cy="62" r="30" fill="rgba(217,164,65,.5)"/>' +
      '<path d="M0 250 L110 150 L210 225 L320 120 L430 220 L540 140 L640 230 L640 360 L0 360 Z" fill="rgba(110,125,105,.34)"/>' +
      '<path d="M0 300 L140 215 L260 285 L390 200 L520 290 L640 225 L640 360 L0 360 Z" fill="rgba(84,102,82,.42)"/>' +
      '<path d="M0 340 Q320 305 640 340 L640 360 L0 360 Z" fill="rgba(122,96,64,.4)"/>' +
      '<path d="M70 78 q10 -8 20 0 M104 62 q8 -7 16 0" stroke="rgba(43,33,24,.55)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>' +
      '<span class="mxEqBackdropWord">墨染江湖</span><span class="mxEqBackdropSeal">江湖</span></div>';
    var critPct = Math.round((0.06 + profLv(char, currentWeaponType(char)) * 0.002 + (d.crit || 0)) * 1000) / 10;
    var statRows = [["atk", "攻擊", Math.round(d.atk)], ["crit", "會心", critPct + "%"],
      ["elem", "五行攻", "+" + Math.round((d.elemBonus || 0) * 1000) / 10 + "%"],
      ["def", "防禦", Math.round(d.def)], ["hp", "生命", d.maxHp],
      ["shield", "護體", d.maxSh], ["mp", "內力", d.maxMp],
      ["speed", "移速", Math.round(d.speed * 100) + "%"],
      ["agi", "攻速間隔", mxBasicInterval(currentWeaponType(char), char.stats.agi, 0).toFixed(2) + "秒"]
      ].map(function (r) {
        return '<div class="mxEqStatRow"><span class="lab">' + mxStatDisc(r[0], 24) + r[1] +
          "</span><b>" + r[2] + "</b></div>";
      }).join("");
    var wornSets = setStatus(char).filter(function (st) { return st.count > 0; });
    var setFx = wornSets.length ? wornSets.map(function (st) {
      var lines = [[2, st.set.desc2], [3, st.set.desc3], [5, st.set.desc5]].filter(function (x) { return x[1]; })
        .map(function (x) {
          return '<div class="mxEqSetFxLine' + (st.count >= x[0] ? " on" : "") + '">' +
            (st.count >= x[0] ? "◆ " : "◇ ") + escapeHtml(x[1]) + "</div>";
        }).join("");
      return '<div class="mxEqSetFx"><div class="mxEqSetFxName">' + escapeHtml(st.set.name) +
        "（" + st.count + "/5）</div>" + lines + "</div>";
    }).join("") : '<div class="mxEqSideEmpty">未著套裝件。著齊 2 件／3 件／5 件會有套裝加成，撳左下套裝總覽睇收集進度。</div>';
    var eqSide = '<div class="mxEqSide33"><div class="mxEqSideHead">屬性<span>已裝備 ' +
      wornCount + "/5 · 總強化 +" + wornPlus + "</span></div>" + statRows +
      '<div class="mxEqSideHead">套裝效果</div>' + setFx + "</div>";
    html += '<div class="mxEqStage30 mxEqStage31 mxEqStage32 mxEqStage33 mxEqDoll-' + auraKind + '">' + testPill +
      '<div class="mxEqCol30 mxEqCol31 mxEqCol32 mxEqCol33">' +
      mxSlotCard("weapon", "武器 · 手", "mxEqTile30 mxEqTile31 mxEqTile32 mxEqTile33") +
      mxSlotCard("head", "頭飾 · 頭", "mxEqTile30 mxEqTile31 mxEqTile32 mxEqTile33") +
      mxSlotCard("armor", "衣甲 · 身軀", "mxEqTile30 mxEqTile31 mxEqTile32 mxEqTile33") +
      mxSlotCard("trinket", "佩飾 · 腰", "mxEqTile30 mxEqTile31 mxEqTile32 mxEqTile33") +
      mxSlotCard("shoes", "鞋 · 腳", "mxEqTile30 mxEqTile31 mxEqTile32 mxEqTile33") +
      setTile + "</div>" +
      '<div class="mxEqHero30 mxEqHero31 mxEqHero32 mxEqHero33">' + eqBackdrop +
      '<div class="mxEqHeroInfo"><div class="mxEqHeroName">' + escapeHtml(char.name) +
      "<span>Lv." + char.level + " · " + WEAPON_TYPES[currentWeaponType(char)].name + " · " +
      (fac ? fac.name : "未定境界") + "</span></div>" +
      '<span class="mxEqHeroChip">' + mxStatDisc("coin", 24) + "<b>" + char.silver + "</b>文</span>" +
      '<span class="mxEqHeroChip">' + mxStatDisc("skill", 24) + "技能點<b>" + char.skillPoints + "</b></span>" +
      '<span class="mxEqHeroChip">' + mxStatDisc("luck", 24) + "氣運<b>" +
      Math.floor(char.luck.val) + "</b>+" + luckBonusPct(char) + "%</span></div>" +
      '<div class="mxFigure mxHeroFigure"><canvas id="mxDollHeroCv" width="300" height="510" ' +
      'aria-label="角色形象"></canvas></div>' +
      '<div class="mxRealmTag mxEqRealm30 mxRealmTag-' + auraKind + '">' +
      mxIcon(auraKind === "jimo" ? "bolt" : auraKind === "huajing" ? "sun" : "orb") +
      (fac ? fac.name + "之身" : "未定境界") + "</div></div>" +
      eqSide;
    requestAnimationFrame(mxDrawDollHero);
    if (mxEqModalSlot) {
      var mSlot = mxEqModalSlot, mLab = MX15_SLOT_NAME[mSlot] || "武器";
      var mCur = equippedGear(char, mSlot);
      var mAlts = char.gear.filter(function (g) {
        return GEAR_DEFS[g.def].slot === mSlot && (!mCur || g.uid !== mCur.uid);
      }).sort(function (a, b) { return gearQuality(b) - gearQuality(a) || (b.plus || 0) - (a.plus || 0); });
      var mLeft = (mSlot === "head" || mSlot === "armor" || mSlot === "trinket");
      var mArrow = { head: "16%", armor: "50%", trinket: "82%", weapon: "16%", shoes: "50%" }[mSlot] || "50%";
      var mSet = mCur ? setOfDef(mCur.def) : null;
      var mSrc = "獲取途徑：打怪掉落 · 商店購買 · 前往打造" + (mSet ? " · " + mSet.name + "套裝件" : "");
      html += '<div class="mxEqPopBk" data-mxeqclose="1"></div>' +
        '<div class="mxEqPop ' + (mLeft ? "fromLeft" : "fromRight") + '" role="dialog" aria-label="' +
        mLab + '詳情"><span class="mxEqPopArrow" style="top:' + mArrow + '" aria-hidden="true"></span>' +
        '<div class="mxEqModalHead">' +
        (mCur ? "" : '<span class="mxEqPopTag">未裝備</span>') +
        '<button class="mxEqModalX" type="button" data-mxeqclose="1" aria-label="關閉">✕</button></div>' +
        '<div class="mxEqModalBody mxEqPopBody"><div class="mxEqPopCols">' +
        '<div class="mxEqPopColL"><div class="mxEqPopColT">' + mxIcon("armor") + "裝備中</div>" +
        mxEqDetailHtml(mSlot, mLab, mCur) + "</div>" +
        '<div class="mxEqPopColR"><div class="mxEqAltHead">' + mxIcon("bag") +
        "背包可替換 · " + mLab + "（" + mAlts.length + "）</div>";
      if (!mAlts.length) {
        html += '<div class="mxEqEmpty"><span>背包冇其他' + mLab +
          "。打怪跌裝、商店買，或者去打造強化而家呢件。</span></div>";
      } else {
        html += '<div class="mxEqAltGrid">' + mAlts.map(function (g) { return mxEqAltHtml(g, mCur); }).join("") +
          '<button class="mxEqAltCard mxEqAltShortcut" type="button" data-mxcraftopen="1">' +
          mxIcon("craft", "ic-orange") + "<b>前往打造</b><span>打造新" + mLab + "</span></button>" +
          '<button class="mxEqAltCard mxEqAltShortcut" type="button" data-mxgotab="bag">' +
          mxIcon("bag", "ic-orange") + "<b>前往背包</b><span>睇全部物品</span></button></div>";
      }
      html += '</div></div></div></div>';
    }
    html += "</div>"; // 閂 mxEqStage31（彈窗喺舞台入面貼格定位）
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
      eff = Math.round(eff * 10) / 10;
      var bonus = Math.round((eff - char.stats[def[0]]) * 10) / 10;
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
    var interval = mxBasicInterval(wt, char.stats.agi, 0);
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
        key in mxSetOpen ? !!mxSetOpen[key] : ti < 2, key);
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
  // fx3-124：縮圖改聚氣圈＋能量弧（唔再畫陣位）
  var fstJh = (typeof mxFormState === "function") ? mxFormState() : null;
  var energyJh = fstJh ? Math.round(fstJh.energy) : 0;
  var formThumb = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
    '<ellipse cx="50" cy="52" rx="42" ry="30" fill="rgba(46,125,116,.14)" ' +
    'stroke="rgba(242,209,107,.7)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
    '<ellipse cx="50" cy="52" rx="42" ry="30" fill="none" stroke="rgba(143,227,136,.95)" ' +
    'stroke-width="2.6" stroke-dasharray="' + (energyJh * 2.3) + ' 300" transform="rotate(-90 50 52)"/>' +
    mateSlots.map(function (mem, i) {
      var px = [50, 30, 70][i], py = [52, 66, 66][i];
      return '<circle cx="' + px + '" cy="' + py + '" r="6.5" fill="' +
        (mem ? "rgba(46,125,116,.85)" : "rgba(0,0,0,.35)") +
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
    '<span class="mxJhRead" style="color:#9E2F26">' + mxIcon("pk") + '殺氣 <b>' + Math.floor(char.killQi) + "</b></span>" +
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
    // batch3b-22：四卡標題行／內容區／底部掣行分明，掣唔再浮喺內容上面；
    // 次要資訊入底部行左邊，卡按內容自然高度，成頁喺固定表頭下捲動。
    '<div class="mxJhCols"><div class="mxJhCol">' +
    '<div class="mxJhCard"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#7a2e22">' + mxIcon("atk") + "</span>" +
    '<span class="mxJhCardTitle">比武排名</span>' +
    '<span class="mxJhCardNum"><b>' + mm.duel.rank + "</b> 分</span></div>" +
    '<div class="mxJhFill mxRivalList">' + duelRows + "</div>" +
    '<div class="mxJhFoot"><span class="mxJhFootTx">' + mm.duel.wins + " 勝 " +
    mm.duel.losses + " 負" + (mm.duel.streak > 1 ? " · 連勝 " + mm.duel.streak : "") +
    "<br>鄭州雷震／蘭州教頭挑戰，三局兩勝。</span>" +
    '<button class="mxBtn" type="button" data-mxgotab="map">' + mxIcon("map") + "去地圖</button></div></div>" +
    '<div class="mxJhCard"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#8a5a34">' + mxIcon("flag") + "</span>" +
    '<span class="mxJhCardTitle">幫會</span>' +
    '<span class="mxJhCardNum">' + (m7v.guild
      ? "<b>" + m7v.guild.level + "</b> 級 · " + escapeHtml(m7v.guild.name) : "未創幫") + "</span></div>" +
    '<div class="mxJhFill">' + guildFill + "</div>" +
    '<div class="mxJhFoot"><span class="mxJhFootTx">' +
    (m7v.guild ? "每日任務、旗幟同商店喺隊伍頁。" : "條件齊就去隊伍頁揀旗創幫。") + "</span>" +
    '<button class="mxBtn" type="button" data-mxgotab="party">' + mxIcon("flag") + "去隊伍頁</button></div></div>" +
    '</div><div class="mxJhCol">' +
    '<div class="mxJhCard"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#2e7d74">' + mxIcon("party") + "</span>" +
    '<span class="mxJhCardTitle">隊伍</span>' +
    '<span class="mxJhCardNum"><b>' + (activeParty().length + 1) + "</b>/3 人出戰</span></div>" +
    '<div class="mxJhFill"><div class="mxJhPartyRow">' +
    '<div class="mxFormThumb">' + formThumb +
    '<span class="fl"><b>' + formationDef(mm.formation).name + "</b> · " +
    (fsJh.active ? "就緒" : "聚氣 " + energyJh + "%") + "</span></div>" +
    '<div class="mxMateRow">' + mateRow + "</div></div></div>" +
    '<div class="mxJhFoot"><span class="mxJhFootTx">' +
    escapeHtml(formationDef(mm.formation).desc) + "</span>" +
    '<button class="mxBtn" type="button" data-mxgotab="party">' + mxIcon("party") + "去隊伍頁</button></div></div>" +
    '<div class="mxJhCard"><div class="mxJhCardHead">' +
    '<span class="mxJhCardIco" style="background:#4a3a5e">' + mxIcon("tower") + "</span>" +
    '<span class="mxJhCardTitle">試煉塔 / 江湖 BOSS</span>' +
    '<span class="mxJhCardNum">最佳 <b>' + m7v.tower.best + "</b> 層</span></div>" +
    '<div class="mxJhFill"><div class="mxTowerGrid">' + towerCells + "</div></div>" +
    '<div class="mxJhFoot"><span class="mxJhFootTx">' + bossText +
    "<br>擊退 " + m7v.worldBoss.kills + " 次 · 每日首清" +
    (m7v.tower.dailyDate === todayStr() ? "已領" : "未領") + "</span>" +
    '<button class="mxBtn" type="button" data-mxgotab="map">' + mxIcon("boss") + "去地圖</button></div></div>" +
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
  if (whiteSellable.length && bagFilter !== "mat" && bagFilter !== "use") {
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
// fx3-131 重新設計，照已通過陣法頁骨架：左邊詳情（圖文左右各半）、
// 右邊兩欄卡列表獨立捲動；四分頁同一骨架；點卡只切詳情唔捲頂。
// 尺寸跟 --u/token 同共用 class，唔寫死 px、唔用全寬巨藥丸。
var mxPassiveSel = null, mxTrueSel = null;
function mxSkillDetailHtml(artHtml, name, meta, desc, statsHtml, rows, footHtml, artFootHtml, headBtnHtml) {
  // fx3-132：文字欄內捲、掣固定詳情框底；來源 pill 收返入詳情欄
  // （mxSkillSrcSlot 由 06 指導 wrapper 填，唔再浮喺卡列表右下）。
  // fx3-133：熟練度搬去圖示下方（artFootHtml），右欄唔再重複。
  // fx3-134：meta 只留分頁/圖下未講嘅資料（空就唔出嗰行）；
  // 上格掣搬去招名右邊同一行（headBtnHtml），冇掣唔留空位。
  return '<div class="mxFormDetail mxSkillDetail2">' +
    '<div class="mxFormDetailArt"><div class="mxDetailArtWrap">' + artHtml + "</div>" +
      (artFootHtml || "") + "</div>" +
    '<div class="mxFormDetailTx">' +
      '<div class="mxDetailScroll">' +
      '<div class="mxDetailNameRow"><div class="mxFormDetailName">' + name + "</div>" +
        (headBtnHtml || "") + "</div>" +
      (meta ? '<div class="mxFormDetailMeta">' + meta + "</div>" : "") +
      (desc ? '<div class="mxFormDetailDesc">' + desc + "</div>" : "") +
      (statsHtml || "") +
      (rows ? mxKvRows(rows) : "") +
      '<span class="mxSkillSrcSlot"></span>' +
      "</div>" +
      (footHtml || "") +
    "</div></div>";
}
// fx3-132：點卡只換詳情 DOM＋選中 class，完全唔重建列表，
// 捲動位置由構造保證唔郁（唔再靠 save/restore，嗰條路真機證實無效）。
function mxSwapDetailOnly(html, detailSel, cardAttr, selKey) {
  var live = document.querySelector("#tabContent " + detailSel);
  if (!live || !html) return false;
  var tpl = document.createElement("template");
  tpl.innerHTML = html;
  var fresh = tpl.content.querySelector(detailSel);
  if (!fresh) return false;
  live.replaceWith(fresh);
  Array.prototype.forEach.call(
    document.querySelectorAll("#tabContent [" + cardAttr + "]"), function (c) {
      var on = c.getAttribute(cardAttr) === selKey;
      c.classList.toggle("sel", on);
      c.setAttribute("aria-pressed", String(on));
    });
  return true;
}
function mxSkillListCard(attr, key, sel, locked, icoHtml, name, subHtml, chipsHtml) {
  return '<div class="mxSkillCard' + (locked ? " locked" : "") + (sel ? " sel" : "") +
    '" ' + attr + '="' + key + '" role="button" aria-pressed="' + String(!!sel) +
    '" aria-label="' + escapeHtml(name) + '">' +
    '<div class="mxSKTop">' + icoHtml +
    '<div class="mxSKTx"><div class="mxSKName">' + escapeHtml(name) + "</div>" +
    (subHtml || "") + "</div></div>" +
    (chipsHtml ? '<div class="mxSKChips">' + chipsHtml + "</div>" : "") +
    "</div>";
}
function mxSkillWrap2(detailHtml, cardsHtml) {
  return '<div class="mxSkillWrap2"><div class="mxSkillDetailCol2">' + detailHtml +
    '</div><div class="mxSkillCardList"><div class="mxSkillCardGrid">' + cardsHtml +
    "</div></div></div>";
}
mxSkillsHtml = function () {
  var wt = currentWeaponType(char);
  if (!mxSkillGrp || mxSkillGrp === "internal") mxSkillGrp = wt;
  var pr = char.weaponProf[wt] || { exp: 0, lv: 1 };
  var html = mxPageHead("skills", "招式", "data-mxskillcat",
    [["weapon", "武器招式", wt], ["internal", "內功", "orb"],
     ["passive", "被動", "shield"], ["true", "真招 · 輕功", "speed"]], mxSkillCat,
    mxChip(wt, WEAPON_TYPES[wt].name + "熟練 Lv." + pr.lv) +
    mxChip("exp", "技能點 " + char.skillPoints));
  var helpHtml = '<details class="mxHelp mxSkillHelpInline"><summary>技能格點分頁／點學新招？</summary><span class="mxSkillHelpBody">' +
    "右邊技能掣分四頁，撳「1/4」切換：頁一而家把武器頭三招加金瘡藥；頁二內功；頁三武器第四、五招；頁四進階內功。" +
    "撳招式卡睇詳情，撳「上格」自訂頁三／四格位。變暗 = 未學：買秘籍係 0 層，考演武先放得出；銀兩嚟自主線、懸賞同打怪。" +
    "打坐（坐）快速回復，移動／攻擊／被打即中斷。</span></details>";
  if (mxSkillCat === "passive") {
    if (!mxPassiveSel || !PASSIVE_DEFS.some(function (d) { return d.id === mxPassiveSel; }))
      mxPassiveSel = PASSIVE_DEFS[0].id;
    var pSel = PASSIVE_DEFS.filter(function (d) { return d.id === mxPassiveSel; })[0];
    var pRank = char.passives[pSel.id] || 0;
    var pCost = pRank < 3 ? pSel.costs[pRank] : null;
    html += '<div class="mxSkillStrip2 mxSkillStripSlim"><span>被動用技能點升階，升咗即時生效。技能點嚟自主線、懸賞同打怪。</span>' +
      mxChip("exp", "技能點 " + char.skillPoints) + "</div>";
    html += mxSkillWrap2(
      mxSkillDetailHtml(
        '<span class="mxSkillGlyphArt" style="background:' + pSel.color + '">' + pSel.icon + "</span>",
        escapeHtml(pSel.name),
        // fx3-134：分頁已講明被動、階數喺下面行有，唔重複 meta 行
        "",
        // fx3-133：未學唔顯示效果數值，只講點學
        pRank > 0 ? escapeHtml(pSel.desc) + "（而家 " + pRank + " 階，效果已生效）"
          : "未學。用技能點升階學識，學咗先睇到效果詳情。",
        "",
        // fx3-135：已學唔出來源行；未學唔出灰底點學行，
        // 只留一段金字連結（06 wrapper 填入 slot，撳開先睇指導）
        pRank > 0 ? [["階數", pRank + "/3" + (pCost == null ? " · 已滿階" : " · 下一階 " + pCost + " 技能點")]]
          : null,
        '<div class="mxSkillDetailFoot">' +
          (pCost == null ? '<button class="mxBtn mxFormUseBtn" type="button" disabled>' + mxIcon("check") + "已滿</button>"
            : '<button class="mxBtn primary mxFormUseBtn" type="button" data-passive="' + pSel.id + '"' +
              (char.skillPoints >= pCost ? "" : " disabled") + ">" + mxIcon("plus") +
              "升階 " + pCost + " 點</button>") + "</div>"),
      PASSIVE_DEFS.map(function (def) {
        var rank = char.passives[def.id] || 0;
        var cost = rank < 3 ? def.costs[rank] : null;
        return mxSkillListCard("data-mxpassivesel", def.id, mxPassiveSel === def.id, rank === 0,
          '<span class="mxSKIco" style="background:' + def.color + '">' + def.icon + "</span>",
          def.name,
          // fx3-133：未學卡只出名同狀態，唔出階數點/數值
          rank > 0 ? '<span class="mxPips">' + "●".repeat(rank) + "○".repeat(3 - rank) + "</span>" : "",
          rank > 0 ? mxChip("shield", rank + "/3 階", "green") +
            (cost == null ? mxChip("check", "已滿", "green") : mxChip("exp", "升階 " + cost + " 點"))
            : mxChip("lock", "未學", "dim"));
      }).join(""));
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
    // 真招／輕功／五合統一做卡＋詳情，功能掣全部保留喺詳情區
    var entries = [];
    WEAPON_ORDER.forEach(function (wt2) {
      var def = skillDef(TRUE_SKILL_OF[wt2]);
      var learned = m7s.trueSkills[wt2], manual = m7s.trueManuals[wt2];
      var fifth = skillState(def.id).layer > 0;
      var state = learned ? "真招已學成" : manual ? "有真傳殘頁 · 待考" :
        !fifth ? "先學識第五招" : char.level < 30 ? "要 Lv.30" :
        m7s.ch6 < 5 ? "要第六章去到少林" : "可買真傳";
      entries.push({
        key: "true-" + wt2, locked: !learned,
        ico: '<span class="mxSKIco" style="background:' + def.color + '">' +
          mxIconImg("skill", def.id, "small", "mxCardArt", def.icon) + "</span>",
        art: mxIconImg("skill", def.id, "large", "mxFormArt", def.icon),
        name: "真・" + def.name,
        meta: WEAPON_TYPES[wt2].name + " · " + state, // fx3-134 分頁已講真招，只留武器同狀態
        // fx3-133：未學唔出真招加成數值，只講點學
        desc: (learned ? "第五招升級，同一格放：真招傷害 +45%、距離 +35、段數 +2，層數照練。真招已學成，第五招同一格放得出。" :
           manual ? "有真傳殘頁，換" + WEAPON_TYPES[wt2].name + "去蘭州秦教頭考真招（5000 文）。" :
           !fifth ? "先學識第五招《" + def.name + "》。" :
           char.level < 30 ? "要 Lv.30（而家 Lv." + char.level + "）。" :
           m7s.ch6 < 5 ? "要第六章去到少林，少林方丈送而家把武器真傳；其他武器 12000 文買真傳。" :
           "買真傳殘頁，再去蘭州秦教頭考真招（5000 文）。"),
        chips: learned ? mxChip("atk", WEAPON_TYPES[wt2].name + "真招") +
            mxChip("check", state, "green")
          : mxChip("lock", state, "dim"),
        btn: learned ? '<button class="mxBtn mxFormUseBtn" type="button" disabled>已學成</button>'
          : manual ? '<button class="mxBtn mxFormUseBtn" type="button" disabled>去考真招</button>'
          : '<button class="mxBtn primary mxFormUseBtn" type="button" data-truemanual="' + wt2 + '"' +
            (char.level >= 30 && m7s.ch6 >= 5 && fifth && char.silver >= 12000 ? "" : " disabled") +
            ">買真傳 12000 文</button>"
      });
    });
    LIGHTNESS_TIERS.forEach(function (t) {
      var owned = m7s.lightTier >= t.tier;
      var isNext = m7s.lightTier === t.tier - 1;
      entries.push({
        key: "light-" + t.tier, locked: !owned,
        ico: '<span class="mxSKIco" style="background:#2e7d74">輕</span>',
        art: '<span class="mxSkillGlyphArt" style="background:#2e7d74">輕</span>',
        name: "神行百變 第 " + t.tier + " 級",
        meta: "", // fx3-134 分頁同招名已講輕功，狀態喺描述/掣有
        // fx3-133：未學輕功唔出跑速數值，只講點學
        desc: owned ? "只加跑速：Lv." + t.lv + "+ · " + t.cost + " 技能點 · 跑速 +" +
            Math.round(t.speed * 100) + "% + 殘影。"
          : "未學。Lv." + t.lv + "+ 用技能點喺呢頁直接學，學咗先睇到效果詳情。",
        chips: owned ? mxChip("speed", "跑速 +" + Math.round(t.speed * 100) + "%") +
            mxChip("check", "已學", "green")
          : mxChip("lock", "未學", "dim"),
        btn: owned ? '<button class="mxBtn mxFormUseBtn" type="button" disabled>已學</button>'
          : '<button class="mxBtn primary mxFormUseBtn" type="button" data-lightness="1"' +
            (isNext && char.level >= t.lv && char.skillPoints >= t.cost ? "" : " disabled") +
            ">學 " + t.cost + " 點</button>"
      });
    });
    entries.push({
      key: "light-toggle", locked: !m7s.lightTier,
      ico: '<span class="mxSKIco" style="background:' + (m7s.lightOn ? "#2e7d74" : "#5a4630") + '">輕</span>',
      art: '<span class="mxSkillGlyphArt" style="background:' + (m7s.lightOn ? "#2e7d74" : "#5a4630") + '">輕</span>',
      name: "輕功開關",
      meta: "", // fx3-134 同上，開關狀態喺描述同掣有
      desc: m7s.lightTier ? "而家" + (m7s.lightOn ? "開" : "關") + "。鍵盤 F 亦開關到；畫質「省」殘影減少。" : "學咗輕功先開關到。",
      chips: mxChip("speed", m7s.lightTier ? (m7s.lightOn ? "開" : "關") : "未學", m7s.lightOn ? "green" : "dim"),
      btn: '<button class="mxBtn primary mxFormUseBtn" type="button" data-lighttoggle="1"' +
        (m7s.lightTier ? "" : " disabled") + ">" + (m7s.lightOn ? "關閉" : "開啟") + "</button>"
    });
    entries.push({
      key: "wuhe", locked: wuheSt2.layer === 0,
      ico: '<span class="mxSKIco" style="background:#c9a441">' +
        mxIconImg("skill", "wuhe", "small", "mxCardArt", "合") + "</span>",
      art: mxIconImg("skill", "wuhe", "large", "mxFormArt", "合"),
      name: "五合歸元",
      meta: wuheSt2.layer > 0 ? wuheSt2.layer + " 層" : wuheSt2.manual ? "0 層待考" : "未齊五行", // fx3-134 只留狀態
      desc: wuheSt2.layer > 0 ? "已學 " + wuheSt2.layer + " 層：25 秒攻擊 +22%、五行剋一切，技能頁四／上格放。" :
        wuheSt2.manual ? "0 層，去蘭州秦教頭考演武（8000 文）。" :
        wuheEligible() ? "五線齊啦，去少林／開封／泰山／白馬寺／南戴河商店買書（20000 文，Lv.35+）。" :
        "未齊五行：缺 " + wuheMissingText() + "。集齊先買得書。",
      chips: wuheSt2.layer > 0 ? mxChip("orb", "五合內功") +
          mxChip("check", wuheSt2.layer + " 層", "green")
        : mxChip("lock", wuheSt2.manual ? "未考演武" : "未齊五行", "dim"),
      btn: ""
    });
    if (!mxTrueSel || !entries.some(function (e) { return e.key === mxTrueSel; }))
      mxTrueSel = entries[0].key;
    var tSel = entries.filter(function (e) { return e.key === mxTrueSel; })[0];
    html += mxSkillWrap2(
      mxSkillDetailHtml(tSel.art, escapeHtml(tSel.name), escapeHtml(tSel.meta),
        escapeHtml(tSel.desc), "", null,
        tSel.btn ? '<div class="mxSkillDetailFoot">' + tSel.btn + "</div>" : ""),
      entries.map(function (e) {
        return mxSkillListCard("data-mxtruesel", e.key, mxTrueSel === e.key, e.locked,
          e.ico, e.name, "", e.chips);
      }).join(""));
    return html;
  }
  var grp = mxSkillCat === "internal" ? "internal" : mxSkillGrp;
  if (mxSkillCat === "weapon") {
    // fx3-132：武器掣收窄，普攻描述同一行右方細字，唔再佔成行大框
    var gpr = char.weaponProf[grp] || { exp: 0, lv: 1 };
    html += '<div class="mxStickyTabs mxWeaponRow"><span class="mxSubTabs mxWeaponTabs">' +
      WEAPON_ORDER.map(function (g) {
        return '<button class="mxSubTab" type="button" data-mxskillgrp="' + g + '" aria-pressed="' +
          String(mxSkillGrp === g) + '">' + mxIcon(g) + WEAPON_TYPES[g].name +
          (g === wt ? " · 使用中" : "") + "</button>";
      }).join("") + "</span>" +
      '<span class="mxBasicAtk"><b>' + WEAPON_TYPES[grp].name + "普攻三連</b> · " +
      WEAPON_TYPES[grp].desc + " · 熟練 Lv." + gpr.lv + " " + gpr.exp + "/" + (gpr.lv * 120) +
      "</span>" + helpHtml + "</div>";
  } else {
    html += '<div class="mxSkillStrip2 mxSkillStripSlim"><span><b>內功</b> · 唔限武器，吃心脈</span>' +
      '<span class="mxNote">五行相剋：金克木、木克土、土克水、水克火、火克金（剋 +15%）</span>' +
      helpHtml + "</div>";
  }
  var groupSkills = SKILL_DEFS.filter(function (def) { return def.weapon === grp; });
  var selDef = skillDef(mxSkillSel);
  if (!selDef || selDef.weapon !== grp) selDef = groupSkills[0] || null;
  var detailHtml = "";
  if (selDef) {
    var st = skillState(selDef.id), prog = layerProgress(st.layer, st.exp);
    var el2 = selDef.element && ELEMENTS[selDef.element] ? ELEMENTS[selDef.element] : null;
    var trueTag = (typeof isTrueSkill === "function" && isTrueSkill(selDef.id)) ? "真招 · " : "";
    var learned = st.layer > 0;
    detailHtml = mxSkillDetailHtml(
      mxIconImg("skill", selDef.id, "large", "mxFormArt", selDef.icon),
      escapeHtml(skillDisplayName(selDef)),
      // fx3-134：武器/內功分頁已講明、層數圖下已有，meta 只留
      // 真招標記、內功屬性同未學狀態，冇就成行唔出
      [trueTag ? "真招" : "",
       selDef.weapon === "internal" && el2 ? el2.name + "屬性" : "",
       learned ? "" : st.manual ? "未考演武" : "未買秘籍"]
        .filter(Boolean).join(" · "),
      // fx3-133：未學唔出招式描述/數值，只講點學
      learned ? escapeHtml(selDef.desc)
        : (st.manual ? "秘籍已食，未考演武。考過先放得出，學識先睇到招式詳情。"
                      : "未買秘籍。買書食咗再考演武，學識先睇到招式詳情。"),
      learned ? '<div class="mxBagStats mxSkillStats2">' +
        '<span class="mxBagStat"><span class="k">內力</span><b>' + selDef.mp + "</b></span>" +
        '<span class="mxBagStat"><span class="k">冷卻</span><b>' + selDef.cd + " 秒</b></span>" +
        (selDef.mult ? '<span class="mxBagStat"><span class="k">威力</span><b>×' + selDef.mult +
          (selDef.hits && selDef.hits > 1 ? "×" + selDef.hits + "段" : "") + "</b></span>" : "") +
        (selDef.range ? '<span class="mxBagStat"><span class="k">範圍</span><b>' + selDef.range + "</b></span>" : "") +
        (selDef.dur ? '<span class="mxBagStat"><span class="k">持續</span><b>' + selDef.dur + " 秒</b></span>" : "") +
      "</div>" : "",
      // fx3-135：已學唔出「來源」行；未學唔出灰底「點學」行，
      // 只留一段金字連結（06 wrapper 填入 slot，撳開先睇去邊買/考）
      learned ? [["層數加成", st.layer >= 10 ? "已滿 10 層 · 本層加成 +" + layerBonusText(st.layer)
          : "升 " + (st.layer + 1) + " 層威力 +3.5% · 本層加成 +" + layerBonusText(st.layer)]]
        : null,
      // fx3-134：上格掣搬去招名右邊（headBtnHtml），文字縮做
      // 「上格」/而家格位，逐格輪換講法放 title；未學冇掣冇空位，
      // 點學提示已經喺上面「點學」行同來源入口，唔再喺底重複
      "",
      // fx3-133：熟練度搬圖示下方，右欄唔再重複熟練行
      learned ? '<div class="mxArtProf"><div class="mxArtProfTx">' + mxIcon("exp") +
        escapeHtml(prog.text) + '</div><div class="mxBar"><i style="width:' + prog.pct + '%"></i></div></div>' : "",
      learned ? '<button class="mxBtn primary mxFormUseBtn mxHeadBtn" type="button" data-assign="' +
        selDef.id + '" title="撳一下逐格輪換頁三／四格位，撳到最後落格回復預設">' +
        mxIcon("swap") + assignLabel(selDef.id) + "</button>" : "");
  }
  html += mxSkillWrap2(detailHtml, groupSkills.map(mxSkillCard).join(""));
  return html;
};
