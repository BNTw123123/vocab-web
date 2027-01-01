/* wu.js — 手寫「用法・搭配介係詞」資料（高頻 4–6 級字優先）
   格式：空白行分隔每個字。
   第一行  字 # 詞性/數的提示 # 一句提醒（# 可省略）
   = 意思 | 句型1 ; 句型2 | 例句 中文 || 例句 中文     （{} 包起來的是要背的介係詞/小品詞）
   ~ 相近字: 差別      ! 易錯: 說明
*/
window.WU=window.WU||{}; window.WUADD=function(txt){
  String(txt).split(/\n\s*\n/).forEach(function(blk){
    var lines=blk.split('\n').map(function(s){return s.trim();}).filter(Boolean); if(!lines.length) return;
    var h=lines[0].split('#').map(function(s){return s.trim();}); var w=h[0]; if(!w) return;
    var o={g:h[1]||'',tip:h[2]||'',s:[],sy:[],er:[]};
    lines.slice(1).forEach(function(L){
      var c=L[0], b=L.slice(1).trim();
      if(c==='='){ var p=b.split(' | ').map(function(s){return s.trim();}); if(p.length>3) p=[p[0],p[1],p.slice(2).join(' | ')]; var ex=(p[2]||'').split('||').map(function(s){return s.trim();}).filter(Boolean).map(function(e){ var m=e.search(/[\u3000-\u9fff\uff00-\uffef]/); return m>0?[e.slice(0,m).trim(),e.slice(m).trim()]:[e,'']; });
        o.s.push({m:p[0],p:(p[1]||'').split(';').map(function(s){return s.trim();}).filter(Boolean),e:ex}); }
      else if(c==='~'){ var i=b.indexOf(':'); o.sy.push(i>0?[b.slice(0,i).trim(),b.slice(i+1).trim()]:[b,'']); }
      else if(c==='!'){ o.er.push(b.replace(/^易錯:\s*/,'')); }
    });
    window.WU[w]=o;
  });
};
WUADD(`
credit # n. 多不可數（「學分」可數）；v. 及物 # 常考 credit {for}／credit A {with} B／credit B {to} A，三個介係詞別混
= n. 功勞、讚揚（不可數） | take (the) credit {for} N/Ving ; give sb. credit {for} N/Ving ; get/receive credit {for} sth. ; deserve credit {for} ; the credit goes {to} sb. | She took all the credit for my idea. 她把我的點子全當成自己的功勞。 || Give him credit for trying. 至少肯定他有努力。
= v. 把…歸功於 | credit A {with} B ; credit B {to} A ; B be credited {to} A ; A be credited {with} N/Ving ; be credited {as} … （被認為是…） | The team credited their success to hard work. 團隊把成功歸功於努力。 || She is credited with inventing the device. 這項裝置被認為是她發明的。
= n. 信用、賒帳 | on credit ; a credit card ; credit limit ; in credit （帳戶有餘額） | We bought the sofa on credit. 我們用賒帳買了沙發。
= n. 學分（可數） | earn/get three credits ; credit {for} a course ; a credit-hour | This course is worth three credits. 這門課三學分。
= n. 片尾字幕／（人名）掛名 | the credits ; credit {as} producer | Her name appeared in the credits as director. 她在字幕中掛名導演。
~ credible: 「可信的」，是形容詞，跟 credit 不是同一件事
! 易錯: credit sb. {with} sth.（人＋with＋功勞）和 credit sth. {to} sb.（功勞＋to＋人），介係詞跟著受詞換

involve # v. 及物；常用被動 be involved {in}
= v. 包含、需要（事物為主詞） | A involve(s) N/Ving ; involve + Ving （不接 to V） | The job involves working at night. 這份工作需要上夜班。
= v. 使牽涉、使捲入 | involve sb. {in} sth. ; be/get/become involved {in} N/Ving ; be involved {with} sb. （與某人有關係／交往） | He was involved in a car accident. 他捲入一場車禍。 || I don't want to get involved with him. 我不想跟他扯上關係。
= adj. 投入的、複雜的 | be deeply involved {in} ; an involved plot | She is deeply involved in volunteer work. 她深深投入志工工作。
~ include: 「包括」（列在整體裡的一項），involve 是「必然牽涉到」
! 易錯: involve 後面接 Ving，不接 to V；「參與」用 be involved in／participate in／take part in

refer # v. 不及物為主；變化 referred, referring # refer {to} 最重要，三個以上的意思都靠 to
= v. 提及、談到 | refer {to} sb./sth. ; refer {to} A {as} B （稱 A 為 B） ; without referring {to} | He referred to the report in his speech. 他在演說中提到那份報告。 || People refer to her as "the queen of pop". 人們稱她為流行樂天后。
= v. 查閱、參考 | refer {to} a dictionary/notes ; refer {to} sth. {for} details | Please refer to page 5 for details. 詳情請參閱第五頁。
= v. 把…交給（別人處理）、轉介 | refer sb. {to} a specialist ; refer sth. {to} a committee | My doctor referred me to a heart specialist. 醫生把我轉介給心臟專科。
~ mention: mention 是及物（mention sth.），refer 要加 to
! 易錯: 名詞 reference 也是 reference {to}／in reference {to}／make reference {to}

infer # v. 及物；名詞 inference # infer {from} 才是「從…推論出」
= v. 推論、推斷 | infer sth. {from} sth. ; infer that S+V ; It can be inferred {from} N that S+V | We can infer from his silence that he disagrees. 從他的沉默可推知他不同意。
~ imply: infer 是「聽者／讀者」做推論；imply 是「說者」暗示
! 易錯: 說者 imply（暗示）→ 聽者 infer（推斷），方向相反，學測愛考

establish # v. 及物；名詞 establishment # 被動 be established {as} / {in}
= v. 建立、設立 | establish a company/system/rule ; be established {in} 1990 ; be established {by} sb. | The school was established in 1950. 這所學校創立於 1950 年。
= v. 確立（地位、名聲）／證實 | establish oneself {as} N ; establish a reputation {for} Ving ; establish that S+V | She established herself as a leading scientist. 她確立了頂尖科學家的地位。 || Police established that he was lying. 警方證實他在說謊。
~ found: found（創辦）三態 found-founded-founded，常與 establish 互換；set up 較口語
! 易錯: well-established 是「根基穩固的」，a well-established brand

impact # n. 多為單數可數／不可數 # 學測 impact {on} 是固定搭配，不用 of
= n. 影響、衝擊 | have an impact {on} sb./sth. ; make an impact {on} ; the impact {of} A {on} B ; have a great/negative/lasting impact {on} | Social media has a huge impact on teenagers. 社群媒體對青少年影響很大。
= n. 撞擊（力） | on impact （一撞上就…） ; the force of the impact | The glass broke on impact. 玻璃一撞擊就碎了。
= v. （動詞）對…產生影響 | impact sth. （及物）= have an impact {on} sth. | The new policy will impact small businesses. 新政策將衝擊小型企業。
~ effect/influence: 這三個都能接 {on}；impact 帶有「衝擊、力道」的感覺，較強
! 易錯: the impact {of} 原因 {on} 受影響的對象，of 在前、on 在後

demand # n. 要求／需求；v. 及物 # demand 是「命令式」的要求，後接 that 子句用原形動詞（should 省略）
= n. 需求 | in demand （受歡迎） ; (the) demand {for} sth. ; supply and demand ; on demand （隨選） | There is a growing demand for electric cars. 電動車需求日增。
= n. 要求 | make demands {on} sb. ; meet the demands {of} … ; a demand {for} sth. ; a demand {that} S+(should) VR | The job makes great demands on my time. 這份工作很占我的時間。
= v. 強烈要求 | demand sth. {from} sb. ; demand {that} S+(should) VR ; demand to V ; demand to know/see | She demanded an explanation from him. 她要求他解釋。 || I demand that he apologize. 我要求他道歉。
~ require/request: demand 最強硬；request 較客氣；require 常是規定或需要
! 易錯: demand 後面不能接「人＋to V」（✗ demand him to go），要用 demand that he (should) go

despite # prep. 介係詞（後接名詞／Ving） # despite = in spite of，不加 of
= prep. 儘管 | despite N/Ving ; despite the fact {that} S+V ; despite oneself （不由自主） ; in spite {of} N/Ving | Despite the rain, we went hiking. 儘管下雨，我們還是去健行。
~ although: although 後面接子句（S+V），despite 後面接名詞／Ving
! 易錯: ✗ despite of；✓ despite／in spite of。不能直接接子句，要用 despite the fact that…

contribute # v. 不及物／及物；名詞 contribution # contribute {to} 的 to 是介係詞，後接 Ving
= v. 貢獻、捐獻 | contribute sth. {to} sth. ; contribute {to} N/Ving ; contribute {to} a charity ; contribute A {to} B | Everyone contributed ideas to the project. 每個人都為專案提出想法。
= v. 導致、促成（常指複數因素之一） | contribute {to} N/Ving ; be a contributing factor {in}/{to} | Stress contributes to heart disease. 壓力會導致心臟病。
= v. 投稿 | contribute articles {to} a magazine ; a contributor {to} | She contributes to a local newspaper. 她為地方報紙撰稿。
~ donate: donate 只指「捐」（錢物、血、器官）；contribute 範圍較廣，也含出力、出主意
! 易錯: contribute {to} 的 to 是介係詞，後面接 Ving（contribute to solving…），不接原形

associate # v./n./adj. 讀音不同：v. /əˋsoʃɪˌet/；n. /əˋsoʃɪɪt/ # associate A {with} B；be associated {with}
= v. 聯想、使有關聯 | associate A {with} B ; be associated {with} N ; (be) closely associated {with} ; the word is associated {with} … | Many people associate red with good luck. 很多人把紅色和好運聯想在一起。
= v. 交往、來往 | associate {with} sb. ; associate {with} the wrong crowd | His parents didn't want him to associate with those boys. 他父母不要他跟那些男孩來往。
= n. 夥伴、同事 | a business associate ; an associate professor（副教授） | She is my business associate. 她是我的商業夥伴。
~ connect/relate: 這兩個也接 {with}／{to}；associate 偏重「心理上的聯想」
! 易錯: 名詞 association: in association {with}（與…合作）／the Association {for} …

adopt # v. 及物；名詞 adoption；形容詞 adoptive # 常見反義 adopt ↔ abandon（採用 vs 拋棄）
= v. 採用、採納（方法、政策、態度） | adopt a method/policy/attitude/approach ; adopt a new technology | The school adopted a new teaching method. 學校採用新的教學法。
= v. 收養 | adopt a child/pet ; be adopted {by} sb. ; be adopted {from} … | They adopted a baby girl. 他們收養一名女嬰。
~ adapt: 一字之差！adapt {to}（適應）、adapt {for}（改編）；adopt 是「採用／收養」
! 易錯: adopt vs adapt vs adept(熟練的) 常被放在同一題選項

conduct # n. /ˋkɑndʌkt/ 行為（不可數）；v. /kənˋdʌkt/ 及物 # 名詞重音在前，動詞重音在後
= v. 進行（實驗、調查、訪談） | conduct a survey/experiment/interview/research ; conduct a study {on} sth. | Scientists conducted an experiment on mice. 科學家對老鼠進行實驗。
= v. 指揮（樂團）／帶領、引導 | conduct an orchestra ; conduct sb. {to} a place ; a tour conducted {by} a guide | He conducted the orchestra for ten years. 他指揮這個樂團十年。
= v. 傳導（熱、電） | conduct heat/electricity ; a good conductor {of} heat | Copper conducts electricity well. 銅導電性很好。
= n. 行為、操行 | code {of} conduct（行為準則） ; good/bad conduct ; conduct disorder | The company has a strict code of conduct. 公司有嚴格的行為準則。
~ carry out: carry out 較口語（carry out a plan）；conduct 搭配 survey、research 更正式
! 易錯: conduct oneself（舉止）：He conducted himself well. 他舉止得體。

expand # v. 不及物／及物 # expand {on} 是「詳述」，expand {into} 是「擴展進入」
= v. 擴大、膨脹 | expand {into} new markets ; expand {to} N（擴張到） ; expand {from} A {to} B | The company plans to expand into Asia. 公司打算拓展到亞洲。
= v. 詳述 | expand {on} sth. ; expand {upon} sth. | Could you expand on that point? 你能針對那點多說明一下嗎？
~ extend: extend 是「延長／延伸」（長度、時間）；expand 是「體積、規模變大」
! 易錯: expand on 後面接「話題」，不是「地點」

inspire # v. 及物；名詞 inspiration；形容詞 inspiring/inspired # inspire sb. {to} V ; inspire sth. {in} sb.
= v. 激勵、鼓舞 | inspire sb. {to} VR ; inspire sb. {with} confidence/hope ; inspire confidence/respect {in} sb. ; be inspired {by} sth. | Her story inspired me to study harder. 她的故事鼓舞我更用功。 || The speech inspired hope in the crowd. 演說讓群眾燃起希望。
= v. 引發（靈感、作品） | be inspired {by} … ; a film inspired {by} a true story | The film was inspired by a true story. 這部電影改編自真實故事。
~ motivate: motivate 偏重給動機、推動行動；inspire 偏重靈感與情感上的啟發
! 易錯: be inspired {by} 因…受啟發；inspire sb. {to} V 激勵某人去做

estimate # n. /ˋɛstəmɪt/；v. /ˋɛstəˌmet/ # 名詞與動詞尾音不同
= v. 估計、估算 | estimate {that} S+V ; estimate A {at} B ; be estimated {to} V ; It is estimated {that} S+V ; estimate sth. {to} be … | The cost is estimated at $2 million. 成本估計為兩百萬美元。 || The population is estimated to reach 10 million. 人口估計將達一千萬。
= n. 估價、估計 | a rough/conservative estimate ; at a conservative estimate ; make an estimate {of} sth. ; give sb. an estimate {for} | The estimate for repairing the roof is $500. 修屋頂的估價是五百美元。
~ evaluate/assess: evaluate、assess 是「評價、評量」；estimate 是「用數字大致估算」
! 易錯: 被動 be estimated {to} V／It is estimated {that}…，是學測常見的客觀寫法

access # n. 不可數；v. 及物 # access {to} 後面是「對象」；動詞用法不加 to
= n. 進入、使用權、接觸機會 | have access {to} sth. ; gain/get access {to} ; give sb. access {to} ; access {to} the Internet/education/healthcare ; easy access {to} | Many students have no access to the Internet. 很多學生沒辦法上網。
= v. 存取、使用（電腦資料）、進入 | access files/data/a website ; be accessed {from} / {via} | You can access the files from any device. 你可以用任何裝置存取檔案。
~ approach: access 有「權利、管道」的意思；approach 是「靠近／方法」
! 易錯: access 前面常用 have/gain/get/give/provide 搭配；不要寫 ✗ access {the} Internet（當名詞時要有 to）

identify # v. 及物；名詞 identity；identification # identify A {with} B（認同）≠ identify A {as} B（辨認出是）
= v. 辨認、確認身分 | identify sth. {as} sth. ; identify sb. {by} sth. ; be identified {as} … ; identify sb. {from} a photo | Police identified the man as a suspect. 警方認定那名男子為嫌犯。
= v. 找出（問題、原因） | identify a problem/cause/need | We need to identify the root cause. 我們必須找出根本原因。
= v. 認同、與…產生共鳴 | identify {with} sb./sth. ; identify oneself {with} a group | Many teens identify with the hero of the novel. 許多青少年對小說主角感同身受。
~ recognize: recognize 是「認出（以前見過）」；identify 是「確認身分／找出」
! 易錯: identify {with} = 認同；identify {as} = 認定為，介係詞決定意思

publish # v. 及物；publisher / publication # be published {in}/{by}
= v. 出版、發表、刊登 | publish a book/paper/article ; be published {in} a journal/in 2020 ; be published {by} a company ; publish {on} a topic | Her first novel was published in 2015 by a small press. 她的第一本小說 2015 年由小型出版社出版。
= v. 公開（資訊） | publish a list/report/results | The government published the results online. 政府在網路上公布結果。
~ release: release 常用於電影、專輯、軟體「發行」；publish 偏文字出版
! 易錯: 出版的「時間」用 in，「期刊／平台」用 in，「出版社」用 by

evolve # v. 不及物居多；名詞 evolution # evolve {from} A {into} B
= v. 演化、逐漸發展 | evolve {from} A {into} B ; evolve {over} millions of years ; evolve {to} V（演化成能…） ; evolve {as} … | Birds evolved from dinosaurs. 鳥類由恐龍演化而來。 || The company evolved into a global brand. 這間公司逐漸發展成全球品牌。
~ develop: develop 可及物（develop a skill）；evolve 偏重「漸進演化」，多為不及物
! 易錯: evolve 不能直接接受詞（✗ evolve a skill），要用 develop

preserve # v. 及物；名詞 preservation # preserve A {from} B（保護A免於B）
= v. 保存、維護 | preserve the environment/culture/tradition ; be well preserved ; preserve food ; preserve sth. {for} future generations | The museum works to preserve ancient documents. 博物館致力保存古文件。
= v. 保護、使免於 | preserve sth. {from} damage/decay ; preserve A {against} B | Salt helps preserve meat from going bad. 鹽可以防止肉壞掉。
~ conserve: conserve 偏「節約使用、保育」（資源、能源）；preserve 偏「保持原狀」
! 易錯: 名詞 preservative 是「防腐劑」

transfer # n. /ˋtrænsfɝ/；v. /trænsˋfɝ/ 變化 transferred # 動詞重音在後；字尾加 rr
= v. 轉移、調動、轉學、轉乘 | transfer {from} A {to} B ; transfer sb. {to} another department ; transfer {to} another school ; transfer {at} the next station | He transferred from Taipei to Kaohsiung. 他從台北調到高雄。
= v. 轉帳、轉讓 | transfer money {to} an account ; transfer ownership {of} … {to} | Please transfer the money to my account. 請把錢轉到我的帳戶。
= n. 轉移、轉乘、轉學生 | a bank transfer ; a transfer student ; a transfer {from} A {to} B | I need to make a transfer at Taipei Main Station. 我得在台北車站轉乘。
~ move: move 較通用、較籠統；transfer 強調「從一處到另一處（正式、有程序）」
! 易錯: 過去式 transferred，不是 transfered

reward # n./v. # reward sb. {for} sth. ; reward sb. {with} sth.
= n. 獎賞、報酬 | a reward {for} sth. ; as a reward {for} ; in reward {for} ; receive a reward {of} $100 ; offer a reward {for} information | A $500 reward is offered for the missing dog. 尋找失蹤的狗懸賞五百美元。
= v. 獎勵、報答 | reward sb. {for} N/Ving ; reward sb. {with} N ; be rewarded {for} ; be rewarded {with} | The company rewarded her for her hard work with a bonus. 公司以獎金回報她的努力。
~ award: award 常指「正式獎項、頒贈」（award sb. sth.）；reward 是「回報、獎勵」
! 易錯: rewarding 是形容詞「有意義、值得的」：a rewarding job

recommend # v. 及物；名詞 recommendation # recommend {that} S+(should) VR；recommend + Ving
= v. 推薦 | recommend sth. {to} sb. ; recommend sb. {for} a job ; highly recommend ; be recommended {for} | I recommend this book to everyone. 我向大家推薦這本書。 || She was recommended for the position. 她被推薦擔任這個職位。
= v. 建議 | recommend Ving ; recommend that S (should) VR ; recommend sb. (not) to V | The doctor recommended resting for a week. 醫生建議休息一週。 || I recommend that he take a break. 我建議他休息一下。
~ suggest: suggest 與 recommend 同為「建議」，句型很像；recommend 多一層「推薦」
! 易錯: recommend 後面不能接 ✗「人＋to V」以外的錯誤型；注意 ✗ recommend sb. Ving（誤）

consequence # n. 可數 # {as} a consequence {of} / in consequence {of} 都表示「因此」
= n. 後果、結果 | as a consequence {of} N ; in consequence {of} ; face/suffer the consequences {of} ; serious/dire consequences ; with/without consequences | He must face the consequences of his actions. 他必須承擔自己行為的後果。
= n. 重要性（較不常考） | of no consequence ; a matter of little consequence | It's of no consequence. 這無關緊要。
~ result/effect: result 與 consequence 都表「結果」；consequence 常含負面意味，且常用複數
! 易錯: consequently（因此）是副詞，放句首要加逗號；as a consequence {of} 後面接名詞

status # n. 不可數，字尾 -us 不加 es # status {as} …；status {of} …
= n. 地位、身分 | social status ; high/low status ; marital status ; the status {of} women ; status {as} a citizen | Women's status in society has improved. 女性的社會地位已提升。
= n. 狀況、進度 | the status {of} a project ; check the status ; status quo（現狀） | You can check the status of your order online. 你可在線上查看訂單狀態。
~ position: position 常指「職位、立場」，status 偏「社會層級、法律／情況」
! 易錯: status 的複數 statuses（少用）；status symbol 是「地位象徵」

install # v. 及物；名詞 installation # install A {in}/{on} B
= v. 安裝 | install software/a program/an app ; install sth. {on} a computer ; install sth. {in} a house/car ; have sth. installed | I installed the app on my phone. 我把應用程式裝在手機上。
= v. 就任、使就位（正式場合） | install sb. {as} president | He was installed as the new president. 他就任為新任總統。
~ set up: set up 較口語，且範圍較廣（建立、設置）
! 易錯: 美式拼字 install／instal（英式有時單 l）；installment（分期付款）

criticize # v. 及物 # criticize sb. {for} Ving ；名詞 criticism；形容詞 critical
= v. 批評 | criticize sb./sth. {for} N/Ving ; be criticized {for} ; criticize sb. {as} … | He was criticized for being late. 他因遲到而被批評。
= v. 評論（中性） | criticize a work {as} … | Critics criticized the film as too long. 影評說這部電影太長。
~ blame: blame sb. {for} sth. ＝ blame sth. {on} sb.；criticize 是「批評」，blame 是「怪罪」
! 易錯: criticize {for}／blame {for}，介係詞都是 for；blame sth. {on} sb. 要用 on

predict # v. 及物；名詞 prediction；形容詞 predictable # predict that S+V ; be predicted {to} V
= v. 預測 | predict sth. ; predict {that} S+V ; predict {when}/{how}/{whether} ; be predicted {to} V ; It is predicted {that} S+V | Experts predict that prices will rise. 專家預測物價會上漲。
~ forecast: forecast 多用於天氣、經濟、銷售的「預報」；predict 較廣，可基於理論或直覺
! 易錯: predict 不接 ✗ predict sb. to V；用被動 be predicted to V

emerge # v. 不及物 # emerge {from} … ；emerge {as} … ；名詞 emergence
= v. 浮現、出現 | emerge {from} sth. ; emerge {as} a leader/winner ; emerge {into} … | The sun emerged from behind the clouds. 太陽從雲後露出。 || She emerged as a top candidate. 她成為頂尖人選。
= v. （真相、事實）被發現、顯現 | It emerges {that} S+V ; new evidence has emerged | It later emerged that he had lied. 後來才發現他說謊了。
~ appear: appear 是「出現（看見）」；emerge 是「從隱藏／困境中出現、浮現」
! 易錯: emerge 是不及物，沒有被動；emergency 是「緊急狀況」（名詞，不同字）

acquire # v. 及物；名詞 acquisition # 取得，常指「慢慢累積」（技能、習慣、知識）
= v. 獲得、習得 | acquire a skill/a language/knowledge/a habit/a taste {for} sth. ; acquire a company ; be acquired {by} sb. | She acquired a taste for jazz. 她漸漸愛上爵士樂。 || The tech giant acquired the startup. 科技大廠收購了這間新創公司。
~ get/obtain: get 最口語；obtain 偏「努力取得」；acquire 偏「逐步獲得」
! 易錯: acquired taste（需慢慢培養的口味）；acquire a taste {for} 注意 for

expose # v. 及物；名詞 exposure # expose sb./sth. {to} sth. （讓…暴露於／接觸）
= v. 使暴露於、使接觸 | expose sb./sth. {to} sunlight/danger/risk/new ideas ; be exposed {to} ; expose oneself {to} | Don't expose the film to light. 不要讓底片曝光。
= v. 揭發、揭露 | expose a scandal/a lie/the truth ; expose sb. {as} a fraud | The journalist exposed the scandal. 記者揭發了這起醜聞。
~ reveal: reveal 多指「透露、揭曉」（秘密、事實）；expose 帶「揭發不好的事」的味道
! 易錯: be exposed {to} 的 to 是介係詞；expose 本身不接 to V

compose # v. 及物；名詞 composition；composer # be composed {of} = consist {of} = be made up {of}
= v. 組成 | A be composed {of} B ; be composed {of} N ; B compose(s) A ; A is composed {of} B ; compose 的被動表示「組成」 | The committee is composed of ten members. 委員會由十人組成。
= v. 作曲、寫作（詩、信） | compose a song/music/a poem/a letter ; compose oneself （使自己平靜） | He composed the song when he was 15. 他十五歲時寫了這首歌。
~ comprise: comprise 是「包含」，不用被動 be comprised of（有爭議，但常被考）；consist {of} 是不及物
! 易錯: compose／comprise／consist 三個字：A be composed {of} B = A consist {of} B = A comprise B（無介係詞）

devote # v. 及物；名詞 devotion；形容詞 devoted # devote A {to} B；be devoted {to} 的 to 是介係詞，後接 Ving
= v. 奉獻、致力於 | devote oneself {to} N/Ving ; devote time/energy/money {to} N/Ving ; be devoted {to} N/Ving ; a devoted fan | She devoted her life to helping the poor. 她一生致力於幫助窮人。
~ dedicate: dedicate A {to} B 與 devote 相同；dedicate 另有「題獻（書給某人）」之意
! 易錯: devote to 後面接 Ving，不是原形（✗ devote to help）

ensure # v. 及物；ensure ＝ make sure # ensure that S+V ；ensure sb. sth.
= v. 確保 | ensure {that} S+V ; ensure sth. ; ensure sb. sth.（確保某人得到…） ; to ensure the safety {of} … | We must ensure that everyone is safe. 我們必須確保每個人的安全。
~ insure/assure: ensure（確保）、insure（投保）、assure sb.（向某人保證）三字要分開
! 易錯: ensure {that} 後面接子句；assure sb. {of} sth. 才是「向某人保證某事」

originate # v. 不及物居多；名詞 origin；形容詞 original # originate {from}/{in}/{with}
= v. 起源於 | originate {from}/{in} + 地點／來源 ; originate {with} sb. ; be originated {by} sb. | The game originated in China. 這個遊戲源自中國。 || The idea originated with my sister. 這個點子是我妹妹先想出來的。
~ stem {from}: stem from 「源自（原因）」；originate 偏「起源（時間地點）」
! 易錯: originate 是不及物，不能用進行式；常搭配 in／from

convince # v. 及物；名詞 conviction；形容詞 convincing # convince sb. {of} sth. ；convince sb. {to} V ；convince sb. {that} S+V
= v. 說服、使確信 | convince sb. {of} sth. ; convince sb. {that} S+V ; convince sb. {to} V ; be convinced {of} sth. ; be convinced {that} S+V | I convinced her of my honesty. 我讓她相信我是誠實的。 || He convinced me to join the club. 他說服我加入社團。
~ persuade: 兩字句型很像：persuade sb. {to} V ＝ convince sb. {to} V；persuade sb. {of} sth. 也成立；convince 偏「讓人相信」
! 易錯: be convinced {of}／{that} 表示「確信」，不是被說服

recall # v. 及物；n. /ˋrikɔl/ 召回 # recall Ving ；recall that S+V ；recall + 疑問詞
= v. 記得、回想起 | recall Ving ; recall {that} S+V ; recall + wh- ; as far as I can recall ; recall sth. {to} mind | I recall meeting her at a party. 我記得在派對上見過她。
= v. 召回（瑕疵產品） | recall a product ; recall sb. {from} … ; a product recall | The company recalled thousands of faulty cars. 公司召回數千輛有瑕疵的車。
~ remember: remember 較口語；recall 較正式，有「努力回想」的意味
! 易錯: remember to V（記得去做）≠ remember Ving（記得做過）；recall 後面一般接 Ving

adapt # v. 及/不及物；形容詞 adaptable；名詞 adaptation # adapt {to} N ；adapt {for} N；be adapted {from} N
= v. 適應 | adapt {to} N/Ving ; adapt oneself {to} ; be able to adapt {to} ; adapt quickly {to} | It took him a month to adapt to the new school. 他花了一個月適應新學校。
= v. 改編、修改 | adapt A {for} B ; adapt A {from} B ; be adapted {from} a novel ; be adapted {for} the stage/screen | The film is adapted from a best-selling novel. 這部電影改編自暢銷小說。
~ adopt/adjust: adjust {to} 與 adapt {to} 很像；adjust 偏「微調」，adapt 偏「改變自己以適應」
! 易錯: adapt {to} 的 to 是介係詞，後接名詞或 Ving；be adapted {from} 是「改編自」

consist # v. 不及物，不可用被動、進行式 # consist {of}／consist {in}／consist {with}，三個介係詞三個意思
= v. 由…組成 | A consist(s) {of} B ; consist {of} N ; consist {of} A, B, and C | The team consists of five members. 這個隊伍由五人組成。
= v. 在於 | consist {in} Ving/N ; the beauty of the city consists {in} its history | Happiness consists in being content. 幸福在於知足。
= v. 相符 | consist {with} sth. （較少見） | His story does not consist with the facts. 他的說法與事實不符。
~ comprise/compose: 三字比較：A consist {of} B = A be composed {of} B = A comprise B（無介係詞）
! 易錯: consist 不能用被動、不能用進行式（✗ is consisting of）

oppose # v. 及物；形容詞 opposite；opposed；名詞 opposition # oppose sth.（無介係詞）；be opposed {to} sth.
= v. 反對 | oppose sth./sb. ; oppose Ving ; be opposed {to} N/Ving ; (be) strongly opposed {to} ; {as} opposed {to}（相對於） | Many people opposed the new law. 許多人反對這項新法。 || She is opposed to eating meat. 她反對吃肉。
~ object: object {to} 也是「反對」，但是不及物，要加 to；oppose 是及物，不加 to
! 易錯: oppose 後面不加 to；be opposed {to} 的 to 是介係詞，後面接 Ving；as opposed {to} 是「相對於」

substitute # v./n. # substitute A {for} B（用A取代B）
= v. 以…代替 | substitute A {for} B ; substitute {for} sb. ; A be substituted {for} B | You can substitute honey for sugar. 你可以用蜂蜜代替糖。
= n. 代替品、代課老師 | a substitute {for} sth. ; a substitute teacher ; there is no substitute {for} sth. | There is no substitute for hard work. 努力是無可取代的。
~ replace: replace A {with} B ＝ substitute B {for} A（A、B 位置相反！）
! 易錯: replace A {with}/{by} B；substitute B {for} A —— 被取代的 vs 取代的，順序相反，常被考

generate # v. 及物；名詞 generation；generator # generate electricity/income/ideas
= v. 產生、引起（電、收入、想法） | generate electricity/heat/power ; generate income/profit/jobs ; generate ideas/interest | The wind farm generates enough electricity for 10,000 homes. 這座風力發電場的電足夠一萬戶使用。
~ produce: produce 較通用；generate 常用於能量、收入、想法這類「產生」
! 易錯: generation 是「世代」，generate 是「產生」；the younger generation

intend # v. 及物 # intend to V ；intend Ving（較少）；be intended {for}／{as} / {to} V
= v. 打算 | intend {to} V ; intend Ving ; intend sb. {to} V ; intend that S+V ; I didn't intend {to} hurt you | I intend to study abroad. 我打算出國念書。
= v. 預定、專為 | be intended {for} sb. ; be intended {as} sth. ; be intended {to} V ; be intended {to} + 目的 | This book is intended for beginners. 這本書是為初學者而寫。
~ plan: plan to V 是「計畫」；intend to V 是「打算（想要）」，語氣較輕
! 易錯: 名詞 intention: have no intention {of} Ving ; with the intention {of} Ving

demonstrate # v. 及物；名詞 demonstration；形容詞 demonstrative # demonstrate that S+V ；demonstrate how to V
= v. 證明、顯示 | demonstrate that S+V ; demonstrate sth. {to} sb. ; demonstrate how {to} V ; The data demonstrates {that} … | The study demonstrates that sleep helps memory. 這項研究證明睡眠有助記憶。
= v. 示範 | demonstrate sth. {to} sb. ; demonstrate how {to} V | The teacher demonstrated how to use the machine. 老師示範如何操作機器。
= v. 示威 | demonstrate {against}/{for} sth. ; a demonstration {against} … | Thousands demonstrated against the new law. 數千人示威反對新法。
~ prove/show: show 最口語；prove 強調「證明為真」；demonstrate 常有「展示、示範」意味
! 易錯: demonstrate {against}（示威反對）— 名詞 demonstrator 是「示威者／示範者」

retain # v. 及物；名詞 retention # retain 常搭配「記憶、熱量、水分、水位」
= v. 保留、保持、記住 | retain water/heat/moisture ; retain information/memory ; retain control {of}/{over} ; retain one's title | Plants retain water in their leaves. 植物把水分儲存在葉子裡。 || It is hard to retain so much information. 要記住這麼多資訊很難。
~ keep: keep 較口語；retain 較正式，常指「保住（原有的）」
! 易錯: retain 常為被動： be retained {as} … ；the retention rate（保留率）

obtain # v. 及物；形容詞 obtainable # 取得（努力、經過程序）
= v. 獲得 | obtain a degree/a permit/a visa/information ; obtain sth. {from} sb./sth. ; obtain A {for} B | He obtained a degree from Harvard. 他從哈佛獲得學位。
~ get/acquire: get 最口語；acquire 慢慢累積；obtain 偏「經過申請、努力取得」
! 易錯: obtain 不接 to V；常見搭配 obtain {from}

anxiety # n. 不可數／可數 # anxiety {about}/{over} … ；anxiety {to} V
= n. 焦慮、憂慮 | anxiety {about}/{over} sth. ; anxiety {for} sb.'s safety ; feel/suffer anxiety ; in anxiety ; an anxiety disorder ; anxiety {to} V | She felt great anxiety about the exam. 她對考試非常焦慮。
~ worry: worry 較口語、較輕；anxiety 較強，常是醫學／心理用語
! 易錯: 形容詞 anxious：be anxious {about} sth. ／be anxious {for} sb. ／be anxious {to} V（渴望）

aspect # n. 可數 # in every aspect ；an aspect {of} sth.
= n. 方面、層面 | an aspect {of} life ; in some/many/every aspect(s) ; from this aspect ; every aspect {of} | Every aspect of the plan was carefully checked. 計畫的每個層面都經過仔細檢查。
~ side/respect: 近似字：in this respect = in this aspect；side 較口語
! 易錯: 注意 aspect {of}，後面接被分析的整體；in all aspects 對比 in all respects

dismiss # v. 及物；名詞 dismissal # dismiss sb. {from} … ；dismiss sth. {as} …
= v. 解雇、開除、解散 | dismiss sb. {from} a job/post ; be dismissed {for} Ving ; dismiss the class | He was dismissed for stealing. 他因偷竊被開除。
= v. 不予理會、駁回 | dismiss sth. {as} N/adj. ; dismiss the idea ; dismiss a case | She dismissed the rumor as nonsense. 她認為那謠言是無稽之談。
~ fire: fire 很口語；dismiss 較正式；discharge 另指「放走、解除（職務、責任）」
! 易錯: dismiss sth. {as} adj. 是「把…當作…而不理會」

relieve # v. 及物；形容詞 relieved；名詞 relief # relieve sb. {of} sth. ；be relieved {to} V / {that}
= v. 減輕、緩解 | relieve pain/stress/anxiety/boredom ; relieve sb. {of} sth. ; relieve oneself（上廁所） | The medicine will relieve the pain. 這個藥會減輕疼痛。
= v. 使放心 | be relieved {to} V ; be relieved {that} S+V ; relieved {at} the news | I was relieved to hear that she is safe. 聽到她平安我鬆了一口氣。
= v. 解除（職務）、接替 | relieve sb. {of} duty ; relieve sb. {of} his post | The general was relieved of his command. 這名將軍被解除指揮權。
~ ease: ease 較口語；ease the pain = relieve the pain
! 易錯: relieve sb. {of} sth. = 使某人免除（負擔、職務）；in relief 與 {to} one's relief 不同：to my relief = 令我放心的是

authority # n. 不可數／可數（官方單位） # have authority {over} sb. ；the authorities（當局，複數）
= n. 權力、職權 | have/lack authority ; have the authority {to} V ; authority {over} sb./sth. ; be in authority ; on the authority {of} sb. ; under the authority {of} | He has no authority to make that decision. 他沒有權力做這項決定。
= n. 權威、專家 | an authority {on} sth. ; an authority {in} a field | She is an authority on Asian history. 她是亞洲史的權威。
= n. 當局、官方機構 | the authorities ; the local authorities ; health/education authority | The authorities have closed the road. 當局已封閉該道路。
~ power: power 是「力量、權力」較廣；authority 強調「合法的職權」
! 易錯: the authorities 指官方機關，通常用複數；authority {on} 是專家

cope # v. 不及物 # cope {with} N ；後面不接 Ving，接名詞
= v. 應付、處理 | cope {with} N ; cope {with} stress/pressure/loss ; be able to cope {with} ; can't cope | She is learning to cope with stress. 她正在學習應付壓力。
~ deal with: deal with 可接事、也可接人；cope {with} 偏「勉強應付困難」
! 易錯: cope 是不及物，一定要 cope {with}；✗ cope the problem

resemble # v. 及物，不用進行式、被動 # resemble sb. = look like；a resemblance {between}/{to}
= v. 像、類似 | resemble sb./sth. ; resemble sb. {in} appearance/personality ; closely resemble ; A resembles B {in} … | She resembles her mother in many ways. 她在很多方面像她母親。
~ look like/take after: take after 是「（因遺傳）像父母」；resemble 較正式，沒有「遺傳」的意思
! 易錯: resemble 是及物動詞，後面不加 to；名詞 resemblance {to} sth. / {between} A and B

interaction # n. 可數／不可數 # interaction {between} A and B；interaction {with} sb.
= n. 互動、交互作用 | interaction {between} A and B ; interaction {with} sb./sth. ; social interaction ; human-computer interaction | There is little interaction between the two groups. 這兩個團體幾乎沒有互動。
~ communication: communication 偏「溝通、傳達」；interaction 偏「雙向影響、互動」
! 易錯: 動詞 interact {with}；形容詞 interactive（互動式的）

comment # n./v. # comment {on}/{upon} sth. ；make a comment {on} sth.
= v. 評論、發表意見 | comment {on} sth./sb. ; comment {that} S+V ; decline to comment ; comment {about} … | The mayor refused to comment on the rumors. 市長拒絕對傳聞發表意見。
= n. 評語、意見 | make a comment {on}/{about} ; leave a comment ; no comment ; a comment {on} the news | Her comments on my essay were helpful. 她對我作文的評語很有幫助。
~ remark: remark 是「隨口一說」，comment 是「評論」
! 易錯: ✗ comment the news；✓ comment {on} the news

grant # v. 及物／n. # grant sb. sth. ；take sth. {for} granted
= v. 授予、准許 | grant sb. sth. ; grant sth. {to} sb. ; be granted permission/a visa/a scholarship ; grant that S+V | The court granted him bail. 法院准許他保釋。
= v. 承認（讓步） | grant (that) S+V ; I grant you that … ; take sth. {for} granted | I grant that he is smart, but he is lazy. 我承認他聰明，但他很懶。
= n. 補助金、助學金 | a research grant ; apply {for} a grant ; receive a grant {from} | She received a grant from the government. 她獲得政府補助。
~ award/give: award 是「頒贈（獎項、裁決）」；grant 常指「正式批准給予」
! 易錯: take sth. {for} granted = 視為理所當然，不是「接受」

persuasive # adj. 形容詞；v. persuade；n. persuasion # a persuasive argument/speaker
= adj. 有說服力的 | a persuasive argument/speaker/speech/case ; highly persuasive ; be persuasive {about} sth. ; persuasive {to} sb. | Her argument was very persuasive. 她的論點很有說服力。
~ convincing: convincing 偏「令人信服（證據、理由）」；persuasive 偏「有辦法說服人」
! 易錯: persuade sb. {to} V／persuade sb. {of} sth. —— 後面與 convince 句型相似

eliminate # v. 及物；名詞 elimination # eliminate A {from} B
= v. 消除、淘汰 | eliminate poverty/waste/errors ; eliminate A {from} B ; be eliminated {from} a competition | The team was eliminated from the competition. 這隊被淘汰出局。
~ remove/get rid of: remove 是「移除」，get rid {of} 較口語；eliminate 是「徹底消除」
! 易錯: eliminate {from}；be eliminated {in} the first round（在第一輪被淘汰）

interpret # v. 及物；名詞 interpretation；interpreter # interpret A {as} B
= v. 解讀、詮釋 | interpret sth. {as} sth. ; interpret A {in} a different way ; be interpreted {as} | Silence can be interpreted as agreement. 沉默可被解讀為同意。
= v. 口譯 | interpret {for} sb. ; interpret {from} A {into} B | She interpreted for the delegation. 她替代表團口譯。
~ translate: translate 是「筆譯／翻譯文字」，interpret 是「口譯／詮釋」
! 易錯: interpret {as} = 解讀為；interpreter = 口譯員，translator = 筆譯

disturb # v. 及物；名詞 disturbance；形容詞 disturbing # Do not disturb.
= v. 打擾、妨礙 | disturb sb. ; sorry to disturb you ; Do not disturb ; disturb the peace/the silence | Please don't disturb him while he's studying. 他念書時請不要打擾他。
= v. 使不安、擾亂 | be disturbed {by}/{at} sth. ; disturb the balance/ecosystem | I was disturbed by the news. 這消息讓我不安。
~ interrupt: interrupt 是「打斷（正在進行的事）」；disturb 是「打擾、使不安」
! 易錯: 形容詞 disturbed（受困擾的）、disturbing（令人不安的）；a disturbing film

neglect # v. 及物／n. 不可數 # neglect to V ；neglect Ving
= v. 疏忽、忽視 | neglect sb./sth. ; neglect {to} V ; neglect Ving ; neglect one's duty/studies/health | He neglected his health while working. 他工作時忽略了健康。
= n. 疏忽、忽視 | {through} neglect ; {out of} neglect ; be in a state {of} neglect ; child neglect | The garden fell into neglect. 花園荒廢了。
~ ignore: ignore 是「故意不理」；neglect 是「該做而沒做、疏於照顧」
! 易錯: neglect {to} V = 忘了做（疏忽未做）；neglectful {of} sb. = 疏忽

trigger # v./n. # trigger sth. ；trigger {off}
= v. 觸發、引起 | trigger a reaction/an alarm/an attack ; trigger {off} a chain reaction ; be triggered {by} sth. | The noise triggered a panic. 這聲響引發了恐慌。
= n. 扳機、起因 | pull the trigger ; a trigger {for} sth. ; the trigger {of} a war | The assassination was the trigger of the war. 這起暗殺是戰爭的導火線。
~ cause: cause 是中性「造成」；trigger 偏「引爆、啟動（反應）」
! 易錯: trigger {off} 是「引發」的片語動詞；be triggered {by} 是「被…引發」

appropriate # adj. /əˋproprɪɪt/；v. /əˋproprɪˌet/ # appropriate {for}/{to}
= adj. 適當的 | be appropriate {for} sb./sth. ; be appropriate {to} sth. ; It is appropriate {for} sb. {to} V ; appropriate {action}/{measures} ; take appropriate steps | This dress is not appropriate for a funeral. 這件洋裝不適合葬禮穿。
~ proper/suitable: suitable {for} 與 appropriate {for} 很像；appropriate 更強調「在特定情況下得體」
! 易錯: ✗ It is appropriate that…（錯）；常用 It is appropriate {for} sb. {to} V；反義 inappropriate

rescue # v. 及物／n. # rescue A {from} B
= v. 拯救、救援 | rescue sb. {from} danger/fire/drowning ; come to sb.'s rescue ; a rescue team ; rescue sb. {from} … | Firefighters rescued three children from the fire. 消防員從火場中救出三個孩子。
= n. 救援 | {to} the rescue ; come/go {to} sb.'s rescue ; a rescue mission ; a rescue operation ; {in} a rescue | A helicopter came to their rescue. 一架直升機前來救援。
~ save: save 是通用「救、省」；rescue 是「從危險中救出」
! 易錯: 名詞 come {to} one's rescue；形容詞 rescued（被救的）

transform # v. 及物 # transform A {into}/{to} B
= v. 使轉變、變形 | transform A {into} B ; be transformed {into} ; transform {from} A {to} B ; transform the way we live | The Internet has transformed the way we live. 網路改變了我們的生活方式。
~ change: change 通用；transform 是「徹底改變」（形態、性質）
! 易錯: transform {into} 相當於 turn {into}；名詞 transformation {from} A {into} B

possess # v. 及物；名詞 possession；形容詞 possessive # possess 不用進行式、通常不用被動
= v. 擁有、具備 | possess skills/qualities/a talent ; be possessed {of} sth.（正式，擁有…的） ; be possessed {by} an idea（被…迷住） ; in possession {of} | She possesses a rare talent. 她擁有罕見的天賦。
= v. 控制、附身 | be possessed {by} a ghost ; what possessed you {to} V ? | What possessed you to say that? 你怎麼會說出那種話？
~ own/have: own 偏「個人所有」；possess 較正式，可指能力、特質
! 易錯: in possession {of} + 物 = 擁有；in the possession {of} + 人 = 在…手上（兩種介係詞方向相反）

deserve # v. 及物 # deserve N ；deserve to V ；deserve Ving（被動意）
= v. 應得、值得 | deserve N ; deserve {to} V ; deserve credit/respect/attention/a rest ; deserve Ving（＝deserve to be Ved） | You deserve a rest after all that work. 做了那麼多事，你值得好好休息。 || He deserves to be punished. 他罪有應得。
~ merit: merit 較正式（merit attention）；deserve 較通用
! 易錯: deserve {to} V 是主動不定詞；deserve Ving 表被動（The plan deserves considering.）

convey # v. 及物；名詞 conveyance；convey 同 communicate # convey sth. {to} sb.
= v. 傳達 | convey a message/an idea/a feeling/meaning ; convey sth. {to} sb. ; convey that S+V | Words cannot convey how grateful I am. 言語無法表達我有多感激。
= v. 運送、輸送 | convey goods/people ; convey sth. {from} A {to} B ; a conveyor belt（輸送帶） | Pipes convey water to the city. 管線把水輸送到城市。
~ express: express 是「表達（自己的情感）」；convey 是「把意思傳到別人那裡」
! 易錯: convey sth. {to} sb.，介係詞 to；conveyor belt 是輸送帶

equip # v. 及物；名詞 equipment 不可數 # equip A {with} B；be equipped {with} / {for}
= v. 裝備、配備 | equip A {with} B ; be equipped {with} sth. ; equip sb. {for} a task ; well-equipped ; fully equipped ; equip sb. {to} V | The lab is equipped with modern machines. 實驗室配備了現代化機器。
= v. 使具備（能力、知識） | equip sb. {with} knowledge/skills ; equip sb. {for} life/the future ; be equipped {to} V | School should equip students with skills for the future. 學校應該讓學生具備面對未來的技能。
~ provide: provide A {with} B 與 equip A {with} B 句型相同；equip 偏「裝備、準備好」
! 易錯: equipment 是不可數名詞：a piece of equipment；變化 equipped, equipping

contrary # adj./n. # contrary {to} sth. ；{on} the contrary
= adj. 相反的 | contrary {to} sth. ; contrary {to} popular belief/expectation ; {to} the contrary ; {on} the contrary | Contrary to popular belief, bats are not blind. 與一般想法相反，蝙蝠並不是瞎的。
= n. 反面（片語） | {on} the contrary（相反地，用來否定前句） ; {to} the contrary ; evidence {to} the contrary | I have no evidence to the contrary. 我沒有相反的證據。
~ opposite: opposite {to} 也可；contrary 常見固定用法 contrary {to}
! 易錯: contrary {to} 後接名詞；on the contrary 是「反駁前句」，不是「相對於此」（那是 in contrast）

restore # v. 及物；名詞 restoration # restore A {to} B
= v. 恢復、修復 | restore order/peace/health/confidence ; restore sth. {to} its original state ; restore sb. {to} health ; restore sth. {to} sb.（歸還） | The old building was restored to its original state. 這棟老建築被修復成原貌。
~ recover/repair: recover 是「（自己）恢復、取回」；restore 是「使恢復（原狀）」
! 易錯: restore sb. {to} health 與 recover {from} illness 句型不同

arise # v. 不及物，三態 arise-arose-arisen # arise {from}／arise {out of} 表示「源自」
= v. 出現、發生 | A problem arises ; if the need arises ; arise {from} sth. ; arise {out of} sth. ; arise {in} a context | If any problems arise, call me. 如果出現任何問題，請打給我。
= v. 起身、起來（文言） | arise {from} the ashes ; arise early | She arose at dawn. 她天一亮就起床。
~ rise/arouse: rise 是「上升」（不及物）；raise 是「舉起」（及物）；arouse 是「引起」
! 易錯: arise 是不及物，沒有被動；arise from 與 result from 近義

occupy # v. 及物；名詞 occupation；occupant # be occupied {with}/{by}/{in}
= v. 佔據、佔用 | occupy a seat/a room/a position/space ; be occupied ; occupy the whole building | This seat is occupied. 這個座位有人坐了。
= v. 使忙於 | occupy oneself {with}/{in} sth. ; be occupied {with} sth. ; be occupied {in} Ving ; keep sb. occupied | She occupied herself with painting. 她忙著畫畫。
= v. 佔領 | occupy a country ; be occupied {by} foreign troops | The city was occupied by enemy troops. 這座城市被敵軍佔領。
~ take up: take up 較口語（take up space）；occupy 偏「佔著」
! 易錯: be occupied {with} sth. ／be occupied {in} Ving ／be occupied {by} sb.（被誰佔領），介係詞不同

endure # v. 及物／不及物；形容詞 enduring；名詞 endurance # endure 後接 Ving／N
= v. 忍受 | endure pain/hardship/suffering ; can't endure N/Ving ; endure to V（較少） | She endured years of hardship. 她忍受了多年的艱苦。
= v. 持續、持久 | endure {for} years ; an enduring friendship ; a monument that has endured {for} centuries | Their friendship has endured for years. 他們的友誼歷久不衰。
~ bear/tolerate: bear 較口語、常用於否定句；endure 偏「長時間忍受」；tolerate 是「容忍」
! 易錯: 名詞 endurance: endurance {to}／{of}／{in} …；a test {of} endurance

urge # v. 及物／n. 可數 # urge sb. {to} V ；urge {that} S+(should) VR
= v. 力勸、敦促 | urge sb. {to} V ; urge that S+(should) VR ; urge {on} sb. ; be urged {to} V | The doctor urged him to quit smoking. 醫生力勸他戒菸。
= v. 驅策、催促 | urge sb. {on} ; urge sb. {into} action ; urge sb. {along} | The coach urged the players on. 教練鼓舞球員向前。
= n. 衝動、強烈慾望 | have an urge {to} V ; feel an urge {to} V ; resist the urge {to} V ; an urge {for} sth. | I felt an urge to laugh. 我有股想笑的衝動。
~ encourage: encourage 是「鼓勵」，較溫和；urge 是「力勸」，強度更高
! 易錯: urge {that} S + (should) VR；urge {on} 是片語動詞，指「鞭策」

concentrate # v. 不及物／及物 # concentrate {on} N/Ving；名詞 concentration
= v. 專心、集中 | concentrate {on} N/Ving ; concentrate one's attention/efforts {on} sth. ; be concentrated {in}/{on} | I can't concentrate on my homework with the TV on. 電視開著我無法專心寫功課。
= v. 集中於（地理分布、人口） | be concentrated {in} an area ; be concentrated {around} … | Most of the factories are concentrated in the south. 大部分工廠集中在南部。
= n. 濃縮物 | orange juice concentrate ; a concentrate {of} sth. | I bought orange juice concentrate. 我買了濃縮柳橙汁。
~ focus: focus {on} 與 concentrate {on} 相同，都用 on
! 易錯: concentrate {on} 的 on 是介係詞，後接 Ving；也可接 in：be concentrated {in}（分布於）

reflect # v. 及物／不及物；名詞 reflection # reflect {on}/{upon} sth.；reflect A {in} B
= v. 反映、顯示 | reflect sth. ; reflect {on} sb./sth.（對…有影響／評價） ; A be reflected {in} B ; reflect well/badly {on} sb. | Her success reflects her hard work. 她的成功反映了她的努力。 || His behavior reflects badly on his family. 他的行為讓家人蒙羞。
= v. 反射（光、熱、影像）、映出 | reflect light/heat/sound ; be reflected {in} the mirror/water | The moon was reflected in the lake. 月亮倒映在湖面。
= v. 沉思、反省 | reflect {on}/{upon} sth. ; reflect {that} S+V ; on reflection | I need time to reflect on what happened. 我需要時間反省發生的事。
~ think about: reflect {on} 是「（認真地）回顧、思考」，較正式
! 易錯: reflect {on} 有兩個意思：(1) 沉思 (2) 影響評價（reflect badly on）

attach # v. 及物；名詞 attachment；形容詞 attached # attach A {to} B；be attached {to} sth.
= v. 附上、貼上、連接 | attach sth. {to} sth. ; attach a file/a photo {to} an email ; be attached {to} ; the attached file ; please find attached | I attached the file to the email. 我把檔案附在電子郵件上。
= v. 重視、賦予（意義） | attach importance/significance/value {to} sth. ; attach great importance {to} ; attach blame {to} sb. | We attach great importance to safety. 我們非常重視安全。
= v. 依戀、喜歡 | be attached {to} sb. ; become attached {to} sth. ; get attached {to} a place | She is deeply attached to her grandmother. 她非常依戀外婆。
~ fasten/connect: fasten 是「扣緊、繫牢」；connect 是「連接」；attach 是「附上」（檔案、標籤、意義）
! 易錯: attach importance {to}（重視）；be attached {to}（依戀／連結）；有些人誤用 ✗ attach with

differ # v. 不及物 # differ {from} A {in} B；differ {with} sb. {on}/{about} sth.
= v. 不同 | A differ(s) {from} B ; differ {in} size/color/opinion ; differ {greatly}/{widely} ; differ {between} A and B | Boys differ from girls in many ways. 男孩在許多方面和女孩不同。
= v. 意見不一 | differ {with} sb. {on}/{about} sth. ; agree to differ ; We differ {on} this issue. | We differ on how to solve the problem. 我們對如何解決這個問題意見不同。
~ vary: vary {in} size/color；vary {from} A {to} B（從 A 到 B 不等）；differ {from} 是「與…不同」
! 易錯: differ {from} 不接 than；形容詞 different {from}／{to}（英式）／{than}（美式）；名詞 difference {between} A and B

regardless # adv. 副詞 # regardless {of} N ；regardless {of} whether/what/how
= adv. 不顧、無論 | regardless {of} N ; regardless {of} whether/what/who/how ; regardless of age/gender/race ; carry on regardless | Everyone is welcome, regardless of age. 不論年齡，歡迎所有人。
~ despite: despite 是「儘管」；regardless {of} 是「不管、不論」，兩者語意不同
! 易錯: 不可寫 ✗ regardless；regardless 後面一定要加 of；regardless {of} + 名詞／wh- 子句

encounter # v. 及物／n. 可數 # encounter + 困難／人（偶遇）
= v. 遭遇、遇到 | encounter difficulties/problems/obstacles/resistance ; encounter a wild animal ; unexpectedly encounter sb. | Students may encounter difficulties when learning English. 學生學英文時可能遇到困難。
= n. 邂逅、遭遇 | an encounter {with} sb./sth. ; a close encounter {with} sth. ; a chance encounter ; first encounter | I had a close encounter with a bear. 我跟一隻熊近距離遭遇。
~ meet/run into: run {into} 較口語（偶遇）；encounter 偏「遭遇（問題、對手）」
! 易錯: encounter 是及物動詞，不加介係詞：✗ encounter {with} sb.

pursue # v. 及物；名詞 pursuit # pursue A；in pursuit {of} A
= v. 追求、追逐、從事 | pursue a goal/dream/career/degree ; pursue happiness ; pursue sb. {to} a place ; be pursued {by} sb. | She moved abroad to pursue her dream. 她搬到國外追求夢想。
= v. 繼續進行（話題、調查） | pursue a matter/an inquiry ; pursue the case | The police will pursue the case further. 警方會繼續追查這起案件。
~ chase: chase 是「追（有形物）」；pursue 偏「追求（目標）」，也可「追捕」
! 易錯: 名詞 pursuit：in pursuit {of} sth.（追求…）；the pursuit {of} happiness；pursue 本身是及物

commit # v. 及物；變化 committed, committing # commit a crime；commit oneself {to} N/Ving
= v. 犯（罪、錯） | commit a crime/suicide/a mistake/murder/an offense ; be committed {by} sb. | The crime was committed by a teenager. 這起犯罪是一名青少年所為。
= v. 承諾、投入 | commit oneself {to} N/Ving ; be committed {to} N/Ving ; commit time/money {to} sth. ; make a commitment {to} | She is committed to protecting the environment. 她致力於保護環境。
= v. 送入、交付 | commit sb. {to} prison/hospital ; commit sth. {to} memory | He was committed to a hospital. 他被送進醫院。
~ promise: promise 是「承諾」較普通；commit oneself {to} 是「投入、全力承擔」
! 易錯: be committed {to} 的 to 是介係詞，後接 Ving（committed to helping）；commit suicide（自殺）不能用 ✗ do suicide

accompany # v. 及物；名詞 accompaniment；形容詞 accompanied # accompany sb. {to} a place；be accompanied {by} sb./sth.
= v. 陪同、伴隨 | accompany sb. {to} a place ; be accompanied {by} sb. ; accompanied {by} a friend ; A be accompanied {by} B ; accompany sb. {on} a trip | She accompanied her mother to the hospital. 她陪媽媽去醫院。
= v. 為…伴奏 | accompany a singer {on} the piano ; be accompanied {by} an orchestra | He accompanied the singer on the piano. 他用鋼琴替歌手伴奏。
~ go with: go with 較口語；accompany 較正式
! 易錯: be accompanied {by}（被…陪同）；accompany 不用 {with}

perceive # v. 及物；名詞 perception；形容詞 perceptive # perceive A {as} B
= v. 察覺、認為 | perceive sth. {as} sth. ; perceive that S+V ; be perceived {as} … ; perceive sb. {to} be … | She is perceived as a strong leader. 她被視為強而有力的領導者。 || I perceived a change in his attitude. 我察覺到他態度的轉變。
~ notice/see: notice 較口語（注意到）；perceive 偏「透過感官／直覺理解」
! 易錯: perceive A {as} B = 視 A 為 B；perceive 不能直接接 to V

depart # v. 不及物；名詞 departure；department 不同字 # depart {from} A {for} B
= v. 出發、離開 | depart {from} a place ; depart {for} a place ; depart {on} a trip ; The train departs {at} 5 p.m. | The flight departs from Taipei for Tokyo at 9 a.m. 班機早上九點由台北飛往東京。
= v. 背離（常態、計畫） | depart {from} the plan/the norm/tradition | The film departs from the original story. 這部電影偏離了原著故事。
~ leave: leave 通用（及物）；depart 較正式，多為不及物，且須加 from
! 易錯: depart {from} 起點，depart {for} 目的地（leave {for} 也一樣）；反義詞 arrive {at}/{in}

abandon # v. 及物；名詞 abandonment；形容詞 abandoned # abandon A {to} B；be abandoned {by} sb.
= v. 拋棄、遺棄 | abandon a child/a pet/a car ; be abandoned {by} sb. ; abandon sb. {to} their fate | The dog was abandoned by its owner. 這隻狗被主人遺棄了。
= v. 放棄（計畫、希望） | abandon a plan/an idea/hope/the search ; abandon oneself {to} sth.（沉溺於） | They abandoned the search after three days. 搜索三天後他們放棄了。
~ give up: give up 較口語；abandon 偏「徹底、連同責任一起丟下」
! 易錯: abandon 是「拋棄（人、物、計畫）」，quit 是「退出（活動、職務）」

accord # n./v. # according {to}；in accord {with}；of one's own accord
= v. 一致、符合／給予 | accord {with} sth. ; be in accord {with} ; accord sb. respect/an honor ; accord sth. {to} sb. | His story accords with the facts. 他的說法與事實相符。
= n. 協議、一致 | of one's own accord（自願地） ; with one accord（一致地） ; in accord {with} ; a peace accord | He left of his own accord. 他是自己決定離開的。
= prep. 根據（according to） | according {to} sb./sth. ; according {as}（正式、隨…而定） | According to the weather report, it will rain. 根據氣象預報，會下雨。
~ agree: agree {with} sb.；accord {with} sth.（符合）
! 易錯: according {to} 不能接「自己的想法」：✗ According to me；✓ In my opinion

research # n. 不可數；v. 及物／不及物 # research {on}/{into}/{about} sth.；a piece of research
= n. 研究 | research {on}/{into} sth. ; do/conduct/carry out research ; a research paper ; a piece of research ; scientific research | Scientists are conducting research on climate change. 科學家正在進行氣候變遷研究。
= v. 研究、調查 | research a topic ; research {into} sth. ; thoroughly researched ; well-researched | I researched the topic before writing. 我寫作前先研究了這個主題。
~ study: study 可數（a study），research 不可數
! 易錯: ✗ researches（少用）；a piece of research 或 a research study；research {on} 領域，research {into} 問題

issue # n./v. # issue {with}/{about}；issue sth. {to} sb.；issue sb. {with} sth.
= n. 議題、問題 | a social/political issue ; raise an issue ; the issue {of} sth. ; the issue {at} hand ; take issue {with} sb.（不同意） | Climate change is a major global issue. 氣候變遷是重大的全球議題。
= n. （報刊）期、號；發行 | the latest issue {of} a magazine ; a back issue ; an issue {of} stamps | I bought the latest issue of the magazine. 我買了最新一期雜誌。
= v. 發出、發行 | issue a statement/a warning/a visa ; issue sth. {to} sb. ; issue sb. {with} sth. | The school issued a warning to students. 學校對學生發出警告。
~ problem/topic: problem 是「困擾」，issue 是「待討論的議題」
! 易錯: take issue {with} sb. {over} sth. = 與某人在某事上不同意

physical # adj. 形容詞；n. 名詞（健檢）；副詞 physically # physical {to} / {with} 較少；常見 physical exercise
= adj. 身體的 | physical health/exercise/activity/strength ; physical examination/checkup ; physical contact ; physical education (PE) | Regular physical exercise is good for your health. 規律運動有益健康。
= adj. 物質的、實體的 | physical evidence ; the physical world ; physical features ; physical science | The police found no physical evidence. 警方沒有找到物證。
~ physic/physics: physics（物理學）是不可數名詞；physical 是形容詞「身體的」
! 易錯: physical 的反義：mental（心理的）；physical fitness 是「體能」

percent # n./adj./adv. # 20 percent {of} N；percent 不加 s
= n. 百分之… | 20 percent {of} the students ; a high/low percent ; by 20 percent ; {in} percent ; percentage（比例） | About 70 percent of the Earth is covered by water. 地球約七成被水覆蓋。
~ percentage: percent 前面要有數字；percentage 是「比例」（a high percentage of）
! 易錯: 兩種主謂一致：percent {of} + 不可數 → 單數；percent {of} + 複數 → 複數（70 percent of the students are…）；percent 不加 s

behavior # n. 不可數 # behavior {toward}/{to} sb.；one's behavior {in} public
= n. 行為、舉止 | good/bad behavior ; behavior {toward} sb. ; animal behavior ; in/out of behavior ; behavioral problems | Her behavior toward the staff was rude. 她對員工的行為很無禮。
~ conduct/manner: conduct 較正式（code of conduct）；manners 是「禮貌（複數）」
! 易錯: behavior 是不可數：✗ a behavior / behaviors（少用，指行為模式時可複數）；動詞 behave {oneself}／behave {well} / {badly} / {like} …

device # n. 可數 # device {for} Ving ；a device {to} V
= n. 裝置、設備 | an electronic/mobile/smart device ; a device {for} Ving ; a device {to} V ; a safety device ; leave sb. to his own devices | This device is used for measuring temperature. 這個裝置用來測量溫度。
~ machine/gadget: machine 是「機器」較大；gadget 是「小玩意」；device 是通稱
! 易錯: device（n.）≠ devise（v. 設計、想出）；a device {for} measuring…

communication # n. 不可數／可數(複數 communications) # communication {with} sb.；communication {between} A and B
= n. 溝通、通訊 | communication {with} sb. ; communication {between} A and B ; communication skills ; be in communication {with} sb. ; mass communication | Good communication is important in any relationship. 良好的溝通對任何關係都很重要。
~ interaction: communication 偏「傳達與理解訊息」；interaction 偏「互相作用」
! 易錯: 動詞 communicate {with} sb. {about} sth.；形容詞 communicative

code # n. 可數 # a code {of} conduct；{in} code
= n. 代碼、密碼、規範 | a secret code ; a dress code ; the Morse code ; code {of} conduct ; area code ; zip code ; {in} code | Please enter the security code. 請輸入安全碼。
= v. 編碼、寫程式 | code {in} Python ; code sth. {as} … ; be coded {as} | He is learning to code in Python. 他正在學用 Python 寫程式。
~ password: password 是「密碼」，code 是「代碼／規範」，可指任何系統
! 易錯: dress code（服裝規定）；code of conduct（行為準則）；genetic code（遺傳密碼）
`);
