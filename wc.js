/* wc.js — 寫作中心資料：轉承詞、模板、情境單字群
   轉承詞/模板卡片（空白行分隔）：
   @ 分類 | 標題 | 一句使用時機
   b: 基礎版（直敘）   m: 進階版   h: 高階版   （每行一個版本，可多行；{} 內是可替換的空格）
   s: 骨架（{} 是空格）   e: 英文例句 | 中文   r: 可代換字（用 / 分隔）   n: 小提醒／易錯
   情境單字群：  # 群名 | 圖示 | 一句說明 | 分區（沒寫＝常考議題）；  #+ 群名＝加字到已有的群；之後每行  word | 詞性 | 中文 | 常見搭配（; 分隔）
*/
window.WC={cards:[],groups:[]};
window.WCADD=function(txt){
  String(txt).split(/\n\s*\n/).forEach(function(blk){
    var L=blk.split('\n').map(function(s){return s.trim();}).filter(Boolean); if(!L.length||L[0][0]!=='@') return;
    var h=L[0].slice(1).split('|').map(function(s){return s.trim();});
    var c={cat:h[0],t:h[1],use:h[2]||'',b:[],m:[],h:[],s:[],e:[],r:[],n:[]};
    L.slice(1).forEach(function(x){ var k=x[0], v=x.slice(2).trim();
      if(x[1]!==':') return;
      if(k==='b'||k==='m'||k==='h'||k==='s'||k==='n') c[k].push(v);
      else if(k==='e'){ var p=v.split(' | '); c.e.push([p[0],p[1]||'']); }
      else if(k==='r'){ c.r=c.r.concat(v.split('/').map(function(s){return s.trim();}).filter(Boolean)); } });
    window.WC.cards.push(c);
  });
};
window.WGADD=function(txt){
  var g=null;
  String(txt).split('\n').forEach(function(ln){ ln=ln.trim(); if(!ln) return;
    if(ln.slice(0,2)==='#+'){ var nm=ln.slice(2).trim(); g=window.WC.groups.filter(function(x){ return x.t===nm; })[0]||null; return; }
    if(ln[0]==='#'){ var h=ln.slice(1).split('|').map(function(s){return s.trim();}); g={t:h[0],ic:h[1]||'',d:h[2]||'',s:h[3]||'常考議題',w:[]}; window.WC.groups.push(g); return; }
    if(!g) return; var p=ln.split('|').map(function(s){return s.trim();}); g.w.push({w:p[0],p:p[1]||'',z:p[2]||'',c:(p[3]||'').split(';').map(function(s){return s.trim();}).filter(Boolean)});
  });
};

/* ================= 轉承詞 ================= */
WCADD(`














`);

/* ================= 說理／看圖／書信模板 ================= */
WCADD(`

















`);

/* ================= 情境單字群 ================= */
WGADD(`
# 環境與永續 | 🌍 | 環境議題常用字，說理題最常見
pollute | v. | 污染 | pollute the air/water ; be polluted {by} sth.
emission | n. | 排放 | carbon emissions ; cut/reduce emissions ; emissions {of} CO2
greenhouse | n. | 溫室 | the greenhouse effect ; greenhouse gases
global warming | n. | 全球暖化 | combat/fight global warming ; contribute {to} global warming
renewable | adj. | 可再生的 | renewable energy ; renewable resources
sustainable | adj. | 永續的 | sustainable development ; a sustainable lifestyle
recycle | v. | 回收 | recycle paper/plastic ; recycling bins
waste | n./v. | 浪費；廢棄物 | a waste {of} time ; waste water/food ; food waste
endangered | adj. | 瀕臨絕種的 | endangered species ; be endangered {by} sth.
conserve | v. | 保育；節約 | conserve energy/water ; conservation {of} nature
extinct | adj. | 絕種的 | become/go extinct ; extinction {of} species
climate | n. | 氣候 | climate change ; climate crisis
reduce | v. | 減少 | reduce waste {by} 20% ; reduce A {to} B
protect | v. | 保護 | protect A {from} B ; protect the environment

# 科技與網路 | 💻 | 科技、社群媒體、AI 的相關字
technology | n. | 科技 | advanced technology ; a technology {for} Ving
digital | adj. | 數位的 | digital devices ; the digital age ; digital footprint
addicted | adj. | 沉迷的 | be addicted {to} N/Ving ; internet addiction
privacy | n. | 隱私 | invade sb.'s privacy ; protect privacy ; privacy settings
virtual | adj. | 虛擬的 | virtual reality ; virtual world
artificial | adj. | 人工的 | artificial intelligence (AI) ; artificial sweeteners
innovation | n. | 創新 | technological innovation ; innovation {in} Ving
platform | n. | 平台 | a social media platform ; a platform {for} sth.
bully | v./n. | 霸凌；惡霸 | cyberbullying ; bully sb. {into} Ving
distract | v. | 使分心 | distract sb. {from} sth. ; be easily distracted
access | n./v. | 取得；使用 | access {to} the Internet ; have/gain access {to} sth.
convenience | n. | 方便 | for convenience ; the convenience {of} Ving
spread | v. | 散播 | spread rumors/fake news ; spread {to} sb.
rely | v. | 依賴 | rely {on} sb./sth. ; rely {on} sb. {for} sth.

# 教育與學習 | 🎓 | 校園、學習、考試的相關字
curriculum | n. | 課程 | school curriculum ; the curriculum {for} …
academic | adj. | 學術的 | academic performance ; academic achievement
tuition | n. | 學費 | pay tuition ; tuition fees
scholarship | n. | 獎學金 | apply {for} a scholarship ; win a scholarship
graduate | v./n. | 畢業；畢業生 | graduate {from} a university ; a graduate {in} biology
concentrate | v. | 專心 | concentrate {on} N/Ving ; lose concentration
motivate | v. | 激勵 | motivate sb. {to} V ; be motivated {by} sth.
cheat | v. | 作弊 | cheat {on} an exam ; cheat {in} a test
pressure | n. | 壓力 | peer pressure ; under pressure ; pressure {on} sb.
independent | adj. | 獨立的 | independent thinking ; be independent {of} sb.
creativity | n. | 創造力 | foster/encourage creativity ; unleash creativity
participate | v. | 參與 | participate {in} activities ; active participation
discipline | n. | 紀律 | maintain discipline ; self-discipline
evaluate | v. | 評量 | evaluate students' performance ; evaluation {of} sth.

# 健康與生活型態 | 🥗 | 飲食、運動、身心健康
nutrition | n. | 營養 | a balanced diet ; nutrition facts ; nutritious food
obesity | n. | 肥胖 | childhood obesity ; obesity {rate}
junk food | n. | 垃圾食物 | avoid junk food ; be addicted {to} junk food
exercise | n./v. | 運動 | do regular exercise ; exercise {for} 30 minutes
stress | n./v. | 壓力 | relieve/reduce stress ; be stressed out ; stress {about} sth.
sleep | n./v. | 睡眠 | get enough sleep ; sleep deprivation ; lack {of} sleep
immune | adj. | 免疫的 | the immune system ; be immune {to} a disease
mental | adj. | 心理的 | mental health ; mental illness
anxiety | n. | 焦慮 | suffer {from} anxiety ; anxiety {about}/{over} sth.
chronic | adj. | 慢性的 | chronic disease/pain
symptom | n. | 症狀 | show symptoms ; symptoms {of} flu
prevent | v. | 預防 | prevent A {from} Ving ; prevention is better than cure
diet | n./v. | 飲食；節食 | go on a diet ; a balanced diet ; be {on} a diet
recover | v. | 康復 | recover {from} an illness ; make a full recovery

# 城市與社會 | 🏙️ | 都市生活、交通、社會議題
urban | adj. | 都市的 | urban life ; urbanization
rural | adj. | 鄉村的 | rural areas ; the rural population
congestion | n. | 擁擠；壅塞 | traffic congestion ; ease congestion
commute | v./n. | 通勤 | commute {to} work ; a long commute
public transport | n. | 大眾運輸 | take public transport ; rely {on} public transport
housing | n. | 住宅 | housing prices ; affordable housing
poverty | n. | 貧窮 | live in poverty ; eliminate poverty ; the poverty line
inequality | n. | 不平等 | income inequality ; inequality {between} A and B
unemployment | n. | 失業 | the unemployment rate ; unemployment benefits
volunteer | n./v. | 志工；自願 | volunteer {for} a cause ; volunteer {to} V ; do volunteer work
charity | n. | 慈善 | donate {to} charity ; a charity organization
community | n. | 社區 | a sense {of} community ; community service
neighbor | n. | 鄰居 | get along {with} neighbors ; neighboring countries
population | n. | 人口 | a growing population ; the population {of} Taiwan

# 旅遊與文化 | ✈️ | 旅行、文化交流、傳統節慶
tourism | n. | 觀光業 | promote tourism ; the tourism industry
destination | n. | 目的地 | a popular tourist destination ; reach one's destination
souvenir | n. | 紀念品 | buy souvenirs ; a souvenir {from} Taiwan
heritage | n. | 遺產 | cultural heritage ; preserve one's heritage
tradition | n. | 傳統 | a long-standing tradition ; follow/pass down a tradition
festival | n. | 節慶 | a cultural festival ; celebrate a festival
custom | n. | 習俗 | local customs ; it is a custom {to} V
cuisine | n. | 料理 | local cuisine ; Taiwanese cuisine
experience | n./v. | 體驗 | gain experience ; a valuable experience ; experience different cultures
diversity | n. | 多樣性 | cultural diversity ; diversity {of} …
exotic | adj. | 異國風情的 | an exotic place ; exotic food
broaden | v. | 拓展 | broaden one's horizons ; broaden one's mind
adapt | v. | 適應 | adapt {to} a new culture ; culture shock
landmark | n. | 地標 | a famous landmark ; historical landmarks

# 工作與金錢 | 💼 | 職場、消費、理財的相關字
career | n. | 職涯 | pursue a career {in} … ; career path
salary | n. | 薪水 | earn a good salary ; a salary {of} … ; raise sb.'s salary
colleague | n. | 同事 | get along {with} colleagues ; a colleague {of} mine
deadline | n. | 截止日 | meet/miss a deadline ; {under} a tight deadline
profession | n. | 專業；職業 | choose a profession ; professional skills
entrepreneur | n. | 創業家 | a young entrepreneur ; entrepreneurship
budget | n./v. | 預算 | stay within the budget ; on a tight budget ; budget {for} sth.
afford | v. | 負擔得起 | can afford {to} V / N ; afford a house
consumer | n. | 消費者 | consumer rights ; consumer behavior ; consumer goods
purchase | n./v. | 購買 | make a purchase ; purchase sth. {from} sb.
discount | n. | 折扣 | get a 20% discount ; discount {on} sth.
invest | v. | 投資 | invest {in} stocks ; invest A {in} B ; investment {in} sth.
profit | n. | 利潤 | make a profit ; profit {from} Ving ; a profit {of} …
advertise | v. | 廣告 | advertise {on} TV ; advertise a product ; advertisement {for}

# 人際與情緒 | 💬 | 家人、朋友、情緒的表達
relationship | n. | 關係 | build/maintain a relationship ; a relationship {with} sb. ; a relationship {between} A and B
trust | n./v. | 信任 | trust sb. ; place trust {in} sb. ; build trust ; trust {in}
conflict | n./v. | 衝突 | a conflict {between} A and B ; conflict {with} sb. ; resolve a conflict
compromise | n./v. | 妥協 | reach a compromise ; compromise {with} sb. {on} sth.
support | n./v. | 支持 | emotional support ; support sb. {in} Ving ; give support {to} sb.
encourage | v. | 鼓勵 | encourage sb. {to} V ; be encouraged {by} sth.
gratitude | n. | 感激 | express gratitude {to} sb. {for} sth. ; deep gratitude
embarrassed | adj. | 尷尬的 | be embarrassed {about}/{at}/{by} sth. ; feel embarrassed
frustrated | adj. | 沮喪的 | be frustrated {with} sb./sth. ; feel frustrated
anxious | adj. | 焦慮的 | be anxious {about} sth. ; be anxious {for} sb. ; be anxious {to} V
cherish | v. | 珍惜 | cherish every moment ; cherish a friendship
sympathy | n. | 同情 | have sympathy {for} sb. ; show sympathy ; express sympathy
apologize | v. | 道歉 | apologize {to} sb. {for} sth.
get along | v. | 相處 | get along {with} sb. ; get along well/badly
`);

/* ================= 12-23 主題單字擴充 ================= */
WGADD(`
#+ 環境與永續
carbon footprint | n. | 碳足跡 | reduce one's carbon footprint
deforestation | n. | 森林砍伐 | prevent deforestation ; the impact {of} deforestation
ecosystem | n. | 生態系統 | damage the ecosystem ; a fragile ecosystem
disposable | adj. | 用完即丟的 | disposable chopsticks/cups ; avoid disposable products
habitat | n. | 棲息地 | natural habitat ; the loss {of} habitat
contaminate | v. | 汙染 | be contaminated {with}/{by} chemicals
#+ 科技與網路
device | n. | 裝置 | a mobile device ; an electronic device
download | v./n. | 下載 | download an app {from} the Internet
password | n. | 密碼 | set a strong password ; reset one's password
fraud | n. | 詐騙 | online fraud ; fall victim {to} fraud
update | v./n. | 更新 | update the software ; keep sb. updated {on} sth.
interact | v. | 互動 | interact {with} others online
#+ 教育與學習
assignment | n. | 作業 | hand {in} an assignment ; complete an assignment
semester | n. | 學期 | {at} the end of the semester ; the first semester
knowledge | n. | 知識 | acquire knowledge ; have a good knowledge {of} sth.
literacy | n. | 識字；素養 | media literacy ; improve literacy
instructor | n. | 講師、教練 | a driving instructor ; a yoga instructor
memorize | v. | 背誦 | memorize vocabulary ; memorize facts
#+ 健康與生活型態
fatigue | n. | 疲勞 | suffer {from} fatigue ; mental fatigue
vitamin | n. | 維他命 | be rich {in} vitamins ; take vitamins
calorie | n. | 卡路里 | burn calories ; be low {in} calories
balanced | adj. | 均衡的 | a balanced diet ; a balanced lifestyle
moderate | adj. | 適度的 | moderate exercise ; {at} a moderate pace
habit | n. | 習慣 | develop a habit {of} Ving ; break a bad habit
#+ 城市與社會
pedestrian | n. | 行人 | a pedestrian crossing ; protect pedestrians
resident | n. | 居民 | local residents ; a resident {of} Taipei
facility | n. | 設施 | public facilities ; sports facilities
homeless | adj. | 無家可歸的 | homeless people ; be left homeless
infrastructure | n. | 基礎建設 | improve the infrastructure ; invest {in} infrastructure
skyscraper | n. | 摩天大樓 | a towering skyscraper
#+ 旅遊與文化
itinerary | n. | 行程表 | plan an itinerary ; a detailed itinerary
scenery | n. | 風景 | breathtaking scenery ; enjoy the scenery
celebrate | v. | 慶祝 | celebrate the New Year ; celebrate {with} family
attraction | n. | 景點；吸引力 | a tourist attraction ; a popular attraction
explore | v. | 探索 | explore the city {on} foot ; explore a new culture
authentic | adj. | 道地的 | authentic local food ; an authentic experience
#+ 工作與金錢
interview | n./v. | 面試；訪談 | have a job interview ; be interviewed {for} a job
employer | n. | 雇主 | a potential employer
promote | v. | 升遷；促銷 | be promoted {to} manager ; promote a new product
resign | v. | 辭職 | resign {from} one's job ; resign {as} manager
expense | n. | 花費 | living expenses ; {at} the expense {of} sth.
teamwork | n. | 團隊合作 | require teamwork ; the importance {of} teamwork
#+ 人際與情緒
respect | v./n. | 尊重 | show respect {for} sb. ; respect each other
argue | v. | 爭吵 | argue {with} sb. {about}/{over} sth.
misunderstanding | n. | 誤會 | clear {up} a misunderstanding ; avoid misunderstandings
forgive | v. | 原諒 | forgive sb. {for} sth.
loyal | adj. | 忠誠的 | be loyal {to} sb. ; a loyal friend
companion | n. | 同伴 | a travel companion ; a loyal companion
# 食物與料理 | 🍳 | 食材、口味、烹調方式 | 生活
ingredient | n. | 食材、原料 | fresh ingredients ; the main ingredient {of}/{in} sth.
recipe | n. | 食譜 | follow a recipe ; a recipe {for} success
flavor | n. | 風味 | a strong flavor ; add flavor {to} sth.
spicy | adj. | 辣的 | spicy food ; hot and spicy
delicious | adj. | 美味的 | smell delicious ; a delicious meal
appetite | n. | 胃口 | lose one's appetite ; have a good appetite
boil | v. | 水煮、煮沸 | boil water ; bring sth. {to} a boil
roast | v. | 烘烤 | roast a chicken ; roasted coffee beans
steam | v./n. | 蒸；蒸氣 | steamed rice ; steam the fish
stir | v. | 攪拌 | stir the soup ; stir sth. {into} sth.
raw | adj. | 生的 | eat sth. raw ; raw fish ; raw materials
portion | n. | 一份、部分 | a small portion {of} rice ; large portions
beverage | n. | 飲料 | alcoholic beverages ; serve beverages
vegetarian | n./adj. | 素食者；素食的 | a vegetarian diet ; become a vegetarian
# 居家與家事 | 🏠 | 家具、打掃、修理、鄰里 | 生活
household | n./adj. | 家庭；家用的 | household chores ; household appliances
chore | n. | 家事 | do the chores ; share household chores
furniture | n. | 家具（不可數） | a piece {of} furniture ; move the furniture
appliance | n. | 家電 | electrical appliances ; kitchen appliances
laundry | n. | 要洗的衣物 | do the laundry ; hang {out} the laundry
sweep | v. | 掃 | sweep the floor
vacuum | v./n. | 吸塵；真空 | vacuum the carpet ; a vacuum cleaner
tidy | adj./v. | 整齊的；整理 | keep the room tidy ; tidy {up} the room
decorate | v. | 裝飾 | decorate the room {with} flowers
repair | v./n. | 修理 | repair the roof ; be {under} repair
leak | v./n. | 漏 | a gas leak ; leak {from} the pipe
faucet | n. | 水龍頭 | turn {on}/{off} the faucet ; a dripping faucet
rent | n./v. | 房租；租 | pay the rent ; rent a house {from} sb.
landlord | n. | 房東 | pay rent {to} the landlord
# 服裝與外表 | 👗 | 穿著、流行、長相 | 生活
fashion | n. | 流行 | be {in} fashion ; go {out of} fashion
costume | n. | 戲服、傳統服裝 | a Halloween costume ; national costume
fabric | n. | 布料 | cotton fabric ; soft fabric
fit | v. | 合身 | fit sb. well ; fit {into} sth.
casual | adj. | 休閒的 | casual clothes ; a casual look
formal | adj. | 正式的 | formal wear ; a formal occasion
outfit | n. | 整套服裝 | a stylish outfit ; choose an outfit {for} the party
accessory | n. | 配件 | fashion accessories
jewelry | n. | 珠寶（不可數） | a piece {of} jewelry ; wear jewelry
elegant | adj. | 優雅的 | an elegant dress ; look elegant
appearance | n. | 外表 | judge people {by} their appearance ; physical appearance
slim | adj. | 苗條的 | stay slim ; a slim figure
wrinkle | n. | 皺紋 | get wrinkles ; iron {out} the wrinkles
resemble | v. | 長得像 | resemble one's mother ; closely resemble sth.
# 交通與通勤 | 🚇 | 開車、搭車、事故 | 生活
vehicle | n. | 車輛 | an electric vehicle ; a motor vehicle
passenger | n. | 乘客 | a passenger seat ; carry passengers
fare | n. | 車資 | a bus fare ; pay the fare
license | n. | 執照 | a driver's license ; renew one's license
intersection | n. | 十字路口 | {at} the intersection ; a busy intersection
sidewalk | n. | 人行道 | walk {on} the sidewalk
highway | n. | 公路 | {on} the highway ; a highway bridge
collision | n. | 碰撞 | a head-on collision ; a collision {with} a truck
brake | n./v. | 煞車 | hit the brakes ; brake suddenly
delay | v./n. | 延誤 | be delayed {by} heavy traffic ; {without} delay
transfer | v./n. | 轉乘；轉移 | transfer {to} the Blue Line ; transfer {from} A {to} B
route | n. | 路線 | a bus route ; take a different route
speeding | n. | 超速 | get a ticket {for} speeding
helmet | n. | 安全帽 | wear a helmet ; a safety helmet
# 飛行與住宿 | 🛫 | 機場、訂房、出國 | 生活
flight | n. | 班機 | catch a flight ; miss one's flight {to} Tokyo
departure | n. | 出發 | the departure time ; the departure gate
arrival | n. | 抵達 | {on} arrival ; the arrival {of} the train
passport | n. | 護照 | apply {for} a passport ; show one's passport
luggage | n. | 行李（不可數） | carry-on luggage ; a piece {of} luggage
customs | n. | 海關 | go {through} customs ; a customs officer
board | v. | 登機、上車 | board the plane ; a boarding pass
reservation | n. | 預訂 | make a reservation ; cancel a reservation
accommodation | n. | 住宿 | provide accommodation ; look {for} accommodation
aisle | n. | 走道 | an aisle seat ; walk {down} the aisle
currency | n. | 貨幣 | foreign currency ; exchange currency
abroad | adv. | 到國外 | study abroad ; travel abroad
jet lag | n. | 時差 | suffer {from} jet lag ; get {over} jet lag
insurance | n. | 保險 | travel insurance ; take {out} insurance
# 銀行與理財 | 💰 | 存錢、借錢、買賣 | 生活
account | n. | 帳戶 | open a bank account ; a savings account
deposit | v./n. | 存款；押金 | deposit money {in} the bank ; pay a deposit
withdraw | v. | 提款 | withdraw money {from} an account
loan | n. | 貸款 | take {out} a loan ; pay {off} a loan
debt | n. | 債務 | be {in} debt ; get {out of} debt
interest | n. | 利息；興趣 | interest rates ; pay interest {on} a loan
income | n. | 收入 | a steady income ; {on} a low income
tax | n. | 稅 | pay taxes ; a tax {on} tobacco
receipt | n. | 收據 | keep the receipt ; ask {for} a receipt
refund | n./v. | 退款 | get a refund ; a full refund {on} sth.
bargain | n./v. | 便宜貨；殺價 | a real bargain ; bargain {with} sb. {over} the price
wealthy | adj. | 富有的 | a wealthy family ; become wealthy
bankrupt | adj. | 破產的 | go bankrupt
thrifty | adj. | 節儉的 | a thrifty shopper ; thrifty habits
# 運動與比賽 | 🏀 | 訓練、輸贏、精神 | 生活
athlete | n. | 運動員 | a professional athlete ; an Olympic athlete
competition | n. | 比賽、競爭 | enter a competition ; face fierce competition
opponent | n. | 對手 | defeat one's opponent ; a tough opponent
champion | n. | 冠軍 | the world champion ; a defending champion
tournament | n. | 錦標賽 | win a tournament ; a tennis tournament
referee | n. | 裁判 | the referee blew the whistle
victory | n. | 勝利 | win a victory {over} sb. ; celebrate a victory
defeat | v./n. | 打敗；失敗 | defeat the other team ; admit defeat
spectator | n. | 觀眾 | thousands of spectators ; a spectator sport
stadium | n. | 體育場 | a packed stadium ; a baseball stadium
injury | n. | 受傷 | recover {from} an injury ; a serious injury {to} the knee
stamina | n. | 耐力 | build {up} stamina
muscle | n. | 肌肉 | build muscle ; pull a muscle
sportsmanship | n. | 運動家精神 | show good sportsmanship
# 正面個性 | 🌟 | 寫人物、推薦信、自傳好用 | 人物
generous | adj. | 慷慨的 | be generous {to} sb. ; be generous {with} one's time
considerate | adj. | 體貼的 | be considerate {of} others
ambitious | adj. | 有抱負的 | an ambitious plan ; an ambitious young man
diligent | adj. | 勤奮的 | a diligent student ; be diligent {in} one's work
courageous | adj. | 勇敢的 | a courageous decision
modest | adj. | 謙虛的 | be modest {about} one's success
optimistic | adj. | 樂觀的 | be optimistic {about} the future
sincere | adj. | 真誠的 | a sincere apology ; sincere thanks
reliable | adj. | 可靠的 | a reliable friend ; a reliable source
patient | adj. | 有耐心的 | be patient {with} children
outgoing | adj. | 外向的 | an outgoing personality
determined | adj. | 有決心的 | be determined {to} V ; a determined look
responsible | adj. | 負責任的 | be responsible {for} sth. ; hold sb. responsible {for} sth.
humorous | adj. | 幽默的 | a humorous story ; a humorous speaker
# 負面個性 | 😤 | 描寫缺點、反派角色 | 人物
selfish | adj. | 自私的 | a selfish decision ; selfish behavior
stubborn | adj. | 固執的 | be stubborn {about} sth. ; as stubborn {as} a mule
arrogant | adj. | 傲慢的 | an arrogant attitude
greedy | adj. | 貪心的 | be greedy {for} power/money
rude | adj. | 粗魯的 | be rude {to} sb. ; It is rude {to} V
jealous | adj. | 嫉妒的 | be jealous {of} sb./sth.
lazy | adj. | 懶惰的 | too lazy {to} V ; a lazy weekend
dishonest | adj. | 不誠實的 | be dishonest {about} sth.
careless | adj. | 粗心的 | a careless mistake ; be careless {with} money
impatient | adj. | 沒耐心的 | get impatient {with} sb.
pessimistic | adj. | 悲觀的 | be pessimistic {about} the future
timid | adj. | 膽小的 | a timid child ; be too timid {to} V
cruel | adj. | 殘忍的 | be cruel {to} animals
indifferent | adj. | 冷漠的 | be indifferent {to} sth.
# 開心與感動 | 😊 | 故事結尾、感想最常用 | 人物
delighted | adj. | 高興的 | be delighted {with}/{by} sth. ; be delighted {to} V
thrilled | adj. | 興奮極了的 | be thrilled {to} V ; be thrilled {with} sth.
cheerful | adj. | 開朗愉快的 | a cheerful smile ; feel cheerful
satisfied | adj. | 滿意的 | be satisfied {with} sth.
content | adj. | 滿足的 | be content {with} sth. ; be content {to} V
relieved | adj. | 鬆一口氣的 | be relieved {to} V ; feel relieved
grateful | adj. | 感激的 | be grateful {to} sb. {for} sth.
proud | adj. | 驕傲的 | be proud {of} sb./sth. ; take pride {in} sth.
touched | adj. | 感動的 | be touched {by} sth. ; feel deeply touched
amazed | adj. | 驚奇的 | be amazed {at}/{by} sth.
excitement | n. | 興奮 | jump {with} excitement ; can't hide one's excitement
laughter | n. | 笑聲（不可數） | burst {into} laughter ; be filled {with} laughter
memorable | adj. | 難忘的 | a memorable experience ; a memorable day
hopeful | adj. | 充滿希望的 | be hopeful {about} the future ; feel hopeful
# 難過與生氣 | 😢 | 看圖寫作寫心情 | 人物
disappointed | adj. | 失望的 | be disappointed {with}/{in} sb. ; be disappointed {at}/{by} sth.
depressed | adj. | 沮喪憂鬱的 | feel depressed {about} sth.
upset | adj. | 難過、不高興的 | be upset {about} sth. ; get upset
furious | adj. | 狂怒的 | be furious {with} sb. ; be furious {about}/{at} sth.
annoyed | adj. | 惱怒的 | be annoyed {with} sb. ; be annoyed {at}/{by} sth.
ashamed | adj. | 羞愧的 | be ashamed {of} sth. ; feel ashamed
guilty | adj. | 內疚的；有罪的 | feel guilty {about} sth. ; be found guilty {of} murder
terrified | adj. | 嚇壞的 | be terrified {of} sth. ; a terrified look
panic | n./v. | 恐慌 | {in} a panic ; Don't panic!
sorrow | n. | 悲傷 | express one's sorrow ; be filled {with} sorrow
regret | v./n. | 後悔 | regret Ving ; {to} one's regret
lonely | adj. | 寂寞的 | feel lonely ; a lonely old man
tear | n. | 眼淚 | burst {into} tears ; be {in} tears ; tears {of} joy
sigh | v./n. | 嘆氣 | sigh {with} relief ; let {out} a deep sigh
# 家庭與成長 | 👨‍👩‍👧 | 親子、手足、長大的過程 | 人物
sibling | n. | 兄弟姊妹 | a younger sibling ; sibling rivalry
relative | n. | 親戚 | a close relative ; a distant relative
ancestor | n. | 祖先 | worship one's ancestors
generation | n. | 世代 | the younger generation ; {from} generation {to} generation
childhood | n. | 童年 | {in} one's childhood ; childhood memories
adolescent | n./adj. | 青少年；青春期的 | adolescent behavior ; help adolescents deal {with} stress
raise | v. | 養育 | raise a child ; be raised {by} one's grandparents
adopt | v. | 領養；採用 | adopt a child ; adopt a new method
marriage | n. | 婚姻 | a happy marriage ; marriage {to} sb.
divorce | n./v. | 離婚 | get a divorce ; end {in} divorce
mature | adj. | 成熟的 | be mature {for} one's age ; a mature attitude
obey | v. | 服從 | obey one's parents ; obey the rules
nurture | v. | 培育 | nurture a child's talent
inherit | v. | 繼承、遺傳 | inherit sth. {from} sb.
# 職業名稱 | 👩‍🚒 | 各行各業怎麼說 | 人物
architect | n. | 建築師 | a landscape architect
engineer | n. | 工程師 | a software engineer ; a civil engineer
surgeon | n. | 外科醫生 | a heart surgeon ; a plastic surgeon
pharmacist | n. | 藥師 | consult a pharmacist
lawyer | n. | 律師 | hire a lawyer ; a defense lawyer
accountant | n. | 會計師 | work {as} an accountant
journalist | n. | 記者 | a freelance journalist
librarian | n. | 圖書館員 | ask the librarian {for} help
mechanic | n. | 技工 | a car mechanic
plumber | n. | 水電工 | call a plumber
electrician | n. | 電工 | a qualified electrician
carpenter | n. | 木匠 | a skilled carpenter
interpreter | n. | 口譯員 | speak {through} an interpreter
psychologist | n. | 心理學家 | a child psychologist ; see a psychologist
# 天氣 | ⛅ | 晴雨冷熱、天氣預報 | 自然
forecast | n./v. | 預報 | the weather forecast ; forecast heavy rain
temperature | n. | 溫度 | a sudden drop {in} temperature ; take sb.'s temperature
humid | adj. | 潮濕的 | hot and humid weather
chilly | adj. | 寒冷的 | a chilly morning ; feel chilly
freezing | adj. | 極冷的 | freezing cold ; {below} freezing
breeze | n. | 微風 | a gentle breeze ; a cool sea breeze
shower | n. | 陣雨 | a light shower ; get caught {in} a shower
thunder | n. | 雷 | a clap {of} thunder ; thunder and lightning
lightning | n. | 閃電 | be struck {by} lightning ; a flash {of} lightning
fog | n. | 霧 | thick/dense fog ; be hidden {in} the fog
drizzle | n./v. | 毛毛雨 | a light drizzle ; start {to} drizzle
melt | v. | 融化 | melt {in} the sun ; the ice melted
tropical | adj. | 熱帶的 | a tropical climate ; tropical fruit
storm | n. | 暴風雨 | a violent storm ; a storm hit the coast
# 天災與急難 | 🌋 | 地震、颱風、救援 | 自然
disaster | n. | 災難 | a natural disaster ; disaster relief
earthquake | n. | 地震 | a powerful earthquake struck ; survive an earthquake
typhoon | n. | 颱風 | a typhoon hit Taiwan ; be cancelled because {of} a typhoon
flood | n./v. | 水災；淹沒 | be flooded {with} water ; suffer severe floods
drought | n. | 乾旱 | a severe drought ; suffer {from} drought
famine | n. | 飢荒 | die {of} famine ; a widespread famine
landslide | n. | 山崩 | cause a landslide ; be buried {by} a landslide
volcano | n. | 火山 | an active volcano ; a volcano erupts
erupt | v. | 爆發 | erupt {without} warning ; violence erupted
collapse | v./n. | 倒塌 | the building collapsed ; the collapse {of} the bridge
evacuate | v. | 撤離 | evacuate residents {from} the area
rescue | v./n. | 救援 | rescue sb. {from} sth. ; a rescue team
survivor | n. | 倖存者 | search {for} survivors ; the only survivor {of} the crash
victim | n. | 受害者 | earthquake victims ; fall victim {to} sth.
# 動物與保育 | 🐘 | 野生動物、寵物、滅絕 | 自然
species | n. | 物種 | an endangered species ; a rare species {of} bird
wildlife | n. | 野生動植物 | protect wildlife ; a wildlife park
mammal | n. | 哺乳類 | a marine mammal ; the largest land mammal
predator | n. | 掠食者 | natural predators ; escape {from} predators
prey | n./v. | 獵物；捕食 | hunt {for} prey ; prey {on} small animals
poach | v. | 盜獵 | poach elephants {for} ivory
captivity | n. | 圈養 | be kept {in} captivity ; be bred {in} captivity
breed | v./n. | 繁殖；品種 | breed {in} the wild ; a breed {of} dog
stray | adj. | 流浪的 | a stray dog ; feed stray cats
shelter | n. | 收容所、庇護 | an animal shelter ; take shelter {from} the rain
migrate | v. | 遷徙 | migrate {to} the south ; migrate {from} A {to} B
instinct | n. | 本能 | {by} instinct ; a natural instinct {for} survival
tame | v./adj. | 馴服；溫馴的 | tame a wild horse ; a tame bird
extinction | n. | 滅絕 | be {on} the verge {of} extinction ; face extinction
# 植物與農業 | 🌾 | 種植、收成、糧食 | 自然
agriculture | n. | 農業 | organic agriculture ; modern agriculture
crop | n. | 農作物 | grow crops ; a poor crop {of} rice
harvest | n./v. | 收成 | a good harvest ; harvest the rice
soil | n. | 土壤 | rich/fertile soil ; soil erosion
seed | n. | 種子 | plant seeds ; sow the seeds {of} sth.
fertile | adj. | 肥沃的 | fertile land ; fertile soil
pesticide | n. | 農藥 | spray pesticides {on} crops ; be free {of} pesticides
organic | adj. | 有機的 | organic vegetables ; organic farming
irrigation | n. | 灌溉 | an irrigation system ; water {for} irrigation
orchard | n. | 果園 | an apple orchard
bloom | v./n. | 開花 | be {in} full bloom ; bloom {in} spring
root | n. | 根；根源 | take root ; the root {of} the problem
grain | n. | 穀物；顆粒 | whole grains ; a grain {of} sand
cultivate | v. | 耕種；培養 | cultivate the land ; cultivate good habits
# 地形與地理 | 🏔️ | 山川海洋、方位、範圍 | 自然
continent | n. | 大陸、洲 | the African continent ; {across} the continent
peninsula | n. | 半島 | the Korean Peninsula
desert | n. | 沙漠 | the Sahara Desert ; a desert island
valley | n. | 山谷 | a deep valley ; {in} the valley
cliff | n. | 懸崖 | {on} the edge {of} a cliff ; a steep cliff
coast | n. | 海岸 | {on} the east coast ; {along} the coast
harbor | n. | 港口 | {in} the harbor ; Kaohsiung Harbor
canyon | n. | 峽谷 | the Grand Canyon
glacier | n. | 冰河 | melting glaciers
altitude | n. | 海拔高度 | {at} high altitudes ; {at} an altitude {of} 3,000 meters
border | n. | 邊界 | cross the border ; {on} the border {between} A and B
region | n. | 地區 | a mountainous region ; {in} the northern region
steep | adj. | 陡峭的 | a steep slope ; climb a steep hill
landscape | n. | 地景、風景 | the rural landscape ; a landscape painting
# 太空與天文 | 🚀 | 星球、探測、太空人 | 自然
universe | n. | 宇宙 | {in} the universe ; explore the universe
galaxy | n. | 銀河系 | a distant galaxy ; our galaxy
planet | n. | 行星 | the planet Mars ; life {on} other planets
orbit | n./v. | 軌道；繞行 | {in} orbit ; orbit the Earth
satellite | n. | 衛星 | launch a satellite ; a weather satellite
astronaut | n. | 太空人 | train {as} an astronaut
astronomer | n. | 天文學家 | an amateur astronomer
telescope | n. | 望遠鏡 | look {through} a telescope ; a space telescope
gravity | n. | 重力 | the force {of} gravity ; zero gravity
launch | v./n. | 發射；推出 | launch a rocket ; launch a new product
spacecraft | n. | 太空船 | a manned spacecraft
atmosphere | n. | 大氣層；氣氛 | the Earth's atmosphere ; a friendly atmosphere
surface | n. | 表面 | {on} the surface {of} the moon
mission | n. | 任務 | a space mission ; {on} a mission {to} Mars
# 能源 | ⚡ | 發電、省電、替代能源 | 自然
electricity | n. | 電 | generate electricity ; save electricity
generate | v. | 產生 | generate power ; generate income
solar | adj. | 太陽的 | solar energy ; solar panels
nuclear | adj. | 核能的 | nuclear power ; a nuclear power plant
fuel | n. | 燃料 | fossil fuels ; run {out of} fuel
petroleum | n. | 石油 | petroleum products
coal | n. | 煤 | burn coal ; a coal mine
turbine | n. | 渦輪機 | a wind turbine
consumption | n. | 消耗量 | energy consumption ; reduce the consumption {of} water
efficient | adj. | 有效率的 | energy-efficient appliances ; an efficient way {to} V
alternative | adj./n. | 替代的；選擇 | alternative energy ; an alternative {to} sth.
shortage | n. | 短缺 | a water shortage ; a shortage {of} energy
resource | n. | 資源 | natural resources ; limited resources
blackout | n. | 停電 | a sudden blackout ; cause a blackout
# 犯罪與法律 | ⚖️ | 警察、法庭、刑罰 | 社會
crime | n. | 犯罪 | commit a crime ; a serious crime
criminal | n./adj. | 罪犯；犯罪的 | arrest a criminal ; a criminal record
suspect | n./v. | 嫌犯；懷疑 | the prime suspect ; suspect sb. {of} Ving
arrest | v./n. | 逮捕 | arrest sb. {for} theft ; be {under} arrest
burglar | n. | 竊賊 | a burglar broke {into} the house
theft | n. | 偷竊 | be accused {of} theft ; identity theft
murder | n./v. | 謀殺 | commit murder ; a murder case
evidence | n. | 證據（不可數） | a piece {of} evidence ; evidence {of}/{for} sth.
witness | n./v. | 證人；目睹 | a witness {to} the accident ; witness a crime
trial | n. | 審判；試驗 | be {on} trial {for} murder ; a fair trial
judge | n./v. | 法官；判斷 | judge sb. {by} sth. ; the judge ruled that...
sentence | v./n. | 判刑；句子 | be sentenced {to} five years {in} prison
innocent | adj. | 無辜的 | be innocent {of} the crime ; innocent victims
punish | v. | 處罰 | punish sb. {for} sth. ; be severely punished
# 政治與政府 | 🏛️ | 選舉、政策、民主 | 社會
government | n. | 政府 | the local government ; a government agency
democracy | n. | 民主 | a democratic country ; defend democracy
election | n. | 選舉 | hold an election ; win the election
candidate | n. | 候選人 | a presidential candidate ; a candidate {for} mayor
vote | v./n. | 投票 | vote {for}/{against} sb. ; cast a vote
campaign | n. | 競選；宣傳活動 | an election campaign ; launch a campaign {against} smoking
policy | n. | 政策 | foreign policy ; a policy {on} immigration
president | n. | 總統；校長 | be elected president ; the president {of} the company
mayor | n. | 市長 | run {for} mayor ; the mayor {of} Taipei
citizen | n. | 公民 | a senior citizen ; the rights {of} citizens
authority | n. | 權威；當局 | the local authorities ; have authority {over} sb.
reform | n./v. | 改革 | education reform ; reform the system
protest | n./v. | 抗議 | protest {against} sth. ; {in} protest
corruption | n. | 貪汙 | fight corruption ; political corruption
# 戰爭與和平 | 🕊️ | 衝突、難民、談判 | 社會
weapon | n. | 武器 | nuclear weapons ; carry a weapon
soldier | n. | 士兵 | a wounded soldier
military | adj./n. | 軍事的；軍隊 | military service ; join the military
invade | v. | 入侵 | invade a country ; invade one's privacy
attack | v./n. | 攻擊 | launch an attack {on} sth. ; be {under} attack
defend | v. | 防禦 | defend one's country {against} enemies
enemy | n. | 敵人 | make enemies ; a common enemy
surrender | v. | 投降 | surrender {to} the enemy
peace | n. | 和平 | {at} peace {with} sb. ; world peace
negotiate | v. | 談判 | negotiate {with} sb. {for}/{over} sth.
treaty | n. | 條約 | sign a peace treaty
refugee | n. | 難民 | a refugee camp ; accept refugees
violence | n. | 暴力 | domestic violence ; an act {of} violence
destroy | v. | 摧毀 | be completely destroyed {by} fire
# 人權與平等 | 🤲 | 歧視、弱勢、自由 | 社會
equality | n. | 平等 | gender equality ; racial equality
discrimination | n. | 歧視 | discrimination {against} women ; racial discrimination
prejudice | n. | 偏見 | prejudice {against} sb. ; overcome prejudice
stereotype | n. | 刻板印象 | gender stereotypes ; break a stereotype
minority | n. | 少數；少數族群 | ethnic minorities ; be {in} the minority
gender | n. | 性別 | gender roles ; regardless {of} gender
race | n. | 種族；賽跑 | people {of} all races ; win a race
disabled | adj. | 身心障礙的 | disabled people ; be severely disabled
privilege | n. | 特權 | enjoy privileges ; a special privilege
freedom | n. | 自由 | freedom {of} speech ; have the freedom {to} V
justice | n. | 正義 | social justice ; bring sb. {to} justice
slavery | n. | 奴隸制度 | abolish slavery ; be sold {into} slavery
tolerance | n. | 包容 | show tolerance {toward} others ; religious tolerance
exclude | v. | 排除在外 | exclude sb. {from} sth. ; feel excluded
# 高齡與少子化 | 👵 | 人口結構、長照、世代 | 社會
aging | adj./n. | 老化的；老化 | an aging society ; the aging population
elderly | adj. | 年長的 | the elderly ; elderly people
birth rate | n. | 出生率 | a falling birth rate ; a low birth rate
decline | v./n. | 下降 | decline sharply ; be {in} decline ; a decline {in} sth.
retire | v. | 退休 | retire {from} one's job ; retire {at} 65
pension | n. | 退休金 | live {on} a pension ; receive a pension
welfare | n. | 福利 | social welfare ; animal welfare
caregiver | n. | 照顧者 | a full-time caregiver
burden | n. | 負擔 | a financial burden ; a burden {on} young people
subsidy | n. | 補助 | government subsidies {for} families
labor | n. | 勞力 | a labor shortage ; cheap labor
longevity | n. | 長壽 | the secret {of} longevity
dementia | n. | 失智症 | suffer {from} dementia ; dementia patients
dependent | adj. | 依賴的 | be dependent {on} sb./sth.
# 新聞與媒體 | 📰 | 報導、假新聞、廣告 | 社會
media | n. | 媒體 | social media ; the mass media
headline | n. | 標題 | make headlines ; the front-page headline
broadcast | v./n. | 播送 | a live broadcast ; be broadcast {on} TV
report | v./n. | 報導 | report {on} sth. ; It is reported that...
article | n. | 文章 | an article {about}/{on} sth. ; a newspaper article
editor | n. | 編輯 | a letter {to} the editor ; the chief editor
rumor | n. | 謠言 | spread rumors ; Rumor has it that...
source | n. | 來源 | a reliable source ; a source {of} information
accurate | adj. | 準確的 | accurate information ; be accurate {in} sth.
misleading | adj. | 誤導的 | misleading information ; a misleading title
exaggerate | v. | 誇大 | exaggerate the problem ; greatly exaggerated
publish | v. | 出版、刊登 | be published {in} a magazine ; publish a book
audience | n. | 觀眾、聽眾 | a large audience ; target audience
influence | n./v. | 影響 | have an influence {on} sb. ; be {under} the influence {of} sth.
# 公益與志工 | 🤝 | 捐款、幫助、回饋社會 | 社會
donate | v. | 捐贈 | donate money {to} charity ; donate blood
donation | n. | 捐款 | make a donation {to} sth.
contribute | v. | 貢獻 | contribute {to} society ; contribute money {to} sth.
fundraising | n. | 募款 | a fundraising event
orphan | n. | 孤兒 | a war orphan ; an orphan home
needy | adj. | 貧困的 | help the needy ; needy families
assist | v. | 協助 | assist sb. {with}/{in} sth.
devote | v. | 奉獻 | devote oneself {to} Ving/N
organization | n. | 組織 | a nonprofit organization
compassion | n. | 同情心 | show compassion {for} sb. ; {with} compassion
sacrifice | v./n. | 犧牲 | sacrifice sth. {for} sb. ; make sacrifices
voluntary | adj. | 自願的 | do voluntary work ; {on} a voluntary basis
benefit | v./n. | 受益；好處 | benefit {from} sth. ; be {of} benefit {to} sb.
selfless | adj. | 無私的 | selfless love ; a selfless act
# 音樂與表演 | 🎵 | 演唱會、樂器、舞台 | 文化
concert | n. | 演唱會 | go {to} a concert ; give a concert
perform | v. | 表演；執行 | perform {on} stage ; perform a task
instrument | n. | 樂器 | play a musical instrument
melody | n. | 旋律 | a beautiful melody
rhythm | n. | 節奏 | dance {to} the rhythm ; a sense {of} rhythm
lyrics | n. | 歌詞 | write the lyrics ; the lyrics {to} a song
composer | n. | 作曲家 | a classical composer
orchestra | n. | 管弦樂團 | a symphony orchestra
conductor | n. | 指揮 | the conductor {of} the orchestra
rehearse | v. | 排練 | rehearse {for} a play
applause | n. | 掌聲（不可數） | a round {of} applause ; thunderous applause
stage | n. | 舞台；階段 | go {on} stage ; {at} this stage
talented | adj. | 有天分的 | a talented singer ; be talented {at}/{in} music
classical | adj. | 古典的 | classical music ; classical ballet
# 電影與戲劇 | 🎬 | 劇情、演員、影評 | 文化
director | n. | 導演 | a film director ; be directed {by} sb.
plot | n. | 情節 | a complicated plot ; a plot twist
scene | n. | 場景 | the opening scene ; {at} the scene {of} the accident
character | n. | 角色；性格 | the main character ; a cartoon character
comedy | n. | 喜劇 | a romantic comedy
tragedy | n. | 悲劇 | end {in} tragedy ; a terrible tragedy
documentary | n. | 紀錄片 | a documentary {about}/{on} wildlife
subtitle | n. | 字幕 | {with} Chinese subtitles
script | n. | 劇本 | write a script {for} a movie
critic | n. | 評論家 | a film critic ; be praised {by} critics
review | n./v. | 評論；複習 | a movie review ; get good reviews
celebrity | n. | 名人 | a local celebrity ; celebrity gossip
animated | adj. | 動畫的 | an animated film
imaginary | adj. | 虛構的 | an imaginary friend ; an imaginary world
# 閱讀與文學 | 📚 | 小說、作者、寫作 | 文化
novel | n. | 小說 | a detective novel ; a best-selling novel
author | n. | 作者 | the author {of} the book
poet | n. | 詩人 | a famous poet
poetry | n. | 詩（總稱） | write poetry ; a poetry reading
fiction | n. | 小說、虛構 | science fiction ; a work {of} fiction
literature | n. | 文學 | English literature ; children's literature
biography | n. | 傳記 | a biography {of} Steve Jobs
narrator | n. | 敘述者 | the narrator {of} the story
theme | n. | 主題 | the main theme {of} the novel ; a theme park
chapter | n. | 章節 | {in} the first chapter
fairy tale | n. | 童話 | a classic fairy tale
imagination | n. | 想像力 | use one's imagination ; a vivid imagination
inspire | v. | 啟發 | inspire sb. {to} V ; be inspired {by} sth.
symbol | n. | 象徵 | a symbol {of} peace
# 藝術與博物館 | 🎨 | 展覽、作品、設計 | 文化
exhibition | n. | 展覽 | an art exhibition ; be {on} exhibition
gallery | n. | 畫廊 | an art gallery
sculpture | n. | 雕塑 | a stone sculpture ; an ice sculpture
portrait | n. | 肖像 | paint a portrait {of} sb.
masterpiece | n. | 傑作 | a masterpiece {of} modern art
craft | n. | 工藝 | traditional crafts ; arts and crafts
pottery | n. | 陶器 | a piece {of} pottery ; make pottery
creative | adj. | 有創意的 | creative ideas ; be creative {with} sth.
original | adj. | 原創的；最初的 | an original design ; the original owner
display | v./n. | 展示 | be {on} display ; display sth. {in} a museum
abstract | adj. | 抽象的 | abstract art ; an abstract idea
visual | adj. | 視覺的 | visual arts ; a visual effect
admire | v. | 欣賞、欽佩 | admire sb. {for} sth. ; admire the view
collection | n. | 收藏 | a private collection ; a collection {of} stamps
# 歷史與考古 | 🏺 | 古代、遺址、文明 | 文化
ancient | adj. | 古代的 | ancient Egypt ; an ancient temple
civilization | n. | 文明 | an ancient civilization ; the rise {of} civilization
century | n. | 世紀 | {in} the 19th century ; {for} centuries
dynasty | n. | 朝代 | the Tang Dynasty ; {during} the Ming Dynasty
empire | n. | 帝國 | the Roman Empire
colony | n. | 殖民地 | a former British colony
archaeologist | n. | 考古學家 | archaeologists discovered...
ruins | n. | 遺跡 | {in} ruins ; the ruins {of} an ancient city
tomb | n. | 墳墓 | a royal tomb
excavate | v. | 挖掘 | excavate an ancient site
preserve | v. | 保存 | preserve historic buildings ; be well preserved
monument | n. | 紀念碑、古蹟 | a national monument ; a monument {to} sb.
revolution | n. | 革命 | the Industrial Revolution
origin | n. | 起源 | the origin {of} the festival ; be Chinese {in} origin
# 宗教與節慶 | 🏮 | 信仰、習俗、儀式 | 文化
religion | n. | 宗教 | freedom {of} religion ; different religions
religious | adj. | 宗教的、虔誠的 | religious beliefs ; a religious ceremony
belief | n. | 信仰、信念 | belief {in} God ; contrary {to} popular belief
temple | n. | 寺廟 | visit a temple ; a Buddhist temple
worship | v./n. | 祭拜 | worship the gods ; a place {of} worship
pray | v. | 祈禱 | pray {for} good luck ; pray {to} God
ceremony | n. | 典禮 | a wedding ceremony ; hold a ceremony
ritual | n. | 儀式 | a religious ritual ; perform a ritual
superstition | n. | 迷信 | an old superstition ; a common superstition
fortune | n. | 運氣；財富 | tell sb.'s fortune ; make a fortune
lantern | n. | 燈籠 | the Lantern Festival ; release sky lanterns
firecracker | n. | 鞭炮 | set {off} firecrackers
reunion | n. | 團圓 | a family reunion ; a class reunion
symbolize | v. | 象徵 | symbolize good luck
# 語言與溝通 | 🗣️ | 表達、翻譯、肢體語言 | 文化
communicate | v. | 溝通 | communicate {with} sb. ; communicate effectively
accent | n. | 口音 | speak {with} a strong accent ; a British accent
dialect | n. | 方言 | a local dialect ; speak a dialect
fluent | adj. | 流利的 | be fluent {in} English ; speak fluent French
translate | v. | 翻譯 | translate A {from} English {into} Chinese
pronunciation | n. | 發音 | correct pronunciation
gesture | n. | 手勢 | make a gesture ; a friendly gesture
expression | n. | 表情；用語 | a facial expression ; a common expression
vocabulary | n. | 字彙 | expand one's vocabulary ; a large vocabulary
conversation | n. | 對話 | have a conversation {with} sb. ; strike {up} a conversation
native | adj. | 本地的 | a native speaker {of} English ; one's native language
bilingual | adj. | 雙語的 | a bilingual child ; bilingual education
barrier | n. | 障礙 | a language barrier ; a barrier {to} communication
interrupt | v. | 打斷 | interrupt a conversation ; Sorry {to} interrupt
# 疾病與醫療 | 🏥 | 看病、症狀、治療 | 科學
disease | n. | 疾病 | heart disease ; a rare disease ; prevent the spread {of} disease
infection | n. | 感染 | a viral infection ; an ear infection
virus | n. | 病毒 | be infected {with} a virus ; catch a virus
fever | n. | 發燒 | have a high fever ; run a fever
cough | v./n. | 咳嗽 | have a bad cough ; cough {up} blood
diagnose | v. | 診斷 | be diagnosed {with} cancer
treatment | n. | 治療 | medical treatment ; a treatment {for} the disease
surgery | n. | 手術 | have surgery ; undergo heart surgery
prescription | n. | 處方 | a doctor's prescription ; a prescription {for} painkillers
medicine | n. | 藥；醫學 | take medicine ; Chinese medicine
vaccine | n. | 疫苗 | a vaccine {against}/{for} the flu ; develop a vaccine
contagious | adj. | 會傳染的 | a highly contagious disease
allergy | n. | 過敏 | have an allergy {to} nuts ; a food allergy
cure | v./n. | 治癒 | cure sb. {of} a disease ; a cure {for} cancer
# 科學與實驗 | 🔬 | 研究、發現、證明 | 科學
experiment | n./v. | 實驗 | conduct an experiment {on} sth. ; experiment {with} new ideas
laboratory | n. | 實驗室 | a research laboratory ; {in} the laboratory
theory | n. | 理論 | {in} theory ; the theory {of} evolution
discovery | n. | 發現 | make a discovery ; a scientific discovery
invention | n. | 發明 | the invention {of} the telephone ; a new invention
research | n. | 研究（不可數） | do research {on}/{into} sth. ; research shows that...
analyze | v. | 分析 | analyze the data ; analyze the results
prove | v. | 證明 | prove sb. wrong ; prove {to} be effective
observe | v. | 觀察；遵守 | observe animals {in} the wild ; observe the rules
chemical | adj./n. | 化學的；化學物質 | a chemical reaction ; harmful chemicals
gene | n. | 基因 | carry a gene ; gene therapy
cell | n. | 細胞 | cancer cells ; stem cells
substance | n. | 物質 | a harmful substance ; a chemical substance
breakthrough | n. | 突破 | a major breakthrough {in} medicine
# AI 與機器人 | 🤖 | 自動化、資料、取代人力 | 科學
artificial intelligence | n. | 人工智慧 | develop artificial intelligence
robot | n. | 機器人 | an industrial robot ; a robot vacuum cleaner
automatic | adj. | 自動的 | an automatic door ; fully automatic
automation | n. | 自動化 | factory automation ; lose one's job {to} automation
replace | v. | 取代 | replace A {with} B ; be replaced {by} machines
data | n. | 資料 | collect data ; personal data
software | n. | 軟體（不可數） | install software ; a piece {of} software
algorithm | n. | 演算法 | a search algorithm ; be based {on} an algorithm
simulate | v. | 模擬 | simulate real-life situations
recognize | v. | 辨識、認出 | recognize sb.'s voice ; be recognized {as} sth.
revolutionize | v. | 徹底改變 | revolutionize the way we live
advanced | adj. | 先進的 | advanced technology ; an advanced course
ethical | adj. | 道德的 | ethical issues ; raise ethical concerns
potential | n./adj. | 潛力；潛在的 | have the potential {to} V ; potential risks
# 圖表與趨勢 | 📈 | 圖表作文：上升、下降、比例 | 寫作
increase | v./n. | 增加 | increase {by} 10% ; an increase {in} sales
decrease | v./n. | 減少 | decrease {from} 50% {to} 30% ; a decrease {in} sth.
rise | v./n. | 上升 | rise sharply ; be {on} the rise ; a rise {in} prices
drop | v./n. | 下降 | drop {to} 20% ; a sharp drop {in} sth.
remain | v. | 維持 | remain stable ; remain the same
percentage | n. | 百分比 | a high percentage {of} students
proportion | n. | 比例 | a large proportion {of} people ; {in} proportion {to} sth.
majority | n. | 大多數 | the majority {of} students ; be {in} the majority
account for | phr. | 占（比例） | account {for} 40% {of} the total
respectively | adv. | 分別地 | 30% and 20%, respectively
gradually | adv. | 逐漸地 | increase gradually ; gradually disappear
significant | adj. | 顯著的 | a significant difference ; a significant increase {in} sth.
survey | n. | 調查 | conduct a survey ; according {to} the survey
indicate | v. | 顯示 | The chart indicates that... ; clearly indicate
# 表達意見 | 💡 | 論說文：贊成、反對、理由 | 寫作
opinion | n. | 意見 | {in} my opinion ; a difference {of} opinion
agree | v. | 同意 | agree {with} sb. ; agree {to} V ; agree {on} sth.
oppose | v. | 反對 | oppose the plan ; be opposed {to} Ving
advantage | n. | 優點 | take advantage {of} sth. ; have an advantage {over} sb.
disadvantage | n. | 缺點 | be {at} a disadvantage ; the disadvantages {of} city life
convince | v. | 說服、使相信 | convince sb. {of} sth. ; convince sb. {to} V
persuade | v. | 說服 | persuade sb. {to} V ; persuade sb. {into} Ving
perspective | n. | 觀點 | {from} a different perspective
reasonable | adj. | 合理的 | a reasonable price ; a reasonable explanation
controversial | adj. | 有爭議的 | a controversial issue ; highly controversial
essential | adj. | 必要的 | be essential {to}/{for} sth. ; It is essential that...
emphasize | v. | 強調 | emphasize the importance {of} sth.
suggest | v. | 建議 | suggest Ving ; suggest that sb. (should) V
consequence | n. | 後果 | suffer the consequences ; {as} a consequence {of} sth.
# 成功與挫折 | 🏆 | 個人經驗、勵志題材 | 寫作
achieve | v. | 達成 | achieve one's goal ; achieve success
success | n. | 成功 | the key {to} success ; a great success
failure | n. | 失敗 | learn {from} failure ; end {in} failure
obstacle | n. | 障礙 | overcome an obstacle ; an obstacle {to} success
challenge | n./v. | 挑戰 | face a challenge ; meet the challenge {of} sth.
overcome | v. | 克服 | overcome difficulties ; be overcome {with} grief
perseverance | n. | 毅力 | {through} perseverance ; {with} great perseverance
determination | n. | 決心 | show determination {to} V ; {with} determination
confidence | n. | 自信 | have confidence {in} oneself ; lose confidence
effort | n. | 努力 | make an effort {to} V ; {in} an effort {to} V
struggle | v./n. | 掙扎、奮鬥 | struggle {with} sth. ; struggle {to} V
opportunity | n. | 機會 | seize the opportunity ; an opportunity {to} V
goal | n. | 目標 | set a goal ; reach one's goal
setback | n. | 挫折 | suffer a setback ; a temporary setback
`);
