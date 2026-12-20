/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */
"use strict";
// fx3-175 大套用輪收尾（Phase E 版號 bump）：Phase A–D 套用
// 正式發布版。分層 paperdoll 仍只測試空間（暫緩），其餘
// 測試項目入正式真流程；beta 同步見 02_beta_web 10-live-fx。
// fx3-175 Phase D 驗收補充（正式）：普攻擊中圓圈兩模式都移除
// ——普攻路徑帶 basicHit 標記（玩家六武器/連擊/隊友、怪近戰/
// 遠程/捕快/聯機客人），mxFxImpact 認標記只出 burst 粒子唔出
// impact 環，素材模式照舊火花取代；技能/大招/衝鋒/機關冇標記
// 照舊有圈。命中窗保留做未標記路徑後備，兩模式都開。
// fx3-175 Phase B：正式真流程接線——死亡無彈窗（化墨→倒下圖
// →浮字細掣原地/安全區復活，懲罰/掉落/deathInfo 照舊一字
// 不改）、主動傳送出入（馬車/指導馬車/地圖馬車/脫困顯式
// opts.fx，邊界/系統/茶館同遊唔播）、升級光柱＋toast 延遲、
// 真 debuff 狀態映射（中毒/燃燒/冰凍來源標記）。素材模式先
// 行新流程，程式模式返舊彈窗/即時切圖/舊 toast。測試空間
// 模擬流程照舊獨立（auditSeq/auditDown），正式用 mxMatFlow
// 分開狀態，入測試空間守衛擋正式流程進行中，唔互相污染。
// fx3-175 Phase A 大套用輪：除分層（暫緩，pd guard 保持只測試）
// 外，測試空間視覺項目全部套入正式玩法。原則：正式跟設定
// 「技能特效：素材／程式」（mxMatEnabled，關素材返程式版），
// 參數用 registry 預設（mxMatParam），唔受測試面板調過嘅值
// 影響；測試空間內照跟面板開關滑桿對照，離場正式照行素材。
// 唔改版號/beta/後端/存檔/判定數值（版號之後統一）。
// fx3-174：分層防具首批布衣＋沙行衣入測試空間。包 876 檔，
// reference 層同試點逐字節相同（629 處核對），重用試點圖集，
// 只新打包兩套 armor＋hem 244 圖層＋183 遮罩（遮罩溢出 0），
// 三張圖集約 1.85MB，預載 277+3=280。換裝面板套裝加布衣／
// 沙行衣，染色只套 armor＋hem 層，自動輪換包四套循環。
// 只入測試空間，正式/beta/後端/存檔/判定唔郁。
// fx3-173：倒下／復活人物圖 48 張（六武器四方向 down＋
// revive 半跪）入測試空間：化墨播完換倒地圖（浮字細掣照
// fx3-172），復活金焰頭段倒地→中段半跪撐起→尾段企姿，
// 安全區傳送到埗先金焰半跪；面板「衝突審查」加人物圖開關
// 返灰化佔位對照，舊彈窗對照保留。主畫面右上加「測試空間」
// 細掣直接入（撳即預載，唔經設定頁同確認對話；設定頁舊入口
// 保留）。48 張 webp 約 1.84MB，預載 229+48=277。只入測試
// 空間，正式死亡／復活流程、beta、後端、存檔、判定唔郁。
// fx3-171：分層人物試點（華清套刀槍弓 108 格）入測試空間：
// 470 圖層＋61 遮罩裁邊半縮打包三張圖集（約 2.4MB，預載
// 226+3=229），按 anchors 圖層次序逐幀合成 cache（217×184，
// LRU 120），每幀只畫一張；入場/切換背景預熱當前武器 36 格。
// 一撳切套裝武器染色即收面板、自動輪換 2 秒、逐格檢視定格、
// 頂欄狀態細字；切換唔中斷行走出招打坐唔重置幀序。染色只套
// 防具層。順手抹走 hero-sword-right-atk3 靴後啡色雜點（同檔名，
// ?v= 版本號換 cache）。只入測試空間，唔批量，正式/beta/後端唔郁。
// fx3-170：打坐盤腿人物圖 24 張（六武器四方向）入測試空間。
// 打坐時換盤腿圖（跟當前武器＋方向，打坐中切武器/轉向即換）
// 加 fx3-169 氣流環，取代企姿壓縮；866×736 同抬手圖同規格、
// 同高 96 繪製，坐底 y=712 對企姿腳底 711，起身唔跳位。袍色
// 經 heroSpriteFrom 同行走圖同一換色路徑（髮色帶改 0.40–0.56，
// 盤腿頭頂喺畫布約 43%；袍係灰藍，藍判定門檻放寬到 b>r+6）；
// 武器光暈照舊，防具光邊跟坐姿比例。
// 面板「人物互動」加盤腿圖開關：關＝fx3-169 舊版（企姿壓縮＋
// 氣流環），氣流環開關獨立。24 張縮 webp 懶載入、登記入預載
// （人物互動類，202+24=226）。只入測試空間，正式照舊。
// fx3-169：人物互動第三批三款入測試空間（打坐氣流環／被鎖定
// 閃現／任務可交金感嘆號；釣魚/低血/隊長已取消）。打坐接真
// sitting 狀態：素材腳底錨取代程式綠橢圓＋上升粒子，企姿壓縮
// 維持（盤腿圖未返，唔造圖）。被鎖定只喺新怪首次 aggro 嗰吓
// 閃現 0.6 秒唔常駐，持續鎖定唔重播、解除再鎖先再閃。任務
// 可交錨 NPC 頭頂取代程式「!」記號（測試空間假 NPC 試放，
// 真 NPC 記號路徑同守衛），「?」照程式版。三張縮 1024
// alphaKey，預載 199+3=202。只入測試空間，正式照舊。
// fx3-168：人物一次性八款（升級/死亡/復活/傳送出入/聚氣完成/
// 受擊閃光/真技會心爆發）＋素材衝突審查 16 項流程修改入測試
// 空間逐項試（面板「衝突審查」分頁逐項開關＋試放＋時間滑桿）。
// 傳送/死亡/復活/升級用模擬流程：唔真切圖、唔真死、唔改正式
// 流程，離場全還原。八張縮 1024 alphaKey，預載 191+8=199。
// fx3-167：人物持續狀態十款入測試空間＋疊加規則。全身型
// （無敵＞護體＞燃燒＞中毒＞攻升＞防升＞氣場）只顯示最高
// 一款，其餘降腳下煙霧環染色＋buff HUD 單字圖示；局部型
// 治療/冰凍/暈眩/加速照顯示。有狀態氣場素材降半透明、
// 熄晒還原；燃燒 118 貼身細圈（氣場 150、護體 170）。
// 後層全圖＋前層下半淡疊（暈眩星全前層），唔遮樣貌名牌。
// 洗色 lighter 中位全 0/255，alphaKey＋正常疊加。試放純
// 視覺唔加真狀態；面板逐款開關＋四組合預設＋程式版對照。
// 預載登記自動跟 181+10=191。只入測試空間，正式照舊。
// fx3-166：規劃第一步——測試空間取消三樣程式畫（面板可開返對照，
// 正式玩法唔郁）：出招前搖光圈（十字敵我記號保留：友方十字、
// 敵方鋸齒環照畫）、技能補充粒子（前搖吸入 charge、命中 burst
// 補充批；命中火花素材、真技爆發粒子、投射物拖尾保留）、水面
// 波紋（測試場地冇水，面板試放水池對照；正式地圖池塘波紋唔郁）。
// 殘影拖尾、低血紅邊、NPC 記號、飛鴿風箏燈籠全部保留唔郁。
// 預載不變 181。
// fx3-165：層數星塵＋第三批五張入測試空間（用戶定案收貨）。
// 層數星塵環繞取代程式橢圓：出招先顯示（平時唔常駐，程式層數
// 橢圓同上升粒子喺素材模式收起）、按武器染色、層數越高副本
// 越多越亮加拖尾；化境/極魔火焰常駐照舊，兩層疊加分得清。
// buff 常駐腳環用煙霧環素材（地面壓扁、主題染色、多 buff
// 分圈）加上升光點素材，取代程式環同粒子，金鐘分層/HUD 倒數/
// 尾閃照舊。天氣雨/雪/花瓣紋理鏡像平鋪全屏（預渲染 pattern，
// 每幀一次 fillRect），面板切換＋關閉。全部只喺測試空間，
// 正式玩法零素材繪製；六張縮 1024、懶載入、入預載（175+6=181）。
// fx3-164：測試空間介面優化（用戶照列表確認＋右上角放控制面板）。
// 正式 HUD 無關元素（導航/打怪、聊天框+輸入、社交/選單/小地圖/
// 在線、右下技能簇、陣法掣、交談、全屏、經驗銀兩行）只喺
// body.mxTestActive 用 CSS display:none 隱藏，離場還原，正式玩法
// 零改動；FPS/控制面板/離開 chrome 移右上角，面板右上錨定。
// 下方置中分類列（刀劍槍拳弓暗器內功陣法普攻召喚十類）：撳分類
// 展開全部技能圖示格，撳招即試放（自動切武器、全招解鎖、
// 冷卻清零方便連試，唔改正式冷卻數值），陣法撳即試放、普攻
// 撳武器即切換兼普攻、召喚跟 fx3-161。自動戰鬥入場停、離場
// 跟 settings 影相還原（照舊）。FPS 修正：舊版每次 ShowChrome
// 都開多一條 rAF loop 疊加計幀（開關面板幾次就過千），加
// fpsLoopOn 守衛只准一條。群體木人只畫血條唔畫名牌/血量數字。
// 技能圖示用已整合 assets/icons，唔入預載，預載照 175。
// fx3-163：真技閃光＋地面衝擊波兩張入測試空間。真技觸發
// （mxFx3TrueRelease，前搖完嗰刻）播素材閃光（最盛第 8 格）
// ＋地面衝擊波（最盛第 9 格、壓扁 0.45 貼地擴散），取代程式
// 全屏閃光＋金紅雙環；「真・招式名」大字、震屏、粒子、判定、
// 傷害同真技 +45% 全部照舊。非均速格時總長 0.7 秒同程式版
// 一致：閃光頭七格快衝約 126ms 到最盛格對準觸發瞬間，之後
// 慢消散；衝擊波稍慢衝、約 227ms 到最盛格。繪製喺 effects
// 層（人物之上、傷害數字同大字 floaters 之下）唔遮數字大字。
// 洗色：lighter 疊淺綠地面主體色優勢中位約 54/255，金光保得
// 住但紅環暗部會洗淡，一律 alphaKey＋正常疊加保金紅雙環實色
// （同命中火花一致）。面板「投射物火花」分頁加真技開關逐款
// 對照程式版＋「試放真技」掣純視覺觸發（唔扣血）；真打法開
// 技能分頁「真技臨時解鎖」再放招一樣行素材版。層數光環舊款
// 火焰素材同化境氣場撞款已退回，維持程式版，唔入包。預載
// 登記自動跟 173+2=175。只入測試空間，正式真技照舊程式版。
// fx3-162：投射物四款＋命中火花三款入測試空間。投射物本體取代
// 程式線條（真透明單圖，向右飛行方向，程式旋轉；飛鏢自轉）：
// 弓普攻/弓技箭矢=箭、暗器技五鏢=飛鏢、暗器內功連射=針、
// 內功氣勁/怪物遠程噴吐=氣勁彈（怪物款按投射物顏色染色，
// 形狀照認得出）；判定/速度/傷害完全唔郁，尺寸跟程式視覺大小。
// 暗器普攻係即時命中冇飛行本體，照舊。命中火花：普通白灰細
// 火花、會心金色大爆發、格擋藍盾光紋，黑底 16 格縮 1024，
// 三張最盛都係第 4 格，快播 0.2 秒非均速第 4 格約 36–66ms
// 對準命中瞬間，取代程式 impact 環＋粒子；繪製喺 effects 層
// （傷害數字 floaters 之下）唔遮數字；同時上限 12 張，超額
// 普通火花唔出、會心/格擋頂走最舊普通。觸發真路徑：玩家打怪
// damageMonster（會心跟判定結果）、怪打玩家 damagePlayer
// （護盾吸收=格擋款，冇真格擋判定，另有面板試放）；閃避唔出。
// 洗色：lighter 疊淺綠地面主體色優勢中位普通/格擋 0、會心
// 32/255，一律 alphaKey＋正常疊加。預載登記自動跟 166+7=173。
// 只入測試空間，正式玩法/內測/後端/存檔/數值全部唔郁。
// fx3-161：八陣持久陣圖＋聚氣邊界齊套＋敵人預警紋理＋召喚真怪
// 入測試空間。六陣（長蛇/四象/八卦/雁行/風后/火麟）持久＋邊界
// 十二張跟 fx3-160 地載/天罡同一做法：聚氣邊界取代虛線框、
// 持續陣（四象/雁行/風后連地載）真 buff 期間持久陣圖常駐循環
// 取代程式地面環、爆發陣（長蛇/八卦/火麟連天罡）試放後純視覺
// 常駐預覽；檔名 sixiang=四象 four、yanxing=雁行 yan 對返遊戲
// id。十二張亮像素佔比 8.4–23.5%、lighter 疊淺地面主體優勢中位
// 0/255，一律 alphaKey＋正常疊加。敵人預警混合做法：形狀/鋸齒
// 邊/填充進度照舊程式畫（輪廓即判定唔郁），煞氣紋理（黑底深紅
// 16 格濃度階梯，alphaKey）平鋪裁剪入形狀、幀跟倒數進度映射
// （0.55–0.95 秒播得切，唔係自由循環），裂紋（真透明 16 格疏密
// 階梯，縮 1024 轉 webp 保 alpha）疊加由疏到密，落招前最後
// 15% 閃爍；普通怪淡紅、Boss 深紅加金邊程式染色。真怪出招
// 路徑（Boss 大招 mxTeleAdd、衝鋒蓄力線）同面板試放都行到。
// 面板新增「召喚真怪」：普通怪四型用現有怪種（爪擊小呆呆/咬擊
// 野狼/噴吐月牙白鷺/重擊沙蠍）＋Boss（華清黃虎/刑天/渤海蛟王
// 可揀），真 AI 追打/出招/預警，血攻按玩家能力縮放方便試；
// 擊殺零獎勵零任務零成就（killMonster 測試截走照舊）、唔寫存檔、
// 唔入聯機（mxtest 唔喺 ONLINE_ZONES）、打死自動重生、一鍵清場；
// 玩家保護：無敵開關（預設關，照食傷害睇受擊）＋低血自動回滿，
// 唔會真死出空間。怪物圖係程式繪製冇素材檔，唔入預載，唔影響
// 試放零等待。預載登記自動跟：152+12+2=166 張。只入測試空間，
// 正式玩法/內測/後端/存檔/數值全部唔郁。
// fx3-160：地載＋天罡持久陣圖同聚氣邊界四張入測試空間。
// 聚氣階段（試放陣圖最盛格前）邊界素材取代程式虛線框：地載
// 方形流光邊、天罡紫紅細環，覆蓋半徑 260 聚氣圈、地面壓扁
// 0.78、判定唔郁；另有面板「試放聚氣邊界」常駐預覽幾秒慢慢睇
// 範圍讀唔讀到，關素材開關同一掣出程式虛線版對照。發動後地載
// 持續期間（真 buff 4 秒）持久陣圖地面常駐循環取代程式地面環，
// HUD 倒數照舊；天罡係爆發陣冇持續窗口，試放後俾純視覺常駐
// 預覽（預設 6 秒循環，面板可調時間、熄開關即停），唔改正式
// 判定/持續時間。1600 黑底 16 格無縫循環中心留空，縮 1024；
// 淺色地面 lighter 會洗淡細線同冇咗暗部，一律 alphaKey＋正常
// 疊加（同八陣陣圖一致），中心留空唔遮人物。登記入預載來源，
// 入場預載清單自動由 148 變 152 張，預載核心零改動證明衍生
// 清單自動跟。只入測試空間，正式聚氣虛線/程式地面環照舊，
// 唔入內測、唔改後端/存檔/數值；其餘六陣素材未到，唔係本輪。
// fx3-159：入測試空間先預載全部素材、顯示進度、載齊先入場。
// 清單由各素材登記表衍生（MXTEST_PRELOAD_SOURCES 登記來源，
// 之後加素材登記埋就自動跟，唔寫死檔名）：技能特效 40＋陣法 8＋
// 玩家普攻三段 18＋怪物/Boss 普攻 8＋六武器四方向抬手 72＋
// 化境/極魔氣場 2＝148 張約 7.6MB。撳確認後先出深底進度畫面
// （真進度逐張跳、百分比＋已載/總數＋載緊邊類），6 張並發限流，
// decode 完先算完成；全部載齊先做影相/travelTo/解鎖全招，載入
// 期間 char/存檔零改動，頂部 FPS/控制面板/離開 chrome 未入場唔出。
// 取消即中止今次預載自己開嘅下載、返原地；失敗自動重試（共三次），
// 仍失敗停喺進度畫面列明邊張，俾重試/取消入場揀，唔齊唔入場。
// 用返現有 loader cache，入場後切武器/分頁/試放零下載等待；
// 第二次入場全部命中 cache，進度快速行到 100% 先入，唔重新下載。
// 記憶體：預載只下載＋decode＋登記源圖，alphaKey 唔即刻轉，
// 首次繪製先轉入 LRU cache（上限 24 張 1024 canvas，淘汰釋放
// backing、用時由源圖重轉，唔使重新下載），唔會為預載整 72 張
// 全尺寸 canvas 常駐；正式玩法懶載入照舊載入時即轉。抬手係
// 130 闊細 canvas 共約 4MB。
// 只改入場流程，正式玩法/內測/後端/存檔/判定數值全部唔郁。
// fx3-157：化境金色氣場＋極魔紅黑魔氣入測試空間。兩張 1600×1600
// 純黑底 16 格無縫循環、中間留空纏身形態（化境亮度約 15／極魔
// 約 9，刻意弱，唔搶技能特效），縮 1024 懶載入（入場／開開關／
// 切預覽只載當前一款）、唔入 PWA 預快取。化境（未揀極魔）用金
// 色、極魔用紅黑，面板可預覽另一款對照；循環約 1.6 秒一圈取代
// 程式紅黑雙環加光點同腳下層數／真技黃圈（套裝拖尾、怪物護盾
// 環、金鐘分層照舊）。像素模擬淺綠地面 lighter：金／紅主體色優
// 勢中位約 72／68/255 唔算洗淡，但極魔黑煙喺 lighter 下會成份
// 消失、紅黑層次冇晒，故兩款一律 alphaKey＋正常疊加保實色同黑
// 煙。分層跟金鐘做法：後層全圖喺人物後、前層只裁腳邊下半截淡
// 疊喺人物前（名牌喺人物之後先畫，唔會遮名牌；上半身同樣貌零
// 遮擋），纏身有前後深度又唔貼圖。人物中心錨點、氣場底對腳底
// 下少少，亮度照素材唔加。面板「境界氣場」開關對照程式圓圈版；
// 未載入完／破圖自動程式版後備。只入測試空間，正式照舊，唔入
// 內測、唔改後端；判定、數值、存檔完全唔郁。
// fx3-156：六武器抬手三格 v2 入測試空間。72 張 866×736 真透明
// （六武器×四方向×atk1 起勢／atk2 出手／atk3 收勢，人物置中、
// 腳底 y=711–712、全長武器；v1 433 闊短武器唔用）。六武器普攻
// 同技能出招播：atk1 起勢、atk2 對準普攻特效最盛第 5–6 格同
// 命中時刻（近戰普攻 0.09 秒、弓放箭／暗器擲出 0.064 秒入第
// 5 格、技能前搖完＋該招 hitDelay）、atk3 收勢後接返行走圖；
// 連擊三段共用同一組抬手，靠普攻特效分段。畫布闊一倍，繪製同
// 行走圖同高 96、中心錨點對玩家、腳底對位，人物唔跳位；袍色／
// 髮色跟行走圖同一換色快取。套裝人像只用喺裝備頁大圖，地圖
// 本來行基本衫行走圖，所以抬手照播基本衫版，唔會突然換衫；
// 武器光暈同高級防具光邊照舊疊。面板「抬手動作」全體＋逐武器
// 開關對照冇抬手版（關咗返行走圖＋程式武器揮動）。只入測試
// 空間，正式照舊，唔入內測、唔改後端；懶載入（入場／切武器／
// 開開關只載當前武器 12 張）、唔入 PWA 預快取，未載入完行返
// 行走圖後備。判定、傷害、節奏完全唔郁。
// ===== fx3-136 獨立測試空間（fx3-154 怪物＋Boss 普攻特效入駐、
 // fx3-152 六武器普攻特效素材入駐、
// fx3-137 真機修正、fx3-138 刀系五招齊、
// fx3-140 劍系五招入駐共十招、fx3-141 十招實測修正、
// fx3-142 槍系四招＋拳系五招入駐共十九招、
// fx3-144 弓系五招＋暗器系五招入駐共二十九招、
// fx3-145 落日弓播放窗修正＋漫天／孔雀亮度微降、
// fx3-146 內功十招入駐共三十九招＋持續效果顯示方案、
// fx3-147 buff HUD 疊層修正、fx3-148 陣法八陣素材入駐、
// fx3-149 烏龍擺尾重做收貨入駐共四十招齊、
// fx3-150 成套素材特效推廣正式玩法）=====
// fx3-154 追加：連擊第二、三段變化十二張入測試空間，六武器
// 三段各用對應素材（一段 fx-atk-<武器>、二段 -2 亮度約 13、
// 三段 -3 亮度約 16 氣勢遞增），唔再三段共用一張；第三段附加
// 打擊（劍追加劍氣、弓第二支箭）素材模式藏程式繪製、暗器第二
// 隻命中圈跟命中圈移除，唔再程式混搭，附加傷害照舊。十二張
// 像素模擬淺綠地面 lighter 主體色優勢跌到約 2–43/255，一律
// alphaKey＋正常疊加；縮 1024 懶載入（當前武器三段）、唔入
// PWA 預快取，只入測試空間。
// fx3-154：怪物＋Boss 普通攻擊特效素材入測試空間。普通怪四款
// （爪擊／咬擊／遠程噴吐／重擊拍地，亮度約 13）＋Boss 四款
// （巨爪撕裂／拍地衝擊波／扇形吐息／遠程爆發，亮度約 20），
// 1600 純黑 4×4、最盛第 6 格、中性白灰俾程式按怪物五行染色。
// 播約 0.25 秒（Boss 約 0.34 秒），最盛第 6 格對準命中（怪近戰
// 命中幀 0.14s／噴吐飛到目標），方向旋轉到目標；Boss 拍地同
// 遠程爆發中心爆發唔旋轉。按攻擊方式對應：近戰爪／咬、遠程
// 噴吐、重擊（大怪／衝鋒）拍地，Boss 用 Boss 款。像素模擬淺綠
// 地面 lighter：八張主體色優勢跌到約 7–17/255，一律 alphaKey＋
// 正常疊加，染色用快取畫布（五行色打底＋白芯疊返）。測試空間
// 內普攻命中圓圈移除：玩家普攻同怪物普攻、素材版同程式版命中
// 都唔畫 impact 衝擊環，淨素材／程式弧＋傷害數字，判定傷害唔郁；
// 技能命中環照舊。只入測試空間，正式玩法照舊（命中圈照畫），
// 唔入內測、唔改後端；縮 1024 懶載入、唔入 PWA 預快取，未載入
// 完／破圖自動程式版後備。
// fx3-152：六武器普通攻擊特效素材（刀劍槍拳弓暗器）入測試空間。
// 1600 純黑 4×4、最盛第 6 格、整體亮度約 13（刻意弱過技能約 42，
// 唔搶技能氣勢）；播約 0.25 秒，前五格 90ms 起勢、第 6 格對準
// 近戰命中幀（0.09s）／暗器銀光飛到目標，之後快速消散。旋轉到
// 攻擊方向、大小跟武器判定範圍，連擊二三段共用同一張。弓只出
// 離弦氣勁、箭本體照程式畫；暗器銀光跟住飛向目標。像素模擬淺綠
// 地面 lighter：六張主體色優勢跌到 0–48/255，一律 alphaKey＋正常
// 疊加。只入測試空間，正式普攻照舊，唔入內測、唔改後端。
// fx3-150：四十招技能素材＋八陣陣圖＋持續 buff／陣地面環 HUD
// 倒數由測試空間推廣到正式玩法（用戶批准）。正式參數照測試定案
// （普通 0.68／真技 0.9／陣 0.95 秒、命中第 7–8 格、逐招錨點
// 大小亮度、alphaKey／lighter 逐招、無前奏圈紅線、真技閃光減弱）；
// 測試面板開關滑桿只影響測試空間，正式跟設定「技能特效：素材／
// 程式」開關（預設素材，程式模式 buff 返舊文字膠囊）。素材按需
// 懶載入（預載當前技能頁＋已選陣法，唔一次過載 48 張）、alphaKey
// 載入時轉換一次快取、唔入 PWA 預快取；未載入完／破圖自動程式
// 後備。同屏素材上限：畫質滿 8 張、省 4 張，超上限嗰招行程式版
// （唔抑制程式本體，唔會空白），防多隊友同放跌幀。NPC 隊友招式
// 按武器代表招出素材、聯機隊友經 fx 訊息帶技能 id 出素材、陣法
// 真聚氣同步發動陣圖最盛格先套用陣技。判定／數值／存檔 key 唔郁。
// fx3-149：烏龍擺尾重做版（墨灰龍尾、尾鰭鱗紋可讀、向右扇形
// 橫掃）入測試空間，四十招技能特效齊。錨點照橫掃千軍：原點
// 對準玩家、旋轉到攻擊方向，圖寬＝技能距離×2，尾尖約到判定
// 距離。像素模擬淺綠地面 lighter：銀灰主體色優勢得約 7/255，
// alphaKey＋正常疊加保鱗紋層次。只入測試空間，正式照舊。
// fx3-148：陣法八陣俯視圓形陣圖入測試空間。聚氣照舊程式圈（試放
// 先畫返半徑 260、縱比 0.78 嘅程式聚氣圈），素材只取代發動爆發：
// 地面層展開、中心對聚氣圈中心、直徑 520、縱向壓扁 0.78 貼地面
// 透視，人物／木人樁之後先畫，唔遮人物判定；播 0.95 秒，最盛
// 第 7–8 格先套用陣技。像素模擬淺綠地面 lighter：八陣主體色優勢
// 全部跌到約 0–56/255，一律 alphaKey＋正常疊加。持續型四象／
// 地載／雁行／風后發動後改程式地面環常駐＋HUD 倒數（照 buff
// 方案），唔常駐播完整陣圖。只入測試空間，正式玩法照舊。
// fx3-147：新持續效果顯示開啟時收起舊文字 buff 膠囊（五招
// data-buff），唔同新倒數重疊，關閉即還原；倒數 HUD 由左邊直排
// 改狀態框／聊天框下方橫排換行（3＋2），JS 量度錨點下緣定位、
// 鉗喺搖桿上方，844×390 配 75%／110% 五 buff 都唔壓搖桿唔凸底。
// fx3-146：內功金鐘／吐納／紅蓮／雪燕／風雷／回春／厚土／大漠／
// 滄海／五合素材入測試空間（烏龍擺尾仍重做中，唔入）。像素模擬
// 淺綠地面 lighter 疊加：十招全部洗淡（主體色優勢跌到 0–44/255），
// 一律 alphaKey＋正常疊加。持續效果（金鐘／吐納／回春／厚土／五合）
// 顯示方案：施放播完整素材一次，常駐唔播完整圖——程式按主題色畫
// 腳下橢圓地面環＋少量上升粒子（透明度三四成呼吸），金鐘另加前後
// 拆層（同圖兩次，後層全圖人物後、前層裁剪下半截弧線人物前更淡），
// 剩餘時間 HUD 細圖示＋倒數圈，就快完閃兩下，多 buff 腳環分圈分色。
// 面板「持續效果顯示」開關可對照舊顯示；只喺測試空間生效。
// fx3-144：弓系穿雲／連珠／暴雨／落日／羿射＋暗器七月／銀鞍／
// 破魂／漫天／孔雀素材入測試空間（烏龍擺尾仍重做中，唔入）。像素
// 模擬淺綠地面 lighter 疊加：十招全部洗淡（主體色優勢跌到
// 0–51/255），故十招一律 alphaKey＋正常疊加。弓暗程式主體主要係
// 投射物（帶判定）：素材模式只藏投射物繪製，判定／傷害照舊行。
// 暗器主體佔格寬約 0.58–0.63，大小預設 1.2 倍補黑邊。
// fx3-142：槍系橫掃／風馳／毒蛇／回馬＋拳系野球／闖少林／羅漢／
// 分筋／降龍素材入測試空間（烏龍擺尾退回重做，唔入）。像素模擬
// 淺綠地面 lighter 疊加：九招全部洗淡（主體色優勢跌到 0–50/255，
// 同怒劈／劍系同類），故九招一律 alphaKey＋正常疊加；刀系其餘
// 四招照舊 lighter。拳系主體佔格寬約 0.72–0.77，大小預設 1.2 倍
// 補返黑邊，主體邊緣約到判定範圍。
// fx3-141：連擊里程碑派獎隔離漏洞封死（連擊數照顯示，唔派唔寫）；
// 入場收起主線任務條＋更新詳情彈窗、連擊膠囊移位避血條；斷浪提亮
// 1.2→1.08 減過曝；破軍／狂龍素材錨點跟突進落點；天外真技素材
// 模式全屏閃光減弱。
// fx3-140：劍系蒼松／月迷／三燕／流星／天外素材入測試空間。像素
// 模擬淺綠地面 lighter 疊加：五招全部洗淡（主體色優勢跌到 9–32/255，
// 同怒劈純紅同類），故五招一律黑底轉透明（alphaKey）＋正常疊加；
// 刀系其餘四招照舊 lighter（真機已確認理想，唔郁）。
// fx3-137：素材模式抑制程式主體殘留——狂龍斬突進 dash 紅線（直接入
// effects、繞過 mxFx3Fx 嘅 spin 抑制）同前奏蓄力圓圈；斷浪斬錨點
// 移向目標、旋轉分浪向攻擊方向、預設收細提亮；成就檢查測試內全擋。
// fx3-138：刀系第一批重做版四招（旋風／怒劈／破軍／斷浪正式檔）入
// 測試空間，連狂龍斬共五招；只入測試空間，正式玩法照舊程式特效。
// 用戶批准首批入駐：技能特效素材試點（狂龍斬／斷浪斬）。
// 原則（test-space-spec.md）：完全隔離——入場影相成個 char／settings／
// 位置／冷卻／狀態，離場原樣還原；測試期間 persist() 全擋（連 force），
// 擊殺木人樁唔派經驗銀兩掉落、唔入聯機世界層（mxtest 唔喺 ONLINE_ZONES，
// sendWorldStatus 另加守衛）、NPC 隊友唔跟入（companion/hero/guard/trap
// tick＋m6Drawables 全停）。還原失敗保底返蘭州城、狀態全滿。
// 新項目登記制：mxTestRegister({id,cat,catLabel,title,desc,controls})
// 登記開關／滑桿／選項／動作，控制面板自動出控制項，參數即時生效、
// 一鍵重置；之後陣法／幫會／靈寵初期版照登記入相應分頁，唔使改測試場。
var MXTEST_ZONE = "mxtest";
var MXTEST_CX = 1200, MXTEST_CY = 800;
ZONE_SIZE[MXTEST_ZONE] = [2400, 1600];
MAP_DEFS[MXTEST_ZONE] = {
  name: "測試空間", lv: "獨立測試", route: 999, field: true,
  ground: "#c9d2ae", alt: "#bcc79e", path: "#d9c8a0", accent: "#8c2b21",
  tree: "#3a6e4a",
  // safe 框放場外：isSafeHere 永遠 false（放得到招），小地圖靜態層唔爆
  safe: { x: -10000, y: -10000, w: 1, h: 1 },
  spawn: { x: MXTEST_CX, y: MXTEST_CY },
  sign: ["測試空間", "唔影響存檔"],
  buildings: [], stalls: [], trees: [], rocks: [], npcs: [], spawns: []
};
MAP_DEFS[MXTEST_ZONE]._zone = MXTEST_ZONE;
MONSTER_TYPES.mxtestdummy = {
  name: "木人樁", lv: 1, hp: 10000, atk: 0, exp: 0, silverMin: 0,
  silverMax: 0, aggroRange: 0, speed: 0, element: null,
  behavior: "melee", color: "dummy", skill: 0
};

var mxTest = {
  active: false, snap: null, tab: "fx", panelOpen: false,
  fps: 0, fpsFrames: 0, fpsAt: 0, fpsLoopOn: false, dockCat: null,
  suppressFormLeft: {},
  suppressNotBefore: 0, suppressUntil: 0,
  suppressDashUntil: 0, materialCastSid: null, dimTrueFlashUntil: 0,
  suppressProjLeft: 0, suppressProjUntil: 0, suppressProjOwner: null,
  fxImg: {}, fxImgState: {}, atkFxImg: {}, atkFxImgState: {},
  atkFxToasted: {},
  mobFxImg: {}, mobFxImgState: {}, mobFxTint: {}, mobFxToasted: {},
  basicHitUntil: 0, mobBasicHitUntil: 0, basicStage3Until: 0,
  raiseAnim: null, raiseToasted: false,
  auraImg: {}, auraImgState: {}, auraToasted: {},
  formFxImg: {}, formFxImgState: {}, formFxBursts: [],
  sustainFxImg: {}, sustainFxImgState: {},
  borderPreview: null, sustainPreview: null,
  warnImg: {}, warnImgState: {}, summonSeq: 0,
  projImg: {}, projImgState: {}, projTint: {},
  hitImg: {}, hitImgState: {},
  trueImg: {}, trueImgState: {},
  suppressFormFx: false,
  buffTotal: {}, buffParticleAt: {}, formParticleAt: {},
  orbitFxImgState: {}, orbitTint: {}, layerCast: null,
  weatherPattern: {}, waterPreviewUntil: 0,
  bodyImgState: {},
  onceImgState: {}, onceFx: [], auditSeq: null, auditInk: null,
  auditLockUntil: 0, auditTrueUntil: 0, auditIndoor: false,
  auditDown: false, auditDownPos: null, auditLevelLast: null,
  auditFormAnchor: {}, auditRingPreviewUntil: 0,
  auditFormPulseUntil: 0,
  interactImgState: {}, interactLockStart: 0,
  interactLockHeld: false, interactAggro: [],
  interactQuestNpc: null, meditatePoseLast: null,
  downPoseLast: null,
  pdImg: {}, pdImgState: {}, pdCache: {}, pdCacheOrder: [],
  pdLast: null, pdAutoTimer: null, pdWarmGen: 0, pdWarmTotal: 0,
  keepParticles: 0
};
// fx3-175 Phase B 正式流程狀態（同測試 audit* 完全分開）：
// seq 流程序列、down 倒下等待揀復活、ink 墨痕、invulnUntil
// 復活無敵窗、pinPos 流程期間釘位（操作鎖一部分）。
var mxMatFlow = { seq: null, down: false, downPos: null,
  ink: null, invulnUntil: 0, pinPos: null, lastKind: null };
function mxMatFlowBusy() {
  return !mxTest.active && !!(mxMatFlow.seq || mxMatFlow.down);
}

// ---- fx3-159 預載來源登記 ----
// 每類素材喺自己登記表旁邊登記一個來源函數，回傳預載項目；
// 入場清單即時由來源衍生，將來加素材/加類別登記埋自動跟。
var MXTEST_PRELOAD_SOURCES = [];
function mxTestPreloadSource(fn) { MXTEST_PRELOAD_SOURCES.push(fn); }
function mxTestPreloadList() {
  var out = [];
  MXTEST_PRELOAD_SOURCES.forEach(function (fn) {
    (fn() || []).forEach(function (item) { out.push(item); });
  });
  out.sort(function (a, b) {
    return (a.catOrder - b.catOrder) || (a.seq - b.seq);
  });
  return out;
}
var mxTestPreloadSeq = 0;
function mxTestSheetItem(key, cat, catOrder, name, stateBag, stateKey,
    loadFn) {
  return {
    key: key, cat: cat, catOrder: catOrder, name: name,
    seq: mxTestPreloadSeq++,
    isLoaded: function () { return stateBag[stateKey] === "loaded"; },
    isLoading: function () { return stateBag[stateKey] === "loading"; },
    load: loadFn,
    abort: function () { mxTestSheetAbort(key, stateBag, stateKey); }
  };
}

// ---- 登記制 ----
var MXTEST_REGISTRY = [];
var MXTEST_PARAMS = {};
var MXTEST_DEFAULTS = {};
function mxTestRegister(item) {
  MXTEST_REGISTRY.push(item);
  MXTEST_PARAMS[item.id] = {};
  MXTEST_DEFAULTS[item.id] = {};
  (item.controls || []).forEach(function (c) {
    MXTEST_PARAMS[item.id][c.key] = c.def;
    MXTEST_DEFAULTS[item.id][c.key] = c.def;
  });
}
function mxTestControl(itemId, key) {
  for (var i = 0; i < MXTEST_REGISTRY.length; i++) {
    if (MXTEST_REGISTRY[i].id !== itemId) continue;
    var cs = MXTEST_REGISTRY[i].controls || [];
    for (var j = 0; j < cs.length; j++) if (cs[j].key === key) return cs[j];
  }
  return null;
}
function mxTestParam(itemId, key) {
  var bag = MXTEST_PARAMS[itemId];
  return bag ? bag[key] : undefined;
}
// fx3-175：正式參數拎 registry 預設，測試面板調過嘅值唔殘留
// 影響正式；測試內照拎面板值。mxMatEnabled 定義喺下面
// （function 宣告 hoist，呢度呼叫冇問題）。
function mxMatParam(itemId, key) {
  if (mxTest.active) return mxTestParam(itemId, key);
  var bag = MXTEST_DEFAULTS[itemId];
  return bag ? bag[key] : undefined;
}
// fx3-175：素材開關統一入口。測試內逐項面板 toggle 全開先行
// 素材（對照程式版）；正式唔睇面板，一律跟 mxMatEnabled 設定。
function mxMatToggle(itemId) {
  if (!mxTest.active) return mxMatEnabled();
  for (var i = 1; i < arguments.length; i++)
    if (!mxTestParam(itemId, arguments[i])) return false;
  return true;
}
// fx3-175：懶載入節流。未載入先載、載緊/已載唔重複、失敗
// 30 秒內唔逐幀重試打爆網絡（正式觸發點逐幀呼叫都安全）；
// 未載入完呼叫方行程式後備，唔空白。
var mxMatLoadTry = {};
function mxMatEnsureLoad(key, state, loadFn) {
  if (state === "loaded" || state === "loading") return false;
  var now = Date.now();
  if (now - (mxMatLoadTry[key] || 0) < 30000) return false;
  mxMatLoadTry[key] = now;
  loadFn();
  return true;
}
function mxTestSetParam(itemId, key, val) {
  var c = mxTestControl(itemId, key);
  if (!c || !MXTEST_PARAMS[itemId]) return;
  if (c.type === "slider") {
    val = Number(val);
    if (!isFinite(val)) val = c.def;
    val = Math.max(c.min, Math.min(c.max, val));
    if (c.step) val = Math.round(val / c.step) * c.step;
    val = Math.round(val * 1000) / 1000;
  } else if (c.type === "toggle") {
    val = !!val;
  }
  MXTEST_PARAMS[itemId][key] = val;
  if (c.onChange) c.onChange(val);
}
function mxTestResetParams() {
  MXTEST_REGISTRY.forEach(function (item) {
    (item.controls || []).forEach(function (c) {
      if (c.type === "action") return;
      MXTEST_PARAMS[item.id][c.key] = MXTEST_DEFAULTS[item.id][c.key];
    });
  });
  // 副作用跟返預設：武器還原、真技收起、木人樁重建
  mxTestPdStopAuto();
  mxTestApplyTrueSkill(false);
  mxTestEquipWeaponType("orig", true);
  mxTestLoadFormationFxImages();
  if (mxTest.active && mxTestAuraOn()) mxLoadAuraImage();
  mxTestRenderBuffHud();
  if (mxTest.active) mxTestBuildDummies();
  mxTestRenderPanel();
  showToast("測試參數已重置返預設。", 2200);
}
function mxTestCategories() {
  var seen = {}, out = [];
  MXTEST_REGISTRY.forEach(function (item) {
    if (seen[item.cat]) return;
    seen[item.cat] = true;
    out.push({ cat: item.cat, label: item.catLabel || item.cat });
  });
  return out;
}

// ---- 技能特效素材試點登記 ----
var MXTEST_FX = {
  // 錨點跟 fx-integration-notes 形狀類別；suppressForm 係素材模式要
  // 抑制嘅程式主體（粒子／命中閃光照舊），dash 係突進紅線抑制。
  whirl: {
    src: "assets/fx-whirl.webp",
    // 中心圓圈：圖中心對準玩家，唔旋轉；直徑＝判定半徑×2×1.1
    diameter: function (def) { return def.range * 2 * 1.1; },
    rotate: false, suppressForm: "spin", suppressCount: 1, hitDelay: 0.09
  },
  fury: {
    src: "assets/fx-fury.webp",
    // 向右扇形：原圖原點喺格寬約 0.32、扇尖約 0.89；原點對準玩家、
    // 成圖旋轉到攻擊方向，圖寬＝技能距離×2，扇尖約到距離×1.14
    //（視覺餘量），扇高同判定扇形（half 1.0）相若。
    diameter: function (def) { return def.range * 2; },
    rotate: true, anchorXFrac: 0.32,
    // fx3-139：呢招素材係純紅，lighter 疊加喺淺綠地面會洗成淡桃色
    // 橢圓（真機片證實，紅色優勢得 45/255），扇形讀唔出、似冇顯示。
    // 載入時將黑底轉透明（alphaKey），繪製用正常疊加保住實紅。
    alphaKey: true,
    suppressForm: "circle", suppressCount: 1, hitDelay: 0.09
  },
  pojun: {
    src: "assets/fx-pojun.webp",
    // 中心圓圈（突進後三段旋）：中心跟玩家、唔旋轉；直徑＝三段旋
    // 半徑 155×2×1.1，同狂龍斬一樣抑制突進 dash 紅線＋三段 spin。
    diameter: function () { return 155 * 2 * 1.1; },
    // fx3-141：素材喺突進前已開始播，錨點跟玩家落點，唔留起點
    rotate: false, followPlayer: true,
    suppressForm: "spin", suppressCount: 3,
    dash: true, hitDelay: 0.08
  },
  duanlang: {
    src: "assets/fx-duanlang.webp",
    // fx3-137 真機定案：原圖分浪縫係直線、浪尖向上；旋轉令浪縫沿
    // 攻擊方向、浪尖指向目標，先睇得出分浪。錨點移向目標（見放招
    // 掛鉤），預設收細 0.78 倍。fx3-138 換正式檔：新檔主體本身較
    // 光（最盛格主體均亮高過試點檔約 8%），提亮由 1.35 降到 1.2，fx3-141 實測中心過曝再降到 1.08，
    // 連對比／飽和維持試點定案觀感，唔過曝。
    diameter: function (def) { return def.range * 2 * 1.1; },
    rotate: true, rotateOffset: Math.PI / 2,
    sizeMul: 0.78, brightMul: 1.08, contrast: 1.18, saturate: 1.25,
    anchorShift: true,
    suppressForm: "spin", suppressCount: 1, hitDelay: 0.09
  },
  kuanglong: {
    src: "assets/fx-kuanglong.webp",
    // spinDash 半徑 170：圖直徑＝判定半徑×2×視覺餘量 1.1（fx-integration-notes）
    diameter: function () { return 170 * 2 * 1.1; },
    rotate: true, followPlayer: true, // 龍頭向右；錨點跟突進落點
    suppressForm: "spin", suppressCount: 3, dash: true, hitDelay: 0.08
  },
  // ---- fx3-140 劍系五招 ----
  // 向右直線／穿身類原圖主體約佔格寬 0.12–0.88：原點（0.12）對準
  // 玩家、成圖旋轉到攻擊方向，圖寬＝技能距離×1.35，尖約到距離
  // （0.88−0.12）×1.35≈1.03 倍，尾唔入玩家身後。判定唔郁。
  cangsong: {
    src: "assets/fx-cangsong.webp",
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.12, alphaKey: true,
    suppressForms: { bolt: 3 }, fallbackForm: "bolt", hitDelay: 0.07
  },
  yuemi: {
    src: "assets/fx-yuemi.webp",
    // 中心圓圈：劍陣結喺目標腳下（zone 半徑 165），圖中心對準目標、
    // 唔旋轉；直徑＝判定半徑×2×1.1。
    diameter: function (def) { return def.range * 2 * 1.1; },
    rotate: false, anchorTarget: true, alphaKey: true,
    suppressForms: { zone: 1 }, fallbackForm: "zone", hitDelay: 0.12
  },
  sanyan: {
    src: "assets/fx-sanyan.webp",
    // 穿身：原點對準放招前玩家位置（突進後唔跟漂移）、旋轉到攻擊
    // 方向；抑制突進 dash 線＋其後四段 bolt。
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.13, anchorOrigin: true, alphaKey: true,
    suppressForms: { bolt: 4 }, trueExtraForms: { bolt: 2 },
    dash: true, fallbackForm: "bolt", hitDelay: 0.04
  },
  liuxing: {
    src: "assets/fx-liuxing.webp",
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.14, alphaKey: true,
    suppressForms: { bolt: 6 }, fallbackForm: "bolt", hitDelay: 0.07
  },
  tianwai: {
    src: "assets/fx-tianwai.webp",
    // 劍系真技（真技全程 0.9 秒，面板真技開關／滑桿照定案）：穿身
    // 原點對準放招前玩家位置、旋轉到攻擊方向；抑制 dash 線，真技
    // 額外兩段 bolt 一併抑制。
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.13, anchorOrigin: true, alphaKey: true,
    suppressForms: { bolt: 0 }, trueExtraForms: { bolt: 2 },
    dash: true, fallbackForm: "bolt", hitDelay: 0.04
  },
  // ---- fx3-142 槍系四招＋拳系五招（烏龍擺尾退回重做，唔入）----
  // 九招像素模擬淺綠地面 lighter 全部洗淡，一律 alphaKey 正常疊加。
  hengsao: {
    src: "assets/fx-hengsao.webp",
    // 向右扇形（fan half 1.25）：主體格寬約 0.39–0.86，原點對準
    // 玩家、旋轉到攻擊方向，圖寬＝技能距離×2，扇尖約到距離×1.04。
    diameter: function (def) { return def.range * 2; },
    rotate: true, anchorXFrac: 0.34, alphaKey: true,
    suppressForms: { circle: 1 }, fallbackForm: "circle", hitDelay: 0.09
  },
  wulong: {
    src: "assets/fx-wulong.webp",
    // 向右扇形（fan half 1.05）：主體格寬約 0.38–0.89，原點對準
    // 玩家、旋轉到攻擊方向，圖寬＝技能距離×2，尾尖約到距離。
    diameter: function (def) { return def.range * 2; },
    rotate: true, anchorXFrac: 0.38, alphaKey: true,
    suppressForms: { circle: 1 }, fallbackForm: "circle", hitDelay: 0.09
  },
  fengchi: {
    src: "assets/fx-fengchi.webp",
    // 向右穿身（dashPierce 三段）：原點對準放招前玩家位置、旋轉到
    // 攻擊方向；抑制 dash 線＋其後兩段 beam，真技額外兩段一併抑制。
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.14, anchorOrigin: true, alphaKey: true,
    suppressForms: { beam: 2 }, trueExtraForms: { beam: 2 },
    dash: true, fallbackForm: "beam", hitDelay: 0.04
  },
  dushe: {
    src: "assets/fx-dushe.webp",
    // 向右直線（beamLine 一段）：原點對準玩家、旋轉到攻擊方向，
    // 圖寬＝技能距離×1.35，蛇頭約到距離。
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.10, alphaKey: true,
    suppressForms: { beam: 1 }, fallbackForm: "beam", hitDelay: 0.07
  },
  huima: {
    src: "assets/fx-huima.webp",
    // 槍系真技（真技全程 0.9 秒，閃光素材模式照 fx3-141 減弱）：
    // 向右穿身四段，抑制 dash 線＋三段 beam，真技額外兩段一併抑制。
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.11, anchorOrigin: true, alphaKey: true,
    suppressForms: { beam: 3 }, trueExtraForms: { beam: 2 },
    dash: true, fallbackForm: "beam", hitDelay: 0.04
  },
  // 拳系五招中心圓圈：主體佔格寬約 0.72–0.77，大小預設 1.2 倍
  // 補黑邊，主體邊緣約到判定範圍；唔旋轉。掌風圈類（palmZone）
  // 圖中心跟判定圈中心（玩家前方 offset），唔係玩家腳下。
  yeqiu: {
    src: "assets/fx-yeqiu.webp",
    diameter: function (def) { return def.range * 2 * 1.1; },
    rotate: false, alphaKey: true, sizeMul: 1.2,
    suppressForms: { circle: 4 }, trueExtraForms: { circle: 2 },
    fallbackForm: "circle", hitDelay: 0.05
  },
  chuanshaolin: {
    src: "assets/fx-chuanshaolin.webp",
    diameter: function () { return 140 * 2 * 1.1; },
    rotate: false, alphaKey: true, sizeMul: 1.2, anchorOffset: 90,
    suppressForms: { zone: 1 }, fallbackForm: "zone", hitDelay: 0.12
  },
  luohan: {
    src: "assets/fx-luohan.webp",
    diameter: function () { return 155 * 2 * 1.1; },
    rotate: false, alphaKey: true, sizeMul: 1.2, anchorOffset: 60,
    suppressForms: { zone: 1 }, fallbackForm: "zone", hitDelay: 0.12
  },
  fenjin: {
    src: "assets/fx-fenjin.webp",
    diameter: function (def) { return def.range * 2 * 1.1; },
    rotate: false, alphaKey: true, sizeMul: 1.2,
    suppressForms: { circle: 6 }, trueExtraForms: { circle: 2 },
    fallbackForm: "circle", hitDelay: 0.05
  },
  xianglong: {
    src: "assets/fx-xianglong.webp",
    // 拳系真技（真技全程 0.9 秒，閃光素材模式照 fx3-141 減弱）：
    // 掌風圈半徑 200、中心玩家前方 70。
    diameter: function () { return 200 * 2 * 1.1; },
    rotate: false, alphaKey: true, sizeMul: 1.2, anchorOffset: 70,
    suppressForms: { zone: 1 }, fallbackForm: "zone", hitDelay: 0.12
  },
  // ---- fx3-144 弓系五招＋暗器系五招（烏龍擺尾仍重做中，唔入）----
  // 十招像素模擬淺綠地面 lighter 全部洗淡，一律 alphaKey 正常疊加。
  // 弓暗程式主體主要係投射物（spawnProjectile 帶判定）：suppressProj
  // 只藏嗰幾支箭／鏢嘅繪製，飛行判定同傷害照舊，唔郁數值。
  chuanyun: {
    src: "assets/fx-chuanyun.webp",
    // 向右直線（pierceArrow 一箭）：原點對準玩家、旋轉到攻擊方向，
    // 圖寬＝技能距離×1.35，箭尖約到距離；藏一支貫穿箭繪製。
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.11, alphaKey: true,
    suppressProj: 1, fallbackForm: "bolt", hitDelay: 0.10
  },
  lianzhu: {
    src: "assets/fx-lianzhu.webp",
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.14, alphaKey: true,
    suppressProj: 3, fallbackForm: "bolt", hitDelay: 0.10
  },
  baoyu: {
    src: "assets/fx-baoyu.webp",
    // 箭雨向下（rain 半徑 165）：圖中心對準落點範圍中心（目標腳下）、
    // 唔旋轉；直徑＝判定半徑×2×1.1。抑制程式 rain 形，兩段判定照舊。
    diameter: function () { return 165 * 2 * 1.1; },
    rotate: false, anchorTarget: true, alphaKey: true,
    suppressForms: { rain: 1 }, fallbackForm: "rain", hitDelay: 0.28
  },
  luori: {
    src: "assets/fx-luori.webp",
    diameter: function (def) { return def.range * 1.35; },
    rotate: true, anchorXFrac: 0.13, alphaKey: true,
    suppressProj: 2, fallbackForm: "bolt", hitDelay: 0.10,
    // fx3-145：四階弓前搖 0.402 秒，照 hitDelay 對齊第 7 格要等
    // 0.252 秒素材先起播，頭四分一秒畫面空白（前奏圈又已抑制），
    // 實測 0.12／0.22 秒截圖完全未見箭影。提早 0.16 秒起播：
    // 0.092 秒見起勢、第 8 格最盛約 0.397 秒啱啱對準放箭一刻，
    // 之後消散陪住雙箭飛行，判定同投射物完全唔郁。
    startLead: 0.16
  },
  yishe: {
    src: "assets/fx-yishe.webp",
    // 弓系真技（真技全程 0.9 秒，閃光素材模式照 fx3-141 減弱）：
    // 箭雨向下半徑 185，中心對準落點、唔旋轉。
    diameter: function () { return 185 * 2 * 1.1; },
    rotate: false, anchorTarget: true, alphaKey: true,
    suppressForms: { rain: 1 }, fallbackForm: "rain", hitDelay: 0.28
  },
  // 暗器五招向右扇形散射：主體格寬約 0.27–0.90，起點約格寬 0.30
  // 對準玩家、向右張開旋轉到攻擊方向；圖寬＝技能距離×1.5 再預設
  // 放大 1.2 倍補黑邊，鏢尖約到判定距離。程式扇形 circle 同鏢
  // 繪製一併抑制，鏢嘅飛行判定照舊。
  qiyue: {
    src: "assets/fx-qiyue.webp",
    diameter: function (def) { return def.range * 1.5; },
    rotate: true, anchorXFrac: 0.30, alphaKey: true, sizeMul: 1.2,
    suppressForms: { circle: 1 }, suppressProj: 5,
    fallbackForm: "circle", hitDelay: 0.08
  },
  yinan: {
    src: "assets/fx-yinan.webp",
    // 扇形散射＋突進（fanDash）：錨點跟突進落點（鏢由落點撒出），
    // 抑制 dash 線＋扇形 circle＋七支鏢繪製。
    diameter: function (def) { return def.range * 1.5; },
    rotate: true, anchorXFrac: 0.30, alphaKey: true, sizeMul: 1.2,
    followPlayer: true, dash: true,
    suppressForms: { circle: 1 }, suppressProj: 7,
    fallbackForm: "circle", hitDelay: 0.06
  },
  pohun: {
    src: "assets/fx-pohun.webp",
    diameter: function (def) { return def.range * 1.5; },
    rotate: true, anchorXFrac: 0.30, alphaKey: true, sizeMul: 1.2,
    suppressForms: { circle: 1 }, suppressProj: 5,
    fallbackForm: "circle", hitDelay: 0.08
  },
  mantian: {
    src: "assets/fx-mantian.webp",
    diameter: function (def) { return def.range * 1.5; },
    rotate: true, anchorXFrac: 0.30, alphaKey: true, sizeMul: 1.2, brightMul: 0.9,
    suppressForms: { circle: 1 }, suppressProj: 7,
    fallbackForm: "circle", hitDelay: 0.08
  },
  kongque: {
    src: "assets/fx-kongque.webp",
    // 暗器系真技（真技全程 0.9 秒，閃光素材模式照 fx3-141 減弱）：
    // 十二鏢散射，鏢繪製全藏、判定照舊。
    diameter: function (def) { return def.range * 1.5; },
    rotate: true, anchorXFrac: 0.30, alphaKey: true, sizeMul: 1.2, brightMul: 0.9,
    suppressForms: { circle: 1 }, suppressProj: 12,
    fallbackForm: "circle", hitDelay: 0.08
  },
  // ---- fx3-146 內功十招（烏龍擺尾仍重做中，唔入）----
  // 十招像素模擬淺綠地面 lighter 全部洗淡，一律 alphaKey 正常疊加。
  // 主體佔格寬約 0.67–0.76。增益五招（buff）中心圓圈喺玩家身上
  // 唔旋轉、錨點跟玩家；施放播完整素材一次，常駐顯示行下面
  // MXTEST_BUFFS 方案，唔常駐播完整圖。程式 shield 形抑制。
  jinzhong: {
    src: "assets/fx-jinzhong.webp",
    diameter: function () { return 210; },
    rotate: false, alphaKey: true, followPlayer: true, buff: true,
    suppressForms: { shield: 1 }, fallbackForm: "shield", hitDelay: 0.05
  },
  tuna: {
    src: "assets/fx-tuna.webp",
    diameter: function () { return 200; },
    rotate: false, alphaKey: true, followPlayer: true, buff: true,
    suppressForms: { shield: 1 }, fallbackForm: "shield", hitDelay: 0.05
  },
  honglian: {
    src: "assets/fx-honglian.webp",
    // 中心圓圈群攻（aoe 半徑 175）：圖中心對準玩家、唔旋轉，
    // 直徑＝判定半徑×2×1.1；程式 circle 形（full）抑制。
    diameter: function (def) { return def.range * 2 * 1.1; },
    rotate: false, alphaKey: true,
    suppressForms: { circle: 1 }, fallbackForm: "circle", hitDelay: 0.09
  },
  xueyan: {
    src: "assets/fx-xueyan.webp",
    // 目標爆發：圖中心對準目標位置、唔旋轉；程式投射物只藏繪製，
    // 飛行判定同減速照舊。
    diameter: function () { return 250; },
    rotate: false, anchorTarget: true, alphaKey: true,
    suppressProj: 1, fallbackForm: "bolt", hitDelay: 0.25
  },
  fenglei: {
    src: "assets/fx-fenglei.webp",
    // 目標爆發，雷由上劈下：圖中心推高，雷尖落到目標身上。
    diameter: function () { return 270; },
    rotate: false, anchorTarget: true, anchorYOffset: -70, alphaKey: true,
    suppressProj: 1, fallbackForm: "bolt", hitDelay: 0.25
  },
  huichun: {
    src: "assets/fx-huichun.webp",
    diameter: function () { return 200; },
    rotate: false, alphaKey: true, followPlayer: true, buff: true,
    suppressForms: { shield: 1 }, fallbackForm: "shield", hitDelay: 0.05
  },
  houtuo: {
    src: "assets/fx-houtuo.webp",
    diameter: function () { return 200; },
    rotate: false, alphaKey: true, followPlayer: true, buff: true,
    suppressForms: { shield: 1 }, fallbackForm: "shield", hitDelay: 0.05
  },
  damo: {
    src: "assets/fx-damo.webp",
    diameter: function (def) { return def.range * 2 * 1.1; },
    rotate: false, alphaKey: true,
    suppressForms: { circle: 1 }, fallbackForm: "circle", hitDelay: 0.09
  },
  canghai: {
    src: "assets/fx-canghai.webp",
    diameter: function () { return 260; },
    rotate: false, anchorTarget: true, alphaKey: true,
    suppressProj: 1, fallbackForm: "bolt", hitDelay: 0.25
  },
  wuhe: {
    src: "assets/fx-wuhe.webp",
    // 五合歸元真技規格：播放全程 0.9 秒（唔跟普通招滑桿），
    // 中心圓圈喺玩家身上唔旋轉，五色主題。
    diameter: function () { return 240; },
    rotate: false, alphaKey: true, followPlayer: true, buff: true,
    duration: 0.9,
    suppressForms: { shield: 1 }, fallbackForm: "shield", hitDelay: 0.05
  }
};
// fx3-146 持續效果顯示：邊招係持續效果、主題色（腳環／粒子／HUD
// 倒數圈共用）。五合五色分段畫環。只喺測試空間＋面板開關開住先生效。
var MXTEST_BUFFS = [
  { sid: "jinzhong", color: "#c9a441" },
  { sid: "tuna", color: "#2e7d74" },
  { sid: "huichun", color: "#3f7a34" },
  { sid: "houtuo", color: "#c98a4a" },
  { sid: "wuhe", color: "#e8b84b",
    colors: ["#c9a441", "#3f7a34", "#2e6e9a", "#c0392b", "#c98a4a"] }
];
function mxTestFxEnabled(sid) {
  return !!(mxTestParam("fx", "fxAll") && mxTestParam("fx", "fx_" + sid));
}

// fx3-152 普攻特效：錨點原點對玩家（暗器中心跟銀光飛），圖寬跟
// 武器判定範圍放大，主體尖端約到判定距離；判定本身唔郁。
var MXTEST_ATK_FX = {
  blade: { name: "刀普攻", src: "assets/fx-atk-blade.webp", src2: "assets/fx-atk-blade-2.webp",
    src3: "assets/fx-atk-blade-3.webp",
    diameter: 190, anchorXFrac: 0.24 },
  sword: { name: "劍普攻", src: "assets/fx-atk-sword.webp", src2: "assets/fx-atk-sword-2.webp",
    src3: "assets/fx-atk-sword-3.webp",
    diameter: 180, anchorXFrac: 0.22 },
  spear: { name: "槍普攻", src: "assets/fx-atk-spear.webp", src2: "assets/fx-atk-spear-2.webp",
    src3: "assets/fx-atk-spear-3.webp",
    diameter: 240, anchorXFrac: 0.22 },
  fist: { name: "拳普攻", src: "assets/fx-atk-fist.webp", src2: "assets/fx-atk-fist-2.webp",
    src3: "assets/fx-atk-fist-3.webp",
    diameter: 170, anchorXFrac: 0.28 },
  bow: { name: "弓普攻", src: "assets/fx-atk-bow.webp", src2: "assets/fx-atk-bow-2.webp",
    src3: "assets/fx-atk-bow-3.webp",
    diameter: 250, anchorXFrac: 0.30 },
  dart: { name: "暗器普攻", src: "assets/fx-atk-dart.webp", src2: "assets/fx-atk-dart-2.webp",
    src3: "assets/fx-atk-dart-3.webp",
    diameter: 180, anchorXFrac: 0.5, travel: true }
};
function mxTestAtkFxEnabled(wt) {
  return mxMatToggle("attack", "atkAll", "atk_" + wt);
}
function mxTestAtkFxKey(wt, stage) { return wt + "-" + (stage || 1); }
// fx3-159 通用素材載入：五類 sheet（技能/陣法/普攻/怪普攻/氣場）
// 共用同一 loader，返 Promise<"loaded"|"error"|"cancelled">，
// 預載排程同原有懶載入共用同一 cache/狀態，唔會重複下載。
// decode 完先標 loaded；30 秒未完當失敗俾重試/程式後備。
var mxTestSheetWaiters = {};
var mxTestSheetImgs = {};
function mxTestSheetSettle(key, status) {
  var ws = mxTestSheetWaiters[key] || [];
  delete mxTestSheetWaiters[key];
  ws.forEach(function (w) { w(status); });
}
// alphaKey canvas LRU：源圖留低（瀏覽器圖片 cache 可回收解碼），
// 轉好嘅 1024 canvas 最多常駐 24 張，淘汰釋放 backing，
// 之後要用由源圖即時重轉（唔使重新下載）。
var MXTEST_ALPHA_CAP = 24;
var mxTestAlphaSrc = {};
var mxTestAlphaCanvas = {};
var mxTestAlphaOrder = [];
function mxTestAlphaTouch(key) {
  var i = mxTestAlphaOrder.indexOf(key);
  if (i >= 0) mxTestAlphaOrder.splice(i, 1);
  mxTestAlphaOrder.push(key);
  while (mxTestAlphaOrder.length > MXTEST_ALPHA_CAP) {
    var old = mxTestAlphaOrder.shift();
    var cv = mxTestAlphaCanvas[old];
    delete mxTestAlphaCanvas[old];
    if (cv && cv.width) { cv.width = 0; cv.height = 0; }
  }
}
function mxTestAlphaRegister(key, img) {
  mxTestAlphaSrc[key] = img;
  var cv = mxTestAlphaKeyImage(img);
  mxTestAlphaCanvas[key] = cv;
  mxTestAlphaTouch(key);
  return cv;
}
function mxTestAlphaCanvasFor(key) {
  var cv = mxTestAlphaCanvas[key];
  if (cv && cv.width) { mxTestAlphaTouch(key); return cv; }
  var img = mxTestAlphaSrc[key];
  if (!img) return null;
  cv = mxTestAlphaKeyImage(img);
  mxTestAlphaCanvas[key] = cv;
  mxTestAlphaTouch(key);
  return cv;
}
function mxTestSheetLoad(key, src, stateBag, stateKey, alphaKey,
    onLoaded, onError, deferAlpha) {
  return new Promise(function (resolve) {
    var st = stateBag[stateKey];
    if (st === "loaded") { resolve("loaded"); return; }
    (mxTestSheetWaiters[key] = mxTestSheetWaiters[key] || [])
      .push(resolve);
    if (st === "loading") return; // 已有人載緊，等同一批
    stateBag[stateKey] = "loading";
    var img = new Image();
    mxTestSheetImgs[key] = img;
    var timer = setTimeout(function () { fail(); }, 30000);
    function fail() {
      if (mxTestSheetImgs[key] !== img) return; // 已取消/被新載入取代
      delete mxTestSheetImgs[key];
      clearTimeout(timer);
      stateBag[stateKey] = "error";
      if (onError) onError();
      mxTestSheetSettle(key, "error");
    }
    img.onload = function () {
      if (mxTestSheetImgs[key] !== img) return;
      if (!img.naturalWidth || !img.naturalHeight) { fail(); return; }
      var done = function () {
        if (mxTestSheetImgs[key] !== img) return;
        delete mxTestSheetImgs[key];
        clearTimeout(timer);
        var out = img;
        if (alphaKey) {
          // 預載 deferAlpha：只登記源圖，首次繪製先轉 canvas
          //（mxTestAlphaCanvasFor），唔為預載整幾十張全尺寸
          // canvas 常駐；正式懶載入照舊即轉。
          mxTestAlphaSrc[key] = img;
          if (!deferAlpha) out = mxTestAlphaRegister(key, img);
        }
        if (onLoaded) onLoaded(out);
        stateBag[stateKey] = "loaded";
        mxTestSheetSettle(key, "loaded");
      };
      if (img.decode) img.decode().then(done, fail);
      else done();
    };
    img.onerror = fail;
    img.src = src + "?v=" + (window.BUILD_VERSION || "");
  });
}
function mxTestSheetAbort(key, stateBag, stateKey) {
  if (stateBag[stateKey] !== "loading") return false;
  var img = mxTestSheetImgs[key];
  delete mxTestSheetImgs[key];
  if (img) {
    img.onload = null; img.onerror = null;
    try { img.src = ""; } catch (e) {}
  }
  delete stateBag[stateKey];
  mxTestSheetSettle(key, "cancelled");
  return true;
}
function mxLoadAtkFxImage(wt, stage, deferAlpha) {
  if (!MXTEST_ATK_FX[wt]) return Promise.resolve("error");
  stage = stage || 1;
  var key = mxTestAtkFxKey(wt, stage);
  var src = stage === 2 ? MXTEST_ATK_FX[wt].src2 :
    stage === 3 ? MXTEST_ATK_FX[wt].src3 : MXTEST_ATK_FX[wt].src;
  return mxTestSheetLoad("atk:" + key, src, mxTest.atkFxImgState, key,
    true,
    function (out) {
      mxTest.atkFxImg[key] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(MXTEST_ATK_FX[wt].name + "第" + stage +
          "段素材載入失敗，暫用程式普攻後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
function mxTestLoadAtkFxStages(wt) {
  [1, 2, 3].forEach(function (st) { mxLoadAtkFxImage(wt, st); });
}
function mxTestLoadAtkFxImages() {
  // 懶載入：只載當前武器三段，唔一次過載晒十八張
  //（入測試空間預載就六武器三段全載，見預載來源登記）
  if (typeof char !== "undefined" && char)
    mxTestLoadAtkFxStages(currentWeaponType(char));
}
mxTestPreloadSource(function () {
  var out = [];
  Object.keys(MXTEST_ATK_FX).forEach(function (wt) {
    [1, 2, 3].forEach(function (stage) {
      var key = mxTestAtkFxKey(wt, stage);
      out.push(mxTestSheetItem("atk:" + key, "普攻", 2,
        MXTEST_ATK_FX[wt].name + "第" + stage + "段",
        mxTest.atkFxImgState, key,
        function () { return mxLoadAtkFxImage(wt, stage, true); }));
    });
  });
  return out;
});
// 普攻格時（ms，合共 250）：前五格 90ms 起勢，第 6 格最盛對準
// 命中，之後快速消散；第 16 格全黑唔用。
var MXTEST_ATK_FRAME_W = [10, 14, 18, 22, 26, 34, 28, 24,
  20, 18, 14, 10, 6, 4, 2, 0];
function mxTestAtkFrameAt(elapsedSec, totalSec) {
  if (!(totalSec > 0)) return 15;
  var ms = elapsedSec / totalSec * 250 + 0.001, acc = 0;
  for (var i = 0; i < 16; i++) {
    acc += MXTEST_ATK_FRAME_W[i];
    if (ms < acc) return i;
  }
  return 15;
}
// fx3-156 六武器抬手三格：方向跟攻擊角度揀四方向，排程以命中
// 時刻為軸（atk1 命中前、atk2 命中起 120ms、atk3 之後 180ms）。
var MXTEST_RAISE_DIRS = ["front", "right", "back", "left"];
var MXTEST_RAISE_WEAPONS = {
  blade: "刀", sword: "劍", spear: "槍",
  fist: "拳", bow: "弓", dart: "暗器"
};
function mxTestRaiseEnabled(wt) {
  wt = wt || (char ? currentWeaponType(char) : null);
  return !!(wt && MXTEST_RAISE_WEAPONS[wt] &&
    mxMatToggle("raise", "raiseAll", "raise_" + wt));
}
function mxTestRaiseDirFromAngle(ang) {
  var c = Math.cos(ang || 0), sn = Math.sin(ang || 0);
  if (Math.abs(c) >= Math.abs(sn)) return c < 0 ? "left" : "right";
  return sn < 0 ? "back" : "front";
}
function mxTestRaiseSprite(wt, dir, frame) {
  if (!char || !MXTEST_RAISE_WEAPONS[wt] ||
      typeof heroSpriteFrom !== "function") return null;
  var k = dir + "-atk" + frame;
  return heroSpriteFrom("heroraise|" + wt + "|" + k + "|" + char.robe +
    "|" + char.hair,
    "assets/hero-" + wt + "-" + k + ".webp?v=" +
      (window.BUILD_VERSION || ""),
    ROBES[char.robe].robe, HAIRS[char.hair]);
}
function mxTestLoadRaiseImages(wt) {
  wt = wt || (char ? currentWeaponType(char) : null);
  if (!MXTEST_RAISE_WEAPONS[wt]) return;
  MXTEST_RAISE_DIRS.forEach(function (dir) {
    [1, 2, 3].forEach(function (f) { mxTestRaiseSprite(wt, dir, f); });
  });
}
// fx3-159 抬手單張預載：用返 heroSpriteFrom 換色 cache（onload
// 入面已畫細 canvas＋換色＋空白檢查，ready 即 decode 完）。
// 失敗 entry 會留 retryAt，預載重試前清走即刻再載，唔等冷卻。
function mxTestRaiseKey(wt, dir, frame) {
  return "heroraise|" + wt + "|" + dir + "-atk" + frame + "|" +
    char.robe + "|" + char.hair;
}
function mxTestLoadRaiseOne(item) {
  return new Promise(function (resolve) {
    var key = item.raiseKey;
    var cache = (typeof _heroSpriteCache !== "undefined")
      ? _heroSpriteCache : {};
    var entry = cache[key];
    if (entry && entry.ready) { resolve("loaded"); return; }
    if (entry && !entry.ready && entry.retryAt > 0)
      delete cache[key]; // 上次失敗，今次即刻重試
    item._raiseStarted = !cache[key];
    mxTestRaiseSprite(item.wt, item.dir, item.frame);
    var waited = 0;
    var iv = setInterval(function () {
      waited += 40;
      if (item._cancelled) {
        clearInterval(iv); resolve("cancelled"); return;
      }
      var e = cache[key];
      if (e && e.ready) {
        clearInterval(iv); resolve("loaded"); return;
      }
      if ((e && e.retryAt > 0) || !e || waited >= 30000) {
        clearInterval(iv); resolve("error");
      }
    }, 40);
  });
}
mxTestPreloadSource(function () {
  var out = [];
  if (!char) return out;
  var dirName = { front: "正面", right: "右向", back: "背面",
    left: "左向" };
  Object.keys(MXTEST_RAISE_WEAPONS).forEach(function (wt) {
    MXTEST_RAISE_DIRS.forEach(function (dir) {
      [1, 2, 3].forEach(function (frame) {
        var item = {
          key: "raise:" + wt + ":" + dir + ":" + frame,
          cat: "抬手", catOrder: 3, seq: mxTestPreloadSeq++,
          name: MXTEST_RAISE_WEAPONS[wt] + "抬手" + dirName[dir] +
            "第" + frame + "格",
          wt: wt, dir: dir, frame: frame,
          raiseKey: mxTestRaiseKey(wt, dir, frame),
          isLoaded: function () {
            var e = (typeof _heroSpriteCache !== "undefined")
              ? _heroSpriteCache[item.raiseKey] : null;
            return !!(e && e.ready);
          },
          isLoading: function () {
            var e = (typeof _heroSpriteCache !== "undefined")
              ? _heroSpriteCache[item.raiseKey] : null;
            return !!(e && !e.ready && !(e.retryAt > 0));
          },
          load: function () { return mxTestLoadRaiseOne(item); },
          abort: function () {
            item._cancelled = true;
            if (!item._raiseStarted) return;
            var cache = (typeof _heroSpriteCache !== "undefined")
              ? _heroSpriteCache : {};
            var e = cache[item.raiseKey];
            if (e && !e.ready) {
              if (e.img) {
                e.img.onload = null; e.img.onerror = null;
                try { e.img.src = ""; } catch (err) {}
              }
              delete cache[item.raiseKey];
            }
          }
        };
        out.push(item);
      });
    });
  });
  return out;
});
function mxTestStartRaise(kind, ang, hitDelaySec, sid, wt) {
  wt = wt || (char ? currentWeaponType(char) : null);
  if (!char || dead || !mxTestRaiseEnabled(wt)) return;
  if (currentWeaponType(char) !== wt) return;
  var now = Date.now();
  var hitAt = now + Math.max(0, hitDelaySec || 0) * 1000;
  mxTest.raiseAnim = {
    kind: kind, sid: sid || null, wt: wt,
    dir: mxTestRaiseDirFromAngle(ang),
    startAt: now, hitAt: hitAt, endAt: hitAt + 300
  };
  mxTestLoadRaiseImages(wt);
}
function mxTestRaiseFrameAt(now) {
  var a = mxTest.raiseAnim;
  if (!a || now < a.startAt || now >= a.endAt) return 0;
  if (now < a.hitAt) return 1;
  if (now < a.hitAt + 120) return 2;
  return 3;
}
function mxTestRaiseCurrent() {
  if (!char || dead || !mxTest.raiseAnim) return null;
  if (!mxTestRaiseEnabled(mxTest.raiseAnim.wt)) return null;
  if (currentWeaponType(char) !== mxTest.raiseAnim.wt) return null;
  var frame = mxTestRaiseFrameAt(Date.now());
  if (!frame) return null;
  var cv = mxTestRaiseSprite(mxTest.raiseAnim.wt,
    mxTest.raiseAnim.dir, frame);
  if (!cv || cv.width < 2 || cv.height < 2) return null;
  return { cv: cv, frame: frame, dir: mxTest.raiseAnim.dir,
    wt: mxTest.raiseAnim.wt, anim: mxTest.raiseAnim };
}
// fx3-157 化境／極魔氣場：16 格無縫循環纏身，後層全圖＋前層
// 下半淡疊（金鐘分層做法），取代程式雙環光點同腳下黃圈。
var MXTEST_AURA = {
  huajing: { name: "化境金色氣場", src: "assets/fx-aura-huajing.webp" },
  jimo: { name: "極魔紅黑魔氣", src: "assets/fx-aura-jimo.webp" }
};
function mxTestAuraKind() {
  // 正式一律跟真境界，面板預覽另一款只影響測試空間
  var pick = mxTest.active
    ? (mxTestParam("aura", "kind") || "auto") : "auto";
  if (pick === "huajing" || pick === "jimo") return pick;
  var f = (typeof char !== "undefined" && char && char.m7)
    ? char.m7.faction : null;
  return (f === "huajing" || f === "jimo") ? f : null;
}
function mxTestAuraOn() {
  return !!(char && !dead &&
    mxMatToggle("aura", "auraAll") && mxTestAuraKind());
}
function mxTestAuraReady() {
  // 未載入完／破圖唔抑制程式版，自動後備唔會冇氣場
  return mxTestAuraOn() &&
    mxTest.auraImgState[mxTestAuraKind()] === "loaded";
}
function mxLoadAuraImage(kind, deferAlpha) {
  kind = kind || mxTestAuraKind();
  var f = MXTEST_AURA[kind];
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("aura:" + kind, f.src, mxTest.auraImgState,
    kind, true,
    function (out) {
      mxTest.auraImg[kind] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active && !mxTest.auraToasted[kind]) {
        mxTest.auraToasted[kind] = true;
        showToast(f.name + "素材載入失敗，暫用程式圓圈後備。", 3000);
      }
      if (mxTest.active) mxTestRenderPanel();
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return Object.keys(MXTEST_AURA).map(function (kind) {
    return mxTestSheetItem("aura:" + kind, "氣場", 4,
      MXTEST_AURA[kind].name, mxTest.auraImgState, kind,
      function () { return mxLoadAuraImage(kind, true); });
  });
});
function mxTestAuraFrameAt(time, durSec) {
  if (!(durSec > 0)) durSec = 1.6;
  var t = ((time % durSec) + durSec) % durSec;
  return Math.min(15, Math.floor(t / durSec * 16));
}
function mxTestDrawAuraLayer(front, time) {
  if (!mxTestAuraReady()) return;
  var kind = mxTestAuraKind();
  var img = mxTestAlphaCanvasFor("aura:" + kind);
  if (!img || !(img.naturalWidth || img.width)) return;
  var size = mxMatParam("aura", "size") || 1;
  var dur = mxMatParam("aura", "duration") || 1.6;
  // 主體約佔格闊 0.72、高 0.86：格 150 出主體約 108×129，
  // 同程式雙環闊度相若；底對腳底下 8、上緣到頭頂上約 28。
  var d = 150 * size;
  var cx = player.x, cy = player.y + 8 * size - d * 0.43;
  var frame = mxTestAuraFrameAt(mxTestAuraFrameTime(time), dur);
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  ctx.save();
  ctx.globalCompositeOperation = "source-over"; // alphaKey 實色
  if (front) {
    // 前層只裁腳邊下半截淡疊：纏身深度，唔遮上半身／樣貌；
    // 名牌喺人物之後先畫，唔會遮名牌。
    ctx.beginPath();
    ctx.rect(cx - d / 2, player.y - 8, d, d / 2);
    ctx.clip();
    ctx.globalAlpha = 0.45 * mxTestBodyAuraAlphaMul();
  } else {
    ctx.globalAlpha = 0.92 * mxTestBodyAuraAlphaMul();
  }
  ctx.drawImage(img, sx, sy, 256, 256, cx - d / 2, cy - d / 2, d, d);
  ctx.restore();
}

// ---- fx3-165 層數星塵／buff 煙霧環＋上升光點／天氣紋理 ----
// 六張黑底素材 alphaKey 正常疊加（lighter 喺淺地面會洗色）。
var MXTEST_ORBIT_FX = {
  orbit: { name: "層數星塵環繞", src: "assets/fx-layer-orbit.webp" },
  buffRing: { name: "buff煙霧環", src: "assets/fx-buff-ring.webp" },
  buffRise: { name: "buff上升光點", src: "assets/fx-buff-rise.webp" },
  rain: { name: "天氣雨紋理", src: "assets/fx-weather-rain.webp" },
  snow: { name: "天氣雪紋理", src: "assets/fx-weather-snow.webp" },
  petal: { name: "天氣花瓣紋理", src: "assets/fx-weather-petal.webp" }
};
function mxLoadOrbitFxImage(id, deferAlpha) {
  var f = MXTEST_ORBIT_FX[id];
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("orbitfx:" + id, f.src,
    mxTest.orbitFxImgState, id, true,
    function () { if (mxTest.active) mxTestRenderPanel(); },
    function () {
      if (mxTest.active) {
        showToast(f.name + "素材載入失敗，暫用程式版後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
function mxTestLoadOrbitFxImages() {
  Object.keys(MXTEST_ORBIT_FX).forEach(function (id) {
    mxLoadOrbitFxImage(id);
  });
}
mxTestPreloadSource(function () {
  return Object.keys(MXTEST_ORBIT_FX).map(function (id) {
    return mxTestSheetItem("orbitfx:" + id, "層數/buff/天氣", 5,
      MXTEST_ORBIT_FX[id].name, mxTest.orbitFxImgState, id,
      function () { return mxLoadOrbitFxImage(id, true); });
  });
});
function mxTestOrbitReady(id) {
  return mxTest.orbitFxImgState[id] === "loaded" &&
    !!mxTestAlphaCanvasFor("orbitfx:" + id);
}
// 通用染色：白金/灰白素材打主題色底、白芯疊返保層次，512 快取
function mxTestOrbitTinted(id, color) {
  var base = mxTestAlphaCanvasFor("orbitfx:" + id);
  if (!base || !color) return base;
  var key = id + "|" + color;
  if (mxTest.orbitTint[key]) return mxTest.orbitTint[key];
  try {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    var g = c.getContext("2d");
    g.drawImage(base, 0, 0, 512, 512);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = color;
    g.fillRect(0, 0, 512, 512);
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 0.35;
    g.drawImage(base, 0, 0, 512, 512);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "destination-in";
    g.drawImage(base, 0, 0, 512, 512);
    mxTest.orbitTint[key] = c;
    return c;
  } catch (e) { return base; }
}
function mxTestLayerMatOn() {
  return mxMatToggle("orbit", "layerAll");
}
function mxTestLayerMatReady() {
  return mxTestLayerMatOn() && mxTestOrbitReady("orbit");
}
function mxTestBuffMatOn() {
  return mxMatToggle("orbit", "buffMat");
}
function mxTestBuffMatReady() {
  return mxTestBuffMatOn() && mxTestOrbitReady("buffRing") &&
    mxTestOrbitReady("buffRise");
}
// fx3-175 正式天氣排程：每 10 分鐘一段，hash(zone,段) 確定性
// 決定（同區同時段所有人一致，唔使後端）；約 40% 時段有天氣，
// 其餘無天氣，唔全天候常駐。款式按區域偏向：雪偏高山
// （泰山/少林/塔爾寺/秦嶺）、花瓣偏城鎮華清白馬、雨其他野外。
// 室內停：茶館內景（mxSInst tea / mxtea）同演武場唔落天氣；
// 安全區城鎮照有花瓣（室外街道）。段首尾 20 秒淡入淡出。
var MXMAT_WEATHER_SNOW = { taishan: 1, shaolin: 1, taer: 1,
  qinling: 1 };
var MXMAT_WEATHER_PETAL = { city: 1, zhengzhou: 1, kaifeng: 1,
  huaqing: 1, baima: 1 };
function mxMatWeatherKindAt(z, ts) {
  if (!z || z === "arena" || z === "mxtea" || z === MXTEST_ZONE)
    return "off";
  var slot = Math.floor((ts || Date.now()) / 600000);
  var str = z + "|" + slot, h = 2166136261;
  for (var i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  if (((h >>> 0) % 100) >= 40) return "off";
  if (MXMAT_WEATHER_SNOW[z]) return "snow";
  if (MXMAT_WEATHER_PETAL[z]) return "petal";
  return "rain";
}
function mxMatWeatherAlphaMul() {
  if (mxTest.active) return 1;
  var into = (Date.now() % 600000) / 1000;
  return Math.max(0, Math.min(1, into / 20, (600 - into) / 20));
}
function mxTestWeatherKind() {
  if (!mxTest.active) {
    if (!mxMatEnabled() || typeof char === "undefined" || !char ||
        dead) return "off";
    if (typeof mxSInst !== "undefined" && mxSInst &&
        mxSInst.kind === "tea") return "off"; // audit8 室內停
    return mxMatWeatherKindAt(
      typeof zone !== "undefined" ? zone : null, Date.now());
  }
  // fx3-168 第8項：室內（模擬茶館內景）停天氣，遮罩之下播照舊
  if (mxTest.auditIndoor && mxTestAuditOn(8)) return "off";
  return mxTestParam("orbit", "weather") || "off";
}
// 出招觸發星塵：層數跟嗰招（面板滑桿指定層數優先，方便對照），
// 顯示窗跟招式節奏約 0.9 秒淡入淡出，平時唔常駐。
function mxTestLayerCast(sid) {
  if (!mxTestLayerMatOn() || !char) return;
  var def = sid ? skillDef(sid) : null;
  var pick = mxMatParam("orbit", "layerPick") || 0;
  var layer = pick > 0 ? pick
    : (def && char.skills[def.id] ? char.skills[def.id].layer : 0) ||
      mxFx3AuraLayer() || 5;
  var wt = def && def.weapon !== "internal" ? def.weapon
    : currentWeaponType(char);
  var windMs = 0;
  try {
    windMs = def ? Math.round(mxFxWindupTime(def) * 1000) : 0;
  } catch (e) {}
  mxTest.layerCast = {
    start: Date.now(),
    burstAt: Date.now() + Math.max(120, windMs),
    until: Date.now() + Math.max(900, windMs + 520),
    layer: Math.max(1, Math.min(10, layer)), wt: wt,
    internal: !!(def && def.weapon === "internal")
  };
  if (!mxTestOrbitReady("orbit"))
    mxMatEnsureLoad("orbitfx:orbit", mxTest.orbitFxImgState.orbit,
      function () { mxLoadOrbitFxImage("orbit"); });
}
function mxTestTryLayerOrbit() {
  if (!mxTest.active) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTestLayerCast(null);
  mxTest.layerCast.until = Date.now() + 2200; // 試放睇耐啲
  mxTest.layerCast.start = Date.now();
}
function mxTestDrawLayerOrbit(time) {
  var cast = mxTest.layerCast;
  if (!cast || !mxTestLayerMatReady() || dead) return 0;
  var now = Date.now();
  if (now > cast.until) { mxTest.layerCast = null; return 0; }
  var fade = mxTestLayerAlphaAt(cast, now); // fx3-168 第10項包絡
  if (fade <= 0) return 0;
  var layer = cast.layer;
  var col = cast.internal ? "#f2d16b"
    : (MXFX_WEAPON[cast.wt] ? MXFX_WEAPON[cast.wt].color : "#f2d16b");
  var img = mxTestOrbitTinted("orbit", col);
  if (!img) return 0;
  // 層數越高：越大、越亮、副本越多（光點越密）、高層加拖尾
  var copies = 1 + Math.floor((layer - 1) / 3); // 1-3層1份 4-6層2份 7-10層3份
  var w = (138 + layer * 7) * (mxMatParam("orbit", "layerSize") || 1);
  var h = w * 0.64;
  var baseAlpha = (0.34 + layer * 0.055) * fade;
  var rot = time * (0.7 + layer * 0.09);
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  for (var i = 0; i < copies; i++) {
    ctx.save();
    ctx.translate(player.x, player.y - 30);
    ctx.rotate(rot + i * Math.PI * 2 / (copies + 1));
    ctx.globalAlpha = Math.min(0.95, baseAlpha * (i ? 0.72 : 1));
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
  if (layer >= 7) { // 高層拖尾：後面兩份淡影
    for (var k = 1; k <= 2; k++) {
      ctx.save();
      ctx.translate(player.x, player.y - 30);
      ctx.rotate(rot - k * 0.22);
      ctx.globalAlpha = baseAlpha * (0.34 - k * 0.1);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
  }
  ctx.restore();
  return copies;
}
// buff 素材腳環：煙霧環壓扁貼地＋上升光點，逐 buff 分圈分色
function mxTestDrawBuffGroundMat(list, time) {
  var drawn = 0;
  ctx.save();
  list.forEach(function (b, idx) {
    if (b.formation) return;
    // fx3-168 第9項：buff 環貼腳細（基準 40，陣圖/邊界喺外）
    var r = (mxTestAuditRingRadii().buff - 6) + idx * 11;
    var breathe = 0.62 + 0.14 * Math.sin(time * 2.4 + idx * 1.3);
    if (b.remain <= 3) breathe = Math.sin(time * 10) > 0 ? 0.95 : 0.3;
    var col = b.colors
      ? b.colors[Math.floor(time * 2) % b.colors.length] : b.color;
    var ring = mxTestOrbitTinted("buffRing", col);
    var rise = mxTestOrbitTinted("buffRise", col);
    if (ring) {
      var w = r * 2.9, h = w * 0.4;
      ctx.save();
      ctx.translate(player.x, player.y + 4);
      ctx.rotate(time * 0.16 * (idx % 2 ? -1 : 1) + idx);
      ctx.globalAlpha = breathe;
      ctx.drawImage(ring, -w / 2, -h / 2, w, h);
      ctx.restore();
      drawn++;
    }
    if (rise) {
      var rw = r * 1.9, rh = rw * 1.05;
      var bob = Math.sin(time * 1.8 + idx * 1.7) * 4;
      ctx.globalAlpha = breathe * 0.8;
      ctx.drawImage(rise, player.x - rw / 2,
        player.y + 6 - rh + bob, rw, rh);
    }
  });
  ctx.restore();
  return drawn;
}
// 天氣紋理：鏡像平鋪預渲染 pattern（2×2 鏡像令邊界無縫），
// 每幀只一次 fillRect＋pattern 平移，唔逐粒畫。
function mxTestWeatherPattern(kind) {
  if (mxTest.weatherPattern[kind]) return mxTest.weatherPattern[kind];
  var base = mxTestAlphaCanvasFor("orbitfx:" + kind);
  if (!base) return null;
  var tile = 512;
  var c = document.createElement("canvas");
  c.width = tile * 2; c.height = tile * 2;
  var g = c.getContext("2d");
  g.drawImage(base, 0, 0, tile, tile);
  g.save(); g.translate(tile * 2, 0); g.scale(-1, 1);
  g.drawImage(base, 0, 0, tile, tile); g.restore();
  g.save(); g.translate(0, tile * 2); g.scale(1, -1);
  g.drawImage(base, 0, 0, tile, tile); g.restore();
  g.save(); g.translate(tile * 2, tile * 2); g.scale(-1, -1);
  g.drawImage(base, 0, 0, tile, tile); g.restore();
  var pat = ctx.createPattern(c, "repeat");
  mxTest.weatherPattern[kind] = pat;
  return pat;
}
var MXTEST_WEATHER_SPEED = {
  rain: { vx: -130, vy: 460, alpha: 0.75 },
  snow: { vx: -34, vy: 96, alpha: 0.9 },
  petal: { vx: -78, vy: 64, alpha: 0.9 }
};
function mxTestDrawWeather(time) {
  var kind = mxTestWeatherKind();
  if (kind === "off" || !MXTEST_WEATHER_SPEED[kind]) return false;
  if (!mxTestOrbitReady(kind)) {
    mxMatEnsureLoad("orbitfx:" + kind, mxTest.orbitFxImgState[kind],
      function () { mxLoadOrbitFxImage(kind); });
    return false;
  }
  var pat = mxTestWeatherPattern(kind);
  if (!pat) return false;
  var sp = MXTEST_WEATHER_SPEED[kind];
  var sway = kind === "petal" ? Math.sin(time * 0.9) * 26 : 0;
  var ox = ((sp.vx * time + sway) % 1024 + 1024) % 1024;
  var oy = ((sp.vy * time) % 1024 + 1024) % 1024;
  var vw = (typeof lastView !== "undefined" && lastView.vw) || 844;
  var vh = (typeof lastView !== "undefined" && lastView.vh) || 390;
  ctx.save();
  ctx.globalAlpha = sp.alpha *
    (mxMatParam("orbit", "weatherAlpha") || 1) *
    mxMatWeatherAlphaMul();
  ctx.translate(cam.x - 1024 + ox, cam.y - 1024 + oy);
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, vw + 2048, vh + 2048);
  ctx.restore();
  return true;
}


// ---- fx3-167 人物持續狀態十款＋疊加規則 ----
// 全身型（護罩鐘/火焰纏身/光柱/毒霧/攻防氣焰環，佔滿人物
// 高度）同一時間只顯示優先序最高一款：無敵＞護體＞燃燒＞
// 中毒＞攻升＞防升＞化境/極魔氣場（身份底層）；輸咗嘅全身型
// 降做腳下煙霧環染色＋buff HUD 圖示。局部型（治療上升綠霧、
// 冰凍腳下冰晶、暈眩頭頂星、加速兩側風紋）唔佔全身位，
// 照顯示唔降級。有任何狀態開住，氣場素材透明度減半，
// 全部熄即還原；燃燒貼身細圈（118，約氣場 150 嘅 0.79、
// 護體 170 嘅 0.69），同氣場大火焰拉開距離。試放純視覺，
// 唔真加 buff/debuff、唔改判定數值。洗色：lighter 疊淺綠
// 地面主體色優勢中位十款全部 0/255（冰凍 19），一律
// alphaKey＋正常疊加保實色。16 格無縫循環約 1.6 秒一圈。
var MXTEST_BODY_FX = [
  { id: "invincible", name: "無敵", glyph: "無", color: "#f2a541",
    kind: "full", pri: 100, size: 182 },
  { id: "shield", name: "護體", glyph: "護", color: "#f2c14e",
    kind: "full", pri: 90, size: 170 },
  { id: "burn", name: "燃燒", glyph: "燃", color: "#ff6a2a",
    kind: "full", pri: 80, size: 118 },
  { id: "poison", name: "中毒", glyph: "毒", color: "#9b4dca",
    kind: "full", pri: 70, size: 158 },
  { id: "atkup", name: "攻升", glyph: "攻", color: "#e5484d",
    kind: "full", pri: 60, size: 148 },
  { id: "defup", name: "防升", glyph: "防", color: "#d9a441",
    kind: "full", pri: 50, size: 148 },
  { id: "heal", name: "治療", glyph: "療", color: "#57c84d",
    kind: "local", pri: 0, size: 148 },
  { id: "freeze", name: "冰凍", glyph: "冰", color: "#4da3ff",
    kind: "local", pri: 0, size: 152 },
  { id: "stun", name: "暈眩", glyph: "暈", color: "#f2d16b",
    kind: "local", pri: 0, size: 150 },
  { id: "speed", name: "加速", glyph: "速", color: "#2ec4b6",
    kind: "local", pri: 0, size: 172 }
];
function mxTestBodyDef(id) {
  for (var i = 0; i < MXTEST_BODY_FX.length; i++)
    if (MXTEST_BODY_FX[i].id === id) return MXTEST_BODY_FX[i];
  return null;
}
function mxLoadBodyFxImage(id, deferAlpha) {
  var f = mxTestBodyDef(id);
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("bodyfx:" + id,
    "assets/fx-body-" + id + ".webp",
    mxTest.bodyImgState, id, true,
    function () { if (mxTest.active) mxTestRenderPanel(); },
    function () {
      if (mxTest.active) {
        showToast(f.name + "狀態素材載入失敗，暫用程式版後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return MXTEST_BODY_FX.map(function (f) {
    return mxTestSheetItem("bodyfx:" + f.id, "人物狀態", 6,
      f.name + "狀態", mxTest.bodyImgState, f.id,
      function () { return mxLoadBodyFxImage(f.id, true); });
  });
});
function mxTestBodyMatOn() {
  return mxMatToggle("bodyfx", "bodyAll");
}
// fx3-175 正式真狀態映射（唔假造冇嘅狀態）：
// 護體=formFour四象/formDizai地載（減傷+護體，非無敵；
//   金鐘唔入呢度，金鐘專屬拆層已係護體視覺，避免雙層鐘，
//   金鐘開住嗰陣陣法護體亦唔再疊 shield 圖，陣圖+HUD照顯示）
// 攻升=wuhe五合（攻+22%為主，防/回復/移速唔另出三款）
// 防升=houtuo厚土；治療=huichun回春+tuna吐納（兩者持續回復）
// 加速=formYan雁行/formFenghou風后（移速提升）
// 中毒=mx17Dots.poison、燃燒=mx17Dots.burn（05 怪物特性
//   真 debuff，Phase B 補漏）；冰凍=partyRuntime.slowIceT
//   （冰 trait 專屬來源標記，05 mx17TraitHit set、03 trapTick
//   遞減；機關減速只 set slowT 唔 set 標記，唔會出冰凍圖，
//   判定數值唔郁）。無敵/暈眩：玩家冇真觸發源（神技即時
//   爆發冇無敵窗、暈眩只暈怪 m.stun），維持只測試試放。
function mxTestBodyRealIds() {
  if (typeof buffs === "undefined" || !buffs) return [];
  var ids = [];
  if ((buffs.formFour > 0 || buffs.formDizai > 0) &&
      !(buffs.jinzhong > 0)) ids.push("shield");
  if (buffs.wuhe > 0) ids.push("atkup");
  if (buffs.houtuo > 0) ids.push("defup");
  if (buffs.huichun > 0 || buffs.tuna > 0) ids.push("heal");
  if (buffs.formYan > 0 || buffs.formFenghou > 0) ids.push("speed");
  if (typeof mx17Dots !== "undefined" && mx17Dots) {
    if (mx17Dots.burn && mx17Dots.burn.t > 0) ids.push("burn");
    if (mx17Dots.poison && mx17Dots.poison.t > 0)
      ids.push("poison");
  }
  if (typeof partyRuntime !== "undefined" && partyRuntime &&
      partyRuntime.slowIceT > 0) ids.push("freeze");
  return ids;
}
function mxTestBodyActive() {
  if (dead || !char) return [];
  if (mxTest.active) {
    return MXTEST_BODY_FX.filter(function (f) {
      return !!mxTestParam("bodyfx", "body_" + f.id);
    });
  }
  var ids = mxTestBodyRealIds();
  return MXTEST_BODY_FX.filter(function (f) {
    return ids.indexOf(f.id) >= 0;
  });
}
// 疊加解析：全身型贏家＋局部型照顯示；其餘全身型降級
function mxTestBodyResolve() {
  var act = mxTestBodyActive();
  var full = act.filter(function (f) { return f.kind === "full"; })
    .sort(function (a, b) { return b.pri - a.pri; });
  var local = act.filter(function (f) { return f.kind === "local"; });
  return {
    active: act,
    winner: full.length ? full[0] : null,
    shown: (full.length ? [full[0]] : []).concat(local),
    degraded: full.slice(1)
  };
}
function mxTestBodyAuraAlphaMul() {
  // 有狀態特效開住（素材版）氣場降半；冇狀態/離場還原 1
  return (mxTestBodyMatOn() && mxTestBodyActive().length) ? 0.5 : 1;
}
function mxTestBodyReady(id) {
  return mxTest.bodyImgState[id] === "loaded" &&
    !!mxTestAlphaCanvasFor("bodyfx:" + id);
}
function mxTestDrawBodySheet(f, front, time) {
  var img = mxTestAlphaCanvasFor("bodyfx:" + f.id);
  if (!img || !(img.naturalWidth || img.width)) {
    mxMatEnsureLoad("bodyfx:" + f.id, mxTest.bodyImgState[f.id],
      function () { mxLoadBodyFxImage(f.id); });
    return false;
  }
  var mul = mxMatParam("bodyfx", "size") || 1;
  var d = f.size * mul;
  // 人物中心錨點：格中心對人物中心（腳底上約 48），底近腳底
  var cx = player.x, cy = player.y - 48 * mul;
  var frame = mxTestAuraFrameAt(time,
    mxMatParam("bodyfx", "duration") || 1.6);
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  if (front) {
    if (f.id === "stun") {
      ctx.globalAlpha = 0.95; // 頭頂星全前層，唔遮樣
    } else {
      // 前層只裁腳邊下半截淡疊（金鐘/氣場慣例），唔遮上半身
      ctx.beginPath();
      ctx.rect(cx - d / 2, player.y - 10, d, d / 2);
      ctx.clip();
      ctx.globalAlpha = 0.38;
    }
  } else {
    ctx.globalAlpha = 0.94;
  }
  ctx.drawImage(img, sx, sy, 256, 256,
    cx - d / 2, cy - d / 2, d, d);
  ctx.restore();
  return true;
}
// 降級腳下環：buff 煙霧環染色分圈（素材未載入完程式橢圓後備）
function mxTestDrawBodyDegradedRings(degraded, time) {
  var drawn = 0;
  degraded.forEach(function (f, idx) {
    var r = mxTestAuditRingRadii().buff +
      (mxTestAuditOn(9) ? 4 : 0) + idx * 12; // audit9 正式跟
    var breathe = 0.66 + 0.14 * Math.sin(time * 2.4 + idx * 1.3);
    var ring = mxTestOrbitReady("buffRing")
      ? mxTestOrbitTinted("buffRing", f.color) : null;
    ctx.save();
    if (ring) {
      var w = r * 2.9, h = w * 0.4;
      ctx.translate(player.x, player.y + 4);
      ctx.rotate(time * 0.16 * (idx % 2 ? -1 : 1) + idx);
      ctx.globalAlpha = breathe;
      ctx.drawImage(ring, -w / 2, -h / 2, w, h);
    } else {
      ctx.globalAlpha = breathe;
      ctx.strokeStyle = f.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(player.x, player.y + 4, r, r * 0.36, 0, 0,
        Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    drawn++;
  });
  return drawn;
}
// 程式版對照：逐狀態腳下橢圓環＋頭頂單字記號（舊顯示語言）
function mxTestDrawBodyProgram(act, time) {
  var drawn = 0;
  act.forEach(function (f, idx) {
    var r = 46 + idx * 11;
    ctx.save();
    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = f.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 4, r, r * 0.36, 0, 0,
      Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = f.color;
    ctx.font = mxTestFont(17);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(f.glyph,
      player.x + (idx - (act.length - 1) / 2) * 22,
      player.y - 118 + Math.sin(time * 3 + idx) * 2);
    ctx.restore();
    drawn++;
  });
  return drawn;
}
function mxTestDrawBodyLayer(front, time) {
  if (dead || !char) return 0;
  // 正式程式模式：返舊 buff 膠囊/腳環，唔出狀態程式對照圖
  if (!mxTest.active && !mxMatEnabled()) return 0;
  var res = mxTestBodyResolve();
  if (!res.active.length) return 0;
  if (!mxTestBodyMatOn()) {
    return front ? 0 : mxTestDrawBodyProgram(res.active, time);
  }
  var drawn = 0, failed = [];
  if (!front) {
    drawn += mxTestDrawBodyDegradedRings(res.degraded, time);
  }
  res.shown.forEach(function (f) {
    if (mxTestDrawBodySheet(f, front, time)) drawn++;
    else failed.push(f);
  });
  // 素材未載入完：程式環+單字後備，唔空白（載入由 sheet 觸發）
  if (!front && failed.length)
    drawn += mxTestDrawBodyProgram(failed, time);
  return drawn;
}
// 疊加組合預設：套組合＋氣場款，收面板睇優先序/降級
var MXTEST_BODY_PRESETS = {
  preset_jimo: { aura: "jimo", states: ["burn", "shield"] },
  preset_huajing_inv: { aura: "huajing", states: ["invincible"] },
  preset_huajing_burn_poison: {
    aura: "huajing", states: ["burn", "poison"] },
  preset_shield_atk_def: {
    aura: "auto", states: ["shield", "atkup", "defup"] }
};
function mxTestBodyPreset(key) {
  var p = MXTEST_BODY_PRESETS[key];
  if (!p || !mxTest.active) return null;
  if (!MXTEST_PARAMS.bodyfx) return null;
  MXTEST_PARAMS.bodyfx.bodyAll = true;
  MXTEST_BODY_FX.forEach(function (f) {
    MXTEST_PARAMS.bodyfx["body_" + f.id] =
      p.states.indexOf(f.id) >= 0;
    if (p.states.indexOf(f.id) >= 0) mxLoadBodyFxImage(f.id);
  });
  if (MXTEST_PARAMS.aura) {
    MXTEST_PARAMS.aura.auraAll = true;
    MXTEST_PARAMS.aura.kind = p.aura;
    mxLoadAuraImage();
  }
  mxLoadOrbitFxImage("buffRing");
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTestRenderBuffHud();
  mxTestRenderPanel();
  return mxTestBodyResolve();
}


// ---- fx3-168 人物一次性八款＋素材衝突審查 16 項流程 ----
// 清單 asset-conflict-audit-20261220.md 逐項：面板「衝突審查」
// 分頁 a1–a16 逐項開關（開=新流程、關=舊流程對照）＋試放掣，
// 時間滑桿真機調。全部只喺測試空間：傳送唔真切圖（原地東移
// 模擬到埗）、死亡唔真死（唔扣經驗唔跌裝、假死亡視窗）、
// 復活/升級純視覺流程，正式玩法傳送/死亡/升級流程零改動，
// 離場序列/墨痕/鎖定全清還原。八張黑底 16 格、最盛第 8 格、
// 首尾近黑，alphaKey＋正常疊加，人物中心錨點。
var MXTEST_ONCE_FX = [
  { id: "levelup", name: "升級光柱", size: 216 },
  { id: "death", name: "死亡化墨", size: 196 },
  { id: "revive", name: "復活金焰", size: 206 },
  { id: "teleport-out", name: "傳送出漩渦", size: 196 },
  { id: "teleport-in", name: "傳送入漩渦", size: 196 },
  { id: "charge-full", name: "聚氣完成青環", size: 186 },
  { id: "hit-flash", name: "受擊白閃", size: 152 },
  { id: "crit-burst", name: "真技會心爆發", size: 196 }
];
function mxTestOnceDef(id) {
  for (var i = 0; i < MXTEST_ONCE_FX.length; i++)
    if (MXTEST_ONCE_FX[i].id === id) return MXTEST_ONCE_FX[i];
  return null;
}
function mxLoadOnceFxImage(id, deferAlpha) {
  var f = mxTestOnceDef(id);
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("oncefx:" + id,
    "assets/fx-body-" + id + ".webp",
    mxTest.onceImgState, id, true,
    function () { if (mxTest.active) mxTestRenderPanel(); },
    function () {
      if (mxTest.active) {
        showToast(f.name + "素材載入失敗，暫用程式版後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return MXTEST_ONCE_FX.map(function (f) {
    return mxTestSheetItem("oncefx:" + f.id, "人物一次性", 7,
      f.name, mxTest.onceImgState, f.id,
      function () { return mxLoadOnceFxImage(f.id, true); });
  });
});
function mxTestAuditOn(n) {
  // fx3-175：審查新流程正式跟素材設定（a5聚氣/a6二揀一/
  // a7原地陣圖/a8室內天氣/a9環分級/a10星塵包絡/a13箭雨/
  // a14群怪上限/a15預警濃度）；a1-a4傳送死亡復活升級流程
  // Phase B 先接，呢度開唔會令佢哋喺正式自己觸發（試放函數
  // 全部有 active 守衛）；a16面板降幀只喺測試面板開住生效。
  return mxTest.active ? !!mxTestParam("audit", "a" + n)
    : mxMatEnabled();
}
function mxTestOnceReady(id) {
  return mxTest.onceImgState[id] === "loaded" &&
    !!mxTestAlphaCanvasFor("oncefx:" + id);
}
// 一次性素材繪製：progress 0–1 對 16 格，後層全圖＋前層下半
// 淡疊（同狀態/氣場慣例）；burst 款（受擊/會心/聚氣）前層全圖
function mxTestDrawOnceSheet(id, x, y, progress, front, alphaMul) {
  var f = mxTestOnceDef(id);
  if (!f) return false;
  var img = mxTestAlphaCanvasFor("oncefx:" + id);
  if (!img || !(img.naturalWidth || img.width)) {
    mxMatEnsureLoad("oncefx:" + id, mxTest.onceImgState[id],
      function () { mxLoadOnceFxImage(id); });
    return false;
  }
  var mul = mxMatParam("audit", "onceSize") || 1;
  var d = f.size * mul;
  var frame = Math.max(0, Math.min(15,
    Math.floor(progress * 16)));
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  var burst = id === "hit-flash" || id === "crit-burst" ||
    id === "charge-full";
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  if (front && !burst) {
    ctx.beginPath();
    ctx.rect(x - d / 2, y - 6, d, d / 2);
    ctx.clip();
    ctx.globalAlpha = 0.4 * (alphaMul == null ? 1 : alphaMul);
  } else {
    ctx.globalAlpha = 0.96 * (alphaMul == null ? 1 : alphaMul);
  }
  ctx.drawImage(img, sx, sy, 256, 256,
    x - d / 2, y - 48 - d / 2, d, d);
  ctx.restore();
  return true;
}
// 自由一次性特效（受擊/會心/聚氣試放）：入 onceFx 陣列前層播
function mxTestSpawnOnceFx(id, x, y, durSec) {
  // fx3-175：正式可用（受擊白閃/真技會心/聚氣青環真觸發；
  // 升級光柱經 mxMatSpawnLevelupFx；傳送/死亡/復活 Phase B）
  if (!mxTest.active && !mxMatEnabled()) return false;
  mxMatEnsureLoad("oncefx:" + id, mxTest.onceImgState[id],
    function () { mxLoadOnceFxImage(id); });
  mxTest.onceFx.push({ id: id, x: x, y: y, start: Date.now(),
    dur: Math.max(0.1, durSec || 0.5) * 1000 });
  if (mxTest.onceFx.length > 12) mxTest.onceFx.shift();
  return true;
}
function mxTestDrawOnceFxList(front) {
  if (!front) return 0;
  var now = Date.now(), drawn = 0;
  mxTest.onceFx = mxTest.onceFx.filter(function (e) {
    return now - e.start <= e.dur;
  });
  mxTest.onceFx.forEach(function (e) {
    if (e.tall) { // 升級光柱高版（Phase B gainExp 接線用）
      if (mxTestDrawLevelupTall((now - e.start) / e.dur, true,
          e.heightMul)) drawn++;
    } else if (mxTestDrawOnceSheet(e.id, e.x, e.y,
        (now - e.start) / e.dur, true)) drawn++;
  });
  return drawn;
}
// fx3-175：升級光柱正式視覺入口（今 phase 只備函數，
// gainExp 觸發接線 Phase B 做）。高度/時長用 registry 預設
// 1.75x/1.9s；素材未載入完返 false，呼叫方行程式提示後備。
function mxMatSpawnLevelupFx() {
  if (!mxTest.active && !mxMatEnabled()) return false;
  if (!char || dead) return false;
  mxMatEnsureLoad("oncefx:levelup", mxTest.onceImgState.levelup,
    function () { mxLoadOnceFxImage("levelup"); });
  mxTest.onceFx.push({ id: "levelup", tall: true,
    x: player.x, y: player.y, start: Date.now(),
    heightMul: mxMatParam("audit", "levelHeight") || 1.75,
    dur: Math.max(0.1,
      mxMatParam("audit", "levelDur") || 1.9) * 1000 });
  if (mxTest.onceFx.length > 12) mxTest.onceFx.shift();
  return true;
}
// ---- fx3-169 人物互動第三批三款 ----
// 打坐：接真 sitting 狀態（面板試放即開/收功，推搖桿/攻擊/
// 被打中斷照真路徑），氣流環腳底錨取代程式綠橢圓＋上升粒子
// （03 嗰兩處加守衛，測試外永遠行程式版），企姿壓縮維持。
// 被鎖定：新怪首次 aggro 閃現 0.6 秒，持續鎖定唔重播，怪
// 解除 aggro/死亡移出名單、再鎖先再閃；面板試放鎖定/解除
// 循環示範。任務可交：錨 NPC 頭頂（名牌之上）取代程式「!」
// 記號，循環呼吸；測試空間冇真 NPC，面板召假 NPC 試放，
// 真 NPC 記號路徑（03 兩處）加同一守衛，「?」照程式版。
var MXTEST_INTERACT_FX = [
  { id: "meditate", name: "打坐氣流環", size: 168 },
  { id: "locked", name: "被鎖定閃現", size: 138 },
  { id: "quest", name: "任務可交感嘆號", size: 118 }
];
function mxTestInteractDef(id) {
  for (var i = 0; i < MXTEST_INTERACT_FX.length; i++)
    if (MXTEST_INTERACT_FX[i].id === id)
      return MXTEST_INTERACT_FX[i];
  return null;
}
function mxLoadInteractFxImage(id, deferAlpha) {
  var f = mxTestInteractDef(id);
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("interactfx:" + id,
    "assets/fx-body-" + id + ".webp",
    mxTest.interactImgState, id, true,
    function () { if (mxTest.active) mxTestRenderPanel(); },
    function () {
      if (mxTest.active) {
        showToast(f.name + "素材載入失敗，暫用程式版後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return MXTEST_INTERACT_FX.map(function (f) {
    return mxTestSheetItem("interactfx:" + f.id, "人物互動", 8,
      f.name, mxTest.interactImgState, f.id,
      function () { return mxLoadInteractFxImage(f.id, true); });
  });
});
function mxTestInteractOn(id) {
  return mxMatToggle("interact", "ix_" + id);
}
function mxTestInteractSitMatOn() {
  return mxTestInteractOn("meditate") &&
    mxTest.interactImgState.meditate === "loaded";
}
function mxTestInteractReady(id) {
  return mxTest.interactImgState[id] === "loaded" &&
    !!mxTestAlphaCanvasFor("interactfx:" + id);
}
// 通用格繪製：cx/cy 係素材格中心，frame 0–15
function mxTestDrawInteractSheet(id, cx, cy, frame, alpha) {
  var f = mxTestInteractDef(id);
  if (!f) return false;
  var img = mxTestAlphaCanvasFor("interactfx:" + id);
  if (!img || !(img.naturalWidth || img.width)) {
    mxMatEnsureLoad("interactfx:" + id,
      mxTest.interactImgState[id],
      function () { mxLoadInteractFxImage(id); });
    return false;
  }
  var mul = mxMatParam("interact", "size") || 1;
  var d = f.size * mul;
  frame = Math.max(0, Math.min(15, frame));
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = alpha == null ? 0.95 : alpha;
  ctx.drawImage(img, sx, sy, 256, 256,
    cx - d / 2, cy - d / 2, d, d);
  ctx.restore();
  return true;
}
// 打坐後層全圖＋前層腳邊下半淡疊（狀態/氣場慣例）；
// 主體底約格高 0.80，腳底錨：主體底貼 player.y+8
function mxTestDrawMeditateLayer(front, time) {
  if (dead || typeof sitting === "undefined" || !sitting) return 0;
  if (!mxTestInteractOn("meditate")) return 0; // 程式橢圓照畫
  var mul = mxMatParam("interact", "size") || 1;
  var d = 168 * mul;
  var cy = player.y + 8 - d * 0.30;
  var frame = mxTestAuraFrameAt(time,
    mxMatParam("interact", "duration") || 1.6);
  if (!front)
    return mxTestDrawInteractSheet("meditate", player.x, cy,
      frame, 0.94) ? 1 : 0;
  ctx.save();
  ctx.beginPath();
  ctx.rect(player.x - d / 2, player.y - 10, d, d / 2);
  ctx.clip();
  var ok = mxTestDrawInteractSheet("meditate", player.x, cy,
    frame, 0.38);
  ctx.restore();
  return ok ? 1 : 0;
}
// ---- fx3-170 打坐盤腿人物圖 24 張 ----
// 六武器四方向，跟當前武器＋facing 即時揀圖（打坐中切武器/
// 轉向下一幀即換）；袍色/髮色經 heroSpriteFrom 同行走圖同一
// 換色路徑，髮色帶 0.40–0.56（盤腿頭頂約畫布 43%）。
var MXTEST_MEDITATE_DIRS = ["front", "right", "back", "left"];
function mxTestMeditateDir(facing) {
  return { down: "front", up: "back", left: "left",
    right: "right" }[facing] || "front";
}
function mxTestMeditateKey(wt, dir) {
  return "heromeditate|" + wt + "|" + dir + "|" +
    char.robe + "|" + char.hair;
}
function mxTestMeditateSprite(wt, dir) {
  if (!char || !MXTEST_RAISE_WEAPONS[wt] ||
      typeof heroSpriteFrom !== "function") return null;
  return heroSpriteFrom(mxTestMeditateKey(wt, dir),
    "assets/hero-" + wt + "-" + dir + "-meditate.webp?v=" +
      (window.BUILD_VERSION || ""),
    ROBES[char.robe].robe, HAIRS[char.hair], false, 0.40, 0.56, 6);
}
function mxTestMeditatePoseOn() {
  return mxMatToggle("interact", "ix_pose");
}
// 03 打坐繪製守衛：盤腿圖載入好先唔壓縮；未載入好照舊企姿
// 壓縮後備，載入完成下一幀自動換盤腿，唔會壓扁盤腿圖。
function mxTestMeditatePoseReady() {
  if (!char || dead ||
      typeof sitting === "undefined" || !sitting) return false;
  // fx3-171 分層打坐格本身坐姿，唔壓縮
  if (mxTestPdOn() && mxTestPdWeapon() && mxTestPdAtlasReady())
    return true;
  if (!mxTestMeditatePoseOn()) return false;
  return !!mxTestMeditateSprite(currentWeaponType(char),
    mxTestMeditateDir(player.facing));
}
function mxTestLoadMeditatePoseImages(wt) {
  wt = wt || (char ? currentWeaponType(char) : null);
  if (!MXTEST_RAISE_WEAPONS[wt]) return;
  MXTEST_MEDITATE_DIRS.forEach(function (dir) {
    mxTestMeditateSprite(wt, dir);
  });
}
// fx3-170 單張預載：同抬手一樣用 heroSpriteFrom 換色 cache，
// ready 即 decode＋換色＋空白檢查完成；失敗清走即刻重試。
function mxTestLoadMeditateOne(item) {
  return new Promise(function (resolve) {
    var key = item.poseKey;
    var cache = (typeof _heroSpriteCache !== "undefined")
      ? _heroSpriteCache : {};
    var entry = cache[key];
    if (entry && entry.ready) { resolve("loaded"); return; }
    if (entry && !entry.ready && entry.retryAt > 0)
      delete cache[key];
    item._poseStarted = !cache[key];
    mxTestMeditateSprite(item.wt, item.dir);
    var waited = 0;
    var iv = setInterval(function () {
      waited += 40;
      if (item._cancelled) {
        clearInterval(iv); resolve("cancelled"); return;
      }
      var e = cache[key];
      if (e && e.ready) {
        clearInterval(iv); resolve("loaded"); return;
      }
      if ((e && e.retryAt > 0) || !e || waited >= 30000) {
        clearInterval(iv); resolve("error");
      }
    }, 40);
  });
}
mxTestPreloadSource(function () {
  var out = [];
  if (!char) return out;
  var dirName = { front: "正面", right: "右向", back: "背面",
    left: "左向" };
  Object.keys(MXTEST_RAISE_WEAPONS).forEach(function (wt) {
    MXTEST_MEDITATE_DIRS.forEach(function (dir) {
      var item = {
        key: "meditate:" + wt + ":" + dir,
        cat: "人物互動", catOrder: 8, seq: mxTestPreloadSeq++,
        name: MXTEST_RAISE_WEAPONS[wt] + "打坐盤腿" + dirName[dir],
        wt: wt, dir: dir,
        poseKey: mxTestMeditateKey(wt, dir),
        isLoaded: function () {
          var e = (typeof _heroSpriteCache !== "undefined")
            ? _heroSpriteCache[item.poseKey] : null;
          return !!(e && e.ready);
        },
        isLoading: function () {
          var e = (typeof _heroSpriteCache !== "undefined")
            ? _heroSpriteCache[item.poseKey] : null;
          return !!(e && !e.ready && !(e.retryAt > 0));
        },
        load: function () { return mxTestLoadMeditateOne(item); },
        abort: function () {
          item._cancelled = true;
          if (!item._poseStarted) return;
          var cache = (typeof _heroSpriteCache !== "undefined")
            ? _heroSpriteCache : {};
          var e = cache[item.poseKey];
          if (e && !e.ready) {
            if (e.img) {
              e.img.onload = null; e.img.onerror = null;
              try { e.img.src = ""; } catch (err) {}
            }
            delete cache[item.poseKey];
          }
        }
      };
      out.push(item);
    });
  });
  return out;
});
// 盤腿圖繪製：同行走/抬手圖同高 96，866 闊畫布等比約 113 闊，
// 中心對玩家 x、坐底 y=712 對企姿腳底 711（同 -h+4），起身
// 還原企姿唔跳位。武器光暈照舊；防具光邊跟坐姿比例（肩約
// -0.42h、領口 -0.46h、下襬貼坐底），唔浮喺頭頂。
function mxTestDrawMeditatePose(x, y, facing) {
  if (!mxTestMeditatePoseReady()) return false;
  var wt = currentWeaponType(char);
  var dir = mxTestMeditateDir(facing);
  var cv = mxTestMeditateSprite(wt, dir);
  if (!cv || cv.width < 2 || cv.height < 2) return false;
  var h = 96, w = h * cv.width / cv.height;
  var bodyW = h * 433 / 736;
  mxTest.meditatePoseLast = { wt: wt, dir: dir,
    robe: char.robe, hair: char.hair, x: x, y: y, w: w, h: h,
    seatY: y - h + 4 + h * 712 / 736 };
  ctx.save();
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "rgba(50,40,20,0.28)";
  ctx.beginPath(); ctx.ellipse(x, y + 3, 24, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(x, y);
  var _wg = equippedGear(char, "weapon");
  var _wdef = _wg ? GEAR_DEFS[_wg.def] : null;
  var _tier = _wdef ? gearTierOf(_wdef.lv) : 0;
  var _plus = _wg ? (_wg.plus || 0) : 0;
  if (_tier > 0 || _plus >= 7) {
    var _vis = GEAR_TIER_VISUAL[Math.max(1, _tier)];
    var _pulse = _plus >= 10
      ? 0.72 + 0.28 * Math.sin(performance.now() / 260) : 1;
    var _blur = (_tier === 1 ? 7 : _tier === 2 ? 11 : 15) +
      (_plus >= 7 ? 6 : 0) + (_plus >= 10 ? 4 : 0);
    ctx.save();
    ctx.shadowColor = _vis.color;
    ctx.shadowBlur = _blur * _pulse;
    ctx.globalAlpha = (_tier === 1 ? 0.5 : _tier === 2 ? 0.72 : 0.88) *
      _pulse;
    ctx.drawImage(cv, -w / 2 - 2, -h + 2, w + 4, h + 4);
    ctx.drawImage(cv, -w / 2 - 2, -h + 2, w + 4, h + 4);
    ctx.restore();
  }
  ctx.drawImage(cv, -w / 2, -h + 4, w, h);
  var _ag = equippedGear(char, "armor");
  var _adef = _ag ? GEAR_DEFS[_ag.def] : null;
  if (_adef && (_adef.lv || 1) >= 13) {
    var _trim = (_adef.lv >= 17) ? "#f2c14e" : "#bcd6ea";
    ctx.save();
    ctx.strokeStyle = _trim; ctx.fillStyle = _trim;
    ctx.globalAlpha = 0.85; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.shadowColor = _trim; ctx.shadowBlur = 5;
    [-1, 1].forEach(function (sd) {
      ctx.beginPath();
      ctx.arc(sd * bodyW * 0.30, -h * 0.42, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(0, -h * 0.46, bodyW * 0.17,
      Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(-bodyW * 0.34, -h * 0.055);
    ctx.quadraticCurveTo(0, -h * 0.02, bodyW * 0.34, -h * 0.055);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  return true;
}

// ---- fx3-173 倒下／復活人物圖 48 張 ----
// 六武器四方向 down（倒地）＋ revive（半跪撐起）各 24 張，
// 866×736 真透明、底錨 y=712 同打坐圖一致（front/back down
// 原檔 -v2 後綴已統一去走）。袍色經 heroSpriteFrom 同行走圖
// 同一路徑：袍係深藍灰（b-r 多數 6–18），藍判定門檻放寬到
// b>r+6 先換得足（同盤腿圖）；半跪圖頭頂約畫布 28%，髮色帶
// 改 0.26–0.46；倒地圖頭喺畫布下半同靴／武器同高，髮色帶
// 按 y 分唔開，唔硬換髮色（原深色髮保留），免染埋靴同武器。
function mxTestDownPoseOn() {
  // 測試跟面板開關對照灰化佔位；正式跟素材設定（Phase B
  // 真死亡/復活流程用倒下半跪圖，未載入好行灰化企姿後備）
  if (mxTest.active) return !!mxTestParam("audit", "downPose");
  return mxMatEnabled();
}
function mxTestDownPoseKey(kind, wt, dir) {
  return "hero" + kind + "|" + wt + "|" + dir + "|" +
    char.robe + "|" + char.hair;
}
function mxTestDownPoseSprite(kind, wt, dir) {
  if (!char || !MXTEST_RAISE_WEAPONS[wt] ||
      typeof heroSpriteFrom !== "function") return null;
  var hairBand = kind === "revive" ? [0.26, 0.46] : [0.99, 1];
  return heroSpriteFrom(mxTestDownPoseKey(kind, wt, dir),
    "assets/hero-" + wt + "-" + dir + "-" + kind +
      ".webp?v=" + (window.BUILD_VERSION || ""),
    ROBES[char.robe].robe, HAIRS[char.hair], false,
    hairBand[0], hairBand[1], 6);
}
function mxTestLoadDownPoseImages(wt) {
  wt = wt || (char ? currentWeaponType(char) : null);
  if (!MXTEST_RAISE_WEAPONS[wt]) return;
  ["down", "revive"].forEach(function (kind) {
    MXTEST_MEDITATE_DIRS.forEach(function (dir) {
      mxTestDownPoseSprite(kind, wt, dir);
    });
  });
}
// 當前應顯示邊款人物圖：倒下等待＝down；流程序列 phase 可帶
// pose（定款）或 poseSeq（復活金焰：頭段 down→中段半跪→
// 尾段企姿）。開關關／唔喺測試空間一律 null 行舊版。
function mxTestDownPoseKind() {
  if (!mxTestDownPoseOn()) return null;
  if (mxTest.active) {
    if (mxTest.auditDown && !mxTest.auditSeq) return "down";
    if (!mxTest.auditSeq) return null;
    var st = mxTestAuditSeqState();
    return (st && !st.done && st.pose) || null;
  }
  if (mxMatFlow.down && !mxMatFlow.seq) return "down";
  if (!mxMatFlow.seq) return null;
  var fst = mxMatSeqState();
  return (fst && !fst.done && fst.pose) || null;
}
function mxTestDownPoseReady(kind) {
  if (!mxTestDownPoseOn()) return false;
  kind = kind || mxTestDownPoseKind();
  if (!kind || !char) return false;
  return !!mxTestDownPoseSprite(kind, currentWeaponType(char),
    mxTestMeditateDir(player.facing));
}
// fx3-173 單張預載：同盤腿圖一樣用 heroSpriteFrom 換色 cache
function mxTestLoadDownPoseOne(item) {
  return new Promise(function (resolve) {
    var key = item.poseKey;
    var cache = (typeof _heroSpriteCache !== "undefined")
      ? _heroSpriteCache : {};
    var entry = cache[key];
    if (entry && entry.ready) { resolve("loaded"); return; }
    if (entry && !entry.ready && entry.retryAt > 0)
      delete cache[key];
    item._poseStarted = !cache[key];
    mxTestDownPoseSprite(item.kind, item.wt, item.dir);
    var waited = 0;
    var iv = setInterval(function () {
      waited += 40;
      if (item._cancelled) {
        clearInterval(iv); resolve("cancelled"); return;
      }
      var e = cache[key];
      if (e && e.ready) {
        clearInterval(iv); resolve("loaded"); return;
      }
      if ((e && e.retryAt > 0) || !e || waited >= 30000) {
        clearInterval(iv); resolve("error");
      }
    }, 40);
  });
}
mxTestPreloadSource(function () {
  var out = [];
  if (!char) return out;
  var dirName = { front: "正面", right: "右向", back: "背面",
    left: "左向" };
  ["down", "revive"].forEach(function (kind) {
    Object.keys(MXTEST_RAISE_WEAPONS).forEach(function (wt) {
      MXTEST_MEDITATE_DIRS.forEach(function (dir) {
        var item = {
          key: kind + "pose:" + wt + ":" + dir,
          cat: "人物倒下復活", catOrder: 10,
          seq: mxTestPreloadSeq++,
          name: MXTEST_RAISE_WEAPONS[wt] +
            (kind === "down" ? "倒下" : "半跪復活") + dirName[dir],
          kind: kind, wt: wt, dir: dir,
          poseKey: mxTestDownPoseKey(kind, wt, dir),
          isLoaded: function () {
            var e = (typeof _heroSpriteCache !== "undefined")
              ? _heroSpriteCache[item.poseKey] : null;
            return !!(e && e.ready);
          },
          isLoading: function () {
            var e = (typeof _heroSpriteCache !== "undefined")
              ? _heroSpriteCache[item.poseKey] : null;
            return !!(e && !e.ready && !(e.retryAt > 0));
          },
          load: function () {
            return mxTestLoadDownPoseOne(item);
          },
          abort: function () {
            item._cancelled = true;
            if (!item._poseStarted) return;
            var cache = (typeof _heroSpriteCache !== "undefined")
              ? _heroSpriteCache : {};
            var e = cache[item.poseKey];
            if (e && !e.ready) {
              if (e.img) {
                e.img.onload = null; e.img.onerror = null;
                try { e.img.src = ""; } catch (err) {}
              }
              delete cache[item.poseKey];
            }
          }
        };
        out.push(item);
      });
    });
  });
  return out;
});
// 倒下／半跪圖繪製：同行走／盤腿圖同高 96，底錨 y=712 對
// 企姿腳底 711 唔跳位；跟當前武器＋facing 即時揀圖（倒下中
// 切武器／推方向即換）。未載入好回 false 行灰化企姿後備。
function mxTestDrawDownPose(x, y, facing) {
  var kind = mxTestDownPoseKind();
  if (!kind || !char) return false;
  var wt = currentWeaponType(char);
  var dir = mxTestMeditateDir(facing);
  var cv = mxTestDownPoseSprite(kind, wt, dir);
  if (!cv || cv.width < 2 || cv.height < 2) return false;
  var h = 96, w = h * cv.width / cv.height;
  mxTest.downPoseLast = { kind: kind, wt: wt, dir: dir,
    robe: char.robe, hair: char.hair, x: x, y: y, w: w, h: h,
    baseY: y - h + 4 + h * 712 / 736 };
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "rgba(50,40,20,0.28)";
  ctx.beginPath();
  ctx.ellipse(x, y + 3, kind === "down" ? 38 : 24,
    kind === "down" ? 8 : 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.drawImage(cv, x - w / 2, y - h + 4, w, h);
  ctx.restore();
  return true;
}
// ---- fx3-171 分層人物試點（華清套 paperdoll）----
// 試點包 108 格（刀槍弓×四方向×企1走4攻3坐1）470 張不重複
// 圖層＋61 張染色遮罩，唔原封入包：圖層裁邊＋半縮打包兩張
// 圖集、遮罩打包一張（無損，alpha 即遮罩值），共三檔約
// 2.4MB，預載登記三項（226+3=229），入場載齊先入，切換
// 零下載等待。渲染按 anchors.json 圖層次序逐幀合成入 cache
// canvas（原畫布四分一 217×184，顯示 113×96 仍近兩倍超採
// 樣），每幀只 drawImage 一張合成圖，唔逐層 draw；cache
// LRU 上限 120 格。入場／切武器／切染色後背景分批預熱當前
// 武器四方向九格共 36 格（每批 6 格讓出主線程），未預熱到
// 嗰格即時合成（圖集已預載，唔空白）；圖集未載完先用舊
// 人物圖頂住。染色遮罩只套防具層像素（遮罩外同皮膚頭髮
// 圖層完全唔掂），合成 cache key 包染色，唔同色分開存。
// 換裝流程優化：一撳切套裝／武器／染色預設即收面板返場景
// 睇跑動（可關）；自動輪換每 2 秒藍袍↔華清；逐格檢視定格
// 揀動作方向格數驗 108 格；頂欄細字常駐當前套裝武器染色。
// 切換唔掂 phase／raiseAnim／sitting，行走出招打坐唔中斷
// 唔重置幀序唔跳位。只入測試空間，正式照舊；劍拳暗器未入
// 試點，切過去自動藍袍舊圖顯示唔空白。唔批量其他裝備。
var MXTEST_PD_MANIFEST = {"scale":0.5,"atlases":["paperdoll-atlas-0.webp","paperdoll-atlas-1.webp","paperdoll-armor-atlas-0.webp","paperdoll-armor-atlas-1.webp"],"masks":["paperdoll-mask-0.webp","paperdoll-armor-mask-0.webp"],"frames":{"blade":{"idle/front/1":[["skin",1,120,758,53,62,188,52,-1,0,0],["hair",1,1190,758,54,50,187,21,-1,0,0],["shoeRight",1,375,467,52,72,166,284,-1,0,0],["shoeLeft",1,429,467,44,72,216,285,-1,0,0],["armor",0,354,1323,135,200,148,89,0,212,1054],["handFar",1,954,758,27,52,256,190,-1,0,0],["weapon",1,1038,206,67,89,118,192,-1,0,0],["handNear",1,0,824,28,42,152,184,-1,0,0],["headwear",1,622,898,20,13,192,30,-1,0,0]],"walk/front/1":[["skin",1,1968,304,60,77,184,19,-1,0,0],["shoeLeft",1,441,542,71,70,184,287,-1,0,0],["armor",0,1265,810,131,255,152,94,0,174,796],["handFar",1,173,0,26,100,264,140,-1,0,0],["weapon",1,1310,0,169,99,26,160,-1,0,0],["handNear",1,201,0,26,100,144,140,-1,0,0],["headwear",1,32,898,24,16,190,30,-1,0,0]],"walk/front/2":[["skin",1,0,388,60,77,182,19,-1,0,0],["shoeLeft",1,514,542,64,70,188,287,-1,0,0],["armor",0,169,546,135,260,151,94,0,1053,270],["handFar",1,229,0,28,100,264,140,-1,0,0],["weapon",1,1481,0,169,99,24,162,-1,0,0],["handNear",1,259,0,30,100,140,140,-1,0,0],["headwear",1,58,898,18,16,188,30,-1,0,0]],"walk/front/3":[["skin",1,62,388,60,77,184,19,-1,0,0],["shoeLeft",1,580,542,68,70,182,287,-1,0,0],["armor",0,165,1069,136,246,148,94,0,1030,796],["handFar",1,291,0,28,100,264,140,-1,0,0],["weapon",1,1652,0,169,99,24,164,-1,0,0],["handNear",1,321,0,28,100,142,140,-1,0,0],["headwear",1,78,898,18,16,190,30,-1,0,0]],"walk/front/4":[["skin",1,124,388,60,77,184,19,-1,0,0],["shoeLeft",1,650,542,62,70,188,287,-1,0,0],["armor",0,306,546,144,260,140,94,0,1190,270],["handFar",1,351,0,30,100,264,140,-1,0,0],["weapon",1,1823,0,169,99,24,160,-1,0,0],["handNear",1,383,0,28,100,142,140,-1,0,0],["headwear",1,98,898,24,16,190,30,-1,0,0]],"attack/front/1":[["skin",1,1845,206,137,82,128,19,-1,0,0],["shoeLeft",1,714,542,98,70,176,288,-1,0,0],["armor",0,1698,810,154,252,134,100,0,607,796],["handFar",1,1710,105,29,98,270,146,-1,0,0],["weaponNear",1,1133,206,88,87,126,20,-1,0,0],["handNear",0,1538,1323,58,183,120,60,-1,0,0],["headwear",1,446,898,22,14,200,29,-1,0,0]],"attack/front/2":[["skin",1,0,304,79,82,190,19,-1,0,0],["shoeLeft",1,1495,615,98,69,180,288,-1,0,0],["armor",0,1549,810,147,253,151,99,0,458,796],["handFar",1,1741,105,32,98,274,146,-1,0,0],["weaponNear",0,566,1848,98,121,104,132,-1,0,0],["handNear",0,510,1848,54,122,173,122,-1,0,0],["headwear",1,644,898,24,13,202,29,-1,0,0]],"attack/front/3":[["skin",1,1439,304,54,78,200,19,-1,0,0],["shoeLeft",1,1884,467,96,71,182,286,-1,0,0],["armor",0,0,810,134,257,160,95,0,850,534],["handFar",1,1994,0,32,99,272,143,-1,0,0],["weaponNear",0,1955,1848,73,103,111,192,-1,0,0],["handNear",0,1820,1848,53,104,149,143,-1,0,0],["headwear",1,255,898,24,15,200,29,-1,0,0]],"meditate/front/1":[["skin",1,475,467,52,72,192,158,-1,0,0],["shoeLeft",1,425,824,136,36,156,322,-1,0,0],["armor",0,206,1848,164,128,135,228,0,954,1054],["weapon",1,1444,824,190,28,122,328,-1,0,0],["handNear",1,1246,758,147,48,146,278,-1,0,0],["headwear",1,401,824,22,37,192,166,-1,0,0]],"idle/right/1":[["skin",1,529,467,72,72,182,22,-1,0,0],["shoeLeft",1,603,467,65,72,190,286,-1,0,0],["armor",0,1868,1069,102,202,166,92,0,0,1054],["weapon",1,0,105,169,99,84,181,-1,0,0],["handNear",1,755,304,66,80,184,167,-1,0,0],["headwear",1,124,898,22,16,183,34,-1,0,0]],"walk/right/1":[["skin",1,186,388,73,77,173,19,-1,0,0],["shoeLeft",1,814,542,182,70,125,287,-1,0,0],["armor",0,452,546,176,260,128,94,0,1336,270],["handFar",1,774,758,13,55,264,185,-1,0,0],["weapon",1,171,105,169,99,26,172,-1,0,0],["handNear",1,1332,206,28,84,142,156,-1,0,0],["headwear",1,148,898,14,16,180,32,-1,0,0]],"walk/right/2":[["skin",1,850,388,74,75,164,19,-1,0,0],["shoeLeft",1,998,542,94,70,170,286,-1,0,0],["armor",0,398,280,148,262,140,92,0,1372,0],["handFar",1,1453,758,28,46,264,195,-1,0,0],["weapon",1,342,105,169,99,28,165,-1,0,0],["handNear",1,757,206,24,92,146,150,-1,0,0],["headwear",1,281,898,13,15,170,32,-1,0,0]],"walk/right/3":[["skin",1,926,388,74,75,172,19,-1,0,0],["shoeLeft",1,1094,542,184,70,124,286,-1,0,0],["armor",0,548,280,174,262,130,92,0,1522,0],["handFar",1,1362,206,33,84,264,157,-1,0,0],["weapon",1,513,105,169,99,31,172,-1,0,0],["handNear",1,1397,206,16,84,155,157,-1,0,0],["headwear",1,296,898,13,15,180,32,-1,0,0]],"walk/right/4":[["skin",1,546,388,58,76,189,18,-1,0,0],["shoeLeft",1,670,467,188,72,122,286,-1,0,0],["armor",0,1327,0,186,264,124,92,0,287,0],["handFar",1,30,824,32,42,264,162,-1,0,0],["weapon",1,684,105,169,99,25,164,-1,0,0],["handNear",1,1775,105,27,97,143,144,-1,0,0],["headwear",1,1931,868,22,23,184,25,-1,0,0]],"attack/right/1":[["skin",1,636,687,118,66,144,26,-1,0,0],["shoeLeft",1,0,542,77,71,197,286,-1,0,0],["armor",0,724,280,142,262,144,90,0,1698,0],["handFar",1,44,758,13,63,272,178,-1,0,0],["weaponNear",1,1554,687,84,64,132,19,-1,0,0],["handNear",1,617,758,39,56,134,46,-1,0,0],["headwear",1,735,898,20,12,197,40,-1,0,0]],"attack/right/2":[["skin",1,1495,304,58,78,150,19,-1,0,0],["shoeLeft",1,1280,542,73,70,147,286,-1,0,0],["armor",0,136,810,126,257,128,95,0,986,534],["handFar",1,357,824,42,38,226,122,-1,0,0],["weaponNear",1,1002,388,138,75,242,130,-1,0,0],["handNear",1,1272,824,35,32,252,136,-1,0,0],["headwear",1,756,687,40,66,143,31,-1,0,0]],"attack/right/3":[["skin",1,972,206,64,90,190,19,-1,0,0],["shoeLeft",1,562,687,72,67,191,290,-1,0,0],["armor",0,303,1069,100,244,174,108,0,1168,796],["handFar",1,1555,304,54,78,215,168,-1,0,0],["weaponNear",1,523,206,72,94,159,204,-1,0,0],["handNear",1,606,388,42,76,186,166,-1,0,0],["headwear",1,795,898,13,11,188,33,-1,0,0]],"meditate/right/1":[["skin",1,59,758,59,63,172,158,-1,0,0],["shoeLeft",1,1309,824,70,32,214,322,-1,0,0],["armor",0,1162,1698,152,138,140,218,0,635,1054],["weapon",1,1636,824,190,28,159,328,-1,0,0],["handNear",1,1483,758,38,46,228,276,-1,0,0],["headwear",1,311,898,22,15,174,167,-1,0,0]],"idle/back/1":[["skin",1,1640,687,58,64,188,22,-1,0,0],["weaponFar",1,855,105,169,99,34,168,-1,0,0],["shoeLeft",1,0,467,96,73,168,284,-1,0,0],["armor",0,1616,1069,134,206,150,85,0,1857,796],["handNear",1,823,304,142,80,146,154,-1,0,0],["headwear",1,470,898,18,14,227,35,-1,0,0]],"walk/back/1":[["skin",1,261,388,68,77,182,19,-1,0,0],["weaponFar",1,1026,105,169,99,143,150,-1,0,0],["shoeLeft",1,1355,542,66,70,186,287,-1,0,0],["armor",0,862,1069,128,235,152,94,0,1727,796],["handFar",1,413,0,28,100,264,140,-1,0,0],["handNear",1,443,0,28,100,142,140,-1,0,0],["headwear",1,1997,868,14,18,226,27,-1,0,0]],"walk/back/2":[["skin",1,1142,388,58,75,188,19,-1,0,0],["weaponFar",1,1197,105,169,99,142,157,-1,0,0],["shoeLeft",1,1423,542,71,70,184,286,-1,0,0],["armor",0,868,280,134,262,150,92,0,1842,0],["handFar",1,473,0,28,100,264,142,-1,0,0],["handNear",1,503,0,28,100,142,142,-1,0,0],["headwear",1,2013,868,13,18,226,28,-1,0,0]],"walk/back/3":[["skin",1,331,388,66,77,184,19,-1,0,0],["weaponFar",1,1368,105,169,99,142,154,-1,0,0],["shoeLeft",1,1496,542,76,70,179,287,-1,0,0],["armor",0,264,810,131,257,152,94,0,1114,534],["handFar",1,533,0,28,100,264,140,-1,0,0],["handNear",1,563,0,28,100,142,140,-1,0,0],["headwear",1,2028,868,11,18,228,27,-1,0,0]],"walk/back/4":[["skin",1,1202,388,49,75,197,18,-1,0,0],["weaponFar",1,1539,105,169,99,139,140,-1,0,0],["shoeLeft",1,79,542,86,71,176,286,-1,0,0],["armor",0,1515,0,123,264,158,92,0,475,0],["handFar",1,150,0,21,101,264,140,-1,0,0],["handNear",1,1245,206,21,86,149,143,-1,0,0],["headwear",1,1955,868,20,22,232,25,-1,0,0]],"attack/back/1":[["skin",1,783,206,130,92,166,20,-1,0,0],["shoeLeft",1,798,687,96,66,162,292,-1,0,0],["armor",0,586,1069,146,242,150,110,0,1451,796],["handFar",0,1316,1698,35,138,254,110,-1,0,0],["weaponNear",1,1415,206,84,84,221,19,-1,0,0],["handNear",0,1278,1323,158,187,142,60,-1,0,0],["headwear",1,810,898,18,10,214,34,-1,0,0]],"attack/back/2":[["skin",1,1611,304,127,78,163,19,-1,0,0],["shoeLeft",1,1595,615,268,69,48,288,-1,0,0],["armor",0,554,810,277,256,50,95,0,1404,534],["handFar",0,680,1698,82,146,247,95,-1,0,0],["weaponNear",1,983,758,132,52,286,64,-1,0,0],["handNear",0,629,1527,264,148,56,93,-1,0,0],["headwear",1,1977,868,18,20,212,30,-1,0,0]],"attack/back/3":[["skin",1,597,206,94,94,164,19,-1,0,0],["shoeLeft",1,896,687,90,66,166,292,-1,0,0],["armor",0,734,1069,126,240,148,112,0,1599,796],["handFar",1,915,206,55,92,232,158,-1,0,0],["weaponNear",1,1700,687,47,64,271,211,-1,0,0],["handNear",1,988,687,144,66,143,158,-1,0,0],["headwear",1,1720,388,52,74,181,29,-1,0,0]],"meditate/back/1":[["skin",1,1749,687,50,64,192,158,-1,0,0],["weaponFar",1,1828,824,190,28,122,328,-1,0,0],["shoeLeft",1,851,898,2,2,0,0,-1,0,0],["armor",0,1473,1698,163,137,134,220,0,789,1054],["handNear",1,1523,758,163,46,136,284,-1,0,0],["headwear",1,490,898,15,14,226,167,-1,0,0]],"idle/left/1":[["skin",1,1801,687,73,64,182,22,-1,0,0],["shoeLeft",1,1194,304,66,79,176,278,-1,0,0],["armor",0,0,1323,106,202,164,85,0,104,1054],["weapon",0,666,1848,162,112,88,114,-1,0,0],["handNear",1,967,304,65,80,182,160,-1,0,0],["headwear",1,507,898,21,14,233,36,-1,0,0]],"walk/left/1":[["skin",1,1253,388,72,75,181,19,-1,0,0],["shoeLeft",1,1574,542,172,70,130,286,-1,0,0],["armor",0,1004,280,163,262,134,92,0,0,270],["handFar",1,1223,206,20,87,264,154,-1,0,0],["weapon",0,830,1848,162,112,34,110,-1,0,0],["handNear",1,650,388,24,76,146,166,-1,0,0],["headwear",1,405,758,40,58,208,32,-1,0,0]],"walk/left/2":[["skin",1,1327,388,74,75,180,19,-1,0,0],["shoeLeft",1,1748,542,89,70,170,286,-1,0,0],["armor",0,1169,280,130,262,147,92,0,165,270],["handFar",1,1531,687,21,65,264,154,-1,0,0],["weapon",0,994,1848,162,112,36,124,-1,0,0],["handNear",1,676,388,24,76,147,166,-1,0,0],["headwear",1,447,758,40,58,206,32,-1,0,0]],"walk/left/3":[["skin",1,1403,388,74,75,186,19,-1,0,0],["shoeLeft",1,1839,542,182,70,126,286,-1,0,0],["armor",0,1301,280,174,262,130,92,0,297,270],["handFar",1,1034,304,20,80,264,162,-1,0,0],["weapon",0,1158,1848,162,112,37,110,-1,0,0],["handNear",1,702,388,20,76,150,166,-1,0,0],["headwear",1,489,758,44,58,208,32,-1,0,0]],"walk/left/4":[["skin",1,399,388,73,77,184,19,-1,0,0],["shoeLeft",1,0,615,100,70,162,287,-1,0,0],["armor",0,1477,280,139,262,146,94,0,473,270],["handFar",1,1107,206,24,88,264,152,-1,0,0],["weapon",0,1322,1848,162,112,36,128,-1,0,0],["handNear",1,122,687,24,68,146,172,-1,0,0],["headwear",1,0,898,13,18,237,32,-1,0,0]],"attack/left/1":[["skin",1,81,304,112,82,144,19,-1,0,0],["shoeLeft",1,1865,615,75,69,187,288,-1,0,0],["armor",0,833,810,126,256,162,98,0,1683,534],["handFar",1,1429,824,13,29,264,214,-1,0,0],["weaponNear",1,860,467,78,72,144,29,-1,0,0],["handNear",1,821,758,48,53,145,68,-1,0,0],["headwear",1,670,898,20,13,242,31,-1,0,0]],"attack/left/2":[["skin",1,1501,206,75,84,207,19,-1,0,0],["shoeLeft",1,1942,615,75,69,210,288,-1,0,0],["armor",0,1398,810,149,254,164,100,0,307,796],["weaponNear",1,388,206,133,95,42,122,-1,0,0],["handNear",1,1688,758,64,46,128,118,-1,0,0],["headwear",1,148,687,48,68,238,31,-1,0,0]],"attack/left/3":[["skin",1,1268,206,62,85,200,19,-1,0,0],["shoeLeft",1,0,687,72,69,197,288,-1,0,0],["armor",0,1854,810,100,252,190,102,0,763,796],["handFar",1,724,388,62,76,219,168,-1,0,0],["weaponNear",1,693,206,62,93,136,208,-1,0,0],["handNear",1,98,467,57,73,164,160,-1,0,0],["headwear",1,871,758,33,53,234,31,-1,0,0]],"meditate/left/1":[["skin",1,343,758,60,60,199,158,-1,0,0],["shoeLeft",1,1199,824,71,35,140,319,-1,0,0],["armor",0,944,1698,154,141,140,216,0,479,1054],["weapon",1,0,868,190,28,84,328,-1,0,0],["handNear",1,1754,758,38,46,172,275,-1,0,0],["headwear",1,1381,824,46,32,213,170,-1,0,0]]},"spear":{"idle/front/1":[["skin",1,788,388,60,76,186,22,-1,0,0],["shoeLeft",1,102,615,99,70,166,287,-1,0,0],["armor",0,491,1323,128,200,152,97,0,349,1054],["weapon",0,0,0,50,278,152,50,-1,0,0],["handNear",1,1056,304,136,80,148,167,-1,0,0],["headwear",1,335,898,27,15,186,34,-1,0,0]],"walk/front/1":[["skin",1,1968,304,60,77,184,19,-1,0,0],["shoeLeft",1,441,542,71,70,184,287,-1,0,0],["armor",0,1265,810,131,255,152,94,0,174,796],["handFar",1,173,0,26,100,264,140,-1,0,0],["weapon",0,52,0,50,278,134,30,-1,0,0],["handNear",1,201,0,26,100,144,140,-1,0,0],["headwear",1,32,898,24,16,190,30,-1,0,0]],"walk/front/2":[["skin",1,0,388,60,77,182,19,-1,0,0],["shoeLeft",1,514,542,64,70,188,287,-1,0,0],["armor",0,169,546,135,260,151,94,0,1053,270],["handFar",1,229,0,28,100,264,140,-1,0,0],["weapon",0,104,0,50,278,133,32,-1,0,0],["handNear",1,259,0,30,100,140,140,-1,0,0],["headwear",1,58,898,18,16,188,30,-1,0,0]],"walk/front/3":[["skin",1,62,388,60,77,184,19,-1,0,0],["shoeLeft",1,580,542,68,70,182,287,-1,0,0],["armor",0,165,1069,136,246,148,94,0,1030,796],["handFar",1,291,0,28,100,264,140,-1,0,0],["weapon",0,156,0,50,278,134,34,-1,0,0],["handNear",1,321,0,28,100,142,140,-1,0,0],["headwear",1,78,898,18,16,190,30,-1,0,0]],"walk/front/4":[["skin",1,124,388,60,77,184,19,-1,0,0],["shoeLeft",1,650,542,62,70,188,287,-1,0,0],["armor",0,306,546,144,260,140,94,0,1190,270],["handFar",1,351,0,30,100,264,140,-1,0,0],["weapon",0,208,0,50,278,134,30,-1,0,0],["handNear",1,383,0,28,100,142,140,-1,0,0],["headwear",1,98,898,24,16,190,30,-1,0,0]],"attack/front/1":[["skin",1,1578,206,118,84,136,18,-1,0,0],["shoeLeft",1,198,687,98,68,178,288,-1,0,0],["armor",0,0,1069,163,252,136,100,0,865,796],["handFar",0,1486,1848,80,112,237,132,-1,0,0],["weaponNear",0,621,1323,234,200,92,20,-1,0,0],["handNear",0,1641,1323,44,176,136,68,-1,0,0],["headwear",1,530,898,25,14,200,30,-1,0,0]],"attack/front/2":[["skin",1,445,304,74,81,178,18,-1,0,0],["shoeLeft",1,203,615,98,70,170,287,-1,0,0],["armor",0,961,810,128,256,154,98,0,1811,534],["handFar",0,764,1698,64,146,210,98,-1,0,0],["weaponNear",1,593,0,39,100,200,105,-1,0,0],["handNear",0,884,1698,58,142,163,102,-1,0,0],["headwear",1,557,898,25,14,190,30,-1,0,0]],"attack/front/3":[["skin",1,1262,304,55,79,182,18,-1,0,0],["shoeLeft",1,303,615,96,70,166,286,-1,0,0],["armor",0,1449,546,126,258,150,96,0,316,534],["handFar",0,1875,1848,78,104,232,138,-1,0,0],["weaponNear",1,634,0,287,100,78,134,-1,0,0],["handNear",1,923,0,84,100,114,143,-1,0,0],["headwear",1,364,898,28,15,182,30,-1,0,0]],"meditate/front/1":[["skin",1,475,467,52,72,192,158,-1,0,0],["shoeLeft",1,425,824,136,36,156,322,-1,0,0],["armor",0,206,1848,164,128,135,228,0,954,1054],["weapon",1,500,868,280,26,77,330,-1,0,0],["handNear",1,1246,758,147,48,146,278,-1,0,0],["headwear",1,401,824,22,37,192,166,-1,0,0]],"idle/right/1":[["skin",1,529,467,72,72,182,22,-1,0,0],["shoeLeft",1,603,467,65,72,190,286,-1,0,0],["armor",0,1868,1069,102,202,166,92,0,0,1054],["weapon",0,260,0,50,278,193,50,-1,0,0],["handNear",1,755,304,66,80,184,167,-1,0,0],["headwear",1,124,898,22,16,183,34,-1,0,0]],"walk/right/1":[["skin",1,186,388,73,77,173,19,-1,0,0],["shoeLeft",1,814,542,182,70,125,287,-1,0,0],["armor",0,452,546,176,260,128,94,0,1336,270],["handFar",1,774,758,13,55,264,185,-1,0,0],["weapon",0,312,0,50,278,135,42,-1,0,0],["handNear",1,1332,206,28,84,142,156,-1,0,0],["headwear",1,148,898,14,16,180,32,-1,0,0]],"walk/right/2":[["skin",1,850,388,74,75,164,19,-1,0,0],["shoeLeft",1,998,542,94,70,170,286,-1,0,0],["armor",0,398,280,148,262,140,92,0,1372,0],["handFar",1,1453,758,28,46,264,195,-1,0,0],["weapon",0,364,0,50,278,136,34,-1,0,0],["handNear",1,757,206,24,92,146,150,-1,0,0],["headwear",1,281,898,13,15,170,32,-1,0,0]],"walk/right/3":[["skin",1,926,388,74,75,172,19,-1,0,0],["shoeLeft",1,1094,542,184,70,124,286,-1,0,0],["armor",0,548,280,174,262,130,92,0,1522,0],["handFar",1,1362,206,33,84,264,157,-1,0,0],["weapon",0,416,0,50,278,140,42,-1,0,0],["handNear",1,1397,206,16,84,155,157,-1,0,0],["headwear",1,296,898,13,15,180,32,-1,0,0]],"walk/right/4":[["skin",1,546,388,58,76,189,18,-1,0,0],["shoeLeft",1,670,467,188,72,122,286,-1,0,0],["armor",0,1327,0,186,264,124,92,0,287,0],["handFar",1,30,824,32,42,264,162,-1,0,0],["weapon",0,468,0,50,278,134,33,-1,0,0],["handNear",1,1775,105,27,97,143,144,-1,0,0],["headwear",1,1931,868,22,23,184,25,-1,0,0]],"attack/right/1":[["skin",1,157,467,128,73,130,25,-1,0,0],["shoeLeft",1,401,615,77,70,188,288,-1,0,0],["armor",0,397,810,155,257,130,96,0,1247,534],["handFar",1,1009,0,64,100,252,142,-1,0,0],["weaponNear",0,1281,1069,248,213,91,18,-1,0,0],["handNear",1,1794,758,40,44,130,64,-1,0,0],["headwear",1,584,898,18,14,192,38,-1,0,0]],"attack/right/2":[["skin",1,1740,304,79,78,140,18,-1,0,0],["shoeLeft",1,480,615,79,70,152,287,-1,0,0],["armor",0,630,546,178,260,104,94,0,1514,270],["handFar",0,0,1848,72,130,235,112,-1,0,0],["weaponNear",1,192,868,306,28,92,113,-1,0,0],["handNear",0,1100,1698,60,140,125,102,-1,0,0],["headwear",1,164,898,21,16,150,32,-1,0,0]],"attack/right/3":[["skin",1,1821,304,70,78,140,18,-1,0,0],["shoeLeft",1,561,615,74,70,151,288,-1,0,0],["armor",0,1577,546,124,258,121,94,0,444,534],["handFar",0,1568,1848,100,110,178,131,-1,0,0],["weaponNear",1,0,206,259,96,126,98,-1,0,0],["handNear",1,175,758,60,62,121,142,-1,0,0],["headwear",1,658,758,38,56,141,34,-1,0,0]],"meditate/right/1":[["skin",1,59,758,59,63,172,158,-1,0,0],["shoeLeft",1,1309,824,70,32,214,322,-1,0,0],["armor",0,1162,1698,152,138,140,218,0,635,1054],["weapon",1,782,868,280,26,114,330,-1,0,0],["handNear",1,1483,758,38,46,228,276,-1,0,0],["headwear",1,311,898,22,15,174,167,-1,0,0]],"idle/back/1":[["skin",1,1640,687,58,64,188,22,-1,0,0],["weaponFar",0,520,0,50,278,144,38,-1,0,0],["shoeLeft",1,0,467,96,73,168,284,-1,0,0],["armor",0,1616,1069,134,206,150,85,0,1857,796],["handNear",1,823,304,142,80,146,154,-1,0,0],["headwear",1,470,898,18,14,227,35,-1,0,0]],"walk/back/1":[["skin",1,261,388,68,77,182,19,-1,0,0],["weaponFar",0,572,0,50,278,252,20,-1,0,0],["shoeLeft",1,1355,542,66,70,186,287,-1,0,0],["armor",0,862,1069,128,235,152,94,0,1727,796],["handFar",1,413,0,28,100,264,140,-1,0,0],["handNear",1,443,0,28,100,142,140,-1,0,0],["headwear",1,1997,868,14,18,226,27,-1,0,0]],"walk/back/2":[["skin",1,1142,388,58,75,188,19,-1,0,0],["weaponFar",0,624,0,50,278,252,26,-1,0,0],["shoeLeft",1,1423,542,71,70,184,286,-1,0,0],["armor",0,868,280,134,262,150,92,0,1842,0],["handFar",1,473,0,28,100,264,142,-1,0,0],["handNear",1,503,0,28,100,142,142,-1,0,0],["headwear",1,2013,868,13,18,226,28,-1,0,0]],"walk/back/3":[["skin",1,331,388,66,77,184,19,-1,0,0],["weaponFar",0,676,0,50,278,252,23,-1,0,0],["shoeLeft",1,1496,542,76,70,179,287,-1,0,0],["armor",0,264,810,131,257,152,94,0,1114,534],["handFar",1,533,0,28,100,264,140,-1,0,0],["handNear",1,563,0,28,100,142,140,-1,0,0],["headwear",1,2028,868,11,18,228,27,-1,0,0]],"walk/back/4":[["skin",1,1202,388,49,75,197,18,-1,0,0],["weaponFar",0,728,0,50,278,248,9,-1,0,0],["shoeLeft",1,79,542,86,71,176,286,-1,0,0],["armor",0,1515,0,123,264,158,92,0,475,0],["handFar",1,150,0,21,101,264,140,-1,0,0],["handNear",1,1245,206,21,86,149,143,-1,0,0],["headwear",1,1955,868,20,22,232,25,-1,0,0]],"attack/back/1":[["skin",1,637,615,114,70,137,21,-1,0,0],["shoeLeft",1,940,467,84,72,178,285,-1,0,0],["weaponFar",1,1698,206,145,84,78,18,-1,0,0],["armor",0,1640,0,148,264,134,88,0,600,0],["handFar",1,1117,758,71,51,252,117,-1,0,0],["weaponNear",1,261,206,125,96,220,87,-1,0,0],["handNear",0,1598,1323,41,178,134,61,-1,0,0],["headwear",1,187,898,16,16,234,34,-1,0,0]],"attack/back/2":[["skin",1,1774,388,54,74,191,18,-1,0,0],["shoeLeft",1,1026,467,84,72,175,285,-1,0,0],["armor",0,142,280,122,263,156,90,0,1116,0],["handFar",0,1687,1323,46,170,224,68,-1,0,0],["weaponNear",0,372,1848,31,124,236,52,-1,0,0],["handNear",0,405,1848,103,124,162,114,-1,0,0],["headwear",1,15,898,15,18,228,30,-1,0,0]],"attack/back/3":[["skin",1,1830,388,56,74,194,18,-1,0,0],["shoeLeft",1,167,542,86,71,172,286,-1,0,0],["weaponFar",1,1395,758,56,47,162,158,-1,0,0],["armor",0,1618,280,120,262,153,90,0,614,270],["handFar",0,1670,1848,106,106,162,94,-1,0,0],["weaponNear",1,298,687,66,68,215,80,-1,0,0],["handNear",0,1353,1698,118,138,153,102,-1,0,0],["headwear",1,698,758,40,56,208,31,-1,0,0]],"meditate/back/1":[["skin",1,1749,687,50,64,192,158,-1,0,0],["weaponFar",1,1064,868,280,26,77,330,-1,0,0],["shoeLeft",1,851,898,2,2,0,0,-1,0,0],["armor",0,1473,1698,163,137,134,220,0,789,1054],["handNear",1,1523,758,163,46,136,284,-1,0,0],["headwear",1,490,898,15,14,226,167,-1,0,0]],"idle/left/1":[["skin",1,1801,687,73,64,182,22,-1,0,0],["shoeLeft",1,1194,304,66,79,176,278,-1,0,0],["armor",0,0,1323,106,202,164,85,0,104,1054],["weapon",0,780,0,50,278,190,42,-1,0,0],["handNear",1,967,304,65,80,182,160,-1,0,0],["headwear",1,507,898,21,14,233,36,-1,0,0]],"walk/left/1":[["skin",1,1253,388,72,75,181,19,-1,0,0],["shoeLeft",1,1574,542,172,70,130,286,-1,0,0],["armor",0,1004,280,163,262,134,92,0,0,270],["handFar",1,1223,206,20,87,264,154,-1,0,0],["weapon",0,832,0,50,278,136,39,-1,0,0],["handNear",1,650,388,24,76,146,166,-1,0,0],["headwear",1,405,758,40,58,208,32,-1,0,0]],"walk/left/2":[["skin",1,1327,388,74,75,180,19,-1,0,0],["shoeLeft",1,1748,542,89,70,170,286,-1,0,0],["armor",0,1169,280,130,262,147,92,0,165,270],["handFar",1,1531,687,21,65,264,154,-1,0,0],["weapon",0,884,0,50,278,138,53,-1,0,0],["handNear",1,676,388,24,76,147,166,-1,0,0],["headwear",1,447,758,40,58,206,32,-1,0,0]],"walk/left/3":[["skin",1,1403,388,74,75,186,19,-1,0,0],["shoeLeft",1,1839,542,182,70,126,286,-1,0,0],["armor",0,1301,280,174,262,130,92,0,297,270],["handFar",1,1034,304,20,80,264,162,-1,0,0],["weapon",0,936,0,50,278,138,39,-1,0,0],["handNear",1,702,388,20,76,150,166,-1,0,0],["headwear",1,489,758,44,58,208,32,-1,0,0]],"walk/left/4":[["skin",1,399,388,73,77,184,19,-1,0,0],["shoeLeft",1,0,615,100,70,162,287,-1,0,0],["armor",0,1477,280,139,262,146,94,0,473,270],["handFar",1,1107,206,24,88,264,152,-1,0,0],["weapon",0,988,0,50,278,137,57,-1,0,0],["handNear",1,122,687,24,68,146,172,-1,0,0],["headwear",1,0,898,13,18,237,32,-1,0,0]],"attack/left/1":[["skin",1,1112,467,108,72,176,18,-1,0,0],["shoeLeft",1,1222,467,70,72,165,285,-1,0,0],["armor",0,1790,0,222,264,141,88,0,750,0],["handFar",1,64,824,52,40,232,66,-1,0,0],["weaponNear",0,108,1323,244,202,86,20,-1,0,0],["handNear",1,1134,687,62,66,108,136,-1,0,0],["headwear",1,394,898,20,15,224,32,-1,0,0]],"attack/left/2":[["skin",1,1893,304,73,78,209,18,-1,0,0],["shoeLeft",1,753,615,69,70,198,288,-1,0,0],["armor",0,810,546,192,260,141,94,0,1694,270],["handFar",0,1702,1698,179,135,114,106,-1,0,0],["weaponNear",1,1628,868,301,25,43,115,-1,0,0],["handNear",0,1883,1698,126,131,141,110,-1,0,0],["headwear",1,1876,687,44,64,234,32,-1,0,0]],"attack/left/3":[["skin",1,474,388,70,77,227,18,-1,0,0],["shoeLeft",1,824,615,66,70,216,287,-1,0,0],["armor",0,1004,546,127,260,183,94,0,1888,270],["handFar",1,0,0,148,103,160,138,-1,0,0],["weaponNear",1,195,304,248,82,56,112,-1,0,0],["handNear",1,366,687,124,68,152,134,-1,0,0],["headwear",1,1922,687,43,64,252,32,-1,0,0]],"meditate/left/1":[["skin",1,343,758,60,60,199,158,-1,0,0],["shoeLeft",1,1199,824,71,35,140,319,-1,0,0],["armor",0,944,1698,154,141,140,216,0,479,1054],["weapon",1,1346,868,280,26,40,330,-1,0,0],["handNear",1,1754,758,38,46,172,275,-1,0,0],["headwear",1,1381,824,46,32,213,170,-1,0,0]]},"bow":{"idle/front/1":[["skin",1,788,388,60,76,186,22,-1,0,0],["shoeLeft",1,102,615,99,70,166,287,-1,0,0],["armor",0,491,1323,128,200,152,97,0,349,1054],["weapon",0,895,1527,76,148,148,137,-1,0,0],["handNear",1,1056,304,136,80,148,167,-1,0,0],["headwear",1,335,898,27,15,186,34,-1,0,0]],"walk/front/1":[["skin",1,1968,304,60,77,184,19,-1,0,0],["shoeLeft",1,441,542,71,70,184,287,-1,0,0],["armor",0,1265,810,131,255,152,94,0,174,796],["handFar",1,173,0,26,100,264,140,-1,0,0],["weapon",0,973,1527,76,148,130,116,-1,0,0],["handNear",1,201,0,26,100,144,140,-1,0,0],["headwear",1,32,898,24,16,190,30,-1,0,0]],"walk/front/2":[["skin",1,0,388,60,77,182,19,-1,0,0],["shoeLeft",1,514,542,64,70,188,287,-1,0,0],["armor",0,169,546,135,260,151,94,0,1053,270],["handFar",1,229,0,28,100,264,140,-1,0,0],["weapon",0,1051,1527,76,148,128,119,-1,0,0],["handNear",1,259,0,30,100,140,140,-1,0,0],["headwear",1,58,898,18,16,188,30,-1,0,0]],"walk/front/3":[["skin",1,62,388,60,77,184,19,-1,0,0],["shoeLeft",1,580,542,68,70,182,287,-1,0,0],["armor",0,165,1069,136,246,148,94,0,1030,796],["handFar",1,291,0,28,100,264,140,-1,0,0],["weapon",0,1129,1527,76,148,129,121,-1,0,0],["handNear",1,321,0,28,100,142,140,-1,0,0],["headwear",1,78,898,18,16,190,30,-1,0,0]],"walk/front/4":[["skin",1,124,388,60,77,184,19,-1,0,0],["shoeLeft",1,650,542,62,70,188,287,-1,0,0],["armor",0,306,546,144,260,140,94,0,1190,270],["handFar",1,351,0,30,100,264,140,-1,0,0],["weapon",0,1207,1527,76,148,129,117,-1,0,0],["handNear",1,383,0,28,100,142,140,-1,0,0],["headwear",1,98,898,24,16,190,30,-1,0,0]],"attack/front/1":[["skin",1,1319,304,58,79,203,20,-1,0,0],["shoeLeft",1,892,615,88,70,177,287,-1,0,0],["armor",0,1703,546,130,258,161,96,0,570,534],["handFar",0,416,1527,69,152,218,90,-1,0,0],["weaponNear",0,1531,1069,83,210,141,18,-1,0,0],["handNear",1,906,758,46,53,158,101,-1,0,0]],"attack/front/2":[["skin",1,521,304,232,81,124,33,-1,0,0],["shoeLeft",1,1198,687,162,66,124,291,-1,0,0],["armor",0,405,1069,179,244,124,112,0,1270,796],["handFar",0,228,1527,120,156,184,93,-1,0,0],["weaponNear",0,1139,1069,140,216,202,18,-1,0,0],["handNear",0,1285,1527,189,148,144,102,-1,0,0],["headwear",1,74,687,46,69,148,38,-1,0,0]],"attack/front/3":[["skin",1,1379,304,58,79,192,18,-1,0,0],["shoeLeft",1,982,615,88,70,180,286,-1,0,0],["armor",0,1133,546,166,260,128,96,0,0,534],["handFar",1,1075,0,54,100,244,143,-1,0,0],["weaponNear",0,992,1069,93,228,124,68,-1,0,0],["handNear",1,1131,0,60,100,142,143,-1,0,0],["headwear",1,416,898,28,15,192,28,-1,0,0]],"meditate/front/1":[["skin",1,475,467,52,72,192,158,-1,0,0],["shoeLeft",1,425,824,136,36,156,322,-1,0,0],["armor",0,206,1848,164,128,135,228,0,954,1054],["weapon",1,563,824,157,36,138,320,-1,0,0],["handNear",1,1246,758,147,48,146,278,-1,0,0],["headwear",1,401,824,22,37,192,166,-1,0,0]],"idle/right/1":[["skin",1,529,467,72,72,182,22,-1,0,0],["shoeLeft",1,603,467,65,72,190,286,-1,0,0],["armor",0,1868,1069,102,202,166,92,0,0,1054],["weapon",0,1476,1527,76,148,188,138,-1,0,0],["handNear",1,755,304,66,80,184,167,-1,0,0],["headwear",1,124,898,22,16,183,34,-1,0,0]],"walk/right/1":[["skin",1,186,388,73,77,173,19,-1,0,0],["shoeLeft",1,814,542,182,70,125,287,-1,0,0],["armor",0,452,546,176,260,128,94,0,1336,270],["handFar",1,774,758,13,55,264,185,-1,0,0],["weapon",0,1554,1527,76,148,130,129,-1,0,0],["handNear",1,1332,206,28,84,142,156,-1,0,0],["headwear",1,148,898,14,16,180,32,-1,0,0]],"walk/right/2":[["skin",1,850,388,74,75,164,19,-1,0,0],["shoeLeft",1,998,542,94,70,170,286,-1,0,0],["armor",0,398,280,148,262,140,92,0,1372,0],["handFar",1,1453,758,28,46,264,195,-1,0,0],["weapon",0,1632,1527,76,148,132,122,-1,0,0],["handNear",1,757,206,24,92,146,150,-1,0,0],["headwear",1,281,898,13,15,170,32,-1,0,0]],"walk/right/3":[["skin",1,926,388,74,75,172,19,-1,0,0],["shoeLeft",1,1094,542,184,70,124,286,-1,0,0],["armor",0,548,280,174,262,130,92,0,1522,0],["handFar",1,1362,206,33,84,264,157,-1,0,0],["weapon",0,1710,1527,76,148,136,129,-1,0,0],["handNear",1,1397,206,16,84,155,157,-1,0,0],["headwear",1,296,898,13,15,180,32,-1,0,0]],"walk/right/4":[["skin",1,546,388,58,76,189,18,-1,0,0],["shoeLeft",1,670,467,188,72,122,286,-1,0,0],["armor",0,1327,0,186,264,124,92,0,287,0],["handFar",1,30,824,32,42,264,162,-1,0,0],["weapon",0,1788,1527,76,148,130,120,-1,0,0],["handNear",1,1775,105,27,97,143,144,-1,0,0],["headwear",1,1931,868,22,23,184,25,-1,0,0]],"attack/right/1":[["skin",1,255,542,95,71,172,25,-1,0,0],["shoeLeft",1,1072,615,64,70,174,287,-1,0,0],["armor",0,1740,280,146,262,144,94,0,736,270],["handFar",1,1193,0,115,100,186,94,-1,0,0],["weaponNear",0,1186,1323,90,188,230,18,-1,0,0],["handNear",1,1836,758,149,44,172,94,-1,0,0],["headwear",1,205,898,26,16,173,38,-1,0,0]],"attack/right/2":[["skin",1,1479,388,146,75,154,25,-1,0,0],["shoeLeft",1,492,687,68,68,175,288,-1,0,0],["armor",0,1091,810,172,256,130,98,0,0,796],["handFar",0,487,1527,140,152,164,91,-1,0,0],["weaponNear",0,1081,1323,103,192,230,18,-1,0,0],["handNear",1,118,824,184,40,148,95,-1,0,0],["headwear",1,830,898,19,10,170,42,-1,0,0]],"attack/right/3":[["skin",1,1138,615,129,70,166,18,-1,0,0],["shoeLeft",1,1294,467,66,72,172,285,-1,0,0],["armor",0,1040,0,147,268,143,87,0,0,0],["handFar",0,74,1848,130,129,172,90,-1,0,0],["weaponNear",0,1752,1069,114,204,206,30,-1,0,0],["handNear",1,1362,687,167,66,143,87,-1,0,0],["headwear",1,789,758,30,54,170,34,-1,0,0]],"meditate/right/1":[["skin",1,59,758,59,63,172,158,-1,0,0],["shoeLeft",1,1309,824,70,32,214,322,-1,0,0],["armor",0,1162,1698,152,138,140,218,0,635,1054],["weapon",1,722,824,157,36,175,320,-1,0,0],["handNear",1,1483,758,38,46,228,276,-1,0,0],["headwear",1,311,898,22,15,174,167,-1,0,0]],"idle/back/1":[["skin",1,1640,687,58,64,188,22,-1,0,0],["weaponFar",0,1866,1527,76,148,139,124,-1,0,0],["shoeLeft",1,0,467,96,73,168,284,-1,0,0],["armor",0,1616,1069,134,206,150,85,0,1857,796],["handNear",1,823,304,142,80,146,154,-1,0,0],["headwear",1,470,898,18,14,227,35,-1,0,0]],"walk/back/1":[["skin",1,261,388,68,77,182,19,-1,0,0],["weaponFar",0,1944,1527,76,148,248,107,-1,0,0],["shoeLeft",1,1355,542,66,70,186,287,-1,0,0],["armor",0,862,1069,128,235,152,94,0,1727,796],["handFar",1,413,0,28,100,264,140,-1,0,0],["handNear",1,443,0,28,100,142,140,-1,0,0],["headwear",1,1997,868,14,18,226,27,-1,0,0]],"walk/back/2":[["skin",1,1142,388,58,75,188,19,-1,0,0],["weaponFar",0,0,1698,76,148,247,114,-1,0,0],["shoeLeft",1,1423,542,71,70,184,286,-1,0,0],["armor",0,868,280,134,262,150,92,0,1842,0],["handFar",1,473,0,28,100,264,142,-1,0,0],["handNear",1,503,0,28,100,142,142,-1,0,0],["headwear",1,2013,868,13,18,226,28,-1,0,0]],"walk/back/3":[["skin",1,331,388,66,77,184,19,-1,0,0],["weaponFar",0,78,1698,76,148,247,110,-1,0,0],["shoeLeft",1,1496,542,76,70,179,287,-1,0,0],["armor",0,264,810,131,257,152,94,0,1114,534],["handFar",1,533,0,28,100,264,140,-1,0,0],["handNear",1,563,0,28,100,142,140,-1,0,0],["headwear",1,2028,868,11,18,228,27,-1,0,0]],"walk/back/4":[["skin",1,1202,388,49,75,197,18,-1,0,0],["weaponFar",0,156,1698,76,148,244,96,-1,0,0],["shoeLeft",1,79,542,86,71,176,286,-1,0,0],["armor",0,1515,0,123,264,158,92,0,475,0],["handFar",1,150,0,21,101,264,140,-1,0,0],["handNear",1,1245,206,21,86,149,143,-1,0,0],["headwear",1,1955,868,20,22,232,25,-1,0,0]],"attack/back/1":[["skin",1,287,467,86,73,196,20,-1,0,0],["shoeLeft",1,1269,615,88,70,172,287,-1,0,0],["weaponFar",0,1438,1323,98,186,127,18,-1,0,0],["armor",0,0,280,140,264,144,90,0,974,0],["handFar",1,304,824,51,39,238,84,-1,0,0],["weaponNear",1,604,898,16,14,224,60,-1,0,0],["handNear",0,830,1698,52,144,127,95,-1,0,0],["headwear",1,740,758,32,56,220,36,-1,0,0]],"attack/back/2":[["skin",1,1888,388,140,74,152,20,-1,0,0],["shoeLeft",1,1362,467,90,72,175,286,-1,0,0],["weaponFar",0,977,1323,102,194,120,18,-1,0,0],["armor",0,0,546,167,262,139,92,0,884,270],["handFar",0,168,1527,58,162,238,79,-1,0,0],["weaponNear",1,233,898,20,16,219,62,-1,0,0],["handNear",0,624,1698,54,147,120,94,-1,0,0],["headwear",1,757,898,12,12,240,36,-1,0,0]],"attack/back/3":[["skin",1,1627,388,91,75,164,18,-1,0,0],["shoeLeft",1,352,542,87,71,180,286,-1,0,0],["weaponFar",0,1087,1069,50,220,140,49,-1,0,0],["armor",0,266,280,130,263,158,92,0,1240,0],["handFar",0,1638,1698,62,137,224,103,-1,0,0],["handNear",0,1778,1848,40,106,144,133,-1,0,0],["headwear",1,535,758,34,58,220,34,-1,0,0]],"meditate/back/1":[["skin",1,1749,687,50,64,192,158,-1,0,0],["weaponFar",1,881,824,157,36,138,320,-1,0,0],["shoeLeft",1,851,898,2,2,0,0,-1,0,0],["armor",0,1473,1698,163,137,134,220,0,789,1054],["handNear",1,1523,758,163,46,136,284,-1,0,0],["headwear",1,490,898,15,14,226,167,-1,0,0]],"idle/left/1":[["skin",1,1801,687,73,64,182,22,-1,0,0],["shoeLeft",1,1194,304,66,79,176,278,-1,0,0],["armor",0,0,1323,106,202,164,85,0,104,1054],["weapon",0,234,1698,76,148,185,130,-1,0,0],["handNear",1,967,304,65,80,182,160,-1,0,0],["headwear",1,507,898,21,14,233,36,-1,0,0]],"walk/left/1":[["skin",1,1253,388,72,75,181,19,-1,0,0],["shoeLeft",1,1574,542,172,70,130,286,-1,0,0],["armor",0,1004,280,163,262,134,92,0,0,270],["handFar",1,1223,206,20,87,264,154,-1,0,0],["weapon",0,312,1698,76,148,131,126,-1,0,0],["handNear",1,650,388,24,76,146,166,-1,0,0],["headwear",1,405,758,40,58,208,32,-1,0,0]],"walk/left/2":[["skin",1,1327,388,74,75,180,19,-1,0,0],["shoeLeft",1,1748,542,89,70,170,286,-1,0,0],["armor",0,1169,280,130,262,147,92,0,165,270],["handFar",1,1531,687,21,65,264,154,-1,0,0],["weapon",0,390,1698,76,148,133,140,-1,0,0],["handNear",1,676,388,24,76,147,166,-1,0,0],["headwear",1,447,758,40,58,206,32,-1,0,0]],"walk/left/3":[["skin",1,1403,388,74,75,186,19,-1,0,0],["shoeLeft",1,1839,542,182,70,126,286,-1,0,0],["armor",0,1301,280,174,262,130,92,0,297,270],["handFar",1,1034,304,20,80,264,162,-1,0,0],["weapon",0,468,1698,76,148,134,126,-1,0,0],["handNear",1,702,388,20,76,150,166,-1,0,0],["headwear",1,489,758,44,58,208,32,-1,0,0]],"walk/left/4":[["skin",1,399,388,73,77,184,19,-1,0,0],["shoeLeft",1,0,615,100,70,162,287,-1,0,0],["armor",0,1477,280,139,262,146,94,0,473,270],["handFar",1,1107,206,24,88,264,152,-1,0,0],["weapon",0,546,1698,76,148,132,144,-1,0,0],["handNear",1,122,687,24,68,146,172,-1,0,0],["headwear",1,0,898,13,18,237,32,-1,0,0]],"attack/left/1":[["skin",1,1454,467,132,72,145,25,-1,0,0],["shoeLeft",1,1359,615,67,70,199,286,-1,0,0],["armor",0,1301,546,146,259,155,96,0,168,534],["handFar",1,1967,687,57,64,241,90,-1,0,0],["weaponNear",0,1735,1323,170,170,84,18,-1,0,0],["handNear",1,0,758,42,64,127,96,-1,0,0],["headwear",1,771,898,22,12,254,44,-1,0,0]],"attack/left/2":[["skin",1,1588,467,136,72,147,25,-1,0,0],["shoeLeft",1,1428,615,65,70,205,286,-1,0,0],["armor",0,1835,546,146,258,158,96,0,702,534],["handFar",0,350,1527,64,155,238,87,-1,0,0],["weaponNear",0,0,1527,166,169,90,18,-1,0,0],["handNear",1,1987,758,42,44,132,96,-1,0,0],["headwear",1,692,898,19,13,261,42,-1,0,0]],"attack/left/3":[["skin",1,1726,467,88,72,180,18,-1,0,0],["shoeLeft",1,1816,467,66,72,196,285,-1,0,0],["armor",0,1189,0,136,268,153,88,0,149,0],["handFar",1,571,758,44,57,225,142,-1,0,0],["weaponNear",0,857,1323,118,200,96,50,-1,0,0],["handNear",1,237,758,104,62,136,138,-1,0,0],["headwear",1,713,898,20,13,246,34,-1,0,0]],"meditate/left/1":[["skin",1,343,758,60,60,199,158,-1,0,0],["shoeLeft",1,1199,824,71,35,140,319,-1,0,0],["armor",0,944,1698,154,141,140,216,0,479,1054],["weapon",1,1040,824,157,36,100,320,-1,0,0],["handNear",1,1754,758,38,46,172,275,-1,0,0],["headwear",1,1381,824,46,32,213,170,-1,0,0]]}}};
var MXTEST_PD_WEAPONS = { blade: "刀", spear: "槍", bow: "弓" };
var MXTEST_PD_DYES = {
  none: ["原色", null], red: ["朱紅", [176, 58, 36]],
  blue: ["靛藍", [49, 85, 110]], green: ["松綠", [58, 122, 74]],
  purple: ["紫棠", [106, 74, 160]], gold: ["金黃", [212, 160, 32]]
};
var MXTEST_PD_DIRS = ["front", "right", "back", "left"];
var MXTEST_PD_ACTIONS = {
  idle: ["企姿", 1], walk: ["行走", 4],
  attack: ["出招", 3], meditate: ["打坐", 1]
};
// fx3-174 布衣/沙行衣 armor＋hem 圖層（reference 層重用試點圖集）
var MXTEST_PD_ARMOR = {"cloth":{"blade":{"idle/front/1":[["armor",2,1912,1433,135,156,148,89,1,0,819],["hem",3,875,0,122,46,153,242,1,248,1217]],"walk/front/1":[["armor",2,583,1031,131,199,152,94,1,1353,416],["hem",2,81,1846,68,58,182,291,1,1374,977]],"walk/front/2":[["armor",2,0,624,135,202,151,94,1,1053,210],["hem",2,1422,1784,49,59,195,294,1,667,977]],"walk/front/3":[["armor",2,1588,1233,136,192,148,94,1,855,619],["hem",2,239,1967,84,56,172,284,1,1579,1099]],"walk/front/4":[["armor",2,137,624,144,202,140,94,1,1190,210],["hem",2,1473,1784,48,59,197,294,1,718,977]],"attack/front/1":[["armor",2,470,1233,154,197,134,100,1,296,619],["hem",2,151,1846,92,58,178,294,1,1444,977]],"attack/front/2":[["armor",2,849,1031,147,198,151,99,1,1486,416],["hem",2,245,1846,94,58,182,294,1,1538,977]],"attack/front/3":[["armor",2,128,828,134,200,160,95,1,128,416],["hem",2,341,1846,92,58,184,294,1,1634,977]],"meditate/front/1":[["armor",2,1217,1626,156,100,142,228,1,677,819],["hem",3,882,56,164,30,135,326,1,165,1271]],"idle/right/1":[["armor",2,1548,1433,88,158,174,92,1,1818,619],["hem",3,999,0,102,46,166,248,1,372,1217]],"walk/right/1":[["armor",2,283,624,144,202,136,94,1,1336,210],["hem",2,1523,1784,176,59,128,294,1,768,977]],"walk/right/2":[["armor",2,1016,210,148,204,140,92,1,1499,0],["hem",2,1655,1626,82,60,175,294,1,957,819]],"walk/right/3":[["armor",2,1166,210,145,204,137,92,1,1649,0],["hem",2,1739,1626,174,60,130,294,1,1041,819]],"walk/right/4":[["armor",2,574,0,132,206,138,92,1,287,0],["hem",2,0,1784,186,60,124,296,1,1217,819]],"attack/right/1":[["armor",2,142,210,142,205,144,90,1,1062,0],["hem",2,188,1784,74,60,199,292,1,1405,819]],"attack/right/2":[["armor",2,264,828,126,200,128,95,1,264,416],["hem",2,435,1846,66,58,152,294,1,1728,977]],"attack/right/3":[["armor",2,1864,1233,100,191,174,108,1,993,619],["hem",2,325,1967,66,56,195,296,1,1665,1099]],"meditate/right/1":[["armor",2,665,1626,132,108,158,218,1,401,819],["hem",3,244,56,152,32,140,324,1,1545,1217]],"idle/back/1":[["armor",2,1276,1433,134,161,150,85,1,1682,619],["hem",3,743,0,130,48,152,244,1,116,1217]],"walk/back/1":[["armor",2,1016,1433,128,184,152,94,1,1552,619],["hem",3,0,0,96,54,170,276,1,1410,1159]],"walk/back/2":[["armor",2,1112,1233,134,196,150,92,1,617,619],["hem",2,503,1846,26,58,194,296,1,1796,977]],"walk/back/3":[["armor",2,392,828,131,200,152,94,1,392,416],["hem",2,531,1846,58,58,186,292,1,1824,977]],"walk/back/4":[["armor",2,708,0,123,206,158,92,1,421,0],["hem",2,264,1784,70,60,175,296,1,1481,819]],"attack/back/1":[["armor",2,464,1433,146,189,150,110,1,1276,619],["hem",2,1666,1967,86,55,168,297,1,1028,1159]],"attack/back/2":[["armor",2,525,828,243,200,84,95,1,525,416],["hem",2,591,1846,261,58,50,292,1,0,1039]],"attack/back/3":[["armor",2,760,1433,126,188,148,112,1,1424,619],["hem",2,1754,1967,82,55,170,297,1,1116,1159]],"meditate/back/1":[["armor",2,933,1626,140,107,150,220,1,535,819],["hem",3,398,56,163,32,134,325,1,1699,1217]],"idle/left/1":[["armor",2,1638,1433,90,158,170,85,1,1908,619],["hem",3,1103,0,106,46,164,241,1,476,1217]],"walk/left/1":[["armor",2,1313,210,136,204,154,92,1,1796,0],["hem",2,336,1784,163,60,134,294,1,1553,819]],"walk/left/2":[["armor",2,1451,210,130,204,147,92,1,0,210],["hem",2,501,1784,76,60,180,294,1,1718,819]],"walk/left/3":[["armor",2,1583,210,134,204,159,92,1,132,210],["hem",2,579,1784,174,60,130,294,1,1796,819]],"walk/left/4":[["armor",2,1719,210,139,204,146,94,1,268,210],["hem",2,755,1784,88,60,166,296,1,0,977]],"attack/left/1":[["armor",2,770,828,126,200,162,98,1,770,416],["hem",2,854,1846,70,58,187,296,1,263,1039]],"attack/left/2":[["armor",2,998,1031,149,198,164,100,1,1635,416],["hem",2,926,1846,70,58,212,296,1,335,1039]],"attack/left/3":[["armor",2,1248,1233,100,196,190,102,1,753,619],["hem",2,998,1846,68,58,197,296,1,407,1039]],"meditate/left/1":[["armor",2,397,1626,132,110,146,216,1,267,819],["hem",3,0,56,154,33,140,324,1,1301,1217]]},"spear":{"idle/front/1":[["armor",2,0,1626,128,156,152,97,1,137,819],["hem",3,1211,0,124,46,154,250,1,584,1217]],"walk/front/1":[["armor",2,583,1031,131,199,152,94,1,1353,416],["hem",2,81,1846,68,58,182,291,1,1374,977]],"walk/front/2":[["armor",2,0,624,135,202,151,94,1,1053,210],["hem",2,1422,1784,49,59,195,294,1,667,977]],"walk/front/3":[["armor",2,1588,1233,136,192,148,94,1,855,619],["hem",2,239,1967,84,56,172,284,1,1579,1099]],"walk/front/4":[["armor",2,137,624,144,202,140,94,1,1190,210],["hem",2,1473,1784,48,59,197,294,1,718,977]],"attack/front/1":[["armor",2,626,1233,163,197,136,100,1,452,619],["hem",2,1068,1846,96,58,178,296,1,477,1039]],"attack/front/2":[["armor",2,898,828,128,200,154,98,1,898,416],["hem",2,1166,1846,96,58,172,295,1,575,1039]],"attack/front/3":[["armor",2,1896,624,126,201,150,96,1,0,416],["hem",2,1264,1846,90,58,169,294,1,673,1039]],"meditate/front/1":[["armor",2,1217,1626,156,100,142,228,1,677,819],["hem",3,882,56,164,30,135,326,1,165,1271]],"idle/right/1":[["armor",2,1548,1433,88,158,174,92,1,1818,619],["hem",3,999,0,102,46,166,248,1,372,1217]],"walk/right/1":[["armor",2,283,624,144,202,136,94,1,1336,210],["hem",2,1523,1784,176,59,128,294,1,768,977]],"walk/right/2":[["armor",2,1016,210,148,204,140,92,1,1499,0],["hem",2,1655,1626,82,60,175,294,1,957,819]],"walk/right/3":[["armor",2,1166,210,145,204,137,92,1,1649,0],["hem",2,1739,1626,174,60,130,294,1,1041,819]],"walk/right/4":[["armor",2,574,0,132,206,138,92,1,287,0],["hem",2,0,1784,186,60,124,296,1,1217,819]],"attack/right/1":[["armor",2,1028,828,155,200,130,96,1,1028,416],["hem",2,1356,1846,72,58,192,294,1,765,1039]],"attack/right/2":[["armor",2,1262,418,178,203,104,94,1,679,210],["hem",2,845,1784,73,60,155,295,1,90,977]],"attack/right/3":[["armor",2,429,624,124,202,121,94,1,1482,210],["hem",2,1701,1784,70,59,154,294,1,946,977]],"meditate/right/1":[["armor",2,665,1626,132,108,158,218,1,401,819],["hem",3,244,56,152,32,140,324,1,1545,1217]],"idle/back/1":[["armor",2,1276,1433,134,161,150,85,1,1682,619],["hem",3,743,0,130,48,152,244,1,116,1217]],"walk/back/1":[["armor",2,1016,1433,128,184,152,94,1,1552,619],["hem",3,0,0,96,54,170,276,1,1410,1159]],"walk/back/2":[["armor",2,1112,1233,134,196,150,92,1,617,619],["hem",2,503,1846,26,58,194,296,1,1796,977]],"walk/back/3":[["armor",2,392,828,131,200,152,94,1,392,416],["hem",2,531,1846,58,58,186,292,1,1824,977]],"walk/back/4":[["armor",2,708,0,123,206,158,92,1,421,0],["hem",2,264,1784,70,60,175,296,1,1481,819]],"attack/back/1":[["armor",2,833,0,148,206,134,88,1,546,0],["hem",2,920,1784,78,60,180,293,1,165,977]],"attack/back/2":[["armor",2,286,210,122,205,156,90,1,1206,0],["hem",2,1000,1784,80,60,176,293,1,245,977]],"attack/back/3":[["armor",2,1860,210,120,204,153,90,1,409,210],["hem",2,1430,1846,77,58,176,294,1,839,1039]],"meditate/back/1":[["armor",2,933,1626,140,107,150,220,1,535,819],["hem",3,398,56,163,32,134,325,1,1699,1217]],"idle/left/1":[["armor",2,1638,1433,90,158,170,85,1,1908,619],["hem",3,1103,0,106,46,164,241,1,476,1217]],"walk/left/1":[["armor",2,1313,210,136,204,154,92,1,1796,0],["hem",2,336,1784,163,60,134,294,1,1553,819]],"walk/left/2":[["armor",2,1451,210,130,204,147,92,1,0,210],["hem",2,501,1784,76,60,180,294,1,1718,819]],"walk/left/3":[["armor",2,1583,210,134,204,159,92,1,132,210],["hem",2,579,1784,174,60,130,294,1,1796,819]],"walk/left/4":[["armor",2,1719,210,139,204,146,94,1,268,210],["hem",2,755,1784,88,60,166,296,1,0,977]],"attack/left/1":[["armor",2,983,0,222,206,141,88,1,696,0],["hem",2,1082,1784,66,60,166,293,1,327,977]],"attack/left/2":[["armor",2,1442,418,192,203,141,94,1,859,210],["hem",2,1773,1784,64,59,199,296,1,1018,977]],"attack/left/3":[["armor",2,555,624,127,202,183,94,1,1608,210],["hem",2,1839,1784,62,59,217,294,1,1084,977]],"meditate/left/1":[["armor",2,397,1626,132,110,146,216,1,267,819],["hem",3,0,56,154,33,140,324,1,1301,1217]]},"bow":{"idle/front/1":[["armor",2,0,1626,128,156,152,97,1,137,819],["hem",3,1211,0,124,46,154,250,1,584,1217]],"walk/front/1":[["armor",2,583,1031,131,199,152,94,1,1353,416],["hem",2,81,1846,68,58,182,291,1,1374,977]],"walk/front/2":[["armor",2,0,624,135,202,151,94,1,1053,210],["hem",2,1422,1784,49,59,195,294,1,667,977]],"walk/front/3":[["armor",2,1588,1233,136,192,148,94,1,855,619],["hem",2,239,1967,84,56,172,284,1,1579,1099]],"walk/front/4":[["armor",2,137,624,144,202,140,94,1,1190,210],["hem",2,1473,1784,48,59,197,294,1,718,977]],"attack/front/1":[["armor",2,684,624,130,202,161,96,1,1737,210],["hem",2,1528,1907,81,57,181,298,1,865,1099]],"attack/front/2":[["armor",2,102,1433,179,190,124,112,1,1095,619],["hem",2,393,1967,160,56,124,300,1,1733,1099]],"attack/front/3":[["armor",2,1185,828,166,200,128,96,1,1185,416],["hem",2,555,1967,81,56,184,300,1,1895,1099]],"meditate/front/1":[["armor",2,1217,1626,156,100,142,228,1,677,819],["hem",3,882,56,164,30,135,326,1,165,1271]],"idle/right/1":[["armor",2,1548,1433,88,158,174,92,1,1818,619],["hem",3,999,0,102,46,166,248,1,372,1217]],"walk/right/1":[["armor",2,283,624,144,202,136,94,1,1336,210],["hem",2,1523,1784,176,59,128,294,1,768,977]],"walk/right/2":[["armor",2,1016,210,148,204,140,92,1,1499,0],["hem",2,1655,1626,82,60,175,294,1,957,819]],"walk/right/3":[["armor",2,1166,210,145,204,137,92,1,1649,0],["hem",2,1739,1626,174,60,130,294,1,1041,819]],"walk/right/4":[["armor",2,574,0,132,206,138,92,1,287,0],["hem",2,0,1784,186,60,124,296,1,1217,819]],"attack/right/1":[["armor",2,0,418,146,204,144,94,1,531,210],["hem",2,1150,1784,55,60,180,296,1,395,977]],"attack/right/2":[["armor",2,1149,1031,172,198,130,98,1,1786,416],["hem",2,1509,1846,58,58,180,297,1,918,1039]],"attack/right/3":[["armor",2,0,0,147,208,143,87,1,0,0],["hem",2,1533,1626,56,61,176,294,1,835,819]],"meditate/right/1":[["armor",2,665,1626,132,108,158,218,1,401,819],["hem",3,244,56,152,32,140,324,1,1545,1217]],"idle/back/1":[["armor",2,1276,1433,134,161,150,85,1,1682,619],["hem",3,743,0,130,48,152,244,1,116,1217]],"walk/back/1":[["armor",2,1016,1433,128,184,152,94,1,1552,619],["hem",3,0,0,96,54,170,276,1,1410,1159]],"walk/back/2":[["armor",2,1112,1233,134,196,150,92,1,617,619],["hem",2,503,1846,26,58,194,296,1,1796,977]],"walk/back/3":[["armor",2,392,828,131,200,152,94,1,392,416],["hem",2,531,1846,58,58,186,292,1,1824,977]],"walk/back/4":[["armor",2,708,0,123,206,158,92,1,421,0],["hem",2,264,1784,70,60,175,296,1,1481,819]],"attack/back/1":[["armor",2,1207,0,140,206,144,90,1,920,0],["hem",2,1207,1784,83,60,178,294,1,452,977]],"attack/back/2":[["armor",2,410,210,167,205,139,92,1,1330,0],["hem",2,1292,1784,74,60,184,295,1,537,977]],"attack/back/3":[["armor",2,816,624,130,202,158,92,1,1869,210],["hem",2,638,1967,79,56,182,298,1,0,1159]],"meditate/back/1":[["armor",2,933,1626,140,107,150,220,1,535,819],["hem",3,398,56,163,32,134,325,1,1699,1217]],"idle/left/1":[["armor",2,1638,1433,90,158,170,85,1,1908,619],["hem",3,1103,0,106,46,164,241,1,476,1217]],"walk/left/1":[["armor",2,1313,210,136,204,154,92,1,1796,0],["hem",2,336,1784,163,60,134,294,1,1553,819]],"walk/left/2":[["armor",2,1451,210,130,204,147,92,1,0,210],["hem",2,501,1784,76,60,180,294,1,1718,819]],"walk/left/3":[["armor",2,1583,210,134,204,159,92,1,132,210],["hem",2,579,1784,174,60,130,294,1,1796,819]],"walk/left/4":[["armor",2,1719,210,139,204,146,94,1,268,210],["hem",2,755,1784,88,60,166,296,1,0,977]],"attack/left/1":[["armor",2,1323,1031,146,198,155,96,1,0,619],["hem",2,719,1967,58,56,203,299,1,81,1159]],"attack/left/2":[["armor",2,1471,1031,146,198,158,96,1,148,619],["hem",2,1838,1967,58,55,209,298,1,1200,1159]],"attack/left/3":[["armor",2,149,0,136,208,153,88,1,149,0],["hem",2,1591,1626,62,61,198,295,1,893,819]],"meditate/left/1":[["armor",2,397,1626,132,110,146,216,1,267,819],["hem",3,0,56,154,33,140,324,1,1301,1217]]}},"sand":{"blade":{"idle/front/1":[["armor",2,130,1626,135,156,148,89,1,0,819],["hem",3,1571,0,121,44,154,242,1,944,1217]],"walk/front/1":[["armor",2,716,1031,131,199,152,94,1,1353,416],["hem",2,779,1967,54,56,195,291,1,141,1159]],"walk/front/2":[["armor",2,948,624,135,202,151,94,1,1053,210],["hem",2,1569,1846,46,58,197,294,1,978,1039]],"walk/front/3":[["armor",2,1726,1233,136,192,148,94,1,855,619],["hem",2,1898,1967,70,55,182,284,1,1260,1159]],"walk/front/4":[["armor",2,1085,624,144,202,140,94,1,1190,210],["hem",2,1617,1846,46,58,199,294,1,1026,1039]],"attack/front/1":[["armor",2,791,1233,154,197,134,100,1,296,619],["hem",2,835,1967,89,56,180,294,1,197,1159]],"attack/front/2":[["armor",2,1619,1031,147,198,151,99,1,1486,416],["hem",2,926,1967,92,56,184,294,1,288,1159]],"attack/front/3":[["armor",2,1353,828,134,200,160,95,1,128,416],["hem",2,1020,1967,87,56,186,295,1,382,1159]],"meditate/front/1":[["armor",2,1375,1626,156,100,142,228,1,677,819],["hem",3,1048,56,163,29,135,326,1,331,1271]],"idle/right/1":[["armor",2,1730,1433,88,158,174,92,1,1818,619],["hem",3,1467,0,102,45,166,248,1,840,1217]],"walk/right/1":[["armor",2,1231,624,144,202,136,94,1,1336,210],["hem",2,1665,1846,171,58,128,294,1,1074,1039]],"walk/right/2":[["armor",2,148,418,148,204,140,92,1,1499,0],["hem",2,1838,1846,80,58,175,294,1,1247,1039]],"walk/right/3":[["armor",2,298,418,145,204,137,92,1,1649,0],["hem",2,0,1907,170,58,130,294,1,1329,1039]],"walk/right/4":[["armor",2,1349,0,132,206,138,92,1,287,0],["hem",2,172,1907,186,58,124,296,1,1501,1039]],"attack/right/1":[["armor",2,579,210,142,205,144,90,1,1062,0],["hem",2,1611,1907,70,57,202,294,1,948,1099]],"attack/right/2":[["armor",2,1489,828,126,200,128,95,1,264,416],["hem",2,360,1907,64,58,154,294,1,1689,1039]],"attack/right/3":[["armor",2,0,1433,100,191,174,108,1,993,619],["hem",3,98,0,63,54,196,296,1,1508,1159]],"meditate/right/1":[["armor",2,799,1626,132,108,158,218,1,401,819],["hem",3,563,56,152,32,140,324,1,1864,1217]],"idle/back/1":[["armor",2,1412,1433,134,161,150,85,1,1682,619],["hem",3,1337,0,128,46,153,244,1,710,1217]],"walk/back/1":[["armor",2,1146,1433,128,184,152,94,1,1552,619],["hem",3,669,0,72,50,184,276,1,42,1217]],"walk/back/2":[["armor",2,1350,1233,134,196,150,92,1,617,619],["hem",2,1109,1967,26,56,194,296,1,471,1159]],"walk/back/3":[["armor",2,1617,828,131,200,152,94,1,392,416],["hem",2,1683,1907,56,57,188,292,1,1020,1099]],"walk/back/4":[["armor",2,1483,0,123,206,158,92,1,421,0],["hem",2,426,1907,70,58,175,296,1,1755,1039]],"attack/back/1":[["armor",2,612,1433,146,189,150,110,1,1276,619],["hem",3,163,0,86,54,168,297,1,1573,1159]],"attack/back/2":[["armor",2,1750,828,243,200,84,95,1,525,416],["hem",2,1741,1907,260,57,50,292,1,1078,1099]],"attack/back/3":[["armor",2,888,1433,126,188,148,112,1,1424,619],["hem",3,251,0,81,54,172,297,1,1661,1159]],"meditate/back/1":[["armor",2,1075,1626,140,107,150,220,1,535,819],["hem",3,717,56,163,32,134,325,1,0,1271]],"idle/left/1":[["armor",2,1820,1433,90,158,170,85,1,1908,619],["hem",3,1694,0,106,44,164,241,1,1067,1217]],"walk/left/1":[["armor",2,445,418,136,204,154,92,1,1796,0],["hem",2,498,1907,163,58,134,294,1,1827,1039]],"walk/left/2":[["armor",2,583,418,130,204,147,92,1,0,210],["hem",2,663,1907,76,58,180,294,1,0,1099]],"walk/left/3":[["armor",2,715,418,134,204,159,92,1,132,210],["hem",2,741,1907,171,58,130,294,1,78,1099]],"walk/left/4":[["armor",2,851,418,139,204,146,94,1,268,210],["hem",2,914,1907,88,58,166,296,1,251,1099]],"attack/left/1":[["armor",2,0,1031,126,200,162,98,1,770,416],["hem",2,1137,1967,67,56,190,296,1,499,1159]],"attack/left/2":[["armor",2,1768,1031,149,198,164,100,1,1635,416],["hem",2,1206,1967,66,56,213,296,1,568,1159]],"attack/left/3":[["armor",2,1486,1233,100,196,190,102,1,753,619],["hem",2,1274,1967,65,56,200,296,1,636,1159]],"meditate/left/1":[["armor",2,531,1626,132,110,146,216,1,267,819],["hem",3,156,56,86,33,206,324,1,1457,1217]]},"spear":{"idle/front/1":[["armor",2,267,1626,128,156,152,97,1,137,819],["hem",3,1802,0,124,44,155,250,1,1175,1217]],"walk/front/1":[["armor",2,716,1031,131,199,152,94,1,1353,416],["hem",2,779,1967,54,56,195,291,1,141,1159]],"walk/front/2":[["armor",2,948,624,135,202,151,94,1,1053,210],["hem",2,1569,1846,46,58,197,294,1,978,1039]],"walk/front/3":[["armor",2,1726,1233,136,192,148,94,1,855,619],["hem",2,1898,1967,70,55,182,284,1,1260,1159]],"walk/front/4":[["armor",2,1085,624,144,202,140,94,1,1190,210],["hem",2,1617,1846,46,58,199,294,1,1026,1039]],"attack/front/1":[["armor",2,947,1233,163,197,136,100,1,452,619],["hem",2,1341,1967,90,56,181,296,1,703,1159]],"attack/front/2":[["armor",2,128,1031,128,200,154,98,1,898,416],["hem",2,1433,1967,93,56,173,295,1,795,1159]],"attack/front/3":[["armor",2,0,828,126,201,150,96,1,0,416],["hem",2,0,1967,88,57,169,294,1,1340,1099]],"meditate/front/1":[["armor",2,1375,1626,156,100,142,228,1,677,819],["hem",3,1048,56,163,29,135,326,1,331,1271]],"idle/right/1":[["armor",2,1730,1433,88,158,174,92,1,1818,619],["hem",3,1467,0,102,45,166,248,1,840,1217]],"walk/right/1":[["armor",2,1231,624,144,202,136,94,1,1336,210],["hem",2,1665,1846,171,58,128,294,1,1074,1039]],"walk/right/2":[["armor",2,148,418,148,204,140,92,1,1499,0],["hem",2,1838,1846,80,58,175,294,1,1247,1039]],"walk/right/3":[["armor",2,298,418,145,204,137,92,1,1649,0],["hem",2,0,1907,170,58,130,294,1,1329,1039]],"walk/right/4":[["armor",2,1349,0,132,206,138,92,1,287,0],["hem",2,172,1907,186,58,124,296,1,1501,1039]],"attack/right/1":[["armor",2,258,1031,155,200,130,96,1,1028,416],["hem",2,90,1967,69,57,194,294,1,1430,1099]],"attack/right/2":[["armor",2,1636,418,178,203,104,94,1,679,210],["hem",2,1004,1907,72,58,155,295,1,341,1099]],"attack/right/3":[["armor",2,1377,624,124,202,121,94,1,1482,210],["hem",2,1078,1907,62,58,156,294,1,415,1099]],"meditate/right/1":[["armor",2,799,1626,132,108,158,218,1,401,819],["hem",3,563,56,152,32,140,324,1,1864,1217]],"idle/back/1":[["armor",2,1412,1433,134,161,150,85,1,1682,619],["hem",3,1337,0,128,46,153,244,1,710,1217]],"walk/back/1":[["armor",2,1146,1433,128,184,152,94,1,1552,619],["hem",3,669,0,72,50,184,276,1,42,1217]],"walk/back/2":[["armor",2,1350,1233,134,196,150,92,1,617,619],["hem",2,1109,1967,26,56,194,296,1,471,1159]],"walk/back/3":[["armor",2,1617,828,131,200,152,94,1,392,416],["hem",2,1683,1907,56,57,188,292,1,1020,1099]],"walk/back/4":[["armor",2,1483,0,123,206,158,92,1,421,0],["hem",2,426,1907,70,58,175,296,1,1755,1039]],"attack/back/1":[["armor",2,1608,0,148,206,134,88,1,546,0],["hem",2,1903,1784,77,59,180,293,1,1148,977]],"attack/back/2":[["armor",2,723,210,122,205,156,90,1,1206,0],["hem",2,1142,1907,76,58,176,293,1,479,1099]],"attack/back/3":[["armor",2,992,418,120,204,153,90,1,409,210],["hem",2,161,1967,76,57,176,294,1,1501,1099]],"meditate/back/1":[["armor",2,1075,1626,140,107,150,220,1,535,819],["hem",3,717,56,163,32,134,325,1,0,1271]],"idle/left/1":[["armor",2,1820,1433,90,158,170,85,1,1908,619],["hem",3,1694,0,106,44,164,241,1,1067,1217]],"walk/left/1":[["armor",2,445,418,136,204,154,92,1,1796,0],["hem",2,498,1907,163,58,134,294,1,1827,1039]],"walk/left/2":[["armor",2,583,418,130,204,147,92,1,0,210],["hem",2,663,1907,76,58,180,294,1,0,1099]],"walk/left/3":[["armor",2,715,418,134,204,159,92,1,132,210],["hem",2,741,1907,171,58,130,294,1,78,1099]],"walk/left/4":[["armor",2,851,418,139,204,146,94,1,268,210],["hem",2,914,1907,88,58,166,296,1,251,1099]],"attack/left/1":[["armor",2,1758,0,222,206,141,88,1,696,0],["hem",2,1982,1784,64,59,168,293,1,1227,977]],"attack/left/2":[["armor",2,1816,418,192,203,141,94,1,859,210],["hem",2,1220,1907,59,58,204,296,1,557,1099]],"attack/left/3":[["armor",2,1503,624,127,202,183,94,1,1608,210],["hem",2,1281,1907,60,58,217,294,1,618,1099]],"meditate/left/1":[["armor",2,531,1626,132,110,146,216,1,267,819],["hem",3,156,56,86,33,206,324,1,1457,1217]]},"bow":{"idle/front/1":[["armor",2,267,1626,128,156,152,97,1,137,819],["hem",3,1802,0,124,44,155,250,1,1175,1217]],"walk/front/1":[["armor",2,716,1031,131,199,152,94,1,1353,416],["hem",2,779,1967,54,56,195,291,1,141,1159]],"walk/front/2":[["armor",2,948,624,135,202,151,94,1,1053,210],["hem",2,1569,1846,46,58,197,294,1,978,1039]],"walk/front/3":[["armor",2,1726,1233,136,192,148,94,1,855,619],["hem",2,1898,1967,70,55,182,284,1,1260,1159]],"walk/front/4":[["armor",2,1085,624,144,202,140,94,1,1190,210],["hem",2,1617,1846,46,58,199,294,1,1026,1039]],"attack/front/1":[["armor",2,1632,624,130,202,161,96,1,1737,210],["hem",2,1528,1967,76,56,181,298,1,890,1159]],"attack/front/2":[["armor",2,283,1433,179,190,124,112,1,1095,619],["hem",3,334,0,160,54,124,300,1,1744,1159]],"attack/front/3":[["armor",2,415,1031,166,200,128,96,1,1185,416],["hem",2,1970,1967,76,55,186,300,1,1332,1159]],"meditate/front/1":[["armor",2,1375,1626,156,100,142,228,1,677,819],["hem",3,1048,56,163,29,135,326,1,331,1271]],"idle/right/1":[["armor",2,1730,1433,88,158,174,92,1,1818,619],["hem",3,1467,0,102,45,166,248,1,840,1217]],"walk/right/1":[["armor",2,1231,624,144,202,136,94,1,1336,210],["hem",2,1665,1846,171,58,128,294,1,1074,1039]],"walk/right/2":[["armor",2,148,418,148,204,140,92,1,1499,0],["hem",2,1838,1846,80,58,175,294,1,1247,1039]],"walk/right/3":[["armor",2,298,418,145,204,137,92,1,1649,0],["hem",2,0,1907,170,58,130,294,1,1329,1039]],"walk/right/4":[["armor",2,1349,0,132,206,138,92,1,287,0],["hem",2,172,1907,186,58,124,296,1,1501,1039]],"attack/right/1":[["armor",2,1114,418,146,204,144,94,1,531,210],["hem",2,1343,1907,50,58,180,296,1,680,1099]],"attack/right/2":[["armor",2,0,1233,172,198,130,98,1,1786,416],["hem",2,1606,1967,58,56,180,297,1,968,1159]],"attack/right/3":[["armor",2,287,0,147,208,143,87,1,0,0],["hem",2,1368,1784,52,60,178,294,1,613,977]],"meditate/right/1":[["armor",2,799,1626,132,108,158,218,1,401,819],["hem",3,563,56,152,32,140,324,1,1864,1217]],"idle/back/1":[["armor",2,1412,1433,134,161,150,85,1,1682,619],["hem",3,1337,0,128,46,153,244,1,710,1217]],"walk/back/1":[["armor",2,1146,1433,128,184,152,94,1,1552,619],["hem",3,669,0,72,50,184,276,1,42,1217]],"walk/back/2":[["armor",2,1350,1233,134,196,150,92,1,617,619],["hem",2,1109,1967,26,56,194,296,1,471,1159]],"walk/back/3":[["armor",2,1617,828,131,200,152,94,1,392,416],["hem",2,1683,1907,56,57,188,292,1,1020,1099]],"walk/back/4":[["armor",2,1483,0,123,206,158,92,1,421,0],["hem",2,426,1907,70,58,175,296,1,1755,1039]],"attack/back/1":[["armor",2,0,210,140,206,144,90,1,920,0],["hem",2,0,1846,79,59,178,294,1,1293,977]],"attack/back/2":[["armor",2,847,210,167,205,139,92,1,1330,0],["hem",2,1395,1907,73,58,185,295,1,732,1099]],"attack/back/3":[["armor",2,1764,624,130,202,158,92,1,1869,210],["hem",3,496,0,70,54,189,298,1,1906,1159]],"meditate/back/1":[["armor",2,1075,1626,140,107,150,220,1,535,819],["hem",3,717,56,163,32,134,325,1,0,1271]],"idle/left/1":[["armor",2,1820,1433,90,158,170,85,1,1908,619],["hem",3,1694,0,106,44,164,241,1,1067,1217]],"walk/left/1":[["armor",2,445,418,136,204,154,92,1,1796,0],["hem",2,498,1907,163,58,134,294,1,1827,1039]],"walk/left/2":[["armor",2,583,418,130,204,147,92,1,0,210],["hem",2,663,1907,76,58,180,294,1,0,1099]],"walk/left/3":[["armor",2,715,418,134,204,159,92,1,132,210],["hem",2,741,1907,171,58,130,294,1,78,1099]],"walk/left/4":[["armor",2,851,418,139,204,146,94,1,268,210],["hem",2,914,1907,88,58,166,296,1,251,1099]],"attack/left/1":[["armor",2,174,1233,146,198,155,96,1,0,619],["hem",3,568,0,57,54,204,299,1,1978,1159]],"attack/left/2":[["armor",2,322,1233,146,198,158,96,1,148,619],["hem",3,627,0,40,52,222,299,1,0,1217]],"attack/left/3":[["armor",2,436,0,136,208,153,88,1,149,0],["hem",2,1470,1907,56,58,200,296,1,807,1099]],"meditate/left/1":[["armor",2,531,1626,132,110,146,216,1,267,819],["hem",3,156,56,86,33,206,324,1,1457,1217]]}}};
var MXTEST_PD_OUTFITS = { blue: "藍袍", huaqing: "華清套",
  cloth: "布衣", sand: "沙行衣" };
function mxTestPdParam(key) { return mxTestParam("paperdoll", key); }
function mxTestPdAtlasFiles() {
  return MXTEST_PD_MANIFEST.atlases.concat(MXTEST_PD_MANIFEST.masks);
}
function mxLoadPdAtlas(i, defer) {
  var files = mxTestPdAtlasFiles();
  var f = files[i];
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("paperdoll:" + i, "assets/" + f,
    mxTest.pdImgState, String(i), false,
    function (out) {
      mxTest.pdImg[i] = out;
      if (mxTestPdAtlasReady()) mxTestPdPrewarm();
      if (mxTest.active) { mxTestPdSyncStatus(); mxTestRenderPanel(); }
    },
    function () {
      if (mxTest.active)
        showToast("分層換裝圖集載入失敗，暫用藍袍舊圖。", 3000);
    }, defer);
}
function mxTestPdLoad() {
  mxTestPdAtlasFiles().forEach(function (f, i) { mxLoadPdAtlas(i); });
}
mxTestPreloadSource(function () {
  var names = ["分層圖集一（470 圖層）", "分層圖集二",
    "布衣沙行衣圖集一（244 圖層）", "布衣沙行衣圖集二",
    "防具染色遮罩圖集", "布衣沙行衣遮罩圖集"];
  return mxTestPdAtlasFiles().map(function (f, i) {
    return mxTestSheetItem("paperdoll:" + i, "分層換裝", 9,
      names[i] || f, mxTest.pdImgState, String(i),
      function () { return mxLoadPdAtlas(i, true); });
  });
});
function mxTestPdAtlasReady() {
  return mxTestPdAtlasFiles().every(function (f, i) {
    return mxTest.pdImgState[String(i)] === "loaded" &&
      mxTest.pdImg[i];
  });
}
function mxTestPdWeapon() {
  var wt = char ? currentWeaponType(char) : null;
  return MXTEST_PD_WEAPONS[wt] ? wt : null;
}
function mxTestPdOutfit() {
  var o = mxTestPdParam("outfit");
  if (mxTestPdParam("inspect") && o === "blue") o = "huaqing";
  return MXTEST_PD_OUTFITS[o] ? o : "blue";
}
function mxTestPdOn() {
  return !!(mxTest.active && char && !dead &&
    (mxTestPdParam("outfit") !== "blue" ||
     mxTestPdParam("inspect")));
}
function mxTestPdFrameSpec(facing, moving, phase) {
  var wt = mxTestPdWeapon();
  if (!wt || !mxTestPdOn()) return null;
  var action, dir, frame;
  if (mxTestPdParam("inspect")) {
    action = mxTestPdParam("inspectAction") || "idle";
    dir = mxTestPdParam("inspectDir") || "front";
    frame = Math.max(1, Math.min(
      MXTEST_PD_ACTIONS[action][1],
      Math.round(mxTestPdParam("inspectFrame") || 1)));
  } else if (typeof sitting !== "undefined" && sitting) {
    action = "meditate"; frame = 1;
    dir = mxTestMeditateDir(facing);
  } else if (mxTest.raiseAnim &&
      mxTestRaiseFrameAt(Date.now()) > 0 &&
      mxTest.raiseAnim.wt === wt) {
    action = "attack";
    dir = mxTest.raiseAnim.dir;
    frame = mxTestRaiseFrameAt(Date.now());
  } else if (typeof atkAnim !== "undefined" && atkAnim > 0) {
    action = "attack"; frame = atkAnim > 0.16 ? 1 :
      (atkAnim > 0.06 ? 2 : 3);
    dir = mxTestMeditateDir(facing);
  } else if (moving) {
    action = "walk";
    dir = mxTestMeditateDir(facing);
    frame = 1 + Math.floor(phase / (Math.PI / 2)) % 4;
  } else {
    action = "idle"; frame = 1;
    dir = mxTestMeditateDir(facing);
  }
  var key = action + "/" + dir + "/" + frame;
  if (!MXTEST_PD_MANIFEST.frames[wt][key]) return null;
  return { wt: wt, action: action, dir: dir, frame: frame,
    key: key, dye: mxTestPdParam("dye") || "none",
    outfit: mxTestPdOutfit() };
}
function mxTestPdDyedArmor(layer, dyeRgb) {
  // layer: [id,atlas,sx,sy,w,h,dx,dy,maskAtlas,msx,msy]（半縮座標）
  var w = Math.max(1, Math.round(layer[4] / 2));
  var h = Math.max(1, Math.round(layer[5] / 2));
  var cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  var c = cv.getContext("2d");
  c.drawImage(mxTest.pdImg[layer[1]], layer[2], layer[3],
    layer[4], layer[5], 0, 0, w, h);
  if (!dyeRgb || layer[8] < 0) return cv;
  var maskCv = document.createElement("canvas");
  maskCv.width = w; maskCv.height = h;
  var mc = maskCv.getContext("2d");
  mc.drawImage(mxTest.pdImg[MXTEST_PD_MANIFEST.atlases.length +
    layer[8]], layer[9], layer[10], layer[4], layer[5],
    0, 0, w, h);
  try {
    var id = c.getImageData(0, 0, w, h), d = id.data;
    var md = mc.getImageData(0, 0, w, h).data;
    for (var i = 0; i < d.length; i += 4) {
      var m = md[i + 3] / 255;
      if (m <= 0 || d[i + 3] === 0) continue; // 只染遮罩內防具像素
      var lum = (d[i] + d[i + 1] + d[i + 2]) / 765;
      var k = 0.30 + 0.95 * lum;
      d[i] += (Math.min(255, dyeRgb[0] * k) - d[i]) * m;
      d[i + 1] += (Math.min(255, dyeRgb[1] * k) - d[i + 1]) * m;
      d[i + 2] += (Math.min(255, dyeRgb[2] * k) - d[i + 2]) * m;
    }
    c.putImageData(id, 0, 0);
  } catch (e) {}
  return cv;
}
function mxTestPdCompose(spec) {
  var cacheKey = (spec.outfit || "huaqing") + "|" + spec.wt +
    "|" + spec.key + "|" + spec.dye;
  var hit = mxTest.pdCache[cacheKey];
  if (hit) {
    var oi = mxTest.pdCacheOrder.indexOf(cacheKey);
    if (oi >= 0) mxTest.pdCacheOrder.splice(oi, 1);
    mxTest.pdCacheOrder.push(cacheKey);
    return hit;
  }
  if (!mxTestPdAtlasReady()) return null;
  var cv = document.createElement("canvas");
  cv.width = 217; cv.height = 184; // 原畫布 866×736 四分一
  var c = cv.getContext("2d");
  var dyeRgb = (MXTEST_PD_DYES[spec.dye] || [])[1];
  var layers = MXTEST_PD_MANIFEST.frames[spec.wt][spec.key];
  if (spec.outfit && spec.outfit !== "huaqing" &&
      MXTEST_PD_ARMOR[spec.outfit]) {
    // 布衣/沙行衣：reference 層照試點，armor 層換新套 armor＋hem
    var swap = MXTEST_PD_ARMOR[spec.outfit][spec.wt][spec.key];
    var merged = [];
    layers.forEach(function (L) {
      if (L[0] === "armor") { merged.push(swap[0]); merged.push(swap[1]); }
      else merged.push(L);
    });
    layers = merged;
  }
  for (var i = 0; i < layers.length; i++) {
    var L = layers[i];
    var dx = L[6] / 2, dy = L[7] / 2;
    var dw = L[4] / 2, dh = L[5] / 2;
    if ((L[0] === "armor" || L[0] === "hem") && dyeRgb) {
      c.drawImage(mxTestPdDyedArmor(L, dyeRgb), dx, dy, dw, dh);
    } else {
      c.drawImage(mxTest.pdImg[L[1]], L[2], L[3], L[4], L[5],
        dx, dy, dw, dh);
    }
  }
  mxTest.pdCache[cacheKey] = cv;
  mxTest.pdCacheOrder.push(cacheKey);
  while (mxTest.pdCacheOrder.length > 120) {
    var old = mxTest.pdCacheOrder.shift();
    var ocv = mxTest.pdCache[old];
    delete mxTest.pdCache[old];
    if (ocv) { ocv.width = 0; ocv.height = 0; }
  }
  return cv;
}
function mxTestPdPrewarm(wt, dye, outfit) {
  if (!mxTestPdAtlasReady()) { mxTestPdLoad(); return 0; }
  wt = wt || mxTestPdWeapon();
  if (!wt) return 0;
  dye = dye || mxTestPdParam("dye") || "none";
  outfit = outfit || mxTestPdOutfit();
  if (outfit === "blue") outfit = "huaqing";
  var gen = ++mxTest.pdWarmGen;
  var queue = [];
  Object.keys(MXTEST_PD_ACTIONS).forEach(function (action) {
    MXTEST_PD_DIRS.forEach(function (dir) {
      for (var f = 1; f <= MXTEST_PD_ACTIONS[action][1]; f++) {
        var key = action + "/" + dir + "/" + f;
        if (!mxTest.pdCache[outfit + "|" + wt + "|" + key + "|" + dye])
          queue.push({ wt: wt, action: action, dir: dir,
            frame: f, key: key, dye: dye, outfit: outfit });
      }
    });
  });
  mxTest.pdWarmTotal = queue.length;
  (function step() {
    if (gen !== mxTest.pdWarmGen || !mxTest.active) return;
    for (var n = 0; n < 6 && queue.length; n++)
      mxTestPdCompose(queue.shift());
    if (queue.length) setTimeout(step, 0);
    else mxTestPdSyncStatus();
  })();
  return queue.length;
}
function mxTestPdStatusText() {
  var wt = char ? currentWeaponType(char) : null;
  var o = mxTestPdParam("outfit");
  var oname = MXTEST_PD_OUTFITS[o] || "藍袍";
  var outfit = mxTestPdParam("inspect")
    ? "逐格檢視（" + (o === "blue" ? "華清套" : oname) + "）"
    : (o !== "blue" && !MXTEST_PD_WEAPONS[wt]
      ? oname + "（此武器未入分層）" : oname);
  var wname = MXTEST_RAISE_WEAPONS[wt] || wt || "—";
  var dye = (MXTEST_PD_DYES[mxTestPdParam("dye")] || ["原色"])[0];
  return outfit + " · " + wname + " · " + dye +
    (mxTest.pdAutoTimer ? " · 輪換中" : "");
}
function mxTestPdSyncStatus() {
  var el = document.getElementById("mxTestPdStatus");
  if (el) {
    var t = mxTest.active ? mxTestPdStatusText() : "";
    if (el.textContent !== t) el.textContent = t;
  }
}
function mxTestPdClosePanel() {
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTestPdSyncStatus();
}
function mxTestPdMaybeClose() {
  if (mxTestPdParam("closeOnSwitch")) mxTestPdClosePanel();
  else { mxTestPdSyncStatus(); mxTestRenderPanel(); }
}
function mxTestPdStopAuto() {
  if (mxTest.pdAutoTimer) {
    clearInterval(mxTest.pdAutoTimer);
    mxTest.pdAutoTimer = null;
  }
}
function mxTestPdSetAuto(on) {
  mxTestPdStopAuto();
  if (!on) { mxTestPdSyncStatus(); return; }
  mxTestPdLoad(); mxTestPdPrewarm();
  mxTest.pdAutoTimer = setInterval(function () {
    if (!mxTest.active) { mxTestPdStopAuto(); return; }
    var order = ["blue", "huaqing", "cloth", "sand"];
    var cur = order.indexOf(MXTEST_PARAMS.paperdoll.outfit);
    MXTEST_PARAMS.paperdoll.outfit =
      order[(cur + 1) % order.length];
    if (MXTEST_PARAMS.paperdoll.outfit !== "blue")
      mxTestPdPrewarm(null, null,
        MXTEST_PARAMS.paperdoll.outfit);
    mxTestPdSyncStatus();
  }, 2000);
  mxTestPdClosePanel();
}
function mxTestPdDraw(x, y, facing, phase, moving, running) {
  var spec = mxTestPdFrameSpec(facing, moving, phase);
  if (!spec) { mxTest.pdLast = null; return false; }
  var cv = mxTestPdCompose(spec);
  if (!cv) { mxTest.pdLast = null; return false; } // 未載完舊圖頂
  var h = 96, w = h * 866 / 736;
  var bob = (!moving && spec.action === "idle" &&
    !mxTestPdParam("inspect"))
    ? Math.sin(phase * 0.4) * 1.2 : 0;
  mxTest.pdLast = { wt: spec.wt, action: spec.action,
    dir: spec.dir, frame: spec.frame, dye: spec.dye,
    outfit: spec.outfit,
    inspect: !!mxTestPdParam("inspect"), x: x, y: y,
    footY: y - bob - h + 4 + h * 711 / 736,
    cacheSize: mxTest.pdCacheOrder.length };
  ctx.save();
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "rgba(50,40,20,0.28)";
  ctx.beginPath();
  ctx.ellipse(x, y + 3, spec.action === "meditate" ? 24 : 19,
    spec.action === "meditate" ? 7 : 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(x, y - bob);
  if (running && moving && spec.action === "walk") ctx.rotate(0.08);
  var _wg = char ? equippedGear(char, "weapon") : null;
  var _wdef = _wg ? GEAR_DEFS[_wg.def] : null;
  var _tier = _wdef ? gearTierOf(_wdef.lv) : 0;
  var _plus = _wg ? (_wg.plus || 0) : 0;
  if (_tier > 0 || _plus >= 7) {
    var _vis = GEAR_TIER_VISUAL[Math.max(1, _tier)];
    var _pulse = _plus >= 10
      ? 0.72 + 0.28 * Math.sin(performance.now() / 260) : 1;
    ctx.save();
    ctx.shadowColor = _vis.color;
    ctx.shadowBlur = ((_tier === 1 ? 7 : _tier === 2 ? 11 : 15) +
      (_plus >= 7 ? 6 : 0) + (_plus >= 10 ? 4 : 0)) * _pulse;
    ctx.globalAlpha = (_tier === 1 ? 0.5 : _tier === 2 ? 0.72 : 0.88) *
      _pulse;
    ctx.drawImage(cv, -w / 2 - 2, -h + 2, w + 4, h + 4);
    ctx.restore();
  }
  ctx.drawImage(cv, -w / 2, -h + 4, w, h);
  ctx.restore();
  mxTestPdSyncStatus();
  return true;
}
function mxTestPdAttackDrawing() {
  return !!(mxTest.pdLast && mxTest.active &&
    mxTest.pdLast.action === "attack" &&
    mxTest.pdLast.x === player.x && mxTest.pdLast.y === player.y);
}
mxTestRegister({
  id: "paperdoll", cat: "paperdoll", catLabel: "分層換裝",
  title: "分層換裝：華清套／布衣／沙行衣（刀槍弓）",
  desc: "華清絲甲＋玉簪＋踏雲靴分層試點：刀槍弓四方向企／走／攻／坐共 108 格，按圖層次序疊合（肢體互遮、腳腕位跟掛點），跑動中切套裝／武器／染色唔中斷動作唔重置幀序。染色只套防具層，皮膚頭髮唔變色。劍拳暗器未入試點，切過去自動藍袍舊圖。只入測試空間，正式玩法照舊，試完先批量。",
  controls: [
    { key: "outfit", type: "select", label: "套裝（一撳切換）",
      def: "blue",
      options: [["blue", "藍袍"], ["huaqing", "華清套"],
        ["cloth", "布衣"], ["sand", "沙行衣"]],
      desc: "撳完預設即收面板返場景睇跑動；行走／出招／打坐中切換唔停動作。",
      onChange: function (v) {
        if (v !== "blue") {
          mxTestPdLoad(); mxTestPdPrewarm(null, null, v);
        }
        mxTestPdMaybeClose();
      } },
    { key: "weapon", type: "select", label: "武器（一撳切換）",
      def: "spear",
      options: [["blade", "刀"], ["spear", "槍"], ["bow", "弓"]],
      desc: "真切測試武器（技能跟住換），預熱嗰把武器四方向九格，撳完收面板。",
      onChange: function (v) {
        mxTestEquipWeaponType(v, true);
        mxTestPdLoad(); mxTestPdPrewarm(v);
        mxTestPdMaybeClose();
      } },
    { key: "dye", type: "select", label: "防具染色（一撳切換）",
      def: "none",
      options: [["none", "原色"], ["red", "朱紅"], ["blue", "靛藍"],
        ["green", "松綠"], ["purple", "紫棠"], ["gold", "金黃"]],
      desc: "遮罩只套防具層（華清絲甲／布衣／沙行衣連下襬），皮膚、頭髮、玉簪、靴唔變色；撳完收面板。",
      onChange: function () {
        mxTestPdLoad(); mxTestPdPrewarm();
        mxTestPdMaybeClose();
      } },
    { key: "closeOnSwitch", type: "toggle", def: true,
      label: "切換兼收面板",
      desc: "開：切套裝／武器／染色即收面板唔遮人物。關：留喺面板逐項對照。" },
    { key: "autoRotate", type: "toggle", def: false,
      label: "自動輪換四套（2 秒）",
      desc: "開即收面板，每 2 秒藍袍→華清套→布衣→沙行衣循環切換，行走中睇閃唔閃跳唔跳；再開面板熄返或離場自動停。",
      onChange: function (v) { mxTestPdSetAuto(v); } },
    { key: "inspect", type: "toggle", def: false,
      label: "逐格檢視（定格）",
      desc: "開：人物定格顯示當前套裝（藍袍時用華清套）下面揀嘅動作／方向／格數，快速驗每套 108 格，唔使逐格行出嚟；套裝同武器用上面掣切。",
      onChange: function (v) {
        if (v) { mxTestPdLoad(); mxTestPdPrewarm(); }
        mxTestPdSyncStatus();
      } },
    { key: "inspectAction", type: "select", label: "檢視動作",
      def: "idle",
      options: [["idle", "企姿"], ["walk", "行走"],
        ["attack", "出招"], ["meditate", "打坐"]] },
    { key: "inspectDir", type: "select", label: "檢視方向",
      def: "front",
      options: [["front", "正面"], ["right", "右向"],
        ["back", "背面"], ["left", "左向"]] },
    { key: "inspectFrame", type: "slider", label: "檢視格數",
      def: 1, min: 1, max: 4, step: 1, unit: "格",
      desc: "行走 1–4 格、出招 1–3 格、企姿打坐 1 格，超出自動鉗返。" },
    { key: "try_close", type: "action", label: "收面板睇跑動",
      desc: "收起面板返場景，搖桿行走、出招、打坐逐樣試換裝。",
      onChange: function () { mxTestPdClosePanel(); } }
  ]
});
// 被鎖定偵測：aggro 名單差集，新怪首次鎖定先觸發閃現
function mxTestInteractAggroTick() {
  if (dead || !char) return false;
  var cur = (typeof monsters !== "undefined" ? monsters : [])
    .filter(function (m) { return m && !m.dead && m.aggro; });
  var fresh = cur.filter(function (m) {
    return mxTest.interactAggro.indexOf(m) < 0;
  });
  mxTest.interactAggro = cur;
  if (fresh.length) {
    mxTest.interactLockStart = Date.now();
    mxMatEnsureLoad("interactfx:locked",
      mxTest.interactImgState.locked,
      function () { mxLoadInteractFxImage("locked"); });
    return true;
  }
  return false;
}
function mxTestDrawLockedLayer(time) {
  if (dead || !char) return 0;
  if (!mxTest.active && !mxMatEnabled()) {
    mxTest.interactAggro = (typeof monsters !== "undefined"
      ? monsters : []).filter(function (m) {
        return m && !m.dead && m.aggro;
      });
    return 0; // 程式模式唔出被鎖定記號（舊版本來冇）
  }
  mxTestInteractAggroTick();
  var start = mxTest.interactLockStart;
  if (!start) return 0;
  var p = (Date.now() - start) / 600;
  if (p >= 1) { mxTest.interactLockStart = 0; return 0; }
  var cx = player.x, cy = player.y - 52;
  if (!mxTestInteractOn("locked")) {
    // 程式版對照：紅準星環收縮＋十字，同一 0.6 秒
    var r = 52 - 26 * p;
    ctx.save();
    ctx.globalAlpha = Math.sin(Math.min(1, p) * Math.PI);
    ctx.strokeStyle = "#e5484d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (s) {
      ctx.moveTo(cx + s[0] * (r + 4), cy + s[1] * (r + 4));
      ctx.lineTo(cx + s[0] * (r + 16), cy + s[1] * (r + 16));
    });
    ctx.stroke();
    ctx.restore();
    return 1;
  }
  // 素材首尾三格近黑：進度映射第 2–13 格，最盛第 8 格約中段
  var frame = 2 + Math.min(11, Math.floor(p * 12));
  return mxTestDrawInteractSheet("locked", cx, cy, frame,
    0.96) ? 1 : 0;
}
// 任務可交記號：主體約格頂 0.09–0.32，中心對 NPC 頭頂上
// 名牌之上（mark 中心 npc.y-112，跟程式記號同位唔遮名牌）
function mxTestDrawQuestMark(x, y, time, dy) {
  if (!mxTestInteractOn("quest")) return false;
  if (!mxTestInteractReady("quest")) {
    mxMatEnsureLoad("interactfx:quest",
      mxTest.interactImgState.quest,
      function () { mxLoadInteractFxImage("quest"); });
    return false; // 未載入完程式記號後備
  }
  var mul = mxMatParam("interact", "size") || 1;
  var d = 118 * mul;
  var bounce = Math.sin((time || 0) * 3.8) * 3;
  var cy = y - (dy || 112) + bounce + d * 0.295;
  var frame = mxTestAuraFrameAt(time || 0,
    mxMatParam("interact", "duration") || 1.6);
  return mxTestDrawInteractSheet("quest", x, cy, frame, 0.96);
}
function mxTestDrawQuestProgramMark(x, y, time) {
  var bounce = Math.sin((time || 0) * 3.8) * 3;
  ctx.save();
  ctx.fillStyle = "#f2d16b";
  ctx.strokeStyle = "#8a5a10";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - 112 + bounce, 11.5, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#8c2b21";
  ctx.font = mxTestFont(16);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("!", x, y - 111 + bounce);
  ctx.restore();
  return 1;
}
// 假 NPC 試放：企定玩家東邊，名牌＋記號（素材/程式跟開關）
function mxTestDrawQuestNpc(time) {
  var npc = mxTest.interactQuestNpc;
  if (!mxTest.active || !npc) return 0;
  if (typeof drawPersonNew === "function") {
    drawPersonNew(npc.x, npc.y, "left", 0, false,
      typeof npcLookFor === "function"
        ? npcLookFor("里正", { robe: "#6e4a2f" }) : null,
      { robe: "#6e4a2f", sash: "#f2d16b", skin: "#f2c79b",
        hair: "#2b2118" });
  }
  if (typeof drawNameTag === "function")
    drawNameTag(ctx, npc.x, npc.y - 82, "里正（試放）",
      "#f2d16b", true);
  if (mxTestDrawQuestMark(npc.x, npc.y, time)) return 1;
  return mxTestDrawQuestProgramMark(npc.x, npc.y, time);
}
function mxTestInteractClosePanel() {
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
}
function mxTestTryMeditate() {
  if (!mxTest.active || !char || dead) return;
  mxLoadInteractFxImage("meditate");
  mxTestLoadMeditatePoseImages();
  if (typeof sitting !== "undefined" && sitting) {
    sitting = false;
    if (typeof renderSkills === "function") renderSkills();
    showToast("收功（打坐試放完）。", 2200);
    return;
  }
  sitting = true;
  autoAtk = false;
  if (typeof renderSkills === "function") renderSkills();
  mxTestInteractClosePanel();
  showToast(mxTestMeditatePoseOn()
    ? "打坐試放：盤腿圖加氣流環，推搖桿／攻擊／被打中斷。"
    : mxTestInteractOn("meditate")
      ? "打坐舊版對照：企姿壓縮加氣流環腳底錨。"
      : "打坐程式版對照：企姿壓縮加綠橢圓上升粒子。", 3000);
}
function mxTestTryLocked() {
  if (!mxTest.active || !char || dead) return;
  mxLoadInteractFxImage("locked");
  if (mxTest.interactLockHeld) {
    mxTest.interactLockHeld = false;
    mxTest.interactLockStart = 0;
    showToast("已解除鎖定；再撳試放先會再閃現。", 2600);
    return;
  }
  mxTest.interactLockHeld = true;
  mxTest.interactLockStart = Date.now();
  mxTestInteractClosePanel();
  showToast("被鎖定閃現 0.6 秒；持續鎖定唔重播，開面板再撳解除。", 3000);
}
function mxTestTryQuestNpc() {
  if (!mxTest.active || !char || dead) return;
  mxLoadInteractFxImage("quest");
  if (mxTest.interactQuestNpc) {
    mxTest.interactQuestNpc = null;
    showToast("假 NPC 已收起。", 2000);
    return;
  }
  mxTest.interactQuestNpc = {
    x: Math.min(2260, player.x + 190), y: player.y };
  mxTestInteractClosePanel();
  showToast(mxTestInteractOn("quest")
    ? "任務可交試放：金感嘆號錨 NPC 頭頂，唔遮名牌。"
    : "任務記號程式版對照：金圓加感嘆號。", 3000);
}
function mxTestDrawInteractLayer(front, time) {
  if (dead || !char) return 0;
  var drawn = mxTestDrawMeditateLayer(front, time);
  if (front) {
    drawn += mxTestDrawLockedLayer(time);
    drawn += mxTestDrawQuestNpc(time);
  }
  return drawn;
}

// ---- 流程序列引擎（傳送/死亡/復活/升級模擬）----
// phases: [{fx,dur,visFrom,visTo,grey,label,atStart}]
function mxSeqMake(kind, phases, onDone) {
  var seq = { kind: kind, phases: phases,
    start: Date.now(), onDone: onDone || null,
    doneHandled: false, startedPhases: {} };
  phases.forEach(function (ph) {
    if (ph.fx) mxLoadOnceFxImage(ph.fx);
  });
  return seq;
}
function mxTestAuditStartSeq(kind, phases, onDone) {
  mxTest.auditSeq = mxSeqMake(kind, phases, onDone);
  return mxTest.auditSeq;
}
// fx3-175 Phase B：正式流程同測試模擬共用序列引擎，狀態槽
// 分開（mxMatFlow.seq vs mxTest.auditSeq），互唔污染。
function mxMatStartSeq(kind, phases, onDone) {
  mxMatFlow.seq = mxSeqMake(kind, phases, onDone);
  mxMatFlow.lastKind = kind;
  return mxMatFlow.seq;
}
function mxTestAuditSeqState(now) {
  return mxSeqStateOf(mxTest.auditSeq, now, function () {
    mxTest.auditSeq = null;
  });
}
function mxMatSeqState(now) {
  return mxSeqStateOf(mxMatFlow.seq, now, function () {
    mxMatFlow.seq = null;
  });
}
function mxSeqStateOf(seq, now, clearFn) {
  if (!seq) return null;
  now = now || Date.now();
  var t = (now - seq.start) / 1000, acc = 0;
  for (var i = 0; i < seq.phases.length; i++) {
    var ph = seq.phases[i];
    if (t < acc + ph.dur) {
      if (!seq.startedPhases[i]) {
        seq.startedPhases[i] = true;
        if (ph.atStart) ph.atStart();
      }
      var p = ph.dur > 0 ? (t - acc) / ph.dur : 1;
      var pose = ph.pose || null;
      if (ph.poseSeq) {
        pose = p < ph.poseSeq.midAt ? ph.poseSeq.start
          : (p < ph.poseSeq.endAt ? ph.poseSeq.mid
            : ph.poseSeq.end);
      }
      return { kind: seq.kind, phase: i, fx: ph.fx || null,
        pose: pose,
        progress: p, label: ph.label || "",
        vis: (ph.visFrom == null ? 1 : ph.visFrom) +
          ((ph.visTo == null ? 1 : ph.visTo) -
           (ph.visFrom == null ? 1 : ph.visFrom)) * p,
        grey: !!ph.grey, done: false };
    }
    acc += ph.dur;
  }
  if (!seq.doneHandled) {
    seq.doneHandled = true;
    var cb = seq.onDone;
    clearFn();
    if (cb) cb();
  }
  return { kind: seq.kind, done: true, vis: 1, grey: false,
    fx: null, pose: null, progress: 1, label: "" };
}
function mxTestAuditPlayerVis() {
  // fx3-173 倒下等待揀復活：倒地圖載入好就實色顯示倒地圖；
  // 開關關／未載入好照 fx3-172 灰化淡出企姿佔位。正式真
  // 倒下（mxMatFlow.down）同一規則。
  var downWait = mxTest.active
    ? (mxTest.auditDown && !mxTest.auditSeq)
    : (mxMatFlow.down && !mxMatFlow.seq);
  if (downWait) {
    if (mxTestDownPoseReady("down"))
      return { alpha: 1, grey: false };
    return { alpha: 0.35, grey: true };
  }
  var seq = mxTest.active ? mxTest.auditSeq : mxMatFlow.seq;
  if (!seq) return { alpha: 1, grey: false };
  var st = mxTest.active ? mxTestAuditSeqState()
    : mxMatSeqState();
  if (!st || st.done) return { alpha: 1, grey: false };
  return { alpha: Math.max(0, Math.min(1, st.vis)),
    grey: st.grey };
}
// fx3-172 升級光柱更高更長：素材垂直拉高（光柱類非等比可
// 接受，人物唔拉）＋程式上升金粒／地面擴散環／頂部光暈輔助，
// 唔淨係放大到糊。高度倍率／時長面板滑桿，預設 1.75×／1.9 秒
// （舊版 216 方形約 0.9 秒）；關 a4 開關返舊尺寸舊時長對照。
function mxTestDrawLevelupTall(progress, front, heightMul) {
  var img = mxTestAlphaCanvasFor("oncefx:levelup");
  if (!img || !(img.naturalWidth || img.width)) {
    mxMatEnsureLoad("oncefx:levelup", mxTest.onceImgState.levelup,
      function () { mxLoadOnceFxImage("levelup"); });
    return false;
  }
  var mul = mxMatParam("audit", "onceSize") || 1;
  var w = 216 * 1.18 * mul;
  var h = 216 * (heightMul || 1.75) * mul;
  var frame = Math.max(0, Math.min(15, Math.floor(progress * 16)));
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  var bottom = player.y + 16;
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  if (front) {
    ctx.beginPath();
    ctx.rect(player.x - w / 2, player.y - 6, w, h / 2);
    ctx.clip();
    ctx.globalAlpha = 0.4;
  } else {
    ctx.globalAlpha = 0.98;
  }
  ctx.drawImage(img, sx, sy, 256, 256,
    player.x - w / 2, bottom - h, w, h);
  ctx.restore();
  if (front) return true;
  // 程式輔助（後層，唔遮名牌）：地面擴散雙環＋上升金粒＋頂光暈
  var fade = Math.sin(Math.min(1, progress) * Math.PI);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  [0, 0.45].forEach(function (off) {
    var rp = ((progress * 1.6 + off) % 1);
    ctx.globalAlpha = 0.55 * (1 - rp) * fade + 0.08;
    ctx.strokeStyle = "#f2c14e";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 6, 34 + rp * 120,
      (34 + rp * 120) * 0.36, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  for (var i = 0; i < 42; i++) {
    var seed = (i * 2654435761 % 1000) / 1000;
    var seed2 = (i * 40503 % 1000) / 1000;
    var rise = (progress * (0.75 + seed2 * 0.6) + seed) % 1;
    var px = player.x + (seed - 0.5) * 150 +
      Math.sin((progress * 6 + i) * 1.7) * 9;
    var py = player.y + 10 - rise * (h * 0.92);
    ctx.globalAlpha = 0.85 * fade * (1 - rise * 0.55);
    ctx.fillStyle = i % 3 ? "#ffd76b" : "#fff3c4";
    ctx.beginPath();
    ctx.arc(px, py, 2 + seed2 * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  var glow = ctx.createRadialGradient(player.x, bottom - h * 0.96,
    4, player.x, bottom - h * 0.96, 86);
  glow.addColorStop(0, "rgba(255,226,140," + (0.75 * fade) + ")");
  glow.addColorStop(1, "rgba(255,226,140,0)");
  ctx.globalAlpha = 1;
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(player.x, bottom - h * 0.96, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  return true;
}
function mxTestAuditOpLocked() {
  if (mxTest.active)
    return !!(mxTest.auditDown ||
      Date.now() < mxTest.auditLockUntil);
  // 正式：死亡化墨/倒下等待/復活/傳送序列期間鎖操作
  // （普攻/技能經 tryAttackHit/castSkill 既有守衛，面板/
  // 對話/打坐/食藥經 Phase B wrapper，移動經釘位）
  return !!(mxMatFlow.seq || mxMatFlow.down);
}
function mxTestDrawAuditSeqLayer(front) {
  // 測試模擬同正式真流程共用繪製；狀態槽分開揀
  var inkBag = mxTest.active ? mxTest : mxMatFlow;
  var inkKey = mxTest.active ? "auditInk" : "ink";
  var drawn = 0;
  // 死亡淡墨痕（地面，後層）
  if (!front && inkBag[inkKey]) {
    var remain = inkBag[inkKey].until - Date.now();
    if (remain <= 0) inkBag[inkKey] = null;
    else {
      ctx.save();
      ctx.globalAlpha = Math.min(0.5, remain / 4000);
      ctx.fillStyle = "#2e3440";
      ctx.beginPath();
      ctx.ellipse(inkBag[inkKey].x, inkBag[inkKey].y + 4,
        54, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      drawn++;
    }
  }
  // 第 9 項三層環半徑預覽（地面後層，標籤分級，只測試）
  if (mxTest.active && !front &&
      Date.now() < mxTest.auditRingPreviewUntil) {
    var radii = mxTestAuditRingRadii();
    [["buff貼腳", radii.buff, "#57c84d"],
     ["陣圖中圈", radii.sustain, "#2ec4b6"],
     ["聚氣邊界", radii.border, "#f2c14e"]].forEach(function (r) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = r[2];
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(player.x, player.y + 4, r[1], r[1] * 0.78,
        0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = r[2];
      ctx.font = mxTestFont(16);
      ctx.textAlign = "center";
      ctx.fillText(r[0] + " r" + r[1], player.x,
        player.y + 4 - r[1] * 0.78 - 8);
      ctx.restore();
      drawn++;
    });
  }
  // fx3-172 倒下操作鎖：釘返倒下位置／方向，搖桿推唔郁人物；
  // 浮字＋細掣跟人物螢幕位置逐幀定位（鏡頭郁都跟住）。
  var downPos = mxTest.active
    ? (mxTest.auditDown ? mxTest.auditDownPos : null)
    : (mxMatFlow.down ? mxMatFlow.downPos : null);
  if (downPos) {
    player.x = downPos.x;
    player.y = downPos.y;
    // fx3-173 位置照釘唔郁得，方向跟當前 facing（推搖桿轉向
    // 即換倒地圖方向，方便驗四方向；切武器同理即換圖）
    downPos.facing = player.facing;
    player.moving = false; player.running = false;
    if (front) mxTestDownUiPlace();
  }
  // 正式傳送/復活序列釘位：搖桿/自動導航推唔郁（操作鎖）
  if (!mxTest.active && mxMatFlow.seq && mxMatFlow.pinPos) {
    player.x = mxMatFlow.pinPos.x;
    player.y = mxMatFlow.pinPos.y;
    player.moving = false; player.running = false;
  }
  var seqObj = mxTest.active ? mxTest.auditSeq : mxMatFlow.seq;
  var st = seqObj ? (mxTest.active ? mxTestAuditSeqState()
    : mxMatSeqState()) : null;
  if (st && !st.done && st.fx) {
    if (st.fx === "levelup" && st.kind === "levelup") {
      var ph = seqObj && seqObj.phases[st.phase];
      if (mxTestDrawLevelupTall(st.progress, front,
          ph && ph.heightMul)) drawn++;
    } else if (mxTestDrawOnceSheet(st.fx, player.x, player.y,
        st.progress, front)) drawn++;
    if (!front && st.label) {
      ctx.save();
      ctx.font = mxTestFont(18);
      ctx.textAlign = "center";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(43,33,24,0.85)";
      ctx.strokeText(st.label, player.x, player.y - 140);
      ctx.fillStyle = "#ffe9a8";
      ctx.fillText(st.label, player.x, player.y - 140);
      ctx.restore();
    }
  }
  return drawn;
}
function mxTestAuditClosePanel() {
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
}
// 第 1 項：主動傳送出→切圖（模擬東移）→入；關開關=即時切舊流程
function mxTestAuditTryTeleport() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  if (!mxTestAuditOn(1)) {
    player.x = Math.min(2260, player.x + 260);
    showToast("舊流程對照：即時切換，傳送漩渦冇時間播。", 3000);
    return;
  }
  var dur = mxTestParam("audit", "tpDur") || 0.5;
  mxTestAuditStartSeq("teleport", [
    { fx: "teleport-out", dur: dur, visFrom: 1, visTo: 0,
      label: "傳送出 · 人物淡出" },
    { fx: null, dur: 0.18, visFrom: 0, visTo: 0,
      label: "切圖中（模擬）",
      atStart: function () {
        player.x = Math.min(2260, player.x + 260);
      } },
    { fx: "teleport-in", dur: dur, visFrom: 0, visTo: 1,
      label: "傳送入 · 人物淡入" }
  ], function () {
    showToast("主動傳送完成（模擬到埗東移 260，唔真切圖）。", 3000);
  });
}
function mxTestAuditTryWalkBoundary() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  player.x = Math.min(2260, player.x + 140);
  showToast("行路過邊界：唔播傳送漩渦，唔拖慢探索。", 3000);
}
// 第 2 項（fx3-172 改版）：死亡唔彈窗——化墨灰化→人物上方
// 浮動字「你已倒下」停留＋人物兩旁細掣「原地復活／安全區
// 復活」，倒下期間操作鎖。關 a2 開關返舊彈窗流程對照。
// 人物倒下／復活動作素材稍後製作，今輪灰化淡出佔位。
function mxTestAuditDeathWindow(show) {
  var el = document.getElementById("mxTestAuditDeathWin");
  if (!show) { if (el) el.remove(); return; }
  if (el) return;
  el = document.createElement("div");
  el.id = "mxTestAuditDeathWin";
  el.className = "mxTestAuditDeathWin";
  el.innerHTML = '<div class="mxPopTitle">你倒下了（試放）</div>' +
    '<div class="mxTestCtlDesc">舊流程對照：死亡視窗彈出遮人。' +
    "唔扣經驗、唔跌裝、唔真死。</div>" +
    '<button type="button" class="mxPopBtn" ' +
    'id="mxTestAuditReviveBtn">復活試放</button>';
  document.body.appendChild(el);
  el.querySelector("#mxTestAuditReviveBtn")
    .addEventListener("click", function () {
      mxTestAuditTryRevive();
    });
}
function mxTestDownUi(show) {
  var el = document.getElementById("mxTestDownUi");
  if (!show) { if (el) el.remove(); return; }
  if (el) { mxTestDownUiPlace(); return; }
  el = document.createElement("div");
  el.id = "mxTestDownUi";
  el.className = "mxTestDownUi";
  el.innerHTML =
    '<div class="mxTestDownText">你已倒下</div>' +
    '<div class="mxTestDownBtns">' +
    '<button type="button" class="mxPopBtn mxTestDownBtn" ' +
    'id="mxTestReviveHereBtn">原地復活</button>' +
    '<button type="button" class="mxPopBtn mxTestDownBtn" ' +
    'id="mxTestReviveSafeBtn">安全區復活</button></div>';
  document.body.appendChild(el);
  // 同一 DOM 兩套狀態分清：測試內行模擬復活，正式行真復活
  el.querySelector("#mxTestReviveHereBtn")
    .addEventListener("click", function () {
      if (mxTest.active) mxTestAuditReviveChoice("here");
      else mxMatReviveChoice("here");
    });
  el.querySelector("#mxTestReviveSafeBtn")
    .addEventListener("click", function () {
      if (mxTest.active) mxTestAuditReviveChoice("safe");
      else mxMatReviveChoice("safe");
    });
  mxTestDownUiPlace();
}
function mxTestDownUiPlace() {
  var el = document.getElementById("mxTestDownUi");
  if (!el) return;
  if (!mxTest.active && !mxMatFlow.down) return;
  var cv = document.querySelector("canvas");
  var rect = cv ? cv.getBoundingClientRect()
    : { left: 0, top: 0, width: innerWidth, height: innerHeight };
  var scale = (typeof lastView !== "undefined" && lastView.scale)
    || 1;
  var sx = rect.left + (player.x - cam.x) * scale;
  var sy = rect.top + (player.y - cam.y) * scale;
  var w = el.offsetWidth || 320, h = el.offsetHeight || 170;
  // 浮字喺人物上方、兩細掣分列人物兩旁（CSS 間距讓開本體）；
  // 成組跟人物螢幕位置，鉗喺畫面內唔凸邊。
  var left = Math.max(w / 2 + 6,
    Math.min(innerWidth - w / 2 - 6, sx));
  var top = Math.max(h / 2 + 6,
    Math.min(innerHeight - h / 2 - 6, sy - 34 * scale));
  el.style.left = left + "px";
  el.style.top = top + "px";
  el.dataset.playerScreenX = String(Math.round(sx));
  el.dataset.playerScreenY = String(Math.round(sy));
}
function mxTestAuditClearDown() {
  mxTest.auditDown = false;
  mxTest.auditDownPos = null;
  mxTestDownUi(false);
}
function mxTestAuditTryDeath() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  mxTestAuditDeathWindow(false);
  mxTestAuditClearDown();
  if (!mxTestAuditOn(2)) {
    mxTestAuditDeathWindow(true);
    showToast("舊流程對照：死亡視窗即彈遮人，化墨睇唔到。", 3000);
    return;
  }
  var dur = mxTestParam("audit", "deathDur") || 0.8;
  mxTestAuditStartSeq("death", [
    { fx: "death", dur: dur, visFrom: 1, visTo: 0.35,
      grey: true, label: "死亡化墨 · 灰化中" }
  ], function () {
    mxTest.auditInk = { x: player.x, y: player.y,
      until: Date.now() + 30000 };
    mxTest.auditDown = true;
    mxTest.auditDownPos = { x: player.x, y: player.y,
      facing: player.facing };
    player.moving = false; player.running = false;
    autoAtk = false; clearTarget();
    mxTestDownUi(true); // 唔彈窗：浮字＋人物旁細掣
  });
}
// 第 3 項：復活金焰淡入，期間無敵＋鎖操作，播完先郁得。
// fx3-172：原地復活照此；安全區復活先傳送出淡出→移去場地
// 入口安全位（中心以南）→傳送入→金焰，模擬返安全區復活。
function mxTestAuditReviveChoice(where) {
  if (!mxTest.active || !char || !mxTest.auditDown) return;
  mxTestAuditClearDown();
  mxTestAuditTryRevive(where, true);
}
function mxTestAuditTryRevive(where, wasDown) {
  if (!mxTest.active || !char) return;
  mxTestAuditDeathWindow(false);
  mxTestAuditClearDown();
  mxTestAuditClosePanel();
  if (!mxTestAuditOn(3)) {
    mxTest.auditInk = null;
    if (where === "safe") {
      player.x = MXTEST_CX; player.y = MXTEST_CY + 300;
      cam.snapped = false;
    }
    showToast("舊流程對照：撳掣即企起，冇淡入冇無敵窗。", 3000);
    return;
  }
  var dur = mxTestParam("audit", "reviveDur") || 0.7;
  // fx3-173 金焰時序：頭段維持倒地（直接試放就半跪起）→
  // 半跪切入時點（面板滑桿，預設 25%）換半跪撐起圖→尾段
  // 80% 還原企姿；人物圖開住 alpha 由 0.85 淡入唔突然跌淡。
  var poseOn = mxTestDownPoseOn();
  var poseSeq = poseOn ? {
    start: wasDown ? "down" : "revive", mid: "revive",
    end: null,
    midAt: wasDown
      ? (mxTestParam("audit", "revivePoseAt") == null
        ? 0.25 : mxTestParam("audit", "revivePoseAt")) : 0,
    endAt: 0.8 } : null;
  var vis0 = poseOn ? 0.85 : 0.35;
  if (where === "safe") {
    var tp = mxTestParam("audit", "tpDur") || 0.5;
    mxTest.auditLockUntil =
      Date.now() + (tp * 2 + 0.18 + dur) * 1000;
    mxTestAuditStartSeq("revive-safe", [
      { fx: "teleport-out", dur: tp,
        visFrom: poseOn ? 1 : 0.35, visTo: 0,
        grey: true, pose: poseOn ? "down" : null,
        label: "安全區復活 · 傳送出" },
      { fx: null, dur: 0.18, visFrom: 0, visTo: 0,
        pose: poseOn ? "down" : null,
        label: "返安全區（模擬）",
        atStart: function () {
          mxTest.auditInk = null;
          player.x = MXTEST_CX;
          player.y = MXTEST_CY + 300;
          cam.snapped = false;
        } },
      { fx: "teleport-in", dur: tp, visFrom: 0, visTo: vis0,
        grey: true, pose: poseOn ? "down" : null,
        label: "安全區復活 · 傳送入" },
      { fx: "revive", dur: dur, visFrom: vis0, visTo: 1,
        poseSeq: poseSeq,
        label: "復活金焰 · 期間無敵" }
    ], function () {
      mxTest.auditLockUntil = 0;
      showToast("安全區復活完成（模擬移去場地入口安全位），" +
        "可以操作。", 3000);
    });
    return;
  }
  mxTest.auditLockUntil = Date.now() + dur * 1000;
  mxTestAuditStartSeq("revive", [
    { fx: "revive", dur: dur, visFrom: vis0, visTo: 1,
      poseSeq: poseSeq,
      label: "復活金焰 · 期間無敵",
      atStart: function () { mxTest.auditInk = null; } }
  ], function () {
    mxTest.auditLockUntil = 0;
    showToast("原地復活完成，可以操作。", 2600);
  });
}
// 第 4 項（fx3-172）：升級光柱更高更長＋提示延遲到播完先出；
// 關開關=舊版原尺寸原時長＋彈窗即出對照。
function mxTestAuditTryLevelup() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  if (!mxTestAuditOn(4)) {
    mxTest.auditLevelLast = { tall: false, heightMul: 1,
      dur: 0.9, startedAt: Date.now(), toastAt: Date.now() };
    showToast("升級！（舊流程：彈窗即出，可能遮光柱）", 3000);
    mxTestSpawnOnceFx("levelup", player.x, player.y, 0.9);
    return;
  }
  var dur = mxTestParam("audit", "levelDur") || 1.9;
  var heightMul = mxTestParam("audit", "levelHeight") || 1.75;
  mxTest.auditLevelLast = { tall: true, heightMul: heightMul,
    dur: dur, startedAt: Date.now(), toastAt: 0 };
  mxTestAuditStartSeq("levelup", [
    { fx: "levelup", dur: dur, visFrom: 1, visTo: 1,
      heightMul: heightMul, label: "升級光柱" }
  ], function () {
    if (mxTest.auditLevelLast)
      mxTest.auditLevelLast.toastAt = Date.now();
    showToast("升級！（彈窗延遲到光柱播完先出）", 3200);
    addFloater(player.x, player.y - 170, "升級提示（延遲）",
      "#f2d16b", 22);
  });
}
// ---- fx3-175 Phase B 正式真流程（死亡/復活/傳送/升級）----
// 素材模式先行；程式模式唔入呢度（舊彈窗/即時切圖/舊
// toast 照舊俾用戶揀）。懲罰/掉落/deathInfo/persist 時機
// 喺 03 damagePlayer 原路徑一字不改，呢度只接視覺流程同
// 復活選擇；比武/試煉塔/演武死亡喺 damagePlayer 早段已
// return，唔會 set dead，唔入新流程。
function mxMatFlowDur(key, def) {
  var v = mxMatParam("audit", key);
  return (v == null || !(v > 0)) ? def : v;
}
function mxMatEnterDown() {
  mxMatFlow.down = true;
  mxMatFlow.downPos = { x: player.x, y: player.y,
    facing: player.facing };
  mxMatFlow.pinPos = null;
  player.moving = false; player.running = false;
  autoAtk = false; clearTarget();
  mxTestDownUi(true); // 浮字「你已倒下」＋人物旁細掣，唔彈窗
  layout(); // layout wrapper 守衛收起 deathOverlay
}
// fx3-175 Phase D 死亡收介面：新功能引導卡（.mxPopPanel
// z94）/對話/面板開住死，浮字細掣俾佢哋遮住（掣撳到但睇唔
// 清）。死亡一刻收起對話＋引導卡＋面板：引導 state/step 已
// persist，復活後任務頁新功能重做唔會唔見；NPC 對話重新
// 交談就開返。程式模式死亡彈窗（z58）同樣受惠。低風險：
// 只收 DOM/flag，唔改任務/存檔/判定。CSS 另將 DownUi 升
// z97 高過引導卡，雙保險。
function mxMatCloseOverlaysOnDeath() {
  try {
    if (typeof dlgOpen !== "undefined" && dlgOpen &&
        typeof closeDialogue === "function") closeDialogue();
  } catch (e) {}
  try {
    if (typeof mxQGuideActive !== "undefined" && mxQGuideActive) {
      mxQGuideActive = null;
      if (typeof mxQRenderGuide === "function") mxQRenderGuide();
      showToast("引導暫停，復活後任務頁新功能可以重做", 3200);
    }
  } catch (e) {}
  try {
    if (typeof panelOpen !== "undefined" && panelOpen &&
        typeof setPanel === "function") setPanel(false);
  } catch (e) {}
}
// 真死亡一刻（damagePlayer wrapper 偵測 dead 由 false 轉
// true 先叫）：化墨灰化播完換倒下圖＋浮字細掣。傳送序列
// 中途死（馬車淡出期間俾怪打死）：取消傳送序列改行死亡。
function mxMatOnDeath() {
  if (mxTest.active || !char || !dead) return false;
  if (!mxMatEnabled()) return false;
  mxTestDownUi(false);
  mxMatFlow.down = false; mxMatFlow.downPos = null;
  mxMatFlow.pinPos = { x: player.x, y: player.y };
  mxLoadOnceFxImage("death");
  mxTestLoadDownPoseImages(currentWeaponType(char));
  var dur = mxMatFlowDur("deathDur", 0.8);
  mxMatStartSeq("death", [
    { fx: "death", dur: dur, visFrom: 1, visTo: 0.35,
      grey: true }
  ], function () {
    mxMatFlow.ink = { x: player.x, y: player.y,
      until: Date.now() + 30000 };
    if (dead && !mxTest.active) mxMatEnterDown();
    else { mxMatFlow.pinPos = null; }
  });
  layout();
  return true;
}
// 模式切換/重載還原同步：素材模式死咗冇流程狀態就即刻入
// 倒下等待（浮字細掣）；程式模式收起細掣返舊彈窗。layout
// wrapper 每次 layout 都叫，冇狀態變化就唔郁 DOM。
function mxMatSyncDeathUi() {
  if (mxTest.active) return;
  var el = document.getElementById("mxTestDownUi");
  if (!dead || !char || screen !== "game") {
    if (el && !mxMatFlow.down) mxTestDownUi(false);
    return;
  }
  if (!mxMatEnabled()) {
    if (mxMatFlow.down || el) {
      mxMatFlow.down = false; mxMatFlow.downPos = null;
      mxTestDownUi(false);
    }
    return;
  }
  if (!mxMatFlow.seq && !mxMatFlow.down) mxMatEnterDown();
  else if (mxMatFlow.down && !el) mxTestDownUi(true);
}
function mxMatRevivePoseSeq(wasDown) {
  var at = mxMatParam("audit", "revivePoseAt");
  return { start: wasDown ? "down" : "revive", mid: "revive",
    end: null,
    midAt: wasDown ? (at == null ? 0.25 : at) : 0,
    endAt: 0.8 };
}
// 正式復活選擇（細掣）：回滿邏輯同目的地邏輯同 reviveBtn
// 一致。連線客人：安全區復活 travelTo 經 07 wrapper 用
// reviveGrace 放行一次（同舊 reviveBtn 同一路徑）；原地
// 復活唔 travel，先喺 dead 未清時叫一次 travelTo 消耗
// reviveGrace（07 wrapper 先清 grace、03 原函數見 dead
// 即 return false 冇副作用），免 grace 殘留俾客人之後
// 白白切區一次。房主同理。世界層 dead 狀態照 sendPos 同步。
function mxMatReviveChoice(where) {
  if (mxTest.active || !char || !dead || !mxMatFlow.down ||
      mxMatFlow.seq) return false;
  mxMatFlow.down = false; mxMatFlow.downPos = null;
  mxTestDownUi(false);
  var d = derived(char);
  char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
  var rz = deathInfo && MAP_DEFS[deathInfo.zone] &&
    MAP_DEFS[deathInfo.zone].field ? deathInfo.zone : "city";
  var rsp = MAP_DEFS[rz].spawn || SPAWN;
  sitting = false; autoAtk = false; examState = null;
  monsters.forEach(function (m) { m.aggro = false; });
  var dur = mxMatFlowDur("reviveDur", 0.7);
  var tp = mxMatFlowDur("tpDur", 0.5);
  var poseSeq = mxMatRevivePoseSeq(true);
  mxLoadOnceFxImage("revive");
  mxTestLoadDownPoseImages(currentWeaponType(char));
  function finish(msg) {
    mxMatFlow.pinPos = null;
    mxMatFlow.invulnUntil = 0;
    persist(); renderHud(); renderSkills(); layout();
    if (msg) showToast(msg, 2600);
  }
  if (where === "safe") {
    mxMatFlow.pinPos = { x: player.x, y: player.y };
    mxMatFlow.invulnUntil =
      Date.now() + (tp * 2 + 0.18 + dur) * 1000 + 200;
    mxLoadOnceFxImage("teleport-out");
    mxLoadOnceFxImage("teleport-in");
    mxMatStartSeq("revive-safe", [
      { fx: "teleport-out", dur: tp, visFrom: 1, visTo: 0,
        grey: true, pose: "down" },
      { fx: null, dur: 0.18, visFrom: 0, visTo: 0,
        pose: "down",
        atStart: function () {
          mxMatFlow.ink = null;
          deathInfo = null; dead = false;
          var ok = travelTo(rz, rsp.x, rsp.y, "休養好再出發");
          if (!ok) {
            // 放行失敗兜底：原地企起，唔卡死唔再扣任何嘢
            mxMatFlow.pinPos = { x: player.x, y: player.y };
          } else {
            mxMatFlow.pinPos = { x: player.x, y: player.y };
          }
          monsters.forEach(function (m) { m.aggro = false; });
        } },
      { fx: "teleport-in", dur: tp, visFrom: 0, visTo: 0.85,
        grey: true, pose: "down" },
      { fx: "revive", dur: dur, visFrom: 0.85, visTo: 1,
        poseSeq: poseSeq }
    ], function () { finish("安全區復活完成，可以操作。"); });
    return true;
  }
  // 原地復活：消耗 reviveGrace（見上），原地金焰半跪企起
  try { travelTo(zone, player.x, player.y, null); } catch (e) {}
  deathInfo = null; dead = false;
  mxMatFlow.ink = null;
  mxMatFlow.pinPos = { x: player.x, y: player.y };
  mxMatFlow.invulnUntil = Date.now() + dur * 1000 + 200;
  persist(); renderHud();
  mxMatStartSeq("revive", [
    { fx: "revive", dur: dur, visFrom: 0.85, visTo: 1,
      poseSeq: poseSeq }
  ], function () { finish("原地復活完成，可以操作。"); });
  layout();
  return true;
}
// 主動傳送（travelTo opts.fx 顯式入口先播）：傳送出淡出→
// 真 travelTo 切圖→傳送入淡入。銀兩喺入口已扣（時機唔
// 變），序列期間操作鎖（面板/對話 wrapper 擋，唔俾連撳
// 重複扣）。中途死亡由 mxMatOnDeath 取消序列改行死亡，
// 切圖嗰刻 dead 就唔切（唔好將屍傳走）。
function mxMatTeleport(z, x, y, msg, innerTravel) {
  if (mxMatFlow.seq || mxMatFlow.down) return false;
  var tp = mxMatFlowDur("tpDur", 0.5);
  mxLoadOnceFxImage("teleport-out");
  mxLoadOnceFxImage("teleport-in");
  autoAtk = false; sitting = false;
  mxMatFlow.pinPos = { x: player.x, y: player.y };
  var travelled = false;
  mxMatStartSeq("teleport", [
    { fx: "teleport-out", dur: tp, visFrom: 1, visTo: 0 },
    { fx: null, dur: 0.18, visFrom: 0, visTo: 0,
      atStart: function () {
        if (dead) return; // 中途死咗唔切圖，死亡流程接手
        travelled = !!innerTravel(z, x, y, msg);
        mxMatFlow.pinPos = { x: player.x, y: player.y };
      } },
    { fx: "teleport-in", dur: tp, visFrom: 0, visTo: 1 }
  ], function () {
    mxMatFlow.pinPos = null;
    if (!travelled && !dead)
      showToast("傳送唔到，留喺原地。", 2600);
  });
  return true;
}
// 升級正式（03 gainExp leveled 時叫）：光柱 1.75x/1.9 秒，
// toast＋系統 chat 延遲到播完（audit4 定案）；返 false
// 俾 03 行程式版 toast＋程式 level effect。連升多級
// gainExp 只叫一次；滿級 gainExp 早 return 唔觸發。
function mxMatLevelup(level) {
  if (mxTest.active || !mxMatEnabled() || !char || dead)
    return false;
  if (!mxMatSpawnLevelupFx()) return false;
  var durMs = Math.max(0.1,
    mxMatParam("audit", "levelDur") || 1.9) * 1000;
  mxMatFlow.lastKind = "levelup";
  setTimeout(function () {
    showToast("升級！Lv." + level +
      "，有 6 點自由點數，撳選單加點", 3800);
    pushChat("[系統] 升級到 Lv." + level +
      "，得到 6 點自由點數（選單 → 角色）。");
  }, durMs);
  return true;
}
// 第 5 項：聚氣完成人物青環＋陣法掣脈動同步
function mxTestAuditFormPulse() {
  mxTest.auditFormPulseUntil = Date.now() + 2400;
  ["mxFormSkillBtn", "mxTestDock"].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add("mxTestFormPulse");
    setTimeout(function () {
      el.classList.remove("mxTestFormPulse");
    }, 2400);
  });
}
function mxTestAuditTryCharge() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  mxTestSpawnOnceFx("charge-full", player.x, player.y, 0.8);
  if (mxTestAuditOn(5)) {
    mxTestAuditFormPulse();
    showToast("聚氣完成：人物青環＋陣法掣／分類列脈動同步。", 3200);
  } else {
    showToast("舊流程對照：淨人物青環，玩家望住掣易錯過。", 3200);
  }
}
// 第 6 項試放：普通會心火花 vs 真技會心爆發 vs 受擊白閃並排
function mxTestAuditTryCritHit() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  mxTestLoadProjHitImages();
  mxTestSpawnHitFx("crit", player.x - 190, player.y - 36);
  addFloater(player.x - 190, player.y - 140, "普通會心＝火花",
    "#f2d16b", 18);
  mxTestSpawnOnceFx("crit-burst", player.x + 190, player.y, 0.55);
  addFloater(player.x + 190, player.y - 140, "真技會心＝爆發",
    "#ffb14e", 18);
  mxTestSpawnOnceFx("hit-flash", player.x, player.y, 0.35);
  addFloater(player.x, player.y - 165, "玩家受擊＝白閃",
    "#ffffff", 18);
}
// 第 7 項：持久陣圖原地展開錨點（開=定死原地，關=跟人舊版）
function mxTestAuditFormAnchor(b) {
  if (!mxTestAuditOn(7))
    return { x: player.x, y: player.y };
  var cur = mxTest.auditFormAnchor[b.fid];
  var z = typeof zone !== "undefined" ? zone : null;
  if (!cur || cur.zone !== z || b.remain > cur.remain + 0.5) {
    cur = { x: player.x, y: player.y, remain: b.remain, zone: z };
    mxTest.auditFormAnchor[b.fid] = cur;
  } else {
    cur.remain = b.remain;
  }
  return cur;
}
function mxTestAuditTrySustainAnchor() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  var fid = (char.m6 && char.m6.formation) || "dizai";
  if (!MXTEST_FORM_SUSTAIN[fid]) fid = "dizai";
  mxLoadFormSustainImage(fid, "sustain");
  mxTest.sustainPreview = {
    fid: fid, start: performance.now(),
    until: Date.now() + 9000, x: player.x, y: player.y
  };
  showToast(mxTestAuditOn(7)
    ? "持久陣圖原地展開：行開睇，陣圖唔跟人、範圍即判定。"
    : "舊版對照：陣圖跟人移動，同判定範圍脫節會誤導。", 3600);
}
// 第 8 項：室內停天氣（模擬茶館內景開關）
function mxTestAuditTryIndoorWeather() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  if (MXTEST_PARAMS.orbit) MXTEST_PARAMS.orbit.weather = "rain";
  mxLoadOrbitFxImage("rain");
  mxTest.auditIndoor = !mxTest.auditIndoor;
  showToast(mxTest.auditIndoor
    ? "模擬入咗茶館內景：天氣紋理停播（室內唔落雨）。"
    : "返到室外：天氣紋理照播。", 3400);
  mxTestRenderPanel();
}
// 第 9 項：地面三層環半徑分級
function mxTestAuditRingRadii() {
  return mxTestAuditOn(9)
    ? { buff: 40, sustain: 228, border: 260 }
    : { buff: 52, sustain: 260, border: 260 };
}
function mxTestAuditTryRings() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  mxTest.auditRingPreviewUntil = Date.now() + 6000;
  showToast("地面環分級：buff 貼腳細、陣圖中圈、聚氣邊界最外。",
    3400);
}
// 第 10 項：星塵前搖先亮、爆發降淡（alpha 包絡）
function mxTestLayerAlphaAt(cast, now) {
  var span = Math.max(1, cast.until - cast.start);
  var t = (now - cast.start) / span;
  if (t < 0 || t > 1) return 0;
  if (!(mxTestAuditOn(10) && cast.burstAt)) {
    return Math.min(1, t / 0.18, (1 - t) / 0.3);
  }
  var dim = mxMatParam("audit", "layerDim");
  if (dim == null) dim = 0.35;
  if (now < cast.burstAt) {
    // 前搖期快速亮起，爆發前最光
    return Math.min(1, (now - cast.start) / 160);
  }
  var since = now - cast.burstAt;
  var drop = Math.max(dim, 1 - since / 180 * (1 - dim));
  return drop * Math.min(1, (cast.until - now) / 260);
}
function mxTestAuditTryLayer() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  mxTestLayerCast(null);
  if (mxTest.layerCast) {
    mxTest.layerCast.start = Date.now();
    mxTest.layerCast.burstAt = Date.now() + 520;
    mxTest.layerCast.until = Date.now() + 1500;
  }
  showToast(mxTestAuditOn(10)
    ? "星塵前搖先亮，約半秒爆發點降淡，唔同技能主體搶。"
    : "舊版對照：星塵全程同亮，爆發嗰刻易被淹。", 3400);
}
// 第 12 項：抬手跟袍色換色、套裝光邊保留（套裝人像待定案）
function mxTestAuditTryRaise() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  var wt = currentWeaponType(char);
  mxTestStartRaise("basic", 0, 0.55, null, wt);
  showToast("抬手試放：袍色跟行走圖換色、武器光暈同防具光邊" +
    "保留；套裝人像只喺裝備頁，待套裝定案先處理。", 3800);
}
// 第 13 項：箭雨程式線、單發素材箭
function mxTestAuditArrowMat(pr, arrowSeen) {
  if (!pr || pr.mxTestProgLine) return false;
  if (mxTestAuditOn(13) &&
      pr.mxTestProjKind === "arrow" && arrowSeen >= 6)
    return false; // 箭雨量多：超出單發上限行程式線
  return true;
}
function mxTestAuditTryArrowRain() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  mxTestLoadProjHitImages();
  for (var i = 0; i < 22; i++) {
    var x = player.x - 320 + i * 30;
    projectiles.push({ x: x, y: player.y - 300 - (i % 5) * 26,
      target: null, raw: 0,
      opts: { mxTestTrial: true, shape: "arrow" },
      speed: 640, delay: i * 0.03, hostile: false,
      color: "#d9c8a0", life: 0, straight: true, travel: 0,
      vx: 120, vy: 640, maxTravel: 560,
      mxTestProjKind: "arrow", mxTestProgLine: true,
      mxTestTrialProj: true });
  }
  mxTestTryProj("arrow");
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  showToast("箭雨保留程式線（22 支），單發先用素材箭。", 3400);
}
// 第 14 項：群怪普攻上限＋遠怪降淡（spawn 時判定）
function mxTestAuditMobFxGate(sx, sy) {
  if (!mxTestAuditOn(14))
    return { allow: true, alphaMul: 1 };
  var cap = Math.round(mxMatParam("audit", "mobCap") || 6);
  var active = effects.filter(function (ef) {
    return ef.form === "mxmobfx";
  }).length;
  var dist = Math.hypot(sx - player.x, sy - player.y);
  if (active >= cap && dist > 300)
    return { allow: false, alphaMul: 0 };
  return { allow: true,
    alphaMul: dist > 420 ? 0.45 : dist > 300 ? 0.7 : 1 };
}
function mxTestAuditTryMobSwarm() {
  if (!mxTest.active || !char || dead) return;
  mxTestAuditClosePanel();
  mxTestLoadMobFxImages();
  var spawned = 0;
  for (var i = 0; i < 12; i++) {
    var ang = i / 12 * Math.PI * 2;
    var rad = i < 6 ? 190 : 520;
    var sx = player.x + Math.cos(ang) * rad;
    var sy = player.y + Math.sin(ang) * rad * 0.8;
    if (mxTestSpawnMobFx("mob-claw", sx, sy,
        player.x, player.y - 34, "fire")) spawned++;
  }
  showToast("群怪普攻試放 12 吓：上限 " +
    Math.round(mxTestParam("audit", "mobCap") || 6) +
    "、遠怪降淡／超額遠怪唔出，實際出咗 " + spawned + " 吓。",
    3800);
}
// 第 16 項：開面板氣場降幀（4fps 量化）＋降透明
function mxTestAuraFrameTime(time) {
  if (mxTest.active && mxTestAuditOn(16) && mxTest.panelOpen) // a16 只測試面板
    return Math.floor(time * 4) / 4;
  return time;
}
function mxTestAuditTryPanelAura() {
  if (!mxTest.active || !char || dead) return;
  if (MXTEST_PARAMS.aura) {
    MXTEST_PARAMS.aura.auraAll = true;
    if (!mxTestAuraKind()) MXTEST_PARAMS.aura.kind = "huajing";
  }
  mxLoadAuraImage();
  mxTest.panelOpen = true;
  mxTestShowChrome(true);
  showToast(mxTestAuditOn(16)
    ? "面板開住：氣場降到約 4fps 循環，唔浪費效能；收面板還原。"
    : "舊版對照：開面板氣場照全幀循環。", 3600);
}

// ---- fx3-166 取消三樣程式畫（只測試空間，面板開關對照）----
function mxTestProgFxOn(key) {
  // fx3-166 取消三樣程式畫正式跟：素材模式取消（false）、
  // 程式模式開返（true）；測試內跟面板逐項開返對照。
  return mxTest.active ? !!mxTestParam("progfx", key)
    : !mxMatEnabled();
}
// 水面試放：測試場地冇水，喺玩家前方畫一池水 4 秒對照波紋開關
function mxTestTryWater() {
  if (!mxTest.active) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTest.waterPreviewUntil = Date.now() + 4000;
}
function mxTestDrawWaterPreview(g, time) {
  if (!mxTest.active || Date.now() > mxTest.waterPreviewUntil) return false;
  var cx = player.x, cy = player.y + 150;
  g.save();
  g.fillStyle = "#8a6a42";
  g.beginPath(); g.ellipse(cx, cy + 6, 212, 74, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#4a90c2";
  g.beginPath(); g.ellipse(cx, cy, 200, 64, 0, 0, Math.PI * 2); g.fill();
  var ripples = 0;
  if (mxTestProgFxOn("waterRipple")) {
    g.strokeStyle = "rgba(255,255,255,0.5)";
    g.lineWidth = 3;
    for (var i = 0; i < 4; i++) {
      var wy = cy - 36 + i * 24 + Math.sin(time * 1.4 + i * 2) * 4;
      g.beginPath();
      g.ellipse(cx - 60 + i * 34, wy, 52 - i * 6, 9, 0,
        0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
      ripples++;
    }
  }
  g.restore();
  return ripples;
}
// 前搖光圈取消：只畫敵我記號（友方十字、敵方鋸齒環）＋預警
var _mxTestOrigDrawWindups = mxFxDrawWindups;
mxFxDrawWindups = function () {
  // 雙 wrapper 鏈：呢個係內層（fx3-166），外層 fx3-137 喺下面
  // 包住呢個先過濾素材招隱藏前搖；正式/測試都經呢度取消光圈，
  // 只留十字/鋸齒敵我記號+預警（mxTeleDraw）。
  if (mxTestProgFxOn("windupRing")) {
    return _mxTestOrigDrawWindups();
  }
  mxFxWindups.forEach(function (w) {
    var k = Math.min(1, w.t / w.dur);
    var r = 82 - 34 * k;
    var wx = w.follow ? w.follow.x : player.x;
    var wy = w.follow ? w.follow.y : player.y;
    if (w.hostile) {
      mxFxSawRing(wx, wy - 34, r + 9, 18, 11, "#e5484d",
        0.55 + 0.45 * k, 3.4);
    } else {
      mxFxCross(wx, wy - 34 - r * 0.72, 6, "#ffffff", 0.5 + 0.5 * k);
    }
  });
  mxTeleDraw();
};
// 技能補充粒子取消：前搖吸入 charge、命中 burst 補充批唔出；
// 保留投射物拖尾（trail）、真技爆發粒子（keepParticles 窗）、
// 命中火花素材（唔經呢度）、環境 dust/petal（直接入陣列唔經呢度）
var _mxTestOrigFxParticle = mxFxParticle;
mxFxParticle = function (p) {
  if (!mxTestProgFxOn("skillParticles") &&
      mxTest.keepParticles <= 0 &&
      (p.kind === "charge" || p.kind === "burst")) return;
  return _mxTestOrigFxParticle(p);
};
var _mxTestOrigTrueRelease166 = mxFx3TrueRelease;
mxFx3TrueRelease = function (def) {
  mxTest.auditTrueUntil = Date.now() + 800; // fx3-168 真技會心窗
  mxTest.keepParticles++;
  try { return _mxTestOrigTrueRelease166(def); }
  finally { mxTest.keepParticles--; }
};

// fx3-154 怪物＋Boss 普攻特效：錨點原點對攻擊者（噴吐中心跟
// 飛、Boss 拍地／遠程爆發中心爆發唔旋轉），圖寬跟體型／攻擊
// 範圍，判定本身唔郁。
var MXTEST_MOB_FX = [
  { id: "mob-claw", name: "普通怪爪擊", src: "assets/fx-mob-claw.webp",
    diameter: 190, anchorXFrac: 0.28 },
  { id: "mob-bite", name: "普通怪咬擊", src: "assets/fx-mob-bite.webp",
    diameter: 175, anchorXFrac: 0.38 },
  { id: "mob-spit", name: "普通怪遠程噴吐", src: "assets/fx-mob-spit.webp",
    diameter: 190, anchorXFrac: 0.5, travel: true },
  { id: "mob-slam", name: "普通怪重擊拍地", src: "assets/fx-mob-slam.webp",
    diameter: 215, anchorXFrac: 0.42 },
  { id: "boss-claw", name: "Boss巨爪撕裂", src: "assets/fx-boss-claw.webp",
    diameter: 285, anchorXFrac: 0.24, boss: true },
  { id: "boss-slam", name: "Boss拍地衝擊波", src: "assets/fx-boss-slam.webp",
    diameter: 345, anchorXFrac: 0.5, boss: true, center: true },
  { id: "boss-breath", name: "Boss扇形吐息", src: "assets/fx-boss-breath.webp",
    diameter: 335, anchorXFrac: 0.22, boss: true },
  { id: "boss-orb", name: "Boss遠程爆發", src: "assets/fx-boss-orb.webp",
    diameter: 305, anchorXFrac: 0.5, boss: true, center: true }
];
function mxTestMobFxDef(id) {
  for (var i = 0; i < MXTEST_MOB_FX.length; i++)
    if (MXTEST_MOB_FX[i].id === id) return MXTEST_MOB_FX[i];
  return null;
}
function mxTestMobFxEnabled(id) {
  return mxMatToggle("mobattack", "mobAll", "mob_" + id);
}
function mxLoadMobFxImage(id, deferAlpha) {
  var f = mxTestMobFxDef(id);
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("mob:" + id, f.src, mxTest.mobFxImgState, id,
    true,
    function (out) {
      mxTest.mobFxImg[id] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(f.name + "素材載入失敗，暫用程式普攻後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return MXTEST_MOB_FX.map(function (f) {
    return mxTestSheetItem("mob:" + f.id, "普攻", 2, f.name,
      mxTest.mobFxImgState, f.id,
      function () { return mxLoadMobFxImage(f.id, true); });
  });
});
function mxTestLoadMobFxImages() {
  MXTEST_MOB_FX.forEach(function (f) { mxLoadMobFxImage(f.id); });
}
// 五行染色：中性白灰 alphaKey 圖打五行色底、白芯疊返保層次，
// 逐款逐五行快取一張，唔逐幀加工。冇五行就用原圖白灰。
function mxTestMobFxTinted(id, element) {
  var base = mxTestAlphaCanvasFor("mob:" + id);
  if (!base || !element || typeof ELEMENTS === "undefined" ||
      !ELEMENTS[element]) return base;
  var key = id + ":" + element;
  if (mxTest.mobFxTint[key]) return mxTest.mobFxTint[key];
  try {
    var c = document.createElement("canvas");
    c.width = base.width; c.height = base.height;
    var g = c.getContext("2d");
    g.drawImage(base, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = ELEMENTS[element].color;
    g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 0.38;
    g.drawImage(base, 0, 0);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "destination-in";
    g.drawImage(base, 0, 0);
    mxTest.mobFxTint[key] = c;
    return c;
  } catch (e) { return base; }
}
// 按攻擊方式對應款式：遠程噴吐／Boss 吐息爆發、重擊拍地、
// 獸型咬、其餘爪；Boss 一律 Boss 款。
function mxTestMobFxKindFor(m, ranged) {
  if (!m) return ranged ? "mob-spit" : "mob-claw";
  if (m.boss) {
    if (ranged) return m.behavior === "caster" ? "boss-orb" : "boss-breath";
    return (m.humanoid || m.type === "xingtian" ||
      m.type === "taishanjun") ? "boss-slam" : "boss-claw";
  }
  if (ranged || m.behavior === "ranged" || m.behavior === "caster")
    return "mob-spit";
  if (m.big || m.behavior === "charger") return "mob-slam";
  if (/wolf|tiger|fox|ape|snake|scorpion|bear|boar|bat/.test(m.type || "") ||
      /狼|虎|狐|猿|蛇|蠍|熊|豬|蝠/.test(m.name || "")) return "mob-bite";
  return "mob-claw";
}
function mxTestSpawnMobFx(id, sx, sy, tx, ty, element) {
  var f = mxTestMobFxDef(id);
  if (!f || mxTest.mobFxImgState[id] !== "loaded") {
    if (f) mxMatEnsureLoad("mob:" + id, mxTest.mobFxImgState[id],
      function () { mxLoadMobFxImage(id); });
    return false;
  }
  var gate = mxTestAuditMobFxGate(sx, sy); // fx3-168 第14項
  if (!gate.allow) return true; // 超額遠怪唔出，唔行程式後備
  var dur = (mxMatParam("mobattack", "duration") || 0.25) *
    (f.boss ? 1.36 : 1);
  effects.push({
    kind: "v2", form: "mxmobfx", mobId: id, element: element || null,
    alphaMul: gate.alphaMul,
    x: sx, y: sy, tx: tx, ty: ty,
    angle: Math.atan2(ty - sy, tx - sx),
    range: f.diameter * (mxMatParam("mobattack", "size") || 1),
    bright: mxMatParam("mobattack", "brightness") || 1,
    life: 0, max: dur
  });
  return true;
}
function mxTestDrawMobFxSheet(ef) {
  var f = mxTestMobFxDef(ef.mobId);
  var img = f && mxTestMobFxTinted(ef.mobId, ef.element);
  if (!img || !(img.naturalWidth || img.width) || !f) return;
  var frame = mxTestAtkFrameAt(ef.life, ef.max);
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  var d = ef.range || 190, b = ef.bright || 1;
  var cx = ef.x, cy = ef.y;
  if (f.center) { cx = ef.tx; cy = ef.ty; }
  if (f.travel) {
    // 噴吐跟飛：最盛第 6 格（約全程 36%）飛到目標，之後消散
    var k = Math.min(1, ef.life / (ef.max * 0.36));
    cx = ef.x + (ef.tx - ef.x) * k;
    cy = ef.y + (ef.ty - ef.y) * k;
  }
  ctx.save();
  ctx.translate(cx, cy);
  if (!f.center) ctx.rotate(ef.angle || 0);
  ctx.globalCompositeOperation = "source-over"; // alphaKey 實色
  if (ef.alphaMul != null && ef.alphaMul < 1)
    ctx.globalAlpha = ef.alphaMul; // 遠怪降淡
  if (b !== 1) {
    var filterOk = false;
    try {
      ctx.filter = "brightness(" + b + ")";
      filterOk = String(ctx.filter).indexOf("brightness") >= 0;
    } catch (e) {}
    if (!filterOk && b < 1) ctx.globalAlpha = b;
  }
  ctx.drawImage(img, sx, sy, 256, 256,
    -d * f.anchorXFrac, -d / 2, d, d);
  ctx.restore();
}
// 面板試放：由東邊單體木人樁向玩家放一吓（Boss 尺寸照舊），
// 五行跟面板揀；關素材／未載入完就程式弧／圈後備對照。
function mxTestTryMobFx(id) {
  if (!mxTest.active || !char || dead) return;
  var f = mxTestMobFxDef(id);
  if (!f) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  var src = null;
  monsters.forEach(function (m) {
    if (!m.mxTestDummy || m.dead) return;
    // Boss 樁喺東北畫面外，試放一律用東邊單體樁做原點先睇得清
    // 全貌（Boss 款尺寸照 Boss 規格，唔縮）。
    if (m.mxTestDummy === "single") src = m;
  });
  if (!src) src = monsters.filter(function (m) {
    return m.mxTestDummy && !m.dead;
  })[0] || { x: player.x + 180, y: player.y, element: null };
  var element = mxTestParam("mobattack", "element");
  if (element === "none") element = null;
  mxTest.mobBasicHitUntil = Date.now() + 1000;
  if (mxTestMobFxEnabled(id) &&
      mxTestSpawnMobFx(id, src.x, src.y - 34,
        player.x, player.y - 34, element)) return;
  if (mxTestMobFxEnabled(id) &&
      mxTest.mobFxImgState[id] !== "loaded")
    showToast(f.name + "素材未載入完，今次用程式普攻後備。", 2600);
  var ang = Math.atan2(player.y - src.y, player.x - src.x);
  var col = element && ELEMENTS[element] ? ELEMENTS[element].color
    : (f.boss ? "#e5484d" : "#ff9a5a");
  _mxTestOrigMxFxReleaseAt(src.x, src.y - 34,
    f.center ? "zone" : "circle", col, ang, f.diameter / 2,
    null, null, !!f.center, true);
}

// fx3-150 正式玩法素材開關：設定「技能特效」預設素材，舊存檔冇呢個
// 欄位當素材（undefined !== false）。測試空間唔跟呢個開關，照面板。
function mxMatEnabled() {
  return typeof settings === "undefined" || !settings ||
    settings.skillFxMaterial !== false;
}
// 同屏素材上限（降級策略）：超上限嗰招唔入素材、行返程式版
function mxMatCap() {
  return (typeof settings !== "undefined" && settings &&
    settings.quality === "saver") ? 4 : 8;
}
function mxMatSheetCount() {
  var n = 0;
  if (typeof effects !== "undefined" && effects)
    effects.forEach(function (ef) { if (ef.form === "mxtestfx") n++; });
  return n + mxTest.formFxBursts.length;
}
function mxMatCapFull() { return mxMatSheetCount() >= mxMatCap(); }
// fx3-148 陣法八陣：俯視圓形陣圖，中心對聚氣圈中心（隊長腳下），
// 直徑跟判定圈半徑 260×2，縱向壓扁 0.78。持續型另有 buffKey。
var MXTEST_FORM_FX = [
  { fid: "snake", name: "一字長蛇陣", src: "assets/fx-form-snake.webp" },
  { fid: "four", name: "四象陣", src: "assets/fx-form-four.webp",
    buffKey: "formFour", total: 5 },
  { fid: "bagua", name: "八卦陣", src: "assets/fx-form-bagua.webp" },
  { fid: "yan", name: "雁行陣", src: "assets/fx-form-yan.webp",
    buffKey: "formYan", total: 5 },
  { fid: "tiangang", name: "天罡陣", src: "assets/fx-form-tiangang.webp" },
  { fid: "dizai", name: "地載陣", src: "assets/fx-form-dizai.webp",
    buffKey: "formDizai", total: 4 },
  { fid: "fenghou", name: "風后陣", src: "assets/fx-form-fenghou.webp",
    buffKey: "formFenghou", total: 5 },
  { fid: "huolin", name: "火麟陣", src: "assets/fx-form-huolin.webp" }
];
function mxTestFormFxDef(fid) {
  for (var i = 0; i < MXTEST_FORM_FX.length; i++)
    if (MXTEST_FORM_FX[i].fid === fid) return MXTEST_FORM_FX[i];
  return null;
}
function mxTestFormFxEnabled(fid) {
  return !!(mxTestParam("formation", "formAll") &&
    mxTestParam("formation", "form_" + fid));
}
function mxLoadFormFxImage(fid, deferAlpha) {
  var f = mxTestFormFxDef(fid);
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("form:" + fid, f.src, mxTest.formFxImgState,
    fid, true,
    function (out) {
      mxTest.formFxImg[fid] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(f.name + "陣圖素材載入失敗，暫用程式特效後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return MXTEST_FORM_FX.map(function (f) {
    return mxTestSheetItem("form:" + f.fid, "陣法", 1, f.name,
      mxTest.formFxImgState, f.fid,
      function () { return mxLoadFormFxImage(f.fid, true); });
  });
});
function mxTestLoadFormationFxImages() {
  MXTEST_FORM_FX.forEach(function (f) { mxLoadFormFxImage(f.fid); });
  Object.keys(MXTEST_FORM_SUSTAIN).forEach(function (fid) {
    mxLoadFormSustainImage(fid, "sustain");
    mxLoadFormSustainImage(fid, "border");
  });
}
// fx3-160 地載/天罡＋fx3-161 其餘六陣持久陣圖＋聚氣邊界齊套。
// 檔名 sixiang=四象（遊戲 id four）、yanxing=雁行（遊戲 id yan）。
var MXTEST_FORM_SUSTAIN = {
  snake: { name: "一字長蛇陣",
    sustainSrc: "assets/fx-form-sustain-snake.webp",
    borderSrc: "assets/fx-form-border-snake.webp" },
  four: { name: "四象陣",
    sustainSrc: "assets/fx-form-sustain-sixiang.webp",
    borderSrc: "assets/fx-form-border-sixiang.webp" },
  bagua: { name: "八卦陣",
    sustainSrc: "assets/fx-form-sustain-bagua.webp",
    borderSrc: "assets/fx-form-border-bagua.webp" },
  yan: { name: "雁行陣",
    sustainSrc: "assets/fx-form-sustain-yanxing.webp",
    borderSrc: "assets/fx-form-border-yanxing.webp" },
  tiangang: { name: "天罡陣",
    sustainSrc: "assets/fx-form-sustain-tiangang.webp",
    borderSrc: "assets/fx-form-border-tiangang.webp" },
  dizai: { name: "地載陣",
    sustainSrc: "assets/fx-form-sustain-dizai.webp",
    borderSrc: "assets/fx-form-border-dizai.webp" },
  fenghou: { name: "風后陣",
    sustainSrc: "assets/fx-form-sustain-fenghou.webp",
    borderSrc: "assets/fx-form-border-fenghou.webp" },
  huolin: { name: "火麟陣",
    sustainSrc: "assets/fx-form-sustain-huolin.webp",
    borderSrc: "assets/fx-form-border-huolin.webp" }
};
function mxLoadFormSustainImage(fid, kind, deferAlpha) {
  var f = MXTEST_FORM_SUSTAIN[fid];
  if (!f || (kind !== "sustain" && kind !== "border"))
    return Promise.resolve("error");
  var stateKey = fid + ":" + kind;
  return mxTestSheetLoad("form" + kind + ":" + fid,
    kind === "sustain" ? f.sustainSrc : f.borderSrc,
    mxTest.sustainFxImgState, stateKey, true,
    function (out) {
      mxTest.sustainFxImg[stateKey] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(f.name + (kind === "sustain" ? "持久陣圖" : "聚氣邊界") +
          "素材載入失敗，暫用程式版後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  var out = [];
  Object.keys(MXTEST_FORM_SUSTAIN).forEach(function (fid) {
    ["sustain", "border"].forEach(function (kind) {
      out.push(mxTestSheetItem("form" + kind + ":" + fid, "陣法", 1,
        MXTEST_FORM_SUSTAIN[fid].name +
          (kind === "sustain" ? "持久陣圖" : "聚氣邊界"),
        mxTest.sustainFxImgState, fid + ":" + kind,
        function () { return mxLoadFormSustainImage(fid, kind, true); }));
    });
  });
  return out;
});
function mxTestFormSustainOn(fid) {
  return !!(MXTEST_FORM_SUSTAIN[fid] &&
    mxMatToggle("formation", "sustainAll", "sustain_" + fid));
}
function mxTestFormSustainReady(fid, kind) {
  return mxTestFormSustainOn(fid) &&
    mxTest.sustainFxImgState[fid + ":" + kind] === "loaded";
}
// 持久/邊界 sheet 地面繪製：16 格無縫循環，中心對玩家、直徑
// 520×大小倍率覆蓋半徑 260 聚氣圈、縱向壓扁貼地面，地面層
// 繪製唔遮人物；alphaKey 實色正常疊加。
function mxTestDrawFormSustainSheet(g, fid, kind, cx, cy, elapsedSec,
    periodSec, alpha) {
  var img = mxTestAlphaCanvasFor("form" + kind + ":" + fid);
  if (!img || !(img.naturalWidth || img.width)) return false;
  var size = mxMatParam("formation", "size") || 1;
  var squash = mxMatParam("formation", "squash") || 0.78;
  var bright = mxMatParam("formation", "brightness") || 1;
  var frame = Math.floor(
    ((elapsedSec % periodSec) + periodSec) % periodSec / periodSec * 16);
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  var d = 520 * size;
  // fx3-168 第9項：持久陣圖中圈（228）細過聚氣邊界（260）
  if (kind === "sustain" && mxTestAuditOn(9))
    d *= mxTestAuditRingRadii().sustain / 260;
  g.save();
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = alpha == null ? 0.95 : alpha;
  if (bright !== 1) {
    var filterOk = false;
    try {
      g.filter = "brightness(" + bright + ")";
      filterOk = String(g.filter).indexOf("brightness") >= 0;
    } catch (e) {}
    if (!filterOk && bright < 1) g.globalAlpha *= bright;
  }
  g.drawImage(img, sx, sy, 256, 256,
    cx - d / 2, cy - d * squash / 2, d, d * squash);
  g.restore();
  return true;
}
// 面板試放聚氣邊界：常駐預覽幾秒慢慢睇範圍；素材開關關咗就出
// 程式虛線版，同一掣直接對照。純視覺，唔套用任何陣技。
function mxTestTryBorderPreview(fid) {
  if (!mxTest.active || !char || dead) return;
  var f = MXTEST_FORM_SUSTAIN[fid];
  if (!f) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  var material = mxTestFormSustainReady(fid, "border");
  if (mxTestFormSustainOn(fid) && !material) {
    mxLoadFormSustainImage(fid, "border");
    showToast(f.name + "聚氣邊界素材未載入完，今次用程式虛線後備。",
      2600);
  }
  var sec = mxTestParam("formation", "sustainPreviewSec") || 6;
  mxTest.borderPreview = {
    fid: fid, material: material,
    start: performance.now(), until: Date.now() + sec * 1000
  };
  showToast(f.name + "聚氣邊界" + (material ? "素材" : "程式虛線") +
    "預覽 " + sec + " 秒，範圍係半徑 260 聚氣圈。", 3000);
}

// ---- fx3-161 敵人預警紋理（煞氣＋裂紋，混合做法）----
// 形狀/鋸齒邊/填充進度照舊程式畫，輪廓即判定；紋理只裁剪入
// 形狀入面，幀序跟倒數進度映射 16 格階梯。煞氣黑底 alphaKey；
// 裂紋真透明（縮 1024 轉 webp 保 alpha）直接疊。普通怪淡紅、
// Boss 深紅加金邊。只喺測試空間，正式預警照舊程式版。
var MXTEST_WARN = {
  shaqi: { name: "煞氣填充紋理", src: "assets/fx-warn-shaqi.webp",
    alphaKey: true },
  crack: { name: "地面裂紋紋理", src: "assets/fx-warn-crack.webp",
    alphaKey: false }
};
function mxLoadWarnImage(kind, deferAlpha) {
  var f = MXTEST_WARN[kind];
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("warn:" + kind, f.src, mxTest.warnImgState,
    kind, f.alphaKey,
    function (out) {
      mxTest.warnImg[kind] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(f.name + "載入失敗，暫用程式預警後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return Object.keys(MXTEST_WARN).map(function (kind) {
    return mxTestSheetItem("warn:" + kind, "預警", 2,
      MXTEST_WARN[kind].name, mxTest.warnImgState, kind,
      function () { return mxLoadWarnImage(kind, true); });
  });
});
function mxTestLoadWarnImages() {
  Object.keys(MXTEST_WARN).forEach(function (kind) {
    mxLoadWarnImage(kind);
  });
}
function mxTestWarnOn(kind) {
  return mxMatToggle("telegraph", "warnAll", "warn_" + kind);
}
function mxTestWarnFrame(k) {
  // 幀跟倒數進度：0→第 1 格（最淡/最疏），落招→第 16 格
  return Math.max(0, Math.min(15, Math.floor(k * 16)));
}
function mxTestWarnBounds(t) {
  if (t.shape === "line") {
    var ex = t.x + Math.cos(t.angle) * t.len;
    var ey = t.y + Math.sin(t.angle) * t.len;
    var pad = t.width / 2 + 40;
    return { x0: Math.min(t.x, ex) - pad, x1: Math.max(t.x, ex) + pad,
      y0: Math.min(t.y, ey) - pad, y1: Math.max(t.y, ey) + pad };
  }
  return { x0: t.x - t.r, x1: t.x + t.r, y0: t.y - t.r, y1: t.y + t.r };
}
function mxTestDrawWarnTiles(g, img, frame, b, tile, alpha, off) {
  if (!img || !(img.naturalWidth || img.width)) return false;
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  g.save();
  g.globalAlpha = alpha;
  // 平鋪對齊世界座標格，形狀移動紋理唔跟住游水；裁剪由呼叫方做
  var x0 = Math.floor((b.x0 - off) / tile) * tile + off;
  var y0 = Math.floor((b.y0 - off) / tile) * tile + off;
  for (var x = x0; x < b.x1; x += tile)
    for (var y = y0; y < b.y1; y += tile)
      g.drawImage(img, sx, sy, 256, 256, x, y, tile, tile);
  g.restore();
  return true;
}
function mxTestDrawTeleMat(t, boss) {
  var k = 1 - Math.max(0, t.t) / t.dur; // 0→1 倒數進度，照舊
  var frame = mxTestWarnFrame(k);
  var flash = k >= 0.85 && Math.sin(k * 90) > 0; // 落招前閃爍
  ctx.save();
  ctx.lineJoin = "round";
  // 底填：程式色（普通淡紅／Boss 深紅），填充進度照舊
  mxTelePath(t);
  ctx.fillStyle = boss
    ? "rgba(190,30,40," + (0.18 + 0.24 * k) + ")"
    : "rgba(229,72,77," + (0.10 + 0.15 * k) + ")";
  ctx.fill();
  // 紋理裁剪入形狀：煞氣濃度＋裂紋疏密跟進度幀
  ctx.save();
  mxTelePath(t); ctx.clip();
  var b = mxTestWarnBounds(t);
  if (mxTestWarnOn("shaqi")) {
    mxTestDrawWarnTiles(ctx, mxTestAlphaCanvasFor("warn:shaqi"),
      frame, b, 240, boss ? 0.9 : 0.55, 0);
  }
  if (mxTestWarnOn("crack") &&
      mxTest.warnImgState.crack === "loaded") {
    mxTestDrawWarnTiles(ctx, mxTest.warnImg.crack,
      frame, b, 240, boss ? 0.85 : 0.5, 120);
  }
  // 倒數填充圈照舊（中心向外填滿，填滿落招）
  ctx.fillStyle = "rgba(255,90,60," + (0.26 * k) + ")";
  if (t.shape === "line") {
    var ux = Math.cos(t.angle), uy = Math.sin(t.angle);
    ctx.beginPath();
    ctx.arc(t.x + ux * t.len * k, t.y + uy * t.len * k,
      t.width * 0.75, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(t.x, t.y, t.r * k, 0, Math.PI * 2);
    ctx.fill();
  }
  if (flash) {
    ctx.fillStyle = "rgba(255,240,220,0.35)";
    ctx.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
  }
  ctx.restore();
  // 鋸齒輪廓照舊（輪廓即判定）：暗描邊＋紅邊，Boss 加金邊
  mxTelePath(t);
  ctx.strokeStyle = "rgba(43,33,24,0.85)"; ctx.lineWidth = 7;
  ctx.stroke();
  mxTelePath(t);
  ctx.strokeStyle = flash ? "#ffffff" : (boss ? "#d92632" : "#e5484d");
  ctx.lineWidth = 3.6; ctx.stroke();
  if (boss) {
    mxTelePath(t);
    ctx.strokeStyle = "rgba(242,209,107,0.9)"; ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  ctx.restore();
}
var _mxTestOrigMxTeleDraw = mxTeleDraw;
mxTeleDraw = function () {
  if (!mxMatToggle("telegraph", "warnAll") ||
      (mxTest.warnImgState.shaqi !== "loaded" &&
       mxTest.warnImgState.crack !== "loaded")) {
    // 未載入完程式預警後備，同時觸發懶載入（節流）
    if (mxMatToggle("telegraph", "warnAll")) {
      mxMatEnsureLoad("warn:shaqi", mxTest.warnImgState.shaqi,
        function () { mxLoadWarnImage("shaqi"); });
      mxMatEnsureLoad("warn:crack", mxTest.warnImgState.crack,
        function () { mxLoadWarnImage("crack"); });
    }
    return _mxTestOrigMxTeleDraw();
  }
  mxTele.forEach(function (t) {
    mxTestDrawTeleMat(t, !!(t.src && t.src.boss));
  });
  // 衝鋒預警線（沙蠍 0.55 秒／Boss 0.95 秒，真怪出招路徑）
  monsters.forEach(function (m) {
    if (m.dead || m.chargeState !== 1) return;
    mxTestDrawTeleMat({ shape: "line",
      x: m.mxChargeX != null ? m.mxChargeX : m.x,
      y: m.mxChargeY != null ? m.mxChargeY : m.y,
      angle: Math.atan2(m.chargeDy || 0, m.chargeDx || 1),
      len: 250, width: 110, t: Math.max(0, m.chargeT),
      dur: m.boss ? 0.95 : 0.55 }, !!m.boss);
  });
  monsters.forEach(function (m) {
    if (m.dead || !m.mx16Telegraph) return;
    var tt = m.mx16Telegraph;
    mxTestDrawTeleMat({ shape: "circle", x: tt.x, y: tt.y, r: tt.r,
      t: Math.max(0, tt.t), dur: 0.95 }, true);
  });
};
// 面板試放預警：普通版直線 0.55 秒淡紅／Boss 版紅圈 0.95 秒深紅
// 金邊；純睇效果唔扣血（raw 0，damagePlayer 測試守衛忽略）。
function mxTestTryWarn(boss) {
  if (!mxTest.active || !char || dead) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTestLoadWarnImages();
  if (boss) {
    mxTeleAdd({ shape: "circle", x: player.x, y: player.y, r: 140,
      dur: 0.95, src: null, raw: 0,
      label: "Boss預警試放 · 紅圈行開", hitLabel: "試放落招" });
  } else {
    mxTeleAdd({ shape: "line", x: player.x + 330, y: player.y,
      len: 320, width: 96, angle: Math.PI, dur: 0.55, src: null,
      raw: 0, label: "普通預警試放 · 側閃", hitLabel: "試放落招" });
  }
}


// ---- fx3-162 投射物本體＋命中火花 ----
// 對應表（spawnProjectile 時按形狀/速度/敵我標記，判定唔郁）：
// shape=arrow 弓普攻=箭；speed 760 弓技貫穿/三連=箭；
// speed 800 暗器技五鏢扇射=飛鏢（自轉）；speed 780 暗器內功
// 連射=針；speed 700 內功氣勁連射=氣勁彈；hostile 怪物遠程
// 噴吐/施法=氣勁彈染色；隊友遠程 680=氣勁彈。暗器普攻即時
// 命中冇飛行本體，唔套。技能素材模式本身藏投射物繪製照舊。
var MXTEST_PROJ = {
  arrow: { name: "箭矢", src: "assets/proj-arrow.png", w: 52, h: 13 },
  dart: { name: "飛鏢", src: "assets/proj-dart.png", w: 30, h: 30,
    spin: 16 },
  needle: { name: "暗器針", src: "assets/proj-needle.png", w: 42, h: 11 },
  bolt: { name: "氣勁彈", src: "assets/proj-bolt.png", w: 46, h: 23 }
};
var MXTEST_HIT = {
  spark: { name: "普通命中火花", src: "assets/fx-hit-spark.webp",
    d: 92 },
  crit: { name: "會心爆發", src: "assets/fx-hit-crit.webp", d: 150 },
  block: { name: "格擋盾光", src: "assets/fx-hit-block.webp", d: 110 }
};
// 火花格時（ms，合共 200）：最盛第 4 格（index 3）36–66ms
// 對準命中瞬間，之後快速消散；尾格全黑唔用。
var MXTEST_HIT_FRAME_W = [8, 12, 16, 30, 28, 24, 20, 18,
  14, 10, 8, 6, 4, 2, 0, 0];
var MXTEST_HIT_CAP = 12;
function mxTestHitFrameAt(elapsedSec, totalSec) {
  if (!(totalSec > 0)) return 15;
  var ms = elapsedSec / totalSec * 200 + 0.001, acc = 0;
  for (var i = 0; i < 16; i++) {
    acc += MXTEST_HIT_FRAME_W[i];
    if (ms < acc) return i;
  }
  return 15;
}
function mxLoadProjImage(kind, deferAlpha) {
  var f = MXTEST_PROJ[kind];
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("proj:" + kind, f.src, mxTest.projImgState,
    kind, false,
    function (out) {
      mxTest.projImg[kind] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(f.name + "載入失敗，暫用程式投射物後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
function mxLoadHitImage(kind, deferAlpha) {
  var f = MXTEST_HIT[kind];
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("hit:" + kind, f.src, mxTest.hitImgState,
    kind, true,
    function (out) {
      mxTest.hitImg[kind] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(f.name + "載入失敗，暫用程式命中後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  var out = Object.keys(MXTEST_PROJ).map(function (kind) {
    return mxTestSheetItem("proj:" + kind, "投射物", 2,
      MXTEST_PROJ[kind].name, mxTest.projImgState, kind,
      function () { return mxLoadProjImage(kind, true); });
  });
  Object.keys(MXTEST_HIT).forEach(function (kind) {
    out.push(mxTestSheetItem("hit:" + kind, "命中火花", 2,
      MXTEST_HIT[kind].name, mxTest.hitImgState, kind,
      function () { return mxLoadHitImage(kind, true); }));
  });
  return out;
});
function mxTestLoadProjHitImages() {
  Object.keys(MXTEST_PROJ).forEach(function (k) { mxLoadProjImage(k); });
  Object.keys(MXTEST_HIT).forEach(function (k) { mxLoadHitImage(k); });
}
function mxTestProjOn(kind) {
  return !!(mxMatToggle("gameplayfx", "projAll", "proj_" + kind) &&
    mxTest.projImgState[kind] === "loaded");
}
function mxTestHitOn(kind) {
  return !!(mxMatToggle("gameplayfx", "hitAll", "hit_" + kind) &&
    mxTest.hitImgState[kind] === "loaded");
}
function mxTestProjKindFor(opts) {
  opts = opts || {};
  if (opts.shape === "arrow") return "arrow";
  if (opts.hostile) return "bolt";
  if (opts.speed === 760) return "arrow";
  if (opts.speed === 800) return "dart";
  if (opts.speed === 780) return "needle";
  return "bolt";
}
function mxTestProjAngle(pr) {
  if (pr.straight) return Math.atan2(pr.vy, pr.vx);
  if (pr.hostile)
    return Math.atan2((player.y - 34) - pr.y, player.x - pr.x);
  if (pr.target)
    return Math.atan2((pr.target.y - 36) - pr.y, pr.target.x - pr.x);
  return 0;
}
function mxTestProjTinted(kind, color) {
  var key = kind + "|" + color;
  if (mxTest.projTint[key]) return mxTest.projTint[key];
  var img = mxTest.projImg[kind];
  if (!img || typeof document === "undefined") return img;
  var cv = document.createElement("canvas");
  cv.width = img.naturalWidth || img.width;
  cv.height = img.naturalHeight || img.height;
  var g = cv.getContext("2d");
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = "source-atop";
  g.globalAlpha = 0.45; // 半染：保留原圖明暗，形狀照認得出
  g.fillStyle = color;
  g.fillRect(0, 0, cv.width, cv.height);
  mxTest.projTint[key] = cv;
  return cv;
}
function mxTestDrawProjectileMat(pr) {
  var kind = pr.mxTestProjKind;
  var f = MXTEST_PROJ[kind];
  if (!f || !mxTestProjOn(kind)) return false;
  var img = (pr.hostile && pr.color)
    ? mxTestProjTinted(kind, pr.color) : mxTest.projImg[kind];
  if (!img || !(img.naturalWidth || img.width)) return false;
  var size = mxMatParam("gameplayfx", "projSize") || 1;
  var ang = mxTestProjAngle(pr) +
    (f.spin ? (pr.life || 0) * f.spin : 0);
  ctx.save();
  ctx.translate(pr.x, pr.y);
  ctx.rotate(ang);
  ctx.drawImage(img, -f.w * size / 2, -f.h * size / 2,
    f.w * size, f.h * size);
  ctx.restore();
  return true;
}
function mxTestSpawnHitFx(kind, x, y) {
  if (!mxTestHitOn(kind)) {
    if (mxMatToggle("gameplayfx", "hitAll", "hit_" + kind))
      mxMatEnsureLoad("hit:" + kind, mxTest.hitImgState[kind],
        function () { mxLoadHitImage(kind); });
    return false;
  }
  var list = effects.filter(function (ef) {
    return ef.form === "mxhitfx";
  });
  if (list.length >= MXTEST_HIT_CAP) {
    if (kind === "spark") return false; // 群戰普通火花超額唔出
    var old = null;
    for (var i = 0; i < effects.length; i++) {
      if (effects[i].form === "mxhitfx" &&
          effects[i].hitKind === "spark") { old = effects[i]; break; }
    }
    if (old) effects.splice(effects.indexOf(old), 1);
    else return false;
  }
  effects.push({ kind: "v2", form: "mxhitfx", hitKind: kind,
    x: x, y: y, angle: 0, range: MXTEST_HIT[kind].d,
    life: 0, max: 0.2 });
  return true;
}
function mxTestDrawHitFx(ef) {
  var img = mxTestAlphaCanvasFor("hit:" + ef.hitKind);
  if (!img || !(img.naturalWidth || img.width)) return;
  var size = mxMatParam("gameplayfx", "hitSize") || 1;
  var d = MXTEST_HIT[ef.hitKind].d * size;
  var frame = mxTestHitFrameAt(ef.life, ef.max);
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(img, sx, sy, 256, 256,
    ef.x - d / 2, ef.y - d / 2, d, d);
  ctx.restore();
}
function mxTestTryHitFx(kind) {
  if (!mxTest.active || !char || dead) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTestLoadProjHitImages();
  if (!mxTestSpawnHitFx(kind, player.x + 150, player.y - 36))
    showToast(MXTEST_HIT[kind].name +
      "未載入完或者開關關咗，載入後再試。", 2600);
}
function mxTestTryProj(kind) {
  if (!mxTest.active || !char || dead) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTestLoadProjHitImages();
  // 純視覺試射：raw 0 唔扣血（damageMonster 會出 1 傷，所以
  // 唔入真判定——直接入 projectiles 標記試射，飛完自消）
  var ang = -0.35;
  projectiles.push({ x: player.x - 260, y: player.y - 90,
    target: null, raw: 0, opts: { mxTestTrial: true }, speed: 620, delay: 0,
    hostile: false, color: "#f2d16b", life: 0, straight: true,
    travel: 0, vx: Math.cos(ang) * 620, vy: Math.sin(ang) * 620,
    maxTravel: 620, mxTestProjKind: kind, mxTestTrialProj: true });
}

// ---- fx3-163 真技閃光＋地面衝擊波 ----
// 觸發點 mxFx3TrueRelease（前搖完、判定開始嗰刻，03 呼叫）：
// 素材版開住兼載入完，就收起程式 trueflash（全屏閃光＋金紅
// 雙環），改播兩張素材；大字/震屏/粒子喺原函數照舊出，判定
// 傷害唔經呢度。關開關/未載入完即程式版後備，唔會冇閃光。
var MXTEST_TRUEFX = {
  flash: { name: "真技閃光", src: "assets/fx-true-flash.webp",
    d: 540, peak: 7,
    frameW: [12, 12, 14, 14, 16, 18, 20, 60,
      60, 58, 56, 54, 52, 50, 48, 46] },
  shock: { name: "真技衝擊波", src: "assets/fx-true-shockwave.webp",
    d: 880, squash: 0.45, peak: 8,
    frameW: [20, 20, 22, 24, 26, 28, 30, 34,
      60, 58, 56, 54, 52, 50, 48, 46] }
};
function mxTestTrueFrameAt(kind, elapsedSec, totalSec) {
  var w = MXTEST_TRUEFX[kind].frameW, sum = 0, i;
  for (i = 0; i < 16; i++) sum += w[i];
  if (!(totalSec > 0)) return 15;
  var ms = elapsedSec / totalSec * sum + 0.001, acc = 0;
  for (i = 0; i < 16; i++) {
    acc += w[i];
    if (ms < acc) return i;
  }
  return 15;
}
function mxLoadTrueImage(kind, deferAlpha) {
  var f = MXTEST_TRUEFX[kind];
  if (!f) return Promise.resolve("error");
  return mxTestSheetLoad("truefx:" + kind, f.src,
    mxTest.trueImgState, kind, true,
    function (out) {
      mxTest.trueImg[kind] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast(f.name + "載入失敗，暫用程式真技閃光後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return Object.keys(MXTEST_TRUEFX).map(function (kind) {
    return mxTestSheetItem("truefx:" + kind, "真技閃光", 2,
      MXTEST_TRUEFX[kind].name, mxTest.trueImgState, kind,
      function () { return mxLoadTrueImage(kind, true); });
  });
});
function mxTestLoadTrueImages() {
  Object.keys(MXTEST_TRUEFX).forEach(function (k) {
    mxLoadTrueImage(k);
  });
}
function mxTestTrueOn(kind) {
  return !!(mxMatToggle("gameplayfx", "trueAll", "true_" + kind) &&
    mxTest.trueImgState[kind] === "loaded");
}
// 真技觸發後呼叫：兩款都開先收起程式版；淨開一款就程式版
// 照出再疊嗰款，方便逐款對照邊款取代邊部分。
function mxTestSpawnTrueFx() {
  if (!mxTest.active && !mxMatEnabled()) return false;
  ["flash", "shock"].forEach(function (kind) {
    if (mxMatToggle("gameplayfx", "trueAll", "true_" + kind))
      mxMatEnsureLoad("truefx:" + kind, mxTest.trueImgState[kind],
        function () { mxLoadTrueImage(kind); });
  });
  var flashOn = mxTestTrueOn("flash"), shockOn = mxTestTrueOn("shock");
  if (!flashOn && !shockOn) return false;
  if (flashOn && shockOn) {
    for (var i = effects.length - 1; i >= 0; i--) {
      if (effects[i].form === "trueflash") {
        effects[i].mxTestSuppressed = true;
        break;
      }
    }
  }
  if (shockOn) effects.push({ kind: "v2", form: "mxtruefx",
    trueKind: "shock", x: player.x, y: player.y + 3,
    angle: 0, range: MXTEST_TRUEFX.shock.d, life: 0, max: 0.7 });
  if (flashOn) effects.push({ kind: "v2", form: "mxtruefx",
    trueKind: "flash", x: player.x, y: player.y - 34,
    angle: 0, range: MXTEST_TRUEFX.flash.d, life: 0, max: 0.7 });
  return true;
}
function mxTestDrawTrueFx(ef) {
  var img = mxTestAlphaCanvasFor("truefx:" + ef.trueKind);
  if (!img || !(img.naturalWidth || img.width)) return;
  var f = MXTEST_TRUEFX[ef.trueKind];
  var size = mxMatParam("gameplayfx", "trueSize") || 1;
  // fx3-168 第11項：衝擊波氣勢倍率（畫喺數字大字之下照舊）
  if (ef.trueKind === "shock")
    size *= mxMatParam("audit", "shockMul") || 1;
  var d = f.d * size, h = d * (f.squash || 1);
  var frame = mxTestTrueFrameAt(ef.trueKind, ef.life, ef.max);
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(img, sx, sy, 256, 256,
    ef.x - d / 2, ef.y - h / 2, d, h);
  ctx.restore();
}
// 面板試放：純視覺觸發真技演出（大字/震屏/閃光衝擊波），
// 唔放招唔扣血；關開關試放即程式版，方便對照。
function mxTestTryTrueFx() {
  if (!mxTest.active || !char || dead) return;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTestLoadTrueImages();
  mxFx3TrueRelease({ name: "試放" });
}

// ---- fx3-161 召喚真怪（普通四型＋Boss，真 AI 出招）----
// 用現有怪種：爪擊小呆呆（melee 非獸非大）、咬擊野狼（獸型）、
// 噴吐月牙白鷺（ranged 投射物）、重擊沙蠍（charger 衝鋒預警線
// ＋拍地款）；Boss 華清黃虎／刑天／渤海蛟王（大招預警圈扇線
// 輪替＋衝鋒）。血攻按玩家能力縮放（唔改正式數值表），等級跟
// 玩家免等級壓制；經驗銀兩歸零＋killMonster 測試截走，零獎勵。
var MXTEST_SUMMONS = {
  claw: { type: "small", label: "爪擊 · 小呆呆" },
  bite: { type: "wolf", label: "咬擊 · 野狼" },
  spit: { type: "egret", label: "噴吐 · 月牙白鷺" },
  slam: { type: "scorpion", label: "重擊 · 沙蠍" }
};
function mxTestSummonList() {
  return monsters.filter(function (m) { return m.mxTestSummon; });
}
function mxTestSummonOne(type, kind, x, y) {
  var base = MONSTER_TYPES[type];
  if (!base) return null;
  var d = derived(char);
  var boss = !!base.boss;
  var hp = Math.round(Math.max(60, d.atk || 20) * (boss ? 170 : 26));
  var atk = Math.round((d.def || 0) * 0.6 +
    d.maxHp * (boss ? 0.055 : 0.032));
  var m = monster(8000 + (mxTest.summonSeq++), type, x, y, {
    lv: char.level, hp: hp, atk: Math.max(1, atk),
    exp: 0, silverMin: 1, silverMax: 1, aggro: true
  });
  m.mxTestSummon = kind;
  m.aggroRange = 9999; // 測試召喚唔脫戰，專心試出招
  m.mxTeleCd = boss ? 2.2 : m.mxTeleCd; // Boss 早啲出第一招預警
  monsters.push(m);
  return m;
}
function mxTestSummon(kind) {
  if (!mxTest.active || !char || dead) return;
  var count = kind === "boss" ? 1
    : Math.max(1, Math.round(mxTestParam("summon", "count") || 1));
  var type = kind === "boss"
    ? (mxTestParam("summon", "bossType") || "tiger")
    : MXTEST_SUMMONS[kind].type;
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  for (var i = 0; i < count; i++) {
    var ang = -0.6 + i * (Math.PI * 2 / Math.max(4, count));
    var rad = kind === "boss" ? 340 : 300;
    var x = Math.max(140, Math.min(2260,
      player.x + Math.cos(ang) * rad));
    var y = Math.max(140, Math.min(1460,
      player.y + Math.sin(ang) * rad * 0.8));
    mxTestSummonOne(type, kind, Math.round(x), Math.round(y));
  }
  zoneMonsters[MXTEST_ZONE] = monsters;
  showToast("召喚咗 " + count + " 隻" +
    (MONSTER_TYPES[type] ? MONSTER_TYPES[type].name : type) +
    "（真 AI 出招，零獎勵，打死自動重生）。", 3200);
}
function mxTestClearSummons() {
  if (!mxTest.active) return;
  var gone = mxTestSummonList();
  monsters = monsters.filter(function (m) { return !m.mxTestSummon; });
  zoneMonsters[MXTEST_ZONE] = monsters;
  for (var i = mxTele.length - 1; i >= 0; i--)
    if (mxTele[i].src && mxTele[i].src.mxTestSummon)
      mxTele.splice(i, 1);
  projectiles = projectiles.filter(function (pr) { return !pr.hostile; });
  if (target && target.mxTestSummon) { clearTarget(); autoAtk = false; }
  renderTarget();
  showToast(gone.length
    ? "清走咗 " + gone.length + " 隻召喚怪。"
    : "而家冇召喚怪。", 2400);
}
function mxTestRespawnSummons() {
  if (!mxTest.active) return;
  var list = mxTestSummonList();
  list.forEach(function (m) {
    m.dead = false; m.hp = m.maxHp; m.x = m.homeX; m.y = m.homeY;
    m.aggro = true; m.dots = []; m.stun = 0; m.slow = 0;
    m.chargeState = 0; m.mxSwing = null; m.mxCast = null;
    if (m.boss) m.mxTeleCd = 2.2;
  });
  showToast(list.length
    ? list.length + " 隻召喚怪回滿返原位。"
    : "而家冇召喚怪，先召喚啦。", 2400);
}

// 黑底素材轉透明：亮度做 alpha、色相拉返全飽和，正常疊加先保得住
// 純紅呢類會俾 lighter 洗淡嘅顏色。失敗就返原圖，唔好成招冇咗。
function mxTestAlphaKeyImage(img) {
  try {
    var c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    var g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    var data = g.getImageData(0, 0, c.width, c.height);
    var px = data.data;
    for (var i = 0; i < px.length; i += 4) {
      var a = Math.max(px[i], px[i + 1], px[i + 2]);
      if (a > 0) {
        px[i] = Math.min(255, px[i] * 255 / a);
        px[i + 1] = Math.min(255, px[i + 1] * 255 / a);
        px[i + 2] = Math.min(255, px[i + 2] * 255 / a);
      }
      px[i + 3] = a;
    }
    g.putImageData(data, 0, 0);
    return c;
  } catch (e) { return img; }
}
function mxLoadFxImage(sid, deferAlpha) {
  if (!MXTEST_FX[sid]) return Promise.resolve("error");
  return mxTestSheetLoad("fx:" + sid, MXTEST_FX[sid].src,
    mxTest.fxImgState, sid, !!MXTEST_FX[sid].alphaKey,
    function (out) {
      mxTest.fxImg[sid] = out;
      if (mxTest.active) mxTestRenderPanel();
    },
    function () {
      if (mxTest.active) {
        showToast("技能特效素材載入失敗，暫用程式特效後備。", 3000);
        mxTestRenderPanel();
      }
    }, deferAlpha);
}
mxTestPreloadSource(function () {
  return Object.keys(MXTEST_FX).map(function (sid) {
    var def = (typeof skillDef === "function") ? skillDef(sid) : null;
    return mxTestSheetItem("fx:" + sid, "技能特效", 0,
      (def ? def.name : sid) + "特效", mxTest.fxImgState, sid,
      function () { return mxLoadFxImage(sid, true); });
  });
});
function mxTestLoadFxImages() {
  Object.keys(MXTEST_FX).forEach(mxLoadFxImage);
}
// 非均速格時：1–4 快 35ms、5–8 稍停 55ms（命中第 7–8 格）、9–16 快收 40ms
var MXTEST_FRAME_W = [35, 35, 35, 35, 55, 55, 55, 55,
  40, 40, 40, 40, 40, 40, 40, 40]; // 合共 680ms
function mxTestFrameStart(idx, totalSec) {
  var acc = 0;
  for (var i = 0; i < idx && i < 16; i++) acc += MXTEST_FRAME_W[i];
  return acc / 680 * totalSec;
}
function mxTestFrameAt(elapsedSec, totalSec) {
  if (!(totalSec > 0)) return 15;
  var ms = elapsedSec / totalSec * 680 + 0.001, acc = 0;
  for (var i = 0; i < 16; i++) {
    acc += MXTEST_FRAME_W[i];
    if (ms < acc) return i;
  }
  return 15;
}
function mxTestApplyTrueSkill(on) {
  if (!char) return;
  if (!char.m7) char.m7 = {};
  if (!char.m7.trueSkills) char.m7.trueSkills = {};
  WEAPON_ORDER.forEach(function (wt) { char.m7.trueSkills[wt] = !!on; });
  hudCache = "";
  renderSkills(); renderHud();
}
function mxTestEquipWeaponType(wt, quiet) {
  if (!char) return;
  if (wt === "orig") {
    if (char.testWeapon) {
      char.testWeapon = null;
      _testGearObj = null;
      hudCache = "";
      renderSkills(); renderHud();
      if (!quiet) showToast("已還原原本武器。", 2000);
    }
    return;
  }
  if (!WEAPON_TYPES[wt]) return;
  var origUid = char.testWeapon ? char.testWeapon.origUid
    : char.equipped.weapon;
  var ids = Object.keys(GEAR_DEFS).filter(function (id) {
    return GEAR_DEFS[id].slot === "weapon" && GEAR_DEFS[id].wtype === wt;
  }).sort(function (a, b) {
    return (GEAR_DEFS[a].lv || 1) - (GEAR_DEFS[b].lv || 1);
  });
  if (!ids.length) return;
  var pick = ids[0];
  ids.forEach(function (id) {
    if ((GEAR_DEFS[id].lv || 1) <= char.level) pick = id;
  });
  char.testWeapon = { def: pick, origUid: origUid || null };
  _testGearObj = null;
  hudCache = "";
  renderSkills(); renderHud();
  if (!quiet) {
    showToast("測試武器：" + WEAPON_TYPES[wt].name + "（" +
      GEAR_DEFS[pick].name + "）。全招已臨時解鎖，技能掣分頁 1–4 睇招。", 2800);
  }
}

mxTestRegister({
  id: "fx", cat: "fx", catLabel: "技能特效",
  title: "技能特效素材試點",
  desc: "刀系五招＋劍系五招＋槍系五招＋拳系五招＋弓系五招＋暗器系五招＋內功十招素材版共四十招：旋風斬、怒劈華山、破軍斬、斷浪斬、狂龍斬、蒼松迎客、月迷津渡、三燕投林、流星趕月、天外飛仙、橫掃千軍、烏龍擺尾、風馳電掣、毒蛇出洞、回馬槍、野球亂舞、闖少林、羅漢推山、分筋錯骨、降龍十八掌、穿雲箭、連珠箭、暴雨梨花、落日弓、羿射九日、七月流火、銀鞍照影、破魂針、漫天花雨、孔雀翎、金鐘護體、吐納回元、紅蓮吐焰、雪燕歸巢、風雷破、回春訣、厚土護身、大漠孤煙、滄海潮生、五合歸元（4×4 黑底圖，四十招齊）。判定唔郁，素材只取代畫面；未載入完用程式特效後備。全招入場已臨時解鎖，唔改學習狀態。正式玩法已用素材版（設定可切程式版）；呢度開關滑桿只影響測試空間。",
  controls: [
    { key: "fxAll", type: "toggle", label: "素材版（全體）", def: true,
      desc: "關咗全部返程式版；開住再逐招揀。",
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_whirl", type: "toggle", label: "旋風斬素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_fury", type: "toggle", label: "怒劈華山素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_pojun", type: "toggle", label: "破軍斬素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_duanlang", type: "toggle", label: "斷浪斬素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_kuanglong", type: "toggle", label: "狂龍斬素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_cangsong", type: "toggle", label: "蒼松迎客素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_yuemi", type: "toggle", label: "月迷津渡素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_sanyan", type: "toggle", label: "三燕投林素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_liuxing", type: "toggle", label: "流星趕月素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_tianwai", type: "toggle", label: "天外飛仙素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_hengsao", type: "toggle", label: "橫掃千軍素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_wulong", type: "toggle", label: "烏龍擺尾素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_fengchi", type: "toggle", label: "風馳電掣素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_dushe", type: "toggle", label: "毒蛇出洞素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_huima", type: "toggle", label: "回馬槍素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_yeqiu", type: "toggle", label: "野球亂舞素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_chuanshaolin", type: "toggle", label: "闖少林素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_luohan", type: "toggle", label: "羅漢推山素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_fenjin", type: "toggle", label: "分筋錯骨素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_xianglong", type: "toggle", label: "降龍十八掌素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_chuanyun", type: "toggle", label: "穿雲箭素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_lianzhu", type: "toggle", label: "連珠箭素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_baoyu", type: "toggle", label: "暴雨梨花素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_luori", type: "toggle", label: "落日弓素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_yishe", type: "toggle", label: "羿射九日素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_qiyue", type: "toggle", label: "七月流火素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_yinan", type: "toggle", label: "銀鞍照影素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_pohun", type: "toggle", label: "破魂針素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_mantian", type: "toggle", label: "漫天花雨素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_kongque", type: "toggle", label: "孔雀翎素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_jinzhong", type: "toggle", label: "金鐘護體素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_tuna", type: "toggle", label: "吐納回元素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_honglian", type: "toggle", label: "紅蓮吐焰素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_xueyan", type: "toggle", label: "雪燕歸巢素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_fenglei", type: "toggle", label: "風雷破素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_huichun", type: "toggle", label: "回春訣素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_houtuo", type: "toggle", label: "厚土護身素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_damo", type: "toggle", label: "大漠孤煙素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_canghai", type: "toggle", label: "滄海潮生素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "fx_wuhe", type: "toggle", label: "五合歸元素材", def: true,
      onChange: function (v) { if (v) mxTestLoadFxImages(); } },
    { key: "buffDisplay", type: "toggle", label: "持續效果顯示", def: true,
      desc: "金鐘／吐納／回春／厚土／五合常駐唔播完整圖：腳下主題色橢圓環加上升粒子（呼吸透明）、金鐘前後拆層、HUD 細圖示倒數圈、就快完閃兩下；多個一齊腳環分圈分色。關咗對照舊顯示。",
      onChange: function () { mxTestRenderBuffHud(); } },
    { key: "duration", type: "slider", label: "播放全程", def: 0.68,
      min: 0.4, max: 1.2, step: 0.01, unit: "秒",
      desc: "非均速：起勢快、爆發稍停（命中第 7–8 格）、消散快收。普通招預設 0.68 秒，真技 0.9 秒。" },
    { key: "size", type: "slider", label: "大小倍率", def: 1,
      min: 0.5, max: 1.8, step: 0.05, unit: "×",
      desc: "基準直徑＝判定範圍×2×1.1；斷浪斬預設收細到 0.78 倍唔遮玩家，拳系五招同暗器五招預設放大 1.2 倍補黑邊。" },
    { key: "brightness", type: "slider", label: "亮度", def: 1,
      min: 0.4, max: 1.8, step: 0.05, unit: "×",
      desc: "斷浪斬正式檔預設提亮 1.08 倍加對比，浪形企理啲又唔過曝。" },
    { key: "trueSkill", type: "toggle", label: "真技臨時解鎖", def: false,
      desc: "開咗六武器真招即時試放（狂龍斬變真・狂龍斬），離場還原。",
      onChange: function (v) {
        mxTestApplyTrueSkill(v);
        var cur = mxTestParam("fx", "duration");
        if (v && cur === 0.68) MXTEST_PARAMS.fx.duration = 0.9;
        if (!v && cur === 0.9) MXTEST_PARAMS.fx.duration = 0.68;
      } },
    { key: "weapon", type: "select", label: "武器即切", def: "orig",
      options: [["orig", "原本"], ["blade", "刀"], ["sword", "劍"],
        ["spear", "槍"], ["fist", "拳"], ["bow", "弓"], ["dart", "暗器"]],
      desc: "即切即試嗰把武器全招，唔入背包、唔改裝備。",
      onChange: function (v) {
        if (MXTEST_PARAMS.attack) MXTEST_PARAMS.attack.weapon = v;
        if (MXTEST_PARAMS.raise) MXTEST_PARAMS.raise.weapon = v;
        mxTestEquipWeaponType(v);
        if (v !== "orig") mxTestLoadAtkFxStages(v);
        mxTestLoadRaiseImages(currentWeaponType(char));
      } }
  ]
});

// fx3-152 普攻特效登記：逐武器開關對照程式普攻，武器即切同
// 技能特效分頁共用（兩邊參數同步）。
mxTestRegister({
  id: "attack", cat: "attack", catLabel: "普攻特效",
  title: "六武器普通攻擊特效素材試點",
  desc: "刀劍槍拳弓暗器普攻素材版：播約 0.25 秒起勢快、第 6 格最盛對準命中、之後快速消散，連擊三段各用對應素材（二段同亮、三段略光氣勢遞增），第三段附加打擊唔再程式混搭；旋轉到攻擊方向、大小跟判定範圍。弓只出離弦氣勁、箭照程式畫，暗器銀光跟住飛向目標。整體刻意弱過技能特效，唔搶氣勢。逐武器開關對照程式普攻；只喺測試空間生效，正式普攻照舊。",
  controls: [
    { key: "atkAll", type: "toggle", label: "普攻素材版（全體）", def: true,
      desc: "關咗六武器全部返程式普攻；開住再逐武器揀。",
      onChange: function (v) { if (v) mxTestLoadAtkFxImages(); } }
  ].concat(["blade", "sword", "spear", "fist", "bow", "dart"].map(
    function (wt) {
      return { key: "atk_" + wt, type: "toggle",
        label: MXTEST_ATK_FX[wt].name + "素材", def: true,
        onChange: function (v) { if (v) mxTestLoadAtkFxStages(wt); } };
    })).concat([
    { key: "duration", type: "slider", label: "普攻播放全程", def: 0.25,
      min: 0.18, max: 0.4, step: 0.01, unit: "秒",
      desc: "預設 0.25 秒：第 6 格最盛約喺 0.09 秒對準命中，之後快速消散，連打唔疊眼花。" },
    { key: "size", type: "slider", label: "普攻大小倍率", def: 1,
      min: 0.5, max: 1.8, step: 0.05, unit: "×",
      desc: "基準跟武器判定範圍，主體尖端約到判定距離；調大調細只改畫面。" },
    { key: "brightness", type: "slider", label: "普攻亮度", def: 1,
      min: 0.4, max: 1.8, step: 0.05, unit: "×",
      desc: "素材本身約技能三分一亮，預設唔提亮，唔搶技能氣勢。" },
    { key: "weapon", type: "select", label: "武器即切", def: "orig",
      options: [["orig", "原本"], ["blade", "刀"], ["sword", "劍"],
        ["spear", "槍"], ["fist", "拳"], ["bow", "弓"], ["dart", "暗器"]],
      desc: "即切即試嗰把武器普攻，唔入背包、唔改裝備。",
      onChange: function (v) {
        if (MXTEST_PARAMS.fx) MXTEST_PARAMS.fx.weapon = v;
        if (MXTEST_PARAMS.raise) MXTEST_PARAMS.raise.weapon = v;
        mxTestEquipWeaponType(v);
        if (v !== "orig") mxTestLoadAtkFxStages(v);
        mxTestLoadRaiseImages(currentWeaponType(char));
      } }
  ])
});

// fx3-156 六武器抬手三格登記：全體＋逐武器開關對照冇抬手版
// （行走圖＋程式武器揮動）；武器即切同技能／普攻分頁參數同步。
mxTestRegister({
  id: "raise", cat: "raise", catLabel: "抬手動作",
  title: "六武器抬手三格試點",
  desc: "刀劍槍拳弓暗器普攻同技能出招播抬手三格：atk1 起勢、atk2 出手對準普攻特效最盛格同命中時刻（弓對放箭、暗器對擲出）、atk3 收勢接返行走圖；連擊三段共用同一組，靠特效分段。四方向全長武器，人物中心同腳底對位唔跳位，袍色髮色跟你揀嘅色。套裝人像只喺裝備頁大圖，地圖本來係基本衫行走圖，所以抬手照播基本衫版唔會突然換衫。逐武器開關對照冇抬手版；只喺測試空間生效，正式玩法照舊，判定傷害節奏唔郁。",
  controls: [
    { key: "raiseAll", type: "toggle", label: "抬手三格（全體）", def: true,
      desc: "關咗六武器全部返冇抬手版；開住再逐武器揀。",
      onChange: function (v) {
        if (v) mxTestLoadRaiseImages(currentWeaponType(char));
        else mxTest.raiseAnim = null;
      } }
  ].concat(["blade", "sword", "spear", "fist", "bow", "dart"].map(
    function (wt) {
      return { key: "raise_" + wt, type: "toggle",
        label: MXTEST_RAISE_WEAPONS[wt] + "抬手三格", def: true,
        onChange: function (v) {
          if (v) mxTestLoadRaiseImages(wt);
          else if (mxTest.raiseAnim && mxTest.raiseAnim.wt === wt)
            mxTest.raiseAnim = null;
        } };
    })).concat([
    { key: "weapon", type: "select", label: "武器即切", def: "orig",
      options: [["orig", "原本"], ["blade", "刀"], ["sword", "劍"],
        ["spear", "槍"], ["fist", "拳"], ["bow", "弓"], ["dart", "暗器"]],
      desc: "切武器即試嗰把抬手；唔入背包、唔改裝備。",
      onChange: function (v) {
        if (MXTEST_PARAMS.fx) MXTEST_PARAMS.fx.weapon = v;
        if (MXTEST_PARAMS.attack) MXTEST_PARAMS.attack.weapon = v;
        mxTestEquipWeaponType(v);
        if (v !== "orig") mxTestLoadAtkFxStages(v);
        mxTestLoadRaiseImages(currentWeaponType(char));
      } }
  ])
});

// fx3-157 境界氣場登記：開關對照程式圓圈版，可預覽另一款，
// 大小同循環時間即時調；亮度照素材唔加，唔搶技能特效。
mxTestRegister({
  id: "aura", cat: "aura", catLabel: "境界氣場",
  title: "化境／極魔氣場素材試點",
  desc: "化境金色氣場、極魔紅黑魔氣十六格無縫循環纏身，取代程式雙環光點同腳下黃圈；後層全圖喺人物後、前層只裁腳邊下半截淡疊喺人物前，唔遮上半身同名牌。跟境界自動揀款，亦可以預覽另一款對照（未行儀式都試得到）。素材本身刻意弱，亮度唔加，打怪出招唔搶技能特效。關咗即刻返程式圓圈版對照；只喺測試空間生效，正式玩法照舊。",
  controls: [
    { key: "auraAll", type: "toggle", label: "氣場素材版", def: true,
      desc: "關咗返程式雙環加光點同腳下黃圈；開住循環播素材氣場。",
      onChange: function (v) { if (v) mxLoadAuraImage(); } },
    { key: "kind", type: "select", label: "氣場款式", def: "auto",
      options: [["auto", "跟境界"], ["huajing", "化境金色預覽"],
        ["jimo", "極魔紅黑預覽"]],
      desc: "跟境界：化境用金色、極魔用紅黑；預覽可以試另一款，唔改境界。",
      onChange: function () { mxLoadAuraImage(); } },
    { key: "size", type: "slider", label: "氣場大小倍率", def: 1,
      min: 0.7, max: 1.4, step: 0.05, unit: "×",
      desc: "預設主體約 108 闊、129 高，同舊程式雙環相若；調大調細只改畫面。" },
    { key: "duration", type: "slider", label: "循環一圈", def: 1.6,
      min: 0.8, max: 3, step: 0.1, unit: "秒",
      desc: "十六格無縫循環一圈嘅時間；預設 1.6 秒慢慢纏，太快會眼花搶招式。" }
  ]
});


// fx3-165 層數星塵／buff 環／天氣登記：分開開關對照程式版。
mxTestRegister({
  id: "orbit", cat: "orbit", catLabel: "層數/buff/天氣",
  title: "層數星塵＋buff煙霧環＋天氣紋理試點",
  desc: "層數星塵環繞出招先出現（平時唔常駐）、按武器染色、層數越高光點越密越亮加拖尾，同化境／極魔火焰常駐分工；buff 常駐腳下煙霧環壓扁貼地加上升光點、逐個分圈分色，金鐘分層同 HUD 倒數照舊；天氣雨／雪／花瓣紋理全屏平鋪。逐項開關對照程式版；只喺測試空間生效，正式玩法照舊，判定數值唔郁。",
  controls: [
    { key: "layerAll", type: "toggle", label: "層數星塵素材版", def: true,
      desc: "開住出招顯示星塵環繞、程式層數橢圓同上升粒子收起；關咗返程式版常駐橢圓對照。",
      onChange: function (v) { if (v) mxLoadOrbitFxImage("orbit"); } },
    { key: "layerPick", type: "slider", label: "試放層數（0跟實際）",
      def: 0, min: 0, max: 10, step: 1, unit: "層",
      desc: "0 跟招式實際層數；揀 1–10 出招同試放都用指定層數，方便對照密度亮度。" },
    { key: "layerSize", type: "slider", label: "星塵大小倍率", def: 1,
      min: 0.6, max: 1.6, step: 0.05, unit: "×" },
    { key: "tryLayer", type: "action", label: "試放層數星塵",
      desc: "收起面板純視覺顯示約兩秒，唔扣血唔出招；層數跟上面滑桿（0 用實際最高層）。",
      onChange: function () { mxTestTryLayerOrbit(); } },
    { key: "buffMat", type: "toggle", label: "buff腳環素材版", def: true,
      desc: "開住煙霧環加上升光點取代程式橢圓環同粒子；關咗返程式版對照。金鐘前後分層、HUD 倒數、尾段閃爍照舊。",
      onChange: function (v) {
        if (v) { mxLoadOrbitFxImage("buffRing"); mxLoadOrbitFxImage("buffRise"); }
      } },
    { key: "weather", type: "select", label: "天氣紋理", def: "off",
      options: [["off", "關閉"], ["rain", "雨"], ["snow", "雪"],
        ["petal", "花瓣"]],
      desc: "全屏紋理平鋪試三款；只喺測試空間，唔改正式天氣同存檔設定。",
      onChange: function (v) { if (v !== "off") mxLoadOrbitFxImage(v); } },
    { key: "weatherAlpha", type: "slider", label: "天氣濃度倍率", def: 1,
      min: 0.3, max: 1.4, step: 0.05, unit: "×" }
  ]
});


// fx3-167 人物持續狀態登記：逐款開關＋疊加組合預設。
mxTestRegister({
  id: "bodyfx", cat: "bodyfx", catLabel: "人物狀態",
  title: "人物持續狀態十款＋疊加規則試點",
  desc: "護體／治療／中毒／燃燒／冰凍／暈眩／加速／攻升／防升／無敵十款十六格循環。全身型（無敵＞護體＞燃燒＞中毒＞攻升＞防升）同一時間只顯示最重要一款，其餘降做腳下染色煙霧環加 HUD 圖示；局部型治療／冰凍／暈眩／加速照顯示唔降級。有狀態開住化境／極魔氣場自動降一半透明，熄晒還原；燃燒貼身細圈同氣場大火焰拉開。試放純視覺，唔真加狀態效果。關全體開關返程式環加單字記號對照；只喺測試空間，正式玩法照舊。",
  controls: [
    { key: "bodyAll", type: "toggle", label: "人物狀態素材版（全體）",
      def: true,
      desc: "關咗開住嘅狀態全部返程式腳環加頭頂單字記號對照，氣場透明度還原。",
      onChange: function (v) {
        if (v) MXTEST_BODY_FX.forEach(function (f) {
          if (mxTestParam("bodyfx", "body_" + f.id))
            mxLoadBodyFxImage(f.id);
        });
        mxTestRenderBuffHud();
      } }
  ].concat(MXTEST_BODY_FX.map(function (f) {
    return { key: "body_" + f.id, type: "toggle",
      label: f.name + (f.kind === "full" ? "（全身型）" : "（局部型）"),
      def: false,
      desc: f.kind === "full"
        ? "全身型優先序 " + f.pri + "：同其他全身型一齊開，輸咗降做腳下環加 HUD 圖示。"
        : "局部型：唔佔全身位，同其他狀態一齊開照顯示。",
      onChange: function (v) {
        if (v) mxLoadBodyFxImage(f.id);
        mxTestRenderBuffHud();
      } };
  })).concat([
    { key: "preset_jimo", type: "action",
      label: "組合：極魔＋燃燒＋護體",
      desc: "護體贏全身位，燃燒降腳環加 HUD，極魔氣場降半透明。",
      onChange: function () { mxTestBodyPreset("preset_jimo"); } },
    { key: "preset_huajing_inv", type: "action",
      label: "組合：化境＋無敵",
      desc: "無敵光柱全身顯示，化境氣場降半透明做底層。",
      onChange: function () {
        mxTestBodyPreset("preset_huajing_inv");
      } },
    { key: "preset_huajing_burn_poison", type: "action",
      label: "組合：化境＋燃燒＋中毒",
      desc: "燃燒貼身細圈贏，中毒降紫色腳環加 HUD，氣場降半。",
      onChange: function () {
        mxTestBodyPreset("preset_huajing_burn_poison");
      } },
    { key: "preset_shield_atk_def", type: "action",
      label: "組合：護體＋攻升＋防升",
      desc: "護體鐘贏，攻升紅環／防升金環分圈加 HUD 圖示。",
      onChange: function () {
        mxTestBodyPreset("preset_shield_atk_def");
      } },
    { key: "size", type: "slider", label: "狀態大小倍率", def: 1,
      min: 0.6, max: 1.5, step: 0.05, unit: "×",
      desc: "燃燒基準 118 貼身細圈、護體 170、無敵 182、氣場 150；倍率一齊縮放比例不變。" },
    { key: "duration", type: "slider", label: "循環一圈", def: 1.6,
      min: 0.8, max: 3, step: 0.1, unit: "秒",
      desc: "十六格無縫循環一圈時間，預設同氣場一樣 1.6 秒。" }
  ])
});


// fx3-168 衝突審查登記：16 項逐項開關＋試放＋時間滑桿。
mxTestRegister({
  id: "audit", cat: "audit", catLabel: "衝突審查",
  title: "人物一次性八款＋素材衝突審查 16 項流程試點",
  desc: "升級光柱／死亡化墨／復活金焰／傳送出入漩渦／聚氣完成青環／受擊白閃／真技會心爆發八款入測試空間，連審查清單 16 項流程修改逐項試：逐項開關開係新流程、關係舊流程對照，試放掣即試，時間滑桿真機調。fx3-172：升級光柱更高更長（高度／時長滑桿）；死亡唔彈窗，改浮動字「你已倒下」加人物旁細掣原地／安全區復活。fx3-173：倒下／半跪復活人物圖 48 張入駐，化墨後換倒地圖、金焰中段半跪撐起。傳送唔真切圖、死亡唔真死（唔扣經驗唔跌裝）；正式玩法流程完全唔郁，離場全還原。",
  controls: [
    { key: "a1", type: "toggle", def: true,
      label: "1 傳送出入流程",
      desc: "開：主動傳送先播傳送出淡出→切圖→傳送入淡入；行路過邊界唔播。關：即時切換舊流程對照。" },
    { key: "try_a1", type: "action", label: "試放 1 主動傳送",
      desc: "模擬馬車／傳送點／組隊傳送：淡出、東移模擬切圖、淡入。",
      onChange: function () { mxTestAuditTryTeleport(); } },
    { key: "try_a1walk", type: "action", label: "試放 1 行路過邊界",
      desc: "自然轉圖唔播漩渦，唔拖慢探索。",
      onChange: function () { mxTestAuditTryWalkBoundary(); } },
    { key: "tpDur", type: "slider", label: "傳送出／入各播",
      def: 0.5, min: 0.2, max: 1.2, step: 0.05, unit: "秒" },
    { key: "a2", type: "toggle", def: true,
      label: "2 死亡流程（唔彈窗）",
      desc: "開：化墨灰化後唔彈窗，人物上方浮動字「你已倒下」停留，人物兩旁細掣原地復活／安全區復活，倒下期間唔郁得唔出得招。關：死亡視窗即彈遮人舊流程對照。" },
    { key: "try_a2", type: "action", label: "試放 2 死亡化墨",
      desc: "唔真死；化墨後浮字加人物旁兩細掣揀復活方式。",
      onChange: function () { mxTestAuditTryDeath(); } },
    { key: "deathDur", type: "slider", label: "化墨灰化播",
      def: 0.8, min: 0.3, max: 1.6, step: 0.05, unit: "秒" },
    { key: "a3", type: "toggle", def: true,
      label: "3 復活金焰流程",
      desc: "開：撳復活掣後金焰淡入，期間無敵鎖操作，播完先郁得；安全區復活先傳送出入移去場地入口安全位再金焰。關：撳掣即企起舊流程。" },
    { key: "try_a3", type: "action", label: "試放 3 復活金焰",
      desc: "直接試復活淡入同無敵窗（淡入期間怪打唔入）。",
      onChange: function () { mxTestAuditTryRevive(); } },
    { key: "reviveDur", type: "slider", label: "復活淡入播",
      def: 0.7, min: 0.3, max: 1.4, step: 0.05, unit: "秒" },
    { key: "downPose", type: "toggle", def: true,
      label: "倒下復活人物圖",
      desc: "開：化墨播完換倒地圖（跟武器方向、袍色照換），復活金焰頭段倒地、中段半跪撐起、尾段企姿；安全區傳送到埗先金焰半跪。關：返 fx3-172 灰化企姿佔位對照（第 2 項關就舊彈窗）。",
      onChange: function (v) {
        if (v) mxTestLoadDownPoseImages();
      } },
    { key: "revivePoseAt", type: "slider",
      label: "半跪圖切入時點",
      def: 0.25, min: 0, max: 0.6, step: 0.05, unit: "比例",
      desc: "金焰播到幾多比例由倒地換半跪撐起圖（尾段 80% 還原企姿固定）。" },
    { key: "a4", type: "toggle", def: true,
      label: "4 升級光柱更高更長",
      desc: "開：光柱拉高加上升金粒／地面擴散環／頂光暈，播得更長，提示延遲到播完先出。關：舊版原尺寸原時長（0.9 秒）加彈窗即出對照。" },
    { key: "try_a4", type: "action", label: "試放 4 升級光柱",
      onChange: function () { mxTestAuditTryLevelup(); } },
    { key: "levelDur", type: "slider", label: "升級光柱播",
      def: 1.9, min: 0.9, max: 3, step: 0.05, unit: "秒" },
    { key: "levelHeight", type: "slider", label: "升級光柱高度",
      def: 1.75, min: 1, max: 2.6, step: 0.05, unit: "×",
      desc: "垂直拉高倍率（舊版 1× 約高 216）；預設 1.75× 約高 378，闊度只加少少唔糊。" },
    { key: "a5", type: "toggle", def: true,
      label: "5 聚氣完成同步提示",
      desc: "開：人物青環＋陣法掣／下方分類列脈動同步，唔靠單一位置。關：淨人物青環舊版。" },
    { key: "try_a5", type: "action", label: "試放 5 聚氣完成",
      onChange: function () { mxTestAuditTryCharge(); } },
    { key: "a6", type: "toggle", def: true,
      label: "6 會心／受擊二揀一",
      desc: "開：會心爆發只用真技會心、普通會心用火花；受擊白閃只限玩家受擊。關：真技會心／受擊兩張疊舊版對照。真打法：開真技臨時解鎖放招打木人、召喚怪打你試。" },
    { key: "try_a6", type: "action",
      label: "試放 6 會心火花／爆發／白閃並排",
      onChange: function () { mxTestAuditTryCritHit(); } },
    { key: "a7", type: "toggle", def: true,
      label: "7 持久陣圖原地展開",
      desc: "開：陣圖定死發動原地、範圍即判定，行開唔跟人。關：跟人移動舊版對照。" },
    { key: "try_a7", type: "action", label: "試放 7 持久陣圖錨點",
      desc: "陣圖預覽 9 秒，試放後行開睇佢留原地定跟人。",
      onChange: function () { mxTestAuditTrySustainAnchor(); } },
    { key: "a8", type: "toggle", def: true,
      label: "8 室內停天氣",
      desc: "開：室內地圖（茶館／客棧）停天氣紋理，室外照播、遮罩之下播。關：室內照落雨舊版。" },
    { key: "try_a8", type: "action",
      label: "試放 8 模擬入茶館／返室外",
      desc: "自動開雨紋理再切換室內模擬，睇室內停唔停。",
      onChange: function () { mxTestAuditTryIndoorWeather(); } },
    { key: "a9", type: "toggle", def: true,
      label: "9 地面環半徑分級",
      desc: "開：buff 環貼腳細（r40）、持久陣圖中圈（r228）、聚氣邊界最外（r260），三層唔黐埋。關：舊半徑對照。" },
    { key: "try_a9", type: "action", label: "試放 9 三層環分級",
      onChange: function () { mxTestAuditTryRings(); } },
    { key: "a10", type: "toggle", def: true,
      label: "10 星塵前搖先亮爆發降淡",
      desc: "開：出招前搖星塵先亮到最光，技能爆發嗰刻降淡唔搶主體。關：全程同亮舊版。真打法放招一樣行新包絡。" },
    { key: "try_a10", type: "action", label: "試放 10 星塵包絡",
      onChange: function () { mxTestAuditTryLayer(); } },
    { key: "layerDim", type: "slider", label: "爆發後星塵亮度",
      def: 0.35, min: 0.1, max: 0.8, step: 0.05, unit: "×" },
    { key: "a11", type: "toggle", def: true,
      label: "11 真技衝擊波氣勢",
      desc: "衝擊波貼地畫喺傷害數字同真技大字之下已定；呢度調氣勢倍率真機驗夠唔夠勁。" },
    { key: "try_a11", type: "action", label: "試放 11 真技閃光衝擊波",
      onChange: function () { mxTestTryTrueFx(); } },
    { key: "shockMul", type: "slider", label: "衝擊波大小倍率",
      def: 1, min: 0.8, max: 1.6, step: 0.05, unit: "×" },
    { key: "a12", type: "toggle", def: true,
      label: "12 抬手跟袍色／光邊保留",
      desc: "抬手圖跟行走圖袍色換色、武器光暈同防具光邊保留；套裝人像只喺裝備頁，待套裝定案先處理（同套裝光環排最後同因）。" },
    { key: "try_a12", type: "action", label: "試放 12 抬手動作",
      onChange: function () { mxTestAuditTryRaise(); } },
    { key: "a13", type: "toggle", def: true,
      label: "13 箭雨程式線單發素材",
      desc: "開：箭雨量多保留程式線，素材箭同時最多 6 支、超出自動程式線；單發先用素材。關：全部素材箭舊版。" },
    { key: "try_a13", type: "action", label: "試放 13 箭雨＋單發箭",
      onChange: function () { mxTestAuditTryArrowRain(); } },
    { key: "a14", type: "toggle", def: true,
      label: "14 群怪普攻上限遠怪降淡",
      desc: "開：怪普攻素材同時上限跟滑桿，遠怪降淡、超額遠怪唔出。關：無上限全亮舊版。召喚真怪群打一樣行。" },
    { key: "try_a14", type: "action", label: "試放 14 群怪普攻 12 吓",
      onChange: function () { mxTestAuditTryMobSwarm(); } },
    { key: "mobCap", type: "slider", label: "怪普攻同時上限",
      def: 6, min: 3, max: 12, step: 1, unit: "吓" },
    { key: "a15", type: "toggle", def: true,
      label: "15 預警濃度跟進度",
      desc: "煞氣／裂紋幀跟倒數進度百分比映射（0.55 秒短預警都行足淡到濃），唔跟絕對時間；已定做法，呢度試放驗讀法。" },
    { key: "try_a15", type: "action",
      label: "試放 15 普通預警（0.55 秒）",
      onChange: function () { mxTestTryWarn(false); } },
    { key: "a16", type: "toggle", def: true,
      label: "16 開面板氣場降幀",
      desc: "開：控制面板開住嗰陣化境／極魔氣場降到約 4fps 循環，收面板還原全幀。關：開面板照全幀舊版。" },
    { key: "try_a16", type: "action", label: "試放 16 開面板睇氣場",
      onChange: function () { mxTestAuditTryPanelAura(); } },
    { key: "onceSize", type: "slider", label: "一次性特效大小倍率",
      def: 1, min: 0.6, max: 1.5, step: 0.05, unit: "×",
      desc: "八款一齊縮放，人物中心錨點不變。" }
  ]
});

// fx3-169 人物互動登記：三款逐款開關試放對照程式版。
mxTestRegister({
  id: "interact", cat: "interact", catLabel: "人物互動",
  title: "人物互動第三批三款＋打坐盤腿圖試點",
  desc: "打坐氣流環／被鎖定閃現／任務可交金感嘆號三款，加打坐盤腿人物圖 24 張（六武器四方向）入測試空間（釣魚、低血警告、隊長標記已取消唔做）。打坐接真打坐狀態，盤腿圖跟當前武器加方向、坐底對腳底唔跳位，氣流環腳底錨取代程式綠橢圓加上升粒子；被鎖定只喺新怪首次鎖定嗰吓閃現 0.6 秒，持續鎖定唔常駐唔重播；任務可交金感嘆號錨 NPC 頭頂取代程式記號，唔遮名牌。逐款開關對照舊版／程式版；只喺測試空間，正式玩法照舊。",
  controls: [
    { key: "ix_pose", type: "toggle", def: true,
      label: "打坐盤腿人物圖",
      desc: "開：打坐換盤腿圖（跟武器方向、袍色照換）加氣流環。關：fx3-169 舊版對照，企姿壓縮加氣流環（氣流環再關就程式綠橢圓）。",
      onChange: function (v) { if (v) mxTestLoadMeditatePoseImages(); } },
    { key: "ix_meditate", type: "toggle", def: true,
      label: "打坐氣流環素材",
      desc: "開：打坐播青綠氣流環循環、程式綠橢圓同上升粒子收起。關：返程式版對照（盤腿圖開關獨立）。",
      onChange: function (v) { if (v) mxLoadInteractFxImage("meditate"); } },
    { key: "try_meditate", type: "action",
      label: "試放打坐（開／收功）",
      desc: "真打坐狀態：回復照計（離場還原），推搖桿／攻擊／被打中斷；再撳收功。",
      onChange: function () { mxTestTryMeditate(); } },
    { key: "ix_locked", type: "toggle", def: true,
      label: "被鎖定閃現素材",
      desc: "開：紅準星收縮閃現 0.6 秒。關：程式紅準星環對照。召喚真怪首次鎖定你一樣觸發。",
      onChange: function (v) { if (v) mxLoadInteractFxImage("locked"); } },
    { key: "try_locked", type: "action",
      label: "試放被鎖定（鎖定／解除）",
      desc: "首次鎖定閃現一次，持續鎖定唔重播；再撳解除，解除後再鎖先再閃。",
      onChange: function () { mxTestTryLocked(); } },
    { key: "ix_quest", type: "toggle", def: true,
      label: "任務可交感嘆號素材",
      desc: "開：金感嘆號光暈循環錨 NPC 頭頂。關：程式金圓記號對照。「?」記號照程式版。",
      onChange: function (v) { if (v) mxLoadInteractFxImage("quest"); } },
    { key: "try_quest", type: "action",
      label: "試放任務可交（假 NPC 開／收）",
      desc: "召假 NPC 企喺東邊睇頭頂記號同名牌距離；再撳收起。",
      onChange: function () { mxTestTryQuestNpc(); } },
    { key: "size", type: "slider", label: "互動特效大小倍率",
      def: 1, min: 0.6, max: 1.5, step: 0.05, unit: "×",
      desc: "三款一齊縮放，錨點（腳底／頭頂）不變。" },
    { key: "duration", type: "slider", label: "循環一圈（打坐／任務）",
      def: 1.6, min: 0.8, max: 3, step: 0.1, unit: "秒",
      desc: "打坐氣流環同任務感嘆號十六格循環時間；被鎖定固定 0.6 秒閃現。" }
  ]
});

// fx3-166 程式畫取消登記：三樣預設取消，逐項開返對照。
mxTestRegister({
  id: "progfx", cat: "progfx", catLabel: "程式畫取消",
  title: "取消前搖光圈／補充粒子／水面波紋試點",
  desc: "規劃第一步：測試空間預設取消出招前搖光圈（十字敵我記號保留）、技能補充粒子（前搖吸入同命中補充批；命中火花、真技粒子、拖尾保留）、水面波紋（試放水池對照）。逐項開返即刻對照；只喺測試空間，正式玩法照舊，前搖時間同判定唔郁。",
  controls: [
    { key: "windupRing", type: "toggle", label: "出招前搖光圈", def: false,
      desc: "預設取消收縮光圈，淨留十字（友方）／鋸齒環（敵方）記號加抬手動作；開返對照舊光圈。長前搖大招反應夠唔夠真機試。" },
    { key: "skillParticles", type: "toggle", label: "技能補充粒子", def: false,
      desc: "預設取消前搖吸入粒子同命中補充爆發粒子；命中火花素材、真技爆發粒子、投射物拖尾保留，素材主體唔受影響。開返對照。" },
    { key: "waterRipple", type: "toggle", label: "水面波紋", def: false,
      desc: "預設取消水面白色波紋弧；測試場地冇水，撳下面試放水池對照。正式地圖池塘唔受影響。" },
    { key: "tryWater", type: "action", label: "試放水面波紋對照",
      desc: "收起面板喺前方畫一池水約四秒，波紋跟上面開關。",
      onChange: function () { mxTestTryWater(); } }
  ]
});

// fx3-154 怪普攻特效登記：逐款開關＋試放對照程式版，五行揀嚟
// 試染色（真怪跟返佢自己五行）。木人樁唔還手，試放由樁向玩家
// 放；真怪物路徑（近戰揮斬／遠程射擊）喺測試空間同樣換素材。
mxTestRegister({
  id: "mobattack", cat: "mobattack", catLabel: "怪普攻特效",
  title: "怪物＋Boss普通攻擊特效素材試點",
  desc: "普通怪爪擊／咬擊／遠程噴吐／重擊拍地＋Boss巨爪撕裂／拍地衝擊波／扇形吐息／遠程爆發共八款：播約四分一秒（Boss略長）、第 6 格最盛對準命中、之後快速消散；方向旋轉到目標，Boss拍地同遠程爆發中心爆發唔旋轉。素材中性白灰，程式按怪物五行染色。逐款開關對照程式版，逐款試放由木人樁向你放；測試空間入面普攻命中圓圈已移除，素材版程式版都淨素材／弧加傷害數字。只喺測試空間生效，正式玩法照舊。",
  controls: [
    { key: "mobAll", type: "toggle", label: "怪普攻素材版（全體）", def: true,
      desc: "關咗八款全部返程式版；開住再逐款揀。",
      onChange: function (v) { if (v) mxTestLoadMobFxImages(); } },
    { key: "element", type: "select", label: "試放五行染色", def: "fire",
      options: [["metal", "金"], ["wood", "木"], ["earth", "土"],
        ["water", "水"], ["fire", "火"], ["none", "無（白灰）"]],
      desc: "試放嗰陣染邊種五行色；真怪跟返佢自己五行。" }
  ].concat(MXTEST_MOB_FX.reduce(function (out, f) {
    out.push({ key: "mob_" + f.id, type: "toggle",
      label: f.name + "素材", def: true,
      onChange: function (v) { if (v) mxLoadMobFxImage(f.id); } });
    out.push({ key: "try_" + f.id, type: "action",
      label: "試放" + f.name,
      desc: "收起面板即試；關咗素材就程式版對照。",
      onChange: function () { mxTestTryMobFx(f.id); } });
    return out;
  }, [])).concat([
    { key: "duration", type: "slider", label: "怪普攻播放全程", def: 0.25,
      min: 0.18, max: 0.4, step: 0.01, unit: "秒",
      desc: "普通怪預設 0.25 秒第 6 格對準命中；Boss 自動略長約 0.34 秒。" },
    { key: "size", type: "slider", label: "怪普攻大小倍率", def: 1,
      min: 0.5, max: 1.8, step: 0.05, unit: "×",
      desc: "基準跟體型：普通怪約 175–215、Boss 約 285–345；只改畫面。" },
    { key: "brightness", type: "slider", label: "怪普攻亮度", def: 1,
      min: 0.4, max: 1.8, step: 0.05, unit: "×",
      desc: "普通怪約玩家普攻亮、Boss 略光但低過技能，預設唔提亮。" }
  ])
});

// fx3-148 陣法特效登記：逐陣開關對照程式版＋逐陣試放。試放唔使
// 聚氣／隊友（測試空間本身唔聚氣），先畫程式聚氣圈，素材最盛格
// 先套用真陣技（判定／傷害／buff 照 mxFormApplySkill，唔改數值）；
// 關素材就即時行返程式版。面板試放會自動收起面板睇效果。
mxTestRegister({
  id: "formation", cat: "formation", catLabel: "陣法特效",
  title: "陣法八陣陣圖素材試點",
  desc: "一字長蛇、四象、八卦、雁行、天罡、地載、風后、火麟八陣俯視圓形陣圖：聚氣照舊程式圈，素材只取代發動爆發，地面層展開、中心對聚氣圈中心、直徑跟判定圈半徑 260、縱向壓扁貼地面，唔遮人物。播約 0.95 秒，最盛第 7–8 格先生效。持續型四象／地載／雁行／風后之後改地面環常駐加 HUD 倒數。八陣另有持久陣圖＋聚氣邊界素材齊套：聚氣邊界取代虛線框、持續陣（四象／雁行／地載／風后）持續期間持久陣圖常駐循環取代程式地面環（爆發陣長蛇／八卦／天罡／火麟試放後純視覺預覽），逐陣開關同試放邊界可對照程式版。逐陣開關可對照程式版；正式玩法已用素材版，呢度只影響測試空間。",
  controls: [
    { key: "formAll", type: "toggle", label: "陣圖素材版（全體）", def: true,
      desc: "關咗八陣全部返程式版；開住再逐陣揀。",
      onChange: function (v) {
        if (v) mxTestLoadFormationFxImages();
        mxTestRenderBuffHud();
      } }
  ].concat(MXTEST_FORM_FX.reduce(function (out, f) {
    out.push({ key: "form_" + f.fid, type: "toggle",
      label: f.name + "素材", def: true,
      desc: f.buffKey
        ? "持續型：發動播陣圖一次，之後地面環常駐加 HUD 倒數。"
        : "發動型：陣圖地面展開，最盛格生效。",
      onChange: function (v) {
        if (v) mxTestLoadFormationFxImages();
        mxTestRenderBuffHud();
      } });
    out.push({ key: "try_" + f.fid, type: "action",
      label: "試放" + f.name,
      desc: "收起面板即試；素材版先見程式聚氣圈，陣圖最盛格生效。",
      onChange: function () { mxTestTryFormation(f.fid); } });
    return out;
  }, [])).concat([
    { key: "sustainAll", type: "toggle",
      label: "持久陣圖＋聚氣邊界素材（八陣）", def: true,
      desc: "開：聚氣邊界取代程式虛線框、持續陣期間持久陣圖常駐循環取代程式地面環；關：全部返程式虛線／地面環對照。只喺測試空間，正式照舊。",
      onChange: function (v) {
        if (v) mxTestLoadFormationFxImages();
        else {
          mxTest.borderPreview = null;
          mxTest.sustainPreview = null;
        }
      } }
  ]).concat(MXTEST_FORM_FX.reduce(function (out, f) {
    out.push({ key: "sustain_" + f.fid, type: "toggle",
      label: f.name + "持久陣圖＋聚氣邊界", def: true,
      desc: f.buffKey
        ? "持續期間持久陣圖地面常駐循環取代程式地面環，HUD 倒數照舊；聚氣階段邊界覆蓋聚氣圈範圍。"
        : "爆發陣冇持續窗口：試放後持久陣圖純視覺常駐預覽，唔改判定／持續時間；熄開關即停預覽。聚氣階段邊界取代虛線框。",
      onChange: function (v) {
        if (v) {
          mxLoadFormSustainImage(f.fid, "sustain");
          mxLoadFormSustainImage(f.fid, "border");
        } else {
          if (mxTest.borderPreview &&
              mxTest.borderPreview.fid === f.fid)
            mxTest.borderPreview = null;
          if (mxTest.sustainPreview &&
              mxTest.sustainPreview.fid === f.fid)
            mxTest.sustainPreview = null;
        }
      } });
    out.push({ key: "try_border_" + f.fid, type: "action",
      label: "試放" + f.name + "聚氣邊界",
      desc: "收起面板常駐預覽邊界幾秒，睇形狀同範圍讀唔讀到；關咗素材開關就出程式虛線版對照。",
      onChange: function () { mxTestTryBorderPreview(f.fid); } });
    return out;
  }, [])).concat([
    { key: "sustainPreviewSec", type: "slider",
      label: "邊界／爆發陣持久預覽時間", def: 6,
      min: 3, max: 12, step: 1, unit: "秒",
      desc: "聚氣邊界試放同爆發陣持久陣圖預覽常駐幾耐，純視覺。" }
  ]).concat([
    { key: "duration", type: "slider", label: "陣圖播放全程", def: 0.95,
      min: 0.9, max: 1, step: 0.01, unit: "秒",
      desc: "非均速格時照技能素材：起勢快、爆發稍停（第 7–8 格生效）、消散快收。" },
    { key: "size", type: "slider", label: "陣圖大小倍率", def: 1,
      min: 0.7, max: 1.3, step: 0.05, unit: "×",
      desc: "預設直徑 520，啱啱覆蓋半徑 260 聚氣圈；調大調細只改畫面，判定唔郁。" },
    { key: "squash", type: "slider", label: "縱向壓扁", def: 0.78,
      min: 0.6, max: 0.95, step: 0.01, unit: "×",
      desc: "預設 0.78 同聚氣圈縱比一致，貼地面透視；太圓會似立起塊圖，太扁陣紋會擠。" },
    { key: "brightness", type: "slider", label: "陣圖亮度", def: 1,
      min: 0.4, max: 1.8, step: 0.05, unit: "×",
      desc: "八陣已去背實色，預設唔使提亮；滑桿即時調。" }
  ])
});
mxTestRegister({
  id: "telegraph", cat: "telegraph", catLabel: "敵人預警",
  title: "敵人預警紋理試點（煞氣＋裂紋）",
  desc: "混合做法：預警形狀、鋸齒邊同填充進度照舊程式畫，輪廓即判定範圍企圈外唔中招；煞氣紋理平鋪裁剪入形狀入面，濃度跟倒數進度由淡到深，裂紋疊加由疏到密，落招前閃爍。普通怪淡紅、Boss 深紅加金邊。真怪出招（召喚 Boss 大招、沙蠍衝鋒蓄力線）同下面試放都行到；關開關即返程式版對照。只喺測試空間，正式預警照舊。",
  controls: [
    { key: "warnAll", type: "toggle", label: "預警紋理素材版（全體）",
      def: true,
      desc: "關咗全部返程式預警；開住再逐款揀煞氣／裂紋。",
      onChange: function (v) { if (v) mxTestLoadWarnImages(); } },
    { key: "warn_shaqi", type: "toggle", label: "煞氣填充紋理",
      def: true,
      desc: "16 格濃度階梯跟倒數進度，越近落招越濃。",
      onChange: function (v) { if (v) mxLoadWarnImage("shaqi"); } },
    { key: "warn_crack", type: "toggle", label: "地面裂紋紋理",
      def: true,
      desc: "真透明裂紋 16 格疏密階梯，疊喺煞氣上面由疏到密。",
      onChange: function (v) { if (v) mxLoadWarnImage("crack"); } },
    { key: "try_warn_normal", type: "action",
      label: "試放普通預警（直線 0.55 秒）",
      desc: "東邊出直線預警向你，淡紅；企側邊睇煞氣濃度讀唔讀到落招時機。純試放唔扣血。",
      onChange: function () { mxTestTryWarn(false); } },
    { key: "try_warn_boss", type: "action",
      label: "試放 Boss 預警（紅圈 0.95 秒）",
      desc: "你腳下出 Boss 紅圈深紅加金邊，行開睇填充同裂紋。純試放唔扣血。",
      onChange: function () { mxTestTryWarn(true); } }
  ]
});

mxTestRegister({
  id: "gameplayfx", cat: "gameplayfx", catLabel: "投射物火花",
  title: "投射物本體＋命中火花＋真技閃光試點",
  desc: "投射物本體取代程式線條：弓箭矢用箭、暗器技五鏢用飛鏢（自轉）、暗器內功連射用針、內功氣勁同怪物遠程噴吐用氣勁彈（怪物款染色），按飛行方向旋轉，判定速度唔郁；暗器普攻即時命中冇飛行本體。命中火花取代程式命中環粒子：普通白灰細火花、會心金色大爆發、格擋藍盾光紋（怪打你護盾吸收嗰陣出，另有試放），快播約 0.2 秒最盛格對準命中，唔遮傷害數字，群戰同時最多 12 張。召喚噴吐怪同 Boss 試遠程、開護盾俾怪打試格擋；關開關即返程式版對照。真技觸發播素材閃光加地面衝擊波取代程式金紅雙環，大字震屏照舊，面板可以試放對照。只喺測試空間，正式照舊。",
  controls: [
    { key: "projAll", type: "toggle", label: "投射物素材版（全體）",
      def: true,
      desc: "關咗全部返程式線條；開住再逐款揀。",
      onChange: function (v) { if (v) mxTestLoadProjHitImages(); } },
    { key: "proj_arrow", type: "toggle", label: "箭矢（弓普攻／弓技）",
      def: true, desc: "箭頭跟飛行方向。",
      onChange: function (v) { if (v) mxLoadProjImage("arrow"); } },
    { key: "proj_dart", type: "toggle", label: "飛鏢（暗器技五鏢）",
      def: true, desc: "飛行途中自轉。",
      onChange: function (v) { if (v) mxLoadProjImage("dart"); } },
    { key: "proj_needle", type: "toggle", label: "暗器針（暗器內功連射）",
      def: true, desc: "針尖跟飛行方向。",
      onChange: function (v) { if (v) mxLoadProjImage("needle"); } },
    { key: "proj_bolt", type: "toggle",
      label: "氣勁彈（內功／怪物遠程）", def: true,
      desc: "怪物噴吐染色，形狀照認得出。",
      onChange: function (v) { if (v) mxLoadProjImage("bolt"); } },
    { key: "projSize", type: "slider", label: "投射物大小倍率",
      def: 1, min: 0.6, max: 1.6, step: 0.05, unit: "×",
      desc: "預設跟程式投射物視覺大小，判定唔郁。" },
    { key: "try_proj_arrow", type: "action", label: "試射箭矢",
      desc: "西邊向東北飛一支，純睇旋轉方向唔扣血。",
      onChange: function () { mxTestTryProj("arrow"); } },
    { key: "try_proj_dart", type: "action", label: "試射飛鏢",
      desc: "睇自轉順唔順，純視覺。",
      onChange: function () { mxTestTryProj("dart"); } },
    { key: "try_proj_needle", type: "action", label: "試射暗器針",
      desc: "純視覺試射。",
      onChange: function () { mxTestTryProj("needle"); } },
    { key: "try_proj_bolt", type: "action", label: "試射氣勁彈",
      desc: "純視覺試射。",
      onChange: function () { mxTestTryProj("bolt"); } },
    { key: "hitAll", type: "toggle", label: "命中火花素材版（全體）",
      def: true,
      desc: "關咗返程式命中環加粒子；開住再逐款揀。",
      onChange: function (v) { if (v) mxTestLoadProjHitImages(); } },
    { key: "hit_spark", type: "toggle", label: "普通命中火花",
      def: true, desc: "白灰細火花，克制唔搶戲。",
      onChange: function (v) { if (v) mxLoadHitImage("spark"); } },
    { key: "hit_crit", type: "toggle", label: "會心爆發",
      def: true, desc: "金色大爆發，跟會心判定出。",
      onChange: function (v) { if (v) mxLoadHitImage("crit"); } },
    { key: "hit_block", type: "toggle", label: "格擋盾光",
      def: true,
      desc: "藍色盾形光紋；怪打你護盾吸收嗰陣出，冇真格擋判定。",
      onChange: function (v) { if (v) mxLoadHitImage("block"); } },
    { key: "hitSize", type: "slider", label: "火花大小倍率",
      def: 1, min: 0.6, max: 1.6, step: 0.05, unit: "×",
      desc: "普通約 92、格擋約 110、會心約 150，唔遮傷害數字。" },
    { key: "try_hit_spark", type: "action", label: "試放普通火花",
      desc: "你東邊出一次，純睇效果。",
      onChange: function () { mxTestTryHitFx("spark"); } },
    { key: "try_hit_crit", type: "action", label: "試放會心爆發",
      desc: "同普通火花並排分唔分得清。",
      onChange: function () { mxTestTryHitFx("crit"); } },
    { key: "try_hit_block", type: "action", label: "試放格擋盾光",
      desc: "藍盾光紋，純睇效果。",
      onChange: function () { mxTestTryHitFx("block"); } },
    { key: "trueAll", type: "toggle",
      label: "真技閃光衝擊波素材版（全體）", def: true,
      desc: "真技觸發時素材閃光加地面衝擊波取代程式全屏閃光金紅雙環；大字、震屏、判定傷害照舊。關咗返程式版。",
      onChange: function (v) { if (v) mxTestLoadTrueImages(); } },
    { key: "true_flash", type: "toggle", label: "真技閃光",
      def: true,
      desc: "最盛格對準真技觸發瞬間；淨開呢款會疊喺程式版上面對照。",
      onChange: function (v) { if (v) mxLoadTrueImage("flash"); } },
    { key: "true_shock", type: "toggle", label: "地面衝擊波",
      def: true, desc: "壓扁貼地面擴散，唔遮傷害數字同大字。",
      onChange: function (v) { if (v) mxLoadTrueImage("shock"); } },
    { key: "trueSize", type: "slider", label: "真技閃光大小倍率",
      def: 1, min: 0.6, max: 1.6, step: 0.05, unit: "×",
      desc: "閃光約 540、衝擊波約 880 闊，判定唔郁。" },
    { key: "try_true", type: "action", label: "試放真技閃光衝擊波",
      desc: "純視覺觸發一次真技演出（大字加震屏），唔放招唔扣血；關開關試放即程式版對照。真打法開技能分頁真技臨時解鎖再放招。",
      onChange: function () { mxTestTryTrueFx(); } }
  ]
});
mxTestRegister({
  id: "summon", cat: "summon", catLabel: "召喚真怪",
  title: "召喚普通怪／Boss 真 AI 試打",
  desc: "普通怪四型用返現有怪種真 AI：爪擊小呆呆、咬擊野狼、噴吐月牙白鷺（投射物）、重擊沙蠍（衝鋒蓄力預警線）；Boss 大招預警圈／扇／直線輪替加衝鋒。血量攻擊按你能力縮放方便試，試怪物普攻特效、預警紋理、受擊同陣法實戰。擊殺零經驗銀兩掉落任務成就、唔寫存檔、唔入聯機，打死自動重生；離開空間清走還原。",
  controls: [
    { key: "count", type: "slider", label: "普通怪召喚數量", def: 2,
      min: 1, max: 8, step: 1, unit: "隻",
      desc: "撳下面四型召喚掣一次出幾多隻；Boss 固定一隻。" },
    { key: "summon_claw", type: "action", label: "召喚爪擊 · 小呆呆",
      desc: "近戰爪擊款普攻特效。收起面板即召，佢會主動追打你。",
      onChange: function () { mxTestSummon("claw"); } },
    { key: "summon_bite", type: "action", label: "召喚咬擊 · 野狼",
      desc: "獸型咬擊款普攻特效，速度快。",
      onChange: function () { mxTestSummon("bite"); } },
    { key: "summon_spit", type: "action", label: "召喚噴吐 · 月牙白鷺",
      desc: "遠程噴吐投射物，拉開距離射你。",
      onChange: function () { mxTestSummon("spit"); } },
    { key: "summon_slam", type: "action", label: "召喚重擊 · 沙蠍",
      desc: "重擊拍地款普攻，兼有衝鋒蓄力直線預警（0.55 秒）試預警紋理。",
      onChange: function () { mxTestSummon("slam"); } },
    { key: "bossType", type: "select", label: "Boss 款式", def: "tiger",
      options: [["tiger", "華清黃虎"], ["xingtian", "刑天"],
        ["bohaijiaowang", "渤海蛟王"]],
      desc: "三隻都係現有 Boss，大招預警加衝鋒照真 AI。" },
    { key: "summon_boss", type: "action", label: "召喚 Boss",
      desc: "收起面板即召一隻，約兩秒後出第一招預警，企圈外唔中招。",
      onChange: function () { mxTestSummon("boss"); } },
    { key: "god", type: "toggle", label: "玩家無敵", def: false,
      desc: "開：怪打你唔扣血，專心睇特效預警；關：照食傷害睇受擊，血跌到兩成自動回滿，唔會真死出空間。" },
    { key: "respawn_summons", type: "action",
      label: "召喚怪回滿返原位",
      desc: "死咗嘅即刻重生，活住嘅回滿血返召喚位。",
      onChange: function () { mxTestRespawnSummons(); } },
    { key: "clear_summons", type: "action", label: "一鍵清場",
      desc: "清走全部召喚怪同佢哋嘅預警投射物，木人樁唔受影響。",
      onChange: function () { mxTestClearSummons(); } }
  ]
});
mxTestRegister({
  id: "arena", cat: "arena", catLabel: "場地",
  title: "木人樁場地",
  desc: "單體（東 170）、群體（一圈多隻，西邊）、Boss 體型（東北）三種；地面標尺圈 100／200／300 同方向標記喺場中央。",
  controls: [
    { key: "count", type: "slider", label: "木人樁總數", def: 10,
      min: 2, max: 40, step: 1, unit: "隻",
      desc: "調高做壓力測試，睇 FPS 跌幾多。",
      onChange: function () { if (mxTest.active) mxTestBuildDummies(); } },
    { key: "invincible", type: "toggle", label: "無敵木人樁", def: true,
      desc: "開：唔會死，血跌到 1 為止；關：可擊殺，2 秒自動重生。兩種都冇獎勵。",
      onChange: function (v) {
        if (v && mxTest.active) {
          monsters.forEach(function (m) {
            if (m.mxTestDummy && m.dead) {
              m.dead = false; m.hp = m.maxHp; m.respawn = 0;
            }
          });
        }
      } },
    { key: "rebuild", type: "action", label: "重置木人樁",
      desc: "全部回滿血、返原位。",
      onChange: function () { if (mxTest.active) mxTestBuildDummies(); } },
    { key: "refill", type: "action", label: "回滿生命／內力",
      desc: "清冷卻、回滿三條，方便連放。",
      onChange: function () {
        if (!mxTest.active || !char) return;
        var d = derived(char);
        char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
        skillCd = {}; buffs = {};
        renderHud(); renderSkills();
      } }
  ]
});

// ---- 木人樁 ----
function mxTestDummyHp(kind) {
  var atk = 20;
  try { atk = Math.max(20, derived(char).atk || 20); } catch (e) {}
  return Math.round(atk * (kind === "boss" ? 220 :
    kind === "single" ? 60 : 35));
}
function mxTestBuildDummies() {
  var count = Math.round(mxTestParam("arena", "count") || 10);
  var list = [], id = 7000;
  function add(kind, x, y, name, big, boss) {
    var m = monster(id++, "mxtestdummy", x, y, {
      name: name, lv: char ? char.level : 1, hp: mxTestDummyHp(kind),
      atk: 0, exp: 0, silverMin: 0, silverMax: 0, aggroRange: 0,
      speed: 0, big: !!big
    });
    m.mxTestDummy = kind;
    m.boss = !!boss;
    m.aggro = false; m.mxReturn = false; m.moving = false;
    list.push(m);
    return m;
  }
  if (count >= 1) {
    add("single", MXTEST_CX + 170, MXTEST_CY, "木人樁 · 單體", true, false);
  }
  if (count >= 2) {
    add("boss", MXTEST_CX + 480, MXTEST_CY - 240,
      "木人樁 · Boss體型", true, true);
  }
  var groupN = Math.max(0, count - list.length);
  var gx = MXTEST_CX - 380, gy = MXTEST_CY - 20, placed = 0;
  var rings = [[95, 8], [165, 12], [235, 20]];
  for (var r = 0; r < rings.length && placed < groupN; r++) {
    var rad = rings[r][0], cap = rings[r][1];
    var n = Math.min(cap, groupN - placed);
    for (var i = 0; i < n; i++) {
      var ang = (i / Math.max(1, n)) * Math.PI * 2 + r * 0.35;
      add("group", Math.round(gx + Math.cos(ang) * rad),
        Math.round(gy + Math.sin(ang) * rad * 0.82),
        "木人樁 · 群體", false, false);
      placed++;
    }
  }
  // fx3-161 重建木人樁唔清召喚怪（重置參數都唔會誤清場）
  monsters = list.concat(mxTestSummonList());
  zoneMonsters[MXTEST_ZONE] = monsters;
  clearTarget();
  autoAtk = false;
  renderTarget();
}

// ---- 入場／離場（影相還原）----
function mxTestClone(o) { return JSON.parse(JSON.stringify(o)); }
function mxTestSnapshot() {
  return {
    char: mxTestClone(char),
    settings: mxTestClone(settings),
    zone: zone,
    player: { x: player.x, y: player.y, facing: player.facing },
    skillCd: mxTestClone(skillCd),
    buffs: mxTestClone(buffs),
    atkCd: atkCd, whirlCd: whirlCd, furyCd: furyCd, potionCd: potionCd,
    skillPage: skillPage,
    mxMapSel: (typeof mxMapSel !== "undefined" ? mxMapSel : null),
    combo: combo,
    // 連擊全域狀態一併影相：測試內打出嘅連擊唔帶返出去觸發成就／獎勵
    comboN: (typeof mx16ComboN !== "undefined" ? mx16ComboN : 0),
    comboT: (typeof mx16ComboT !== "undefined" ? mx16ComboT : 0),
    comboMarks: (typeof mx16ComboMarks !== "undefined"
      ? mxTestClone(mx16ComboMarks) : {})
  };
}
function mxTestUnlockAllSkills() {
  SKILL_DEFS.forEach(function (def) {
    var st = skillState(def.id);
    st.manual = true;
    if (!st.layer || st.layer < 1) st.layer = 1;
  });
  syncLegacySkills(char);
}
function mxTestCloseUpdateNotes() {
  // fx3-141：首次開機「更新詳情」彈窗入測試空間時自動收起，
  // 唔好疊住確認對話／測試場。撳返原關閉掣，順手記低已睇版本。
  var ov = document.getElementById("updateNotesOverlay");
  if (!ov) return;
  var btn = document.getElementById("updateNotesClose");
  if (btn) btn.click(); else ov.remove();
}

// ---- fx3-159 入場預載（進度畫面＋排程）----
// 狀態機：idle → loading →（failed → loading 重試）→ 入場／取消。
// 載入期間唔影相、唔 travelTo、唔解鎖、唔改 char/settings/存檔；
// 取消/失敗取消都係原地乜都冇郁過。chrome 入場完成先出。
var mxTestPre = {
  state: "idle", session: 0, total: 0, done: 0,
  failed: [], activeItems: [], currentCat: ""
};
function mxTestEnsurePreload() {
  if (document.getElementById("mxTestPreload")) return;
  var el = document.createElement("div");
  el.id = "mxTestPreload";
  el.className = "mxTestPreload hidden";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "測試空間素材載入");
  el.innerHTML =
    '<div class="mxTestPreTitle">測試空間</div>' +
    '<div class="mxTestPreSub">江湖載入中…</div>' +
    '<div class="mxTestPreBar" role="progressbar" aria-label="素材載入進度"' +
    ' aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
    '<div class="mxTestPreFill" id="mxTestPreFill"></div></div>' +
    '<div class="mxTestPreMeta"><span id="mxTestPreCat"></span>' +
    '<span id="mxTestPreCount"></span></div>' +
    '<div class="mxTestPreFail hidden" id="mxTestPreFail">' +
    '<div class="mxTestPreFailText" id="mxTestPreFailText"></div>' +
    '<div class="mxPopBtnRow">' +
    '<button type="button" class="mxPopBtn primary" ' +
    'id="mxTestPreRetryBtn">重試</button>' +
    '<button type="button" class="mxPopBtn danger" ' +
    'id="mxTestPreFailCancelBtn">取消入場</button></div></div>' +
    '<button type="button" class="mxPopBtn mxTestPreCancel" ' +
    'id="mxTestPreCancelBtn">取消</button>';
  document.body.appendChild(el);
  el.addEventListener("click", function (e) {
    if (e.target.id === "mxTestPreCancelBtn" ||
        e.target.id === "mxTestPreFailCancelBtn") {
      sfx("click");
      mxTestPreloadCancel();
    } else if (e.target.id === "mxTestPreRetryBtn") {
      sfx("click");
      mxTestPreloadRetry();
    }
  });
}
function mxTestPreloadRender() {
  var el = document.getElementById("mxTestPreload");
  if (!el) return;
  var pct = mxTestPre.total
    ? Math.floor(mxTestPre.done / mxTestPre.total * 100) : 100;
  var fill = document.getElementById("mxTestPreFill");
  if (fill) fill.style.width = pct + "%";
  var bar = el.querySelector(".mxTestPreBar");
  if (bar) bar.setAttribute("aria-valuenow", String(pct));
  var cat = document.getElementById("mxTestPreCat");
  if (cat) {
    cat.textContent = mxTestPre.state === "failed"
      ? "有素材載入失敗"
      : (mxTestPre.done >= mxTestPre.total
        ? "載入完成"
        : "載入緊：" + (mxTestPre.currentCat || "素材"));
  }
  var count = document.getElementById("mxTestPreCount");
  if (count) {
    count.textContent = mxTestPre.done + "/" + mxTestPre.total +
      " · " + pct + "%";
  }
  var failBox = document.getElementById("mxTestPreFail");
  var cancelBtn = document.getElementById("mxTestPreCancelBtn");
  if (failBox) {
    failBox.classList.toggle("hidden", mxTestPre.state !== "failed");
  }
  if (cancelBtn) {
    cancelBtn.classList.toggle("hidden", mxTestPre.state === "failed");
  }
  if (mxTestPre.state === "failed") {
    var ft = document.getElementById("mxTestPreFailText");
    if (ft) {
      ft.textContent = "有 " + mxTestPre.failed.length +
        " 張素材載入失敗：" +
        mxTestPre.failed.map(function (it) { return it.name; })
          .join("、") +
        "。入場前要載齊，可以重試或者取消入場。";
    }
  }
}
function mxTestPreloadShow(show) {
  mxTestEnsurePreload();
  var el = document.getElementById("mxTestPreload");
  if (el) el.classList.toggle("hidden", !show);
  if (show) mxTestPreloadRender();
}
function mxTestPreloadDelay(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}
// 單張：自動重試共三次（首次＋兩次重試，間隔遞增）
function mxTestPreloadAttempt(item, session, triesLeft) {
  item._cancelled = false;
  var wasLoaded = item.isLoaded();
  item._startedByPreload = !wasLoaded && !item.isLoading();
  mxTestPre.currentCat = item.cat;
  mxTestPreloadRender();
  return item.load().then(function (status) {
    if (session !== mxTestPre.session) return "cancelled";
    if (status === "loaded") {
      // 命中 cache 都逐張計進度，俾畫面行到 100% 先入場
      return wasLoaded
        ? mxTestPreloadDelay(12).then(function () { return "loaded"; })
        : "loaded";
    }
    if (status === "cancelled") return "cancelled";
    if (triesLeft > 1) {
      return mxTestPreloadDelay(350 * (4 - triesLeft))
        .then(function () {
          if (session !== mxTestPre.session) return "cancelled";
          return mxTestPreloadAttempt(item, session, triesLeft - 1);
        });
    }
    return "error";
  });
}
// 6 並發 worker 池：唔好百幾張一齊開打爆手機
function mxTestPreloadRun(items, session) {
  var idx = 0;
  function worker() {
    if (session !== mxTestPre.session) return Promise.resolve();
    if (idx >= items.length) return Promise.resolve();
    var item = items[idx++];
    mxTestPre.activeItems.push(item);
    return mxTestPreloadAttempt(item, session, 3)
      .then(function (status) {
        var ai = mxTestPre.activeItems.indexOf(item);
        if (ai >= 0) mxTestPre.activeItems.splice(ai, 1);
        if (session !== mxTestPre.session) return;
        if (status === "loaded") mxTestPre.done++;
        else if (status === "error") mxTestPre.failed.push(item);
        mxTestPreloadRender();
        return worker();
      });
  }
  var workers = [];
  for (var i = 0; i < Math.min(6, items.length); i++)
    workers.push(worker());
  return Promise.all(workers).then(function () {
    if (session !== mxTestPre.session) return;
    mxTestPreloadFinish(session);
  });
}
function mxTestPreloadFinish(session) {
  if (mxTestPre.failed.length) {
    mxTestPre.state = "failed";
    mxTestPreloadRender();
    return;
  }
  mxTestPre.done = mxTestPre.total;
  mxTestPreloadRender();
  // 100% 停一停俾用戶睇到先入場（第二次入場都照顯示到 100%）
  mxTestPreloadDelay(320).then(function () {
    if (session !== mxTestPre.session) return;
    mxTestPre.state = "idle";
    mxTestPreloadShow(false);
    if (mxTest.active || !char || screen !== "game" || dead ||
        mxMatFlowBusy() ||
        examState || duelState || towerState ||
        (typeof MX_ONLINE_ROOM_STARTED !== "undefined" &&
          MX_ONLINE_ROOM_STARTED)) {
      showToast("狀態變咗，今次唔入測試空間。", 3000);
      return;
    }
    mxTestEnter(); // 載齊先影相/travelTo/解鎖/chrome
  });
}
function mxTestPreloadEnter() {
  if (mxTestPre.state === "loading" || mxTestPre.state === "failed")
    return;
  if (mxTest.active || !char || screen !== "game" || dead ||
      mxMatFlowBusy()) return;
  if (examState || duelState || towerState) return;
  if (typeof MX_ONLINE_ROOM_STARTED !== "undefined" &&
      MX_ONLINE_ROOM_STARTED) return;
  mxTestCloseUpdateNotes();
  closeDialogue();
  setPanel(false);
  mxTestShowChrome(false); // 未入場，FPS/面板/離開唔提早出
  var items = mxTestPreloadList();
  mxTestPre.session++;
  mxTestPre.state = "loading";
  mxTestPre.total = items.length;
  mxTestPre.done = 0;
  mxTestPre.failed = [];
  mxTestPre.activeItems = [];
  mxTestPre.currentCat = items.length ? items[0].cat : "";
  mxTestPreloadShow(true);
  mxTestPreloadRun(items, mxTestPre.session);
}
function mxTestPreloadRetry() {
  if (mxTestPre.state !== "failed") return;
  var items = mxTestPre.failed.slice();
  mxTestPre.failed = [];
  mxTestPre.state = "loading";
  mxTestPre.session++;
  mxTestPreloadRender();
  mxTestPreloadRun(items, mxTestPre.session);
}
function mxTestPreloadCancel() {
  if (mxTestPre.state !== "loading" && mxTestPre.state !== "failed")
    return;
  mxTestPre.session++; // 之後所有回調作廢
  mxTestPre.state = "idle";
  // 中止今次預載自己開嘅下載；之前已載緊嘅（正式玩法懶載入）
  // 唔係預載開，唔好殺，佢自己載完入 cache 冇害。
  mxTestPre.activeItems.slice().forEach(function (item) {
    if (item._startedByPreload && item.abort) item.abort();
    item._cancelled = true;
  });
  mxTestPre.activeItems = [];
  mxTestPre.failed = [];
  mxTestPreloadShow(false);
  showToast("已取消入測試空間，位置同狀態冇郁過。", 3000);
}

function mxTestConfirmEnter() {
  if (mxTest.active) { showToast("已經喺測試空間入面。", 2000); return; }
  if (!char || screen !== "game") {
    showToast("入到遊戲先入得測試空間。", 2400);
    return;
  }
  if (dead) { showToast("倒下咗，復活先入測試空間。", 2400); return; }
  if (examState || duelState || towerState) {
    showToast("考試／比武／試煉塔期間唔入得測試空間。", 3000);
    return;
  }
  if (typeof MX_ONLINE_ROOM_STARTED !== "undefined" &&
      MX_ONLINE_ROOM_STARTED) {
    showToast("組隊期間唔入得測試空間，離隊先。", 3000);
    return;
  }
  mxTestCloseUpdateNotes();
  setPanel(false);
  openDialogue("獨立測試空間",
    "入去試新項目初期版本：入場會影低位置、生命、內力、冷卻同狀態，" +
    "離場原樣還原。測試空間入面唔寫存檔、冇經驗銀兩掉落、唔入聯機" +
    "世界層、NPC 隊友唔跟入；全招臨時解鎖試放，唔改學習狀態。" +
    "撳入去會先下載全部測試素材並顯示進度，載齊先入場，" +
    "入到去切武器試放唔使再等下載；第二次入會快好多。",
    [
      { label: "入測試空間", fn: function () {
          closeDialogue(); mxTestPreloadEnter();
        } },
      { label: "唔入住", ghost: true, fn: closeDialogue }
    ]);
}
function mxTestEnter() {
  if (mxTest.active || !char || screen !== "game" || dead ||
      mxMatFlowBusy()) return;
  if (examState || duelState || towerState) return;
  if (typeof MX_ONLINE_ROOM_STARTED !== "undefined" &&
      MX_ONLINE_ROOM_STARTED) return;
  var snap;
  try {
    snap = mxTestSnapshot();
  } catch (e) {
    showToast("入場影相失敗，唔入住，存檔冇郁。", 3000);
    return;
  }
  mxTest.snap = snap;
  mxTest.snapBak = mxTestClone(snap); // 後備副本：snap 損壞都還原到
  mxTest.active = true; // 先開隔離閘：之後 travelTo 入面 persist 已被擋
  try {
    mxTestCloseUpdateNotes();
    closeDialogue();
    setPanel(false);
    settings.autoBattle = false;
    settings.autoNav = false;
    mxTestUnlockAllSkills();
    if (mxTestParam("fx", "trueSkill")) mxTestApplyTrueSkill(true);
    if (mxTestParam("fx", "weapon") !== "orig") {
      mxTestEquipWeaponType(mxTestParam("fx", "weapon"), true);
    }
    var d = derived(char);
    char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
    skillCd = {}; buffs = {};
    atkCd = 0; whirlCd = 0; furyCd = 0; potionCd = 0;
    sitting = false; autoAtk = false; clearTarget();
    if (typeof m7Runtime !== "undefined" && m7Runtime.trail) {
      m7Runtime.trail.length = 0;
    }
    var ok = travelTo(MXTEST_ZONE, MXTEST_CX, MXTEST_CY, null);
    if (!ok) throw new Error("travel failed");
    player.facing = "right";
    mxTestBuildDummies();
    mxTestEnsureChrome();
    mxTestShowChrome(true);
    mxTestLoadFxImages();
    mxTestLoadFormationFxImages();
    mxTestLoadWarnImages();
    mxTestLoadAtkFxStages(currentWeaponType(char));
    if (mxTestRaiseEnabled(currentWeaponType(char)))
      mxTestLoadRaiseImages(currentWeaponType(char));
    if (mxTestAuraOn()) mxLoadAuraImage();
    mxTestLoadOrbitFxImages();
    mxTestPdLoad(); mxTestPdSyncStatus();
    if (typeof mxFormReset === "function") mxFormReset("測試空間唔聚氣");
    renderAll(); layout();
    showToast("入咗測試空間：唔寫存檔、冇獎勵、唔入聯機。控制面板喺右上，下方分類列撳招試放。", 3600);
    pushChat("[測試] 入咗獨立測試空間。全招臨時解鎖；離場還原入場前狀態，存檔唔會郁。");
  } catch (e2) {
    mxTestRestore(true);
  }
}
function mxTestExit() {
  if (!mxTest.active) return;
  mxTestRestore(false);
}
function mxTestRestore(failed) {
  var snap = mxTest.snap && mxTest.snap.char ? mxTest.snap : mxTest.snapBak;
  mxTestShowChrome(false);
  try {
    if (!snap || !snap.char) throw new Error("no snapshot");
    char = snap.char;
    settings = snap.settings;
    zone = MAP_DEFS[snap.zone] && snap.zone !== MXTEST_ZONE
      ? snap.zone : "city";
    player.x = snap.player.x;
    player.y = snap.player.y;
    player.facing = snap.player.facing || "up";
    player.moving = false; player.running = false;
    skillCd = snap.skillCd || {};
    buffs = snap.buffs || {};
    atkCd = snap.atkCd || 0; whirlCd = snap.whirlCd || 0;
    furyCd = snap.furyCd || 0; potionCd = snap.potionCd || 0;
    skillPage = snap.skillPage || 1;
    if (snap.mxMapSel && MAP_DEFS[snap.mxMapSel] &&
        typeof mxMapSel !== "undefined") {
      mxMapSel = snap.mxMapSel;
    }
    combo = snap.combo || 0;
    if (typeof mx16ComboN !== "undefined") {
      mx16ComboN = snap.comboN || 0;
      mx16ComboT = snap.comboT || 0;
      mx16ComboMarks = snap.comboMarks || {};
      if (typeof mx16ComboPill === "function") mx16ComboPill();
    }
    dead = false; sitting = false; autoAtk = false;
    mxTest.raiseAnim = null;
    clearTarget();
    projectiles = [];
    effects = effects.filter(function (ef) {
      return ef.form !== "mxtestfx" && ef.form !== "mxatkfx" &&
        ef.form !== "mxmobfx" && ef.form !== "mxhitfx";
    });
    monsters = monstersForZone(zone);
    zoneMonsters[MXTEST_ZONE] = [];
    unstuckPlayer();
    cam.snapped = false;
    portalCd = 1.4;
    mxTest.active = false;
    mxTest.snap = null;
    mxTest.snapBak = null;
    mxTest.suppressFormLeft = {};
    mxTest.suppressNotBefore = 0; mxTest.suppressUntil = 0;
    mxTest.suppressDashUntil = 0;
    mxTest.materialCastSid = null;
    mxTest.suppressProjLeft = 0; mxTest.suppressProjOwner = null;
    mxTest.formFxBursts = [];
    mxTele.length = 0; // fx3-161 召喚怪預警離場清走
    mxTest.borderPreview = null;
    mxTest.sustainPreview = null;
    mxTest.suppressFormFx = false;
    mxTest.basicHitUntil = 0; mxTest.mobBasicHitUntil = 0;
    mxTest.basicStage3Until = 0;
    mxTest.auditSeq = null; mxTest.auditInk = null;
    mxTest.onceFx = []; mxTest.auditLockUntil = 0;
    mxTestAuditClearDown(); mxTest.auditLevelLast = null;
    mxTest.auditIndoor = false; mxTest.auditFormAnchor = {};
    mxTest.auditRingPreviewUntil = 0;
    mxTest.interactLockStart = 0;
    mxTest.interactLockHeld = false;
    mxTest.interactAggro = [];
    mxTest.interactQuestNpc = null;
    mxTest.meditatePoseLast = null;
    mxTest.downPoseLast = null;
    mxTestPdStopAuto();
    if (MXTEST_PARAMS.paperdoll) {
      MXTEST_PARAMS.paperdoll.autoRotate = false;
      MXTEST_PARAMS.paperdoll.inspect = false;
    }
    mxTest.pdLast = null; mxTest.pdWarmGen++;
    mxTestPdSyncStatus();
    mxTestAuditDeathWindow(false);
    applySettings();
    mxTestRenderBuffHud(); // 離場正式持續顯示接返
    renderAll(); layout();
    if (typeof mxFormReset === "function") mxFormReset("");
    showToast(failed
      ? "入場出問題，已還原入場前位置同狀態，存檔冇郁。"
      : "離開測試空間，已還原入場前位置同狀態，存檔冇郁過。", 3400);
    pushChat("[測試] 離開測試空間，已還原入場前狀態。");
  } catch (e) {
    // 保底：返主城、狀態全滿（char 用影相嗰份，冇就用現有）
    try {
      if (snap && snap.char) char = snap.char;
      if (snap && snap.settings) settings = snap.settings;
      zone = "city";
      player.x = SPAWN.x; player.y = SPAWN.y; player.facing = "up";
      player.moving = false; player.running = false;
      if (char) {
        var d = derived(char);
        char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
        char.zone = "city"; char.x = SPAWN.x; char.y = SPAWN.y;
      }
      skillCd = {}; buffs = {};
      dead = false; sitting = false; autoAtk = false;
      clearTarget();
      projectiles = [];
      monsters = monstersForZone("city");
      zoneMonsters[MXTEST_ZONE] = [];
      cam.snapped = false;
      portalCd = 1.4;
      mxTest.active = false;
      mxTest.snap = null;
      mxTest.snapBak = null;
      applySettings();
      renderAll(); layout();
      showToast("還原出問題，已保底返蘭州城、狀態全滿。", 4200);
      pushChat("[測試] 還原出問題，已保底返蘭州城、狀態全滿。");
    } catch (e2) {
      mxTest.active = false;
      mxTest.snap = null;
      mxTest.snapBak = null;
    }
  }
}

// ---- 隔離閘（wrap 既有全域函數，只喺測試期間改行為）----
var _mxTestOrigPersist = persist;
persist = function (force) {
  if (mxTest.active) return false; // 測試內唔寫存檔，連 force 都擋
  return _mxTestOrigPersist(force);
};
var _mxTestOrigGainExp = gainExp;
gainExp = function (n) {
  if (mxTest.active) return;
  return _mxTestOrigGainExp(n);
};
// ---- fx3-175 Phase B 正式流程 wrapper（08 最後載入，包住
// 07 已包嘅 travelTo 同 02 layout/enterGameFromTitle）----
// travelTo opts.fx：主動傳送入口顯式標記先播傳送出入
// （馬車 03 openCarriage／地圖馬車 02 data-travel／指導
// 馬車 05 mxGuideGo／脫困 02 homeBtn）。預設唔播：行路
// 過邊界 portal、客人跟房主 goToHost、比武試煉塔演武
// 返程、茶館/同遊/返原地（推門入內景＋同步 setup，唔係
// 傳送）、系統傳送全部照舊即時。程式模式即時切照舊。
var _mxMatOrigTravelTo = travelTo;
travelTo = function (z, x, y, msg, opts) {
  if (opts && opts.fx && !mxTest.active && mxMatEnabled() &&
      char && !dead && MAP_DEFS[z] && screen === "game") {
    if (mxMatFlow.seq || mxMatFlow.down) return false;
    return mxMatTeleport(z, x, y, msg, _mxMatOrigTravelTo);
  }
  return _mxMatOrigTravelTo(z, x, y, msg);
};
// layout 守衛：素材模式死亡唔出 deathOverlay 彈窗（浮字
// 細掣代替）；程式模式照舊彈窗。順手同步細掣（模式切換/
// 重載還原都靠 mxMatSyncDeathUi 補位，唔卡死）。
var _mxMatOrigLayout = layout;
layout = function () {
  var out = _mxMatOrigLayout();
  if (!mxTest.active && dead && char && screen === "game" &&
      mxMatEnabled() && els && els.deathOverlay)
    els.deathOverlay.classList.add("hidden");
  mxMatSyncDeathUi();
  return out;
};
// 重載還原：現有存檔冇 dead 欄，死亡 persist 存 hp=0＋
// 死亡位置；舊流程入遊戲 hp<=0 自動回滿返蘭州。素材模式
// 改還原倒下等待（原地浮字細掣揀原地/安全區，懲罰已喺
// 死亡一刻扣咗唔重扣）；程式模式維持舊自動回城。
var _mxMatOrigEnterGame = enterGameFromTitle;
enterGameFromTitle = function () {
  var wasDeadSave = !!(char && char.hp <= 0);
  var dz = wasDeadSave && MAP_DEFS[char.zone] &&
    char.zone !== "arena" ? char.zone : null;
  var dx = wasDeadSave ? char.x : null;
  var dy = wasDeadSave ? char.y : null;
  var out = _mxMatOrigEnterGame();
  if (wasDeadSave && dz && mxMatEnabled() && !mxTest.active &&
      char && screen === "game") {
    char.hp = 0;
    // 返死亡位置（dead 未 set，travelTo 照行；persist 存
    // hp=0＋原位置，再重載都係同一倒下狀態）
    _mxMatOrigTravelTo(dz, dx, dy, null);
    dead = true;
    deathInfo = { zone: dz, loss: char.deathLoss || 0 };
    monsters.forEach(function (m) { m.aggro = false; });
    mxMatFlow.ink = { x: player.x, y: player.y,
      until: Date.now() + 30000 };
    mxMatEnterDown();
    pushChat("[系統] 你仲倒下緊……揀原地復活或者安全區復活。");
  }
  return out;
};
// 流程期間操作鎖補漏（普攻/技能已由 tryAttackHit/
// castSkill 守衛 mxTestAuditOpLocked 覆蓋）：面板/對話唔
// 開得（防傳送中連撳馬車重複扣銀）、打坐/食藥/神技擋。
// setPanel(false)/closeDialogue 照放行（入口自己要收）。
var _mxMatOrigSetPanel = setPanel;
setPanel = function (open, tab) {
  // 倒下等待都唔開得面板：舊彈窗遮屏嗰陣掂唔到，浮字細掣
  // 唔遮屏，要防死咗開地圖馬車扣銀傳唔到之類嘅面板操作
  if (open && !mxTest.active &&
      (mxMatFlow.seq || mxMatFlow.down)) return;
  return _mxMatOrigSetPanel(open, tab);
};
var _mxMatOrigOpenDialogue = openDialogue;
openDialogue = function (name, text, options) {
  if (!mxTest.active && (mxMatFlow.seq || mxMatFlow.down))
    return;
  return _mxMatOrigOpenDialogue(name, text, options);
};
var _mxMatOrigPressAttack = pressAttack;
pressAttack = function () {
  if (mxTestAuditOpLocked()) return;
  return _mxMatOrigPressAttack();
};
var _mxMatOrigPressSkill = pressSkill;
pressSkill = function (slot) {
  if (mxTestAuditOpLocked()) return;
  return _mxMatOrigPressSkill(slot);
};
var _mxMatOrigToggleSit = toggleSit;
toggleSit = function () {
  if (mxTestAuditOpLocked()) return;
  return _mxMatOrigToggleSit();
};
var _mxMatOrigUsePotion = usePotion;
usePotion = function () {
  if (mxTestAuditOpLocked()) return;
  return _mxMatOrigUsePotion();
};
var _mxMatOrigUseMpPotion = useMpPotion;
useMpPotion = function () {
  if (mxTestAuditOpLocked()) return;
  return _mxMatOrigUseMpPotion();
};
if (typeof castGodSkill === "function") {
  var _mxMatOrigCastGod = castGodSkill;
  castGodSkill = function () {
    if (mxTestAuditOpLocked()) return;
    return _mxMatOrigCastGod();
  };
}
var _mxTestOrigGainSkillLayerExp = gainSkillLayerExp;
gainSkillLayerExp = function (kind) {
  if (mxTest.active) return;
  return _mxTestOrigGainSkillLayerExp(kind);
};
// 成就隔離（fx3-137 真機見到「勢如破竹」toast）：mx16CheckAch 會寫
// char 成就狀態、派銀兩技能點、出 toast。雖然 persist 被擋＋離場還原
// char，唔會真保留，但隔離原則係測試內唔解鎖成就，成個檢查擋走。
if (typeof mx16CheckAch === "function") {
  var _mxTestOrigCheckAch = mx16CheckAch;
  mx16CheckAch = function () {
    if (mxTest.active) return;
    return _mxTestOrigCheckAch();
  };
}
// 連擊里程碑派獎隔離（fx3-141 實測漏洞：10 連擊技能點 +5、
// 25 連擊銀兩，銀兩 50→360）：測試內連擊數照計照顯示膠囊，但
// 里程碑唔派獎、唔出派獎浮字、唔寫最高連擊統計、唔觸發成就。
// 連擊全域狀態入場已影相，離場還原，唔帶返出去。
if (typeof mx16ComboHit === "function") {
  var _mxTestOrigComboHit = mx16ComboHit;
  mx16ComboHit = function (m) {
    if (!mxTest.active) return _mxTestOrigComboHit(m);
    mx16ComboN++; mx16ComboT = 3;
    if (typeof mx16ComboPill === "function") mx16ComboPill();
  };
}
// 主線任務條測試內唔顯示（fx3-141 同連擊膠囊重疊）：renderTracker
// 喺測試期間一律收起，離場 renderAll 還原。CSS body.mxTestActive
// 再加一重 display:none，防其他路徑直接改 class。
var _mxTestOrigRenderTracker = renderTracker;
renderTracker = function () {
  if (mxTest.active) {
    if (els && els.tracker) els.tracker.classList.add("hidden");
    return;
  }
  return _mxTestOrigRenderTracker();
};
// ---- fx3-141 派獎／寫入路徑全面審計（測試空間可達路徑）----
// 存檔：persist() 全擋（連 force）；匯出／匯入存檔碼、立即存檔、
//   刪角掣 capture 階段擋。localStorage 其餘寫入只係介面偏好
//   （更新詳情已睇版本、HUD 佈局、聊天頻道），唔係獎勵／進度。
// 經驗／技能層：gainExp、gainSkillLayerExp 全擋。
// 擊殺獎勵：killMonster 測試內截走（見下，連非木人樁都唔派），
//   原函數入面嘅銀兩／技能點／藥水／掉裝／材料／任務擊殺數／
//   懸賞進度／殺氣／惡名／m6OnKill／m7OnKill 全部唔會行到。
// 成就：mx16CheckAch 全擋（fx3-137）。連擊里程碑：上面全擋。
// 世界 Boss 貢獻：木人樁唔係 worldBoss，wbContrib 唔會加。
// 陣法：mxFormTick 封鎖聚氣；fx3-148 面板試放直接套用陣技效果
//   （傷害／buff 只喺測試內、離場還原），唔經 mxFormFire，好感
//   +1 同聯機廣播唔會發生。
// NPC／隊友／江湖人／官差／機關／自動戰鬥：tick 全停，唔跟入，
//   好感／贈禮／切磋獎勵無從觸發。m7Tick 全停（世界 Boss 計時、
//   探索／生活事件唔行）。
// 聯機：mxtest 唔喺 ONLINE_ZONES，sendWorldStatus 另有守衛，
//   組隊期間唔入得，房間獎勵路徑入唔到。
// 面板內買賣／打造／食藥等只改 char 本身：persist 被擋＋離場
//   成個 char 影相還原，唔保留。吸血／回復只改 hp／mp，同樣還原。
var _mxTestOrigTryAttackHit = tryAttackHit;
tryAttackHit = function () {
  if (mxTestAuditOpLocked()) return; // fx3-172 倒下／復活鎖操作
  return _mxTestOrigTryAttackHit();
};
var _mxTestOrigDamagePlayer = damagePlayer;
damagePlayer = function (raw, opts) {
  if (!mxTest.active) {
    // fx3-175 Phase B 復活金焰期間無敵（原地/安全區到埗段）
    if (Date.now() < mxMatFlow.invulnUntil) return;
    // fx3-175 正式受擊：護盾吸收=block盾光、扣血=hit-flash
    // 白閃（audit6二揀一，唔疊普通火花）；閃避唔出。
    if (!mxMatEnabled() || !(raw > 0)) {
      var wasDeadP = dead;
      var outProg = _mxTestOrigDamagePlayer(raw, opts);
      // 程式模式死亡照舊彈窗；只清正式流程殘留防模式切換
      if (!wasDeadP && dead) {
        mxMatCloseOverlaysOnDeath();
        mxMatFlow.seq = null; mxMatFlow.pinPos = null;
        mxMatSyncDeathUi();
      }
      return outProg;
    }
    var shB = char ? char.shield : 0;
    var hpB = char ? char.hp : 0;
    // 火花/白閃未載入完就保留程式 burst 粒子後備，唔空白
    var keepP = !(mxTestHitOn("block") ||
      mxTest.onceImgState["hit-flash"] === "loaded");
    if (keepP) mxTest.keepParticles++;
    var wasDeadM = dead;
    var outP;
    try { outP = _mxTestOrigDamagePlayer(raw, opts); }
    finally { if (keepP) mxTest.keepParticles--; }
    // 真死亡（比武/試煉塔/演武早段 return 唔 set dead，
    // 唔入新流程）：化墨→倒下圖→浮字細掣，唔彈窗
    if (!wasDeadM && dead) {
      mxMatCloseOverlaysOnDeath();
      mxMatOnDeath();
    }
    if (char && char.shield < shB)
      mxTestSpawnHitFx("block", player.x, player.y - 36);
    else if (char && char.hp < hpB)
      mxTestSpawnOnceFx("hit-flash", player.x, player.y, 0.35);
    return outP;
  }
  // fx3-161 召喚真怪打人：無敵開關開先全擋；關就照食傷害睇
  // 受擊（閃避/減傷/擊退照真路徑），但低血自動回滿、唔會真死
  // 出空間（死亡扣經驗/跌裝路徑即刻還原，persist 本來已擋）。
  if (!(raw > 0)) return; // 面板試放預警 raw 0 純睇效果
  if (mxTestParam("summon", "god")) return;
  // fx3-168 第3項：復活淡入期間無敵
  if (Date.now() < mxTest.auditLockUntil) return;
  var shieldBefore = char ? char.shield : 0;
  var hpBefore = char ? char.hp : 0;
  var out = _mxTestOrigDamagePlayer(raw, opts);
  // fx3-162 怪打玩家火花：護盾吸收=格擋盾光，齋扣血=普通火花，
  // 閃避（血盾都冇郁）唔出
  if (char && char.shield < shieldBefore)
    mxTestSpawnHitFx("block", player.x, player.y - 36);
  else if (char && char.hp < hpBefore) {
    // fx3-168 第6項：玩家受擊用白閃，唔同怪物火花疊；
    // 關開關=舊版兩張一齊出對照
    if (mxTestAuditOn(6)) {
      mxTestSpawnOnceFx("hit-flash", player.x, player.y, 0.35);
    } else {
      mxTestSpawnHitFx("spark", player.x, player.y - 36);
      mxTestSpawnOnceFx("hit-flash", player.x, player.y, 0.35);
    }
  }
  if (char && (dead || char.hp <= derived(char).maxHp * 0.2)) {
    var d = derived(char);
    char.hp = d.maxHp; char.shield = d.maxSh; char.mp = d.maxMp;
    dead = false; deathInfo = null;
    addFloater(player.x, player.y - 130, "測試保護 · 回滿", "#8fe388", 20);
    renderHud(); layout();
  }
  return out;
};
var _mxTestOrigKillMonster = killMonster;
killMonster = function (m) {
  if (mxTest.active && m) { // fx3-141：測試內任何怪都唔派獎，唔止木人樁
    if (m.mxTestDummy && mxTestParam("arena", "invincible")) {
      m.hp = 1; m.dead = false; m.aggro = false; m.dots = [];
      var now = Date.now();
      if (!m.mxTestInvAt || now - m.mxTestInvAt > 1500) {
        m.mxTestInvAt = now;
        addFloater(m.x, m.y - 130, "無敵木人樁", "#f2d16b", 18);
      }
      return;
    }
    m.hp = 0; m.dead = true; m.aggro = false; m.stun = 0;
    m.dots = []; m.respawn = m.mxTestSummon ? (m.boss ? 5 : 3) : 2;
    m.moving = false; m.chargeState = 0; m.mxSwing = null;
    m.mxCast = null;
    for (var i = 0; i < 10; i++) {
      particles.push({
        x: m.x, y: m.y - 40, vx: (Math.random() - 0.5) * 170,
        vy: -50 - Math.random() * 110, life: 0, max: 0.65,
        kind: "burst", color: "#d9b478"
      });
    }
    addFloater(m.x, m.y - 120, (m.mxTestDummy ? "木人樁" : m.name) + "倒下 · " + m.respawn + "秒重生", "#f2d16b", 18);
    pushChat("[測試] " + (m.mxTestDummy ? "木人樁" : m.name) + "倒下，" + m.respawn + " 秒後重生。冇經驗、冇銀兩、冇掉落。");
    if (target === m) { clearTarget(); autoAtk = false; }
    renderTarget();
    return;
  }
  return _mxTestOrigKillMonster(m);
};
var _mxTestOrigDamageMonster = damageMonster;
damageMonster = function (m, raw, aoe, opts) {
  if (opts && opts.mxTestTrial) return { dmg: 0, crit: false };
  var hpBefore162 = m ? m.hp : 0;
  var floatBefore162 = floaters.length;
  var matHit = mxTest.active || mxMatEnabled();
  var keepM = matHit && !(mxTestHitOn("spark") ||
    mxTestHitOn("crit"));
  if (keepM) mxTest.keepParticles++;
  var out;
  try { out = _mxTestOrigDamageMonster(m, raw, aoe, opts); }
  finally { if (keepM) mxTest.keepParticles--; }
  // fx3-162 玩家打怪火花：舊 wrapper 鏈唔回傳判定結果，用血量
  // 差判有冇命中、新浮字判會心（同傷害數字同一判定）
  if (matHit && m && m.hp < hpBefore162) {
    var crit162 = false;
    for (var fi162 = floatBefore162; fi162 < floaters.length; fi162++)
      if (String(floaters[fi162].text).indexOf("會心") === 0)
        crit162 = true;
    // fx3-168 第6項：會心爆發只用真技會心，普通會心用火花；
    // 關開關=舊版真技會心兩張疊對照
    var trueCrit = crit162 &&
      (Date.now() < mxTest.auditTrueUntil ||
       (typeof mxFx3TrueActive === "function" &&
        mxFx3TrueActive()));
    if (trueCrit && mxTestAuditOn(6)) {
      mxTestSpawnOnceFx("crit-burst", m.x, m.y, 0.55);
    } else {
      mxTestSpawnHitFx(crit162 ? "crit" : "spark", m.x, m.y - 36);
      if (trueCrit)
        mxTestSpawnOnceFx("crit-burst", m.x, m.y, 0.55);
    }
  }
  if (mxTest.active && m && m.mxTestDummy) {
    m.x = m.homeX; m.y = m.homeY; // 木人樁固定，擊退唔移位
    m.aggro = false; m.mxReturn = false; m.moving = false;
    if (!m.dead && mxTestParam("arena", "invincible") && m.hp < 1) {
      m.hp = 1;
    }
  }
  return out;
};
var _mxTestOrigUpdateMonsters = updateMonsters;
updateMonsters = function (dt) {
  if (!mxTest.active) return _mxTestOrigUpdateMonsters(dt);
  monsters.forEach(function (m) {
    if (!m.mxTestDummy) return;
    if (m.flash > 0) m.flash -= dt;
    if (m.slow > 0) m.slow -= dt;
    if (m.stun > 0) m.stun -= dt;
    m.aggro = false; m.moving = false;
    m.x = m.homeX; m.y = m.homeY;
    if (m.dead) {
      m.respawn -= dt;
      if (m.respawn <= 0) {
        m.dead = false; m.hp = m.maxHp; m.dots = [];
        addFloater(m.x, m.y - 120, "木人樁重生", "#8fe388", 18);
      }
      return;
    }
    if (m.dots && m.dots.length) {
      for (var di = m.dots.length - 1; di >= 0; di--) {
        var dot = m.dots[di];
        dot.t -= dt; dot.tick -= dt;
        if (dot.tick <= 0) {
          dot.tick = 1;
          m.hp -= dot.dps;
          addFloater(m.x, m.y - 100,
            (dot.kind === "burn" ? "燃 " : "血 ") + Math.round(dot.dps),
            dot.kind === "burn" ? "#ff9a5a" : "#ff8a7a", 17);
          if (m.hp <= 0) { killMonster(m); break; }
        }
        if (dot.t <= 0) m.dots.splice(di, 1);
      }
    }
  });
  // fx3-161 召喚真怪行返原 AI（追打/揮斬/射擊/衝鋒/重生全真
  // 路徑）；暫時換 monsters 表只俾召喚怪，木人樁唔入原 AI。
  var summons = mxTestSummonList();
  if (summons.length) {
    var all = monsters;
    monsters = summons;
    try { _mxTestOrigUpdateMonsters(dt); }
    finally { monsters = all; }
  }
};
// NPC 隊友／江湖人／官差／機關／自動戰鬥／陣法聚氣／世界 Boss 計時：
// 測試期間全部停，唔跟入、唔派任何嘢
["companionTick", "heroTick", "guardTick", "trapTick", "autoTick",
 "m7Tick"].forEach(function (name) {
  var orig = window[name];
  if (typeof orig !== "function") return;
  window[name] = function (dt) {
    if (mxTest.active) return;
    return orig(dt);
  };
});
var _mxTestOrigM6Drawables = m6Drawables;
m6Drawables = function (drawables, time, saver) {
  if (mxTest.active) return;
  var before = drawables.length;
  var out = _mxTestOrigM6Drawables(drawables, time, saver);
  // fx3-175 聚氣邊界素材正式：原 m6Drawables 第一個 push 係
  // 程式聚氣圈（parts>=2/非blocked/有leader），素材載入好就
  // 換成邊界 sheet（r260），保留能量弧進度+有人圈外橙色警示；
  // 未載入完照程式圈後備並觸發懶載入。
  try {
    var fst = typeof mxFormState === "function" ? mxFormState() : null;
    if (fst && fst.parts.length >= 2 && fst.phase !== "blocked" &&
        fst.leader && zone !== "arena" &&
        drawables.length > before &&
        mxTestFormSustainOn(fst.fid)) {
      if (mxTestFormSustainReady(fst.fid, "border")) {
        var fidB = fst.fid, lxB = fst.leader.x, lyB = fst.leader.y;
        var energyB = fst.energy || 0;
        var readyB = fst.phase === "ready" || fst.phase === "window";
        var allInB = fst.inCount >= fst.parts.length;
        drawables[before] = {
          baseY: lyB - 400,
          draw: function () {
            mxTestDrawFormSustainSheet(ctx, fidB, "border",
              lxB, lyB, time, 1.6, 0.95);
            ctx.save();
            if (!allInB && !readyB) {
              ctx.globalAlpha = 0.9;
              ctx.strokeStyle = "#ff965a";
              ctx.lineWidth = 3.5;
              ctx.setLineDash([14, 9]);
              ctx.beginPath();
              ctx.ellipse(lxB, lyB, 260, 260 * 0.78, 0, 0,
                Math.PI * 2);
              ctx.stroke();
              ctx.setLineDash([]);
            }
            if (energyB > 0 && !readyB) {
              ctx.globalAlpha = 0.95;
              ctx.strokeStyle = "#fff3c4";
              ctx.lineWidth = 5;
              ctx.beginPath();
              ctx.ellipse(lxB, lyB, 260, 260 * 0.78, 0,
                -Math.PI / 2,
                -Math.PI / 2 + Math.PI * 2 *
                  Math.min(1, energyB / 100));
              ctx.stroke();
            }
            ctx.restore();
          }
        };
      } else {
        mxMatEnsureLoad("formborder:" + fst.fid,
          mxTest.sustainFxImgState[fst.fid + ":border"],
          function () { mxLoadFormSustainImage(fst.fid, "border"); });
      }
    }
  } catch (e) {}
  return out;
};
var _mxTestOrigMxFormTick = mxFormTick;
mxFormTick = function (dt) {
  if (!mxTest.active) {
    var outF = _mxTestOrigMxFormTick(dt);
    // fx3-175 audit5 聚氣完成：青環+陣法掣脈衝同步（只觸發
    // 一次，phase 離開 ready/window 先重置；客人鏡像一樣行）
    try {
      var phaseF = typeof mxForm !== "undefined" && mxForm
        ? mxForm.phase : null;
      if (phaseF === "ready" && !mxTest.formReadySeen) {
        mxTest.formReadySeen = true;
        if (mxMatEnabled() && mxTestAuditOn(5)) {
          mxTestSpawnOnceFx("charge-full", player.x, player.y, 0.8);
          mxTestAuditFormPulse();
        }
      } else if (phaseF !== "ready" && phaseF !== "window") {
        mxTest.formReadySeen = false;
      }
    } catch (e) {}
    return outF;
  }
  if (mxTest.active) {
    if (mxForm.phase !== "blocked" ||
        mxForm.reason !== "測試空間唔聚氣") {
      mxForm.phase = "blocked";
      mxForm.reason = "測試空間唔聚氣";
      mxForm.energy = 0;
      mxForm.parts = [];
      mxFormBtn();
    }
    return;
  }
};

// ---- fx3-152 普攻特效掛鉤（只測試空間，判定唔郁）----
// mxBasicFx 係普攻程式特效入口（近戰弧／劍氣／拳圈、暗器命中閃、
// 弓無圖）；素材版喺呢度取代畫面，傷害結算照原路徑。未載入完／
// 破圖行返程式版，唔會空白。連擊二三段共用同一張。
var _mxTestOrigMxBasicFx = mxBasicFx;
mxBasicFx = function (wt, color, ang, tgt) {
  // fx3-156：六武器普攻抬手，atk2 對準特效最盛第 5–6 格同
  // 命中（近戰 0.09 秒；弓放箭／暗器擲出 0.064 秒入第 5 格）
  if (MXTEST_RAISE_WEAPONS[wt])
    mxTestStartRaise("basic", ang,
      (wt === "bow" || wt === "dart") ? 0.064 : 0.09, null, wt);
  // fx3-175 Phase D 命中圓圈移除兩模式一致：開定命中窗做後備
  // （主判 basicHit 標記），窗內 mxFxImpact 唔畫衝擊環只出粒子，
  // 傷害數字照出；素材模式火花取代、程式模式粒子代替。
  mxTest.basicHitUntil = Date.now() + 700;
  if (!MXTEST_ATK_FX[wt] || !mxTestAtkFxEnabled(wt) || !tgt) {
    return _mxTestOrigMxBasicFx(wt, color, ang, tgt);
  }
  var stage = ((typeof combo !== "undefined" ? combo : 0) % 3) + 1;
  var atkKey = mxTestAtkFxKey(wt, stage);
  if (mxTest.atkFxImgState[atkKey] !== "loaded") {
    mxMatEnsureLoad("atk:" + atkKey, mxTest.atkFxImgState[atkKey],
      function () { mxLoadAtkFxImage(wt, stage); });
    if (mxTest.active && !mxTest.atkFxToasted[atkKey]) {
      mxTest.atkFxToasted[atkKey] = true;
      showToast(MXTEST_ATK_FX[wt].name + "第" + stage +
        "段素材未載入完，今次用程式普攻後備。", 2400);
    }
    return _mxTestOrigMxBasicFx(wt, color, ang, tgt);
  }
  if (stage === 3) mxTest.basicStage3Until = Date.now() + 700;
  var def = MXTEST_ATK_FX[wt];
  effects.push({
    kind: "v2", form: "mxatkfx", wt: wt, stage: stage,
    x: player.x, y: player.y - 34, angle: ang,
    tx: tgt.x, ty: tgt.y - 36,
    range: def.diameter * (mxMatParam("attack", "size") || 1),
    bright: mxMatParam("attack", "brightness") || 1,
    life: 0, max: mxMatParam("attack", "duration") || 0.25
  });
};
function mxTestDrawAtkFxSheet(ef) {
  var img = mxTestAlphaCanvasFor(
    "atk:" + mxTestAtkFxKey(ef.wt, ef.stage || 1));
  var def = MXTEST_ATK_FX[ef.wt];
  if (!img || !(img.naturalWidth || img.width) || !def) {
    if (!ef.mxTestFallbackDone) {
      ef.mxTestFallbackDone = true;
      _mxTestOrigMxBasicFx(ef.wt, "#f2d16b", ef.angle || 0,
        { x: ef.tx, y: (ef.ty || 0) + 36 });
    }
    return;
  }
  var frame = mxTestAtkFrameAt(ef.life, ef.max);
  var sx = (frame % 4) * 256, sy = Math.floor(frame / 4) * 256;
  var d = ef.range || 180, b = ef.bright || 1;
  var cx = ef.x, cy = ef.y;
  if (def.travel) {
    // 暗器銀光跟投射物：0.09 秒（最盛格）飛到目標，之後原地消散
    var k = Math.min(1, ef.life / (0.09 * (ef.max / 0.25)));
    cx = ef.x + (ef.tx - ef.x) * k;
    cy = ef.y + (ef.ty - ef.y) * k;
  }
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(ef.angle || 0);
  ctx.globalCompositeOperation = "source-over"; // alphaKey 實色
  if (b !== 1) {
    var filterOk = false;
    try {
      ctx.filter = "brightness(" + b + ")";
      filterOk = String(ctx.filter).indexOf("brightness") >= 0;
    } catch (e) {}
    if (!filterOk && b < 1) ctx.globalAlpha = b;
  }
  ctx.drawImage(img, sx, sy, 256, 256,
    -d * def.anchorXFrac, -d / 2, d, d);
  ctx.restore();
}

// fx3-175 Phase D 普攻擊中圓圈移除（正式兩模式＋測試空間）：
// 普攻命中（basicHit 標記，或玩家/怪物普攻命中窗後備）唔畫
// impact 衝擊環；素材模式火花取代（下面第一分支），程式模式
// 出 burst 粒子代替（同原 impact 粒子數/速度，淨冇圓圈）。
// 技能/真技/大招/衝鋒/機關冇標記、窗外照舊出環，唔誤刪。
var _mxTestOrigMxFxImpact = mxFxImpact;
mxFxImpact = function (m, color, big, opts) {
  opts = opts || {};
  // fx3-162 火花素材版開住：程式 impact 環＋粒子收起，火花取代
  if (mxMatToggle("gameplayfx", "hitAll") &&
      (mxTestHitOn("spark") || mxTestHitOn("crit") ||
       mxTestHitOn("block"))) return;
  // 正式只認 basicHit 標記（窗會誤傷窗內技能圈）；命中窗後備
  // 只留測試空間面板試放等未標記路徑
  if (opts.basicHit || (mxTest.active &&
      (Date.now() < mxTest.basicHitUntil ||
       Date.now() < mxTest.mobBasicHitUntil))) {
    // 程式模式/火花未載入：粒子閃光代替圓圈（mxFxParticle 包裝
    // 喺素材模式會按 keepParticles 決定出唔出，唔同火花疊）
    var n175 = (mxFxSaver() ? 3 : (big ? 10 : 6)) +
      Math.min(10, opts.fxLayer || 0);
    for (var i175 = 0; i175 < n175; i175++) {
      var a175 = Math.random() * Math.PI * 2;
      var sp175 = 60 + Math.random() * 150;
      mxFxParticle({ x: m.x, y: m.y - 36,
        vx: Math.cos(a175) * sp175,
        vy: Math.sin(a175) * sp175 - 40,
        life: 0, max: 0.38, kind: "burst",
        color: color || "#f2d16b" });
    }
    return;
  }
  return _mxTestOrigMxFxImpact(m, color, big, opts);
};

// ---- 素材特效：放招掛鉤（判定唔郁，只換畫面）----
// fx3-150：正式玩法同測試空間共用呢個掛鉤；正式跟設定開關＋定案
// 參數，測試跟面板逐招開關＋滑桿。未載入完／超同屏上限行程式版。
var _mxTestOrigCastSkill = castSkill;
castSkill = function (sid) {
  var def = skillDef(sid);
  var useMat = def && MXTEST_FX[sid] &&
    (mxTest.active ? mxTestFxEnabled(sid) : mxMatEnabled());
  if (!useMat) return _mxTestOrigCastSkill(sid);
  if (mxTest.fxImgState[sid] !== "loaded") {
    mxLoadFxImage(sid);
    if (mxTest.active)
      showToast(def.name + "素材未載入完，今次用程式特效後備。", 2400);
    return _mxTestOrigCastSkill(sid);
  }
  if (mxMatCapFull()) return _mxTestOrigCastSkill(sid);
  var angle = (target && !target.dead)
    ? Math.atan2(target.y - player.y, target.x - player.x)
    : (player.facing === "left" ? Math.PI :
       player.facing === "up" ? -Math.PI / 2 :
       player.facing === "down" ? Math.PI / 2 : 0);
  var mpBefore = char ? char.mp : 0;
  var cdBefore = skillCd[sid] || 0;
  // 穿身招（三燕／天外）原點影低放招前玩家位置：突進後玩家已過
  // 目標，素材唔跟漂移；月迷影低目標位置，劍陣中心鎖定唔追。
  var castOrigin = { x: player.x, y: player.y - 34 };
  var castTarget = (target && !target.dead)
    ? { x: target.x, y: target.y - 34 } : null;
  // 前奏蓄力圓圈抑制標記：beginWindup 喺原放招入面同步發生，
  // mxFxStartWindup 掛鉤靠呢個標記認邊招，唔影響其他招。
  mxTest.materialCastSid = sid;
  // fx3-144：弓暗投射物帶判定，唔可以唔射；開定計數，之後嗰幾支
  // 箭／鏢 spawn 時標記藏繪製（真技多兩支一併計），判定照舊。
  if (MXTEST_FX[sid].suppressProj) {
    mxTest.suppressProjLeft = MXTEST_FX[sid].suppressProj +
      (isTrueSkill(sid) ? 2 : 0);
    mxTest.suppressProjUntil = Date.now() + 3000;
    mxTest.suppressProjOwner = player;
  }
  // fx3-141：真技素材模式全屏閃光減弱（素材本身夠氣勢，閃光洗淡
  // 層次兼跌 FPS）；開定時間窗，mxFx3TrueRelease 掛鉤認住標記。
  if (isTrueSkill(sid)) {
    mxTest.dimTrueFlashUntil = Date.now() + 2500;
  }
  var out = _mxTestOrigCastSkill(sid);
  mxTest.materialCastSid = null;
  var started = !!char &&
    (char.mp < mpBefore || (skillCd[sid] || 0) > cdBefore);
  if (!started) { mxTest.suppressProjLeft = 0; return out; }
  var fxDef = MXTEST_FX[sid];
  // 五合歸元真技規格固定 0.9 秒；正式真技 0.9／普通 0.68 定案，
  // 測試跟滑桿（真技開關會自動推滑桿到 0.9）
  var total = fxDef.duration || (mxTest.active
    ? mxTestParam("fx", "duration")
    : (isTrueSkill(sid) ? 0.9 : 0.68));
  var wind = mxFxWindupTime(def);
  var hitDelay = fxDef.hitDelay || 0.09;
  // 素材第 7 格（爆發最盛）對準原判定命中時刻，判定本身唔郁
  var startIn = Math.max(0,
    wind + hitDelay - mxTestFrameStart(6, total) -
    (fxDef.startLead || 0));
  // 抑制窗：程式本體喺前搖完先出，窗外（普攻／隊友）唔食計數
  mxTest.suppressNotBefore = Date.now() + Math.max(0, wind * 1000 - 80);
  mxTest.suppressUntil = Date.now() + 3000;
  // 素材模式抑制程式主體：spin／circle 按招計數（真技多兩段 spin）
  if (fxDef.suppressForm) {
    mxTest.suppressFormLeft[fxDef.suppressForm] =
      (fxDef.suppressCount || 1) + (isTrueSkill(sid) ? 2 : 0);
  }
  // fx3-140 劍系：多形狀抑制（bolt 連發／zone 劍陣），真技額外段數
  // 另計（天外飛仙真技多兩段 bolt）。
  if (fxDef.suppressForms) {
    Object.keys(fxDef.suppressForms).forEach(function (form) {
      var n = fxDef.suppressForms[form] +
        (isTrueSkill(sid) && fxDef.trueExtraForms
          ? (fxDef.trueExtraForms[form] || 0) : 0);
      if (n > 0) mxTest.suppressFormLeft[form] = n;
    });
  }
  // 突進 dash 紅線係 mxFx3Cast 直接 effects.push，繞過 mxFx3Fx 嘅
  // 主體抑制（fx3-137 狂龍斬真機紅線來源，破軍斬同一形狀）；開定
  // 抑制窗，繪製掛鉤認住第一條 dash 唔畫。程式模式唔入呢度。
  if (fxDef.dash) {
    mxTest.suppressDashUntil = Date.now() + 1600;
  }
  // 斷浪錨點移向目標：玩家企喺群邊嗰陣，浪心推向目標／群中心，
  // 唔再一半浪打空地、一半遮住玩家。判定中心照舊係玩家，唔郁。
  var shift = 0;
  if (fxDef.anchorShift) {
    var tDist = (target && !target.dead)
      ? Math.hypot(target.x - player.x, target.y - player.y) : 140;
    shift = Math.max(40, Math.min(95, tDist * 0.5));
  }
  var castZone = zone, castTest = mxTest.active;
  mxFxDelay(startIn, function () {
    if (zone !== castZone || mxTest.active !== castTest) return;
    var baseX = player.x + Math.cos(angle) * shift;
    var baseY = player.y - 34 + Math.sin(angle) * shift;
    if (fxDef.anchorTarget && castTarget) {
      baseX = castTarget.x;
      baseY = castTarget.y + (fxDef.anchorYOffset || 0);
    } else if (fxDef.anchorOrigin) {
      baseX = castOrigin.x; baseY = castOrigin.y;
    } else if (fxDef.anchorOffset) {
      // 掌風圈類：圖中心跟判定圈中心（放招前玩家前方 offset）
      baseX = castOrigin.x + Math.cos(angle) * fxDef.anchorOffset;
      baseY = castOrigin.y + Math.sin(angle) * fxDef.anchorOffset;
    }
    effects.push({
      kind: "v2", form: "mxtestfx", sid: sid,
      x: baseX, y: baseY, angle: angle,
      range: fxDef.diameter(def) * (fxDef.sizeMul || 1) *
        (castTest ? mxTestParam("fx", "size") : 1),
      bright: (castTest ? mxTestParam("fx", "brightness") : 1) *
        (fxDef.brightMul || 1),
      actor: player,
      life: 0, max: total
    });
  });
  return out;
};
function mxConsumeSuppress(form) {
  var now = Date.now();
  if (mxTest.suppressFormLeft[form] > 0 &&
      now >= mxTest.suppressNotBefore && now <= mxTest.suppressUntil) {
    mxTest.suppressFormLeft[form]--;
    return true;
  }
  return false;
}
var _mxTestOrigMxFx3Fx = mxFx3Fx;
mxFx3Fx = function (form, color, angle, range, x, y, tx, ty, full,
    half, layer, isTrue) {
  // 素材版嗰招嘅程式主體（spin 旋風／circle 扇形）唔畫，粒子／
  // 命中閃光照舊；計數用完自動還原，唔影響其他招。
  if (mxConsumeSuppress(form)) return;
  return _mxTestOrigMxFx3Fx(form, color, angle, range, x, y, tx, ty,
    full, half, layer, isTrue);
};
// fx3-146：內功程式主體唔經 mxFx3Fx，係 mxFxRelease 直接入
// effects（增益 shield、群攻 circle full）。素材模式按計數抑制：
// shield 全認（測試內隊友唔跟入，冇其他 shield 來源），circle
// 只認 full（群攻），普攻細弧 full=false 唔受影響。判定照舊行。
var _mxTestOrigMxFxRelease = mxFxRelease;
mxFxRelease = function (form, color, angle, range, tx, ty, full, half) {
  // fx3-154 三段素材模式：劍第三段追加劍氣程式 bolt 藏起，
  // 附加傷害照舊，畫面淨三段素材，唔混搭。
  if (form === "bolt" &&
      Date.now() < mxTest.basicStage3Until) {
    mxTest.basicStage3Until = 0;
    return;
  }
  if ((form === "shield" || full) && mxConsumeSuppress(form)) return;
  return _mxTestOrigMxFxRelease(form, color, angle, range, tx, ty,
    full, half);
};
// fx3-148：陣圖素材模式抑制 mxFormApplySkill 入面嘅程式發動爆發
// （全隊 zone／shield、蛇 beam、天罡／火麟 zone），只喺套用陣技
// 同步期間開標記；傷害、浮字、命中粒子同判定照舊。程式版唔入。
var _mxTestOrigMxFxReleaseAt = mxFxReleaseAt;
mxFxReleaseAt = function (x, y, form, color, angle, range, tx, ty,
    full, hostile, half) {
  if (mxTest.suppressFormFx) return;
  // fx3-154 怪物近戰普攻（敵方細弧）換素材：認住 hostile circle
  // 細範圍＋附近有真怪，素材版抑制程式弧；未載入完行程式版。
  // 大招預警扇形／圈範圍大唔入呢度，判定照舊。
  if (hostile && form === "circle" && !full && range <= 130) {
    var srcM = null, bestD = 90;
    monsters.forEach(function (m) {
      if (m.dead || m.mxTestDummy) return;
      var dd = Math.hypot(m.x - x, m.y - 34 - y);
      if (dd < bestD) { bestD = dd; srcM = m; }
    });
    if (srcM) {
      // fx3-175 Phase D：命中窗兩模式都開（程式模式都冇圓圈）；
      // 素材換圖就照舊只限素材模式/測試空間，未載入行程式弧
      mxTest.mobBasicHitUntil = Date.now() + 1000;
      if ((mxTest.active || mxMatEnabled()) &&
          mxTestMobFxEnabled(mxTestMobFxKindFor(srcM, false)) &&
          mxTestSpawnMobFx(mxTestMobFxKindFor(srcM, false),
            srcM.x, srcM.y - 34,
            player.x, player.y - 34, srcM.element)) return;
    }
  }
  return _mxTestOrigMxFxReleaseAt(x, y, form, color, angle, range,
    tx, ty, full, hostile, half);
};
// fx3-144：弓暗素材模式藏投射物繪製。spawnProjectile 照舊入
// projectiles 行飛行判定，只係標記嗰支唔畫；drawProjectiles 過濾
// 標記。計數用完自動還原，唔影響普攻／其他招／敵方投射物。
var _mxTestOrigSpawnProjectile = spawnProjectile;
spawnProjectile = function (x, y, targetM, raw, opts) {
  var before = projectiles.length;
  var out = _mxTestOrigSpawnProjectile(x, y, targetM, raw, opts);
  // fx3-162 投射物素材標記（只標記，判定/速度照舊）
  if (projectiles.length > before) {
    var projKind175 = mxTestProjKindFor(opts);
    projectiles[projectiles.length - 1].mxTestProjKind = projKind175;
    if (mxMatToggle("gameplayfx", "projAll", "proj_" + projKind175))
      mxMatEnsureLoad("proj:" + projKind175,
        mxTest.projImgState[projKind175],
        function () { mxLoadProjImage(projKind175); });
  }
  // fx3-154 怪物遠程普攻換素材：投射物照飛帶判定，只藏繪製，
  // 素材噴吐跟飛／Boss 吐息扇形／爆發中心爆發；未載入完程式版。
  if (opts && opts.hostile && projectiles.length > before) {
    var srcM2 = null, bestD2 = 90;
    monsters.forEach(function (m) {
      if (m.dead || m.mxTestDummy) return;
      var dd = Math.hypot(m.x - x, m.y - 40 - y);
      if (dd < bestD2) { bestD2 = dd; srcM2 = m; }
    });
    if (srcM2) {
      // fx3-175 Phase D：命中窗兩模式都開；素材換圖照舊限素材
      mxTest.mobBasicHitUntil = Date.now() + 1200;
      var kindId2 = mxTestMobFxKindFor(srcM2, true);
      if ((mxTest.active || mxMatEnabled()) &&
          mxTestMobFxEnabled(kindId2) &&
          mxTestSpawnMobFx(kindId2, srcM2.x, srcM2.y - 34,
            player.x, player.y - 34, srcM2.element)) {
        projectiles[projectiles.length - 1].mxTestHideFx = true;
      }
    }
  }
  // fx3-154 三段素材模式：弓第三段第二支程式箭藏繪製（第一支
  // 照舊程式箭），附加傷害照舊，畫面淨三段素材。
  if (opts && opts.shape === "arrow" &&
      opts.color === "#f2d16b" &&
      Date.now() < mxTest.basicStage3Until &&
      projectiles.length > before) {
    projectiles[projectiles.length - 1].mxTestHideFx = true;
    mxTest.basicStage3Until = 0;
  }
  var owner = mxTest.suppressProjOwner;
  if (mxTest.suppressProjLeft > 0 &&
      Date.now() <= mxTest.suppressProjUntil &&
      projectiles.length > before &&
      (!owner || Math.hypot(x - owner.x, y - (owner.y - 36)) < 120)) {
    projectiles[projectiles.length - 1].mxTestHideFx = true;
    mxTest.suppressProjLeft--;
  }
  return out;
};
var _mxTestOrigDrawProjectiles = drawProjectiles;
drawProjectiles = function () {
  // fx3-162 素材投射物自己畫（旋轉跟速度向量、飛鏢自轉），
  // 其餘（隱藏標記/關開關/未載入/正式玩法）照舊程式版
  var mat = [], rest = [], arrowSeen = 0;
  projectiles.forEach(function (pr) {
    var isArrow = pr.mxTestProjKind === "arrow";
    if (!pr.mxTestHideFx && pr.mxTestProjKind &&
        !(pr.delay > 0) && mxTestProjOn(pr.mxTestProjKind) &&
        mxTestAuditArrowMat(pr, arrowSeen)) {
      mat.push(pr);
      if (isArrow) arrowSeen++;
    } else if (!pr.mxTestHideFx) rest.push(pr);
  });
  if (!mat.length && rest.length === projectiles.length)
    return _mxTestOrigDrawProjectiles();
  mat.forEach(function (pr) {
    if (!mxTestDrawProjectileMat(pr)) rest.push(pr);
  });
  var all = projectiles;
  projectiles = rest;
  try {
    return _mxTestOrigDrawProjectiles();
  } finally {
    projectiles = all;
  }
};
// 前奏蓄力圓圈（fx3-137 用戶確認素材模式一併消失）：素材招嘅
// windup 標記唔畫圈、唔出蓄力粒子；踏前一步同前搖時間照舊（判定
// 唔郁），其他招同程式模式完全唔受影響。
var _mxTestOrigMxFxStartWindup = mxFxStartWindup;
mxFxStartWindup = function (def, angle, onRelease, opts) {
  // fx3-156：六武器技能抬手，atk1 喺前搖起勢、atk2 對準前搖
  // 完加該招 hitDelay 嘅命中時刻；內功／敵方／跟隨前搖唔入。
  if (def && MXTEST_RAISE_WEAPONS[def.weapon] &&
      !(opts && (opts.hostile || opts.follow))) {
    var _dur = (opts && opts.dur) || mxFxWindupTime(def);
    var _hit = MXTEST_FX[def.id] ? (MXTEST_FX[def.id].hitDelay || 0) : 0;
    mxTestStartRaise("skill", angle, _dur + _hit, def.id, def.weapon);
  }
  var before = mxFxWindups.length;
  var out = _mxTestOrigMxFxStartWindup(def, angle, onRelease, opts);
  if (def && mxTest.materialCastSid === def.id &&
      MXTEST_FX[def.id] && mxFxWindups.length > before) {
    var w = mxFxWindups[mxFxWindups.length - 1];
    if (w.sid === def.id && !w.hostile && !w.follow) {
      w.mxTestHideFx = true;
      w.spawn = 999; // 蓄力粒子都唔出，素材本身交代起勢
    }
  }
  return out;
};
var _mxTestOrigMxFxDrawWindups = mxFxDrawWindups;
mxFxDrawWindups = function () {
  if (!mxFxWindups.some(function (w) { return w.mxTestHideFx; })) {
    return _mxTestOrigMxFxDrawWindups();
  }
  var all = mxFxWindups;
  mxFxWindups = all.filter(function (w) { return !w.mxTestHideFx; });
  try {
    return _mxTestOrigMxFxDrawWindups();
  } finally {
    mxFxWindups = all;
  }
};
var _mxTestOrigMxFxDrawEffect = mxFxDrawEffect;
mxFxDrawEffect = function (ef, t) {
  if (ef && ef.form === "mxtestfx") {
    mxTestDrawFxSheet(ef);
    return;
  }
  if (ef && ef.form === "mxatkfx") {
    mxTestDrawAtkFxSheet(ef);
    return;
  }
  if (ef && ef.form === "mxmobfx") {
    mxTestDrawMobFxSheet(ef);
    return;
  }
  if (ef && ef.form === "mxhitfx") {
    mxTestDrawHitFx(ef);
    return;
  }
  if (ef && ef.form === "mxtruefx") {
    mxTestDrawTrueFx(ef);
    return;
  }
  // 素材模式：突進 dash 紅線唔畫（認住抑制窗入面第一條，
  // 標記嗰個 effect 物件，之後同招其他 dash 唔受影響）
  if (ef && ef.form === "dash" &&
      Date.now() < mxTest.suppressDashUntil) {
    ef.mxTestSuppressed = true;
    mxTest.suppressDashUntil = 0;
    return;
  }
  if (ef && ef.mxTestSuppressed) return;
  return _mxTestOrigMxFxDrawEffect(ef, t);
};
if (typeof mxFx3TrueRelease === "function") {
  var _mxTestOrigTrueRelease = mxFx3TrueRelease;
  mxFx3TrueRelease = function (def) {
    var out = _mxTestOrigTrueRelease(def);
    // fx3-163：素材版開住就播閃光＋衝擊波（兩款齊開先收起
    // 程式 trueflash）；大字/震屏已喺原函數出咗，照舊。
    if (mxTestSpawnTrueFx()) {
      mxTest.dimTrueFlashUntil = 0;
      return out;
    }
    if (Date.now() < mxTest.dimTrueFlashUntil) {
      for (var i = effects.length - 1; i >= 0; i--) {
        if (effects[i].form === "trueflash") {
          effects[i].dimMul = 0.35; // 閃光／光環 alpha 乘 0.35
          break;
        }
      }
      mxTest.dimTrueFlashUntil = 0;
    }
    return out;
  };
}
function mxTestDrawFxSheet(ef) {
  var fxDef0 = MXTEST_FX[ef.sid];
  var img = (fxDef0 && fxDef0.alphaKey)
    ? mxTestAlphaCanvasFor("fx:" + ef.sid) : mxTest.fxImg[ef.sid];
  if (!img || !(img.naturalWidth || img.width)) {
    // 十招通用保底：素材唔見／爛圖唔可以成招隱形，即刻補返程式主體
    // （劍系按原形狀補 bolt／zone，刀系照 fx3-139）。
    if (!ef.mxTestFallbackDone) {
      ef.mxTestFallbackDone = true;
      var def0 = skillDef(ef.sid);
      var fbForm = (fxDef0 && (fxDef0.fallbackForm ||
        fxDef0.suppressForm)) || "circle";
      var fbRange = (ef.range || 320) / 2;
      _mxTestOrigMxFx3Fx(fbForm,
        def0 && def0.color || "#f2d16b", ef.angle || 0,
        fbRange, ef.x, ef.y,
        ef.x + Math.cos(ef.angle || 0) * fbRange * 2,
        ef.y + Math.sin(ef.angle || 0) * fbRange * 2,
        fbForm === "spin" || fbForm === "zone",
        fbForm === "circle" ? 1.0 : null, 0, false);
    }
    return;
  }
  var frame = mxTestFrameAt(ef.life, ef.max);
  var sx = (frame % 4) * 256;
  var sy = Math.floor(frame / 4) * 256;
  var d = ef.range || 320;
  var b = ef.bright || 1;
  ctx.save();
  // 錨點用放招嗰刻定落嘅 ef.x／ef.y（旋風中心、怒劈原點、斷浪已
  // 移向目標、穿身原點、月迷目標位），唔跟玩家移動漂移；破軍／
  // 狂龍例外（fx3-141）：素材喺突進前開始播，錨點跟玩家落點，
  // 漩渦／龍氣唔留喺起點偏後。
  var fxDefFollow = MXTEST_FX[ef.sid];
  if (fxDefFollow && fxDefFollow.followPlayer) {
    var actor = ef.actor || player;
    ctx.translate(actor.x, actor.y - 34);
  } else {
    ctx.translate(ef.x, ef.y);
  }
  var fxDef = MXTEST_FX[ef.sid];
  if (fxDef && fxDef.rotate) {
    ctx.rotate((ef.angle || 0) + (fxDef.rotateOffset || 0));
  }
  // alphaKey 招（怒劈純紅）已轉透明底，用正常疊加保實色；
  // 其餘黑底圖照舊 lighter 疊加。人物之上、傷害數字之下。
  ctx.globalCompositeOperation =
    fxDef && fxDef.alphaKey ? "source-over" : "lighter";
  // fx3-143：亮度 1 又冇對比校正就唔好掂 ctx.filter——就算
  // brightness(1) 都會令軟件渲染逐格行濾鏡路徑，真技大圖最傷 FPS。
  // alphaKey 轉換本身係載入時做一次快取（mxTestAlphaKeyImage），
  // 唔係每幀重做。fx3-145：亮度低過 1 只用 filter 一次，唔再
  // 疊加 globalAlpha 雙重變暗（0.9 倍會變 0.81 倍）；filter 唔
  // 受支援嗰陣先用 globalAlpha 保底。
  if (b !== 1 || (fxDef && fxDef.contrast)) {
    var filterOk = false;
    try {
      ctx.filter = "brightness(" + b + ")" +
        (fxDef && fxDef.contrast
          ? " contrast(" + fxDef.contrast + ") saturate(" +
            (fxDef.saturate || 1) + ")" : "");
      filterOk = String(ctx.filter).indexOf("brightness") >= 0;
    } catch (e) {}
    if (!filterOk && b < 1) ctx.globalAlpha = b;
  }
  // 扇形類（怒劈）原點唔喺圖中心：anchorXFrac 係原點喺格寬嘅位置，
  // 對準玩家之後扇尖向攻擊方向伸出；其餘招中心對準（0.5）。
  var ax = fxDef && fxDef.anchorXFrac != null ? fxDef.anchorXFrac : 0.5;
  ctx.drawImage(img, sx, sy, 256, 256, -d * ax, -d / 2, d, d);
  ctx.restore();
}


// ---- fx3-148 陣法八陣試放＋地面陣圖 ----
// 試放直接套用真陣技（mxFormApplySkill），唔經聚氣／同步撳掣／
// 好感／聯機廣播；fx3-151 起效果即時套用（同正式定案一致），
// 陣圖同聚氣圈純視覺展開，最盛格只鎖定視覺中心。
function mxTestFormationAngle() {
  if (target && !target.dead && target.hp > 0)
    return Math.atan2(target.y - player.y, target.x - player.x);
  return player.facing === "left" ? Math.PI :
    player.facing === "up" ? -Math.PI / 2 :
    player.facing === "down" ? Math.PI / 2 : 0;
}
function mxTestApplyFormation(fid, useMaterial) {
  var def = formationDef(fid);
  addFloater(player.x, player.y - 150, def.name + "！",
    def.color || "#ffd94a", 30);
  if (settings.screenShake && typeof mx16Shake !== "undefined")
    mx16Shake = Math.max(mx16Shake, 6);
  mxTest.suppressFormFx = !!useMaterial;
  try {
    mxFormApplySkill(fid, mxTestFormationAngle(), false);
  } finally {
    mxTest.suppressFormFx = false;
  }
  hudCache = "";
  renderHud();
  mxTestRenderBuffHud();
}
function mxTestTryFormation(fid) {
  if (!mxTest.active || !char || dead) return;
  var f = mxTestFormFxDef(fid);
  if (!f) return;
  // 試放嗰陣切做嗰個陣，陣法掣圖示／聚氣圈形狀跟返；離場還原 char
  if (char.m6) char.m6.formation = fid;
  if (typeof mxForm !== "undefined") mxForm.fid = fid;
  if (typeof mxFormBtn === "function") mxFormBtn();
  mxTest.panelOpen = false;
  mxTestShowChrome(true);
  mxTest.borderPreview = null; // 試放唔同邊界預覽疊住雙畫
  var useMaterial = mxTestFormFxEnabled(fid);
  if (useMaterial && mxTest.formFxImgState[fid] !== "loaded") {
    mxTestLoadFormationFxImages();
    showToast(f.name + "陣圖素材未載入完，今次用程式特效後備。", 2600);
    useMaterial = false;
  }
  if (!useMaterial) {
    mxTestApplyFormation(fid, false);
    return;
  }
  var duration = mxTestParam("formation", "duration") || 0.95;
  var burst = {
    fid: fid, start: performance.now(), duration: duration,
    size: mxTestParam("formation", "size") || 1,
    squash: mxTestParam("formation", "squash") || 0.78,
    bright: mxTestParam("formation", "brightness") || 1,
    x: player.x, y: player.y, applied: false,
    follow: true, chargeRing: true
  };
  mxTest.formFxBursts.push(burst);
  // fx3-151 用戶定案：陣技效果即時套用，陣圖純視覺展開，判定
  // 時刻唔跟素材／程式／載入狀態走。timeout 只做視覺：最盛格
  // 鎖定發動中心＋收起聚氣圈，唔再套用任何判定。
  mxTestApplyFormation(fid, true);
  // fx3-160/161 爆發陣（長蛇/八卦/天罡/火麟）冇持續窗口：試放
  // 後持久陣圖純視覺常駐預覽（跟面板預覽秒數），唔改判定/持續
  // 時間；持續陣跟真 buff（mxTestDrawFormationGround）。
  if (!f.buffKey && mxTestFormSustainReady(fid, "sustain")) {
    var previewSec = mxTestParam("formation", "sustainPreviewSec") || 6;
    mxTest.sustainPreview = {
      fid: fid, start: performance.now(),
      until: Date.now() + previewSec * 1000,
      x: player.x, y: player.y
    };
  }
  var applyIn = mxTestFrameStart(6, duration);
  setTimeout(function () {
    if (burst.applied) return;
    burst.applied = true;
    burst.x = player.x; burst.y = player.y; // 視覺中心鎖定，之後唔追人
  }, Math.max(0, applyIn * 1000));
}
function mxTestDrawProgramChargeRing(g, fid, x, y, time) {
  // 聚氣照舊程式圈：半徑 260、縱比 0.78、形狀顏色按陣分，同正式
  // 聚氣圈同一語言；試放素材最盛格前畫，生效後消失。
  var def = formationDef(fid);
  var R = 260, ry = R * 0.78, sh = def.ring || "circle";
  var col = def.ringColor || "#e8b93d";
  g.save();
  g.translate(x, y);
  g.globalAlpha = 0.85;
  g.strokeStyle = col;
  g.lineWidth = 3.5;
  g.setLineDash([14, 9]);
  g.beginPath();
  if (sh === "diamond") {
    g.moveTo(R, 0); g.lineTo(0, ry); g.lineTo(-R, 0); g.lineTo(0, -ry);
    g.closePath();
  } else if (sh === "square") {
    g.rect(-R * 0.94, -ry * 0.94, R * 1.88, ry * 1.88);
  } else if (sh === "octagon") {
    for (var i = 0; i < 8; i++) {
      var a = Math.PI / 8 + i * Math.PI / 4;
      var px = Math.cos(a) * R, py = Math.sin(a) * ry;
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.closePath();
  } else if (sh === "chevron") {
    g.moveTo(-R, -ry * 0.35); g.lineTo(0, ry); g.lineTo(R, -ry * 0.35);
    g.lineTo(R * 0.55, -ry * 0.8); g.lineTo(0, -ry * 0.05);
    g.lineTo(-R * 0.55, -ry * 0.8); g.closePath();
  } else if (sh === "flame") {
    for (var j = 0; j <= 48; j++) {
      var fa = j / 48 * Math.PI * 2;
      var fr = 1 + Math.sin(fa * 12) * 0.055;
      var fx2 = Math.cos(fa) * R * fr, fy2 = Math.sin(fa) * ry * fr;
      if (j === 0) g.moveTo(fx2, fy2); else g.lineTo(fx2, fy2);
    }
    g.closePath();
  } else {
    g.ellipse(0, 0, R, ry, 0, 0, Math.PI * 2);
  }
  g.stroke();
  g.setLineDash([]);
  g.globalAlpha = 0.08;
  g.fillStyle = col;
  g.fill();
  g.globalAlpha = 0.85;
  g.lineWidth = 3;
  g.beginPath();
  if (sh === "snake") {
    g.moveTo(-R * 0.92, 0); g.lineTo(R * 0.92, 0);
    g.moveTo(-R * 0.55, -ry * 0.4); g.lineTo(-R * 0.38, 0);
    g.lineTo(-R * 0.55, ry * 0.4);
    g.moveTo(R * 0.38, -ry * 0.4); g.lineTo(R * 0.55, 0);
    g.lineTo(R * 0.38, ry * 0.4);
  } else if (sh === "star") {
    for (var k = 0; k < 8; k++) {
      var sa = k * Math.PI / 4;
      g.moveTo(Math.cos(sa) * R * 0.78, Math.sin(sa) * ry * 0.78);
      g.lineTo(Math.cos(sa) * R * 1.02, Math.sin(sa) * ry * 1.02);
    }
  } else if (sh === "spiral") {
    for (var m = 0; m < 3; m++) {
      var a0 = m * Math.PI * 2 / 3 + time * 0.7;
      g.moveTo(Math.cos(a0) * R * 0.35, Math.sin(a0) * ry * 0.35);
      g.quadraticCurveTo(Math.cos(a0 + 0.9) * R * 0.85,
        Math.sin(a0 + 0.9) * ry * 0.85,
        Math.cos(a0 + 1.7) * R * 0.95, Math.sin(a0 + 1.7) * ry * 0.95);
    }
  } else if (sh === "octagon") {
    g.ellipse(0, 0, R * 0.2, ry * 0.2, 0, 0, Math.PI * 2);
  }
  g.stroke();
  g.restore();
}
function mxTestActiveFormationBuffs() {
  var out = [];
  if (typeof buffs === "undefined" || !buffs) return out;
  MXTEST_FORM_FX.forEach(function (f) {
    if (!f.buffKey) return;
    var remain = buffs[f.buffKey] || 0;
    var key = "form-" + f.fid;
    if (remain <= 0) { delete mxTest.buffTotal[key]; return; }
    if (!mxTest.buffTotal[key] || remain > mxTest.buffTotal[key])
      mxTest.buffTotal[key] = remain;
    var def = formationDef(f.fid);
    out.push({ sid: key, fid: f.fid, formation: true,
      color: def.ringColor || def.color || "#e8b93d",
      name: def.name, remain: remain,
      total: mxTest.buffTotal[key],
      frac: Math.max(0, Math.min(1, remain / mxTest.buffTotal[key])),
      iconSrc: (typeof mxIconSrc === "function"
        ? mxIconSrc("formation", f.fid, "small") : "") });
  });
  return out;
}
function mxTestDrawFormationGround(g, time) {
  if (dead) return;
  var now = performance.now();
  // 持續型地面環常駐（照 buff 方案）：主題色橢圓環呼吸＋上升粒子，
  // 半徑跟聚氣圈 260、多陣疊加分圈收細，尾段閃；HUD 倒數另行。
  if (mxTestBuffDisplayOn()) {
    var sustained = mxTestActiveFormationBuffs().filter(function (b) {
      return mxTest.active ? mxTestFormFxEnabled(b.fid) : mxMatEnabled();
    });
    sustained.forEach(function (b, idx) {
      // fx3-168 第7項：持久陣圖原地錨點，唔跟人（正式照跟人）
      var anch = mxTestAuditFormAnchor(b);
      // fx3-160/161 持續陣期間持久陣圖常駐循環取代程式地面環
      //（只測試空間；正式照舊程式環），HUD 倒數另行照舊。
      if (mxTestFormSustainReady(b.fid, "sustain")) {
        var sAlpha = b.remain <= 1
          ? (Math.sin(time * 10) > 0 ? 0.95 : 0.35) : 0.95;
        mxTestDrawFormSustainSheet(g, b.fid, "sustain",
          anch.x, anch.y, Math.max(0, b.total - b.remain),
          2.0, sAlpha);
        return;
      }
      if (mxTestFormSustainOn(b.fid))
        mxMatEnsureLoad("formsustain:" + b.fid,
          mxTest.sustainFxImgState[b.fid + ":sustain"],
          function () { mxLoadFormSustainImage(b.fid, "sustain"); });
      var size = mxMatParam("formation", "size") || 1;
      var squash = mxMatParam("formation", "squash") || 0.78;
      var r = Math.max(120,
        (mxTestAuditRingRadii().sustain - idx * 16) * size);
      var breathe = 0.34 + 0.07 * Math.sin(time * 2.4 + idx * 1.3);
      if (b.remain <= 1) breathe = Math.sin(time * 10) > 0 ? 0.58 : 0.16;
      g.save();
      g.lineCap = "round";
      g.globalAlpha = breathe * 0.22;
      g.fillStyle = b.color;
      g.beginPath();
      g.ellipse(anch.x, anch.y, r, r * squash, 0, 0, Math.PI * 2);
      g.fill();
      g.globalAlpha = breathe;
      g.strokeStyle = b.color;
      g.lineWidth = 4;
      g.beginPath();
      g.ellipse(anch.x, anch.y, r, r * squash, 0, 0, Math.PI * 2);
      g.stroke();
      g.globalAlpha = breathe * 0.65;
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(anch.x, anch.y, r * 0.88, r * 0.88 * squash,
        0, 0, Math.PI * 2);
      g.stroke();
      g.restore();
      var nowMs = Date.now();
      if (nowMs - (mxTest.formParticleAt[b.fid] || 0) > 160 &&
          typeof particles !== "undefined" && particles.length < 420) {
        mxTest.formParticleAt[b.fid] = nowMs;
        var pa = Math.random() * Math.PI * 2;
        mxFxParticle({ x: anch.x + Math.cos(pa) * r * 0.92,
          y: anch.y + Math.sin(pa) * r * squash * 0.92,
          vx: (Math.random() - 0.5) * 12, vy: -30 - Math.random() * 22,
          life: 0, max: 0.85, kind: "charge", color: b.color });
      }
    });
  }
  // fx3-160 聚氣邊界／天罡持久預覽（只測試空間，純視覺）
  if (mxTest.active && mxTest.borderPreview) {
    var bp = mxTest.borderPreview;
    if (Date.now() >= bp.until) {
      mxTest.borderPreview = null;
    } else if (bp.material &&
        mxTestFormSustainReady(bp.fid, "border")) {
      mxTestDrawFormSustainSheet(g, bp.fid, "border",
        player.x, player.y, (now - bp.start) / 1000, 1.6, 0.95);
    } else {
      mxTestDrawProgramChargeRing(g, bp.fid, player.x, player.y, time);
    }
  }
  if (mxTest.active && mxTest.sustainPreview) {
    var sp = mxTest.sustainPreview;
    var spRemain = (sp.until - Date.now()) / 1000;
    if (spRemain <= 0 || !mxTestFormSustainOn(sp.fid)) {
      mxTest.sustainPreview = null;
    } else if (mxTestFormSustainReady(sp.fid, "sustain")) {
      mxTestDrawFormSustainSheet(g, sp.fid, "sustain",
        (mxTestAuditOn(7) && sp.x != null) ? sp.x : player.x,
        (mxTestAuditOn(7) && sp.y != null) ? sp.y : player.y,
        (now - sp.start) / 1000, 2.0,
        spRemain <= 0.5 ? Math.max(0, spRemain / 0.5) * 0.95 : 0.95);
    }
  }
  // 發動陣圖：地面層（drawFieldGround 之後、所有人物之前）展開，
  // 中心對聚氣圈中心，直徑 520×大小倍率，縱向壓扁貼地面。
  mxTest.formFxBursts = mxTest.formFxBursts.filter(function (burst) {
    return (now - burst.start) / 1000 <= burst.duration;
  });
  mxTest.formFxBursts.forEach(function (burst) {
    var elapsed = (now - burst.start) / 1000;
    var cx = burst.applied ? burst.x
      : (burst.follow ? player.x : burst.x);
    var cy = burst.applied ? burst.y
      : (burst.follow ? player.y : burst.y);
    if (!burst.applied && burst.chargeRing) {
      // fx3-160 聚氣階段邊界素材取代程式虛線框（地載/天罡，
      // 開關開＋已載入先用，未載入完程式虛線後備唔空白）
      if (!(mxTestFormSustainReady(burst.fid, "border") &&
          mxTestDrawFormSustainSheet(g, burst.fid, "border",
            cx, cy, elapsed, 1.6, 0.95))) {
        mxTestDrawProgramChargeRing(g, burst.fid, cx, cy, time);
      }
    }
    var img = mxTestAlphaCanvasFor("form:" + burst.fid);
    if (!img || !(img.naturalWidth || img.width)) return;
    var frame = mxTestFrameAt(elapsed, burst.duration);
    var sx = (frame % 4) * 256;
    var sy = Math.floor(frame / 4) * 256;
    var d = 520 * burst.size;
    g.save();
    g.globalCompositeOperation = "source-over"; // alphaKey 實色
    if (burst.bright !== 1) {
      var filterOk = false;
      try {
        g.filter = "brightness(" + burst.bright + ")";
        filterOk = String(g.filter).indexOf("brightness") >= 0;
      } catch (e) {}
      if (!filterOk && burst.bright < 1) g.globalAlpha = burst.bright;
    }
    g.drawImage(img, sx, sy, 256, 256,
      cx - d / 2, cy - d * burst.squash / 2, d, d * burst.squash);
    g.restore();
  });
}

// ---- fx3-146 持續效果顯示（只喺測試空間，面板開關對照）----
// 施放播完整素材一次（上面登記）；常駐唔播完整圖，免 2D 光環疊圖
// 層奇怪：腳下橢圓地面環（地面層、主題色、透明度三四成呼吸）＋
// 少量上升粒子；金鐘另加前後拆層；HUD 細圖示＋倒數圈＋尾閃。
function mxTestBuffDisplayOn() {
  // 測試跟面板開關；正式跟設定技能特效開關（程式模式返舊膠囊）
  return mxTest.active ? !!mxTestParam("fx", "buffDisplay")
    : mxMatEnabled();
}
// fx3-147：body class 控制舊文字 buff 膠囊收起（CSS 只收 data-buff
// 五招，幫會／自動等其他膠囊照舊）；離場／關開關即移除還原。
function mxTestSyncBuffDisplayClass() {
  if (!document.body) return;
  document.body.classList.toggle("mxTestBuffDisplay",
    mxTestBuffDisplayOn());
  // fx3-148：持續陣新顯示開住先收起舊文字膠囊；逐陣關素材即還原
  MXTEST_FORM_FX.forEach(function (f) {
    if (!f.buffKey) return;
    document.body.classList.toggle("mxTestFormBuff-" + f.fid,
      mxTestBuffDisplayOn() &&
      (mxTest.active ? mxTestFormFxEnabled(f.fid) : mxMatEnabled()));
  });
}
function mxTestActiveBuffs() {
  var out = [];
  if (typeof buffs === "undefined" || !buffs) return out;
  MXTEST_BUFFS.forEach(function (b) {
    var remain = buffs[b.sid] || 0;
    if (remain <= 0) { delete mxTest.buffTotal[b.sid]; return; }
    if (!mxTest.buffTotal[b.sid] || remain > mxTest.buffTotal[b.sid]) {
      mxTest.buffTotal[b.sid] = remain;
    }
    var def = skillDef(b.sid);
    out.push({ sid: b.sid, color: b.color, colors: b.colors || null,
      name: def ? def.name : b.sid, remain: remain,
      total: mxTest.buffTotal[b.sid],
      frac: Math.max(0, Math.min(1, remain / mxTest.buffTotal[b.sid])) });
  });
  // fx3-167 降級全身型入同一個 buff HUD（單字圖示，冇倒數）
  if (mxTest.active && mxTestBodyMatOn()) {
    mxTestBodyResolve().degraded.forEach(function (f) {
      out.push({ sid: "body-" + f.id, color: f.color, colors: null,
        name: f.name, glyph: f.glyph, bodyState: true,
        remain: 99, total: 99, frac: 1 });
    });
  }
  // fx3-148 持續陣入同一個 HUD 倒數（素材開住先顯示，關咗返舊膠囊）
  mxTestActiveFormationBuffs().forEach(function (b) {
    if (mxTest.active ? mxTestFormFxEnabled(b.fid) : mxMatEnabled())
      out.push(b);
  });
  return out;
}
function mxTestDrawBuffGround(time) {
  if (!mxTestBuffDisplayOn() || dead) return;
  var list = mxTestActiveBuffs();
  if (!list.length) return;
  // fx3-165 素材版（只測試空間）：煙霧環＋上升光點，唔行程式環/粒子
  if (mxTestBuffMatReady()) { mxTestDrawBuffGroundMat(list, time); return; }
  if (mxTestBuffMatOn()) {
    mxMatEnsureLoad("orbitfx:buffRing",
      mxTest.orbitFxImgState.buffRing,
      function () { mxLoadOrbitFxImage("buffRing"); });
    mxMatEnsureLoad("orbitfx:buffRise",
      mxTest.orbitFxImgState.buffRise,
      function () { mxLoadOrbitFxImage("buffRise"); });
  }
  ctx.save();
  ctx.lineCap = "round";
  list.forEach(function (b, idx) {
    if (b.formation) return; // 持續陣用大地面環，唔再加細腳環
    // 多 buff 分圈：每多一個環半徑加大一圈，顏色跟主題
    var r = (mxTestAuditRingRadii().buff - 6) + idx * 11;
    var breathe = 0.35 + 0.07 * Math.sin(time * 2.4 + idx * 1.3);
    if (b.remain <= 3) { // 就快完：環閃兩下提醒
      breathe = (Math.sin(time * 10) > 0 ? 0.55 : 0.15);
    }
    ctx.globalAlpha = breathe * 0.35;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 4, r, r * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = breathe;
    ctx.lineWidth = 3;
    if (b.colors) { // 五合：五色分段環
      b.colors.forEach(function (col, ci) {
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.ellipse(player.x, player.y + 4, r, r * 0.36, 0,
          ci * Math.PI * 2 / 5 + time * 0.35,
          (ci + 0.82) * Math.PI * 2 / 5 + time * 0.35);
        ctx.stroke();
      });
    } else {
      ctx.strokeStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(player.x, player.y + 4, r, r * 0.36, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // 少量上升粒子（節流，唔好搶 FPS）
    var now = Date.now();
    if (now - (mxTest.buffParticleAt[b.sid] || 0) > 130 &&
        typeof particles !== "undefined" && particles.length < 420) {
      mxTest.buffParticleAt[b.sid] = now;
      var a = Math.random() * Math.PI * 2;
      mxFxParticle({ x: player.x + Math.cos(a) * r * 0.85,
        y: player.y + 2 + Math.sin(a) * r * 0.3,
        vx: (Math.random() - 0.5) * 12, vy: -30 - Math.random() * 22,
        life: 0, max: 0.85, kind: "charge", color: b.color });
    }
  });
  ctx.restore();
}
function mxTestDrawJinzhongLayer(front, time) {
  // 金鐘前後拆層：同圖兩次，後層全圖喺人物後，前層只裁下半截
  // 弧線喺人物前、更淡，鐘罩住人而唔係一張圖貼喺身上。
  if (!mxTestBuffDisplayOn() || dead) return;
  if (!(typeof buffs !== "undefined" && buffs && buffs.jinzhong > 0)) return;
  if (mxTest.active && !mxTestFxEnabled("jinzhong")) return;
  var img = mxTestAlphaCanvasFor("fx:jinzhong");
  if (!img || !(img.naturalWidth || img.width)) {
    mxLoadFxImage("jinzhong"); // 正式常駐分層按需載入
    return;
  }
  var d = 210 * (mxTest.active ? (mxTestParam("fx", "size") || 1) : 1);
  var cx = player.x, cy = player.y - 34;
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  if (front) {
    ctx.beginPath();
    ctx.rect(cx - d / 2, player.y - 8, d, d / 2);
    ctx.clip();
    ctx.globalAlpha = 0.2 + 0.04 * Math.sin(time * 2.4);
  } else {
    ctx.globalAlpha = 0.34 + 0.06 * Math.sin(time * 2.4);
  }
  // 最盛格（第 8 格）常駐，唔循環播完整動畫
  ctx.drawImage(img, 768, 256, 256, 256, cx - d / 2, cy - d / 2, d, d);
  ctx.restore();
}
var _mxTestOrigDrawAura = mxFx3DrawAura;
mxFx3DrawAura = function (time) {
  // fx3-157：素材氣場開住就收起腳下層數／真技程式黃圈，
  // buff 地面環同金鐘分層照舊；關咗／未載入完即刻還原。
  // fx3-165：層數星塵素材開住（氣場素材未開）就收起程式層數
  // 橢圓（出招星塵取代、平時唔常駐），真技金紅雙環照舊畫；
  // 兩款素材齊開就火焰常駐＋出招星塵疊加，星塵喺人物後層畫。
  if (!mxTestAuraReady()) {
    if (mxTestLayerMatReady()) {
      if (typeof mxFx3TrueActive === "function" && mxFx3TrueActive() &&
          char && !dead) {
        var pu = 1 + Math.sin(time * 5.2) * 0.07;
        ctx.save();
        ctx.lineCap = "round";
        ctx.globalCompositeOperation = "lighter";
        ctx.strokeStyle = "#c0392b"; ctx.globalAlpha = 0.9;
        ctx.lineWidth = 5;
        ctx.shadowColor = "#c0392b"; ctx.shadowBlur = 22;
        ctx.beginPath();
        ctx.ellipse(player.x, player.y + 3, 58 * pu, 21 * pu, 0, 0,
          Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "#f2d16b"; ctx.globalAlpha = 0.95;
        ctx.lineWidth = 3.4;
        ctx.shadowColor = "#f2d16b"; ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.ellipse(player.x, player.y + 3, 44 * pu, 16 * pu, 0, 0,
          Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    } else {
      _mxTestOrigDrawAura(time);
    }
  }
  mxTestDrawBuffGround(time); // 腳下地面層，人物之前畫
  mxTestDrawLayerOrbit(time); // 星塵人物後層，唔遮樣貌名牌
  mxTestDrawJinzhongLayer(false, time); // 金鐘後層全圖
  mxTestDrawBodyLayer(false, time); // fx3-167 狀態後層＋降級腳環
  mxTestDrawAuditSeqLayer(false); // fx3-168 流程後層＋墨痕/環預覽
  mxTestDrawInteractLayer(false, time); // fx3-169 打坐氣流環後層
};
// fx3-165：星塵模式收起程式層數上升粒子（常駐嗰批）
var _mxTestOrigAuraTick = mxFx3AuraTick;
mxFx3AuraTick = function (dt) {
  if (mxTestLayerMatReady()) return;
  return _mxTestOrigAuraTick(dt);
};
// fx3-165：出招成功先觸發星塵（扣內力/入冷卻先算出咗招）
var _mxTestOrigCastSkill2 = castSkill;
castSkill = function (sid) {
  if (mxTestAuditOpLocked()) return; // fx3-172 倒下／復活鎖操作
  var mpB = char ? char.mp : 0, cdB = skillCd[sid] || 0;
  var out = _mxTestOrigCastSkill2(sid);
  if (char && (char.mp < mpB || (skillCd[sid] || 0) > cdB)) {
    mxTestLayerCast(sid); // 內部 layerMatOn 守衛（正式跟設定）
  }
  return out;
};
// fx3-165：天氣紋理全屏層（投射物之後、粒子之前）
var _mxTestOrigDrawProjectiles165 = drawProjectiles;
drawProjectiles = function () {
  var out = _mxTestOrigDrawProjectiles165();
  mxTestDrawWeather(performance.now() / 1000); // 內部排程/面板守衛
  return out;
};
// fx3-157：境界氣場後層。素材版開住嗰陣暫時收起境界，令程式
// 雙環加光點唔畫，但套裝拖尾／菱點同怪物護盾環照舊行；之後
// 畫素材氣場後層全圖。正式玩法（測試空間外）完全唔經呢度。
var _mxTestOrigM7DrawAura = m7DrawAura;
m7DrawAura = function (time) {
  if (!mxTestAuraReady()) {
    if (mxTestAuraOn())
      mxMatEnsureLoad("aura:" + mxTestAuraKind(),
        mxTest.auraImgState[mxTestAuraKind()],
        function () { mxLoadAuraImage(); });
    _mxTestOrigM7DrawAura(time); return;
  }
  var saved = null, had = false;
  if (char && char.m7 && char.m7.faction) {
    saved = char.m7.faction; had = true;
    char.m7.faction = null;
  }
  try { _mxTestOrigM7DrawAura(time); }
  finally { if (had) char.m7.faction = saved; }
  mxTestDrawAuraLayer(false, time);
};
var _mxTestOrigDrawPlayerSprite = drawPlayerSprite;
function mxTestDrawRaiseSprite(x, y, cur) {
  var cv = cur.cv;
  // 同行走圖同高 96：866 闊畫布等比出約 113 闊，中心錨點對
  // 玩家 x、腳底 y=711 對位（同行走圖 -h+4），人物唔跳位。
  var h = 96, w = h * cv.width / cv.height;
  var bodyW = h * 433 / 736; // 人物本體闊，防具光邊跟返行走圖
  ctx.save();
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "rgba(50,40,20,0.28)";
  ctx.beginPath(); ctx.ellipse(x, y + 3, 19, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.translate(x, y);
  // 武器級別光暈同高級防具光邊照行走圖（套裝人像只喺裝備頁，
  // 地圖基本衫，抬手基本衫版唔換衫）
  var _wg = char ? equippedGear(char, "weapon") : null;
  var _wdef = _wg ? GEAR_DEFS[_wg.def] : null;
  var _tier = _wdef ? gearTierOf(_wdef.lv) : 0;
  var _plus = _wg ? (_wg.plus || 0) : 0;
  if (_tier > 0 || _plus >= 7) {
    var _vis = GEAR_TIER_VISUAL[Math.max(1, _tier)];
    var _pulse = _plus >= 10
      ? 0.72 + 0.28 * Math.sin(performance.now() / 260) : 1;
    var _blur = (_tier === 1 ? 7 : _tier === 2 ? 11 : 15) +
      (_plus >= 7 ? 6 : 0) + (_plus >= 10 ? 4 : 0);
    ctx.save();
    ctx.shadowColor = _vis.color;
    ctx.shadowBlur = _blur * _pulse;
    ctx.globalAlpha = (_tier === 1 ? 0.5 : _tier === 2 ? 0.72 : 0.88) *
      _pulse;
    ctx.drawImage(cv, -w / 2 - 2, -h + 2, w + 4, h + 4);
    ctx.drawImage(cv, -w / 2 - 2, -h + 2, w + 4, h + 4);
    ctx.restore();
  }
  ctx.drawImage(cv, -w / 2, -h + 4, w, h);
  var _ag = char ? equippedGear(char, "armor") : null;
  var _adef = _ag ? GEAR_DEFS[_ag.def] : null;
  if (_adef && (_adef.lv || 1) >= 13) {
    var _trim = (_adef.lv >= 17) ? "#f2c14e" : "#bcd6ea";
    ctx.save();
    ctx.strokeStyle = _trim; ctx.fillStyle = _trim;
    ctx.globalAlpha = 0.85; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.shadowColor = _trim; ctx.shadowBlur = 5;
    [-1, 1].forEach(function (sd) {
      ctx.beginPath();
      ctx.arc(sd * bodyW * 0.30, -h * 0.735, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(0, -h * 0.80, bodyW * 0.17,
      Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.moveTo(-bodyW * 0.26, -h * 0.10);
    ctx.quadraticCurveTo(0, -h * 0.055, bodyW * 0.26, -h * 0.10);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  return true;
}
drawPlayerSprite = function (x, y, facing, phase, moving, running) {
  var out = false;
  var vis = (x === player.x && y === player.y)
    ? mxTestAuditPlayerVis() : { alpha: 1, grey: false };
  var visApplied = vis.alpha < 1 || vis.grey;
  if (visApplied) {
    ctx.save();
    ctx.globalAlpha = vis.alpha;
    if (vis.grey) {
      try { ctx.filter = "grayscale(0.85)"; } catch (e) {}
    }
  }
  if (x === player.x && y === player.y) {
    // fx3-173 倒下／半跪人物圖最優先（倒下等待／復活金焰）
    out = mxTestDrawDownPose(x, y, facing);
    // fx3-171 分層換裝優先（華清套/逐格檢視，含打坐格）
    if (!out)
      out = mxTestPdDraw(x, y, facing, phase, moving, running);
    // fx3-170 打坐盤腿圖優先（03 已按 Ready 決定唔壓縮）
    if (!out && typeof sitting !== "undefined" && sitting)
      out = mxTestDrawMeditatePose(x, y, facing);
    if (!out) {
      var cur = mxTestRaiseCurrent();
      if (cur) out = mxTestDrawRaiseSprite(x, y, cur);
    }
  }
  if (!out) {
    out = _mxTestOrigDrawPlayerSprite(x, y, facing, phase, moving,
      running);
  }
  if (visApplied) ctx.restore();
  if (x === player.x && y === player.y) {
    mxTestDrawAuraLayer(true, performance.now() / 1000);
    mxTestDrawJinzhongLayer(true, performance.now() / 1000);
    mxTestDrawBodyLayer(true, performance.now() / 1000);
    mxTestDrawAuditSeqLayer(true); // fx3-168 流程前層
    mxTestDrawOnceFxList(true); // 受擊/會心/聚氣一次性
    mxTestDrawInteractLayer(true, performance.now() / 1000);
  }
  return out;
};
// fx3-156：抬手播緊嗰陣收起程式武器揮動，唔好雙武器；抬手圖未
// 載入完／開關關咗就照舊揮動後備。
var _mxTestOrigDrawBlade = drawBlade;
drawBlade = function () {
  if (mxTestPdAttackDrawing()) return; // 分層圖已有武器，唔雙武器
  if (mxTestRaiseCurrent()) return;
  return _mxTestOrigDrawBlade();
};
// HUD 剩餘時間：已驗收技能細圖示＋倒數圈（conic-gradient）＋秒數，
// 就快完（≤3 秒）閃兩下。跟 --u/token，唔寫死 px 字體。
// fx3-147 定位：橫排換行放喺左邊狀態框／聊天框／舊膠囊列下方，
// 量度實際 rect（自訂 HUD 位置照樣跟到，唔假設預設位），再鉗
// 底緣喺搖桿（左手模式就技能簇）上方同畫面底邊之內；聊天框
// 好高嗰陣寧願輕疊透明聊天框，都唔壓搖桿／凸出底邊。
function mxTestPlaceBuffHud(el) {
  if (!el || el.classList.contains("hidden")) return;
  var u = parseFloat(getComputedStyle(document.documentElement)
    .getPropertyValue("--u")) || 1;
  var gap = Math.max(4, 6 * u);
  var rect = el.getBoundingClientRect();
  var left = rect.left, right = left + el.offsetWidth;
  var h = el.offsetHeight;
  if (!(h > 0) || !(right > left)) return;
  function visibleRect(id) {
    var n = document.getElementById(id);
    if (!n || n.classList.contains("hidden")) return null;
    var r = n.getBoundingClientRect();
    return (r.width > 0 && r.height > 0) ? r : null;
  }
  function xOverlap(r) { return r && r.left < right && r.right > left; }
  var top = gap;
  ["hud", "chatBox", "buffBar"].forEach(function (id) {
    var r = visibleRect(id);
    if (xOverlap(r)) top = Math.max(top, r.bottom + gap);
  });
  var maxBottom = window.innerHeight - gap;
  ["joyBase", "joyHint", "cluster"].forEach(function (id) {
    var r = visibleRect(id);
    // 只鉗橫向重疊兼喺錨點附近／下方嘅可見障礙（搖桿自訂去
    // 第二邊、左手模式搖桿喺右邊嗰陣唔好無故推高成排；聊天框
    // 好高令錨點跌過搖桿頂嗰陣都要鉗返上嚟。joyZone 係透明
    // 觸控區唔計，計嘅係搖桿本體 joyBase）
    if (xOverlap(r) && r.top > top - h - gap) {
      maxBottom = Math.min(maxBottom, r.top - gap);
    }
  });
  top = Math.min(top, maxBottom - h);
  top = Math.max(gap, top);
  el.style.top = Math.round(top) + "px";
}
function mxTestRenderBuffHud() {
  mxTestSyncBuffDisplayClass();
  var el = document.getElementById("mxTestBuffHud");
  var list = mxTestActiveBuffs();
  // fx3-167 降級狀態圖示唔受持續效果顯示開關影響
  var hasBody = list.some(function (b) { return b.bodyState; });
  if (!mxTestBuffDisplayOn() && !hasBody) {
    if (el) el.classList.add("hidden");
    return;
  }
  if (!list.length) {
    if (el) el.classList.add("hidden");
    return;
  }
  if (!el) {
    el = document.createElement("div");
    el.id = "mxTestBuffHud";
    el.className = "mxTestBuffHud";
    el.setAttribute("aria-label", "持續效果剩餘時間");
    document.body.appendChild(el);
  }
  el.classList.remove("hidden");
  // 內功五招＋持續陣一齊開嗰陣放闊到一行五粒，維持兩行唔撞搖桿
  el.style.maxWidth = list.length > 5
    ? "min(calc(var(--u)*330px),72vw)" : "";
  var sig = list.map(function (b) { return b.sid; }).join(",");
  if (el.getAttribute("data-sig") !== sig) {
    el.setAttribute("data-sig", sig);
    el.innerHTML = list.map(function (b) {
      return '<div class="mxTestBuffChip" data-buff="' + b.sid + '">' +
        '<span class="mxTestBuffRing">' + (b.glyph
          ? '<span class="mxTestBuffGlyph" style="color:' +
            b.color + '">' + b.glyph + "</span>"
          : '<img alt="" src="' +
            (b.iconSrc || ("assets/icons/skill-" + b.sid +
              '-small.webp?v=' + (window.BUILD_VERSION || ""))) +
            '" />') + "</span>" +
        '<span class="mxTestBuffSec"></span></div>';
    }).join("");
  }
  list.forEach(function (b) {
    var chip = el.querySelector('[data-buff="' + b.sid + '"]');
    if (!chip) return;
    var ring = chip.querySelector(".mxTestBuffRing");
    var sec = chip.querySelector(".mxTestBuffSec");
    if (ring) {
      ring.style.background = "conic-gradient(" + b.color + " " +
        Math.round(b.frac * 360) + "deg, rgba(43,33,24,.35) 0deg)";
    }
    if (sec) sec.textContent = b.bodyState ? b.name
      : Math.ceil(b.remain) + "s";
    chip.classList.toggle("mxTestBuffFlash",
      !b.bodyState && b.remain <= 3);
    chip.title = b.bodyState ? b.name + "（降級顯示）"
      : b.name + " 剩 " + Math.ceil(b.remain) + " 秒";
  });
  mxTestPlaceBuffHud(el); // fx3-147 量度定位，唔壓搖桿唔凸底
}

// ---- 場地繪製 ----
function mxTestFont(n, weight) {
  return (weight || 900) + " " + n +
    "px 'Noto Serif TC','Songti TC',serif";
}
var _mxTestOrigDrawFieldGround = drawFieldGround;
drawFieldGround = function (g, camX, camY, vw, vh, time, def) {
  if (def && def._zone === MXTEST_ZONE) {
    mxTestDrawGround(g, camX, camY, vw, vh);
    mxTestDrawWaterPreview(g, time); // fx3-166 水面試放（地面層）
    // 陣圖／持續地面環喺地面層畫，人物之後先畫唔會遮住
    mxTestDrawFormationGround(g, time);
    return;
  }
  var out = _mxTestOrigDrawFieldGround(g, camX, camY, vw, vh, time, def);
  // fx3-150 正式陣圖／持續陣地面環同樣地面層，唔遮人物判定
  mxTestDrawFormationGround(g, time);
  return out;
};
function mxTestDrawGround(g, camX, camY, vw, vh) {
  var def = MAP_DEFS[MXTEST_ZONE];
  g.fillStyle = def.ground;
  g.fillRect(camX, camY, vw, vh);
  var tile = 100;
  var x0 = Math.floor(camX / tile) * tile;
  var y0 = Math.floor(camY / tile) * tile;
  g.fillStyle = def.alt;
  for (var x = x0; x < camX + vw; x += tile) {
    for (var y = y0; y < camY + vh; y += tile) {
      if (((x / tile + y / tile) % 2 + 2) % 2 === 0) {
        g.fillRect(x, y, tile, tile);
      }
    }
  }
  // 100 格線
  g.strokeStyle = "rgba(90,64,36,0.18)";
  g.lineWidth = 1.5;
  g.beginPath();
  for (var gx = x0; gx < camX + vw; gx += tile) {
    g.moveTo(gx, camY); g.lineTo(gx, camY + vh);
  }
  for (var gy = y0; gy < camY + vh; gy += tile) {
    g.moveTo(camX, gy); g.lineTo(camX + vw, gy);
  }
  g.stroke();
  // 方向軸＋標記
  g.strokeStyle = "rgba(140,43,33,0.4)";
  g.lineWidth = 2.5;
  g.setLineDash([12, 9]);
  g.beginPath();
  g.moveTo(MXTEST_CX - 340, MXTEST_CY);
  g.lineTo(MXTEST_CX + 340, MXTEST_CY);
  g.moveTo(MXTEST_CX, MXTEST_CY - 340);
  g.lineTo(MXTEST_CX, MXTEST_CY + 340);
  g.stroke();
  g.setLineDash([]);
  // 距離標尺圈 100／200／300（真圓，判定距離即 hypot）
  [100, 200, 300].forEach(function (r, i) {
    g.strokeStyle = i === 1 ? "rgba(176,58,36,0.85)"
      : "rgba(90,64,36,0.65)";
    g.lineWidth = i === 1 ? 3.5 : 2.5;
    g.beginPath();
    g.arc(MXTEST_CX, MXTEST_CY, r, 0, Math.PI * 2);
    g.stroke();
    g.font = mxTestFont(20);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineWidth = 4;
    g.strokeStyle = "rgba(246,236,210,0.9)";
    var label = String(r);
    g.strokeText(label, MXTEST_CX + r, MXTEST_CY - 16);
    g.fillStyle = "#8c2b21";
    g.fillText(label, MXTEST_CX + r, MXTEST_CY - 16);
  });
  // 方向字
  g.font = mxTestFont(24);
  g.textAlign = "center";
  g.textBaseline = "middle";
  [["北", 0, -362], ["南", 0, 362], ["西", -362, 0], ["東", 362, 0]]
    .forEach(function (d) {
      g.lineWidth = 5;
      g.strokeStyle = "rgba(246,236,210,0.9)";
      g.strokeText(d[0], MXTEST_CX + d[1], MXTEST_CY + d[2]);
      g.fillStyle = "#54432c";
      g.fillText(d[0], MXTEST_CX + d[1], MXTEST_CY + d[2]);
    });
  // 中心點
  g.fillStyle = "#b03a24";
  g.beginPath();
  g.arc(MXTEST_CX, MXTEST_CY, 6, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "#f6ecd2";
  g.lineWidth = 2;
  g.stroke();
  // 群體圈中心標記
  g.strokeStyle = "rgba(46,125,116,0.7)";
  g.lineWidth = 2.5;
  g.setLineDash([8, 7]);
  g.beginPath();
  g.arc(MXTEST_CX - 380, MXTEST_CY - 20, 130, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  // 場邊
  g.strokeStyle = "rgba(90,64,36,0.85)";
  g.lineWidth = 6;
  g.strokeRect(36, 36, mapW(MXTEST_ZONE) - 72, mapH(MXTEST_ZONE) - 72);
}
var _mxTestOrigDrawFieldMonster = drawFieldMonster;
drawFieldMonster = function (g, m, time) {
  if (m && m.mxTestDummy) {
    mxTestDrawDummy(g, m, time);
    return;
  }
  return _mxTestOrigDrawFieldMonster(g, m, time);
};
function mxTestDrawDummy(g, m, time) {
  var scale = m.mxTestDummy === "boss" ? 1.9 :
    m.mxTestDummy === "single" ? 1.15 : 0.92;
  var flash = m.flash > 0;
  var wood = flash ? "#ffffff" : "#8a5a34";
  var woodDark = flash ? "#ffffff" : "#6e4525";
  var straw = flash ? "#ffffff" : "#d9b478";
  g.save();
  g.translate(m.x, m.y);
  g.scale(scale, scale);
  // 影＋底座
  g.fillStyle = "rgba(50,40,20,0.3)";
  g.beginPath();
  g.ellipse(0, 5, 40, 12, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = woodDark;
  g.fillRect(-34, -6, 68, 10);
  g.fillRect(-8, -14, 16, 12);
  // 主柱
  g.fillStyle = wood;
  g.fillRect(-9, -96, 18, 88);
  // 橫臂（木人樁手）
  g.fillRect(-40, -78, 80, 11);
  g.fillRect(-30, -58, 60, 10);
  g.fillStyle = woodDark;
  g.beginPath();
  g.arc(-40, -72, 8, 0, Math.PI * 2);
  g.arc(40, -72, 8, 0, Math.PI * 2);
  g.fill();
  // 草紮身
  g.fillStyle = straw;
  g.beginPath();
  g.ellipse(0, -46, 24, 30, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = flash ? "#ffffff" : "#b08a4a";
  g.lineWidth = 2.5;
  [-62, -46, -30].forEach(function (yy) {
    g.beginPath();
    g.ellipse(0, yy, 23, 7, 0, 0, Math.PI);
    g.stroke();
  });
  // 頭
  g.fillStyle = straw;
  g.beginPath();
  g.arc(0, -104, 17, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = flash ? "#ffffff" : "#8c2b21";
  g.lineWidth = 4;
  g.beginPath();
  g.arc(0, -108, 17, Math.PI * 1.05, Math.PI * 1.95);
  g.stroke();
  g.restore();
  // 名牌＋血條＋血量數字；fx3-164 群體木人只畫血條（名牌同
  // 血量數字互相重疊），單體/Boss 照舊，目標名喺目標血條睇
  var isGroup = m.mxTestDummy === "group";
  var topY = m.y - 132 * scale - (m.id % 2) * 10;
  if (!isGroup) {
    topY = drawNameTag(g, m.x, topY, m.name,
      m.mxTestDummy === "boss" ? "#ffd76b" : "#fff3d8",
      m.isTarget || m.mxTestDummy === "boss") || topY;
  }
  var w = m.mxTestDummy === "boss" ? 130 : isGroup ? 64 : 92;
  g.fillStyle = "rgba(43,33,24,0.72)";
  rr(g, m.x - w / 2, topY + 3, w, 10, 5);
  g.fill();
  if (m.hp > 0) {
    g.fillStyle = m.isTarget ? "#ff7a6b" : "#e5484d";
    rr(g, m.x - w / 2 + 1.5, topY + 4.5,
      (w - 3) * Math.max(0, Math.min(1, m.hp / m.maxHp)), 7, 3.5);
    g.fill();
  }
  if (!isGroup) {
    g.font = mxTestFont(15, 800);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineWidth = 3.5;
    g.strokeStyle = "rgba(43,33,24,0.8)";
    var hpText = Math.max(0, Math.ceil(m.hp)) + "／" + m.maxHp;
    g.strokeText(hpText, m.x, topY + 24);
    g.fillStyle = "#ffe9a8";
    g.fillText(hpText, m.x, topY + 24);
  }
  if (m.isTarget) {
    g.strokeStyle = "rgba(242,209,107,0.95)";
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(m.x, m.y + 4,
      (m.mxTestDummy === "boss" ? 78 : 50) +
        Math.sin(time * 5) * 2.5, 16, 0, 0, Math.PI * 2);
    g.stroke();
  }
}


// ---- fx3-164 下方置中分類列 ----
// 十類：六武器（各五招）/內功（十招）/陣法（八陣）/普攻（六武器）/
// 召喚（四型普通怪＋Boss）。撳分類展開全部圖示格，再撳收起、
// 撳第二類切換；撳招即試放兼收起展開格。圖示用已整合
// assets/icons 細圖（懶載入，唔入預載清單，預載照 175）。
function mxTestDockCats() {
  var cats = WEAPON_ORDER.map(function (wt) {
    return {
      id: wt, label: WEAPON_TYPES[wt].name,
      items: SKILL_DEFS.filter(function (d) {
        return d.weapon === wt;
      }).map(function (d) {
        return { kind: "skill", id: d.id, name: d.name,
          iconKind: "skill", fallback: d.icon || d.name.charAt(0) };
      })
    };
  });
  cats.push({
    id: "internal", label: "內功",
    items: SKILL_DEFS.filter(function (d) {
      return d.weapon === "internal";
    }).map(function (d) {
      return { kind: "skill", id: d.id, name: d.name,
        iconKind: "skill", fallback: d.icon || d.name.charAt(0) };
    })
  });
  cats.push({
    id: "formation", label: "陣法",
    items: MXTEST_FORM_FX.map(function (f) {
      return { kind: "formation", id: f.fid, name: f.name,
        iconKind: "formation", fallback: f.name.charAt(0) };
    })
  });
  cats.push({
    id: "basic", label: "普攻",
    items: WEAPON_ORDER.map(function (wt) {
      return { kind: "basic", id: wt,
        name: WEAPON_TYPES[wt].name + "普攻",
        iconKind: "", fallback: WEAPON_TYPES[wt].icon };
    })
  });
  cats.push({
    id: "summon", label: "召喚",
    items: Object.keys(MXTEST_SUMMONS).map(function (kind) {
      return { kind: "summon", id: kind,
        name: MXTEST_SUMMONS[kind].label,
        iconKind: "", fallback: MXTEST_SUMMONS[kind].label.charAt(0) };
    }).concat([{ kind: "summon", id: "boss", name: "Boss",
      iconKind: "", fallback: "王" }])
  });
  return cats;
}
function mxTestDockItemHtml(it) {
  var img = "";
  if (it.iconKind && typeof mxIconSrc === "function") {
    var src = mxIconSrc(it.iconKind, it.id, "small");
    if (src) {
      img = '<img src="' + src + '" alt="" loading="lazy" ' +
        'decoding="async" onerror="this.remove()" />';
    }
  }
  return '<button type="button" class="mxTestDockItem" ' +
    'data-mxtestdockitem="' + it.kind + "|" + it.id + '" ' +
    'aria-label="試放' + escapeHtml(it.name) + '">' +
    '<span class="mxTestDockIco">' +
    escapeHtml(it.fallback || "") + img + "</span>" +
    '<span class="mxTestDockName">' + escapeHtml(it.name) +
    "</span></button>";
}
function mxTestRenderDock() {
  var dock = document.getElementById("mxTestDock");
  if (!dock) return;
  var cats = mxTestDockCats();
  var open = null;
  cats.forEach(function (c) {
    if (c.id === mxTest.dockCat) open = c;
  });
  if (!open) mxTest.dockCat = null;
  dock.innerHTML =
    '<div class="mxTestDockGrid' + (open ? "" : " hidden") + '"' +
    (open ? ' aria-label="' + escapeHtml(open.label) + '技能"' : "") +
    ">" + (open ? open.items.map(mxTestDockItemHtml).join("") : "") +
    "</div>" +
    '<div class="mxTestDockBar" role="tablist" aria-label="測試分類">' +
    cats.map(function (c) {
      var on = mxTest.dockCat === c.id;
      return '<button type="button" class="mxTestDockCat' +
        (on ? " on" : "") + '" data-mxtestdockcat="' + c.id +
        '" aria-pressed="' + String(on) + '">' +
        escapeHtml(c.label) + "</button>";
    }).join("") + "</div>";
}
function mxTestDockToggleCat(catId) {
  mxTest.dockCat = mxTest.dockCat === catId ? null : catId;
  mxTestRenderDock();
}
// 撳招試放：自動切武器、全招解鎖照舊、冷卻同內力補滿方便連試
// （只喺測試空間清 skillCd/補 mp，唔改正式冷卻數值同存檔）。
function mxTestDockCastSkill(sid) {
  if (!mxTest.active || !char || dead) return false;
  var def = skillDef(sid);
  if (!def) return false;
  if (def.weapon !== "internal" &&
      currentWeaponType(char) !== def.weapon) {
    mxTestEquipWeaponType(def.weapon, true);
    if (typeof mxTestLoadAtkFxStages === "function")
      mxTestLoadAtkFxStages(def.weapon);
    if (mxTestRaiseEnabled(def.weapon))
      mxTestLoadRaiseImages(def.weapon);
  }
  skillCd[sid] = 0;
  var d = derived(char);
  if (char.mp < def.mp) char.mp = d.maxMp;
  castSkill(sid);
  return true;
}
function mxTestDockBasic(wt) {
  if (!mxTest.active || !char || dead || !WEAPON_TYPES[wt]) return false;
  if (currentWeaponType(char) !== wt) {
    mxTestEquipWeaponType(wt, true);
    if (typeof mxTestLoadAtkFxStages === "function")
      mxTestLoadAtkFxStages(wt);
    if (mxTestRaiseEnabled(wt)) mxTestLoadRaiseImages(wt);
  }
  atkCd = 0;
  pressAttack(); // 切武器兼即刻普攻，連撳行三段
  return true;
}
function mxTestDockPick(kind, id) {
  if (!mxTest.active) return;
  mxTest.dockCat = null;
  mxTestRenderDock();
  if (kind === "skill") mxTestDockCastSkill(id);
  else if (kind === "formation") mxTestTryFormation(id);
  else if (kind === "basic") mxTestDockBasic(id);
  else if (kind === "summon") mxTestSummon(id);
}
function mxTestEnsureDock() {
  if (document.getElementById("mxTestDock")) return;
  var dock = document.createElement("div");
  dock.id = "mxTestDock";
  dock.className = "mxTestDock hidden";
  document.body.appendChild(dock);
  dock.addEventListener("click", function (e) {
    var t = e.target;
    var cat = t.closest ? t.closest("[data-mxtestdockcat]") : null;
    if (cat) {
      sfx("click");
      mxTestDockToggleCat(cat.getAttribute("data-mxtestdockcat"));
      return;
    }
    var item = t.closest ? t.closest("[data-mxtestdockitem]") : null;
    if (item) {
      var parts = item.getAttribute("data-mxtestdockitem").split("|");
      sfx("click");
      mxTestDockPick(parts[0], parts[1]);
    }
  });
  mxTestRenderDock();
}

// ---- 控制面板（登記制自動出控制項）----
function mxTestEnsureChrome() {
  mxTestEnsureDock();
  if (document.getElementById("mxTestBar")) return;
  var bar = document.createElement("div");
  bar.id = "mxTestBar";
  bar.className = "mxTestBar hidden";
  bar.innerHTML =
    '<span class="mxTestBarTitle">測試空間</span>' +
    '<span class="mxTestFps" id="mxTestFps">FPS —</span>' +
    '<span class="mxTestPdStatus" id="mxTestPdStatus"></span>' +
    '<button type="button" class="mxTestChip" id="mxTestPanelBtn"' +
    ' aria-pressed="false">控制面板</button>' +
    '<button type="button" class="mxTestChip mxTestExitBtn"' +
    ' id="mxTestExitBtn">離開</button>';
  document.body.appendChild(bar);
  var panel = document.createElement("div");
  panel.id = "mxTestPanel";
  panel.className = "mxPopPanel mxTestPanel hidden";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "測試空間控制面板");
  document.body.appendChild(panel);
  bar.addEventListener("click", function (e) {
    if (e.target.id === "mxTestExitBtn") {
      sfx("click");
      mxTestExit();
    } else if (e.target.id === "mxTestPanelBtn") {
      sfx("click");
      mxTest.panelOpen = !mxTest.panelOpen;
      mxTestShowChrome(true);
    }
  });
  panel.addEventListener("click", function (e) {
    var t = e.target;
    var tab = t.closest ? t.closest("[data-mxtesttab]") : null;
    if (tab) {
      mxTest.tab = tab.getAttribute("data-mxtesttab");
      sfx("click");
      mxTestRenderPanel();
      return;
    }
    if (t.id === "mxTestPanelClose") {
      mxTest.panelOpen = false;
      mxTestShowChrome(true);
      return;
    }
    if (t.id === "mxTestResetBtn") {
      sfx("click");
      mxTestResetParams();
      return;
    }
    var tog = t.closest ? t.closest("[data-mxtesttoggle]") : null;
    if (tog) {
      var parts = tog.getAttribute("data-mxtesttoggle").split("|");
      mxTestSetParam(parts[0], parts[1],
        !mxTestParam(parts[0], parts[1]));
      sfx("click");
      mxTestRenderPanel();
      return;
    }
    var sel = t.closest ? t.closest("[data-mxtestsel]") : null;
    if (sel) {
      var sp = sel.getAttribute("data-mxtestsel").split("|");
      mxTestSetParam(sp[0], sp[1], sp[2]);
      sfx("click");
      mxTestRenderPanel();
      return;
    }
    var act = t.closest ? t.closest("[data-mxtestaction]") : null;
    if (act) {
      var ap = act.getAttribute("data-mxtestaction").split("|");
      var c = mxTestControl(ap[0], ap[1]);
      if (c && c.onChange) c.onChange();
      sfx("click");
    }
  });
  panel.addEventListener("input", function (e) {
    var t = e.target;
    if (!t.getAttribute || !t.getAttribute("data-mxtestslider")) return;
    var parts = t.getAttribute("data-mxtestslider").split("|");
    mxTestSetParam(parts[0], parts[1], Number(t.value));
    var valEl = panel.querySelector(
      '[data-mxtestval="' + parts[0] + "|" + parts[1] + '"]');
    if (valEl) {
      valEl.textContent = mxTestFormatVal(
        mxTestControl(parts[0], parts[1]),
        mxTestParam(parts[0], parts[1]));
    }
  });
}
function mxTestFormatVal(c, v) {
  if (!c) return String(v);
  var text = c.step && c.step < 1
    ? Number(v).toFixed(2) : String(Math.round(Number(v)));
  return text + (c.unit || "");
}
function mxTestControlHtml(item, c) {
  var v = mxTestParam(item.id, c.key);
  var head = '<div class="mxTestCtlHead"><span class="mxTestCtlLab">' +
    escapeHtml(c.label) + "</span>";
  var desc = c.desc
    ? '<div class="mxTestCtlDesc">' + escapeHtml(c.desc) + "</div>" : "";
  if (c.type === "toggle") {
    return '<div class="mxTestCtl">' + head +
      '<button type="button" class="mxTestChip' + (v ? " on" : "") +
      '" data-mxtesttoggle="' + item.id + "|" + c.key +
      '" aria-pressed="' + String(!!v) + '">' +
      (v ? "開" : "關") + "</button></div>" + desc + "</div>";
  }
  if (c.type === "slider") {
    return '<div class="mxTestCtl">' + head +
      '<span class="mxTestCtlVal" data-mxtestval="' + item.id + "|" +
      c.key + '">' + escapeHtml(mxTestFormatVal(c, v)) +
      "</span></div>" +
      '<input type="range" class="mxTestRange" min="' + c.min +
      '" max="' + c.max + '" step="' + c.step + '" value="' + v +
      '" data-mxtestslider="' + item.id + "|" + c.key +
      '" aria-label="' + escapeHtml(c.label) + '" />' +
      desc + "</div>";
  }
  if (c.type === "select") {
    var chips = (c.options || []).map(function (opt) {
      return '<button type="button" class="mxTestChip' +
        (String(v) === String(opt[0]) ? " on" : "") +
        '" data-mxtestsel="' + item.id + "|" + c.key + "|" + opt[0] +
        '" aria-pressed="' + String(String(v) === String(opt[0])) +
        '">' + escapeHtml(opt[1]) + "</button>";
    }).join("");
    return '<div class="mxTestCtl">' + head + "</div>" +
      '<div class="mxTestChipRow">' + chips + "</div>" + desc + "</div>";
  }
  if (c.type === "action") {
    return '<div class="mxTestCtl">' + head +
      '<button type="button" class="mxPopBtn mxTestActBtn"' +
      ' data-mxtestaction="' + item.id + "|" + c.key + '">' +
      escapeHtml(c.label) + "</button></div>" + desc + "</div>";
  }
  return "";
}
function mxTestRenderPanel() {
  var panel = document.getElementById("mxTestPanel");
  if (!panel) return;
  var cats = mxTestCategories();
  if (!cats.some(function (c) { return c.cat === mxTest.tab; })) {
    mxTest.tab = cats.length ? cats[0].cat : "fx";
  }
  var tabs = cats.map(function (c) {
    return '<button type="button" class="mxTestChip mxTestTab' +
      (mxTest.tab === c.cat ? " on" : "") + '" data-mxtesttab="' +
      c.cat + '" aria-pressed="' + String(mxTest.tab === c.cat) +
      '">' + escapeHtml(c.label) + "</button>";
  }).join("");
  var items = MXTEST_REGISTRY.filter(function (item) {
    return item.cat === mxTest.tab;
  }).map(function (item) {
    var status = "";
    if (item.id === "fx") {
      var fxIds = Object.keys(MXTEST_FX);
      var fxLoaded = fxIds.filter(function (sid) {
        return mxTest.fxImgState[sid] === "loaded";
      }).length;
      var fxErr = fxIds.filter(function (sid) {
        return mxTest.fxImgState[sid] === "error";
      });
      status = '<div class="mxTestCtlDesc">素材狀態：' + fxLoaded +
        "／" + fxIds.length + " 已載入" +
        (fxErr.length ? "；載入失敗（程式後備）：" + fxErr.map(
          function (sid) {
            var d0 = skillDef(sid);
            return d0 ? d0.name : sid;
          }).join("、") : "") + "</div>";
    }
    if (item.id === "formation") {
      var formLoaded = MXTEST_FORM_FX.filter(function (f) {
        return mxTest.formFxImgState[f.fid] === "loaded";
      }).length;
      var formErr = MXTEST_FORM_FX.filter(function (f) {
        return mxTest.formFxImgState[f.fid] === "error";
      });
      status = '<div class="mxTestCtlDesc">陣圖素材狀態：' + formLoaded +
        "／" + MXTEST_FORM_FX.length + " 已載入" +
        (formErr.length ? "；載入失敗（程式後備）：" + formErr.map(
          function (f) { return f.name; }).join("、") : "") + "</div>";
    }
    if (item.id === "paperdoll") {
      var pdLoaded = mxTestPdAtlasFiles().filter(function (f, i) {
        return mxTest.pdImgState[String(i)] === "loaded";
      }).length;
      status = '<div class="mxTestCtlDesc">當前：' +
        escapeHtml(mxTestPdStatusText()) + "；圖集 " + pdLoaded +
        "／" + mxTestPdAtlasFiles().length + " 已載入；合成 cache " +
        mxTest.pdCacheOrder.length + " 格。</div>";
    }
    return '<div class="mxTestItem">' +
      '<div class="mxTestItemTitle">' + escapeHtml(item.title) + "</div>" +
      (item.desc
        ? '<div class="mxTestCtlDesc">' + escapeHtml(item.desc) + "</div>"
        : "") + status +
      (item.controls || []).map(function (c) {
        return mxTestControlHtml(item, c);
      }).join("") + "</div>";
  }).join("");
  // fx3-158：標題＋分頁列固定，內容入 .mxTestPanelBody 獨立捲；
  // 同一分頁撳開關／選項重繪保留捲動位置（唔跳返頂），換分頁先歸零
  var prevBody = panel.querySelector(".mxTestPanelBody");
  var keepScroll = (prevBody &&
    panel.getAttribute("data-mxtestrendertab") === mxTest.tab)
    ? prevBody.scrollTop : 0;
  panel.innerHTML =
    '<div class="mxPopHead"><span class="mxPopTitle">測試控制</span>' +
    '<button type="button" class="mxPopClose" id="mxTestPanelClose"' +
    ' aria-label="收起控制面板">×</button></div>' +
    '<div class="mxTestChipRow mxTestTabs">' + tabs + "</div>" +
    '<div class="mxTestPanelBody" id="mxTestPanelBody">' + items +
    '<div class="mxPopBtnRow"><button type="button" class="mxPopBtn"' +
    ' id="mxTestResetBtn">一鍵重置參數</button></div>' +
    '<div class="mxTestCtlDesc">參數即時生效，只喺測試空間入面用，' +
    "唔入存檔。面板收起唔遮戰鬥，離開掣常駐畫面頂。</div></div>";
  panel.setAttribute("data-mxtestrendertab", mxTest.tab);
  if (keepScroll > 0) {
    var body = panel.querySelector(".mxTestPanelBody");
    if (body) body.scrollTop = keepScroll;
  }
}
function mxTestShowChrome(show) {
  // fx3-141：body class 俾 CSS 收起主線任務條、連擊膠囊移位避血條
  if (document.body) {
    document.body.classList.toggle("mxTestActive", !!show);
  }
  // fx3-147：離場嗰刻 mxTest.active 未清，唔好靠 sync，直接還原
  if (!show && document.body) {
    document.body.classList.remove("mxTestBuffDisplay");
    MXTEST_FORM_FX.forEach(function (f) {
      document.body.classList.remove("mxTestFormBuff-" + f.fid);
    });
  } else {
    mxTestSyncBuffDisplayClass();
  }
  var bar = document.getElementById("mxTestBar");
  var panel = document.getElementById("mxTestPanel");
  if (bar) bar.classList.toggle("hidden", !show);
  if (panel) {
    panel.classList.toggle("hidden", !(show && mxTest.panelOpen));
    if (show && mxTest.panelOpen) mxTestRenderPanel();
  }
  var btn = document.getElementById("mxTestPanelBtn");
  if (btn) btn.setAttribute("aria-pressed", String(!!mxTest.panelOpen));
  var dock = document.getElementById("mxTestDock");
  if (dock) {
    dock.classList.toggle("hidden", !show);
    if (show) mxTestRenderDock();
  }
  if (!show) {
    mxTest.dockCat = null;
    mxTest.fps = 0; mxTest.fpsFrames = 0; mxTest.fpsAt = 0;
    var bh = document.getElementById("mxTestBuffHud");
    if (bh) bh.classList.add("hidden");
  }
  if (show) mxTestFpsLoop();
}
function mxTestFpsLoop() {
  // fx3-164：只准一條 loop。舊版每次 mxTestShowChrome(true)
  //（開關面板/試放收面板）都開多一條，fpsFrames 俾多條 loop
  // 一齊加，開關幾次就顯示過千 FPS。
  if (!mxTest.active || mxTest.fpsLoopOn) return;
  mxTest.fpsLoopOn = true;
  mxTest.fpsFrames = 0;
  mxTest.fpsAt = 0;
  requestAnimationFrame(function tick(now) {
    if (!mxTest.active) { mxTest.fpsLoopOn = false; return; }
    mxTest.fpsFrames++;
    if (!mxTest.fpsAt) mxTest.fpsAt = now;
    if (now - mxTest.fpsAt >= 500) {
      mxTest.fps = Math.round(
        mxTest.fpsFrames * 1000 / (now - mxTest.fpsAt));
      mxTest.fpsFrames = 0;
      mxTest.fpsAt = now;
      var el = document.getElementById("mxTestFps");
      if (el) el.textContent = "FPS " + mxTest.fps;
      mxTestRenderBuffHud(); // fx3-146 倒數圈跟 FPS 節奏更新
    }
    requestAnimationFrame(tick);
  });
}

// ---- fx3-173 主畫面直接入口＋設定頁舊入口＋存檔守衛 ----
// 主畫面右上小地圖下方細掣撳即行預載入場（唔經設定頁、唔彈
// 確認對話）；狀態唔啱出提示講明。設定頁舊入口保留照舊確認。
function mxTestHudEnter() {
  if (mxTest.active) {
    showToast("已經喺測試空間入面。", 2000); return;
  }
  if (!char || screen !== "game") {
    showToast("入到遊戲先入得測試空間。", 2400); return;
  }
  if (dead) {
    showToast("倒下咗，復活先入測試空間。", 2400); return;
  }
  if (examState || duelState || towerState) {
    showToast("考試／比武／試煉塔期間唔入得測試空間。", 3000);
    return;
  }
  if (typeof MX_ONLINE_ROOM_STARTED !== "undefined" &&
      MX_ONLINE_ROOM_STARTED) {
    showToast("組隊期間唔入得測試空間，離隊先。", 3000);
    return;
  }
  mxTestPreloadEnter();
}
document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "testSpaceBtn") {
    mxTestConfirmEnter();
  }
  if (e.target && e.target.id === "mxTestHudBtn") {
    mxTestHudEnter();
  }
});
document.addEventListener("click", function (e) {
  if (!mxTest.active || !e.target || !e.target.id) return;
  var blocked = {
    exportSaveBtn: "匯出存檔碼",
    importSaveBtn: "匯入存檔碼",
    saveNowBtn: "立即存檔",
    deleteConfirm: "刪除角色",
    importConfirm: "匯入存檔碼"
  };
  if (blocked[e.target.id]) {
    e.preventDefault();
    e.stopPropagation();
    showToast("測試空間入面唔" + blocked[e.target.id] +
      "，離開測試空間先。存檔冇郁過。", 3000);
  }
}, true);


// ---- fx3-150 正式玩法：陣法真發動陣圖 ----
// 真聚氣同步發動（mxFormFire／客人 mxFormNetFire 都經呢度）：
// fx3-151 用戶定案陣技效果即時套用，唔理素材／程式／載入狀態，
// 陣圖純視覺地面展開（最盛格只鎖定視覺中心），房主客人判定時刻
// 一致；程式發動爆發抑制，未載入完／超上限／程式模式行程式版。
// 聚氣圈照舊程式畫（mxFormBtn／聚氣繪製唔郁），判定數值唔郁。
var _mxOrigFormApplySkill = mxFormApplySkill;
mxFormApplySkill = function (fid, angle, remote, fireMsg) {
  if (mxTest.active || mxTest.suppressFormFx || !mxMatEnabled() ||
      !mxTestFormFxDef(fid)) {
    return _mxOrigFormApplySkill(fid, angle, remote, fireMsg);
  }
  if (mxTest.formFxImgState[fid] !== "loaded") {
    mxLoadFormFxImage(fid);
    return _mxOrigFormApplySkill(fid, angle, remote, fireMsg);
  }
  if (mxMatCapFull()) {
    return _mxOrigFormApplySkill(fid, angle, remote, fireMsg);
  }
  var burst = {
    fid: fid, start: performance.now(), duration: 0.95,
    size: 1, squash: 0.78, bright: 1,
    x: remote && fireMsg ? fireMsg.x : player.x,
    y: remote && fireMsg ? fireMsg.y : player.y,
    applied: false, follow: !remote, chargeRing: false
  };
  mxTest.formFxBursts.push(burst);
  // 效果即時套用（抑制程式爆發，陣圖代替）；timeout 純視覺鎖中心，
  // 窗口內死亡／切區／斷線都唔影響判定，唔使狀態守衛。
  mxTest.suppressFormFx = true;
  try {
    _mxOrigFormApplySkill(fid, angle, remote, fireMsg);
  } finally {
    mxTest.suppressFormFx = false;
  }
  mxTestRenderBuffHud();
  setTimeout(function () {
    if (burst.applied) return;
    burst.applied = true;
    if (!remote) { burst.x = player.x; burst.y = player.y; }
  }, Math.max(0, mxTestFrameStart(6, 0.95) * 1000));
};
// 聚氣期間預載已選陣圖，發動嗰刻唔使等下載（按需一張）
var _mxOrigFormBtn = mxFormBtn;
mxFormBtn = function () {
  var out = _mxOrigFormBtn();
  if (!mxTest.active && mxMatEnabled() &&
      typeof mxForm !== "undefined" && mxForm &&
      (mxForm.phase === "charging" || mxForm.phase === "ready" ||
       mxForm.phase === "window")) {
    mxLoadFormFxImage(mxForm.fid);
    mxLoadFormSustainImage(mxForm.fid, "sustain");
    mxLoadFormSustainImage(mxForm.fid, "border");
  }
  return out;
};

// ---- fx3-150 NPC 隊友／聯機隊友素材 ----
// NPC 隊友每四下招式按武器代表招出素材（醫者治療用回春訣），
// 判定／傷害照舊 companionTick，呢度只換畫面；未載入／超上限
// 返 false，呼叫方照舊出程式形。
var MX_MATE_FX = { blade: "fury", sword: "cangsong", spear: "hengsao",
  fist: "yeqiu", bow: "lianzhu", dart: "qiyue" };
function mxMatPushSheet(sid, x, y, angle, actor, scale) {
  var def = skillDef(sid), fxDef = MXTEST_FX[sid];
  if (!def || !fxDef) return false;
  effects.push({
    kind: "v2", form: "mxtestfx", sid: sid, x: x, y: y, angle: angle,
    range: fxDef.diameter(def) * (fxDef.sizeMul || 1) * (scale || 1),
    bright: fxDef.brightMul || 1, actor: actor || null,
    life: 0, max: fxDef.duration ||
      ((def.tier >= 5 || sid === "wuhe") ? 0.9 : 0.68)
  });
  return true;
}
function mxMatCompanionFx(def, rt, foe, angle, isHeal) {
  if (mxTest.active || !mxMatEnabled() || !def || !rt) return false;
  var sid = isHeal ? "huichun" : MX_MATE_FX[def.weapon];
  if (!sid || !MXTEST_FX[sid]) return false;
  if (mxTest.fxImgState[sid] !== "loaded") { mxLoadFxImage(sid); return false; }
  if (mxMatCapFull()) return false;
  var fxDef = MXTEST_FX[sid];
  var x = rt.x, y = rt.y - 34;
  if ((isHeal || fxDef.anchorTarget) && foe) { x = foe.x; y = foe.y - 34; }
  if (!mxMatPushSheet(sid, x, y, angle || 0, rt, 0.8)) return false;
  if (!isHeal && (def.weapon === "bow" || def.weapon === "dart")) {
    mxTest.suppressProjLeft = 1;
    mxTest.suppressProjUntil = Date.now() + 1500;
    mxTest.suppressProjOwner = rt;
  }
  return true;
}
// 聯機隊友：fx 訊息帶技能 id（07-online／後端白名單），客方出
// 素材版；冇 id（舊版）／未載入／超上限返 false 行程式形。
// fx3-151 前搖對齊：廣播喺施放者撳掣嗰刻發出，本地素材要等前搖
// 先起播、最盛格對準命中；客方照同一公式延遲起播，箭雨等圖嘅
// 最盛格先同房主判定傷害數字對齊，唔再早成個前搖爆完。
function mxMatPeerFx(sid, peer, angle, tx, ty) {
  if (mxTest.active || !mxMatEnabled() || !sid || !MXTEST_FX[sid] ||
      !peer) return false;
  if (mxTest.fxImgState[sid] !== "loaded") { mxLoadFxImage(sid); return false; }
  if (mxMatCapFull()) return false;
  var fxDef = MXTEST_FX[sid];
  var def = skillDef(sid);
  var total = fxDef.duration ||
    ((def && def.tier >= 5) || sid === "wuhe" ? 0.9 : 0.68);
  var wind = def ? mxFxWindupTime(def) : 0;
  var startIn = Math.max(0, wind + (fxDef.hitDelay || 0.09) -
    mxTestFrameStart(6, total) - (fxDef.startLead || 0));
  var castZone = zone;
  mxFxDelay(startIn, function () {
    if (zone !== castZone || peer.zone !== zone || mxMatCapFull()) return;
    var x = peer.x, y = peer.y - 34;
    if (fxDef.anchorTarget && tx != null && ty != null) {
      x = tx; y = ty - 34 + (fxDef.anchorYOffset || 0);
    } else if (fxDef.anchorOffset) {
      x += Math.cos(angle || 0) * fxDef.anchorOffset;
      y += Math.sin(angle || 0) * fxDef.anchorOffset;
    } else if (fxDef.anchorShift && tx != null && ty != null) {
      var d = Math.hypot(tx - peer.x, ty - peer.y);
      var shift = Math.max(40, Math.min(95, d * 0.5));
      x += Math.cos(angle || 0) * shift;
      y += Math.sin(angle || 0) * shift;
    }
    mxMatPushSheet(sid, x, y, angle || 0, peer, 1);
  });
  return true;
}
window.mxMatCompanionFx = mxMatCompanionFx;
window.mxMatPeerFx = mxMatPeerFx;

// ---- fx3-150 設定開關＋按需預載＋持續 HUD 更新 ----
function mxMatSyncSettingsRow() {
  var sw = document.getElementById("swSkillFxMaterial");
  if (sw) sw.setAttribute("aria-checked",
    mxMatEnabled() ? "true" : "false");
  var st = document.getElementById("skillFxMaterialState");
  if (st) st.textContent = mxMatEnabled() ? "素材" : "程式";
}
function mxMatEnsureSettingsRow() {
  if (document.getElementById("swSkillFxMaterial")) {
    mxMatSyncSettingsRow();
    return;
  }
  var pane = document.querySelector('[data-mx27setpane="display"]') ||
    document.querySelector("#settingsSection .mxScroll");
  if (!pane) return;
  var row = document.createElement("div");
  row.className = "row";
  row.innerHTML =
    '<div><div class="lab">技能特效</div>' +
    '<div class="desc">素材版新特效／程式版舊特效，陣圖同持續效果' +
    '顯示跟住切換；低階機覺得窒可以切程式版。而家：' +
    '<b id="skillFxMaterialState">素材</b></div></div>' +
    '<button id="swSkillFxMaterial" class="switch" type="button" ' +
    'role="switch" aria-checked="true" aria-label="技能特效素材版">' +
    "<i></i></button>";
  pane.appendChild(row);
  row.querySelector("#swSkillFxMaterial")
    .addEventListener("click", function () {
      updateSettings({ skillFxMaterial: !mxMatEnabled() });
      mxMatSyncSettingsRow();
      mxTestRenderBuffHud();
      if (mxMatEnabled()) mxMatPreloadEquipped();
      showToast(mxMatEnabled()
        ? "技能特效：素材版" : "技能特效：程式版", 2200);
    });
  mxMatSyncSettingsRow();
}
var mxMatPreloadKey = "";
function mxMatPreloadEquipped() {
  if (mxTest.active || !mxMatEnabled() || !char) return;
  try {
    skillSlotsForPage(skillPage).forEach(function (item) {
      if (item && item.id && MXTEST_FX[item.id]) mxLoadFxImage(item.id);
    });
  } catch (e) {}
  if (char.m6 && char.m6.formation) {
    mxLoadFormFxImage(char.m6.formation);
    mxLoadFormSustainImage(char.m6.formation, "sustain");
    mxLoadFormSustainImage(char.m6.formation, "border");
  }
  // 持續效果進行中就預載金鐘分層圖
  if (typeof buffs !== "undefined" && buffs && buffs.jinzhong > 0)
    mxLoadFxImage("jinzhong");
  // fx3-175 背景預載常用新套用項：延遲 1.2 秒唔拖慢開局，
  // 同武器/袍色/境界/陣法/天氣段只排一次；其餘首次用懶載入
  // +程式後備。約：普攻3+抬手12+盤腿4+倒下復活8(Phase B用)
  // 人物圖約1.1MB，sheet 約25張每張15-70KB 約0.9MB。
  var wt = currentWeaponType(char);
  var key = [wt, char.robe, char.hair,
    char.m7 && char.m7.faction,
    char.m6 && char.m6.formation,
    mxTestWeatherKind()].join("|");
  if (key === mxMatPreloadKey) return;
  mxMatPreloadKey = key;
  setTimeout(function () {
    if (mxTest.active || !mxMatEnabled() || !char) return;
    if (currentWeaponType(char) !== wt) return;
    mxTestLoadAtkFxStages(wt);
    mxTestLoadRaiseImages(wt);
    mxTestLoadMeditatePoseImages(wt);
    mxTestLoadDownPoseImages(wt);
    if (mxTestAuraKind()) mxLoadAuraImage();
    ["orbit", "buffRing", "buffRise"].forEach(function (id) {
      mxLoadOrbitFxImage(id);
    });
    var wk = mxTestWeatherKind();
    if (wk !== "off") mxLoadOrbitFxImage(wk);
    ["shield", "atkup", "defup", "heal", "speed",
     "burn", "poison", "freeze"]
      .forEach(function (id) { mxLoadBodyFxImage(id); });
    ["hit-flash", "crit-burst", "charge-full", "levelup",
     "death", "revive", "teleport-out", "teleport-in"]
      .forEach(function (id) { mxLoadOnceFxImage(id); });
    ["spark", "crit", "block"].forEach(function (id) {
      mxLoadHitImage(id);
    });
    ["arrow", "bolt"].forEach(function (id) { mxLoadProjImage(id); });
    mxTestLoadWarnImages();
    mxTestLoadTrueImages();
    ["meditate", "locked", "quest"].forEach(function (id) {
      mxLoadInteractFxImage(id);
    });
    ["mob-claw", "mob-bite", "mob-spit", "mob-slam"]
      .forEach(function (id) { mxLoadMobFxImage(id); });
  }, 1200);
}
var _mxOrigApplySettings = applySettings;
applySettings = function () {
  var out = _mxOrigApplySettings();
  mxMatEnsureSettingsRow();
  mxMatSyncSettingsRow();
  return out;
};
// fx3-151：開機嗰次 applySettings 喺本檔載入前已行完，唔即刻建行
// 嘅話入 game 直接開設定→顯示會冇「技能特效」行，要撳其他開關先
// 出現。設定 DOM 係 index 靜態＋06 已建分類，呢度直接建。
mxMatEnsureSettingsRow();
var _mxOrigRenderSkills = renderSkills;
renderSkills = function () {
  var out = _mxOrigRenderSkills();
  mxMatPreloadEquipped();
  return out;
};
// 正式持續 HUD 倒數更新（測試空間照舊跟 FPS loop，呢度補正式）
setInterval(function () {
  if (mxTest.active || typeof document === "undefined" ||
      document.hidden) return;
  var any = false;
  if ((typeof mx17Dots !== "undefined" && mx17Dots &&
       (mx17Dots.poison || mx17Dots.burn)) ||
      (typeof partyRuntime !== "undefined" && partyRuntime &&
       partyRuntime.slowIceT > 0)) any = true;
  if (typeof buffs !== "undefined" && buffs) {
    MXTEST_BUFFS.forEach(function (b) { if (buffs[b.sid] > 0) any = true; });
    MXTEST_FORM_FX.forEach(function (f) {
      if (f.buffKey && buffs[f.buffKey] > 0) any = true;
    });
  }
  var el = document.getElementById("mxTestBuffHud");
  if (any || (el && !el.classList.contains("hidden")))
    mxTestRenderBuffHud();
}, 400);

// 驗證／之後新項目登記用
window.__mxTest = {
  active: function () { return mxTest.active; },
  enter: mxTestEnter,
  preloadEnter: mxTestPreloadEnter,
  preloadCancel: mxTestPreloadCancel,
  preloadRetry: mxTestPreloadRetry,
  preloadList: mxTestPreloadList,
  preloadState: function () {
    return { state: mxTestPre.state, total: mxTestPre.total,
      done: mxTestPre.done,
      failed: mxTestPre.failed.map(function (it) { return it.name; }),
      currentCat: mxTestPre.currentCat };
  },
  alphaCanvasCount: function () { return mxTestAlphaOrder.length; },
  alphaCanvasFor: mxTestAlphaCanvasFor,
  exit: mxTestExit,
  confirmEnter: mxTestConfirmEnter,
  hudEnter: mxTestHudEnter,
  register: mxTestRegister,
  param: mxTestParam,
  setParam: mxTestSetParam,
  resetParams: mxTestResetParams,
  frameAt: mxTestFrameAt,
  frameStart: mxTestFrameStart,
  fxEnabled: mxTestFxEnabled,
  atkFxEnabled: mxTestAtkFxEnabled,
  atkFxState: function () { return mxTest.atkFxImgState; },
  atkFxIds: function () { return Object.keys(MXTEST_ATK_FX); },
  atkFrameAt: mxTestAtkFrameAt,
  loadAtkFxImage: mxLoadAtkFxImage,
  mobFxEnabled: mxTestMobFxEnabled,
  mobFxState: function () { return mxTest.mobFxImgState; },
  mobFxIds: function () {
    return MXTEST_MOB_FX.map(function (f) { return f.id; });
  },
  mobFxKindFor: mxTestMobFxKindFor,
  tryMobFx: mxTestTryMobFx,
  spawnMobFx: mxTestSpawnMobFx,
  loadMobFxImage: mxLoadMobFxImage,
  raiseEnabled: mxTestRaiseEnabled,
  raiseCurrent: mxTestRaiseCurrent,
  raiseFrameAt: mxTestRaiseFrameAt,
  raiseDirFromAngle: mxTestRaiseDirFromAngle,
  startRaise: mxTestStartRaise,
  loadRaiseImages: mxTestLoadRaiseImages,
  raiseAnim: function () { return mxTest.raiseAnim; },
  auraKind: mxTestAuraKind,
  auraOn: mxTestAuraOn,
  auraReady: mxTestAuraReady,
  auraState: function () { return mxTest.auraImgState; },
  auraFrameAt: mxTestAuraFrameAt,
  loadAuraImage: mxLoadAuraImage,
  formFxEnabled: mxTestFormFxEnabled,
  formFxState: function () { return mxTest.formFxImgState; },
  formFxIds: function () {
    return MXTEST_FORM_FX.map(function (f) { return f.fid; });
  },
  tryFormation: mxTestTryFormation,
  tryBorderPreview: mxTestTryBorderPreview,
  formSustainOn: mxTestFormSustainOn,
  formSustainState: function () { return mxTest.sustainFxImgState; },
  sustainPreviewState: function () {
    return { border: mxTest.borderPreview
        ? mxTest.borderPreview.fid : null,
      sustain: mxTest.sustainPreview
        ? mxTest.sustainPreview.fid : null };
  },
  warnState: function () { return mxTest.warnImgState; },
  projState: function () { return mxTest.projImgState; },
  hitState: function () { return mxTest.hitImgState; },
  projKindFor: mxTestProjKindFor,
  projAngle: mxTestProjAngle,
  drawProjectileMat: mxTestDrawProjectileMat,
  spawnHitFx: mxTestSpawnHitFx,
  hitFrameAt: mxTestHitFrameAt,
  tryHitFx: mxTestTryHitFx,
  tryProj: mxTestTryProj,
  warnFrame: mxTestWarnFrame,
  tryWarn: mxTestTryWarn,
  drawTeleMat: mxTestDrawTeleMat,
  progFxOn: mxTestProgFxOn,
  tryWater: mxTestTryWater,
  drawWaterPreview: mxTestDrawWaterPreview,
  orbitFxState: function () { return mxTest.orbitFxImgState; },
  bodyFxState: function () { return mxTest.bodyImgState; },
  bodyResolve: mxTestBodyResolve,
  bodyPreset: mxTestBodyPreset,
  bodyAuraAlphaMul: mxTestBodyAuraAlphaMul,
  drawBodyLayer: mxTestDrawBodyLayer,
  onceFxState: function () { return mxTest.onceImgState; },
  auditOn: mxTestAuditOn,
  auditSeqState: mxTestAuditSeqState,
  auditPlayerVis: mxTestAuditPlayerVis,
  auditTryTeleport: mxTestAuditTryTeleport,
  auditTryWalkBoundary: mxTestAuditTryWalkBoundary,
  auditTryDeath: mxTestAuditTryDeath,
  auditTryRevive: mxTestAuditTryRevive,
  auditTryLevelup: mxTestAuditTryLevelup,
  auditReviveChoice: mxTestAuditReviveChoice,
  auditOpLocked: mxTestAuditOpLocked,
  downUiPlace: mxTestDownUiPlace,
  auditTryCharge: mxTestAuditTryCharge,
  auditTryCritHit: mxTestAuditTryCritHit,
  auditTrySustainAnchor: mxTestAuditTrySustainAnchor,
  auditTryIndoorWeather: mxTestAuditTryIndoorWeather,
  auditRingRadii: mxTestAuditRingRadii,
  auditTryRings: mxTestAuditTryRings,
  layerAlphaAt: mxTestLayerAlphaAt,
  auditTryLayer: mxTestAuditTryLayer,
  auditTryRaise: mxTestAuditTryRaise,
  auditArrowMat: mxTestAuditArrowMat,
  auditTryArrowRain: mxTestAuditTryArrowRain,
  auditMobFxGate: mxTestAuditMobFxGate,
  auditTryMobSwarm: mxTestAuditTryMobSwarm,
  auraFrameTime: mxTestAuraFrameTime,
  auditTryPanelAura: mxTestAuditTryPanelAura,
  spawnOnceFx: mxTestSpawnOnceFx,
  onceFxList: function () { return mxTest.onceFx; },
  interactFxState: function () { return mxTest.interactImgState; },
  interactOn: mxTestInteractOn,
  interactSitMatOn: mxTestInteractSitMatOn,
  meditatePoseOn: mxTestMeditatePoseOn,
  meditatePoseReady: mxTestMeditatePoseReady,
  meditateSprite: mxTestMeditateSprite,
  meditateKey: mxTestMeditateKey,
  drawMeditatePose: mxTestDrawMeditatePose,
  meditatePoseLast: function () { return mxTest.meditatePoseLast; },
  downPoseOn: mxTestDownPoseOn,
  downPoseKind: mxTestDownPoseKind,
  downPoseReady: mxTestDownPoseReady,
  downPoseSprite: mxTestDownPoseSprite,
  downPoseKey: mxTestDownPoseKey,
  drawDownPose: mxTestDrawDownPose,
  downPoseLast: function () { return mxTest.downPoseLast; },
  pdState: function () {
    return { outfit: mxTestPdParam("outfit"),
      weapon: mxTestPdParam("weapon"), dye: mxTestPdParam("dye"),
      inspect: !!mxTestPdParam("inspect"),
      auto: !!mxTest.pdAutoTimer,
      atlasReady: mxTestPdAtlasReady(),
      atlasState: mxTest.pdImgState,
      cacheSize: mxTest.pdCacheOrder.length,
      last: mxTest.pdLast, status: mxTestPdStatusText() };
  },
  pdFrameSpec: mxTestPdFrameSpec,
  pdCompose: mxTestPdCompose,
  pdPrewarm: mxTestPdPrewarm,
  pdDraw: mxTestPdDraw,
  pdManifest: function () { return MXTEST_PD_MANIFEST; },
  pdArmor: function () { return MXTEST_PD_ARMOR; },
  pdOutfit: mxTestPdOutfit,
  drawInteractLayer: mxTestDrawInteractLayer,
  drawQuestMark: mxTestDrawQuestMark,
  interactAggroTick: mxTestInteractAggroTick,
  tryMeditate: mxTestTryMeditate,
  tryLocked: mxTestTryLocked,
  tryQuestNpc: mxTestTryQuestNpc,
  interactState: function () {
    return { lockStart: mxTest.interactLockStart,
      lockHeld: mxTest.interactLockHeld,
      aggro: mxTest.interactAggro.length,
      questNpc: !!mxTest.interactQuestNpc };
  },
  auditState: function () {
    return { seq: mxTest.auditSeq ? mxTest.auditSeq.kind : null,
      ink: !!mxTest.auditInk, indoor: mxTest.auditIndoor,
      lockUntil: mxTest.auditLockUntil,
      down: mxTest.auditDown,
      downUi: !!document.getElementById("mxTestDownUi"),
      deathWin: !!document.getElementById("mxTestAuditDeathWin"),
      levelLast: mxTest.auditLevelLast,
      formPulseUntil: mxTest.auditFormPulseUntil };
  },
  bodyDefs: function () {
    return MXTEST_BODY_FX.map(function (f) {
      return { id: f.id, kind: f.kind, pri: f.pri, size: f.size };
    });
  },
  layerMatReady: mxTestLayerMatReady,
  buffMatReady: mxTestBuffMatReady,
  weatherKind: mxTestWeatherKind,
  drawWeather: mxTestDrawWeather,
  drawLayerOrbit: mxTestDrawLayerOrbit,
  tryLayerOrbit: mxTestTryLayerOrbit,
  layerCast: mxTestLayerCast,
  layerCastState: function () { return mxTest.layerCast; },
  drawBuffGroundMat: mxTestDrawBuffGroundMat,
  dockCats: mxTestDockCats,
  dockToggleCat: mxTestDockToggleCat,
  dockPick: mxTestDockPick,
  dockCastSkill: mxTestDockCastSkill,
  dockBasic: mxTestDockBasic,
  dockState: function () { return mxTest.dockCat; },
  fpsState: function () {
    return { fps: mxTest.fps, loopOn: mxTest.fpsLoopOn };
  },
  summon: mxTestSummon,
  clearSummons: mxTestClearSummons,
  respawnSummons: mxTestRespawnSummons,
  summonList: mxTestSummonList,
  drawFormationGround: mxTestDrawFormationGround,
  formationBursts: function () { return mxTest.formFxBursts; },
  fxState: function () { return mxTest.fxImgState; },
  fxIds: function () { return Object.keys(MXTEST_FX); },
  activeBuffs: mxTestActiveBuffs,
  buffDisplayOn: mxTestBuffDisplayOn,
  renderBuffHud: mxTestRenderBuffHud,
  matEnabled: mxMatEnabled,
  matParam: mxMatParam,
  matToggle: mxMatToggle,
  weatherKindAt: mxMatWeatherKindAt,
  bodyActive: mxTestBodyActive,
  bodyRealIds: mxTestBodyRealIds,
  spawnLevelupFx: mxMatSpawnLevelupFx,
  matLevelup: mxMatLevelup,
  matReviveChoice: mxMatReviveChoice,
  matOnDeath: mxMatOnDeath,
  matFlowState: function () {
    return { seq: mxMatFlow.seq ? mxMatFlow.seq.kind : null,
      seqState: mxMatFlow.seq ? mxMatSeqState() : null,
      down: mxMatFlow.down, ink: !!mxMatFlow.ink,
      invuln: Date.now() < mxMatFlow.invulnUntil,
      lastKind: mxMatFlow.lastKind,
      downUi: !!document.getElementById("mxTestDownUi") };
  },
  drawLevelupTall: mxTestDrawLevelupTall,
  preloadEquipped: mxMatPreloadEquipped,
  warnOn: mxTestWarnOn,
  projOn: mxTestProjOn,
  hitOn: mxTestHitOn,
  trueOn: mxTestTrueOn,
  layerMatOn: mxTestLayerMatOn,
  buffMatOn: mxTestBuffMatOn,
  auditFormAnchor: mxTestAuditFormAnchor,
  drawBuffGround: mxTestDrawBuffGround,
  drawOnceFxList: mxTestDrawOnceFxList,
  matSheetCount: mxMatSheetCount,
  matCap: mxMatCap,
  loadFxImage: mxLoadFxImage,
  loadFormFxImage: mxLoadFormFxImage,
  peerFx: mxMatPeerFx,
  companionFx: mxMatCompanionFx,
  placeBuffHud: mxTestPlaceBuffHud,
  registry: function () {
    return MXTEST_REGISTRY.map(function (item) {
      return { id: item.id, cat: item.cat, title: item.title,
        controls: (item.controls || []).map(function (c) {
          return c.key + ":" + c.type;
        }) };
    });
  }
};


// ---- fx3-180 音效第一批（只入測試空間，正式玩法照舊程式聲）----
var MX_SFX_FILES = ["swing-blade","swing-sword","swing-spear","swing-fist",
  "swing-bow","swing-dart","hit","hit-crit","hurt","block","die-monster",
  "die-player","levelup","quest-done","pickup","coin","click","panel-open",
  "panel-close","error","invite","chat-pop"];
var MX_SFX_LABELS = { "swing-blade":"揮擊·刀","swing-sword":"揮擊·劍",
  "swing-spear":"揮擊·槍","swing-fist":"揮擊·拳","swing-bow":"揮擊·弓",
  "swing-dart":"揮擊·暗器","hit":"命中","hit-crit":"會心命中","hurt":"受傷",
  "block":"格擋","die-monster":"怪物死亡","die-player":"玩家倒下",
  "levelup":"升級","quest-done":"任務完成","pickup":"拾取","coin":"銀兩",
  "click":"點擊","panel-open":"開面板","panel-close":"關面板","error":"錯誤",
  "invite":"組隊邀請","chat-pop":"聊天提示" };
var mxSfxState = {}; // file -> idle/loading/loaded/error
var mxSfxAudio = {};
function mxSfxSrc(f) {
  return "assets/sfx/sfx-" + f + ".ogg?v=" + (window.BUILD_VERSION || "");
}
function mxSfxLoad(f) {
  if (mxSfxState[f] === "loaded") return Promise.resolve("loaded");
  mxSfxState[f] = "loading";
  return new Promise(function (resolve) {
    var a = new Audio();
    a.preload = "auto";
    var done = false;
    function fin(ok) {
      if (done) return; done = true;
      mxSfxState[f] = ok ? "loaded" : "error";
      if (ok) mxSfxAudio[f] = a;
      resolve(ok ? "loaded" : "error");
    }
    a.addEventListener("canplaythrough", function () { fin(true); });
    a.addEventListener("error", function () { fin(false); });
    setTimeout(function () { fin(a.readyState >= 2); }, 8000);
    a.src = mxSfxSrc(f);
  });
}
function mxSfxPlay(f) {
  if (!settings.sound) return false;
  var base = mxSfxAudio[f];
  var a = base ? base.cloneNode() : new Audio(mxSfxSrc(f));
  a.volume = (typeof settings.sfxVolume === "number")
    ? Math.max(0, Math.min(1, settings.sfxVolume)) : 0.9;
  var pr = a.play();
  if (pr && pr.catch) pr.catch(function () {});
  return true;
}
function mxSfxWeaponFile() {
  var wt = "blade";
  try { wt = currentWeaponType(char) || wt; } catch (e) {}
  return "swing-" + wt;
}
// 程式聲名 -> 素材檔（測試空間開素材聲先用；冇對應照行程式聲）
function mxSfxFileFor(name) {
  if (name === "swing" || name === "skill") return mxSfxWeaponFile();
  var map = { hit:"hit", hurt:"hurt", coin:"coin", level:"levelup",
    quest:"quest-done", click:"click", die:"die-player" };
  return map[name] || "";
}
var mxProgSfx = sfx;
sfx = function (name) {
  if (typeof mxTest !== "undefined" && mxTest.active &&
      mxTestParam("sfx", "useMat")) {
    var f = mxSfxFileFor(name);
    if (f && mxSfxPlay(f)) return;
  }
  mxProgSfx(name);
};
mxTestPreloadSource(function () {
  return MX_SFX_FILES.map(function (f) {
    return {
      key: "sfx-" + f, cat: "音效", catOrder: 90,
      name: MX_SFX_LABELS[f] || f, seq: mxTestPreloadSeq++,
      isLoaded: function () { return mxSfxState[f] === "loaded"; },
      isLoading: function () { return mxSfxState[f] === "loading"; },
      load: function () { return mxSfxLoad(f); },
      abort: function () {}
    };
  });
});
mxTestRegister({
  id: "sfx", cat: "sfx", catLabel: "音效",
  title: "音效第一批（22 個）",
  desc: "逐個試聽；開「素材聲」後測試空間入面普攻揮擊、命中、受傷、出招等實際觸發都播素材聲，關就播返舊程式聲對照。音量跟設定音效開關。離開測試空間正式玩法照舊程式聲。",
  controls: [
    { key: "useMat", type: "toggle", label: "素材聲（關＝舊程式聲）", def: true,
      desc: "只影響測試空間入面嘅實際觸發；試聽掣永遠播素材聲。" }
  ].concat(MX_SFX_FILES.map(function (f) {
    return { key: "try_" + f, type: "action",
      label: "試聽 " + (MX_SFX_LABELS[f] || f),
      desc: "sfx-" + f + ".ogg",
      onChange: function () { mxSfxLoad(f).then(function () { mxSfxPlay(f); }); } };
  }))
});
