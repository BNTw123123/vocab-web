/* ===== wcp.js（12-22）：單字卡的「字根一排一排」「容易搞混」「近義・反義」 =====
   由 wcd.js 載入並擺放；這支只負責內容。資料全部手工整理，不再用中文意思自動配對。
   CONF 一行一組：u=用法有差／c=長得像，字:說明/字:說明
   SYN  一行一組：意思|字=差別;字|反義,反義
   ROOT 一行一個字根：寫法,寫法|意思|前綴[字根]後綴=前綴提示=中文;…
   規則：同一個字族只留一個字；查的字是 L3 以上時不列 L1–L2 的近義字；字根表裡已經有的不在別處重複。 */
(function(){
'use strict';
try{
var CONF=`u rise:不及物，自己上升 rise-rose-risen/raise:及物，把東西舉起、提高 raise-raised/arise:問題、機會出現 arise-arose-arisen/arouse:喚起興趣、懷疑（後面接受詞）
u lie:躺、位於 lie-lay-lain（不接受詞）/lay:放置、下蛋 lay-laid-laid（接受詞）
u damage:損壞「東西」/injure:意外中使「人」受傷/wound:刀槍造成的傷/harm:傷害，抽象的也可以/hurt:弄痛、傷感情
u rob:rob 人 of 物，搶「人或地方」/steal:steal 物 from 人，偷「東西」/deprive:deprive 人 of 權利、機會/burglar:闖空門的賊
u cure:治好疾病 cure 人 of 病/heal:傷口癒合/treat:治療過程，不一定會好/recover:病人自己康復 recover from/remedy:補救、療法
u hire:雇人；租車（英式）/rent:付錢租房、租車/lease:簽約長租/employ:正式雇用；運用/recruit:招募新成員
u salary:月薪、年薪/wage:時薪、日薪（勞力）/income:所有收入/bonus:額外獎金/allowance:津貼、零用錢/pension:退休金
u fare:車資/fee:學費、專業服務費/charge:索取的費用/toll:過路費；傷亡人數/fine:罰款/tuition:學費
u voyage:海上、太空長途/journey:長途旅程/trip:短程來回/tour:巡迴參觀/expedition:探險、考察/cruise:搭郵輪
u doubt:懷疑「不是真的」/suspect:懷疑「可能就是」suspect 人 of
u forbid:forbid 人 to V/prohibit:prohibit 人 from V-ing，法規/ban:官方明令禁止/inhibit:抑制、使不敢
u accuse:accuse 人 of 罪/charge:charge 人 with 罪/blame:blame 人 for 事/sue:提告 sue 人 for/convict:判有罪 convict 人 of
u provide:provide 人 with 物/supply:supply 人 with 物，持續供應/offer:offer 人 物，主動提供/afford:負擔得起 can afford to V
u consist:consist of，不用被動、不用進行/compose:be composed of 由…組成/comprise:直接接組成的部分/constitute:部分「構成」整體/contain:裡面裝有/include:包括其中一部分
u prevent:prevent 人 from V-ing/avoid:avoid V-ing/hinder:阻礙，讓進度變慢/discourage:勸阻 discourage 人 from V-ing/deter:嚇阻 deter 人 from
u persuade:說服去做 persuade 人 to V/convince:使相信 convince 人 of/dissuade:勸阻 dissuade 人 from V-ing
u refer:refer to 提到、參考/prefer:prefer A to B/infer:推論 infer from/confer:商談、授予/transfer:轉移、轉學/defer:延後
u attribute:attribute A to B，把 A 歸因於 B/contribute:contribute to 促成、捐獻/distribute:分發 distribute A to B/tribute:敬意 pay tribute to
u affect:動詞：影響/effect:名詞：have an effect on/impact:名詞：強烈衝擊 have an impact on/influence:潛移默化的影響/infect:感染
u substitute:substitute 新 for 舊/replace:replace 舊 with 新/exchange:exchange A for B 交換/swap:口語的交換/alternate:輪流、交替
u adapt:adapt to 適應；改編/adjust:adjust to 微調後適應/adopt:採用；收養
u borrow:向人借 borrow from/lend:借給人 lend to/loan:貸款/owe:欠 owe 人 錢
u job:一份工作/occupation:表格上填的職業/profession:需專業訓練的職業/career:一生的事業/vocation:天職、使命感
u habit:個人習慣/custom:社會風俗/tradition:世代流傳的傳統/convention:約定俗成的慣例/ritual:儀式
u hardly:幾乎不（否定）/hard:努力地、困難的/barely:勉強、差點不/scarcely:幾乎不，偏正式
u late:遲到、晚/lately:最近（配完成式）/latest:最新的/latter:兩者中的後者
u economic:經濟上的/economical:節省的、划算的/economy:名詞：經濟/economics:經濟學（單數）
u beside:在旁邊/besides:除此之外還有/except:除了…都/apart:apart from 除了
u wander:閒逛/wonder:想知道、驚奇/roam:漫遊
u custom:習俗/customs:海關（要加 s）/costume:戲服、傳統服裝/customer:顧客
u award:頒獎；獎項/reward:報答、酬勞/prize:比賽獎品/trophy:獎盃/medal:獎牌
u celebrity:名人/celebration:慶祝/celebrated:有名的
u compare:compare A with B 比較；A to B 比喻/contrast:強調「不同」 in contrast to/contract:合約；收縮/distinguish:分辨 A from B
u announce:正式宣布/declare:鄭重宣告；申報/proclaim:公開聲明/pronounce:發音；宣判
u permit:正式允許 permit 人 to V/allow:允許 allow 人 to V/enable:使能夠 enable 人 to V/admit:承認 admit V-ing；准入/submit:提交 submit to
u appreciate:感激；欣賞 appreciate V-ing/appropriate:適當的/approximate:大約的/approach:接近；方法
u respond:respond to 回應/reply:reply to 回覆/correspond:correspond to 相當於；with 通信/responsible:responsible for 負責
u suppose:be supposed to 應該/oppose:反對 be opposed to V-ing/propose:提議 propose V-ing/expose:expose A to B 使接觸/impose:impose A on B 強加/dispose:dispose of 處理掉
u commit:commit suicide、crime 犯下；commit to 投入/permit:允許/omit:遺漏/transmit:傳送、傳染/commission:佣金；委員會
u regard:regard A as B/consider:consider A (to be) B/view:view A as B/deem:認為，正式
u result:result in 導致；from 起因於/cause:直接造成/lead:lead to 導致/consequence:後果，多半不好/outcome:最後結果
u object:object to V-ing 反對/subject:be subject to 易受…影響/reject:拒絕/project:計畫；投射/inject:注射
u sensible:明智的/sensitive:敏感的 sensitive to/sensational:轟動的/sentimental:多愁善感的
u respectful:尊敬別人的/respectable:值得尊敬的/respective:各自的/respect:尊敬
u considerable:大量的/considerate:體貼的/considering:就…來說
u imaginary:虛構的/imaginative:有想像力的/imaginable:想得到的
u confident:有自信的/confidential:機密的/confidence:自信/confide:confide in 吐露心事
u memory:記憶力；回憶/memorial:紀念碑/memorize:背下來/memorable:難忘的
u industrial:工業的/industrious:勤勞的/diligent:勤勉的
u successful:成功的/successive:連續的/succession:一連串/successor:繼任者
u historic:歷史上重要的/historical:與歷史有關的
u principal:主要的；校長/principle:原則/primary:首要的；初等的/prime:最好的；全盛期
u complement:補足、相配/compliment:稱讚/supplement:補充、補給品/implement:實施/complaint:抱怨
u personal:個人的/personnel:全體員工/personality:個性
u stationary:靜止的/stationery:文具
u moral:道德的；寓意/morale:士氣/mortal:會死的/mural:壁畫
u loose:鬆的/lose:失去/loss:名詞：損失/loosen:鬆開
u quite:相當/quiet:安靜的/quit:戒掉 quit V-ing
u invent:發明新東西/discover:發現本來就有的/create:創造/innovate:創新
u hear:聽到/overhear:無意中聽到/eavesdrop:偷聽 eavesdrop on
u glance:瞄一眼 at/gaze:長時間凝視 at/stare:瞪著看 at/glimpse:瞥見 catch a glimpse of/peek:偷看/glare:怒視 at
u speech:演講/lecture:講課；訓話/presentation:簡報/address:致詞；處理問題
u crowd:擠在一起的人/crew:船員、機組員/staff:全體員工/audience:觀眾/spectator:看比賽的人/witness:目擊者
u climate:長期氣候/weather:當下天氣/temperature:溫度/atmosphere:大氣；氣氛
u shade:陰涼處/shadow:影子/shelter:遮蔽處、庇護
u scene:一幕、現場（可數）/scenery:整片風景（不可數）/landscape:地景/sight:看到的景象、名勝/view:從某處看出去的景色
u expense:花費/cost:成本、代價/price:標價/value:價值/worth:be worth V-ing 值得
u opportunity:好機會/chance:機會；可能性/possibility:可能性/occasion:場合、時機
u quarrel:口頭爭吵/argue:爭論、主張/debate:正式辯論/dispute:爭端/discuss:討論（不加 about）
u wear:穿著（狀態）/dress:幫人穿衣 be dressed in/clothe:提供衣物
u reason:reason for 理由/cause:cause of 起因/excuse:藉口/motive:動機
u goods:商品/merchandise:商品（不可數）/product:產品/commodity:大宗商品
u client:找專業服務的客戶/customer:店裡的顧客/consumer:消費者/patient:病人；有耐心的
u rescue:救出險境/save:救；節省/salvage:搶救財物/relieve:減輕痛苦
u accident:意外/incident:事件/event:重大活動/occurrence:發生的事/disaster:災難
u delay:耽擱/postpone:延期 postpone V-ing/suspend:中止/cancel:取消
u remind:remind 人 of 事／to V/recall:回想；召回/recollect:努力回想/remember:remember to V 記得要做；V-ing 記得做過
u regret:regret V-ing 後悔做過；to V 遺憾要說/repent:悔改/apologize:apologize to 人 for 事
u search:搜索「地方」search for/seek:尋求 seek to V/explore:探索/research:研究
u obvious:一看就知道/apparent:看起來似乎/evident:有證據、明顯/transparent:透明的
u adequate:足夠、合格/sufficient:足夠/abundant:充裕/excessive:過多
u common:常見；共有/ordinary:普通、不特別/usual:平常的/general:整體的/universal:普遍的、全世界的
u alone:獨自（沒有情緒）/lonely:寂寞的/solitary:獨處的/isolated:被隔絕的
u extinct:已滅絕的/endangered:瀕臨絕種的/distinct:明顯不同的/instinct:本能
u rare:稀有/scarce:短缺/unique:獨一無二
u famous:有名的/notorious:惡名昭彰的/prominent:傑出、顯眼的/renowned:享譽盛名的
u childish:幼稚（貶義）/childlike:天真（褒義）
u ashamed:感到慚愧 be ashamed of/shameful:可恥的（事）/embarrassed:尷尬的/shy:害羞的
u interfere:interfere with 干擾；in 干涉/interrupt:打斷/disturb:打擾/intervene:介入調停
u beat:打敗「對手」/win:贏得「比賽、獎」/defeat:擊敗/conquer:征服
u grow:種植；成長/plant:栽種/cultivate:耕種；培養/breed:繁殖、飼養/foster:培養；收養照顧
u ability:能力/capacity:容量；學習力/capability:潛在能力/talent:天賦/aptitude:性向
u source:來源/resource:資源/origin:起源/root:根源
u device:裝置/devise:想出、設計/machine:機器/appliance:家電/equipment:設備（不可數）/instrument:儀器、樂器
u crucial:關鍵的/critical:危急的；批評的/vital:攸關生死的/essential:必要的
u sympathy:同情/empathy:同理心/pity:可憐、可惜/mercy:寬恕
u revolution:革命；公轉/evolution:演化/rotation:自轉、輪流/resolution:決心；解析度
u immigrant:移入的移民/emigrant:移出的移民/migrant:移工、候鳥/refugee:難民
u inquire:詢問/acquire:獲得/require:需要/conquer:征服
u insist:insist on V-ing 堅持/persist:persist in V-ing 持續/resist:抵抗 resist V-ing/assist:協助/consist:consist of 組成
u deserve:應得 deserve to V/reserve:預訂；保留/preserve:保存/conserve:節約、保育/observe:觀察；遵守
u retire:退休/resign:辭職/dismiss:解雇；解散/quit:辭掉/fire:開除
u intention:意圖/attention:注意 pay attention to/tension:緊張
u translate:翻譯文字/interpret:口譯；詮釋
u electric:用電的/electronic:電子的/electrical:與電有關的
u classic:經典的/classical:古典的
u alive:活著的（不放名詞前）/live:現場的；活的/living:活的 living things/lively:活潑的
u asleep:睡著（不放名詞前）/sleepy:想睡的/sleeping:正在睡的
u high:高（位置）/highly:非常/height:高度
u near:靠近/nearly:幾乎/nearby:附近的
u close:親近；靠近/closely:仔細地、密切地/closet:衣櫥
u content:內容；滿足的/context:上下文/contest:比賽/contend:競爭、主張
u vary:變化/various:各式各樣的/variety:a variety of 多種/variation:變化差異
u site:地點/cite:引用/sight:視力；景象
u aware:be aware of 意識到/beware:beware of 當心/conscious:be conscious of 有意識的
u capable:be capable of V-ing/able:be able to V/competent:能勝任的
u likely:be likely to V/probable:可能的（不以人當主詞）/liable:易於…的（壞事）/prone:prone to 容易有
u dependent:dependent on 依賴/independent:independent of 獨立/reliable:可靠的/reliant:reliant on 依賴
u invaluable:非常珍貴/valuable:有價值的/priceless:無價的/worthless:沒價值的
c adapt:適應；改編（apt 適合）/adopt:採用、收養（opt 選）/adept:熟練的 adept at
c accept:接受（朝向自己拿）/except:除了（拿出去）/expect:期待（往外看）
c access:進入、使用權 access to/excess:過量/assess:評估
c advice:名詞：建議（不可數）/advise:動詞：建議 advise 人 to V
c elicit:引出（反應、回答）/illicit:非法的（il 不＋licit 合法）
c conscience:名詞：良心/conscious:有意識的/conscientious:認真盡責的
c credible:可信的/credulous:容易受騙的/gullible:好騙的（口語）
c prosecute:起訴（法律）/persecute:迫害（宗教、種族）
c statue:雕像/status:地位、狀態/statute:法規/stature:身高；聲望
c diverse:多元的/divert:轉移（注意、方向）/divorce:離婚
c explicit:明確說出來/implicit:含蓄、沒明說
c external:外部的/internal:內部的/eternal:永恆的
c species:物種（單複數同形）/special:特別的/specimen:標本/specify:明確指出
c inflammable:易燃的（in 不是否定）/flammable:易燃的/inflame:激怒；發炎
c ensure:確保事情發生/insure:投保/assure:向「人」保證 assure 人 that
c lead:帶領；鉛/led:lead 的過去式/lid:蓋子
c eminent:德高望重的/imminent:即將發生的（多半是壞事）/prominent:顯眼、傑出的
c precede:在…之前/proceed:繼續進行
c extinct:絕種的/distinct:明顯不同的/instinct:本能
c precise:精確的/concise:簡潔的
c ingenious:巧妙的/ingenuous:天真坦率的/genius:天才
c suspend:暫停、吊掛/suspect:懷疑/sustain:維持、支撐
c acquire:獲得/inquire:詢問/require:需要
c reflect:反射；反省/deflect:使偏斜/inflict:施加痛苦 inflict A on B
c invade:入侵/evade:逃避
c sanction:制裁；批准（兩個相反意思）/section:部分/suction:吸力
c phase:階段/phrase:片語/praise:稱讚
c expand:擴張/expend:花費/extend:延伸/extent:程度
c sew:縫/sow:播種/saw:鋸子
c hostage:人質/hostile:有敵意的/hostel:青年旅館
c flourish:興盛/nourish:滋養
c decline:衰退；婉拒/incline:傾向/recline:向後靠
c stimulate:刺激/simulate:模擬
c terrific:極好的（正面）/terrible:糟糕的/terrifying:可怕的
c literal:字面的/literary:文學的/literate:識字的
c intelligent:聰明的/intelligible:聽得懂的/intellectual:智力的；知識分子
c continual:反覆發生/continuous:不間斷
c bride:新娘/bribe:賄賂/pride:驕傲
c crash:撞毀/crush:壓碎/clash:衝突/smash:砸碎
c glow:發光/grow:成長/glove:手套
c scrap:碎片/scrape:刮/scratch:抓癢、抓痕
c wrap:包/warp:使變形
c barren:貧瘠的/baron:男爵
c marble:大理石/marvel:奇蹟/marvelous:很棒的
c mumble:含糊說/tumble:跌倒/stumble:絆倒/humble:謙虛的
c cue:提示/queue:排隊
c hinder:阻礙/hint:暗示
c launch:發射、推出/lunch:午餐/lounge:休息室
c overlook:忽略；俯瞰/oversee:監督/overview:概述
c undergo:經歷/undertake:承擔、著手/underlie:構成基礎
c omit:遺漏/emit:排放
c aspire:渴望/inspire:激勵/expire:到期/conspire:共謀
c probe:探查/prove:證明
c dread:害怕/thread:線/tread:踩/threat:威脅
c glimpse:瞥見/grimace:扮鬼臉
c rigid:死板的/rigorous:嚴格的/vigorous:精力充沛的
c sanitary:衛生的/solitary:獨自的/salary:薪水
c virtue:美德/virtual:虛擬的；實質上的/visual:視覺的
c affection:喜愛（真心）/affectation:做作（裝出來）
c allusion:暗示、典故（al 朝向＋lude 玩）/illusion:錯覺（看錯）/delusion:妄想（騙自己）
c amend:修正（法律、行為）/emend:校訂（文字）
c annual:每年的（ann 年）/annul:廢止（null 無效）
c appraise:估價（price）/apprise:通知（告知）
c assent:同意（sent 感覺一致）/ascent:上升（a＋scend 爬）
c bare:赤裸的/bear:熊、忍受、生（bore-born）
c beckon:招手示意/bacon:培根
c berry:莓果/bury:埋葬
c bloom:開花（整株）/blossom:果樹的花/broom:掃把
c blow:吹（blew 過去式）/blue:藍色
c brake:煞車/break:打破
c bridal:新娘的（bride）/bridle:韁繩
c canvas:帆布、畫布/canvass:拉票、遊說（多一個 s 跑來跑去）
c capital:首都、資本/capitol:議會大廈（o 像圓頂）
c casual:隨意的/causal:因果的（cause）/casualty:傷亡者
c censor:審查（刪剪）/censure:譴責/sensor:感應器（sense）
c cereal:穀類/serial:連續的（series）
c chord:和弦（音樂）/cord:細繩、電線
c coarse:粗糙的/course:課程、路線
c collaborate:合作（labor 工作）/corroborate:證實（robust 強化說法）
c command:命令/commend:稱讚/comment:評論
c compliant:順從的（comply）/complaint:抱怨（complain）
c comprise:包含/compromise:妥協（互相承諾）/comprehend:理解
c concur:同意、同時發生（cur 跑在一起）/conquer:征服
c confirm:確認/conform:遵守（形式一致）/inform:通知
c conservation:保護（serve 保存）/conversation:對話（verse 轉來轉去）
c contagious:傳染的（contact 接觸）/contiguous:鄰接的
c corps:軍團（p s 不發音）/corpse:屍體（多 e）
c counsel:勸告/consul:領事/council:議會
c defer:延期（往下帶）/differ:不同（分開帶）/deter:嚇阻（terror 嚇）
c definite:明確的/definitive:最權威、最終的
c deprecate:不贊成/depreciate:貶值（price 價值往下）
c disburse:支付（bursar 錢包）/disperse:驅散、散開
c discreet:謹慎的（ee 兩個眼睛小心看）/discrete:分離的（e 被 t 隔開）
c disinterested:公正無私的（沒利害）/uninterested:不感興趣的
c dual:雙重的/duel:決鬥
c elusive:難以捉摸的（逃開）/illusive:虛幻的
c envelop:動詞：包住/envelope:名詞：信封
c envy:羨慕別人有的/jealousy:怕自己的被搶走（嫉妒）
c expansive:廣闊的（expand）/expensive:昂貴的（expense）
c explicit:明確的/exquisite:精緻的
c faint:昏倒、微弱的/feint:假動作
c fair:公平的、展覽會/fare:車資
c fatal:致命的/fateful:命運攸關的
c flair:天分（a flair for）/flare:閃光、突然燃起
c flaunt:炫耀/flout:公然藐視（規則）
c forward:向前/foreword:前言（fore 前＋word 話）
c genius:天才/genus:（生物的）屬/genuine:真的
c hanger:衣架（hang 掛＋er）/hangar:飛機棚
c heroin:海洛因/heroine:女主角（多 e）
c hoard:囤積/horde:一大群人
c idle:閒置的/idol:偶像/ideal:理想的
c illegal:違法的（legal）/illegible:字跡難認的（leg 讀）/illiterate:不識字的（liter 字母）
c implicit:含蓄的/implicate:牽連（把人摺進去）
c impractical:不實際的/impracticable:無法實行的
c incredible:難以置信的（事情）/incredulous:不相信的（人的表情）
c insight:洞察力（看進去）/incite:煽動
c intrude:闖入（往內推）/extrude:擠壓出
c jealous:嫉妒的/zealous:熱心的
c lessen:減少（less）/lesson:課
c liable:有責任的、易於/libel:誹謗（文字）
c lighten:減輕、照亮/lightning:閃電
c loath:不情願的（形容詞）/loathe:厭惡（動詞，多 e）
c mantle:斗篷、覆蓋層（地函）/mantel:壁爐架
c mean:意思是、小氣的/means:方法、財力/meaning:意義
c miner:礦工（mine 礦）/minor:次要的、未成年
c ordinance:法令（order）/ordnance:軍火
c palate:上顎、味覺/palette:調色盤/pallet:貨物墊板
c peace:和平/piece:一塊（pie 一塊派）
c peak:山頂/peek:偷看（ee 兩個眼睛）/pique:激起（興趣）
c pedal:踏板（ped 腳）/peddle:叫賣
c perpetrate:犯（罪）/perpetuate:使永久（perpetual）
c perquisite:津貼（perk）/prerequisite:先決條件（pre 先＋require）
c perspective:觀點（per 透過看）/prospective:預期的、未來的（pro 往前看）
c plain:平原、樸素的/plane:飛機、平面
c pore:毛孔、細讀/pour:倒/poor:窮的
c precedent:先例（precede 在前）/president:總統（preside 主持）
c premier:首相、首要的/premiere:首映（多 e）
c pursue:追求/peruse:細讀
c raze:夷平（拆光）/raise:舉起
c reality:現實/realty:不動產
c regime:政權/regimen:養生法/regiment:軍團
c role:角色/roll:滾動、名冊
c sole:唯一的、鞋底/soul:靈魂
c stake:樁、賭注、利害關係/steak:牛排
c stationery:文具/station:車站 → stationary 靜止的
c straight:直的/strait:海峽
c suit:西裝、適合/suite:套房、組曲/sweet:甜的
c tale:故事（tell）/tail:尾巴
c waist:腰/waste:浪費
c waive:放棄（權利）、免除/wave:揮手、波浪
c wail:哀號/whale:鯨魚
c wary:小心提防的/weary:疲倦的
c abroad:在國外/aboard:在船／車上（a＋board 板子）/broad:寬的
c adverse:不利的（環境）/averse:反感的（人 be averse to）
c alley:巷子/ally:盟友
c amoral:無道德觀念的（a 沒有）/immoral:不道德的（違反）
c apposite:恰當的/opposite:相反的
c bizarre:怪異的/bazaar:市集
c breadth:寬度（broad）/breath:呼吸（名）/breathe:呼吸（動）
c clench:握緊（拳頭、牙）/clinch:確定贏得
c collision:碰撞（collide）/collusion:勾結（collude）
c comic:漫畫的、喜劇的/comical:滑稽好笑的
c compulsive:強迫性的（忍不住）/compulsory:義務的、必修的
c dependant:受扶養者（名詞，英式）/dependent:依賴的（形容詞）
c desert:沙漠、拋棄/deserted:無人的/deserve:應得
c detest:厭惡/detect:偵測（tect 遮蓋→揭開）/protest:抗議
c disease:疾病/decease:死亡（正式）/deceased:已故的
c dose:劑量/doze:打瞌睡
c eclipse:日月蝕/ellipse:橢圓
c edition:版本（edit）/addition:加（add）/audition:試鏡（audi 聽）
c effective:有效果的/efficient:有效率的（省時省力）/efficacious:藥物有療效的
c elude:躲避（e 往外玩）/allude:暗指（al 朝向）
c especially:尤其（強調）/specially:特別為了（目的）
c exalt:讚揚、提升/exult:狂喜
c exercise:運動/exorcise:驅魔
c flounder:掙扎、比目魚/founder:創辦人、沉沒
c formally:正式地（formal）/formerly:以前（former）
c gait:步態/gate:大門
c grisly:恐怖的/grizzly:灰熊
c hardy:耐寒的、強壯的/hearty:熱情的、豐盛的
c hoarse:聲音沙啞的/horse:馬
c imply:暗示（說的人）/infer:推論（聽的人）
c judicial:司法的/judicious:明智的
c lapse:失誤、過失/elapse:時間流逝/collapse:倒塌
c laudable:值得稱讚的/laudatory:讚美的（話）
c loan:貸款/lone:孤單的（alone）
c militate:起作用（反對）/mitigate:減輕
c moat:護城河/mote:微塵
c objective:客觀的、目標/subjective:主觀的
c ordinal:序數的（first, second）/ordinary:普通的
c pitiable:可憐的/pitiful:可憐的／可鄙的
c populace:民眾（名詞）/populous:人口稠密的（形容詞）
c pray:祈禱/prey:獵物/preach:傳教
c rational:理性的/rationale:理由（名詞）
c reverend:牧師（尊稱）/reverent:虔誠的
c stalk:跟蹤、莖/stock:存貨、股票
c stimulant:興奮劑/stimulus:刺激物、誘因
c tortuous:彎曲的/torturous:折磨的（torture）
c wreak:造成（破壞）/wreck:殘骸、毀壞
c abandon:拋棄/abundant:豐富的
c absorb:吸收/absurd:荒謬的
c derive:源自/deprive:剝奪/drive:駕駛
c devote:奉獻/denote:表示/detonate:引爆
c intend:打算/intent:意圖/intense:強烈的/intensive:密集的
c prospect:前景/prosper:繁榮（動）/prosperous:繁榮的
c remain:留下/remind:提醒/remand:還押
c revenge:為自己報仇/avenge:為別人伸張正義
c alter:動詞：改變（alter-native 另一個）/altar:名詞：祭壇（ar 結尾像場所）
c dairy:乳製品（dairy farm 酪農）/diary:日記（day 每天寫）
c desert:一個 s 沙漠、拋棄/dessert:兩個 s 甜點（多吃一份 s）
c farther:實際距離更遠/further:程度更進一步（further study）
c than:比較（more than）/then:時間（然後、那時）
c weather:天氣/whether:是否（wh- 疑問詞家族）
c credulous:輕信的/creditable:值得讚揚的
c comprehensive:全面的/comprehensible:可理解的（-ible 可被）
c contemptible:可鄙的（被看不起）/contemptuous:輕蔑別人的（看不起人）
c invaluable:無價的、非常珍貴（in 不能估價）/valueless:沒價值的
c sit:坐（自己）/set:放置/seat:使就座（be seated）
c loyal:忠誠的（l 像站直不動搖）/royal:皇家的（r = royal king）
c vocation:職業、使命（voc 聲音→被召喚）/vacation:假期（vac 空）
c recent:最近的/resent:憎恨（re 再＋sent 感覺）
c decent:體面的/descent:下降（de 往下）/dissent:異議（dis 不同意見）
c deposit:存款、沉積/despot:暴君
c eligible:有資格的（e-lig 選出）/illegible:字跡難以辨認的（il 不＋leg 讀）
c flash:閃光/flush:臉紅、沖水/flesh:肉
c habit:習慣/inhabit:居住於/habitat:棲息地
c infect:感染（fect 做）/inflect:字形變化（flect 彎）/inject:注射（ject 丟）
c marital:婚姻的（marry）/martial:軍事的、武術的（Mars 戰神）
c massage:按摩（a 像手）/message:訊息
c medal:獎牌/meddle:干涉/metal:金屬
c observe:觀察、遵守/obsess:使著迷/obscure:模糊的、不出名的
c profit:利潤/prophet:先知（phet 說 → 預言者）
c quantity:量（n = number）/quality:質（l = level 水準）
c reluctant:不情願的/relevant:有關的
c thorough:徹底的/through:穿過/though:雖然/thought:想法
c vain:徒勞的、自負的/vein:靜脈/vane:風向標
c deny:否認（說不是）/refuse:拒絕（不願做／收）/reject:駁回、不採用
c prevent:預防（pre 事先擋）/protect:保護（pro 在前面擋著）
c deceased:已故的（de-cease 停止）/diseased:有病的
c exhausted:筋疲力盡的/exhaustive:詳盡無遺的
c fiction:小說、虛構/friction:摩擦（fric 擦）
c general:一般的/generous:慷慨的/genuine:真正的`;
var SYN=`放棄、拋棄|abandon=徹底丟下;desert=拋下該照顧的人;forsake=文學、正式;quit=中途不做;surrender=投降交出;relinquish=放棄權利|retain,maintain
能力|ability;capacity=容量、學習力;competence=勝任工作;talent=天生;aptitude=適合學某事|inability
廢除|abolish=廢除制度;cancel=取消活動;repeal=廢止法律;eliminate=徹底消除|establish
突然的|abrupt=突然又唐突;sudden;unexpected=沒料到;instant=立即的;unforeseen=未預見的
缺席、缺少、赤字|absence;lack;shortage=短缺;scarcity=稀少;deficiency=缺乏（營養）;deficit=赤字|presence,abundance,surplus
吸收|absorb;digest=消化;assimilate=同化、吸收知識|emit
抽象的|abstract;theoretical=理論上的|concrete
荒謬的|absurd;ridiculous=可笑;ludicrous=滑稽可笑;irrational=不理性|sensible
豐富的|abundant=數量多;ample=綽綽有餘;plentiful=充足;affluent=富裕|scarce
虐待、濫用|abuse;mistreat=虐待;exploit=剝削;misuse=誤用
加速|accelerate;hasten=催促;quicken=加快|decelerate
接受|accept;embrace=欣然接受;adopt=採納;receive=收到（不代表接受）|reject
伴隨|accompany;escort=護送;attend=出席、照料
完成、達成|accomplish=完成任務;achieve=靠努力達成;attain=達到水準;fulfill=實現承諾、夢想;complete|fail
精確的|accurate=沒有錯;precise=細到位;exact=完全一樣;correct|inaccurate
指控|accuse=accuse 人 of;charge=charge 人 with;condemn=強烈譴責;denounce=公開譴責|defend
承認|acknowledge=承認事實;admit=承認不好的事;confess=坦白罪行;concede=不情願地承認|deny
獲得|acquire=學會、取得;obtain=經努力得到;gain=增加;secure=確保拿到;derive=從…得到|lose
活躍的、有活力的|active;energetic=精力充沛;vigorous=強健有力;dynamic=有衝勁;lively=活潑|passive
適應、調整|adapt;adjust=微調;modify=小幅修改;conform=遵從規範
上癮的|addicted;obsessed=著迷;hooked=口語
足夠的|adequate;sufficient;ample=綽綽有餘|inadequate,insufficient
欽佩、尊敬、尊崇|admire;respect;esteem=正式;worship=崇拜;adore=非常喜愛;honor;revere|despise
採用|adopt;employ=運用;implement=付諸實行;utilize=利用
進步、前進|advance;progress;proceed=繼續進行;improve|retreat
優點、好處|advantage;benefit;merit=價值、優點;asset=資產、有利條件;virtue=美德|disadvantage,drawback
不利的|adverse;unfavorable;hostile=有敵意的;detrimental=有害的|favorable
提倡、支持|advocate=公開主張;support;endorse=背書;promote=推廣;champion=捍衛|oppose
影響|affect;influence;impact;shape=形塑
富裕的|affluent;wealthy;prosperous=繁榮;well-off=口語;abundant;rich;privileged=有特權的|impoverished
惡化、使嚴重|aggravate;worsen;deteriorate=自己變壞;intensify=加劇|alleviate
侵略的、好鬥的|aggressive;hostile=敵對的;assertive=有自信敢表達;offensive=冒犯、進攻的|peaceful
痛苦|agony=極度痛苦;torment=折磨;misery=悲慘;distress=苦惱;suffering|relief
同意|agree;consent=允許;approve=批准;assent=正式贊同|disagree
驚嚇、恐慌|alarm;panic;frighten;terrify=嚇壞;startle=嚇一跳;horrify=使驚恐|reassure
改變、轉變|alter;modify=小幅修改;convert=轉換;transform=徹底改造;adjust=調整;change|preserve
另一個選擇|alternative;option;substitute=代替品
驚訝、震驚|amaze;astonish=非常驚訝;astound=震驚;stun=使目瞪口呆;startle=嚇一跳;shock;stagger=使震驚;horrify=使驚恐;appall=使震驚厭惡
野心、目標|ambition;aspiration=抱負;aim;objective;goal;target;purpose
使有趣、娛樂|amuse;entertain;delight=使高興|bore
分析|analyze;examine;evaluate=評估;assess=評估
古老的|ancient;antique=古董的;archaic=過時的;primitive=原始的|modern
憤怒|anger;fury=狂怒;rage=暴怒;outrage=憤慨;resentment=怨恨;indignation=義憤
宣布|announce;declare;proclaim;broadcast=播送|conceal
使惱怒、刺激、惹惱|annoy;irritate;bother;provoke=激怒;infuriate=使大怒|please
每年的|annual;yearly
焦慮的|anxious;nervous;uneasy=不安;apprehensive=擔憂未來;concerned=關心|calm
冷漠的|indifferent=不在乎;apathetic=提不起勁;aloof=疏離;detached=抽離客觀|enthusiastic
明顯的|apparent;obvious;evident;noticeable=看得出;conspicuous=醒目;distinct=清楚不同|obscure
吸引人的|appealing;attractive;charming;fascinating=令人著迷;tempting=誘人的|repulsive
外表|appearance;look;outward=外在的
任命|appoint;assign=指派;nominate=提名;designate=指定|dismiss
欣賞、感激、珍惜|appreciate;cherish=珍惜;treasure=珍藏;value=重視;prize=重視|despise,neglect
適當的、合適的|appropriate;proper;suitable;fitting=合適;decent=得體|inappropriate,unsuitable
贊成、批准、認可|approve;authorize=授權;endorse=背書;sanction=正式批准;ratify=正式批准條約;certify=認證;license=發執照|disapprove
大約|approximately;roughly=粗略;nearly=差一點到|exactly
武斷的、任意的|arbitrary;random=隨機的
傲慢的|arrogant;conceited=自負;haughty=高傲;snobbish=勢利|humble,modest
人工的|artificial;synthetic=合成的;man-made|natural
斷言、主張、聲稱|assert=強力主張;claim=聲稱;maintain=堅稱;contend=爭論中主張;argue=提理由主張;allege=沒證據地指稱;affirm=肯定地說|deny
協助|assist;aid;facilitate=使更順利;support|hinder
聯想、連結|associate=associate A with B;connect;link;relate|separate
假設|assume;presume=推定;suppose;hypothesize=提出假說
向人保證、保證|assure=向人保證;guarantee=保證做到;pledge=鄭重承諾;vow=發誓;promise;warrant;certify=開證明保證;undertake=承諾負責
附上|attach;affix=貼上;fasten=固定;enclose=隨信附上|detach
攻擊|attack;assault=人身攻擊;invade=入侵;raid=突襲|defend
嘗試|attempt;endeavor=努力;strive=奮鬥
吸引|attract;appeal=appeal to;fascinate=使著迷;allure=誘惑;captivate=迷住|repel
真實的、真的|authentic=真品;genuine=真正、真誠;legitimate=合法正當;truthful=說真話;actual=實際的;factual=根據事實;valid=有根據|fake,counterfeit
權力|authority;power;dominance=支配
自動的|automatic;mechanical=機械的;spontaneous=自發的|manual
避免、逃避、逃離|avoid;evade=逃避責任、稅;escape;shun=刻意避開;dodge=閃開;elude=躲避;flee=逃離（危險）|confront
意識到的|aware;conscious;mindful=留意的|unaware
尷尬的、笨拙的|awkward;clumsy=笨手笨腳;embarrassing=令人尷尬|graceful
貧瘠的|barren;sterile=不孕、無菌;infertile=不肥沃|fertile
障礙|barrier;obstacle=阻礙前進;hurdle=要克服的難關;hindrance=妨礙
基本的|basic;fundamental=根本;elementary=初級;essential=必要|advanced
祈求|beg;plead=懇求;implore=哀求
行為、舉止|behavior;conduct=品行、行為（正式）;manner=舉止;deed=行為、事蹟;act=單一行動;misconduct=不當行為
有益的、有利的|beneficial;advantageous;favorable=有利的;profitable=賺錢的|harmful,detrimental,adverse
背叛|betray=背叛;deceive=欺騙;desert=拋棄;abandon=拋棄
偏見|bias;prejudice;discrimination=歧視行為;stereotype=刻板印象|impartiality
奇怪的、古怪、怪異的|bizarre;peculiar=獨特的怪;odd;weird=口語;eccentric=古怪（人）;eerie=陰森|normal
責怪、批評、責罵|blame;condemn=譴責;criticize;rebuke=斥責（正式）;scold=罵小孩;reproach=責備|praise
混合、攪拌|blend=混勻;mix;mingle=混雜;merge=合併;combine;stir=攪拌;whip=打發|separate
祝福、福氣|blessing;fortune=運氣|curse
自誇|boast;brag=吹牛;flaunt=炫耀
大膽的、英勇的|bold;daring=敢冒險;brave;courageous;fearless=無懼的;heroic=英勇的;gallant=英勇有禮;valiant=勇猛的|timid,cowardly
無聊的、沉悶的|boring;tedious=冗長乏味;monotonous=單調;dull;dreary=陰沉|exciting,lively
邊界|border;boundary=分界;frontier=邊境、前線;edge
勇敢|bravery;courage;valor=英勇|cowardice
簡短的|brief;concise=簡潔;short|lengthy
明亮的、燦爛的|brilliant;radiant=容光煥發;splendid=壯麗;dazzling=耀眼|dim
脆弱的|fragile=易碎;delicate=精緻嬌弱;vulnerable=易受傷害;frail=體弱|sturdy
殘忍的|brutal;cruel;ruthless=無情;merciless=毫不留情;savage=野蠻|merciful
負擔|burden;load
爆發、爆炸|burst;explode;erupt=火山、衝突爆發
官僚、政府官員|bureaucrat;official
計算|calculate;compute;estimate=估計
平靜的|calm;tranquil=寧靜;peaceful;serene=安詳;composed=鎮定
運動、活動|campaign;movement=社會運動
坦率的|candid;frank;honest;straightforward=直接;blunt=直率不客氣;outspoken=直言的;outright=直截了當;explicit=明確不隱瞞|evasive
能夠的、能勝任的、有資格|capable;competent=勝任;qualified=合格;proficient=熟練;eligible=符合資格 eligible for;entitled=有權利 entitled to|incapable,incompetent
俘虜、捕捉、逮捕|capture=俘虜、捕獲;seize=扣押;arrest=逮捕;trap=困住;apprehend=逮捕（正式）;hunt=獵捕|release
小心的|cautious=怕出錯;careful;prudent=審慎明智;wary=提防;discreet=謹慎不張揚|reckless,careless
停止、終止|cease;halt=停下來;terminate=終止合約;discontinue=停產、中止;quit=停止、辭掉|continue
慶祝|celebrate;commemorate=紀念
確定的|certain;definite=明確;positive=很有把握|uncertain
挑戰|challenge;defy=公然違抗;confront=面對
混亂|chaos;disorder;turmoil=動盪;confusion;mess=髒亂;riot|order
特徵、特質|characteristic;feature=顯眼的部分;trait=個性特質;attribute=屬性;quality
迷人的|charming;enchanting=迷人如魔法;attractive
便宜的、經濟的|inexpensive;affordable=負擔得起;economical=划算省錢|costly
欺騙|cheat;deceive=使人誤信;trick=耍花招騙;mislead=誤導;fool=愚弄;betray=背叛;con=詐騙;hoax=騙局（名詞）
關鍵的、重要的|crucial;vital=攸關存亡;essential=必要;significant=意義重大;critical=關鍵時刻;indispensable=不可或缺|trivial,insignificant
公民、居民|citizen;resident=居民;inhabitant=居住者;dweller=住…的人;tenant=房客
文明的|civilized;cultured=有教養;refined=優雅|barbaric
澄清、闡明、解釋|clarify;explain;illustrate=舉例說明;elaborate=詳述;interpret=詮釋;account=account for 說明、佔;justify=證明有理;expound=詳加闡述;define=下定義|obscure
分類|classify;categorize;sort
聰明的|clever;intelligent;brilliant=才華洋溢;ingenious=巧妙;shrewd=精明|stupid
黏住、緊抓|cling=cling to;adhere=adhere to 黏著、遵守;stick;attach=附上、使依附;paste=用膠水貼;clutch=緊抓不放;grip=緊握;grasp=抓牢;hug=緊抱
笨拙的|clumsy;awkward|skillful
粗糙的|coarse=粗劣;rough;rugged=地形崎嶇;crude=粗略、未加工;harsh=刺耳刺眼;uneven=不平|smooth
倒塌|collapse;crumble=碎裂崩壞
收集|collect;gather;accumulate=慢慢累積;assemble=集合、組裝|scatter
碰撞|collide=相撞 collide with;crash;clash=衝突;bump=輕碰、撞上 bump into;smash
結合|combine;unite=團結;merge=合併;integrate=整合|separate
舒適的|comfortable;cozy=溫馨舒適|uncomfortable
安慰|comfort;console;soothe=安撫;reassure=使安心|distress
命令|command;order;instruct=指示|obey
評論|comment;remark=隨口評論;criticism=批評;review=書評影評
承諾、投入|commitment;dedication=奉獻;devotion=全心投入
共同的、一般的、普遍的|common;widespread=廣泛的;prevalent=盛行的;universal=普遍的;popular;global;worldwide|rare,local
溝通|communicate;convey=傳達意思;express;interact=互動
緊密的、小型的|compact;dense=密度高
同伴、同事、夥伴|companion;peer=同輩;colleague=同事;partner;fellow;associate=合夥人、同事;mate=夥伴;comrade=同志;pal=好友
比較、對照|compare;contrast=對比差異
同情|compassion;sympathy;pity=可憐;empathy=同理心;sympathize=sympathize with;console=安慰;compassionate=形容詞：有同情心的|indifference
強迫|compel;force;oblige=有義務;coerce=脅迫
補償|compensate;reimburse=償還花費;offset=抵銷
競爭|compete;rival=與…匹敵;contend=爭奪|cooperate
競爭對手、敵人、對手|competitor;rival=競爭者;opponent=對手;enemy;foe=敵人（書面）;adversary=敵對者|ally,friend
抱怨|complain;grumble=碎念;protest=抗議;moan=抱怨、呻吟;whine=抱怨不停;nag=碎念
複雜的|complex;complicated;intricate=精細複雜;sophisticated=精密、世故|simple
讚美|compliment;praise;applaud=鼓掌稱讚;commend=正式嘉許|insult
遵守|comply=comply with;obey;conform=conform to;observe=遵守法律、習俗;abide=abide by;adhere=adhere to;follow|violate
成分|component=零件;ingredient=食材、要素;element=元素
理解|comprehend;understand;grasp=掌握;perceive=察覺、看出;realize=突然明白;interpret=解讀成|misunderstand
全面的、徹底的|comprehensive;thorough=徹底;extensive=範圍廣;exhaustive=詳盡;complete|partial,superficial
義務的、強制的|compulsory;mandatory;obligatory|optional,voluntary
隱藏|conceal;hide;disguise=偽裝;mask=掩飾;bury=埋、藏;obscure=使看不清;withhold=隱瞞不說;cloak=掩蓋;shield=遮擋|reveal
構想、想像|conceive;imagine;envision=展望;visualize=在腦中想像畫面
專注|concentrate=on;focus=on|distract
概念|concept;notion=想法;idea;conception
關心、擔憂|concern;anxiety;worry
結論、推論|conclude;infer=推論;deduce=演繹
具體的|concrete;tangible=摸得到、實在;specific=明確特定|abstract
譴責|condemn;denounce=公開譴責;criticize|praise
情況|condition;circumstance=環境情況（常複數）;situation;status
進行、執行|conduct;execute=執行計畫;perform;implement=落實政策
會議|conference=大型會議;convention=大會;assembly=集會;session=會期
坦白|confess;admit;reveal=揭露|deny
有自信的|confident;assured=有把握的|insecure
確認、證明、證實|confirm=證實;verify=查證;validate=證明有效;certify=書面證明;testify=作證 testify against;demonstrate;attest=證實|deny,disprove
衝突|conflict;clash;dispute=爭端;confrontation=對峙|harmony
面對|confront;encounter=遭遇;face|avoid
使困惑|confuse;puzzle;bewilder=使不知所措;perplex=使費解;baffle=難倒|enlighten
恭喜|congratulate;compliment
征服、打敗、克服|conquer;defeat;overcome=克服;overthrow=推翻;subdue=制伏;overwhelm=壓倒;surmount=跨越障礙|surrender,yield
後果、結果、結果是|consequence=多為壞結果;outcome;result;effect;aftermath=災後餘波|cause
保存、保護|conserve=節約資源;preserve=維持原狀;protect;maintain=維護|waste,destroy
保守的|conservative;traditional;orthodox=正統的|progressive,liberal
體貼的|considerate;thoughtful;attentive=殷勤周到|inconsiderate
可觀的、相當大的、大量的|considerable;substantial=大量的;significant=顯著的;ample|slight,negligible
一致的、始終如一的|consistent;steady=穩定;uniform=統一|inconsistent
持續不斷的|constant;continuous=沒有中斷;continual=反覆發生;persistent=持續不退;perpetual=永久的|intermittent
組成|constitute;comprise;compose=be composed of;consist=consist of
建造|construct;build;erect=豎立|demolish
請教、諮詢|consult;confer=商議
消耗|consume;exhaust=耗盡;deplete=使枯竭|conserve
當代的|contemporary;modern;current|ancient
輕視|contempt;disdain=不屑;scorn=嘲笑蔑視|respect
滿足的|content;satisfied;pleased|dissatisfied
爭論、爭議|controversy;dispute;debate;argument
傳統的|conventional;traditional;customary=習慣上的|unconventional
說服|convince=使相信;persuade=使行動;urge=力勸|dissuade
合作|cooperate;collaborate=共同創作、研究;cooperation;collaboration=共同創作;partnership=夥伴關係;teamwork=團隊合作;alliance=聯盟|compete,competition
應付、處理|cope=cope with;handle;manage;tackle=著手解決;deal=deal with;address=處理、對付問題;process=加工、處理資料
腐敗的|corrupt;dishonest;immoral=不道德|honest
昂貴的|costly;expensive;luxurious=奢華;extravagant=揮霍浪費|inexpensive
抵銷、對抗|counteract;resist;combat=對抗
有禮貌的|courteous;polite;gracious=親切有禮;respectful=尊敬人的;civil=有禮（不熱情）;considerate=體貼|rude
膽小的|cowardly;timid=膽怯;fearful|courageous
創造|create;generate=產生;produce;devise=設計出|destroy
有創意的|creative;original=獨創;inventive;innovative=創新;imaginative|unoriginal
可信的|credible;reliable;trustworthy=值得信賴;plausible=聽起來合理|incredible
罪犯|criminal;offender=違法者;convict=已定罪的人;culprit=肇事者|victim
危機|crisis;emergency;catastrophe=大災難
標準、準則、原則|criterion;standard;norm=常規;guideline=指導方針;principle;rule
擁擠的|crowded;packed=擠滿;congested=交通壅塞|deserted
關鍵的時刻、決定性的|decisive=決定性的;crucial;critical|indecisive
好奇的|curious;inquisitive=愛追問|indifferent
縮減、減少|curtail;reduce;diminish=漸漸變小;lessen;cut;decrease|increase
習俗|custom;tradition;convention;ritual=儀式
危險、危機|danger;hazard=危害物;peril=極大危險;risk=風險;threat=威脅;crisis;menace=威脅|safety
大膽、敢|dare;venture=冒險前往
潮濕的|damp=微濕不舒服;moist=濕潤;humid=空氣潮濕;soaked=濕透|dry
致命的|deadly;fatal=已造成死亡;lethal=足以致死;mortal=會死的|harmless
辯論|debate;argue;dispute;discuss
腐爛、衰敗|decay;rot;decline=衰退;deteriorate=惡化|flourish
減少、下降|decline;decrease;diminish=漸小;dwindle=越來越少;shrink=縮小;plunge=暴跌|increase
裝飾|decorate;adorn=增添美麗;ornament=裝飾品
奉獻|dedicate=to;devote=to;commit=commit oneself to 全心投入
缺陷、瑕疵、污點|defect;flaw=瑕疵;shortcoming=人的缺點;fault;drawback=壞處;blemish=瑕疵;stain|merit
防禦、保護|defend;protect;guard;safeguard=保障;shield=遮擋;shelter|attack,endanger
延後|delay;postpone;defer=正式;suspend=暫停
刻意的|deliberate;intentional;conscious=有意識的|accidental
美味的|delicious;tasty;flavorful
使高興|delight;please;gratify=使滿足;thrill=使興奮|disappoint
送達、傳遞|deliver;transmit=傳輸;convey=運送、傳達
要求|demand;require;request=請求;insist=堅持要求|supply
證明、展示|demonstrate;prove;illustrate;display;exhibit=展出;present=呈現
否認|deny;reject;contradict=反駁、矛盾;refute=駁倒|acknowledge,admit
離開、撤離|depart=出發（正式）;leave;withdraw=撤退;evacuate=緊急撤離;abandon=棄離|arrive
依靠|depend=on;rely=on;count=count on 依靠
沮喪的|depressed;gloomy=陰鬱;miserable=悲慘;melancholy=憂鬱|cheerful
剝奪|deprive;strip=剝去;rob
描述|describe;depict=描繪;portray=刻畫;illustrate
渴望|desire;long=long for;yearn=yearn for;crave=很想吃、很想要;aspire=aspire to
絕望的|desperate=走投無路;hopeless;despairing|hopeful
輕視、鄙視|despise;scorn;disdain;loathe=厭惡|admire
毀滅|destroy;ruin;demolish=拆毀;devastate=重創;wreck=弄毀;annihilate=殲滅|construct
分開、拆開|detach;separate;divide|attach
偵測、發現|detect;discover;perceive=察覺;spot=看到
決心|determination;resolution=決議、決心;perseverance=毅力;persistence=堅持|hesitation
憎惡|detest;loathe;hate;abhor=深惡痛絕;resent=怨恨|adore
發展、進化|develop;evolve=演化;expand=擴大;progress
偏離|deviate=from;stray=迷路、走偏;differ
全心投入的、忠實的|devoted;dedicated;committed;loyal=忠誠;faithful=忠實可靠;true|unfaithful
機靈的、熟練的|skillful;proficient=精通;expert;adept=擅長 at;dexterous=手巧|clumsy
不同|differ;vary;distinguish=區分
困難|difficulty;hardship=生活艱苦;adversity=逆境;trouble|ease
勤勉的|diligent;hardworking;industrious|lazy,idle
消失|disappear;vanish=突然不見;fade=漸漸淡去|emerge,appear
災難|disaster;catastrophe=巨大災難;calamity=不幸災禍;tragedy=悲劇
丟棄|discard;dispose=丟掉 dispose of;dump=傾倒;abandon|retain
紀律|discipline;self-control
揭露、暴露|disclose=公開;reveal;expose=暴露、揭發;uncover=揭開;unveil=揭幕、公開;leak=洩密|conceal
勸阻、使氣餒|discourage;deter=嚇阻;dissuade=勸阻;dishearten=使灰心|encourage
歧視|discriminate;segregate=隔離
疾病|disease;illness;ailment=小病;disorder=失調;infection=感染|health
噁心、厭惡|disgust;aversion=反感;revulsion=強烈反感|delight
不誠實的|dishonest;deceptive=騙人的;deceitful=愛騙人的|sincere
驅散、散佈、散布|disperse;scatter;spread;distribute=分發|gather
打擾、干擾|disturb;interrupt=打斷;disrupt=使中斷;bother
多元的|diverse;varied;various;assorted=各式各樣混合|uniform
分割|divide;split;separate;partition=隔開|unite
支配|dominate;control;govern=治理;rule
捐贈|donate;contribute;grant=給予（補助）
懷疑|doubt;suspect;question;suspicion=懷疑（覺得有鬼）;disbelief=不相信;skepticism=懷疑態度;distrust=不信任|trust
劇烈的|drastic=激烈手段;radical=根本的;extreme;severe|mild
持久的|durable=耐用;lasting;enduring=長久不衰;permanent=永久|temporary
責任|duty;responsibility;obligation=義務
渴望的、熱切的|eager;keen=keen on;enthusiastic;anxious=急著要|reluctant
賺得|earn;gain;obtain
有效的|effective=有效果;efficient=省時省力;valid=具效力|ineffective
詳細說明、精心的|elaborate;detailed;complicated|simple
消除、移除、抹去|eliminate=消除;eradicate=根除;remove;erase=擦掉;exclude=排除;withdraw;delete=刪除（檔案）;omit=漏掉、省略|add,install
優雅的|elegant;graceful;refined;exquisite=精緻|crude
擁抱|embrace;hug
出現|emerge;appear;arise=問題出現;surface=浮現|vanish
強調|emphasize;stress;highlight=突顯;underline
使能夠|enable;empower=賦予權力;permit
鼓勵、動機、激勵|encourage;inspire=激發;motivate=給動機;urge;stimulate=刺激;spur=激勵;cheer=加油;foster=促進;boost;uplift=使振奮;prompt=促使|discourage
結束|end;conclude;terminate;finish|commence
忍受、容忍|endure;tolerate;bear;withstand=承受得住;stand
精力|energy;vigor;vitality=生命力;stamina=耐力
執行、強制實施|enforce;implement;impose=強加
增強|enhance;improve;strengthen;boost=提高;reinforce=強化|weaken
巨大的|enormous;huge;immense;tremendous;gigantic;vast=遼闊;massive=又大又重;colossal|tiny,minute
豐富、充實|enrich;enhance
確保|ensure;guarantee;secure
熱情|enthusiasm;passion;zeal=狂熱投入;eagerness|indifference,apathy
完整的、整個|entire;whole;complete;total|partial
環境|environment;surroundings=四周環境;setting=背景場景
嫉妒的|envious;jealous
相等的|equal;equivalent=等同;identical=完全相同|unequal
裝備|equip;furnish=配置家具、提供;provide
錯誤|error;mistake;blunder=大錯;fault;flaw
建立|establish;found=創辦;institute=設立制度;set=set up 設立|abolish
估計|estimate;evaluate;assess;calculate=精算;reckon=估算、認為（口語）;gauge=判斷、測量
永恆的|eternal;everlasting;perpetual;permanent|temporary
道德的|ethical;moral;virtuous=品德高尚;righteous=正直正當|unethical
評估|evaluate;assess;appraise=估價;judge
邪惡的|evil;wicked;vicious=惡毒;sinister=陰險|virtuous
檢查|examine;inspect=正式視察;check;investigate=調查;scrutinize=仔細審視;scan=快速掃過;review=回顧、複查;audit=查帳;screen=篩檢;explore|ignore
超過、勝過、超越|exceed=超過數量;surpass=超越;outnumber=數量超過;excel=表現特別好 excel in;overtake=追過;outdo=做得更好
優秀的|excellent;outstanding;superb;exceptional=非凡;remarkable=值得注意|inferior
過度的|excessive;extravagant=揮霍;extreme|moderate
排除|exclude;eliminate;omit=遺漏|include
筋疲力盡的、疲倦的|exhausted;weary=疲倦厭煩;fatigued;tired
擴大|expand;enlarge;extend=延伸;broaden=拓寬;magnify=放大|contract
期待|expect;anticipate=預期並準備;await=等候
有經驗的|experienced;veteran=老手;seasoned=經驗老到|inexperienced
專家|expert;specialist;authority;professional|amateur
利用、剝削|exploit;utilize=善用;abuse=濫用
探索|explore;investigate=調查;probe=深入探究
表達|express;convey;voice=說出意見;articulate=清楚表達
延伸|extend;stretch;prolong=延長時間;lengthen|shorten
廣泛的|extensive;widespread=分布廣;broad;comprehensive|limited
外部的|external;outer;exterior=外部的;outward=外表的;superficial=表面的|internal,inner
熄滅|extinguish;quench=解渴、撲滅|ignite
非凡的|extraordinary;exceptional;remarkable;incredible|ordinary
極端的|extreme;intense=強烈;radical|moderate
虛構的、傳奇的|fictional=小說裡的;imaginary;mythical=神話的;legendary=傳奇的;fictitious=捏造的|factual,real
設施|facility;equipment;amenity=便利設施
信念|faith;belief;trust;conviction=堅定信念|doubt
假的|fake;false;counterfeit=偽造鈔票、名牌;bogus=冒牌|genuine,authentic
著迷|fascinate;captivate;intrigue=引起好奇;enchant|bore
流行的|fashionable;popular;trendy;stylish|outdated
命運|fate;destiny;fortune
可行的|feasible;practical;possible;viable=能成功、存活|impractical
肥沃的|fertile;productive=多產的;fruitful=有成果的|barren,sterile
激烈的|fierce;intense;violent;furious=狂怒;stormy=激烈、暴風雨的;heated=激烈的（爭論）;frantic=慌亂發狂|gentle
有限的|finite;limited;restricted|infinite
堅定的、有決心的|firm;steadfast=堅定不移;resolute=堅決;determined;stubborn=固執;decisive=果斷;persistent=不放棄|hesitant,indecisive
彈性的|flexible;elastic=有彈力;adaptable=適應力強;versatile=多才多藝|rigid
繁榮、興盛|flourish;thrive;prosper;bloom=開花;boom=經濟暴漲|decline
波動|fluctuate;vary
愚蠢的|foolish;silly;ridiculous;absurd|wise
預測|forecast;predict;foresee=預見;anticipate
外國的、陌生的|foreign;alien=異類的;exotic=異國風情|native,domestic
強大的|powerful;mighty;formidable=令人敬畏;potent=藥效強|powerless
幸運的|fortunate;lucky|unfortunate
碎片|fragment;scrap=碎屑;piece
香味、氣味|fragrance;scent;aroma=食物、咖啡香;perfume;odor=氣味（多難聞）;smell;stink=臭味|stench
自由、自治、獨立|freedom;liberty=自由;independence=獨立;autonomy=自治;sovereignty=主權|slavery,dependence
頻繁的|frequent;repeated;regular|rare,infrequent
友善的、熱情好客、親切的|friendly;amiable=和藹;cordial=熱誠;hospitable=好客;hearty=熱情、豐盛;warm|hostile
使害怕的|frightening;terrifying;horrifying;scary
節儉的|frugal;thrifty;economical|extravagant
沮喪、挫折|frustrate;disappoint;discourage;thwart=阻撓|satisfy
功能|function;role;purpose
慷慨的|generous;charitable=慈善的;lavish=大方到浪費;unselfish|stingy,selfish
溫和的|gentle;mild;moderate=適度;tender=溫柔|harsh
慢慢的|gradual;steady;progressive=漸進的|sudden,abrupt
宏偉的、壯觀的|grand;magnificent;majestic=雄偉;splendid;spectacular=壯觀;breathtaking|humble,ordinary
感激的|grateful;thankful;appreciative|ungrateful
貪心的|greedy;selfish
悲傷|grief;sorrow;sadness;mourning=哀悼|joy
罪惡的、有罪的|guilty;criminal;sinful=罪過的|innocent
阻礙|hinder;hamper=妨礙行動;impede=阻礙進展;obstruct=堵住;block;deter=嚇阻;restrain;thwart=使受挫|facilitate
和諧|harmony;peace;accord=一致|discord,conflict
嚴厲的|harsh;severe;strict=規定嚴格;stern=表情嚴厲;rigorous=要求嚴謹;grim=嚴峻;drastic=激烈的;stringent=規定嚴格;relentless=毫不放鬆|lenient,mild
收穫|harvest;crop=農作物;reap=收割;yield=產量
仇恨|hatred;hostility=敵意;resentment=怨恨|affection
健康的|healthy;fit;wholesome=有益身心;sound=健全|ill
沉重的|heavy;weighty;massive|light
猶豫|hesitate;waver=動搖;pause
誠實的|honest;sincere=真誠;truthful;frank=坦率|dishonest
可怕的|horrible;terrible;dreadful;awful;hideous=醜陋可怕;frightful=嚇人的;ghastly=恐怖蒼白;grim=陰森;scary;monstrous=怪物般、駭人|wonderful
巨大、大量|bulk;volume;mass
謙虛的|humble;modest=不自誇、適中|arrogant
幽默的|humorous;witty=機智;hilarious=爆笑;amusing|serious
羞辱|humiliate;insult=侮辱;embarrass=使尷尬;shame|honor
理想的|ideal;perfect;optimal=最佳的|imperfect
辨認|identify;recognize;distinguish
無知的|ignorant;uninformed;illiterate=不識字|knowledgeable
忽視|ignore=故意不理;neglect=疏於照顧;overlook=沒注意到;disregard=不顧|notice
非法的|illegal;unlawful;illicit=違禁|legal,legitimate
錯覺|illusion;delusion=妄想;fantasy|reality
立即的|immediate;instant;prompt=迅速的|delayed
模仿|imitate;mimic=模仿動作聲音;copy;simulate=模擬;ape=笨拙地模仿;duplicate=複製;clone=複製生物
不耐煩的|impatient;restless=坐立不安|patient
暗示|imply;suggest;hint;indicate=指出
使印象深刻的|impressive;striking=顯眼;remarkable;memorable=難忘|unimpressive
衝動的|impulsive;hasty=倉促;rash=輕率|deliberate
激勵、動機|incentive=獎勵誘因;motive;motivation;stimulus=刺激
傾向|incline;tend=tend to;tendency=名詞;trend=趨勢;inclination
增加|increase;accumulate;multiply=倍增;escalate=升級、惡化;soar=飆升;surge=激增|decrease
不可思議的|incredible;unbelievable;amazing;astonishing|credible
獨立的|independent;autonomous=自治的|dependent
指出|indicate;reveal;signify=意味著;denote=表示
不可避免的|inevitable;unavoidable;certain|avoidable
嬰兒|infant;toddler=學步兒
低劣的|inferior;shabby=破舊;poor|superior
無限的|infinite;endless;boundless;limitless|finite
居住、定居|inhabit=棲息於;dwell=居住（文學）;reside=居住（正式）;occupy=佔據;settle=定居;populate=居住於某地
繼承|inherit;succeed
天生的|innate;inborn;inherent=本質上就有;natural|acquired
開始、發起|initiate=發起;launch=推出、發射;commence=開始（正式）;start;originate=起源;embark=embark on 展開;resume=重新開始|conclude,terminate
傷害|injure;wound;hurt;harm;impair=損害功能|heal
無辜的、天真的|innocent;naive=天真好騙;guiltless|guilty
創新|innovation;invention;breakthrough=突破
瘋狂的|insane;mad;crazy;lunatic=瘋子;frantic=慌亂的;hysterical=歇斯底里|sane
堅持|insist=insist on;persist=persist in;persevere=不屈不撓
檢視、監督|supervise;monitor=監測;oversee=管理監督
安裝|install;equip|remove
本能|instinct;intuition=直覺;impulse=衝動
機構|institution;organization;association=協會;foundation=基金會
不足的|insufficient;inadequate;scarce;deficient=deficient in|sufficient
正直|integrity;honesty;sincerity|corruption
強烈的|intense;severe=嚴重;acute=急性、劇烈;fierce|mild
打算|intend;plan;aim
故意的|intentional;deliberate;willful=任性、蓄意|accidental,unintentional
中斷|interrupt;disrupt;suspend|resume
介入|intervene;interfere;meddle=多管閒事
親密的|intimate;close|distant
恐嚇|intimidate;threaten;bully=霸凌
入侵|invade;intrude=闖入、打擾;trespass=擅自進入
調查|investigate;inspect;survey=問卷調查;probe
看不見的|invisible;unseen|visible
牽涉|involve;include;entail=必然需要;implicate=牽連犯罪
孤立|isolate;separate;segregate=種族隔離;quarantine=檢疫隔離|integrate
工作、任務、差事|labor;toil=苦工;task;chore=家務雜事;assignment=作業、任務;errand=跑腿;mission;duty
持續|last;endure;persist;continue
合法的|legal;lawful;legitimate=正當合法|illegal
傳說|legend;myth=神話;fable=寓言;folklore=民間傳說
鬆的、寬大的|lenient;tolerant=寬容;permissive=縱容|strict
限制|limit;restrict;confine=限制在範圍內;restrain=克制;constrain=約束|liberate
合乎邏輯的、理性的|logical;rational;reasonable;sensible|illogical,irrational
寂寞的|lonely;solitary;isolated
忠誠|loyalty;allegiance=對國家忠誠;faithfulness;devotion|betrayal
奢侈|luxury;extravagance|necessity
維持|maintain;sustain;preserve;retain=保留|abandon
主要的|major;main;principal;primary;chief;predominant=佔主導的|minor
操縱|manipulate;control;maneuver=靈活操作
製造|manufacture;produce;fabricate=捏造、製作
大屠殺|massacre;slaughter=屠宰、屠殺
成熟的|mature;ripe=水果熟;adult|immature
有意義的|meaningful;significant|meaningless
憂鬱、悲傷的|melancholy;sorrowful;gloomy|cheerful
提及|mention;refer=refer to;cite=引用
仁慈|mercy;kindness;compassion|cruelty
混亂的、髒亂的|messy;untidy;chaotic|tidy
小心翼翼的|meticulous;thorough;careful|careless
移動|migrate=遷徙;move;relocate=搬遷
奇蹟|miracle;wonder;marvel=令人驚嘆的事
悲慘的|miserable;wretched;tragic=悲劇的;disastrous;heartbreaking|joyful,comic
誤導的|misleading;deceptive|accurate
嘲笑|mock;ridicule;tease=逗弄;taunt=奚落
謹慎適度的|moderate;reasonable;mild|extreme
使蒙羞、丟臉|disgrace;shame;scandal=醜聞|honor
時刻、短暫的|momentary;temporary=暫時;transient=短暫（正式）|permanent
壟斷、獨佔的|exclusive;sole=唯一的
哀悼|mourn;grieve;lament=哀嘆|rejoice
神秘的|mysterious;puzzling;enigmatic=難以捉摸
狹窄的|narrow;confined=侷限的;slender=苗條;slim=苗條、微小;thin|broad,wide
必要的|necessary;essential;indispensable;required|unnecessary
談判|negotiate;bargain=討價還價;mediate=調解
疏忽的|negligent;careless;reckless=不顧後果|careful
中立的、客觀的|neutral;impartial=公正;objective=客觀;unbiased;fair|biased,subjective
出名的|notable;famous;renowned;prominent;distinguished=傑出;eminent=德高望重|obscure
新奇的|novel;original;unfamiliar|ordinary
許多的、無數的|numerous=許多的;countless=數不清的;multiple=多個的;abundant;innumerable=無數的;infinite=無限的|few
滋養|nourish;feed;nurture=養育、培育|starve
服從的|obedient;submissive=順從的;dutiful=盡責的|rebellious,disobedient
反對|object=object to;oppose;protest;disapprove=disapprove of|approve
觀察|observe;notice;monitor=監測;witness=目睹
過時的|obsolete=已被淘汰;outdated;out-of-date|modern
固執的、頑固的|obstinate;stubborn;persistent=堅持不懈|flexible
佔據|occupy;inhabit;seize
發生|occur;happen;arise;emerge
冒犯|offend;insult;violate
不祥的|ominous;threatening;sinister|promising
省略|omit;exclude;skip=跳過|include
操作|operate;function;manipulate;run
壓迫|oppress;suppress=鎮壓、壓抑;persecute=迫害|liberate
樂觀的|optimistic;hopeful;positive|pessimistic
原本的|original=原本的;initial;primary|final
源頭、起源|origin;source;root;beginning
爆發、爆炸|outbreak=爆發（疾病、戰爭）;eruption=火山爆發;explosion=爆炸;blast=爆炸、強風;burst=爆裂
大綱|outline;summary=摘要;sketch=草圖、概述
觀點、立場、態度|outlook;perspective;viewpoint;standpoint;attitude;stance=立場;position;posture
壓倒性的|overwhelming;overpowering
矛盾|paradox=看似矛盾的道理;contradiction;irony=諷刺|consistency
癱瘓|paralyze;disable;cripple=使殘障、重創
參與|participate=participate in;engage=engage in;involve
特別的|particular;specific;special|general
熱情的、熱心的|passionate;enthusiastic;fervent;zealous;eager|indifferent,apathetic
忍耐|patience;tolerance;endurance=耐力|impatience
停頓、休息|pause;break;recess=下課、休會|continue
滲透|penetrate;pierce=刺穿;permeate=瀰漫
察覺|perceive;detect;notice;sense=感覺到|overlook
允許|permit;allow;authorize;license|forbid,prohibit
堅持不懈的|persistent;tenacious=緊抓不放;determined
悲觀的|pessimistic;gloomy;negative|optimistic
現象|phenomenon;occurrence;event
虔誠的、宗教的、靈性的|pious=虔誠;devout;religious;spiritual=心靈的;sacred=神聖的
可憐、同情|pity;sympathy;mercy
可能的|plausible=聽起來合理;possible;likely;potential=潛在的;probable=很可能;feasible=做得到;prospective=未來可能的;liable=liable to V 容易…;prone=prone to;apt=apt to V 易於|unlikely
愉快的|pleasant;enjoyable;delightful;agreeable|unpleasant
豐富、大量|plenty;abundance;wealth|shortage
污染|pollute;contaminate=污染水、食物|purify
受歡迎的|popular;prevalent=流行的|unpopular
擁有|possess;own=擁有;hold=持有|lack
姿勢|posture=坐姿、儀態;pose=擺的姿勢;gesture=手勢;position
貧窮|poverty;hardship|wealth
實際的|practical;realistic;pragmatic=務實;functional=實用|impractical
珍貴的|precious;valuable;priceless;invaluable|worthless
前任、先驅|predecessor=前任;pioneer=先驅;ancestor=祖先|successor
偏好|prefer;favor
懷孕的|pregnant;expectant
準備|prepare;arrange=安排
聲望、名聲|prestige;reputation=名聲;fame;status;honor|disgrace
假裝|pretend;disguise;fake
防止、避免、阻止|prevent=prevent A from;avoid;deter=使打消念頭;prohibit;avert=防止（災難）發生;hinder=阻礙;stem=遏止|allow
驕傲|pride;dignity=尊嚴;arrogance|humility
原始的|primitive;ancient;crude=粗糙原始|advanced
優先|priority;precedence=優先地位
特權|privilege;advantage;right
過程、程序|procedure;process;method
產生|produce;generate;yield
職業|profession=專業工作;occupation=職業（填表用語）;career=一生的事業;vocation=天職、使命感;employment=受雇工作;trade=手藝行業
利潤|profit;gain;benefit;revenue=營收|loss
深刻的|profound;deep;intense|superficial,shallow
禁止|prohibit;forbid;ban;outlaw=立法禁止|permit
顯著的|prominent;noticeable;conspicuous;outstanding|obscure
有前途的|promising;hopeful;bright|hopeless
提升|promote;advance;boost;upgrade|demote
財產|property;possession;asset;estate=地產;belongings=隨身物品
提議、推薦、建議|propose;suggest;recommend=推薦;advocate;advise|withdraw
比例、比率|proportion;ratio;percentage;rate
起訴|prosecute;sue=提告|defend
繁榮的|prosperous;thriving;flourishing|declining
抗議|protest;object;demonstrate=示威
激起、挑釁、喚起|provoke=激起反應、怒氣;arouse=引起興趣、懷疑;trigger=觸發;incite=煽動;evoke=喚起記憶、情感;induce=誘發;awaken=喚醒;incur=招來壞結果|soothe
出版、公開、發布|publish;issue=發布聲明;release=發行、發布;deliver=發表演說;broadcast
處罰|punish;penalize=判罰;discipline=懲戒|reward
購買|purchase;buy;acquire|sell
純粹的|pure;genuine;sheer=完全的（放名詞前）|impure
追求|pursue;seek;chase=追趕;follow
難題|puzzle;riddle=謎語;dilemma=兩難;problem|solution
激進的|radical;extreme;revolutionary|conservative
隨機的|random;arbitrary;accidental|systematic
快速的|rapid;swift;prompt;speedy;hasty=倉促;fast|slow
反應|react;respond=respond to;response;reaction;feedback=回饋意見
真實的|realistic;practical;factual|unrealistic
叛亂|rebellion;revolt;uprising;riot=暴動
最近的|recent;latest;current
魯莽的|reckless;rash;careless|cautious
認得|recognize;identify;acknowledge
和解、調和|reconcile;settle=解決;compromise=妥協|quarrel
恢復|recover;restore=修復原狀;regain=重新得到;heal|lose
反映|reflect;mirror;reveal
難民|refugee;exile=流亡者
拒絕|refuse;reject;decline=婉拒;deny|accept
後悔|regret;repent;remorse=名詞：悔恨
管制、規則|regulate;control;govern
加強|reinforce;strengthen;fortify=強化防禦|weaken
釋放|release;liberate=解放;discharge=釋放、排放;free;emancipate=解放（奴隸）;exempt=免除;loose|capture
相關的|relevant;related=有關的 related to;pertinent=切題|irrelevant
可靠的|reliable;dependable;trustworthy|unreliable
減輕、放鬆、緩和|relieve;ease=減輕;alleviate;soothe=安撫;soften=變柔和;moderate=緩和|aggravate
不情願的|reluctant;unwilling;hesitant|willing,eager
剩下|remain;stay;linger=徘徊不去|leave
非凡的、顯著的|remarkable;notable;striking;outstanding|ordinary
補救、治療|remedy;cure;treatment;solution;therapy=療法;healing=療癒
遙遠的|remote=偏遠;distant;faraway|nearby
更新|renew;update;renovate=翻修;restore
修理|repair;mend;fix;renovate|damage
重複|repeat;duplicate=複製;echo
代替|replace;substitute
代表|represent;symbolize=象徵;stand
要求、請求、請願|request=請求;appeal=呼籲、上訴;plea=懇求;petition=請願;application=申請
營救、援救|rescue=營救;save;salvage=搶救（船、財物）;deliver=解救
類似|resemble;similar;alike
怨恨|resent;envy;begrudge
保留|reserve;retain;withhold=扣留、不給
抗拒|resist;oppose;withstand;defy|submit,yield
決心、解決|resolve;settle;determine;solve
回應|respond;reply;react|ignore
負責的|responsible=responsible for;accountable=要負起說明責任;liable=法律上負責|irresponsible
恢復、修復|restore;repair;recover;revive=復活、復興
退休、撤退|retreat;withdraw|advance
報復|revenge;retaliation;vengeance|forgiveness
修訂|revise;edit=編輯;amend=修正法律;modify
復興|revive;renew;restore
革命性的、徹底的|revolutionary;radical;innovative
嚴格死板的|rigid;stiff=僵硬;inflexible;strict|flexible
儀式|ritual;ceremony=典禮;rite
強健的|robust=強壯結實;sturdy=結實耐用;vigorous;strong;muscular=肌肉發達;fit;tough;athletic=運動型的|frail
腐爛的|rotten;decayed|fresh
謠言|rumor;gossip=八卦|fact
鄉村的|rural;rustic=鄉村風的|urban
神聖的|sacred;holy;divine=神的
犧牲|sacrifice;surrender
安全|safety;security=保全、安全感|danger
諷刺的|sarcastic;ironic
滿足|satisfy;fulfill;gratify;please|disappoint
稀少的|scarce;rare;insufficient|abundant
懷疑的|skeptical;suspicious;doubtful;cynical=憤世嫉俗|convinced
範圍|scope;range;extent=程度範圍;domain=領域;spectrum=範圍、光譜;boundary;radius=半徑;sphere=領域、球體;margin=邊緣、差距;coverage=涵蓋範圍;reach
尖叫|scream;shriek=尖聲叫;yell=大喊;shout
隱居、偏僻的|secluded;isolated;remote
秘密的|secret;confidential;private;covert=暗中的|public
安全的|secure;safe;protected|insecure
選擇|select;choose;pick;opt=opt for
自私的|selfish;greedy|selfless,generous
敏感的|sensitive;delicate;vulnerable=易受傷害|insensitive
明智的|sensible;wise;prudent;reasonable|foolish
順序、連續|sequence;series=系列;succession=接連;order
嚴重的|serious;severe;grave=嚴肅重大;critical=危急|trivial
僕人的、奴隸|slave;servant
破碎、裂開、破裂|shatter=碎成片;smash;crush=壓碎;crack=裂開;fracture=骨折;split=裂開;burst=爆裂;snap=啪地折斷;break
避難所|shelter;refuge;sanctuary=庇護所、保護區
羞怯的|shy;timid;bashful;reserved=內斂|outgoing
視力、景象|sight;vision=視力、願景;view
標誌、徵兆、症狀|sign;symptom=症狀;signal;omen=預兆;indication
重大的、意義重大|significant;important;meaningful;momentous=重大歷史性的|insignificant
沉默的、啞的|silent;mute=無聲的;speechless=說不出話;dumb=啞的、笨的;hoarse=沙啞的（聲音）|noisy
相似的|similar;alike;comparable=可相比的|different
同時的|simultaneous;concurrent
真誠的|sincere;genuine;earnest=認真誠懇;heartfelt|insincere
技巧|skill;technique;expertise=專業知識
滑、滑動|slide;slip=滑倒;glide=滑行、滑翔;coast=不費力滑行;skid=打滑
輕微的|slight;minor;subtle=細微難察覺;faint=微弱|considerable
懶散、閒置的|idle;lazy;inactive|busy
社交的、外向的|sociable;outgoing;friendly
解決|solve;settle;resolve;tackle
精密的、老練的|sophisticated;complex;advanced;refined|naive
酸痛的|sore;painful;aching
特定的、明確的|specific;particular;precise;definite;explicit=明確說出;clear-cut=清楚分明;straightforward;plain|vague
推測|speculate;guess;presume
精神、靈魂|spirit;soul;ghost
破壞、寵壞|spoil;ruin;indulge=放縱
自發的|spontaneous;voluntary;impulsive|planned
蔓延|spread;expand;circulate=流通;extend
穩定的|stable;steady;secure;balanced=平衡的|unstable
標準的|standard;typical;normal
典型的|typical;characteristic;representative;classic=經典的;symbolic=象徵的|unusual
挨餓|starve;famish;hunger
陳述|state;declare;assert;express
陡峭的|steep;sheer|gradual
刺激|stimulate;arouse;provoke;motivate|discourage
奇怪的、陌生的|strange;odd;peculiar;unusual|familiar
策略|strategy=整體長期;tactic=具體手段;scheme=計謀;policy=政策
努力奮鬥|strive;struggle;endeavor
順從、提交、屈服|submit;yield;surrender;succumb=敗給|resist
主觀的|subjective;personal;biased|objective
隨後的|subsequent;following|previous
物質|substance;material;matter
微妙的|subtle;delicate;faint|obvious
成功|succeed;accomplish;prosper|fail
受苦、經歷|suffer;endure;undergo=經歷;experience
勒、窒息|suffocate=悶死;choke=噎住、掐;smother=悶住;strangle=勒死
摘要|summary;outline;abstract;digest=文摘
膚淺的|superficial;shallow|profound
優越的|superior;exceptional;supreme=至高的|inferior
迷信的|superstition;myth
供應|supply;provide;furnish;equip|demand
支持|support;uphold=維護;sustain;back|oppose
鎮壓、抑制|suppress=壓下去;restrain=克制;inhibit=抑制作用;curb=控制住（壞事）;refrain=克制不做 refrain from|encourage
至高的|supreme;ultimate=最終極的;dominant
包圍、圍住|surround=環繞;enclose=圍起來;encircle=包圍一圈;besiege=圍攻;fence=用籬笆圍
存活|survive;endure;outlive=活得比…久|perish
可疑的、陰涼的|suspicious=可疑的;doubtful;questionable=有問題的;dubious=靠不住的;shady=陰涼、可疑|trustworthy
維持、支撐|sustain;maintain;support;prolong
象徵|symbol;token=表徵、代幣;emblem=徽章
系統化的|systematic;organized;methodical|random
禁忌|taboo;prohibition
機智、圓滑|tactful;diplomatic;considerate|tactless
才華|talent;gift;genius;flair=天分
脾氣|temper;mood;temperament=氣質、性情
暫時的|temporary;provisional|permanent
誘惑、引誘、誘使|tempt=使心動;lure=用好處引誘;entice=吸引去做;seduce=誘惑;induce=誘使、說動;coax=哄勸
緊張的|tense;nervous;anxious;stressful|relaxed
領土|territory;region;domain
恐怖|terror;horror;dread=懼怕;fear
威脅|threaten;menace;intimidate;endanger=危及
整齊的|tidy;neat;orderly;trim=修整齊的;systematic=有系統;organized|messy
極小的|tiny;minute;microscopic=要用顯微鏡看|enormous
折磨|torture;torment;agony
堅韌的|tough;durable;sturdy;resilient=恢復力強|fragile
有毒的|toxic;poisonous=有毒的;venomous=毒蛇、毒蟲;deadly|harmless
叛徒|traitor;betrayer|patriot
交易|transaction;deal;trade
過渡|transition;shift;change
透明的|transparent;clear;see-through|opaque
陷阱|trap;snare;pitfall=潛在的危險
寶藏|treasure;wealth;fortune
對待|treat;handle;deal
顫抖|tremble;shiver=冷到發抖;shudder=害怕發抖;quiver;vibrate=震動;quake=劇烈震動;shake;throb=抽痛、跳動
瑣碎的|trivial;insignificant;petty;minor|crucial
麻煩的|troublesome;annoying=惱人的;difficult
信任|trust;confidence;faith;reliance|distrust
騷亂|turmoil;chaos;unrest=社會動盪|tranquility
終極的|ultimate;final;supreme|initial
無法忍受的|unbearable;intolerable|tolerable
破壞、暗中削弱|undermine;weaken;sabotage=蓄意破壞|strengthen
獨特的|unique;distinctive=有特色;exclusive|common
團結|unity;solidarity|division
升級|upgrade;improve;enhance|downgrade
催促|urge;encourage;press
緊急的|urgent;pressing;critical|unimportant
有用的|useful;practical;handy=方便好用;beneficial|useless
空的|vacant;empty;blank=空白;hollow=中空|occupied
模糊的|vague;obscure;ambiguous=有兩種解釋;unclear;blurred=影像模糊;dim=昏暗看不清;foggy=霧濛濛;faint;hazy=朦朧;indistinct=不清楚|definite
徒勞的|vain;futile;useless;fruitless|productive
有效力的|valid;legitimate;effective|invalid
有價值的|valuable;precious;worthwhile=值得花時間|worthless
多變的|variable;changeable;unstable;inconsistent=前後不一|constant
廣大的|vast;extensive;immense;spacious=寬敞|narrow
交通工具|vehicle;transportation
多才多藝的|versatile;talented;flexible
受害者|victim;casualty=傷亡者;sufferer|survivor
充滿活力的|vigorous;energetic;robust;vibrant=充滿生氣|feeble
違反|violate;breach=違約;offend;infringe=侵犯權利|obey
暴力的|violent;brutal;fierce;aggressive|gentle
美德|virtue;goodness=善良;morality|vice
看得見的|visible;noticeable;apparent|invisible
生動的|vivid;lively;graphic=描述逼真;colorful|dull
自願的|voluntary;willing;spontaneous|compulsory
易受傷害的|vulnerable;fragile;defenseless;susceptible=susceptible to|invulnerable
浪費|waste;squander=揮霍|conserve
虛弱的|weak;feeble;frail;fragile|robust
武器|weapon;arms;ammunition=彈藥
福利|welfare;well-being=身心健康、安樂;benefit
奇妙的|wonderful;marvelous;fabulous;fantastic|awful
值得的|worthwhile;valuable;rewarding=有收穫的|worthless
皺紋、皺|wrinkle;crease=摺痕
黃昏|twilight=日落後微光;dusk=天快黑
黎明|dawn;daybreak;sunrise|dusk
暴風雨|storm;hurricane=大西洋颶風;typhoon=太平洋颱風;tornado=龍捲風;blizzard=暴風雪
小溪、河流|stream;brook;creek
小屋、牲畜棚、居所|cottage=鄉間小屋;cabin=小木屋;hut=小屋;lodge=山林小屋;barn=穀倉;stable=馬廄;shed=棚子;villa=別墅;tent=帳篷
走路方式|stroll=散步;wander=漫步;march=行軍;stride=大步走;stagger=搖晃走;limp=跛行;creep=躡手躡腳;tiptoe=踮腳走;trudge=拖著步走;pace=踱步;stumble=踉蹌;tread=踩、踏
拿、抓|grab=一把抓;grasp=握緊;seize;snatch=搶走;clutch=緊抓;grip=握牢;cling=緊抱不放 cling to;clasp=雙手緊握、扣住;hug=緊抱|release
丟、拋|toss;hurl=猛力丟;fling;cast=投、擲
哭泣|weep;sob=啜泣;wail=嚎啕;whine=哀哀叫
笑|grin=露齒笑;chuckle=輕聲笑;giggle=咯咯笑;smirk=得意冷笑
說話方式、口吃、說話不清|whisper;murmur=低語;mutter=低聲嘀咕;mumble=咕噥;stammer=結巴;stutter=口吃
看、偷看、窺視|glance=瞄一眼;gaze=凝視;stare=瞪著看;glimpse=瞥見;peer=瞇眼仔細看;peep=窺視;peek=偷看;spy=監視
發光、閃爍|glow=持續微光;sparkle=閃亮;glitter;twinkle=星星一閃一閃;gleam=反光;flash;blink=閃、眨眼;shine=發光;blaze=熊熊燃燒;shimmer=微微閃動;dazzle=刺眼、使眼花;flicker=忽明忽暗
跳|leap;bounce=彈跳;hop=單腳跳;spring;bound=大步跳;skip=蹦跳、略過;jump;plunge=跳入水中;vault=撐跳
拉、拖|drag=拖著走;haul=用力拖運;tug=猛拉;tow=拖吊
打、擊|strike;slap=打巴掌;punch=用拳頭;pound=連續重擊;smack=用手掌打;smash=打碎、猛擊;slam=砰地甩;whip=鞭打;lash=抽打;bang=猛敲;tap=輕拍;pat=輕拍（友善）
小顆、一點點|particle=微粒;grain=穀粒、一粒;trace=微量痕跡;scrap=小碎片
一群|swarm=一群昆蟲;flock=一群鳥、羊;herd=一群牛;pack=一群狼;mob=暴民
然而、不過|nevertheless;nonetheless;however;yet
此外|moreover;furthermore;besides;additionally;further;also;plus
因此|hence;therefore;thus;consequently;accordingly=照著（情況）;thereby=藉此、因而;so
儘管|despite;notwithstanding;although=接子句;spite=in spite of
相反地|conversely;contrary=on the contrary;whereas=然而（對比）;opposite
同樣地|likewise;similarly
同時|meanwhile;simultaneously
主要、大多|mostly;largely;mainly;chiefly
永遠|forever;permanently;eternally
之前|prior=prior to;beforehand=事先;previously;formerly=以前（現在不是）
科學家、研究人員、學者|researcher;scholar=學者;expert;academic=學者;specialist=專科醫生、專家;consultant=顧問;veteran
地點|location;site=場址;spot;venue=活動場地
證據|evidence;proof=確定的證明;testimony=證詞
建築物、結構|structure;framework=架構;construction;architecture=建築學、風格
警告|warn;alert=提醒警覺;caution
放鬆|relax;unwind=紓壓;loosen
預算、資金|budget;fund=專款;finance=財務;capital=資本;grant=補助款
毒品、藥物|medication;drug;medicine;remedy;antibiotic=抗生素
疲勞|fatigue;exhaustion;weariness
委員會|committee;council=議會;commission;board=董事會
強度、力量|strength;intensity;force;might
味道|flavor;taste;odor=（多指難聞）氣味;scent=淡香、氣味
設計師、建築師|architect;designer
獨創性|creativity;imagination;originality;ingenuity=巧思
重量級、紀念物|monument;memorial;landmark=地標;statue=雕像
教育、訓練|educate;instruct;coach;train;enlighten=啟發;drill=反覆操練;discipline=訓練紀律
顧客、觀眾|viewer;spectator;audience;onlooker=旁觀者
旅客|passenger;tourist;traveler;commuter=通勤者;pedestrian=行人
路線、小路、軌跡|route=路線;path;course;track=軌道;trail=小徑、足跡;footprint=腳印
提案|proposal;suggestion;recommendation
建議、忠告|counsel;advice;guidance
獎賞、成就|accomplishment;achievement;feat=壯舉
典禮|ceremony;ritual;festival
原因、理由|motive;reason;cause
目的地|destination;goal;target
慈善|charity;philanthropy=慈善事業;donation
遺產|heritage=文化遺產;legacy=留給後世;inheritance=繼承的財產
文明、文化|civilization;culture
志工|volunteer;recruit=新兵、新成員
手術|surgery;operation
診斷|diagnosis;diagnose=動詞
傳染的|contagious;infectious
流行病|epidemic;plague=瘟疫;outbreak
運動員|athlete;contestant=參賽者;competitor
科技的|technological;technical=技術上的;scientific
口味重的、辣的|spicy;pungent=刺鼻
財務的|financial;economic;monetary=貨幣的;fiscal=財政的
心理的|mental;psychological;emotional
身體的|physical;bodily
學術的|academic;scholarly;educational
政治人物|politician;statesman=政治家（褒義）
主管|executive;administrator=行政人員;manager;supervisor=監督者
創辦人|founder;pioneer;originator
公司|corporation=大型公司;enterprise=企業;firm=事務所、公司;agency=代辦機構
合約、協議|contract;agreement;treaty=國家間條約;pact=協定
債務|debt;loan;mortgage=房貸
保險、保障|insurance;protection
飲食|diet;nutrition=營養;cuisine=料理風格
飲料|beverage;drink;liquor=烈酒
衣服|garment;clothing;apparel;costume=戲服;outfit=整套穿搭
布料|fabric;cloth;textile=紡織品
皮、殼|shell;crust=麵包皮、地殼;peel=果皮
墳墓|grave;tomb;cemetery=墓園
葬禮|funeral;burial=埋葬
垃圾|garbage;trash;rubbish;litter=亂丟的垃圾;waste;refuse=廢棄物;junk=無用的東西;debris=殘骸碎片;scrap=碎屑、廢料
灰塵、污垢、地面|dirt;dust;filth=髒污;mud=泥巴;soil=土壤;earth;clay=黏土;ground
毀滅、絕種|extinction;destruction;ruin
洪水|flood;tsunami=海嘯;torrent=急流
乾旱|drought;famine=饑荒
氣候變遷、天災|earthquake;landslide=山崩;avalanche=雪崩;eruption
生物|organism;creature;species=物種（單複同形）
棲息地|habitat;environment;surroundings
農業|agriculture;farming;cultivation
原住民的|indigenous;aboriginal;native;tribal=部落的
種族的|ethnic;racial;tribal
殖民地、領土|colony;territory;province=省
皇帝、統治者|emperor;monarch=君主;ruler;dictator=獨裁者;tyrant=暴君
貴族的、高尚的|noble;aristocratic;honorable
軍人、戰士|warrior;soldier;veteran=退役軍人;troop=軍隊
戰役|battle;combat;warfare;conflict
叛亂者|rebel;revolutionary;traitor=叛徒
炸彈、爆裂物|bomb;explosive;missile=飛彈;grenade=手榴彈
坐牢、扣留、拘留|imprison=監禁;confine=關在;detain=拘留;jail;withhold=扣住不給;custody=拘留（名詞）|release
證人|witness;observer
法律的、司法的|judicial;legal;lawful
裁決|verdict=陪審團裁決;sentence=判刑;judgment
兇手|murderer;assassin=刺客;killer
小偷|thief;burglar=闖空門;robber;pickpocket=扒手
監視、間諜|spy;monitor=監測;detective=偵探
出現在前面的、先前的|previous;former=前任的;preceding;prior
官方的|official;formal;authorized
漂浮、下沉|float;drift=漂流;sink=下沉（相反）
融化、溶解|melt;dissolve=溶解;thaw=解凍;fuse=熔合|freeze
擠壓|squeeze;squash=壓扁;compress=壓縮;crush
彎曲|bend;curve;twist=扭轉;bow=鞠躬
綁、束縛|bind;tie;fasten;bond=黏合、情感連結
包裝|wrap;pack;package
摺、捲|fold;roll;curl=捲曲
雕刻|carve;engrave=刻字;sculpture=雕塑
建立連結、溝通|contact;link;connect
潛伏、埋伏|lurk;ambush=埋伏突擊
指導、引導|guide;steer=駕駛、引導;navigate=導航;direct
通勤、往返|commute;shuttle=穿梭、接駁
衝|rush;dash=猛衝;hasten;hurry
跌倒|tumble;stumble=絆到;trip=絆倒;slip
呼吸|breathe;inhale=吸氣;exhale=吐氣;gasp=喘氣
咀嚼、吃、吞|chew=嚼;bite;swallow=吞下;gulp=大口吞;devour=狼吞虎嚥;gobble=大口快吃;nibble=小口啃;consume=吃喝（正式）
清潔、刷洗|cleanse;purify=淨化;rinse=用水沖;scrub=用力刷;wipe=擦;sweep=掃
翻譯、改編|translate;interpret;adapt=改編
證明…有理|justify;excuse;defend
宣傳|advertise;promote;publicize=公開宣傳
引用|quote;cite;mention
發誓|swear;vow;pledge
祈禱|pray;worship
贊助人|sponsor;patron=贊助人、老主顧;donor=捐贈者
額外的、多餘的|additional;extra;spare=備用的;surplus=過剩的;superfluous=多餘;redundant=重複多餘、被裁員;excess=過量的|necessary
絕對的|absolute;complete;utter;total|relative
整體的|overall;general;comprehensive
有影響力的|influential;powerful;prominent
教育性的、能說服人的|persuasive;convincing;compelling=極有說服力
能取得的|accessible;available=可用的、有空的;approachable=平易近人|inaccessible
可攜帶的、可移動的|portable=可攜帶;mobile=能移動的;movable;flexible|stationary
冒險的|risky;dangerous;hazardous;perilous|safe
有抱負的|ambitious;aspiring;determined
競爭激烈的|competitive;aggressive;fierce
民主|democracy;republic=共和國
首都的、都會的|metropolitan;urban;cosmopolitan=國際化的
熱帶的|tropical;polar=極地的（相反）
有機的|organic;natural
寒冷的|chilly;freezing;icy;frosty
濕氣|moisture;humidity
赤裸的|bare;naked;nude
緊的|tight;firm;stiff
固體的|solid;firm;hard|liquid
黏的|sticky;adhesive=有黏性的
週年|anniversary;centennial=百年紀念
時代|era;age;epoch=新紀元;period;decade=十年
間隔、差距|gap;interval=間隔時間;distance
層|layer;level
規模|scale;extent;magnitude=震度、重要性;dimension=面向、尺寸
總數|sum;total;amount;quantity
紋理、圖案|texture;pattern;design
順從的態度、心態|mentality;attitude;mindset
上升、攀升|ascend=往上升（正式）;soar=飆升;mount=逐漸升高;climb;rise|descend
下降|descend=往下走、降落;dip=小幅下跌;plunge=暴跌;slump=業績、經濟驟降;decline=逐漸減少|ascend
考慮、沉思|contemplate=長時間思考、打算;ponder=仔細衡量;meditate=靜心冥想;muse=若有所思;reflect=回想反省 reflect on;deliberate=慎重商議
支配、佔上風|prevail=最後勝出、盛行;reign=統治;dominate=主宰;overwhelm=壓倒
信任、依賴|rely=依靠 rely on;trust;depend=depend on;credit=相信、歸功
修剪、剪|trim=修整齊;clip=剪短、夾;shear=剪羊毛;prune=修剪枝葉
修復|rehabilitate=使康復、重建;restore=恢復原狀;repair;renovate=翻新房屋
值得|deserve=應得;merit=值得（正式）;earn=靠努力贏得
流動、溢出|overflow=滿到溢出;spill=不小心灑出;leak=漏出;flood=淹沒;pour=倒、傾瀉
傾斜|slope=地面有坡度;tilt=歪向一邊;lean=靠著、傾身;incline=傾斜、傾向
償還|repay=還錢、報答;compensate=賠償損失;reimburse=報銷費用;refund=退款
免除|exempt=免除義務 exempt from;excuse=准許不做;dispense=dispense with 省去;rid=使擺脫 rid of
凋謝、枯萎|wither=枯萎;fade=褪色、漸弱;decay=腐爛;perish=死亡、毀滅;shrivel=乾縮|bloom,flourish
分配|allocate=撥出資源、預算;assign=指派任務;distribute=分發;dispense=配發（藥、物資）;ration=定量配給
刺、刺痛|sting=叮、刺痛;stab=用刀刺;pierce=刺穿;prick=扎一下;thrust=猛刺、猛推
加劇|intensify=變更強烈;heighten=情緒、氣氛升高;deepen=加深;aggravate=使惡化;escalate=衝突升級|alleviate
區分|distinguish=distinguish A from B;differentiate=differentiate between;discriminate=分辨；歧視;separate
危及、危害|endanger=使陷入危險;threaten=威脅;jeopardize=危及前途、安全;expose=暴露在 expose to|protect
原諒|forgive=從心裡原諒;pardon=赦免;excuse=原諒小錯;overlook=不計較|punish
取回、收回|retrieve=取回、檢索;recover=找回;reclaim=要回;regain=重新獲得;recall=召回
取消|cancel;undo=復原、解開;revoke=撤銷執照、權利;withdraw=撤回;call=call off 取消
召集|summon=傳喚、召見;convene=召開會議;assemble=集合;rally=號召支持者
吸、吸入|suck=吸吮;inhale=吸氣;absorb=吸收水分;soak=浸泡;sip=小口喝
呻吟、嘆氣|groan=痛苦、失望地呻吟;moan=呻吟、抱怨;sigh=嘆氣;whine=哀哀叫;grumble=嘀咕抱怨
吼叫|roar=獅吼、轟鳴;growl=狗低吼;howl=狼嚎;bark=狗吠;yell=大叫;exclaim=驚呼
困擾、騷擾|harass=反覆騷擾;plague=長期困擾;pester=一直煩;disturb=打擾;annoy=使人煩;bother
堆、堆積|pile=一堆（亂的）;stack=一疊（整齊的）;heap=一大堆;accumulate=慢慢累積;mound=小土堆
通知|inform=inform 人 of;notify=正式通知;alert=提醒有危險;announce=公開宣布;remind=提醒 remind 人 of
放大、擴大|amplify=放大聲音、訊號;magnify=放大影像;enlarge=變大（照片、範圍）;widen=變寬;swell=腫脹、膨脹;inflate=充氣、通膨|shrink
縮小、縮短|shrink=縮水、縮小;shorten=變短;condense=濃縮;contract=收縮;compress=壓縮;abbreviate=縮寫|expand,lengthen
壓縮、擠壓|condense=濃縮;compact=壓緊;cram=硬塞進;press
安排|arrange;schedule=排時間;organize=籌辦;coordinate=協調
寬恕、赦免|pardon;forgive;mercy=寬恕（名詞）
屠殺|slaughter=大規模屠殺、屠宰;massacre=大屠殺;butcher=殘殺、屠宰;assassinate=暗殺
巡邏、監視|patrol=巡邏;scout=偵察;guard=看守;monitor=監測;surveillance=監視（名詞）
延遲、落後|lag=落後 lag behind;delay;linger=逗留不走;detain=耽擱、拘留
弄髒、污染|soil=弄髒;stain=留下污漬;contaminate=污染（有毒、細菌）;pollute=污染環境;foul=弄臭弄髒|purify
張貼|post=張貼公告、貼文;paste=用膠水貼
徘徊|linger=逗留不走;hover=盤旋、徘徊;wander=漫無目的走;loiter=閒晃逗留;roam=到處漫遊
閒逛|wander;roam=漫遊;stroll=悠閒散步;ramble=漫步
從事|engage=engage in;undertake=承擔、著手;pursue=追求、從事;involve=be involved in;practice=執業
輪流、循環|rotate=輪替、自轉;alternate=兩者交替;circulate=循環、流通;cycle
旋轉|spin=快速轉;rotate=繞軸轉;revolve=繞著別的東西轉 revolve around;whirl=急速旋轉;twist=扭轉;swirl=打旋
徵收、強加|impose=impose A on B;levy=徵稅;charge=收費
想像、幻想|fantasy=幻想;fancy=想像、喜愛;visualize=在腦中看到畫面;envision=展望未來
感激、欠|owe=owe A to B;credit=歸功 credit A with B;appreciate;acknowledge=致謝
懸掛|suspend=懸吊、暫停;hang;dangle=垂著晃;sling=吊掛
搖擺、擺動|swing=來回盪;sway=輕輕搖晃;wag=搖尾巴;rock=前後搖;stagger=搖晃走;flap=拍動翅膀
打瞌睡|doze=打盹 doze off;nap=小睡;nod=點頭打瞌睡;slumber=沉睡（文學）
扣除、減去|deduct=從金額扣掉;subtract=數學減法;withhold=扣留不給;minus|add
扭、扭曲|twist=扭轉;distort=扭曲事實、形狀;strain=拉傷;sprain=扭傷關節;wrench=猛扭
撕、扯|tear=撕破;rip=猛力扯破;shred=撕成碎片、切絲;split=裂開
找出位置、追查|locate=找出位置;trace=追查來源;track=追蹤行蹤;detect=偵測出;spot=看到、認出;seek=尋找
承受、承擔|sustain=承受、支撐;undertake=承擔;shoulder=扛起責任;bear;assume=承擔責任
投票、選舉|elect=選出;vote;poll=民調、投票;ballot=選票
鬆開、解開|loosen=弄鬆;undo=解開;release=放開;relax=放鬆;unlock=開鎖|tighten
拉緊、繃緊|tighten=弄緊;strain=拉緊、使勁;brace=繃緊、準備承受;stretch=拉長伸展|loosen
指定、明確說明|specify=明確說明;designate=指派、指定;appoint=任命;state
指導、監督|supervise=監督;instruct=教導、指示;mentor=指導（後輩）;oversee=監管;direct
授予、給予|grant=准許給予;award=頒獎;confer=授予學位;bestow=贈與（正式）;render=給予幫助;present
掌握、精通|master=精通;command=能運用;possess=擁有;control
排出、流掉|drain=排水、耗盡;discharge=排放;emit=排放氣體、光;release;leak=漏
排列|align=對齊;arrange;rank=依等級排;organize
掠過、快速看過、瀏覽|skim=略讀抓重點;browse=隨意瀏覽;scan=掃讀找資訊;glance=瞄一眼;scroll=滑頁面;peruse=細讀（正式）
接近|approach;access=取得、進入;near=靠近
推、推動|propel=向前推進;push;shove=粗魯地推;thrust=猛推;drive=驅使;nudge=輕推
推翻|overthrow=推翻政權;overturn=翻倒、推翻判決;topple=使倒塌、下台;upset=打翻
提出|propose=提議;pose=提出問題;raise=提出（話題）;advance=提出理論;submit=提交
提取、取出|extract=提煉、拔出;withdraw=提款;derive=從…得出;retrieve=取回|insert
插入、放入|insert=插入;inject=注射;embed=嵌入;plug=插插頭|extract
損壞|mar=破壞美觀;impair=損害功能;spoil=破壞、寵壞;wreck=毀掉;damage
搶、劫|hijack=劫持（飛機）;snatch=一把搶走;loot=趁亂搶劫;kidnap=綁架;rob;plunder=掠奪
擦傷、刮|scrape=刮、擦傷;scratch=抓、刮痕;graze=輕擦破皮;scar=留疤;bruise=瘀青
猶豫、遲疑|falter=聲音、腳步遲疑;pause;waver=搖擺不定
支撐|prop=撐住;brace=支撐加固;uphold=維護原則;sustain;bolster=增強、支持
收割、採集|gather;reap=收割、得到成果;pluck=摘;pick
改善、修補|amend=修改法律;refine=改良得更精緻;remedy=補救;enhance;reform=改革制度;upgrade=升級|worsen
轉變、轉換|switch=切換;shift=改變方向、重點;transform=徹底改變;convert=轉換用途、信仰;alter=小改;mutate=突變
敘述|narrate=敘述故事;recite=背誦;recount=詳細講述;relate=講述;describe
散發、發出|emit=散發光、氣體;radiate=輻射、散發;release;shed=散發光、脫落;exude=散發（氣質）
敲打|hammer=用錘子敲;pound=重擊;beat;knock;bang=砰地敲;tap=輕敲;batter=連續猛擊
旅行|travel;tour=巡迴參觀;voyage=航海;expedition=考察遠征;excursion=短途遊覽;pilgrimage=朝聖
欺負、折磨|bully=霸凌;torment=折磨;torture=酷刑折磨;abuse=虐待;harass=騷擾;persecute=迫害
死亡|perish=喪生（災難）;expire=到期、去世;die;decease=死亡（法律）|survive
氣餒、沮喪|dismay=使驚慌失望;discourage=使洩氣;depress=使憂鬱;frustrate=使受挫|encourage
沉、淹|sink=下沉;drown=溺死;submerge=淹沒水中;flood;overwhelm=淹沒、壓倒|float
沉迷|indulge=indulge in 沉溺;addict=be addicted to;obsess=be obsessed with;immerse=be immersed in 沉浸
沸騰、煮|boil=煮沸;simmer=小火慢燉;steam=蒸;stew=燉;roast=烤肉;grill=架上烤;bake=烘焙;broil=高溫火烤
流行、盛行|prevail=盛行;prevalent=普遍的;widespread;fashion
照亮、發亮|illuminate=照亮;lighten=變亮、減輕;highlight=突顯;brighten=變明亮|darken
燃燒|blaze=熊熊燃燒;kindle=點燃、激起;ignite=點火;scorch=燒焦;burn|extinguish
爬|creep=躡手躡腳移動;crawl=爬行;scramble=手腳並用爬、爭搶;climb
激增|surge=激增;boom=蓬勃、暴漲;soar=飆升;explode=爆炸性增加;skyrocket=暴漲|plunge
激勵、激起|spur=激勵、促使;ignite=點燃、引發;excite=使興奮;stir=激起情緒;animate=使有活力;kindle=激起
生產、繁殖|breed=繁殖、飼養;reproduce=生育、複製;multiply=大量繁殖
產生、造成|cause;generate=產生電、收入;induce=引發;incur=招致;create;bring=bring about
登記、註冊|register=登記;enroll=入學、報名 enroll in;enlist=入伍;subscribe=訂閱
發動、發起|launch=推出、發動;spark=引發;initiate;wage=發動戰爭 wage war;trigger
眨眼|blink=不自覺眨眼;wink=故意單眼眨
突出、表現好|excel=excel in;stand;dominate=壓倒性領先;distinguish=distinguish oneself 使出名
租|rent;lease=簽約租賃;hire=租用、雇用;charter=包車、包機
移動、轉移|shift=移動、轉變;transfer=轉移、調職;relocate=搬遷;displace=迫使離開;migrate=遷徙;remove
稱讚、讚美|acclaim=公開大力讚揚;admire=欣賞;applaud=鼓掌、讚許;commend=表揚;flatter=奉承|criticize
精煉、淨化|refine=精煉、改良;purify=淨化;filter=過濾;cleanse=清潔淨化|pollute
糾纏|entangle=纏住;tangle=打結纏在一起;knot=打結
結婚|marry;wed=結婚（書面）|divorce
聚集|cluster=聚成一小群;flock=成群湧向;rally=集結;crowd;gather;assemble
組織在一起、聯合|ally=結盟;unify=統一;unite=團結;coordinate=協調;merge=合併|divide
編輯、彙整|edit;compile=彙編資料;revise=修訂;draft=草擬
縫、織|sew=縫;stitch=一針一線縫;knit=編織毛線;weave=織布、編
維持、養活|nourish=提供營養;foster=培養、寄養;rear=養育;nurture=養育、栽培;raise|neglect
航行、駕駛|navigate=導航、航行;sail=航行;steer=掌舵;pilot=駕駛飛機;cruise=巡航
融合|fuse=熔合、結合;merge=合併;blend=混合;integrate=整合;incorporate=納入 incorporate A into B
表示、表明|manifest=清楚顯現;indicate;demonstrate=證明、示範;exhibit=展現;convey=傳達;signal=示意
補充|supplement=額外補充;complement=相輔相成;replenish=補滿;refill=再裝滿
解散|dismiss=解散、解雇;dissolve=解散（組織）;disperse=驅散（人群）|assemble
解僱|dismiss=解雇;fire=開除（口語）;discharge=解職、出院;sack=炒魷魚（英）|hire,employ
規定|prescribe=規定、開處方;stipulate=明文規定;dictate=強制規定;specify=明確要求;regulate
計劃、密謀|plot=密謀;conspire=共謀;scheme=策劃（多為壞事）;intrigue=密謀;design
設計、制定|formulate=制定政策、想法;devise=想出方法;draft=起草;design;invent
詳細說明|elaborate=詳細說明 elaborate on;detail=詳列;specify;clarify;expand=expand on
誇大|exaggerate=誇大;overstate=說得過頭;boast=自誇;magnify=誇大、放大|understate
認為、視為|deem=認為（正式）;consider;regard=regard A as B;view=view A as B;reckon=認為（口語）;perceive=perceive A as B
調整|tune=調音、微調;regulate=調節;tailor=量身訂做;adapt=使適應;align=調整一致;modify
調查、詢問|inquire=詢問 inquire about;investigate=調查真相;probe=深入追查;query=提出疑問;interrogate=審問
讓步、妥協|compromise=各讓一步;concede=承認、讓步;yield=yield to 屈服;concession=讓步（名詞）
贏得、獲得|capture=奪得、捕捉;acquire;secure;reap=得到好處;win
起源於|originate=originate from;stem=stem from;derive=derive from;arise=arise from
轉向、轉移注意|divert=轉移、改道;distract=使分心;avert=避開、轉移目光;deflect=使偏斜
遊行|march=行進、示威;parade=遊行;procession=隊伍（名詞）;demonstrate=示威
運送|transport=運輸;ship=運送（貨物）;convey=運送、傳達;transfer=轉運;deliver=送達;haul=拖運
鋪、蓋|pave=鋪路;coat=塗上一層;cover;plaster=塗灰泥
雇用|hire;employ;recruit=招募;engage=聘用|dismiss
阻擋、堵住|block;clog=塞住水管;jam=卡住;obstruct;dam=築壩攔水;bar=禁止進入
陪伴|accompany=陪同;escort=護送;company=陪伴（名詞）;companion=同伴
需要|require;need;demand;necessitate=使必要;lack=缺乏
飛、升空|soar=高飛;hover=盤旋;flutter=拍翅、飄動;glide=滑翔;float=飄
驚嚇、恐嚇|scare;terrify;intimidate=威嚇;frighten;daunt=使氣餒;menace=威脅
高興、慶祝|rejoice=歡欣慶祝;delight;celebrate;cheer
吹捧、討好|flatter=奉承;please;charm=迷住;court=討好、追求
冒險|venture=冒險去做;gamble=賭博、冒險;risk;hazard;stake=賭注、利害關係
尋找|seek=尋求;quest=追尋（名詞）;hunt=搜尋;search;pursue
計數、計算|tally=計數;count;compute;calculate
烹調器具切法|chop=剁、砍;slice=切片;dice=切丁;mince=剁碎;grind=磨、絞碎;grate=磨成絲;peel=削皮
磨、壓碎|grind=磨成粉;crush=壓碎;crumble=弄碎;mash=搗成泥;pound=搗
挖|dig;excavate=挖掘遺跡;burrow=打洞;mine=採礦
噴、灑|spray=噴;sprinkle=撒、灑;splash=濺;squirt=噴射;scatter=撒
連貫的、一致的|coherent=前後連貫;consistent=始終一致;uniform;compatible=相容的|inconsistent
不變的、靜止的|stationary=靜止不動;static=靜態的;still;motionless=一動不動;immobile=無法移動|mobile
居中的|intermediate=中級的;medium=中等的;moderate;average
無味的、陳舊的|stale=不新鮮、陳腐;bland=清淡無味;dull;flat=沒氣的（汽水）、平淡;tasteless=沒味道、沒品味|fresh
親切的、仁慈的|gracious=親切有禮;benevolent=仁慈的;charitable;compassionate=有同情心;humane=人道的;kind|cruel
令人敬畏的|awesome=令人驚嘆;formidable=難對付、令人敬畏;imposing=氣勢壯觀
令人欽佩的|admirable=值得欽佩;impressive=令人印象深刻;commendable=值得讚許;respectable=體面的
討厭的、令人不快的|nasty=惡劣、難聞;disgusting=噁心;repulsive=令人作嘔;foul=惡臭;unpleasant;obnoxious=惹人厭|pleasant
倉促的|hasty=倉促;premature=過早的;rash=魯莽
個別的|individual=個別的;separate=分開的;respective=各自的;singular=單一、非凡;particular|collective
共同的、集體的|joint=聯合的;collective=集體的;mutual=互相的;common=共有的;shared|individual
健談的|talkative=愛說話;communicative=善於溝通;eloquent=口才好;chatty=愛聊天|silent
偶然的|occasional=偶爾的;accidental=意外的;casual=偶然、隨便;incidental=附帶的;random|regular
光榮的|glorious=光榮、輝煌;honorable=可敬的;splendid;triumphant=勝利的|disgraceful
光滑的|slippery=濕滑;smooth;sleek=光滑亮麗;polished=磨亮的|rough
內部的|inner=裡面的;interior=室內的;internal=體內、內部;inward=向內的;domestic=國內的|outer,external
公民的、市民的|civic=市民的;civil=公民的、民間的;municipal=市政的;urban
冷淡的|distant=疏遠;aloof=冷漠疏離;chilly=冷淡、寒冷;cold;detached=不帶感情|warm
無情的、嚴酷的|relentless=不停歇、無情;grim=嚴峻;ruthless=冷酷;stern;merciless;heartless=沒良心|merciful
即將發生的|imminent=即將發生（多為壞事）;forthcoming=即將來臨;upcoming=即將到來;pending=懸而未決
不正常的|abnormal=反常;unusual;deviant=偏離常規;eccentric=古怪;extraordinary|normal
口頭的|oral=口頭、口腔的;verbal=言語的;vocal=聲音的、直言的
合成的、人造的|synthetic=人工合成;hybrid=混種的;artificial;compound=複合的|natural
單獨的、唯一的|sole=唯一的;solitary=獨處的;single;lone=孤單的;exclusive=獨有的;only
嚴肅的|solemn=莊嚴;sober=清醒、嚴肅;grave=嚴重;serious;earnest=認真誠懇|humorous
固有的、天生的|inherent=本質固有;innate=天生;instinctive=本能的;intrinsic=內在的;implicit=含蓄、內含的;indigenous=原生的
國內的|domestic=國內的、家庭的;inland=內陸的;internal=內部的;national|foreign
地方的|local;regional=區域的;provincial=省的、狹隘的;geographical=地理的|national
直立的、垂直的|vertical=垂直;upright=直立、正直;erect=直立的;perpendicular=成直角|horizontal
根本的、基礎的|underlying=潛在的、根本的;fundamental;cardinal=首要的;radical=根本的;elementary
堅固的|solid=堅固、固體;sturdy=結實;stable;rugged=堅固耐用;tough|fragile
多種的、混雜的|miscellaneous=五花八門;assorted=什錦的;diverse;versatile=多用途;mixed
大規模的|massive;extensive;wholesale=大批的、批發的;large-scale=大規模
天真的、孩子氣的|childish=幼稚（貶）;naive=天真好騙;innocent=純真;juvenile=青少年的;immature=不成熟|mature
昂貴、奢華的|lavish=奢華大方;luxurious;extravagant=奢侈;exclusive=高檔專屬;deluxe=豪華的;fancy=高級花俏
女性的、男性的|feminine=女性氣質的;female=女的;masculine=男性氣質的;male=男的
完全的|outright=徹底的;sheer=純粹的;utter=完全的（負面）;thorough;entire;total
實際的、真正的|actual=實際的;virtual=虛擬、實質上的;practical;concrete=具體的;substantial=實質的|imaginary
寬敞的|spacious=寬敞;roomy=空間大;vast;ample=充裕
技術的、專業的|technical=技術性的;professional;specialized=專門的;vocational=職業的
小氣的|stingy=小氣;petty=小心眼、瑣碎;mean=刻薄、小氣;greedy|generous
狡猾的|cunning=狡猾;sly=狡詐;shrewd=精明;tricky=棘手、狡猾;crafty=詭計多端;sneaky=鬼鬼祟祟|honest
棘手的|tricky=棘手;awkward=難處理;delicate=需小心處理;tough;complicated
平凡的、常見的|commonplace=司空見慣;ordinary;routine=例行的;everyday;mediocre=普通平庸;average=平均、普通|extraordinary
平坦的|flat;level;horizontal=水平的;even;smooth|uneven
年長的|elderly=年長的（禮貌）;senior=資深、年長;ancient|young
幽默好笑的|comic=喜劇的;playful=愛玩、俏皮;ridiculous=荒唐可笑;funny
驚人、引人注目的|dramatic=戲劇性、巨大的;striking;spectacular;sensational=轟動的;stunning=極美的、驚人的
悠閒的、從容的|leisurely=悠閒;relaxed=放鬆的;casual=輕鬆隨意;carefree=無憂無慮|hurried
次要的、從屬的|subordinate=從屬的;secondary=次要的;minor=較小的;junior=資淺的;inferior;marginal=微不足道的|primary
微弱、昏暗的|dim=昏暗;faint;pale=蒼白、淡;gloomy=陰暗;foggy=有霧;dusky=微暗|bright
必然的|inevitable;consequent=隨之發生的;automatic;certain
必要、迫切的|imperative=迫切必要;urgent;vital;mandatory=強制的;compulsory
快樂的|cheerful=開朗;merry=歡樂;jolly=快活;joyful;delighted=高興的;content=滿足;festive=節慶的|sad
悲傷的|mournful=哀傷;pathetic=可憐、可悲;miserable;sorrowful;heartbroken=心碎;tragic|cheerful
情緒化、易怒的|moody=喜怒無常;irritable=易怒;temperamental=情緒化;emotional
有害的|destructive=破壞性的;harmful;detrimental;toxic=有毒;hazardous=危險有害;adverse=不利的|harmless
腐臭、髒的|foul=惡臭;filthy=極髒;dirty;nasty;lousy=糟糕;polluted;rotten|clean
慣常的|customary=依習俗的;habitual=習慣性的;routine=例行;regular;chronic=慢性、長期的;usual
敏銳的|keen=敏銳、熱衷;acute=敏銳、急性;sharp;sensitive;perceptive=觀察入微;alert|dull
警覺的|alert=警覺;vigilant=高度警戒;wary=提防;cautious;watchful
暫時、試驗性的|tentative=暫定、試探性;provisional=臨時;temporary;trial=試用;experimental=實驗性的|definite,permanent
最後的|eventual=最終的;ultimate;final;definitive=決定性的;latter=後者的|initial
最高、最大的|supreme;maximum=最大量的;prime=首要、最好的;peak=高峰的;utmost=極度的|minimum
最少、最小的|minimal=極少的;minimum=最低限度的;slight;marginal=微小的|maximum
首要的|prime;premier=首位的;chief;foremost=最重要的;leading=領先的、主要的;principal;dominant=佔優勢的;staple=主要（食物、產品）
賺錢的|lucrative=賺很多錢;profitable=有利潤;rewarding=有收穫;prosperous
有能力的、有效力的|potent=藥效、說服力強;powerful;effective;efficient=有效率;influential=有影響力|ineffective
健康、營養的|nutritious=有營養;wholesome;healthful=有益健康;nourishing=滋養的|unhealthy
有知識的|knowledgeable=知識豐富;intellectual=智力的;learned=博學的;scholarly=學術的;literate=識字的|ignorant
有魅力的|glamorous=光鮮亮麗;charming;elegant;gorgeous=極美;fascinating
美麗的|gorgeous=非常美;stunning=驚豔;handsome=英俊;exquisite=精緻;elegant;scenic=風景優美|ugly
極好的|terrific=很棒;superb=極好;marvelous;admirable=值得讚賞;awesome=超讚;splendid;fabulous;magnificent|terrible
殘酷的|savage=兇殘;inhuman=不人道;cruel;barbarian=野蠻人（的）;relentless
消極的、被動的|passive=被動;negative=負面;pessimistic=悲觀;inactive=不活躍|active,positive
調皮的|mischievous=調皮搗蛋;naughty=頑皮（小孩）;playful=愛玩;disobedient=不聽話|obedient
深思的|thoughtful=深思、體貼;reflective=反思的;contemplative=沉思的;deliberate=深思熟慮的
渴望的|greedy=貪婪;thirsty=口渴、渴望;hungry;anxious=焦急地想;keen;desperate=極度想要|indifferent
潛在的|potential;underlying=表面下的;latent=潛伏的;implicit=含蓄的|apparent
匿名、無名的|anonymous=匿名;obscure=沒沒無聞;unknown;nameless|famous
物質的、身體的|physical;material=物質的;tangible=有形的;bodily|spiritual
瘦的|slender=苗條（好看）;slim=苗條;skinny=皮包骨;thin;lean=精瘦|fat
胖的、大塊的|bulky=龐大笨重;stout=矮胖結實;plump=豐滿;overweight=過重;obese=肥胖症|slender
現在的|current;present;contemporary=當代的;existing=現有的
理論的|theoretical=理論上;academic;hypothetical=假設的;abstract|practical
生動、多汁的|juicy=多汁、有趣;vivid;dramatic;lively
相反的|reverse=反過來;counter=反向;opposite;contrary;adverse|similar
相似、平行的|parallel=平行、類似;comparable;equivalent=等同;identical=完全相同;analogous=可類比|different
私人的|private;personal;intimate=親密;confidential=機密;individual|public
積極、樂觀的|positive;optimistic;active;constructive=有建設性的;enthusiastic|negative
空閒的、空的|spare=備用、空閒;vacant;idle=閒置的;free;unoccupied=沒人的;hollow
簡潔的|compact=小巧緊湊;concise=簡明;brief;succinct=言簡意賅|lengthy
絕對、無條件的|unconditional=無條件;absolute;complete;strict
緊張、激烈的|intense;tense=緊繃;nervous;uptight=神經緊繃;restless
缺席、缺少的|absent=缺席的;missing=不見的;deficient|present
傑出的|brilliant=才華洋溢;outstanding;prominent;distinguished;exceptional;eminent=德高望重|mediocre
連續的|consecutive=連續不間斷（天、次）;successive=一個接一個;serial=連載的;continuous;sequential=依序的|interrupted
莊嚴、宏偉的|imposing=氣勢宏偉;grand;majestic;solemn=莊嚴;magnificent;noble=高貴
裝飾華麗的|elaborate=精心複雜;fancy=花俏;gorgeous;ornate=華麗繁複
鄰近的|adjacent=鄰接 adjacent to;neighboring=鄰近的;nearby;close|distant
野生、荒涼的|wild;desolate=荒涼;barren;deserted=空無一人;remote
酥脆的|crispy=酥脆（薄）;crunchy=喀滋脆;crisp=清脆|soft
陡的|steep;sheer;abrupt=陡峭、突然;vertical
順從、溫馴的|tame=馴服的;obedient;submissive;docile=溫順;meek=逆來順受|wild,rebellious
昏倒、暈的|dizzy=頭暈;faint=快昏倒;unconscious=昏迷|conscious
附加、額外的|extra;additional;supplementary=補充的;plus;further=進一步
體面、可敬的|respectable=體面;decent=得體、不錯;honorable;dignified=有尊嚴|disgraceful
清醒的|sober=沒喝醉、清醒;awake;conscious=有意識;alert|drunk
下降、衰退|recession=經濟衰退;depression=大蕭條;slump=驟跌;decline;downturn=下滑|boom
不幸、災禍|misfortune=不幸;disaster;tragedy;doom=厄運;adversity=逆境;mishap=小意外|fortune
不同意、爭執|disagreement=意見不合;dispute;conflict;controversy;quarrel;contention=爭論|agreement
事件|event=大事;incident=小事件、衝突;occurrence;episode=一段經歷;affair=事務、醜聞;happening
代表人|delegate=代表（會議）;representative=代表;ambassador=大使;deputy=副手;agent=代理人;spokesperson=發言人;attorney=律師
休閒娛樂|recreation=休閒活動;entertainment;amusement;pastime=消遣;leisure=空閒;diversion=消遣、轉移;hobby;relaxation=放鬆|work
住處|residence=住所（正式）;dwelling=住處;accommodation=住宿;housing;apartment;mansion=豪宅
作家、作者|author;novelist=小說家;playwright=劇作家;poet=詩人;composer=作曲家;columnist=專欄作家
保護、保存|conservation=保育;preservation=保存原狀;protection;maintenance=維修保養|destruction
信心、把握|confidence;assurance=保證、把握;faith=信念;conviction=堅信;certainty=確定|doubt
信徒、追隨者|disciple=門徒;follower=追隨者;believer=信徒;fan;supporter
傷口、疤痕|scar=疤痕;wound;injury;bruise=瘀青;cut;trauma=創傷
優先、偏好|preference=偏好;priority;bias
入口|entrance=入口（門）;entry=進入;access=通道;threshold=門檻;gateway=門戶|exit
出口|exit=出口（門）;outlet=排出口、暢貨中心|entrance
光線|beam=一束光;ray=光線;gleam=微光;radiation=輻射
冒險|adventure=冒險經歷;risk;gamble=賭注;venture=創業冒險;hazard
分類、種類|category=類別;classification=分類;sort;variety;genre=文藝類型;species;breed=品種;genus=屬
剩餘|remainder=剩下的部分;leftover=剩菜;remains=遺跡、殘骸;surplus=過剩;residue=殘留物
助手|assistant;aide=助理;deputy=副手;helper;associate=夥伴
勝利|triumph=巨大勝利;victory;success;conquest=征服|defeat
區域|zone=特定區域;district=行政區;region=地區;area;sector=部門、區段;section;territory
十字路口|intersection=交叉路口;crossing=穿越處、平交道;junction=交會處
可能性|likelihood=可能性;probability=機率;possibility;odds=勝算;prospect=前景、希望;potential=潛力
同盟、聯邦、聯盟|alliance=同盟;league=聯盟;union=聯合;coalition=政黨聯合;federation=聯邦;confederation=邦聯;commonwealth=聯邦、國協
名聲、名氣|celebrity=名人;publicity=曝光、宣傳;popularity=受歡迎;reputation;fame
命令、指示|directive=正式指示;mandate=授權、命令;instruction=指示;decree=法令;command
品德、道德|morality=道德;ethics=倫理;virtue;integrity=正直;conduct=品行
商人|merchant=商人（批發）;dealer=經銷商;trader=交易者;retailer=零售商;vendor=攤販;entrepreneur=企業家;businessman
標誌、商標|logo=標誌圖案;trademark=商標;brand=品牌;label=標籤;badge=徽章;emblem;symbol
問候、祝賀|greeting=問候;congratulation=祝賀;salute=敬禮、致敬;welcome;compliment=稱讚、致意
啟發、靈感|inspiration=靈感;enlightenment=啟蒙;insight=洞見;revelation=驚人發現
喜劇、演員|comedian=喜劇演員;actor;performer=表演者;entertainer=藝人
器具|appliance=家電;utensil=廚房用具;implement=農具、工具;tool;device;gadget=小玩意;instrument=儀器
囚犯|prisoner=囚犯;captive=俘虜;convict=已定罪的犯人;inmate=受刑人;hostage=人質
困境、難題|dilemma=兩難;plight=困境;mess=一團亂;predicament=窘境;jam=困境、塞車;complication=新增的麻煩
國家、民族|nation;state;kingdom=王國;republic;empire=帝國;homeland=祖國
圖表、插圖|chart=圖表;graph=曲線圖;diagram=示意圖;illustration=插圖;figure=圖、數字;table
圖像、形象|image;icon=圖示、偶像;portrait=肖像;figure;idol=偶像
坡、山|slope=斜坡;hillside=山坡;cliff=懸崖;peak=山頂;ridge=山脊;canyon=峽谷
基礎|foundation=地基、基礎;basis=根據;base=底部;groundwork=基礎工作;cornerstone=基石;fundamental
墊子、枕頭|cushion=坐墊;pad=護墊;mat=地墊;pillow;mattress=床墊
壓力|stress=心理壓力;pressure=外來壓力;tension=緊張;strain=負擔、拉傷;burden=負擔
外表、外觀|exterior=外觀;surface;appearance;facade=門面、假象
多樣性|diversity=多元;variety=種類多;range=範圍;assortment=各式各樣|uniformity
大樓、宅邸|mansion=豪宅;skyscraper=摩天大樓;tower;building;castle=城堡;palace=宮殿
大廳|hall;lobby=飯店大廳;lounge=休息室;auditorium=禮堂;corridor=走廊
道路|highway=公路;avenue=大道;boulevard=林蔭大道;lane=小巷、車道;alley=巷弄;sidewalk=人行道;path=小徑;track;trail=步道
大量、一堆|heap;pile;quantity;mass;volume;multitude=眾多;load
天分|endowment=天賦、捐款;faculty=能力、教職員;knack=訣竅;expertise=專長
奇蹟、奇觀|phenomenon=現象、奇才;wonder;marvel;spectacle=壯觀場面
妥協、協議|settlement=和解、協議;compromise;concession;accord=協定;bargain=便宜貨、協議
證書、執照|certificate=證書;license=執照;diploma=文憑;permit=許可證;credential=資格證明;warrant=搜索令
存款、資金|deposit=存款、押金;savings=積蓄;fund;capital;investment=投資;asset
學校、學院|academy=專科學校;institute=學院、研究所;college;university;faculty=教職員;campus=校園
學期、課程|semester=學期;term=學期、期限;session=課程時段;curriculum=全部課程;course;syllabus=課程大綱
宗教人員|priest=神父;monk=僧侶;nun=修女;minister=牧師、部長;preacher=傳教士;missionary=傳教士（海外）;pope=教宗;bishop=主教
宴會、派對|banquet=宴會;feast=盛宴;reception=招待會;party;gathering=聚會
家庭、親屬|household=一家人;kin=親屬;relative=親戚;sibling=兄弟姊妹;offspring=後代;descendant=後裔|ancestor
家畜|livestock=家畜總稱;cattle=牛;poultry=家禽;herd=牧群;flock=羊群、鳥群
容器|container;vessel=容器、船;jar=罐;barrel=桶;bin=箱、垃圾桶;bucket=水桶;tank=大水槽;pot;crate=木箱
宿舍、旅館|dormitory=宿舍;hostel=青年旅館;inn=小旅館;motel=汽車旅館;hotel;resort=度假村
密碼、代碼|password=密碼;code=代碼;cipher=暗號
島、海岸|coast=海岸;shore=岸邊;beach;bay=海灣;gulf=大海灣;harbor=港灣;port=港口;peninsula=半島;cape=岬
碼頭、港口|dock=碼頭;pier=突堤;wharf=貨運碼頭;harbor=港灣;port=港市
溪谷、溝|valley;canyon=峽谷;gorge=深谷;ditch=水溝;canal=運河;channel=水道、海峽;strait=海峽
工人、員工|employee;staff;crew=機組員;personnel=全體人員;workforce=勞動力;laborer=勞工;colleague
工廠、工坊|factory;plant=工廠;mill=磨坊、工廠;workshop=工作坊;laboratory=實驗室
差異|distinction=區別;difference;contrast=對比;gap;discrepancy=不一致;variation=變化差異|similarity
相似|similarity;resemblance=長得像;analogy=類比;parallel;likeness=相像|difference
布、毯|blanket=毯子;rug=小地毯;carpet=地毯;quilt=棉被;sheet=床單;curtain=窗簾
延長、擴建|extension=延長;expansion=擴張;enlargement=放大;growth;development
影片、戲劇|drama=戲劇;script=劇本;scenario=情境、腳本;plot=情節;documentary=紀錄片;play=舞台劇;scene=一幕
心情|mood;emotion;sentiment=情感、看法;feeling;temper;passion;affection=喜愛
悲痛、憂鬱|sorrow;woe=悲哀（書面）;gloom=憂鬱;melancholy;depression;agony|joy
快樂、愉快|delight=喜悅;joy;pleasure;bliss=極樂;cheer;contentment=滿足|misery
想法、見解|perception=看法、認知;insight=洞見;notion;thought;opinion;impression=印象;view
意圖、目的|intention;purpose;objective=目標;aim;intent=意圖（正式）;motive
愛、情感|affection=關愛;passion=熱情;devotion=深愛;attachment=依戀;fondness=喜愛;romance=浪漫愛情|hatred
慣例、例行|routine=例行公事;practice=做法;custom;convention;habit
慾望、胃口|appetite=胃口、慾望;desire;craving=強烈渴望;hunger;lust=慾望;thirst
憎惡、厭惡|dislike=不喜歡;disgust;hatred;aversion;contempt=輕蔑;hostility|affection
懲罰|penalty=罰則、罰款;punishment=處罰;fine=罰金;sentence=刑罰;sanction=制裁|reward
成果、結果|outcome;output=產量、輸出;product;consequence;achievement;fruit
手冊、指南|manual=操作手冊;brochure=小冊子;handbook=手冊;guidebook=旅遊指南;pamphlet=小冊子;catalogue=目錄;directory=名錄
手稿、文件|manuscript=手稿;document;script;transcript=逐字稿、成績單;file;archive=檔案庫
打擾、中斷|interruption=打斷;disturbance=騷亂;distraction=分心的事;disruption=中斷
投資、投入|investment;input=投入;contribution=貢獻;involvement=參與;engagement
承認、認可|recognition=認可;acknowledgement=承認;admission=承認、入場;acceptance|denial
拒絕|refusal=拒絕;rejection=否決;denial=否認;objection=反對;resistance=抵抗|acceptance
指標、跡象|indication;hint=暗示;clue=線索;cue=提示;index=指數;evidence;trace;signal
挑釁、反抗|defiance=公然反抗;resistance;opposition=反對;rebellion;protest|obedience
捐款|donation=捐款;contribution;endowment=大筆捐贈;charity;subscription=訂閱、捐款;gift
接受者、收件人|recipient=接受者;receiver=接收者;beneficiary=受益人|donor
推論、結論|implication=暗示、可能影響;conclusion;inference=推論;deduction=推論、扣除;assumption=假設
假設、理論|hypothesis=假說;theory=理論;assumption=假設;premise=前提;doctrine=教條;principle
提議|motion=動議;proposal;suggestion;offer;initiative=倡議、主動性;bid=出價、投標
插圖、描寫|description;portrayal=刻畫;representation=描繪、代表;account=敘述;depiction=描繪
故事|tale=故事;narrative=敘述;account=敘述;anecdote=趣聞;fable;legend=傳說;fiction=小說;novel=長篇小說;biography=傳記
揭露|exposure=暴露、曝光;disclosure=公開、揭露;revelation=揭示
支柱|pillar=柱子、支柱;column=圓柱;backbone=脊椎、骨幹;post=柱子;support
政府、政權|government;regime=政權（多貶）;administration=行政部門;ministry=部;cabinet=內閣;authority;bureau=局處
國會、議會|congress=國會（美）;parliament=議會（英）;council;senate=參議院;legislature=立法機關
立法者|legislator=立法者;senator=參議員;lawmaker=立法者;congressman=國會議員;politician
收入|income;revenue;salary;wage;earnings=收入;profit;receipt=收據
改革、改善|reform=改革;improvement;enhancement=提升;refinement=改良;innovation;revolution;progress
法律、法規|legislation=立法;statute=法規;regulation=規定;code=法典、準則;constitution=憲法;act;law
新手|novice=新手;beginner=初學者;freshman=大一新生;apprentice=學徒;trainee=受訓者;amateur=業餘者;rookie=菜鳥|expert,veteran
方法、方式|approach;method;means=手段;manner=方式;technique;mode=模式;procedure;strategy
時代、期間|phase=階段;duration=持續時間;stage;span=跨度;lifetime=一生
長壽、壽命|longevity=長壽;lifespan=壽命;lifetime=一生;life
時間表、日程|schedule;agenda=議程;timetable=時刻表;calendar=日曆;program;itinerary=旅行行程
智力|intellect=智力;intelligence;wit=機智;wisdom=智慧;mentality=心態;brain;reason|stupidity
會議、研討會|seminar=研討課;workshop=工作坊;forum=論壇;symposium=學術研討會;conference;meeting
木材|timber=木材;lumber=木材（美）;log=原木;wood;plank=木板;board;stick=棍子
本質|essence=本質;nature;core=核心;substance;nucleus=核;heart
框架、結構|framework=架構;frame=框;skeleton=骨架;shell;structure
條件、限制|condition;qualification=資格;requirement=要求;restriction=限制;constraint=約束;limitation=侷限;provision=條款
條款|clause=條款、子句;provision=規定;article=條文;term=條件
榮譽|honor;glory=榮耀;distinction=卓越、區別;dignity=尊嚴;prestige;privilege=特權|disgrace
樣本、模式、典範|sample=樣品;specimen=標本;example;model=典範;prototype=原型;instance=實例;pattern=模式;mode;template=範本
櫃子、架子|cabinet=櫥櫃;cupboard=碗櫃;shelf=架子;rack=架子、行李架;closet=衣櫥;drawer=抽屉;wardrobe=衣櫃;chest=箱子
歹徒、罪犯|gangster=黑幫;villain=反派;outlaw=亡命之徒;bandit=強盜;criminal;thug=惡棍
步驟、程序|process;procedure;step;stage;phase
殘骸|wreck=殘骸;debris=碎片瓦礫;remains;relic=遺物
比賽|contest=競賽;competition;tournament=錦標賽;match=對戰;race=賽跑;game;championship=冠軍賽
民族、部落|tribe=部落;clan=氏族;folk=民間的人;race=種族;community
氣氛|atmosphere=氣氛;mood;climate=風氣;ambience=氛圍
染、斑點|stain=污漬;spot=斑點;blot=墨漬;dot=圓點;patch=補丁、小塊;mark
決定、判斷|decision;judgment=判斷;determination;resolution;ruling=裁決;choice
沮喪、憂慮|dismay=驚慌失望;frustration;disappointment;despair=絕望;depression;discouragement;gloom|hope
泡沫|foam=泡沫;bubble=氣泡;lather=肥皂泡
注意、關注|attention;regard;notice;focus;awareness=意識;observation=觀察|neglect
津貼、補助|subsidy=政府補助;allowance=零用錢、津貼;grant;pension=退休金;scholarship=獎學金;bonus=獎金;aid
流言、醜聞|scandal=醜聞;gossip;rumor;slander=誹謗;tale
流動、水流、波紋|current=水流;stream;flow;tide=潮汐;torrent;wave;ripple=漣漪;surf=碎浪
混合物|mixture=混合物;compound=化合物;blend=混合;hybrid=混種;cocktail=雞尾酒;combination;alloy=合金
液體|liquid=液體;fluid=流體;solution=溶液;moisture;liquor|solid
渴望|longing=渴望;desire;craving;thirst;aspiration;ambition
滿足|satisfaction;contentment=知足;fulfillment=成就感;gratification=滿足|frustration
漏洞、孔|leak=漏洞;hole;gap=缺口;opening=開口;crack=裂縫;cavity=蛀牙、洞
演講|speech;lecture;address;sermon=佈道;discourse=論述;presentation=簡報;talk
灌木、植物|shrub=灌木;bush=灌木叢;plant;hedge=樹籬;vine=藤蔓;herb=草藥;weed=雜草;moss=青苔
火、火焰|flame=火焰;blaze=大火;spark=火花;fire;torch=火把;glow
無知、愚蠢|ignorance=無知;stupidity=愚蠢;innocence=天真;folly=愚行|wisdom
煙、霧|smog=霧霾;fog=濃霧;mist=薄霧;haze=霧靄;fume=廢氣、濃煙;smoke;steam=蒸氣;vapor=蒸氣
營養|nutrition;nutrient=營養素;nourishment=滋養;diet;vitamin=維他命;protein=蛋白質
爭論|argument;dispute;quarrel;debate;contention;row=爭吵
牧場、田野|field;meadow=草地;pasture=放牧地;ranch=牧場;farm;prairie=大草原;lawn=草坪
特徵、特性|distinction;peculiarity=怪癖、特點;property=物質特性;attribute;hallmark=標誌特色
犯罪|crime;offense=違法;sin=宗教罪;violation=違反;felony=重罪;misdemeanor=輕罪
獎章、獎品|medal=獎牌;trophy=獎盃;award;prize;reward;decoration=勳章;ribbon=緞帶
目錄、清單|catalogue=商品目錄;list;index=索引;directory;inventory=庫存清單;menu
直覺|hunch=預感;intuition;instinct;sense
知覺、感覺|sensation=身體感覺;perception;sense;feeling;awareness;consciousness=意識
疼痛|pain;ache=持續疼;sore=酸痛;agony;cramp=抽筋;sting;headache=頭痛
痛苦的經歷|ordeal=煎熬的經歷;trauma=創傷;hardship;suffering;nightmare=惡夢
看守、管理的人|keeper=看守人;guardian=監護人;caretaker=看護者;custodian=管理員;janitor=工友;warden=典獄長;superintendent=監督人
移民|immigrant=移入者;emigrant=移出者;migrant;settler=開拓定居者;refugee;exile=流亡者;pilgrim=朝聖者
程度|degree=程度;extent;level;intensity;grade
稱呼、標題|title;label;headline=新聞標題;caption=圖說;heading=標題;nickname=綽號
競技場、體育場|stadium=體育場;arena=競技場;gymnasium=體育館;field;court=球場;playground
笑話、玩笑|joke;prank=惡作劇;trick=把戲;mischief=調皮搗蛋;hoax;humor
箴言、格言|proverb=諺語;motto=座右銘;slogan=口號;quotation=引言
節奏、旋律|rhythm=節奏;melody=旋律;tune=曲調;beat=節拍;tempo=速度;harmony=和聲;pitch=音高
界線、邊緣|margin=邊緣;edge;brink=邊緣（危急）;rim=杯緣;border;verge=on the verge of;fringe=邊緣
精力、活力|vitality;stamina;liveliness=活潑;enthusiasm;zest=熱情興致|fatigue
約會、約定|appointment=約診、約見;engagement=訂婚、約定;date;commitment
紀念品|souvenir=紀念品;memorial;relic=遺物;keepsake=留念物
細菌、病毒|bacteria=細菌;germ=病菌;virus=病毒;microbe=微生物;parasite=寄生蟲
結束、終止|termination=終止;expiration=到期;conclusion;ending;closure=關閉;finale=終曲
衣物、長袍|gown=禮服;robe=長袍;uniform=制服;cloak=斗篷;cape=披風;overcoat=大衣;suit;garment
言論、說法|remark;statement=聲明;comment;assertion=主張;claim;allegation=指控
詛咒、咒罵|curse=詛咒、咒罵;swear=咒罵、發誓;oath=誓言、咒罵;insult|blessing
謀殺、暗殺|murder=謀殺;assassination=暗殺;homicide=殺人;massacre;slaughter
警察、偵探|detective;officer=警官;cop=警察（口語）;investigator=調查員;sheriff=警長;patrol
車輛|vehicle;automobile=汽車;van=廂型車;wagon=貨車、馬車;truck;carriage=馬車、車廂;trailer=拖車
船|ship;vessel=大船;boat;ferry=渡輪;yacht=遊艇;canoe=獨木舟;raft=木筏;liner=郵輪;cruise=郵輪旅行
飛行器|aircraft=飛機總稱;spacecraft=太空船;helicopter=直升機;jet=噴射機;rocket=火箭;satellite=衛星;shuttle=太空梭、接駁車
鎖、固定用具|lock;bolt=螺栓、門閂;latch=門閂;hook=鉤子;nail=釘子;screw=螺絲;pin=別針;buckle=扣環
開幕、介紹|introduction;preface=前言;prologue=序幕;opening;foreword=序文
隱私、秘密|secrecy=保密;privacy=隱私;mystery=神秘的事
靈魂、鬼怪|ghost;spirit;demon=惡魔;devil=魔鬼;monster=怪物;witch=女巫;vampire=吸血鬼;angel
首領、領袖|chief=首領;leader;head=主管;captain=隊長;commander=指揮官;director=主管、導演;executive;president=總統、總裁;principal=校長
顧問、指導者|mentor=導師;adviser=顧問;consultant=顧問（專業）;counselor=諮商師;tutor=家教;instructor=教練、講師;coach
奴役、囚禁|slavery=奴隸制;captivity=囚禁;imprisonment=監禁;detention=拘留、留校;custody=拘留、監護權|freedom
主人、屋主|host=男主人;landlord=房東;owner;master;proprietor=業主|guest,tenant
儘管、即使|albeit=雖然（正式）;though;while;despite;although
或許、大概|presumably=據推測;supposedly=據說;probably;perhaps;allegedly=據稱;apparently=看來
幾乎|nearly;almost;practically=幾乎;virtually=實際上、幾乎
幾乎不、很少、不常|hardly=幾乎不;scarcely=幾乎不（正式）;barely=勉強、差點不;rarely=很少;seldom=很少;occasionally=偶爾|often,frequently
無論如何|regardless=regardless of 不管;anyway;nonetheless;anyhow
尤其、特別|especially;particularly;specifically=明確地;notably=尤其、值得注意
立刻|immediately;instantly=瞬間;promptly=迅速;shortly=不久;at=at once
最後、終於|eventually=最後（經過一段時間）;ultimately=最終、歸根究柢;finally;lastly=最後一點
完全地|entirely;completely;thoroughly=徹底;altogether=完全、總共;wholly=全部;utterly=完全（負面）;totally|partly
逐漸地|gradually;steadily=穩定地;progressively=漸進地|suddenly
段落、章節|passage=一段文章;paragraph=段落;chapter=章;excerpt=節錄;segment=片段;section=部分
機會|opportunity;chance;occasion=場合、時機;opening=職缺、機會;prospect=成功的希望
商品、貨物|goods=商品總稱;merchandise=販售的商品;commodity=大宗商品、日用品;cargo=船機載的貨;freight=貨運;product=產品
行李|baggage=行李（美）;luggage=行李（英）;suitcase=手提箱;parcel=包裹;briefcase=公事包;backpack=背包
主題、題目|theme=主旨;topic=話題;subject=主題、科目;motif=反覆出現的主題
旅程|journey=長途旅程;trek=艱苦跋涉;outing=短程出遊;excursion=短途旅遊;expedition=遠征;voyage=航程;sightseeing=觀光
方面|aspect=面向;facet=其中一面;dimension=層面;phase=階段;angle=角度
版本|version=版本、說法;edition=出版的版次;adaptation=改編
風景、景色|landscape=地景、風景;scenery=自然景色（不可數）;scene=場景;view=看出去的景;panorama=全景
候選人、申請人|candidate=候選人、應徵者;nominee=被提名人;applicant=申請人;contestant=參賽者
構成|formation=形成;composition=組成成分;structure=結構;makeup=組成、化妝
儲存、存貨|storage=儲存;stock=庫存;reserve=儲備;warehouse=倉庫;inventory=庫存清單;reservoir=水庫、儲藏
天堂、樂園|paradise=天堂、樂園;heaven=天堂;utopia=烏托邦|hell
神奇的|magical=神奇有魔力;enchanting=迷人的;psychic=通靈的;supernatural=超自然的
不適、不安|discomfort=不舒服;uneasiness=不安;unrest=動盪;distress=痛苦、憂慮|comfort
歷史的、古代的|historic=歷史上重要的;medieval=中世紀的;prehistoric=史前的;ancient=古代的;historical=和歷史有關的;antique=古董的|modern
道歉、遺憾|apology=道歉;regret=懊悔;excuse=藉口;remorse=悔恨
之後|afterwards=後來;thereafter=此後（正式）;subsequently=隨後;later=後來;afterward=後來|beforehand
在下方|beneath=在…之下（書面）;underneath=在正下方;below=低於;under=在下面|above
封、密閉|seal=密封;airtight=密閉的（形容詞）;waterproof=防水的（形容詞）
桿、棒|pole=長竿;rod=細桿;cane=手杖;crutch=枴杖;stick=棍子;bar=棒、條;stake=樁
辭職、退出|resign=辭職;retire=退休;quit=辭掉;withdraw=退出;step=step down 下台
辭職|resignation=辭職;retirement=退休;departure=離開
人類|humanity=人類、人性;mankind=人類;humankind=人類（中性）;human;civilization=文明
無疑地|undoubtedly=無疑地;definitely=肯定地;certainly=當然;surely=想必;unquestionably=毫無疑問|possibly
薄片、碎塊|chip=薄片、碎片;flake=雪花般薄片;chunk=大塊;lump=一團;slice=一片;loaf=一條麵包;crumb=麵包屑
使適應、使習慣|orient=使熟悉環境;accustom=be accustomed to;adapt=adapt to;acquaint=acquaint 人 with;adjust=adjust to
獵物、受害者|prey=獵物;victim=受害者;target=目標;quarry=獵物（追捕中）|predator,hunter
珠寶、寶石|jewelry=珠寶總稱;jewel=一件珠寶;gem=寶石;crystal=水晶;pearl=珍珠;jade=玉;diamond=鑽石
口音、語言|accent=口音;dialect=方言;slang=俚語;idiom=慣用語、成語;intonation=語調;pronunciation=發音;jargon=行話
過路費、車費|toll=過路費、死傷人數;fare=車票錢;fee=服務費;tuition=學費;premium=保險費;charge=收費
東西、物品|stuff=東西（口語）;object=物體;item=項目;article=一件物品;entity=獨立實體;commodity=商品
記者|journalist=新聞從業人員;reporter=採訪記者;correspondent=特派記者;commentator=評論員;columnist=專欄作家;editor=編輯
使者、傳達|messenger=送信人;ambassador=大使;courier=快遞員;envoy=使節
貿易、商業|commerce=商業;trade=貿易;business;transaction=交易;industry=產業
花、開花|blossom=樹上的花;bloom=盛開;bud=花苞;flower
擦亮、光澤|polish=擦亮;wax=打蠟;shine=擦亮;buff=磨光
微型的|miniature=縮小版的;tiny;compact=小巧的;microscopic=極微小的|gigantic
相符、一致|correspond=correspond with 相符;coincide=同時發生、一致;match=相配;agree;accord=accord with 符合|differ
執照、專利|patent=專利;copyright=版權;trademark=商標;license=執照;franchise=加盟權
羞愧、尷尬的|ashamed=羞愧;embarrassed=尷尬;guilty=內疚|proud
青少年、年輕人|adolescent=青少年（正式）;youngster=年輕人;teenager;juvenile=未成年人;lad=小伙子;youth=青年;minor=未成年者|adult
青春期、幼年|adolescence=青春期;puberty=發育期;youth=青春;infancy=嬰兒期;childhood|adulthood
嚴重地|badly=嚴重地;severely=嚴厲地;seriously=認真、嚴重地;gravely=嚴重（書面）
條紋、線|stripe=條紋;strip=長條;strand=一股、一縷;streak=條痕;strap=帶子;cord=細繩;string=線;thread=線;ribbon=緞帶
客戶、顧客|client=委託人、客戶;customer=顧客;consumer=消費者;patron=老主顧、贊助人
攤位、商店|booth=攤位、小亭;stall=攤子;kiosk=販賣亭;stand=小攤;grocery=食品雜貨店
進行中的|ongoing=持續進行;underway=已在進行;current;continuing=持續的;unfinished=未完成的
圓圈、環|loop=圈、環;ring;circle;orbit=軌道;spiral=螺旋;coil=線圈
簽名|autograph=名人簽名;signature=簽名;sign
苦的、酸的|bitter=苦的;sour=酸的;acid=酸性的;sharp=刺鼻、強烈的;spicy=辣的|sweet
模糊不清、變模糊|blur=變模糊;obscure=遮蔽、使難懂;cloud=使混濁;fade=漸漸消失|clarify
稱讚、掌聲|applause=掌聲;praise;compliment=讚美的話;tribute=致敬;acclaim=讚揚;ovation=熱烈鼓掌|criticism
舀、鏟|scoop=舀;shovel=鏟;spade=鏟子;ladle=用勺子舀
可食用的|edible=可食用（無毒）;digestible=好消化的|poisonous
部分、片段|segment=片段、部分;portion=一份;fraction=極小部分、分數;section=區段;component=零件、成分;element=要素;share=份額
緣故、利益|sake=for the sake of;behalf=on behalf of 代表;benefit;interest=利益
癢、搔|itch=發癢;tickle=搔癢;scratch=抓癢
微風、氣流|breeze=微風;draught=冷風;gust=一陣強風;wind;puff=一小陣（煙、風）
機器、設備|machinery=機器總稱;equipment=設備;apparatus=器械;gear=裝備、齒輪;facility=設施;kit=整套工具
排練、練習|rehearse=排練;practice;drill=反覆操練;prepare
比喻|metaphor=隱喻;simile=明喻;analogy=類比;symbol=象徵
士氣、動力|morale=士氣;motivation=動機;momentum=動力、氣勢;spirit;impetus=推動力;incentive=誘因
禮貌|courtesy=禮貌;politeness;etiquette=禮節;respect;manners=禮貌|rudeness
厭倦、單調|boredom=無聊;monotony=單調;weariness=疲倦|excitement
使穩定|stabilize=使穩定;steady=使平穩;secure=固定、使安全;balance=使平衡
森林、叢林|jungle=叢林;forest;rainforest=雨林;woods=樹林;orchard=果園
完整無缺的|intact=完好無缺;whole;complete;flawless=無瑕的
折扣、優惠|discount=折扣;coupon=優惠券;voucher=兌換券;rebate=退還部分款項;bargain=划算的東西
也就是|namely=也就是;specifically=具體地說
拿來、帶|fetch=去拿來;bring;carry;retrieve=取回;deliver=送達
偷、搶|steal=偷;smuggle=走私;shoplift=順手牽羊;rob=搶劫;pirate=盜版
偷竊、詐欺|theft=偷竊;robbery=搶劫;burglary=闖空門;fraud=詐欺;bribe=賄賂;piracy=盜版
衛生|hygiene=個人衛生;sanitation=公共衛生;cleanliness=乾淨
切斷、分離|disconnect=切斷連線;detach=拆下;separate;sever=切斷;isolate=隔離|connect,attach
僅僅的|mere=僅僅的;only;sheer=純粹的;just
面紗、遮蓋|veil=面紗、遮掩;mask=面具;cover;shade=遮陽;curtain=簾幕
塞、放入|tuck=塞進（衣被）;stuff=塞滿;cram=硬塞;insert=插入;squeeze=擠進
巫師、魔術師|wizard=巫師;magician=魔術師;witch=女巫;prophet=先知
訴訟、官司|lawsuit=訴訟;trial=審判;case=案件;prosecution=起訴;petition=請願
皺眉、瞪、看|frown=皺眉;glare=怒瞪;stare=盯著看;gaze=凝視;peek=偷看;scowl=沉著臉瞪;glimpse=瞥見
壟斷、控制|monopoly=壟斷;control;dominance=支配地位;franchise=特許經銷權
良心、道德感|conscience=良心;morality;integrity=正直;guilt=罪惡感
別處|elsewhere=在別處;somewhere=某處;nowhere=任何地方都不
隨便、草率的|sloppy=草率、邋遢;careless;messy=髒亂的;untidy=不整齊的;negligent=疏忽的|careful
展開、攤開|unfold=打開、展開;unroll=攤開捲著的;reveal=顯露;develop=發展;stretch=伸展|fold
供應、迎合|cater=cater to 迎合;serve;accommodate=配合、容納;satisfy;indulge=縱容
傑作|masterpiece=傑作;classic=經典作品;work=作品
總共的|gross=總額的（未扣除）;total;overall=整體的;entire;cumulative=累積的|net
審美的、美的|aesthetic=美感的;artistic=藝術的;tasteful=有品味的
胖的、圓潤的|chubby=圓胖（可愛）;plump=豐滿;fat;stout=粗壯
農民、鄉下人|peasant=貧農;farmer;villager=村民;shepherd=牧羊人;settler=開墾者
終身的、永久的|lifelong=終生的;permanent=永久的;lasting=持久的;eternal=永恆的;evergreen=常綠的|temporary
壯麗、魅力|splendor=壯麗;grandeur=宏偉;glory=榮耀;majesty=莊嚴;glamour=光鮮魅力;charm=魅力
棲息、停|perch=鳥停在;roost=鳥棲息過夜;settle=停落;sit;land=降落
想家的、懷舊的|homesick=想家的;nostalgic=懷舊的;reminiscent=reminiscent of 令人想起;lonely
故障、崩潰|breakdown=故障、精神崩潰;failure=失敗、故障;collapse=倒塌;malfunction=機器失靈
鬼魂出沒、縈繞|haunt=鬼魂出沒、縈繞心頭;obsess=使著迷;trouble;plague=長期困擾
陰影|shade=陰涼處;shadow=影子;darkness=黑暗;gloom=昏暗|light
感激|gratitude=感激;appreciation=感激、欣賞;thankfulness=感謝;acknowledgement=致謝|ingratitude
洗、混|shuffle=洗牌、拖著腳走;mix;rearrange=重新排列
流利的|fluent=流利的;eloquent=口才好的;articulate=表達清楚的;smooth
頂點、高峰|summit=山頂、高峰會;peak=頂峰;climax=故事高潮;top;height=頂點;pinnacle=巔峰|bottom
聊天、談話|chat=聊天;gossip=聊八卦;converse=交談（正式）;chatter=喋喋不休;socialize=交際
正確性、精確|accuracy=正確;precision=精準;exactness=精確|error
共識、一致|consensus=共識;agreement;unity=團結;harmony=和諧;accord=一致|dissent
一致同意的|unanimous=全體一致的;united=團結的;agreed=同意的|divided
失敗者、挫敗|setback=挫折;failure;defeat=戰敗;obstacle=障礙;reverse=逆轉、挫敗|breakthrough
小販、店員|cashier=收銀員;teller=銀行櫃員;clerk=店員、職員;salesperson=銷售員;vendor=小販
貴族、王室|lord=貴族;knight=騎士;royalty=王室成員;noble=貴族;aristocrat=貴族;throne=王位（名詞）;sovereign=君主
播種、耕種|sow=播種;plow=犁田;cultivate=耕種、培養;plant;harvest=收成
吟唱、歌|chant=反覆吟唱;hum=哼唱;anthem=國歌;hymn=讚美詩;lullaby=搖籃曲;chorus=合唱、副歌;carol=耶誕頌歌
偽造、造假|forge=偽造（簽名、文件）;fabricate=捏造;counterfeit=仿冒;fake=假裝、造假
初步的|preliminary=初步的;initial=最初的;introductory=入門的;preparatory=準備的|final
以免|lest=以免（正式）;unless=除非;case=in case 以防
院子、庭院|courtyard=中庭;backyard=後院;yard;terrace=露臺;porch=門廊;patio=露天平台;garden
貧民窟、郊區|slum=貧民窟;suburb=郊區;outskirts=市郊外圍;downtown=市中心;neighborhood=鄰里
外行人、門外漢|layman=外行人;outsider=局外人;amateur=業餘者;novice=新手|expert
空前的|unprecedented=史無前例;unique=獨特的;exceptional;novel=新奇的;unparalleled=無可比擬的|common
敬畏、驚訝|awe=敬畏;wonder=驚奇;amazement=驚訝;astonishment=大吃一驚;admiration=欽佩;reverence=崇敬
階級、等級|hierarchy=等級制度;rank=軍階、等級;class=階級;caste=種姓;status=地位;bureaucracy=官僚制度
惡名昭彰的|notorious=惡名昭彰;infamous=聲名狼藉;disreputable=名聲不好|renowned
字面上的|literal=字面上的;verbal=言語的;textual=文本的;actual=真正的|figurative
摩擦、衝突|friction=摩擦、不和;conflict;tension=緊張關係;clash=衝突;hostility=敵意
認真負責的|conscientious=認真盡責;diligent=勤奮;responsible;careful;meticulous=一絲不苟;punctual=準時的|careless
年輕的|youthful=有朝氣的;young;juvenile=青少年的;teenage=十幾歲的;adolescent=青春期的|elderly
坑、洞|pit=坑;crater=火山口、隕石坑;cave=洞穴;hollow=凹洞;cavity=蛀洞;tunnel=隧道;slot=細長孔
告別|farewell=告別;parting=分離;goodbye;departure=離開|greeting
發出聲響|rattle=嘎嘎響;jingle=叮噹響;chirp=啾啾叫;buzz=嗡嗡叫;beep=嗶嗶響;tick=滴答響;whistle=吹哨、呼嘯;click=喀嗒響
主流、趨勢|mainstream=主流;trend=趨勢;fashion=流行;tendency=傾向;current=潮流
小心、提防|beware=beware of 當心;caution=告誡;heed=留意;watch=watch out 小心|ignore
重疊、交會|overlap=重疊;coincide=重合、同時發生;intersect=相交;converge=匯聚
排、走道|aisle=座位間走道;hallway=走廊;corridor=走廊;passage=通道;driveway=私人車道;underpass=地下道
中間|midst=in the midst of 之中;amid=在…之中（介系詞）;middle;center;core=核心
最近|lately=最近（多用完成式）;recently=最近;currently=目前;nowadays=現今
想睡的、疲倦的|drowsy=昏昏欲睡;sleepy=想睡的;weary=疲倦的;tired;lethargic=無精打采的|alert
女子|maiden=少女（文學）;madam=夫人;maid=女僕;mistress=女主人;landlady=女房東;lady
配偶、新人|spouse=配偶（正式）;bride=新娘;groom=新郎;mate=伴侶;partner=伴侶;widow=寡婦
寬度、大小|breadth=寬度、廣度;width=寬度;diameter=直徑;depth=深度;length
里程碑、轉折點|milestone=里程碑;landmark=地標、重大事件;breakthrough=突破;highlight=最精彩部分
臉紅|blush=害羞臉紅;flush=發熱、生氣臉紅;redden=變紅
相識、認識的人|acquaintance=認識但不熟的人;contact=人脈;friend|stranger
團聚、聚會|reunion=久別重聚;gathering=聚會;assembly=集會;rally=大型集會;conference=大型會議
旗幟、告示|banner=橫幅、旗幟;flag=旗;bulletin=公告;notice=布告;poster=海報;billboard=大型看板
對應的人|counterpart=地位相當的人或物;equivalent=等同物;match=相配的對象;parallel=相似者
首次登場|debut=首次登臺;premiere=首映;launch=上市、發表;introduction=引進
信念、思想體系|ideology=意識形態;doctrine=教義;belief;creed=信條;philosophy=哲學、人生觀
侵略、敵對|aggression=侵略、攻擊性;invasion=入侵;assault=襲擊;attack;violence=暴力|peace
版面、設計|layout=版面配置;format=格式;arrangement=安排;design;plan;pattern=圖樣
同時、期間|meantime=in the meantime;meanwhile=同時;simultaneously=同時地
虛榮、自負|vanity=虛榮;arrogance=傲慢;conceit=自負;pride;ego=自我、自尊心|modesty,humility
詩、文學|verse=韻文;poetry=詩（總稱）;prose=散文;rhyme=押韻;poem;literature=文學
預測|projection=推估;forecast=預報;prediction=預測;prophecy=預言;estimate=估計
胡說|nonsense=胡說;rubbish=廢話;garbage=廢話
使認識、告知|acquaint=acquaint 人 with 使熟悉;introduce=介紹;inform=告知;familiarize=使熟悉
茂盛的|lush=茂盛、青翠;luxuriant=茂密;dense=濃密的;abundant;thick;grassy=長滿草的|barren
下落、位置|whereabouts=下落;location=地點;position;site=場地
總是、不變地|invariably=總是、必定;always;constantly=不斷地;consistently=始終如一地|rarely
交換|swap=交換（口語）;exchange=交換;trade=交易;switch=對調;substitute=代替;barter=以物易物
發言人、代言|spokeswoman=女發言人;spokesperson=發言人;spokesman=男發言人;representative=代表
流、滲|bleed=流血;drip=滴下;leak=漏;ooze=滲出;flow
漂白、變淡|bleach=漂白;whiten=變白;fade=褪色;lighten=變淺|dye
充滿、大量存在|abound=abound in 富含;teem=teem with 充滿;overflow=滿溢;swarm=成群湧動|lack
隸屬、結合|affiliate=使隸屬;associate=聯想、聯合;ally=結盟;join;connect
使疏遠|alienate=使疏遠;isolate=使孤立;separate|unite
在旁邊、並排|alongside=在旁邊、一起;beside=在旁邊;aside=到一旁;adjacent=鄰接的
一束、一批|bunch=一束、一群;bundle=一捆;batch=一批;array=一大排、大量;cluster=一簇;pack=一包;stack=一疊
雙方的、雙重的|bilateral=雙邊的;mutual=互相的;dual=雙重的;double;two-way=雙向的|unilateral
聯合抵制、反對|boycott=聯合抵制;reject=拒絕;veto=否決;protest=抗議;strike=罷工|support
分手、分離|breakup=分手、解散;divorce=離婚;separation=分居、分離;split=分裂|reunion
收買、腐敗|bribe=賄賂;corrupt=使腐敗;tempt=引誘
情誼、關係|brotherhood=兄弟情誼;fellowship=夥伴情誼;friendship;solidarity=團結;bond=情感連結;intimacy=親密
繞過、避開|bypass=繞道、避開;avoid;skip=略過;evade=規避;detour=繞路
慶典、嘉年華|carnival=嘉年華;festival;parade=遊行;fair=市集、博覽會;celebration=慶祝
巧合、意外|coincidence=巧合;accident;chance=偶然;luck=運氣
口語的、非正式的|colloquial=口語的;informal=非正式的;conversational=會話的;casual=隨意的|formal
屍體|corpse=屍體;carcass=動物屍體;remains=遺骸;body
關聯|correlation=統計上的相關;connection=關聯;link=連結;association=聯想、關聯;relationship=關係;relevance=相關性
取締、鎮壓|crackdown=取締;raid=突擊搜查;ban=禁令;suppression=鎮壓;curfew=宵禁
違約、未履行|default=拖欠、違約;breach=違反合約;fail;neglect=疏忽
部署、配置|deploy=部署;position=安置;arrange;station=派駐;mobilize=動員
異議|dissent=異議;disagreement;objection=反對;protest=抗議;opposition=反對|consent,agreement
自我、認同|ego=自我、自尊;self;identity=身分認同;personality=個性
抬高、提升|elevate=提升;raise;lift;hoist=吊起;uplift=提振|lower
公平|equity=公平、股權;equality=平等;fairness=公正;justice=正義|injustice,inequality
施加、運用|exert=施加（力量、影響）;apply=應用;exercise=行使（權利）;wield=掌握（權力）;employ=使用
更遠|farther=距離更遠;further=更進一步;beyond=超過
流利、口才|fluency=流利;eloquence=口才;rhetoric=修辭、花言巧語
大驚小怪|fuss=大驚小怪;bother=麻煩;commotion=騷動;ado=忙亂
奔跑、衝|gallop=馬疾馳;sprint=短跑衝刺;jog=慢跑;dash=衝刺;rush=匆忙趕;trot=小跑步;race=飛奔
善意、友好|goodwill=善意;kindness;friendliness=友善;benevolence=仁慈|hostility
障礙、缺陷|handicap=障礙、不利條件;disability=身心障礙;obstacle=障礙;disadvantage=不利;barrier=阻礙;impairment=機能損傷
手工藝|handicraft=手工藝品;craft=工藝;workmanship=手藝;pottery=陶藝
總部、機構|headquarters=總部;base=基地;center
繼承人|heir=繼承人;successor=接班人;descendant=後代;beneficiary=受益人
使安靜、安靜|hush=使安靜、別出聲;silence=使沉默;quiet;calm=使平靜;mute=消音
傻瓜|idiot=白痴;fool=傻瓜;moron=笨蛋;ass=蠢蛋|genius
騙子、偽君子|liar=說謊者;hypocrite=偽君子;fraud=騙子、詐欺;cheat=作弊的人;impostor=冒名者
憤怒的|indignant=憤慨（因不公平）;furious=狂怒;outraged=震怒;resentful=怨恨的;angry|calm
使遭受|inflict=inflict A on B 使遭受;impose=強加;cause;subject=subject to 使經歷
不公正|injustice=不公;prejudice=偏見;discrimination=歧視;inequality=不平等|justice
攝取、吸收|intake=攝取量;consumption=消耗量;absorption=吸收
島嶼|isle=小島（詩）;island;islet=小島;peninsula=半島;continent=大陸;mainland=大陸本土
跪、蹲、坐|kneel=跪下;squat=蹲;crouch=蹲伏;bow=鞠躬;bend=彎腰;stoop=俯身
崇高的、高聳的|lofty=崇高、高聳;noble=高尚的;towering=高聳的;high;elevated=高架的|lowly
可測量的|measurable=可測量的;countable=可數的;quantifiable=可量化的|immeasurable
開端|outset=at the outset 一開始;onset=發作、開始（壞事）;beginning;start;origin=起源;threshold=開端、門檻|end
包裹、盒子|parcel=包裹;package=包裹;packet=小包;carton=紙盒;crate=木箱;pack
愛國的、忠誠的|patriotic=愛國的;loyal=忠誠的;nationalistic=民族主義的|treacherous
捏、戳|pinch=捏;poke=戳;nudge=用手肘輕推;squeeze=擠壓;prick=刺;jab=猛戳
石頭|pebble=鵝卵石;stone;rock;boulder=巨石;gravel=碎石
宣傳、廣告|propaganda=政治宣傳;advertisement=廣告;publicity=曝光;commercial=電視廣告;promotion=促銷;campaign=宣傳活動
配額、限額|quota=配額;allowance=限額、津貼;ration=配給量;limit
領域、範圍|realm=領域、王國;field=領域;domain=領域;sphere=範圍;kingdom=王國;territory=領土
投票表決、選舉|referendum=公民投票;election=選舉;poll=民調;ballot=選票;vote
點心、食物|refreshment=點心飲料;snack=零食;dessert=甜點;pastry=酥皮糕點;appetizer=開胃菜
轉達、傳送|relay=轉達;transmit=傳送、傳染;convey=傳達;pass=傳遞;broadcast=廣播;communicate=溝通傳達
反駁、回嘴|retort=回嘴;reply;refute=駁斥;respond=回應;counter=反駁
嚴格檢查|scrutiny=仔細審查;inspection=檢查;examination=檢查;audit=查帳;checkup=健康檢查;survey=調查
眼光短淺的|shortsighted=目光短淺;nearsighted=近視的;blind=盲目的|farsighted
圍攻、攻擊|siege=圍攻;assault=突襲;attack;blockade=封鎖;bombard=轟炸
削減、砍|slash=大幅削減、砍;cut;chop=砍;reduce;trim=刪減
殺死|slay=殺死（文學）;murder=謀殺;execute=處死;kill;assassinate=暗殺;slaughter=屠殺
自殺、死亡|suicide=自殺;death;homicide=殺人;decease=死亡
孤獨|solitude=獨處（自願）;loneliness=孤單;isolation=隔離;privacy=不受打擾|companionship
小隊、團隊|squad=小隊;crew=全體機組員;team;troop=部隊;unit=單位;brigade=旅;panel=專門小組;committee=委員會
懸疑、緊張|suspense=懸疑;tension;uncertainty=不確定;anticipation=期待
濕地|swamp=沼澤;marsh=濕地;wetland=濕地;bog=泥沼
對稱、平衡|symmetry=對稱;balance;proportion=比例;harmony=和諧
論文、文章|thesis=論文;essay=短文;dissertation=博士論文;paper;article=文章
瑣事|trifle=瑣事;detail=細節;triviality=瑣碎小事
看輕、低估|underestimate=低估;underrate=評價過低;belittle=貶低;minimize=輕描淡寫|overestimate
失業的|unemployment=失業;layoff=裁員;joblessness=失業|employment
否決、禁止|veto=否決;reject;prohibit=禁止;forbid;refuse|approve
嘔吐、吐|vomit=嘔吐;spit=吐口水;sneeze=打噴嚏;cough=咳嗽
打鬥、摔角|wrestle=摔角、掙扎 wrestle with;struggle=掙扎;grapple=扭打、設法解決;fight;boxing=拳擊（名詞）
新鮮生的|raw=生的、未加工;uncooked=沒煮的;crude=未提煉的;fresh|cooked
怪人、怪物|freak=怪人;eccentric=怪人;monster=怪物;beast=野獸
使恢復、使清新|refresh=使恢復精神;renew=更新;revive=使甦醒;recharge=充電;energize=使有活力|exhaust
使住院、治療|hospitalize=使住院;treat=治療;cure=治癒;heal=癒合;diagnose=診斷
醫生|physician=內科醫師;surgeon=外科醫生;practitioner=執業人員;doctor;specialist=專科醫生;veterinarian=獸醫;psychiatrist=精神科醫師
藥|pill=藥丸;capsule=膠囊;tablet=藥片;medicine;medication=藥物;dose=一劑;vaccine=疫苗
學生|freshman=大一生;sophomore=大二生;junior=大三生;senior=大四生;undergraduate=大學生;graduate=畢業生
武裝的、軍事的|martial=軍事的、戰爭的;military=軍隊的;armed=武裝的;naval=海軍的|civilian
艦隊、軍隊|fleet=艦隊;navy=海軍;army=陸軍;troop=部隊;force;marine=海軍陸戰隊
船上、機上|aboard=在船（機）上;abroad=在國外
海外|overseas=在海外;abroad=在國外;offshore=近海的;foreign
排出物、廢氣|emission=排放;exhaust=廢氣;discharge=排放;fume=濃煙;pollutant=污染物
大罐、瓶|jug=水壺（有柄）;kettle=煮水壺;pitcher=水罐;vase=花瓶;pot;bottle;jar
房間|chamber=會議室、房間;suite=套房;attic=閣樓;basement=地下室;cellar=地窖;room;hall
原子、分子|atom=原子;molecule=分子;particle=粒子;cell=細胞
慶賀、致敬|hail=歡呼、讚揚;salute=敬禮;cheer=歡呼;welcome;greet
利用、控制|harness=利用（自然力）;exploit=開發、剝削;utilize=利用;control;channel=引導
敬意、貢獻|tribute=致敬;homage=敬意;honor;memorial=紀念碑;dedication=獻詞
基礎建設、設施|infrastructure=基礎建設;facility=設施;utility=水電公用事業;framework=架構
醒來|waken=醒來;awaken=喚醒;rouse=叫醒;arouse=喚起;awake
化妝品|cosmetics=化妝品;makeup=化妝;lipstick=口紅;lotion=乳液
否則、代替|otherwise=否則;else;instead=反而;alternatively=或者
主席、領導人|chairperson=主席;president;mayor=市長;governor=州長;chief;chancellor=總理、校長
作弊的、狡詐手段|fraud=詐欺;deceit=欺騙;deception=騙局;trickery=耍詐;swindle=詐騙|honesty
幼苗|bud=芽、花苞;sprout=新芽;seedling=幼苗;shoot=嫩芽;twig=細枝;branch=樹枝
破產、沒錢的|bankrupt=破產;broke=沒錢（口語）;penniless=身無分文|wealthy
破舊的|shabby=破舊、衣衫襤褸;ragged=破爛;rusty=生鏽、生疏的
下巴|jaw=下顎;chin=下巴`;
var ROOT=`spect,spec,spic|看|in[spect]=往內=檢查;re[spect]=回頭=尊敬;su[spect]=從下=懷疑;ex[pect]=往外=期待;pro[spect]=往前=前景;a[spect]=朝向=方面;retro[spect]=往後=回顧;per[spect]ive=透過=觀點;[spect]acle==奇觀;[spect]ator==觀眾;con[spic]uous=全部=顯眼的
tract|拉|at[tract]=朝向=吸引;dis[tract]=拉開=使分心;ex[tract]=往外=提取;con[tract]=一起=合約、收縮;abs[tract]=離開=抽象的;sub[tract]=往下=減去;re[tract]=往回=撤回;de[tract]=往下=減損;[tract]or==牽引機
ject|丟|re[ject]=往回=拒絕;pro[ject]=往前=計畫、投射;in[ject]=往內=注射;ob[ject]=對著=反對;sub[ject]=在下=使服從、科目;e[ject]=往外=彈出
duce,duct|引導|pro[duce]=往前=生產;re[duce]=往回=減少;in[duce]=往內=誘使;de[duce]=往下=推論;intro[duce]=向內=介紹;se[duce]=分開=引誘;con[duct]=一起=進行、傳導;ab[duct]=離開=綁架
pose,pon|放|com[pose]=一起=組成;ex[pose]=往外=暴露;op[pose]=對著=反對;im[pose]=往上=強加;pro[pose]=往前=提議;dis[pose]=分開=處理掉;sup[pose]=在下=認為;op[pon]ent=對著=對手;post[pone]=往後=延期;com[pon]ent=一起=零件
spire|呼吸|in[spire]=吸進=激勵;ex[pire]=吐盡=到期;a[spire]=朝著=渴望;con[spire]=一起=共謀;per[spire]=穿過=流汗;re[spir]atory=再=呼吸的
clude,clus|關|in[clude]=往內=包括;ex[clude]=往外=排除;con[clude]=全部=下結論;se[clude]=分開=隔絕;ex[clus]ive=往外=獨占的;con[clus]ion=全部=結論
scribe,script|寫|de[scribe]=寫下=描述;pre[scribe]=事先=開藥方;sub[scribe]=在下面簽名=訂閱;in[scribe]=往內=銘刻;pro[scribe]=公開=禁止;manu[script]=手=手稿;[script]==劇本
port|搬、帶|im[port]=往內=進口;ex[port]=往外=出口;trans[port]=跨越=運輸;sup[port]=從下=支持;re[port]=往回=報告;de[port]=離開=驅逐出境;[port]able==可攜帶的
fuse|倒、流|con[fuse]=一起=混淆;re[fuse]=往回=拒絕;dif[fuse]=分開=擴散;in[fuse]=往內=注入;trans[fus]ion=跨越=輸血;[fuse]==熔化、保險絲
path,pathy|感覺、病|sym[pathy]=一起=同情;em[pathy]=進入=同理心;a[pathy]=沒有=冷漠;anti[pathy]=反對=反感;[path]etic==可憐的;psycho[path]=心理=精神病態者
mit,miss|送|ad[mit]=朝向=承認、准入;per[mit]=穿過=允許;sub[mit]=往下=提交、屈服;com[mit]=一起=犯下、承諾;o[mit]=略過=遺漏;e[mit]=往外=排放;trans[mit]=跨越=傳送、傳染;dis[miss]=分開=解雇、解散;[miss]ion==任務;[miss]ile==飛彈
sume,sumpt|拿|as[sume]=朝向=假設;con[sume]=全部=消耗;pre[sume]=事先=推定;re[sume]=再=重新開始;con[sumpt]ion=全部=消耗量
pel,puls|推、驅使|com[pel]=一起=強迫;ex[pel]=往外=驅逐;re[pel]=往回=擊退;pro[pel]=往前=推進;dis[pel]=分開=驅散;im[puls]e=往內=衝動;com[puls]ory=一起=義務的
ceive,cept,cap|拿、抓|re[ceive]=往回=收到;per[ceive]=完全=察覺;con[ceive]=一起=構想;de[ceive]=離開=欺騙;ac[cept]=朝向=接受;ex[cept]=往外=除了;inter[cept]=在中間=攔截;con[cept]=一起=概念;[cap]ture==捕捉;[cap]able==有能力的
vert,vers|轉|con[vert]=全部=轉換;di[vert]=分開=轉移;in[vert]=往內=倒轉;a[vert]=離開=避開;re[verse]=往回=顛倒;di[verse]=分開=多樣的;ad[verse]=對著=不利的;uni[verse]=單一=宇宙;[vers]atile==多才多藝的;contro[vers]y=相反=爭議
press|壓|de[press]=往下=使沮喪;ex[press]=往外=表達;im[press]=往內=使印象深刻;op[press]=對著=壓迫;sup[press]=在下=鎮壓、忍住;com[press]=一起=壓縮;[press]ure==壓力
quire,quis,quest|尋求、問|ac[quire]=朝向=獲得;in[quire]=往內=詢問;re[quire]=再=需要;con[quer]=全部=征服;in[quis]itive=往內=愛追問的;ex[quis]ite=往外=精緻的;re[quest]=再=請求
dict|說|pre[dict]=事先=預測;contra[dict]=相反=反駁、矛盾;ad[dict]=朝向=上癮者;ver[dict]=真實=判決;in[dic]ate=往內=指出;[dict]ate==口述、支配;[dict]ator==獨裁者;de[dic]ate=離開=奉獻
cede,ceed,cess|走|pre[cede]=在前=在…之前;pro[ceed]=往前=繼續進行;suc[ceed]=在後=成功、繼承;ex[ceed]=超出=超過;con[cede]=一起=讓步;re[cede]=往後=後退;ac[cess]=朝向=進入、使用權;ex[cess]=超出=過量;re[cess]ion=往後=經濟衰退
tain,ten|握、保持|ob[tain]=對著=獲得;re[tain]=往回=保留;con[tain]=一起=包含;sus[tain]=從下=支撐;main[tain]=手=維持;de[tain]=離開=拘留;enter[tain]=之間=娛樂;abs[tain]=離開=戒除;[ten]ant==房客
tend,tens,tent|伸展|ex[tend]=往外=延伸;in[tend]=往內=打算;at[tend]=朝向=出席、照料;pre[tend]=往前=假裝;con[tend]=一起=競爭、主張;in[tense]=往內=強烈的;[tend]ency==傾向;[tens]ion==緊張
pend,pens|懸掛、秤|de[pend]=往下=依靠;sus[pend]=在下=暫停、懸掛;ex[pend]=往外=花費;com[pens]ate=一起=補償;dis[pense]=分開=分配;[pend]ing==懸而未決的;in[dispens]able=不=不可或缺的
volve,volut|轉、捲|in[volve]=往內=牽涉;e[volve]=往外=演化;re[volve]=再=旋轉;re[volt]=往回=反叛;re[volut]ion=再=革命
sign|記號|de[sign]=畫下=設計;re[sign]=撤回=辭職;as[sign]=朝向=分配;con[sign]=一起=託付;[sign]ificant==重大的;[sign]ature==簽名;de[sign]ate=畫下=指定
merge,mers|沉、浸|e[merge]=往外=出現;sub[merge]=在下=淹沒;im[merse]=往內=使沉浸;[merge]==合併;e[merg]ency=往外=緊急情況
fer|帶、拿|re[fer]=往回=提到、參考;pre[fer]=在前=偏好;in[fer]=往內=推論;con[fer]=一起=商談、授予;trans[fer]=跨越=轉移;de[fer]=離開=延後;suf[fer]=在下=受苦;of[fer]=朝向=提供;dif[fer]=分開=不同;[fert]ile==肥沃的
sist,stit,st|站|in[sist]=在上=堅持;per[sist]=完全=堅持不懈;re[sist]=往回=抵抗;as[sist]=朝向=協助;con[sist]=一起=由…組成;con[stit]ute=一起=構成;sub[stit]ute=在下=代替;in[stit]ute=在內=機構、設立;ob[st]acle=對著=障礙;con[st]ant=一起=持續的
stru,struct|建造|con[struct]=一起=建造;in[struct]=往內=教導、指示;ob[struct]=對著=阻礙;de[stroy]=往下=毀滅;[struct]ure==結構;in[stru]ment=往內=儀器、樂器
gress,grad|走、步|pro[gress]=往前=進步;ag[gress]ive=朝向=好鬥的;con[gress]=一起=國會;re[gress]=往後=退步;[grad]ual==逐漸的;[grad]uate==畢業;in[gred]ient=往內=成分
rupt|破|inter[rupt]=在中間=打斷;e[rupt]=往外=爆發;cor[rupt]=全部=腐敗的;ab[rupt]=離開=突然的;dis[rupt]=分開=使中斷;bank[rupt]=銀行=破產的
form|形狀|re[form]=再=改革;trans[form]=跨越=徹底改變;con[form]=一起=遵從;in[form]=往內=通知;per[form]=完全=表演、執行;uni[form]=單一=制服、一致的;[form]ula==公式
firm|堅固|con[firm]=完全=確認;af[firm]=朝向=斷言;[firm]==堅定的、公司;in[firm]=不=體弱的
flect,flex|彎|re[flect]=往回=反射、反省;de[flect]=離開=使偏斜;[flex]ible==有彈性的
flict|打|con[flict]=一起=衝突;in[flict]=往內=施加（痛苦）;af[flict]=朝向=使受苦
flu,flux|流|in[flu]ence=往內=影響;af[flu]ent=朝向=富裕的;[flu]ent==流利的;[flu]id==液體;[flu]ctuate==波動;super[flu]ous=超過=多餘的
cis,cide|切、殺|de[cide]=切斷=決定;pre[cise]=事先=精確的;con[cise]=一起=簡潔的;sui[cide]=自己=自殺;pesti[cide]=害蟲=殺蟲劑;homi[cide]=人=殺人;[sciss]ors==剪刀
vade,vas|走|in[vade]=往內=入侵;e[vade]=往外=逃避;per[vade]=遍及=瀰漫;in[vas]ion=往內=入侵
vene,vent|來|inter[vene]=在中間=介入;pre[vent]=事先=預防;in[vent]=往內=發明;con[vent]ion=一起=大會、慣例;ad[vent]ure=朝向=冒險;con[ven]ient=一起=方便的;re[ven]ue=往回=營收;e[vent]=往外=事件;a[ven]ue=朝向=大道
vid,vis,view|看|super[vise]=在上=監督;re[vise]=再=修訂;pro[vide]=事先=提供;e[vid]ent=往外=明顯的;en[vis]ion=進入=展望;[vis]ual==視覺的;[vis]ible==看得見的;inter[view]=互相=面談;tele[vis]ion=遠=電視
voc,voke,vok|叫、聲音|pro[voke]=往前=激怒;e[voke]=往外=喚起;re[voke]=往回=撤銷;ad[voc]ate=朝向=提倡;[voc]al==聲音的;[voc]ation==天職;[voc]abulary==字彙
viv,vit|活、生命|sur[viv]e=超越=存活;re[viv]e=再=復活;[viv]id==生動的;[vit]al==極重要的;[vit]amin==維他命
cred|相信|[cred]it==信用、學分;[cred]ible==可信的;in[cred]ible=不=難以置信的;[cred]ulous==輕信的;[cred]entials==資格證明
cur,cour|跑|oc[cur]=朝向=發生;re[cur]=再=復發;in[cur]=往內=招致;con[cur]=一起=同意;ex[cur]sion=往外=遠足;[cur]rent==水流、目前的;[cur]riculum==課程
cern,cret,creet|分辨、分開|con[cern]=一起=關心;dis[cern]=分開=辨別;se[cret]=分開=秘密;dis[creet]=分開=謹慎的;dis[crim]inate=分開=歧視
cogn,gno|知道|re[cogn]ize=再=認出;[cogn]itive==認知的;i[gno]re=不=忽視;i[gno]rant=不=無知的;dia[gno]se=透過=診斷;ac[know]ledge=朝向=承認
sci|知道|con[sci]ous=一起=有意識的;con[sci]ence=一起=良心;con[sci]entious=一起=認真盡責的;[sci]ence==科學
sent,sens|感覺|con[sent]=一起=同意;re[sent]=再=怨恨;dis[sent]=分開=異議;as[sent]=朝向=贊同;[sens]ible==明智的;[sens]itive==敏感的;[sent]iment==情感;[sens]ation==感覺、轟動
serv|保存、服務|pre[serv]e=事先=保存;re[serv]e=往回=預訂、保留;con[serv]e=一起=節約、保育;de[serv]e=完全=應得;ob[serv]e=對著=觀察、遵守
sequ,secut|跟隨|con[sequ]ence=一起=後果;sub[sequ]ent=在後=隨後的;con[secut]ive=一起=連續的;per[secut]e=徹底=迫害;pro[secut]e=往前=起訴;ex[ecut]e=往外=執行;[sequ]ence==順序
solve,solut|鬆開|re[solve]=再=解決、決心;dis[solve]=分開=溶解、解散;ab[solut]e=離開=絕對的;[solut]ion==解決辦法;[solve]==解決
spond|承諾|re[spond]=往回=回應;corre[spond]=互相=符合、通信;[spons]or==贊助者;re[spons]ible=往回=負責的
stinct,sting|刺|ex[tinct]=往外=絕種的;dis[tinct]=分開=明顯不同的;in[stinct]=內在=本能;ex[ting]uish=往外=熄滅;dis[ting]uish=分開=區分
sult|跳|re[sult]=往回=結果;in[sult]=往上=侮辱;as[sault]=朝向=攻擊
tribute|給|con[tribute]=一起=貢獻、促成;dis[tribute]=分開=分發;at[tribute]=朝向=歸因於;[tribute]==敬意
tort,torq|扭|dis[tort]=分開=扭曲;[tort]ure==折磨;ex[tort]=往外=勒索;re[tort]=往回=反駁;[tor]ment==折磨
mot,mov,mob|動|pro[mot]e=往前=升遷、推廣;de[mot]e=往下=降職;re[mot]e=往後=遙遠的;[mot]ive==動機;e[mot]ion=往外=情緒;[mob]ile==可移動的;com[mot]ion=一起=騷動
migr|遷移|im[migr]ate=往內=移入;e[migr]ate=往外=移出;[migr]ate==遷徙
min|小|[min]or==次要的;[min]imum==最小值;[min]imize==減到最少;di[min]ish=分開=減少;[min]ority==少數;[min]iature==縮小模型
min2|突出|pro[min]ent=往前=傑出、顯眼的;e[min]ent=往外=德高望重的;im[min]ent=往內=即將發生的
leg,lig,lect|選、讀|e[lect]=往外=選舉;se[lect]=分開=挑選;col[lect]=一起=收集;neg[lect]=不=忽略;intel[lect]=之間=智力;e[leg]ant=往外=優雅的;e[lig]ible=往外=有資格的;[lect]ure==講課;di[lig]ent=分開=勤奮的
log,logue|說、學問|dia[logue]=穿過=對話;mono[logue]=單一=獨白;apo[log]y=離開=道歉;psycho[log]y=心理=心理學;eco[log]y=環境=生態學;[log]ic==邏輯
loqu,locut|說|e[loqu]ent=往外=口才好的;col[loqu]ial=一起=口語的
mand,mend|命令、委託|com[mand]=一起=命令;de[mand]=往下=要求;recom[mend]=再=推薦;com[mend]=一起=稱讚;[mand]atory==強制的
medi|中間|[medi]ate==調停;im[medi]ate=沒有=立即的;inter[medi]ate=之間=中級的;[medi]eval==中世紀的;[medi]um==媒介
mort|死|[mort]al==會死的;im[mort]al=不=不朽的;[mort]gage==抵押、房貸;[mort]ality==死亡率
nat,nasc|出生|in[nat]e=內在=天生的;[nat]ive==本地的;[nat]ion==國家;inter[nat]ional=之間=國際的
nounce,nunc|說、報告|an[nounce]=朝向=宣布;pro[nounce]=往前=發音、宣判;de[nounce]=往下=譴責;re[nounce]=往回=放棄
nov|新|in[nov]ate=往內=創新;re[nov]ate=再=翻新;[nov]el==新奇的、小說;[nov]ice==新手
oper|工作|co[oper]ate=一起=合作;[oper]ate==操作;[oper]a==歌劇
part|部分、分開|a[part]=離開=分開;de[part]=離開=出發;com[part]ment=一起=隔間;[part]icipate==參與;im[part]ial=不=公正的;[part]ial==部分的、偏袒的
ped,pod|腳|ex[ped]ition=往外=遠征;im[ped]e=往內=妨礙;[ped]estrian==行人;[ped]al==踏板
pet|尋求|com[pet]e=一起=競爭;ap[pet]ite=朝向=胃口;[pet]ition==請願;re[peat]=再=重複;com[pet]ent=一起=勝任的
phon|聲音|sym[phon]y=一起=交響樂;micro[phon]e=小=麥克風;tele[phon]e=遠=電話
photo|光|[photo]graph==照片;[photo]copy==影印;[photo]grapher==攝影師;[photo]synthesis=一起放=光合作用
graph,gram|寫、畫|[graph]==圖表;[graph]ic==生動的、圖像的;bio[graph]y=生命=傳記;auto[graph]=自己=親筆簽名;geo[graph]y=土地=地理;para[graph]=旁邊=段落;photo[graph]=光=照片;dia[gram]=穿過=圖解;pro[gram]=事先=節目、程式;tele[gram]=遠=電報;[gramm]ar==文法
plic,ply,plex|摺|com[plic]ated=一起=複雜的;im[ply]=往內=暗示;ex[plic]it=往外=明確的;im[plic]it=往內=含蓄的;ap[ply]=朝向=申請、應用;multi[ply]=多=相乘;com[plex]=一起=複雜的;re[ply]=往回=回覆;du[plic]ate=二=複製
ple,plet,pli|填滿|com[plete]=全部=完成;de[plete]=離開=耗盡;im[ple]ment=往內=實施;sup[ple]ment=在下=補充;com[ple]ment=一起=補足、相配;com[pli]ment=一起=稱讚;ac[compli]sh=朝向=完成;[plent]y==大量
popul,publ|人民|[popul]ation==人口;[popul]ar==受歡迎的;[popul]ous==人口稠密的;[publ]ish==出版;re[publ]ic=事務=共和國
dem|人民|[dem]ocracy==民主;epi[dem]ic=在人群上=流行病;pan[dem]ic=全部=全球大流行;en[dem]ic=在內=地方性的
prehend,pris|抓|com[prehend]=全部=理解;ap[prehend]=朝向=逮捕、憂慮;com[prise]=一起=包含;enter[prise]=之間=企業;sur[prise]=在上=驚訝;im[pris]on=往內=監禁
prob,prov|測試、證明|ap[prov]e=朝向=贊成;dis[prov]e=相反=反證;[prob]able==很可能的;[prob]e==探查
rect,reg|直、統治|cor[rect]=完全=正確的;di[rect]=分開=指導;e[rect]=往外=豎立;[reg]ulate==管制;[reg]ion==地區;[reg]ime==政權
rid,ris|笑|[rid]icule==嘲笑;[rid]iculous==荒謬的
sect|切|in[sect]=往內=昆蟲;inter[sect]ion=之間=十字路口;[sect]ion==部分;dis[sect]=分開=解剖
simil,simul,semb|相似、一起|[simil]ar==相似的;as[simil]ate=朝向=同化、吸收;[simul]ate==模擬;[simul]taneous==同時的;re[semb]le=再=像;as[semb]le=朝向=集合、組裝
soci|社交|as[soci]ate=朝向=聯想、結交;[soci]able==愛交際的;[soci]ety==社會;[soci]ology==社會學
struct,strict,string|拉緊|re[strict]=往回=限制;di[strict]=分開=行政區;con[strict]=一起=收緊;[strict]==嚴格的;re[strain]=往回=克制;con[strain]=一起=約束
tact,tang,tag|接觸|con[tact]=一起=聯絡;in[tact]=沒有=完好無缺的;con[tag]ious=一起=傳染的;[tang]ible==摸得到的;[tact]==圓滑
tect|蓋|pro[tect]=往前=保護;de[tect]=離開=偵測;archi[tect]=主要=建築師
tempor,temp|時間|con[tempor]ary=一起=當代的;[tempor]ary==暫時的;[temp]o==節奏
termin|界線、結束|de[termin]e=完全=決定;ex[termin]ate=往外=滅絕;[termin]ate==終止;[termin]al==末期的、航廈
terr|土地|[terr]itory==領土;[terr]ain==地形;[terr]ace==露台;medi[terr]anean=中間=地中海的
terr2,terri|害怕|[terri]fy==使恐懼;[terri]ble==可怕的;[terr]or==恐怖;de[ter]=離開=嚇阻
test|證明、見證|pro[test]=往前=抗議;con[test]=一起=比賽、爭奪;[test]ify==作證;[test]imony==證詞;at[test]=朝向=證實;de[test]=往下=厭惡
turb|攪亂|dis[turb]=分開=打擾;[turb]ulent==動盪的
vac,van,void|空|e[vac]uate=往外=撤離;[vac]ant==空著的;[vac]uum==真空;[vac]ation==假期;[van]ish==消失;a[void]=離開=避免
val,vail|強壯、價值|e[val]uate=往外=評估;pre[vail]=在前=盛行、戰勝;a[vail]able=朝向=可取得的;[val]id==有效的;equi[val]ent=相等=等同的;in[val]uable=無法=無價的
ver|真實|[ver]ify==查證;[ver]dict==判決
via,vey,voy|路|con[vey]=一起=傳達;de[via]te=離開=偏離;ob[vi]ous=對著=明顯的;pre[vi]ous=事先=之前的;en[voy]=進入=使者;tri[vi]al=三=瑣碎的
vict,vinc|征服、贏|con[vinc]e=完全=使相信;con[vict]=完全=判有罪;[vict]ory==勝利;in[vinc]ible=不=無敵的;[vict]im==受害者
manu,mani|手|[manu]facture==製造;[mani]pulate==操縱;[manu]al==手動的、手冊;[manu]script==手稿;e[man]cipate=往外=解放
fact,fect,fic|做|ef[fect]=往外=效果;af[fect]=朝向=影響;in[fect]=往內=感染;de[fect]=離開=缺陷;per[fect]=完全=完美的;suf[fic]ient=在下=足夠的;ef[fic]ient=往外=有效率的;pro[fic]ient=往前=精通的;[fact]or==因素;arti[fic]ial=技藝=人工的
fid|信任|con[fid]ent=完全=有自信的;con[fid]e=完全=吐露心事;con[fid]ential=完全=機密的;dif[fid]ent=分開=沒自信的;[fid]elity==忠誠
fin|結束、界限|de[fin]e=往下=下定義;con[fin]e=一起=限制;in[fin]ite=不=無限的;re[fin]e=再=精煉、改善;[fin]ite==有限的;[fin]ance==財務
found,fund|底、基礎|pro[found]=往前=深刻的;[found]ation==基礎、基金會;[fund]amental==根本的;[fund]==資金
gen|產生、種類|[gen]erate==產生;[gen]uine==真正的;[gen]erous==慷慨的;[gen]etic==基因的;in[gen]ious=內在=巧妙的;indi[gen]ous=在內=原住民的;homo[gen]eous=相同=同種類的
grat,grac|感謝、喜悅|[grat]itude==感激;con[grat]ulate=一起=恭喜;[grat]eful==感激的;[grac]eful==優雅的;[grat]ify==使滿足
hab,hib|有、居住|in[hab]it=在內=居住;in[hib]it=往內=抑制;pro[hib]it=往前=禁止;ex[hib]it=往外=展示;[hab]itat==棲息地
her,hes|黏|ad[her]e=朝向=黏著、遵守;co[her]ent=一起=連貫的;in[her]ent=在內=與生俱來的;[hes]itate==猶豫
ann,enn|年|[ann]ual==每年的;[ann]iversary==週年紀念;cent[enn]ial=百=百年紀念
aud|聽|[aud]ience==聽眾;[aud]itorium==禮堂;[aud]ition==試鏡;[aud]ible==聽得見的
bio|生命|anti[bio]tic=對抗=抗生素;[bio]logy==生物學;[bio]graphy==傳記;sym[bio]tic=一起=共生的
circ,cycl|圓、環|[circ]ulate==循環、流通;[circ]uit==電路;[circ]umstance==情況;re[cycl]e=再=回收;en[cycl]opedia=進入=百科全書
corp|身體|in[corp]orate=往內=納入;[corp]oration==公司;[corp]se==屍體
civ|公民|[civ]ilization==文明;[civ]il==公民的;[civ]ic==市民的
don,dat,dit|給|[don]ate==捐贈;tra[dit]ion=跨越=傳統;ad[dit]ion=朝向=增加;e[dit]ion=往外=版本
equ,equi|相等|ad[equ]ate=朝向=足夠的;[equ]ivalent==等同的;[equ]ator==赤道;in[equ]ality=不=不平等`;
var NEAR=`expand:往四面八方「變大」：面積、規模、業務 expand business/extend:往一個方向「拉長」：時間、期限、道路、手 extend the deadline/expend:花掉時間、精力、金錢（正式）expend energy/extent:名詞：範圍、程度 to some extent
extent:名詞：延伸到哪裡＝程度、範圍 to some extent/extension:名詞：延長、延期；分機 an extension of the deadline/expansion:名詞：擴張、膨脹 economic expansion
rise:自己上升，不接受詞 prices rise/raise:把東西舉起、提高 raise prices/arise:問題、狀況「出現」 problems arise
ensure:確保「事情」會發生 ensure safety/insure:向保險公司投保 insure a car/assure:向「人」保證讓他放心 assure you that
affect:動詞「影響」 affect health/effect:名詞「效果、影響」 have an effect on
adapt:改自己去適應 adapt to；改編/adjust:小幅微調 adjust the seat/adopt:採用整套做法；收養 adopt a policy
preserve:保持原狀不讓它壞 preserve food/reserve:先留著以後用；預訂 reserve a table/conserve:省著用、保育 conserve water
economic:經濟「上」的 economic growth/economical:省錢的、划算的 an economical car
historic:歷史上「重大」的 a historic moment/historical:「跟歷史有關」的 historical novels
continual:一再發生，中間有停 continual complaints/continuous:完全沒有中斷 continuous rain
sensible:明智、講道理的 a sensible choice/sensitive:敏感、容易受影響 sensitive skin
considerable:相當大的量 a considerable sum/considerate:替別人著想、體貼的
respectable:值得別人尊敬、正派的/respectful:對別人很有禮貌 be respectful to/respective:各自的 their respective homes
imaginative:很有想像力的（人、作品）/imaginary:只存在想像中、虛構的/imaginable:想像得到的 every imaginable way
industrial:工業的 industrial waste/industrious:勤奮的（人）
successful:成功的/successive:一個接一個、連續的 three successive wins
memorable:值得記住、難忘的/memorial:紀念的；紀念碑/memorize:動詞：背下來
farther:指實際「距離」更遠/further:更進一步、額外的 further information（距離也可用）
later:時間上「之後」 see you later/latter:兩者中的「後者」 the latter/lately:「最近」，配完成式
beside:在…旁邊 sit beside me/besides:除此之外還有 besides English
lie:躺、位於，不接受詞 lie-lay-lain/lay:把東西放下，要接受詞 lay-laid-laid
wake:醒來、叫醒，最常用 wake up/awake:形容詞「醒著的」 stay awake/awaken:喚起意識、興趣（書面）
alike:形容詞「相像」，不放名詞前 look alike/like:介系詞「像…一樣」 like me
alone:「一個人」，講事實 live alone/lonely:覺得「寂寞」 feel lonely/lone:放名詞前「唯一的、孤單的」
alive:「還活著」，不放名詞前 stay alive/live:活的、現場的 live animals/living:「在世的、生活的」 living things/lively:活潑熱鬧的
asleep:「睡著了」，不放名詞前 fall asleep/sleepy:「想睡」/sleep:動詞、名詞「睡覺」
remain:「仍然是」，自己保持 remain calm/retain:把東西「保留住」 retain heat
accept:接受/except:除了…以外/expect:預期、期待
access:接近、使用的權利 access to/excess:過量 an excess of
advice:名詞「建議」，不可數/advise:動詞 advise sb to V
prove:動詞「證明」 prove that/proof:名詞「證據」
believe:動詞「相信」 believe in/belief:名詞「信念」
relieve:動詞「減輕」 relieve pain/relief:名詞「鬆一口氣、救濟」
emigrate:從本國「移出」 emigrate from/immigrate:「移入」別國 immigrate to/migrate:遷徙（人或候鳥）
precede:走在…「之前」/proceed:「繼續」往下進行 proceed to
elect:投票選出/select:精挑細選
effective:有「效果」的/efficient:省時省力、效率高的
moral:道德的；寓意/morale:士氣
personal:個人的/personnel:全體員工、人事
principal:主要的；校長/principle:原則
stationary:靜止不動的/stationery:文具
complement:補足、搭配得剛好/compliment:稱讚/supplement:額外補充
loose:形容詞「鬆的」/lose:動詞「弄丟、輸」/loosen:動詞「放鬆、鬆開」
device:名詞「裝置」/devise:動詞「想出、設計」
breath:名詞「一口氣」/breathe:動詞「呼吸」
bath:名詞「泡澡」/bathe:動詞「浸泡、洗」
cloth:布（不可數）/clothes:衣服（複數）/clothing:衣物總稱（不可數）/clothe:動詞「給…衣服穿」
custom:習俗/customs:海關/costume:戲服、傳統服裝
desert:沙漠；動詞「拋棄」/dessert:甜點
dairy:乳製品的/diary:日記
quite:相當/quiet:安靜的/quit:停止、辭掉 quit V-ing
formal:正式的/former:前者；前任的 the former
through:穿過、透過/thorough:徹底的 a thorough check/throughout:遍及、整個期間
thought:想法；think 的過去式/though:雖然/although:雖然（較正式，多放句首）
tend:有…傾向 tend to V/trend:名詞「趨勢」
award:經評選頒發 award a prize/reward:回報、酬勞 reward sb for
rob:搶「人或地方」 rob sb of sth/steal:偷「東西」 steal sth from sb
damage:損壞東西/damn:咒罵
floor:地板、樓層/flour:麵粉
glance:很快看一眼 glance at/glimpse:一瞬間瞥見 catch a glimpse of/glare:怒視 glare at/gaze:出神地長看
peek:偷看一下/peep:從小縫偷看/peer:瞇眼細看 peer into；同儕
trace:追查來源 trace…to；痕跡/track:追蹤去向 keep track of/trail:尾隨；小徑、拖痕
crash:猛烈撞毀 a car crash/clash:衝突、抵觸 clash with/crush:壓碎/smash:打碎
slam:用力「甩上」 slam the door/slap:用手掌「摑」/snap:啪地「折斷」
tumble:翻滾著跌下/stumble:腳絆到踉蹌 stumble over/fumble:笨手笨腳地摸找
flush:因熱、激動而臉紅；沖水/blush:因害羞而臉紅
glide:平順無聲地滑行/slide:沿表面滑 slide down/slip:不小心滑倒
shrink:縮小、縮水/shrivel:乾掉皺縮
grip:用力握住（動作、力道）/grasp:抓住；「理解」 grasp the idea/grab:一把抓走
sparkle:鑽石般閃閃發亮/spark:火花；引發 spark a debate
drip:一滴一滴地滴/drop:掉落；下降/droop:下垂
stray:走失的 stray dogs/astray:走偏 lead sb astray
crude:粗糙、原始的 crude oil/rude:無禮的 be rude to
rough:粗糙、粗略的/tough:堅韌、艱難的
ragged:衣服破爛的/rugged:地勢崎嶇的；粗獷的
amend:修訂法律、文件 amend a law/mend:修補衣物、關係
move:移動、搬家/remove:移除、拿掉 remove A from B
receive:收到/perceive:察覺、看待 perceive A as B
valuable:很值錢/invaluable:貴到無法估價＝極珍貴（不是沒價值）
famous:有名/infamous:惡名昭彰
flammable:易燃的/inflammable:也是「易燃」，in 不是否定
respond:回應（動作或言語） respond to/reply:回覆（用話或信） reply to/response:名詞「回應」
object:反對 object to V-ing/oppose:反對，直接接受詞 oppose the plan
persist:持續不放棄 persist in/insist:堅持「主張」 insist on/resist:抵抗
compare:比較 compare A with B/contrast:對比出「不同」
assess:評估好壞高低/access:使用權/asset:資產、寶貴的人事物
contain:裝有、含有/consist:由…組成 consist of/comprise:包含、由…構成/constitute:構成（部分→整體）
attain:經努力達到（目標、水準）/obtain:取得（東西、資訊）/sustain:維持下去/retain:保留住
prevent:阻止發生 prevent A from/prohibit:法規禁止/inhibit:抑制
require:需要、要求 be required to/request:客氣地請求/inquire:詢問/acquire:取得、習得
evolve:逐漸演化/involve:牽涉 be involved in/revolve:繞著轉 revolve around
evoke:喚起記憶、情感/provoke:激怒、挑起/invoke:引用法條/revoke:撤銷
ascend:上升、登高/descend:下降；descendant 是後代
import:進口/export:出口
induce:誘使、引起/deduce:推論出/reduce:減少
dissolve:溶解/resolve:解決；下決心 resolve to V
attribute:歸因於 attribute A to B/contribute:促成、貢獻 contribute to/distribute:分發
prescribe:開藥方、規定/describe:描述/subscribe:訂閱 subscribe to
confirm:確認是真的/conform:遵從規範 conform to
exhaust:耗盡、使筋疲力盡/exhibit:展出/exhilarate:使興奮
appreciable:看得出來的、不小的/appreciative:心懷感激的
beneficial:有益的 be beneficial to/beneficent:行善的（少用）
credible:可信的/creditable:值得稱讚的
disinterested:公正無私的/uninterested:沒興趣的
intense:強烈的 intense heat/intensive:密集的 intensive course
momentary:短暫的/momentous:重大的
proceed:繼續進行/process:過程；加工處理
quality:品質/quantity:數量
region:地區/religion:宗教
vacation:假期/vocation:天職
suppose:假定、認為 be supposed to/propose:提議；求婚
personality:個性/personage:名人
transmit:傳送、傳染/transit:運送途中 public transit/transfer:轉移、轉車
transform:徹底改變樣子 transform A into B/transfer:換地方 transfer to
averse:人「不情願」，be averse to risk/adverse:環境、影響「不利」 adverse weather
avert:避開快發生的壞事 avert a crisis/evade:用手段逃避 evade taxes/avoid:一般的避開 avoid mistakes
aversion:打從心裡的厭惡 an aversion to/diversion:轉移、改道；消遣 a traffic diversion
allay:減輕恐懼、疑慮 allay fears/alleviate:減輕痛苦、問題 alleviate poverty/relieve:解除壓力、疼痛 relieve pain
amiable:人個性和氣 an amiable man/amicable:關係、解決方式友好 an amicable divorce
ample:充足有餘 ample time/sample:樣本 a free sample/amplify:放大、增強 amplify the sound
appraise:評估價值或表現 appraise a painting/apprise:通知、告知 apprise him of/praise:稱讚
assent:正式同意 give assent to/consent:答應、准許 parental consent/dissent:不同意、異議 political dissent
ascent:上升、攀登 the ascent of Everest/ascend:動詞：往上爬 ascend the throne
canvas:帆布、畫布/canvass:拉票、做民調 canvass voters
censure:正式譴責 public censure/censor:審查刪減 censor news/censorship:審查制度
childish:幼稚（貶）childish behavior/childlike:天真（褒）childlike wonder
coherent:前後連貫、說得清楚 a coherent argument/cohesive:團結、有凝聚力 a cohesive team/adherent:擁護者
comprise:由…組成 the set comprises/compose:構成；作曲 be composed of/consist:由…組成（consist of）
compulsive:忍不住的 a compulsive liar/compulsory:強制規定的 compulsory education
contemptible:可鄙的（值得被看不起）/contemptuous:看不起別人的 a contemptuous look
credible:可信的 a credible witness/creditable:值得稱讚的 a creditable effort/credulous:容易上當的
definite:明確的 a definite answer/definitive:最權威、定論的 the definitive guide
delusion:自己相信的錯覺（病態）/illusion:看起來像真的錯覺 optical illusion/allusion:暗指、典故
deprecate:表示不贊成、貶低/depreciate:貶值 the yen depreciated
discreet:謹慎、不張揚 be discreet/discrete:分開、獨立的 discrete units
elicit:引出（回答、反應）elicit a response/illicit:非法的 illicit drugs/solicit:請求、募集 solicit donations
eminent:傑出知名 an eminent scholar/imminent:即將發生 imminent danger/immanent:內在固有的
epidemic:流行病（地區爆發）/endemic:地方特有的 endemic to/pandemic:全球大流行
exalt:讚揚、抬高/exult:狂喜 exult in victory
exhaustive:徹底詳盡 an exhaustive study/exhausting:累人的 an exhausting day
flaunt:炫耀 flaunt wealth/flout:藐視、故意違反 flout the law
forceful:有力、有說服力 a forceful speech/forcible:用暴力強行 forcible entry
foreword:書的前言/forward:向前；轉寄
gourmet:美食家（講究）/gourmand:貪吃的人
ingenious:構思巧妙 an ingenious device/ingenuous:天真坦率 an ingenuous smile
ingenuity:巧思、創造力/genuine:真正的 genuine leather/genius:天才
intense:強烈的 intense heat/intensive:密集的 intensive training/extensive:廣泛的 extensive damage
judicial:司法的 judicial system/judicious:明智審慎的 a judicious choice
luxuriant:草木茂盛 luxuriant hair/luxurious:豪華奢侈 a luxurious hotel
persecute:迫害 persecuted for beliefs/prosecute:起訴 prosecute a thief
perspective:觀點 from a new perspective/prospective:可能成為…的 prospective buyers/prospect:前景
prescribe:開藥；規定 prescribe medicine/proscribe:禁止 proscribed by law
prone:容易遭受（壞事）accident prone/liable:有責任；可能 liable to/susceptible:易受影響 susceptible to colds
purposely:故意地/purposefully:有決心、目標明確地
regretful:（人）後悔、遺憾/regrettable:（事）令人遺憾 a regrettable mistake
reverent:虔敬的/reverend:牧師尊稱/reverence:崇敬
sensual:感官享樂的/sensuous:感覺上愉悅的 sensuous music
tortuous:彎彎曲曲 a tortuous road/torturous:折磨人的 torturous wait
urban:都市的 urban areas/urbane:溫文儒雅的 an urbane man
wary:提防、小心 wary of/weary:疲倦厭煩 weary of/leery:懷疑 leery of
incredible:難以置信（驚人）incredible speed/incredulous:表示不信的 an incredulous look
classic:經典的 a classic example/classical:古典的 classical music
electric:用電的 electric car/electrical:和電有關 electrical engineer/electronic:電子的
sensational:轟動的/sensible:明智的/sentimental:感傷、多愁善感
successful:成功的/successive:連續的 three successive days/succession:連續；繼承
valuable:有價值的/invaluable:極珍貴（無價）invaluable advice/worthless:沒價值
literal:字面的 literal meaning/literary:文學的/literate:識字的
human:人的/humane:仁道的 humane treatment/humble:謙虛的
officious:愛管閒事的/official:官方的
alternate:輪流、交替 alternate days/alternative:替代的選擇
adapt:適應、改編/adopt:採用、收養/adept:熟練的 adept at
addict:上癮者/edict:敕令/addiction:上癮
affect:影響（動）/effect:效果（名）/infect:感染
altitude:高度 high altitude/aptitude:天賦 aptitude test/attitude:態度
ascribe:歸因於 ascribe to/subscribe:訂閱 subscribe to/prescribe:開處方
assume:假定、承擔/presume:推定（有根據）/resume:繼續；履歷
casual:隨意的/causal:因果的 causal link
collaborate:合作/corroborate:證實 corroborate the story
command:命令；掌握/commend:表揚/recommend:推薦
conscious:有意識的/conscience:良心/conscientious:認真盡責的
contend:爭辯、競爭/content:內容；滿足/contest:比賽
defer:延後 defer payment/differ:不同/deter:嚇阻 deter crime
detract:減損 detract from/distract:分心 distract attention/extract:抽取
elude:躲過、想不起 elude capture/allude:暗指 allude to/delude:欺騙
emit:發出、排放/omit:省略/remit:匯款
envelop:包住（動）/envelope:信封（名）
formally:正式地/formerly:以前
pedal:踏板/peddle:叫賣
poetry:詩歌/pottery:陶器
reluctant:不情願/relevant:相關的
statue:雕像/statute:法令/stature:身高、聲望
glare:怒目瞪視；刺眼強光 glare at/stare:盯著看 stare at/gaze:凝視（出神、欣賞）gaze at the stars
gleam:微弱柔和的光 a gleam of hope/glitter:閃閃發亮（多點）glittering jewels/glisten:濕潤表面反光 glistening with sweat
glow:穩定發熱發光 glow in the dark/gloom:昏暗；憂鬱 gloom and doom
slide:沿表面滑 slide down/slip:不小心滑倒 slip on ice/glide:平順滑行 glide across/slither:像蛇一樣滑行
tremble:（害怕、激動）發抖/tremor:震顫、小地震/tremendous:巨大的
shatter:粉碎 shatter the glass/scatter:撒、四散 scatter seeds/shred:撕成碎條 shred paper
strain:拉緊、過勞 strain a muscle/restrain:克制、阻止 restrain anger/constrain:限制 constrained by budget
restrict:限定範圍 restrict access/constrict:收縮勒緊 constrict the chest
confine:限制在某範圍、關住 confined to bed/refine:精煉、改良 refine oil/define:下定義
deduce:推論出 deduce from clues/deduct:扣除 deduct tax/induce:引誘、引發 induce sleep
infer:聽者推斷 infer from/imply:說者暗示 imply that
emerge:浮現出來 emerge from/merge:合併 merge with/immerse:浸入、沉迷 immersed in
erupt:爆發（火山、情緒）/disrupt:擾亂 disrupt traffic/corrupt:腐敗/interrupt:打斷
exhale:吐氣/inhale:吸氣/expel:驅逐 expel from school
eradicate:連根拔除（疾病、貧窮）/erase:擦掉 erase data/eliminate:淘汰、排除
prevail:盛行、戰勝 prevail over/prevent:防止 prevent from/prevalent:普遍的
pursue:追求、追捕 pursue a goal/persuade:說服 persuade him to/peruse:細讀
reform:改革 reform the system/deform:使變形/conform:遵從 conform to rules
revive:使復甦 revive the economy/survive:倖存/thrive:蓬勃發展
retreat:撤退、靜修/retrieve:取回 retrieve data
resent:怨恨 resent being told/repent:懺悔 repent of sins/relent:態度軟化
reside:居住 reside in/resign:辭職 resign from/resist:抵抗/residue:殘渣
submit:提交、屈服/subside:消退 the storm subsided
suppress:壓制 suppress a riot/oppress:壓迫 oppress the poor/depress:使沮喪/compress:壓縮
comprehend:理解/apprehend:逮捕；憂慮/reprehensible:應受譴責的
obsolete:過時淘汰的/absolute:絕對的/obsess:使著迷 obsessed with
perpetual:永久不斷的/perpetrate:犯下（罪行）
prominent:突出、著名/dominant:占優勢的/eminent:德高望重
valid:有效的/vivid:生動的/avid:熱切的 an avid reader
ravage:嚴重破壞/savage:野蠻的
flourish:興旺 business flourished/nourish:滋養
quench:解渴、撲滅 quench thirst/quest:探尋
vanish:突然消失/banish:放逐/vanquish:徹底擊敗`;
function E(x){ return esc(String(x==null?'':x)); }
var X=null;
function push(m,k,v){ if(!m.has(k)) m.set(k,[]); m.get(k).push(v); }
function idx(){
  if(X) return X; X={nr:new Map(),cf:[],cfOf:new Map(),sy:[],syOf:new Map(),an:new Map(),rt:[],rtOf:new Map()};
  CONF.split('\n').forEach(function(l){ var g={t:l[0],r:l.slice(2).split('/').map(function(x){ var i=x.indexOf(':'); return [x.slice(0,i),x.slice(i+1)]; })}; X.cf.push(g); g.r.forEach(function(r){ push(X.cfOf,r[0],g); }); });
  NEAR.split('\n').forEach(function(l){ var r=l.split('/').map(function(x){ var i=x.indexOf(':'); return [x.slice(0,i),x.slice(i+1)]; }); r.forEach(function(x){ push(X.nr,x[0],r); }); });
  SYN.split('\n').forEach(function(l){ var p=l.split('|'), g={z:p[0],w:p[1].split(';').map(function(x){ var i=x.indexOf('='); return i<0?[x,'']:[x.slice(0,i),x.slice(i+1)]; }),a:(p[2]||'').split(',').filter(Boolean)};
    var o=X.sy.filter(function(q){ return q.z===g.z; })[0]; if(o){ g.w=g.w.filter(function(r){ return !o.w.some(function(q){ return q[0]===r[0]; }); }); g.a=g.a.filter(function(a){ return o.a.indexOf(a)<0; }); o.w=o.w.concat(g.w); o.a=o.a.concat(g.a); } else { X.sy.push(g); o=g; }
    g.w.forEach(function(r){ push(X.syOf,r[0],o); }); g.a.forEach(function(a){ push(X.an,a,o); }); });
  ROOT.split('\n').forEach(function(l){ var p=l.split('|'), g={vs:p[0].split(',').map(function(x){ return x.replace(/\d/g,''); }),v:p[0].split(',')[0].replace(/\d/g,''),z:p[1],r:p[2].split(';').map(function(x){ var q=x.split('='), m=/^(.*)\[(.+)\](.*)$/.exec(q[0]); return {w:m[1]+m[2]+m[3],p:m[1],m:m[2],s:m[3],h:q[1],z:q[2]}; })};
    X.rt.push(g); g.r.forEach(function(r){ push(X.rtOf,r.w,g); }); });
  return X;
}
/* ---------- 小工具 ---------- */
function W(l){ return D.byL.get(l); }
function has(l){ return D.byL.has(l)||EXT.has(l); }
function lv(l){ var w=W(l); return w?(typeof w.lv==='number'&&w.lv>0?w.lv:(w.dlv||(w.np>1?6:7))):7; }
function fam(l){ var w=W(l); if(w){ var f=D.famOf[w.i]; return f>=0?'f'+f:w.l; } try{ if(typeof XPARENT!=='undefined'&&XPARENT.has(l)){ var q=W(XPARENT.get(l)); if(q&&D.famOf[q.i]>=0) return 'f'+D.famOf[q.i]; } }catch(e){} return l; }
function kin(l){ var w=W(l), f=w?D.famOf[w.i]:-1; if(f<0){ var k=fam(l); f=/^f\d+$/.test(k)?+k.slice(1):-1; } if(f<0) return [];
  /* 只認開頭一樣的（dislike 不借用 likely 的），開頭越像的越前面 */
  return D.fam[f].map(function(r){ var v=D.words[r[0]].l, n=0; while(n<v.length&&n<l.length&&v[n]===l[n]) n++; return [v,n]; }).filter(function(x){ return x[1]>=Math.min(4,x[0].length); }).sort(function(a,b){ return b[1]-a[1]||a[0].length-b[0].length; }).map(function(x){ return x[0]; }); }
/* 同一個字的變化：同字族，或開頭一大段一樣、只差字尾 */
var SUF=/^(e|y|s|ed|d|al|ly|er|or|ar|r|ion|tion|ation|ment|ness|ity|ive|ing|ance|ence|ant|ent|able|ible|ful|less|ous|ist|ism|ize|ate|ic|ical|ary|ery|ship|en|th|n|t|ty|cy|es|ies|ied|ier|iest|ially|ably|ally|ative)$/;
function same(a,b){ if(a===b||fam(a)===fam(b)) return true; var n=0; while(n<a.length&&n<b.length&&a[n]===b[n]) n++; if(n<4) return false; var x=a.slice(n), y=b.slice(n); return (!x||SUF.test(x))&&(!y||SUF.test(y))&&n>=Math.max(4,Math.max(a.length,b.length)*0.55); }
function zh(l,label){ var w=W(l); if(w){ var z=label?zhFit(w,label.replace(/[的、（）]/g,'')):zhOne(w); return z.replace(/〔.*?〕|（.*?）|\(.*?\)/g,'').trim()||z; } var e=EXT.get(l); return e?e.zh.replace(/^[a-z]+\.\s*/,'').split(/[、；，]/)[0]:''; }
function U(){ var p=(currentProfile&&currentProfile.pref)||{}, u=p.cmpU||{}; return {h:u.h||[],a:u.a||[]}; }
function ck(t,ws){ return t+'|'+ws.slice().sort().join('/'); }
function txt(s){ return /[a-z]/i.test(s)?linkText(s):E(s); }
function xb(k){ return '<button class="wcpx" data-dl="1" data-cmphide="'+E(k)+'" aria-label="刪除">✕</button>'; }
function row(l,main,note,o){ o=o||{}; return '<tr'+(has(l)?' data-w="'+E(l)+'" tabindex="0"':'')+(o.cur?' class="cur"':'')+'>'+main+'<td class="z">'+note+'</td>'+(o.k?'<td class="x">'+xb(o.k)+'</td>':'')+'</tr>'; }
/* 不一樣的字母標出來 */
function diff(a,b){ var n=a.length,m=b.length,T=[],i,j; for(i=0;i<=n;i++) T.push(new Array(m+1).fill(0));
  for(i=n-1;i>=0;i--) for(j=m-1;j>=0;j--) T[i][j]=a[i]===b[j]?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);
  var o='',d=''; i=j=0; var fl=function(){ if(d) o+='<u>'+E(d)+'</u>'; d=''; };
  while(i<n){ if(j<m&&a[i]===b[j]){ fl(); o+=E(a[i]); i++; j++; } else if(j<m&&T[i+1][j]<T[i][j+1]) j++; else d+=a[i++]; } fl(); return o; }
function lev(a,b){ var m=a.length,n=b.length,p=[],i,j; for(j=0;j<=n;j++) p[j]=j; for(i=1;i<=m;i++){ var q=[i]; for(j=1;j<=n;j++) q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=q; } return p[n]; }

/* ---------- 拆字：每一段都有中文，再一句說明怎麼變成現在的意思 ---------- */
var SPL=`abandon|a 到+bandon 控制權|把控制權交出去不管了
abbreviate|ab 朝向+brevi 短+ate|弄短
abide|a 加強+bide 等待、停留|一直待在那裡等 abide by 就是守著規定
abnormal|ab 離開+norm 標準+al|離開了標準
aboard|a 在…上+board 木板、船板|站在船板上
abolish|ab 離開+ol 生長+ish|讓它不再生長
aboriginal|ab 從+origin 起源+al|從一開始就在那裡的
abortion|ab 離開+or 出生+tion|還沒出生就離開
abound|ab 離開+ound 波浪|像水滿到溢出來
absolute|ab 離開+solu 鬆開+te|和其他東西完全鬆開、不受限制
absorb|ab 離開+sorb 吸|把水從別處吸走
absurd|ab 加強+surd 聾、不合調|聽起來完全不對
abundance|ab 離開+und 波浪+ance|像波浪一直湧出來
abuse|ab 離開+use 使用|偏離正確的用法
accelerate|ac 朝向+celer 快+ate|變得更快
accent|ac 朝向+cent 唱、聲調|說話帶的調子
acclaim|ac 朝向+claim 大叫|對著人大聲叫好
accompany|ac 朝向+com 一起+pan 麵包+y|和你一起吃麵包的人在旁邊
accomplish|ac 朝向+compl 填滿+ish|把事情填滿、做完
accommodate|ac 朝向+com 一起+mod 尺寸、樣式+ate|配合別人的尺寸
accommodation|ac 朝向+com 一起+mod 尺寸、樣式+ation|配合人數安排好的地方
accord|ac 朝向+cord 心|心靠在一起
accountant|ac 朝向+count 計算+ant|負責計算的人
accumulate|ac 朝向+cumul 堆+ate|一直往上堆
accurate|ac 朝向+cur 小心+ate|小心做出來的
accuracy|ac 朝向+cur 小心+acy|小心做到沒有錯
accuse|ac 朝向+cuse 理由、訴訟|對著人提出告訴
accustom|ac 朝向+custom 習慣|讓人走向習慣
achieve|a 到+chieve 頭、頂點|到達頂點
acknowledge|ac 加強+know 知道+ledge|承認自己知道
acquaint|ac 朝向+quaint 知道|讓人知道
acquire|ac 朝向+quire 尋求|去找而得到
acute|acu 尖+te|像針尖一樣尖銳
adaptation|ad 朝向+apt 適合+ation|往適合的方向改
addiction|ad 朝向+dict 說+ion|被它宣判、交給它控制
adequate|ad 朝向+equ 相等+ate|和需要的量相等
adjust|ad 朝向+just 正確、合適|調到剛好
administer|ad 朝向+minister 服務|去服務、處理事務
administrator|ad 朝向+ministr 服務+ator|處理事務的人
admire|ad 朝向+mire 驚奇|看著覺得很驚奇
admission|ad 朝向+miss 送+ion|送進去、讓你進去
adolescent|ad 朝向+olesc 長大+ent|正在往長大走的人
adore|ad 朝向+ore 說、祈禱|對著神說話、崇拜
advance|adv 從+ance 前面|往前面走
advanced|adv 從+anc 前面+ed|已經走在前面的
advantage|adv 從+ant 前面+age|站在前面的位置
adventure|ad 朝向+vent 來+ure|去遇見將要來的事
adverse|ad 朝向+verse 轉|轉過來和你作對
advertise|ad 朝向+vert 轉+ise|讓大家的頭轉過來看
advise|ad 朝向+vise 看|照我看來該怎麼做
advocate|ad 朝向+voc 叫、聲音+ate|為某件事發聲
aesthetic|aesthet 感覺+ic|用感覺去欣賞的
affection|af 朝向+fect 做+ion|對人產生的感情
affiliate|af 朝向+fili 兒子+ate|像收養兒子一樣納進來
affirm|af 朝向+firm 堅定|說得很堅定
afford|af 朝向+ford 往前進|有能力往前推進
agenda|ag 做+enda 該做的事|該做的事情清單
agent|ag 做+ent|替人做事的人
aggression|ag 朝向+gress 走+ion|一直朝別人逼近
agony|agon 競賽、掙扎+y|拚命掙扎的痛苦
agriculture|agri 田地+cult 耕種+ure|耕種田地
alert|al 到+ert 高處瞭望|站在高處看守
algebra|al 那個+gebra 重新拼合|把算式兩邊補好、拼合
alien|ali 別的+en|從別的地方來的
alienate|ali 別的+en+ate|把人變成外人
align|a 朝向+lign 線|排到一條線上
allege|al 朝向+lege 法律、訴訟|在法庭上宣稱
allergy|all 別的+erg 作用+y|身體出現不一樣的作用
allocate|al 朝向+loc 地方+ate|放到各個地方
allowance|allow 允許+ance|准許你用的錢
alphabet|alpha 希臘字母A+bet 希臘字母B|從 A、B 開始的字母
alter|alter 另一個|變成另一個樣子
alternative|altern 另一個+ative|還有另一個可以選
altitude|alti 高+tude|有多高
amateur|amat 愛+eur 人|因為愛好才做的人
ambassador|ambass 任務+ador 人|被派去執行任務的人
ambiguity|ambi 兩邊+gu 走、驅動+ity|兩邊都說得通
ambiguous|ambi 兩邊+gu 走、驅動+ous|兩邊都說得通
ambition|amb 四周+it 走+ion|到處走動拉票
ambulance|ambul 走+ance|會走動的醫院
amend|a 離開+mend 錯誤、修補|把錯誤拿掉
amplify|ampl 大+ify|變大
analogy|ana 照著+log 比例、說+y|照同樣的比例來說
analyze|ana 全部+lyze 鬆開|把整體一塊塊拆開看
ancestor|an 在前+cestor 走的人|走在我們前面的人
animate|anim 生命、氣息+ate|給它生命
announce|an 朝向+nounce 說|對大家說出來
annoy|an 在+noy 討厭|讓人覺得討厭
annual|annu 年+al|一年一次的
anonymous|an 沒有+onym 名字+ous|沒有名字的
anthem|ant 回應+hem 聲音、唱|輪流唱和的歌
antibiotic|anti 對抗+bio 生命+tic|對抗細菌生命的藥
anticipation|anti 事先+cip 抓+ation|先在腦中抓住
antique|anti 在前+que|以前的
antonym|ant 相反+onym 名字|意思相反的字
anxiety|anxi 勒緊+ety|心被勒緊的感覺
anxious|anxi 勒緊+ous|心被勒緊的
apart|a 到+part 部分、一邊|到另一邊去
apology|apo 離開+log 說+y|說話讓自己脫離責任
apparent|ap 朝向+par 出現+ent|出現在眼前的
appeal|ap 朝向+peal 推、催促|推動人來幫忙
applaud|ap 朝向+plaud 拍手|對著人拍手
applause|ap 朝向+plause 拍手|對著人拍手
applicant|ap 朝向+plic 摺+ant|把自己貼上去、靠過去的人
appoint|ap 朝向+point 點|指著某個人
appreciation|ap 朝向+preci 價值+ation|看出它的價值
appreciate|ap 朝向+preci 價值+ate|看出它的價值
apprentice|ap 朝向+prent 抓住+ice|正在抓住技術的人
appropriate|ap 朝向+propri 自己的+ate|變成剛好屬於你的
approve|ap 朝向+prove 好、證明|認為它是好的
approximate|ap 朝向+proxim 最近+ate|很靠近正確數字
aquarium|aqu 水+arium 場所|放水的地方
archaeology|archaeo 古老+logy 學科|研究古老東西的學科
architect|archi 主要+tect 建造者|帶頭蓋房子的人
architecture|archi 主要+tect 建造+ure|蓋房子的藝術
arithmetic|arithm 數字+etic|算數字
array|ar 朝向+ray 準備、排好|排好一整排
arrest|ar 朝向+rest 停下|讓人停下來
arrogant|ar 朝向+rog 要求+ant|覺得什麼都該歸自己
ascend|a 朝向+scend 爬|往上爬
aspect|a 朝向+spect 看|從某一邊看過去
assault|as 朝向+sault 跳|朝人跳過去
assemble|as 朝向+semble 一起|弄到一起
assert|as 朝向+sert 連接|緊緊抓住自己的說法
assess|as 朝向+sess 坐|坐在法官旁邊估算稅金
asset|as 到+set 足夠|夠用來還債的財產
assign|as 朝向+sign 標記|標上誰該做什麼
associate|as 朝向+soci 同伴+ate|結成同伴、連在一起
assume|as 朝向+sume 拿|先拿來當成真的
astonish|as 出來+ton 打雷+ish|像被雷打到
astronaut|astro 星星+naut 水手|航向星星的人
astronomer|astro 星星+nom 法則+er|研究星星規律的人
astronomy|astro 星星+nomy 法則、學科|研究星星的學科
athlete|athl 比賽+ete 人|參加比賽的人
atmosphere|atmo 氣+sphere 球|包住地球的一層氣
attach|at 朝向+tach 釘住|釘上去
attain|at 朝向+tain 碰到|伸手碰到目標
attendant|at 朝向+tend 伸展+ant|把心思伸向客人的人
attitude|att 合適+itude|身體擺出來的姿態
attorney|at 朝向+torn 轉+ey|事情轉交給他的人
attraction|at 朝向+tract 拉+ion|把人拉過來
auction|auct 增加+ion|價錢一直往上加
audience|audi 聽+ence|來聽的人
audio|audi 聽+o|聽得到的
audit|audi 聽+t|以前查帳是用聽的
auditorium|audi 聽+torium 場所|聽演講的地方
authentic|auth 自己+ent 做的人+ic|作者本人親手做的
authority|author 創造者+ity|作者說了算
autobiography|auto 自己+bio 生命+graphy 寫|寫自己的一生
autograph|auto 自己+graph 寫|自己親手寫的字
automatic|auto 自己+mat 動、想+ic|自己會動的
automobile|auto 自己+mobile 會動的|自己會動的車
autonomy|auto 自己+nomy 法則|自己定規則
avert|a 離開+vert 轉|把它轉開
aviation|avi 鳥+ation|像鳥一樣飛
award|a 向外+ward 看守、評斷|評斷之後給出來
aware|a 加強+ware 小心|小心留意著
bankrupt|bank 銀行、櫃檯+rupt 破|錢桌被打破、沒錢了
barrier|barr 橫木+ier|橫在路上的東西
beneath|be 在+neath 下面|在下面
beneficial|bene 好+fic 做+ial|能做出好結果的
benevolent|bene 好+vol 意願+ent|希望別人好的
betray|be 加強+tray 交出去|把自己人交出去
bilateral|bi 兩+later 邊+al|兩邊的
biography|bio 生命+graphy 寫|寫一個人的一生
biology|bio 生命+logy 學科|研究生命的學科
broadcast|broad 寬廣+cast 投、撒|把聲音撒向四面八方
bureaucracy|bureau 辦公桌+cracy 統治|由辦公桌來管事
bureaucrat|bureau 辦公桌+crat 統治者|坐辦公桌管事的人
calculate|calcul 小石頭+ate|以前用小石頭算數
calligraphy|calli 美+graphy 寫|寫得很美的字
capable|cap 抓+able 能|抓得住、做得到
capacity|cap 抓+acity|能抓住多少
capsule|caps 盒子+ule 小|小盒子
captain|capt 頭+ain|帶頭的人
caption|capt 抓+ion|抓住重點的一行字
captive|capt 抓+ive|被抓住的人
capture|capt 抓+ure|抓到
cardinal|cardin 樞紐+al|像門的樞紐一樣關鍵
carnival|carni 肉+val 拿走|禁食肉類之前的狂歡
catalogue|cata 完全+logue 說|全部列出來說明
catastrophe|cata 往下+strophe 轉|情勢一下子翻轉下去
category|cat 往下+egory 公開說|宣告它屬於哪一類
caution|caut 小心+ion|小心
celebrate|celebr 常有人去的+ate|大家聚在一起慶祝
celebrity|celebr 常有人去、有名+ity|很多人圍著的人
cemetery|cemet 睡+ery 場所|安睡的地方
census|cens 評估+us|評估有多少人
ceremony|ceremon 神聖儀式+y|神聖的儀式
certify|cert 確定+ify|讓它變確定
certainty|cert 確定+ain+ty|很確定
characterize|character 特徵+ize|把特徵說出來
chronic|chron 時間+ic|拖很久時間的
circuit|circu 圓+it 走|繞一圈走
circular|circ 圓+ular|圓的
circulate|circ 圓+ulate|繞著圈流動
circumstance|circum 周圍+stance 站|站在你周圍的狀況
civic|civ 公民+ic|公民的
civil|civ 公民+il|公民的
civilian|civil 公民+ian 人|一般公民，不是軍人
clarify|clar 清楚+ify|變清楚
classify|class 類別+ify|分成類別
climax|climax 梯子|爬到梯子最頂端
coalition|co 一起+al 生長+ition|長在一起
cognitive|cogn 知道+itive|和認知有關的
coherent|co 一起+her 黏+ent|前後黏在一起
coincidence|co 一起+in 在+cid 掉落+ence|兩件事剛好掉在一起
coincide|co 一起+in 在+cide 掉落|剛好掉在同一個時間
collaboration|col 一起+labor 工作+ation|一起工作
collapse|col 一起+lapse 滑落|全部一起滑下來
collision|col 一起+lis 打+ion|打在一起
combat|com 一起+bat 打|互相打
combination|com 一起+bin 兩個+ation|兩個合在一起
comfort|com 加強+fort 強|讓人變堅強
commander|com 加強+mand 命令、手+er|下命令的人
comment|com 加強+ment 心、想|心裡想到的話
commerce|com 一起+merce 商品|大家交換商品
commission|com 一起+miss 送+ion|把任務交給人，再給他報酬
commit|com 一起+mit 送|把自己整個送進去
committee|com 一起+mitt 送+ee 人|事情交給他們的一群人
commodity|com 一起+mod 尺寸+ity|尺寸合用的東西
communicate|commun 共同+icate|讓大家共同知道
communism|commun 共同+ism 主義|財產共有的主義
community|commun 共同+ity|共同生活的一群人
commuter|com 一起+mut 改變+er|天天換地方來回的人
compact|com 一起+pact 綁緊|緊緊壓在一起
comparison|com 一起+par 相等+ison|放在一起看是不是相等
compassion|com 一起+pass 受苦+ion|和別人一起感到痛苦
compatible|com 一起+pat 忍受+ible 能|能互相忍受
compel|com 一起+pel 推|用力推著人去做
compensation|com 一起+pens 秤重+ation|放上秤讓兩邊一樣重
compete|com 一起+pete 追求|一起追同一個目標
competent|com 一起+pet 追求+ent|追得到目標的
compile|com 一起+pile 堆|堆在一起
complain|com 加強+plain 搥胸哀嘆|大聲哀嘆
complement|com 加強+ple 填滿+ment|把缺的地方填滿
complexity|com 一起+plex 摺+ity|很多層摺在一起
complicate|com 一起+plic 摺+ate|很多層摺在一起
compliment|com 加強+pli 填滿+ment|把禮貌做到滿
comply|com 加強+ply 填滿|把要求填滿、做到
compound|com 一起+pound 放|放在一起
comprehend|com 一起+prehend 抓|全部抓住
comprise|com 一起+prise 抓|把各部分抓在一起
compute|com 一起+pute 想、算|一起算
conceal|con 加強+ceal 藏|藏得好好的
concede|con 加強+cede 走、退讓|往後退、讓給你
conceive|con 加強+ceive 拿|想法被拿進腦中
concentrate|con 一起+centr 中心+ate|全部集中到中心
concept|con 一起+cept 拿|腦中拿到的想法
concise|con 加強+cise 切|把多餘的切掉
conclusion|con 加強+clus 關+ion|把話題關上
condemn|con 加強+demn 損害、判罪|判定有罪
condense|con 一起+dense 濃密|變得更濃
conduct|con 一起+duct 引導|帶著大家一起做
conductor|con 一起+duct 引導+or 人|帶領大家的人
confederation|con 一起+feder 盟約+ation|用盟約結在一起
confer|con 一起+fer 帶|把意見帶來一起談
conference|con 一起+fer 帶+ence|把意見帶來一起談
confess|con 加強+fess 說|全部說出來
confidence|con 加強+fid 相信+ence|完全相信
confine|con 一起+fine 界線|關在界線裡
confirm|con 加強+firm 堅定|讓它更確定
conform|con 一起+form 形狀|變成一樣的形狀
confrontation|con 一起+front 額頭、正面+ation|面對面對上
confuse|con 一起+fuse 倒|全部倒在一起分不清
congratulate|con 一起+gratul 高興+ate|和你一起高興
connect|con 一起+nect 綁|綁在一起
conquer|con 加強+quer 尋求|拚命去奪到手
conquest|con 加強+quest 尋求|拚命去奪到手
conscience|con 一起+sci 知道+ence|心裡知道對錯
conscious|con 一起+sci 知道+ous|知道自己在做什麼
consecutive|con 一起+secut 跟隨+ive|一個跟著一個
consensus|con 一起+sens 感覺+us|大家感覺一樣
consent|con 一起+sent 感覺|感覺一致、答應
consequent|con 一起+sequ 跟隨+ent|跟著發生的
conservative|con 加強+serv 保存+ative|想保存原本樣子的
considerate|con 加強+sider 星星+ate|像觀察星星一樣仔細為人想
consist|con 一起+sist 站|站在一起組成
console|con 加強+sole 安慰|安慰
consonant|con 一起+son 聲音+ant|要和母音一起發聲的音
conspiracy|con 一起+spir 呼吸+acy|頭靠頭一起呼吸、偷偷商量
constitute|con 一起+stitute 站、設立|立在一起組成
constraint|con 一起+straint 拉緊|全部拉緊綁住
construct|con 一起+struct 建造|堆起來蓋好
consultant|con 一起+sult 商量+ant|和你一起商量的人
consume|con 加強+sume 拿|全部拿去用掉
contagious|con 一起+tag 碰+ious|碰到就會傳染
contaminate|con 一起+tamin 碰+ate|碰到就弄髒了
contemplate|con 加強+templ 神殿、觀察+ate|像在神殿裡靜靜觀察
contempt|con 加強+tempt 鄙視|非常看不起
contend|con 一起+tend 伸展|互相拉扯爭奪
content|con 一起+tent 握住|裡面裝著的東西
contest|con 一起+test 作證|兩邊各自作證爭輸贏
context|con 一起+text 編織|和上下文織在一起
continual|con 一起+tin 握住+ual|一個接一個握住不斷
contract|con 一起+tract 拉|兩邊拉在一起訂約
contractor|con 一起+tract 拉+or 人|簽約做事的人
contradiction|contra 相反+dict 說+ion|說相反的話
contrary|contra 相反+ry|相反的
contrast|contra 相反+st 站|站在相反的一邊比較
contribution|con 一起+tribut 給+ion|大家一起給
controversial|contro 相反+vers 轉+ial|轉向相反兩邊、吵起來
controversy|contro 相反+vers 轉+y|轉向相反兩邊、吵起來
convene|con 一起+vene 來|大家來到一起
convenience|con 一起+ven 來+ience|東西都來到手邊
convention|con 一起+vent 來+ion|大家聚在一起，或共同的習慣
converse|con 一起+verse 轉|話題轉來轉去
conversion|con 加強+vers 轉+ion|整個轉過去
convert|con 加強+vert 轉|整個轉過去
convey|con 一起+vey 路|一路送過去
convict|con 加強+vict 征服|證據打敗了他
conviction|con 加強+vict 征服+ion|證據打敗了他，或心裡被說服
convince|con 加強+vince 征服|用道理打敗他
cooperate|co 一起+oper 工作+ate|一起工作
coordinate|co 一起+ordin 順序+ate|一起排好順序
corporate|corpor 身體+ate|結成一個身體的公司
corpse|corp 身體+se|只剩身體
correlation|cor 一起+relat 關係+ion|互相有關係
correspond|cor 一起+respond 回應|互相回應
corridor|corri 跑+dor|可以跑過去的通道
corrupt|cor 加強+rupt 破|整個壞掉
corruption|cor 加強+rupt 破+ion|整個壞掉
costume|costume 習慣|照習慣該穿的衣服
counterpart|counter 對應+part 部分|和你相對的那一份
courteous|court 宮廷+eous|像在宮廷裡一樣有禮
courtesy|court 宮廷+esy|宮廷裡的禮貌
credible|cred 相信+ible 能|能相信的
credit|cred 相信+it|相信你會還錢
criminal|crimin 罪+al|犯罪的
crucial|cruc 十字+ial|走到十字路口要選擇
cultivate|cult 耕種+ivate|耕種、培養
cumulative|cumul 堆+ative|一直堆上去的
curiosity|curio 在意、小心+sity|很在意、想知道
currency|curr 跑+ency|在大家手上跑來跑去的錢
curriculum|curr 跑+iculum|像跑道一樣要跑完的課程
custody|custod 看守+y|看守著
debris|de 分開+bris 打破|打破後散開的東西
decade|dec 十+ade|十年
decay|de 往下+cay 掉落|慢慢往下掉、爛掉
deceive|de 離開+ceive 拿|把人騙走
decisive|de 離開+cis 切+ive|一刀切斷、不再猶豫
declare|de 加強+clare 清楚|說得很清楚
decline|de 往下+cline 傾斜|往下傾斜
decorate|decor 美+ate|弄得漂亮
decrease|de 往下+crease 增長|不再增長、往下掉
dedicate|de 離開+dic 說+ate|宣告獻給你
deduct|de 往下+duct 引、拿|從裡面拿掉
default|de 離開+fault 失敗、欠缺|沒有做到該做的
defeat|de 相反+feat 做|讓對方做不成
defect|de 離開+fect 做|沒有做好的地方
defend|de 離開+fend 打|把攻擊打開
defiance|de 離開+fi 相信+ance|不再相信、公然反抗
deficit|de 往下+fic 做+it|沒做到、缺了一塊
define|de 加強+fine 界線|畫出清楚的界線
definite|de 加強+fin 界線+ite|界線清楚的
delegate|de 離開+leg 派遣+ate|派出去的人
deliberate|de 加強+liber 秤+ate|在心裡秤過才做
demand|de 離開+mand 命令|用命令的口氣要
democrat|demo 人民+crat 統治|主張人民統治的人
demonstrate|de 加強+monstr 指出+ate|清楚指給人看
denial|de 離開+ni 否定+al|說不
deny|de 離開+ny 否定|說不
depart|de 離開+part 部分|和原本的地方分開
dependent|de 往下+pend 掛+ent|掛在別人身上的
depict|de 往下+pict 畫|畫下來
deplete|de 相反+plete 填滿|把滿的弄空
deploy|de 相反+ploy 摺|把摺起來的展開
deposit|de 往下+posit 放|把錢放下來
depress|de 往下+press 壓|心情被壓下去
deprive|de 離開+prive 個人的|把個人擁有的拿走
descend|de 往下+scend 爬|往下走
descriptive|de 往下+script 寫+ive|把樣子寫下來的
deserve|de 加強+serve 服務|服務得好所以應得
designate|de 往下+sign 標記+ate|標記出來指定
despair|de 失去+spair 希望|失去希望
despise|de 往下+spise 看|往下看人
despite|de 往下+spite 看|不把它看在眼裡、不管它
destined|de 加強+stin 站、固定+ed|早就固定好的
destiny|de 加強+stin 站、固定+y|早就固定好的路
destroy|de 往下+stroy 建造|把建好的弄倒
detach|de 分開+tach 釘住|把釘住的拆下來
detain|de 離開+tain 握住|抓住不讓走
detention|de 離開+tent 握住+ion|抓住不讓走
detect|de 離開+tect 蓋住|把蓋子掀開發現
deter|de 離開+ter 嚇|把人嚇走
deteriorate|deterior 更糟+ate|變得更糟
determine|de 離開+termine 界線|畫下界線、決定好
detract|de 往下+tract 拉|把價值拉下來
devise|de 分開+vise 分、看|分開來仔細想辦法
devote|de 加強+vote 發誓|發誓獻給它
devour|de 往下+vour 吞|大口吞下去
diagnose|dia 分開+gnose 知道|分辨清楚是什麼病
diagnosis|dia 分開+gnosis 知道|分辨清楚是什麼病
diagram|dia 穿過+gram 畫、寫|用線條畫出來
dialect|dia 之間+lect 說|某一群人之間說的話
diameter|dia 穿過+meter 測量|穿過圓心量的長度
dictate|dict 說+ate|說出來讓人寫、下命令
differ|dif 分開+fer 帶|帶往不同方向
digest|di 分開+gest 帶、搬|把食物分開送到全身
digital|digit 手指、數字+al|數字的
dignity|dign 值得+ity|值得尊敬
dilemma|di 兩個+lemma 前提|兩個選擇都不好
diligent|di 分開+lig 選、珍惜+ent|很珍惜、用心去做
dimension|di 分開+mens 測量+ion|量出來的長寬高
diminish|di 加強+min 小+ish|變小
diploma|diplo 雙層+ma|對摺起來的文件
diplomat|diplo 雙層+mat|拿著對摺國書的人
direct|di 分開+rect 直|直直指過去
disable|dis 不+able 能|讓它不能用
disappoint|dis 不+appoint 約定|沒有照約定來
disastrous|dis 壞+astr 星星+ous|星象不吉利
discard|dis 離開+card 紙牌|把不要的牌丟掉
discharge|dis 相反+charge 裝載|把裝著的放出來
discipline|disci 學+pline|學生要守的規矩
disclose|dis 相反+close 關|把關著的打開
discourse|dis 四處+course 跑|話題跑來跑去地談
discourage|dis 拿走+courage 勇氣|把勇氣拿走
discreet|dis 分開+creet 分辨|會分辨什麼該說
discriminate|dis 分開+crimin 區分+ate|把人分開對待
disgrace|dis 失去+grace 光彩|失去光彩
disguise|dis 離開+guise 外表|換掉原本的外表
disgust|dis 不+gust 味道|味道很不喜歡
dismay|dis 失去+may 力量|嚇到沒力氣
dismiss|dis 離開+miss 送|送走
disperse|di 分開+sperse 撒|撒得到處都是
displace|dis 離開+place 地方|離開原本的地方
dispose|dis 分開+pose 放|放到別處去
dispute|dis 分開+pute 想|想法不同就吵起來
dissent|dis 分開+sent 感覺|感覺不同
dissolve|dis 分開+solve 鬆開|鬆開散掉
distinct|di 分開+stinct 刺、做記號|做了記號所以分得清
distinguish|di 分開+stingu 刺、做記號+ish|做記號分開來
distort|dis 分開+tort 扭|扭歪了
distract|dis 離開+tract 拉|注意力被拉走
distraction|dis 離開+tract 拉+ion|注意力被拉走
distress|dis 分開+tress 拉緊|被拉扯得很痛苦
distribution|dis 分開+tribut 給+ion|分開給大家
district|di 分開+strict 拉緊、劃定|劃分出來的一塊
disturb|dis 加強+turb 攪亂|整個攪亂
diverse|di 分開+verse 轉|轉往不同方向的
divert|di 離開+vert 轉|轉到別的方向
dividend|di 分開+vid 分+end|分給大家的錢
document|docu 教導、證明+ment|拿來證明的東西
domain|dom 主人、家+ain|主人管的範圍
domestic|dom 家+estic|家裡的
dominant|domin 主人+ant|當主人的
donate|don 給+ate|給出去
donor|don 給+or 人|給東西的人
dormitory|dormi 睡+tory 場所|睡覺的地方
drastic|dras 做、行動+tic|動作很大的
dubious|dub 兩個+ious|在兩個想法間搖擺
durable|dur 持久、硬+able 能|能用很久
duration|dur 持久+ation|持續多久
dynamic|dynam 力量+ic|充滿力量的
dynasty|dynast 有權力的人+y|同一家人掌權的時期
eccentric|ec 離開+centr 中心+ic|偏離中心、和別人不一樣
eclipse|ec 離開+lipse 消失、留下|太陽被擋住不見了
ecology|eco 家、環境+logy 學科|研究生物住的環境
economy|eco 家+nomy 管理|管理家裡的錢
edible|ed 吃+ible 能|能吃的
educate|e 向外+duc 引導+ate|把能力引導出來
efficiency|ef 向外+fic 做+iency|做得出成果
elaborate|e 向外+labor 工作+ate|花很多工夫做出來的
elect|e 向外+lect 選|選出來
electricity|electr 電、琥珀+icity|摩擦琥珀產生的電
elegant|e 向外+leg 選+ant|精挑細選的
elevate|e 向外+lev 輕、舉起+ate|舉高
elevator|e 向外+lev 舉起+ator|把人升上去的機器
eligible|e 向外+lig 選+ible 能|能被選上的
eliminate|e 向外+limin 門檻+ate|趕到門檻外
eloquent|e 向外+loqu 說+ent|話說得很流暢
embarrass|em 進入+barr 橫木+ass|被擋住、進退兩難
embrace|em 進入+brace 手臂|抱進手臂裡
emerge|e 向外+merge 沉入|從水裡浮出來
emergency|e 向外+merg 沉入+ency|突然冒出來的事
emigrate|e 向外+migr 遷移+ate|搬到國外
eminent|e 向外+min 突出+ent|突出在眾人之上
emit|e 向外+mit 送|往外送出
emotional|e 向外+mot 動+ion+al|內心被觸動的
emperor|em 進入+per 命令、準備+or 人|下命令的人
emphasis|em 在上+phas 顯現+is|特別顯現出來
empire|em 進入+pire 命令|命令所及的範圍
enable|en 使+able 能|使能夠
enclose|en 進入+close 關|關在裡面
encounter|en 進入+counter 對面|走到對面碰上
encyclopedia|en 在內+cyclo 圓+pedia 教育|涵蓋一整圈知識的書
endeavor|en 進入+deavor 責任|當成責任去做
endorse|en 在上+dorse 背面|在支票背面簽名
endowment|en 進入+dow 給+ment|給出去的東西
endure|en 在內+dure 堅硬、持久|一直撐下去
energetic|en 在內+erg 工作、力+etic|體內有力量的
enforcement|en 使+force 力量+ment|用力量使人遵守
enhance|en 使+hance 高|使變高
enormous|e 離開+norm 標準+ous|大到超出標準
enrich|en 使+rich 豐富|使豐富
enroll|en 進入+roll 名冊|寫進名冊
ensure|en 使+sure 確定|使確定
enterprise|enter 之間+prise 抓|兩手抓住機會去做
entertain|enter 之間+tain 握住|把大家留在一起開心
enthusiasm|en 在內+thus 神+iasm|有神在心裡一樣有熱情
entity|ent 存在+ity|存在的東西
entrepreneur|entre 之間+pren 抓+eur 人|抓住機會做生意的人
envision|en 進入+vision 看見|在腦中看見
epidemic|epi 在上+dem 人民+ic|蓋在一群人身上的病
episode|ep 在旁+is 進入+ode 路|插進來的一段
equate|equ 相等+ate|當成相等
equity|equ 相等+ity|平等對待
equivalent|equi 相等+val 價值+ent|價值相等的
eradicate|e 向外+radic 根+ate|連根拔起
erase|e 向外+rase 刮|刮掉
erect|e 向上+rect 直|直直立起來
erosion|e 離開+ros 咬+ion|一點一點被咬掉
erupt|e 向外+rupt 破|破開衝出來
escalate|escal 梯子+ate|一階一階往上
escape|es 離開+cape 斗篷|丟下斗篷逃走
escort|es 向外+cort 引導、糾正|在旁邊帶著走
essence|ess 存在+ence|存在的根本
essential|ess 存在+ent+ial|少了就不存在
establish|e 無義+stabl 穩固+ish|讓它站穩
estate|e 無義+state 站著的狀態|站在那裡的產業
esteem|esteem 估價|估得很高
estimate|estim 估價+ate|估一下價值
eternal|etern 永遠+al|永遠的
evacuate|e 向外+vacu 空+ate|把人撤光、變空
evade|e 離開+vade 走|走開躲掉
evaluate|e 向外+valu 價值+ate|把價值找出來
eventual|e 向外+vent 來+ual|最後出來的結果
evident|e 向外+vid 看+ent|一眼看得到的
evoke|e 向外+voke 叫|把回憶叫出來
evolution|e 向外+volut 捲、轉+ion|像捲軸慢慢展開
evolve|e 向外+volve 轉|一步步轉變出來
exaggerate|ex 向外+agger 堆+ate|越堆越高、說得更大
exceed|ex 向外+ceed 走|走超過界線
excel|ex 向外+cel 高起|高過別人
exception|ex 向外+cept 拿+ion|拿出來不算
excerpt|ex 向外+cerpt 摘、採|從書裡摘出來
excess|ex 向外+cess 走|走過頭
exchange|ex 向外+change 換|拿出去換
exclaim|ex 向外+claim 大叫|大聲叫出來
exclude|ex 向外+clude 關|關在外面
exclusive|ex 向外+clus 關+ive|把別人關在外面、只給你
execute|ex 向外+ecute 跟隨|照著命令做到底
exempt|ex 向外+empt 拿|拿出來、不用做
exert|ex 向外+ert 連接、伸出|把力氣使出來
exhaust|ex 向外+haust 抽水|力氣全被抽光
exhibit|ex 向外+hibit 拿、握|拿出來給人看
exile|ex 向外+ile 遊走|被趕到外面遊走
exotic|exo 外面+tic|外面來的
expand|ex 向外+pand 展開|往外展開
expectation|ex 向外+pect 看+ation|往外看著等
expel|ex 向外+pel 推|推出去
expenditure|ex 向外+pend 秤、付錢+iture|付出去的錢
experiment|ex 向外+peri 嘗試+ment|試出來
expertise|ex 向外+pert 嘗試+ise|試過很多次的本事
expiration|ex 向外+pir 呼吸+ation|吐出最後一口氣、結束
expire|ex 向外+pire 呼吸|吐出最後一口氣、結束
explanation|ex 向外+plan 平+ation|攤平說清楚
explicit|ex 向外+plic 摺+it|把摺起來的打開說
explode|ex 向外+plode 拍、爆|砰一聲往外爆
explosive|ex 向外+plos 拍、爆+ive|會往外爆的
exploit|ex 向外+ploit 摺|把好處全部攤開拿走
explore|ex 向外+plore 喊叫|獵人大喊著出去搜
exposure|ex 向外+pos 放+ure|放到外面
expressive|ex 向外+press 壓+ive|把感覺壓出來給人看
exquisite|ex 向外+quisit 尋找+e|用心找出來的好東西
extend|ex 向外+tend 伸|往外伸
extent|ex 向外+tent 伸|伸到多遠
exterior|exter 外面+ior|外面的
external|extern 外面+al|外面的
extract|ex 向外+tract 拉|拉出來
extracurricular|extra 超出+curricul 課程+ar|課程以外的
extraordinary|extra 超出+ordin 順序、普通+ary|超出普通的
extravagant|extra 超出+vag 遊走+ant|走過頭、花太多
extreme|extr 外面+eme 最|最外面的
fable|fa 說+ble|說出來的故事
fabulous|fab 說+ul+ous|好得像故事裡的
facilitate|facil 容易+itate|讓事情變容易
facility|facil 容易做+ity|讓事情方便做的設備
faction|fact 做+ion|一起做事的小團體
faculty|facul 能做+ty|能力，或有能力教書的人
familiar|famil 家庭+iar|像家人一樣熟
fascination|fascin 迷住、施咒+ation|像被施了咒
fatal|fat 命運+al|命中註定會死的
feasible|feas 做+ible 能|做得到的
federal|feder 盟約+al|用盟約結合的
fertility|fert 帶、生+ility|能生出很多東西
fiction|fict 塑造+ion|編造出來的
fidelity|fid 相信+elity|值得相信
financial|fin 結束、付清+anc+ial|把帳付清
finite|fin 結束、界線+ite|有盡頭的
fiscal|fisc 國庫、錢籃+al|國庫的錢
flexible|flex 彎+ible 能|能彎的
fluctuate|fluct 流動、波浪+uate|像波浪上上下下
fluency|flu 流+ency|話像水一樣流
fluid|flu 流+id|會流動的
folklore|folk 民間+lore 知識|民間傳下來的故事
forecast|fore 之前+cast 投|事先丟出判斷
foresee|fore 之前+see 看|事先看到
forbid|for 離開+bid 命令|命令你不要做
formation|form 形狀+ation|形成形狀
formidable|formid 害怕+able|讓人害怕的
formulate|form 形狀+ul+ate|弄出一套樣子
forsake|for 離開+sake 爭取|不再爭取、丟下
fortunate|fortun 運氣+ate|有運氣的
foundation|found 底部+ation|打底
fraction|fract 打破+ion|打破後的一小片
fracture|fract 打破+ure|骨頭斷掉
fragile|frag 打破+ile 易於|容易破的
fragment|frag 打破+ment|打破的碎片
fragrant|fragr 散發香味+ant|散發香味的
friction|frict 摩擦+ion|摩擦
frustrate|frustr 白費+ate|努力都白費
functional|funct 執行+ion+al|能執行的
fundamental|fund 底部+a+ment+al|最底部的
furious|fur 狂怒+ious|狂怒的
fusion|fus 倒、熔化+ion|熔在一起
generate|gener 產生+ate|生出來
generosity|gener 出身+osity|出身高貴、大方
generous|gener 出身+ous|出身高貴、大方
genetic|gen 出生、產生+etic|出生就帶著的
genius|gen 出生+ius|天生就有的才能
genre|gen 出生、種類+re|同一種類
genuine|genu 出生、本來+ine|本來就是的
geography|geo 地球+graphy 寫、畫|把地球畫下來
geometry|geo 土地+metry 測量|測量土地
gigantic|gigant 巨人+ic|像巨人的
glorify|glor 光榮+ify|使光榮
gradual|grad 一步+ual|一步一步的
graduate|gradu 一級+ate|走完一個等級
grateful|grat 感謝+e+ful 充滿|充滿感謝
gratitude|grat 感謝+itude|感謝的心
gravity|grav 重+ity|重量往下拉
guarantee|guarant 保證+ee|保證
habitat|habit 居住+at|居住的地方
habitual|habit 習慣+ual|變成習慣的
hemisphere|hemi 一半+sphere 球|半個球
heritage|herit 繼承+age|繼承下來的東西
hesitation|hes 黏住+it+ation|腳像黏住一樣不動
heterosexual|hetero 不同+sex 性別+ual|喜歡不同性別的
homosexual|homo 相同+sex 性別+ual|喜歡相同性別的
hierarchy|hier 神聖+archy 統治|神職人員一層層的等級
horizon|horiz 界線+on|天和地的界線
horizontal|horiz 界線+ont+al|和地平線一樣平的
horrible|horr 發抖+ible|讓人發抖的
hospitable|hospit 客人+able|對客人很好的
hospitalize|hospit 客人+al+ize|送進收留人的地方
hostile|host 敵人+ile|像敵人一樣的
humanity|human 人+ity|人的本性
humid|hum 濕+id|濕濕的
humiliate|humil 低、土地+iate|把人壓低
humility|humil 低、土地+ity|把自己放低
hydrogen|hydro 水+gen 產生|能產生水的氣體
hypocrite|hypo 在下+crite 判斷、演戲|面具底下是另一個樣子
hypothesis|hypo 在下+thesis 放|先放在底下當基礎的說法
identify|ident 相同+ify|看出就是同一個
identical|ident 相同+ical|一模一樣的
ideology|ideo 想法+logy 學說|一整套想法
ignorant|i 不+gnor 知道+ant|不知道的
illuminate|il 進入+lumin 光+ate|把光照進去
illusion|il 在上+lus 玩弄+ion|眼睛被玩弄了
illustrate|il 在上+lustr 光亮+ate|照亮、說清楚
imitate|imit 模仿+ate|照著做
immense|im 不+mense 測量|大到不能測量
immigrant|im 進入+migr 遷移+ant 人|搬進來的人
imminent|im 在上+min 突出+ent|像懸在頭上快掉下來
immune|im 不+mune 義務、負擔|不用承擔、不受影響
impact|im 進入+pact 壓、打|打進去的力量
impair|im 使+pair 更糟|變得更糟
impartial|im 不+part 一邊+ial|不偏向哪一邊
impatient|im 不+pati 忍受+ent|忍不住的
imperative|imper 命令+ative|像命令一樣一定要做
imperial|imper 命令+ial|帝王的
implement|im 進入+ple 填滿+ment|把計畫填滿、做完
implicit|im 在內+plic 摺+it|摺在裡面沒明說
imply|im 在內+ply 摺|意思摺在話裡
import|im 進入+port 搬運|搬進來
impress|im 進入+press 壓|壓進心裡
impulse|im 進入+pulse 推|心裡突然被推一下
incentive|in 進入+cent 唱+ive|像唱歌鼓動你去做
incident|in 在上+cid 掉落+ent|突然掉下來的事
incline|in 朝向+cline 傾斜|往那邊傾斜
include|in 在內+clude 關|關在裡面
inclusive|in 在內+clus 關+ive|都關在裡面
incorporate|in 進入+corpor 身體+ate|變成同一個身體
incredible|in 不+cred 相信+ible 能|不能相信的
incur|in 進入+cur 跑|自己跑進麻煩裡
indication|in 朝向+dic 說、指+ation|指出來的跡象
indifferent|in 不+dif 分開+fer 帶+ent|覺得沒差別、不關心
indigenous|indi 在內+gen 出生+ous|在當地出生的
indignant|in 不+dign 值得+ant|覺得不該受這種對待
indispensable|in 不+dis 分開+pens 秤+able 能|不能省掉的
individual|in 不+di 分開+vid 分+ual|不能再分的一個人
induce|in 進入+duce 引導|把人引進去
inevitable|in 不+e 離開+vit 避開+able 能|避不開的
infect|in 進入+fect 做、放|把病放進體內
infer|in 進入+fer 帶|從線索帶出結論
inferior|infer 下面+ior|比較下面的
infinite|in 沒有+fin 盡頭+ite|沒有盡頭的
inflation|in 進入+flat 吹+ion|像吹氣球一樣膨脹
inflict|in 在上+flict 打|打在別人身上
influence|in 進入+flu 流+ence|流進你心裡
influential|in 進入+flu 流+ent+ial|能流進別人心裡的
inform|in 進入+form 形狀|讓你心裡有個樣子
ingredient|in 進入+gredi 走+ent|走進料理裡的東西
inhabit|in 在內+habit 居住|住在裡面
inherent|in 在內+her 黏+ent|本來就黏在裡面
inherit|in 進入+herit 繼承人|成為繼承人
inhibit|in 在內+hibit 握|握住不讓動
initial|init 開始+ial|剛開始的
initiate|init 開始+iate|開始做
initiative|init 開始+iative|自己先開始
inject|in 進入+ject 丟、投|投進體內
injure|in 不+jure 正當、法律|做不正當的事傷到人
innocent|in 不+noc 傷害+ent|沒有傷害人的
innovation|in 進入+nov 新+ation|帶進新的東西
innovative|in 進入+nov 新+ative|帶進新東西的
innumerable|in 不+numer 數字+able 能|數不完的
inquire|in 進入+quire 尋問|問進去
inquiry|in 進入+quir 尋問+y|問進去
insane|in 不+sane 健康、正常|頭腦不正常
insert|in 進入+sert 連接|接進去
insight|in 進入+sight 看見|看進裡面
insistence|in 在上+sist 站+ence|站著不動
inspector|in 向內+spect 看+or 人|往裡面看的人
inspiration|in 進入+spir 呼吸+ation|像把氣吹進心裡
inspire|in 進入+spire 呼吸|像把氣吹進心裡
install|in 進入+stall 位置|放到位置上
instinctive|in 在內+stinct 刺+ive|內在刺激你去做的
institute|in 在上+stitute 設立|設立起來
instruct|in 在內+struct 建造|在腦中建起知識
instructor|in 在內+struct 建造+or 人|在你腦中建知識的人
insult|in 在上+sult 跳|跳到人身上欺負
intact|in 沒有+tact 碰|沒有被碰過
integrate|in 沒有+tegr 碰、損壞+ate|弄成完整的一個
integrity|in 沒有+tegr 碰、損壞+ity|品格完整沒缺
intellect|intel 之間+lect 選|能在其中選出對的
intelligent|intel 之間+lig 選+ent|能在其中選出對的
intense|in 朝向+tense 拉緊|拉得很緊
intent|in 朝向+tent 伸|心思伸過去
interact|inter 互相+act 行動|互相有動作
interfere|inter 之間+fere 打|插進中間打擾
interior|inter 內部+ior|內部的
intermediate|inter 之間+medi 中間+ate|在中間的
interpret|inter 之間+pret 談價錢、說明|站在兩邊中間說明
interruption|inter 之間+rupt 破+ion|從中間打斷
intersection|inter 之間+sect 切+ion|兩條路互相切過
interval|inter 之間+val 牆|兩道牆中間的空隙
intervene|inter 之間+vene 來|來到兩方中間
intimate|intim 最裡面+ate|最貼近內心的
intimacy|intim 最裡面+acy|最貼近內心
intimidate|in 進入+timid 害怕+ate|讓人害怕
intrigue|in 進入+trigue 纏繞|把人纏進去
intrude|in 進入+trude 推|硬推進去
invade|in 進入+vade 走|走進別人的地方
invaluable|in 不+valu 估價+able 能|珍貴到不能估價
invariably|in 不+vari 改變+ably|不會改變地
invent|in 在上+vent 來|想到、碰到新東西
invest|in 進入+vest 衣服|給錢穿上新衣服
investigate|in 進入+vestig 足跡+ate|跟著腳印查
investigator|in 進入+vestig 足跡+ator 人|跟著腳印查的人
involvement|in 進入+volve 捲+ment|捲進去
ironic|iron 假裝不知道+ic|故意說反話的
irritable|irrit 激怒+able 能|很容易被激怒
irritate|irrit 激怒+ate|激怒
isolate|isol 島+ate|像放在島上
journalist|journ 一天+al+ist 人|每天記錄事情的人
journey|journ 一天+ey|本來是一天走的路
judicial|ju 法律+dic 說+ial|說明法律的、審判的
junction|junct 連接+ion|連接的地方
justify|just 正當+ify|說成正當的
laboratory|labor 工作+atory 場所|做研究工作的地方
landscape|land 土地+scape 樣貌|土地的樣貌
latitude|lati 寬+tude|橫著量的緯線
legacy|leg 遺贈、委託+acy|留給後人的東西
legend|leg 讀+end|該讀的故事
legislation|legis 法律+lat 帶、提出+ion|提出法律
legislator|legis 法律+lat 帶、提出+or 人|提出法律的人
lethal|leth 死亡+al|會死的
liable|li 綁+able|被責任綁住的
liberty|liber 自由+ty|自由
liberate|liber 自由+ate|使自由
librarian|libr 書+arian 人|管書的人
literacy|liter 字母+acy|認得字
literal|liter 字母+al|照字母上寫的
literary|liter 字母+ary|文字作品的
literate|liter 字母+ate|認得字的
locate|loc 地方+ate|找到地方
logic|log 說、道理+ic|講道理
longevity|long 長+ev 年紀+ity|活很長
longitude|long 長+itude|直著量的經線
lucrative|lucr 利益+ative|有利益的
lunar|lun 月亮+ar|月亮的
luxury|lux 過多+ury|多出來的享受
magnify|magni 大+fy|變大
magnificent|magni 大+fic 做+ent|做得很大很壯觀
magnitude|magni 大+tude|有多大
maintain|main 手+tain 握住|用手一直握著
maintenance|main 手+ten 握住+ance|用手一直照顧著
majesty|maj 大+esty|偉大的樣子
majority|maj 大+or 較+ity|比較大的那一群
malicious|mal 壞+ic+ious|心懷壞意的
malnutrition|mal 不良+nutri 滋養+tion|營養不良
mandate|mand 命令+ate|上面給的命令
manifest|mani 手+fest 抓、打|用手就摸得到、很明顯
manipulate|mani 手+pul 裝滿+ate|用手操控
manual|manu 手+al|用手做的
manufacturer|manu 手+fact 做+ur+er 人|動手做東西的人
manuscript|manu 手+script 寫|用手寫的稿子
marine|mar 海+ine|海的
maximum|maxim 最大+um|最大
mechanic|mechan 機器+ic|修機器的人
mediate|medi 中間+ate|站在中間調解
medieval|medi 中間+ev 時代+al|中間那個時代的
meditate|medit 仔細想+ate|靜靜地想
medication|medic 治療+ation|治療用的東西
memorable|memor 記得+able|值得記得的
memorial|memor 記得+ial|讓人記得的東西
mental|ment 心、頭腦+al|頭腦的
merchandise|merch 買賣+and+ise|買賣的東西
merchant|merch 買賣+ant 人|做買賣的人
metaphor|meta 轉移+phor 帶|把意思帶到另一個東西上
metropolitan|metro 母親+polit 城市+an|像母親一樣大的城市
microphone|micro 小+phone 聲音|把小聲音放大
microscope|micro 小+scope 看|看很小的東西
migrant|migr 遷移+ant 人|搬來搬去的人
migrate|migr 遷移+ate|搬到別處
millionaire|million 百萬+aire 人|有百萬的人
minimal|minim 最小+al|最小的
minimum|minim 最小+um|最小
minister|mini 小+ster 人|為國家服務的僕人
minority|min 小+or 較+ity|比較小的那一群
miracle|mira 驚奇+cle|讓人驚奇的事
miscellaneous|misc 混合+ell+aneous|混在一起的
mischief|mis 壞+chief 頭、結果|壞結果
miserable|miser 可憐+able|可憐的
misery|miser 可憐+y|可憐的狀態
mislead|mis 錯誤+lead 帶領|帶錯路
missile|miss 送、投+ile|投出去的武器
mission|miss 送+ion|被派去做的事
misunderstand|mis 錯誤+understand 理解|理解錯
mobile|mob 動+ile 能|能動的
moderate|moder 適度、限度+ate|不超過限度
modest|mod 限度+est|懂得守限度
modify|mod 樣式+ify|改樣式
molecule|mole 一團+cule 小|很小的一團
momentum|mo 動+mentum|動起來的力量
monarch|mon 一個+arch 統治|一個人統治
monetary|monet 錢幣+ary|錢的
monitor|monit 提醒、警告+or|盯著並提醒
monopoly|mono 一個+poly 賣|只有一家在賣
monotonous|mono 一個+ton 聲調+ous|只有一個聲調
monotony|mono 一個+ton 聲調+y|只有一個聲調
monument|monu 提醒+ment|提醒人記得的東西
morality|mor 風俗、品行+al+ity|好的品行
mortality|mort 死+al+ity|會死、死亡的比例
motive|mot 動+ive|推動你去做的原因
multiple|multi 多+ple 摺|很多層
multiply|multi 多+ply 摺|摺成很多倍
municipal|muni 公共義務+cip 拿+al|承擔公共事務的城市
mutual|mut 交換+ual|互相交換的
narrate|narr 講述+ate|講出來
nationalism|nat 出生+ion+al+ism 主義|把自己的國家放第一
native|nat 出生+ive|在那裡出生的
navigate|nav 船+ig 驅動+ate|開船
necessity|ne 不+cess 退讓+ity|不能退讓、一定要有
neglect|neg 不+lect 選、撿|不去撿、不管它
negligible|neg 不+lig 選+ible 能|小到可以不管
negotiate|neg 不+oti 空閒+ate|沒空閒、一直在談事情
neutral|ne 不+utr 兩者之一+al|兩邊都不站
nominate|nomin 名字+ate|說出名字
nominee|nomin 名字+ee 被…的人|被提名的人
notable|not 知道、記號+able|值得記下來的
notify|not 知道+ify|讓你知道
notion|not 知道+ion|心裡知道的想法
notorious|not 知道+ori+ous|大家都知道的壞名聲
nourish|nour 滋養+ish|餵養
novelist|nov 新+el+ist 人|寫新故事的人
novice|nov 新+ice|新來的人
nuclear|nucl 核+ear|原子核的
numerous|numer 數字+ous|數量很多的
nurture|nurt 滋養+ure|餵養長大
nutrient|nutri 滋養+ent|滋養身體的東西
nutrition|nutri 滋養+tion|滋養身體
obedient|ob 朝向+ed 聽+ient|聽話的
objective|ob 對著+ject 丟+ive|放在面前的東西、不帶自己想法
oblige|ob 朝向+lige 綁|用責任綁住
obscure|ob 在上+scure 蓋住|被蓋住看不清
observe|ob 對著+serve 注意、保持|一直注意看
obsess|ob 對著+sess 坐|坐在你心裡不走
obstacle|ob 對著+sta 站+cle|站在前面擋路
obstruct|ob 對著+struct 建造|在路上蓋東西擋住
obtain|ob 加強+tain 握住|握到手
occasion|oc 朝向+cas 掉落+ion|時機掉到你面前
occupy|oc 加強+cupy 抓|抓住、佔著
occurrence|oc 朝向+curr 跑+ence|跑到你面前的事
offend|of 對著+fend 打|打到別人的心
omit|o 離開+mit 送|送走、漏掉
opponent|op 對著+pon 放+ent 人|放在對面的人
oppose|op 對著+pose 放|放在對面
opposite|op 對著+pos 放+ite|放在對面的
oppress|op 對著+press 壓|一直壓著人
optimism|optim 最好+ism|往最好的地方想
orient|ori 升起+ent|朝太陽升起的方向找位置
original|origin 起源+al|從起源來的
ornament|orna 裝飾+ment|拿來裝飾的東西
orthodox|ortho 正確+dox 意見|大家認為正確的
outrageous|outrage 過分+ous|太過分的
paradox|para 相反、旁邊+dox 意見|和一般看法相反
paragraph|para 旁邊+graph 寫|旁邊做記號分開的一段文字
parallel|para 旁邊+llel 彼此|彼此在旁邊、不相交
paralyze|para 旁邊+lyze 鬆開|身體一邊鬆掉不能動
parasite|para 旁邊+site 食物|在別人旁邊吃東西的
parliament|parlia 說話+ment|大家說話討論的地方
participant|part 部分+i+cip 拿+ant 人|拿到其中一份的人
participate|part 部分+i+cip 拿+ate|拿到其中一份
particle|part 部分+icle 小|很小的部分
partial|part 部分+ial|只有一部分的
passage|pass 通過+age|通過的地方
passenger|pass 通過+enger 人|搭車經過的人
passion|pass 受苦、感受+ion|強烈到會痛苦的感受
passive|pass 承受+ive|只承受、不主動的
passport|pass 通過+port 港口|通過港口的證件
pastime|pas 度過+time 時間|打發時間的事
pathetic|path 感受+etic|讓人心裡難受的
patience|pati 忍受+ence|能忍受
patriot|patri 父親、祖國+ot 人|愛祖國的人
patron|patr 父親+on|像父親一樣照顧你的人
pedestrian|ped 腳+estrian 人|用腳走的人
pedal|ped 腳+al|用腳踩的
peculiar|peculi 私人財產+ar|只屬於自己的、很特別
penalty|pen 處罰+al+ty|處罰
penetrate|penetr 內部+ate|進到最裡面
peninsula|pen 幾乎+insula 島|幾乎是島
pension|pens 秤、付錢+ion|定期付的錢
perceive|per 完全+ceive 拿|完全拿進心裡
perception|per 完全+cept 拿+ion|完全拿進心裡
percent|per 每+cent 一百|每一百個裡面
perfection|per 完全+fect 做+ion|完全做好
perform|per 完全+form 執行|完整做出來
perfume|per 穿過+fume 煙|煙一樣飄散的香氣
permanent|per 一直+man 停留+ent|一直停留著
permit|per 通過+mit 送|讓你通過
perplex|per 完全+plex 摺|全部摺在一起、搞不清楚
persecute|per 一直+secute 跟隨|一直追著打
persevere|per 非常+severe 嚴格|對自己非常嚴格、不放棄
persistent|per 一直+sist 站+ent|一直站著不走
personnel|person 人+nel|公司裡全部的人
perspective|per 透過+spect 看+ive|透過某個角度看
persuade|per 完全+suade 勸|勸到你答應
persuasion|per 完全+suas 勸+ion|勸到你答應
pessimism|pessim 最壞+ism|往最壞的地方想
petition|pet 追求+ition|去追求、請求
petroleum|petr 石頭+oleum 油|石頭裡的油
phenomenon|phenomen 顯現+on|顯現在眼前的事
philosopher|philo 愛+soph 智慧+er 人|愛智慧的人
philosophy|philo 愛+soph 智慧+y|愛智慧
photography|photo 光+graphy 寫、畫|用光來畫
physician|phys 身體、自然+ic+ian 人|照顧身體的人
physics|phys 自然+ics 學科|研究自然的學科
pioneer|pion 步兵+eer 人|走在最前面開路的人
playwright|play 戲劇+wright 工匠|製作戲劇的工匠
plural|plur 多+al|多個的
poisonous|poison 毒+ous|有毒的
politics|polit 城市+ics|城市的事務
pollute|pol 向前+lute 弄髒|弄髒
ponder|ponder 重量|在心裡秤重量
popularity|popul 人民+ar+ity|人民都喜歡
populate|popul 人民+ate|住滿人
portable|port 搬運+able 能|能帶著走的
portfolio|port 帶+folio 紙張|帶著走的一疊紙
portrait|por 往前+trait 拉、畫線|把人的樣子畫出來
portray|por 往前+tray 拉、畫線|把樣子畫出來
position|pos 放+ition|放的地方
possess|pos 有力量+sess 坐|坐在上面、佔為己有
postpone|post 後面+pone 放|放到後面
postponement|post 後面+pone 放+ment|放到後面
potent|pot 力量+ent|有力量的
potential|pot 力量+ent+ial|還沒用出來的力量
practical|pract 做+ical|真的做得到的
precaution|pre 事先+caut 小心+ion|事先小心
precede|pre 之前+cede 走|走在前面
precedent|pre 之前+ced 走+ent|走在前面的例子
precious|preci 價值+ous|很有價值的
precise|pre 前面+cise 切|切得剛剛好
predator|pred 搶奪+ator 人|搶奪別人的動物
predecessor|pre 之前+de 離開+cess 走+or 人|比你先走的人
predict|pre 事先+dict 說|事先說出來
prediction|pre 事先+dict 說+ion|事先說出來
preference|pre 前面+fer 帶+ence|把喜歡的帶到前面
pregnancy|pre 之前+gn 出生+ancy|出生之前
pregnant|pre 之前+gn 出生+ant|出生之前
prehistoric|pre 之前+histor 歷史+ic|有歷史記錄之前的
prejudice|pre 事先+jud 判斷+ice|還沒了解就先判斷
preliminary|pre 之前+limin 門檻+ary|進門之前的
premature|pre 之前+mature 成熟|成熟之前
premier|prem 第一+ier|第一位
preparation|pre 事先+par 準備+ation|事先準備
prescription|pre 事先+script 寫+ion|事先寫好該吃什麼藥
presence|pre 在前+s 存在+ence|在你面前
preservation|pre 事先+serv 保存+ation|事先保護好
preside|pre 在前+side 坐|坐在最前面
president|pre 在前+sid 坐+ent 人|坐在最前面的人
prestige|pre 在前+stige 迷住、綁|耀眼到讓人著迷
presume|pre 事先+sume 拿|事先就當成真的
pretend|pre 在前+tend 伸展|在前面擺出假的樣子
prevail|pre 在前+vail 力量|力量勝過別人
prevent|pre 事先+vent 來|事先來擋
prevention|pre 事先+vent 來+ion|事先來擋
preview|pre 事先+view 看|事先看
previous|pre 之前+vi 路+ous|走在前面路上的
primary|prim 第一+ary|第一的
primitive|prim 最早+itive|最早期的
principal|prin 第一+cip 拿+al|拿第一位的
principle|prin 第一+cip 拿+le|最先要遵守的
priority|prior 在前+ity|排在前面的
privacy|priv 個人+acy|個人的事
privatize|priv 個人+at+ize|變成私人的
privilege|privi 個人+lege 法律|只給某些人的法律
probable|prob 證明+able 能|能被證明的
proceed|pro 往前+ceed 走|往前走
process|pro 往前+cess 走|一步步往前走
proclaim|pro 往前+claim 大叫|在眾人面前大聲說
produce|pro 往前+duce 引導|引出來
product|pro 往前+duct 引導|引出來的東西
profession|pro 在前+fess 說+ion|公開宣稱自己會的工作
professor|pro 在前+fess 說+or 人|在眾人面前說的人
proficiency|pro 往前+fic 做+iency|做得很有進展
profile|pro 往前+file 線條|往前畫出的輪廓線
profit|pro 往前+fit 做|做了有進展
profound|pro 往前+found 底部|一直到底、很深
progressive|pro 往前+gress 走+ive|往前走的
prohibition|pro 在前+hibit 握住+ion|擋在前面不讓做
prohibit|pro 在前+hibit 握住|擋在前面不讓做
projection|pro 往前+ject 丟+ion|往前丟出去
prolong|pro 往前+long 長|往前拉長
prominent|pro 往前+min 突出+ent|突出在前面
promise|pro 往前+mise 送|先把話送出去
promote|pro 往前+mote 動|往前推
prompt|pro 往前+mpt 拿|馬上拿出來
pronounce|pro 往前+nounce 說|說出來
propaganda|pro 往前+pag 固定、插枝+anda|像插枝一樣到處散播
property|proper 自己的+ty|自己的東西
prophet|pro 事先+phet 說|事先說的人
proportion|pro 按照+port 部分+ion|按照各部分來分
proposal|pro 往前+pos 放+al|放到大家面前
propose|pro 往前+pose 放|放到大家面前
prosecute|pro 往前+secute 跟隨|一路追到法庭
prospect|pro 往前+spect 看|往前看到的
prosper|pro 按照+sper 希望|照著希望走
protagonist|prot 第一+agon 競賽+ist 人|最主要的演出者
protection|pro 在前+tect 蓋住+ion|在前面蓋住
protest|pro 在前+test 作證|在眾人面前表示意見
prototype|proto 第一+type 樣式|第一個樣式
proverb|pro 往前+verb 話|大家常說出來的話
provide|pro 事先+vide 看|事先看到需要就準備
provision|pro 事先+vis 看+ion|事先看到需要就準備
provoke|pro 往前+voke 叫|把脾氣叫出來
psychiatry|psych 心理+iatry 治療|治療心理
psychic|psych 靈魂、心理+ic|心靈的
psychology|psycho 心理+logy 學科|研究心理的學科
psychotherapy|psycho 心理+therapy 治療|治療心理
publicity|public 公眾+ity|讓大家都知道
publish|publ 公眾+ish|拿給大眾看
punctual|punct 點+ual|準時到一點不差
purchase|pur 往前+chase 追|追著去買到手
pursue|pur 往前+sue 跟隨|一直跟著追
purify|pur 純淨+ify|變純淨
qualify|qual 哪一種、品質+ify|讓品質合格
quantity|quant 多少+ity|有多少
questionnaire|question 問題+naire|一份問題
radiate|radi 光線+ate|像光線射出去
radioactive|radio 放射+act 作用+ive|會放出射線的
radical|radic 根+al|從根本改變的
radius|radi 光線、輪輻+us|像光線從中心射出
rational|rat 計算、理性+ion+al|會用理性想的
react|re 往回+act 行動|對動作做出回應
realism|real 真實+ism 主義|追求真實的主義
reassure|re 再次+as 朝向+sure 確定|再一次讓你安心
rebel|re 反對+bel 戰爭|起來反抗打仗
recall|re 往回+call 叫|叫回來
recede|re 往回+cede 走|往回走
receipt|re 往回+ceipt 拿|拿到之後給的單子
receive|re 往回+ceive 拿|拿回來
recession|re 往回+cess 走+ion|經濟往後退
recipient|re 往回+cip 拿+ient 人|拿到東西的人
recite|re 再次+cite 叫、念|再念一次
recognition|re 再次+cogn 知道+ition|再次認出來
recognize|re 再次+cogn 知道+ize|再次認出來
recommend|re 加強+com 加強+mend 交託|放心交給你
reconcile|re 再次+con 一起+cile 叫|再把大家叫到一起
recovery|re 往回+cover 拿到+y|把健康拿回來
recreation|re 再次+creat 創造+ion|重新創造活力
recruit|re 再次+cruit 增長|讓人數再增加
rectangle|rect 直+angle 角|四個直角
recycle|re 再次+cycle 循環|再用一次
reduction|re 往回+duct 引導+ion|往回拉、變少
redundancy|red 再次+und 波浪+ancy|像水滿到溢出
refer|re 往回+fer 帶|帶回去看來源
referendum|re 往回+fer 帶+endum 該做的|帶回去讓人民決定的事
refine|re 再次+fine 細緻|再弄得更細緻
reflect|re 往回+flect 彎|光線彎回來
reform|re 再次+form 形狀|重新做成新的樣子
refresh|re 再次+fresh 新鮮|再變新鮮
refrigerator|re 再次+friger 冷+ator|保持冷的機器
refuge|re 往回+fuge 逃|往回逃到安全的地方
refund|re 往回+fund 倒|把錢倒回去
refusal|re 往回+fus 倒+al|把東西倒回去、不收
refuse|re 往回+fuse 倒|把東西倒回去、不收
refute|re 往回+fute 打|把說法打回去
regardless|regard 在意+less 沒有|不在意
regime|reg 統治+ime|統治的方式
regional|reg 統治+ion+al|統治的一塊地方
register|re 往回+gist 帶+er|帶回來記錄
regret|re 再次+gret 哭|想起來又哭
regulate|reg 規則、統治+ulate|用規則管理
rehabilitate|re 再次+habil 能力+itate|讓能力再回來
rehearse|re 再次+hearse 耙|再耙一次、反覆練
reinforce|re 再次+in 使+force 力量|再加上力量
rejection|re 往回+ject 丟+ion|丟回去
rejoice|re 加強+joice 高興|非常高興
relax|re 往回+lax 鬆|放鬆回來
release|re 往回+lease 鬆開|鬆開放走
relentless|re 往回+lent 軟、彎+less 不|不會軟下來
relevant|re 往回+lev 舉起+ant|提起來有關係的
reliable|re 往回+li 綁+able 能|能綁在上面的
relic|re 往後+lic 留下|留下來的東西
relief|re 往回+lief 輕|變輕了
relieve|re 往回+lieve 輕|讓它變輕
religious|re 加強+lig 綁+ious|和神綁在一起的
reluctant|re 反對+luct 掙扎+ant|掙扎著不想做
rely|re 往回+ly 綁|綁在上面、靠著
remain|re 往後+main 停留|留在後面
remark|re 再次+mark 注意|特別注意到就說出來
remedy|re 再次+med 治療+y|治好
remind|re 再次+mind 心|再放回心裡
reminiscent|re 再次+min 記得+iscent|讓人再想起
remote|re 往後+mote 移動|移到很遠
removal|re 往回+mov 移動+al|移走
remove|re 往回+move 移動|移走
render|re 往回+nder 給|給出去、使變成
renew|re 再次+new 新|再變新
renowned|re 再次+nown 名字+ed|名字一再被提起
repay|re 往回+pay 付|付回去
repetition|re 再次+pet 追求+ition|再追一次、重複
replace|re 往回+place 放|放別的東西到原位
represent|re 再次+present 呈現|替別人呈現
reproduce|re 再次+pro 往前+duce 引導|再產生一個
reptile|rept 爬+ile|爬行的動物
republic|re 事物+public 公眾|屬於大眾的國家
reputation|re 再次+put 想+ation|大家反覆想到你的樣子
request|re 再次+quest 尋求|提出請求
require|re 再次+quire 尋求|一定要找到
rescue|re 加強+scue 甩開|把危險甩開
resemble|re 加強+semble 相像|很像
resentment|re 反覆+sent 感覺+ment|一直覺得被冒犯
reservation|re 往後+serv 保留+ation|留到後面用
reservoir|re 往後+serv 保留+oir 場所|保留水的地方
reside|re 往後+side 坐|坐下來不走、住著
resign|re 往回+sign 簽名|簽名退出
resist|re 反對+sist 站|站著對抗
resolve|re 加強+solve 鬆開|把結完全解開
resolution|re 加強+solu 鬆開+tion|把結完全解開
resort|re 再次+sort 出去|一再去的地方
resource|re 再次+source 湧出|一直湧出來可以用
respectful|re 回頭+spect 看+ful 充滿|回頭多看一眼、尊敬
respective|re 回頭+spect 看+ive|一個個分別看
response|re 往回+sponse 承諾|給出回答
responsible|re 往回+spons 承諾+ible|能給出交代的
restore|re 再次+store 立起|再立起來
restraint|re 往回+straint 拉緊|拉回來不讓動
restrict|re 往回+strict 拉緊|拉緊不給太多空間
resume|re 再次+sume 拿|再拿起來做
retail|re 再次+tail 切|切成小份來賣
retain|re 往回+tain 握住|握住不放
retire|re 往回+tire 拉|從工作拉回來
retort|re 往回+tort 扭|把話扭回去
retreat|re 往回+treat 拉|往回拉、後退
retrieve|re 再次+trieve 找到|再找回來
reveal|re 往回+veal 面紗|把面紗拉開
revenge|re 往回+venge 報復|報復回去
revenue|re 往回+venue 來|回到手上的錢
reverse|re 往回+verse 轉|轉回去
revise|re 再次+vise 看|再看一次改正
revival|re 再次+viv 活+al|再活過來
revive|re 再次+vive 活|再活過來
revolt|re 往回+volt 轉|轉過頭來反抗
revolution|re 往回+volut 轉+ion|整個翻轉
ridiculous|rid 笑+icul+ous|讓人笑的
rigid|rig 僵硬+id|硬硬的
rigorous|rigor 僵硬+ous|很嚴格不能通融
rotate|rot 輪子+ate|像輪子轉
routine|rout 路+ine|每天走一樣的路
rural|rur 鄉下+al|鄉下的
sacred|sacr 神聖+ed|神聖的
sacrifice|sacri 神聖+fice 做|獻給神
salvage|salv 救+age|救回來
sanitation|sanit 健康+ation|讓環境健康
satellite|satellit 隨從+e|跟著行星轉的
satisfaction|satis 足夠+fact 做+ion|做到足夠
satisfy|satis 足夠+fy|做到足夠
scenario|scen 場景+ario|一場一場的情節
scholar|schol 學校+ar 人|做學問的人
scientific|sci 知道+ent+ific|有根據、求知的
script|script 寫|寫好的稿子
sculptor|sculpt 雕刻+or 人|雕刻的人
sector|sect 切+or|切出來的一塊
segment|seg 切+ment|切出來的一塊
seclude|se 分開+clude 關|分開關起來
secure|se 沒有+cure 擔心|不用擔心
seduce|se 離開+duce 引導|把人引到別處去
segregate|se 分開+greg 群體+ate|從群體分開
semester|se 六+mester 月|六個月
seminar|semin 種子+ar|種下知識種子的地方
senator|sen 年長+ator 人|年長有經驗的人
senior|sen 年長+ior 較|比較年長
sensation|sens 感覺+ation|感覺
sensitive|sens 感覺+itive|很容易感覺到的
sensor|sens 感覺+or|能感覺到的裝置
sentiment|sent 感覺+i+ment|心裡的感覺
separation|se 分開+par 準備+ation|分開放
sequence|sequ 跟隨+ence|一個跟一個
session|sess 坐+ion|坐下來開會的時間
severe|se 沒有+vere 溫和|不溫和的
significant|sign 記號+i+fic 做+ant|值得做記號的
similarity|simil 一樣+ar+ity|很像
simplify|simpl 簡單+ify|變簡單
simulate|simul 一樣+ate|做得一樣
sincere|sin 一個+cere 生長|從頭到尾一個樣子、不假
situation|situ 位置+ation|所在的處境
skeptical|skept 仔細看+ical|看來看去不相信
sociable|soci 同伴+able|喜歡交朋友的
socialism|soci 同伴+al+ism 主義|共享的主義
sociology|socio 社會+logy 學科|研究社會的學科
solar|sol 太陽+ar|太陽的
solidarity|solid 堅固+ar+ity|結合得很堅固
solitary|sol 單獨+itary|單獨的
solitude|sol 單獨+itude|一個人的狀態
sophisticated|soph 智慧+ist+ic+ated|很有智慧、懂很多
sophomore|sopho 智慧+more 愚笨|有點懂又還不太懂
souvenir|sou 從下+venir 來|讓回憶從心底浮上來
sovereign|sover 在上+eign 統治|在最上面統治的
spacious|spac 空間+ious|空間很大的
specialty|speci 種類+al+ty|自己特別會的一種
species|speci 外觀、種類+es|看起來同一類的
specify|speci 種類、特定+fy|說得很明確
specific|speci 種類、特定+fic 做|說得很明確的
specimen|speci 看+men|拿來看的樣本
spectacle|spect 看+acle|值得看的景象
spectator|spect 看+ator 人|看的人
spectrum|spectr 看+um|看得到的各種顏色
speculate|specul 看+ate|遠遠看著猜
spiritual|spirit 精神、氣息+ual|精神的
sponsor|spons 承諾+or 人|承諾出錢的人
spontaneous|spont 自願+aneous|自己想做的
stability|stab 站穩+ility|站得穩
stabilize|stab 站穩+il+ize|使站穩
stadium|stadi 古代賽跑的長度+um|賽跑的場地
stationary|stat 站+ion+ary|站著不動的
statistics|stat 國家、狀態+ist+ics|統計國家的數字
statue|stat 站+ue|站著的像
stature|stat 站+ure|站起來的高度
status|stat 站+us|站在什麼位置
statute|stat 設立+ute|設立的法律
stereotype|stereo 固定、立體+type 模式|固定的模式
stimulus|stimul 刺+us|刺你一下的東西
stimulate|stimul 刺+ate|刺一下讓它動
strategy|strat 軍隊+eg 帶領+y|帶兵的方法
structure|struct 建造+ure|建造的樣子
subjective|sub 在下+ject 丟+ive|被自己想法影響的
submarine|sub 在下+marine 海|在海底下的船
submerge|sub 在下+merge 沉入|沉到水下
submit|sub 在下+mit 送|從下面遞上去
subordinate|sub 在下+ordin 順序+ate|順序在下面的
subscribe|sub 在下+scribe 寫|在下面簽名
subscription|sub 在下+script 寫+ion|在下面簽名訂閱
subsequent|sub 緊接+sequ 跟隨+ent|緊跟在後的
subsidy|sub 在下+sid 坐+y|坐在後面支援的錢
substance|sub 在下+stance 站|撐在底下的實體
substantial|sub 在下+stant 站+ial|有實體的、大量的
subtle|sub 在下+tle 織布|細到織在布底下看不出來
subtract|sub 在下+tract 拉|從下面拉走
suburb|sub 靠近+urb 城市|靠近城市的地方
succeed|suc 接著+ceed 走|接著走、走到
successor|suc 接著+cess 走+or 人|接著走上來的人
suffocate|suf 在下+foc 喉嚨+ate|掐住喉嚨
suggestion|sug 在下+gest 帶+ion|悄悄把想法帶上來
suicide|sui 自己+cide 殺|殺自己
summit|summ 最高+it|最高的地方
summon|sum 在下、暗中+mon 提醒|提醒你過來
superb|super 在上+b|高高在上、極好
superficial|super 在上+fic 表面、做+ial|只在表面的
superintendent|super 在上+in 朝向+tend 伸展+ent 人|在上面看管的人
superior|super 在上+ior 較|比較上面的
superstitious|super 在上+stit 站+ious|怕有什麼站在上方
supervise|super 在上+vise 看|從上面看著
supplement|sup 在下+ple 填滿+ment|從下面補滿
supply|sup 在下+ply 填滿|補滿
supposedly|sup 在下+pos 放+ed+ly|先放在底下當前提
suppress|sup 在下+press 壓|壓下去
supreme|supr 在上+eme 最|最上面的
surface|sur 在上+face 臉、面|最上面的那一面
surgeon|surg 手工+eon 人|用手開刀的人
surname|sur 額外、在上+name 名字|加在名字上的姓
surpass|sur 在上+pass 通過|從上面超過去
surplus|sur 在上+plus 更多|多出來的
surrender|sur 在上+render 給|把自己交出去
surveillance|sur 在上+veill 看守+ance|從上面看守
survey|sur 在上+vey 看|從上面整個看一遍
survivor|sur 超過+viv 活+or 人|活得比災難久的人
survive|sur 超過+vive 活|活得比災難久
suspect|su 從下+spect 看|偷偷從下面看
suspense|sus 在下+pense 掛|心一直掛著
suspension|sus 在下+pens 掛+ion|掛著先不動
suspicious|su 從下+spic 看+ious|偷偷從下面看的
sustain|sus 在下+tain 握住|從下面撐住
symbolic|sym 一起+bol 丟、放+ic|放在一起代表的
symmetry|sym 一起+metry 測量|兩邊量起來一樣
sympathize|sym 一起+path 感受+ize|和你有一樣的感受
sympathy|sym 一起+path 感受+y|和你有一樣的感受
symphony|sym 一起+phon 聲音+y|各種樂器一起發聲
symptom|sym 一起+ptom 掉落|和病一起出現的
syndrome|syn 一起+drome 跑|一起跑出來的一組症狀
synonym|syn 一樣+onym 名字|意思一樣的字
synthetic|syn 一起+thet 放+ic|放在一起做成的
synthesis|syn 一起+thesis 放|放在一起
systematic|sy 一起+stem 站立+atic|組在一起有條理的
technique|techn 技術+ique|做事的技術
technology|techno 技術+logy 學科|技術的學問
tedious|tedi 厭倦+ous|讓人厭倦的
telecommunications|tele 遠+commun 共同+ic+ations|和遠方溝通
telegraph|tele 遠+graph 寫|寫到遠方
telescope|tele 遠+scope 看|看遠方
temporary|tempor 時間+ary|只有一段時間的
tenant|ten 握住+ant 人|暫時握有房子的人
tendency|tend 伸展+ency|往某個方向伸過去
tension|tens 拉緊+ion|拉得很緊
tentative|tent 嘗試+ative|先試試看的
terminal|termin 界線、結束+al|終點的
terminate|termin 界線、結束+ate|結束
terrific|terr 嚇+i+fic 做|本來是嚇人，後來變成好得嚇人
terrify|terr 嚇+ify|嚇人
territory|terr 土地+itory|管轄的土地
testify|test 作證+ify|出來作證
textile|text 編織+ile|織出來的布
texture|text 編織+ure|織起來摸到的感覺
theology|theo 神+logy 學科|研究神的學科
theoretical|theor 觀看、思考+etical|用想的、還沒做的
theory|theor 觀看、思考+y|仔細想出來的說法
therapy|therap 治療、照顧+y|治療
thermometer|thermo 熱+meter 測量|量熱度的
timid|tim 害怕+id|膽小的
tolerable|toler 忍受+able 能|能忍受的
tolerate|toler 忍受+ate|忍受
torment|tor 扭+ment|像被扭一樣痛苦
torture|tort 扭+ure|像被扭一樣痛苦
tournament|tourn 轉+a+ment|騎士騎馬轉身比武
toxic|tox 毒+ic|有毒的
tradition|tra 越過+dit 給+ion|一代一代交過去
tragedy|trag 山羊+edy 歌|古希臘的悲劇叫山羊之歌
traitor|trait 交出去+or 人|把自己人交出去的人
transaction|trans 越過+act 做+ion|兩邊交換完成的事
transfer|trans 越過+fer 帶|帶到另一邊
transform|trans 越過+form 形狀|變成另一個形狀
transit|trans 越過+it 走|走過去
transition|trans 越過+it 走+ion|從一邊走到另一邊
translate|trans 越過+late 帶|帶到另一種語言
transmission|trans 越過+miss 送+ion|送過去
transmit|trans 越過+mit 送|送過去
transparent|trans 穿過+par 出現+ent|光能穿過、看得到後面
transplant|trans 越過+plant 種植|種到另一個地方
transportation|trans 越過+port 搬運+ation|搬到另一邊
tremendous|trem 發抖+end+ous|大到讓人發抖
triple|tri 三+ple 摺|三倍
triumph|triumph 凱旋|打勝仗的遊行
tropical|trop 轉+ical|太陽轉向的回歸線附近
tuition|tuit 看顧+ion|請老師照顧教導的錢
tutor|tut 看顧+or 人|看顧學生的人
ultimate|ultim 最後+ate|最後的
unanimous|un 一個+anim 心+ous|大家一條心
unconditional|un 沒有+con 一起+dit 說+ion+al|沒有說好條件的
undergo|under 在下+go 走|從底下走過、承受
undermine|under 在下+mine 挖|從底下挖空
undertake|under 在下+take 拿|接下來扛著
unify|uni 一個+fy|變成一個
union|uni 一個+on|合成一個
unique|uni 一個+que|只有一個的
unite|uni 一個+te|合成一個
unity|un 一個+ity|合成一個
universal|uni 一個+vers 轉+al|轉成一個整體、全部都有
unprecedented|un 沒有+pre 之前+ced 走+ent+ed|前面沒有人走過
urban|urb 城市+an|城市的
utensil|utens 使用+il|拿來用的東西
utility|util 有用+ity|有用
utilize|util 有用+ize|拿來用
vacant|vac 空+ant|空的
vaccine|vacc 牛+ine|最早的疫苗來自牛痘
vacuum|vacu 空+um|空的空間
vague|vag 遊走+ue|飄來飄去不清楚
valid|val 力量、價值+id|有效力的
vanish|van 空+ish|變空、不見
vanity|van 空+ity|空虛、愛面子
variation|vari 改變+ation|改變
vegetarian|veget 植物+arian 人|吃植物的人
venture|vent 來+ure|去面對未知要來的事
verbal|verb 話+al|用話說的
verify|ver 真實+ify|證明是真的
verdict|ver 真實+dict 說|說出真相
vertical|vert 轉+ical|從轉折的最高點直直往下
veteran|veter 老+an 人|老經驗的人
viable|vi 生命+able 能|活得下去的
vibrate|vibr 搖動+ate|搖動
victor|vict 征服+or 人|打贏的人
victory|vict 征服+ory|打贏
vigorous|vig 活力+or+ous|很有活力的
vigor|vig 活力+or|活力
violate|viol 暴力+ate|用暴力侵犯規則
violent|viol 暴力+ent|暴力的
visible|vis 看+ible 能|能看到的
vision|vis 看+ion|看
visual|vis 看+ual|看的
visualize|vis 看+ual+ize|在腦中看見
vital|vit 生命+al|和生命有關的
vitamin|vit 生命+amin 胺|維持生命的物質
vivid|viv 活+id|像活的一樣
vocabulary|voc 叫、聲音+abulary|叫出東西名字的字
vocal|voc 聲音+al|聲音的
vocation|voc 叫+ation|被召喚去做的工作
volume|vol 捲+ume|一捲一捲的書
volunteer|volunt 意願+eer 人|自願去做的人
withdraw|with 往回、離開+draw 拉|往回拉
withhold|with 往回+hold 握住|握著不給
withstand|with 對抗+stand 站|站著撐住
worship|wor 價值+ship 狀態|覺得很有價值、崇拜
container|con 一起+tain 握住+er|把東西握在一起的東西
contention|con 一起+tent 伸展、拉+ion|互相拉扯爭奪
tender|tend 柔軟+er|軟軟的
research|re 再次+search 找|一再地找
criticize|crit 判斷+ic+ize|判斷好壞
critic|crit 判斷+ic|判斷作品好壞的人
critical|crit 判斷+ical|要做判斷的時刻
criticism|crit 判斷+ic+ism|判斷後說出的意見
version|vers 轉+ion|轉換出來的另一個樣子
limitation|limit 界線+ation|畫出界線
creation|creat 創造+ion|創造出來的東西
creativity|creat 創造+iv+ity|創造的能力
arise|a 加強+rise 升起|升起來、出現
overlook|over 越過+look 看|視線越過去沒看到
overcome|over 越過+come 來|越過難關
endanger|en 使+danger 危險|使陷入危險
trait|trait 拉、畫線|畫出一個人的線條
option|opt 選擇+ion|可以選的
optional|opt 選擇+ion+al|可以自己選的
signature|sign 標記+ature|自己的標記
disorder|dis 不+order 順序|沒有順序
discomfort|dis 不+comfort 舒服|不舒服
overall|over 越過+all 全部|整個蓋過去
outbreak|out 向外+break 打破|突然破開冒出來
oxygen|oxy 酸+gen 產生|以前以為會產生酸的氣體
disadvantage|dis 不+advantage 優勢|沒有優勢
outcome|out 向外+come 來|最後出來的
prime|prim 第一+e|排第一的
lecture|lect 讀+ure|讀給大家聽
lecturer|lect 讀+ur+er 人|讀給大家聽的人
assistance|as 朝向+sist 站+ance|站到你旁邊
messenger|messeng 送的訊息+er 人|送訊息的人
accessory|ac 朝向+cess 走+ory|跟著主體走的附加物
ministry|mini 小、服務+stry|為國家服務的部門
activist|act 行動+iv+ist 人|採取行動的人
grammar|gram 寫、字母+mar|寫字的規則
overthrow|over 翻過+throw 丟|整個丟翻過去
outnumber|out 超過+number 數量|數量超過
accidental|ac 朝向+cid 掉落+ent+al|突然掉到頭上的
province|pro 在前+vince 征服|以前征服來的土地
provincial|pro 在前+vinc 征服+ial|省的、地方的
amuse|a 加強+muse 發呆、注視|讓人看得入神
oversee|over 在上+see 看|從上面看著
disconnect|dis 分開+con 一起+nect 綁|把綁在一起的分開
pulse|puls 推+e|血液一下一下推
grace|grac 討人喜歡+e|討人喜歡的樣子
graceful|grac 討人喜歡+e+ful 充滿|充滿優雅
collector|col 一起+lect 選、收+or 人|把東西收在一起的人
collective|col 一起+lect 收+ive|收在一起的
entitle|en 使+title 頭銜|給你頭銜和權利
misfortune|mis 壞+fortune 運氣|壞運氣
mansion|man 停留+sion|可以停留居住的大房子
passionate|pass 感受+ion+ate|感受很強烈的
dental|dent 牙齒+al|牙齒的
unfold|un 相反+fold 摺|把摺的打開
supervision|super 在上+vis 看+ion|從上面看著
intuition|in 在內+tuit 看+ion|從心裡直接看到
agreeable|a 朝向+gree 喜歡+able|讓人喜歡的
fortify|fort 強+ify|變強
overturn|over 翻過+turn 轉|轉翻過去
plentiful|plen 滿+ti+ful 充滿|滿滿的
maturity|matur 成熟+ity|成熟
courageous|cour 心+age+ous|很有心膽的
respondent|re 往回+spond 承諾+ent 人|給回答的人
vowel|vow 聲音+el|自己就能發聲的音
compass|com 一起+pass 步伐|一步步量出方向
naive|na 出生+ive|像剛出生一樣單純
royalty|roy 國王+al+ty|國王一家
probe|prob 測試+e|伸進去測試
casualty|cas 掉落+ual+ty|意外倒下的人
unveil|un 相反+veil 面紗|把面紗拿掉
commentator|com 加強+ment 心、想+ator 人|把想法說出來的人
disbelief|dis 不+belief 相信|不相信
graph|graph 寫、畫|畫出來的圖
overtake|over 越過+take 拿|從後面趕上去
overflow|over 越過+flow 流|流過邊緣
overlap|over 在上+lap 疊|疊在上面
reunion|re 再次+uni 一個+on|再合在一起
reliance|re 往回+li 綁+ance|綁在上面、靠著
closure|clos 關+ure|關起來
enlarge|en 使+large 大|使變大
bonus|bon 好+us|額外的好東西
disapprove|dis 不+ap 朝向+prove 好|不認為是好的
injustice|in 不+just 公正+ice|不公正
masculine|mascul 男人+ine|男人的
nursery|nurs 餵養+ery 場所|照顧小孩的地方
physicist|phys 自然+ic+ist 人|研究自然的人
underestimate|under 在下+estim 估價+ate|估得太低
unemployment|un 沒有+employ 雇用+ment|沒有被雇用
enlighten|en 使+light 光+en|讓心裡有光
capitalism|capit 頭、資本+al+ism 主義|以資本為主的主義
cosmetic|cosm 秩序、美+etic|整理得漂亮的
coward|cow 尾巴+ard 人|夾著尾巴的人
sphere|sphere 球|圓圓的一個球
twilight|twi 兩個、半+light 光|白天黑夜之間的微光
colonial|colon 耕種、移居+ial|移民去開墾的
colony|colon 耕種、移居+y|移民去開墾的地方
subsidiary|sub 在下+sid 坐+iary|坐在下面幫忙的
grieve|griev 重+e|心裡很重
grief|grief 重|心裡很重
aggravate|ag 加強+grav 重+ate|讓它更重
alleviate|al 朝向+lev 輕+iate|讓它變輕
global|glob 球+al|整個地球的
device|de 分開+vice 分、看|分開來想出來的工具
equipment|equip 配備+ment|配備好的東西
nevertheless|never 從不+the+less 較少|一點也沒有因此減少
citizen|citi 城市+zen 人|住在城市裡的人
highlight|high 高+light 光|打上強光讓人看到
operation|oper 工作+ation|動手工作
generation|gener 出生+ation|同時期出生的一群人
designer|de 往下+sign 標記+er 人|把想法標記下來的人
tourist|tour 轉一圈+ist 人|到處繞一圈的人
electronic|electr 電+on+ic|用電子的
campaign|camp 田野、戰場+aign|本來是到戰場上打仗
kingdom|king 國王+dom 領域|國王管的領域
academic|academ 學院+ic|學院的
academy|academ 學院+y|柏拉圖教書的地方
strengthen|strength 力量+en 使|使有力量
frequent|frequ 擠滿、常常+ent|常常發生的
historic|histor 歷史+ic|在歷史上留名的
insurance|in 使+sur 確定+ance|讓未來確定有保障
beforehand|before 之前+hand 手|事情到手之前
additional|ad 朝向+dit 給+ion+al|再多給的
urgent|urg 催促+ent|一直催你的
organism|organ 器官+ism|由器官組成的生命
organic|organ 器官+ic|有生命機能的
organize|organ 器官、工具+ize|像器官一樣各司其職
magnetic|magnet 磁鐵+ic|有磁性的
dramatic|dramat 戲劇+ic|像戲一樣的
poverty|pover 窮+ty|很窮
ethnic|ethn 民族+ic|民族的
beverage|bever 喝+age|喝的東西
miniature|mini 小+at+ure|小小的模型
fasten|fast 牢固+en 使|弄牢固
patent|pat 打開+ent|公開登記的權利
guidance|guid 引導+ance|引導
tornado|torn 轉+ado|旋轉的風
volcano|volcan 火神+o|火神住的山
martial|mart 戰神+ial|戰神的、戰爭的
county|count 伯爵+y|伯爵管的土地
ecosystem|eco 環境+system 系統|環境裡的整套系統
continent|con 一起+tin 握住+ent|連在一起的一大片土地
alcoholic|alcohol 酒精+ic|含酒精的
dinosaur|dino 可怕+saur 蜥蜴|可怕的大蜥蜴
memorize|memor 記得+ize|記起來
welfare|wel 好+fare 過日子|日子過得好
humorous|humor 幽默+ous|幽默的
championship|champion 冠軍+ship 身分|爭奪冠軍身分的比賽
hardship|hard 艱難+ship 狀態|艱難的狀態
flourish|flour 花+ish|像花一樣盛開
discount|dis 拿走+count 計算|算錢時扣掉一些
clinic|clin 躺、傾斜+ic|讓病人躺下看病的地方
clinical|clin 躺、傾斜+ical|病床邊的、看診的
hygiene|hygi 健康+ene|保持健康
recorder|re 再次+cord 心+er|把內容再放回心裡的機器
cavity|cav 空、洞+ity|空的洞
elastic|elast 拉、推+ic|拉得動、會彈回的
comedy|com 狂歡+edy 歌|狂歡時唱的歌
skeleton|skelet 乾枯+on|乾掉後剩下的骨架
governor|govern 統治+or 人|統治的人
parachute|para 防止+chute 掉落|防止直直掉下來
gifted|gift 天賦+ed|有天賦的
acceptance|ac 朝向+cept 拿+ance|拿過來收下
basement|base 底部+ment|最底下那層
marginal|margin 邊緣+al|在邊緣的、很小的
calcium|calc 石灰、石頭+ium|石灰裡的元素
diabetes|dia 穿過+betes 走|水分一直流過身體
trillion|tri 三+llion|百萬乘三次的級數
mathematical|mathemat 學問+ical|數學的
mineral|miner 礦+al|礦裡的東西
singular|singul 單一+ar|只有一個的
likelihood|likeli 可能+hood 狀態|可能的程度
romantic|roman 羅曼史+tic|像愛情故事的
atomic|a 不+tom 切+ic|小到不能再切的
atom|a 不+tom 切|小到不能再切
anatomy|ana 往上、全部+tom 切+y|切開來看身體構造
virtual|virtu 能力、效果+al|效果上等於真的
hospital|hospit 客人+al|收留客人的地方
helicopter|helico 螺旋+pter 翅膀|會旋轉的翅膀
upright|up 向上+right 直|直直向上
offspring|off 離開+spring 跳出|從身上跳出來的下一代
divine|div 神+ine|神的
partnership|part 部分+ner+ship 關係|各佔一份的關係
envious|en 在上+vi 看+ous|盯著別人的看
envy|en 在上+vy 看|盯著別人的看
industrial|industri 勤勞+al|大量勤勞做工的
alliance|al 朝向+li 綁+ance|綁在一起
vinegar|vin 酒+egar 酸|酸掉的酒
vineyard|vine 葡萄藤+yard 院子|種葡萄的院子
suburban|sub 靠近+urb 城市+an|靠近城市的
modernization|modern 現代+iz+ation|變現代
quotation|quot 多少、標號+ation|標出來引用的話
melancholy|melan 黑+chol 膽汁+y|古人認為黑膽汁多會憂鬱
cholesterol|chole 膽汁+ster 固體+ol|膽汁裡的固體
imaginary|imagin 想像+ary|想像的
imaginative|imagin 想像+ative|很會想像的
imagination|imagin 想像+ation|在腦中畫圖像
whereabouts|where 哪裡+about 附近+s|大概在哪裡
outstanding|out 向外+stand 站+ing|站出來、特別顯眼
dishonest|dis 不+honest 誠實|不誠實
admiral|admir 指揮官+al|海上的指揮官
barbarian|barbar 說話聽不懂+ian 人|說話聽不懂的外族人
beautify|beaut 美+ify|變美
capitalist|capit 頭、資本+al+ist 人|擁有資本的人
caterpillar|cater 貓+pillar 毛|毛毛的像貓
commonwealth|common 共同+wealth 福祉|共同的福祉
computerize|com 一起+put 想、算+er+ize|用電腦來算
continental|con 一起+tin 握住+ent+al|大陸的
counselor|counsel 商量、忠告+or 人|給忠告的人
doughnut|dough 麵團+nut 堅果|像堅果的小麵團
editorial|e 向外+dit 給+or+ial|編輯發表出來的
examinee|examin 檢查+ee 被…的人|被考的人
execution|ex 向外+ecut 跟隨+ion|照著做到底
feeble|fee 哭+ble|讓人想哭的、很弱
furnish|furn 提供+ish|提供需要的東西
handicap|hand 手+i 在+cap 帽子|本來是手放帽子裡的抽籤遊戲
harmony|harmon 接合+y|聲音接合得剛好
harmonica|harmon 和諧+ica|吹出和諧聲音的樂器
hurricane|hurrican 風神+e|風神帶來的
iceberg|ice 冰+berg 山|冰做的山
mentor|ment 想+or 人|幫你想的人
modernize|modern 現代+ize|變現代
monster|monst 警告+er|本來是不祥的警告
monstrous|monst 警告+rous|像怪物一樣的
mournful|mourn 哀悼+ful 充滿|充滿哀傷
octopus|octo 八+pus 腳|有八隻腳
operational|oper 工作+ation+al|可以運作的
orchard|or 園子+chard 院子|種果樹的園子
outlet|out 向外+let 讓|讓東西出去的口
pending|pend 掛+ing|還掛著沒決定
petrol|petr 石頭+ol 油|從石頭裡來的油
practitioner|pract 做+ition+er 人|實際在做的人
preach|pre 在前+ach 說|在眾人前面說
ratify|rat 確定、計算+ify|使它確定生效
reckless|reck 在意+less 不|完全不在意
republican|re 事物+public 公眾+an|主張國家屬於大眾的
ruthless|ruth 同情+less 沒有|沒有同情心
rhetoric|rhetor 演說者+ic|演說的技巧
scrutiny|scrut 翻找+iny|連碎布都翻找
sibling|sib 親屬+ling 小|有血緣的手足
skyscraper|sky 天空+scraper 刮的東西|高到刮到天空
statesman|states 國家+man 人|管國家的人
summary|summ 總和+ary|加總起來的重點
surgical|surg 手工+ical|動手開刀的
syllable|syl 一起+lable 拿|一起發出來的一組音
symbol|sym 一起+bol 丟、放|放在一起代表的
thankful|thank 感謝+ful 充滿|充滿感謝
threshold|thresh 踩+old|進門時踩過的地方
troublesome|trouble 麻煩+some 有…傾向|很會惹麻煩的
tiresome|tire 疲倦+some 有…傾向|讓人疲倦的
wholesome|whole 完整、健康+some 有…傾向|對健康好的
lonesome|lone 孤單+some 有…傾向|孤單的
trademark|trade 貿易+mark 標記|做生意用的標記
trophy|troph 轉、擊退+y|擊退敵人的紀念
veterinarian|veterin 牲畜+arian 人|醫治牲畜的人
virtue|virt 男人、力量+ue|本來指勇氣和力量
wilderness|wild 野生+er+ness|野生的地方
worthwhile|worth 值得+while 時間|值得花時間的
heighten|height 高度+en 使|使變高
lengthen|length 長度+en 使|使變長
industrialize|industri 勤勞+al+ize|變成工業的
glamorous|glamor 魔法、魅力+ous|像有魔法一樣迷人
guardian|guard 守護+ian 人|守護的人
pharmacist|pharmac 藥+ist 人|管藥的人
pharmacy|pharmac 藥+y|賣藥的地方
carpenter|carpent 馬車+er 人|本來是做馬車的人
historian|histor 歷史+ian 人|研究歷史的人
vulnerable|vulner 受傷+able 能|容易受傷的`, SP=null;
function spl(l){ if(!SP){ SP=new Map(); SPL.split('\n').forEach(function(s){ var p=s.split('|'); if(p.length>2) SP.set(p[0],{p:p[1].split('+').map(function(x){ var i=x.indexOf(' '); return i<0?[x,'']:[x.slice(0,i),x.slice(i+1)]; }),t:p[2]}); }); } return SP.get(l); }
var MID={al:'形容詞字尾',ic:'形容詞字尾',ous:'形容詞字尾',an:'形容詞字尾',ar:'形容詞字尾',ent:'形容詞字尾',ial:'形容詞字尾',ual:'形容詞字尾',ion:'名詞字尾',ment:'名詞字尾',ist:'名詞字尾',or:'名詞字尾',ize:'動詞字尾',il:'形容詞字尾',ed:'形容詞字尾'};
/* 沒寫中文的都是字尾：最後一段看這個字的詞性 */
function partZh(l,p,i,n){ if(p[1]) return p[1]; if(i<n-1) return MID[p[0]]||'連接'; var w=W(l), ps=((w&&w.zh&&w.zh[0]&&w.zh[0][0])||'')[0]; return {v:'動詞字尾',n:'名詞字尾',a:'形容詞字尾'}[ps]||'字尾'; }
/* 自己沒有就借同字族的（inspection 看 inspect） */
function hasMn(l){ var w=W(l); return !!(spl(l)||(w&&w.mn)||D.xmn[l]); }
function splitOf(l){ if(hasMn(l)) return l; if(FAR[l]) return ''; return kin(l).filter(function(k){ return hasMn(k); })[0]||''; }
function splitHTML(l){
  var b=splitOf(l); if(!b) return ''; var s=spl(b), h;
  if(s){ var z=zh(b); h=s.p.map(function(p){ return '<b class="wcps">'+E(p[0])+'</b>'+(p[1]&&p[1]!=='無義'?'（'+E(p[1])+'）':''); }).join(' + ')+' <i>→</i> '+E(s.t)+(z&&s.t.indexOf(z)<0?' <i>→</i> '+E(z):''); }
  else h=E((W(b)&&W(b).mn)||D.xmn[b]).replace(/([A-Za-z]+-?)（/g,'<b class="wcps">$1</b>（').replace(/→/g,'<i>→</i>');
  return '<div class="wcpsp">'+(b!==l?'<span class="wcpfrom" data-w="'+E(b)+'">來自 <b>'+E(b)+'</b></span>':'')+'<div>'+h+'</div></div>';
}
/* 單字正下方那排拆字；原本就能點進字根的那幾段照樣能點 */
function chipsHTML(l){
  var s=spl(l), w=W(l); if(!s||s.p.length<2) return '';
  return s.p.map(function(p,i){ var g=((w&&w.sg)||[]).filter(function(x){ return x[0]===p[0]&&x[1]&&D.morph[x[1]]; })[0], mo=g&&D.morph[g[1]], sec=mo&&SEC.map.get(mo.t+':'+g[1]);
    var c=mo?({R:'tR',P:'tP',S:'tS'})[mo.t]||'':'', b='<b>'+E(p[0])+'</b><i>'+E(partZh(l,p,i,s.p.length))+'</i>';
    return sec?'<button class="sp1 '+c+'" data-s="'+E(sec.key)+'">'+b+'</button>':'<span class="sp1">'+b+'</span>'; }).join('<span class="plus">+</span>');
}

/* ---------- 字根 ---------- */
function score(l){ var w=W(l), n=lv(l); return (n>=3&&n<=6?6:0)+(w?Math.min(w.np,12)*0.5:-3)+(n>=4&&n<=6?1.5:0); }
function curated(l){ idx(); var g=(X.rtOf.get(l)||[]), cur=l; if(!g.length) kin(l).some(function(k){ if(X.rtOf.has(k)){ g=X.rtOf.get(k); cur=k; return true; } return false; }); return g.map(function(x){ return {v:x.v,vs:x.vs,z:x.z,cur:cur,r:x.r}; }); }
/* 手工表沒有的字根：用字庫的拆字資料 */
function auto(l){
  var w=W(l), out=[]; if(!w||!w.sg) return out;
  w.sg.forEach(function(sg){ var k=sg[1], mo=k&&D.morph[k]; if(!mo||(mo.t!=='R'&&mo.t!=='P')||out.length) return;
    if(mo.t==='P'&&(mo.w.length>30||rootKeys(w).length)) return;
    if(idx().rt.some(function(g){ return mo.t==='R'&&g.vs.some(function(v){ return mo.v.indexOf(v)>=0&&w.l.indexOf(v)>=0; }); })) return;
    var seen={}, rows=[];
    mo.w.concat(mo.w.indexOf(w.i)<0?[w.i]:[]).map(function(i){ return D.words[i]; }).sort(function(a,b){ return (b===w)-(a===w)||score(b.l)-score(a.l); }).forEach(function(x){
      if(x!==w&&(!okWord(x)||!visW(x)||lv(x.l)<3||lv(x.l)>6)) return; var f=fam(x.l); if(seen[f]||!x.sg||rows.some(function(q){ return same(q.w,x.l); })) return;
      var a=0,n=-1,h=[]; for(var i=0;i<x.sg.length;i++){ if(x.sg[i][1]===k){ n=i; break; } a+=x.sg[i][0].length; var m=x.sg[i][1]; if(m&&D.morph[m]) h.push(shortMorphZh(m)); } if(n<0) return; seen[f]=1;
      rows.push({w:x.l,p:x.l.slice(0,a),m:x.l.slice(a,a+x.sg[n][0].length),s:x.l.slice(a+x.sg[n][0].length),h:h.join('、'),z:zhOne(x)}); });
    if(rows.length>=3) out.push({v:mo.t==='P'?mo.v[0]+'-':mo.v.filter(function(v){ return w.l.indexOf(v)>=0; })[0]||mo.v[0],vs:[mo.t==='P'?mo.v[0]+'-':mo.v[0]],z:mo.zh.split(/[；;]/)[0],cur:l,r:rows,P:mo.t==='P'}); });
  return out;
}
function rootsOf(l){ var g=curated(l); if(!g.length) g=auto(l); var b=g.filter(function(x){ return x.r.length>=4; }); return (b.length?b:g).slice(0,2); }
var MORE={}; /* 展開過的字根，回到這張卡時保持展開 */
/* 標題用「這個字裡看得到的那個寫法」，並找出字典裡對應的整組字根 */
function head(g,l){
  var vs=g.vs||[g.v], v=vs.filter(function(x){ return g.cur.indexOf(x)>=0; })[0]||g.v;
  if(g.P) return {v:v,key:null,n:0};
  var best=null, bn=0;
  [v,g.v].some(function(q){ Object.keys(D.morph).forEach(function(k){ var mo=D.morph[k]; if(mo.t!=='R'||mo.v.indexOf(q)<0) return; var s=SEC.map.get('R:'+k); if(!s) return;
    var hit=g.r.filter(function(r){ var w=W(r.w); return w&&s.w.indexOf(w.i)>=0; }).length; if(hit>bn){ bn=hit; best=s; } }); return !!best; });
  return {v:v,key:best&&best.key,n:best?best.w.filter(function(i){ return visW(D.words[i]); }).length:0};
}
function rootHTML(l,G){
  return G.map(function(g){
    var me=g.r.filter(function(r){ return r.w===g.cur; }), hl=lv(l)>=3, seen=[g.cur];
    var rs=g.r.filter(function(r){ return r.w!==g.cur; }).map(function(r,i){ return [r,score(r.w)-(hl&&lv(r.w)<3?4:0),i]; }).sort(function(a,b){ return b[1]-a[1]||a[2]-b[2]; }).map(function(x){ return x[0]; })
      .filter(function(r){ if(seen.some(function(q){ return same(q,r.w); })) return false; seen.push(r.w); return true; }); /* 只差詞性、字尾的不放 */
    if(!rs.length) return '';
    var H=head(g,l), all=me.concat(rs), max=G.length>1?3:4, hint=all.some(function(r){ return r.h; }), id=g.v+'|'+g.z;
    var tr=function(r){ return '<tr data-w="'+E(r.w)+'" tabindex="0"'+(r.w===g.cur?' class="cur"':'')+'>'+(hint?'<td class="h">'+E(r.h)+'</td>':'')+'<td class="p">'+E(r.p)+'</td><td class="w"><b>'+E(r.m)+'</b>'+E(r.s)+'</td><td class="z">'+E(r.z)+'</td></tr>'; };
    if(all.length<=max+1||MORE[id]) max=all.length;
    var name='<span class="wcpk">'+(g.P?'字首':'字根')+'</span><b>'+E(H.v)+'</b><span>'+E(g.z)+'</span>';
    var hd=H.key?'<button class="wcdh wcph" data-s="'+E(H.key)+'">'+name+'<em>整組 '+H.n+' 字 ›</em></button>':'<div class="wcdh wcph">'+name+'</div>';
    var more=all.length>max?'<button class="wcpm" data-wcpm="'+E(id)+'">看更多 '+(all.length-max)+' 個</button>':'';
    return hd+'<div class="wcpc"><table class="wcpt rt">'+all.slice(0,max).map(tr).join('')+all.slice(max).map(function(r){ return tr(r).replace('<tr','<tr hidden'); }).join('')+'</table>'+more+(H.key&&H.n>all.length?'<button class="wcpm all" data-s="'+E(H.key)+'"'+(more?' hidden':'')+'>看整組字根 '+H.n+' 字 ›</button>':'')+'</div>';
  }).join('');
}

/* ---------- 長得像、意思也近（排最前面） ---------- */
function nearOf(l){ idx(); var u=U(); return (X.nr.get(l)||[]).filter(function(r){ return u.h.indexOf(ck('n',r.map(function(x){ return x[0]; })))<0; }).slice(0,3); }
function nearHTML(l,N){
  if(!N.length) return '';
  return '<div class="wcdh">長得像、意思也近<small>看差在哪</small></div><div class="wcpc wcpn2">'+N.map(function(g){
    var r=g.slice().sort(function(a,b){ return (b[0]===l)-(a[0]===l); }), ws=r.map(function(x){ return x[0]; });
    return '<div class="wcpg">'+r.map(function(x){
      var o=ws.filter(function(v){ return v!==x[0]; }).sort(function(a,b){ return lev(a,x[0])-lev(b,x[0]); })[0], ref=x[0]===l?o:l;
      return '<div class="wcpn1'+(x[0]===l?' cur':'')+'"'+(has(x[0])?' data-w="'+E(x[0])+'" tabindex="0"':'')+'><b>'+(lev(ref,x[0])<=3?diff(x[0],ref):E(x[0]))+'</b><span>'+txt(x[1])+'</span></div>'; }).join('')
      +'<button class="wcpx" data-dl="1" data-cmphide="'+E(ck('n',ws))+'" aria-label="刪除這組">✕</button></div>';
  }).join('')+'</div>';
}

/* ---------- 容易搞混 ---------- */
var BK=null;
function bucket(){ if(BK) return BK; BK={}; D.words.forEach(function(w){ if(!okWord(w)||!visW(w)||w.l.length<5||/[^a-z]/.test(w.l)) return; var n=lv(w.l); if(n<3||n>6) return; (BK[w.l.length]=BK[w.l.length]||[]).push(w.l); }); return BK; }
function alike(l,skip){
  if(l.length<5||/[^a-z]/.test(l)||lv(l)<2) return []; var B=bucket(), out=[];
  [-1,0,1].forEach(function(d){ (B[l.length+d]||[]).forEach(function(v){
    if(v===l||skip[v]||same(l,v)) return; var far=Math.min(l.length,v.length)>=8;
    if(v[0]!==l[0]||(far&&v.slice(0,2)!==l.slice(0,2))) return; var x=lev(l,v); if(x>(far?2:1)&&!(x===2&&l.length===v.length&&l.split('').sort().join('')===v.split('').sort().join(''))) return;
    if(far&&x===2&&l.slice(-4)!==v.slice(-4)&&l.slice(0,5)!==v.slice(0,5)) return;
    out.push([v,x*4-score(v)*0.3]); }); });
  out.sort(function(a,b){ return a[1]-b[1]; }); var f={}; return out.filter(function(x){ var k=fam(x[0]); if(f[k]) return false; return f[k]=1; }).slice(0,3).map(function(x){ return x[0]; });
}
function confOf(l,R,N){
  idx(); var u=U(), G=[], shown={}; shown[l]=1; (N||[]).forEach(function(g){ g.forEach(function(x){ shown[x[0]]=1; }); });
  u.a.forEach(function(g){ if(g.t==='cf'&&g.ws.indexOf(l)>=0) G.push({t:'me',n:g.n,k:ck('c',g.ws),r:g.ws.map(function(w){ return [w,'']; })}); });
  var inR={}; R.forEach(function(g){ g.r.forEach(function(r){ inR[r.w]=1; }); });
  (X.cfOf.get(l)||[]).forEach(function(g){
    var ws=g.r.map(function(r){ return r[0]; }), k=ck('c',ws); if(u.h.indexOf(k)>=0) return;
    if(g.t==='c'&&ws.every(function(w){ return inR[w]; })) return;
    var r=g.r.filter(function(x){ return x[0]===l||!shown[x[0]]; }); if(r.length<2) return;
    r.sort(function(a,b){ return (b[0]===l)-(a[0]===l); }); r.forEach(function(x){ shown[x[0]]=1; });
    G.push({t:g.t,k:k,r:r}); });
  G.sort(function(a,b){ return 'me u c'.indexOf(a.t)-'me u c'.indexOf(b.t); }); G=G.slice(0,4);
  if(!G.some(function(g){ return g.t==='c'; })){
    var sk=Object.assign({},inR,shown), al=alike(l,sk).filter(function(v){ return u.h.indexOf(ck('c',[l,v]))<0; });
    if(al.length) G.push({t:'a',r:[[l,'']].concat(al.map(function(v){ return [v,'']; }))}); }
  return G;
}
var TN={u:'用法有差',c:'長得像',a:'長得像',me:'我加的'};
function confHTML(l,G){
  return '<div class="wcpc">'+G.map(function(g){
    var form=g.t!=='u', ws=g.r.map(function(r){ return r[0]; });
    return '<div class="wcpg"><div class="wcpt1"><span>'+TN[g.t]+'</span>'+(g.t==='me'?'<button class="wcpx" data-cmpudel="'+E(g.k)+'" aria-label="刪除">✕</button>':g.t!=='a'?xb(g.k):'')+'</div><table class="wcpt">'+g.r.map(function(r){
      var o=ws.filter(function(v){ return v!==r[0]; }).sort(function(a,b){ return lev(a,r[0])-lev(b,r[0]); })[0];
      var ref=r[0]===l?o:l;
      return row(r[0],'<td class="w">'+(form&&lev(ref,r[0])<=3?diff(r[0],ref):E(r[0]))+'</td>',r[1]?txt(r[1]):E(zh(r[0])),{cur:r[0]===l,k:g.t==='a'&&r[0]!==l?ck('c',[l,r[0]]):''}); }).join('')+'</table>'+(g.n?'<div class="wcpn">'+txt(g.n)+'</div>':'')+'</div>';
  }).join('')+'</div>';
}

/* ---------- 近義・反義 ---------- */
var WN=null;
function wn(){ if(WN) return WN; WN={s:new Map(),a:new Map()}; (window.__WNS||'').split('|').forEach(function(g){ var m=g.split(' '); m.forEach(function(a){ m.forEach(function(b){ if(a!==b) push(WN.s,a,b); }); }); });
  (window.__WNA||'').split('|').forEach(function(p){ var m=p.split(' '); if(m.length===2){ push(WN.a,m[0],m[1]); push(WN.a,m[1],m[0]); } }); return WN; }
function zset(l){ var w=W(l), o={}; if(w) (w.zh||[]).forEach(function(x){ x[1].forEach(function(s){ s.split(/[，、；;,（）()\s]+/).forEach(function(t){ t=t.replace(/[的地]$/,''); if(t.length>=2) o[t]=1; }); }); }); return o; }
function pick(l,ws,used,u,t,n){ /* 同一坨只留一個、太簡單的不放 */
  var easy=lv(l)<3, f={}; f[fam(l)]=1; var a=[], b=[];
  ws.forEach(function(r){ var v=r[0]; if(!has(v)||used[v]||same(l,v)||u.h.indexOf(ck(t,[l,v]))>=0) return; (easy||lv(v)>=3?a:b).push(r); });
  if(!a.length) a=b.slice(0,1);
  return a.filter(function(r){ var k=fam(r[0]); if(f[k]||a.some(function(q){ return q!==r&&f['='+q[0]]&&same(q[0],r[0]); })) return false; f[k]=1; f['='+r[0]]=1; return true; }).slice(0,n);
}
/* 字形同族但意思差太遠，不借原字的近義 */
var FAR={}; 'signature continent continental liver gravity bracelet admiral bull complexion faction stature surgical pitcher inning porter poster physicist physics terminal currency visual visualize memorize treasury capitalist capitalism execution accounting cracker respondent sensor tropic republican postage organizer supervision critic generation characterize personality liability plantation computerize furniture countable grave'.split(' ').forEach(function(w){ FAR[w]=1; });
function saOf(l,CG,N){
  idx(); var u=U(), used={}, S=[], A=[], from='';
  (N||[]).forEach(function(g){ g.forEach(function(x){ if(x[0]!==l) used[x[0]]=1; }); });
  CG.forEach(function(g){ if(g.t==='u') g.r.forEach(function(r){ used[r[0]]=1; }); });
  try{ ((window.WU&&WU[l]&&WU[l].sy)||[]).forEach(function(x){ x[0].toLowerCase().split(/[／\/、,\s]+/).forEach(function(v){ used[v]=1; }); }); }catch(e){}
  var mine=[], mant=[]; u.a.forEach(function(g){ if(g.ws.indexOf(l)<0) return; var o=g.ws.filter(function(v){ return v!==l; }); if(g.t==='syn') o.forEach(function(v){ mine.push([v,g.n||'',ck('s',g.ws)]); }); if(g.t==='ant') o.forEach(function(v){ mant.push([v,g.n||'',ck('a',g.ws)]); }); });
  var L=X.syOf.get(l), base=l;
  if(!L&&!X.an.has(l)&&!FAR[l]) kin(l).some(function(k){ if(X.syOf.has(k)){ L=X.syOf.get(k); base=from=k; return true; } return false; });
  /* 這個字排在越前面的那組，越是它的主要意思；同組裡和它一起出現最多次的字放前面 */
  var at=function(g){ return g.w.map(function(x){ return x[0]; }).indexOf(base); }, tie=function(v){ return L.filter(function(g){ return g.w.some(function(x){ return x[0]===v; }); }).length; };
  if(L) L=L.map(function(g,i){ return [g,at(g),i]; }).sort(function(a,b){ return a[1]-b[1]||a[2]-b[2]; }).map(function(x){ return x[0]; });
  (L||[]).slice(0,4).forEach(function(g){
    var ws=g.w.filter(function(x){ return x[0]!==base; }).map(function(x,i){ return [x,tie(x[0]),i]; }).sort(function(a,b){ return b[1]-a[1]||a[2]-b[2]; }).map(function(x){ return x[0]; });
    var r=pick(l,ws,used,u,'s',12); r.forEach(function(x){ used[x[0]]=1; });
    var a=pick(l,g.a.map(function(v){ return [v,'']; }),used,u,'a',2); a.forEach(function(x){ used[x[0]]=1; });
    if(r.length||a.length) S.push({z:g.z,r:r,a:a}); });
  if(!L&&X.an.has(l)){ var g0=X.an.get(l)[0]; A=pick(l,g0.w,used,u,'a',3); A.z=g0.z; }
  if(!S.length&&W(l)){ var z=zset(l), c=(wn().s.get(l)||[]).filter(function(v,i,q){ return q.indexOf(v)===i&&lv(v)<=6&&Object.keys(zset(v)).some(function(t){ return z[t]; }); }).map(function(v){ return [v,'']; }); var r1=pick(l,c,used,u,'s',3); r1.forEach(function(x){ used[x[0]]=1; }); if(r1.length&&!(lv(l)>=3&&lv(r1[0][0])<3)) S.push({z:'',r:r1,a:[]}); }
  if(!A.length&&!S.some(function(s){ return s.a.length; })&&!from){ A=pick(l,(wn().a.get(l)||[]).filter(function(v){ return lv(v)<=6; }).map(function(v){ return [v,'']; }),used,u,'a',1).filter(function(r){ return lv(l)<3||lv(r[0])>=3; }); }
  return {s:S,a:A,mine:mine,mant:mant,from:from};
}
function saHTML(l,o){
  var note=function(r,z){ var m=zh(r[0],z); return !r[1]?E(m):/[\u4e00-\u9fff]/.test(r[1])?txt(r[1]):m.indexOf(r[1])>=0?txt(m):E(m)+'　'+txt(r[1]); };
  var R=function(r,t,z){ return row(r[0],'<td class="w">'+E(r[0])+'</td>',note(r,z),{k:r[2]?'':ck(t,[l,r[0]])}).replace('</tr>',r[2]?'<td class="x"><button class="wcpx" data-cmpudel="'+E(r[2])+'" aria-label="刪除">✕</button></td></tr>':'</tr>'); };
  /* 先放最接近的幾個，其餘按「看更多」；整個意思都收起來時小標一起收 */
  var key='sy|'+l, cap=o.s.length>1?4:6, extra=0, open=!!MORE[key];
  var hide=function(h){ return h.replace(/^<tr/,'<tr hidden'); };
  var rows=function(s,i){ return s.r.map(function(r,n){ var h=R(r,'s',s.z); if(open||(i<2&&(n<cap||s.r.length<=cap+1))) return h; extra++; return hide(h); }); };
  /* 近義一塊、反義一塊；有兩個以上的意思時，每個意思前面放一行小標 */
  var G=function(c,t,P){ P=P.filter(function(p){ return p[1].length; }); if(!P.length) return ''; var sub=function(p){ return p[0]?'<tr class="sb"'+(p[1].every(function(h){ return /^<tr hidden/.test(h); })?' hidden':'')+'><td colspan="3">'+p[0]+'</td></tr>':''; };
    return '<div class="wcpg '+c+'"><div class="wcpt1"><span>'+t+'</span>'+(P.length===1&&P[0][0]?'<small>'+P[0][0]+'</small>':'')+'</div><table class="wcpt">'+P.map(function(p){ return (P.length>1?sub(p):'')+p[1].join(''); }).join('')+'</table></div>'; };
  var f=o.from?'<i>'+E(o.from)+'</i> ':'';
  var h=G('sy','近義',o.s.map(function(s,i){ return [f+E(s.z),rows(s,i)]; }).concat([['我加的',o.mine.map(function(r){ return R(r,'s'); })]]))
   +G('an','反義',[['',[].concat.apply([],o.s.map(function(s){ return s.a; })).slice(0,4).map(function(r){ return R(r,'a'); })],[o.a.z?E(o.a.z):'',o.a.map(function(r){ return R(r,'a',o.a.z); })],['我加的',o.mant.map(function(r){ return R(r,'a'); })]]);
  if(extra) h+='<button class="wcpm" data-wcpm="'+E(key)+'">看更多近義字 '+extra+' 個</button>';
  return h?'<div class="wcpc">'+h+'</div>':'';
}
/* ---------- 考題例句：只標這一句用到的意思 ----------
   字典的意思幾乎一樣的直接取第一個；差很多的請 AI 看句子挑，存在這台裝置（wsn1）；AI 不能用時標「常見」，不假裝是這句的意思。點 ▾ 看全部。 */
var SN=null;
function sn(){ if(!SN){ try{ SN=JSON.parse(localStorage.getItem('wsn1')||'{}'); }catch(e){ SN={}; } } return SN; }
function snSave(){ var k=Object.keys(SN); if(k.length>3000) k.slice(0,k.length-3000).forEach(function(x){ delete SN[x]; }); try{ localStorage.setItem('wsn1',JSON.stringify(SN)); }catch(e){} }
function close1(items){ var ch=function(s){ return s.replace(/[的地使得之性而一有不…．.（）()]/g,'').split(''); }, f=ch(items[0]); return items.slice(1).every(function(m){ return ch(m).some(function(x){ return f.indexOf(x)>=0; }); }); }
function setTag(t,text,soft){ if(t.classList.contains('open')) t.dataset.short=text; else t.textContent=text; t.classList.toggle('wcsoft',!!soft); }
var asking={};
function sense(box,l){
  var w=W(l); if(!w||!box||!window.__sense) return;
  var need=[];
  [].forEach.call(box.querySelectorAll('.ctx'),function(c){
    if(c.style.display==='none') return; /* 收起來的等展開再處理 */
    var t=c.querySelector('.ptag.sn'), a=c.querySelector('.aiwrap'); if(!t||!a) return;
    var cx=w.cx[+a.dataset.k]; if(!cx) return; var s; try{ s=__sense.senseOf(w,cx); }catch(e){ return; } if(!s||!s.mf) return;
    var items=s.mf.split('、'); if(items.length<2) return;
    t.dataset.full=s.pos+' '+items.join('、'); var key=l+'|'+cx[0], got=sn()[key];
    if(got){ setTag(t,s.pos+' '+got); return; }
    if(close1(items)){ setTag(t,s.pos+' '+items[0]); return; }
    setTag(t,'常見 '+s.pos+' '+items[0],true);
    if(!asking[key]) need.push({key:key,t:t,pos:s.pos,items:items,sent:String(D.sents[cx[0]]||'').replace(/⟦/g,'【').replace(/⟧/g,'】')});
  });
  if(!need.length) return;
  need.forEach(function(x){ asking[x.key]=1; });
  var done=function(){ need.forEach(function(x){ delete asking[x.key]; }); };
  getSample().then(function(fn){
    if(!fn){ done(); return; }
    var p='你是台灣高中英文老師。下面每一句裡用【】標出單字 '+w.w+'。請判斷它在「這一句」的意思，給一個 2 到 8 個字的繁體中文（台灣用語），要能直接放進整句翻譯；字典裡有合適的就用字典的說法。只回 JSON 字串陣列，順序和句子相同，不要其他文字。\n'
      +need.map(function(x,i){ return (i+1)+'. （'+x.pos+' 字典：'+x.items.join('、')+'）'+x.sent; }).join('\n');
    return fn(p,{modelTier:'quick'}).then(function(res){
      var m=/\[[\s\S]*\]/.exec(res&&res.text||''), a=m?JSON.parse(m[0]):[];
      if(a.length===need.length) need.forEach(function(x,i){ var g=String(a[i]||'').trim(); if(!g||g.length>14||!/[\u4e00-\u9fff]/.test(g)) return; sn()[x.key]=g; [].forEach.call(document.querySelectorAll('#sheetInner .ctx .ptag.sn'),function(t){ if(t===x.t) setTag(t,x.pos+' '+g); }); });
      snSave(); done();
    });
  }).catch(done);
}
/* ---------- 給 wcd.js 用 ---------- */
var ED={};
/* 7000 外的字頁（renderExt）：同樣換成新的比較內容 */
function ext(l){ var sb=document.querySelector('#sheetInner .sbody'), c=sb&&sb.querySelector('.cmpwrap'); if(!c&&sb) c=sb.querySelector('.wcpext'); if(!c) return; var o=__wcp.get(l), d=document.createElement('div'); d.className='wcpext'+(o.ed?' wcped':''); d.dataset.l=l; setTimeout(function(){ __wcp.ai(d); },0); d.innerHTML=[o.near,o.root,o.cf,o.sa].filter(Boolean).map(function(h){ return '<div class="wcdg">'+h+'</div>'; }).join(''); c.replaceWith(d); var fs=[].find.call(sb.children,function(n){ return n.classList.contains('sec')&&n.textContent.trim()==='字族'; }); if(fs&&(d.compareDocumentPosition(fs)&4)&&fs.nextElementSibling) sb.insertBefore(d,fs.nextElementSibling.nextElementSibling); __wcp.ai(d); }
var _rx=renderExt; renderExt=function(l){ var r=_rx.apply(this,arguments); try{ ext(l); }catch(e){ console.error('wcp',e); } return r; };
function tools(l){
  var c=lsGet('vocab.cmpai.'+l);
  return '<div class="wcptl"><button class="wcpb" data-cmpadd="'+E(l)+'">＋ 自己加</button><button class="wcpb" data-wcped="'+E(l)+'">'+(ED[l]?'完成':'編輯')+'</button>'
    +(c?'':'<span class="cmpaiSlot"><button class="wcpb" data-cmpai="'+E(l)+'" hidden>✦ AI 幫我比較</button></span>')+'</div>'
    +(c?'<details class="mnd cmpai"><summary class="mnbtn">✦ AI 比較（已存）</summary><div class="mnbox" style="margin-top:6px"><div class="ai">'+E(c)+'</div><button class="btn sm ghost" data-cmpai="'+E(l)+'" data-re="1">重新產生</button></div></details>':'')+'<div class="cmpform"></div>';
}
window.__wcp={
  raw:function(){ return {syn:SYN,conf:CONF}; },
  sense:sense,
  get:function(l){ var R=rootsOf(l), N=nearOf(l), C=confOf(l,R,N), S=saOf(l,C,N); var sa=saHTML(l,S);
    return {near:nearHTML(l,N), split:splitHTML(l), chips:chipsHTML(l), root:rootHTML(l,R), cf:C.length?'<div class="wcdh">容易搞混</div>'+confHTML(l,C):'', sa:(sa?'<div class="wcdh">近義・反義</div>'+sa:'')+tools(l), ed:!!ED[l]}; },
  ai:function(box){ getSample().then(function(fn){ if(fn) [].forEach.call(box.querySelectorAll('[data-cmpai][hidden]'),function(b){ b.hidden=false; }); }); }
};
/* ---------- 點擊：看更多、編輯；刪除／新增／復原沿用 index.html 的流程，做完重畫 ---------- */
function redraw(){ BK=null; var x=document.querySelector('#sheetInner .wcpext'); if(x){ ext(x.dataset.l); return; } if(window.__wcd&&__wcd.refresh) __wcd.refresh(); }
window.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  var m=t.closest('[data-wcpm]'); if(m){ e.stopPropagation(); MORE[m.dataset.wcpm]=1; [].forEach.call(m.parentNode.querySelectorAll('[hidden]'),function(r){ r.hidden=false; }); m.remove(); return; }
  var d=t.closest('[data-wcped]'); if(d){ e.stopPropagation(); var l=d.dataset.wcped; ED[l]=!ED[l]; redraw(); return; }
  if(t.closest('[data-cmphide],[data-cmpudel],[data-cmpunhide],[data-cmpsave],[data-cundo]')) setTimeout(redraw,80);
},true);
document.addEventListener('keydown',function(e){ if(e.key==='Enter'&&e.target.matches&&e.target.matches('.wcpt tr[data-w],.wcpn1[data-w]')) e.target.click(); });
var st=document.createElement('style'); st.textContent=[
'.wcpsp{background:var(--pri-soft,var(--card));border-radius:14px;padding:11px 14px;font-size:15px;line-height:1.7;color:var(--ink);overflow-wrap:anywhere}.wcpsp .wcps{font-family:var(--f-en);color:var(--pri)}.wcpsp i{font-style:normal;color:var(--pri);font-weight:700}.wcpfrom{display:inline-block;font-size:13px;color:var(--muted);cursor:pointer;padding:2px 0}.wcpfrom b{font-family:var(--f-en);color:var(--pri)}',
'.wcpext{display:flex;flex-direction:column;gap:16px}',
'.wcpc{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px 8px;min-width:0}',
'.wcph{gap:7px}.wcph .wcpk{color:var(--ink)}.wcph b{font-family:var(--f-en);font-size:18px;color:var(--pri)}.wcph span:last-child{font-size:13.5px;font-weight:500;color:var(--muted)}',
'.wcpt{border-collapse:collapse;width:100%}.wcpt tr[data-w]{cursor:pointer;-webkit-tap-highlight-color:transparent}.wcpt td{padding:7px 0;vertical-align:baseline;line-height:1.45}',
'.wcpt .w{font-family:var(--f-en);font-size:17px;font-weight:600;color:var(--ink);white-space:nowrap;padding-left:8px;padding-right:12px;width:1%}',
'.wcpt .z{font-size:14px;color:var(--ink);padding-right:8px;overflow-wrap:anywhere}.wcpt .z .lk{font-family:var(--f-en)}',
'.wcpt tr.cur td{background:var(--pri-soft)}.wcpt tr.cur td:first-child{border-radius:9px 0 0 9px}.wcpt tr.cur td:last-child{border-radius:0 9px 9px 0}',
'.wcpt .sb td{font-size:12.5px;color:var(--muted);padding:9px 8px 1px}.wcpt .sb i{font-family:var(--f-en);font-style:normal;font-weight:700}',
'.wcpt u{text-decoration:none;color:var(--no)}',
/* 字根：前綴靠右、字根靠左，字根就會上下對齊成一條線 */
'.wcpt.rt .h{font-size:12.5px;color:var(--muted);white-space:nowrap;width:1%;padding-left:8px;padding-right:8px}',
'.wcpt.rt .p{font-family:var(--f-en);font-size:17px;font-weight:600;text-align:right;color:var(--muted);white-space:nowrap;width:1%}.wcpt.rt td.p:first-child{padding-left:8px}',
'.wcpt.rt .w{padding-left:0;padding-right:14px}.wcpt.rt .w b{color:var(--pri);font-weight:700}',
'.wcpm{display:block;width:100%;border:0;background:none;color:var(--pri);font:inherit;font-size:13.5px;font-weight:700;min-height:40px;cursor:pointer}',
'.wcpg+.wcpg{border-top:1px solid var(--line);margin-top:6px;padding-top:6px}.wcpt1{display:flex;align-items:center;gap:8px;padding:5px 8px 2px;font-size:12.5px;font-weight:700;color:var(--muted)}.wcpt1 small{font-size:12.5px;font-weight:500;color:var(--muted)}.wcpt1 i{font-family:var(--f-en);font-style:normal;font-weight:700}',
'.wcpg.an+.wcpg.sy{border-top:1px solid var(--line)}.wcpg.an .wcpt1 span{color:var(--no)}.wcpg.sy .wcpt1 span{color:var(--pri)}.wcpn{font-size:13.5px;padding:2px 8px 6px;color:var(--ink)}',
'button.wcph{border:0;background:none;padding:0;width:100%;text-align:left;font-family:inherit;cursor:pointer;align-items:baseline}.wcph em{margin-left:auto;font-style:normal;font-size:12.5px;font-weight:700;color:var(--pri);white-space:nowrap}.wcpm.all{border-top:1px solid var(--line)}.wcpm[hidden]{display:none}',
'.wcpn2 .wcpg{position:relative}.wcpn1{display:flex;flex-direction:column;gap:1px;padding:8px;border-radius:10px;cursor:pointer;-webkit-tap-highlight-color:transparent}.wcpn1.cur{background:var(--pri-soft)}.wcpn1 b{font-family:var(--f-en);font-size:18px;color:var(--ink)}.wcpn1 b u{text-decoration:none;color:var(--no)}.wcpn1 span{font-size:14px;line-height:1.55;color:var(--ink);overflow-wrap:anywhere}.wcpn1 span .lk{font-family:var(--f-en)}.wcpn2 .wcpx{position:absolute;right:2px;top:8px}',
'.ptag.sn.wcsoft{background:var(--sunk)!important;color:var(--muted)!important}',
'.wcpt .x{width:1%;padding:0}.wcpx{display:none;border:0;background:var(--sunk);color:var(--no);width:28px;height:28px;border-radius:50%;font-size:12px;padding:0;margin-left:auto;flex:none}.wcped .wcpx{display:inline-block}',
'.wcptl{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center;padding:0 4px}.wcpb{border:0;background:none;color:var(--muted);font:inherit;font-size:13px;min-height:36px;padding:0;cursor:pointer}.wcpb[data-cmpai]{color:var(--pri);font-weight:700}.wcptl .cmpaiSlot{margin-left:auto}.wcptl .cmpaiSlot:has(.mnbox){flex-basis:100%;margin:0}',
'.wcptl+.cmpform:empty{display:none}'
].join(''); document.head.appendChild(st);
if(window.__wcd&&__wcd.refresh) __wcd.refresh();
}catch(e){ console.error('wcp',e); }
})();
