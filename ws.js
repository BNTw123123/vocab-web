/* ===== ws.js 12-22：字典搜尋（比對、排序、結果畫面、最近搜尋） =====
   由 wr.js 載入。index.html 的 viewDict 在有輸入字時改呼叫 __ws.render(q,scope,els)；這個檔沒載到時會走原本的 dictSearch。
   只管「字典 → 單字／片語」上面那個搜尋框（#dq）。最近搜尋存 vocab.sq.<pid>＝[[文字,時間,次數],…]，合併帳號時由 wac.js 一起併。 */
(function(){
'use strict';
try{
var E=function(x){ return esc(String(x==null?'':x)); };

/* ---------- 正規化：簡體、異體字、全形、標點 ---------- */
var ST='㓰劃㳽瀰䌽綵䙓襬䩄靦万萬与與专專业業丛叢东東丝絲丢丟两兩严嚴丧喪个個丰豐临臨丽麗举舉么麼义義乌烏乐樂乔喬习習乡鄉书書买買乱亂争爭亏虧云雲亘亙亚亞产產亩畝亲親亵褻亿億仅僅仆僕从從仑侖仓倉仪儀们們价價优優会會伞傘伟偉传傳伤傷伦倫体體余餘侠俠侣侶侥僥侦偵侧側侨僑侭儘俨儼俩倆俭儉债債倾傾偻僂偿償傧儐储儲儿兒兑兌党黨兰蘭关關兴興兹茲养養兽獸内內冈岡册冊写寫军軍农農冯馮冲衝决決况況冻凍净淨凄悽凉涼减減凑湊凛凜几幾凤鳳凭憑凯凱击擊凿鑿刍芻刘劉则則刚剛创創删刪别別刹剎刽劊剂劑剑劍剥剝剧劇劝勸办辦务務动動励勵劲勁劳勞势勢勋勳匀勻匮匱区區医醫华華协協单單卖賣卢盧卤滷卧臥卫衛却卻厂廠厅廳历歷厉厲压壓厌厭厕廁厢廂厦廈厨廚厩廄县縣参參双雙发發变變叙敘叠疊叶葉号號叹嘆叽嘰吓嚇吕呂吗嗎吨噸听聽呐吶呕嘔员員呛嗆呜嗚咏詠咙嚨咨諮咸鹹响響哑啞哒噠哔嗶哗譁哝噥哟喲唠嘮唤喚啧嘖啬嗇啭囀啮齧啰囉啸嘯喷噴嘘噓嘱囑噜嚕嚣囂团團园園囱囪围圍囵圇国國图圖圆圓圣聖场場坏壞块塊坚堅坛壇坝壩坞塢坟墳坠墜垄壟垒壘垦墾垩堊垫墊埚堝堕墮墙牆壮壯声聲壳殼壶壺处處备備复復够夠头頭夹夾夺奪奋奮奖獎奥奧妆妝妇婦妈媽妩嫵娅婭娆嬈娇嬌娱娛娴嫻婴嬰婵嬋孙孫学學孪孿宁寧宝寶实實宠寵审審宪憲宫宮宽寬宾賓寝寢对對寻尋导導寿壽将將尔爾尘塵尝嘗尴尷尸屍尽盡层層屉屜届屆属屬屡屢屿嶼岁歲岖嶇岗崗岛島岭嶺岳嶽岿巋峡峽崭嶄巅巔巩鞏币幣帅帥师師帏幃帐帳帘簾帜幟带帶帧幀帮幫帼幗并並广廣庄莊庆慶庐廬库庫应應庙廟庞龐废廢开開异異弃棄张張弥彌弯彎弹彈强強归歸当當录錄彻徹径徑徕徠忆憶忏懺忧憂怀懷态態怂慫怅悵怜憐总總恋戀恒恆恳懇恶惡恸慟恺愷恼惱悦悅悬懸悯憫惊驚惧懼惨慘惩懲惫憊惬愜惭慚惮憚惯慣愠慍愤憤愿願慑懾懒懶戏戲战戰户戶扑撲执執扩擴扫掃扬揚扰擾抚撫抛拋抡掄抢搶护護报報担擔拟擬拢攏拣揀拥擁拦攔拧擰拨撥择擇挂掛挚摯挛攣挝撾挠撓挡擋挣掙挤擠挥揮捞撈损損捡撿换換捣搗掳擄掴摑掷擲掸撣掺摻揽攬揿撳搀攙搁擱搂摟搅攪携攜摄攝摆擺摇搖摊攤撑撐撵攆敌敵敛斂数數斋齋斩斬断斷无無旧舊时時旷曠昙曇昵暱昼晝显顯晋晉晒曬晓曉晕暈暂暫暧曖术術朴樸机機杀殺杂雜权權杠槓条條来來杨楊极極构構枞樅枢樞枣棗枪槍枫楓枭梟柜櫃柠檸栀梔栅柵标標栈棧栉櫛栋棟栎櫟栏欄树樹栖棲样樣档檔桤榿桥橋桦樺桧檜桨槳桩樁梦夢检檢椭橢楼樓榄欖榈櫚榉櫸槛檻槟檳横橫樱櫻橱櫥橹櫓欢歡欧歐歼殲残殘殡殯殴毆毁毀毂轂毕畢毙斃毡氈气氣氢氫氩氬汇匯汉漢汤湯汹洶沟溝没沒沥瀝沦淪泞濘泪淚泻瀉泼潑泽澤洁潔洒灑洼窪浃浹浅淺浆漿浇澆浊濁测測济濟浏瀏浑渾浓濃涂塗涌湧涛濤涝澇涟漣涡渦涣渙涤滌润潤涨漲涩澀淀澱渊淵渍漬渎瀆渐漸渔漁渗滲温溫湾灣湿溼溃潰溅濺滚滾滞滯满滿滤濾滥濫滨濱滩灘潇瀟潜潛濒瀕灭滅灯燈灵靈灾災灿燦炉爐炖燉点點炼煉炽熾烁爍烂爛烃烴烛燭烟煙烦煩烧燒烩燴烫燙烬燼热熱焕煥焖燜爱愛爷爺牍牘牦犛牵牽牺犧状狀犸獁犹猶狈狽独獨狭狹狮獅狱獄猎獵猕獼猪豬猫貓猬蝟献獻獭獺玛瑪环環现現珐琺琐瑣琼瓊瓮甕电電画畫畅暢畴疇疗療疟瘧疡瘍疮瘡疯瘋疱皰痉痙痒癢痨癆痪瘓痫癇瘘瘻瘪癟瘫癱瘾癮瘿癭癞癩癣癬癫癲皱皺皲皸盏盞盐鹽监監盖蓋盗盜盘盤睁睜睑瞼瞒瞞瞩矚矫矯矶磯矾礬矿礦码碼砖磚砾礫础礎硕碩确確碍礙碛磧碱鹼礼禮祷禱祸禍禄祿禅禪离離秃禿秆稈种種积積称稱秽穢税稅稣穌稳穩穷窮窃竊窍竅窑窯窜竄窝窩窥窺窦竇竖豎竞競笃篤笋筍笔筆笺箋笼籠筑築筛篩筝箏筹籌签籤简簡箩籮箫簫篓簍篮籃篱籬类類粪糞粮糧紧緊纠糾红紅纤纖约約级級纨紈纪紀纫紉纬緯纯純纱紗纲綱纳納纵縱纷紛纸紙纹紋纺紡纽紐线線练練组組绅紳细細织織终終绉縐绊絆绌絀绍紹绎繹经經绐紿绑綁绒絨结結绔絝绕繞绗絎绘繪给給绚絢络絡绝絕绞絞统統绣繡绥綏绦絛继繼绩績绪緒续續绯緋绰綽绳繩维維绵綿绶綬绷繃绸綢绺綹综綜绽綻绿綠缀綴缄緘缅緬缆纜缉緝缎緞缐線缓緩缔締缕縷编編缘緣缚縛缜縝缝縫缟縞缠纏缤繽缨纓缩縮缪繆缬纈缭繚缮繕缴繳网網罗羅罚罰罢罷羁羈羟羥羡羨翘翹耧耬耸聳耻恥聋聾职職联聯聩聵聪聰肃肅肠腸肤膚肮骯肴餚肾腎肿腫胀脹胁脅胄冑胆膽胜勝胧朧胫脛胶膠脉脈脏髒脐臍脑腦脓膿脚腳脱脫脸臉腊臘腌醃腻膩腼靦腾騰舆輿舰艦舱艙艰艱艳豔艺藝节節芜蕪芦蘆苇葦苍蒼苏蘇苧薴苹蘋范範茎莖茧繭荆荊荐薦荚莢荞蕎荟薈荡蕩荣榮荧熒荨蕁荫蔭药藥莱萊莲蓮莳蒔莴萵获獲莺鶯萝蘿萤螢营營萦縈萧蕭萨薩葱蔥蓝藍蓟薊蓣蕷蔷薔蔼藹藓蘚蘖櫱虏虜虑慮虚虛虫蟲虱蝨虽雖虾蝦虿蠆蚀蝕蚁蟻蚂螞蚕蠶蛊蠱蛎蠣蛮蠻蛰蟄蜕蛻蜗蝸蜡蠟蝇蠅蝉蟬蝎蠍衅釁衔銜补補衬襯袄襖袜襪袭襲装裝裆襠裤褲裥襉褛褸褴襤见見观觀规規觅覓视視览覽觉覺觊覬觎覦触觸誉譽誊謄计計订訂讣訃认認讥譏讦訐讧訌讨討让讓讪訕讫訖讬託训訓议議讯訊记記讲講讳諱讶訝许許讹訛论論讼訟讽諷设設访訪诀訣证證诃訶评評诅詛识識诈詐诉訴诊診诋詆词詞诏詔译譯试試诗詩诘詰诙詼诚誠话話诞誕诡詭询詢诣詣该該详詳诧詫诨諢诫誡诬誣语語误誤诱誘诲誨说說诵誦请請诸諸诺諾读讀诽誹课課诿諉谀諛谁誰调調谄諂谅諒谆諄谈談谊誼谋謀谍諜谎謊谐諧谑謔谓謂谕諭谘諮谚諺谜謎谢謝谣謠谤謗谦謙谨謹谩謾谬謬谱譜谴譴谵譫贝貝贞貞负負贡貢财財责責贤賢败敗账賬货貨质質贩販贪貪贫貧贬貶购購贮貯贯貫贱賤贲賁贴貼贵貴贷貸贸貿费費贺賀贻貽贼賊贾賈贿賄赁賃赂賂赃贓资資赊賒赋賦赌賭赎贖赏賞赐賜赔賠赖賴赘贅赚賺赛賽赝贗赞贊赠贈赡贍赢贏赶趕趋趨跃躍跄蹌践踐跷蹺踌躊踪蹤蹑躡蹒蹣躏躪躯軀车車轧軋轨軌轩軒转轉轭軛轮輪软軟轰轟轳轤轴軸轶軼轻輕载載轿轎较較辅輔辆輛辈輩辉輝辊輥辋輞辍輟辐輻辑輯输輸辖轄辗輾辘轆辙轍辞辭辩辯辫辮边邊辽遼达達迁遷过過迈邁运運还還这這进進远遠违違连連迟遲迹跡适適选選逊遜递遞逻邏遗遺遥遙邓鄧邮郵邻鄰郑鄭酝醞酱醬酿釀醖醞释釋鉴鑑针針钉釘钐釤钓釣钙鈣钚鈈钛鈦钜鉅钝鈍钞鈔钟鍾钠鈉钡鋇钢鋼钥鑰钦欽钨鎢钩鉤钮鈕钯鈀钱錢钳鉗钴鈷钹鈸钻鑽钾鉀铀鈾铁鐵铂鉑铃鈴铄鑠铅鉛铆鉚铎鐸铐銬铙鐃铛鐺铜銅铝鋁铠鎧铣銑铤鋌铬鉻铭銘铰鉸铱銥铲鏟铵銨银銀铸鑄铺鋪链鏈铿鏗销銷锁鎖锂鋰锄鋤锅鍋锆鋯锈鏽锉銼锋鋒锌鋅锐銳锑銻错錯锚錨锡錫锢錮锣鑼锤錘锥錐锦錦锭錠键鍵锯鋸锰錳锲鍥锵鏘锹鍬锺鍾锻鍛镀鍍镁鎂镂鏤镇鎮镉鎘镊鑷镌鐫镍鎳镑鎊镓鎵镖鏢镜鏡镞鏃镣鐐镫鐙镭鐳镯鐲镰鐮镶鑲长長门門闩閂闪閃闭閉问問闯闖闰閏闲閒间間闷悶闸閘闹鬧闺閨闻聞阀閥阁閣阂閡阄鬮阅閱阈閾阉閹阎閻阐闡阑闌阔闊队隊阳陽阴陰阵陣阶階际際陆陸陈陳陕陝陨隕险險随隨隐隱隶隸难難雏雛雳靂雾霧霉黴静靜靥靨鞑韃韦韋韧韌韩韓韵韻页頁顶頂顷頃项項顺順须須顽頑顾顧顿頓颁頒颂頌预預颅顱领領颇頗颈頸颊頰颌頜颏頦频頻颓頹颖穎颗顆题題颚顎颜顏额額颠顛颤顫颦顰颧顴风風飑颮飒颯飓颶飕颼飘飄飞飛饥飢饪飪饭飯饮飲饯餞饰飾饱飽饲飼饵餌饶饒饷餉饺餃饼餅饿餓馀餘馁餒馅餡馆館馈饋馋饞馏餾馐饈馑饉马馬驭馭驯馴驰馳驱驅驳駁驴驢驶駛驹駒驻駐驼駝驽駑驾駕驿驛骂罵骄驕骆駱骇駭骋騁验驗骑騎骗騙骚騷骡騾骤驟髅髏髋髖鬓鬢魇魘鱼魚鱿魷鲁魯鲂魴鲅鮁鲈鱸鲍鮑鲎鱟鲑鮭鲜鮮鲟鱘鲢鰱鲤鯉鲨鯊鲭鯖鲮鯪鲱鯡鲶鯰鲷鯛鲸鯨鲽鰈鳀鯷鳃鰓鳄鱷鳅鰍鳇鰉鳉鱂鳊鯿鳍鰭鳏鰥鳐鰩鳕鱈鳗鰻鳝鱔鳞鱗鳟鱒鸟鳥鸠鳩鸡雞鸣鳴鸥鷗鸦鴉鸨鴇鸪鴣鸫鶇鸬鸕鸭鴨鸵鴕鸸鴯鸻鴴鸽鴿鸿鴻鹂鸝鹃鵑鹅鵝鹈鵜鹉鵡鹊鵲鹋鶓鹌鵪鹏鵬鹑鶉鹕鶘鹗鶚鹚鷀鹤鶴鹦鸚鹧鷓鹨鷚鹩鷯鹪鷦鹫鷲鹬鷸鹭鷺鹰鷹鹱鸌鹳鸛麦麥麸麩麽麼黄黃鼹鼴齐齊齿齒龄齡龈齦龊齪龌齷龙龍龛龕龟龜𢧐戰𧹒買𧹔賬𪠽噹𪪏廬𫔀鍊𫔭開𫔮閒𫖸願𫗫餬𫗭餵𫜩齧𫫇噁𬞟蘋', FM=new Map();
(function(){ var a=Array.from(ST); for(var i=0;i+1<a.length;i+=2) FM.set(a[i],a[i+1]);
  '臺台污汙汚汙裏裡羣群牀床峯峰綫線佔占喫吃啓啟痴癡曬晒僱雇佈布溫温説說爲為衞衛脱脫強强僞偽鬭鬥祕秘煙菸採采盃杯姐姊耻恥豔艷粧妝鑑鑒嘆歎讚贊託托週周'.replace(/(.)(.)/g,function(_,x,y){ FM.set(x,y); return ''; });
})();
function fold(s){ var o=''; for(var i=0;i<s.length;i++){ var c=s[i]; o+=FM.get(c)||c; } return o; }
var ZH=/[\u3400-\u9fff]/;
function norm(q){
  q=String(q||''); try{ q=q.normalize('NFKC'); }catch(_){}
  q=q.toLowerCase().replace(/[\u3105-\u312f\u02c7\u02ca\u02cb\u02d9]/g,'').replace(/[’‘`]/g,"'").replace(/[“”"「」『』.,!?;:，。！？；：、()（）…]/g,' ').replace(/\s+/g,' ').trim();
  if(ZH.test(q)&&/[a-z]{2}/.test(q)){ var en=q.replace(/[^a-z' -]/g,' ').replace(/\s+/g,' ').trim(); if(en) q=en; }
  if(ZH.test(q)) q=fold(q.replace(/\s+/g,''));
  return q;
}
var sq=function(s){ return s.replace(/[\s'-]/g,''); };

/* ---------- 索引（第一次用到才建） ---------- */
var IX=null;
function core(s){ return s.length>1?s.replace(/^(使|令人|使人|感到|覺得|被)(?=..)/,'').replace(/(的|地|了|著)$/,''):s; }
function parts(s){ return fold(s).replace(/[（(〔\[][^）)〕\]]*[）)〕\]]/g,'').split(/[，,、；;／\/\s]+/).filter(function(x){ return ZH.test(x); }); }
function build(){
  if(IX) return IX;
  var W=[], F=new Map();
  function addF(k,x){ k=k.toLowerCase(); var a=F.get(k); if(a) a.push(x); else F.set(k,[x]); }
  D.words.forEach(function(w){
    if(!(w.zh&&w.zh.length)&&!(w.tw&&w.tw.length)) return;
    var x={l:w.l, s:sq(w.l), w:w, np:w.np||0, lv:lvn(w), z:[], pr:!!w.pr};
    (w.zh||[]).forEach(function(p,pi){ p[1].forEach(function(t,ti){ parts(t).forEach(function(g){ x.z.push([g,core(g),ti+pi*.3,pi,ti]); }); }); });
    (w.ps||[]).forEach(function(t,ti){ if(/^[a-z]+\.\s/.test(t)) parts(t.replace(/^[a-z]+\.\s*/,'')).forEach(function(g){ x.z.push([g,core(g),Math.min(ti,2),-1,ti]); }); });
    if(!x.z.length) (w.tw||[]).forEach(function(p,pi){ parts(p[1]||'').forEach(function(g,gi){ x.z.push([g,core(g),gi+pi,-2,gi]); }); });
    W.push(x); (w.f||[]).forEach(function(f){ addF(f,x); });
  });
  EXT.forEach(function(e){ if(D.byL.has(e.l)&&okWord(D.byL.get(e.l))) return;
    var x={l:e.l, s:sq(e.l), e:e, np:0, lv:7+(e.tier||1), z:[]}; parts(e.zh.replace(/(^|；)\s*[a-z]+\.\s*/g,'$1')).forEach(function(g,i){ x.z.push([g,core(g),i,-2,i]); }); W.push(x); });
  var byL=new Map(); W.forEach(function(x){ if(!byL.has(x.l)) byL.set(x.l,x); });
  var P=(D.ph||[]).map(function(p,i){ return {i:i, p:p, t:toks(p.p), z:parts(p.zh).map(function(g){ return [g,core(g)]; })}; });
  return IX={W:W,F:F,P:P,byL:byL};
}
function vis(x){ return x.pr?false:(x.w?visW(x.w):extOK(x.e)); }
function toks(s){ return s.toLowerCase().replace(/\.\.\./g,' ').split(/[^a-z']+/).filter(function(t){ return t&&!/^(one's|oneself|sb|sth|someone|something)$/.test(t); }); }
function lem(t){ if(D.formL.has(t)) return D.formL.get(t); if(D.byL.has(t)) return t; var c=deinflect(t); for(var i=0;i<c.length;i++) if(D.byL.has(c[i])) return c[i]; return t; }

/* 錯字距離（含相鄰字母對調），超過 max 就停 */
function dist(a,b,max){
  var n=a.length,m=b.length; if(Math.abs(n-m)>max) return 9;
  var p2=null,p=[],c,i,j; for(j=0;j<=m;j++) p[j]=j;
  for(i=1;i<=n;i++){ c=[i]; var best=i;
    for(j=1;j<=m;j++){ var k=a.charCodeAt(i-1)===b.charCodeAt(j-1)?0:1, v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+k);
      if(p2&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) v=Math.min(v,p2[j-2]+1); c[j]=v; if(v<best) best=v; }
    if(best>max) return 9; p2=p; p=c; }
  return p[m];
}
function fuzzy(q,skip,n){
  var s=sq(q), L=s.length; if(L<4) return [];
  var max=L>=7?2:1, out=[];
  IX.W.forEach(function(x){ if(skip.has(x)||!vis(x)||x.l.length<3) return;
    var d=dist(s,x.s,max); if(d>max&&L>=5&&x.s.length>L){ d=dist(s,x.s.slice(0,L),1); d=d<=1?d+.8:9; }
    if(d>max) return;
    if(d>=2&&x.s[0]!==s[0]) return;
    var pre=0; while(pre<L&&s[pre]===x.s[pre]) pre++;
    out.push([-d*30+pre*2+Math.min(x.np,25)*.6-x.lv*1.5-(x.s[0]!==s[0]?12:0)+(x.s[x.s.length-1]===s[L-1]?3:0),x,d]); });
  out.sort(function(a,b){ return b[0]-a[0]; });
  if(out.length){ var bd=Math.min.apply(null,out.map(function(o){ return o[2]; })); out=out.filter(function(o){ return o[2]<=bd+.9; }); }
  return out.slice(0,n).map(function(o){ return o[1]; });
}

/* 中文相近說法：同一行互相找得到 */
var SYN='開心 高興 快樂 愉快 喜悅|難過 傷心 悲傷 悲哀 憂傷|生氣 憤怒 發怒 惱怒|害怕 恐懼 懼怕 畏懼|擔心 憂慮 焦慮 擔憂|驚訝 吃驚 驚奇 驚人|累 疲倦 疲勞 疲憊|漂亮 美麗 好看|醜 醜陋 難看|厲害 傑出 優秀 出色 卓越|聰明 聰穎 機智 明智|笨 愚蠢 愚笨|努力 勤奮 勤勞 用功|懶 懶惰 懶散|便宜 廉價|貴 昂貴 高價|放棄 拋棄 遺棄|幫忙 幫助 協助 援助|增加 增長 提高 上升|減少 降低 減低 下降|改善 改進 提升 增進|變成 成為 轉變|改變 變化 轉變 更改|開始 著手 起始|結束 終止 完成 終結|停止 中止 終止|繼續 持續 延續|重要 重大 關鍵|必要 必須 必需|嚴重 嚴肅 重大|簡單 容易 簡易|困難 艱難 艱鉅|危險 風險 危害|安全 保險 平安|保護 防護 維護 保衛|破壞 毀壞 摧毀 損壞|影響 作用 效果|原因 理由 緣故|結果 後果 成果|造成 導致 引起|避免 防止 預防|禁止 阻止 制止|允許 准許 許可|同意 贊成 贊同|反對 抗議 反抗|拒絕 回絕 謝絕|接受 接納 採納|認為 相信 覺得|懷疑 疑惑 質疑|知道 瞭解 了解 明白 理解|記得 記住 記憶|忘記 遺忘|說 講 談 告訴|看 觀看 注視 看見|聽 傾聽 聆聽|走 行走 步行|跑 跑步 奔跑|買 購買|賣 出售 銷售|給 給予 提供 供給|得到 獲得 取得|失去 喪失 遺失|找 尋找 尋求 搜尋|發現 發覺 找到|選擇 挑選 選取|決定 決心 決策|計畫 計劃 規劃 方案|目標 目的 宗旨|機會 時機 良機|問題 難題 困難|解決 處理 解答|方法 方式 辦法 手段|能力 才能 本領|工作 職業 職務|公司 企業 商行|老闆 雇主 上司|員工 雇員 職員|錢 金錢 貨幣 資金|有錢 富有 富裕|貧窮 窮困 貧困|小孩 兒童 孩子|老人 年長 老年|朋友 友人 夥伴 同伴|敵人 對手 仇敵|老師 教師|醫生 醫師|生病 疾病 患病|健康 健全|死 死亡 去世|環境 周圍 四周|汙染 弄髒|天氣 氣候|電腦 計算機|手機 行動電話 電話|網路 網絡 網狀物|軟體 軟件|影片 錄影 電影|照片 相片 攝影|旅行 旅遊 旅程|觀光 遊覽 旅遊|習慣 習性 慣例|傳統 慣例 習俗|文化 文明|現代 當代 近代|古代 古老 古董|快 快速 迅速 急速|慢 緩慢|大 巨大 龐大|小 微小 渺小|很多 許多 大量|很少 稀少 罕見|全部 所有 整個 完全|有名 著名 出名 知名|奇怪 古怪 奇特 怪異|普通 平常 一般 普遍|特別 特殊 獨特|明顯 顯著 清楚|可能 或許 大概|突然 忽然 意外|立刻 馬上 立即|最後 最終 終於|通常 經常 時常|偶爾 有時|有趣 好玩 趣味|無聊 乏味 沉悶 枯燥|安靜 寂靜 寧靜|吵 吵鬧 喧鬧 噪音|乾淨 清潔 潔淨|髒 骯髒|勇敢 英勇|誠實 正直 真誠|驕傲 自豪 傲慢|謙虛 謙遜|自私 利己|慷慨 大方|有禮貌 禮貌 客氣|友善 友好 親切|殘忍 殘酷|孤單 孤獨 寂寞|緊張 焦慮 不安|放鬆 輕鬆 鬆弛|尊敬 尊重 敬重|羨慕 嫉妒 妒忌|批評 指責 責備|稱讚 讚美 表揚|鼓勵 激勵 鼓舞|道歉 認錯 歉意|感謝 感激 感恩|比較 對比 對照|證明 證實 證據|研究 調查 探討|實驗 試驗|發明 創造|科技 技術 工藝|政府 政治 當局|法律 法規 規則|犯罪 罪行 罪犯|小偷 竊賊 偷竊|戰爭 戰鬥|和平 和睦|合作 協力 配合|競爭 比賽 競賽|成功 成就 勝利|失敗 挫敗|贏 獲勝 勝利|輸 失敗 敗北|餓 飢餓|胖 肥胖|瘦 苗條|冷 寒冷|熱 炎熱';
var SM=null;
window.__wsSyn=SYN;
function syn(q){ if(!SM){ SM=new Map(); fold(SYN).split('|').forEach(function(r){ var a=r.split(' '); a.forEach(function(x){ var s=SM.get(x)||[]; a.forEach(function(y){ if(y!==x&&s.indexOf(y)<0) s.push(y); }); SM.set(x,s); }); }); } return SM.get(q)||SM.get(core(q))||[]; }

/* 中文：一個字義跟查詢有多合 */
function zscore(g,q,qc){
  if(g[0]===q) return 103; if(g[1]===qc) return /^[使令被]/.test(g[0])?88:100;
  var a=g[0], d=a.length-qc.length; if(d<=0||a.indexOf(qc)<0) return 0;
  var one=qc.length===1?22:0;
  if(a.indexOf(qc)===0||a.lastIndexOf(qc)===a.length-qc.length) return Math.max(36,62-d*5)-one;
  return Math.max(14,40-d*3)-one;
}
function zhWords(q,min){
  var qc=core(q), out=[];
  IX.W.forEach(function(x){ var b=0,at=null; for(var i=0;i<x.z.length;i++){ var g=x.z[i], s=zscore(g,q,qc); if(!s) continue; s-=Math.min(g[2],4)*6; if(s>b){ b=s; at=g; } }
    if(b<=0||(min&&b<min)) return; if(!vis(x)&&!(x.pr&&at[0]===q&&!FUNKY(x))) return;
    out.push({x:x,at:at,ex:zscore(at,q,qc)>=80,sc:b+Math.min(x.np,25)*.7-Math.min(x.lv,7)-(x.e?14:0)}); });
  out.sort(function(a,b){ return b.sc-a.sc; }); return out;
}
function FUNKY(x){ return x.l.length<3; }
function zhPhr(q){ var qc=core(q), out=[]; IX.P.forEach(function(p){ var b=0; p.z.forEach(function(g,i){ var s=zscore(g,q,qc)-Math.min(i,4); if(s>b) b=s; }); if(b>12) out.push([b+Math.min(p.p.np||0,20)*.3,p.i]); }); out.sort(function(a,b){ return b[0]-a[0]; }); return out; }

/* 英文片語：照順序比對，變化形、錯字、打到一半都算 */
function enPhr(q){
  var t=toks(q), L=t.map(lem), out=[]; if(!t.length) return out; var one=t.length===1;
  IX.P.forEach(function(p){ var j=0, sc=0, P=p.t;
    for(var i=0;i<t.length;i++){ var hit=0;
      for(var k=j;k<P.length;k++){ if(P[k]===t[i]) hit=10; else if(P[k]===L[i]||lem(P[k])===L[i]) hit=9; else if(i===t.length-1&&t[i].length>=(one?3:1)&&P[k].indexOf(t[i])===0) hit=one?3:7; else if(!one&&t[i].length>=4&&dist(t[i],P[k],1)<=1) hit=5; if(hit){ sc+=hit-(k-j)*.6; j=k+1; break; } }
      if(!hit){ sc=0; break; } }
    if(!sc&&!one&&P.length>1&&t.length>P.length){ j=0; for(i=0;i<t.length&&j<P.length;i++) if(P[j]===t[i]||P[j]===L[i]) j++; if(j===P.length&&P.some(function(w){ return !FUNC_SKIP.has(w); })) sc=6*P.length; }
    if(sc>0) out.push([sc/Math.max(1,one?1:t.length)-(P.length-t.length)*.3+Math.min(p.p.np||0,30)*.05,p.i]); });
  out.sort(function(a,b){ return b[0]-a[0]; }); return out;
}

function search(q){
  q=norm(q); build(); var r={q:q,zh:ZH.test(q),words:[],inside:[],near:[],split:[],ph:[],morph:[],exact:false,mexact:false,secs:[],notes:[]};
  if(!q) return r;
  var seen=new Set();
  if(r.zh){
    var hits=zhWords(q); 
    if(!hits.length){ var q2=q.replace(/^(很|非常|十分|超|好|最)(?=..)/,''); if(q2!==q) hits=zhWords(q2); }
    r.words=hits; r.exact=!!(hits[0]&&hits[0].ex); hits.forEach(function(h){ seen.add(h.x); });
    var nEx=hits.filter(function(h){ return h.ex; }).length;
    r.ph=zhPhr(q).map(function(x){ return x[1]; });
    if(nEx<6){ var N=new Map(); syn(q).forEach(function(y,yi){ zhWords(y,85).slice(0,8).forEach(function(h){ if(seen.has(h.x)||N.has(h.x)) return; h.sc-=yi*4; N.set(h.x,h); }); zhPhr(y).forEach(function(p){ if(p[0]>=95&&r.ph.indexOf(p[1])<0) r.ph.push(p[1]); }); }); r.near=Array.from(N.values()).sort(function(a,b){ return b.sc-a.sc; }).slice(0,12); }
    /* 整句找不到：拆成兩個字一組再找 */
    if(!hits.length&&!r.near.length&&q.length>=3){ var S=new Map(); for(var i=0;i+2<=q.length;i++) zhWords(q.slice(i,i+2),85).slice(0,5).forEach(function(h){ if(!S.has(h.x)) S.set(h.x,h); }); r.split=Array.from(S.values()).slice(0,12); }
    r.secs=SEC.byType.M.filter(function(s){ return fold(s.label).indexOf(core(q))>=0&&(q.length>1||s.label.length<=2); }).sort(function(a,b){ return a.label.length-b.label.length||b.imp-a.imp; });
  } else {
    var s=sq(q), multi=q.indexOf(' ')>=0, A=[], B=[];
    var forms=new Set(IX.F.get(q)||[]);
    if(!multi&&!forms.size&&!IX.byL.has(q)&&D.formL.has(q)&&IX.byL.has(D.formL.get(q))) forms.add(IX.byL.get(D.formL.get(q)));
    var isB=IX.byL.get(q);
    if(!multi&&!forms.size&&!(isB&&isB.w)){ var c=deinflect(q); for(var k=0;k<c.length;k++){ var y=IX.byL.get(c[k]); if(y&&!y.pr){ forms.add(y); break; } } }
    IX.W.forEach(function(x){ var sc=0, kind='';
      if(x.l===q||x.s===s){ sc=1000; kind='ex'; } else if(forms.has(x)){ sc=x.pr?0:900; kind='form'; }
      else if(!vis(x)) return;
      else if(x.s.indexOf(s)===0) sc=300; else if(s.length>=3&&x.s.indexOf(s)>0) sc=100; else return;
      if(!sc) return;
      var h={x:x,kind:kind,ex:!!kind,sc:sc+Math.min(x.np,25)-x.lv*4-(x.l.length-q.length)*.8};
      if(sc>=300) A.push(h); else B.push(h); });
    var bs=function(a,b){ return b.sc-a.sc; }; A.sort(bs); B.sort(bs); r.words=A; r.inside=B; r.exact=!!(A[0]&&A[0].ex);
    A.concat(B).forEach(function(h){ seen.add(h.x); });
    r.ph=enPhr(q).map(function(x){ return x[1]; });
    if(!r.exact&&A.length<4&&!(multi&&r.ph.length)) r.near=fuzzy(q,seen,A.length?4:8).map(function(x){ return {x:x}; });
    if(multi&&!r.exact){ var U=new Set(); toks(q).forEach(function(t){ if(FUNC_SKIP.has(t)) return; var x=IX.byL.get(lem(t))||IX.byL.get(t)||fuzzy(t,U,1)[0]; if(x&&!x.pr) U.add(x); }); r.split=Array.from(U).slice(0,12).map(function(x){ return {x:x}; }); r.near=r.split.length?[]:r.near; }
  }
  r.morph=q.indexOf(' ')>=0?[]:morphSearch(q); r.mexact=!r.zh&&r.morph.some(isMx); 
  function isMx(m){ var mo=D.morph[m.k]; if(!mo) return false; return r.zh?mo.zh.split(/[、；;，,]/).some(function(z){ return fold(z)===q; }):mo.v.indexOf(q)>=0; }
  r.mx=r.morph.filter(isMx); if(!r.mx.length) r.mx=r.exact||r.zh?[]:r.morph.slice(0,3);
  (D.ng||[]).forEach(function(g,i){ var it=g.i.filter(function(t){ var a=String(t[0]||'').toLowerCase(); return r.zh?fold(String(t[1]||'')).indexOf(q)>=0||fold(a).indexOf(q)>=0:(q.length>=3&&new RegExp('(^|[^a-z])'+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(a)); }); if(it.length||fold(g.t.toLowerCase()).indexOf(q)>=0&&q.length>1) r.notes.push([i,it]); });
  return r;
}

/* ---------- 畫面 ---------- */
var OPEN={}, LASTQ='';
function mk(w,q){ var l=w.toLowerCase(), i=l.indexOf(q); return i<0?E(w):E(w.slice(0,i))+'<b class="sq-m">'+E(w.slice(i,i+q.length))+'</b>'+E(w.slice(i+q.length)); }
function mkz(t,q){ var qc=core(q), i=fold(t).indexOf(qc); return i<0?E(t):E(t.slice(0,i))+'<b class="sq-m">'+E(t.slice(i,i+qc.length))+'</b>'+E(t.slice(i+qc.length)); }
function gloss(h,q,zh){
  var x=h.x, w=x.w; if(!w) return zh?mkz(x.e.zh,q):E(x.e.zh);
  if(!zh||!h.at) return E(w.gl||zhOne(w));
  if(h.at[3]>=0){ var p=w.zh[h.at[3]], t=p[1][h.at[4]], rest=p[1].filter(function(y){ return y!==t; }); return E(p[0])+' '+mkz([t].concat(rest).join('、'),q)+(w.zh.length>1?E('；'+w.zh.filter(function(y){ return y!==p; }).map(function(y){ return y[0]+' '+y[1].slice(0,2).join('、'); }).join('；')):''); }
  if(h.at[3]===-1) return mkz(w.ps[h.at[4]],q)+E('；'+(w.gl||''));
  return mkz(w.gl||zhOne(w),q);
}
function row(h,r,big){
  var x=h.x, w=x.w, l=x.l, kk=w?(w.kk?w.kk[0]:''):x.e.kk, name=w?w.w:l;
  var tag=w?(x.pr?'專有名詞':lvLabel(w)):(x.e.tier>=3?'冷僻':'7000 外');
  var why=h.kind==='form'&&l!==r.q?'<span class="sq-f">'+E(r.q)+' 是它的變化形</span>':'';
  return '<div class="sq-r'+(big?' sq-big':'')+'"><button class="wrow" data-w="'+E(l)+'"><span class="dot s'+status(l)+'"></span><span class="wmain"><span class="wtop"><span class="wword">'+(r.zh||h.kind||big?E(name):mk(name,r.q))+'</span><span class="wkk">'+(kk?'['+E(kk)+']':'')+'</span></span><span class="wgloss">'+gloss(h,r.q,r.zh)+'</span>'+why+'</span><span class="wmeta"><span class="lv">'+E(tag)+'</span>'+(w&&w.np?'<i class="kao">考 '+w.np+'</i>':'')+'</span></button>'+(big?'<button class="sq-sp" data-sq-say="'+E(name)+'" aria-label="發音">'+ICON.speak+'</button>':'')+'</div>';
}
function more(id,n,tot){ return tot>n?'<button class="sq-more" data-sq-more="'+id+'">再看 '+(tot-n)+' 個</button>':''; }
function rows(id,L,r,n){ if(!L.length) return ''; if(OPEN[id]) n=OPEN[id]; return '<div class="wlist">'+L.slice(0,n).map(function(h){ return row(h,r,h.ex&&!r.zh); }).join('')+more(id,n,L.length)+'</div>'; }
function phr(id,L,n){ if(!L.length) return ''; if(OPEN[id]) n=OPEN[id]; return '<div class="plist">'+L.slice(0,n).map(phRow).join('')+more(id,n,L.length)+'</div>'; }
function sec(t){ return '<div class="sec">'+t+'</div>'; }
function mor(L){ return L.length?sec('字根・字首・字尾')+'<div class="mtags">'+L.map(morphTag).join('')+'</div>':''; }
function notes(L,n,r){ return L.slice(0,n).map(function(a){ var g=D.ng[a[0]], it=a[1].length?a[1]:g.i; return '<div class="ngcard"><h4>'+E(g.t)+'<small>'+E(g.s)+'</small></h4>'+it.slice(0,4).map(ngItemHTML).join('')+(it.length>4?'<small class="muted">還有 '+(it.length-4)+' 條</small>':'')+'</div>'; }).join(''); }
var SC=[['all','全部'],['W','單字'],['PH','片語'],['R','字根'],['P','字首'],['S','字尾'],['M','意思'],['NT','筆記']];
function all(r){
  var h='';
  if(r.mexact&&!r.exact) h+=mor(r.mx.slice(0,4));
  var mw=!r.zh&&r.q.indexOf(' ')>0, ph=r.ph.length?sec('片語')+phr('p',r.ph,5):''; if(mw) h+=ph;
  h+=rows('w',r.words,r,r.zh?8:10);
  var ne=r.near.length?sec(r.zh?'意思相近':(r.words.length?'拼字接近的字':'你是不是要找'))+rows('n',r.near,r,8):'';
  if(!r.words.length) h+=ne;
  if(!mw) h+=ph;
  if(r.split.length) h+=sec('拆開來看')+rows('s',r.split,r,12);
  if(r.words.length) h+=ne;
  if(!(r.mexact&&!r.exact)) h+=mor(r.mx.slice(0,4));
  if(r.inside.length) h+=sec('字裡面有 '+E(r.q))+rows('i',r.inside,r,6);
  if(r.secs.length) h+=sec('同意思的字組')+r.secs.slice(0,3).map(function(s){ return secBlock(s,8); }).join('');
  if(r.notes.length) h+=sec('筆記')+notes(r.notes,3,r);
  return h;
}
function scoped(r,k){
  if(k==='all') return all(r);
  if(k==='W'){ var h=rows('w',r.words,r,40); if(r.near.length) h+=sec(r.zh?'意思相近':'拼字接近的字')+rows('n',r.near,r,8); if(r.inside.length) h+=sec('字裡面有 '+E(r.q))+rows('i',r.inside,r,20); if(r.split.length) h+=sec('拆開來看')+rows('s',r.split,r,12); return h; }
  if(k==='PH') return phr('p',r.ph,40);
  if(k==='NT') return notes(r.notes,20,r);
  if(k==='M'&&r.zh) return r.secs.slice(0,20).map(function(s){ return secBlock(s,12); }).join('');
  return scopedHTML(r.q,k);
}
function has(r,k){
  if(k==='all') return true; if(k==='W') return !!(r.words.length||r.near.length||r.inside.length); if(k==='PH') return !!r.ph.length; if(k==='NT') return !!r.notes.length; if(k==='M'&&r.zh) return !!r.secs.length;
  return !!scopedHTML(r.q,k);
}
function render(raw,els){
  var r=search(raw), k=DV.scope||'all';
  if(r.q!==LASTQ){ OPEN={}; LASTQ=r.q; }
  if(!r.q){ els.tools.innerHTML=''; els.body.innerHTML=''; return r; }
  var avail=SC.filter(function(s){ return s[0]===k||has(r,s[0]); });
  els.tools.innerHTML='<div class="chiprow scope">'+avail.map(function(s){ return '<button class="chip '+(k===s[0]?'on':'')+'" data-scope="'+s[0]+'">'+s[1]+'</button>'; }).join('')+'</div>';
  var h=scoped(r,k);
  if(!h&&k!=='all'){ var nm=SC.filter(function(s){ return s[0]===k; })[0][1]; var a=all(r); if(a) h='<div class="muted sq-no">'+nm+'裡沒有「'+E(raw.trim())+'」，其他地方有：</div>'+a; }
  els.body.innerHTML=h||'<div class="sq-empty"><b>找不到「'+E(raw.trim())+'」</b><span>'+(r.zh?'換個短一點的說法，或直接查英文':'只打前幾個字母，或改用中文查')+'</span></div>';
  els.body.classList.add('sq-body');
  return r;
}

/* ---------- 最近搜尋 ---------- */
function key(){ return currentProfile?'vocab.sq.'+currentProfile.id:null; }
function rec(){ try{ var v=JSON.parse(lsGet(key())||'[]'); return Array.isArray(v)?v:[]; }catch(_){ return []; } }
function save(L){ try{ if(key()) lsSet(key(),JSON.stringify(L)); }catch(_){} }
function remember(t){ t=String(t||'').trim().slice(0,40); if(!t) return; var L=rec(), o=L.filter(function(x){ return x[0]===t; })[0]; L=L.filter(function(x){ return x[0]!==t; }); L.unshift([t,Date.now(),(o?o[2]:0)+1]); save(L.slice(0,40)); }
function panel(show){
  var i=document.getElementById('dq'), box=i&&i.closest('.search'); var p=document.getElementById('sq-rec'); if(p) p.remove();
  if(!show||!box||i.value.trim()) return; var L=rec().slice(0,10); if(!L.length) return;
  p=document.createElement('div'); p.id='sq-rec'; p.innerHTML='<div class="sq-rh"><span>最近搜尋</span><button data-sq-clr="1">清除</button></div><div class="sq-rc">'+L.map(function(x){ return '<button data-sq-q="'+E(x[0])+'">'+E(x[0])+'</button>'; }).join('')+'</div>'; box.appendChild(p);
}
function setQ(v,focus){ var i=document.getElementById('dq'); if(!i) return; i.value=v; i.dispatchEvent(new Event('input',{bubbles:true})); btn(); if(focus) i.focus(); else i.blur(); }
function btn(){ var i=document.getElementById('dq'), x=document.getElementById('sq-x'); if(i&&x) x.style.display=i.value?'':'none'; var v=i&&i.closest('.view'); if(v) v.classList.toggle('sq-on',!!i.value.trim()); }
function dress(){
  var i=document.getElementById('dq'); if(!i||i.dataset.sqOn) return; i.dataset.sqOn='1';
  [['autocapitalize','none'],['autocorrect','off'],['autocomplete','off'],['spellcheck','false'],['enterkeyhint','search']].forEach(function(a){ i.setAttribute(a[0],a[1]); });
  var b=i.closest('.search'); b.classList.add('sq-box'); var x=document.createElement('button'); x.id='sq-x'; x.type='button'; x.setAttribute('aria-label','清除'); x.textContent='✕'; b.appendChild(x); btn();
}
var _vd=viewDict; viewDict=function(){ var r=_vd.apply(this,arguments); try{ dress(); }catch(e){ console.error(e); } return r; };

document.addEventListener('focusin',function(e){ if(e.target.id==='dq'){ dress(); panel(true); setTimeout(build,60); } });
document.addEventListener('focusout',function(e){ if(e.target.id==='dq') setTimeout(function(){ if(document.activeElement!==document.getElementById('dq')) panel(false); },150); });
document.addEventListener('input',function(e){ if(e.target.id==='dq'){ btn(); panel(true); if(window.scrollY>0){ var b=e.target.closest('.view'); if(b&&b.getBoundingClientRect().top<-200) window.scrollTo(0,0); } } });
document.addEventListener('keydown',function(e){
  if(e.target.id!=='dq'||e.key!=='Enter'||e.isComposing||e.keyCode===229) return;
  e.preventDefault(); var v=e.target.value; if(!v.trim()) return; var r=search(v); e.target.blur();
  if(!r.zh&&r.exact&&(DV.scope==='all'||DV.scope==='W')){ remember(r.words[0].x.l); openWord(r.words[0].x.l); }
  else if(r.words.length||r.ph.length||r.morph.length) remember(v);
});
/* 按最近搜尋／清除時不要先失焦 */
document.addEventListener('pointerdown',function(e){ if(e.target.closest&&e.target.closest('#sq-rec,#sq-x')) e.preventDefault(); });
document.addEventListener('click',function(e){
  var t=e.target; if(!t.closest) return; var b;
  if((b=t.closest('#sq-x'))){ e.preventDefault(); e.stopPropagation(); setQ('',true); return; }
  if((b=t.closest('[data-sq-q]'))){ e.stopPropagation(); panel(false); setQ(b.dataset.sqQ,false); return; }
  if(t.closest('[data-sq-clr]')){ e.stopPropagation(); save([]); panel(false); return; }
  if((b=t.closest('[data-sq-say]'))){ e.stopPropagation(); try{ if(window.__say) __say.now(b.dataset.sqSay); else speak(b.dataset.sqSay); }catch(_){} return; }
  if((b=t.closest('[data-sq-more]'))){ e.stopPropagation(); var id=b.dataset.sqMore; OPEN[id]=(OPEN[id]||10)+40; var y=window.scrollY; render(DV.q,{tools:$('#dtools'),body:$('#dbody')}); window.scrollTo(0,y); return; }
  /* 從搜尋結果點進去才記，邊打邊出的字不記 */
  if(DV.q.trim()&&(b=t.closest('#dbody [data-w],#dbody [data-p],#dbody [data-s]'))){ var q=norm(DV.q); remember(ZH.test(q)||b.dataset.s?DV.q:b.dataset.p!=null?D.ph[+b.dataset.p].p:b.dataset.w); }
},true);

var st=document.createElement('style');
st.textContent='.search.sq-box{position:relative}.sq-box #dq{padding-right:44px}.sq-box #dq::-webkit-search-cancel-button{-webkit-appearance:none;display:none}'
+'#sq-x{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:36px;height:36px;border:0;background:none;color:var(--muted);font-size:15px}'
+'.sq-on .sq-box{position:sticky;top:8px;z-index:20}.sq-on #angles,.sq-on #dreco{display:none!important}'
+'#sq-rec{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:30;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.14);padding:10px 12px 12px}'
+'.sq-rh{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--muted);font-weight:700}.sq-rh button{border:0;background:none;color:var(--muted);font:inherit;font-weight:500;padding:6px}'
+'.sq-rc{display:flex;flex-wrap:wrap;gap:6px}.sq-rc button{border:1px solid var(--line);background:var(--sunk);color:var(--ink);border-radius:999px;padding:7px 12px;font:inherit;font-size:15px}'
+'.sq-r{display:flex;align-items:stretch;border-bottom:1px solid var(--line)}.sq-r .wrow{flex:1;min-width:0;border-bottom:0}.wlist>.sq-r:last-child{border-bottom:0}'
+'.sq-big .wword{font-size:22px;color:var(--pri)}.sq-big .wgloss{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
+'.sq-sp{flex:none;width:48px;border:0;border-left:1px solid var(--line);background:none;color:var(--pri);display:grid;place-items:center}.sq-sp svg{width:20px;height:20px}'
+'.sq-m{color:var(--pri);font-weight:700}.sq-f{font-size:12px;color:var(--gold)}'
+'.sq-more{width:100%;border:0;border-top:1px solid var(--line);background:none;color:var(--pri);font:inherit;font-size:14px;font-weight:700;padding:12px}'
+'.sq-body>.sec{margin:16px 0 8px}.sq-body>.sec:first-child{margin-top:0}.sq-body>.plist+.wlist{margin-top:12px}.sq-no{margin:0 0 10px}.sq-empty{display:flex;flex-direction:column;gap:4px;padding:28px 12px;text-align:center}.sq-empty span{color:var(--muted);font-size:14px}';
document.head.appendChild(st);

window.__ws={render:render,search:search,norm:norm};
dress();
}catch(e){ console.error('ws.js',e); }
})();
