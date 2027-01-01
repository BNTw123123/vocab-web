/* ===== wuk.js（12-23）：每個字先寫好的「用法・搭配」 =====
   由 /mnt/project-files/src/word-usage/build.py 產生，不要直接改這個檔；改 u/*.txt 再重跑。
   一行一個字：字@介係詞@後面接@常見搭配@提醒；項目用 ; 隔開，句型=中文:後面常接的東西；~ 代表這個字。
   版面由 wr.js 的 cardHTML 呼叫 __wuk.body()；沒寫到的字按 AI 時，結果也用同一種格式（存在 vocab.wu.<字>，開頭是 @@）。 */
(function(){
'use strict';
try{
var RAW="a@@@a few=幾個;a little=一點;once a week=一週一次;half an hour=半小時@子音發音開頭用 a，母音發音開頭用 an：a university, an hour\n\
abandon@~ N for N=為了…放棄:a new job;~ oneself to N=沉溺於:despair@@abandon a plan=放棄計畫;an abandoned house=廢棄的房子;abandon ship=棄船\n\
abandonment@~ of N=…的放棄:the plan\n\
abbey@@@an old abbey=古老的修道院\n\
abbreviate@~ N to N=把…縮寫成:Doctor, Dr.\n\
abbreviation@~ for N=…的縮寫:\"Doctor\";~ of N=…的縮寫:the word\n\
abhor@@@abhor violence=痛恨暴力\n\
abide@~ by N=遵守:the rules, the law@@can't abide=無法忍受\n\
ability@~ in N=在…的能力:English, music@~ to V=做…的能力@the ability to learn=學習能力;to the best of one's ability=盡力;natural ability=天生的能力\n\
able@@be ~ to V=能夠做@@be able to V＝can V；＝ be capable of Ving\n\
abnormal@@it is ~ to V=做…不正常@abnormal behavior=異常行為\n\
aboard@@@climb aboard=登上（車、船）;welcome aboard=歡迎搭乘@aboard a ship，後面不加 on\n\
abolish@@@abolish slavery=廢除奴隸制;abolish the death penalty=廢除死刑\n\
abolition@~ of N=…的廢除:slavery, the death penalty\n\
aboriginal@@@aboriginal culture=原住民文化;aboriginal people=原住民\n\
abort@@@abort a mission=中止任務\n\
abortion@@@have an abortion=墮胎;abortion rights=墮胎權\n\
abound@~ in N=富有、充滿:fish;~ with N=充滿:wildlife@@opportunities abound=機會很多\n\
about@@be ~ to V=正要做@what about=…怎麼樣;how about Ving=做…如何;think about=考慮\n\
above@~ N=在…之上:the clouds, average@@above all=最重要的是;above average=高於平均;the above=上述\n\
abreast@keep ~ of N=跟上:the news, new developments\n\
abroad@@@go abroad=出國;study abroad=留學;travel abroad=出國旅行@副詞，前面不加 to\n\
abrupt@@@an abrupt change=突然的改變;come to an abrupt end=突然結束\n\
absence@~ of N=…的缺乏、不在:evidence;~ from N=缺席…:school;in the ~ of N=在缺少…時、…不在時:proof, the teacher;in sb.'s ~=某人不在時@@leave of absence=休假;a long absence=長期缺席\n\
absent@~ from N=…缺席:school, class@@absent-minded=心不在焉的;be absent without leave=曠職、曠課\n\
absolute@@@absolute power=絕對的權力;an absolute must=絕對必要的事物\n\
absolutely@@@absolutely right=完全正確;absolutely not=絕對不行;absolutely necessary=絕對必要\n\
absorb@~ N from N=從…吸收:the soil;be absorbed in N=全神貫注於:a book, his work;be absorbed by N=被…吸收:the skin@@absorb water=吸水;absorb knowledge=吸收知識\n\
absorbing@@@an absorbing book=引人入勝的書\n\
absorption@~ of N=…的吸收:water, calcium;~ in N=對…的專注:her work\n\
abstract@@@an abstract idea=抽象的概念;abstract art=抽象藝術\n\
abstraction@@@a level of abstraction=抽象程度;mere abstraction=純屬抽象概念\n\
absurd@@it is ~ to V=做…很荒謬@an absurd idea=荒謬的想法\n\
abundance@in ~=大量、豐富;an ~ of N=大量的…:food, wildlife\n\
abundant@~ in N=富含、盛產:natural resources, fish@@abundant evidence=充分的證據;an abundant supply of=充足的…\n\
abundantly@@@abundantly clear=非常清楚;grow abundantly=大量生長\n\
abuse@~ of N=…的濫用:power, drugs@@child abuse=虐待兒童;drug abuse=濫用藥物;abuse one's power=濫用權力\n\
academia@in ~=在學術界\n\
academic@@@academic performance=學業表現;academic achievement=學業成就;an academic year=學年\n\
academically@@@academically successful=學業有成的;do well academically=學業表現好\n\
academy@@@the Academy Awards=奧斯卡金像獎;a military academy=軍校;a police academy=警校\n\
accelerate@@@accelerate the process=加快過程;accelerate growth=加速成長\n\
acceleration@@@rapid acceleration=快速加速\n\
accent@with a(n) … ~=帶著…口音:British, strong@@have a strong accent=口音很重;a foreign accent=外國口音\n\
accept@~ N from sb.=從某人接受:others;~ N as N=接受…為:a fact, a member@~ that S V=接受…的事實@accept an offer=接受提議;accept an invitation=接受邀請;accept responsibility=承擔責任;widely accepted=廣為接受的@accept 主觀接受；receive 客觀收到\n\
acceptable@~ to sb.=某人能接受:parents, both sides@it is ~ to V=做…是可以接受的@socially acceptable=社會能接受;an acceptable level=可接受的程度\n\
acceptance@~ of N=對…的接受:the truth;~ by N=被…接納:his classmates@@gain acceptance=獲得接受;an acceptance speech=得獎感言\n\
access@~ to N=使用、接近…的機會:the Internet, clean water, education@@provide access to=提供…的使用管道;have access to=能使用…;gain access to=取得…的使用權;easy access=容易到達;Internet access=網路連線@動詞 access 及物，直接接受詞：access the data\n\
accessible@~ to N=…能使用、到達的:everyone, wheelchair users;~ by N=搭…可到達:bus, train@@easily accessible=容易到達;make information accessible=讓資訊容易取得\n\
accessory@@@fashion accessories=流行配件\n\
accident@by ~=意外地、不小心;in an ~=在意外中;~ with N=…的意外:a car@@a car accident=車禍;a traffic accident=交通事故;have an accident=發生意外;cause an accident=造成意外;the scene of the accident=事故現場\n\
accidental@@@accidental death=意外死亡;an accidental discovery=意外的發現\n\
accidentally@@@accidentally break=不小心弄壞;accidentally discover=意外發現\n\
acclaim@~ N as N=稱讚…為:it, a masterpiece;be ~ed for N=因…受到讚揚:his work@@win critical acclaim=獲得好評\n\
accommodate@~ N to N=使…配合:the change;~ oneself to N=適應:the new life@@accommodate 500 people=可容納 500 人;accommodate sb.'s needs=配合某人的需求\n\
accommodation@@@provide accommodation=提供住宿;make accommodations for=為…通融\n\
accompaniment@to the ~ of N=在…的伴奏下:the piano\n\
accompany@be accompanied by N=由…陪同；伴隨:his parents, a fever;~ sb. to N=陪某人去:the party;~ sb. on N=用（樂器）為某人伴奏:the piano@@@及物，不加 with\n\
accomplish@@@accomplish a goal=達成目標;accomplish a task=完成任務;mission accomplished=任務完成\n\
accomplished@@@an accomplished pianist=造詣高的鋼琴家\n\
accomplishment@~ in N=在…的成就:art@@a sense of accomplishment=成就感;a great accomplishment=了不起的成就\n\
accord@in ~ with N=與…一致:the rules;of one's own ~=自願地@@reach an accord=達成協議\n\
accordance@in ~ with N=依照:the law, his wishes\n\
accordingly@@@act accordingly=照著行動;plan accordingly=據此計畫\n\
account@~ for N=占（比例）；解釋、是…的原因:half of the sales, his absence;on ~ of N=由於:the weather;~ of N=…的敘述:the event;on no ~=絕不@@take N into account=把…納入考慮;open a bank account=開戶;a social media account=社群帳號;by all accounts=據說;hold sb. to account=追究責任\n\
accountable@~ for N=對…負責:his actions;~ to N=要對…交代:voters@hold sb. accountable for=要某人為…負責\n\
accountant@@@a certified public accountant=會計師（有執照）;hire an accountant=請會計師\n\
accounting@~ for N=說明；佔:the loss, 30%@@an accounting firm=會計師事務所;creative accounting=做假帳;study accounting=讀會計\n\
accumulate@@@accumulate wealth=累積財富;accumulate experience=累積經驗;dust accumulates=灰塵堆積\n\
accumulation@~ of N=…的累積:wealth, knowledge\n\
accuracy@with ~=準確地;~ of N=…的準確度:the report@@improve accuracy=提高準確度\n\
accurate@~ in N/Ving=在…很準確:every detail, predicting the weather@@accurate information=正確的資訊;accurate to within one second=誤差在一秒內\n\
accusation@~ against N=對…的指控:the mayor;~ of N=…的指控:theft@the accusation that S V=…的指控@make an accusation=指控;false accusations=不實指控\n\
accuse@~ sb. of N/Ving=指控某人:theft, lying, cheating@@be accused of=被指控…;falsely accused=遭誣告@accuse 人 of 事；charge 人 with 事\n\
accustom@be accustomed to N/Ving=習慣於:the noise, getting up early;~ oneself to N=使自己習慣:the climate@@grow accustomed to=逐漸習慣…@to 是介係詞，接 Ving；＝ be used to\n\
accustomed@~ to N/Ving=習慣:the cold, getting up early@@become accustomed to=逐漸習慣;get accustomed to=變得習慣@to 是介係詞，後面接 Ving\n\
ache@~ for N=渴望:home@@aches and pains=各種疼痛;my head aches=我頭痛\n\
achievable@@@an achievable goal=可達成的目標\n\
achieve@~ sth. through N=透過…達成:hard work, practice@@achieve a goal=達成目標;achieve success=獲得成功;achieve results=做出成果@及物，後面直接接目標，不加介係詞\n\
achievement@~ in N=在…的成就:science, sports@@a sense of achievement=成就感;academic achievement=學業成就;a great achievement=了不起的成就\n\
acid@@@acid rain=酸雨\n\
acknowledge@~ N as N=承認…是:the best;~ N with N=以…答謝:a smile@~ that S V=承認…;~ Ving=承認做過@acknowledge one's mistake=承認錯誤;be widely acknowledged=廣受公認\n\
acknowledgement@~ of N=對…的承認、感謝:his help;in ~ of N=以表彰:her work\n\
acknowledgment@in ~ of N=以感謝、承認:his help@@receive an acknowledgment=收到回條\n\
acne@@@have acne=長青春痘;severe acne=嚴重痘痘;treat acne=治療青春痘@不可數\n\
acoustic@@@an acoustic guitar=木吉他\n\
acquaint@~ sb. with N=使某人熟悉:the rules;be ~ed with N=認識；熟悉:the facts@@get acquainted=互相認識\n\
acquaintance@~ with N=對…的了解:the subject@@make one's acquaintance=認識某人;a casual acquaintance=點頭之交\n\
acquire@~ N from N=從…取得:books, others@@acquire knowledge=獲得知識;acquire a skill=學會技能;an acquired taste=要慢慢才會喜歡的東西\n\
acquisition@~ of N=…的取得、習得:land, knowledge@@language acquisition=語言習得\n\
acre@~ of N=一英畝的…:land@@acres of=大片的…\n\
acrobatic@@@acrobatic skills=特技技巧;an acrobatic performance=特技表演\n\
across@~ N=橫越；在…對面:the street, the river;~ from N=在…對面:the bank@@come across=偶然遇見;across the country=全國各地\n\
act@~ as N=擔任、充當:a guide, a bridge;~ on N=依…行動:his advice;in the ~ of Ving=正在做…時（被抓到）:stealing@@perform an act=做出行為、表演;act like=表現得像;an act of kindness=善行;put on an act=裝模作樣\n\
action@in ~=運作中@@take action=採取行動;actions speak louder than words=事實勝於雄辯;put a plan into action=把計畫付諸行動\n\
activate@@@activate the alarm=啟動警報;activate an account=啟用帳號;activate the brain=活化大腦\n\
active@~ in N/Ving=積極參與:politics, helping others@@take an active part in=積極參與…;an active volcano=活火山;an active lifestyle=積極的生活方式;stay active=保持活躍\n\
actively@@@actively involved in=積極參與…;actively seek=積極尋求\n\
activism@@@political activism=政治行動;student activism=學生運動\n\
activist@@@an environmental activist=環保人士;a human rights activist=人權運動人士\n\
activity@~ for N=…的活動:children@@outdoor activities=戶外活動;take part in activities=參加活動;physical activity=身體活動;after-school activities=課後活動\n\
actor@@@a famous actor=知名演員;the leading actor=男主角;a voice actor=配音員\n\
actress@@@a famous actress=知名女演員;Best Actress=最佳女主角\n\
actual@in ~ fact=事實上@@the actual cost=實際費用;the actual situation=實際情況\n\
actually@@@not actually=其實不是;what actually happened=實際發生的事\n\
acute@@@acute pain=劇痛;an acute shortage=嚴重短缺;an acute sense of smell=敏銳的嗅覺\n\
ad@~ for N=…的廣告:a new phone@@place an ad=刊登廣告;an online ad=網路廣告\n\
adapt@~ to N/Ving=適應:the new school, living abroad;~ N for N=把…改編給:children, TV;be adapted from N=改編自:a novel@@adapt oneself to=使自己適應…;adapt quickly=很快適應@adapt 適應／改編；adopt 採用／領養\n\
adaptable@~ to N=能適應:new situations\n\
adaptation@~ to N=對…的適應:the environment;~ of N=…的改編:a novel@@a film adaptation=改編電影\n\
adaptive@@@an adaptive ability=適應能力\n\
add@~ N to N=把…加到:the soup, the list;~ to N=增加:the problem, the fun;~ up to N=總計:$100@~ that S V=補充說…@add fuel to the fire=火上加油;in addition to=除了…還有\n\
addict@be addicted to N/Ving=對…上癮:drugs, playing games@@get addicted to=迷上…;a drug addict=毒癮者@to 是介係詞，後面接 Ving\n\
addiction@~ to N=對…上癮:drugs, the Internet@@overcome an addiction=戒除癮頭;smartphone addiction=手機成癮\n\
addictive@@@highly addictive=很容易上癮的;an addictive game=讓人上癮的遊戲\n\
addition@in ~=此外;~ to N=…的新成員、新增:the family, the menu;in ~ to N/Ving=除了…還有:English, teaching@@a new addition=新增之物@in addition to 是「除了…還有」，to 是介係詞\n\
additional@@@additional information=更多資訊;at no additional cost=不另外收費\n\
additionally@@@and additionally=而且@句首，後面加逗號；＝in addition\n\
address@~ N to sb.=把…寄給、對…說:the manager, the class@~ sb. as N=稱呼某人為…@address a problem=處理問題;address an audience=對觀眾演說;an email address=電子郵件地址;home address=住址\n\
adequate@~ for N=足夠、適合…:the job@~ to V=足以做@adequate sleep=充足的睡眠;adequate food=足夠的食物\n\
adequately@@@adequately prepared=準備充分的\n\
adjective@@@an adjective before a noun=名詞前的形容詞\n\
adjoin@@@an adjoining room=相鄰的房間\n\
adjust@~ to N/Ving=適應:the new life, the dark, working at night;~ N to N=調整…以配合:his needs@@adjust the volume=調整音量;adjust oneself to=使自己適應…\n\
adjustable@@@an adjustable chair=可調式椅子\n\
adjustment@~ to N=對…的調整、適應:the plan, school life@@make adjustments=做調整\n\
administer@@@administer a test=舉行測驗;administer medicine=給藥\n\
administration@@@business administration=企業管理;the Trump administration=川普政府;school administration=學校行政\n\
administrative@@@administrative work=行政工作;administrative staff=行政人員\n\
administrator@@@a school administrator=學校行政人員\n\
admirable@@@an admirable quality=令人敬佩的特質\n\
admiral@@@a navy admiral=海軍上將\n\
admiration@~ for N=對…的欽佩:her courage;in ~=欽佩地:watch@@win one's admiration=贏得某人欽佩;be filled with admiration=充滿欽佩\n\
admire@~ sb. for N/Ving=因為…欽佩某人:his courage, being honest@@greatly admire=非常欽佩@後面不能接 that 子句：admire sb. for…\n\
admission@~ to N=…的入學、入場:college, the museum;~ of N=承認…:guilt@@free admission=免費入場;gain admission to=獲准進入…;an admission fee=入場費;an application for admission=入學申請\n\
admit@~ sb. to N=准許某人進入、住院:the school, the hospital;~ to N/Ving=承認:the crime, lying@~ Ving=承認做了;~ that S V=承認…@admit one's mistake=承認錯誤;admit defeat=認輸;be admitted to university=獲大學錄取@過去式 admitted\n\
admonition@~ against N=對…的告誡@@ignore the admonition=不理會告誡\n\
adolescence@in ~=在青春期:change;during ~=在青春期期間:grow fast@@enter adolescence=進入青春期\n\
adolescent@@@adolescent girls=青春期女孩;adolescent behavior=青少年行為\n\
adopt@be ~ed by N=被…採用、收養:a family;~ N as N=採用…當:the official language@@adopt a child=領養孩子;adopt a policy=採行政策;adopt a healthy lifestyle=採取健康的生活方式\n\
adoption@~ of N=…的採用、領養:new technology, a child@@put a child up for adoption=把孩子送養\n\
adore@@adore Ving=非常喜歡做@adore one's children=疼愛孩子@不用進行式\n\
adorn@~ N with N=用…裝飾:the hall, flowers\n\
adrenaline@@@an adrenaline rush=腎上腺素飆升\n\
adult@@@young adults=年輕成人;adult education=成人教育\n\
adulthood@in ~=成年後@@reach adulthood=成年;early adulthood=成年初期\n\
advance@in ~=事先;~s in N=…的進步:medicine, technology;in ~ of N=在…之前:the meeting;~ to N=晉級、前進到:the finals@@book in advance=事先預訂;thank you in advance=先謝謝你;make advances=取得進展\n\
advanced@~ in N=在…方面先進／程度高:technology@@advanced technology=先進科技;an advanced course=進階課程\n\
advancement@~ of N=…的進步:science;~ in N=在…的進步:medicine@@career advancement=職涯升遷;technological advancement=科技進步\n\
advantage@~ of N=…的優點:living in a city;~ over sb.=勝過某人的優勢:other players;to sb.'s ~=對某人有利@@take advantage of=利用；占便宜;have an advantage=占優勢;advantages and disadvantages=優缺點\n\
advantageous@~ to N=對…有利:both sides@@an advantageous position=有利的位置\n\
adventure@@@go on an adventure=去冒險;a sense of adventure=冒險精神;an adventure story=冒險故事\n\
adventurous@@@an adventurous spirit=冒險精神;an adventurous life=充滿冒險的生活;an adventurous eater=勇於嘗試食物的人\n\
adverse@~ to N=對…不利:health@@adverse effects=不良影響;adverse weather=惡劣的天氣\n\
advertise@~ for sb.=登廣告徵求:a cook, new staff;~ sth. on N=在…打廣告:TV, social media\n\
advertisement@~ for N=…的廣告:a new phone, a job@@put an advertisement in the newspaper=在報上登廣告;a TV advertisement=電視廣告\n\
advertiser@@@a major advertiser=主要廣告主\n\
advertising@@@an advertising campaign=廣告活動;online advertising=網路廣告@不可數；一則廣告是 an advertisement\n\
advice@~ on N/Ving=關於…的建議:health, choosing a career;~ about N=關於…的建議:money;against sb.'s ~=不聽某人建議;~ to sb.=對某人的建議:young people;on the ~ of sb.=依某人建議@my ~ is to V=我的建議是做…@give advice=給建議;ask for advice=徵求建議;follow sb.'s advice=聽從建議;take sb.'s advice=接受建議;a piece of advice=一則建議;seek advice=尋求建議@不可數，不說 an advice；動詞 advise\n\
advise@~ sb. on N=在…方面給建議:money, health;~ sb. against Ving=勸某人不要:smoking, going alone@~ sb. to V=建議某人做;~ Ving=建議做;~ that S (should) V=建議…@strongly advise=強烈建議\n\
adviser@~ to N=…的顧問:the president;~ on N=…方面的顧問:health\n\
advisory@@@an advisory committee=諮詢委員會\n\
advocate@~ of N=…的提倡者:human rights;~ for N=為…發聲:the poor@~ Ving=主張做;~ that S (should) V=主張…@@及物動詞，接 Ving 不接 to V\n\
aerial@@@an aerial view=鳥瞰圖;aerial photography=空拍\n\
aerodynamic@@@an aerodynamic design=符合空氣力學的設計\n\
aerospace@@@the aerospace industry=航太工業\n\
aesthetic@@@aesthetic value=美學價值;aesthetic sense=美感\n\
affair@~ with sb.=與某人的外遇:his boss@@current affairs=時事;foreign affairs=外交事務;family affairs=家務事;public affairs=公共事務\n\
affect@~ N=影響:health, sleep, the result;be affected by N=受…影響:the weather, stress@@negatively affect=負面影響;greatly affect=大大影響;deeply affected=深受影響;affected areas=受災區@affect 動詞及物，不加 on；名詞用 effect on\n\
affection@~ for N=對…的喜愛:his grandmother, animals@@show affection=表達愛意\n\
affectionate@~ toward N=對…親暱:her kids@@an affectionate hug=深情的擁抱\n\
affective@@@affective needs=情感需求@affective 情感的；effective 有效的\n\
affiliate@be ~d with N=隸屬於:a university\n\
affirm@@affirm that S V=斷言、肯定…@affirm one's support=重申支持\n\
afford@@can ~ to V=負擔得起做;can ~ N=買得起、負擔得起@can't afford a car=買不起車;can't afford the time=抽不出時間;can't afford to lose=輸不起@常跟 can／can't／be able to 連用\n\
affordable@~ for sb.=對某人來說負擔得起:students@@affordable housing=平價住宅;at an affordable price=以實惠的價格\n\
afraid@~ of N/Ving=害怕:dogs, the dark, being alone;~ for N=為…擔心:his safety@~ to V=不敢做;~ that S V=恐怕…@I'm afraid not=恐怕不行\n\
after@~ N/Ving=在…之後:dinner, finishing work@~ S V=在…之後@after all=畢竟;day after day=日復一日;one after another=一個接一個;after a while=過了一會兒;shortly after=不久之後\n\
afterlife@in the ~=在來世@@believe in an afterlife=相信來世\n\
aftermath@in the ~ of N=在…之後:the war, the earthquake\n\
afternoon@in the ~=在下午;on Sunday ~=在星期天下午@@this afternoon=今天下午;afternoon tea=下午茶;late afternoon=傍晚前\n\
afterward@@@shortly afterward=不久之後;soon afterward=不久後;years afterward=多年後\n\
afterwards@@@shortly afterwards=不久之後;soon afterwards=隨後@也寫 afterward\n\
again@@@over and over again=一再重複;once again=再一次;again and again=一再地;try again=再試一次;never again=再也不\n\
against@~ N=反對；對抗；靠著:the plan, the enemy, the wall@@against the law=違法;against one's will=違背意願;fight against=對抗…;protect N against=保護…免受;lean against=靠著…;be for or against=贊成或反對;discriminate against=歧視…\n\
age@at the ~ of N=在…歲時:20;for one's ~=以年齡來說@@of all ages=各年齡層的;come of age=成年;old age=老年;the Stone Age=石器時代\n\
agency@@@a travel agency=旅行社;a government agency=政府機構;a news agency=通訊社\n\
agenda@on the ~=在議程上@@high on the agenda=優先處理;a hidden agenda=別有用心\n\
agent@@@a travel agent=旅行社人員;a secret agent=特務;a real estate agent=房仲\n\
ages@for ~=很久@@the Middle Ages=中世紀;all ages=所有年齡\n\
aggregate@in ~=合計@@an aggregate score=總分\n\
aggression@~ against N=對…的侵略:a neighbor@@an act of aggression=侵略行為;acts of aggression=攻擊行為\n\
aggressive@~ toward N=對…有攻擊性:strangers@@aggressive behavior=攻擊行為;an aggressive salesperson=積極強勢的業務\n\
aggressively@@@act aggressively=行為有攻擊性;aggressively promote=大力推銷\n\
aghast@~ at N=對…大驚:the news@@stand aghast=嚇呆\n\
aging@@@an aging population=人口老化;the aging process=老化過程;anti-aging=抗老的\n\
ago@@@long ago=很久以前;a week ago=一週前@配過去式；不和完成式連用\n\
agonizing@@@agonizing pain=劇痛;an agonizing decision=痛苦的決定\n\
agony@in ~=極度痛苦地:scream@@prolong the agony=延長痛苦\n\
agree@~ with sb.=同意某人:you, his opinion;~ on N=對…達成共識:the price, a plan;~ to N=答應:the plan, the terms;~ about N=對…看法一致:politics@~ to V=答應做;~ that S V=同意…@agree completely=完全同意;agree to disagree=各持己見@同意人／看法用 with；答應提議用 to；共同決定用 on\n\
agreeable@~ to N=同意；適合:the plan@@an agreeable person=好相處的人\n\
agreement@~ with sb.=與某人的協議:the company;~ on N=關於…的協議:trade;in ~ with N=同意:you@~ to V=做…的協議@reach an agreement=達成協議;sign an agreement=簽協議\n\
agricultural@@@agricultural products=農產品;agricultural land=農地\n\
agriculture@@@organic agriculture=有機農業;agriculture and industry=農業與工業\n\
aground@@@run aground=擱淺\n\
ahead@~ of N=在…之前、領先:others, schedule, time@@go ahead=請便、去做吧;look ahead=向前看;plan ahead=事先規劃;think ahead=想在前面;straight ahead=直走\n\
aid@with the ~ of N=藉助於:a computer;~ sb. in N/Ving=協助某人:his recovery;in ~ of N=為援助:the victims@@first aid=急救;financial aid=經濟援助;hearing aid=助聽器;come to sb.'s aid=來幫助某人;humanitarian aid=人道援助@「援助」不可數\n\
aide@~ to N=…的助理:the president@@a presidential aide=總統助理\n\
aids@@@AIDS patients=愛滋病患;prevent AIDS=預防愛滋\n\
aim@~ at N/Ving=瞄準、旨在:the target, improving health;~ for N=以…為目標:the top;be aimed at N/Ving=針對、目的在於:teenagers, raising money;with the ~ of Ving=為了:helping others@~ to V=目標是做@aim high=志向高遠;achieve one's aim=達到目標;take aim=瞄準\n\
air@into the ~=到空中;by ~=搭飛機、空運;on (the) ~=播出中;in the ~=在空中@@an air bubble=氣泡;fresh air=新鮮空氣;air pollution=空氣汙染;air conditioning=空調\n\
aircraft@@@a military aircraft=軍機;an aircraft carrier=航空母艦@單複數同形\n\
airflow@@@improve airflow=改善通風\n\
airline@@@an airline company=航空公司;a low-cost airline=廉價航空\n\
airplane@by ~=搭飛機@@board an airplane=登機\n\
airport@at the ~=在機場@@airport security=機場安檢;an international airport=國際機場;pick sb. up at the airport=去機場接某人\n\
airtight@@@an airtight container=密封容器;an airtight alibi=無懈可擊的不在場證明\n\
airway@@@clear the airway=暢通呼吸道;British Airways=英國航空\n\
aisle@@@an aisle seat=走道座位;walk down the aisle=步入禮堂;the frozen food aisle=冷凍食品走道\n\
akin@~ to N=與…類似:fear, love\n\
alarm@~ at N=對…驚慌:the news;be alarmed by N=因…驚慌:the noise@@an alarm clock=鬧鐘;a fire alarm=火災警報;a false alarm=虛驚一場;set the alarm=設鬧鐘;raise the alarm=發出警報\n\
alarming@@@an alarming rate=驚人的速度\n\
alas@@@but alas=但可惜@感嘆詞，舊式或詼諧\n\
albeit@@@albeit slowly=雖然緩慢@＝although，後面接片語\n\
album@@@a photo album=相簿;release an album=發行專輯;a debut album=首張專輯\n\
alcohol@@@alcohol level=酒精濃度;drink alcohol=喝酒;alcohol abuse=酗酒\n\
alcoholic@@@alcoholic drinks=含酒精飲料;a recovering alcoholic=戒酒中的人\n\
alcoholism@@@suffer from alcoholism=酗酒\n\
alert@~ to N=警覺到:danger;on the ~=警戒中;~ sb. to N=提醒某人注意:the risk@@stay alert=保持警覺\n\
algae@@@blue-green algae=藍綠藻;algae growth=藻類生長@複數；單數 alga\n\
algebra@@@learn algebra=學代數;an algebra problem=代數題\n\
alien@~ to N=對…很陌生、不相容:me, his nature@@an illegal alien=非法外來者\n\
alienate@~ sb. from N=使某人疏遠:his friends@@feel alienated=感到疏離\n\
align@~ N with N=使…與…一致:the goals, our values\n\
alike@@@look alike=長得像;think alike=想法相似;men and women alike=男女皆然;great minds think alike=英雄所見略同@當補語，不放名詞前面\n\
alive@~ with N=充滿:music@@stay alive=活著;come alive=活躍起來;keep N alive=使…延續;be buried alive=被活埋;alive and well=健在@當補語，不放名詞前面；名詞前用 living／live\n\
all@~ of N=全部的…:them, the students@@not at all=一點也不;after all=畢竟;all day=整天;all over the world=全世界;first of all=首先;above all=最重要的是;all in all=總而言之@all 不一定＝部分否定：Not all birds can fly.\n\
allegation@~ of N=…的指控:abuse, theft@@deny an allegation=否認指控\n\
allege@@allege that S V=聲稱（未經證實）…;be alleged to V=被指控做@the alleged crime=被指控的罪行\n\
allergic@~ to N=對…過敏:seafood, peanuts, cats@@an allergic reaction=過敏反應\n\
allergy@~ to N=對…過敏:pollen, nuts@@a food allergy=食物過敏;have an allergy=過敏@形容詞 be allergic to\n\
alley@@@a dark alley=暗巷;a blind alley=死巷；死路;a narrow alley=窄巷\n\
alliance@~ with N=與…的同盟:Japan;~ between A and B=A、B 間的同盟:the two parties;in ~ with N=與…聯盟:other groups@@form an alliance=結盟\n\
allied@~ with N=與…結盟@@the Allied forces=盟軍\n\
alligator@@@an alligator farm=短吻鱷養殖場;alligator skin=鱷魚皮\n\
allocate@~ N to N=把…分配給:money, the project;~ N for N=為…撥出:funds, repairs\n\
allocation@~ of N=…的分配:resources, funds@@budget allocation=預算分配\n\
allot@~ N to N=把…分配給:time, each person@@allotted time=分配的時間\n\
allow@~ for N=把…考慮進去:delays;~ sb. in N=准某人進入:the room@~ sb. to V=允許某人做;~ Ving=允許做;be ~ed to V=可以做@@allow 人 to V；allow Ving\n\
allowance@@@pocket allowance=零用錢;make allowances for=體諒;a weekly allowance=每週零用錢\n\
ally@~ with N=與…結盟:France;~ of N=…的盟友:the US@@a close ally=親密的盟友\n\
almond@@@almond milk=杏仁奶;roasted almonds=烤杏仁\n\
almost@@@almost every day=幾乎每天;almost all=幾乎所有;almost never=幾乎從不\n\
alone@@~ N=（放名詞後）單單…@leave sb. alone=別煩某人;let alone=更不用說;live alone=獨居;all alone=獨自\n\
along@~ with N=連同:his friends;~ N=沿著:the river, the street@@get along with=與…相處;all along=一直以來;come along=一起來;walk along=沿著…走\n\
alongside@~ N=在…旁邊、一起:the road, his team\n\
aloud@@@read aloud=朗讀;think aloud=自言自語;laugh aloud=大笑出聲@allowed 同音\n\
alphabet@@@the English alphabet=英文字母表;in alphabetical order=依字母順序\n\
already@@@have already V-pp=已經做了@常搭配完成式；疑問、否定改用 yet\n\
also@@@also known as=又稱為;not only... but also=不但…而且@放在一般動詞前、be 動詞後\n\
altar@at the ~=在聖壇前@@lead sb. to the altar=娶某人\n\
alter@@@alter one's plans=改變計畫;alter the course of history=改變歷史進程\n\
alteration@~ to N=對…的修改:the plan@@make alterations=做修改\n\
alternate@~ between A and B=在 A、B 間交替:hope and fear;~ with N=與…輪流:his brother@@on alternate days=隔天\n\
alternative@~ to N=…的替代方案:plastic, meat, driving@have no ~ but to V=除了做…別無選擇@alternative energy=替代能源;find an alternative=找替代方案;an alternative way=另一種方法\n\
alternatively@@@or alternatively=或者\n\
although@@~ S V=雖然@@後面不可再接 but；＋名詞用 despite\n\
altitude@at an ~ of N=在…的高度:3,000 meters@@at high altitudes=在高海拔處\n\
altogether@@@not altogether=不完全\n\
aluminum@@@aluminum foil=鋁箔紙;an aluminum can=鋁罐\n\
always@@@not always=不一定;as always=一如往常;always remember to V=永遠記得做\n\
amateur@@@an amateur photographer=業餘攝影師\n\
amazed@~ at/by N=對…感到驚奇:the size, her talent@be ~ to V=驚訝地做;be ~ that S V=驚訝於…@look amazed=看起來很驚訝\n\
amazement@in ~=驚訝地:stare;to one's ~=令某人驚訝的是\n\
amazing@~ that S V=…真令人驚奇@@an amazing story=驚人的故事;amazing views=美景;truly amazing=真的很驚人@人用 amazed，事物用 amazing\n\
amazingly@@@amazingly simple=簡單得驚人\n\
ambassador@~ to N=駐…大使:Japan@@a goodwill ambassador=親善大使;the US ambassador=美國大使\n\
ambiguity@~ in N=…的模糊之處:the rule@@avoid ambiguity=避免模糊\n\
ambiguous@@@an ambiguous answer=模稜兩可的答案\n\
ambition@~ for N=對…的野心:power@have an ambition to V=立志做@achieve one's ambition=實現抱負\n\
ambitious@~ for N=渴望:success@@an ambitious plan=宏大的計畫;an ambitious young man=有企圖心的年輕人\n\
ambulance@by ~=用救護車@@call an ambulance=叫救護車;an ambulance driver=救護車駕駛\n\
ambush@in an ~=在埋伏中@@lay an ambush=設埋伏\n\
amend@@@amend the law=修訂法律;amend the constitution=修憲\n\
amid@~ N=在…之中:the crowd, the confusion\n\
ammunition@@@run out of ammunition=彈藥用盡\n\
amnesty@@@grant an amnesty=給予大赦\n\
among@~ N=在（三者以上）之中:the students, friends;from ~ N=從…之中:the crowd@@among other things=除了別的以外還有;be popular among=在…中受歡迎;divide N among=分給…@三者以上用 among；兩者用 between\n\
amount@~ of N=…的量（不可數）:time, water, money;~ to N=合計、等於:$500, a lie@@a small amount of=少量的;a massive amount of=大量的;a large amount of=大量的…;a certain amount of=一定量的…;no amount of=再多的…也不;amount to nothing=一事無成@amount 接不可數；number 接可數\n\
ample@@ample time to V=充足的時間做@ample evidence=充分的證據;ample opportunity=充分的機會\n\
amplify@@@amplify the sound=放大聲音\n\
amuse@~ sb. with N=用…逗某人開心:jokes;be amused by N=被…逗樂:the story;be amused at N=覺得…好笑:his joke@@amuse oneself=自得其樂@人用 amused，事物用 amusing\n\
amusement@to sb.'s ~=令某人覺得好笑的是;in ~=覺得好笑地@@an amusement park=遊樂園\n\
amusing@@it is ~ to V=做…很有趣@an amusing story=好笑的故事\n\
analogy@~ between A and B=A、B 間的類比:the heart and a pump;by ~ with N=以…類推:this case@@draw an analogy=做類比\n\
analysis@~ of N=…的分析:the data;in the final ~=歸根究柢@@a detailed analysis=詳細的分析;data analysis=數據分析\n\
analyst@@@a financial analyst=財務分析師\n\
analytical@@@analytical skills=分析能力\n\
analyze@@@analyze data=分析數據;analyze the causes of=分析…的原因\n\
ancestor@@@be descended from the same ancestor=源自同一祖先;worship ancestors=祭祖\n\
ancestral@@@an ancestral home=祖厝;ancestral worship=祭祖\n\
anchor@@@drop anchor=下錨;a news anchor=新聞主播\n\
ancient@@@ancient times=古代;an ancient civilization=古文明;the ancient Egyptians=古埃及人;the ancient Greeks=古希臘人;ancient history=古代史\n\
and@@@both A and B=A 和 B 都;and so on=等等;more and more=越來越…;try and V=試著做\n\
anecdote@~ about N=關於…的軼事:his childhood@@an amusing anecdote=有趣的軼事\n\
angel@@@a guardian angel=守護天使;an angel of mercy=仁慈的天使\n\
anger@in ~=生氣地;~ at N=對…的憤怒:the decision;~ toward sb.=對某人的憤怒:him@@control one's anger=控制怒氣;express anger=表達憤怒;be filled with anger=滿腔怒火;in a fit of anger=一氣之下\n\
angle@at an ~=傾斜地;from … ~=從…角度:another@@from a different angle=從不同角度;a right angle=直角;from all angles=從各個角度\n\
angrily@@@shout angrily=生氣地大叫\n\
angry@~ with sb.=生某人的氣:me, his son;~ at N=對…生氣:the decision, him;~ about N=為…生氣:the delay@~ that S V=氣…@get angry=生氣;make sb. angry=惹某人生氣\n\
animal@@@an animal experiment=動物實驗;wild animals=野生動物;a zoo animal=動物園的動物;animal rights=動物權;a stray animal=流浪動物;an endangered animal=瀕危動物\n\
animate@@@an animated film=動畫片;an animated discussion=熱烈的討論;animate a character=使角色動起來\n\
ankle@@@twist one's ankle=扭到腳踝;sprain one's ankle=扭傷腳踝\n\
anniversary@~ of N=…週年紀念:their wedding, the school@@a wedding anniversary=結婚週年紀念;celebrate an anniversary=慶祝週年\n\
announce@~ sth. to sb.=向某人宣布:the class, the public@~ that S V=宣布…@announce a plan=宣布計畫;announce the results=公布結果@不能說 announce sb. sth.，要說 announce sth. to sb.\n\
announcement@~ of N=…的宣布:the results@@make an announcement=宣布\n\
annoy@be annoyed with sb.=對某人惱火:his brother;be annoyed at N=對…惱火:the noise;be annoyed by N=被…惹惱:the delay@@an annoying habit=惱人的習慣@人用 annoyed，事物用 annoying\n\
annoyance@to one's ~=令某人煩的是;~ at N=對…的惱怒:the delay\n\
annoyed@~ with sb.=對某人惱火:him;~ at N=對…惱火:the noise;~ by N=被…惹惱:the delay@@get annoyed=生氣@人用 annoyed；事情用 annoying\n\
annual@@@an annual event=年度活動;an annual meeting=年會;annual income=年收入\n\
annually@@@be held annually=每年舉行;twice annually=一年兩次\n\
anonymous@@@an anonymous letter=匿名信;remain anonymous=保持匿名\n\
anonymously@@@donate anonymously=匿名捐款\n\
another@@@another ten minutes=再十分鐘;one another=彼此;one after another=一個接一個;in another way=用另一種方式@後接單數名詞；another + 數字 + 複數名詞\n\
answer@~ to N=…的答案:the question, the problem@~ sb.=回答某人@answer a question=回答問題;answer the phone=接電話;answer the door=應門;the correct answer=正確答案@名詞用 the answer to，動詞直接接受詞\n\
ant@@@a fire ant=火蟻;ants in one's pants=坐立不安;an ant colony=蟻群\n\
antagonize@@@antagonize the public=引起民眾反感\n\
antelope@@@a herd of antelopes=一群羚羊\n\
antenna@@@a TV antenna=電視天線;an insect's antennae=昆蟲的觸角@觸角複數 antennae\n\
anthem@@@the national anthem=國歌;sing the anthem=唱國歌\n\
antibiotic@@@take antibiotics=吃抗生素;be resistant to antibiotics=對抗生素有抗藥性\n\
antibody@@@produce antibodies=產生抗體\n\
anticipate@@~ Ving=預期會做;~ that S V=預料…@anticipate problems=預料到問題;eagerly anticipated=備受期待\n\
anticipation@in ~ of N=預期、期待:the holiday;with ~=期待地:wait\n\
antioxidant@@@rich in antioxidants=富含抗氧化物\n\
antique@@@an antique shop=古董店;antique furniture=古董家具\n\
antonym@~ of N=…的反義字:\"hot\"@@synonyms and antonyms=同義字與反義字\n\
anxiety@~ about N=對…的焦慮:the exam;~ over N=為…焦慮:money@@reduce anxiety=減輕焦慮;exam anxiety=考試焦慮;suffer from anxiety=有焦慮症\n\
anxious@~ about N=擔心、焦慮:the exam, her health;~ for N=渴望:news, change@~ to V=急著想做@feel anxious=感到焦慮;an anxious look=焦慮的神情\n\
anxiously@@@wait anxiously=焦急地等待;look anxiously=焦急地看\n\
any@~ of N=…中任何一個:them, these books@@in any case=無論如何;at any time=隨時;any other=任何其他的;not... any more=不再@疑問、否定句用 any，肯定句用 some\n\
anybody@~ else=其他任何人@@anybody but=除了…任何人都\n\
anyhow@@@but anyhow=不過總之\n\
anymore@@@not anymore=不再@美式；英式寫 any more\n\
anyone@~ who V=任何…的人@@anyone else=其他任何人\n\
anything@@~ to V=可做的任何事@anything but=絕不;anything else=其他任何事;for anything=無論如何也（不）;if anything=要說的話、反而@形容詞放後面：anything new\n\
anytime@@@anytime soon=短期內（用於否定）;call me anytime=隨時打給我\n\
anyway@@@thanks anyway=還是謝謝你;but anyway=不過反正\n\
anywhere@@@anywhere else=其他任何地方;can be found anywhere=到處找得到\n\
apart@~ from N/Ving=除了…；與…分開:his family, being late@@fall apart=散掉、崩潰;take apart=拆開;tell A and B apart=分辨 A 和 B;live apart=分開住\n\
apartment@~ in N=在…的公寓:the city center@@rent an apartment=租公寓;an apartment building=公寓大樓;share an apartment=合租公寓\n\
ape@@@a great ape=大型猿類;go ape=發狂\n\
apologize@~ to sb.=向某人道歉:the teacher;~ for N/Ving=為…道歉:the mistake, being late@@apologize to sb. for sth.=為某事向某人道歉;sincerely apologize=誠心道歉@對人用 to，對事用 for\n\
apology@~ for N=為…的道歉:being late;~ to sb.=對某人的道歉:the customer@@make an apology=道歉;accept sb.'s apology=接受道歉;owe sb. an apology=欠某人一個道歉\n\
app@@@a mobile app=手機應用程式;download an app=下載應用程式\n\
appalling@@@appalling conditions=惡劣的環境\n\
apparent@~ to N=對…很明顯:everyone@it is ~ that S V=…很明顯@for no apparent reason=不明原因\n\
apparently@@@apparently not=看來不是;apparently healthy=看似健康的\n\
appeal@~ to sb.=吸引某人；向某人呼籲:young people, the public;~ for N=懇求、呼籲:help, money@~ to sb. to V=呼籲某人做@have great appeal=很有吸引力\n\
appealing@~ to N=對…有吸引力:young people@@an appealing idea=吸引人的想法\n\
appear@~ in N=出現在:the movie, the sky;~ on N=出現在:TV, the screen@~ to V=似乎…;~ adj.=看起來…;it ~s that S V=似乎…@appear out of nowhere=憑空出現@不及物，沒有被動\n\
appearance@~ of N=…的外表、出現:the building;in ~=外表上@@make a public appearance=公開露面;judge by appearances=以貌取人;make an appearance=露面;physical appearance=外貌;one's personal appearance=儀容\n\
appetite@~ for N=對…的胃口、渴望:food, adventure@@lose one's appetite=沒胃口;have a good appetite=胃口好\n\
appetizer@@@order an appetizer=點開胃菜\n\
appetizing@@@an appetizing smell=令人開胃的味道\n\
applaud@~ sb. for N=因…讚許某人:his courage@@applaud loudly=大聲鼓掌\n\
applause@@@a round of applause=一陣掌聲;burst into applause=爆出掌聲@不可數\n\
apple@@@the apple of one's eye=掌上明珠;an apple pie=蘋果派;the Big Apple=紐約市;Adam's apple=喉結\n\
appliance@@@household appliances=家電;kitchen appliances=廚房電器\n\
applicable@~ to N=適用於:all students\n\
applicant@~ for N=…的應徵者:the job@@a job applicant=求職者\n\
application@~ for N=…的申請:a job, a visa;~ of N to N=把…應用於:science, daily life;~ to N=向…的申請:the school@@an application form=申請表;fill out an application=填申請表;submit an application=提出申請\n\
apply@~ for N=申請:a job, a scholarship;~ to N=適用於、向…申請:everyone, the school;~ N to N=把…應用於、塗在:daily life, the skin@~ to V=申請做@apply for a job=應徵工作;apply pressure=施壓;apply sunscreen=擦防曬乳;the rule applies to=規定適用於…@apply for + 東西；apply to + 單位\n\
appoint@~ sb. as N=任命某人當:manager;~ sb. to N=任命某人擔任:the post@~ sb. to V=指派某人做\n\
appointment@~ with sb.=和某人的約（看診、洽公）:the dentist;by ~=以預約方式@@make an appointment=預約;keep an appointment=守約;cancel an appointment=取消預約@看醫生、洽公用 appointment；約會用 date\n\
appraisal@~ of N=對…的評價:his work@@performance appraisal=績效考核\n\
appreciate@~ N=感激、欣賞:your help, music, it@~ Ving=感激做…;I would ~ it if you could V=若您能…我會很感激@appreciate sb.'s help=感激某人的幫助;greatly appreciated=非常感謝;learn to appreciate=學會欣賞…@後面接「事」不接「人」：✗ appreciate you for…\n\
appreciation@~ of N=對…的欣賞、感謝:music, his help;~ for N=對…的感謝:their support@@show one's appreciation=表示感謝;in appreciation of=為感謝…\n\
appreciative@~ of N=感激:your help@@an appreciative audience=懂得欣賞的觀眾\n\
apprehension@~ about N=對…的憂慮:the future\n\
apprentice@~ to N=…的學徒:a carpenter\n\
approach@~ to N/Ving=…的方法:the problem, learning languages@~ N=接近…:the city@take a different approach=採取不同方法;a new approach=新方法;an approaching typhoon=逼近的颱風;be approaching=即將來臨@動詞及物不加 to；名詞 approach to N/Ving\n\
appropriate@~ for N=適合…:children, the occasion;~ to N=適合…:the situation@it is ~ to V=做…是合適的@appropriate behavior=合宜的行為;take appropriate action=採取適當行動\n\
approval@~ of N=對…的贊同:his parents;~ for N=對…的核准:the plan@@win approval=贏得認可;without approval=未經核准;nod in approval=點頭贊成\n\
approve@~ of N/Ving=贊成:his plan, their marriage@@approve a plan=核准計畫;be approved by=由…核准@approve of 是「贊成」；approve + N 是「正式核准」\n\
approximate@~ to N=接近:the truth@@an approximate number=大概的數字\n\
approximately@~ N=大約:ten minutes, 50%@@at approximately=大約在\n\
april@in April=在4月;on April N=在4月某日:3, 10@@early April=4月初;late April=4月底@有日期用 on，只有月份用 in\n\
apron@@@wear an apron=穿圍裙;tied to one's mother's apron strings=太依賴母親\n\
apt@~ at N/Ving=擅長:learning@be apt to V=容易、傾向做@an apt description=貼切的描述\n\
aptitude@~ for N=…的天資:music, languages@@an aptitude test=性向測驗\n\
aquarium@@@a public aquarium=水族館;keep an aquarium=養魚缸\n\
aquatic@@@aquatic plants=水生植物;aquatic animals=水生動物;aquatic life=水中生物\n\
arbitrarily@@@arbitrarily chosen=任意選的\n\
arc@in an ~=呈弧形@@form an arc=形成弧形\n\
arch@@@arch one's back=弓起背;a stone arch=石拱門;the arch of the foot=足弓\n\
archaeology@@@study archaeology=研究考古學;marine archaeology=海洋考古學\n\
archipelago@@@the Penghu archipelago=澎湖群島;a volcanic archipelago=火山群島\n\
architect@~ of N=…的設計者、締造者:the plan@@a landscape architect=景觀設計師;a famous architect=知名建築師\n\
architectural@@@architectural design=建築設計;architectural style=建築風格\n\
architecture@@@modern architecture=現代建築;classical architecture=古典建築;a piece of architecture=一座建築@不可數\n\
archive@@@historical archives=歷史檔案;a film archive=影片資料庫;a digital archive=數位典藏\n\
arduous@@@an arduous task=艱鉅的任務;an arduous journey=艱苦的旅程\n\
area@~ of N=…的領域、地區:study, the city;in the ~=在這一帶@@an area code=區碼;a rural area=鄉村地區;an urban area=都會區;a mountain area=山區;a residential area=住宅區\n\
arena@@@a sports arena=體育館;the political arena=政治舞台\n\
arguably@@@arguably the best=可說是最好的\n\
argue@~ with sb.=與某人爭吵:his parents;~ for N=主張:change;~ about N=爭論:money;~ over N=為…爭吵:details;~ against N=反對:the plan@~ that S V=主張…@argue one's case=為主張辯護;it can be argued that=可以說…\n\
argument@~ with sb.=與某人的爭吵:my sister;~ about N=關於…的爭論:politics;~ over N=為…的爭吵:money;~ for N=支持…的論點:the plan;~ against N=反對…的論點:the law@the ~ that S V=…的論點@have an argument=爭吵;get into an argument=吵起來;win an argument=辯贏;a strong argument=有力的論點;a heated argument=激烈的爭吵\n\
arid@@@an arid climate=乾燥氣候;arid land=乾旱土地\n\
arise@~ from N=起因於:a misunderstanding;~ out of N=由…產生:the discussion@@problems arise=問題發生;should the need arise=如有需要@三態 arise-arose-arisen；不及物\n\
aristocracy@@@a member of the aristocracy=貴族\n\
arithmetic@@@do arithmetic=算算術;mental arithmetic=心算;simple arithmetic=簡單算術\n\
arm@~ in ~=手挽著手@@with open arms=熱情地;fold one's arms=雙手抱胸;hold N in one's arms=抱在懷裡\n\
armchair@in an ~=坐在扶手椅上@@a comfortable armchair=舒適的扶手椅\n\
armed@~ with N=帶著…:a gun, information@@the armed forces=軍隊;armed robbery=持械搶劫\n\
arms@@@take up arms=拿起武器;an arms race=軍備競賽;arms sales=軍售;with open arms=熱烈（歡迎）@武器義恆複數\n\
army@in the ~=在軍中;an ~ of N=一大群…:ants@@join the army=從軍;an army officer=軍官\n\
aroma@~ of N=…的香味:coffee, bread@@a strong aroma=濃郁的香味\n\
around@~ N=在…周圍；大約:the corner, the table, 100 people@@around the world=全世界;around the clock=日以繼夜;look around=四處看看;turn around=轉身;show sb. around=帶某人參觀\n\
arouse@~ sb. from N=把某人從…喚醒:sleep@@arouse interest=引起興趣;arouse suspicion=引起懷疑;arouse curiosity=激起好奇心@arouse 及物；arise 不及物\n\
arrange@~ for N=安排:a taxi, a meeting;~ N in N=把…按…排列:order, a line;~ with sb.=與某人約定:the teacher@~ to V=安排做;~ for sb. to V=安排某人做@arrange a meeting=安排會議;arrange flowers=插花;as arranged=依約定;arrange N in order=依序排列…\n\
arrangement@~ for N=…的安排:the trip;~ with sb.=與某人的約定:the bank@@make arrangements=做安排;flower arrangement=插花;seating arrangement=座位安排;travel arrangements=旅行安排\n\
array@an ~ of N=一系列、大量的:colors, options@@a wide array of=各式各樣的\n\
arrest@~ sb. for N/Ving=因…逮捕某人:drunk driving, stealing@@be under arrest=被逮捕;make an arrest=逮捕人\n\
arrival@on ~=一抵達;~ in N=抵達（大地方）:Taiwan;~ at N=抵達（小地點）:the airport;~ of N=…的到來:spring, guests@@arrival time=抵達時間;new arrivals=新品;await sb.'s arrival=等候某人到來@On arrival at N＝As soon as S arrive at N\n\
arrive@~ in N=抵達（大地方）:Taipei, Japan;~ at N=抵達（小地點）:the airport, the station;~ on N=在（日期）抵達:Monday@@arrive on time=準時到達;arrive home=到家;arrive at a conclusion=得出結論@arrive 不及物；reach 直接接地點\n\
arrogant@~ toward sb.=對某人傲慢:others@it is ~ of sb. to V=某人做…很傲慢\n\
arrow@@@a bow and arrow=弓箭;follow the arrows=跟著箭頭走;shoot an arrow=射箭\n\
art@~ of N/Ving=…的藝術:conversation@@an art gallery=美術館;an art form=藝術形式;modern art=現代藝術;a work of art=藝術品;martial arts=武術\n\
artery@@@a blocked artery=阻塞的動脈;a coronary artery=冠狀動脈\n\
article@~ on N=關於…的文章:climate change;~ about N=關於…的文章:the singer;~ of N=一件…:clothing@@a newspaper article=報紙文章;read an article=讀文章;a magazine article=雜誌文章\n\
articulate@@@articulate one's feelings=清楚表達感受;an articulate speaker=口齒清晰的講者\n\
artifact@@@ancient artifacts=古文物;cultural artifacts=文化文物\n\
artificial@@@artificial intelligence=人工智慧;artificial flowers=人造花;artificial sweeteners=人工甜味劑\n\
artisan@@@local artisans=當地工匠;skilled artisans=技術好的工匠\n\
artist@@@a famous artist=知名藝術家\n\
artistic@@@artistic talent=藝術天分;artistic value=藝術價值\n\
artistry@@@the artistry of=…的藝術造詣\n\
artwork@@@a piece of artwork=一件藝術品\n\
as@~ N=作為…；當…:a teacher, a child;the same ~ N=與…相同:mine;such ~ N=例如:cats and dogs@~ S V=當…時；因為；正如;as ... as=和…一樣;~ if S V=好像@as long as=只要;as soon as=一…就;as well as=以及;as a result=因此;as usual=如往常;as for=至於;as far as I know=據我所知\n\
ascend@~ to N=上升到:the top, the throne\n\
ascent@~ of N=登上:the mountain@@a steep ascent=陡坡\n\
ascertain@@~ that/what S V=查明…@ascertain the facts=查明事實\n\
ascribe@~ N to N=把…歸因於:his success, hard work\n\
ash@@@burn to ashes=燒成灰燼;volcanic ash=火山灰\n\
ashamed@~ of N=以…為恥:himself, his behavior@~ to V=羞於做;~ that S V=為…感到羞愧@feel ashamed=感到羞愧;there is nothing to be ashamed of=沒什麼好丟臉的\n\
ashore@@@go ashore=上岸;be washed ashore=被沖上岸\n\
aside@~ from N=除了…之外:the cost@@put aside=放一邊、存起來;set aside=撥出（時間、錢）;step aside=讓到旁邊\n\
ask@~ for N=要求:help, money, advice;~ sb. for N=向某人要:help, directions;~ about N=詢問關於:the price;~ sb. about N=問某人關於:his plan@~ sb. to V=要求某人做;~ sb. if/whether S V=問某人是否…@ask a question=問問題;ask sb. a favor=請某人幫忙;ask for trouble=自找麻煩;ask sb. out=約某人出去\n\
asleep@@@fall asleep=睡著;be fast asleep=熟睡;be sound asleep=熟睡;half asleep=半睡半醒@當補語，不放名詞前面；名詞前用 sleeping\n\
aspect@~ of N=…的方面:life, the problem;in every ~=在每方面@@an important aspect of=…的重要面向;from a different aspect=從不同角度\n\
aspiration@~ for/to N=對…的抱負@@career aspirations=職涯抱負\n\
aspire@~ to N=渴望:greatness@aspire to V=立志做@an aspiring actor=有抱負的演員\n\
aspirin@@@take an aspirin=吃一顆阿斯匹靈\n\
aspiring@@@an aspiring actor=有志當演員的人\n\
ass@@@make an ass of oneself=出洋相;a pain in the ass=討厭的人事物（粗俗）@粗俗用語，正式場合避免\n\
assassinate@@@be assassinated by=被…暗殺\n\
assassination@@@an assassination attempt=暗殺行動;the assassination of=…遭暗殺\n\
assault@~ on N=對…的攻擊:a teacher@@sexual assault=性侵;be charged with assault=被控傷害\n\
assemble@@@assemble a machine=組裝機器;assemble a team=召集團隊\n\
assembly@@@an assembly line=生產線;a school assembly=朝會;freedom of assembly=集會自由\n\
assert@@assert that S V=堅稱…@assert oneself=堅定表達自己;assert one's rights=維護自己的權利\n\
assertion@@the assertion that S V=…的斷言@make an assertion=斷言\n\
assertive@@@be more assertive=更有主見\n\
assess@@@assess the damage=評估損害;assess the risk=評估風險;assess students' progress=評量學生進步\n\
assessment@~ of N=…的評估:the risk@@make an assessment=做評估;a risk assessment=風險評估\n\
asset@~ to N=對…有幫助的人／物:the team, the company@@a valuable asset=寶貴資產\n\
assign@~ N to sb.=分派…給某人:students, each member;~ sb. to N=派某人到:a team@~ sb. to V=指派某人做@assign homework=出作業\n\
assignment@~ on N=關於…的作業:global warming;on ~=出任務中@@hand in an assignment=交作業;a homework assignment=回家作業\n\
assist@~ sb. with N=協助某人（某事）:homework, the project;~ sb. in Ving=協助某人做:finding a job@~ sb. to V=協助某人做\n\
assistance@~ with N=在…上的協助:homework;with the ~ of N=在…的協助下:volunteers;~ to N=對…的援助:the poor@@offer assistance=提供協助;financial assistance=經濟援助@不可數\n\
assistant@~ to N=…的助理:the manager@@a shop assistant=店員;an assistant manager=副理\n\
associate@~ with sb.=和某人往來:bad people;~ A with B=把 A 和 B 聯想在一起:red with luck;be associated with N=與…有關:cancer, success@@closely associated with=和…密切相關@永遠配 with\n\
association@~ with N=與…的關聯:the company;in ~ with N=與…合作:the city;~ between A and B=A 與 B 的關聯:diet and health@@a parents' association=家長會\n\
assume@@~ that S V=假定、以為…;be assumed to V=被認為…@assume responsibility=承擔責任;let's assume that=假設…;assume the role of=擔任…的角色\n\
assumption@~ about N=對…的假定:the future;on the ~ that S V=以…為前提@@make an assumption=假定;a false assumption=錯誤的假設\n\
assurance@~ of N=…的保證:success@give sb. an assurance that S V=向某人保證…@life assurance=人壽保險（英式）;with assurance=有自信地\n\
assure@~ sb. of N=向某人保證:his safety@~ sb. that S V=向某人保證…@rest assured=請放心\n\
asthma@@@an asthma attack=氣喘發作;suffer from asthma=患有氣喘;asthma patients=氣喘病人\n\
astonish@be ~ed at N=對…驚訝:the news;be ~ed by N=被…嚇到:the price@be astonished to V=驚訝地做;it astonishes sb. that S V=…使某人驚訝\n\
astonishing@@it is ~ that S V=…令人驚訝@an astonishing success=驚人的成功\n\
astonishment@in ~=驚訝地:stare;to one's ~=令某人驚訝的是\n\
astray@@@go astray=走失、誤入歧途;lead sb. astray=把某人帶壞\n\
astronaut@@@a female astronaut=女太空人;an astronaut on the moon=月球上的太空人\n\
astronomer@@@an amateur astronomer=業餘天文學家;astronomers discovered=天文學家發現\n\
astronomy@@@an astronomy club=天文社;study astronomy=研究天文學\n\
asylum@@@seek asylum=尋求庇護;grant sb. asylum=給予庇護;political asylum=政治庇護\n\
at@~ N=在（某地點、時刻）:the station, noon, home@@at least=至少;at first=起初;at once=立刻;at last=終於;at work=在工作;good at=擅長;laugh at=嘲笑;at the age of=在…歲時@at 接點（7 o'clock），in 接範圍（May, Taipei），on 接日期、表面\n\
athlete@@@a professional athlete=職業運動員\n\
athletic@@@athletic ability=運動能力;an athletic event=運動賽事\n\
athletics@@@an athletics meet=田徑運動會;college athletics=大學體育;an athletics track=田徑跑道\n\
atmosphere@in a(n) … ~=在…的氣氛中:relaxed, friendly@@create an atmosphere=營造氣氛;a friendly atmosphere=友善的氣氛;the earth's atmosphere=地球大氣層\n\
atom@~ of N=一丁點…:truth@@split the atom=分裂原子;an atom bomb=原子彈;a hydrogen atom=氫原子\n\
atomic@@@an atomic bomb=原子彈;atomic energy=原子能\n\
attach@~ N to N=把…附在、貼在:the email, the wall;be attached to N=依戀；附屬於:his hometown, a hospital@@attach importance to=重視…;an attached file=附加檔案\n\
attachment@~ to N=對…的依戀:his family@@an email attachment=電子郵件附件;emotional attachment=情感依附\n\
attack@~ on N=對…的攻擊:the city;~ sb. with N=用…攻擊某人:a knife;under ~=遭受攻擊@@a heart attack=心臟病發作;a terrorist attack=恐怖攻擊\n\
attacker@@@identify the attacker=指認攻擊者\n\
attain@@@attain a goal=達成目標;attain success=獲得成功\n\
attainment@~ of N=…的達成:goals@@educational attainment=教育程度\n\
attempt@~ at N/Ving=…的嘗試:humor, escaping;in an ~ to V=為了試圖做@~ to V=試圖做@make an attempt=嘗試;fail in one's attempt=嘗試失敗;first attempt=第一次嘗試;an attempted murder=謀殺未遂\n\
attend@~ to N=處理、照料:the patient, business;~ N=參加、就讀:the meeting, school@@attend school=上學;attend a meeting=參加會議;attend class=上課;attend a concert=聽音樂會;attend a wedding=參加婚禮@「出席」及物，不加 to\n\
attendance@~ at N=…的出席:the meeting@@take attendance=點名;poor attendance=出席率低\n\
attendant@@@a flight attendant=空服員;a parking attendant=停車場管理員\n\
attention@~ to N=對…的注意:detail, the teacher;for the ~ of sb.=供某人注意@@pay attention to=注意…;attract attention=引起注意;catch sb.'s attention=吸引某人的注意;draw attention to=使人注意…;the center of attention=焦點;turn one's attention to=把注意力轉到…;attention span=專注時間@不可數；pay attention to 接 N/Ving\n\
attentive@~ to N=注意、關心:details, others' needs, the teacher@@an attentive listener=專心的聽眾;an attentive waiter=周到的服務生;pay attentive care to=細心照顧@名詞 attention：pay attention to；反義字 inattentive\n\
attic@in the ~=在閣樓@@an attic room=閣樓房間\n\
attitude@~ toward N=對…的態度:life, work, money;~ towards N=對…的態度:life, work@@a positive attitude=正面的態度;change one's attitude=改變態度;an attitude problem=態度問題\n\
attorney@~ for N=…的律師:the family@@hire an attorney=聘請律師\n\
attract@~ N from N=從…吸引:all over the world;~ sb. to N=把某人吸引到:the store, the city;be attracted to N=被…吸引:her, the idea;be attracted by N=被…吸引:his humor@@attract attention=引起注意;attract tourists=吸引觀光客\n\
attraction@~ of N=…的吸引力:city life;~ for sb.=對某人的吸引力:children@@a tourist attraction=觀光景點;a popular attraction=熱門景點;the main attraction=主要賣點\n\
attractive@~ to sb.=對某人有吸引力:young people, buyers@@find sb. attractive=覺得某人很迷人;an attractive offer=誘人的條件\n\
attractiveness@@@physical attractiveness=外表的吸引力\n\
attributable@~ to N=可歸因於:smoking, stress\n\
attribute@~ N to N=把…歸因於:his success, hard work, luck;be attributed to N=被歸因於:climate change;~ of N=…的特質:a leader@@@attribute 果 to 因；＝ owe A to B\n\
auction@at ~=在拍賣會上:sell;up for ~=供拍賣:the painting is@@an online auction=線上拍賣\n\
audience@~ of N=…人的觀眾:two thousand;speak to the ~=對觀眾說話@@a large audience=很多觀眾;the target audience=目標觀眾;attract an audience=吸引觀眾@人多人少用 large／small，不用 many／few\n\
audio@@@an audio book=有聲書;audio equipment=音響設備;an audio guide=語音導覽\n\
audit@@@an annual audit=年度查帳;audit the accounts=查帳;tax audit=稅務稽查\n\
auditorium@in the ~=在禮堂@@the school auditorium=學校禮堂\n\
auditory@@@auditory nerve=聽覺神經;auditory learners=聽覺型學習者\n\
august@in August=在8月;on August N=在8月某日:3, 10@@early August=8月初;late August=8月底@有日期用 on，只有月份用 in\n\
aunt@@@Aunt May=梅阿姨;one's aunt and uncle=叔叔阿姨\n\
aura@~ of N=…的氣息:mystery, confidence\n\
authentic@@@authentic Italian food=道地的義大利菜;authentic materials=真實素材\n\
author@~ of N=…的作者:the book@@a best-selling author=暢銷作家;according to the author=根據作者\n\
authority@~ over N=對…的權力:the students;~ on N=…的權威:history@have the ~ to V=有權做@the local authorities=地方當局;people in authority=掌權者\n\
authorize@@~ sb. to V=授權某人做@an authorized dealer=授權經銷商\n\
auto@@@the auto industry=汽車產業;auto parts=汽車零件;an auto mechanic=汽車技工;auto insurance=汽車保險\n\
autobiography@@@write an autobiography=寫自傳;in one's autobiography=在自傳中\n\
autograph@@@ask for an autograph=要簽名;sign an autograph=簽名;an autograph session=簽名會@名人簽名；文件簽名用 signature\n\
automatic@@@an automatic door=自動門;an automatic response=自動反應\n\
automatically@@@open automatically=自動打開;be automatically saved=自動儲存\n\
automobile@@@the automobile industry=汽車工業;an automobile accident=車禍\n\
automotive@@@the automotive industry=汽車業\n\
autonomy@@@have autonomy over=對…有自主權;local autonomy=地方自治\n\
autumn@in (the) ~=在秋天@@autumn leaves=秋葉;the Mid-Autumn Festival=中秋節\n\
availability@~ of N=…的可取得性:tickets, food@@subject to availability=視供應情況而定\n\
available@~ to N=可供…使用:everyone, students;~ for N=有空、可用於:the interview, use;~ in N=有…（款式）:three sizes;~ at N=可在…買到:all stores@~ to V=有空做@be readily available=容易取得;make N available=提供…;the best available=現有最好的;widely available=隨處可得的@人「有空」、東西「可取得」都能用\n\
avenge@~ oneself on N=向…報仇@@avenge one's father=為父報仇\n\
avenue@~ to N=通往…的途徑:success@@Fifth Avenue=第五大道;explore every avenue=嘗試各種方法\n\
average@on ~=平均;above ~=高於平均;below ~=低於平均;an ~ of N=平均…:ten hours a day@@the average age=平均年齡;average income=平均收入;an average student=一般學生;the average temperature=平均氣溫\n\
avert@~ N from N=把（目光）移開:her eyes, the screen@@avert a disaster=避免災難\n\
avian@@@avian flu=禽流感;avian species=鳥類物種\n\
aviation@@@the aviation industry=航空業\n\
avoid@~ N=避免:mistakes, sugar@~ Ving=避免做@avoid eye contact=避開目光接觸;avoid danger=避開危險;avoid making the same mistake=避免犯同樣的錯;avoid conflict=避免衝突@後面接 Ving，不接 to V\n\
await@@@await trial=等待審判;await the results=等待結果@及物，不加 for：await N ＝ wait for N\n\
awake@~ to N=意識到:the danger@@stay awake=保持清醒;wide awake=完全清醒;keep sb. awake=讓某人睡不著@當補語，放 be 動詞後面，不放名詞前面\n\
awaken@~ to N=意識到:the danger;~ sb. to N=使某人意識到:the problem@@awaken interest=喚起興趣\n\
award@~ for N=…的獎:best actor, bravery;be awarded to sb.=頒給某人:the winner@~ sb. N=頒…給某人@win an award=得獎;receive an award=領獎;an award ceremony=頒獎典禮\n\
aware@~ of N=意識到、知道:the danger, the problem@~ that S V=知道…@well aware=很清楚;become aware of=開始注意到;raise awareness of=提高對…的意識;environmentally aware=有環保意識\n\
awareness@~ of N=對…的意識:the environment, danger@awareness that S V=意識到…@raise awareness=提高意識;public awareness=大眾意識;self-awareness=自我覺察\n\
away@~ from N=離開、遠離:home, danger@@run away=逃跑;stay away from=遠離…;throw away=丟掉;right away=馬上;far away=遙遠;pass away=去世;give away=贈送\n\
awe@in ~ of N=敬畏:his power@@stand in awe=心生敬畏;awe-inspiring=令人敬畏的\n\
awesome@@@an awesome sight=令人驚嘆的景象;look awesome=看起來很棒\n\
awful@@@feel awful=覺得很糟;an awful lot of=非常多的;smell awful=很難聞\n\
awhile@@@rest awhile=休息一會兒;wait awhile=等一下@awhile 前面不加 for；for a while 才加\n\
awkward@~ with N=不擅長用:his hands@it is ~ to V=做…很尷尬@an awkward silence=尷尬的沉默;feel awkward=覺得尷尬\n\
awkwardly@@@smile awkwardly=尷尬地笑\n\
axis@on its ~=繞著軸心@@the vertical axis=縱軸\n\
baby@@@an unborn baby=未出生的寶寶;have a baby=生小孩;a newborn baby=新生兒;expect a baby=懷孕\n\
babysitter@@@hire a babysitter=請保母\n\
bachelor@@@a bachelor's degree=學士學位\n\
back@~ to N=回到:school, normal;at the ~ of N=在…的後面:the classroom@~ sb. up=支持某人@come back=回來;go back=回去;behind one's back=背著某人;back and forth=來回;back pain=背痛;a backpack=背包\n\
backbone@~ of N=…的支柱:the economy\n\
background@~ in N=…方面的背景:music, business;in the ~=在背景中@@family background=家庭背景;background music=背景音樂;come from a poor background=出身貧窮\n\
backpack@@@carry a backpack=背背包;go backpacking=去自助旅行\n\
backstage@@@go backstage=到後臺;backstage workers=後臺人員\n\
backward@@@look backward=往後看;walk backward=倒著走;backward and forward=來回\n\
backwards@@@count backwards=倒數;walk backwards=倒著走\n\
backyard@in the ~=在後院@@a backyard barbecue=後院烤肉;not in my backyard=鄰避心態\n\
bacon@@@bacon and eggs=培根蛋;bring home the bacon=養家餬口;save one's bacon=使某人脫困\n\
bacteria@@@harmful bacteria=有害細菌;kill bacteria=殺菌@複數名詞，單數是 bacterium\n\
bacterium@@@a harmful bacterium=有害細菌@複數 bacteria 較常用\n\
bad@~ at N/Ving=不擅長:math, singing;~ for N=對…有害:your health, teeth@@a bad habit=壞習慣;bad weather=壞天氣;go bad=壞掉;feel bad about=對…感到過意不去;not bad=不錯\n\
badge@~ of N=…的象徵:honor@@wear a badge=戴徽章;a police badge=警徽;a name badge=名牌\n\
badly@~ in need of N=急需:money@want N badly=非常想要@badly hurt=傷得很重;badly damaged=嚴重損壞\n\
badminton@@@play badminton=打羽毛球;a badminton court=羽球場\n\
bag@~ of N=一袋…:rice@@pack one's bag=打包;a plastic bag=塑膠袋;let the cat out of the bag=洩漏祕密\n\
baggage@@@baggage claim=行李提領處;a piece of baggage=一件行李@不可數\n\
bail@~ N out=幫…脫困;on ~=交保@@post bail=交保\n\
bait@@@take the bait=上鉤;live bait=活餌;click bait=釣魚標題\n\
bake@@@bake a cake=烤蛋糕;baked potatoes=烤馬鈴薯;freshly baked=剛烤好的\n\
bakery@@@a local bakery=當地麵包店;a bakery shop=麵包店\n\
balance@~ between A and B=A 與 B 的平衡:work and life;~ A with B=使 A 與 B 平衡:work with play;off ~=失去平衡;on ~=總的來說;in the ~=懸而未決@@keep one's balance=保持平衡;lose one's balance=失去平衡;a balanced diet=均衡飲食;strike a balance=取得平衡;work-life balance=工作與生活平衡\n\
balcony@on the ~=在陽臺上@@a balcony seat=樓座座位\n\
bald@@@go bald=禿頭;a bald head=光頭;a bald eagle=白頭海鵰\n\
ball@@@play ball=打球;a tennis ball=網球;have a ball=玩得很開心;the ball is in your court=輪到你決定\n\
ballad@@@a folk ballad=民謠;a love ballad=抒情情歌\n\
ballet@@@a ballet dancer=芭蕾舞者;ballet shoes=芭蕾舞鞋;learn ballet=學芭蕾\n\
balloon@@@a hot-air balloon=熱氣球;blow up a balloon=吹氣球;a balloon ride=搭熱氣球\n\
ballot@@@cast a ballot=投票;a secret ballot=不記名投票;a ballot box=投票箱;stuff the ballot box=灌票\n\
bamboo@@@bamboo shoots=竹筍;a bamboo forest=竹林;bamboo chopsticks=竹筷\n\
ban@~ on N=對…的禁令:smoking, plastic bags;~ sb. from N/Ving=禁止某人:driving, the game;be ~ned by N=被…禁止:the government@@lift a ban=解除禁令;impose a ban=實施禁令;be banned=被禁止\n\
banana@@@a bunch of bananas=一串香蕉;go bananas=氣瘋、瘋狂;a banana peel=香蕉皮\n\
band@~ of N=一條…帶子；一群:rubber, thieves@~ together to V=聯合起來做@a rock band=搖滾樂團;a rubber band=橡皮筋;a marching band=行進樂隊\n\
bandage@@@put a bandage on=幫…包紮\n\
bandwagon@@@jump on the bandwagon=跟風\n\
bang@~ on N=猛敲:the door;~ N into N=撞到:his head, the wall@@a loud bang=砰的一聲\n\
bank@~ on N=指望:his help;in the ~=在銀行@@a bank account=銀行帳戶;a blood bank=血庫;rob a bank=搶銀行;river bank=河岸\n\
banker@@@an investment banker=投資銀行家\n\
bankrupt@@@go bankrupt=破產;be declared bankrupt=被宣告破產\n\
bankruptcy@on the verge of ~=瀕臨破產:the company is@@file for bankruptcy=聲請破產;declare bankruptcy=宣告破產\n\
banner@under the ~ of N=打著…的旗號:freedom@@a welcome banner=歡迎布條;a banner ad=橫幅廣告\n\
banquet@@@a wedding banquet=喜宴;a state banquet=國宴;hold a banquet=舉辦宴會\n\
bar@~ sb. from N/Ving=禁止某人:entering@@a bar of chocolate=一條巧克力;behind bars=坐牢;a snack bar=小吃店;raise the bar=提高標準\n\
barbarian@@@barbarian tribes=蠻族;act like a barbarian=舉止野蠻\n\
barbecue@@@have a barbecue=烤肉;barbecue sauce=烤肉醬\n\
barber@@@a barber shop=理髮店;go to the barber's=去理髮\n\
barbershop@@@a barbershop on the corner=街角的理髮店\n\
bare@with one's ~ hands=赤手空拳@@bare feet=光腳;the bare minimum=最低限度\n\
barely@@can ~ V=幾乎不能…@barely enough=勉強夠;barely survive=勉強存活@已含否定，不再加 not\n\
bargain@~ with sb.=與某人討價還價:the seller;~ over N=為…議價:the price;~ for N=預料到:more than he did@@a real bargain=真划算;bargain hunting=撿便宜;more than one bargained for=始料未及\n\
bargaining@@@a bargaining chip=談判籌碼;bargaining power=議價能力\n\
bark@~ at sb.=對某人吠:strangers@@his bark is worse than his bite=刀子口豆腐心;bark up the wrong tree=找錯對象\n\
barley@@@barley tea=麥茶;a field of barley=一片大麥田\n\
barn@@@a cow barn=牛舍;a barn owl=倉鴞\n\
baron@@@an oil baron=石油大亨\n\
barrel@~ of N=一桶…:oil, beer@@a barrel of oil=一桶石油;the bottom of the barrel=最差的部分;over a barrel=任人擺布\n\
barren@~ of N=缺乏:ideas@@barren land=貧瘠的土地\n\
barrier@~ to N=…的障礙:success, communication;~ between A and B=A 與 B 的隔閡:them@@a language barrier=語言障礙;break down barriers=打破藩籬\n\
bartender@@@work as a bartender=當酒保\n\
base@~ N on N=把…建立在:his experience;be based on N=以…為根據:facts, a true story;be based in N=總部設在:London@@a military base=軍事基地\n\
baseball@@@play baseball=打棒球;a baseball game=棒球賽;a baseball fan=棒球迷@運動名稱前不加 the\n\
based@~ on N=根據:facts, a novel;~ in N=總部設在:London@@be based on=以…為基礎\n\
basement@in the ~=在地下室@@a basement parking lot=地下停車場\n\
basic@~ to N=對…很基本:survival@@basic needs=基本需求;basic skills=基本技能;basic rights=基本權利;back to basics=回歸基本\n\
basically@@@basically the same=基本上一樣\n\
basin@@@a wash basin=洗臉盆;a river basin=流域;the Taipei Basin=臺北盆地\n\
basis@on the ~ of N=以…為基礎:the results;on a … ~=以…方式:daily, regular@@the basis for=…的基礎\n\
basket@@@a basket of fruit=一籃水果;a shopping basket=購物籃;put all your eggs in one basket=孤注一擲\n\
basketball@@@a basketball team=籃球隊;play basketball=打籃球;a basketball court=籃球場\n\
bass@@@a bass guitar=貝斯;play the bass=彈貝斯;a bass voice=低音嗓\n\
bat@@@a baseball bat=球棒;as blind as a bat=視力很差;without batting an eye=眼睛都不眨一下\n\
batch@a ~ of N=一批:cookies, letters\n\
bath@@@take a bath=洗澡;have a bath=泡澡;a hot bath=熱水澡;a bathroom=浴室@淋浴是 take a shower\n\
bathe@~ N in N=使浸在…中:water, sunlight@@bathe a baby=幫嬰兒洗澡;a bathing suit=泳衣@名詞 bath\n\
bathroom@in the ~=在浴室、廁所@@go to the bathroom=上廁所;a public bathroom=公共廁所\n\
bathtub@in the ~=在浴缸裡@@fill the bathtub=放滿浴缸的水\n\
batter@@@be battered by the storm=被暴風雨重創\n\
battered@@@a battered old car=破舊的車;battered women=受虐婦女\n\
battery@@@charge a battery=充電;the battery is dead=電池沒電了;battery life=電池續航力\n\
battle@~ against N=對抗…:cancer, crime;~ for N=爭取…的戰鬥:freedom;~ with N=與…搏鬥:illness@@fight a losing battle=打必輸的仗;win a battle=打勝仗\n\
battlefield@on the ~=在戰場上@@die on the battlefield=戰死沙場\n\
bay@@@keep sth. at bay=不讓…接近;a bay window=凸窗;San Francisco Bay=舊金山灣\n\
beach@on the ~=在海灘上@@go to the beach=去海邊;a sandy beach=沙灘;a beach towel=海灘巾\n\
bead@@@glass beads=玻璃珠;beads of sweat=汗珠;a string of beads=一串珠子\n\
beam@~ at sb.=對某人眉開眼笑:the baby@@a beam of light=一道光\n\
bean@@@coffee beans=咖啡豆;green beans=四季豆;spill the beans=洩漏秘密;full of beans=精力充沛\n\
bear@~ with sb.=對某人有耐心:me@can't ~ to V/Ving=受不了做@bear in mind=記在心上;bear fruit=有成果;be born in=出生於;bear the cost=負擔費用@三態 bear-bore-borne（出生用 born）\n\
beard@@@grow a beard=留鬍子;shave off one's beard=刮掉鬍子\n\
beast@@@a wild beast=野獸;Beauty and the Beast=美女與野獸;beast of burden=馱獸\n\
beat@~ sb. at N=在…打敗某人:chess;~ sb. by N=以…之差打敗某人:two points@@beat the drum=打鼓;one's heart beats=心跳;beat around the bush=拐彎抹角;you can't beat that=無可匹敵@beat 打敗「人」；win 贏得「比賽」\n\
beautiful@@it is ~ to V=做…很美@beautiful scenery=美麗的風景\n\
beautify@@@beautify the city=美化市容;beautify the environment=美化環境\n\
beauty@~ of N=…的美:nature, the city@@natural beauty=自然美;beauty is in the eye of the beholder=情人眼裡出西施;beauty is only skin-deep=美貌只是膚淺的;the beauty of it is=它的好處是…\n\
because@~ of N=因為:the rain, his illness@~ S V=因為…@partly because=部分因為;that's because=那是因為@because 接句子；because of 接名詞；不和 so 同時用\n\
beckon@~ to sb.=向某人招手@~ sb. to V=招手要某人做\n\
become@what ~s of N=…後來怎麼了:him@~ adj./N=變成…@become aware of=意識到;become popular=變流行;become a teacher=成為老師\n\
bed@in ~=在床上;out of ~=起床@@go to bed=上床睡覺;make the bed=鋪床;get out of bed=下床\n\
bedroom@in the ~=在臥室@@a master bedroom=主臥室;a bedroom window=臥室窗戶\n\
bedside@at sb.'s ~=在某人床邊@@a bedside table=床頭櫃;a bedside lamp=床頭燈\n\
bee@@@as busy as a bee=非常忙碌;a honey bee=蜜蜂;a spelling bee=拼字比賽\n\
beef@@@beef noodles=牛肉麵;roast beef=烤牛肉;beef up=加強@不可數\n\
beep@@@hear a beep=聽到嗶聲;beep at=對…按喇叭\n\
beer@@@a glass of beer=一杯啤酒;draft beer=生啤酒;ginger beer=薑汁汽水\n\
beetle@@@a stag beetle=鍬形蟲;a beetle's shell=甲蟲的殼\n\
before@@~ Ving=在做…之前;it won't be long ~ S V=不久就會…@the day before yesterday=前天;before long=不久;as before=和以前一樣\n\
beforehand@@@prepare beforehand=事先準備;two days beforehand=兩天前先\n\
beg@~ for N=乞求:money, mercy;~ sb. for N=向某人乞求:help@beg sb. to V=懇求某人做@I beg your pardon=請再說一次\n\
beggar@@@Beggars can't be choosers.=沒得挑;a street beggar=街頭乞丐\n\
begin@~ in N=在…開始:1990, childhood;~ with N=從…開始:a joke, the letter A;~ by Ving=先從…做起:thanking everyone;to ~ with=首先@~ to V=開始做;~ Ving=開始做@begin one's career=開始職業生涯;at the beginning of=在…的開頭;from beginning to end=從頭到尾\n\
beginner@~ in N=…的初學者:cooking@@beginner's luck=新手運氣;a complete beginner=完全的新手\n\
behalf@on ~ of N=代表、為了:the class, the company;on sb.'s ~=代表某人@@speak on behalf of=代表…發言\n\
behave@~ toward sb.=對待某人:others@~ as if S V=表現得好像…@behave oneself=守規矩;behave well=表現良好;badly behaved=沒規矩的\n\
behavior@~ toward N=對…的行為:others@@good behavior=良好行為;be on one's best behavior=表現得很乖;change one's behavior=改變行為@多為不可數\n\
behavioral@@@behavioral problems=行為問題\n\
behind@~ N=在…後面；落後:the door, schedule@@leave behind=留下、忘了帶;fall behind=落後;behind the scenes=幕後;behind schedule=進度落後\n\
behold@@@a sight to behold=值得一看的景象@三態 behold-beheld-beheld\n\
being@@for the time ~=暫時@human beings=人類;come into being=形成、產生;well-being=福祉;living beings=生物\n\
belief@~ in N=對…的信念:God, himself;beyond ~=難以置信@~ that S V=…的信念@hold a belief=抱持信念;popular belief=普遍的看法;religious beliefs=宗教信仰\n\
believe@~ in N/Ving=相信…（的存在、價值）；信任:God, ghosts, yourself@~ that S V=相信…;it is ~d that S V=人們相信…;be ~d to V=據信…@believe it or not=信不信由你;hard to believe=難以置信@believe sb. 相信他說的話；believe in sb. 信任他這個人\n\
believer@~ in N=相信…的人:hard work, God@@a firm believer=堅信者\n\
bell@@@ring the bell=按鈴;ring a bell=聽起來耳熟;an alarm bell=警鈴;a doorbell=門鈴\n\
belly@@@a beer belly=啤酒肚;belly dancing=肚皮舞;on an empty belly=空腹\n\
belong@~ to N=屬於:me, the club;~ in N=應該放在:the kitchen@@a sense of belonging=歸屬感;personal belongings=個人物品@不用進行式、被動\n\
belonging@@@a sense of belonging=歸屬感;personal belongings=個人物品@物品用複數 belongings\n\
belongings@@@personal belongings=個人物品;pack one's belongings=打包行李@複數名詞\n\
beloved@~ by N=受…喜愛的:children@@one's beloved family=摯愛的家人\n\
below@~ N=在…之下:zero, average@@below average=低於平均;below zero=零度以下;see below=見下文\n\
belt@@@a seat belt=安全帶;fasten your seat belt=繫好安全帶;tighten one's belt=節省開支\n\
bench@on a ~=在長椅上@@a park bench=公園長椅;on the bench=坐冷板凳\n\
bend@~ down=彎下腰;~ over N=俯身在…上:the desk@@bend the rules=通融;bend one's knees=彎膝蓋@三態 bend-bent-bent\n\
beneath@@@beneath the surface=表面之下;beneath one's dignity=有失身分\n\
beneficial@~ to N=對…有益:health, students;~ for N=對…有好處:the environment@it is ~ to V=做…有好處@mutually beneficial=互惠的\n\
benefit@~ of N/Ving=…的好處:exercise;~ from N/Ving=從…受益:the plan, reading daily;for the ~ of sb.=為了…的利益:the poor;of ~ to sb.=對某人有益:students@@health benefits=健康上的好處;benefit greatly from=從…獲益良多@A benefit B＝A 對 B 有益；B benefit from A＝B 從 A 受益\n\
berry@@@wild berries=野莓;pick berries=採莓果\n\
beside@~ N=在…旁邊:me, the window@@beside the point=離題;beside oneself with=因…而失控@beside 在旁邊；besides 除…之外還有\n\
besides@@~ N/Ving=除了…還有@@besides 是「除了…還有」；except 是「除了…都」\n\
besiege@be ~d by/with N=被…包圍:reporters, questions@@a besieged city=被圍的城市\n\
best@~ of N=…中最好的:all@do one's ~ to V=盡力做@do one's best=盡力;at best=充其量;best friend=最好的朋友;make the best of=善用…;all the best=祝一切順利\n\
bestseller@@@a bestseller list=暢銷書排行榜;an international bestseller=國際暢銷書\n\
bet@~ on N=下注；打賭:the race;~ N on N=把（錢）押在:money, the team@I bet (that) S V=我敢說…@make a bet=打賭;you bet=當然@三態 bet-bet-bet\n\
betray@~ N to N=把…出賣給:secrets, the enemy@@betray one's trust=辜負信任;feel betrayed=感到被背叛\n\
better@~ than N=比…好:nothing@had ~ V=最好做@get better=變好;better off=處境更好;for better or worse=無論好壞;better late than never=遲做總比不做好;better and better=越來越好\n\
between@~ A and B=在 A 和 B 之間:Monday, Friday@@the difference between=…之間的差別;in between=在中間;between you and me=你知我知@兩者用 between，三者以上用 among\n\
beverage@@@alcoholic beverages=酒類;hot beverages=熱飲\n\
beware@~ of N=小心:the dog, pickpockets@beware of Ving=小心別…@@只用原形，沒有過去式、進行式\n\
bewilder@be ~ed by N=被…弄糊塗:the rules@@a bewildering choice=令人眼花撩亂的選擇\n\
beyond@~ N=超出…:my ability, control@@beyond doubt=無疑地;beyond description=難以形容;beyond one's control=無法控制;beyond recognition=面目全非\n\
bias@~ against N=對…的偏見:women;~ toward N=偏袒:the rich@@gender bias=性別偏見;without bias=不帶偏見;be biased=有偏見的\n\
biblical@@@a biblical story=聖經故事\n\
bicycle@by ~=騎腳踏車@@ride a bicycle=騎腳踏車;a bicycle lane=自行車道\n\
bid@~ for N=競標、出價:the painting;in a ~ to V=為了…@~ to V=努力爭取做@bid farewell to=向…道別\n\
big@@@a big city=大城市;a big deal=大事;a big problem=大問題;make a big difference=影響很大;the big picture=大局;big business=大企業\n\
bike@by ~=騎腳踏車@@ride a bike=騎腳踏車;a bike lane=自行車道;a mountain bike=登山車;bike sharing=共享單車\n\
bikini@@@wear a bikini=穿比基尼\n\
bilateral@@@bilateral talks=雙邊會談\n\
bilingual@~ in N=會說…兩種語言:English and French@@bilingual education=雙語教育;a bilingual dictionary=雙語字典\n\
bill@~ for N=…的帳單:dinner, repairs@@pay the bill=付帳;an electricity bill=電費單;pass a bill=通過法案;split the bill=各付各的\n\
billion@~s of N=數十億的:dollars, people@@one billion=十億@數字後不加 s：three billion\n\
billionaire@@@a self-made billionaire=白手起家的億萬富翁\n\
bin@@@a recycling bin=回收桶;a trash bin=垃圾桶;throw sth. in the bin=丟進垃圾桶\n\
bind@be bound by N=受…約束:the rules, law;~ N to N=把…綁在:the tree@be bound to V=一定會做@@三態 bind-bound-bound\n\
biodegradable@@@biodegradable plastic=可分解塑膠\n\
biography@~ of N=…的傳記:Steve Jobs@@write a biography=寫傳記;a short biography=簡短生平\n\
biological@@@a biological clock=生理時鐘;biological differences=生理差異;biological diversity=生物多樣性;biological parents=親生父母\n\
biologist@@@a marine biologist=海洋生物學家\n\
biology@@@marine biology=海洋生物學;a biology teacher=生物老師;molecular biology=分子生物學\n\
bird@@@bird watching=賞鳥;kill two birds with one stone=一石二鳥;an early bird=早起的人;bird flu=禽流感\n\
birth@from ~=從出生起@@birth order=出生順序;give birth to=生下…;date of birth=出生日期;the birth rate=出生率\n\
birthday@on one's ~=在某人生日那天@@a birthday party=生日派對;a birthday present=生日禮物;celebrate one's birthday=慶生\n\
biscuit@@@a packet of biscuits=一包餅乾;chocolate biscuits=巧克力餅乾@英式；美式用 cookie\n\
bishop@@@the Bishop of=…的主教\n\
bison@@@a herd of bison=一群野牛@單複數同形\n\
bit@a ~ of N=一點點…:luck, advice;~ by ~=一點一點地@a ~ + adj.=有點…@not a bit=一點也不;quite a bit of=相當多的\n\
bite@~ into N=咬下:an apple;~ off N=咬掉:a piece@@have a bite=吃一口;bite one's nails=咬指甲;bite off more than one can chew=貪多嚼不爛;a mosquito bite=蚊子咬@三態 bite-bit-bitten\n\
bitter@~ about N=對…憤恨:losing the job@@a bitter experience=痛苦的經驗;taste bitter=嚐起來苦\n\
bitterly@@@bitterly cold=酷寒;complain bitterly=抱怨連連;bitterly disappointed=極失望\n\
bitterness@@@without bitterness=不帶怨恨\n\
bizarre@@it is ~ that S V=…很怪@a bizarre story=怪異的故事\n\
black@in ~=穿黑色衣服@@black tea=紅茶;black and white=黑白;the black market=黑市;a black hole=黑洞;a black sheep=害群之馬\n\
blackboard@on the ~=在黑板上@@write on the blackboard=寫在黑板上\n\
blackout@@@a power blackout=停電;suffer a blackout=昏厥\n\
blade@~ of grass=一片草葉@@a razor blade=刮鬍刀片;a sharp blade=銳利的刀刃;shoulder blade=肩胛骨\n\
blame@~ sb. for N/Ving=為…怪某人:the accident, being late;~ sth. on sb.=把…怪到某人頭上:the weather, others@@be to blame for=要為…負責;take the blame=承擔責任;put the blame on=怪罪於@blame 人 for 事；blame 事 on 人\n\
bland@@@bland food=清淡無味的食物;a bland diet=清淡飲食\n\
blank@@@fill in the blanks=填空;go blank=腦袋一片空白;a blank look=茫然的表情\n\
blanket@@@a warm blanket=溫暖的毯子;a wet blanket=掃興的人;a blanket of snow=一層白雪\n\
blare@~ out=大聲播放@@music blares=音樂大聲作響\n\
blast@~ off=（火箭）升空@@have a blast=玩得很開心;a bomb blast=炸彈爆炸;at full blast=音量開到最大\n\
blaster@@@a sand blaster=噴砂機\n\
blaze@~ through N=大火燒過:the forest@@a blazing sun=烈日\n\
bleach@@@bleach one's hair=漂髮\n\
bleak@@@a bleak future=黯淡的未來;bleak weather=陰冷的天氣\n\
bleed@~ from N=從…流血:the nose;~ to death=失血過多而死@@one's nose bleeds=流鼻血@三態 bleed-bled-bled\n\
blend@~ A with B=把 A 和 B 混合:milk with sugar;~ in with N=融入:the crowd;~ into N=融入:the background;a ~ of N=…的混合:old and new\n\
bless@be ~ed with N=幸運擁有:good health, talent@@God bless you=上帝保佑你\n\
blessing@~ for N=對…是福氣:the family@@a blessing in disguise=因禍得福;count one's blessings=知足感恩\n\
blind@~ to N=對…視而不見:his faults@@a blind date=盲目約會;go blind=失明;the blind=盲人\n\
blindfold@@@be blindfolded=被矇住眼睛\n\
blindness@@@color blindness=色盲;cause blindness=造成失明\n\
blink@~ at N=對著…眨眼:the light@@in the blink of an eye=一眨眼;without blinking=眼睛眨也不眨\n\
blizzard@in a ~=在暴風雪中@@a severe blizzard=強烈暴風雪\n\
block@~ N from N=擋住…:view@@block the road=擋住道路;two blocks away=兩條街外;block sb.'s way=擋住某人的路\n\
blockage@~ in N=…的阻塞:the pipe, the artery\n\
blog@@@write a blog=寫部落格;a blog post=部落格文章;a travel blog=旅遊部落格\n\
blogger@@@a food blogger=美食部落客;a travel blogger=旅遊部落客\n\
blond@@@blond hair=金髮;natural blond=天生金髮\n\
blood@@@blood type=血型;blood pressure=血壓;blood cells=血球;blood sugar=血糖;give blood=捐血;lose blood=失血@不可數\n\
bloodshed@@@avoid bloodshed=避免流血;end the bloodshed=停止流血衝突\n\
bloodstream@into the ~=進入血液@@enter the bloodstream=進入血液\n\
bloody@@@a bloody nose=流鼻血;a bloody war=血腥的戰爭;bloody battles=血戰\n\
bloom@in (full) ~=盛開@@come into bloom=開花\n\
blossom@in full ~=盛開:the trees are;~ into N=發展成:a star@@cherry blossoms=櫻花\n\
blot@~ out N=遮蔽、抹去:the sun\n\
blouse@@@a silk blouse=絲質上衣;a white blouse=白色上衣\n\
blow@~ out=吹熄;~ up=爆炸；吹氣；放大;~ away=吹走@@blow one's nose=擤鼻涕;a blow to=對…的打擊@三態 blow-blew-blown\n\
blue@in ~=穿藍色衣服@@feel blue=心情憂鬱;out of the blue=突然;once in a blue moon=很少;blue collar=藍領的\n\
blueprint@~ for N=…的藍圖:success, the future@@draw up a blueprint=擬定藍圖\n\
bluff@@@call sb.'s bluff=要某人攤牌\n\
blunder@@@make a blunder=犯大錯;a serious blunder=嚴重的錯誤\n\
blunt@~ about N=對…直言:the risks@to be blunt=老實說\n\
blur@@@blur the line between=使…的界線模糊;blurred vision=視線模糊;a blur=模糊的影像\n\
blurry@@@blurry vision=視線模糊;a blurry photo=模糊的照片\n\
blurt@~ out N=脫口說出:the secret, the answer\n\
blush@~ with N=因…臉紅:shame;~ at N=聽到、看到…而臉紅:the thought@@make sb. blush=使某人臉紅\n\
board@on ~=在（船、飛機）上@@a bulletin board=布告欄;the board of directors=董事會;board a plane=登機\n\
boast@~ about N=吹噓:his success;~ of N=自誇:his strength@~ that S V=吹噓…@the city boasts a park=這城市以擁有公園自豪\n\
boat@by ~=搭船;on a ~=在船上@@in the same boat=處境相同;row a boat=划船;a fishing boat=漁船\n\
bodily@@@bodily harm=身體傷害;bodily functions=身體機能\n\
body@@@the human body=人體;body weight=體重;body language=肢體語言;body temperature=體溫;body and mind=身心\n\
bodyguard@@@a personal bodyguard=貼身保鑣;hire a bodyguard=僱保鑣\n\
boil@~ down to N=歸結為:money@@boiling water=滾水;a boiled egg=水煮蛋;come to a boil=煮沸;make one's blood boil=使某人大怒\n\
boiled@@@a boiled egg=水煮蛋;boiled water=開水\n\
bold@@be bold enough to V=大膽到敢…@a bold move=大膽的舉動;in bold=用粗體\n\
boldly@@@speak boldly=大膽發言\n\
bolt@~ the door=閂上門;~ out of N=衝出:the room@@nuts and bolts=基本要點;a bolt from the blue=晴天霹靂;a lightning bolt=閃電;bolt upright=筆直地\n\
bomb@@@an atomic bomb=原子彈;drop a bomb=投下炸彈;a bomb explodes=炸彈爆炸\n\
bomber@@@a suicide bomber=自殺炸彈客;a fighter bomber=戰鬥轟炸機\n\
bond@~ between A and B=A 與 B 的情感連結:mother and child;~ with sb.=與某人建立感情:the baby@@a strong bond=深厚的情感;form a bond=建立連結\n\
bone@@@break a bone=骨折;skin and bones=瘦得皮包骨;bone marrow=骨髓;a bone of contention=爭論點\n\
bonfire@@@light a bonfire=點營火;sit around a bonfire=圍著營火\n\
bonus@@@a year-end bonus=年終獎金;an added bonus=額外的好處\n\
book@~ about N=關於…的書:animals;~ on N=關於…的（專業）書:history;by ~=訂位:phone@@read a book=看書;a comic book=漫畫書;book a room=訂房;book a ticket=訂票;be fully booked=客滿\n\
bookcase@@@a tall bookcase=高書櫃\n\
booklet@@@an information booklet=說明小冊子;an instruction booklet=使用說明書;a test booklet=試題本\n\
bookmark@@@bookmark a page=加入書籤\n\
bookseller@@@an online bookseller=網路書商\n\
bookshelf@on the ~=在書架上@@a wooden bookshelf=木書架\n\
bookshop@@@a secondhand bookshop=二手書店\n\
bookstore@@@a second-hand bookstore=二手書店;an online bookstore=網路書店\n\
boom@~ in N=…的暴增:tourism, population@@the baby boom=嬰兒潮;business is booming=生意興隆\n\
boost@~ to N=對…的提升:the economy@@boost confidence=增強信心;boost the economy=振興經濟;boost the immune system=增強免疫力;give a boost to=促進…\n\
boot@~ up=開機:the computer@@a pair of boots=一雙靴子;hiking boots=登山靴;get the boot=被解僱;to boot=而且、加上\n\
booth@@@a phone booth=電話亭;a ticket booth=售票亭;a voting booth=投票亭;a photo booth=拍貼機\n\
border@~ between A and B=A 與 B 的邊界:the US and Mexico;on the ~ of N=在…的邊界:France;~ on N=近似:madness@@cross the border=越過邊界;border control=邊境管制\n\
borderline@@@a borderline case=模稜兩可的個案;on the borderline=在邊緣\n\
bore@~ sb. with N=用…讓人無聊:long stories;be bored with N=對…厭煩:his job;be bored by N=對…感到無聊:the speech@@bored to death=無聊死了@人覺得無聊用 bored，東西無聊用 boring\n\
bored@~ with N=對…感到無聊:my job@@bored to death=無聊死了@人用 bored；事情用 boring\n\
boredom@out of ~=出於無聊@@die of boredom=無聊死了;relieve boredom=解悶\n\
boring@@it is ~ to V=做…很無聊@a boring lecture=無聊的演講\n\
born@be born in N=出生於（年、地方）:2008, Tainan;be born on N=出生於（日期）:May 1;be born with N=天生有:a talent;be born into N=出生於（家庭）:a poor family@be ~ to V=天生要做@a born leader=天生的領袖\n\
borrow@~ N from N=向…借（入）:the library, a friend@@borrow money=借錢;borrow a book=借書@borrow 借入 from；lend 借出 to\n\
bosom@@@a bosom friend=知心好友;in the bosom of=在…的懷抱中\n\
boss@~ sb. around=對某人頤指氣使@@one's boss=某人的老闆;be one's own boss=自己當老闆\n\
bossy@@@a bossy sister=愛指使人的姊姊\n\
both@~ of N=兩者都:them, my parents@@both A and B=A 和 B 都;both sides=雙方@both...not＝不是兩者都；兩者都不用 neither\n\
bother@~ sb. with N=用…煩某人:questions;~ about N=為…煩惱:it@don't ~ to V=不必費心做;~ Ving=費心做@it bothers me that=…讓我困擾;can't be bothered=懶得做\n\
bottle@~ of N=一瓶…:water;~ up N=壓抑:his feelings@@a plastic bottle=塑膠瓶;a reusable bottle=環保水瓶\n\
bottom@at the ~ of N=在…底部:the page, the sea@@from the bottom of one's heart=衷心地;the bottom line=底線、重點\n\
boulder@@@a huge boulder=巨石\n\
boulevard@@@Sunset Boulevard=日落大道;a wide boulevard=寬闊的林蔭大道\n\
bounce@~ off N=從…彈開:the wall;~ back=恢復、振作\n\
bound@~ for N=前往:Tokyo;~ by N=受…約束:the law@be ~ to V=一定會做@out of bounds=禁止進入、出界\n\
boundary@~ between A and B=A 與 B 的界線:the two countries@@push the boundaries=突破界限;set boundaries=設下界線\n\
bounty@@@a bounty hunter=賞金獵人;nature's bounty=大自然的恩賜\n\
bouquet@~ of N=一束…:roses, flowers@@throw the bouquet=拋捧花\n\
boutique@@@a fashion boutique=時裝精品店;a boutique hotel=精品旅館\n\
bow@~ to N=向…鞠躬；屈服於:the audience, pressure@@take a bow=鞠躬謝幕;bow one's head=低頭;a bow tie=領結;a bow and arrow=弓箭\n\
bowl@@@a bowl of rice=一碗飯;a salad bowl=沙拉碗;a soup bowl=湯碗\n\
bowling@@@go bowling=去打保齡球;a bowling ball=保齡球;a bowling alley=保齡球館\n\
box@~ of N=一箱、一盒…:chocolates@@an empty box=空箱子;think outside the box=跳脫框架思考;a lunch box=便當盒\n\
boxer@@@a heavyweight boxer=重量級拳擊手;a professional boxer=職業拳擊手;boxer shorts=四角褲\n\
boxing@@@a boxing match=拳擊賽;boxing gloves=拳擊手套;Boxing Day=節禮日（12/26）\n\
boy@@@a little boy=小男孩;boy scout=童子軍;a boyfriend=男朋友\n\
boycott@~ of N=對…的抵制:the company@@boycott products=抵制產品\n\
boyfriend@@@an ex-boyfriend=前男友;have a boyfriend=有男朋友\n\
brace@~ oneself for N=為…做好準備:bad news\n\
bracelet@@@a gold bracelet=金手鐲;wear a bracelet=戴手環\n\
brag@~ about N/Ving=吹噓:his car, winning@~ that S V=吹噓說…\n\
brain@part of the ~=大腦的一部分@@use one's brain=動腦;brain damage=腦部損傷;pick sb.'s brain=請教某人;brain drain=人才外流\n\
brainchild@~ of N=…的心血結晶:the engineer\n\
brake@@@slam on the brakes=緊急煞車;put on the brakes=煞車\n\
branch@~ of N=…的分支、分店:science, the bank@@branch out into=拓展到…\n\
brand@@@brand new=全新的;a famous brand=名牌;brand loyalty=品牌忠誠度;a brand name=品牌名\n\
brass@@@a brass band=銅管樂隊;top brass=高級官員;get down to brass tacks=談正事\n\
brave@@be ~ enough to V=夠勇敢做@a brave act=勇敢的行為;put on a brave face=強裝鎮定\n\
bravely@@@fight bravely=勇敢奮戰\n\
bravery@@@show bravery=展現勇氣;an act of bravery=勇敢的行為\n\
breach@~ of N=違反:contract, the law;in ~ of N=違反:the rules@@breach a contract=違約;a security breach=資安漏洞\n\
bread@@@a loaf of bread=一條麵包;a slice of bread=一片麵包;bread and butter=主要生計;bake bread=烤麵包@不可數\n\
breadth@~ of N=…的廣度:knowledge@@the length and breadth of=…的各地\n\
break@~ down=故障、崩潰;~ into N=闖入；突然…起來:the house, tears;~ N into N=把…分成:small pieces;~ out=（戰爭、火災、疾病）爆發;~ up with sb.=與某人分手:his girlfriend;~ through N=突破:the barrier@@take a break=休息一下;break the law=犯法;break a promise=食言;break a record=破紀錄;break the ice=打破僵局@三態 break-broke-broken；break out 沒有被動\n\
breakable@@@breakable items=易碎物品\n\
breakdown@~ of N=…的瓦解:communication;~ in N=…的中斷:talks@@a nervous breakdown=精神崩潰\n\
breakfast@for ~=當早餐;at ~=早餐時@@have breakfast=吃早餐;skip breakfast=不吃早餐@三餐前不加 a/the\n\
breakthrough@~ in N=…的突破:science, cancer research@@make a breakthrough=取得突破;a medical breakthrough=醫學突破\n\
breakup@~ of N=…的瓦解、分手:their marriage\n\
breast@@@breast cancer=乳癌;chicken breast=雞胸肉;breast-feed=餵母乳;breast milk=母乳\n\
breastfeed@@@breastfeed a baby=餵母乳\n\
breath@out of ~=喘不過氣@@take a deep breath=深呼吸;hold one's breath=屏住呼吸;catch one's breath=喘口氣;take one's breath away=令人驚豔;bad breath=口臭\n\
breathe@~ in=吸氣;~ out=吐氣@@breathe deeply=深呼吸;breathe fresh air=呼吸新鮮空氣\n\
breathtaking@@@breathtaking views=令人屏息的美景;breathtaking beauty=驚人的美\n\
breed@~ in N=在…繁殖:spring@@a breed of dog=狗的品種;breeding season=繁殖季節@三態 breed-bred-bred\n\
breeder@@@a dog breeder=養狗業者\n\
breeze@@@a gentle breeze=微風;a sea breeze=海風\n\
brevity@for ~=為了簡潔@@brevity is the soul of wit=言以簡潔為貴\n\
brew@@@brew coffee=煮咖啡;brew beer=釀啤酒;a storm is brewing=暴風雨醞釀中\n\
bribe@~ sb. with N=用…賄賂某人:money@bribe sb. to V=賄賂某人做@take bribes=收賄;offer a bribe=行賄\n\
bribery@@@bribery and corruption=賄賂與貪汙\n\
brick@@@a brick wall=磚牆;hit a brick wall=碰壁;brick by brick=一磚一瓦地;a brick house=磚屋\n\
bride@@@the bride and groom=新郎新娘;a bride-to-be=準新娘;kiss the bride=親吻新娘\n\
bridge@~ over N=橫跨…的橋:the river;~ between A and B=A 與 B 間的橋樑:the two cultures@@a suspension bridge=吊橋;bridge the gap=縮小差距;build bridges=建立關係;cross the bridge=過橋\n\
brief@in ~=簡言之;~ sb. on N=向某人簡報:the plan@to be ~=簡單來說@a brief introduction=簡介;a brief visit=短暫拜訪;keep it brief=長話短說\n\
briefcase@@@a leather briefcase=皮製公事包;carry a briefcase=提公事包\n\
briefly@@@speak briefly=簡短發言;briefly describe=簡述;put briefly=簡言之\n\
bright@@@bright colors=鮮豔的顏色;a bright future=光明的前途;a bright idea=好點子;look on the bright side=往好處想\n\
brighten@~ up N=使…更明亮、更有生氣:the room@@brighten one's day=使某人一天愉快\n\
brightly@@@shine brightly=明亮地照耀;brightly lit=燈火通明的;brightly colored=色彩鮮豔的\n\
brilliant@~ at N=擅長:physics@@a brilliant idea=絕佳的主意;a brilliant scientist=傑出的科學家\n\
bring@~ N to N=把…帶到:school, me;~ about N=造成:changes;~ up N=養育；提出（話題）:children, the issue;~ back N=帶回；喚起:memories@~ sb. N=帶…給某人@bring out the best in=使…發揮所長;bring N to an end=結束…;bring down the price=降價@三態 bring-brought-brought\n\
brink@on the ~ of N=瀕臨:war, extinction\n\
brisk@@@a brisk walk=快走;brisk business=生意興隆\n\
broad@@@a broad range of=範圍廣泛的…;in broad daylight=光天化日之下;broad shoulders=寬闊的肩膀;a broad view=宏觀視野\n\
broadband@@@a broadband connection=寬頻連線\n\
broadcast@~ on N=在…播出:TV, the radio@@a live broadcast=現場直播;be broadcast live=現場直播@三態 broadcast-broadcast-broadcast\n\
broaden@@@broaden one's horizons=拓展視野;broaden one's mind=開闊心胸\n\
broadly@@@broadly speaking=大致來說;smile broadly=咧嘴笑;broadly similar=大致相似\n\
brochure@@@a travel brochure=旅遊手冊;a free brochure=免費小冊子\n\
broil@@@broiled fish=烤魚;broil the steak=烤牛排@美式；英式用 grill\n\
broke@@@go broke=破產;flat broke=身無分文@這裡是形容詞「沒錢的」；也是 break 的過去式\n\
broker@@@a real estate broker=房屋仲介;a stock broker=股票經紀人\n\
bronze@@@a bronze medal=銅牌;the Bronze Age=青銅器時代;a bronze statue=銅像\n\
brood@~ over/about N=悶悶地想:his mistake@@a brood of chicks=一窩小雞\n\
brook@@@a babbling brook=潺潺小溪;brook no delay=不容延遲\n\
broom@@@sweep with a broom=用掃帚掃;a new broom sweeps clean=新官上任三把火\n\
broth@@@chicken broth=雞湯;beef broth=牛肉高湯;Too many cooks spoil the broth.=人多手雜\n\
brother@@@an elder brother=哥哥;a younger brother=弟弟;a twin brother=雙胞胎兄弟\n\
brotherhood@~ of man=四海一家@@a sense of brotherhood=兄弟情誼;the Muslim Brotherhood=穆斯林兄弟會\n\
brow@@@raise one's brows=揚起眉毛（驚訝）;the sweat of one's brow=辛勤勞動\n\
brown@@@brown rice=糙米;brown sugar=紅糖;dark brown=深棕色\n\
browse@~ through N=瀏覽:magazines, the shops@@browse the Internet=瀏覽網路\n\
bruise@~ on N=在…的瘀青:his arm@@cuts and bruises=割傷和瘀青\n\
brunch@@@have brunch=吃早午餐;Sunday brunch=週日早午餐\n\
brush@~ up on N=複習、溫習:his English;~ off N=刷掉；不理會:the dust@@brush one's teeth=刷牙;brush one's hair=梳頭;brush past=擦身而過\n\
brutal@@@a brutal attack=殘暴的攻擊;the brutal truth=殘酷的事實\n\
brutality@@@police brutality=警察暴力\n\
bubble@@@blow bubbles=吹泡泡;bubble tea=珍珠奶茶\n\
buck@@@make a quick buck=賺快錢;pass the buck=推卸責任\n\
bucket@@@a bucket of water=一桶水;kick the bucket=死掉;a drop in the bucket=杯水車薪;a bucket list=死前願望清單\n\
buckle@~ up=繫好安全帶;~ under N=被…壓垮:the pressure@@a belt buckle=皮帶扣\n\
bud@@@nip sth. in the bud=防患於未然;taste buds=味蕾;flower buds=花苞;in bud=含苞待放\n\
budget@~ for N=…的預算:the trip, education;on a ~=預算有限@@a limited budget=有限的預算;a tight budget=預算很緊;cut the budget=刪減預算;over budget=超出預算\n\
buffalo@@@a water buffalo=水牛;a herd of buffalo=一群水牛;Buffalo wings=水牛城辣雞翅\n\
buffet@@@a buffet lunch=自助午餐;an all-you-can-eat buffet=吃到飽自助餐\n\
bug@@@a computer bug=程式錯誤;fix a bug=修正錯誤;a stomach bug=腸胃不適;bug sb.=煩某人\n\
build@~ up=逐漸累積、增強:strength;~ N in N=在…建造:the city;~ N out of N=用…建造:wood;be built of N=以…建成:stone@@build a dam=建水壩;build a relationship=建立關係;build confidence=建立信心@三態 build-built-built\n\
builder@@@a ship builder=造船者;a confidence builder=增加信心的事物\n\
building@@@a tall building=高樓;an old building=老建築;a ten-story building=十層樓的建築;an office building=辦公大樓;a historic building=歷史建築\n\
bulb@@@a light bulb=燈泡;change a bulb=換燈泡;a light bulb moment=靈光一閃\n\
bulge@~ with N=塞滿…而鼓起:books, coins@@bulging eyes=凸眼\n\
bulk@~ of N=大部分的:the work;in ~=大量地:buy\n\
bulky@@@a bulky package=笨重的包裹;bulky waste=大型廢棄物;a bulky sweater=厚重的毛衣\n\
bull@@@take the bull by the horns=勇敢面對;a bull market=牛市;a bull in a china shop=莽撞的人;a bull fight=鬥牛\n\
bullet@@@bite the bullet=咬牙忍耐;a bullet train=子彈列車\n\
bulletin@@@a bulletin board=布告欄;a news bulletin=新聞快報\n\
bully@~ sb. into Ving=脅迫某人做:giving money@@school bullying=校園霸凌;be bullied at school=在學校被霸凌\n\
bump@~ into sb.=碰巧遇到；撞到:an old friend, a chair\n\
bumpy@@@a bumpy road=顛簸的路;a bumpy ride=顛簸的旅程\n\
bun@@@a steamed bun=饅頭、包子;a hamburger bun=漢堡麵包\n\
bunch@~ of N=一串；一群:grapes, kids;~ up=聚成一團@@a bunch of flowers=一束花;the best of the bunch=其中最好的\n\
bundle@~ of N=一捆…:papers, sticks;~ up=穿暖和@@a bundle of joy=新生兒;a bundle of nerves=非常緊張\n\
bunk@@@a bunk bed=上下舖\n\
burden@~ on N=對…的負擔:his family, society;be burdened with N=背負:debt, heavy work@@a heavy burden=沉重的負擔;ease the burden=減輕負擔;a financial burden=經濟負擔\n\
bureau@@@the Central Weather Bureau=中央氣象局;the Federal Bureau of Investigation=聯邦調查局;a travel bureau=旅行社\n\
bureaucracy@@@cut through bureaucracy=突破官僚作風\n\
bureaucrat@@@a government bureaucrat=政府官僚;a faceless bureaucrat=沒人情味的官僚\n\
burger@@@a cheese burger=起司漢堡;burger and fries=漢堡薯條\n\
burglar@@@a burglar alarm=防盜警報器;a cat burglar=飛賊\n\
burial@@@a burial ground=墓地;a burial ceremony=葬禮;burial site=埋葬地\n\
burn@~ down=燒毀;~ out=燒盡；累垮;~ up=燒掉@@burn calories=消耗熱量;burn fuel=燃燒燃料;burn the midnight oil=熬夜\n\
burst@~ into N=突然…起來:tears, laughter, flames;~ out Ving=突然…:laughing, crying;~ with N=充滿:joy, pride@@burst a balloon=戳破氣球@burst into + 名詞；burst out + Ving\n\
bury@~ sth. in N=埋在…:the ground, the garden;be buried under N=被埋在…下:the snow@@bury oneself in work=埋頭工作\n\
bus@by ~=搭公車;on the ~=在公車上@@catch the bus=趕上公車;miss the bus=錯過公車;a bus stop=公車站牌;take a bus=搭公車\n\
bush@@@beat around the bush=拐彎抹角;a rose bush=玫瑰叢;a bush fire=叢林大火\n\
business@on ~=出差;in ~=營業中;out of ~=倒閉;~ with N=與…的生意:China@@do business with=與…做生意;run a business=經營生意;mind your own business=別管閒事;go out of business=歇業\n\
businesslike@@@in a businesslike way=公事公辦地\n\
businessman@@@a successful businessman=成功的商人\n\
busy@~ with N=忙於:work, homework@~ Ving=忙著做@keep sb. busy=讓某人忙碌;a busy street=熱鬧的街道;the line is busy=電話忙線@busy 後面接 Ving，不接 to V\n\
but@nothing ~ N=只有:trouble;all ~ N=除了…都:one@cannot help ~ V=忍不住做@but for=要不是…;not only … but also=不僅…而且;last but not least=最後但同樣重要的是\n\
butcher@~ N=屠宰；屠殺:pigs, innocent people@@the butcher's=肉店;a butcher knife=屠刀\n\
butter@~ sb. up=奉承某人@@bread and butter=奶油麵包；生計;peanut butter=花生醬;melted butter=融化的奶油\n\
butterfly@@@have butterflies in one's stomach=緊張不安;a butterfly garden=蝴蝶園;the butterfly effect=蝴蝶效應\n\
button@@@press a button=按按鈕;push the button=按下按鈕;button up=扣上扣子\n\
buy@~ N for sb.=買…給某人:his mother;~ N for N=花（錢）買:$100;~ N from N=從…買:the store@~ sb. N=買…給某人@buy time=拖延時間;buy one, get one free=買一送一\n\
buyer@@@a potential buyer=潛在買家;first-time buyers=首購族\n\
buzz@~ with N=充滿（忙碌、興奮）:excitement@@a buzz word=流行語;give sb. a buzz=打電話給某人;the buzz of bees=蜜蜂的嗡嗡聲\n\
by@~ N=被；搭乘；在…旁:a dog, train, the window;~ Ving=藉由:working hard;~ N=在（時間）之前:Friday, 2030@by the time S V=到…的時候@by accident=意外地;by hand=手工地;by the way=順帶一提;by mistake=錯誤地;one by one=一個接一個;by oneself=獨自;by far=顯然（最）@交通工具 by 後不加冠詞；by 期限前完成，until 持續到\n\
bypass@@@bypass the city=繞過市區;bypass surgery=心臟繞道手術\n\
byproduct@~ of N=…的副產品:the process@@a harmful byproduct=有害的副產品\n\
bystander@@@an innocent bystander=無辜的旁觀者;the bystander effect=旁觀者效應\n\
cab@by ~=搭計程車@@take a cab=搭計程車;call a cab=叫計程車;a cab driver=計程車司機\n\
cabbage@@@pickled cabbage=泡菜;Chinese cabbage=大白菜\n\
cabin@@@a log cabin=小木屋;the cabin crew=機艙組員;cabin pressure=艙壓\n\
cabinet@@@a kitchen cabinet=廚房櫥櫃;a cabinet meeting=內閣會議\n\
cable@@@cable TV=有線電視;a cable car=纜車;a power cable=電纜;cable news=有線電視新聞\n\
cactus@@@desert cactus=沙漠仙人掌@複數 cacti／cactuses\n\
cafe@@@an Internet cafe=網咖;a sidewalk cafe=露天咖啡座\n\
cafeteria@@@the school cafeteria=學校餐廳;a cafeteria worker=餐廳員工\n\
caffeine@@@high in caffeine=高咖啡因的;caffeine intake=咖啡因攝取;caffeine-free=不含咖啡因的;caffeine addiction=咖啡因成癮\n\
cage@in a ~=在籠子裡@@a bird cage=鳥籠;be caged=被關在籠裡\n\
cake@@@a piece of cake=小事一樁;a birthday cake=生日蛋糕;bake a cake=烤蛋糕\n\
calcium@@@rich in calcium=富含鈣質;calcium intake=鈣質攝取;a calcium supplement=鈣片\n\
calculate@~ N on N=以…為基礎計算:facts@~ that S V=估算…@calculate the cost=計算成本\n\
calculation@@@make a calculation=計算;by my calculation=依我的估算\n\
calculator@@@a pocket calculator=口袋型計算機;use a calculator=使用計算機\n\
calendar@on the ~=在行事曆上@@the lunar calendar=農曆;mark one's calendar=在行事曆上做記號;a calendar year=年度\n\
calf@@@a calf muscle=小腿肌肉;a newborn calf=剛出生的小牛@複數 calves\n\
call@~ for N=要求、需要:action, help;~ on sb.=拜訪；請某人（發言）:a friend, me;~ off N=取消:the game;~ sb. up=打電話給某人;~ back=回電@~ N N=把…叫做…@a telephone call=一通電話;call sb. names=罵某人;call it a day=今天到此為止;make a phone call=打電話;so-called=所謂的;call for help=呼救@人被「叫做」：be called N，不加 as\n\
caller@@@an unknown caller=不明來電者\n\
calligraphy@@@Chinese calligraphy=中國書法;practice calligraphy=練書法;a piece of calligraphy=一幅書法@不可數\n\
calm@~ down=冷靜下來@@keep calm=保持冷靜;stay calm=保持冷靜;the calm before the storm=暴風雨前的寧靜\n\
calmly@@@speak calmly=冷靜地說\n\
calorie@@@burn calories=燃燒卡路里;low in calories=低熱量的;count calories=計算熱量;calorie intake=熱量攝取\n\
camel@@@the last straw that breaks the camel's back=壓垮駱駝的最後一根稻草;ride a camel=騎駱駝\n\
camera@on ~=在鏡頭前@@a digital camera=數位相機;a security camera=監視器\n\
camouflage@~ N with N=用…偽裝:the car, leaves@@natural camouflage=保護色\n\
camp@~ out=露營@@go camping=去露營;set up camp=紮營;a summer camp=夏令營;a camping trip=露營之旅\n\
campaign@~ for N=爭取…的運動:human rights;~ against N=反對…的運動:smoking@~ to V=做…的宣傳活動@launch a campaign=發起活動;an advertising campaign=廣告活動;an election campaign=競選活動\n\
campfire@around the ~=圍著營火@@build a campfire=生營火\n\
campground@@@a public campground=公共露營區\n\
campus@on ~=在校園裡@@campus life=校園生活;a college campus=大學校園;off campus=在校外\n\
can@@~ V=能、可以@cannot help Ving=忍不住;cannot wait to V=等不及要;cannot ... too=再…也不為過;a can of=一罐…;as soon as one can=盡快@過去式 could\n\
canal@@@the Panama Canal=巴拿馬運河;the Suez Canal=蘇伊士運河;the ear canal=耳道;a canal boat=運河船\n\
cancel@@@cancel a meeting=取消會議;cancel an order=取消訂單@＝ call off\n\
cancer@@@lung cancer=肺癌;die of cancer=死於癌症;cancer patients=癌症病人;be diagnosed with cancer=被診斷出癌症\n\
candidate@~ for N=…的候選人:president, the job@@a presidential candidate=總統候選人;the ideal candidate=理想人選\n\
candle@@@light a candle=點蠟燭;blow out the candles=吹蠟燭;burn the candle at both ends=過度勞累;a scented candle=香氛蠟燭\n\
candy@@@cotton candy=棉花糖;a piece of candy=一顆糖果;eye candy=賞心悅目的人事物\n\
cane@@@walk with a cane=拄著拐杖走;sugar cane=甘蔗;cane chairs=藤椅\n\
canned@@@canned food=罐頭食品;canned fruit=水果罐頭\n\
cannon@@@a cannon ball=砲彈;fire a cannon=開砲\n\
canoe@@@paddle a canoe=划獨木舟;go canoeing=去划獨木舟;paddle one's own canoe=自力更生\n\
canopy@@@the forest canopy=樹冠層\n\
canvas@@@a canvas bag=帆布袋;paint on canvas=畫在畫布上;a blank canvas=空白畫布;oil on canvas=油畫\n\
canyon@@@the Grand Canyon=大峽谷;a deep canyon=深谷\n\
cap@@@a baseball cap=棒球帽;wear a cap=戴帽子;a bottle cap=瓶蓋\n\
capability@~ of Ving=…的能力:solving problems@the ~ to V=做…的能力@beyond sb.'s capability=超出某人能力\n\
capable@~ of N/Ving=有能力做:better work, solving problems@@a capable leader=能幹的領導人;highly capable=非常能幹@capable of Ving＝able to V\n\
capacity@~ for N=…的能力、容量:learning, 500 people;in one's ~ as N=以…的身分:a doctor@have the ~ to V=有能力做@filled to capacity=客滿;storage capacity=儲存空間\n\
cape@@@the Cape of Good Hope=好望角;Cape Town=開普敦;a black cape=黑色斗篷\n\
capital@~ of N=…的首都:Japan@@a capital city=首都;a capital letter=大寫字母;capital punishment=死刑\n\
capitalism@@@modern capitalism=現代資本主義;under capitalism=在資本主義下\n\
capitalist@@@a capitalist society=資本主義社會;a capitalist economy=資本主義經濟;a wealthy capitalist=富有的資本家\n\
capsule@@@a time capsule=時光膠囊\n\
captain@~ of N=…的隊長:the team\n\
caption@@@a photo caption=照片說明;with captions=附字幕;read the caption=讀說明文字\n\
captivate@be ~d by N=被…迷住:her voice\n\
captive@be held ~=被俘虜@@a captive audience=被迫聽講的觀眾\n\
captivity@in ~=被圈養、囚禁:animals@@breed in captivity=人工圈養繁殖\n\
capture@@@capture sb.'s attention=抓住某人的注意;capture the moment=捕捉瞬間;be captured by=被…抓住\n\
car@by ~=開車、坐車;in the ~=在車裡@@a car accident=車禍;drive a car=開車;a driverless car=無人駕駛車;get into the car=上車;park a car=停車;electric car=電動車\n\
caramel@@@caramel sauce=焦糖醬;caramel pudding=焦糖布丁\n\
carbohydrate@@@high in carbohydrates=高碳水化合物\n\
carbon@@@carbon dioxide=二氧化碳;one's carbon footprint=碳足跡;carbon emissions=碳排放\n\
carcass@@@an animal carcass=動物屍體\n\
card@~ from sb.=某人的卡片:my friend@@a memory card=記憶卡;a credit card=信用卡;play cards=打牌;a birthday card=生日卡;an ID card=身分證\n\
cardboard@@@a cardboard box=紙箱;a piece of cardboard=一塊紙板\n\
cardiac@@@cardiac arrest=心跳停止;a cardiac patient=心臟病患\n\
cardinal@@@a cardinal rule=基本原則;a cardinal sin=大罪;cardinal numbers=基數\n\
care@~ for N=照顧；喜歡:the sick, tea;~ about N=在乎:others, the environment;with ~=小心地@~ to V=想要做@take care of=照顧、處理;take care=保重;health care=醫療照護;I don't care=我不在乎@care about 在乎；care for 照顧\n\
career@~ in N=…方面的職業:medicine, music;~ as N=當…的生涯:a singer@@begin one's career=開始職業生涯;pursue a career=追求事業;a successful career=成功的事業;career planning=生涯規劃\n\
carefree@@@a carefree childhood=無憂無慮的童年;a carefree life=無憂的生活@carefree 無憂無慮的；careless 粗心的\n\
careful@~ with N=小心（處理）:the knife, money;~ about N/Ving=注意:what you say;~ of N=當心:the dog@~ to V=小心去做;~ not to V=小心不要做@careful planning=周密的規劃\n\
carefully@@@listen carefully=仔細聽;drive carefully=小心開車;carefully planned=精心規劃的;think carefully=仔細想\n\
caregiver@@@a primary caregiver=主要照顧者\n\
careless@~ with N=對…粗心:money;~ about N=對…不注意:his health@it is ~ of sb. to V=某人做…很粗心@a careless mistake=粗心的錯誤\n\
carelessness@~ in N=在…的粗心:driving@@through carelessness=因為粗心\n\
caress@@@caress sb.'s cheek=輕撫某人的臉\n\
caretaker@~ of N=…的看護者:the building@@a caretaker government=看守政府;a full-time caretaker=全職看護\n\
cargo@@@a cargo ship=貨船;carry cargo=載運貨物;air cargo=航空貨運\n\
carnival@@@a carnival atmosphere=嘉年華氣氛;the Rio Carnival=里約嘉年華;a street carnival=街頭嘉年華\n\
carpenter@@@a skilled carpenter=技術好的木匠\n\
carpet@~ed with N=鋪滿…:flowers@@the red carpet=紅毯;sweep sth. under the carpet=掩蓋問題;a magic carpet=魔毯\n\
carriage@@@a horse-drawn carriage=馬車;a baby carriage=嬰兒車\n\
carrier@@@an aircraft carrier=航空母艦;a mail carrier=郵差;a disease carrier=帶原者;a baby carrier=嬰兒背帶\n\
carrot@@@carrot and stick=軟硬兼施;carrot juice=紅蘿蔔汁\n\
carry@~ out N=執行:a plan, an order;~ on with N=繼續:the work;~ N with sb.=隨身帶:him@~ on Ving=繼續做@carry weight=有分量;carry a disease=帶有病菌;get carried away=忘我\n\
cart@@@a shopping cart=購物車;put the cart before the horse=本末倒置;add to cart=加入購物車\n\
carton@~ of N=一盒…:milk, eggs@@a milk carton=牛奶盒\n\
cartoon@@@a cartoon character=卡通人物;watch cartoons=看卡通\n\
cartoonist@@@a political cartoonist=政治漫畫家\n\
carve@~ N into N=把…刻成:wood, a doll;~ N out of N=用…雕出:a statue, stone@@carve out a career=闖出一番事業\n\
case@~ of N=…的案例:flu;in ~ of N=萬一:fire, emergency;in that ~=那樣的話;in any ~=無論如何@in ~ S V=以防萬一…;it is the ~ that S V=…是事實@as is often the case=這是常有的事;a murder case=謀殺案;in no case=絕不\n\
cash@in ~=用現金;~ in on N=從…獲利:the trend@@pay cash=付現;cash on delivery=貨到付款;short of cash=缺現金;cash a check=兌現支票\n\
cashier@@@pay the cashier=付錢給收銀員;the cashier's desk=收銀臺\n\
casino@@@gamble at a casino=在賭場賭博;a casino resort=賭場度假村\n\
cast@~ doubt on N=使人懷疑:the plan;~ a shadow over N=給…蒙上陰影:the event@@cast a vote=投票;the cast of a movie=電影全體演員@三態 cast-cast-cast\n\
caste@@@the caste system=種姓制度\n\
castle@@@castles in the air=空中樓閣;a sand castle=沙堡;an ancient castle=古堡\n\
casual@~ about N=對…不在乎:his clothes@@casual clothes=休閒服;a casual conversation=閒聊\n\
casually@@@dress casually=穿著休閒;casually mention=隨口提到\n\
casualty@@@heavy casualties=慘重傷亡;suffer casualties=有傷亡\n\
cat@@@let the cat out of the bag=洩漏秘密;rain cats and dogs=下大雨;a stray cat=流浪貓;big cats=大型貓科動物\n\
catalogue@@@an online catalogue=線上目錄;a library catalogue=圖書館目錄;a catalogue of errors=一連串錯誤\n\
catastrophe@@@a natural catastrophe=天災;avoid a catastrophe=避免大災難\n\
catch@~ up with N=趕上:the class, him;~ on=流行起來;be caught in N=遇上:the rain, traffic@~ sb. Ving=撞見某人正在做@catch sb.'s attention=引起注意;catch a cold=感冒;catch fire=著火;catch sight of=看見…;catch one's breath=喘口氣@三態 catch-caught-caught\n\
catchphrase@@@a popular catchphrase=流行語;one's catchphrase=某人的口頭禪\n\
catchy@@@a catchy tune=琅琅上口的旋律\n\
categorize@~ N as N=把…歸類為:the book, fiction;~ N into N=把…分類成:words, groups\n\
category@fall into … ~=屬於…類:three categories@@a separate category=獨立的類別\n\
cater@~ to N=迎合:young people, his needs;~ for N=為…承辦酒席；滿足:the party\n\
caterpillar@@@a hairy caterpillar=毛毛蟲\n\
cathedral@@@a Gothic cathedral=哥德式大教堂;Notre-Dame Cathedral=聖母院\n\
cattle@@@a herd of cattle=一群牛;raise cattle=養牛;beef cattle=肉牛@恆複數，接複數動詞\n\
causal@@@a causal relationship=因果關係;a causal link=因果關聯@別和 casual（隨意的）搞混\n\
cause@be ~d by N=由…引起:stress, a virus;~ of N=…的原因:the accident, death@~ sb. to V=導致某人做;~ sb. N=給某人帶來…@cause problems=造成問題;cause damage=造成損害;cause trouble=惹麻煩;cause and effect=因果;for a good cause=為了公益@cause of（…的原因）；reason for（…的理由）\n\
caution@with ~=謹慎地;~ sb. about N=警告某人注意:the danger;~ sb. against N/Ving=告誡某人別:driving fast@@exercise caution=小心謹慎;throw caution to the wind=不顧一切\n\
cautious@~ about N/Ving=對…小心:spending money;~ of N=小心:strangers@@a cautious driver=謹慎的駕駛;cautiously optimistic=審慎樂觀\n\
cautiously@@@cautiously optimistic=審慎樂觀;move cautiously=小心移動\n\
cave@~ in=坍塌、屈服@@a cave painting=洞穴壁畫;a cave man=穴居人;explore a cave=探索洞穴\n\
cavity@@@have a cavity=有蛀牙;fill a cavity=補牙;the chest cavity=胸腔\n\
cd@on ~=以光碟形式@@a music CD=音樂光碟\n\
cease@@~ to V=停止、不再;~ Ving=停止做@cease fire=停火;never cease to amaze sb.=總是讓某人驚嘆;without cease=不停地\n\
ceasefire@@@agree to a ceasefire=同意停火;call a ceasefire=宣布停火\n\
ceiling@@@a glass ceiling=隱形升遷障礙;hit the ceiling=大發雷霆;a high ceiling=挑高天花板\n\
celebrate@~ N with N=用…慶祝:a party, friends@@celebrate one's birthday=慶生;celebrate a festival=過節\n\
celebration@~ of N=…的慶祝:his birthday;in ~ of N=為了慶祝:the victory@@hold a celebration=舉辦慶祝活動;a birthday celebration=慶生\n\
celebrity@@@a celebrity chef=名廚;a local celebrity=地方名人;celebrity gossip=名人八卦\n\
celery@@@a stick of celery=一根芹菜;celery sticks=芹菜棒\n\
cell@@@blood cells=血球;a cell phone=手機;brain cells=腦細胞;stem cells=幹細胞\n\
cellar@in the ~=在地窖@@a wine cellar=酒窖\n\
cellphone@on one's ~=在講／用手機@@turn off one's cellphone=關手機;a cellphone number=手機號碼\n\
cellular@@@a cellular phone=手機;cellular structure=細胞結構;a cellular network=行動網路\n\
celsius@@@degrees Celsius=攝氏…度\n\
cement@~ N=鞏固:the friendship@@a cement floor=水泥地;a bag of cement=一袋水泥;cement a relationship=鞏固關係\n\
cemetery@@@be buried in a cemetery=葬在墓園;a military cemetery=軍人公墓\n\
census@@@a national census=全國普查;take a census=進行普查;census data=普查資料\n\
cent@@@ten cents=十分錢;not worth a cent=一文不值;put in one's two cents=發表意見\n\
center@in the ~ of N=在…中央:the room;~ on N=以…為中心:students;~ around N=圍繞:the family@@a visitor center=遊客中心;a shopping center=購物中心;the center of attention=眾人目光焦點\n\
centimeter@@@ten centimeters long=十公分長;a square centimeter=平方公分\n\
central@~ to N=對…極重要:the plan, our lives@@the central idea=中心思想;the central government=中央政府\n\
centralized@@@a centralized system=中央集權制度;centralized control=集中控管\n\
century@in the … ~=在…世紀:21st;for centuries=數百年來@@the past century=過去一百年;in the early 20th century=在二十世紀初;the turn of the century=世紀之交;centuries ago=好幾世紀前;half a century=半世紀\n\
ceramic@@@ceramic tiles=磁磚;a ceramic bowl=陶瓷碗;ceramic art=陶藝\n\
cereal@@@a bowl of cereal=一碗穀片;breakfast cereal=早餐穀片\n\
ceremonial@@@ceremonial dress=禮服\n\
ceremony@@@hold a ceremony=舉行典禮;an opening ceremony=開幕典禮;an award ceremony=頒獎典禮\n\
certain@~ of N=確定:success;~ about N=對…確定:the date;for ~=確定地@be ~ to V=一定會;~ that S V=確定…@to a certain extent=在某種程度上;a certain person=某個人;make certain=確認\n\
certainly@@@almost certainly=幾乎可以確定;certainly not=當然不\n\
certainty@with ~=肯定地:say, know@there is no certainty that S V=不確定…@absolute certainty=絕對的把握\n\
certificate@~ of N=…的證書:completion@@a birth certificate=出生證明;a gift certificate=禮券\n\
certification@~ in N=…的認證:teaching@@professional certification=專業認證\n\
certify@@certify that S V=證明…@a certified teacher=合格教師\n\
chain@~ of N=一連串…:events, stores;in ~s=被鏈著@@the food chain=食物鏈;a chain store=連鎖店;a chain reaction=連鎖反應;supply chain=供應鏈\n\
chair@@@sit on a chair=坐在椅子上;pull up a chair=拉椅子坐下;chair a meeting=主持會議;a rocking chair=搖椅\n\
chairperson@~ of N=…的主席:the committee@@elect a chairperson=選主席\n\
chalk@@@a piece of chalk=一支粉筆;like chalk and cheese=截然不同;chalk up=取得（成績）\n\
challenge@~ of N/Ving=…的挑戰:living abroad;~ for N=對…的挑戰:beginners;~ to N=對…的挑戰:his authority@~ sb. to V=挑戰某人做@meet the challenge=迎接挑戰;face a challenge=面對挑戰;take on a challenge=接受挑戰;pose a challenge=構成挑戰\n\
challenging@@@a challenging task=有挑戰性的任務;challenging job=有挑戰的工作\n\
chamber@@@the Chamber of Commerce=商會;a gas chamber=毒氣室;chamber music=室內樂;a burial chamber=墓室\n\
champagne@@@a bottle of champagne=一瓶香檳;a champagne glass=香檳杯;pop the champagne=開香檳慶祝\n\
champion@@@a world champion=世界冠軍;the defending champion=衛冕冠軍@champion 指人；championship 指錦標賽、冠軍頭銜\n\
championship@@@win the championship=贏得冠軍;the world championships=世界錦標賽\n\
chance@~ of N/Ving=…的機會、可能性:success, winning;by ~=偶然地;~ for N=…的機會:promotion@~ to V=做…的機會;(The) ~s are that S V=很可能…@take a chance=冒險試試;stand a chance=有機會;miss the chance=錯過機會;a second chance=第二次機會\n\
change@~ in N=…的改變:weather, attitude;~ N into N=把…變成:ice, a new look;~ from A to B=從 A 變成 B:red, green;for a ~=換換口味@@climate change=氣候變遷;a significant change=重大改變;constantly change=不斷改變;change one's mind=改變主意;make a change=做出改變;keep the change=不用找零\n\
changeable@@@changeable weather=多變的天氣\n\
channel@~ N into N=把…導向:creativity@@change the channel=轉台;a TV channel=電視頻道;a YouTube channel=YouTube 頻道\n\
chant@@@chant a slogan=高喊口號;a religious chant=宗教誦唱;chant prayers=誦經\n\
chaos@in ~=一片混亂:the city was@@cause chaos=造成混亂;total chaos=一團亂@不可數\n\
chapel@@@a wedding chapel=結婚禮堂;a school chapel=學校禮拜堂;the Sistine Chapel=西斯汀教堂\n\
chapter@@@the first chapter=第一章;a new chapter in=…的新篇章\n\
character@~ in N=…中的角色:the story;out of ~=一反常態@@the main character=主角;build character=培養品格;a Chinese character=中文字\n\
characteristic@~ of N=…的特徵:the region, birds@it is ~ of sb. to V=做…很像某人的作風@a common characteristic=共同特徵\n\
characterize@be characterized by N=以…為特徵:cold winters;~ N as N=把…描述為:a failure\n\
charcoal@@@charcoal drawings=炭筆畫;burn charcoal=燒木炭;a charcoal grill=炭烤架\n\
charge@~ sb. with N=控告某人:murder, theft;in ~ of N=負責:the project, the class;~ N for N=為…收費:the service;free of ~=免費@@take charge of=負責、接管…;charge a phone=幫手機充電;an extra charge=額外費用@收費：charge sb. $100 for sth.\n\
charitable@@@a charitable organization=慈善機構;charitable work=慈善工作\n\
charity@for ~=為了慈善@@a charity organization=慈善機構;raise money for charity=為慈善募款;donate to charity=捐給慈善機構;a charity event=慈善活動;charity begins at home=仁愛從家裡做起\n\
charm@@@a charming smile=迷人的微笑;work like a charm=非常有效;a good-luck charm=幸運符\n\
charming@@@a charming smile=迷人的微笑;a charming town=迷人的小鎮\n\
chart@@@a bar chart=長條圖;a pie chart=圓餅圖;a flow chart=流程圖;top the charts=登上排行榜冠軍\n\
chase@~ after N=追趕:the thief@@storm chasing=追風暴;chase one's dream=追夢;a car chase=飛車追逐;chase away=趕走\n\
chat@~ with sb.=跟…聊天:friends;~ about N=聊…:the weather@@have a chat=聊天;chat online=線上聊天\n\
chatter@~ about N=喋喋不休地談:the party@@teeth chatter=牙齒打顫;idle chatter=閒聊\n\
cheap@@it is ~ to V=做…很便宜@cheap labor=廉價勞工;a cheap ticket=便宜的票@東西 cheap；價格（price）用 low\n\
cheaply@@@buy cheaply=便宜買;cheaply made=做工廉價的\n\
cheat@~ on N=在…作弊:the exam;~ on sb.=對某人不忠:his wife;~ sb. out of N=騙走某人的:his money@@cheat in the exam=考試作弊;get caught cheating=作弊被抓\n\
check@~ in=報到、入住;~ out=退房；看看；借（書）;~ for N=檢查有無:mistakes;~ with sb.=向某人確認:the teacher;~ on N=查看:the baby@~ if/whether S V=確認是否…@a regular check=定期檢查;pay by check=用支票付款;double check=再次確認;a health check=健康檢查\n\
check-in@@@a check-in counter=報到櫃檯;online check-in=線上報到@動詞分開寫 check in\n\
check-out@@@check-out time=退房時間@動詞分開寫 check out\n\
checklist@~ of N=…的檢查清單@@make a checklist=列檢查清單\n\
checkup@@@have a checkup=做健檢;a regular checkup=定期健檢\n\
cheek@@@rosy cheeks=紅潤的臉頰;kiss sb. on the cheek=親某人臉頰\n\
cheer@~ for N=為…歡呼:our team;~ sb. up=使某人振作@@cheer up=振作起來;loud cheers=熱烈的歡呼\n\
cheerful@@@a cheerful smile=開朗的笑容;stay cheerful=保持開朗\n\
cheerfully@@@smile cheerfully=愉快地微笑\n\
cheerleader@@@a cheerleading squad=啦啦隊\n\
cheers@@@three cheers for=為…歡呼三聲\n\
cheese@@@a slice of cheese=一片起司;cheese cake=起司蛋糕;Say cheese!=笑一個\n\
chef@@@head chef=主廚;a pastry chef=糕點師傅;a famous chef=名廚\n\
chemical@@@a chemical substance=化學物質;chemical reactions=化學反應;toxic chemicals=有毒化學物質;chemical waste=化學廢料\n\
chemist@@@an organic chemist=有機化學家;the chemist's=藥局（英式）\n\
chemistry@~ between A and B=A 與 B 間的默契:the two actors@@a chemistry lab=化學實驗室;organic chemistry=有機化學\n\
cherish@@@cherish the memory=珍惜回憶;cherish every moment=珍惜每一刻\n\
cherry@@@cherry blossoms=櫻花;cherry-pick=只挑有利的;the cherry on the cake=錦上添花;a cherry tree=櫻桃樹\n\
chess@@@play chess=下棋;Chinese chess=象棋;a chess piece=棋子\n\
chest@@@chest pain=胸痛;a treasure chest=寶箱;get sth. off one's chest=說出心事;a chest of drawers=五斗櫃\n\
chestnut@@@roasted chestnuts=糖炒栗子;an old chestnut=陳腔濫調;chestnut hair=栗色頭髮\n\
chew@~ on N=咀嚼:gum;~ N up=嚼碎:the shoes@@chewing gum=口香糖;bite off more than one can chew=不自量力\n\
chick@@@a newly hatched chick=剛孵出的小雞\n\
chicken@~ out (of N)=臨陣退縮:the jump@@fried chicken=炸雞;chicken soup=雞湯;chicken breast=雞胸肉@當肉時不可數\n\
chief@~ of N=…的首長:police, staff@@the chief reason=主要原因;chief executive officer=執行長;editor-in-chief=總編輯\n\
chiefly@@@chiefly because=主要因為;known chiefly for=主要以…聞名\n\
child@as a ~=小時候@@child abuse=虐待兒童;a young child=幼兒;raise a child=養小孩;an only child=獨生子女\n\
childbirth@@@die in childbirth=難產而死;natural childbirth=自然分娩\n\
childcare@@@childcare facilities=托兒設施;childcare costs=托育費用\n\
childhood@in one's ~=在某人童年時;from ~=從小@@childhood memories=童年回憶;a happy childhood=快樂的童年;a childhood friend=兒時玩伴\n\
childish@@it is ~ of sb. to V=某人做…很幼稚@childish behavior=幼稚的行為@childish 幼稚；childlike 天真\n\
childlike@@@childlike innocence=孩童般的純真@褒義；childish 是幼稚\n\
chili@@@chili sauce=辣椒醬;chili powder=辣椒粉;hot chili=辣椒\n\
chill@@@chill out=放輕鬆;catch a chill=著涼;send a chill down one's spine=令人毛骨悚然\n\
chilly@@@chilly weather=寒冷的天氣;a chilly wind=冷風\n\
chimney@@@a factory chimney=工廠煙囪;smoke from the chimney=煙囪的煙\n\
chimpanzee@@@wild chimpanzees=野生黑猩猩;chimpanzees use tools=黑猩猩會使用工具\n\
chin@@@Chin up!=振作點;a double chin=雙下巴;take it on the chin=勇敢承受\n\
china@@@fine china=精緻瓷器;a china plate=瓷盤;a china shop=瓷器店@小寫＝瓷器\n\
chip@~ in=湊錢；幫忙@@potato chips=洋芋片;a computer chip=電腦晶片;a chip off the old block=酷似父母的孩子;fish and chips=炸魚薯條\n\
chirp@@@birds chirp=鳥叫;crickets chirping=蟋蟀鳴叫\n\
chisel@@@a hammer and chisel=鎚子和鑿子\n\
chocolate@@@a bar of chocolate=一條巧克力;dark chocolate=黑巧克力;hot chocolate=熱巧克力;a box of chocolates=一盒巧克力\n\
choice@~ of N=…的選擇:colors;~ for N=給…的選擇:lunch, students;~ between A and B=在 A 和 B 之間的選擇:the two;by ~=自願地@have no ~ but to V=除了做…別無選擇@the best choice=最好的選擇;make a choice=做選擇;a wise choice=明智的選擇;multiple choice=選擇題\n\
choir@@@a church choir=教會唱詩班;sing in a choir=在合唱團唱歌;preach to the choir=對已認同的人說教\n\
choke@~ on N=被…噎到:a bone;~ with N=…得說不出話:anger;~ back N=忍住:tears\n\
cholesterol@@@lower cholesterol=降低膽固醇;high cholesterol=高膽固醇\n\
choose@~ from N=從…中選:the list;~ between A and B=在 A 和 B 中選:the two;~ N as N=選…當:leader;~ N over N=選…而不選:money@~ to V=選擇做@choose carefully=謹慎選擇@三態 choose-chose-chosen\n\
chop@~ N into N=把…切成:meat, pieces;~ down N=砍倒:a tree@@chop vegetables=切菜\n\
chopstick@@@a pair of chopsticks=一雙筷子;use chopsticks=用筷子;disposable chopsticks=免洗筷\n\
chord@@@strike a chord with=引起…的共鳴;a guitar chord=吉他和弦;touch the right chord=打動人心\n\
chore@@@do household chores=做家事;do the chores=做家事;a daily chore=每天的雜務\n\
chorus@~ of N=齊聲的…:cheers, complaints@@in chorus=齊聲;sing the chorus=唱副歌\n\
christmas@at Christmas=在聖誕節;for Christmas=為了聖誕節:a gift@@Christmas Eve=聖誕夜;a Christmas tree=聖誕樹;Merry Christmas=聖誕快樂\n\
chronic@@@a chronic disease=慢性病;chronic pain=慢性疼痛\n\
chronically@@@chronically ill=長期患病的\n\
chronological@in ~ order=按時間順序\n\
chubby@@@chubby cheeks=圓胖的臉頰;a chubby baby=胖嘟嘟的寶寶\n\
chunk@~ of N=一大塊、一大部分:meat, time@@a large chunk of=一大部分的…;cut into chunks=切塊;a chunk of text=一段文字\n\
church@at ~=在教堂（做禮拜）@@go to church=上教堂（做禮拜）;an old church=老教堂@做禮拜時不加 the\n\
churn@~ out N=大量生產出:products, books@@churn butter=攪拌奶油\n\
cigar@@@smoke a cigar=抽雪茄;a Cuban cigar=古巴雪茄;close but no cigar=差一點就成功\n\
cigarette@@@smoke a cigarette=抽一根菸;light a cigarette=點菸\n\
cinema@at the ~=在電影院@@go to the cinema=看電影;home cinema=家庭劇院\n\
cinnamon@@@a cinnamon roll=肉桂捲;a pinch of cinnamon=一撮肉桂粉\n\
circle@~ of N=一圈…:friends;in a ~=圍成一圈;~ around N=繞著…轉:the lake@@a vicious circle=惡性循環;a circle of friends=朋友圈;go around in circles=原地打轉\n\
circuit@@@a circuit board=電路板;a short circuit=短路;an electric circuit=電路;integrated circuits=積體電路\n\
circular@@@a circular shape=圓形;a circular motion=圓周運動;a circular argument=循環論證\n\
circulate@~ through N=在…循環:the body;~ among N=在…間流傳:students@@circulate a rumor=散布謠言\n\
circulation@in ~=流通中@@blood circulation=血液循環\n\
circumstance@under the ~s=在這種情況下;under no ~s=絕不（放句首要倒裝）@@under normal circumstances=在正常情況下;due to unforeseen circumstances=因不可預見的情況\n\
circus@@@a circus clown=馬戲團小丑;join the circus=加入馬戲團;a circus act=馬戲表演\n\
cite@~ N as N=舉…為:an example, the reason@@cite an example=舉例;cite evidence=引用證據\n\
citizen@~ of N=…的公民:Taiwan, the world@@a senior citizen=年長者;ordinary citizens=一般民眾\n\
citizenship@@@apply for citizenship=申請公民身分;dual citizenship=雙重國籍\n\
city@in the ~=在城市裡;the ~ of N=…市:Taipei@@a big city=大城市;city life=都市生活;the city center=市中心;a capital city=首都\n\
civic@@@civic duty=公民義務;a civic center=市民中心\n\
civil@@@a civil war=內戰;civil rights=公民權;civil engineering=土木工程\n\
civilian@@@civilian casualties=平民傷亡\n\
civilization@@@an ancient civilization=古文明;Western civilization=西方文明\n\
civilize@@@the civilized world=文明世界\n\
civilized@@@civilized society=文明社會;civilized behavior=文明的行為\n\
claim@~ N as N=聲稱…是:his own;~ to N=對…的權利主張:the land@~ to V=聲稱做;~ that S V=聲稱…@claim one's life=奪走某人性命;claim responsibility for=承認犯下…;baggage claim=提領行李處\n\
clam@~ up=閉口不談\n\
clan@@@a clan member=族人;the whole clan=全族\n\
clap@~ for N=為…鼓掌:the singer@@clap one's hands=拍手;a clap of thunder=一聲雷\n\
clarify@@clarify that S V=說清楚…@clarify a point=澄清一點;clarify one's position=表明立場\n\
clarity@@@with clarity=清楚地;lack clarity=不夠清楚\n\
clash@~ with N=與…衝突、不搭:the police, the shirt;~ over N=為…衝突:the plan;~ between A and B=A、B 間的衝突:the two groups\n\
clasp@~ N in N=把…緊握在:the letter, her hand\n\
class@in ~=上課中;~ on N=…課:history@@middle class=中產階級;take a class=上課;skip class=翹課;first class=頭等艙\n\
classic@@@a classic example=典型例子;a classic novel=經典小說;a classic film=經典電影\n\
classical@@@classical music=古典音樂@classical 古典的；classic 經典的\n\
classification@~ of N=…的分類:animals;~ into N=分成…:groups\n\
classify@~ N into N=把…分成:three groups;~ N as N=把…歸類為:dangerous@@classified information=機密資訊\n\
classmate@@@a former classmate=以前的同學;an elementary school classmate=國小同學\n\
classroom@in the ~=在教室裡@@classroom rules=課堂規則;a classroom activity=課堂活動;clean the classroom=打掃教室\n\
clause@@@a relative clause=關係子句;a contract clause=合約條款\n\
claw@~ at N=抓:the door@@sharp claws=利爪;claw one's way back=努力奪回\n\
clay@@@a clay pot=陶鍋;clay soil=黏土;have feet of clay=有不為人知的弱點\n\
clean@~ up=清理乾淨;~ out N=清空、清理:the closet@@clean the house=打掃房子;clean energy=乾淨能源;keep N clean=保持…乾淨\n\
cleaner@@@a vacuum cleaner=吸塵器;a window cleaner=清窗工人;the dry cleaner's=乾洗店\n\
cleaning@@@do the cleaning=打掃;dry cleaning=乾洗\n\
cleanliness@@@personal cleanliness=個人清潔\n\
cleanse@~ N of N=清除…的@@cleanse the skin=清潔皮膚\n\
cleanup@@@a beach cleanup=淨灘;cleanup efforts=清理工作@動詞分開寫 clean up\n\
clear@~ to sb.=對某人很清楚:everyone;~ about N=對…清楚:the rules;~ of N=沒有:snow, danger;~ up=放晴；澄清;~ N of N=把…清掉:snow@it is ~ that S V=很明顯…@make it clear that=明確表示…;clear one's throat=清喉嚨;crystal clear=非常清楚;clear the table=收桌子\n\
clearance@@@a clearance sale=清倉拍賣;security clearance=安全許可;customs clearance=通關;forest clearance=森林砍伐\n\
clearly@@@see clearly=看清楚;speak clearly=說清楚;clearly defined=明確定義的\n\
clergyman@@@a local clergyman=當地牧師\n\
clerk@@@a store clerk=店員;a bank clerk=銀行行員;a post office clerk=郵局職員\n\
clever@~ at N/Ving=擅長:puzzles;~ of sb.=某人真聰明:you@it is ~ of sb. to V=某人做…很聰明@a clever idea=聰明的點子\n\
click@~ on N=點擊:the link, the icon@@click a button=點按鈕;we just clicked=我們一拍即合\n\
client@@@meet a client=見客戶;a potential client=潛在客戶\n\
cliff@@@the edge of a cliff=懸崖邊;a steep cliff=陡峭懸崖;a cliff-hanger=懸疑結局\n\
climate@@@climate change=氣候變遷;a warm climate=溫暖的氣候;the political climate=政治氛圍\n\
climax@~ of N=…的高潮:the story@@reach a climax=達到高潮\n\
climb@~ up N=爬上:a tree, the hill;~ over N=翻越:the wall@@climb a mountain=爬山;climb the ladder=往上爬\n\
climber@@@a mountain climber=登山者;a rock climber=攀岩者\n\
cling@~ to N=緊抓、堅守:his mother, hope, old habits@@cling film=保鮮膜@三態 cling-clung-clung\n\
clinic@@@a dental clinic=牙科診所;a health clinic=健康診所\n\
clinical@@@clinical trials=臨床試驗;clinical research=臨床研究\n\
clip@~ N to N=把…夾在:the note, the page@@a video clip=影片片段;a paper clip=迴紋針\n\
cloak@under the ~ of N=在…掩護下:darkness@@an invisibility cloak=隱形斗篷\n\
clock@@@an alarm clock=鬧鐘;a biological clock=生理時鐘;around the clock=日以繼夜;set the clock=調時鐘;against the clock=爭分奪秒\n\
clockwise@@@turn clockwise=順時針轉@反義字 counterclockwise\n\
clockwork@like ~=順利而規律地\n\
clone@~ of N=…的複製品:the original@@clone a sheep=複製羊;human cloning=複製人;a cloned animal=複製動物\n\
cloning@@@human cloning=複製人類;animal cloning=複製動物\n\
close@~ to N=靠近；親近:the station, his sister;~ down=歇業@@keep a close eye on=密切注意…;a close friend=好友;close up=近距離;come close to Ving=差點做了…;a close call=千鈞一髮\n\
closely@@@closely related=密切相關的;look closely at=仔細看;work closely with=與…密切合作;watch closely=密切注意\n\
closeness@~ to N=與…的親近:nature\n\
closet@in the ~=在衣櫃裡@@come out of the closet=出櫃;a walk-in closet=更衣間;a skeleton in the closet=不可告人的祕密\n\
closure@~ of N=…的關閉:the factory@@get closure=得到釋懷\n\
clot@@@a blood clot=血塊\n\
cloth@@@a piece of cloth=一塊布;cotton cloth=棉布;a table cloth=桌布@cloth 布（不可數）；clothes 衣服（複數）\n\
clothe@be ~d in N=穿著:white, silk@@feed and clothe=供養（吃穿）\n\
clothes@in … ~=穿著…的衣服:casual@@put on clothes=穿衣服;take off clothes=脫衣服;try on clothes=試穿衣服;change clothes=換衣服;a piece of clothing=一件衣服@clothes 恆用複數；clothing 不可數\n\
clothing@@@a piece of clothing=一件衣服;protective clothing=防護衣;food, clothing and shelter=衣食住;clothing store=服飾店@不可數\n\
cloud@~ of N=一團…:smoke, dust@@every cloud has a silver lining=禍福相依;dark clouds=烏雲;on cloud nine=樂不可支\n\
cloudy@@@a cloudy day=陰天;partly cloudy=局部多雲\n\
clove@@@a clove of garlic=一瓣大蒜\n\
clown@~ around=胡鬧@@a circus clown=馬戲團小丑;the class clown=班上的開心果;a clown fish=小丑魚\n\
club@@@join a club=加入社團;a book club=讀書會;a member of the club=社團成員;a night club=夜店\n\
clue@~ to N=…的線索:the mystery;~ about N=關於…的線索:the case@@provide a clue=提供線索;don't have a clue=完全不知道;look for clues=找線索\n\
clumsily@@@move clumsily=笨拙地移動\n\
clumsy@~ with N=…笨拙:his hands@it is clumsy of sb. to V=某人做…很笨拙\n\
cluster@~ around N=聚集在:the fire;a ~ of N=一群、一串:stars, houses\n\
clutch@~ at N=想抓住:a straw;in one's ~es=在…掌控中@@clutch one's bag=緊抓包包\n\
clutter@~ up N=把…堆得亂七八糟:the room@@a cluttered desk=雜亂的桌子;clear the clutter=清除雜物\n\
co-exist@~ with N=與…共存:nature@@peacefully co-exist=和平共存\n\
co-founder@~ of N=…的共同創辦人:the company\n\
co-operation@in ~ with N=與…合作@@close co-operation=密切合作@美式寫 cooperation\n\
co-worker@@@get along with co-workers=與同事相處\n\
coach@~ sb. in N=指導某人:tennis, English;~ sb. for N=為…訓練某人:the contest@@a basketball coach=籃球教練\n\
coal@@@a coal mine=煤礦;burn coal=燒煤;coal-fired power plant=燃煤電廠\n\
coalition@~ with N=與…的聯盟:other parties@@form a coalition=組成聯盟\n\
coarse@@@coarse sand=粗沙;coarse language=粗話@coarse 粗糙；course 課程（同音）\n\
coast@on the ~=在海岸;off the ~ of N=在…外海:Japan;along the ~=沿著海岸@@the east coast=東海岸;the coast is clear=危險已過\n\
coastal@@@coastal areas=沿海地區;a coastal town=海邊小鎮\n\
coastline@@@a rocky coastline=岩岸;along the coastline=沿著海岸線;a beautiful coastline=美麗的海岸線\n\
coat@~ N with N=在…塗上一層:sugar, paint@@put on a coat=穿上外套;a coat of paint=一層油漆;a winter coat=冬天的外套\n\
cocaine@@@cocaine addiction=古柯鹼成癮;smuggle cocaine=走私古柯鹼\n\
cock@@@a cock-and-bull story=無稽之談;cock one's head=歪頭\n\
cockpit@in the ~=在駕駛艙\n\
cockroach@@@kill a cockroach=打死蟑螂\n\
cocktail@@@a cocktail party=雞尾酒會;a fruit cocktail=綜合水果;a cocktail dress=小禮服\n\
cocoa@@@a cup of hot cocoa=一杯熱可可;cocoa beans=可可豆;cocoa powder=可可粉\n\
coconut@@@coconut milk=椰奶;coconut oil=椰子油;a coconut tree=椰子樹\n\
code@@@an area code=區碼;a dress code=服裝規定;break a code=破解密碼;a zip code=郵遞區號;a code of conduct=行為準則\n\
coexist@~ with N=與…共存:nature@@peacefully coexist=和平共存\n\
coffee@over ~=邊喝咖啡邊@@coffee beans=咖啡豆;a cup of coffee=一杯咖啡;make coffee=泡咖啡;a coffee break=喝咖啡的休息時間;strong coffee=濃咖啡\n\
coffin@@@a nail in the coffin=致命一擊;carry the coffin=抬棺\n\
cognition@@@human cognition=人類認知\n\
cognitive@@@cognitive ability=認知能力;cognitive development=認知發展\n\
coherent@@@a coherent essay=連貫的文章;a coherent argument=有條理的論點@反義字 incoherent\n\
coil@~ around N=盤繞:the branch@@a coil of rope=一捲繩子\n\
coin@@@the other side of the coin=事情的另一面;toss a coin=擲硬幣;coin a term=創造新詞;a gold coin=金幣\n\
coincide@~ with N=與…同時發生、一致:my birthday, his view\n\
coincidence@by ~=碰巧:meet@it is no coincidence that S V=…絕非巧合@what a coincidence=真巧\n\
coke@@@a can of coke=一罐可樂\n\
cold@~ to sb.=對某人冷淡:me@@cold weather=寒冷的天氣;have a cold=感冒;catch a cold=感冒;in cold blood=冷血地;get cold feet=臨陣退縮\n\
collaborate@~ with sb.=與某人合作:local artists;~ on N=合作進行:a project@@@work together 的正式說法\n\
collaboration@in ~ with N=與…合作:a local school;~ between A and B=A、B 間的合作:two artists@@work in collaboration=合作\n\
collapse@~ from N=因…倒下:exhaustion;~ under N=承受不住…而垮:the weight;~ of N=…的倒塌:the bridge@@the building collapsed=建築物倒塌\n\
collar@@@white-collar=白領的;blue-collar=藍領的;hot under the collar=惱怒;a dog collar=狗項圈\n\
colleague@~ of N=…的同事:mine@@a former colleague=前同事\n\
collect@~ N from N=從…收集:others;~ N for N=為…募集:charity@@collect stamps=集郵;collect data=蒐集資料;collect garbage=收垃圾\n\
collection@~ of N=…的收藏、一批:stamps, old books, poems@@have a large collection of=收藏很多…;an art collection=藝術收藏;a private collection=私人收藏\n\
collective@@@collective memory=集體記憶;a collective effort=共同努力;a collective noun=集合名詞\n\
collectively@@@collectively known as=統稱為;work collectively=共同努力\n\
collector@@@a stamp collector=集郵者;an art collector=藝術收藏家;a collector's item=珍藏品;a tax collector=收稅員\n\
college@in ~=在念大學@@a college student=大學生;go to college=上大學;a college degree=大學學位;college life=大學生活\n\
collide@~ with N=和…相撞:a truck;~ over N=在…上衝突:the plan\n\
collision@~ with N=與…相撞:a truck;~ between A and B=A 與 B 的碰撞:two cars@@a head-on collision=正面相撞\n\
colloquial@@@a colloquial expression=口語用語;colloquial English=口語英文\n\
colonel@@@a retired colonel=退休上校;Colonel Sanders=肯德基爺爺@發音像 kernel\n\
colonial@@@colonial rule=殖民統治;the colonial period=殖民時期;a colonial power=殖民強權;colonial architecture=殖民時期建築\n\
colonist@@@early colonists=早期殖民者\n\
colonization@@@the colonization of=…的殖民\n\
colonize@@@colonize a country=將…殖民化\n\
colony@~ of N=…的殖民地；一群:Britain, ants\n\
color@~ of N=…的顏色:her eyes;in ~=彩色的;~ N adj.=把…塗成:red@@bright colors=鮮豔的顏色;be color-blind=色盲;skin color=膚色;change color=變色;true colors=真面目\n\
color-blind@@@be color-blind=有色盲\n\
colored@@@colored pencils=色鉛筆;brightly colored=色彩鮮豔的;colored paper=色紙\n\
colorful@@@a colorful life=多采多姿的生活;colorful clothes=色彩鮮豔的衣服\n\
coloring@@@artificial coloring=人工色素;a coloring book=著色本\n\
column@@@a newspaper column=報紙專欄;a stone column=石柱;the left column=左欄;the spinal column=脊柱\n\
columnist@@@a newspaper columnist=報紙專欄作家;a gossip columnist=八卦專欄作家\n\
coma@in a ~=昏迷中@@fall into a coma=陷入昏迷\n\
comb@~ N for N=徹底搜尋:the area, clues@@comb one's hair=梳頭髮\n\
combat@@@combat crime=打擊犯罪;combat climate change=對抗氣候變遷;in combat=在戰鬥中\n\
combatant@@@enemy combatants=敵方戰鬥人員\n\
combination@~ of N=…的結合:skill and luck;in ~ with N=與…結合:exercise@@a perfect combination=完美組合\n\
combine@~ A with B=把 A 和 B 結合:theory with practice;~ N into N=把…合成:one;be combined with N=與…結合:exercise@@combined efforts=共同努力\n\
come@~ from N=來自:Taiwan;~ to N=談到；達到:a conclusion;~ across N=偶然遇見:an old photo;~ up with N=想出:an idea, a plan;~ down with N=染上:a cold;~ out=出版、上市;~ about=發生;~ over=順道來訪@~ to V=漸漸變得…@come back=回來;come together=聚在一起;come true=實現;when it comes to=一談到…;come to an end=結束;come in handy=派上用場;how come=為什麼@when it comes to 的 to 是介係詞，接 N/Ving\n\
comedian@@@a stand-up comedian=單口喜劇演員;a famous comedian=知名諧星\n\
comedy@@@a romantic comedy=愛情喜劇;a stand-up comedy=單口喜劇\n\
comet@@@Halley's Comet=哈雷彗星;a comet's tail=彗星尾巴\n\
comfort@~ to sb.=對某人是安慰:his mother;in ~=舒適地@@find comfort in=在…中得到安慰;comfort zone=舒適圈;the comfort of home=家的舒適\n\
comfortable@~ with N=對…感到自在:the idea, him;~ in N=穿、待在…很舒服:jeans@@make yourself comfortable=請自便;feel comfortable=感到自在\n\
comfortably@@@sit comfortably=舒服地坐;live comfortably=生活寬裕;win comfortably=輕鬆獲勝\n\
comforting@~ to V=做…令人安心@@comforting words=安慰的話\n\
comic@@@comic books=漫畫書;a comic strip=連環漫畫;comic relief=緩和氣氛的笑料\n\
coming@@@the coming year=來年;the coming of spring=春天的來臨\n\
comma@@@put a comma=加逗號;inverted commas=引號\n\
command@~ of N=對…的掌握、精通:English;in ~ of N=指揮:the army;at sb.'s ~=聽某人指揮@~ sb. to V=命令某人做;~ that S (should) V=命令…@have a good command of=精通…\n\
commander@@@commander-in-chief=總司令;a military commander=軍事指揮官\n\
commemorate@@@commemorate the victory=紀念勝利\n\
commencement@@@a commencement speech=畢業典禮演說\n\
commend@~ sb. for N=讚揚某人的:his bravery@@highly commended=大受讚揚的\n\
comment@~ on N=對…發表評論:the issue, the plan;~ about N=關於…的意見:his work@@make a comment=發表意見;no comment=不予置評;leave a comment=留言\n\
commentary@~ on N=…的評論:the game\n\
commentator@@@a sports commentator=體育球評;a political commentator=政治評論員\n\
commerce@@@e-commerce=電子商務;industry and commerce=工商業\n\
commercial@@@a TV commercial=電視廣告;commercial success=商業成功;commercial break=廣告時間\n\
commercially@@@commercially successful=商業上成功的;commercially available=市面上買得到的\n\
commission@~ on N=…的佣金:each sale;on ~=抽佣金@~ sb. to V=委託某人做\n\
commit@~ N to N=把…投入於:the project;be committed to N/Ving=致力於:helping others, the job@~ oneself to V=承諾做@commit a crime=犯罪;commit suicide=自殺;commit a murder=犯下謀殺\n\
commitment@~ to N/Ving=對…的承諾、投入:his job, protecting nature@@make a commitment=做出承諾;keep a commitment=遵守承諾@to 是介係詞，接 Ving\n\
committee@on the ~=是委員會成員@@form a committee=成立委員會;a committee member=委員\n\
commodity@@@a rare commodity=稀有的東西;commodity prices=商品價格\n\
common@in ~=共同的;~ to N=…共有的:all humans;~ among N=在…之間常見:teenagers@it is ~ for sb. to V=某人做…很常見@common practice=常見的做法;have N in common=有…共同點;common sense=常識;a common mistake=常見的錯誤;common ground=共同點\n\
commonly@@@commonly used=常用的;commonly known as=俗稱;commonly found in=常見於\n\
commonplace@it is ~ for sb. to V=某人做…很常見@@become commonplace=變得普遍\n\
commonwealth@@@the Commonwealth of Nations=大英國協;the Commonwealth Games=大英國協運動會\n\
communal@@@a communal kitchen=公用廚房;communal life=群居生活\n\
communicate@~ with sb.=和某人溝通:parents, others;~ sth. to sb.=把…傳達給某人:ideas, feelings@@communicate effectively=有效溝通;communicate in English=用英文溝通;communicate by email=用電子郵件聯絡\n\
communication@~ with N=與…的溝通:parents;~ between A and B=A 與 B 的溝通:teachers and students@@verbal communication=口語溝通;communication skills=溝通技巧;a means of communication=溝通工具;lack of communication=缺乏溝通\n\
communicative@@@communicative skills=溝通能力\n\
communicator@@@a good communicator=善於溝通的人\n\
communism@@@the collapse of communism=共產主義瓦解\n\
communist@@@the Communist Party=共產黨;a communist country=共產國家;communist rule=共產統治\n\
community@@@community service=社區服務;the local community=當地社區;a sense of community=社區意識\n\
commute@~ from A to B=從 A 通勤到 B:home, work;~ by N=搭…通勤:train, bus@@a long commute=長途通勤;commute to work=通勤上班\n\
commuter@@@a commuter train=通勤火車;daily commuters=每天通勤的人\n\
compact@@@a compact car=小型車;a compact disc=光碟\n\
companion@~ to sb.=某人的同伴:the old man@@a traveling companion=旅伴;a constant companion=形影不離的伙伴\n\
companionship@@@provide companionship=給予陪伴;need companionship=需要陪伴@不可數\n\
company@in the ~ of sb.=在某人的陪伴下:friends@@keep sb. company=陪伴某人;run a company=經營公司;set up a company=成立公司;be judged by the company one keeps=觀其友知其人@「陪伴」不可數\n\
comparable@~ to N=與…相當、可比:his level;~ with N=可與…比較:others@@comparable in size=大小相當\n\
comparative@@@comparative literature=比較文學;with comparative ease=相對輕鬆地\n\
comparatively@@@comparatively cheap=比較便宜的;comparatively easy=比較容易的\n\
compare@~ A with B=把 A 和 B 比較:this year with last year;~ A to B=把 A 比喻成 B:life to a journey;compared with N=與…相比:others, last year;compared to N=與…相比:the past@@beyond compare=無與倫比;compare notes=交換意見\n\
comparison@~ between A and B=A 與 B 的比較:the two cities;in ~ with N=與…相比:last year;by ~=相較之下@@make a comparison=做比較\n\
compartment@@@a luggage compartment=行李廂;a glove compartment=副駕駛前置物箱\n\
compass@@@use a compass=使用指南針;a moral compass=道德指引;a pair of compasses=圓規;compass points=方位\n\
compassion@~ for N=對…的憐憫:the poor@@show compassion=展現同情心\n\
compassionate@~ toward N=對…有同情心:the poor\n\
compatible@~ with N=與…相容、合得來:the system, his values@@@反義字 incompatible\n\
compel@@compel sb. to V=迫使某人做;feel compelled to V=覺得非做不可@a compelling reason=令人信服的理由\n\
compensate@~ for N=彌補、補償:the loss, his mistakes;~ sb. for N=因…賠償某人:the damage@@@＝ make up for\n\
compensation@~ for N=…的賠償:the injury;in ~=作為補償@@demand compensation=要求賠償;financial compensation=金錢賠償\n\
compete@~ in N=參加（比賽）:the Olympics;~ with sb.=與某人競爭:other schools;~ against sb.=與某人對抗:strong teams;~ for N=爭取:a prize, jobs@@compete fiercely=激烈競爭\n\
competence@~ in N=…的能力:English@@communicative competence=溝通能力\n\
competent@~ in N=勝任、擅長:English;~ at N/Ving=擅長:managing people@be ~ to V=有能力做@a competent teacher=稱職的老師@反義字 incompetent\n\
competition@~ between A and B=A 與 B 的競爭:the two teams;~ for N=爭奪…的競爭:jobs;in ~ with N=與…競爭:others@@an international competition=國際比賽;enter a competition=參加比賽;win a competition=贏得比賽;fierce competition=激烈的競爭;face competition=面臨競爭\n\
competitive@@@a competitive society=競爭激烈的社會;a competitive price=有競爭力的價格;highly competitive=競爭非常激烈\n\
competitor@~ in N=在…的競爭者:the market, the race;~ for N=爭奪…的對手:the title\n\
compile@~ N into N=把…彙編成:data, a report@@compile a list=列出清單\n\
complain@~ about N/Ving=抱怨:the noise, the food;~ to sb.=向某人抱怨:the manager;~ of N=說自己（身體不適）:a headache@~ that S V=抱怨…@complain to sb. about sth.=向某人抱怨某事@不及物，抱怨某事要加 about\n\
complaint@~ about N=對…的抱怨:the service;~ against sb.=對某人的控訴:the company@@make a complaint=提出抱怨、投訴;receive complaints=收到投訴\n\
complement@~ to N=…的補充、搭配:the meal@complement each other=互補@@complement 補充、搭配；compliment 稱讚\n\
complete@~ with N=附有:a garden@@complete a task=完成任務;a complete failure=徹底的失敗;complete a form=填表格\n\
completely@@@completely different=完全不同;completely forget=完全忘記;completely destroyed=全毀\n\
completion@~ of N=…的完成:the project;on ~=完成時@@near completion=接近完成;reach completion=完成\n\
complex@@@a complex problem=複雜的問題;an inferiority complex=自卑感\n\
complexion@@@a pale complexion=蒼白的膚色\n\
complexity@~ of N=…的複雜性:the problem, language\n\
compliance@~ with N=遵守:the law;in ~ with N=依照:the rules\n\
complicate@@@complicate matters=使事情更複雜;a complicated problem=複雜的問題\n\
complicated@@it is ~ to V=做…很複雜@a complicated problem=複雜的問題;a complicated process=複雜的過程\n\
complication@@@complications arise=出現併發症、麻煩;without complications=沒有併發症\n\
compliment@~ on N=對…的稱讚:her dress;~ sb. on N=稱讚某人的:his work@@pay sb. a compliment=稱讚某人;take it as a compliment=當作稱讚@complement 是「補足」，別拼錯\n\
comply@~ with N=遵守:the rules, a request@@refuse to comply=拒絕遵從@不及物，一定要加 with\n\
component@~ of N=…的成分、零件:the system@@a key component of=…的關鍵成分\n\
compose@be composed of N=由…組成:water, five parts@@compose music=作曲;compose oneself=使自己鎮定@＝ consist of（主動）＝ be made up of\n\
composer@@@a classical composer=古典作曲家;the composer of=…的作曲者\n\
composite@@@a composite material=複合材料;a composite photo=合成照片\n\
composition@~ of N=…的成分:the air@@an English composition=英文作文;write a composition=寫作文\n\
compound@@@a chemical compound=化合物;compound the problem=使問題惡化\n\
comprehend@@~ that S V=理解到…@fully comprehend=完全理解\n\
comprehensible@~ to N=…能理解的:everyone@@easily comprehensible=容易理解的\n\
comprehension@beyond ~=無法理解@@reading comprehension=閱讀理解;listening comprehension=聽力理解\n\
comprehensive@@@a comprehensive study=全面的研究;a comprehensive list=完整的清單@comprehensive 全面的；comprehensible 可理解的\n\
compress@~ N into N=把…壓縮成@@compress a file=壓縮檔案;compressed air=壓縮空氣\n\
comprise@@N comprise N=由…組成@be comprised of=由…組成@整體當主詞：The team comprises 11 players. 後面不加 of\n\
compromise@~ with sb.=與某人妥協:his parents;~ on N=在…上妥協:the price;~ between A and B=A 與 B 的折衷:the two sides@@reach a compromise=達成妥協;make a compromise=妥協\n\
compulsive@@@a compulsive liar=說謊成性的人;compulsive shopping=強迫性購物;a compulsive gambler=好賭成癮的人\n\
compulsory@@it is ~ to V=必須做@compulsory education=義務教育;compulsory subjects=必修科目@反義字 optional、voluntary\n\
compute@@@compute the cost=計算成本;cloud computing=雲端運算;computing power=運算能力\n\
computer@on the ~=用電腦、在電腦上;by ~=用電腦@@computer games=電腦遊戲;computer science=電腦科學;a computer program=電腦程式;use a computer=用電腦;a personal computer=個人電腦\n\
computerize@@@a computerized system=電腦化系統;computerize records=將紀錄電腦化\n\
comrade@@@comrade-in-arms=戰友;a fallen comrade=陣亡的同袍\n\
conceal@~ N from sb.=對某人隱瞞:the truth, his parents@@conceal the fact that=隱瞞…的事實\n\
concede@~ to N=向…讓步:their demands;~ N to N=把…讓給:the game, him@concede that S V=（不情願地）承認…@concede defeat=承認失敗\n\
conceited@~ about N=對…自負:his looks\n\
conceive@~ of N=想像、設想:a world without war;~ of N as N=把…看成:life, a journey@@conceive an idea=想出點子;conceive a child=懷孕\n\
concentrate@~ on N/Ving=專心於:studying, his work;~ N on N=把…集中在:energy, one task@@concentrate one's attention on=把注意力集中在…\n\
concentration@~ on N=對…的專注:his work;~ of N=…的濃度、集中:salt, people@@lose concentration=分心;powers of concentration=專注力\n\
concept@~ of N=…的概念:time, beauty@~ that S V=…的概念@a basic concept=基本概念;grasp a concept=掌握概念\n\
conception@~ of N=對…的概念:beauty\n\
concern@~ about N=對…的擔憂:health, safety;~ for N=對…的關心:others;be concerned about N=擔心:his health;be concerned with N=與…有關；關心:the environment;as far as … is ~ed=就…而言;~ over N=對…的憂慮:food safety@@of great concern=備受關切;raise concerns=引起擔憂;as far as I'm concerned=就我而言\n\
concerned@~ about N=擔心:her health, safety;be ~ with N=與…有關:history;as far as sb. is ~=就某人而言@be ~ that S V=擔心…@a concerned parent=憂心的家長\n\
concerning@~ N=關於:the plan, safety@@questions concerning=關於…的問題\n\
concert@in ~ with N=與…合作:others@@a concert hall=音樂廳;give a concert=舉辦演唱會;go to a concert=去聽演唱會;a pop concert=流行演唱會\n\
concession@~ to N=對…的讓步:the workers;~ on N=在…上的讓步:price@@make a concession=讓步\n\
concise@@@a concise summary=簡潔的摘要;clear and concise=清楚簡潔\n\
conclude@~ N with N=以…結束:a quote;~ from N=從…推斷:the data@~ that S V=斷定…@to conclude=總而言之\n\
conclusion@~ about N=關於…的結論:the case;in ~=總之（寫在結論段）@the ~ that S V=…的結論@come to a conclusion=得出結論;draw a conclusion=下結論;jump to conclusions=太快下結論\n\
conclusively@@@prove conclusively=確切證明\n\
concrete@@@concrete evidence=具體的證據;a concrete example=具體的例子;a concrete wall=水泥牆\n\
condemn@~ N as N=譴責…是:it, murder;~ N for N=因…譴責:him, his behavior;~ sb. to N=判某人:death@@strongly condemn=強烈譴責\n\
condense@~ N into N=把…濃縮成:one page;~ into N=凝結成:water\n\
condition@~ of N=…的狀況:the car;in good ~=狀況良好;on ~ that S V=條件是;under … ~s=在…的條件下:no, difficult@on ~ that S V=在…的條件下@weather conditions=天氣狀況;physical condition=身體狀況;working conditions=工作環境;out of condition=健康不佳;on no condition=絕不\n\
conduct@be ~ed by N=由…進行:researchers;~ N on N=對…進行（實驗、調查）:animals, students@@conduct a survey=做調查;conduct an experiment=做實驗;conduct research=做研究;conduct electricity=導電;a code of conduct=行為準則\n\
conductor@~ of N=…的導體:heat, electricity@@an orchestra conductor=樂團指揮;a train conductor=列車長;a good conductor=良導體\n\
cone@@@an ice cream cone=冰淇淋甜筒;a traffic cone=交通錐;a pine cone=松果\n\
confederation@~ of N=…的聯盟:trade unions\n\
confer@~ with sb. about N=與某人商議:the lawyer;~ N on sb.=授予某人:a degree\n\
conference@~ on N=關於…的會議:climate change;in ~=開會中@@a press conference=記者會;attend a conference=參加會議;hold a conference=舉行會議\n\
confess@~ to N/Ving=坦承:the crime, stealing;~ N to sb.=向某人坦白:the police@~ that S V=承認…@confess one's love=告白@to 是介係詞，接 Ving\n\
confession@~ of N=…的坦白:guilt@@make a confession=招認、告白\n\
confide@~ in sb.=向某人吐露心事;~ N to sb.=把…透露給:a secret\n\
confidence@~ in N=對…的信心:himself, the team;in ~=私下地@~ that S V=相信…的信心@gain confidence=建立信心;lose confidence=失去信心;build up confidence=建立信心;self-confidence=自信\n\
confident@~ in N=對…有信心:himself, his ability;~ about N=對…有信心:the future;~ of N/Ving=有把握:success, winning@~ that S V=有信心…@feel confident=感到有自信\n\
confidential@@@confidential information=機密資訊;keep N confidential=把…保密\n\
confidently@@@speak confidently=自信地說\n\
confine@~ N to N=把…侷限於:the subject;be confined to N=被困在、限於:bed, a wheelchair\n\
confirm@@~ that S V=確認、證實…@confirm a reservation=確認訂位;be confirmed by=由…證實\n\
confirmation@~ of N=…的確認:the booking@@receive confirmation=收到確認\n\
conflict@~ with N=與…衝突:his values, others;~ between A and B=A 與 B 的衝突:the two sides;~ over N=為…衝突:land;in ~ with N=與…牴觸:the facts@@resolve a conflict=化解衝突;a conflict of interest=利益衝突\n\
conform@~ to N=遵守、符合:the rules, social norms;~ with N=符合:the law\n\
conformity@in ~ with N=依照:the rules@@social conformity=社會從眾\n\
confront@be confronted with N=面臨:a problem, a choice;~ sb. with N=用…當面質問:evidence@@confront one's fears=面對恐懼\n\
confrontation@~ with N=與…的對抗:the police@@avoid confrontation=避免衝突\n\
confuse@~ A with B=把 A 和 B 搞混:salt with sugar;be confused about N=對…感到困惑:the rules;be confused by N=被…搞糊塗:the map@@get confused=搞混了@人用 confused，事物用 confusing\n\
confused@~ about N=對…困惑:the rules;~ by N=被…搞糊塗:the map@be ~ about what to V=不知道要做什麼@look confused=看起來困惑;get confused=搞混@人用 confused；事情用 confusing\n\
confusion@~ about N=對…的困惑:the rules;~ between A and B=把 A、B 搞混:the two words;in ~=混亂中、困惑地:look around@@cause confusion=造成混亂;avoid confusion=避免混淆\n\
congestion@@@traffic congestion=交通壅塞;ease congestion=紓解壅塞;nasal congestion=鼻塞\n\
congratulate@~ sb. on N/Ving=恭喜某人:his success, winning the game@@Congratulations on your graduation=恭喜你畢業@恭喜的事用 on\n\
congratulation@~s on N/Ving=恭喜你:your success, passing the test@@offer one's congratulations=道賀@要用複數，介係詞用 on\n\
congress@@@a member of Congress=國會議員;the US Congress=美國國會;pass Congress=在國會通過\n\
congressman@@@a former congressman=前國會議員\n\
conjunction@in ~ with N=與…一起:other groups\n\
connect@~ A to B=把 A 接到 B:the printer to the computer;~ A with B=把 A 和 B 連結、聯想:music with happiness;be connected with N=和…有關:the case@@connect to the Internet=連上網路;closely connected=關係密切\n\
connected@~ to N=與…相連、有關:the Internet, the crime;~ with N=與…有關:the case@@well connected=人脈廣\n\
connection@~ between A and B=A 與 B 的關聯:smoking and cancer;~ with N=與…的關聯:the case;in ~ with N=關於:the crime@@make a connection=建立連結;an Internet connection=網路連線\n\
conquer@@@conquer one's fear=克服恐懼;conquer the world=征服世界\n\
conquest@~ of N=對…的征服:space, the city\n\
conscience@on one's ~=良心不安@@a guilty conscience=良心不安;a clear conscience=問心無愧\n\
conscientious@~ about N=對…認真負責:his work@@a conscientious student=認真的學生\n\
conscious@~ of N=意識到:the danger, being watched@~ that S V=意識到…@make a conscious effort=刻意努力;health-conscious=注重健康的;self-conscious=不自在的\n\
consciously@@@consciously or not=有意無意;consciously choose=有意識地選擇\n\
consciousness@~ of N=對…的意識:the problem@@lose consciousness=失去意識;regain consciousness=恢復意識\n\
consecutive@@@for three consecutive days=連續三天;the third consecutive year=連續第三年\n\
consensus@~ on N=對…的共識:the issue;~ among N=在…之間的共識:experts@~ that S V=…的共識@reach a consensus=達成共識\n\
consent@~ to N=同意:the plan, treatment;without sb.'s ~=未經某人同意@~ to V=同意做@give one's consent=同意;parental consent=家長同意\n\
consequence@~ of N=…的後果:the war, his actions;as a ~=結果、因此;in ~ of N=由於:the storm@@face the consequences=面對後果;take the consequences=承擔後果;serious consequences=嚴重後果\n\
consequent@~ on N=隨…而來的:the war@@the consequent loss=隨之而來的損失\n\
consequently@@@and consequently=因此@前面用分號或句號\n\
conservation@~ of N=…的保育:nature, energy@@wildlife conservation=野生動物保育;water conservation=節約用水\n\
conservative@~ about N=對…保守:changes@@a conservative estimate=保守估計;conservative views=保守的觀點\n\
conserve@@@conserve energy=節約能源;conserve water=節約用水;conserve wildlife=保育野生動物\n\
consider@~ N as N=把…視為:a friend@~ Ving=考慮做;~ N (to be) adj./N=認為…是;~ that S V=認為…@all things considered=從各方面考量;be considered to be=被認為是@consider 後面接 Ving，不接 to V\n\
considerable@@@a considerable amount of=相當多的;considerable time=相當多的時間@considerable 相當大的；considerate 體貼的\n\
considerably@@@considerably larger=大得多;vary considerably=差異很大;considerably reduce=大幅降低\n\
considerate@~ of N=體貼:others;~ toward sb.=對某人體貼:his classmates@it is ~ of sb. to V=某人做…很體貼@@considerate 體貼的；considerable 相當多的\n\
consideration@~ for N=對…的體貼、考量:others;under ~=考慮中;in ~ of N=考慮到:his age@@take N into consideration=把…納入考慮;out of consideration for=出於對…的體貼\n\
consist@~ of N=由…組成:three parts, water and salt;~ in N/Ving=在於:helping others@@@不及物，沒有被動，不用進行式\n\
consistency@~ in N=在…的一致:quality@@lack consistency=缺乏一致性\n\
consistent@~ with N=與…一致:the facts, his words;~ in N=在…上始終如一:his efforts@@a consistent effort=持續的努力\n\
consistently@@@consistently high=一直很高的;perform consistently=表現穩定\n\
consolation@~ to N=對…的安慰:the family@@a consolation prize=安慰獎\n\
console@~ sb. with N=用…安慰某人:a hug;~ sb. on N=為…安慰某人:his loss\n\
consolidate@@@consolidate one's position=鞏固地位;consolidate power=鞏固權力\n\
consonant@~ with N=與…一致:his beliefs@@consonants and vowels=子音與母音\n\
conspicuous@~ by one's absence=因缺席而引人注意@@a conspicuous place=顯眼的地方;conspicuous consumption=炫耀性消費\n\
conspiracy@~ against N=反對…的陰謀:the king@conspiracy to V=密謀做@a conspiracy theory=陰謀論\n\
conspire@~ against N=密謀對抗:the king@conspire to V=密謀做\n\
constant@@@a constant supply of=…的持續供應;constant noise=不斷的噪音;constant change=不斷的改變\n\
constantly@@@constantly changing=不斷變化的;be constantly Ving=不斷做\n\
constitute@@@constitute a crime=構成犯罪;constitute a threat=構成威脅;constitute 20% of=占…的 20%@constitute ＝ make up，主詞是「部分」；不用進行式\n\
constitution@@@the Constitution=憲法;a strong constitution=強健的體質\n\
constitutional@@@constitutional rights=憲法權利\n\
constraint@~ on N=對…的限制:spending@@time constraints=時間限制;budget constraints=預算限制\n\
construct@be constructed of N=用…建造:steel@@construct a bridge=造橋;construct a sentence=造句\n\
construction@~ of N=…的興建:the dam;under ~=施工中@@a construction site=工地;a construction worker=建築工人\n\
constructive@@@constructive criticism=有建設性的批評;constructive advice=有建設性的建議\n\
constructively@@@criticize constructively=提出有建設性的批評\n\
consular@@@consular services=領事服務\n\
consult@~ sb. about N=就…請教某人:the problem;~ with sb.=與某人商議:his lawyer@@consult a doctor=看醫生;consult a dictionary=查字典\n\
consultant@~ to N=…的顧問:the company@@a financial consultant=財務顧問\n\
consultation@~ with N=與…的諮詢:a doctor;in ~ with N=與…商議後:experts\n\
consume@be consumed by N=被…占據:guilt, jealousy;be consumed with N=滿懷:anger@@consume energy=消耗能量;time-consuming=耗時的\n\
consumer@@@consumer protection=消費者保護;consumer goods=消費品;consumer behavior=消費行為\n\
consumption@~ of N=…的消耗、攝取:energy, sugar@@reduce consumption=減少消耗;power consumption=耗電量\n\
contact@~ with N=與…的接觸:the outside world;in ~ with N=與…有聯繫:old friends@@make eye contact=眼神接觸;keep in contact=保持聯繫;lose contact with=與…失聯;contact information=聯絡資訊@動詞及物：contact sb.，不加 with\n\
contagious@@@a contagious disease=傳染病;laughter is contagious=笑會傳染;highly contagious=傳染力很強\n\
contain@@@contain vitamins=含有維生素;contain one's anger=克制怒氣;contain alcohol=含酒精;contain sugar=含糖@及物；不用進行式\n\
container@@@an airtight container=密封容器;a plastic container=塑膠容器;a container ship=貨櫃船;a food container=食物容器\n\
contaminate@be contaminated with N=被…汙染:bacteria;be contaminated by N=被…汙染:chemicals@@contaminated water=受汙染的水\n\
contemplate@@~ Ving=考慮做@contemplate the future=思索未來\n\
contemporary@~ with N=與…同時代:Shakespeare@@contemporary art=當代藝術;contemporary society=當代社會\n\
contempt@~ for N=對…的輕視:the rich;beneath ~=不值得一顧@@hold sb. in contempt=瞧不起某人;with contempt=輕蔑地\n\
contend@~ with N=應付:problems;~ for N=競爭:the title@contend that S V=主張…\n\
content@be ~ with N=對…滿足:his life, what he has@~ to V=樂意做@to one's heart's content=盡情地;a table of contents=目錄;the content of the book=書的內容\n\
contented@~ with N=對…滿足:his life@@a contented smile=滿足的微笑\n\
contention@in ~ for N=角逐:the title@one's ~ that S V=某人的論點是…@a bone of contention=爭執的焦點\n\
contentment@@@a sigh of contentment=滿足的嘆息;find contentment in=在…找到滿足\n\
contest@~ for N=爭奪…的競賽:the title@@a speech contest=演講比賽;enter a contest=參加比賽;win a contest=贏得比賽\n\
contestant@@@a beauty contestant=選美參賽者;contestants compete=參賽者競爭\n\
context@in the ~ of N=在…的背景下:history;out of ~=斷章取義@@guess the meaning from context=從上下文猜意思\n\
continent@@@the African continent=非洲大陸\n\
continental@@@a continental breakfast=歐式早餐;continental Europe=歐洲大陸;continental drift=大陸漂移\n\
contingent@~ on N=取決於:the results, the weather\n\
continual@@@continual noise=不斷的噪音@continual 一再發生；continuous 持續不中斷\n\
continually@@@continually change=不斷改變\n\
continuation@~ of N=…的延續:the story\n\
continue@~ with N=繼續:his work@~ to V=繼續做;~ Ving=繼續做@to be continued=未完待續\n\
continuity@~ in N=在…的連續性:the story\n\
continuous@@@continuous rain=連續不停的雨;a continuous process=持續的過程\n\
continuously@@@run continuously=持續運轉;rain continuously=不停下雨\n\
contract@~ with N=與…的合約:the company;under ~=有合約在身@~ to V=做…的合約@sign a contract=簽約;break a contract=違約;contract a disease=染病\n\
contractor@@@a building contractor=建築承包商;a private contractor=私人承包商;an independent contractor=獨立承攬人\n\
contradict@@@contradict oneself=自相矛盾;contradict each other=互相牴觸\n\
contradiction@~ between A and B=A、B 間的矛盾:his words and actions;in ~ to N=與…矛盾:the facts@@a contradiction in terms=自相矛盾\n\
contradictory@~ to N=與…矛盾:the facts@@contradictory statements=互相矛盾的說法\n\
contrary@on the ~=相反地;~ to N=與…相反:popular belief, expectations@@evidence to the contrary=反面的證據\n\
contrast@in ~ to N=與…形成對比:his brother;~ with N=與…對比:the white wall;by ~=相較之下;~ between A and B=A 與 B 的對比:rich and poor@@a sharp contrast=強烈對比\n\
contribute@~ to N/Ving=促成；貢獻給:success, making a better world;~ N to N=捐…給:charity@@contribute money=捐錢;contribute greatly to=對…貢獻很大@to 是介係詞，後面接 Ving；好事壞事都能「促成」\n\
contribution@~ to N=對…的貢獻:society, science@@make a contribution to=對…做出貢獻;a major contribution=重大貢獻\n\
control@under ~=在控制中;out of ~=失控;in ~ of N=掌控:the situation;~ over N=對…的掌控:his life;beyond one's ~=無法掌控@@remote control=遙控、遙控器;lose control of=對…失去控制;self-control=自制力;take control of=掌控…;birth control=節育\n\
controller@@@a game controller=遊戲手把;an air traffic controller=航管員;a remote controller=遙控器\n\
controversial@@@a controversial issue=具爭議的議題;highly controversial=極具爭議\n\
controversy@~ over N=關於…的爭議:the new law@@cause controversy=引發爭議\n\
convene@@@convene a meeting=召開會議\n\
convenience@at one's ~=在某人方便時;for ~=為了方便@@a convenience store=便利商店;at your earliest convenience=在你方便時盡快\n\
convenient@~ for sb.=對某人方便:you@it is ~ to V=做…很方便@whenever it is convenient for you=你方便的時候;a convenient location=方便的地點@不能用人當主詞（✗ you are convenient）\n\
convention@by ~=按照慣例@@social conventions=社會習俗;hold a convention=舉辦大會\n\
conventional@@@conventional wisdom=普遍的看法;a conventional method=傳統方法\n\
converge@~ on N=湧向:the square;~ with N=與…匯合@@roads converge=道路匯合\n\
conversation@~ with sb.=與某人的對話:my friend;~ about N=關於…的對話:music@@have a conversation=對話;start a conversation=開啟話題;hold a conversation=進行對話\n\
converse@~ with sb.=和某人交談:strangers;~ in N=用…交談:English\n\
conversely@@@or conversely=或相反地@句首，後面加逗號\n\
conversion@~ of N into N=把…轉換成:waste, energy;~ to N=改信；改用:Islam\n\
convert@~ N into N=把…轉換成:a hotel, energy;~ N to N=把…轉為:dollars;~ to N=改信:Buddhism@@convert waste into energy=把廢棄物變能源\n\
convertible@~ into N=可轉換成:cash@@a red convertible=紅色敞篷車\n\
convey@~ N to sb.=把…傳達給某人:readers, my thanks@~ that S V=傳達…@convey a message=傳達訊息;convey meaning=傳達意思\n\
convict@be convicted of N=被判…罪:murder, theft\n\
conviction@~ for N=…的定罪:theft@~ that S V=堅信…@a strong conviction=堅定的信念\n\
convince@~ sb. of N=使某人相信:his honesty;be convinced of N=深信:his innocence@~ sb. that S V=使某人相信…;~ sb. to V=說服某人做@a convincing argument=有說服力的論點\n\
convinced@~ of N=深信:his innocence@be ~ that S V=深信…@firmly convinced=堅信\n\
convincing@@@a convincing argument=有說服力的論點;convincing evidence=令人信服的證據\n\
cook@~ for sb.=為某人煮飯:the family@~ sb. N=煮…給某人吃@do the cooking=做飯;a good cook=很會煮飯的人\n\
cookbook@@@a vegetarian cookbook=素食食譜書\n\
cooker@@@a rice cooker=電鍋;a pressure cooker=壓力鍋;a gas cooker=瓦斯爐@廚師是 cook，不是 cooker\n\
cookie@@@a fortune cookie=幸運籤餅;bake cookies=烤餅乾;a chocolate chip cookie=巧克力豆餅乾\n\
cool@~ down=冷卻、降溫;~ off=冷靜、涼快@@stay cool=保持冷靜\n\
cooperate@~ with sb.=與某人合作:the police;~ in N/Ving=在…上合作:solving the case;~ on N=合作（做）:a project@@cooperate closely=密切合作\n\
cooperation@~ with N=與…的合作:other countries;in ~ with N=與…合作:the school;~ between A and B=A 與 B 的合作:the two teams@@international cooperation=國際合作\n\
cooperative@~ with sb.=跟…合作:the police@@cooperative learning=合作學習\n\
coordinate@~ with N=與…協調:other groups@@hand-eye coordination=手眼協調\n\
coordination@~ between A and B=A、B 間的協調:the eyes and hands@@hand-eye coordination=手眼協調\n\
coordinator@@@a project coordinator=專案協調人\n\
cop@@@call the cops=報警;a traffic cop=交通警察\n\
cope@~ with N=處理、應付:stress, problems, change@@have trouble coping=難以應付@不及物，一定加 with\n\
copper@@@copper wire=銅線;a copper coin=銅幣;a copper mine=銅礦\n\
copy@~ N from N=從…抄:the Internet;a ~ of N=…的一份副本、一本:the book, the letter@@make a copy of=影印…;a hard copy=紙本\n\
copyright@~ on N=…的版權:the song@@protected by copyright=受版權保護;copyright laws=著作權法;break copyright=侵犯版權\n\
coral@@@a coral reef=珊瑚礁;coral bleaching=珊瑚白化\n\
cord@@@a spinal cord=脊髓;an extension cord=延長線;cut the cord=脫離依賴;vocal cords=聲帶\n\
core@at the ~ of N=在…的核心:the problem@@core values=核心價值;the core of the problem=問題核心;core subjects=主要科目\n\
corn@@@corn soup=玉米湯;corn flakes=玉米片;grow corn=種玉米;an ear of corn=一根玉米\n\
corner@at the ~=在轉角;in the ~ of N=在…（室內）角落:the room;around the ~=在附近；即將來臨@@turn the corner=轉彎、好轉;cut corners=偷工減料;out of the corner of one's eye=用眼角餘光\n\
cornerstone@~ of N=…的基石:democracy, the theory@@lay the cornerstone=奠基\n\
coronation@@@the coronation of the king=國王加冕\n\
corporate@@@corporate culture=企業文化;corporate social responsibility=企業社會責任\n\
corporation@@@a multinational corporation=跨國公司\n\
corpse@@@a dead corpse=屍體;find a corpse=發現屍體;identify a corpse=指認屍體\n\
correct@@~ me if I'm wrong=如有錯請指正@a correct answer=正確答案;correct a mistake=改正錯誤;politically correct=政治正確\n\
correctly@@@answer correctly=答對;if I remember correctly=如果我沒記錯;use sth. correctly=正確使用\n\
correlate@~ with N=與…相關:income, stress\n\
correlation@~ between A and B=A、B 間的關聯:diet and health;~ with N=與…的關聯:age@@a strong correlation=高度相關\n\
correspond@~ to N=相當於:the number;~ with N=與…一致；與…通信:the facts, a friend\n\
correspondence@~ with sb.=與…通信:a friend;~ between A and B=A、B 的一致、通信:the two\n\
correspondent@@@a war correspondent=戰地記者;a foreign correspondent=駐外記者\n\
corridor@@@down the corridor=走廊那頭;a long corridor=長廊;the corridors of power=權力核心\n\
corrupt@@@a corrupt official=貪官;corrupt politicians=貪腐的政客\n\
corruption@@@political corruption=政治腐敗;fight corruption=打擊貪腐\n\
cosmetic@@@cosmetic surgery=整形手術\n\
cosmetics@@@a cosmetics company=化妝品公司;use cosmetics=使用化妝品;cosmetic surgery=整形手術\n\
cosmic@@@cosmic rays=宇宙射線\n\
cosmopolitan@@@a cosmopolitan city=國際化都市\n\
cost@~ of N=…的費用:living;at the ~ of N=以…為代價:his life, his health;at all ~s=不惜代價;at any ~=不計代價@~ sb. money=花某人（錢）;it ~s money to V=做…要花（錢）@the cost of living=生活費;cost a fortune=花大錢;low-cost=低成本@事物當主詞；三態 cost-cost-cost\n\
costly@~ to V=做起來花錢@@a costly mistake=代價很高的錯誤\n\
costume@@@a Halloween costume=萬聖節服裝;traditional costume=傳統服裝\n\
cosy@@@a cosy room=溫馨舒適的房間@英式；美式 cozy\n\
cottage@@@a country cottage=鄉間小屋;cottage cheese=茅屋起司;a cottage industry=家庭手工業\n\
cotton@@@cotton candy=棉花糖;a cotton shirt=棉質襯衫;pure cotton=純棉;pick cotton=採棉花\n\
couch@on the ~=在沙發上@@a couch potato=整天看電視的懶人\n\
cough@~ up N=咳出:blood@@have a cough=咳嗽;cough medicine=咳嗽藥\n\
could@@~ V=能（過去式）；可以（委婉）@could have V-pp=當時本來可以;as ... as one could=盡可能\n\
council@@@the city council=市議會;the student council=學生會\n\
counsel@~ sb. on N=輔導某人:career choices@counsel sb. to V=勸某人做@seek counsel=尋求建議\n\
counseling@@@marriage counseling=婚姻諮商;career counseling=職涯諮詢;seek counseling=尋求諮商\n\
counselor@@@a school counselor=學校輔導老師\n\
count@~ on N=依賴、指望:me, his help;~ N as N=把…視為:a friend;~ for N=有價值:nothing@@count from 1 to 10=從一數到十;every minute counts=分秒必爭;lose count of=數不清\n\
countable@@@a countable noun=可數名詞\n\
countdown@~ to N=…的倒數:the new year@@a New Year's countdown=跨年倒數\n\
countenance@@@a pleasant countenance=和善的面容\n\
counter@~ N with N=用…反擊:facts;over the ~=不需處方@@a checkout counter=結帳櫃檯\n\
counteract@@@counteract the effect=抵銷影響\n\
counterattack@~ on N=對…的反擊@@launch a counterattack=發動反擊\n\
counterpart@@@one's counterparts in=在…的對等人物@如 American students and their Taiwanese counterparts\n\
counterproductive@@@prove counterproductive=適得其反\n\
countless@@@countless times=無數次;countless hours=無數小時@後面接複數名詞\n\
country@in the ~=在國內、在鄉下;~ of N=…的國家:origin@@a developing country=開發中國家;a developed country=已開發國家;home country=祖國;across the country=全國各地;one's native country=祖國;country music=鄉村音樂;a foreign country=外國\n\
countryside@in the ~=在鄉下\n\
county@@@Hualien County=花蓮縣;a county fair=縣市集;the county government=縣政府\n\
couple@a ~ of N=幾個；兩個:days, friends@@a married couple=夫婦;a young couple=年輕情侶\n\
coupon@~ for N=…的優惠券:a free drink@@a discount coupon=折價券;use a coupon=使用優惠券\n\
courage@@have the ~ to V=有勇氣做@pluck up one's courage=鼓起勇氣;lose courage=失去勇氣@不可數\n\
courageous@~ of sb. to V=某人做…很勇敢@@a courageous decision=勇敢的決定\n\
courageously@@@act courageously=勇敢行動\n\
course@of ~=當然;~ on N=…的課程:art history;in the ~ of N=在…過程中:time@@take a course=修課;a main course=主菜;a required course=必修課;change course=改變方向\n\
court@on the ~=在球場上;in ~=在法庭上@@a court case=法院案件;go to court=上法院;take sb. to court=控告某人;the Supreme Court=最高法院\n\
courteous@~ to sb.=對某人有禮:customers\n\
courtesy@~ of N=由…提供:the museum@have the courtesy to V=有禮貌做@treat sb. with courtesy=禮貌待人\n\
courtship@@@a courtship dance=求偶舞\n\
courtyard@in the ~=在庭院@@a central courtyard=中庭\n\
cousin@~ of N=…的表（堂）親:mine@@a distant cousin=遠房親戚;a second cousin=遠房表親\n\
cover@be covered with N=被…覆蓋:snow, dust;be covered in N=滿是:mud;~ up N=掩蓋:the truth;~ for sb.=替某人代班:me;from ~ to ~=從頭到尾（讀）@@cover the cost=支付費用;cover a topic=涵蓋主題;cover a distance=走…距離\n\
coverage@~ of N=…的報導:the election@@media coverage=媒體報導;news coverage=新聞報導;insurance coverage=保險範圍\n\
covet@@@a coveted prize=令人垂涎的獎項\n\
cow@@@milk a cow=擠牛奶;a sacred cow=不可批評的事物;cow's milk=牛奶\n\
coward@@@call sb. a coward=罵某人膽小鬼\n\
cowardice@@@an act of cowardice=懦弱的行為\n\
cowardly@it is ~ to V=做…很懦弱@@a cowardly act=懦弱的行為;a cowardly attack=卑鄙的攻擊\n\
cowboy@@@a cowboy hat=牛仔帽;a cowboy movie=西部片\n\
coworker@@@get along with coworkers=與同事相處\n\
cozy@@@a cozy room=溫馨舒適的房間\n\
crab@@@a hermit crab=寄居蟹;crab meat=蟹肉;steamed crab=清蒸螃蟹\n\
crack@~ down on N=取締:drunk driving;~ in N=…的裂縫:the wall@@crack a joke=說笑話;crack a code=破解密碼;crack an egg=打蛋\n\
crackdown@~ on N=對…的取締:drugs, drunk driving\n\
cracker@@@cheese and crackers=起司配餅乾;fire crackers=鞭炮;shrimp crackers=蝦餅\n\
cradle@from the ~ to the grave=從生到死;the ~ of N=…的發源地:civilization\n\
craft@@@arts and crafts=手工藝;traditional crafts=傳統工藝\n\
craftsmanship@@@fine craftsmanship=精湛工藝\n\
cram@~ for N=為…臨時抱佛腳:a test;~ N into N=把…塞進:clothes, the bag;be ~med with N=塞滿:people@@a cram school=補習班\n\
cramp@@@stomach cramps=胃痙攣;have a cramp=抽筋;cramp one's style=使某人放不開;leg cramp=腿抽筋\n\
crane@@@a paper crane=紙鶴;crane one's neck=伸長脖子;a tower crane=塔式起重機\n\
crank@~ up N=調高、加強:the volume@@turn the crank=轉動曲柄\n\
cranky@@@get cranky=變得暴躁\n\
crash@~ into N=撞上:a tree, a wall@@a car crash=車禍;a plane crash=空難;the computer crashed=電腦當機\n\
crate@~ of N=一箱…:apples, beer@@a wooden crate=木箱\n\
crater@@@a volcanic crater=火山口;a moon crater=月球坑洞\n\
craving@~ for N=對…的渴望:chocolate, attention@@satisfy a craving=解饞\n\
crawl@~ into N=爬進:bed, a hole;~ with N=爬滿:ants@@a traffic crawl=車流緩慢\n\
craze@~ for N=對…的狂熱:yoga@@the latest craze=最新的熱潮\n\
crazy@~ about N=為…著迷:basketball, him@be ~ to V=做…真是瘋了@go crazy=發瘋;drive sb. crazy=把某人逼瘋\n\
cream@@@ice cream=冰淇淋;whipped cream=鮮奶油;sun cream=防曬乳;the cream of the crop=菁英\n\
creamy@@@creamy soup=濃湯;a creamy texture=綿密口感\n\
create@be ~d by N=由…創造:humans;~ N for sb.=為某人創造:others@@create an atmosphere=營造氣氛;create jobs=創造工作機會;create a problem=製造問題\n\
creation@~ of N=…的創造:jobs, the world@@job creation=創造就業\n\
creative@~ in Ving=在…有創意:solving problems;~ with N=善於活用:words@@creative ideas=有創意的點子;creative writing=創意寫作\n\
creativity@~ in N/Ving=在…的創意:problem solving@@encourage creativity=鼓勵創意;a lack of creativity=缺乏創意@不可數\n\
creator@~ of N=…的創作者:the show@@a content creator=內容創作者\n\
creature@@@sea creatures=海洋生物;living creatures=生物\n\
credibility@@@lose credibility=失去可信度;damage one's credibility=損害信譽\n\
credible@@@a credible source=可信的來源;a credible explanation=可信的解釋\n\
credit@~ for N/Ving=…的功勞:the idea, helping;~ N to N=把（功勞）歸於:hard work;~ sb. with N/Ving=把…的功勞歸於某人:inventing it;be credited with N/Ving=被認為有…的功勞:the discovery;on ~=用賒帳:buy a sofa@@take the credit for=把功勞攬在身上;give sb. credit for=肯定某人的…;a credit card=信用卡;deserve credit=值得肯定@credit 人 with 事＝credit 事 to 人\n\
creed@@@race, color or creed=種族、膚色或信仰\n\
creek@@@up the creek=陷入困境;a small creek=小溪\n\
creep@~ into N=悄悄進入:the room;~ up on sb.=悄悄接近某人:him@@give sb. the creeps=讓某人毛骨悚然@三態 creep-crept-crept\n\
crew@~ of N=…人的團隊:ten@@crew members=機組人員、組員\n\
cricket@@@play cricket=打板球;a cricket match=板球賽;crickets chirp=蟋蟀鳴叫\n\
crime@~ against N=對…的犯罪:humanity@@commit a crime=犯罪;the crime rate=犯罪率;fight crime=打擊犯罪;the scene of the crime=犯罪現場\n\
criminal@@@a criminal investigation=刑事調查;criminal behavior=犯罪行為;a criminal record=前科;criminal law=刑法\n\
cripple@be ~d by N=因…癱瘓、重創:debt, disease@@a crippling disease=使人殘廢的疾病;crippling debt=沉重的債務@稱人 cripple 有冒犯意味，用 disabled\n\
crisis@in ~=處於危機@@a financial crisis=金融危機;a food crisis=糧食危機;an economic crisis=經濟危機;an energy crisis=能源危機;a midlife crisis=中年危機;face a crisis=面臨危機@複數 crises\n\
crisp@@@a crisp apple=爽脆的蘋果;crisp air=清新的空氣\n\
crispy@@@crispy fried chicken=脆皮炸雞;golden and crispy=金黃酥脆\n\
criterion@~ for N=…的標準:selection@@meet the criteria=符合標準@複數是 criteria\n\
critic@~ of N=批評…的人:the government@@a film critic=影評人@critic 評論家；criticism 批評；critical 批評的、關鍵的\n\
critical@~ of N=對…很挑剔、批評:his work;~ to N=對…極重要:success;~ for N=對…很關鍵:the future@it is ~ that S (should) V=…非常重要@critical thinking=批判性思考;in critical condition=病危;a critical moment=關鍵時刻\n\
critically@@@critically ill=病危的;think critically=批判思考;critically endangered=極度瀕危的;critically acclaimed=獲評論家好評的\n\
criticism@~ of N=對…的批評:the policy;~ from N=來自…的批評:the public@@face criticism=面對批評;accept criticism=接受批評;constructive criticism=有建設性的批評\n\
criticize@~ sb. for N/Ving=因…批評某人:his mistakes, being lazy@@be criticized for=因…受批評;harshly criticize=嚴厲批評\n\
critique@~ of N=對…的評論:the plan@@write a critique=寫評論\n\
crocodile@@@crocodile tears=假慈悲;crocodile skin=鱷魚皮\n\
crop@@@grow crops=種植作物;crop up=突然出現\n\
cross@~ out=劃掉@@cross the street=過馬路;cross one's mind=閃過腦海;keep one's fingers crossed=祈求好運;cross one's legs=翹腳\n\
crossing@@@a pedestrian crossing=行人穿越道;a border crossing=過境處\n\
crossroad@at a ~s=在十字路口@@come to a crossroads=來到十字路口@常寫成 crossroads\n\
crouch@~ down=蹲下;~ behind N=蹲在…後:the wall\n\
crow@@@as the crow flies=直線距離;eat crow=認錯;crow's feet=魚尾紋\n\
crowd@~ of N=一群…:people;be crowded with N=擠滿:tourists, cars;~ into N=擠進:the room@@follow the crowd=隨波逐流;stand out from the crowd=與眾不同;draw a crowd=吸引人群\n\
crowded@~ with N=擠滿:tourists@@a crowded bus=擁擠的公車\n\
crown@be ~ed (as) N=被加冕為、奪冠:king, champion@@crown prince=王儲;the crown jewels=御寶;to crown it all=更糟（好）的是\n\
crucial@~ to N=對…極重要:success, survival;~ for N=對…很關鍵:the future@it is ~ that S (should) V=…極重要;it is ~ to V=做…很關鍵@play a crucial role in=在…扮演關鍵角色;a crucial factor=關鍵因素\n\
crude@@@crude oil=原油;a crude joke=粗俗的笑話\n\
cruel@~ to N=對…殘忍:animals@it is ~ to V=做…很殘忍@a cruel joke=殘酷的玩笑\n\
cruelly@@@treat sb. cruelly=殘忍對待\n\
cruelty@~ to N=對…的殘忍:animals@@an act of cruelty=殘忍的行為\n\
cruise@@@go on a cruise=搭遊輪旅行;a cruise ship=遊輪\n\
crumble@~ into N=碎成、崩解成:dust, pieces@@crumbling walls=崩壞的牆\n\
crunchy@@@crunchy peanut butter=顆粒花生醬;crisp and crunchy=香脆\n\
crush@have a ~ on sb.=暗戀某人@@crush sb.'s dream=粉碎某人的夢想\n\
crust@@@bread crust=麵包皮;the earth's crust=地殼\n\
crutch@on ~es=拄著拐杖@@a pair of crutches=一副拐杖\n\
cry@~ over N=為…哭:the loss;~ for N=哭著要:help, food;~ out=大叫@@burst out crying=突然大哭;cry one's eyes out=哭得很傷心;it is no use crying over spilled milk=覆水難收\n\
crystal@@@crystal clear=一清二楚\n\
cub@@@a lion cub=幼獅;a bear cub=小熊;a Cub Scout=幼童軍;a panda cub=熊貓寶寶\n\
cube@@@an ice cube=冰塊;a sugar cube=方糖;cut into cubes=切丁;a Rubik's Cube=魔術方塊\n\
cubic@@@a cubic meter=一立方公尺\n\
cucumber@@@as cool as a cucumber=非常冷靜;cucumber salad=小黃瓜沙拉\n\
cue@~ to V=做…的提示:start;on ~=正好在這時:arrive@@take one's cue from=學…的樣子;miss a cue=錯過提示\n\
cuisine@@@local cuisine=當地菜餚;French cuisine=法國菜\n\
culinary@@@culinary skills=廚藝;a culinary school=廚藝學校;culinary delights=美食\n\
culminate@~ in N=以…告終（達高潮）:victory, a big party\n\
cult@@@a cult film=邪典電影、小眾經典;a religious cult=邪教\n\
cultivate@@@cultivate a habit=培養習慣;cultivate land=耕種土地;cultivate one's interest=培養興趣\n\
cultivation@~ of N=…的培養、栽種:rice, good habits\n\
cultural@@@cultural differences=文化差異;cultural exchange=文化交流;cultural background=文化背景\n\
culturally@@@culturally diverse=文化多元的;culturally different=文化不同的\n\
culture@~ of N=…的文化:Japan, respect@@traditional culture=傳統文化;youth culture=青年文化;preserve culture=保存文化;culture shock=文化衝擊;popular culture=流行文化;different cultures=不同的文化\n\
cumulative@@@a cumulative effect=累積效果\n\
cunning@@@as cunning as a fox=像狐狸一樣狡猾\n\
cup@~ of N=一杯…:tea@@not one's cup of tea=不合某人的喜好;the World Cup=世界盃;a paper cup=紙杯\n\
cupboard@@@a kitchen cupboard=廚房櫥櫃;a skeleton in the cupboard=不可告人的祕密\n\
curative@@@curative effects=療效\n\
curb@@@curb spending=抑制支出;curb one's anger=克制怒氣\n\
cure@~ for N=…的療法:cancer, a cold;~ sb. of N=治好某人的:the disease@@prevention is better than cure=預防勝於治療;a miracle cure=神奇療法@cure 人 of 病\n\
curfew@@@impose a curfew=實施宵禁;break curfew=違反宵禁;under curfew=在宵禁中\n\
curiosity@~ about N=對…的好奇心:the world;out of ~=出於好奇@@satisfy one's curiosity=滿足好奇心;curiosity killed the cat=好奇心害死貓\n\
curious@~ about N=對…好奇:the world, other cultures@~ to V=很想（知道）@curious to know=好奇想知道\n\
curl@~ up=蜷縮；捲起:on the sofa@@curl one's hair=把頭髮弄捲\n\
curly@@@curly hair=捲髮\n\
currency@@@currency exchange=貨幣兌換;foreign currency=外幣;gain currency=流行起來\n\
current@@@current events=時事;the current situation=目前情況;current trends=目前趨勢;an electric current=電流\n\
currently@@@currently available=目前可得的;be currently Ving=目前正在\n\
curriculum@@@the school curriculum=學校課程;be included in the curriculum=納入課程\n\
curry@~ favor with sb.=討好某人@@curry rice=咖哩飯;chicken curry=咖哩雞;curry powder=咖哩粉\n\
curse@~ sb. for N=咒罵某人:the mistake@@under a curse=受到詛咒\n\
curtain@@@draw the curtains=拉上窗簾;behind the curtain=幕後;raise the curtain=揭幕\n\
curve@@@a learning curve=學習曲線;a curve in the road=彎道;throw sb. a curve=出其不意考倒某人;a steep curve=陡峭曲線\n\
cushion@~ N against N=使…免受衝擊:them, the shock@@cushion the blow=減輕衝擊\n\
custody@~ of N=…的監護權:the child;in ~=被拘留:the suspect is@@take sb. into custody=拘留某人\n\
custom@it is a ~ to V=習俗上會做…@@local customs=當地習俗;a social custom=社會習俗;go through customs=通過海關@custom 社會習俗；habit 個人習慣\n\
customary@~ for sb. to V=某人習慣做@it is ~ to V=習慣上會做…\n\
customer@@@customer service=客服;a regular customer=常客;attract customers=吸引顧客\n\
customize@~ N to N=依…量身訂做:the car, your needs\n\
customs@@@go through customs=通關;a customs officer=海關人員@「海關」字尾一定有 s\n\
cut@~ N into N=把…切成:pieces;~ down on N=減少:sugar, spending;~ off N=切斷:the power;~ in line=插隊;~ back on N=減少:expenses;~ out N=去除；剪下:junk food@@cut a class=翹課;cut corners=偷工減料;get a haircut=剪頭髮@三態 cut-cut-cut\n\
cutback@~ in N=…的縮減:spending, staff@@budget cutbacks=預算削減\n\
cute@@@a cute puppy=可愛的小狗;look cute=看起來很可愛\n\
cycle@~ of N=…的循環:life, violence@@the life cycle=生命週期;a vicious cycle=惡性循環;the water cycle=水循環;go cycling=騎單車\n\
cyclist@@@a keen cyclist=熱愛騎車的人\n\
cylinder@@@a gas cylinder=瓦斯桶\n\
cynical@~ about N=對…憤世嫉俗:politics\n\
dad@@@mom and dad=爸媽;my dad=我爸\n\
daily@on a ~ basis=每天@@daily life=日常生活;daily necessities=日用品;a daily routine=每天例行事務;daily use=日常使用\n\
dairy@@@dairy products=乳製品;a dairy farm=酪農場;dairy cows=乳牛\n\
dam@@@build a dam=建水壩;the Three Gorges Dam=三峽大壩;a dam bursts=水壩潰堤\n\
damage@~ to N=對…的損害:the environment, the car;~ of N=…的損害:the storm@@cause damage=造成損害;severe damage=嚴重損害;do damage to=對…造成損害;brain damage=腦部損傷@「損害」不可數；damages 是「賠償金」\n\
damages@@@pay damages=支付賠償金;claim damages=求償@表「賠償金」用複數\n\
damp@@@damp clothes=潮濕的衣服;a damp cloth=濕布\n\
dance@~ to N=隨著…跳舞:the music;~ with sb.=與某人跳舞:his wife\n\
dancer@@@a ballet dancer=芭蕾舞者;a professional dancer=職業舞者\n\
danger@in ~=有危險;in ~ of N/Ving=有…的危險:extinction, losing his job;out of ~=脫離險境;~ to N=對…的危險:others@@put sb. in danger=使某人陷入危險;face danger=面對危險\n\
dangerous@~ for sb.=對某人危險:children@it is ~ to V=做…很危險@a dangerous situation=危險的處境\n\
dangerously@@@dangerously close to=危險地接近;drive dangerously=危險駕駛\n\
dangle@~ from N=從…垂下:the ceiling@@dangle one's legs=晃著雙腳\n\
dare@@~ (to) V=敢做;~ sb. to V=激某人做@how dare you=你怎麼敢;don't you dare=你敢試試看@當助動詞時 dare not + 原形\n\
dark@in the ~=在黑暗中;after ~=天黑後@@keep sb. in the dark=把某人蒙在鼓裡;be afraid of the dark=怕黑;it gets dark=天色變暗\n\
darken@@@the sky darkened=天色變暗\n\
darkness@in ~=在黑暗中:sit@@in total darkness=一片漆黑\n\
darling@@@my darling=親愛的;the darling of the media=媒體寵兒\n\
dart@~ across N=衝過:the road@@play darts=玩飛鏢\n\
dash@~ to N=衝向:the door;~ out of N=衝出:the room;a ~ of N=少許:salt@@dash one's hopes=使希望破滅\n\
data@~ from N=來自…的數據:the survey;~ on N=關於…的資料:population@~ show that S V=數據顯示…@collect data=蒐集資料;analyze data=分析資料\n\
database@@@an online database=線上資料庫;search a database=搜尋資料庫;build a database=建立資料庫\n\
date@~ with sb.=與某人的約會:his girlfriend;~ back to N=追溯至:the 1600s;out of ~=過時;up to ~=最新的;~ from N=始於:ancient times@@set a date=定日期;due date=截止日;to date=至今;go on a date=約會\n\
daughter@~ of sb.=某人的女兒:the king@@an only daughter=獨生女\n\
dawn@at ~=黎明時:leave;~ on sb.=某人突然明白:it, the truth@it dawned on sb. that S V=某人突然明白…@from dawn to dusk=從早到晚;the dawn of a new era=新時代的開端\n\
day@~ after ~=日復一日;~ by ~=一天一天地;by ~=在白天;in those ~s=在當時;the first ~ of N=…的第一天:school, the trip@@one day=有一天;the other day=前幾天;these days=最近;every other day=每隔一天;day and night=日日夜夜;make sb.'s day=讓某人很開心;have a day off=休假一天;a few days=幾天;in the early days=在早期\n\
daybreak@at ~=在破曉時@@before daybreak=天亮前\n\
daydream@~ about N=幻想:the future\n\
daylight@in broad ~=在光天化日下@@daylight hours=白天時間;daylight saving time=日光節約時間\n\
daytime@in the ~=在白天@@daytime temperatures=日間氣溫;daytime sleepiness=白天嗜睡\n\
dazzle@be ~d by N=被…迷住、照得眼花:the lights@@a dazzling smile=燦爛的笑容\n\
dazzling@@@dazzling light=耀眼的光;a dazzling smile=燦爛的笑容\n\
dead@@@drop dead=猝死;a dead end=死路;the dead=死者;dead tired=累死了\n\
deadline@~ for N=…的截止期限:the report@@meet the deadline=趕上期限;miss the deadline=錯過期限;set a deadline=設定期限\n\
deadly@@@a deadly disease=致命疾病;a deadly weapon=致命武器@deadly 是形容詞\n\
deaf@~ to N=不理會:my advice@@turn a deaf ear to=對…充耳不聞;go deaf=變聾\n\
deafen@@@a deafening noise=震耳欲聾的噪音\n\
deal@~ with N=處理、應對:the problem, stress;a great ~ of N=大量的…（不可數）:time, money;~ in N=經營、買賣:used cars@@make a deal=達成交易;it's a deal=一言為定;no big deal=沒什麼大不了@三態 deal-dealt-dealt\n\
dealer@~ in N=…的經銷商:used cars@@a car dealer=汽車商;a drug dealer=毒販\n\
dean@@@the dean of students=學務長\n\
dear@~ to sb.=對某人很珍貴:me@@oh dear=天啊;hold sb. dear=珍愛某人;Dear Sir=敬啟者（信件開頭）\n\
dearly@@@love sb. dearly=深愛某人;pay dearly for=為…付出慘痛代價\n\
death@~ of N=…的死:his father;to ~=到死的程度:freeze, starve;~ from N=死於…:cancer@@the death toll=死亡人數;the death penalty=死刑;the cause of death=死因;put sb. to death=處死某人;scared to death=嚇得要死\n\
debatable@@it is ~ whether S V=是否…有待商榷@a debatable point=有爭議的論點\n\
debate@~ on N=關於…的辯論:the death penalty;~ over N=對…的爭論:nuclear power;~ about N=關於…的辯論:education;under ~=爭論中@~ whether S V=辯論是否…@a heated debate=激烈的辯論;open to debate=有待討論\n\
debris@@@space debris=太空垃圾;clear the debris=清除殘骸;flying debris=飛散的碎片@s 不發音，不可數\n\
debt@in ~=負債;out of ~=還清債務;~ to sb.=對某人的虧欠:my parents@@pay off a debt=還清債務;get into debt=負債\n\
debut@@@make one's debut=首次登場;a debut album=首張專輯@t 不發音\n\
decade@~s of N=數十年的:research;for ~s=數十年來;over the past ~=過去十年間;in recent ~s=近幾十年@@@現在完成式常搭配 for／over the past decade\n\
decay@@@tooth decay=蛀牙;in decay=衰敗中;urban decay=都市衰敗\n\
decease@@@the deceased=死者;a deceased relative=已故親戚;recently deceased=剛過世的\n\
deceive@~ sb. into Ving=騙某人做:believing him, buying it@@deceive oneself=自欺;looks can be deceiving=外表會騙人\n\
december@in December=在12月;on December N=在12月某日:3, 10@@early December=12月初;late December=12月底@有日期用 on，只有月份用 in\n\
decency@@@common decency=基本禮貌;have the decency to V=有…的風度\n\
decent@@@a decent job=像樣的工作;a decent meal=像樣的一餐;decent behavior=得體的行為\n\
decently@@@dress decently=穿著得體\n\
deception@@@self-deception=自欺;use deception=使用欺騙手段\n\
deceptive@@@deceptive advertising=不實廣告\n\
decide@~ on N=決定:a date, a name;~ against N/Ving=決定不要:going;~ between A and B=在 A、B 間抉擇:the two@~ to V=決定做;~ that S V=決定…;~ whether to V=決定是否…@finally decide=最後決定;decide for oneself=自己決定\n\
decision@~ on N=關於…的決定:the matter;~ about N=關於…的決定:his future@~ to V=做…的決定@make a decision=做決定;reach a decision=達成決定;a tough decision=困難的決定;decision-making=決策\n\
decisive@@@a decisive factor=決定性因素;a decisive victory=決定性勝利\n\
deck@on ~=在甲板上@@a deck of cards=一副牌;the upper deck=上層甲板;all hands on deck=全員出動\n\
declaration@~ of N=…的宣言:war, independence@@make a declaration=宣布;a customs declaration=海關申報\n\
declare@~ N on N=對…宣布:war, the country@~ that S V=宣布…;~ N (to be) adj.=宣布…是@declare war on=對…宣戰;declare independence=宣布獨立\n\
decline@~ in N=…的下降:sales, health, birth rate;~ by N=減少（多少）:10 percent;on the ~=走下坡@~ to V=婉拒做@decline an invitation=婉拒邀請;a sharp decline=急遽下降\n\
decompose@~ into N=分解成:soil\n\
decomposition@@@the decomposition of=…的分解\n\
decorate@~ N with N=用…裝飾:flowers, lights;be decorated with N=以…裝飾:balloons@@decorate a room=布置房間\n\
decoration@@@Christmas decorations=聖誕裝飾\n\
decorative@@@decorative lights=裝飾燈;purely decorative=純粹裝飾用\n\
decrease@~ by N=減少了（幅度）:20 percent;~ to N=減少到:50;~ in N=…的減少:sales, population;~ from A to B=從 A 減到 B@@on the decrease=正在減少;a sharp decrease=急遽減少@by 接減少多少，to 接剩多少\n\
dedicate@~ N to N/Ving=把…奉獻給:his life, his mother, helping others;be dedicated to N/Ving=致力於:teaching@@a dedicated teacher=盡心盡力的老師;dedicate oneself to=獻身於…@to 是介係詞，接 Ving\n\
dedication@~ to N=對…的奉獻:her work, teaching@@hard work and dedication=努力與奉獻\n\
deduct@~ N from N=從…扣除:tax, your salary\n\
deduction@~ from N=從…扣除:one's salary@@tax deduction=減稅額;make a deduction=推論\n\
deed@@@a good deed=善行;do a good deed=做好事\n\
deem@@~ N (to be) adj.=認為…;be ~ed to V=被認為…@deem it necessary to V=認為有必要做\n\
deep@~ in N=深深陷在…:thought, debt@@take a deep breath=深呼吸;a deep impression=深刻的印象;deep down=內心深處;fall into a deep sleep=沉睡\n\
deepen@@@deepen one's understanding=加深理解;deepen the crisis=使危機加劇\n\
deeply@@@deeply concerned=深感擔憂;breathe deeply=深呼吸;deeply rooted=根深蒂固的;deeply moved=深受感動\n\
deer@@@a herd of deer=一群鹿;hunt deer=獵鹿;like a deer in the headlights=嚇呆@單複數同形\n\
default@~ on N=拖欠:a loan;by ~=預設:the file is saved\n\
defeat@@@defeat the enemy=打敗敵人;admit defeat=認輸;suffer a defeat=吃敗仗\n\
defect@~ in N=…的缺陷:the product, the design@@a birth defect=先天缺陷\n\
defend@~ N against N=保衛…抵抗:attack, the enemy;~ N from N=保護…免於:harm@@defend oneself=自衛、為自己辯護;defend one's title=衛冕\n\
defendant@@@the defendant pleaded guilty=被告認罪;a criminal defendant=刑事被告\n\
defender@~ of N=…的捍衛者:human rights@@a defender of the environment=環境捍衛者\n\
defense@~ against N=對…的防禦:disease;in ~ of N=為了保衛:his country@@self-defense=自衛;national defense=國防;a defense mechanism=防衛機制\n\
defensible@@@a defensible position=站得住腳的立場;morally defensible=道德上說得過去\n\
defensive@~ about N=對…起防衛心:his grades;on the ~=採取守勢\n\
defiance@in ~ of N=不顧、違抗:the law, the ban\n\
deficiency@~ in/of N=缺乏:iron, vitamin C@@a vitamin deficiency=維生素缺乏\n\
deficit@~ of N=…的赤字、不足:$5 million;~ in N=在…的不足:attention@@a trade deficit=貿易逆差;a budget deficit=預算赤字\n\
define@~ N as N=把…定義為:a success@@clearly defined=定義明確的;define a word=定義一個字\n\
definite@~ about N=對…很確定:the date@@a definite answer=明確的答覆\n\
definitely@@@definitely not=絕對不;will definitely V=一定會\n\
definition@~ of N=…的定義:success, beauty@@by definition=就定義來說;give a clear definition=給出清楚定義\n\
definitive@@@a definitive answer=明確的答案\n\
deflect@~ N from N=使…從…轉移:attention, the problem@@deflect criticism=轉移批評\n\
defy@@defy sb. to V=諒某人不敢做@defy the law=違抗法律;defy description=難以形容;defy gravity=違反地心引力\n\
degrade@~ N to V-self=降低身分做…@@degrade the environment=破壞環境;degrading treatment=侮辱性的對待\n\
degree@~ of N=…的程度:difficulty;to some ~=在某種程度上;~ in N=…的學位:law, music@@a high degree of=高程度的;a master's degree=碩士學位;to a certain degree=在某種程度上;get a degree=取得學位;30 degrees Celsius=攝氏三十度\n\
dehydrate@@@become dehydrated=脫水;dehydrated food=脫水食品\n\
dehydration@@@suffer from dehydration=脫水;severe dehydration=嚴重脫水\n\
deity@@@worship a deity=崇拜神明;a local deity=地方神祇\n\
delay@~ in N/Ving=…的延誤:replying;without ~=立刻@~ Ving=延後做@the flight is delayed=班機延誤;a long delay=長時間延誤@delay 接 Ving\n\
delegate@~ to N=參加…的代表:the conference;~ N to N=把…委派給:tasks, others\n\
delegation@~ of N=…的代表團:officials@@head a delegation=率領代表團;a trade delegation=貿易代表團\n\
delete@~ N from N=把…從…刪除:the file, the computer@@delete a file=刪除檔案;delete a message=刪除訊息\n\
deletion@@@the deletion of=…的刪除\n\
deliberate@@@a deliberate attempt=蓄意的企圖;a deliberate lie=故意說的謊\n\
deliberately@@@deliberately ignore=故意忽視;speak deliberately=從容地說\n\
delicacy@@@a local delicacy=當地美食;be considered a delicacy=被視為美味;a rare delicacy=稀有佳餚\n\
delicate@@@a delicate balance=微妙的平衡;delicate skin=嬌嫩的皮膚;a delicate issue=棘手的議題\n\
delicately@@@delicately balanced=微妙平衡的;delicately carved=雕工精緻的\n\
delicious@@@taste delicious=很好吃;delicious food=美食;look delicious=看起來很好吃\n\
delight@~ in N/Ving=以…為樂:teasing others;to sb.'s ~=令某人高興的是;be delighted with N=對…很高興:the gift;be delighted at N=因…高興:the news@be ~ed to V=很高興做@take delight in=以…為樂\n\
delightful@@it is ~ to V=做…很愉快@a delightful surprise=令人開心的驚喜\n\
delinquency@@@juvenile delinquency=青少年犯罪\n\
delinquent@@@a juvenile delinquent=少年犯\n\
deliver@~ N to N=把…送到:the door, customers;~ N in N=用…遞送:person;be delivered by N=由…遞送:a drone@@deliver mail=送信;deliver a speech=發表演說;deliver a baby=接生;deliver a message=傳話;deliver on a promise=兌現承諾\n\
delivery@on ~=貨到時@@free delivery=免運費;home delivery=宅配;cash on delivery=貨到付款;delivery service=外送服務\n\
demand@~ for N=對…的需求:oil, workers;in ~=很搶手;on ~=一經要求;~ N from sb.=向某人要求:an answer@~ to V=要求做;~ that S (should) V=要求…@meet the demand=滿足需求;supply and demand=供需;in great demand=需求很大@不說 demand 人 to V\n\
demanding@@@a demanding job=吃力的工作;a demanding boss=要求高的老闆\n\
dementia@@@suffer from dementia=患失智症\n\
demo@@@a product demo=產品示範;a demo tape=試聽帶\n\
democracy@@@a threat to democracy=對民主的威脅;fight for democracy=爭取民主\n\
democrat@@@the Democratic Party=民主黨;a lifelong Democrat=一輩子的民主黨員;Democrats and Republicans=民主黨與共和黨\n\
democratic@@@a democratic country=民主國家;a democratic society=民主社會\n\
demolish@@@demolish the building=拆除建築\n\
demolition@@@the demolition of=…的拆除;demolition work=拆除工程\n\
demon@@@fight one's demons=對抗心魔\n\
demonstrate@~ N to sb.=向某人示範:the class;~ against N=示威反對:the law@~ that S V=證明…;~ how to V=示範如何做\n\
demonstration@~ of N=…的示範、證明:the product;~ against N=反對…的示威:war@@give a demonstration=做示範\n\
denial@~ of N=對…的否認:the charges;in ~=不肯面對現實:he is@@flat denial=斷然否認\n\
denote@@~ that S V=表示…\n\
denounce@~ N as N=譴責…為:a lie@@publicly denounce=公開譴責\n\
dense@~ with N=…濃密:trees@@dense fog=濃霧;dense population=稠密的人口;a dense forest=茂密的森林\n\
densely@@@densely populated=人口稠密的\n\
density@~ of N=…的密度:population@@population density=人口密度;bone density=骨質密度\n\
dental@@@dental care=牙齒保健;a dental clinic=牙科診所;dental floss=牙線;a dental appointment=牙醫約診\n\
dentist@@@go to the dentist=看牙醫;a dentist appointment=牙醫約診\n\
deny@@deny Ving=否認做過;deny that S V=否認…;deny sb. N=拒絕給某人…@deny the truth=否認事實@後面接 Ving，不接 to V\n\
depart@~ for N=出發前往:Japan;~ from N=從…出發；背離:Taipei, tradition@@depart on time=準時出發@去哪裡用 for，不用 to\n\
department@~ of N=…系、部門:History, Education@@a department store=百貨公司;the sales department=業務部;the fire department=消防局\n\
departure@~ from N=離開；背離:Taipei, the norm;~ for N=前往…的出發:London@@departure time=出發時間;a departure gate=登機門\n\
depend@~ on N/Ving=依賴；取決於:parents, the weather, how hard you try;~ on sb. for N=在…上依賴某人:money, support@~ on sb. to V=指望某人做@it depends=看情況;depending on=視…而定;depend heavily on=非常依賴@不說 be depend on；形容詞是 be dependent on\n\
dependence@~ on N=對…的依賴:oil, parents, drugs@@reduce dependence on=減少依賴\n\
dependent@~ on N=依賴:parents, oil@@be heavily dependent on=非常依賴…;financially dependent=經濟上依賴@dependent on，但 independent of\n\
depict@~ N as N=把…描繪成:a hero, a monster@@@及物，描繪的對象直接接後面\n\
depiction@~ of N=對…的描繪:war, women@@an accurate depiction=準確的描繪\n\
deplete@~ N of N=耗盡…的:the soil, minerals@@deplete resources=耗盡資源\n\
depletion@~ of N=…的耗盡:resources, ozone@@ozone depletion=臭氧層破壞\n\
deploy@@@deploy troops=部署軍隊\n\
deport@~ sb. from N to N=把某人從…遣送到@@be deported=被驅逐出境\n\
deposit@~ N in N=把…存入:money, the bank;~ on N=…的訂金:a house@@put down a deposit=付訂金\n\
depress@~ed about N=對…感到沮喪:his grades@it depresses sb. that S V=…使某人沮喪@feel depressed=感到沮喪;depressing news=令人沮喪的消息\n\
depressed@~ about N=對…沮喪:the news, his grades@@feel depressed=感到沮喪;look depressed=看起來沮喪@人用 depressed；事情用 depressing\n\
depressing@@it is ~ to V=做…令人沮喪@depressing news=令人沮喪的消息\n\
depression@~ about N=對…的沮喪:his future@@suffer from depression=有憂鬱症;the Great Depression=經濟大蕭條\n\
deprivation@~ of N=…的缺乏、剝奪:food@@sleep deprivation=睡眠不足\n\
deprive@~ sb. of N=剝奪某人的:sleep, freedom, his rights;be deprived of N=被剝奪:education@@sleep deprivation=睡眠不足@人在前，被剝奪的東西放 of 後面\n\
depth@at a ~ of N=在…的深度:100 meters;in ~=深入地:study the topic@@an in-depth report=深入報導\n\
deputy@@@a deputy mayor=副市長;a deputy manager=副理;deputy minister=次長\n\
derive@~ N from N=從…得到:pleasure, music;~ from N=源自:a Greek word;be derived from N=源自:Latin\n\
descend@~ from N=從…下來:the mountain;be ~ed from N=是…的後代:kings;~ into N=陷入:chaos@@descend the stairs=下樓@反義字 ascend\n\
descendant@~ of N=…的後代:the king@@direct descendants=直系後代\n\
descent@of Chinese ~=有華裔血統的;~ into N=陷入:chaos@@make a descent=下降\n\
describe@~ N as N=把…描述為:a genius, difficult;~ N to sb.=向某人描述:the police@~ how/what S V=描述如何…@describe in detail=詳細描述@不說 describe about\n\
description@~ of N=…的描述:the man, the scene;beyond ~=難以形容@@give a description=描述;a detailed description=詳細的描述;a job description=職務說明\n\
descriptive@~ of N=描述:the scene@@descriptive writing=描寫文\n\
desert@in the ~=在沙漠裡;~ N for N=拋棄…去…:another woman@@a desert island=荒島;be deserted by=被…拋棄@dessert 是甜點\n\
deserve@~ N for N=因…值得:praise, his work@~ to V=值得、應該;~ Ving=值得被@deserve credit=值得肯定;well-deserved=應得的;you deserve it=你應得的\n\
design@be designed for N=為…設計:children, the elderly;by ~=故意地;~ N as N=把…設計為:a library@be ~ed to V=設計用來做@specially designed=特別設計的;interior design=室內設計;fashion design=時裝設計;have designs on=覬覦…\n\
designate@~ N as N=指定…為:the area, a park@@a designated area=指定區域;a designated driver=指定駕駛\n\
designer@@@a fashion designer=時裝設計師;an interior designer=室內設計師;designer clothes=名牌服飾;a graphic designer=平面設計師\n\
desirable@~ for sb.=對某人合適:children@it is ~ to V=最好…;it is ~ that S (should) V=…是理想的@highly desirable=非常理想的\n\
desire@~ for N=對…的渴望:power, success, freedom@~ to V=渴望做@a strong desire=強烈的渴望;have no desire to V=一點都不想做\n\
desk@at one's ~=在書桌前@@a front desk=櫃檯;an information desk=詢問處;a desk job=文書工作\n\
despair@in ~=絕望地:cry;~ of N/Ving=對…絕望:finding him@@drive sb. to despair=使某人絕望\n\
desperate@~ for N=極需:help, money@~ to V=拚命想做@a desperate attempt=孤注一擲的嘗試;in desperate need of=迫切需要…\n\
desperately@@@desperately need=迫切需要;try desperately=拼命嘗試;desperately poor=極貧窮的\n\
desperation@in ~=絕望之下:turn to crime@@an act of desperation=絕望之舉\n\
despise@~ sb. for N=因…鄙視某人:lying\n\
despite@@~ N/Ving=儘管…;~ the fact that S V=儘管…@despite the rain=儘管下雨;despite oneself=不由自主@不能說 despite of；＝ in spite of\n\
dessert@for ~=當甜點@@order dessert=點甜點;a dessert shop=甜點店@注意 desert 沙漠\n\
destination@~ for N=…的目的地:tourists@@a tourist destination=旅遊勝地;reach one's destination=到達目的地;a popular destination=熱門景點\n\
destine@be ~d for N=注定；運往:success, Japan@be destined to V=注定做\n\
destined@~ for N=注定；開往:greatness, Tokyo@be ~ to V=注定做\n\
destiny@@@control one's destiny=掌握命運\n\
destroy@be destroyed by N=被…摧毀:fire, the earthquake@@completely destroy=徹底摧毀;destroy evidence=銷毀證據\n\
destruction@~ of N=…的破壞:the rainforest@@environmental destruction=環境破壞;mass destruction=大規模毀滅\n\
destructive@~ to N=對…有破壞性:the environment@@destructive behavior=破壞性行為\n\
detach@~ N from N=把…從…拆下:the form, the book@@feel detached from=覺得和…疏離\n\
detail@in ~=詳細地;~s of N=…的細節:the plan;~s about N=關於…的詳情:the trip@@go into detail=詳細說明;for further details=欲知詳情;pay attention to detail=注重細節\n\
detailed@@@a detailed description=詳細的描述;detailed information=詳細資訊\n\
detain@~ sb. for N=因…拘留某人:questioning\n\
detect@be ~ed by N=被…偵測到:dogs;~ N in N=在…中偵測出:the blood, his voice@@detect a smell=察覺氣味;detect cancer=檢測出癌症;detect a lie=識破謊言\n\
detection@~ of N=…的偵測:cancer@@early detection=早期發現\n\
detective@@@a private detective=私家偵探;a detective story=偵探小說;detective work=偵查工作\n\
detector@@@a lie detector=測謊器;a smoke detector=煙霧警報器;a metal detector=金屬探測器\n\
detention@in ~=被拘留、留校@@a detention center=拘留所\n\
deter@~ sb. from Ving=阻止某人做:smoking@@deter crime=遏止犯罪\n\
detergent@@@laundry detergent=洗衣精;liquid detergent=液體清潔劑\n\
deteriorate@~ into N=惡化成:violence@@deteriorating health=惡化的健康;rapidly deteriorate=快速惡化\n\
determinant@~ of N=…的決定因素:health\n\
determination@~ to V=做…的決心:succeed;with ~=堅定地:fight@@show determination=展現決心;strong determination=強烈的決心\n\
determine@be determined by N=由…決定:price, genes@be ~d to V=下定決心做;~ whether/how S V=判定…@determine the cause=查明原因\n\
detour@@@make a detour=繞道;take a detour=繞路\n\
devastate@@@devastate the city=摧毀城市;be devastated by=因…極度悲痛\n\
devastating@@@a devastating earthquake=毀滅性地震;have a devastating effect on=對…有毀滅性影響;devastating news=令人心碎的消息\n\
devastation@@@cause devastation=造成嚴重破壞\n\
develop@~ into N=發展成:a city, a friendship;~ N into N=把…發展成:a novel;~ in N=在…發展:Asia, childhood;~ from N=從…發展而來:a hobby@@developing countries=開發中國家;developed countries=已開發國家;develop a habit=養成習慣;develop a skill=培養技能;develop a disease=罹患疾病\n\
developer@@@a software developer=軟體開發者;a property developer=建商\n\
development@~ of N=…的發展:technology, the city;~ in N=…的進展:science;under ~=開發中@@rapid development=快速發展;economic development=經濟發展;sustainable development=永續發展;child development=兒童發展\n\
deviation@~ from N=偏離:the norm, the plan\n\
device@~ for Ving=用來做…的裝置:measuring heat@@an electronic device=電子裝置;a mobile device=行動裝置;leave sb. to his own devices=讓某人自己處理\n\
devil@@@speak of the devil=說曹操曹操到;the devil is in the details=魔鬼藏在細節裡;play devil's advocate=故意唱反調\n\
devise@@@devise a plan=想出計畫;devise a method=設計方法@devise 動詞「設計出」；device 名詞「裝置」\n\
devoid@~ of N=缺乏:meaning, life\n\
devote@~ N to N/Ving=把…奉獻給:his life, teaching;be devoted to N/Ving=致力於、深愛:his family, helping others@@devote oneself to=獻身於…;devote time to=花時間在…@to 是介係詞，後面接 Ving\n\
devoted@~ to N/Ving=對…忠誠、專用於:his family@@a devoted father=盡心的父親\n\
devotion@~ to N=對…的奉獻:his family, duty@@a lifelong devotion=一生的奉獻\n\
devour@@@devour a book=狂讀一本書;devour one's lunch=狼吞虎嚥吃午餐;devoured by=被…吞噬\n\
dew@@@morning dew=晨露;dew drops=露珠\n\
diabetes@@@type 2 diabetes=第二型糖尿病;develop diabetes=得糖尿病;diabetes patients=糖尿病患者@接單數動詞\n\
diagnose@~ sb. with N=診斷某人患有:cancer, diabetes;be diagnosed with N=被診斷出:depression;be diagnosed as N=被診斷為:autistic@@@病人當主詞：be diagnosed with + 病名\n\
diagnosis@~ of N=…的診斷:cancer@@make a diagnosis=做診斷;early diagnosis=早期診斷@複數 diagnoses\n\
diagnostic@@@a diagnostic test=診斷測驗;diagnostic tools=診斷工具\n\
diagram@@@draw a diagram=畫圖表;a Venn diagram=文氏圖;a simple diagram=簡單圖解\n\
dial@@@dial a number=撥號碼;dial 119=撥打 119;a sun dial=日晷\n\
dialect@@@a local dialect=地方方言\n\
dialogue@~ between A and B=A、B 間的對話:the two countries;~ with sb.=與某人對話:the students@@open a dialogue=展開對話\n\
diameter@in ~=直徑（多少）@@the diameter of=…的直徑\n\
diamond@@@blood diamonds=血鑽石;a rough diamond=未經琢磨的人才;a diamond ring=鑽戒\n\
diaper@@@change a diaper=換尿布;disposable diapers=拋棄式尿布;a dirty diaper=髒尿布\n\
diarrhea@@@have diarrhea=腹瀉\n\
diary@@@keep a diary=寫日記;a diary entry=一則日記\n\
dictate@~ to sb.=對某人發號施令:others@@dictate a letter=口述信件\n\
dictation@@@take dictation=聽寫;a dictation test=聽寫測驗\n\
dictator@@@a cruel dictator=殘暴的獨裁者;a military dictator=軍事獨裁者\n\
dictatorship@under a ~=在獨裁統治下@@a military dictatorship=軍事獨裁\n\
dictionary@@@look up a word in a dictionary=查字典;an online dictionary=線上字典\n\
die@~ in N=死於…之中:a car accident, the war;~ of N=死於（疾病等內因）:cancer, hunger, old age;~ from N=死於（外因）:an accident, his wounds;~ for N=為…而死:his country;~ out=絕種、消失;~ down=漸漸平息@be dying to V=極想做@die young=早逝;be dying for=渴望…\n\
diesel@@@a diesel engine=柴油引擎;diesel oil=柴油;diesel fumes=柴油廢氣\n\
diet@~ of N=…的飲食:fruit and vegetables;on a ~=節食中@@dietary habits=飲食習慣;go on a diet=開始節食;a balanced diet=均衡的飲食;a healthy diet=健康的飲食\n\
dietary@@@dietary habits=飲食習慣;dietary fiber=膳食纖維;a dietary supplement=營養補充品\n\
differ@~ from N=與…不同:others;~ in N=在…上不同:size, color;~ with sb.=與某人意見不同:his father;~ on N=在…上意見不同:the issue@@differ greatly=差異很大;opinions differ=看法不同\n\
difference@~ in N=在…上的差異:age, price;~ between A and B=A 與 B 的差異:the two@@notice a difference=注意到差別;make a difference=有影響、有作用;tell the difference=分辨差異;cultural differences=文化差異;make no difference=沒有差別\n\
different@~ from N=和…不同:others, mine;~ in N=在…上不同:size, color@@different kinds of=不同種類的;in different parts of=在…的不同地區;a different language=不同的語言;totally different=完全不同;in different ways=用不同方式;a different story=另一回事\n\
differentiate@~ A from B=區分 A 和 B:right from wrong;~ between A and B=區分 A 和 B:the two\n\
differently@~ from N=與…不同地:others@@think differently=想法不同;treat sb. differently=差別對待某人\n\
difficult@~ for sb.=對某人困難:beginners@it is ~ (for sb.) to V=做…很難@find it difficult to V=覺得做…很難;a difficult situation=困境;difficult to deal with=難以應付\n\
difficulty@~ of N/Ving=…的困難:learning English;~ with N=在…上的困難:math;with ~=困難地;without ~=輕易地;in ~=處於困境@have ~ (in) Ving=做…有困難@overcome difficulties=克服困難;face difficulties=面對困難;learning difficulties=學習障礙@have difficulty 後面接 Ving，不接 to V\n\
diffusion@~ of N=…的擴散:knowledge, light\n\
dig@~ up N=挖出:the truth, bones;~ into N=深入探究；開始吃:the past;~ for N=挖掘尋找:gold@@dig a hole=挖洞;dig in=開動（吃）@三態 dig-dug-dug\n\
digest@@@digest food=消化食物;easy to digest=容易消化;digest information=消化資訊\n\
digestion@@@aid digestion=幫助消化;good for digestion=有助消化\n\
digestive@@@the digestive system=消化系統;digestive problems=消化問題\n\
digit@@@a three-digit number=三位數\n\
digital@@@a digital camera=數位相機;the digital age=數位時代\n\
digitally@@@digitally recorded=數位錄製的;store digitally=以數位方式儲存\n\
dignified@@@a dignified manner=莊重的舉止\n\
dignitary@@@foreign dignitaries=外國政要\n\
dignity@with ~=有尊嚴地@@human dignity=人的尊嚴;lose one's dignity=失去尊嚴\n\
dilemma@in a ~=進退兩難:be@@face a dilemma=面臨兩難;a moral dilemma=道德困境\n\
diligence@with ~=勤奮地:work@@through diligence=靠勤奮\n\
diligent@~ in N/Ving=在…很勤奮:his studies, working@@a diligent student=用功的學生\n\
diligently@@@work diligently=勤奮工作;study diligently=勤奮念書\n\
dilute@~ N with N=用…稀釋:the juice, water\n\
dim@@@a dim light=昏暗的燈光;dim the lights=調暗燈光\n\
dime@@@a dime a dozen=不稀奇;turn on a dime=急轉彎;not worth a dime=一文不值\n\
dimension@@@three dimensions=三度空間;add a new dimension to=為…增添新面向\n\
diminish@@@diminish over time=隨時間減少;diminishing returns=報酬遞減\n\
dimly@@@dimly lit=燈光昏暗的;dimly remember=隱約記得\n\
dine@~ out=外出用餐;~ on N=吃…:lobster@@a dining room=餐廳\n\
diner@@@a roadside diner=路邊餐館;fellow diners=同桌用餐者\n\
dining@@@a dining hall=餐廳（學校、機構）;a dining room=飯廳;a dining table=餐桌;fine dining=精緻餐飲\n\
dinner@for ~=當晚餐;at ~=吃晚餐時;~ with sb.=與某人的晚餐:friends@@have dinner=吃晚餐;cook dinner=煮晚餐;invite sb. to dinner=邀某人吃飯;a family dinner=家庭聚餐@三餐前不加冠詞\n\
dinosaur@@@dinosaur bones=恐龍骨頭;a dinosaur fossil=恐龍化石\n\
dioxide@@@carbon dioxide=二氧化碳;sulfur dioxide=二氧化硫\n\
dip@~ N in N=把…浸一下、沾:bread, the soup;~ into N=動用:savings@@a dip in prices=價格下跌\n\
diploma@~ in N=…的文憑:music@@a high school diploma=高中文憑\n\
diplomacy@@@international diplomacy=國際外交\n\
diplomat@@@a senior diplomat=資深外交官;a foreign diplomat=外國外交官\n\
diplomatic@@@diplomatic relations=外交關係;a diplomatic answer=圓滑的回答\n\
direct@~ sb. to N=指引某人到:the station;~ N at N=把…針對:children;be directed by N=由…執導:Ang Lee@~ sb. to V=指示某人做@a direct flight=直飛班機;direct contact=直接接觸\n\
direction@in the ~ of N=朝…方向:the station;in all ~s=往四面八方;under the ~ of sb.=在某人的指導下@@follow the directions=依照說明;give directions=指路;a sense of direction=方向感;ask for directions=問路\n\
directional@@@a directional sign=方向指示牌\n\
directive@~ on N=關於…的指令:safety@@issue a directive=發布指令;a government directive=政府指令\n\
directly@~ from N=直接從:the farm;~ to N=直接到:the office@@directly affect=直接影響;speak directly to=直接跟…說;directly opposite=正對面\n\
director@~ of N=…的導演、主任:the film, sales@@a film director=電影導演;a managing director=總經理\n\
directory@@@a telephone directory=電話簿;an online directory=線上名錄;a business directory=工商名錄\n\
dirt@@@wash off the dirt=洗掉髒汙;treat sb. like dirt=對人很差@不可數\n\
dirty@@@dirty dishes=髒碗盤;do the dirty work=做苦差事;get dirty=弄髒\n\
disability@~ to V=無法做@@a physical disability=肢體障礙;people with disabilities=身心障礙者;a learning disability=學習障礙\n\
disable@@@disable the alarm=關掉警報;the disabled=身障人士\n\
disabled@@@people with disabilities=身心障礙者\n\
disadvantage@~ of N=…的缺點:city life;at a ~=處於劣勢;to sb.'s ~=對某人不利@@put sb. at a disadvantage=使某人處於不利\n\
disagreement@~ with sb.=與某人意見不合:his boss;~ over N=在…上的分歧:money;~ about N=關於…的分歧:the plan@@settle a disagreement=解決歧見\n\
disappear@~ from N=從…消失:sight, view@@disappear without a trace=消失無蹤@不及物，沒有被動\n\
disappearance@~ of N=…的消失:the plane, a species@@a mysterious disappearance=神祕失蹤\n\
disappoint@be disappointed with N=對…失望:the result;be disappointed in sb.=對某人失望:you;be disappointed at N=對…失望:the news@be ~ed to V=失望地做；be ~ed that S V=失望…@a disappointing result=令人失望的結果@人用 disappointed，事物用 disappointing\n\
disappointed@~ with N=對…失望:the service;~ at N=對…失望:the news;~ in sb.=對某人失望:me@be ~ to V=失望地做;be ~ that S V=失望…@look disappointed=看起來失望@人用 disappointed；事情用 disappointing\n\
disappointing@@it is ~ that S V=…令人失望@disappointing results=令人失望的結果\n\
disappointment@to sb.'s ~=令某人失望的是;~ at N=對…的失望:losing;~ with N=對…失望:the service@@hide one's disappointment=掩飾失望\n\
disapproval@~ of N=對…的不贊成:the plan;in ~=不贊成地:shake one's head\n\
disapprove@~ of N/Ving=不贊成:smoking, his plan@@strongly disapprove=強烈不贊成\n\
disaster@@@a natural disaster=天災;end in disaster=以慘敗收場;disaster relief=災難救助;a disaster area=災區\n\
disastrous@@@have disastrous consequences=造成慘重的後果;a disastrous flood=災難性的水災\n\
disbelief@in ~=不敢置信地:stare, shake his head\n\
disc@@@a compact disc=光碟;a disc jockey=音樂主持人（DJ）\n\
discard@@@discard old clothes=丟棄舊衣;discarded items=被丟棄的物品\n\
discharge@~ sb. from N=讓某人離開:the hospital, the army@@be discharged from the hospital=出院;discharge waste=排放廢棄物\n\
disciple@~ of N=…的信徒、門徒:Jesus, Confucius@@a loyal disciple=忠實信徒\n\
disciplinary@@@disciplinary action=懲戒處分\n\
discipline@@@self-discipline=自律;strict discipline=嚴格的紀律;discipline a child=管教小孩\n\
disclose@~ N to sb.=向某人透露:the secret, the press@disclose that S V=透露…@disclose information=公開資訊\n\
disclosure@~ of N=…的公開:personal data\n\
discomfort@~ in N=…的不適:the back@@cause discomfort=引起不適;feel discomfort=感到不適\n\
disconnect@~ N from N=切斷…與…的連接:the phone, the charger;feel ~ed from N=覺得與…脫節:society\n\
discontent@~ with N=對…的不滿:the government@@growing discontent=日益增加的不滿\n\
discount@~ on N=…打折:shoes, all books;at a ~=以折扣價@@a 20 percent discount=八折;offer a discount=提供折扣@20% discount 是打八折\n\
discourage@~ sb. from Ving=勸阻某人做:smoking, quitting;be discouraged by N=因…灰心:failure@@feel discouraged=感到氣餒@鼓勵用 encourage 人 to V；勸阻用 discourage 人 from Ving\n\
discouragement@@@feelings of discouragement=沮喪感\n\
discouraging@@@discouraging news=令人氣餒的消息\n\
discourse@~ on N=關於…的論述:politics@@public discourse=公共論述\n\
discover@~ N in N=在…發現:the cave@~ that S V=發現…@discover a cure=發現療法;discover the truth=發現真相@發現本來就存在的東西；發明用 invent\n\
discovery@~ of N=…的發現:gold, a new planet@@make a discovery=有所發現;a scientific discovery=科學發現\n\
discreet@~ about N=對…謹慎:his private life\n\
discrepancy@~ between A and B=…之間的不一致:the two reports\n\
discretion@at sb.'s ~=由某人斟酌決定;with ~=謹慎地@@use one's discretion=自行斟酌\n\
discriminate@~ against sb.=歧視某人:women, the disabled;~ between A and B=區分 A 和 B:right and wrong@@@「歧視」一定加 against\n\
discrimination@~ against N=對…的歧視:women, minorities@@racial discrimination=種族歧視;gender discrimination=性別歧視;age discrimination=年齡歧視\n\
discuss@~ N with sb.=與某人討論:my parents, the class@~ whether/how to V=討論是否／如何…@discuss a problem=討論問題;discuss in detail=詳細討論@及物動詞，不加 about\n\
discussion@~ about N=關於…的討論:the plan;~ on N=關於…的討論:the topic;~ with sb.=與某人的討論:the teacher;under ~=討論中@@have a discussion=進行討論;a group discussion=小組討論\n\
disease@@@a heart disease=心臟病;a deadly disease=致命疾病;a tropical disease=熱帶疾病;lung disease=肺病;an infectious disease=傳染病;suffer from a disease=罹患疾病;spread disease=傳播疾病;cure a disease=治癒疾病\n\
disgrace@~ to N=…的恥辱:the school@@bring disgrace on=使…蒙羞;in disgrace=丟臉地\n\
disguise@~ oneself as N=偽裝成:a waiter;in ~=喬裝的;be disguised as N=假扮成:a gift@@a blessing in disguise=因禍得福\n\
disgust@~ at N=對…的厭惡:the smell;be disgusted with N=對…反感:himself;be disgusted by N=對…感到噁心:the food;in ~=厭惡地\n\
disgusting@@@a disgusting smell=噁心的味道\n\
dish@@@wash the dishes=洗碗;do the dishes=洗碗;a main dish=主菜;a side dish=配菜\n\
dishonest@~ about N=對…不誠實:his age@it is dishonest to V=做…是不誠實的\n\
dishwasher@@@load the dishwasher=把碗盤放進洗碗機\n\
disintegrate@~ into N=分解成:pieces\n\
disinterested@@@a disinterested observer=公正的旁觀者@指無私、公正；「沒興趣」多用 uninterested\n\
disk@@@a hard disk=硬碟;a disk drive=磁碟機;disk space=磁碟空間\n\
dislike@~ of N=對…的厭惡:noise@~ Ving=不喜歡做@take a dislike to=開始討厭…;likes and dislikes=好惡\n\
dislocated@@@a dislocated shoulder=肩膀脫臼\n\
dismantle@@@dismantle the machine=拆解機器;dismantle a system=廢除制度\n\
dismay@to one's ~=令某人沮喪的是;be ~ed at N=對…沮喪:the result\n\
dismiss@~ sb. from N=把某人從…解雇:his job;~ N as N=把…斥為:nonsense;~ sb. for N=因…解雇:being late@@class is dismissed=下課;dismiss an idea=不理會某想法\n\
disorder@in ~=混亂@@an eating disorder=飲食失調;a mental disorder=精神疾病;a sleep disorder=睡眠障礙\n\
dispatch@~ N to N=派遣…到:troops, the area@@a dispatch rider=快遞騎士\n\
dispel@@@dispel doubts=消除疑慮;dispel a myth=破除迷思\n\
dispensable@@@easily dispensable=可有可無@反義字 indispensable\n\
dispense@~ with N=省去、不用:formalities;~ N to N=把…分發給:food, the poor@@dispense medicine=配藥\n\
disperse@@@disperse the crowd=驅散人群;the crowd disperses=群眾散去\n\
displace@@@be displaced by war=因戰爭流離失所;displaced people=流離失所的人\n\
displacement@@@the displacement of people=人民流離失所\n\
display@on ~=展示中;~ of N=…的展示:fireworks@@display one's talent=展現才華;put on display=展出;display emotion=流露情感\n\
disposable@@@disposable chopsticks=免洗筷;disposable cups=免洗杯;disposable income=可支配所得\n\
disposal@~ of N=…的處理:waste;at sb.'s ~=供某人使用@@garbage disposal=垃圾處理\n\
dispose@~ of N=處理掉、丟掉:garbage, waste;be disposed to V=傾向做@@@不及物，要加 of\n\
disposition@@@a cheerful disposition=開朗的性情\n\
disproportionately@@@disproportionately affect=對…影響特別大\n\
dispute@~ over N=關於…的爭執:land, money;~ with sb.=與某人的爭執:neighbors;in ~=有爭議@@settle a dispute=解決爭端;beyond dispute=無庸置疑\n\
disqualify@~ sb. from N/Ving=取消某人…的資格:the race\n\
disregard@~ for N=對…的漠視:safety, others@@total disregard=完全漠視;disregard the rules=無視規定\n\
disrupt@@@disrupt the class=擾亂上課;disrupt one's sleep=干擾睡眠\n\
disruption@~ to N=對…的干擾:daily life, traffic@@cause disruption=造成中斷\n\
dissatisfaction@~ with N=對…的不滿:the service@@express dissatisfaction=表達不滿\n\
dissatisfied@~ with N=對…不滿:the service@@a dissatisfied customer=不滿的顧客\n\
dissent@~ from N=不同意:the decision@@voice dissent=表達異議;political dissent=政治異議;without dissent=無異議\n\
dissimilar@~ to N=與…不同@@not dissimilar=差不多\n\
dissolve@~ in N=溶解於:water;~ into N=變成:tears@@dissolve sugar in water=把糖溶在水裡\n\
dissuade@~ sb. from N/Ving=勸阻某人做:quitting\n\
distance@in the ~=在遠方;from a ~=從遠處;at a ~=隔一段距離;~ from A to B=從 A 到 B 的距離:home, school;~ between A and B=A 與 B 的距離@@keep a safe distance=保持安全距離;keep one's distance=保持距離;long-distance=長途的;within walking distance=走路可到\n\
distant@~ from N=離…遙遠:the city@@a distant relative=遠親;in the distant past=在遙遠的過去\n\
distantly@@@distantly related=遠親的;smile distantly=冷淡地微笑\n\
distinct@~ from N=與…截然不同:others@@a distinct advantage=明顯的優勢;as distinct from=不同於…\n\
distinction@~ between A and B=A 與 B 的區別:right and wrong;with ~=以優異成績@@make a distinction=區分;draw a distinction between=區分…\n\
distinctive@@@a distinctive feature=獨特的特徵;a distinctive smell=特殊的氣味\n\
distinctively@@@distinctively Taiwanese=臺灣特有的\n\
distinctly@@@distinctly remember=清楚記得;distinctly different=明顯不同\n\
distinguish@~ A from B=分辨 A 和 B:right from wrong;~ between A and B=分辨 A 和 B:fact and opinion;be distinguished by N=以…為特徵:its color@@distinguish oneself=表現傑出\n\
distinguished@~ for N=因…而傑出:his work@@a distinguished scholar=傑出的學者;a distinguished career=傑出的事業\n\
distort@@@distort the facts=扭曲事實;a distorted image=變形的影像\n\
distract@~ sb. from N=使某人分心，無法專注於:his work;be ~ed by N=因…分心:noise@@distract attention=分散注意力;easily distracted=容易分心\n\
distraction@~ from N=使人從…分心的事物:study@@without distraction=不受干擾;drive sb. to distraction=逼瘋某人\n\
distress@in ~=處於痛苦／危難中;be distressed by N=因…苦惱:the news@@emotional distress=情緒困擾\n\
distribute@~ N to sb.=分發給:the poor, students;~ N among sb.=分給（一群人）:the children@@evenly distributed=平均分布的\n\
distribution@~ of N=…的分配、分布:wealth, food@@population distribution=人口分布\n\
district@@@Xinyi District=信義區;a business district=商業區;a school district=學區;a shopping district=購物區\n\
distrust@~ of N=對…的不信任:politicians\n\
disturb@~ sb. with N=用…打擾某人:questions;be disturbed by N=受…困擾:noise@@Do not disturb=請勿打擾;sorry to disturb you=抱歉打擾\n\
disturbance@~ to N=對…的干擾:the neighbors@@sleep disturbance=睡眠障礙\n\
disturbing@@@disturbing news=令人不安的消息\n\
ditch@@@dig a ditch=挖水溝;last-ditch effort=最後的努力;ditch class=翹課\n\
dive@~ into N=跳入、投入:the water, work@@scuba diving=水肺潛水;go diving=去潛水\n\
diver@@@a deep-sea diver=深海潛水員;a scuba diver=水肺潛水員\n\
diverse@@@a diverse culture=多元文化;people from diverse backgrounds=來自不同背景的人\n\
diversify@~ into N=跨足:new markets@@diversify the economy=使經濟多元化\n\
diversion@~ from N=脫離…的消遣:work@@create a diversion=轉移注意力\n\
diversity@~ of N=…的多樣性:species, opinions@@cultural diversity=文化多樣性;biological diversity=生物多樣性\n\
divert@~ N from N=把…從…轉移:attention, the issue;~ N to N=把…轉移到:traffic, another road\n\
divide@~ N into N=把…分成:three groups, parts;~ N by N=除以:two;~ N among sb.=把…分給:the children;~ N between A and B=把…分給兩者:the twins;be divided on N=在…上意見分歧:the issue@@divide the work=分工\n\
dividend@@@pay dividends=帶來好處；發股利;an annual dividend=年度股利\n\
divine@@@divine power=神力\n\
divinity@@@a sense of divinity=神聖感\n\
division@~ of N=…的劃分:labor;~ between A and B=A 與 B 間的分歧:the rich, the poor@@division of labor=分工;the sales division=業務部\n\
divorce@~ from sb.=與某人離婚:his wife@@get a divorce=離婚;get divorced=離婚;the divorce rate=離婚率\n\
dizziness@@@cause dizziness=引起頭暈\n\
dizzy@@@feel dizzy=頭暈;dizzy heights=極高的地位;make sb. dizzy=使某人頭暈\n\
do@~ without N=沒有…也行:a car;~ away with N=廢除:the rule;have to ~ with N=與…有關:money;~ with N=處理:it@can't help ~ing=忍不住做@do the right thing=做對的事;do one's best=盡力;do sb. a favor=幫某人忙;do harm to=對…有害;do the dishes=洗碗;do well in=在…表現好;do a good job=做得好\n\
dock@~ at N=停靠:the port@@on the dock=在碼頭;a loading dock=卸貨碼頭;dock workers=碼頭工人\n\
doctor@@@see a doctor=看醫生;call a doctor=請醫生;consult a doctor=諮詢醫生;doctor's advice=醫囑\n\
doctoral@@@a doctoral degree=博士學位\n\
doctorate@~ in N=…的博士學位:physics@@receive a doctorate=取得博士學位\n\
doctrine@~ of N=…的信條:the church\n\
document@~ N with N=用…記錄:photos@@sign a document=簽署文件;an official document=官方文件;legal documents=法律文件\n\
documentary@~ about N=關於…的紀錄片:whales@@a documentary film=紀錄片\n\
dodge@~ behind N=閃到…後面:a tree@dodge Ving=逃避做@dodge a question=迴避問題;dodge a ball=躲球\n\
dog@@@walk the dog=遛狗;a guide dog=導盲犬;a stray dog=流浪狗;every dog has its day=人人都有得意時\n\
doll@@@a paper doll=紙娃娃;play with dolls=玩洋娃娃\n\
dollar@@@US dollars=美元;a ten-dollar bill=十元鈔票;cost ten dollars=花十元\n\
dolphin@@@a bottlenose dolphin=瓶鼻海豚;wild dolphins=野生海豚;swim with dolphins=與海豚共游\n\
domain@in the ~ of N=在…領域:science@@public domain=公共領域\n\
dome@@@the Taipei Dome=臺北大巨蛋;a glass dome=玻璃圓頂\n\
domestic@@@domestic flights=國內線班機;domestic violence=家暴;domestic animals=家畜;domestic affairs=內政\n\
domesticate@@@domesticated animals=馴養的動物\n\
dominance@~ over N=對…的支配:the market\n\
dominant@~ in N=在…占優勢:the market@@a dominant position=主導地位\n\
dominate@be dominated by N=由…主導:men, large firms@@dominate the market=主宰市場\n\
donate@~ N to N=捐…給:charity, the poor, a hospital@@donate blood=捐血;donate money=捐錢\n\
donation@~ to N=給…的捐款:charity;~ of N=捐…:$100, clothes@@make a donation=捐款;blood donation=捐血;organ donation=器官捐贈\n\
done@~ with N=做完、用完:the book@@well done=做得好、全熟;get sth. done=把…完成\n\
donkey@@@as stubborn as a donkey=固執如驢;donkey work=苦差事\n\
donor@@@a blood donor=捐血者;an organ donor=器官捐贈者\n\
doodle@@@doodle on paper=在紙上塗鴉\n\
doom@be ~ed to N=注定:failure@be doomed to V=注定做…@@通常指不好的結果\n\
door@at the ~=在門口;~ to N=通往…的門:success, the kitchen;next ~ to N=在…隔壁:us@@open the door to=打開…之門;knock on the door=敲門;answer the door=應門;lock the door=鎖門;slam the door=甩門;behind closed doors=祕密地\n\
doorway@in the ~=在門口@@block the doorway=擋住門口\n\
dormitory@in the ~=在宿舍@@a school dormitory=學校宿舍;live in a dormitory=住宿舍@口語 dorm\n\
dosage@@@the recommended dosage=建議劑量;increase the dosage=增加劑量\n\
dose@a ~ of N=一劑:medicine, vitamin C@@a high dose=高劑量;a daily dose=每日劑量\n\
dot@@@a red dot=紅點;on the dot=準時;connect the dots=把線索串起來;polka dots=圓點花樣\n\
double@@@double the price=使價錢加倍;double-check=再次確認;a double room=雙人房;on the double=趕快\n\
doubt@~ about N=對…的懷疑:his ability;without ~=無疑地;in ~=不確定時;beyond ~=無庸置疑@~ that S V=懷疑、不相信…;~ if/whether S V=懷疑是否…;there is no ~ that S V=毫無疑問…@have doubts about=對…有疑慮;no doubt=無疑@doubt 覺得「不是」；suspect 覺得「是」\n\
doubtful@~ about N=對…懷疑:the plan, his future@it is ~ whether S V=…很難說\n\
doubtfully@@@look doubtfully=懷疑地看\n\
doubtless@@@doubtless be=無疑是\n\
dough@@@knead the dough=揉麵團;pizza dough=披薩麵團;bread dough=麵包麵團\n\
doughnut@@@coffee and doughnuts=咖啡配甜甜圈@也拼 donut\n\
dove@@@a white dove=白鴿;a dove of peace=和平鴿\n\
down@~ N=沿著…往下:the street, the stairs@@break down=故障;calm down=冷靜;slow down=減速;turn down=拒絕；調小;let sb. down=讓某人失望;write down=寫下;up and down=上上下下\n\
download@~ N from N=從…下載:the Internet;~ N onto N=把…下載到:my phone@@a free download=免費下載;download an app=下載應用程式\n\
downside@~ of/to N=…的缺點:the plan, city life@@the downside is=缺點是;upsides and downsides=優缺點\n\
downstairs@@@go downstairs=下樓;run downstairs=跑下樓\n\
downtown@@@go downtown=去市中心;downtown Taipei=台北市中心@當副詞時前面不加 to\n\
downward@@@a downward trend=下降趨勢;a downward spiral=惡性下滑\n\
dowry@@@pay a dowry=給嫁妝\n\
doze@~ off=打瞌睡\n\
dozen@~s of N=數十個、許多:people, books@@a dozen eggs=一打蛋;half a dozen=半打@數字後不加 s：two dozen eggs\n\
draft@@@a rough draft=草稿;a final draft=定稿;draft a letter=草擬信件;be drafted into the army=被徵召入伍\n\
drag@~ on=拖很久;~ sb. into N=把某人拖進:an argument@@drag one's feet=拖拖拉拉\n\
dragon@@@a dragon boat race=龍舟賽;the Year of the Dragon=龍年;a dragon dance=舞龍\n\
dragonfly@@@a red dragonfly=紅蜻蜓\n\
drain@~ away=流掉;~ sb. of N=耗盡某人的:energy@@go down the drain=白費了;a brain drain=人才外流\n\
drainage@@@a drainage system=排水系統;poor drainage=排水不良\n\
drama@@@a TV drama=電視劇;drama class=戲劇課\n\
dramatic@@@a dramatic change=劇烈的改變;a dramatic increase=急遽增加\n\
dramatically@@@increase dramatically=劇增;change dramatically=劇烈改變;drop dramatically=驟降\n\
drastic@@@a drastic change=劇烈的改變;take drastic measures=採取激烈手段\n\
drastically@@@drastically reduce=大幅減少;change drastically=劇烈改變\n\
draught@@@a cold draught=冷風;draught beer=生啤酒@英式拼法；美式 draft\n\
draw@~ N from N=從…取得、得出:the well, the facts;~ on N=利用:experience@@draw a picture=畫圖;draw attention to=引起對…的注意;draw a conclusion=下結論;draw a line=劃清界線;in a draw=平手@三態 draw-drew-drawn\n\
drawback@@@the main drawback=主要缺點;a drawback of=…的缺點\n\
drawer@in the ~=在抽屜裡@@a chest of drawers=五斗櫃;open the drawer=打開抽屜\n\
drawing@@@a drawing of=…的圖畫;a drawing board=繪圖板;a line drawing=線條畫\n\
dread@~ of N=對…的恐懼:failure@~ Ving=害怕做;~ to V（think）=不敢（想）\n\
dreadful@@@a dreadful mistake=糟糕的錯誤;dreadful weather=惡劣的天氣\n\
dream@~ of N/Ving=夢想:success, becoming a singer;~ about N=夢到:the exam, flying@@fulfill one's dream=實現夢想;a dream comes true=夢想成真;pursue one's dream=追夢;have a dream=做夢;sweet dreams=祝好夢\n\
dreamer@@@a hopeless dreamer=愛作白日夢的人\n\
dreary@@@dreary weather=陰沉的天氣;a dreary life=乏味的生活\n\
dress@~ up=盛裝打扮;be dressed in N=穿著:white, a suit;~ up as N=打扮成:a ghost;~ up for N=為…盛裝:the party@@a dress code=服裝規定;get dressed=穿好衣服;dress casually=穿著輕鬆@dress 人；wear 衣服\n\
dresser@@@a sharp dresser=穿著講究的人;a dresser drawer=衣櫃抽屜\n\
dressing@@@salad dressing=沙拉醬;a dressing room=更衣室;a dressing table=梳妝臺;change the dressing=換藥\n\
drift@~ apart=漸行漸遠;~ off to N=漸漸睡著:sleep;~ away=漂走@@continental drift=大陸漂移\n\
drill@~ into N=鑽進:the wall;~ for N=鑽探:oil;~ sb. in N=反覆訓練某人:grammar@@a fire drill=消防演習\n\
drink@~ to N=為…乾杯:your health@@an energy drink=提神飲料;an alcoholic drink=酒精飲料;drink and drive=酒駕;have a drink=喝一杯;a soft drink=無酒精飲料@三態 drink-drank-drunk\n\
drinker@@@a heavy drinker=酒癮大的人;a coffee drinker=愛喝咖啡的人\n\
drip@~ from N=從…滴下:the roof@@a dripping tap=滴水的水龍頭;drip coffee=濾滴咖啡;be on a drip=打點滴\n\
drive@~ sb. to N=載某人到:school;~ N away=趕走;~ through N=開車經過:the town@~ sb. crazy=把某人逼瘋;~ sb. to V=迫使某人做@go for a drive=去兜風;drunk driving=酒駕@三態 drive-drove-driven\n\
driver@~ of N=…的駕駛:the car@@a driver's license=駕照;a taxi driver=計程車司機;a drunk driver=酒駕者\n\
driverless@@@a driverless car=無人駕駛車\n\
driveway@in the ~=在車道上@@block the driveway=擋住車道\n\
drizzle@@@light drizzle=毛毛雨;drizzle honey over=在…淋上蜂蜜\n\
drop@~ in N=…的下降:temperature, price;~ by N=順道拜訪:my house;~ out of N=中途退出、輟學:school;~ sb. off=讓某人下車;~ in on sb.=順道拜訪某人@@a drop of water=一滴水;drop sb. a line=寫信給某人;drop a hint=暗示;drop the subject=別再提了\n\
droplet@@@water droplets=小水滴;droplet infection=飛沫傳染\n\
dropout@@@a high school dropout=高中輟學生;dropout rate=輟學率\n\
drought@@@suffer from drought=遭受乾旱;a severe drought=嚴重乾旱\n\
drown@~ in N=淹死在:the river;~ out N=（聲音）蓋過:the music@@drown one's sorrows=借酒澆愁\n\
drowsiness@@@cause drowsiness=使人昏睡\n\
drowsy@@@feel drowsy=昏昏欲睡;make sb. drowsy=使人想睡\n\
drug@on ~s=吸毒、服藥中@@take drugs=吸毒;drug abuse=藥物濫用;a drug dealer=毒販\n\
drugstore@@@a local drugstore=當地藥妝店\n\
drum@@@play the drums=打鼓;a drum set=爵士鼓;beat a drum=擊鼓\n\
drummer@@@a rock drummer=搖滾鼓手\n\
drunk@~ with N=陶醉於:power@@get drunk=喝醉;drunk driving=酒駕;drunk drivers=酒駕者\n\
dry@~ off=弄乾;~ up=乾涸;~ out=變乾@@the dry season=乾季;dry clean=乾洗;dry weather=乾燥的天氣;dry one's hair=吹乾頭髮\n\
dryer@@@a hair dryer=吹風機;a clothes dryer=烘衣機\n\
dual@@@dual citizenship=雙重國籍;a dual role=雙重角色\n\
dubious@~ about N=對…懷疑:the plan@@a dubious honor=令人存疑的榮譽\n\
duck@@@roast duck=烤鴨;duck one's head=低頭閃避;like water off a duck's back=毫無作用\n\
due@~ to N=由於:the rain, illness;~ for N=應該得到、預定:a raise@be ~ to V=預定要做@largely due to=主要由於;the due date=截止日;in due course=在適當時候;the rent is due=房租到期\n\
dull@@@a dull pain=隱隱作痛;a dull day=陰沉的一天;never a dull moment=永不無聊\n\
dumb@@@a dumb question=笨問題\n\
dump@~ N in/into N=把…倒在:the river, the sea@@dump waste=傾倒廢棄物;dump sb.=甩了某人\n\
dumpling@@@steamed dumplings=蒸餃;boiled dumplings=水餃;rice dumplings=粽子;make dumplings=包水餃\n\
durability@@@test the durability of=測試…的耐用度\n\
durable@@@durable goods=耐用品;durable materials=耐用的材料\n\
duration@for the ~ of N=在…整段期間:the trip, the flight@@of short duration=短時間的\n\
during@~ N=在…期間:the war, the summer, class@@during the day=在白天@during＋名詞；while＋句子\n\
dusk@at ~=黃昏時@@from dawn to dusk=從早到晚\n\
dust@@@gather dust=積灰塵;a cloud of dust=一陣塵土\n\
dusty@@@a dusty road=塵土飛揚的路;a dusty shelf=布滿灰塵的架子\n\
duty@on ~=值班中;off ~=下班;~ to N=對…的責任:his country, his parents@~ to V=做…的義務@do one's duty=盡責;a sense of duty=責任感;duty-free=免稅的;take up one's duties=就職\n\
dwarf@be ~ed by N=在…襯托下顯得矮小:the tower@@Snow White and the Seven Dwarfs=白雪公主與七矮人;a dwarf planet=矮行星\n\
dwell@~ in N=居住在:caves, cities;~ on N=老是想著、詳述:the past, his mistakes\n\
dweller@@@city dwellers=都市居民;cave dwellers=穴居人\n\
dwelling@@@a cave dwelling=穴居;a single-family dwelling=獨棟住宅\n\
dye@@dye N red=把…染成紅色@dye one's hair=染頭髮@三態 dye-dyed-dyed，進行式 dyeing；別跟 die、dying 混\n\
dynamic@@@a dynamic personality=有活力的個性;a dynamic city=充滿活力的城市\n\
dynasty@@@the Tang Dynasty=唐朝;the Ming Dynasty=明朝;found a dynasty=建立王朝\n\
e-book@@@read an e-book=看電子書\n\
e-commerce@@@an e-commerce company=電商公司\n\
e-mail@by ~=用電子郵件@~ sb. N=把…寄給某人@send an e-mail=寄電子郵件;check e-mail=收信\n\
each@~ of N=…中的每一個:us, the rooms@@each other=互相;each time=每次;each and every=每一個@接單數動詞：Each of them has a car.\n\
eager@~ for N=渴望:success, news@~ to V=很想做、急著做@an eager learner=積極的學習者\n\
eagerly@@@eagerly await=熱切等待\n\
eagle@@@a bald eagle=白頭海鵰;an eagle eye=敏銳的眼力\n\
ear@~ for N=對…有鑑賞力:music@@be all ears=洗耳恭聽;turn a deaf ear to=充耳不聞…;play it by ear=見機行事;can't believe one's ears=不敢相信自己的耳朵\n\
early@~ in N=在…初期:the morning, life@@in the early morning=清晨;at an early age=小時候;earlier than=比…早;as early as=早在…\n\
earn@~ N from N=從…賺得:his job;~ N by Ving=靠…賺取:teaching@@earn a living=謀生;earn money=賺錢;earn respect=贏得尊敬\n\
earner@@@a wage earner=領薪階級;the main earner=主要賺錢的人\n\
earnest@in ~=認真地;~ about N=對…認真:his work\n\
earnestly@@@earnestly hope=誠摯希望\n\
earnings@@@annual earnings=年收入@複數\n\
earphone@@@a pair of earphones=一副耳機;wireless earphones=無線耳機;put on one's earphones=戴上耳機\n\
earrings@@@a pair of earrings=一副耳環;wear earrings=戴耳環;pearl earrings=珍珠耳環\n\
earth@on ~=在地球上;down to ~=務實的、平易近人的@@save the earth=拯救地球;Earth Day=地球日;what on earth=究竟什麼;the earth's surface=地球表面\n\
earthly@@@no earthly reason=毫無理由;earthly pleasures=世俗的享樂\n\
earthquake@in an ~=在地震中@@a strong earthquake=強震;an earthquake hits=地震侵襲;a magnitude-7 earthquake=規模七的地震;earthquake drill=地震演習\n\
earthy@@@an earthy smell=泥土味\n\
ease@with ~=輕鬆地;at ~=自在;~ sb. of N=減輕某人的:pain@@ease the pain=減輕疼痛;feel at ease=感到自在;put sb. at ease=使某人放鬆;ill at ease=不自在\n\
easily@@@easily accessible=容易到達的;get tired easily=容易累;easily the best=無疑是最好的\n\
east@in the ~ of N=在…的東部:Taiwan;~ of N=在…以東:the river@@the Middle East=中東;the Far East=遠東\n\
eastern@@@eastern Taiwan=臺灣東部;Eastern Europe=東歐;eastern culture=東方文化\n\
easy@~ on N=對…溫和:him, the eyes@it is ~ to V=做…很容易@take it easy=放輕鬆;easier said than done=說比做容易;easy come, easy go=來得快去得也快;go easy on=對…手下留情\n\
eat@~ out=外食;~ up=吃光;~ into N=侵蝕、耗掉:savings@@eating habits=飲食習慣;eat one's words=收回說過的話;an eating disorder=飲食失調\n\
eater@@@a picky eater=挑食的人;a big eater=食量大的人;a meat eater=肉食者\n\
eatery@@@a local eatery=當地小吃店\n\
eccentric@@@eccentric behavior=古怪的行為\n\
echo@~ through N=在…迴響:the hall@@echo one's opinion=附和某人意見\n\
eclipse@@@a solar eclipse=日蝕;a lunar eclipse=月蝕\n\
eco-friendly@@@eco-friendly products=環保產品;an eco-friendly car=環保車\n\
ecological@@@ecological balance=生態平衡;an ecological disaster=生態浩劫;ecological footprint=生態足跡\n\
ecologist@@@a marine ecologist=海洋生態學家\n\
ecology@@@the ecology of=…的生態;marine ecology=海洋生態\n\
economic@@@economic growth=經濟成長;economic development=經濟發展;an economic crisis=經濟危機@economic 經濟的；economical 節省的\n\
economical@~ with N=節省使用:water;~ of N=節約:time@it is ~ to V=做…很省錢@an economical car=省油的車\n\
economically@@@economically independent=經濟獨立的\n\
economics@@@study economics=念經濟學;home economics=家政@學科名，當單數用\n\
economist@@@a leading economist=重要的經濟學家;economists predict=經濟學家預測\n\
economy@@@the global economy=全球經濟;boost the economy=刺激經濟;economy class=經濟艙\n\
ecosystem@@@marine ecosystems=海洋生態系;damage the ecosystem=破壞生態系;a balanced ecosystem=平衡的生態系\n\
edge@on the ~ of N=在…邊緣:the cliff;at the ~ of N=在…邊緣:the forest;on ~=焦躁不安;~ over N=勝過…的優勢:competitors@@a competitive edge=競爭優勢;cutting-edge=尖端的;push sb. over the edge=逼某人崩潰\n\
edible@@@edible plants=可食用植物\n\
edit@@@edit a video=剪輯影片;edit an article=編輯文章\n\
edition@@@a limited edition=限量版;a new edition=新版;the first edition=初版\n\
editor@@@a newspaper editor=報紙編輯;editor-in-chief=總編輯;a letter to the editor=讀者投書\n\
editorial@~ on N=關於…的社論:education\n\
educate@~ sb. about N=教育某人關於:health, safety;~ sb. on N=教導某人:the dangers of smoking@@be educated at=在…受教育;well-educated=教育程度高的\n\
educated@@@an educated guess=有根據的猜測;well-educated=受過良好教育的\n\
education@~ in N=…方面的教育:science;the quality of ~=教育品質@@higher education=高等教育;receive an education=接受教育;physical education=體育;the education system=教育制度\n\
educational@@@educational value=教育價值;the educational system=教育制度\n\
educator@@@a health educator=衛教人員;parents and educators=家長與教育工作者\n\
effect@~ on N=對…的影響:health, children;~ of A on B=A 對 B 的影響:stress on sleep;in ~=生效中；實際上@@a negative effect=負面影響;a serious effect=嚴重的影響;have an effect on=對…有影響;side effects=副作用;take effect=生效;come into effect=開始生效;the greenhouse effect=溫室效應;to no effect=沒有效果@effect 名詞；affect 動詞\n\
effective@~ in Ving=在…很有效:reducing pain;~ against N=對抗…有效:the virus@@an effective way to V=做…的有效方法;become effective=生效;cost-effective=划算的\n\
effectively@@@work effectively=有效運作;communicate effectively=有效溝通;use sth. effectively=有效利用\n\
effectiveness@~ of N=…的效果:the medicine@@test the effectiveness of=測試…的效果\n\
efficiency@~ of N=…的效率:the system;with ~=有效率地@@energy efficiency=能源效率;improve efficiency=提升效率\n\
efficient@~ in Ving=做…很有效率:using energy;~ at N/Ving=在…有效率:his job@@an efficient way to V=做…的有效率方法;energy-efficient=節能的@efficient 是省時省力；effective 是有效果\n\
efficiently@@@work efficiently=有效率地工作;use energy efficiently=有效率地使用能源\n\
effort@in an ~ to V=為了努力做…;with ~=費力地;without ~=毫不費力@~ to V=做…的努力@make an effort=努力;put effort into=投入心力在…;spare no effort=不遺餘力;joint effort=共同努力;be worth the effort=值得努力\n\
effortlessly@@@move effortlessly=輕鬆地移動\n\
egg@@@lay eggs=下蛋;put all one's eggs in one basket=孤注一擲;a fried egg=煎蛋;boiled eggs=水煮蛋\n\
eggplant@@@fried eggplant=炸茄子@英式 aubergine\n\
ego@@@boost one's ego=增強自尊;a big ego=自大\n\
either@~ of N=（兩者）任一:them, the books@@either A or B=不是 A 就是 B;either way=無論哪種;me either=我也不（否定）@either A or B 動詞跟著 B；either of 接單數動詞\n\
elaborate@~ on N=詳細說明:his plan, that point@@an elaborate plan=周密的計畫\n\
elaborately@@@elaborately decorated=精心裝飾的\n\
elastic@@@an elastic band=鬆緊帶、橡皮筋;elastic demand=彈性需求\n\
elbow@@@elbow room=活動空間;rub elbows with=與…來往;elbow one's way=用手肘擠過去;elbow grease=苦幹\n\
elder@@@one's elder brother=哥哥;respect one's elders=尊敬長輩;an elder sister=姊姊@elder 用於家人長幼，不接 than\n\
elderly@@the ~=老年人（當複數）@care for the elderly=照顧老人;elderly people=年長者\n\
elect@~ sb. as N=選某人當:mayor, president;be elected to N=選進:Congress@~ sb. N=選某人當（職位）@be elected president=當選總統@職位前不加冠詞\n\
election@@@win an election=贏得選舉;hold an election=舉行選舉;run in the election=參選\n\
elective@@@an elective course=選修課\n\
electric@@@an electric car=電動車;electric shock=觸電;electric power=電力@electric 用電的；electrical 與電有關的；electronic 電子的\n\
electrical@@@electrical appliances=電器;electrical equipment=電器設備\n\
electrician@@@call an electrician=叫電工;a qualified electrician=合格電工\n\
electricity@@@save electricity=省電;generate electricity=發電;the electricity went out=停電了@不可數\n\
electromagnetic@@@electromagnetic waves=電磁波;an electromagnetic field=電磁場\n\
electronic@@@electronic devices=電子產品;electronic waste=電子垃圾;electronic books=電子書\n\
electronics@@@consumer electronics=消費性電子產品;the electronics industry=電子業;an electronics store=電子用品店@當學科時接單數動詞\n\
elegant@@@an elegant dress=優雅的洋裝\n\
element@~ of N=…的要素:surprise, risk;~ in N=在…中的要素:success;in one's ~=如魚得水@@an essential element=必要的要素;a key element=關鍵要素\n\
elementary@@@elementary school=小學;an elementary mistake=基本的錯誤\n\
elephant@@@the elephant in the room=大家避而不談的問題;a white elephant=昂貴無用的東西;an African elephant=非洲象\n\
elevate@~ sb. to N=把某人提升到:manager@@elevate one's mood=提振心情\n\
elevation@at an ~ of N=在海拔…:2,000 meters\n\
elevator@@@take the elevator=搭電梯;the elevator is out of order=電梯故障\n\
eligible@~ for N=有資格得到:the prize, a scholarship@~ to V=有資格做@be eligible to vote=有投票權\n\
eliminate@~ N from N=把…從…中去除:his diet, the contest@@eliminate waste=消除浪費;be eliminated in the first round=第一輪就被淘汰\n\
elite@@@the social elite=社會菁英;an elite school=名校;an elite athlete=頂尖運動員\n\
eloquence@with ~=口才流利地@@speak with eloquence=辯才無礙\n\
eloquent@@@an eloquent speaker=口才好的演講者;an eloquent speech=動人的演說\n\
else@@@something else=別的東西;someone else=別人;or else=否則;what else=還有什麼;nothing else=沒別的\n\
elsewhere@@@go elsewhere=去別處;look elsewhere=到別處找@前面不加 to、in\n\
email@by ~=用電子郵件;~ N to sb.=把…寄給:me@~ sb. N=寄…給某人@send an email=寄電子郵件;check one's email=查看電郵;reply to an email=回電郵\n\
embargo@~ on N=對…的禁運:oil, arms@@lift an embargo=解除禁運\n\
embark@~ on N=著手、展開:a career, a journey\n\
embarrass@be embarrassed about N=對…難為情:his mistake;be embarrassed by N=因…尷尬:the question@be ~ed to V=不好意思做@an embarrassing moment=尷尬的時刻@人用 embarrassed，事物用 embarrassing\n\
embarrassed@~ about N=對…感到尷尬:my mistake;~ by N=因…尷尬:the question@be ~ to V=不好意思做@feel embarrassed=覺得尷尬\n\
embarrassing@@it is ~ to V=做…很尷尬@an embarrassing moment=尷尬的時刻;an embarrassing question=令人尷尬的問題@事情用 embarrassing；人用 embarrassed\n\
embarrassment@~ to N=使…丟臉的人事物:his family;with ~=尷尬地:blush@@cause embarrassment=造成尷尬;to one's embarrassment=令某人尷尬的是\n\
embassy@@@the American Embassy=美國大使館\n\
embed@~ N in N=把…嵌入:a chip, the card@be ~ded in N=嵌在、深植於\n\
embody@@@embody the spirit of=體現…的精神\n\
embrace@@@embrace change=擁抱改變;embrace a new idea=欣然接受新想法;a warm embrace=溫暖的擁抱\n\
embryo@@@a human embryo=人類胚胎\n\
emerge@~ from N=從…出現:the water, the crowd;~ as N=以…之姿崛起:a leader@it ~s that S V=事實顯露…@an emerging market=新興市場;emerging technology=新興科技@不及物，沒有被動\n\
emergence@~ of N=…的出現:new technology\n\
emergency@in an ~=緊急時;in case of ~=萬一有緊急情況@@an emergency exit=緊急出口;the emergency room=急診室;emergency aid=緊急援助\n\
emigrant@~ from N=來自…的移民:Italy@@emigrants to=移居…的人@移出者 emigrant；移入者 immigrant\n\
emigrate@~ from N=從…移出:Ireland;~ to N=移居到:America@@@emigrate 移出；immigrate 移入\n\
emigration@~ from A to B=從 A 移民到 B:Italy, Argentina@@mass emigration=大規模移民\n\
emission@~ of N=…的排放:gases@@carbon emissions=碳排放;reduce emissions=減少排放\n\
emit@@@emit light=發光;emit gases=排放氣體\n\
emotion@with ~=激動地@@express one's emotions=表達情緒;control one's emotions=控制情緒;mixed emotions=百感交集;show emotion=表露情緒\n\
emotional@~ about N=對…情緒激動:the news@@emotional support=情感支持;get emotional=情緒激動\n\
emotionally@@@emotionally attached to=對…有感情;emotionally stable=情緒穩定的\n\
empathy@~ with/for N=對…的同理心:others@@show empathy=展現同理心;lack empathy=缺乏同理心\n\
emperor@@@the Roman Emperor=羅馬皇帝;emperor penguin=皇帝企鵝;the emperor's new clothes=國王的新衣\n\
emphasis@~ on N/Ving=對…的重視、強調:grades, learning@@put emphasis on=強調…;place emphasis on=重視…;with emphasis=加重語氣\n\
emphasize@~ N to sb.=向某人強調:students@~ that S V=強調…@emphasize the importance of=強調…的重要性@及物，不加 on；名詞才用 emphasis on\n\
emphatic@~ about N=對…很堅決:the need@@an emphatic no=斷然拒絕;an emphatic victory=大勝\n\
empire@@@the Roman Empire=羅馬帝國;the British Empire=大英帝國;a business empire=企業帝國;the Empire State Building=帝國大廈\n\
empirical@@@empirical evidence=經驗證據;empirical research=實證研究\n\
employ@~ sb. as N=雇用某人當:a cook;~ N in Ving=運用…來:solving the problem@~ sb. to V=雇某人做@be self-employed=自己當老闆;employ a method=採用方法\n\
employee@@@a full-time employee=全職員工;government employees=公務員\n\
employer@@@a potential employer=可能的雇主;employers and employees=勞資雙方\n\
employment@in ~=有工作@@full-time employment=全職工作;find employment=找到工作\n\
empress@@@the empress of=…的女皇\n\
emptiness@@@a feeling of emptiness=空虛感\n\
empty@~ of N=沒有:people;~ N into N=把…倒進:the sink@@an empty box=空箱子;an empty promise=空頭承諾;on an empty stomach=空腹;feel empty=感到空虛\n\
enable@@~ sb. to V=使某人能夠做@@enable + 人 + to V，不接 Ving\n\
enact@@@enact a law=制定法律\n\
enchant@be ~ed by/with N=被…迷住:the view@@an enchanted forest=魔法森林\n\
enclose@~ N with N=把…附在:a photo, the letter@be enclosed by=被…圍住@enclosed please find=隨信附上@書信常用\n\
encompass@@@encompass a wide range of=涵蓋廣泛的\n\
encounter@~ with N=與…的相遇:a bear, a stranger@@encounter problems=遇到問題;encounter difficulties=遭遇困難;a chance encounter=巧遇@動詞及物，不加 with\n\
encourage@~ sb. in N=在…上鼓勵某人:his studies@~ sb. to V=鼓勵某人做@feel encouraged=受到鼓舞;encourage creativity=鼓勵創意@反義 discourage 人 from Ving\n\
encouragement@~ to sb.=對某人的鼓勵:the students;~ from sb.=來自某人的鼓勵:his teacher@@words of encouragement=鼓勵的話;give encouragement=給予鼓勵\n\
encouraging@@@encouraging words=鼓勵的話;encouraging results=令人振奮的結果\n\
encyclopedia@@@an online encyclopedia=線上百科全書;a walking encyclopedia=活字典\n\
end@~ in N=以…收場:failure;in the ~=最後;at the ~ of N=在…的盡頭、結尾:the month, the street;by the ~ of N=到…結束時（已經）:the year;~ with N=以…結尾:a song@~ up Ving=結果（淪落到）…@come to an end=結束;put an end to=終止…;make ends meet=收支平衡;for hours on end=連續好幾小時@end up 後面接 Ving 或 with N\n\
endanger@@@an endangered species=瀕臨絕種的物種;endanger one's life=危及生命\n\
endeavor@@~ to V=努力做@make every endeavor to V=盡一切努力做;a human endeavor=人類的努力\n\
ending@~ of N=…的結局:the story;~ to N=…的結尾:the film@@a happy ending=快樂結局\n\
endless@@@endless possibilities=無限的可能;an endless stream of=源源不絕的\n\
endlessly@@@talk endlessly=說個不停\n\
endorse@@@endorse a candidate=支持候選人;endorse a product=代言產品\n\
endorsement@~ of N=對…的支持、代言:the plan@@a celebrity endorsement=名人代言\n\
endow@be ~ed with N=天生擁有:talent, beauty\n\
endowment@~ of N=…的捐款、天賦:$2 million\n\
endurance@beyond ~=忍無可忍@@physical endurance=體力耐力;endurance training=耐力訓練\n\
endure@@~ Ving=忍受做;can't ~ N/Ving=受不了…@endure pain=忍受痛苦;endure hardship=吃苦耐勞\n\
enemy@~ of N=…的敵人:progress@@a natural enemy=天敵;make enemies=樹敵;one's worst enemy=最大的敵人\n\
energetic@@@an energetic child=精力充沛的孩子;feel energetic=覺得有活力\n\
energy@~ for N=…的精力:work@have the ~ to V=有力氣做@solar energy=太陽能;save energy=節約能源;renewable energy=再生能源;full of energy=精力充沛\n\
enforce@~ N on sb.=強迫某人接受:others@@enforce the law=執法\n\
enforcement@@@law enforcement=執法\n\
engage@~ in N/Ving=從事、參與:discussion, trade, volunteering;be ~d in N=忙於:research;be engaged to sb.=和某人訂婚:a doctor@~ sb. in N=讓某人參與@engage in conversation=交談;highly engaged=很投入@訂婚用 to，從事用 in\n\
engagement@~ to sb.=與…訂婚:Mary;~ with N=投入、參與:the community@@an engagement ring=訂婚戒指;break off an engagement=解除婚約\n\
engine@@@start the engine=發動引擎;a search engine=搜尋引擎;turn off the engine=熄火\n\
engineer@@@a software engineer=軟體工程師;a computer engineer=電腦工程師\n\
engineering@@@civil engineering=土木工程;genetic engineering=基因工程;mechanical engineering=機械工程;an engineering degree=工程學位\n\
enhance@@@enhance performance=提升表現;enhance the quality of=提升…的品質;enhance one's image=提升形象\n\
enhancement@~ of N=…的提升:skills\n\
enjoy@@~ Ving=喜歡做、享受做@enjoy oneself=玩得愉快;enjoy life=享受人生;enjoy popularity=受歡迎@後面接 Ving，不接 to V\n\
enjoyable@@@an enjoyable experience=愉快的經驗\n\
enjoyment@~ of N=…的樂趣、享受:music, life@@for enjoyment=為了樂趣;get enjoyment from=從…得到樂趣\n\
enlarge@~ on N=詳述:the plan@@enlarge a photo=放大照片;enlarge one's vocabulary=擴大字彙量\n\
enlargement@~ of N=…的放大、擴大:the photo\n\
enlighten@~ sb. on N=使某人明白:the subject\n\
enlightenment@~ on N=對…的啟發:the matter\n\
enlist@~ in N=加入:the army;~ sb.'s help=尋求某人協助\n\
enormous@@@an enormous amount of=大量的…;enormous pressure=巨大的壓力;an enormous success=巨大的成功\n\
enormously@@@enormously popular=極受歡迎;vary enormously=差異極大\n\
enough@~ for N=足夠…:everyone, two people@adj. ~ to V=夠…而能做;~ N to V=足夠的…去做@enough money=足夠的錢;strong enough=夠強壯;more than enough=綽綽有餘;good enough=夠好;sure enough=果然;fair enough=有道理@enough 放形容詞後面、名詞前面\n\
enrich@~ N with N=用…使…豐富:the soil, minerals@@enrich one's life=豐富人生\n\
enrichment@@@personal enrichment=個人充實\n\
enroll@~ in N=註冊、報名:a course, a school@@enroll students=招生\n\
enrollment@~ in N=…的註冊:the course@@school enrollment=入學人數\n\
enslave@@@be enslaved by=被…奴役\n\
ensue@~ from N=因…而產生@@the ensuing chaos=隨之而來的混亂\n\
ensure@~ N against N=使…免於:danger@~ that S V=確保…@ensure success=確保成功;ensure safety=確保安全\n\
entail@@~ Ving=需要做…@entail risk=帶有風險\n\
enter@~ for N=報名參加:the race;~ into N=開始（談判、協議）:an agreement@@enter college=上大學;enter a contest=參加比賽;enter one's mind=浮現腦海;enter a password=輸入密碼@「進入地方」及物，不加 into\n\
enterprise@@@a small enterprise=小型企業;free enterprise=自由企業\n\
entertain@~ sb. with N=用…娛樂某人:stories, songs@@entertain guests=招待客人;keep sb. entertained=讓某人不無聊\n\
entertainment@for ~=為了娛樂@@the entertainment industry=娛樂產業;live entertainment=現場表演\n\
enthusiasm@~ for N=對…的熱忱:music, learning;with ~=熱情地@@show enthusiasm=展現熱忱;lose enthusiasm=失去熱忱\n\
enthusiastic@~ about N=對…很熱衷:the plan, music@@an enthusiastic response=熱烈的回應\n\
enthusiastically@@@respond enthusiastically=熱烈回應\n\
entire@@@the entire day=一整天;the entire family=全家;one's entire life=一輩子;the entire world=全世界\n\
entirely@~ on N=完全（靠）:his own@@entirely different=完全不同;not entirely=不完全;depend entirely on=完全取決於\n\
entirety@in its ~=完整地:read the book\n\
entitle@be entitled to N=有權得到:a refund, vacation;~ sb. to N=使某人有權得到:a discount@be ~d to V=有權做@a book entitled N=標題為…的書\n\
entity@@@a separate entity=獨立個體;a legal entity=法人;a political entity=政治實體\n\
entrance@~ to N=…的入口:the park, the building@@an entrance exam=入學考試;the main entrance=正門;an entrance fee=入場費\n\
entrepreneur@@@a young entrepreneur=年輕創業家\n\
entry@~ to N=進入…（的權利）:the museum;~ into N=進入:the country@@no entry=禁止進入;an entry fee=入場費;an entry form=報名表\n\
envelope@@@seal an envelope=封信封;a red envelope=紅包;push the envelope=挑戰極限\n\
enviable@@@an enviable job=令人羨慕的工作\n\
envious@~ of N=羨慕:her success@@envious eyes=羨慕的眼光\n\
enviously@@@look enviously at=羨慕地看\n\
environment@in a … ~=在…的環境中:safe, friendly;good for the ~=對環境有益@@protect the environment=保護環境;environmentally friendly=環保的;a learning environment=學習環境;natural environment=自然環境\n\
environmental@@@environmental protection=環保;environmental pollution=環境汙染;environmental awareness=環保意識\n\
environmentalist@@@a leading environmentalist=重要環保人士\n\
environmentally@@@environmentally friendly=環保的;environmentally conscious=有環保意識的\n\
envisage@@~ Ving=設想做…\n\
envision@@envision Ving=想像做@envision a future=想像未來\n\
envy@~ of N=對…的羨慕、嫉妒:her success;with ~=羨慕地:look@envy sb. N=羨慕某人的…@green with envy=非常嫉妒@形容詞 be envious of\n\
enzyme@@@digestive enzymes=消化酵素;enzyme activity=酵素活性\n\
epic@@@an epic poem=史詩;an epic journey=壯闊的旅程\n\
epidemic@~ of N=…的大流行:flu, obesity@@a flu epidemic=流感大流行;reach epidemic proportions=達到大流行程度\n\
episode@@@the latest episode=最新一集;an episode of=…的一集\n\
equal@~ to N=等於；能勝任:two, the task;~ in N=在…上相等:size;without ~=無與倫比@@equal rights=平等權利;equal opportunity=機會均等;on equal terms=以平等地位;be created equal=生而平等\n\
equality@~ between A and B=A 與 B 的平等:men and women;~ of N=…的平等:opportunity@@gender equality=性別平等;racial equality=種族平等\n\
equalize@@@equalize opportunities=使機會均等;equalize the score=追平比分\n\
equally@@@equally important=同樣重要;treat sb. equally=平等對待;share equally=平均分攤\n\
equate@~ N with N=把…等同於:money, happiness\n\
equation@@@solve an equation=解方程式;a chemical equation=化學方程式;enter the equation=成為考量因素\n\
equator@on the ~=在赤道上;near the ~=靠近赤道@@cross the equator=越過赤道\n\
equip@~ N with N=使…配備:a camera, skills;be equipped with N=配備有:GPS, computers;~ sb. for N=使某人具備…能力:the future@~ sb. to V=使某人有能力做@well equipped=設備完善@永遠配 with\n\
equipment@~ for N=…的設備:camping@@a piece of equipment=一件設備;sports equipment=運動器材;office equipment=辦公設備@不可數，不加 s\n\
equity@@@social equity=社會公平\n\
equivalent@~ to N=等同於:$100, two cups;the ~ of N=…的對應物:a university degree@@roughly equivalent to=大約等於…\n\
era@in the ~ of N=在…的時代:AI, the Internet@@the digital era=數位時代;usher in a new era=開創新時代;the end of an era=一個時代的結束\n\
erase@~ N from N=把…從…擦掉、刪除:it, memory@@erase the board=擦黑板\n\
erect@@@erect a monument=豎立紀念碑;stand erect=站直\n\
erode@~ away=侵蝕殆盡@@erode the rock=侵蝕岩石;erode confidence=削弱信心\n\
erosion@~ of N=…的侵蝕、流失:the coast, trust@@soil erosion=土壤侵蝕;coastal erosion=海岸侵蝕\n\
err@~ on the side of N=寧可偏向:caution@@to err is human=人非聖賢，孰能無過\n\
errand@on an ~=外出辦事:go@@run an errand=跑腿、辦事;run errands for sb.=替某人跑腿\n\
erratic@@@erratic behavior=反覆無常的行為;erratic weather=不穩定的天氣\n\
error@in ~=錯誤地;~ in N=…中的錯誤:the report@@make an error=犯錯;human error=人為疏失;trial and error=反覆嘗試;a spelling error=拼字錯誤\n\
erupt@~ into N=爆發成:violence, laughter@@a volcano erupts=火山爆發\n\
escalate@~ into N=升級成:a war@@costs escalate=費用攀升\n\
escalator@@@take the escalator=搭手扶梯;the up escalator=上行手扶梯\n\
escape@~ from N=從…逃脫:prison, reality;~ to N=逃到:the mountains@~ Ving=逃過（被…）@a narrow escape=死裡逃生;escape one's attention=沒被注意到;escape death=逃過死亡\n\
eschew@@@eschew violence=避免暴力\n\
escort@~ sb. to N=護送某人到:the door;under ~=在護送下\n\
especially@@@especially when=尤其當…;especially for=特別為…\n\
essay@~ on N=關於…的文章:friendship;~ about N=關於…的文章:his life@@write an essay=寫文章\n\
essence@in ~=本質上;of the ~=極為重要:time is of the essence;~ of N=…的本質:the problem\n\
essential@~ for N=對…必要:growth;~ to N=對…不可或缺:health, success@it is ~ to V=做…很必要;it is ~ that S (should) V=…是必要的@an essential element=必要的要素;play an essential role=扮演重要角色;essential oil=精油;an essential part of=…不可缺的部分\n\
essentially@@@essentially the same=本質上相同\n\
establish@~ oneself as N=確立自己…的地位:a singer;~ N with N=與…建立:other countries@~ that S V=證實…@establish a relationship=建立關係;establish a company=成立公司;be established in 1950=成立於 1950 年\n\
establishment@~ of N=…的建立:a new school@@an educational establishment=教育機構\n\
estate@@@real estate=不動產;a real estate agent=房仲;a housing estate=住宅區;personal estate=個人財產\n\
esteem@@@self-esteem=自尊;hold sb. in high esteem=非常尊敬某人\n\
estimate@~ N at N=把…估計為:$500;~ of N=…的估計:the cost@~ that S V=估計…;it is ~d that S V=據估計…@a rough estimate=粗估\n\
estimation@in one's ~=據某人判斷:my\n\
eternal@@@eternal life=永生;eternal love=永恆的愛\n\
eternity@for ~=永遠:last@@seem like an eternity=感覺像永遠那麼久\n\
ethical@@it is ~ to V=做…合乎道德@ethical issues=道德議題;ethical standards=道德標準\n\
ethics@@@professional ethics=職業道德;a code of ethics=道德規範;work ethic=工作態度\n\
ethnic@@@ethnic groups=族群;ethnic minorities=少數族群\n\
etiquette@@@table etiquette=餐桌禮儀;proper etiquette=得體禮儀\n\
euphoria@@@a feeling of euphoria=狂喜的感覺\n\
evacuate@~ N from N=把…從…撤離:people, the building@@evacuate the area=撤離該區\n\
evaluate@~ N on N=依…評量:performance@@evaluate students' performance=評量學生表現\n\
evaluation@~ of N=…的評估:the program@@make an evaluation=做評估;a course evaluation=課程評鑑\n\
evaporate@@@water evaporates=水蒸發;hopes evaporate=希望破滅\n\
eve@on the ~ of N=在…前夕:the exam@@Christmas Eve=平安夜;New Year's Eve=除夕、跨年夜\n\
even@~ if S V=即使;~ though S V=雖然@@break even=收支平衡;get even with=向…報復;even better=更好;an even number=偶數\n\
evening@in the ~=在晚上;on Friday ~=在星期五晚上@@this evening=今晚;evening news=晚間新聞;an evening dress=晚禮服\n\
evenly@@@evenly divided=平均分配的;spread evenly=均勻塗抹;evenly matched=勢均力敵\n\
event@in the ~ of N=萬一:rain, a fire;in any ~=無論如何@@a sports event=運動賽事;an annual event=年度活動;current events=時事;a historical event=歷史事件\n\
eventual@@@the eventual winner=最後的贏家;the eventual outcome=最終結果\n\
eventually@@@eventually become=最後成為;will eventually V=終究會@＝in the end\n\
ever@@@ever since=自從;for ever=永遠;hardly ever=幾乎不;happily ever after=從此幸福快樂;than ever=比以往更;if ever=即使有也（很少）\n\
everest@@@climb Mount Everest=攀登聖母峰@前面加 Mount，不加 the\n\
evergreen@@@evergreen trees=常青樹;an evergreen song=歷久不衰的歌\n\
everlasting@@@everlasting love=永恆的愛;everlasting fame=不朽的名聲\n\
every@@@every day=每天;every other day=每隔一天;every time=每次;every now and then=偶爾;every one of=每一個…@接單數名詞；everyday（形容詞）是「日常的」\n\
everybody@@@everybody else=其他所有人@接單數動詞\n\
everyday@@@everyday life=日常生活;everyday English=日常英語;everyday objects=日常用品@形容詞；「每天」是 every day\n\
everyone@~ in N=…中每個人:the class@@everyone else=其他所有人@接單數動詞；every one of them（分開寫）才能接 of\n\
everything@@@everything else=其他一切;everything but=除了…什麼都@接單數動詞\n\
everywhere@@@everywhere else=其他任何地方;look everywhere=到處找;follow sb. everywhere=到處跟著某人\n\
evidence@be in ~=很明顯;~ of N=…的證據:life, damage;~ for N=支持…的證據:the theory;~ against N=對…不利的證據:him@~ that S V=…的證據@scientific evidence=科學證據;there is evidence that=有證據顯示…;provide evidence=提供證據;strong evidence=有力證據;a piece of evidence=一項證據@不可數\n\
evident@~ in N=在…中很明顯:his work;~ to sb.=對某人很明顯:everyone@it is ~ that S V=…很明顯\n\
evidently@@@be evidently upset=顯然很難過\n\
evil@@@good and evil=善與惡;the lesser of two evils=兩害相權取其輕;evil spirit=惡靈;the root of all evil=萬惡之源\n\
evoke@@@evoke memories=喚起回憶;evoke sympathy=引起同情\n\
evolution@~ of N=…的演化:humans, language@@the theory of evolution=演化論\n\
evolutionary@@@an evolutionary process=演化過程\n\
evolve@~ into N=發展成:a global company;~ from N=從…演化而來:dinosaurs, a small shop@@evolve over time=隨時間演變\n\
exacerbate@@@exacerbate the problem=使問題惡化\n\
exact@@@to be exact=確切地說;the exact time=確切時間;an exact copy=一模一樣的複製品\n\
exactly@@@exactly the same=完全一樣;not exactly=不完全是;at exactly nine=九點整;exactly what=正是…\n\
exaggerate@@@exaggerate the problem=誇大問題;it is no exaggeration to say=毫不誇張地說\n\
exaggeration@@it is no exaggeration to say that S V=說…一點也不誇張@without exaggeration=毫不誇張地\n\
exam@~ on N=…的考試:grammar;~ in N=…科的考試:history@@take an exam=考試;pass an exam=考試及格;fail an exam=考不及格;prepare for an exam=準備考試;cheat on an exam=考試作弊\n\
examination@~ on N=…的考試:history;under ~=檢查中@@take an examination=考試;a physical examination=身體檢查\n\
examine@~ N for N=檢查…有無:mistakes, damage;~ sb. on N=考某人:their knowledge@@examine the evidence=檢視證據;be closely examined=被仔細檢查\n\
examinee@@@examinees must V=考生必須\n\
examiner@@@a driving examiner=駕照考官;an oral examiner=口試官\n\
example@for ~=例如;~ of N=…的例子:kindness@@set an example for=為…樹立榜樣;follow sb.'s example=以某人為榜樣;take N for example=以…為例;a good example=好例子\n\
exceed@~ N by N=超過…（多少）:10 percent@@exceed the speed limit=超速;exceed expectations=超出預期;exceed the budget=超出預算\n\
excel@~ in N=在…表現突出:math, sports;~ at N/Ving=擅長:drawing@@excel oneself=超越自己\n\
excellence@~ in N=在…的卓越:teaching@@academic excellence=學業優異;strive for excellence=追求卓越\n\
excellent@~ at N=在…很優秀:sports;~ in N=在…方面優秀:math@@an excellent choice=絕佳的選擇;excellent service=絕佳的服務\n\
except@~ for N=除了…之外:one mistake, Tom;~ N=除了…都:Sunday, him@~ that S V=除了…;nothing ~ V=除了做…什麼都沒@everyone except=除了…每個人@except 是「除了…都」；besides 是「除了…還有」\n\
exception@~ to N=…的例外:the rule;with the ~ of N=除了…以外:Tom;without ~=無一例外@@make an exception=破例;be no exception=也不例外\n\
exceptional@@@an exceptional student=出類拔萃的學生;in exceptional circumstances=在特殊情況下\n\
exceptionally@@@exceptionally good=特別好的;exceptionally talented=極有天分的\n\
excerpt@~ from N=…的節錄:the book\n\
excess@in ~ of N=超過:$100;an ~ of N=過多的:sugar@@to excess=過度地;excess baggage=超重行李\n\
excessive@@@excessive use of=過度使用…;excessive drinking=飲酒過量\n\
excessively@@@drink excessively=飲酒過量;excessively high=過高的\n\
exchange@~ of N=…的交換:ideas, gifts;~ A for B=用 A 換 B:dollars for euros;~ sth. with sb.=和某人交換:ideas, gifts;in ~ for N=作為…的交換:food, help@@the exchange rate=匯率;currency exchange=貨幣兌換;an exchange student=交換學生;exchange ideas=交流想法\n\
excite@~ sb. about N=使某人對…興奮:the trip@be excited to V=很興奮做@excite one's interest=激起興趣\n\
excited@~ about N/Ving=對…感到興奮:the trip, going abroad;~ at N=因…興奮:the news;~ by N=因…興奮:the idea@~ to V=很興奮能做@get excited=興奮起來@人用 excited，事物用 exciting\n\
excitedly@@@talk excitedly=興奮地說\n\
excitement@with ~=興奮地;in ~=興奮地;~ of N/Ving=…的刺激:travel;~ about N=對…的興奮:the trip@@cause excitement=引起騷動;jump with excitement=興奮得跳起來\n\
exciting@@it is ~ to V=做…很刺激@an exciting game=刺激的比賽;exciting news=令人興奮的消息@事情用 exciting；人用 excited\n\
exclaim@~ in N=…地驚呼:surprise;~ at N=對…驚呼:the view@exclaim that S V=大聲說…\n\
exclamation@~ of N=…的驚呼:surprise@@an exclamation mark=驚嘆號\n\
exclude@~ N from N=把…排除在外:the list, the team@@feel excluded=覺得被排擠@反義 include N in N\n\
exclusion@~ from N=被排除在…之外:the group;to the ~ of N=排除…、只顧:everything else@@social exclusion=社會排斥\n\
exclusive@~ to N=…獨享:members;~ of N=不包含:tax@@an exclusive interview=獨家專訪;exclusive rights=獨家權利\n\
exclusively@~ for N=專為:members@@almost exclusively=幾乎只\n\
excuse@~ for N/Ving=…的藉口:being late;~ sb. for N/Ving=原諒某人:interrupting;~ sb. from N=免除某人:class, duty@~ to V=做…的藉口@make an excuse=找藉口;excuse me=不好意思;no excuse=沒有藉口;a poor excuse=爛藉口\n\
execute@~ sb. for N=因…處決某人:murder@@execute a plan=執行計畫\n\
execution@~ of N=…的執行:the plan@@public execution=公開處決\n\
executive@@@a chief executive=執行長;an executive decision=高層決定\n\
exemplify@be ~ed by N=以…為例證@@exemplify the spirit=體現精神\n\
exempt@~ from N=免除:taxes, military service;~ sb. from N=豁免某人:the exam\n\
exercise@~ for N=…的運動、練習:the back@@regular exercise=規律運動;take exercise=做運動;do exercise=做運動;get exercise=做運動;lack of exercise=缺乏運動@「運動」不可數；「練習題、一套動作」可數\n\
exert@~ N on N=對…施加:influence, others@@exert pressure on=對…施壓;exert oneself=盡力\n\
exertion@@@physical exertion=體力消耗\n\
exhale@@@inhale and exhale=吸氣與吐氣\n\
exhaust@be exhausted from N/Ving=因…精疲力盡:work, running@@exhaust oneself=把自己累壞;exhaust fumes=廢氣;exhaust all resources=耗盡資源\n\
exhaustion@from ~=因精疲力盡:collapse@@physical exhaustion=身體疲憊\n\
exhibit@~ N to sb.=向…展示:the public;on ~=展出中@@exhibit signs of=顯現…的跡象;an art exhibit=藝術展\n\
exhibition@~ of N=…的展覽:modern art;on ~=展出中@@hold an exhibition=舉辦展覽;an art exhibition=藝術展\n\
exile@in ~=流亡中:live;be ~d to N=被流放到:an island\n\
exist@~ in N=存在於:nature@there ~ N=存在著…@cease to exist=不復存在;still exist=仍然存在@不及物，沒有被動、進行式\n\
existence@in ~=存在的;~ of N=…的存在:ghosts@@come into existence=產生、成立;a struggle for existence=生存競爭\n\
exit@~ from N=…的出口:the building@@an emergency exit=緊急出口;make an exit=退場\n\
exotic@@@exotic food=異國料理;an exotic animal=外來珍奇動物;exotic places=充滿異國風情的地方\n\
expand@~ into N=擴展到:new markets, Asia;~ N to N=把…擴展到:other cities;~ on N=詳述:his idea@@expand one's business=擴展事業;expand one's vocabulary=擴充字彙;expand one's horizons=拓展眼界\n\
expansion@~ of N=…的擴張:the city;~ into N=擴張到:Asia@@economic expansion=經濟擴張\n\
expect@~ N from sb.=期待從某人得到:others, him;~ N of sb.=對某人期望:me@~ to V=預期會做;~ sb. to V=期待某人做;~ that S V=預期…;it is ~ed that S V=預期…@as expected=如預期;be expecting=懷孕;than expected=比預期\n\
expectant@@@an expectant mother=孕婦;expectant faces=期待的臉\n\
expectation@~ of N=對…的期望:success;~s for N=對…的期望:the future;beyond ~=超乎預期@@meet sb.'s expectations=達到某人的期望;live up to expectations=不負期望;have high expectations=期望很高\n\
expedition@~ to N=到…的探險:the South Pole;on an ~=去探險@@a scientific expedition=科學考察\n\
expel@~ N from N=把…開除、驅逐出:school, the country@@be expelled from school=被退學\n\
expend@~ N on N=把…花費在:energy, the task\n\
expenditure@~ on N=在…的支出:health@@public expenditure=公共支出\n\
expense@at the ~ of N=以犧牲…為代價:his health, others;at sb.'s ~=由某人出錢@@living expenses=生活費;medical expenses=醫療費;cut expenses=縮減開支;spare no expense=不惜花費\n\
expensive@@it is ~ to V=做…很貴@an expensive car=昂貴的車;an expensive mistake=代價高的錯誤@東西 expensive；價格（price）用 high\n\
experience@~ in N/Ving=…方面的經驗:teaching, business;~ with N=與…打交道的經驗:children;~ of N/Ving=…的經驗:living abroad;from ~=從經驗（得知）;be experienced in N=在…有經驗:teaching@@life experience=人生經驗;learn from experience=從經驗中學習;have experience=有經驗;work experience=工作經驗;an unforgettable experience=難忘的經驗@「經驗」不可數；「經歷」可數\n\
experiment@~ on N=用…做實驗:animals;~ with N=嘗試（新東西）:new methods, colors@@do an experiment=做實驗;carry out an experiment=進行實驗\n\
experimental@@@an experimental method=實驗方法;at an experimental stage=在實驗階段\n\
experimentation@~ with N=…的嘗試、實驗:new ideas\n\
expert@~ in N=…專家:law, education;~ on N=…專家:birds, China;~ at N/Ving=擅長…:cooking@@expert advice=專家意見;according to experts=根據專家;a computer expert=電腦專家\n\
expertise@~ in N=…的專業知識:law, marketing@@technical expertise=技術專業;area of expertise=專業領域@不可數\n\
expiration@@@the expiration date=到期日\n\
expire@@@the visa expires=簽證到期\n\
explain@~ N to sb.=向某人解釋:me, the class@~ why/how S V=解釋為何／如何…;~ that S V=解釋說…@explain the reason=解釋原因;explain oneself=為自己解釋@不說 explain me，要說 explain to me\n\
explanation@~ for N=對…的解釋:his absence, the delay;~ of N=…的說明:the rules@@give an explanation=給解釋;a reasonable explanation=合理的解釋;without explanation=沒有解釋\n\
explicit@~ about N=對…說得很清楚:the rules@@explicit instructions=明確的指示\n\
explicitly@@@explicitly state=明確說明;explicitly forbid=明文禁止\n\
explode@~ with N=爆發出:anger, laughter;~ into N=突然變成:tears@@a bomb explodes=炸彈爆炸\n\
exploit@@@exploit workers=剝削勞工;exploit natural resources=開發天然資源\n\
exploration@~ of N=對…的探索:the ocean@@space exploration=太空探索\n\
explore@~ N for N=為了找…而探勘:oil@@explore the world=探索世界;explore the possibility of=探討…的可能性\n\
explorer@@@a famous explorer=著名探險家;an Arctic explorer=北極探險家;a space explorer=太空探險家\n\
explosion@~ of N=…的爆炸、激增:the bomb, interest@@a population explosion=人口爆炸;a gas explosion=氣爆\n\
explosive@@@an explosive device=爆裂物;explosive growth=爆炸性成長\n\
export@~ N to N=出口…到:Japan, Europe;~ of N=…的出口:fruit@@export goods=出口貨物;a major export=主要出口品\n\
exporter@~ of N=…的出口國:oil, rice@@a major exporter=主要出口國\n\
expose@~ N to N/Ving=使…接觸、暴露於:the sun, danger, new ideas;be exposed to N=暴露於、接觸到:English, sunlight@@expose the truth=揭發真相;expose oneself to=讓自己接觸…@to 是介係詞\n\
exposition@@@an international exposition=國際博覽會\n\
exposure@~ to N=接觸、暴露於:sunlight, English, violence@@media exposure=媒體曝光;limit exposure to=限制接觸…\n\
express@~ N to sb.=向某人表達:his parents;~ N in N=用…表達:words, English@@express one's feelings=表達感受;express oneself=表達自己;express an opinion=表達意見;an express train=特快車\n\
expression@~ of N=…的表達:love, thanks@@facial expression=臉部表情;freedom of expression=言論自由;beyond expression=難以言喻\n\
expressive@~ of N=表達出:sadness@@expressive eyes=會說話的眼睛\n\
extend@~ to N=延伸到:the river;~ N to sb.=給予某人:a welcome, thanks;~ N by N=延長（多少）:two weeks;~ N for N=延長（多久）:another month@@extend a deadline=延長期限;extend an invitation=提出邀請;extended family=大家庭\n\
extendable@@@an extendable ladder=伸縮梯\n\
extension@~ of N=…的延長、延伸:the deadline@@ask for an extension=要求延期;extension number=分機號碼;an extension cord=延長線\n\
extensive@@@extensive damage=大規模損害;extensive research=廣泛的研究;extensive reading=廣泛閱讀\n\
extensively@@@travel extensively=廣泛旅行;use extensively=廣泛使用;write extensively=寫很多\n\
extent@to some ~=在某種程度上;to a certain ~=在某種程度上;to a large ~=大體上;~ of N=…的程度:the damage@to the ~ that S V=到…的程度@to what extent=到什麼程度\n\
exterior@@@the exterior of a building=建築物外觀@反義字 interior\n\
exterminate@@@exterminate pests=消滅害蟲\n\
external@~ to N=在…之外:the body@@external factors=外在因素;external pressure=外來壓力\n\
externally@@@internally and externally=內部與外部\n\
extinct@@@become extinct=絕種;an extinct volcano=死火山;extinct species=絕種的物種\n\
extinction@in danger of ~=瀕臨絕種@@face extinction=面臨滅絕;be on the verge of extinction=瀕臨絕種;be driven to extinction=被迫絕種\n\
extinguisher@@@a fire extinguisher=滅火器\n\
extra@@@extra money=額外的錢;an extra charge=額外費用;extra credit=加分;go the extra mile=加倍努力\n\
extract@~ N from N=從…提取:oil, seeds@@vanilla extract=香草精\n\
extracurricular@@@extracurricular activities=課外活動\n\
extraordinarily@@@extraordinarily beautiful=非常美的\n\
extraordinary@@@an extraordinary talent=非凡的才能;an extraordinary experience=非凡的經驗\n\
extravagance@@@an unnecessary extravagance=不必要的奢侈\n\
extravaganza@@@a fashion extravaganza=時尚盛會\n\
extreme@in the ~=極度地@@extreme weather=極端天氣;extreme sports=極限運動;go to extremes=走極端\n\
extremely@@@extremely important=極為重要;extremely difficult=極困難;extremely popular=極受歡迎\n\
eye@~ for N=對…的鑑賞力:beauty;with the naked ~=用肉眼;in the ~s of sb.=在某人眼中@@make eye contact=眼神接觸;keep an eye on=留意、看著…;catch sb.'s eye=引起某人注意;turn a blind eye to=對…視而不見;see eye to eye=看法一致\n\
eyebrow@@@raise one's eyebrows=揚眉（驚訝或不滿）;pluck one's eyebrows=修眉\n\
eyeglass@@@a pair of eyeglasses=一副眼鏡@眼鏡用複數 eyeglasses\n\
eyelid@@@without batting an eyelid=面不改色;double eyelids=雙眼皮;heavy eyelids=眼皮沉重\n\
eyesight@@@have good eyesight=視力好;poor eyesight=視力差;lose one's eyesight=失明;an eyesight test=視力檢查\n\
eyesore@@@become an eyesore=變得礙眼\n\
eyewitness@~ to N=…的目擊者:the crime@@an eyewitness account=目擊者的說法\n\
fable@@@Aesop's Fables=伊索寓言\n\
fabric@~ of society=社會結構@@cotton fabric=棉布;natural fabrics=天然布料;a soft fabric=柔軟布料\n\
fabulous@@@a fabulous view=絕佳的景色;look fabulous=看起來美極了\n\
facade@behind the ~ of N=在…外表背後:happiness@@the building's facade=建築正面\n\
face@in the ~ of N=面對:danger, difficulties;~ to ~=面對面;~ up to N=勇敢面對:reality;be faced with N=面臨:a problem, a choice@@make a face=做鬼臉;face the fact=面對事實;lose face=丟臉;face the music=承擔後果;a long face=愁眉苦臉@「面臨」：face N＝be faced with N\n\
facial@@@facial expressions=臉部表情;facial recognition=臉部辨識;facial features=五官;get a facial=做臉\n\
facilitate@@@facilitate learning=促進學習;facilitate communication=促進溝通\n\
facility@~ for N=…的設施:sports;a ~ for N=…的天分:languages@@sports facilities=運動設施;public facilities=公共設施\n\
fact@in ~=事實上;~ about N=關於…的事實:whales@the ~ that S V=…的事實;the ~ is that S V=事實是…@as a matter of fact=事實上;face the fact=面對事實;fact and fiction=事實與虛構\n\
faction@@@rival factions=對立派系;a political faction=政治派系\n\
factor@~ for N=…的因素:success;~ in N=…的因素:success, the decision@@an important factor=重要因素;a key factor=關鍵因素;a risk factor=風險因素;take N into account as a factor=將…當因素考量\n\
factory@at a ~=在工廠;~ for N=…的工廠:toys@@a factory worker=工廠工人;factory-made=工廠製的\n\
factual@@@factual information=事實資訊;a factual error=事實錯誤\n\
faculty@~ of N=…的能力；學院:speech, Arts@@faculty members=教職員\n\
fad@~ for N=對…的一時狂熱:yo-yos@@a passing fad=一時流行;a fad diet=流行減肥法\n\
fade@~ away=逐漸消失;~ from N=從…淡去:memory, view@@fade into the background=退到幕後\n\
fahrenheit@@@degrees Fahrenheit=華氏…度\n\
fail@~ in N=在…失敗:business, the attempt;without ~=必定、每次都@~ to V=沒能做到@fail an exam=考試不及格;words fail me=我無言以對;never fail to V=總是會做…\n\
failure@~ of N=…的失敗、故障:the plan;~ in N=…的失敗:business@~ to V=沒有做到…@end in failure=以失敗收場;heart failure=心臟衰竭;fear of failure=害怕失敗;a complete failure=徹底失敗\n\
faint@~ from N=因…昏倒:hunger, the heat@@a faint smile=淡淡的微笑;a faint sound=微弱的聲音;feel faint=感到頭暈\n\
fair@~ to sb.=對某人公平:everyone@it is ~ to V=做…很公平@fair play=公平競爭;fair trade=公平貿易;to be fair=平心而論;a fair share=應得的一份\n\
fairly@@~ + adj./adv.=相當…@fairly easy=相當簡單;treat sb. fairly=公平對待某人\n\
fairy@@@a fairy tale=童話故事;the tooth fairy=牙仙子;a fairy godmother=神仙教母\n\
faith@~ in N=對…的信心、信仰:God, his ability@@have faith in=相信…;lose faith in=對…失去信心;in good faith=出於善意\n\
faithful@~ to N=忠於:his wife, the original@@a faithful friend=忠實的朋友\n\
faithfully@@@Yours faithfully=敬上（英式信末）;faithfully record=忠實記錄;serve faithfully=忠心服務\n\
fake@@@fake news=假新聞;a fake smile=假笑;a fake ID=假證件\n\
fall@~ into N=分成；陷入:three groups;~ in N=…的下降:price;~ in love with N=愛上:her, the city;~ down=跌倒;~ off N=從…掉下:the bike;~ behind N=落後:others;~ apart=散掉、崩潰;~ for N=愛上；上…的當:the trick@@fall asleep=睡著;fall ill=生病;fall short of=未達到…@三態 fall-fell-fallen；不及物\n\
false@@@a false alarm=虛驚;true or false=是非;false teeth=假牙;false information=不實資訊;make a false statement=說謊\n\
falsify@@@falsify records=偽造紀錄\n\
falter@@@one's voice falters=聲音顫抖\n\
fame@~ as N=身為…的名聲:a writer@@rise to fame=成名;win fame=贏得名聲;fame and fortune=名與利\n\
famed@~ for N=以…聞名:its beaches@@the famed singer=著名歌手\n\
familiar@~ with N=（人）熟悉…:the area, computers;~ to sb.=對某人來說很熟悉:me, many people@@look familiar=看起來眼熟;sound familiar=聽起來耳熟@人 be familiar with 物；物 be familiar to 人\n\
familiarity@~ with N=對…的熟悉:the area, computers@@familiarity breeds contempt=親暱生侮慢\n\
family@~ of N=一家…口:four;in the ~=在家族中@@a family member=家人;a family tree=族譜;family size=家庭人數;run in the family=家族遺傳;start a family=生兒育女;support one's family=養家;a single-parent family=單親家庭;the whole family=全家;a family of four=四口之家\n\
famine@@@suffer from famine=遭受饑荒;severe famine=嚴重饑荒\n\
famous@~ for N=因…有名:its food, his novels;~ as N=以…身分出名:a singer@@a famous brand=名牌;become famous=成名;world-famous=世界有名的@for 接原因／特色；as 接身分\n\
famously@@@famously say=說過一句名言\n\
fan@~ of N=…的迷:baseball, the singer@@a big fan of=…的忠實粉絲;an electric fan=電風扇;turn on the fan=開電風扇\n\
fanatic@@@a football fanatic=足球迷;a religious fanatic=宗教狂熱者\n\
fancy@@~ Ving=想做@take a fancy to=喜歡上…;a fancy restaurant=高級餐廳\n\
fantasize@~ about N/Ving=幻想:winning the lottery\n\
fantastic@@@a fantastic idea=很棒的主意;look fantastic=看起來很棒\n\
fantasy@~ about N=對…的幻想:being rich@@live in a fantasy world=活在幻想中;a fantasy novel=奇幻小說\n\
far@~ from N=遠離；一點也不:school, perfect;as ~ as=就…；遠到…;by ~=（最高級前）顯然;so ~=到目前為止@~ from Ving=絕不是…@far away=遙遠;as far as I know=據我所知;go too far=太過分;far better=好得多@so far 常配現在完成式\n\
faraway@@@a faraway land=遙遠的地方;a faraway look=恍神的表情\n\
fare@@@bus fare=公車票價;a taxi fare=計程車費@fare 車資；fee 手續費、學費；fine 罰款\n\
farewell@~ to N=向…告別:friends@@a farewell party=歡送會;bid farewell to=向…道別\n\
farm@on a ~=在農場上@@a farm animal=農場動物;farm products=農產品;organic farming=有機農業\n\
farmer@@@a rice farmer=稻農;a farmers' market=農夫市集;a dairy farmer=酪農\n\
farmhouse@@@an old farmhouse=老農舍\n\
farmland@@@rich farmland=肥沃的農地;acres of farmland=大片農地@不可數\n\
farther@~ than N=比…更遠:the station@@farther away=更遠@farther 距離更遠；further 程度更進一步\n\
fascinate@be fascinated by N=對…著迷:the stars, magic;be fascinated with N=迷上:history@@a fascinating story=迷人的故事@人用 fascinated，事物用 fascinating\n\
fascinating@@it is ~ to V=做…很有趣@a fascinating story=迷人的故事;find N fascinating=覺得…很有趣\n\
fascination@~ with N=對…的著迷:trains;~ for sb.=對某人的吸引力:children\n\
fashion@in ~=流行中;out of ~=退流行;in a … ~=以…的方式:similar@@fashion design=時裝設計;come into fashion=開始流行;a fashion show=時裝秀;old-fashioned=過時的\n\
fashionable@~ among N=在…之間流行:teenagers@it is ~ to V=做…很流行@fashionable clothes=時髦的衣服\n\
fast@@@fast asleep=熟睡;fast food=速食;as fast as possible=盡快;hold fast to=緊抓、堅守…\n\
fasten@~ N to N=把…繫在:the rope, the tree@@fasten your seat belt=繫好安全帶@t 不發音\n\
fat@@@low-fat milk=低脂牛奶;get fat=變胖;body fat=體脂肪;lose fat=減脂;saturated fat=飽和脂肪\n\
fatal@~ to N=對…致命:humans, his career@@a fatal accident=致命事故;a fatal disease=不治之症;a fatal mistake=致命的錯誤\n\
fate@@@decide one's fate=決定命運;suffer the same fate=遭遇同樣的命運\n\
fateful@@@a fateful day=決定命運的一天\n\
father@~ of N=…之父:modern science@@a father of two=兩個孩子的爸;Father's Day=父親節;like father, like son=有其父必有其子\n\
fatigue@@@suffer from fatigue=疲勞;muscle fatigue=肌肉疲勞\n\
fatty@@@fatty food=高脂食物\n\
faucet@@@turn on the faucet=開水龍頭;turn off the faucet=關水龍頭;a leaky faucet=漏水的水龍頭\n\
fault@at ~=有錯、該負責;~ of sb.=某人的錯@@find fault with=挑剔…;it's my fault=是我的錯;to a fault=過度地\n\
faulty@@@faulty equipment=故障的設備;faulty reasoning=錯誤的推理\n\
favor@in ~ of N=贊成、支持:the plan;in sb.'s ~=對某人有利;~ A over B=偏愛 A 勝過 B:one child@@do sb. a favor=幫某人一個忙;ask sb. a favor=請某人幫忙;return a favor=回報恩惠;out of favor=失寵\n\
favorable@~ to N=對…有利、贊成:the plan;~ for N=適合…:growth@@a favorable impression=好印象;favorable weather=好天氣\n\
favorably@~ on N=對…有好評:the plan;compare ~ with N=比…毫不遜色:others@@respond favorably=反應良好\n\
favorite@~ with sb.=深受…喜愛:children;~ of sb.=某人最愛的:mine@@one's favorite food=最愛的食物;play favorites=偏心@本身已是「最喜歡」，不加 most\n\
fax@by ~=用傳真@~ sb. N=把…傳真給某人@a fax machine=傳真機;send a fax=發傳真\n\
fear@~ of N/Ving=對…的恐懼:heights, failure, being alone;for ~ of N/Ving=因為怕:waking him;in ~=恐懼地;~ for N=為…擔心:his life@~ that S V=擔心…;for ~ that S (should) V=唯恐…@overcome one's fear=克服恐懼;conquer fear=戰勝恐懼;have a fear of=害怕…\n\
fearful@~ of N/Ving=害怕:the dark, making mistakes@~ that S V=擔心…\n\
fearless@@@a fearless leader=無畏的領袖\n\
feasibility@~ of N=…的可行性:the plan@@a feasibility study=可行性研究\n\
feasible@@it is ~ to V=做…可行@a feasible plan=可行的計畫\n\
feast@~ on N=盡情吃:seafood@@a wedding feast=喜宴;a feast for the eyes=視覺饗宴\n\
feat@@@no easy feat=不容易的事;an engineering feat=工程壯舉;a remarkable feat=了不起的成就\n\
feather@@@as light as a feather=輕如鴻毛;birds of a feather=物以類聚的人;a feather in one's cap=值得驕傲的事\n\
feature@~ of N=…的特色:the phone, the city;~ in N=在…中擔任要角:the movie@@a special feature=特色;facial features=五官;a key feature=主要特徵\n\
february@in February=在2月;on February N=在2月某日:3, 10@@early February=2月初;late February=2月底@有日期用 on，只有月份用 in\n\
federal@@@the federal government=聯邦政府;federal law=聯邦法律\n\
fee@~ for N=…的費用:the service, parking@@an entrance fee=入場費;tuition fees=學費;charge a fee=收費;a membership fee=會員費\n\
feeble@@@a feeble excuse=薄弱的藉口;a feeble voice=微弱的聲音\n\
feed@~ on N=以…為食:grass, insects;~ N to N=拿…餵:the dog;~ sb. with N=用…餵:milk;be fed up with N=受夠了:the noise, his excuses@@feed a family=養家;feed the baby=餵寶寶@三態 feed-fed-fed\n\
feedback@~ on N=對…的回饋意見:his essay;~ from N=來自…的回饋:customers@@give feedback=給回饋;positive feedback=正面回饋@不可數\n\
feeder@@@a bird feeder=餵鳥器;a picky feeder=挑食的動物\n\
feel@~ like Ving=想要做:crying, eating out;~ for sb.=同情某人:the poor@~ adj.=感覺…;~ that S V=覺得…;~ sb. V/Ving=感覺到…@feel pain=感到疼痛;feel free to V=儘管做…;feel sorry for=為…感到難過;feel at home=感到自在;feel at ease=感到放鬆\n\
feeling@~ of N=…的感覺:happiness, loss;~s for sb.=對某人的感情:her;~ about N=對…的感受:the change@have a ~ that S V=有種感覺…@express one's feelings=表達感受;hurt sb.'s feelings=傷某人的心;mixed feelings=複雜的心情;hide one's feelings=隱藏感受\n\
fellow@@@fellow students=同學;fellow citizens=同胞;a fellow worker=同事;a nice fellow=好傢伙\n\
female@@@a female lion=母獅;female students=女學生;the female of the species=這物種的雌性\n\
feminine@@@feminine beauty=女性美;a feminine voice=女性化的嗓音;feminine qualities=女性特質\n\
feminist@@@the feminist movement=女權運動;feminist ideas=女性主義思想\n\
fence@@@sit on the fence=保持中立;a wooden fence=木柵欄;build a fence=築圍籬\n\
ferment@@@fermented food=發酵食品;fermented tofu=豆腐乳;ferment into=發酵成\n\
fermentation@@@natural fermentation=自然發酵\n\
ferry@by ~=搭渡輪@@take a ferry=搭渡輪;a ferry terminal=渡輪碼頭\n\
fertile@@@fertile soil=肥沃的土壤;a fertile imagination=豐富的想像力\n\
fertility@@@the fertility rate=生育率;soil fertility=土壤肥沃度\n\
fertilize@@@fertilize the soil=給土壤施肥;a fertilized egg=受精卵\n\
fertilizer@@@chemical fertilizer=化學肥料\n\
festival@@@a film festival=影展;the Dragon Boat Festival=端午節;the Moon Festival=中秋節;the Lantern Festival=元宵節;a music festival=音樂節;celebrate a festival=慶祝節日\n\
festive@@@a festive atmosphere=節慶氣氛;the festive season=節慶期間\n\
fetch@~ N from N=從…拿來:water, the well;~ sb. N=幫某人拿來:a chair\n\
fetus@@@a developing fetus=發育中的胎兒\n\
feudal@@@the feudal system=封建制度;feudal society=封建社會\n\
fever@@@have a fever=發燒;run a fever=發燒;a high fever=高燒;dengue fever=登革熱\n\
few@a ~ of N=幾個…:them;in the past ~ N=過去幾…:years@@a few people=幾個人;a few minutes=幾分鐘;quite a few=相當多;the last few days=最近幾天@接可數複數；不可數用 a little／little\n\
fiancé@@@one's fiancé=某人的未婚夫@未婚妻 fiancée\n\
fiber@@@high-fiber food=高纖食物;dietary fiber=膳食纖維\n\
fiction@@@science fiction=科幻小說;fact and fiction=真實與虛構@不可數；一本小說是 a novel\n\
fictional@@@a fictional character=虛構人物\n\
fidelity@~ to N=對…的忠誠:his wife, the truth@@high fidelity=高傳真\n\
field@in the ~=在田裡、實地;in the ~ of N=在…領域:medicine@@a field trip=校外教學;a football field=足球場;field work=田野調查\n\
fierce@@@fierce competition=激烈的競爭;a fierce battle=激烈的戰鬥\n\
fiery@@@a fiery temper=火爆脾氣;fiery red=火紅色;a fiery speech=激昂的演說\n\
fight@~ for N=為…奮鬥:freedom, their rights;~ with sb.=與某人打架:his brother;~ against N=對抗:cancer, crime;~ over N=為…爭吵:money;~ off N=擊退:a cold@~ to V=努力做@have a fight=打架、吵架;fight back=反擊@三態 fight-fought-fought\n\
fighter@@@a fire fighter=消防員;a fighter jet=戰鬥機;a freedom fighter=自由鬥士\n\
figure@~ out N=想出、理解:the answer, a way;~ in N=…中的人物:history@~ that S V=認為…;~ out how to V=弄懂如何…@a public figure=公眾人物;a historical figure=歷史人物;have a good figure=身材好;sales figures=銷售數字\n\
file@on ~=存檔;~ for N=申請、訴請:divorce@@save a file=存檔;open a file=開啟檔案;file a lawsuit=提告;file a complaint=提出申訴\n\
fill@~ N with N=用…裝滿:water, joy;~ out N=填寫（表格）:a form;be filled with N=充滿:tears, hope;~ in N=填寫:the blanks;~ up=裝滿、加滿@@fill a role=擔任角色;fill the gap=填補空缺@fill with，full of\n\
film@on ~=拍成影片;~ about N=關於…的電影:war@~ N=拍攝…@a film festival=影展;make a film=拍電影;a film director=電影導演;a horror film=恐怖片\n\
filmmaker@@@an independent filmmaker=獨立製片人;a documentary filmmaker=紀錄片導演\n\
filter@~ N out=濾掉;~ through N=透過…滲入:the curtains@@filter water=過濾水\n\
fin@@@a shark's fin=鯊魚鰭;shark fin soup=魚翅湯;a tail fin=尾鰭\n\
final@@@the final exam=期末考;the final decision=最後決定;final score=最終比數\n\
finally@@@finally decide=終於決定;and finally=最後@放在句首或一般動詞前\n\
finance@~ N with N=用…資助:a loan@@personal finance=個人理財;finance a project=資助計畫\n\
financial@@@financial support=經濟支援;a financial crisis=金融危機;financial problems=財務問題\n\
financially@@@financially independent=經濟獨立的;financially secure=財務穩定的\n\
find@~ sth. in N=在…找到:the drawer, nature;~ out N=查出、發現:the truth, the reason;~ N for sb.=替某人找到:me@~ it adj. to V=覺得做…很;~ sb. Ving=發現某人正在做;~ that S V=發現…@find one's way=找到路;find a job=找到工作;find fault with=挑剔…;lost and found=失物招領;find a solution=找到解決辦法@三態 find-found-found\n\
fine@~ for N/Ving=…的罰款:speeding, littering;~ sb. for N=因…罰某人錢:parking here@@pay a fine=繳罰款;fine art=美術;the fine print=附加細則;a heavy fine=重罰\n\
finery@in one's ~=穿著華服@@wedding finery=婚禮華服\n\
finger@@@cross one's fingers=祈求好運;point a finger at=指責…;not lift a finger=袖手旁觀;the index finger=食指;finger food=手拿的小點心\n\
fingernail@@@bite one's fingernails=咬指甲\n\
finish@~ with N=用完、結束:the book@~ Ving=做完@finish one's homework=寫完作業;from start to finish=自始至終;finish line=終點線@後面接 Ving，不接 to V\n\
finite@@@finite resources=有限的資源;a finite number of=有限數量的\n\
fire@on ~=著火;~ sb. from N=把某人從…解雇:his job;~ at N=向…開火:the enemy@@a fire ant=火蟻;catch fire=著火;set fire to=放火燒…;put out a fire=滅火;make a fire=生火;be fired=被解雇;play with fire=玩火\n\
firecracker@@@set off firecrackers=放鞭炮;a string of firecrackers=一串鞭炮\n\
firefly@@@catch fireflies=抓螢火蟲\n\
fireman@@@brave firemen=勇敢的消防員@較中性的說法是 firefighter\n\
fireplace@@@sit by the fireplace=坐在壁爐邊;an open fireplace=開放式壁爐\n\
fireproof@@@a fireproof door=防火門;fireproof material=防火材料\n\
firewood@@@collect firewood=撿柴;chop firewood=劈柴@不可數\n\
firework@@@set off fireworks=放煙火;a fireworks display=煙火表演@常用複數\n\
firm@~ with sb.=對某人嚴格:children;~ in N=對…堅定:his beliefs@@a firm belief=堅定的信念;stand firm=堅定不移;a law firm=律師事務所\n\
firmly@@@firmly believe=堅信;hold firmly=緊握;firmly established=穩固建立的\n\
first@at ~=起初;for the ~ time=第一次;~ of all=首先@the ~ to V=第一個做…的人@in the first place=首先、當初;win first prize=得到首獎;at first sight=一見（鍾情）;first come, first served=先到先得;first aid=急救;the first step=第一步@at first（起初，後來變了）≠ first（首先）\n\
firstly@@@firstly ... secondly=第一…第二\n\
fiscal@@@the fiscal year=會計年度;fiscal policy=財政政策\n\
fish@~ for N=釣；探求:compliments@@go fishing=去釣魚;a big fish in a small pond=小池塘裡的大魚;catch fish=捕魚;like a fish out of water=格格不入@「魚」單複數常同形\n\
fisherman@@@a local fisherman=當地漁民;a fisherman's boat=漁夫的船\n\
fishery@@@the fishery industry=漁業;offshore fisheries=近海漁業\n\
fist@@@clench one's fists=握緊拳頭;an iron fist=鐵腕;shake one's fist=揮拳頭\n\
fit@~ for N=適合:the job, a king;~ in with N=融入:the group;~ into N=裝得進、融入:the box, the team@be ~ to V=適合做@keep fit=保持健康;fit like a glove=非常合身;fit in=融入\n\
fitness@~ for N=對…的適任:the job@@physical fitness=體能;a fitness center=健身中心\n\
fix@~ on N=決定；注視:a date, the screen;~ N to N=把…固定在:the wall;~ up=修理、安排@@fix a problem=解決問題;fix a date=定日期;a fixed price=固定價格\n\
fixture@@@light fixtures=燈具;a permanent fixture=固定成員（設備）\n\
flag@~ N down=揮手攔下:a taxi@@the national flag=國旗;raise the flag=升旗;a red flag=警訊\n\
flake@~ off=剝落@@snow flakes=雪花;corn flakes=玉米片;flakes of paint=剝落的油漆\n\
flame@in ~s=著火:the house is@@burst into flames=突然起火;an old flame=舊情人\n\
flammable@@@flammable materials=易燃物\n\
flash@in a ~=一瞬間;~ through N=閃過:his mind@@a flash of lightning=一道閃電;a flash flood=暴洪\n\
flashlight@@@turn on a flashlight=打開手電筒\n\
flat@@@a flat tire=爆胎;fall flat=失敗、沒效果;a flat screen=平面螢幕\n\
flatter@~ sb. into Ving=奉承某人去:agreeing@be flattered that S V=因…感到榮幸@flatter oneself=自以為是;I'm flattered=我受寵若驚\n\
flavor@~ of N=…的味道:garlic, mint;~ N with N=用…調味:herbs@@add flavor to=替…增添風味;artificial flavors=人工香料\n\
flaw@~ in N=…的缺點:the plan, his character@@a fatal flaw=致命缺陷;a design flaw=設計缺陷\n\
flea@@@a flea market=跳蚤市場;flea bites=跳蚤咬痕\n\
flee@~ from N=逃離:war, the fire;~ to N=逃到:another country@@flee the country=逃離國家;flee one's home=逃離家園@三態 flee-fled-fled\n\
fleet@~ of N=一隊…:ships, trucks@@a fishing fleet=漁船隊;a naval fleet=海軍艦隊\n\
flesh@in the ~=親自、本人:see him@@flesh and blood=血肉之軀、親骨肉\n\
flexibility@~ in N=在…的彈性:working hours@have the flexibility to V=有彈性做@improve flexibility=增進柔軟度\n\
flexible@~ about N=對…有彈性:the time;~ in N=在…上有彈性:his approach@@flexible working hours=彈性工時;a flexible schedule=彈性的行程\n\
flexibly@@@work flexibly=彈性工作\n\
flick@~ through N=快速翻閱:a magazine@@flick a switch=按開關\n\
flicker@@@a flickering light=閃爍的光;a flicker of hope=一線希望\n\
flight@~ to N=飛往…的班機:Tokyo;~ from A to B=從 A 到 B 的航班;in ~=飛行中;take ~=起飛、逃走@@a domestic flight=國內班機;book a flight=訂機票;a direct flight=直飛班機;miss a flight=錯過班機;a flight attendant=空服員;flight delay=班機延誤\n\
fling@~ N at N=把…扔向@@fling open the door=猛然打開門;have a fling=縱情一番\n\
flip@~ through N=快速翻閱:a magazine;~ over N=翻面:the pancake@@flip a coin=擲硬幣;the flip side=另一面\n\
float@~ on N=漂浮在:the water;~ in N=飄在:the air@@float away=漂走\n\
flock@~ to N=蜂擁前往:the beach;a ~ of N=一群（鳥、羊）:birds, sheep\n\
flood@~ into N=大量湧入:the city, the market;be flooded with N=充滿、湧進:calls, tourists@@a flash flood=暴洪;a flood of tears=淚如雨下\n\
floor@on the ~=在地板上;on the … ~=在…樓:second@@the ground floor=一樓;mop the floor=拖地;the top floor=頂樓\n\
flop@@@a box office flop=票房慘敗;a complete flop=徹底失敗\n\
floral@@@a floral pattern=花卉圖案\n\
flour@@@wheat flour=麵粉;a bag of flour=一袋麵粉;rice flour=米粉（粉狀）@與 flower 同音\n\
flourish@~ in N=在…興盛、茂盛:the Tang dynasty, warm weather\n\
flow@~ into N=流入:the sea;~ of N=…的流動:traffic, information;~ from N=來自:the mountain@@go with the flow=順其自然;blood flow=血液流動\n\
flower@@@grow flowers=種花;pick flowers=摘花;water the flowers=澆花;a bunch of flowers=一束花\n\
flowery@@@a flowery dress=花洋裝;flowery language=華麗的辭藻\n\
flu@~ from N=…引起的流感;with the ~=得流感@@have the flu=得流感;catch the flu=得流感;a flu shot=流感疫苗;bird flu=禽流感\n\
fluency@~ in N=…的流利:English@@speak with fluency=說得流利\n\
fluent@~ in N=…流利:English, three languages@@speak fluent English=說流利的英文\n\
fluid@@@drink plenty of fluids=多喝流質;body fluids=體液\n\
flunk@~ out of N=被…退學:college@@flunk a test=考試不及格\n\
flush@~ with N=因…臉紅:anger, embarrassment@@flush the toilet=沖馬桶\n\
flute@@@play the flute=吹長笛;a flute player=長笛手\n\
flutter@@@flutter in the wind=隨風飄揚\n\
fly@~ to N=飛往:Tokyo;~ by=（時間）飛逝;~ into N=飛進；勃然大怒:a rage;~ over N=飛越:the city@@time flies=時光飛逝;fly a kite=放風箏;let one's imagination fly=發揮想像;fly high=飛得高@三態 fly-flew-flown\n\
foam@@@shaving foam=刮鬍泡;foam rubber=泡棉;foam at the mouth=口吐白沫；大怒\n\
focal@@@the focal point=焦點\n\
focus@~ on N/Ving=專注於、把焦點放在:studying, the problem;~ N on N=把…集中在:attention, efforts;in ~=清晰的;out of ~=模糊的@@lose focus=失去專注;the focus of attention=注意的焦點;stay focused=保持專注\n\
foe@@@friend or foe=是敵是友;a bitter foe=死敵\n\
fog@in the ~=在霧中@@thick fog=濃霧;dense fog=濃霧;brain fog=腦霧\n\
foggy@@@a foggy morning=起霧的早晨;not have the foggiest idea=完全不知道\n\
fold@~ N in half=對摺;~ up=摺起來@@fold one's arms=雙手抱胸;fold clothes=摺衣服\n\
folk@@@a folk tale=民間故事;folk medicine=民俗醫療;a folk singer=民謠歌手;folk music=民俗音樂\n\
folklore@@@Chinese folklore=中國民間傳說;local folklore=地方傳說;in folklore=在民間傳說中@不可數\n\
follow@~ in N=追隨:his father's footsteps;~ up on N=追蹤後續:the case@it ~s that S V=由此可見…@follow the rules=遵守規則;follow sb.'s advice=聽從建議;as follows=如下;the following day=隔天\n\
follower@~ of N=…的追隨者:Buddha@@gain followers=增加追蹤者\n\
following@the ~ of N=跟隨…之後的:these reasons@@the following day=隔天;as in the following=如下;which of the following=下列何者\n\
fond@~ of N/Ving=喜歡:music, cooking@@fond memories=美好的回憶\n\
food@~ for N=…的食物:thought@@a food source=食物來源;a food chain=食物鏈;health food=健康食品;food prices=食物價格;a food crisis=糧食危機;fast food=速食;food poisoning=食物中毒;food safety=食品安全;junk food=垃圾食物\n\
fool@~ sb. into Ving=騙某人去做:buying it;~ around=鬼混@be a fool to V=做…真傻@make a fool of=愚弄…;April Fools' Day=愚人節\n\
foolish@@it is ~ of sb. to V=某人做…很傻@a foolish mistake=愚蠢的錯誤\n\
foolishness@@@an act of foolishness=愚蠢的行為\n\
foot@on ~=步行@@set foot in=踏進…;put one's foot in one's mouth=說錯話;stand on one's own feet=獨立;get cold feet=臨陣退縮\n\
football@@@play football=踢足球、打美式足球;a football match=足球賽;a football team=足球隊\n\
footpath@@@a mountain footpath=山間小徑\n\
footprint@@@a carbon footprint=碳足跡;leave footprints=留下腳印\n\
footstep@@@follow in sb.'s footsteps=步某人後塵;hear footsteps=聽到腳步聲\n\
footwear@@@sports footwear=運動鞋類;waterproof footwear=防水鞋@不可數\n\
for@~ N=為了；給；達（一段時間）:you, dinner, three years@~ sb. to V=對某人來說做@for example=例如;for free=免費;for sale=出售;for good=永遠;for sure=確定;what for=為什麼;look for=尋找;ask for=要求@for＋一段時間；since＋起點\n\
forbid@~ sb. from Ving=禁止某人做:entering@~ sb. to V=禁止某人做@strictly forbidden=嚴格禁止;God forbid=但願不會@三態 forbid-forbade-forbidden\n\
force@~ from N=來自…的力量:the wind;by ~=以武力;~ sb. into N/Ving=強迫某人:marriage, leaving;in ~=有效的；大批地@~ sb. to V=強迫某人做;be ~d to V=被迫做@the work force=勞動力;the air force=空軍;a driving force=推動力;come into force=生效;force a smile=強顏歡笑\n\
forceful@@@a forceful speech=強而有力的演說\n\
forecast@~ for N=…的預測:tomorrow, the economy@~ that S V=預測…@the weather forecast=天氣預報@三態 forecast-forecast-forecast\n\
forehead@on one's ~=在額頭上@@wipe one's forehead=擦額頭\n\
foreign@~ to N=對…陌生:me, his nature@@a foreign language=外語;foreign countries=外國;foreign affairs=外交事務\n\
foreigner@@@a foreigner in=在…的外國人;help foreigners=幫助外國人\n\
forensic@@@forensic evidence=鑑識證據;forensic science=法醫學\n\
foresee@@foresee that S V=預見…@foresee the future=預見未來;foresee problems=預見問題\n\
forest@in the ~=在森林裡@@a tropical rainforest=熱帶雨林;a forest fire=森林大火;not see the forest for the trees=見樹不見林;forest park=森林公園\n\
forever@@@last forever=永遠持續;take forever=花好久的時間;change N forever=永遠改變\n\
forge@~ N with N=與…建立:ties, neighbors;~ ahead=穩步前進@@forge a signature=偽造簽名;forge a relationship=建立關係\n\
forget@~ about N=忘記:the past, it@~ to V=忘了去做;~ Ving=忘了做過;~ that S V=忘了…@don't forget to V=別忘了做…;forgive and forget=不計前嫌;never forget Ving=永遠忘不了做過…@forget to V 還沒做；forget Ving 做過卻忘了\n\
forgetful@~ of N=忘記:her duties@@become forgetful=變得健忘\n\
forgive@~ sb. for N/Ving=原諒某人:his mistake, lying@@forgive and forget=既往不咎@三態 forgive-forgave-forgiven\n\
forgiveness@~ for N=對…的原諒:his mistakes@@ask for forgiveness=請求原諒\n\
fork@@@a knife and fork=刀叉;a fork in the road=岔路\n\
form@~ of N=…的形式:art, energy;in the ~ of N=以…的形式:a letter, gas@@take form=成形;fill out a form=填表;form a habit=養成習慣;an application form=申請表\n\
formal@@@a formal occasion=正式場合;formal education=正規教育;formal dress=正式服裝\n\
formality@@@a mere formality=只是形式\n\
formally@@@formally announce=正式宣布;formally dressed=穿著正式的\n\
format@in … ~=以…格式:digital, PDF@@file format=檔案格式\n\
formation@~ of N=…的形成:clouds, habits@@in formation=列隊\n\
former@@@the former president=前總統;the former … the latter=前者…後者\n\
formerly@@@formerly known as=舊名為\n\
formidable@@@a formidable opponent=難對付的對手;a formidable task=艱鉅的任務\n\
formula@~ for N=…的方法、公式:success@@a math formula=數學公式;baby formula=嬰兒奶粉\n\
formulate@@@formulate a plan=擬定計畫;formulate a policy=制定政策\n\
forsake@@@forsake one's family=拋棄家人;be forsaken by=被…遺棄@三態 forsake-forsook-forsaken\n\
fort@@@hold the fort=代為看管;an old fort=古堡壘;Fort San Domingo=紅毛城\n\
forth@@@back and forth=來回;and so forth=等等;set forth=提出；啟程;bring forth=產生\n\
forthcoming@@@the forthcoming election=即將到來的選舉\n\
fortify@~ N with N=在…中添加:milk, vitamin D;~ N against N=強化…以抵抗:the city, attack\n\
fortress@@@an ancient fortress=古堡壘\n\
fortunate@~ in N/Ving=在…很幸運:having you@be ~ to V=很幸運能做;it is ~ that S V=…很幸運@the less fortunate=弱勢者\n\
fortunately@~ for sb.=對某人來說幸運的是:me@@but fortunately=但幸好\n\
fortune@@@a fortune cookie=幸運籤餅;make a fortune=發財;cost a fortune=花一大筆錢;tell sb.'s fortune=幫某人算命;good fortune=好運\n\
forum@~ for N=…的平臺:discussion, ideas@@an online forum=網路論壇;hold a forum=舉辦論壇;a public forum=公開論壇\n\
forward@look ~ to N/Ving=期待:the trip, seeing you@@move forward=前進;step forward=挺身而出;bring forward=提前、提出;put forward=提出@look forward to 的 to 是介係詞，接 Ving\n\
fossil@@@fossil fuels=化石燃料;a dinosaur fossil=恐龍化石;fossil records=化石紀錄\n\
foster@@@foster creativity=培養創造力;a foster child=寄養兒童;foster parents=寄養父母\n\
foul@@@a foul smell=惡臭;foul language=髒話;commit a foul=犯規\n\
found@be founded in N=創立於:1950;be founded by N=由…創立:his father;be founded on N=建立在…上:trust@@found a company=創立公司@創立 found-founded-founded；找到 find-found-found\n\
foundation@~ for N=…的基礎:success;~ of N=…的基礎:democracy@@lay the foundation for=為…打下基礎;a solid foundation=穩固的基礎;without foundation=毫無根據\n\
founder@~ of N=…的創辦人:the company, the school@@a co-founder=共同創辦人\n\
fountain@@@a drinking fountain=飲水機;a fountain pen=鋼筆;the fountain of youth=青春之泉\n\
fowl@@@water fowl=水鳥;neither fish nor fowl=不倫不類;wild fowl=野禽\n\
fox@@@as sly as a fox=像狐狸一樣狡猾;a red fox=赤狐\n\
fraction@a ~ of N=一小部分的:the cost, a second\n\
fracture@@@a bone fracture=骨折\n\
fragile@@@a fragile vase=易碎的花瓶;fragile health=虛弱的身體\n\
fragment@~ of N=…的碎片:glass, pottery\n\
fragrance@~ of N=…的香味:flowers\n\
fragrant@~ with N=散發…香味:flowers\n\
frame@@@a picture frame=相框;a time frame=時間範圍;frame of mind=心情、心境\n\
framework@~ for N=…的架構:the plan@@a legal framework=法律架構\n\
franchise@@@a fast-food franchise=速食加盟店;run a franchise=經營加盟店;a film franchise=系列電影\n\
frank@~ with sb.=對某人坦白:me;~ about N=對…坦白:his problems@to be ~=老實說\n\
frankly@@@frankly speaking=坦白說;to put it frankly=坦白說\n\
frantic@~ with N=因…發狂:worry@@a frantic search=瘋狂尋找;a frantic rush=手忙腳亂\n\
frantically@@@search frantically=瘋狂尋找;wave frantically=拼命揮手\n\
fraud@@@commit fraud=詐騙;credit card fraud=信用卡詐騙\n\
freak@~ out=嚇壞、抓狂@@a computer freak=電腦狂;a freak accident=離奇意外;a control freak=控制狂\n\
free@~ from N=沒有、免於:pain, worry;~ of N=免除、沒有:charge, tax;for ~=免費;set N ~=釋放@be ~ to V=可以自由做@feel free to V=儘管做…;free time=空閒時間;a free gift=贈品;smoke-free=禁菸的;duty-free=免稅\n\
freedom@~ of N=…的自由:speech, choice;~ from N=免於…的自由:fear, hunger@~ to V=做…的自由@freedom of speech=言論自由;fight for freedom=為自由奮戰;enjoy freedom=享有自由\n\
freelance@@@a freelance writer=自由作家;work freelance=接案工作\n\
freely@@@speak freely=暢所欲言;move freely=自由行動\n\
freeway@on the ~=在高速公路上@@a freeway exit=高速公路出口;the Sun Yat-sen Freeway=中山高速公路\n\
freeze@~ to N=凍到…:death@@freeze up=僵住;freeze food=冷凍食物@三態 freeze-froze-frozen\n\
freezer@in the ~=在冷凍庫@@a freezer bag=冷凍袋\n\
freight@@@a freight train=貨運列車;air freight=空運;freight charges=運費\n\
frequency@~ of N=…的頻率:accidents@@high frequency=高頻率;with increasing frequency=越來越頻繁\n\
frequent@@@a frequent visitor=常客;frequent use=頻繁使用;make frequent mistakes=常犯錯\n\
frequently@@@frequently asked questions=常見問題;more frequently=更頻繁地\n\
fresh@~ from N=剛從…來的:the oven@@fresh water=淡水;fresh air=新鮮空氣;fresh fruit=新鮮水果;a fresh start=全新的開始\n\
freshly@@@freshly baked=剛出爐的;freshly squeezed=現榨的;freshly made=現做的\n\
freshman@@@a college freshman=大一新生;freshman year=大一;a high school freshman=高一生\n\
freshness@@@keep its freshness=保持新鮮;the freshness of=…的新鮮度\n\
freshwater@@@freshwater fish=淡水魚;a freshwater lake=淡水湖\n\
friction@~ between A and B=A、B 間的摩擦:the two sides@@cause friction=造成摩擦\n\
friday@on Friday=在星期五;on Friday N=在星期五…:morning, night@@every Friday=每個星期五;next Friday=下星期五@next、last、every 前面不加 on\n\
friend@~s with sb.=和某人是朋友:him@@make friends with=和…交朋友;a close friend=好友;a friend of mine=我的一個朋友;a friend in need is a friend indeed=患難見真情\n\
friendliness@@@the friendliness of=…的友善\n\
friendly@~ to sb.=對某人友善:everyone, visitors;~ with sb.=與某人友好:his neighbors@it is ~ of sb. to V=某人做…很友善@environmentally friendly=環保的;user-friendly=容易使用的;a friendly atmosphere=友善的氣氛\n\
friendship@~ with sb.=和某人的友誼:her;~ between A and B=A、B 間的友誼:the two girls@@build a friendship=建立友誼;a lifelong friendship=一生的友誼\n\
fries@@@French fries=薯條;a burger and fries=漢堡薯條;large fries=大薯\n\
fright@@@stage fright=怯場;give sb. a fright=嚇某人一跳;take fright=受驚\n\
frighten@be frightened of N=害怕:spiders;be frightened by N=被…嚇到:the noise@be ~ed to V=不敢做@frighten sb. away=把某人嚇跑@人用 frightened，事物用 frightening\n\
frightened@~ of N/Ving=害怕:the dark, being alone@be ~ to V=害怕做@a frightened child=受驚的孩子\n\
fro@to and ~=來回地\n\
frog@@@a tree frog=樹蛙;have a frog in one's throat=喉嚨沙啞\n\
from@~ N=從、來自:Taiwan, the box;~ A to B=從 A 到 B:Monday, Friday@@from now on=從現在開始;from time to time=偶爾;different from=與…不同;suffer from=受…之苦;far from=一點也不;keep sb. from Ving=阻止某人做\n\
front@in ~ of N=在…前面（外面）:the building, others;in the ~ of N=在…（內部）前方:the car@@the front door=前門;the front page=頭版;up front=預先\n\
frontier@on the ~ of N=在…的邊界、尖端:science\n\
frost@@@Jack Frost=嚴寒;frost bite=凍傷;a heavy frost=濃霜;frosted glass=毛玻璃\n\
frown@~ at sb.=對某人皺眉:him;~ on N=不贊成:smoking, cheating@@be frowned upon=不被贊同\n\
frugal@~ with N=對…很節儉:money@@a frugal life=節儉的生活;a frugal meal=簡單的一餐\n\
fruit@~ of N=…的成果:his labor@@fresh fruit=新鮮水果;bear fruit=有成果;fruits and vegetables=蔬果;tropical fruit=熱帶水果\n\
fruitful@@@a fruitful discussion=有成果的討論\n\
frustrate@be frustrated with N=對…感到挫折:his progress;be frustrated by N=因…感到挫折:failure;be frustrated at N=對…沮喪:the delay@@feel frustrated=感到挫折@人用 frustrated，事物用 frustrating\n\
frustration@~ with N=對…的挫折感:the system;in ~=挫折地@@vent one's frustration=發洩挫折感\n\
fry@@@fried rice=炒飯;fried chicken=炸雞;stir-fry=快炒;a frying pan=平底鍋;deep-fry=油炸;small fry=小人物\n\
fuel@~ for N=…的燃料:cars@@fossil fuel=化石燃料;fuel sb.'s anger=激怒某人;save fuel=節省燃料\n\
fugitive@~ from N=逃避…的人:justice@@a wanted fugitive=通緝犯\n\
fulfill@@@fulfill one's dream=實現夢想;fulfill a promise=履行承諾;fulfill one's potential=發揮潛力;feel fulfilled=感到充實\n\
fulfillment@@@a sense of fulfillment=成就感;find fulfillment in=在…得到滿足\n\
full@~ of N=充滿:people, energy, hope;in ~=全部地@@a full moon=滿月;make full use of=充分利用…;full-time=全職的;live life to the full=盡情生活@full of，filled with\n\
fully@@@fully aware of=完全了解…;fully booked=客滿;fully developed=完全發展的;fully understand=完全理解\n\
fume@~ at N=對…發怒:the delay@@exhaust fumes=汽車廢氣;toxic fumes=有毒氣體\n\
fun@for ~=為了好玩;in ~=開玩笑地@it is ~ to V=做…很好玩@have fun=玩得開心;make fun of=取笑…;have fun Ving=做…很開心;what fun=真好玩@不可數，不說 a fun；so much fun\n\
function@~ of N=…的功能:the heart;~ as N=作為…使用:a table, a guide@@function properly=正常運作;perform a function=發揮功能\n\
functional@@@functional foods=機能性食品;fully functional=功能完全正常\n\
fund@~ for N=…的基金、資金:research, the poor;be funded by N=由…資助:the government@@raise funds=募款;lack of funds=缺乏資金\n\
fundamental@~ to N=對…很根本:success@@a fundamental change=根本的改變;fundamental rights=基本權利\n\
fundamentally@@@fundamentally different=根本上不同;fundamentally change=徹底改變\n\
fundraise@~ for N=為…募款:charity\n\
funeral@@@attend a funeral=參加喪禮;hold a funeral=舉行喪禮\n\
fungus@@@a harmful fungus=有害真菌@複數 fungi\n\
funny@@it is ~ that S V=…很奇怪、好笑@a funny story=好笑的故事;smell funny=聞起來怪怪的;funny thing is=好笑的是\n\
fur@@@a fur coat=毛皮大衣;fake fur=人造皮草;fur trade=毛皮貿易\n\
furious@~ with sb.=對某人大怒:his son;~ at N=對…大怒:the decision;~ about N=對…氣憤:the delay\n\
furiously@@@work furiously=拼命工作;shout furiously=憤怒地大叫\n\
furnish@~ N with N=為…配備:the room, a desk;~ sb. with N=提供某人:information@@a furnished apartment=附家具的公寓;fully furnished=家具齊全的\n\
furniture@@@a piece of furniture=一件家具;wooden furniture=木製家具;office furniture=辦公家具@不可數\n\
further@~ to N=進一步…:your letter@@further information=更多資訊;until further notice=直到另行通知;further education=進修;go further=更進一步\n\
furthermore@@Furthermore, S V=此外，…@@比 also 正式，作文常放在句首\n\
fury@in a ~=盛怒中:leave\n\
fuse@~ with N=與…融合:tradition@@blow a fuse=燒斷保險絲、大發雷霆\n\
fuss@~ over N=為…大驚小怪、過度關心:details, the baby@@make a fuss=大驚小怪、大吵大鬧;kick up a fuss=大吵大鬧\n\
future@in the ~=在未來;in the near ~=在不久的將來;for the ~=為了未來@@plan for the future=規劃未來;future generations=後代;a bright future=光明的前途;in future=今後\n\
gadget@@@electronic gadgets=電子小玩意;a kitchen gadget=廚房小工具\n\
gain@~ in N=在…上增加:weight, popularity;~ N from N=從…得到:the experience@@gain weight=變胖;gain experience=獲得經驗;gain confidence=增加信心;no pain, no gain=一分耕耘一分收穫;gain access to=得以使用…\n\
galaxy@~ of N=群星般的…:stars@@a distant galaxy=遙遠的星系;the Galaxy=銀河系\n\
gallery@@@an art gallery=畫廊、美術館;the National Gallery=國家美術館;a photo gallery=相片集\n\
gallon@~ of N=一加侖…:water, gas@@miles per gallon=每加侖英里數\n\
gallop@at a ~=以疾馳的速度@@gallop away=疾馳而去;galloping inflation=惡性通膨\n\
gamble@~ on N=賭:horses;~ N away=賭光:his money\n\
game@@@play games=玩遊戲;lose the game=輸掉比賽;the Olympic Games=奧運;the name of the game=最重要的事;win the game=贏得比賽\n\
gang@~ up on sb.=聯合起來對付:me@@a gang member=幫派分子;a street gang=街頭幫派;gang violence=幫派暴力\n\
gangster@@@a gangster movie=黑幫電影;a notorious gangster=惡名昭彰的黑幫分子\n\
gap@~ between A and B=A 與 B 的差距:the rich and the poor;~ in N=…的空缺:the market, knowledge@@the generation gap=代溝;bridge the gap=縮小差距;fill the gap=填補空缺\n\
garage@@@a garage sale=車庫拍賣;park in the garage=停在車庫;an underground garage=地下停車場\n\
garb@@@traditional garb=傳統服裝\n\
garbage@@@take out the garbage=倒垃圾;a garbage truck=垃圾車;garbage sorting=垃圾分類;a garbage can=垃圾桶@不可數\n\
garden@in the ~=在花園裡@@a botanical garden=植物園;garden party=花園派對;a vegetable garden=菜園\n\
gardener@@@a skilled gardener=技術好的園丁\n\
gardening@@@gardening tools=園藝工具;do gardening=從事園藝\n\
garlic@@@a clove of garlic=一瓣大蒜;garlic bread=大蒜麵包;chopped garlic=蒜末\n\
garment@@@the garment industry=成衣業;a garment factory=成衣廠;outer garments=外衣\n\
gas@@@greenhouse gases=溫室氣體;natural gas=天然氣;a gas station=加油站\n\
gash@~ in N=…上的深傷口:the leg\n\
gasoline@@@gasoline prices=油價;unleaded gasoline=無鉛汽油@英式用 petrol\n\
gasp@~ for N=喘著要:breath, air;~ in N=…地倒抽一口氣:horror, surprise@@let out a gasp=倒抽一口氣\n\
gate@at the ~=在大門口、登機門@@the school gate=校門;a boarding gate=登機門;a garden gate=花園的門\n\
gateway@~ to N=通往…的門戶:Asia, success@@a gateway city=門戶城市\n\
gather@~ N from N=從…蒐集:the Internet;~ around N=聚集在…周圍:the fire;~ for N=為…聚集:dinner@~ that S V=推測、聽說…@gather information=蒐集資訊;gather together=聚在一起;gather speed=加速\n\
gathering@@@a family gathering=家庭聚會;a social gathering=社交聚會\n\
gauge@@@gauge one's reaction=判斷反應\n\
gay@@@gay rights=同志權利;gay marriage=同性婚姻;the gay community=同志族群\n\
gaze@~ at N=凝視:the stars, the sea;~ into N=凝望:his eyes@@fix one's gaze on=目光定在…\n\
gear@~ N to N=使…適合:the course, beginners;~ up for N=為…做準備:the game@@sports gear=運動裝備;change gear=換檔\n\
gender@@@gender equality=性別平等;gender roles=性別角色;gender differences=性別差異\n\
gene@~ for N=…的基因:blue eyes@@gene therapy=基因療法;carry a gene=帶有基因;be in one's genes=天生的\n\
general@in ~=一般來說@@the general public=一般大眾;generally speaking=一般來說;general knowledge=常識;as a general rule=一般而言;a general election=大選\n\
generality@@@speak in generalities=籠統地說\n\
generalize@~ about N=對…一概而論:people;~ from N=由…歸納\n\
generally@@@generally speaking=一般來說;generally accepted=普遍接受的;be generally considered=一般被認為\n\
generate@@@generate electricity=發電;generate income=創造收入;generate interest=引起興趣;generate ideas=激發想法\n\
generation@~ of N=一代…:young people;from ~ to ~=代代相傳;for ~s=好幾代以來@@the younger generation=年輕一代;the generation gap=代溝;future generations=後代\n\
generator@@@a power generator=發電機;an electricity generator=發電機;a backup generator=備用發電機\n\
generosity@~ to N=對…的慷慨:the poor;~ of N=…的慷慨:strangers\n\
generous@~ to sb.=對某人慷慨:the poor;~ with N=對…大方:his time, money@it is ~ of sb. to V=某人做…很慷慨@a generous donation=慷慨的捐款\n\
generously@~ to N=慷慨地（給）:charity@@give generously=慷慨捐助;tip generously=小費給得大方\n\
genetic@@@genetically modified food=基因改造食品;genetic modification=基因改造;genetic engineering=基因工程;genetic disease=遺傳疾病\n\
genetically@@@genetically modified food=基因改造食品;genetically identical=基因相同的\n\
genetics@@@study genetics=研究遺傳學@學科名，當單數用\n\
genius@~ at N/Ving=…的天才:math;~ for N=…的天分:music@@a stroke of genius=天才之舉\n\
genre@@@a film genre=電影類型;a literary genre=文類;a music genre=音樂類型\n\
gentle@~ with N=對…溫柔:babies@@a gentle breeze=微風\n\
gentleman@@@a true gentleman=真正的紳士;ladies and gentlemen=各位先生女士\n\
gently@@@smile gently=溫柔地微笑;rain gently=下小雨\n\
genuine@@@genuine leather=真皮;genuine interest=真心的興趣\n\
genuinely@@@genuinely believe=真心相信;genuinely interested=真的有興趣的\n\
geographical@@@geographical location=地理位置\n\
geography@@@physical geography=自然地理\n\
geological@@@a geological survey=地質調查;geological time=地質年代\n\
geometric@@@geometric patterns=幾何圖案;geometric shapes=幾何形狀\n\
geometry@@@a geometry problem=幾何題;plane geometry=平面幾何\n\
germ@@@kill germs=殺菌;spread germs=散播病菌;germ-free=無菌的;the germ of an idea=點子的雛形\n\
gesture@~ of N=…的表示:kindness, friendship@@make a gesture=做手勢;hand gestures=手勢\n\
get@~ along with sb.=與某人相處:classmates;~ over N=克服、從…恢復:the illness, his fear;~ rid of N=擺脫:the habit;~ used to N/Ving=習慣於:the weather, living alone;~ through N=度過、完成:the day;~ on N=搭上（公車、火車）:the bus;~ into N=坐進；陷入:the car, trouble;~ away with N=做…而逃過懲罰:cheating@~ sb. to V=讓某人做;~ N p.p.=使…被…;~ to V=有機會做@get a shot=打針;get back=回來;get home=到家;get lost=迷路;get married=結婚;get in touch with=與…聯絡;get on one's nerves=惹惱某人;get together=聚會\n\
ghost@@@believe in ghosts=相信有鬼;a ghost story=鬼故事;a ghost town=空城\n\
giant@@@a giant panda=大熊貓;a tech giant=科技巨頭;a giant step=一大步\n\
gift@~ for N=…的天分；給…的禮物:music, his mother;be gifted in N=在…有天賦:art;~ from sb.=某人送的禮物:a friend@@a birthday gift=生日禮物;a gift shop=禮品店\n\
gifted@~ in N=在…有天分:music;~ with N=天生有:a good voice@@gifted students=資優生\n\
gigantic@@@a gigantic mistake=巨大的錯誤\n\
giggle@~ at N=對…咯咯笑:the joke@@get the giggles=咯咯笑個不停\n\
ginger@@@ginger tea=薑茶;a slice of ginger=一片薑;ginger bread=薑餅\n\
giraffe@@@a giraffe's neck=長頸鹿的脖子\n\
girl@@@a little girl=小女孩;a girlfriend=女朋友;a teenage girl=少女\n\
girlfriend@@@an ex-girlfriend=前女友;have a girlfriend=有女朋友\n\
give@~ N to sb.=給某人:the poor;~ up N/Ving=放棄:hope, smoking;~ in to N=屈服於:pressure;~ away N=送出、洩漏:the secret;~ off N=散發:a smell, heat;~ out N=分發:papers;~ back N=歸還:the book@~ sb. N=給某人…@give rise to=引起…;give birth to=生下…;give advice=給建議;give sb. a hand=幫某人;give a speech=演講;give way to=讓步、被取代;given that=考慮到…;give sb. a chance=給某人機會@give up 後面接 Ving\n\
glacier@@@Glacier National Park=冰川國家公園;a melting glacier=融化的冰川\n\
glad@~ about N=對…高興:the result;~ of N=為…高興:the help@~ to V=很高興做;~ that S V=很高興…@glad to hear that=很高興聽到\n\
gladly@@@gladly accept=欣然接受;would gladly V=樂意做\n\
glamorous@@@a glamorous life=光鮮亮麗的生活\n\
glamour@@@add glamour to=為…增添魅力;Hollywood glamour=好萊塢的光環;a glamour girl=豔麗女郎\n\
glance@~ at N=瞥一眼:his watch, the clock;at first ~=乍看之下;at a ~=一眼就@@take a glance at=看…一眼\n\
gland@@@sweat glands=汗腺;the thyroid gland=甲狀腺\n\
glare@~ at sb.=怒視某人:him@@the glare of the sun=刺眼的陽光\n\
glass@~ of N=一杯…:water;be made of ~=由玻璃製成@@a glass of milk=一杯牛奶;wear glasses=戴眼鏡;a broken glass=破玻璃;a pair of glasses=一副眼鏡;the glass is half full=樂觀看待\n\
glasses@@@a pair of glasses=一副眼鏡;wear glasses=戴眼鏡;put on one's glasses=戴上眼鏡@恆複數\n\
gleam@~ with N=閃著…的光:pride\n\
glide@~ through N=滑過:the water, the air\n\
glimpse@~ of N=瞥見:the star;~ into N=對…的一窺:his life@@catch a glimpse of=瞥見@glimpse 是「看到一眼」；glance 是「去看一眼」\n\
glisten@~ with N=閃著…的光:tears, sweat\n\
glitch@@@a technical glitch=技術故障;a computer glitch=電腦小故障\n\
glitter@~ with N=閃爍著:diamonds@@All that glitters is not gold.=閃閃發光的未必是金子\n\
global@@@global warming=全球暖化;the global economy=全球經濟;a global problem=全球性問題;on a global scale=在全球範圍\n\
globalization@@@economic globalization=經濟全球化\n\
globally@@@globally known=全球知名的;think globally=放眼全球\n\
globe@around the ~=全球;across the ~=全球各地@@a globe-trotter=環遊世界的人;the four corners of the globe=世界各地\n\
gloom@@@doom and gloom=前景黯淡;in the gloom=在昏暗中;a sense of gloom=陰鬱感\n\
gloomy@~ about N=對…悲觀:the future@@a gloomy day=陰沉的一天;a gloomy outlook=黯淡的前景\n\
glorify@@@glorify war=美化戰爭\n\
glorious@@@a glorious victory=光榮的勝利;glorious weather=極好的天氣\n\
glory@~ of N=…的光榮:victory@@win glory=贏得榮耀;in all its glory=在全盛狀態\n\
glove@@@a pair of gloves=一副手套;wear gloves=戴手套;fit like a glove=完全合身\n\
glow@~ with N=散發:pride, health@@glow in the dark=在黑暗中發光\n\
glue@be ~d to N=黏在…前、目不轉睛:the TV, his phone;~ N to N=把…黏到:the paper@@a tube of glue=一條膠水\n\
go@~ for N=去做（活動）:a walk;~ on with N=繼續:the work;~ through N=經歷、仔細檢查:a hard time;~ over N=複習、檢查:the notes;~ with N=搭配:the shirt;~ off=響起、爆炸;~ after N=追求:his dream;~ without N=沒有…將就:food;~ against N=違背:the rules@~ Ving=去做（活動）;be going to V=將要做;~ on Ving=繼續做@go wrong=出錯;go bad=壞掉;go to bed=上床睡覺;go abroad=出國;as time goes by=隨著時間過去;have a go=試一試\n\
goal@~ of N/Ving=…的目標:winning@@achieve a goal=達成目標;set a goal=設定目標;reach a goal=達到目標;score a goal=進球得分\n\
goalkeeper@@@the team's goalkeeper=隊上的守門員\n\
goat@@@goat's milk=羊奶;a mountain goat=山羊;get one's goat=惹惱某人;a scapegoat=代罪羔羊\n\
god@@@thank God=謝天謝地;oh my God=我的天;pray to God=向上帝祈禱;for God's sake=看在老天份上\n\
goddess@~ of N=…女神:love, the sea@@a Greek goddess=希臘女神\n\
gold@be made of ~=由黃金製成@@a gold medal=金牌;a heart of gold=心地善良;as good as gold=很乖;a gold mine=金礦;pure gold=純金\n\
golden@@@a golden opportunity=絕佳機會;the golden rule=金科玉律;the golden age of=…的黃金時代;silence is golden=沉默是金\n\
goldfish@@@keep goldfish=養金魚\n\
golf@@@play golf=打高爾夫;a golf course=高爾夫球場;a golf club=高爾夫球桿\n\
golfer@@@a professional golfer=職業高爾夫球員\n\
good@~ at N/Ving=擅長:math, cooking;~ for N=對…有益:health, you;~ to sb.=對某人好:me;~ with N=善於應付:children;for ~=永遠;~ of sb.=某人真好:you@it is ~ to V=做…很好;it is no ~ Ving=做…沒用@a good reason=好理由;a good way to V=做…的好方法;a good chance=很大的機會;a good listener=善於傾聽的人;do sb. good=對某人有益;as good as=幾乎等於;so far so good=目前還順利;too good to be true=好到不像真的@good at 擅長；good for 有益；good to 對人好\n\
goodbye@@@say goodbye to=向…道別;wave goodbye=揮手道別;kiss sb. goodbye=吻別某人\n\
goodness@@@thank goodness=謝天謝地;for goodness' sake=看在老天份上;my goodness=我的天\n\
goods@@@consumer goods=消費品;goods and services=商品與服務;stolen goods=贓物@沒有單數形，後面接複數動詞\n\
goodwill@~ toward N=對…的善意:others@@a goodwill visit=友好訪問\n\
goose@@@a wild goose chase=徒勞無功的追尋;goose bumps=雞皮疙瘩;a goose egg=零分@複數 geese\n\
gorge@~ on N=大吃:cake@@Taroko Gorge=太魯閣峽谷;a deep gorge=深峽谷\n\
gorgeous@@@look gorgeous=看起來美極了;gorgeous weather=極好的天氣\n\
gorilla@@@a mountain gorilla=山地大猩猩;a 800-pound gorilla=有權勢的人或組織\n\
gospel@@@gospel music=福音音樂\n\
gossip@~ about N=說…的閒話:the neighbors@@spread gossip=散播八卦@當「八卦」不可數\n\
gourmet@@@gourmet food=美食;a gourmet restaurant=高級餐廳;gourmet coffee=精品咖啡\n\
govern@@@govern a country=治理國家\n\
government@@@the local government=地方政府;the government should=政府應該…;government policy=政府政策\n\
governmental@@@governmental agencies=政府機關;a non-governmental organization=非政府組織（NGO）\n\
governor@~ of N=…州長:California@@the state governor=州長;a former governor=前州長\n\
gown@@@a wedding gown=婚紗;an evening gown=晚禮服;a cap and gown=學士服\n\
grab@~ at N=試圖抓住:the rope;~ sb. by N=抓住某人的:the arm@@grab a bite=隨便吃點東西;grab sb.'s attention=吸引注意\n\
grace@with ~=優雅地:move, dance@have the grace to V=有風度做@say grace=飯前禱告\n\
graceful@@@a graceful dancer=優雅的舞者\n\
gracious@~ to sb.=對某人親切:guests@@a gracious host=殷勤的主人\n\
grade@in the … ~=在…年級:eighth;~ in N=…科的成績:math@@get good grades=得到好成績;make the grade=達到標準;improve one's grades=提高成績\n\
gradual@@@a gradual change=逐漸的改變;gradual improvement=逐漸進步\n\
gradually@@@gradually increase=逐漸增加;gradually disappear=逐漸消失;gradually become=逐漸變成\n\
graduate@~ from N=從…畢業:college, high school;~ in N=主修…畢業:law;~ with N=以…畢業:honors@@a college graduate=大學畢業生;graduate school=研究所@畢業學校前要加 from\n\
graduation@after ~=畢業後;~ from N=從…畢業:college@@a graduation ceremony=畢業典禮\n\
graffiti@@@graffiti artist=塗鴉藝術家;be covered with graffiti=滿是塗鴉@不可數\n\
grain@~ of N=一粒…:rice, sand;a ~ of truth=一點真實性@@whole grain=全穀;go against the grain=違背本性;take sth. with a grain of salt=半信半疑\n\
gram@@@ten grams of=十克的…;grams of fat=脂肪克數\n\
grammar@@@English grammar=英文文法;a grammar mistake=文法錯誤;a grammar book=文法書\n\
grammatical@@@a grammatical mistake=文法錯誤\n\
grand@@@a grand opening=盛大開幕;the grand total=總計\n\
grandchild@@@have grandchildren=有孫子女@複數 grandchildren\n\
granddaughter@@@my granddaughter=我的孫女\n\
grandeur@@@the grandeur of=…的宏偉\n\
grandfather@@@one's late grandfather=已故的祖父;a grandfather clock=落地大鐘\n\
grandma@@@Grandma's house=奶奶家\n\
grandmother@@@one's grandmother's recipe=祖母的食譜;visit one's grandmother=探望祖母\n\
grandpa@@@Grandpa's farm=爺爺的農場\n\
grandson@@@my grandson=我的孫子\n\
grant@~ sb. N=授予、准許某人…;~ N to sb.=授予…給:the applicant@~ that S V=承認…@take N for granted=把…視為理所當然;grant a wish=實現願望;grant permission=准許;a research grant=研究補助金@take it for granted that S V\n\
grape@@@a bunch of grapes=一串葡萄;grape juice=葡萄汁;sour grapes=酸葡萄心理;through the grapevine=小道消息\n\
grapefruit@@@grapefruit juice=葡萄柚汁\n\
graph@@@a line graph=折線圖;a bar graph=長條圖;as the graph shows=如圖所示\n\
graphic@@@a graphic novel=圖像小說;graphic design=平面設計;in graphic detail=鉅細靡遺地\n\
grasp@~ N by N=抓住…的:him, the arm;~ at N=想抓住:the rope;beyond one's ~=超出某人的理解、能力:the idea is@@grasp the meaning=理解意思;have a good grasp of=對…很了解;grasp the opportunity=抓住機會@grasp 牢牢抓住、理解；grab 快速一把抓；cling to 緊抱不放\n\
grass@on the ~=在草地上@@cut the grass=割草;keep off the grass=勿踐踏草地;the grass is always greener=外國的月亮比較圓\n\
grasshopper@@@a green grasshopper=綠蚱蜢\n\
grassland@@@tropical grasslands=熱帶草原;vast grasslands=廣大草原\n\
grassy@@@a grassy field=長滿草的田野;a grassy slope=草坡\n\
grate@@@grated cheese=起司絲\n\
grateful@~ to sb.=感激某人:his teacher;~ for N=感激某事:your help, the chance@~ that S V=慶幸…;I would be ~ if you could V=若您能…我會很感激@be grateful to sb. for sth.=為某事感激某人@對人用 to，對事用 for\n\
gratefully@@@gratefully accept=感激地接受\n\
gratitude@~ to sb.=對某人的感激:his parents;~ for N=對…的感謝:their help;in ~=感激地@@express one's gratitude=表達感激;a sense of gratitude=感恩之心@不可數\n\
grave@@@a grave mistake=嚴重的錯誤;in grave danger=處於極大危險;dig one's own grave=自掘墳墓\n\
graveyard@in a ~=在墓地@@the graveyard shift=大夜班\n\
gravity@@@the law of gravity=萬有引力定律;the gravity of the situation=情況的嚴重性;the center of gravity=重心\n\
gray@@@gray hair=白髮;a gray area=灰色地帶;turn gray=變灰白@英式拼 grey\n\
graze@~ on N=吃（草）:grass\n\
grease@~ sb.'s palm=賄賂某人@@elbow grease=苦幹;grease stains=油漬;grease the pan=在鍋上抹油\n\
greasy@@@greasy food=油膩的食物;greasy hair=油頭\n\
great@~ at N/Ving=很擅長:sports@it is ~ to V=做…很棒@a great deal of=大量的…（不可數）;a great variety of=各式各樣的;a great number of=許多…（可數）;great potential=很大的潛力;of great importance=非常重要;great progress=很大的進步\n\
greatly@@@greatly improve=大幅改善;vary greatly=差異很大;greatly appreciated=非常感激\n\
greatness@@@achieve greatness=成就偉業\n\
greed@~ for N=對…的貪婪:money, power@@out of greed=出於貪心\n\
greedy@~ for N=貪求:money, power@@a greedy man=貪心的人\n\
green@@@go green=響應環保;green energy=綠能;be green with envy=非常嫉妒;give the green light=准許;a green thumb=擅長園藝;green living=綠色生活\n\
greenhouse@@@the greenhouse effect=溫室效應;greenhouse gases=溫室氣體\n\
greet@~ sb. with N=用…迎接某人:a smile, a hug@@greet guests=迎接客人\n\
greeting@@@exchange greetings=互相問候;a greeting card=賀卡;send one's greetings to=向…致意\n\
grief@~ over N=為…悲傷:her death;~ at N=對…悲痛:the loss@@be overcome with grief=悲痛不已\n\
grieve@~ for N=為…悲痛:his son;~ over N=為…傷心:the loss\n\
grill@~ sb. about N=盤問某人:the accident@@grilled fish=烤魚\n\
grim@@@a grim future=黯淡的未來;grim news=壞消息;the grim reality=嚴酷的現實\n\
grin@~ at sb.=對…咧嘴笑:me;with a ~=咧嘴笑著:say it@@grin from ear to ear=笑得合不攏嘴\n\
grind@~ N into N=把…磨成:wheat, flour;~ N up=磨碎:the beans@@grind one's teeth=磨牙;grind to a halt=慢慢停擺@三態 grind-ground-ground\n\
grip@~ on N=抓緊；掌控:the rope, power@@lose one's grip=失去控制;get a grip=冷靜一點;come to grips with=認真面對\n\
grit@@@true grit=真正的毅力;grit one's teeth=咬緊牙關\n\
groan@~ in N=…地呻吟:pain;~ with N=因…呻吟:pain\n\
grocery@@@a grocery store=雜貨店;buy groceries=買食品雜貨;a grocery list=採買清單;grocery shopping=採買\n\
groom@~ sb. for N=培養某人擔任:the job@@the bride and groom=新郎新娘;well groomed=打扮整潔的\n\
gross@@@gross income=總收入;gross domestic product=國內生產毛額（GDP）;gross error=重大錯誤\n\
ground@on the ~=在地上;on the ~s of N=以…為由:age@on the ~s that S V=以…為理由@common ground=共同點;hold one's ground=堅守立場;break new ground=開創新局\n\
groundbreaking@@@groundbreaking research=開創性的研究;a groundbreaking discovery=突破性的發現\n\
group@~ of N=一群…:students;in ~s=分組;~ N into N=把…分成:three types@@an ethnic group=族群;a small group of=一小群;a study group=讀書會;an age group=年齡層;group discussion=小組討論\n\
grove@@@an orange grove=柳橙園;a bamboo grove=竹林\n\
grow@~ up=長大;~ in N=生長在:the desert, warm places;~ into N=長成、發展成:a city;~ out of N=長大穿不下；戒掉:his shoes;~ by N=成長（多少）:5 percent@~ to V=漸漸變得…;~ adj.=變得…@a growing number of=越來越多的…;grow old=變老;grow vegetables=種菜@三態 grow-grew-grown\n\
grower@@@a fruit grower=果農;a coffee grower=咖啡農\n\
growl@~ at N=對…低吼:strangers@@a low growl=低吼聲;one's stomach growls=肚子咕嚕叫\n\
growth@~ of N=…的成長:the economy;~ in N=…的成長:population, sales@@economic growth=經濟成長;personal growth=個人成長;the growth rate=成長率\n\
grumble@~ about N=抱怨:the food;~ at sb.=對某人抱怨:me\n\
guarantee@~ N to sb.=向某人保證:customers;~ against N=…的保固:defects;under ~=保固期內@~ that S V=保證…;~ to V=保證做@there is no guarantee that=不能保證…;a money-back guarantee=不滿意退費\n\
guard@~ against N=防範:mistakes, disease;on ~=站崗、警戒中;off ~=不備@@a security guard=保全;catch sb. off guard=讓某人措手不及;a bodyguard=保鑣\n\
guardian@~ of N=…的守護者:peace@@a legal guardian=法定監護人;a guardian angel=守護天使\n\
guava@@@guava juice=芭樂汁;a ripe guava=成熟的芭樂\n\
guess@~ at N=猜測:the answer@~ that S V=猜想…@guess what=你猜怎麼著;take a guess=猜猜看;at a rough guess=粗略估計\n\
guest@@@a guest speaker=客座講者;be my guest=請便;a guest room=客房\n\
guidance@~ on N=關於…的指導:career choices;under the ~ of sb.=在某人的指導下:a teacher@@seek guidance=尋求指引@不可數\n\
guide@~ to N=…的指南:the city, healthy eating;~ sb. through N=引導某人完成:the process@@a tour guide=導遊;a guide dog=導盲犬;a guided tour=導覽行程\n\
guideline@~ on N=關於…的指導方針:diet;~ for N/Ving=…的準則:using AI@@follow the guidelines=遵守準則;set guidelines=制定準則\n\
guilt@~ about N=對…的內疚:lying;~ over N=對…的內疚:his death@@feel guilt=感到內疚;a sense of guilt=罪惡感\n\
guilty@~ of N=犯有…罪；犯了…:murder, a mistake;~ about N/Ving=對…感到內疚:lying@@feel guilty=感到內疚;be found guilty=被判有罪;plead guilty=認罪@內疚用 about，有罪用 of\n\
guitar@@@play the guitar=彈吉他;a guitar player=吉他手;an electric guitar=電吉他@彈奏樂器前加 the\n\
gulf@~ between A and B=A 與 B 間的鴻溝:rich, poor@@the Gulf of Mexico=墨西哥灣;the Gulf War=波斯灣戰爭;bridge the gulf=縮小鴻溝\n\
gulp@~ down N=大口吞下:the water;in one ~=一口氣\n\
gum@@@chewing gum=口香糖;gum disease=牙齦疾病;a stick of gum=一片口香糖\n\
gun@@@gun control=槍枝管制;fire a gun=開槍;jump the gun=操之過急;stick to one's guns=堅持立場\n\
guru@@@a fitness guru=健身達人;a spiritual guru=心靈導師\n\
gut@@@a gut feeling=直覺;have the guts to V=有膽量做\n\
gutter@in the ~=在水溝裡\n\
guy@@@a nice guy=好人;you guys=你們;a bad guy=壞人\n\
gym@at the ~=在健身房、體育館@@go to the gym=上健身房;gym class=體育課;a gym membership=健身房會員\n\
gymnasium@in the ~=在體育館@@the school gymnasium=學校體育館\n\
habit@in the ~ of Ving=有…的習慣:getting up early;out of ~=出於習慣;~ of N/Ving=…的習慣:smoking@@a bad habit=壞習慣;form a habit=養成習慣;break a habit=改掉習慣;eating habits=飲食習慣;kick the habit=戒掉習慣\n\
habitat@~ for N=…的棲息地:birds, wildlife@@natural habitat=自然棲息地;habitat loss=棲地消失;destroy habitats=破壞棲地\n\
habitual@@@a habitual liar=慣於說謊的人;habitual behavior=習慣行為\n\
hack@~ into N=駭入:the system, an account@@hack a computer=駭入電腦;a life hack=生活小妙招\n\
hacker@@@a computer hacker=電腦駭客;hackers broke into=駭客入侵\n\
hacking@@@computer hacking=電腦駭客行為\n\
hail@~ N as N=讚揚…為:him, a hero;~ from N=來自:Texas@@hail a taxi=招計程車\n\
hair@@@have long hair=留長髮;do one's hair=做頭髮;cut one's hair=剪頭髮;let one's hair down=放鬆;hair loss=掉髮;brush one's hair=梳頭髮\n\
haircut@@@get a haircut=剪頭髮;a short haircut=短髮造型\n\
hairdresser@@@go to the hairdresser's=去美髮院\n\
hairstyle@@@a new hairstyle=新髮型;change one's hairstyle=換髮型\n\
half@~ of N=一半的…:the students, the time;in ~=成兩半;by ~=減半:reduce@~ as adj. as=…的一半…@half an hour=半小時;cut N in half=切成兩半;half past ten=十點半;half price=半價;not half bad=還不錯\n\
halfway@~ through N=…進行到一半:the movie, the race@@halfway up=在（往上）半途;meet sb. halfway=各退一步;halfway between=在…正中間\n\
hall@@@a dining hall=餐廳;a concert hall=音樂廳;city hall=市政府;a hall of fame=名人堂;down the hall=走廊那頭\n\
hallway@@@down the hallway=沿著走廊;a narrow hallway=窄走廊\n\
halt@@@come to a halt=停下來;bring N to a halt=使…停止\n\
ham@@@ham and eggs=火腿蛋;a slice of ham=一片火腿;a ham sandwich=火腿三明治\n\
hamburger@@@a hamburger and a coke=漢堡和可樂;hamburger meat=漢堡肉\n\
hammer@~ out N=反覆討論出:a deal;~ N into N=把…敲進:the wall@@hammer and nails=鐵鎚和釘子;come under the hammer=被拍賣\n\
hamper@be ~ed by N=受…妨礙:bad weather\n\
hand@on the other ~=另一方面;by ~=手工;at ~=在手邊；即將來臨;~ in N=繳交:homework;~ out N=分發:papers;~ in ~=手牽手;in good ~s=受到妥善照顧@@right hand=右手;give sb. a hand=幫某人;shake hands with=與…握手;go hand in hand=相伴而來;second-hand=二手的;get out of hand=失控;lend a hand=伸出援手\n\
handbook@@@a student handbook=學生手冊\n\
handcrafted@@@handcrafted furniture=手工家具\n\
handful@a ~ of N=少數、一把…:people, sand\n\
handgun@@@carry a handgun=攜帶手槍\n\
handheld@@@a handheld device=手持裝置\n\
handicap@@@a physical handicap=身體障礙;overcome a handicap=克服障礙\n\
handicraft@@@traditional handicrafts=傳統手工藝;a handicraft shop=手工藝品店\n\
handily@@@handily located=位置便利的\n\
handkerchief@@@a silk handkerchief=絲質手帕;wave a handkerchief=揮手帕\n\
handle@~ with N=小心處理:care@@handle a problem=處理問題;handle stress=應付壓力;be hard to handle=很難處理\n\
handout@@@a class handout=上課講義\n\
handshake@@@a firm handshake=有力的握手\n\
handsome@@@a handsome young man=英俊的年輕人;tall and handsome=高大英俊;a handsome profit=可觀的利潤\n\
handwriting@@@neat handwriting=工整的字跡;recognize one's handwriting=認出某人的筆跡\n\
handwritten@@@a handwritten letter=手寫信;handwritten notes=手寫筆記\n\
handy@@@come in handy=派上用場;keep N handy=把…放在手邊;handy tips=實用的小訣竅\n\
hang@~ out with sb.=和某人出去玩:friends;~ up=掛電話；掛起來;~ on to N=抓緊:the rope;~ N on N=把…掛在:the wall;~ around=閒晃@@hang on=等一下；堅持;get the hang of=掌握…的訣竅@「懸掛」hang-hung-hung；「吊死」hang-hanged-hanged\n\
hanger@@@a coat hanger=衣架;a cliff-hanger=懸疑結局\n\
happen@~ to N=發生在…身上:me, the car;~ in N=發生在:real life@~ to V=碰巧做;it (so) ~s that S V=碰巧…@what happened=發生什麼事;no matter what happens=無論發生什麼事;accidents happen=意外難免@不及物，沒有被動\n\
happily@@@live happily ever after=從此幸福快樂;happily married=婚姻幸福;smile happily=開心地笑\n\
happiness@@@the pursuit of happiness=追求幸福;bring happiness to=為…帶來快樂\n\
happy@~ with N=對…滿意:the result, my grades;~ about N=對…高興:the news;~ for sb.=為某人高興:you@~ to V=很樂意做;~ that S V=很高興…@a happy ending=快樂結局;live happily ever after=從此過著幸福的日子;be happy with=對…滿意\n\
harass@@@be harassed by=被…騷擾;sexually harass=性騷擾\n\
harassment@@@sexual harassment=性騷擾\n\
harbor@@@harbor doubts=心懷疑慮;a natural harbor=天然港\n\
hard@~ on N=對…嚴厲、有損:him, the eyes@it is ~ to V=做…很難;be ~ to V=很難…@work hard=努力工作;hard work=努力;a hard hat=安全帽;try hard=努力嘗試;have a hard time Ving=做…很辛苦;learn N the hard way=學到教訓@hardly 是「幾乎不」，不是「努力地」\n\
harden@~ into N=變硬成:rock@@harden one's heart=硬起心腸\n\
hardly@@~ V=幾乎不…;~ … when S V=一…就…@hardly ever=幾乎從不;hardly any=幾乎沒有;can hardly wait=等不及;can hardly believe=幾乎不敢相信@已含否定；放句首要倒裝\n\
hardship@@@go through hardship=經歷艱辛;economic hardship=經濟困難;overcome hardship=克服艱難\n\
hardware@@@a hardware store=五金行;computer hardware=電腦硬體@不可數\n\
hardy@@@a hardy plant=耐寒的植物\n\
hare@@@the tortoise and the hare=龜兔賽跑\n\
harm@~ to N=對…的傷害:the environment, health@@do harm to=對…造成傷害;do more harm than good=弊大於利;mean no harm=沒有惡意;there is no harm in Ving=做…沒有壞處\n\
harmful@~ to N=對…有害:health, the environment, children@@harmful effects=有害的影響;harmful chemicals=有害化學物\n\
harmless@~ to N=對…無害:humans@@a harmless joke=無傷大雅的玩笑@反義字 harmful\n\
harmonica@@@play the harmonica=吹口琴\n\
harmonious@@@a harmonious relationship=和諧的關係\n\
harmoniously@@@live harmoniously=和睦相處\n\
harmony@in ~ with N=與…和諧:nature, others@@live in harmony=和睦相處\n\
harness@@@harness solar energy=利用太陽能;harness the power of=利用…的力量\n\
harsh@~ on sb.=對某人嚴厲:him;~ to sb.=對某人苛刻:students@@harsh criticism=嚴厲的批評;harsh weather=惡劣的天氣;harsh reality=殘酷的現實\n\
harshly@@@treat sb. harshly=嚴厲對待;punish harshly=嚴懲\n\
harvest@@@a good harvest=豐收;harvest crops=收割作物;the harvest season=收成季節\n\
haste@in ~=匆忙地:leave@@haste makes waste=欲速則不達;make haste=趕快\n\
hasten@@hasten to V=趕緊做@hasten to add=趕緊補充@t 不發音\n\
hastily@@@hastily decide=倉促決定\n\
hasty@@@a hasty decision=倉促的決定;a hasty conclusion=草率的結論\n\
hat@@@take off one's hat to=向…致敬;put on a hat=戴上帽子\n\
hatch@~ from N=從…孵出:an egg@@hatch a plan=密謀計畫\n\
hate@~ sb. for N/Ving=因…恨某人:lying@~ to V=討厭做;~ Ving=討厭做@I hate to say this, but=我不想這麼說，但…;love and hate=愛恨\n\
hateful@@@hateful words=充滿仇恨的話;a hateful comment=仇恨言論\n\
hatred@~ of N=對…的憎恨:war;~ for N=對…的憎恨:the enemy@@racial hatred=種族仇恨\n\
haul@~ N out of N=把…拖出:the car, the river@@over the long haul=長期而言;haul goods=運送貨物;a long-haul flight=長途飛行\n\
haunt@be haunted by N=被…縈繞困擾:memories, his past@@a haunted house=鬼屋\n\
have@~ N on=穿著、戴著:a hat;~ to do with N=與…有關:the case@~ to V=必須做;~ sb. V=叫某人做;~ N p.p.=請人把…做好;~ trouble Ving=做…有困難@have difficulty Ving=做…有困難;have an impact on=對…有影響;have an effect on=對…有影響;have a chance to V=有機會做;have a dream=有夢想;have fun=玩得愉快;have a good time=玩得開心;have a word with=與…談談\n\
hawk@@@watch sb. like a hawk=緊盯某人;hawks and doves=鷹派與鴿派\n\
hay@@@hay fever=花粉熱;make hay while the sun shines=把握時機;hit the hay=睡覺;a needle in a haystack=大海撈針\n\
hazard@~ to N=對…的危害:health;~ of N=…的危險:smoking@@a health hazard=健康危害;a fire hazard=火災隱患\n\
hazardous@~ to N=對…有危害:health@@hazardous waste=有害廢棄物\n\
head@at the ~ of N=在…前端、領導:the line;~ for N=前往:home, the station;off the top of one's ~=不假思索;be headed by N=由…領導:Dr. Lin@@use one's head=動腦;keep one's head=保持冷靜;from head to toe=從頭到腳;head start=領先優勢;shake one's head=搖頭\n\
head-on@@@a head-on collision=正面衝撞\n\
headache@@@have a headache=頭痛;a splitting headache=劇烈頭痛;give sb. a headache=讓某人頭痛\n\
heading@under the ~ of N=在…標題下\n\
headline@@@make headlines=上頭條;hit the headlines=成為頭條\n\
headphone@@@a pair of headphones=一副耳機;put on headphones=戴上耳機@常用複數\n\
headquarters@@@police headquarters=警察總部;the UN headquarters=聯合國總部;be headquartered in=總部設在…\n\
heal@~ sb. of N=治好某人的:illness@@heal a wound=使傷口癒合;time heals all wounds=時間會治癒一切@heal 多指傷口癒合；cure 指治好疾病\n\
healer@@@a traditional healer=傳統治療師\n\
healing@@@the healing process=復原過程;healing power=療癒力\n\
health@in good ~=身體健康;~ of N=…的健康:children@@health problems=健康問題;human health=人類健康;a health concern=健康問題;health care=醫療照護;mental health=心理健康;public health=公共衛生;be good for one's health=有益健康@不可數\n\
healthcare@@@the healthcare system=醫療體系;healthcare workers=醫護人員;affordable healthcare=平價醫療\n\
healthful@@@a healthful diet=有益健康的飲食;healthful habits=健康的習慣\n\
healthy@@it is ~ to V=做…很健康@a healthy diet=健康的飲食;stay healthy=保持健康;a healthy lifestyle=健康的生活方式\n\
heap@a ~ of N=一堆:clothes;~s of N=大量的:time@heap praise on=大力稱讚\n\
hear@~ of N=聽說過:the band;~ about N=聽到關於:the accident;~ from sb.=收到某人的消息:you, my friend@~ sb. V/Ving=聽到某人做;~ that S V=聽說…@hear a noise=聽到聲音;look forward to hearing from you=期待你的來信;have heard of=聽過…@三態 hear-heard-heard\n\
heart@by ~=熟記;at ~=內心裡;from the bottom of one's ~=由衷地;by ~=背下來@@a heart attack=心臟病發;heart disease=心臟病;a heart transplant=心臟移植;learn N by heart=把…背下來;break sb.'s heart=傷某人的心;lose heart=灰心;put one's heart into=全心投入…;take N to heart=把…放在心上\n\
heartbeat@in a ~=立刻@@a rapid heartbeat=心跳過快\n\
heartbreak@@@suffer heartbreak=心碎\n\
heartbreaking@@@a heartbreaking story=令人心碎的故事\n\
heartbroken@@@be left heartbroken=心碎不已\n\
hearted@@@kind-hearted=好心的;warm-hearted=熱心的;cold-hearted=冷酷的;light-hearted=輕鬆的@和形容詞組成複合字\n\
heartily@@@laugh heartily=開懷大笑;eat heartily=大吃\n\
heartwarming@@@a heartwarming story=溫馨的故事\n\
hearty@@@a hearty meal=豐盛的一餐;a hearty welcome=熱烈的歡迎;a hearty laugh=開懷大笑\n\
heat@~ up=加熱、升溫;in the ~ of N=在…激烈時:the moment@@a heat wave=熱浪;body heat=體溫;heat the soup=把湯加熱\n\
heater@@@a water heater=熱水器;turn on the heater=開暖氣;an electric heater=電暖器\n\
heaven@in ~=在天堂;~ on earth=人間天堂@@for heaven's sake=看在老天份上;heaven knows=天曉得;in seventh heaven=樂不可支;a match made in heaven=天作之合\n\
heavily@@@rain heavily=下大雨;rely heavily on=非常依賴;heavily polluted=嚴重汙染的;heavily influenced by=深受…影響\n\
heavy@@@heavy rain=大雨;heavy traffic=交通繁忙;a heavy smoker=菸癮大的人;a heavy workload=沉重的工作量;with a heavy heart=心情沉重地@雨大、車多用 heavy，不用 big\n\
hedge@~ against N=對…的避險、防範:inflation\n\
heel@@@high heels=高跟鞋;head over heels in love=熱戀;Achilles' heel=致命弱點;at one's heels=緊跟在後\n\
height@~ of N=…的高度、巔峰:the tree, success;in ~=高度上;be afraid of ~s=懼高@@at the height of=在…的顛峰;fear of heights=懼高症;reach a height of=達到…高\n\
heighten@@@heighten awareness=提高意識;heighten tension=升高緊張\n\
heir@~ to N=…的繼承人:the throne, a fortune@@@h 不發音，用 an heir\n\
helicopter@by ~=搭直升機@@a rescue helicopter=救難直升機;helicopter parents=直升機父母\n\
hell@@@go through hell=經歷苦難;all hell broke loose=一片混亂;what the hell=管他的；到底\n\
hello@@@say hello to=向…問好\n\
helmet@@@wear a helmet=戴安全帽;a safety helmet=安全帽;a bike helmet=自行車安全帽\n\
help@~ sb. with N=幫某人（做）:homework;~ oneself to N=自行取用:the food;~ out=幫忙;with the ~ of N=在…的幫助下:a friend;be of ~ to N=對…有幫助:you@~ sb. (to) V=幫某人做;can't ~ Ving=忍不住做;can't ~ but V=忍不住做@ask for help=求助;it can't be helped=沒辦法;help yourself=請自便\n\
helpful@~ to sb.=對某人有幫助:others;~ in Ving=在…有幫助:solving the problem@it is ~ to V=做…有幫助@helpful advice=有用的建議\n\
helpless@@be ~ to V=無力做@feel helpless=感到無助;a helpless baby=無助的嬰兒\n\
hemisphere@in the northern ~=在北半球@@the southern hemisphere=南半球;the right hemisphere=右腦\n\
hen@@@a mother hen=母雞；過度保護的人;hens lay eggs=母雞下蛋\n\
hence@@S V, hence N=因此有…@@hence 後面可以直接接名詞；比 therefore 正式\n\
herald@be ~ed as N=被譽為:a hero@@herald a new age=宣告新時代\n\
herb@@@Chinese herbs=中藥材;herbal medicine=草藥;herbs and spices=香草與香料;medicinal herbs=藥草\n\
herbal@@@herbal tea=花草茶;herbal medicine=草藥\n\
herd@a ~ of N=一群（牛、象）:cattle, elephants@@herd mentality=從眾心理\n\
here@@@here and there=到處;come here=過來;right here=就在這裡;Here you are.=給你;here comes=…來了@Here 放句首要倒裝：Here comes the bus.\n\
hereafter@@@the hereafter=來世\n\
heritage@@@cultural heritage=文化遺產;a World Heritage Site=世界遺產\n\
hermit@@@live like a hermit=過隱士般的生活;a hermit crab=寄居蟹\n\
hero@~ to sb.=某人的英雄:many children@@a national hero=民族英雄;an unsung hero=無名英雄\n\
heroic@@@a heroic act=英勇的行為\n\
heroin@@@heroin addiction=海洛因成癮;a heroin addict=海洛因毒癮者@女英雄是 heroine\n\
hesitantly@@@speak hesitantly=猶豫地說\n\
hesitate@~ about N/Ving=對…猶豫:the decision;~ over N=為…猶豫:which one to buy@don't ~ to V=儘管做…@without hesitation=毫不猶豫\n\
hesitation@without ~=毫不猶豫;~ in Ving=做…的猶豫:asking@@after a moment's hesitation=猶豫片刻後\n\
heterosexual@@@a heterosexual couple=異性戀伴侶;heterosexual relationships=異性戀關係\n\
hide@~ in N=躲在:the closet;~ N in N=把…藏在:a box;~ N from sb.=對某人隱瞞:his parents;~ from N=躲避:the police;~ behind N=躲在…後面:the door@@hide one's feelings=隱藏情緒;hide the truth=隱瞞真相;play hide-and-seek=玩捉迷藏@三態 hide-hid-hidden\n\
hideaway@@@a mountain hideaway=山中隱居處\n\
hierarchy@@@a social hierarchy=社會階層\n\
high@~ in N=含有大量的:sugar, fat@@high school=高中;a high level of=高度的;high-speed=高速的;a high degree of=高程度的;high quality=高品質;a high price=高價;aim high=志向遠大;in high spirits=心情很好;it is high time that=該是…的時候了;speak highly of=讚揚…@high 具體的高；highly 高度地（highly recommended）\n\
highland@@@the highlands of=…的高地\n\
highlight@~ of N=…最精彩的部分:the trip, the show@@highlight the importance of=強調…的重要;highlight key words=標出關鍵字\n\
highly@@~ + p.p./adj.=非常…@highly valued=備受重視的;highly recommended=極力推薦;highly educated=高學歷的;speak highly of=讚揚…;highly unlikely=不太可能@抽象的「高度地」；具體的高用 high\n\
highway@on the ~=在公路上@@a highway accident=公路車禍\n\
hijack@@@hijack a plane=劫機;a hijacked plane=遭劫持的飛機\n\
hike@~ in N=…的調漲:prices@@go hiking=去健行;a price hike=漲價;a hiking trail=登山步道\n\
hiker@@@a lost hiker=迷路的登山客\n\
hilarious@@@a hilarious joke=爆笑的笑話;absolutely hilarious=超好笑\n\
hill@@@up the hill=上坡;over the hill=走下坡;at the bottom of the hill=山腳下\n\
hilltop@on the ~=在山頂@@a hilltop village=山頂村莊\n\
hinder@~ N from Ving=阻礙…做@@hinder progress=妨礙進步;hinder development=阻礙發展\n\
hinge@~ on N=取決於:his decision@@a door hinge=門鉸鏈\n\
hint@~ at N=暗示:the answer;a ~ of N=一點點:sadness@hint that S V=暗示…@drop a hint=給暗示;take the hint=聽懂暗示\n\
hip@@@hip hop=嘻哈;hip replacement=髖關節置換;hands on hips=雙手叉腰\n\
hippopotamus@@@a baby hippopotamus=小河馬@簡稱 hippo\n\
hire@~ sb. as N=雇某人當:a driver;for ~=供出租@~ sb. to V=雇某人做@hire workers=雇用員工\n\
historian@@@an art historian=藝術史學家;according to historians=根據歷史學家\n\
historic@@@a historic moment=歷史性的一刻;a historic site=歷史遺跡@historic 有歷史意義的；historical 與歷史有關的\n\
historical@@@a historical event=歷史事件;a historical figure=歷史人物;historical records=歷史紀錄@historical 與歷史有關的；historic 有歷史意義的\n\
historically@@@historically important=歷史上重要的;historically accurate=符合史實的\n\
history@~ of N=…的歷史:the city;in ~=在歷史上@@make history=創造歷史;throughout history=綜觀歷史;natural history=自然史;history repeats itself=歷史會重演\n\
hit@~ sb. in N=打到某人的（部位）:the face;~ on N=突然想到:an idea;be hit by N=被…撞、襲擊:a car, a typhoon;~ sb. on N=打某人的:the head@@hit the road=上路;hit the books=用功讀書;a big hit=大受歡迎;hit the nail on the head=一針見血@三態 hit-hit-hit\n\
hive@~ of activity=忙碌的地方@@a bee hive=蜂窩\n\
hoarse@~ from N/Ving=因…而沙啞:shouting@@a hoarse voice=沙啞的聲音;shout oneself hoarse=喊到聲音沙啞\n\
hoax@@@a cruel hoax=惡劣的騙局;a hoax call=惡作劇電話\n\
hobby@@@one's favorite hobby=最愛的嗜好;take up a hobby=培養嗜好;as a hobby=當作嗜好\n\
hockey@@@play hockey=打曲棍球;ice hockey=冰上曲棍球;a hockey stick=曲棍球棍\n\
hoist@@@hoist a flag=升旗\n\
hold@~ N in N=把…拿在:one's hand;~ on to N=緊抓住:the rope, his dream;~ up N=舉起；使延誤:traffic;~ back N=忍住:tears;~ N against sb.=對某人懷恨在心;~ out N=伸出:his hand@~ that S V=認為…@hold a belief=抱持信念;hold a meeting=開會;hold one's breath=屏息;hold on=等一下;hold hands=牽手;hold the record=保持紀錄;get hold of=取得、聯絡上…@三態 hold-held-held\n\
holder@@@a record holder=紀錄保持人;a ticket holder=持票人;a passport holder=護照夾；持護照者\n\
hole@~ in N=…上的洞:the wall, his sock@@dig a hole=挖洞;a black hole=黑洞;full of holes=漏洞百出;the ozone hole=臭氧層破洞\n\
holiday@on ~=度假中@@a national holiday=國定假日;take a holiday=休假;summer holidays=暑假\n\
hollow@@@a hollow tree=中空的樹;hollow promises=空洞的承諾\n\
holy@@@a holy place=聖地;a holy war=聖戰\n\
home@at ~=在家;~ to N=…的家園:many animals;away from ~=離家@@one's home country=祖國;feel at home=感到自在;go home=回家;make yourself at home=別客氣;on one's way home=回家途中;leave home=離家@home 當副詞，不加 to\n\
homeland@@@return to one's homeland=返回祖國;homeland security=國土安全;leave one's homeland=離開祖國\n\
homeless@@@homeless people=無家可歸的人;the homeless=遊民;make sb. homeless=使某人無家可歸\n\
homely@@@a homely atmosphere=家的氣氛@英式指溫馨；美式形容長相平凡\n\
homemaker@@@a full-time homemaker=全職家管\n\
homeowner@@@a first-time homeowner=首次購屋者\n\
homesick@~ for N=想念:Taiwan, home@@feel homesick=想家\n\
hometown@@@one's hometown=某人的家鄉;return to one's hometown=返鄉;hometown hero=家鄉英雄\n\
homework@@@do one's homework=做功課;hand in homework=交作業;assign homework=出作業;a lot of homework=很多功課@不可數\n\
homosexual@@@homosexual rights=同性戀權利;a homosexual relationship=同性關係@較中性的說法是 gay\n\
honest@~ with sb.=對某人誠實:me, yourself;~ about N=對…誠實:his feelings@it is ~ of sb. to V=某人做…很誠實@to be honest=老實說;honesty is the best policy=誠實為上策\n\
honesty@@@honesty is the best policy=誠實為上策;in all honesty=老實說\n\
honey@@@honey bees=蜜蜂;a jar of honey=一罐蜂蜜;honey lemon tea=蜂蜜檸檬茶\n\
honeybee@@@honeybee colony=蜜蜂群\n\
honeymoon@on one's ~=度蜜月@@a honeymoon period=蜜月期;go on honeymoon=去度蜜月\n\
honor@in ~ of N=為了紀念、向…致敬:the hero;be honored with N=獲頒:an award;be honored for N=因…受表揚:his work@be ~ed to V=很榮幸做@it is an honor to V=做…是榮幸;a guest of honor=貴賓\n\
honorable@@@an honorable man=可敬的人;an honorable mention=佳作、榮譽提名\n\
honorary@@@an honorary degree=榮譽學位;an honorary member=榮譽會員;honorary president=名譽會長\n\
hood@@@under the hood=在引擎蓋下;a coat with a hood=連帽外套\n\
hook@~ on N=…的鉤子:the wall;be hooked on N=迷上:games@@off the hook=脫身、脫離困境;by hook or by crook=不擇手段\n\
hoop@@@a basketball hoop=籃框;jump through hoops=歷盡繁瑣手續\n\
hop@~ on N=跳上:the bus@@hop into=跳進（車）;island hopping=跳島旅行;hop off=跳下（車）\n\
hope@~ for N=希望有:the best, peace;~ of N/Ving=…的希望:recovery, winning;in the ~ of Ving=懷著…的希望:finding a job@~ to V=希望做;~ that S V=希望…;in the ~ that S V=希望…@give up hope=放棄希望;lose hope=失去希望;raise sb.'s hopes=燃起希望@不說 hope sb. to V，要說 hope that S V\n\
hopeful@~ about N=對…抱希望:the future@be hopeful that S V=希望…@a hopeful sign=有希望的跡象\n\
hopefully@~ , S V=希望…@@wait hopefully=滿懷希望地等\n\
hopeless@~ at N/Ving=完全不擅長:cooking@@feel hopeless=感到絕望;a hopeless case=無可救藥的人\n\
hopelessness@@@a feeling of hopelessness=絕望感\n\
horizon@on the ~=在地平線上；即將發生;above the ~=在地平線上方@@broaden one's horizons=拓展視野\n\
horizontal@@@a horizontal line=水平線@反義字 vertical\n\
horizontally@@@lie horizontally=水平放置\n\
hormone@@@growth hormone=生長激素;stress hormones=壓力荷爾蒙;hormone levels=荷爾蒙濃度\n\
horn@@@honk the horn=按喇叭\n\
horrible@@@a horrible accident=可怕的意外;taste horrible=很難吃\n\
horrify@be ~ed by/at N=對…感到震驚:the news, the sight@be ~ed to V=做…而感到驚恐@a horrifying story=駭人的故事\n\
horrifying@@@a horrifying accident=駭人的事故\n\
horror@in ~=驚恐地:scream;to one's ~=令某人驚恐的是@@a horror movie=恐怖片\n\
horse@@@ride a horse=騎馬;eat like a horse=食量很大;a dark horse=黑馬;hold your horses=別急;horse racing=賽馬\n\
horseback@on ~=騎著馬@@horseback riding=騎馬\n\
hose@~ down N=用水管沖洗:the car@@a garden hose=花園水管;a fire hose=消防水管\n\
hospitable@~ to N=對…好客:guests@@@名詞 hospitality\n\
hospital@in (the) ~=住院@@go to the hospital=去醫院;be sent to the hospital=被送醫;be discharged from the hospital=出院\n\
hospitality@@@warm hospitality=熱情款待;the hospitality industry=餐旅業;thank sb. for their hospitality=感謝款待\n\
hospitalize@be ~d for N=因…住院:pneumonia\n\
host@~ of N=…的主持人、主辦國:the show, the Olympics;a ~ of N=許多…:problems@@host a party=主辦派對;a host family=寄宿家庭;the host country=主辦國;host an event=主辦活動\n\
hostage@@@take sb. hostage=劫持某人當人質;a hostage situation=人質事件\n\
hostel@@@a youth hostel=青年旅館;stay in a hostel=住青年旅館\n\
hostile@~ to N=對…敵視、反對:strangers, change;~ toward sb.=對某人有敵意:him@@a hostile environment=惡劣的環境\n\
hostility@~ toward N=對…的敵意:strangers;~ between A and B=A、B 間的敵意:the two groups\n\
hot@~ on N=緊追:sb.'s heels@@a hot topic=熱門話題;a hot spring=溫泉;hot weather=炎熱的天氣\n\
hotel@in a ~=在飯店;at a ~=在飯店（住宿）@@stay at a hotel=住飯店;book a hotel=訂飯店;a five-star hotel=五星級飯店;check into a hotel=入住飯店\n\
hotly@@@hotly debated=激烈爭論的;hotly contested=競爭激烈的\n\
hotspot@@@a tourist hotspot=熱門景點;a wireless hotspot=無線熱點\n\
hound@~ N for N=纏著…要:him, an interview@@a hunting hound=獵犬\n\
hour@~s of N=好幾個小時的:practice, work;for ~s=好幾個小時;by the ~=按小時（計）;at all ~s=隨時@@spend hours Ving=花好幾小時做;rush hour=尖峰時刻;half an hour=半小時;office hours=上班時間;working hours=工時;after hours=下班後\n\
hourly@@@an hourly wage=時薪;hourly pay=時薪;on an hourly basis=以小時計\n\
house@at sb.'s ~=在某人家@@the White House=白宮;move house=搬家;keep house=料理家務;a full house=座無虛席;a haunted house=鬼屋;clean the house=打掃房子;house arrest=軟禁\n\
household@@@household chores=家事;household appliances=家電;a household name=家喻戶曉的人物\n\
housekeeper@@@hire a housekeeper=僱用管家\n\
housewife@@@a full-time housewife=全職主婦\n\
housework@@@do housework=做家事;share the housework=分擔家事;help with the housework=幫忙做家事@不可數\n\
housing@@@public housing=社會住宅;housing prices=房價;affordable housing=負擔得起的住宅@不可數\n\
hover@~ over N=在…上方盤旋:the flowers;~ around N=在…附近徘徊:the door\n\
how@@~ to V=如何做;~ adj. S V=…多麼…@how about=…如何;how come S V=為什麼…;no matter how=無論多麼;how often=多久一次\n\
however@@~ adj./adv. S V=無論多麼…@however hard=無論多努力;however long=無論多久@副詞，不能直接連接兩句：前用分號或句號\n\
howl@~ with N=…地嚎叫:pain, laughter;~ at N=對…嚎叫:the moon\n\
hue@~ of N=…的色調:blue@@a golden hue=金黃色調\n\
hug@@@give sb. a hug=擁抱某人;a warm hug=溫暖的擁抱\n\
huge@@@a huge success=巨大的成功;a huge amount of=大量的…;have a huge impact on=對…有巨大影響\n\
hugely@@@hugely popular=極受歡迎的;hugely successful=極為成功的\n\
hum@@@hum a tune=哼歌;the hum of traffic=車流的嗡嗡聲\n\
human@@@human beings=人類;the human body=人體;human health=人類健康;human rights=人權;human nature=人性;human resources=人力資源\n\
humane@@@humane treatment=人道對待;a humane society=人道協會\n\
humanity@@@crimes against humanity=違反人道罪;treat sb. with humanity=以人道對待\n\
humankind@@@the history of humankind=人類歷史;benefit humankind=造福人類@不可數，不加 the\n\
humble@@@a humble beginning=出身低微;in my humble opinion=依我淺見;stay humble=保持謙虛\n\
humbly@@@humbly apologize=謙卑地道歉\n\
humid@@@hot and humid=又濕又熱;a humid climate=潮濕的氣候\n\
humidity@@@high humidity=高濕度;heat and humidity=又熱又濕\n\
humiliate@be humiliated by N=因…感到羞辱:the defeat@@feel humiliated=感到羞辱;a humiliating defeat=丟臉的失敗\n\
humiliation@@@suffer humiliation=受辱;public humiliation=公開羞辱\n\
humor@@@a sense of humor=幽默感;in good humor=心情好;black humor=黑色幽默\n\
humorous@@@a humorous speech=幽默的演講\n\
humorously@@@speak humorously=幽默地說\n\
hunch@@have a ~ that S V=有預感…@follow one's hunch=憑直覺;hunch over=弓著身子\n\
hundred@~s of N=數百個:people, years@@one hundred percent=百分之百;a hundred years=一百年@數字後不加 s：two hundred people\n\
hunger@~ for N=渴望:knowledge, success@@die of hunger=餓死;satisfy one's hunger=充飢\n\
hungry@~ for N=渴望:success, love@@go hungry=挨餓;feel hungry=覺得餓\n\
hunt@~ in N=在…打獵:groups, the forest;~ for N=尋找:a job, treasure;~ down N=追捕到:the criminal@@job hunting=找工作;go hunting=去打獵;a treasure hunt=尋寶\n\
hunter@@@a bargain hunter=撿便宜的人;a job hunter=求職者;a treasure hunter=尋寶人;hunters and gatherers=狩獵採集者\n\
hurdle@@@overcome a hurdle=克服障礙;clear a hurdle=越過難關\n\
hurl@~ N at N=向…猛擲:stones, the window@@hurl insults=破口大罵\n\
hurricane@@@a hurricane hits=颶風侵襲@大西洋叫 hurricane；西太平洋叫 typhoon\n\
hurry@~ up=趕快;in a ~=匆忙;in no ~=不急@~ to V=趕著做@there is no hurry=不急\n\
hurt@@it ~s to V=做…很痛@hurt sb.'s feelings=傷某人的心;get hurt=受傷;badly hurt=傷得很重;it won't hurt to V=做…無妨@三態 hurt-hurt-hurt\n\
hurtful@@@hurtful words=傷人的話\n\
husband@@@husband and wife=夫妻;one's ex-husband=前夫\n\
hush@@@hush up the scandal=掩蓋醜聞\n\
hut@@@a wooden hut=小木屋;a straw hut=茅草屋;a mountain hut=山屋\n\
hybrid@~ of A and B=A 和 B 的混合:old, new@@a hybrid car=油電混合車;hybrid rice=雜交稻米\n\
hydrated@@@stay hydrated=保持水分充足\n\
hydrogen@@@hydrogen fuel=氫燃料;a hydrogen bomb=氫彈;hydrogen gas=氫氣\n\
hygiene@@@personal hygiene=個人衛生;food hygiene=食品衛生@不可數\n\
hymn@@@sing a hymn=唱聖歌;a hymn to=歌頌…的詩歌\n\
hyperactive@@@a hyperactive child=過動兒\n\
hypnosis@under ~=在催眠狀態下@@use hypnosis=使用催眠\n\
hypnotize@@@be hypnotized by=被…迷住\n\
hypocrisy@@@sheer hypocrisy=十足的虛偽\n\
hypocrite@@@call sb. a hypocrite=說某人是偽君子\n\
hypothesis@~ about N=關於…的假設:memory@@test a hypothesis=驗證假設;support the hypothesis=支持假設@複數是 hypotheses\n\
hysterical@~ with N=因…歇斯底里:fear@@hysterical laughter=狂笑\n\
i@@@I mean=我的意思是;I see=我明白了\n\
ice@on ~=冰鎮；擱置@@an ice sculpture=冰雕;break the ice=打破僵局;ice cream=冰淇淋;on thin ice=如履薄冰;skate on ice=溜冰\n\
iceberg@@@the tip of the iceberg=冰山一角;hit an iceberg=撞上冰山\n\
icon@@@a pop icon=流行偶像;a cultural icon=文化象徵;click the icon=點圖示\n\
iconic@@@an iconic building=指標性建築;an iconic image=經典影像\n\
icy@@@icy roads=結冰的路面;icy water=冰冷的水;an icy look=冷冰冰的眼神\n\
idea@~ of N/Ving=…的主意、想法:going out;~ for N=…的點子:the party;~ about N=關於…的想法:the plan@have no ~ (that/what) S V=完全不知道…;it is a good ~ to V=做…是好主意@the main idea=主旨;come up with an idea=想出點子;good idea=好主意;exchange ideas=交流想法\n\
ideal@~ for N=最適合…:beginners, a picnic@it is ~ to V=做…很理想@an ideal place=理想的地點;in an ideal world=在理想世界裡\n\
ideally@@@ideally suited to=非常適合;ideally located=地點絕佳\n\
identical@~ to N=與…一模一樣:mine;~ with N=與…相同:the original@@identical twins=同卵雙胞胎\n\
identification@~ with N=對…的認同:the hero;~ of N=…的辨識:the body@@show one's identification=出示證件\n\
identify@~ N as N=認出、確認…是:the thief, the cause;~ with N=對…有認同感:the hero;~ N by N=憑…辨認:its color@@identify a problem=找出問題;identify oneself=表明身分\n\
identity@@@an identity card=身分證;cultural identity=文化認同;prove one's identity=證明身分;a sense of identity=認同感\n\
ideology@@@political ideology=政治意識形態\n\
idiocy@@@pure idiocy=純粹愚蠢\n\
idiom@@@an English idiom=英文慣用語;use an idiom=使用慣用語\n\
idiot@@@feel like an idiot=覺得自己像白癡;a complete idiot=大白癡;idiot-proof=傻瓜都會用的\n\
idiotic@@@an idiotic idea=愚蠢的主意\n\
idle@@@sit idle=閒置;stand idle=停擺;idle away one's time=虛度光陰;an idle threat=虛張聲勢的威脅\n\
idol@@@a pop idol=流行偶像;a teen idol=青少年偶像;worship an idol=崇拜偶像\n\
if@@~ S V=如果；是否@if only=要是…就好了;even if=即使;as if=好像;what if=要是…怎麼辦;if necessary=必要時;if so=如果是這樣@if 條件句用現在式代替未來；假設與現在相反用過去式\n\
ignorance@~ of N=對…的無知:the law;in ~ of N=不知道:the facts@@ignorance is bliss=無知就是福\n\
ignorant@~ of N=不知道:the law, the danger;~ about N=對…無知:history\n\
ignore@@@ignore the problem=忽視問題;ignore sb.'s advice=不理會建議;completely ignore=完全忽視@「刻意不理」；neglect 是「疏忽、沒照顧」\n\
ill@~ with N=生…病:flu@@fall ill=生病;feel ill=覺得不舒服;speak ill of=說…的壞話;mental illness=精神疾病\n\
illegal@@it is ~ to V=做…是違法的@illegal drugs=毒品;illegal parking=違規停車\n\
illegally@@@park illegally=違規停車;illegally download=非法下載;enter illegally=非法入境\n\
illegible@@@illegible handwriting=難以辨認的字跡\n\
illness@@@mental illness=心理疾病;suffer from an illness=生病;a serious illness=重病\n\
illogical@@it is ~ to V=做…不合邏輯\n\
illuminate@be illuminated by N=被…照亮:candles, the moon@@illuminate the room=照亮房間\n\
illusion@under the ~ that S V=誤以為…@@an optical illusion=錯視;have no illusions about=對…不抱幻想\n\
illustrate@~ N with N=用…說明:examples, pictures@~ that S V=說明…;~ how S V=說明如何…@an illustrated book=有插圖的書\n\
illustration@~ of N=…的實例、插圖:the point@@by way of illustration=舉例來說\n\
illustrator@@@a children's book illustrator=童書插畫家\n\
image@~ of N=…的形象:the company, women@@public image=公眾形象;improve one's image=提升形象;a mirror image=鏡像;body image=身體意象\n\
imagery@@@visual imagery=視覺意象;satellite imagery=衛星影像@不可數\n\
imaginary@@@an imaginary friend=幻想的朋友;an imaginary world=虛構的世界\n\
imagination@beyond ~=超乎想像@@use one's imagination=發揮想像力;a vivid imagination=豐富的想像力;leave to the imagination=留給人想像\n\
imaginative@@@an imaginative story=有想像力的故事@imaginative 有想像力的；imaginary 虛構的；imaginable 可想像的\n\
imagine@~ N as N=把…想像成:a hero@~ Ving=想像做;~ that S V=想像…;~ sb. Ving=想像某人做@imagine a world without=想像沒有…的世界;hard to imagine=難以想像@後面接 Ving\n\
imitate@@@imitate sb.'s accent=模仿某人的口音;be easy to imitate=容易模仿\n\
imitation@~ of N=…的仿製品、模仿:real leather;in ~ of N=模仿:his idol@@a cheap imitation=廉價仿製品;learn by imitation=靠模仿學習\n\
immediate@@@an immediate response=立即的回應;immediate family=直系親屬;immediate action=立即行動;in the immediate future=在不久的將來\n\
immediately@@@immediately after=就在…之後;call immediately=立刻打電話;effective immediately=立即生效\n\
immense@@@an immense amount of=大量的…;immense pressure=巨大的壓力\n\
immersed@~ in N=沉浸在:a book, music@@be deeply immersed=深深沉浸\n\
immigrant@~ to N=移入…的移民:the US;~ from N=來自…的移民:Asia@@illegal immigrants=非法移民;new immigrants=新住民\n\
immigrate@~ to N=移民到:Canada;~ from N=從…移入:Vietnam@@@immigrate 移入；emigrate 移出\n\
immigration@~ to N=移入:the US;~ from N=從…移入:Asia@@illegal immigration=非法移民;immigration policy=移民政策\n\
imminent@@@imminent danger=迫在眉睫的危險\n\
immoral@~ to V=做…不道德@@immoral behavior=不道德的行為\n\
immortal@@@an immortal work=不朽的作品\n\
immortality@@@seek immortality=追求長生不死\n\
immune@~ to N=對…免疫、不受影響:the virus, criticism;~ from N=免除:punishment@@the immune system=免疫系統\n\
impact@~ on N=對…的影響、衝擊:the environment, children;the ~ of A on B=A 對 B 的影響:technology on daily life@@reduce the impact of=降低…的衝擊;a negative impact on=對…的負面影響;have an impact on=對…有影響;environmental impact=環境衝擊\n\
impair@@@impair one's vision=損害視力;visually impaired=視障的;impaired hearing=聽力受損\n\
impartial@@@an impartial judge=公正的法官;impartial advice=公正的建議\n\
impatience@~ with N=對…的不耐煩:delays;~ for N=對…的急切:change\n\
impatient@~ with N=對…不耐煩:slow drivers;~ for N=急著想要:change@be ~ to V=等不及要做@grow impatient=越來越不耐煩\n\
impatiently@@@wait impatiently=不耐煩地等\n\
imperative@@it is ~ that S (should) V=…勢在必行;it is ~ to V=必須做\n\
imperial@@@the imperial palace=皇宮;imperial power=皇權\n\
imperialism@@@cultural imperialism=文化帝國主義;Western imperialism=西方帝國主義\n\
impersonal@@@an impersonal tone=沒有人情味的語氣\n\
implement@@@implement a policy=實施政策;implement a plan=執行計畫\n\
implementation@~ of N=…的實施:the policy\n\
implication@~ for N=對…的影響:the future, health;~ of N=…的含意:his words@~ that S V=…的暗示@have implications for=對…有影響\n\
implicit@~ in N=隱含在…中:his words@@an implicit agreement=默契@反義字 explicit\n\
imply@@~ that S V=暗示…@as the name implies=顧名思義@imply 說話者暗示；infer 聽話者推論\n\
impolite@~ to sb.=對某人沒禮貌:guests@it is ~ to V=做…不禮貌\n\
import@~ N from N=從…進口:Japan, abroad;~ of N=…的進口:oil@@imported goods=進口貨\n\
importance@~ of N/Ving=…的重要性:education, sleeping well;of great ~=非常重要@@show the importance of=顯示…的重要;highlight the importance of=強調…的重要;attach importance to=重視…;emphasize the importance of=強調…的重要;realize the importance of=明白…的重要\n\
important@~ to N=對…重要:me, health;~ for N=對…重要:the future@it is ~ to V=做…很重要;it is ~ that S (should) V=…很重要@play an important role in=在…扮演重要角色;an important factor=重要因素;an important part=重要的部分;particularly important=特別重要;most important of all=最重要的是\n\
importantly@@@more importantly=更重要的是;most importantly=最重要的是\n\
impose@~ N on N=把…強加於:others, imported cars;~ on sb.=打擾、麻煩某人:you@@impose a tax=課稅;impose a ban=頒布禁令;impose one's opinion on=把意見強加於…\n\
imposing@@@an imposing building=氣勢宏偉的建築;an imposing figure=威嚴的人物\n\
impossible@~ for sb.=對某人來說不可能:beginners@it is ~ to V=不可能做;find it ~ to V=發現無法做@an impossible task=不可能的任務;almost impossible=幾乎不可能\n\
impoverished@@@an impoverished family=貧困的家庭;impoverished areas=貧困地區\n\
impractical@@it is ~ to V=做…不切實際@an impractical plan=不實際的計畫\n\
impress@~ sb. with N=用…讓某人印象深刻:his skills;be impressed by N=對…印象深刻:her work;be impressed with N=對…印象深刻:the service@@deeply impressed=印象很深@人用 impressed，事物用 impressive\n\
impressed@~ by N=對…印象深刻:her talent;~ with N=對…印象深刻:the service@@deeply impressed=印象非常深刻\n\
impression@~ of N=對…的印象:the city, him;~ on sb.=給某人的印象:the judges@be under the ~ that S V=以為…@make a good impression=留下好印象;leave a deep impression on=給…留下深刻印象;a first impression=第一印象\n\
impressive@@@an impressive performance=令人印象深刻的演出\n\
impressively@@@perform impressively=表現令人印象深刻\n\
imprint@be ~ed on N=銘刻在:my memory\n\
imprisonment@@@life imprisonment=無期徒刑\n\
improper@@it is ~ to V=做…不妥當@improper use=不當使用\n\
improve@~ on N=改善、做得更好:last year's result@@improve one's English=增進英文;improve the quality of=改善…的品質;greatly improve=大幅改善;improve with practice=熟能生巧\n\
improvement@~ in N=在…上的進步:health, grades;~ on N=比…更好:the old one@@room for improvement=進步空間;make improvements=做出改進;a great improvement=很大的進步\n\
impulse@on (an) ~=一時衝動@~ to V=做…的衝動@impulse buying=衝動購物;resist the impulse=克制衝動\n\
impulsive@@@an impulsive decision=衝動的決定;impulsive buying=衝動購物\n\
impurity@@@remove impurities=去除雜質\n\
in@~ N=在…裡；在（年、月、季）；過…之後:the box, 2020, an hour@~ that S V=因為…@in fact=事實上;in addition=此外;in case=以防;in time=及時;in general=一般來說;in the end=最後;in order to=為了;interested in=對…有興趣\n\
inability@@inability to V=無法做@@後面接 to V，不接 of Ving\n\
inaction@@@criticize the government's inaction=批評政府不作為\n\
inactive@@@physically inactive=缺乏運動;an inactive volcano=休火山\n\
inactivity@@@physical inactivity=缺乏運動\n\
inadequate@~ for N=不足以應付:the job;~ to N=不足以:our needs@be ~ to V=不足以做@inadequate sleep=睡眠不足;feel inadequate=覺得自己不夠好\n\
inanimate@@@inanimate objects=無生命的物體\n\
inappropriate@~ for N=不適合:children, the occasion@it is ~ to V=做…不恰當@inappropriate behavior=不當行為\n\
inattentive@~ to N=不注意:the lecture@@an inattentive student=不專心的學生\n\
inaugural@@@an inaugural speech=就職演說\n\
inauguration@@@an inauguration ceremony=就職典禮\n\
incapable@~ of N/Ving=無法、沒能力:telling a lie, change@@@不接 to V：be incapable of Ving ＝ be unable to V\n\
incentive@~ for N=…的誘因:hard work@~ to V=做…的誘因@provide an incentive=提供誘因;tax incentives=稅務優惠\n\
inch@@@inch by inch=一點一點地;every inch=全身上下、每一寸;within an inch of=差點…\n\
incidence@~ of N=…的發生率:cancer, crime@@a high incidence=高發生率\n\
incident@@@a shooting incident=槍擊事件;without incident=平安無事\n\
incidentally@@@quite incidentally=相當偶然地@放句首表「順帶一提」\n\
inclination@~ to/toward N=傾向:music@inclination to V=想做…的意願@have no inclination=沒有意願\n\
incline@be ~d to N=傾向:laziness@be inclined to V=傾向做、想要做\n\
inclined@@be ~ to V=傾向做;feel ~ to V=想要做\n\
include@~ N in N=把…包含在:the list, the price;be included in N=包含在:the price@~ Ving=包括做@including tax=含稅;all inclusive=全包的@列舉「一部分」；全部成分用 consist of\n\
including@~ N=包括:tax, children\n\
inclusive@~ of N=包含:tax@@an inclusive society=包容的社會;an all-inclusive price=全包價\n\
income@on a … ~=靠…的收入:low, fixed@@a source of income=收入來源;annual income=年收入;income tax=所得稅;a low income=低收入@收入多少用 high／low\n\
incoming@@@incoming calls=來電;incoming students=新生;an incoming flight=進場班機\n\
incomplete@@@an incomplete sentence=不完整的句子\n\
inconvenience@@@cause inconvenience=造成不便;apologize for the inconvenience=為不便致歉\n\
inconvenient@~ for sb.=對某人不方便:you@it is ~ to V=做…不方便@at an inconvenient time=在不方便的時間\n\
incorporate@~ N into N=把…納入:the design, daily life\n\
incorporation@~ into N=併入:the plan@@the incorporation of=…的納入\n\
increase@~ by N=增加了（幅度）:10 percent;~ to N=增加到:500;~ in N=…的增加:price, population;~ from A to B=從 A 增加到 B;on the ~=持續增加中@@increase the risk of=增加…的風險;a sharp increase=急遽增加;increase one's knowledge=增長知識@by 接增加多少，to 接增加到多少\n\
increasingly@@@increasingly popular=越來越受歡迎;increasingly difficult=越來越困難;increasingly important=越來越重要\n\
incredible@@it is ~ that S V=…令人難以置信@an incredible story=不可思議的故事\n\
incredibly@@@incredibly difficult=極為困難的;incredibly beautiful=美得難以置信\n\
incur@@@incur a debt=負債;incur one's anger=惹怒某人\n\
indebted@~ to sb. for N=因…感激某人:his help@@be deeply indebted=深深感激\n\
indeed@@@a friend in need is a friend indeed=患難見真情;very much indeed=非常…\n\
independence@~ from N=脫離…的獨立:Britain@@gain independence=獲得獨立;Independence Day=獨立紀念日;declare independence=宣布獨立;financial independence=經濟獨立\n\
independent@~ of N=不依賴、獨立於:his parents, the government;~ from N=脫離…獨立:the country@@an independent country=獨立的國家;live an independent life=過獨立生活;become independent=變獨立@independent of，但 dependent on\n\
independently@~ of N=不受…影響地:others@@work independently=獨立工作\n\
index@~ of N=…的指標、索引:wealth, words@@the index finger=食指;a price index=物價指數;a card index=卡片索引;an index of=…的指標@複數 indexes/indices\n\
indicate@~ N to sb.=向某人表示:the audience@~ that S V=顯示、指出…@studies indicate that=研究顯示…;clearly indicate=清楚顯示\n\
indication@~ of N=…的跡象:success@~ that S V=顯示…的跡象@give an indication of=顯示出…\n\
indicator@~ of N=…的指標:health, success@@an economic indicator=經濟指標\n\
indifference@~ to N=對…漠不關心:suffering@@with indifference=冷漠地\n\
indifferent@~ to N=對…漠不關心:politics, others' feelings@@an indifferent attitude=冷漠的態度@「漠不關心」，不是「沒有不同」\n\
indifferently@@@shrug indifferently=冷淡地聳肩\n\
indigenous@~ to N=原產於:Taiwan@@indigenous people=原住民;indigenous culture=原住民文化\n\
indigestion@@@suffer from indigestion=消化不良\n\
indignant@~ at N=對…憤慨:the unfair treatment;~ about N=對…憤慨:the price\n\
indignation@~ at N=對…的憤慨:the news;with ~=憤慨地@@righteous indignation=義憤\n\
indirect@@@an indirect effect=間接影響;an indirect answer=拐彎抹角的回答\n\
indirectly@@@directly or indirectly=直接或間接地;indirectly affect=間接影響\n\
indispensable@~ to N=對…不可或缺:success, daily life;~ for N=…必備的:the job@@an indispensable part of=…不可或缺的一部分\n\
individual@@@individual differences=個別差異;each individual=每個人;individual needs=個別需求\n\
individualism@@@Western individualism=西方個人主義\n\
individualistic@@@an individualistic society=個人主義的社會\n\
individually@@@individually wrapped=個別包裝的;talk to sb. individually=個別談話\n\
indoor@@@indoor activities=室內活動;an indoor pool=室內泳池@副詞是 indoors\n\
indoors@@@stay indoors=待在室內;go indoors=進屋@indoors 副詞；indoor 形容詞\n\
induce@@~ sb. to V=誘使某人做@induce sleep=助眠\n\
indulge@~ in N/Ving=沉溺於:video games, eating sweets;~ sb. with N=用…縱容某人:gifts@@indulge oneself=放縱自己\n\
industrial@@@industrial waste=工業廢棄物;the Industrial Revolution=工業革命;an industrial area=工業區\n\
industrialization@@@rapid industrialization=快速工業化\n\
industrialize@@@industrialized countries=工業化國家;rapidly industrialize=快速工業化\n\
industrious@@@an industrious worker=勤奮的工人\n\
industry@@@the fashion industry=時尚產業;the tourism industry=觀光業;the film industry=電影業;heavy industry=重工業;the food industry=食品業\n\
ineffective@~ against N=對…無效:the virus@@an ineffective method=無效的方法\n\
ineffectiveness@@@the ineffectiveness of=…的無效\n\
inefficient@@@an inefficient system=效率差的制度\n\
inevitability@~ of N=…的必然性:death, change\n\
inevitable@@it is ~ that S V=…是不可避免的@an inevitable result=必然的結果;accept the inevitable=接受無法避免的事\n\
inevitably@@@inevitably lead to=必然導致\n\
inexpensive@@@inexpensive clothes=平價衣服;relatively inexpensive=相對便宜\n\
inexperienced@~ in N=對…沒經驗:teaching@@an inexperienced driver=沒經驗的駕駛\n\
infancy@in one's ~=在初期、嬰兒期:the technology is still\n\
infant@@@infant formula=嬰兒奶粉;newborn infants=新生兒\n\
infect@be infected with N=感染:the virus, a disease;~ sb. with N=把…傳染給某人:the flu@@an infected wound=受感染的傷口\n\
infection@~ of N=…的感染:the lungs;~ from N=由…引起的感染:the wound;resistance to ~=對感染的抵抗力@@prevent infection=預防感染;an ear infection=耳朵發炎;a virus infection=病毒感染\n\
infectious@@@an infectious disease=傳染病;highly infectious=傳染力強\n\
infer@~ N from N=從…推論:the passage, his words;~ about N=推論關於…的事:the author@~ that S V=推論…@what can be inferred from=從…可推論出什麼@infer 聽者推論；imply 說者暗示\n\
inference@~ from N=由…得出的推論:the evidence@@draw an inference=推論;make an inference=推斷\n\
inferior@~ to N=比…差:others, the original@@feel inferior=感到自卑;of inferior quality=品質差@用 to，不用 than\n\
inferiority@@@an inferiority complex=自卑感;a sense of inferiority=自卑感\n\
infest@be ~ed with N=充滿（害蟲等）:rats, fleas@@shark-infested waters=鯊魚出沒的水域\n\
infinite@@@infinite possibilities=無限可能;infinite patience=無比的耐心@反義字 finite\n\
inflate@@@inflate a balloon=把氣球充氣;inflate prices=哄抬價格\n\
inflation@@@control inflation=控制通膨;the inflation rate=通膨率;rising inflation=上升的通膨@不可數\n\
inflict@~ N on N=把（痛苦、損害）加諸:pain, others\n\
influence@~ on N=對…的影響:children, his life;~ over N=對…的影響力:others;under the ~ of N=在…的影響下:alcohol@@have an influence on=對…有影響;a good influence=好的影響;be influenced by=受…影響@動詞及物：influence sb.，不加 on\n\
influential@~ in N=在…有影響力:politics, making the decision@@an influential figure=有影響力的人物\n\
influenza@@@avian influenza=禽流感;an influenza virus=流感病毒@簡稱 flu\n\
inform@~ sb. of N=通知某人:the change, the news;~ sb. about N=告知某人關於:the plan@~ sb. that S V=通知某人…@well-informed=消息靈通的;keep sb. informed=隨時告知某人\n\
informal@@@informal clothes=便服;informal English=非正式英文@反義字 formal\n\
information@~ about N=關於…的資訊:the trip, him;~ from N=來自…的資訊:the Internet;~ on N=關於…的資訊:the subject;for more ~=欲知更多資訊@@provide information=提供資訊;important information=重要資訊;a piece of information=一則資訊;gather information=蒐集資訊;personal information=個人資料;share information=分享資訊@不可數，不加 s\n\
informational@@@an informational website=資訊網站;informational materials=資訊資料\n\
informative@@@an informative article=有知識性的文章;interesting and informative=有趣又有內容\n\
infrastructure@@@build infrastructure=建設基礎設施;transport infrastructure=交通建設;public infrastructure=公共建設@不可數\n\
ingenious@@@an ingenious idea=絕妙的點子;an ingenious device=精巧的裝置\n\
ingenuity@@@human ingenuity=人類的巧思;use one's ingenuity=發揮巧思\n\
ingredient@~ of N=…的成分:the soup;~ for N=…的要素、材料:success, the cake@@the main ingredient=主要成分;fresh ingredients=新鮮食材\n\
inhabit@be inhabited by N=有…居住:tribes, birds@@an uninhabited island=無人島@及物，不加 in\n\
inhabitant@~ of N=…的居民:the island\n\
inherent@~ in N=…固有的:the job, human nature@@inherent risks=固有的風險\n\
inherently@@@inherently dangerous=本質上危險的;inherently unfair=本來就不公平的\n\
inherit@~ N from sb.=從某人繼承:his father, his grandmother@@inherit a fortune=繼承財產\n\
initial@@@the initial stage=初期;an initial response=最初的反應\n\
initially@@@initially planned=最初計畫的;be initially V-pp=起初被\n\
initiate@~ sb. into N=引領某人加入:the club@@initiate a conversation=開啟對話;initiate a project=發起計畫\n\
initiative@on one's own ~=主動地@~ to V=做…的倡議@take the initiative=採取主動;show initiative=展現主動性\n\
inject@~ N into N=把…注射到:the drug, his arm;~ sb. with N=為某人注射:insulin@@inject new life into=為…注入活力\n\
injection@~ of N=…的注射、投入:insulin, cash@@give sb. an injection=幫某人打針\n\
injure@be injured in N=在…中受傷:the accident@@seriously injured=重傷;get injured=受傷;the injured=傷者\n\
injury@~ to N=…受傷:the head, his knee@@suffer an injury=受傷;a serious injury=重傷;escape injury=沒有受傷;recover from an injury=傷勢復原\n\
injustice@~ against N=對…的不公:women@@fight injustice=對抗不公;do sb. an injustice=對某人不公平\n\
ink@in ~=用墨水@@an ink cartridge=墨水匣;red ink=赤字；紅墨水;an ink painting=水墨畫\n\
inland@@@inland areas=內陸地區;move inland=往內陸移動;an inland sea=內海\n\
inn@@@a country inn=鄉村旅店;stay at an inn=住小旅館\n\
innate@@@an innate ability=天生的能力;innate talent=天分\n\
inner@@@inner peace=內心的平靜;inner beauty=內在美;the inner circle=核心圈子\n\
inning@@@the ninth inning=第九局;extra innings=延長賽\n\
innocence@@@prove one's innocence=證明清白;childhood innocence=童年的天真\n\
innocent@~ of N=無罪的:the crime@@innocent people=無辜的人;prove sb. innocent=證明某人清白\n\
innocently@@@smile innocently=天真地笑\n\
innovation@~ in N=…的創新:technology, education@@technological innovation=科技創新;encourage innovation=鼓勵創新\n\
innovative@@@an innovative idea=創新的點子;an innovative design=創新設計\n\
innumerable@@@innumerable times=無數次\n\
input@~ into N=對…的投入:the project;~ from N=來自…的意見:users@@input data=輸入資料\n\
inquire@~ about N=詢問:the price;~ into N=調查:the case;~ after sb.=問候:your mother\n\
inquiry@~ into N=對…的調查:the accident;~ about N=關於…的詢問:the job@@make inquiries=打聽;scientific inquiry=科學探究\n\
inquisitive@~ about N=對…好奇:nature@@an inquisitive mind=好奇的心\n\
insane@@@go insane=發瘋;drive sb. insane=把某人逼瘋\n\
inscription@~ on N=…上的銘文:the stone@@carve an inscription=刻銘文\n\
insect@@@an insect bite=蟲咬;insect repellent=防蚊液;eat insects=吃昆蟲\n\
insecticide@@@spray insecticide=噴殺蟲劑\n\
insecure@~ about N=對…沒有安全感:her looks@@feel insecure=沒有安全感\n\
insensitive@~ to N=對…不敏感、不在乎:others' feelings, pain@@an insensitive remark=不體貼的話\n\
inseparable@~ from N=與…分不開:his success@@inseparable friends=形影不離的朋友\n\
insert@~ N into N=把…插入:a coin, the machine@@insert a card=插入卡片\n\
inside@~ N=在…裡面:the house, the box@@inside out=裡外相反；徹底地;go inside=進去裡面;look inside=往裡面看\n\
insight@~ into N=對…的深入了解:human nature, the culture@@gain insight into=對…有深入了解;provide insight=提供見解\n\
insightful@@@an insightful comment=有見地的評論\n\
insist@~ on N/Ving=堅持:paying the bill, the truth@~ that S (should) V=堅持要求…;~ that S V=堅稱…@insist on one's own way=堅持己見@insist on 後面接 Ving；persist 用 in\n\
insistence@~ on N/Ving=對…的堅持:quality, paying;at one's ~=在某人堅持下\n\
insomnia@@@suffer from insomnia=失眠\n\
inspect@~ N for N=檢查…找出:the car, damage@@inspect closely=仔細檢查\n\
inspection@on closer ~=仔細檢查後@@carry out an inspection=進行檢查;a safety inspection=安全檢查\n\
inspector@@@a police inspector=警探;a health inspector=衛生稽查員;a ticket inspector=查票員\n\
inspiration@~ for N=…的靈感:the novel;~ from N=來自…的靈感:nature;~ to sb.=激勵某人的人事物:young people@@a source of inspiration=靈感來源;find inspiration in=在…找到靈感\n\
inspirational@@@an inspirational speech=激勵人心的演講\n\
inspire@be inspired by N=受…啟發:nature, his teacher;~ N in sb.=激起某人的:hope;~ sb. with N=使某人產生:confidence@~ sb. to V=激勵某人做@an inspiring story=激勵人心的故事\n\
inspiring@@@an inspiring story=激勵人心的故事;an inspiring teacher=啟發人的老師\n\
instability@@@political instability=政治不穩定\n\
install@~ N on N=把…安裝在:the computer, the roof;~ N in N=把…裝在:the classroom@@install an app=安裝應用程式;install software=安裝軟體\n\
installation@~ of N=…的安裝:cameras@@an installation fee=安裝費;an art installation=裝置藝術\n\
installment@in ~s=分期:pay@@monthly installments=每月分期付款\n\
instance@for ~=例如;~ of N=…的實例:abuse@@in the first instance=首先\n\
instant@in an ~=一瞬間;for an ~=片刻@the ~ (that) S V=一…就…@instant noodles=泡麵;instant messaging=即時通訊;an instant success=一炮而紅\n\
instantly@@@die instantly=當場死亡;instantly recognize=立刻認出\n\
instead@~ of N/Ving=而不是、代替:coffee, going out@@Let's stay home instead.=我們改留在家吧@instead 副詞可單獨用；instead of 後面接名詞或 Ving\n\
instinct@by ~=憑本能;~ for N=…的本能:survival@~ to V=做…的本能@trust one's instincts=相信直覺;a natural instinct=天生的本能\n\
instinctive@@@an instinctive reaction=本能反應\n\
institute@@@a research institute=研究機構\n\
institution@@@an educational institution=教育機構;a financial institution=金融機構\n\
institutional@@@institutional change=制度的改變\n\
instruct@~ sb. in N=教某人:English;~ sb. on N=指導某人:how to use it@~ sb. to V=指示某人做;as ~ed=依照指示\n\
instruction@~ on N=關於…的指示、教學:how to use it;~s for N/Ving=…的說明:use, cooking@@read the instructions=看說明;follow the instructions=遵照指示;give instructions=下指示\n\
instructor@@@a driving instructor=駕訓教練;a swimming instructor=游泳教練;a fitness instructor=健身教練\n\
instrument@~ for N/Ving=…的儀器:measuring heat;~ of N=…的工具:change@@play an instrument=演奏樂器;a musical instrument=樂器\n\
instrumental@~ in N/Ving=對…有很大幫助:the success, raising money@@instrumental music=器樂\n\
insulation@~ against N=對…的隔絕:the cold, noise@@heat insulation=隔熱;sound insulation=隔音\n\
insult@~ to N=對…的侮辱:my family@@add insult to injury=雪上加霜;take it as an insult=當作侮辱\n\
insulting@~ to N=對…侮辱:women@@an insulting remark=侮辱的話\n\
insurance@~ on N=…的保險:the car;~ against N=防…的保險:fire@@health insurance=健康保險;an insurance company=保險公司;buy insurance=買保險@不可數\n\
insure@~ N against N=為…投保…險:the house, fire@@be fully insured=全額投保\n\
intact@@@remain intact=保持完整;keep N intact=使…保持完整\n\
intake@~ of N=…的攝取:salt, water@@daily calorie intake=每日熱量攝取\n\
integral@~ to N=對…不可或缺:the plan@@an integral part of=…不可或缺的部分\n\
integrate@~ N into N=把…融入:the course, society;~ with N=與…融合:local people\n\
integration@~ of N into N=把…融入:technology, teaching@@social integration=社會融合\n\
integrity@with ~=正直地@@a man of integrity=正直的人;academic integrity=學術誠信\n\
intellect@@@a person of great intellect=非常聰明的人\n\
intellectual@@@intellectual property=智慧財產;intellectual ability=智力\n\
intelligence@@@artificial intelligence=人工智慧;an intelligence test=智力測驗;human intelligence=人類智慧\n\
intelligent@@@an intelligent child=聰明的孩子;highly intelligent=非常聰明;artificial intelligence=人工智慧\n\
intelligently@@@speak intelligently=談吐有見識\n\
intelligible@~ to N=…能理解的:beginners@@barely intelligible=幾乎聽不懂的\n\
intend@be intended for N=是為…設計的:children, beginners;be intended as N=本意是:a joke@~ to V=打算做;~ sb. to V=打算讓某人做\n\
intense@@@intense heat=酷熱;intense pressure=極大壓力;intense competition=激烈競爭;intense pain=劇痛\n\
intensely@@@intensely hot=極熱的;stare intensely=緊盯\n\
intensify@@@intensify the conflict=加劇衝突;intensify one's efforts=加倍努力\n\
intensity@@@high-intensity exercise=高強度運動;the intensity of the light=光的強度\n\
intensive@@@an intensive course=密集課程;intensive care=加護;intensive training=密集訓練\n\
intensively@@@study intensively=密集學習;intensively farmed=集約耕作的\n\
intent@~ on N/Ving=專心於；決意:winning;with ~ to V=意圖做:kill@@for all intents and purposes=幾乎等於\n\
intention@with the ~ of Ving=抱著做…的意圖:helping@have no ~ of Ving=無意做…;~ to V=做…的打算@good intentions=好意;without intention=無意地\n\
intentionally@@@intentionally or not=有意無意;intentionally hurt=故意傷害\n\
intently@@@listen intently=專注地聽;stare intently=凝視\n\
interact@~ with N=與…互動:others, the environment@@interact face to face=面對面互動\n\
interaction@~ with N=與…的互動:animals;~ between A and B=A 與 B 的互動:teachers and students@@social interaction=社交互動;human interaction=人際互動\n\
interactive@@@an interactive game=互動遊戲;interactive learning=互動式學習\n\
intercept@@@intercept a message=攔截訊息;intercept the ball=抄截球\n\
interchangeable@~ with N=可與…互換:each other@@interchangeable parts=可互換的零件\n\
interchangeably@~ with N=與…互換:another word@@be used interchangeably=可互換使用\n\
interest@~ in N/Ving=對…的興趣:music, learning;of ~ to sb.=使某人感興趣:students;~ on N=…的利息:the loan;in the ~ of N=為了…的利益:safety@@have an interest in=對…有興趣;take an interest in=對…感興趣;lose interest in=對…失去興趣;a place of interest=名勝;show interest in=對…表示興趣\n\
interested@~ in N/Ving=對…有興趣:art, learning more@~ to V=很想（聽到、知道）@get interested in=開始對…感興趣;deeply interested=非常感興趣@人用 interested，事物用 interesting\n\
interesting@~ to sb.=對某人來說有趣:me@it is ~ to V=做…很有趣;it is ~ that S V=…很有意思@find N interesting=覺得…有趣;an interesting fact=有趣的事實\n\
interestingly@@@interestingly enough=有趣的是@放句首，後面加逗號\n\
interfere@~ with N=妨礙:his work, sleep;~ in N=干涉:others' business, politics@@@干涉別人的事用 in，妨礙事情進行用 with\n\
interference@~ in N=對…的干涉:family affairs;~ with N=妨礙:his work@@without interference=不受干擾\n\
interior@in the ~ of N=在…內部:the house@@interior design=室內設計;an interior designer=室內設計師\n\
intermediate@@@an intermediate level=中級;intermediate learners=中級學習者\n\
internal@~ to N=在…內部的:the company@@internal organs=內臟;internal conflict=內心衝突;internal injuries=內傷\n\
international@@@international trade=國際貿易;an international airport=國際機場;an international student=國際學生;international relations=國際關係\n\
internet@on the ~=在網路上;over the ~=透過網路@@surf the Internet=上網;access the Internet=連上網路;Internet addiction=網路成癮;connect to the Internet=連上網路\n\
interpersonal@@@interpersonal skills=人際技巧;interpersonal relationships=人際關係\n\
interpret@~ N as N=把…理解為:a sign of weakness;~ for sb.=替某人口譯:the president@@interpret a poem=詮釋一首詩;interpret data=解讀資料\n\
interpretation@~ of N=對…的詮釋:the poem, the law, dreams@@be open to interpretation=可以有不同解讀\n\
interpreter@@@a sign language interpreter=手語翻譯員@interpreter 口譯；translator 筆譯\n\
interrupt@~ sb. with N=用…打斷某人:questions;be interrupted by N=被…打斷:a phone call@@sorry to interrupt=抱歉打擾\n\
interruption@without ~=不中斷地:work@@frequent interruptions=頻繁的打斷\n\
intersect@~ with N=與…交叉:Main Street\n\
intersection@at an ~=在十字路口;~ of A and B=A 與 B 的交叉口:Main Street and First Avenue\n\
interval@at regular ~s=每隔固定時間;at ~s of N=每隔:two hours\n\
intervene@~ in N=介入:the dispute;~ between A and B=在 A、B 間調停:the two boys\n\
intervention@~ in N=對…的介入:the war@@government intervention=政府干預;medical intervention=醫療介入\n\
interview@~ with sb.=與某人的訪談:the star;~ for N=…的面試:a job;be interviewed for N=參加…的面試:the position@@a job interview=求職面試;give an interview=接受訪問;conduct an interview=進行訪談\n\
interviewee@@@a nervous interviewee=緊張的受訪者\n\
interviewer@@@impress the interviewer=給面試官好印象\n\
intimacy@~ with N=與…的親密:friends@@physical intimacy=肢體親密\n\
intimate@~ with N=與…親密:his friend@@an intimate friend=密友;an intimate relationship=親密關係\n\
intimately@~ with N=與…密切:music, the area@@intimately related=密切相關;know sb. intimately=跟某人很熟\n\
intimidate@~ sb. into Ving=恐嚇某人做:signing it;be intimidated by N=被…嚇到:the crowd\n\
intimidation@@@threats and intimidation=威脅恐嚇\n\
into@~ N=進入；變成:the room, ice@@turn into=變成;look into=調查;be into=熱愛…;run into=偶然遇到;divide into=分成;come into being=產生\n\
intolerant@~ of N=無法容忍:other views, milk\n\
intonation@@@rising intonation=上揚語調;falling intonation=下降語調;stress and intonation=重音與語調\n\
intricate@@@intricate patterns=複雜精細的圖案;intricate details=複雜的細節\n\
intrigue@~d by N=對…深感興趣:the story@be intrigued to V=很想知道…@an intriguing question=引人入勝的問題\n\
intriguing@@@an intriguing question=引人好奇的問題\n\
introduce@~ N to sb.=把…介紹給某人:my parents, the class;~ oneself to sb.=向某人自我介紹:the class;~ N into N=把…引進:Taiwan, the school@@introduce a new product=推出新產品;introduce a law=提出法案@不說 introduce me him，要說 introduce him to me\n\
introduction@~ to N=…的介紹、入門:the book, biology;~ of N=…的引進:new technology@@give a brief introduction=簡單介紹;a self-introduction=自我介紹\n\
introductory@@@an introductory course=入門課程;an introductory offer=新上市優惠\n\
intrude@~ on N=打擾:his privacy;~ into N=侵入:our lives\n\
intruder@@@an unwelcome intruder=不速之客;catch an intruder=抓到入侵者\n\
intuition@@@trust one's intuition=相信直覺;by intuition=憑直覺\n\
intuitive@@@an intuitive feeling=直覺;an intuitive design=直覺式設計\n\
intuitively@@@know intuitively=憑直覺知道\n\
invade@@@invade sb.'s privacy=侵犯隱私;invade a country=入侵國家\n\
invader@@@foreign invaders=外來侵略者;fight off invaders=擊退侵略者\n\
invalid@@@an invalid password=無效的密碼\n\
invaluable@~ to N=對…非常寶貴:students;~ in Ving=在…非常有用:solving it@@invaluable experience=寶貴的經驗@invaluable ＝非常寶貴，不是「沒有價值」\n\
invariably@@S invariably V=總是…@almost invariably=幾乎總是\n\
invasion@~ of N=對…的入侵:the country, privacy@@an invasion of privacy=侵犯隱私\n\
invasive@@@invasive species=入侵物種\n\
invent@be invented by N=由…發明:Edison@@invent an excuse=編藉口;invent a machine=發明機器@invent 發明新東西；discover 發現本來就有的\n\
invention@~ of N=…的發明:the telephone, the Internet@@necessity is the mother of invention=需要為發明之母;a new invention=新發明\n\
inventive@@@an inventive mind=有創意的頭腦\n\
inventor@~ of N=…的發明者:the telephone@@a great inventor=偉大的發明家\n\
inventory@@@take inventory=盤點;an inventory of=…的清單;in inventory=有庫存\n\
invest@~ N in N=把…投資在:stocks, education;~ in N=投資:the company, yourself@@invest time and money=投入時間和金錢\n\
investigate@~ N for N=因…調查:fraud@@investigate a crime=調查犯罪;investigate the cause=調查原因\n\
investigation@~ into N=對…的調查:the accident;under ~=調查中;~ of N=對…的調查:the case@@a criminal investigation=刑事調查;carry out an investigation=進行調查;a police investigation=警方調查\n\
investigator@@@a private investigator=私家偵探;a crime investigator=刑事調查員;investigators found=調查人員發現\n\
investment@~ in N=對…的投資:education, stocks@@make an investment=投資;a good investment=划算的投資;return on investment=投資報酬\n\
investor@~ in N=…的投資人:the company@@foreign investors=外國投資人\n\
invisibility@@@an invisibility cloak=隱形斗篷\n\
invisible@~ to N=…看不見的:the naked eye@@become invisible=變得看不見;invisible ink=隱形墨水\n\
invitation@~ to N=…的邀請:the party, dinner;~ from sb.=來自某人的邀請:my boss@~ to V=做…的邀請@accept an invitation=接受邀請;decline an invitation=婉拒邀請;send an invitation=寄邀請函\n\
invite@~ sb. to N=邀請某人到:the party, dinner;~ sb. for N=邀某人（吃喝）:coffee@~ sb. to V=邀請某人做@be invited to=受邀參加…;an uninvited guest=不速之客\n\
inviting@@@an inviting smell=誘人的香味\n\
invoke@@@invoke the law=援引法律\n\
involve@~ sb. in N=使某人參與、牽連:the plan;be involved in N=參與、捲入:a fight, volunteer work;be involved with N=和…有關聯:a project, someone@~ Ving=包含、需要做@get involved in=參與…;deeply involved=深度參與@involve 後面接 Ving，不接 to V\n\
involvement@~ in N=對…的參與、牽連:the project, the crime;~ with N=與…的關係:the group@@parental involvement=家長參與\n\
inward@@@inward peace=內心的平靜\n\
iron@~ out N=解決:the problems@@iron a shirt=燙襯衫;rich in iron=富含鐵質;strike while the iron is hot=打鐵趁熱;cast iron=鑄鐵\n\
ironic@@it is ~ that S V=諷刺的是…@an ironic smile=諷刺的笑\n\
ironically@@@ironically enough=諷刺的是\n\
irony@~ of N=…的諷刺:the situation@the irony is that S V=諷刺的是…\n\
irregular@@@irregular verbs=不規則動詞;an irregular heartbeat=心律不整\n\
irrelevant@~ to N=與…無關:the topic@@an irrelevant question=不相關的問題\n\
irresponsible@~ of sb. to V=某人做…不負責任@@irresponsible behavior=不負責任的行為\n\
irrigation@@@an irrigation system=灌溉系統\n\
irritability@@@cause irritability=導致易怒\n\
irritable@@@feel irritable=煩躁易怒\n\
irritate@be irritated by N=被…激怒:the noise;be irritated at N=對…惱怒:his attitude;be irritated with sb.=對某人惱火:him@@irritate the skin=刺激皮膚\n\
irritation@~ with N=對…的惱怒:him;~ at N=對…的惱怒:the delay@@skin irritation=皮膚刺激\n\
island@~ of N=…島:Taiwan;on an ~=在島上@@a desert island=荒島;a tropical island=熱帶島嶼;an outlying island=離島\n\
isle@@@the British Isles=不列顛群島;a desert isle=荒島\n\
isolate@~ N from N=把…與…隔離:others, society;be isolated from N=與…隔絕:the outside world@@feel isolated=感到孤立;an isolated village=偏遠孤立的村莊\n\
isolated@~ from N=與…隔絕:the world@@an isolated village=偏僻的村莊;feel isolated=感到孤立\n\
isolation@in ~=孤立地:live;~ from N=與…隔離:the world@@social isolation=社交孤立\n\
issue@~ of N=…的議題、一期:health, the magazine;be ~d by N=由…發行、核發:the bank;~ N to sb.=發…給某人:visitors;at ~=爭論中的@@a social issue=社會議題;address an issue=處理問題;raise an issue=提出議題;take issue with=不同意…\n\
it@@it is adj. (for sb.) to V=做…是…的;it takes sb. time to V=某人花時間做;it is ... that S V=正是…（強調）@make it=做到、趕上;it seems that=似乎;it is said that=據說\n\
itch@~ for N=渴望:a fight@~ to V=很想做@itchy eyes=眼睛癢\n\
itchy@@@itchy skin=皮膚癢;itchy eyes=眼睛癢\n\
item@~ of N=一件…:clothing, news;~ on N=…上的項目:the list, the menu@@a news item=一則新聞;household items=居家用品;a collector's item=收藏品\n\
itinerary@on the ~=在行程上@@a travel itinerary=旅遊行程;plan an itinerary=規劃行程\n\
ivory@@@the ivory trade=象牙貿易;an ivory tower=象牙塔;ivory carving=象牙雕刻\n\
ivy@@@the Ivy League=常春藤聯盟;ivy-covered walls=爬滿常春藤的牆;poison ivy=毒藤\n\
jacket@@@a leather jacket=皮夾克;a life jacket=救生衣;a down jacket=羽絨外套\n\
jade@@@a jade bracelet=玉鐲;the Jadeite Cabbage=翠玉白菜;Jade Mountain=玉山\n\
jail@in ~=坐牢:for theft@@go to jail=入獄;be sent to jail=被關\n\
jam@be jammed with N=塞滿:cars;~ N into N=把…塞進:the bag@@a traffic jam=塞車;strawberry jam=草莓醬;be stuck in a jam=陷入困境\n\
janitor@@@a school janitor=學校工友\n\
january@in January=在1月;on January N=在1月某日:3, 10@@early January=1月初;late January=1月底@有日期用 on，只有月份用 in\n\
jar@~ of N=一罐…:jam, honey@@a glass jar=玻璃罐;a cookie jar=餅乾罐\n\
jasmine@@@jasmine tea=茉莉花茶;jasmine rice=泰國香米\n\
jaw@@@one's jaw drops=驚訝得下巴掉下來\n\
jaywalk@@@be fined for jaywalking=因亂穿馬路被罰\n\
jazz@~ up N=使更有趣、有活力:the room@@jazz music=爵士樂;a jazz band=爵士樂團;all that jazz=諸如此類\n\
jealous@~ of N=嫉妒:her success, his brother@@make sb. jealous=使某人嫉妒@jealous 有「不甘心」；envious 是羨慕\n\
jealousy@~ of N=對…的嫉妒:her success;out of ~=出於嫉妒\n\
jeans@@@a pair of jeans=一條牛仔褲;wear jeans=穿牛仔褲;blue jeans=藍色牛仔褲@恆複數\n\
jeep@@@a jeep tour=吉普車之旅;drive a jeep=開吉普車\n\
jelly@@@peanut butter and jelly=花生醬加果醬;a jellyfish=水母;turn to jelly=（腿）發軟\n\
jeopardize@@@jeopardize one's career=危及事業;jeopardize safety=危及安全\n\
jerk@@@with a jerk=猛然一動;what a jerk=真是混蛋\n\
jet@@@jet lag=時差;a private jet=私人飛機;a fighter jet=戰鬥機;a jet engine=噴射引擎\n\
jewel@@@the jewel in the crown=最珍貴的部分;precious jewels=珍貴珠寶\n\
jewelry@@@a piece of jewelry=一件首飾;wear jewelry=戴首飾;gold jewelry=金飾@不可數\n\
jigsaw@@@a jigsaw puzzle=拼圖\n\
jingle@@@jingle bells=叮噹鈴聲;an advertising jingle=廣告歌;jingle one's keys=把鑰匙弄得叮噹響\n\
job@~ as N=當…的工作:a waiter;~ of Ving=做…的工作:cleaning;out of a ~=失業;on the ~=工作中@it is one's ~ to V=做…是某人的工作@find a job=找工作;take a job=接下工作;a job interview=工作面試;get a job=找到工作;apply for a job=應徵工作;lose one's job=失業;a part-time job=打工;quit one's job=辭職;do a good job=做得好;job opportunity=工作機會;a well-paid job=高薪的工作@job 可數；work 不可數\n\
jockey@~ for N=爭奪:position@@a disc jockey=音樂主持人（DJ）;a horse jockey=騎師\n\
jog@@@go jogging=去慢跑;jog sb.'s memory=喚起某人的記憶;a morning jog=晨跑\n\
join@~ in N=參與（活動）:the fun, the discussion;~ sb. in N/Ving=和某人一起:singing;~ sb. for N=和某人一起（用餐）:dinner@@join a club=加入社團;join the army=從軍;join hands=攜手合作@加入團體 join；參加活動 join in／take part in\n\
joint@@@a joint effort=共同努力;a joint venture=合資企業\n\
jointly@@@jointly own=共同擁有;jointly responsible=共同負責的\n\
joke@~ about N=拿…開玩笑:his hair;as a ~=當作玩笑@@tell a joke=講笑話;play a joke on=捉弄…;you must be joking=你在開玩笑吧;make jokes=開玩笑\n\
jolly@@@a jolly man=快活的人;jolly good=非常好（英式）\n\
jot@~ down N=匆匆記下:notes, the number\n\
journal@~ on N=關於…的期刊:medicine@@keep a journal=寫日誌;an academic journal=學術期刊\n\
journalism@@@study journalism=讀新聞;investigative journalism=調查報導;citizen journalism=公民新聞\n\
journalist@@@a freelance journalist=自由撰稿記者;an investigative journalist=調查記者;a TV journalist=電視記者\n\
journey@~ to N=到…的旅程:the south;~ from A to B=從 A 到 B 的旅程@@go on a journey=去旅行;a long journey=漫長的旅程;have a safe journey=一路平安\n\
joy@with ~=高興地;~ of N/Ving=…的喜悅:reading;for ~=因為高興:jump@@jump for joy=高興得跳起來;tears of joy=喜悅的淚水;bring joy to=為…帶來歡樂\n\
joyful@@@a joyful occasion=歡樂的場合\n\
joyous@@@a joyous occasion=歡樂的場合\n\
judge@~ N by N=以…判斷:its cover, looks;judging from N=從…來判斷:his accent@~ whether S V=判斷是否…@don't judge a book by its cover=不要以貌取人;as far as I can judge=據我判斷\n\
judgment@~ about N=關於…的判斷:people;in sb.'s ~=依某人判斷@@make a judgment=做判斷;use one's judgment=運用判斷力;lack of judgment=缺乏判斷力\n\
judgmental@~ about N=對…愛批評:others\n\
judicial@@@the judicial system=司法制度;judicial reform=司法改革;judicial independence=司法獨立\n\
jug@~ of N=一壺…:water, milk@@a milk jug=牛奶壺\n\
juice@@@orange juice=柳橙汁;fresh juice=鮮榨果汁;a glass of juice=一杯果汁\n\
juicy@@@a juicy peach=多汁的桃子;juicy gossip=精采的八卦;fresh and juicy=新鮮多汁\n\
july@in July=在7月;on July N=在7月某日:3, 10@@early July=7月初;late July=7月底@有日期用 on，只有月份用 in\n\
jump@~ into N=跳進:the pool;~ to N=跳到；貿然下:one's feet, conclusions;~ over N=跳過:the fence;~ at N=抓住（機會）:the chance@@jump for joy=雀躍;jump the queue=插隊;jump rope=跳繩\n\
junction@at the ~ of N=在…的交會處:two roads\n\
june@in June=在6月;on June N=在6月某日:3, 10@@early June=6月初;late June=6月底@有日期用 on，只有月份用 in\n\
jungle@in the ~=在叢林裡@@the law of the jungle=弱肉強食;a concrete jungle=水泥叢林;jungle animals=叢林動物\n\
junior@~ to sb.=比某人資淺、年幼:him@@junior high school=國中@比較用 to，不用 than\n\
junk@@@junk food=垃圾食物;junk mail=垃圾郵件;a pile of junk=一堆廢物@不可數\n\
jury@on a ~=擔任陪審員@@a jury trial=陪審團審判;a member of the jury=陪審員;the jury is still out=尚無定論\n\
just@@@just like=就像;just now=剛才;just in case=以防萬一;just because=只因為;just as=正如；正當;only just=剛剛才\n\
justice@@@social justice=社會正義;bring sb. to justice=將某人繩之以法\n\
justification@~ for N=…的正當理由:violence\n\
justify@~ N to sb.=向某人證明有理:his boss@be justified in Ving=有理由做@the end justifies the means=為達目的不擇手段;justify one's actions=為行為辯解\n\
justly@@@justly famous=實至名歸的\n\
juvenile@@@juvenile delinquency=少年犯罪;juvenile crime=少年犯罪;a juvenile court=少年法庭;juvenile behavior=幼稚行為\n\
kangaroo@@@a baby kangaroo=小袋鼠\n\
keen@~ on N/Ving=熱衷於:sports, playing chess@~ to V=很想做@a keen eye=敏銳的眼光;a keen interest in=對…濃厚的興趣\n\
keenly@@@keenly aware of=深切意識到;keenly interested=極有興趣的\n\
keep@~ N from Ving=阻止…:falling;~ N from sb.=對某人隱瞞:me;~ up with N=跟上:the class, the news;~ away from N=遠離:the fire;~ on Ving=持續做:trying;~ in touch with sb.=與某人保持聯絡:old friends;~ to N=遵守:the rules@~ Ving=持續做;~ N adj./Ving=使…保持…@keep one's distance=保持距離;keep an eye on=看著…;keep a pet=養寵物;keep one's word=守信用;keep a diary=寫日記;keep a promise=守信;keep a secret=保密;keep in mind=牢記;keep fit=保持健康@三態 keep-kept-kept\n\
keeper@@@a zoo keeper=動物園管理員;a shopkeeper=店主;a goalkeeper=守門員;a record keeper=記錄員\n\
ketchup@@@tomato ketchup=番茄醬;fries with ketchup=薯條配番茄醬\n\
kettle@@@put the kettle on=燒開水;an electric kettle=電熱水壺;the pot calling the kettle black=五十步笑百步;a different kettle of fish=另一回事\n\
key@~ to N/Ving=…的關鍵、鑰匙:success, the door, solving it@@play a key role=扮演關鍵角色;a key factor=關鍵因素;key words=關鍵字@to 是介係詞，接 N/Ving\n\
keyboard@@@a computer keyboard=電腦鍵盤;play the keyboard=彈電子琴;a keyboard shortcut=鍵盤快捷鍵\n\
keyword@@@search by keyword=用關鍵字搜尋\n\
kick@~ off N=開始:the event;~ sb. out of N=把某人趕出:the team@@kick the habit=戒掉習慣;kick a ball=踢球\n\
kid@@@just kidding=開玩笑的;kid's meal=兒童餐;no kidding=不是開玩笑;a college kid=大學生\n\
kidnap@@@be kidnapped by=被…綁架;a kidnapped child=被綁架的孩子\n\
kidnapper@@@the kidnappers demand=綁匪要求\n\
kidney@@@kidney disease=腎臟病;a kidney transplant=腎臟移植;kidney stones=腎結石;kidney failure=腎衰竭\n\
kill@~ off N=使滅絕:the fish@@kill time=打發時間;kill two birds with one stone=一舉兩得;be killed in=在…中喪生\n\
killer@@@a serial killer=連環殺手;a pain killer=止痛藥;a killer whale=虎鯨;the number one killer=頭號殺手\n\
kilogram@@@weigh fifty kilograms=重五十公斤;per kilogram=每公斤@縮寫 kg\n\
kilometer@@@square kilometers=平方公里;kilometers per hour=時速…公里@縮寫 km\n\
kin@~ to N=與…有親屬關係、類似:me@@next of kin=最近的親屬;kith and kin=親友\n\
kind@~ of N=…的種類:music;~ to N=對…親切:animals, others;~ of adj.=有點…:tired@it is ~ of sb. to V=某人做…真好心@all kinds of=各種…;in kind=以同樣方式;one of a kind=獨一無二\n\
kindergarten@in ~=在讀幼兒園@@go to kindergarten=上幼兒園;a kindergarten teacher=幼兒園老師\n\
kindle@@@kindle a fire=生火;kindle one's interest=激發興趣\n\
kindly@@~ V=請…（客氣）@take kindly to=樂於接受（多用否定）\n\
kindness@out of ~=出於善意@@an act of kindness=善行;show kindness to=善待\n\
king@~ of N=…之王、國王:England, the jungle@@king of the hill=霸主;live like a king=過國王般的生活\n\
kingdom@@@the United Kingdom=英國;the animal kingdom=動物界;rule a kingdom=統治王國\n\
kinship@~ with N=與…的親近感@@kinship ties=親屬關係\n\
kiss@~ sb. on N=親某人的:the cheek@kiss sb. goodbye=吻別某人\n\
kit@@@a first-aid kit=急救箱;a tool kit=工具組;a repair kit=修理工具組\n\
kitchen@in the ~=在廚房裡@@kitchen knife=菜刀\n\
kite@@@fly a kite=放風箏;go fly a kite=走開、別煩我\n\
kitten@@@a stray kitten=流浪小貓\n\
knee@on one's ~s=跪著@@fall to one's knees=跪下;a knee injury=膝蓋受傷;bend one's knees=彎曲膝蓋\n\
kneel@~ down=跪下@@kneel in prayer=跪著禱告@三態 kneel-knelt-knelt\n\
knife@with a ~=用刀子@@a kitchen knife=菜刀;a knife and fork=刀叉\n\
knight@@@a knight in shining armor=白馬王子、救星;be knighted=被封爵\n\
knit@@@knit a sweater=織毛衣;a close-knit family=關係緊密的家庭\n\
knob@@@a door knob=門把;turn the knob=轉動把手;a volume knob=音量旋鈕\n\
knock@~ on N=敲:the door;~ over N=撞倒:the glass;~ out N=擊昏；淘汰:the opponent;~ down N=撞倒、拆除:the wall;~ at N=敲:the door@@knock on wood=希望好運;knock it off=住手;a knock at the door=敲門聲\n\
knot@@@tie a knot=打結;tie the knot=結婚\n\
know@~ about N=知道關於…的事:the plan;~ of N=聽說過:a good doctor;be known for N=因…出名:its food;be known as N=被稱為、以…身分出名:the City of Light;be known to N=為…所知:everyone@~ how to V=知道如何做;~ that S V=知道…;~ better than to V=不至於笨到做@as we all know=眾所皆知;as far as I know=據我所知;let sb. know=告訴某人;get to know=認識;you never know=很難說@known for 接特色；known as 接身分／別名；known to 接對象\n\
know-how@@@technical know-how=專業技術@不可數\n\
knowledge@~ of N=對…的知識:English, computers;~ about N=關於…的知識:plants;to sb.'s ~=據某人所知@@gain knowledge=獲得知識;general knowledge=常識;knowledge is power=知識就是力量;common knowledge=眾所周知的事@不可數，但可說 a good knowledge of\n\
knowledgeable@~ about N=對…很了解:wine, history\n\
koala@@@a koala bear=無尾熊\n\
lab@in the ~=在實驗室@@lab animals=實驗動物;a lab coat=實驗袍;a language lab=語言教室;a lab test=化驗\n\
label@~ N as N=把…貼上…的標籤:a failure, lazy;~ N with N=在…標上:names@@a warning label=警告標示;food labels=食品標示\n\
labor@@@labor force=勞動力;child labor=童工;manual labor=勞力工作;labor costs=勞力成本;labor-saving=省力的\n\
laboratory@in the ~=在實驗室@@laboratory tests=實驗室檢驗;laboratory animals=實驗動物\n\
laborer@@@a farm laborer=農場工人;manual laborers=勞力工作者\n\
laborious@@@a laborious task=費力的工作\n\
lace@~ up N=繫好（鞋帶）:his boots@@shoe laces=鞋帶;a lace dress=蕾絲洋裝\n\
lack@~ of N=缺乏…:sleep, money, confidence;for ~ of N=因缺乏:time;be lacking in N=缺乏:confidence@@lack confidence=缺乏自信;lack experience=缺乏經驗;a lack of interest=缺乏興趣@動詞及物不加 of；名詞才用 lack of\n\
lad@@@a young lad=小夥子;the lads=哥兒們\n\
ladder@@@climb the ladder=爬梯子;the career ladder=職涯階梯;the social ladder=社會階層\n\
lady@@@ladies first=女士優先;the First Lady=第一夫人;an old lady=老太太;ladies and gentlemen=各位先生女士\n\
ladybug@@@a red ladybug=紅色瓢蟲\n\
lag@~ behind N=落後:other countries@@jet lag=時差;a time lag=時間差\n\
lagoon@@@a blue lagoon=藍色潟湖\n\
lake@by the ~=在湖邊;on the ~=在湖上@@Sun Moon Lake=日月潭;at the lake=在湖邊\n\
lamb@@@a leg of lamb=羊腿;lamb chops=羊排;like a lamb=溫馴地;a sacrificial lamb=犧牲品\n\
lament@~ over/for N=為…哀悼@@lament the loss of=哀嘆失去\n\
lamp@@@a desk lamp=檯燈;a street lamp=路燈;turn on the lamp=開燈\n\
land@~ on N=降落在:the moon;by ~=走陸路@@land a job=找到工作;land safely=安全降落;a piece of land=一塊地;farm land=農地\n\
landfill@@@a landfill site=垃圾掩埋場;end up in landfills=最後進了掩埋場\n\
landing@@@an emergency landing=緊急迫降;a safe landing=安全降落\n\
landlady@@@one's landlady=某人的女房東\n\
landlocked@@@a landlocked country=內陸國\n\
landlord@@@one's landlord=某人的房東;landlords and tenants=房東與房客\n\
landmark@~ in N=…的里程碑:medicine@@a famous landmark=著名地標\n\
landmine@@@step on a landmine=踩到地雷\n\
landscape@@@a landscape painting=風景畫;a beautiful landscape=美麗的風景;the political landscape=政治局勢\n\
landslide@@@win by a landslide=壓倒性勝利;trigger a landslide=引發山崩\n\
lane@@@a bike lane=自行車道;the fast lane=快車道;change lanes=變換車道;memory lane=回憶\n\
language@@@a second language=第二語言;speak a language=說一種語言;body language=肢體語言;a foreign language=外語;one's first language=母語;sign language=手語;a language barrier=語言障礙\n\
lantern@@@the Lantern Festival=元宵節;release sky lanterns=放天燈;a paper lantern=紙燈籠\n\
lap@on one's ~=在某人大腿上@@a lap of the track=跑道一圈;a laptop=筆電;the final lap=最後一圈\n\
large@~ in number=數量多@@a large number of=大量的…（可數）;a large company=大公司;on a large scale=大規模地;a large sum of money=一大筆錢;a large collection of=大量收藏的;a large amount of=大量的…（不可數）;by and large=大體上;at large=逍遙法外；整體\n\
largely@~ because of N=主要因為:the weather@largely because S V=主要因為…@largely due to=主要由於;depend largely on=主要取決於\n\
larva@@@insect larvae=昆蟲幼蟲@複數 larvae\n\
laser@@@a laser beam=雷射光束;laser surgery=雷射手術;a laser printer=雷射印表機;a laser pointer=雷射筆\n\
lash@~ out at N=猛烈抨擊:critics\n\
last@~ for N=持續:two hours, years;at ~=終於;~ until N=持續到:midnight@the ~ N to V=最不可能做…的人@last week=上週;last long=持久;the night before last=前天晚上;last but not least=最後同樣重要的;last minute=最後一刻\n\
lastly@@@and lastly=最後@放句首，列舉最後一項\n\
late@~ for N=…遲到:school, the meeting;of ~=最近@it is too ~ to V=要做…太晚了@stay up late=熬夜;sooner or later=遲早;better late than never=晚做總比不做好;later on=後來;too late=太遲@late 晚；lately 最近\n\
lately@@@have you been busy lately=你最近忙嗎@常跟現在完成式一起用；late 遲、晚\n\
later@~ than N=比…晚:expected@@later on=後來;two years later=兩年後;sooner or later=遲早;see you later=待會見;no later than=不晚於\n\
latest@@@the latest news=最新消息;at the latest=最晚;the latest technology=最新科技;the latest fashion=最新時尚\n\
latitude@@@latitude and longitude=緯度與經度;at a latitude of=在緯度…\n\
latter@the ~ of N=後者:the two@@the former … the latter=前者…後者;the latter half=後半段\n\
laugh@~ at N=嘲笑、因…笑:him, his joke;~ about N=笑談:it@@burst out laughing=突然大笑;laugh out loud=大聲笑;have a good laugh=笑得開心;he who laughs last laughs best=最後笑的人笑得最好\n\
laughter@@@burst into laughter=突然大笑;roar with laughter=放聲大笑;laughter is the best medicine=笑是最好的藥@不可數\n\
launch@~ N into N=把…發射到:space@@launch a campaign=發起活動;launch a new product=推出新產品;launch an attack=發動攻擊;launch a satellite=發射衛星\n\
laundry@@@do the laundry=洗衣服;a laundry basket=洗衣籃;hang out the laundry=晾衣服;a laundry list=一長串清單@不可數\n\
laurel@@@rest on one's laurels=安於現狀;a laurel wreath=桂冠\n\
lava@@@hot lava=熾熱的岩漿;a lava flow=熔岩流@不可數\n\
lavish@~ N on N=把…大量給:gifts, her@@a lavish meal=豐盛的一餐\n\
law@~ against N=禁止…的法律:smoking;against the ~=違法;by ~=依法;~ on N=關於…的法律:copyright@it is against the ~ to V=做…違法@violate the law=違反法律;break the law=犯法;obey the law=守法;pass a law=通過法律;law and order=法律與秩序\n\
lawful@@@lawful means=合法手段;a lawful owner=合法擁有者\n\
lawmaker@@@a senior lawmaker=資深立委;lawmakers voted=議員投票\n\
lawn@@@mow the lawn=割草;a lawn mower=割草機;a front lawn=前院草坪\n\
lawsuit@~ against N=對…的訴訟:the company@@file a lawsuit=提起訴訟;win a lawsuit=勝訴;settle a lawsuit=和解\n\
lawyer@@@a defense lawyer=辯護律師;hire a lawyer=請律師;consult a lawyer=諮詢律師\n\
lay@~ off sb.=裁員:workers;~ N on N=把…放在:the table;~ out N=陳列、規劃:a plan@@lay eggs=下蛋;lay the foundation=打基礎;lay emphasis on=強調…;lay the table=擺餐具@lay-laid-laid（放）；lie-lay-lain（躺）\n\
layer@~ of N=一層…:ozone, dust, snow@@the ozone layer=臭氧層;dress in layers=洋蔥式穿搭\n\
layman@@@in layman's terms=用白話說;to the layman=對外行人來說\n\
layoff@@@massive layoffs=大規模裁員@動詞分開寫 lay off\n\
layout@~ of N=…的格局、版面:the house, the page\n\
lazy@@be too ~ to V=懶得做@a lazy day=慵懶的一天\n\
lead@~ to N/Ving=導致、通往:success, trouble, losing money;~ sb. to N=帶某人到:the room;in the ~=領先@~ sb. to V=使某人做@lead a happy life=過快樂的生活;lead the way=帶路;take the lead=帶頭;a leading role=主角;leading cause of=…的主因@lead to 的 to 是介係詞；三態 lead-led-led\n\
leader@~ of N=…的領導者:the team, the country;~ in N=在…的領先者:technology@@a world leader=世界領袖;a natural leader=天生的領袖;group leader=組長;a born leader=天生的領袖\n\
leadership@under the ~ of sb.=在某人的領導下:Dr. Lin@@show leadership=展現領導力;leadership skills=領導能力\n\
leaf@@@turn over a new leaf=改過自新;fallen leaves=落葉@複數 leaves\n\
league@in ~ with N=與…勾結:the enemy;out of one's ~=高攀不起:she is@@a major league team=大聯盟球隊\n\
leak@~ into N=漏進:the river;~ out=洩漏出來;~ N to sb.=把（消息）洩漏給:the press@@a gas leak=瓦斯外洩\n\
leakage@@@a gas leakage=瓦斯外洩\n\
lean@~ against N=靠著:the wall;~ on N=倚靠；依賴:a stick, friends;~ over N=俯身越過:the table;~ toward N=傾向:his view@@lean forward=身體前傾;lean meat=瘦肉\n\
leap@~ to N=跳到:his feet;~ over N=跳過:the fence;~ in N=…的躍進:technology@@by leaps and bounds=突飛猛進;leap at the chance=抓住機會;leap to conclusions=太快下結論\n\
learn@~ from N=向…學習；從…學到:mistakes, others;~ about N=學習、得知:history;~ of N=得知:his death@~ to V=學會做;~ how to V=學習如何做;~ that S V=得知…@learn a language=學語言;learn a skill=學技能;learn N by heart=背下來;learn a lesson=學到教訓;live and learn=活到老學到老;lifelong learning=終身學習\n\
learned@@@a learned scholar=博學的學者@當形容詞唸兩個音節\n\
learner@@@a fast learner=學得快的人;a slow learner=學得慢的人;language learners=語言學習者\n\
learning@~ about N=學習關於…:nature@@the learning process=學習過程;a learning environment=學習環境;lifelong learning=終身學習;online learning=線上學習;distance learning=遠距學習\n\
lease@~ on N=…的租約:the apartment;~ N to sb.=把…租給:the land, farmers@@sign a lease=簽租約\n\
least@~ of N=…中最不重要的:my worries@@at least=至少;last but not least=最後但同樣重要;not in the least=一點也不;least of all=尤其不\n\
leather@@@a leather jacket=皮夾克;leather shoes=皮鞋;genuine leather=真皮\n\
leave@~ N in N=把…留在:the car;~ for N=出發前往:Japan, school;~ N for N=離開…前往:home, school;~ N to sb.=把…留給、交給某人:me;~ out N=遺漏:a word;~ N behind=留下、忘了帶;on ~=休假中@~ N Ving/adj.=讓…處於…狀態@tea leaves=茶葉;leave a message=留言;leave sb. alone=別煩某人;leave home=離家;ask for leave=請假;leave the door open=讓門開著@去某地用 leave for；三態 leave-left-left\n\
lecture@~ on N=…的演講:history;~ sb. about N=訓誡某人:his grades;~ to sb.=對…演講:students@@give a lecture=演講、講課;attend a lecture=聽講座\n\
lecturer@~ in N=…的講師:history@@a guest lecturer=客座講師;a university lecturer=大學講師\n\
left@on the ~=在左邊;to the ~ of N=在…的左邊:the bank@@turn left=左轉;be left with=剩下…;be left out=被冷落\n\
leftover@@@leftover food=剩菜;eat leftovers=吃剩菜@名詞用複數 leftovers\n\
leg@@@break a leg=祝演出成功;pull one's leg=開某人玩笑;cost an arm and a leg=非常昂貴;cross one's legs=翹腳\n\
legacy@~ of N=…的遺產:the war@@leave a legacy=留下遺產;a cultural legacy=文化遺產\n\
legal@@it is ~ to V=做…合法@take legal action=採取法律行動;legal advice=法律諮詢;the legal age=法定年齡\n\
legally@@@legally binding=具法律約束力的;legally responsible=負法律責任的\n\
legend@~ of N=…的傳說:the dragon;~ in N=…界的傳奇人物:basketball@@legend has it that=傳說…;an urban legend=都市傳說\n\
legendary@~ for N=因…而富傳奇色彩:his courage@@a legendary figure=傳奇人物\n\
legislation@~ on N=關於…的立法:gun control@@pass legislation=通過法案;introduce legislation=提出法案@不可數\n\
legislative@@@the legislative branch=立法部門\n\
legislator@@@a state legislator=州議員;legislators passed=議員通過\n\
legislature@@@the state legislature=州議會\n\
legitimate@@@a legitimate reason=正當理由;a legitimate business=合法生意\n\
legitimately@@@legitimately earned=合法賺得的\n\
leisure@at ~=從容地、有空時@@leisure time=閒暇時間;leisure activities=休閒活動\n\
leisurely@@@a leisurely walk=悠閒的散步;at a leisurely pace=以悠閒的步調@leisurely 字尾 ly，但常當形容詞\n\
lemon@@@lemon juice=檸檬汁;a slice of lemon=一片檸檬;lemon tea=檸檬茶\n\
lemonade@@@a glass of lemonade=一杯檸檬水;a lemonade stand=檸檬水攤\n\
lend@~ N to sb.=把…借給某人:a friend@~ sb. N=借某人…（借出）@lend a hand=伸出援手;lend an ear=傾聽@lend 借出（給人）；borrow 借入（向人 from）；三態 lend-lent-lent\n\
length@~ of N=…的長度:the river;in ~=長度上;at ~=詳盡地@@go to great lengths to V=竭盡全力做;the length of time=時間長短\n\
lengthen@@@lengthen one's life=延長壽命;days lengthen=白天變長@反義字 shorten\n\
lengthy@@@a lengthy process=漫長的過程;a lengthy discussion=冗長的討論\n\
lens@@@contact lenses=隱形眼鏡;a camera lens=相機鏡頭\n\
leopard@@@a snow leopard=雪豹;A leopard cannot change its spots.=本性難移;a clouded leopard=雲豹\n\
lesbian@@@a lesbian couple=女同志伴侶;the lesbian community=女同志族群\n\
less@~ than N=少於、不到:an hour, ten dollars@@less likely=比較不可能;more or less=或多或少;less and less=越來越少;much less=更不用說@less＋不可數；fewer＋可數\n\
lessen@@@lessen the impact of=減輕…的影響;lessen the pain=減輕疼痛\n\
lesser@to a ~ extent=程度較輕地@@the lesser of two evils=兩害相權取其輕;to a lesser degree=程度較小地\n\
lesson@~ in N=…課:English;~ from N=從…得到的教訓:history@@a moral lesson=道德教訓;learn a lesson=學到教訓;teach sb. a lesson=教訓某人;take piano lessons=上鋼琴課\n\
lest@@S V lest S (should) V=…以免…@lest we forget=以免我們遺忘@lest 後面動詞用 should V 或原形\n\
let@~ sb. down=讓某人失望;~ go of N=放開:my hand;~ N in=讓…進來;~ out N=發出；放出:a cry@~ sb. V=讓某人做@let sb. know=告訴某人;let alone=更不用說;let go=放手@let + 人 + 原形；三態 let-let-let\n\
lethal@~ to N=對…致命:fish@@a lethal weapon=致命武器;a lethal dose=致命劑量\n\
letter@~ to sb.=給某人的信:my friend;~ from sb.=來自某人的信:my uncle@@write a letter=寫信;a capital letter=大寫字母;a cover letter=求職信;a letter of recommendation=推薦信\n\
lettuce@@@a head of lettuce=一顆萵苣;lettuce salad=生菜沙拉\n\
level@~ of N=…的程度:education, noise;at the … ~=在…層級:national@@a high level of=高度的…;sugar level=糖分濃度;sea level=海平面;on the same level=在同一水準\n\
lever@@@pull a lever=拉控制桿\n\
liability@~ for N=對…的法律責任:the damage@@accept liability=承擔責任\n\
liable@~ for N=對…負法律責任:the damage;~ to N=易受、易患:injury@be ~ to V=容易做、很可能會@@通常指不好的事\n\
liar@@@call sb. a liar=說某人是騙子;a bad liar=不會說謊的人;a born liar=天生的騙子\n\
liberal@~ in N=在…上慷慨、開明:his views;~ with N=對…大方:money@@liberal arts=人文學科;liberal attitudes=開明的態度\n\
liberate@~ sb. from N=使某人從…解放:slavery\n\
liberation@~ from N=從…解放:slavery@@women's liberation=婦女解放\n\
liberty@at ~ to V=可以自由做@take the ~ of Ving=擅自做@individual liberty=個人自由\n\
librarian@@@a school librarian=學校圖書館員;ask the librarian=詢問圖書館員\n\
library@@@borrow a book from the library=從圖書館借書;return a book to the library=還書給圖書館\n\
license@~ for N=…的執照:the car;under ~=經授權@~ to V=做…的許可@a driver's license=駕照;get a license=取得執照\n\
lick@@@lick one's lips=舔嘴唇\n\
lid@@@put the lid on=蓋上…的蓋子;keep a lid on=不讓…外洩;lift the lid=掀開蓋子\n\
lie@~ to sb.=對某人說謊:me;~ in N=在於；位於:hard work, the south;~ about N=關於…說謊:his age;~ down=躺下@@tell a lie=說謊;a white lie=善意的謊言;lie on the bed=躺在床上@躺：lie-lay-lain；說謊：lie-lied-lied\n\
lieutenant@@@a first lieutenant=中尉;Lieutenant Colonel=中校\n\
life@~ of N=…的生活:luxury;in one's ~=一生中;for ~=終身;in real ~=在現實生活中@@save sb.'s life=救某人的命;daily life=日常生活;everyday life=日常生活;social life=社交生活;marine life=海洋生物;lose one's life=喪生;lead a happy life=過快樂的生活;the quality of life=生活品質;bring N to life=使…栩栩如生;claim lives=奪走性命\n\
lifeboat@@@launch a lifeboat=放下救生艇\n\
lifeguard@@@a beach lifeguard=海灘救生員;a lifeguard on duty=值班救生員\n\
lifeless@@@a lifeless body=沒有生命的軀體\n\
lifelike@@@a lifelike statue=栩栩如生的雕像\n\
lifeline@@@throw sb. a lifeline=給某人救命繩\n\
lifelong@@@lifelong learning=終身學習;a lifelong friend=一輩子的朋友\n\
lifespan@@@an average lifespan=平均壽命;a short lifespan=短暫的壽命\n\
lifestyle@@@a healthy lifestyle=健康的生活方式;change one's lifestyle=改變生活方式;a busy lifestyle=忙碌的生活;lifestyle choices=生活方式的選擇\n\
lifetime@in one's ~=在某人一生中:happen@@a once-in-a-lifetime opportunity=千載難逢的機會;last a lifetime=受用一生\n\
lift@~ N up=舉起;~ off=升空@@give sb. a lift=載某人一程;lift weights=舉重;lift a ban=解除禁令;lift one's spirits=提振心情;not lift a finger=袖手旁觀\n\
light@in ~ of N=鑑於、考慮到:the evidence;in the ~=在光亮處@@a traffic light=紅綠燈;turn on the light=開燈;come to light=曝光;shed light on=使…更清楚;a light meal=輕食;travel light=輕裝旅行;natural light=自然光\n\
lighten@~ up=放輕鬆@@lighten the load=減輕負擔;lighten the mood=緩和氣氛\n\
lighthouse@@@a lighthouse keeper=燈塔看守人\n\
lightly@@@sleep lightly=淺眠;take sth. lightly=輕忽;lightly salted=微鹹的\n\
lightning@@@be struck by lightning=被雷打到;thunder and lightning=雷電;at lightning speed=飛快地@不可數\n\
lightweight@@@a lightweight jacket=輕便外套;lightweight material=輕量材質\n\
like@~ N=像…:his father, a dream;what is N ~=…是什麼樣子@~ to V=喜歡做;~ Ving=喜歡做;would ~ to V=想要做;would ~ sb. to V=希望某人做@look like=看起來像;feel like Ving=想做;and the like=諸如此類\n\
likelihood@~ of N/Ving=…的可能性:rain, success;in all ~=十之八九@~ that S V=…的可能性\n\
likely@@be ~ to V=很可能做;it is ~ that S V=很可能…@less likely to V=比較不可能做;most likely=最有可能;more than likely=極有可能;highly likely=非常可能@人、事物都能當主詞：He is likely to win.\n\
likewise@@Likewise, S V=同樣地，…@do likewise=照著做\n\
liking@to one's ~=合…的口味@@have a liking for=喜歡;take a liking to=開始喜歡\n\
lily@@@a water lily=睡蓮;lily pads=睡蓮葉;gild the lily=畫蛇添足\n\
limb@@@lose a limb=失去一肢;out on a limb=處境孤立\n\
limit@~ N to N=把…限制在:two hours, 50 people;~ to N=…的極限:his patience;~ on N=…的限制:time, spending;within ~s=在限度內;off ~s=禁止進入@@a speed limit=速限;set a limit=設限;limited time=有限的時間;know no limits=沒有極限\n\
limitation@~ on N=對…的限制:spending;~s of N=…的侷限:the study@@know one's limitations=知道自己的侷限;time limitations=時間限制\n\
limited@~ to N=限於:members@@limited time=有限時間;limited resources=有限資源;a limited edition=限量版\n\
limousine@@@a black limousine=黑色豪華轎車\n\
limp@~ off N=一跛一跛離開:the field@@walk with a limp=跛著走\n\
line@in ~=排隊;in ~ with N=與…一致:the rules;on the ~=冒風險；電話中;~ up=排隊;along the ~s of N=類似…:this@@stand in line=排隊;cut in line=插隊;the bottom line=重點、底線;draw the line=劃清界線\n\
lineage@@@trace one's lineage=追溯血統\n\
linen@@@bed linen=床單被套;wash one's dirty linen in public=家醜外揚;a linen shirt=亞麻襯衫\n\
liner@@@an ocean liner=遠洋客輪;eye liner=眼線筆;a one-liner=簡短妙語;bin liners=垃圾袋\n\
linger@~ on=繼續存留;~ in N=留在:his memory;~ over N=慢慢做:dinner@@a lingering doubt=揮之不去的疑慮\n\
linguist@@@a well-known linguist=知名語言學家\n\
linguistic@@@linguistic ability=語言能力;linguistic diversity=語言多樣性;linguistic differences=語言差異\n\
linguistics@@@study linguistics=念語言學@當單數\n\
lining@@@the silver lining=困境中的一線希望;a silk lining=絲質內襯;the stomach lining=胃壁\n\
link@~ A to B=把 A 和 B 連結:stress to illness;be linked to N=與…有關:cancer, diet;~ between A and B=A 與 B 的關聯:sugar and health;~ up with N=與…連結:others@@a strong link=密切的關聯;click the link=點連結\n\
lion@@@the lion's share=最大的一份;a mountain lion=美洲獅;a lion dance=舞獅\n\
lip@@@bite one's lip=咬嘴唇;read one's lips=讀唇語;one's lips are sealed=守口如瓶;lip service=口惠\n\
lipstick@@@put on lipstick=擦口紅;red lipstick=紅色口紅;wear lipstick=擦著口紅\n\
liquid@@@a clear liquid=透明的液體\n\
liquor@@@a liquor store=賣酒的店;hard liquor=烈酒;hold one's liquor=酒量好\n\
list@~ of N=…的清單:names, things to do;on the ~=在名單上@@make a list=列清單;a shopping list=購物清單;a waiting list=候補名單;top the list=名列第一\n\
listen@~ to N=聽:music, the teacher, his advice;~ for N=留意聽:the bell;~ in on N=偷聽:the call@~ to sb. V/Ving=聽某人做@listen carefully=仔細聽@不及物，接受詞要加 to\n\
listener@@@a good listener=善於傾聽的人\n\
liter@~ of N=一公升…:water, gas@@per liter=每公升\n\
literacy@@@the literacy rate=識字率;computer literacy=電腦素養;media literacy=媒體識讀\n\
literal@@@the literal meaning=字面意思;a literal translation=直譯\n\
literally@@@literally thousands of=真的數千個;take sth. literally=照字面理解\n\
literary@@@a literary work=文學作品;literary criticism=文學評論@literary 文學的；literal 字面的；literate 識字的\n\
literate@@@computer literate=懂電腦的@反義字 illiterate；名詞 literacy\n\
literature@~ on N=關於…的文獻:the subject@@English literature=英國文學;classical literature=古典文學@不可數\n\
litter@be littered with N=滿是（垃圾）:paper@@pick up litter=撿垃圾;drop litter=亂丟垃圾\n\
little@a ~ N=一點…:water, time;~ by ~=漸漸地;~ of N=…很少:it@@little or no=幾乎沒有;as little as=僅僅;little did I know=我完全不知道@a little 有一點（肯定）；little 幾乎沒有（否定）；接不可數\n\
live@~ in N=住在:Taipei, a city;~ on N=靠…維生、以…為食:fish, NT$10,000 a month;~ with N=與…同住；忍受:his parents, the pain;~ up to N=不辜負:expectations;~ through N=經歷過:the war;~ by N=遵循:the rules@@long live=…萬歲;live a happy life=過快樂的生活;live alone=獨居;live concert=現場演唱會\n\
livelihood@@@earn one's livelihood=謀生;threaten one's livelihood=威脅生計\n\
lively@@@a lively discussion=熱烈的討論;a lively child=活潑的孩子@lively 是形容詞\n\
liver@@@liver cancer=肝癌;liver disease=肝病;a liver transplant=肝臟移植\n\
livestock@@@raise livestock=飼養牲畜;livestock farming=畜牧業@接複數動詞\n\
living@for a ~=為了謀生@@make a living=謀生;the living room=客廳;standard of living=生活水準;living things=生物\n\
lizard@@@a monitor lizard=巨蜥;a lounge lizard=混跡社交圈的人\n\
load@~ N with N=把…裝滿:goods;~ N onto N=把…裝上:the truck;be loaded with N=裝滿:boxes, sugar;a ~ of N=一堆…:laundry;~s of N=很多…:work@@a heavy load=沉重的負擔;workload=工作量;a load off one's mind=如釋重負\n\
loaf@~ of bread=一條麵包;~ around=閒晃@@half a loaf=半條麵包@複數 loaves\n\
loan@~ of N=…元的貸款:$5,000@@take out a loan=貸款;pay off a loan=還清貸款;on loan=借來的;a student loan=學貸\n\
lobby@~ for N=遊說爭取:change, funds;~ sb. to V=遊說某人做@@a hotel lobby=飯店大廳;a lobby group=遊說團體\n\
lobster@@@as red as a lobster=紅得像龍蝦;grilled lobster=烤龍蝦\n\
local@@@local people=當地人;local food=當地美食;the local government=地方政府;local time=當地時間\n\
locale@@@an exotic locale=異國場景\n\
locally@@@locally grown=在地種植的;locally produced=在地生產的;act locally=在地行動\n\
locate@be located in N=位於:the city center;be located on N=位於（路上）:Main Street;be located at N=位於（地點）:the corner@@centrally located=位於市中心的\n\
location@~ of N=…的位置:the store;~ for N=適合…的地點:a picnic@@a convenient location=方便的地點;on location=外景拍攝\n\
lock@~ sb. in N=把某人鎖在:the room;~ sb. out of N=把某人鎖在…外:the house;~ up=鎖好；關起來@@lock the door=鎖門\n\
locker@@@a locker room=更衣室;a school locker=學校置物櫃;a coin locker=投幣式置物櫃\n\
lodge@~ at N=投宿於:a hotel;~ N with N=向…提出:the police@@lodge a complaint=提出申訴\n\
lofty@@@lofty ideals=崇高的理想\n\
log@~ in to N=登入:the website;~ out of N=登出:the system@@keep a log=做紀錄;sleep like a log=睡得很熟\n\
logic@@@the logic behind=…背後的邏輯;simple logic=簡單的邏輯\n\
logical@@it is ~ to V=做…合乎邏輯@logical thinking=邏輯思考;a logical conclusion=合邏輯的結論\n\
logically@@@think logically=邏輯思考\n\
logo@@@a company logo=公司標誌;design a logo=設計標誌\n\
lollipop@@@lick a lollipop=舔棒棒糖\n\
lone@@@a lone wolf=獨行俠;a lone traveler=獨行旅人@只放名詞前；表語用 alone\n\
loneliness@@@a feeling of loneliness=孤獨感;suffer from loneliness=受孤獨之苦\n\
lonely@@@feel lonely=感到孤單;a lonely life=孤獨的生活@lonely 是心裡孤單；alone 是獨自一人\n\
lonesome@@@feel lonesome=覺得孤單\n\
long@for a ~ time=很久;~ for N=渴望:peace, home;before ~=不久;for ~=長久（否定、疑問）@~ to V=渴望做;it takes ~ to V=做…要很久@a long period of time=很長一段時間;long hair=長髮;long-term=長期的;a long distance=長距離;as long as=只要;no longer=不再;in the long run=長遠來看;all day long=整天;so long as=只要\n\
longevity@@@the secret of longevity=長壽的祕訣\n\
longitude@at ... degrees ~=在經度…度@@latitude and longitude=經緯度;lines of longitude=經線\n\
look@~ for N=尋找:my keys, a job;~ at N=看:the picture;~ after N=照顧:the baby;~ forward to N/Ving=期待:the trip, seeing you;~ up N=查（字典、資料）:a word;~ into N=調查:the case;~ down on N=瞧不起:the poor;~ up to N=尊敬:his father;~ out for N=小心:cars;~ through N=瀏覽:the notes;~ back on N=回顧:the past@~ adj.=看起來…;~ as if S V=看起來好像…@have a look=看一看;look like=看起來像;look sb. in the eye=直視某人;good-looking=好看的\n\
loom@~ over N=籠罩在:the city@@loom large=日益逼近;a looming crisis=逼近的危機\n\
loop@@@in the loop=掌握狀況;out of the loop=狀況外\n\
loose@@@a loose tooth=鬆動的牙;loose clothes=寬鬆的衣服;break loose=掙脫;let loose=放開@loose 鬆的（形）；lose 失去（動）\n\
loosely@@@loosely based on=大致改編自;hang loosely=鬆垮地垂著\n\
loosen@~ up=放鬆@@loosen one's grip=鬆手;loosen a tie=鬆開領帶\n\
lord@@@the House of Lords=上議院;my lord=大人;Good Lord!=天啊;the Lord of the Rings=魔戒\n\
lorry@@@a lorry driver=卡車司機@英式；美式 truck\n\
lose@~ to N=輸給:the other team;be lost in N=沉浸於:thought, a book;~ out on N=錯失:a chance@@lose weight=減重;lose one's temper=發脾氣;lose one's way=迷路;lose control=失控;lose heart=灰心;lose track of=失去…的蹤跡;lose face=丟臉@三態 lose-lost-lost\n\
loser@@@a sore loser=輸不起的人\n\
loss@~ of N=…的喪失:memory, his job;at a ~=不知所措；虧本@@suffer a loss=蒙受損失;weight loss=減重;hair loss=掉髮;a great loss=重大損失;at a loss for words=說不出話\n\
lot@~s of N=很多…:fun;a ~ of N=很多…:people, time@@thanks a lot=非常感謝;a lot more=多很多;have a lot in common=有很多共同點@可數、不可數都能接\n\
lotion@@@body lotion=身體乳液;suntan lotion=防曬乳;hand lotion=護手乳\n\
lottery@@@win the lottery=中樂透;a lottery ticket=彩券;buy a lottery ticket=買彩券\n\
lotus@@@a lotus flower=蓮花;lotus root=蓮藕;the lotus position=蓮花坐姿;lotus seeds=蓮子\n\
loud@out ~=大聲地:laugh, read@@read aloud=大聲朗讀;a loud noise=巨大的聲響;loud and clear=清清楚楚;speak louder=說大聲點\n\
loudness@@@the loudness of=…的音量\n\
loudspeaker@over the ~=透過擴音器@@a loudspeaker announcement=廣播通知\n\
lounge@~ around=懶散度日@@a departure lounge=候機室;a VIP lounge=貴賓室;a lounge bar=沙發酒吧\n\
lousy@@@feel lousy=覺得不舒服;lousy weather=糟糕的天氣\n\
lovable@@@a lovable character=討人喜歡的角色\n\
love@~ for N=對…的愛:music, his country;in ~ with N=愛著:her;~ of N=對…的熱愛:nature;~ at first sight=一見鍾情@~ to V=很喜歡做;~ Ving=很喜歡做;would ~ to V=很想做@fall in love with=愛上…;love story=愛情故事\n\
lovely@@@a lovely day=美好的一天;look lovely=看起來很美@是形容詞，不是副詞\n\
lover@~ of N=…的愛好者:music, art@@an animal lover=愛動物的人\n\
loving@@@a loving family=充滿愛的家庭;peace-loving=愛好和平的\n\
low@~ in N=…含量低:fat, sugar;~ on N=快沒有:gas, money@@at a low rate=以低的比率;a low price=低價;at a low cost=以低成本;feel low=心情低落;keep a low profile=保持低調\n\
lower@@@lower the price=降價;lower one's voice=壓低聲音;lower the risk of=降低…的風險;lower one's expectations=降低期望\n\
lowly@@@a lowly job=卑微的工作\n\
loyal@~ to N=對…忠誠:his friends, the brand@@a loyal customer=忠實顧客;remain loyal=始終忠誠\n\
loyalty@~ to N=對…的忠誠:his country, the king@@customer loyalty=顧客忠誠度\n\
lucid@@@a lucid dream=清醒夢;a lucid explanation=清楚的解釋\n\
luck@with (any) ~=運氣好的話;in ~=走運;out of ~=不走運;by ~=靠運氣@@good luck with your exam=祝你考試順利;bad luck=厄運;try one's luck=碰碰運氣;bring good luck=帶來好運;luck of the draw=全憑運氣@不可數\n\
luckily@~ for sb.=對某人來說幸運的是:him\n\
lucky@~ with N=在…方面運氣好:the weather@be ~ to V=很幸運能做;it is ~ that S V=幸好…@a lucky number=幸運數字;lucky you=你真幸運\n\
lucrative@@@a lucrative business=賺錢的生意\n\
luggage@@@a piece of luggage=一件行李;carry-on luggage=手提行李;check in luggage=託運行李@不可數，不加 s\n\
lukewarm@~ about N=對…冷淡:the idea@@lukewarm water=溫水;a lukewarm response=冷淡的反應\n\
lullaby@@@sing a lullaby=唱搖籃曲\n\
lumber@@@a lumber company=木材公司;a pile of lumber=一堆木材@不可數\n\
luminous@@@a luminous watch=夜光錶;luminous paint=夜光漆\n\
lump@~ N together=把…混為一談:the two groups@@a lump of sugar=一塊方糖;a lump in one's throat=哽咽;a lump sum=一次付清的款項\n\
lunar@@@the lunar calendar=農曆;Lunar New Year=農曆新年;a lunar eclipse=月蝕\n\
lunch@for ~=當午餐;at ~=吃午餐時;out to ~=去吃午餐@@have lunch=吃午餐;a lunch break=午休;pack a lunch=帶便當;there is no free lunch=天下沒有白吃的午餐\n\
lunchtime@at ~=在午餐時間@@a lunchtime meeting=午餐會議\n\
lung@@@lung disease=肺病;lung cancer=肺癌;at the top of one's lungs=聲嘶力竭地\n\
lure@~ sb. into N=引誘某人進入:a trap;~ sb. away from N=引誘某人離開:his job@@the lure of money=金錢的誘惑\n\
lurk@~ in N=潛伏在:the shadows, the dark@@danger lurks=危機四伏\n\
lush@@@lush green=翠綠的;lush vegetation=茂密的植物;lush forests=茂密森林\n\
luxurious@@@a luxurious hotel=豪華飯店;live a luxurious life=過奢華的生活\n\
luxury@@@live in luxury=過奢華生活;a luxury hotel=豪華飯店;luxury goods=奢侈品;afford the luxury of=享得起…的奢侈\n\
lyric@@@song lyrics=歌詞;write lyrics=寫歌詞;a lyric poem=抒情詩@歌詞用複數 lyrics\n\
machine@by ~=用機器@@a washing machine=洗衣機;a vending machine=自動販賣機;machine learning=機器學習\n\
machinery@@@heavy machinery=重型機械;a piece of machinery=一台機械@不可數；machine 可數\n\
mad@~ at sb.=對某人生氣:me;~ about N=熱愛:football@@go mad=發瘋;drive sb. mad=把某人逼瘋\n\
madam@@@Dear Sir or Madam=敬啟者;Yes, madam.=是的，女士\n\
madness@@@sheer madness=簡直瘋狂\n\
magazine@~ about N=關於…的雜誌:cars;in a ~=在雜誌上@@a fashion magazine=時尚雜誌;subscribe to a magazine=訂閱雜誌\n\
magic@~ of N=…的魔力:music@@a magic trick=魔術;work like magic=非常有效;black magic=黑魔法\n\
magical@@@a magical moment=神奇的時刻;magical powers=魔法\n\
magically@@@magically disappear=神奇地消失\n\
magician@@@a magician's trick=魔術師的把戲\n\
magnet@~ for N=吸引…的地方:tourists@@a fridge magnet=冰箱磁鐵\n\
magnetic@@@a magnetic field=磁場;a magnetic personality=有魅力的個性;magnetic resonance=磁振;a magnetic card=磁卡\n\
magnetism@@@personal magnetism=個人魅力\n\
magnificent@@@a magnificent view=壯麗的景色\n\
magnify@@@magnify the problem=放大問題;a magnifying glass=放大鏡\n\
maid@@@a hotel maid=飯店清潔人員;maid of honor=首席伴娘\n\
maiden@@@a maiden name=娘家姓;a maiden voyage=處女航;a fair maiden=美麗的少女\n\
mail@by ~=用郵寄@~ sb. N=寄給某人@check one's mail=收信;junk mail=垃圾郵件;send mail=寄信\n\
mailbox@@@check the mailbox=查看信箱\n\
main@in the ~=大致上@@the main idea=主旨;the main reason=主要原因;the main purpose=主要目的;the main character=主角;the main course=主菜\n\
mainland@@@mainland China=中國大陸\n\
mainly@@@mainly because=主要因為;consist mainly of=主要由…組成\n\
mainstream@@@mainstream media=主流媒體;enter the mainstream=成為主流\n\
maintain@@~ that S V=堅稱、主張…@maintain a balance=維持平衡;maintain good health=維持健康;maintain a relationship=維持關係;maintain order=維持秩序\n\
maintenance@~ of N=…的維護:the building, health@@regular maintenance=定期保養\n\
majestic@@@majestic mountains=雄偉的山\n\
majesty@@@Your Majesty=陛下\n\
major@~ in N=主修:English, law@@a major source of=…的主要來源;a major problem=主要問題;a major cause of=…的主因;play a major role=扮演重要角色;a major city=大城市;an English major=英文系學生\n\
majority@~ of N=大多數的…:students, people;in the ~=占多數@@the vast majority of=絕大多數的…;a majority vote=多數決@the majority of + 複數名詞，動詞用複數\n\
make@~ up N=編造；組成；彌補:a story, half the class;~ up for N=彌補:lost time;be made of N=由…製成（看得出原料）:wood;be made from N=由…製成（看不出原料）:milk;be made up of N=由…組成:five parts;~ N into N=把…做成:a film;~ out N=看清、理解:the words;~ up with sb.=與某人和好:his friend@~ sb. V=使某人做;~ sb./sth. adj.=使…變得;~ it adj. to V=使做…變得;be made to V=被迫做@make a decision=做決定;make friends with=和…交朋友;make a difference=有影響;make a fortune=發大財;make contact with=與…聯絡;make a mistake=犯錯;make progress=進步;make sense=合理;make sure=確認;make use of=利用…;make a living=謀生;make up one's mind=下定決心@make 人 + 原形；被動 be made to V\n\
maker@@@a decision maker=決策者;a coffee maker=咖啡機;a film maker=電影製作人;a policy maker=政策制定者;a trouble maker=惹麻煩的人\n\
makeup@@@wear makeup=化妝;put on makeup=上妝;remove makeup=卸妝@不可數\n\
malaria@@@die of malaria=死於瘧疾;prevent malaria=預防瘧疾\n\
male@@@a male nurse=男護理師;male students=男學生;male-dominated=男性主導的\n\
malicious@@@malicious rumors=惡意謠言;malicious software=惡意軟體\n\
mall@@@a shopping mall=購物中心;go to the mall=逛購物中心\n\
mammal@@@a marine mammal=海洋哺乳動物;large mammals=大型哺乳動物\n\
man@@@an old man=老人;a man of his word=守信用的人;the man in the street=一般大眾;a businessman=商人@複數 men\n\
manage@~ without N=沒有…也應付得來:help@~ to V=設法做到@manage one's time=管理時間;manage a company=經營公司;time management=時間管理;manage stress=管理壓力@manage to V 是「成功做到了」\n\
manageable@@@a manageable size=好掌握的大小;break N into manageable parts=把…拆成容易處理的部分\n\
management@under the ~ of N=在…的管理下:Mr. Lin@@time management=時間管理;stress management=壓力管理;crisis management=危機處理\n\
manager@~ of N=…的經理:the store, the bank@@a general manager=總經理;a sales manager=業務經理\n\
mandarin@in Mandarin=用中文（國語）@@speak Mandarin=說國語\n\
mandate@@mandate that S (should) V=規定…@a clear mandate=明確的授權\n\
mandatory@@it is ~ to V=必須做@mandatory retirement=強制退休;mandatory education=義務教育\n\
mango@@@mango ice=芒果冰;a ripe mango=成熟的芒果\n\
manifest@~ itself in N=表現在:behavior@@a manifest error=明顯的錯誤\n\
manifestation@~ of N=…的表現:anger, the disease\n\
manipulate@~ sb. into Ving=操縱某人做:agreeing\n\
manipulation@~ of N=…的操弄:data, public opinion\n\
mankind@@@the history of mankind=人類歷史;benefit mankind=造福人類@當單數、不加 the\n\
manner@in a … ~=以…的方式:friendly, polite;all ~ of N=各種…:things@@good manners=有禮貌;table manners=餐桌禮儀;it is bad manners to V=做…沒禮貌@「禮貌」用複數 manners\n\
manners@@@good manners=有禮貌;table manners=餐桌禮儀;bad manners=沒禮貌@表「禮貌」用複數\n\
manpower@@@a shortage of manpower=人力短缺;lack manpower=缺乏人力@不可數\n\
mansion@@@a huge mansion=豪宅;an old mansion=古宅\n\
manual@~ for N=…的手冊:the machine@@manual labor=體力勞動;a user manual=使用手冊\n\
manually@@@operate manually=手動操作\n\
manufacture@be manufactured in N=在…製造:Taiwan@@manufacture goods=製造商品;the manufacturing industry=製造業\n\
manufacturer@@@a car manufacturer=汽車製造商\n\
manufacturing@@@the manufacturing industry=製造業;manufacturing process=製造過程;manufacturing jobs=製造業工作\n\
manuscript@@@an ancient manuscript=古代手稿;an original manuscript=原稿;submit a manuscript=投稿\n\
many@~ of N=…當中很多:us;as ~ as N=多達:50 people@@many times=很多次;how many=多少;so many=這麼多;too many=太多;a great many=很多;many kinds of=許多種…;in many ways=在很多方面@接可數複數；不可數用 much\n\
map@on the ~=在地圖上;~ of N=…的地圖:Taiwan@@read a map=看地圖;put N on the map=使…出名;map out=規劃\n\
maple@@@maple leaves=楓葉;maple syrup=楓糖漿;a maple tree=楓樹\n\
mar@be ~red by N=被…破壞:rain, violence@@mar the beauty of=破壞…的美\n\
marathon@@@run a marathon=跑馬拉松;a marathon runner=馬拉松跑者;a half marathon=半馬;a marathon meeting=馬拉松式會議\n\
marble@@@a marble floor=大理石地板;lose one's marbles=發瘋;play marbles=玩彈珠;a marble statue=大理石雕像\n\
march@~ through N=遊行穿過:the streets;~ against N=遊行反對:the war;~ for N=遊行爭取:equal rights;on the ~=行進中\n\
margin@by a narrow ~=以些微差距;by a wide ~=以大幅差距;in the ~=在頁邊空白處@@a margin of error=誤差範圍;profit margin=利潤率\n\
marginal@@@a marginal effect=微小的影響\n\
marine@@@marine life=海洋生物;marine animals=海洋動物;marine pollution=海洋汙染\n\
marital@@@marital status=婚姻狀況;marital problems=婚姻問題\n\
mark@~ on N=…上的痕跡；分數:the wall;~ N with N=用…標記:a star, a pen;be marked by N=以…為特徵:change@@get full marks=得滿分;a question mark=問號;mark my words=記住我的話;leave one's mark on=在…留下影響;on your marks=各就各位\n\
marker@@@a marker pen=麥克筆;a grave marker=墓碑;a genetic marker=遺傳標記\n\
market@on the ~=上市中;~ for N=…的市場:used cars;in the ~ for N=想買:a new car@@the stock market=股市;a night market=夜市;market share=市占率;a flea market=跳蚤市場;bring sth. to the market=把…推到市場上\n\
marketing@@@a marketing strategy=行銷策略;online marketing=網路行銷\n\
marketplace@in the ~=在市場上@@a competitive marketplace=競爭的市場\n\
marriage@~ to sb.=與某人的婚姻:his wife;~ between A and B=A 與 B 的婚姻@@an arranged marriage=相親結婚;propose marriage=求婚;a happy marriage=美滿的婚姻\n\
married@be ~ to sb.=與某人結婚（狀態）:a doctor;be ~ with N=已婚有（小孩）:two children@@get married=結婚;married couple=夫婦;married life=婚姻生活\n\
marry@~ into N=嫁入、娶進:a rich family@~ sb.=與某人結婚@get married to=與…結婚;will you marry me=你願意嫁給我嗎@marry 及物，不說 marry with sb.\n\
martial@@@martial arts=武術;martial law=戒嚴\n\
marvel@~ at N=對…驚嘆:the view, his skill@@a marvel of engineering=工程奇蹟\n\
marvelous@@@a marvelous idea=很棒的點子\n\
masculine@@@masculine features=陽剛的五官@反義字 feminine\n\
mashed@@@mashed potatoes=馬鈴薯泥\n\
mask@@@wear a mask=戴口罩;put on a mask=戴上口罩;take off a mask=摘下口罩\n\
mass@a ~ of N=大量的…:data, people;~es of N=大量…:work@@mass production=大量生產;the mass media=大眾傳媒;mass destruction=大規模毀滅\n\
massacre@@@a brutal massacre=殘忍的屠殺\n\
massage@@@give sb. a massage=幫某人按摩;a foot massage=腳底按摩\n\
massive@@@massive amounts of=大量的…;a massive earthquake=大地震\n\
massively@@@massively popular=極受歡迎的\n\
master@~ of N=…的大師:disguise@@master a language=精通一種語言;master a skill=精通技能;a master's degree=碩士學位;a master plan=總體計畫\n\
masterful@@@a masterful performance=精湛的表演\n\
masterpiece@~ of N=…的傑作:modern art@@create a masterpiece=創作傑作\n\
mastery@~ of N=對…的精通:English\n\
mat@@@a door mat=門墊;a yoga mat=瑜珈墊;a bath mat=浴室踏墊\n\
match@~ A with B=把 A 與 B 配對:words with pictures;~ for N=…的對手、相配的人:him;~ with N=與…相配:his shirt;no ~ for N=不是…的對手:me@@a perfect match=天作之合;a tennis match=網球賽;match one's needs=符合需求;meet one's match=棋逢敵手\n\
mate@~ with N=與…交配:females@@a classmate=同學;a roommate=室友;a soul mate=靈魂伴侶;the mating season=交配季\n\
material@~ for N=…的材料:the dress@@raw materials=原料;teaching materials=教材;building materials=建材;reading material=閱讀材料\n\
materialize@@@plans materialize=計畫實現\n\
math@@@a math teacher=數學老師;be good at math=數學好;do the math=算一算;a math problem=數學題\n\
mathematical@@@mathematical skills=數學能力\n\
mathematician@@@a famous mathematician=著名數學家\n\
mathematics@@@study mathematics=研讀數學;applied mathematics=應用數學@接單數動詞\n\
matter@~ of N=…的問題:time, life and death;as a ~ of fact=事實上;~ to sb.=對某人重要:me@it doesn't ~ wh- S V=…都沒關係;no ~ what/how/who S V=無論…@what's the matter=怎麼了;it doesn't matter=沒關係;a laughing matter=好笑的事;to make matters worse=更糟的是;no matter what=無論如何;what matters most=最重要的\n\
mattress@@@a spring mattress=彈簧床墊;an air mattress=充氣床墊;a soft mattress=軟床墊\n\
mature@~ into N=成長為:a young man@@a mature attitude=成熟的態度;mature age=成熟的年紀\n\
maturity@@@reach maturity=成熟;emotional maturity=情緒成熟\n\
maverick@@@a political maverick=政壇特立獨行者\n\
maximize@@@maximize profits=使利潤最大化@反義字 minimize\n\
maximum@to a ~ of N=最多到:50 people@@the maximum speed=最高速度;the maximum number of=…的最大數量\n\
may@@~ V=可能；可以@may well=很可能;may as well=不妨;may have V-pp=可能已經;May I ...?=我可以…嗎\n\
maybe@@@maybe later=也許晚點;maybe not=也許不是@副詞，通常放句首；may be 是動詞\n\
mayor@~ of N=…市長:Taipei@@run for mayor=競選市長;the deputy mayor=副市長\n\
maze@~ of N=迷宮般的…:streets, rules@@get lost in a maze=在迷宮迷路\n\
meadow@@@a green meadow=青翠的草地;a flower meadow=花田\n\
meal@over a ~=邊吃飯邊;between ~s=兩餐之間:eat@@have a meal=吃飯;a balanced meal=均衡的一餐;skip meals=不吃飯;cook a meal=做飯;a square meal=豐盛的一餐\n\
mean@~ N by N=用…表示:that word;~ N to sb.=對某人意義重大:me;by ~s of N=藉由:the Internet;by all ~s=務必、當然;by no ~s=絕不;~ to sb.=對某人刻薄:his sister@~ to V=有意做;~ Ving=意味著做;~ that S V=意思是…@what do you mean by=你…是什麼意思;I didn't mean to=我不是故意的;a means of transportation=交通工具;live beyond one's means=入不敷出@mean to V 打算；mean Ving 意味著\n\
meaning@~ of N=…的意思:life, the word;with ~=有意義的;similar in ~=意思相近@@the meaning of life=人生的意義;double meaning=雙關;convey meaning=傳達意思;hidden meaning=言外之意\n\
meaningful@~ to sb.=對…有意義:students@@a meaningful life=有意義的人生\n\
meaningless@@it is ~ to V=做…沒有意義@a meaningless life=沒有意義的生活\n\
means@~ of N=…的方式:transport, communication;by ~ of N=藉由:email, a map@@by all means=當然可以;by no means=絕不;a means to an end=達成目的的手段;live beyond one's means=入不敷出@單複數同形\n\
meantime@in the ~=在這期間、同時@@for the meantime=暫時\n\
meanwhile@in the ~=與此同時\n\
measurable@@@measurable results=可衡量的成果;a measurable goal=可量化的目標\n\
measure@~ N in N=以（單位）測量:meters;~ up to N=達到…的標準:expectations;~ N against N=以…衡量:others@~s to V=做…的措施;it ~s two meters=它長兩公尺@security measures=安全措施;take measures=採取措施;safety measures=安全措施;measure one's success=衡量成功;beyond measure=無可估量\n\
measurement@~ of N=…的測量:time@@take sb.'s measurements=量某人的尺寸\n\
meat@@@raw meat=生肉;red meat=紅肉;meat products=肉製品;a piece of meat=一塊肉\n\
mechanic@@@a car mechanic=汽車技工;the mechanics of=…的運作方式\n\
mechanical@@@a mechanical failure=機械故障;mechanical engineering=機械工程\n\
mechanics@~ of N=…的運作方式:writing@@study mechanics=念力學\n\
mechanism@~ for N=…的機制:change@@a defense mechanism=防衛機制;a coping mechanism=應對機制\n\
medal@~ for N=因…得的獎牌:bravery@@win a gold medal=贏得金牌;a medal winner=獎牌得主\n\
medalist@@@a gold medalist=金牌得主\n\
media@in the ~=在媒體上;on social ~=在社群媒體上@@the mass media=大眾傳媒;social media=社群媒體;media coverage=媒體報導;media attention=媒體關注;media literacy=媒體識讀@media 原為 medium 的複數\n\
mediate@~ between A and B=在 A、B 間調解:the two sides;~ in N=調解:the dispute\n\
medical@@@medical research=醫學研究;medical treatment=治療;medical waste=醫療廢棄物;medical care=醫療照護;a medical checkup=健康檢查;medical expenses=醫療費\n\
medication@~ for N=治…的藥:high blood pressure;on ~=服藥中@@take medication=服藥\n\
medicinal@@@medicinal plants=藥用植物;for medicinal purposes=作藥用\n\
medicine@~ for N=治…的藥:a cold;on ~=服藥中@@take medicine=吃藥;folk medicine=民俗醫療;practice medicine=行醫;Chinese medicine=中醫;a dose of medicine=一劑藥@「吃藥」用 take，不用 eat\n\
medieval@@@medieval times=中世紀;a medieval castle=中世紀城堡\n\
mediocre@@@a mediocre student=表現平庸的學生;mediocre performance=平庸的表現\n\
meditate@~ on N=沉思:life\n\
meditation@@@practice meditation=打坐冥想;deep in meditation=沉浸在冥想中;daily meditation=每日冥想\n\
medium@@@medium size=中號;medium rare=三分熟;mass media=大眾媒體;the medium of=…的媒介@複數 media\n\
meet@~ with N=遭遇；會見:an accident, success;~ up with sb.=與某人碰面:friends@@meet sb.'s needs=滿足某人的需求;meet a challenge=迎接挑戰;meet the deadline=趕上期限;meet a goal=達成目標;nice to meet you=很高興認識你;make ends meet=收支平衡;meet the requirements=符合要求@三態 meet-met-met\n\
meeting@at the ~=在會議上;in a ~=開會中;~ with sb.=與某人的會議:clients;~ about N=關於…的會議:the plan@@hold a meeting=開會;attend a meeting=參加會議;call a meeting=召集會議\n\
melancholy@@@a melancholy song=憂傷的歌\n\
melody@@@a catchy melody=琅琅上口的旋律;a beautiful melody=優美的旋律\n\
melon@@@a slice of melon=一片甜瓜;melon seeds=瓜子\n\
melt@~ into N=融化成:water;~ away=融化、消失@@melt sb.'s heart=融化某人的心;melting ice=融化中的冰\n\
member@~ of N=…的成員:the team, the family@@a family member=家人;a crew member=機組人員、船員;become a member=成為會員;a team member=隊員\n\
membership@~ of N=…的會員資格:the club;~ in N=…的會員資格:the EU@@a membership card=會員卡\n\
memo@@@write a memo=寫備忘錄;send a memo=發備忘錄\n\
memorable@~ for N=因…令人難忘:its music@@a memorable experience=難忘的經驗\n\
memorial@~ to N=…的紀念碑:the victims@@a memorial service=追思會;a memorial hall=紀念館\n\
memorize@@@memorize vocabulary=背單字;memorize a poem=背詩\n\
memory@~ of N=對…的記憶:the trip, childhood;in ~ of N=紀念:the hero;from ~=憑記憶;~ for N=記…的能力:names, faces@@a memory card=記憶卡;have a good memory=記性好;bring back memories=喚起回憶;lose one's memory=失憶;childhood memories=童年回憶\n\
menace@~ to N=對…的威脅:society@@a public menace=公害\n\
mend@~ one's ways=改過自新@@mend a fence=修籬笆、重修舊好\n\
mental@@@mental health=心理健康;mental illness=精神疾病;mental stress=精神壓力;make a mental note=記在心裡\n\
mentality@@@a victim mentality=受害者心態\n\
mentally@@@mentally ill=患精神疾病的;mentally tired=精神疲憊;mentally prepared=心理準備好的\n\
mention@be ~ed in N=在…中被提到:the passage;~ N to sb.=向某人提到:me, your parents@~ that S V=提到…;~ Ving=提到做@not to mention=更不用說;don't mention it=不客氣;as mentioned above=如上所述@及物，不加 about\n\
mentor@~ to sb.=某人的導師:young artists\n\
menu@on the ~=在菜單上@@a set menu=套餐;look at the menu=看菜單;a drop-down menu=下拉選單\n\
merchandise@@@a range of merchandise=各種商品;official merchandise=官方商品;merchandise on display=展示商品@不可數\n\
merchant@@@a wine merchant=酒商;a rich merchant=富商;a merchant ship=商船;the Merchant of Venice=威尼斯商人\n\
mercy@at the ~ of N=任由…擺布:the sea, fate@@beg for mercy=求饒;show mercy to=對…仁慈;without mercy=毫不留情\n\
mere@@@a mere child=只不過是個孩子;the mere thought of=光是想到…;mere coincidence=純屬巧合\n\
merely@@@not merely=不只是;merely because=只因為\n\
merge@~ with N=與…合併:another company;~ into N=融入、併入:the crowd;~ A and B=合併:the two classes\n\
merit@on ~=憑實力;~ of N=…的優點:the plan@@have its merits=有它的優點;judge N on its merits=依實際價值評斷\n\
mermaid@@@the Little Mermaid=小美人魚\n\
merrily@@@laugh merrily=歡笑;sing merrily=快樂地唱歌\n\
merry@@@Merry Christmas=聖誕快樂;the more the merrier=人越多越好玩\n\
mess@~ up N=搞砸、弄亂:the room, the plan;in a ~=一團亂:the room is@@make a mess=弄得一團亂;mess with=招惹\n\
message@~ to sb.=給某人的訊息:your friend;~ from sb.=來自某人的訊息:home;~ about N=關於…的訊息:the meeting@@leave a message=留言;send a message=傳訊息;take a message=幫忙留言;get the message=懂意思;a text message=簡訊\n\
messenger@@@Don't shoot the messenger.=別遷怒傳話的人;a messenger bag=郵差包;messenger RNA=信使核糖核酸\n\
messy@@@a messy room=凌亂的房間;a messy divorce=麻煩的離婚\n\
metabolism@@@speed up metabolism=加速新陳代謝;a slow metabolism=代謝慢\n\
metal@be made of ~=由金屬製成@@metal detector=金屬探測器;heavy metal=重金屬;scrap metal=廢鐵\n\
metaphor@~ for N=…的隱喻:life\n\
meteor@@@a meteor shower=流星雨\n\
meteorite@@@a meteorite falls=隕石墜落\n\
meteorologist@@@a TV meteorologist=電視氣象主播\n\
meter@@@a square meter=平方公尺;ten meters deep=十公尺深;a parking meter=停車收費器;the 100-meter race=百米賽跑\n\
method@~ of N/Ving=…的方法:payment, teaching;~ for N/Ving=…的方法:solving problems@@a teaching method=教學法;a traditional method=傳統方法;the scientific method=科學方法;develop a method=開發方法\n\
methodology@@@research methodology=研究方法;teaching methodology=教學法\n\
metropolitan@@@a metropolitan area=大都會區\n\
microphone@@@speak into the microphone=對著麥克風說;a wireless microphone=無線麥克風\n\
microscope@under a ~=在顯微鏡下;under the ~=受仔細檢視@@an electron microscope=電子顯微鏡;look through a microscope=用顯微鏡看\n\
microscopic@@@microscopic organisms=微生物\n\
microwave@@@a microwave oven=微波爐;microwave food=微波食品\n\
mid@in the ~ of N=在…中間@@mid-air=半空中;in one's mid-twenties=二十五歲左右\n\
midair@in ~=在半空中@@a midair collision=空中相撞\n\
middle@in the ~ of N=在…中間、正忙於:the night, the road, a meeting@@the Middle East=中東;the Middle Ages=中世紀;the middle class=中產階級;middle school=國中;middle-aged=中年的;in the middle of nowhere=在荒郊野外\n\
midnight@at ~=在半夜十二點:arrive@@after midnight=午夜過後\n\
midst@in the ~ of N=在…當中:the crisis, a crowd\n\
might@@~ V=可能@might as well=不妨;might have V-pp=當時可能;with all one's might=竭盡全力\n\
mighty@@@a mighty river=大河;a mighty army=強大的軍隊\n\
migrant@@@migrant workers=移工;a migrant bird=候鳥\n\
migrate@~ to N=遷徙到:the south;~ from A to B=從 A 遷到 B:Siberia, Taiwan\n\
migration@~ to N=遷移到…:cities;~ of N=…的遷徙:birds@@annual migration=每年的遷徙\n\
mild@@@mild weather=溫和的天氣;a mild cold=輕微感冒;mild flavor=味道清淡\n\
mile@for ~s=好幾哩;~s away from N=離…很遠:home@~ an hour=每小時…哩@go the extra mile=多付出一點;miles away=遙遠;give him an inch and he'll take a mile=得寸進尺\n\
mileage@@@gas mileage=耗油量;high mileage=里程數高\n\
milestone@~ in N=…的里程碑:his career, history@@reach a milestone=達到里程碑\n\
militant@@@a militant group=激進團體\n\
military@in the ~=在軍中@@military service=兵役;a military base=軍事基地;military power=軍力\n\
milk@@@a glass of milk=一杯牛奶;milk tea=奶茶;cry over spilt milk=為無法挽回的事懊惱;skim milk=脫脂牛奶\n\
milkshake@@@a chocolate milkshake=巧克力奶昔\n\
mill@@@a paper mill=造紙廠;a wind mill=風車;run-of-the-mill=普通的;grist to the mill=有利的東西\n\
millennium@@@the new millennium=新的千禧年;for millennia=數千年來@複數 millennia\n\
million@~s of N=數百萬的…:people, dollars@@one in a million=百萬中選一;two million people=兩百萬人;a million thanks=萬分感謝@前有數字不加 s：two million；泛稱 millions of\n\
millionaire@@@a self-made millionaire=白手起家的百萬富翁;become a millionaire=成為百萬富翁\n\
mimic@@@mimic one's voice=模仿某人聲音;mimic nature=模仿自然@mimic-mimicked-mimicking（要加 k）\n\
mind@in ~=在心裡;in one's ~=在腦海中;on one's ~=掛念著;out of one's ~=發瘋@~ Ving=介意做;~ if S V=介意…@make up one's mind=下定決心;change one's mind=改變主意;keep in mind=牢記;never mind=沒關係;bear in mind=記住;come to mind=浮現腦海;mind your own business=少管閒事;peace of mind=心靈平靜;an open mind=開放的心胸@mind 後面接 Ving；Would you mind…? 同意要答 No, not at all.\n\
mindset@@@a growth mindset=成長心態;change one's mindset=改變心態\n\
mine@a friend of ~=我的一個朋友@@a coal mine=煤礦;a gold mine=金礦；財源;a land mine=地雷\n\
miner@@@a coal miner=煤礦工;gold miners=淘金者;trapped miners=受困礦工\n\
mineral@@@mineral water=礦泉水;vitamins and minerals=維他命與礦物質\n\
mingle@~ with N=與…混合、交際:the guests, other people\n\
miniature@in ~=縮小版的:a city@@a miniature model=迷你模型\n\
minimal@@@minimal damage=極小的損害;with minimal effort=幾乎不費力\n\
minimize@@@minimize the risk=把風險降到最低;minimize the impact=把影響降到最低\n\
minimum@with a ~ of N=以最少的…:effort;a ~ of N=至少:three years@@the minimum wage=最低工資;keep N to a minimum=把…降到最低\n\
minister@~ of N=…部長:Education@@the prime minister=首相\n\
ministry@@@the Ministry of Education=教育部;the Ministry of Health=衛生部\n\
minor@~ in N=輔修:music@@a minor injury=輕傷;a minor problem=小問題;a minor role=小角色\n\
minority@~ of N=少數的:students;in the ~=占少數:women are@@ethnic minorities=少數族群@反義字 majority\n\
mint@@@mint tea=薄荷茶;in mint condition=狀況如新;a mint leaf=薄荷葉;make a mint=賺大錢\n\
minus@~ N=減去；零下:two, ten degrees@@plus or minus=加減、上下;a minus sign=減號;pluses and minuses=優缺點\n\
minute@in a ~=馬上;at the last ~=在最後一刻;~ by ~=每分每秒@the ~ S V=一…就…@a few minutes=幾分鐘;wait a minute=等一下;up to the minute=最新的;any minute=隨時;in minutes=幾分鐘內\n\
miracle@by a ~=奇蹟般地@it is a ~ that S V=…真是奇蹟@work miracles=創造奇蹟;a medical miracle=醫學奇蹟\n\
miraculous@@@a miraculous recovery=奇蹟似的康復;a miraculous escape=奇蹟般逃過一劫\n\
miraculously@@@miraculously survive=奇蹟般生還\n\
mirror@in the ~=在鏡子裡@@look in the mirror=照鏡子;a mirror image=鏡像;break a mirror=打破鏡子;mirror society=反映社會\n\
misbehave@@@misbehave in class=上課不守規矩\n\
miscellaneous@@@miscellaneous expenses=雜支\n\
mischief@@@get into mischief=調皮搗蛋;up to mischief=打鬼主意@不可數\n\
mischievous@@@a mischievous boy=調皮的男孩;a mischievous smile=淘氣的笑\n\
misconduct@@@professional misconduct=違反職業操守;sexual misconduct=性行為不檢\n\
miserable@@@feel miserable=感到痛苦;a miserable life=悲慘的生活\n\
misery@in ~=痛苦地:live@@put sb. out of their misery=讓人不再受苦;bring misery to=給…帶來痛苦\n\
misfortunate@@@the misfortunate=不幸的人@較少用，多說 unfortunate\n\
misfortune@@have the ~ to V=不幸做了@misfortunes never come singly=禍不單行\n\
misguided@@@a misguided belief=錯誤的信念\n\
mishap@without ~=平安無事@@a minor mishap=小事故\n\
mislead@~ sb. into Ving=誤導某人去:buying it;~ sb. about N=在…上誤導某人:the price@@misleading information=誤導的資訊@三態 mislead-misled-misled\n\
misleading@@it is ~ to V=做…會誤導人@misleading information=誤導的資訊;a misleading title=誤導的標題\n\
misplace@@@misplace one's keys=忘記鑰匙放哪;misplaced trust=錯付的信任\n\
miss@~ out on N=錯過:the fun, a chance@~ Ving=想念做；錯過做@miss the bus=沒趕上公車;miss a chance=錯過機會;miss class=缺課;miss the point=沒抓到重點;missing person=失蹤人口;I miss you=我想你\n\
missile@@@fire a missile=發射飛彈;a nuclear missile=核子飛彈;a missile test=飛彈試射\n\
missing@@go missing=失蹤@missing children=失蹤兒童;a missing person=失蹤者;fill in the missing word=填入缺少的字\n\
mission@on a ~=出任務;~ to N=到…的任務:the moon@~ to V=做…的使命@complete a mission=完成任務;a rescue mission=救援任務;mission impossible=不可能的任務\n\
missionary@@@a Christian missionary=基督教傳教士;missionary work=傳教工作;with missionary zeal=滿腔熱忱\n\
mist@@@morning mist=晨霧;be covered in mist=籠罩在薄霧中\n\
mistake@by ~=不小心、錯誤地;~ A for B=把 A 誤認為 B:him for his brother;~ in N=…中的錯誤:spelling, the report@it is a ~ to V=做…是個錯誤@make a mistake=犯錯;learn from mistakes=從錯誤中學習;correct a mistake=改正錯誤;a common mistake=常見錯誤;be mistaken for=被誤認為…@犯錯用 make，不用 do\n\
mistakenly@@@mistakenly believe=誤以為;be mistakenly V-pp=被誤…\n\
mistreat@@@mistreat animals=虐待動物\n\
mistress@@@the mistress of the house=女主人;keep a mistress=養情婦\n\
mistrust@~ of N=對…的不信任:strangers\n\
misunderstand@@@misunderstand sb.'s meaning=誤解某人的意思;clear up a misunderstanding=澄清誤會\n\
misunderstanding@~ about N=對…的誤解:the time;~ between A and B=A、B 間的誤會:the two friends@@clear up a misunderstanding=澄清誤會;cause a misunderstanding=造成誤會\n\
mix@~ A with B=把 A 和 B 混合:flour with water;~ up A with B=把 A 與 B 搞混:him with his twin;~ with sb.=與人來往:others;~ N into N=把…混入:the dough@@mixed feelings=複雜的心情;a mix of=…的混合;be mixed up=搞混了\n\
mixture@~ of N=…的混合:flour and water, joy and fear\n\
moan@~ about N=抱怨:the food, work@@moan in pain=痛苦呻吟;moan and groan=抱怨連連\n\
mob@~ of N=一群（失控的）:angry fans@@an angry mob=憤怒的暴民;be mobbed by=被…團團圍住;a flash mob=快閃族\n\
mobile@@@a mobile phone=手機;a mobile device=行動裝置;mobile payment=行動支付\n\
mobility@@@social mobility=社會流動;limited mobility=行動不便\n\
mobilize@@mobilize sb. to V=動員某人做@mobilize support=動員支持\n\
mock@@@a mock exam=模擬考;make a mock of=嘲弄…;a mock trial=模擬法庭\n\
mode@~ of N=…的方式:transport, life@@airplane mode=飛航模式;silent mode=靜音模式;a mode of transportation=交通方式\n\
model@~ of N=…的模型:a ship;~ for N=…的模範、模型:others;~ N on N=以…為範本:a real place@@a role model=榜樣;a fashion model=時裝模特兒;a model student=模範生\n\
modeling@@@a modeling career=模特兒生涯;computer modeling=電腦模擬\n\
moderate@in moderation=適度地@@moderate exercise=適度運動;a moderate price=中等價位\n\
moderately@@@moderately priced=價格適中的;drink moderately=適量飲酒\n\
modern@@@modern technology=現代科技;in modern times=在現代;modern society=現代社會;modern life=現代生活;modern art=現代藝術\n\
modernization@~ of N=…的現代化:the army, society@@rapid modernization=快速現代化\n\
modernize@@@modernize the factory=使工廠現代化\n\
modest@~ about N=對…很謙虛:his success@@a modest income=微薄的收入\n\
modestly@@@modestly say=謙虛地說;live modestly=生活簡樸\n\
modesty@@@false modesty=假謙虛;with modesty=謙虛地\n\
modification@~ to N=對…的修改:the design@@genetic modification=基因改造;make modifications=做修改\n\
modify@@@genetically modified food=基因改造食品;modify one's behavior=修正行為\n\
moist@@@moist air=潮濕的空氣;keep the soil moist=保持土壤濕潤@moist 剛好濕潤；damp 潮濕不舒服；humid 指天氣\n\
moisten@@@moisten one's lips=潤濕嘴唇\n\
moisture@@@absorb moisture=吸收濕氣;moisture in the air=空氣中的濕氣;lose moisture=流失水分@不可數\n\
molecular@@@molecular biology=分子生物學;molecular structure=分子結構\n\
molecule@@@a water molecule=水分子\n\
mom@@@mom and dad=爸媽;a stay-at-home mom=全職媽媽\n\
moment@at the ~=此刻;in a ~=馬上;at that ~=在那一刻;for the ~=暫時;at any ~=隨時;for a ~=片刻@the ~ S V=一…就…@at the last moment=在最後一刻;wait a moment=等一下;a moment of silence=默哀片刻;the right moment=適當時機\n\
momentary@@@a momentary pause=片刻的停頓\n\
momentum@@@gain momentum=氣勢增強;lose momentum=失去動力\n\
monarch@@@an absolute monarch=專制君主;a monarch butterfly=帝王斑蝶;a reigning monarch=在位君主\n\
monarchy@@@a constitutional monarchy=君主立憲制;abolish the monarchy=廢除君主制\n\
monastery@@@a Buddhist monastery=佛寺;live in a monastery=住在修道院\n\
monday@on Monday=在星期一;on Monday N=在星期一…:morning, night@@every Monday=每個星期一;next Monday=下星期一@next、last、every 前面不加 on\n\
monetary@@@monetary policy=貨幣政策;monetary value=金錢價值\n\
money@~ for N=…的錢:food;~ on N=（花錢）在…:clothes;a sum of ~=一筆錢@@save money=省錢;enough money=足夠的錢;spend money on=花錢在…;raise money=募款;extra money=額外的錢;make money=賺錢;waste money=浪費錢;time is money=時間就是金錢;pocket money=零用錢;borrow money from=向…借錢@不可數\n\
monitor@@@monitor sb.'s progress=追蹤某人的進度;monitor blood pressure=監測血壓;a class monitor=班長\n\
monk@@@a Buddhist monk=和尚;live like a monk=過著清苦生活\n\
monkey@@@monkey around=胡鬧;a monkey see, monkey do=有樣學樣\n\
monopoly@~ on N=對…的獨占:the market;~ over N=對…的壟斷:trade\n\
monotony@@@break the monotony=打破單調;the monotony of=…的單調\n\
monster@@@a sea monster=海怪;the green-eyed monster=嫉妒;a monster movie=怪獸電影\n\
monstrous@@@a monstrous crime=駭人的罪行\n\
month@@@last month=上個月;for months=好幾個月;once a month=一個月一次;in the past month=過去一個月;every other month=每隔一個月\n\
monthly@@@a monthly fee=月費;a monthly magazine=月刊\n\
monument@~ to N=…的紀念碑:the dead@@a national monument=國家紀念碑\n\
monumental@@@a monumental task=艱鉅的任務;a monumental achievement=不朽的成就\n\
mood@in a good ~=心情好;in a bad ~=心情差;in the ~ for N=有…的心情:a movie, dancing@be in no ~ to V=沒心情做@mood swings=情緒起伏;set the mood=營造氣氛\n\
moody@@@a moody teenager=情緒化的青少年\n\
moon@on the ~=在月球上@@once in a blue moon=千載難逢;the full moon=滿月;over the moon=欣喜若狂;the Moon Festival=中秋節;moon landing=登月\n\
mooncake@@@eat mooncakes=吃月餅\n\
mop@~ up N=擦乾:the water@@mop the floor=拖地\n\
moral@@@a moral lesson=道德教訓;moral support=精神支持;moral values=道德觀;the moral of the story=故事的寓意\n\
morale@@@boost morale=提升士氣;low morale=士氣低落\n\
morality@@@public morality=公共道德;a sense of morality=道德感\n\
morally@@@morally wrong=道德上錯誤的;morally responsible=有道德責任的\n\
more@~ of N=更多的…:it;~ than N=超過；不只是:ten, a friend@the ~ …, the ~ …=越…就越…;no ~ than=僅僅@more likely to V=更可能做;far more=遠遠更多;more often than not=多半;more importantly=更重要的是;more and more=越來越…;more or less=或多或少;once more=再一次;what is more=而且;no more=不再\n\
moreover@@Moreover, S V=此外，…@@當連接副詞：前面用句號或分號，後面加逗號\n\
morning@in the ~=在早上;on the ~ of N=在…的早上:May 1@@this morning=今天早上;from morning till night=從早到晚;early in the morning=一大早;the next morning=隔天早上@特定某天的早上用 on\n\
mortal@@@a mortal enemy=死敵;mortal danger=致命的危險\n\
mortality@@@infant mortality=嬰兒死亡率;the mortality rate=死亡率\n\
mortgage@~ on N=…的房貸:the house@@pay off the mortgage=還清房貸\n\
mosque@@@pray in a mosque=在清真寺祈禱\n\
mosquito@@@a mosquito bite=蚊子咬的包;mosquito net=蚊帳;mosquito-borne diseases=蚊媒疾病@複數 mosquitoes\n\
most@~ of N=大部分的…:the students, my time;at (the) ~=至多@@most likely=很可能;most people=大多數人;the most common=最常見的;in most cases=大多數情況下;make the most of=善用…;most of all=最重要的是;for the most part=大致上@most students＝most of the students；不說 most of students\n\
mostly@@@consist mostly of=大多由…組成;mostly because=主要是因為\n\
motel@@@stay at a motel=住汽車旅館;a roadside motel=路邊汽車旅館\n\
moth@@@like a moth to a flame=飛蛾撲火;moth balls=樟腦丸\n\
mother@@@Mother's Day=母親節;mother tongue=母語;a mother of two=兩個孩子的媽;Mother Nature=大自然;a single mother=單親媽媽\n\
motherhood@@@single motherhood=單親媽媽身分;the joys of motherhood=為人母的喜悅\n\
motif@@@a flower motif=花卉圖案;a recurring motif=反覆出現的主題\n\
motion@in ~=移動中;in slow ~=以慢動作@@motion sickness=動暈症;set N in motion=啟動…;go through the motions=敷衍了事;a motion picture=電影\n\
motionless@@@stand motionless=站著不動;remain motionless=保持不動\n\
motivate@be motivated by N=受…驅使:money, love@~ sb. to V=激勵某人做@highly motivated=動機很強;stay motivated=保持動力\n\
motivation@~ for N=…的動機:his actions, learning@~ to V=做…的動力@lack motivation=缺乏動力;lose motivation=失去動力\n\
motive@~ for N=…的動機:the murder@@an ulterior motive=別有用心\n\
motor@@@a motor vehicle=機動車輛;motor skills=運動技能;an electric motor=電動馬達;a motor race=賽車\n\
motorcycle@by ~=騎機車@@ride a motorcycle=騎機車;a motorcycle accident=機車車禍;a motorcycle license=機車駕照\n\
motorist@@@a passing motorist=路過的駕駛\n\
motto@@@a school motto=校訓;one's motto in life=人生座右銘\n\
mound@~ of N=一堆…:papers, earth@@a pitcher's mound=投手丘;a burial mound=墳塚\n\
mount@~ N on N=把…裝在:a camera, the wall@@mounting pressure=越來越大的壓力;tension mounts=緊張升高\n\
mountain@in the ~s=在山裡;~ of N=堆積如山的…:work@@a high mountain=高山;climb a mountain=爬山;at the foot of the mountain=山腳下;make a mountain out of a molehill=小題大作;a mountain range=山脈\n\
mountainous@@@a mountainous area=多山地區;mountainous waves=如山巨浪\n\
mourn@~ for N=哀悼:the dead;~ over N=為…哀傷:his loss@@mourn the death of=哀悼…的去世\n\
mournful@@@a mournful song=哀傷的歌\n\
mouse@@@a computer mouse=滑鼠;as quiet as a mouse=非常安靜;a mouse trap=捕鼠器@老鼠複數 mice\n\
mouth@by word of ~=口耳相傳;~ of N=…口:the river@@keep one's mouth shut=保密;by mouth=口服;put words in sb.'s mouth=硬說某人說過;make sb.'s mouth water=讓人流口水\n\
movable@@@movable type=活字印刷;movable parts=可動零件\n\
move@~ to N=搬到:Taipei, a new house;~ into N=搬進:the apartment;~ on to N=接著進行:the next topic;~ away from N=離開:the window;be moved by N=被…感動:the story;~ on=繼續向前、放下過去@be ~d to tears=感動落淚@move around=四處移動;make a move=採取行動、離開;move forward=前進;a wise move=明智之舉;move house=搬家;fast-moving=移動快速的\n\
movement@~ of N=…的動作:the eyes;~ for N=爭取…的運動:civil rights;~ toward N=朝…的趨勢:peace@@a social movement=社會運動;the labor movement=勞工運動\n\
movie@in a ~=在電影裡;~ about N=關於…的電影:war@@a horror movie=恐怖片;watch a movie=看電影;see a movie=看電影;go to the movies=去看電影;a movie star=電影明星;an action movie=動作片;movie theater=電影院\n\
mow@~ down N=大量撞倒、射殺:people@@mow the lawn=割草@三態 mow-mowed-mown\n\
much@~ of N=…的大部分:the time;~ to sb.'s surprise=令某人很驚訝:my;as ~ as N=多達:$500@@pay much attention to=很注意…;much higher=高得多;how much=多少;too much=太多;so much for=…到此為止;much more=多得多;not much of a=算不上好的…@接不可數；可數用 many\n\
mud@@@covered in mud=滿是泥巴;stuck in the mud=陷在泥中;a mud slide=土石流\n\
muddy@@@muddy shoes=沾滿泥巴的鞋;muddy the waters=混淆視聽;muddy water=渾水\n\
mudslide@@@cause mudslides=引發土石流\n\
mug@@@a coffee mug=馬克杯;a mug of coffee=一杯咖啡;be mugged=遭搶劫\n\
mule@@@as stubborn as a mule=非常固執;a drug mule=運毒者\n\
multimedia@@@a multimedia presentation=多媒體簡報\n\
multiple@@@multiple choice=選擇題;multiple times=多次;multiple reasons=多種原因\n\
multiplication@@@the multiplication table=九九乘法表\n\
multiply@~ N by N=把…乘以:six, five@@multiply rapidly=快速繁殖、倍增\n\
multitude@a ~ of N=大量的:problems, reasons\n\
mumble@~ to oneself=喃喃自語@@mumble an apology=含糊道歉;Stop mumbling!=別咕噥了\n\
mummy@@@an Egyptian mummy=埃及木乃伊;mummies and daddies=爸爸媽媽（英式兒語）\n\
municipal@@@the municipal government=市政府\n\
mural@@@paint a mural=畫壁畫\n\
murder@@@commit murder=殺人;be charged with murder=被控謀殺;a murder case=謀殺案\n\
murderer@@@a mass murderer=大屠殺兇手;catch the murderer=抓到兇手;a convicted murderer=定罪的殺人犯\n\
murmur@~ to sb.=對某人低語:himself;~ about N=低聲抱怨:the food@@without a murmur=毫無怨言\n\
muscle@@@build muscle=增肌;pull a muscle=拉傷肌肉;muscle pain=肌肉痠痛\n\
muscular@@@a muscular man=肌肉發達的男人\n\
muse@~ on N=沉思:the past;~ about N=沉思:life@@an artist's muse=藝術家的靈感來源\n\
museum@~ of N=…博物館:art@@visit a museum=參觀博物館;an art museum=美術館;a science museum=科學博物館\n\
mushroom@@@wild mushrooms=野菇;poisonous mushrooms=毒菇;mushroom soup=蘑菇湯;a mushroom cloud=蕈狀雲\n\
music@~ to N=把…當伴奏:his ears;to ~=隨著音樂:dance@@download music=下載音樂;listen to music=聽音樂;pop music=流行音樂;classical music=古典音樂;a piece of music=一首樂曲;face the music=承擔後果@不可數\n\
musical@@@a musical instrument=樂器;musical talent=音樂天分;a Broadway musical=百老匯音樂劇\n\
musician@@@a street musician=街頭音樂家;a talented musician=有天分的音樂家;a jazz musician=爵士樂手\n\
must@@~ V=必須；一定@must have V-pp=（過去）一定…;must not=絕不可以;a must=必做、必看的事@must not 是禁止；不必用 don't have to\n\
mustache@@@grow a mustache=留鬍子;a thick mustache=濃密的鬍子@嘴唇上的鬍子；下巴的是 beard\n\
mustard@@@cut the mustard=達到標準;mustard sauce=芥末醬;hot mustard=辣芥末\n\
mute@@@turn the phone on mute=手機開靜音;a mute button=靜音鍵\n\
mutual@@@mutual respect=互相尊重;mutual understanding=互相了解;mutual trust=互信;a mutual friend=共同朋友;the feeling is mutual=彼此彼此\n\
mutually@@@mutually beneficial=互利的;mutually exclusive=互斥的\n\
mysterious@~ about N=對…神神祕祕:his plans@@a mysterious stranger=神祕的陌生人;disappear mysteriously=神祕失蹤\n\
mysteriously@@@mysteriously disappear=神祕失蹤\n\
mystery@~ of N=…之謎:life;~ to sb.=對某人是個謎:me@@solve a mystery=解開謎團;remain a mystery=仍是個謎\n\
mystical@@@a mystical experience=神祕的經驗;mystical powers=神祕力量\n\
myth@~ about N=關於…的迷思:sleep;~ of N=…的神話:creation@the myth that S V=…的錯誤觀念@a common myth=常見的迷思;Greek myths=希臘神話\n\
mythological@@@mythological creatures=神話生物\n\
mythology@@@Greek mythology=希臘神話\n\
nag@~ sb. about N=對某人嘮叨:the housework;~ at sb.=對某人嘮叨:him@nag sb. to V=嘮叨某人做\n\
nail@~ N to N=把…釘到:the wall;~ down N=敲定:a deal@@hit the nail on the head=一針見血;bite one's nails=咬指甲;nail polish=指甲油\n\
naive@~ about N=對…太天真:money@it is ~ of sb. to V=某人做…太天真@naive enough to V=天真到去做;a naive question=天真的問題\n\
naively@@@naively believe=天真地相信\n\
naked@@@the naked eye=肉眼\n\
name@~ N after N=以…命名:his grandfather;be named after N=以…命名:the queen;in the ~ of N=以…的名義:science, love;by the ~ of N=名叫:Tom@@call sb. names=罵人;a brand name=品牌名;make a name for oneself=成名;to name a few=僅舉幾例;sign one's name=簽名;under the name of=以…的名字\n\
namely@~ N=也就是:Tom and Mary@@@用來具體說明，前面加逗號\n\
nap@@@take a nap=小睡;an afternoon nap=午覺\n\
napkin@@@a paper napkin=紙巾;fold a napkin=摺餐巾;a table napkin=餐巾\n\
narrate@be narrated by N=由…旁白:a famous actor\n\
narrative@@@a first-person narrative=第一人稱敘述;narrative writing=敘述文\n\
narrator@@@a first-person narrator=第一人稱敘述者;an unreliable narrator=不可靠的敘述者\n\
narrow@~ down to N=縮小到:two choices@@a narrow street=狹窄的街道;a narrow escape=死裡逃生;narrow the gap=縮小差距;narrow-minded=心胸狹窄的\n\
narrowly@@@narrowly escape=驚險逃過;narrowly miss=差一點;narrowly defeat=險勝\n\
nasty@~ to sb.=對…很壞:her@@a nasty smell=難聞的味道;a nasty shock=很大的打擊;turn nasty=翻臉、變糟\n\
nation@@@the United Nations=聯合國;across the nation=全國各地;a developing nation=開發中國家\n\
national@@@a national park=國家公園;the national anthem=國歌;a national holiday=國定假日;the national flag=國旗;national security=國家安全\n\
nationalism@@@a rise in nationalism=民族主義興起\n\
nationalist@@@nationalist movement=民族主義運動\n\
nationality@@@dual nationality=雙重國籍;people of different nationalities=不同國籍的人\n\
nationwide@@@a nationwide survey=全國調查;nationwide campaign=全國性活動\n\
native@~ to N=原產於:Asia, Australia;~ of N=…的本地人:Taipei@@Native Americans=美洲原住民;one's native language=母語;a native speaker=母語人士\n\
natural@@it is ~ to V=做…很自然;it is ~ that S (should) V=…是理所當然的@a natural disaster=天災;natural resources=天然資源;natural beauty=自然美;natural gas=天然氣;natural selection=天擇\n\
naturalist@@@a famous naturalist=著名的博物學家\n\
naturally@@@come naturally to=對…來說很自然;naturally curious=天生好奇;act naturally=自然表現\n\
nature@~ of N=…的本質:the problem, his job;in ~=在自然界;by ~=天生地@@human nature=人性;Mother Nature=大自然;second nature=習慣成自然;nature reserve=自然保護區;protect nature=保護大自然@「大自然」不加 the\n\
naughty@@@a naughty boy=頑皮的男孩;be naughty=調皮\n\
nausea@@@cause nausea=引起噁心;a feeling of nausea=噁心感\n\
navigate@~ through N=在…中找到方向:the forest@@navigate by the stars=靠星星導航\n\
navigation@@@a navigation system=導航系統\n\
navy@in the ~=在海軍服役@@join the navy=加入海軍;navy blue=深藍色;the US Navy=美國海軍\n\
near@~ to N=靠近:the station@@in the near future=在不久的將來;near here=在這附近;draw near=接近;a near miss=差點發生的意外@near + 地點可直接接；nearly 是「幾乎」\n\
nearby@@@a nearby town=附近的城鎮;live nearby=住在附近@介係詞用 near，不說 nearby the school\n\
nearly@@@nearly all=幾乎全部;not nearly enough=遠遠不夠;nearly every day=幾乎每天\n\
nearsighted@@@be nearsighted=近視@英式用 shortsighted\n\
neat@@@neat and tidy=整齊乾淨;neat handwriting=工整的字跡\n\
necessarily@@@not necessarily=不一定\n\
necessary@~ for N=對…必要:success, health;if ~=必要時@it is ~ (for sb.) to V=做…是必要的;it is ~ that S (should) V=…是必要的@take necessary steps=採取必要措施;absolutely necessary=絕對必要;a necessary evil=必要之惡\n\
necessity@~ of N/Ving=…的必要性:exercise;~ for N=…的必需品:life;out of ~=出於需要@@basic necessities=基本必需品;necessity is the mother of invention=需要為發明之母\n\
neck@@@neck and neck=不分上下;a pain in the neck=討厭的人或事;break one's neck=拼命;a stiff neck=脖子僵硬\n\
necklace@@@a pearl necklace=珍珠項鍊;wear a necklace=戴項鍊;a gold necklace=金項鍊\n\
necktie@@@wear a necktie=打領帶;loosen one's necktie=鬆開領帶\n\
need@~ for N=對…的需要:food, change;in ~ of N=需要:help, repair@~ to V=需要做;~ Ving=需要被…;there is no ~ to V=不必做…@meet sb.'s needs=滿足需求;in need=有困難的;if need be=如有必要;special needs=特殊需求;basic needs=基本需求@The car needs washing.＝needs to be washed\n\
needle@@@a needle and thread=針線;a needle in a haystack=海底撈針;pins and needles=發麻\n\
needlessly@@@needlessly worry=無謂地擔心\n\
needy@@@help the needy=幫助窮人;needy families=貧困家庭@the needy 指「窮困的人」，當複數\n\
negative@~ about N=對…消極:life@@a negative impact=負面影響;a negative effect=負面影響;negative thoughts=負面想法;a negative attitude=消極的態度\n\
negatively@@@negatively affect=負面影響;respond negatively=反應負面\n\
neglect@~ of N=對…的忽視:duty@~ to V=忘了做@neglect one's health=忽視健康;neglect one's duties=怠忽職守\n\
negligible@@@a negligible difference=微不足道的差別\n\
negotiate@~ with sb.=與某人談判:the boss;~ over N=就…談判:pay;~ for N=爭取:better terms@@negotiate a deal=談成協議\n\
negotiation@~ with N=與…的談判:the union;~ between A and B=A、B 間的談判:the two sides;under ~=談判中:the deal is@@enter into negotiations=展開談判\n\
neighbor@~ to N=…的鄰居:us@@a next-door neighbor=隔壁鄰居;neighboring countries=鄰國\n\
neighborhood@in the ~=在附近:live@@a quiet neighborhood=安靜的社區\n\
neighboring@@@neighboring countries=鄰國;a neighboring town=鄰鎮\n\
neither@~ of N=兩者都不:them, the answers@~ A nor B=既非 A 也非 B;Neither do I=我也不@me neither=我也不@neither of 接單數動詞；neither A nor B 動詞跟著 B\n\
nephew@@@nieces and nephews=姪子姪女\n\
nerve@@have the nerve to V=竟敢做@get on one's nerves=惹某人心煩;lose one's nerve=失去勇氣\n\
nervous@~ about N=對…緊張:the exam, the interview;~ of N=害怕:dogs@@a nervous breakdown=精神崩潰;feel nervous=感到緊張;get nervous=緊張起來;the nervous system=神經系統\n\
nervously@@@laugh nervously=緊張地笑\n\
nest@@@build a nest=築巢;a bird's nest=鳥巢;leave the nest=離家自立;an empty nest=空巢;a nest egg=儲蓄\n\
net@@@a fishing net=漁網;surf the Net=上網;net income=淨收入;a safety net=安全網\n\
network@~ of N=…的網絡:roads, friends;~ with sb.=與某人建立人脈:other professionals@@a social network=社交網絡;a computer network=電腦網路;a TV network=電視網\n\
neurological@@@a neurological disorder=神經系統疾病\n\
neuron@@@brain neurons=腦神經元\n\
neuroscientist@@@a leading neuroscientist=頂尖神經科學家\n\
neutral@~ in N=在…保持中立:the war@@remain neutral=保持中立;a neutral country=中立國;carbon neutral=碳中和\n\
never@@~ V=從不…;have ~ p.p.=從來沒有…過@never mind=沒關係;never again=再也不;never fail to V=總是會做;better late than never=遲做總比不做好@放句首要倒裝：Never have I seen…\n\
nevertheless@@Nevertheless, S V=然而、儘管如此…@@當連接副詞：前面用句號或分號，不能直接接兩個句子\n\
new@~ to N=對…不熟、新加入:the job, me@@a new product=新產品;a new study=新研究;a new form of=一種新的…;brand new=全新的;what's new=有什麼新鮮事;a new start=新的開始;new to the area=剛搬來這一帶\n\
newborn@@@a newborn baby=新生兒;a newborn calf=剛出生的小牛\n\
newcomer@~ to N=…的新手、新來的人:the city, the field@@welcome newcomers=歡迎新人\n\
newly@@@newly built=新建的;newly married=新婚的;newly discovered=新發現的;newly weds=新婚夫婦\n\
news@~ for sb.=對某人來說的消息:students;~ about N=關於…的消息:the accident;~ of N=…的消息:his death;on the ~=在新聞上;in the ~=上新聞@the ~ that S V=…的消息@good news=好消息;a piece of news=一則新聞;breaking news=突發新聞;break the news to=告訴…（壞）消息;fake news=假新聞@不可數，動詞用單數\n\
newspaper@in the ~=在報紙上@@read the newspaper=看報紙;a daily newspaper=日報;a newspaper article=報紙文章\n\
next@~ to N=在…旁邊；幾乎:the bank, nothing@@the next day=隔天;next month=下個月;next time=下次;the next morning=隔天早上;next door=隔壁;who's next=下一個是誰;next to impossible=幾乎不可能\n\
nice@~ to sb.=對某人好:me@it is ~ of sb. to V=某人做…人真好;it is ~ to V=做…很好@nice to meet you=很高興認識你\n\
nickel@@@nickel and dime=斤斤計較;a nickel coin=五分鎳幣\n\
nickname@~ for sb.=某人的綽號:him@be nicknamed N=被取綽號叫@give sb. a nickname=替某人取綽號\n\
nicotine@@@nicotine addiction=尼古丁成癮\n\
niece@@@nieces and nephews=姪子姪女\n\
night@at ~=在晚上;on the ~ of N=在…的晚上:May 1;by ~=在夜間;~ after ~=夜復一夜;during the ~=在夜間@@last night=昨晚;stay up all night=熬夜;have a good night's sleep=睡個好覺;overnight=一夜之間;day and night=日日夜夜;a night market=夜市\n\
nightclub@@@go to a nightclub=上夜店\n\
nightlife@@@an exciting nightlife=精彩的夜生活@不可數\n\
nightmare@~ about N=關於…的惡夢:monsters@@have a nightmare=做惡夢;a living nightmare=活生生的惡夢\n\
nitrogen@@@liquid nitrogen=液態氮\n\
no@@@no longer=不再;no matter=無論;no more than=僅僅;no wonder=難怪;no doubt=無疑地;in no time=立刻;by no means=絕不\n\
nobility@@@a member of the nobility=貴族;nobility of heart=心靈高貴\n\
noble@@@a noble cause=崇高的目標;of noble birth=出身貴族\n\
nobody@@@nobody else=沒有其他人;nobody but=只有…@接單數動詞\n\
nocturnal@@@nocturnal animals=夜行性動物\n\
nod@~ to N=向…點頭:me;~ off=打瞌睡@@nod one's head=點頭;nod in agreement=點頭同意;give sb. a nod=對某人點頭\n\
noise@@@make noise=製造噪音;make a noise=發出聲音;noise pollution=噪音汙染;background noise=背景噪音;a loud noise=巨大的聲響\n\
noisy@@@a noisy street=吵鬧的街道;noisy neighbors=吵鬧的鄰居;get noisy=變吵\n\
nominal@@@a nominal fee=象徵性的費用;the nominal leader=名義上的領袖\n\
nominate@~ sb. for N=提名某人角逐:an award;~ sb. as N=提名某人為:chairman@@be nominated for an Oscar=入圍奧斯卡\n\
nomination@~ for N=…的提名:best actor@@receive a nomination=獲得提名\n\
nominee@~ for N=…的提名人:president, the award@@a presidential nominee=總統提名人;an Oscar nominee=奧斯卡入圍者\n\
non-alcoholic@@@non-alcoholic drinks=無酒精飲料\n\
non-profit@@@a non-profit organization=非營利組織;non-profit groups=非營利團體\n\
non-smoker@@@a lifelong non-smoker=從不吸菸的人\n\
non-smoking@@@a non-smoking area=禁菸區\n\
non-verbal@@@non-verbal communication=非語言溝通\n\
none@~ of N=沒有一個…:them, the students;~ other than N=正是:the president@@none of your business=不關你的事;second to none=首屈一指;bar none=無一例外\n\
nonetheless@@@but nonetheless=但仍然@＝nevertheless；句首後面加逗號\n\
nonfiction@@@nonfiction books=非小說類書籍\n\
nonprofit@@@a nonprofit organization=非營利組織\n\
nonsense@@@talk nonsense=胡說八道;complete nonsense=一派胡言@不可數\n\
nonstop@@@talk nonstop=講個不停;a nonstop flight=直飛班機\n\
noodle@@@beef noodles=牛肉麵;instant noodles=泡麵;a bowl of noodles=一碗麵;fried noodles=炒麵\n\
noon@at ~=在中午@@before noon=中午前;around noon=中午左右\n\
nor@@@neither A nor B=A 和 B 都不@放句首要倒裝：nor do I；動詞與 B 一致\n\
norm@@@social norms=社會規範;become the norm=成為常態\n\
normal@~ for sb. to V=某人做…是正常的@@return to normal=恢復正常;above normal=高於正常;a normal life=正常生活\n\
normally@@@as normally=如平常;normally take=通常花;breathe normally=正常呼吸\n\
north@~ of N=在…以北:the city;in the ~ of N=在…的北部:Taiwan@@North America=北美;the North Pole=北極;head north=往北走\n\
northeastern@in ~ N=在…東北部:Taiwan@@the northeastern coast=東北海岸\n\
northern@@@northern Taiwan=臺灣北部;the northern hemisphere=北半球;northern lights=北極光;Northern Europe=北歐\n\
northward@~ to N=向北到:the border@@move northward=北移;travel northward=往北走\n\
northwest@in the ~ of N=在…的西北部:the country@@northwest of=在…西北方\n\
nose@@@a runny nose=流鼻水;blow one's nose=擤鼻涕;have a nose for=對…有敏銳直覺;under one's nose=就在眼前\n\
nostalgic@~ for/about N=懷念:the old days, childhood@@feel nostalgic=感到懷舊\n\
nostril@@@flare one's nostrils=張大鼻孔\n\
not@@~ to V=不要做@not at all=一點也不;not only... but also=不但…而且;not until=直到…才;not yet=還沒;not all=並非全部;whether or not=無論是否\n\
notable@~ for N=因…而出名:its beauty@@a notable exception=明顯的例外\n\
notably@@@most notably=尤其是;notably absent=明顯缺席\n\
notch@@@top-notch=一流的;cut a notch=刻痕\n\
note@~ down=記下;~ to sb.=給某人的便條:my teacher@~ that S V=注意到、請注意…@write a note=寫紙條;take notes=做筆記;make a note of=把…記下來;take note of=留意…;be noted for=以…聞名;a thank-you note=感謝卡\n\
notebook@@@take notes in a notebook=在筆記本做筆記;a notebook computer=筆記型電腦\n\
noteworthy@@@a noteworthy achievement=值得注意的成就\n\
nothing@~ but N=只有:trouble, lies;for ~=免費、白白;~ to do with N=與…無關:me@have ~ to V=沒有…可做@nothing special=沒什麼特別;nothing like=完全不像…;do nothing but V=除了…什麼都不做;good for nothing=一無是處\n\
notice@without ~=未事先通知;on short ~=臨時通知;until further ~=直到另行通知@~ that S V=注意到…;~ sb. V/Ving=注意到某人做@notice the difference=注意到差別;take notice of=注意到…;escape one's notice=沒注意到;come to sb.'s notice=引起某人注意;give notice=提出辭呈\n\
noticeable@@it is ~ that S V=…很明顯@a noticeable difference=明顯的差別;a noticeable change=明顯的改變\n\
noticeably@@@noticeably different=明顯不同;noticeably better=明顯變好\n\
notify@~ sb. of N=通知某人:the change, the result@~ sb. that S V=通知某人…@@＝ inform sb. of\n\
notion@~ of N=…的概念:freedom@the notion that S V=…的想法\n\
notorious@~ for N=因…惡名昭彰:its traffic;~ as N=以…惡名昭彰:a liar@@a notorious criminal=惡名昭彰的罪犯@好的名聲用 famous for\n\
notoriously@@@notoriously difficult=出了名的難\n\
nourish@be nourished by N=受…滋養:sunlight, water@@nourishing food=營養的食物\n\
nourishment@~ from N=來自…的營養:food@@provide nourishment=提供營養\n\
novel@~ by sb.=某人寫的小說:Mark Twain@~ about N=關於…的小說@a graphic novel=圖像小說;a science fiction novel=科幻小說;a historical novel=歷史小說;a novel idea=新奇的點子\n\
novelist@@@a best-selling novelist=暢銷小說家\n\
novelty@@@the novelty wears off=新鮮感消失\n\
november@in November=在11月;on November N=在11月某日:3, 10@@early November=11月初;late November=11月底@有日期用 on，只有月份用 in\n\
novice@~ at N=…的新手:cooking\n\
now@from ~ on=從現在起;by ~=到現在（已經）;for ~=暫時;until ~=直到現在@~ that S V=既然…@right now=現在、馬上;just now=剛才;now and then=偶爾;now or never=機不可失\n\
nowadays@@Nowadays, S V=現今…@people nowadays=現在的人@跟現在式一起用\n\
nowhere@@@in the middle of nowhere=在偏僻的地方;come out of nowhere=突然冒出來;get nowhere=毫無進展;nowhere near=遠遠不@放句首要倒裝：Nowhere can you find…\n\
nuclear@@@nuclear power=核能;a nuclear power plant=核電廠;nuclear weapons=核武\n\
nucleus@~ of N=…的核心:the team@@the nucleus of an atom=原子核;a cell nucleus=細胞核@複數 nuclei\n\
nude@in the ~=裸體@@a nude painting=裸體畫;a nude beach=天體海灘\n\
nuisance@@@a public nuisance=公害;make a nuisance of oneself=惹人討厭;what a nuisance=真討厭\n\
numb@~ with N=因…而麻木:cold, shock@@go numb=變麻\n\
number@a ~ of N=許多…:students, reasons;the ~ of N=…的數量:visitors;in ~=數量上@@a large number of=大量的…;in large numbers=大批地;reduce the number of=減少…的數量;a growing number of=越來越多的…;a great number of=大量的…;a phone number=電話號碼@a number of 動詞用複數；the number of 動詞用單數\n\
numerical@in ~ order=按數字順序@@numerical data=數據\n\
numerous@@@numerous studies=許多研究;on numerous occasions=多次;too numerous to mention=多得不勝枚舉\n\
numerously@@@numerously attended=很多人參加的@少用，多說 many times 或 in large numbers\n\
nun@@@a Buddhist nun=尼姑;become a nun=當修女\n\
nurse@@@a school nurse=校護;a head nurse=護理長;nurse sb. back to health=照顧某人到康復\n\
nursery@@@a nursery rhyme=童謠;a nursery school=托兒所;a tree nursery=苗圃\n\
nurture@@@nurture a child=養育小孩;nature and nurture=先天與後天;nurture talent=培育人才\n\
nut@@@nuts and bolts=基本要點;be nuts about=為…著迷;a hard nut to crack=難題;mixed nuts=綜合堅果;go nuts=發瘋\n\
nutrient@@@essential nutrients=必需營養素;be rich in nutrients=營養豐富\n\
nutrition@@@good nutrition=良好的營養;nutrition facts=營養標示@不可數\n\
nutritional@@@nutritional value=營養價值;nutritional needs=營養需求\n\
nutritionist@@@consult a nutritionist=諮詢營養師\n\
nutritious@@@a nutritious meal=營養的一餐\n\
o'clock@at ... ~=在…點鐘@@five o'clock=五點鐘@只用在整點\n\
oak@@@an oak tree=橡樹;solid oak=實心橡木\n\
oasis@~ of N=…的綠洲:calm, peace@@a desert oasis=沙漠綠洲@複數 oases\n\
oath@under ~=在宣誓下:testify@@take an oath=宣誓;break an oath=違背誓言\n\
oatmeal@@@a bowl of oatmeal=一碗燕麥粥;oatmeal cookies=燕麥餅乾\n\
obedience@~ to N=對…的服從:the law, parents@@blind obedience=盲從\n\
obedient@~ to N=服從:his parents@@an obedient dog=聽話的狗\n\
obediently@@@sit obediently=乖乖坐著\n\
obey@@@obey the rules=遵守規則;obey one's parents=聽父母的話;obey the law=守法;obey orders=服從命令@及物，不加 to；名詞 obedience to\n\
obituary@@@an obituary notice=訃聞\n\
object@~ to N/Ving=反對:the plan, being treated like a child;~ of N=…的對象、目標:attention@~ that S V=反對說…@a large object=大型物體;money is no object=錢不是問題;a strange object=奇怪的物體;an everyday object=日常用品;an ordinary object=普通物品@to 是介係詞，接 Ving\n\
objection@~ to N/Ving=對…的反對:the plan, building a dam@@raise an objection=提出異議;have no objection to=不反對…@to 是介係詞，接 Ving\n\
objective@~ of N=…的目標:the project;~ about N=對…客觀:the matter@@achieve an objective=達成目標;an objective opinion=客觀的意見\n\
objectively@@@view sth. objectively=客觀看待;judge objectively=客觀判斷\n\
objectivity@@@lack objectivity=缺乏客觀\n\
obligation@~ to N=對…的義務:society, his family;under an ~=有義務@have an ~ to V=有義務做@a legal obligation=法律義務;fulfill an obligation=履行義務\n\
oblige@be ~d to sb. for N=因…感激某人:your help@be obliged to V=不得不做;feel obliged to V=覺得有義務做\n\
obscure@@@an obscure reason=不明的原因;obscure the view=遮住視線\n\
observant@@@an observant child=觀察敏銳的孩子\n\
observation@~ of N=對…的觀察:animals;under ~=觀察中;~ on N=關於…的評論:life@@make an observation=發表評論、觀察到\n\
observatory@@@an astronomical observatory=天文臺\n\
observe@~ sb. V/Ving=觀察到某人做@~ that S V=注意到…@observe the rules=遵守規則;observe carefully=仔細觀察;observe a holiday=過節\n\
observer@@@an outside observer=旁觀者\n\
obsess@be ~ed with N=沉迷於:his weight, games;~ over N=一直想著:details\n\
obsession@~ with N=對…的著迷:money, weight@@become an obsession=成為執念\n\
obstacle@~ to N=…的障礙:success, progress@@overcome an obstacle=克服障礙;face obstacles=面對障礙\n\
obstinate@~ about N=對…固執:his opinion@@an obstinate child=固執的孩子\n\
obstruct@@@obstruct the view=擋住視線;obstruct traffic=阻礙交通\n\
obtain@~ N from N=從…取得:the library, the government@@obtain a visa=取得簽證;obtain permission=取得許可;obtain information=取得資訊\n\
obvious@~ to N=對…很明顯:everyone@it is ~ that S V=…很明顯@an obvious reason=明顯的原因;for obvious reasons=理由很明顯;state the obvious=說廢話\n\
obviously@@@obviously wrong=顯然錯的;quite obviously=很明顯\n\
occasion@on ~=偶爾;on the ~ of N=在…的時候:his birthday@@a special occasion=特別的場合;on several occasions=好幾次;a formal occasion=正式場合\n\
occasional@@@an occasional visit=偶爾的拜訪;occasional showers=偶陣雨\n\
occasionally@@@only occasionally=只偶爾;occasionally V=偶爾做\n\
occupant@~ of N=…的居住者、使用者:the house, the car\n\
occupation@by ~=職業是@@a dangerous occupation=危險的職業;military occupation=軍事占領\n\
occupational@@@occupational diseases=職業病;an occupational hazard=職業危害\n\
occupy@~ oneself with N=忙於:reading;be occupied with N=忙於:work;be occupied in Ving=忙著做:cleaning@@occupy a position=占有地位;keep sb. occupied=讓某人有事做\n\
occur@~ in N=發生於:1999, nature;~ to sb.=（想法）浮現在某人腦海:me, him@it ~s to sb. that S V=某人突然想到…@occur naturally=自然發生;frequently occur=經常發生@不及物，沒有被動；過去式 occurred\n\
occurrence@@@a common occurrence=常見的事;a rare occurrence=罕見的事\n\
ocean@in the ~=在海裡@@the Pacific Ocean=太平洋;a drop in the ocean=滄海一粟;ocean pollution=海洋汙染;ocean current=洋流\n\
october@in October=在10月;on October N=在10月某日:3, 10@@early October=10月初;late October=10月底@有日期用 on，只有月份用 in\n\
octopus@@@a giant octopus=巨型章魚;grilled octopus=烤章魚\n\
odd@~ about N=…很奇怪:him@it is ~ that S V=…很奇怪@odd numbers=奇數;against all odds=克服萬難;odd jobs=零工\n\
odds@against all ~=克服萬難:succeed;at ~ with N=與…不和、不一致:his boss, the facts;~ of Ving=…的機率:winning@the odds are that S V=很可能…@beat the odds=克服不利條件\n\
odor@@@body odor=體臭;an unpleasant odor=難聞的味道\n\
of@~ N=…的:the city, my friends@@made of=由…製成;because of=因為;out of=從…出來;of course=當然;of all=在所有…之中;instead of=而不是\n\
off@~ N=離開；從…掉落:the bus, the wall@@take off=起飛；脫掉;turn off=關掉;put off=延後;get off=下車;show off=炫耀;call off=取消;on and off=斷斷續續;day off=休假\n\
offend@be offended by N=被…冒犯:his words;be offended at N=對…不悅:the joke;~ against N=違反:the law@@easily offended=容易被冒犯\n\
offense@~ against N=對…的犯罪、違反:the law@@take offense at=因…生氣;no offense=無意冒犯;a serious offense=重罪\n\
offensive@~ to N=冒犯到:women@@offensive language=冒犯的言語;an offensive smell=難聞的味道\n\
offer@~ N to sb.=向某人提供:the customers;~ of N=…的提議:help;on ~=特價中@~ to V=主動提議做;~ sb. N=提供某人…@offer an opportunity=提供機會;offer help=提供協助;accept an offer=接受提議;turn down an offer=拒絕提議;a job offer=錄取通知;a special offer=特價\n\
offering@@@paper offerings=紙紮祭品;make an offering=獻祭;a peace offering=賠罪禮物\n\
office@in ~=在職、執政;at the ~=在辦公室@@a post office=郵局;run for office=競選公職;take office=就職;office hours=辦公時間;an office worker=上班族\n\
officer@@@a police officer=警察;an army officer=軍官\n\
official@@@a city official=市府官員;an official language=官方語言;an official website=官網;a government official=政府官員\n\
officially@@@officially open=正式啟用;officially announce=正式宣布;be officially recognized=獲官方認可\n\
officiate@~ at N=主持、擔任裁判:the wedding, the game\n\
offshore@@@an offshore island=離島;offshore wind farms=離岸風場\n\
offspring@@@produce offspring=產生後代@單複數同形\n\
often@@@more often than not=通常;every so often=偶爾;how often=多久一次;as is often the case=這是常有的事\n\
oh@@@oh no=糟了;oh, well=算了\n\
oil@@@olive oil=橄欖油;crude oil=原油;oil price=油價;oil spill=漏油;burn the midnight oil=熬夜\n\
oily@@@oily skin=油性皮膚;oily food=油膩食物\n\
ointment@@@apply ointment=塗藥膏\n\
ok@~ with sb.=某人可以接受:me@it is ~ to V=做…沒關係@feel OK=感覺還好;look OK=看起來沒問題\n\
old@@@an old building=老建築;an old friend=老朋友;old-fashioned=過時的;ten years old=十歲;in the old days=從前;old age=老年\n\
olive@@@olive oil=橄欖油;an olive branch=橄欖枝（和平）;hold out an olive branch=主動求和\n\
omen@~ of N=…的預兆:bad luck@@a good omen=好兆頭;a bad omen=惡兆\n\
ominous@@@an ominous sign=不祥之兆;ominous clouds=不祥的烏雲\n\
omit@~ N from N=把…從…刪除:his name, the list@omit to V=忘了做\n\
on@~ N=在…上；在（某日）；關於:the table, Monday, history;~ Ving=一…就:arriving home@@on time=準時;on purpose=故意;depend on=依靠;turn on=打開;go on=繼續;on foot=步行;and so on=等等;on sale=特價\n\
once@at ~=馬上、同時;~ in a while=偶爾;all at ~=突然@~ S V=一旦…@once upon a time=從前;once again=再一次;once a week=一週一次;once and for all=一勞永逸;once in a lifetime=一生一次\n\
one@~ of N=…之一:the best books@@one another=互相;one by one=一個接一個;no one=沒有人\n\
oneself@by ~=獨自;for ~=為自己;of ~=自行@@enjoy oneself=玩得開心;help oneself to=自行取用@隨主詞變成 myself, yourself...\n\
ongoing@@@an ongoing process=持續的過程;an ongoing debate=持續進行的辯論\n\
onion@@@chop onions=切洋蔥;green onions=青蔥;onion rings=洋蔥圈;spring onions=青蔥\n\
online@@@shop online=線上購物;online games=線上遊戲;go online=上網;an online course=線上課程\n\
only@@~ to V=不料卻…;the ~ N to V=唯一…的人@the only way to V=做…的唯一方法;the only thing=唯一的事;not only … but also=不僅…而且;if only=要是…就好了;an only child=獨生子女;only if=只有…才;the only one=唯一的一個@Only + 副詞片語放句首要倒裝\n\
onset@~ of N=…的開始:winter, the disease;at the ~ of N=在…開始時\n\
onstage@@@go onstage=上臺;perform onstage=在臺上表演\n\
onto@~ N=到…上面:the stage, the roof@@hold onto=緊抓;get onto=上（車）；開始談;be onto sth.=發現重要的事\n\
onward@from ... ~=從…起@@from now onward=從現在起\n\
onwards@from ... ~=從…起@@from now onwards=從現在起\n\
open@~ to N=對…開放、願意接受:the public, new ideas;~ up=開放、敞開心扉;~ N with N=用…打開:a key@@in the open air=在戶外;officially open=正式開幕;keep an open mind=保持開放的心態;open an account=開戶;open a business=開店\n\
opener@@@a bottle opener=開瓶器;a can opener=開罐器;an eye-opener=令人大開眼界的事\n\
opera@@@an opera house=歌劇院;a soap opera=肥皂劇;Taiwanese opera=歌仔戲;an opera singer=歌劇演唱家;Beijing opera=京劇\n\
operate@~ on N=替…動手術:the patient, his knee@@operate a machine=操作機器;operate a business=經營事業;an operating system=作業系統\n\
operation@~ on N=…的手術:his knee, the heart;in ~=運作中@@have an operation=動手術;perform an operation=進行手術;a rescue operation=救援行動\n\
operational@@@fully operational=完全可運作的;operational costs=營運成本;become operational=開始運作\n\
operative@@@fully operative=完全運作的;become operative=生效；開始運作;a secret operative=特務\n\
operator@@@a telephone operator=總機;a tour operator=旅行業者;a machine operator=機器操作員\n\
opinion@in one's ~=依某人看來;~ of N=對…的評價:him, the film;~ on N=關於…的意見:the issue;~ about N=關於…的意見:politics@be of the ~ that S V=認為…@public opinion=輿論;express an opinion=表達意見;give one's opinion=提出意見;a difference of opinion=意見不同;a second opinion=第二意見\n\
opponent@~ of N=反對…的人:the plan;~ in N=在…的對手:the debate@@defeat one's opponent=打敗對手;a political opponent=政敵\n\
opportunity@~ for N=…的機會:growth, success@~ to V=做…的機會@offer an opportunity=提供機會;take the opportunity to V=趁機做;miss an opportunity=錯過機會;job opportunities=工作機會;equal opportunity=機會均等\n\
oppose@be opposed to N/Ving=反對:the war, raising taxes;as ~d to N=而不是、相對於@~ N/Ving=反對@strongly oppose=強烈反對@動詞 oppose 及物不加 to；形容詞 be opposed to\n\
opposite@~ to N=與…相反:mine;the ~ of N=…的相反:love;~ N=在…對面:the bank@@the opposite sex=異性;in the opposite direction=往反方向;quite the opposite=正好相反\n\
opposition@~ to N=對…的反對:the plan;in ~ to N=反對:the law@@strong opposition=強烈反對;the opposition party=反對黨;face opposition=面臨反對\n\
oppress@@@the oppressed=受壓迫的人;oppress the poor=壓迫窮人\n\
oppression@~ of N=對…的壓迫:women@@political oppression=政治壓迫\n\
oppressive@@@oppressive heat=悶熱;an oppressive government=壓迫人民的政府\n\
oppressor@@@fight one's oppressors=反抗壓迫者\n\
opt@~ for N=選擇:the cheaper one, surgery;~ out of N=選擇退出:the program@~ to V=選擇做\n\
optical@@@an optical illusion=視錯覺\n\
optimism@~ about N=對…的樂觀:the future@@cautious optimism=審慎樂觀\n\
optimistic@~ about N=對…樂觀:the future, his chances@~ that S V=樂觀認為…@cautiously optimistic=審慎樂觀\n\
optimistically@@@speak optimistically=樂觀地說\n\
option@have no ~ but to V=除了做…別無選擇@~ of Ving=做…的選擇@keep one's options open=保留選擇餘地;a cheaper option=較便宜的選擇\n\
optional@@@an optional course=選修課\n\
or@@@either A or B=A 或 B;or else=否則;whether ... or not=是否;sooner or later=遲早;one or two=一兩個@祈使句＋or＝否則\n\
oral@@@an oral exam=口試;an oral report=口頭報告;oral health=口腔健康\n\
orange@@@orange juice=柳橙汁;an orange tree=柳橙樹;apples and oranges=無法相比的事物\n\
orbit@in ~ around N=在繞行…的軌道上:Mars@orbit the Earth=繞地球運行@go into orbit=進入軌道\n\
orchard@@@an apple orchard=蘋果園;a fruit orchard=果園\n\
orchestra@@@a symphony orchestra=交響樂團;conduct an orchestra=指揮樂團;a school orchestra=學校管弦樂團\n\
ordeal@@@go through an ordeal=經歷磨難\n\
order@in ~=井然有序;out of ~=故障;in ~ for N to V=為了讓…:him;~ N from N=向…訂購:the website;on ~=已訂購;in ~ of N=依…順序:importance@in ~ to V=為了做;in ~ that S can V=為了…;~ sb. to V=命令某人做@birth order=出生順序;in alphabetical order=按字母順序;place an order=下訂單;take one's order=為某人點餐;law and order=治安;keep order=維持秩序\n\
orderly@@@in an orderly manner=井然有序地;an orderly line=整齊的隊伍\n\
ordinarily@@@more than ordinarily=異常地\n\
ordinary@out of the ~=不尋常的@@ordinary people=一般人;an ordinary day=平凡的一天\n\
organ@@@an organ transplant=器官移植;organ donation=器官捐贈;internal organs=內臟\n\
organic@@@organic food=有機食物;organic farming=有機農業\n\
organism@@@living organisms=生物;a single-celled organism=單細胞生物;marine organisms=海洋生物\n\
organization@~ of N=…的組織:the event@@an international organization=國際組織;a charity organization=慈善機構;a nonprofit organization=非營利組織;the World Health Organization=世界衛生組織\n\
organize@@@organize a party=籌辦派對;organize one's thoughts=整理思緒;well-organized=有條理的\n\
organizer@@@an event organizer=活動主辦人;a personal organizer=記事本\n\
orient@be oriented toward N=以…為導向:success@@orient oneself=弄清方位;goal-oriented=目標導向的\n\
oriental@@@oriental art=東方藝術;oriental culture=東方文化@指人有冒犯意味，用 Asian\n\
orientation@~ to N=對…的適應、方向:the job@@an orientation program=新生訓練;sexual orientation=性傾向;an orientation session=說明會\n\
origin@~ of N=…的起源:the universe, the word;of … ~=…出身:Chinese;in ~=起源上@@country of origin=原產地;have its origin in=起源於…;family origin=家庭出身\n\
original@~ to N=原屬於:this area@@the original plan=原本的計畫;an original idea=原創的點子;in the original=用原文\n\
originality@@@lack originality=缺乏創意\n\
originally@@@be originally from=原本來自;originally designed for=原先為…設計;originally planned=原定的\n\
originate@~ from N=源自:a French word;~ in N=起源於（地點、時間）:China;~ with sb.=由某人首創:him@@@不及物，沒有被動\n\
ornament@be ornamented with N=以…裝飾:gold@@Christmas ornaments=聖誕裝飾品\n\
orphan@~ed by N=因…成為孤兒:the war@@a war orphan=戰爭孤兒;be left an orphan=成了孤兒\n\
orphanage@in an ~=在孤兒院@@grow up in an orphanage=在孤兒院長大;run an orphanage=經營孤兒院\n\
orthodox@@@orthodox medicine=正統醫學;orthodox views=正統觀點;the Orthodox Church=東正教會\n\
other@~ than N=除了…:English;each ~=互相@the ~ Ns=其他所有的@on the other hand=另一方面;in other words=換句話說;the other day=前幾天;every other day=每隔一天;one after the other=一個接一個;or other=某個…@一個…另一個：one…the other；一些…其他的：some…others\n\
otherwise@@Otherwise, S V=否則，…@unless otherwise stated=除非另有說明;think otherwise=有不同看法\n\
ought@@~ to V=應該@ought not to=不應該\n\
ounce@~ of N=一盎司…；一點點:gold, common sense@@every ounce of=每一分…;An ounce of prevention is worth a pound of cure.=預防勝於治療\n\
oust@~ sb. from N=把某人趕下:office, power\n\
out@~ of N=從…出來；出於；沒有:the house, curiosity, money;nine ~ of ten N=十個…有九個:people@@out of date=過時;out of order=故障;out of control=失控;out of the question=不可能;out of work=失業;out of sight, out of mind=眼不見為淨\n\
out-of-date@@@out-of-date information=過時的資訊\n\
outbreak@~ of N=…的爆發:war, flu, disease@@an outbreak of COVID-19=新冠疫情爆發@動詞是 break out\n\
outburst@~ of N=…的爆發:anger, laughter@@an emotional outburst=情緒爆發\n\
outcome@~ of N=…的結果:the election, the game@@a positive outcome=正面的結果;predict the outcome=預測結果\n\
outdated@@@outdated equipment=過時的設備;outdated information=過時的資訊\n\
outdoor@@@outdoor activities=戶外活動;outdoor sports=戶外運動\n\
outdoors@@@play outdoors=在戶外玩;spend time outdoors=花時間在戶外;the great outdoors=大自然@outdoors 副詞；outdoor 形容詞\n\
outer@@@outer space=外太空;the outer layer=外層\n\
outfit@@@a new outfit=一套新衣服\n\
outgoing@@@an outgoing personality=外向的個性;outgoing calls=撥出的電話\n\
outing@~ to N=去…的郊遊:the zoo@@a family outing=家庭出遊\n\
outlandish@@@outlandish clothes=奇裝異服\n\
outlaw@@@outlaw smoking=明令禁止吸菸\n\
outlet@~ for N=…的發洩管道:anger, stress@@an outlet store=暢貨中心;a power outlet=插座\n\
outline@~ of N=…的大綱:the plan@@in outline=概略地;write an outline=寫大綱\n\
outlook@~ on N=對…的看法:life;~ for N=…的前景:the economy@@a positive outlook on life=正面的人生觀\n\
outmoded@@@outmoded ideas=過時的想法\n\
outnumber@be outnumbered by N=數量不及:women;~ N by N=以（比例）多過:two to one\n\
output@@@increase output=增加產量;industrial output=工業產量\n\
outrage@~ at N=對…的憤怒:the decision@@public outrage=公憤;cause outrage=引起憤怒\n\
outrageous@@it is ~ that S V=…太離譜了@outrageous prices=離譜的價格;outrageous behavior=令人髮指的行為\n\
outright@@@an outright lie=徹頭徹尾的謊言;be killed outright=當場死亡\n\
outset@at the ~=在開始時;from the ~=從一開始@@@常用於介係詞片語\n\
outside@~ of N=除…之外；在…外:work;~ N=在…外面:the house;on the ~=在外面、從外表看@@the outside world=外界;go outside=出去外面;outside help=外援;play outside=在外面玩\n\
outsider@~ to N=…的局外人:the group@@feel like an outsider=覺得自己像局外人;a complete outsider=完全的局外人\n\
outskirts@on the ~ of N=在…的郊區:the city@@@常用複數，介係詞用 on\n\
outsmart@@@outsmart one's opponent=智取對手\n\
outspoken@~ about N=直言…:the issue@@an outspoken critic=直言不諱的批評者\n\
outstanding@~ in N=在…很傑出:math@@outstanding performance=傑出的表現;an outstanding student=傑出的學生\n\
outward@~ from N=從…向外:the center@@outward appearance=外表\n\
outweigh@@@the benefits outweigh the risks=利大於弊;outweigh the disadvantages=勝過缺點\n\
oval@@@the Oval Office=白宮橢圓形辦公室;an oval face=鵝蛋臉\n\
oven@in the ~=在烤箱裡@@a microwave oven=微波爐;preheat the oven=預熱烤箱;fresh from the oven=剛出爐\n\
over@~ N=超過；在…上方；在…期間:100, the past ten years@@over and over again=一再;all over the world=全世界;be over=結束;over time=隨著時間;over there=在那裡;get over=克服\n\
overall@@@overall performance=整體表現;the overall effect=整體效果\n\
overcharge@~ sb. for N=向某人超收…的費用:the meal\n\
overcoat@@@a heavy overcoat=厚大衣\n\
overcome@be overcome with N=被…擊潰:grief, joy;be overcome by N=被…壓倒:smoke, fear@@overcome difficulties=克服困難;overcome one's fear=克服恐懼;overcome an obstacle=克服障礙@三態 overcome-overcame-overcome\n\
overdo@@@overdo it=做過頭、太累\n\
overeat@@@avoid overeating=避免吃太多\n\
overflow@~ with N=滿溢:joy, people@@the river overflowed=河水氾濫\n\
overgrow@be ~n with N=長滿:weeds\n\
overhead@@@fly overhead=從頭上飛過;overhead costs=經常性開支\n\
overhear@@overhear sb. Ving=無意間聽到某人正在做@overhear a conversation=無意間聽到對話@三態 overhear-overheard-overheard\n\
overheat@@@the engine overheats=引擎過熱\n\
overlap@~ with N=與…重疊:the meeting@@overlap between=…之間的重疊\n\
overload@~ N with N=使…超載:the system, data@@information overload=資訊超載;an overloaded truck=超載的卡車\n\
overlook@@@overlook a mistake=漏看錯誤;a room overlooking the sea=可俯瞰海景的房間\n\
overnight@@@stay overnight=過夜;become famous overnight=一夕成名\n\
overpopulated@@@an overpopulated city=人口過多的城市\n\
overpower@@@be overpowered by=被…制伏\n\
override@@@override a decision=推翻決定;override concerns=凌駕疑慮\n\
overseas@@@study overseas=出國念書;overseas students=外國學生;overseas trade=海外貿易@當副詞時前面不加 to\n\
oversee@@@oversee a project=監督計畫@oversee 監督；overlook 忽略、俯瞰\n\
oversized@@@an oversized shirt=寬鬆的襯衫\n\
overstate@@@overstate the importance=誇大重要性\n\
oversupply@~ of N=…供過於求:houses\n\
overtake@@@overtake a car=超車;be overtaken by events=情況改變而過時@三態 overtake-overtook-overtaken\n\
overthrow@@@overthrow the government=推翻政府@三態 overthrow-overthrew-overthrown\n\
overtire@@@get overtired=過度疲勞\n\
overturn@@@overturn a decision=推翻決定;the car overturned=車子翻了\n\
overwhelm@be overwhelmed by N=被…壓得喘不過氣:work, grief;be overwhelmed with N=充滿、被…淹沒:joy, requests@@feel overwhelmed=不知所措;an overwhelming majority=壓倒性多數\n\
overwork@@@suffer from overwork=過勞\n\
owe@~ sb. money/an apology=欠某人錢／道歉;~ N to sb.=把…歸功於某人；欠某人:my parents, my teacher@@owing to=由於\n\
owl@@@a night owl=夜貓子;a wise old owl=聰明的老貓頭鷹\n\
own@of one's ~=屬於自己的;on one's ~=獨自、靠自己@~ up to Ving=承認做@have one's own room=有自己的房間;own a car=擁有車子;in one's own way=用自己的方式;hold one's own=不輸人\n\
owner@~ of N=…的主人、擁有者:the shop, the dog@@a business owner=老闆;a pet owner=飼主;a car owner=車主\n\
ownership@~ of N=…的所有權:the land@@home ownership=擁有房屋\n\
ox@@@as strong as an ox=力大如牛;the Year of the Ox=牛年@複數 oxen\n\
oxidation@@@prevent oxidation=防止氧化\n\
oxygen@@@an oxygen mask=氧氣罩;lack of oxygen=缺氧;oxygen levels=含氧量;oxygen tank=氧氣筒\n\
oyster@@@an oyster omelet=蚵仔煎;the world is your oyster=任你闖蕩;oyster sauce=蠔油;raw oysters=生蠔\n\
ozone@@@the ozone layer=臭氧層;ozone depletion=臭氧耗損\n\
pace@at a … ~=以…的步調:steady, slow;~ of N=…的步調:life@@keep pace with=跟上…;the fast pace of life=快速的生活步調;at one's own pace=依自己的步調\n\
pack@~ N into N=把…裝進:a suitcase;be packed with N=擠滿:people;~ up=打包@@pack one's bags=打包行李;a pack of=一包…、一群…;a pack of wolves=一群狼\n\
package@@@a package of=一包…;deliver a package=送包裹;a package tour=套裝行程;open a package=拆包裹\n\
packaging@@@plastic packaging=塑膠包裝;reduce packaging=減少包裝@不可數\n\
packet@a ~ of N=一包:seeds\n\
pact@@@sign a pact=簽協定;a peace pact=和平協定\n\
pad@@@a note pad=便條紙;a mouse pad=滑鼠墊;a launch pad=發射臺;knee pads=護膝\n\
paddle@@@paddle a boat=划船;a paddle board=立槳板;doggy paddle=狗爬式\n\
page@~ of N=…的一頁:the book;on ~ N=在第…頁:ten@@turn the page=翻頁;turn over a new page=開啟新的一頁;the front page=頭版;a web page=網頁;at the top of the page=在頁首\n\
pain@~ of N=…的痛苦:losing a friend;in ~=疼痛中;~ in N=…痛:the back, his chest@@severe pain=劇痛;feel pain=感到疼痛;ease the pain=減輕疼痛;take pains to V=費盡心思做;no pain, no gain=沒有付出就沒有收穫;a sharp pain=劇痛\n\
painful@~ for sb.=對某人很痛苦:him@it is ~ to V=做…很痛苦@a painful experience=痛苦的經驗;a painful memory=痛苦的回憶\n\
painfully@@@painfully slow=慢得要命;painfully aware=痛切明白\n\
painkiller@@@take a painkiller=吃止痛藥\n\
paint@~ N adj.=把…漆成:white;~ N on N=把…畫在:the wall@@paint a picture=畫畫;wet paint=油漆未乾;an oil painting=油畫\n\
painter@@@a famous painter=知名畫家;a landscape painter=風景畫家;a house painter=油漆工\n\
painting@~ of N=…的畫:a horse;~ by N=…畫的作品:Picasso@@a landscape painting=風景畫;an oil painting=油畫\n\
pair@a ~ of N=一雙、一副:shoes, glasses, scissors;in ~s=兩人一組;~ up with sb.=與某人搭檔:a partner@@work in pairs=兩人一組進行@a pair of shoes 動詞用單數\n\
pajamas@@@a pair of pajamas=一套睡衣;in one's pajamas=穿著睡衣;a pajama party=睡衣派對\n\
pal@@@a pen pal=筆友;an old pal=老朋友\n\
palace@@@the royal palace=皇宮;the National Palace Museum=故宮博物院;Buckingham Palace=白金漢宮\n\
pale@~ with N=因…臉色發白:fear@@turn pale=臉色發白;pale in comparison with=與…相比相形失色;go pale=變蒼白\n\
palm@@@a palm tree=棕櫚樹;palm oil=棕櫚油;in the palm of one's hand=在手掌中；完全掌控;read one's palm=看手相\n\
pamper@~ oneself=寵愛自己@@a pampered child=嬌生慣養的孩子\n\
pan@~ out=（結果）成功、發展@@a frying pan=平底鍋;pots and pans=鍋碗瓢盆\n\
pancake@@@a stack of pancakes=一疊鬆餅;a scallion pancake=蔥油餅;as flat as a pancake=非常平\n\
panda@@@a giant panda=大熊貓;a panda cub=熊貓寶寶\n\
pandemic@@@a global pandemic=全球大流行;during the pandemic=在疫情期間\n\
pane@@@a window pane=窗玻璃\n\
panel@~ of N=一組（專家等）:experts, judges@@solar panels=太陽能板;a panel discussion=座談會;a control panel=控制面板\n\
panic@in a ~=慌張地;~ about N=對…驚慌:the exam;~ over N=為…恐慌:food safety@@don't panic=別慌;panic buying=恐慌性搶購@過去式 panicked\n\
panorama@~ of N=…的全景:the city@@a breathtaking panorama=令人屏息的全景\n\
pants@@@a pair of pants=一條褲子;put on one's pants=穿上褲子;short pants=短褲@恆複數\n\
papaya@@@papaya milk=木瓜牛奶;a ripe papaya=成熟的木瓜\n\
paper@on ~=書面上、理論上;~ on N=關於…的報告:pollution@@a piece of paper=一張紙;hand in a paper=交報告;a term paper=學期報告;paper money=紙鈔@「紙」不可數；「報告、報紙、考卷」可數\n\
paperback@in ~=以平裝本@@a paperback edition=平裝版;a cheap paperback=便宜的平裝書\n\
paperclip@@@a box of paperclips=一盒迴紋針\n\
parachute@@@a parachute jump=跳傘;parachute into=跳傘進入;open a parachute=打開降落傘\n\
parade@@@a military parade=閱兵;the Rose Parade=玫瑰花車遊行;rain on one's parade=掃某人的興;on parade=遊行中\n\
paradise@~ for N=…的天堂:shoppers, birds@@a shopper's paradise=購物天堂;a tropical paradise=熱帶樂園;live in a fool's paradise=活在幻想中\n\
paradox@it is a ~ that S V=…很矛盾\n\
paradoxically@@@rather paradoxically=頗為矛盾地\n\
paragraph@in the … ~=在…段:second@@the first paragraph=第一段;a topic paragraph=主題段\n\
parallel@~ to N=與…平行；相似:the road;in ~ with N=與…同時:the project;~ between A and B=A、B 間的相似處:the two cases@@parallel lines=平行線;without parallel=無與倫比;draw a parallel=做類比\n\
paralysis@@@facial paralysis=顏面神經麻痺\n\
paralyze@be paralyzed by N=因…癱瘓、動彈不得:fear, a stroke@@paralyze traffic=癱瘓交通\n\
paramount@~ to N=對…最重要@@of paramount importance=至關重要的\n\
parasite@~ on N=寄生於:the host@@carry parasites=帶有寄生蟲\n\
parcel@@@deliver a parcel=送包裹;a parcel of land=一塊地;part and parcel of=…不可或缺的部分\n\
pardon@~ sb. for N/Ving=原諒某人:interrupting@@I beg your pardon=請再說一次;pardon me=抱歉、請再說一次\n\
parent@~ of N=…的父母:three children@@a single parent=單親;become a parent=為人父母;strict parents=嚴格的父母;parents and children=親子;foster parents=寄養父母\n\
parental@@@parental guidance=父母的指導;parental control=家長監護\n\
parenthood@@@the joys of parenthood=為人父母的喜悅\n\
parenting@@@parenting skills=育兒技巧;parenting style=教養方式\n\
park@in the ~=在公園裡;~ N in N=把…停在:the garage@@a national park=國家公園;a park ranger=公園巡查員;a parking lot=停車場;an amusement park=遊樂園;no parking=禁止停車;a theme park=主題樂園\n\
parking@@@a parking lot=停車場;a parking space=停車位;no parking=禁止停車;a parking ticket=違停罰單\n\
parliament@@@a Member of Parliament=國會議員;the Houses of Parliament=國會大廈;in parliament=在國會\n\
parole@on ~=假釋中@@be released on parole=獲假釋\n\
parrot@@@parrot-fashion=鸚鵡學舌地;a talking parrot=會說話的鸚鵡\n\
part@~ of N=…的一部分:the plan, life;in ~=部分地;~ with N=割捨、放棄:his money;for the most ~=大多;on the ~ of sb.=就某人而言;~ from sb.=與某人分開:his wife@@take part in=參加…;an important part of=…的重要部分;a part-time job=打工;a large part of=…的一大部分;play a part in=在…起作用;be part of=是…的一部分;a spare part=備用零件\n\
part-time@@@a part-time job=兼職;work part-time=兼差\n\
partial@~ to N=偏愛:sweets@@a partial solution=部分的解決辦法;partial success=部分成功\n\
partially@@@partially responsible=負部分責任的;partially sighted=弱視的\n\
participant@~ in N=…的參加者:the study, the contest@@an active participant=積極參與者\n\
participate@~ in N=參加:sports, the contest, class discussions@@actively participate=積極參與@＝ take part in；不加 in 就不能接受詞\n\
participation@~ in N=參與:sports, class activities@@class participation=課堂參與;encourage participation=鼓勵參與\n\
particle@@@dust particles=灰塵微粒;tiny particles=微小粒子;a particle of dust=一粒灰塵\n\
particular@in ~=尤其;~ about N=對…很講究:food, his clothes;~ to N=…特有的:the area@nothing in ~=沒什麼特別的@in this particular case=在這個特定情況下;pay particular attention to=特別注意…\n\
particularly@@@particularly important=特別重要;not particularly=不特別;particularly in=尤其在\n\
partly@~ because of N=部分因為:the rain@partly because S V=部分因為…@be partly responsible=負部分責任\n\
partner@~ in N=…的夥伴:crime, business;~ with sb.=與某人合作:another company@@a business partner=生意夥伴;one's life partner=人生伴侶\n\
partnership@in ~ with N=與…合作:a local company;~ between A and B=A、B 間的合作:schools and firms@@go into partnership=合夥\n\
party@at the ~=在派對上@@an annual party=年度派對;have a party=開派對;throw a party=辦派對;a political party=政黨;a birthday party=生日派對;attend a party=參加派對\n\
pass@~ through N=穿過:the tunnel;~ away=過世;~ N on to sb.=把…傳給:others, the next generation;~ by N=經過:the house;~ down N=傳承:traditions;~ out=昏倒;~ for N=被當成:a native speaker@~ sb. N=遞給某人…@pass a test=通過考試;pass an exam=考試及格;pass a law=通過法律;pass the time=打發時間;time passes=時間流逝\n\
passage@~ from N=摘自…的段落:the book;~ of N=…的流逝:time;~ to N=通往…的通道:the garden@@a reading passage=閱讀文章\n\
passenger@~ on N=…上的乘客:the train@@a passenger seat=副駕駛座;airline passengers=航空旅客\n\
passer@@@a passer-by=路人@複數 passers-by\n\
passerby@@@ask a passerby=問路人@複數 passersby\n\
passion@~ for N/Ving=對…的熱情:music, teaching;with ~=熱情地@@have a passion for=熱愛…;follow one's passion=追隨熱情\n\
passionate@~ about N=對…充滿熱情:music, teaching@@a passionate speech=激昂的演講\n\
passionately@@@passionately believe=熱切相信;kiss passionately=熱吻\n\
passive@@@a passive attitude=消極的態度;passive smoking=吸二手菸;the passive voice=被動語態\n\
passively@@@passively accept=被動接受\n\
passport@~ to N=通往…的途徑:success@@renew a passport=換發護照;show one's passport=出示護照\n\
password@~ to N=…的密碼:the account@@enter the password=輸入密碼;forget one's password=忘記密碼;change the password=更改密碼;a strong password=高強度密碼\n\
past@in the ~=在過去;~ N=經過:the bank@@the past few years=過去幾年;in the past ten years=過去十年間（配完成式）;over the past century=過去一百年來;half past two=兩點半;learn from the past=從過去學習;go past=經過…\n\
pasta@@@cook pasta=煮義大利麵;fresh pasta=新鮮義大利麵;pasta sauce=義大利麵醬@不可數\n\
paste@~ N on N=把…貼在:the wall@@copy and paste=複製貼上;tomato paste=番茄糊\n\
pastime@@@a favorite pastime=最愛的消遣;a national pastime=全民娛樂;a popular pastime=熱門消遣\n\
pastry@@@a pastry shop=糕點店;puff pastry=酥皮;a Danish pastry=丹麥酥\n\
pasture@@@greener pastures=更好的去處;green pastures=青翠的牧場\n\
pat@~ sb. on N=輕拍某人的:the back, the head@@give sb. a pat on the back=稱讚某人\n\
patch@~ up N=修補；和好:the hole, a quarrel@@a patch of=一小塊…;a bad patch=低潮期;an eye patch=眼罩\n\
patchwork@~ of N=…拼湊而成:fields, cultures@@a patchwork quilt=拼布被\n\
patent@~ on N=…的專利:the invention;~ for N=…的專利:the design@@apply for a patent=申請專利\n\
path@~ to N=通往…的路:success, the lake@@follow a path=沿著小路走;a career path=職涯道路;cross paths with=巧遇…\n\
pathetic@@@a pathetic excuse=差勁的藉口\n\
patience@~ with sb.=對某人有耐心:children;with ~=耐心地@have the ~ to V=有耐心做@lose patience=失去耐心;run out of patience=耐心用完\n\
patient@~ with sb.=對某人有耐心:children, me;~ about N=對…有耐心:waiting@@be patient=有耐心一點;a cancer patient=癌症病人;treat a patient=治療病人\n\
patiently@@@wait patiently=耐心等候;explain patiently=耐心解釋\n\
patriot@@@a true patriot=真正的愛國者\n\
patriotic@@@patriotic songs=愛國歌曲\n\
patrol@on ~=巡邏中:police@@patrol the streets=在街上巡邏\n\
patron@~ of N=…的贊助人:the arts@@a patron saint=守護神;a wealthy patron=富有的贊助人;regular patrons=老顧客\n\
pattern@~ of N=…的模式:behavior;~ on N=…上的圖案:the shirt@@a sleep pattern=睡眠模式;follow a pattern=遵循模式;weather patterns=天氣型態\n\
pause@~ for N=停下來…:breath, a moment@pause to V=停下來做@without a pause=不停地;pause for thought=停下來思考\n\
pave@~ N with N=用…鋪:stone@@pave the way for=為…鋪路\n\
pavement@on the ~=在人行道上@@pound the pavement=四處奔波找工作;a wet pavement=濕的路面@英式＝人行道\n\
pavilion@@@the national pavilion=國家館\n\
paw@~ at N=用腳掌抓:the ground@@a dog's paw=狗掌;a bear's paw=熊掌;a paw print=腳掌印\n\
pawnshop@@@take sth. to a pawnshop=拿去當鋪\n\
pay@~ for N=付…的錢；為…付出代價:the meal, his mistake;~ sb. for N/Ving=為…付某人錢:the work;~ off=還清；有回報;~ N back=還錢;~ by N=用…付款:credit card;~ in N=用…付:cash@@pay attention to=注意…;pay the bill=付帳;pay tribute to=向…致敬;pay a visit to=拜訪…;pay the price=付出代價;hard work pays off=努力會有回報@三態 pay-paid-paid\n\
paycheck@@@live from paycheck to paycheck=當月光族\n\
payment@~ for N=…的付款:the goods;in ~ for N=作為…的報酬:his work@@make a payment=付款;monthly payments=月付款;a down payment=頭期款\n\
payoff@@@a big payoff=大回報;the payoff for=…的回報\n\
payroll@on the ~=在受僱名單上@@payroll costs=人事成本\n\
pea@@@like two peas in a pod=長得一模一樣\n\
peace@at ~=處於和平、平靜;in ~=平靜地;~ with N=與…的和平:neighbors@@the Nobel Peace Prize=諾貝爾和平獎;make peace with=與…和解;peace of mind=心靈平靜;world peace=世界和平;peace and quiet=安寧;rest in peace=安息\n\
peaceful@@@a peaceful place=寧靜的地方;a peaceful protest=和平抗議\n\
peacefully@@@sleep peacefully=安睡;live peacefully=和平生活;protest peacefully=和平抗議\n\
peach@@@a peach tree=桃樹;peach blossoms=桃花\n\
peacock@@@as proud as a peacock=非常驕傲;peacock feathers=孔雀羽毛\n\
peak@at the ~ of N=在…巔峰:his career;at its ~=在最高點@@peak season=旺季;peak hours=尖峰時段;reach a peak=達到高峰\n\
peanut@@@peanut butter=花生醬;a peanut allergy=花生過敏;work for peanuts=薪水微薄\n\
pear@@@a pear tree=梨樹;pear-shaped=梨形的\n\
pearl@@@a pearl necklace=珍珠項鍊;pearl milk tea=珍珠奶茶;pearls of wisdom=至理名言\n\
peasant@@@a poor peasant=貧農;a peasant family=農家;peasant life=農民生活\n\
pebble@@@a pebble beach=鵝卵石海灘;throw pebbles=丟小石頭\n\
peculiar@~ to N=…特有的:Taiwan, this area@@a peculiar smell=怪味\n\
pedal@@@the gas pedal=油門;the brake pedal=煞車踏板;pedal a bike=踩腳踏車;step on the pedal=踩踏板\n\
pedestrian@@@a pedestrian crossing=行人穿越道;a pedestrian bridge=天橋\n\
peek@~ at N=偷看:the gift;~ into N=往…偷看:the room@@take a peek=偷看一眼\n\
peel@~ off N=撕下、剝落:the label@@peel an orange=剝橘子;banana peel=香蕉皮\n\
peep@~ at N=偷看:the gift;~ through N=從…偷看:the keyhole\n\
peer@~ at N=盯著看:the screen;~ into N=往…裡看:the dark@@peer pressure=同儕壓力\n\
pen@@@a ballpoint pen=原子筆;a pen pal=筆友;put pen to paper=動筆;a pen name=筆名\n\
penalize@~ sb. for N/Ving=因…處罰某人:being late\n\
penalty@~ for N/Ving=…的處罰:speeding, cheating@@the death penalty=死刑;pay the penalty=付出代價\n\
pencil@in ~=用鉛筆@@a pencil case=鉛筆盒;sharpen a pencil=削鉛筆;a pencil sharpener=削鉛筆機\n\
pending@~ N=在…之前:further notice@@a pending case=未決的案子\n\
penetrate@~ into N=穿入:the skin;~ through N=穿透:the wall\n\
penguin@@@an emperor penguin=皇帝企鵝\n\
penicillin@@@the discovery of penicillin=盤尼西林的發現\n\
peninsula@on the ~=在半島上@@the Korean Peninsula=朝鮮半島;the Hengchun Peninsula=恆春半島\n\
penniless@@@die penniless=死時一貧如洗\n\
penny@@@cost a pretty penny=所費不貲;every penny=每一分錢;A penny saved is a penny earned.=省一分就是賺一分\n\
pension@on a ~=靠退休金生活@@an old-age pension=老年年金;a retirement pension=退休金;live on one's pension=靠退休金過活\n\
people@@@young people=年輕人;ordinary people=一般人;disabled people=身障人士;most people=大部分的人;elderly people=老年人;people skills=人際能力@people 是複數，動詞用複數；指「民族」才加 s\n\
pepper@~ N with N=在…中加入許多:his speech, jokes@@salt and pepper=鹽和胡椒;black pepper=黑胡椒;green peppers=青椒;hot peppers=辣椒\n\
peppermint@@@peppermint tea=薄荷茶\n\
per@~ N=每…:hour, person@@per day=每天;per person=每人\n\
perceive@~ N as N=把…視為:a threat, a failure@~ that S V=察覺…;~ sb. to V=察覺某人…@be perceived as=被視為…\n\
percent@~ of N=百分之…的:the students, people;by … ~=（增減）百分之…:10@@one hundred percent=百分之百;20 percent off=打八折@percent of 後面的名詞決定動詞單複數\n\
percentage@~ of N=…的百分比:students, women@@a high percentage of=高比例的…@前面不放數字，數字後面用 percent\n\
perception@~ of N=對…的看法、感知:beauty, color, himself@@public perception=大眾觀感;depth perception=立體感\n\
perch@~ on N=棲息於:a branch\n\
perfect@~ for N=最適合…:a picnic, him;~ in N=在…上完美:every way@it is ~ to V=做…再好不過@practice makes perfect=熟能生巧;a perfect match=絕配;nobody is perfect=人無完人\n\
perfection@to ~=完美地:cooked@@strive for perfection=追求完美;the pursuit of perfection=對完美的追求\n\
perfectionist@@@a true perfectionist=十足的完美主義者\n\
perfectly@@@perfectly normal=完全正常;fit perfectly=完全合身;perfectly clear=非常清楚\n\
perform@~ in N=在…演出:a play;be ~ed by N=由…表演、執行:a doctor;~ at N=在…表演:the festival;~ on N=演奏:the piano@@perform well=表現好;perform a task=執行任務;perform an operation=動手術\n\
performance@~ of N=…的演出:Hamlet;~ in N=在…的表現:school, the exam@@give a performance=表演;academic performance=學業表現;improve performance=提升表現\n\
performer@@@a street performer=街頭藝人;a top performer=表現頂尖的人\n\
perfume@@@wear perfume=擦香水;a bottle of perfume=一瓶香水;expensive perfume=昂貴香水\n\
perhaps@@@perhaps not=也許不是@副詞，比 maybe 正式\n\
peril@in ~=處於危險中:the ship is;at one's own ~=後果自負:enter\n\
period@~ of N=…的一段時期:time, growth;during this ~=在這段期間;for a ~ of N=為期:two weeks;in the … ~=在…時期:Edo@@a short period of time=一小段時間;a long period of time=很長一段時間;a waiting period=等待期\n\
periodic@@@periodic checks=定期檢查;the periodic table=元素週期表\n\
periodical@@@a monthly periodical=月刊\n\
periodically@@@check periodically=定期檢查\n\
perish@~ in N=死於:the fire, the war\n\
permanent@@@a permanent job=正職;permanent damage=永久的損害;a permanent resident=永久居民\n\
permanently@@@permanently closed=永久停業;permanently damaged=永久受損\n\
permissible@@it is ~ to V=做…是允許的\n\
permission@~ for N=…的許可:the trip;without ~=未經許可@~ to V=做…的許可@ask for permission=請求允許;give sb. permission=允許某人;get permission from=得到…的許可@不可數\n\
permit@~ of N=容許:no delay@~ sb. to V=允許某人做;~ Ving=允許做@weather permitting=天氣許可的話;a work permit=工作許可證@permit + Ving，或 permit + 人 + to V\n\
perpetual@@@perpetual motion=永恆運動;perpetual snow=終年積雪\n\
perplex@be ~ed by N=被…困惑:the question@@a perplexing problem=令人費解的問題\n\
perseverance@with ~=靠著毅力@@show perseverance=展現毅力\n\
persevere@~ in N/Ving=堅持不懈:his studies;~ with N=堅持:the plan\n\
persist@~ in N/Ving=堅持:his opinion, working;~ with N=持續做:the treatment@@the problem persists=問題持續存在@後接 in Ving；insist 則是 on Ving\n\
persistence@~ in N/Ving=在…的堅持:trying@@persistence pays off=堅持會有回報\n\
persistent@~ in N/Ving=堅持:asking questions@@a persistent cough=久咳不癒\n\
persistently@@@persistently high=居高不下的\n\
person@in ~=親自、當面@@a person of few words=沉默寡言的人;per person=每人;a homeless person=無家者\n\
personal@@@personal space=個人空間;personal information=個人資料;personal experience=個人經驗;personal belongings=個人物品;take N personally=把…當成針對自己;for personal reasons=因個人因素\n\
personality@@@a strong personality=個性強;a split personality=雙重人格;personality traits=人格特質;have a pleasant personality=個性好\n\
personalize@@@a personalized gift=客製化禮物;personalized service=個人化服務\n\
personally@@@take sth. personally=認為是針對自己;personally, I think=我個人認為;know sb. personally=親自認識某人\n\
personify@be ~ied kindness=是善良的化身@@personify nature=把自然擬人化\n\
personnel@@@the personnel department=人事部;medical personnel=醫護人員\n\
perspective@from sb.'s ~=從某人的觀點;~ on N=對…的觀點:life, the issue;in ~=客觀看待@@keep N in perspective=客觀看待…;a different perspective=不同的觀點;from a historical perspective=從歷史的角度\n\
perspiration@@@wipe the perspiration=擦汗;beads of perspiration=汗珠@比 sweat 正式\n\
persuade@~ sb. of N=使某人相信:the truth;~ sb. into Ving=說服某人做:buying it;~ sb. out of Ving=勸某人別做:quitting@~ sb. to V=說服某人做;~ sb. that S V=說服某人相信…@@persuade 是已說服成功；沒成功用 try to persuade\n\
persuasion@@@powers of persuasion=說服力\n\
persuasive@@@a persuasive argument=有說服力的論點\n\
pertain@~ to N=與…有關:the case, health\n\
pessimism@~ about N=對…的悲觀:the economy\n\
pessimistic@~ about N=對…悲觀:the future@@a pessimistic view=悲觀的看法\n\
pest@@@pest control=害蟲防治;garden pests=花園害蟲\n\
pesticide@@@use pesticides=使用農藥;pesticide-free=無農藥的\n\
pet@@@keep a pet=養寵物;pet food=寵物飼料;a teacher's pet=老師的寵兒;pet peeve=最討厭的事;a pet owner=飼主\n\
petal@@@rose petals=玫瑰花瓣\n\
petition@~ for N=請求…:divorce;~ against N=反對…的請願:the plan@petition N to V=請求…做@sign a petition=連署請願\n\
petrol@@@a petrol station=加油站;petrol prices=油價;run out of petrol=沒油了@英式；美式 gas\n\
petroleum@@@petroleum products=石油產品\n\
petty@@@petty crime=輕微犯罪;a petty thief=小偷;petty cash=零用金;petty matters=瑣事\n\
pharmacist@@@consult a pharmacist=諮詢藥師;a licensed pharmacist=有執照的藥師\n\
pharmacy@@@a hospital pharmacy=醫院藥局;a 24-hour pharmacy=二十四小時藥局\n\
phase@~ of N=…的階段:the project;~ out N=逐步淘汰:old cars;~ in N=逐步實施:the changes@@go through a phase=經歷一個階段\n\
phenomenon@~ of N=…的現象:global warming@@a natural phenomenon=自然現象;a social phenomenon=社會現象;a common phenomenon=常見現象@複數 phenomena\n\
philosopher@@@a Greek philosopher=希臘哲學家\n\
philosophical@~ about N=對…看得開:losing@@a philosophical question=哲學問題\n\
philosophy@~ of N=…的哲學:life@@one's philosophy of life=人生觀\n\
phone@on the ~=講電話中;by ~=用電話;over the ~=在電話中@@a mobile phone=手機;a cell phone=手機;answer the phone=接電話;make a phone call=打電話;hang up the phone=掛電話\n\
phonetic@@@phonetic symbols=音標\n\
photo@~ of N=…的照片:my family, the lake@@take a photo=拍照;a photo album=相簿;post photos=發照片\n\
photograph@~ of N=…的照片:him;in the ~=在照片中@@take a photograph=拍照;an old photograph=舊照片;a family photograph=全家福\n\
photographer@@@a wildlife photographer=野生動物攝影師;a wedding photographer=婚禮攝影師\n\
photographic@@@photographic memory=過目不忘的記憶力;photographic equipment=攝影器材;photographic evidence=照片證據\n\
photography@interest in ~=對攝影的興趣@@take up photography=開始學攝影;digital photography=數位攝影@不可數；photograph 照片\n\
photosynthesis@@@during photosynthesis=在光合作用時\n\
phrase@~ for N=…的說法:this feeling@@a set phrase=固定用語;to coin a phrase=套句話說;phrase a question=措辭提問\n\
physical@@@a physical disability=肢體障礙;physical condition=身體狀況;physical education=體育;physical exercise=體能運動;physical health=身體健康;physical strength=體力\n\
physically@@@physically active=常運動的;physically and mentally=身心上;physically fit=體格健壯;physically impossible=完全不可能\n\
physician@@@a family physician=家庭醫師;consult a physician=諮詢醫師@內科醫生；外科是 surgeon\n\
physicist@@@a nuclear physicist=核子物理學家;a famous physicist=著名物理學家\n\
physics@@@the laws of physics=物理定律;a physics teacher=物理老師;nuclear physics=核子物理@接單數動詞\n\
physiological@@@physiological changes=生理變化;physiological needs=生理需求\n\
physiology@@@human physiology=人體生理學\n\
pianist@@@a concert pianist=演奏會鋼琴家;a jazz pianist=爵士鋼琴手\n\
piano@@@play the piano=彈鋼琴;a piano lesson=鋼琴課;practice the piano=練鋼琴\n\
pick@~ up N=撿起；接（人）；學會:the phone, me, a language;~ on sb.=欺負某人:him;~ out N=挑出:a gift;~ N from N=從…挑選:the list@@pick and choose=挑三揀四;take your pick=任你挑選;pick a fight=找碴\n\
pick-up@@@a pick-up truck=小貨車;pick-up point=上車地點\n\
pickle@in a ~=處境困難@@pickled vegetables=醃菜;a jar of pickles=一罐酸黃瓜\n\
pickpocket@@@Beware of pickpockets.=小心扒手\n\
pickup@@@a pickup truck=皮卡車;a pickup point=取貨點;pick-up time=接送時間;a pickup in sales=銷售回升\n\
picky@~ about N=對…挑剔:food@@a picky eater=挑食的人\n\
picnic@@@go on a picnic=去野餐;have a picnic=野餐;no picnic=不輕鬆的事;a picnic basket=野餐籃\n\
picture@~ of N=…的圖片、照片:the house;in the ~=在照片中@~ oneself Ving=想像自己做@take a picture=拍照;draw a picture=畫圖;get the picture=懂了;the big picture=大局\n\
picturesque@@@a picturesque village=風景如畫的村莊\n\
pie@@@an apple pie=蘋果派;as easy as pie=非常容易;a piece of the pie=分一杯羹;a pie chart=圓餅圖\n\
piece@a ~ of N=一片、一件…:cake, paper, advice, news;in ~s=破成碎片;to ~s=成碎片@@fall to pieces=碎裂、崩潰;tear N to pieces=把…撕碎;a piece of cake=小事一樁@數不可數名詞用 a piece of：advice, news, furniture\n\
pier@@@at the end of the pier=在碼頭盡頭;a fishing pier=釣魚碼頭\n\
piety@@@filial piety=孝道\n\
pig@@@raise pigs=養豬;a guinea pig=天竺鼠；實驗對象;when pigs fly=不可能發生\n\
pigeon@@@a carrier pigeon=信鴿;pigeon racing=賽鴿;feed the pigeons=餵鴿子\n\
pigment@@@natural pigments=天然顏料;skin pigment=皮膚色素\n\
pile@~ of N=一堆…:books, papers;~ up=堆積@@piles of homework=一大堆作業\n\
pilgrim@@@Muslim pilgrims=穆斯林朝聖者;the Pilgrim Fathers=清教徒先輩\n\
pilgrimage@~ to N=到…朝聖:Mecca@@make a pilgrimage=朝聖\n\
pill@@@take a pill=吃藥丸;sleeping pills=安眠藥\n\
pillar@~ of N=…的支柱:society, strength@@a stone pillar=石柱\n\
pillow@@@a pillow fight=枕頭大戰;a soft pillow=軟枕頭\n\
pilot@@@an airline pilot=民航機師;a pilot program=試辦計畫;automatic pilot=自動駕駛;a fighter pilot=戰鬥機飛行員\n\
pimple@@@pop a pimple=擠痘痘;get pimples=長痘痘\n\
pin@~ N to N=把…別在、釘在:the wall@@a safety pin=安全別針;on pins and needles=坐立不安;a hairpin=髮夾\n\
pinch@~ N on N=捏某人的:him, the arm;a ~ of N=一小撮:salt\n\
pine@~ for N=渴望、思念:home, him@@a pine tree=松樹;pine cones=松果;pine wood=松木\n\
pineapple@@@pineapple cake=鳳梨酥;pineapple juice=鳳梨汁\n\
pink@in ~=穿粉紅色@@in the pink=身體很健康;turn pink=變粉紅\n\
pint@~ of N=一品脫…:milk, beer@@half a pint=半品脫\n\
pioneer@~ in N=…的先驅:medicine;~ of N=…的開創者:modern art@@a pioneering work=開創性的作品\n\
pious@@@a pious woman=虔誠的婦女\n\
pipe@@@a water pipe=水管;smoke a pipe=抽菸斗;a pipe dream=白日夢;a leaking pipe=漏水的水管\n\
pipeline@in the ~=籌備中@@an oil pipeline=輸油管;a gas pipeline=天然氣管線\n\
piracy@@@software piracy=盜版軟體;online piracy=網路盜版\n\
pirate@@@a pirate ship=海盜船;pirated software=盜版軟體;pirates of the Caribbean=加勒比海盜\n\
pit@~ N against N=使…對抗:the two teams@@a pit stop=進站加油、休息;the pits=最糟的;a coal pit=煤礦坑;arm pit=腋下\n\
pitch@~ in=幫忙、出一份力@@pitch a tent=搭帳篷;pitch an idea=推銷點子\n\
pitcher@@@a starting pitcher=先發投手;a pitcher of water=一壺水;a relief pitcher=救援投手\n\
pity@~ for N=對…的同情:the poor;out of ~=出於同情@it is a ~ that S V=…真可惜@take pity on=同情…;what a pity=真可惜\n\
pizza@@@a slice of pizza=一片披薩;order a pizza=訂披薩;pizza delivery=披薩外送\n\
place@in ~=就緒；在適當位置;in ~ of N=代替:him;out of ~=格格不入;~ N on N=把…放在:the table;in the first ~=首先@@take place=發生、舉行;take the place of=取代…;a public place=公共場所;win first place=得第一名;place an order=下訂單;place of birth=出生地;put yourself in sb.'s place=設身處地@take place 不及物，沒有被動\n\
placement@~ of N=…的放置:the furniture@@a job placement=就業安置\n\
plague@be ~d by N=受…困擾:problems;be ~d with N=受…折磨:doubts\n\
plain@in ~ English=用淺白的話@it is ~ that S V=…很明顯@plain water=白開水;plain and simple=簡單明瞭;in plain sight=在明顯的地方\n\
plains@on the ~=在平原上@@the Great Plains=大平原;the coastal plains=沿海平原\n\
plan@~ for N=…的計畫:the future, the weekend;~ on Ving=打算做:going abroad;according to ~=按照計畫@~ to V=計畫做;~s to V=做…的計畫@make a plan=做計畫;carry out a plan=執行計畫;a change of plan=計畫改變;go as planned=按計畫進行\n\
plane@by ~=搭飛機;on the ~=在飛機上@@catch a plane=趕飛機;board a plane=登機;a plane crash=空難;get on a plane=上飛機\n\
planet@on the ~=在地球上@@save the planet=拯救地球;the planet Earth=地球;the red planet=火星\n\
planetary@@@planetary motion=行星運動\n\
plank@@@a wooden plank=木板;do a plank=做棒式\n\
planning@@@family planning=家庭計畫;city planning=都市計畫;careful planning=仔細規劃\n\
plant@~ N in N=把…種在:the garden@@a power plant=發電廠;plant life=植物;plant trees=種樹;water the plants=澆花\n\
plantation@@@a coffee plantation=咖啡園;a tea plantation=茶園;a sugar plantation=甘蔗園\n\
plaster@in ~=打石膏@@plaster cast=石膏\n\
plastic@be made of ~=由塑膠製成@@plastic bags=塑膠袋;plastic surgery=整形手術;plastic waste=塑膠廢棄物;single-use plastics=一次性塑膠\n\
plate@@@a plate of=一盤…;a license plate=車牌;have a lot on one's plate=事情很多;a paper plate=紙盤\n\
platform@on the ~=在月臺上@@an online platform=網路平臺;platform 3=第三月臺;a social media platform=社群平臺\n\
plausible@@@a plausible explanation=合理的解釋;a plausible excuse=像樣的藉口\n\
play@~ with N=玩…；和…玩:toys, friends;~ against N=對戰:another team;~ a role in N=在…扮演角色:our lives, the success;~ N on sb.=對…（惡作劇）:a trick, a joke@~ sth.=打（球）／彈（樂器）@play an important role=扮演重要角色;play games=玩遊戲;play the piano=彈鋼琴;play basketball=打籃球;fair play=公平競爭@樂器加 the，球類不加 the\n\
player@~ on N=…的球員:the team;~ in N=…中的參與者:the game@@a basketball player=籃球員;a team player=有團隊精神的人;a key player=關鍵人物;a professional player=職業選手\n\
playful@@@a playful kitten=愛玩的小貓;in a playful mood=想玩鬧\n\
playground@on the ~=在遊樂場、操場@@a school playground=學校操場\n\
playmate@@@a childhood playmate=兒時玩伴\n\
playwright@@@a famous playwright=著名劇作家\n\
plea@~ for N=請求:help, mercy@@make a plea=懇求;enter a plea of guilty=認罪\n\
plead@~ with sb.=懇求:his parents;~ for N=請求:help@plead with sb. to V=懇求某人做@plead guilty=認罪;plead not guilty=不認罪\n\
pleasant@~ to N=…起來舒服；對…客氣:the ear, others@it is ~ to V=做…很愉快@a pleasant surprise=意外的驚喜;pleasant weather=宜人的天氣@事物 pleasant／pleasing；人感到高興用 pleased\n\
please@be pleased with N=對…滿意:the result, his work;be pleased about N=對…高興:the news;be pleased at N=因…高興:the news@be ~d to V=很高興做;hard to ~=很難取悅@please everyone=討好所有人;if you please=麻煩你\n\
pleased@~ with N=對…滿意:the result@~ to V=很高興做@pleased to meet you=很高興認識你\n\
pleasure@with ~=樂意;for ~=為了樂趣;~ in Ving=做…的樂趣:reading@it is a ~ to V=很榮幸／高興做…@take pleasure in=以…為樂;my pleasure=不客氣;gain pleasure from=從…得到樂趣\n\
pledge@~ N to N=承諾捐…給:money, charity@pledge to V=保證做;pledge that S V=保證…@make a pledge=許下承諾\n\
plentiful@@@plentiful food=豐富的食物;in plentiful supply=供應充足\n\
plenty@~ of N=很多…:time, food, people@~ to V=很多可以做的@plenty more=還有很多@可數、不可數都能接，多用在肯定句\n\
plot@~ against N=密謀對付:the king@~ to V=密謀做@the plot of a novel=小說情節;a plot twist=劇情轉折\n\
plow@~ through N=費力讀完、穿過:the report, the snow@@plow the field=犁田;a snow plow=鏟雪車@英式 plough\n\
plug@~ N in=插上插頭:the lamp;~ N into N=把…插進:the charger, the wall\n\
plum@@@plum blossoms=梅花;a plum tree=梅樹;a plum job=肥缺;dried plums=梅乾\n\
plumber@@@call a plumber=叫水電工\n\
plunge@~ into N=跳入、陷入:the water, darkness@@take the plunge=毅然決定;prices plunge=價格暴跌\n\
plural@@@the plural form=複數形;a plural noun=複數名詞;in the plural=以複數形\n\
plus@@@five plus three=五加三;a big plus=一大優點\n\
pneumonia@@@catch pneumonia=得肺炎;die of pneumonia=死於肺炎@p 不發音，不可數\n\
pocket@in one's ~=在口袋裡;out of ~=自掏腰包@@pocket money=零用錢;put N in one's pocket=放進口袋;a pocketbook=口袋書\n\
poem@~ about N=關於…的詩:love;~ by sb.=某人的詩:Li Bai@@write a poem=寫詩;recite a poem=朗誦詩\n\
poet@@@a famous poet=著名詩人;poets and writers=詩人與作家\n\
poetic@@@poetic justice=惡有惡報;poetic language=詩意的語言;poetic license=詩的破格\n\
poetry@@@write poetry=寫詩;a poetry reading=讀詩會;modern poetry=現代詩@不可數；一首詩是 a poem\n\
point@~ out N=指出:a mistake;~ to N=指向（遠）；顯示:the mountain, the fact;~ of N=…的重點、意義:the story, view;~ at N=指著（近）:the picture;to the ~=切中要點;on the ~ of Ving=正要做:leaving;~ N at N=把…對準:me@~ out that S V=指出…;there is no ~ in Ving=做…沒有意義@point of view=觀點;get to the point=說重點;miss the point=沒抓到重點;a turning point=轉捩點;strong point=強項;at this point=在這個時候;up to a point=在某種程度上\n\
poison@~ N with N=用…毒:chemicals@@food poisoning=食物中毒;poison gas=毒氣\n\
poisonous@~ to N=對…有毒:humans, dogs@@a poisonous snake=毒蛇;poisonous gas=毒氣\n\
poke@~ N in N=戳…的:him, the ribs;~ fun at N=嘲笑:his accent\n\
polar@@@polar bears=北極熊;polar ice caps=極地冰帽\n\
pole@@@the North Pole=北極;be poles apart=南轅北轍\n\
police@@@a police officer=警察;call the police=報警;a police station=警察局;the police are=警方（動詞用複數）;police report=警方報告@the police 是複數，動詞用複數\n\
policeman@@@a policeman on duty=值勤警察@較中性的說法是 police officer\n\
policy@~ on N=關於…的政策:immigration, smoking;~ of N=…的政策:free trade@it is our ~ to V=我們的規定是…@foreign policy=外交政策;honesty is the best policy=誠實為上策;an insurance policy=保單;adopt a policy=採用政策\n\
polish@~ up N=加強:his English@@polish one's skills=磨練技巧;nail polish=指甲油\n\
polite@~ to sb.=對某人有禮貌:the elderly@it is ~ to V=做…是有禮貌的\n\
politely@@@politely refuse=婉拒;ask politely=有禮貌地問\n\
politeness@out of ~=出於禮貌\n\
political@@@a political ad=政治廣告;a political party=政黨;political power=政治權力;for political reasons=基於政治因素\n\
politically@@@politically correct=政治正確的;politically active=積極參與政治的\n\
politician@@@a leading politician=重要的政治人物;a corrupt politician=貪腐的政客\n\
politics@in ~=在政界:be involved@@go into politics=從政;party politics=政黨政治@字尾有 s，但當單數用\n\
poll@~ of N=對…的民調:voters@@an opinion poll=民意調查;conduct a poll=做民調\n\
pollutant@@@air pollutants=空氣污染物\n\
pollute@~ N with N=用…汙染:chemicals, waste@@pollute the river=汙染河川;polluted air=受汙染的空氣\n\
pollution@~ of N=…的汙染:the river;~ from N=來自…的汙染:factories@@air pollution=空氣汙染;reduce pollution=減少汙染;noise pollution=噪音汙染@不可數\n\
pond@@@a fish pond=魚池;across the pond=大西洋對岸\n\
ponder@~ over N=仔細思考:the question;~ on N=思考:the meaning of life\n\
pony@@@a pony ride=騎小馬;a pony tail=馬尾\n\
pool@@@a swimming pool=游泳池;pool resources=集中資源;a pool of=一灘；一群;a car pool=共乘\n\
poor@~ at N=不擅長:math;~ in N=缺乏:vitamins;the ~=窮人@@poor people=窮人;poor health=健康不佳;in poor condition=狀況不好;poor grades=成績差;poor quality=品質差;help the poor=幫助窮人\n\
poorly@@@poorly paid=薪水低的;perform poorly=表現不佳;poorly designed=設計不良的\n\
pop@~ up=突然出現:on the screen;~ into N=突然出現在:my mind@@pop music=流行音樂;a pop star=流行歌星;pop culture=流行文化;a pop quiz=隨堂抽考\n\
popcorn@@@a bag of popcorn=一袋爆米花;make popcorn=做爆米花@不可數\n\
popular@~ with N=受…歡迎:teenagers, tourists;~ among N=在…中受歡迎:young people@it is ~ to V=做…很流行@a popular attraction=熱門景點;become popular=變得受歡迎;popular culture=流行文化;contrary to popular belief=與一般看法相反\n\
popularity@~ of N=…的受歡迎程度:the app;~ with N=受…歡迎:teenagers;~ among N=在…中的受歡迎度:young people@@gain popularity=越來越受歡迎;grow in popularity=越來越紅\n\
popularize@@@popularize the idea=推廣這想法;be popularized by=由…普及\n\
popularly@@@popularly known as=俗稱;popularly believed=普遍認為\n\
populate@be populated by N=居住著:immigrants@@a densely populated city=人口稠密的城市;sparsely populated=人口稀少\n\
population@~ of N=…的人口、有…人口:the city, two million;~ in N=…的人口:the city@@population growth=人口成長;an aging population=高齡化人口;a large population=人口眾多;the population of Taiwan=台灣的人口@人口多少用 large／small，不用 many\n\
porcelain@@@Chinese porcelain=中國瓷器;blue-and-white porcelain=青花瓷;a porcelain vase=瓷花瓶@不可數\n\
porch@on the ~=在門廊@@a front porch=前門廊;a porch swing=門廊鞦韆\n\
pork@@@pork chops=豬排;roast pork=烤豬肉;ground pork=豬絞肉@不可數\n\
port@@@a port city=港口城市;a fishing port=漁港;any port in a storm=飢不擇食\n\
portable@@@a portable charger=行動電源;a portable speaker=攜帶式喇叭\n\
porter@@@a hotel porter=飯店行李員;a night porter=夜班門房\n\
portfolio@@@an investment portfolio=投資組合;an art portfolio=作品集;a learning portfolio=學習歷程檔案\n\
portion@a ~ of N=一部分、一份:the money, rice@@a large portion=一大份\n\
portrait@~ of N=…的肖像:the queen@@a self-portrait=自畫像;a family portrait=全家福;paint a portrait=畫肖像\n\
portray@~ N as N=把…描繪成:a hero@@portray a character=刻畫角色\n\
pose@~ for N=為…擺姿勢:a photo;~ as N=假扮成:a doctor@@pose a threat to=對…構成威脅;pose a problem=造成問題;strike a pose=擺姿勢\n\
position@in ~=就位;~ of N=…的職位、位置:manager;~ on N=對…的立場:the issue;in the ~ of N=處於…的處境:choosing@be in a ~ to V=有能力做@apply for a position=應徵職位;hold a position=擔任職位;a difficult position=為難的處境;a leadership position=領導職位\n\
positive@~ about N=對…積極樂觀:the future;~ of N=確信:success@~ that S V=確信…@a positive attitude=正面的態度;a positive effect=正面影響;think positively=正向思考;test positive for=檢測…呈陽性\n\
positively@@@respond positively=正面回應;think positively=正向思考\n\
possess@be possessed of N=擁有:great wealth;be possessed by N=被…附身:a demon@@possess a skill=具備技能\n\
possession@in ~ of N=擁有:the key;in the ~ of sb.=由某人持有:the police@@personal possessions=個人財物;take possession of=占有…\n\
possibility@~ of N/Ving=…的可能性:success, failing@~ that S V=…的可能性@a real possibility=很有可能;rule out the possibility=排除可能性;explore the possibility=探討可能性\n\
possible@~ for N=對…可能:everyone;if ~=如果可能的話@it is ~ (for sb.) to V=做…是可能的;it is ~ that S V=可能…@as soon as possible=盡快;make N possible=使…成為可能;as much as possible=盡可能;do everything possible=竭盡所能@不能用人當主詞（✗ he is possible to）\n\
possibly@@@could possibly=有可能;quite possibly=很可能;cannot possibly=絕不可能\n\
post@~ N on N=把…張貼在:the wall, Facebook;~ about N=關於…的貼文:his trip@@a post office=郵局;post a photo=發照片;a blog post=部落格文章;by post=用郵寄\n\
post-war@@@the post-war period=戰後時期\n\
postage@@@postage stamps=郵票;postage and handling=郵資與處理費;pay the postage=付郵資\n\
postal@@@the postal service=郵政服務;a postal code=郵遞區號\n\
postcard@@@send a postcard=寄明信片;a picture postcard=風景明信片\n\
poster@@@a movie poster=電影海報;put up a poster=貼海報;a poster child=典型代表\n\
postman@@@the postman delivers=郵差送信@英式；美式 mailman\n\
postpone@~ N until N=延到:next week, Friday;~ N to N=延到:Monday@~ Ving=延後做@postpone a meeting=延後會議@後面接 Ving；＝ put off\n\
postponement@~ of N=…的延期:the game\n\
posture@@@good posture=良好的姿勢\n\
postwar@in ~ N=在戰後的:Japan@@the postwar period=戰後時期\n\
pot@@@a pot of tea=一壺茶;pots and pans=鍋碗瓢盆;a flower pot=花盆;a melting pot=民族大熔爐;hot pot=火鍋\n\
potato@@@potato chips=洋芋片;mashed potatoes=馬鈴薯泥;a hot potato=燙手山芋;a couch potato=沙發馬鈴薯;sweet potato=地瓜\n\
potent@@@a potent drug=藥效強的藥;a potent weapon=有力的武器\n\
potential@~ for N=…的潛力:growth, success@have the ~ to V=有潛力做@great potential=很大的潛力;reach one's full potential=充分發揮潛力;a potential danger=潛在的危險;a potential customer=潛在客戶\n\
potentially@@@potentially dangerous=有潛在危險的;potentially fatal=可能致命的\n\
pottery@@@make pottery=做陶;a piece of pottery=一件陶器;a pottery class=陶藝課@不可數\n\
pouch@@@a leather pouch=皮製小袋;a kangaroo's pouch=袋鼠的育兒袋\n\
poultry@@@poultry farming=家禽養殖;raise poultry=飼養家禽@接複數動詞；當肉時不可數\n\
pound@~ on N=猛敲:the door;by the ~=按磅@@lose five pounds=瘦五磅;one's heart pounds=心臟狂跳\n\
pour@~ N into N=把…倒進:a cup;~ out=湧出、倒出;~ in=大量湧入@@it is pouring=下大雨;pour out one's feelings=傾訴心情\n\
poverty@in ~=在貧困中@@live in poverty=生活貧困;extreme poverty=赤貧;fight poverty=對抗貧窮;the poverty line=貧窮線@不可數\n\
powder@@@baking powder=泡打粉;milk powder=奶粉;washing powder=洗衣粉;gun powder=火藥;chili powder=辣椒粉\n\
power@~ of N=…的力量:love, words;in ~=執政;~ over N=對…的權力:others@have the ~ to V=有能力做@nuclear power=核能;a power plant=發電廠;come to power=上台執政;a power failure=停電;willpower=意志力;solar power=太陽能發電\n\
powerful@@@a powerful weapon=強大的武器;a powerful country=強國;a powerful tool=有力的工具\n\
practical@~ for N=對…實用:daily use@@practical experience=實務經驗;practical advice=實用的建議;for practical purposes=實際上\n\
practically@@@practically impossible=幾乎不可能;practically everyone=幾乎每個人\n\
practice@~ of N/Ving=做…的習慣、慣例:law;in ~=實際上;out of ~=生疏@~ Ving=練習做;put N into ~=將…付諸實行@a common practice=常見做法;practice makes perfect=熟能生巧;practice the piano=練琴;practice medicine=行醫@後面接 Ving，不接 to V\n\
practitioner@@@a medical practitioner=執業醫師\n\
praise@~ sb. for N/Ving=因…稱讚某人:his courage, helping others;~ for N=對…的稱讚:his work;in ~ of N=讚揚:the hero@@receive praise=獲得讚揚;win praise=贏得稱讚;highly praise=高度讚揚;sing sb.'s praises=對某人讚不絕口@名詞不可數\n\
praiseworthy@@@a praiseworthy effort=值得讚揚的努力\n\
pray@~ for N=為…祈禱:peace, the victims;~ to N=向…祈禱:God@~ that S V=祈禱…@say a prayer=禱告\n\
prayer@~ for N=為…的祈禱:peace;in ~=祈禱中@@say a prayer=禱告;answer sb.'s prayer=實現某人的祈願;a prayer for the dead=為亡者祈禱\n\
preach@~ to sb.=對某人說教:me;~ about N=宣揚:peace@@practice what you preach=言行一致\n\
preacher@@@a famous preacher=著名傳道士\n\
precaution@~ against N=預防…的措施:fire, theft@@take precautions=採取預防措施;safety precautions=安全預防措施;as a precaution=以防萬一\n\
precautionary@@@precautionary measures=預防措施\n\
precede@be preceded by N=在前面先有:a speech@@@precede 及物，不加 before\n\
precedence@~ over N=比…優先:money@@take precedence over=優先於\n\
precedent@~ for N=…的先例:the case@@set a precedent=開先例;without precedent=史無前例\n\
precious@~ to sb.=對某人很珍貴:me@@precious stones=寶石;precious time=寶貴的時間;precious memories=珍貴的回憶;precious metals=貴金屬\n\
precise@to be ~=準確地說@@precise instructions=明確的指示;at that precise moment=就在那一刻\n\
precisely@@@more precisely=更精確地說;precisely because=正因為;at precisely=在…整\n\
precision@with ~=精準地:cut, work@@precision instruments=精密儀器\n\
precondition@~ for/of N=…的先決條件:success\n\
predator@~ of N=…的天敵:mice@@a natural predator=天敵;predator and prey=掠食者與獵物\n\
predecessor@~ of N=…的前身、前任:the president\n\
predicament@in a ~=陷入困境@@a financial predicament=財務困境\n\
predict@@~ that S V=預測…@predict the future=預測未來;be hard to predict=難以預測;be predicted to V=預計會…\n\
predictable@@@a predictable ending=可預料的結局;predictable results=可預測的結果\n\
prediction@~ about N=關於…的預測:the future@~ that S V=…的預測@make a prediction=做預測\n\
preface@~ to N=…的序言:the book\n\
prefer@~ A to B=喜歡 A 勝過 B:tea to coffee, walking to driving@~ to V=比較喜歡做;~ Ving=偏好做;~ to V rather than V=寧願做…而不做…;~ that S (should) V=希望…@@prefer A to B 的 to 是介係詞，A、B 都用 N/Ving；過去式 preferred\n\
preferable@~ to N=比…更可取:driving, nothing@@highly preferable=更為可取@本身已有比較意味，不加 more\n\
preferably@@@or preferably=或最好是\n\
preference@~ for N=對…的偏好:tea;in ~ to N=而不是:coffee@@personal preference=個人喜好;have a preference for=偏好…;give preference to=優先考慮…\n\
pregnancy@during ~=懷孕期間:smoke@@teenage pregnancy=青少年懷孕\n\
pregnant@~ with N=懷著:twins@@get pregnant=懷孕;a pregnant woman=孕婦\n\
prehistoric@@@prehistoric times=史前時代\n\
prejudice@~ against N=對…的偏見:women, foreigners@@racial prejudice=種族偏見;without prejudice=沒有偏見;overcome prejudice=克服偏見\n\
preliminary@@@a preliminary study=初步研究;preliminary results=初步結果\n\
premature@@it is ~ to V=做…言之過早@a premature baby=早產兒;premature death=早逝\n\
premier@@@the Premier of=…的總理;the Premier League=英超聯賽;a premier resort=首屈一指的度假勝地\n\
premiere@@@the world premiere=全球首映;attend a premiere=出席首映會;a film premiere=電影首映\n\
premise@~ of N=…的前提:the story;on the ~s=在建物內:smoke@the premise that S V=…的前提@off the premises=在場外\n\
premium@at a ~=以高價、很稀缺:space is@@premium quality=頂級品質;insurance premium=保費;put a premium on=重視\n\
preoccupation@~ with N=對…的全神貫注:work\n\
preoccupy@be ~ied with N=全神貫注於:work, the exam\n\
preparation@~ for N=…的準備:the exam, the trip;in ~ for N=為…做準備:the test@@make preparations for=為…做準備;careful preparation=周詳的準備\n\
prepare@~ for N=為…準備:the exam, the future;~ N for N=為…準備（東西）:dinner, the guests;~ sb. for N=使某人對…有準備:college;be prepared for N=對…有準備:the worst@~ to V=準備做;be ~d to V=願意、準備好做@prepare a meal=準備餐點;be well prepared=準備充分@prepare for a test（去考）；prepare a test（出題）\n\
preparedness@~ for N=對…的準備:an earthquake@@disaster preparedness=防災準備\n\
prescribe@~ N for N=為…開（藥）:the pain;~ sb. N=開…給某人@@prescribe medicine=開藥\n\
prescription@~ for N=…的處方:cough medicine;by ~=憑處方;on ~=憑處方@@write a prescription=開處方;a prescription drug=處方藥\n\
presence@~ of N=…的存在:oxygen;in the ~ of N=在…面前:others@@presence of mind=鎮定;make one's presence felt=讓人感受到存在\n\
present@~ sb. with N=把…頒給、贈送某人:an award, flowers;~ N to sb.=呈現、贈送給:the audience;at ~=目前;~ at N=出席:the meeting;for the ~=暫時@@present an idea=提出想法;the present situation=目前情況;a birthday present=生日禮物;there is no time like the present=事不宜遲\n\
presentation@~ on N=關於…的報告:global warming;~ of N=…的呈現:awards@@give a presentation=做報告;an oral presentation=口頭報告\n\
presently@@@be presently=目前\n\
preservation@~ of N=…的保存:the environment, food@@cultural preservation=文化保存\n\
preserve@~ N for N=為…保存:future generations;~ N from N=保護…免於:harm@@preserve one's culture=保存文化;preserve food=保存食物;preserve the environment=保護環境\n\
preside@~ over N=主持:the meeting\n\
presidency@during one's ~=在某人總統任內@@run for the presidency=競選總統;win the presidency=當選總統\n\
president@~ of N=…的總統、會長:the United States, the company@@run for president=競選總統;vice president=副總統;be elected president=當選總統;class president=班長;the U.S. president=美國總統@當職位補語時不加冠詞\n\
presidential@@@a presidential election=總統選舉;a presidential candidate=總統候選人\n\
press@~ for N=極力要求:change;~ on N=按、壓:the button;the ~=新聞界@~ sb. to V=催促某人做@press the button=按按鈕;a press conference=記者會;be pressed for time=時間緊迫;freedom of the press=新聞自由\n\
pressure@under ~=有壓力;~ on sb.=對某人的壓力:students;~ from N=來自…的壓力:parents, peers@~ to V=做…的壓力;~ sb. into Ving=迫使某人做@blood pressure=血壓;peer pressure=同儕壓力;put pressure on=對…施壓;handle pressure=應付壓力;be under a lot of pressure=壓力很大\n\
prestige@@@social prestige=社會聲望\n\
prestigious@@@a prestigious school=名校;a prestigious award=極有聲望的獎項\n\
presumably@@Presumably, S V=想必…\n\
presume@@presume that S V=推測…;be presumed to V=被認為做@be presumed dead=推定死亡;presume innocence=推定無罪\n\
presumption@~ of N=…的推定:innocence\n\
pretend@@~ to V=假裝做;~ that S V=假裝…@pretend to be asleep=假裝睡著\n\
pretty@@~ + adj.=相當…@pretty much=幾乎;pretty good=相當好;a pretty girl=漂亮的女孩\n\
prevail@~ over N=戰勝:evil;~ in N=在…盛行:the area@@justice will prevail=正義必勝\n\
prevalent@~ among N=在…中普遍:teenagers;~ in N=在…普遍:the area@@a prevalent belief=普遍的看法\n\
prevent@~ sb. from Ving=阻止某人做:leaving, getting hurt;~ N from Ving=防止…發生:spreading@@prevent disease=預防疾病;prevent accidents=避免意外@from 後面接 Ving；stop／keep…from 也同用法\n\
prevention@~ of N=…的預防:disease, crime@@prevention is better than cure=預防勝於治療;fire prevention=防火\n\
preventive@@@preventive measures=預防措施;preventive medicine=預防醫學\n\
preview@~ of N=…的預告、試映:the movie\n\
previous@~ to N=在…之前:the meeting@@the previous day=前一天;previous experience=先前的經驗\n\
previously@@@previously unknown=先前未知的;as previously mentioned=如先前所提;previously thought=先前認為的\n\
prey@~ on N=捕食；折磨:small animals, his mind;fall ~ to N=成為…的犧牲品:a scam@@a bird of prey=猛禽\n\
price@~ of N=…的價格:oil;at a … ~=以…的價格:low, reasonable;at any ~=無論代價@@food prices=食物價格;pay the price=付出代價;a high price=高價;prices rise=物價上漲;half price=半價;lower the price=降價@價格用 high／low，不用 expensive／cheap\n\
priceless@@@a priceless treasure=無價之寶@priceless 無價的（非常珍貴）；worthless 沒有價值的\n\
prickly@@@a prickly plant=多刺的植物\n\
pride@~ in N=以…自豪:his work, their city@@take pride in=以…為榮;pride oneself on=以…自豪;swallow one's pride=放下自尊;be the pride of=是…的驕傲@take pride in；pride oneself on；be proud of\n\
priest@@@a Catholic priest=天主教神父;a high priest=大祭司\n\
primal@@@a primal instinct=原始本能;primal fear=原始的恐懼\n\
primarily@@@primarily because=主要因為;primarily used for=主要用於\n\
primary@@@primary school=小學;the primary cause=主要原因;primary goal=首要目標;primary colors=原色\n\
prime@in one's ~=在全盛時期@@prime minister=首相;prime time=黃金時段;a prime example=最佳例子\n\
primitive@@@primitive society=原始社會;primitive tools=原始工具\n\
prince@@@the crown prince=王儲;Prince Charming=白馬王子;the Little Prince=小王子\n\
princess@@@a fairy-tale princess=童話公主;be treated like a princess=被當公主對待\n\
principal@@@the principal reason=主要原因;the school principal=校長@principle 是「原則」\n\
principally@@@principally because=主要因為\n\
principle@in ~=原則上;on ~=基於原則;~ of N=…的原則:equality@@stick to one's principles=堅守原則;against one's principles=違反原則;a basic principle=基本原則@principal 是「校長；主要的」\n\
print@in ~=印刷中、有售;out of ~=絕版;~ out N=印出:the file@@print a document=列印文件;the fine print=附加條款\n\
printer@@@a laser printer=雷射印表機;a 3D printer=3D 列印機\n\
prior@~ to N/Ving=在…之前:the exam, leaving@@prior knowledge=先備知識;a prior engagement=先約;without prior notice=未事先通知\n\
priority@~ over N=比…優先:other things@@a top priority=首要之務;give priority to=優先考慮…;set priorities=排定優先順序\n\
prison@in ~=坐牢;out of ~=出獄@@be sent to prison=被送進監獄;go to prison=入獄;put sb. in prison=把某人關進監獄;escape from prison=越獄\n\
prisoner@@@a prisoner of war=戰俘;take sb. prisoner=俘虜某人;a political prisoner=政治犯\n\
privacy@in the ~ of N=在…私下:one's own home@@protect one's privacy=保護隱私;invasion of privacy=侵犯隱私;respect sb.'s privacy=尊重隱私\n\
private@in ~=私底下;~ to N=…私有的:him@@private life=私生活;a private school=私立學校;private property=私有財產;private information=私人資訊\n\
privately@@@speak privately=私下談;privately owned=私人的\n\
privatize@@@privatize a company=將公司民營化;a privatized industry=民營化產業\n\
privilege@~ of N/Ving=做…的特權、榮幸:meeting him@have the ~ to V=有幸做@enjoy a privilege=享有特權\n\
prize@~ for N=…的獎:literature, the best design@@win a prize=得獎;a Nobel Prize=諾貝爾獎;win first prize=得到首獎;award a prize=頒獎\n\
probability@~ of N/Ving=…的機率:success, winning;in all ~=很可能@there is a probability that S V=有…的可能@a high probability=高機率\n\
probable@@it is ~ that S V=很可能…@a probable cause=可能的原因;highly probable=非常可能@不說 sb. is probable to V，要說 sb. is likely to V\n\
probably@@@will probably V=大概會做;probably not=大概不會@把握比 maybe 高\n\
probe@~ into N=深入調查:the case@@a space probe=太空探測器\n\
problem@~ of N=…的問題:pollution;~ with N=…的問題:the computer, him;no ~ with N=…沒問題:that@have a ~ (in) Ving=做…有問題@solve a problem=解決問題;cause a problem=造成問題;a serious problem=嚴重的問題;a health problem=健康問題;face a problem=面對問題;social problems=社會問題;no problem=沒問題@problem 用 solve；question 用 answer\n\
procedure@~ for N/Ving=…的程序:applying@@a standard procedure=標準程序;follow the procedure=依照程序\n\
proceed@~ with N=繼續進行:the plan;~ to N=前往；接著進行:gate 5, the next step@~ to V=接著做\n\
proceeding@@@legal proceedings=法律程序@多用複數\n\
process@~ of N/Ving=…的過程:learning, growing up;in the ~ of Ving=正在…的過程中:moving@@the learning process=學習過程;the production process=生產過程;in the process=在過程中;a slow process=緩慢的過程\n\
processing@@@food processing=食品加工;data processing=資料處理;word processing=文書處理\n\
procession@@@a funeral procession=送葬隊伍;a wedding procession=迎親隊伍;in procession=列隊\n\
processor@@@a food processor=食物處理機;a word processor=文字處理機\n\
proclaim@~ N as N=宣告…為:him, king@proclaim that S V=宣布…@proclaim independence=宣布獨立\n\
proclamation@@@issue a proclamation=發布公告\n\
prodigy@@@a child prodigy=神童;a musical prodigy=音樂神童\n\
produce@@@produce electricity=發電;produce results=產生結果;produce a film=製作電影;farm produce=農產品@名詞 produce「農產品」不可數\n\
producer@~ of N=…的生產國、製造者:coffee, films@@a film producer=電影製作人;a leading producer=主要生產國;a record producer=唱片製作人\n\
product@~ of N=…的產物:hard work@@dairy products=乳製品;launch a product=推出產品;a finished product=成品;natural products=天然產品\n\
production@~ of N=…的生產:food, cars;in ~=生產中@@the production process=生產過程;mass production=大量生產;food production=糧食生產;increase production=增產\n\
productive@~ of N=能產生:good results@@a productive day=收穫很多的一天;a highly productive worker=產能高的員工\n\
productivity@@@increase productivity=提高生產力;labor productivity=勞動生產力\n\
profession@by ~=職業是:a lawyer@@the medical profession=醫學界;the teaching profession=教職\n\
professional@@@professional help=專業協助;professional training=專業訓練;a professional athlete=職業運動員\n\
professionally@@@act professionally=表現專業;play professionally=當職業選手\n\
professor@~ of N=…教授:history, law@@a college professor=大學教授;an assistant professor=助理教授;a visiting professor=客座教授\n\
proficiency@~ in N=…的精通:English@@language proficiency=語言能力;a proficiency test=能力測驗\n\
proficient@~ in/at N=精通:English, math@@highly proficient=非常精通的\n\
profile@@@keep a low profile=保持低調;a high-profile case=備受矚目的案件;a profile picture=大頭照\n\
profit@~ from N/Ving=從…獲利:the sale, his advice;at a ~=獲利地@@make a profit=賺錢;for profit=為了營利;a net profit=淨利\n\
profitable@@it is ~ to V=做…有利可圖@a profitable business=賺錢的生意\n\
profound@~ effect on N=對…有深遠影響:his life@@a profound impact=深遠的影響;profound knowledge=淵博的知識\n\
program@~ on N=關於…的節目、計畫:animals;~ for N=給…的計畫:students@~ to V=做…的計畫@a TV program=電視節目;a training program=訓練計畫;an exchange program=交換計畫;a computer program=電腦程式\n\
programmer@@@a computer programmer=程式設計師\n\
progress@~ in N=在…的進步:English, science;~ toward N=朝…邁進:his goal;in ~=進行中@@make progress=進步;great progress=很大的進步;rapid progress=快速進步;technological progress=科技進步@不可數，不說 make a progress\n\
progressive@@@progressive ideas=進步的思想;a progressive disease=逐漸惡化的疾病\n\
progressively@@@progressively worse=越來越糟\n\
prohibit@~ sb. from Ving=禁止某人做:smoking, entering@@strictly prohibited=嚴格禁止@用 from Ving；forbid 才用 to V\n\
prohibition@~ on N=對…的禁令:smoking;~ against N=對…的禁止:weapons\n\
project@~ on N=關於…的專題、計畫:recycling@be ~ed to V=預計會…@complete a project=完成計畫;a school project=學校專題;carry out a project=執行計畫;work on a project=做專案;a research project=研究計畫\n\
projection@~ of N=…的預測:sales\n\
projector@@@a movie projector=電影放映機\n\
prolong@@@prolong life=延長壽命;prolonged use=長時間使用\n\
prom@go to the ~=參加畢業舞會@@prom night=畢業舞會之夜\n\
prominence@come to ~=嶄露頭角@@gain prominence=變得著名;rise to prominence=崛起\n\
prominent@@@a prominent figure=知名人物;play a prominent role=扮演重要角色\n\
prominently@@@prominently displayed=放在顯眼處的\n\
promise@~ N to sb.=承諾給某人:his son;~ of N=…的承諾:help@~ to V=答應做;~ sb. to V=答應某人做;~ (sb.) that S V=承諾…@make a promise=做承諾;keep a promise=遵守承諾;break a promise=違背承諾;show promise=有潛力;a promising future=前途光明\n\
promising@@@a promising young writer=有前途的年輕作家;a promising future=光明的前途\n\
promote@~ sb. to N=把某人升為:manager;be promoted from A to B=從 A 升到 B@@promote sales=促進銷售;promote a product=推銷產品;promote peace=促進和平;get promoted=獲得升遷\n\
promotion@~ to N=升職為:manager;~ of N=…的推廣:health@@get a promotion=升職;a sales promotion=促銷\n\
promotional@@@promotional activities=促銷活動;a promotional video=宣傳影片\n\
prompt@~ in Ving=做…很迅速:replying@~ sb. to V=促使某人做@a prompt reply=迅速回覆;prompt action=立即行動\n\
prone@~ to N=容易有…:injury, mistakes@~ to V=容易做@accident-prone=容易出意外的;earthquake-prone=多地震的\n\
pronounce@~ sb. +adj=宣告某人…:dead@@pronounce a word=發音@名詞是 pronunciation（少一個 o）\n\
pronunciation@@@English pronunciation=英語發音;correct pronunciation=正確的發音@拼字比 pronounce 少一個 o\n\
proof@~ of N=…的證明:age, purchase@~ that S V=…的證據@provide proof=提供證明;living proof=活生生的證明;waterproof=防水的@不可數\n\
propaganda@@@political propaganda=政治宣傳@不可數，多半有貶義\n\
propel@~ N into N=推動…進入:him, fame@@propel N forward=推動…前進\n\
proper@~ for N=適合…:the occasion@it is ~ to V=做…是恰當的@proper use=正確使用;at the proper time=在適當的時候;proper manners=合宜的禮儀;proper care=妥善照顧\n\
properly@@@work properly=正常運作;properly dressed=穿著得體;behave properly=舉止得當\n\
property@@@private property=私人財產;public property=公物;lost property=失物;the properties of water=水的特性\n\
prophet@~ of doom=唱衰的人@@a false prophet=假先知;the Prophet Muhammad=先知穆罕默德\n\
proportion@in ~ to N=與…成比例:its size;a ~ of N=…的一部分:the population;out of ~=不成比例:blow it@@a large proportion of=大部分的;a sense of proportion=分寸\n\
proposal@~ for N=…的提案:a new park@~ to V=做…的提案;~ that S (should) V=…的提議@make a proposal=提案;reject a proposal=否決提案;a marriage proposal=求婚\n\
propose@~ to sb.=向某人求婚:his girlfriend;~ N to sb.=向某人提出:the boss@~ Ving=提議做;~ that S (should) V=提議…;~ to V=打算做@propose a plan=提出計畫;propose a toast=敬酒\n\
proposition@@the proposition that S V=…的主張@an attractive proposition=吸引人的提議\n\
prose@in ~=以散文@@prose and poetry=散文與詩;a prose style=散文風格\n\
prosecute@~ sb. for N=因…起訴某人:theft\n\
prosecution@~ for N=因…被起訴:theft@@face prosecution=面臨起訴\n\
prosecutor@@@a public prosecutor=檢察官\n\
prospect@~ of N/Ving=…的可能性、前景:success, getting a job;~s for N=…的前景:the economy;in ~=即將來臨@@job prospects=就業前景;career prospects=事業前景\n\
prospective@@@prospective buyers=潛在買家;prospective students=未來的學生\n\
prosper@@@a business prospers=生意興隆;live long and prosper=長壽而興旺\n\
prosperity@@@economic prosperity=經濟繁榮;peace and prosperity=和平與繁榮\n\
prosperous@@@a prosperous city=繁榮的城市\n\
protect@~ N from N=保護…免於:harm, the sun, danger;~ N against N=保護…抵抗:disease, cold@@protect the environment=保護環境;protect oneself=保護自己;protect wildlife=保育野生動物;protected species=保育類物種\n\
protection@~ of N=對…的保護:wildlife;~ against N=抵禦…的保護:the sun, disease;~ from N=免受…的保護:danger@@consumer protection=消費者保護;environmental protection=環境保護;provide protection=提供保護\n\
protective@~ of N=保護…:his children@@protective clothing=防護衣;overprotective parents=過度保護的父母\n\
protein@@@be high in protein=高蛋白;a source of protein=蛋白質來源\n\
protest@~ against N=抗議:the war, the new law;~ about N=對…抗議:pay;in ~=以示抗議@~ that S V=抗議說…@stage a protest=發起抗議;a peaceful protest=和平抗議\n\
prototype@~ of N=…的原型:the robot@@build a prototype=製作原型;a working prototype=可運作的原型\n\
proud@~ of N=以…為榮:you, his son, his work@~ to V=很榮幸做;~ that S V=以…自豪@feel proud=感到驕傲;make sb. proud=使某人驕傲@be proud of＝take pride in＝pride oneself on\n\
proudly@@@proudly present=榮幸呈獻\n\
prove@~ N to sb.=向某人證明:me;~ to be N/adj.=結果是、證明是:true, a success@~ (to be) adj.=證明是…;~ that S V=證明…@prove one's innocence=證明清白;prove sb. wrong=證明某人錯了;it has been proven that=已證實…\n\
proverb@@as the proverb goes, S V=俗話說…@an old proverb=古諺\n\
provide@~ sb. with N=提供某人:food, information;~ N to sb.=提供給某人:users;~ N for sb.=提供給某人:students, the poor;~ for sb.=供養某人:his family@~d (that) S V=只要…@provide service=提供服務;provide access to=提供…的使用管道;provide support=提供支持;provide an opportunity=提供機會;provide evidence=提供證據@provide 人 with 物＝provide 物 for 人；provided that＝if\n\
provider@~ of N=…的供應者:health care@@a service provider=服務供應商\n\
province@@@a Chinese province=中國的一省;in the provinces=在外省、鄉下;a coastal province=沿海省份\n\
provincial@@@the provincial government=省政府;provincial life=鄉下生活\n\
provision@~ of N=…的提供:services;~ for N=為…做的準備:old age@@make provisions for=為…預作準備\n\
provisional@@@a provisional government=臨時政府\n\
provocative@@@a provocative question=挑釁的問題\n\
provoke@~ sb. into N/Ving=激某人做:fighting, anger@@provoke anger=激怒;thought-provoking=發人深省的;provoke a debate=引發辯論\n\
prudent@~ to V=做…是明智的@@a prudent decision=謹慎的決定\n\
psychiatrist@@@see a psychiatrist=看精神科醫生\n\
psychiatry@@@study psychiatry=研讀精神醫學;child psychiatry=兒童精神醫學\n\
psychic@@@psychic powers=超能力;a TV psychic=電視靈媒\n\
psychological@@@psychological pressure=心理壓力;psychological problems=心理問題\n\
psychologically@@@psychologically prepared=做好心理準備的\n\
psychologist@@@a child psychologist=兒童心理學家\n\
psychology@@@child psychology=兒童心理學;the psychology of=…的心理\n\
psychotherapy@@@undergo psychotherapy=接受心理治療;group psychotherapy=團體心理治療\n\
pub@at the ~=在酒吧@@go to the pub=上酒吧;a local pub=當地酒吧\n\
public@in ~=公開地;open to the ~=對大眾開放;the ~=大眾@@the general public=一般大眾;public places=公共場所;a public appearance=公開露面;public transportation=大眾運輸;public health=公共衛生;public opinion=輿論;speak in public=公開演講\n\
publication@~ of N=…的出版:his book@@the date of publication=出版日期\n\
publicity@@@attract publicity=引起注意;a publicity campaign=宣傳活動;bad publicity=負面宣傳\n\
publicize@@@publicize an event=宣傳活動;widely publicized=廣為宣傳的;highly publicized=受高度關注的\n\
publicly@@@publicly announce=公開宣布;publicly criticize=公開批評;publicly funded=公費的\n\
publish@be published in N=在…出版:2020, a magazine;be published by N=由…出版@@publish a book=出書\n\
publisher@@@a book publisher=出版社\n\
pudding@@@chocolate pudding=巧克力布丁;the proof is in the pudding=實際試過才知道\n\
puff@~ on N=抽（菸）:a cigarette@@a puff of smoke=一縷煙;cream puffs=泡芙;huff and puff=氣喘吁吁;out of puff=上氣不接下氣\n\
puffy@@@puffy eyes=浮腫的眼睛\n\
pull@~ N out of N=把…從…拉出:the water;~ over=靠邊停車;~ down N=拆除:the building;~ through N=度過（難關、疾病）:the illness;~ off N=成功做到:the plan;~ up=停車@@pull sb.'s leg=開某人玩笑;pull oneself together=振作起來;pull the door open=把門拉開\n\
pulse@@@take one's pulse=量脈搏;feel one's pulse=把脈\n\
pump@~ N into N=把…打進:air, the tire;~ N up=充氣:the tire\n\
pumpkin@@@a pumpkin pie=南瓜派;carve a pumpkin=刻南瓜;pumpkin soup=南瓜湯\n\
punch@~ sb. in N=揍某人的:the face@@a punch line=笑點\n\
punctual@~ for N=準時參加:the meeting;~ in Ving=準時做:paying the rent@@be always punctual=總是準時\n\
punctually@@@arrive punctually=準時抵達\n\
punctuation@@@punctuation marks=標點符號\n\
pungent@@@a pungent smell=刺鼻的氣味\n\
punish@~ sb. for N/Ving=因…處罰某人:cheating, his crime;~ sb. by Ving=以…處罰某人:taking his phone@@be severely punished=受到嚴厲處罰;punish severely=嚴懲\n\
punishment@~ for N=…的處罰:the crime;as a ~=作為處罰@@capital punishment=死刑;physical punishment=體罰;receive punishment=受罰;a severe punishment=嚴厲的處罰\n\
pupil@@@a primary school pupil=小學生;one's star pupil=某人的得意門生\n\
puppet@@@a puppet show=木偶戲;a hand puppet=布袋戲偶;puppet government=傀儡政府;glove puppetry=布袋戲\n\
puppy@@@a cute puppy=可愛的小狗;puppy love=青澀的初戀;puppy eyes=水汪汪的懇求眼神\n\
purchase@~ N from N=從…購買:the store;~ of N=…的購買:a house@@make a purchase=購物;online purchase=網購;purchasing power=購買力\n\
pure@@@pure water=純水;pure gold=純金;pure luck=純屬運氣\n\
purely@@@purely by chance=純屬偶然;purely for fun=純粹好玩\n\
purify@@@purify water=淨化水;purify the air=淨化空氣\n\
purity@~ of N=…的純淨:water, heart@@purity of heart=心靈純潔;high purity=高純度\n\
purple@@@turn purple=變紫;dark purple=深紫色\n\
purpose@~ of N/Ving=…的目的:the study;on ~=故意地;for the ~ of N/Ving=為了…的目的:learning, safety;to no ~=徒勞@@serve a purpose=有用處;the main purpose=主要目的;a sense of purpose=目標感;for this purpose=為此目的\n\
purposeful@@@a purposeful life=有目標的人生\n\
purposely@@@purposely avoid=故意避開\n\
purse@@@hold the purse strings=掌管財務;snatch a purse=搶錢包;purse one's lips=噘嘴\n\
pursue@@@pursue one's dream=追求夢想;pursue a career=追求事業;pursue higher education=追求高等教育;pursue happiness=追求幸福\n\
pursuit@~ of N=對…的追求:knowledge;in ~ of N=追求；追趕:happiness, the thief@@outdoor pursuits=戶外活動\n\
push@~ for N=極力爭取:change;~ N into N=把…推進:the room;~ ahead with N=推進:the plan@~ sb. to V=逼某人做@push the button=按按鈕;push oneself=逼自己努力;push one's way through=擠過…;push N aside=把…推開\n\
put@~ on N=穿上、上演:a coat, a show;~ off N/Ving=延後:the meeting, doing it;~ up with N=忍受:noise, him;~ out N=撲滅:the fire;~ away N=收好:the toys;~ down N=記下、放下:his name;~ up N=張貼、搭起:a poster, a tent;~ forward N=提出:a plan;~ N into N=把…放入:practice;~ aside N=撥開、存（錢）:money@@put together=組合起來;put an end to=結束…;put pressure on=對…施壓;put N into practice=實踐…;put on weight=變胖;put oneself in sb.'s shoes=設身處地@三態 put-put-put；put off 後面接 Ving\n\
puzzle@be puzzled by N=對…困惑:the question;be puzzled about N=對…不解:his behavior;~ over N=苦思:the problem@be ~d as to why S V=不解為何…@solve a puzzle=解謎;a jigsaw puzzle=拼圖;a puzzled look=困惑的表情\n\
pyramid@@@the pyramids of Egypt=埃及金字塔;the food pyramid=食物金字塔;a pyramid scheme=老鼠會\n\
quaint@@@a quaint village=古色古香的村莊\n\
quake@~ with N=因…發抖:fear@@a strong quake=強震;quake victims=震災災民\n\
qualification@~ for N=…的資格:the job@~ to V=做…的資格@academic qualifications=學歷\n\
qualify@~ for N=有資格參加、獲得:the finals, a loan;~ as N=取得…資格:a doctor;be qualified for N=勝任:the job@be qualified to V=有資格做@highly qualified=非常符合資格\n\
quality@~ of N=…的品質、特質:life, a leader;of high ~=高品質的@@the quality of life=生活品質;high quality=高品質;air quality=空氣品質;improve the quality=提升品質;quality time=珍貴的相處時光\n\
quantity@~ of N=…的數量:water, food;in large quantities=大量地@@quality over quantity=重質不重量;a large quantity of=大量的…\n\
quarrel@~ with sb.=跟…吵架:her sister;~ about N=為…吵架:money;~ over N=為…爭吵:the toy@@have a quarrel=吵架;pick a quarrel=找碴\n\
quarter@~ of N=四分之一的…:the students, an hour;at close ~s=近距離@@a quarter past two=兩點十五分;a quarter to two=一點四十五分;three quarters=四分之三\n\
queen@~ of N=…女王:England@@a beauty queen=選美皇后;the queen bee=女王蜂\n\
queer@@@a queer feeling=奇怪的感覺;the queer community=酷兒群體\n\
quench@@@quench one's thirst=解渴\n\
quest@~ for N=對…的追尋:truth, knowledge;in ~ of N=尋找:gold\n\
question@~ of N=…的問題:money, time;~ about N=關於…的問題:the plan;in ~=討論中的;without ~=毫無疑問;beyond ~=無庸置疑;out of the ~=不可能@~ whether S V=質疑是否…@ask a question=問問題;answer a question=回答問題;raise a question=提出問題;question sb.'s decision=質疑某人的決定;the question is=問題是…@out of the question 不可能；out of question 無疑（少用）\n\
questionnaire@~ on N=關於…的問卷:eating habits@@fill out a questionnaire=填問卷;complete a questionnaire=完成問卷\n\
queue@in a ~=在排隊@@queue up=排隊;jump the queue=插隊@英式；美式 line\n\
quick@~ at N/Ving=…很快:math, learning;~ with N=…反應快:words@be ~ to V=很快就做@have a quick look=快速看一下;a quick answer=快速回答;a quick learner=學得快的人\n\
quicken@@@quicken one's pace=加快腳步\n\
quickly@@@spread quickly=快速散播;as quickly as possible=盡快;quickly become=很快變成\n\
quiet@~ about N=對…保密:the plan@@keep quiet=保持安靜;be quiet=安靜;a quiet life=平靜的生活;peace and quiet=安寧\n\
quietly@@@speak quietly=小聲說;sit quietly=安靜坐著\n\
quilt@@@a patchwork quilt=拼布被;make a quilt=做拼布被\n\
quit@@~ Ving=戒掉、停止做@quit one's job=辭職;quit smoking=戒菸;quit school=輟學@後面接 Ving，不接 to V\n\
quite@@~ a/an adj. N=相當…的…@quite a few=相當多;quite a lot of=很多…;not quite=不完全是;quite the opposite=正好相反\n\
quiver@~ with N=因…而顫抖:fear, anger@@one's lips quiver=嘴唇顫抖;a quiver of arrows=一筒箭\n\
quiz@~ sb. on N=測驗某人:vocabulary@@a pop quiz=隨堂抽考;take a quiz=小考;a quiz show=益智節目@複數 quizzes\n\
quota@~ on N=對…的配額:imports@@meet one's quota=達成配額\n\
quotation@~ from N=…的引文:Shakespeare@@quotation marks=引號\n\
quote@~ sb. as Ving=引述某人說:saying…;~ from N=引用自:the Bible, his book@@quote a price=報價\n\
rabbit@@@a white rabbit=白兔;a rabbit hole=兔子洞；越陷越深的事\n\
race@~ against N=與…賽跑:time;~ for N=爭奪…:mayor@@win the race=贏得比賽;a race against time=與時間賽跑;the human race=人類;a race car=賽車\n\
racial@@@racial discrimination=種族歧視;racial equality=種族平等\n\
racism@~ against N=對…的種族歧視:black people@@fight racism=對抗種族歧視\n\
racist@@@a racist remark=種族歧視言論\n\
rack@@@a luggage rack=行李架;a clothes rack=衣架;rack one's brains=絞盡腦汁;a bike rack=腳踏車架\n\
radar@under the ~=不引人注意;on sb.'s ~=受某人注意@@a radar system=雷達系統;a radar screen=雷達螢幕\n\
radiant@~ with N=洋溢著:joy@@a radiant smile=燦爛的笑容\n\
radiate@~ from N=從…散發:the sun, his face@@radiate confidence=散發自信\n\
radiation@~ from N=來自…的輻射:the sun@@be exposed to radiation=暴露在輻射中\n\
radical@@@a radical change=徹底的改變;radical ideas=激進的想法\n\
radically@@@radically different=截然不同;change radically=徹底改變\n\
radio@on the ~=在廣播中;by ~=用無線電@@listen to the radio=聽廣播;turn on the radio=打開收音機;a radio station=廣播電台;a radio program=廣播節目\n\
radioactive@@@radioactive waste=放射性廢料\n\
radish@@@a white radish=白蘿蔔;radish cake=蘿蔔糕\n\
radius@within a ~ of N=在半徑…之內:5 km@@the radius of a circle=圓的半徑\n\
raft@@@a life raft=救生筏;a bamboo raft=竹筏\n\
rag@@@from rags to riches=白手起家;in rags=衣衫襤褸;a rag doll=布娃娃;an oily rag=油抹布\n\
rage@in a ~=盛怒下:shout;fly into a ~=勃然大怒@@road rage=開車暴怒;be all the rage=風靡一時\n\
ragged@@@ragged clothes=破爛的衣服;a ragged edge=參差的邊緣;run sb. ragged=使某人疲於奔命\n\
raid@~ on N=對…的突襲:the house@@a police raid=警方突襲\n\
rail@by ~=搭火車:travel@@go off the rails=脫軌、失控;a rail link=鐵路連結\n\
railroad@@@a railroad station=火車站;a railroad crossing=平交道;build a railroad=建鐵路\n\
railway@@@a railway station=火車站;a railway line=鐵路線;high speed railway=高鐵@英式；美式多用 railroad\n\
rain@in the ~=在雨中@it is ~ing=正在下雨@heavy rain=大雨;it rains cats and dogs=下傾盆大雨;rain or shine=風雨無阻;acid rain=酸雨;light rain=小雨@雨大用 heavy，不用 big\n\
rainbow@@@a rainbow after the rain=雨後彩虹;the colors of the rainbow=彩虹的顏色\n\
raincoat@@@wear a raincoat=穿雨衣;put on a raincoat=穿上雨衣\n\
rainfall@@@annual rainfall=年雨量;heavy rainfall=大雨;average rainfall=平均雨量\n\
rainforest@@@the Amazon rainforest=亞馬遜雨林;a tropical rainforest=熱帶雨林;destroy the rainforest=破壞雨林\n\
rainwater@@@collect rainwater=收集雨水\n\
rainy@@@a rainy day=下雨天;the rainy season=雨季;save for a rainy day=未雨綢繆\n\
raise@~ N for N=為…籌募:the poor;~ N to N=把…提高到:18;~ N from N=向…募集:the public@@raise money=募款;raise awareness of=提高對…的意識;raise a child=撫養小孩;raise one's hand=舉手;raise a question=提出問題@raise 及物（把…提高）；rise 不及物（自己上升）\n\
raisin@@@raisin bread=葡萄乾麵包;a box of raisins=一盒葡萄乾\n\
rally@~ for N=為…集會:peace;~ against N=集會反對:the law;~ around N=團結支持:the leader@@hold a rally=舉行集會\n\
ranch@@@a cattle ranch=牧牛場;work on a ranch=在牧場工作;ranch dressing=田園沙拉醬\n\
rancher@@@a cattle rancher=牧牛場主\n\
random@at ~=隨機地@@a random sample=隨機樣本;in random order=隨機順序\n\
randomly@@@randomly selected=隨機挑選的;randomly assigned=隨機分派的\n\
range@~ from A to B=範圍從 A 到 B:10 to 20;a ~ of N=一系列的、各種…:colors, products;within ~ of N=在…範圍內:the camera;~ in N=在…上有範圍:price@@a wide range of=各式各樣的…;price range=價格範圍;age range=年齡範圍\n\
ranger@@@a park ranger=公園管理員;a forest ranger=護林員\n\
rank@~ among N=名列:the best;~ N as N=把…評為:the top school;~ first in N=在…排名第一:the class@@a high rank=高階\n\
ransom@~ for N=…的贖金:the child@@pay a ransom=付贖金;hold sb. for ransom=綁架勒贖\n\
rap@~ on N=敲:the door@@rap music=饒舌音樂;a rap singer=饒舌歌手;take the rap for=替…背黑鍋\n\
rapid@@@rapid development=快速發展;rapid growth=快速成長;rapid change=快速變化\n\
rapidly@@@grow rapidly=快速成長;rapidly changing=快速變化的;spread rapidly=迅速蔓延\n\
rare@@it is ~ (for sb.) to V=做…很少見@a rare opportunity=難得的機會;a rare animal=稀有動物;rare disease=罕見疾病;on rare occasions=極少數情況\n\
rarely@@@rarely seen=罕見的;rarely, if ever=幾乎從不@放句首要倒裝：Rarely do we...\n\
rarity@@@a great rarity=稀有的事物\n\
rash@@@a rash decision=輕率的決定;break out in a rash=起疹子\n\
rat@~ on sb.=告發某人:him@@the rat race=激烈競爭;smell a rat=覺得可疑;a lab rat=實驗鼠\n\
rate@~ of N=…的比率:growth;at a ~ of N=以…的速度、比率:5 percent;at any ~=無論如何;~ N as N=把…評為:excellent@@the exchange rate=匯率;the birth rate=出生率;the crime rate=犯罪率;the success rate=成功率;at this rate=照這樣下去\n\
rather@~ than N=而不是:tea, going out;would ~ V than V=寧願…也不…@would ~ V=寧願做;~ + adj.=相當…@or rather=更確切地說@would rather V than V 兩邊都用原形\n\
ratify@@@ratify a treaty=批准條約\n\
ratio@~ of A to B=A 比 B 的比例:students to teachers@@in the ratio of 2 to 1=以二比一\n\
rational@@it is ~ to V=做…是理性的@a rational decision=理性的決定@反義字 irrational\n\
rattle@~ off N=一口氣說出:names@@the windows rattle=窗戶嘎嘎響\n\
raw@@@raw materials=原料;raw fish=生魚;raw data=原始資料\n\
ray@~ of N=一線…:hope, sunlight@@X-ray=X 光;UV rays=紫外線;the sun's rays=陽光;a ray of hope=一線希望\n\
razor@@@an electric razor=電動刮鬍刀;razor-sharp=非常銳利的;a razor blade=刮鬍刀片\n\
reach@~ out to sb.=主動聯繫、伸出援手:the poor;~ for N=伸手去拿:the phone;out of ~=拿不到;within ~ of N=在…可及範圍:children;~ N=抵達、達到:the top, a goal@@reach a conclusion=得出結論;reach an agreement=達成協議;reach one's goal=達成目標;reach the top=登頂@「抵達」及物，不加 at／to；arrive 才要加\n\
react@~ to N=對…反應:the news, stress;~ against N=反抗:the rules;~ with N=與…起化學反應:oxygen@@react quickly=反應快;react badly to=對…反應不好\n\
reaction@~ to N=對…的反應:the news, the drug@@an allergic reaction=過敏反應;a chain reaction=連鎖反應;a mixed reaction=反應不一\n\
read@~ about N=讀到關於:the accident;~ to sb.=唸給某人聽:the children;~ between the lines=讀出言外之意;~ through N=讀完:the report;~ N aloud=朗讀@@read a book=看書;read the instructions=看說明;read sb.'s mind=看穿心思;read sb. a story=唸故事給某人聽;reading habits=閱讀習慣\n\
readable@@@highly readable=很好讀的\n\
reader@~ of N=…的讀者:the magazine@@a general reader=一般讀者;target readers=目標讀者\n\
readership@@@a wide readership=廣大讀者群\n\
readily@@@readily available=容易取得的;readily agree=爽快答應\n\
readiness@in ~ for N=為…做好準備:the test@~ to V=願意做\n\
ready@~ for N=為…準備好:school, the test, dinner;~ with N=備好:an answer@be ~ to V=準備好做、樂意做@get ready for=為…做準備;ready to go=準備好了;ready-made=現成的;ready, set, go=預備、開始\n\
real@@@in real life=在現實生活中;the real world=現實世界;real estate=不動產;the real reason=真正的原因;for real=真的\n\
realism@@@magical realism=魔幻寫實;a sense of realism=真實感;social realism=社會寫實主義\n\
realistic@~ about N=對…很實際:his chances@it is ~ to V=做…很實際@a realistic goal=切實可行的目標\n\
reality@in ~=事實上;escape from ~=逃避現實@~ is that S V=現實是…@become a reality=成為現實;face reality=面對現實;virtual reality=虛擬實境;bring N back to reality=讓…回到現實\n\
realization@@come to the realization that S V=體認到…@the realization of a dream=夢想的實現\n\
realize@~ N=意識到、實現:the truth, his dream@~ that S V=意識到…@suddenly realize=突然明白;realize one's dream=實現夢想;realize one's potential=發揮潛力;come to realize=漸漸了解\n\
really@@@not really=不太…;really good=真的很好;really want to V=真的很想做\n\
realm@~ of N=…的領域:science, possibility@@the public realm=公共領域;within the realm of possibility=有可能的\n\
reap@@@reap the benefits=獲得好處;reap what you sow=種瓜得瓜\n\
rear@at the ~ of N=在…後面:the building@@rear children=養育小孩;the rear window=後車窗\n\
rearrange@@@rearrange the furniture=重新擺放家具\n\
reason@~ for N/Ving=…的理由:being late, his success;~ with sb.=跟某人講道理:him;within ~=合理範圍內;for ~ of N=基於…原因:safety;by ~ of N=由於:illness@the ~ why S V=…的原因;~ that S V=推論…;have ~ to V=有理由做@the main reason=主要原因;for some reason=不知為何;listen to reason=聽從道理;for no reason=無緣無故@The reason is that…，不說 The reason is because…\n\
reasonable@@it is ~ to V=做…是合理的@at a reasonable price=價格合理;a reasonable explanation=合理的解釋\n\
reasonably@@@reasonably priced=價格合理的;reasonably good=還不錯\n\
reassemble@@@reassemble the machine=重新組裝機器\n\
reassurance@@reassurance that S V=使人安心的保證…@seek reassurance=尋求安慰\n\
reassure@~ sb. about N=使某人對…放心:the exam@reassure sb. that S V=使某人放心…\n\
rebel@~ against N=反抗:his parents, the government@@rebel forces=叛軍\n\
rebellion@~ against N=對…的反抗:the king@@teenage rebellion=青少年叛逆\n\
rebellious@@@a rebellious teenager=叛逆的青少年\n\
reborn@@@feel reborn=感覺重生\n\
rebuild@@@rebuild a city=重建城市;rebuild trust=重建信任;rebuild one's life=重建生活\n\
recall@~ N to sb.=使某人想起:me;beyond ~=想不起來;~ sb. from N=把某人從…召回:abroad@~ Ving=記得做過;~ that S V=記得…@as I recall=我記得;recall a product=召回產品\n\
receipt@@@keep the receipt=保留收據;ask for a receipt=要收據@p 不發音\n\
receive@~ N from N=從…收到:my friend, the school@@receive a letter=收到信;receive an award=得獎;receive education=受教育;be well received=受好評;receive treatment=接受治療@receive 客觀收到；accept 主觀接受\n\
receiver@@@pick up the receiver=拿起話筒;a radio receiver=無線電接收器\n\
recent@@@recent studies=最近的研究;in recent years=近年來;recent research=最近的研究;a recent survey=最近的調查;the recent past=不久前@in recent years 常配現在完成式\n\
recently@@@until recently=直到最近;more recently=更近期;have recently V-pp=最近已經@常搭配完成式或過去式\n\
reception@@@a wedding reception=喜宴;a warm reception=熱烈歡迎;the reception desk=接待櫃台\n\
receptionist@@@a hotel receptionist=飯店櫃台人員\n\
recession@in ~=處於不景氣@@economic recession=經濟衰退\n\
recharge@@@recharge a battery=充電;recharge one's batteries=養精蓄銳\n\
rechargeable@@@a rechargeable battery=充電電池\n\
recipe@~ for N=…的食譜；…的訣竅:soup, success, disaster@@follow a recipe=照食譜做\n\
recipient@~ of N=…的接受者:the award\n\
recite@@@recite a poem=背誦詩\n\
reckless@@@reckless driving=危險駕駛;reckless behavior=魯莽的行為\n\
recklessly@@@drive recklessly=魯莽駕駛;spend recklessly=亂花錢\n\
reckon@~ on N=指望:his help;~ with N=對付、考慮到:the enemy@reckon that S V=認為…\n\
recognition@~ of N=對…的認可:his work;in ~ of N=為表彰:his service;beyond ~=面目全非@@gain recognition=獲得認可;facial recognition=臉部辨識\n\
recognizable@@@easily recognizable=容易辨認的;instantly recognizable=一眼就認得的\n\
recognize@~ sb. by N=憑…認出某人:his voice;~ N as N=認定…是:a leader;be recognized for N=因…受肯定:her work@~ that S V=認清…@widely recognized=廣受認可;recognize sb. at once=馬上認出某人\n\
recollect@@~ Ving=記得做過\n\
recollection@~ of N=對…的記憶:the event@@have no recollection of=不記得\n\
recommend@~ sb. for N=推薦某人（擔任）:the job;~ N to sb.=向某人推薦:my friends@~ Ving=建議做;~ that S (should) V=建議…@highly recommended=極力推薦@不說 recommend 人 to V，用 recommend that 或 Ving\n\
recommendation@~ for N=對…的建議:change;on one's ~=在某人推薦下:try it@@a letter of recommendation=推薦信;make a recommendation=提出建議\n\
reconcile@~ with sb.=與某人和解:his father;~ N with N=使…與…一致:work, family life@@reconcile oneself to=接受（不喜歡的事）\n\
reconstruct@@@reconstruct the building=重建建築;reconstruct the scene=重現現場\n\
reconstruction@~ of N=…的重建:the city@@under reconstruction=重建中\n\
record@~ of N=…的紀錄:events, attendance;on ~=有紀錄以來;off the ~=非正式地;~ N on N=把…錄在:tape@@early records=早期的紀錄;break the record=破紀錄;set a record=創紀錄;keep a record of=記錄…;medical records=病歷;hold the record=保持紀錄\n\
recorder@@@a tape recorder=錄音機;a video recorder=錄影機;play the recorder=吹直笛\n\
recover@~ from N=從…恢復:illness, the shock, surgery@@recover quickly=很快康復;recover consciousness=恢復意識;fully recover=完全康復\n\
recovery@~ from N=從…復原:illness, surgery@@make a full recovery=完全康復;economic recovery=經濟復甦\n\
recreate@@@recreate the scene=重現場景\n\
recreation@@@recreation activities=休閒活動;for recreation=為了消遣\n\
recreational@@@recreational activities=休閒活動\n\
recruit@~ sb. for N=為…招募:the team;~ sb. from N=從…招募:universities@~ sb. to V=招募某人做@recruit volunteers=招募志工;a new recruit=新人\n\
rectangle@@@a small rectangle=小長方形\n\
recur@@@a recurring dream=反覆出現的夢\n\
recurrent@@@a recurrent theme=反覆出現的主題;recurrent headaches=反覆的頭痛\n\
recyclable@@@recyclable materials=可回收的材料\n\
recycle@~ N into N=把…回收做成:new products@@recycle paper=回收紙類;recycled paper=再生紙\n\
recycling@@@a recycling bin=回收桶;recycling center=回收中心;paper recycling=紙類回收\n\
red@in ~=穿紅色衣服@@turn red=變紅;in the red=虧損;a red envelope=紅包;a red light=紅燈;red tape=繁文縟節;see red=大怒\n\
redeem@~ oneself=挽回名聲@@redeem a coupon=兌換優惠券\n\
redefine@@@redefine success=重新定義成功\n\
redesign@@@redesign the website=重新設計網站\n\
redirect@~ N to N=把…轉向:the call, another office@@redirect traffic=改道\n\
rediscover@@@rediscover the joy of=重新找回…的樂趣\n\
redistribute@~ N to N=把…重新分配給:money, the poor@@redistribute wealth=重新分配財富\n\
reduce@~ N by N=減少（幅度）:half, 20 percent;~ N to N=減少到:zero, tears;~ N from A to B=從 A 減到 B@@reduce stress=減壓;reduce the impact of=降低…的衝擊;reduce the number of=減少…的數量;reduce the risk of=降低…的風險;reduce waste=減少浪費;be reduced to Ving=淪落到做…\n\
reduction@~ in N=…的減少:cost, crime;~ of N=減少（量）:20 percent@@price reduction=降價;stress reduction=減壓\n\
redundancy@@@voluntary redundancy=自願離職;redundancy pay=遣散費;avoid redundancy=避免贅字\n\
redundant@@@make sb. redundant=裁員（英式）;redundant information=多餘的資訊\n\
reed@@@a reed boat=蘆葦船;tall reeds=高高的蘆葦\n\
reef@@@a coral reef=珊瑚礁;the Great Barrier Reef=大堡礁\n\
reel@~ from N=因…震驚@@a film reel=電影膠捲\n\
reevaluate@@@reevaluate the plan=重新評估計畫\n\
refer@~ to N=提到；參考；指的是:a dictionary, the past, this problem;~ sb. to N=把某人轉介到:a specialist;~ to A as B=把 A 稱為 B:him as a genius@@be referred to as=被稱為…@refer to 的 to 是介係詞；過去式 referred\n\
referee@@@a football referee=足球裁判;the referee's decision=裁判的判決\n\
reference@~ to N=提及；參考:the past;with ~ to N=關於:your letter;in ~ to N=關於:the matter@@for future reference=供日後參考;a reference book=參考書;make reference to=提到…\n\
referendum@~ on N=關於…的公投:independence@@hold a referendum=舉行公投\n\
refine@@@refine one's skills=精進技巧;refined sugar=精製糖\n\
refinement@~ of N=…的改良:the design@@a person of refinement=有教養的人;need refinement=需要改進\n\
reflect@~ on N=反省、深思:his mistake, life;be reflected in N=反映在:his work, the water@~ that S V=反映…@reflect the fact that=反映出…的事實;reflect light=反光\n\
reflection@~ of N=…的反映、倒影:society, the moon;~ on N=對…的反思:life;on ~=仔細想想之後@@one's reflection in the mirror=鏡中的倒影\n\
reflective@~ of N=反映:public opinion\n\
reform@@@education reform=教育改革;social reform=社會改革;carry out reforms=進行改革\n\
refrain@~ from N/Ving=忍住不、避免:smoking, laughing\n\
refresh@@@refresh one's memory=喚起記憶;feel refreshed=感到神清氣爽\n\
refreshing@@@a refreshing drink=清涼的飲料;a refreshing change=令人耳目一新的改變\n\
refreshment@@@light refreshments=茶點\n\
refrigerate@@@refrigerated food=冷藏食品\n\
refrigerator@in the ~=在冰箱裡@@keep in the refrigerator=冷藏@口語用 fridge\n\
refuge@~ from N=躲避…的庇護:the storm, war@@take refuge in=在…避難;seek refuge=尋求庇護;a wildlife refuge=野生動物保護區\n\
refugee@@@refugee camps=難民營;a refugee crisis=難民危機\n\
refund@~ on N=…的退款:the ticket@@get a full refund=獲得全額退費;ask for a refund=要求退費\n\
refusal@~ of N=對…的拒絕:the offer@~ to V=拒絕做@a flat refusal=斷然拒絕\n\
refuse@~ N=拒絕…:an offer, his help@~ to V=拒絕做@refuse an invitation=拒絕邀請;refuse to give up=不肯放棄;flatly refuse=斷然拒絕@後面接 to V\n\
refute@@@refute an argument=駁斥論點\n\
regain@@@regain consciousness=恢復意識;regain one's strength=恢復體力\n\
regard@~ N as N=把…視為:a friend, a hero;as ~s N=至於:money;be regarded as N=被視為:the best;with ~ to N=關於:your question;~ for N=對…的尊重:others;in this ~=在這方面@@give my regards to=代我問候…;have high regard for=很尊敬…;best regards=祝好（書信結尾）;regardless of=不論…\n\
regarding@~ N=關於:your order@@information regarding=關於…的資訊\n\
regardless@~ of N=不管、不論:age, gender, the cost@~ of whether/what S V=不論…@regardless of the consequences=不顧後果\n\
regenerate@@@regenerate cells=使細胞再生;regenerate the area=振興該區\n\
regeneration@@@urban regeneration=都市更新;cell regeneration=細胞再生\n\
regime@@@a military regime=軍政府;under the regime=在政權統治下\n\
region@~ of N=…的地區:the country;in the ~ of N=大約:$1,000@@a mountain region=山區;a tropical region=熱帶地區;a coastal region=沿海地區\n\
regional@@@regional differences=地區差異;a regional office=地區辦事處\n\
register@~ for N=登記、報名:a course, classes;~ with N=向…登記:the police;~ N as N=把…註冊為:a trademark@@a cash register=收銀機;registered mail=掛號信\n\
registration@~ for N=…的登記、報名:the course@@a registration fee=報名費;a registration form=報名表\n\
regret@~ N=後悔、遺憾:the decision;with ~=遺憾地;to one's ~=令某人遺憾的是;~ about N=對…的遺憾:the past@~ Ving=後悔做了;~ to V=遺憾地要做;~ that S V=後悔…@have no regrets=沒有遺憾;deeply regret=深感後悔@regret Ving 後悔做過；regret to say 很遺憾要說\n\
regretful@~ about N=對…後悔:his words@@a regretful smile=遺憾的微笑\n\
regrettable@@@a regrettable mistake=令人遺憾的錯誤\n\
regrow@@@regrow a tail=再長出尾巴;hair regrows=頭髮再長出來\n\
regrowth@@@hair regrowth=頭髮再生;forest regrowth=森林再生\n\
regular@on a ~ basis=定期地@@a regular check=定期檢查;regular exercise=規律運動;a regular customer=常客;at regular intervals=每隔固定時間;keep regular hours=作息規律\n\
regularity@with ~=有規律地@@with surprising regularity=規律得驚人\n\
regularly@@@exercise regularly=規律運動;meet regularly=定期見面;visit regularly=定期造訪\n\
regulate@@@regulate body temperature=調節體溫;regulate traffic=管制交通\n\
regulation@~ on N=關於…的規定:smoking;against ~s=違反規定@@rules and regulations=規章;traffic regulations=交通規則;safety regulations=安全規定\n\
regulatory@@@a regulatory agency=監管機構\n\
rehabilitate@@@rehabilitate patients=幫助病人復健\n\
rehabilitation@@@a rehabilitation center=復健中心\n\
rehearsal@~ for N=…的排練:the play;in ~=排練中:the show is@@a dress rehearsal=彩排\n\
rehearse@~ for N=為…排練:the play\n\
reign@~ over N=統治:the country;during the ~ of N=在…統治期間:Queen Victoria\n\
reincarnated@~ as N=轉世為\n\
reincarnation@~ of N=…的轉世@@believe in reincarnation=相信轉世\n\
reinforce@~ N with N=用…加強:steel@@reinforce the idea=強化這想法\n\
reintroduce@~ N into N=把…重新引進:wolves, the wild\n\
reinvent@~ oneself=重塑自我;~ N as N=把…重塑為@@reinvent the wheel=多此一舉\n\
reject@~ N as N=把…斥為:nonsense;be rejected by N=被…拒絕:the school@@reject an offer=拒絕提議;feel rejected=感到被拒絕;reject an idea=否決想法\n\
rejection@~ of N=對…的拒絕:the offer;~ by N=被…拒絕:others@@fear of rejection=害怕被拒絕;a rejection letter=拒絕信\n\
rejoice@~ at N=為…欣喜:the news;~ in N=為…高興:his success;~ over N=為…慶賀:the victory\n\
relate@~ to N=與…有關；能體會:the topic, his feelings;be related to N=與…有關；是…的親戚:stress, the king;~ A to B=把 A 和 B 連結:theory to practice@@closely related=密切相關;related problems=相關問題\n\
related@~ to N=與…有關:stress, the topic@@closely related=密切相關;a related question=相關的問題\n\
relation@~ between A and B=A 與 B 的關係:the two countries;~ to N=與…的關係:me;in ~ to N=關於；相對於:size@@international relations=國際關係;public relations=公共關係;have no relation to=與…無關\n\
relationship@~ with sb.=與某人的關係:his parents;~ between A and B=A 與 B 的關係:diet and health;in a ~=交往中@@a close relationship=親密的關係;build a relationship=建立關係;a romantic relationship=戀愛關係;interpersonal relationships=人際關係\n\
relative@~ to N=相對於:others, size@@a distant relative=遠親;relatives and friends=親友;relatively easy=相對容易\n\
relatively@@@relatively new=相對新的;relatively small=相對小的;relatively speaking=相對而言\n\
relax@@@relax one's muscles=放鬆肌肉;feel relaxed=感到放鬆;a relaxing vacation=令人放鬆的假期@人用 relaxed，事物用 relaxing\n\
relaxation@~ of N=…的放寬:rules@@rest and relaxation=休息放鬆;a form of relaxation=放鬆的方式\n\
relay@~ N to sb.=把…轉達給:the message, him@@a relay race=接力賽\n\
release@~ sb. from N=釋放某人離開:prison, hospital;~ N into N=把…排放到:the air@@release a new album=發行新專輯;release stress=釋放壓力;press release=新聞稿\n\
relentless@@@relentless pressure=持續不斷的壓力;the relentless heat=不停歇的炎熱\n\
relentlessly@@@work relentlessly=不懈地工作\n\
relevant@~ to N=與…有關:the topic, our lives@@relevant information=相關資訊;highly relevant=非常相關@反義字 irrelevant\n\
relevantly@@@more relevantly=更切題地說\n\
reliable@@@reliable information=可靠的資訊;a reliable source=可靠的來源\n\
reliably@@@work reliably=穩定運作\n\
reliance@~ on N=對…的依賴:technology, imports@@reduce reliance on=減少對…的依賴\n\
reliant@~ on N=依賴:foreign oil\n\
relic@~ of N=…的遺物:the past@@an ancient relic=古文物;religious relics=聖物;cultural relics=文物\n\
relief@~ from N=從…解脫:pain, stress;to sb.'s ~=令某人鬆一口氣的是@it is a ~ to V=做…讓人鬆口氣@breathe a sigh of relief=鬆一口氣;pain relief=止痛;relief supplies=救援物資\n\
relieve@~ sb. of N=減輕某人的（負擔、痛苦）:pain, his duty;be relieved at N=對…鬆了口氣:the news@be ~d to V=做…鬆了口氣@relieve stress=紓解壓力;relieve pain=止痛;feel relieved=感到放心\n\
religion@@@freedom of religion=宗教自由;practice a religion=信奉宗教\n\
religious@~ about N=對…很認真:exercise@@religious beliefs=宗教信仰;a religious festival=宗教節日\n\
relinquish@@@relinquish control=放棄控制;relinquish power=放棄權力\n\
relish@with ~=津津有味地@@relish the chance=珍惜機會\n\
relocation@~ to N=搬遷到:the suburbs@@the relocation of=…的搬遷\n\
reluctance@with ~=不情願地:agree@reluctance to V=不願意做@show reluctance=表現不情願\n\
reluctant@@~ to V=不願意做@a reluctant agreement=勉強的同意\n\
reluctantly@@@reluctantly agree=勉強同意;reluctantly accept=勉強接受\n\
rely@~ on N=依賴、信賴:parents, his help, the Internet;~ on sb. for N=在…方面依賴某人:support, money@~ on sb. to V=指望某人做@rely heavily on=非常依賴\n\
remain@~ in N=留在:bed, the country@~ adj./N=仍然是…;~ to be p.p.=還有待…@remain silent=保持沉默;remain unchanged=維持不變;remain a mystery=仍是謎;it remains to be seen=還要再看看@連綴動詞，後面接形容詞；沒有被動\n\
remainder@~ of N=…的剩餘部分:the day, the money\n\
remains@~ of N=…的遺跡、殘骸:the temple, a meal@@human remains=人類遺骸@複數\n\
remark@~ on N=評論:her dress;~ about N=關於…的評論:him@~ that S V=說…@make a remark=發表評論;a rude remark=無禮的話\n\
remarkable@~ for N=以…出眾:its beauty@it is ~ that S V=…很了不起@a remarkable achievement=非凡的成就\n\
remarkably@@@remarkably similar=極為相似的;remarkably well=非常好\n\
remedy@~ for N=…的療法、補救:a cold, the problem@@a home remedy=居家療法;an herbal remedy=草藥療法;beyond remedy=無法補救\n\
remember@~ sb. to sb.=代某人向…問好:your parents;~ N as N=記得…是:a kind man@~ to V=記得要去做;~ Ving=記得做過;~ that S V=記得…@be remembered for=因…被記得;as far as I remember=據我記憶;remember sb.'s name=記得名字@remember to V 還沒做；remember Ving 已做過\n\
remind@~ sb. of N=使某人想起:my childhood, his mother;~ sb. about N=提醒某人（某事）:the meeting@~ sb. to V=提醒某人去做;~ sb. that S V=提醒某人…@@想起用 of；提醒去做用 to V\n\
reminder@~ of N=使人想起…的事物:the war;~ to sb.=對某人的提醒:all of us@~ to V=做…的提醒;~ that S V=提醒…@set a reminder=設提醒;serve as a reminder=作為提醒\n\
reminiscent@~ of N=使人想起:the 1980s, my childhood\n\
remote@~ from N=遠離:the city@@a remote control=遙控器;a remote village=偏遠的村莊;work remotely=遠距工作\n\
remotely@@@work remotely=遠距工作;not remotely=一點也不;remotely controlled=遙控的\n\
removable@@@a removable cover=可拆的套子\n\
removal@~ of N=…的移除:waste@@hair removal=除毛\n\
remove@~ N from N=從…移除:the wall, the list;be far removed from N=與…相去甚遠:reality@@remove one's shoes=脫鞋;remove a stain=去除汙漬;remove an obstacle=排除障礙\n\
rename@~ N N=把…改名為@@be renamed=被改名\n\
render@~ N adj.=使…變得…:useless@@render assistance=提供協助;render sb. speechless=使某人說不出話\n\
renew@@@renew a passport=換發護照;renew a library book=續借圖書;renewable energy=再生能源;renew a contract=續約\n\
renewable@@@renewable energy=再生能源;renewable resources=可再生資源\n\
renovation@@@under renovation=整修中;home renovation=房屋翻修\n\
renowned@~ for N=以…聞名:its food, his works;~ as N=以身為…聞名:a poet@@a world-renowned scientist=世界知名科學家@＝ be famous for\n\
rent@~ N from sb.=向某人租:the owner;~ N to sb.=租給某人:students;for ~=出租;~ out N=把…出租:a room@@pay the rent=付房租;rent a car=租車;high rent=高房租\n\
rental@@@a rental car=租來的車;rental fees=租金\n\
reopen@@@reopen the case=重啟調查;reopen to the public=重新對外開放\n\
repair@under ~=修理中;beyond ~=無法修理;in good ~=狀況良好@@repair a car=修車;do repairs=進行修理;make repairs=修繕\n\
repay@~ sb. for N=為…報答某人:your kindness@@repay a loan=償還貸款@三態 repay-repaid-repaid\n\
repeat@~ N to sb.=對某人重述:others;~ after sb.=跟著某人唸:me@@repeat oneself=重複說;history repeats itself=歷史會重演;repeat a mistake=重蹈覆轍\n\
repeatedly@@@repeatedly warn=再三警告;be repeatedly told=一再被告知\n\
repel@@@repel insects=驅蟲;water-repelling=防水的\n\
repent@~ of N=懺悔:his sins\n\
repertoire@@@a wide repertoire=廣泛的曲目（技能）;add to one's repertoire=加進拿手項目\n\
repetition@~ of N=重複:the mistake@@learn by repetition=靠重複學習\n\
repetitive@@@repetitive work=重複性的工作;repetitive movements=重複的動作\n\
replace@~ A with B=用 B 取代 A:plastic with paper;be replaced by N=被…取代:machines, robots;~ sb. as N=取代某人當:captain@@replace a battery=換電池@replace 舊 with 新\n\
replaceable@@@a replaceable battery=可更換的電池\n\
replacement@~ for N=…的替代品、接替者:meat, the teacher@@find a replacement=找替代\n\
replay@@@replay the video=重播影片;an instant replay=即時重播\n\
replica@~ of N=…的複製品:the ship, the statue@@an exact replica=一模一樣的複製品\n\
replicate@@@replicate the results=複製結果;replicate a study=重做研究\n\
reply@~ to N=回覆:the letter, my question;in ~ to N=作為對…的回答:your email@~ that S V=回答說…@make no reply=沒有回應;send a reply=回信;an early reply=早日回覆@reply 不及物要加 to；answer 及物不加\n\
report@~ on N=關於…的報告、報導:the accident;~ to sb.=向某人報告:the boss, the police;~ N to sb.=向某人通報:the police;be ~ed to V=據報導（有…）@it is ~ed that S V=據報導…;~ Ving=報告做了@a news report=新聞報導;write a report=寫報告;hand in a report=交報告;a weather report=氣象報告\n\
reportedly@@@be reportedly=據報導\n\
reporter@@@a news reporter=新聞記者;tell reporters=告訴記者\n\
represent@@@represent one's country=代表國家;represent a change=代表一種改變\n\
representation@~ of N=…的代表、呈現:women, reality\n\
representative@~ of N=…的代表；有代表性的:the class, young people@@a sales representative=業務代表\n\
repress@@@repress one's feelings=壓抑情感\n\
repression@@@political repression=政治壓迫\n\
reproduce@@@reproduce the results=重現結果\n\
reproduction@~ of N=…的複製品:a painting@@sexual reproduction=有性生殖\n\
reproductive@@@the reproductive system=生殖系統\n\
reptile@@@a cold-blooded reptile=冷血爬蟲類;reptile skin=爬蟲皮\n\
republic@@@a democratic republic=民主共和國;the Republic of China=中華民國;the Czech Republic=捷克共和國\n\
republican@@@the Republican Party=共和黨;a Republican candidate=共和黨候選人\n\
reputable@@@a reputable company=信譽良好的公司\n\
reputation@~ for N/Ving=因…出名的名聲:honesty, good service;~ as N=身為…的名聲:a writer@@have a good reputation=名聲好;build a reputation=建立名聲;ruin sb.'s reputation=毀掉某人的名聲\n\
request@~ for N=…的請求:help, information;at sb.'s ~=應某人的要求;on ~=一經要求@~ that S (should) V=要求…;~ sb. to V=請求某人做@make a request=提出請求;turn down a request=拒絕請求\n\
require@~ N of sb.=要求某人:students;be required for N=對…是必需的:the job@~ sb. to V=要求某人做;be ~d to V=必須做;~ Ving=需要…;~ that S (should) V=要求…@require skill=需要技巧;require effort=需要努力;require attention=需要關注;a required course=必修課;if required=如果需要\n\
requirement@~ for N=…的要求、條件:graduation, the job;~ of N=…的要求:the course@~ to V=做…的要求@meet the requirements=符合條件;a basic requirement=基本要求\n\
rescue@~ sb. from N=從…救出某人:the fire, drowning@@a rescue team=救難隊;come to sb.'s rescue=來救某人;a rescue operation=救援行動\n\
research@~ on N=關於…的研究:cancer, sleep;~ into N=對…的研究:the causes@~ shows that S V=研究顯示…@medical research=醫學研究;recent research=最近的研究;scientific research=科學研究;a research team=研究團隊;do research=做研究;conduct research=進行研究;a research project=研究計畫@不可數，不說 a research／researches\n\
researcher@~ in N=…領域的研究者:medicine@@researchers found that=研究人員發現\n\
resemblance@~ to N=與…的相似:his father;~ between A and B=A、B 間的相似:the brothers@@bear a resemblance to=和…相像;a striking resemblance=驚人的相似\n\
resemble@~ sb. in N=在…上像某人:looks, character@@closely resemble=非常像@及物，不加 to／with；不用進行式、被動\n\
resentful@~ of/about N=對…憤恨:his success@@feel resentful=心懷怨恨\n\
resentment@~ toward sb.=對某人的怨恨:his boss;~ at N=對…的憤恨:the decision@@feel resentment=感到怨恨\n\
reservation@~ for N=…的預約:two, dinner;without ~=毫無保留地@@make a reservation=訂位、訂房;have a reservation=有訂位;cancel a reservation=取消預約\n\
reserve@~ N for sb.=替…保留:a guest, the elderly@@reserve a table=訂位;reserve a room=訂房;reserve the right to V=保留做…的權利;in reserve=備用;a nature reserve=自然保護區\n\
reservoir@~ of N=大量儲備的:talent, knowledge@@the Shihmen Reservoir=石門水庫;reservoir water levels=水庫水位\n\
reside@~ in N=居住在；在於:Taipei, the people\n\
residence@in ~=居住中@@take up residence=定居;place of residence=居住地;a permanent residence=永久居所\n\
resident@~ of N=…的居民:the city@@local residents=當地居民\n\
residential@@@a residential area=住宅區\n\
residual@@@residual effects=殘留影響;residual heat=餘熱\n\
residue@@@pesticide residue=農藥殘留;leave a residue=留下殘留物\n\
resign@~ from N=辭去:his job, the team;~ as N=辭去…職務:manager;~ oneself to N=順從、認命:his fate\n\
resignation@~ from N=辭去:the company;~ to N=無奈接受:fate@@hand in one's resignation=遞辭呈\n\
resist@@~ Ving=忍住不做@can't resist Ving=忍不住做…;resist the temptation=抗拒誘惑@後面接 Ving\n\
resistance@~ to N=對…的抵抗力:disease, change@@put up resistance=抵抗;the path of least resistance=最省力的路\n\
resistant@~ to N=對…有抵抗力:heat, disease, change@@water-resistant=防水的;drug-resistant=抗藥性的\n\
resolution@@~ to V=做…的決心@a New Year's resolution=新年新希望;make a resolution=下決心;conflict resolution=化解衝突;high resolution=高解析度\n\
resolve@~ on N/Ving=決定:leaving@~ to V=決心做;~ that S V=決定…@resolve a conflict=化解衝突;resolve a problem=解決問題\n\
resonance@~ with N=與…的共鳴@@emotional resonance=情感共鳴\n\
resonate@~ with N=引起…共鳴:the audience, many people\n\
resort@~ to N/Ving=訴諸:violence, stealing;as a last ~=作為最後手段@@a ski resort=滑雪勝地;a holiday resort=度假勝地@to 是介係詞，接 Ving\n\
resource@~ for N=…的資源:teachers@@natural resources=天然資源;human resources=人力資源;limited resources=有限的資源\n\
respect@~ for N=對…的尊敬:the elderly, others;~ sb. for N=因…尊敬某人:his honesty;with ~ to N=關於:your letter;in this ~=在這方面;in many ~s=在很多方面@@show respect=表示尊敬;earn sb.'s respect=贏得尊敬;with respect=恭敬地;self-respect=自尊;respect others=尊重他人;mutual respect=互相尊重\n\
respectable@@@a respectable job=體面的工作@respectable 值得尊敬的；respectful 恭敬的；respective 各自的\n\
respectful@~ of N=尊重:others;~ to N=對…有禮貌:the elderly\n\
respectfully@@@listen respectfully=恭敬地聽;respectfully disagree=恕不同意\n\
respective@@@their respective homes=各自的家@respective 各自的；respectable 值得尊敬的；respectful 恭敬的\n\
respiration@@@artificial respiration=人工呼吸\n\
respond@~ to N=回應:the question, the email, changes;~ with N=以…回應:a smile@~ that S V=回答說…@respond quickly=迅速回應;respond well to treatment=對治療反應良好@＝ reply to；後面接受詞要加 to\n\
respondent@@@survey respondents=問卷受訪者\n\
response@~ to N=對…的回應:the question, a letter;in ~ to N=為了回應:his request@@a quick response=快速回應;get no response=得不到回應\n\
responsibility@~ for N/Ving=…的責任:the accident, raising children;~ to sb.=對某人的責任:his family@~ to V=做…的責任@take responsibility for=為…負責;a sense of responsibility=責任感;social responsibility=社會責任\n\
responsible@~ for N/Ving=為…負責、造成:the accident, his actions, cleaning;~ to sb.=對某人負責:the boss@hold sb. ~ for N=認為某人該為…負責@a responsible person=負責任的人;feel responsible for=覺得對…有責任\n\
responsive@~ to N=對…反應靈敏、有回應:customers' needs\n\
responsiveness@~ to N=對…的反應程度@@improve responsiveness=提升反應速度\n\
rest@~ on N=取決於、靠在:his shoulder;the ~ of N=其餘的…:the day, the money@@take a rest=休息;have a rest=休息;get some rest=休息一下;for the rest of one's life=餘生;rest assured=請放心@the rest of 後面的名詞決定動詞單複數\n\
restaurant@@@a Chinese restaurant=中式餐廳;a fast-food restaurant=速食店;reserve a table at a restaurant=向餐廳訂位\n\
restless@@@a restless night=輾轉難眠的一夜;grow restless=坐立不安\n\
restlessness@@@a sense of restlessness=焦躁感\n\
restoration@~ of N=…的修復:the temple@@restoration work=修復工程\n\
restore@~ N to N=使…恢復到:its original state, health, him@@restore order=恢復秩序;restore a painting=修復畫作;restore confidence=恢復信心\n\
restrain@~ oneself from Ving=克制自己不做:laughing;~ sb. from Ving=阻止某人做:fighting@@restrain one's anger=克制怒氣\n\
restraint@~ on N=對…的限制:trade;without ~=無節制地:cry@@show restraint=展現克制;self-restraint=自制\n\
restrict@~ N to N=把…限制在:two hours, members;~ sb. from Ving=限制某人不能做:leaving@@restrict access to=限制進入、使用…;be restricted to=限於…\n\
restriction@~ on N=對…的限制:smoking, imports@@lift restrictions=解除限制;without restriction=不受限制;age restriction=年齡限制\n\
restrictive@@@restrictive rules=嚴格限制的規定\n\
restroom@@@go to the restroom=上洗手間;a public restroom=公共洗手間\n\
result@~ of N=…的結果:the exam;as a ~=因此;~ in N=導致:failure, death, a fight;~ from N=起因於:his carelessness, a lack of sleep;as a ~ of N=由於:the storm@@test results=考試結果;end result=最後結果;get good results=得到好結果;without result=毫無結果@result in + 結果；result from + 原因\n\
resultant@@@the resultant damage=因此造成的損害\n\
resume@@~ Ving=重新開始做@resume work=復工;resume a conversation=繼續談話\n\
retail@@@a retail store=零售店;the retail price=零售價\n\
retailer@@@an online retailer=網路零售商;a clothing retailer=服飾零售商\n\
retain@@@retain information=記住資訊;retain heat=保溫;retain one's youth=保持年輕\n\
retaliate@~ against N=對…報復:the attack, the enemy\n\
retell@@@retell a story=重述故事\n\
rethink@@@rethink the plan=重新思考計畫\n\
retina@@@damage the retina=損傷視網膜\n\
retire@~ from N=從…退休:teaching, his job;~ at N=在…歲退休:65;~ to N=退休後搬到:the countryside@@a retired teacher=退休教師;retire early=提早退休\n\
retirement@after ~=退休後@@retirement age=退休年齡;early retirement=提早退休\n\
retort@@retort that S V=反駁說…@a sharp retort=尖銳的反駁\n\
retrace@@@retrace one's steps=循原路折返\n\
retract@@@retract a statement=收回聲明;retract its claws=縮回爪子\n\
retreat@~ to N=退到:his room;~ from N=從…撤退:the battle@@beat a retreat=撤退\n\
retrieve@~ N from N=從…取回:the car, memory@@retrieve data=擷取資料\n\
return@~ to N=回到；恢復:Taiwan, normal;~ N to sb.=把…還給某人:the library, its owner;~ from N=從…回來:a trip;in ~ for N=作為…的回報:his kindness@@return home=回家;in return=作為回報;a return ticket=來回票;many happy returns=生日快樂;return a call=回電@return 已含「回」，不加 back\n\
reunion@~ with sb.=與…重逢:his family@@a family reunion=家庭團聚;a class reunion=同學會\n\
reusable@@@a reusable bag=環保袋;a reusable bottle=環保瓶\n\
reuse@@@reduce, reuse, recycle=減量、再利用、回收;reuse a bag=重複使用袋子\n\
reveal@~ N to sb.=向某人透露:the secret@~ that S V=透露…@reveal a secret=洩密;studies reveal that=研究顯示…\n\
revelation@~ about N=關於…的揭露:his past@@come as a revelation=令人大開眼界\n\
revenge@~ on sb.=對某人的報復:his enemy;~ for N=為…報仇:his father's death;in ~=作為報復@@take revenge on=向…報復;get revenge=報仇\n\
revenue@~ from N=來自…的收入:tourism, ads@@tax revenue=稅收;generate revenue=創造收入\n\
reverse@in ~=反向地;the ~ of N=…的相反:what I expected@@reverse a decision=推翻決定;in reverse order=順序相反;reverse the trend=扭轉趨勢\n\
review@~ of N=…的評論、複習:the book, the film;under ~=審查中;in ~=回顧@@write a review=寫評論;review a lesson=複習功課;good reviews=好評\n\
reviewer@@@a film reviewer=影評人;a book reviewer=書評家\n\
revise@@@revise a report=修改報告;revise for a test=複習考試（英式）\n\
revision@~ of N=…的修訂:the plan@@make revisions to=修改\n\
revival@~ of N=…的復興:interest@@an economic revival=經濟復甦\n\
revive@@@revive the economy=振興經濟;revive a tradition=復興傳統\n\
revolt@~ against N=反抗:the government@@in revolt=起義中\n\
revolution@~ in N=…的革命:communication@@the French Revolution=法國大革命;the Industrial Revolution=工業革命;a digital revolution=數位革命\n\
revolutionary@@@a revolutionary idea=革命性的想法;a revolutionary change=徹底的改變\n\
revolve@~ around N=圍繞著:the sun, her children, money\n\
reward@~ for N/Ving=…的回報:his hard work;~ sb. with N=用…獎勵某人:candy, money;~ sb. for N/Ving=因…獎勵某人:good behavior;in ~ for N=作為…的回報:his help@@a rewarding job=有意義的工作;reap the rewards=收穫成果\n\
rewrite@@@rewrite the report=重寫報告;rewrite history=改寫歷史\n\
rhetoric@@@political rhetoric=政治辭令\n\
rhyme@~ with N=與…押韻:\"day\"@@a nursery rhyme=童謠;without rhyme or reason=毫無道理\n\
rhythm@to the ~ of N=隨著…的節奏:the music@@a sense of rhythm=節奏感;the rhythm of life=生活步調\n\
rhythmic@@@rhythmic breathing=有節奏的呼吸\n\
rib@~ sb. about N=嘲笑某人的:his hair@@a broken rib=斷掉的肋骨;spare ribs=排骨;the rib cage=胸腔\n\
ribbon@@@cut the ribbon=剪綵;a hair ribbon=髮帶;a red ribbon=紅絲帶\n\
rice@@@a bowl of rice=一碗飯;fried rice=炒飯;rice fields=稻田;grow rice=種稻;brown rice=糙米@不可數\n\
rich@~ in N=富含:vitamins, minerals, history;the ~=有錢人@@get rich=變有錢;a rich source of=…的豐富來源;rich culture=豐富的文化;the rich and the poor=富人與窮人\n\
riches@@@from rags to riches=白手起家;great riches=巨額財富@恆複數\n\
richly@@@richly decorated=裝飾華麗的;richly deserve=非常值得;richly colored=色彩濃豔的\n\
richness@~ of N=…的豐富:the culture\n\
rid@~ N of N=使…擺脫:pests, disease@@get rid of=擺脫、丟掉;be rid of=擺脫了…@三態 rid-rid-rid\n\
riddle@@@solve a riddle=解謎\n\
ride@~ in N=搭乘:a car;~ on N=騎、坐:a train@@give sb. a ride=載某人一程;go for a ride=去兜風;ride a bike=騎腳踏車;ride a horse=騎馬@三態 ride-rode-ridden\n\
rider@@@a motorcycle rider=機車騎士;a horse rider=騎馬的人\n\
ridge@@@a mountain ridge=山脊;along the ridge=沿著山脊\n\
ridicule@~ sb. for N=因…嘲笑某人:his accent@@be ridiculed by=被…嘲笑\n\
ridiculous@@it is ~ to V=做…很荒謬@look ridiculous=看起來很可笑;a ridiculous price=離譜的價格\n\
rifle@~ through N=快速翻找:his bag@@a hunting rifle=獵槍;fire a rifle=開槍\n\
right@~ to N=…的權利:education, privacy, vote;~ about N=關於…正確:him, that;in the ~=有理的;on the ~=在右邊;~ for N=適合:the job@the ~ to V=做…的權利;it is ~ to V=做…是對的@right away=馬上;human rights=人權;all right=好;right now=現在;have the right to V=有權做;the right to vote=投票權;do the right thing=做正確的事;serve sb. right=某人活該\n\
righteous@@@righteous anger=義憤\n\
rigid@@@rigid rules=死板的規定;a rigid schedule=僵化的時間表\n\
rigorous@@@rigorous training=嚴格的訓練;rigorous testing=嚴謹的測試\n\
rim@~ of N=…的邊緣:the cup, the glass@@the Pacific Rim=環太平洋地區\n\
ring@~ up sb.=打電話給某人:me@@ring a bell=聽起來耳熟;the phone rings=電話響;a wedding ring=結婚戒指@三態 ring-rang-rung\n\
rinse@~ off N=沖掉:the soap@@rinse one's mouth=漱口\n\
riot@@@a riot breaks out=爆發暴動;riot police=鎮暴警察\n\
rip@~ N off=撕下；敲竹槓:the cover, tourists;~ N up=撕碎:the letter@@a rip-off=敲竹槓\n\
ripe@~ for N=…的時機成熟:change@@the time is ripe=時機成熟;ripe fruit=成熟的水果\n\
ripen@@@fruit ripens=水果成熟\n\
ripple@~ through N=在…中擴散:the crowd@@a ripple effect=漣漪效應;a ripple of laughter=一陣笑聲\n\
rise@~ in N=…的上升:price, temperature;~ from N=從…升起:the sea;~ by N=上升（多少）:five degrees;~ to N=升到:30°C;on the ~=上升中@@give rise to=引起…;the sun rises=太陽升起;rise to the occasion=臨危不亂;the rise and fall of=…的興衰@不及物；raise 及物；三態 rise-rose-risen\n\
risk@~ of N/Ving=…的風險:cancer, losing money;at ~=有危險;at the ~ of Ving=冒著…的危險:losing his life@~ Ving=冒險做@reduce the risk=降低風險;take a risk=冒險;run the risk of=冒…的風險;risk one's life=冒生命危險@動詞 risk 後面接 Ving\n\
risky@@it is ~ to V=做…很冒險@risky behavior=高風險行為\n\
rite@@@a religious rite=宗教儀式;a rite of passage=成年禮\n\
ritual@@@a religious ritual=宗教儀式;a daily ritual=每天的例行習慣;perform a ritual=舉行儀式\n\
rival@~ for N=爭奪…的對手:the title;~ in N=在…的勁敵:business@@a rival company=競爭公司;rival sb. in N=在…與某人匹敵\n\
rivalry@~ between A and B=A、B 間的競爭:the two teams;~ with N=與…的競爭:his brother\n\
river@on the ~=在河上;by the ~=在河邊;across the ~=過河@@a river bank=河岸;up the river=往上游\n\
road@on the ~=在路上、旅途中;~ to N=通往…的路:success@@cross the road=過馬路;a road accident=車禍;hit the road=上路;a road trip=公路旅行;by road=走公路\n\
roadside@@@a roadside stand=路邊攤;by the roadside=在路邊\n\
roam@~ around N=在…漫遊:the city;~ through N=漫步穿過:the woods@@roam freely=自由漫步\n\
roar@~ with N=…地大吼:laughter, anger@@roar with laughter=放聲大笑\n\
roast@@@roast beef=烤牛肉;roast duck=烤鴨;roast chicken=烤雞;roast coffee beans=烘咖啡豆\n\
rob@~ sb. of N=搶走某人的:his money, his chance\n\
robber@@@a bank robber=銀行搶匪;an armed robber=武裝搶匪;grave robbers=盜墓者\n\
robbery@@@commit a robbery=搶劫;a bank robbery=銀行搶案\n\
robe@@@a bath robe=浴袍;a silk robe=絲袍;long robes=長袍\n\
robot@@@an industrial robot=工業機器人;a robot vacuum=掃地機器人;build a robot=製造機器人\n\
robotic@@@a robotic arm=機械手臂;robotic surgery=機器人手術\n\
robust@@@a robust economy=強健的經濟;in robust health=身體強健\n\
rock@~ N to sleep=搖…入睡:the baby@@a rock formation=岩層;rock the boat=破壞現狀;solid as a rock=堅如磐石;rock music=搖滾樂;rock climbing=攀岩;on the rocks=加冰塊；瀕臨破裂\n\
rocket@@@launch a rocket=發射火箭;rocket science=高深難懂的事;prices rocket=價格飆漲\n\
rocky@@@a rocky road=崎嶇的路;the Rocky Mountains=洛磯山脈;off to a rocky start=開頭不順\n\
rod@@@a fishing rod=釣竿;a lightning rod=避雷針;spare the rod and spoil the child=不打不成器\n\
rogue@@@a charming rogue=迷人的壞蛋;a rogue state=流氓國家\n\
role@~ in N=在…的角色:society, the play;~ of N=…的角色:a parent@@play a role in=在…扮演角色;play an important role in=在…扮演重要角色;a crucial role=關鍵角色;a role model=榜樣;take on a role=承擔角色;leading role=主角;gender roles=性別角色\n\
roll@~ up N=捲起:his sleeves;~ over=翻身;~ out N=推出:a new product;~ down N=搖下；沿…滾下:the window, the hill@@roll call=點名;on a roll=連連獲勝;a roll of=一捲…;roll one's eyes=翻白眼\n\
romance@~ with sb.=與…的戀情:a singer@@a holiday romance=假期戀情;a romance novel=羅曼史小說\n\
romantic@@@a romantic movie=愛情片;a romantic relationship=戀愛關係\n\
roof@on the ~=在屋頂上@@under one roof=同住一個屋簷下;hit the roof=大發雷霆;through the roof=暴漲;a leaky roof=漏水的屋頂\n\
room@~ for N=…的空間:improvement, doubt;~ to V=做…的空間@make ~ for N=騰出空間給…@room for improvement=進步空間;a living room=客廳;take up room=占空間;a waiting room=等候室@「空間」不可數\n\
roomful@~ of N=一屋子的:people\n\
roommate@@@a college roommate=大學室友;share with a roommate=與室友分擔\n\
rooster@@@the Year of the Rooster=雞年;a crowing rooster=啼叫的公雞\n\
root@~ of N=…的根源:the problem;be rooted in N=根植於:tradition@@take root=生根;the root cause=根本原因;square root=平方根;roots and leaves=根和葉\n\
rope@@@jump rope=跳繩;know the ropes=熟悉門路;at the end of one's rope=束手無策;tie a rope=綁繩子\n\
rose@@@a red rose=紅玫瑰;a bed of roses=輕鬆的事;a rose garden=玫瑰園\n\
rot@~ away=爛掉@@rotten eggs=臭雞蛋\n\
rotate@~ around N=繞著…轉:the axis@@rotate crops=輪作\n\
rotation@~ of N=…的自轉、輪流:the Earth;in ~=輪流\n\
rotten@@@a rotten egg=臭雞蛋;feel rotten=覺得很糟\n\
rough@~ on sb.=對某人很難熬:him@@a rough idea=粗略的概念;a rough estimate=粗估;have a rough time=過得很辛苦;rough skin=粗糙的皮膚\n\
roughly@@@roughly speaking=大致說來;roughly equal=大約相等\n\
round@~ of N=一輪…:applause, drinks;all year ~=全年@@a round trip=來回;a round table=圓桌;round the corner=即將來臨\n\
route@~ to N=到…的路線:school;en ~=途中@@a trade route=貿易路線;take a different route=走不同路線;a bus route=公車路線\n\
routine@@@a daily routine=日常作息;a routine check=例行檢查\n\
routinely@@@routinely check=例行檢查;be routinely used=經常被使用\n\
row@~ of N=一排…:trees, seats;in a ~=連續；排成一列@@three days in a row=連續三天;the front row=前排\n\
royal@@@the royal family=皇室;a royal wedding=皇室婚禮;the Royal Palace=皇宮\n\
royalty@@@pay royalties=付版稅;receive royalties=收版稅;be treated like royalty=受到皇室般的待遇\n\
rub@~ N with N=用…擦:a cloth;~ N against N=把…在…上磨蹭:the wall;~ N into N=把…揉進:the skin@@rub one's eyes=揉眼睛\n\
rubber@@@a rubber band=橡皮筋;rubber gloves=橡膠手套;a rubber duck=黃色小鴨\n\
rubbish@@@throw away rubbish=丟垃圾;talk rubbish=胡說@英式用字，不可數；美式 garbage、trash\n\
rudder@@@a ship's rudder=船舵\n\
rude@~ to sb.=對某人無禮:customers@it is ~ to V=做…很沒禮貌;it is ~ of sb. to V=某人做…很無禮@a rude awakening=猛然醒悟\n\
rudely@@@interrupt rudely=無禮地打斷\n\
rudeness@@@apologize for one's rudeness=為無禮道歉\n\
rug@@@pull the rug from under=突然撤回對…的支持;sweep sth. under the rug=掩蓋問題;a Persian rug=波斯地毯\n\
rugged@@@a rugged coastline=崎嶇的海岸;rugged good looks=粗獷的外表;rugged mountains=崎嶇的山脈\n\
ruin@in ~s=成為廢墟@@ruin one's health=毀掉健康;ruin the party=毀了派對;ancient ruins=古代遺跡\n\
rule@~ of N=…的規則:the game;as a ~=通常;against the ~s=違反規定;~ out N=排除:the possibility;~ over N=統治:the country@it is a ~ that S V=…是規定@break the rules=違規;follow the rules=遵守規則;rules and regulations=規章;make it a rule to V=養成做…的習慣;obey the rules=守規矩;a general rule=通則\n\
ruler@~ of N=…的統治者:the country@@a 30-cm ruler=三十公分的尺;a powerful ruler=強大的統治者\n\
rumble@~ of N=…的隆隆聲:thunder@@stomach rumbles=肚子咕嚕叫\n\
rumor@~ about N=關於…的謠言:the star@~ has it that S V=謠傳…@spread rumors=散播謠言\n\
run@~ out of N=用完:money, time;~ into N=碰巧遇到；撞上:an old friend;~ away from N=逃離:home;~ for N=競選:president;~ after N=追趕:the bus;~ over N=輾過:a cat;in the long ~=長遠來看;~ on N=靠…運轉:gas;~ through N=貫穿:the book@@run a machine=操作機器;run a business=經營事業;run a risk=冒險;run a fever=發燒;run late=快遲到;run wild=失控@三態 run-ran-run\n\
runner@@@a long-distance runner=長跑選手;a marathon runner=馬拉松跑者;a front runner=領先者;the runner-up=亞軍\n\
runway@@@an airport runway=機場跑道;a fashion runway=時裝伸展臺\n\
rural@@@rural areas=鄉村地區;rural life=鄉村生活\n\
rush@~ to N=趕去:the hospital, school;~ into N/Ving=倉促做:marriage, buying;in a ~=匆忙@~ to V=趕著做@rush hour=尖峰時刻;rush sb. to the hospital=趕緊送某人去醫院;there is no rush=不急\n\
rust@@@rust away=鏽壞;covered with rust=生滿鏽\n\
rusty@@@a rusty nail=生鏽的釘子;get rusty=生鏽；生疏;a bit rusty=有點生疏\n\
ruthless@@@a ruthless dictator=無情的獨裁者\n\
sack@@@get the sack=被解僱;a sack of rice=一袋米;hit the sack=睡覺;a sleeping sack=睡袋\n\
sacred@~ to N=對…是神聖的:Hindus@@a sacred place=聖地\n\
sacrifice@~ N for N=為…犧牲:his family, his country;at the ~ of N=以犧牲…為代價:health@@make sacrifices=做出犧牲;self-sacrifice=自我犧牲\n\
sad@~ about N=對…難過:the loss, his death@~ to V=很難過做;it is ~ that S V=…很令人難過@feel sad=感到難過;a sad story=悲傷的故事;sad news=壞消息\n\
saddle@~ sb. with N=使某人背負:debt@@in the saddle=掌權;ride without a saddle=不用馬鞍騎\n\
sadly@@@sadly missed=令人懷念的;smile sadly=悲傷地微笑\n\
sadness@@@deep sadness=深深的悲傷;a feeling of sadness=悲傷感\n\
safe@~ from N=安全、免受…:danger, attack;~ for N=對…安全:children, the environment@it is ~ to V=做…很安全;be ~ to V=可以安全地（吃、用）;it is ~ to say that S V=可以肯定地說…@a safe distance=安全距離;safe and sound=安然無恙;better safe than sorry=小心為上;play it safe=求穩;a safe place=安全的地方;be on the safe side=以防萬一\n\
safeguard@~ N against N=保護…免於:our children, harm;~ against N=防範…的措施@@safeguard one's rights=保障權利\n\
safely@@@arrive safely=平安抵達;drive safely=安全駕駛;safely stored=安全存放\n\
safety@~ of N=…的安全:children;for ~=為了安全;in ~=安全地@@food safety=食品安全;road safety=交通安全;safety first=安全第一;a safety belt=安全帶;safety measures=安全措施;ensure safety=確保安全\n\
sage@@@sage advice=明智的建議\n\
sail@~ for N=開船前往:Japan;~ across N=航越:the Atlantic;~ through N=輕鬆通過:the exam@@set sail=啟航\n\
sailboat@@@a small sailboat=小帆船\n\
sailor@@@an experienced sailor=經驗豐富的水手;a sailor suit=水手服\n\
saint@@@Saint Nicholas=聖尼古拉斯;a patron saint=守護神;the patience of a saint=極大的耐心\n\
sake@for the ~ of N=為了…:health, peace;for sb.'s ~=為了某人@@for safety's sake=為了安全起見;for goodness' sake=看在老天份上\n\
salad@@@a fruit salad=水果沙拉;salad dressing=沙拉醬;make a salad=做沙拉\n\
salary@on a … ~=靠…薪水:low@@a monthly salary=月薪;a raise in salary=加薪;earn a high salary=領高薪;starting salary=起薪@薪水高低用 high／low\n\
sale@~ of N=…的販售:ivory, tickets;for ~=待售;on ~=特價、上市@@promote sales=促進銷售;on sale=特價中;a garage sale=車庫拍賣;sales figures=銷售額;increase sales=增加銷售@for sale 待售；on sale 特價\n\
salesman@@@a car salesman=汽車業務員;a door-to-door salesman=挨家挨戶的推銷員\n\
salesperson@@@a good salesperson=優秀的業務員;ask a salesperson=詢問店員\n\
salmon@@@smoked salmon=煙燻鮭魚;wild salmon=野生鮭魚;salmon sushi=鮭魚壽司@單複數同形\n\
salon@@@a hair salon=髮廊;a beauty salon=美容院;a nail salon=美甲店\n\
salt@@@add salt to=在…加鹽;a pinch of salt=一撮鹽;take N with a grain of salt=對…半信半疑;salt and pepper=鹽和胡椒;salt water=鹽水;salt of the earth=善良正直的人\n\
salty@@@salty food=鹹的食物;taste salty=嚐起來鹹;salty water=鹹水\n\
salute@~ to N=向…敬禮:the flag@@salute the flag=向國旗敬禮\n\
salvage@~ N from N=從…搶救出:the wreck, the fire@@salvage one's reputation=挽回名聲;a salvage operation=打撈作業\n\
salvation@@@seek salvation=尋求救贖;the Salvation Army=救世軍\n\
same@the ~ as N=和…一樣:mine, before;at the ~ time=同時；然而;~ to sb.=對某人都一樣:me@@the same thing=同一件事;all the same=仍然;in the same way=同樣地;the same goes for=…也一樣;same here=我也是@same 前面一定加 the\n\
sample@~ of N=…的樣本:blood, his work@@a free sample=免費試用品;a random sample=隨機樣本;take a sample=採樣\n\
sanction@~ against N=對…的制裁:the country@@impose sanctions=實施制裁;lift sanctions=解除制裁;economic sanctions=經濟制裁\n\
sanctuary@@@a wildlife sanctuary=野生動物保護區;take sanctuary in=在…避難\n\
sand@in the ~=在沙中@@bury one's head in the sand=逃避現實;sand and stone=沙石\n\
sandal@@@a pair of sandals=一雙涼鞋;leather sandals=皮涼鞋\n\
sandwich@be ~ed between A and B=被夾在…之間:two buildings@@a ham sandwich=火腿三明治;make a sandwich=做三明治\n\
sanitation@@@poor sanitation=衛生條件差;sanitation workers=清潔隊員;improve sanitation=改善衛生\n\
sarcastic@~ about N=挖苦:my cooking@@a sarcastic remark=挖苦的話\n\
satellite@by ~=透過衛星@@a satellite dish=衛星天線;satellite TV=衛星電視;a weather satellite=氣象衛星;launch a satellite=發射衛星\n\
satire@~ on N=對…的諷刺:politics@@political satire=政治諷刺\n\
satisfaction@~ with N=對…的滿意:his work;to sb.'s ~=令某人滿意;~ from Ving=從…得到的滿足:helping others@@job satisfaction=工作滿足感;a sense of satisfaction=滿足感;customer satisfaction=顧客滿意度\n\
satisfactory@~ to sb.=讓某人滿意:both sides@@a satisfactory answer=令人滿意的答案@satisfactory 指事物令人滿意；satisfied 人感到滿意\n\
satisfied@~ with N=對…滿意:the result, my job@be ~ that S V=滿意…@a satisfied customer=滿意的顧客;feel satisfied=感到滿意@satisfied 指人；satisfying、satisfactory 指事物\n\
satisfy@be satisfied with N=對…滿意:the result, his life;~ sb. with N=用…滿足某人:an answer@be satisfied to V=滿足於做@satisfy one's needs=滿足需求;satisfy one's hunger=充飢;satisfy one's curiosity=滿足好奇心;a satisfied customer=滿意的顧客@人用 satisfied，事物用 satisfying／satisfactory\n\
satisfying@@it is ~ to V=做…很有成就感@a satisfying meal=令人滿足的一餐\n\
saturday@on Saturday=在星期六;on Saturday N=在星期六…:morning, night@@every Saturday=每個星期六;next Saturday=下星期六@next、last、every 前面不加 on\n\
sauce@@@soy sauce=醬油;tomato sauce=番茄醬;chili sauce=辣椒醬;dipping sauce=沾醬\n\
saucer@@@a cup and saucer=杯碟組;a flying saucer=飛碟\n\
sausage@@@grilled sausages=烤香腸;a pork sausage=豬肉香腸\n\
savage@@@a savage attack=凶殘的攻擊\n\
save@~ N from N=把…從…救出:the fire, danger;~ up for N=存錢買:a car;~ on N=節省:electricity;~ N for N=為…保留:later@~ sb. from Ving=救某人免於…;~ sb. N=替某人省…@save one's life=救命;save money=省錢;save time=節省時間;save energy=節能;save one's breath=別白費唇舌;save face=保住面子\n\
savings@~ on N=在…上省下的錢:energy@@a savings account=儲蓄帳戶;life savings=畢生積蓄\n\
savory@@@savory snacks=鹹點\n\
saw@@@a hand saw=手鋸;saw off=鋸掉;a chain saw=鏈鋸@也是 see 的過去式\n\
say@~ N to sb.=對某人說:me;~ about N=說關於:the plan;~ hello to sb.=向某人打招呼:your sister;have a ~ in N=對…有發言權:the decision@~ that S V=說…;it is said that S V=據說…;be said to V=據說…@that is to say=也就是說;needless to say=不用說;say goodbye to=告別…;it goes without saying=不用說@say 不能直接接人；tell 可以\n\
scale@on a large ~=大規模地;on a ~ of 1 to 10=以一到十分來說@@a large-scale project=大型計畫;tip the scales=使情勢傾斜\n\
scan@~ N for N=瀏覽…找出:the page, his name;~ through N=快速看過:the list@@a brain scan=腦部掃描;scan a QR code=掃 QR 碼\n\
scandal@~ over N=關於…的醜聞:bribery@@a political scandal=政治醜聞;cause a scandal=引發醜聞\n\
scanner@@@a brain scanner=腦部掃描儀;a fingerprint scanner=指紋掃描器\n\
scar@~ on N=在…的疤:his face@@leave a scar=留下疤痕;be scarred for life=留下一生的傷痕\n\
scarce@~ in N=在…很稀少:the desert@@scarce resources=稀少的資源;become scarce=變得稀少\n\
scarcely@@~ any N=幾乎沒有…;~ … when S V=一…就…@scarcely ever=幾乎從不@已含否定；放句首要倒裝\n\
scarcity@~ of N=…的缺乏:water, jobs\n\
scare@be scared of N/Ving=害怕:dogs, falling;~ N away=把…嚇走;~ sb. into Ving=嚇得某人…:confessing@be ~d to V=不敢做@scared to death=嚇死了;get scared=害怕起來;a scary movie=恐怖片@人用 scared，事物用 scary\n\
scared@~ of N/Ving=害怕:snakes, flying@~ to V=不敢做@scared to death=嚇死了;get scared=害怕起來@人 scared；事物 scary\n\
scarf@@@a wool scarf=羊毛圍巾;wear a scarf=圍圍巾;knit a scarf=織圍巾@複數 scarves\n\
scarlet@@@scarlet fever=猩紅熱;a scarlet dress=鮮紅洋裝\n\
scary@@it is ~ to V=做…很可怕@a scary movie=恐怖片\n\
scatter@be scattered with N=散落著:toys;be scattered around N=散布在:the room@@scatter seeds=撒種子\n\
scenario@@@the worst-case scenario=最壞的情況\n\
scene@on the ~=在現場;~ of N=…的現場:the crime, the accident;behind the ~s=在幕後@@a crime scene=犯罪現場;make a scene=當眾吵鬧;the opening scene=開場\n\
scenery@@@beautiful scenery=美麗的風景;enjoy the scenery=欣賞風景@不可數；a scene 才可數\n\
scenic@@@a scenic spot=風景區;a scenic route=景觀路線\n\
scent@~ of N=…的香味:roses@@a sweet scent=甜香;pick up the scent=嗅到氣味\n\
schedule@on ~=準時、照進度;ahead of ~=提前;behind ~=落後進度;~ N for N=把…安排在:Monday;~ for N=…的時間表:the trip@be ~d to V=預定要做@a tight schedule=緊湊的行程;a busy schedule=行程滿檔;fit N into one's schedule=排進行程\n\
scheme@~ against sb.=密謀對付某人:the boss@~ to V=密謀做@a color scheme=配色;a pension scheme=退休金方案\n\
scholar@@@a legal scholar=法律學者;scholars believe that=學者認為\n\
scholarship@~ to N=去…讀書的獎學金:Harvard;on a ~=靠獎學金@@win a scholarship=得到獎學金;apply for a scholarship=申請獎學金\n\
scholastic@@@scholastic achievement=學業成就\n\
school@at ~=在學校;after ~=放學後;in ~=就學中@@high school=高中;elementary school=小學;attend school=上學;go to school=上學;drop out of school=輟學;skip school=蹺課;school life=校園生活;quit school=退學@go to school 去上學，不加 the\n\
schoolchildren@@@a group of schoolchildren=一群學童\n\
schoolteacher@@@a retired schoolteacher=退休教師\n\
science@interest in ~=對科學的興趣@@science fiction=科幻;computer science=資訊科學;science and technology=科學與科技;a science fair=科展;social science=社會科學\n\
scientific@@@scientific research=科學研究;scientific evidence=科學證據\n\
scientifically@@@scientifically proven=科學證實的\n\
scientist@@@scientists believe that=科學家認為;a computer scientist=電腦科學家\n\
scissors@@@a pair of scissors=一把剪刀;rock, paper, scissors=剪刀石頭布@恆複數\n\
scoff@~ at N=嘲笑:the idea\n\
scold@~ sb. for N/Ving=因…責罵某人:being late, his mistake@@get scolded=挨罵\n\
scoop@~ of N=一球、一勺…:ice cream;~ up N=舀起、抱起:the sand, the child@@an ice cream scoop=冰淇淋勺;get a scoop=搶到獨家\n\
scooter@by ~=騎機車@@ride a scooter=騎機車;an electric scooter=電動機車\n\
scope@~ of N=…的範圍:the study;~ for N=…的空間:improvement;beyond the ~ of N=超出…的範圍:this book@@broaden the scope=擴大範圍\n\
scorch@@@scorching heat=酷熱;scorch one's shirt=燙焦襯衫\n\
score@~ of N=…的分數、比數:90;~ against N=對…得分:the team;~s of N=許多…:people@@score a goal=進球得分;the final score=最後比分;keep score=記分;get a high score=得高分\n\
scorn@with ~=輕蔑地;~ for N=對…的輕視:his rival@@pour scorn on=嘲笑…\n\
scout@~ for N=尋找:talent@@a Boy Scout=童子軍;a talent scout=星探;scout out=勘查\n\
scramble@~ for N=爭奪:seats;~ up N=爬上:the hill@scramble to V=急忙做@scrambled eggs=炒蛋\n\
scrap@~ of N=一小片…:paper, evidence@@scrap metal=廢鐵;scrap paper=廢紙;scrap a plan=取消計畫\n\
scrape@~ N off N=從…刮掉:the mud, his shoes;~ by on N=靠…勉強度日:a low wage@@scrape one's knee=擦傷膝蓋\n\
scratch@from ~=從零開始@@scratch one's head=抓頭、苦思;scratch the surface=只觸及皮毛\n\
scream@~ at sb.=對某人尖叫:him;~ for N=尖叫求:help;~ in N=…地尖叫:fear, pain\n\
screen@on the ~=在螢幕上;~ N for N=為…篩檢:cancer@@a touch screen=觸控螢幕;screen time=螢幕使用時間;a computer screen=電腦螢幕;the big screen=大銀幕\n\
screw@~ up (N)=搞砸:the exam@@a loose screw=鬆掉的螺絲;screw in=旋緊;turn the screw=施加壓力\n\
screwdriver@@@a flat-head screwdriver=一字螺絲起子\n\
script@@@write a script=寫劇本;a film script=電影劇本;read from a script=照稿唸\n\
scroll@~ down N=向下捲動:the page;~ through N=滑:his phone\n\
scrub@~ N off N=從…刷掉:dirt, the pan@@scrub the floor=刷地板;scrub sth. clean=把…刷乾淨\n\
scrutiny@under ~=受到檢視:the plan came@@public scrutiny=公眾檢視\n\
sculpt@@@ice sculpting=冰雕;sculpt a statue=雕刻雕像\n\
sculptor@@@a famous sculptor=知名雕刻家\n\
sculpture@@@an ice sculpture=冰雕;a stone sculpture=石雕;a sculpture of=…的雕像\n\
sea@at ~=在海上；茫然;by ~=走海路;in the ~=在海裡@@a sea snake=海蛇;sea creatures=海洋生物;sea level=海平面;the deep sea=深海;go to sea=當水手;sea turtles=海龜\n\
seabed@on the ~=在海床上@@lie on the seabed=躺在海床上\n\
seafood@@@fresh seafood=新鮮海鮮;a seafood restaurant=海鮮餐廳;be allergic to seafood=對海鮮過敏@不可數\n\
seagull@@@a flock of seagulls=一群海鷗\n\
seal@~ N with N=用…封住:tape;~ up=封起來@@seal a deal=談成交易;my lips are sealed=我會保密\n\
seam@@@come apart at the seams=瓦解\n\
seaport@@@a busy seaport=繁忙的海港\n\
search@~ for N=尋找:the lost child, information;~ N for N=在…搜尋…:the room, clues;in ~ of N=尋找:food, truth;~ through N=翻找:the drawer@@a search engine=搜尋引擎;job search=求職;search the Internet=上網搜尋@search 地點 for 目標；search for 目標\n\
searchlight@@@a bright searchlight=明亮的探照燈\n\
seashell@@@collect seashells=撿貝殼\n\
seashore@on the ~=在海邊@@walk along the seashore=沿海邊走\n\
season@in ~=當季;out of ~=過季;~ N with N=用…調味:salt;~ for N=…的季節:strawberries@@the dry season=乾季;the rainy season=雨季;typhoon season=颱風季;the peak season=旺季;the holiday season=耶誕新年假期\n\
seasonal@@@seasonal fruit=當季水果;seasonal changes=季節變化\n\
seat@take a ~=坐下;be seated in N=坐在:the front row@@have a seat=請坐;book a seat=訂位;reserve a seat=預約座位;fasten one's seat belt=繫安全帶;a window seat=靠窗座位;be seated=請坐（正式）\n\
seatbelt@@@fasten one's seatbelt=繫安全帶\n\
seawater@in ~=在海水裡@@polluted seawater=受汙染的海水@不可數\n\
seaweed@@@dried seaweed=海苔;edible seaweed=可食用海藻@不可數\n\
second@~ to N=次於:none@@second hand=二手的;in a second=馬上;every second=每一秒;on second thought=再想一想;second to none=首屈一指\n\
secondary@~ to N=次於:safety@@secondary school=中學;secondary education=中等教育;of secondary importance=次要的\n\
secondly@@@firstly ... secondly=第一…第二@放句首，後面加逗號\n\
secret@in ~=祕密地;~ of N=…的祕訣:success;~ to N=…的祕訣:good health;~ from sb.=對某人保密:his parents@@keep a secret=保密;an open secret=公開的祕密;let out a secret=洩密;the secret to success=成功的祕訣\n\
secretary@~ to sb.=某人的秘書:the president@@the Secretary of State=國務卿;the Secretary-General=秘書長\n\
section@~ of N=…的部分:the book, the store@@the sports section=體育版;the non-smoking section=禁菸區\n\
sector@@@the private sector=民營部門;the public sector=公家部門;the service sector=服務業\n\
secular@@@secular society=世俗社會;secular music=世俗音樂\n\
secure@~ from N=免於…的安全:attack;~ against N=防範…:theft@@feel secure=感到安全;a secure job=穩定的工作;secure a seat=弄到座位\n\
securely@@@securely locked=鎖牢的;securely fastened=繫牢的\n\
security@for ~ reasons=為了安全@@a security guard=保全;national security=國家安全;social security=社會保障;job security=工作保障;a sense of security=安全感\n\
sedentary@@@a sedentary lifestyle=久坐的生活方式;a sedentary job=久坐的工作\n\
sediment@@@river sediment=河流沉積物\n\
seduce@~ sb. into N=引誘某人:buying it\n\
see@~ N as N=把…視為:a challenge;~ sb. off=為某人送行;~ to N=負責處理:the details;~ through N=看穿:his lies;~ about N=處理、安排:it@~ sb. V/Ving=看到某人做;~ that S V=明白…;~ to it that S V=務必…@see a film=看電影;see sb. again=再見到某人;as you can see=如你所見;see a doctor=看醫生;long time no see=好久不見;see eye to eye with=與…看法一致;wait and see=靜觀其變;I see=我明白了@三態 see-saw-seen\n\
seed@@@a seed bank=種子銀行;plant seeds=播種;sow the seeds of=種下…的種子;sunflower seeds=葵花子\n\
seek@~ N from N=向…尋求:a doctor;~ out N=找出:the truth;~ after N=追求:fame@~ to V=設法做@seek help=尋求幫助;seek advice=徵求建議;hide-and-seek=捉迷藏;seek one's fortune=闖天下@三態 seek-sought-sought\n\
seeker@@@a job seeker=求職者;an asylum seeker=尋求庇護者;a thrill seeker=追求刺激的人\n\
seem@~ like N=好像是:a good idea;~ to sb.=對某人來說好像:me@~ to V=似乎…;~ adj.=看起來…;it ~s that S V=似乎…;it ~s as if S V=好像…@so it seems=看起來是這樣;seem to be=似乎是…@不用進行式、被動\n\
seemingly@@@seemingly impossible=看似不可能的;seemingly endless=看似無止境的\n\
seesaw@@@play on the seesaw=玩翹翹板\n\
segment@~ of N=…的部分:society, the market@@a market segment=市場區隔\n\
segregate@~ N from N=把…與…隔離@@racially segregated=種族隔離的\n\
seize@~ N from N=從…奪走:him;be seized with N=突然感到:fear;~ on N=抓住:the chance@@seize the opportunity=把握機會;seize the day=把握當下;seize control=奪取控制權\n\
seldom@@~ V=很少…@seldom or never=幾乎從不@已含否定，放句首要倒裝\n\
select@~ N from N=從…挑選:the list, 100 people;~ N as N=選…當:captain;~ N for N=為…挑選:the team@~ sb. to V=選某人做@carefully selected=精心挑選的;a wide selection of=種類齊全的…\n\
selection@~ of N=精選的…:books, food;~ from N=從…的挑選:the menu@@natural selection=天擇;a wide selection of=種類齊全的…;make a selection=做選擇\n\
selective@~ about N=對…挑剔:friends@@selective memory=選擇性記憶\n\
selectively@@@selectively remember=選擇性記得\n\
self@@@self-esteem=自尊;self-image=自我形象;self-confidence=自信;self-control=自制力;one's true self=真正的自己\n\
self-confident@@@a self-confident person=有自信的人\n\
self-consciousness@@@overcome self-consciousness=克服害羞不自在\n\
self-control@@@lose self-control=失控;lack self-control=缺乏自制力\n\
self-defense@in ~=出於自衛@@learn self-defense=學防身術\n\
self-destructive@@@self-destructive behavior=自我毀滅的行為\n\
self-esteem@@@low self-esteem=自尊心低落;build self-esteem=建立自尊;boost one's self-esteem=提升自尊\n\
self-image@@@a positive self-image=正面的自我形象;a poor self-image=不良的自我形象\n\
self-introduction@@@make a self-introduction=做自我介紹\n\
self-respect@@@lose one's self-respect=失去自尊;keep one's self-respect=保有自尊\n\
self-worth@@@a sense of self-worth=自我價值感\n\
selfish@@it is ~ of sb. to V=某人做…很自私@selfish behavior=自私的行為\n\
selfless@@@selfless love=無私的愛\n\
sell@~ for N=以…價格賣:$500;~ N to sb.=賣給某人:customers;~ N in N=在…販售:stores;~ out of N=賣光:tickets;be sold out=賣完了;~ at N=以…價賣:a loss@~ sb. N=賣…給某人@sell well=賣得好;a best-selling book=暢銷書;buy and sell=買賣@三態 sell-sold-sold\n\
seller@@@a best seller=暢銷書;a ticket seller=售票員;a flower seller=賣花的人\n\
semester@@@this semester=這學期;the fall semester=秋季學期\n\
seminar@~ on N=…的研討會:business@@attend a seminar=參加研討會\n\
senate@@@the US Senate=美國參議院\n\
senator@@@a US senator=美國參議員;a former senator=前參議員\n\
send@~ N to sb.=寄、送給某人:my friend;~ sb. to N=送某人到:the hospital;~ for N=派人去請:a doctor;~ out N=發出:invitations;~ off N=寄出:the letter@~ sb. N=寄…給某人@send back=送回;send an email=寄電子郵件;send a message=傳訊息;send for help=求援@三態 send-sent-sent\n\
sender@@@return to sender=退回寄件人\n\
senior@~ to sb.=比某人資深、年長:me@@a senior citizen=年長者;senior high school=高中@比較用 to，不用 than\n\
sensation@~ of N=…的感覺:cold, pain@@cause a sensation=引起轟動;a burning sensation=灼熱感\n\
sensational@@@sensational news=聳動的新聞;a sensational success=轟動的成功\n\
sense@~ of N=…感:humor, direction, responsibility;in a ~=就某種意義來說;in the ~ that=在…意義上@~ that S V=察覺到…;there is no ~ in Ving=做…沒道理@make sense=有道理;common sense=常識;make sense of=理解…;a sense of humor=幽默感;the five senses=五感;a sense of achievement=成就感\n\
senseless@@@senseless violence=無意義的暴力\n\
sensibility@~ to N=對…的感受力:beauty@@@sensibility 感受力；sensitivity 敏感\n\
sensible@@it is ~ to V=做…是明智的@a sensible decision=明智的決定;sensible advice=合理的建議@sensible 明智的；sensitive 敏感的\n\
sensibly@@@eat sensibly=飲食合理;dress sensibly=穿著合宜\n\
sensitive@~ to N=對…敏感:light, criticism, others' feelings;~ about N=對…很在意:her weight@@sensitive skin=敏感肌膚;a sensitive topic=敏感話題@sensitive 敏感的；sensible 明智的\n\
sensitivity@~ to N=對…的敏感:light, others' feelings\n\
sensor@@@a motion sensor=動作感應器;a heat sensor=熱感應器;a sensor light=感應燈\n\
sensory@@@sensory experience=感官經驗;sensory organs=感覺器官\n\
sensual@@@sensual pleasure=感官的愉悅\n\
sentence@~ sb. to N=判某人（刑）:death, five years in prison@@a complete sentence=完整的句子;the death sentence=死刑;a life sentence=無期徒刑;make a sentence=造句\n\
sentiment@@@public sentiment=民意;anti-war sentiment=反戰情緒\n\
sentimental@~ about N=對…多愁善感:the past@@sentimental value=紀念價值\n\
separate@~ from sb.=與某人分居:his wife;~ A from B=把 A 和 B 分開:fact from opinion, the yolk;~ N into N=把…分成:groups;be separated from N=與…分開:his family@@separate rooms=分開的房間;go separate ways=分道揚鑣;keep N separate=把…分開\n\
separately@~ from N=與…分開:the others@@live separately=分開住;sold separately=單獨販售\n\
separation@~ from N=與…分離:his family;~ of A and B=A、B 分離:church and state\n\
september@in September=在9月;on September N=在9月某日:3, 10@@early September=9月初;late September=9月底@有日期用 on，只有月份用 in\n\
sequel@~ to N=…的續集:the film@@make a sequel=拍續集\n\
sequence@in ~=依序;out of ~=次序亂掉;~ of N=一連串…:events@@in chronological sequence=按時間順序\n\
serendipity@by ~=憑意外的好運\n\
serene@@@a serene lake=寧靜的湖;a serene smile=安詳的微笑;calm and serene=平靜安詳\n\
serenity@@@inner serenity=內心平靜\n\
sergeant@@@a police sergeant=警官;a drill sergeant=教育班長\n\
serial@@@a serial number=序號;a serial killer=連環殺手\n\
series@a ~ of N=一連串的…:events, books, tests@@a TV series=電視影集;the World Series=世界大賽@單複數同形；a series of 動詞用單數\n\
serious@~ about N/Ving=對…認真:his job, losing weight;~ with sb.=對某人認真:me@@a serious problem=嚴重的問題;a serious effect=嚴重影響;take N seriously=認真看待…;serious illness=重病;are you serious=你是認真的嗎\n\
seriously@@@take sth. seriously=認真看待;seriously ill=重病;seriously injured=重傷\n\
seriousness@~ of N=…的嚴重性:the problem@@in all seriousness=說真的\n\
sermon@~ on N=關於…的布道:forgiveness@@give a sermon=布道;preach a sermon=講道\n\
servant@@@a public servant=公務員;a civil servant=公務員;a loyal servant=忠僕\n\
serve@~ as N=當作、擔任:a guide, a reminder;~ in N=服役於:the army;~ sb. with N=提供某人:food;~ N to sb.=端給某人:guests@@serve a purpose=有用處;serve a meal=供餐;serve sb. right=某人活該;serve the public=為大眾服務;first come, first served=先到先得\n\
server@@@a computer server=伺服器;a web server=網頁伺服器;the server is down=伺服器當機\n\
service@in ~=服務中、運作中;out of ~=停止服務;at sb.'s ~=隨時為某人效勞;~ to N=對…的貢獻:the community@@community service=社區服務;provide a service=提供服務;the postal service=郵政服務;customer service=顧客服務;public service=公共服務;military service=兵役;a service charge=服務費\n\
serving@~ of N=一份…:rice, vegetables@@per serving=每份;a serving spoon=公匙\n\
sesame@@@sesame oil=麻油;sesame seeds=芝麻\n\
session@@@a training session=訓練課程;in session=開會中;a question-and-answer session=問答時間\n\
set@~ up N=設立、架設:a company, a tent;~ N on N=把…設在、放在:the table;~ off N=引爆、引發:fireworks;~ of N=一組…:keys, rules;~ out for N=出發前往:the mountain;~ off for N=出發前往:Taipei;~ aside N=撥出:time, money;be set in N=（故事）背景在:London;~ back N=使延誤:the project@~ out to V=著手做;~ about Ving=著手做@set an example=樹立榜樣;set a goal=設定目標;set a record=創紀錄;set the table=擺餐具;set sail=啟航;set free=釋放;set foot in=踏入…@三態 set-set-set\n\
setback@~ to N=對…的挫折:the plan;~ in N=在…的挫折:his career@@suffer a setback=遭遇挫折\n\
setting@in a … ~=在…環境中:natural;~ for N=…的背景、場所:the story, learning@@the setting of the story=故事背景\n\
settle@~ on N=決定:a date;~ in N=定居於:Taiwan;~ down=安定下來、平靜;~ for N=將就、勉強接受:less;~ into N=適應:the new job@@settle a dispute=解決爭端;settle the bill=付清帳單;settle an argument=平息爭論\n\
settlement@~ of N=…的解決:the dispute;~ with N=與…的和解:the company@@reach a settlement=達成和解\n\
settler@@@early settlers=早期移民;Dutch settlers=荷蘭移民;the first settlers=最早的移居者\n\
sever@~ N from N=把…從…切斷@@sever ties=斷絕關係\n\
several@~ of N=…中的幾個:them, the students@@several years ago=幾年前;several times=幾次@接可數複數，不加 of 直接接名詞\n\
severe@~ on sb.=對某人嚴厲:his children;~ with sb.=對某人嚴格:students@@severe pain=劇痛;severe damage=嚴重損害;a severe punishment=嚴厲的處罰;severe weather=惡劣天氣\n\
severely@@@severely injured=重傷;severely damaged=嚴重受損;punish severely=嚴懲\n\
severity@~ of N=…的嚴重性:the problem, the injury\n\
sew@~ N on N=把…縫到:a button, the shirt;~ up N=縫合:the hole@@a sewing machine=縫紉機@三態 sew-sewed-sewn\n\
sewage@@@raw sewage=未處理的汙水;a sewage plant=汙水處理廠@不可數\n\
sewer@in the ~=在下水道@@a sewer system=下水道系統\n\
sex@@@the opposite sex=異性;sex education=性教育;sex discrimination=性別歧視\n\
sexual@@@sexual harassment=性騷擾;sexual equality=性別平等;sexual orientation=性傾向;sexual abuse=性虐待\n\
sexuality@@@human sexuality=人類的性\n\
sexy@@@look sexy=看起來性感;a sexy voice=性感的聲音\n\
shabby@@@shabby clothes=破舊的衣服\n\
shade@in the ~=在陰涼處;~ of N=…的色調:blue@@provide shade=遮蔭;shades of meaning=意義上的細微差別\n\
shadow@in the ~ of N=在…的陰影下:his brother@@cast a shadow on=給…蒙上陰影\n\
shadowy@@@a shadowy figure=模糊的人影\n\
shady@@@a shady tree=遮蔭的樹;a shady deal=可疑的交易;a shady spot=陰涼處\n\
shake@~ hands with sb.=與某人握手:him;~ with N=因…發抖:fear, cold;~ off N=擺脫:a cold@@shake one's head=搖頭;be shaken by=受…震驚;shake hands=握手@三態 shake-shook-shaken\n\
shall@@Shall we V?=我們…好嗎@@提議用；美式少用於未來式\n\
shallow@@@shallow water=淺水;a shallow person=膚淺的人@反義字 deep\n\
shame@~ on you=你真可恥;in ~=羞愧地;to one's ~=令某人羞愧的是@it is a ~ that S V=…真可惜@what a shame=真可惜;feel shame=感到羞愧;bring shame on=使…蒙羞\n\
shameful@@it is ~ that S V=…很可恥@shameful behavior=可恥的行為@shameful 指事情可恥；ashamed 指人感到羞愧\n\
shampoo@@@shampoo one's hair=洗頭髮;a bottle of shampoo=一瓶洗髮精\n\
shape@in ~=身材好、健康;out of ~=身材走樣;in the ~ of N=以…的形狀:a heart;~ N into N=把…塑成:a ball@@get in shape=健身塑身;take shape=成形;stay in shape=維持身材;shape one's character=塑造品格;in bad shape=狀況差\n\
share@~ of N=…的一份:the profit;be ~d by N=為…所共有:all cultures;~ N with sb.=與某人分享、共用:friends, my sister;~ in N=分擔、分享:the work@@share a room=共用房間;share the same interest=有共同興趣;share one's feelings=分享感受;have one's share of=有過不少…;market share=市占率\n\
shareholder@@@a major shareholder=大股東;a shareholders' meeting=股東大會\n\
shark@@@a great white shark=大白鯊;shark fin soup=魚翅湯;a loan shark=高利貸業者;a shark attack=鯊魚攻擊\n\
sharp@~ with sb.=對某人嚴厲:him@@a sharp increase=急遽增加;a sharp knife=鋒利的刀;at six o'clock sharp=六點整;a sharp tongue=說話尖酸;sharp contrast=強烈對比\n\
sharpen@@@sharpen a pencil=削鉛筆;sharpen one's skills=磨練技巧\n\
sharply@@@rise sharply=急遽上升;fall sharply=驟降;sharply criticize=嚴厲批評\n\
shatter@~ into N=碎成:pieces@@shatter sb.'s dream=粉碎某人的夢;shatter a record=大破紀錄\n\
shave@~ off N=剃掉:his beard@@have a shave=刮鬍子\n\
shaver@@@an electric shaver=電動刮鬍刀\n\
shawl@@@wear a shawl=披披肩\n\
shed@~ N on N=使…更明朗:light@@shed tears=流淚;shed light on=使…更清楚;shed leaves=落葉;shed weight=減重@三態 shed-shed-shed\n\
sheep@@@a black sheep=害群之馬;a flock of sheep=一群羊;count sheep=數羊@單複數同形\n\
sheer@@@sheer luck=純粹運氣;the sheer size of=…的巨大;by sheer force=純靠蠻力\n\
sheet@~ of N=一張…:paper@@change the sheets=換床單;a blank sheet=白紙;an answer sheet=答案卡\n\
shelf@on the ~=在架上@@a shelf life=保存期限;a bookshelf=書架;stock shelves=上架\n\
shell@~ out N=掏錢付:$100@@come out of one's shell=不再害羞;an egg shell=蛋殼;a sea shell=貝殼\n\
shelter@~ for N=…的收容所:the homeless;~ from N=躲避…的地方:the rain, the storm@@take shelter=避難;seek shelter=尋求庇護;food, clothing and shelter=食衣住;an animal shelter=動物收容所\n\
shepherd@~ sb. into N=引導某人進:the room@@a German shepherd=德國狼犬;a shepherd boy=牧童\n\
sheriff@@@the county sheriff=郡警長;a deputy sheriff=副警長\n\
shield@~ N from N=保護…不受:the sun, danger;~ against N=抵禦…的屏障:disease\n\
shift@~ from A to B=從 A 轉移到 B:work, play;~ in N=…的轉變:attitude;on the night ~=上夜班@@shift one's attention to=把注意力轉到…;work the night shift=上夜班;shift the blame=推卸責任\n\
shine@~ on N=照在:the sea;~ N on N=把…照向:the wall;~ in N=在…很出色:sports;~ through N=透過…照進來:the window@@rise and shine=起床囉;the sun shines=陽光普照;a shining example=好榜樣@照耀 shine-shone-shone\n\
shiny@@@shiny hair=有光澤的頭髮;shiny black shoes=發亮的黑鞋;brand new and shiny=嶄新發亮\n\
ship@by ~=坐船;on a ~=在船上;~ N to N=把…運送到:the US@@abandon ship=棄船;free shipping=免運費\n\
shipment@~ of N=一批…:goods, medicine@@receive a shipment=收到一批貨;ready for shipment=準備出貨\n\
shirt@@@a cotton shirt=棉質襯衫;iron a shirt=燙襯衫;a T-shirt=T 恤\n\
shiver@~ with N=因…發抖:cold, fear@@send shivers down one's spine=令人背脊發涼\n\
shock@be shocked by N=被…震驚:the news;be shocked at N=對…震驚:the price;in ~=震驚中;~ to N=對…的打擊:the family@be ~ed to V=很震驚地…;be ~ed that S V=震驚…@culture shock=文化衝擊;come as a shock=令人震驚;an electric shock=觸電;get over the shock=平復驚嚇\n\
shocked@~ at/by N=對…感到震驚:the news@~ to V=震驚地做\n\
shocking@@@shocking news=令人震驚的消息\n\
shockingly@@@shockingly bad=糟得驚人的\n\
shoe@@@a pair of shoes=一雙鞋;put on one's shoes=穿鞋;take off one's shoes=脫鞋;in one's shoes=設身處地;running shoes=跑鞋\n\
shoot@~ at N=朝…射擊:the bird;~ for N=爭取:the top;~ N with N=用…射:a gun@@shoot a film=拍電影;shoot a basket=投籃;shoot sb. dead=射殺某人;a shooting star=流星@三態 shoot-shot-shot\n\
shop@~ for N=購買:clothes, food;~ around=貨比三家@@go shopping=去購物;window shopping=逛街（不買）;online shopping=網路購物;do the shopping=採購;a coffee shop=咖啡店\n\
shopkeeper@@@a local shopkeeper=當地店主\n\
shopper@@@a mystery shopper=神祕客;a smart shopper=精明的購物者;online shoppers=網購族;holiday shoppers=假期購物人潮\n\
shore@on ~=在岸上;off the ~ of N=在…外海:Taiwan\n\
short@~ of N=缺乏:money, time, breath;~ for N=…的簡稱:Robert;for ~=簡稱;in ~=簡言之@@a short period of time=一小段時間;short-term=短期的;run short of=快用完…;be short of breath=喘不過氣;fall short of=未達到…;cut short=縮短、中斷;in a short time=短時間內;take a short cut=抄捷徑\n\
shortage@~ of N=…的短缺:water, food, labor@@a water shortage=缺水;a labor shortage=缺工;face a shortage=面臨短缺\n\
shortcoming@@@overcome one's shortcomings=克服缺點\n\
shortcut@~ to N=…的捷徑:success, the station@@take a shortcut=抄近路\n\
shorten@~ N to N=把…縮短成:it, ten pages@@shorten the distance=縮短距離\n\
shortly@~ after N=…之後不久:lunch, he left;~ before N=…前不久:dawn\n\
shorts@@@a pair of shorts=一條短褲;wear shorts=穿短褲@恆複數\n\
shortsighted@@@a shortsighted policy=短視的政策;be shortsighted=目光短淺；近視\n\
shot@@@take a shot=試試看、拍照;get a flu shot=打流感疫苗;have a shot at=嘗試…;like a shot=飛快地\n\
should@@~ V=應該@should have V-pp=早該…（卻沒做）;should not have V-pp=當初不該\n\
shoulder@@@shrug one's shoulders=聳肩;a shoulder to cry on=可以依靠的人;give sb. the cold shoulder=冷落某人;shoulder a responsibility=承擔責任\n\
shout@~ at sb.=對某人大吼（生氣）:the kids;~ to sb.=對某人喊:me;~ for N=大喊要:help@@shout out=大聲喊出\n\
shove@~ N into N=把…塞進:his pocket@@push and shove=推擠;give sb. a shove=推某人一把\n\
shovel@@@a snow shovel=雪鏟;shovel snow=鏟雪\n\
show@~ N to sb.=給某人看:me;~ off N=炫耀:his new car;~ up=出現;~ sb. around N=帶某人參觀:the school;on ~=展出中@~ that S V=顯示…;~ sb. how to V=示範給某人看如何…;~ sb. N=給某人看…@show respect for=對…表示尊敬;a cooking show=料理節目;show the importance of=顯示…的重要;studies show that=研究顯示…;a TV show=電視節目;show interest in=對…感興趣;show signs of=有…的跡象@三態 show-showed-shown\n\
showcase@@@showcase one's talent=展現才華;a showcase for=展示…的平臺\n\
shower@~ sb. with N=大量給某人:gifts, praise@@take a shower=淋浴;a heavy shower=大陣雨;a baby shower=準媽媽派對;a meteor shower=流星雨\n\
shred@~ of N=一點點…:evidence@@tear to shreds=撕成碎片\n\
shriek@~ with N=…地尖叫:laughter, fear@@let out a shriek=發出尖叫\n\
shrill@@@a shrill voice=尖銳的聲音\n\
shrimp@@@fried shrimp=炸蝦\n\
shrine@@@a Shinto shrine=神社;a shrine to=供奉…的神社\n\
shrink@~ from N/Ving=退縮、不敢:danger, speaking@@shrink in the wash=洗了縮水;a shrinking population=減少的人口@三態 shrink-shrank-shrunk\n\
shrinkage@~ in/of N=…的縮小:size, the market@@brain shrinkage=腦部萎縮\n\
shrub@@@a flowering shrub=開花灌木;plant shrubs=種灌木\n\
shrug@~ off N=不當一回事:the criticism@@shrug one's shoulders=聳肩\n\
shuffle@@@shuffle the cards=洗牌;shuffle one's feet=拖著腳走\n\
shut@~ down N=關閉:the factory;~ up=閉嘴;~ N out=把…關在外面:the noise@@shut the door=關門@三態 shut-shut-shut\n\
shutter@@@close the shutters=關上百葉窗;shutter speed=快門速度;press the shutter=按快門\n\
shuttle@~ between A and B=往返於:the airport and the city@@the space shuttle=太空梭;a shuttle bus=接駁車\n\
shy@~ with sb.=對某人害羞:strangers;~ about Ving=不好意思做:asking;~ away from N=迴避:challenges@too ~ to V=害羞得不敢做@a shy smile=害羞的微笑\n\
shyness@@@overcome one's shyness=克服害羞\n\
sibling@@@sibling rivalry=手足競爭;an older sibling=兄姊;a younger sibling=弟妹\n\
sick@~ of N/Ving=厭倦:waiting, his excuses;~ with N=因…生病:the flu;~ from N=因…不舒服:the food@@get sick=生病;be sick and tired of=受夠了…;take sick leave=請病假;the sick=病人;feel sick=想吐、不舒服;seasick=暈船的\n\
sicken@@@sicken people=使人生病;a sickening smell=令人作嘔的氣味\n\
sickness@@@motion sickness=動暈症;morning sickness=害喜;in sickness and in health=無論健康或疾病;altitude sickness=高山症\n\
side@by the ~ of N=在…旁邊:the road;~ by ~=肩並肩;on the other ~ of N=在…的另一邊:the street;~ with sb.=支持某人:his mother;on sb.'s ~=站在某人這邊@@side effects=副作用;take sides=選邊站;look on the bright side=往好處想;the other side of the coin=事情的另一面\n\
sideline@on the ~s=在場邊、旁觀@@a sideline business=副業\n\
sidewalk@on the ~=在人行道上@@a sidewalk cafe=露天咖啡座\n\
sideways@@@move sideways=側著移動;look sideways=斜眼看\n\
siege@under ~=被包圍:the city is\n\
sigh@~ with N=因…嘆氣:relief;a ~ of N=…的嘆息:relief@@let out a sigh=嘆氣;heave a sigh=嘆一口氣\n\
sight@at the ~ of N=一看到:blood, the snake;in ~=看得見;out of ~=看不見;at first ~=乍看之下、一見;catch ~ of N=看見:him;~ of N=…的景象:the mountains@@lose sight of=看不見、忘了…;love at first sight=一見鍾情;lose one's sight=失明;out of sight, out of mind=眼不見，心不念;tourist sights=觀光景點\n\
sightseeing@@@go sightseeing=去觀光;a sightseeing tour=觀光行程;a sightseeing bus=觀光巴士\n\
sign@~ of N=…的跡象、標誌:rain, aging;~ in=簽到、登入;~ up for N=報名:a course, the contest@~ that S V=…的跡象;~ to V=簽約做@a traffic sign=交通號誌;sign a contract=簽約;show signs of=顯示…的跡象;sign one's name=簽名;sign language=手語;a warning sign=警訊;a good sign=好兆頭\n\
signal@~ to sb.=向某人示意:the driver@~ sb. to V=示意某人做@a traffic signal=交通號誌;a warning signal=警訊;send a signal=發出訊號\n\
signature@@@sign one's signature=簽名;a signature dish=招牌菜\n\
significance@~ of N=…的意義、重要性:the event;of great ~=非常重要;~ to N=對…的意義:me@@historical significance=歷史意義;cultural significance=文化意義\n\
significant@~ to N=對…有意義:me;~ for N=對…重要:the future@it is ~ that S V=…意義重大@a significant change=重大改變;a significant difference=顯著差異;play a significant role in=在…扮演重要角色\n\
significantly@@@significantly increase=顯著增加;significantly different=顯著不同;significantly reduce=顯著減少\n\
signify@@signify that S V=表示…@signify a change=意味著改變\n\
silence@in ~=沉默地@@keep silence=保持安靜;break the silence=打破沉默;a moment of silence=默哀;silence is golden=沉默是金\n\
silent@~ about N=對…保持沉默:the matter;~ on N=對…未表態:the issue@@remain silent=保持沉默;keep silent=保持安靜;fall silent=安靜下來;a silent film=默片\n\
silently@@@pray silently=默禱;sit silently=靜靜坐著\n\
silk@@@the Silk Road=絲路;as smooth as silk=光滑如絲;a silk dress=絲質洋裝;silk worms=蠶\n\
silky@@@silky hair=柔順的頭髮\n\
silly@it is ~ of sb. to V=某人做…真傻@@a silly mistake=愚蠢的錯誤;look silly=看起來很蠢;a silly question=傻問題\n\
silver@@@a silver medal=銀牌;every cloud has a silver lining=黑暗中總有光明;born with a silver spoon in one's mouth=含著金湯匙出生;silver jewelry=銀飾\n\
similar@~ to N=與…相似:mine, his brother;~ in N=在…上相似:size, color@@look similar=看起來相似;in a similar way=以類似的方式;similar interests=相似的興趣\n\
similarity@~ between A and B=A 與 B 的相似處;~ to N=與…的相似:his father;~ in N=在…上的相似:color@@bear a similarity to=和…相像\n\
similarly@@@similarly priced=價格相近的;similarly dressed=穿著相似@句首用來連接相似的情況，後面加逗號\n\
simple@@it is ~ to V=做…很簡單@keep it simple=保持簡單;a simple solution=簡單的解決辦法;simple living=簡單生活;as simple as that=就這麼簡單\n\
simplicity@@@for simplicity=為求簡單;the simplicity of=…的簡單\n\
simplify@@@simplify the process=簡化流程;simplify matters=使事情簡單\n\
simply@@~ because S V=只是因為…@to put it simply=簡單來說;simply put=簡單來說\n\
simultaneous@~ with N=與…同時:the event@@simultaneous interpretation=同步口譯\n\
simultaneously@@@happen simultaneously=同時發生\n\
sin@~ against N=違背…的罪:God@@commit a sin=犯罪（宗教、道德）\n\
since@~ N=自從:2010, then;ever ~=從那時起@~ S V=自從；既然@it has been years since=自從…已經好幾年;since childhood=從小@「自從」主要子句用完成式\n\
sincere@~ in N/Ving=真誠地…:his efforts@@a sincere apology=誠摯的道歉;sincere thanks=由衷的感謝\n\
sincerely@@@Sincerely yours=敬上（信末）;sincerely hope=衷心希望;sincerely apologize=誠摯道歉\n\
sincerity@@@in all sincerity=非常誠懇地;show sincerity=展現誠意\n\
sing@~ to sb.=唱給某人聽:the baby;~ along with N=跟著…唱:the radio@@sing a song=唱歌;sing sb.'s praises=讚揚某人;sing in a choir=在合唱團唱歌@三態 sing-sang-sung\n\
singer@@@a pop singer=流行歌手;a folk singer=民謠歌手;an opera singer=歌劇演唱家\n\
single@~ out N=單獨挑出:him@@every single day=每一天;a single parent=單親;a single room=單人房;not a single=一個…也沒有;stay single=保持單身\n\
singular@@@a singular noun=單數名詞\n\
sinister@@@a sinister smile=陰險的笑\n\
sink@~ into N=沉入；陷入:the sea, a deep sleep;~ in=（事情）被理解@@sink or swim=成敗全靠自己;sinking ship=沉船@三態 sink-sank-sunk\n\
sip@~ at N=小口喝:his tea@@take a sip of=喝一小口…;sip coffee=啜飲咖啡\n\
sir@@@Dear Sir or Madam=敬啟者;Yes, sir.=是的，先生\n\
sister@@@an elder sister=姊姊;a younger sister=妹妹;a sister city=姊妹市;twin sisters=雙胞胎姊妹\n\
sit@~ on N=坐在（椅面）:the sofa;~ down=坐下;~ by N=坐在…旁邊:the window;~ in N=坐在（有扶手的椅子）:an armchair;~ at N=坐在…前:the table;~ up=坐直；熬夜@~ Ving=坐著做@sit back=靠著坐、袖手旁觀;sit still=坐著別動;babysit=當保母;sit for an exam=應考;sit in on=旁聽…@三態 sit-sat-sat\n\
site@on ~=在現場;~ of N=…的地點:the battle@@a construction site=工地;a tourist site=觀光景點;a historic site=古蹟;a camping site=營地\n\
situate@be ~d in/on N=位於:the city center, the coast@@be ideally situated=地理位置絕佳\n\
situated@~ in/on N=位於:the city center, the coast@@conveniently situated=地點方便的\n\
situation@in a … ~=在…情況中@@a difficult situation=困境;deal with a situation=處理情況;an emergency situation=緊急情況;improve the situation=改善情況\n\
sizable@@@a sizable amount of=相當大量的\n\
size@in ~=尺寸上;~ of N=…的大小:the room, a ball@@try N on for size=試穿;the same size=一樣大;a wide range of sizes=尺寸齊全;one size fits all=一體適用\n\
skate@~ on thin ice=如履薄冰@@go skating=去溜冰\n\
skeleton@@@a human skeleton=人體骨骼;a skeleton in the closet=不可告人的祕密;a skeleton staff=最低限度人力\n\
skeptical@~ about N=對…懷疑:the plan;~ of N=懷疑:his claim@@remain skeptical=仍抱懷疑\n\
sketch@~ of N=…的草圖:the house;~ out N=概述:a plan@@make a sketch=畫素描\n\
sketchbook@@@carry a sketchbook=帶著素描本\n\
ski@@@go skiing=去滑雪;a ski resort=滑雪勝地;a pair of skis=一副滑雪板;ski jumping=跳臺滑雪\n\
skill@~ in N/Ving=…的技能:painting;~ at N/Ving=在…的技巧:chess@@social skills=社交技巧;learn a skill=學技能;require skill=需要技巧;communication skills=溝通能力;develop a skill=培養技能;basic skills=基本技能;language skills=語言能力\n\
skilled@~ at N/Ving=擅長:cooking, tennis;~ in N/Ving=熟練於:the use of tools@@a skilled worker=熟練工人;highly skilled=技術高超的\n\
skillful@~ at N/Ving=擅長:cooking;~ with N=善於運用:his hands@@a skillful player=技術高超的選手\n\
skillfully@@@skillfully avoid=巧妙避開\n\
skim@~ through N=略讀:the report;~ N off N=從…撈掉:the fat, the soup@@skim milk=脫脂牛奶\n\
skin@~ of N=…的皮:a banana@@sensitive skin=敏感肌;skin color=膚色;dry skin=乾燥肌膚;beauty is only skin deep=外表美只是表面;jump out of one's skin=嚇一大跳\n\
skinny@@@skinny jeans=緊身牛仔褲\n\
skip@~ over N=略過:the details@skip Ving=略過不做@skip breakfast=不吃早餐;skip class=翹課;skip a meal=少吃一餐\n\
skirt@@@a short skirt=短裙;a long skirt=長裙;wear a skirt=穿裙子\n\
skull@@@skull and crossbones=骷髏頭標誌;a fractured skull=頭骨骨折\n\
sky@in the ~=在天空中@@the sky's the limit=無限可能;a clear sky=晴朗的天空;the night sky=夜空;blue sky=藍天\n\
skyrocket@@@prices skyrocket=價格暴漲;skyrocketing costs=飛漲的成本\n\
skyscraper@@@a glass skyscraper=玻璃摩天樓;build a skyscraper=蓋摩天大樓\n\
slam@~ N on N=把…重重放在:the book, the desk;~ into N=猛撞上:the wall@@slam the door=用力甩門\n\
slang@@@a slang word=俚語;teenage slang=青少年用語@不可數\n\
slant@@@a slanting roof=斜屋頂;slant to the left=向左傾斜\n\
slap@~ sb. in the face=打某人耳光@@a slap in the face=打臉、侮辱;a slap on the wrist=輕罰\n\
slash@~ N by N=把…大砍:prices, 30 percent\n\
slaughter@@@slaughter animals=屠宰動物\n\
slave@~ to N=…的奴隸:money, fashion\n\
slavery@@@abolish slavery=廢除奴隸制度;be sold into slavery=被賣為奴\n\
slay@@@slay a dragon=屠龍;be slain in=在…中遇害@三態 slay-slew-slain\n\
sleep@~ in=睡過頭、賴床;in one's ~=在睡夢中;~ through N=在…中熟睡:the storm;~ on N=考慮一晚:it@@go to sleep=入睡;get enough sleep=睡眠充足;fall asleep=睡著;lack of sleep=睡眠不足;lose sleep over=為…失眠;sleep like a log=睡得很熟;sleep habits=睡眠習慣@三態 sleep-slept-slept\n\
sleepiness@@@daytime sleepiness=白天嗜睡\n\
sleepy@@@feel sleepy=想睡;make sb. sleepy=使人想睡\n\
sleeve@@@roll up one's sleeves=捲起袖子;have sth. up one's sleeve=暗藏對策;short sleeves=短袖\n\
slender@@@a slender figure=苗條的身材@slender、slim 是好看的瘦；skinny 皮包骨\n\
slice@a ~ of N=一片:bread, pizza@slice N into pieces=把…切成片\n\
slide@~ into N=滑進；漸漸陷入:the pool, debt@@a slide show=投影片播放;let sth. slide=聽任不管@三態 slide-slid-slid\n\
slight@@@a slight difference=細微差異;a slight fever=輕微發燒;not in the slightest=一點也不\n\
slightly@@@slightly different=稍微不同;slightly injured=輕傷;slightly more=稍多\n\
slim@@@a slim chance=機會渺茫;stay slim=保持苗條;slim down=瘦下來\n\
sling@@@have one's arm in a sling=手臂吊著繃帶\n\
slip@~ on N=在…滑倒:the ice, a banana peel;~ out of N=溜出:the room;~ into N=溜進；套上:the room@@slip one's mind=忘記;a slip of the tongue=口誤;let slip=說溜嘴\n\
slipper@@@a pair of slippers=一雙拖鞋;glass slippers=玻璃鞋\n\
slippery@@@a slippery road=濕滑的路;a slippery slope=滑坡（越來越糟）\n\
slogan@@@a campaign slogan=競選口號\n\
slope@~ down to N=向下傾斜到:the river@@a steep slope=陡坡\n\
sloppy@@@sloppy work=草率的工作\n\
slot@~ into N=插入、排進:the machine@@a time slot=時段;a slot machine=吃角子老虎機;a coin slot=投幣孔\n\
slow@~ down=減速、慢下來;~ in Ving=…很慢:learning@be ~ to V=…很慢@slow and steady wins the race=穩扎穩打;in slow motion=慢動作;a slow learner=學得慢的人;slow growth=成長緩慢\n\
slowly@@@slowly but surely=緩慢但穩定地;speak slowly=慢慢說;move slowly=緩慢移動\n\
slum@@@slum areas=貧民窟;live in the slums=住在貧民窟;slum clearance=拆除貧民窟\n\
slump@~ in N=…的暴跌:sales, prices@@an economic slump=經濟衰退;slump into a chair=癱坐在椅子上;a slump in demand=需求驟減\n\
sly@on the ~=偷偷地@@a sly smile=狡猾的笑\n\
small@@@a small town=小鎮;a small piece of=一小塊…;a small amount of=少量的…;a small number of=少數的…;small talk=閒聊;on a small scale=小規模地;feel small=覺得自己渺小;a small business=小型企業\n\
smallpox@@@smallpox vaccine=天花疫苗\n\
smart@@@a smart phone=智慧型手機;a smart choice=聰明的選擇;a smart move=明智之舉;street smart=懂得生存之道\n\
smartphone@@@smartphone users=智慧型手機使用者;smartphone addiction=手機成癮\n\
smash@~ into N=猛撞上:a tree;~ N to pieces=把…砸碎:the vase@@a smash hit=轟動的作品\n\
smattering@a ~ of N=一點點…:French, English\n\
smear@~ N with N=用…塗抹:his face, mud@@a smear campaign=抹黑活動\n\
smell@~ of N=有…的氣味:smoke, garlic;~ like N=聞起來像:roses;~ N=聞到:something burning@~ adj.=聞起來…@smell good=聞起來很香;sense of smell=嗅覺;a strong smell=強烈的氣味@當連綴動詞接形容詞\n\
smelly@@@smelly feet=臭腳;smelly socks=臭襪子\n\
smile@~ at sb.=對某人微笑:the baby;with a ~=帶著微笑;~ on sb.=眷顧某人:her@@put on a smile=露出微笑;bring a smile to=使…露出笑容;force a smile=強顏歡笑;a warm smile=溫暖的微笑\n\
smog@@@heavy smog=濃霧霾;smog-filled=充滿霧霾的;photochemical smog=光化學煙霧\n\
smoke@~ from N=來自…的煙:the fire@stop smoking=戒菸@cigarette smoke=香菸的煙;quit smoking=戒菸;go up in smoke=化為泡影;secondhand smoke=二手菸;there is no smoke without fire=無風不起浪;a heavy smoker=老菸槍\n\
smoker@@@a heavy smoker=老菸槍;a non-smoker=不抽菸的人\n\
smooth@@@go smoothly=順利進行;smooth skin=光滑的皮膚;a smooth transition=順利過渡;a smooth surface=光滑的表面\n\
smoothly@@@go smoothly=順利進行;run smoothly=運作順暢\n\
smother@~ N in/with N=用…蓋滿:pancakes, syrup@@smother a fire=悶熄火\n\
smuggle@~ N into N=把…走私進:the country;~ N out of N=把…偷運出:prison\n\
smuggler@@@a drug smuggler=毒販;human smugglers=人蛇\n\
snack@~ on N=拿…當零食:chips@@a midnight snack=宵夜;have a snack=吃點心;healthy snacks=健康零食\n\
snail@@@at a snail's pace=慢吞吞地;snail mail=傳統郵件\n\
snake@@@a sea snake=海蛇;a poisonous snake=毒蛇;a snake bite=蛇咬\n\
snap@~ at sb.=對某人厲聲說:me;~ out of N=從…振作:it@@snap one's fingers=彈手指\n\
snatch@~ N from N=從…搶走:a bag, her;~ at N=想抓住:the rope@@snatch victory=奪得勝利\n\
sneak@~ into N=偷溜進:the theater;~ out of N=溜出:the house;~ up on sb.=悄悄靠近:him@@take a sneak peek=先睹為快\n\
sneaker@@@a pair of sneakers=一雙運動鞋;wear sneakers=穿運動鞋\n\
sneaky@@@a sneaky trick=卑鄙的伎倆;a sneaky feeling=隱約的感覺\n\
sneeze@@@cough and sneeze=咳嗽打噴嚏;not to be sneezed at=不可小看\n\
sniff@~ at N=聞；對…嗤之以鼻:the food;~ N out=嗅出:drugs\n\
snooze@@@the snooze button=貪睡按鈕;have a snooze=小睡片刻\n\
snore@@@snore loudly=大聲打鼾;stop snoring=停止打鼾\n\
snort@~ at N=對…嗤之以鼻:the idea@@snort with laughter=噗哧一笑\n\
snow@in the ~=在雪中@it is ~ing=正在下雪@heavy snow=大雪;snow-covered=被雪覆蓋的;a snowstorm=暴風雪;as white as snow=雪白\n\
snowstorm@in a ~=在暴風雪中@@a heavy snowstorm=大暴風雪\n\
snowy@@@a snowy mountain=雪山;a snowy day=下雪天;a snowy owl=雪鴞\n\
so@@~ adj. that S V=如此…以致於;~ that S V=以便;so ... as to V=如此…以致@so far=到目前為止;and so on=等等;or so=大約;if so=若是如此;so long as=只要;so does he=他也是\n\
soak@~ N in N=把…浸泡在:water;~ up N=吸收、享受:the sun@@be soaked to the skin=全身濕透;soaking wet=濕透\n\
soap@@@a bar of soap=一塊肥皂;a soap opera=肥皂劇;liquid soap=洗手乳@不可數\n\
soar@~ to N=飆升到:40 degrees;~ into N=高飛入:the sky@@prices soar=價格飆漲;temperatures soar=氣溫飆升\n\
sob@@@burst out sobbing=突然啜泣\n\
sober@@@stay sober=保持清醒;sober up=酒醒\n\
soccer@@@play soccer=踢足球;a soccer team=足球隊;a soccer match=足球賽;the soccer field=足球場\n\
sociable@@@a sociable person=善於交際的人@sociable 善於交際的；social 社會的\n\
social@@@social skills=社交能力;social status=社會地位;social life=社交生活;social media=社群媒體;social problems=社會問題;social welfare=社會福利\n\
socialism@@@under socialism=在社會主義下;democratic socialism=民主社會主義\n\
socialist@@@a socialist country=社會主義國家;the Socialist Party=社會黨\n\
socialize@~ with N=與…交際:classmates\n\
socially@@@socially acceptable=社會能接受的;socially responsible=有社會責任感的;interact socially=社交互動\n\
society@in ~=在社會中;member of ~=社會的一份子@@modern society=現代社會;contribute to society=貢獻社會;a multicultural society=多元文化社會;an aging society=高齡化社會@泛指「社會」不加 the\n\
socio-economic@@@socio-economic status=社經地位\n\
sociological@@@a sociological study=社會學研究\n\
sociologist@@@a well-known sociologist=知名社會學家\n\
sociology@@@study sociology=讀社會學;a sociology professor=社會學教授\n\
sock@@@a pair of socks=一雙襪子;pull one's socks up=加把勁;dirty socks=髒襪子\n\
socket@@@an electric socket=插座;a wall socket=牆上插座;eye sockets=眼窩\n\
soda@@@a can of soda=一罐汽水;baking soda=小蘇打;soda water=蘇打水\n\
sodium@@@low in sodium=低鈉;sodium intake=鈉攝取量\n\
sofa@on the ~=在沙發上@@a sofa bed=沙發床\n\
soft@~ on N=對…寬容:crime@@a soft voice=輕柔的聲音;soft drinks=汽水飲料;have a soft spot for=對…心軟、偏愛;soft skin=柔嫩的皮膚\n\
soften@@@soften the blow=減輕打擊;soften butter=軟化奶油@t 不發音\n\
software@@@install software=安裝軟體;a piece of software=一套軟體@不可數\n\
soil@in the ~=在土壤裡@@rich soil=肥沃的土壤;soil pollution=土壤汙染;foreign soil=異國土地\n\
solar@@@solar energy=太陽能;the solar system=太陽系;solar panels=太陽能板\n\
soldier@@@a wounded soldier=受傷的士兵;soldiers on duty=值勤士兵;soldier on=堅持下去\n\
sole@@@the sole survivor=唯一的倖存者;for the sole purpose of=只為了…\n\
solely@@@solely responsible=負全責的;solely because=僅因為;rely solely on=只依賴\n\
solemn@@@a solemn promise=鄭重的承諾;a solemn face=嚴肅的臉\n\
solemnly@@@solemnly swear=鄭重發誓\n\
solid@@@solid evidence=確鑿的證據;a solid foundation=穩固的基礎;solid food=固體食物\n\
solidarity@~ with N=與…的團結:the workers@@show solidarity=表示團結\n\
solidly@@@solidly built=蓋得堅固的\n\
solitary@@@a solitary life=獨居生活\n\
solitude@in ~=獨處:live\n\
solo@@@a solo performance=獨奏、獨唱;go solo=單飛\n\
solution@~ to N=…的解決辦法:the problem, pollution@@find a solution=找到解決辦法;a possible solution=可能的解決方案;offer a solution=提出解決辦法;a perfect solution=完美解方@solution to，不用 of\n\
solve@~ N by Ving=靠…解決:working together@@solve a problem=解決問題;problem-solving=解決問題（能力）;solve a mystery=解開謎團;solve a crime=破案\n\
some@~ of N=一些…:them, the food;~ day=總有一天@@some … others …=有些…有些…;to some extent=在某種程度上;some other time=改天;some kind of=某種…\n\
someday@@@someday soon=不久的將來\n\
somehow@@@somehow or other=不知怎地;manage somehow=總會想辦法\n\
someone@@@someone else=別人;someone special=特別的人@形容詞放後面\n\
something@@~ to V=可以…的東西@something else=別的東西;something like=大約、像…;something wrong with=…有問題;or something=之類的;have something to do with=和…有關@形容詞放後面：something new\n\
sometime@@@sometime next week=下週某個時候;sometime soon=不久@sometimes 有時；some time 一段時間\n\
sometimes@@@but sometimes=但有時候@sometimes 有時；some time 一段時間；sometime 某時\n\
somewhat@@~ + adj.=有點…@somewhat different=有點不同;somewhat surprised=有點驚訝\n\
somewhere@@@somewhere else=別的地方;get somewhere=有進展;somewhere between=介於…之間\n\
son@@@an only son=獨子;father and son=父子;one's eldest son=長子;like father, like son=有其父必有其子\n\
song@~ about N=關於…的歌:love;~ by sb.=某人的歌:the Beatles@@sing a song=唱歌;write a song=寫歌;a love song=情歌;a theme song=主題曲\n\
soon@as ~ as S V=一…就…:I got home;~ after N=…之後不久:the war@how ~=多快;no ~er … than …=一…就…@as soon as possible=盡快;sooner or later=遲早;the sooner, the better=越快越好;would sooner V than V=寧願…也不…@as soon as 子句用現在式代替未來式\n\
soothe@@@soothe a baby=安撫嬰兒;soothe the pain=緩解疼痛;soothing music=撫慰人心的音樂\n\
soothing@@@soothing music=舒緩的音樂\n\
sophisticated@@@sophisticated technology=精密的技術;a sophisticated system=複雜的系統;a sophisticated woman=世故的女子\n\
sophomore@@@sophomore year=大二;a college sophomore=大二生\n\
sore@~ from N/Ving=因…而痠痛:running@@a sore throat=喉嚨痛;sore muscles=肌肉痠痛;a sore loser=輸不起的人\n\
sorrow@~ at N=對…感到悲傷:his death;in ~=悲傷地@@joys and sorrows=悲歡;drown one's sorrows=借酒澆愁\n\
sorrowful@@@a sorrowful look=悲傷的神情\n\
sorry@~ about N=對…抱歉:that, the mess;~ for N/Ving=為…抱歉；同情:being late, him@~ to V=很抱歉做、很遺憾;~ that S V=很遺憾…@feel sorry for=同情…;say sorry to=向…道歉;better safe than sorry=寧可小心\n\
sort@~ of N=…的種類:music;of … ~=…一類的:some;~ out N=整理、解決:the problem;~ N into N=把…分類成:groups@@all sorts of=各種…;sort of=有點…;sort garbage=垃圾分類\n\
soul@@@heart and soul=全心全意;body and soul=身心;soul mate=靈魂伴侶\n\
soulful@@@a soulful voice=深情的嗓音;soulful eyes=深情的眼睛\n\
sound@~ of N=…的聲音:music;~ like N=聽起來像:fun, a good idea@~ adj.=聽起來…@sound great=聽起來很棒;sound familiar=聽起來耳熟;a sound sleep=熟睡;safe and sound=平安無事;at the sound of=一聽到…@連綴動詞接形容詞；接名詞要加 like\n\
soundless@@@soundless footsteps=無聲的腳步\n\
soup@@@a bowl of soup=一碗湯;chicken soup=雞湯;corn soup=玉米湯;eat soup=喝湯\n\
sour@@@go sour=變酸；變糟;sweet and sour=糖醋的;sour grapes=酸葡萄心理;sour milk=酸掉的牛奶\n\
source@~ of N=…的來源:income, energy, protein;~ for N=…的資料來源:the story@@a food source=食物來源;an important source of=…的重要來源;a reliable source=可靠來源;an energy source=能源;a news source=新聞來源;the main source=主要來源\n\
south@in the ~ of N=在…的南部:France;~ of N=在…以南:Taipei@@the South Pole=南極;South Africa=南非;go south=往南；變糟\n\
southeast@in the ~ of N=在…的東南部:the country@@Southeast Asia=東南亞\n\
southeastern@in ~ N=在…東南部:Europe@@southeastern Taiwan=臺灣東南部\n\
southern@@@southern Taiwan=臺灣南部;the southern hemisphere=南半球;southern France=法國南部\n\
southernmost@@@the southernmost point=最南端\n\
southwest@in the ~ of N=在…的西南部:the country@@the southwest coast=西南海岸\n\
southwestern@in ~ N=在…西南部:China@@the southwestern coast=西南海岸\n\
souvenir@~ of N=…的紀念品:Paris;~ from N=從…帶回的紀念品:the trip@@a souvenir shop=紀念品店\n\
sovereign@@@a sovereign state=主權國家;sovereign rights=主權\n\
sovereignty@~ over N=對…的主權:the island@@national sovereignty=國家主權;claim sovereignty=主張主權\n\
sow@@@sow seeds=播種;reap what you sow=種瓜得瓜\n\
soy@@@soy sauce=醬油;soy milk=豆漿;soy beans=黃豆\n\
soybean@@@soybean milk=豆漿;soybean oil=大豆油\n\
space@in ~=在太空中;~ for N=給…的空間:books;~ between A and B=A 與 B 之間的空間:the two desks@@a space shuttle=太空梭;space trash=太空垃圾;outer space=外太空;personal space=個人空間;storage space=收納空間;take up space=占空間;a parking space=停車位;public space=公共空間@「太空」不加 the\n\
spacecraft@@@launch a spacecraft=發射太空船;an unmanned spacecraft=無人太空船@單複數同形\n\
spaceship@@@an alien spaceship=外星太空船\n\
spacious@@@a spacious room=寬敞的房間\n\
spade@@@call a spade a spade=直言不諱;the ace of spades=黑桃 A\n\
spaghetti@@@spaghetti with meat sauce=肉醬義大利麵\n\
span@over a ~ of N=在…期間:ten years@@life span=壽命;attention span=專注時間\n\
spare@~ N for sb.=撥出、騰出…給:me@~ sb. N=使某人免於；撥給某人…@spare time=空閒時間;spare no effort=不遺餘力;to spare=多餘的;a spare key=備用鑰匙\n\
sparingly@@@use sparingly=節約使用\n\
spark@~ off N=引發:a riot@@spark interest=引起興趣;spark a debate=引發辯論\n\
sparkle@~ with N=閃耀著:joy, excitement@@sparkling water=氣泡水;sparkling eyes=閃亮的眼睛\n\
sparrow@@@a tree sparrow=麻雀\n\
sparse@@@sparse population=稀少的人口;sparse vegetation=稀疏的植被\n\
speak@~ to sb.=跟某人說話:the manager;~ with sb.=與某人談話:him;~ up for N=為…說話:the poor;~ of N=談到:the devil;~ out against N=公開反對:injustice;~ about N=談論:his trip@generally ~ing=一般來說@speak a language=說一種語言;speak English=說英文;speak highly of=讚揚…;speak for itself=不言而喻;so to speak=可以這麼說;nothing to speak of=不值一提@語言用 speak，不用 say；三態 speak-spoke-spoken\n\
speaker@~ of N=說…語的人:English@@a native speaker=母語人士;a guest speaker=客座講者;keynote speaker=主講者\n\
spear@@@throw a spear=擲矛;a fishing spear=魚叉\n\
special@~ to N=對…特別:me;~ about N=…的特別之處:this place@@a special occasion=特別場合;special needs=特殊需求;pay special attention to=特別注意…;nothing special=沒什麼特別;a special offer=特價\n\
specialist@~ in N=…的專家:heart disease@@see a specialist=看專科醫生\n\
specialize@~ in N/Ving=專攻、專門從事:law, making cakes\n\
specialized@~ in N=專門從事:law@@specialized knowledge=專業知識;specialized training=專業訓練\n\
specially@@@specially designed=特別設計的;specially trained=受過特別訓練的\n\
specialty@@@a local specialty=當地特產;the chef's specialty=主廚招牌菜\n\
species@~ of N=…的物種:birds, fish@@an endangered species=瀕危物種;an invasive species=外來入侵種;a native species=原生種@單複數同形\n\
specific@~ to N=…特有的:this region;~ about N=對…說清楚:your needs@@to be specific=具體來說;a specific purpose=特定的目的;specific examples=具體的例子\n\
specifically@@@more specifically=更明確地說;specifically designed for=專為…設計的\n\
specify@@specify that S V=明確規定…@specify the time=指定時間;unless otherwise specified=除非另有說明\n\
specimen@~ of N=…的標本、樣本:the plant, blood@@a blood specimen=血液檢體;collect specimens=採集標本\n\
spectacle@@@make a spectacle of oneself=出洋相;a pair of spectacles=一副眼鏡\n\
spectacles@@@a pair of spectacles=一副眼鏡@正式或舊式用語；一般用 glasses\n\
spectacular@@@a spectacular view=壯觀的景色;a spectacular success=極大的成功\n\
spectator@@@a spectator sport=觀賞性運動;thousands of spectators=數千名觀眾\n\
spectrum@~ of N=…的範圍:opinions@@a broad spectrum of=各式各樣的\n\
speculate@~ about N=推測:the cause;~ on N=猜測:the future@~ that S V=推測…\n\
speculation@~ about N=對…的猜測:his future@@pure speculation=純屬臆測;there is speculation that=有人猜測\n\
speech@~ on N=關於…的演講:global warming;~ to N=對…的演講:the class;~ about N=關於…的演講:his life@@give a speech=演講;make a speech=發表演說;freedom of speech=言論自由;a speech contest=演講比賽\n\
speed@~ up=加速;at high ~=高速地;at a ~ of N=以…的速度:100 km an hour@@the speed limit=速限;pick up speed=加速;full speed ahead=全速前進;reading speed=閱讀速度@三態 speed-sped-sped（加速 up 用 speeded）\n\
spell@under a ~=中了魔咒@@spell out=詳細說明；拼出;a dry spell=乾旱期;cast a spell on=對…施咒;spell trouble=意味麻煩\n\
spelling@@@a spelling mistake=拼字錯誤;a spelling bee=拼字比賽;check the spelling=檢查拼字\n\
spend@~ N on N=花（錢、時間）在:clothes, video games, homework@~ time/money (in) Ving=花時間／錢做@spend time with=花時間陪…;spending money=零用錢;spend the night=過夜;spend a fortune=花大錢@人當主詞；spend 時間 Ving，不接 to V；三態 spend-spent-spent\n\
spew@~ out N=大量噴出:smoke, lava\n\
sphere@~ of N=…的領域:influence\n\
spice@@add spice to=為…增添趣味@herbs and spices=香料@spice N up=使…更有趣\n\
spicy@@@spicy food=辣的食物;hot and spicy=又麻又辣\n\
spider@@@a spider web=蜘蛛網;a poisonous spider=毒蜘蛛;Spider-Man=蜘蛛人\n\
spill@~ N on N=把…灑在:coffee, the floor@@spill the beans=洩漏祕密;an oil spill=漏油;cry over spilt milk=為無法挽回的事難過\n\
spin@~ around=快速轉身@@spin a wheel=轉輪子@三態 spin-spun-spun\n\
spinach@@@a bunch of spinach=一把菠菜;spinach soup=菠菜湯\n\
spine@@@send shivers down one's spine=使人背脊發涼;a spine injury=脊椎受傷\n\
spiral@~ out of control=失控@@a spiral staircase=螺旋梯;a downward spiral=每況愈下\n\
spirit@~ of N=…的精神:adventure, cooperation;in high ~s=興高采烈;in ~=精神上@@team spirit=團隊精神;in low spirits=意志消沉;lift one's spirits=提振心情;the human spirit=人的精神\n\
spiritual@@@spiritual life=精神生活;spiritual support=精神支持\n\
spiritually@@@spiritually rich=精神富足的\n\
spit@~ out N=吐出:the seeds;~ on N=吐口水在:the ground@@spit it out=快說出來;the spitting image of=長得和…一模一樣@三態 spit-spit/spat-spit/spat\n\
spite@in ~ of N/Ving=儘管:the rain, being tired;out of ~=出於惡意@@in spite of oneself=不由自主\n\
splash@~ N on N=把…濺到:water, his face;~ into N=撲通跳進:the pool@@make a splash=引起轟動\n\
splendid@@@a splendid view=壯麗的景色;a splendid idea=極好的點子\n\
splendidly@@@perform splendidly=表現出色\n\
splendor@~ of N=…的壯麗:the palace@@in all its splendor=展現全部的光彩;former splendor=昔日光彩\n\
split@~ N into N=把…分成:groups, two parts;~ up=分手、分開;~ N among sb.=由…分攤:friends;~ N with sb.=和某人平分:me@@split the bill=各付各的、平分帳單;a split second=一瞬間@三態 split-split-split\n\
spoil@@@spoil a child=寵壞小孩;spoil the fun=掃興;the food spoiled=食物壞了\n\
spokeswoman@~ for N=…的女發言人:the company@@a government spokeswoman=政府女發言人\n\
sponge@~ off sb.=靠某人白吃白喝:his parents@@a sponge cake=海綿蛋糕;soak up like a sponge=像海綿般吸收\n\
sponsor@be sponsored by N=由…贊助:a company@@a corporate sponsor=企業贊助商\n\
sponsorship@~ from N=來自…的贊助:local firms@@corporate sponsorship=企業贊助\n\
spontaneous@@@a spontaneous reaction=自然的反應;a spontaneous decision=臨時起意的決定\n\
spontaneously@@@spontaneously laugh=自然笑出來\n\
spoon@@@born with a silver spoon in one's mouth=含著金湯匙出生;a soup spoon=湯匙;a spoonful of=一匙的…\n\
sport@@@a sports event=運動賽事;a sports team=運動隊伍;play sports=做運動;outdoor sports=戶外運動;extreme sports=極限運動;water sports=水上運動@當形容詞常用 sports：sports car\n\
sportsman@@@a keen sportsman=熱愛運動的人;an all-round sportsman=全能運動員\n\
sportsmanship@@@good sportsmanship=良好的運動家精神;show sportsmanship=展現運動家精神@不可數\n\
sporty@@@a sporty type=愛運動的人;a sporty car=跑車型的車\n\
spot@on the ~=當場;~ N Ving=發現…正在…;be spotted with N=有…斑點:mud@~ N=發現…:a mistake, him@a tourist spot=觀光景點;a parking spot=停車位;a blind spot=盲點;a hot spot=熱門地點;leave spots on=在…留下污點\n\
spotlight@in the ~=在鎂光燈下、受矚目:be@@steal the spotlight=搶風頭;put N in the spotlight=使…受關注\n\
spouse@@@a surviving spouse=在世配偶;one's spouse and children=配偶與子女\n\
sprain@@@sprain one's ankle=扭傷腳踝\n\
sprawl@~ on N=攤開四肢躺在:the sofa@@urban sprawl=都市擴張\n\
spray@~ N with N=用…噴:water, paint;~ N on N=把…噴在:the wall@@spray perfume=噴香水\n\
spread@~ of N=…的蔓延:disease;~ to N=蔓延到:other cities;~ throughout N=傳遍:the world;~ N on N=把…塗在:bread;~ N over N=把…鋪在:the table;~ through N=傳遍:the country@@spread quickly=快速蔓延;prevent the spread of=防止…蔓延;spread rumors=散播謠言;spread like wildfire=迅速傳開;spread the word=廣為宣傳;spread one's wings=展翅;spread disease=傳播疾病@三態 spread-spread-spread\n\
spring@in (the) ~=在春天;~ from N=源自:love@@a hot spring=溫泉;spring break=春假;Spring Festival=春節;spring up=迅速出現;spring roll=春捲@三態 spring-sprang-sprung\n\
sprinkle@~ N on N=把…撒在:salt, the meat;~ N with N=在…上撒:the cake, sugar\n\
sprint@~ to N=衝刺到:the finish@@the 100-meter sprint=百米短跑\n\
sprout@~ up=大量冒出@@bean sprouts=豆芽;Brussels sprouts=球芽甘藍\n\
spur@~ sb. on to N=激勵某人達到:victory;on the ~ of the moment=一時興起:decide@spur sb. to V=激勵某人做\n\
spy@~ on N=監視:the enemy@@a spy movie=間諜片\n\
squad@@@a rescue squad=救難隊;a cheerleading squad=啦啦隊;a police squad=警隊;a squad car=警車\n\
square@@@a town square=城鎮廣場;square meters=平方公尺;a square meal=豐盛的一餐;back to square one=回到原點\n\
squash@~ into N=擠進:the car@@play squash=打壁球;orange squash=柳橙飲料;squash a bug=壓扁蟲子\n\
squat@~ down=蹲下@@do squats=做深蹲;a squat toilet=蹲式馬桶\n\
squeak@@@a squeaking door=吱吱響的門\n\
squeeze@~ N out of N=從…擠出:a lemon;~ into N=擠進:the car@@squeeze in time for=擠出時間給…\n\
squirrel@~ away N=把…存起來:money@@a flying squirrel=飛鼠;a red squirrel=紅松鼠\n\
stab@~ sb. in N=刺某人的:the back, the chest@@stab sb. in the back=背叛某人;take a stab at=嘗試\n\
stability@@@political stability=政治穩定;emotional stability=情緒穩定\n\
stabilize@@@stabilize prices=穩定物價\n\
stable@@@a stable job=穩定的工作;in stable condition=狀況穩定\n\
stack@~ of N=一疊…:books, papers;~ up=堆起來@@stack the chairs=把椅子疊起來\n\
stadium@@@a baseball stadium=棒球場;a sports stadium=體育場;fill a stadium=坐滿體育場\n\
staff@be staffed by N=由…擔任工作人員:volunteers;on the ~=是員工之一@@a staff member=員工;medical staff=醫護人員@集合名詞，不說 a staff（一個員工要說 a staff member）\n\
stage@~ of N=…的階段:life, development;at this ~=在這個階段;on ~=在舞台上@@an early stage=早期階段;go on stage=上台;stage fright=怯場;set the stage for=為…鋪路\n\
stagger@~ to N=搖搖晃晃走向:the door@@a staggering amount=驚人的數量\n\
stain@be stained with N=沾上:blood, coffee@@remove a stain=去除汙漬\n\
stair@@@climb the stairs=爬樓梯;go down the stairs=下樓梯;fall down the stairs=摔下樓梯;a flight of stairs=一段樓梯@通常用複數\n\
staircase@@@a spiral staircase=螺旋梯;climb the staircase=爬樓梯\n\
stake@at ~=在危急關頭:lives are;a ~ in N=在…的利害、股份:the company@@raise the stakes=提高賭注、風險\n\
stale@@@stale bread=不新鮮的麵包;stale air=汙濁的空氣@反義字 fresh\n\
stall@~ for N=拖延:time@@a food stall=小吃攤;the talks stalled=談判停滯\n\
stamina@@@build stamina=增強耐力;physical stamina=體力@不可數\n\
stamp@~ out N=消滅:crime, disease@@a postage stamp=郵票;collect stamps=集郵;stamp one's feet=跺腳\n\
stance@~ on N=對…的立場:the issue@@take a tough stance=採取強硬立場\n\
stand@~ for N=代表、支持:World Health Organization;~ up for N=支持、捍衛:his rights;~ out from N=從…脫穎而出:the crowd;~ by sb.=支持某人:his friend;~ up to N=勇敢對抗:bullies;~ in for sb.=代替某人:the teacher@can't ~ N/Ving=無法忍受…@stand in line=排隊;stand still=站著不動;stand a chance=有機會;take a stand=表明立場@三態 stand-stood-stood\n\
standard@~ of N=…的標準:living, beauty;up to ~=達到標準;by any ~=以任何標準@@the standard of living=生活水準;double standards=雙重標準;meet the standard=達到標準;high standards=高標準;a safety standard=安全標準\n\
standardize@@@a standardized test=標準化測驗\n\
standardized@@@a standardized test=標準化測驗\n\
standpoint@from the ~ of N=從…的立場:the consumer, health@@a historical standpoint=歷史觀點\n\
staple@@@a staple food=主食\n\
star@~ in N=主演:the film;~ as N=飾演:a cop@@a movie star=電影明星;a shooting star=流星;a pop star=流行歌手;a five-star hotel=五星級飯店;thank one's lucky stars=謝天謝地;a rising star=明日之星\n\
stare@~ at N=盯著看:the screen, the ceiling;~ into space=發呆@@stare sb. in the face=就在眼前@stare 盯著；gaze 凝視（欣賞、出神）；glance 瞥一眼\n\
starfish@@@a starfish on the beach=沙灘上的海星\n\
start@~ in N=在…開始:May, 1950;~ with N=從…開始:the first question;~ N by Ving=以…開始:saying hello;at the ~=一開始;to ~ with=首先;~ out=起初、出發;from the ~=從一開始@~ to V=開始做;~ Ving=開始做@start a business=創業;start over=重新開始;get started=開始;a head start=領先優勢;from start to finish=從頭到尾;start a fire=起火\n\
startle@@be startled to V=嚇一跳地…@be startled by=被…嚇一跳;a startling discovery=驚人的發現\n\
startup@@@a tech startup=科技新創公司\n\
starvation@@@die of starvation=餓死;face starvation=面臨飢餓\n\
starve@~ to N=餓…:death;~ for N=渴望:attention@@be starving=餓壞了\n\
state@~ of N=…的狀態:mind, emergency;in a … ~=處於…狀態:terrible@~ that S V=陳述…@a state of mind=心境;the current state=目前狀態;state one's opinion=陳述意見;head of state=國家元首\n\
statement@~ about N=關於…的聲明:the case;~ on N=關於…的聲明:the matter@~ that S V=…的說法@the following statements=以下敘述;make a statement=發表聲明;issue a statement=發布聲明;a bank statement=銀行對帳單\n\
statesman@@@an elder statesman=政壇元老;a great statesman=偉大的政治家\n\
static@@@static electricity=靜電;remain static=保持不變\n\
station@at the ~=在車站@@a television station=電視臺;a police station=警察局;a gas station=加油站;a train station=火車站;a TV station=電視台;a power station=發電廠;a subway station=捷運站\n\
stationary@@@a stationary bike=健身腳踏車;remain stationary=靜止不動@stationary 不動的；stationery 文具\n\
stationery@@@a stationery store=文具店@stationery 文具；stationary 靜止的\n\
statistical@@@statistical data=統計數據;statistical analysis=統計分析\n\
statistics@@~ show that S V=統計顯示…@according to statistics=根據統計;official statistics=官方統計@「統計數字」動詞用複數；「統計學」用單數\n\
statue@~ of N=…的雕像:a lion@@the Statue of Liberty=自由女神像\n\
stature@@@small in stature=身材矮小;grow in stature=聲望提高\n\
status@@@social status=社會地位;marital status=婚姻狀況;a status symbol=地位的象徵\n\
statute@@@by statute=依法;a statute of limitations=追訴時效\n\
stay@~ in N=待在:bed, touch;~ on N=留在…上:the road, the island;~ with sb.=借住某人家:his aunt;~ up=熬夜;~ away from N=遠離:drugs, him;~ at N=住在:a hotel;~ out of N=不介入:trouble@~ adj.=保持…@stay healthy=保持健康;stay calm=保持冷靜;stay in touch=保持聯絡;stay tuned=敬請期待;stay up late=熬夜;a short stay=短暫停留\n\
steadily@@@increase steadily=穩定增加;work steadily=穩定地工作\n\
steady@@@a steady income=穩定的收入;steady progress=穩定的進步;slow and steady wins the race=穩紮穩打才會贏\n\
steak@@@a medium steak=五分熟牛排;grill a steak=煎烤牛排;a steak house=牛排館\n\
steal@~ N from N=從…偷:the store, him@@steal the show=搶盡風頭;have one's bag stolen=包包被偷@steal 物 from 人；rob 人 of 物\n\
stealth@by ~=偷偷地@@a stealth aircraft=匿蹤飛機\n\
stealthily@@@move stealthily=悄悄移動\n\
steam@@@let off steam=發洩精力、怒氣;a steam engine=蒸汽機\n\
steel@@@stainless steel=不鏽鋼;nerves of steel=鋼鐵般的意志\n\
steep@@@a steep hill=陡坡;a steep rise=急遽上升;a steep price=過高的價格\n\
steer@~ away from N=避開:danger;~ N toward N=把…引向:the goal@@steer clear of=避開…\n\
stem@~ from N=起源於:his childhood, a lack of confidence@@stem cells=幹細胞\n\
step@~ by ~=逐步;~ toward N=邁向…的一步:success;~ in=介入;~ into N=踏進:the room;~ down from N=辭去:the post;~ on N=踩到:my foot@@take steps to V=採取行動做;the first step=第一步;watch your step=小心腳步;keep in step with=與…同步;step aside=讓開\n\
stepchild@@@stepchildren and stepparents=繼子女與繼父母\n\
stepfather@@@one's stepfather=某人的繼父\n\
stepmother@@@a wicked stepmother=壞心的後母\n\
stereo@in ~=以立體聲@@a car stereo=汽車音響;turn down the stereo=把音響關小聲\n\
stereotype@~ of N=對…的刻板印象:women, teenagers;~ about N=關於…的刻板印象:men@@gender stereotypes=性別刻板印象;break the stereotype=打破刻板印象\n\
stern@@@a stern warning=嚴厲的警告;a stern face=嚴肅的臉\n\
sternly@@@warn sternly=嚴厲警告\n\
stew@@@beef stew=燉牛肉\n\
steward@@@a flight steward=男空服員\n\
stick@~ to N=堅持、黏在:the plan, the point, his fingers;~ with N=堅持、繼續:the job;~ N on N=把…貼在:the wall;~ out=突出、顯眼;~ up for N=支持:his friend;~ together=團結@@get stuck in=卡在…;be stuck in traffic=塞車;stick out one's tongue=吐舌頭;stick to one's promise=守信@三態 stick-stuck-stuck\n\
sticker@@@a price sticker=價格標籤;a bumper sticker=保險桿貼紙\n\
sticky@~ with N=因…黏黏的:honey@@sticky rice=糯米;a sticky situation=棘手的情況\n\
stiff@@@a stiff neck=脖子僵硬;stiff competition=激烈的競爭;be bored stiff=無聊透頂;be scared stiff=嚇壞了\n\
still@@@sit still=坐好別動;stand still=站著不動;still water=不流動的水;still more=更何況\n\
stimulate@@~ sb. to V=激勵某人做@stimulate the economy=刺激經濟;stimulate the brain=刺激大腦;stimulate interest=激發興趣\n\
stimulation@@@intellectual stimulation=知識上的刺激\n\
stimulus@~ to N=…的刺激:growth;~ for N=促進…的因素:change@@respond to a stimulus=對刺激產生反應@複數 stimuli\n\
sting@@@a bee sting=蜂螫;my eyes sting=眼睛刺痛@三態 sting-stung-stung\n\
stingy@~ with N=對…很吝嗇:money, praise\n\
stink@~ of N=有…的臭味:fish, smoke@@stink up=弄得很臭@三態 stink-stank-stunk\n\
stir@~ N into N=把…攪進:sugar, the coffee;~ up N=引起:trouble, anger@@cause a stir=引起騷動\n\
stitch@~ N together=把…縫起來:the pieces@@in stitches=笑個不停;A stitch in time saves nine.=及時一針省九針;get ten stitches=縫十針\n\
stock@in ~=有庫存;out of ~=缺貨;~ up on N=大量囤:food, toilet paper@@the stock market=股市;take stock of=評估…\n\
stocking@@@a pair of stockings=一雙長襪;a Christmas stocking=聖誕襪;stocking stuffers=塞襪子的小禮物\n\
stomach@on an empty ~=空腹:drink coffee@@have an upset stomach=胃不舒服;a stomachache=胃痛\n\
stomachache@@@have a stomachache=肚子痛;a terrible stomachache=劇烈腹痛\n\
stone@be made of ~=由石頭製成@@a precious stone=寶石;the Stone Age=石器時代;kill two birds with one stone=一石二鳥;a rolling stone gathers no moss=滾石不生苔;a stone's throw=咫尺之遙;set in stone=一成不變;throw stones at=丟石頭砸…\n\
stool@@@a bar stool=吧臺椅;a wooden stool=木凳;fall between two stools=兩頭落空\n\
stoop@~ down=彎腰;~ to N=自貶到:his level\n\
stop@~ sb. from Ving=阻止某人做:leaving;~ by N=順道拜訪:my house;~ at N=停在:the red light;~ off at N=中途停留:the store@~ Ving=停止做;~ to V=停下來去做@put a stop to=使…停止;come to a stop=停下來;nonstop=直達;can't stop Ving=忍不住一直…;a bus stop=公車站@stop Ving 停止做；stop to V 停下手邊事去做\n\
storage@in ~=存放中;~ for N=…的儲存:data@@storage space=收納空間;food storage=食物儲存\n\
store@in ~ for N=即將發生在…身上:you;~ N in N=把…儲存在:the fridge;~ up N=儲存:food@@a department store=百貨公司;a convenience store=便利商店;store data=儲存資料;online store=網路商店\n\
storeroom@in the ~=在儲藏室\n\
storm@@@a storm in a teacup=小題大作;weather the storm=度過難關;a violent storm=暴風雨;brainstorm=腦力激盪\n\
stormy@@@stormy weather=暴風雨天氣;a stormy relationship=風波不斷的關係\n\
story@~ of N=…的故事:her life;~ about N=關於…的故事:a boy@the ~ goes that S V=據說…@tell a story=講故事;a true story=真實故事;a short story=短篇小說;a bedtime story=床邊故事;the story behind=…背後的故事;to make a long story short=長話短說\n\
storyteller@@@a born storyteller=天生會說故事的人\n\
storytelling@@@the art of storytelling=說故事的藝術\n\
stout@@@a stout man=矮胖的男子;stout shoes=堅固的鞋\n\
stove@@@a gas stove=瓦斯爐;turn off the stove=關爐火;on the stove=在爐子上\n\
straight@@@go straight=直走;straight hair=直髮;think straight=清楚思考;keep a straight face=忍住不笑;straight A's=全部拿 A\n\
straighten@~ N out=解決、理清:the problem;~ N up=整理:the room@@straighten one's tie=拉正領帶\n\
straightforward@~ with sb.=對…坦率:me@it is ~ to V=做…很簡單@a straightforward answer=直截了當的回答\n\
strain@~ on N=對…的負擔:his heart, the budget;under ~=承受壓力@@put a strain on=對…造成負擔;strain one's eyes=傷眼力\n\
strait@@@the Taiwan Strait=台灣海峽\n\
strand@~ of N=一縷、一股…:hair@@be stranded=受困;leave sb. stranded=使某人受困\n\
strange@~ to sb.=對某人陌生:me@it is ~ that S V=…很奇怪@strange to say=說也奇怪;feel strange=覺得奇怪;a strange noise=怪聲\n\
stranger@~ to N=對…陌生的人:me, the town@@a complete stranger=完全陌生的人;be no stranger to=對…很熟悉;don't talk to strangers=不要跟陌生人說話\n\
strangle@~ sb. to death=把某人勒死\n\
strap@~ N into N=把…綁在:the baby, the seat;~ N to N=把…綁到:the box, the bike\n\
strategic@@@a strategic plan=策略性計畫;a strategic location=戰略要地\n\
strategically@@@strategically important=具戰略重要性的;strategically placed=經過策略安排的\n\
strategy@~ for N/Ving=…的策略:success, learning English@~ to V=做…的策略@a marketing strategy=行銷策略;develop a strategy=擬定策略\n\
straw@@@the last straw=最後一根稻草;a drinking straw=吸管;a plastic straw=塑膠吸管;a straw hat=草帽;clutch at straws=抓住救命稻草\n\
strawberry@@@strawberry jam=草莓醬;pick strawberries=採草莓;strawberry season=草莓季\n\
stray@~ from N=偏離:the path, the topic@@a stray dog=流浪狗;go astray=誤入歧途\n\
streak@@@a winning streak=連勝;a losing streak=連敗\n\
stream@~ of N=源源不絕的…:visitors, tears;~ down N=流下:his face@@live streaming=直播;a stream of consciousness=意識流;a mainstream idea=主流想法\n\
streamline@@@streamline the process=簡化流程;a streamlined design=流線型設計\n\
street@on the ~=在街上;in the ~=在街上;across the ~=在對街@@cross the street=過馬路;a busy street=繁忙的街道;street vendors=街頭攤販;the man in the street=一般人;street food=街頭小吃\n\
strength@~ of N=…的長處、力量:the plan@have the ~ to V=有力氣做@strengths and weaknesses=優缺點;build up strength=增強體力;inner strength=內在的力量\n\
strengthen@@@strengthen one's muscles=強化肌肉;strengthen a relationship=增進關係\n\
stress@under ~=壓力大;~ on N=對…的強調、壓力:grammar@~ that S V=強調…@reduce stress=減壓;relieve stress=紓解壓力;suffer from stress=承受壓力;stress the importance of=強調…的重要;cope with stress=應付壓力;a stressful job=壓力大的工作;be stressed out=壓力很大\n\
stressful@@it is ~ to V=做…壓力很大@a stressful job=壓力大的工作;a stressful day=壓力大的一天@事情用 stressful；人用 stressed\n\
stretch@~ N out=伸展、伸出:his arms;~ from A to B=從 A 延伸到 B:the river, the sea;~ of N=一段…:road, time@@stretch one's legs=活動筋骨;stretch the truth=誇大其詞;a stretch of water=一片水域\n\
strict@~ with sb.=對某人嚴格:his children;~ about N=對…嚴格:time, rules;in the ~ sense=嚴格來說@@strict rules=嚴格的規定;a strict diet=嚴格的飲食控制;strictly speaking=嚴格來說;strictly forbidden=嚴禁\n\
strictly@@@strictly prohibited=嚴格禁止;strictly speaking=嚴格來說;strictly limited=嚴格限制的\n\
stride@@@make great strides in=在…有長足進步;take N in stride=從容面對\n\
strike@~ up N=開始（交談）:a conversation;on ~=罷工中;~ sb. as N/adj.=給某人…的印象:strange;be struck by N=被…擊中、打動:lightning, her beauty@it ~s sb. that S V=某人突然想到…@go on strike=罷工;strike a balance=取得平衡;strike a deal=達成協議;strike while the iron is hot=打鐵趁熱@三態 strike-struck-struck\n\
striking@@@a striking contrast=鮮明的對比;a striking difference=顯著的差異;strikingly similar=驚人地相似\n\
string@a ~ of N=一連串:events, questions@@pull strings=動用關係\n\
strip@~ sb. of N=剝奪某人的:his title;~ N off=剝掉、脫掉@@a comic strip=連環漫畫;a strip of paper=一條紙\n\
stripe@@@stars and stripes=星條旗;black and white stripes=黑白條紋\n\
strive@~ for N=努力爭取:success, perfection;~ against N=與…奮鬥:poverty@~ to V=努力做@@三態 strive-strove-striven\n\
stroke@@@have a stroke=中風;a stroke of luck=好運;at the stroke of midnight=午夜鐘響時\n\
stroll@~ along N=沿著…散步:the river;~ through N=漫步穿過:the park@@take a stroll=散步\n\
strong@~ in N=在…方面強:math;~ on N=…很強烈:the idea@@a strong wind=強風;strong coffee=濃咖啡;a strong accent=濃重的口音;a strong sense of=強烈的…感;strong points=強項;strong evidence=有力的證據\n\
strongly@@@strongly recommend=強烈推薦;strongly believe=堅信;strongly oppose=強烈反對\n\
structural@@@structural damage=結構損壞;a structural change=結構改變\n\
structurally@@@structurally sound=結構穩固的\n\
structure@~ of N=…的結構:the building, a sentence@@social structure=社會結構\n\
struggle@~ with N=與…搏鬥、苦於:illness, math;~ for N=為…奮鬥:freedom, survival;~ against N=對抗:poverty@~ to V=努力掙扎做@struggle to make ends meet=努力維持生計;a power struggle=權力鬥爭;struggle to survive=為生存掙扎\n\
stubborn@~ about N=對…很固執:his decision@@as stubborn as a mule=非常固執;a stubborn stain=難清的汙漬\n\
student@~ of N=…的學生:history, Harvard@@a college student=大學生;an exchange student=交換生;a top student=資優生\n\
studio@@@a recording studio=錄音室;a film studio=電影公司;a TV studio=電視攝影棚;a studio apartment=套房\n\
study@~ on N=關於…的研究:sleep;~ of N=對…的研究:language;~ for N=為…讀書:the exam;~ under sb.=師從某人:a master@~ to V=為…讀書;~ how S V=研究如何…@a recent study=最近的研究;study carefully=仔細研究;studies show that=研究顯示…;study abroad=出國留學;do a study=做研究;study habits=讀書習慣;a study group=讀書會;study hard=用功讀書\n\
stuff@~ N with N=用…塞滿:cotton;~ N into N=把…塞進:a bag@@a stuffed animal=填充玩偶;a stuffy nose=鼻塞@當名詞「東西」不可數\n\
stuffy@@@a stuffy room=悶熱的房間;a stuffy nose=鼻塞\n\
stumble@~ over N=被…絆倒:a stone;~ on N=偶然發現:a clue;~ across N=偶然發現:an old photo@@a stumbling block=絆腳石\n\
stun@be ~ned by N=被…震驚:the news@be stunned to V=震驚地做\n\
stunning@@@a stunning view=絕美的景色;look stunning=看起來美極了\n\
stunt@@@a stunt man=特技演員;a publicity stunt=宣傳噱頭;do one's own stunts=親自上陣做特技\n\
stupid@@it is ~ of sb. to V=某人做…很笨@a stupid mistake=愚蠢的錯\n\
stupidity@~ of N=…的愚蠢:the decision\n\
sturdy@@@a sturdy table=堅固的桌子;sturdy shoes=耐穿的鞋\n\
stutter@@@speak with a stutter=說話口吃;have a stutter=口吃\n\
style@in ~=流行、有格調;out of ~=過時;in the ~ of N=以…的風格:Van Gogh@@a writing style=寫作風格;a unique style=獨特風格;lifestyle=生活方式;style of living=生活型態;come back in style=再度流行\n\
stylish@@@stylish clothes=時髦的衣服\n\
stylist@@@a hair stylist=髮型師;a fashion stylist=時尚造型師\n\
subconscious@@@the subconscious mind=潛意識;a subconscious desire=潛意識的渴望\n\
subconsciously@@@subconsciously affect=在潛意識中影響\n\
subdue@@@subdue the crowd=制伏群眾\n\
subject@~ of N=…的主題:the essay;~ to N=容易受…影響；須經:change, damage, approval;on the ~ of N=關於:money@~ N to N=使…遭受…@change the subject=轉移話題;one's favorite subject=最喜歡的科目;a subject for debate=爭論的主題\n\
subjective@@@a subjective opinion=主觀意見\n\
submarine@@@a nuclear submarine=核子潛艇;a yellow submarine=黃色潛水艇\n\
submit@~ N to N=把…提交給:the teacher, the committee;~ to N=屈服於:pressure@@submit an application=提出申請;submit a report=交報告\n\
subordinate@~ to N=次於:the main goal@@a subordinate clause=從屬子句\n\
subscribe@~ to N=訂閱:a magazine, a channel\n\
subscription@~ to N=訂閱…:a magazine@@cancel a subscription=取消訂閱\n\
subsequent@~ to N=在…之後:the accident@@subsequent events=後來的事件\n\
subsequently@@@and subsequently=隨後\n\
subside@@@the pain subsides=疼痛減輕;the flood subsides=洪水退去\n\
subsidize@@@subsidized housing=補貼住宅;subsidize farmers=補助農民;government-subsidized=政府補助的\n\
subsidy@~ for N=給…的補助:farmers;~ on N=對…的補貼:rice@@government subsidies=政府補助\n\
subsistence@@@subsistence farming=自給農業\n\
substance@@@chemical substances=化學物質;a harmful substance=有害物質;substance abuse=藥物濫用\n\
substantial@@@a substantial amount of=大量的;a substantial increase=大幅增加;a substantial meal=豐盛的一餐\n\
substantially@@@substantially increase=大幅增加;substantially different=大不相同\n\
substitute@~ A for B=用 A 代替 B:honey for sugar;~ for N=代替:the teacher;~ for N=…的替代品:meat@@a substitute teacher=代課老師@substitute 新 for 舊；replace 舊 with 新，順序相反\n\
substitution@~ of N for N=用…取代…:honey, sugar@@@substitution of A for B ＝用 A 取代 B\n\
subtle@@@a subtle difference=細微的差別;a subtle hint=含蓄的暗示@b 不發音\n\
subtract@~ N from N=從…減去:five, ten\n\
subtropical@@@a subtropical climate=亞熱帶氣候\n\
suburb@in the ~s=在郊區:live;a ~ of N=…的郊區:Taipei\n\
suburban@@@suburban areas=郊區;suburban life=郊區生活\n\
subway@by ~=搭地鐵@@take the subway=搭地鐵;a subway station=地鐵站;a subway map=地鐵圖\n\
succeed@~ in N/Ving=在…成功:life, passing the exam;~ sb. as N=接替某人當:president;~ to N=繼承:the throne@@nothing succeeds like success=一事成百事成@succeed in Ving，不接 to V\n\
success@~ in N/Ving=在…的成功:business, finding a job;with ~=成功地;without ~=未成功@be a ~=是個成功的人／事@achieve success=獲得成功;the key to success=成功的關鍵;a great success=巨大的成功;have success in=在…成功;failure is the mother of success=失敗為成功之母\n\
successful@~ in N/Ving=在…成功:business, finding a job;~ at N=在…成功:her job@@a successful career=成功的事業;highly successful=非常成功;prove successful=結果成功\n\
successfully@@@successfully complete=成功完成;successfully V=成功地做\n\
succession@in ~=連續:three times;a ~ of N=一連串:problems\n\
successive@@@three successive years=連續三年@successive 連續的；successful 成功的\n\
successor@~ to N=…的繼任者:the king@@name a successor=指定繼任者\n\
such@~ as N=例如:apples, dogs;~ N as N=像…這樣的…:this@~ a adj. N that S V=如此…以至於…@as such=本身、因此;such is life=人生就是如此;no such thing=沒有這種事;in such a way=以這樣的方式@such + a + adj. + N；so + adj. + a + N\n\
suck@~ up N=吸起:the water;~ N in=吸入:air\n\
sudden@all of a ~=突然@@a sudden change=突然的變化;a sudden death=猝死;a sudden stop=急停\n\
suddenly@@@suddenly realize=突然明白;stop suddenly=突然停下;suddenly appear=突然出現\n\
sue@~ sb. for N=因…控告某人:damages, copying his work@@sue a company=告一間公司\n\
suffer@~ from N=受…之苦、罹患:a cold, stress, depression@@suffer an injury=受傷;suffer a loss=遭受損失;suffer greatly=深受其苦;suffer the consequences=承受後果@疾病、痛苦用 suffer from；損失、傷害直接接受詞\n\
suffering@@@human suffering=人類的苦難;pain and suffering=痛苦\n\
sufficient@~ for N=足夠…:the trip, everyone@~ to V=足以做@sufficient evidence=足夠的證據;self-sufficient=自給自足的\n\
suffocate@@@suffocate to death=窒息而死\n\
sugar@@@blood sugar=血糖;add sugar=加糖;high in sugar=含糖量高;sugar-free=無糖的\n\
sugarcane@@@sugarcane juice=甘蔗汁\n\
suggest@~ N to sb.=向某人建議:me@~ Ving=建議做;~ that S (should) V=建議…;~ that S V=顯示、暗示…@suggest an idea=提出想法;evidence suggests that=證據顯示…;as the name suggests=顧名思義@「建議」用 that S (should) V 原形；「顯示、暗示」照一般時態；不說 suggest sb. to V\n\
suggestion@~ for N=對…的建議:the party;~ about N=關於…的建議:the plan;at sb.'s ~=依某人的建議@~ that S (should) V=…的建議@make a suggestion=提建議;be open to suggestions=願意接受建議\n\
suicidal@@@suicidal thoughts=自殺念頭\n\
suicide@@@commit suicide=自殺;suicide prevention=自殺防治\n\
suit@~ N to N=使…適合:the occasion;be suited to N=適合:the job;be suited for N=適合:teaching@@a space suit=太空衣;follow suit=照著做;suit yourself=隨你便;a business suit=西裝;suit one's needs=符合需求;suit sb. well=很適合某人\n\
suitability@~ for N=對…的適合度:the job\n\
suitable@~ for N=適合:children, the job@it is ~ to V=做…是合適的@a suitable place=合適的地點;suitable for all ages=老少咸宜;find a suitable job=找到合適的工作\n\
suitably@@@suitably dressed=穿著合適的\n\
suitcase@@@pack a suitcase=打包行李箱;unpack one's suitcase=打開行李;a heavy suitcase=沉重的行李箱\n\
suite@~ of N=一套…:rooms, furniture@@a hotel suite=飯店套房;the presidential suite=總統套房;a software suite=軟體套組\n\
sum@~ of N=一筆…；總和:money;in ~=總之;~ up=總結@@a large sum of money=一大筆錢;dim sum=港式點心;to sum up=總而言之\n\
summarize@~ N in N=用…摘要:one sentence@to ~=總結來說@summarize the main idea=摘要大意\n\
summary@~ of N=…的摘要:the article;in ~=總之@@write a summary=寫摘要;a brief summary=簡短的摘要\n\
summer@in (the) ~=在夏天@@summer vacation=暑假;a summer camp=夏令營;a summer job=暑期工作\n\
summit@at the ~=在山頂@@reach the summit=登上山頂;a summit meeting=高峰會\n\
summon@~ sb. to N=傳喚某人到:court;~ up N=鼓起:courage@@summon help=求助\n\
sun@under the ~=天下間;in the ~=在陽光下@@the sun rises=太陽升起;the sun sets=太陽下山;everything under the sun=世間萬物;soak up the sun=曬太陽;sunscreen=防曬乳\n\
sunday@on Sunday=在星期日;on Sunday N=在星期日…:morning, night@@every Sunday=每個星期日;next Sunday=下星期日@next、last、every 前面不加 on\n\
sunglass@@@a pair of sunglasses=一副太陽眼鏡@用複數 sunglasses\n\
sunlight@in the ~=在陽光下@@direct sunlight=陽光直射;exposure to sunlight=曝曬陽光@不可數\n\
sunny@@@a sunny day=晴天;sunny side up=只煎一面的荷包蛋;look on the sunny side=樂觀看待\n\
sunset@at ~=在日落時@@watch the sunset=看日落;a beautiful sunset=美麗的夕陽\n\
sunshine@in the ~=在陽光下@@bright sunshine=燦爛陽光;hours of sunshine=日照時數@不可數\n\
super@@@a super star=超級巨星;super easy=超級簡單;super hero=超級英雄\n\
superb@@@a superb performance=精湛的表演\n\
superficial@@@a superficial understanding=膚淺的了解;a superficial wound=皮肉傷\n\
superficially@@@superficially similar=表面上相似的\n\
superfluous@@@superfluous details=多餘的細節\n\
superhero@@@a superhero movie=超級英雄電影\n\
superhuman@@@superhuman strength=超人的力量\n\
superintendent@@@a school superintendent=學校督學;a police superintendent=警司\n\
superior@~ to N=比…好:others, the old one;~ in N=在…方面較優:quality@@feel superior to=自覺比…優越;of superior quality=品質優良@用 to，不用 than\n\
superiority@~ over N=勝過…的優勢:rivals;~ to N=比…優越:others@@a sense of superiority=優越感\n\
supermarket@at the ~=在超市@@go to the supermarket=去超市;a local supermarket=當地超市\n\
superstition@~ about N=關於…的迷信:the number four@@an old superstition=古老的迷信\n\
superstitious@~ about N=對…迷信:black cats@@superstitious beliefs=迷信\n\
supervise@@supervise sb. in Ving=監督某人做@supervise the children=看管孩子\n\
supervision@under the ~ of sb.=在某人的監督下:a teacher@@without supervision=無人監督\n\
supervisor@@@one's immediate supervisor=直屬主管\n\
supper@for ~=當晚餐@@have supper=吃晚餐;the Last Supper=最後的晚餐\n\
supplement@~ to N=…的補充:the diet;~ N with N=用…補充:vitamins@@a dietary supplement=營養補充品\n\
supplier@~ of N=…的供應商:food@@a major supplier=主要供應商\n\
supply@~ of N=…的供應:water;~ sb. with N=供應某人:food, water;~ N to sb.=供應給某人:the city;in short ~=短缺@@a water supply=供水;supply and demand=供需;medical supplies=醫療用品;school supplies=文具用品;run out of supplies=用品耗盡@supply 人 with 物＝supply 物 to 人\n\
support@~ for N=對…的支持:the plan, the poor;be ~ed by N=由…支持:the government;in ~ of N=支持:the idea;~ sb. in N=在…上支持某人:his decision@@financial support=經濟支援;support one's family=養家;emotional support=情感支持;technical support=技術支援;gain support=獲得支持;strongly support=大力支持\n\
supporter@~ of N=…的支持者:the team, the party@@a strong supporter=堅定的支持者\n\
supportive@~ of N=支持:her husband, the idea@@a supportive family=支持你的家庭;supportive parents=給予支持的父母\n\
suppose@be ~d to V=應該、被期待做@~ that S V=假設、猜想…;be not ~d to V=不該做@I suppose so=我想是吧;Supposing that=假設…@be supposed to V＝should\n\
supposedly@@S supposedly V=據說…@a supposedly safe place=據說安全的地方\n\
suppress@@@suppress one's anger=壓抑怒氣;suppress a smile=忍住笑;suppress the news=封鎖消息\n\
suppression@~ of N=對…的壓制:free speech@@the suppression of evidence=隱匿證據\n\
supreme@@@the Supreme Court=最高法院;supreme power=至高的權力\n\
sure@~ of N=確定:success, himself;~ about N=對…確定:the answer;for ~=確定地@be ~ to V=一定要做;~ that S V=確定…;make ~ that S V=確保…@make sure=確認;sure enough=果然;to be sure=當然;feel sure=確信@be sure of 主觀確信；be sure to V 一定會\n\
surely@@@slowly but surely=緩慢但穩定地;surely not=不會吧\n\
surf@@@surf the Internet=上網;go surfing=去衝浪;a surf board=衝浪板\n\
surface@~ of N=…的表面:the water, the moon;on the ~=表面上;to the ~=到表面@@below the surface=在表面之下;scratch the surface=只觸及皮毛;the earth's surface=地球表面\n\
surge@~ in N=…的激增:demand, prices@@a surge of anger=一陣怒火\n\
surgeon@@@a plastic surgeon=整形外科醫生;a heart surgeon=心臟外科醫生;a brain surgeon=腦外科醫生\n\
surgery@~ on N=…的手術:his heart;in ~=手術中@@have surgery=動手術;undergo surgery=接受手術;plastic surgery=整形手術;heart surgery=心臟手術@「手術」不可數\n\
surgical@@@a surgical mask=醫療口罩;a surgical operation=外科手術\n\
surname@@@a common surname=常見的姓\n\
surpass@~ N in N=在…上勝過:size, number@@surpass expectations=超越期望\n\
surplus@~ of N=過剩的:food@@a trade surplus=貿易順差@反義字 shortage、deficit\n\
surprise@to one's ~=令某人驚訝的是;by ~=出其不意:take;in ~=驚訝地;~ sb. with N=用…使某人驚喜:a gift@it is no ~ that S V=…並不意外;be ~d to V=很驚訝做@a pleasant surprise=意外的驚喜;come as a surprise=令人意外;take sb. by surprise=使某人措手不及;a surprise party=驚喜派對;what a surprise=真意外\n\
surprised@~ at N=對…驚訝:the news, his reaction;~ by N=被…驚訝到:the gift@~ to V=很驚訝做;~ that S V=驚訝於…@look surprised=看起來驚訝;pleasantly surprised=又驚又喜@人用 surprised，事物用 surprising\n\
surprising@~ that S V=…令人驚訝@@a surprising result=令人驚訝的結果;it is not surprising that=難怪\n\
surprisingly@@@not surprisingly=不意外地;surprisingly good=出乎意料地好\n\
surrender@~ to N=向…投降:the enemy;~ N to N=把…交給:the gun, the police@@refuse to surrender=拒絕投降\n\
surround@be surrounded by N=被…圍繞:trees, friends;be surrounded with N=被…圍繞:problems@@the surrounding area=周圍地區\n\
surroundings@in … ~=在…環境中:pleasant, new@@natural surroundings=自然環境;be aware of one's surroundings=注意四周@恆用複數\n\
surveillance@under ~=受監視:the house is@@surveillance cameras=監視器\n\
survey@~ of N=對…的調查:1,000 students;~ on N=關於…的調查:eating habits@@conduct a survey=做調查;according to a survey=根據一項調查\n\
survival@~ of N=…的生存:the fittest, the species;~ in N=在…中存活:the wild@@a fight for survival=為生存奮鬥;the survival rate=存活率;the survival of the fittest=適者生存;survival skills=求生技能\n\
survive@~ in N=在…中存活:the wild;~ on N=靠…存活:rice and water;~ N=從…中倖存:the crash, the war@@survive the accident=在意外中生還;struggle to survive=掙扎求生;barely survive=勉強倖存@「倖存」可直接接事件，不加 from\n\
survivor@~ of N=…的倖存者:the crash@@the sole survivor=唯一的倖存者\n\
susceptible@~ to N=易受…影響:colds, flattery@@be highly susceptible=非常容易受影響\n\
suspect@~ sb. of N/Ving=懷疑某人（做壞事）:murder, stealing@~ that S V=覺得可能…@a murder suspect=謀殺嫌犯@suspect 覺得「有」；doubt 覺得「沒有」\n\
suspend@~ sb. from N=使某人停學、停職:school, work;be suspended from N=懸掛在:the ceiling@@suspend a license=吊扣執照;suspension bridge=吊橋\n\
suspense@in ~=懸著心:keep sb.@@a suspense novel=懸疑小說\n\
suspension@~ from N=停學、停職:school@@a suspension bridge=吊橋\n\
suspicion@~ about N=對…的懷疑:his motives;on ~ of N=因涉嫌…:murder;under ~=受到懷疑@@arouse suspicion=引起懷疑;be above suspicion=無可懷疑\n\
suspicious@~ of N=對…起疑:strangers, his motives;~ about N=對…懷疑:the offer@@a suspicious package=可疑包裹;suspicious behavior=可疑行為\n\
suspiciously@@@act suspiciously=行跡可疑;look suspiciously at=懷疑地看\n\
sustain@@@sustain life=維持生命;sustain an injury=受傷;sustainable development=永續發展\n\
sustainable@@@sustainable development=永續發展;sustainable energy=永續能源\n\
swallow@~ N up=吞沒:the village@@swallow a pill=吞藥丸;swallow one's pride=放下自尊\n\
swamp@be ~ed with N=被…淹沒、忙不過來:work, letters@@a mangrove swamp=紅樹林沼澤;drain the swamp=排乾沼澤；清除腐敗\n\
swampy@@@swampy land=沼澤地\n\
swan@@@Swan Lake=天鵝湖;a swan song=告別作;a black swan=黑天鵝\n\
swap@~ N for N=用…換…:his lunch, a cookie;~ N with sb.=跟某人交換:seats, me@@swap places=交換位置;swap stories=交換故事\n\
swarm@~ of N=一大群:bees, tourists;~ with N=擠滿:tourists@@swarm into=湧入\n\
sway@under the ~ of N=在…的支配下:the king;~ in N=在…中搖曳:the wind@@hold sway over=支配;be swayed by=被…左右\n\
swear@~ at sb.=咒罵某人:the driver;~ to N=對…發誓:God@~ to V=發誓做;~ that S V=發誓…@swear words=髒話@三態 swear-swore-sworn\n\
sweat@@@sweat a lot=流很多汗;break into a sweat=冒汗;no sweat=小事一樁\n\
sweater@@@a wool sweater=羊毛衣;knit a sweater=織毛衣;put on a sweater=穿上毛衣\n\
sweaty@@@sweaty hands=冒汗的手\n\
sweep@~ up N=掃起來:the leaves;~ through N=席捲:the city@@sweep the floor=掃地;sweep sb. off their feet=使某人傾倒@三態 sweep-swept-swept\n\
sweet@~ to sb.=對某人貼心:me@it is ~ of sb. to V=某人做…真貼心@sweet dreams=祝好夢;have a sweet tooth=愛吃甜食;short and sweet=簡短扼要;sweet potatoes=地瓜\n\
sweeten@~ N with N=用…使變甜:tea, honey@@sweeten the deal=增加誘因\n\
sweetness@@@the sweetness of=…的甜味\n\
swell@~ up=腫起來@@swell with pride=充滿驕傲@三態 swell-swelled-swollen\n\
swift@@be swift to V=很快就做@a swift response=迅速的回應\n\
swiftly@@@act swiftly=迅速行動;move swiftly=迅速移動\n\
swim@~ in N=在…游泳:the sea;~ across N=游過:the lake@@go swimming=去游泳;swim against the tide=逆流而上@三態 swim-swam-swum\n\
swimmer@@@a strong swimmer=泳技好的人\n\
swimsuit@@@wear a swimsuit=穿泳衣;a one-piece swimsuit=連身泳衣\n\
swing@~ from N=在…擺盪:tree to tree@@in full swing=正熱烈進行@三態 swing-swung-swung\n\
swipe@~ at N=揮打:the ball@@swipe a card=刷卡;swipe left=向左滑\n\
swirl@~ around=旋轉、環繞@@swirling snow=飛旋的雪\n\
switch@~ to N=換成:another brand, English;~ from A to B=從 A 換成 B:tea to coffee;~ on N=打開:the light;~ off N=關掉:the TV@@switch sides=倒戈;switch seats=換座位;make the switch=改換\n\
swoon@~ over N=為…神魂顛倒:the singer\n\
sword@@@a double-edged sword=雙面刃;cross swords with=與…交鋒;draw one's sword=拔劍\n\
syllable@@@the first syllable=第一音節;a stressed syllable=重音節;in words of one syllable=用簡單的話\n\
syllabus@on the ~=在教學大綱上@@a course syllabus=課程大綱\n\
symbol@~ of N=…的象徵:love, peace, power;~ for N=…的符號:oxygen;as a ~ of N=作為…的象徵:love, peace@@a status symbol=身分象徵;a national symbol=國家象徵;symbolic meaning=象徵意義\n\
symbolic@~ of N=象徵:hope@@a symbolic gesture=象徵性的舉動\n\
symbolize@@@symbolize peace=象徵和平\n\
symmetry@@@perfect symmetry=完美對稱;the symmetry of=…的對稱\n\
sympathetic@~ to N=對…同情、支持:the cause;~ toward sb.=對某人同情:the victims@@a sympathetic listener=善解人意的傾聽者\n\
sympathetically@@@nod sympathetically=同情地點頭\n\
sympathize@~ with N=同情、贊同:the victims, his views\n\
sympathy@~ for sb.=對某人的同情:the victims, the poor;in ~ with N=贊同:their cause;out of ~=出於同情@@express one's sympathy=表達慰問;have sympathy for=同情…\n\
symphony@@@a symphony orchestra=交響樂團;Beethoven's Ninth Symphony=貝多芬第九號交響曲;compose a symphony=創作交響曲\n\
symptom@~ of N=…的症狀:flu, depression@@show symptoms of=出現…症狀;relieve symptoms=緩解症狀\n\
syndrome@@@Down syndrome=唐氏症;the Stockholm syndrome=斯德哥爾摩症候群;empty nest syndrome=空巢症候群\n\
synonym@~ for N=…的同義字:happy@@@反義是 antonym\n\
synthesis@~ of N=…的綜合:two ideas@@protein synthesis=蛋白質合成\n\
synthetic@@@synthetic materials=合成材料\n\
syrup@@@maple syrup=楓糖漿;cough syrup=咳嗽糖漿;corn syrup=玉米糖漿\n\
system@~ of N=…的制度、系統:government, transportation;~ for N=…的系統:sorting data@@the immune system=免疫系統;the education system=教育制度;the solar system=太陽系;an operating system=作業系統;a legal system=法律制度;a security system=保全系統\n\
systematic@@@a systematic approach=有系統的方法\n\
systematically@@@systematically collect=有系統地收集;work systematically=有條理地工作\n\
table@at the ~=在桌邊、用餐中;on the ~=在桌上@@a kitchen table=餐桌;set the table=擺餐具;clear the table=收桌子;table manners=餐桌禮儀;turn the tables=扭轉局勢\n\
tablecloth@@@a white tablecloth=白桌布\n\
tablespoon@@@a tablespoon of sugar=一大匙糖\n\
tablet@@@a tablet computer=平板電腦;take a tablet=吃一錠藥\n\
tabloid@@@a tabloid newspaper=小報\n\
taboo@~ on/against N=對…的禁忌:the topic@@break a taboo=打破禁忌;a taboo subject=禁忌話題\n\
tackle@@@tackle a problem=處理問題;tackle climate change=應對氣候變遷\n\
tactic@@@change tactics=改變策略;delaying tactics=拖延戰術;scare tactics=恐嚇手段\n\
tag@~ N with N=給…貼標籤:the box, a name@tag along=跟著去@a price tag=價格標籤;a name tag=名牌\n\
tail@@@wag its tail=搖尾巴;heads or tails=正面或反面;turn tail=逃跑\n\
tailor@~ N to N=使…配合:the course, your needs@@tailor-made=量身訂做的\n\
take@~ in N=吸收、理解:information;~ care of N=照顧、處理:the baby;~ off N=脫下；（飛機）起飛:his shoes;~ after sb.=像（長輩）:his father;~ over N=接管:the company;~ up N=開始學；占（空間、時間）:golf, space;~ N for N=把…誤認為:his brother;~ part in N=參加:the contest;~ on N=承擔；呈現:a job;~ out N=拿出:his phone;~ to N=喜歡上；養成:her, reading@it ~s (sb.) time to V=做…花（某人）時間@take place=發生;take action=採取行動;take the initiative=採取主動;take pride in=以…為榮;take precautions=採取預防措施;take a toll on=對…造成損害;take advantage of=利用;take N into account=把…納入考慮;take a picture=拍照;take medicine=吃藥;take turns Ving=輪流做;take your time=慢慢來;take a break=休息;take N for granted=視為理所當然@三態 take-took-taken；事情當主詞用 take 花時間，人當主詞用 spend\n\
takeaway@@@a takeaway coffee=外帶咖啡;the main takeaway=主要重點@英式指外帶；美式 takeout\n\
tale@~ about N=關於…的故事:a prince@@a folk tale=民間故事;a tall tale=誇大不實的故事;a fairy tale=童話故事\n\
talent@~ in N=在…方面的才能:music;~ for N/Ving=…的天分:music, drawing@@have a talent for=有…的天分;a talent show=才藝表演;hidden talents=隱藏的才能\n\
talented@~ in N=在…有天分:music;~ at N/Ving=擅長:drawing@@a talented singer=有才華的歌手\n\
talk@~ to sb.=跟某人說話:him;~ about N=談論:the movie;~ with sb.=和某人談話:my parents;~ sb. into Ving=說服某人做:buying it;~ sb. out of Ving=勸某人別做:quitting;~ over N=商量:the problem;~ back=頂嘴@@give a talk=演講;small talk=閒聊;talk behind sb.'s back=在背後說人閒話;talk show=脫口秀\n\
talkative@@@a talkative person=健談的人\n\
tall@@@a tall tale=誇大的故事;a tall building=高樓;stand tall=抬頭挺胸;how tall=多高@人、樹、建築用 tall；山用 high\n\
tame@@@tame a lion=馴服獅子;a tame animal=溫馴的動物\n\
tan@@@get a tan=曬成古銅色;tanned skin=古銅色皮膚;a deep tan=深古銅色\n\
tangerine@@@peel a tangerine=剝橘子\n\
tangible@@@tangible benefits=實質的好處;tangible evidence=具體證據\n\
tangle@@@get tangled up=糾結在一起\n\
tank@@@a fish tank=魚缸;a gas tank=油箱\n\
tap@~ on N=輕敲:the door, the shoulder;~ into N=善用:resources@@tap water=自來水;tap one's feet=用腳打拍子\n\
tape@~ N to N=把…用膠帶貼在:the wall@@a tape recorder=錄音機;red tape=繁文縟節;tape measure=捲尺;on tape=錄下來\n\
tar@@@a tar road=柏油路;cigarette tar=香菸焦油\n\
target@~ of N=…的目標、對象:criticism, attack;~ N at N=把…鎖定:teenagers;on ~=達標中@@a target audience=目標觀眾;set a target=設定目標;meet a target=達到目標;hit the target=命中目標\n\
tariff@~ on N=對…的關稅:imports@@impose a tariff=課徵關稅\n\
task@~ of Ving=做…的任務:cleaning up@@carry out a task=執行任務;complete a task=完成任務;a difficult task=艱難的任務;take on a task=承擔任務;multitask=一心多用\n\
taste@~ of N=有…味:garlic;~ like N=嚐起來像:chicken;~ in N=對…的品味:music, clothes;~ for N=對…的喜好:adventure;in bad ~=沒品味、不得體@~ adj.=嚐起來…@have good taste=有品味;taste delicious=很好吃;there is no accounting for taste=人各有所好;sense of taste=味覺@連綴動詞接形容詞\n\
tasteful@@@tasteful decoration=有品味的裝潢\n\
tasteless@@@tasteless food=沒味道的食物;a tasteless joke=低俗的笑話\n\
tasty@@@tasty food=美味的食物\n\
tattered@@@tattered clothes=破爛的衣服\n\
tattoo@@@get a tattoo=刺青;a tattoo artist=刺青師\n\
tax@~ on N=…的稅:cigarettes, luxury goods@@pay taxes=繳稅;income tax=所得稅;raise taxes=加稅;tax-free=免稅的;impose a tax on=對…課稅\n\
taxation@@@a system of taxation=稅制\n\
taxi@by ~=搭計程車@@take a taxi=搭計程車;a taxi driver=計程車司機;call a taxi=叫計程車\n\
tea@@@green tea=綠茶;black tea=紅茶;a cup of tea=一杯茶;not my cup of tea=不合我胃口;make tea=泡茶;afternoon tea=下午茶;bubble tea=珍珠奶茶\n\
teach@~ N to sb.=教…給某人:children;~ sb. about N=教某人關於:history@~ sb. to V=教某人做;~ sb. how to V=教某人如何…;~ sb. N=教某人…@teach sb. a lesson=給某人教訓;teach oneself=自學;teach at a school=在學校任教@三態 teach-taught-taught\n\
teacher@@@an English teacher=英文老師;a teacher of=教…的老師;Teachers' Day=教師節;a homeroom teacher=導師\n\
team@~ of N=一隊…:doctors;on a ~=在隊上;~ up with sb.=與某人合作:his friend@@a research team=研究團隊;a basketball team=籃球隊;teamwork=團隊合作;team spirit=團隊精神;a team player=有團隊精神的人;make the team=入選球隊\n\
teammate@@@support one's teammates=支持隊友\n\
teamwork@@@good teamwork=良好的團隊合作;teamwork skills=團隊合作能力;through teamwork=透過團隊合作@不可數\n\
teapot@@@a clay teapot=陶壺;a storm in a teapot=小題大作\n\
tear@in ~s=流著淚;~ N into N=把…撕成:pieces;~ down N=拆除:the building;~ up N=撕碎:the letter;~ N apart=把…撕開、拆散@@burst into tears=突然大哭;shed tears=流淚;be moved to tears=感動落淚;be close to tears=快哭了@撕：tear-tore-torn\n\
tease@~ sb. about N=拿…取笑某人:his hair\n\
tech@@@a tech company=科技公司;high-tech products=高科技產品;the tech industry=科技業\n\
technical@@@technical support=技術支援;technical problems=技術問題;technical terms=專業術語\n\
technically@@@technically possible=技術上可行的;technically speaking=嚴格來說\n\
technician@@@a lab technician=實驗室技術員;a computer technician=電腦技術人員\n\
technique@~ for N/Ving=…的技巧:painting, saving time@@a teaching technique=教學技巧;master a technique=精通一項技術\n\
technological@@@technological advances=科技進步;technological innovation=科技創新\n\
technology@@@modern technology=現代科技;information technology=資訊科技;advances in technology=科技的進步;the latest technology=最新科技;science and technology=科學與科技\n\
tedious@@@a tedious job=乏味的工作;long and tedious=冗長乏味\n\
teen@@@a teen idol=青少年偶像;teen magazines=青少年雜誌;teen years=青少年時期\n\
teenage@@@a teenage girl=十幾歲的女孩;teenage years=青少年時期\n\
teenager@as a ~=青少年時期@@popular among teenagers=受青少年歡迎;teenage years=青少年時期\n\
teens@in one's ~=在十幾歲時@@early teens=十三四歲;late teens=十八九歲\n\
telecommunication@@@the telecommunications industry=電信業\n\
telecommunications@@@the telecommunications industry=電信業;a telecommunications company=電信公司\n\
telegram@@@send a telegram=發電報\n\
telegraph@@@send a telegraph=發電報;a telegraph pole=電線桿\n\
telephone@by ~=用電話;on the ~=在講電話@@a telephone call=一通電話;a telephone number=電話號碼;answer the telephone=接電話\n\
telescope@through a ~=用望遠鏡@@a space telescope=太空望遠鏡;the Hubble telescope=哈伯望遠鏡\n\
televise@@@a televised debate=電視辯論;be televised live=電視直播\n\
television@on ~=在電視上@@watch television=看電視;turn on the television=打開電視@看電視用 watch\n\
tell@~ A from B=分辨 A 和 B:one twin from the other;~ sb. about N=告訴某人關於:the trip;~ N to sb.=告訴某人:me;~ sb. off=責罵某人@~ sb. to V=叫某人做;~ sb. that S V=告訴某人…;~ the difference between A and B=分辨 A 和 B@tell a story=說故事;tell a lie=說謊;tell the truth=說實話;to tell the truth=老實說;tell time=看時鐘;tell jokes=講笑話;I told you so=我早就說過@tell 後面直接接人；say 要加 to\n\
teller@@@a bank teller=銀行出納員;a fortune teller=算命師;a story teller=說故事的人\n\
temper@@@lose one's temper=發脾氣;keep one's temper=忍住脾氣;have a bad temper=脾氣不好\n\
temperament@@@an artistic temperament=藝術家氣質;a calm temperament=沉穩的性情\n\
temperature@at a ~ of N=在…的溫度:30°C;~ of N=…的溫度:the water@@temperature change=溫度變化;take one's temperature=量體溫;room temperature=室溫;body temperature=體溫;the temperature rises=溫度上升;have a temperature=發燒\n\
temple@@@a Buddhist temple=佛寺;visit a temple=參拜寺廟;an ancient temple=古廟\n\
tempo@@@a fast tempo=快節奏\n\
temporarily@@@temporarily closed=暫停營業;temporarily unavailable=暫時無法使用\n\
temporary@@@a temporary job=臨時工作;a temporary solution=暫時的解決辦法\n\
tempt@~ sb. into Ving=誘使某人做:buying more;~ sb. with N=用…誘惑某人:food@~ sb. to V=引誘某人做;be ~ed to V=很想做@a tempting offer=誘人的條件\n\
temptation@~ of N=…的誘惑:money@~ to V=做…的誘惑@resist temptation=抗拒誘惑;give in to temptation=屈服於誘惑\n\
tenant@@@tenants and landlords=房客與房東;a sitting tenant=現有租戶;a tenant farmer=佃農\n\
tend@~ toward N=傾向於:violence@~ to V=往往會、傾向做@tend to be=往往是…\n\
tendency@~ toward N=…的傾向:violence, depression@have a ~ to V=有做…的傾向\n\
tender@@@tender meat=嫩肉;tender loving care=溫柔的關愛\n\
tenderly@@@hold sb. tenderly=溫柔地抱\n\
tenfold@@@increase tenfold=增加十倍;a tenfold increase=十倍成長\n\
tennis@@@play tennis=打網球;a tennis court=網球場;a tennis player=網球選手\n\
tense@@@feel tense=感到緊張;a tense situation=緊張的局勢;the past tense=過去式\n\
tension@~ between A and B=A 與 B 的緊張關係:the two countries@@reduce tension=緩和緊張;ease the tension=緩解緊張氣氛;racial tension=種族緊張\n\
tent@@@pitch a tent=搭帳篷;put up a tent=搭帳篷;sleep in a tent=睡帳篷\n\
tentative@@@a tentative plan=暫定的計畫;a tentative conclusion=初步結論\n\
tentatively@@@tentatively planned=暫定的;tentatively agree=暫時同意\n\
term@~ for N=…的說法:this disease;in ~s of N=就…而言:money, quality;in the long ~=長期來看;in the short ~=短期內;on good ~s with sb.=與某人關係好:his neighbors@be ~ed N=被稱為…@long-term=長期的;come to terms with=接受（事實）;a technical term=專業術語;term paper=學期報告\n\
terminal@@@terminal cancer=末期癌症;an airport terminal=航廈;a bus terminal=公車總站\n\
terminate@@@terminate a contract=終止合約;terminate a pregnancy=終止妊娠\n\
terminology@@@medical terminology=醫學術語;technical terminology=專業術語\n\
terrace@on the ~=在露臺上@@a roof terrace=屋頂露臺;terraced fields=梯田\n\
terrible@~ at N/Ving=很不擅長:math, singing@@a terrible mistake=嚴重的錯誤;feel terrible about=對…感到內疚;terrible weather=惡劣的天氣\n\
terribly@@@terribly sorry=非常抱歉;miss sb. terribly=非常想念某人;go terribly wrong=大錯特錯\n\
terrific@@@a terrific idea=很棒的點子;do a terrific job=做得非常好@terrific 很棒的；terrible、horrible 才是糟糕的\n\
terrified@~ of N/Ving=很怕:spiders, flying@~ to V=不敢做\n\
terrify@be terrified of N=極害怕:dogs;be terrified by N=被…嚇壞:the noise@be terrified to V=很怕做\n\
terrifying@@@a terrifying experience=可怕的經驗\n\
territorial@@@territorial waters=領海;a territorial dispute=領土爭端;territorial animals=有地盤性的動物\n\
territory@@@one's own territory=自己的地盤;enemy territory=敵方領土\n\
terror@in ~=驚恐地;~ of N=對…的恐懼:the dark@@a terror attack=恐怖攻擊\n\
terrorism@@@fight terrorism=打擊恐怖主義;an act of terrorism=恐怖行動\n\
terrorist@@@a terrorist attack=恐怖攻擊;a terrorist group=恐怖組織\n\
test@~ on N=…的測驗:grammar;~ for N=檢測…:the virus;~ N on N=用…測試:animals;~ sb. on N=考某人:vocabulary;~ positive for N=…檢測呈陽性:COVID-19@@test results=測驗結果;pass a test=考試及格;take a test=考試;fail a test=考不及格;a blood test=驗血;stand the test of time=經得起時間考驗;put N to the test=考驗…\n\
testament@~ to N=…的證明:his skill@@the Old Testament=舊約聖經\n\
testify@~ against sb.=作證指控某人:him;~ for sb.=為某人作證:his friend;~ to N=證明:the truth@~ that S V=作證說…\n\
testimony@~ to N=…的證明:his skill@@give testimony=作證;false testimony=偽證\n\
text@~ sb.=傳簡訊給某人:me@~ sb. that S V=傳訊息告訴某人…@send a text message=傳簡訊;a reading text=閱讀文章;full text=全文;text sb. back=回訊\n\
textbook@@@a textbook case=典型案例;an English textbook=英文課本\n\
textile@@@the textile industry=紡織業;a textile factory=紡織廠;cotton textiles=棉紡織品\n\
texture@@@a smooth texture=滑順的質地\n\
than@@@taller than=比…高;more than=超過;less than=少於;rather than=而不是;other than=除了…之外;no more than=只有\n\
thank@~s to N=多虧、由於:his help, the Internet;~ sb. for N/Ving=為…感謝某人:your help, coming@@thank you in advance=先謝謝你;thank goodness=謝天謝地;no, thanks=不用了，謝謝\n\
thankful@~ for N=對…感激:your help;~ to sb.=感激某人:my parents@be ~ that S V=慶幸…\n\
thankfully@@@thankfully, no one=幸好沒人\n\
that@so ~=以便；如此…以至於;now ~=既然;in ~=因為、在於@so … ~ S V=如此…以至於…;the fact ~ S V=…的事實@that is=也就是說;that's why=那就是為什麼;after that=之後@關代 that 前面不能有逗號或介係詞\n\
the@@the more..., the more...=越…就越…@the other=（兩者中）另一個;the same as=和…一樣;the rich=有錢人@第一次提到用 a，再提到用 the\n\
theater@at the ~=在戲院@@a movie theater=電影院;go to the theater=去看戲\n\
theatrical@@@a theatrical performance=戲劇演出\n\
theft@@@identity theft=身分盜用;car theft=偷車;be accused of theft=被控偷竊\n\
theme@~ of N=…的主題:the book, the story@@a theme park=主題樂園;the main theme=主旨\n\
then@@@since then=從那時起;by then=到那時;now and then=偶爾;then again=不過話說回來;back then=當時\n\
theology@@@study theology=讀神學;Christian theology=基督教神學\n\
theoretical@@@theoretical knowledge=理論知識@反義字 practical\n\
theorize@~ about N=對…提出理論:the origin of life@theorize that S V=推論…\n\
theory@~ of N=…理論:evolution;~ about N=關於…的理論:dreams;in ~=理論上@~ that S V=…的理論@put theory into practice=把理論付諸實踐\n\
therapeutic@@@a therapeutic effect=療效\n\
therapist@@@a speech therapist=語言治療師;a physical therapist=物理治療師;see a therapist=看治療師\n\
therapy@in ~=接受治療中;~ for N=…的治療:cancer@@music therapy=音樂治療;physical therapy=物理治療\n\
there@~ is no N/Ving=沒有…（可能）@~ be N Ving=有…正在做…@there is no doubt that=毫無疑問…;there you go=給你、就這樣;out there=在外面;here and there=到處\n\
thereafter@@@shortly thereafter=不久之後\n\
thereby@@S V, thereby Ving=…，因此（造成）…@@後面接 Ving，不接句子\n\
therefore@@S V. Therefore, S V.=…。因此…@@副詞，不能直接連接兩個句子，前面用句號或分號\n\
thermal@@@thermal energy=熱能;thermal underwear=保暖內衣\n\
thermometer@@@a digital thermometer=電子溫度計;the thermometer reads=溫度計顯示\n\
these@@@these days=最近;one of these=這些…之一;in these cases=在這些情況下\n\
thesis@~ on N=關於…的論文:modern art@@a thesis statement=主旨句;a master's thesis=碩士論文\n\
thick@@@a thick book=厚書;thick fog=濃霧;through thick and thin=同甘共苦;thick skin=臉皮厚\n\
thickly@@@thickly populated=人口稠密的\n\
thickness@in ~=厚度（多少）@@the thickness of=…的厚度\n\
thief@@@a car thief=偷車賊;catch a thief=抓小偷;as thick as thieves=非常要好@複數 thieves\n\
thigh@@@thigh muscles=大腿肌肉;chicken thigh=雞腿排\n\
thin@@@thin ice=薄冰；危險處境;thin air=稀薄空氣;get thinner=變瘦;thin hair=稀疏的頭髮\n\
thing@for one ~=首先、一則@the ~ is (that) S V=問題是…@the most important thing=最重要的事;certain things=某些事;as things stand=照目前情況;first things first=要事先做;the last thing=最不想要的事;do things=做事;make things worse=讓事情更糟;all things considered=整體考量\n\
think@~ of N/Ving=想到、考慮:a name, going abroad;~ about N/Ving=思考:the problem, moving;~ over N=仔細考慮:it;~ of A as B=把 A 視為 B:him as a friend;~ highly of N=看重:his work;~ up N=想出:an excuse;~ twice about N=對…三思:it@~ that S V=認為…;it is thought that S V=人們認為…@think ahead=事先考慮;think twice=三思;think outside the box=跳出框架思考;critical thinking=批判性思考;come to think of it=說起來;think carefully=仔細想@三態 think-thought-thought\n\
third@@@one third=三分之一;two thirds of=三分之二的…;the Third World=第三世界;third place=第三名\n\
thirst@~ for N=渴望:knowledge, adventure@@quench one's thirst=解渴;die of thirst=渴死\n\
thirsty@~ for N=渴望:knowledge@@feel thirsty=口渴\n\
this@@@this morning=今天早上;like this=像這樣;at this point=在這時候;this kind of=這種\n\
thorn@@@a thorn in one's side=眼中釘;sharp thorns=尖刺\n\
thorough@@@a thorough investigation=徹底的調查;a thorough understanding=透徹的了解\n\
thoroughly@@@thoroughly enjoy=非常喜愛;wash thoroughly=徹底清洗;thoroughly examined=徹底檢查\n\
those@~ who V=那些…的人@@one of those=那些…之一;in those days=在那個年代\n\
though@@~ S V=雖然@even though=儘管;as though=好像@不可再接 but；放句尾＝不過\n\
thought@~ of N/Ving=…的念頭:home, leaving;on second ~=仔細一想;in ~=沉思;~s on N=對…的想法:the plan@the ~ that S V=…的想法@lost in thought=陷入沉思;at the thought of=一想到…;give N some thought=考慮…;thought-provoking=發人深省的\n\
thoughtful@~ of sb.=某人真體貼:you@it is ~ of sb. to V=某人做…很體貼@a thoughtful gift=貼心的禮物\n\
thoughtfully@@@nod thoughtfully=若有所思地點頭\n\
thousand@~s of N=數千個:people, years@@ten thousand=一萬;a thousand times=一千次\n\
thread@@@a needle and thread=針線;lose the thread=跟不上思路;hang by a thread=岌岌可危\n\
threat@~ to N=對…的威脅:health, wildlife;~ of N=…的威脅:war, extinction;under ~=受到威脅@~ to V=要做…的威脅@pose a threat to=對…構成威脅;a death threat=死亡威脅\n\
threaten@~ sb. with N=用…威脅某人:a knife;be threatened by N=受到…威脅:pollution@~ to V=威脅要做@threatened species=受威脅物種;life-threatening=危及生命的\n\
threshold@on the ~ of N=即將…:a new era@@a pain threshold=忍痛程度\n\
thrift@@@a thrift shop=二手慈善商店\n\
thrill@be thrilled with N=對…很興奮:the gift;be thrilled at N=因…興奮:the news;be thrilled about N=對…興奮:the trip@be ~ed to V=很興奮能做@a thrilling experience=刺激的經驗\n\
thriller@@@a crime thriller=犯罪驚悚片;a psychological thriller=心理驚悚片\n\
thrilling@@@a thrilling ride=刺激的搭乘體驗;a thrilling game=緊張刺激的比賽\n\
thrive@~ on N=靠…茁壯、越…越起勁:hard work, pressure;~ in N=在…茁壯:warm climates@@a thriving business=興旺的生意\n\
throat@@@a sore throat=喉嚨痛;clear one's throat=清喉嚨;a lump in one's throat=哽咽\n\
throne@@@come to the throne=登基\n\
through@~ N/Ving=透過；穿過:hard work, the park, reading;go ~ N=經歷:a hard time;get ~ N=熬過:the exam;all ~ N=整個…期間:the night@@through thick and thin=不論甘苦;halfway through=進行到一半;see through=看穿、堅持到底;be through with=結束…、受夠…\n\
throughout@~ N=遍及；從頭到尾:the world, history, the year@@throughout history=縱觀歷史;throughout the country=全國各地;throughout one's life=一生中\n\
throw@~ away N=丟掉:the trash, a chance;~ N at N=把…（攻擊地）丟向:the dog;~ N to sb.=把…丟給:me;~ up=嘔吐;~ N into N=把…丟進:the river;~ out N=扔掉、趕出:old clothes@@throw a party=辦派對;throw a tantrum=發脾氣;throw light on=闡明…;within a stone's throw of=離…很近@丟去砸用 at；丟給用 to；三態 throw-threw-thrown\n\
thrust@~ N into N=把…塞進:money, his hand;~ N on sb.=把…強加給:the job@@@三態 thrust-thrust-thrust\n\
thumb@@@a rule of thumb=經驗法則;thumbs up=讚;all thumbs=笨手笨腳;have a green thumb=很會種植;thumb through=快速翻閱\n\
thunder@@@thunder and lightning=雷電;a clap of thunder=一聲雷;steal one's thunder=搶某人鋒頭;thunderous applause=如雷掌聲\n\
thunderstorm@@@a severe thunderstorm=強烈雷雨\n\
thursday@on Thursday=在星期四;on Thursday N=在星期四…:morning, night@@every Thursday=每個星期四;next Thursday=下星期四@next、last、every 前面不加 on\n\
thus@@~ Ving=因而…@thus far=到目前為止@副詞，不是連接詞\n\
tick@~ off N=勾選:names@@time is ticking=時間一分一秒過去\n\
ticket@~ to N=…的票:the concert, Tokyo;~ for N=…的票；罰單:the show, speeding@@book a ticket=訂票;a one-way ticket=單程票;a round-trip ticket=來回票;get a ticket=收到罰單;a speeding ticket=超速罰單\n\
tickle@@@tickle one's feet=搔腳底癢\n\
tide@~ of N=…的潮流:change;~ sb. over=幫某人度過（難關）@@high tide=漲潮;go against the tide=反潮流;turn the tide=扭轉局勢\n\
tidy@~ up N=整理乾淨:the room@@neat and tidy=整齊乾淨;keep sth. tidy=保持整潔\n\
tie@~ N to N=把…綁在:the tree;~ N with N=用…綁:a rope;~ up N=綁好；使忙碌:his hair;be tied to N=與…有關聯:the job;~ for N=並列:first place;~s with N=與…的關係:China@@tie the knot=結婚;family ties=家庭關係;tie one's shoes=綁鞋帶;break ties with=與…斷絕關係;close ties=密切關係\n\
tiger@@@a paper tiger=紙老虎;a tiger mom=虎媽;an endangered tiger=瀕危老虎\n\
tight@~ on N=…很緊:budget, time@@a tight schedule=行程很滿;hold tight=抓緊;on a tight budget=預算吃緊\n\
tighten@@@tighten one's belt=勒緊褲帶、省錢;tighten the rules=把規定變嚴\n\
tightly@@@hold tightly=緊緊握住;tightly closed=緊閉的;tightly packed=塞得滿滿的\n\
tile@@@roof tiles=屋瓦;floor tiles=地磚;a tile floor=磁磚地板\n\
till@~ N=直到:midnight, now@~ S V=直到…為止@from morning till night=從早到晚;till then=到那時@比 until 口語\n\
tilt@~ N to N=把…傾向:his head, one side\n\
timber@@@timber trade=木材貿易;a timber company=木材公司@不可數\n\
time@on ~=準時;in ~ for N=及時趕上:dinner;at the same ~=同時;from ~ to ~=偶爾;at ~s=有時;by the ~ S V=到…的時候（已經）;ahead of ~=提早;behind the ~s=落伍;at one ~=曾經;in no ~=立刻;for the ~ being=暫時;~ for N=…的時間:lunch@it is ~ to V=該…了;it is ~ (that) S V-ed=是…的時候了（用過去式）;have ~ to V=有時間做;the first ~ S V=第一次…@take a long time=花很久;for a long time=很久;spend time Ving=花時間做;take time=花時間;time zone=時區;kill time=打發時間;save time=省時間;waste time=浪費時間;have a good time=玩得愉快;time flies=光陰似箭;over time=隨著時間;three times=三次@on time 準時；in time 及時\n\
timeless@@@a timeless classic=永恆的經典\n\
timely@@@a timely reminder=及時的提醒;in a timely manner=及時地@timely 是形容詞\n\
timer@@@set a timer=設定計時器;an egg timer=煮蛋計時器\n\
timetable@@@a bus timetable=公車時刻表;a school timetable=課表;a tight timetable=緊湊的時間表\n\
timid@~ about N/Ving=對…膽怯:asking questions@@as timid as a mouse=膽小如鼠\n\
timing@@@perfect timing=時機正好;bad timing=時機不對;the timing of=…的時機\n\
tin@@@a tin can=錫罐;a tin of=一罐…;tin foil=鋁箔紙;tinned food=罐頭食品\n\
tiny@@@a tiny bit=一點點;tiny details=微小的細節\n\
tip@~ on N/Ving=關於…的訣竅:learning English;~s for N/Ving=…的訣竅:saving money;~ over=翻倒@@the tip of the iceberg=冰山一角;on the tip of one's tongue=話到嘴邊;leave a tip=留小費;tip the waiter=給服務生小費;useful tips=實用的訣竅\n\
tiptoe@on ~=踮腳:stand;~ into N=躡手躡腳進:the room\n\
tire@be tired of N/Ving=厭倦:waiting, his job;be tired from N=因…疲累:work;~ sb. out=使某人筋疲力盡@too ~d to V=累得無法做@be tired out=累壞了;a flat tire=爆胎;feel tired=感到疲倦;a tiring day=累人的一天@tired of 厭倦；tired from 累；人用 tired，事物用 tiring\n\
tired@~ of N/Ving=厭倦:waiting, the same food;~ from N/Ving=因…疲累:the long trip@@tired out=累壞了;feel tired=覺得累@tired of 是厭倦，tired from 是身體累\n\
tiredness@@@a feeling of tiredness=疲倦感\n\
tiresome@@it is ~ to V=做…很煩人\n\
tissue@@@a box of tissues=一盒面紙;tissue paper=薄紙;muscle tissue=肌肉組織;brain tissue=腦組織\n\
title@~ for N=…的標題:the essay;~ of N=…的標題、頭銜:the book@be ~d N=標題為…@the best title=最適合的標題;win the title=贏得冠軍;a book title=書名;a job title=職稱\n\
to@~ N=到、對、給:school, him, Ving（look forward to）@~ V=為了;too ... ~ V=太…而不能@in order to=為了;due to=由於;according to=根據;look forward to=期待;used to=以前;to begin with=首先@to 當介係詞時接 Ving：be used to, look forward to\n\
toast@~ to N=為…乾杯:the bride@@a slice of toast=一片吐司;propose a toast=提議乾杯;French toast=法式吐司;make a toast=敬酒\n\
tobacco@@@tobacco products=菸草製品;the tobacco industry=菸草業;tobacco advertising=菸草廣告\n\
today@~'s N=今天的…:news@@today's world=現今世界;from today on=從今天起;a week from today=下週的今天;children of today=現在的小孩\n\
toddler@@@a two-year-old toddler=兩歲幼兒\n\
toe@@@from head to toe=從頭到腳;on one's toes=保持警覺;step on one's toes=得罪某人;the big toe=大腳趾\n\
tofu@@@stinky tofu=臭豆腐;fried tofu=炸豆腐\n\
together@~ with N=連同:his family@@work together=合作;put together=組合;get together=聚會;together with=連同\n\
toil@~ at N=辛苦做:the task;~ in N=在…辛苦工作:the fields@@years of toil=多年辛勞\n\
toilet@@@go to the toilet=上廁所;toilet paper=衛生紙;flush the toilet=沖馬桶;a public toilet=公廁\n\
token@as a ~ of N=作為…的象徵:gratitude, respect;by the same ~=同樣地\n\
tolerable@~ to sb.=對…可以忍受:most people@@barely tolerable=勉強可以忍受\n\
tolerance@~ for N=對…的容忍:mistakes, differences;~ of N=對…的包容:other cultures@@zero tolerance=零容忍;religious tolerance=宗教包容\n\
tolerant@~ of N=容忍:others, different views@@a tolerant society=包容的社會\n\
tolerate@@~ Ving=容忍做@cannot tolerate=無法容忍…\n\
toll@@@take a toll on=對…造成傷害;the death toll=死亡人數;a toll road=收費道路\n\
tomato@@@tomato sauce=番茄醬;tomato soup=番茄湯;cherry tomatoes=小番茄\n\
tomb@@@a royal tomb=皇室陵墓;a tomb stone=墓碑;Tomb Sweeping Day=清明節\n\
tomorrow@@@tomorrow morning=明天早上;the day after tomorrow=後天;like there's no tomorrow=不顧一切地\n\
ton@~s of N=大量的:work, money@@weigh a ton=非常重\n\
tone@in a … ~=以…的語氣:friendly;~ of N=…的語氣:voice@@tone of voice=語氣;set the tone=定調;tone down=使緩和\n\
tongue@@@one's mother tongue=母語;a slip of the tongue=口誤;stick out one's tongue=吐舌頭;hold one's tongue=住嘴;tongue twister=繞口令\n\
tonight@@@tonight's game=今晚的比賽;later tonight=今晚稍晚\n\
too@@~ adj. to V=太…而不能@too much=太多;me too=我也是;none too=一點也不;cannot ... too=再…也不為過;far too=實在太@否定句的「也」用 either\n\
tool@~ for N/Ving=…的工具:learning, communication@@a useful tool=有用的工具;a powerful tool=強大的工具;an AI tool=AI 工具\n\
tooth@@@brush one's teeth=刷牙;have a sweet tooth=愛吃甜食;pull a tooth=拔牙;a wisdom tooth=智齒;fight tooth and nail=拼命對抗@複數 teeth\n\
toothache@@@have a toothache=牙痛;a bad toothache=嚴重牙痛\n\
toothbrush@@@an electric toothbrush=電動牙刷;change one's toothbrush=換牙刷\n\
toothpaste@@@a tube of toothpaste=一條牙膏@不可數\n\
top@on ~ of N=在…上面；除了…還有:the hill, that;at the ~ of N=在…頂端:the page, the class;at the ~ of one's voice=用最大的聲音@@top priority=首要之務;reach the top=登頂;from top to bottom=從頭到腳;top secret=最高機密;the top ten=前十名\n\
topic@~ of N=…的主題:discussion;~ for N=…的主題:debate;on the ~ of N=關於:health@@a hot topic=熱門話題;change the topic=換話題;the main topic=主要話題;a topic sentence=主題句\n\
topmost@@@the topmost branch=最高的樹枝\n\
topple@~ over=倒下@@topple the government=推翻政府\n\
torch@@@the Olympic torch=奧運聖火;carry the torch=傳承;pass the torch=交棒;a torch light=火把\n\
torment@@@be tormented by guilt=受罪惡感折磨;mental torment=精神折磨\n\
tornado@@@a tornado hit=龍捲風侵襲;a tornado warning=龍捲風警報\n\
torrent@~ of N=大量湧出的…:abuse, tears@@in torrents=（雨）傾盆而下;a mountain torrent=山洪\n\
tortoise@@@the tortoise and the hare=龜兔賽跑;a giant tortoise=巨型陸龜@陸龜；海龜是 turtle\n\
torture@@@be tortured to death=被折磨致死;pure torture=純粹的折磨\n\
toss@~ N to sb.=把…丟給某人:me;~ N into N=把…丟進:the trash@@toss a coin=擲硬幣;toss and turn=輾轉難眠\n\
total@~ of N=總共…:100 people;in ~=總共;~ up N=加總:the bill@@the total cost=總費用;a total of=總計…;total darkness=一片漆黑;total population=總人口;a total failure=徹底失敗\n\
totally@@@totally different=完全不同;totally agree=完全同意;totally forget=完全忘記\n\
touch@in ~ with sb.=與某人保持聯絡:old friends;out of ~ with N=與…脫節:reality;~ on N=略微提及:the subject;be touched by N=被…感動:the story;~ down=降落@@keep in touch=保持聯絡;lose touch with=與…失聯;get in touch with=與…聯絡;a touching story=感人的故事;the finishing touch=最後潤飾;a sense of touch=觸覺\n\
tough@~ on sb.=對某人嚴厲:students, crime@it is ~ to V=做…很難@a tough decision=困難的決定;a tough time=艱難的時期;tough luck=真不走運\n\
tour@~ of N=…的遊覽:the city;on ~=巡迴中;~ around N=遊覽:Europe@@a tour guide=導遊;a guided tour=導覽;take a tour=參觀;tour the country=環遊全國\n\
tourism@@@the tourism industry=觀光業;promote tourism=推廣觀光@不可數\n\
tourist@@@a tourist attraction=觀光景點;attract tourists=吸引遊客\n\
tournament@@@a golf tournament=高爾夫球賽;win a tournament=贏得錦標賽\n\
tow@@@tow a car=拖車;in tow=帶在身邊;a tow truck=拖吊車\n\
toward@~ N/Ving=朝向；對於:the door, others, solving the problem@@one's attitude toward=對…的態度;head toward=朝…前進;lean toward=傾向…;a step toward=邁向…的一步\n\
towards@~ N=朝向；對於；將近:the door, others, midnight@@work towards=朝…努力;attitude towards=對…的態度@美式多用 toward\n\
towel@@@a bath towel=浴巾;a paper towel=紙巾;throw in the towel=認輸\n\
tower@~ over N=遠高於:the others@@the Eiffel Tower=艾菲爾鐵塔;a control tower=塔臺;a clock tower=鐘樓;a tower of strength=可依靠的人\n\
town@in ~=在城裡;out of ~=出城、不在@@a small town=小鎮;one's hometown=家鄉;go to town=進城;the talk of the town=街談巷議\n\
townspeople@@@local townspeople=當地鎮民\n\
toxic@~ to N=對…有毒:humans, fish@@toxic waste=有毒廢棄物;toxic chemicals=有毒化學物\n\
toxin@@@remove toxins=排毒\n\
toy@~ with N=玩弄；隨便想想:the idea@@a toy car=玩具車;a toy store=玩具店;a stuffed toy=填充玩偶\n\
trace@~ N back to N=追溯到:the 1800s;~ of N=…的痕跡:blood@@without a trace=消失無蹤;leave no trace=不留痕跡\n\
track@on ~=步上正軌;off ~=離題;on the right ~=走對方向;~ down N=追查到:the thief@@keep track of=掌握…;lose track of=失去…的掌握;track and field=田徑;a track record=過往紀錄;track one's progress=追蹤進度\n\
tractor@@@drive a tractor=開拖拉機\n\
trade@~ with N=與…貿易:China;~ N for N=用…交換:his apple;~ in N=…的買賣:tea;~ N in=以舊換新@@international trade=國際貿易;a trade route=貿易路線;a trade center=貿易中心;free trade=自由貿易;fair trade=公平貿易;a trade war=貿易戰;trade places=交換處境\n\
trademark@~ of N=…的標誌:the company\n\
trader@@@a street trader=路邊攤商;a stock trader=股票交易員;a fur trader=毛皮商人\n\
tradition@~ of N/Ving=…的傳統:storytelling;by ~=按照傳統@it is a ~ to V=做…是傳統@follow a tradition=遵循傳統;break with tradition=打破傳統;keep a tradition alive=延續傳統;a family tradition=家族傳統\n\
traditional@@it is ~ to V=做…是傳統@traditional culture=傳統文化;a traditional way=傳統方式;traditional Chinese medicine=傳統中醫;traditional food=傳統食物;a traditional festival=傳統節慶\n\
traditionally@@@traditionally used=傳統上用來;traditionally believed=傳統上相信\n\
traffic@in ~=在車陣中@@traffic lights=紅綠燈;a traffic signal=交通號誌;a traffic accident=車禍;a traffic jam=塞車;heavy traffic=交通繁忙;be stuck in traffic=塞在車陣中;traffic rules=交通規則@不可數；車多用 heavy\n\
tragedy@~ of N=…的悲劇:war@it is a ~ that S V=…是個悲劇@end in tragedy=以悲劇收場\n\
tragic@@@a tragic accident=悲慘的意外;a tragic ending=悲劇結局\n\
trail@~ of N=一連串…（痕跡）:blood, smoke;~ behind N=落後:others@@a hiking trail=登山步道\n\
train@~ sb. in N=訓練某人:music;by ~=搭火車;on the ~=在火車上;~ for N=為…訓練:the race;~ sb. as N=把某人訓練成:a nurse@~ sb. to V=訓練某人做@train staff=訓練員工;catch the train=趕上火車;miss the train=錯過火車;take a train=搭火車;a train of thought=思路;training program=訓練課程\n\
trainer@@@a personal trainer=私人教練;an animal trainer=馴獸師\n\
training@~ in N=…的訓練:first aid;in ~=受訓中@@a training program=訓練課程;receive training=接受訓練;on-the-job training=在職訓練@不可數\n\
trait@@@personality traits=人格特質;character traits=性格特質;a genetic trait=遺傳特徵\n\
traitor@~ to N=…的叛徒:his country\n\
trample@~ on N=踐踏:the flowers, others' rights@@be trampled to death=被踩死\n\
trance@in a ~=恍惚中@@fall into a trance=陷入恍惚\n\
tranquil@@@a tranquil lake=寧靜的湖;a tranquil scene=寧靜的景象\n\
tranquility@@@peace and tranquility=平靜安寧\n\
transaction@@@a business transaction=商業交易\n\
transcend@@@transcend boundaries=超越界線\n\
transcript@~ of N=…的文字紀錄:the interview@@a school transcript=成績單;an official transcript=正式成績單\n\
transfer@~ N to N=把…轉到:his account, another class;~ to N=轉學、調職到:Taipei;~ from A to B=從 A 轉到 B:one school, another@@transfer money=轉帳;a transfer student=轉學生\n\
transform@~ N into N=把…變成:a park, energy;~ from A into B=從 A 變成 B:a village, a city@@be transformed into=被改造成…;completely transform=徹底改變\n\
transformation@~ of N into N=…變成…:the city, a tourist spot;~ from N to N=從…到…的轉變:village, city@@undergo a transformation=經歷轉變;digital transformation=數位轉型\n\
transit@in ~=運送途中:lost, damaged@@public transit=大眾運輸;mass rapid transit=大眾捷運（MRT）\n\
transition@~ from A to B=從 A 過渡到 B:childhood, adulthood@@a smooth transition=順利的過渡\n\
translate@~ N into N=把…翻譯成:English, Chinese;~ from A into B=從 A 翻成 B:Chinese, English;~ as N=譯為:“luck”@@translate word for word=逐字翻譯\n\
translation@~ of N=…的翻譯:the novel;in ~=以譯本;~ into N=翻成…的翻譯:English@@lost in translation=翻譯中失去原意;a literal translation=直譯\n\
translator@@@a professional translator=專業翻譯;translator and interpreter=筆譯與口譯@筆譯；口譯是 interpreter\n\
transmission@~ of N=…的傳播、傳送:disease, data\n\
transmit@~ N to N=傳送、傳染…給:humans, others;be transmitted by N=經由…傳播:mosquitoes@@sexually transmitted=經性行為傳染的\n\
transparency@~ in N=在…的透明:government\n\
transparent@~ about N=對…公開透明:spending@@transparent plastic=透明塑膠\n\
transplant@~ N from A to B=把…從 A 移植到 B:the garden, a pot@@a heart transplant=心臟移植;an organ transplant=器官移植\n\
transport@~ N to N=把…運送到:the market;~ N by N=用…運送:truck, sea@@public transport=大眾運輸\n\
transportation@@@public transportation=大眾運輸;a means of transportation=交通工具@不可數\n\
trap@~ N in N=把…困在:a cage;be trapped in N=被困在:the elevator, a burning house@@fall into a trap=落入陷阱;set a trap=設陷阱;be caught in a trap=落入圈套\n\
trash@in the ~=在垃圾桶裡@@take out the trash=倒垃圾;throw N in the trash=把…丟進垃圾桶;pick up trash=撿垃圾;trash can=垃圾桶\n\
trauma@@@suffer a trauma=受創傷;childhood trauma=童年創傷\n\
traumatic@@@a traumatic experience=創傷經驗\n\
travel@~ to N=旅行到:Japan;~ around N=環遊:the world;~ by N=搭…旅行:train;~ through N=穿越:Europe@@travel abroad=出國旅行;space travel=太空旅行;travel light=輕裝旅行;a travel agency=旅行社;time travel=時光旅行\n\
traveler@@@a business traveler=商務旅客;an experienced traveler=經驗豐富的旅行者;a traveler's check=旅行支票;fellow travelers=同行旅客\n\
tray@@@a tray of drinks=一盤飲料;an ash tray=菸灰缸;a baking tray=烤盤\n\
treasure@@@a buried treasure=寶藏;treasure the moment=珍惜當下;a treasure hunt=尋寶;treasure hunting=尋寶;treasure every minute=珍惜每分每秒\n\
treasurer@@@the club treasurer=社團總務\n\
treasury@@@the national treasury=國庫\n\
treat@~ sb. to N=請某人（吃喝）:dinner;~ N as N=把…當作:a joke, family;~ sb. for N=治療某人的:cancer;~ N with N=以…對待、處理:respect, care;~ sb. like N=待某人如:a king@@treat sb. well=善待某人;it's my treat=我請客;trick or treat=不給糖就搗蛋;treat others equally=平等待人\n\
treatment@~ for N=…的治療:cancer, burns;~ of N=對待、治療…:prisoners;under ~=接受治療中@@medical treatment=醫療;receive treatment=接受治療;special treatment=特殊待遇;unfair treatment=不公平待遇;respond to treatment=對治療有反應\n\
treaty@~ with N=與…的條約:Japan;~ on N=關於…的條約:trade@@sign a treaty=簽條約;a peace treaty=和平條約\n\
tree@in the ~=在樹上（鳥等）;on the ~=在樹上（果實、葉）@@plant trees=種樹;a family tree=族譜;cut down trees=砍樹;bark up the wrong tree=找錯對象;climb a tree=爬樹\n\
treetop@in the ~s=在樹梢@@above the treetops=在樹梢上方\n\
trek@~ through N=長途跋涉穿過:the jungle;~ to N=跋涉到:the mountain\n\
tremble@~ with N=因…發抖:fear, cold;~ at N=因…戰慄:the thought@@one's voice trembles=聲音顫抖\n\
tremendous@@@a tremendous amount of=大量的…;a tremendous success=巨大的成功;tremendous pressure=巨大的壓力\n\
tremendously@@@tremendously popular=極受歡迎;help tremendously=幫助極大\n\
tremor@@@an earth tremor=微震\n\
trench@@@dig a trench=挖壕溝;a trench coat=風衣\n\
trend@~ toward N=朝…的趨勢:smaller families;~ in N=…的趨勢:fashion@@set a trend=帶動潮流;follow a trend=跟隨潮流;the latest trend=最新趨勢\n\
trendy@@@a trendy restaurant=時髦的餐廳\n\
trespass@~ on N=擅闖:private land@@no trespassing=禁止擅闖\n\
trial@on ~=受審中;~ for N=…的審判:murder@@trial and error=反覆試驗;a free trial=免費試用;go on trial=受審;a trial period=試用期;clinical trials=臨床試驗\n\
triangle@@@a love triangle=三角戀;the Bermuda Triangle=百慕達三角洲;a right triangle=直角三角形\n\
tribal@@@tribal people=部落民族;a tribal leader=部落領袖;tribal culture=部落文化\n\
tribe@@@a native tribe=原住民部落;members of a tribe=部落成員\n\
tribute@~ to N=對…的致敬:the victims, his mother@@pay tribute to=向…致敬\n\
trick@~ sb. into Ving=騙某人做:paying;~ sb. out of N=騙走某人的:money@@play a trick on=捉弄…;do the trick=奏效;a magic trick=魔術;trick question=陷阱題;the tricks of the trade=行業訣竅\n\
tricky@@it is ~ to V=做…很棘手@a tricky question=刁鑽的問題;a tricky situation=棘手的情況\n\
trifle@~ with N=輕視、玩弄:her feelings;a ~ +adj=有點…:odd\n\
trigger@@@trigger an alarm=觸發警報;trigger memories=喚起記憶;pull the trigger=扣扳機\n\
trillion@~s of N=數兆的:dollars@@one trillion=一兆\n\
trim@~ N off=修剪掉:the fat@@trim one's hair=修頭髮;trim costs=削減成本;in good trim=狀況良好\n\
trip@~ to N=到…的旅行:Kyoto;on a ~=旅行中;~ over N=被…絆倒:a stone@@take a trip=去旅行;go on a trip=去旅行;a business trip=出差;a field trip=校外教學;a round trip=來回旅程;have a nice trip=旅途愉快\n\
triple@@@triple the number=使數量變三倍;a triple jump=三級跳\n\
triumph@~ over N=戰勝:evil, difficulties;in ~=勝利地@@a great triumph=重大勝利\n\
triumphant@@@a triumphant smile=得意的微笑;a triumphant return=凱旋歸來\n\
trivial@@@trivial matters=瑣事;a trivial mistake=小錯\n\
troop@@@send troops to=派兵到;withdraw troops=撤軍\n\
trophy@@@win a trophy=贏得獎盃;lift the trophy=舉起獎盃;the World Cup trophy=大力神盃\n\
tropic@in the ~s=在熱帶@@the Tropic of Cancer=北回歸線;the Tropic of Capricorn=南回歸線\n\
tropical@@@a tropical disease=熱帶疾病;a tropical rainforest=熱帶雨林;tropical fruit=熱帶水果\n\
trouble@in ~=有麻煩;~ with N=…的麻煩:the car@have ~ (in) Ving=做…有困難;take the ~ to V=不辭辛勞做;~ sb. to V=麻煩某人做@get into trouble=惹上麻煩;cause trouble=惹麻煩;make trouble=搗亂;ask for trouble=自找麻煩;save sb. the trouble=省去麻煩@have trouble 後面接 Ving，不接 to V\n\
troublemaker@@@a known troublemaker=出名的搗蛋鬼\n\
troublesome@@@a troublesome child=麻煩的孩子\n\
troupe@@@a dance troupe=舞團;a theater troupe=劇團;an opera troupe=戲曲劇團\n\
trouser@@@a pair of trousers=一條長褲;trouser pockets=褲子口袋@衣物用複數 trousers\n\
trousers@@@a pair of trousers=一條長褲@英式；美式 pants\n\
trout@@@rainbow trout=虹鱒;trout fishing=釣鱒魚@單複數同形\n\
truck@@@a garbage truck=垃圾車;a fire truck=消防車;a truck driver=卡車司機;a food truck=餐車\n\
true@~ about N=關於…是正確的:the passage, whales;~ to N=忠於:his word, life;~ of N=…也是如此、適用於:everyone;~ for N=對…適用:all of us@it is ~ that S V=…是真的@come true=實現;a true story=真實故事;true love=真愛;hold true=仍然適用;true or false=是非題;stay true to=忠於…\n\
truly@@@truly believe=真的相信;yours truly=敬上（信末）;a truly great=真正偉大的\n\
trumpet@@@play the trumpet=吹小號;blow one's own trumpet=自吹自擂\n\
trunk@@@the trunk of a car=後車廂;an elephant's trunk=象鼻;a tree trunk=樹幹\n\
trust@~ in N=信任、相信:God;~ sb. with N=放心把…交給某人:the key;~ between A and B=A 與 B 的信任:friends@~ sb. to V=放心讓某人做;~ that S V=相信…@win one's trust=贏得信任;build trust=建立信任;lose trust in=不再信任…;trustworthy=值得信賴的;trust me=相信我\n\
trustee@@@the board of trustees=董事會;a trustee of=…的受託人\n\
trustworthy@@@a trustworthy friend=可信賴的朋友;trustworthy information=可靠的資訊\n\
truth@~ about N=關於…的真相:the accident;in ~=事實上;~ of N=…的真實性:his words@the ~ is (that) S V=事實是…@tell the truth=說實話;to tell the truth=老實說;face the truth=面對真相;hide the truth=隱瞞真相;moment of truth=關鍵時刻\n\
truthful@~ about N=對…說實話:his past@to be truthful=老實說\n\
truthfully@@@answer truthfully=據實回答\n\
try@~ on N=試穿:the shoes;~ out for N=參加…的選拔:the team;~ out N=試用:the new app@~ to V=努力做;~ Ving=試著做（看看）@try one's best=盡力;try hard=努力;give it a try=試試看;try one's luck=碰運氣;have a try=試一試@try to V 努力去做；try Ving 試試看效果\n\
tsunami@@@a tsunami warning=海嘯警報;be hit by a tsunami=遭海嘯襲擊\n\
tub@@@a bath tub=浴缸;a hot tub=熱水浴池;a tub of ice cream=一桶冰淇淋\n\
tube@@@a test tube=試管;a tube of toothpaste=一條牙膏;go down the tubes=完蛋;the Tube=倫敦地鐵\n\
tuberculosis@@@suffer from tuberculosis=患結核病\n\
tuck@~ N into N=把…塞進:his pants@@tuck sb. in=幫某人蓋好被子\n\
tuesday@on Tuesday=在星期二;on Tuesday N=在星期二…:morning, night@@every Tuesday=每個星期二;next Tuesday=下星期二@next、last、every 前面不加 on\n\
tug@~ at N=拉扯:her sleeve@@a tug of war=拔河；拉鋸戰;tug at one's heartstrings=觸動心弦\n\
tuition@@@tuition fees=學費;pay tuition=付學費\n\
tumble@~ down N=滾下:the stairs;~ into N=跌入:the river@@prices tumble=價格暴跌\n\
tumor@@@a brain tumor=腦瘤;a malignant tumor=惡性腫瘤;remove a tumor=切除腫瘤\n\
tuna@@@a tuna sandwich=鮪魚三明治;canned tuna=鮪魚罐頭;bluefin tuna=黑鮪魚\n\
tune@in ~=音準；協調;out of ~=走音;~ in to N=收聽、收看:the show@@stay tuned=敬請鎖定\n\
tunnel@@@light at the end of the tunnel=黑暗中的曙光\n\
turbulence@@@air turbulence=亂流;hit turbulence=遇上亂流;political turbulence=政治動盪\n\
turmoil@in ~=混亂中:the country is@@political turmoil=政治動盪\n\
turn@~ into N=變成:a butterfly;~ N into N=把…變成:a park;~ off N=關掉:the TV;~ on N=打開（電器）:the light;~ down N=拒絕；轉小聲:the offer, the music;~ up=出現；轉大聲;~ to N=求助於、翻到:his friends, page 5;~ out to be N/adj.=結果是:true, a disaster;~ in N=繳交:the report;~ over N=翻面、移交:the page;by ~s=輪流;in ~=依序、進而@~ adj.=變成…;it ~s out that S V=結果是…;it is one's ~ to V=輪到某人做@take turns=輪流;turn away=轉過身、拒絕…進入;turn left=左轉;turn a blind eye=視而不見;the turn of the century=世紀之交;turn one's back on=背棄…;turn on the light=開燈\n\
turnout@@@voter turnout=投票率;a large turnout=出席踴躍\n\
turquoise@@@turquoise water=碧綠的海水\n\
turtle@@@a sea turtle=海龜;turn turtle=翻覆\n\
tutor@~ sb. in N=當某人的…家教:math@@a private tutor=家教\n\
tuxedo@in a ~=穿著燕尾服\n\
tv@on ~=在電視上@@a TV program=電視節目;watch TV=看電視;turn off the TV=關電視;a TV show=電視節目\n\
twice@@@twice a week=一週兩次;twice as big as=是…的兩倍大;think twice=三思;once or twice=一兩次;twice the size of=…的兩倍大\n\
twig@@@dry twigs=乾樹枝;collect twigs=撿樹枝\n\
twilight@in the ~ of N=在…的晚期:his career, his life@@at twilight=在黃昏;twilight years=晚年;the twilight zone=模糊地帶\n\
twin@@@twin brothers=雙胞胎兄弟;identical twins=同卵雙胞胎\n\
twinkle@~ with N=閃耀著:delight@@in the twinkling of an eye=一眨眼\n\
twirl@~ around=旋轉@@twirl one's hair=捲玩頭髮\n\
twist@~ N around N=把…纏在:his finger@@twist one's ankle=扭到腳踝;a plot twist=劇情轉折;twist sb.'s words=曲解某人的話\n\
two@in ~=成兩半@@one or two=一兩個;two of a kind=同類;put two and two together=推敲出來\n\
tycoon@@@a business tycoon=商業大亨\n\
type@~ of N=…的類型:music, person@@blood type=血型;different types of=不同類型的…;all types of=各種類型的…;one's type=某人喜歡的類型\n\
typewriter@on a ~=用打字機@@an old typewriter=舊打字機\n\
typhoon@@@a strong typhoon=強烈颱風;a typhoon day=颱風假;a typhoon warning=颱風警報;the typhoon hits=颱風侵襲\n\
typical@~ of N=…的典型、特有的:him, the region@it is ~ of sb. to V=某人就是會做…@a typical example=典型的例子;a typical day=平常的一天;typical behavior=典型的行為\n\
typically@@@typically last=通常持續;typically found in=通常見於\n\
typo@@@make a typo=打錯字\n\
tyrant@@@a cruel tyrant=殘忍的暴君\n\
ugly@@@an ugly truth=醜陋的真相;turn ugly=惡化、變得難看;the ugly duckling=醜小鴨\n\
ulcer@@@a stomach ulcer=胃潰瘍;a mouth ulcer=口腔潰瘍\n\
ultimate@@@the ultimate goal=最終目標;the ultimate challenge=終極挑戰\n\
ultimately@@@ultimately responsible=負最終責任的;ultimately lead to=最終導致\n\
ultrasound@@@an ultrasound scan=超音波檢查\n\
ultraviolet@@@ultraviolet light=紫外線;ultraviolet rays=紫外線\n\
umbrella@under the ~ of N=在…的統籌下:the UN@@open an umbrella=撐傘;an umbrella term=統稱;share an umbrella=共撐一把傘\n\
unable@@be ~ to V=無法做@@後面接 to V；名詞是 inability\n\
unacceptable@~ to sb.=某人無法接受:us@it is ~ to V=做…令人無法接受@unacceptable behavior=無法接受的行為\n\
unaccustomed@~ to N/Ving=不習慣:the heat, living alone\n\
unaffected@~ by N=不受…影響:the change, the storm@@remain unaffected=不受影響\n\
unanimous@~ in N=在…上一致:their support@@a unanimous decision=一致的決定\n\
unanimously@@@unanimously agree=一致同意;be unanimously elected=全票當選\n\
unanswered@@@unanswered questions=沒有答案的問題\n\
unattended@@@leave sth. unattended=放著…沒人看管\n\
unattractive@@@an unattractive offer=沒吸引力的提議\n\
unavoidable@@@an unavoidable delay=無法避免的延誤\n\
unaware@~ of N=沒察覺:the danger@be ~ that S V=不知道…@blissfully unaware=渾然不知\n\
unbearable@@@unbearable pain=難以忍受的痛;unbearable heat=難耐的炎熱\n\
unbelievable@@@an unbelievable story=難以置信的故事;simply unbelievable=簡直難以置信\n\
unbiased@@@unbiased advice=公正的建議;an unbiased opinion=客觀意見\n\
unborn@@@an unborn baby=胎兒;an unborn child=未出世的孩子\n\
uncertain@~ about N=對…不確定:the future;~ of N=對…不確定:the date@be ~ whether S V=不確定是否…@an uncertain future=不確定的未來\n\
unchanged@@@remain unchanged=保持不變;largely unchanged=大致不變\n\
unchecked@@@go unchecked=不受控制;grow unchecked=無節制成長\n\
uncle@@@Uncle Sam=山姆大叔（美國）;one's uncle and aunt=叔叔嬸嬸\n\
unclear@~ about N=對…不清楚:the rules@it is ~ whether S V=不清楚是否…\n\
uncomfortable@~ with N=對…感到不自在:the idea;~ about N=對…感到不安:the topic@@feel uncomfortable=覺得不舒服、不自在;an uncomfortable silence=尷尬的沉默\n\
uncommon@@it is not ~ for sb. to V=某人做…並不少見@not uncommon=並不少見\n\
unconditional@@@unconditional love=無條件的愛\n\
unconsciously@@@unconsciously imitate=不自覺模仿\n\
unconventional@@@an unconventional method=非傳統的方法\n\
unconvincing@@@an unconvincing excuse=沒說服力的藉口\n\
uncooked@@@uncooked meat=生肉\n\
uncover@@@uncover the truth=揭露真相;uncover a secret=揭發祕密\n\
undeniable@@@an undeniable fact=不可否認的事實;undeniable evidence=不可否認的證據\n\
under@~ N=在…下方；處於…中:the table, pressure, control, 18@@under control=在掌控中;under construction=施工中;under the weather=身體不適;under age=未成年;under the influence of=受…影響;under no circumstances=絕不\n\
underdeveloped@@@underdeveloped countries=低度開發國家\n\
underestimate@@@underestimate the difficulty=低估難度;underestimate one's opponent=低估對手\n\
undergo@@@undergo surgery=接受手術;undergo changes=經歷改變;undergo treatment=接受治療@及物；三態 undergo-underwent-undergone\n\
undergraduate@@@an undergraduate student=大學生;an undergraduate degree=學士學位;undergraduate courses=大學課程\n\
underground@@@go underground=轉入地下;an underground passage=地下道\n\
underline@@underline the need to V=強調需要…@underline the importance of=強調…的重要;underline a word=在字下畫線\n\
underlying@@@the underlying cause=根本原因\n\
undermine@@@undermine one's confidence=打擊信心;undermine one's authority=削弱權威\n\
underneath@~ N=在…底下:the bed, the table\n\
underpass@@@a pedestrian underpass=行人地下道;use the underpass=走地下道\n\
undersea@@@an undersea tunnel=海底隧道;undersea cables=海底電纜;undersea life=海底生物\n\
underside@on the ~ of N=在…底面:the leaf\n\
understaffed@@@an understaffed hospital=人手不足的醫院\n\
understand@~ N as N=把…理解為:an insult@~ that S V=明白…;~ why/how S V=了解為何／如何…@easy to understand=容易理解;be hard to understand=難以理解;make oneself understood=使人懂自己的意思;mutual understanding=互相了解;understanding of=對…的理解;come to understand=漸漸明白@三態 understand-understood-understood；不用進行式\n\
understandable@@it is ~ that S V=…可以理解@an understandable mistake=情有可原的錯\n\
understandably@@@understandably upset=難怪會難過\n\
understatement@@@the understatement of the year=說得太輕描淡寫\n\
undertake@@~ to V=承諾做@undertake a project=承擔計畫;undertake a task=接下任務@三態 undertake-undertook-undertaken\n\
undertone@in an ~=小聲地;~ of N=隱含的…:sadness@@speak in undertones=低聲說話\n\
underwater@@@underwater photography=水中攝影;an underwater tunnel=海底隧道;breathe underwater=在水中呼吸\n\
underway@@@get underway=開始進行;be well underway=進行順利\n\
underwear@@@thermal underwear=保暖內衣;change one's underwear=換內衣褲@不可數\n\
underworld@@@the criminal underworld=黑社會\n\
undesirable@@@undesirable effects=不良影響\n\
undetermined@@@remain undetermined=仍未確定\n\
undo@@@undo the damage=彌補損害;undo a button=解開鈕扣@三態 undo-undid-undone\n\
undoubtedly@@S undoubtedly V=無疑地…@undoubtedly true=無疑是真的\n\
undue@@@undue pressure=過度的壓力;undue influence=不當影響\n\
unearth@@@unearth evidence=發現證據;unearth a tomb=挖掘出墳墓\n\
uneasiness@@@a feeling of uneasiness=不安感\n\
uneasy@~ about N=對…不安:the plan@@feel uneasy=感到不安\n\
unemployed@@@an unemployed worker=失業工人;the unemployed=失業者;become unemployed=失業\n\
unemployment@@@the unemployment rate=失業率;rising unemployment=上升的失業率\n\
unending@@@an unending stream=源源不絕\n\
unequal@~ to N=無法勝任:the task@@unequal treatment=不平等的待遇\n\
unethical@@it is ~ to V=做…不道德@unethical behavior=不道德的行為\n\
uneven@@@an uneven surface=不平的表面;uneven distribution=分配不均\n\
unexpected@@@an unexpected visit=突然造訪;unexpected results=出乎意料的結果;totally unexpected=完全出乎意料\n\
unexpectedly@@@arrive unexpectedly=意外到訪;die unexpectedly=猝逝\n\
unexplained@@@an unexplained death=原因不明的死亡\n\
unfair@~ to N=對…不公平:women@it is ~ to V=做…不公平@unfair treatment=不公平的待遇;an unfair advantage=不公平的優勢\n\
unfamiliar@~ with N=（人）不熟悉:the rules;~ to sb.=對某人來說陌生:me@@an unfamiliar place=陌生的地方\n\
unfit@~ for N=不適合:human use, the job@be ~ to V=不適合做\n\
unfold@@@events unfold=事件逐漸展開;unfold a map=攤開地圖\n\
unforeseen@@@unforeseen circumstances=意外情況;unforeseen problems=未預料到的問題\n\
unforgettable@@@an unforgettable experience=難忘的經驗;an unforgettable trip=難忘的旅行\n\
unforgiving@@@an unforgiving climate=嚴酷的氣候\n\
unfortunate@@it is ~ that S V=遺憾的是…@an unfortunate accident=不幸的意外\n\
unfortunately@@@but unfortunately=但不幸地@放句首，後面加逗號\n\
unfriendly@~ to N=對…不友善:strangers@@environmentally unfriendly=不環保的\n\
ungrateful@~ to sb.=對某人忘恩負義@@an ungrateful child=不知感恩的孩子\n\
unhappy@~ with N=對…不滿:the decision;~ about N=對…不開心:moving@@an unhappy childhood=不快樂的童年\n\
unharmed@@@escape unharmed=安然脫身;be left unharmed=毫髮無傷\n\
unhealthy@@@unhealthy food=不健康的食物;an unhealthy lifestyle=不健康的生活方式\n\
unification@~ of N=…的統一:Germany, Italy@@national unification=國家統一\n\
uniform@in ~=穿制服:students@@a school uniform=學校制服\n\
unify@~ N into N=把…統一成:the states, one country\n\
unimaginable@@@unimaginable wealth=難以想像的財富;almost unimaginable=幾乎無法想像\n\
uninhabited@@@an uninhabited island=無人島;remain uninhabited=仍無人居住\n\
unintentionally@@@unintentionally hurt=無意間傷害\n\
uninterrupted@@@uninterrupted sleep=不受打斷的睡眠\n\
union@@@a labor union=工會;the European Union=歐盟;join a union=加入工會;a student union=學生會;a credit union=信用合作社\n\
unique@~ to N=…獨有的:Taiwan, humans@@a unique style=獨特的風格;a unique opportunity=難得的機會@本身已是「唯一」，少用 very 修飾\n\
uniquely@@@uniquely human=人類獨有的;uniquely qualified=特別有資格的\n\
uniqueness@~ of N=…的獨特:each child\n\
unit@~ of N=…的單位:time, measurement@@the basic unit=基本單位;a unit price=單價;intensive care unit=加護病房\n\
unite@~ with N=與…聯合:other groups;~ against N=團結對抗:the enemy@unite to V=聯合起來做@the United States=美國\n\
united@@@the United States=美國;the United Nations=聯合國;a united front=統一戰線;Manchester United=曼聯\n\
unity@@@national unity=國家團結;a sense of unity=團結感\n\
universal@~ to N=…共通的:all cultures@@a universal language=共通語言;a universal truth=普世真理\n\
universally@@@universally accepted=普遍接受的;universally known=眾所皆知的\n\
universe@in the ~=在宇宙中@@the origin of the universe=宇宙的起源;the center of the universe=宇宙中心\n\
university@~ of N=…大學:Tokyo;at ~=在讀大學@@attend university=上大學;enter a university=進大學;a university degree=大學學位;a university student=大學生\n\
unknowingly@@@unknowingly break the law=不知情下犯法\n\
unknown@~ to N=不為…所知:me, scientists@@an unknown number=不明號碼;for unknown reasons=原因不明;the unknown=未知的事物\n\
unlawful@@@an unlawful act=違法行為\n\
unless@@~ S V=除非…@unless otherwise stated=除非另有說明;unless absolutely necessary=除非絕對必要@unless＝if…not；後面用現在式代替未來式\n\
unlike@~ N=不像…:his brother, most people@@not unlike=有點像;quite unlike=很不像@介係詞，後接名詞\n\
unlikely@@be ~ to V=不太可能做;it is ~ that S V=…不太可能@an unlikely event=不太可能的事@可以用人當主詞：He is unlikely to come.\n\
unlimited@@@unlimited access=無限使用;unlimited data=吃到飽流量\n\
unload@~ N from N=從…卸下:boxes, the truck@@unload a truck=卸貨\n\
unlock@@@unlock the door=開鎖;unlock one's potential=釋放潛能\n\
unlucky@@be ~ to V=不幸地做@an unlucky number=不吉利的數字\n\
unmarried@@@an unmarried mother=未婚媽媽\n\
unmistakable@@@an unmistakable sign=明確的徵兆\n\
unnamed@@@an unnamed source=匿名消息來源\n\
unnecessary@@it is ~ to V=沒必要做@unnecessary waste=不必要的浪費;avoid unnecessary trouble=避免不必要的麻煩\n\
unnoticed@@@go unnoticed=沒被注意到\n\
unofficial@@@an unofficial report=非官方的報導\n\
unpack@@@unpack a suitcase=打開行李\n\
unpaid@@@unpaid bills=未付的帳單;unpaid leave=無薪假;unpaid work=無酬工作\n\
unpleasant@~ to sb.=對某人不客氣:her@it is ~ to V=做…很不愉快@an unpleasant smell=難聞的味道;an unpleasant experience=不愉快的經驗\n\
unplug@~ N from N=拔掉…的插頭@@unplug the phone=拔電話線\n\
unprecedented@@@on an unprecedented scale=規模空前;an unprecedented rise=前所未有的上升\n\
unpredictable@@@unpredictable weather=難以預測的天氣\n\
unprepared@~ for N=對…沒準備:the test, the cold@@be caught unprepared=措手不及\n\
unproductive@@@an unproductive meeting=沒成效的會議\n\
unrealistic@@it is ~ to V=做…不切實際@unrealistic expectations=不切實際的期待;an unrealistic goal=不實際的目標\n\
unrelated@~ to N=與…無關:the case\n\
unreliable@@@an unreliable source=不可靠的來源\n\
unrest@@@social unrest=社會動盪;political unrest=政治動盪\n\
unsafe@@it is ~ to V=做…不安全@unsafe drinking water=不安全的飲用水\n\
unselfish@@@unselfish love=無私的愛\n\
unsettling@@@an unsettling feeling=令人不安的感覺\n\
unsold@@@unsold goods=滯銷品\n\
unsolved@@@an unsolved mystery=未解之謎;remain unsolved=仍未解決\n\
unspoiled@@@an unspoiled beach=未遭破壞的海灘\n\
unspoken@@@an unspoken rule=不成文規定;an unspoken agreement=默契\n\
unstable@@@emotionally unstable=情緒不穩;an unstable economy=不穩定的經濟\n\
unsuccessful@~ in N/Ving=在…沒有成功:finding a job@@an unsuccessful attempt=失敗的嘗試\n\
unsuccessfully@@@try unsuccessfully=嘗試失敗\n\
unsung@@@an unsung hero=無名英雄\n\
unsuspecting@@@unsuspecting victims=毫無防備的受害者\n\
unsustainable@@@unsustainable growth=無法持續的成長\n\
untidy@@@an untidy room=雜亂的房間\n\
until@~ N=直到:midnight, now;not … ~ N=直到…才:yesterday@not … ~ S V=直到…才…;It was not ~ … that S V=直到…才…@up until now=到目前為止;until recently=直到最近;wait until=等到…;until further notice=直到另行通知@until 子句用現在式代替未來式\n\
untouched@~ by N=未受…影響:tourism, the war@@leave sth. untouched=原封不動\n\
unusable@@@become unusable=變得無法使用\n\
unused@~ to N/Ving=不習慣:hard work@@an unused room=沒在用的房間\n\
unusual@@it is ~ for sb. to V=某人做…很少見;it is ~ to V=做…很不尋常@an unusual name=少見的名字;nothing unusual=沒什麼不尋常\n\
unusually@@@unusually cold=異常地冷;unusually quiet=異常安靜\n\
unveil@@@unveil a plan=公布計畫;unveil a statue=為雕像揭幕\n\
unwanted@@@unwanted gifts=不想要的禮物;unwanted attention=不受歡迎的關注\n\
unwelcome@@@an unwelcome guest=不受歡迎的客人;feel unwelcome=覺得不受歡迎\n\
unwilling@@be ~ to V=不願意做@an unwilling partner=不情願的夥伴\n\
up@~ to N=多達；取決於；到…:100, you, now;be ~ to N=在做（壞事）；能勝任:something, the task;~ and down=上上下下@@it's up to you=由你決定;up to date=最新的;up to now=到目前為止;wake up=醒來;what's up=怎麼了;time is up=時間到\n\
upbeat@~ about N=對…樂觀:the future@@an upbeat song=輕快的歌\n\
upbringing@@@a strict upbringing=嚴格的教養\n\
upcoming@@@an upcoming event=即將到來的活動;the upcoming election=即將來臨的選舉\n\
update@~ sb. on N=告知某人…的最新情況:the situation;~ on N=…的最新消息:the weather@@update software=更新軟體;keep sb. updated=隨時告知某人\n\
upgrade@~ to N=升級到:business class;~ N to N=把…升級成:the phone, a new model\n\
upheaval@@@political upheaval=政治動盪;social upheaval=社會動盪\n\
uplifting@@@an uplifting story=振奮人心的故事\n\
upload@~ N to N=把…上傳到:photos, the website@@@反義字 download\n\
upon@~ N/Ving=一…就:arrival, hearing the news;based ~ N=根據:the facts@@once upon a time=很久以前;depend upon=依賴…;upon request=一經要求;look down upon=看不起…\n\
upper@@@the upper class=上流社會;have the upper hand=占上風;the upper body=上半身;upper lip=上唇\n\
upright@@@stand upright=站直;an upright citizen=正直的公民\n\
uprising@~ against N=反抗…的起義:the government\n\
uproot@~ N from N=使…離開:families, their homes@@uproot trees=把樹連根拔起\n\
upset@be ~ about N=為…難過、不悅:the news, losing;be ~ with sb.=對某人生氣:him;be ~ by N=因…不高興:his words@be ~ that S V=對…感到不快@an upset stomach=胃不舒服;get upset=不高興;upset the balance=破壞平衡@三態 upset-upset-upset\n\
upside@~ down=上下顛倒@@on the upside=從好的方面看;turn sth. upside down=把…翻得亂七八糟\n\
upstairs@@@go upstairs=上樓;an upstairs bedroom=樓上的臥室\n\
upward@@@an upward trend=上升趨勢;look upward=往上看\n\
upwards@~ of N=超過（多少）:fifty people@@move upwards=往上移動;face upwards=面朝上\n\
urban@@@urban areas=都會區;urban life=都市生活;urban development=都市發展\n\
urbanized@@@highly urbanized=高度都市化的\n\
urge@~ for N=對…的衝動:sweets@~ sb. to V=力勸某人做;the ~ to V=做…的衝動;~ that S (should) V=力促…@resist the urge=忍住衝動\n\
urgency@@@a sense of urgency=急迫感;a matter of urgency=緊急事項\n\
urgent@~ for N=對…很緊急:the patients@it is ~ that S (should) V=…很緊急@an urgent need=迫切的需要;an urgent message=緊急訊息\n\
urgently@@@urgently need=急需\n\
urine@@@a urine sample=尿液檢體;a urine test=尿液檢查\n\
usable@@@usable land=可用的土地;in usable condition=堪用\n\
usage@@@water usage=用水量;English usage=英語用法;in common usage=常用\n\
use@~ of N=…的使用:AI;in ~=使用中;out of ~=不再使用;make ~ of N=利用:time, resources;~ N as N=把…當成:a table;~ up N=用完:the money;be of ~ to N=對…有用:you@~d to V=過去常常;be ~d to N/Ving=習慣於;get ~d to N/Ving=漸漸習慣;be ~d to V=被用來做;it is no ~ Ving=做…沒用@use a tool=使用工具;make good use of=善用…;put N to good use=好好運用…;of no use=沒有用;what's the use of=…有什麼用;for use in=供…使用;widely used=被廣泛使用@used to V 過去常；be used to Ving 習慣；be used to V 被用來\n\
used@~ to N/Ving=習慣:the noise, living alone@used to V=以前常做@get used to=逐漸習慣;a used car=二手車@be used to Ving 習慣；used to V 過去常…\n\
useful@~ for N/Ving=對…有用:studying, cooking;~ to sb.=對某人有用:students;~ in Ving=在…上有用:solving problems@it is ~ to V=做…很有用@useful information=有用的資訊;come in useful=派上用場;prove useful=證明有用\n\
usefulness@~ of N=…的用處:the tool\n\
useless@~ for N=對…沒有用:the job@it is ~ to V=做…沒用;it is ~ Ving=做…沒用@completely useless=完全沒用\n\
user@@@Internet users=網路使用者;user-friendly=容易使用的;a user name=使用者名稱\n\
usher@~ in N=開啟、迎來:a new era;~ sb. into N=引領某人進:the hall@@a theater usher=劇院帶位員\n\
usual@as ~=像平常一樣;than ~=比平常@it is ~ for sb. to V=某人做…很平常@business as usual=照常營業;more than usual=比平常多;the usual place=老地方;earlier than usual=比平常早\n\
usually@@@as usual=一如往常;usually V=通常做@放在一般動詞前、be 動詞後\n\
utensil@@@cooking utensils=廚具;kitchen utensils=廚房用具;eating utensils=餐具\n\
utility@@@public utilities=公用事業（水電瓦斯）;utility bills=水電費\n\
utilization@~ of N=…的利用:resources, space@@the full utilization of=充分利用\n\
utilize@~ N for N=把…用於:energy@@utilize resources=利用資源\n\
utmost@do one's ~=盡全力@@of the utmost importance=極為重要的;utmost care=極為小心\n\
utter@@@utter a word=說一句話;an utter failure=徹底的失敗;in utter silence=在一片寂靜中\n\
utterly@@@utterly ridiculous=荒謬至極;utterly exhausted=筋疲力盡\n\
vacancy@~ for N=…的空缺:a driver@@fill a vacancy=補空缺;no vacancies=客滿\n\
vacant@@@a vacant seat=空位;a vacant room=空房;a vacant look=茫然的眼神\n\
vacation@on ~=度假中;~ to N=到…的假期:Hawaii;~ from N=暫離…:work@@summer vacation=暑假;take a vacation=休假;go on vacation=去度假;a vacation spot=度假勝地;winter vacation=寒假\n\
vaccination@~ against N=預防…的接種:flu@@get a vaccination=打疫苗\n\
vaccine@~ against N=…的疫苗:flu;~ for N=…的疫苗:COVID-19@@get a vaccine=接種疫苗;develop a vaccine=研發疫苗\n\
vacuum@in a ~=在真空中@@a vacuum cleaner=吸塵器\n\
vague@~ about N=對…說得很模糊:his plans@@a vague memory=模糊的記憶;a vague answer=含糊的回答\n\
vaguely@@@vaguely remember=依稀記得;vaguely familiar=有點眼熟的\n\
vain@in ~=徒勞無功;~ about N=對…自負:his looks@@try in vain=白費力氣;a vain attempt=徒勞的嘗試\n\
valid@~ for N=…內有效:three months@@a valid passport=有效護照;a valid reason=正當的理由\n\
validity@~ of N=…的有效性:the test, the claim@@question the validity of=質疑…的可信度\n\
valley@in the ~=在山谷中@@Silicon Valley=矽谷;a river valley=河谷;hill and valley=山丘與山谷\n\
valuable@~ to N=對…有價值:the company, me;~ for N=對…很有用:learning@@valuable advice=寶貴的建議;valuable experience=寶貴的經驗;valuable time=寶貴的時間;valuable information=有價值的資訊\n\
value@~ of N=…的價值:education, money;of great ~=很有價值;~ N for N=因…重視:its quality;~ N as N=把…看重為:a friend@@highly value=非常重視;place value on=重視…;good value for money=物超所值;of little value=沒什麼價值;moral values=道德觀;market value=市價;face value=票面價值;family values=家庭價值觀\n\
van@@@a delivery van=送貨車;a moving van=搬家貨車\n\
vandalism@@@an act of vandalism=破壞公物的行為@不可數\n\
vanilla@@@vanilla ice cream=香草冰淇淋;vanilla extract=香草精;plain vanilla=普通、無特色的\n\
vanish@~ from N=從…消失:sight, the earth;~ into N=消失在:thin air\n\
vanity@@@out of vanity=出於虛榮\n\
vapor@@@water vapor=水蒸氣;vapor trail=飛機雲\n\
vaporize@@@water vaporizes=水蒸發\n\
variable@@@variable weather=多變的天氣\n\
variant@~ of N=…的變體:the word, the virus@@a new variant=新變種\n\
variation@~ in N=…的變化:color, temperature;~ on N=…的變化版:the theme@@regional variation=地區差異\n\
variety@a ~ of N=各式各樣的:reasons, foods, colors@@a wide variety of=各種各樣的…;a great variety of=種類繁多的;add variety to=為…增添變化@a variety of 後面接複數名詞，動詞用複數\n\
various@@@various kinds of=各種的;various factors=各種因素;for various reasons=因為種種原因;in various ways=用各種方式@後面接複數名詞\n\
vary@~ with N=隨…而變:age, the season;~ in N=在…上不同:size, price;~ from A to B=從 A 到 B 各不相同:person to person, place to place@@vary widely=差異很大;varying degrees=不同程度\n\
vase@@@a flower vase=花瓶;a vase of roses=一瓶玫瑰\n\
vast@@@the vast majority of=絕大多數的…;a vast amount of=大量的…;a vast area=廣大的區域\n\
vastly@@@vastly different=非常不同;vastly improved=大幅改善的;vastly superior=遠勝的\n\
vault@@@a bank vault=銀行金庫;the pole vault=撐竿跳\n\
vegan@@@a vegan diet=純素飲食;go vegan=改吃純素\n\
vegetable@@@eat more vegetables=多吃蔬菜;grow vegetables=種菜;fruits and vegetables=蔬果;fresh vegetables=新鮮蔬菜;organic vegetables=有機蔬菜\n\
vegetarian@@@a vegetarian diet=素食;go vegetarian=開始吃素\n\
vegetation@@@dense vegetation=茂密的植被;tropical vegetation=熱帶植物@不可數\n\
vehicle@~ for N=…的媒介:ideas@@an electric vehicle=電動車;a motor vehicle=機動車輛\n\
veil@~ of N=一層…:secrecy, mist@@a bridal veil=新娘頭紗;lift the veil on=揭開…的面紗;behind the veil=在面紗後\n\
vein@in the same ~=以同樣的風格\n\
velvet@@@a velvet dress=天鵝絨洋裝;the Velvet Revolution=天鵝絨革命;as smooth as velvet=如天鵝絨般柔滑\n\
vendor@@@a street vendor=路邊攤販;food vendors=小吃攤;an ice cream vendor=賣冰小販\n\
vent@~ N on N=把…發洩在:his anger, others@@an air vent=通風口\n\
ventilate@@@ventilate a room=使房間通風;well-ventilated=通風良好的\n\
venture@~ into N=冒險進入:the forest, new markets@~ to V=冒昧做@nothing ventured, nothing gained=不入虎穴，焉得虎子;a joint venture=合資\n\
venue@~ for N=…的場地:the concert@@a concert venue=演唱會場地;change of venue=更換場地\n\
verb@@@a transitive verb=及物動詞;an irregular verb=不規則動詞\n\
verbal@@@verbal communication=口語溝通;verbal abuse=言語暴力;a verbal agreement=口頭協議\n\
verbally@@@verbally abuse=言語辱罵;agree verbally=口頭同意\n\
verdict@~ on N=對…的裁決、判斷:the case@@reach a verdict=做出裁決;a guilty verdict=有罪判決\n\
verge@on the ~ of N/Ving=瀕臨:extinction, tears\n\
verify@@verify that S V=確認…@verify the facts=查證事實;verify one's identity=驗證身分\n\
versatile@@@a versatile actor=多才多藝的演員;a versatile tool=多用途的工具\n\
verse@@@write in verse=用韻文寫作;the first verse=第一節;chapter and verse=詳細依據;blank verse=無韻詩\n\
version@~ of N=…的版本:the story, the movie@@the latest version=最新版本;the original version=原版\n\
versus@A ~ B=A 對 B:Japan, Korea@@nature versus nurture=先天與後天@縮寫 vs.\n\
vertical@@@a vertical line=垂直線;a vertical cliff=垂直的懸崖\n\
very@@@very much=非常;the very N=正是那個;very few=很少;not very=不太@very 修飾形容詞、副詞；修飾比較級用 much\n\
vessel@@@a blood vessel=血管;a fishing vessel=漁船;a cooking vessel=炊具;an empty vessel=空容器\n\
vest@@@a life vest=救生衣;a bulletproof vest=防彈背心;be vested in=（權力）歸屬於\n\
veteran@@@a war veteran=退伍軍人;a veteran teacher=資深教師\n\
veterinarian@@@see a veterinarian=看獸醫@口語 vet\n\
veto@~ over N=對…的否決權:the plan@@veto a bill=否決法案;the power of veto=否決權;use one's veto=行使否決權@複數 vetoes\n\
via@@@via email=透過電子郵件;via satellite=透過衛星;via Tokyo=經由東京\n\
viable@@@a viable option=可行的選擇;economically viable=經濟上可行\n\
vibrant@@@vibrant colors=鮮豔的色彩;a vibrant city=充滿活力的城市\n\
vibrate@~ with N=因…震動:the music\n\
vibration@@@feel the vibration=感覺到震動;sound vibrations=聲音振動;vibration mode=震動模式\n\
vice@@@vice president=副總統、副總裁;virtue and vice=善與惡\n\
vicinity@in the ~ of N=在…附近:the station@@the immediate vicinity=緊鄰地區\n\
vicious@@@a vicious circle=惡性循環;a vicious attack=惡毒的攻擊\n\
victim@~ of N=…的受害者:war, crime, bullying;fall ~ to N=成為…的受害者:a trick@@flood victims=水災災民\n\
victimize@be ~d by N=受…迫害:bullies\n\
victor@@@the victor of=…的勝利者;to the victor go the spoils=勝者為王\n\
victory@~ over N=戰勝:the enemy;~ in N=在…的勝利:the election@@win a victory=獲勝\n\
video@on ~=錄在影片上;~ of N=…的影片:the event@@watch a video=看影片;a video game=電玩;upload a video=上傳影片;a video clip=短片;make a video=拍影片;video call=視訊通話\n\
view@~ of N=…的景色；對…的看法:the sea, life;~ on N=對…的看法:the issue;in ~ of N=鑑於:the weather;~ N as N=把…視為:a threat;in one's ~=依某人看來;with a ~ to N/Ving=為了:improving service;on ~=展出中@@point of view=觀點;a different view=不同的看法;come into view=映入眼簾;a room with a view=有景觀的房間;an opposing view=相反的意見@with a view to 的 to 是介係詞，接 Ving\n\
viewer@@@TV viewers=電視觀眾;viewer ratings=收視率;attract viewers=吸引觀眾\n\
viewpoint@from the ~ of N=從…的觀點:a child;~ on N=對…的觀點:the issue\n\
vigor@with ~=有活力地:work@@full of vigor=充滿活力\n\
vigorous@@@vigorous exercise=激烈運動\n\
vigorously@@@exercise vigorously=激烈運動;vigorously oppose=強烈反對\n\
villa@@@a holiday villa=度假別墅;a seaside villa=海濱別墅\n\
village@@@a small village=小村莊;the global village=地球村;a fishing village=漁村\n\
villager@@@local villagers=當地村民\n\
villain@@@the villain of the piece=罪魁禍首;play the villain=演反派;heroes and villains=英雄與壞蛋\n\
vine@@@grape vines=葡萄藤;wither on the vine=未開花結果就枯萎;climbing vines=攀藤\n\
vinegar@@@rice vinegar=米醋;oil and vinegar=油醋;white vinegar=白醋\n\
vineyard@@@a family vineyard=家族葡萄園\n\
violate@@@violate the law=違法;violate the rules=違規;violate sb.'s rights=侵害某人的權利\n\
violation@in ~ of N=違反:the law;~ of N=違反…:human rights@@a traffic violation=交通違規\n\
violator@@@traffic violators=交通違規者\n\
violence@~ against N=對…的暴力:women@@domestic violence=家庭暴力;school violence=校園暴力;resort to violence=訴諸暴力@不可數\n\
violent@@@a violent crime=暴力犯罪;a violent storm=猛烈的暴風雨\n\
violently@@@shake violently=劇烈搖晃;react violently=反應激烈\n\
violet@@@a shrinking violet=害羞的人;ultra-violet=紫外線的;African violets=非洲堇\n\
violin@@@play the violin=拉小提琴;a violin concert=小提琴音樂會\n\
violinist@@@a solo violinist=小提琴獨奏家;a talented violinist=有天分的小提琴家\n\
viral@@@go viral=爆紅;a viral video=瘋傳的影片;a viral infection=病毒感染\n\
virgin@@@extra virgin olive oil=特級初榨橄欖油;virgin forest=原始森林;virgin land=處女地;the Virgin Mary=聖母瑪利亞\n\
virginity@@@lose one's virginity=失去童貞\n\
virtual@@@virtual reality=虛擬實境;a virtual meeting=視訊會議;a virtual impossibility=幾乎不可能的事\n\
virtually@@@virtually impossible=幾乎不可能;virtually all=幾乎所有\n\
virtue@by ~ of N=憑藉、由於:his position@@patience is a virtue=耐心是美德\n\
virtuous@@@a virtuous life=品德高尚的生活;a virtuous circle=良性循環\n\
virus@@@a computer virus=電腦病毒;catch a virus=感染病毒;spread a virus=傳播病毒\n\
visa@~ for N=…的簽證:Japan@@obtain a visa=取得簽證;apply for a visa=申請簽證;a tourist visa=觀光簽證;a student visa=學生簽證\n\
visibility@@@poor visibility=能見度差;increase visibility=提高能見度\n\
visible@~ to N=看得到的:the naked eye;~ from N=從…看得到:space@@clearly visible=清楚可見\n\
vision@~ of N=對…的願景:the future@@poor vision=視力差;have good vision=視力好;a clear vision=清楚的願景\n\
visionary@@@a visionary leader=有遠見的領袖\n\
visit@~ to N=拜訪…:a museum, my grandma;on a ~=在參訪中;~ with sb.=與某人聊天:a friend;~ from sb.=某人的來訪:an old friend@@pay a visit to=拜訪…;a surprise visit=突然造訪;visit a place=參觀地方;visit sb. in the hospital=探病@動詞及物，不加 to；名詞才用 a visit to\n\
visitor@~ to N=…的訪客:the museum, Taiwan;~ from N=來自…的訪客:abroad@@a visitor center=遊客中心;foreign visitors=外國訪客;attract visitors=吸引遊客\n\
visual@@@visual arts=視覺藝術;visual effects=視覺效果\n\
visualize@@visualize Ving=想像做@visualize the scene=想像場景\n\
visually@@@visually impaired=視障的;visually attractive=視覺上吸引人的\n\
vital@~ to N=對…極重要:health, success;~ for N=對…不可或缺:growth@it is ~ that S (should) V=…極重要;it is ~ to V=做…很重要@play a vital role in=在…扮演極重要的角色;vital signs=生命跡象\n\
vitality@@@full of vitality=充滿活力;economic vitality=經濟活力\n\
vitally@@@vitally important=極為重要的\n\
vitamin@@@be rich in vitamin C=富含維他命 C;take vitamins=吃維他命\n\
vivid@@@a vivid description=生動的描述;a vivid memory=清晰的記憶;vivid colors=鮮豔的顏色\n\
vividly@@@remember vividly=清楚記得;vividly describe=生動描述\n\
vocabulary@@@build up one's vocabulary=累積字彙;a large vocabulary=字彙量大;expand one's vocabulary=增加字彙@「字彙量大」用 large，不用 many\n\
vocal@~ about N=大聲表達:his views@@vocal cords=聲帶\n\
vocation@~ for N=對…的使命感:teaching@@find one's vocation=找到志業\n\
vocational@@@a vocational school=職業學校;vocational training=職業訓練\n\
vogue@in ~=流行中@@come into vogue=開始流行\n\
voice@in a … ~=用…的聲音:low, loud;at the top of one's ~=用最大的聲音@@raise one's voice=提高音量;lose one's voice=失聲;have a voice in=對…有發言權;voice one's opinion=表達意見;tone of voice=語氣;lower one's voice=壓低聲音@人聲用 voice；聲響用 sound\n\
volcanic@@@a volcanic eruption=火山爆發;volcanic ash=火山灰\n\
volcano@@@an active volcano=活火山;a volcano erupts=火山爆發\n\
volleyball@@@play volleyball=打排球;beach volleyball=沙灘排球;a volleyball team=排球隊\n\
voltage@@@high voltage=高電壓\n\
volume@~ of N=…的量:traffic, sales@@turn down the volume=把音量調小;turn up the volume=把音量調大\n\
voluntarily@@@voluntarily leave=自願離開\n\
voluntary@@@voluntary work=志工工作;on a voluntary basis=自願地@反義字 compulsory\n\
volunteer@~ for N=自願參加:the job;~ at N=在…當志工:the hospital;~ as N=自願擔任:a guide@~ to V=自願做@volunteer work=志工工作;do volunteer work=做志工\n\
vomit@~ up N=吐出:his lunch@@feel like vomiting=想吐;vomit blood=吐血\n\
vote@~ for N=投票給、贊成:him, the plan;~ against N=投票反對:the law;~ on N=對…投票表決:the issue@vote to V=投票決定做@cast a vote=投票;the right to vote=投票權\n\
voter@@@register voters=登記選民;young voters=年輕選民\n\
voucher@~ for N=…的兌換券:a meal@@a gift voucher=禮券;a discount voucher=折價券;a travel voucher=旅遊券\n\
vow@@vow to V=發誓做;vow that S V=發誓…@make a vow=發誓;keep a vow=遵守誓言;wedding vows=結婚誓詞\n\
vowel@@@a vowel sound=母音;long vowels=長母音;vowels and consonants=母音與子音\n\
voyage@~ to N=到…的航行:America;on a ~=航行中@@a long voyage=長途航行;a maiden voyage=處女航\n\
vulgar@@@vulgar language=粗俗的語言\n\
vulnerable@~ to N=容易受…傷害:attack, disease, climate change@@vulnerable groups=弱勢族群;leave sb. vulnerable to=使某人容易受到…\n\
wag@@@wag its tail=搖尾巴\n\
wage@on a low ~=領低薪@@the minimum wage=最低工資;a living wage=維生薪資;a wage increase=加薪\n\
wagon@@@a horse-drawn wagon=馬拉的貨車;jump on the bandwagon=跟風;a station wagon=旅行車\n\
waist@@@around one's waist=圍在腰上;a slim waist=細腰;waist-deep=水深及腰\n\
wait@~ for N=等:the bus, you;~ on sb.=服侍某人:customers;~ in line=排隊等@can't ~ to V=等不及要做;~ for sb. to V=等某人做;~ to V=等著做@wait and see=靜觀其變;a waiting list=候補名單;keep sb. waiting=讓某人等;wait a minute=等一下;can hardly wait=等不及@不及物，等人要加 for\n\
waitress@@@call the waitress=叫女服務生;work as a waitress=當服務生\n\
wake@~ up=醒來;~ sb. up=叫醒某人;~ up to N=意識到:the danger;in the ~ of N=在…之後（隨之而來）:the storm@@wake up early=早起;wide awake=完全清醒;a wake-up call=警鐘@三態 wake-woke-woken\n\
waken@~ to N=被…喚醒；意識到:the noise, danger@@waken sb. from sleep=把某人從睡夢中喚醒@也作 wake (up)\n\
walk@~ at N=以…走路:a fast pace;~ to N=走路到:school;~ around N=在…走動:the park;~ along N=沿著…走:the beach;~ out of N=走出:the room;~ N to N=陪…走到:the bus stop@@go for a walk=去散步;take a walk=散步;walk the dog=遛狗;people from all walks of life=各行各業的人;a ten-minute walk=走路十分鐘\n\
wall@on the ~=在牆上@@the Great Wall=長城;hit a wall=碰壁;wall-to-wall=整面的\n\
wallet@@@lose one's wallet=掉錢包;a leather wallet=皮夾;a digital wallet=電子錢包\n\
wallpaper@@@hang wallpaper=貼壁紙;change one's wallpaper=換桌布\n\
walnut@@@a walnut tree=核桃樹;walnut cake=核桃蛋糕\n\
wander@~ around N=閒逛:the streets;~ off=走開、走散@@one's mind wanders=心不在焉\n\
want@~ N for N=想要…作為:his birthday;for ~ of N=因缺乏:money@~ to V=想做;~ sb. to V=想要某人做;~ Ving=需要被…@want nothing to do with=不想和…有關;what do you want=你想要什麼;wants and needs=想要與需要@不說 want that S V\n\
war@at ~ with N=與…交戰:its neighbor;~ on N=對…的戰爭:drugs, poverty;~ against N=對抗…的戰爭:the enemy;~ between A and B=A 與 B 的戰爭:the two countries;at ~=交戰中@@World War II=第二次世界大戰;a civil war=內戰;declare war=宣戰;go to war=開戰;the outbreak of war=戰爭爆發\n\
ward@~ off N=避開、擋住:evil, a cold@@a hospital ward=病房;a maternity ward=產科病房;psychiatric ward=精神科病房\n\
warden@@@a prison warden=典獄長\n\
wardrobe@in the ~=在衣櫃裡@@a summer wardrobe=夏季服裝;a wardrobe malfunction=走光\n\
warehouse@@@a warehouse store=量販店;a storage warehouse=倉庫;an old warehouse=舊倉庫\n\
warfare@@@chemical warfare=化學戰;modern warfare=現代戰爭;guerrilla warfare=游擊戰@不可數\n\
warm@~ up=暖身、變暖;~ to N=漸漸喜歡:the idea@@global warming=全球暖化;warm temperatures=溫暖的氣溫;a warm welcome=熱烈歡迎;keep warm=保暖;a warm smile=溫暖的微笑;warm-hearted=熱心的\n\
warmth@@@body warmth=體溫;keep warmth in=保暖@不可數\n\
warn@~ sb. of N=警告某人（有…）:the danger;~ sb. about N=提醒某人小心:the dog;~ sb. against Ving=警告某人不要:swimming here@~ sb. (not) to V=警告某人（不）要做;~ sb. that S V=警告某人…@a warning sign=警告標誌\n\
warning@without ~=毫無預警@@a warning sign=警告標誌;give a warning=發出警告;ignore a warning=不理會警告\n\
warrant@~ for N=…的令狀:his arrest@@a search warrant=搜索票\n\
warranty@~ on N=…的保固:the phone;under ~=在保固期內:it is still@@a two-year warranty=兩年保固\n\
warrior@@@a brave warrior=勇敢的戰士;Terracotta Warriors=兵馬俑;a keyboard warrior=鍵盤戰士\n\
warship@@@a naval warship=海軍軍艦\n\
wartime@in ~=在戰時@@wartime experiences=戰時經歷\n\
wary@~ of N/Ving=提防:strangers, making mistakes@@keep a wary eye on=小心留意\n\
wash@~ up=洗手洗臉、洗碗;~ off N=洗掉:the dirt;~ away N=沖走:the bridge@@wash the dishes=洗碗;wash one's hands=洗手;brainwash=洗腦;wash clothes=洗衣服\n\
waste@~ of N=…的浪費:time, money;~ N on N=把…浪費在:junk food;go to ~=被浪費掉@~ time Ving=浪費時間做@medical waste=醫療廢棄物;food waste=食物浪費;reduce waste=減少浪費;plastic waste=塑膠垃圾;industrial waste=工業廢棄物;what a waste=真浪費;a waste of breath=白費口舌\n\
wasteland@@@turn into a wasteland=變成荒地\n\
wastewater@@@treat wastewater=處理廢水;industrial wastewater=工業廢水\n\
watch@~ out for N=小心:cars;~ for N=留意:the signal;~ over N=看守、照顧:the child@~ sb. V/Ving=看著某人做@watch a movie=看電影;watch TV=看電視;keep watch=守候;watch your step=小心腳步;watch one's weight=控制體重;keep a close watch on=密切注意…\n\
water@in the ~=在水裡;~ the N=給…澆水:plants@@fresh water=淡水;bottled water=瓶裝水;drinking water=飲用水;clean water=乾淨的水;water supply=供水;tap water=自來水;running water=自來水;a glass of water=一杯水;save water=節約用水;water pollution=水汙染;in hot water=惹上麻煩@「水」不可數\n\
watercolor@in ~=用水彩@@a watercolor painting=水彩畫\n\
waterfall@@@a beautiful waterfall=美麗的瀑布;a waterfall crashes=瀑布奔瀉\n\
watermelon@@@a slice of watermelon=一片西瓜;watermelon juice=西瓜汁;seedless watermelon=無籽西瓜\n\
waterproof@@@a waterproof jacket=防水外套\n\
wave@~ of N=一波…:heat, attacks;~ to sb.=向某人揮手:the crowd;~ goodbye to sb.=向某人揮手道別:them@@a heat wave=熱浪;make waves=興風作浪;sound waves=聲波;wave a flag=揮旗;ride the wave=順勢而為\n\
wax@@@a wax museum=蠟像館;a wax candle=蠟燭;ear wax=耳垢;wax and wane=盛衰消長\n\
way@on the ~ to N=在去…的路上:school;by the ~=順道一提;in a … ~=以…方式:different;in this ~=這樣;in the ~=擋路;by ~ of N=經由、藉由:Tokyo;in some ~s=在某些方面;out of the ~=不擋路;on one's ~=在路上@~ to V=做…的方法;~ of Ving=做…的方法;the ~ S V=…的方式@find a way=想辦法;a simple way=簡單的方法;change the way S V=改變…的方式;a traditional way=傳統的方式;make one's way=前進;lose one's way=迷路;give way to=讓步給…;the right way=正確的方式;no way=不可能;feel the same way=有同感;way of life=生活方式;have one's own way=隨心所欲\n\
wayward@@@a wayward child=任性的孩子\n\
weak@~ in N=在…方面弱:math@@a weak point=弱點;feel weak=感到虛弱;strengths and weaknesses=優缺點;a weak spot for=對…沒有抵抗力;a weak excuse=牽強的藉口\n\
weaken@@@weaken the immune system=削弱免疫系統;weaken the economy=使經濟衰弱@反義字 strengthen\n\
weakness@~ in N=在…的弱點:the system;~ for N=偏愛:chocolate@@strengths and weaknesses=優缺點\n\
wealth@~ of N=豐富的…:experience, information@@gain wealth=獲得財富;health is wealth=健康就是財富;the gap in wealth=貧富差距;accumulate wealth=累積財富@不可數\n\
wealthy@the ~=有錢人@@a wealthy family=富裕家庭;wealthy people=有錢人\n\
weapon@~ against N=對抗…的武器:disease@@a deadly weapon=致命武器;nuclear weapons=核武\n\
wear@~ N with N=把…搭配…穿:jeans;~ out=磨損、累壞;~ off=逐漸消失;be worn out=筋疲力盡;~ away=磨損@@wear clothes=穿衣服;wear glasses=戴眼鏡;wear a mask=戴口罩;wear a smile=帶著微笑;wear makeup=化妝;wear perfume=擦香水@「穿戴的狀態」；穿上的動作用 put on；三態 wear-wore-worn\n\
wearer@@@a glasses wearer=戴眼鏡的人;protect the wearer=保護穿戴者\n\
wearily@@@sigh wearily=疲憊地嘆氣\n\
weary@~ of N/Ving=對…厭倦:waiting@@weary eyes=疲憊的雙眼\n\
weather@in … ~=在…天氣裡:cold;under the ~=身體不適@@bad weather=壞天氣;weather conditions=天氣狀況;the weather forecast=天氣預報;weather permitting=天氣許可的話;weather the storm=度過難關;severe weather=惡劣天氣@不可數，不說 a good weather\n\
weave@~ N into N=把…編進:flowers, a crown;~ through N=穿梭於:traffic@@weave cloth=織布@三態 weave-wove-woven\n\
web@on the Web=在網路上@@a web page=網頁;a spider's web=蜘蛛網\n\
webpage@@@visit a webpage=瀏覽網頁\n\
website@on the ~=在網站上@@visit a website=瀏覽網站;an official website=官網;design a website=設計網站\n\
wed@@@newly wed=新婚的;be wed to=執著於\n\
wedding@at a ~=在婚禮上@@attend a wedding=參加婚禮;a wedding ring=婚戒;a wedding anniversary=結婚週年;a wedding ceremony=結婚典禮;wedding dress=婚紗\n\
wednesday@on Wednesday=在星期三;on Wednesday N=在星期三…:morning, night@@every Wednesday=每個星期三;next Wednesday=下星期三@next、last、every 前面不加 on\n\
weed@~ out N=淘汰、清除:bad ideas@@pull weeds=拔雜草;grow like a weed=長得很快;sea weed=海草\n\
week@@@next week=下週;twice a week=一週兩次;for weeks=好幾週;a two-week vacation=兩週的假期;weekdays=平日;the week after next=下下週\n\
weekday@on ~s=在平日@@a weekday morning=平日早上\n\
weekend@on the ~=在週末;over the ~=在整個週末@@this weekend=這個週末;a long weekend=連假;have a nice weekend=週末愉快;on weekends=每逢週末\n\
weekly@@@a weekly meeting=每週會議;twice weekly=一週兩次\n\
weep@~ for N=為…哭泣:joy;~ over N=為…哭泣:her loss@@burst out weeping=突然哭出來@三態 weep-wept-wept\n\
weigh@~ A against B=權衡 A 與 B:the benefits, the risks;~ on N=使…心情沉重:his mind@~ 60 kilograms=重六十公斤@weigh the pros and cons=權衡利弊;weigh oneself=量體重\n\
weight@~ of N=…的重量:the box;by ~=按重量@@lose weight=減重;body weight=體重;gain weight=變胖;put on weight=體重增加;watch one's weight=控制體重;carry weight=有影響力;a weight off one's mind=放下心中大石\n\
weird@@it is ~ that S V=…很怪@a weird dream=奇怪的夢;look weird=看起來很怪\n\
welcome@~ to N=歡迎來到:Taiwan;~ N with N=以…迎接:open arms@be ~ to V=歡迎做…@you're welcome=不客氣;a warm welcome=熱烈歡迎;make sb. feel welcome=讓某人感到受歡迎;welcome change=歡迎改變\n\
welfare@~ of N=…的福祉:children;on ~=領救濟金@@social welfare=社會福利;animal welfare=動物福利\n\
well@as ~=也;as ~ as N=以及:his brother;~ off=富裕;do ~ in N=在…表現好:school@may as ~ V=不妨做@well-known=有名的;well trained=訓練有素的;well prepared=準備充分的;go well=順利;well done=做得好;get well soon=早日康復;well-being=幸福健康;speak well of=說…好話;just as well=幸好@A as well as B 動詞跟著 A\n\
wellness@@@physical wellness=身體健康;a wellness program=健康促進計畫\n\
west@in the ~ of N=在…的西部:the country;~ of N=在…以西:the city@@the West Coast=西岸;the Wild West=荒野西部;East meets West=東西交會\n\
western@@@the Western world=西方世界;Western culture=西方文化;western countries=西方國家;Western medicine=西醫\n\
wet@@@get wet=弄濕;soaking wet=濕透的;wet paint=油漆未乾;a wet blanket=掃興的人\n\
whale@@@whale watching=賞鯨;a blue whale=藍鯨;a killer whale=虎鯨;have a whale of a time=玩得很開心\n\
wharf@@@Fisherman's Wharf=漁人碼頭;at the wharf=在碼頭\n\
what@~ about N=…怎麼樣:you;~ if S V=如果…怎麼辦;~ for=為了什麼@~ to V=做什麼;~ S V=…的事物@what's more=而且;what a pity=真可惜;what is worse=更糟的是;so what=那又怎樣;what matters=重要的是\n\
whatever@@~ S V=無論什麼@whatever happens=無論發生什麼;or whatever=或之類的;whatever it takes=不惜一切代價\n\
whatsoever@@@no N whatsoever=完全沒有…;nothing whatsoever=完全沒有@放在否定名詞後面加強語氣\n\
wheat@@@wheat flour=麵粉;whole wheat bread=全麥麵包;a wheat field=麥田@不可數\n\
wheel@behind the ~=開車中;at the ~=掌舵、開車@@reinvent the wheel=白費力氣重做;a steering wheel=方向盤;a wheelchair=輪椅;Ferris wheel=摩天輪\n\
wheelchair@in a ~=坐輪椅:a man@@wheelchair users=輪椅使用者\n\
when@@~ S V=當…時;~ to V=何時該做@since when=從什麼時候開始;when it comes to=說到…@時間子句用現在式代替未來\n\
whenever@@~ S V=無論何時、每當@whenever possible=只要可能\n\
where@@~ to V=該在哪裡做@where ... from=來自哪裡;this is where=這就是…的地方\n\
whereabouts@@@one's whereabouts are unknown=下落不明;reveal one's whereabouts=透露行蹤\n\
whereas@@S V, ~ S V=…，然而…\n\
whereby@~ S V=藉以…@@a system whereby=藉以…的制度@正式用語，＝by which\n\
wherever@@~ S V=無論在哪裡…@wherever you go=無論你去哪裡;wherever possible=只要可能\n\
whether@@~ S V (or not)=是否…;~ to V=是否要做;~ A or B=不論 A 或 B@whether you like it or not=不管你喜不喜歡;it depends on whether=取決於是否…;decide whether to V=決定是否做…@介係詞後、不定詞前用 whether，不用 if\n\
which@in ~ S V=在其中…（＝where）@~ to V=該…哪一個@in which case=在那種情況下;which of the following=下列何者;all of which=這些全都\n\
whichever@@~ S V=無論哪個…@whichever you like=你喜歡哪個都行\n\
whiff@~ of N=一陣…的氣味:perfume, smoke@@catch a whiff of=聞到一陣\n\
while@for a ~=一會兒;once in a ~=偶爾@~ S V=當…時；雖然、然而…;~ Ving=在做…時@after a while=過一會兒;worth one's while=值得花時間;a while ago=不久前;all the while=一直\n\
whine@~ about N=抱怨:the food@@stop whining=別抱怨;the whine of=…的尖嘯聲\n\
whip@~ up N=激起；快速做好:support, a meal@@whipped cream=鮮奶油;crack the whip=嚴加督促;whip eggs=打蛋\n\
whiskey@@@a glass of whiskey=一杯威士忌;Scotch whisky=蘇格蘭威士忌\n\
whisper@~ to sb.=對某人低語:me;in a ~=小聲地:speak@whisper N in one's ear=在某人耳邊低語\n\
whistle@~ at N=對…吹口哨:the dog@@blow a whistle=吹哨子\n\
white@in ~=穿白色衣服@@the White House=白宮;white lie=善意的謊言;white collar=白領的;white rice=白飯;black and white=黑白\n\
who@@~ to V=該…誰@who else=還有誰;those who=…的人;who knows=誰知道\n\
whoever@@~ V=無論是誰…都@whoever comes=不論誰來\n\
whole@on the ~=大體上;as a ~=整體來看;~ of N=整個…:the class@@the whole story=完整經過;the whole world=全世界;a whole new=全新的…;the whole day=一整天@the whole + N＝all the + N\n\
wholeheartedly@@@wholeheartedly support=全心支持\n\
wholesale@@@wholesale prices=批發價;a wholesale market=批發市場;wholesale changes=大規模的改變;wholesale and retail=批發與零售\n\
wholesome@@@wholesome food=有益健康的食物\n\
wholly@@@wholly different=完全不同;not wholly=不完全\n\
whom@to ~=向（誰、該人）;with ~=和（誰、該人）@@whom it may concern=敬啟者;with whom=和…一起的（人）@介係詞後用 whom，不用 who\n\
whomever@@~ S V=…的任何人@whomever you like=你喜歡的任何人@受格；口語多用 whoever\n\
whose@@@whose N=誰的…;a N whose=其…的@關係代名詞所有格：a boy whose father is a doctor\n\
why@@the reason ~ S V=…的原因@that is why=這就是為什麼;why not=何不;why don't you V=你何不做\n\
wicked@@@a wicked witch=邪惡的女巫;a wicked smile=壞壞的笑;no rest for the wicked=忙得沒得休息\n\
wide@~ in N=寬…:two meters@@a wide range of=各式各樣的…;a wide variety of=種類繁多的…;open wide=張大;far and wide=到處;wide awake=完全清醒;widely used=廣泛使用的;worldwide=全世界的\n\
widely@@@widely used=廣泛使用的;widely accepted=廣為接受的;vary widely=差異很大;widely known=廣為人知的\n\
widen@@@widen the gap=擴大差距;widen one's horizons=拓展視野\n\
widespread@@@widespread use=廣泛使用;widespread support=廣泛支持;widespread damage=大範圍損害\n\
widow@@@a war widow=戰爭寡婦;be widowed=喪偶;a rich widow=富有的寡婦@鰥夫是 widower\n\
width@@@ten meters in width=寬十公尺\n\
wield@~ N over N=對…行使:power, the people@@wield power=掌權;wield influence=發揮影響力;wield a sword=揮劍\n\
wife@~ of sb.=某人的妻子:the president@@husband and wife=夫妻;a loving wife=慈愛的妻子\n\
wig@@@wear a wig=戴假髮;a blond wig=金色假髮\n\
wild@in the ~=在野外;~ about N=對…狂熱:him@@wild animals=野生動物;go wild=發狂;run wild=失控;wildlife=野生生物;wild flowers=野花\n\
wilderness@in the ~=在荒野中@@a wilderness area=荒野地區;a voice in the wilderness=不受重視的呼聲\n\
wildlife@@@wildlife conservation=野生動物保育;protect wildlife=保護野生動物;wildlife habitats=野生動物棲地@不可數\n\
wildly@@@wildly popular=極受歡迎的;cheer wildly=瘋狂歡呼;vary wildly=差異極大\n\
will@against one's ~=違背某人意願;at ~=隨意;of one's own free ~=自願地@the ~ to V=做…的意志@where there's a will, there's a way=有志者事竟成;free will=自由意志;a strong will=堅強的意志;make a will=立遺囑;goodwill=善意\n\
willing@@be ~ to V=願意做@ready and willing=樂意的;a willing helper=樂意幫忙的人;willingness to V=做…的意願@反義 unwilling／reluctant to V\n\
willingly@@@willingly accept=欣然接受\n\
willingness@@~ to V=願意做@show willingness=表現意願\n\
win@~ N for N=因…贏得:his work;~ over N=打敗；說服、贏得支持:the enemy, voters@@win a prize=得獎;win a medal=贏得獎牌;win first place=得第一名;win a race=贏得比賽;win a championship=贏得冠軍;win the game=贏得比賽;win sb.'s heart=贏得某人的心;win the election=勝選;a win-win situation=雙贏局面@win 比賽／獎；beat 對手；三態 win-won-won\n\
wind@~ up=結束、（最後）落得…;~ down=逐漸減弱、放鬆;powered by ~=靠風力推動@@a strong wind=強風;wind power=風力;get wind of=聽到風聲;the wind blows=風吹;second wind=恢復精神@風大用 strong\n\
windmill@@@an old windmill=老風車\n\
window@@@a window seat=靠窗座位;window shopping=逛街不買;open the window=開窗;a window of opportunity=時機\n\
windshield@@@a windshield wiper=雨刷;a cracked windshield=裂掉的擋風玻璃\n\
windy@@@a windy day=風大的日子;the Windy City=芝加哥\n\
wine@@@a glass of wine=一杯酒;red wine=紅酒\n\
wing@under one's ~=在某人羽翼下@@spread one's wings=展翅；自立;take sb. under one's wing=照顧、提攜某人;right wing=右派;the wings of a plane=機翼\n\
wink@~ at sb.=對某人眨眼:me@@not sleep a wink=完全沒睡;in the wink of an eye=一瞬間;give sb. a wink=對某人使眼色\n\
winner@~ of N=…的贏家:the prize@@a prize winner=得獎者\n\
winter@in (the) ~=在冬天@@winter vacation=寒假;a winter coat=冬天外套\n\
wipe@~ N off N=從…擦掉:the table;~ away=擦掉（眼淚）;~ out=徹底消滅@@wipe the table=擦桌子\n\
wire@@@a telephone wire=電話線;barbed wire=鐵絲網;copper wire=銅線;down to the wire=到最後一刻;wire money=匯錢\n\
wireless@@@wireless earphones=無線耳機;a wireless network=無線網路\n\
wisdom@@@words of wisdom=智慧之言;a wisdom tooth=智齒;conventional wisdom=一般人的看法@不可數\n\
wise@@it is ~ to V=做…是明智的;it is ~ of sb. to V=某人做…很明智@a wise decision=明智的決定;a wise choice=明智的選擇;a wise man=智者;be wise after the event=事後諸葛;otherwise=否則\n\
wish@~ for N=許願想要:world peace;~ sb. N=祝某人…:good luck@~ to V=希望做;~ (that) S V-ed=但願…（與現在事實相反）;~ sb. to V=希望某人做@make a wish=許願;best wishes=祝福;I wish I were=但願我是…;grant a wish=實現願望;wish sb. luck=祝某人好運;as you wish=如你所願@wish + 過去式；和過去相反用 had p.p.\n\
wit@@@at one's wits' end=束手無策;keep one's wits about one=保持機警;a quick wit=機智\n\
witch@@@a witch hunt=獵巫；政治迫害;a wicked witch=邪惡的女巫;a witch doctor=巫醫\n\
witchcraft@@@practice witchcraft=施巫術\n\
with@~ N=和…一起；用…；帶有…:friends, a knife, long hair@~ N Ving/p.p.=（附帶）讓…處於…@with the help of=在…的幫助下;with regard to=關於…;with all one's heart=全心全意;with ease=輕鬆地\n\
withdraw@~ from N=從…退出、撤退:the race, the war;~ N from N=從…提領:money, the bank@@withdraw one's support=撤回支持@三態 withdraw-withdrew-withdrawn\n\
wither@~ away=逐漸枯萎、消失@@flowers wither=花凋謝\n\
withhold@~ N from sb.=對某人隱瞞、不給:information, the police@@@三態 withhold-withheld-withheld\n\
within@~ N=在…之內:two days, walking distance, reach@@within reach=伸手可及;within walking distance=步行可到;within a week=一週內;from within=從內部;within limits=在範圍內\n\
without@~ N/Ving=沒有；不…:water, saying goodbye;~ fail=必定;~ doubt=毫無疑問;~ notice=未經通知;~ exception=無一例外@cannot … ~ Ving=每…必…@go without saying=不用說;do without=沒有…也行;without delay=立即;without permission=未經許可@without 後面接 N/Ving\n\
withstand@@@withstand high temperatures=耐高溫;withstand an earthquake=抗震@三態 withstand-withstood-withstood\n\
witness@~ to N=…的目擊者:the accident;be a ~ to N=見證:history@@witness an accident=目擊意外;an eyewitness=目擊者;bear witness to=證明…\n\
witty@@@a witty remark=機智的話\n\
wizard@@@a computer wizard=電腦奇才;the Wizard of Oz=綠野仙蹤;a financial wizard=理財高手\n\
woe@@@woe is me=我真可憐;financial woes=財務困難;tales of woe=悲慘故事\n\
wolf@~ down N=狼吞虎嚥:his dinner@@a pack of wolves=一群狼;cry wolf=發假警報;a wolf in sheep's clothing=披著羊皮的狼;a lone wolf=獨行俠@複數 wolves\n\
woman@@@an old woman=老婦人;a businesswoman=女商人;a pregnant woman=孕婦;women's rights=女權@複數 women\n\
wonder@~ about N=想知道、納悶:the future;~ at N=對…感到驚奇:the view;in ~=驚奇地@~ if/whether S V=想知道是否…;(it is) no ~ (that) S V=難怪…;I was ~ing if you could V=不知您能否…（客氣）@work wonders=產生奇效;the Seven Wonders of the World=世界七大奇觀;wonder why=納悶為什麼\n\
wonderful@~ at N=擅長:cooking@it is ~ that S V=…真棒;it is ~ to V=做…很棒@have a wonderful time=玩得很開心;a wonderful experience=美好的經驗;wonderful news=好消息\n\
wonderland@@@Alice in Wonderland=愛麗絲夢遊仙境;a winter wonderland=冬日仙境\n\
wood@be made of ~=由木頭製成;in the ~s=在森林裡@@out of the woods=脫離險境;knock on wood=老天保佑\n\
wooden@@@a wooden house=木屋;a wooden box=木箱;a wooden spoon=木匙\n\
woodpecker@@@a woodpecker pecks=啄木鳥啄木\n\
woods@in the ~=在樹林裡@@out of the woods=脫離險境;walk in the woods=在林中散步\n\
wool@@@a wool sweater=羊毛衣;pull the wool over one's eyes=蒙騙某人;pure wool=純羊毛@不可數\n\
word@in other ~s=換句話說;in a ~=簡言之;~ for ~=逐字地;~s of N=…的話:wisdom, advice;beyond ~s=難以言喻;in one's own ~s=用自己的話@the ~ is that S V=聽說…@keep one's word=守信;have a word with=和…談談;spread the word=傳播消息;put N into words=用言語表達…;at a loss for words=無言以對;give one's word=保證\n\
work@~ in N=在…（領域、地點）工作:a hospital;~ with N=與…合作:others;at ~=工作中;~ on N=致力於、處理:a project;~ out=解決；運動；成功;~ for N=為…工作:a company;~ as N=擔任:a waiter;out of ~=失業;~ of N=…的作品:art@~ to V=努力做@work hard=努力工作;work together=合作;work overtime=加班;go to work=上班;work wonders=有奇效;work experience=工作經驗@「工作」不可數；「作品」可數\n\
workaholic@@@become a workaholic=成為工作狂\n\
workbook@@@an English workbook=英文習作;complete the workbook=寫完習作\n\
worker@~ in N=…的工人:the factory@@an office worker=上班族;a social worker=社工;a factory worker=工廠工人;a hard worker=努力的人;foreign workers=外籍勞工\n\
workforce@@@join the workforce=進入職場;a skilled workforce=有技術的勞動力;cut the workforce=裁員\n\
workload@@@a heavy workload=工作量大;reduce the workload=減輕工作量\n\
workout@@@do a workout=做運動;a full-body workout=全身運動@名詞一個字；動詞是 work out\n\
workplace@in the ~=在職場@@workplace safety=職場安全;workplace bullying=職場霸凌;a modern workplace=現代職場\n\
workshop@~ on N=關於…的工作坊:writing@@attend a workshop=參加工作坊;hold a workshop=舉辦工作坊;a writing workshop=寫作工作坊\n\
worksite@at the ~=在工地@@worksite safety=工地安全\n\
world@around the ~=世界各地;in the ~=在世界上;all over the ~=全世界;the ~ of N=…的世界:science;for the ~=無論如何（都不）@@World War II=第二次世界大戰;the real world=現實世界;the outside world=外界;the Western world=西方世界;the whole world=全世界;world peace=世界和平;a world of difference=天壤之別;see the world=見世面;world record=世界紀錄\n\
worldwide@@@be popular worldwide=風靡全球;a worldwide problem=全球問題;sell worldwide=全球銷售\n\
worm@~ one's way into N=鑽進、混進:the group@@the early bird catches the worm=早起的鳥兒有蟲吃;a can of worms=棘手複雜的問題;a book worm=書蟲\n\
worried@~ about N=擔心:the test, her son@~ that S V=擔心…@a worried look=擔憂的表情\n\
worry@~ about N=擔心:the exam, him;be worried about N=為…擔心:his health;~ over N=為…煩惱:details@~ that S V=擔心…;it worries me that S V=…讓我擔心@don't worry=別擔心;have nothing to worry about=沒什麼好擔心;a major worry=主要的擔憂;cause for worry=值得擔心的事\n\
worse@@get ~=變更糟;~ than=比…差@to make matters worse=更糟的是;for the worse=變壞;even worse=甚至更糟;from bad to worse=每況愈下;what's worse=更糟的是\n\
worsen@@@the situation worsened=情況惡化;worsen the problem=使問題惡化\n\
worship@@@ancestor worship=祭祖;worship gods=拜神;place of worship=宗教場所\n\
worshipper@@@a temple full of worshippers=滿是信徒的廟\n\
worst@at ~=最壞的情況:we lose@@the worst of all=最糟的是;in the worst case=在最壞的情況下;prepare for the worst=做最壞的打算\n\
worth@~ N=值…（錢）:$100, the money;of great ~=很有價值@be ~ Ving=值得做@worth it=值得;worth the effort=值得努力;worth a visit=值得一遊;worth a try=值得一試;worthwhile=值得做的;for what it's worth=不論有沒有用@worth 後面接 N 或 Ving（主動表被動）：The book is worth reading.\n\
worthwhile@@it is ~ to V=值得做;it is ~ Ving=值得做@a worthwhile experience=值得的經驗;make it worthwhile=使它值得\n\
worthy@~ of N=值得:praise, attention, trust@~ to V=配得上做@a worthy cause=值得支持的事業\n\
would@@~ V=會、願意@would like to V=想要做;would rather V than V=寧願…也不;would you mind Ving=你介意…嗎;would have V-pp=當時就會\n\
wound@~ to N=…的傷:the head;be wounded in N=在…受傷:the battle;~ in N=…的傷口:the leg@@treat a wound=治療傷口;an open wound=開放性傷口;heal a wound=治癒傷口;a gunshot wound=槍傷;be seriously wounded=受重傷@wound 刀槍傷；injure 意外傷；hurt 疼痛、受傷\n\
wrap@~ N in N=用…包起來:paper, a blanket;~ up=包好；結束@@wrap a gift=包禮物;under wraps=保密\n\
wrapper@@@a candy wrapper=糖果紙\n\
wreath@@@a Christmas wreath=聖誕花圈;lay a wreath=獻花圈\n\
wreck@@@a train wreck=火車事故;wreck one's life=毀掉人生\n\
wreckage@@@the wreckage of the plane=飛機殘骸@不可數\n\
wrestle@~ with N=與…搏鬥、努力處理:the problem\n\
wrinkle@@@smooth out wrinkles=撫平皺紋\n\
wrist@@@a wrist watch=手錶;break one's wrist=手腕骨折;a slap on the wrist=輕微處罰\n\
write@~ about N=寫關於:his trip;~ down N=寫下、記下:the number;~ in N=用…寫:English, ink;~ to sb.=寫信給某人:my friend;~ back to sb.=回信給某人:him;be written by N=由…寫:Lu Xun@~ sb. N=寫…給某人@write a letter=寫信;write a book=寫書;write a note=寫紙條;write a story=寫故事;handwriting=筆跡;write a report=寫報告@三態 write-wrote-written\n\
writer@~ of N=…的作家:novels@@an American writer=美國作家;a famous writer=知名作家;a freelance writer=自由作家\n\
writing@in ~=以書面@@creative writing=創意寫作;writing skills=寫作技巧\n\
wrong@~ with N=…有毛病:my phone;~ about N=對…看錯:him;in the ~=理虧@it is ~ to V=做…是錯的;it is ~ of sb. to V=某人做…是不對的@go wrong=出錯;what's wrong=怎麼了;take N the wrong way=誤會…;get N wrong=弄錯…;prove sb. wrong=證明某人錯了;there's something wrong=有點不對勁\n\
x-ray@@@take an X-ray=照 X 光;a chest X-ray=胸部 X 光\n\
yacht@@@a luxury yacht=豪華遊艇;a yacht race=帆船賽;on a yacht=在遊艇上\n\
yam@@@a sweet yam=地瓜;roast yams=烤番薯\n\
yard@in the ~=在院子:play\n\
yawn@@@give a yawn=打哈欠;a big yawn=大哈欠;yawn with boredom=無聊得打哈欠;stifle a yawn=忍住哈欠\n\
year@in recent ~s=近年來;for ~s=好幾年;all ~ round=全年;~ after ~=年復一年;~s of N=多年的…:experience;by the ~ N=到…年:2050@@the past few years=過去幾年;several years=好幾年;a ten-year-old boy=十歲男孩;New Year's resolution=新年新希望;once a year=一年一次;the school year=學年;leap year=閏年@當形容詞用單數：a two-year project\n\
yearly@@@a yearly event=年度活動;twice yearly=一年兩次\n\
yearn@~ for N=渴望:freedom, home@yearn to V=渴望做\n\
yell@~ at sb.=對…大吼:the kids;~ for N=大叫求…:help@@yell out=大聲喊出\n\
yellow@@@Yellow Pages=電話簿黃頁;a yellow light=黃燈;turn yellow=變黃\n\
yes@say ~ to N=答應:the offer@@a yes-or-no question=是非題\n\
yesterday@@@yesterday morning=昨天早上;the day before yesterday=前天\n\
yet@@have ~ to V=還沒做@not yet=還沒;yet another=又一個;as yet=到目前為止;the best is yet to come=最好的還在後頭@yet 用在否定、疑問句；already 用在肯定句\n\
yield@~ to N=屈服於；禮讓:pressure, temptation, pedestrians@@yield results=產生結果;yield crops=出產作物\n\
yoga@@@do yoga=做瑜珈;a yoga class=瑜珈課;a yoga mat=瑜珈墊;yoga poses=瑜珈動作\n\
yogurt@@@frozen yogurt=優格冰淇淋;plain yogurt=原味優格;fruit yogurt=水果優格\n\
yolk@@@egg yolk=蛋黃;separate the yolk from the white=分開蛋黃和蛋白\n\
young@@@young people=年輕人;the younger generation=年輕一代;the young=年輕人（統稱）;young at heart=童心未泯\n\
youngster@@@a group of youngsters=一群年輕人\n\
youth@in one's ~=年輕時;~ of N=…的年輕人:today@@youth culture=青少年文化;the youth of today=現在的年輕人;eternal youth=青春永駐\n\
youthful@@@youthful energy=年輕的活力;look youthful=看起來年輕\n\
yummy@@@yummy food=好吃的食物@口語\n\
zeal@~ for N=對…的熱忱:reform, learning@@with great zeal=滿懷熱忱地\n\
zebra@@@a zebra crossing=斑馬線;zebra stripes=斑馬的條紋\n\
zero@~ in on N=瞄準、集中於:the problem@@below zero=零度以下;zero tolerance=零容忍;start from zero=從零開始\n\
zigzag@in a ~=呈之字形@@a zigzag path=曲折的小路\n\
zip@~ up N=拉上…的拉鍊:the jacket@@a zip code=郵遞區號\n\
zipper@@@do up the zipper=拉上拉鍊;the zipper is stuck=拉鍊卡住了\n\
zone@@@a time zone=時區;comfort zone=舒適圈;a war zone=戰區;a no-parking zone=禁停區\n\
zoo@at the ~=在動物園@@go to the zoo=去動物園\n\
zoom@~ in on N=拉近鏡頭拍:her face;~ out=拉遠鏡頭";
var OZ=new Map(); "\"Doctor\"=「博士」\n\"day\"=「天」\n\"hot\"=「熱」\n$1,000=一千元\n$2 million=兩百萬元\n$5 million=五百萬元\n$5,000=五千元\n1,000 students=一千名學生\n10 percent=百分之十\n10 to 20=十到二十\n100 km an hour=時速一百公里\n100 meters=一百公尺\n100 people=一百人\n2,000 meters=兩千公尺\n20 percent=百分之二十\n21st=二十一\n3,000 meters=三千公尺\n30 percent=百分之三十\n40 degrees=四十度\n5 km=五公里\n5 percent=百分之五\n50 people=五十人\n500 people=五百人\nAI=人工智慧\nAmerica=美國\nAng Lee=李安\nArgentina=阿根廷\nArts=文學藝術\nAsia=亞洲\nAustralia=澳洲\nBritain=英國\nBritish=英國的\nBuddha=佛陀\nBuddhism=佛教\nCOVID-19=新冠肺炎\nCalifornia=加州\nCanada=加拿大\nChina=中國\nChinese=中文\nConfucius=孔子\nCongress=國會\nDoctor=博士\nDr.=博士\nDr. Lin=林博士\nEdison=愛迪生\nEdo=江戶\nEducation=教育\nEngland=英格蘭\nEnglish=英文\nEnglish and French=英文和法文\nEurope=歐洲\nFacebook=臉書\nFrance=法國\nFrench=法文\nFriday=星期五\nGPS=GPS\nGermany=德國\nGod=神\nHamlet=哈姆雷特\nHarvard=哈佛\nHawaii=夏威夷\nHindus=印度教徒\nHistory=歷史\nI got home=我到家\nIreland=愛爾蘭\nIslam=伊斯蘭教\nItaly=義大利\nJapan=日本\nJesus=耶穌\nKorea=韓國\nKyoto=京都\nLatin=拉丁文\nLi Bai=李白\nLondon=倫敦\nLu Xun=魯迅\nMain Street=主街\nMain Street and First Avenue=主街和第一大道\nMark Twain=馬克吐溫\nMars=火星\nMary=瑪莉\nMay=五月\nMay 1=五月一日\nMecca=麥加\nMonday=星期一\nMr. Lin=林先生\nNT$10,000 a month=每月一萬元\nPDF=PDF\nParis=巴黎\nPicasso=畢卡索\nQueen Victoria=維多利亞女王\nRobert=羅伯特\nShakespeare=莎士比亞\nSiberia=西伯利亞\nSteve Jobs=賈伯斯\nSunday=星期日\nTV=電視\nTainan=臺南\nTaipei=臺北\nTaiwan=臺灣\nTexas=德州\nTokyo=東京\nTom=湯姆\nTom and Mary=湯姆和瑪莉\nVan Gogh=梵谷\nVietnam=越南\nWorld Health Organization=世界衛生組織\na French word=法文字\na Greek word=希臘字\na bag=袋子\na ball=球\na banana=香蕉\na banana peel=香蕉皮\na bear=熊\na big party=盛大派對\na blanket=毯子\na bone=骨頭\na book=書\na box=盒子\na boy=男孩\na branch=樹枝\na bridge=橋\na burning house=燃燒的房子\na butterfly=蝴蝶\na button=按鈕\na cage=籠子\na camera=相機\na car=車子\na car accident=車禍\na career=職涯\na carpenter=木匠\na cat=貓\na chair=椅子\na challenge=挑戰\na chance=機會\na channel=頻道\na child=孩子\na chip=晶片\na choice=選擇\na cigarette=香菸\na city=城市\na cloth=布\na clue=線索\na coat=外套\na coin=硬幣\na cold=感冒\na company=公司\na computer=電腦\na conclusion=結論\na conversation=對話\na cook=廚師\na cookie=餅乾\na cop=警察\na course=課程\na crowd=人群\na crown=皇冠\na cry=哭聲\na cup=杯子\na date=日期\na deal=交易\na deep sleep=熟睡\na degree=學位\na demon=惡魔\na desk=書桌\na dictionary=字典\na disaster=災難\na discount=折扣\na disease=疾病\na doctor=醫生\na dog=狗\na doll=洋娃娃\na dream=夢想\na driver=駕駛\na drone=無人機\na fact=事實\na failure=失敗者\na family=家人\na famous actor=知名演員\na fast pace=快節奏\na fever=發燒\na few=一些\na fight=打架\na film=電影\na fire=火\na form=表格\na fortune=一大筆錢\na free drink=免費飲料\na friend=朋友\na friendship=友誼\na garden=花園\na genius=天才\na ghost=鬼\na gift=禮物\na global company=跨國公司\na goal=目標\na good doctor=好醫生\na good idea=好主意\na good voice=好嗓音\na guest=客人\na guide=嚮導\na gun=槍\na hard time=艱難的時光\na hat=帽子\na headache=頭痛\na heart=心\na hero=英雄\na hobby=嗜好\na hole=洞\na horse=馬\na hospital=醫院\na hotel=飯店\na house=房子\na hug=擁抱\na job=工作\na joke=笑話\na journey=旅程\na key=關鍵\na kind man=善良的人\na king=國王\na knife=刀子\na lack of confidence=缺乏自信\na lack of sleep=睡眠不足\na language=語言\na lawyer=律師\na leader=領袖\na lemon=檸檬\na letter=信\na liar=騙子\na library=圖書館\na lie=謊言\na line=線\na lion=獅子\na loan=貸款\na local company=當地公司\na local school=當地學校\na loss=損失\na low wage=低薪\na magazine=雜誌\na man=一個男人\na map=地圖\na master=大師\na masterpiece=傑作\na meal=餐點\na meeting=會議\na member=成員\na mistake=錯誤\na misunderstanding=誤會\na moment=片刻\na monster=怪物\na month=一個月\na movie=電影\na museum=博物館\na name=名字\na native speaker=母語人士\na neighbor=鄰居\na new car=新車\na new era=新時代\na new house=新房子\na new job=新工作\na new look=新面貌\na new model=新款\na new park=新公園\na new phone=新手機\na new planet=新行星\na new product=新產品\na new school=新學校\na novel=小說\na nurse=護理師\na painting=畫畫\na parent=家長\na park=公園\na partner=夥伴\na party=派對\na pen=筆\na phone call=電話\na photo=照片\na picnic=野餐\na piece=一片\na plan=計畫\na play=戲劇\na poet=詩人\na poor family=貧窮的家庭\na poster=海報\na pot=鍋子\na prince=王子\na prize=獎\na problem=問題\na project=專案\na quarrel=爭吵\na quote=引言\na rage=盛怒\na raise=加薪\na real place=真實的地方\na refund=退款\na reminder=提醒\na report=報告\na request=請求\na rich family=富裕的家庭\na riot=暴動\na room=房間\na rope=繩子\na scam=騙局\na scholarship=獎學金\na school=學校\na second=一秒\na secret=祕密\na sentence=句子\na ship=船\na show=表演\na sign of weakness=軟弱的表現\na singer=歌手\na small shop=小店\na smell=氣味\na smile=微笑\na song=歌\na specialist=專家\na species=物種\na speech=演講\na star=星星\na statue=雕像\na stick=棍子\na stone=石頭\na story=故事\na stranger=陌生人\na straw=稻草\na stroke=中風\na success=成功\na suit=西裝\na suitcase=行李箱\na table=桌子\na talent=才華\na taxi=計程車\na teacher=老師\na team=團隊\na tent=帳篷\na test=測驗\na threat=威脅\na tourist spot=觀光景點\na trademark=商標\na train=火車\na trap=陷阱\na tree=樹\na trick=詭計\na trip=旅行\na truck=卡車\na true story=真實故事\na typhoon=颱風\na university=大學\na university degree=大學學位\na village=村莊\na virus=病毒\na visa=簽證\na waiter=服務生\na walk=散步\na wall=牆\na war=戰爭\na way=方法\na welcome=歡迎\na wheelchair=輪椅\na word=字\na world without war=沒有戰爭的世界\na writer=作家\na year=一年\na young man=年輕人\nabroad=國外\nabuse=濫用\naccidents=意外\naction=行動\nads=廣告\nadulthood=成年\nadventure=冒險\nadvice=建議\nage=年齡\naging=老化\nagree=同意\nagreeing=同意\nair=空氣\nalcohol=酒精\nall=全部\nall books=所有的書\nall cultures=所有文化\nall humans=全人類\nall of us=我們所有人\nall over the world=全世界\nall stores=所有店家\nall students=所有學生\nan accident=事故\nan account=說法\nan agreement=協議\nan answer=答案\nan apple=蘋果\nan argument=爭吵\nan armchair=扶手椅\nan award=獎項\nan earthquake=地震\nan egg=蛋\nan example=例子\nan excuse=藉口\nan hour=一小時\nan hour =一小時\nan idea=想法\nan insult=侮辱\nan interview=面試\nan island=島嶼\nan offer=提議\nan old friend=老朋友\nan old photo=舊照片\nan order=命令\nancient times=古代\nanger=憤怒\nangry fans=憤怒的球迷\nanimals=動物\nanother=另一個\nanother brand=另一個品牌\nanother class=別班\nanother company=另一家公司\nanother country=另一個國家\nanother month=再一個月\nanother office=另一間辦公室\nanother road=另一條路\nanother team=另一隊\nanother woman=另一個女人\nanother word=另一個字\nants=螞蟻\napplause=掌聲\napples=蘋果\napplying=申請\napproval=贊同\narms=手臂\narrival=抵達\narrive=抵達\narriving home=到家\nart=藝術\nart history=藝術史\nasking=詢問\nasking questions=問問題\nattack=攻擊\nattacks=攻擊\nattendance=出席\nattention=注意力\nattitude=態度\nautistic=自閉的\naverage=平均\nawards=獎項\nbabies=嬰兒\nbacteria=細菌\nbad ideas=壞主意\nbad luck=厄運\nbad news=壞消息\nbad people=壞人\nbad weather=壞天氣\nballoons=氣球\nbaseball=棒球\nbasketball=籃球\nbe=是\nbe involved=被牽涉\nbeauty=美\nbecoming a singer=成為歌手\nbed=床\nbeer=啤酒\nbees=蜜蜂\nbefore=之前\nbeginners=初學者\nbehavior=行為\nbeing alone=獨處\nbeing honest=誠實\nbeing late=遲到\nbeing lazy=懶惰\nbeing rich=富有\nbeing tired=疲倦\nbeing treated like a child=被當小孩對待\nbeing watched=被監視\nbelieving him=相信他\nbest actor=最佳男主角\nbetter terms=更好的條件\nbetter work=更好的工作\nbiology=生物學\nbirds=鳥\nbirth rate=出生率\nblack cats=黑貓\nblack people=黑人\nblood=血\nblow it=搞砸\nblue=藍色\nblue eyes=藍眼睛\nblush=臉紅\nbones=骨頭\nbooks=書\nboth sides=雙方\nboxes=箱子\nbravery=勇敢\nbread=麵包\nbreath=呼吸\nbribery=賄賂\nbudget=預算\nbuilding a dam=建水壩\nbullies=霸凌者\nbullying=霸凌\nburns=燒燙傷\nbus=公車\nbusiness=生意\nbusiness class=商務艙\nbuy=買\nbuy a sofa=買沙發\nbuyers=買家\nbuying=購買\nbuying it=買它\nbuying more=買更多\ncake=蛋糕\ncalcium=鈣\ncalls=來電\ncalm=平靜的\ncameras=相機\ncamping=露營\ncancer=癌症\ncancer research=癌症研究\ncandles=蠟燭\ncandy=糖果\ncaptain=隊長\ncare=照顧\ncareer choices=職涯選擇\ncars=車子\ncash=現金\ncasual=休閒的\ncats=貓\ncats and dogs=貓和狗\ncattle=牛群\ncaution=謹慎\ncaves=洞穴\nchairman=主席\nchallenges=挑戰\nchampion=冠軍\nchange=改變\nchanges=改變\nchaos=混亂\ncharacter=性格\ncharge=費用\ncharity=慈善\ncheating=作弊\ncheers=歡呼\nchemicals=化學物質\nchess=西洋棋\nchicken=雞肉\nchildhood=童年\nchildren=孩子\nchips=薯片\nchocolate=巧克力\nchocolates=巧克力\nchoice=選擇\nchoosing=選擇\nchoosing a career=選擇職業\nchurch and state=政教\ncigarettes=香菸\ncities=城市\ncity=城市\ncity life=都市生活\ncivil rights=公民權利\ncivilization=文明\nclass=班級\nclass activities=課堂活動\nclass discussions=課堂討論\nclasses=課程\nclassmates=同學\nclean water=乾淨的水\ncleaning=打掃\ncleaning up=打掃乾淨\nclients=客戶\nclimate change=氣候變遷\nclothes=衣服\nclothing=衣物\nclouds=雲\nclues=線索\ncoffee=咖啡\ncoins=硬幣\ncold=感冒\ncold winters=寒冷的冬天\ncolds=感冒\ncollapse=倒下\ncollege=大學\ncolor=顏色\ncolors=顏色\ncoming=來\ncommon sense=常識\ncommunication=溝通\ncompetitors=競爭者\ncomplaints=抱怨\ncompletion=完成\ncompliments=讚美\ncomputers=電腦\nconclusions=結論\nconfessing=坦白\nconfidence=信心\ncontract=合約\ncontrol=控制\nconversation=對話\ncooked=煮熟的\ncookies=餅乾\ncooking=烹飪\ncooperation=合作\ncopying his work=抄他的作品\ncopyright=著作權\ncost=費用\ncotton=棉花\ncough medicine=咳嗽藥\ncourage=勇氣\ncourt=法庭\ncreation=創造\ncreativity=創意\ncredit card=信用卡\ncrime=犯罪\ncriticism=批評\ncritics=評論家\ncry=哭聲\ncrying=哭泣\ncultures=文化\ncuriosity=好奇心\ncustomers=顧客\ncustomers' needs=顧客的需求\ncut=切\ndaily=每日的\ndaily life=日常生活\ndaily use=日常使用\ndamage=損害\ndamaged=受損的\ndamages=賠償金\ndance=舞蹈\ndancing=跳舞\ndanger=危險\ndangerous=危險的\ndarkness=黑暗\ndata=資料\ndawn=黎明\ndays=天\ndead=死者\ndeath=死亡\ndebate=辯論\ndebt=債務\ndecide=決定\ndefects=瑕疵\ndelays=延誤\ndelight=高興\ndemand=需求\ndemocracy=民主\ndepression=憂鬱\ndespair=絕望\ndetail=細節\ndetails=細節\ndevelopment=發展\ndiabetes=糖尿病\ndiamonds=鑽石\ndiet=飲食\ndiet and health=飲食與健康\ndifferences=差異\ndifferent=不同的\ndifferent views=不同看法\ndifficult=困難的\ndifficulties=困難\ndifficulty=困難\ndigital=數位\ndinner=晚餐\ndinosaurs=恐龍\ndirection=方向\ndirections=指示\ndirt=泥土\ndisaster=災難\ndiscussion=討論\ndisease=疾病\ndisguise=偽裝\ndivorce=離婚\ndoctors=醫生\ndogs=狗\ndoing it=做這件事\ndollars=美元\ndollars for euros=美元換歐元\ndoubt=懷疑\ndoubts=疑慮\ndrawing=繪畫\ndreams=夢想\ndrink coffee=喝咖啡\ndrinks=飲料\ndriving=開車\ndriving fast=開快車\ndrowning=溺水\ndrugs=藥物\ndrunk driving=酒駕\ndust=灰塵\nduty=職責\neach child=每個孩子\neach member=每個成員\neach other=彼此\neach person=每個人\neach sale=每筆銷售\nearth=地球\neat=吃\neating habits=飲食習慣\neating out=外食\neating sweets=吃甜食\neducation=教育\neffort=努力\nefforts=努力\neggs=蛋\neighth=第八\nelectricity=電力\nelephants=大象\nemail=電子郵件\nembarrassment=尷尬\nemergency=緊急情況\nenergy=能源\nenter=進入\nentering=進入\nequal rights=平等的權利\nequality=平等\nescaping=逃脫\nevents=事件\nevery detail=每個細節\nevery way=各方面\neveryone=每個人\neverything else=其他一切\nevidence=證據\nevil=邪惡\nevolution=演化\nexamples=例子\nexcellent=優秀的\nexcitement=興奮\nexercise=運動\nexhaustion=疲憊\nexpectations=期望\nexpected=預期的\nexpenses=花費\nexperience=經驗\nexperts=專家\nextinction=滅絕\nfaces=臉\nfact and opinion=事實與意見\nfact from opinion=事實和意見\nfactories=工廠\nfacts=事實\nfailing=失敗\nfailure=失敗者\nfalling=跌倒\nfame=名聲\nfamilies=家庭\nfamily=家人\nfamily affairs=家務事\nfamily life=家庭生活\nfarmers=農夫\nfashion=時尚\nfat=脂肪\nfate=命運\nfear=恐懼\nfeelings=感受\nfemales=女性\nfiction=小說\nfields=田野\nfifty people=五十人\nfight=打架\nfighting=戰鬥\nfilms=電影\nfinding a job=找工作\nfinding him=找到他\nfinishing work=完成工作\nfire=火\nfireworks=煙火\nfirst aid=急救\nfirst place=第一名\nfish=魚\nfive=五\nfive degrees=五度\nfive parts=五部分\nfive years in prison=五年徒刑\nfixed=固定的\nflames=火焰\nflattery=奉承\nfleas=跳蚤\nflour=麵粉\nflour and water=麵粉和水\nflour with water=麵粉和水\nflowers=花\nflu=流感\nflying=飛行\nfood=食物\nfood safety=食品安全\nfoods=食物\nfootball=足球\nfor theft=因竊盜\nforeign oil=外國石油\nforeigners=外國人\nforgiveness=原諒\nformalities=正式手續\nfour=四\nfraud=詐欺\nfree speech=言論自由\nfree trade=自由貿易\nfreedom=自由\nfreeze=凍僵\nfriendly=友善\nfriends=朋友\nfriendship=友誼\nfruit=水果\nfruit and vegetables=蔬果\nfun=樂趣\nfunds=資金\nfurniture=家具\nfurther notice=進一步通知\nfuture generations=後代\ngames=遊戲\ngarbage=垃圾\ngarlic=大蒜\ngas=瓦斯\ngases=氣體\ngate 5=五號登機門\ngender=性別\ngenes=基因\ngetting a job=找到工作\ngetting hurt=受傷\ngetting up early=早起\nghosts=鬼\ngifts=禮物\ngiving money=捐錢\nglass=玻璃\nglasses=眼鏡\nglobal warming=全球暖化\ngo=去\ngoals=目標\ngoing=去\ngoing abroad=出國\ngoing alone=獨自去\ngoing out=外出\ngold=黃金\ngolf=高爾夫\ngood behavior=良好行為\ngood habits=好習慣\ngood health=健康\ngood luck=好運\ngood results=好結果\ngood service=良好的服務\ngoods=貨物\ngovernment=政府\ngrades=成績\ngraduation=畢業\ngrammar=文法\ngrapes=葡萄\ngrass=草\ngratitude=感激\ngreat wealth=巨大的財富\ngreatness=偉大\ngreen=綠色\ngrief=悲痛\ngroups=群組\ngrow fast=快速成長\ngrowing up=長大\ngrowth=成長\nguests=客人\nguilt=內疚\ngum=口香糖\ngun control=槍枝管制\nhabits=習慣\nhair=頭髮\nhalf=一半\nhalf of the sales=一半的銷售\nhalf the class=半個班\nhappen=發生\nhappiness=幸福\nhappy=快樂的\nhard work=努力\nharm=傷害\nhaving you=有你\nhe is=他…\nhe left=他離開\nhealth=健康\nhealth care=醫療\nhealthy eating=健康飲食\nhearing the news=聽到消息\nheart=心\nheart disease=心臟病\nheat=熱\nheavy work=粗重的工作\nheights=高度\nhelp=幫助\nhelping=幫忙\nhelping others=幫助別人\nher=她\nher beauty=她的美\nher children=她的孩子\nher courage=她的勇氣\nher death=她的死亡\nher dress=她的洋裝\nher duties=她的職責\nher eyes=她的眼睛\nher face=她的臉\nher feelings=她的感受\nher hand=她的手\nher health=她的健康\nher husband=她的丈夫\nher job=她的工作\nher kids=她的孩子\nher life=她的生活\nher looks=她的外表\nher loss=她的損失\nher sister=她的姊妹\nher sleeve=她的袖子\nher son=她的兒子\nher success=她的成功\nher talent=她的才華\nher voice=她的聲音\nher weight=她的重量\nher work=她的工作\nherbs=香草\nhigh blood pressure=高血壓\nhigh school=高中\nhim=他\nhim as a friend=把他當朋友\nhim as a genius=他是天才\nhim for his brother=把他當成他哥哥\nhim with his twin=把他和雙胞胎兄弟\nhimself=他自己\nhis=他的\nhis English=他的英文\nhis ability=他的能力\nhis absence=他的缺席\nhis accent=他的口音\nhis account=他的說法\nhis actions=他的行為\nhis advice=他的建議\nhis age=他的年齡\nhis anger=他的憤怒\nhis apple=他的蘋果\nhis approach=他的方法\nhis arm=他的手臂\nhis arms=他的手臂\nhis arrest=他的逮捕\nhis attitude=他的態度\nhis aunt=他的阿姨\nhis authority=他的權威\nhis bag=他的袋子\nhis beard=他的鬍子\nhis behavior=他的行為\nhis beliefs=他的信念\nhis birthday=他的生日\nhis book=他的書\nhis boots=他的靴子\nhis boss=他的老闆\nhis bravery=他的勇敢\nhis brother=他的兄弟\nhis car=他的車子\nhis career=他的職涯\nhis carelessness=他的粗心\nhis chance=他的機會\nhis chances=他的機會\nhis character=他的性格\nhis chest=他的胸口\nhis childhood=他的童年\nhis children=他的孩子\nhis claim=他的主張\nhis classmates=他的同學\nhis clothes=他的衣服\nhis country=他的國家\nhis courage=他的勇氣\nhis crime=他的犯罪\nhis death=他的死亡\nhis decision=他的決定\nhis diet=他的飲食\nhis dinner=他的晚餐\nhis dream=他的夢想\nhis duty=他的職責\nhis ears=他的耳朵\nhis efforts=他的努力\nhis enemy=他的敵人\nhis essay=他的作文\nhis excuses=他的藉口\nhis experience=他的經驗\nhis eyes=他的眼睛\nhis face=他的臉\nhis family=他的家人\nhis fate=他的命運\nhis father=他的爸爸\nhis father's death=他父親的死\nhis father's footsteps=他的父親的腳步\nhis faults=他的缺點\nhis fear=他的恐懼\nhis feelings=他的感受\nhis feet=他的腳\nhis finger=他的手指\nhis fingers=他的手指\nhis friend=他的朋友\nhis friends=他的朋友\nhis future=他的未來\nhis girlfriend=他的女朋友\nhis goal=他的目標\nhis grades=他的成績\nhis grandfather=他的祖父\nhis grandmother=他的祖母\nhis hair=他的頭髮\nhis hand=他的手\nhis hands=他的手\nhis hard work=他的努力\nhis head=他的頭\nhis health=他的健康\nhis heart=他的心\nhis help=他的幫助\nhis hometown=他的家鄉\nhis honesty=他的誠實\nhis humor=他的幽默\nhis idea=他的想法\nhis idol=他的偶像\nhis illness=他的疾病\nhis innocence=他的清白\nhis job=他的工作\nhis joke=他的笑話\nhis kindness=他的善意\nhis knee=他的膝蓋\nhis labor=他的勞力\nhis lawyer=他的律師\nhis level=他的程度\nhis lies=他的謊言\nhis life=他的生活\nhis looks=他的外表\nhis loss=他的損失\nhis lunch=他的午餐\nhis memory=他的記憶\nhis mind=他的心意\nhis mistake=他的錯誤\nhis mistakes=他的錯誤\nhis money=他的錢\nhis mother=他的媽媽\nhis motives=他的動機\nhis name=他的名字\nhis nature=他的大自然\nhis needs=他的需求\nhis neighbors=他的鄰居\nhis new car=他的新車\nhis novels=他的小說\nhis opinion=他的意見\nhis own=他自己的\nhis pants=他的褲子\nhis parents=他的父母\nhis past=他的過去\nhis patience=他的耐心\nhis phone=他的電話\nhis plan=他的計畫\nhis plans=他的計畫\nhis pocket=他的口袋\nhis position=他的職位\nhis power=他的權力\nhis privacy=他的隱私\nhis private life=他的私人生活\nhis problems=他的問題\nhis progress=他的進步\nhis reaction=他的反應\nhis recovery=他的復原\nhis request=他的請求\nhis rights=他的權利\nhis rival=他的對手\nhis room=他的房間\nhis safety=他的安全\nhis service=他的服務\nhis shirt=他的襯衫\nhis shoes=他的鞋子\nhis shoulder=他的肩膀\nhis sins=他的罪\nhis sister=他的姊妹\nhis skill=他的技能\nhis skills=他的技能\nhis sleeves=他的袖子\nhis sock=他的襪子\nhis son=他的兒子\nhis speech=他的演講\nhis strength=他的力量\nhis studies=他的學業\nhis success=他的成功\nhis tea=他的茶\nhis teacher=他的老師\nhis team=他的團隊\nhis time=他的時間\nhis title=他的標題\nhis trip=他的旅行\nhis values=他的價值觀\nhis view=他的景色\nhis views=他的看法\nhis voice=他的聲音\nhis watch=他的手錶\nhis weight=他的重量\nhis wife=他的太太\nhis wishes=他的願望\nhis word=他的承諾\nhis words=他的文字\nhis words and actions=他的言行\nhis work=他的工作\nhis works=他的作品\nhis wounds=他的傷口\nhistory=歷史\nhome=家\nhomework=作業\nhonesty=誠實\nhoney=蜂蜜\nhoney for sugar=蜂蜜代替糖\nhonor=榮譽\nhonors=榮譽\nhope=希望\nhope and fear=希望與恐懼\nhorror=驚恐\nhorses=馬\nhospital=醫院\nhour=小時\nhouses=房子\nhow hard you try=你多努力嘗試\nhow to use it=怎麼使用它\nhuman nature=人性\nhuman rights=人權\nhuman use=人類使用\nhumanity=人類\nhumans=人類\nhumor=幽默\nhunger=飢餓\nice=冰\nice cream=冰淇淋\nideas=想法\nillness=疾病\nimmigrants=移民\nimmigration=移民\nimportance=重要性\nimported cars=進口車\nimports=進口\nimprovement=改善\nimproving health=改善健康\nimproving service=改善服務\nincome=收入\nindependence=獨立\ninflation=通貨膨脹\ninfluence=影響\ninformation=資訊\ninjury=受傷\ninjustice=不公\nink=墨水\ninnocence=清白\ninnocent people=無辜的人\ninsects=昆蟲\ninsulin=胰島素\ninterest=興趣\ninterrupting=打斷\ninventing it=發明它\ninvitations=邀請\niron=鐵\nit=它\nit is still=它仍然…\nits beaches=它的海灘\nits beauty=它的美\nits color=它的顏色\nits cover=它的封面\nits food=它的食物\nits music=它的音樂\nits neighbor=它的鄰居\nits original state=它的原狀\nits owner=它的物主\nits quality=它的品質\nits size=它的尺寸\nits traffic=它的交通\nivory=象牙\njam=果醬\njealousy=嫉妒\njeans=牛仔褲\njobs=工作\njokes=笑話\njoy=喜悅\njoy and fear=喜悅與恐懼\njudges=評審\njump=跳\njunk food=垃圾食物\njustice=正義\nkeep sb.=讓某人\nkeys=鑰匙\nkids=孩子\nkill=殺\nkindness=善意\nking=國王\nkings=國王\nknow=知道\nknowledge=知識\nlabor=勞力\nland=土地\nlanguage=語言\nlanguages=語言\nlarge firms=大公司\nlast=持續\nlast year=去年\nlast year's result=去年的結果\nlater=之後\nlaugh=笑\nlaughing=笑\nlaughter=笑聲\nlaundry=洗衣\nlava=岩漿\nlaw=法律\nlaziness=懶惰\nlazy=懶惰\nleader=領袖\nlearning=學習\nlearning English=學英文\nlearning languages=學語言\nlearning more=學更多\nleave=離開\nleaves=葉子\nleaving=離開\nless=更少\nletters=信\nlies=謊言\nlife=生活\nlife and death=生與死\nlife to a journey=把人生比作旅程\nlight=光\nlightning=閃電\nlights=燈\nliterature=文學\nlittering=亂丟垃圾\nlive=直播\nlives are=性命…\nliving=活著\nliving abroad=住在國外\nliving alone=獨居\nliving in a city=住在城市\nlobster=龍蝦\nlocal artists=當地藝術家\nlocal firms=當地企業\nlocal people=當地人\nlong hair=長髮\nlong stories=長篇故事\nlook=看\nlook around=環顧四周\nlooks=外表\nlosing=輸掉\nlosing a friend=失去朋友\nlosing his job=丟掉工作\nlosing his life=喪命\nlosing money=賠錢\nlosing the job=失業\nlosing weight=減重\nloss=損失\nlost=迷路的\nlost time=失去的時間\nloud=大聲的\nlove=愛\nlow=低的\nluck=好運\nlunch=午餐\nluxury=奢侈\nluxury goods=奢侈品\nlying=說謊\nmachines=機器\nmadness=瘋狂\nmagazines=雜誌\nmagic=魔法\nmaking a better world=創造更好的世界\nmaking cakes=做蛋糕\nmaking mistakes=犯錯\nmaking the decision=做決定\nmanager=經理\nmanaging people=管理人員\nmany animals=許多動物\nmany children=許多孩子\nmany people=許多人\nmarketing=行銷\nmarriage=婚姻\nmath=數學\nmayor=市長\nme=我\nmeaning=意義\nmeasurement=測量\nmeasuring heat=測量熱度\nmeat=肉\nmedicine=藥\nmeet=見面\nmeeting him=見到他\nmembers=會員\nmemories=回憶\nmemory=記憶\nmen=男性\nmen and women=男女\nmercy=憐憫\nmeters=公尺\nmice=老鼠\nmidnight=午夜\nmilitary service=兵役\nmilk=牛奶\nmilk with sugar=牛奶和糖\nmind=心智\nmine=我的\nminerals=礦物\nminorities=少數族群\nmint=薄荷\nmist=霧\nmistakes=錯誤\nmodern art=現代藝術\nmodern science=現代科學\nmoney=錢\nmonsters=怪物\nmore than he did=比他做的更多\nmorning=早晨\nmosquitoes=蚊子\nmost people=大多數人\nmother and child=母與子\nmove=移動\nmoving=搬家\nmud=泥巴\nmurder=謀殺\nmusic=音樂\nmusic with happiness=音樂和快樂\nmy=我的\nmy ability=我的能力\nmy advice=我的建議\nmy birthday=我的生日\nmy boss=我的老闆\nmy childhood=我的童年\nmy cooking=我的烹飪\nmy family=我的家人\nmy foot=我的腳\nmy friend=我的朋友\nmy friends=我的朋友\nmy grades=我的成績\nmy grandma=我的奶奶\nmy hand=我的手\nmy house=我的房子\nmy job=我的工作\nmy keys=我的鑰匙\nmy memory=我的記憶\nmy mind=我的心智\nmy mistake=我的錯誤\nmy own=我自己的\nmy parents=我的父母\nmy phone=我的電話\nmy question=我的問題\nmy sister=我的姊妹\nmy teacher=我的老師\nmy thanks=我的感謝\nmy time=我的時間\nmy uncle=我的叔叔\nmy worries=我的煩惱\nmystery=謎\nnames=名字\nnational=國家的\nnatural=自然的\nnatural resources=天然資源\nnature=大自然\nneighbors=鄰居\nnew=新的\nnew developments=新發展\nnew ideas=新想法\nnew markets=新市場\nnew methods=新方法\nnew products=新產品\nnew situations=新情況\nnew staff=新員工\nnew technology=新科技\nnews=消息\nnext week=下週\nnight=夜晚\nno=沒有\nno delay=沒有延誤\nnoise=噪音\nnone=沒有\nnonsense=胡說\nnoon=中午\nnormal=正常的\nnotes=筆記\nnothing=沒有東西\nnovels=小說\nnow=現在\nnuclear power=核能\nnumber=號碼\nnuts=堅果\nobesity=肥胖\nodd=奇怪的\noffice=辦公室\nofficials=官員\noil=石油\nold=老的\nold age=老年\nold and new=新與舊\nold books=舊書\nold cars=舊車\nold clothes=舊衣服\nold friends=老朋友\nold habits=舊習慣\non the screen=在螢幕上\non the sofa=在沙發上\none=一個\none child=一個孩子\none country=一個國家\none mistake=一個錯誤\none page=一頁\none school=一所學校\none sentence=一句話\none side=一邊\none task=一項任務\none twin from the other=雙胞胎中的一個和另一個\none's feet=某人的腳\none's hand=某人的手\none's own home=自己的家\none's salary=薪水\nopen arms=張開的雙臂\nopinions=意見\nopportunity=機會\noptions=選項\norder=命令\norigin=起源\nother cities=其他城市\nother countries=其他國家\nother cultures=其他文化\nother groups=其他團體\nother parties=其他黨派\nother people=其他人\nother players=其他選手\nother professionals=其他專業人士\nother schools=其他學校\nother things=其他東西\nother views=其他看法\nothers=別人\nothers' business=別人的生意\nothers' feelings=別人的感受\nothers' needs=別人的需求\nothers' rights=別人的權利\nour children=我們的孩子\nour lives=我們的生活\nour needs=我們的需求\nour team=我們的團隊\nour values=我們的價值觀\noxygen=氧氣\nozone=臭氧\npage 5=第五頁\npain=疼痛\npaint=油漆\npainting=畫畫\npancakes=鬆餅\npaper=紙\npapers=文件\nparents=父母\nparking=停車\nparking here=在這裡停車\nparts=零件\npassing the exam=通過考試\npassing the test=通過測驗\npay=薪水\npaying=付款\npaying the bill=付帳\npaying the rent=付房租\npayment=付款\npeace=和平\npeanuts=花生\npedestrians=行人\npeers=同儕\npeople=人\nperfect=完美的\nperfection=完美\nperformance=表現\nperfume=香水\nperson=人\nperson to person=人與人\npersonal data=個人資料\npests=害蟲\nphone=電話\nphotos=照片\nphysics=物理\npickpockets=扒手\npictures=圖片\npieces=碎片\npigs=豬\npizza=披薩\nplace to place=各地\nplants=植物\nplastic=塑膠\nplastic bags=塑膠袋\nplastic with paper=塑膠和紙\nplay=戲劇\nplaying chess=下棋\nplaying games=玩遊戲\npleasant=愉快\npleasure=樂趣\npneumonia=肺炎\npoems=詩\npolice=警察\npolite=有禮貌的\npoliticians=政治人物\npolitics=政治\npollen=花粉\npollution=汙染\npoor=窮人\npopular belief=普遍的看法\npopularity=受歡迎程度\npopulation=人口\nposition=職位\npossibility=可能性\npottery=陶器\npoverty=貧窮\npower=權力\npractice=練習\npraise=稱讚\npredicting the weather=預測天氣\npresident=總統\npressure=壓力\nprice=價格\nprices=價格\npride=驕傲\nprison=監獄\nprisoners=囚犯\nprivacy=隱私\nprivate land=私人土地\nproblem solving=解決問題\nproblems=問題\nproducts=產品\nprogress=進步\npromotion=促銷\nproof=證據\nprotecting nature=保護大自然\nprotein=蛋白質\npublic opinion=輿論\npunishment=懲罰\npurchase=購買\npuzzles=拼圖\nquality=品質\nquestioning=盤問\nquestions=問題\nquitting=辭職\nrain=雨\nraising children=養育孩子\nraising money=募款\nraising taxes=增稅\nrats=老鼠\nreach=伸手可及\nread=閱讀\nread the book=看書\nreaders=讀者\nreading=閱讀\nreading daily=每天閱讀\nreal leather=真皮\nreal life=真實生活\nreality=現實\nreasonable=合理的\nreasons=原因\nrecovery=復原\nrecycling=回收\nred=紅色\nred with luck=紅色和好運\nreduce=減少\nreducing pain=減輕疼痛\nreform=改革\nregular=規律的\nrelaxed=放鬆\nrelief=放鬆\nrepair=修理\nrepairs=修理\nreplying=回覆\nreporters=記者\nrequests=要求\nresearch=研究\nresearchers=研究人員\nresources=資源\nrespect=尊重\nresponsibility=責任\nrice=米飯\nrice and water=米和水\nrich=有錢人\nrich and poor=富人與窮人\nright and wrong=對與錯\nright from wrong=是非對錯\nrisk=風險\nrivals=對手\nroad=道路\nroads=道路\nrobots=機器人\nrock=搖滾\nrooms=房間\nroses=玫瑰\nrubber=橡膠\nrules=規則\nrunning=跑步\nsadness=悲傷\nsafe=安全的\nsafety=安全\nsales=銷售\nsalt=鹽\nsalt with sugar=鹽和糖\nsand=沙\nsaving money=省錢\nsaving time=節省時間\nsavings=存款\nsay=說\nsay it=說出來\nsaying goodbye=道別\nsaying hello=打招呼\nsaying…=說…\nsb.'s heels=某人的腳跟\nschedule=時程\nschool=學校\nschool life=學校生活\nschools and firms=學校與企業\nscience=科學\nscientists=科學家\nscissors=剪刀\nscream=尖叫\nsea=海\nseafood=海鮮\nseats=座位\nsecond=第二\nsecrecy=保密\nsecrets=祕密\nsee him=看到他\nseeds=種子\nseeing you=見到你\nselection=選擇\nsell=賣\nservices=服務\nshake his head=搖頭\nshake one's head=搖頭\nshame=羞愧\nshe is=她…\nsheep=綿羊\nships=船\nshock=震驚\nshoes=鞋子\nshoppers=購物者\nshout=大叫\nshouting=大叫\nsight=視線\nsigning it=簽署它\nsilk=絲\nsimilar=相似的\nsinging=唱歌\nsit=坐\nsix=六\nsize=尺寸\nskill and luck=技術與運氣\nskills=技能\nslavery=奴隸制\nsleep=睡眠\nsleeping well=睡得好\nslow=緩慢\nslow drivers=開慢車的人\nsmall animals=小動物\nsmall pieces=小碎片\nsmaller families=較小的家庭\nsmoke=煙\nsmoking=抽菸\nsmoking and cancer=吸菸與癌症\nsnakes=蛇\nsnow=雪\nsocial media=社群媒體\nsocial norms=社會規範\nsociety=社會\nsoil=土壤\nsolving it=解決它\nsolving problems=解決問題\nsolving the case=破案\nsolving the problem=解決問題\nsome=一些\nsomeone=某人\nsomething=某事物\nsomething burning=東西燒焦\nsongs=歌曲\nsorting data=整理資料\nsoup=湯\nspace=空間\nspace is=空間…\nspeak=說話\nspeaking=說話\nspecies=物種\nspeech=演講\nspeeding=超速\nspelling=拼字\nspending=支出\nspending money=花錢\nspiders=蜘蛛\nsports=運動\nspreading=擴散\nspring=春天\nstaff=職員\nstamps=郵票\nstand=站\nstare=盯著看\nstars=星星\nstart=開始\nstarve=挨餓\nsteady=穩定\nstealing=偷竊\nsteel=鋼鐵\nsticks=樹枝\nstocks=股票\nstone=石頭\nstones=石頭\nstores=商店\nstories=故事\nstorytelling=說故事\nstrange=奇怪的\nstrangers=陌生人\nstrawberries=草莓\nstreets=街道\nstrength=力量\nstress=壓力\nstress on sleep=對睡眠的壓力\nstress to illness=壓力與疾病\nstrong=強壯\nstrong teams=強隊\nstudents=學生\nstudents to teachers=學生對老師\nstudy=研究\nstudy the topic=研究這主題\nstudying=念書\nsucceed=成功\nsuccess=成功\nsuffering=苦難\nsugar=糖\nsugar and health=糖與健康\nsunlight=陽光\nsupport=支持\nsurgery=手術\nsurprise=驚訝\nsurvival=生存\nsweat=汗水\nsweets=甜食\nswimming here=在這裡游泳\nsyrup=糖漿\ntake=拿\ntaking his phone=拿走他的手機\ntalent=才華\ntalks=談判\ntape=膠帶\ntasks=任務\ntax=稅\ntaxes=稅金\ntea=茶\ntea to coffee=茶勝過咖啡\nteachers=老師\nteachers and students=師生\nteaching=教學\ntears=眼淚\nteasing others=取笑別人\ntechnology=科技\ntechnology on daily life=科技對日常生活\nteenagers=青少年\nteeth=牙齒\ntelling a lie=說謊\ntemperature=溫度\ntemptation=誘惑\nten=十\nten degrees=十度\nten dollars=十元\nten hours a day=一天十小時\nten minutes=十分鐘\nten pages=十頁\nten years=十年\ntennis=網球\nterrible=糟糕的\ntestify=作證\ntests=測驗\nthanking everyone=感謝大家\nthanks=感謝\nthat=那個\nthat point=那一點\nthat word=那個字\nthe 1600s=十七世紀\nthe 1800s=十九世紀\nthe 1980s=一九八○年代\nthe Atlantic=大西洋\nthe Beatles=披頭四\nthe Bible=聖經\nthe City of Light=光之城\nthe EU=歐盟\nthe Earth=地球\nthe Internet=網路\nthe Olympics=奧運\nthe South Pole=南極\nthe TV=電視\nthe Tang dynasty=唐朝\nthe UN=聯合國\nthe US=美國\nthe US and Mexico=美國和墨西哥\nthe United States=美國\nthe accident=事故\nthe account=說法\nthe air=空氣\nthe airport=機場\nthe airport and the city=機場和市區\nthe answer=答案\nthe answers=答案\nthe apartment=公寓\nthe app=應用程式\nthe applicant=申請者\nthe area=地區\nthe arm=手臂\nthe army=軍隊\nthe artery=動脈\nthe article=文章\nthe arts=藝術\nthe attack=攻擊\nthe attempt=嘗試\nthe audience=觀眾\nthe author=作者\nthe award=獎項\nthe axis=軸\nthe baby=嬰兒\nthe back=背部\nthe background=背景\nthe bag=袋子\nthe ball=球\nthe ban=禁令\nthe band=樂團\nthe bank=銀行\nthe barrier=障礙\nthe battle=戰役\nthe beach=海灘\nthe beans=豆子\nthe bed=床\nthe bell=鈴\nthe benefits=好處\nthe best=最好的\nthe best books=最好的書\nthe best design=最佳設計\nthe bike=腳踏車\nthe bill=帳單\nthe bird=鳥\nthe blanks=空格\nthe blood=血\nthe body=身體\nthe bomb=炸彈\nthe book=書\nthe booking=訂位\nthe books=書\nthe border=邊界\nthe boss=老闆\nthe box=盒子\nthe branch=樹枝\nthe brand=品牌\nthe bride=新娘\nthe bridge=橋\nthe brothers=兄弟\nthe budget=預算\nthe building=建築\nthe bus=公車\nthe bus stop=公車站\nthe button=按鈕\nthe cake=蛋糕\nthe call=電話\nthe camera=相機\nthe car=車子\nthe card=卡片\nthe case=案件\nthe cause=原因\nthe causes=原因\nthe cave=洞穴\nthe ceiling=天花板\nthe center=中心\nthe chance=機會\nthe change=改變\nthe changes=改變\nthe charger=充電器\nthe charges=指控\nthe cheaper one=較便宜的那個\nthe cheek=臉頰\nthe chest=胸口\nthe child=孩子\nthe children=孩子\nthe church=教堂\nthe city=城市\nthe city center=市中心\nthe city is=城市…\nthe city was=城市…\nthe claim=主張\nthe class=班級\nthe classroom=教室\nthe cliff=懸崖\nthe climate=氣候\nthe clock=時鐘\nthe closet=衣櫃\nthe clouds=雲\nthe club=社團\nthe coast=海岸\nthe coffee=咖啡\nthe cold=感冒\nthe committee=委員會\nthe community=社區\nthe company=公司\nthe company is=公司…\nthe computer=電腦\nthe concert=演唱會\nthe conference=會議\nthe confusion=困惑\nthe consumer=消費者\nthe contest=比賽\nthe corner=街角\nthe cost=費用\nthe country=國家\nthe country is=國家…\nthe countryside=鄉下\nthe course=課程\nthe cover=封面\nthe crash=撞擊\nthe crime=犯罪\nthe criminal=罪犯\nthe crisis=危機\nthe criticism=批評\nthe crowd=人群\nthe culture=文化\nthe cup=杯子\nthe curtains=窗簾\nthe customer=顧客\nthe customers=顧客\nthe dam=水壩\nthe damage=損害\nthe danger=危險\nthe dangers of smoking=抽菸的危險\nthe dark=黑暗\nthe data=資料\nthe date=日期\nthe day=日子\nthe dead=死者\nthe deadline=截止日期\nthe deal is=交易…\nthe death penalty=死刑\nthe debate=辯論\nthe decision=決定\nthe defeat=戰敗\nthe delay=延誤\nthe dentist=牙醫\nthe desert=沙漠\nthe design=設計\nthe desk=書桌\nthe details=細節\nthe devil=魔鬼\nthe diet=飲食\nthe dirt=泥土\nthe disabled=身心障礙者\nthe discovery=發現\nthe discussion=討論\nthe disease=疾病\nthe dispute=爭端\nthe dog=狗\nthe door=門\nthe dough=麵團\nthe dragon=龍\nthe drawer=抽屜\nthe dress=洋裝\nthe driver=駕駛\nthe drug=藥物\nthe dust=灰塵\nthe ear=耳朵\nthe earth=地球\nthe earthquake=地震\nthe economy=經濟\nthe elderly=長者\nthe election=選舉\nthe elevator=電梯\nthe email=電子郵件\nthe enemy=敵人\nthe engineer=工程師\nthe environment=環境\nthe essay=作文\nthe event=事件\nthe evidence=證據\nthe exam=考試\nthe experience=經驗\nthe eyes=眼睛\nthe eyes and hands=眼與手\nthe face=臉\nthe fact=事實\nthe factory=工廠\nthe facts=事實\nthe family=家人\nthe farm=農場\nthe fat=脂肪\nthe fence=圍籬\nthe festival=節慶\nthe field=田野\nthe fields=田野\nthe file=檔案\nthe file is saved=檔案已儲存\nthe film=電影\nthe finals=決賽\nthe finish=終點\nthe fire=火\nthe first question=第一題\nthe fish=魚\nthe fittest=最適者\nthe flag=旗子\nthe flight=班機\nthe floor=地板\nthe flowers=花\nthe flu=流感\nthe food=食物\nthe forest=森林\nthe form=表格\nthe fridge=冰箱\nthe friendship=友誼\nthe front row=前排\nthe fun=樂趣\nthe furniture=家具\nthe future=未來\nthe game=比賽\nthe garage=車庫\nthe garden=花園\nthe gift=禮物\nthe glass=玻璃\nthe goal=目標\nthe goals=目標\nthe goods=貨物\nthe government=政府\nthe ground=地面\nthe group=團體\nthe guests=客人\nthe gun=槍\nthe habit=習慣\nthe hall=大廳\nthe head=頭\nthe heart=心\nthe heart and a pump=心臟和幫浦\nthe heat=熱\nthe help=幫助\nthe hero=英雄\nthe hill=山丘\nthe hole=洞\nthe holiday=假期\nthe homeless=無家可歸的人\nthe hospital=醫院\nthe host=主人\nthe house=房子\nthe house is=房子…\nthe housework=家事\nthe ice=冰\nthe icon=圖示\nthe idea=想法\nthe idea is=這想法…\nthe illness=疾病\nthe injury=受傷\nthe interview=面試\nthe invention=發明\nthe island=島嶼\nthe issue=議題\nthe jacket=外套\nthe job=工作\nthe joke=笑話\nthe judges=評審\nthe juice=果汁\nthe jump=跳\nthe jungle=叢林\nthe key=關鍵\nthe keyhole=鑰匙孔\nthe kids=孩子\nthe king=國王\nthe kitchen=廚房\nthe knife=刀子\nthe label=標籤\nthe lake=湖\nthe lamp=燈\nthe land=土地\nthe law=法律\nthe lawyer=律師\nthe leader=領袖\nthe leaf=葉子\nthe leaves=葉子\nthe lecture=講座\nthe leg=腿\nthe letter=信\nthe letter A=字母 A\nthe library=圖書館\nthe light=光\nthe lights=燈\nthe line=線\nthe link=連結\nthe list=清單\nthe loan=貸款\nthe long trip=長途旅行\nthe loss=損失\nthe lost child=走失的孩子\nthe lungs=肺\nthe machine=機器\nthe magazine=雜誌\nthe main goal=主要目標\nthe man=男人\nthe manager=經理\nthe map=地圖\nthe market=市場\nthe matter=事情\nthe mayor=市長\nthe meal=餐點\nthe meaning of life=人生的意義\nthe meat=肉\nthe medicine=藥\nthe meeting=會議\nthe menu=菜單\nthe mess=混亂\nthe message=訊息\nthe mistake=錯誤\nthe moment=時刻\nthe money=錢\nthe month=月\nthe moon=月球\nthe morning=早晨\nthe mountain=山\nthe mountains=山區\nthe movie=電影\nthe mud=泥巴\nthe murder=謀殺\nthe museum=博物館\nthe music=音樂\nthe mystery=謎\nthe naked eye=肉眼\nthe need=需要\nthe neighbors=鄰居\nthe new app=新應用程式\nthe new job=新工作\nthe new law=新法律\nthe new life=新生活\nthe new school=新學校\nthe new year=新年\nthe news=消息\nthe next generation=下一代\nthe next step=下一步\nthe next topic=下一個話題\nthe night=夜晚\nthe noise=噪音\nthe norm=常態\nthe nose=鼻子\nthe note=便條\nthe notes=筆記\nthe novel=小說\nthe number=號碼\nthe number four=數字四\nthe occasion=場合\nthe ocean=海洋\nthe offer=提議\nthe office=辦公室\nthe official language=官方語言\nthe old days=昔日\nthe old man=老人\nthe old one=舊的那個\nthe opponent=對手\nthe origin of life=生命的起源\nthe original=原作\nthe other team=另一隊\nthe others=別人\nthe outside world=外面的世界\nthe oven=烤箱\nthe owner=物主\nthe page=頁\nthe pain=疼痛\nthe painting=畫畫\nthe painting is=這幅畫…\nthe palace=宮殿\nthe pan=平底鍋\nthe pancake=鬆餅\nthe paper=紙\nthe park=公園\nthe party=派對\nthe passage=文章段落\nthe past=過去\nthe past ten years=過去十年\nthe path=小路\nthe patient=病人\nthe patients=病人\nthe people=人\nthe phone=電話\nthe photo=照片\nthe piano=鋼琴\nthe picture=圖畫\nthe pieces=碎片\nthe pipe=水管\nthe plan=計畫\nthe plan came=計畫…\nthe plane=飛機\nthe plant=植物\nthe play=戲劇\nthe poem=詩\nthe point=重點\nthe police=警察\nthe policy=政策\nthe pool=泳池\nthe poor=窮人\nthe population=人口\nthe port=港口\nthe position=職位\nthe possibility=可能性\nthe post=職位\nthe power=權力\nthe president=總統\nthe press=媒體\nthe pressure=壓力\nthe price=價格\nthe printer to the computer=印表機和電腦\nthe prize=獎\nthe problem=問題\nthe problems=問題\nthe process=過程\nthe product=產品\nthe profit=利潤\nthe program=節目\nthe project=專案\nthe public=大眾\nthe queen=女王\nthe question=問題\nthe race=賽跑\nthe radio=收音機\nthe rain=雨\nthe rainforest=雨林\nthe reason=理由\nthe red light=紅燈\nthe region=地區\nthe report=報告\nthe result=結果\nthe results=結果\nthe ribs=肋骨\nthe rich=有錢人\nthe rich and the poor=富人與窮人\nthe risk=風險\nthe risks=風險\nthe river=河\nthe road=道路\nthe robot=機器人\nthe roof=屋頂\nthe room=房間\nthe room is=房間…\nthe rooms=房間\nthe rope=繩子\nthe rule=規則\nthe rules=規則\nthe sale=銷售\nthe same food=同樣的食物\nthe sand=沙\nthe scene=場景\nthe school=學校\nthe screen=螢幕\nthe sea=海\nthe season=季節\nthe seat=座位\nthe secret=祕密\nthe seeds=種子\nthe seller=賣家\nthe service=服務\nthe shadows=陰影\nthe ship=船\nthe ship is=船…\nthe shirt=襯衫\nthe shock=震驚\nthe shoes=鞋子\nthe shop=商店\nthe shops=商店\nthe shoulder=肩膀\nthe show=表演\nthe show is=節目…\nthe sick=病人\nthe sight=視線\nthe signal=信號\nthe singer=歌手\nthe sink=水槽\nthe situation=情況\nthe size=尺寸\nthe skin=皮膚\nthe sky=天空\nthe smell=氣味\nthe snake=蛇\nthe snow=雪\nthe soap=肥皂\nthe sofa=沙發\nthe soil=土壤\nthe song=歌\nthe soup=湯\nthe south=南方\nthe species=物種\nthe speech=演講\nthe square=廣場\nthe stage=舞臺\nthe stairs=樓梯\nthe star=星星\nthe stars=星星\nthe states=各州\nthe station=車站\nthe statue=雕像\nthe stone=石頭\nthe store=商店\nthe storm=暴風雨\nthe story=故事\nthe street=街道\nthe streets=街道\nthe students=學生\nthe study=研究\nthe subject=科目\nthe suburbs=郊區\nthe success=成功\nthe summer=夏天\nthe sun=太陽\nthe survey=調查\nthe suspect is=嫌犯…\nthe system=系統\nthe table=桌子\nthe target=目標\nthe task=任務\nthe teacher=老師\nthe team=團隊\nthe technology is still=技術仍然…\nthe telephone=電話\nthe temple=廟\nthe terms=條件\nthe test=測驗\nthe theater=劇院\nthe theme=主題\nthe theory=理論\nthe thief=小偷\nthe thought=想法\nthe throne=王位\nthe ticket=票\nthe time=時間\nthe tire=輪胎\nthe title=標題\nthe tool=工具\nthe top=頂端\nthe top school=頂尖學校\nthe topic=話題\nthe tower=塔\nthe town=城鎮\nthe toy=玩具\nthe toys=玩具\nthe train=火車\nthe trash=垃圾\nthe treatment=治療\nthe tree=樹\nthe trees are=樹木…\nthe trend=趨勢\nthe trick=詭計\nthe trip=旅行\nthe truck=卡車\nthe truth=真相\nthe tunnel=隧道\nthe twins=雙胞胎\nthe two=二\nthe two actors=兩位演員\nthe two boys=兩個男孩\nthe two cases=兩個案例\nthe two cities=兩座城市\nthe two classes=兩個班\nthe two countries=兩國\nthe two cultures=兩種文化\nthe two desks=兩張桌子\nthe two friends=兩個朋友\nthe two girls=兩個女孩\nthe two groups=兩個團體\nthe two parties=兩黨\nthe two reports=兩份報告\nthe two sides=雙方\nthe two teams=兩隊\nthe two words=兩個字\nthe unfair treatment=不公平的待遇\nthe union=工會\nthe universe=宇宙\nthe use of tools=工具的使用\nthe vase=花瓶\nthe victims=受害者\nthe victory=勝利\nthe view=景色\nthe village=村莊\nthe virus=病毒\nthe volume=音量\nthe wall=牆\nthe war=戰爭\nthe water=水\nthe weather=天氣\nthe website=網站\nthe wedding=婚禮\nthe weekend=週末\nthe weight=重量\nthe well=井\nthe white wall=白牆\nthe wild=野外\nthe wind=風\nthe window=窗戶\nthe winner=優勝者\nthe woods=樹林\nthe word=字\nthe words=文字\nthe work=工作\nthe workers=工人\nthe world=世界\nthe worst=最糟的\nthe wound=傷口\nthe wreck=殘骸\nthe year=年\nthe yolk=蛋黃\nthe zoo=動物園\ntheft=偷竊\ntheir cause=他們的原因\ntheir city=他們的城市\ntheir demands=他們的要求\ntheir help=他們的幫助\ntheir homes=他們的家\ntheir knowledge=他們的知識\ntheir marriage=他們的婚姻\ntheir rights=他們的權利\ntheir support=他們的支持\ntheir wedding=他們的婚禮\nthem=他們\nthen=那時\ntheory to practice=理論到實務\ntheory with practice=理論與實務\nthese books=這些書\nthese reasons=這些原因\nthieves=小偷\nthin air=憑空\nthings=東西\nthings to do=要做的事\nthis=這個\nthis area=這個地區\nthis book=這本書\nthis case=這個案件\nthis disease=這種疾病\nthis feeling=這種感覺\nthis place=這個地方\nthis problem=這個問題\nthis region=這個地區\nthis year with last year=今年和去年\nthought=想法\nthree categories=三類\nthree children=三個孩子\nthree groups=三組\nthree languages=三種語言\nthree months=三個月\nthree parts=三部分\nthree sizes=三種尺寸\nthree times=三次\nthree types=三種\nthree years=三年\nthunder=雷\ntickets=票\nties=關係\ntime=時間\ntime is of the essence=時間至關重要\ntired=疲倦的\ntoday=今天\ntoilet paper=衛生紙\ntomorrow=明天\ntouch=觸摸\ntourism=觀光業\ntourists=遊客\ntoys=玩具\ntrade=貿易\ntrade unions=工會\ntradition=傳統\ntraditions=傳統\ntraffic=交通\ntrain=火車\ntrains=火車\ntransport=運輸\ntransportation=交通\ntravel=旅行\ntreasure=寶藏\ntreatment=治療\ntree to tree=樹與樹\ntrees=樹\ntribes=部落\ntroops=部隊\ntrouble=麻煩\ntruck=卡車\ntrucks=卡車\ntrue=真實的\ntrust=信任\ntruth=真相\ntry it=試試看\ntrying=嘗試\nturn to crime=走上犯罪之路\ntwins=雙胞胎\ntwo=二\ntwo artists=兩位藝術家\ntwo buildings=兩棟建築\ntwo cars=兩輛車\ntwo children=兩個孩子\ntwo choices=兩個選擇\ntwo cups=兩杯\ntwo days=兩天\ntwo hours=兩小時\ntwo ideas=兩個想法\ntwo meters=兩公尺\ntwo million=兩百萬\ntwo parts=兩部分\ntwo people=兩個人\ntwo points=兩點\ntwo roads=兩條路\ntwo thousand=兩千\ntwo to one=二比一\ntwo weeks=兩週\nuniversities=大學\nus=我們\nuse=使用\nused cars=二手車\nuseless=沒用的\nusers=使用者\nusing AI=使用人工智慧\nusing energy=使用能源\nvacation=假期\nvegetables=蔬菜\nvictory=勝利\nvideo games=電玩\nview=景色\nvillage=村莊\nviolence=暴力\nvisitors=訪客\nvitamin C=維生素 C\nvitamin D=維生素 D\nvitamins=維生素\nvocabulary=字彙\nvoice=聲音\nvolunteer work=志工工作\nvolunteering=當志工\nvolunteers=志工\nvote=投票\nvoters=選民\nwait=等待\nwaiting=等待\nwaking him=叫醒他\nwalking distance=步行距離\nwalking to driving=走路勝過開車\nwar=戰爭\nwarm climates=溫暖的氣候\nwarm places=溫暖的地方\nwarm weather=溫暖的天氣\nwaste=廢棄物\nwatch=手錶\nwater=水\nwater and salt=水和鹽\nwe lose=我們輸\nwealth=財富\nweapons=武器\nweather=天氣\nweeds=雜草\nweight=重量\nwhales=鯨魚\nwhat I expected=我預期的\nwhat he has=他所擁有的\nwhat you say=你說的話\nwheat=小麥\nwheelchair users=輪椅使用者\nwhich one to buy=該買哪一個\nwhite=白色\nwildlife=野生動物\nwine=葡萄酒\nwinning=獲勝\nwinning the game=贏得比賽\nwinning the lottery=中樂透\nwinter=冬天\nwisdom=智慧\nwolves=狼\nwomen=女性\nwomen are=女性…\nwood=木頭\nwords=文字\nwords with pictures=文字和圖片\nwork=工作\nwork and life=工作與生活\nwork with play=工作和玩樂\nworkers=工人\nworking=工作\nworking at night=夜間工作\nworking hard=努力工作\nworking hours=工作時數\nworking together=一起工作\nworld peace=世界和平\nworry=擔憂\nwriting=寫作\nyears=年\nyesterday=昨天\nyo-yos=溜溜球\nyoga=瑜珈\nyou=你\nyoung artists=年輕藝術家\nyoung people=年輕人\nyour email=你的電子郵件\nyour friend=你的朋友\nyour health=你的健康\nyour help=你的幫助\nyour kindness=你的善意\nyour letter=你的信\nyour mother=你的媽媽\nyour needs=你的需求\nyour order=你的命令\nyour parents=你的父母\nyour question=你的問題\nyour salary=你的薪水\nyour sister=你的姊妹\nyour success=你的成功\nyourself=你自己\nzero=零\n“luck”=「幸運」".split('\n').forEach(function(x){ var i=x.indexOf('='); if(i>0) OZ.set(x.slice(0,i),x.slice(i+1)); });
var M=new Map(); RAW.split('\n').forEach(function(x){ var i=x.indexOf('@'); if(i>0) M.set(x.slice(0,i),x); });
var PREP=/^(on|in|at|to|for|of|with|from|by|about|into|onto|as|over|against|between|among|toward|towards|through|throughout|under|upon|out|up|off|down|away|across|after|before|behind|beyond|without|within|around|along|back|forward|apart|aside|past|above|below|near|during|like|than)$/;
function E(x){ return esc(String(x==null?'':x)); }
function items(s,l){ return !s?[]:s.split(';').map(function(x){ var i=x.indexOf('='); if(i<0) return null; var p=x.slice(0,i).trim(), z=x.slice(i+1), k=z.indexOf(':'); return {p:p.replace(/~/g,l),z:(k<0?z:z.slice(0,k)).trim(),o:k<0?'':z.slice(k+1).trim()}; }).filter(function(x){ return x&&x.p&&x.z; }); }
function parse(line){ var a=String(line||'').split('@'), l=a[0].trim(); if(a.length<2||!l) return null; var w=(D.byL.get(l)||{w:l}).w||l; var o={prep:items(a[1],w),next:items(a[2],w),col:items(a[3],w),note:(a[4]||'').trim()}; return o.prep.length+o.next.length+o.col.length||o.note?o:null; }
/* 介係詞標色：to V 的 to 不算；一個句型裡的介係詞都標 */
function hi(p){ var t=p.split(' '); return t.map(function(x,i){ var c=x.replace(/[^a-zA-Z]/g,''); if(PREP.test(c)&&!(c==='to'&&/^V\b/.test(t[i+1]||''))) return '<b class="pp">'+E(x)+'</b>'; return E(x); }).join(' '); }
/* 播放鍵要念什麼：N、V 這些代號換成真的字（最後一格有「常接」就念第一個），不會念出 N、sb. */
function sayOf(x){
  var p=x.p, o=(x.o||'').split(',')[0].trim(), t=p.replace(/\((?:the|that|to|a|an|of)\)/gi,function(m){ return m.slice(1,-1); }).replace(/\([^)]*\)/g,' ').replace(/\bN\/V(?:ing)?\b|\bVing\/N\b/g,'N').replace(/\bsb\.\/sth\./g,'sb.').replace(/\bthat\/wh\S*/g,'that');
  var ab=/\bA (\w+) B\b/.exec(t), i=ab&&o?o.indexOf(' '+ab[1]+' '):-1;
  if(i>0) t=t.replace(ab[0],o);
  t=t.replace(/^adj\. enough/,'good enough').replace(/[\/ ]*\badj\.(?=[\s\/]|$)/g,'');
  var slots=(t.match(/\b(?:N|Ving|A|B)\b|\bsb\.(?!')|\bsth\./g)||[]).length;
  if(o&&slots===1&&!/[~…]/.test(o)) t=t.replace(/(?:\bN\/Ving\b|\b(?:N|Ving)\b|\bsb\.(?!')|\bsth\.)/,o);
  return t.replace(/\bsb\.'s/g,"somebody's").replace(/\bsb\./g,'somebody').replace(/\bsth\./g,'something').replace(/\bbetween A and B\b/g,'between this and that').replace(/\bB\b/g,'something else').replace(/\bA\b(?! )|\bA\b(?= (?:and|or|from|to|with|into|for|as)\b)/g,'something')
    .replace(/\bS V(?:-ed|-pp)?\b/g,'…').replace(/\bN\b/g,'something').replace(/\bVing\b/g,'doing something').replace(/\bV-pp\b/g,'done').replace(/\bV-ed\b/g,'did something').replace(/\bV(?:-self)?\b/g,'do something').replace(/\bS\b/g,'')
    .replace(/(\S)\/[^\s\/]+(?:\/[^\s\/]+)*/g,'$1').replace(/\//g,' ').replace(/\s*(?:…|\.\.\.)\s*/g,', ').replace(/(?:,\s*)+$/,'').replace(/^(?:,\s*)+/,'').replace(/\s+,/g,',').replace(/\s+/g,' ').trim();
}
/* 常接的字：英文後面附中文 */
function objs(o){ return o.split(/,\s+/).map(function(t){ t=t.trim(); var z=OZ.get(t); return '<span class="wukq">'+E(t)+(z?'<i>'+E(z)+'</i>':'')+'</span>'; }).join('<span class="wukc">、</span>'); }
function rowOf(f){ return function(x){ return '<div class="wukr"><button type="button" class="wufs" data-wufs="'+E(x.p)+'" data-wufz="'+E(x.z)+'" data-wufo="'+E(x.o||'')+'" aria-label="收藏這個搭配" aria-pressed="false">☆</button><button class="wus wukv" data-wus="'+E(sayOf(x))+'" aria-label="發音">🔊</button><span class="wukp">'+f(x.p)+'</span><span class="wukz">'+E(x.z)+'</span>'+(x.o?'<span class="wuko">'+(/(\b(N|Ving|V|B)|sb\.|sth\.|…)\)?$/.test(x.p)?'常接 ':'例 ')+objs(x.o)+'</span>':'')+'</div>'; }; }
function sec(t,L,f){ if(!L.length) return ''; var N=6, row=rowOf(f);
  var rest=L.length>N+1?L.slice(N):[]; if(rest.length) L=L.slice(0,N);
  return '<div class="wuks"><div class="wukt">'+t+'</div>'+L.map(row).join('')+(rest.length?'<details class="wukm"><summary>'+t+'還有 '+rest.length+' 個</summary>'+rest.map(row).join('')+'</details>':'')+'</div>'; }
function body(o){ return sec('介係詞',o.prep,hi)+sec('後面接',o.next,E)+sec('常見搭配',o.col,E)+(o.note?'<div class="wukn">'+E(o.note)+'</div>':''); }
window.__wuk={get:function(l){ var x=M.get(l); return x?parse(x):null; },has:function(l){ return M.has(l); },parse:parse,body:body,say:sayOf,row:rowOf(hi),size:M.size};
var st=document.createElement('style'); st.id='wukst';
st.textContent=[
'.wuks{padding:8px 0;border-top:1px solid var(--line)}.wuh+.wuks{border-top:0;padding-top:0}',
'.wukt{font-size:12.5px;font-weight:700;color:var(--muted);margin-bottom:2px}',
'.wukr{position:relative;padding-right:80px!important;display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;padding:4px 0;line-height:1.5}',
'.wukp{font-family:var(--f-en);font-size:15.5px;color:var(--ink);min-width:0;overflow-wrap:anywhere}.wukz{font-size:14px;color:var(--muted);min-width:0}',
'.wuko{flex:0 0 100%;font-size:13px;color:var(--muted);overflow-wrap:anywhere}',
'.wukq i{font-style:normal;margin-left:4px;opacity:.85}.wukq{color:var(--ink)}.wukq i,.wukc{color:var(--muted)}',
'.wukr>.wukv{position:absolute;right:38px;top:0;margin:0;width:40px;min-height:32px;display:flex;align-items:center;justify-content:center}',
'.wukr>.wufs{position:absolute;right:0;top:0;width:38px;min-height:32px;border:0;background:none;padding:0;margin:0;cursor:pointer;font-size:18px;line-height:1;color:var(--muted);display:flex;flex-direction:column;align-items:center;justify-content:center}',
'.wukr>.wufs.on{color:var(--gold)}.wufs i{font-style:normal;font-size:10px;line-height:1.2;white-space:nowrap}',
'.wufp{flex:0 0 100%;display:flex;flex-wrap:wrap;gap:8px;padding:6px 0 4px}',
'.wufp button,.wufc button{min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;font-size:13.5px;cursor:pointer}',
'.wufp button.on,.wufc button.on{border-color:var(--gold);background:var(--gold-soft)}',
'.wufc{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.wufl .wukr{border-bottom:1px solid var(--line);padding-bottom:6px;padding-top:6px}.wufl .wukr:last-child{border-bottom:0}.wufl .wuko .lk{font-family:var(--f-en);color:var(--pri);cursor:pointer}',
'.wuk .pp{background:none;padding:0;margin:0;color:var(--pri)}',
'.wukn{border-top:1px solid var(--line);padding-top:8px;font-size:13.5px;line-height:1.6;color:var(--ink);overflow-wrap:anywhere}',
'.wukm>summary,.wukd>summary{font-size:13px;font-weight:700;color:var(--pri);cursor:pointer;padding:10px 0 6px}',
'.wukd{border-top:1px solid var(--line);margin-top:8px}.wukd>summary{padding:12px 0 2px}',
'.wuklk{border:0;background:none;font:inherit;font-size:13.5px;color:var(--pri);padding:10px 0;min-height:40px;cursor:pointer;text-align:left}'
].join('');
document.head.appendChild(st);
/* ---- 12-26 搭配詞按星號收藏：vocab.ufav.<人> = {"字|搭配":{w,p,z,o,k:'w'寫作用|'s'單純收藏,ts}} ---- */
(function(){
function has(){ return typeof currentProfile!=='undefined'&&!!currentProfile; }
function key(){ return 'vocab.ufav.'+(has()&&(currentProfile.id||currentProfile.name)||'x'); }
function all(){ try{ var o=JSON.parse(lsGet(key())||'{}'); return o&&typeof o==='object'?o:{}; }catch(e){ return {}; } }
function save(o){ lsSet(key(),JSON.stringify(o)); }
function set(id,k,info){ var o=all(); if(!k) delete o[id]; else o[id]=Object.assign({},o[id]||info,{k:k,ts:Date.now()}); save(o); }
function wordOf(b){ var f=b.closest('.wukxf'), w=f&&f.querySelector('.wukxw [data-w]'); if(w) return w.dataset.w; var c=b.closest('#wuCard'); return c?c.dataset.l:''; }
function idOf(b){ var r=b.closest('.wukr'); if(r&&r.dataset.wufid) return r.dataset.wufid; var w=wordOf(b); return w?w+'|'+b.dataset.wufs:''; }
function draw(b,it){
  var k=it&&it.k, t=k==='w'?'★<i>寫作</i>':k?'★':'☆';
  if(b.dataset.wufk===(k||'-')) return;
  b.dataset.wufk=k||'-'; b.innerHTML=t; b.classList.toggle('on',!!k); b.setAttribute('aria-pressed',k?'true':'false');
}
function paint(){ var L=document.querySelectorAll('.wufs'); if(!L.length) return; var o=all(); [].forEach.call(L,function(b){ var id=idOf(b); draw(b,id?o[id]:null); }); }
function pick(k){ return '<div class="wufp"><button type="button" data-wufk="w"'+(k==='w'?' class="on"':'')+'>✍️ 寫作用</button><button type="button" data-wufk="s"'+(k==='s'?' class="on"':'')+'>⭐ 單純收藏</button>'+(k?'<button type="button" data-wufk="">取消收藏</button>':'')+'</div>'; }
/* 收藏頁 */
var F='all', NAMES={all:'全部',w:'寫作用',s:'單純收藏'};
function listHTML(){
  var o=all(), ids=Object.keys(o).sort(function(a,b){ return (o[b].ts||0)-(o[a].ts||0); });
  if(!ids.length) return '';
  var L=ids.filter(function(i){ return F==='all'||o[i].k===F; });
  var h='<div class="sec">搭配詞</div><div class="wufc">'+['all','w','s'].map(function(f){ var n=f==='all'?ids.length:ids.filter(function(i){ return o[i].k===f; }).length; return '<button type="button" data-wuff="'+f+'"'+(F===f?' class="on"':'')+'>'+NAMES[f]+' '+n+'</button>'; }).join('')+'</div>';
  h+=L.length?'<div class="panel wuk wufl">'+L.map(function(i){ var x=o[i];
    return '<div class="wukr" data-wufid="'+E(i)+'"><button type="button" class="wufs on" data-wufs="'+E(x.p)+'" data-wufk="'+x.k+'" aria-label="改收藏方式" aria-pressed="true">'+(x.k==='w'?'★<i>寫作</i>':'★')+'</button><button class="wus wukv" data-wus="'+E(sayOf(x))+'" aria-label="發音">🔊</button><span class="wukp">'+hi(x.p)+'</span><span class="wukz">'+E(x.z)+'</span>'+(x.o?'<span class="wuko">'+(/^常接|^例/.test(x.o)?E(x.o):'常接 '+objs(x.o))+'</span>':'')+'<span class="wuko"><b class="lk" data-w="'+E(x.w)+'">'+E(x.w)+'</b></span></div>'; }).join('')+'</div>'
    :'<div class="panel muted">這一類還沒有。</div>';
  return h;
}
function fill(){
  var box=document.getElementById('wufbox'); if(!box) return;
  box.innerHTML=listHTML();
}
if(typeof viewFav==='function'){
  var _v=viewFav;
  viewFav=function(m){
    var r=_v.apply(this,arguments);
    try{
      var v=m.querySelector('.view'), sw=typeof FavS!=='undefined'&&FavS&&FavS.on;
      if(v&&!sw&&!v.querySelector('#wufbox')){
        var d=document.createElement('div'); d.id='wufbox'; d.innerHTML=listHTML(); v.appendChild(d);
        var em=v.querySelector(':scope>.panel.muted');
        if(em){ if(Object.keys(all()).length) em.remove(); else em.textContent+=' 單字卡裡每條搭配詞旁邊的 ☆ 也可以收藏。'; }
      }
    }catch(e){ console.error(e); }
    return r;
  };
}
document.addEventListener('click',function(e){
  var t=e.target; if(!t.closest) return; var b;
  if((b=t.closest('[data-wuff]'))){ e.preventDefault(); e.stopPropagation(); F=b.dataset.wuff; fill(); return; }
  if((b=t.closest('.wufp [data-wufk]'))){
    e.preventDefault(); e.stopPropagation();
    var row=b.closest('.wukr'), s=row.querySelector('.wufs'), k=b.dataset.wufk, id=idOf(s); if(!id) return;
    var w=id.slice(0,id.indexOf('|'));
    set(id,k,{w:w,p:s.dataset.wufs,z:s.dataset.wufz||'',o:s.dataset.wufo||''});
    b.closest('.wufp').remove();
    if(row.dataset.wufid) fill(); else paint();
    return;
  }
  if((b=t.closest('.wufs'))){
    e.preventDefault(); e.stopPropagation();
    var r=b.closest('.wukr'), open=r.querySelector('.wufp');
    [].forEach.call(document.querySelectorAll('.wufp'),function(x){ x.remove(); });
    if(open) return;
    var it=all()[idOf(b)];
    r.insertAdjacentHTML('beforeend',pick(it&&it.k));
  }
},true);
new MutationObserver(function(){ paint(); }).observe(document.body,{childList:true,subtree:true});
window.__wufav={all:all,set:set,paint:paint};
paint();
})();
var sx=document.createElement('script'); sx.src='wukx.js'; document.head.appendChild(sx);
if(window.__wuRefresh) __wuRefresh();
}catch(e){ console.error('wuk',e); }
})();
