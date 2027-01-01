/* ===== wdp.js（12-22）：今日句型＋題型地圖的句子混進測驗（類名前綴 wdp、屬性 data-wdp）=====
   ① 句庫 BANK：題型地圖 13 種題型的開頭／發展／結尾句，每句一個關鍵說法＋3 個錯的說法（人工寫、只有一個正解）。
      加題：題型id|放在文章哪裡|句子（關鍵說法用 [ ]）|錯/錯/錯|中文|用法|句型id（可省，對應 wv.js 的 @ 句型）
   ② 首頁「今日句型」：每天 N 句（2／3／5），照順序拿還沒看過的，看完一輪後改拿最不熟的。沒開網站的日子不會跳過句子。
   ③ 練習：wq.js begin() 會呼叫 mix()，懶人複習、高頻、考點、考題填空混 2 題，魔王關 3 題；複習中心只考看過又該複習的。
      一律考填空，每考一次換一句（VAR）。12-23 拿掉排句子。題目不給中文，作答後才有中文、用法、出處。
   ④ 紀錄 vocab.dp.<帳號> = { n:每天幾句, i:{id:[考過,對,錯,連對,上次日,下次日]}, d:{日:{ids:[...],ok:1}} }；wac.js 合併帳號時用 merge()。
   載入順序：wv.js 之後、ww.js 之前（首頁第一次畫就要用）。 */
(function(){
'use strict';
try{
var BANK=`
comic|引言|[As the saying goes], "Don't judge a book by its cover."|As a result/On the contrary/In addition to|俗話說得好：「勿以貌取人。」|後面直接接一句名言，當整篇故事的楔子。|
comic|引言|Today, I want to [share my story of] an unforgettable lesson with you.|make up for/give rise to/put up with|今天我想跟你分享一個難忘教訓的故事。|share A with B：跟 B 分享 A。
comic|引言|[This is a story about] a dramatic twist of fate.|In spite of/Thanks to/As soon as|這是一個關於命運大轉折的故事。|a twist of fate＝命運的轉折。
comic|發展|One afternoon, I was on my way home [when] a stranger stopped me.|unless/lest/whether|某天下午我正在回家路上，突然有個陌生人攔住我。|was + 進行中的事 + when + 突然發生的事，故事最好用的開場。
comic|發展|[A short while later], the rain stopped and a rainbow appeared in the sky.|In other words/For example/On behalf of|過了一會兒，雨停了，天空出現彩虹。|同義：Before long、Soon afterwards。
comic|發展|[To my great surprise], the old man turned out to be a famous singer.|With a view to/In order to/As far as|令我大吃一驚的是，那位老人竟是知名歌手。|To one's + 情緒名詞：delight、relief、disappointment 都能換。|emo
comic|發展|[Not until] then did I realize that I had taken the wrong bag.|As soon as/Ever since/No matter|直到那時我才發現拿錯包包。|Not until 放句首，後面主要子句要倒裝：did I realize。|notuntil
comic|發展|[No sooner had] I sat down than the phone rang.|As soon as/Not only did/Hardly ever|我一坐下，電話就響了。|No sooner had + S + p.p. + than…，一…就…。
comic|發展|I [couldn't help but] laugh when I saw his funny face.|couldn't stand/was used to/looked forward to|看到他好笑的臉，我忍不住笑出來。|couldn't help but + 原形動詞＝couldn't help + Ving。|cannothelp
comic|發展|[With tears running] down her face, she thanked the driver again and again.|With tears ran/Tears were running/Because tears running|她淚流滿面，一再向司機道謝。|with + 名詞 + Ving，一句寫兩個畫面。
comic|發展|[Without hesitation], he jumped into the river to save the child.|In consequence/On average/By contrast|他毫不遲疑地跳進河裡救那個孩子。|副詞片語讓動作更有畫面。
comic|發展|He opened the box, [only to find] that it was empty.|instead of finding/lest he find/unless he found|他打開盒子，結果發現是空的。|only to + 原形動詞：結果卻…，寫轉折。|onlyto
comic|發展|[Just as] I was about to give up, someone knocked on the door.|Ever since/In case/So that|就在我要放棄時，有人敲了門。|Just as + S + was about to…，製造巧合。
comic|發展|The noodles were [so delicious that] I ordered another bowl.|so delicious as/such delicious that/too delicious that|麵好吃到我又點了一碗。|so + 形容詞 + that；such 後面要接名詞。|sothat
comic|結局|[In the end], the two brothers hugged each other and made up.|At the end of/By means of/In case of|最後兩兄弟擁抱和好。|in the end＝最後；at the end of 後面要接名詞。
comic|結局|It was the little boy [that] saved everyone in the building.|what/whom/whose|救了整棟樓的人正是那個小男孩。|It was + 強調的人事物 + that，結局點出關鍵人物。|cleft
comic|結局|From the experience, I [came to realize] that honesty matters more than money.|came up with/looked forward to/got rid of|從這次經驗，我體會到誠實比錢重要。|come to realize：漸漸明白，寫故事的啟示。
comic|結局|[Had it not been for] the stranger's help, I would have lost everything.|Because of/As a result of/In addition to|要不是那位陌生人幫忙，我就失去一切了。|與過去事實相反，後面用 would have p.p.。|hadit
comic|結局|[Since that day], I have never judged people by their appearance.|On that day/Before that day/By that day|從那天起，我再也沒有以貌取人。|since + 過去時間，配現在完成式。
exp|開頭|[There is no denying that] failure is part of growing up.|There is no need to/It is no use/There is no doubt of|不可否認，失敗是成長的一部分。|There is no denying that + 完整句子。|undeniable
exp|開頭|I always [can't help but recall] one episode from junior high.|can't help recall/can't help to recall/can't help but recalling|我總會忍不住想起國中的一段往事。|can't help but + 原形動詞。|cannothelp
exp|開頭|[Nothing is more touching than] my mother's handwritten letter.|Nothing is as touching than/Nothing more touching is/Nothing is touching as|沒有什麼比媽媽的親筆信更感人。|Nothing is + 比較級 + than＝最高級的意思。
exp|發展|The scene is still fresh in my mind, [as if] it had happened yesterday.|even if/so that/in case|那個畫面還清楚記得，彷彿昨天才發生。|as if + 過去完成式：像是真的發生過一樣。|asif
exp|結尾|The experience has [had a lasting impact on] me.|made a lasting impact to/taken a lasting impact of/given a lasting impact with|這次經驗對我影響深遠。|have an impact on：對…有影響，介系詞是 on。
exp|結尾|I once got soaked in the rain. [That's why] I always carry an umbrella with me.|That's because/That's what/That's whether|我曾經淋成落湯雞，所以總是隨身帶傘。|That's why + 結果；That's because + 原因。
place|開頭|[When it comes to] my favorite place, the old street in Daxi is my first choice.|As far as/In case of/No matter how|說到我最愛的地方，大溪老街是首選。|to 是介系詞，後面接名詞或 Ving。|whenit
place|開頭|[Not only can visitors] enjoy fresh seafood, but they can also learn about local history.|Not only visitors can/Only when visitors/No sooner visitors|遊客不只能享用新鮮海產，還能認識當地歷史。|Not only 放句首要倒裝：can visitors。
place|發展|[Whenever I go there], all my worries disappear.|However I go there/Unless I go there/Before I go there|每次去那裡，煩惱就全部消失。|whenever＝每次，寫常去的地方。
place|發展|[In addition to] beautiful beaches, the island also boasts delicious local food.|In spite of/In case of/Instead of|除了美麗的海灘，這座島還有美味的在地小吃。|in addition to + 名詞；boast＝以擁有…自豪。
place|結尾|The small village [is definitely worth a visit].|is definitely worth to visit/is definitely worthy a visit/is definitely worthwhile a visit|這座小村莊絕對值得一遊。|be worth + 名詞／Ving，後面不接 to。
person|開頭|Always ready to help others, my grandmother [is a living example of] kindness.|is short of/is jealous of/is in charge of|奶奶總是樂於助人，她就是善良的活榜樣。|a living example of：…的活例子。
person|發展|[What I admire most about him is] his positive attitude toward life.|That I admire most about him is/Which I admire most about him is/What do I admire most about him is|我最佩服他的是他樂觀的人生態度。|What + S + V 當主詞，後面用單數 is。
person|發展|He [may seem strict], but he is actually very caring.|may seem strictly/may be seemed strict/may seem to strict|他看起來嚴格，其實很體貼。|seem + 形容詞，先抑後揚讓人物立體。
person|發展|She [never gave in to] the disease; instead, she stayed positive.|never gave up to/never gave rise to/never gave way for|她從不向病魔低頭，反而保持樂觀。|give in to：向…屈服。
thing|發展|Others may find the watch worthless, but I [cherish it as if it were] a treasure.|cherish it so that it were/cherish it unless it were/cherish it in case it were|別人也許覺得這支錶沒價值，我卻把它當寶貝。|as if + were：與事實相反的比喻。|asif
thing|結尾|It is not how much it costs [but how much love] it contains that really matters.|so how much love/or how much love/and how much love|真正重要的不是它多貴，而是裡面有多少愛。|not A but B 放進強調句，結尾很有力。|notabutb
thing|結尾|The old camera [is of great value] to me.|is great of value/has great value of/is with great valuable|這台舊相機對我很有價值。|be of + 名詞＝be + 形容詞（valuable）。|beof
hobby|開頭|Reading [plays an indispensable role in] my life.|makes an indispensable role in/takes an indispensable role of/plays an indispensable part to|閱讀在我生命中不可或缺。|play a… role in，動詞固定用 play。
hobby|開頭|[Some are into] sports, while others are fond of music.|Some into/Every is into/Someone are into|有些人熱愛運動，有些人喜歡音樂。|Some…, while others…：對比兩群人。
hobby|理由|Playing basketball [not only keeps me fit but also] helps me make friends.|neither keeps me fit but also/keeps me fit not only and/not only keep me fit but also|打籃球不只讓我健康，也幫我交到朋友。|動名詞當主詞用單數動詞，兩個動詞都要加 s。
argue|主題句|[As far as I'm concerned], students should be allowed to use phones at school.|As far as I concern/As long as I'm concerned/As far as my concern|就我而言，學生應該可以在校使用手機。|比 I think 正式，後面接完整句子。|asfar
argue|理由|[For one thing], it saves time; for another, it reduces stress.|By the way/In any case/On one thing|一來省時間，二來減輕壓力。|for one thing…; for another… 成對出現，一次給兩個理由。|oneanother
argue|理由|[Last but not least], regular exercise gives us a sense of achievement.|Last but at least/Least but not last/At last but least|最後同樣重要的是，規律運動帶來成就感。|用在最後一個理由。
argue|結論|[In a nutshell], hard work always pays off.|In a row/In a hurry/In a moment|總之，努力一定有回報。|同義：In brief、To sum up。
argue|結論|[Given all the factors mentioned above], I still support the policy.|Giving all the factors mentioned above/Gave all the factors mentioned above/To give all the factors mentioned above|考量以上所有因素，我仍支持這項政策。|given＝考量到，當介系詞用。
argue|主題句|[It goes without saying that] health is more important than wealth.|It goes without to say that/It says without going that/It goes with saying that|不用說，健康比財富重要。|without + Ving：不必說就知道。
twopic|第一段|The picture on the left shows a busy market, [while the one on the right] shows an empty street.|during the one on the right/because of the one on the right/despite the one on the right|左圖是熱鬧的市場，右圖則是空蕩的街道。|while 連接兩個對比的句子；the one 代替 the picture。
twopic|第二段|Online classes are convenient. [That being said], they can never replace real classrooms.|As a result/For example/In the same way|線上課很方便。話雖如此，它永遠取代不了真正的教室。|先肯定再轉折，比 However 更自然。|beingsaid
twopic|第二段|Which one is better? [It all depends on] what you are looking for.|It is all depended on/It all depends to/It all depending on|哪個比較好？全看你要的是什麼。|depend on 是主動，不寫成被動。
issue|開頭|The topic of global warming [has raised heated discussion] around the world.|has risen heated discussion/has been raised heated discussion/has raised heated discuss|全球暖化的話題在世界各地引發熱烈討論。|raise 是及物動詞；rise 後面不能接受詞。|heated
issue|發展|We should take immediate action [to prevent the situation from getting] worse.|to prevent the situation to get/to prevent the situation for getting/to prevent from the situation getting|我們應立刻行動，避免情況惡化。|prevent A from Ving。
issue|發展|Each of us should [shoulder the responsibility] for protecting the earth.|shoulder to the responsibility/shoulder the responsible/be responsibility|我們每個人都該扛起保護地球的責任。|shoulder 當動詞＝扛起，比 take 有力。
issue|結尾|We had better deal with the issue now, [lest we regret it] in the future.|so that we regret it/unless we regret it/in order to regret it|我們最好現在就處理，以免將來後悔。|lest + S + (should) + 原形動詞：以免。|lest
change|第一段|The pictures [clearly illustrate a noticeable change in] the way we communicate.|clear illustrate a noticeable change in/clearly illustrate a notice change in/clearly illustration a noticeable change in|這些圖清楚呈現我們溝通方式的明顯改變。|副詞修飾動詞；change in + 改變的事。
change|第二段|[There are several reasons behind] this phenomenon.|There have several reasons behind/There is several reasons behind/It has several reasons to behind|這個現象背後有幾個原因。|「有」用 There are，不寫 There have。
change|結尾|[Only by working together can we] solve this problem.|Only by working together we can/Only by work together can we/Only by working together we|唯有合作，我們才能解決這個問題。|Only + 介系詞片語放句首，後面要倒裝。|onlywhen
view|第一段|Online learning [has become a common phenomenon] in recent years.|has become common phenomenon/has become a common phenomena/had became a common phenomenon|線上學習近年來已成為普遍現象。|單數 phenomenon、複數 phenomena。
view|第二段|[Critics argue that] children may become too dependent on screens.|Critics are argued that/Critics argue about that/Critics arguing that|批評者認為孩子可能太依賴螢幕。|先寫反方意見，再提自己的立場。
view|結尾|AI can be a powerful assistant, [but never a substitute for] human creativity.|but never substitute to/but never a substitution to/but not never a substitute for|AI 可以是強大的助手，但永遠取代不了人的創意。|a substitute for：…的替代品。
view|開頭|The invention of smartphones [has utterly changed the way] we live.|has utterly changed the way how/has utter changed the way/has been utterly changed the way|智慧型手機的發明徹底改變了我們的生活方式。|the way 和 how 不能一起用。
chart|主體|The number of students who walk to school [shows a sharp rise] from 2010 to 2020.|show a sharp rise/shows a sharply rise/shows sharp rising|走路上學的學生人數從 2010 到 2020 年急遽上升。|The number of… 用單數動詞。
chart|主體|Basketball and baseball rank first and second, with 40 and 25 percent [respectively].|respectfully/respectably/respectful|籃球和棒球分居第一、第二，分別占 40% 和 25%。|respectively＝分別；respectfully＝恭敬地。
chart|主體|[As we can see from] the chart, teenagers prefer texting to talking.|As we can see/As it can see from/As can we see from|從圖表可以看出，青少年喜歡傳訊息勝過講話。|prefer A to B，比較圖表數據很好用。
letter|開頭|[It suddenly dawned on me that] I had forgotten your birthday.|I suddenly dawned on that/It was suddenly dawned me that/It suddenly dawned me that|我突然想到，我忘了你的生日。|主詞用 It：It dawned on / occurred to + 人 + that。|occur
letter|建議|[If I were you], I would talk to your parents about it.|If I am you/If I had been you/If I would be you|如果我是你，我會跟爸媽談談。|給建議的假設語氣，be 動詞一律用 were。
letter|收尾|I [look forward to hearing from] you soon.|look forward to hear from/look forward hearing from/am looking forward hear from|期待很快收到你的回信。|to 是介系詞，後面接 Ving。
`;
function E(x){ return esc(String(x==null?'':x)); }
function lk(s){ try{ return linkText(String(s||'')); }catch(e){ return E(s); } }
function shuf(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function hsh(s){ var h=5381; for(var i=0;i<s.length;i++) h=((h*33)^s.charCodeAt(i))>>>0; return h.toString(36); }
function pid(){ try{ return String(currentProfile&&(currentProfile.id||currentProfile.name)||'x'); }catch(e){ return 'x'; } }
function T(){ return today(); }
function say(t){ try{ if(window.__say) __say.now(t); else speak(t); }catch(_){} }

/* ---------- 句庫 ---------- */
var IT={}, SEQ=[];
function lesson(id){ var L=(window.WVD&&WVD.L)||[]; for(var i=0;i<L.length;i++) if(L[i].id===id) return L[i]; return {id:id,ic:'📝',n:'作文',g:''}; }
(function(){
  var G={};
  BANK.split('\n').forEach(function(ln){
    ln=ln.trim(); if(!ln) return; var c=ln.split('|'), m=/^(.*?)\[([^\]]+)\](.*)$/.exec(c[2]||''); if(!m||c.length<6) return;
    var it={id:hsh(m[1]+m[2]+m[3]),l:c[0],pt:c[1],a:m[1],k:m[2],b:m[3],e:m[1]+m[2]+m[3],d:c[3].split('/'),z:c[4],n:c[5],p:c[6]||''};
    IT[it.id]=it; var g=c[0]==='comic'?0:/^(exp|place|person|thing|hobby)$/.test(c[0])?1:2; (G[g]||(G[g]=[])).push(it);
  });
  /* 敘事、描述、論說平均交錯；同一類裡再輪流換題型，一天的句子不會都同一型 */
  [0,1,2].forEach(function(g){ var by={}, ks=[], o=[]; (G[g]||[]).forEach(function(x){ if(!by[x.l]){ by[x.l]=[]; ks.push(x.l); } by[x.l].push(x); }); while(o.length<(G[g]||[]).length) ks.forEach(function(k){ if(by[k].length) o.push(by[k].shift()); }); o.forEach(function(x,i){ SEQ.push([(i+.5)/o.length,x.id]); }); });
  SEQ=SEQ.sort(function(a,b){ return a[0]-b[0]; }).map(function(x){ return x[1]; });
})();

/* 同一個句型的其他句子（挖空的部分一樣，干擾選項沿用）：id:[[句子,中譯,說明?],…] */
var VAR={"1t2f9xi":[["[As the saying goes], \"Actions speak louder than words.\"","俗話說得好：「坐而言不如起而行。」"],["[As the saying goes], \"Where there is a will, there is a way.\"","俗話說得好：「有志者，事竟成。」"]],"y96oir":[["I am glad to [share my story of] a trip that changed my life.","我很高興分享一趟改變我人生的旅行。"],["Let me [share my story of] an unexpected friendship.","讓我分享一段意外友誼的故事。"]],"czqnda":[["[This is a story about] courage and second chances.","這是一個關於勇氣與第二次機會的故事。","開場直接點出故事的主題。"],["[This is a story about] a boy who never gave up.","這是一個關於永不放棄的男孩的故事。","開場直接點出故事的主題。"]],"krn4ww":[["We were having dinner [when] the lights suddenly went out.","我們正在吃晚餐，燈突然熄了。"],["I was about to fall asleep [when] I heard a strange noise.","我正要睡著，突然聽到奇怪的聲音。"]],"1d1lk0c":[["[A short while later], a police car arrived at the scene.","過了一會兒，警車抵達現場。"],["[A short while later], the baby fell asleep in her arms.","過了一會兒，寶寶在她懷裡睡著了。"]],"1wur7kg":[["[To my great surprise], my parents agreed to let me go.","令我大吃一驚的是，爸媽答應讓我去。"],["[To my great surprise], nobody remembered my birthday.","令我大吃一驚的是，沒人記得我的生日。"]],"16wr6kp":[["[Not until] I opened the door did I see the big cake.","直到我打開門，才看到那個大蛋糕。"],["[Not until] the next morning did she find the letter.","直到隔天早上她才發現那封信。"]],"9le23g":[["[No sooner had] we left the house than it started to pour.","我們一出門就下起傾盆大雨。"],["[No sooner had] he closed his eyes than the alarm went off.","他一閉上眼，鬧鐘就響了。"]],"unqs2y":[["I [couldn't help but] cry when I read her letter.","讀到她的信，我忍不住哭了。"],["She [couldn't help but] smile at the funny baby.","看到那個逗趣的寶寶，她忍不住微笑。"]],"3jv66s":[["[With tears running] down his cheeks, the boy told us the truth.","男孩淚流滿面，向我們說出實情。"],["[With tears running] down my face, I hugged my old friend.","我淚流滿面，擁抱了老朋友。"]],"rr5d9":[["[Without hesitation], she gave her seat to the old man.","她毫不遲疑地把座位讓給老先生。"],["[Without hesitation], the firefighter ran into the burning house.","消防員毫不遲疑地衝進失火的房子。"]],"4ydwl9":[["He ran to the station, [only to find] that the train had left.","他跑到車站，結果發現火車已經開走。"],["He came home early, [only to find] that the door was locked.","他提早回家，結果發現門鎖著。"]],"dl8lwy":[["[Just as] we were about to leave, it began to rain.","就在我們要離開時，開始下雨了。"],["[Just as] the bus was about to go, a man jumped on.","就在公車要開時，一名男子跳上車。"]],"1jnlri":[["The cake was [so delicious that] we finished it in a minute.","蛋糕好吃到我們一分鐘就吃完。"],["The soup was [so delicious that] he asked for more.","湯好喝到他又要了一碗。"]],"dvw8i8":[["[In the end], the dog found its way home.","最後，那隻狗找到了回家的路。"],["[In the end], the thief told the police everything.","最後，小偷向警方全盤托出。"]],"a1l3e7":[["It was the old woman [that] called the police.","報警的正是那位老太太。"],["It was his patience [that] saved the day.","扭轉局面的正是他的耐心。"]],"1q4f2hz":[["After the trip, I [came to realize] how lucky I was.","那趟旅行後，我體會到自己多麼幸運。"],["As time went by, she [came to realize] that money can't buy happiness.","隨著時間過去，她體會到金錢買不到快樂。"]],"1c75r4g":[["[Had it not been for] the seat belt, he would have been badly hurt.","要不是有安全帶，他就受重傷了。"],["[Had it not been for] my teacher's support, I would have given up.","要不是有老師支持，我早就放棄了。"]],"72jtk0":[["[Since that day], we have been best friends.","從那天起，我們就是最好的朋友。"],["[Since that day], she has helped strangers whenever she can.","從那天起，她只要有能力就會幫助陌生人。"]],"z7r2zx":[["[There is no denying that] practice makes us better.","不可否認，練習讓我們進步。"],["[There is no denying that] everyone makes mistakes.","不可否認，人人都會犯錯。"]],"xkykdv":[["Whenever I smell coffee, I [can't help but recall] my grandfather.","每次聞到咖啡香，我總忍不住想起爺爺。"],["When I hear this song, I [can't help but recall] that summer.","聽到這首歌，我總忍不住想起那年夏天。"]],"hx7e3g":[["[Nothing is more touching than] a stranger's kindness.","沒有什麼比陌生人的善意更感人。"],["[Nothing is more touching than] a reunion after many years.","沒有什麼比多年後的重逢更感人。"]],"1k7rzst":[["My heart beat fast, [as if] it were going to jump out.","我的心跳得很快，彷彿要跳出來。"],["Time stopped, [as if] the whole world were holding its breath.","時間停止了，彷彿全世界都屏住呼吸。"]],"1ffz6zf":[["The teacher's words [had a lasting impact on] my life.","老師的話對我的人生影響深遠。"],["That summer camp [had a lasting impact on] the way I see people.","那次夏令營深深影響了我看待他人的方式。"]],"13x0gcb":[["My grandfather was a fisherman. [That's why] I love the sea.","我爺爺是漁夫，所以我熱愛大海。"],["I once lost all my photos. [That's why] I always make a copy now.","我曾經弄丟所有照片，所以現在總會備份。"]],"8r6awa":[["[When it comes to] relaxing places, nothing beats the beach.","說到放鬆的地方，沒有什麼比得上海灘。"],["[When it comes to] food, Tainan is second to none.","說到美食，台南首屈一指。"]],"1tm7l2t":[["[Not only can visitors] ride bikes along the river, but they can also watch birds.","遊客不只能沿著河騎車，還能賞鳥。"],["[Not only can visitors] taste local tea, but they can also pick the leaves.","遊客不只能品嚐在地茶，還能採茶葉。"]],"1cgfazn":[["[Whenever I go there], I order the same beef noodles.","每次去那裡，我都點同一碗牛肉麵。"],["[Whenever I go there], the owner greets me with a smile.","每次去那裡，老闆都笑著跟我打招呼。"]],"1euszeo":[["[In addition to] its night market, the city is also known for its temples.","除了夜市，這座城市也以寺廟聞名。","in addition to + 名詞：除了…之外。"],["[In addition to] fresh air, the mountain also offers amazing views.","除了新鮮空氣，這座山也有絕佳景色。","in addition to + 名詞：除了…之外。"]],"yxv4w":[["The museum [is definitely worth a visit], especially on a rainy day.","這間博物館絕對值得一遊，尤其是雨天。"],["If you love history, the old town [is definitely worth a visit].","如果你熱愛歷史，這座老城絕對值得一遊。"]],"1cvyqax":[["Working three jobs for her family, my mother [is a living example of] strength.","媽媽為了家人兼三份工作，她就是堅強的活榜樣。"],["My coach [is a living example of] never giving up.","我的教練就是永不放棄的活榜樣。"]],"1w5d5d8":[["[What I admire most about him is] that he never complains.","我最佩服他的是他從不抱怨。"],["[What I admire most about him is] his sense of humor.","我最佩服他的是他的幽默感。"]],"1do800d":[["Our coach [may seem strict], but he always cares about us.","我們教練看起來嚴格，其實一直很關心我們。"],["My father [may seem strict], but he has a soft heart.","我爸爸看起來嚴格，其實心很軟。"]],"18aletb":[["He [never gave in to] the temptation to cheat.","他從不向作弊的誘惑低頭。"],["Even at the hardest time, my aunt [never gave in to] despair.","即使在最艱難的時候，阿姨也從不向絕望低頭。"]],"gqxj4x":[["The letter is worn out, but I [cherish it as if it were] gold.","那封信已經破舊，我卻把它當黃金般珍惜。"],["It is only a cheap pen, but I [cherish it as if it were] a family member.","它只是支便宜的筆，我卻把它當家人般珍惜。"]],"1h48v1b":[["It is not how big the house is [but how much love] it holds that makes it a home.","讓房子成為家的不是它多大，而是裡面有多少愛。"],["It is not how expensive the meal is [but how much love] goes into it that matters.","重要的不是餐點多貴，而是投入了多少愛。"]],"1brr15u":[["My grandfather's diary [is of great value] to our family.","爺爺的日記對我們家非常珍貴。"],["This worn-out dictionary [is of great value] to me.","這本破舊的字典對我很有價值。"]],"4gsfcr":[["Music [plays an indispensable role in] my daily life.","音樂在我的日常生活中不可或缺。"],["The smartphone [plays an indispensable role in] modern society.","智慧型手機在現代社會中不可或缺。"]],"1c2gaz9":[["[Some are into] cooking, while others prefer eating out.","有些人熱愛做菜，有些人喜歡外食。"],["[Some are into] video games, while others enjoy hiking.","有些人熱愛電玩，有些人喜歡健行。"]],"1mqz9ev":[["Swimming [not only keeps me fit but also] helps me relax.","游泳不只讓我健康，也幫我放鬆。"],["Dancing every day [not only keeps me fit but also] makes me more confident.","每天跳舞不只讓我健康，也讓我更有自信。"]],"1p7r1g2":[["[As far as I'm concerned], school uniforms are necessary.","就我而言，校服是必要的。"],["[As far as I'm concerned], honesty matters more than grades.","就我而言，誠實比成績重要。"]],"1y5ejvr":[["[For one thing], it is cheap; for another, it is good for the environment.","一來便宜，二來對環境好。"],["[For one thing], I can meet new people; for another, I can practice English.","一來能認識新朋友，二來能練英文。"]],"nzsik1":[["[Last but not least], we should thank our parents for their support.","最後同樣重要的是，我們該感謝爸媽的支持。"],["[Last but not least], reading helps us understand others.","最後同樣重要的是，閱讀幫助我們理解他人。"]],"v57x8r":[["[In a nutshell], health is the foundation of happiness.","總之，健康是幸福的基礎。"],["[In a nutshell], we should think before we post online.","總之，在網路上發文前應該先想一想。"]],"ptnso7":[["[Given all the factors mentioned above], I believe homework should be reduced.","考量以上所有因素，我認為應該減少作業。"],["[Given all the factors mentioned above], the benefits are greater than the costs.","考量以上所有因素，好處大於代價。"]],"11ew1ur":[["[It goes without saying that] safety always comes first.","不用說，安全永遠第一。"],["[It goes without saying that] we all need friends.","不用說，我們都需要朋友。"]],"accbrc":[["The picture on the left shows children reading, [while the one on the right] shows children looking at their phones.","左圖是孩子在看書，右圖則是孩子在看手機。"],["The picture on the left is full of color, [while the one on the right] is black and white.","左圖色彩繽紛，右圖則是黑白的。"]],"1pps0le":[["Living in the city is exciting. [That being said], I miss the quiet countryside.","住在城市很刺激。話雖如此，我還是想念安靜的鄉下。"],["The plan is not perfect. [That being said], it is the best we have.","這計畫並不完美。話雖如此，它是我們手上最好的。"]],"1b6j9ec":[["Should we buy or rent? [It all depends on] how much money we have.","該買還是租？全看我們有多少錢。"],["Is social media good or bad? [It all depends on] how we use it.","社群媒體是好是壞？全看我們怎麼用。"]],"1743zez":[["The new school rule [has raised heated discussion] among students.","新校規在學生之間引發熱烈討論。"],["The use of AI in class [has raised heated discussion] in recent years.","課堂上使用 AI 近年來引發熱烈討論。"]],"25426e":[["The city closed the beach [to prevent the situation from getting] worse.","市府關閉海灘，避免情況惡化。"],["We need stricter laws [to prevent the situation from getting] out of control.","我們需要更嚴格的法律，避免情況失控。"]],"l5zsq2":[["Parents and schools should [shoulder the responsibility] for teaching children manners.","家長和學校都該扛起教孩子禮貌的責任。"],["As a leader, you have to [shoulder the responsibility] when things go wrong.","身為領導者，出問題時你必須扛起責任。"]],"13dcemx":[["Let's save the rainforest today, [lest we regret it] tomorrow.","今天就拯救雨林吧，以免明天後悔。"],["We should spend more time with our family, [lest we regret it] when it is too late.","我們應該多陪家人，以免太遲時才後悔。"]],"fhdv7l":[["The two photos [clearly illustrate a noticeable change in] people's eating habits.","這兩張照片清楚呈現人們飲食習慣的明顯改變。"],["The cartoons [clearly illustrate a noticeable change in] family life.","這些漫畫清楚呈現家庭生活的明顯改變。"]],"1y9i767":[["[There are several reasons behind] the falling birth rate.","出生率下降背後有幾個原因。"],["[There are several reasons behind] the popularity of pets.","寵物受歡迎背後有幾個原因。"]],"1fj00g7":[["[Only by working together can we] make our school a better place.","唯有合作，我們才能讓學校變得更好。"],["[Only by working together can we] stop global warming.","唯有合作，我們才能阻止全球暖化。"]],"9glhpq":[["Eating alone [has become a common phenomenon] in big cities.","獨自用餐在大城市已成為普遍現象。"],["Raising pets instead of children [has become a common phenomenon] nowadays.","養寵物而不養小孩如今已成為普遍現象。"]],"1ctnhrx":[["[Critics argue that] zoos are cruel to animals.","批評者認為動物園對動物很殘忍。"],["[Critics argue that] fast fashion creates too much waste.","批評者認為快時尚製造太多垃圾。"]],"1xf7dvh":[["Online chatting is convenient, [but never a substitute for] meeting in person.","線上聊天很方便，但永遠取代不了見面。"],["Vitamin pills may help, [but never a substitute for] a balanced diet.","維他命也許有幫助，但永遠取代不了均衡飲食。"]],"1x4s7bq":[["The internet [has utterly changed the way] we learn.","網路徹底改變了我們學習的方式。"],["The pandemic [has utterly changed the way] people work.","疫情徹底改變了人們工作的方式。"]],"3knj5y":[["The number of pet owners [shows a sharp rise] in the past ten years.","飼主人數在過去十年急遽上升。"],["The line for online shopping [shows a sharp rise] after 2019.","網路購物的曲線在 2019 年後急遽上升。"]],"780p7g":[["Tom and Amy are sixteen and eighteen years old, [respectively].","Tom 和 Amy 分別是十六歲和十八歲。"],["The two books cost 300 and 450 dollars [respectively].","這兩本書分別是 300 元和 450 元。"]],"3t5dcx":[["[As we can see from] the graph, the number of tourists fell in 2020.","從圖表可以看出，遊客人數在 2020 年下降。"],["[As we can see from] the table, most students spend three hours online every day.","從表格可以看出，大部分學生每天上網三小時。"]],"4ymnwn":[["[It suddenly dawned on me that] the key was in my other bag.","我突然想到，鑰匙在另一個包包裡。"],["[It suddenly dawned on me that] my mother had been right all along.","我突然明白，媽媽一直都是對的。"]],"1sinp2k":[["[If I were you], I would say sorry first.","如果我是你，我會先道歉。"],["[If I were you], I would not worry about it too much.","如果我是你，我不會太擔心。"]],"i6we37":[["We [look forward to hearing from] you about the job.","我們期待收到你關於這份工作的回覆。"],["I [look forward to hearing from] you and your family.","我期待收到你和家人的消息。"]]};
function ver(id,v){ var it=IT[id], a=it&&v&&VAR[id]&&VAR[id][v-1], m=a&&/^(.*?)\[([^\]]+)\](.*)$/.exec(a[0]); if(!m) return it; return Object.assign({},it,{a:m[1],k:m[2],b:m[3],e:m[1]+m[2]+m[3],z:a[1],n:a[2]||it.n}); }
/* 每考一次換下一句 */
function vi(id,s){ var r=(s||load()).i[id]; return r?r[0]%((VAR[id]||[]).length+1):0; }

/* ---------- 紀錄 ---------- */
function obj(x){ return x&&typeof x==='object'&&!Array.isArray(x)?x:{}; }
function load(){ var o; try{ o=JSON.parse(lsGet('vocab.dp.'+pid())||'{}'); }catch(e){ o={}; } o=obj(o); return {n:[2,3,5].indexOf(o.n)>=0?o.n:3,nt:+o.nt||0,i:obj(o.i),d:obj(o.d)}; }
function save(s){ var ks=Object.keys(s.d); if(ks.length>90) ks.sort(function(a,b){ return a-b; }).slice(0,ks.length-90).forEach(function(k){ delete s.d[k]; }); try{ lsSet('vocab.dp.'+pid(),JSON.stringify(s)); }catch(e){} }
/* 兩邊的紀錄合併。過去的日子取聯集（看過就是看過）；今天的以考完的那份為準。每天幾句以最後改的那邊為準。 */
function merge(a,b){
  a=obj(a); b=obj(b); var t=T(), ad=obj(a.d), bd=obj(b.d), ai=obj(a.i), bi=obj(b.i);
  var last=(+b.nt||0)>(+a.nt||0)?b:a;
  var o={n:last.nt?last.n:(a.n&&a.n!==3?a.n:b.n||a.n||3),nt:+last.nt||0,i:Object.assign({},bi,ai),d:Object.assign({},bd,ad)};
  Object.keys(bi).forEach(function(k){ var x=ai[k]; if(x&&(bi[k][0]|0)>(x[0]|0)) o.i[k]=bi[k]; });
  Object.keys(bd).forEach(function(k){ var x=ad[k], y=bd[k]; if(!x||!y) return; if(+k<t){ var ids=(x.ids||[]).slice(); (y.ids||[]).forEach(function(id){ if(ids.indexOf(id)<0) ids.push(id); }); o.d[k]=Object.assign({},y,x,{ids:ids,ok:x.ok||y.ok?1:0}); } else if(y.ok&&!x.ok) o.d[k]=y; });
  return o;
}
function shownBefore(s){ var m={}; Object.keys(s.d).forEach(function(d){ (s.d[d].ids||[]).forEach(function(id){ m[id]=+d; }); }); return m; }
/* 挑接下來的句子：沒看過的照順序；都看過了就挑錯過的、最久沒看的 */
function nextIds(s,n,skip){
  /* 起點跟著日期走：就算這台的紀錄還沒抓回來或被清掉，每天也是不同的句子 */
  var seen=shownBefore(s), at=(T()*5)%SEQ.length, out=SEQ.slice(at).concat(SEQ.slice(0,at)).filter(function(id){ return !seen[id]&&skip.indexOf(id)<0; }).slice(0,n);
  if(out.length<n) SEQ.filter(function(id){ return skip.indexOf(id)<0&&out.indexOf(id)<0; }).sort(function(a,b){ var x=s.i[a]||[0,0,0,0], y=s.i[b]||[0,0,0,0]; return (x[3]-y[3])||((seen[a]||0)-(seen[b]||0)); }).slice(0,n-out.length).forEach(function(id){ out.push(id); });
  return out;
}
/* 只讀不寫：首頁一開就寫的話，雲端紀錄還沒回來時會把「空紀錄的前幾句」存成今天的，之後每天都一樣（12-26 修） */
function todayRec(){
  var s=load(), t=T(), d=s.d[t];
  if(d) d.ids=(d.ids||[]).filter(function(id){ return IT[id]; });
  if(d&&stale(s,d,t)) delete s.d[t], d=null;
  if(!d||!d.ids.length){ delete s.d[t]; d=s.d[t]={ids:nextIds(s,s.n,[]),ok:0}; }
  return {s:s,d:d};
}
/* 今天存的那組其實是以前出過的、而且還沒作答（舊版留下的錯紀錄）→ 重挑 */
function stale(s,d,t){
  if(d.ok||d.x||d.ids.some(function(id){ var r=s.i[id]; return r&&r[4]===t; })) return false;
  var old={}; Object.keys(s.d).forEach(function(k){ if(+k<t) (s.d[k].ids||[]).forEach(function(id){ old[id]=1; }); });
  return d.ids.some(function(id){ return old[id]; })&&SEQ.filter(function(id){ return !old[id]; }).length>=d.ids.length;
}
function keep(s){ if(currentProfile) save(s); }
var GAP=[1,3,7,16,35];
function record(id,ok){ var s=todayRec().s, t=T(), r=s.i[id]||(s.i[id]=[0,0,0,0,0,0]); r[0]++; if(ok){ r[1]++; if(!(r[4]===t&&r[3]>0)) r[3]++; r[5]=t+GAP[Math.min(r[3],GAP.length)-1]; } else { r[2]++; r[3]=0; r[5]=t+1; } r[4]=t;
  save(s);
  try{ logToday('r'); }catch(e){}
  try{ var p=__pg.pg(), k=__pg.T(); if(ok) p.cor[k]=(p.cor[k]||0)+1; var x=__pg.capXP(ok?'word':'bad','dp:'+id,ok?3:1); if(x) __pg.addXP(x); else __pg.save(); }catch(e){} }

/* ---------- 測驗題 ---------- */
function mk(id){
  var v=vi(id), it=ver(id,v); if(!it) return null;
  return {l:'',type:'pt',id:id,v:v,f:'fill',opts:shuf([it.k].concat(it.d))};
}
var MIXN={lazy:2,freq:2,point:2,cloze:2,boss:3};
function mix(items,o){
  o=o||{}; var n=MIXN[o.again]|0; if(!n||items.length<8||items.some(function(x){ return x&&x.type==='pt'; })) return items;
  var R=todayRec(), s=R.s, t=T(), td=R.d.ok?[]:R.d.ids, seen=shownBefore(s);
  var due=SEQ.filter(function(id){ var r=s.i[id]; return r&&r[5]<=t; }).sort(function(a,b){ return s.i[a][3]-s.i[b][3]; });
  var L=due.slice(0,n);
  if(!o.rv||L.length<n) shuf(SEQ.filter(function(id){ return seen[id]&&seen[id]<t&&!s.i[id]; })).forEach(function(id){ if(L.length<n) L.push(id); });
  if(!o.rv&&L.length<n) SEQ.filter(function(id){ return !seen[id]&&!s.i[id]&&td.indexOf(id)<0; }).slice(0,12).sort(function(){ return Math.random()-.5; }).forEach(function(id){ if(L.length<n) L.push(id); });
  if(!L.length) return items;
  var out=items.slice(), step=Math.floor(items.length/(L.length+1));
  L.forEach(function(id,i){ var q=mk(id); if(q) out.splice(Math.min(out.length-1,step*(i+1)+i),0,q); });
  return out;
}
function src(it){ var l=lesson(it.l); return l.ic+' '+l.n+'・'+it.pt; }
function full(it){ return lk(it.a)+'<b class="wdpk">'+lk(it.k)+'</b>'+lk(it.b); }
function useHTML(it){ return '<div class="wdpn">💡 '+E(it.n)+'</div>'; }
function after(it,show){ return '<div class="dqzh2 wdpa'+(show?'':' pend')+'"><div class="wdpz">'+E(it.z)+'</div>'+useHTML(it)+'</div>'; }
/* wq.js renderItem 呼叫：回傳卡片內容 */
function item(DR,last){
  var q=DR.items[DR.i], it=ver(q.id,q.v), fin=DR.picked!=null;
  var foot='<div class="dqfoot'+(fin?'':' pend')+'"><button class="dqnext" data-dq="'+(fin?'next':'noop')+'"'+(fin?'':' tabindex="-1" aria-hidden="true"')+'>'+(last?'看結果':'下一題')+'</button></div>';
  var tag='<div class="dqtag">'+'🧩 句型'+'</div><div class="wdps">'+E(src(it))+'</div>';
  return tag+'<div class="dqsent big">'+(fin?full(it):lk(it.a)+'<span class="dqbm blank wdpbl" style="width:'+(Math.max.apply(null,q.opts.map(function(o){ return o.length; }))*.57).toFixed(1)+'em">&nbsp;</span>'+lk(it.b))+'</div><div class="dqopts wdpo'+(q.opts.every(function(o){ return o.length<=18; })?' wxg2':'')+'" data-wxg="1">'+q.opts.map(function(o,k){ var c=''; if(fin) c=o===it.k?' ok':(DR.picked===k?' no':''); return '<button class="dqo en'+c+'" data-dq="pick" data-k="'+k+'">'+E(o)+'</button>'; }).join('')+'</div>'+after(it,fin)+foot;
}
function finish(DR,q,ok){
  /* 作答前點字查過：就算答對也當作還不會，明天再考 */
  var pk=false; try{ pk=!!(window.__peek&&__peek.on()&&q.pw); if(pk) __peek.take(q.pw); }catch(e){}
  DR.lastOk=ok; q.ok=ok&&!pk; record(q.id,q.ok);
  if(ok) DR.ok++; if(!q.ok){ DR.ptb=DR.ptb||[]; if(DR.ptb.indexOf(q.id)<0) DR.ptb.push(q.id); DR.ptv=DR.ptv||{}; DR.ptv[q.id]=q.v; }
  if(DR.again==='dp'&&DR.items.every(function(x){ return x.ok!=null; })){ var R=todayRec(); R.d.ok=1; save(R.s); if(FROM) try{ var o=__wg.state().ORIG.drill; o.h='warm'; o.y=0; o.name='首頁'; FROM=false; }catch(e){} }
  say(ver(q.id,q.v).e);
}
/* 回傳 1＝已處理，請 wq.js 重畫 */
function act(a,el,DR){
  var q=DR.items[DR.i], it=ver(q.id,q.v);
  if(a==='pick'){ if(DR.picked!=null) return 1; var k=+el.dataset.k; DR.picked=k; finish(DR,q,q.opts[k]===it.k); return 1; }
  return 0;
}
document.addEventListener('click',function(e){ try{ var w=e.target.closest&&e.target.closest('.dq [data-w]'); if(!w||!window.__drill) return; var d=__drill.state(), q=d&&d.items[d.i]; if(q&&q.type==='pt'&&d.picked==null) q.pw=w.dataset.w; }catch(_){} },true);
/* 結算頁：沒答好的句子 */
function result(DR){
  var ids=DR.ptb||[]; if(!ids.length) return '';
  return '<div class="dqsec">🧩 要再看看的句子（'+ids.length+'）</div>'+ids.map(function(id){ var it=ver(id,(DR.ptv||{})[id]); return '<div class="wdpr"><div class="wdpe">'+full(it)+'</div><small>'+E(it.z)+'</small>'+useHTML(it)+'</div>'; }).join('');
}
function quiz(){ var R=todayRec(); keep(R.s); /* 從句子頁來考：考完直接回首頁，中途離開才回句子頁 */ FROM=location.hash==='#dp'; window.__drill.begin('lazy',shuf(R.d.ids).map(function(id){ return mk(id); }).filter(Boolean),{again:'dp',title:'今日句型'}); }

/* ---------- 首頁卡片 ---------- */
var OPEN={};
function starred(e){ try{ return JSON.parse(lsGet('vocab.wr.mine')||'[]').some(function(x){ return x.en===e; }); }catch(_){ return false; } }
function row(id,s){
  var it=ver(id,vi(id,s)), r=s.i[id], o=OPEN[id];
  return '<div class="wdpi'+(r&&r[4]===T()?(r[3]?' y':' n'):'')+'"><div class="wdph"><button class="wdpt" data-wdp="map" data-id="'+id+'">'+E(src(it))+' ›</button><span><button data-wdp="say" data-id="'+id+'" aria-label="發音">🔊</button><button data-wdp="star" data-id="'+id+'" aria-label="收進佳句庫">'+(starred(it.e)?'★':'☆')+'</button></span></div>'
    +'<div class="wdpe">'+full(it)+'</div><div class="wdpz">'+E(it.z)+(o?'':' <button class="wdpl in" data-wdp="open" data-id="'+id+'">怎麼用</button>')+'</div>'+(o?useHTML(it)+(it.p&&window.WVD&&WVD.P[it.p]?'<button class="wdpl" data-wdp="pat" data-id="'+id+'">📐 '+E(WVD.P[it.p].n)+'：更多例句 ›</button>':''):'')+'</div>';
}
/* 今日句型頁（#dp）：一次一句，看完才考 */
var AT=0, FROM=false;
function leave(){ var y=FROM&&done(); if(y) FROM=false; return y; }
function go(i){ AT=i; FROM=false; }
function page(){
  var R=todayRec(); keep(R.s); var d=R.d, s=R.s, n=d.ids.length, seen=Object.keys(shownBefore(s)).length; AT=Math.max(0,Math.min(AT,n-1)); var last=AT===n-1;
  return '<div class="wm wdpg"><div class="wmh"><div class="wdphd"><button data-wdp="home" aria-label="回首頁">✕</button><b>今日句型</b><button class="nn" data-wdp="n" aria-label="每天幾句">每天 '+s.n+' 句 ⇄</button></div>'
    +'<div class="wdpd">'+d.ids.map(function(_,i){ return '<button data-wdp="at" data-i="'+i+'" aria-label="第 '+(i+1)+' 句"><i class="'+(i<=AT?'on':'')+'"></i></button>'; }).join('')+'</div><div class="wmbl">第 '+(AT+1)+'／'+n+' 句　・　看過 '+seen+'／'+SEQ.length+'</div></div>'
    +'<section class="wdpcard" id="wdpcard">'+row(d.ids[AT],s)+'</section>'
    +'<div class="wdpf">'+(AT?'<button data-wdp="at" data-i="'+(AT-1)+'">上一句</button>':'')
    +(!last?'<button class="pri" data-wdp="at" data-i="'+(AT+1)+'">下一句</button>':d.ok?'<button data-wdp="quiz">再考一次</button><button class="pri" data-wdp="more">再來 '+s.n+' 句</button>':'<button class="pri" data-wdp="quiz">考這 '+n+' 句</button>')+'</div></div>';
}
function done(){ var d=load().d[T()]; return !!(d&&d.ok); }
/* 作文道場首頁的入口：同一頁 */
function mini(){ var d=done(); return '<button class="wms'+(d?' done':'')+'" style="width:100%;margin:0 0 8px" data-wdp="enter"><span class="wmi">🧩</span><div><b>今日句型</b><small>'+todayRec().d.ids.length+' 句，一句一句看，看完考</small></div>'+(d?'<span class="wmn">✓</span>':'<i>›</i>')+'</button>'; }
function repaint(){ var m=document.getElementById('main'); if(m&&location.hash==='#dp'&&m.querySelector('.wdpg')) m.innerHTML=page(); }
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-wdp]'); if(!b) return; e.stopPropagation(); e.preventDefault();
  var a=b.dataset.wdp, it=b.dataset.id?ver(b.dataset.id,vi(b.dataset.id)):null, s;
  try{ if(window.__say) __say.unlock(); }catch(_){}
  if(a==='at'){ AT=+b.dataset.i; repaint(); window.scrollTo(0,0); }
  else if(a==='home') location.hash='warm';
  else if(a==='enter'){ AT=0; location.hash='dp'; }
  else if(a==='say') say(it.e);
  else if(a==='open'){ OPEN[it.id]=1; repaint(); }
  else if(a==='star'){ var k='vocab.wr.mine', M=[]; try{ M=JSON.parse(lsGet(k)||'[]'); }catch(_){} if(starred(it.e)) M=M.filter(function(x){ return x.en!==it.e; }); else M.unshift({en:it.e,zh:it.z,c:/引言|開頭|第一段/.test(it.pt)?'開頭':/結/.test(it.pt)||it.pt==='收尾'?'結尾':'描述',ts:Date.now()}); lsSet(k,JSON.stringify(M)); toast(starred(it.e)?'⭐ 收進佳句庫':'已從佳句庫拿掉'); repaint(); }
  else if(a==='n'){ var R=todayRec(); s=R.s; s.n=s.n===3?5:s.n===5?2:3; s.nt=Date.now(); var d=R.d; if(d&&!d.ok){ if(d.ids.length>s.n) d.ids=d.ids.slice(0,s.n); else d.ids=d.ids.concat(nextIds(s,s.n-d.ids.length,d.ids)); } save(s); repaint(); }
  else if(a==='more'){ var R2=todayRec(); s=R2.s; var t=R2.d, add=nextIds(s,s.n,t.ids); /* 今天看過的留在紀錄裡，所以往前記一天 */ var y=s.d[T()-1]||(s.d[T()-1]={ids:[],ok:0}); y.ids=(y.ids||[]).concat(t.ids); t.ids=add; t.ok=0; t.x=1; AT=0; save(s); repaint(); window.scrollTo(0,0); }
  else if(a==='quiz') quiz();
  else if(a==='map'){ __wv.open(it.l,'m'); try{ __hub.setTop('write'); }catch(_){} if(location.hash!=='#dict') location.hash='dict'; window.scrollTo(0,0); }
  else if(a==='pat'){ if(__wv.pat) __wv.pat(it.p); }
},true);

window.__wdp={first:function(){ return todayRec().d.ids[0]; },name:function(id){ return src(IT[id]); },page:page,go:go,leave:leave,count:function(){ return todayRec().d.ids.length; },mini:mini,mix:mix,item:item,act:act,result:result,quiz:quiz,done:done,merge:merge,mk:mk,ids:function(){ return SEQ.slice(); },get:function(id){ return IT[id]; },state:load};

var st=document.createElement('style'); st.id='wdpst'; st.textContent=`
.wdpcard{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:14px 16px 16px;box-shadow:var(--shadow);margin-top:12px;scroll-margin-top:70px}
.wdphd{display:flex;align-items:center;gap:8px}.wdphd b{font-size:18px}.wdphd small{margin-left:auto;font-size:12px;color:var(--muted)}
.wdphd button{border:0;background:var(--sunk);color:var(--muted);border-radius:99px;padding:7px 11px;font:inherit;font-size:12px}
.wdpi{padding:8px 0 11px;border-bottom:1px solid var(--line)}.wdpi:last-of-type{border-bottom:0}
.wdph{display:flex;align-items:center;justify-content:space-between;gap:8px}.wdph span{display:flex;flex:none}.wdph span button{border:0;background:none;font-size:16px;min-width:36px;min-height:36px;color:var(--gold)}
.wdpt{border:0;background:none;padding:8px 0;font:inherit;font-size:12.5px;font-weight:700;color:var(--pri);text-align:left}
.wdpi.y .wdpt::after{content:' ✓'}.wdpi.n .wdpt::after{content:' 再看一次';color:var(--no)}
.wdpe{font-family:var(--f-en);font-size:18px;line-height:1.55;color:var(--ink)}
.wdpk{font-weight:700;text-decoration:underline;text-decoration-color:var(--gold);text-decoration-thickness:2px;text-underline-offset:4px}
.wdpz{font-size:14px;line-height:1.6;color:var(--muted);margin-top:3px}
.wdpn{font-size:13.5px;line-height:1.6;background:var(--sunk);color:var(--ink);border-radius:12px;padding:8px 11px;margin-top:8px;text-align:left}
.wdpl{border:0;background:none;padding:8px 0 0;font:inherit;font-size:13px;color:var(--pri)}
.wdpl.in{padding:6px 8px;margin:-6px 0;white-space:nowrap}
.wdpf{display:flex;gap:8px;margin-top:4px}.wdpf button{flex:1;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:13px 8px;font:inherit;font-weight:700;font-size:15px}.wdpf .pri{background:var(--pri);border-color:var(--pri);color:#fff}
.wdpg .wmh{padding:12px 14px 13px}.wdpg .wdphd button{background:rgba(255,255,255,.2);color:#fff;min-height:38px}.wdpg .wdphd button:first-child{width:38px;padding:0;font-size:15px}.wdpg .wdphd .nn{margin-left:auto}
.wdpd{display:flex;gap:6px;margin-top:4px}.wdpd button{flex:1;border:0;background:none;padding:10px 0 4px}.wdpd i{display:block;height:7px;border-radius:9px;background:rgba(255,255,255,.3)}.wdpd i.on{background:#ffd166}
.wdpg .wdpcard{min-height:250px;padding:12px 18px 18px}.wdpg .wdpi{border:0}.wdpg .wdpe{font-size:23px;line-height:1.55;margin-top:6px}.wdpg .wdpz{font-size:15.5px;margin-top:10px}.wdpg .wdpf{margin-top:14px}
.wdps{text-align:center;font-size:13px;color:var(--muted);margin:2px 0 8px}
.dqopts.wdpo{grid-template-columns:1fr}.wdpbl{display:inline-block;min-width:6em;max-width:100%;box-sizing:border-box}
.wdpb{min-height:4.6em}.wdpc{display:inline-block;width:2px;height:1.1em;background:var(--pri);vertical-align:-.2em}
.dqcard:has(.wdps) .whtrw{display:none}
.wdpa{text-align:left}.wdpr{text-align:left;padding:10px 0;border-bottom:1px solid var(--line)}.wdpr .wdpe{font-size:16px}.wdpr small{font-size:13px;color:var(--muted)}
.wmx{margin-top:22px;border-top:1px solid var(--line)}.wmx>summary{list-style:none;cursor:pointer;padding:14px 2px;font-size:14px;font-weight:700;color:var(--muted);display:flex;justify-content:space-between}.wmx>summary::-webkit-details-marker{display:none}.wmx>summary::after{content:'⌄'}.wmx[open]>summary::after{content:'⌃'}
`; document.head.appendChild(st);
}catch(e){ console.error('wdp',e); }
})();
