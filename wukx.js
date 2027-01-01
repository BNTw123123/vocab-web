/* ===== wukx.js（12-23）：「用法・搭配」展開後的內容 =====
   由 /mnt/project-files/src/word-usage/build.py 產生，不要直接改。例句改 x/e*.txt（字|英文|中文|英文|中文）。
   展開後依序是：例句（手寫，有中文）→ 考題裡的用法（依句型分，句子從 D.sents 取）→ 同字族的用法 → 原本的詳細版。
   平常收著；字沒有自己的用法時，卡片直接顯示同字族的用法。 */
(function(){
'use strict';
try{
function E(x){ return esc(String(x==null?'':x)); }
function table(raw){ var m=new Map(); raw.split('\n').forEach(function(x){ var i=x.indexOf('|'); if(i>0) m.set(x.slice(0,i),x.slice(i+1)); }); return m; }
var EX=table("a|She visits her grandparents once a week.|她每週去看祖父母一次。\n\
abandon|The ship was sinking, so they abandoned it.|船正在下沉，所以他們棄船。|He abandoned the plan because of the cost.|他因費用放棄了計畫。\n\
abandonment|The storm led to the abandonment of the game.|暴風雨導致比賽中止。\n\
abbey|They visited an old abbey.|他們參觀古老的修道院。\n\
abbreviate|\"Doctor\" is abbreviated to \"Dr.\"|Doctor 縮寫為 Dr.\n\
abbreviation|\"TV\" is the abbreviation for \"television.\"|TV 是 television 的縮寫。\n\
abhor|I abhor cruelty to animals.|我痛恨虐待動物。\n\
abide|You must abide by the rules.|你必須遵守規則。\n\
ability|She has the ability to lead.|她有領導能力。|He did it to the best of his ability.|他盡全力去做。\n\
able|She is able to speak three languages.|她會說三種語言。|Will you be able to come?|你能來嗎？\n\
abnormal|It is abnormal to sleep all day.|整天睡覺不正常。\n\
aboard|Welcome aboard!|歡迎搭乘！\n\
abolish|The country abolished slavery.|該國廢除了奴隸制度。\n\
abolition|They fought for the abolition of slavery.|他們為廢除奴隸制奮鬥。\n\
aboriginal|He studies aboriginal culture.|他研究原住民文化。\n\
abort|They aborted the mission.|他們中止任務。\n\
abortion|Abortion is a controversial issue.|墮胎是有爭議的議題。\n\
abound|Rumors abound about his death.|關於他的死傳言四起。\n\
about|We talked about the movie.|我們談論那部電影。\n\
above|The plane flew above the clouds.|飛機飛在雲層上方。\n\
abreast|Doctors must keep abreast of new research.|醫生必須跟上最新研究。\n\
abroad|She wants to study abroad.|她想出國念書。\n\
abrupt|The car came to an abrupt stop.|車子突然停下。\n\
absence|No one noticed her absence from class.|沒人注意到她沒來上課。|In the absence of the boss, she runs the shop.|老闆不在時由她管店。\n\
absent|He was absent from school yesterday.|他昨天沒上學。|She was absent for three days.|她缺席三天。\n\
absolute|You have my absolute trust.|我完全信任你。\n\
absolutely|You are absolutely right.|你完全正確。\n\
absorb|Plants absorb water from the soil.|植物從土壤吸收水分。|He was so absorbed in the book that he missed his stop.|他看書太入迷而坐過站。\n\
absorbing|The novel is absorbing.|這小說引人入勝。\n\
absorption|Vitamin D aids calcium absorption.|維生素 D 幫助鈣質吸收。\n\
abstract|The idea is too abstract to understand.|這概念太抽象，難以理解。\n\
abstraction|Philosophy deals with abstraction.|哲學處理抽象概念。\n\
absurd|What an absurd idea!|多荒謬的想法！\n\
abundance|There is an abundance of fruit in summer.|夏天水果很多。\n\
abundant|The country is abundant in oil.|這國家石油豐富。\n\
abundantly|He made it abundantly clear.|他說得非常清楚。\n\
abuse|Some people abuse their power.|有些人濫用權力。|Drug abuse is a serious problem.|藥物濫用是嚴重的問題。\n\
academia|He has worked in academia for years.|他在學術界多年。\n\
academic|Her academic performance has improved.|她的學業表現進步了。\n\
academically|She does well academically.|她學業表現好。\n\
academy|He graduated from the police academy.|他畢業於警校。\n\
accelerate|The car accelerated down the road.|車子沿路加速。\n\
acceleration|The car has good acceleration.|這車加速很快。\n\
accent|He speaks English with a French accent.|他說英文帶法國腔。\n\
accept|She accepted the invitation with pleasure.|她欣然接受邀請。|He was accepted by a good college.|他被一所好大學錄取。\n\
acceptable|This kind of behavior is not acceptable to me.|這種行為我無法接受。|Is it acceptable to wear jeans to the party?|穿牛仔褲去派對可以嗎？\n\
acceptance|The idea has gained wide acceptance.|這想法獲得廣泛接受。\n\
access|Not everyone has access to clean water.|不是每個人都有乾淨的水可用。|You can access the files from any computer.|你可以從任何電腦存取這些檔案。\n\
accessible|The museum is accessible by bus.|搭公車可到博物館。|Books should be accessible to everyone.|書應該人人都能取得。\n\
accessory|She sells fashion accessories.|她賣時尚配件。\n\
accident|He was hurt in a car accident.|他在車禍中受傷。|I found the letter by accident.|我偶然發現那封信。\n\
accidental|The discovery was purely accidental.|這發現純屬偶然。\n\
accidentally|I accidentally deleted the file.|我不小心刪了檔案。\n\
acclaim|The film won critical acclaim.|這部電影獲得影評讚譽。\n\
accommodate|The hotel can accommodate 200 guests.|飯店可容納兩百位客人。\n\
accommodation|The price includes accommodation.|價格包含住宿。\n\
accompaniment|She sang to a piano accompaniment.|她在鋼琴伴奏下演唱。\n\
accompany|Children must be accompanied by an adult.|兒童必須由大人陪同。|She accompanied her mother to the hospital.|她陪媽媽去醫院。\n\
accomplish|You can accomplish a lot in a day.|一天可以完成很多事。\n\
accomplished|She is an accomplished pianist.|她是造詣很高的鋼琴家。\n\
accomplishment|Finishing the race was a great accomplishment.|跑完比賽是很大的成就。|She felt a sense of accomplishment.|她感到很有成就感。\n\
accord|The two reports do not accord with each other.|這兩份報告互相矛盾。|She quit the job of her own accord.|她自願辭職。\n\
accordance|He acted in accordance with the law.|他依法行事。\n\
accordingly|Check the weather and plan accordingly.|查天氣並據此規劃。\n\
account|The bad weather accounts for the delay.|天氣不好是延誤的原因。|You should take his age into account.|你應該把他的年齡納入考量。\n\
accountable|You are accountable for your actions.|你要為自己的行為負責。\n\
accountant|She works as an accountant.|她擔任會計師。\n\
accounting|She majors in accounting.|她主修會計。\n\
accumulate|Dust accumulated on the shelf.|架子上積了灰塵。\n\
accumulation|The accumulation of wealth isn't everything.|累積財富不代表一切。\n\
accuracy|He checked the accuracy of the data.|他檢查數據的準確性。\n\
accurate|The weather report is not always accurate.|氣象報告不一定準確。|She gave an accurate description of the thief.|她準確描述了小偷的樣子。\n\
accusation|He denied the accusation.|他否認指控。\n\
accuse|They accused him of stealing the money.|他們指控他偷錢。\n\
accustom|She is accustomed to getting up early.|她習慣早起。\n\
accustomed|I am accustomed to getting up early.|我習慣早起。\n\
ache|My back aches.|我的背痛。\n\
achievable|Set achievable goals.|設定可達成的目標。\n\
achieve|She worked hard to achieve her goals.|她努力達成目標。|No one can achieve success without effort.|沒有人能不努力就成功。\n\
achievement|Climbing the mountain gave her a sense of achievement.|爬上那座山讓她很有成就感。|Winning the prize was a great achievement.|得到這個獎是很大的成就。\n\
acid|Acid rain damages forests.|酸雨破壞森林。\n\
acknowledge|He acknowledged that he was wrong.|他承認自己錯了。\n\
acknowledgement|He smiled in acknowledgement.|他微笑表示知道了。\n\
acknowledgment|He got an award in acknowledgment of his work.|他獲獎以表彰他的工作。\n\
acne|Many teenagers have acne.|許多青少年長青春痘。\n\
acoustic|He plays the acoustic guitar.|他彈木吉他。\n\
acquaint|I am acquainted with his work.|我熟悉他的作品。\n\
acquaintance|He is just an acquaintance of mine.|他只是我認識的人。\n\
acquire|Children acquire language naturally.|孩子自然而然學會語言。|She acquired a taste for coffee in college.|她大學時開始愛上咖啡。\n\
acquisition|Reading helps language acquisition.|閱讀有助語言習得。\n\
acre|They own fifty acres of land.|他們擁有五十英畝的土地。\n\
acrobatic|The dancers have amazing acrobatic skills.|這些舞者有驚人的特技技巧。\n\
across|She walked across the street.|她走過馬路。\n\
act|She acts as our guide.|她擔任我們的導遊。|He acts like a child.|他舉止像小孩。\n\
action|It's time to take action.|該採取行動了。|Actions speak louder than words.|行動勝於言語。\n\
activate|Press the button to activate the alarm.|按這按鈕啟動警報。\n\
active|She is active in local politics.|她在地方政治很活躍。|Stay active even when you are old.|即使老了也要保持活動。\n\
actively|She is actively involved in politics.|她積極參與政治。\n\
activism|She is known for her environmental activism.|她以環保行動聞名。\n\
activist|She is an animal rights activist.|她是動物權倡議者。\n\
activity|Outdoor activities are good for children.|戶外活動對孩子有益。|There was a lot of activity in the street.|街上很熱鬧。\n\
actor|He dreams of becoming an actor.|他夢想成為演員。\n\
actress|The actress won an award for her role.|這位女演員因她的角色得獎。\n\
actual|The actual cost was much higher.|實際費用高得多。|In actual fact, he never went there.|事實上他從沒去過。\n\
actually|He looks young, but he is actually fifty.|他看起來年輕，其實五十歲了。\n\
acute|She felt an acute pain.|她感到劇痛。\n\
ad|I saw an ad for the job.|我看到那份工作的廣告。\n\
adapt|It took her months to adapt to the new school.|她花了好幾個月適應新學校。|The film was adapted from a famous novel.|這部電影改編自一部著名小說。\n\
adaptable|Children are more adaptable than adults.|孩子比大人更能適應。\n\
adaptation|The film is an adaptation of a novel.|這部電影改編自小說。\n\
adaptive|Humans are highly adaptive.|人類適應力很強。\n\
add|Add some salt to the soup.|在湯裡加些鹽。|The numbers add up to 100.|這些數字加起來是一百。\n\
addict|He is addicted to online games.|他沉迷線上遊戲。|Coffee addicts can't start the day without a cup.|咖啡成癮者不喝一杯無法開始一天。\n\
addiction|He is fighting his addiction to alcohol.|他正在對抗酒癮。\n\
addictive|Coffee can be addictive.|咖啡會讓人上癮。\n\
addition|In addition to English, he teaches math.|除了英文，他還教數學。|The new player is a great addition to our team.|這位新球員是我們隊上很棒的生力軍。\n\
additional|There is no additional charge for delivery.|送貨不另外收費。\n\
additionally|Additionally, the food is cheap.|此外，食物也便宜。\n\
address|She addressed the letter to her aunt.|她把信寄給阿姨。|We must address the problem of poverty.|我們必須處理貧窮問題。\n\
adequate|We have adequate time for the test.|我們有足夠的時間考試。\n\
adequately|He was not adequately prepared.|他準備不足。\n\
adjective|\"Happy\" is an adjective.|happy 是形容詞。\n\
adjoin|The kitchen adjoins the dining room.|廚房緊鄰飯廳。\n\
adjust|It took me weeks to adjust to the new job.|我花了幾週適應新工作。|You can adjust the chair to your height.|你可以依身高調整椅子。\n\
adjustable|The seat height is adjustable.|座椅高度可調。\n\
adjustment|Moving abroad requires some adjustment.|搬到國外需要一些適應。\n\
administer|The nurse administered the medicine.|護理師給藥。\n\
administration|She works in school administration.|她從事學校行政。\n\
administrative|She does administrative work.|她做行政工作。\n\
administrator|She is a school administrator.|她是學校行政人員。\n\
admirable|Her courage is admirable.|她的勇氣令人欽佩。\n\
admiral|The admiral commanded the fleet.|上將指揮艦隊。\n\
admiration|I have great admiration for her.|我非常欽佩她。\n\
admire|I admire her for her honesty.|我佩服她的誠實。|We stopped to admire the view.|我們停下來欣賞風景。\n\
admission|Admission to the museum is free.|博物館免費入場。|She applied for admission to the college.|她申請進入那所大學。\n\
admit|He admitted breaking the window.|他承認打破窗戶。|She was admitted to a good college.|她被一所好大學錄取。\n\
admonition|He ignored his father's admonition.|他不理會父親的告誡。\n\
adolescence|Many changes happen during adolescence.|青春期會發生許多改變。\n\
adolescent|Adolescents need enough sleep.|青少年需要充足的睡眠。\n\
adopt|The couple adopted a baby girl.|那對夫妻領養了一個女嬰。|The school adopted a new teaching method.|學校採用了新的教學法。\n\
adoption|They put the puppies up for adoption.|他們開放小狗領養。\n\
adore|She adores her grandchildren.|她疼愛孫子。\n\
adorn|The hall was adorned with flowers.|大廳以花裝飾。\n\
adrenaline|Skydiving gives him an adrenaline rush.|跳傘讓他腎上腺素飆升。\n\
adult|Children must be with an adult.|兒童須有成人陪同。\n\
adulthood|Few of the animals reach adulthood.|這種動物很少能活到成年。\n\
advance|You need to book in advance.|你需要提前預訂。|There have been great advances in medicine.|醫學有很大的進步。\n\
advanced|She is taking an advanced English course.|她正在上進階英文課。|The hospital uses the most advanced technology.|這家醫院使用最先進的科技。\n\
advancement|The job offers chances for advancement.|這工作有升遷機會。\n\
advantage|One advantage of living in the city is convenience.|住在城市的一個優點是方便。|He took advantage of the sale to buy new shoes.|他趁特價買了新鞋。\n\
advantageous|The deal is advantageous to both sides.|這交易對雙方有利。\n\
adventure|The trip was a real adventure.|那趟旅行真是一場冒險。\n\
adventurous|She is an adventurous traveler.|她是愛冒險的旅人。\n\
adverse|The drug has adverse effects.|這藥有不良影響。\n\
advertise|The company advertises its products on TV.|這家公司在電視上打廣告。|They are advertising for a new cook.|他們正在登廣告徵廚師。\n\
advertisement|I saw an advertisement for a new phone.|我看到一則新手機的廣告。|She answered an advertisement in the newspaper.|她應徵了報紙上的廣告。\n\
advertiser|Advertisers target young people.|廣告主鎖定年輕人。\n\
advertising|She works in advertising.|她在廣告業工作。\n\
advice|She gave me some advice on buying a house.|她給我一些買房的建議。|Take my advice and get some sleep.|聽我的勸，去睡一下。\n\
advise|My teacher advised me to read more.|老師建議我多閱讀。|The doctor advised him against drinking coffee at night.|醫生勸他晚上不要喝咖啡。\n\
adviser|He is an adviser to the president.|他是總統顧問。\n\
advisory|She plays an advisory role.|她擔任顧問角色。\n\
advocate|She is an advocate of women's rights.|她是女權的倡導者。|He advocates using public transportation.|他提倡使用大眾運輸。\n\
aerial|We saw an aerial view of the city.|我們看到城市的鳥瞰圖。\n\
aerodynamic|The car has an aerodynamic shape.|這車外型符合空氣力學。\n\
aerospace|She works in the aerospace industry.|她在航太業工作。\n\
aesthetic|The building has aesthetic value.|這建築有美學價值。\n\
affair|She takes an interest in world affairs.|她對世界時事有興趣。|What I do is my own affair.|我做什麼是我自己的事。\n\
affect|Lack of sleep affects your memory.|睡眠不足影響記憶力。|The village was badly affected by the flood.|村莊受到水災嚴重影響。\n\
affection|She has great affection for her cat.|她很疼愛她的貓。\n\
affectionate|He is affectionate toward his kids.|他對孩子充滿慈愛。\n\
affective|Music has an affective power.|音樂有影響情感的力量。\n\
affiliate|The school is affiliated with a church.|這學校隸屬教會。\n\
affirm|He affirmed his support for the plan.|他肯定支持這計畫。\n\
afford|We can't afford to buy a new car.|我們買不起新車。|You can't afford to waste any more time.|你不能再浪費時間了。\n\
affordable|They built affordable housing.|他們建了平價住宅。\n\
afraid|She is afraid of dogs.|她怕狗。|I'm afraid that I can't come.|恐怕我不能來。\n\
after|After finishing his homework, he went out.|寫完功課後，他就出門了。\n\
afterlife|The Egyptians believed in an afterlife.|埃及人相信來世。\n\
aftermath|Many were homeless in the aftermath of the earthquake.|地震後許多人無家可歸。\n\
afternoon|We play basketball in the afternoon.|我們下午打籃球。\n\
afterward|They married and moved to Tainan soon afterward.|他們結婚，不久後搬到台南。\n\
afterwards|We had dinner and went home afterwards.|我們吃晚餐後就回家了。\n\
again|If you fail, just try again.|失敗了就再試一次。\n\
against|I am against the idea of moving.|我反對搬家。|He leaned against the wall.|他靠著牆。\n\
age|He left home at the age of eighteen.|他十八歲離家。\n\
agency|He booked the tour through a travel agency.|他透過旅行社訂了行程。\n\
agenda|What is the first item on the agenda?|議程的第一項是什麼？\n\
agent|A real estate agent showed us the house.|房仲帶我們看房子。\n\
ages|I haven't seen you for ages.|好久不見。\n\
aggregate|The aggregate score was 5 to 3.|總比分是五比三。\n\
aggression|The dog showed no signs of aggression.|那隻狗沒有攻擊跡象。\n\
aggressive|Some dogs are aggressive toward strangers.|有些狗對陌生人有攻擊性。|He uses an aggressive style of play.|他打球風格很積極。\n\
aggressively|The dog barked aggressively.|那隻狗兇猛地吠。\n\
aghast|She was aghast at the news.|她對這消息大驚失色。\n\
aging|Taiwan has an aging population.|臺灣人口老化。\n\
ago|I met her two years ago.|我兩年前認識她。\n\
agonizing|It was an agonizing decision.|那是痛苦的決定。\n\
agony|He screamed in agony.|他痛苦地尖叫。\n\
agree|I agree with you.|我同意你。|She agreed to help us.|她同意幫我們。\n\
agreeable|We spent an agreeable evening together.|我們共度愉快的夜晚。\n\
agreement|We are in agreement with you.|我們同意你。|They reached an agreement on the price.|他們對價格達成協議。\n\
agricultural|Rice is an agricultural product.|稻米是農產品。\n\
agriculture|The country depends on agriculture.|該國依賴農業。\n\
aground|The ship ran aground.|船擱淺了。\n\
ahead|We finished ahead of time.|我們提前完成。|There is a long road ahead of us.|我們前面還有很長的路。\n\
aid|He came to my aid when I fell.|我跌倒時他來幫我。|She heard the sound with the aid of a machine.|她藉助機器聽到聲音。\n\
aide|He was an aide to the president.|他曾是總統助理。\n\
aids|AIDS has killed millions of people.|愛滋病奪走數百萬人性命。\n\
aim|The program aims to help young mothers.|這個計畫旨在幫助年輕媽媽。|The ad is aimed at teenagers.|這則廣告鎖定青少年。\n\
air|I need some fresh air.|我需要新鮮空氣。\n\
aircraft|The aircraft landed safely.|飛機安全降落。\n\
airflow|The window improves airflow.|窗戶改善通風。\n\
airline|Which airline did you fly with?|你搭哪家航空？\n\
airplane|He has never been on an airplane.|他從沒搭過飛機。\n\
airport|We met at the airport.|我們在機場碰面。\n\
airtight|Keep the tea in an airtight container.|茶葉要存放在密封容器。\n\
airway|His airway was blocked.|他的呼吸道阻塞了。\n\
aisle|I'd like an aisle seat, please.|我想要走道座位。\n\
akin|Her feeling was akin to fear.|她的感覺近似恐懼。\n\
alarm|The fire alarm went off.|火災警報響了。|There is no cause for alarm.|不需要驚慌。\n\
alarming|Forests are disappearing at an alarming rate.|森林正以驚人速度消失。\n\
alas|Alas, we lost the game.|唉，我們輸了比賽。\n\
albeit|He agreed, albeit reluctantly.|他同意了，雖然有些勉強。\n\
album|The band released a new album.|樂團發行了新專輯。\n\
alcohol|He never drinks alcohol.|他從不喝酒。\n\
alcoholic|The bar serves alcoholic drinks.|這酒吧供應酒精飲料。\n\
alcoholism|He suffered from alcoholism.|他有酗酒問題。\n\
alert|Drivers must stay alert to danger.|駕駛必須對危險保持警覺。|The neighbors alerted the police to the fire.|鄰居通報警方失火。\n\
algae|Algae grow quickly in warm water.|藻類在溫水中長得快。\n\
algebra|I find algebra difficult.|我覺得代數很難。\n\
alien|The idea is alien to me.|這想法對我很陌生。\n\
alienate|His rudeness alienated his friends.|他的無禮使朋友疏遠。\n\
align|Align the text to the left.|文字靠左對齊。\n\
alike|The twins look alike.|這對雙胞胎長得很像。\n\
alive|The old tradition is still alive.|這個老傳統仍然存在。|The street comes alive at night.|這條街晚上熱鬧起來。\n\
all|Not all birds can fly.|不是所有的鳥都會飛。\n\
allegation|He denied the allegations.|他否認指控。\n\
allege|He is alleged to have stolen the car.|他被指控偷車。\n\
allergic|I'm allergic to seafood.|我對海鮮過敏。\n\
allergy|She has an allergy to seafood.|她對海鮮過敏。|Many children suffer from food allergies.|許多孩子有食物過敏。\n\
alley|The shop is in a narrow alley.|那家店在一條窄巷裡。\n\
alliance|The two countries formed an alliance.|兩國結盟。\n\
allied|The two countries are allied with each other.|兩國互相結盟。\n\
alligator|Alligators live in Florida.|短吻鱷生活在佛羅里達。\n\
allocate|They allocated money for books.|他們撥款買書。\n\
allocation|The allocation of resources was unfair.|資源分配不公。\n\
allot|Ten minutes were allotted to each speaker.|每位講者分到十分鐘。\n\
allow|My parents allow me to stay up late on Fridays.|我爸媽允許我星期五晚睡。|Pets are not allowed in the store.|店裡不准帶寵物。\n\
allowance|He gets a weekly allowance.|他每週領零用錢。\n\
ally|The two countries are allies.|兩國是盟友。\n\
almond|She drinks almond milk every day.|她每天喝杏仁奶。\n\
almost|It is almost ten o'clock.|快十點了。\n\
alone|She lives alone in a small apartment.|她獨自住在小公寓。|Leave me alone!|別煩我！\n\
along|They walked along the river.|他們沿著河邊走。\n\
alongside|She worked alongside her father.|她和父親並肩工作。\n\
aloud|Please read the story aloud.|請把故事朗讀出來。\n\
alphabet|There are 26 letters in the English alphabet.|英文字母有 26 個。\n\
already|I have already finished my homework.|我已經寫完功課了。\n\
also|She sings and also plays the piano.|她會唱歌，也會彈鋼琴。\n\
altar|They stood at the altar.|他們站在聖壇前。\n\
alter|The plan was altered slightly.|計畫稍作更動。\n\
alteration|We made some alterations to the plan.|我們對計畫做了些修改。\n\
alternate|We alternate between cooking and cleaning.|我們輪流煮飯和打掃。\n\
alternative|Solar power is an alternative to coal.|太陽能是煤的替代選擇。|We had no alternative but to wait.|我們別無選擇只能等。\n\
alternatively|Alternatively, you can take the bus.|或者你可以搭公車。\n\
although|Although it was raining, they kept playing.|雖然在下雨，他們還是繼續玩。\n\
altitude|The plane is flying at a high altitude.|飛機在高空飛行。\n\
altogether|There were twenty people altogether.|總共有二十人。\n\
aluminum|Cover the dish with aluminum foil.|用鋁箔紙蓋住盤子。\n\
always|The rich are not always happy.|有錢人不一定快樂。\n\
amateur|He is an amateur photographer.|他是業餘攝影師。\n\
amazed|I was amazed at the size of the tree.|這棵樹之大令我驚奇。\n\
amazement|He stared in amazement.|他驚訝地盯著看。\n\
amazing|It was an amazing experience.|那是很棒的經驗。\n\
amazingly|Amazingly, no one was hurt.|令人驚訝，沒人受傷。\n\
ambassador|She is the ambassador to France.|她是駐法大使。\n\
ambiguity|The law is full of ambiguity.|這法律充滿模糊之處。\n\
ambiguous|His answer was ambiguous.|他的回答模稜兩可。\n\
ambition|Her ambition is to be a pilot.|她的志向是當機師。\n\
ambitious|She is ambitious for success.|她渴望成功。|He has an ambitious plan to build a new city.|他有興建新城市的宏大計畫。\n\
ambulance|Call an ambulance right away!|馬上叫救護車！\n\
ambush|The soldiers were killed in an ambush.|士兵遭伏擊喪生。\n\
amend|They amended the law.|他們修訂了法律。\n\
amid|He resigned amid scandal.|他在醜聞中辭職。\n\
ammunition|The army ran out of ammunition.|軍隊彈藥用盡。\n\
amnesty|The king granted an amnesty to the prisoners.|國王大赦囚犯。\n\
among|The singer is popular among teenagers.|這位歌手很受青少年歡迎。|Among all the subjects, I like history best.|所有科目中我最喜歡歷史。\n\
amount|He drinks a large amount of coffee every day.|他每天喝大量的咖啡。|The bill amounted to 3,000 dollars.|帳單總計三千元。\n\
ample|There is ample time to finish.|有充足時間完成。\n\
amplify|The device amplifies sound.|這裝置放大聲音。\n\
amuse|The clown amused the children.|小丑逗樂了孩子們。\n\
amusement|We went to an amusement park.|我們去了遊樂園。\n\
amusing|He told an amusing story.|他講了一個有趣的故事。\n\
analogy|She drew an analogy between life and a river.|她把人生比作河流。\n\
analysis|The report gives a detailed analysis of the data.|報告詳細分析了數據。|In the final analysis, health matters most.|歸根究柢，健康最重要。\n\
analyst|He is a financial analyst.|他是財務分析師。\n\
analytical|She has strong analytical skills.|她分析能力強。\n\
analyze|They analyzed the results of the survey.|他們分析了調查結果。\n\
ancestor|His ancestors came from Fujian.|他的祖先來自福建。\n\
ancestral|They returned to their ancestral home.|他們回到祖厝。\n\
anchor|The ship dropped anchor in the bay.|船在海灣下錨。\n\
ancient|The museum has ancient Greek art.|這博物館有古希臘藝術品。\n\
and|Both my father and my mother can cook.|我爸媽都會煮飯。\n\
anecdote|He told an anecdote about his childhood.|他說了童年趣事。\n\
angel|You are my guardian angel.|你是我的守護天使。\n\
anger|His face turned red with anger.|他氣得臉紅。\n\
angle|Look at the problem from another angle.|從另一個角度看問題。\n\
angrily|He shouted angrily at me.|他生氣地對我大叫。\n\
angry|He was angry with me for being late.|他因我遲到而生氣。|She is angry about the news.|她對消息很生氣。\n\
animal|Pandas are wild animals.|貓熊是野生動物。\n\
animate|We had an animated discussion.|我們有一場熱烈的討論。\n\
ankle|She twisted her ankle while running.|她跑步時扭到腳踝。\n\
anniversary|They celebrated their tenth wedding anniversary.|他們慶祝結婚十週年。|The school marked the 50th anniversary of its founding.|學校紀念創校五十週年。\n\
announce|The school announced the news to all the students.|學校向全體學生宣布這個消息。|They announced that the concert would be delayed.|他們宣布演唱會將會延後。\n\
announcement|He made an important announcement.|他宣布重要消息。\n\
annoy|The loud music annoyed the neighbors.|吵鬧的音樂惹惱了鄰居。|I was annoyed with him for being late.|他遲到讓我很惱火。\n\
annoyance|She couldn't hide her annoyance.|她藏不住惱怒。\n\
annoyed|She was annoyed with him.|她對他感到惱怒。\n\
annual|The annual meeting is held in May.|年會在五月舉行。\n\
annually|The event is held annually.|這活動每年舉行。\n\
anonymous|An anonymous donor gave a million dollars.|匿名捐款人捐了一百萬元。\n\
anonymously|He gave the money anonymously.|他匿名捐這筆錢。\n\
another|Would you like another cup of tea?|要再來一杯茶嗎？\n\
answer|What's the answer to this question?|這題的答案是什麼？|He answered the phone.|他接電話。\n\
ant|Ants work together to carry food.|螞蟻合力搬運食物。\n\
antagonize|Don't antagonize your boss.|別惹惱老闆。\n\
antelope|The lion chased an antelope.|獅子追羚羊。\n\
antenna|Ants touch each other with their antennae.|螞蟻用觸角互相碰觸。\n\
anthem|Everyone stood for the national anthem.|大家起立唱國歌。\n\
antibiotic|The doctor gave me antibiotics.|醫生開抗生素給我。\n\
antibody|The body produces antibodies against the virus.|身體產生對抗病毒的抗體。\n\
anticipate|We don't anticipate any problems.|我們預期不會有問題。\n\
anticipation|They waited in anticipation.|他們滿懷期待地等候。\n\
antioxidant|Blueberries are rich in antioxidants.|藍莓富含抗氧化物。\n\
antique|He collects antique clocks.|他收集古董鐘。\n\
antonym|\"Cold\" is the antonym of \"hot.\"|cold 是 hot 的反義字。\n\
anxiety|Many students feel anxiety about exams.|許多學生對考試感到焦慮。|Deep breathing can help reduce anxiety.|深呼吸有助於減輕焦慮。\n\
anxious|She is anxious about the exam results.|她對考試結果感到焦慮。|He was anxious to meet his new classmates.|他很想趕快見到新同學。\n\
anxiously|They waited anxiously for news.|他們焦急地等消息。\n\
any|Do you have any questions?|你有任何問題嗎？\n\
anybody|Does anybody know the answer?|有人知道答案嗎？\n\
anyhow|It may not work, but let's try anyhow.|可能行不通，但我們還是試試吧。\n\
anymore|He doesn't live here anymore.|他不再住這裡了。\n\
anyone|Anyone who wants to join is welcome.|任何想參加的人都歡迎。\n\
anything|The test was anything but easy.|這考試一點也不簡單。\n\
anytime|You can call me anytime.|你隨時可以打給我。\n\
anyway|It was raining, but we went anyway.|在下雨，但我們還是去了。\n\
anywhere|I can't find it anywhere.|我到處都找不到。\n\
apart|The two towns are ten kilometers apart.|這兩個小鎮相距十公里。|Apart from the weather, the trip was perfect.|除了天氣之外，這趟旅行很完美。\n\
apartment|They rent a small apartment in Taipei.|他們在台北租了一間小公寓。\n\
ape|Humans and apes share many genes.|人和猿有許多共同基因。\n\
apologize|He apologized to her for being late.|他為遲到向她道歉。|You should apologize for what you said.|你應該為你說的話道歉。\n\
apology|He made an apology to his teacher.|他向老師道歉。\n\
app|I downloaded a language app.|我下載了語言學習應用程式。\n\
appalling|They lived in appalling conditions.|他們生活環境惡劣。\n\
apparent|He left for no apparent reason.|他無緣無故離開了。\n\
apparently|Apparently, he forgot about the meeting.|看來他忘了開會。\n\
appeal|The movie appeals to people of all ages.|這部電影吸引各個年齡層。|The charity appealed for donations after the earthquake.|地震後慈善機構呼籲大家捐款。\n\
appealing|The idea is appealing to me.|這想法很吸引我。\n\
appear|He appears to be tired.|他看起來很累。|A cat appeared from behind the door.|一隻貓從門後出現。\n\
appearance|Don't judge people by their appearance.|不要以貌取人。|The singer made an appearance at the party.|那位歌手在派對上現身。\n\
appetite|I've lost my appetite.|我沒胃口了。\n\
appetizer|We ordered soup as an appetizer.|我們點湯當開胃菜。\n\
appetizing|The food looks appetizing.|這食物看起來很好吃。\n\
applaud|The audience applauded the singer.|觀眾為歌手鼓掌。\n\
applause|The singer received loud applause.|歌手獲得熱烈掌聲。\n\
apple|An apple a day keeps the doctor away.|一天一蘋果，醫生遠離我。\n\
appliance|The store sells kitchen appliances.|這店賣廚房家電。\n\
applicable|The rule is applicable to everyone.|這規定適用於每個人。\n\
applicant|There were 50 applicants for the job.|這份工作有五十人應徵。\n\
application|She filled out an application for the job.|她填了一份求職申請表。|The application of AI to medicine is growing.|AI 在醫學上的應用越來越多。\n\
apply|He applied for a job at the bank.|他應徵銀行的工作。|The rule applies to everyone.|這條規定適用於每個人。\n\
appoint|She was appointed as head of the department.|她被任命為部門主管。|They appointed him to lead the team.|他們指派他帶領團隊。\n\
appointment|I have an appointment with the dentist.|我和牙醫有約。\n\
appraisal|The boss gave an appraisal of his work.|老闆評估他的工作。\n\
appreciate|I really appreciate your help.|我非常感謝你的幫忙。|I would appreciate it if you could reply soon.|如能盡快回覆我會很感激。\n\
appreciation|I'd like to express my appreciation for your help.|我想對你的幫忙表示感謝。|She sent flowers in appreciation of his kindness.|她送花感謝他的好意。\n\
appreciative|The audience was appreciative.|觀眾很捧場。\n\
apprehension|She felt some apprehension about the exam.|她對考試有些擔憂。\n\
apprentice|He was an apprentice to a carpenter.|他當過木匠學徒。\n\
approach|The most common approach to the problem is medicine.|處理這個問題最常見的方法是用藥。|As winter approaches, the days grow shorter.|隨著冬天接近，白天變短。\n\
appropriate|Is this dress appropriate for the wedding?|這件洋裝適合婚禮嗎？|It is not appropriate to talk loudly here.|在這裡大聲說話不恰當。\n\
approval|The plan needs the approval of the principal.|這個計畫需要校長核准。|He nodded his head in approval.|他點頭表示贊同。\n\
approve|My parents don't approve of my plan.|我爸媽不贊成我的計畫。|The city approved the building of a new library.|市府核准興建新圖書館。\n\
approximate|The approximate cost is $100.|大約費用是一百元。\n\
approximately|The trip takes approximately two hours.|這趟路大約兩小時。\n\
april|She was born in April.|她4月出生。\n\
apron|He put on an apron and began to cook.|他穿上圍裙開始煮飯。\n\
apt|He is apt to forget things.|他容易忘東忘西。\n\
aptitude|He has an aptitude for languages.|他有語言天分。\n\
aquarium|We saw sharks at the aquarium.|我們在水族館看到鯊魚。\n\
aquatic|The lake is full of aquatic plants.|這湖有很多水生植物。\n\
arbitrarily|The numbers were arbitrarily chosen.|這些數字是任意選的。\n\
arc|The ball flew in an arc.|球以弧線飛出。\n\
arch|The cat arched its back.|貓弓起背。\n\
archaeology|She studied archaeology in Egypt.|她在埃及研究考古學。\n\
archipelago|The archipelago has over 90 islands.|這群島有九十多座島。\n\
architect|A famous architect designed the museum.|知名建築師設計了這座博物館。\n\
architectural|It is an architectural masterpiece.|這是建築傑作。\n\
architecture|The city is known for its architecture.|這城市以建築聞名。\n\
archive|The photos are kept in the national archives.|照片保存在國家檔案館。\n\
arduous|It was a long and arduous journey.|那是漫長艱苦的旅程。\n\
area|This is a safe area.|這是安全的區域。\n\
arena|The concert was held in the arena.|演唱會在體育館舉行。\n\
arguably|He is arguably the best player ever.|他可說是史上最佳球員。\n\
argue|They argued about money.|他們為錢爭吵。|Some people argue that zoos are cruel.|有些人主張動物園很殘忍。\n\
argument|She had an argument with her brother.|她和弟弟吵架。|There are good arguments for the plan.|有很好的理由支持這個計畫。\n\
arid|Few plants grow in arid areas.|乾旱地區植物很少。\n\
arise|Problems may arise from a lack of communication.|缺乏溝通可能會產生問題。|Call me if any questions arise.|如果有任何問題請打給我。\n\
aristocracy|He was born into the aristocracy.|他生於貴族。\n\
arithmetic|He is good at mental arithmetic.|他擅長心算。\n\
arm|She held the baby in her arms.|她把嬰兒抱在懷裡。\n\
armchair|He sat in an armchair by the fire.|他坐在火邊的扶手椅。\n\
armed|The robber was armed with a gun.|搶匪持槍。\n\
arms|They welcomed us with open arms.|他們熱烈歡迎我們。\n\
army|He joined the army last year.|他去年從軍。\n\
aroma|I love the aroma of fresh coffee.|我喜歡現煮咖啡的香味。\n\
around|He traveled around the world.|他環遊了世界。\n\
arouse|His behavior aroused suspicion.|他的行為引起懷疑。\n\
arrange|I arranged to meet him at noon.|我安排中午和他見面。|She arranged the flowers in a vase.|她把花插在花瓶裡。\n\
arrangement|They made arrangements for the wedding.|他們安排婚禮。|The flower arrangement is beautiful.|這插花很漂亮。\n\
array|The store offers an array of products.|這店提供各式各樣的產品。\n\
arrest|The man was arrested for stealing a car.|那個男人因偷車被捕。|He is under arrest.|他被逮捕了。\n\
arrival|Call me on your arrival.|你一到就打給我。\n\
arrive|We arrived at the station early.|我們提早到車站。|They arrived in Tokyo at noon.|他們中午抵達東京。\n\
arrogant|He is too arrogant to listen.|他太傲慢，聽不進去。\n\
arrow|Follow the arrows to the exit.|跟著箭頭走到出口。\n\
art|He is interested in modern art.|他對現代藝術有興趣。\n\
artery|Fatty food can block your arteries.|油膩食物會阻塞動脈。\n\
article|I read an article about space travel.|我讀了一篇關於太空旅行的文章。|She wrote an article for the magazine.|她為雜誌寫了一篇文章。\n\
articulate|She is highly articulate.|她口才很好。\n\
artifact|The museum displays ancient artifacts.|博物館展示古文物。\n\
artificial|The food contains no artificial colors.|這食物不含人工色素。\n\
artisan|The bowls are made by local artisans.|這些碗由當地工匠製作。\n\
artist|She is a well-known artist.|她是知名藝術家。\n\
artistic|She has artistic talent.|她有藝術天分。\n\
artistry|We admired the artistry of the dancers.|我們欣賞舞者的藝術造詣。\n\
artwork|The museum displays his artwork.|博物館展出他的作品。\n\
as|As a child, he loved reading.|他小時候很愛看書。\n\
ascend|The balloon ascended into the sky.|氣球升上天空。\n\
ascent|The ascent of the mountain took six hours.|登山花了六小時。\n\
ascertain|Police are trying to ascertain the cause.|警方試圖查明原因。\n\
ascribe|He ascribed his success to hard work.|他把成功歸因於努力。\n\
ash|The house was burned to ashes.|房子燒成灰燼。\n\
ashamed|He was ashamed of his behavior.|他為自己的行為感到羞愧。\n\
ashore|A whale was washed ashore.|一隻鯨魚被沖上岸。\n\
aside|She sets aside some money every month.|她每個月存一些錢。|He put his work aside to help me.|他把工作擱在一邊來幫我。\n\
ask|He asked me for help.|他向我求助。|She asked me to wait.|她要我等一下。\n\
asleep|I fell asleep on the sofa.|我在沙發上睡著了。\n\
aspect|Technology affects every aspect of our lives.|科技影響我們生活的每個層面。|The most difficult aspect of the job is the long hours.|這份工作最難的地方是工時長。\n\
aspiration|She has aspirations to become a doctor.|她立志當醫生。\n\
aspire|She aspires to be a doctor.|她渴望當醫生。\n\
aspirin|Take an aspirin for your headache.|頭痛就吃顆阿斯匹靈。\n\
aspiring|She is an aspiring writer.|她立志成為作家。\n\
ass|He made an ass of himself at the party.|他在派對上出盡洋相。\n\
assassinate|The president was assassinated.|總統遭暗殺。\n\
assassination|The assassination of the president shocked the world.|總統遇刺震驚世界。\n\
assault|He was charged with assault.|他被控傷害。\n\
assemble|The students assembled in the hall.|學生在禮堂集合。\n\
assembly|The students gathered for the morning assembly.|學生集合參加朝會。\n\
assert|She asserted that she was innocent.|她堅稱自己無辜。\n\
assertion|His assertion was proved false.|他的主張證實是錯的。\n\
assertive|You need to be more assertive.|你需要更有主見。\n\
assess|Teachers assess students' progress.|老師評估學生的進步。\n\
assessment|The teacher made an assessment of our work.|老師評估了我們的作品。\n\
asset|Her language skills are a great asset.|她的語言能力是一大資產。\n\
assign|The teacher assigned a report to each student.|老師指派每個學生一份報告。|I was assigned to clean the windows.|我被分配擦窗戶。\n\
assignment|I have to finish my assignment tonight.|我今晚得完成作業。\n\
assist|Volunteers assisted with the cleanup.|志工協助清理工作。\n\
assistance|We need financial assistance.|我們需要經濟援助。\n\
assistant|She is an assistant to the manager.|她是經理的助理。\n\
associate|People often associate red with danger.|人們常把紅色和危險聯想在一起。|Smoking is associated with lung cancer.|抽菸和肺癌有關。\n\
association|There is a close association between diet and health.|飲食和健康有密切關聯。|The event was held in association with a local bank.|這場活動與當地銀行合辦。\n\
assume|I assume that you have read the book.|我想你已經讀過這本書了。\n\
assumption|Your assumption is wrong.|你的假設是錯的。\n\
assurance|He gave me his assurance that he would help.|他向我保證會幫忙。\n\
assure|I assure you that everything will be fine.|我向你保證一切都會沒事。|He assured me of his support.|他保證會支持我。\n\
asthma|She has suffered from asthma since childhood.|她從小就有氣喘。\n\
astonish|The news astonished everyone.|這消息令大家震驚。\n\
astonishing|He ate an astonishing amount of food.|他吃了多得驚人的食物。\n\
astonishment|He stared in astonishment.|他驚訝地看著。\n\
astray|He was led astray by bad friends.|他被壞朋友帶壞。\n\
astronaut|Astronauts eat special food in space.|太空人在太空吃特製食物。\n\
astronomer|Astronomers discovered a new planet.|天文學家發現一顆新行星。\n\
astronomy|He joined the astronomy club.|他加入天文社。\n\
asylum|He is seeking political asylum.|他在尋求政治庇護。\n\
at|She left home at the age of eighteen.|她十八歲時離家。\n\
athlete|She is a professional athlete.|她是職業運動員。\n\
athletic|He is tall and athletic.|他高大又擅長運動。\n\
athletics|He is interested in athletics.|他對田徑運動有興趣。\n\
atmosphere|The restaurant has a relaxing atmosphere.|這家餐廳氣氛輕鬆。|Harmful gases are released into the atmosphere.|有害氣體被排放到大氣中。\n\
atom|Water has two hydrogen atoms and one oxygen atom.|水有兩個氫原子和一個氧原子。\n\
atomic|Two atomic bombs were dropped on Japan.|兩顆原子彈投在日本。\n\
attach|Please attach a photo to the form.|請在表格貼上照片。|She is deeply attached to her grandmother.|她很依戀奶奶。\n\
attachment|Please open the email attachment.|請打開電子郵件附件。\n\
attack|He had a heart attack.|他心臟病發。|The city came under attack.|城市遭到攻擊。\n\
attacker|She described her attacker to the police.|她向警方描述攻擊者。\n\
attain|She attained her goal at last.|她終於達成目標。\n\
attainment|The attainment of his goal took years.|達成目標花了他多年。\n\
attempt|He made an attempt to escape.|他試圖逃跑。|She passed the test on her first attempt.|她第一次就通過考試。\n\
attend|She attends an English class twice a week.|她每週上兩次英文課。|The nurse attended to the patient.|護理師照顧病人。\n\
attendance|The teacher takes attendance every day.|老師每天點名。\n\
attendant|She is a flight attendant.|她是空服員。\n\
attention|Pay attention to the teacher.|注意聽老師說。|The accident drew public attention to road safety.|意外引起大眾對道路安全的注意。\n\
attentive|She is attentive to details.|她注意細節。\n\
attic|We found old photos in the attic.|我們在閣樓找到舊照片。\n\
attitude|A positive attitude toward life can keep you healthy.|對生活抱持正面的態度能讓你保持健康。|I don't like his attitude.|我不喜歡他的態度。\n\
attorney|She hired an attorney.|她請了律師。\n\
attract|The festival attracts thousands of tourists every year.|這個節慶每年吸引數千名遊客。|I was attracted to the book by its beautiful cover.|這本書漂亮的封面吸引了我。\n\
attraction|The night market is a popular tourist attraction.|夜市是熱門的觀光景點。|I don't understand her attraction to danger.|我不懂她為什麼喜歡冒險。\n\
attractive|The offer is attractive to young workers.|這個工作機會對年輕人很有吸引力。|She is an attractive woman with a kind heart.|她是個迷人又善良的女人。\n\
attractiveness|The attractiveness of the job is the pay.|這工作的吸引力在薪水。\n\
attributable|Many deaths are attributable to smoking.|許多死亡可歸因於吸菸。\n\
attribute|He attributes his success to hard work.|他把成功歸因於努力。\n\
auction|The painting was sold at auction.|這幅畫在拍賣會售出。\n\
audience|The program is aimed at a young audience.|這個節目鎖定年輕觀眾。|The speaker asked the audience a few questions.|演講者問了觀眾幾個問題。\n\
audio|I listen to audio books on the train.|我在火車上聽有聲書。\n\
audit|The company has an annual audit.|公司每年查帳。\n\
auditorium|The speech was held in the auditorium.|演講在禮堂舉行。\n\
auditory|Auditory learners remember what they hear.|聽覺型學習者記得聽到的內容。\n\
august|She was born in August.|她8月出生。\n\
aunt|My aunt lives in Tainan.|我阿姨住在台南。\n\
aura|She has an aura of confidence.|她散發自信的氣息。\n\
authentic|The restaurant serves authentic Thai food.|這餐廳供應道地泰國菜。\n\
author|She is the author of three novels.|她是三本小說的作者。|The author uses humor to make his point.|作者用幽默表達他的觀點。\n\
authority|Teachers should not abuse their authority over students.|老師不該濫用對學生的權力。|She is an authority on Chinese history.|她是中國史的權威。\n\
authorize|The manager authorized the payment.|經理批准了付款。\n\
auto|He works in the auto industry.|他在汽車業工作。\n\
autobiography|He described his childhood in his autobiography.|他在自傳中描述童年。\n\
autograph|Fans asked the player for his autograph.|粉絲向球員要簽名。\n\
automatic|The door is automatic.|這門是自動的。\n\
automatically|The door opens automatically.|門會自動打開。\n\
automobile|The automobile changed the way people live.|汽車改變了人們的生活方式。\n\
automotive|He works in the automotive industry.|他在汽車業工作。\n\
autonomy|The region wants more autonomy.|該地區想要更多自治權。\n\
autumn|The leaves turn red in autumn.|葉子在秋天變紅。\n\
availability|Check the availability of rooms.|查詢是否有空房。\n\
available|The book is available at most stores.|這本書大多數書店都買得到。|Are you available for a meeting tomorrow?|你明天有空開會嗎？\n\
avenge|He swore to avenge his father's death.|他發誓為父報仇。\n\
avenue|Hard work is an avenue to success.|努力是通往成功的途徑。\n\
average|On average, I sleep seven hours a night.|我平均一晚睡七小時。|His grades are above average.|他的成績在平均以上。\n\
avert|They averted a disaster.|他們避免了災難。\n\
avian|Avian flu spread quickly among the chickens.|禽流感在雞群中迅速傳播。\n\
aviation|He works in the aviation industry.|他在航空業工作。\n\
avoid|You should avoid eating too much sugar.|你應該避免吃太多糖。|She left early to avoid the traffic.|她提早離開以避開車潮。\n\
await|He is awaiting trial.|他正等待審判。\n\
awake|I lay awake all night thinking about the test.|我整晚躺著睡不著想著考試。|Coffee keeps me awake.|咖啡讓我保持清醒。\n\
awaken|The film awakened my interest in history.|這部電影喚起我對歷史的興趣。\n\
award|She won an award for her short story.|她的短篇故事得了獎。|He was awarded a medal for his bravery.|他因為勇敢獲頒獎章。\n\
aware|Are you aware of the danger?|你知道這很危險嗎？|She was not aware that someone was watching her.|她沒有察覺有人在看她。\n\
awareness|The campaign raised awareness of the problem.|這活動提高大家對問題的意識。\n\
away|Stay away from the fire.|離火遠一點。\n\
awe|We stood in awe of the mountain.|我們對那座山充滿敬畏。\n\
awesome|The show was awesome.|表演太棒了。\n\
awful|The food tasted awful.|食物很難吃。\n\
awhile|Let's rest awhile.|我們休息一下。\n\
awkward|There was an awkward silence.|現場一陣尷尬的沉默。\n\
awkwardly|He smiled awkwardly.|他尷尬地笑。\n\
axis|The earth turns on its axis.|地球自轉。\n\
baby|She is going to have a baby.|她要生小孩了。\n\
babysitter|We need a babysitter for tonight.|我們今晚需要保母。\n\
bachelor|He has a bachelor's degree in law.|他有法律學士學位。\n\
back|I'll be back in five minutes.|我五分鐘後回來。\n\
backbone|Farmers are the backbone of the country.|農民是國家的骨幹。\n\
background|Students come from different backgrounds.|學生來自不同的背景。|Soft music was playing in the background.|背景播放著輕柔的音樂。\n\
backpack|He travels with only a backpack.|他只帶一個背包旅行。\n\
backstage|We met the singer backstage.|我們在後臺見到歌手。\n\
backward|He took a step backward.|他往後退了一步。\n\
backwards|He fell backwards.|他往後跌倒。\n\
backyard|The kids are playing in the backyard.|孩子們在後院玩。\n\
bacon|She works hard to bring home the bacon.|她努力工作養家。\n\
bacteria|Bacteria grow quickly in warm food.|細菌在溫熱食物中快速繁殖。\n\
bacterium|The disease is caused by a bacterium.|這疾病由細菌引起。\n\
bad|Too much salt is bad for you.|太多鹽對你不好。|He is bad at math.|他數學不好。\n\
badge|Visitors must wear a badge.|訪客必須佩戴識別證。\n\
badly|He was badly hurt in the accident.|他在意外中受重傷。\n\
badminton|They play badminton every weekend.|他們每週末打羽毛球。\n\
bag|She put the book in her bag.|她把書放進包包。\n\
baggage|Where can I claim my baggage?|我在哪裡領行李？\n\
bail|He was released on bail.|他獲交保釋放。\n\
bait|The fish took the bait.|魚上鉤了。\n\
bake|She baked a cake for my birthday.|她為我的生日烤了蛋糕。\n\
bakery|The bakery sells fresh bread.|那家麵包店賣新鮮麵包。\n\
balance|She lost her balance and fell.|她失去平衡跌倒。|Find a balance between work and play.|在工作和玩樂間取得平衡。\n\
balcony|She grows flowers on the balcony.|她在陽臺種花。\n\
bald|He started to go bald at thirty.|他三十歲開始禿頭。\n\
ball|He kicked the ball into the net.|他把球踢進球網。\n\
ballad|He sang an old ballad.|他唱了一首老民謠。\n\
ballet|She has learned ballet since she was four.|她從四歲學芭蕾。\n\
balloon|We rode in a hot-air balloon.|我們搭了熱氣球。\n\
ballot|Citizens cast their ballots on Saturday.|公民在星期六投票。\n\
bamboo|Pandas eat bamboo.|熊貓吃竹子。\n\
ban|The government put a ban on plastic bags.|政府禁用塑膠袋。|He was banned from driving for a year.|他被禁止開車一年。\n\
banana|He slipped on a banana peel.|他踩到香蕉皮滑倒。\n\
band|She plays the guitar in a band.|她在樂團裡彈吉他。\n\
bandage|She put a bandage on the cut.|她在傷口上包繃帶。\n\
bandwagon|Everyone is jumping on the bandwagon.|大家都在跟風。\n\
bang|The door closed with a bang.|門砰地關上。\n\
bank|He put his money in the bank.|他把錢存進銀行。\n\
banker|He is a successful banker.|他是成功的銀行家。\n\
bankrupt|The company went bankrupt.|公司破產了。\n\
bankruptcy|The company is facing bankruptcy.|公司面臨破產。\n\
banner|They hung a banner over the street.|他們在街上掛起橫幅。\n\
banquet|They held a banquet for the guests.|他們為賓客舉辦宴會。\n\
bar|He was barred from entering the club.|他被禁止進入那個俱樂部。\n\
barbarian|Barbarians invaded the empire.|蠻族入侵帝國。\n\
barbecue|We had a barbecue on the beach.|我們在海灘上烤肉。\n\
barber|He goes to the barber once a month.|他每個月去理髮一次。\n\
barbershop|He had his hair cut at the barbershop.|他在理髮店剪頭髮。\n\
bare|He walked on the sand in his bare feet.|他光著腳走在沙灘上。|The trees are bare in winter.|冬天樹木光禿禿的。\n\
barely|She could barely hear him.|她幾乎聽不到他說話。\n\
bargain|These shoes were a real bargain.|這雙鞋真划算。\n\
bargaining|Workers have more bargaining power now.|工人現在有更多議價能力。\n\
bark|The dog barked at the stranger.|狗對陌生人吠叫。\n\
barley|Beer is made from barley.|啤酒由大麥製成。\n\
barn|The farmer stores hay in the barn.|農夫把乾草存在穀倉裡。\n\
baron|He was a rich oil baron.|他是富有的石油大亨。\n\
barrel|Oil costs over 80 dollars a barrel.|石油每桶超過八十美元。\n\
barren|Nothing grows on this barren land.|這貧瘠土地寸草不生。\n\
barrier|Language can be a barrier to communication.|語言可能成為溝通的障礙。\n\
bartender|He works as a bartender.|他當酒保。\n\
base|The movie is based on a true story.|這部電影根據真實故事改編。|They camped at the base of the mountain.|他們在山腳下紮營。\n\
baseball|They play baseball after school.|他們放學後打棒球。\n\
based|The film is based on a true story.|這電影根據真實故事改編。\n\
basement|The laundry room is in the basement.|洗衣間在地下室。\n\
basic|Food is a basic need.|食物是基本需求。|Honesty is basic to friendship.|誠實是友誼的根本。\n\
basically|They are basically the same.|它們基本上一樣。\n\
basin|Taipei lies in a basin.|臺北位於盆地中。\n\
basis|The team meets on a weekly basis.|團隊每週開會。|His story has no basis in fact.|他的說法沒有事實根據。\n\
basket|She carried a basket of apples.|她提著一籃蘋果。\n\
basketball|He is tall and good at basketball.|他很高，也很會打籃球。\n\
bass|He plays the bass in a band.|他在樂團彈貝斯。\n\
bat|Bats sleep during the day.|蝙蝠白天睡覺。\n\
batch|She baked a batch of cookies.|她烤了一批餅乾。\n\
bath|I take a hot bath every night.|我每晚泡熱水澡。\n\
bathe|She bathes the baby every evening.|她每晚幫寶寶洗澡。\n\
bathroom|May I go to the bathroom?|我可以去洗手間嗎？\n\
bathtub|She fell asleep in the bathtub.|她在浴缸睡著了。\n\
batter|Storms battered the coast.|暴風雨猛烈侵襲海岸。\n\
battered|He drives a battered old car.|他開一輛破舊的車。\n\
battery|The battery is dead.|電池沒電了。\n\
battle|She lost her battle with cancer.|她沒能戰勝癌症。|They are fighting a battle against pollution.|他們正在對抗污染。\n\
battlefield|Many soldiers died on the battlefield.|許多士兵戰死沙場。\n\
bay|Exercise helps keep illness at bay.|運動有助於遠離疾病。\n\
beach|Children are playing on the beach.|孩子們在沙灘上玩。\n\
bead|Beads of sweat ran down his face.|汗珠從他臉上流下。\n\
beam|A beam of light came through the window.|一道光從窗戶照進來。\n\
bean|Coffee beans are roasted before use.|咖啡豆使用前要先烘焙。\n\
bear|I can't bear to see her cry.|我不忍看她哭。|Please bear with me.|請耐心等我一下。\n\
beard|He has grown a beard.|他留了鬍子。\n\
beast|The beast lived deep in the forest.|那頭野獸住在森林深處。\n\
beat|Our team beat theirs by two points.|我們隊以兩分打敗他們。|My heart was beating fast.|我的心跳很快。\n\
beautiful|What a beautiful view!|多美的景色！\n\
beautify|Flowers beautify the street.|花朵美化了街道。\n\
beauty|They admired the beauty of the lake.|他們欣賞湖的美景。\n\
because|We stayed home because of the rain.|因為下雨我們待在家。\n\
beckon|She beckoned me to come in.|她招手要我進去。\n\
become|She became a doctor.|她成為醫生。\n\
bed|I go to bed at eleven.|我十一點上床睡覺。\n\
bedroom|Her bedroom is on the second floor.|她的臥室在二樓。\n\
bedside|She sat at his bedside all night.|她整夜坐在他床邊。\n\
bee|Bees make honey from flowers.|蜜蜂用花製造蜂蜜。\n\
beef|Beef noodles are popular in Taiwan.|牛肉麵在台灣很受歡迎。\n\
beep|Leave a message after the beep.|請在嗶聲後留言。\n\
beer|He ordered a glass of beer.|他點了一杯啤酒。\n\
beetle|The boy keeps beetles as pets.|那男孩養甲蟲當寵物。\n\
before|Wash your hands before meals.|飯前洗手。\n\
beforehand|Please let me know beforehand.|請事先告訴我。\n\
beg|He begged me for help.|他求我幫忙。\n\
beggar|Beggars can't be choosers.|有得吃就別挑了。\n\
begin|The story begins with a dream.|故事從一個夢開始。|It began to rain.|開始下雨了。\n\
beginner|This class is for beginners.|這堂課是給初學者的。\n\
behalf|I am speaking on behalf of the whole class.|我代表全班發言。|She accepted the award on his behalf.|她代替他領獎。\n\
behave|He behaves like a child.|他的舉止像小孩。|Behave yourself at the party.|在派對上要守規矩。\n\
behavior|His behavior toward his parents is polite.|他對父母的態度很有禮貌。|The teacher praised the students for their good behavior.|老師稱讚學生表現良好。\n\
behavioral|The child has behavioral problems.|那孩子有行為問題。\n\
behind|She fell behind in her studies.|她課業落後。|The train is behind schedule.|火車誤點了。\n\
behold|The sunset was a sight to behold.|那日落真是奇觀。\n\
being|Human beings need love.|人類需要愛。\n\
belief|She has a strong belief in God.|她虔誠地信神。|It is a common belief that carrots improve eyesight.|一般人相信紅蘿蔔能改善視力。\n\
believe|Do you believe in ghosts?|你相信有鬼嗎？|I believe that he is honest.|我相信他很誠實。\n\
believer|I am a firm believer in hard work.|我堅信努力的價值。\n\
bell|The name rings a bell.|這名字聽起來很耳熟。\n\
belly|He has a beer belly.|他有啤酒肚。\n\
belong|This book belongs to me.|這本書是我的。|She felt that she didn't belong there.|她覺得自己不屬於那裡。\n\
belonging|A team gives you a sense of belonging.|團隊給你歸屬感。\n\
belongings|Take all your personal belongings with you.|請帶走所有個人物品。\n\
beloved|She lost her beloved dog.|她失去了心愛的狗。\n\
below|The temperature fell below zero.|氣溫降到零下。\n\
belt|Please fasten your seat belt.|請繫好安全帶。\n\
bench|An old man sat on a park bench.|一位老人坐在公園長椅上。\n\
bend|Bend your knees when you lift it.|搬起時要彎膝蓋。\n\
beneath|The boat sank beneath the waves.|船沉到浪底下。\n\
beneficial|Walking is beneficial to your health.|走路有益健康。|The agreement is beneficial for both sides.|這項協議對雙方都有利。\n\
benefit|Everyone can benefit from regular exercise.|每個人都能從規律運動中受益。|The new park will be of great benefit to the community.|新公園對社區會有很大的好處。\n\
berry|Bears eat berries and fish.|熊吃莓果和魚。\n\
beside|She sat beside her mother.|她坐在媽媽旁邊。\n\
besides|Besides English, she also speaks French.|除了英文，她還會說法文。|Besides working, he takes care of his parents.|除了工作，他還照顧父母。\n\
besiege|The actor was besieged by fans.|那演員被影迷包圍。\n\
best|I will do my best to help you.|我會盡力幫你。\n\
bestseller|Her first book became a bestseller.|她的第一本書成了暢銷書。\n\
bet|I bet you will like it.|我打賭你會喜歡。\n\
betray|He betrayed his best friend.|他背叛了最好的朋友。\n\
better|You had better see a doctor.|你最好去看醫生。\n\
between|What is the difference between the two words?|這兩個字有什麼差別？\n\
beverage|They serve hot beverages.|他們供應熱飲。\n\
beware|Beware of the dog.|小心惡犬。\n\
bewilder|I was bewildered by the map.|我被地圖弄糊塗了。\n\
beyond|The problem is beyond my ability.|這個問題超出我的能力。|The village lies beyond the hills.|村莊在山的另一邊。\n\
bias|The judge showed no bias.|法官沒有偏見。\n\
biblical|It is a biblical story.|這是聖經故事。\n\
bicycle|He goes to school by bicycle.|他騎腳踏車上學。\n\
bid|They made a bid for the house.|他們出價買這房子。\n\
big|It was a big mistake.|那是個大錯。\n\
bike|She rides her bike to work.|她騎腳踏車上班。\n\
bikini|She bought a new bikini.|她買了新比基尼。\n\
bilateral|They signed a bilateral agreement.|他們簽訂雙邊協議。\n\
bilingual|She is bilingual in English and Chinese.|她會說中英雙語。\n\
bill|We paid the electricity bill.|我們付了電費。|Can I have the bill, please?|麻煩結帳。\n\
billion|The company is worth two billion dollars.|這公司值二十億美元。\n\
billionaire|He became a billionaire at thirty.|他三十歲成為億萬富翁。\n\
bin|Put the bottles in the recycling bin.|把瓶子放進回收桶。\n\
bind|The contract binds both parties.|合約約束雙方。\n\
biodegradable|The bags are biodegradable.|這些袋子可生物分解。\n\
biography|I read a biography of Einstein.|我讀了愛因斯坦的傳記。\n\
biological|He met his biological father.|他見到他的生父。\n\
biologist|She is a marine biologist.|她是海洋生物學家。\n\
biology|He majors in biology.|他主修生物學。\n\
bird|The early bird catches the worm.|早起的鳥兒有蟲吃。\n\
birth|She gave birth to a baby girl.|她生了一個女嬰。|He was blind from birth.|他天生失明。\n\
birthday|We had a party on her birthday.|我們在她生日那天辦派對。\n\
biscuit|Would you like a biscuit with your tea?|喝茶要配塊餅乾嗎？\n\
bishop|The bishop led the prayer.|主教帶領禱告。\n\
bison|A herd of bison crossed the plain.|一群野牛越過平原。\n\
bit|The room is a bit cold.|房間有點冷。|Do your homework bit by bit.|一點一點做作業。\n\
bite|The dog bit the mailman.|狗咬了郵差。\n\
bitter|The medicine tastes bitter.|這藥嚐起來很苦。\n\
bitterly|It was bitterly cold last night.|昨晚酷寒。\n\
bitterness|She spoke without bitterness.|她說話不帶怨恨。\n\
bizarre|He told me a bizarre story.|他跟我講了怪異的故事。\n\
black|She was dressed in black.|她穿著一身黑。\n\
blackboard|The teacher wrote the answer on the blackboard.|老師把答案寫在黑板上。\n\
blackout|The storm caused a blackout.|暴風雨造成停電。\n\
blade|The knife has a sharp blade.|這刀子刀刃很利。\n\
blame|Don't blame me for your mistake.|不要把你的錯怪到我頭上。|The driver was to blame for the accident.|這場意外是駕駛的錯。\n\
bland|The soup tastes bland.|這湯沒什麼味道。\n\
blank|Fill in the blanks.|請填空。\n\
blanket|A blanket of snow covered the ground.|地上覆蓋著一層白雪。\n\
blare|Music blared from the speakers.|喇叭傳出震耳的音樂。\n\
blast|The blast broke all the windows.|爆炸震碎所有窗戶。\n\
blaster|He played with a toy blaster.|他玩玩具爆能槍。\n\
blaze|The fire blazed all night.|大火燒了整晚。\n\
bleach|She bleached her hair.|她漂了頭髮。\n\
bleak|The future looks bleak.|前景黯淡。\n\
bleed|His nose is bleeding.|他在流鼻血。\n\
blend|The building blends into the surroundings.|這棟建築融入周圍環境。|Blend the butter with the sugar.|把奶油和糖混合。\n\
bless|God bless you.|願上帝保佑你。\n\
blessing|Good health is a blessing.|健康是福氣。|They got married with their parents' blessing.|他們在父母祝福下結婚。\n\
blind|He is blind in one eye.|他一眼失明。|Love is blind.|愛情是盲目的。\n\
blindfold|The players were blindfolded.|玩家被矇住眼睛。\n\
blindness|The disease can cause blindness.|這疾病可能造成失明。\n\
blink|She blinked in the bright light.|她在強光下眨眼。\n\
blizzard|The road was closed by a blizzard.|道路因暴風雪封閉。\n\
block|A fallen tree blocked the road.|倒下的樹擋住了路。\n\
blockage|There is a blockage in the pipe.|水管堵住了。\n\
blog|She writes a travel blog.|她寫旅遊部落格。\n\
blogger|She is a popular food blogger.|她是受歡迎的美食部落客。\n\
blond|She has long blond hair.|她有金色長髮。\n\
blood|He gave blood last week.|他上週捐血。\n\
bloodshed|They wanted to avoid bloodshed.|他們想避免流血衝突。\n\
bloodstream|The drug quickly enters the bloodstream.|藥很快進入血液。\n\
bloody|He got a bloody nose in the fight.|他打架打到流鼻血。\n\
bloom|The cherry trees are in full bloom.|櫻花盛開。\n\
blossom|The cherry trees are in blossom.|櫻花正盛開。\n\
blot|The ink left a blot on the paper.|墨水在紙上留下汙點。\n\
blouse|She wore a silk blouse.|她穿著絲質上衣。\n\
blow|The wind blew my hat off.|風把我的帽子吹走。\n\
blue|He called me out of the blue.|他突然打電話給我。\n\
blueprint|This is a blueprint for the future.|這是未來的藍圖。\n\
bluff|He is only bluffing.|他只是在虛張聲勢。\n\
blunder|He made a terrible blunder.|他犯了大錯。\n\
blunt|To be blunt, it's a bad idea.|老實說，這是個爛主意。\n\
blur|Tears blurred her vision.|淚水模糊了她的視線。\n\
blurry|The photo is blurry.|這照片很模糊。\n\
blurt|She blurted out the secret.|她脫口說出祕密。\n\
blush|She blushed with shame.|她羞愧得臉紅。\n\
board|All passengers are on board the ship.|所有乘客都已上船。|He is a member of the school board.|他是校董會成員。\n\
boast|He is always boasting about his car.|他老是吹噓他的車。\n\
boat|We are all in the same boat.|我們處境相同。\n\
bodily|He suffered bodily harm.|他身體受傷。\n\
body|Exercise is good for your body.|運動對身體好。\n\
bodyguard|The star has two bodyguards.|那明星有兩名保鑣。\n\
boil|Boil the eggs for ten minutes.|把蛋煮十分鐘。\n\
boiled|I had a boiled egg for breakfast.|我早餐吃水煮蛋。\n\
bold|It was a bold decision.|那是大膽的決定。\n\
boldly|She boldly spoke her mind.|她大膽說出想法。\n\
bolt|The news came as a bolt from the blue.|這消息如晴天霹靂。\n\
bomb|A bomb exploded in the city.|一顆炸彈在城裡爆炸。\n\
bomber|The bomber was caught by the police.|炸彈客被警方逮捕。\n\
bond|There is a strong bond between the mother and her baby.|母親和寶寶之間有強烈的連結。|Playing sports is a good way to bond with friends.|運動是和朋友培養感情的好方法。\n\
bone|Milk is good for your bones.|牛奶對骨骼有益。\n\
bonfire|We sat around the bonfire.|我們圍坐在營火旁。\n\
bonus|He got a year-end bonus.|他領到年終獎金。\n\
book|I'd like to book a table for two.|我想訂兩人的位子。\n\
bookcase|The bookcase is full of novels.|書櫃裡擺滿小說。\n\
booklet|Read the instruction booklet first.|先看使用說明書。\n\
bookmark|I bookmarked the website.|我把網站加入書籤。\n\
bookseller|He is a bookseller in London.|他是倫敦的書商。\n\
bookshelf|Put the book back on the bookshelf.|把書放回書架。\n\
bookshop|He runs a small bookshop.|他經營小書店。\n\
bookstore|He works part-time in a bookstore.|他在書店打工。\n\
boom|The country enjoyed an economic boom.|這國家經歷經濟繁榮。\n\
boost|A good breakfast gives you a boost in energy.|好的早餐讓你更有活力。|Praise can boost a child's confidence.|稱讚能提升孩子的自信。\n\
boot|He bought a pair of hiking boots.|他買了一雙登山靴。\n\
booth|He bought tickets at the booth.|他在售票亭買票。\n\
border|The river forms the border between the two countries.|這條河形成兩國的邊界。|They crossed the border into France.|他們越過邊境進入法國。\n\
borderline|He is on the borderline between pass and fail.|他在及格邊緣。\n\
bore|His long speech bored everyone.|他冗長的演講讓大家無聊。\n\
bored|I'm bored with this game.|我對這遊戲感到無聊。\n\
boredom|He ate out of boredom.|他因無聊而吃東西。\n\
boring|The lecture was long and boring.|演講又長又無聊。\n\
born|I was born in Taipei.|我出生於臺北。\n\
borrow|May I borrow a pen from you?|我可以跟你借支筆嗎？\n\
bosom|She is my bosom friend.|她是我的知心好友。\n\
boss|Stop bossing me around!|別再使喚我了！\n\
bossy|Don't be so bossy.|別那麼愛指使人。\n\
both|Both of my parents are teachers.|我爸媽都是老師。\n\
bother|Don't bother to cook tonight.|今晚不用麻煩煮飯了。|Does the noise bother you?|噪音會打擾你嗎？\n\
bottle|He drank a bottle of water.|他喝了一瓶水。\n\
bottom|The ship lies at the bottom of the sea.|那艘船躺在海底。\n\
boulder|A boulder blocked the road.|巨石擋住道路。\n\
boulevard|Trees line the boulevard.|林蔭大道兩旁種滿樹。\n\
bounce|The ball bounced off the wall.|球從牆上彈開。\n\
bound|The train is bound for Taipei.|這火車開往臺北。\n\
boundary|The river forms the boundary.|這條河形成邊界。\n\
bounty|They offered a bounty for the thief.|他們懸賞捉拿小偷。\n\
bouquet|He gave her a bouquet of roses.|他送她一束玫瑰。\n\
boutique|She runs a small boutique.|她經營小精品店。\n\
bow|The actors bowed to the audience.|演員向觀眾鞠躬。\n\
bowl|He ate two bowls of rice.|他吃了兩碗飯。\n\
bowling|Let's go bowling tonight.|今晚去打保齡球吧。\n\
box|There is a box of chocolates on the table.|桌上有一盒巧克力。\n\
boxer|Ali was a famous boxer.|阿里是著名拳擊手。\n\
boxing|He won the boxing match.|他贏了拳擊賽。\n\
boy|The boy is afraid of dogs.|那男孩怕狗。\n\
boycott|They boycotted the product.|他們抵制那產品。\n\
boyfriend|Her boyfriend lives abroad.|她男友住國外。\n\
brace|She braced herself for bad news.|她做好聽壞消息的準備。\n\
bracelet|He gave her a silver bracelet.|他送她一條銀手鍊。\n\
brag|He always brags about his money.|他老是炫耀他的錢。\n\
brain|The brain controls the body.|大腦控制身體。\n\
brainchild|The museum is the brainchild of an artist.|這博物館是一位藝術家的構想。\n\
brake|He hit the brakes suddenly.|他突然踩煞車。\n\
branch|The bank has branches in many cities.|這家銀行在許多城市有分行。|The road branches off to the left.|道路向左分岔。\n\
brand|What brand of shoes do you wear?|你穿什麼牌子的鞋？\n\
brass|The trumpet is a brass instrument.|小號是銅管樂器。\n\
brave|It was brave of you to speak up.|你敢說出來真勇敢。\n\
bravely|The soldiers fought bravely.|士兵勇敢作戰。\n\
bravery|The soldier was praised for his bravery.|士兵因勇敢受表揚。\n\
breach|He was sued for breach of contract.|他因違約被告。\n\
bread|I had a slice of bread for breakfast.|我早餐吃了一片麵包。\n\
breadth|The river is 50 meters in breadth.|這條河寬五十公尺。\n\
break|The car broke down on the way.|車子在路上拋錨。|A fire broke out last night.|昨晚發生火災。\n\
breakable|Pack the breakable items carefully.|小心打包易碎物品。\n\
breakdown|She had a nervous breakdown.|她精神崩潰了。\n\
breakfast|Don't skip breakfast.|別不吃早餐。\n\
breakthrough|Scientists made a breakthrough in cancer research.|科學家在癌症研究上有了突破。|The new drug is a major breakthrough.|這種新藥是重大突破。\n\
breakup|She cried after the breakup.|分手後她哭了。\n\
breast|Breast cancer can be treated if found early.|乳癌及早發現可以治療。\n\
breastfeed|She breastfeeds her baby.|她餵寶寶母乳。\n\
breath|She took a deep breath before going on stage.|她上台前深呼吸。|I was out of breath after running.|我跑完步後喘不過氣。\n\
breathe|Breathe in slowly through your nose.|慢慢用鼻子吸氣。|It was hard to breathe in the smoky room.|在煙霧瀰漫的房間裡很難呼吸。\n\
breathtaking|The view was breathtaking.|景色令人屏息。\n\
breed|This breed of dog is friendly.|這品種的狗很友善。\n\
breeder|She bought the puppy from a breeder.|她向飼育者買小狗。\n\
breeze|A cool breeze blew from the sea.|海上吹來涼風。\n\
brevity|His speech was praised for its brevity.|他的演說因簡潔受讚賞。\n\
brew|He brewed a pot of coffee.|他煮了一壺咖啡。\n\
bribe|He tried to bribe the police.|他試圖賄賂警察。\n\
bribery|He was charged with bribery.|他被控賄賂。\n\
brick|Our plan hit a brick wall.|我們的計畫碰壁了。\n\
bride|The bride wore a white dress.|新娘穿著白色禮服。\n\
bridge|They built a bridge over the river.|他們在河上建橋。\n\
brief|He made a brief visit to Japan.|他短暫造訪日本。\n\
briefcase|He left his briefcase on the train.|他把公事包忘在火車上。\n\
briefly|Please briefly describe your idea.|請簡述你的想法。\n\
bright|She has a bright future.|她前途光明。\n\
brighten|Flowers brighten up the room.|花讓房間明亮起來。\n\
brightly|The sun is shining brightly.|陽光燦爛。\n\
brilliant|She is brilliant at math.|她數學超強。|What a brilliant idea!|真是好主意！\n\
bring|The song brings back memories.|這首歌喚起回憶。|Bring your umbrella with you.|隨身帶傘。\n\
brink|The species is on the brink of extinction.|這物種瀕臨滅絕。\n\
brisk|I take a brisk walk every morning.|我每天早上快走。\n\
broad|He has broad shoulders.|他肩膀寬闊。\n\
broadband|The hotel offers free broadband.|飯店提供免費寬頻。\n\
broadcast|The game was broadcast live on TV.|比賽在電視上現場直播。|The station broadcasts news 24 hours a day.|這個電台全天候播報新聞。\n\
broaden|Reading broadens your mind.|閱讀開拓心胸。\n\
broadly|Broadly speaking, I agree with you.|大致來說我同意你。\n\
brochure|I picked up a travel brochure.|我拿了一本旅遊手冊。\n\
broil|Broil the fish for ten minutes.|把魚烤十分鐘。\n\
broke|I'm broke until payday.|發薪日前我身無分文。\n\
broker|He works as an insurance broker.|他是保險經紀人。\n\
bronze|She won a bronze medal.|她贏得銅牌。\n\
brood|Don't brood over your mistakes.|別為錯誤耿耿於懷。\n\
brook|A small brook runs through the village.|一條小溪流過村莊。\n\
broom|She swept the yard with a broom.|她用掃帚掃院子。\n\
broth|Too many cooks spoil the broth.|人多反而壞事。\n\
brother|My elder brother is in college.|我哥哥在念大學。\n\
brotherhood|They share a strong sense of brotherhood.|他們有深厚的兄弟情誼。\n\
brow|He wiped the sweat from his brow.|他擦去額頭的汗。\n\
brown|She has long brown hair.|她有一頭棕色長髮。\n\
browse|I browsed through a magazine.|我隨意翻閱雜誌。\n\
bruise|He had bruises on his legs.|他腿上有瘀青。\n\
brunch|We had brunch at a cafe.|我們在咖啡館吃早午餐。\n\
brush|Brush your teeth before bed.|睡前刷牙。\n\
brutal|It was a brutal attack.|那是殘忍的攻擊。\n\
brutality|The film shows the brutality of war.|這電影呈現戰爭的殘酷。\n\
bubble|The kids love blowing bubbles.|孩子們愛吹泡泡。\n\
buck|Don't pass the buck to me.|別把責任推給我。\n\
bucket|Skydiving is on my bucket list.|跳傘在我的人生願望清單上。\n\
buckle|Buckle up before we leave.|出發前繫好安全帶。\n\
bud|We should nip the problem in the bud.|我們應該防患於未然。\n\
budget|We are on a tight budget this month.|我們這個月預算很緊。|The school set a budget for the trip.|學校為這趟旅行訂了預算。\n\
buffalo|The farmer used a buffalo to plow the field.|農夫用水牛耕田。\n\
buffet|The hotel offers a breakfast buffet.|這家飯店提供自助早餐。\n\
bug|The engineers fixed the bug quickly.|工程師很快修好了程式錯誤。\n\
build|They are building a house for him.|他們正在幫他蓋房子。|Exercise builds up your strength.|運動增強體力。\n\
builder|The builders finished the house.|建商完成房子。\n\
building|The building was built in 1920.|這棟建築建於 1920 年。\n\
bulb|The light bulb needs changing.|這燈泡該換了。\n\
bulge|His pockets bulged with coins.|他口袋鼓鼓地裝滿硬幣。\n\
bulk|We buy rice in bulk.|我們大量購買米。\n\
bulky|The package was too bulky to carry.|包裹太大不好搬。\n\
bull|He took the bull by the horns.|他勇敢面對困難。\n\
bullet|A bullet hit the wall.|子彈打中牆壁。\n\
bulletin|Check the bulletin board for details.|詳情請看布告欄。\n\
bully|He was bullied at school.|他在學校被霸凌。\n\
bump|I bumped into my teacher at the mall.|我在購物中心巧遇老師。\n\
bumpy|The road was bumpy.|路很顛簸。\n\
bun|I had a steamed bun for breakfast.|我早餐吃了一個包子。\n\
bunch|He gave her a bunch of flowers.|他送她一束花。\n\
bundle|Bundle up! It's cold outside.|穿暖和點！外面很冷。\n\
bunk|The children sleep in bunk beds.|孩子們睡上下舖。\n\
burden|I don't want to be a burden to you.|我不想成為你的負擔。\n\
bureau|The weather bureau issued a warning.|氣象局發布警報。\n\
bureaucracy|The bureaucracy slows everything down.|官僚體制拖慢一切。\n\
bureaucrat|The bureaucrats delayed our application.|官僚拖延了我們的申請。\n\
burger|He ordered a burger and fries.|他點了漢堡和薯條。\n\
burglar|The burglar broke in through the window.|竊賊從窗戶闖入。\n\
burial|The burial took place on Sunday.|葬禮在星期天舉行。\n\
burn|The house burned down last night.|那棟房子昨晚燒毀了。|I burned my hand on the stove.|我的手被爐子燙傷。\n\
burst|She burst into tears.|她突然大哭。|Everyone burst out laughing.|大家突然大笑。\n\
bury|The dog buried the bone in the garden.|狗把骨頭埋在花園裡。|She buried herself in her work.|她埋首於工作。\n\
bus|I missed the bus this morning.|我今天早上沒趕上公車。\n\
bush|Stop beating around the bush.|別再拐彎抹角了。\n\
business|He is in Japan on business.|他在日本出差。\n\
businesslike|She spoke in a businesslike way.|她說話公事公辦。\n\
businessman|He is a successful businessman.|他是成功的商人。\n\
busy|She is busy with her work.|她忙著工作。|He is busy preparing dinner.|他忙著準備晚餐。\n\
but|I had no choice but to wait.|我別無選擇只能等。\n\
butcher|She bought some beef at the butcher's.|她在肉店買了牛肉。\n\
butter|Spread some butter on the bread.|在麵包上塗些奶油。\n\
butterfly|I had butterflies in my stomach before the speech.|演講前我很緊張。\n\
button|Press the button to open the door.|按這個按鈕開門。\n\
buy|He bought a gift for his mother.|他買禮物給媽媽。|I bought it for 100 dollars.|我花一百元買的。\n\
buyer|He found a buyer for his car.|他幫車子找到買家。\n\
buzz|The room was buzzing with excitement.|房間裡充滿興奮的氣氛。\n\
by|Please finish the report by Friday.|請在星期五前完成報告。\n\
bypass|He had heart bypass surgery.|他做了心臟繞道手術。\n\
byproduct|Heat is a byproduct of the process.|熱是這過程的副產品。\n\
bystander|An innocent bystander was hurt.|一名無辜旁觀者受傷。\n\
cab|Let's take a cab to the station.|我們搭計程車去車站吧。\n\
cabbage|Cabbage is cheap this season.|高麗菜這一季很便宜。\n\
cabin|We stayed in a log cabin.|我們住在小木屋裡。\n\
cabinet|The cup is in the kitchen cabinet.|杯子在廚房櫃子裡。\n\
cable|We took a cable car up the mountain.|我們搭纜車上山。\n\
cactus|A cactus needs little water.|仙人掌需要的水很少。\n\
cafe|We chatted at a small cafe.|我們在一間小咖啡館聊天。\n\
cafeteria|We eat lunch in the school cafeteria.|我們在學校餐廳吃午餐。\n\
caffeine|Too much caffeine keeps you awake.|太多咖啡因讓你睡不著。\n\
cage|The lion was kept in a cage.|獅子被關在籠子裡。\n\
cake|The exam was a piece of cake.|這考試很簡單。\n\
calcium|Milk is rich in calcium.|牛奶富含鈣質。\n\
calculate|He calculated the cost of the trip.|他計算了旅行的費用。|Scientists calculate that the star is dying.|科學家推算那顆星正在死亡。\n\
calculation|By my calculation, it costs $500.|據我計算，要五百元。\n\
calculator|You may use a calculator in the exam.|考試可以用計算機。\n\
calendar|The festival follows the lunar calendar.|這個節日依照農曆。\n\
calf|The cow is feeding her calf.|母牛在餵小牛。\n\
call|She called on me yesterday.|她昨天來拜訪我。|They called off the game.|他們取消比賽。\n\
caller|The caller did not leave a name.|來電者沒留姓名。\n\
calligraphy|He practices calligraphy every day.|他每天練書法。\n\
calm|Stay calm in an emergency.|緊急時保持冷靜。\n\
calmly|She calmly answered the question.|她冷靜地回答。\n\
calorie|Running burns a lot of calories.|跑步燃燒很多熱量。\n\
camel|Camels can go days without water.|駱駝可以好幾天不喝水。\n\
camera|Smile at the camera.|對著鏡頭笑。\n\
camouflage|Its color provides natural camouflage.|牠的顏色是天然保護色。\n\
camp|We set up camp by the river.|我們在河邊紮營。\n\
campaign|They launched a campaign against smoking.|他們發起反菸運動。|She is campaigning for equal rights.|她正在為平等權利奔走。\n\
campfire|We sang around the campfire.|我們圍著營火唱歌。\n\
campground|The campground is near the lake.|露營區在湖邊。\n\
campus|He lives on campus.|他住校。\n\
can|I couldn't help laughing.|我忍不住笑了。\n\
canal|The Panama Canal links two oceans.|巴拿馬運河連接兩大洋。\n\
cancel|The flight was canceled.|班機取消了。\n\
cancer|He died of lung cancer.|他死於肺癌。\n\
candidate|There are five candidates for the job.|有五個人應徵這份工作。|The candidate gave a speech in the park.|候選人在公園發表演說。\n\
candle|She blew out the candles on her cake.|她吹熄蛋糕上的蠟燭。\n\
candy|The child ate a piece of candy.|孩子吃了一顆糖。\n\
cane|The old man walks with a cane.|老人拄著拐杖走路。\n\
canned|They live on canned food.|他們靠罐頭食品過活。\n\
cannon|They fired the cannon.|他們開砲。\n\
canoe|They paddled a canoe down the river.|他們划獨木舟順流而下。\n\
canopy|Many birds live in the forest canopy.|許多鳥住在樹冠層。\n\
canvas|She carries a canvas bag for shopping.|她帶帆布袋購物。\n\
canyon|The Grand Canyon attracts many tourists.|大峽谷吸引許多遊客。\n\
cap|He always wears a baseball cap.|他總是戴著棒球帽。\n\
capability|The task is beyond my capability.|這任務超出我的能力。\n\
capable|She is capable of solving the problem herself.|她有能力自己解決問題。|He is a capable leader.|他是個能幹的領導者。\n\
capacity|The hall has a seating capacity of 2,000.|這個大廳可坐兩千人。|She has a great capacity for learning languages.|她學語言的能力很強。\n\
cape|Superman wears a red cape.|超人穿著紅色披風。\n\
capital|London is the capital of England.|倫敦是英國首都。|Write your name in capital letters.|用大寫寫你的名字。\n\
capitalism|Under capitalism, businesses compete for profit.|在資本主義下，企業競逐利潤。\n\
capitalist|We live in a capitalist society.|我們生活在資本主義社會。\n\
capsule|Take two capsules a day.|一天服兩顆膠囊。\n\
captain|He is the captain of the team.|他是隊長。\n\
caption|The caption explains the picture.|說明文字解釋了圖片。\n\
captivate|Her voice captivated the audience.|她的聲音迷住觀眾。\n\
captive|The soldiers were held captive.|士兵們被俘虜。\n\
captivity|The panda was born in captivity.|這隻貓熊是圈養出生的。\n\
capture|The photo captured her smile perfectly.|照片完美捕捉了她的笑容。\n\
car|He goes to work by car.|他開車上班。\n\
caramel|I put caramel sauce on my ice cream.|我在冰淇淋上淋焦糖醬。\n\
carbohydrate|Rice is high in carbohydrates.|米飯碳水化合物含量高。\n\
carbon|We need to reduce carbon emissions.|我們需要減少碳排放。\n\
carcass|Lions were eating the carcass.|獅群正在吃屍體。\n\
card|She sent me a birthday card.|她寄生日卡給我。\n\
cardboard|He packed the books in a cardboard box.|他把書裝進紙箱。\n\
cardiac|He suffered cardiac arrest.|他心跳停止。\n\
cardinal|The cardinal rule is safety first.|基本原則是安全第一。\n\
care|She doesn't care about money.|她不在乎錢。|Take care of yourself.|照顧好自己。\n\
career|She decided to pursue a career in medicine.|她決定從事醫學方面的工作。|He began his career as a reporter.|他的職業生涯從記者開始。\n\
carefree|She had a carefree childhood.|她有無憂無慮的童年。\n\
careful|Be careful with the knife.|小心刀子。|Be careful not to fall.|小心別跌倒。\n\
carefully|Please listen carefully.|請仔細聽。\n\
caregiver|Caregivers also need rest.|照顧者也需要休息。\n\
careless|It was careless of him to lose the key.|他弄丟鑰匙真粗心。\n\
carelessness|The accident was caused by carelessness.|意外由粗心造成。\n\
caress|She caressed the baby's cheek.|她輕撫嬰兒的臉。\n\
caretaker|He is the caretaker of the building.|他是大樓管理員。\n\
cargo|The cargo ship sank in the storm.|貨船在暴風雨中沉沒。\n\
carnival|Thousands join the carnival every year.|每年數千人參加嘉年華。\n\
carpenter|The carpenter made a table.|木匠做了一張桌子。\n\
carpet|Stars walked down the red carpet.|明星走過紅毯。\n\
carriage|They rode in a horse-drawn carriage.|他們搭乘馬車。\n\
carrier|Mosquitoes are carriers of the disease.|蚊子是這疾病的傳播媒介。\n\
carrot|Rabbits love carrots.|兔子愛吃紅蘿蔔。\n\
carry|She carried out the plan alone.|她獨自執行計畫。|He carried on working.|他繼續工作。\n\
cart|You're putting the cart before the horse.|你本末倒置了。\n\
carton|I bought a carton of milk.|我買了一盒牛奶。\n\
cartoon|Mickey Mouse is a famous cartoon character.|米老鼠是有名的卡通人物。\n\
cartoonist|He is a famous cartoonist.|他是知名漫畫家。\n\
carve|He carved his name on the tree.|他在樹上刻名字。\n\
case|Take an umbrella in case it rains.|帶把傘以防下雨。\n\
cash|Can I pay in cash?|我可以付現嗎？|She cashed the check at the bank.|她在銀行兌現支票。\n\
cashier|Please pay the cashier.|請到收銀臺付款。\n\
casino|He lost a lot of money at the casino.|他在賭場輸了很多錢。\n\
cast|The moon cast a pale light.|月亮灑下淡淡的光。\n\
caste|India once had a strict caste system.|印度曾有嚴格的種姓制度。\n\
castle|The kids built a sand castle.|孩子們堆了一座沙堡。\n\
casual|You can wear casual clothes to the party.|你可以穿便服去派對。\n\
casually|You can dress casually.|你可以穿休閒服。\n\
casualty|There were no casualties in the fire.|火災沒有傷亡。\n\
cat|It is raining cats and dogs.|外面下著傾盆大雨。\n\
catalogue|You can order from the catalogue.|你可以從目錄訂購。\n\
catastrophe|The oil spill was a catastrophe.|漏油是一場大災難。\n\
catch|I ran to catch up with him.|我跑著追上他。|She caught a cold.|她感冒了。\n\
catchphrase|His catchphrase became popular.|他的口頭禪流行起來。\n\
catchy|The song has a catchy tune.|這首歌旋律琅琅上口。\n\
categorize|The books are categorized by topic.|書依主題分類。\n\
category|These books fall into three categories.|這些書分成三類。|She won the award in the category of best actress.|她得到最佳女演員獎。\n\
cater|The hotel caters to families.|這飯店迎合家庭客群。\n\
caterpillar|The caterpillar turned into a butterfly.|毛毛蟲變成蝴蝶。\n\
cathedral|The cathedral took a hundred years to build.|這座大教堂花了一百年建成。\n\
cattle|The cattle are eating grass.|牛群在吃草。\n\
causal|There is a causal link between smoking and cancer.|吸菸與癌症有因果關係。\n\
cause|What was the cause of the accident?|意外的原因是什麼？|The storm caused the roof to fall in.|暴風雨導致屋頂塌陷。\n\
caution|Drive with caution in the rain.|雨天小心駕駛。|The guide cautioned us against feeding the monkeys.|導遊告誡我們不要餵猴子。\n\
cautious|Be cautious about what you post online.|在網路上貼文要謹慎。\n\
cautiously|He opened the door cautiously.|他小心地開門。\n\
cave|Bats live in the cave.|洞穴裡住著蝙蝠。\n\
cavity|Brush your teeth to prevent cavities.|刷牙預防蛀牙。\n\
cd|I bought a new CD.|我買了一張新 CD。\n\
cease|The rain finally ceased.|雨終於停了。\n\
ceasefire|Both sides agreed to a ceasefire.|雙方同意停火。\n\
ceiling|A lamp hangs from the ceiling.|天花板上掛著一盞燈。\n\
celebrate|We celebrated her birthday with a cake.|我們用蛋糕慶祝她生日。\n\
celebration|We had a party in celebration of her birthday.|我們辦派對慶祝她的生日。|The New Year celebrations lasted all night.|新年慶祝活動持續整晚。\n\
celebrity|She became a celebrity overnight.|她一夕成為名人。\n\
celery|Celery is low in calories.|芹菜熱量很低。\n\
cell|The body is made up of cells.|身體由細胞組成。\n\
cellar|They keep wine in the cellar.|他們把酒放在地窖。\n\
cellphone|Please turn off your cellphone.|請關掉手機。\n\
cellular|Radiation can cause cellular damage.|輻射會造成細胞損傷。\n\
celsius|Water boils at 100 degrees Celsius.|水在攝氏一百度沸騰。\n\
cement|The visit cemented their friendship.|這次拜訪鞏固了他們的友誼。\n\
cemetery|He was buried in the local cemetery.|他葬在當地墓園。\n\
census|A census is taken every ten years.|每十年進行一次人口普查。\n\
cent|It costs fifty cents.|這要五十分錢。\n\
center|The hotel is in the center of the city.|飯店在市中心。\n\
centimeter|The line is ten centimeters long.|這條線長十公分。\n\
central|The park is central to the life of the city.|這座公園是城市生活的核心。|My office is in central Taipei.|我的辦公室在台北市中心。\n\
centralized|The company has a centralized system.|公司採集中管理制度。\n\
century|The church was built in the 18th century.|這教堂建於十八世紀。\n\
ceramic|She made a ceramic bowl.|她做了一個陶碗。\n\
cereal|She eats cereal for breakfast.|她早餐吃穀片。\n\
ceremonial|He wore ceremonial dress.|他穿著禮服。\n\
ceremony|The opening ceremony starts at eight.|開幕典禮八點開始。\n\
certain|I'm certain about the date.|我很確定日期。|She is certain to win.|她一定會贏。\n\
certainly|He will certainly win.|他一定會贏。\n\
certainty|I can't say with certainty.|我無法肯定地說。\n\
certificate|You need your birth certificate.|你需要出生證明。\n\
certification|You need certification to teach here.|在這裡教書需要證照。\n\
certify|The doctor certified that he was fit.|醫生證明他健康。\n\
chain|He works for a chain of restaurants.|他在連鎖餐廳工作。\n\
chair|She will chair the meeting.|她會主持會議。\n\
chairperson|She was elected chairperson of the committee.|她被選為委員會主席。\n\
chalk|Hand me a piece of chalk.|遞一支粉筆給我。\n\
challenge|Learning a new language is a challenge.|學新語言是一項挑戰。|He challenged me to a game of chess.|他向我挑戰下棋。\n\
challenging|Teaching is a challenging job.|教書是有挑戰的工作。\n\
chamber|They discovered a hidden chamber in the pyramid.|他們在金字塔中發現隱藏的墓室。\n\
champagne|They opened a bottle of champagne.|他們開了一瓶香檳。\n\
champion|He is the world champion.|他是世界冠軍。\n\
championship|They won the national championship.|他們贏得全國冠軍。\n\
chance|There is a chance of snow tomorrow.|明天可能下雪。|We met by chance.|我們偶然相遇。\n\
change|The leaves change from green to red.|葉子由綠變紅。|He changed his mind about the trip.|他對旅行改變主意。\n\
changeable|The weather here is very changeable.|這裡的天氣很多變。\n\
channel|Please change the channel.|請轉臺。\n\
chant|The crowd chanted his name.|群眾高喊他的名字。\n\
chaos|The city was in chaos.|城市陷入混亂。\n\
chapel|They got married in a small chapel.|他們在小教堂結婚。\n\
chapter|Read chapter five for homework.|回家讀第五章。\n\
character|Hard work builds character.|努力能培養品格。|The main character of the story is a cat.|故事的主角是一隻貓。\n\
characteristic|Curiosity is characteristic of young children.|好奇是小孩的特徵。|What are the main characteristics of a good leader?|好的領導者有哪些主要特質？\n\
characterize|The disease is characterized by a high fever.|這種病的特徵是發高燒。|He was characterized as a brave leader.|他被描述為勇敢的領袖。\n\
charcoal|They cooked the meat over charcoal.|他們用木炭烤肉。\n\
charge|She is in charge of the kitchen.|她負責廚房。|They charged me 500 dollars for the repair.|他們修理收我五百元。\n\
charitable|She works for a charitable organization.|她在慈善機構工作。\n\
charity|They gave the clothes to charity.|他們把衣服捐給慈善機構。|The singer held a concert for charity.|那位歌手舉辦慈善演唱會。\n\
charm|The old town has its own charm.|這老鎮有它獨特的魅力。\n\
charming|She has a charming smile.|她有迷人的笑容。\n\
chart|The song topped the charts.|這首歌登上排行榜冠軍。\n\
chase|The dog chased after the cat.|狗追著貓跑。\n\
chat|I had a chat with my neighbor.|我和鄰居聊天。\n\
chatter|The girls chattered about the party.|女孩們吱吱喳喳談著派對。\n\
cheap|The shop sells cheap clothes.|這家店賣便宜的衣服。\n\
cheaply|You can eat cheaply here.|這裡可以吃得很便宜。\n\
cheat|He was caught cheating on the exam.|他考試作弊被抓。\n\
check|Please check in at the front desk.|請在櫃台報到。|Check your answers for mistakes.|檢查答案有沒有錯。\n\
check-in|The check-in counter opens at six.|報到櫃檯六點開。\n\
check-out|Check-out time is eleven.|退房時間是十一點。\n\
checklist|Make a checklist before the trip.|旅行前列檢查清單。\n\
checkup|You should have a yearly checkup.|你應該每年健檢。\n\
cheek|She kissed him on the cheek.|她親他臉頰。\n\
cheer|The crowd cheered for the team.|群眾為隊伍歡呼。\n\
cheerful|She is always cheerful.|她總是很開朗。\n\
cheerfully|She greeted us cheerfully.|她愉快地跟我們打招呼。\n\
cheerleader|She is a cheerleader at school.|她是學校啦啦隊員。\n\
cheers|Cheers! Here's to your health!|乾杯！祝你健康！\n\
cheese|Mice are said to love cheese.|據說老鼠愛吃起司。\n\
chef|The chef recommended the fish.|主廚推薦魚。\n\
chemical|The factory uses dangerous chemicals.|這工廠使用危險化學品。\n\
chemist|Marie Curie was a famous chemist.|居禮夫人是著名的化學家。\n\
chemistry|There is great chemistry between the two actors.|兩位演員之間很有火花。\n\
cherish|I cherish our friendship.|我珍惜我們的友誼。\n\
cherry|Tourists come to see the cherry blossoms.|遊客來賞櫻花。\n\
chess|My grandpa taught me to play chess.|爺爺教我下棋。\n\
chest|He went to the hospital with chest pain.|他因胸痛去醫院。\n\
chestnut|They sell roasted chestnuts on the street.|他們在街上賣烤栗子。\n\
chew|Chew your food well.|食物要細嚼。\n\
chick|The hen has six chicks.|母雞有六隻小雞。\n\
chicken|He chickened out at the last minute.|他在最後一刻退縮了。\n\
chief|Smoking is the chief cause of lung cancer.|抽菸是肺癌的主因。\n\
chiefly|The dish consists chiefly of rice.|這道菜主要是米飯。\n\
child|She is an only child.|她是獨生女。\n\
childbirth|She took a class on childbirth.|她上了分娩課程。\n\
childcare|Childcare is expensive.|托育費用很貴。\n\
childhood|She had a happy childhood.|她有快樂的童年。\n\
childish|Don't be so childish.|別這麼幼稚。\n\
childlike|She has a childlike curiosity.|她有孩童般的好奇心。\n\
chili|Add some chili sauce if you like it spicy.|喜歡辣就加點辣椒醬。\n\
chill|Chill the juice before serving.|果汁喝之前先冰鎮。\n\
chilly|It is chilly this morning.|今天早上很冷。\n\
chimney|Smoke rose from the chimney.|煙從煙囪升起。\n\
chimpanzee|Jane Goodall studied chimpanzees.|珍古德研究黑猩猩。\n\
chin|He rested his chin on his hand.|他用手托著下巴。\n\
china|She served tea in her best china.|她用最好的瓷器奉茶。\n\
chip|We all chipped in to buy her a gift.|我們一起湊錢買禮物給她。\n\
chirp|Birds were chirping in the trees.|鳥兒在樹上啁啾。\n\
chisel|He carved the stone with a chisel.|他用鑿子刻石頭。\n\
chocolate|He gave her a box of chocolates.|他送她一盒巧克力。\n\
choice|You made the right choice.|你做了對的選擇。\n\
choir|She sings in the school choir.|她在學校合唱團唱歌。\n\
choke|He choked on a fish bone.|他被魚刺噎到。\n\
cholesterol|Eggs contain cholesterol.|蛋含有膽固醇。\n\
choose|I chose this book from the list.|我從清單選了這本書。|She chose to stay.|她選擇留下。\n\
chop|Chop the onions into small pieces.|把洋蔥切成小塊。\n\
chopstick|Can you use chopsticks?|你會用筷子嗎？\n\
chord|His speech struck a chord with young people.|他的演說引起年輕人共鳴。\n\
chore|Washing dishes is my daily chore.|洗碗是我每天的家事。\n\
chorus|\"Good morning,\" they said in chorus.|他們齊聲說：「早安」。\n\
christmas|What did you get for Christmas?|你聖誕節收到什麼？\n\
chronic|He suffers from chronic back pain.|他有慢性背痛。\n\
chronically|She cares for the chronically ill.|她照顧慢性病患。\n\
chronological|Put the events in chronological order.|把事件按時間順序排列。\n\
chubby|The baby has chubby cheeks.|寶寶臉頰胖嘟嘟。\n\
chunk|Rent takes a large chunk of my salary.|房租佔我薪水一大部分。\n\
church|They go to church every Sunday.|他們每週日上教堂。\n\
churn|The factory churns out cheap toys.|這工廠大量生產便宜玩具。\n\
cigar|He was smoking a cigar.|他正在抽雪茄。\n\
cigarette|He smoked a cigarette.|他抽了一根菸。\n\
cinema|What's on at the cinema?|電影院在演什麼？\n\
cinnamon|I love cinnamon rolls.|我愛肉桂捲。\n\
circle|The children sat in a circle.|孩子們圍成一圈坐。\n\
circuit|A short circuit caused the fire.|短路引起火災。\n\
circular|Rub it in a circular motion.|以畫圓的方式擦。\n\
circulate|Blood circulates through the body.|血液在體內循環。\n\
circulation|Exercise improves blood circulation.|運動能促進血液循環。|The old coins are no longer in circulation.|那些舊硬幣已不再流通。\n\
circumstance|Under no circumstances should you open the door.|任何情況下你都不該開門。|The rules may change depending on the circumstances.|規則可能視情況改變。\n\
circus|Animals are no longer used in many circuses.|許多馬戲團已不再使用動物。\n\
cite|She cited several examples.|她舉了幾個例子。\n\
citizen|She became a citizen of Canada last year.|她去年成為加拿大公民。|The program helps senior citizens learn to use smartphones.|這個計畫幫助長者學用智慧型手機。\n\
citizenship|She applied for US citizenship.|她申請美國公民身分。\n\
city|She lives in a big city.|她住在大城市。\n\
civic|Voting is a civic duty.|投票是公民義務。\n\
civil|The country is in a civil war.|這國家正在內戰。\n\
civilian|Many civilians were killed in the war.|許多平民在戰爭中喪生。\n\
civilization|Egypt has an ancient civilization.|埃及有古老的文明。\n\
civilize|Education helps civilize society.|教育使社會文明。\n\
civilized|We live in a civilized society.|我們生活在文明社會。\n\
claim|He claims to be a doctor.|他自稱是醫生。|She claimed that the bag was hers.|她聲稱包包是她的。\n\
clam|He clammed up when I asked.|我一問他就閉口不談。\n\
clan|The whole clan gathered for the wedding.|全族為婚禮聚集。\n\
clap|Everyone clapped for the winner.|大家為優勝者鼓掌。\n\
clarify|Could you clarify your point?|你可以說清楚你的論點嗎？\n\
clarity|She explained it with clarity.|她清楚地解釋。\n\
clash|The two groups clashed in the street.|兩群人在街上衝突。\n\
clasp|She clasped her hands together.|她雙手緊握。\n\
class|Don't talk in class.|上課別講話。\n\
classic|This is a classic example of kindness.|這是善良的典型例子。\n\
classical|I enjoy classical music.|我喜歡古典音樂。\n\
classification|The classification of plants is complex.|植物分類很複雜。\n\
classify|The books are classified by subject.|書依主題分類。\n\
classmate|He gets along with his classmates.|他和同學處得很好。\n\
classroom|No food is allowed in the classroom.|教室裡禁止飲食。\n\
clause|Read every clause of the contract.|讀合約的每一條款。\n\
claw|The cat clawed at the door.|貓抓著門。\n\
clay|The pot is made of clay.|這鍋子是陶土做的。\n\
clean|Please clean your room.|請打掃你的房間。\n\
cleaner|Take the suit to the dry cleaner's.|把西裝拿去乾洗店。\n\
cleaning|We do the cleaning on Sundays.|我們週日打掃。\n\
cleanliness|The hotel is known for its cleanliness.|這飯店以乾淨聞名。\n\
cleanse|Cleanse your face before bed.|睡前清潔臉部。\n\
cleanup|Hundreds joined the beach cleanup.|數百人參加淨灘。\n\
clear|It is clear that he is angry.|他顯然在生氣。|Is that clear to everyone?|大家都清楚嗎？\n\
clearance|The shop is having a clearance sale.|那家店正在清倉拍賣。\n\
clearly|Please speak clearly.|請說清楚。\n\
clergyman|The clergyman visited the sick.|牧師探望病人。\n\
clerk|Ask the clerk for help.|請店員幫忙。\n\
clever|It was clever of you to notice that.|你能注意到真聰明。\n\
click|Click on the link to register.|點連結註冊。\n\
client|She met with a client.|她和客戶見面。\n\
cliff|He stood at the edge of the cliff.|他站在懸崖邊。\n\
climate|Climate change is a serious problem.|氣候變遷是嚴重的問題。\n\
climax|The story reached its climax.|故事達到高潮。\n\
climb|They climbed to the top of the hill.|他們爬到山頂。|She climbed into bed.|她爬上床。\n\
climber|The climber reached the top.|登山者抵達山頂。\n\
cling|The child clung to his mother.|孩子緊抱著媽媽。|He still clings to the hope that she will return.|他仍抱著她會回來的希望。\n\
clinic|He runs a dental clinic.|他開牙科診所。\n\
clinical|The drug is in clinical trials.|這藥在臨床試驗中。\n\
clip|He watched a video clip online.|他在網路上看短片。\n\
cloak|They escaped under the cloak of darkness.|他們趁黑夜逃走。\n\
clock|The hospital is open around the clock.|那家醫院二十四小時開放。\n\
clockwise|Turn the key clockwise.|順時針轉鑰匙。\n\
clockwork|Everything went like clockwork.|一切進行順利。\n\
clone|Scientists cloned a sheep in 1996.|科學家在 1996 年複製了一隻羊。\n\
cloning|Human cloning is against the law.|複製人是違法的。\n\
close|My house is close to the school.|我家離學校很近。|She is close to her sister.|她和姊姊很親。\n\
closely|The two languages are closely related.|這兩種語言關係密切。\n\
closeness|I value the closeness of my family.|我重視家人的親密。\n\
closet|Hang your coat in the closet.|把外套掛在衣櫃裡。\n\
closure|The closure of the factory cost 200 jobs.|工廠關閉使兩百人失業。\n\
clot|He had a blood clot in his leg.|他腿上有血塊。\n\
cloth|Wipe the table with a damp cloth.|用濕布擦桌子。\n\
clothe|He struggled to feed and clothe his family.|他努力供養家人吃穿。\n\
clothes|He changed his clothes after work.|他下班後換衣服。\n\
clothing|Bring some warm clothing.|帶些保暖衣物。\n\
cloud|Dark clouds covered the sky.|烏雲遮蔽天空。\n\
cloudy|It will be cloudy tomorrow.|明天會是陰天。\n\
clove|Add two cloves of garlic.|加兩瓣大蒜。\n\
clown|He is the class clown.|他是班上的開心果。\n\
club|She joined the drama club.|她加入了戲劇社。\n\
clue|The police found a clue to the crime.|警方找到了破案線索。|I don't have a clue where he is.|我完全不知道他在哪。\n\
clumsily|He danced clumsily.|他笨拙地跳舞。\n\
clumsy|He is clumsy with his hands.|他手很笨拙。\n\
cluster|A cluster of houses stood by the river.|一群房子坐落河邊。\n\
clutch|She clutched her bag tightly.|她緊抓包包。\n\
clutter|His desk is cluttered with papers.|他桌上堆滿紙張。\n\
co-exist|Old and new co-exist in the city.|這城市新舊共存。\n\
co-founder|He is the co-founder of the company.|他是公司共同創辦人。\n\
co-operation|Thank you for your co-operation.|謝謝你的配合。\n\
co-worker|He gets along with his co-workers.|他和同事處得好。\n\
coach|He coaches the school basketball team.|他指導學校籃球隊。\n\
coal|Burning coal pollutes the air.|燒煤會汙染空氣。\n\
coalition|The two parties formed a coalition.|兩黨組成聯盟。\n\
coarse|The cloth feels coarse.|這布摸起來很粗。\n\
coast|The town is on the east coast.|這城鎮在東海岸。\n\
coastal|They live in a coastal town.|他們住在海濱小鎮。\n\
coastline|The coastline is changing because of erosion.|海岸線因侵蝕而改變。\n\
coat|Put on your coat before you go out.|出門前穿上外套。\n\
cocaine|He was arrested for selling cocaine.|他因販賣古柯鹼被捕。\n\
cock|He told me a cock-and-bull story.|他跟我講了一個無稽的故事。\n\
cockpit|The pilot is in the cockpit.|機師在駕駛艙。\n\
cockroach|She screamed when she saw a cockroach.|她看到蟑螂時尖叫。\n\
cocktail|They met at a cocktail party.|他們在雞尾酒會認識。\n\
cocoa|Chocolate is made from cocoa beans.|巧克力由可可豆製成。\n\
coconut|Coconut milk is used in Thai food.|泰國菜會用椰奶。\n\
code|The school has a strict dress code.|學校有嚴格的服裝規定。\n\
coexist|People and animals can coexist.|人與動物可以共存。\n\
coffee|Would you like a cup of coffee?|要喝杯咖啡嗎？\n\
coffin|The coffin was lowered into the ground.|棺木被放入地下。\n\
cognition|Sleep affects memory and cognition.|睡眠影響記憶與認知。\n\
cognitive|Sleep affects cognitive ability.|睡眠影響認知能力。\n\
coherent|He couldn't give a coherent answer.|他無法給出有條理的回答。\n\
coil|The snake coiled around the branch.|蛇盤繞在樹枝上。\n\
coin|Let's toss a coin to decide.|我們擲硬幣決定吧。\n\
coincide|Her visit coincided with the festival.|她的來訪正逢節慶。\n\
coincidence|We met by coincidence.|我們巧遇。\n\
coke|He drank a can of Coke.|他喝了一罐可樂。\n\
cold|I caught a cold yesterday.|我昨天感冒了。\n\
collaborate|They collaborated on a book.|他們合作寫書。\n\
collaboration|The song is a collaboration between two singers.|這首歌是兩位歌手合作的。\n\
collapse|The roof collapsed under the weight of the snow.|屋頂被雪的重量壓垮。|The runner collapsed from exhaustion.|跑者因筋疲力盡而倒下。\n\
collar|He is a white-collar worker.|他是白領上班族。\n\
colleague|She gets along well with her colleagues.|她和同事相處融洽。|A colleague of mine recommended this restaurant.|我一位同事推薦這家餐廳。\n\
collect|He collects stamps from all over the world.|他收集世界各地的郵票。|She collected money for charity.|她為慈善募款。\n\
collection|He has a large collection of old coins.|他收藏了很多古錢幣。|The museum's collection includes many famous paintings.|博物館的收藏包括許多名畫。\n\
collective|It was a collective decision.|這是集體決定。\n\
collectively|They are collectively known as the Great Lakes.|它們統稱為五大湖。\n\
collector|He is an art collector.|他是藝術收藏家。\n\
college|She studies biology in college.|她在大學念生物。\n\
collide|The car collided with a truck.|汽車與卡車相撞。\n\
collision|The collision injured five people.|這起碰撞造成五人受傷。\n\
colloquial|\"Gonna\" is a colloquial expression.|gonna 是口語用法。\n\
colonel|The colonel gave the order.|上校下達命令。\n\
colonial|The island was under colonial rule for fifty years.|這座島受殖民統治五十年。\n\
colonist|The colonists built a town.|殖民者建了城鎮。\n\
colonization|The island changed after colonization.|這島在殖民後改變了。\n\
colonize|The British colonized the island.|英國人殖民這座島。\n\
colony|India was a British colony.|印度曾是英國殖民地。\n\
color|What color is your car?|你的車是什麼顏色？\n\
color-blind|My brother is color-blind.|我弟弟有色盲。\n\
colored|She drew with colored pencils.|她用色鉛筆畫畫。\n\
colorful|The market is colorful and lively.|市場五彩繽紛又熱鬧。\n\
coloring|The drink contains artificial coloring.|這飲料含人工色素。\n\
column|She writes a weekly column.|她每週寫專欄。\n\
columnist|She is a columnist for the paper.|她是該報的專欄作家。\n\
coma|He was in a coma for a week.|他昏迷一週。\n\
comb|Comb your hair before you go.|出門前梳一下頭髮。\n\
combat|We need to combat crime.|我們需要打擊犯罪。\n\
combatant|Combatants from both sides were killed.|雙方戰鬥人員都有傷亡。\n\
combination|Success is a combination of talent and hard work.|成功是才華與努力的結合。|The drug works well in combination with others.|這種藥和其他藥併用效果很好。\n\
combine|She combines work with pleasure.|她把工作和樂趣結合。|Hydrogen combines with oxygen to form water.|氫和氧結合形成水。\n\
come|I came across an old friend.|我偶然遇到老朋友。|Where do you come from?|你是哪裡人？\n\
comedian|The comedian made everyone laugh.|那位喜劇演員逗得大家大笑。\n\
comedy|I like romantic comedies.|我喜歡浪漫喜劇。\n\
comet|Halley's Comet appears every 76 years.|哈雷彗星每 76 年出現一次。\n\
comfort|She tried to comfort the crying child.|她試著安慰哭泣的孩子。|My friends were a great comfort to me.|我的朋友給我很大的安慰。\n\
comfortable|I feel comfortable with him.|和他在一起我很自在。|This chair is comfortable to sit in.|這張椅子坐起來舒服。\n\
comfortably|They live comfortably on his income.|他們靠他的收入過得寬裕。\n\
comforting|Her words were comforting.|她的話令人安慰。\n\
comic|He collects old comic books.|他收集舊漫畫書。\n\
coming|Good luck in the coming year!|祝你來年好運！\n\
comma|Put a comma after \"however.\"|however 後面要加逗號。\n\
command|She has a good command of Spanish.|她精通西班牙文。|The dog obeyed his command.|狗服從他的命令。\n\
commander|The commander ordered the troops to retreat.|指揮官下令部隊撤退。\n\
commemorate|The statue commemorates the war.|這雕像紀念戰爭。\n\
commencement|She gave the commencement speech.|她發表畢業典禮演說。\n\
commend|He was commended for his bravery.|他因勇敢受表揚。\n\
comment|He refused to comment on the news.|他拒絕對這則新聞發表評論。|She made a kind comment about my drawing.|她對我的畫說了好話。\n\
commentary|He gave a commentary on the game.|他實況評論比賽。\n\
commentator|He is a sports commentator on TV.|他是電視體育球評。\n\
commerce|He studied commerce in college.|他大學讀商業。\n\
commercial|The film was a commercial success.|這電影很賣座。\n\
commercially|The product is commercially available.|這產品市面上買得到。\n\
commission|He earns a commission on each sale.|他每筆銷售賺取佣金。\n\
commit|He committed a serious crime.|他犯了重罪。|She is committed to protecting animals.|她致力於保護動物。\n\
commitment|She has a strong commitment to her work.|她對工作非常投入。|Having a pet is a big commitment.|養寵物是很大的責任。\n\
committee|She is on the school committee.|她是學校委員會成員。\n\
commodity|Oil is a valuable commodity.|石油是珍貴的商品。\n\
common|The two boys have a lot in common.|這兩個男孩有很多共同點。|It is common for babies to cry.|嬰兒哭很常見。\n\
commonly|H2O is commonly known as water.|H2O 俗稱水。\n\
commonplace|Smartphones are now commonplace.|智慧型手機現在很普遍。\n\
commonwealth|Canada is a member of the Commonwealth.|加拿大是大英國協成員。\n\
communal|Students share a communal kitchen.|學生共用廚房。\n\
communicate|We communicate with each other by email.|我們用電子郵件互相聯絡。|Babies communicate their needs by crying.|嬰兒用哭來表達需求。\n\
communication|Good communication between parents and children is important.|親子間良好的溝通很重要。|Body language is a form of communication.|肢體語言是一種溝通方式。\n\
communicative|She has strong communicative skills.|她溝通能力強。\n\
communicator|A good leader is a good communicator.|好領導者善於溝通。\n\
communism|Communism collapsed in Eastern Europe.|共產主義在東歐瓦解。\n\
communist|The country was once under communist rule.|該國曾受共產統治。\n\
community|He is a leader in the local community.|他是當地社區的領袖。\n\
commute|He commutes from Taoyuan to Taipei every day.|他每天從桃園通勤到台北。|My daily commute takes an hour.|我每天通勤要一小時。\n\
commuter|Commuters crowd the trains every morning.|每天早上通勤族擠滿火車。\n\
compact|He bought a compact car.|他買了小型車。\n\
companion|Dogs are loyal companions.|狗是忠實的夥伴。\n\
companionship|Pets provide companionship for the elderly.|寵物陪伴長者。\n\
company|He works for a computer company.|他在一家電腦公司上班。|She kept me company while I waited.|我等待時她陪著我。\n\
comparable|The two phones are comparable in price.|這兩支手機價格相當。\n\
comparative|She lives in comparative comfort.|她過得相對舒適。\n\
comparatively|The hotel is comparatively cheap.|這飯店比較便宜。\n\
compare|Compare your answers with your partner's.|把你的答案和夥伴的比較。|Life is often compared to a journey.|人生常被比喻為旅程。\n\
comparison|In comparison with last year, sales have increased.|和去年相比，銷售增加了。|She made a comparison between the two cities.|她比較了這兩座城市。\n\
compartment|Put your bag in the overhead compartment.|把包包放在頭頂置物櫃。\n\
compass|The compass points north.|指南針指向北方。\n\
compassion|She showed compassion for the poor.|她對窮人展現憐憫。\n\
compassionate|She is a compassionate nurse.|她是有同情心的護理師。\n\
compatible|The software is compatible with your computer.|這軟體與你的電腦相容。\n\
compel|The rain compelled us to stay home.|雨迫使我們待在家。\n\
compensate|The airline compensated us for the delay.|航空公司因延誤賠償我們。|Hard work can compensate for a lack of talent.|努力能彌補天分不足。\n\
compensation|She received compensation for her injury.|她因受傷獲得賠償。\n\
compete|Small shops can't compete with big supermarkets.|小店無法和大超市競爭。|Eight teams will compete for the title.|八支隊伍將爭奪冠軍。\n\
competence|No one doubts her competence.|沒人懷疑她的能力。\n\
competent|She is competent to do the job.|她能勝任這工作。\n\
competition|There is fierce competition for jobs.|工作競爭很激烈。|She won first prize in the speech competition.|她在演講比賽得到第一名。\n\
competitive|The job market is highly competitive.|就業市場競爭激烈。\n\
competitor|We must stay ahead of our competitors.|我們必須領先競爭對手。\n\
compile|They compiled a list of names.|他們彙編了名單。\n\
complain|The neighbors complained about the noise.|鄰居抱怨噪音。|She complained to the manager that the soup was cold.|她向經理抱怨湯是冷的。\n\
complaint|I'd like to make a complaint about the service.|我想要投訴你們的服務。|The hotel received many complaints from guests.|飯店收到許多客人的抱怨。\n\
complement|The wine complements the fish.|這酒與魚相得益彰。\n\
complete|The work is almost complete.|工作幾乎完成了。|It took him two years to complete the book.|他花了兩年完成這本書。\n\
completely|The two cities are completely different.|這兩座城市完全不同。\n\
completion|The bridge is near completion.|這座橋接近完工。\n\
complex|This is a complex problem.|這是複雜的問題。\n\
complexion|She has a fair complexion.|她膚色白皙。\n\
complexity|I was surprised by the complexity of the problem.|這問題的複雜讓我驚訝。\n\
compliance|The company acts in compliance with the law.|公司遵守法律行事。\n\
complicate|Don't complicate the problem.|別把問題複雜化。\n\
complicated|The rules are too complicated.|規則太複雜。\n\
complication|There were complications after surgery.|手術後出現併發症。\n\
compliment|He paid her a compliment on her dress.|他稱讚她的洋裝。\n\
comply|You must comply with the rules.|你必須遵守規定。\n\
component|Trust is a key component of friendship.|信任是友誼的關鍵要素。\n\
compose|The team is composed of ten members.|這個團隊由十名成員組成。|He composed a song for his wife.|他為妻子作了一首歌。\n\
composer|Mozart was a great composer.|莫札特是偉大的作曲家。\n\
composite|The plane is made of composite materials.|這飛機由複合材料製成。\n\
composition|The composition of the soil affects the plants.|土壤的成分會影響植物。|We have to write a composition about our dreams.|我們得寫一篇關於夢想的作文。\n\
compound|Water is a compound.|水是化合物。\n\
comprehend|I can't comprehend his reasons.|我無法理解他的理由。\n\
comprehensible|The book is comprehensible to children.|這書兒童能懂。\n\
comprehension|The test checks reading comprehension.|這考試測驗閱讀理解。\n\
comprehensive|The report is comprehensive.|這報告很全面。\n\
compress|Compress the file before sending it.|寄之前先壓縮檔案。\n\
comprise|The team comprises ten members.|這團隊由十名成員組成。\n\
compromise|They reached a compromise on the price.|他們在價格上達成妥協。|Never compromise on safety.|絕不要在安全上妥協。\n\
compulsive|He is a compulsive gambler.|他賭博成癮。\n\
compulsory|Education is compulsory until age 15.|十五歲前是義務教育。\n\
compute|Compute the total cost.|計算總成本。\n\
computer|I use a computer at work.|我工作時用電腦。\n\
computerize|The library has been computerized.|圖書館已電腦化。\n\
comrade|He lost many comrades in the war.|他在戰爭中失去許多同袍。\n\
conceal|He tried to conceal the truth from us.|他試圖對我們隱瞞真相。|She couldn't conceal her anger.|她藏不住怒氣。\n\
concede|He conceded that he was wrong.|他承認自己錯了。\n\
conceited|He is so conceited.|他很自負。\n\
conceive|He conceived the idea in 1990.|他 1990 年想出這點子。\n\
concentrate|I can't concentrate on my work with the TV on.|電視開著我沒辦法專心工作。|The population is concentrated in the north.|人口集中在北部。\n\
concentration|The job requires full concentration on details.|這份工作需要全神貫注在細節上。|There is a high concentration of factories in the area.|那個地區工廠很密集。\n\
concept|The concept of time is hard for young children.|時間的概念對小小孩很難。|The teacher used pictures to explain the concept.|老師用圖片解釋這個概念。\n\
conception|He has no conception of time.|他毫無時間觀念。\n\
concern|I'm concerned about your health.|我擔心你的健康。|As far as I'm concerned, the plan is fine.|就我來說，這個計畫很好。\n\
concerned|I am concerned about his health.|我擔心他的健康。\n\
concerning|I have a question concerning the test.|我有關於考試的問題。\n\
concert|We went to a rock concert.|我們去聽搖滾演唱會。\n\
concession|Both sides made concessions.|雙方都讓步。\n\
concise|Keep your answer clear and concise.|回答要清楚簡潔。\n\
conclude|They concluded that the plan was too risky.|他們的結論是計畫太冒險。|The meeting concluded with a song.|會議以一首歌結束。\n\
conclusion|We came to the conclusion that he was right.|我們得到的結論是他是對的。|In conclusion, we should protect the forests.|總之，我們應該保護森林。\n\
conclusively|The test proved conclusively that he was right.|測試確切證明他是對的。\n\
concrete|Can you give me a concrete example?|你能給我具體例子嗎？\n\
condemn|Many countries condemned the attack.|許多國家譴責這次攻擊。\n\
condense|Condense the article into one page.|把文章濃縮成一頁。\n\
condition|The old car is still in good condition.|那輛舊車車況仍然良好。|You can go on condition that you come home by ten.|你可以去，條件是十點前回家。\n\
conduct|Scientists conducted a study on sleep.|科學家做了一項關於睡眠的研究。|Copper conducts electricity well.|銅導電性佳。\n\
conductor|Copper is a good conductor of electricity.|銅是電的良導體。\n\
cone|He bought an ice cream cone.|他買了一支甜筒。\n\
confederation|The tribes formed a confederation.|各部落組成聯盟。\n\
confer|He conferred with his lawyer.|他和律師商議。\n\
conference|She attended an international conference.|她參加了國際會議。\n\
confess|He confessed to the crime.|他坦承犯罪。\n\
confession|He made a full confession to the police.|他向警方全盤供認。\n\
confide|She confided in her sister.|她向姊姊吐露心事。\n\
confidence|I have confidence in your ability.|我對你的能力有信心。|She answered with confidence.|她有自信地回答。\n\
confident|I am confident of winning.|我有信心贏。\n\
confidential|Keep this information confidential.|請將這項資訊保密。\n\
confidently|She spoke confidently in public.|她在公眾面前自信地說話。\n\
confine|The patient is confined to bed.|這病人臥床不起。\n\
confirm|Please confirm your order by email.|請用電子郵件確認您的訂單。|The test confirmed that he had the flu.|檢驗證實他得了流感。\n\
confirmation|You will receive a confirmation by email.|你會收到電子郵件確認。\n\
conflict|The meeting conflicts with my class.|會議和我的課衝突。|The two countries are in conflict over land.|兩國因土地起衝突。\n\
conform|All students must conform to the school rules.|所有學生都必須遵守校規。|The toys conform to safety standards.|這些玩具符合安全標準。\n\
conformity|He acted in conformity with the law.|他依法行事。\n\
confront|We must confront the problem.|我們必須面對問題。\n\
confrontation|He avoids confrontation.|他避免衝突。\n\
confuse|People often confuse me with my twin sister.|人們常把我和雙胞胎妹妹搞混。\n\
confused|I'm confused about the rules.|我對規則感到困惑。\n\
confusion|The notice caused confusion.|這公告造成混亂。\n\
congestion|The new road will ease traffic congestion.|新道路將紓解交通壅塞。\n\
congratulate|I congratulated her on her success.|我恭喜她成功。\n\
congratulation|Congratulations on your success!|恭喜你成功！\n\
congress|The bill was passed by Congress.|該法案由國會通過。\n\
congressman|The congressman supported the bill.|那位國會議員支持這法案。\n\
conjunction|The event is held in conjunction with the city.|活動與市政府合辦。\n\
connect|This road connects the village to the highway.|這條路連接村莊和高速公路。|Doctors believe stress is connected with sleep problems.|醫生認為壓力和睡眠問題有關。|He connected the printer to the computer.|他把印表機接上電腦。|The two events are connected with each other.|這兩件事互相關聯。\n\
connected|The two events are closely connected.|這兩件事密切相關。\n\
connection|Is there any connection between the two events?|這兩件事有關聯嗎？|He was arrested in connection with the robbery.|他因涉及搶案被捕。\n\
conquer|She conquered her fear of flying.|她克服了對搭飛機的恐懼。\n\
conquest|They celebrated the conquest of Everest.|他們慶祝征服聖母峰。\n\
conscience|I have a clear conscience.|我問心無愧。\n\
conscientious|She is a conscientious worker.|她是認真負責的員工。\n\
conscious|She is conscious of her weight.|她很在意自己的體重。|The patient is still conscious.|病人仍有意識。\n\
consciously|She consciously avoids sugar.|她刻意避開糖。\n\
consciousness|He lost consciousness after the fall.|他跌倒後失去意識。\n\
consecutive|It rained for five consecutive days.|連續下了五天雨。\n\
consensus|They reached a consensus on the plan.|他們對計畫達成共識。\n\
consent|You need your parents' consent.|你需要父母的同意。\n\
consequence|You must accept the consequences of your actions.|你必須承擔自己行為的後果。|As a consequence, many people lost their jobs.|結果許多人失業。\n\
consequent|The drought and consequent famine killed many.|乾旱與隨之而來的饑荒奪走許多人命。\n\
consequently|He was ill and consequently missed the test.|他生病了，因此缺考。\n\
conservation|The group works for the conservation of forests.|這個團體致力於森林保育。|Energy conservation saves money.|節約能源能省錢。\n\
conservative|My grandfather is conservative about clothes.|我爺爺對穿著很保守。|That is a conservative estimate.|那是保守的估計。\n\
conserve|We should conserve water.|我們應該節約用水。\n\
consider|I'm considering changing my job.|我在考慮換工作。|She is considered one of the best singers.|她被認為是最棒的歌手之一。\n\
considerable|It took a considerable amount of time.|這花了相當多的時間。\n\
considerably|Prices vary considerably.|價格差異很大。\n\
considerate|She is always considerate of others.|她總是體諒別人。|It was considerate of you to call.|你打電話來真體貼。\n\
consideration|You should take the cost into consideration.|你應該把費用納入考慮。|He shows no consideration for others.|他一點也不體貼別人。\n\
consist|The meal consists of rice, fish and vegetables.|這一餐有飯、魚和蔬菜。|The book consists of twelve chapters.|這本書有十二章。\n\
consistency|Consistency is the key to success.|持之以恆是成功關鍵。\n\
consistent|His words are not consistent with his actions.|他言行不一致。\n\
consistently|She consistently gets good grades.|她一直都拿好成績。\n\
consolation|She won a consolation prize.|她得到安慰獎。\n\
console|She consoled the crying child.|她安慰哭泣的孩子。\n\
consolidate|The king consolidated his power.|國王鞏固權力。\n\
consonant|\"B\" is a consonant.|b 是子音。\n\
conspicuous|Put the sign in a conspicuous place.|把告示放在顯眼處。\n\
conspiracy|He believes in a conspiracy theory.|他相信陰謀論。\n\
conspire|They conspired to kill the king.|他們密謀殺害國王。\n\
constant|She is under constant pressure.|她承受持續的壓力。\n\
constantly|Fashion is constantly changing.|時尚不斷改變。\n\
constitute|Women constitute half of the staff.|女性佔員工的一半。\n\
constitution|The constitution protects free speech.|憲法保障言論自由。\n\
constitutional|It is a constitutional right.|這是憲法權利。\n\
constraint|We work under time constraints.|我們在時間限制下工作。\n\
construct|The tower was constructed of steel.|這座塔是用鋼鐵建造的。|It took ten years to construct the dam.|建造這座水壩花了十年。\n\
construction|The new bridge is under construction.|新橋正在興建中。|The construction of the school took two years.|學校的興建花了兩年。\n\
constructive|She gave me constructive criticism.|她給我有建設性的批評。\n\
constructively|She used her time constructively.|她善用時間。\n\
consular|Call the consular office for help.|打給領事館求助。\n\
consult|You should consult a doctor about your headache.|你的頭痛應該去看醫生。|She consulted with her family before deciding.|她決定前先和家人商量。\n\
consultant|She works as a business consultant.|她擔任商業顧問。\n\
consultation|He decided after consultation with experts.|他諮詢專家後決定。\n\
consume|Big cars consume more gas.|大車比較耗油。|He was consumed with anger.|他怒火中燒。\n\
consumer|Consumers want better service.|消費者想要更好的服務。\n\
consumption|We should cut down on our consumption of sugar.|我們應該減少糖的攝取。|The new machine lowers energy consumption.|新機器降低了能源消耗。\n\
contact|I lost contact with him years ago.|我多年前就和他失聯。|Please contact us by email.|請用電子郵件聯絡我們。\n\
contagious|The disease is highly contagious.|這疾病傳染力很強。\n\
contain|The box contains old photos.|盒子裡裝著舊照片。\n\
container|Store the cookies in an airtight container.|把餅乾存放在密封容器。\n\
contaminate|Chemicals contaminated the river.|化學物質汙染了河流。\n\
contemplate|He is contemplating a career change.|他正在考慮轉職。\n\
contemporary|Shakespeare was contemporary with Cervantes.|莎士比亞和塞萬提斯是同時代的人。|The museum shows contemporary art.|這座博物館展出當代藝術。\n\
contempt|He looked at me with contempt.|他輕蔑地看著我。\n\
contend|The two teams contend for the title.|兩隊爭奪冠軍。\n\
content|She is content with her simple life.|她滿足於簡單的生活。|The content of the speech was very interesting.|演講的內容很有趣。\n\
contented|He gave a contented smile.|他露出滿足的微笑。\n\
contention|Our team is in contention for the title.|我們隊正在角逐冠軍。\n\
contentment|She smiled with contentment.|她滿足地微笑。\n\
contest|She entered a singing contest.|她參加了歌唱比賽。|He won first place in the writing contest.|他在寫作比賽中得第一名。\n\
contestant|Each contestant has three minutes.|每位參賽者有三分鐘。\n\
context|You can guess the word from the context.|你可以從上下文猜出那個字。|We must see the event in its historical context.|我們必須從歷史脈絡看這件事。\n\
continent|Asia is the largest continent.|亞洲是最大洲。\n\
continental|The hotel serves a continental breakfast.|飯店供應歐式早餐。\n\
contingent|The plan is contingent on the weather.|計畫取決於天氣。\n\
continual|His continual complaints annoy me.|他不斷的抱怨惹惱我。\n\
continually|She is continually late.|她老是遲到。\n\
continuation|This book is a continuation of the first.|這本書是第一本的延續。\n\
continue|He continued to work after dinner.|他晚餐後繼續工作。|Please continue with your story.|請繼續說你的故事。\n\
continuity|The plan ensures continuity of care.|這計畫確保照護的連續性。\n\
continuous|We had a week of continuous rain.|我們經歷一週連續降雨。\n\
continuously|It rained continuously for three days.|雨連續下了三天。\n\
contract|She signed a contract with the company.|她和公司簽了合約。|Metal contracts when it gets cold.|金屬遇冷會收縮。\n\
contractor|The contractor finished the house on time.|承包商準時蓋好房子。\n\
contradict|His actions contradict his words.|他言行不一。\n\
contradiction|There is a contradiction in his story.|他的說法有矛盾。\n\
contradictory|They gave contradictory answers.|他們的回答互相矛盾。\n\
contrary|Contrary to popular belief, bats are not blind.|和一般人的想法相反，蝙蝠並不瞎。|On the contrary, I enjoyed the movie.|正好相反，我很喜歡這部電影。\n\
contrast|In contrast to her sister, she is very quiet.|和她姊姊相反，她很安靜。|The contrast between the two cities is striking.|這兩座城市的對比很明顯。\n\
contribute|Everyone contributed to the success of the show.|每個人都對演出的成功有貢獻。|He contributed money to the animal shelter.|他捐錢給動物收容所。\n\
contribution|He made a great contribution to science.|他對科學有很大的貢獻。|All contributions to the charity are welcome.|歡迎各種捐款給慈善機構。\n\
control|The driver lost control of the car.|駕駛失去對車子的控制。|The fire is now under control.|火勢現在已受控制。\n\
controller|Air traffic controllers have a stressful job.|航管員的工作壓力很大。\n\
controversial|It is a controversial topic.|這是有爭議的話題。\n\
controversy|The law caused much controversy.|這法律引起很多爭議。\n\
convene|The committee convened on Monday.|委員會週一開會。\n\
convenience|Please call me at your convenience.|請在您方便時打給我。|We enjoy the convenience of online shopping.|我們享受網購的方便。\n\
convenient|Is Friday convenient for you?|你星期五方便嗎？|It is convenient to take the MRT.|搭捷運很方便。\n\
convention|It is a convention to shake hands when meeting.|見面握手是一種慣例。|She attended a convention for comic book fans.|她參加了漫畫迷大會。\n\
conventional|He prefers conventional methods.|他偏好傳統的方法。\n\
converge|The two roads converge here.|兩條路在此匯合。\n\
conversation|I had a long conversation with my mother.|我和媽媽長談。|He started a conversation about the weather.|他聊起天氣。\n\
converse|She conversed with the guests in French.|她用法文和客人交談。\n\
conversely|Some love the city; conversely, others prefer the country.|有人愛城市，相反地有人偏好鄉村。\n\
conversion|The conversion of the barn into a house took a year.|把穀倉改成房子花了一年。\n\
convert|The sofa converts into a bed.|這張沙發可以變成床。|They converted the garage into a study.|他們把車庫改成書房。\n\
convertible|The sofa is convertible into a bed.|這沙發可變成床。\n\
convey|A smile can convey a lot of feelings.|微笑可以傳達很多情感。|Please convey my thanks to your parents.|請向你父母轉達我的感謝。\n\
convict|He was convicted of murder.|他被判謀殺罪。\n\
conviction|He spoke with conviction.|他堅定地說話。\n\
convince|He convinced me of his innocence.|他讓我相信他是無辜的。|She convinced her parents to let her go.|她說服父母讓她去。\n\
convinced|I am convinced that he is right.|我確信他是對的。\n\
convincing|His argument was convincing.|他的論點有說服力。\n\
cook|He cooked dinner for us.|他為我們煮晚餐。\n\
cookbook|I followed a recipe from the cookbook.|我照食譜書做菜。\n\
cooker|Steam the fish in a rice cooker.|用電鍋蒸魚。\n\
cookie|We baked cookies for the party.|我們為派對烤了餅乾。\n\
cool|It's cool in the evening.|傍晚很涼爽。\n\
cooperate|They cooperated with the police.|他們與警方合作。\n\
cooperation|The success depends on close cooperation with local people.|成功取決於和當地人密切合作。|Thank you for your cooperation.|謝謝您的配合。\n\
cooperative|The children were very cooperative.|孩子們很合作。\n\
coordinate|She coordinated the whole project.|她協調整個專案。\n\
coordination|Dancing improves coordination.|跳舞改善協調性。\n\
coordinator|She is the project coordinator.|她是專案協調人。\n\
cop|The cop stopped the car.|警察攔下那輛車。\n\
cope|She is learning to cope with stress.|她正在學習應付壓力。|I don't know how he copes with three jobs.|我不知道他怎麼應付三份工作。\n\
copper|The pipes are made of copper.|這些管子是銅製的。\n\
copy|Could you make a copy of this letter?|你可以影印這封信嗎？\n\
copyright|The song is protected by copyright.|這首歌受著作權保護。\n\
coral|Coral reefs are home to many fish.|珊瑚礁是許多魚的家。\n\
cord|He injured his spinal cord.|他傷到脊髓。\n\
core|This is the core of the problem.|這是問題的核心。\n\
corn|Farmers here grow corn.|這裡的農夫種玉米。\n\
corner|The shop is on the corner.|那家店在轉角。\n\
cornerstone|Trust is the cornerstone of a relationship.|信任是關係的基石。\n\
coronation|The coronation was held in London.|加冕典禮在倫敦舉行。\n\
corporate|He doesn't fit into corporate culture.|他不適應企業文化。\n\
corporation|He works for a large corporation.|他在大企業工作。\n\
corpse|The police found a corpse in the river.|警方在河裡發現屍體。\n\
correct|Correct the mistakes in the sentence.|改正句中的錯誤。|You are correct in saying that.|你那樣說是對的。\n\
correctly|She answered every question correctly.|她每題都答對。\n\
correlate|Income correlates with education.|收入與教育相關。\n\
correlation|There is a correlation between diet and health.|飲食與健康有關聯。\n\
correspond|The results correspond with our predictions.|結果符合我們的預測。\n\
correspondence|We kept up a correspondence for years.|我們通信多年。\n\
correspondent|She is a war correspondent.|她是戰地記者。\n\
corridor|Don't run in the corridor.|不要在走廊奔跑。\n\
corrupt|He was a corrupt official.|他是貪官。\n\
corruption|He was accused of corruption.|他被控貪汙。\n\
cosmetic|She had cosmetic surgery.|她做了整形手術。\n\
cosmetics|She works for a cosmetics company.|她在化妝品公司上班。\n\
cosmic|The event had cosmic importance.|這事件無比重要。\n\
cosmopolitan|New York is a cosmopolitan city.|紐約是國際化都市。\n\
cost|The trip cost me 5,000 dollars.|這趟旅行花了我五千元。|You must finish it at all costs.|你無論如何都要完成。\n\
costly|It was a costly mistake.|那是個代價高昂的錯誤。\n\
costume|She wore a witch costume on Halloween.|她萬聖節穿女巫裝。\n\
cosy|The room is warm and cosy.|這房間溫暖舒適。\n\
cottage|They rented a cottage by the sea.|他們在海邊租了間小屋。\n\
cotton|This shirt is 100% cotton.|這件襯衫是百分之百純棉。\n\
couch|Don't be a couch potato.|別當沙發馬鈴薯。\n\
cough|She has a bad cough.|她咳得很嚴重。\n\
could|You could have told me earlier.|你本來可以早點告訴我的。\n\
council|The city council passed the plan.|市議會通過這計畫。\n\
counsel|She sought legal counsel.|她尋求法律諮詢。\n\
counseling|They went for marriage counseling.|他們去做婚姻諮商。\n\
counselor|Talk to the school counselor.|跟學校輔導老師談談。\n\
count|You can count on me.|你可以依靠我。|Every minute counts.|每一分鐘都很重要。\n\
countable|\"Apple\" is a countable noun.|apple 是可數名詞。\n\
countdown|The countdown to the new year began.|新年倒數開始了。\n\
countenance|He had a kind countenance.|他面容和善。\n\
counter|Please pay at the counter.|請到櫃檯付款。\n\
counteract|Exercise counteracts stress.|運動能抵銷壓力。\n\
counterattack|The army launched a counterattack.|軍隊發動反擊。\n\
counterpart|The minister met his Japanese counterpart.|部長會見日本的對等官員。\n\
counterproductive|Too much study can be counterproductive.|念過頭可能適得其反。\n\
countless|I have told him countless times.|我跟他說過無數次了。\n\
country|He has visited many foreign countries.|他去過許多國家。\n\
countryside|They live in the countryside.|他們住在鄉下。\n\
county|He grew up in Pingtung County.|他在屏東縣長大。\n\
couple|I'll be back in a couple of days.|我過幾天就回來。|The young couple live next door.|那對年輕夫妻住隔壁。\n\
coupon|Use this coupon for a free drink.|用這張優惠券可兌換免費飲料。\n\
courage|He had the courage to tell the truth.|他有勇氣說實話。\n\
courageous|It was a courageous decision.|那是勇敢的決定。\n\
courageously|He courageously saved the child.|他勇敢救了孩子。\n\
course|She is taking a French course.|她在上法文課。\n\
court|They took the company to court.|他們把那家公司告上法院。|The case was settled out of court.|這個案子庭外和解。\n\
courteous|The staff are always courteous.|員工總是有禮。\n\
courtesy|He had the courtesy to apologize.|他有禮貌地道了歉。\n\
courtship|Their courtship lasted a year.|他們的戀愛期持續一年。\n\
courtyard|The house has a small courtyard.|這房子有個小庭院。\n\
cousin|My cousin is coming to visit us.|我表弟要來看我們。\n\
cover|The mountain is covered with snow.|山上覆蓋著雪。|The book covers many topics.|這本書涵蓋許多主題。\n\
coverage|The event got wide media coverage.|這活動獲得媒體廣泛報導。\n\
covet|She won the coveted prize.|她贏得令人渴望的獎項。\n\
cow|The farmer milks the cows every morning.|農夫每天早上擠牛奶。\n\
coward|Don't be such a coward.|別這麼膽小。\n\
cowardice|He was ashamed of his cowardice.|他為自己的懦弱羞愧。\n\
cowardly|Running away was a cowardly act.|逃跑是懦弱的行為。\n\
cowboy|He wore a cowboy hat.|他戴著牛仔帽。\n\
coworker|My coworkers are friendly.|我同事很友善。\n\
cozy|It is a warm and cozy cafe.|這是溫暖舒適的咖啡館。\n\
crab|Crabs walk sideways.|螃蟹橫著走。\n\
crack|There is a crack in the wall.|牆上有一道裂縫。|He cracked an egg into the bowl.|他打了一顆蛋到碗裡。\n\
crackdown|Police launched a crackdown on drugs.|警方展開掃毒。\n\
cracker|We set off fire crackers at New Year.|我們過年放鞭炮。\n\
cradle|Greece is the cradle of Western civilization.|希臘是西方文明的搖籃。\n\
craft|He learned the craft of making furniture.|他學做家具的手藝。\n\
craftsmanship|The chair shows fine craftsmanship.|這椅子展現精湛工藝。\n\
cram|He crammed for the exam all night.|他整晚臨時抱佛腳。\n\
cramp|He got a cramp while swimming.|他游泳時抽筋。\n\
crane|She folded a thousand paper cranes.|她摺了一千隻紙鶴。\n\
crank|He cranked up the volume.|他把音量調大。\n\
cranky|The baby gets cranky when tired.|寶寶累了就鬧脾氣。\n\
crash|The car crashed into a tree.|那輛車撞上一棵樹。|My computer crashed and I lost all my work.|我的電腦當機，工作全沒了。\n\
crate|He bought a crate of apples.|他買了一箱蘋果。\n\
crater|The crater is 200 meters wide.|這火山口寬兩百公尺。\n\
craving|I have a craving for chocolate.|我很想吃巧克力。\n\
crawl|The baby crawled across the floor.|嬰兒爬過地板。\n\
craze|The game became a craze among teenagers.|這遊戲在青少年間風靡一時。\n\
crazy|He is crazy about baseball.|他熱愛棒球。|You're crazy to go out in this storm.|這種暴風雨你還出門真是瘋了。\n\
cream|Would you like cream in your coffee?|你的咖啡要加奶油嗎？\n\
creamy|The soup is rich and creamy.|這湯濃郁滑順。\n\
create|The factory created hundreds of jobs.|這家工廠創造了數百個工作機會。|She created a beautiful garden from nothing.|她從無到有打造了美麗的花園。\n\
creation|The creation of new jobs is our top goal.|創造新的工作機會是我們的首要目標。|This dish is the chef's latest creation.|這道菜是主廚的最新創作。\n\
creative|Children are naturally creative.|孩子天生有創意。|He found a creative solution to the problem.|他想出一個有創意的解決方法。\n\
creativity|Art classes help develop children's creativity.|美術課有助於培養孩子的創造力。|The job requires creativity and patience.|這份工作需要創意和耐心。\n\
creator|He is the creator of the comic.|他是那部漫畫的作者。\n\
creature|Strange creatures live in the deep sea.|奇特的生物住在深海。\n\
credibility|The witness lost his credibility.|證人失去可信度。\n\
credible|He is a credible witness.|他是可信的證人。\n\
credit|He got all the credit for the project.|他得到這個計畫的所有功勞。|She paid for the computer by credit card.|她刷信用卡買電腦。\n\
creed|People of every creed are welcome.|歡迎各種信仰的人。\n\
creek|The kids played in the creek.|孩子們在小溪玩水。\n\
creep|The cat crept toward the bird.|貓悄悄靠近小鳥。\n\
crew|All the crew members were saved.|所有船員都獲救。\n\
cricket|Cricket is popular in India.|板球在印度很受歡迎。\n\
crime|He committed a crime.|他犯罪了。|The crime rate is falling.|犯罪率正在下降。\n\
criminal|He has a criminal record.|他有犯罪紀錄。\n\
cripple|The company was crippled by debt.|公司被債務拖垮。\n\
crisis|The country is in crisis.|這個國家陷入危機。|The oil crisis affected the whole world.|石油危機影響全世界。\n\
crisp|The apple is crisp and sweet.|這蘋果又脆又甜。\n\
crispy|Fry it until it is golden and crispy.|炸到金黃酥脆。\n\
criterion|What are the criteria for selection?|挑選標準是什麼？\n\
critic|He is a well-known film critic.|他是知名影評人。\n\
critical|He is critical of the government's plan.|他批評政府的計畫。|The first few hours are critical to the patient.|頭幾個小時對病人很關鍵。\n\
critically|Students should learn to think critically.|學生應學習批判思考。\n\
criticism|Learn to accept criticism from others.|學會接受別人的批評。|The movie received a lot of criticism.|這部電影受到很多批評。\n\
criticize|He was criticized for his rude behavior.|他因為無禮的行為受到批評。|Don't criticize others behind their backs.|不要在背後批評別人。\n\
critique|She wrote a critique of the novel.|她寫了那本小說的評論。\n\
crocodile|He shed crocodile tears.|他貓哭耗子假慈悲。\n\
crop|Rice is the main crop here.|稻米是這裡的主要作物。\n\
cross|He crossed out the wrong word.|他劃掉錯字。|She crossed the street.|她過馬路。\n\
crossing|Use the pedestrian crossing.|請走行人穿越道。\n\
crossroad|Turn left at the crossroads.|在十字路口左轉。\n\
crouch|He crouched behind the wall.|他蹲在牆後。\n\
crow|A crow is sitting on the roof.|一隻烏鴉停在屋頂上。\n\
crowd|A large crowd of people gathered in the square.|一大群人聚集在廣場。|The train was crowded with students.|火車擠滿學生。\n\
crowded|The street was crowded with tourists.|街上擠滿遊客。\n\
crown|She was crowned champion.|她奪得冠軍。\n\
crucial|Water is crucial to life.|水對生命至關重要。|It is crucial that we act now.|我們現在就行動至關重要。\n\
crude|He made a crude joke.|他開了粗俗的玩笑。\n\
cruel|It is cruel to beat animals.|打動物很殘忍。\n\
cruelly|The dog was cruelly treated.|那隻狗遭殘忍對待。\n\
cruelty|Stop cruelty to animals.|停止虐待動物。\n\
cruise|They went on a cruise to Alaska.|他們搭郵輪去阿拉斯加。\n\
crumble|The old wall is crumbling.|那道老牆正在崩落。\n\
crunchy|I like crunchy cookies.|我喜歡脆脆的餅乾。\n\
crush|He has a crush on his classmate.|他暗戀同班同學。\n\
crust|He doesn't eat the crust.|他不吃麵包皮。\n\
crutch|He was on crutches for two months.|他拄了兩個月拐杖。\n\
cry|She cried over the sad news.|她為悲傷的消息哭泣。|The baby cried for milk.|寶寶哭著要喝奶。\n\
crystal|The water is crystal clear.|水清澈透明。\n\
cub|The lion cub followed its mother.|小獅子跟著媽媽。\n\
cube|Cut the potatoes into cubes.|把馬鈴薯切丁。\n\
cubic|The tank holds two cubic meters of water.|這水槽容納兩立方公尺的水。\n\
cucumber|She was as cool as a cucumber before the exam.|她考前非常鎮定。\n\
cue|The bell was our cue to leave.|鈴聲是我們離開的信號。\n\
cuisine|I love Italian cuisine.|我愛義大利菜。\n\
culinary|He showed off his culinary skills.|他展現廚藝。\n\
culminate|The festival culminates in a parade.|慶典以遊行達到高潮。\n\
cult|The film has become a cult classic.|這電影成為小眾經典。\n\
cultivate|He cultivated a taste for music.|他培養音樂品味。\n\
cultivation|The land is under cultivation.|這塊地正在耕種。\n\
cultural|We should respect cultural differences.|我們應該尊重文化差異。\n\
culturally|The city is culturally diverse.|這城市文化多元。\n\
culture|She is interested in Korean culture.|她對韓國文化有興趣。|There are cultural differences between the two countries.|兩國之間有文化差異。\n\
cumulative|Stress has a cumulative effect.|壓力有累積效應。\n\
cunning|He is as cunning as a fox.|他像狐狸一樣狡猾。\n\
cup|She drank a cup of tea.|她喝了一杯茶。\n\
cupboard|The plates are in the cupboard.|盤子在櫥櫃裡。\n\
curative|The plant has curative effects.|這植物有療效。\n\
curb|We must curb pollution.|我們必須抑制汙染。\n\
cure|There is no cure for the common cold.|感冒沒有特效藥。|The doctor cured her of the disease.|醫生治好了她的病。\n\
curfew|The government imposed a curfew.|政府實施宵禁。\n\
curiosity|He opened the box out of curiosity.|他出於好奇打開箱子。\n\
curious|Children are curious about everything.|孩子對一切都好奇。|I'm curious to know what happened.|我很想知道發生什麼事。\n\
curl|She curled up on the sofa.|她蜷縮在沙發上。\n\
curly|She has long curly hair.|她有一頭長捲髮。\n\
currency|You can exchange currency at the bank.|你可以在銀行換外幣。\n\
current|What is your current address?|你目前的地址是？\n\
currently|She is currently working in Japan.|她目前在日本工作。\n\
curriculum|Art is part of the curriculum.|美術是課程的一部分。\n\
curry|I ordered chicken curry.|我點了咖哩雞。\n\
curse|The witch put a curse on him.|女巫對他下咒。\n\
curtain|She drew the curtains to keep out the light.|她拉上窗簾擋光。\n\
curve|The road curves to the left.|道路向左彎。\n\
cushion|The snow cushioned his fall.|雪緩衝了他的跌落。\n\
custody|The suspect is in police custody.|嫌犯被警方拘留。\n\
custom|It is the custom to give red envelopes.|送紅包是習俗。|We had to go through customs at the airport.|我們在機場得過海關。\n\
customary|It is customary to give red envelopes.|送紅包是習俗。\n\
customer|The shop has many regular customers.|這店有很多常客。\n\
customize|You can customize the settings.|你可以自訂設定。\n\
customs|We went through customs.|我們通過海關。\n\
cut|She cut the apple into halves.|她把蘋果切成兩半。|You should cut down on sugar.|你應該少吃糖。\n\
cutback|Budget cutbacks closed the library.|預算削減使圖書館關閉。\n\
cute|What a cute puppy!|好可愛的小狗！\n\
cycle|We study the life cycle of a butterfly.|我們研究蝴蝶的生命週期。\n\
cyclist|Drivers should watch out for cyclists.|駕駛應注意騎車的人。\n\
cylinder|The can is in the shape of a cylinder.|這罐子是圓柱形。\n\
cynical|He is cynical about politics.|他對政治抱持懷疑。\n\
dad|My dad cooks dinner on Sundays.|我爸週日做晚餐。\n\
daily|Exercise is part of my daily life.|運動是我日常生活的一部分。\n\
dairy|He is allergic to dairy products.|他對乳製品過敏。\n\
dam|The dam provides water for the city.|水壩提供全市用水。\n\
damage|The storm did great damage to the crops.|暴風雨對農作物造成很大損害。|Smoking damages your lungs.|抽菸傷肺。\n\
damages|He was ordered to pay damages.|他被判支付賠償金。\n\
damp|The walls are cold and damp.|牆壁又冷又潮濕。\n\
dance|They danced to the music.|他們隨著音樂跳舞。\n\
dancer|She is a talented ballet dancer.|她是很有天分的芭蕾舞者。\n\
danger|The patient is out of danger.|病人已脫離險境。|Many animals are in danger of dying out.|許多動物有絕種的危險。\n\
dangerous|It is dangerous to swim here.|在這裡游泳很危險。|Smoking is dangerous to your health.|抽菸危害健康。\n\
dangerously|He was driving dangerously.|他開車很危險。\n\
dangle|A light bulb dangled from the ceiling.|天花板垂下一個燈泡。\n\
dare|How dare you speak to me like that!|你怎麼敢這樣跟我說話！|I didn't dare to ask her name.|我不敢問她的名字。\n\
dark|He is afraid of the dark.|他怕黑。\n\
darken|The sky darkened before the storm.|暴風雨前天空變暗。\n\
darkness|The room was in darkness.|房間一片漆黑。\n\
darling|She is the darling of the media.|她是媒體寵兒。\n\
dart|A cat darted across the road.|一隻貓衝過馬路。\n\
dash|He dashed out of the room.|他衝出房間。\n\
data|The data was collected from 200 schools.|這些資料從兩百所學校收集而來。|Scientists need more data on the disease.|科學家需要更多關於這種病的資料。\n\
database|The library has an online database.|圖書館有線上資料庫。\n\
date|This type of phone is out of date.|這種手機過時了。|The temple dates back to 1700.|這座廟可追溯到一七〇〇年。\n\
daughter|They have two daughters.|他們有兩個女兒。\n\
dawn|We left at dawn.|我們黎明時出發。\n\
day|It rained all day.|整天都在下雨。\n\
daybreak|We set off at daybreak.|我們破曉出發。\n\
daydream|He was daydreaming about his vacation.|他正幻想著假期。\n\
daylight|He was robbed in broad daylight.|他在光天化日下被搶。\n\
daytime|Owls sleep in the daytime.|貓頭鷹白天睡覺。\n\
dazzle|The lights dazzled my eyes.|燈光讓我眼花。\n\
dazzling|The sun was dazzling.|陽光耀眼。\n\
dead|The plant is dead.|這植物死了。\n\
deadline|I must meet the deadline.|我必須趕上截止期限。\n\
deadly|Cancer is a deadly disease.|癌症是致命疾病。\n\
deaf|He is deaf in one ear.|他一隻耳朵聽不見。\n\
deafen|We were deafened by the noise.|噪音震耳欲聾。\n\
deal|She deals with customers every day.|她每天和客人打交道。|It's a deal!|一言為定！\n\
dealer|He is a car dealer.|他是汽車經銷商。\n\
dean|The dean gave a speech.|院長發表演說。\n\
dear|Her family is very dear to her.|家人對她來說很珍貴。\n\
dearly|He paid dearly for his mistake.|他為錯誤付出慘痛代價。\n\
death|The driver was burned to death.|駕駛被燒死。|I was bored to death.|我無聊得要命。\n\
debatable|Whether it works is debatable.|它是否有效值得商榷。\n\
debate|There is a debate over the new law.|新法引起爭論。|They debated whether to go or stay.|他們爭論該走還是留。\n\
debris|Workers cleared the debris after the typhoon.|颱風後工人清除殘骸。\n\
debt|He is deeply in debt.|他負債累累。\n\
debut|He made his debut in 2010.|他在 2010 年出道。\n\
decade|The town has changed a lot over the past decade.|這個小鎮過去十年變了很多。|The bridge was built several decades ago.|這座橋是幾十年前蓋的。\n\
decay|Sugar causes tooth decay.|糖造成蛀牙。\n\
decease|The deceased was a famous writer.|死者是知名作家。\n\
deceive|He deceived her into signing it.|他騙她簽了名。\n\
december|She was born in December.|她12月出生。\n\
decency|He didn't have the decency to apologize.|他連道歉的風度都沒有。\n\
decent|Everyone deserves a decent job.|每個人都該有份像樣的工作。\n\
decently|He was decently paid.|他薪水不錯。\n\
deception|He got the money by deception.|他用騙術拿到錢。\n\
deceptive|Appearances can be deceptive.|外表可能會騙人。\n\
decide|She decided on the blue dress.|她決定選藍色洋裝。|He decided to change schools.|他決定轉學。\n\
decision|She made a decision to study abroad.|她決定出國念書。|Have you come to a decision about the car?|你對車子的事決定了嗎？\n\
decisive|It was a decisive moment in the game.|那是比賽的決定性時刻。\n\
deck|He shuffled a deck of cards.|他洗了一副牌。\n\
declaration|They signed a declaration of independence.|他們簽署獨立宣言。\n\
declare|The country declared war on its neighbor.|該國向鄰國宣戰。|The doctor declared him healthy.|醫生宣布他健康。\n\
decline|There has been a decline in the number of births.|出生人數減少了。|He politely declined our invitation.|他禮貌地婉拒我們的邀請。\n\
decompose|Leaves decompose into soil.|葉子分解成土壤。\n\
decomposition|Heat speeds up the decomposition of food.|熱會加速食物分解。\n\
decorate|We decorated the classroom with balloons.|我們用氣球布置教室。|The cake was decorated with fresh fruit.|蛋糕用新鮮水果裝飾。\n\
decoration|We put up Christmas decorations.|我們掛上聖誕裝飾。\n\
decorative|The vase is purely decorative.|這花瓶純粹是裝飾。\n\
decrease|The number of births decreased by five percent.|出生人數減少了百分之五。|There has been a decrease in traffic accidents.|交通事故減少了。\n\
dedicate|She dedicated her life to teaching.|她把一生奉獻給教學。|The song is dedicated to his mother.|這首歌獻給他的母親。\n\
dedication|I admire her dedication to teaching.|我欽佩她對教學的奉獻。\n\
deduct|Tax is deducted from your pay.|稅從薪水中扣除。\n\
deduction|There was a deduction from his salary.|他的薪水被扣款。\n\
deed|She does a good deed every day.|她日行一善。\n\
deem|The bridge was deemed unsafe.|這座橋被認為不安全。\n\
deep|The lake is ten meters deep.|湖深十公尺。|She fell into a deep sleep.|她沉沉睡去。\n\
deepen|The trip deepened our friendship.|這趟旅行加深了我們的友誼。\n\
deeply|I was deeply moved by the film.|我被這部電影深深感動。\n\
deer|We saw a deer in the forest.|我們在森林裡看到一隻鹿。\n\
default|Use the default settings.|使用預設設定。\n\
defeat|Our team defeated the champions.|我們隊擊敗了冠軍隊。\n\
defect|The car has a serious defect.|這輛車有嚴重瑕疵。\n\
defend|They built a wall to defend the city against enemies.|他們築牆保衛城市抵抗敵人。|She defended herself against the false charges.|她為不實的指控替自己辯護。\n\
defendant|The defendant pleaded not guilty.|被告不認罪。\n\
defender|She is a defender of human rights.|她是人權捍衛者。\n\
defense|He spoke in defense of his friend.|他為朋友辯護。\n\
defensible|His decision is not defensible.|他的決定站不住腳。\n\
defensive|She became defensive when I asked.|我一問她就變得防備。\n\
defiance|He smoked in defiance of the rules.|他無視規定抽菸。\n\
deficiency|Iron deficiency makes you tired.|缺鐵讓人疲倦。\n\
deficit|The country has a trade deficit.|該國有貿易逆差。\n\
define|How do you define success?|你如何定義成功？\n\
definite|I need a definite answer by Friday.|我星期五前需要明確答案。\n\
definitely|I will definitely come back.|我一定會再來。\n\
definition|What is your definition of success?|你對成功的定義是什麼？|The dictionary gives a clear definition of the word.|字典對這個字有清楚的定義。\n\
definitive|There is no definitive answer.|沒有確定的答案。\n\
deflect|He tried to deflect attention from himself.|他想轉移大家對他的注意。\n\
defy|The view defies description.|這景色難以形容。\n\
degrade|Pollution degrades the soil.|汙染使土壤惡化。\n\
degree|She has a degree in art.|她有藝術學位。|I agree with you to some degree.|我在某種程度上同意你。\n\
dehydrate|Drink water so you don't get dehydrated.|喝水以免脫水。\n\
dehydration|He collapsed from dehydration.|他因脫水昏倒。\n\
deity|Mazu is a sea deity.|媽祖是海上女神。\n\
delay|The flight was delayed by fog.|班機因霧延誤。|Please reply without delay.|請立即回覆。\n\
delegate|He delegated the task to his assistant.|他把工作交給助理。\n\
delegation|A trade delegation visited Japan.|貿易代表團訪問日本。\n\
delete|I deleted the message by mistake.|我誤刪了訊息。\n\
deletion|The deletion of the file was a mistake.|刪除那檔案是個錯誤。\n\
deliberate|It was a deliberate lie.|那是蓄意的謊言。\n\
deliberately|He deliberately broke the window.|他故意打破窗戶。\n\
delicacy|Stinky tofu is a local delicacy.|臭豆腐是當地美食。\n\
delicate|Silk is a delicate fabric.|絲是嬌貴的布料。\n\
delicately|The box is delicately carved.|這盒子雕工精緻。\n\
delicious|The food smells delicious.|食物聞起來很美味。\n\
delight|To my delight, I won the prize.|令我高興的是，我得獎了。|She takes delight in helping others.|她以助人為樂。\n\
delightful|We had a delightful evening.|我們度過愉快的夜晚。\n\
delinquency|Juvenile delinquency is on the rise.|青少年犯罪正在增加。\n\
delinquent|The school helps juvenile delinquents.|這學校幫助少年犯。\n\
deliver|The package was delivered to the wrong address.|包裹送錯地址。|He delivered a speech at the ceremony.|他在典禮上發表演說。\n\
delivery|They offer free delivery.|他們提供免費送貨。\n\
demand|There is a great demand for clean energy.|人們對乾淨能源的需求很大。|The workers demanded that their pay be raised.|工人要求加薪。\n\
demanding|Nursing is a demanding job.|護理是吃力的工作。\n\
dementia|Her grandmother has dementia.|她祖母有失智症。\n\
demo|He gave a demo of the software.|他示範這軟體。\n\
democracy|Taiwan is a young democracy.|臺灣是年輕的民主國家。\n\
democrat|He is a lifelong Democrat.|他一輩子支持民主黨。\n\
democratic|Taiwan is a democratic country.|臺灣是民主國家。\n\
demolish|The old building was demolished.|這老建築被拆了。\n\
demolition|Residents opposed the demolition of the theater.|居民反對拆除劇院。\n\
demon|The hero killed the demon.|英雄殺死惡魔。\n\
demonstrate|He demonstrated how to use the machine.|他示範如何使用這台機器。|People demonstrated against the new law.|人們示威反對新法。\n\
demonstration|Thousands joined the demonstration.|數千人參加示威。\n\
denial|He is in denial about his illness.|他不肯承認自己生病。\n\
denote|The red line denotes the border.|紅線表示邊界。\n\
denounce|She publicly denounced the plan.|她公開譴責這計畫。\n\
dense|They walked through the dense forest.|他們穿過茂密森林。\n\
densely|Taipei is densely populated.|臺北人口稠密。\n\
density|The city has a high population density.|這城市人口密度高。\n\
dental|Good dental care is important.|良好的牙齒保健很重要。\n\
dentist|I have to see the dentist tomorrow.|我明天得看牙醫。\n\
deny|He denied stealing the money.|他否認偷錢。\n\
depart|The train departs from platform three.|火車從第三月台發車。|We will depart for Tokyo tomorrow morning.|我們明天早上出發去東京。\n\
department|She works in the sales department.|她在業務部工作。\n\
departure|The departure was delayed by fog.|出發因霧延誤。\n\
depend|Success depends on hard work.|成功取決於努力。|You can depend on her to keep a secret.|你可以相信她會守密。\n\
dependence|We should reduce our dependence on oil.|我們應減少對石油的依賴。\n\
dependent|Children are dependent on their parents.|孩子依賴父母。|He became dependent on sleeping pills.|他變得依賴安眠藥。\n\
depict|The painting depicts a battle scene.|這幅畫描繪戰爭場面。|The novel depicts her as a cruel woman.|小說把她描寫成殘忍的女人。\n\
depiction|The film is a depiction of modern life.|這電影描繪現代生活。\n\
deplete|We are depleting our resources.|我們正在耗盡資源。\n\
depletion|The depletion of oil is a problem.|石油耗竭是個問題。\n\
deploy|Troops were deployed to the border.|軍隊被部署到邊境。\n\
deport|He was deported to his home country.|他被遣送回國。\n\
deposit|She deposited the money in the bank.|她把錢存進銀行。|You need to pay a deposit on the room.|你需要付房間的訂金。\n\
depress|The bad news depressed me.|壞消息令我沮喪。\n\
depressed|She felt depressed about her job.|她對工作感到沮喪。\n\
depressing|The film was depressing.|這部電影令人沮喪。\n\
depression|She suffered from depression after losing her job.|她失業後得了憂鬱症。|Many people were poor during the Great Depression.|經濟大蕭條時期許多人很窮。\n\
deprivation|Sleep deprivation harms your health.|睡眠不足有害健康。\n\
deprive|The war deprived them of their homes.|戰爭奪走他們的家園。\n\
depth|The lake is ten meters in depth.|湖深十公尺。\n\
deputy|The deputy mayor gave a speech.|副市長發表演說。\n\
derive|Many English words are derived from Latin.|許多英文字源自拉丁文。|She derives great pleasure from reading.|她從閱讀中得到很大的樂趣。\n\
descend|The plane began to descend.|飛機開始下降。\n\
descendant|He is a descendant of the king.|他是國王的後代。\n\
descent|The plane began its descent.|飛機開始下降。\n\
describe|She described him as kind and funny.|她形容他善良又風趣。|Can you describe the man to the police?|你能向警方描述那個人嗎？\n\
description|She gave a description of the thief.|她描述了小偷的樣子。\n\
descriptive|The story is highly descriptive.|這故事描寫生動。\n\
desert|Camels live in the desert.|駱駝住在沙漠。\n\
deserve|You deserve a good rest.|你該好好休息。|She deserves to win the prize.|她得獎當之無愧。\n\
design|The course is designed for beginners.|這門課是為初學者設計的。|The building was designed by a famous architect.|這棟建築由知名建築師設計。\n\
designate|The area was designated as a national park.|這區被指定為國家公園。\n\
designer|She wants to be a fashion designer.|她想當時裝設計師。\n\
desirable|Honesty is a desirable quality.|誠實是值得擁有的特質。\n\
desire|She has a strong desire to succeed.|她有強烈的成功渴望。|His desire for fame led him to lie.|他對名聲的渴望使他說謊。\n\
desk|He is studying at his desk.|他正在書桌前念書。\n\
despair|He gave up in despair.|他絕望地放棄。\n\
desperate|He was desperate for money.|他極需要錢。\n\
desperately|They desperately need food.|他們迫切需要食物。\n\
desperation|He stole food in desperation.|他在絕望中偷了食物。\n\
despise|He despises liars.|他鄙視說謊的人。\n\
despite|Despite the rain, we had fun.|儘管下雨，我們還是玩得很開心。\n\
dessert|We had ice cream for dessert.|我們甜點吃冰淇淋。\n\
destination|Kenting is a popular tourist destination.|墾丁是熱門的觀光目的地。|We reached our destination before dark.|我們天黑前抵達目的地。\n\
destine|They were destined to meet again.|他們注定再相遇。\n\
destined|She was destined for success.|她注定成功。\n\
destiny|She believes in destiny.|她相信命運。\n\
destroy|The village was completely destroyed by the flood.|村莊被洪水徹底摧毀。|Forests are being destroyed at an alarming rate.|森林正以驚人的速度遭到破壞。\n\
destruction|The storm caused great destruction to the town.|暴風雨對小鎮造成嚴重破壞。|The destruction of forests affects the climate.|森林破壞會影響氣候。\n\
destructive|War is a destructive force.|戰爭是毀滅性的力量。\n\
detach|Detach the form and mail it.|把表格撕下寄出。\n\
detail|She described the accident in detail.|她詳細描述意外。|Please pay attention to details.|請注意細節。\n\
detailed|He gave a detailed description.|他給了詳細描述。\n\
detain|Police detained two men.|警方拘留兩名男子。\n\
detect|Dogs can detect smells that humans cannot.|狗能察覺人類聞不到的氣味。|The disease is easy to treat if it is detected early.|這種病若及早發現就容易治療。\n\
detection|Early detection saves lives.|及早發現能救命。\n\
detective|She hired a private detective.|她僱了私家偵探。\n\
detector|The smoke detector went off.|煙霧警報器響了。\n\
detention|He got detention for being late.|他因遲到被留校。\n\
deter|High prices deter customers.|高價使顧客卻步。\n\
detergent|Add some detergent to the water.|在水裡加些清潔劑。\n\
deteriorate|His health is deteriorating.|他的健康正在惡化。\n\
determinant|Diet is a major determinant of health.|飲食是健康的主要決定因素。\n\
determination|She has the determination to succeed.|她有成功的決心。\n\
determine|Your effort determines how far you can go.|你的努力決定你能走多遠。|She was determined to finish the race.|她下定決心要跑完比賽。\n\
detour|We took a detour to avoid traffic.|我們繞路避開塞車。\n\
devastate|The earthquake devastated the town.|地震摧毀了這城鎮。\n\
devastating|The flood was devastating.|洪水造成毀滅性破壞。\n\
devastation|The storm caused great devastation.|暴風雨造成嚴重破壞。\n\
develop|The small village developed into a busy city.|小村莊發展成熱鬧的城市。|She developed an interest in cooking.|她培養出對烹飪的興趣。\n\
developer|He is a software developer.|他是軟體開發者。\n\
development|The development of the city took decades.|這座城市的發展花了數十年。|Play is important for child development.|玩耍對兒童發展很重要。\n\
deviation|It is a deviation from the plan.|這偏離了計畫。\n\
device|Turn off all electronic devices.|關掉所有電子裝置。\n\
devil|Speak of the devil, here he comes.|說曹操曹操到，他來了。\n\
devise|They devised a plan to save money.|他們想出省錢的計畫。\n\
devoid|The desert is devoid of life.|沙漠毫無生命。\n\
devote|She devoted her life to helping the poor.|她一生致力於幫助窮人。|He is devoted to his family.|他深愛家人。\n\
devoted|She is devoted to her children.|她全心愛孩子。\n\
devotion|I admire her devotion to her family.|我欽佩她對家庭的奉獻。\n\
devour|He devoured the whole pizza.|他狼吞虎嚥吃完整個披薩。\n\
dew|The grass was wet with morning dew.|草地被晨露沾濕。\n\
diabetes|Too much sugar can lead to diabetes.|吃太多糖可能導致糖尿病。\n\
diagnose|She was diagnosed with cancer.|她被診斷出癌症。\n\
diagnosis|The doctor made a diagnosis of flu.|醫生診斷為流感。|Early diagnosis can save lives.|早期診斷能救命。\n\
diagnostic|The doctor ordered a diagnostic test.|醫生安排診斷檢查。\n\
diagram|The diagram shows how the engine works.|這圖解說明引擎如何運作。\n\
dial|In an emergency, dial 119.|緊急時撥打 119。\n\
dialect|They speak a local dialect.|他們說地方方言。\n\
dialogue|Read the dialogue aloud.|把對話唸出來。\n\
diameter|The circle is ten centimeters in diameter.|這個圓直徑十公分。\n\
diamond|He gave her a diamond ring.|他送她一只鑽戒。\n\
diaper|He changed the baby's diaper.|他幫寶寶換尿布。\n\
diarrhea|He got diarrhea after eating raw fish.|他吃生魚後腹瀉。\n\
diary|She has kept a diary since she was ten.|她從十歲起就寫日記。\n\
dictate|Don't let others dictate your life.|別讓別人支配你的人生。\n\
dictation|We had a dictation test today.|我們今天考聽寫。\n\
dictator|The dictator was overthrown.|獨裁者被推翻了。\n\
dictatorship|The country lived under a dictatorship.|該國曾處於獨裁統治下。\n\
dictionary|Look up the word in a dictionary.|在字典裡查這個字。\n\
die|He died of cancer.|他死於癌症。|This custom is dying out.|這個習俗正在消失。\n\
diesel|The truck has a diesel engine.|這卡車是柴油引擎。\n\
diet|She is on a diet.|她在節食。|A healthy diet includes a lot of vegetables.|健康的飲食包含許多蔬菜。\n\
dietary|Change your dietary habits.|改變你的飲食習慣。\n\
differ|The two brothers differ in personality.|這兩兄弟個性不同。|Customs differ from country to country.|各國的習俗不同。\n\
difference|There is a big difference between knowing and doing.|知道和做到之間差很多。|Your help made a difference to my life.|你的幫助改變了我的生活。\n\
different|My opinion is different from yours.|我的意見和你不同。|It feels different to live alone.|獨自生活感覺不同。\n\
differentiate|Can you differentiate between the two?|你能區分這兩者嗎？\n\
differently|She thinks differently from me.|她的想法跟我不同。\n\
difficult|It is difficult for me to wake up early.|早起對我很難。|He is in a difficult situation.|他處境艱難。\n\
difficulty|I had difficulty in finding your house.|我很難找到你家。|She answered the questions without difficulty.|她毫無困難地回答問題。\n\
diffusion|The Internet speeds the diffusion of knowledge.|網路加速知識傳播。\n\
dig|The dog dug a hole in the garden.|狗在花園挖了個洞。\n\
digest|Some people cannot digest milk.|有些人無法消化牛奶。\n\
digestion|Walking helps digestion.|散步幫助消化。\n\
digestive|Yogurt is good for the digestive system.|優格對消化系統好。\n\
digit|His phone number has ten digits.|他的電話號碼有十位數。\n\
digital|We live in a digital age.|我們生活在數位時代。\n\
digitally|The photos are stored digitally.|照片以數位方式儲存。\n\
dignified|She remained calm and dignified.|她保持冷靜與莊重。\n\
dignitary|Foreign dignitaries attended the ceremony.|外國政要出席典禮。\n\
dignity|She faced death with dignity.|她有尊嚴地面對死亡。\n\
dilemma|I'm in a dilemma about the job.|我對這工作左右為難。\n\
diligence|His success came from diligence.|他的成功來自勤奮。\n\
diligent|He is a diligent student.|他是勤奮的學生。\n\
diligently|She works diligently every day.|她每天勤奮工作。\n\
dilute|Dilute the juice with water.|用水稀釋果汁。\n\
dim|The light is too dim to read by.|光線太暗無法閱讀。\n\
dime|Such ideas are a dime a dozen.|這種點子到處都是。\n\
dimension|Measure the dimensions of the room.|量一下房間的尺寸。\n\
diminish|His influence has diminished.|他的影響力減弱了。\n\
dimly|The room was dimly lit.|房間燈光昏暗。\n\
dine|We dined out last night.|我們昨晚在外面吃飯。\n\
diner|The diners enjoyed their meals.|用餐的客人吃得很開心。\n\
dining|They ate in the dining room.|他們在飯廳用餐。\n\
dinner|We had fish for dinner.|我們晚餐吃魚。\n\
dinosaur|Dinosaurs died out 65 million years ago.|恐龍在六千五百萬年前滅絕。\n\
dioxide|Plants take in carbon dioxide.|植物吸收二氧化碳。\n\
dip|Dip the bread in the soup.|把麵包沾湯。\n\
diploma|He got his high school diploma.|他拿到高中文憑。\n\
diplomacy|They solved the crisis by diplomacy.|他們以外交解決危機。\n\
diplomat|She worked as a diplomat in Paris.|她在巴黎擔任外交官。\n\
diplomatic|The two countries have diplomatic relations.|兩國有外交關係。\n\
direct|Can you direct me to the station?|你能告訴我怎麼去車站嗎？|The film was directed by Ang Lee.|這部電影由李安執導。\n\
direction|They walked in the direction of the station.|他們朝車站方向走。|He asked me for directions.|他向我問路。\n\
directional|Follow the directional signs.|跟著方向指示牌走。\n\
directive|The ministry issued a new directive.|部裡發布了新指令。\n\
directly|Go directly to the office.|直接去辦公室。\n\
director|He is a famous film director.|他是著名電影導演。\n\
directory|Look up the number in the telephone directory.|在電話簿查號碼。\n\
dirt|He washed the dirt off his hands.|他洗掉手上的泥土。\n\
dirty|He put his dirty clothes in the basket.|他把髒衣服放進籃子。\n\
disability|The building is easy to enter for people with disabilities.|身障人士能輕易進入這棟建築。|She was born with a hearing disability.|她天生有聽力障礙。\n\
disable|The accident disabled him.|意外使他殘障。\n\
disabled|The seats are for the disabled.|這些座位是給身障人士的。\n\
disadvantage|One disadvantage of the job is the low pay.|這份工作的一個缺點是薪水低。|Not speaking English puts him at a disadvantage.|不會說英文讓他處於劣勢。\n\
disagreement|They had a disagreement about money.|他們為錢意見不合。\n\
disappear|The sun disappeared behind the clouds.|太陽消失在雲後。|Many old traditions are disappearing.|許多舊傳統正在消失。\n\
disappearance|Police are investigating her disappearance.|警方在調查她的失蹤。\n\
disappoint|I don't want to disappoint my parents.|我不想讓父母失望。\n\
disappointed|I was disappointed with the result.|我對結果感到失望。\n\
disappointing|The sales were disappointing.|銷售令人失望。\n\
disappointment|To my disappointment, he didn't come.|令我失望的是，他沒來。\n\
disapproval|She shook her head in disapproval.|她不贊同地搖頭。\n\
disapprove|Her parents disapprove of her job.|她父母不贊成她的工作。\n\
disaster|The earthquake was a natural disaster.|地震是天災。\n\
disastrous|The decision had disastrous results.|這決定造成災難性結果。\n\
disbelief|She shook her head in disbelief.|她難以置信地搖頭。\n\
disc|He collects old music discs.|他收集老唱片。\n\
discard|Discard any old medicine.|把舊藥丟掉。\n\
discharge|He was discharged from the hospital.|他出院了。\n\
disciple|He was a disciple of Confucius.|他是孔子的弟子。\n\
disciplinary|The school took disciplinary action.|學校採取懲戒行動。\n\
discipline|Learning music takes discipline.|學音樂需要紀律。\n\
disclose|She refused to disclose her age.|她拒絕透露年齡。\n\
disclosure|The disclosure of the secret shocked all.|祕密的揭露震驚眾人。\n\
discomfort|You may feel some discomfort in your arm.|你的手臂可能會有些不舒服。|His question caused her discomfort.|他的問題讓她不自在。\n\
disconnect|Disconnect the computer from the power.|拔掉電腦電源。\n\
discontent|There was discontent with the new rules.|大家對新規則不滿。\n\
discount|Students get a 10% discount on tickets.|學生購票打九折。\n\
discourage|High prices discourage people from buying.|高價使人不想買。\n\
discouragement|He overcame many discouragements.|他克服許多挫折。\n\
discouraging|The results were discouraging.|結果令人氣餒。\n\
discourse|He studies political discourse.|他研究政治論述。\n\
discover|Scientists discovered a new planet.|科學家發現一顆新行星。|I discovered that I had lost my key.|我發現鑰匙不見了。\n\
discovery|The discovery of gold brought many people here.|發現金礦吸引許多人來此。|He made an important discovery in physics.|他在物理學有重要發現。\n\
discreet|Be discreet about the matter.|這件事要謹慎保密。\n\
discrepancy|There is a discrepancy between the two reports.|兩份報告有出入。\n\
discretion|Tips are given at your discretion.|小費由你自行決定。\n\
discriminate|It is wrong to discriminate against women.|歧視女性是錯的。\n\
discrimination|The law forbids discrimination against women.|法律禁止歧視女性。|She faced racial discrimination at work.|她在職場遭受種族歧視。\n\
discuss|I discussed the problem with my teacher.|我和老師討論這個問題。|We discussed where to go for vacation.|我們討論去哪裡度假。\n\
discussion|We had a discussion about the trip.|我們討論了旅行。|The plan is still under discussion.|這個計畫仍在討論中。\n\
disease|He suffers from heart disease.|他有心臟病。\n\
disgrace|He brought disgrace on his family.|他讓家人蒙羞。\n\
disguise|He disguised himself as an old man.|他假扮成老人。|The failure was a blessing in disguise.|那次失敗是因禍得福。\n\
disgust|He turned away in disgust.|他厭惡地轉過頭去。\n\
disgusting|The food tasted disgusting.|食物難吃得噁心。\n\
dish|It's your turn to wash the dishes.|輪到你洗碗了。\n\
dishonest|It is dishonest to cheat.|作弊是不誠實的。\n\
dishwasher|Put the plates in the dishwasher.|把盤子放進洗碗機。\n\
disintegrate|The plane disintegrated in the air.|飛機在空中解體。\n\
disinterested|We need a disinterested judge.|我們需要公正的裁判。\n\
disk|Save the file on the hard disk.|把檔案存在硬碟。\n\
dislike|She has a strong dislike for loud music.|她非常不喜歡吵鬧的音樂。|I dislike being told what to do.|我不喜歡別人指使我。\n\
dislocated|He has a dislocated shoulder.|他肩膀脫臼。\n\
dismantle|He dismantled the engine.|他拆解引擎。\n\
dismay|To my dismay, the shop was closed.|令我失望的是，店關了。\n\
dismiss|The teacher dismissed the class early.|老師提早下課。|He was dismissed from his job for being late too often.|他因為太常遲到被解僱。\n\
disorder|She is being treated for an eating disorder.|她正在接受飲食失調的治療。|The room was in complete disorder.|房間亂成一團。\n\
dispatch|Troops were dispatched to the area.|部隊被派往該區。\n\
dispel|The report dispelled our doubts.|這報告消除我們的疑慮。\n\
dispensable|No one is dispensable in this team.|這團隊沒有人是可有可無的。\n\
dispense|The machine dispenses drinks.|這機器販賣飲料。\n\
disperse|The police dispersed the crowd.|警方驅散人群。\n\
displace|The flood displaced thousands of people.|洪水使數千人流離失所。\n\
displacement|The war caused the displacement of millions.|戰爭造成數百萬人流離失所。\n\
display|Her paintings are on display in the hall.|她的畫在大廳展示。|The shop displays its goods in the window.|商店把商品陳列在櫥窗。\n\
disposable|Avoid using disposable cups.|避免使用免洗杯。\n\
disposal|Waste disposal is a big problem.|廢棄物處理是大問題。\n\
dispose|How do you dispose of old batteries?|你怎麼處理舊電池？\n\
disposition|She has a cheerful disposition.|她性情開朗。\n\
disproportionately|The tax disproportionately affects the poor.|這稅對窮人影響特別大。\n\
dispute|They are in dispute over the land.|他們為了土地起爭執。|The dispute between the two countries continues.|兩國的爭端仍在持續。\n\
disqualify|He was disqualified from the race.|他被取消比賽資格。\n\
disregard|He showed total disregard for safety.|他完全漠視安全。\n\
disrupt|The storm disrupted train service.|暴風雨中斷了火車服務。\n\
disruption|The strike caused disruption to flights.|罷工造成班機中斷。\n\
dissatisfaction|She expressed dissatisfaction with the service.|她對服務表達不滿。\n\
dissatisfied|She was dissatisfied with the service.|她對服務不滿意。\n\
dissent|No one voiced dissent.|沒有人表達異議。\n\
dissimilar|The two cases are not dissimilar.|兩個案例差不多。\n\
dissolve|Sugar dissolves in water.|糖溶於水。\n\
dissuade|I dissuaded him from quitting.|我勸他別辭職。\n\
distance|We could see the mountains in the distance.|我們看得見遠方的山。|Keep a safe distance from the car ahead.|和前車保持安全距離。\n\
distant|She dreams of distant lands.|她夢想遙遠的國度。\n\
distantly|We are distantly related.|我們是遠親。\n\
distinct|The two ideas are quite distinct.|這兩個想法截然不同。\n\
distinction|There is a clear distinction between them.|兩者之間有明顯區別。\n\
distinctive|The fruit has a distinctive smell.|這水果有獨特的氣味。\n\
distinctively|The house has a distinctively Chinese style.|這房子有獨特的中國風。\n\
distinctly|I distinctly remember locking the door.|我清楚記得有鎖門。\n\
distinguish|Can you distinguish right from wrong?|你能分辨是非嗎？|It's hard to distinguish between the twins.|很難分辨這對雙胞胎。\n\
distinguished|He is a distinguished scientist.|他是傑出的科學家。\n\
distort|The report distorted the facts.|這報導扭曲事實。\n\
distract|The noise distracted me from my work.|噪音讓我無法專心工作。|Don't distract the driver.|不要讓駕駛分心。\n\
distraction|I need to work without distraction.|我需要不受干擾地工作。\n\
distress|The news caused her great distress.|這消息令她非常難過。\n\
distribute|Volunteers distributed food to the homeless.|志工把食物分發給遊民。|The money was distributed among five schools.|這筆錢分配給五所學校。\n\
distribution|The distribution of wealth is unequal.|財富分配不均。|The map shows the distribution of rainfall.|地圖顯示降雨的分布。\n\
district|The office is in the business district.|辦公室在商業區。\n\
distrust|She has a deep distrust of strangers.|她非常不信任陌生人。\n\
disturb|I'm sorry to disturb you.|抱歉打擾你。|I was disturbed by the noise next door.|隔壁的噪音打擾到我。\n\
disturbance|We apologize for any disturbance to your sleep.|很抱歉打擾您的睡眠。|The noise caused a disturbance in the library.|噪音在圖書館造成騷動。\n\
disturbing|The film contains disturbing scenes.|這電影含有令人不安的畫面。\n\
ditch|The car ran into a ditch.|車子衝進水溝。\n\
dive|She dived into the pool.|她跳進泳池。\n\
diver|The divers found an old ship.|潛水員發現一艘古船。\n\
diverse|Taiwan has a diverse culture.|臺灣有多元的文化。\n\
diversify|The farm diversified into tourism.|這農場多角化經營觀光。\n\
diversion|Movies provide a diversion from work.|電影讓人從工作中轉移注意力。\n\
diversity|The city is famous for its cultural diversity.|這座城市以文化多元聞名。|We must protect the diversity of plants and animals.|我們必須保護動植物的多樣性。\n\
divert|Traffic was diverted to another road.|車流改道至另一條路。\n\
divide|Divide the cake into eight pieces.|把蛋糕切成八塊。|The money was divided among the children.|錢分給了孩子們。\n\
dividend|Hard work will pay dividends.|努力會有回報。\n\
divine|They prayed for divine help.|他們祈求神助。\n\
divinity|People believed in the king's divinity.|人們相信國王的神性。\n\
division|Division of labor makes work faster.|分工讓工作更快。\n\
divorce|His parents got divorced last year.|他父母去年離婚。\n\
dizziness|The drug may cause dizziness.|這藥可能引起頭暈。\n\
dizzy|I felt dizzy when I stood up.|我站起來時頭暈。\n\
do|I have nothing to do with it.|這件事和我無關。|Exercise will do you good.|運動對你有好處。\n\
dock|The ship docked at Keelung.|船停靠在基隆。\n\
doctor|You should see a doctor.|你該去看醫生。\n\
doctoral|She is a doctoral student.|她是博士生。\n\
doctorate|She has a doctorate in physics.|她有物理博士學位。\n\
doctrine|It is a religious doctrine.|這是宗教教義。\n\
document|Please sign the document at the bottom.|請在文件底部簽名。|The film documents the lives of local farmers.|這部片記錄當地農夫的生活。\n\
documentary|I watched a documentary about whales.|我看了鯨魚紀錄片。\n\
dodge|He dodged the ball.|他閃開了球。\n\
dog|He walks the dog every morning.|他每天早上遛狗。\n\
doll|The girl is playing with her doll.|女孩正在玩洋娃娃。\n\
dollar|This book costs ten dollars.|這本書十美元。\n\
dolphin|Dolphins are intelligent animals.|海豚是聰明的動物。\n\
domain|History is his domain.|歷史是他的領域。\n\
dome|The church has a golden dome.|教堂有金色圓頂。\n\
domestic|He took a domestic flight.|他搭國內班機。\n\
domesticate|Dogs were domesticated long ago.|狗很久以前就被馴養。\n\
dominance|The team kept its dominance.|這隊保持優勢。\n\
dominant|English is the dominant language here.|英語是這裡的主要語言。\n\
dominate|Big companies dominate the market.|大公司主宰市場。\n\
donate|He donated money to charity.|他捐錢給慈善機構。\n\
donation|She made a donation to the hospital.|她捐款給醫院。|Organ donation saves lives.|器官捐贈能拯救生命。\n\
done|Are you done with the book?|那本書你看完了嗎？\n\
donkey|He rode a donkey up the hill.|他騎驢上山。\n\
donor|The blood donor saved his life.|捐血者救了他的命。\n\
doodle|He doodled during class.|他上課時塗鴉。\n\
doom|The plan was doomed to failure.|這計畫注定失敗。\n\
door|Someone is knocking at the door.|有人在敲門。\n\
doorway|She stood in the doorway.|她站在門口。\n\
dormitory|She lives in the school dormitory.|她住在學校宿舍。\n\
dosage|Don't exceed the recommended dosage.|別超過建議劑量。\n\
dose|Take a small dose of the medicine.|服用小劑量的藥。\n\
dot|The train left at nine on the dot.|火車九點整準時離開。\n\
double|The price has doubled in a year.|價格一年內漲了一倍。\n\
doubt|There is no doubt that he will win.|他無疑會贏。|I have doubts about his story.|我懷疑他的說法。\n\
doubtful|I'm doubtful about his promise.|我對他的承諾存疑。|It is doubtful whether they will win.|他們會不會贏很難說。\n\
doubtfully|He shook his head doubtfully.|他懷疑地搖頭。\n\
doubtless|He will doubtless be late.|他肯定會遲到。\n\
dough|Leave the dough to rise for an hour.|讓麵團發酵一小時。\n\
doughnut|He bought a box of doughnuts.|他買了一盒甜甜圈。\n\
dove|The dove is a symbol of peace.|鴿子是和平的象徵。\n\
down|Our car broke down on the way home.|我們的車在回家路上拋錨了。\n\
download|You can download the file for free.|你可以免費下載這檔案。\n\
downside|The downside of the job is the long hours.|這工作的缺點是工時長。\n\
downstairs|He ran downstairs to open the door.|他跑下樓開門。\n\
downtown|She works downtown.|她在市中心工作。\n\
downward|Sales are on a downward trend.|銷售呈下降趨勢。\n\
dowry|Her family paid a large dowry.|她家給了豐厚的嫁妝。\n\
doze|He dozed off in class.|他上課打瞌睡。\n\
dozen|I bought a dozen eggs.|我買了一打蛋。\n\
draft|This is only a rough draft.|這只是草稿。\n\
drag|He dragged the heavy box across the floor.|他拖著沉重的箱子過地板。\n\
dragon|We watched the dragon boat race.|我們看了龍舟賽。\n\
dragonfly|A dragonfly flew over the pond.|一隻蜻蜓飛過池塘。\n\
drain|The long meeting drained my energy.|漫長的會議耗盡我的精力。\n\
drainage|The city has a good drainage system.|這城市排水系統良好。\n\
drama|She stars in a TV drama.|她主演電視劇。\n\
dramatic|There was a dramatic change in the weather.|天氣有劇烈的變化。\n\
dramatically|Sales have increased dramatically.|銷售大幅增加。\n\
drastic|We need to take drastic action.|我們需要採取激烈行動。\n\
drastically|The price was drastically reduced.|價格大幅降低。\n\
draught|There is a cold draught from the window.|窗戶有冷風灌進來。\n\
draw|The poster drew everyone's attention.|那張海報吸引了大家的注意。\n\
drawback|The main drawback is the price.|主要缺點是價格。\n\
drawer|The keys are in the top drawer.|鑰匙在最上面的抽屜。\n\
drawing|The child made a drawing of her family.|那孩子畫了一張全家圖。\n\
dread|I dread going to the dentist.|我很怕看牙醫。\n\
dreadful|It was a dreadful mistake.|那是可怕的錯誤。\n\
dream|She dreams of becoming a pilot.|她夢想當機師。|I had a dream about you.|我夢見你。\n\
dreamer|He has always been a dreamer.|他一直是夢想家。\n\
dreary|It was a cold, dreary day.|那是寒冷陰沉的一天。\n\
dress|She was dressed in white.|她穿白色衣服。|He dressed up for the party.|他為派對盛裝打扮。\n\
dresser|He is a sharp dresser.|他穿著很講究。\n\
dressing|I'd like Italian dressing on my salad.|我的沙拉要義式醬。\n\
drift|The boat drifted out to sea.|船漂向大海。\n\
drill|We have a fire drill every month.|我們每個月有消防演習。\n\
drink|Would you like something to drink?|你想喝點什麼嗎？\n\
drinker|He is a heavy drinker.|他酒喝得很兇。\n\
drip|Water dripped from the ceiling.|水從天花板滴下來。\n\
drive|He drove me to the airport.|他開車送我去機場。|The noise is driving me crazy.|噪音快把我逼瘋。\n\
driver|The taxi driver was friendly.|計程車司機很友善。\n\
driverless|Driverless cars may be common soon.|無人車可能很快普及。\n\
driveway|He parked in the driveway.|他把車停在自家車道。\n\
drizzle|It was drizzling when we left.|我們離開時下著毛毛雨。\n\
drop|She dropped by my office.|她順道來我辦公室。|There was a drop in temperature.|氣溫下降。\n\
droplet|The virus spreads through droplets.|病毒透過飛沫傳播。\n\
dropout|He was a high school dropout.|他高中輟學。\n\
drought|The drought destroyed the crops.|乾旱摧毀了農作物。\n\
drown|He nearly drowned in the river.|他差點在河裡溺水。\n\
drowsiness|This medicine may cause drowsiness.|這藥可能使人想睡。\n\
drowsy|The medicine made me drowsy.|這藥讓我昏昏欲睡。\n\
drug|He was arrested for selling drugs.|他因販毒被捕。|The drug is used to treat cancer.|這種藥用來治療癌症。\n\
drugstore|You can buy aspirin at the drugstore.|你可以在藥妝店買到阿斯匹靈。\n\
drum|He plays the drums in a band.|他在樂團打鼓。\n\
drummer|He is the drummer in the band.|他是樂團鼓手。\n\
drunk|He got drunk at the party.|他在派對上喝醉了。|Drunk driving is a serious crime.|酒駕是嚴重的犯罪。\n\
dry|Dry your hair before going out.|出門前把頭髮吹乾。\n\
dryer|She dried her hair with a hair dryer.|她用吹風機吹乾頭髮。\n\
dual|She has dual citizenship.|她有雙重國籍。\n\
dubious|I'm dubious about his claims.|我懷疑他的說法。\n\
duck|He ducked his head to avoid the ball.|他低頭閃球。\n\
due|The game was canceled due to heavy rain.|比賽因大雨取消。|The report is due on Friday.|報告星期五要交。\n\
dull|The lesson was dull.|這堂課很乏味。\n\
dumb|It was a dumb question.|那是個笨問題。\n\
dump|Don't dump garbage in the river.|不要把垃圾倒進河裡。\n\
dumpling|We eat rice dumplings on Dragon Boat Festival.|我們端午節吃粽子。\n\
durability|The bag is known for its durability.|這包包以耐用聞名。\n\
durable|The shoes are strong and durable.|這鞋子堅固耐用。\n\
duration|He slept for the duration of the flight.|他整趟飛行都在睡。\n\
during|Don't talk during the movie.|看電影時不要講話。\n\
dusk|The park closes at dusk.|公園黃昏時關門。\n\
dust|The books were covered with dust.|書上滿是灰塵。\n\
dusty|The old books were dusty.|舊書布滿灰塵。\n\
duty|It is our duty to protect the weak.|保護弱者是我們的責任。|The nurse is on duty tonight.|護理師今晚值班。\n\
dwarf|The church is dwarfed by skyscrapers.|教堂在摩天大樓旁顯得矮小。\n\
dwell|Don't dwell on the past.|不要老想著過去。\n\
dweller|City dwellers need more parks.|都市居民需要更多公園。\n\
dwelling|Ancient cave dwellings were found here.|這裡發現古代穴居遺址。\n\
dye|She dyed her hair red.|她把頭髮染紅。\n\
dynamic|She is a dynamic leader.|她是有活力的領導者。\n\
dynasty|Poetry flourished in the Tang Dynasty.|詩歌在唐朝興盛。\n\
e-book|I prefer paper books to e-books.|我喜歡紙本書勝過電子書。\n\
e-commerce|E-commerce is growing fast.|電子商務成長很快。\n\
e-mail|Please contact me by e-mail.|請用電子郵件聯絡我。\n\
each|They help each other.|他們互相幫助。\n\
eager|She is eager to learn English.|她很想學英文。\n\
eagerly|The fans eagerly awaited the singer.|歌迷熱切等待歌手。\n\
eagle|The eagle caught a fish.|老鷹抓到一條魚。\n\
ear|She whispered in my ear.|她在我耳邊低語。\n\
early|He learned to swim at an early age.|他很小就學會游泳。\n\
earn|He earns his living by writing.|他以寫作為生。|She earned the respect of her students.|她贏得學生的尊敬。\n\
earner|She is the main earner in the family.|她是家裡主要賺錢的人。\n\
earnest|He made an earnest request.|他提出誠懇的請求。\n\
earnestly|He spoke earnestly about the problem.|他認真地談這問題。\n\
earnings|His earnings doubled last year.|他去年收入加倍。\n\
earphone|He put on his earphones to listen to music.|他戴上耳機聽音樂。\n\
earrings|She wore a pair of pearl earrings.|她戴著一副珍珠耳環。\n\
earth|The earth moves around the sun.|地球繞著太陽轉。\n\
earthly|There is no earthly reason to worry.|完全沒理由擔心。\n\
earthquake|A strong earthquake hit the island.|強震侵襲這座島。\n\
earthy|The tea has an earthy taste.|這茶有泥土味。\n\
ease|He passed the test with ease.|他輕鬆通過考試。|I feel at ease with her.|我和她在一起很自在。\n\
easily|He makes friends easily.|他很容易交到朋友。\n\
east|The sun rises in the east.|太陽從東邊升起。\n\
eastern|Hualien is in eastern Taiwan.|花蓮在臺灣東部。\n\
easy|This book is easy to read.|這本書很容易讀。|Take it easy.|放輕鬆。\n\
eat|We often eat out on Sundays.|我們週日常外食。\n\
eater|My son is a picky eater.|我兒子很挑食。\n\
eatery|It is a popular eatery.|那是受歡迎的小餐館。\n\
eccentric|He is an eccentric old man.|他是個古怪的老人。\n\
echo|His voice echoed in the cave.|他的聲音在洞中迴響。\n\
eclipse|We watched the solar eclipse.|我們觀看日蝕。\n\
eco-friendly|They sell eco-friendly products.|他們賣環保產品。\n\
ecological|Oil spills cause ecological disasters.|漏油造成生態災難。\n\
ecologist|Ecologists study living things and their environment.|生態學家研究生物及其環境。\n\
ecology|The dam changed the river's ecology.|水壩改變了河川生態。\n\
economic|The country faces an economic crisis.|這國家面臨經濟危機。\n\
economical|This car is economical to run.|這車開起來很省錢。\n\
economically|She is economically independent.|她經濟獨立。\n\
economics|He studied economics in college.|他大學念經濟學。\n\
economist|Economists predict that prices will rise.|經濟學家預測物價會上漲。\n\
economy|The economy is growing slowly.|經濟緩慢成長。\n\
ecosystem|Pollution harms the marine ecosystem.|汙染傷害海洋生態系。\n\
edge|He sat on the edge of the bed.|他坐在床邊。|The town is on the edge of a forest.|小鎮在森林邊緣。\n\
edible|These mushrooms are edible.|這些蘑菇可食用。\n\
edit|She edited the video.|她剪輯影片。\n\
edition|This is a limited edition watch.|這是限量版手錶。\n\
editor|He wrote a letter to the editor.|他寫了一封讀者投書。\n\
editorial|I read the editorial in the paper.|我讀報紙社論。\n\
educate|We need to educate the public about recycling.|我們需要教育大眾資源回收。|She was educated at a local school.|她在當地學校受教育。\n\
educated|She is a well-educated woman.|她受過良好教育。\n\
education|Everyone has the right to education.|人人都有受教權。|She received her education in England.|她在英國受教育。\n\
educational|The program is both fun and educational.|這節目既有趣又有教育意義。\n\
educator|She is a respected educator.|她是受敬重的教育家。\n\
effect|Coffee has little effect on me.|咖啡對我沒什麼影響。|The new law comes into effect next month.|新法下個月生效。\n\
effective|This medicine is effective against headaches.|這種藥對頭痛有效。|We need a more effective way to learn.|我們需要更有效的學習方法。\n\
effectively|Learn to use your time effectively.|學著有效利用時間。\n\
effectiveness|They tested the effectiveness of the drug.|他們測試這藥的效果。\n\
efficiency|The new system improves efficiency.|新系統提升效率。\n\
efficient|LED lights are more efficient than old bulbs.|LED 燈比舊燈泡更有效率。|She is efficient at organizing events.|她辦活動很有效率。\n\
efficiently|She works quickly and efficiently.|她工作又快又有效率。\n\
effort|She made an effort to smile.|她努力擠出笑容。|Success comes from years of effort.|成功來自多年的努力。\n\
effortlessly|She effortlessly won the race.|她輕鬆贏得比賽。\n\
egg|I had two eggs for breakfast.|我早餐吃了兩顆蛋。\n\
eggplant|I don't like eggplant.|我不喜歡茄子。\n\
ego|He has a big ego.|他很自負。\n\
either|You can have either tea or coffee.|你可以喝茶或咖啡。\n\
elaborate|Could you elaborate on your idea?|你可以詳細說明你的想法嗎？|They made elaborate plans for the wedding.|他們為婚禮做了精心的計畫。\n\
elaborately|The hall was elaborately decorated.|大廳精心裝飾。\n\
elastic|The pants have an elastic waistband.|這褲子有鬆緊腰帶。\n\
elbow|He elbowed his way through the crowd.|他用手肘擠過人群。\n\
elder|We should respect our elders.|我們應該尊敬長輩。\n\
elderly|We should respect the elderly.|我們應該尊敬長者。\n\
elect|They elected her as class leader.|他們選她當班長。\n\
election|He won the election by a small margin.|他以些微差距贏得選舉。\n\
elective|I took music as an elective course.|我選修音樂。\n\
electric|He drives an electric car.|他開電動車。\n\
electrical|The fire was caused by an electrical fault.|火災由電線故障引起。\n\
electrician|Call an electrician to fix the lights.|叫電工來修燈。\n\
electricity|Turn off the lights to save electricity.|關燈省電。\n\
electromagnetic|Light is an electromagnetic wave.|光是電磁波。\n\
electronic|She bought an electronic dictionary.|她買了電子字典。\n\
electronics|Taiwan's electronics industry is world-famous.|臺灣的電子業世界聞名。\n\
elegant|She wore an elegant dress.|她穿著優雅的洋裝。\n\
element|Trust is an essential element of friendship.|信任是友誼的必要元素。|There is an element of risk in every sport.|每項運動都有一些風險。\n\
elementary|She teaches at an elementary school.|她在小學教書。\n\
elephant|Elephants are killed for their tusks.|大象因象牙而遭獵殺。\n\
elevate|Elevate your injured leg.|把受傷的腿抬高。\n\
elevation|The town is at an elevation of 2,000 meters.|這小鎮海拔兩千公尺。\n\
elevator|Take the elevator to the tenth floor.|搭電梯到十樓。\n\
eligible|You are eligible for a discount.|你有資格享折扣。\n\
eliminate|We should eliminate waste from our daily lives.|我們應該消除日常生活中的浪費。|The team was eliminated in the first round.|那支隊伍第一輪就被淘汰。\n\
elite|He went to an elite school.|他念菁英學校。\n\
eloquence|She spoke with eloquence.|她說話很有口才。\n\
eloquent|She gave an eloquent speech.|她發表動人的演說。\n\
else|What else do you need?|你還需要什麼？\n\
elsewhere|Let's look elsewhere.|我們去別處看看。\n\
email|I'll send you an email tonight.|我今晚寄電子郵件給你。\n\
embargo|They put an embargo on arms.|他們實施武器禁運。\n\
embark|She embarked on a new career.|她展開新事業。\n\
embarrass|His joke embarrassed her.|他的玩笑讓她尷尬。\n\
embarrassed|I was embarrassed about my mistake.|我為我的錯誤感到尷尬。\n\
embarrassing|It was an embarrassing moment.|那是尷尬的時刻。\n\
embarrassment|He turned red with embarrassment.|他尷尬得臉紅。\n\
embassy|He works at the French Embassy.|他在法國大使館工作。\n\
embed|The bullet was embedded in the wall.|子彈嵌在牆裡。\n\
embody|He embodies the spirit of the team.|他體現團隊精神。\n\
embrace|They embraced the new technology.|他們欣然接受新科技。\n\
embryo|The embryo grows inside the egg.|胚胎在蛋裡成長。\n\
emerge|The sun emerged from behind the clouds.|太陽從雲後露出來。|New problems emerged during the meeting.|會議中出現了新的問題。\n\
emergence|The emergence of the Internet changed everything.|網路的興起改變一切。\n\
emergency|In case of emergency, break the glass.|緊急時請打破玻璃。|The plane made an emergency landing.|飛機緊急降落。\n\
emigrant|Many emigrants left Ireland for America.|許多移民離開愛爾蘭前往美國。\n\
emigrate|They emigrated from Ireland to America.|他們從愛爾蘭移民到美國。\n\
emigration|The famine caused mass emigration.|饑荒引發大規模移民。\n\
emission|We must cut carbon emissions.|我們必須減少碳排放。\n\
emit|The factory emits smoke.|工廠排放煙霧。\n\
emotion|He finds it hard to control his emotions.|他很難控制情緒。|She spoke without any emotion.|她說話不帶任何情緒。\n\
emotional|She became emotional during the speech.|她演講時情緒激動。|Children need emotional support from their parents.|孩子需要父母的情感支持。\n\
emotionally|She is emotionally attached to the house.|她對這房子有感情。\n\
empathy|Good doctors show empathy for their patients.|好醫生對病人有同理心。\n\
emperor|The emperor ruled for sixty years.|皇帝統治了六十年。\n\
emphasis|The school puts emphasis on teamwork.|學校重視團隊合作。|He repeated the word for emphasis.|他重複那個字以示強調。\n\
emphasize|She emphasized the need for change.|她強調改變的必要。|He emphasized that safety comes first.|他強調安全第一。\n\
emphatic|She was emphatic about safety.|她對安全很堅持。\n\
empire|The Roman Empire lasted for centuries.|羅馬帝國延續了數百年。\n\
empirical|There is no empirical evidence for this.|這沒有實證證據。\n\
employ|The factory employs 500 people.|這工廠僱用五百人。\n\
employee|The company has 200 employees.|公司有兩百名員工。\n\
employer|Her employer gave her a raise.|雇主幫她加薪。\n\
employment|She is looking for employment.|她正在找工作。\n\
empress|She became empress of China.|她成為中國的女皇。\n\
emptiness|He felt a deep emptiness.|他感到深深的空虛。\n\
empty|The room was completely empty.|房間完全是空的。\n\
enable|The app enables users to learn at their own pace.|這個應用程式讓使用者能照自己的步調學習。|A scholarship enabled her to go to college.|獎學金讓她能上大學。\n\
enact|The government enacted a new law.|政府制定新法。\n\
enchant|We were enchanted by the scenery.|我們被風景迷住。\n\
enclose|I enclosed a photo with the letter.|我隨信附上照片。\n\
encompass|The course encompasses many topics.|這課程涵蓋許多主題。\n\
encounter|We encountered many difficulties on the way.|我們在途中遇到許多困難。|I had an encounter with a bear in the woods.|我在森林裡遇到一隻熊。\n\
encourage|My teacher encouraged me to join the contest.|老師鼓勵我參加比賽。|She was encouraged by the good news.|好消息讓她受到鼓舞。\n\
encouragement|Thank you for your encouragement.|謝謝你的鼓勵。\n\
encouraging|The news is encouraging.|這消息令人振奮。\n\
encyclopedia|My dad is a walking encyclopedia.|我爸是活字典。\n\
end|The story ends with a wedding.|故事以婚禮結束。|He ended up in the hospital.|他最後進了醫院。\n\
endanger|Pollution endangers wildlife.|汙染危害野生動物。\n\
endeavor|She endeavored to help everyone.|她努力幫助每個人。\n\
ending|The story has a happy ending.|故事有圓滿結局。\n\
endless|The possibilities are endless.|可能性無窮無盡。\n\
endlessly|He talked endlessly about himself.|他沒完沒了地談自己。\n\
endorse|The star endorsed the product.|明星代言這產品。\n\
endorsement|She won the endorsement of the mayor.|她獲得市長支持。\n\
endow|She is endowed with musical talent.|她天生有音樂才華。\n\
endowment|The college has a large endowment.|這大學有大筆捐贈基金。\n\
endurance|Running a marathon tests your endurance.|跑馬拉松考驗耐力。\n\
endure|She endured great pain without complaining.|她忍受極大的痛苦而沒有抱怨。|I can't endure listening to that noise.|我無法忍受聽那個噪音。\n\
enemy|He made many enemies.|他樹敵很多。\n\
energetic|She is young and energetic.|她年輕有活力。\n\
energy|Children are full of energy.|孩子充滿活力。|Turn off the lights to save energy.|關燈以節省能源。\n\
enforce|The police enforce the law.|警察執行法律。\n\
enforcement|Law enforcement officers arrived quickly.|執法人員很快抵達。\n\
engage|Many students engage in volunteer work.|許多學生從事志工服務。|A good teacher knows how to engage students.|好老師知道如何吸引學生投入。\n\
engagement|They announced their engagement.|他們宣布訂婚。\n\
engine|Turn off the engine.|關掉引擎。\n\
engineer|Her father is a software engineer.|她爸爸是軟體工程師。\n\
engineering|She studies civil engineering.|她念土木工程。\n\
enhance|Good lighting enhances the room.|好的燈光為房間加分。\n\
enhancement|The phone has several enhancements.|這手機有幾項改進。\n\
enjoy|I enjoy listening to music.|我喜歡聽音樂。|Did you enjoy yourself at the party?|你在派對玩得開心嗎？\n\
enjoyable|We had an enjoyable evening.|我們度過愉快的晚上。\n\
enjoyment|He reads for enjoyment.|他為了樂趣而閱讀。\n\
enlarge|I'd like to enlarge this photo.|我想放大這張照片。\n\
enlargement|The enlargement of the airport cost a lot.|機場擴建花費很多。\n\
enlighten|Can you enlighten me on this?|你能為我解釋這點嗎？\n\
enlightenment|He seeks spiritual enlightenment.|他尋求心靈的啟發。\n\
enlist|He enlisted in the army.|他入伍從軍。\n\
enormous|The project was an enormous success.|這計畫非常成功。\n\
enormously|Prices vary enormously.|價格差異極大。\n\
enough|He is old enough to drive.|他年紀夠大可以開車了。\n\
enrich|Reading enriches our lives.|閱讀豐富我們的生活。\n\
enrichment|Travel brings enrichment to life.|旅行豐富人生。\n\
enroll|She enrolled in a cooking class.|她報名烹飪課。\n\
enrollment|School enrollment has dropped.|學校入學人數下降。\n\
enslave|Many Africans were enslaved.|許多非洲人被奴役。\n\
ensue|An argument ensued.|接著發生爭吵。\n\
ensure|Please ensure that all the windows are closed.|請確認所有窗戶都關好。|Hard work doesn't always ensure success.|努力不一定保證成功。\n\
entail|The job entails a lot of travel.|這工作需要常出差。\n\
enter|He entered into an agreement with them.|他和他們達成協議。|Knock before you enter the room.|進房間前先敲門。\n\
enterprise|He runs a small enterprise.|他經營小型企業。\n\
entertain|She entertained the kids with stories.|她講故事逗孩子開心。|The clown entertained the crowd.|小丑娛樂了群眾。\n\
entertainment|The city offers all kinds of entertainment.|這座城市有各種娛樂。|He played the guitar for our entertainment.|他彈吉他娛樂我們。\n\
enthusiasm|She has great enthusiasm for music.|她對音樂充滿熱忱。\n\
enthusiastic|She is enthusiastic about her new job.|她對新工作充滿熱忱。|The singer received an enthusiastic welcome.|那位歌手受到熱烈歡迎。\n\
enthusiastically|The crowd cheered enthusiastically.|群眾熱烈歡呼。\n\
entire|I spent the entire day in bed.|我整天躺在床上。\n\
entirely|It is not entirely his fault.|這不完全是他的錯。\n\
entirety|I read the book in its entirety.|我把整本書讀完了。\n\
entitle|You are entitled to a refund.|你有權要求退款。\n\
entity|The company is a separate legal entity.|公司是獨立的法人。\n\
entrance|I'll meet you at the entrance to the park.|我在公園入口等你。|She passed the entrance exam.|她通過入學考試。\n\
entrepreneur|He is a young entrepreneur.|他是年輕企業家。\n\
entry|No entry without a ticket.|無票不得入場。\n\
envelope|She put the letter in an envelope.|她把信放進信封。\n\
enviable|She is in an enviable position.|她的處境令人羨慕。\n\
envious|She is envious of my new phone.|她羨慕我的新手機。\n\
enviously|He looked enviously at my new bike.|他羨慕地看著我的新腳踏車。\n\
environment|We should all do our part to protect the environment.|我們都該盡力保護環境。|A quiet environment helps students learn.|安靜的環境有助於學生學習。\n\
environmental|Plastic causes environmental problems.|塑膠造成環境問題。\n\
environmentalist|Environmentalists oppose the dam.|環保人士反對水壩。\n\
environmentally|These bags are environmentally friendly.|這些袋子很環保。\n\
envisage|I can't envisage living without music.|我無法想像沒有音樂的生活。\n\
envision|He envisioned a world without war.|他想像沒有戰爭的世界。\n\
envy|I envy your freedom.|我羨慕你的自由。\n\
enzyme|Enzymes help us digest food.|酵素幫助我們消化食物。\n\
epic|The film tells an epic story.|這電影講史詩般的故事。\n\
epidemic|The epidemic spread quickly.|疫情迅速蔓延。\n\
episode|I watched the first episode.|我看了第一集。\n\
equal|All people are equal before the law.|法律之前人人平等。\n\
equality|They fight for gender equality.|他們為性別平等奮鬥。\n\
equalize|Education helps equalize opportunities.|教育有助於機會均等。\n\
equally|Both skills are equally important.|兩種技能同樣重要。\n\
equate|Don't equate money with happiness.|別把金錢等同快樂。\n\
equation|He solved the equation quickly.|他很快解出方程式。\n\
equator|The country lies on the equator.|這國家位在赤道上。\n\
equip|The classroom is equipped with a large screen.|教室配有大螢幕。|Education equips us for the future.|教育使我們為未來做好準備。\n\
equipment|The gym has all kinds of equipment.|健身房有各式各樣的器材。|The camera is a useful piece of equipment.|相機是一件有用的設備。\n\
equity|The law promotes gender equity.|這法律促進性別平等。\n\
equivalent|One mile is equivalent to 1.6 kilometers.|一英里等於 1.6 公里。\n\
era|We live in the era of information.|我們生活在資訊時代。|The invention marked the beginning of a new era.|這項發明開啟了新紀元。\n\
erase|He erased the wrong answer.|他擦掉錯的答案。\n\
erect|They erected a statue in the square.|他們在廣場立了雕像。\n\
erode|The waves eroded the cliffs.|海浪侵蝕懸崖。\n\
erosion|Trees help prevent soil erosion.|樹木有助防止土壤侵蝕。\n\
err|It is better to err on the side of caution.|寧可謹慎過頭。\n\
errand|I have some errands to run.|我有些雜事要辦。\n\
erratic|His driving is erratic.|他開車忽快忽慢。\n\
error|We learn by trial and error.|我們從反覆嘗試中學習。\n\
erupt|Violence erupted in the city.|城裡爆發暴力。\n\
escalate|The conflict escalated into war.|衝突升級為戰爭。\n\
escalator|Take the escalator to the third floor.|搭手扶梯到三樓。\n\
escape|The bird escaped from its cage.|鳥從籠子逃走。|She narrowly escaped being hit by a car.|她差點被車撞到。\n\
eschew|He eschews fast food.|他避吃速食。\n\
escort|The police escorted him home.|警察護送他回家。\n\
especially|I love fruit, especially apples.|我愛水果，尤其是蘋果。\n\
essay|She wrote an essay on pollution.|她寫了一篇關於汙染的文章。\n\
essence|Trust is the essence of friendship.|信任是友誼的本質。\n\
essential|Water is essential to life.|水對生命不可或缺。|It is essential that you arrive on time.|你務必準時到。\n\
essentially|The two plans are essentially the same.|兩個計畫本質上相同。\n\
establish|The school was established in 1950.|這所學校創立於一九五〇年。|It takes time to establish trust between people.|人與人建立信任需要時間。\n\
establishment|The school has grown since its establishment.|這學校自創立以來不斷成長。\n\
estate|She works in real estate.|她從事不動產業。\n\
esteem|He is held in high esteem.|他備受敬重。\n\
estimate|The cost is estimated at five million dollars.|費用估計為五百萬元。|Experts estimate that the tree is 300 years old.|專家估計這棵樹有三百歲。\n\
estimation|In my estimation, he is the best.|在我看來他是最好的。\n\
eternal|They believe in eternal life.|他們相信永生。\n\
eternity|It felt like an eternity.|感覺像過了永遠那麼久。\n\
ethical|It raises ethical questions.|這引發道德問題。\n\
ethics|The company has a code of ethics.|公司有道德規範。\n\
ethnic|The country has many ethnic groups.|這國家有許多族群。\n\
etiquette|She taught us table etiquette.|她教我們餐桌禮儀。\n\
euphoria|He felt euphoria after the race.|賽後他感到狂喜。\n\
evacuate|People were evacuated from the building.|人們從大樓撤離。\n\
evaluate|Teachers evaluate students on their performance.|老師依表現評量學生。|We need to evaluate the results carefully.|我們需要仔細評估結果。\n\
evaluation|The teacher gave us an evaluation.|老師給我們評量。\n\
evaporate|Water evaporates in the sun.|水在陽光下蒸發。\n\
eve|We had dinner on New Year's Eve.|我們在除夕吃晚餐。\n\
even|Even a child can do it.|連小孩都會做。\n\
evening|They take a walk in the evening.|他們傍晚去散步。\n\
evenly|Spread the butter evenly.|把奶油塗均勻。\n\
event|The concert is the biggest event of the year.|這場演唱會是年度最大活動。|In the event of fire, use the stairs.|若發生火災，請走樓梯。\n\
eventual|The eventual winner was Japan.|最終贏家是日本。\n\
eventually|He eventually found a job.|他最後找到了工作。\n\
ever|Have you ever been to Japan?|你去過日本嗎？\n\
everest|He climbed Mount Everest twice.|他攀登聖母峰兩次。\n\
evergreen|Pines are evergreen trees.|松樹是常青樹。\n\
everlasting|They vowed everlasting love.|他們誓言永恆的愛。\n\
every|Every student has a tablet.|每個學生都有平板。\n\
everybody|Everybody knows the song.|大家都知道這首歌。\n\
everyday|Smartphones are part of everyday life.|智慧型手機是日常生活的一部分。\n\
everyone|Everyone is ready.|大家都準備好了。\n\
everything|Everything is under control.|一切都在掌控中。\n\
everywhere|I looked everywhere for my keys.|我到處找鑰匙。\n\
evidence|There is no evidence of life on the moon.|沒有月球上有生命的證據。|Evidence shows that the earth is getting warmer.|證據顯示地球正在變暖。\n\
evident|It is evident that he is lying.|他顯然在說謊。\n\
evidently|She was evidently upset.|她顯然很難過。\n\
evil|Money is not the root of all evil.|金錢並非萬惡之源。\n\
evoke|The song evokes memories of childhood.|這首歌喚起童年回憶。\n\
evolution|Darwin developed the theory of evolution.|達爾文提出演化論。|The book describes the evolution of language.|這本書描述語言的演變。\n\
evolutionary|It was a slow evolutionary process.|那是緩慢的演化過程。\n\
evolve|Birds evolved from dinosaurs.|鳥類由恐龍演化而來。|The small shop evolved into a large company.|那家小店發展成大公司。\n\
exacerbate|The drought exacerbated the food shortage.|乾旱使糧食短缺更嚴重。\n\
exact|What is the exact time?|確切時間是幾點？\n\
exactly|They look exactly the same.|他們看起來一模一樣。\n\
exaggerate|Don't exaggerate the problem.|別誇大問題。\n\
exaggeration|It is no exaggeration to say he is a genius.|說他是天才毫不誇張。\n\
exam|She passed the exam.|她通過考試。\n\
examination|She passed the entrance examination.|她通過入學考試。\n\
examine|The doctor examined his eyes.|醫生檢查他的眼睛。|The police examined the car for clues.|警方檢查車子找線索。\n\
examinee|Examinees must arrive by eight.|考生必須八點前到。\n\
examiner|The examiner asked me three questions.|考官問我三個問題。\n\
example|For example, you can ride a bike.|例如你可以騎腳踏車。|She set a good example for us.|她為我們立下好榜樣。\n\
exceed|The cost exceeded our budget.|費用超出我們的預算。|Do not exceed the speed limit.|不要超速。\n\
excel|She excels in math.|她數學很優秀。\n\
excellence|The school is known for academic excellence.|這學校以學業優異聞名。\n\
excellent|She is excellent at drawing.|她很會畫畫。|The food here is excellent.|這裡的食物很棒。\n\
except|Everyone went except me.|除了我大家都去了。|The shop is open every day except for Monday.|這家店除了星期一每天營業。\n\
exception|Everyone was late, with the exception of Amy.|除了 Amy，大家都遲到。|There is always an exception to the rule.|規則總有例外。\n\
exceptional|She has exceptional talent.|她有非凡的才華。\n\
exceptionally|She is an exceptionally good cook.|她廚藝特別好。\n\
excerpt|She read an excerpt from her novel.|她朗讀自己小說的節錄。\n\
excess|Don't drink to excess.|別飲酒過量。\n\
excessive|Excessive drinking harms your health.|過度飲酒有害健康。\n\
excessively|He worries excessively.|他過度擔心。\n\
exchange|I'd like to exchange this shirt for a larger one.|我想把這件襯衫換成大一點的。|They gave us food in exchange for our help.|他們給我們食物來交換我們的幫忙。\n\
excite|The news excited everyone.|這消息讓大家興奮。\n\
excited|The kids are excited about the trip.|孩子們對旅行很興奮。|I'm excited to see you.|我很興奮能見到你。\n\
excitedly|The children talked excitedly.|孩子們興奮地說話。\n\
excitement|The children jumped with excitement.|孩子們興奮地跳起來。\n\
exciting|It was an exciting game.|那是刺激的比賽。\n\
exclaim|\"Wow!\" she exclaimed.|「哇！」她驚呼。\n\
exclamation|She gave an exclamation of surprise.|她驚呼一聲。\n\
exclude|He was excluded from the team.|他被排除在隊伍外。|The price excludes tax.|這個價格不含稅。\n\
exclusion|Her exclusion from the team was unfair.|她被排除在隊伍外並不公平。\n\
exclusive|The magazine got an exclusive interview.|雜誌取得獨家專訪。\n\
exclusively|The club is exclusively for members.|這俱樂部僅限會員。\n\
excuse|There is no excuse for being late.|遲到沒有藉口。\n\
execute|They executed the plan perfectly.|他們完美執行了計畫。\n\
execution|The execution of the plan was perfect.|計畫執行得很完美。\n\
executive|She is a chief executive.|她是執行長。\n\
exemplify|Her work exemplifies modern art.|她的作品是現代藝術的典範。\n\
exempt|Children are exempt from the fee.|兒童免費。\n\
exercise|You should exercise three times a week.|你應該一週運動三次。|Swimming is a good form of exercise.|游泳是很好的運動。\n\
exert|He exerts great influence on her.|他對她有很大影響。\n\
exertion|He was tired after the exertion.|他費力後很累。\n\
exhale|Exhale slowly through your mouth.|用嘴巴慢慢吐氣。\n\
exhaust|I was exhausted from working all day.|我工作一整天累壞了。|We have exhausted our supply of food.|我們的食物已經用完。\n\
exhaustion|He collapsed from exhaustion.|他因疲憊而倒下。\n\
exhibit|Her paintings are exhibited in the museum.|她的畫在博物館展出。|The patient exhibited signs of stress.|病人出現壓力的跡象。\n\
exhibition|We went to an exhibition of modern art.|我們去看了現代藝術展。|His photos are on exhibition at the museum.|他的照片正在博物館展出。\n\
exile|He lived in exile for years.|他流亡多年。\n\
exist|Do you believe that ghosts exist?|你相信有鬼嗎？|Some people exist on one meal a day.|有些人一天靠一餐度日。\n\
existence|She didn't know of his existence.|她不知道有他這個人。|The custom came into existence long ago.|這個習俗很久以前就有了。\n\
exit|Where is the emergency exit?|緊急出口在哪？\n\
exotic|The market sells exotic fruits.|市場賣異國水果。\n\
expand|The company plans to expand into Asia.|這家公司計畫擴展到亞洲。|Reading helps expand your vocabulary.|閱讀有助於擴充字彙。\n\
expansion|The company plans a rapid expansion.|公司計畫快速擴張。\n\
expect|I didn't expect you to come.|我沒想到你會來。|Don't expect too much of him.|不要對他期望太高。\n\
expectant|The seat is for expectant mothers.|這座位給孕婦坐。\n\
expectation|The movie did not live up to my expectations.|這部電影不如我的期待。|Parents often have high expectations of their children.|父母常對孩子有很高的期望。\n\
expedition|They went on an expedition to the Arctic.|他們去北極探險。\n\
expel|He was expelled from school.|他被學校開除。\n\
expend|He expended a lot of energy.|他耗費很多精力。\n\
expenditure|Cut unnecessary expenditure.|削減不必要的開支。\n\
expense|He laughed at my expense.|他拿我取笑。|She became rich at the expense of her health.|她犧牲健康而致富。\n\
expensive|The watch is too expensive.|這手錶太貴了。\n\
experience|He has a lot of experience in teaching.|他教學經驗豐富。|I learned it from experience.|我從經驗中學到。\n\
experiment|The students did an experiment on plants.|學生做了一個關於植物的實驗。|She likes to experiment with new recipes.|她喜歡嘗試新食譜。\n\
experimental|The drug is still at the experimental stage.|這藥還在實驗階段。\n\
experimentation|They called for a ban on animal experimentation.|他們呼籲禁止動物實驗。\n\
expert|She is an expert on birds.|她是鳥類專家。|He is an expert at fixing computers.|他是修電腦高手。\n\
expertise|She has expertise in marketing.|她有行銷專業。\n\
expiration|Check the expiration date.|檢查到期日。\n\
expire|My passport expires in June.|我的護照六月到期。\n\
explain|She explained the rules to us.|她向我們解釋規則。|He explained why he was late.|他解釋為何遲到。\n\
explanation|He gave no explanation for his absence.|他沒有解釋為何缺席。|The teacher's explanation was easy to understand.|老師的解釋很容易懂。\n\
explicit|He gave explicit instructions.|他給了明確的指示。\n\
explicitly|The rules explicitly forbid smoking.|規則明文禁止吸菸。\n\
explode|The bomb exploded in the street.|炸彈在街上爆炸。\n\
exploit|Some companies exploit their workers.|有些公司剝削員工。\n\
exploration|The exploration of space costs a lot of money.|探索太空要花很多錢。|The cave is open for exploration.|這個洞穴開放探索。\n\
explore|We spent the afternoon exploring the old town.|我們花了一個下午探索老城區。|The book explores the relationship between humans and nature.|這本書探討人與自然的關係。\n\
explorer|Columbus was a famous explorer.|哥倫布是著名探險家。\n\
explosion|The gas explosion destroyed two buildings.|瓦斯爆炸摧毀了兩棟建築。|There has been an explosion in the number of tourists.|遊客數量暴增。\n\
explosive|It is an explosive issue.|這是個爭議性很大的議題。\n\
export|Taiwan exports computer parts to many countries.|台灣出口電腦零件到許多國家。|Rice is one of the country's main exports.|米是該國主要出口品之一。\n\
exporter|Brazil is a major exporter of coffee.|巴西是咖啡主要出口國。\n\
expose|Don't expose your skin to the sun for too long.|不要讓皮膚曝曬太久。|The reporter exposed the scandal to the public.|記者把醜聞公諸於世。\n\
exposition|The city held an international exposition.|這城市辦了國際博覽會。\n\
exposure|Too much exposure to the sun can cause cancer.|過度曝曬可能致癌。|Early exposure to music benefits children.|早期接觸音樂對孩子有益。\n\
express|She expressed her thanks to everyone.|她向大家表達感謝。|He finds it hard to express himself.|他覺得很難表達自己。\n\
expression|He had a sad expression on his face.|他臉上帶著悲傷的表情。|\"Break a leg\" is an English expression.|「Break a leg」是英文慣用語。\n\
expressive|She has very expressive eyes.|她有雙富有表情的眼睛。\n\
extend|The road extends to the coast.|這條路延伸到海岸。|The store extended its hours during the holiday.|店家在假期延長營業時間。\n\
extendable|The table is extendable.|這桌子可延伸。\n\
extension|He asked for an extension of the deadline.|他要求延長期限。|My extension number is 205.|我的分機號碼是二〇五。\n\
extensive|The fire caused extensive damage.|大火造成廣泛損害。\n\
extensively|She has traveled extensively in Asia.|她遊遍亞洲。\n\
extent|To some extent, I agree with you.|在某種程度上我同意你。\n\
exterior|The exterior of the house is white.|房子外觀是白色的。\n\
exterminate|They exterminated the rats.|他們消滅老鼠。\n\
external|The company faces external pressure.|公司面臨外部壓力。\n\
externally|The house looks fine externally.|這房子外觀不錯。\n\
extinct|Dinosaurs became extinct long ago.|恐龍很久以前就滅絕了。\n\
extinction|Many animals are in danger of extinction.|許多動物瀕臨絕種。\n\
extinguisher|There is a fire extinguisher on the wall.|牆上有滅火器。\n\
extra|There is no extra charge.|不另收費。\n\
extract|They extract oil from seeds.|他們從種子榨油。\n\
extracurricular|He takes part in extracurricular activities.|他參加課外活動。\n\
extraordinarily|She is extraordinarily talented.|她極有才華。\n\
extraordinary|She has an extraordinary memory.|她有非凡的記憶力。\n\
extravagance|A new car is an extravagance.|買新車是奢侈。\n\
extravaganza|The show was a musical extravaganza.|這是一場音樂盛會。\n\
extreme|Few plants can survive in extreme heat.|很少植物能在極端高溫下生存。|He sometimes goes to extremes to win.|他有時為了贏會走極端。\n\
extremely|The test was extremely difficult.|這考試極為困難。\n\
eye|Keep an eye on my bag.|幫我看著包包。|He has an eye for beauty.|他有審美眼光。\n\
eyebrow|His answer raised some eyebrows.|他的回答令一些人側目。\n\
eyeglass|He needs new eyeglasses.|他需要新眼鏡。\n\
eyelid|She lied without batting an eyelid.|她面不改色地說謊。\n\
eyesight|His eyesight is getting worse.|他的視力越來越差。\n\
eyesore|The old factory is an eyesore.|那老工廠很礙眼。\n\
eyewitness|She was an eyewitness to the accident.|她是事故目擊者。\n\
fable|I read Aesop's fables as a child.|我小時候讀伊索寓言。\n\
fabric|The dress is made of soft fabric.|這洋裝是柔軟布料做的。\n\
fabulous|You look fabulous!|你看起來美極了！\n\
facade|Behind his happy facade, he was sad.|他快樂的外表下很悲傷。\n\
face|We are faced with a big problem.|我們面臨大問題。|They met face to face.|他們面對面見面。\n\
facial|You can read his feelings from his facial expressions.|你可以從他的表情看出他的感受。\n\
facilitate|Technology facilitates learning.|科技促進學習。\n\
facility|The hotel has excellent sports facilities.|飯店有很棒的運動設施。|The new facility can hold 5,000 people.|新設施可容納五千人。\n\
fact|In fact, I have never met her.|事實上我從沒見過她。|The fact that he lied hurt me.|他說謊這件事傷了我。\n\
faction|The party split into two factions.|該黨分裂成兩派。\n\
factor|Weather is an important factor in farming.|天氣是務農的重要因素。|Stress is a factor in many diseases.|壓力是許多疾病的因素。\n\
factory|My father works in a factory.|我爸爸在工廠上班。\n\
factual|The report has factual errors.|報告有事實錯誤。\n\
faculty|The faculty met with the students.|教職員和學生見面。\n\
fad|The diet is just a passing fad.|這種飲食只是一時流行。\n\
fade|The color faded after many washes.|洗了很多次之後顏色褪了。|Her memory of that day is fading away.|她對那天的記憶逐漸淡去。\n\
fahrenheit|Water freezes at 32 degrees Fahrenheit.|水在華氏 32 度結冰。\n\
fail|He failed to finish on time.|他沒能準時完成。|She failed the math test.|她數學考不及格。\n\
failure|Failure is the mother of success.|失敗為成功之母。|His failure to reply made her angry.|他沒回覆讓她生氣。\n\
faint|She fainted from hunger.|她餓昏了。\n\
fair|It's not fair to blame him.|怪他並不公平。|The teacher is fair to everyone.|老師對每個人都公平。\n\
fairly|The test was fairly easy.|這考試相當簡單。\n\
fairy|She read the child a fairy tale.|她讀童話故事給孩子聽。\n\
faith|I have faith in you.|我對你有信心。\n\
faithful|The dog is faithful to its owner.|這狗對主人忠心。\n\
faithfully|He served the king faithfully.|他忠心服侍國王。\n\
fake|The painting is a fake.|這幅畫是假的。\n\
fall|She fell in love with him.|她愛上他。|He fell off the ladder.|他從梯子摔下來。\n\
false|He gave a false name.|他報了假名。\n\
falsify|He falsified the documents.|他偽造文件。\n\
falter|Her voice faltered.|她的聲音顫抖。\n\
fame|The actor rose to fame overnight.|那位演員一夕成名。|She came to the city in search of fame and fortune.|她來到城市追求名利。\n\
famed|The town is famed for its hot springs.|這鎮以溫泉聞名。\n\
familiar|Are you familiar with this software?|你熟悉這套軟體嗎？|Her face looks familiar to me.|我覺得她的臉很眼熟。\n\
familiarity|His familiarity with the city helped us.|他對這城市的熟悉幫了我們。\n\
family|She comes from a large family.|她來自大家庭。\n\
famine|Thousands died in the famine.|數千人死於饑荒。\n\
famous|The town is famous for its hot springs.|這個小鎮以溫泉聞名。|She is famous as a dancer.|她以舞者身分聞名。\n\
famously|He famously said, \"Never give up.\"|他有句名言：「永不放棄。」\n\
fan|I'm a big fan of this band.|我是這個樂團的忠實粉絲。\n\
fanatic|My brother is a football fanatic.|我哥是足球狂。\n\
fancy|They ate at a fancy restaurant.|他們在高級餐廳用餐。\n\
fantasize|He fantasizes about being rich.|他幻想變有錢。\n\
fantastic|You did a fantastic job.|你做得太棒了。\n\
fantasy|He lives in a fantasy world.|他活在幻想世界。\n\
far|My school is not far from here.|我的學校離這裡不遠。\n\
faraway|He dreams of faraway places.|他嚮往遠方。\n\
fare|The bus fare is 15 dollars.|公車票價十五元。\n\
farewell|We held a farewell party for him.|我們為他辦送別會。\n\
farm|They grow vegetables on the farm.|他們在農場種菜。\n\
farmer|The farmer grows rice and corn.|那位農夫種稻米和玉米。\n\
farmhouse|They live in an old farmhouse.|他們住在老農舍。\n\
farmland|The flood destroyed the farmland.|洪水毀了農地。\n\
farther|I can't walk any farther.|我走不動了。\n\
fascinate|The stars have always fascinated me.|星星一直令我著迷。\n\
fascinating|Space is a fascinating subject.|太空是迷人的主題。\n\
fascination|He has a fascination with space.|他對太空著迷。\n\
fashion|Long skirts are in fashion this year.|長裙今年很流行。|That style went out of fashion years ago.|那個款式多年前就退流行了。\n\
fashionable|She wears fashionable clothes.|她穿時髦的衣服。\n\
fast|He runs very fast.|他跑得很快。\n\
fasten|Fasten your seat belt.|繫好安全帶。\n\
fat|Avoid food that is high in fat.|避免高脂肪食物。\n\
fatal|He had a fatal accident.|他發生致命車禍。\n\
fate|He accepted his fate.|他接受命運。\n\
fateful|He remembers that fateful day.|他記得那決定命運的一天。\n\
father|He is the father of modern art.|他是現代藝術之父。\n\
fatigue|He was suffering from fatigue.|他感到疲勞。\n\
fatty|Avoid fatty food.|避免高脂食物。\n\
faucet|Turn off the faucet while brushing your teeth.|刷牙時要關水龍頭。\n\
fault|It's not my fault.|這不是我的錯。\n\
faulty|The fire was caused by faulty wiring.|火災由電線故障引起。\n\
favor|Can you do me a favor?|你能幫我一個忙嗎？|I'm in favor of the new plan.|我贊成新計畫。\n\
favorable|The film received favorable reviews.|這部電影獲得好評。\n\
favorably|Her work compares favorably with others.|她的作品比別人毫不遜色。\n\
favorite|Blue is my favorite color.|藍色是我最愛的顏色。\n\
fax|Please send me the form by fax.|請把表格傳真給我。\n\
fear|She has a fear of heights.|她怕高。|He didn't tell her for fear of hurting her.|他怕傷害她所以沒告訴她。\n\
fearful|He is fearful of losing his job.|他害怕丟掉工作。\n\
fearless|She is a fearless climber.|她是無畏的登山者。\n\
feasibility|They studied the feasibility of the plan.|他們研究計畫的可行性。\n\
feasible|The plan is feasible.|這計畫可行。\n\
feast|They held a feast to celebrate.|他們設宴慶祝。\n\
feat|Climbing Everest is no easy feat.|攀登聖母峰絕非易事。\n\
feather|Birds of a feather flock together.|物以類聚。\n\
feature|A special feature of the phone is its camera.|這支手機的特色是相機。|The show features a famous dancer.|這場表演由知名舞者主演。\n\
february|She was born in February.|她2月出生。\n\
federal|The federal government passed a new law.|聯邦政府通過新法。\n\
fee|Students must pay a fee for the course.|學生必須付課程費用。|The entrance fee is 200 dollars.|入場費兩百元。\n\
feeble|He gave a feeble excuse.|他給了薄弱的藉口。\n\
feed|She feeds the cat twice a day.|她一天餵貓兩次。|Pandas feed on bamboo.|貓熊以竹子為食。\n\
feedback|Thank you for your feedback.|謝謝你的意見回饋。\n\
feeder|Birds came to the feeder.|鳥來到餵食器。\n\
feel|I feel like eating ice cream.|我想吃冰淇淋。|She felt sorry for the dog.|她同情那隻狗。\n\
feeling|I didn't mean to hurt your feelings.|我不是有意傷你的感情。\n\
fellow|He helped his fellow students.|他幫助同學。\n\
female|Female mosquitoes bite people.|母蚊會叮人。\n\
feminine|She has a soft, feminine voice.|她有輕柔的女性嗓音。\n\
feminist|She was a well-known feminist.|她是知名女性主義者。\n\
fence|He is still sitting on the fence.|他還在觀望。\n\
ferment|The grapes ferment into wine.|葡萄發酵成酒。\n\
fermentation|Wine is made by fermentation.|酒由發酵製成。\n\
ferry|We went to the island by ferry.|我們搭渡輪去那座島。\n\
fertile|The land here is fertile.|這裡土地肥沃。\n\
fertility|The fertility rate is falling.|生育率正在下降。\n\
fertilize|Farmers fertilize the soil in spring.|農夫春天施肥。\n\
fertilizer|Farmers use chemical fertilizers.|農夫使用化學肥料。\n\
festival|We eat moon cakes during the Moon Festival.|我們中秋節吃月餅。\n\
festive|The city is in a festive mood.|城市洋溢節慶氣氛。\n\
fetch|The dog fetched the ball.|狗去把球撿回來。\n\
fetus|Smoking can harm the fetus.|吸菸會傷害胎兒。\n\
feudal|Under the feudal system, lords owned the land.|封建制度下領主擁有土地。\n\
fever|She has a high fever.|她發高燒。\n\
few|Quite a few people came.|來了不少人。\n\
fiancé|She introduced her fiancé to her parents.|她把未婚夫介紹給父母。\n\
fiber|Vegetables are high in fiber.|蔬菜富含纖維。\n\
fiction|I like reading science fiction.|我喜歡讀科幻小說。\n\
fictional|Sherlock Holmes is a fictional character.|福爾摩斯是虛構人物。\n\
fidelity|He promised fidelity to his wife.|他承諾對妻子忠誠。\n\
field|She is an expert in the field of medicine.|她是醫學領域的專家。|Cows were eating grass in the field.|牛在田野吃草。\n\
fierce|They face fierce competition.|他們面臨激烈競爭。\n\
fiery|She has a fiery temper.|她脾氣火爆。\n\
fight|They fought for freedom.|他們為自由奮戰。|She is fighting against cancer.|她正在對抗癌症。\n\
fighter|Two fighter jets flew over the city.|兩架戰鬥機飛過城市上空。\n\
figure|I can't figure out the answer.|我想不出答案。\n\
file|Remember to save the file.|記得存檔。\n\
fill|She filled the glass with water.|她把杯子裝滿水。|Please fill out this form.|請填寫這張表格。\n\
film|I saw a film about the war.|我看了一部關於戰爭的電影。\n\
filmmaker|The filmmaker won an award.|這位電影製作人得了獎。\n\
filter|The device filters dust from the air.|這裝置過濾空氣中的灰塵。\n\
fin|The shark's fin appeared above the water.|鯊魚鰭露出水面。\n\
final|The final exam is next week.|期末考在下週。\n\
finally|They finally reached the top.|他們終於到了山頂。\n\
finance|He needs money to finance his studies.|他需要錢支付學費。|She works in finance.|她從事金融業。\n\
financial|The family has financial problems.|這家庭有財務問題。\n\
financially|She is financially independent.|她經濟獨立。\n\
find|I found it difficult to believe her.|我覺得很難相信她。|We found out the truth at last.|我們終於查明真相。\n\
fine|He had to pay a fine for speeding.|他因超速得付罰款。\n\
finery|The guests came in their finery.|賓客盛裝出席。\n\
finger|I'll keep my fingers crossed for you.|我會為你祈禱好運。\n\
fingernail|She bites her fingernails when nervous.|她緊張時咬指甲。\n\
finish|Have you finished reading the book?|你讀完那本書了嗎？|He finished with a joke.|他以笑話作結。\n\
finite|Oil is a finite resource.|石油是有限的資源。\n\
fire|The house is on fire.|房子失火了。|He was fired from his job.|他被解僱。\n\
firecracker|They set off firecrackers to celebrate.|他們放鞭炮慶祝。\n\
firefly|Fireflies glow in the dark.|螢火蟲在黑暗中發光。\n\
fireman|The fireman saved a child.|消防員救了一個孩子。\n\
fireplace|They sat around the fireplace.|他們圍坐在壁爐旁。\n\
fireproof|The safe is fireproof.|這保險箱防火。\n\
firewood|They collected firewood for the camp.|他們為營地撿柴。\n\
firework|They set off fireworks on New Year's Eve.|他們在跨年夜放煙火。\n\
firm|He was firm with his children.|他對孩子很嚴格。|She works for a law firm.|她在法律事務所工作。\n\
firmly|I firmly believe in you.|我堅定相信你。\n\
first|At first, I didn't like him.|起初我不喜歡他。\n\
firstly|Firstly, let me introduce myself.|首先，讓我自我介紹。\n\
fiscal|The fiscal year ends in June.|會計年度六月結束。\n\
fish|He went fishing with his father.|他和爸爸去釣魚。\n\
fisherman|The fisherman caught a big fish.|漁夫捕到一條大魚。\n\
fishery|The town depends on its fishery.|這小鎮依賴漁業。\n\
fist|He clenched his fists in anger.|他氣得握緊拳頭。\n\
fit|The shoes don't fit me.|這雙鞋我穿不合腳。|She keeps fit by swimming.|她靠游泳保持健康。\n\
fitness|She works out at a fitness center.|她在健身中心運動。\n\
fix|He fixed the shelf to the wall.|他把架子固定在牆上。|Can you fix my bike?|你能修我的腳踏車嗎？\n\
fixture|They installed new light fixtures.|他們裝了新燈具。\n\
flag|They raised the national flag.|他們升起國旗。\n\
flake|The paint is flaking off the wall.|牆上的油漆正在剝落。\n\
flame|The house was in flames.|房子陷入火海。\n\
flammable|Keep flammable materials away from fire.|易燃物要遠離火源。\n\
flash|Lightning flashed across the sky.|閃電劃過天空。|The answer came to me in a flash.|我突然想到答案。\n\
flashlight|He turned on his flashlight.|他打開手電筒。\n\
flat|The land here is flat.|這裡地勢平坦。\n\
flatter|Don't try to flatter me.|別想奉承我。\n\
flavor|The ice cream comes in twenty flavors.|這款冰淇淋有二十種口味。|Lemon adds flavor to the fish.|檸檬為魚增添風味。\n\
flaw|The plan has a fatal flaw.|這計畫有致命缺陷。\n\
flea|I bought this lamp at a flea market.|我在跳蚤市場買到這盞燈。\n\
flee|Many people fled from the war.|許多人逃離戰爭。|They were forced to flee the country.|他們被迫逃離國家。\n\
fleet|The company has a fleet of fifty trucks.|公司有五十輛卡車的車隊。\n\
flesh|I saw the star in the flesh.|我親眼見到那位明星本人。\n\
flexibility|The job offers flexibility.|這工作很有彈性。\n\
flexible|My working hours are flexible.|我的工作時間很彈性。|We need to be flexible about the schedule.|我們對行程要有彈性。\n\
flexibly|We must respond flexibly.|我們須彈性應變。\n\
flick|He flicked through the magazine.|他快速翻閱雜誌。\n\
flicker|The candle flickered in the wind.|蠟燭在風中搖曳。\n\
flight|Our flight to Tokyo was delayed.|我們飛東京的班機延誤了。|The birds are in flight.|鳥兒正在飛翔。\n\
fling|He flung the door open.|他猛然推開門。\n\
flip|He flipped through the book.|他快速翻閱那本書。\n\
float|A paper boat floated down the river.|一艘紙船順著河流漂下。|Ice floats on water.|冰浮在水上。\n\
flock|Tourists flock to the island in summer.|夏天遊客湧入這島。\n\
flood|The street was flooded with water.|街道淹滿了水。|The office was flooded with phone calls.|辦公室湧入大量電話。\n\
floor|I live on the third floor.|我住三樓。\n\
flop|The film was a flop.|這電影賣座很差。\n\
floral|She wore a floral dress.|她穿花卉洋裝。\n\
flour|Mix the flour with water.|把麵粉和水混合。\n\
flourish|The arts flourished during this period.|藝術在這時期蓬勃發展。\n\
flow|The river flows into the sea.|這條河流入大海。|The flow of traffic is slow today.|今天車流緩慢。\n\
flower|The flowers are blooming.|花正在綻放。\n\
flowery|She wore a flowery dress.|她穿花洋裝。\n\
flu|She is in bed with the flu.|她得流感臥床。\n\
fluency|Practice improves your fluency.|練習提升流利度。\n\
fluent|She is fluent in Japanese.|她日文流利。\n\
fluid|Drink plenty of fluids when you are sick.|生病時要多喝流質。\n\
flunk|He flunked math.|他數學被當。\n\
flush|She flushed with anger.|她氣得臉紅。\n\
flute|She plays the flute in the school band.|她在學校樂隊吹長笛。\n\
flutter|The flag fluttered in the wind.|旗子隨風飄揚。\n\
fly|She flew to New York yesterday.|她昨天飛往紐約。\n\
foam|The waves left white foam on the beach.|海浪在沙灘留下白色泡沫。\n\
focal|The fountain is the focal point of the park.|噴水池是公園的焦點。\n\
focus|You should focus on your studies.|你應該專注在學業上。|The photo is out of focus.|這張照片沒對焦。\n\
foe|He couldn't tell friend from foe.|他分不清敵友。\n\
fog|The flight was delayed by thick fog.|班機因濃霧延誤。\n\
foggy|It was foggy this morning.|今天早上起霧。\n\
fold|Fold the paper in half.|把紙對摺。|She folded the letter and put it into her bag.|她把信摺好放進包包。\n\
folk|She sings traditional folk songs.|她唱傳統民謠。\n\
folklore|In Chinese folklore, the dragon brings luck.|在中國民間傳說中，龍帶來好運。\n\
follow|Please follow the rules.|請遵守規則。\n\
follower|She has 10,000 followers online.|她網路上有一萬名追蹤者。\n\
following|Read the following sentences.|閱讀下列句子。\n\
fond|She is fond of cats.|她喜歡貓。\n\
food|Fast food is bad for you.|速食對你不好。\n\
fool|He was fooled into paying twice.|他被騙付了兩次錢。\n\
foolish|It is foolish to waste money.|浪費錢很傻。\n\
foolishness|He regretted his foolishness.|他後悔自己的愚蠢。\n\
foot|I go to school on foot.|我走路上學。\n\
football|He plays football for his school.|他為學校踢足球。\n\
footpath|Follow the footpath to the lake.|沿小徑走到湖邊。\n\
footprint|We should reduce our carbon footprint.|我們應該減少碳足跡。\n\
footstep|He followed in his father's footsteps.|他繼承父業。\n\
footwear|Wear suitable footwear for hiking.|健行要穿合適的鞋。\n\
for|We have lived here for ten years.|我們住在這裡十年了。\n\
forbid|My parents forbid me to stay out late.|我爸媽禁止我晚歸。\n\
force|He was forced to sell his house.|他被迫賣掉房子。|They took the bag from her by force.|他們強行搶走她的包包。\n\
forceful|She made a forceful argument.|她提出有力的論點。\n\
forecast|The weather forecast says it will rain.|天氣預報說會下雨。|Experts forecast that prices will fall.|專家預測價格會下跌。\n\
forehead|She kissed him on the forehead.|她親了他的額頭。\n\
foreign|She speaks two foreign languages.|她會說兩種外語。\n\
foreigner|Many foreigners love the night markets here.|很多外國人喜愛這裡的夜市。\n\
forensic|Forensic evidence proved his guilt.|鑑識證據證明他有罪。\n\
foresee|No one could foresee the accident.|沒人能預見這場意外。\n\
forest|They got lost in the forest.|他們在森林裡迷路。\n\
forever|I will remember this day forever.|我會永遠記得這天。\n\
forge|The two countries forged closer ties.|兩國建立更緊密關係。\n\
forget|Don't forget to call me.|別忘了打給我。|I'll never forget seeing the snow.|我永遠忘不了看到雪。\n\
forgetful|Grandpa is getting forgetful.|爺爺變得健忘。\n\
forgive|Please forgive me for being late.|請原諒我遲到。\n\
forgiveness|He asked for her forgiveness.|他請求她原諒。\n\
fork|They eat with a knife and fork.|他們用刀叉吃飯。\n\
form|Water in the form of ice is lighter.|以冰的形式存在的水比較輕。|Ice formed on the lake.|湖面結了冰。\n\
formal|You need to wear formal clothes.|你需要穿正式服裝。\n\
formality|The interview is just a formality.|面試只是形式。\n\
formally|They were formally dressed.|他們穿著正式。\n\
format|The book is available in digital format.|這本書有電子版。\n\
formation|Water plays a role in the formation of caves.|水在洞穴形成中扮演角色。\n\
former|The former president gave a speech.|前總統發表演說。\n\
formerly|The country was formerly known as Burma.|這國家舊稱緬甸。\n\
formidable|She is a formidable opponent.|她是難纏的對手。\n\
formula|There is no magic formula for success.|成功沒有神奇公式。\n\
formulate|They formulated a new policy.|他們制定了新政策。\n\
forsake|He would never forsake his friends.|他絕不會拋棄朋友。\n\
fort|Could you hold the fort while I'm out?|我出去時你可以幫忙顧一下嗎？\n\
forth|He walked back and forth in the room.|他在房間裡來回走動。\n\
forthcoming|Her forthcoming book is about Japan.|她即將出版的書與日本有關。\n\
fortify|The milk is fortified with vitamin D.|這牛奶添加維生素 D。\n\
fortress|The fortress stands on a hill.|堡壘矗立山丘上。\n\
fortunate|I am fortunate to have you.|有你是我的幸運。\n\
fortunately|Fortunately, no one was hurt.|幸好沒人受傷。\n\
fortune|He made a fortune in real estate.|他靠房地產賺大錢。\n\
forum|The website is a forum for discussion.|這網站是討論的平臺。\n\
forward|I look forward to seeing you.|我期待見到你。|She stepped forward to receive the prize.|她走上前領獎。\n\
fossil|Burning fossil fuels causes global warming.|燃燒化石燃料造成全球暖化。\n\
foster|Sports foster team spirit.|運動培養團隊精神。\n\
foul|The river has a foul smell.|這條河有惡臭。\n\
found|The school was founded in 1928.|這所學校創立於一九二八年。|The theory is founded on facts.|這個理論以事實為根據。\n\
foundation|Trust is the foundation of a good relationship.|信任是良好關係的基礎。|The course gave me a solid foundation in math.|這門課給了我紮實的數學基礎。\n\
founder|He is the founder of the company.|他是公司的創辦人。\n\
fountain|There is a fountain in the square.|廣場上有座噴泉。\n\
fowl|The lake is home to many water fowl.|這湖是許多水鳥的家。\n\
fox|The fox stole a chicken.|狐狸偷了一隻雞。\n\
fraction|I paid a fraction of the price.|我只付了價格的一小部分。\n\
fracture|He fractured his leg.|他腿骨折了。\n\
fragile|The glass vase is very fragile.|這玻璃花瓶很易碎。\n\
fragment|Fragments of glass covered the floor.|地板上滿是玻璃碎片。\n\
fragrance|The flower has a sweet fragrance.|這花有甜甜的香氣。\n\
fragrant|The flowers are fragrant.|這些花很香。\n\
frame|I put the photo in a frame.|我把照片放進相框。\n\
framework|We need a legal framework.|我們需要法律架構。\n\
franchise|He runs a fast-food franchise.|他經營一家速食加盟店。\n\
frank|To be frank, I don't like the idea.|坦白說，我不喜歡這主意。\n\
frankly|Frankly speaking, I don't like it.|坦白說，我不喜歡。\n\
frantic|She was frantic with worry.|她擔心得要命。\n\
frantically|She searched frantically for her son.|她瘋狂尋找兒子。\n\
fraud|He was charged with fraud.|他被控詐欺。\n\
freak|She freaked out when she saw the spider.|她看到蜘蛛時嚇壞了。\n\
free|You are free to go.|你可以走了。|The food is free of charge.|食物免費。\n\
freedom|They fought for freedom of speech.|他們為言論自由奮鬥。\n\
freelance|She works as a freelance writer.|她是自由作家。\n\
freely|You can speak freely here.|你在這裡可以暢所欲言。\n\
freeway|There was an accident on the freeway.|高速公路上發生車禍。\n\
freeze|Water freezes at zero degrees Celsius.|水在攝氏零度結冰。|She froze with fear when she saw the snake.|她看到蛇嚇得僵住了。\n\
freezer|Put the ice cream in the freezer.|把冰淇淋放進冷凍庫。\n\
freight|The goods were sent by air freight.|貨物以空運寄送。\n\
frequency|The frequency of storms has increased.|暴風雨的頻率增加了。\n\
frequent|He is a frequent visitor to the library.|他是圖書館的常客。\n\
frequently|He frequently travels abroad.|他經常出國。\n\
fresh|Eat more fresh fruit.|多吃新鮮水果。\n\
freshly|I love freshly baked bread.|我愛剛出爐的麵包。\n\
freshman|She is a freshman in college.|她是大一新生。\n\
freshness|Seal the bag to keep its freshness.|密封袋子以保新鮮。\n\
freshwater|This is a freshwater fish.|這是淡水魚。\n\
friction|There is friction between the two groups.|兩群人之間有摩擦。\n\
friday|We have a test on Friday.|我們星期五有考試。\n\
friend|He is a close friend of mine.|他是我的好友。\n\
friendliness|Taiwanese people are known for their friendliness.|臺灣人以友善聞名。\n\
friendly|She is friendly to everyone.|她對大家都友善。|He is on friendly terms with his boss.|他和老闆關係友好。\n\
friendship|Their friendship lasted for years.|他們的友誼持續多年。\n\
fries|I'd like a large fries, please.|我要一份大薯。\n\
fright|She suffers from stage fright.|她會怯場。\n\
frighten|The loud noise frightened the baby.|巨響嚇到了寶寶。\n\
frightened|She is frightened of the dark.|她怕黑。\n\
fro|He walked to and fro.|他走來走去。\n\
frog|A frog jumped into the pond.|一隻青蛙跳進池塘。\n\
from|She comes from a small town.|她來自一個小鎮。\n\
front|A car stopped in front of the house.|一輛車停在房子前。\n\
frontier|Space is the final frontier.|太空是最後的疆界。\n\
frost|The frost killed the plants.|霜凍害死了植物。\n\
frown|She frowned at the noise.|她對噪音皺眉。\n\
frugal|They live a frugal life.|他們過著節儉的生活。\n\
fruit|Eat plenty of fruit and vegetables.|多吃蔬果。\n\
fruitful|We had a fruitful discussion.|我們有成果豐碩的討論。\n\
frustrate|She was frustrated with the slow computer.|慢吞吞的電腦讓她很挫折。|It's frustrating to fail again and again.|一再失敗很令人沮喪。\n\
frustration|He shouted in frustration.|他沮喪地大喊。\n\
fry|She fried an egg for breakfast.|她煎了一顆蛋當早餐。\n\
fuel|The plane ran out of fuel.|飛機燃料用完了。\n\
fugitive|The fugitive was caught at the airport.|逃犯在機場被捕。\n\
fulfill|He fulfilled his dream of becoming a pilot.|他實現了當飛行員的夢想。\n\
fulfillment|She finds fulfillment in teaching.|她在教學中得到成就感。\n\
full|The glass is full of milk.|杯子裝滿牛奶。|He is full of ideas.|他點子很多。\n\
fully|The hotel is fully booked.|飯店客滿了。\n\
fume|Exhaust fumes pollute the air.|汽車廢氣汙染空氣。\n\
fun|The kids had fun at the beach.|孩子們在海灘玩得開心。|Don't make fun of others.|不要取笑別人。\n\
function|The heart functions as a pump.|心臟的功能像幫浦。|What is the function of this button?|這個按鈕的功能是什麼？\n\
functional|The kitchen is simple but functional.|這廚房簡單但實用。\n\
fund|The project is funded by the government.|這個計畫由政府資助。|We raised funds for the local hospital.|我們為當地醫院募款。\n\
fundamental|Reading is fundamental to learning.|閱讀是學習的基礎。|There is a fundamental difference between the two plans.|兩個計畫有根本的差異。\n\
fundamentally|The two ideas are fundamentally different.|兩個想法根本上不同。\n\
fundraise|They fundraise for a charity.|他們為慈善機構募款。\n\
funeral|They attended his funeral.|他們參加他的葬禮。\n\
fungus|A mushroom is a kind of fungus.|蘑菇是一種真菌。\n\
funny|He told us a funny joke.|他講了個好笑的笑話。\n\
fur|The cat has soft white fur.|那隻貓有柔軟的白毛。\n\
furious|She was furious with him for lying.|她因他說謊而大怒。\n\
furiously|He shouted furiously at them.|他對他們憤怒地大叫。\n\
furnish|They furnished the room with a bed and a desk.|他們在房裡擺了床和書桌。\n\
furniture|They bought some new furniture.|他們買了一些新家具。\n\
further|Read the article for further information.|想了解更多請讀這篇文章。|Nothing could be further from the truth.|事實完全不是那樣。\n\
furthermore|Furthermore, the plan saves money.|此外，這計畫省錢。\n\
fury|He left in a fury.|他怒氣沖沖離開。\n\
fuse|The fuse has blown.|保險絲燒斷了。\n\
fuss|Don't make a fuss about it.|別小題大作。\n\
future|What will you do in the future?|你未來要做什麼？\n\
gadget|He loves electronic gadgets.|他喜歡電子小玩意。\n\
gain|She gained experience from the job.|她從工作中獲得經驗。|He has gained five kilos since summer.|他從夏天以來胖了五公斤。\n\
galaxy|There are billions of stars in our galaxy.|銀河系有數十億顆恆星。\n\
gallery|His paintings are shown in an art gallery.|他的畫在畫廊展出。\n\
gallon|The tank holds ten gallons of water.|水箱可裝十加侖水。\n\
gallop|The horse galloped across the field.|馬奔馳越過田野。\n\
gamble|He gambled away all his money.|他把錢全賭光了。\n\
game|We won the game.|我們贏了比賽。\n\
gang|The older boys ganged up on him.|年紀大的男孩聯合欺負他。\n\
gangster|He plays a gangster in the film.|他在電影中飾演黑幫分子。\n\
gap|There is a wide gap between the rich and the poor.|貧富之間有很大的差距。|Fill in the gaps with the correct words.|在空格填入正確的字。\n\
garage|They held a garage sale on Sunday.|他們星期天舉辦車庫拍賣。\n\
garb|The dancers wore traditional garb.|舞者穿傳統服裝。\n\
garbage|It's your turn to take out the garbage.|輪到你倒垃圾了。\n\
garden|She grows roses in her garden.|她在花園種玫瑰。\n\
gardener|The gardener waters the plants daily.|園丁每天澆水。\n\
gardening|My mother enjoys gardening.|我媽喜歡園藝。\n\
garlic|Add some chopped garlic.|加一些蒜末。\n\
garment|She works in a garment factory.|她在成衣廠工作。\n\
gas|We stopped at a gas station.|我們在加油站停下。\n\
gash|He had a deep gash in his arm.|他手臂有深傷口。\n\
gasoline|The price of gasoline has gone up.|油價上漲了。\n\
gasp|She gasped in surprise.|她驚訝得倒抽一口氣。\n\
gate|Meet me at the school gate.|在校門口跟我碰面。\n\
gateway|The port is the gateway to Asia.|這港口是通往亞洲的門戶。\n\
gather|People gathered in the square.|人們聚集在廣場。\n\
gathering|We have a family gathering every year.|我們每年有家庭聚會。\n\
gauge|It is hard to gauge his mood.|很難判斷他的心情。\n\
gay|Taiwan legalized gay marriage in 2019.|臺灣在 2019 年使同性婚姻合法化。\n\
gaze|He gazed at the stars.|他凝視著星星。\n\
gear|He packed his camping gear.|他打包露營裝備。\n\
gender|The job is open to people of any gender.|這工作不限性別。\n\
gene|Genes affect our height.|基因影響我們的身高。\n\
general|In general, women live longer than men.|一般來說，女性活得比男性久。|The general public supports the law.|一般大眾支持這項法律。\n\
generality|He only spoke in generalities.|他只籠統地說。\n\
generalize|You can't generalize about people.|你不能把人一概而論。\n\
generally|Generally speaking, women live longer than men.|一般來說，女性比男性長壽。\n\
generate|Wind can generate electricity.|風可以發電。\n\
generation|These stories are passed down from generation to generation.|這些故事代代相傳。|The younger generation prefers texting.|年輕一代比較喜歡傳訊息。\n\
generator|The hospital has a backup generator.|醫院有備用發電機。\n\
generosity|Thank you for your generosity.|謝謝你的慷慨。\n\
generous|She is generous with her time.|她很樂意付出時間。|He is generous to his friends.|他對朋友很大方。\n\
generously|He gave generously to charity.|他慷慨捐款給慈善機構。\n\
genetic|It is a genetic disease.|這是遺傳疾病。\n\
genetically|They avoid genetically modified food.|他們避免基改食品。\n\
genetics|She studies genetics.|她研究遺傳學。\n\
genius|She is a genius at chess.|她是西洋棋天才。|He has a genius for making people laugh.|他有逗人笑的天分。\n\
genre|Horror is a popular film genre.|恐怖片是受歡迎的電影類型。\n\
gentle|Be gentle with the baby.|對嬰兒要溫柔。\n\
gentleman|Ladies and gentlemen, welcome aboard.|各位先生女士，歡迎搭乘。\n\
gently|She gently closed the door.|她輕輕關上門。\n\
genuine|The bag is made of genuine leather.|這包包是真皮的。\n\
genuinely|She is genuinely interested in people.|她真心對人有興趣。\n\
geographical|The country has a good geographical location.|該國地理位置優越。\n\
geography|She teaches geography.|她教地理。\n\
geological|They did a geological survey.|他們做了地質調查。\n\
geometric|The cloth has geometric patterns.|這布有幾何圖案。\n\
geometry|The geometry problem was hard.|那題幾何很難。\n\
germ|Wash your hands to kill germs.|洗手殺菌。\n\
gesture|She made a gesture for me to sit down.|她比手勢要我坐下。|Sending flowers is a nice gesture of thanks.|送花是表達感謝的好方式。\n\
get|I got used to the cold weather.|我習慣了寒冷的天氣。|He gets along with everyone.|他和每個人都處得來。\n\
ghost|Do you believe in ghosts?|你相信有鬼嗎？\n\
giant|A giant wave hit the ship.|一個巨浪打中了船。\n\
gift|She has a gift for languages.|她有語言天分。|He gave me a gift for my birthday.|他送我生日禮物。\n\
gifted|She is a gifted musician.|她是有天分的音樂家。\n\
gigantic|They built a gigantic statue.|他們建了一座巨大雕像。\n\
giggle|The girls giggled at his joke.|女孩們對他的笑話咯咯笑。\n\
ginger|Ginger tea keeps you warm.|薑茶讓你暖和。\n\
giraffe|A giraffe can reach the highest leaves.|長頸鹿吃得到最高的樹葉。\n\
girl|The little girl is singing.|小女孩正在唱歌。\n\
girlfriend|He has a new girlfriend.|他有新女友。\n\
give|She gave up smoking last year.|她去年戒菸了。|He gave the book to me.|他把書給我。\n\
glacier|Glaciers are melting faster than ever.|冰川融化速度前所未有。\n\
glad|I'm glad to see you.|很高興見到你。\n\
gladly|I will gladly help you.|我很樂意幫你。\n\
glamorous|She leads a glamorous life.|她過著光鮮亮麗的生活。\n\
glamour|She was attracted by the glamour of Hollywood.|她被好萊塢的光環吸引。\n\
glance|She glanced at her watch.|她瞥了一眼手錶。\n\
gland|Dogs have few sweat glands.|狗的汗腺很少。\n\
glare|She glared at the rude man.|她怒視那個無禮的男人。\n\
glass|He drank a glass of milk.|他喝了一杯牛奶。\n\
glasses|He can't read without his glasses.|他沒戴眼鏡就不能看書。\n\
gleam|His shoes gleamed in the light.|他的鞋在光下閃亮。\n\
glide|The bird glided over the lake.|鳥滑翔過湖面。\n\
glimpse|I caught a glimpse of the star.|我瞥見那位明星。\n\
glisten|Her eyes glistened with tears.|她眼裡閃著淚光。\n\
glitch|A computer glitch delayed the flight.|電腦故障使班機延誤。\n\
glitter|All that glitters is not gold.|會發亮的不一定是金子。\n\
global|Global warming affects us all.|全球暖化影響我們所有人。\n\
globalization|Globalization has changed the way we live.|全球化改變了我們的生活。\n\
globally|The brand is known globally.|這品牌全球知名。\n\
globe|People across the globe watched the event.|全球的人都觀看了這場盛事。\n\
gloom|A sense of gloom filled the room.|房裡充滿陰鬱的氣氛。\n\
gloomy|It was a gloomy day.|那是陰沉的一天。\n\
glorify|The film glorifies violence.|這電影美化暴力。\n\
glorious|It was a glorious victory.|那是光榮的勝利。\n\
glory|The palace was restored to its former glory.|這座宮殿恢復了昔日光彩。\n\
glove|Wear gloves when it is cold.|天冷時要戴手套。\n\
glow|The candle glowed in the dark.|蠟燭在黑暗中發光。\n\
glue|He was glued to the TV all day.|他整天黏在電視前。\n\
go|He went on working until midnight.|他繼續工作到半夜。|The alarm went off at six.|鬧鐘六點響。\n\
goal|Her goal is to become a doctor.|她的目標是當醫生。|He scored a goal in the last minute.|他在最後一分鐘進球。\n\
goalkeeper|The goalkeeper saved the shot.|守門員擋下那一球。\n\
goat|The farmer keeps goats for milk.|農夫養山羊取奶。\n\
god|They prayed to God for help.|他們向上帝祈求幫助。\n\
goddess|Mazu is the goddess of the sea.|媽祖是海上女神。\n\
gold|He won a gold medal.|他贏得金牌。\n\
golden|It was a golden opportunity.|那是大好機會。\n\
goldfish|She keeps goldfish in a bowl.|她用魚缸養金魚。\n\
golf|He plays golf on weekends.|他週末打高爾夫。\n\
golfer|She is a professional golfer.|她是職業高爾夫球員。\n\
good|She is good at singing.|她很會唱歌。|Milk is good for children.|牛奶對孩子有益。\n\
goodbye|It's hard to say goodbye to friends.|跟朋友道別很難。\n\
goodness|Thank goodness you are safe!|謝天謝地你平安！\n\
goods|The shop sells electrical goods.|這店賣電器用品。\n\
goodwill|It was a gesture of goodwill.|那是善意的表示。\n\
goose|The story gave me goose bumps.|這故事讓我起雞皮疙瘩。\n\
gorge|The river runs through a deep gorge.|河流穿過深峽谷。\n\
gorgeous|You look gorgeous tonight.|你今晚美極了。\n\
gorilla|Mountain gorillas are endangered.|山地大猩猩瀕臨絕種。\n\
gospel|She sings gospel music.|她唱福音音樂。\n\
gossip|Don't gossip about others.|別說別人閒話。\n\
gourmet|They sell gourmet coffee.|他們賣精品咖啡。\n\
govern|The country is governed by a king.|這國家由國王統治。\n\
government|The government raised taxes.|政府加稅。\n\
governmental|It is a governmental organization.|這是政府組織。\n\
governor|She was elected governor.|她當選州長。\n\
gown|She looked beautiful in her wedding gown.|她穿婚紗很美。\n\
grab|He grabbed me by the arm.|他抓住我的手臂。|Let's grab a bite before the movie.|看電影前先吃點東西吧。\n\
grace|She danced with grace.|她優雅地跳舞。\n\
graceful|She is a graceful dancer.|她是優雅的舞者。\n\
gracious|She was gracious in defeat.|她輸得很有風度。\n\
grade|She got a good grade in math.|她數學成績很好。\n\
gradual|There was a gradual improvement.|有逐漸的改善。\n\
gradually|The weather is gradually getting warmer.|天氣逐漸變暖。\n\
graduate|My sister graduated from college last June.|我姊姊去年六月大學畢業。|He graduated with a degree in history.|他畢業時拿到歷史學位。\n\
graduation|She found a job after graduation.|她畢業後找到工作。\n\
graffiti|The wall is covered with graffiti.|牆上滿是塗鴉。\n\
grain|Whole grain bread is healthier.|全麥麵包比較健康。\n\
gram|Add fifty grams of sugar.|加五十克糖。\n\
grammar|He made two grammar mistakes.|他犯了兩個文法錯誤。\n\
grammatical|He made a grammatical mistake.|他犯了文法錯誤。\n\
grand|The hotel had a grand opening.|飯店舉行盛大開幕。\n\
grandchild|She has five grandchildren.|她有五個孫子女。\n\
granddaughter|Her granddaughter is six.|她的孫女六歲。\n\
grandeur|We admired the grandeur of the palace.|我們讚嘆宮殿的宏偉。\n\
grandfather|My grandfather tells great stories.|我爺爺很會說故事。\n\
grandma|Grandma makes the best cookies.|奶奶做的餅乾最好吃。\n\
grandmother|My grandmother taught me how to cook.|奶奶教我煮飯。\n\
grandpa|Grandpa told me old stories.|爺爺跟我講老故事。\n\
grandson|She often plays with her grandson.|她常和孫子玩。\n\
grant|The school granted him permission to leave early.|學校准許他早退。|Don't take your parents for granted.|不要把父母的付出視為理所當然。\n\
grape|His words were just sour grapes.|他的話只是酸葡萄心理。\n\
grapefruit|Don't take the medicine with grapefruit juice.|不要用葡萄柚汁配藥。\n\
graph|The graph shows a rise in sales.|圖表顯示銷售上升。\n\
graphic|She works as a graphic designer.|她是平面設計師。\n\
grasp|She grasped the rope with both hands.|她用雙手抓住繩子。|He has a good grasp of English grammar.|他對英文文法掌握得很好。\n\
grass|They sat on the grass and talked.|他們坐在草地上聊天。\n\
grasshopper|The grasshopper jumped away.|蚱蜢跳走了。\n\
grassland|Lions live on the grasslands.|獅子住在草原上。\n\
grassy|We sat on a grassy slope.|我們坐在草坡上。\n\
grate|Grate some cheese over the pasta.|在義大利麵上刨點起司。\n\
grateful|I'm grateful for your help.|我很感激你的幫忙。\n\
gratefully|She gratefully accepted the offer.|她感激地接受提議。\n\
gratitude|She expressed her gratitude to the nurse.|她向護理師表達感激。\n\
grave|He put flowers on her grave.|他在她墳上獻花。\n\
graveyard|He works the graveyard shift.|他上大夜班。\n\
gravity|Things fall because of gravity.|東西因重力而落下。\n\
gray|His hair is turning gray.|他的頭髮漸漸變白。\n\
graze|Cows are grazing in the field.|牛在田野吃草。\n\
grease|Grease the pan before baking.|烘焙前先在烤盤抹油。\n\
greasy|I try to avoid greasy food.|我盡量避免油膩食物。\n\
great|He was in great pain.|他非常痛苦。\n\
greatly|Your help is greatly appreciated.|非常感謝你的幫忙。\n\
greatness|He dreamed of greatness.|他夢想成就偉業。\n\
greed|His greed ruined him.|貪婪毀了他。\n\
greedy|He is greedy for power.|他貪求權力。\n\
green|The light turned green.|燈轉綠了。\n\
greenhouse|Greenhouse gases cause global warming.|溫室氣體造成全球暖化。\n\
greet|She greeted us with a smile.|她微笑迎接我們。\n\
greeting|They exchanged greetings.|他們互相問候。\n\
grief|She was overcome with grief.|她悲痛欲絕。\n\
grieve|She is still grieving for her father.|她仍為父親哀傷。\n\
grill|We grilled fish on the beach.|我們在海灘烤魚。\n\
grim|The future looks grim.|前景黯淡。\n\
grin|He grinned at me.|他對我咧嘴笑。\n\
grind|Grind the coffee beans first.|先磨咖啡豆。\n\
grip|Get a grip on yourself.|控制一下自己。\n\
grit|She showed courage and grit.|她展現勇氣與毅力。\n\
groan|He groaned in pain.|他痛苦呻吟。\n\
grocery|I do grocery shopping once a week.|我每週採買一次。\n\
groom|The groom looked nervous.|新郎看起來很緊張。\n\
gross|His gross income is high.|他的總收入很高。\n\
ground|She sat on the ground.|她坐在地上。\n\
groundbreaking|She did groundbreaking research on cancer.|她做了開創性的癌症研究。\n\
group|We work in small groups.|我們分成小組工作。\n\
grove|We walked through the bamboo grove.|我們走過竹林。\n\
grow|The boy grew into a tall man.|男孩長成高大的男人。|She grew up in Tainan.|她在台南長大。\n\
grower|Coffee growers want better prices.|咖啡農想要更好的價格。\n\
growl|The dog growled at the stranger.|狗對陌生人低吼。\n\
growth|There has been rapid growth in online sales.|網路銷售快速成長。|Sleep is important for children's growth.|睡眠對兒童成長很重要。\n\
grumble|He grumbled about the food.|他抱怨食物。\n\
guarantee|Hard work does not guarantee success.|努力不保證成功。\n\
guard|Two soldiers guard the gate against thieves.|兩名士兵看守大門防小偷。|The news caught me off guard.|這消息讓我措手不及。\n\
guardian|You need a guardian's signature.|你需要監護人簽名。\n\
guava|Guava is rich in vitamin C.|芭樂富含維生素 C。\n\
guess|Can you guess the answer?|你能猜出答案嗎？\n\
guest|We have guests for dinner tonight.|今晚有客人來吃飯。\n\
guidance|He finished the work under her guidance.|他在她的指導下完成工作。\n\
guide|He guided us through the forest.|他帶我們穿過森林。|This book is a guide to healthy living.|這本書是健康生活指南。\n\
guideline|Follow the safety guidelines.|遵守安全準則。\n\
guilt|She felt guilt over the lie.|她為說謊感到愧疚。\n\
guilty|He was found guilty of murder.|他被判謀殺有罪。|I feel guilty about lying to her.|我對她說謊感到內疚。\n\
guitar|He taught himself to play the guitar.|他自學吉他。\n\
gulf|There is a wide gulf between rich and poor.|貧富之間有很大的鴻溝。\n\
gulp|He gulped down the water.|他大口灌下水。\n\
gum|Don't chew gum in class.|上課不要嚼口香糖。\n\
gun|The country has strict gun control laws.|那個國家有嚴格的槍枝管制法。\n\
guru|He is a famous business guru.|他是知名商業大師。\n\
gut|Trust your gut feeling.|相信你的直覺。\n\
gutter|Leaves blocked the gutter.|葉子堵住水溝。\n\
guy|He is a really nice guy.|他真的是個好人。\n\
gym|She works out at the gym.|她在健身房運動。\n\
gymnasium|The ceremony was held in the gymnasium.|典禮在體育館舉行。\n\
habit|She has a habit of biting her nails.|她有咬指甲的習慣。|It's hard to break a bad habit.|改掉壞習慣很難。\n\
habitat|The animals lost their natural habitat.|這些動物失去了自然棲息地。\n\
habitual|He is a habitual liar.|他慣於說謊。\n\
hack|Someone hacked into my account.|有人駭入我的帳號。\n\
hacker|Hackers broke into the bank's system.|駭客入侵銀行系統。\n\
hacking|Hacking is a serious crime.|駭客行為是嚴重的犯罪。\n\
hail|The film was hailed as a masterpiece.|這電影被譽為傑作。\n\
hair|She brushes her hair every morning.|她每天早上梳頭髮。\n\
haircut|I need to get a haircut.|我需要剪頭髮。\n\
hairdresser|She goes to the hairdresser's every month.|她每個月去美髮院。\n\
hairstyle|I like your new hairstyle.|我喜歡你的新髮型。\n\
half|I ate half of the cake.|我吃了半個蛋糕。\n\
halfway|He left halfway through the movie.|電影看到一半他就離開了。\n\
hall|The restroom is down the hall.|洗手間在走廊那頭。\n\
hallway|His office is down the hallway.|他的辦公室在走廊那頭。\n\
halt|The car came to a halt.|車子停了下來。\n\
ham|I ordered a ham sandwich.|我點了火腿三明治。\n\
hamburger|He ate two hamburgers for lunch.|他午餐吃了兩個漢堡。\n\
hammer|They finally hammered out an agreement.|他們終於談出協議。\n\
hamper|Rain hampered the rescue.|雨阻礙了救援。\n\
hand|Please hand in your homework.|請交作業。|On the other hand, it is cheaper.|另一方面，它比較便宜。\n\
handbook|Read the student handbook.|閱讀學生手冊。\n\
handcrafted|They sell handcrafted bags.|他們賣手工包。\n\
handful|Only a handful of people came.|只有少數幾人來。\n\
handgun|The thief had a handgun.|小偷有手槍。\n\
handheld|He bought a handheld game console.|他買了掌上型遊戲機。\n\
handicap|He overcame his handicap.|他克服了障礙。\n\
handicraft|The village is known for its handicrafts.|這村莊以手工藝品聞名。\n\
handily|The hotel is handily located near the station.|飯店位置便利，靠近車站。\n\
handkerchief|He wiped his face with a handkerchief.|他用手帕擦臉。\n\
handle|I can't handle the stress.|我無法應付這種壓力。|Handle the glasses with care.|小心拿玻璃杯。\n\
handout|The teacher gave us a handout.|老師發講義給我們。\n\
handshake|He gave me a firm handshake.|他有力地跟我握手。\n\
handsome|He made a handsome profit.|他賺了可觀的利潤。\n\
handwriting|His handwriting is hard to read.|他的字很難辨認。\n\
handwritten|She sent me a handwritten letter.|她寄給我一封手寫信。\n\
handy|A small knife comes in handy.|小刀很好用。\n\
hang|He hung the picture on the wall.|他把畫掛在牆上。|We hung out at the mall.|我們在購物中心閒晃。\n\
hanger|Put your jacket on a hanger.|把夾克掛在衣架上。\n\
happen|What happened to your leg?|你的腿怎麼了？|I happened to see him there.|我碰巧在那裡看到他。\n\
happily|They lived happily ever after.|他們從此過著幸福快樂的日子。\n\
happiness|Money can't buy happiness.|金錢買不到快樂。\n\
happy|I'm happy for you.|我為你高興。|She is happy with her new job.|她對新工作很滿意。\n\
harass|He was harassed by reporters.|他被記者騷擾。\n\
harassment|Harassment is never acceptable.|騷擾絕對不可接受。\n\
harbor|The boats are in the harbor.|船停在港口。\n\
hard|It is hard to say no.|很難開口拒絕。|He works hard for his family.|他為家人努力工作。\n\
harden|The mud hardened in the sun.|泥巴在太陽下變硬。\n\
hardly|I can hardly hear you.|我幾乎聽不到你說話。|She hardly ever eats meat.|她幾乎不吃肉。\n\
hardship|They went through many hardships.|他們經歷許多苦難。\n\
hardware|He bought nails at the hardware store.|他在五金行買釘子。\n\
hardy|These plants are hardy.|這些植物很耐寒。\n\
hare|The hare ran faster than the tortoise.|野兔跑得比烏龜快。\n\
harm|The dog won't do you any harm.|那隻狗不會傷害你。|Smoking can cause harm to your lungs.|抽菸會傷害你的肺。\n\
harmful|Too much sugar is harmful to your health.|太多糖對健康有害。|Sunscreen blocks harmful rays from the sun.|防曬乳能阻擋太陽的有害光線。\n\
harmless|The spider is harmless.|這蜘蛛無害。\n\
harmonica|He played the harmonica by the river.|他在河邊吹口琴。\n\
harmonious|They have a harmonious relationship.|他們關係和諧。\n\
harmoniously|People live harmoniously in the village.|村民和睦相處。\n\
harmony|We should live in harmony with nature.|我們應該與自然和諧共處。|The colors are in perfect harmony.|這些顏色非常協調。\n\
harness|We can harness the power of the wind.|我們可以利用風力。\n\
harsh|The teacher was too harsh on him.|老師對他太嚴厲。|Few animals can survive the harsh winter.|很少動物能熬過嚴酷的冬天。\n\
harshly|He was harshly criticized.|他遭嚴厲批評。\n\
harvest|Farmers harvest rice twice a year.|農夫一年收割兩次稻米。\n\
haste|He left in haste.|他匆忙離開。\n\
hasten|I hasten to add that it's not your fault.|我要趕緊補充，這不是你的錯。\n\
hastily|Don't make decisions hastily.|別倉促做決定。\n\
hasty|Don't make a hasty decision.|別倉促做決定。\n\
hat|He took off his hat.|他脫下帽子。\n\
hatch|The eggs will hatch soon.|蛋快孵化了。\n\
hate|I hate getting up early.|我討厭早起。\n\
hateful|He apologized for his hateful words.|他為惡毒的話道歉。\n\
hatred|His eyes were full of hatred.|他眼中充滿仇恨。\n\
haul|They hauled the boat onto the beach.|他們把船拖上沙灘。\n\
haunt|The memory still haunts him.|那記憶仍糾纏著他。\n\
have|I have to go now.|我現在得走了。|She had her hair cut yesterday.|她昨天剪了頭髮。\n\
hawk|The guard watched him like a hawk.|警衛緊盯著他。\n\
hay|I'm tired. Time to hit the hay.|我累了，該睡了。\n\
hazard|Smoking is a health hazard.|吸菸危害健康。\n\
hazardous|Smoking is hazardous to your health.|吸菸有害健康。\n\
head|They are heading for the beach.|他們正前往海灘。|She is head of the company.|她是公司負責人。\n\
head-on|The two cars crashed head-on.|兩車迎面相撞。\n\
headache|I have a bad headache.|我頭很痛。\n\
heading|Read the heading first.|先讀標題。\n\
headline|The story made headlines.|這件事上了頭條。\n\
headphone|She studies with her headphones on.|她戴著耳機念書。\n\
headquarters|The company's headquarters is in Hsinchu.|公司總部在新竹。\n\
heal|The wound will heal in a week.|傷口一週就會癒合。\n\
healer|Time is a great healer.|時間是最好的療傷者。\n\
healing|Sleep helps the healing process.|睡眠有助療癒過程。\n\
health|Smoking is bad for your health.|吸菸有害健康。\n\
healthcare|Taiwan has a good healthcare system.|臺灣有良好的醫療體系。\n\
healthful|Eat healthful food every day.|每天吃有益健康的食物。\n\
healthy|Exercise keeps you healthy.|運動讓你保持健康。\n\
heap|There is a heap of clothes on the bed.|床上有一堆衣服。\n\
hear|Have you heard about the accident?|你聽說那場意外了嗎？|I look forward to hearing from you.|我期待收到你的消息。\n\
heart|She learned the poem by heart.|她把詩背下來。|He has a kind heart.|他心地善良。\n\
heartbeat|I would do it in a heartbeat.|我會毫不猶豫地做。\n\
heartbreak|She wrote a song about heartbreak.|她寫了一首心碎的歌。\n\
heartbreaking|It was a heartbreaking story.|那是令人心碎的故事。\n\
heartbroken|He was heartbroken when his dog died.|狗死時他心碎了。\n\
hearted|She is a kind-hearted woman.|她是好心的女士。\n\
heartily|He laughed heartily.|他開懷大笑。\n\
heartwarming|The film is heartwarming.|這電影很溫馨。\n\
hearty|They gave us a hearty welcome.|他們給我們熱烈的歡迎。\n\
heat|Heat the soup for five minutes.|把湯加熱五分鐘。\n\
heater|Turn on the heater; it's freezing.|開暖氣，好冷。\n\
heaven|The island is heaven on earth.|這座島是人間天堂。\n\
heavily|It rained heavily last night.|昨晚下大雨。\n\
heavy|We were stuck in heavy traffic.|我們塞在車陣中。\n\
hedge|He trimmed the hedge.|他修剪樹籬。\n\
heel|She doesn't like wearing high heels.|她不喜歡穿高跟鞋。\n\
height|He is afraid of heights.|他怕高。\n\
heighten|The film heightened public awareness.|這部電影提高大眾意識。\n\
heir|He is the heir to the throne.|他是王位繼承人。\n\
helicopter|The injured were taken away by helicopter.|傷者由直升機送走。\n\
hell|They went through hell during the war.|他們在戰爭中受盡苦難。\n\
hello|Say hello to your parents for me.|代我向你父母問好。\n\
helmet|You must wear a helmet when riding.|騎車時必須戴安全帽。\n\
help|She helped me with my homework.|她幫我做作業。|I couldn't help laughing.|我忍不住笑了。\n\
helpful|Your advice was very helpful.|你的建議很有幫助。\n\
helpless|The baby is completely helpless.|嬰兒完全無助。\n\
hemisphere|It is summer in the southern hemisphere now.|現在南半球是夏天。\n\
hen|The hen lays an egg every day.|這隻母雞每天下一顆蛋。\n\
hence|He was ill, hence his absence.|他生病了，因此缺席。\n\
herald|The invention heralded a new age.|這發明宣告新時代來臨。\n\
herb|Chinese herbs are used to treat colds.|中草藥用來治療感冒。\n\
herbal|She drinks herbal tea.|她喝花草茶。\n\
herd|A herd of cows crossed the road.|一群牛過馬路。\n\
here|Here comes the bus.|公車來了。\n\
hereafter|Hereafter, he will be called \"the buyer\".|以下稱他為「買方」。\n\
heritage|We must protect our cultural heritage.|我們必須保護文化遺產。\n\
hermit|He lives like a hermit.|他過得像隱士。\n\
hero|He is a national hero.|他是民族英雄。\n\
heroic|They made a heroic effort.|他們做出英勇的努力。\n\
heroin|He was addicted to heroin.|他海洛因成癮。\n\
hesitantly|She answered hesitantly.|她猶豫地回答。\n\
hesitate|Don't hesitate to ask me for help.|別猶豫，儘管找我幫忙。\n\
hesitation|She agreed without hesitation.|她毫不猶豫地答應。\n\
heterosexual|The law applies to heterosexual and gay couples.|這法律適用於異性戀與同性伴侶。\n\
hide|He hid the truth from his wife.|他對妻子隱瞞真相。|The cat hid under the bed.|貓躲在床底下。\n\
hideaway|They found a quiet hideaway by the sea.|他們找到海邊的安靜隱居處。\n\
hierarchy|There is a strict hierarchy in the army.|軍隊有嚴格階級。\n\
high|The price is too high.|價格太高了。\n\
highland|Tea is grown in the highlands.|茶種在高地。\n\
highlight|The report highlights the need for clean water.|報告強調乾淨水源的必要。|The highlight of the trip was the night market.|這趟旅行最精彩的是夜市。\n\
highly|This book is highly recommended.|這本書大受推薦。\n\
highway|He was driving on the highway.|他正開在公路上。\n\
hijack|Terrorists hijacked the plane.|恐怖分子劫持了飛機。\n\
hike|We went hiking in the mountains.|我們去山裡健行。|They hiked up the hill.|他們徒步上山。\n\
hiker|Rescuers found the missing hikers.|搜救人員找到失蹤的登山客。\n\
hilarious|The movie was hilarious.|這電影超好笑。\n\
hill|They climbed up the hill.|他們爬上山丘。\n\
hilltop|The castle stands on a hilltop.|城堡矗立在山頂。\n\
hinder|Bad weather hindered the search.|壞天氣妨礙搜救。\n\
hinge|The plan hinges on his decision.|計畫取決於他的決定。\n\
hint|Give me a hint.|給我一點提示。\n\
hip|She stood with her hands on her hips.|她雙手叉腰站著。\n\
hippopotamus|The hippopotamus spends most of the day in water.|河馬白天大多待在水裡。\n\
hire|The company hired her as an engineer.|公司聘她當工程師。|They hired a guide to show them around.|他們請了一位導遊帶他們參觀。\n\
historian|Historians disagree about the cause of the war.|歷史學家對戰爭原因看法不一。\n\
historic|It was a historic moment.|那是歷史性的時刻。\n\
historical|The film is based on historical events.|這部電影根據史實改編。\n\
historically|The site is historically important.|這地點有重要歷史意義。\n\
history|This is the biggest storm in history.|這是史上最大的暴風雨。\n\
hit|A car hit the tree.|車撞到樹。|The song was a big hit.|那首歌大受歡迎。\n\
hive|The office was a hive of activity.|辦公室一片忙碌。\n\
hoarse|His voice was hoarse from shouting.|他喊到聲音沙啞。\n\
hoax|The photo turned out to be a hoax.|那照片原來是騙局。\n\
hobby|His hobby is collecting stamps.|他的嗜好是集郵。\n\
hockey|Ice hockey is popular in Canada.|冰上曲棍球在加拿大很受歡迎。\n\
hoist|They hoisted the flag.|他們升旗。\n\
hold|Hold on to the rope.|抓緊繩子。|Please hold the door for me.|請幫我扶著門。\n\
holder|He is the world record holder.|他是世界紀錄保持人。\n\
hole|There is a hole in my sock.|我的襪子有個洞。\n\
holiday|They are on holiday in Spain.|他們在西班牙度假。\n\
hollow|The old tree is hollow inside.|這老樹裡面是空的。\n\
holy|Jerusalem is a holy city.|耶路撒冷是聖城。\n\
home|I got home at eight.|我八點到家。\n\
homeland|The refugees hope to return to their homeland.|難民希望返回祖國。\n\
homeless|The flood left thousands homeless.|水災使數千人無家可歸。\n\
homely|The inn has a homely atmosphere.|這旅館有家的氣氛。\n\
homemaker|She is a full-time homemaker.|她是全職家管。\n\
homeowner|Homeowners must pay the tax.|屋主必須繳稅。\n\
homesick|I feel homesick at times.|我有時會想家。\n\
hometown|Tainan is my hometown.|台南是我的家鄉。\n\
homework|Have you done your homework?|你功課做了嗎？\n\
homosexual|Homosexual couples can now marry in Taiwan.|同性伴侶現在可以在臺灣結婚。\n\
honest|To be honest, I don't like it.|老實說，我不喜歡。\n\
honesty|I appreciate your honesty.|我欣賞你的誠實。\n\
honey|Add some honey to the tea.|在茶裡加些蜂蜜。\n\
honeybee|Honeybees make honey.|蜜蜂釀蜜。\n\
honeymoon|They went to Bali on their honeymoon.|他們去峇里島度蜜月。\n\
honor|It is an honor to meet you.|很榮幸見到你。|A statue was built in honor of the brave firefighter.|為了紀念那位勇敢的消防員，建了一座雕像。\n\
honorable|It was an honorable decision.|那是可敬的決定。\n\
honorary|She received an honorary degree.|她獲頒榮譽學位。\n\
hood|He opened the hood of the car.|他打開引擎蓋。\n\
hook|She got hooked on the TV show.|她迷上了那個電視節目。\n\
hoop|He threw the ball through the hoop.|他把球投進籃框。\n\
hop|He hopped on the bus.|他跳上公車。\n\
hope|I hope to see you again.|我希望再見到你。|There is little hope of finding him.|找到他的希望渺茫。\n\
hopeful|I am hopeful about the future.|我對未來抱持希望。\n\
hopefully|Hopefully, it won't rain tomorrow.|希望明天別下雨。\n\
hopeless|The situation seems hopeless.|情況似乎無望。\n\
hopelessness|She had a feeling of hopelessness.|她感到絕望。\n\
horizon|Travel broadens our horizons.|旅行拓展我們的視野。\n\
horizontal|Draw a horizontal line.|畫一條水平線。\n\
horizontally|Hold the stick horizontally.|把棍子水平握著。\n\
hormone|Stress hormones affect your sleep.|壓力荷爾蒙影響睡眠。\n\
horn|He blew the car horn.|他按汽車喇叭。\n\
horrible|I had a horrible dream.|我做了可怕的夢。\n\
horrify|We were horrified by the news.|我們對這消息感到震驚。\n\
horrifying|It was a horrifying sight.|那是駭人的景象。\n\
horror|He watched in horror.|他驚恐地看著。\n\
horse|She learned to ride a horse.|她學會騎馬。\n\
horseback|He arrived on horseback.|他騎馬到來。\n\
hose|He hosed down the car.|他用水管沖洗車子。\n\
hospitable|The locals are hospitable to visitors.|當地人對訪客很好客。\n\
hospital|He is in the hospital.|他住院了。\n\
hospitality|Thank you for your hospitality.|謝謝你的款待。\n\
hospitalize|He was hospitalized for a week.|他住院一週。\n\
host|Japan hosted the Olympic Games.|日本主辦了奧運。\n\
hostage|Three people were held hostage.|三人被挾持為人質。\n\
hostel|We stayed in a youth hostel.|我們住在青年旅館。\n\
hostile|They were hostile to outsiders.|他們對外人有敵意。\n\
hostility|There is hostility between the two groups.|兩群人間有敵意。\n\
hot|It's hot and humid today.|今天又熱又潮濕。\n\
hotel|We stayed at a hotel by the sea.|我們住在海邊的飯店。\n\
hotly|The topic is hotly debated.|這話題爭論激烈。\n\
hotspot|The beach is a tourist hotspot.|這海灘是熱門景點。\n\
hound|Reporters hounded the actor.|記者緊追那位演員。\n\
hour|I waited for half an hour.|我等了半小時。\n\
hourly|Buses run hourly.|公車每小時一班。\n\
house|They bought a new house.|他們買了新房子。\n\
household|She does most of the household chores.|她做大部分的家事。\n\
housekeeper|The housekeeper cleans the rooms every day.|管家每天打掃房間。\n\
housewife|My mother is a busy housewife.|我媽媽是忙碌的家庭主婦。\n\
housework|The couple share the housework.|夫妻倆分擔家事。\n\
housing|The city needs affordable housing.|這城市需要平價住宅。\n\
hover|A helicopter hovered over the building.|一架直升機在大樓上空盤旋。\n\
how|I don't know how to swim.|我不會游泳。\n\
however|It was cold; however, they went swimming.|天氣很冷，但他們還是去游泳。\n\
howl|The wolf howled at the moon.|狼對著月亮嚎叫。\n\
hue|The sky turned a golden hue.|天空變成金黃色調。\n\
hug|She gave me a big hug.|她給我一個大擁抱。\n\
huge|The concert was a huge success.|演唱會非常成功。\n\
hugely|The series is hugely popular.|這系列極受歡迎。\n\
hum|She hummed a tune while cooking.|她邊煮飯邊哼歌。\n\
human|The human body is amazing.|人體很神奇。\n\
humane|Animals deserve humane treatment.|動物應受人道對待。\n\
humanity|War is a crime against humanity.|戰爭是違反人性的罪行。\n\
humankind|The invention benefited humankind.|這項發明造福人類。\n\
humble|He is humble about his success.|他對成功很謙虛。\n\
humbly|He humbly accepted the prize.|他謙虛地接受獎項。\n\
humid|Summer in Taiwan is hot and humid.|臺灣夏天又熱又濕。\n\
humidity|The humidity is high in summer.|夏天濕度高。\n\
humiliate|He was humiliated in front of the class.|他在全班面前被羞辱。\n\
humiliation|He couldn't bear the humiliation.|他受不了羞辱。\n\
humor|He has a good sense of humor.|他很有幽默感。\n\
humorous|He told a humorous story.|他講了一個幽默的故事。\n\
humorously|He humorously described his trip.|他幽默地描述旅行。\n\
hunch|I have a hunch that he will win.|我有預感他會贏。\n\
hundred|Hundreds of people joined the race.|數百人參加了比賽。\n\
hunger|Millions of people die of hunger.|數百萬人死於飢餓。\n\
hungry|He is hungry for success.|他渴望成功。|I'm so hungry.|我好餓。\n\
hunt|They hunt for food in the forest.|他們在森林狩獵找食物。|She is hunting for a new job.|她正在找新工作。\n\
hunter|Early humans were hunters.|早期人類是獵人。\n\
hurdle|Money is the biggest hurdle.|錢是最大的障礙。\n\
hurl|He hurled a stone at the window.|他朝窗戶猛擲石頭。\n\
hurricane|The hurricane hit the coast.|颶風侵襲海岸。\n\
hurry|Hurry up, or we'll miss the train.|快點，不然會錯過火車。\n\
hurt|He hurt his foot.|他弄傷腳。|I didn't mean to hurt your feelings.|我無意傷你的心。\n\
hurtful|He said something hurtful.|他說了傷人的話。\n\
husband|Her husband does the cooking.|她先生負責煮飯。\n\
hush|A hush fell over the crowd.|人群安靜下來。\n\
hut|They live in a small straw hut.|他們住在小茅屋。\n\
hybrid|He drives a hybrid car.|他開油電混合車。\n\
hydrated|Drink water to stay hydrated.|喝水保持水分。\n\
hydrogen|Water is made up of hydrogen and oxygen.|水由氫和氧組成。\n\
hygiene|Good hygiene prevents disease.|良好的衛生預防疾病。\n\
hymn|The choir sang a hymn.|合唱團唱了一首聖歌。\n\
hyperactive|The boy is hyperactive.|這男孩過動。\n\
hypnosis|He quit smoking through hypnosis.|他透過催眠戒菸。\n\
hypnotize|The crowd was hypnotized by her voice.|群眾被她的聲音迷住。\n\
hypocrisy|I can't stand his hypocrisy.|我受不了他的虛偽。\n\
hypocrite|He is a hypocrite.|他是偽君子。\n\
hypothesis|They tested the hypothesis.|他們檢驗這假設。\n\
hysterical|She became hysterical.|她變得歇斯底里。\n\
i|I am a high school student.|我是高中生。\n\
ice|Would you like some ice in your drink?|飲料要加冰嗎？\n\
iceberg|This is only the tip of the iceberg.|這只是冰山一角。\n\
icon|He is a cultural icon.|他是文化象徵。\n\
iconic|Taipei 101 is an iconic building.|臺北 101 是指標性建築。\n\
icy|Drive carefully on icy roads.|在結冰的路面要小心開車。\n\
idea|I have no idea what to do.|我不知道該怎麼辦。|The idea of living alone scares her.|獨自生活的念頭讓她害怕。\n\
ideal|This house is ideal for a small family.|這棟房子很適合小家庭。|In an ideal world, no one would be hungry.|在理想的世界裡，沒有人會挨餓。\n\
ideally|Ideally, you should sleep eight hours.|理想上，你該睡八小時。\n\
identical|This bag is identical to mine.|這個包包和我的一模一樣。|The two pictures look identical.|這兩張圖看起來一樣。\n\
identification|Please show your identification.|請出示身分證件。\n\
identify|The police identified the man as the thief.|警方認出那個男人是小偷。|Many readers identify with the main character.|許多讀者認同主角。\n\
identity|The police checked his identity.|警察查驗他的身分。\n\
ideology|The two parties differ in political ideology.|兩黨的政治意識形態不同。\n\
idiocy|It was pure idiocy to drive so fast.|開那麼快真是愚蠢。\n\
idiom|\"Break a leg\" is an English idiom.|「Break a leg」是英文慣用語。\n\
idiot|I felt like an idiot when I forgot her name.|我忘了她的名字，覺得自己像白癡。\n\
idiotic|That was an idiotic mistake.|那是愚蠢的錯誤。\n\
idle|The machines stood idle.|機器閒置著。\n\
idol|The singer is a teen idol.|那歌手是青少年偶像。\n\
if|If I were you, I would apologize.|如果我是你，我會道歉。\n\
ignorance|He did it out of ignorance.|他出於無知而那麼做。\n\
ignorant|I am ignorant of the law.|我對法律一無所知。\n\
ignore|He ignored my advice.|他不理會我的建議。\n\
ill|She fell ill last week.|她上週生病了。\n\
illegal|It is illegal to drive without a license.|無照駕駛是違法的。\n\
illegally|His car was illegally parked.|他的車違規停放。\n\
illegible|His handwriting is illegible.|他的字跡難以辨認。\n\
illness|He died after a long illness.|他久病後過世。\n\
illogical|His argument is illogical.|他的論點不合邏輯。\n\
illuminate|Lamps illuminated the street.|路燈照亮街道。\n\
illusion|The mirror creates an illusion of space.|鏡子營造空間寬敞的錯覺。\n\
illustrate|The chart illustrates how prices have changed.|圖表說明價格如何變化。|He illustrated his point with an example.|他舉例說明他的論點。\n\
illustration|The book has beautiful illustrations.|這本書有美麗的插圖。\n\
illustrator|She is an illustrator of children's books.|她是童書插畫家。\n\
image|The company wants to improve its image.|公司想改善形象。|The image on the screen was clear.|螢幕上的影像很清楚。\n\
imagery|The poem is full of rich imagery.|這首詩充滿豐富的意象。\n\
imaginary|The boy has an imaginary friend.|那男孩有個想像的朋友。\n\
imagination|The story is full of imagination.|這個故事充滿想像力。|Use your imagination to finish the picture.|發揮你的想像力完成這幅畫。\n\
imaginative|She is an imaginative writer.|她是富有想像力的作家。\n\
imagine|I can't imagine living without music.|我無法想像沒有音樂的生活。|Imagine that you are on the moon.|想像你在月球上。\n\
imitate|Children imitate their parents.|孩子會模仿父母。\n\
imitation|Children learn by imitation.|孩子從模仿中學習。\n\
immediate|The problem needs immediate attention.|這問題需要立即處理。\n\
immediately|Call me immediately if you need help.|需要幫忙就立刻打給我。\n\
immense|She felt immense joy.|她感到無比喜悅。\n\
immersed|She was immersed in her book.|她沉浸在書中。\n\
immigrant|The city has many immigrants from Asia.|這座城市有許多亞洲移民。|His grandparents were immigrants to Canada.|他的祖父母是加拿大移民。\n\
immigrate|They immigrated to Canada.|他們移民到加拿大。\n\
immigration|The country has strict immigration laws.|該國移民法很嚴格。\n\
imminent|A storm is imminent.|暴風雨即將來臨。\n\
immoral|It is immoral to steal.|偷竊是不道德的。\n\
immortal|His poems are immortal.|他的詩永垂不朽。\n\
immortality|The emperor sought immortality.|皇帝追求長生不死。\n\
immune|No one is immune to criticism.|沒有人能不受批評。|Vitamin C helps your immune system.|維他命 C 有助於免疫系統。\n\
impact|Social media has a huge impact on teenagers.|社群媒體對青少年影響很大。|The impact of the crash broke the window.|撞擊力震破了窗戶。\n\
impair|Alcohol impairs your judgment.|酒精損害判斷力。\n\
impartial|A judge must be impartial.|法官必須公正。\n\
impatience|He waited with impatience.|他不耐煩地等待。\n\
impatient|He is impatient with slow people.|他對動作慢的人沒耐心。\n\
impatiently|He waited impatiently.|他不耐煩地等著。\n\
imperative|It is imperative that we act now.|我們必須立刻行動。\n\
imperial|They visited the imperial palace.|他們參觀了皇宮。\n\
imperialism|The people fought against imperialism.|人民對抗帝國主義。\n\
impersonal|The letter was cold and impersonal.|那封信冷漠沒人情味。\n\
implement|The school implemented a new policy.|學校實施新政策。\n\
implementation|The implementation of the plan took months.|計畫的實施花了數月。\n\
implication|The decision has serious implications for schools.|這決定對學校有重大影響。\n\
implicit|There was an implicit threat in his words.|他話中隱含威脅。\n\
imply|Her words implied that she was unhappy.|她的話暗示她不開心。|What are you implying?|你在暗示什麼？\n\
impolite|It is impolite to point at people.|指著人不禮貌。\n\
import|Japan imports oil from other countries.|日本從其他國家進口石油。|Imported fruit is usually more expensive.|進口水果通常比較貴。\n\
importance|The doctor stressed the importance of sleep.|醫生強調睡眠的重要。|This matter is of great importance.|這件事非常重要。\n\
important|It is important to eat breakfast.|吃早餐很重要。|Family is important to me.|家人對我很重要。\n\
importantly|Most importantly, stay calm.|最重要的是保持冷靜。\n\
impose|The government imposed a new tax.|政府課徵新稅。\n\
imposing|The palace is an imposing building.|這宮殿氣勢宏偉。\n\
impossible|It is impossible to finish today.|今天不可能完成。\n\
impoverished|He came from an impoverished family.|他出身貧困家庭。\n\
impractical|The plan is impractical.|這計畫不切實際。\n\
impress|I was impressed by her courage.|她的勇氣讓我印象深刻。|He tried to impress the interviewer with his English.|他想用英文讓面試官留下好印象。\n\
impressed|I was impressed by her English.|她的英文令我佩服。\n\
impression|He made a good impression on me.|他給我留下好印象。\n\
impressive|His performance was impressive.|他的表現令人印象深刻。\n\
impressively|The team played impressively.|球隊表現令人印象深刻。\n\
imprint|The scene is imprinted on my mind.|那一幕印在我腦海裡。\n\
imprisonment|He was sentenced to life imprisonment.|他被判無期徒刑。\n\
improper|Improper use may cause injury.|使用不當可能造成傷害。\n\
improve|Reading will improve your writing.|閱讀會增進你的寫作。|His English has improved a lot.|他的英文進步很多。\n\
improvement|There has been an improvement in the weather.|天氣好轉了。|His work shows signs of improvement.|他的工作有進步的跡象。\n\
impulse|He bought it on impulse.|他一時衝動買了它。\n\
impulsive|He is an impulsive buyer.|他是衝動型的買家。\n\
impurity|The filter removes impurities from water.|濾網去除水中雜質。\n\
in|I will be back in an hour.|我一小時後回來。\n\
inability|His inability to listen is a problem.|他不會傾聽是個問題。\n\
inaction|People blamed the government for its inaction.|人們責怪政府毫無作為。\n\
inactive|The volcano is now inactive.|這座火山現在不活動。\n\
inactivity|Physical inactivity leads to weight gain.|缺乏運動導致變胖。\n\
inadequate|The food supply was inadequate.|食物供應不足。\n\
inanimate|A stone is an inanimate object.|石頭是無生命的物體。\n\
inappropriate|His joke was inappropriate for children.|他的笑話不適合兒童。\n\
inattentive|He is inattentive in class.|他上課不專心。\n\
inaugural|He gave his inaugural speech.|他發表就職演說。\n\
inauguration|The president's inauguration was held in May.|總統就職典禮在五月舉行。\n\
incapable|He is incapable of lying.|他不會說謊。\n\
incentive|Bonuses give workers an incentive to work hard.|獎金給員工努力的動力。\n\
inch|He is five feet six inches tall.|他身高五呎六吋。\n\
incidence|The incidence of cancer is rising.|癌症發生率上升。\n\
incident|The incident happened last night.|這事件發生在昨晚。\n\
incidentally|Incidentally, have you seen Tom?|對了，你有看到 Tom 嗎？\n\
inclination|I have no inclination to argue.|我不想爭辯。\n\
incline|I am inclined to agree.|我傾向同意。\n\
inclined|I am inclined to agree with you.|我傾向同意你。\n\
include|The price includes breakfast.|這個價格包含早餐。|Her hobbies include reading and swimming.|她的嗜好包括閱讀和游泳。\n\
including|Ten people came, including me.|包含我在內來了十人。\n\
inclusive|The price is inclusive of tax.|這價格含稅。\n\
income|They live on a low income.|他們靠低收入過活。\n\
incoming|The phone blocks some incoming calls.|這手機會封鎖某些來電。\n\
incomplete|The report is incomplete.|這報告不完整。\n\
inconvenience|We are sorry for the inconvenience.|造成不便，敬請見諒。\n\
inconvenient|I called at an inconvenient time.|我在不方便的時間打去。\n\
incorporate|The design incorporates local art.|這設計融入在地藝術。\n\
incorporation|The incorporation of games makes learning fun.|融入遊戲讓學習有趣。\n\
increase|There was an increase in the number of visitors.|訪客人數增加了。|The price increased from 50 to 80 dollars.|價格從五十元漲到八十元。\n\
increasingly|Yoga is becoming increasingly popular.|瑜珈越來越受歡迎。\n\
incredible|It is incredible that she survived.|她活下來真是不可思議。|The view from the top is incredible.|山頂的景色美得驚人。\n\
incredibly|The view was incredibly beautiful.|風景美得難以置信。\n\
incur|He incurred large debts.|他欠下大筆債。\n\
indebted|I am indebted to you for your help.|我很感激你的幫忙。\n\
indeed|It was indeed a great idea.|那的確是個好主意。\n\
independence|The country gained independence in 1960.|該國 1960 年獨立。\n\
independent|She is independent of her parents.|她不依賴父母。|He is old enough to be independent.|他夠大了可以獨立。\n\
independently|She can work independently.|她能獨立工作。\n\
index|Look it up in the index.|在索引裡查。\n\
indicate|The study indicates that exercise helps sleep.|研究指出運動有助睡眠。|A red light indicates danger.|紅燈表示危險。\n\
indication|There is no indication of rain.|沒有下雨的跡象。\n\
indicator|Price is not always an indicator of quality.|價格不一定是品質的指標。\n\
indifference|He showed indifference to the news.|他對這消息漠不關心。\n\
indifferent|He seems indifferent to other people's feelings.|他似乎對別人的感受漠不關心。|She gave me an indifferent look.|她冷淡地看我一眼。\n\
indifferently|He looked at me indifferently.|他冷漠地看著我。\n\
indigenous|These plants are indigenous to Taiwan.|這些植物是台灣原生的。|Indigenous people know the forest well.|原住民很了解森林。\n\
indigestion|Eating too fast causes indigestion.|吃太快會消化不良。\n\
indignant|She was indignant at the insult.|她對侮辱感到憤慨。\n\
indignation|He expressed his indignation at the decision.|他對決定表示憤慨。\n\
indirect|She gave an indirect answer.|她間接地回答。\n\
indirectly|The policy affects us indirectly.|這政策間接影響我們。\n\
indispensable|Water is indispensable to life.|水是生命不可或缺的。\n\
individual|Each individual is different.|每個人都不同。\n\
individualism|The culture values individualism.|這文化重視個人主義。\n\
individualistic|America is an individualistic society.|美國是個人主義社會。\n\
individually|The cookies are individually wrapped.|餅乾是個別包裝的。\n\
indoor|The hotel has an indoor pool.|這飯店有室內泳池。\n\
indoors|We stayed indoors all day.|我們整天待在室內。\n\
induce|The medicine induces sleep.|這藥會使人想睡。\n\
indulge|He indulged in video games.|他沉迷電玩。\n\
industrial|It is a large industrial city.|這是大型工業城市。\n\
industrialization|Industrialization changed the country.|工業化改變了這國家。\n\
industrialize|Japan industrialized rapidly.|日本快速工業化。\n\
industrious|He is an industrious student.|他是勤奮的學生。\n\
industry|He works in the film industry.|他在電影業工作。\n\
ineffective|The drug proved ineffective.|這藥證實無效。\n\
ineffectiveness|He admitted the ineffectiveness of the plan.|他承認計畫無效。\n\
inefficient|The old machine is inefficient.|這舊機器效率差。\n\
inevitability|We must accept the inevitability of change.|我們須接受改變必然發生。\n\
inevitable|Change is inevitable.|改變是不可避免的。\n\
inevitably|War inevitably leads to suffering.|戰爭必然帶來苦難。\n\
inexpensive|We found an inexpensive hotel.|我們找到便宜的旅館。\n\
inexperienced|He is still young and inexperienced.|他還年輕沒經驗。\n\
infancy|The technology is still in its infancy.|這科技仍在起步階段。\n\
infant|The infant slept in her arms.|嬰兒在她懷裡睡著。\n\
infect|Thousands of people were infected with the virus.|數千人感染了病毒。|One sick child can infect the whole class.|一個生病的孩子可能傳染全班。\n\
infection|Wash your hands to prevent infection.|洗手以預防感染。|He has an ear infection.|他耳朵發炎。\n\
infectious|Laughter is infectious.|笑聲會傳染。\n\
infer|What can we infer from the passage?|我們可以從文章推論出什麼？|I inferred that she was not interested.|我推斷她沒興趣。\n\
inference|What inference can you draw from the passage?|你能從文章推論出什麼？\n\
inferior|He feels inferior to his brother.|他覺得自己比不上哥哥。\n\
inferiority|He suffers from an inferiority complex.|他有自卑感。\n\
infest|The house was infested with rats.|那房子老鼠成災。\n\
infinite|She has infinite patience.|她有無限的耐心。\n\
inflate|He inflated the balloon.|他把氣球充氣。\n\
inflation|Inflation has reached 5%.|通膨達到百分之五。\n\
inflict|The storm inflicted heavy damage.|暴風雨造成嚴重損害。\n\
influence|Friends have a great influence on teenagers.|朋友對青少年影響很大。|He was driving under the influence of alcohol.|他酒後駕車。\n\
influential|She is influential in the fashion world.|她在時尚界很有影響力。|He is one of the most influential writers of our time.|他是當代最有影響力的作家之一。\n\
influenza|The influenza virus spreads in winter.|流感病毒在冬天傳播。\n\
inform|Please inform us of any changes.|有任何變動請通知我們。|We were informed that the flight had been canceled.|我們被告知班機取消了。\n\
informal|It was an informal meeting.|那是非正式會議。\n\
information|You can find more information about the course on our website.|你可以在我們的網站找到更多關於課程的資訊。|She gave me a useful piece of information.|她給了我一個有用的資訊。\n\
informational|They handed out informational booklets.|他們發送資訊手冊。\n\
informative|The talk was very informative.|這場演講內容豐富。\n\
infrastructure|The government invested in infrastructure.|政府投資基礎建設。\n\
ingenious|It was an ingenious solution.|那是巧妙的解決辦法。\n\
ingenuity|The bridge shows human ingenuity.|這座橋展現人類的巧思。\n\
ingredient|Fresh ingredients make better food.|新鮮食材做出更好的食物。\n\
inhabit|Many birds inhabit the island.|許多鳥棲息在這島上。\n\
inhabitant|The island has 300 inhabitants.|這島有三百位居民。\n\
inherent|Risk is inherent in the job.|這工作本身就有風險。\n\
inherently|Mountain climbing is inherently dangerous.|登山本來就危險。\n\
inherit|He inherited the house from his uncle.|他從叔叔那裡繼承房子。\n\
initial|My initial reaction was surprise.|我最初的反應是驚訝。\n\
initially|Initially, I didn't like the city.|起初我不喜歡這城市。\n\
initiate|The school initiated a reading program.|學校開始推動閱讀計畫。|He was initiated into the club.|他正式加入社團。\n\
initiative|She took the initiative to help.|她主動幫忙。\n\
inject|The nurse injected him with the vaccine.|護理師幫他打疫苗。\n\
injection|The nurse gave me an injection.|護理師幫我打針。\n\
injure|Three people were injured in the accident.|三個人在意外中受傷。|He injured his back while playing tennis.|他打網球時傷到背。\n\
injury|He suffered a serious injury to his leg.|他的腿受了重傷。|Luckily, no injuries were reported.|幸好沒有傳出有人受傷。\n\
injustice|They fought against injustice.|他們對抗不公。\n\
ink|Please fill out the form in ink.|請用墨水筆填寫表格。\n\
inland|The storm moved inland.|暴風雨往內陸移動。\n\
inn|We stayed at a small country inn.|我們住在一間鄉村小旅店。\n\
innate|Children have an innate ability to learn language.|孩子天生有學語言的能力。\n\
inner|She found inner peace.|她找到內心的平靜。\n\
inning|He hit a home run in the last inning.|他在最後一局擊出全壘打。\n\
innocence|He proved his innocence in court.|他在法庭上證明清白。\n\
innocent|He was found innocent of the crime.|他被判無罪。\n\
innocently|\"What happened?\" he asked innocently.|他天真地問：「怎麼了？」\n\
innovation|The company is known for innovation in design.|這家公司以設計創新聞名。|Technological innovation changes our lives.|科技創新改變我們的生活。\n\
innovative|The company is known for innovative products.|該公司以創新產品聞名。\n\
innumerable|There are innumerable stars in the sky.|天上有無數星星。\n\
input|Thank you for your input.|謝謝你提供意見。\n\
inquire|He inquired about the train times.|他詢問火車時刻。\n\
inquiry|The police made inquiries about the man.|警方打聽那名男子的事。\n\
inquisitive|Children are naturally inquisitive.|孩子天生好問。\n\
insane|It is insane to drive so fast.|開這麼快真是瘋了。\n\
inscription|The inscription on the stone is hard to read.|石頭上的銘文很難辨讀。\n\
insect|Some people eat insects as food.|有些人把昆蟲當食物。\n\
insecticide|He sprayed insecticide on the plants.|他在植物上噴殺蟲劑。\n\
insecure|He feels insecure about his looks.|他對外表沒自信。\n\
insensitive|It was insensitive of him to say that.|他說那話真不體貼。\n\
inseparable|The two girls are inseparable.|這兩個女孩形影不離。\n\
insert|Insert the card into the machine.|把卡片插入機器。\n\
inside|He wore his T-shirt inside out.|他把 T 恤穿反了。\n\
insight|The book offers insight into Japanese culture.|這本書讓人深入了解日本文化。|Her comments were full of insight.|她的評論充滿洞見。\n\
insightful|She made an insightful comment.|她提出有見地的評論。\n\
insist|He insisted on paying for dinner.|他堅持付晚餐錢。|She insisted that we stay for lunch.|她堅持要我們留下吃午餐。\n\
insistence|I went at her insistence.|在她堅持下我去了。\n\
insomnia|He suffers from insomnia.|他有失眠問題。\n\
inspect|He inspected the car for damage.|他檢查車子有無損壞。\n\
inspection|The car passed the safety inspection.|車子通過安全檢查。\n\
inspector|The health inspector closed the restaurant.|衛生稽查員勒令餐廳停業。\n\
inspiration|Nature is a source of inspiration for many artists.|大自然是許多藝術家的靈感來源。|Her courage is an inspiration to us all.|她的勇氣鼓舞了我們所有人。\n\
inspirational|She gave an inspirational speech.|她發表激勵人心的演說。\n\
inspire|Her story inspired me to work harder.|她的故事激勵我更努力。|The painting was inspired by a dream.|這幅畫的靈感來自一場夢。\n\
inspiring|Her story is inspiring.|她的故事激勵人心。\n\
instability|Political instability hurts the economy.|政治不穩傷害經濟。\n\
install|They installed a camera in the hallway.|他們在走廊裝了攝影機。|I need to install the software on my computer.|我需要在電腦上安裝這個軟體。\n\
installation|The installation of the software takes an hour.|安裝這軟體要一小時。\n\
installment|He paid for the car in installments.|他分期付款買車。\n\
instance|For instance, you can walk to work.|舉例來說，你可以走路上班。|This is an instance of poor planning.|這是計畫不周的例子。\n\
instant|The book was an instant success.|這本書一推出就大受歡迎。\n\
instantly|I recognized her instantly.|我立刻認出她。\n\
instead|I ordered tea instead of coffee.|我點了茶而不是咖啡。|We didn't go out; we stayed home instead.|我們沒出門，而是待在家。\n\
instinct|Birds build nests by instinct.|鳥憑本能築巢。\n\
instinctive|It was an instinctive reaction.|那是本能反應。\n\
institute|He works at a research institute.|他在研究所工作。\n\
institution|Schools are educational institutions.|學校是教育機構。\n\
institutional|The school needs institutional reform.|學校需要體制改革。\n\
instruct|He instructed us to wait outside.|他指示我們在外面等。\n\
instruction|Follow the instructions on the box.|依照盒子上的說明。|He gave us instructions on how to use it.|他教我們如何使用。\n\
instructor|My driving instructor is very patient.|我的駕訓教練很有耐心。\n\
instrument|Can you play a musical instrument?|你會演奏樂器嗎？\n\
instrumental|She was instrumental in our success.|她對我們的成功很有幫助。\n\
insulation|The walls provide insulation against the cold.|牆壁能隔絕寒冷。\n\
insult|His words were an insult to me.|他的話對我是侮辱。\n\
insulting|His remark was insulting.|他的話很侮辱人。\n\
insurance|Do you have insurance against fire?|你有保火險嗎？|Health insurance covers most of the cost.|健康保險支付大部分費用。\n\
insure|The house is insured against fire.|這房子保了火險。\n\
intact|The building remained intact after the quake.|地震後那棟建築完好無損。\n\
intake|Reduce your salt intake.|減少鹽的攝取。\n\
integral|Music is an integral part of our lives.|音樂是我們生活不可或缺的部分。\n\
integrate|The course integrates theory with practice.|這課程結合理論與實務。\n\
integration|The project promotes racial integration.|這計畫促進種族融合。\n\
integrity|He is a man of integrity.|他是正直的人。\n\
intellect|She is a woman of great intellect.|她是才智過人的女性。\n\
intellectual|Chess is an intellectual activity.|西洋棋是智力活動。\n\
intelligence|Artificial intelligence is changing our lives.|人工智慧正在改變我們的生活。\n\
intelligent|Dolphins are highly intelligent.|海豚非常聰明。\n\
intelligently|She answered intelligently.|她聰明地回答。\n\
intelligible|His speech was barely intelligible.|他的話幾乎聽不懂。\n\
intend|I intend to study abroad next year.|我打算明年出國念書。|The book is intended for beginners.|這本書是給初學者的。\n\
intense|She was in intense pain.|她感到劇痛。\n\
intensely|He stared at her intensely.|他緊盯著她。\n\
intensify|The storm intensified overnight.|暴風雨一夜之間增強。\n\
intensity|The storm grew in intensity.|暴風雨增強了。\n\
intensive|I took an intensive English course.|我上了密集英語課程。\n\
intensively|She studied French intensively for a month.|她密集學法文一個月。\n\
intent|He is intent on winning.|他一心想贏。\n\
intention|I have no intention of hurting you.|我無意傷害你。|She has good intentions, but her words can hurt.|她是好意，但她的話可能傷人。\n\
intentionally|He did not hurt her intentionally.|他不是故意傷她。\n\
intently|He listened intently.|他專注地聽。\n\
interact|The robot can interact with humans.|這個機器人能和人互動。|Children learn by interacting with each other.|孩子透過彼此互動來學習。\n\
interaction|The app encourages interaction between teachers and students.|這個應用程式促進師生互動。|Children learn through interaction with others.|孩子透過與人互動來學習。\n\
interactive|The museum has interactive displays.|博物館有互動展示。\n\
intercept|The police intercepted the package.|警方攔截了包裹。\n\
interchangeable|The two terms are interchangeable.|這兩個詞可互換。\n\
interchangeably|The two words are used interchangeably.|這兩個字可互換使用。\n\
interest|He has an interest in history.|他對歷史有興趣。|The story interested the children.|這個故事引起孩子興趣。\n\
interested|I'm interested in learning Japanese.|我對學日文有興趣。|She is not interested in sports.|她對運動沒興趣。\n\
interesting|The book is very interesting.|這本書很有趣。\n\
interestingly|Interestingly, he never went to school.|有趣的是，他從沒上過學。\n\
interfere|Don't interfere with my work.|別妨礙我工作。\n\
interference|I don't want any interference in my life.|我不要別人干涉我的生活。\n\
interior|The interior of the car is clean.|車內很乾淨。\n\
intermediate|I'm at the intermediate level.|我是中級程度。\n\
internal|He suffered internal injuries.|他受了內傷。\n\
international|English is an international language.|英語是國際語言。\n\
internet|I found the answer on the Internet.|我在網路上找到答案。|You can surf the Internet for free here.|這裡可以免費上網。\n\
interpersonal|The job requires good interpersonal skills.|這工作需要良好的人際技巧。\n\
interpret|Her silence was interpreted as agreement.|她的沉默被解讀為同意。|People interpret the poem in different ways.|人們用不同方式詮釋這首詩。\n\
interpretation|His interpretation of the poem is interesting.|他對這首詩的詮釋很有趣。|The law is open to interpretation.|這條法律可以有不同解讀。\n\
interpreter|He spoke through an interpreter.|他透過口譯發言。\n\
interrupt|Please don't interrupt me while I'm talking.|我說話時請不要打斷我。|The game was interrupted by rain.|比賽因雨中斷。\n\
interruption|She worked without interruption.|她不間斷地工作。\n\
intersect|The two roads intersect here.|兩條路在這裡交叉。\n\
intersection|Turn left at the next intersection.|下個十字路口左轉。\n\
interval|Buses leave at ten-minute intervals.|公車每十分鐘一班。\n\
intervene|The police intervened in the fight.|警察介入打鬥。\n\
intervention|The crisis needs government intervention.|這危機需要政府介入。\n\
interview|I have a job interview tomorrow.|我明天有工作面試。|She interviewed the actor for a magazine.|她為雜誌訪問那位演員。\n\
interviewee|The interviewee answered every question.|受訪者回答每個問題。\n\
interviewer|The interviewer asked about my hobbies.|面試官問我的嗜好。\n\
intimacy|There is an intimacy between them.|他們之間很親密。\n\
intimate|She is intimate with only a few friends.|她只和幾個朋友親近。|They had an intimate talk about their fears.|他們親密地聊了彼此的恐懼。\n\
intimately|The two problems are intimately related.|這兩個問題密切相關。\n\
intimidate|Don't let him intimidate you.|別讓他嚇唬你。\n\
intimidation|The gang used intimidation to get money.|幫派用恐嚇取財。\n\
into|I ran into an old friend yesterday.|我昨天巧遇一位老朋友。\n\
intolerant|He is lactose intolerant.|他有乳糖不耐症。\n\
intonation|Yes-no questions have a rising intonation.|是非問句語調上揚。\n\
intricate|The cloth has intricate patterns.|這布有精細複雜的圖案。\n\
intrigue|The mystery intrigued him.|這謎團引起他的興趣。\n\
intriguing|It is an intriguing idea.|這想法很引人好奇。\n\
introduce|He introduced me to his parents.|他把我介紹給他爸媽。|Potatoes were introduced to Europe from South America.|馬鈴薯從南美洲傳入歐洲。\n\
introduction|This course is an introduction to history.|這門課是歷史入門。|The introduction of computers changed offices.|電腦的引進改變了辦公室。\n\
introductory|I took an introductory course.|我上了入門課程。\n\
intrude|Sorry to intrude on your privacy.|抱歉侵犯你的隱私。\n\
intruder|The dog barked at the intruder.|狗對入侵者吠叫。\n\
intuition|Trust your intuition.|相信你的直覺。\n\
intuitive|The app is simple and intuitive.|這應用程式簡單又直覺。\n\
intuitively|She intuitively knew he was lying.|她直覺知道他在說謊。\n\
invade|The army invaded the country.|軍隊入侵該國。\n\
invader|They fought off the invaders.|他們擊退侵略者。\n\
invalid|Your ticket is invalid.|你的票無效。\n\
invaluable|Your advice was invaluable to me.|你的建議對我非常寶貴。\n\
invariably|He is invariably late.|他老是遲到。\n\
invasion|The photo was an invasion of privacy.|那照片侵犯隱私。\n\
invasive|It is an invasive species.|這是入侵物種。\n\
invent|Do you know who invented the telephone?|你知道電話是誰發明的嗎？|He invented an excuse for being late.|他編了一個遲到的藉口。\n\
invention|The invention of the light bulb changed the world.|燈泡的發明改變了世界。|Necessity is the mother of invention.|需要為發明之母。\n\
inventive|He is an inventive cook.|他是有創意的廚師。\n\
inventor|Bell was the inventor of the telephone.|貝爾是電話的發明者。\n\
inventory|The shop is closed to take inventory.|商店因盤點休息。\n\
invest|She invested all her money in the business.|她把所有的錢投資在這個事業。|Parents invest a lot of time in their children.|父母在孩子身上投入很多時間。\n\
investigate|The police are investigating the cause of the fire.|警方正在調查起火原因。|Scientists are investigating how the virus spreads.|科學家正在研究病毒如何傳播。\n\
investigation|The case is under investigation.|這案件調查中。\n\
investigator|Investigators found new evidence.|調查人員發現新證據。\n\
investment|Education is an investment in the future.|教育是對未來的投資。|She made a wise investment in the company.|她明智地投資那家公司。\n\
investor|The project attracted foreign investors.|這計畫吸引外國投資人。\n\
invisibility|He dreamed of invisibility.|他夢想能隱形。\n\
invisible|Air is invisible.|空氣是看不見的。\n\
invitation|I accepted her invitation to dinner.|我接受她的晚餐邀請。\n\
invite|She invited me to her party.|她邀我參加派對。|He was invited to give a talk.|他受邀演講。\n\
inviting|The pool looks inviting.|泳池看起來很誘人。\n\
invoke|He invoked his right to silence.|他行使緘默權。\n\
involve|The job involves traveling abroad.|這份工作需要出國。|More than fifty students were involved in the project.|超過五十名學生參與這個計畫。\n\
involvement|He denied any involvement in the crime.|他否認涉案。\n\
inward|She felt an inward peace.|她感到內心平靜。\n\
iron|Spinach is rich in iron.|菠菜富含鐵質。\n\
ironic|It is ironic that the fire station burned down.|消防局燒毀真諷刺。\n\
ironically|Ironically, the thief was robbed.|諷刺的是，小偷被搶了。\n\
irony|The irony is that he hates books.|諷刺的是他討厭書。\n\
irregular|\"Go\" is an irregular verb.|go 是不規則動詞。\n\
irrelevant|Your question is irrelevant to the topic.|你的問題與主題無關。\n\
irresponsible|It is irresponsible to drive after drinking.|酒後開車不負責任。\n\
irrigation|The farm needs irrigation.|這農場需要灌溉。\n\
irritability|Lack of sleep causes irritability.|睡眠不足導致易怒。\n\
irritable|He gets irritable when hungry.|他餓的時候很易怒。\n\
irritate|The smoke irritated my eyes.|煙刺激我的眼睛。\n\
irritation|The cream may cause skin irritation.|這乳霜可能引起皮膚不適。\n\
island|They live on a small island.|他們住在小島上。\n\
isle|They sailed to a small isle.|他們航行到一座小島。\n\
isolate|Patients with the virus were isolated from others.|感染病毒的病人與他人隔離。|The village was isolated by heavy snow.|村莊因大雪與外界隔絕。\n\
isolated|The village is isolated from the world.|這村莊與世隔絕。\n\
isolation|He lived in complete isolation.|他過著完全孤立的生活。\n\
issue|The two leaders discussed the issue of trade.|兩位領袖討論了貿易議題。|The school issued a new student card to me.|學校發了新的學生證給我。\n\
it|It is important to eat breakfast.|吃早餐很重要。\n\
itch|My back itches.|我的背很癢。\n\
itchy|My eyes are red and itchy.|我眼睛又紅又癢。\n\
item|There are ten items on the list.|清單上有十個項目。\n\
itinerary|Paris is on our itinerary.|巴黎在我們的行程上。\n\
ivory|The ivory trade is illegal.|象牙貿易是違法的。\n\
ivy|He attended an Ivy League school.|他就讀常春藤名校。\n\
jacket|Bring a jacket in case it gets cold.|帶件外套，以防變冷。\n\
jade|Jade Mountain is the highest peak in Taiwan.|玉山是臺灣最高峰。\n\
jail|He was sent to jail for robbery.|他因搶劫入獄。\n\
jam|I was stuck in a traffic jam.|我塞在車陣中。\n\
janitor|The janitor locks the doors at ten.|工友十點鎖門。\n\
january|She was born in January.|她1月出生。\n\
jar|Can you open this jar for me?|你能幫我打開這個罐子嗎？\n\
jasmine|I'd like a cup of jasmine tea.|我想要一杯茉莉花茶。\n\
jaw|His jaw dropped in surprise.|他驚訝得下巴掉下來。\n\
jaywalk|He was fined for jaywalking.|他因亂穿馬路被罰。\n\
jazz|She loves listening to jazz.|她很愛聽爵士樂。\n\
jealous|He is jealous of my success.|他嫉妒我的成功。\n\
jealousy|He acted out of jealousy.|他出於嫉妒而行動。\n\
jeans|She bought a new pair of jeans.|她買了一條新牛仔褲。\n\
jeep|We crossed the desert in a jeep.|我們開吉普車穿越沙漠。\n\
jelly|My legs turned to jelly.|我的腿都軟了。\n\
jeopardize|The scandal jeopardized his career.|醜聞危及他的事業。\n\
jerk|The bus stopped with a jerk.|公車猛然停下。\n\
jet|I still have jet lag.|我還有時差。\n\
jewel|The museum is the jewel in the city's crown.|這博物館是這城市最珍貴的寶藏。\n\
jewelry|She rarely wears jewelry.|她很少戴首飾。\n\
jigsaw|We did a jigsaw puzzle together.|我們一起拼圖。\n\
jingle|The coins jingled in his pocket.|硬幣在他口袋裡叮噹響。\n\
job|She got a job as a nurse.|她找到護理師的工作。|You did a good job!|你做得很好！\n\
jockey|The candidates are jockeying for position.|候選人正在爭取有利位置。\n\
jog|He goes jogging every morning.|他每天早上去慢跑。\n\
join|She joined in the game.|她加入遊戲。|Would you like to join us for dinner?|想和我們一起吃晚餐嗎？\n\
joint|It was a joint effort.|這是共同的努力。\n\
jointly|They jointly own the shop.|他們共同擁有這家店。\n\
joke|He told us a joke.|他講了個笑話給我們聽。\n\
jolly|Santa Claus is a jolly old man.|聖誕老人是個快活的老人。\n\
jot|I jotted down his phone number.|我匆匆記下他的電話。\n\
journal|She keeps a journal every day.|她每天寫日誌。\n\
journalism|She studied journalism in college.|她大學讀新聞。\n\
journalist|He is a journalist for a local paper.|他是地方報記者。\n\
journey|They set out on a long journey across the desert.|他們踏上橫越沙漠的漫長旅程。|Have a safe journey home.|祝你一路平安到家。\n\
joy|She jumped for joy.|她高興得跳起來。|The baby brought joy to the family.|寶寶為家裡帶來歡樂。\n\
joyful|It was a joyful occasion.|那是歡樂的場合。\n\
joyous|It was a joyous reunion.|那是歡樂的團聚。\n\
judge|You can't judge a book by its cover.|不能以貌取人。|Judging from his accent, he is from the south.|從口音判斷，他是南部人。\n\
judgment|I trust your judgment.|我相信你的判斷。\n\
judgmental|Don't be so judgmental.|別那麼愛評斷人。\n\
judicial|The public called for judicial reform.|民眾要求司法改革。\n\
jug|She poured water from the jug.|她從壺裡倒水。\n\
juice|I'd like a glass of orange juice.|我想要一杯柳橙汁。\n\
juicy|The steak was tender and juicy.|牛排又嫩又多汁。\n\
july|She was born in July.|她7月出生。\n\
jump|The cat jumped over the wall.|貓跳過牆。\n\
junction|Turn right at the junction.|在路口右轉。\n\
june|She was born in June.|她6月出生。\n\
jungle|Tigers live in the jungle.|老虎住在叢林裡。\n\
junior|She is in junior high school.|她念國中。\n\
junk|Try to eat less junk food.|試著少吃垃圾食物。\n\
jury|The jury found him guilty.|陪審團判他有罪。\n\
just|She looks just like her mother.|她長得就像她媽媽。\n\
justice|They fought for justice.|他們為正義奮鬥。\n\
justification|There is no justification for violence.|暴力沒有正當理由。\n\
justify|Nothing can justify his violent behavior.|沒有什麼能為他的暴力行為辯解。|How can you justify spending so much money?|你怎麼解釋花這麼多錢是合理的？\n\
justly|He was justly punished.|他受到公正的懲罰。\n\
juvenile|Juvenile crime is on the rise.|少年犯罪正在增加。\n\
kangaroo|Kangaroos carry their babies in a pouch.|袋鼠把寶寶放在育兒袋裡。\n\
keen|She is keen on learning new things.|她熱衷學習新事物。|Dogs have a keen sense of smell.|狗的嗅覺很敏銳。\n\
keenly|He is keenly aware of the problem.|他深切意識到這問題。\n\
keep|Keep away from the fire.|遠離火源。|She kept on talking.|她一直說個不停。\n\
keeper|The zoo keeper feeds the bears.|管理員餵熊。\n\
ketchup|I like ketchup on my fries.|我喜歡薯條加番茄醬。\n\
kettle|I'll put the kettle on for tea.|我來燒水泡茶。\n\
key|The key to good health is sleep.|健康的關鍵是睡眠。|He lost the key to his house.|他弄丟家裡鑰匙。\n\
keyboard|He spilled coffee on the keyboard.|他把咖啡灑在鍵盤上。\n\
keyword|Type a keyword into the search box.|在搜尋框輸入關鍵字。\n\
kick|He kicked the ball into the net.|他把球踢進網。\n\
kid|Don't worry. I'm just kidding.|別擔心，我只是開玩笑。\n\
kidnap|The businessman was kidnapped.|那位商人被綁架了。\n\
kidnapper|The kidnappers demanded a lot of money.|綁匪要求一大筆錢。\n\
kidney|He donated a kidney to his brother.|他捐一顆腎給弟弟。\n\
kill|Three people were killed in the accident.|三人在意外中喪生。\n\
killer|Heart disease is a major killer.|心臟病是主要的致命疾病。\n\
kilogram|The bag weighs ten kilograms.|這袋子重十公斤。\n\
kilometer|The beach is two kilometers from here.|海灘離這裡兩公里。\n\
kin|The hospital contacted his next of kin.|醫院聯絡他最近的親屬。\n\
kind|It was kind of you to help.|你願意幫忙真好心。|What kind of food do you like?|你喜歡哪種食物？\n\
kindergarten|My sister is a kindergarten teacher.|我姊姊是幼兒園老師。\n\
kindle|The book kindled my love of travel.|這本書點燃我對旅行的愛。\n\
kindly|She kindly offered to help.|她好心提議幫忙。\n\
kindness|Thank you for your kindness.|謝謝你的好意。\n\
king|The king ruled the country wisely.|國王明智地治理國家。\n\
kingdom|The king ruled his kingdom wisely.|國王睿智地治理王國。\n\
kinship|She felt a kinship with the girl.|她覺得和那女孩很親近。\n\
kiss|She kissed her son goodbye.|她和兒子吻別。\n\
kit|Keep a first-aid kit in the car.|車上放個急救箱。\n\
kitchen|She is cooking in the kitchen.|她在廚房煮飯。\n\
kite|They are flying kites on the beach.|他們在沙灘上放風箏。\n\
kitten|The cat has four kittens.|這貓有四隻小貓。\n\
knee|He got down on one knee and proposed.|他單膝跪下求婚。\n\
kneel|He knelt down to pray.|他跪下祈禱。\n\
knife|He cut the bread with a knife.|他用刀切麵包。\n\
knight|The queen knighted the scientist.|女王封那位科學家為爵士。\n\
knit|She is knitting a sweater.|她正在織毛衣。\n\
knob|He turned the knob and opened the door.|他轉動門把開門。\n\
knock|Someone is knocking on the door.|有人在敲門。|He was knocked down by a car.|他被車撞倒。\n\
knot|He tied a knot in the rope.|他在繩子上打結。\n\
know|I don't know the answer.|我不知道答案。\n\
know-how|They have the technical know-how.|他們有技術知識。\n\
knowledge|He has a good knowledge of history.|他歷史知識豐富。|To my knowledge, he is single.|據我所知他單身。\n\
knowledgeable|She is knowledgeable about wine.|她對酒很有研究。\n\
koala|Koalas sleep up to twenty hours a day.|無尾熊一天睡多達二十小時。\n\
lab|They tested the water in the lab.|他們在實驗室檢驗水質。\n\
label|Read the label on the bottle before taking the medicine.|吃藥前先看瓶子上的標籤。|He was labeled as a troublemaker.|他被貼上麻煩製造者的標籤。\n\
labor|The company needs cheap labor.|公司需要廉價勞力。\n\
laboratory|The samples were tested in the laboratory.|樣本在實驗室檢驗。\n\
laborer|He worked as a farm laborer.|他當過農場工人。\n\
laborious|Washing by hand is laborious.|用手洗很費力。\n\
lace|He bent down to tie his shoe laces.|他彎腰繫鞋帶。\n\
lack|The plant died from a lack of water.|植物因缺水枯死。|He lacks confidence.|他缺乏自信。\n\
lad|He is a fine young lad.|他是個好小夥子。\n\
ladder|He climbed the corporate ladder quickly.|他在公司很快步步高升。\n\
lady|Ladies first, please.|女士優先，請。\n\
ladybug|A ladybug landed on my hand.|一隻瓢蟲停在我手上。\n\
lag|I'm suffering from jet lag.|我有時差。\n\
lagoon|The children swam in the lagoon.|孩子們在潟湖游泳。\n\
lake|We went boating on the lake.|我們在湖上划船。\n\
lamb|We had lamb chops for dinner.|我們晚餐吃羊排。\n\
lament|They lamented the loss of their home.|他們哀嘆失去家園。\n\
lamp|She read under the desk lamp.|她在檯燈下看書。\n\
land|The plane landed on time.|飛機準時降落。\n\
landfill|Most plastic ends up in landfills.|大部分塑膠最後進了掩埋場。\n\
landing|The plane made an emergency landing.|飛機緊急迫降。\n\
landlady|My landlady is very kind.|我的女房東很親切。\n\
landlocked|Laos is a landlocked country.|寮國是內陸國。\n\
landlord|The landlord raised the rent.|房東漲房租。\n\
landmark|Taipei 101 is a famous landmark.|臺北 101 是著名地標。\n\
landmine|He stepped on a landmine.|他踩到地雷。\n\
landscape|He paints beautiful landscapes.|他畫美麗的風景。\n\
landslide|He won by a landslide.|他以壓倒性勝利當選。\n\
lane|Signal before changing lanes.|變換車道前要打方向燈。\n\
language|English is an international language.|英語是國際語言。\n\
lantern|People release sky lanterns in Pingxi.|人們在平溪放天燈。\n\
lap|The cat slept on her lap.|貓睡在她大腿上。\n\
large|He has a large number of books.|他有大量的書。\n\
largely|His success is largely due to luck.|他的成功主要靠運氣。\n\
larva|The larvae grow into butterflies.|幼蟲長成蝴蝶。\n\
laser|He had laser eye surgery.|他做了眼睛雷射手術。\n\
lash|Waves lashed the shore.|海浪拍打岸邊。\n\
last|The meeting lasted two hours.|會議持續兩小時。\n\
lastly|Lastly, I'd like to thank my parents.|最後，我想感謝父母。\n\
late|He was late for school again.|他上學又遲到。|She studied late into the night.|她讀書到深夜。\n\
lately|Have you seen him lately?|你最近見過他嗎？\n\
later|Sooner or later, he will find out.|他遲早會發現。\n\
latest|Hand it in by Friday at the latest.|最晚星期五交。\n\
latitude|The city is at a high latitude.|這城市位於高緯度。\n\
latter|Of the two, I prefer the latter.|兩者中我較喜歡後者。\n\
laugh|They laughed at his joke.|他們因他的笑話大笑。|Don't laugh at others.|不要嘲笑別人。\n\
laughter|The audience burst into laughter.|觀眾哄堂大笑。\n\
launch|The company launched a new product last week.|公司上週推出新產品。|The rocket was launched into space.|火箭被發射到太空。\n\
laundry|I do the laundry on Sundays.|我星期天洗衣服。\n\
laurel|Don't rest on your laurels.|別安於現有成就。\n\
lava|Lava flowed down the mountain.|熔岩流下山。\n\
lavish|They had a lavish wedding.|他們舉辦奢華婚禮。\n\
law|It is against the law to steal.|偷竊是違法的。|Everyone must obey the law.|每個人都必須守法。\n\
lawful|He is the lawful owner of the land.|他是這塊地的合法擁有者。\n\
lawmaker|Lawmakers voted for the bill.|立法委員投票支持法案。\n\
lawn|He mows the lawn every week.|他每週割草。\n\
lawsuit|She filed a lawsuit against the hospital.|她對醫院提起訴訟。\n\
lawyer|You should talk to a lawyer.|你應該找律師談。\n\
lay|She laid the baby on the bed.|她把寶寶放在床上。|The company laid off 200 workers.|公司裁員兩百人。\n\
layer|A thick layer of dust covered the table.|桌上覆蓋一層厚厚的灰塵。|The ozone layer protects us from harmful rays.|臭氧層保護我們免受有害光線傷害。\n\
layman|Can you explain it in layman's terms?|你可以用白話解釋嗎？\n\
layoff|The company announced layoffs.|公司宣布裁員。\n\
layout|I like the layout of the house.|我喜歡這房子的格局。\n\
lazy|He is too lazy to exercise.|他懶得運動。\n\
lead|All roads lead to Rome.|條條大路通羅馬。|Stress can lead to health problems.|壓力會導致健康問題。\n\
leader|She is the leader of the team.|她是隊長。\n\
leadership|The team did well under her leadership.|這隊在她領導下表現良好。\n\
leaf|The leaves turn red in autumn.|葉子在秋天變紅。\n\
league|He plays in the major leagues.|他在大聯盟打球。\n\
leak|Water is leaking from the pipe.|水正從水管漏出來。\n\
leakage|The explosion was caused by a gas leakage.|爆炸由瓦斯外洩引起。\n\
lean|She leaned against the wall.|她靠著牆。\n\
leap|The cat leaped onto the wall.|貓跳上了牆。\n\
learn|We learn from our mistakes.|我們從錯誤中學習。|He learned to swim last summer.|他去年夏天學會游泳。\n\
learned|He is a learned professor.|他是博學的教授。\n\
learner|She is a fast learner.|她學得很快。\n\
learning|Learning a language takes time and patience.|學語言需要時間和耐心。|Games can make learning more fun.|遊戲能讓學習更有趣。\n\
lease|They signed a two-year lease.|他們簽了兩年租約。\n\
least|You should sleep at least seven hours.|你應該至少睡七小時。\n\
leather|The bag is made of leather.|這包包是皮革製的。\n\
leave|She left for Japan this morning.|她今天早上出發去日本。|He left his umbrella on the bus.|他把傘忘在公車上。\n\
lecture|He gave a lecture on history.|他做了一場歷史演講。\n\
lecturer|She is a lecturer in economics.|她是經濟學講師。\n\
left|Turn left at the corner.|轉角左轉。\n\
leftover|We had leftovers for lunch.|我們午餐吃剩菜。\n\
leg|He broke his leg while skiing.|他滑雪時摔斷腿。\n\
legacy|He left a legacy of kindness.|他留下仁慈的典範。\n\
legal|It is not legal to drive without a license.|無照駕駛不合法。|You should seek legal advice.|你應該尋求法律諮詢。\n\
legally|The contract is legally binding.|這合約具法律約束力。\n\
legend|According to legend, a dragon lived in the lake.|傳說有一條龍住在湖裡。|He is a legend in the world of basketball.|他是籃球界的傳奇。\n\
legendary|He is a legendary basketball player.|他是傳奇籃球員。\n\
legislation|The government passed new legislation.|政府通過新法。\n\
legislative|The Legislative Yuan passed the bill.|立法院通過法案。\n\
legislator|The legislators passed the bill.|立委通過了法案。\n\
legislature|The legislature passed the bill.|立法機關通過法案。\n\
legitimate|He has a legitimate reason.|他有正當理由。\n\
legitimately|He earned the money legitimately.|他合法賺這筆錢。\n\
leisure|What do you do in your leisure time?|你休閒時做什麼？\n\
leisurely|We took a leisurely walk.|我們悠閒地散步。\n\
lemon|Add a slice of lemon to the water.|在水裡加一片檸檬。\n\
lemonade|The kids sold lemonade in summer.|孩子們夏天賣檸檬水。\n\
lend|Can you lend me some money?|你可以借我點錢嗎？\n\
length|The bridge is two miles in length.|這橋長兩英里。\n\
lengthen|She lengthened the skirt.|她把裙子放長。\n\
lengthy|He gave a lengthy explanation.|他做了冗長的解釋。\n\
lens|She wears contact lenses.|她戴隱形眼鏡。\n\
leopard|A leopard cannot change its spots.|本性難移。\n\
lesbian|The film tells a lesbian love story.|這部電影講述女同志的愛情故事。\n\
less|It takes less than an hour.|這花不到一小時。\n\
lessen|The pill lessened the pain.|藥丸減輕了疼痛。\n\
lesser|He chose the lesser of two evils.|他兩害相權取其輕。\n\
lesson|I learned a lesson from the mistake.|我從錯誤中學到教訓。\n\
lest|He whispered lest he wake the baby.|他低聲說話，以免吵醒寶寶。\n\
let|Don't let me down.|別讓我失望。|She let the dog out.|她把狗放出去。\n\
lethal|It is a lethal weapon.|這是致命武器。\n\
letter|I got a letter from my friend.|我收到朋友的信。\n\
lettuce|Add some lettuce to the sandwich.|在三明治裡加點生菜。\n\
level|The water level is rising.|水位正在上升。\n\
lever|Pull the lever to start the machine.|拉桿啟動機器。\n\
liability|The old car became a liability.|那輛舊車成了負擔。\n\
liable|He is liable for the damage.|他要為損害負責。\n\
liar|He called me a liar.|他說我是騙子。\n\
liberal|She studied at a liberal arts college.|她就讀文理學院。\n\
liberate|The army liberated the city.|軍隊解放了城市。\n\
liberation|They fought for the liberation of their country.|他們為國家解放而戰。\n\
liberty|They fought for liberty and equality.|他們為自由與平等而戰。\n\
librarian|Ask the librarian if you can't find the book.|找不到書可以問圖書館員。\n\
library|He borrowed a book from the library.|他從圖書館借了一本書。\n\
license|You need a license to drive.|開車需要駕照。|The shop is licensed to sell alcohol.|這家店有賣酒的執照。\n\
lick|The dog licked my hand.|狗舔我的手。\n\
lid|Put the lid on the pot.|把鍋蓋蓋上。\n\
lie|He lied to me about his age.|他對我謊報年齡。|The problem lies in the cost.|問題在於費用。\n\
lieutenant|He was promoted to lieutenant.|他晉升為中尉。\n\
life|He risked his life to save the child.|他冒生命危險救孩子。|She leads a simple life.|她過著簡單的生活。\n\
lifeboat|There weren't enough lifeboats on the ship.|船上救生艇不夠。\n\
lifeguard|There is no lifeguard on duty.|沒有救生員值班。\n\
lifeless|The town looks lifeless at night.|這城鎮晚上死氣沉沉。\n\
lifelike|The statue is very lifelike.|這雕像栩栩如生。\n\
lifeline|The radio was their only lifeline.|無線電是他們唯一的生命線。\n\
lifelong|They became lifelong friends.|他們成為一輩子的朋友。\n\
lifespan|Dogs have a shorter lifespan than humans.|狗的壽命比人類短。\n\
lifestyle|She leads a healthy lifestyle.|她過著健康的生活。\n\
lifetime|It is the chance of a lifetime.|這是一生難得的機會。\n\
lift|He lifted the heavy box.|他抬起沉重的箱子。\n\
light|In light of the news, we changed our plan.|鑑於這個消息，我們改變計畫。|The room was lit by candles.|房間用蠟燭照明。\n\
lighten|Can you lighten my workload?|你可以減輕我的工作量嗎？\n\
lighthouse|The lighthouse guides ships at night.|燈塔在夜裡指引船隻。\n\
lightly|Don't take his warning lightly.|別輕忽他的警告。\n\
lightning|The tree was struck by lightning.|那棵樹被閃電擊中。\n\
lightweight|She bought a lightweight laptop.|她買了輕巧的筆電。\n\
like|She looks like her mother.|她長得像媽媽。\n\
likelihood|There is little likelihood of rain today.|今天不太可能下雨。\n\
likely|It is likely to rain this afternoon.|今天下午可能會下雨。|She is the most likely person to win.|她是最有可能贏的人。\n\
likewise|He did likewise.|他也照做。\n\
liking|The soup is not to my liking.|這湯不合我口味。\n\
lily|The lilies smell wonderful.|百合花很香。\n\
limb|He lost a limb in the war.|他在戰爭中失去一肢。\n\
limit|There is a limit to my patience.|我的耐心是有限度的。|Limit your screen time to one hour a day.|把每天看螢幕的時間限制在一小時。\n\
limitation|Every machine has its limitations.|每台機器都有它的限制。|There is a limitation on the number of visitors.|訪客人數有限制。\n\
limited|Seats are limited.|座位有限。\n\
limousine|The star arrived in a limousine.|明星搭豪華轎車到場。\n\
limp|He walked with a limp.|他一跛一跛地走。\n\
line|People stood in line for tickets.|人們排隊買票。|The kids lined up.|孩子們排隊。\n\
lineage|He can trace his lineage back 300 years.|他能追溯家系三百年。\n\
linen|Don't wash your dirty linen in public.|家醜不可外揚。\n\
liner|The Titanic was a famous ocean liner.|鐵達尼號是著名的遠洋客輪。\n\
linger|The smell lingered in the room.|氣味在房裡久久不散。\n\
linguist|Linguists study how languages change.|語言學家研究語言如何改變。\n\
linguistic|Taiwan has rich linguistic diversity.|臺灣有豐富的語言多樣性。\n\
linguistics|She majored in linguistics.|她主修語言學。\n\
lining|Every cloud has a silver lining.|黑暗中總有一線光明。\n\
link|There is a link between smoking and cancer.|抽菸和癌症之間有關聯。|The tunnel links the two cities.|隧道連接兩座城市。\n\
lion|Lions hunt in groups.|獅子成群狩獵。\n\
lip|My lips are sealed.|我會守口如瓶。\n\
lipstick|She put on some lipstick.|她擦了口紅。\n\
liquid|Drink plenty of liquids.|多喝流質。\n\
liquor|It is illegal to sell liquor to minors.|賣酒給未成年者是違法的。\n\
list|Make a list of things to buy.|列出要買的東西。\n\
listen|She likes listening to music.|她喜歡聽音樂。|Listen for your name.|注意聽你的名字。\n\
listener|She is a good listener.|她很善於傾聽。\n\
liter|Drink two liters of water a day.|一天喝兩公升的水。\n\
literacy|The country has a high literacy rate.|這國家識字率高。\n\
literal|That is the literal meaning.|那是字面意思。\n\
literally|Don't take his words literally.|別照字面理解他的話。\n\
literary|She won a literary prize.|她得到文學獎。\n\
literate|Only half the people are literate.|只有一半的人識字。\n\
literature|She studies English literature.|她研讀英國文學。\n\
litter|Don't litter in the park.|別在公園亂丟垃圾。\n\
little|There is little time left.|剩下的時間不多了。\n\
live|He lives on a small income.|他靠微薄收入過活。|She lives with her aunt.|她和阿姨住。\n\
livelihood|Fishing is their livelihood.|捕魚是他們的生計。\n\
lively|The night market is lively.|夜市很熱鬧。\n\
liver|Alcohol harms the liver.|酒精傷肝。\n\
livestock|The drought killed many livestock.|乾旱害死許多牲畜。\n\
living|What do you do for a living?|你從事什麼工作？\n\
lizard|A lizard ran up the wall.|一隻蜥蜴爬上牆。\n\
load|They loaded the truck with fruit.|他們把水果裝上卡車。|She has loads of friends.|她有很多朋友。\n\
loaf|She bought two loaves of bread.|她買了兩條麵包。\n\
loan|He took out a loan to buy a house.|他貸款買房。\n\
lobby|Let's meet in the hotel lobby.|我們在飯店大廳碰面吧。\n\
lobster|He was as red as a lobster after a day at the beach.|他在海邊一天後曬得通紅。\n\
local|We ate at a local restaurant.|我們在當地餐廳吃飯。\n\
locale|The film was shot in an exotic locale.|這電影在異國取景。\n\
locally|We buy locally grown vegetables.|我們買在地種植的蔬菜。\n\
locate|The hotel is located in the heart of the city.|這家飯店位於市中心。|We couldn't locate the source of the noise.|我們找不到噪音的來源。\n\
location|The restaurant is in a convenient location.|這家餐廳的地點很方便。|The film was shot on location in Hualien.|這部電影在花蓮實地拍攝。\n\
lock|Remember to lock the door.|記得鎖門。\n\
locker|He left his bag in the locker.|他把包包放在置物櫃。\n\
lodge|We stayed in a mountain lodge.|我們住在山間小屋。\n\
lofty|She has lofty ideals.|她有崇高的理想。\n\
log|Log in with your password.|用你的密碼登入。\n\
logic|I don't follow your logic.|我不懂你的邏輯。\n\
logical|There must be a logical explanation.|一定有合理的解釋。\n\
logically|Try to think logically.|試著邏輯思考。\n\
logo|The company has a new logo.|公司有新標誌。\n\
lollipop|The dentist gave him a sugar-free lollipop.|牙醫給他一支無糖棒棒糖。\n\
lone|He is a lone wolf at work.|他工作上是個獨行俠。\n\
loneliness|Many old people suffer from loneliness.|許多老人飽受寂寞之苦。\n\
lonely|She felt lonely in the big city.|她在大城市感到寂寞。\n\
lonesome|He felt lonesome at night.|他晚上感到寂寞。\n\
long|How long did you stay?|你待了多久？\n\
longevity|The secret of longevity is exercise.|長壽的祕訣是運動。\n\
longitude|Give me the latitude and longitude.|給我經緯度。\n\
look|I'm looking for my glasses.|我在找眼鏡。|She looks after her little brother.|她照顧弟弟。\n\
loom|A crisis is looming.|危機正逼近。\n\
loop|He tied the rope in a loop.|他把繩子綁成圈。\n\
loose|He wears loose clothes.|他穿寬鬆的衣服。\n\
loosely|The film is loosely based on a true story.|這部電影大致改編自真實故事。\n\
loosen|He loosened his tie.|他鬆開領帶。\n\
lord|The lord owned all the land.|領主擁有所有土地。\n\
lorry|A lorry blocked the road.|一輛卡車擋住路。\n\
lose|Don't lose heart.|別灰心。|He lost the game to his brother.|他輸給弟弟。\n\
loser|He is a bad loser.|他輸不起。\n\
loss|I'm sorry for your loss.|請節哀。|I'm at a loss for words.|我不知道該說什麼。\n\
lot|I have a lot of homework.|我有很多功課。\n\
lotion|Put on suntan lotion before you go out.|出門前擦防曬乳。\n\
lottery|What would you do if you won the lottery?|如果中樂透你會做什麼？\n\
lotus|Lotus flowers bloom in summer.|蓮花在夏天綻放。\n\
loud|The music is too loud.|音樂太大聲。\n\
loudness|The loudness of the music hurt my ears.|音樂太大聲，弄痛我的耳朵。\n\
loudspeaker|The news came over the loudspeaker.|消息從擴音器傳來。\n\
lounge|We waited in the departure lounge.|我們在候機室等。\n\
lousy|We had lousy weather all week.|我們整週天氣都很糟。\n\
lovable|He plays a lovable character.|他演討喜的角色。\n\
love|She is in love with music.|她熱愛音樂。|He has a love of nature.|他熱愛大自然。\n\
lovely|What a lovely day!|多美好的一天！\n\
lover|He is a lover of music.|他熱愛音樂。\n\
loving|She grew up in a loving family.|她在充滿愛的家庭長大。\n\
low|This food is low in fat.|這食物脂肪含量低。\n\
lower|We need to lower the cost.|我們需要降低成本。\n\
lowly|He started as a lowly clerk.|他從小職員做起。\n\
loyal|He is loyal to his friends.|他對朋友很忠誠。\n\
loyalty|The company values customer loyalty.|公司重視顧客忠誠度。\n\
lucid|He gave a lucid explanation.|他給了清楚的解釋。\n\
luck|Good luck with your exam!|祝你考試順利！|With any luck, we'll be home by six.|幸運的話我們六點前到家。\n\
luckily|Luckily, I found my wallet.|幸好我找到錢包了。\n\
lucky|She was lucky to find a seat.|她很幸運找到座位。|You are lucky to have such friends.|你有這樣的朋友真幸運。\n\
lucrative|It is a lucrative business.|這是賺錢的生意。\n\
luggage|You can take one piece of hand luggage.|你可以帶一件手提行李。\n\
lukewarm|The plan got a lukewarm response.|這計畫反應冷淡。\n\
lullaby|She sang a lullaby to the baby.|她唱搖籃曲給寶寶聽。\n\
lumber|The truck was carrying lumber.|卡車載著木材。\n\
luminous|The clock has luminous hands.|這鐘有夜光指針。\n\
lump|I had a lump in my throat when he left.|他離開時我哽咽了。\n\
lunar|We celebrate the Lunar New Year.|我們慶祝農曆新年。\n\
lunch|I had noodles for lunch.|我午餐吃麵。\n\
lunchtime|I'll call you at lunchtime.|我午餐時間打給你。\n\
lung|Smoking causes lung cancer.|抽菸導致肺癌。\n\
lure|They lured customers with low prices.|他們以低價吸引顧客。\n\
lurk|Someone was lurking in the shadows.|有人躲在陰影裡。\n\
lush|The valley is lush and green.|山谷青翠茂密。\n\
luxurious|We stayed in a luxurious hotel.|我們住豪華飯店。\n\
luxury|They live a life of luxury.|他們過著奢華的生活。\n\
lyric|He wrote the lyrics to the song.|他寫了這首歌的歌詞。\n\
machine|The washing machine is broken.|洗衣機壞了。\n\
machinery|The factory bought new machinery.|工廠買了新機器。\n\
mad|She was mad at me for forgetting.|她氣我忘記了。\n\
madam|Can I help you, madam?|女士，需要幫忙嗎？\n\
madness|It is madness to drive in this storm.|這種暴風雨開車簡直瘋了。\n\
magazine|I read it in a magazine.|我在雜誌上看到的。\n\
magic|He did a magic trick.|他變了個魔術。\n\
magical|The fireworks created a magical night.|煙火營造了神奇的夜晚。\n\
magically|The pain magically disappeared.|疼痛神奇地消失了。\n\
magician|The magician pulled a rabbit out of his hat.|魔術師從帽子裡變出兔子。\n\
magnet|The night market is a magnet for tourists.|夜市很吸引觀光客。\n\
magnetic|The earth has a magnetic field.|地球有磁場。\n\
magnetism|He is a leader with great magnetism.|他是有魅力的領導者。\n\
magnificent|The palace has a magnificent view.|宮殿景色壯麗。\n\
magnify|The glass magnifies the letters.|這鏡片放大字母。\n\
maid|The maid cleaned the hotel room.|女服務員打掃了飯店房間。\n\
maiden|The ship sank on its maiden voyage.|那艘船在處女航沉沒。\n\
mail|She checks her mail every morning.|她每天早上收信。\n\
mailbox|There is a letter in the mailbox.|信箱裡有封信。\n\
main|What is the main idea of the passage?|這段文章的主旨是什麼？\n\
mainland|A bridge links the island to the mainland.|一座橋連接島與本土。\n\
mainly|The delay was mainly because of rain.|延誤主要是因為下雨。\n\
mainstream|His music is not mainstream.|他的音樂不是主流。\n\
maintain|It costs a lot to maintain an old car.|維修舊車很花錢。|He maintains that he is innocent.|他堅稱自己是無辜的。\n\
maintenance|The elevator is closed for maintenance.|電梯維修停用。\n\
majestic|The mountains are majestic.|山脈雄偉。\n\
majesty|We admired the majesty of the Alps.|我們讚嘆阿爾卑斯山的雄偉。\n\
major|She is majoring in economics.|她主修經濟學。|Traffic is a major problem in this city.|交通是這座城市的主要問題。\n\
majority|The majority of students walk to school.|大多數的學生走路上學。|Women are in the majority in this class.|這個班上女生占多數。\n\
make|The noise made it hard to sleep.|噪音讓人難以入睡。|She couldn't make up her mind.|她無法下定決心。\n\
maker|The company is a leading car maker.|該公司是主要的汽車製造商。\n\
makeup|She doesn't wear makeup.|她不化妝。\n\
malaria|Mosquitoes spread malaria.|蚊子傳播瘧疾。\n\
male|The male bird has bright feathers.|雄鳥有鮮豔的羽毛。\n\
malicious|He spread malicious rumors.|他散播惡意謠言。\n\
mall|We spent the afternoon at the mall.|我們整個下午都在購物中心。\n\
mammal|Whales are mammals, not fish.|鯨魚是哺乳動物，不是魚。\n\
man|He is a man of his word.|他是守信用的人。\n\
manage|He managed to catch the last train.|他設法趕上末班車。|She manages a team of twenty people.|她管理二十人的團隊。\n\
manageable|Break the work into manageable parts.|把工作分成可處理的小部分。\n\
management|She studies hotel management.|她念飯店管理。\n\
manager|I'd like to speak to the manager.|我想跟經理談。\n\
mandarin|She speaks fluent Mandarin.|她國語流利。\n\
mandate|The president has a mandate for change.|總統獲得改革的授權。\n\
mandatory|Wearing a helmet is mandatory.|戴安全帽是強制的。\n\
mango|Mango ice is popular in summer.|芒果冰夏天很受歡迎。\n\
manifest|Her fear manifested itself in tears.|她的恐懼表現在淚水中。\n\
manifestation|Anger can be a manifestation of fear.|生氣可能是恐懼的表現。\n\
manipulate|He manipulated her into lending him money.|他操弄她借錢給他。|Babies learn to manipulate small objects.|嬰兒學習操作小物品。\n\
manipulation|Voters are open to manipulation.|選民容易被操縱。\n\
mankind|Fire changed the history of mankind.|火改變了人類歷史。\n\
manner|She spoke in a friendly manner.|她以友善的態度說話。\n\
manners|It's bad manners to interrupt.|打斷別人很沒禮貌。\n\
manpower|The factory has a shortage of manpower.|這工廠人力短缺。\n\
mansion|The actor lives in a mansion.|那位演員住在豪宅裡。\n\
manual|Read the user manual first.|先看使用手冊。\n\
manually|The machine must be operated manually.|這機器須手動操作。\n\
manufacture|The company manufactures car parts.|這公司製造汽車零件。\n\
manufacturer|He works for a car manufacturer.|他在汽車製造商工作。\n\
manufacturing|Many work in the manufacturing industry.|很多人在製造業工作。\n\
manuscript|The library keeps ancient manuscripts.|圖書館收藏古代手稿。\n\
many|How many people came?|來了多少人？\n\
map|Can you find it on the map?|你能在地圖上找到嗎？\n\
maple|Maple leaves turn red in fall.|楓葉在秋天變紅。\n\
mar|The festival was marred by heavy rain.|節慶被大雨破壞了。\n\
marathon|He ran his first marathon at sixty.|他六十歲跑第一場馬拉松。\n\
marble|The statue is made of marble.|雕像是大理石做的。\n\
march|Thousands of people marched through the streets.|數千人在街上遊行。|The soldiers marched into the city.|士兵行軍進入城市。\n\
margin|Write your notes in the margin.|把筆記寫在頁邊空白處。\n\
marginal|There was only a marginal difference.|只有些微差異。\n\
marine|Plastic waste harms marine life.|塑膠垃圾傷害海洋生物。\n\
marital|Please fill in your marital status.|請填寫婚姻狀況。\n\
mark|Mark the date on your calendar.|在日曆上標出這天。\n\
marker|Use a black marker to write your name.|用黑色麥克筆寫名字。\n\
market|The product is new on the market.|這產品剛上市。\n\
marketing|He works in marketing.|他從事行銷。\n\
marketplace|It is hard to survive in the marketplace.|在市場上很難生存。\n\
marriage|They have a happy marriage.|他們婚姻幸福。\n\
married|She is married to a doctor.|她嫁給醫生。\n\
marry|She married a doctor.|她嫁給醫生。|He is married to a teacher.|他和一位老師結婚。\n\
martial|He practices martial arts.|他練武術。\n\
marvel|We marveled at the view.|我們對景色驚嘆。\n\
marvelous|What a marvelous view!|多棒的景色！\n\
masculine|He has a deep, masculine voice.|他有低沉陽剛的聲音。\n\
mashed|I like mashed potatoes.|我喜歡馬鈴薯泥。\n\
mask|Please wear a mask.|請戴口罩。\n\
mass|The cars went into mass production.|這款車開始量產。\n\
massacre|Hundreds died in the massacre.|數百人死於屠殺。\n\
massage|She gave me a back massage.|她幫我按摩背部。\n\
massive|A massive earthquake hit the city.|大地震襲擊這城市。\n\
massively|The game is massively popular.|這遊戲極受歡迎。\n\
master|It takes years to master a language.|精通一種語言要花好幾年。|He is a master of disguise.|他是偽裝高手。\n\
masterful|He gave a masterful performance.|他帶來精湛的表演。\n\
masterpiece|The painting is a masterpiece.|這幅畫是傑作。\n\
mastery|His mastery of English is impressive.|他精通英文令人佩服。\n\
mat|Wipe your feet on the mat.|在墊子上擦擦腳。\n\
match|The shoes match your dress.|這雙鞋和你的洋裝很搭。|No one is a match for her at chess.|下棋沒人是她的對手。\n\
mate|The birds sing to attract a mate.|鳥兒唱歌吸引配偶。\n\
material|The dress is made of a soft material.|這件洋裝是柔軟的布料做的。|We need more reading materials for children.|我們需要更多兒童讀物。\n\
materialize|The promised help never materialized.|承諾的幫助從未實現。\n\
math|She is good at math.|她數學很好。\n\
mathematical|He has great mathematical ability.|他有很強的數學能力。\n\
mathematician|She is a brilliant mathematician.|她是傑出的數學家。\n\
mathematics|Mathematics is his favorite subject.|數學是他最喜歡的科目。\n\
matter|What's the matter with you?|你怎麼了？|It doesn't matter to me.|對我來說沒關係。\n\
mattress|I need a new mattress.|我需要新床墊。\n\
mature|She is mature for her age.|以她的年紀來說她很成熟。|The boy matured into a fine young man.|那男孩長成優秀的青年。\n\
maturity|He shows great maturity for his age.|以他的年紀來說他很成熟。\n\
maverick|He is a maverick in the business world.|他是商界的特立獨行者。\n\
maximize|We want to maximize profits.|我們想使利潤最大化。\n\
maximum|The maximum speed is 100 km/h.|最高速限是時速一百公里。\n\
may|You may as well tell him the truth.|你不妨告訴他實話。\n\
maybe|Maybe she is right.|也許她是對的。\n\
mayor|He was elected mayor of the city.|他當選市長。\n\
maze|The old town is a maze of narrow streets.|老城區是迷宮般的窄巷。\n\
meadow|Cows were eating grass in the meadow.|牛在草地上吃草。\n\
meal|We had a delicious meal.|我們吃了美味的一餐。\n\
mean|What does this word mean?|這個字是什麼意思？\n\
meaning|What is the meaning of this word?|這個字是什麼意思？|Helping others gives meaning to her life.|幫助別人讓她的生活有意義。\n\
meaningful|They had a meaningful talk.|他們進行有意義的談話。\n\
meaningless|His promise was meaningless.|他的承諾毫無意義。\n\
means|Buses are a cheap means of transport.|公車是便宜的交通方式。\n\
meantime|In the meantime, please wait here.|在這期間，請在這裡等。\n\
meanwhile|Cook the rice. Meanwhile, cut the vegetables.|煮飯，同時切菜。\n\
measurable|Set clear and measurable goals.|設定清楚可衡量的目標。\n\
measure|The table measures two meters in length.|這張桌子長兩公尺。|The city took measures against flooding.|市府採取防洪措施。\n\
measurement|The tailor took my measurements.|裁縫幫我量尺寸。\n\
meat|She doesn't eat meat.|她不吃肉。\n\
mechanic|The mechanic fixed my car.|技工修好了我的車。\n\
mechanical|The delay was due to a mechanical problem.|延誤是因機械問題。\n\
mechanics|He understands the mechanics of the engine.|他懂引擎的運作。\n\
mechanism|Crying is a natural defense mechanism.|哭泣是自然的防衛機制。\n\
medal|She won a gold medal.|她贏得金牌。\n\
medalist|She is an Olympic gold medalist.|她是奧運金牌得主。\n\
media|The story was reported in the media.|這故事被媒體報導。\n\
mediate|He mediated between the two sides.|他在雙方間調停。\n\
medical|He needs medical care.|他需要醫療照護。\n\
medication|He is on medication for high blood pressure.|他正在服用高血壓的藥。|Take your medication after meals.|飯後吃藥。\n\
medicinal|These plants have medicinal uses.|這些植物有藥用價值。\n\
medicine|Take this medicine after meals.|飯後吃這個藥。\n\
medieval|We visited a medieval castle.|我們參觀中世紀城堡。\n\
mediocre|The food was mediocre.|食物普普通通。\n\
meditate|He meditates every morning.|他每天早上冥想。\n\
meditation|Meditation helps reduce stress.|冥想有助減壓。\n\
medium|I'd like a medium coffee.|我要一杯中杯咖啡。\n\
meet|She met with her boss to talk about pay.|她和老闆見面談薪水。|The room meets our needs.|這房間符合我們的需要。\n\
meeting|I have a meeting with my boss.|我要和老闆開會。|She is in a meeting now.|她正在開會。\n\
melancholy|The song has a melancholy tune.|這首歌旋律憂鬱。\n\
melody|The song has a simple melody.|這首歌旋律簡單。\n\
melon|This melon is sweet.|這甜瓜很甜。\n\
melt|The ice melted into water.|冰融化成水。|Chocolate melts easily in the sun.|巧克力在太陽下很容易融化。\n\
member|She is a member of the music club.|她是音樂社社員。\n\
membership|I renewed my gym membership.|我續了健身房會員。\n\
memo|She sent a memo to all the staff.|她發備忘錄給全體員工。\n\
memorable|It was a memorable trip.|那是難忘的旅行。\n\
memorial|They built a memorial to the soldiers.|他們為士兵建紀念碑。\n\
memorize|I memorized the whole poem.|我背下整首詩。\n\
memory|The museum was built in memory of the poet.|博物館為紀念那位詩人而建。|She has a good memory for names.|她很會記名字。\n\
menace|Drunk drivers are a menace to society.|酒駕者是社會的威脅。\n\
mend|She mended the hole in his shirt.|她縫補他襯衫的破洞。\n\
mental|Exercise is good for your mental health.|運動有益心理健康。\n\
mentality|I don't understand his mentality.|我不懂他的心態。\n\
mentally|He was mentally prepared for the worst.|他做好最壞的心理準備。\n\
mention|She didn't mention the accident to me.|她沒跟我提到那場意外。|He speaks French, not to mention English.|他會說法文，更不用說英文了。\n\
mentor|She was a mentor to me.|她是我的導師。\n\
menu|What's on the menu today?|今天菜單上有什麼？\n\
merchandise|The store sells official merchandise.|這家店賣官方商品。\n\
merchant|He was born into a merchant family.|他出生在商人家庭。\n\
mercy|He begged for mercy.|他求饒。\n\
mere|He was a mere child then.|他當時只是個孩子。\n\
merely|It is merely a matter of time.|這只是時間問題。\n\
merge|The two companies merged.|兩家公司合併。\n\
merit|Each plan has its own merits.|每個計畫都有它的優點。|Students are chosen on merit.|學生依優秀程度錄取。\n\
mermaid|The Little Mermaid gave up her voice.|小美人魚放棄了聲音。\n\
merrily|The children laughed merrily.|孩子們開心地笑。\n\
merry|Merry Christmas!|聖誕快樂！\n\
mess|The kitchen is a mess.|廚房一團亂。\n\
message|She left a message for you.|她留言給你。|The message of the story is clear.|這個故事的寓意很清楚。\n\
messenger|Don't shoot the messenger!|別怪傳話的人！\n\
messy|His room is always messy.|他的房間總是很亂。\n\
metabolism|Exercise speeds up your metabolism.|運動加速新陳代謝。\n\
metal|The box is made of metal.|盒子是金屬做的。\n\
metaphor|The rose is a metaphor for love.|玫瑰是愛情的隱喻。\n\
meteor|We watched the meteor shower.|我們看流星雨。\n\
meteorite|A meteorite hit the desert.|隕石撞上沙漠。\n\
meteorologist|Meteorologists predict heavy rain.|氣象學家預測有大雨。\n\
meter|The pool is two meters deep.|泳池深兩公尺。\n\
method|This is a new method of teaching.|這是新的教學方法。|What method do you use for learning words?|你用什麼方法學單字？\n\
methodology|The report explains the research methodology.|報告說明研究方法。\n\
metropolitan|Taipei is a metropolitan area.|臺北是都會區。\n\
microphone|Please speak into the microphone.|請對著麥克風說話。\n\
microscope|We looked at the cells under a microscope.|我們在顯微鏡下看細胞。\n\
microscopic|Bacteria are microscopic.|細菌小得要用顯微鏡看。\n\
microwave|Heat the soup in the microwave.|用微波爐加熱湯。\n\
mid|She is in her mid-thirties.|她三十五歲左右。\n\
midair|The bird caught the fish in midair.|鳥在半空中接住魚。\n\
middle|She woke up in the middle of the night.|她半夜醒來。\n\
midnight|He came home at midnight.|他半夜回家。\n\
midst|We are in the midst of a storm.|我們正處在暴風雨中。\n\
might|It might rain later.|晚點可能會下雨。\n\
mighty|The mighty army was defeated.|強大的軍隊被擊敗了。\n\
migrant|Migrant workers build these houses.|移工建造這些房子。\n\
migrate|Birds migrate south in winter.|鳥類冬天往南遷徙。\n\
migration|We studied the migration of whales.|我們研究鯨魚的遷徙。\n\
mild|The weather is mild in spring.|春天天氣溫和。\n\
mile|The beach is two miles away.|海灘在兩英里外。\n\
mileage|The car gets good gas mileage.|這車很省油。\n\
milestone|The moon landing was a milestone in history.|登月是歷史里程碑。\n\
militant|A militant group attacked the town.|激進團體攻擊該鎮。\n\
military|He joined the military at eighteen.|他十八歲從軍。\n\
milk|It's no use crying over spilt milk.|覆水難收。\n\
milkshake|I ordered a chocolate milkshake.|我點了巧克力奶昔。\n\
mill|The old mill is now a museum.|老磨坊現在是博物館。\n\
millennium|We celebrated the new millennium.|我們慶祝新的千禧年。\n\
million|The city has two million people.|這城市有兩百萬人。\n\
millionaire|He became a millionaire at thirty.|他三十歲成為百萬富翁。\n\
mimic|He can mimic his teacher's voice.|他會模仿老師的聲音。\n\
mind|Would you mind opening the window?|你介意開窗嗎？|Keep that in mind.|記住這點。\n\
mindset|You need to change your mindset.|你需要改變心態。\n\
mine|A friend of mine lives there.|我有個朋友住在那裡。\n\
miner|Ten miners were trapped underground.|十名礦工受困地底。\n\
mineral|The soil is rich in minerals.|這土壤富含礦物質。\n\
mingle|He mingled with the guests.|他和賓客交際。\n\
miniature|He builds miniature houses.|他製作迷你房屋。\n\
minimal|The storm caused minimal damage.|暴風雨造成的損害極小。\n\
minimize|Wear a mask to minimize the risk.|戴口罩把風險降到最低。\n\
minimum|You need a minimum of three people to play.|至少需要三個人才能玩。|We should keep waste to a minimum.|我們應該把浪費降到最低。\n\
minister|The minister resigned last week.|部長上週辭職。\n\
ministry|The Ministry of Education announced the news.|教育部宣布這個消息。\n\
minor|He suffered minor injuries.|他受了輕傷。|She minored in music.|她輔修音樂。\n\
minority|Only a small minority agreed.|只有少數人同意。\n\
mint|The old car is in mint condition.|那輛老車狀況如新。\n\
minus|Ten minus four is six.|十減四等於六。\n\
minute|Wait a minute, please.|請等一下。\n\
miracle|It's a miracle that he survived.|他能活下來是奇蹟。\n\
miraculous|She made a miraculous recovery.|她奇蹟般康復。\n\
miraculously|She miraculously survived the crash.|她奇蹟般從墜機生還。\n\
mirror|She looked at herself in the mirror.|她照鏡子。\n\
misbehave|The boy misbehaved in class.|男孩上課搗蛋。\n\
miscellaneous|The box holds miscellaneous items.|盒子裡裝著雜物。\n\
mischief|The kids are always getting into mischief.|孩子們老是搗蛋。\n\
mischievous|The boy gave a mischievous smile.|那男孩露出調皮的笑容。\n\
misconduct|He was fired for misconduct.|他因行為不當被開除。\n\
miserable|I felt miserable after the test.|考完試我覺得很慘。\n\
misery|War brings misery to people.|戰爭帶給人們苦難。\n\
misfortunate|He helped the misfortunate.|他幫助不幸的人。\n\
misfortune|He laughed at my misfortune.|他嘲笑我的不幸。\n\
misguided|The policy was misguided.|這政策方向錯誤。\n\
mishap|The trip ended without mishap.|旅程平安結束。\n\
mislead|The ad misled customers.|廣告誤導顧客。\n\
misleading|The headline is misleading.|這標題會誤導人。\n\
misplace|I have misplaced my glasses.|我忘記眼鏡放哪了。\n\
miss|I miss my family very much.|我很想念家人。|He missed out on a good chance.|他錯過好機會。\n\
missile|The country fired a missile into the sea.|該國向海上發射飛彈。\n\
missing|The police are looking for the missing child.|警方在找失蹤兒童。\n\
mission|Their mission is to protect the environment.|他們的使命是保護環境。|The soldiers were sent on a dangerous mission.|士兵被派去執行危險的任務。\n\
missionary|George Mackay was a missionary in Taiwan.|馬偕是在臺灣的傳教士。\n\
mist|The hills were covered in mist.|山丘籠罩在薄霧中。\n\
mistake|I took his bag by mistake.|我誤拿他的包包。|She made a mistake in the test.|她考試犯了錯。\n\
mistakenly|People mistakenly believe that bats are blind.|人們誤以為蝙蝠是瞎的。\n\
mistreat|He was arrested for mistreating his dog.|他因虐待狗被捕。\n\
mistress|The dog waited for its mistress.|狗等著牠的女主人。\n\
mistrust|There is mistrust between them.|他們之間互不信任。\n\
misunderstand|You misunderstood what I said.|你誤會我說的話了。\n\
misunderstanding|There must be some misunderstanding.|一定有什麼誤會。\n\
mix|Oil does not mix with water.|油不溶於水。|Mix the eggs and sugar together.|把蛋和糖混在一起。\n\
mixture|The city is a mixture of old and new.|這城市新舊交融。\n\
moan|He is always moaning about his job.|他老是抱怨工作。\n\
mob|The singer was mobbed by fans.|歌手被粉絲團團圍住。\n\
mobile|Mobile phones are everywhere.|手機到處都是。\n\
mobility|The injury limited his mobility.|傷勢限制他的行動。\n\
mobilize|They mobilized support for the plan.|他們動員支持這計畫。\n\
mock|They mocked his accent.|他們嘲笑他的口音。\n\
mode|Switch your phone to airplane mode.|把手機切到飛航模式。\n\
model|She is a role model for young people.|她是年輕人的榜樣。|He built a model of the Eiffel Tower.|他做了艾菲爾鐵塔的模型。\n\
modeling|She began her modeling career at 16.|她十六歲開始當模特兒。\n\
moderate|Moderate exercise is good for your heart.|適度的運動對心臟好。|The city has a moderate climate.|這座城市氣候溫和。\n\
moderately|The hotel is moderately priced.|這飯店價格適中。\n\
modern|Modern technology makes life easier.|現代科技讓生活更輕鬆。\n\
modernization|The modernization of the railway took years.|鐵路現代化花了好幾年。\n\
modernize|They modernized the factory.|他們將工廠現代化。\n\
modest|She is modest about her success.|她對自己的成功很謙虛。|They live in a modest house.|他們住在樸素的房子。\n\
modestly|She modestly refused the praise.|她謙虛地婉拒稱讚。\n\
modesty|She spoke with modesty about her success.|她謙虛地談自己的成功。\n\
modification|The plan needs some modifications.|這計畫需要一些修改。\n\
modify|They modified the design.|他們修改了設計。\n\
moist|Keep the soil moist.|保持土壤濕潤。\n\
moisten|Moisten the cloth with water.|用水沾濕布。\n\
moisture|Salt absorbs moisture from the air.|鹽會吸收空氣中的濕氣。\n\
molecular|She studies molecular biology.|她研究分子生物學。\n\
molecule|A water molecule has three atoms.|水分子有三個原子。\n\
mom|My mom works at a bank.|我媽在銀行上班。\n\
moment|He is busy at the moment.|他此刻很忙。|Wait a moment, please.|請等一下。\n\
momentary|There was a momentary silence.|一陣短暫沉默。\n\
momentum|The campaign is gaining momentum.|這運動聲勢漸強。\n\
monarch|Monarch butterflies fly south every winter.|帝王斑蝶每年冬天往南飛。\n\
monarchy|The country is a constitutional monarchy.|這國家是君主立憲制。\n\
monastery|The monks live in a monastery.|僧侶住在寺院裡。\n\
monday|We have a test on Monday.|我們星期一有考試。\n\
monetary|The painting has little monetary value.|這幅畫沒什麼金錢價值。\n\
money|He saved money for a trip.|他存錢去旅行。\n\
monitor|Doctors monitored her heart rate.|醫生監測她的心跳。\n\
monk|The monks get up before dawn.|僧侶們天亮前就起床。\n\
monkey|The monkey stole my banana.|那隻猴子偷了我的香蕉。\n\
monopoly|No company should have a monopoly.|任何公司都不該壟斷。\n\
monotony|A song broke the monotony.|一首歌打破單調。\n\
monster|The boy thinks there is a monster under his bed.|男孩以為床底下有怪獸。\n\
monstrous|It was a monstrous crime.|那是駭人的罪行。\n\
month|The rent is due at the end of the month.|月底要繳房租。\n\
monthly|We pay a monthly fee.|我們付月費。\n\
monument|It is a famous historic monument.|這是著名的歷史古蹟。\n\
monumental|It was a monumental task.|那是艱鉅的任務。\n\
mood|She is in a good mood today.|她今天心情很好。|I'm not in the mood for jokes.|我沒心情開玩笑。\n\
moody|Teenagers can be moody.|青少年可能喜怒無常。\n\
moon|There is a full moon tonight.|今晚是滿月。\n\
mooncake|We eat mooncakes at the Mid-Autumn Festival.|我們中秋節吃月餅。\n\
mop|He mops the floor every day.|他每天拖地。\n\
moral|He faced a moral dilemma.|他面臨道德兩難。\n\
morale|The win boosted the team's morale.|勝利提振了隊伍士氣。\n\
morality|They debated the morality of war.|他們辯論戰爭的道德性。\n\
morally|Stealing is morally wrong.|偷竊在道德上是錯的。\n\
more|I need more time.|我需要更多時間。\n\
moreover|It is cheap; moreover, it is good.|它便宜，而且很好。\n\
morning|I run in the morning.|我早上跑步。\n\
mortal|All humans are mortal.|人皆有一死。\n\
mortality|Infant mortality has dropped.|嬰兒死亡率下降。\n\
mortgage|They took out a mortgage.|他們辦了房貸。\n\
mosque|They prayed in the mosque.|他們在清真寺祈禱。\n\
mosquito|Mosquitoes spread dengue fever.|蚊子傳播登革熱。\n\
most|Most of the students passed.|大部分的學生及格。\n\
mostly|The audience was mostly students.|觀眾大多是學生。\n\
motel|We stayed at a cheap motel.|我們住在便宜的汽車旅館。\n\
moth|Moths are attracted to light.|飛蛾會被光吸引。\n\
mother|Taiwanese is her mother tongue.|台語是她的母語。\n\
motherhood|Motherhood changed her life.|當媽媽改變了她的人生。\n\
motif|The plate has a flower motif.|這盤子有花卉圖案。\n\
motion|The boat was already in motion.|船已經開動了。|He watched the game in slow motion.|他用慢動作看比賽。\n\
motionless|He stood motionless.|他站著一動也不動。\n\
motivate|Praise motivates children to learn.|稱讚能激發孩子學習。|He is motivated by a desire to help others.|他的動力來自想幫助別人。\n\
motivation|What is your motivation for learning English?|你學英文的動機是什麼？|Some students lack motivation.|有些學生缺乏動力。\n\
motive|What was his motive for the crime?|他犯罪的動機是什麼？\n\
motor|The fan's motor is broken.|電扇的馬達壞了。\n\
motorcycle|Wear a helmet when riding a motorcycle.|騎機車要戴安全帽。\n\
motorist|A motorist stopped to help.|一位駕駛停下幫忙。\n\
motto|My motto is \"Never give up.\"|我的座右銘是「永不放棄」。\n\
mound|There is a mound of papers on his desk.|他桌上有一堆文件。\n\
mount|Tension is mounting.|緊張情勢升高。\n\
mountain|They climbed the mountain.|他們爬了那座山。\n\
mountainous|Two thirds of Taiwan is mountainous.|臺灣三分之二是山地。\n\
mourn|The nation mourned the leader's death.|全國哀悼領袖逝世。\n\
mournful|The dog gave a mournful cry.|狗發出哀傷的叫聲。\n\
mouse|The cat is chasing a mouse.|貓在追老鼠。\n\
mouth|Don't talk with your mouth full.|嘴裡有食物別說話。\n\
movable|Movable type was invented in China.|活字印刷在中國發明。\n\
move|They moved from Tainan to Taipei.|他們從台南搬到台北。|I was moved by her story.|她的故事感動了我。\n\
movement|He is part of the peace movement.|他參與和平運動。|She watched the movement of the clouds.|她看著雲的移動。\n\
movie|Let's go to the movies tonight.|今晚去看電影吧。\n\
mow|He mows the lawn on Sundays.|他星期天割草。\n\
much|Thank you very much.|非常感謝你。\n\
mud|His boots were covered in mud.|他的靴子沾滿泥巴。\n\
muddy|Take off your muddy shoes.|脫掉你沾泥的鞋子。\n\
mudslide|Heavy rain caused mudslides.|大雨引發土石流。\n\
mug|He was mugged on his way home.|他在回家路上被搶。\n\
mule|He is as stubborn as a mule.|他頑固得像頭騾子。\n\
multimedia|She gave a multimedia presentation.|她做了多媒體簡報。\n\
multiple|He has multiple jobs.|他有好幾份工作。\n\
multiplication|Children learn multiplication in second grade.|孩子二年級學乘法。\n\
multiply|Multiply four by five.|四乘以五。\n\
multitude|There are a multitude of reasons.|有許許多多的原因。\n\
mumble|He mumbled something and left.|他咕噥了幾句就離開。\n\
mummy|We saw a mummy at the museum.|我們在博物館看到木乃伊。\n\
municipal|She works for the municipal government.|她在市政府工作。\n\
mural|They painted a mural on the school wall.|他們在學校牆上畫壁畫。\n\
murder|He was charged with murder.|他被控謀殺。\n\
murderer|The police caught the murderer.|警方抓到了兇手。\n\
murmur|She murmured something in her sleep.|她在睡夢中低聲說了些什麼。\n\
muscle|Swimming builds muscle.|游泳鍛鍊肌肉。\n\
muscular|He is tall and muscular.|他高大又健壯。\n\
muse|She was the painter's muse.|她是那畫家的靈感來源。\n\
museum|We visited the science museum.|我們參觀了科學博物館。\n\
mushroom|Some wild mushrooms are poisonous.|有些野菇有毒。\n\
music|I listen to music every day.|我每天聽音樂。\n\
musical|She has musical talent.|她有音樂天分。\n\
musician|The street musician drew a crowd.|街頭音樂家吸引了一群人。\n\
must|He must have forgotten the meeting.|他一定是忘了會議。\n\
mustache|He has a thick mustache.|他有濃密的鬍子。\n\
mustard|I put mustard on my hot dog.|我在熱狗上加芥末。\n\
mute|Put your phone on mute.|把手機調靜音。\n\
mutual|Friendship is based on mutual trust.|友誼建立在互信上。\n\
mutually|The deal is mutually beneficial.|這交易是互利的。\n\
mysterious|He was mysterious about his past.|他對自己的過去很神祕。|She died under mysterious circumstances.|她死因離奇。\n\
mysteriously|The ship mysteriously disappeared.|這艘船神祕失蹤。\n\
mystery|How the pyramids were built remains a mystery.|金字塔如何建成仍是個謎。|It's a mystery to me why she left.|她為什麼離開，我完全不懂。\n\
mystical|The mountain has a mystical beauty.|這座山有神祕之美。\n\
myth|It's a myth that bats are blind.|蝙蝠瞎眼是迷思。\n\
mythological|Dragons are mythological creatures.|龍是神話生物。\n\
mythology|Zeus is a god in Greek mythology.|宙斯是希臘神話的神。\n\
nag|She nags me about my hair.|她一直唸我的頭髮。\n\
nail|You hit the nail on the head.|你說得一針見血。\n\
naive|I was naive enough to believe him.|我天真到相信了他。\n\
naively|I naively believed him.|我天真地相信他。\n\
naked|The star is visible to the naked eye.|這顆星肉眼可見。\n\
name|He was named after his grandfather.|他以祖父的名字命名。|She called my name.|她叫我的名字。\n\
namely|Two students passed, namely Amy and Ken.|有兩位學生及格，也就是 Amy 和 Ken。\n\
nap|I took a nap after lunch.|我午飯後小睡。\n\
napkin|She put the napkin on her lap.|她把餐巾放在腿上。\n\
narrate|A famous actor narrated the film.|知名演員為影片旁白。\n\
narrative|The book is a first-person narrative.|這本書是第一人稱敘事。\n\
narrator|The narrator of the story is a boy.|故事的敘述者是個男孩。\n\
narrow|The street is too narrow for cars.|這條街太窄，車過不了。\n\
narrowly|He narrowly escaped death.|他死裡逃生。\n\
nasty|He played a nasty trick on me.|他對我耍惡劣的把戲。\n\
nation|Taiwan is an island nation.|臺灣是島國。\n\
national|It is a national holiday.|這是國定假日。\n\
nationalism|Nationalism is on the rise.|民族主義正在興起。\n\
nationalist|He joined a nationalist movement.|他加入民族主義運動。\n\
nationality|What is your nationality?|你是哪國人？\n\
nationwide|The company has 50 stores nationwide.|這公司全國有五十家店。\n\
native|Koalas are native to Australia.|無尾熊原產於澳洲。|English is not my native language.|英文不是我的母語。\n\
natural|It is natural to miss your family.|想念家人是很自然的。|She has a natural gift for music.|她有天生的音樂才華。\n\
naturalist|Darwin was a great naturalist.|達爾文是偉大的博物學家。\n\
naturally|Singing comes naturally to her.|唱歌對她來說很自然。\n\
nature|He is kind by nature.|他天性善良。|We went out to enjoy nature.|我們出去享受大自然。\n\
naughty|The naughty boy hid my shoes.|那頑皮的男孩藏了我的鞋。\n\
nausea|The medicine may cause nausea.|這藥可能引起噁心。\n\
navigate|We used a map to navigate through the city.|我們用地圖在城市裡找路。|The website is easy to navigate.|這個網站很容易瀏覽。\n\
navigation|The ship lost its navigation system.|船的導航系統失靈。\n\
navy|His brother joined the navy.|他哥哥加入了海軍。\n\
near|There is a park near my house.|我家附近有公園。\n\
nearby|We had dinner at a nearby restaurant.|我們在附近的餐廳吃晚餐。\n\
nearly|It took nearly two hours.|花了將近兩小時。\n\
nearsighted|She is nearsighted and wears glasses.|她近視，戴眼鏡。\n\
neat|Her room is neat and clean.|她的房間整潔乾淨。\n\
necessarily|Expensive things are not necessarily good.|貴的東西不一定好。\n\
necessary|It is necessary to book in advance.|必須事先訂位。|Call me if necessary.|必要時打給我。\n\
necessity|There is no necessity for you to come early.|你沒有必要早來。|Water is a basic necessity of life.|水是基本的生活必需品。\n\
neck|I woke up with a stiff neck.|我醒來時落枕了。\n\
necklace|She wore a pearl necklace.|她戴著珍珠項鍊。\n\
necktie|He loosened his necktie after work.|他下班後鬆開領帶。\n\
need|You need to rest.|你需要休息。|There is a need for change.|有改變的必要。\n\
needle|It's like finding a needle in a haystack.|這就像大海撈針。\n\
needlessly|He died needlessly.|他死得很冤枉。\n\
needy|They raise money for needy families.|他們為貧困家庭募款。\n\
negative|Smoking has a negative effect on health.|抽菸對健康有負面影響。|Don't be so negative about yourself.|別對自己這麼負面。\n\
negatively|Stress negatively affects health.|壓力對健康有負面影響。\n\
neglect|He neglected his health for years.|他多年來忽視健康。|Don't neglect to lock the door.|別忘了鎖門。\n\
negligible|The damage was negligible.|損害微乎其微。\n\
negotiate|The workers are negotiating with the boss for higher pay.|員工正和老闆協商加薪。|The two sides negotiated an agreement.|雙方談成了協議。\n\
negotiation|The two countries entered into negotiations.|兩國展開談判。|The price is open to negotiation.|價格可以商量。\n\
neighbor|My neighbor is kind to me.|我的鄰居對我很好。\n\
neighborhood|We live in a quiet neighborhood.|我們住在安靜的社區。\n\
neighboring|The disease spread to neighboring countries.|這疾病傳到鄰國。\n\
neither|Neither answer is correct.|兩個答案都不對。\n\
nephew|My nephew just started school.|我姪子剛上學。\n\
nerve|She got on my nerves.|她惹惱我了。\n\
nervous|I'm nervous about the interview.|我對面試感到緊張。|She made me nervous.|她讓我緊張。\n\
nervously|She laughed nervously.|她緊張地笑。\n\
nest|The bird built a nest in the tree.|鳥在樹上築巢。\n\
net|The fish were caught in a net.|魚被網子捕到。\n\
network|They built a network of roads.|他們建了道路網。\n\
neurological|He has a neurological disorder.|他有神經系統疾病。\n\
neuron|The brain has billions of neurons.|大腦有數十億個神經元。\n\
neuroscientist|Neuroscientists study the brain.|神經科學家研究大腦。\n\
neutral|The country remained neutral in the war.|該國在戰爭中保持中立。\n\
never|I have never been to Europe.|我從沒去過歐洲。\n\
nevertheless|It rained; nevertheless, they went out.|下雨了，但他們還是出門。\n\
new|He is new to the job.|他剛接這份工作。\n\
newborn|The newborn baby is sleeping.|新生兒正在睡。\n\
newcomer|I'm a newcomer to this city.|我是這城市的新居民。\n\
newly|They live in a newly built house.|他們住在新建的房子。\n\
news|I have good news for you.|我有好消息告訴你。|Have you heard the news about Amy?|你聽說 Amy 的消息了嗎？\n\
newspaper|I read it in the newspaper.|我在報上讀到的。\n\
next|Who lives next to you?|誰住在你隔壁？\n\
nice|It was nice of you to help.|你願意幫忙真好。\n\
nickel|A nickel is worth five cents.|一枚鎳幣值五分錢。\n\
nickname|His nickname is \"Shorty.\"|他的綽號是「矮子」。\n\
nicotine|Cigarettes contain nicotine.|香菸含尼古丁。\n\
niece|She bought a gift for her niece.|她買禮物給姪女。\n\
night|He works at night.|他晚上工作。\n\
nightclub|They danced at a nightclub.|他們在夜店跳舞。\n\
nightlife|The city is famous for its nightlife.|這城市以夜生活聞名。\n\
nightmare|I had a nightmare last night.|我昨晚做了惡夢。\n\
nitrogen|Air is mostly nitrogen.|空氣大多是氮。\n\
no|He no longer lives here.|他不再住在這裡。\n\
nobility|He was born into the nobility.|他出生於貴族。\n\
noble|It was a noble act.|那是高尚的行為。\n\
nobody|Nobody knows where he went.|沒人知道他去了哪裡。\n\
nocturnal|Owls are nocturnal animals.|貓頭鷹是夜行性動物。\n\
nod|He nodded in agreement.|他點頭同意。\n\
noise|Don't make so much noise.|別製造這麼多噪音。\n\
noisy|The classroom is too noisy.|教室太吵了。\n\
nominal|They charge a nominal fee.|他們收取象徵性費用。\n\
nominate|She was nominated for an award.|她獲獎項提名。\n\
nomination|She got a nomination for the award.|她獲得該獎提名。\n\
nominee|She is a nominee for Best Actress.|她入圍最佳女主角。\n\
non-alcoholic|They serve non-alcoholic drinks.|他們供應無酒精飲料。\n\
non-profit|She works for a non-profit organization.|她在非營利組織工作。\n\
non-smoker|This area is for non-smokers.|這區是給非吸菸者的。\n\
non-smoking|We sat in the non-smoking area.|我們坐在禁菸區。\n\
non-verbal|A smile is non-verbal communication.|微笑是非語言溝通。\n\
none|None of them knew the answer.|他們沒有人知道答案。\n\
nonetheless|It was raining; nonetheless, we went out.|雖然下雨，我們還是出門了。\n\
nonfiction|I prefer nonfiction to novels.|比起小說我更喜歡非小說。\n\
nonprofit|She works for a nonprofit organization.|她在非營利組織工作。\n\
nonsense|Don't talk nonsense!|別胡說八道！\n\
nonstop|We took a nonstop flight to Tokyo.|我們搭直飛東京的班機。\n\
noodle|He lived on instant noodles.|他靠泡麵過活。\n\
noon|Lunch is served at noon.|中午供應午餐。\n\
nor|Neither he nor I am wrong.|他和我都沒錯。\n\
norm|Working from home has become the norm.|在家工作已成常態。\n\
normal|It is normal to feel nervous before a test.|考試前緊張是正常的。|Life has finally returned to normal.|生活終於恢復正常。\n\
normally|It normally takes ten minutes.|通常花十分鐘。\n\
north|Taipei is in the north of Taiwan.|台北在台灣北部。\n\
northeastern|Yilan is in northeastern Taiwan.|宜蘭在臺灣東北部。\n\
northern|We saw the northern lights in Finland.|我們在芬蘭看到北極光。\n\
northward|The storm is moving northward.|暴風雨正往北移動。\n\
northwest|They live northwest of the city.|他們住在城市西北方。\n\
nose|I have a runny nose.|我在流鼻水。\n\
nostalgic|The song makes me feel nostalgic.|這首歌讓我懷舊。\n\
nostril|Smoke came out of his nostrils.|煙從他鼻孔冒出來。\n\
not|He did not come until midnight.|他直到半夜才來。\n\
notable|He made a notable contribution.|他做出顯著貢獻。\n\
notably|Many countries, notably Japan, face this problem.|許多國家，尤其日本，面臨這問題。\n\
notch|He cut a notch in the stick.|他在棍子上刻了凹痕。\n\
note|Take notes in class.|上課做筆記。|Please note that the office is closed today.|請注意今天辦公室休息。\n\
notebook|She wrote it down in her notebook.|她把它寫在筆記本裡。\n\
noteworthy|It is noteworthy that sales have doubled.|值得注意的是銷售加倍。\n\
nothing|I have nothing to do today.|我今天沒事做。\n\
notice|I noticed him leaving the room.|我注意到他離開房間。|She took no notice of my advice.|她不理會我的建議。\n\
noticeable|There is a noticeable difference.|有明顯的差別。\n\
noticeably|The air is noticeably cleaner.|空氣明顯變乾淨。\n\
notify|Please notify us of any changes.|若有變更請通知我們。\n\
notion|I reject the notion that money is everything.|我不認同金錢就是一切的觀念。\n\
notorious|He is notorious for being late.|他以遲到惡名昭彰。\n\
notoriously|The exam is notoriously difficult.|這考試是出了名的難。\n\
nourish|Good food nourishes the body.|好食物滋養身體。\n\
nourishment|Children need proper nourishment.|孩子需要適當營養。\n\
novel|He is writing a detective novel.|他正在寫偵探小說。\n\
novelist|She is a best-selling novelist.|她是暢銷小說家。\n\
novelty|The novelty soon wore off.|新鮮感很快就沒了。\n\
november|She was born in November.|她11月出生。\n\
novice|He is a novice at skiing.|他是滑雪新手。\n\
now|From now on, I'll study hard.|從現在起，我會用功。\n\
nowadays|Nowadays, everyone has a phone.|現今人人都有手機。\n\
nowhere|He appeared out of nowhere.|他不知從哪裡冒出來。\n\
nuclear|They are against nuclear power.|他們反對核能。\n\
nucleus|They form the nucleus of the team.|他們是團隊的核心。\n\
nude|The museum has several nude paintings.|博物館有幾幅裸體畫。\n\
nuisance|Mosquitoes are a nuisance.|蚊子很煩人。\n\
numb|My fingers were numb with cold.|我手指凍麻了。\n\
number|A number of students were late.|許多學生遲到。|The number of cars is growing.|車輛數目正在增加。\n\
numerical|Put the pages in numerical order.|按數字順序排好頁面。\n\
numerous|She has won numerous awards.|她得過許多獎。\n\
numerously|Stars appeared numerously in the sky.|天空出現許多星星。\n\
nun|Mother Teresa was a nun.|德蕾莎修女是一位修女。\n\
nurse|The nurse took my temperature.|護理師幫我量體溫。\n\
nursery|She sang a nursery rhyme to the baby.|她唱童謠給寶寶聽。\n\
nurture|Teachers nurture young talent.|老師培育年輕人才。\n\
nut|He is allergic to nuts.|他對堅果過敏。\n\
nutrient|Vegetables are full of nutrients.|蔬菜富含營養素。\n\
nutrition|Good nutrition is important for children.|良好營養對孩子很重要。\n\
nutritional|Junk food has little nutritional value.|垃圾食物沒什麼營養價值。\n\
nutritionist|The nutritionist gave me a diet plan.|營養師給我飲食計畫。\n\
nutritious|Eggs are cheap and nutritious.|蛋便宜又營養。\n\
o'clock|The class starts at nine o'clock.|課九點開始。\n\
oak|Great oaks grow from little acorns.|萬丈高樓平地起。\n\
oasis|The park is an oasis of calm in the city.|公園是都市中的寧靜綠洲。\n\
oath|He took an oath of office.|他宣誓就職。\n\
oatmeal|I have oatmeal for breakfast.|我早餐吃燕麥粥。\n\
obedience|Dogs can be trained in obedience.|狗可以訓練服從。\n\
obedient|The dog is obedient to its owner.|狗對主人很聽話。\n\
obediently|The dog sat obediently.|狗乖乖坐下。\n\
obey|Drivers must obey traffic rules.|駕駛人必須遵守交通規則。\n\
obituary|I read his obituary in the paper.|我在報上看到他的訃聞。\n\
object|She objected to the plan.|她反對這個計畫。|The object of the game is to score points.|這個遊戲的目標是得分。\n\
objection|I have no objection to your plan.|我不反對你的計畫。|She raised an objection to the new rule.|她對新規定提出反對。\n\
objective|Our main objective is to win the game.|我們的主要目標是贏得比賽。|A reporter should be objective about the facts.|記者應該客觀看待事實。\n\
objectively|Try to look at the problem objectively.|試著客觀看待這問題。\n\
objectivity|Reporters should keep their objectivity.|記者應保持客觀。\n\
obligation|You are under no obligation to buy.|你沒有義務購買。\n\
oblige|I felt obliged to help him.|我覺得有義務幫他。|Drivers are obliged by law to wear seat belts.|法律規定駕駛要繫安全帶。\n\
obscure|He quoted an obscure poet.|他引用一位沒沒無聞的詩人。\n\
observant|She is very observant.|她觀察力很敏銳。\n\
observation|The patient is under observation in the hospital.|病人正在醫院接受觀察。|She made an interesting observation about the story.|她對這個故事提出有趣的看法。\n\
observatory|We visited the observatory.|我們參觀天文臺。\n\
observe|Scientists observed the birds from a distance.|科學家從遠處觀察鳥類。|Drivers must observe the speed limit.|駕駛必須遵守速限。\n\
observer|Political observers were surprised.|政治觀察家感到驚訝。\n\
obsess|He is obsessed with video games.|他沉迷電玩。\n\
obsession|He has an obsession with cleanliness.|他對清潔很執著。\n\
obstacle|Fear is an obstacle to success.|恐懼是成功的障礙。\n\
obstinate|He is an obstinate child.|他是固執的孩子。\n\
obstruct|A truck is obstructing traffic.|卡車阻礙交通。\n\
obtain|You can obtain a map from the front desk.|你可以在櫃台拿地圖。|She obtained her driver's license last week.|她上週考到駕照。\n\
obvious|It is obvious that he is lying.|他顯然在說謊。|The answer was obvious to everyone.|答案對大家來說很明顯。\n\
obviously|He was obviously tired.|他顯然累了。\n\
occasion|She only wears the dress on special occasions.|她只在特別的場合穿這件洋裝。|On one occasion, he forgot his own birthday.|有一次他忘了自己的生日。\n\
occasional|I have an occasional cup of coffee.|我偶爾喝杯咖啡。\n\
occasionally|I occasionally eat fast food.|我偶爾吃速食。\n\
occupant|The occupants of the car were safe.|車上的人都平安。\n\
occupation|Please write down your name and occupation.|請寫下你的姓名和職業。|Teaching is a respected occupation.|教書是受人尊敬的職業。\n\
occupational|Back pain is an occupational hazard.|背痛是職業傷害。\n\
occupy|The bed occupies half of the room.|那張床占了半個房間。|She was occupied with her homework.|她忙著寫作業。\n\
occur|The accident occurred at midnight.|意外發生在半夜。|It never occurred to me that he was lying.|我從沒想過他在說謊。\n\
occurrence|Earthquakes are a common occurrence here.|地震在這裡很常見。\n\
ocean|The ship crossed the Pacific Ocean.|船橫渡太平洋。\n\
october|She was born in October.|她10月出生。\n\
octopus|An octopus has eight arms.|章魚有八隻腳。\n\
odd|It's odd that he didn't call.|他沒打電話來，真奇怪。|She does odd jobs to make money.|她打零工賺錢。\n\
odds|He succeeded against all odds.|他克服萬難而成功。\n\
odor|There is a strange odor in the room.|房間裡有怪味。\n\
of|The table is made of wood.|這張桌子是木製的。\n\
off|The plane took off on time.|飛機準時起飛。\n\
offend|I didn't mean to offend you.|我無意冒犯你。\n\
offense|No offense, but I disagree.|無意冒犯，但我不同意。\n\
offensive|His joke was offensive to women.|他的笑話冒犯女性。\n\
offer|He offered me a cup of tea.|他請我喝杯茶。|She offered to help me with my homework.|她主動說要幫我做作業。\n\
offering|People burn paper offerings for their ancestors.|人們燒紙錢祭祖。\n\
office|He works in an office.|他在辦公室工作。\n\
officer|A police officer stopped the car.|警察攔下那輛車。\n\
official|English is an official language here.|英語是這裡的官方語言。\n\
officially|The bridge was officially opened in May.|這座橋五月正式啟用。\n\
officiate|The priest officiated at their wedding.|神父主持他們的婚禮。\n\
offshore|They built an offshore wind farm.|他們建了離岸風場。\n\
offspring|Lions protect their offspring.|獅子保護後代。\n\
often|How often do you exercise?|你多久運動一次？\n\
oh|Oh no, I forgot my keys!|糟了，我忘了帶鑰匙！\n\
oil|The price of oil is rising.|油價正在上漲。\n\
oily|He avoids oily food.|他避免油膩食物。\n\
ointment|Apply the ointment twice a day.|一天塗兩次藥膏。\n\
ok|Is it OK to park here?|這裡可以停車嗎？\n\
old|This is an old building.|這是老建築。\n\
olive|Olive oil is good for your heart.|橄欖油對心臟有益。\n\
omen|Some see black cats as a bad omen.|有人視黑貓為惡兆。\n\
ominous|There was an ominous silence.|一陣不祥的沉默。\n\
omit|He omitted my name from the list.|他在名單上漏了我的名字。\n\
on|Turn on the light, please.|請開燈。\n\
once|I go there once a week.|我每週去那裡一次。\n\
one|He is one of my best friends.|他是我最好的朋友之一。\n\
oneself|One must learn to look after oneself.|人必須學會照顧自己。\n\
ongoing|The investigation is ongoing.|調查仍在進行。\n\
onion|Chopping onions makes me cry.|切洋蔥讓我流淚。\n\
online|Many people shop online.|很多人網購。\n\
only|He is the only person who knows.|他是唯一知道的人。\n\
onset|Birds leave at the onset of winter.|冬天一到鳥就離開。\n\
onstage|The singer walked onstage.|歌手走上臺。\n\
onto|The cat jumped onto the table.|貓跳到桌上。\n\
onward|The shop is open from ten onward.|這店十點起營業。\n\
onwards|From 2010 onwards, he lived abroad.|2010 年起他住在國外。\n\
open|The door opens onto the garden.|這扇門通往花園。|Be open to new ideas.|對新想法保持開放。\n\
opener|The trip was a real eye-opener.|這趟旅行讓我大開眼界。\n\
opera|My grandma loves Taiwanese opera.|我奶奶愛看歌仔戲。\n\
operate|The doctor operated on her knee.|醫生替她的膝蓋動手術。|Do you know how to operate this machine?|你知道如何操作這台機器嗎？\n\
operation|She had an operation on her eyes.|她眼睛動了手術。|The new system is now in operation.|新系統現在已經運作。\n\
operational|The new airport is now fully operational.|新機場已全面啟用。\n\
operative|The new law becomes operative in May.|新法五月生效。\n\
operator|The operator put me through to his office.|總機幫我轉接到他的辦公室。\n\
opinion|In my opinion, he is right.|我認為他是對的。|What's your opinion on this matter?|你對這件事有什麼看法？\n\
opponent|She beat her opponent in the final.|她在決賽打敗對手。|He is an opponent of the death penalty.|他反對死刑。\n\
opportunity|The trip gave me an opportunity to practice my English.|這趟旅行給了我練習英文的機會。|Don't miss this golden opportunity.|不要錯過這個千載難逢的機會。\n\
oppose|Many residents oppose the plan to cut down the trees.|許多居民反對砍樹的計畫。|She is opposed to keeping animals in cages.|她反對把動物關在籠子裡。\n\
opposite|The bank is opposite the post office.|銀行在郵局對面。|His opinion is opposite to mine.|他的意見和我相反。\n\
opposition|There is strong opposition to the new airport.|新機場遭到強烈反對。|The plan met with fierce opposition.|這個計畫遭到激烈反對。\n\
oppress|The people were oppressed by the king.|人民受國王壓迫。\n\
oppression|They fled from oppression.|他們逃離壓迫。\n\
oppressive|They fled the oppressive regime.|他們逃離高壓政權。\n\
oppressor|They rose up against their oppressors.|他們起來反抗壓迫者。\n\
opt|Many students opt for online courses.|許多學生選擇線上課程。\n\
optical|It is just an optical illusion.|那只是視錯覺。\n\
optimism|She looks to the future with optimism.|她樂觀看待未來。\n\
optimistic|He is optimistic about the future.|他對未來很樂觀。|An optimistic person always sees hope.|樂觀的人總是看見希望。\n\
optimistically|She spoke optimistically about the future.|她樂觀地談未來。\n\
option|We have two options for lunch.|我們午餐有兩個選擇。|I had no option but to tell the truth.|我別無選擇只能說實話。\n\
optional|Attendance is optional.|出席與否可自由決定。\n\
or|Hurry up, or you will be late.|快點，否則你會遲到。\n\
oral|I have an oral test tomorrow.|我明天有口試。\n\
orange|He drinks orange juice every morning.|他每天早上喝柳橙汁。\n\
orbit|The satellite is in orbit around the earth.|衛星繞地球軌道運行。\n\
orchard|They own an apple orchard.|他們有一座蘋果園。\n\
orchestra|She plays the violin in an orchestra.|她在管弦樂團拉小提琴。\n\
ordeal|She survived a terrible ordeal.|她熬過可怕的磨難。\n\
order|She studies hard in order to pass.|她為了及格用功讀書。|The elevator is out of order.|電梯故障。\n\
orderly|Please leave in an orderly manner.|請有秩序地離開。\n\
ordinarily|I don't ordinarily eat breakfast.|我平常不吃早餐。\n\
ordinary|They are just ordinary people.|他們只是普通人。\n\
organ|The heart is a vital organ.|心臟是重要的器官。\n\
organic|They sell organic vegetables.|他們賣有機蔬菜。\n\
organism|Water is essential to all living organisms.|水對所有生物都不可或缺。\n\
organization|He works for a non-profit organization.|他在非營利組織工作。\n\
organize|She organized a charity concert.|她籌辦了一場慈善音樂會。\n\
organizer|The organizers canceled the concert.|主辦單位取消演唱會。\n\
orient|The program helps orient new students.|這課程幫助新生適應。\n\
oriental|The museum has a collection of oriental art.|博物館收藏東方藝術品。\n\
orientation|New students must attend the orientation.|新生必須參加新生訓練。\n\
origin|The origin of the custom is unknown.|這個習俗的起源不明。|The word is French in origin.|這個字源自法文。\n\
original|The original plan was to leave on Friday.|原本的計畫是星期五出發。|The painting is a copy, not the original.|這幅畫是複製品，不是原作。\n\
originality|His work lacks originality.|他的作品缺乏原創性。\n\
originally|The building was originally a school.|這棟建築原本是學校。\n\
originate|The custom originated in China.|這個習俗起源於中國。|The fire originated from the kitchen.|火災從廚房開始。\n\
ornament|She hung ornaments on the tree.|她在樹上掛裝飾品。\n\
orphan|He was orphaned at the age of six.|他六歲就成了孤兒。\n\
orphanage|He grew up in an orphanage.|他在孤兒院長大。\n\
orthodox|His ideas are far from orthodox.|他的想法一點也不正統。\n\
other|Do you have any other questions?|還有其他問題嗎？\n\
otherwise|Hurry up; otherwise, you'll be late.|快點，否則你會遲到。\n\
ought|You ought to see a doctor.|你應該看醫生。\n\
ounce|An ounce of prevention is worth a pound of cure.|預防勝於治療。\n\
oust|He was ousted from power.|他被趕下臺。\n\
out|He went out for a walk.|他出去散步。\n\
out-of-date|The map is out-of-date.|這地圖過時了。\n\
outbreak|There was an outbreak of flu at the school.|學校爆發流感。|The outbreak of war changed everything.|戰爭爆發改變了一切。\n\
outburst|He apologized for his outburst.|他為自己發脾氣道歉。\n\
outcome|We are waiting for the outcome of the election.|我們在等選舉結果。|No one can predict the final outcome.|沒有人能預測最後的結果。\n\
outdated|The information is outdated.|這資訊過時了。\n\
outdoor|He loves outdoor activities.|他喜愛戶外活動。\n\
outdoors|The kids play outdoors after school.|孩子們放學後在戶外玩。\n\
outer|They want to explore outer space.|他們想探索外太空。\n\
outfit|I like your new outfit.|我喜歡你的新衣服。\n\
outgoing|She is friendly and outgoing.|她友善又外向。\n\
outing|We went on a class outing.|我們去班遊。\n\
outlandish|He wore an outlandish hat.|他戴了一頂怪帽子。\n\
outlaw|Many countries outlaw child labor.|許多國家禁止童工。\n\
outlet|Running is an outlet for my stress.|跑步是我紓壓的出口。\n\
outline|Write an outline before the essay.|寫文章前先列大綱。\n\
outlook|She has a positive outlook on life.|她人生觀很正面。\n\
outmoded|The machines are outmoded.|這些機器過時了。\n\
outnumber|Girls outnumber boys in our class.|我們班女生比男生多。\n\
output|The factory increased its output.|工廠提高產量。\n\
outrage|The decision caused public outrage.|這決定引起公憤。\n\
outrageous|The price is outrageous.|這價格太離譜了。\n\
outright|He told an outright lie.|他撒了徹頭徹尾的謊。\n\
outset|I knew it was wrong from the outset.|我從一開始就知道不對。\n\
outside|The children are playing outside.|孩子們在外面玩。\n\
outsider|He felt like an outsider at the party.|他在派對上覺得像局外人。\n\
outskirts|They live on the outskirts of the city.|他們住在市郊。\n\
outsmart|The fox outsmarted the hunters.|狐狸智取獵人。\n\
outspoken|She is outspoken about women's rights.|她對女權直言不諱。\n\
outstanding|She is an outstanding student.|她是傑出的學生。\n\
outward|The door opens outward.|這門往外開。\n\
outweigh|The advantages outweigh the disadvantages.|利大於弊。\n\
oval|She has an oval face.|她有張鵝蛋臉。\n\
oven|Bake it in the oven for an hour.|在烤箱裡烤一小時。\n\
over|The game is over.|比賽結束了。\n\
overall|Overall, the trip was a success.|整體而言，這趟旅行很成功。\n\
overcharge|The taxi driver overcharged us.|計程車司機超收我們錢。\n\
overcoat|He hung up his overcoat.|他把大衣掛起來。\n\
overcome|He overcame his fear of speaking in public.|他克服了對公開演講的恐懼。|She was overcome with joy.|她欣喜若狂。\n\
overdo|Exercise, but don't overdo it.|要運動，但別過度。\n\
overeat|Many people overeat during holidays.|許多人假期吃太多。\n\
overflow|The river overflowed after the rain.|雨後河水氾濫。\n\
overgrow|The garden is overgrown with weeds.|花園長滿雜草。\n\
overhead|A plane flew overhead.|一架飛機從頭頂飛過。\n\
overhear|I overheard their conversation.|我無意中聽到他們談話。\n\
overheat|The engine overheated.|引擎過熱。\n\
overlap|Our interests overlap.|我們的興趣有重疊。\n\
overload|Don't overload yourself with work.|別讓自己工作過量。\n\
overlook|He overlooked one small mistake.|他忽略了一個小錯。\n\
overnight|She became famous overnight.|她一夕成名。\n\
overpopulated|The city is overpopulated.|這城市人口過多。\n\
overpower|The police overpowered the thief.|警方制伏小偷。\n\
override|Safety overrides all other concerns.|安全凌駕其他考量。\n\
overseas|He works overseas.|他在海外工作。\n\
oversee|He oversees the whole project.|他監督整個計畫。\n\
oversized|She wore an oversized shirt.|她穿過大的襯衫。\n\
overstate|Don't overstate the problem.|別誇大問題。\n\
oversupply|There is an oversupply of rice.|稻米供過於求。\n\
overtake|He overtook the car in front.|他超越前車。\n\
overthrow|The army overthrew the government.|軍隊推翻了政府。\n\
overtire|Don't overtire yourself.|別讓自己太累。\n\
overturn|The truck overturned on the highway.|卡車在公路上翻覆。\n\
overwhelm|She was overwhelmed with work.|她工作多到喘不過氣。|I was overwhelmed by their kindness.|他們的善意讓我感動不已。\n\
overwork|He fell ill from overwork.|他過勞生病。\n\
owe|I owe my success to my parents.|我的成功歸功於我的父母。|He owes me 500 dollars.|他欠我五百元。\n\
owl|I'm a night owl; I study best at night.|我是夜貓子，晚上讀書最有效率。\n\
own|She has her own room.|她有自己的房間。\n\
owner|Who is the owner of this car?|這車的車主是誰？\n\
ownership|The ownership of the land is unclear.|這塊地的所有權不明。\n\
ox|He is as strong as an ox.|他力大如牛。\n\
oxidation|Paint protects the metal from oxidation.|油漆防止金屬氧化。\n\
oxygen|Plants give off oxygen.|植物釋放氧氣。\n\
oyster|Oyster omelets are a famous Taiwanese snack.|蚵仔煎是有名的臺灣小吃。\n\
ozone|The ozone layer protects us from UV rays.|臭氧層保護我們免受紫外線傷害。\n\
pace|She walks at a slow pace.|她走路步調很慢。|It's hard to keep pace with new technology.|很難跟上新科技。\n\
pack|She packed her clothes into a bag.|她把衣服裝進袋子。|The room was packed with people.|房間擠滿人。\n\
package|A package arrived for you.|有你的包裹。\n\
packaging|The packaging is easy to recycle.|這包裝容易回收。\n\
packet|He opened a packet of cookies.|他打開一包餅乾。\n\
pact|The two countries signed a peace pact.|兩國簽署和平協定。\n\
pad|Wear knee pads when skating.|溜冰時戴護膝。\n\
paddle|We paddled across the lake.|我們划船過湖。\n\
page|Turn to page twenty.|翻到第二十頁。\n\
pain|I have a pain in my back.|我背痛。|He was in great pain after the fall.|他跌倒後非常痛。\n\
painful|It was a painful experience.|那是痛苦的經驗。\n\
painfully|The work was painfully slow.|工作慢得要命。\n\
painkiller|She took a painkiller for her headache.|她頭痛吃了止痛藥。\n\
paint|He painted the wall blue.|他把牆漆成藍色。\n\
painter|Picasso was a great painter.|畢卡索是偉大的畫家。\n\
painting|This is a painting of a lake.|這是一幅湖的畫。\n\
pair|I bought a pair of shoes.|我買了一雙鞋。\n\
pajamas|He was still in his pajamas at noon.|他到中午還穿著睡衣。\n\
pal|I have a pen pal in Canada.|我有個加拿大筆友。\n\
palace|We visited the National Palace Museum.|我們參觀了故宮。\n\
pale|She turned pale at the news.|她聽到消息臉色發白。\n\
palm|He held the coin in his palm.|他把硬幣握在掌心。\n\
pamper|She pampers her cat.|她很寵她的貓。\n\
pan|Heat the oil in a pan.|在平底鍋裡熱油。\n\
pancake|We had pancakes for breakfast.|我們早餐吃鬆餅。\n\
panda|Pandas live mainly on bamboo.|熊貓主要吃竹子。\n\
pandemic|Many shops closed during the pandemic.|疫情期間許多商店關門。\n\
pane|The ball broke a window pane.|球打破窗玻璃。\n\
panel|A panel of experts answered the questions.|一組專家回答了問題。\n\
panic|People ran out of the building in a panic.|人們驚慌地跑出大樓。|Don't panic; just follow the instructions.|不要慌，照指示做就好。\n\
panorama|The tower offers a panorama of the city.|從塔上可看城市全景。\n\
pants|These pants are too long.|這條褲子太長了。\n\
papaya|Papaya milk is my favorite drink.|木瓜牛奶是我最愛的飲料。\n\
paper|Write your name on a piece of paper.|把名字寫在紙上。\n\
paperback|The novel is now out in paperback.|這小說現在出平裝本了。\n\
paperclip|Use a paperclip to hold the papers.|用迴紋針夾住文件。\n\
parachute|His parachute failed to open.|他的降落傘沒打開。\n\
parade|Thousands watched the parade.|數千人觀看遊行。\n\
paradise|Taiwan is a paradise for food lovers.|臺灣是美食愛好者的天堂。\n\
paradox|It is a paradox that less can be more.|少即是多，是個弔詭。\n\
paradoxically|Paradoxically, less is often more.|矛盾的是，少往往就是多。\n\
paragraph|The main idea is in the first paragraph.|主旨在第一段。|Write a paragraph about your best friend.|寫一段關於你最好的朋友的短文。\n\
parallel|The road runs parallel to the river.|這條路與河平行。\n\
paralysis|The disease can cause paralysis.|這疾病會造成癱瘓。\n\
paralyze|He was paralyzed in the accident.|他在意外中癱瘓了。\n\
paramount|Safety is of paramount importance.|安全至關重要。\n\
parasite|The parasite lives inside fish.|這寄生蟲住在魚體內。\n\
parcel|Stress is part and parcel of the job.|壓力是這工作不可避免的一部分。\n\
pardon|I beg your pardon?|請再說一次？\n\
parent|Both my parents are teachers.|我父母都是老師。\n\
parental|You need parental permission.|你需要父母許可。\n\
parenthood|They were not ready for parenthood.|他們還沒準備好當父母。\n\
parenting|Good parenting takes time.|好的教養需要時間。\n\
park|You can't park your car here.|你不能在這裡停車。\n\
parking|I can't find a parking space.|我找不到停車位。\n\
parliament|Parliament passed the new law.|國會通過新法。\n\
parole|He was released on parole.|他獲假釋。\n\
parrot|The parrot can say \"hello.\"|那隻鸚鵡會說「哈囉」。\n\
part|She took part in the race.|她參加了賽跑。\n\
part-time|She has a part-time job.|她有兼職工作。\n\
partial|The project was only a partial success.|這計畫只算部分成功。\n\
partially|The road is partially closed.|道路部分封閉。\n\
participant|All participants in the race received a T-shirt.|所有參賽者都拿到一件T恤。|She was an active participant in the discussion.|她積極參與討論。\n\
participate|All students must participate in the event.|所有學生都必須參加活動。|She participates actively in class.|她上課積極參與。\n\
participation|Active participation in class improves your grades.|積極參與課堂能提高成績。|The event had the participation of ten schools.|這場活動有十所學校參加。\n\
particle|Tiny particles in the air harm our lungs.|空氣中的微粒傷害肺部。\n\
particular|She is particular about what she eats.|她對吃很講究。|I like fruit, bananas in particular.|我喜歡水果，尤其是香蕉。\n\
particularly|I'm not particularly hungry.|我不怎麼餓。\n\
partly|He is partly responsible for the accident.|他對意外負部分責任。\n\
partner|They are business partners.|他們是事業夥伴。\n\
partnership|The two companies formed a partnership.|兩家公司建立合夥關係。\n\
party|We are having a party tonight.|我們今晚要辦派對。\n\
pass|Please pass me the salt.|請把鹽遞給我。\n\
passage|The passage of time heals most wounds.|時間的流逝會治癒大部分的傷痛。|Read the following passage about sleep and answer the questions.|閱讀下面這篇關於睡眠的文章並回答問題。\n\
passenger|All passengers must fasten their seat belts.|所有乘客都必須繫好安全帶。|The bus was full of passengers.|公車上滿是乘客。\n\
passer|A passer-by called the police.|一位路人報了警。\n\
passerby|A passerby saw the accident.|路人目睹車禍。\n\
passion|She has a passion for photography.|她熱愛攝影。|He spoke with great passion.|他充滿熱情地說話。\n\
passionate|She is passionate about music.|她熱愛音樂。\n\
passionately|She spoke passionately about human rights.|她熱切地談人權。\n\
passive|He plays a passive role in the group.|他在團體中扮演被動角色。\n\
passively|Don't just passively accept it.|別只是被動接受。\n\
passport|Remember to bring your passport.|記得帶護照。\n\
password|I forgot the password to my account.|我忘了帳號的密碼。\n\
past|She walked past the bank.|她走過銀行。\n\
pasta|We had pasta for dinner.|我們晚餐吃義大利麵。\n\
paste|Copy and paste the text here.|把文字複製貼上到這裡。\n\
pastime|Fishing is his favorite pastime.|釣魚是他最愛的消遣。\n\
pastry|She bought a pastry for breakfast.|她買了糕點當早餐。\n\
pasture|Cows are eating in the pasture.|牛在牧場吃草。\n\
pat|He patted me on the back.|他拍拍我的背。\n\
patch|They patched up their friendship.|他們修復了友誼。\n\
patchwork|The land is a patchwork of small farms.|這片土地由小農場拼湊而成。\n\
patent|He applied for a patent on his invention.|他為發明申請專利。\n\
path|She is on the path to success.|她正走在成功的路上。|We walked along the path by the river.|我們沿著河邊小路走。\n\
pathetic|What a pathetic excuse!|多可悲的藉口！\n\
patience|Teaching children requires patience.|教小孩需要耐心。\n\
patient|Be patient with children.|對孩子要有耐心。|The doctor saw thirty patients today.|醫生今天看了三十位病人。\n\
patiently|She patiently explained the rule.|她耐心解釋規則。\n\
patriot|He was a true patriot.|他是真正的愛國者。\n\
patriotic|They sang patriotic songs.|他們唱愛國歌曲。\n\
patrol|Police are on patrol in the area.|警察在這區巡邏。\n\
patron|He is a patron of the arts.|他是藝術贊助人。\n\
pattern|The dress has a flower pattern.|這洋裝有花朵圖案。\n\
pause|She paused for a moment.|她停頓了一下。\n\
pave|His work paved the way for later research.|他的研究為後來的研究鋪路。\n\
pavement|Leaves covered the pavement.|落葉蓋滿人行道。\n\
pavilion|We rested in the pavilion.|我們在涼亭休息。\n\
paw|The dog hurt its paw.|那隻狗傷到腳掌。\n\
pawnshop|He took his watch to a pawnshop.|他把手錶拿去當。\n\
pay|How much did you pay for the bag?|你這個包包花多少錢？|I'll pay you back tomorrow.|我明天還你錢。\n\
paycheck|Many live from paycheck to paycheck.|很多人是月光族。\n\
payment|They accept payment in cash.|他們收現金。\n\
payoff|The payoff for hard work is success.|努力的回報是成功。\n\
payroll|The company has 50 people on its payroll.|公司僱用五十人。\n\
pea|The two brothers are like two peas in a pod.|這兩兄弟像極了。\n\
peace|The two countries live in peace.|兩國和平共處。|The music gives me peace of mind.|這音樂讓我心靈平靜。\n\
peaceful|It is a quiet and peaceful village.|這是寧靜祥和的村莊。\n\
peacefully|He died peacefully in his sleep.|他在睡夢中安詳過世。\n\
peach|These peaches are sweet and juicy.|這些桃子又甜又多汁。\n\
peacock|He is as proud as a peacock.|他驕傲得像隻孔雀。\n\
peak|The shop is busy at the peak of summer.|這家店在盛夏很忙。|Traffic is heavy during peak hours.|尖峰時段車流量大。\n\
peanut|He is allergic to peanuts.|他對花生過敏。\n\
pear|She cut the pear into pieces.|她把梨子切塊。\n\
pearl|Pearl milk tea was invented in Taiwan.|珍珠奶茶是臺灣發明的。\n\
peasant|He was born into a poor peasant family.|他出身貧農家庭。\n\
pebble|He threw pebbles into the lake.|他往湖裡丟小石頭。\n\
peculiar|The milk has a peculiar smell.|這牛奶有怪味。\n\
pedal|He stepped on the brake pedal.|他踩了煞車。\n\
pedestrian|The bridge is for pedestrians only.|這座橋僅供行人通行。\n\
peek|She peeked at her gift.|她偷看禮物。\n\
peel|She peeled an orange.|她剝了一顆柳橙。\n\
peep|He peeped through the hole.|他從洞口偷看。\n\
peer|Teenagers often feel peer pressure.|青少年常感到同儕壓力。\n\
pen|Mark Twain was his pen name.|馬克．吐溫是他的筆名。\n\
penalize|You will be penalized for late work.|遲交會被扣分。\n\
penalty|The penalty for littering is high.|亂丟垃圾罰得很重。\n\
pencil|Please write your answers in pencil.|請用鉛筆作答。\n\
pending|The case is still pending.|案子仍未定案。\n\
penetrate|The light penetrated the curtains.|光線穿透窗簾。\n\
penguin|Penguins cannot fly but swim well.|企鵝不會飛，但很會游泳。\n\
penicillin|Penicillin has saved many lives.|盤尼西林救了很多人命。\n\
peninsula|Kenting is on the Hengchun Peninsula.|墾丁位於恆春半島。\n\
penniless|He died penniless.|他死時身無分文。\n\
penny|The ring cost a pretty penny.|那枚戒指花了一大筆錢。\n\
pension|They live on a small pension.|他們靠微薄的退休金過活。\n\
people|Many people like coffee.|很多人喜歡咖啡。\n\
pepper|Add salt and pepper to taste.|依口味加鹽和胡椒。\n\
peppermint|I drink peppermint tea after dinner.|我晚餐後喝薄荷茶。\n\
per|The car was going 80 kilometers per hour.|車速每小時八十公里。\n\
perceive|He is perceived as a strong leader.|他被視為強勢的領導者。|I perceived a change in her voice.|我察覺到她聲音的變化。\n\
percent|About 70 percent of the earth is covered by water.|地球約七成被水覆蓋。|Sales went up by 20 percent.|銷售成長兩成。\n\
percentage|A large percentage of students wear glasses.|很高比例的學生戴眼鏡。|The percentage of smokers has dropped.|吸菸者的比例下降了。\n\
perception|Our perception of time changes as we age.|我們對時間的感受隨年齡改變。|There is a public perception that math is hard.|大眾普遍認為數學很難。\n\
perch|The bird perched on the roof.|鳥停在屋頂上。\n\
perfect|This place is perfect for a picnic.|這個地方很適合野餐。|Nobody is perfect.|沒有人是完美的。\n\
perfection|The steak was cooked to perfection.|牛排煎得恰到好處。\n\
perfectionist|She is a perfectionist.|她是完美主義者。\n\
perfectly|The dress fits her perfectly.|這洋裝她穿非常合身。\n\
perform|The band will perform on stage tonight.|這個樂團今晚會上台表演。|Doctors performed an operation on his knee.|醫生為他的膝蓋動了手術。\n\
performance|Lack of sleep can affect your performance at school.|睡眠不足會影響你在學校的表現。|The audience clapped loudly after the performance.|表演結束後觀眾熱烈鼓掌。\n\
performer|She is a street performer.|她是街頭藝人。\n\
perfume|She is wearing a new perfume.|她擦了新的香水。\n\
perhaps|Perhaps we should wait a little longer.|也許我們該再等一下。\n\
peril|The crew were in peril.|船員身陷險境。\n\
period|She lived there for a short period of time.|她在那裡住過一小段時間。|The country is in a period of change.|這個國家正處於變革時期。\n\
periodic|He has periodic headaches.|他會週期性頭痛。\n\
periodical|The library has many periodicals.|圖書館有許多期刊。\n\
periodically|The machine is periodically checked.|這機器定期檢查。\n\
perish|Hundreds perished in the flood.|數百人死於水災。\n\
permanent|She is looking for a permanent job.|她在找固定工作。\n\
permanently|The shop is permanently closed.|這家店永久停業了。\n\
permissible|Is it permissible to park here?|這裡允許停車嗎？\n\
permission|You need permission from your parents to join the trip.|你需要父母同意才能參加旅行。|He used my bike without permission.|他沒經過允許就用我的腳踏車。\n\
permit|Smoking is not permitted in this building.|這棟大樓內禁止吸菸。|The rules permit students to use calculators.|規定允許學生使用計算機。\n\
perpetual|They live in perpetual fear.|他們活在無盡的恐懼中。\n\
perplex|The question perplexed me.|這問題讓我困惑。\n\
perseverance|Perseverance leads to success.|堅持會帶來成功。\n\
persevere|She persevered with her studies.|她堅持學業。\n\
persist|He persisted in asking the same question.|他堅持一直問同樣的問題。|If the pain persists, see a doctor.|如果疼痛持續，去看醫生。\n\
persistence|His persistence paid off.|他的堅持有了回報。\n\
persistent|He has a persistent cough.|他持續咳嗽。\n\
persistently|He persistently asked for help.|他不斷求助。\n\
person|She came to see me in person.|她親自來看我。\n\
personal|May I ask a personal question?|我可以問個私人問題嗎？\n\
personality|She has a cheerful personality.|她個性開朗。\n\
personalize|She gave me a personalized cup.|她送我一個客製化杯子。\n\
personally|Don't take it personally.|別認為是針對你。\n\
personify|In the story, the wind is personified.|故事中風被擬人化。\n\
personnel|Only medical personnel can enter.|只有醫療人員可以進入。\n\
perspective|Try to see it from her perspective.|試著從她的角度看。\n\
perspiration|He wiped the perspiration from his face.|他擦去臉上的汗。\n\
persuade|I persuaded him to see a doctor.|我說服他去看醫生。|It's hard to persuade her out of the idea.|很難說服她打消這個念頭。\n\
persuasion|It took a lot of persuasion to change his mind.|花了很多說服才讓他改變主意。\n\
persuasive|She gave a persuasive speech.|她發表了有說服力的演講。\n\
pertain|The documents pertain to the case.|這些文件與案件有關。\n\
pessimism|His pessimism affects others.|他的悲觀影響別人。\n\
pessimistic|He is pessimistic about the future.|他對未來感到悲觀。\n\
pest|Farmers use chemicals to kill pests.|農夫用化學藥劑除害蟲。\n\
pesticide|These vegetables are pesticide-free.|這些蔬菜無農藥。\n\
pet|I have two pet cats.|我有兩隻寵物貓。\n\
petal|The path was covered with rose petals.|小路鋪滿玫瑰花瓣。\n\
petition|They signed a petition against the plan.|他們連署反對這計畫。\n\
petrol|We ran out of petrol on the way.|我們在路上沒油了。\n\
petroleum|The country exports petroleum.|該國出口石油。\n\
petty|Don't argue over petty things.|別為小事爭吵。\n\
pharmacist|Ask the pharmacist how to take the pills.|問藥師怎麼服藥。\n\
pharmacy|The pharmacy is next to the hospital.|藥局在醫院旁邊。\n\
phase|The project is in its final phase.|計畫在最後階段。\n\
phenomenon|Lightning is a natural phenomenon.|閃電是自然現象。\n\
philosopher|Plato was a Greek philosopher.|柏拉圖是希臘哲學家。\n\
philosophical|They had a philosophical discussion.|他們進行哲學討論。\n\
philosophy|He has a simple philosophy of life.|他的人生哲學很簡單。|She studied philosophy at college.|她大學念哲學。\n\
phone|He is talking on the phone.|他在講電話。\n\
phonetic|Learn the phonetic symbols first.|先學音標。\n\
photo|May I take a photo of you?|我可以幫你拍照嗎？\n\
photograph|She took a photograph of the sunset.|她拍了夕陽的照片。\n\
photographer|He is a wildlife photographer.|他是野生動物攝影師。\n\
photographic|She has a photographic memory.|她有過目不忘的記憶力。\n\
photography|He is interested in photography.|他對攝影有興趣。\n\
photosynthesis|Plants make food through photosynthesis.|植物透過光合作用製造養分。\n\
phrase|Learn this useful phrase.|學這個實用的片語。\n\
physical|He is in good physical condition.|他身體狀況很好。\n\
physically|Stay physically active.|保持活動身體。\n\
physician|Consult your physician before taking the pills.|服藥前請諮詢醫師。\n\
physicist|Einstein was a famous physicist.|愛因斯坦是著名的物理學家。\n\
physics|Physics is my favorite subject.|物理是我最喜歡的科目。\n\
physiological|Stress causes physiological changes.|壓力引起生理變化。\n\
physiology|She studies human physiology.|她研究人體生理學。\n\
pianist|She is a world-famous pianist.|她是世界知名的鋼琴家。\n\
piano|She has played the piano since she was five.|她從五歲開始彈鋼琴。\n\
pick|I'll pick you up at six.|我六點去接你。|She picked out a red dress.|她挑了紅洋裝。\n\
pick-up|The pick-up point is at the hotel.|上車地點在飯店。\n\
pickle|I'm in a bit of a pickle.|我有點進退兩難。\n\
pickpocket|Beware of pickpockets in the market.|在市場要小心扒手。\n\
pickup|He drives a pickup truck.|他開皮卡車。\n\
picky|He is a picky eater.|他很挑食。\n\
picnic|We had a picnic in the park.|我們在公園野餐。\n\
picture|There is a picture on the wall.|牆上有一幅畫。\n\
picturesque|We visited a picturesque village.|我們參觀風景如畫的村莊。\n\
pie|She baked an apple pie.|她烤了一個蘋果派。\n\
piece|He gave me a piece of advice.|他給我一個建議。\n\
pier|They walked along the pier.|他們沿著碼頭走。\n\
piety|Filial piety is important in Chinese culture.|孝道在華人文化很重要。\n\
pig|The farm raises pigs and chickens.|這農場養豬和雞。\n\
pigeon|Don't feed the pigeons.|不要餵鴿子。\n\
pigment|The painter used natural pigments.|畫家用天然顏料。\n\
pile|There was a pile of books on the desk.|桌上有一堆書。|Dirty dishes piled up in the sink.|髒碗盤堆在水槽裡。\n\
pilgrim|Millions of pilgrims visit Mecca every year.|每年數百萬朝聖者造訪麥加。\n\
pilgrimage|They made a pilgrimage to the temple.|他們到廟裡朝聖。\n\
pill|Take one pill after each meal.|每餐後吃一顆藥。\n\
pillar|He is a pillar of the community.|他是社區的支柱。\n\
pillow|I sleep with two pillows.|我睡覺用兩個枕頭。\n\
pilot|The pilot landed the plane safely.|機師讓飛機安全降落。\n\
pimple|Don't pop your pimples.|不要擠痘痘。\n\
pin|She pinned the photo to the wall.|她把照片釘在牆上。\n\
pinch|Add a pinch of salt.|加一小撮鹽。\n\
pine|The hills are covered with pine trees.|山丘上長滿松樹。\n\
pineapple|Pineapple cakes are popular gifts.|鳳梨酥是熱門伴手禮。\n\
pink|The room was painted pink.|房間漆成粉紅色。\n\
pint|He drank a pint of milk.|他喝了一品脫牛奶。\n\
pioneer|She was a pioneer in medicine.|她是醫學先驅。\n\
pious|She is a pious Buddhist.|她是虔誠的佛教徒。\n\
pipe|The water pipe is leaking.|水管在漏水。\n\
pipeline|Several new projects are in the pipeline.|幾個新計畫正在籌備中。\n\
piracy|Software piracy is a crime.|軟體盜版是犯罪。\n\
pirate|Buying pirated software is illegal.|買盜版軟體是違法的。\n\
pit|We made a pit stop for gas.|我們停下來加油休息。\n\
pitch|He pitched the ball to me.|他把球投給我。\n\
pitcher|He is the best pitcher on the team.|他是隊上最好的投手。\n\
pity|It's a pity that you can't come.|你不能來真可惜。\n\
pizza|Let's order a pizza tonight.|今晚來訂披薩吧。\n\
place|The meeting took place on Monday.|會議在星期一舉行。|I feel out of place here.|我在這裡覺得格格不入。\n\
placement|She took a placement test.|她參加分班測驗。\n\
plague|He is plagued by self-doubt.|他飽受自我懷疑之苦。\n\
plain|She wore a plain white dress.|她穿素白洋裝。\n\
plains|Buffalo once lived on the plains.|水牛曾住在平原上。\n\
plan|I plan to visit my uncle this weekend.|我計畫這週末拜訪叔叔。|What are your plans for the summer?|你暑假有什麼計畫？\n\
plane|We traveled by plane.|我們搭飛機旅行。\n\
planet|We must protect our planet.|我們必須保護地球。\n\
planetary|He studied planetary motion.|他研究行星運動。\n\
plank|He walked across a wooden plank.|他走過木板。\n\
planning|The trip needs careful planning.|這趟旅行需要仔細規劃。\n\
plant|They planted trees along the road.|他們沿路種樹。\n\
plantation|They worked on a coffee plantation.|他們在咖啡園工作。\n\
plaster|His leg is in plaster.|他腿打了石膏。\n\
plastic|Plastic bags are harmful to sea animals.|塑膠袋對海洋動物有害。|The toy is made of plastic.|這個玩具是塑膠做的。\n\
plate|I have a lot on my plate this week.|我這週有很多事要忙。\n\
platform|The train leaves from platform 3.|火車從第三月臺開出。\n\
plausible|His story sounds plausible.|他的說法聽來合理。\n\
play|He plays for the school team.|他效力於校隊。|She plays the piano well.|她鋼琴彈得很好。\n\
player|He is a famous basketball player.|他是著名籃球員。\n\
playful|The puppy is very playful.|小狗很愛玩。\n\
playground|Kids are running on the playground.|孩子們在操場上跑。\n\
playmate|They were childhood playmates.|他們是兒時玩伴。\n\
playwright|Shakespeare was a great playwright.|莎士比亞是偉大的劇作家。\n\
plea|He made a plea for help.|他懇求幫助。\n\
plead|He pleaded with her to stay.|他懇求她留下。\n\
pleasant|It was pleasant to walk by the river.|在河邊散步很愉快。|She has a pleasant voice.|她的聲音很悅耳。\n\
please|She is hard to please.|她很難取悅。\n\
pleased|I am pleased with the result.|我對結果很滿意。\n\
pleasure|It is a pleasure to meet you.|很榮幸認識你。\n\
pledge|He pledged to help the poor.|他承諾幫助窮人。\n\
plentiful|Fish are plentiful in this lake.|這湖魚很多。\n\
plenty|Drink plenty of water in summer.|夏天要喝很多水。|Don't worry; we have plenty of time.|別擔心，我們時間很多。\n\
plot|The plot of the movie is hard to follow.|這部電影的情節很難懂。|They plotted to steal the diamond.|他們密謀偷鑽石。\n\
plow|The farmer plowed his field.|農夫犁田。\n\
plug|Plug the charger into the wall.|把充電器插上插座。\n\
plum|Plum blossoms bloom in winter.|梅花在冬天綻放。\n\
plumber|We need a plumber to fix the pipe.|我們需要水電工修水管。\n\
plunge|He plunged into the cold water.|他跳進冷水裡。\n\
plural|\"Children\" is the plural form of \"child.\"|children 是 child 的複數形。\n\
plus|Two plus three is five.|二加三等於五。\n\
pneumonia|He was in the hospital with pneumonia.|他因肺炎住院。\n\
pocket|He put his hands in his pockets.|他把手放進口袋。\n\
poem|She wrote a poem about spring.|她寫了一首關於春天的詩。\n\
poet|Li Bai was a great poet.|李白是偉大的詩人。\n\
poetic|The film is told in poetic language.|這電影以詩意的語言敘述。\n\
poetry|She enjoys reading modern poetry.|她喜歡讀現代詩。\n\
point|There is no point in arguing.|爭論沒有意義。|He pointed at the map.|他指著地圖。\n\
poison|The snake's poison can kill.|這蛇的毒液會致命。\n\
poisonous|Some mushrooms are poisonous.|有些蘑菇有毒。\n\
poke|He poked me in the ribs.|他戳我的肋骨。\n\
polar|Polar bears are in danger.|北極熊處於危險中。\n\
pole|Polar bears live near the North Pole.|北極熊住在北極附近。\n\
police|The police caught the thief.|警察抓到小偷。\n\
policeman|A policeman helped the lost child.|警察幫助迷路的孩子。\n\
policy|The government changed its policy on immigration.|政府改變了移民政策。|Honesty is the best policy.|誠實為上策。\n\
polish|He polished his shoes.|他擦亮鞋子。\n\
polite|It is polite to say thank you.|說謝謝是有禮貌的。\n\
politely|She politely refused the offer.|她婉拒了提議。\n\
politeness|He agreed out of politeness.|他出於禮貌答應。\n\
political|The two countries have political differences.|兩國有政治上的分歧。\n\
politically|He is politically active.|他積極參與政治。\n\
politician|The politician broke his promise.|那政治人物違背承諾。\n\
politics|She is interested in politics.|她對政治有興趣。\n\
poll|The poll shows he is popular.|民調顯示他很受歡迎。\n\
pollutant|Factories release pollutants into the air.|工廠把汙染物排入空氣。\n\
pollute|The river has been polluted by factory waste.|這條河被工廠廢棄物污染。|Old cars pollute the air.|老車會污染空氣。\n\
pollution|Air pollution is a serious problem in big cities.|空氣污染在大城市是嚴重的問題。|Noise pollution can affect our sleep.|噪音污染會影響睡眠。\n\
pond|There are ducks on the pond.|池塘上有鴨子。\n\
ponder|She pondered over the question.|她思索那問題。\n\
pony|She tied her hair in a pony tail.|她綁馬尾。\n\
pool|The hotel has a swimming pool.|那家飯店有游泳池。\n\
poor|He is poor at spelling.|他拼字很差。|The soil is poor in minerals.|這土壤缺乏礦物質。\n\
poorly|The team performed poorly.|這隊表現不佳。\n\
pop|An idea popped into my mind.|我突然想到一個點子。\n\
popcorn|We ate popcorn during the movie.|我們看電影時吃爆米花。\n\
popular|The singer is popular with young people.|這位歌手很受年輕人歡迎。|It is popular to eat hot pot in winter.|冬天吃火鍋很流行。\n\
popularity|The game is gaining popularity among teenagers.|這款遊戲在青少年間越來越受歡迎。|The popularity of electric cars is increasing.|電動車越來越普及。\n\
popularize|The film popularized the sport.|這部電影讓這運動流行起來。\n\
popularly|Taipei 101 is popularly known as 101.|臺北 101 大樓俗稱 101。\n\
populate|The area is densely populated.|這地區人口稠密。\n\
population|The city has a population of two million.|這座城市有兩百萬人口。|The population is growing rapidly.|人口迅速成長。\n\
porcelain|This porcelain vase is from the Ming Dynasty.|這只瓷花瓶是明代的。\n\
porch|Grandpa sat on the porch.|爺爺坐在門廊上。\n\
pork|Muslims do not eat pork.|穆斯林不吃豬肉。\n\
port|Kaohsiung is a major port city.|高雄是重要的港口城市。\n\
portable|He bought a portable speaker.|他買了可攜式喇叭。\n\
porter|The porter carried our bags.|行李員幫我們提行李。\n\
portfolio|Bring your portfolio to the interview.|面試請帶作品集。\n\
portion|He ate a small portion of rice.|他吃了一小份飯。\n\
portrait|The Mona Lisa is a famous portrait.|《蒙娜麗莎》是有名的肖像畫。\n\
portray|The movie portrays him as a hero.|電影把他描繪成英雄。|The artist portrays daily life in the village.|這位藝術家描繪村莊的日常生活。\n\
pose|Plastic poses a threat to sea animals.|塑膠對海洋動物構成威脅。\n\
position|She is in a difficult position.|她處境為難。|He applied for the position of manager.|他應徵經理的職位。\n\
positive|Stay positive about life.|對生活保持正面。|He gave me a positive answer.|他給我肯定的答覆。\n\
positively|Try to think positively.|試著正向思考。\n\
possess|He possesses great artistic talent.|他擁有極高的藝術天分。|She is possessed of a strong will.|她擁有堅強的意志。\n\
possession|He lost all his possessions in the fire.|他在火災中失去所有財產。|She came into possession of an old map.|她得到了一張舊地圖。\n\
possibility|There is a possibility of rain tonight.|今晚可能會下雨。|Is there any possibility that he will win?|他有可能贏嗎？\n\
possible|Is it possible to finish it today?|今天有可能完成嗎？|Please come as soon as possible.|請盡快來。\n\
possibly|I can't possibly eat any more.|我實在吃不下了。\n\
post|She posted the photo on Facebook.|她把照片貼在臉書上。|I'll keep you posted.|我會隨時告訴你最新情況。\n\
post-war|The economy grew in the post-war period.|戰後經濟成長。\n\
postage|How much is the postage for this letter?|這封信郵資多少？\n\
postal|What is your postal code?|你的郵遞區號是什麼？\n\
postcard|She sent me a postcard from Paris.|她從巴黎寄明信片給我。\n\
poster|They put up posters for the concert.|他們張貼演唱會海報。\n\
postman|The postman came early today.|郵差今天早來。\n\
postpone|The game was postponed until Sunday.|比賽延到星期天。\n\
postponement|Rain led to the postponement of the game.|雨導致比賽延期。\n\
posture|Good posture prevents back pain.|好姿勢預防背痛。\n\
postwar|Life was hard in postwar Japan.|戰後日本生活艱苦。\n\
pot|New York is called a melting pot.|紐約被稱為民族大熔爐。\n\
potato|The issue is a political hot potato.|這議題是政治上的燙手山芋。\n\
potent|It is a potent drug.|這是強效藥物。\n\
potential|She has the potential to become a great singer.|她有潛力成為優秀的歌手。|Everyone should have a chance to reach their full potential.|每個人都該有機會充分發揮潛力。\n\
potentially|It is a potentially dangerous situation.|這是有潛在危險的情況。\n\
pottery|Yingge is famous for its pottery.|鶯歌以陶器聞名。\n\
pouch|The baby kangaroo stays in its mother's pouch.|小袋鼠待在媽媽的育兒袋裡。\n\
poultry|The farm raises poultry.|這農場飼養家禽。\n\
pound|He lost ten pounds.|他瘦了十磅。\n\
pour|She poured me a cup of tea.|她倒了一杯茶給我。\n\
poverty|Many children in the area live in poverty.|那個地區許多孩子生活貧困。|Education can help people escape poverty.|教育能幫助人們脫離貧窮。\n\
powder|Add a spoonful of baking powder.|加一匙泡打粉。\n\
power|The new president came to power.|新總統上任掌權。\n\
powerful|The computer is small but powerful.|這臺電腦小但功能強大。\n\
practical|The book gives practical advice on saving money.|這本書提供實用的省錢建議。|It's not practical to walk there in this heat.|這麼熱走路去不切實際。\n\
practically|It's practically impossible to park here.|這裡幾乎不可能停車。\n\
practice|You should practice speaking English every day.|你應該每天練習說英文。|He put the idea into practice.|他把想法付諸實行。\n\
practitioner|She is a medical practitioner.|她是執業醫生。\n\
praise|The teacher praised him for his hard work.|老師稱讚他努力。|The film won high praise from critics.|這部電影獲得影評高度讚賞。\n\
praiseworthy|Her effort was praiseworthy.|她的努力值得讚揚。\n\
pray|They prayed for peace.|他們祈求和平。|She prays to God every night.|她每晚向神禱告。\n\
prayer|She said a prayer for him.|她為他祈禱。\n\
preach|Practice what you preach.|以身作則。\n\
preacher|The preacher spoke for an hour.|傳道士講了一小時。\n\
precaution|Take precautions against the typhoon.|採取防颱措施。\n\
precautionary|They took precautionary measures.|他們採取預防措施。\n\
precede|A short film preceded the main movie.|正片前放映了一部短片。\n\
precedence|Safety takes precedence over speed.|安全優先於速度。\n\
precedent|The case set a precedent.|這案子立下先例。\n\
precious|Time is precious, so don't waste it.|時間很寶貴，不要浪費。|The ring is precious to my mother.|這只戒指對我媽媽很珍貴。\n\
precise|Please give me precise directions.|請給我精確的指示。\n\
precisely|That is precisely what I mean.|那正是我的意思。\n\
precision|He cut the wood with precision.|他精準地切割木頭。\n\
precondition|Trust is a precondition for friendship.|信任是友誼的先決條件。\n\
predator|Snakes are natural predators of mice.|蛇是老鼠的天敵。|Zebras live in groups to avoid predators.|斑馬群居以躲避掠食者。\n\
predecessor|The new phone is faster than its predecessor.|新手機比前一代快。\n\
predicament|He is in a difficult predicament.|他處境艱難。\n\
predict|No one can predict the future.|沒有人能預測未來。|Experts predict that prices will rise.|專家預測價格會上漲。\n\
predictable|The ending was predictable.|結局可以預料。\n\
prediction|His prediction came true.|他的預測成真了。\n\
preface|She wrote the preface to the book.|她寫這本書的序。\n\
prefer|I prefer tea to coffee.|我喜歡茶勝過咖啡。|She prefers to stay at home.|她比較喜歡待在家。\n\
preferable|Walking is preferable to driving.|走路比開車好。\n\
preferably|Eat fruit, preferably fresh.|吃水果，最好是新鮮的。\n\
preference|I have a preference for spicy food.|我偏愛辣的食物。|Seats are given in order of preference.|座位依喜好順序分配。\n\
pregnancy|Avoid alcohol during pregnancy.|懷孕期間避免喝酒。\n\
pregnant|She is five months pregnant.|她懷孕五個月。\n\
prehistoric|They found prehistoric tools.|他們發現史前工具。\n\
prejudice|He has a prejudice against foreigners.|他對外國人有偏見。|We must fight racial prejudice.|我們必須對抗種族偏見。\n\
preliminary|The preliminary results are good.|初步結果良好。\n\
premature|It is premature to celebrate now.|現在慶祝還太早。\n\
premier|The premier will visit the area.|行政院長將視察該地區。\n\
premiere|The film had its premiere in Taipei.|這部電影在臺北首映。\n\
premise|The theory is based on a false premise.|這理論基於錯誤前提。\n\
premium|Organic food sells at a premium.|有機食品售價較高。\n\
preoccupation|His preoccupation with work worries me.|他一心工作讓我擔心。\n\
preoccupy|She is preoccupied with her exams.|她滿腦子都是考試。\n\
preparation|She bought some food in preparation for the typhoon.|她買了些食物為颱風做準備。|Good preparation is the key to a good speech.|充分準備是好演講的關鍵。\n\
prepare|She is preparing for the exam.|她正在準備考試。|He prepared dinner for us.|他為我們準備晚餐。\n\
preparedness|Preparedness saves lives in an earthquake.|地震時有準備能救命。\n\
prescribe|The doctor prescribed some pills.|醫生開了一些藥。\n\
prescription|The doctor wrote me a prescription.|醫生開處方給我。\n\
presence|She didn't notice my presence in the room.|她沒注意到我在房間裡。|He felt nervous in the presence of his boss.|他在老闆面前覺得緊張。\n\
present|Everyone was present at the meeting.|大家都出席會議。|He presented her with flowers.|他送花給她。\n\
presentation|I gave a presentation in class.|我在課堂上做了報告。\n\
presently|She is presently living in Taipei.|她目前住在臺北。\n\
preservation|The preservation of old buildings is important.|保存老建築很重要。\n\
preserve|We must preserve our traditional culture.|我們必須保存傳統文化。|Salt is used to preserve food.|鹽被用來保存食物。\n\
preside|She presided over the meeting.|她主持會議。\n\
presidency|He ran for the presidency in 2020.|他在 2020 年競選總統。\n\
president|He was elected president of the club.|他被選為社團會長。\n\
presidential|The presidential election is in January.|總統大選在一月。\n\
press|She pressed the button for help.|她按鈕求助。|The minister spoke to the press.|部長對媒體說話。\n\
pressure|She is under a lot of pressure at work.|她工作壓力很大。|Parents shouldn't put too much pressure on their kids.|父母不該給孩子太多壓力。\n\
prestige|The job has great prestige.|這工作很有聲望。\n\
prestigious|She attends a prestigious university.|她就讀名校。\n\
presumably|He is presumably at home.|他大概在家。\n\
presume|I presume that you are tired.|我想你累了。\n\
presumption|There is a presumption of innocence.|採無罪推定。\n\
pretend|He pretended to be asleep.|他假裝睡著了。\n\
pretty|The test was pretty easy.|這考試滿簡單的。\n\
prevail|Justice will prevail in the end.|正義終將獲勝。\n\
prevalent|The disease is prevalent in hot countries.|這疾病在炎熱國家很普遍。\n\
prevent|Wearing a helmet can prevent serious injuries.|戴安全帽可以防止重傷。|The heavy rain prevented us from going out.|大雨使我們無法出門。\n\
prevention|Prevention is better than cure.|預防勝於治療。|The prevention of accidents is our main goal.|預防意外是我們的主要目標。\n\
preventive|Preventive measures were taken against the flu.|已採取預防流感的措施。\n\
preview|We saw a preview of the film.|我們看了電影的試映。\n\
previous|She has no previous experience in teaching.|她沒有教學經驗。|We met on the previous day.|我們前一天見過面。\n\
previously|It is bigger than previously thought.|它比先前認為的大。\n\
prey|Lions prey on zebras.|獅子獵食斑馬。\n\
price|The price of eggs has gone up.|蛋價上漲了。|I got it at a low price.|我以低價買到。\n\
priceless|The painting is priceless.|這幅畫是無價之寶。\n\
prickly|The cactus is prickly.|仙人掌多刺。\n\
pride|She takes pride in her work.|她以自己的工作為傲。|He is too full of pride to say sorry.|他自尊心太強不肯道歉。\n\
priest|The priest blessed the couple.|神父為新人祝福。\n\
primal|Hunger is a primal instinct.|飢餓是原始本能。\n\
primarily|The room is primarily used for meetings.|這房間主要用來開會。\n\
primary|Our primary concern is safety.|我們最關心的是安全。\n\
prime|He is in the prime of his life.|他正值壯年。\n\
primitive|They used primitive tools.|他們使用原始工具。\n\
prince|She is still waiting for her Prince Charming.|她還在等她的白馬王子。\n\
princess|The princess married a farmer.|公主嫁給了農夫。\n\
principal|The principal gave a speech.|校長發表演說。\n\
principally|He is known principally as a poet.|他主要以詩人聞名。\n\
principle|It is against my principles.|這違反我的原則。\n\
print|Please print out the document.|請把文件印出來。\n\
printer|The printer is out of paper.|印表機沒紙了。\n\
prior|Please arrive an hour prior to departure.|請在出發前一小時抵達。|No prior experience is required.|不需要先前的經驗。\n\
priority|Safety is our top priority.|安全是我們的首要考量。\n\
prison|He was sent to prison for robbery.|他因搶劫入獄。|She spent ten years in prison.|她坐了十年牢。\n\
prisoner|The prisoners tried to escape.|囚犯們試圖逃跑。\n\
privacy|Please respect my privacy.|請尊重我的隱私。\n\
private|This is a private conversation.|這是私人談話。\n\
privately|Can we speak privately?|我們可以私下談嗎？\n\
privatize|The government privatized the railways.|政府將鐵路民營化。\n\
privilege|It was a privilege to work with you.|和你共事是我的榮幸。|Education should not be a privilege of the rich.|教育不該是有錢人的特權。\n\
prize|She won first prize in the contest.|她在比賽中得到第一名。|He was awarded a prize for his painting.|他的畫得獎。\n\
probability|There is a high probability of rain.|下雨機率很高。\n\
probable|Rain is probable tomorrow.|明天可能會下雨。\n\
probably|It will probably rain tomorrow.|明天大概會下雨。\n\
probe|Police are probing the case.|警方正在調查此案。\n\
problem|He has a problem with his computer.|他的電腦有問題。|The problem of waste is serious.|垃圾問題很嚴重。\n\
procedure|What is the procedure for getting a visa?|辦簽證的程序是什麼？|Please follow the safety procedures.|請遵守安全程序。\n\
proceed|Let's proceed with the meeting.|我們繼續開會吧。\n\
proceeding|She started legal proceedings.|她開始提告。\n\
process|The city is in the process of building a new subway line.|這座城市正在興建新的捷運路線。|It takes the body several hours to process a heavy meal.|身體要花好幾個小時消化一頓大餐。\n\
processing|He works in food processing.|他從事食品加工。\n\
procession|The funeral procession moved slowly.|送葬隊伍緩緩前進。\n\
processor|Chop the nuts in a food processor.|用食物處理機把堅果打碎。\n\
proclaim|They proclaimed him king.|他們宣布他為王。\n\
proclamation|The king issued a proclamation.|國王發布公告。\n\
prodigy|Mozart was a child prodigy.|莫札特是神童。\n\
produce|The factory produces cars.|這工廠生產汽車。\n\
producer|Brazil is a leading producer of coffee.|巴西是主要的咖啡生產國。\n\
product|The store sells dairy products such as milk and cheese.|這家店賣牛奶、起司等乳製品。|His success is a product of years of hard work.|他的成功是多年努力的成果。\n\
production|Production of cars has increased.|汽車產量增加了。\n\
productive|I had a productive day at work.|我今天工作很有成果。|Short breaks make workers more productive.|短暫休息讓員工更有生產力。\n\
productivity|Good rest increases productivity.|充分休息提高生產力。\n\
profession|She chose teaching as her profession.|她選擇教書為業。\n\
professional|You need professional advice.|你需要專業的建議。\n\
professionally|She plays tennis professionally.|她是職業網球選手。\n\
professor|She is a professor of history.|她是歷史系教授。\n\
proficiency|She took an English proficiency test.|她參加英文檢定。\n\
proficient|She is proficient in English.|她精通英文。\n\
profile|He keeps a low profile.|他保持低調。\n\
profit|The shop made a profit of one million dollars.|這家店賺了一百萬元的利潤。|All profits from the sale will go to charity.|銷售所得將全數捐給慈善機構。\n\
profitable|The business became profitable after two years.|這個事業兩年後開始賺錢。|It is more profitable to sell online.|在網路上賣比較賺錢。\n\
profound|The book had a profound effect on me.|這本書深深影響我。\n\
program|It is my favorite TV program.|這是我最愛的電視節目。\n\
programmer|She is a computer programmer.|她是程式設計師。\n\
progress|She is making progress in English.|她的英文正在進步。|The game is still in progress.|比賽仍在進行。\n\
progressive|He holds progressive views.|他持進步觀點。\n\
progressively|His health got progressively worse.|他的健康越來越糟。\n\
prohibit|Smoking is prohibited here.|這裡禁止吸菸。\n\
prohibition|There is a prohibition on smoking.|有吸菸禁令。\n\
project|We are working on a science project.|我們正在做科學專題。|The project will be completed in May.|這個計畫將在五月完成。\n\
projection|Sales projections look good.|銷售預測看好。\n\
projector|The projector is broken.|投影機壞了。\n\
prolong|The drug may prolong his life.|這藥可能延長他的生命。\n\
prom|She wore a red dress to the prom.|她穿紅洋裝參加畢業舞會。\n\
prominence|She came to prominence as a singer.|她以歌手身分成名。\n\
prominent|He is a prominent scientist.|他是傑出的科學家。\n\
prominently|The sign was prominently displayed.|告示放在顯眼處。\n\
promise|He promised to call me every day.|他答應每天打給我。|She always keeps her promises.|她總是遵守承諾。\n\
promising|She is a promising young writer.|她是有前途的年輕作家。\n\
promote|She was promoted to manager after only two years.|她才兩年就升為經理。|The campaign promotes healthy eating among children.|這項活動推廣兒童健康飲食。\n\
promotion|She got a promotion to sales manager.|她升職為業務經理。|The store is having a special promotion.|這家店正在做特別促銷。\n\
promotional|The company made a promotional video.|公司拍了宣傳影片。\n\
prompt|The accident prompted the city to fix the road.|那場意外促使市府修路。|Thank you for your prompt reply.|謝謝你迅速的回覆。\n\
prone|He is prone to colds.|他容易感冒。\n\
pronounce|How do you pronounce this word?|這個字怎麼唸？\n\
pronunciation|Her pronunciation is very clear.|她的發音很清楚。\n\
proof|Do you have any proof of your age?|你有任何年齡證明嗎？|There is no proof that he did it.|沒有證據證明是他做的。\n\
propaganda|The poster was war propaganda.|那海報是戰爭宣傳。\n\
propel|The boat is propelled by a motor.|這船由馬達推動。\n\
proper|Use the proper tool for the job.|用適當的工具做事。|It is not proper to shout here.|在這裡大叫不得體。\n\
properly|The machine is not working properly.|這機器運作不正常。\n\
property|This building is private property.|這棟建築是私人財產。\n\
prophet|He was called a prophet of doom.|他被稱為唱衰的人。\n\
proportion|A large proportion of students work part-time.|很大比例的學生打工。\n\
proposal|The boss turned down my proposal for a longer break.|老闆拒絕了我延長休息時間的提案。|She accepted his marriage proposal.|她接受了他的求婚。\n\
propose|He proposed that we take a break.|他提議休息一下。|He proposed to his girlfriend last night.|他昨晚向女友求婚。\n\
proposition|It is an attractive proposition.|這是吸引人的提議。\n\
prose|He writes beautiful prose.|他寫的散文很美。\n\
prosecute|He was prosecuted for theft.|他因偷竊被起訴。\n\
prosecution|He faces prosecution for theft.|他面臨偷竊起訴。\n\
prosecutor|The prosecutor asked for a long sentence.|檢察官求處重刑。\n\
prospect|There is little prospect of success.|成功的希望不大。\n\
prospective|She met prospective buyers.|她會見可能的買家。\n\
prosper|The town prospered from tourism.|這小鎮因觀光而繁榮。\n\
prosperity|The country enjoyed peace and prosperity.|這國家享有和平與繁榮。\n\
prosperous|It is a prosperous city.|這是繁榮的城市。\n\
protect|A helmet protects your head from injury.|安全帽保護你的頭不受傷。|This cream protects your skin against the sun.|這種乳液保護皮膚不被曬傷。\n\
protection|Sunglasses provide protection against strong sunlight.|太陽眼鏡能防護強烈的陽光。|The panda is under legal protection.|貓熊受到法律保護。\n\
protective|Wear protective clothing.|穿防護衣。\n\
protein|Eggs are rich in protein.|蛋富含蛋白質。\n\
protest|Students protested against the new rule.|學生抗議新規定。|Thousands joined the protest in the city center.|數千人參加市中心的抗議。\n\
prototype|They built a prototype of the car.|他們做出那輛車的原型。\n\
proud|I'm proud of you.|我以你為榮。|She was proud to be chosen.|她以獲選為榮。\n\
proudly|He proudly showed us his car.|他驕傲地給我們看他的車。\n\
prove|The rumor proved to be true.|謠言證實是真的。|He proved that he could do the job.|他證明自己能勝任。\n\
proverb|As the proverb goes, time is money.|如諺語所說，時間就是金錢。\n\
provide|The school provides students with free lunch.|學校提供學生免費午餐。|We provide food for the homeless.|我們提供食物給遊民。\n\
provider|He is an Internet service provider.|他是網路服務業者。\n\
province|Quebec is a province of Canada.|魁北克是加拿大的一省。\n\
provincial|He works for the provincial government.|他在省政府工作。\n\
provision|The law makes provision for the elderly.|法律為老人提供保障。\n\
provisional|I have a provisional license.|我有臨時駕照。\n\
provocative|She asked a provocative question.|她問了挑釁的問題。\n\
provoke|His remark provoked her into shouting.|他的話激得她大吼。|The new law provoked strong protests.|新法引發強烈抗議。\n\
prudent|It is prudent to save money.|存錢是明智的。\n\
psychiatrist|He is seeing a psychiatrist.|他在看精神科醫生。\n\
psychiatry|She specializes in child psychiatry.|她專攻兒童精神醫學。\n\
psychic|She claims to have psychic powers.|她自稱有超能力。\n\
psychological|Stress can cause psychological problems.|壓力可能造成心理問題。\n\
psychologically|The loss affected him psychologically.|這失落影響他的心理。\n\
psychologist|He consulted a psychologist.|他諮詢心理學家。\n\
psychology|She majors in psychology.|她主修心理學。\n\
psychotherapy|He is undergoing psychotherapy.|他正在接受心理治療。\n\
pub|They had a drink at the pub.|他們在酒吧喝一杯。\n\
public|He is afraid of speaking in public.|他害怕公開說話。|The garden is open to the public.|花園對外開放。\n\
publication|The book is ready for publication.|這本書準備出版了。\n\
publicity|The film got a lot of publicity.|這部電影獲得大量宣傳。\n\
publicize|The event was widely publicized.|這活動被廣為宣傳。\n\
publicly|He publicly apologized.|他公開道歉。\n\
publish|Her first novel was published in 2010.|她的第一本小說在二〇一〇年出版。|The study was published in a famous journal.|這項研究發表在知名期刊。\n\
publisher|She works for a book publisher.|她在出版社工作。\n\
pudding|I had pudding for dessert.|我甜點吃布丁。\n\
puff|He took a puff on his cigar.|他抽了一口雪茄。\n\
puffy|Her eyes were puffy from crying.|她哭得眼睛浮腫。\n\
pull|He pulled the door open.|他把門拉開。|The car pulled over.|車子靠邊停。\n\
pulse|The nurse took my pulse.|護理師幫我量脈搏。\n\
pump|He pumped air into the tire.|他幫輪胎打氣。\n\
pumpkin|Children carve pumpkins on Halloween.|孩子們在萬聖節刻南瓜。\n\
punch|He punched the man in the face.|他一拳打在那人臉上。\n\
punctual|He is always punctual for work.|他上班總是準時。\n\
punctually|Please arrive punctually at nine.|請九點準時到。\n\
punctuation|Check your spelling and punctuation.|檢查拼字和標點。\n\
pungent|Garlic has a pungent smell.|大蒜有刺鼻氣味。\n\
punish|He was punished for cheating.|他因作弊受罰。|Parents should not punish children by hitting them.|父母不該用打的處罰孩子。\n\
punishment|The punishment was too severe.|這懲罰太嚴厲。\n\
pupil|The school has five hundred pupils.|這所學校有五百名學生。\n\
puppet|The children enjoyed the puppet show.|孩子們很喜歡木偶戲。\n\
puppy|It was just puppy love.|那只是青澀的初戀。\n\
purchase|You can purchase tickets online.|你可以在網路上購票。|She made several purchases at the mall.|她在購物中心買了幾樣東西。\n\
pure|The ring is made of pure gold.|這戒指是純金做的。\n\
purely|We met purely by chance.|我們純粹是偶然相遇。\n\
purify|Plants help purify the air.|植物幫助淨化空氣。\n\
purity|White is a symbol of purity.|白色是純潔的象徵。\n\
purple|Purple was once the color of kings.|紫色曾是國王的顏色。\n\
purpose|The purpose of the meeting is to share ideas.|會議的目的是分享想法。|He broke the window on purpose.|他故意打破窗戶。\n\
purposeful|He walked with purposeful steps.|他步伐堅定。\n\
purposely|He purposely avoided me.|他故意避開我。\n\
purse|My mother holds the purse strings.|我媽媽掌管家裡的錢。\n\
pursue|She went abroad to pursue her dream.|她出國追求夢想。\n\
pursuit|He moved to the city in pursuit of success.|他搬到城市追求成功。\n\
push|He pushed me into the pool.|他把我推進泳池。|Don't push yourself too hard.|別把自己逼太緊。\n\
put|She put off the meeting.|她延後會議。|I can't put up with the noise.|我無法忍受噪音。\n\
puzzle|I was puzzled by her question.|她的問題讓我困惑。|He likes doing crossword puzzles.|他喜歡玩填字遊戲。\n\
pyramid|The pyramids attract millions of tourists.|金字塔吸引數百萬遊客。\n\
quaint|We stayed in a quaint village.|我們住在古樸的村莊。\n\
quake|The quake killed over 2,000 people.|這場地震奪走超過兩千條人命。\n\
qualification|She has the right qualifications for the job.|她有適合這工作的資格。\n\
qualify|She qualified as a lawyer last year.|她去年取得律師資格。|Our team qualified for the final.|我們隊取得決賽資格。\n\
quality|Good sleep improves the quality of life.|好的睡眠能改善生活品質。|The shoes are of high quality.|這雙鞋品質很好。\n\
quantity|The factory produces shoes in large quantities.|這家工廠大量生產鞋子。|Quality is more important than quantity.|質比量重要。\n\
quarrel|They quarreled about money.|他們為錢爭吵。\n\
quarter|It's a quarter past six.|現在六點十五分。\n\
queen|The queen waved to the crowd.|女王向群眾揮手。\n\
queer|I had a queer feeling about the place.|我對那地方有種奇怪的感覺。\n\
quench|Water is best to quench your thirst.|水最能解渴。\n\
quest|They went on a quest for gold.|他們去尋找黃金。\n\
question|He answered my question about the test.|他回答我關於考試的問題。|A new house is out of the question.|買新房子不可能。\n\
questionnaire|Please fill out this questionnaire.|請填寫這份問卷。\n\
queue|We queued for two hours.|我們排隊兩小時。\n\
quick|He is quick to learn.|他學得快。|She gave a quick answer.|她很快回答。\n\
quicken|He quickened his pace.|他加快腳步。\n\
quickly|The news spread quickly.|消息很快傳開。\n\
quiet|Please be quiet in the library.|在圖書館請安靜。\n\
quietly|Please speak quietly.|請小聲說話。\n\
quilt|Grandma made a quilt from old clothes.|奶奶用舊衣服做了拼布被。\n\
quit|He quit smoking last year.|他去年戒菸了。\n\
quite|The movie is quite good.|這電影滿好的。\n\
quiver|Her voice quivered with fear.|她的聲音因恐懼而顫抖。\n\
quiz|We had a pop quiz today.|我們今天有隨堂抽考。\n\
quota|We met our sales quota.|我們達到銷售配額。\n\
quotation|The essay begins with a quotation.|這篇文章以引文開頭。\n\
quote|She quoted a line from the poem.|她引用了那首詩的一句。|He is often quoted as saying that time is money.|大家常引用他說的「時間就是金錢」。\n\
rabbit|The rabbit ran into its hole.|兔子跑進洞裡。\n\
race|He won the race.|他贏得賽跑。|They are in a race against time.|他們在和時間賽跑。\n\
racial|They fight against racial discrimination.|他們對抗種族歧視。\n\
racism|We must fight against racism.|我們必須對抗種族歧視。\n\
racist|He was fired for a racist remark.|他因種族歧視言論被開除。\n\
rack|I racked my brains for an answer.|我絞盡腦汁想答案。\n\
radar|The plane disappeared from the radar.|飛機從雷達上消失。\n\
radiant|The bride had a radiant smile.|新娘笑容燦爛。\n\
radiate|She radiates confidence.|她散發自信。\n\
radiation|Radiation can cause cancer.|輻射可能致癌。\n\
radical|They demanded radical change.|他們要求徹底改變。\n\
radically|The two ideas are radically different.|這兩個想法截然不同。\n\
radio|I heard the news on the radio.|我從廣播聽到消息。\n\
radioactive|Radioactive waste is dangerous.|放射性廢料很危險。\n\
radish|We eat radish cake during New Year.|我們過年吃蘿蔔糕。\n\
radius|There are no shops within a radius of 5 km.|方圓五公里內沒有商店。\n\
raft|They crossed the river on a raft.|他們搭木筏過河。\n\
rag|The old man was dressed in rags.|那老人衣衫襤褸。\n\
rage|He flew into a rage.|他勃然大怒。\n\
ragged|The boy wore ragged clothes.|那男孩穿著破爛的衣服。\n\
raid|Police raided the building.|警方突襲那棟建築。\n\
rail|We traveled across Europe by rail.|我們搭火車環遊歐洲。\n\
railroad|The railroad was built in 1908.|這條鐵路建於 1908 年。\n\
railway|He works for the railway company.|他在鐵路公司工作。\n\
rain|It rained heavily last night.|昨晚下大雨。\n\
rainbow|A rainbow appeared after the rain.|雨後出現了彩虹。\n\
raincoat|Put on your raincoat; it's pouring.|穿上雨衣，外面下大雨。\n\
rainfall|The area has little rainfall.|這地區雨量很少。\n\
rainforest|The Amazon rainforest is home to many species.|亞馬遜雨林是許多物種的家。\n\
rainwater|They collect rainwater for the garden.|他們收集雨水澆花園。\n\
rainy|Save some money for a rainy day.|存點錢以備不時之需。\n\
raise|She raised three children alone.|她獨自養大三個孩子。|They raised money for the school.|他們為學校募款。\n\
raisin|Raisins are dried grapes.|葡萄乾是曬乾的葡萄。\n\
rally|Thousands attended the rally.|數千人參加集會。\n\
ranch|He grew up on a cattle ranch.|他在牧牛場長大。\n\
rancher|The rancher owns two hundred cows.|這牧場主人有兩百頭牛。\n\
random|The winners were chosen at random.|得獎者是隨機選出的。\n\
randomly|The winners were randomly selected.|得獎者隨機選出。\n\
range|Prices range from 100 to 500 dollars.|價格從一百到五百元不等。|The store sells a wide range of toys.|這家店賣各式各樣的玩具。\n\
ranger|The park ranger showed us the way.|公園管理員為我們指路。\n\
rank|The team ranks first in the country.|這支隊伍全國排名第一。|The city is ranked among the safest in the world.|這座城市名列世界最安全的城市。\n\
ransom|The family paid the ransom.|家屬付了贖金。\n\
rap|He took the rap for his brother.|他替弟弟背黑鍋。\n\
rapid|The city has seen rapid growth.|這城市成長快速。\n\
rapidly|The city is growing rapidly.|這城市快速成長。\n\
rare|It is rare to see snow here.|在這裡很少看到雪。|The museum has many rare books.|博物館有許多珍本書。\n\
rarely|He rarely eats meat.|他很少吃肉。\n\
rarity|Snow is a rarity in Taiwan.|雪在臺灣很罕見。\n\
rash|It was a rash decision.|那是輕率的決定。\n\
rat|He moved to the country to escape the rat race.|他搬到鄉下逃離激烈競爭。\n\
rate|The rate of unemployment is rising.|失業率正在上升。|At any rate, we arrived on time.|無論如何，我們準時到了。\n\
rather|I would rather stay home than go out.|我寧願待在家也不要出門。|I drink tea rather than coffee.|我喝茶而不喝咖啡。\n\
ratify|They ratified the treaty.|他們批准條約。\n\
ratio|The ratio of boys to girls is 2 to 1.|男女比例是二比一。\n\
rational|Try to make a rational decision.|試著做理性的決定。\n\
rattle|The windows rattled in the wind.|窗戶在風中嘎嘎作響。\n\
raw|Some people eat raw fish.|有些人吃生魚。\n\
ray|There is still a ray of hope.|還有一線希望。\n\
razor|He bought an electric razor.|他買了電動刮鬍刀。\n\
reach|He reached for the salt.|他伸手拿鹽。|We reached the top at noon.|我們中午抵達山頂。\n\
react|How did your parents react to your decision?|你爸媽對你的決定有什麼反應？|Drivers must react quickly in an emergency.|駕駛在緊急情況下必須快速反應。\n\
reaction|What was her reaction to the news?|她對這個消息有什麼反應？|Some people have an allergic reaction to peanuts.|有些人對花生有過敏反應。\n\
read|He read a story to the children.|他念故事給孩子聽。\n\
readable|The book is very readable.|這書很好讀。\n\
reader|She is an avid reader.|她很愛閱讀。\n\
readership|The magazine has a large readership.|這雜誌讀者很多。\n\
readily|Fresh fruit is readily available here.|這裡很容易買到新鮮水果。\n\
readiness|He packed in readiness for the trip.|他打包好準備旅行。\n\
ready|Are you ready for the test?|你準備好考試了嗎？|She is ready to leave.|她準備好要離開。\n\
real|The story is based on real life.|這故事取材自真實人生。\n\
realism|The film is praised for its realism.|這部電影以寫實受讚揚。\n\
realistic|Be realistic about what you can do.|對自己能做的事要務實。|Set a realistic goal for yourself.|為自己設定實際的目標。\n\
reality|In reality, the job is very hard.|實際上這份工作很難。|Her dream became a reality.|她的夢想成真。\n\
realization|The realization of his dream took years.|實現夢想花了他多年。\n\
realize|I realized that I was wrong.|我明白自己錯了。|She finally realized her dream.|她終於實現夢想。\n\
really|Do you really want to know?|你真的想知道嗎？\n\
realm|It is not beyond the realm of possibility.|這並非不可能。\n\
reap|You will reap the benefits later.|你之後會得到好處。\n\
rear|There is a garden at the rear of the house.|房子後面有花園。\n\
rearrange|She rearranged the furniture.|她重新擺放家具。\n\
reason|What's the reason for your visit?|你來訪的原因是什麼？|There is no reason to worry.|沒有理由擔心。\n\
reasonable|They sell good food at a reasonable price.|他們以合理的價格賣美食。\n\
reasonably|The shoes are reasonably priced.|這鞋子價格合理。\n\
reassemble|He took the clock apart and reassembled it.|他把時鐘拆開再裝回。\n\
reassurance|The child needs reassurance.|孩子需要安心感。\n\
reassure|She reassured me that all was fine.|她向我保證一切都好。\n\
rebel|Teenagers often rebel against their parents.|青少年常反抗父母。|The rebels attacked the army base.|叛軍攻擊了軍事基地。\n\
rebellion|The army put down the rebellion.|軍隊平定叛亂。\n\
rebellious|He was a rebellious teenager.|他曾是叛逆的青少年。\n\
reborn|I felt reborn after the trip.|旅行後我覺得重生。\n\
rebuild|It took years to rebuild the city.|重建這城市花了好幾年。\n\
recall|I can't recall where I put my keys.|我想不起鑰匙放哪裡。|She recalled seeing him at the station.|她想起在車站見過他。\n\
receipt|Keep the receipt.|收據要留著。\n\
receive|I received a letter from my cousin.|我收到表弟的來信。|He received treatment at the hospital.|他在醫院接受治療。\n\
receiver|He picked up the receiver and dialed.|他拿起話筒撥號。\n\
recent|Prices have risen in recent years.|近年物價上漲。\n\
recently|She has recently moved to Taipei.|她最近搬到臺北。\n\
reception|The band got a warm reception.|樂團受到熱烈歡迎。\n\
receptionist|The receptionist gave me the key.|接待員給我鑰匙。\n\
recession|The country is in a recession.|這個國家正處於經濟衰退。|Many shops closed during the recession.|不景氣期間許多商店關門。\n\
recharge|I need a vacation to recharge my batteries.|我需要度假充充電。\n\
rechargeable|The toy uses rechargeable batteries.|這玩具用充電電池。\n\
recipe|Can you give me the recipe for this cake?|可以給我這個蛋糕的食譜嗎？|Skipping sleep is a recipe for disaster.|不睡覺註定會出事。\n\
recipient|She was a recipient of the award.|她是這獎的得主。\n\
recite|She recited the poem from memory.|她背誦了那首詩。\n\
reckless|He was fined for reckless driving.|他因危險駕駛被罰。\n\
recklessly|He drove recklessly and hit a tree.|他魯莽駕駛撞上樹。\n\
reckon|I reckon it will rain.|我想會下雨。\n\
recognition|She received an award in recognition of her work.|她獲獎，以表彰她的工作。|The town has changed beyond recognition.|小鎮變得認不出來了。\n\
recognizable|The logo is instantly recognizable.|這標誌一眼就認得。\n\
recognize|I didn't recognize you with your new haircut.|你剪了新髮型，我認不出你來。|The temple is recognized as a national treasure.|這座廟被認定為國家寶藏。\n\
recollect|I don't recollect meeting him.|我不記得見過他。\n\
recollection|I have no recollection of that day.|我不記得那天了。\n\
recommend|My doctor recommended that I drink more water.|醫生建議我多喝水。|Can you recommend a good restaurant to me?|你可以推薦我一家好餐廳嗎？\n\
recommendation|I read it on her recommendation.|我因她的推薦讀了它。\n\
reconcile|She reconciled with her sister.|她和姊姊和好。\n\
reconstruct|They reconstructed the old temple.|他們重建了古廟。\n\
reconstruction|The reconstruction of the city took years.|城市重建花了多年。\n\
record|She broke the world record in swimming.|她打破游泳世界紀錄。|Keep a record of how much you spend.|記錄你花了多少錢。\n\
recorder|I used a recorder during the interview.|我在訪談中用錄音機。\n\
recover|He is recovering from a bad cold.|他重感冒正在康復。|The police recovered the stolen car.|警方找回失竊的車。\n\
recovery|She made a full recovery from the illness.|她病後完全康復。|We wish you a speedy recovery.|祝你早日康復。\n\
recreate|The film recreates life in the 1920s.|這部電影重現 1920 年代的生活。\n\
recreation|The park is a place for recreation.|公園是休閒的地方。\n\
recreational|The park offers recreational activities.|公園提供休閒活動。\n\
recruit|The company is recruiting new staff.|公司正在招募新員工。\n\
rectangle|Cut the paper into rectangles.|把紙剪成長方形。\n\
recur|The problem may recur.|這問題可能再發生。\n\
recurrent|Love is a recurrent theme in his books.|愛是他書中反覆出現的主題。\n\
recyclable|These bottles are recyclable.|這些瓶子可回收。\n\
recycle|Old newspapers can be recycled into boxes.|舊報紙可以回收做成紙箱。|We should recycle glass and cans.|我們應該回收玻璃和罐子。\n\
recycling|Put the cans in the recycling bin.|把罐子放進回收桶。\n\
red|He turned red when she smiled at him.|她對他笑時，他臉紅了。\n\
redeem|You can redeem the coupon online.|你可以線上兌換優惠券。\n\
redefine|The Internet has redefined shopping.|網路重新定義了購物。\n\
redesign|They redesigned the logo.|他們重新設計標誌。\n\
redirect|My call was redirected to another office.|我的電話被轉到另一間辦公室。\n\
rediscover|He rediscovered the joy of reading.|他重新找回閱讀的樂趣。\n\
redistribute|They want to redistribute wealth to the poor.|他們想把財富重新分配給窮人。\n\
reduce|We should reduce the amount of plastic we use.|我們應該減少塑膠的使用量。|The jacket was reduced from $2,000 to $1,200.|這件外套從兩千元降到一千二。\n\
reduction|There was a reduction in the price of oil.|油價下降了。|Noise reduction is important in hospitals.|在醫院降低噪音很重要。\n\
redundancy|The factory announced 200 redundancies.|工廠宣布裁員兩百人。\n\
redundant|Hundreds of workers were made redundant.|數百名員工遭裁員。\n\
reed|Reeds grow along the river.|河邊長著蘆葦。\n\
reef|The ship hit a reef.|船撞上礁石。\n\
reel|She is still reeling from the shock.|她仍震驚未平。\n\
reevaluate|We should reevaluate our goals.|我們該重新評估目標。\n\
refer|The word \"it\" refers to the book.|「it」這個字指的是那本書。|You may refer to your notes during the test.|考試時可以參考筆記。\n\
referee|The referee blew his whistle.|裁判吹哨。\n\
reference|The speaker made no reference to the accident.|講者沒有提到那場意外。|Keep this list for future reference.|留著這張清單以後參考。\n\
referendum|They held a referendum on the issue.|他們就此議題舉行公投。\n\
refine|He refined his writing skills.|他精進了寫作技巧。\n\
refinement|The design needs further refinement.|這設計需要進一步改良。\n\
reflect|The mountain is reflected in the lake.|山倒映在湖中。|Take some time to reflect on your mistakes.|花點時間反省你的錯誤。\n\
reflection|She saw her reflection in the mirror.|她在鏡中看見自己的倒影。\n\
reflective|Wear reflective clothing at night.|晚上穿反光衣物。\n\
reform|The country needs educational reform.|這國家需要教育改革。\n\
refrain|Please refrain from smoking.|請勿吸菸。\n\
refresh|A cold drink will refresh you.|冷飲會讓你提神。\n\
refreshing|The cold drink was refreshing.|冷飲讓人清爽。\n\
refreshment|Light refreshments will be served.|將供應輕食茶點。\n\
refrigerate|Refrigerate the milk after opening.|牛奶開封後要冷藏。\n\
refrigerator|Keep the milk in the refrigerator.|牛奶要放冰箱。\n\
refuge|They took refuge in a cave.|他們在洞穴避難。\n\
refugee|The refugees fled from the war.|難民逃離戰爭。\n\
refund|I asked for a refund.|我要求退款。\n\
refusal|His refusal surprised everyone.|他的拒絕讓大家驚訝。\n\
refuse|He refused to answer my question.|他拒絕回答我的問題。|She refused our offer of help.|她拒絕我們的幫忙。\n\
refute|He refuted the argument.|他駁斥那論點。\n\
regain|She regained consciousness.|她恢復意識。\n\
regard|He is regarded as the best player on the team.|他被視為隊上最好的球員。|She called me with regard to the meeting.|她為了會議的事打給我。\n\
regarding|I wrote to him regarding the plan.|我寫信給他談那計畫。\n\
regardless|Everyone is welcome regardless of age.|不論年齡，人人都歡迎。|It was raining, but they went out regardless.|下著雨，但他們仍然出門。\n\
regenerate|A starfish can regenerate a lost arm.|海星能再生失去的腕足。\n\
regeneration|The city needs urban regeneration.|這城市需要都市更新。\n\
regime|The military regime fell.|軍事政權垮臺。\n\
region|Rice is grown in this region.|這個地區種植稻米。|The cost is in the region of 5,000 dollars.|費用約五千元。\n\
regional|He speaks with a regional accent.|他說話帶地方口音。\n\
register|I registered for a cooking class.|我報名了烹飪課。\n\
registration|Registration begins on Monday.|星期一開始註冊。\n\
regret|I regret not studying harder.|我後悔沒有更用功。\n\
regretful|He felt regretful about his words.|他對自己說的話感到後悔。\n\
regrettable|It is regrettable that he lied.|他說謊令人遺憾。\n\
regrow|Some lizards can regrow their tails.|有些蜥蜴能再長出尾巴。\n\
regrowth|Rain helps forest regrowth.|雨水有助森林再生。\n\
regular|He is a regular customer of the shop.|他是那家店的常客。|Regular exercise keeps you fit.|規律運動使你健康。\n\
regularity|The bus comes with great regularity.|公車來得很規律。\n\
regularly|She exercises regularly.|她規律運動。\n\
regulate|The device regulates the temperature.|這裝置調節溫度。\n\
regulation|There are strict regulations on food safety.|食品安全有嚴格的規定。|Drivers must follow traffic regulations.|駕駛必須遵守交通規則。\n\
regulatory|The drug got regulatory approval.|這藥獲監管機構核准。\n\
rehabilitate|The program rehabilitates prisoners.|這計畫幫助囚犯更生。\n\
rehabilitation|She is in rehabilitation after surgery.|她術後正在復健。\n\
rehearsal|The dress rehearsal is tonight.|今晚是彩排。\n\
rehearse|They rehearsed the play all day.|他們整天排練。\n\
reign|The queen reigned for fifty years.|女王在位五十年。\n\
reincarnated|She believes she will be reincarnated as a bird.|她相信來世會轉生為鳥。\n\
reincarnation|Many Buddhists believe in reincarnation.|許多佛教徒相信轉世。\n\
reinforce|The news reinforced his fears.|這消息加深了他的恐懼。\n\
reintroduce|Wolves were reintroduced into the park.|狼被重新引進公園。\n\
reinvent|The singer reinvented herself as an actress.|這歌手轉型為演員。\n\
reject|The magazine rejected her story.|雜誌退了她的稿。|He felt rejected by his friends.|他覺得被朋友排斥。\n\
rejection|She is afraid of rejection.|她害怕被拒絕。\n\
rejoice|They rejoiced at the good news.|他們為好消息歡欣。\n\
relate|This question is related to history.|這個問題和歷史有關。|I can relate to her feelings.|我能體會她的感受。\n\
related|The problems are related to money.|這些問題與錢有關。\n\
relation|What is the relation between diet and health?|飲食和健康的關係是什麼？|The country has good relations with its neighbors.|這個國家和鄰國關係良好。\n\
relationship|She has a close relationship with her sister.|她和姊姊關係親密。|The study looks at the relationship between sleep and health.|這項研究探討睡眠與健康的關係。\n\
relative|She is staying with a relative.|她借住親戚家。\n\
relatively|The hotel is relatively cheap.|這飯店相對便宜。\n\
relax|Music helps me relax.|音樂幫助我放鬆。\n\
relaxation|Music is a form of relaxation.|音樂是一種放鬆方式。\n\
relay|She ran in the relay race.|她參加接力賽。\n\
release|The bird was released from its cage.|那隻鳥被放出籠子。|The singer will release a new album next month.|這位歌手下個月會發行新專輯。\n\
relentless|The heat was relentless.|炎熱持續不斷。\n\
relentlessly|The rain fell relentlessly.|雨下個不停。\n\
relevant|This information is relevant to our topic.|這個資訊和我們的主題有關。|Please bring all the relevant documents.|請帶所有相關文件。\n\
relevantly|She answered clearly and relevantly.|她回答得清楚又切題。\n\
reliable|She is a reliable friend.|她是可靠的朋友。\n\
reliably|The machine works reliably.|這機器運作穩定。\n\
reliance|Reduce your reliance on phones.|減少對手機的依賴。\n\
reliant|They are reliant on tourism.|他們依賴觀光。\n\
relic|The museum displays ancient relics.|博物館展示古文物。\n\
relief|To my relief, everyone was safe.|讓我鬆一口氣的是大家都平安。|This medicine brings quick relief from pain.|這種藥能快速止痛。\n\
relieve|This medicine will relieve your pain.|這個藥會減輕你的疼痛。|I was relieved to hear that you were safe.|聽到你平安，我鬆了一口氣。\n\
religion|People here are free to choose their religion.|這裡的人有宗教自由。\n\
religious|People should respect others' religious beliefs.|人們應該尊重他人的宗教信仰。|My grandmother is very religious.|我奶奶非常虔誠。\n\
relinquish|He relinquished control of the company.|他放棄公司控制權。\n\
relish|He ate the meal with relish.|他津津有味地吃飯。\n\
relocation|The company announced its relocation to Taichung.|公司宣布搬遷到臺中。\n\
reluctance|He agreed with reluctance.|他勉強同意。\n\
reluctant|He was reluctant to admit his mistake.|他不願意承認錯誤。|She gave a reluctant smile.|她勉強笑了一下。\n\
reluctantly|She reluctantly agreed to go.|她勉強同意去。\n\
rely|You can always rely on me for help.|你隨時可以依靠我幫忙。|Many small towns rely on tourism.|許多小鎮仰賴觀光業。\n\
remain|Please remain seated until the plane stops.|飛機停妥前請留在座位上。|The cause of the fire remains a mystery.|起火原因仍然是個謎。\n\
remainder|He spent the remainder of his life there.|他在那裡度過餘生。\n\
remains|They found the remains of an old city.|他們發現古城遺跡。\n\
remark|He made a rude remark about her clothes.|他對她的衣服出言不遜。|She remarked that the food was too salty.|她說食物太鹹。\n\
remarkable|She is remarkable for her memory.|她以記憶力過人著稱。|He has made remarkable progress in English.|他的英文有驚人的進步。\n\
remarkably|The twins are remarkably similar.|這對雙胞胎極為相似。\n\
remedy|Honey is a natural remedy for a sore throat.|蜂蜜是喉嚨痛的天然療法。|There is no easy remedy for the problem.|這個問題沒有簡單的解決方法。\n\
remember|Remember to turn off the lights.|記得關燈。|I remember meeting him once.|我記得見過他一次。\n\
remind|This song reminds me of my childhood.|這首歌讓我想起童年。|Please remind me to call him tomorrow.|請提醒我明天打電話給他。\n\
reminder|The scar is a reminder of the accident.|這疤痕讓人想起那場意外。\n\
reminiscent|The song is reminiscent of the 1980s.|這首歌讓人想起 1980 年代。\n\
remote|The school is in a remote mountain area.|那所學校在偏遠的山區。|The village is remote from any big city.|那個村莊離任何大城市都很遠。\n\
remotely|Many people now work remotely.|現在很多人遠距工作。\n\
removable|The lid is removable.|蓋子可拆下。\n\
removal|The removal of the trees upset people.|移除樹木讓人們不滿。\n\
remove|She removed the stain from her shirt.|她把襯衫上的汙漬去掉。|Please remove your shoes before entering.|進來前請脫鞋。\n\
rename|The street was renamed last year.|這條街去年改名。\n\
render|The storm rendered them homeless.|暴風雨使他們無家可歸。\n\
renew|I need to renew my passport.|我需要換發護照。\n\
renewable|Wind is a source of renewable energy.|風是再生能源。\n\
renovation|The museum is closed for renovation.|博物館整修閉館。\n\
renowned|The city is renowned for its food.|這城市以美食聞名。\n\
rent|They rent a room to students.|他們把房間租給學生。|The apartment is for rent.|這間公寓出租。\n\
rental|The rental fee is $50 a day.|租金一天五十美元。\n\
reopen|The museum will reopen in May.|博物館五月重新開放。\n\
repair|The road is under repair.|道路正在維修。|I had my watch repaired.|我把手錶送修了。\n\
repay|I'll repay you next week.|我下週還你錢。\n\
repeat|Could you repeat the question?|你可以重複問題嗎？\n\
repeatedly|He was repeatedly late.|他一再遲到。\n\
repel|This spray repels mosquitoes.|這噴霧能驅蚊。\n\
repent|He repented of his crime.|他懺悔罪行。\n\
repertoire|The band has a wide repertoire.|這樂團曲目豐富。\n\
repetition|We learn through repetition.|我們透過重複學習。\n\
repetitive|The work is boring and repetitive.|這工作無聊又重複。\n\
replace|Robots may replace workers in some factories.|機器人可能會取代某些工廠的工人。|She replaced the old sofa with a new one.|她把舊沙發換成新的。\n\
replaceable|The battery is replaceable.|電池可更換。\n\
replacement|We need a replacement for the broken chair.|我們需要一張椅子來替換壞掉的那張。|She is his replacement as team leader.|她接替他擔任隊長。\n\
replay|They replayed the goal in slow motion.|他們用慢動作重播進球。\n\
replica|This is a replica of the old ship.|這是那艘古船的複製品。\n\
replicate|Others could not replicate the results.|其他人無法複製這結果。\n\
reply|She made no reply to my question.|她沒回答我的問題。|He replied that he was busy.|他回答說他很忙。\n\
report|The boy reported the accident to the police.|男孩向警方通報意外。|She wrote a report on the project.|她寫了關於計畫的報告。\n\
reportedly|He is reportedly very ill.|據報導他病得很重。\n\
reporter|She works as a news reporter.|她是新聞記者。\n\
represent|The dove represents peace.|鴿子代表和平。\n\
representation|The painting is a representation of war.|這幅畫描繪戰爭。\n\
representative|She is a representative of the company.|她是公司的代表。\n\
repress|He repressed his anger.|他壓抑怒氣。\n\
repression|They fled political repression.|他們逃離政治壓迫。\n\
reproduce|Rabbits reproduce quickly.|兔子繁殖很快。\n\
reproduction|We studied plant reproduction.|我們研究植物的繁殖。\n\
reproductive|The chemical harms the reproductive system.|這化學物傷害生殖系統。\n\
reptile|Snakes and lizards are reptiles.|蛇和蜥蜴是爬蟲類。\n\
republic|France is a republic.|法國是共和國。\n\
republican|The Republican candidate won the election.|共和黨候選人贏得選舉。\n\
reputable|Buy it from a reputable dealer.|跟有信譽的商家買。\n\
reputation|The restaurant has a good reputation for its service.|這家餐廳以服務聞名。|The scandal ruined his reputation.|醜聞毀了他的名譽。\n\
request|She made a request for more time.|她要求多一點時間。|Guests are requested to turn off their phones.|來賓請關閉手機。\n\
require|The job requires a lot of patience.|這份工作需要很大的耐心。|Students are required to wear uniforms.|學生必須穿制服。\n\
requirement|She meets all the requirements for the job.|她符合這份工作的所有條件。|A visa is a requirement for entry.|簽證是入境的必要條件。\n\
rescue|Firefighters rescued a cat from the tree.|消防員從樹上救下一隻貓。|A helicopter came to our rescue.|一架直升機來救我們。\n\
research|She is doing research on sleep habits.|她正在做睡眠習慣的研究。|Research shows that music helps us relax.|研究顯示音樂幫助我們放鬆。\n\
researcher|Researchers found a new treatment.|研究人員發現新療法。\n\
resemblance|She bears a resemblance to her aunt.|她長得像她阿姨。\n\
resemble|She resembles her mother in appearance.|她外表像她媽媽。|The rock resembles a human face.|那塊石頭像人臉。\n\
resentful|She felt resentful of her sister.|她對妹妹心懷怨恨。\n\
resentment|He felt deep resentment toward his boss.|他對老闆深感怨恨。\n\
reservation|I'd like to make a reservation for two.|我想訂兩位。|She has some reservations about the plan.|她對這個計畫有些保留。\n\
reserve|I'd like to reserve a table for four.|我想訂四個人的位子。|These seats are reserved for the elderly.|這些座位是保留給長者的。\n\
reservoir|The reservoir is half empty.|水庫只剩一半的水。\n\
reside|They reside in Taichung.|他們居住在臺中。\n\
residence|This is the president's official residence.|這是總統官邸。\n\
resident|Local residents of the area complained about the noise.|當地居民抱怨噪音。|The city offers free bus rides to its residents.|這座城市提供居民免費搭公車。\n\
residential|This is a residential area.|這是住宅區。\n\
residual|The drug has some residual effects.|這藥有些殘留作用。\n\
residue|Wash off any pesticide residue.|洗掉農藥殘留。\n\
resign|He resigned from his job last month.|他上個月辭職。|She resigned herself to the situation.|她認命接受了現況。\n\
resignation|He handed in his resignation.|他遞交辭呈。\n\
resist|I couldn't resist eating another piece of cake.|我忍不住又吃了一塊蛋糕。|This material resists heat well.|這種材料很耐熱。\n\
resistance|There was strong resistance to the change.|這項改變遭到強烈抗拒。|A healthy diet builds up resistance to disease.|健康飲食能增強對疾病的抵抗力。\n\
resistant|The watch is water resistant.|這手錶防水。\n\
resolution|I made a New Year's resolution to exercise.|我立下運動的新年新希望。\n\
resolve|They resolved the problem by talking.|他們用談話解決問題。|She resolved to get up early every day.|她決心每天早起。\n\
resonance|The story has a deep emotional resonance.|這故事有深刻的情感共鳴。\n\
resonate|The song resonates with young people.|這首歌引起年輕人共鳴。\n\
resort|He resorted to violence when he lost the argument.|他吵輸了就訴諸暴力。|As a last resort, we can sell the car.|最後不得已，我們可以賣車。\n\
resource|Water is one of our most precious natural resources.|水是我們最珍貴的自然資源之一。|The library is a great resource for students.|圖書館對學生來說是很棒的資源。\n\
respect|We should show respect for the elderly.|我們應該尊敬長者。|In this respect, the two are the same.|在這方面兩者相同。\n\
respectable|He comes from a respectable family.|他出身體面的家庭。\n\
respectful|Be respectful to your elders.|對長輩要尊敬。\n\
respectfully|The students listened respectfully.|學生恭敬地聽著。\n\
respective|They returned to their respective homes.|他們回到各自的家。\n\
respiration|He was given artificial respiration.|他接受人工呼吸。\n\
respond|He didn't respond to my email.|他沒有回覆我的信。|The patient responded well to the treatment.|病人對治療反應良好。\n\
respondent|Most respondents were women.|大部分受訪者是女性。\n\
response|I wrote to the company but got no response.|我寫信給那家公司，但沒有得到回應。|In response to complaints, the store changed its hours.|為了回應抱怨，店家更改了營業時間。\n\
responsibility|Parents have a responsibility to teach their children manners.|父母有責任教孩子禮貌。|He took full responsibility for the mistake.|他為這個錯負起全責。\n\
responsible|He is responsible for the accident.|他要為意外負責。|You are old enough to be responsible.|你夠大了，該負責任。\n\
responsive|The company is responsive to customers.|這公司對顧客反應迅速。\n\
responsiveness|The company improved its responsiveness to customers.|公司提升對顧客的反應速度。\n\
rest|He spent the rest of the day in bed.|他剩下的一天都躺在床上。|Take a rest.|休息一下。\n\
restaurant|We ate at an Italian restaurant.|我們在義大利餐廳吃飯。\n\
restless|The children grew restless.|孩子們變得坐立不安。\n\
restlessness|He felt a growing restlessness.|他越來越坐立不安。\n\
restoration|The temple is under restoration.|這座廟正在整修。\n\
restore|The old house was restored to its original condition.|老房子被修復成原貌。|The police quickly restored order.|警方很快恢復了秩序。\n\
restrain|She couldn't restrain her tears.|她忍不住眼淚。\n\
restraint|He showed great restraint.|他展現極大克制。\n\
restrict|The speed is restricted to 50 kilometers an hour.|時速限制在五十公里。|My parents restrict my use of the phone.|我爸媽限制我用手機。\n\
restriction|There are restrictions on smoking.|吸菸有限制。\n\
restrictive|The rules are too restrictive.|規定太嚴格。\n\
restroom|Where is the nearest restroom?|最近的洗手間在哪？\n\
result|His failure resulted from laziness.|他的失敗起因於懶惰。|The fire resulted in ten deaths.|火災造成十人死亡。\n\
resultant|The storm and resultant floods killed many.|暴風雨和隨之而來的洪水造成多人喪生。\n\
resume|Classes will resume next Monday.|下週一恢復上課。\n\
retail|He works in the retail industry.|他在零售業工作。\n\
retailer|It is a leading online retailer.|這是主要的網路零售商。\n\
retain|The plant retains water in its leaves.|這植物把水分保留在葉子裡。\n\
retaliate|They retaliated against the attack.|他們對攻擊進行報復。\n\
retell|He retold the story in his own words.|他用自己的話重述故事。\n\
rethink|We need to rethink our plan.|我們得重新思考計畫。\n\
retina|Strong light can damage the retina.|強光會損傷視網膜。\n\
retire|He retired from the company at sixty.|他六十歲從公司退休。|My parents want to retire to the countryside.|我爸媽想退休後住鄉下。\n\
retirement|He travels a lot after retirement.|他退休後常旅行。\n\
retort|\"No way!\" he retorted.|「不可能！」他反駁。\n\
retrace|I retraced my steps to find my keys.|我循原路折返找鑰匙。\n\
retract|The newspaper retracted the story.|報社撤回報導。\n\
retreat|The army retreated from the city.|軍隊從城市撤退。|The bear retreated into the forest.|那隻熊退回森林。\n\
retrieve|He retrieved the ball from the river.|他從河裡撿回球。\n\
return|He returned to his hometown last year.|他去年回到家鄉。|Please return the book to the library.|請把書還給圖書館。\n\
reunion|We had a family reunion at New Year.|我們過年時全家團圓。\n\
reusable|Bring a reusable bag when shopping.|購物時帶環保袋。\n\
reuse|We can reuse these bottles.|我們可以重複使用這些瓶子。\n\
reveal|The report reveals that many teenagers lack sleep.|報告顯示許多青少年睡眠不足。|He refused to reveal the secret to anyone.|他拒絕向任何人透露這個祕密。\n\
revelation|The book made shocking revelations.|這本書揭露驚人內幕。\n\
revenge|He wanted to take revenge on them.|他想報復他們。\n\
revenue|The company's revenue rose last year.|公司去年營收上升。\n\
reverse|The court reversed the decision.|法院推翻了判決。\n\
review|The film got good reviews.|這部電影獲得好評。\n\
reviewer|The reviewer praised the book.|書評家稱讚這本書。\n\
revise|He revised his essay twice.|他修改文章兩次。\n\
revision|The essay needs revision.|這篇文章需要修改。\n\
revival|There is a revival of interest in folk music.|民謠再度受到關注。\n\
revive|Doctors tried to revive him.|醫生試圖救醒他。\n\
revolt|The people revolted against the king.|人民起義反抗國王。\n\
revolution|The Internet has caused a revolution in communication.|網路帶來了溝通上的革命。|The Industrial Revolution began in Britain.|工業革命始於英國。\n\
revolutionary|It was a revolutionary idea.|那是革命性的想法。\n\
revolve|The earth revolves around the sun.|地球繞著太陽轉。\n\
reward|The boy was rewarded for his honesty.|男孩因誠實得到獎勵。|She got a new bike as a reward for her hard work.|她得到新腳踏車作為努力的獎賞。\n\
rewrite|He rewrote the essay twice.|他把作文重寫兩次。\n\
rhetoric|His speech was empty rhetoric.|他的演說只是空話。\n\
rhyme|\"Cat\" rhymes with \"hat.\"|cat 和 hat 押韻。\n\
rhythm|I like the rhythm of this song.|我喜歡這首歌的節奏。\n\
rhythmic|The rhythmic sound made me sleepy.|規律的聲音使我想睡。\n\
rib|He broke two ribs in the accident.|他在意外中斷了兩根肋骨。\n\
ribbon|The mayor cut the ribbon at the opening.|市長在開幕時剪綵。\n\
rice|Rice is the main food in Asia.|米飯是亞洲的主食。\n\
rich|Oranges are rich in vitamin C.|柳橙富含維他命 C。|He wants to become rich.|他想變有錢。\n\
riches|His story is one of rags to riches.|他的故事是白手起家。\n\
richly|The room was richly decorated.|房間裝飾得很華麗。\n\
richness|I love the richness of the culture.|我愛這文化的豐富。\n\
rid|I can't get rid of this cough.|我這個咳嗽一直好不了。|We need to rid the house of mice.|我們得清除屋子裡的老鼠。\n\
riddle|Can you solve this riddle?|你能解開這個謎語嗎？\n\
ride|Can you give me a ride to school?|你可以載我去學校嗎？\n\
rider|All riders must wear a helmet.|所有騎士都要戴安全帽。\n\
ridge|We hiked along the ridge.|我們沿著山脊健行。\n\
ridicule|They ridiculed his idea.|他們嘲笑他的想法。\n\
ridiculous|You look ridiculous in that hat.|你戴那帽子很可笑。\n\
rifle|Someone rifled through my bag.|有人翻過我的包包。\n\
right|You have the right to know.|你有權知道。\n\
righteous|He is a righteous man.|他是正直的人。\n\
rigid|The rules are too rigid.|規則太死板。\n\
rigorous|The car went through rigorous tests.|這車經過嚴格測試。\n\
rim|There is a crack on the rim of the cup.|杯緣有裂痕。\n\
ring|The phone is ringing.|電話在響。\n\
rinse|Rinse the vegetables under cold water.|用冷水沖洗蔬菜。\n\
riot|A riot broke out in the city.|城裡爆發暴動。\n\
rip|She ripped the letter open.|她撕開信。\n\
ripe|The bananas are ripe.|香蕉熟了。\n\
ripen|The bananas will ripen in a few days.|香蕉過幾天就熟了。\n\
ripple|The decision had a ripple effect on the economy.|這決定對經濟產生連鎖影響。\n\
rise|The sun rises in the east.|太陽從東邊升起。|There was a rise in prices.|價格上漲。\n\
risk|Smoking increases the risk of heart disease.|抽菸會增加心臟病的風險。|He risked losing everything to start his own business.|他冒著失去一切的風險創業。\n\
risky|It is risky to swim here alone.|獨自在這裡游泳很危險。|Buying stocks can be risky.|買股票可能有風險。\n\
rite|Graduation is a rite of passage.|畢業是人生的里程碑。\n\
ritual|Morning coffee is my daily ritual.|早上喝咖啡是我每天的習慣。\n\
rival|The two schools are rivals.|這兩所學校是對手。\n\
rivalry|There is a rivalry between the two schools.|兩校間互相競爭。\n\
river|They swam in the river.|他們在河裡游泳。\n\
road|He was killed in a road accident.|他死於交通事故。\n\
roadside|We ate at a roadside stand.|我們在路邊攤吃東西。\n\
roam|Cows roam freely in the field.|牛群在田野自由走動。\n\
roar|The lion roared loudly.|獅子大聲吼叫。\n\
roast|We had roast chicken for dinner.|我們晚餐吃烤雞。\n\
rob|They robbed him of his money.|他們搶了他的錢。\n\
robber|The bank robber was caught.|銀行搶匪被逮了。\n\
robbery|He was arrested for bank robbery.|他因搶銀行被捕。\n\
robe|He wore a robe after his bath.|他洗完澡穿著浴袍。\n\
robot|Robots can do dangerous work.|機器人可以做危險的工作。\n\
robotic|A robotic arm packs the boxes.|機械手臂裝箱。\n\
robust|She is in robust health.|她身體強健。\n\
rock|He sat on a rock.|他坐在石頭上。\n\
rocket|It's not rocket science.|這沒那麼難。\n\
rocky|The project got off to a rocky start.|計畫一開始就不順。\n\
rod|He bought a new fishing rod.|他買了新釣竿。\n\
rogue|He plays a charming rogue in the film.|他在片中演迷人的壞蛋。\n\
role|Parents play an important role in education.|父母在教育中扮演重要角色。|He played the role of the king.|他飾演國王。\n\
roll|The ball rolled down the hill.|球滾下山坡。\n\
romance|She loves reading romance novels.|她愛讀愛情小說。\n\
romantic|They had a romantic dinner.|他們吃了浪漫晚餐。\n\
roof|Prices have gone through the roof.|物價暴漲。\n\
room|There is no room for doubt.|毫無懷疑的餘地。|Is there room for one more?|還有位子多坐一個人嗎？\n\
roomful|She spoke to a roomful of students.|她對一屋子的學生說話。\n\
roommate|My roommate cooks well.|我室友很會做菜。\n\
rooster|The rooster crows at dawn.|公雞在黎明時啼叫。\n\
root|We must find the root of the problem.|我們必須找出問題的根源。\n\
rope|Children are jumping rope in the yard.|孩子們在院子裡跳繩。\n\
rose|Life is not a bed of roses.|人生並非事事順遂。\n\
rot|The fruit began to rot.|水果開始腐爛。\n\
rotate|The earth rotates on its axis.|地球繞著軸心自轉。\n\
rotation|We work in rotation.|我們輪班工作。\n\
rotten|The eggs are rotten.|蛋壞了。\n\
rough|The sea was too rough for swimming.|海浪太大，不能游泳。|I have a rough idea of what to write.|我大概知道要寫什麼。\n\
roughly|Roughly fifty people came.|大約五十人來了。\n\
round|The earth is round.|地球是圓的。\n\
route|This is the shortest route to the station.|這是到車站最短的路線。|The bus was delayed en route to the airport.|公車在前往機場途中延誤。\n\
routine|Jogging is part of my daily routine.|慢跑是我日常作息的一部分。\n\
routinely|The machines are routinely checked.|這些機器會例行檢查。\n\
row|We sat in the front row.|我們坐在前排。\n\
royal|The royal wedding was shown on TV.|皇室婚禮在電視上播出。\n\
royalty|The author receives royalties from the book.|作者從這本書收版稅。\n\
rub|He rubbed his eyes.|他揉揉眼睛。\n\
rubber|Tires are made of rubber.|輪胎是橡膠做的。\n\
rubbish|Put the rubbish in the bin.|把垃圾丟進垃圾桶。\n\
rudder|The captain turned the rudder.|船長轉動船舵。\n\
rude|It is rude to interrupt others.|打斷別人很沒禮貌。\n\
rudely|He rudely interrupted me.|他無禮地打斷我。\n\
rudeness|He apologized for his rudeness.|他為自己的無禮道歉。\n\
rug|They tried to sweep the problem under the rug.|他們試圖掩蓋問題。\n\
rugged|The coast is rugged and beautiful.|海岸崎嶇而美麗。\n\
ruin|The rain ruined our picnic.|雨毀了我們的野餐。|The old castle is now in ruins.|古堡現在已成廢墟。\n\
rule|As a rule, I get up at six.|我通常六點起床。|It is against the rules to eat here.|在這裡吃東西違反規定。\n\
ruler|He was the ruler of a small kingdom.|他是一個小王國的統治者。\n\
rumble|My stomach is rumbling.|我的肚子咕嚕叫。\n\
rumor|Rumor has it that he will resign.|謠傳他要辭職。\n\
run|We have run out of milk.|我們牛奶用完了。|I ran into my teacher at the store.|我在店裡巧遇老師。\n\
runner|She is a long-distance runner.|她是長跑選手。\n\
runway|The plane is on the runway.|飛機在跑道上。\n\
rural|She grew up in a rural area.|她在鄉下長大。\n\
rush|He rushed to the hospital after work.|他下班後趕去醫院。|There's no rush; take your time.|不急，慢慢來。\n\
rust|The iron gate began to rust.|鐵門開始生鏽。\n\
rusty|My French is a bit rusty.|我的法文有點生疏了。\n\
ruthless|He was a ruthless dictator.|他是無情的獨裁者。\n\
sack|He got the sack for being late.|他因遲到被解僱。\n\
sacred|Cows are sacred in India.|牛在印度是神聖的。\n\
sacrifice|Parents make many sacrifices for their children.|父母為孩子做許多犧牲。|He sacrificed his free time to help us.|他犧牲空閒時間幫我們。\n\
sad|She was sad about leaving.|她因離開而難過。|It is sad that they lost.|他們輸了真令人難過。\n\
saddle|He was saddled with debt.|他背負債務。\n\
sadly|Sadly, the old man died.|可惜，那老人過世了。\n\
sadness|I felt a deep sadness.|我感到深深的悲傷。\n\
safe|You are safe from danger here.|你在這裡很安全。\n\
safeguard|The law safeguards workers' rights.|這法律保障勞工權益。\n\
safely|The plane landed safely.|飛機安全降落。\n\
safety|For your safety, please stay behind the line.|為了您的安全，請站在線後。|The children were taken to safety.|孩子們被帶到安全的地方。\n\
sage|He gave me some sage advice.|他給我明智的建議。\n\
sail|They sailed across the Atlantic.|他們航行橫越大西洋。|The ship set sail for Japan.|船啟航前往日本。\n\
sailboat|They crossed the lake in a sailboat.|他們搭帆船過湖。\n\
sailor|The sailors were lost at sea.|水手們在海上失蹤。\n\
saint|She has the patience of a saint.|她有聖人般的耐心。\n\
sake|He quit smoking for the sake of his health.|他為了健康戒菸。\n\
salad|I had a salad for lunch.|我午餐吃沙拉。\n\
salary|He earns a high salary as a pilot.|他當機師薪水很高。|Her starting salary was $35,000 a month.|她的起薪是每月三萬五千元。\n\
sale|The house is for sale.|房子待售。|These shoes are on sale.|這些鞋子在特價。\n\
salesman|The salesman talked me into buying it.|推銷員說服我買了它。\n\
salesperson|Ask a salesperson for your size.|向店員詢問你的尺寸。\n\
salmon|Salmon swim upstream to lay eggs.|鮭魚逆流而上產卵。\n\
salon|She works at a hair salon.|她在髮廊工作。\n\
salt|Add a little salt to the soup.|湯裡加一點鹽。\n\
salty|The soup tastes too salty.|這湯喝起來太鹹。\n\
salute|The soldiers saluted the flag.|士兵向國旗敬禮。\n\
salvage|They salvaged some furniture from the fire.|他們從火場搶救出一些家具。\n\
salvation|He found salvation in music.|他在音樂中得到救贖。\n\
same|We are the same age.|我們同年。\n\
sample|They gave out free samples.|他們發送免費樣品。\n\
sanction|They imposed economic sanctions on the country.|他們對該國實施經濟制裁。\n\
sanctuary|The birds live in a wildlife sanctuary.|這些鳥住在野生動物保護區。\n\
sand|The children played in the sand.|孩子們在沙堆玩。\n\
sandal|He wore sandals to the beach.|他穿涼鞋去海灘。\n\
sandwich|The shop is sandwiched between two tall buildings.|那家店夾在兩棟高樓之間。\n\
sanitation|Poor sanitation leads to disease.|衛生條件差導致疾病。\n\
sarcastic|He made a sarcastic remark.|他說了挖苦的話。\n\
satellite|The game was broadcast live by satellite.|比賽透過衛星直播。\n\
satire|The novel is a satire on politics.|這小說諷刺政治。\n\
satisfaction|Helping others gives me satisfaction.|幫助別人讓我滿足。\n\
satisfactory|His answer was not satisfactory.|他的回答不令人滿意。\n\
satisfied|I am satisfied with the result.|我對結果滿意。\n\
satisfy|I'm satisfied with the result.|我對結果很滿意。|The meal satisfied his hunger.|這一餐讓他吃飽了。\n\
satisfying|Teaching is a satisfying job.|教書是令人滿足的工作。\n\
saturday|We have a test on Saturday.|我們星期六有考試。\n\
sauce|Dip the dumpling in soy sauce.|水餃沾醬油吃。\n\
saucer|She placed the cup on its saucer.|她把杯子放在碟子上。\n\
sausage|We grilled sausages on the beach.|我們在海灘烤香腸。\n\
savage|It was a savage attack.|那是野蠻的攻擊。\n\
save|He saved the boy from drowning.|他救了溺水的男孩。|She is saving money for a trip.|她正在為旅行存錢。\n\
savings|She spent all her savings on the trip.|她把所有存款花在旅行上。\n\
savory|I prefer savory food to sweets.|我喜歡鹹食勝過甜食。\n\
saw|He sawed off the dead branch.|他鋸掉枯枝。\n\
say|She said that she was tired.|她說她累了。\n\
scale|The factory produces shoes on a large scale.|這家工廠大規模生產鞋子。|Rate your pain on a scale of one to ten.|請用一到十評估你的疼痛。\n\
scan|He scanned the page for his name.|他掃視頁面找自己的名字。\n\
scandal|The scandal ended his career.|醜聞終結了他的職涯。\n\
scanner|Put the document on the scanner.|把文件放在掃描機上。\n\
scar|The cut left a scar on his face.|傷口在他臉上留下疤。\n\
scarce|Water is scarce in the desert.|沙漠裡水很稀少。|Jobs are scarce at the moment.|目前工作機會很少。\n\
scarcely|I could scarcely believe my eyes.|我簡直不敢相信自己的眼睛。\n\
scarcity|There is a scarcity of clean water.|乾淨的水很缺乏。\n\
scare|Loud noises scare my dog.|巨大的聲響會嚇到我的狗。|She is scared of spiders.|她怕蜘蛛。\n\
scared|I'm scared of heights.|我怕高。\n\
scarf|She knitted a scarf for him.|她織了圍巾給他。\n\
scarlet|She wore a scarlet dress.|她穿鮮紅洋裝。\n\
scary|It was a scary movie.|那是部恐怖的電影。\n\
scatter|Toys were scattered all over the floor.|玩具散落一地。|The crowd scattered when it started to rain.|開始下雨時人群散開了。\n\
scenario|Think of the worst-case scenario.|想想最壞的情況。\n\
scene|The police arrived at the scene of the accident.|警方抵達事故現場。|She left without making a scene.|她沒有大吵大鬧就離開了。\n\
scenery|The mountain scenery is beautiful.|山景很美。\n\
scenic|We took the scenic route.|我們走風景優美的路線。\n\
scent|I love the scent of roses.|我愛玫瑰的香味。\n\
schedule|The bus arrived on schedule.|公車準時到達。|The show is scheduled for Friday.|表演排定在星期五。\n\
scheme|They came up with a new scheme.|他們想出新方案。\n\
scholar|He is a scholar of Chinese history.|他是中國史學者。\n\
scholarship|She won a scholarship to study abroad.|她獲得出國念書的獎學金。\n\
scholastic|He won a prize for scholastic achievement.|他因學業成就獲獎。\n\
school|He walks to school.|他走路上學。\n\
schoolchildren|The museum is popular with schoolchildren.|這博物館受學童歡迎。\n\
schoolteacher|He is a retired schoolteacher.|他是退休教師。\n\
science|She teaches science.|她教自然科學。\n\
scientific|This is an important scientific discovery.|這是重要的科學發現。\n\
scientifically|The effect is scientifically proven.|這效果經科學證實。\n\
scientist|Scientists discovered a new planet.|科學家發現新行星。\n\
scissors|Where are the scissors?|剪刀在哪裡？\n\
scoff|They scoffed at my idea.|他們嘲笑我的想法。\n\
scold|His mother scolded him for lying.|他媽媽因他說謊而責罵他。\n\
scoop|I want two scoops of ice cream.|我要兩球冰淇淋。\n\
scooter|Many people in Taiwan ride scooters.|臺灣很多人騎機車。\n\
scope|It is beyond the scope of this book.|這超出本書範圍。\n\
scorch|I scorched my shirt with the iron.|我用熨斗燙焦了襯衫。\n\
score|What's the score?|比數多少？|She got a high score on the test.|她考試得高分。\n\
scorn|She looked at him with scorn.|她輕蔑地看著他。\n\
scout|He was discovered by a talent scout.|他被星探發掘。\n\
scramble|They scrambled up the hill.|他們爬上山丘。\n\
scrap|The plan was scrapped.|計畫被取消了。\n\
scrape|He scraped the mud off his boots.|他刮掉靴子上的泥。\n\
scratch|He built the business from scratch.|他白手起家創業。\n\
scream|The girl screamed for help.|女孩尖叫求救。|The fans screamed with excitement.|歌迷興奮地尖叫。\n\
screen|Don't stare at the screen too long.|不要盯著螢幕太久。\n\
screw|I totally screwed up the interview.|我完全搞砸了面試。\n\
screwdriver|I need a screwdriver to fix it.|我需要螺絲起子修它。\n\
script|He wrote the script for the movie.|他為這部電影寫劇本。\n\
scroll|Scroll down to see more.|往下滑看更多。\n\
scrub|She scrubbed the floor clean.|她把地板刷乾淨。\n\
scrutiny|The plan came under close scrutiny.|這計畫受到仔細審查。\n\
sculpt|He sculpted a horse out of ice.|他用冰雕了一匹馬。\n\
sculptor|The sculptor worked with stone.|這位雕刻家以石頭創作。\n\
sculpture|The park has many stone sculptures.|公園裡有許多石雕。\n\
sea|We traveled by sea.|我們走海路旅行。\n\
seabed|The ship lies on the seabed.|船躺在海床上。\n\
seafood|I am allergic to seafood.|我對海鮮過敏。\n\
seagull|Seagulls flew over the harbor.|海鷗飛過港口。\n\
seal|Seal the envelope before you mail it.|寄出前把信封封好。|The bottle was sealed with wax.|瓶子用蠟封住。\n\
seam|The seam of my skirt is torn.|我裙子的接縫裂了。\n\
seaport|Kaohsiung is a busy seaport.|高雄是繁忙的海港。\n\
search|They are searching for the missing boy.|他們正在尋找失蹤的男孩。|He went to the city in search of work.|他到城市找工作。\n\
searchlight|A searchlight lit up the sky.|探照燈照亮天空。\n\
seashell|The children collected seashells.|孩子們撿貝殼。\n\
seashore|They found shells on the seashore.|他們在海邊找到貝殼。\n\
season|Autumn is the best season for hiking.|秋天是健行最好的季節。\n\
seasonal|We eat seasonal fruit.|我們吃當季水果。\n\
seat|Please take a seat.|請坐。\n\
seatbelt|Please fasten your seatbelt.|請繫好安全帶。\n\
seawater|You can't drink seawater.|海水不能喝。\n\
seaweed|Sushi is wrapped in seaweed.|壽司用海苔包著。\n\
second|On second thought, I'll stay home.|再想想，我還是待在家好了。\n\
secondary|Price is secondary to quality.|價格次於品質。\n\
secondly|Secondly, the plan costs too much.|第二，這計畫花費太高。\n\
secret|Can you keep a secret?|你能保密嗎？|What is the secret of your success?|你成功的祕訣是什麼？\n\
secretary|She is secretary to the manager.|她是經理的秘書。\n\
section|Read the sports section of the newspaper.|讀報紙的體育版。\n\
sector|She works in the private sector.|她在私部門工作。\n\
secular|It is a secular school.|那是非宗教學校。\n\
secure|The house is secure from strong winds.|這棟房子不怕強風。|She secured a place at a top university.|她取得頂尖大學的入學資格。\n\
securely|Make sure the door is securely locked.|確定門鎖牢了。\n\
security|Security at the airport has been tightened.|機場的安全措施已經加強。|A steady job gives people a sense of security.|穩定的工作給人安全感。\n\
sedentary|A sedentary lifestyle is bad for health.|久坐的生活對健康不好。\n\
sediment|Sediment builds up at the bottom of the lake.|沉積物堆積在湖底。\n\
seduce|Ads seduce people into buying.|廣告引誘人購買。\n\
see|I saw him crossing the street.|我看到他正在過馬路。\n\
seed|Plant the seeds in spring.|在春天播種。\n\
seek|They are seeking help from the government.|他們正在向政府尋求協助。|She seeks to improve the school.|她力圖改善學校。\n\
seeker|The website helps job seekers.|這網站幫助求職者。\n\
seem|He seems to know everything.|他好像什麼都知道。|It seems that we are lost.|我們好像迷路了。\n\
seemingly|It was a seemingly impossible task.|那是看似不可能的任務。\n\
seesaw|Two kids are on the seesaw.|兩個孩子在玩翹翹板。\n\
segment|This segment of the market is growing.|這塊市場正在成長。\n\
segregate|Smokers were segregated from non-smokers.|吸菸者與非吸菸者被隔開。\n\
seize|The police seized him by the arm.|警察抓住他的手臂。|You should seize the opportunity.|你應該把握機會。\n\
seldom|He seldom eats out.|他很少外食。\n\
select|She was selected for the national team.|她入選國家隊。|Select one answer from the list.|從清單選一個答案。\n\
selection|The store has a wide selection of books.|這店的書選擇很多。\n\
selective|She is selective about her friends.|她擇友謹慎。\n\
selectively|He listens selectively.|他選擇性地聽。\n\
self|She is back to her old self.|她恢復原來的樣子了。\n\
self-confident|She became more self-confident.|她變得更有自信。\n\
self-consciousness|He sang without self-consciousness.|他唱歌毫不扭捏。\n\
self-control|You need more self-control.|你需要多點自制力。\n\
self-defense|He hit the man in self-defense.|他出於自衛打了那人。\n\
self-destructive|His habits are self-destructive.|他的習慣會毀掉自己。\n\
self-esteem|Praise can build a child's self-esteem.|稱讚能建立孩子的自尊。\n\
self-image|She has a positive self-image.|她有正面的自我形象。\n\
self-introduction|He made a short self-introduction.|他做了簡短自我介紹。\n\
self-respect|He never lost his self-respect.|他從未失去自尊。\n\
self-worth|Praise builds a child's sense of self-worth.|稱讚建立孩子的自我價值感。\n\
selfish|It is selfish of you to say that.|你那樣說很自私。\n\
selfless|She is a selfless nurse.|她是無私的護理師。\n\
sell|He sold his car to a friend.|他把車賣給朋友。\n\
seller|The book is a best seller.|這本書是暢銷書。\n\
semester|The new semester starts in February.|新學期二月開始。\n\
seminar|I attended a seminar on health.|我參加健康研討會。\n\
senate|The Senate passed the bill.|參議院通過法案。\n\
senator|The senator voted against the bill.|該參議員投票反對法案。\n\
send|She sent a postcard to her friend.|她寄明信片給朋友。|They sent for a doctor.|他們派人去請醫生。\n\
sender|The letter was returned to the sender.|信被退回寄件人。\n\
senior|He is three years senior to me.|他比我大三歲。|Senior citizens can ride the bus for free.|長者可以免費搭公車。\n\
sensation|I had a burning sensation in my throat.|我喉嚨有灼熱感。|The young singer caused a sensation.|那位年輕歌手引起轟動。\n\
sensational|The newspaper loves sensational stories.|這報紙愛聳動的報導。\n\
sense|He has a good sense of humor.|他很有幽默感。|Your plan makes sense to me.|我覺得你的計畫有道理。\n\
senseless|It was a senseless war.|那是無意義的戰爭。\n\
sensibility|He has an artist's sensibility.|他有藝術家的感性。\n\
sensible|It is sensible to save money.|存錢是明智的。\n\
sensibly|Eat sensibly and exercise.|合理飲食並運動。\n\
sensitive|My skin is sensitive to sunlight.|我的皮膚對陽光敏感。|He is sensitive about his height.|他對自己的身高很敏感。\n\
sensitivity|He showed sensitivity to her feelings.|他體察她的感受。\n\
sensor|A motion sensor turns on the light.|動作感應器會開燈。\n\
sensory|Touch gives us sensory information.|觸覺給我們感官資訊。\n\
sensual|The dance is slow and sensual.|這舞緩慢而性感。\n\
sentence|He was sentenced to five years in prison.|他被判五年徒刑。\n\
sentiment|Public sentiment is against the war.|民意反戰。\n\
sentimental|The ring has sentimental value.|這戒指有情感價值。\n\
separate|Separate the white clothes from the dark ones.|把白色和深色衣服分開。|We went our separate ways.|我們各走各的路。\n\
separately|Batteries are sold separately.|電池另售。\n\
separation|The separation from his family was hard.|與家人分離很難受。\n\
september|She was born in September.|她9月出生。\n\
sequel|The sequel to the film was disappointing.|這電影的續集令人失望。\n\
sequence|Put the pictures in the right sequence.|把圖片按正確順序排好。\n\
serendipity|They met by pure serendipity.|他們相遇純屬美好的巧合。\n\
serene|The lake looks serene at dawn.|湖在黎明時顯得寧靜。\n\
serenity|I love the serenity of the lake.|我愛湖的寧靜。\n\
sergeant|The sergeant trained the new soldiers.|士官訓練新兵。\n\
serial|He is a serial killer.|他是連環殺手。\n\
series|She wrote a series of books about a young wizard.|她寫了一系列關於小巫師的書。|A series of accidents happened on this road.|這條路上發生一連串意外。\n\
serious|Are you serious about quitting?|你是認真要辭職嗎？|It is a serious problem.|這是嚴重的問題。\n\
seriously|Take your work seriously.|認真看待你的工作。\n\
seriousness|He didn't realize the seriousness of the problem.|他沒意識到問題的嚴重性。\n\
sermon|The priest gave a sermon on kindness.|神父以仁慈為題布道。\n\
servant|He is a civil servant.|他是公務員。\n\
serve|This room serves as an office.|這個房間當辦公室用。|Dinner is served at six.|晚餐六點供應。\n\
server|The server is down again.|伺服器又當機了。\n\
service|The bridge is now in service.|這座橋現已啟用。|The hotel is known for its good service.|這家飯店以服務好聞名。\n\
serving|Eat five servings of fruit and vegetables a day.|一天吃五份蔬果。\n\
sesame|Add some sesame oil.|加點麻油。\n\
session|We had a question-and-answer session.|我們有問答時間。\n\
set|They set up a new company.|他們成立新公司。|We set off at dawn.|我們黎明出發。\n\
setback|The team suffered a setback.|團隊遭遇挫折。\n\
setting|The hotel is in a beautiful setting.|飯店坐落在優美的環境。\n\
settle|The family settled in Canada.|這家人在加拿大定居。|She soon settled down in her new school.|她很快就適應新學校。\n\
settlement|The two sides reached a settlement.|雙方達成和解。\n\
settler|The first settlers arrived in 1620.|最早的移民在 1620 年抵達。\n\
sever|The company severed ties with him.|公司與他斷絕關係。\n\
several|I have been there several times.|我去過那裡好幾次。\n\
severe|The area is facing a severe water shortage.|那個地區正面臨嚴重缺水。|He suffered severe injuries in the crash.|他在車禍中受重傷。\n\
severely|The car was severely damaged.|車子嚴重受損。\n\
severity|It depends on the severity of the injury.|這取決於傷勢的嚴重程度。\n\
sew|She sewed a button on the shirt.|她在襯衫上縫扣子。\n\
sewage|Sewage was poured into the river.|汙水被排入河中。\n\
sewer|Rats live in the sewer.|老鼠住在下水道。\n\
sex|Schools should provide sex education.|學校應提供性教育。\n\
sexual|Sexual harassment is against the law.|性騷擾是違法的。\n\
sexuality|He is open about his sexuality.|他坦然面對自己的性向。\n\
sexy|He has a deep, sexy voice.|他有低沉性感的嗓音。\n\
shabby|He wore a shabby coat.|他穿著破舊的外套。\n\
shade|We sat in the shade of a tree.|我們坐在樹蔭下。\n\
shadow|The tree cast a long shadow.|樹投下長長的影子。\n\
shadowy|I saw a shadowy figure outside.|我看到外面有模糊的人影。\n\
shady|We rested in a shady spot.|我們在陰涼處休息。\n\
shake|He shook hands with me.|他和我握手。|She was shaking with cold.|她冷得發抖。\n\
shall|Shall we dance?|我們跳舞好嗎？\n\
shallow|The river is shallow here.|這裡河水很淺。\n\
shame|What a shame you missed the party!|你錯過派對真可惜！\n\
shameful|It was a shameful act.|那是可恥的行為。\n\
shampoo|She bought a bottle of shampoo.|她買了一瓶洗髮精。\n\
shape|The cake is in the shape of a heart.|蛋糕是心形的。\n\
share|He shared his lunch with me.|他和我分享午餐。|She shares a room with her sister.|她和妹妹同住一間房。\n\
shareholder|The shareholders' meeting is in June.|股東大會在六月。\n\
shark|Shark attacks are rare.|鯊魚攻擊很少見。\n\
sharp|She has a sharp tongue.|她說話尖酸。|The meeting starts at nine sharp.|會議九點整開始。\n\
sharpen|He sharpened his pencil.|他削鉛筆。\n\
sharply|Prices rose sharply last month.|上月物價急漲。\n\
shatter|The window shattered into pieces.|窗戶碎成碎片。\n\
shave|He shaves every morning.|他每天早上刮鬍子。\n\
shaver|He uses an electric shaver.|他用電動刮鬍刀。\n\
shawl|She put a shawl around her shoulders.|她披上披肩。\n\
shed|The study sheds light on the disease.|這研究讓人更了解這疾病。\n\
sheep|A flock of sheep crossed the road.|一群羊穿越馬路。\n\
sheer|He won by sheer luck.|他純粹靠運氣贏。\n\
sheet|Write your name on a sheet of paper.|在一張紙上寫名字。\n\
shelf|Put the book back on the shelf.|把書放回架上。\n\
shell|She collects shells on the beach.|她在海灘撿貝殼。\n\
shelter|They took shelter from the rain under a tree.|他們在樹下躲雨。|The dog was found and sent to an animal shelter.|那隻狗被發現後送到動物收容所。\n\
shepherd|The shepherd watched over his sheep.|牧羊人看顧他的羊。\n\
sheriff|The sheriff arrested the man.|警長逮捕了那名男子。\n\
shield|The hat shields your face from the sun.|帽子保護你的臉不受日曬。\n\
shift|He works the night shift.|他上夜班。\n\
shine|The sun is shining brightly.|陽光燦爛。\n\
shiny|He polished his shoes until they were shiny.|他把鞋子擦到發亮。\n\
ship|The ship sailed across the ocean.|船橫渡海洋。\n\
shipment|A shipment of medicine arrived today.|一批藥品今天到貨。\n\
shirt|He ironed his shirt before work.|他上班前燙了襯衫。\n\
shiver|She shivered with cold.|她冷得發抖。\n\
shock|The news came as a shock to everyone.|這消息讓大家震驚。|I was shocked at the price.|價格讓我吃驚。\n\
shocked|I was shocked at the news.|我對消息感到震驚。\n\
shocking|The news was shocking.|這消息令人震驚。\n\
shockingly|The food was shockingly expensive.|食物貴得驚人。\n\
shoe|Put yourself in her shoes.|設身處地為她想想。\n\
shoot|He shot at the bird but missed.|他朝鳥開槍但沒打中。|The film was shot in Taipei.|這部電影在台北拍攝。\n\
shop|She went shopping with her sister.|她和姊姊去購物。\n\
shopkeeper|The shopkeeper gave me a discount.|店主給我打折。\n\
shopper|Smart shoppers compare prices.|精明的消費者會比價。\n\
shore|We walked along the shore.|我們沿著岸邊走。\n\
short|We are running short of money.|我們錢快不夠了。\n\
shortage|There is a shortage of nurses in the hospital.|這家醫院護理師短缺。|The dry weather led to a water shortage.|乾燥的天氣導致缺水。\n\
shortcoming|He knows his own shortcomings.|他知道自己的缺點。\n\
shortcut|There is no shortcut to success.|成功沒有捷徑。\n\
shorten|He shortened the speech to ten minutes.|他把演講縮短到十分鐘。\n\
shortly|The plane will land shortly.|飛機即將降落。\n\
shorts|He wears shorts even in winter.|他連冬天都穿短褲。\n\
shortsighted|It is a shortsighted decision.|這是短視的決定。\n\
shot|He took a shot at the goal.|他射門。\n\
should|You should have called me.|你早該打電話給我。\n\
shoulder|He put his hand on my shoulder.|他把手放在我肩上。\n\
shout|Don't shout at your little brother.|不要對弟弟大吼。\n\
shove|People were pushing and shoving.|人們互相推擠。\n\
shovel|He shoveled snow from the driveway.|他鏟掉車道上的雪。\n\
show|He showed his photos to us.|他把照片給我們看。|Studies show that reading reduces stress.|研究顯示閱讀能減壓。\n\
showcase|The event showcases local artists.|這活動展示在地藝術家。\n\
shower|He takes a shower every morning.|他每天早上淋浴。\n\
shred|He tore the letter to shreds.|他把信撕碎。\n\
shriek|The children shrieked with laughter.|孩子們笑得尖叫。\n\
shrill|She has a shrill voice.|她聲音尖銳。\n\
shrimp|I ordered fried shrimp.|我點了炸蝦。\n\
shrine|They prayed at the shrine.|他們在神社祈禱。\n\
shrink|My sweater shrank in the wash.|我的毛衣洗了之後縮水。|The population has shrunk to half its size.|人口縮減到原來的一半。\n\
shrinkage|There was a shrinkage in the market.|市場出現萎縮。\n\
shrub|They planted shrubs along the path.|他們沿著小徑種灌木。\n\
shrug|He shrugged his shoulders.|他聳聳肩。\n\
shuffle|Shuffle the cards before you deal.|發牌前先洗牌。\n\
shut|Please shut the door.|請關門。\n\
shutter|He pressed the shutter at the right moment.|他在對的時刻按下快門。\n\
shuttle|Take the shuttle bus to the airport.|搭接駁車去機場。\n\
shy|He is too shy to talk to girls.|他太害羞不敢和女生說話。\n\
shyness|He overcame his shyness.|他克服了害羞。\n\
sibling|Do you have any siblings?|你有兄弟姊妹嗎？\n\
sick|She was sick with a cold.|她感冒生病了。|I'm sick of eating noodles.|我吃膩麵了。\n\
sicken|The bad water sickened many people.|髒水使許多人生病。\n\
sickness|He was absent because of sickness.|他因病缺席。\n\
side|They sat side by side.|他們並肩坐著。\n\
sideline|He watched from the sidelines.|他在場邊觀看。\n\
sidewalk|Don't park on the sidewalk.|不要停在人行道上。\n\
sideways|Crabs walk sideways.|螃蟹橫著走。\n\
siege|The city was under siege.|城市被圍困。\n\
sigh|She sighed with relief.|她鬆了一口氣。\n\
sight|She fell in love at first sight.|她一見鍾情。|The ship went out of sight.|船消失在視線外。\n\
sightseeing|We went sightseeing in Rome.|我們在羅馬觀光。\n\
sign|There is no sign of rain.|沒有下雨的跡象。|Please sign up for the class.|請報名這門課。\n\
signal|The teacher gave us a signal to begin.|老師給我們開始的信號。|Dark clouds are a signal of rain.|烏雲是下雨的徵兆。\n\
signature|Please put your signature here.|請在這裡簽名。\n\
significance|The discovery is of great significance to science.|這項發現對科學意義重大。|She didn't understand the significance of the event.|她不了解這件事的重要性。\n\
significant|There is a significant difference between the two groups.|兩組之間有顯著的差異。|The discovery was significant to modern medicine.|這項發現對現代醫學意義重大。\n\
significantly|Smoking significantly increases the risk of cancer.|吸菸顯著提高罹癌風險。\n\
signify|A red light signifies danger.|紅燈表示危險。\n\
silence|They sat in silence.|他們靜靜坐著。|He broke the silence with a joke.|他用笑話打破沉默。\n\
silent|The room fell silent.|房間安靜下來。|He was silent on the matter.|他對這件事保持沉默。\n\
silently|They sat silently.|他們靜靜坐著。\n\
silk|The Silk Road linked China and Europe.|絲路連接中國與歐洲。\n\
silky|She has long, silky hair.|她有柔順的長髮。\n\
silly|I made a silly mistake on the test.|我考試犯了愚蠢的錯。\n\
silver|She won a silver medal.|她贏得銀牌。\n\
similar|Your bag is similar to mine.|你的包包和我的很像。|The two sisters are similar in character.|這對姊妹個性相似。\n\
similarity|There are many similarities between the two languages.|這兩種語言有很多相似之處。|He bears a strong similarity to his father.|他和他爸爸很像。\n\
similarly|Dogs need exercise; similarly, people do too.|狗需要運動，同樣地人也需要。\n\
simple|The question is simple.|這問題很簡單。\n\
simplicity|I like the simplicity of the design.|我喜歡這設計的簡單。\n\
simplify|The new form simplifies the process.|新表格簡化了流程。\n\
simply|I simply don't understand it.|我就是不懂。|Put simply, we have no money.|簡單說，我們沒錢。\n\
simultaneous|There were two simultaneous attacks.|同時發生兩起攻擊。\n\
simultaneously|The two events happened simultaneously.|兩件事同時發生。\n\
sin|Lying is a sin.|說謊是罪過。\n\
since|I have lived here since 2010.|我從 2010 年起住在這裡。\n\
sincere|Please accept my sincere apology.|請接受我誠摯的道歉。\n\
sincerely|I sincerely hope you get well soon.|我衷心希望你早日康復。\n\
sincerity|No one doubts his sincerity.|沒有人懷疑他的真誠。\n\
sing|She sings very well.|她歌唱得很好。\n\
singer|She is a famous pop singer.|她是知名流行歌手。\n\
single|He didn't say a single word.|他一個字都沒說。|She is single and lives alone.|她單身獨居。\n\
singular|\"Child\" is a singular noun.|child 是單數名詞。\n\
sinister|He had a sinister smile.|他露出陰險的笑。\n\
sink|The ship sank to the bottom of the sea.|船沉到海底。|His heart sank when he heard the news.|他聽到消息時心一沉。\n\
sip|She took a sip of hot tea.|她喝了一小口熱茶。\n\
sir|May I help you, sir?|先生，需要幫忙嗎？\n\
sister|I share a room with my sister.|我和姊姊同住一間房。\n\
sit|She sat down on the chair.|她在椅子上坐下。\n\
site|The site of the old temple is now a park.|古廟的遺址現在是公園。|Workers must wear helmets on the building site.|工人在工地必須戴安全帽。\n\
situate|The hotel is situated on the coast.|飯店位於海岸。\n\
situated|The school is situated on a hill.|學校位於山丘上。\n\
situation|He always stays calm in difficult situations.|他在困境中總是保持冷靜。|The situation is getting worse day by day.|情況一天比一天糟。\n\
sizable|She has a sizable fortune.|她有相當大的財富。\n\
size|What size do you wear?|你穿幾號？\n\
skate|She skates on the frozen lake.|她在結冰的湖上溜冰。\n\
skeleton|Every family has a skeleton in the closet.|家家有本難念的經。\n\
skeptical|I am skeptical about his story.|我對他的說法存疑。\n\
sketch|He made a quick sketch of the building.|他快速畫了那棟建築的素描。\n\
sketchbook|She always carries a sketchbook.|她總帶著素描本。\n\
ski|We went skiing in Japan.|我們去日本滑雪。\n\
skill|Cooking is a useful skill.|烹飪是有用的技能。|She has great skill in drawing.|她繪畫技巧很好。\n\
skilled|He is skilled at fixing cars.|他很會修車。|The factory needs skilled workers.|這家工廠需要熟練的工人。\n\
skillful|She is skillful at drawing.|她擅長畫畫。\n\
skillfully|She skillfully cut the paper.|她熟練地剪紙。\n\
skim|I skimmed through the report.|我快速瀏覽報告。\n\
skin|She has soft skin.|她皮膚很柔嫩。\n\
skinny|He is tall and skinny.|他又高又瘦。\n\
skip|He skipped class today.|他今天蹺課。\n\
skirt|She wore a white blouse and a black skirt.|她穿白上衣和黑裙子。\n\
skull|The helmet protects the skull.|安全帽保護頭骨。\n\
sky|There are no clouds in the sky.|天空沒有雲。\n\
skyrocket|House prices have skyrocketed.|房價暴漲。\n\
skyscraper|Taipei 101 is a famous skyscraper.|臺北 101 是著名的摩天大樓。\n\
slam|He slammed the door.|他用力甩門。\n\
slang|Teenagers use a lot of slang.|青少年常用俚語。\n\
slant|His handwriting slants to the right.|他的字往右斜。\n\
slap|She slapped him in the face.|她打他一巴掌。\n\
slash|They slashed prices by half.|他們把價格砍半。\n\
slaughter|Thousands of animals were slaughtered.|數千隻動物被屠宰。\n\
slave|He was sold as a slave.|他被賣為奴隸。\n\
slavery|Slavery was abolished in 1865.|奴隸制度於 1865 年廢除。\n\
slay|The knight slew the dragon.|騎士殺了龍。\n\
sleep|He fell into a deep sleep.|他沉沉睡著。|I didn't get enough sleep.|我睡眠不足。\n\
sleepiness|The drug may cause sleepiness.|這藥可能引起嗜睡。\n\
sleepy|I feel sleepy after lunch.|我午餐後想睡。\n\
sleeve|He rolled up his sleeves and got to work.|他捲起袖子開始工作。\n\
slender|She has long, slender fingers.|她的手指修長。\n\
slice|She ate a slice of bread.|她吃了一片麵包。\n\
slide|The children slid down the hill.|孩子們滑下山坡。\n\
slight|I have a slight headache.|我頭有點痛。\n\
slightly|The two are slightly different.|兩者稍有不同。\n\
slim|She stays slim by exercising.|她靠運動保持苗條。\n\
sling|His arm was in a sling.|他手臂吊著三角巾。\n\
slip|She slipped on the ice.|她在冰上滑倒。|His name has slipped my mind.|我一時忘了他的名字。\n\
slipper|Cinderella lost a glass slipper.|灰姑娘掉了一隻玻璃鞋。\n\
slippery|Be careful; the floor is slippery.|小心，地板很滑。\n\
slogan|The slogan is easy to remember.|這標語很好記。\n\
slope|We skied down the slope.|我們滑雪下坡。\n\
sloppy|His handwriting is sloppy.|他的字很潦草。\n\
slot|I booked a time slot for Friday.|我預約了星期五的時段。\n\
slow|The bus slowed down.|公車慢下來。|He is slow to learn.|他學得慢。\n\
slowly|Please speak more slowly.|請說慢一點。\n\
slum|Millions of people live in slums.|數百萬人住在貧民窟。\n\
slump|There was a slump in sales.|銷售暴跌。\n\
sly|He gave me a sly smile.|他對我狡黠一笑。\n\
small|She lives in a small town.|她住在小鎮。\n\
smallpox|Smallpox has been wiped out.|天花已根除。\n\
smart|Taking the train was a smart choice.|搭火車是聰明的選擇。\n\
smartphone|Almost everyone has a smartphone.|幾乎人人有智慧型手機。\n\
smash|The ball smashed the window.|球打破了窗戶。\n\
smattering|He speaks a smattering of French.|他會一點點法文。\n\
smear|His face was smeared with mud.|他臉上抹了泥。\n\
smell|The room smells of paint.|房間有油漆味。|The soup smells good.|湯很香。\n\
smelly|Take off your smelly socks.|脫掉你的臭襪子。\n\
smile|She smiled at me.|她對我微笑。|He greeted us with a smile.|他微笑迎接我們。\n\
smog|Smog covered the city.|霧霾籠罩城市。\n\
smoke|Smoke filled the room.|房間充滿煙霧。\n\
smoker|He is a heavy smoker.|他菸癮很大。\n\
smooth|Her skin is as smooth as silk.|她的皮膚像絲一樣光滑。\n\
smoothly|Everything went smoothly.|一切順利。\n\
smother|He smothered the fire with a blanket.|他用毯子悶熄火。\n\
smuggle|He smuggled drugs into the country.|他走私毒品入境。\n\
smuggler|The police arrested two smugglers.|警方逮捕兩名走私犯。\n\
snack|I had a snack before dinner.|我晚餐前吃了點心。\n\
snail|Traffic moved at a snail's pace.|車流像蝸牛般緩慢。\n\
snake|Not all snakes are poisonous.|不是所有的蛇都有毒。\n\
snap|The branch snapped in the wind.|樹枝在風中啪地斷了。\n\
snatch|A thief snatched her purse.|小偷搶走她的皮包。\n\
sneak|He sneaked out of the house.|他偷溜出門。\n\
sneaker|He bought new sneakers.|他買了新運動鞋。\n\
sneaky|That was a sneaky trick.|那是卑鄙的伎倆。\n\
sneeze|Cover your mouth when you sneeze.|打噴嚏要遮口鼻。\n\
sniff|The dog sniffed at the bag.|狗嗅著袋子。\n\
snooze|He hit the snooze button twice.|他按了兩次貪睡鈕。\n\
snore|My father snores loudly.|我爸爸打鼾很大聲。\n\
snort|He snorted at my suggestion.|他對我的建議嗤之以鼻。\n\
snow|The mountain is covered with snow.|山上覆蓋著雪。\n\
snowstorm|They got lost in a snowstorm.|他們在暴風雪中迷路。\n\
snowy|We walked on a snowy day.|我們在下雪天散步。\n\
so|She was so tired that she fell asleep.|她累到睡著了。\n\
soak|Soak the beans in water overnight.|把豆子泡水一夜。\n\
soap|Wash your hands with soap.|用肥皂洗手。\n\
soar|Prices have soared this year.|今年物價飆升。\n\
sob|She sobbed all night.|她啜泣整晚。\n\
sober|He has been sober for a year.|他戒酒一年了。\n\
soccer|Soccer is popular all over the world.|足球風靡全世界。\n\
sociable|He is a sociable person.|他是善於交際的人。\n\
social|He spends hours on social media.|他花好幾小時在社群媒體。\n\
socialism|He believes in socialism.|他信仰社會主義。\n\
socialist|It was once a socialist country.|它曾是社會主義國家。\n\
socialize|She likes to socialize with friends.|她喜歡和朋友社交。\n\
socially|Is it socially acceptable to do that?|那樣做社會能接受嗎？\n\
society|We live in an aging society.|我們生活在高齡化社會。\n\
socio-economic|Health is linked to socio-economic status.|健康與社經地位有關。\n\
sociological|It was a sociological study of cities.|那是對城市的社會學研究。\n\
sociologist|Sociologists study how people live together.|社會學家研究人們如何共處。\n\
sociology|She majors in sociology.|她主修社會學。\n\
sock|He can't find his other sock.|他找不到另一隻襪子。\n\
socket|Don't touch the socket with wet hands.|手濕時不要碰插座。\n\
soda|Drinking too much soda is unhealthy.|喝太多汽水不健康。\n\
sodium|Fast food is high in sodium.|速食鈉含量高。\n\
sofa|The cat is sleeping on the sofa.|貓在沙發上睡覺。\n\
soft|The bed is soft and comfortable.|這床又軟又舒服。\n\
soften|The butter softened in the sun.|奶油在太陽下變軟。\n\
software|I installed new software.|我安裝了新軟體。\n\
soil|Plants need rich soil.|植物需要肥沃的土壤。\n\
solar|The house runs on solar energy.|這房子靠太陽能運作。\n\
soldier|Many soldiers died in the war.|許多士兵死於戰爭。\n\
sole|She was the sole survivor.|她是唯一的生還者。\n\
solely|He was solely responsible for the accident.|他對事故負全責。\n\
solemn|He made a solemn promise.|他鄭重承諾。\n\
solemnly|He solemnly promised to help.|他鄭重承諾幫忙。\n\
solid|The house is built on solid ground.|這房子蓋在堅實的地面上。\n\
solidarity|They marched in solidarity with the workers.|他們遊行聲援工人。\n\
solidly|The house is solidly built.|這房子蓋得堅固。\n\
solitary|She enjoys solitary walks.|她喜歡獨自散步。\n\
solitude|He enjoys solitude.|他享受獨處。\n\
solo|He made his first solo flight.|他完成首次單獨飛行。\n\
solution|There is no easy solution to the problem.|這個問題沒有簡單的解決辦法。|They finally found a solution.|他們終於找到解決辦法。\n\
solve|He solved the puzzle in ten minutes.|他十分鐘解開謎題。|Money cannot solve everything.|錢不能解決一切。\n\
some|Some of them are students.|他們有些是學生。\n\
someday|Someday I will travel the world.|有一天我要環遊世界。\n\
somehow|Somehow we managed to finish on time.|我們總算設法準時完成。\n\
someone|Someone is knocking on the door.|有人在敲門。\n\
something|There is something wrong with my computer.|我的電腦有點問題。\n\
sometime|Let's have lunch sometime next week.|下週找個時間吃午餐吧。\n\
sometimes|Sometimes I walk to school.|有時我走路上學。\n\
somewhat|I was somewhat surprised.|我有點驚訝。\n\
somewhere|Let's go somewhere else.|我們去別的地方吧。\n\
son|Their son is studying abroad.|他們的兒子在國外念書。\n\
song|This is my favorite song.|這是我最愛的歌。\n\
soon|I'll call you as soon as I arrive.|我一到就打給你。\n\
soothe|Music soothed the crying baby.|音樂安撫了哭泣的寶寶。\n\
soothing|She has a soothing voice.|她的聲音令人舒緩。\n\
sophisticated|The system is highly sophisticated.|這系統非常精密。\n\
sophomore|He is a sophomore at NTU.|他是臺大二年級學生。\n\
sore|I have a sore throat.|我喉嚨痛。\n\
sorrow|She felt deep sorrow at his death.|她對他的死深感悲傷。\n\
sorrowful|She gave a sorrowful look.|她露出悲傷的神情。\n\
sorry|I'm sorry for being late.|抱歉遲到了。|She felt sorry for him.|她同情他。\n\
sort|What sort of music do you like?|你喜歡哪一種音樂？|She sorted the clothes into two piles.|她把衣服分成兩堆。\n\
soul|There wasn't a soul in the street.|街上一個人也沒有。\n\
soulful|She has a soulful voice.|她有深情的嗓音。\n\
sound|That sounds like a good idea.|聽起來是個好主意。\n\
soundless|The film was almost soundless.|這電影幾乎無聲。\n\
soup|A bowl of hot soup warmed me up.|一碗熱湯讓我暖了起來。\n\
sour|Their friendship went sour.|他們的友誼變質了。\n\
source|Milk is a good source of calcium.|牛奶是鈣質的良好來源。|The river has its source in the mountains.|這條河發源於山中。\n\
south|Birds fly south in winter.|鳥類冬天往南飛。\n\
southeast|Vietnam is in Southeast Asia.|越南位於東南亞。\n\
southeastern|The island lies off southeastern Taiwan.|這座島在臺灣東南外海。\n\
southern|It is warmer in southern Taiwan.|臺灣南部比較溫暖。\n\
southernmost|Kenting is near the southernmost point of Taiwan.|墾丁靠近臺灣最南端。\n\
southwest|The town is in the southwest of Taiwan.|這鎮在臺灣西南部。\n\
southwestern|They live in southwestern China.|他們住在中國西南部。\n\
souvenir|I bought a souvenir from Paris.|我買了巴黎的紀念品。\n\
sovereign|Every sovereign state has its own laws.|每個主權國家都有自己的法律。\n\
sovereignty|Both countries claim sovereignty over the island.|兩國都主張擁有該島主權。\n\
sow|You reap what you sow.|種瓜得瓜，種豆得豆。\n\
soy|I drink soy milk every morning.|我每天早上喝豆漿。\n\
soybean|Tofu is made from soybeans.|豆腐由黃豆製成。\n\
space|There is no space for a table.|沒有空間放桌子。|Astronauts live in space for months.|太空人在太空生活數月。\n\
spacecraft|The spacecraft landed on Mars.|太空船登陸火星。\n\
spaceship|He drew a spaceship.|他畫了一艘太空船。\n\
spacious|The apartment is bright and spacious.|公寓明亮寬敞。\n\
spade|Let's call a spade a spade.|我們有話直說吧。\n\
spaghetti|He ordered spaghetti with meat sauce.|他點了肉醬義大利麵。\n\
span|The bridge spans the river.|橋橫跨河流。|Young children have a short attention span.|小孩的專注時間很短。\n\
spare|Can you spare me five minutes?|你能抽五分鐘給我嗎？|He plays the guitar in his spare time.|他閒暇時彈吉他。\n\
sparingly|Use salt sparingly.|鹽要少用。\n\
spark|The news sparked a debate.|這消息引發辯論。\n\
sparkle|Her eyes sparkled with joy.|她眼中閃著喜悅。\n\
sparrow|A sparrow is singing on the roof.|一隻麻雀在屋頂唱歌。\n\
sparse|Trees are sparse in this area.|這區樹木稀少。\n\
speak|May I speak to Mr. Lin?|我可以和林先生說話嗎？|Generally speaking, it is hot in July.|一般來說七月很熱。\n\
speaker|She is a native speaker of English.|她的母語是英語。\n\
spear|The hunters carried spears.|獵人帶著長矛。\n\
special|Today is a special day for me.|今天對我是特別的日子。|There is nothing special about it.|它沒什麼特別。\n\
specialist|You should see a heart specialist.|你該看心臟專科醫師。\n\
specialize|The shop specializes in old books.|這家店專賣舊書。\n\
specialized|The job requires specialized knowledge.|這工作需要專門知識。\n\
specially|The shoes were specially made for him.|這鞋是為他特製的。\n\
specialty|Seafood is the restaurant's specialty.|海鮮是這餐廳的招牌。\n\
species|Many species of birds live in this forest.|許多種鳥住在這片森林。|The tiger is an endangered species.|老虎是瀕危物種。\n\
specific|Can you be more specific about the time?|你可以把時間說得更明確嗎？|This rule is specific to our school.|這條規定是我們學校特有的。\n\
specifically|The shoes are specifically designed for running.|這鞋專為跑步設計。\n\
specify|Please specify the date.|請指明日期。\n\
specimen|They collected specimens of rare plants.|他們採集稀有植物標本。\n\
spectacle|The parade was quite a spectacle.|遊行相當壯觀。\n\
spectacles|He put on his spectacles.|他戴上眼鏡。\n\
spectacular|The view from the top is spectacular.|山頂景色壯觀。\n\
spectator|Thousands of spectators watched the game.|數千名觀眾觀看比賽。\n\
spectrum|The school offers a wide spectrum of courses.|學校提供各式課程。\n\
speculate|People speculated about the cause.|人們猜測原因。\n\
speculation|There is speculation about his health.|外界猜測他的健康狀況。\n\
speech|He gave a speech on global warming.|他發表關於全球暖化的演講。|People have freedom of speech.|人民有言論自由。\n\
speed|He was driving at a high speed.|他開得很快。|The train can reach a speed of 300 kilometers an hour.|這列火車時速可達三百公里。\n\
spell|How do you spell your name?|你的名字怎麼拼？\n\
spelling|Check the spelling before you hand it in.|交出去前檢查拼字。\n\
spend|She spends a lot of money on clothes.|她花很多錢買衣服。|I spent two hours doing my homework.|我花兩小時寫作業。\n\
spew|The factory spewed out black smoke.|工廠噴出大量黑煙。\n\
sphere|The earth is a sphere.|地球是球體。\n\
spice|Add some spices to the soup.|湯裡加些香料。\n\
spicy|I can't eat spicy food.|我不能吃辣。\n\
spider|The spider is spinning a web.|蜘蛛正在織網。\n\
spill|He spilled coffee on his shirt.|他把咖啡灑在襯衫上。\n\
spin|The wheel is spinning fast.|輪子轉得很快。\n\
spinach|Spinach contains a lot of iron.|菠菜含有大量鐵質。\n\
spine|The horror story sent chills down my spine.|恐怖故事讓我背脊發涼。\n\
spiral|The cost spiraled out of control.|費用失控飆升。\n\
spirit|Team spirit is important in sports.|團隊精神在運動中很重要。|She is in high spirits today.|她今天心情很好。\n\
spiritual|Music can be a spiritual experience.|音樂可以是心靈體驗。\n\
spiritually|She felt spiritually refreshed.|她覺得心靈煥然一新。\n\
spit|He is the spitting image of his father.|他和他爸爸長得一模一樣。\n\
spite|In spite of the rain, they kept playing.|儘管下雨，他們還是繼續打球。|She broke the toy out of spite.|她出於惡意弄壞了玩具。\n\
splash|He splashed water on his face.|他往臉上潑水。\n\
splendid|We had a splendid dinner.|我們吃了豐盛的晚餐。\n\
splendidly|She performed splendidly.|她表現出色。\n\
splendor|The palace was restored to its former splendor.|宮殿恢復昔日光彩。\n\
split|The teacher split the class into four groups.|老師把班上分成四組。|We split the bill between us.|我們平分帳單。\n\
spoil|Don't spoil your children.|不要寵壞孩子。\n\
spokeswoman|A spokeswoman for the company apologized.|公司女發言人道歉。\n\
sponge|Kids absorb knowledge like a sponge.|孩子像海綿般吸收知識。\n\
sponsor|The race was sponsored by a sports company.|這場賽跑由一家運動公司贊助。|We are looking for a sponsor for the event.|我們正在為活動找贊助商。\n\
sponsorship|The team lost its sponsorship.|這隊失去贊助。\n\
spontaneous|There was spontaneous applause.|現場自發響起掌聲。\n\
spontaneously|The crowd spontaneously began to sing.|群眾自發地唱起歌。\n\
spoon|He was born with a silver spoon in his mouth.|他含著金湯匙出生。\n\
sport|What sport do you play?|你從事什麼運動？\n\
sportsman|He is a keen sportsman.|他熱愛運動。\n\
sportsmanship|Both teams showed good sportsmanship.|兩隊都展現運動家精神。\n\
sporty|He is tall and sporty.|他又高又愛運動。\n\
spot|This is a good spot for camping.|這是露營的好地點。|He was caught on the spot.|他當場被逮。\n\
spotlight|The scandal put him in the spotlight.|醜聞使他成為焦點。\n\
spouse|Spouses are welcome to attend.|歡迎配偶參加。\n\
sprain|I sprained my ankle.|我扭傷腳踝。\n\
sprawl|He sprawled on the sofa.|他攤在沙發上。\n\
spray|He sprayed water on the flowers.|他在花上噴水。\n\
spread|The news spread quickly through the town.|消息很快傳遍小鎮。|She spread butter on the bread.|她在麵包上塗奶油。\n\
spring|New shops are springing up everywhere.|到處冒出新商店。\n\
sprinkle|Sprinkle some salt on the fish.|在魚上撒點鹽。\n\
sprint|He sprinted to the finish line.|他衝刺到終點線。\n\
sprout|New shops are sprouting up everywhere.|新店到處冒出來。\n\
spur|He bought it on the spur of the moment.|他一時衝動買下。\n\
spy|He was accused of being a spy.|他被控是間諜。\n\
squad|She joined the cheerleading squad.|她加入啦啦隊。\n\
square|We are back to square one.|我們又回到原點了。\n\
squash|We all squashed into the car.|我們全擠進車裡。\n\
squat|He squatted down to tie his shoes.|他蹲下綁鞋帶。\n\
squeak|The door squeaks when it opens.|門打開時會吱吱響。\n\
squeeze|Squeeze the lemon over the fish.|把檸檬汁擠在魚上。|Five people squeezed into the small car.|五個人擠進那輛小車。\n\
squirrel|The squirrel hid nuts for winter.|松鼠藏堅果過冬。\n\
stab|He was stabbed in the back.|他背後被捅了一刀。\n\
stability|The country needs political stability.|這國家需要政治穩定。\n\
stabilize|The patient's condition has stabilized.|病人的狀況已穩定。\n\
stable|He has a stable job.|他有穩定的工作。\n\
stack|There is a stack of books on the desk.|桌上有一疊書。\n\
stadium|The stadium can hold 40,000 people.|體育場可容納四萬人。\n\
staff|The hotel staff are very friendly.|飯店員工很親切。\n\
stage|She sang on stage for the first time.|她第一次上台唱歌。|The work is still at an early stage.|這項工作仍在初期階段。\n\
stagger|He staggered to his feet.|他搖晃地站起來。\n\
stain|The coffee left a stain on my shirt.|咖啡在我襯衫上留下汙漬。\n\
stair|Take the stairs instead of the elevator.|走樓梯，不要搭電梯。\n\
staircase|They climbed the narrow staircase.|他們爬上狹窄的樓梯。\n\
stake|Lives are at stake.|性命攸關。\n\
stale|The bread has gone stale.|麵包不新鮮了。\n\
stall|He runs a food stall.|他經營小吃攤。\n\
stamina|Running builds stamina.|跑步增強耐力。\n\
stamp|My father collects stamps.|我爸爸集郵。\n\
stance|What is your stance on this issue?|你對這議題的立場是？\n\
stand|What does \"UN\" stand for?|「UN」代表什麼？|I can't stand the heat.|我受不了炎熱。\n\
standard|The hotel sets high standards for its service.|這家飯店對服務訂下高標準。|His work is below standard.|他的工作不合標準。\n\
standardize|Students took a standardized test.|學生參加標準化測驗。\n\
standardized|Students take standardized tests.|學生參加標準化測驗。\n\
standpoint|Look at it from a parent's standpoint.|從父母的立場看。\n\
staple|Rice is a staple food in Asia.|米是亞洲的主食。\n\
star|He became a movie star.|他成了電影明星。\n\
stare|It is rude to stare at people.|盯著人看很沒禮貌。\n\
starfish|A starfish usually has five arms.|海星通常有五隻腕足。\n\
start|Let's start with the first question.|我們從第一題開始。|She started crying.|她開始哭。\n\
startle|The noise startled the baby.|噪音嚇到嬰兒。\n\
startup|She works for a startup.|她在新創公司工作。\n\
starvation|Many people died of starvation.|許多人餓死。\n\
starve|Millions of people are starving to death.|數百萬人正在餓死。|I'm starving; let's get something to eat.|我餓壞了，去吃點東西吧。\n\
state|He is in a poor state of health.|他的健康狀況不佳。|The report states that sales are rising.|報告指出銷售正在上升。\n\
statement|The president made a statement about the war.|總統對戰爭發表聲明。|Which of the following statements is true?|下列哪個敘述正確？\n\
statesman|Lincoln was a great statesman.|林肯是偉大的政治家。\n\
static|House prices remained static.|房價維持不變。\n\
station|I'll meet you at the train station.|我在火車站跟你碰面。\n\
stationary|The bus hit a stationary car.|公車撞上靜止的車。\n\
stationery|She loves buying stationery.|她愛買文具。\n\
statistical|The report includes statistical data.|這報告包含統計數據。\n\
statistics|Statistics show that people are living longer.|統計顯示人們活得更久。|The report uses statistics from last year.|報告採用去年的統計數字。\n\
statue|There is a statue of a lion in the park.|公園裡有座獅子雕像。\n\
stature|He is a man of short stature.|他身材矮小。\n\
status|Teachers have a high social status here.|這裡的老師社會地位高。\n\
statute|The rights are protected by statute.|這些權利受法規保護。\n\
stay|We stayed at a small hotel.|我們住在小旅館。\n\
steadily|Prices have risen steadily.|物價穩定上漲。\n\
steady|He has a steady job.|他有穩定的工作。\n\
steak|How would you like your steak?|您的牛排要幾分熟？\n\
steal|Someone stole my bike.|有人偷了我的腳踏車。\n\
stealth|Cats hunt by stealth.|貓靠潛行獵食。\n\
stealthily|The cat moved stealthily.|貓悄悄移動。\n\
steam|Steam the vegetables for five minutes.|把蔬菜蒸五分鐘。\n\
steel|The bridge is made of steel.|這座橋是鋼造的。\n\
steep|The hill is very steep.|這山坡很陡。\n\
steer|He steered the boat into the harbor.|他把船駛進港口。\n\
stem|His fear stems from childhood.|他的恐懼源自童年。\n\
step|Watch your step!|小心腳步！|We must take steps to stop the disease.|我們必須採取措施阻止疾病。\n\
stepchild|She treats her stepchild as her own.|她對繼子視如己出。\n\
stepfather|He gets along with his stepfather.|他和繼父處得很好。\n\
stepmother|Cinderella had a cruel stepmother.|灰姑娘有個殘忍的繼母。\n\
stereo|He turned down the stereo.|他把音響關小聲。\n\
stereotype|The film avoids racial stereotypes.|這部電影避免種族刻板印象。\n\
stern|He gave me a stern warning.|他嚴厲地警告我。\n\
sternly|The teacher looked at him sternly.|老師嚴厲地看著他。\n\
stew|She made a beef stew.|她燉了牛肉。\n\
steward|The steward brought us drinks.|空服員送飲料來。\n\
stick|You should stick to your plan.|你應該堅持你的計畫。|The stamp won't stick to the envelope.|郵票黏不上信封。\n\
sticker|The teacher gave him a sticker.|老師給他一張貼紙。\n\
sticky|My hands are sticky with honey.|我的手沾了蜂蜜很黏。\n\
stiff|My neck is stiff.|我的脖子僵硬。\n\
still|He is still asleep.|他還在睡。\n\
stimulate|The story stimulated his interest in science.|那個故事激發他對科學的興趣。|Lower prices stimulate people to buy more.|較低的價格刺激人們多買。\n\
stimulation|Babies need stimulation.|寶寶需要刺激。\n\
stimulus|Light is a stimulus to plants.|光對植物是一種刺激。\n\
sting|A bee stung me on the arm.|蜜蜂螫了我的手臂。\n\
stingy|He is stingy with his money.|他對錢很小氣。\n\
stink|The garbage stinks.|垃圾很臭。\n\
stir|Stir the soup slowly.|慢慢攪拌湯。\n\
stitch|He needed five stitches on his arm.|他手臂縫了五針。\n\
stock|That model is out of stock.|那個型號缺貨。|He lost money on the stock market.|他在股市賠錢。\n\
stocking|Children hang stockings by the fireplace.|孩子們把聖誕襪掛在壁爐旁。\n\
stomach|My stomach hurts.|我胃痛。\n\
stomachache|He got a stomachache from eating too much.|他吃太多而肚子痛。\n\
stone|He threw a stone into the pond.|他把石頭丟進池塘。\n\
stool|He sat on a wooden stool.|他坐在木凳上。\n\
stoop|He stooped down to pick up the coin.|他彎腰撿硬幣。\n\
stop|The rain stopped us from going out.|雨讓我們無法出門。|He stopped to tie his shoes.|他停下來綁鞋帶。\n\
storage|We need more space for storage.|我們需要更多儲藏空間。|The furniture is in storage.|家具放在倉庫。\n\
store|She works in a clothing store.|她在服飾店工作。\n\
storeroom|The boxes are in the storeroom.|箱子在儲藏室。\n\
storm|The storm caused a power failure.|暴風雨造成停電。\n\
stormy|It was a stormy night.|那是暴風雨的夜晚。\n\
story|She told us a story.|她講故事給我們聽。\n\
storyteller|My grandfather is a great storyteller.|我爺爺很會說故事。\n\
storytelling|He has a gift for storytelling.|他有說故事的天分。\n\
stout|A stout man opened the door.|一位矮胖的男子開了門。\n\
stove|Don't forget to turn off the stove.|別忘了關爐火。\n\
straight|Go straight and turn left at the light.|直走，到紅綠燈左轉。\n\
straighten|He straightened his tie.|他拉直領帶。\n\
straightforward|The instructions are straightforward.|說明簡單易懂。\n\
strain|The work put a strain on his health.|這工作損害他的健康。\n\
strait|The ship crossed the Taiwan Strait.|船橫渡臺灣海峽。\n\
strand|Hundreds of passengers were stranded at the airport.|數百名旅客受困機場。\n\
strange|It is strange that no one is here.|沒人在這裡很奇怪。|The place was strange to me.|那地方對我很陌生。\n\
stranger|He is no stranger to hard work.|他很習慣吃苦。|Don't talk to strangers.|不要和陌生人說話。\n\
strangle|The victim was strangled.|受害者被勒死。\n\
strap|He strapped the bag to his bike.|他把包包綁在腳踏車上。\n\
strategic|It was a strategic decision.|那是策略性決定。\n\
strategically|The island is strategically important.|這島有戰略重要性。\n\
strategy|We need a new strategy for selling our products.|我們需要新的銷售策略。|The team changed its strategy in the second half.|球隊下半場改變了策略。\n\
straw|Being fired was the last straw.|被解僱成了壓垮他的最後一根稻草。\n\
strawberry|We picked strawberries on the farm.|我們在農場採草莓。\n\
stray|She feeds stray dogs.|她餵流浪狗。\n\
streak|The team is on a winning streak.|這隊正在連勝。\n\
stream|We drank from a clear stream.|我們喝清澈小溪的水。\n\
streamline|They streamlined the process.|他們簡化了流程。\n\
street|There is a bank across the street.|對街有間銀行。\n\
strength|She didn't have the strength to walk any farther.|她沒有力氣再走了。|Patience is one of his greatest strengths.|耐心是他最大的優點之一。\n\
strengthen|Exercise strengthens your muscles.|運動強化肌肉。\n\
stress|He is under a lot of stress.|他壓力很大。|She stressed the importance of teamwork.|她強調團隊合作的重要。\n\
stressful|Moving can be stressful.|搬家可能壓力很大。\n\
stretch|The beach stretches for miles.|海灘綿延好幾英里。|Stretch your legs before running.|跑步前先伸展雙腿。\n\
strict|Our teacher is strict with us.|老師對我們很嚴格。\n\
strictly|Smoking is strictly prohibited.|嚴禁吸菸。\n\
stride|She has made great strides in English.|她的英文大有進步。\n\
strike|The workers are on strike.|工人正在罷工。|It struck me that he looked sad.|我突然覺得他看起來很難過。\n\
striking|She has a striking resemblance to her mother.|她和媽媽長得非常像。\n\
string|He tied the box with string.|他用繩子綁箱子。\n\
strip|They stripped the old paint off the wall.|他們把牆上的舊油漆刮掉。|He was stripped of his gold medal.|他被取消金牌。\n\
stripe|A zebra has black and white stripes.|斑馬有黑白條紋。\n\
strive|We strive for excellence.|我們力求卓越。\n\
stroke|He had a stroke last year.|他去年中風。\n\
stroll|We strolled along the beach.|我們沿著海灘漫步。\n\
strong|He has a strong interest in art.|他對藝術有濃厚的興趣。|She is strong in math.|她數學很強。\n\
strongly|I strongly recommend this book.|我強烈推薦這本書。\n\
structural|The house has structural damage.|房子結構受損。\n\
structurally|The bridge is structurally sound.|這橋結構穩固。\n\
structure|The structure of the bridge is not strong enough.|這座橋的結構不夠堅固。|Learning sentence structure helps you write better.|學習句子結構有助於你寫得更好。\n\
struggle|He struggled to stay awake.|他努力保持清醒。|She is struggling with math.|她數學念得很吃力。\n\
stubborn|He is as stubborn as a mule.|他頑固如牛。\n\
student|He is a high school student.|他是高中生。\n\
studio|They are in the recording studio.|他們在錄音室。\n\
study|She studies for two hours every day.|她每天讀書兩小時。|A study of teenagers found that they sleep too little.|一項青少年研究發現他們睡太少。\n\
stuff|He stuffed his clothes into the bag.|他把衣服塞進袋子裡。\n\
stuffy|Open the window; it's stuffy in here.|開窗吧，這裡很悶。\n\
stumble|He stumbled over a rock.|他被石頭絆到。\n\
stun|The news stunned us all.|這消息震驚我們所有人。\n\
stunning|The view was stunning.|景色美得驚人。\n\
stunt|He does his own stunts.|他親自做特技。\n\
stupid|I made a stupid mistake.|我犯了愚蠢的錯。\n\
stupidity|I can't believe his stupidity.|我不敢相信他這麼笨。\n\
sturdy|The table is old but sturdy.|這桌子老舊但堅固。\n\
stutter|He stutters when he is nervous.|他緊張時會口吃。\n\
style|I like your hair style.|我喜歡你的髮型。\n\
stylish|She wears stylish clothes.|她穿著時髦。\n\
stylist|My hair stylist is on vacation.|我的髮型師在度假。\n\
subconscious|Dreams come from the subconscious mind.|夢來自潛意識。\n\
subconsciously|Ads affect us subconsciously.|廣告在潛意識中影響我們。\n\
subdue|The police subdued the thief.|警方制伏小偷。\n\
subject|The prices are subject to change.|價格可能變動。|Let's change the subject.|我們換個話題。\n\
subjective|Beauty is subjective.|美是主觀的。\n\
submarine|The submarine dived under the ice.|潛水艇潛入冰層下。\n\
submit|Submit your report by Friday.|星期五前交報告。\n\
subordinate|He treats his subordinates well.|他善待下屬。\n\
subscribe|I subscribe to several magazines.|我訂閱了幾本雜誌。\n\
subscription|My subscription ends in June.|我的訂閱六月到期。\n\
subsequent|Subsequent to the accident, new rules were made.|意外之後，訂定了新規定。|The error was fixed in subsequent versions.|這個錯誤在後來的版本修正了。\n\
subsequently|He was arrested and subsequently released.|他被捕，隨後獲釋。\n\
subside|The pain finally subsided.|疼痛終於減輕。\n\
subsidize|The government subsidizes public transport.|政府補貼大眾運輸。\n\
subsidy|Farmers receive government subsidies.|農民領政府補貼。\n\
subsistence|They live by subsistence farming.|他們靠自給農業維生。\n\
substance|The factory uses dangerous substances.|這工廠使用危險物質。\n\
substantial|He earns a substantial income.|他收入可觀。\n\
substantially|Sales have substantially increased.|銷售大幅增加。\n\
substitute|You can substitute honey for sugar.|你可以用蜂蜜代替糖。|Nothing is a substitute for hard work.|沒有什麼能取代努力。\n\
substitution|The coach made a substitution.|教練換人上場。\n\
subtle|There is a subtle difference.|有細微的差別。\n\
subtract|Subtract two from ten.|十減二。\n\
subtropical|Taiwan has a subtropical climate.|臺灣有亞熱帶氣候。\n\
suburb|They live in the suburbs of Taipei.|他們住在臺北郊區。\n\
suburban|They live in a suburban area.|他們住在郊區。\n\
subway|She takes the subway to work.|她搭地鐵上班。\n\
succeed|She succeeded in passing the exam.|她成功通過考試。|He succeeded his father as king.|他繼承父親成為國王。\n\
success|The key to success is hard work.|成功的關鍵是努力。|The party was a great success.|派對非常成功。\n\
successful|She was successful in finding a job.|她成功找到工作。|He runs a successful business.|他經營成功的事業。\n\
successfully|She successfully completed the course.|她成功完成課程。\n\
succession|He won three games in succession.|他連贏三場比賽。\n\
successive|It rained on three successive days.|連續下了三天雨。\n\
successor|She is the successor to the CEO.|她是執行長的接班人。\n\
such|I like outdoor sports, such as hiking and surfing.|我喜歡戶外運動，像是健行和衝浪。|It was such a hot day that we stayed inside.|天氣熱到我們待在室內。\n\
suck|The baby is sucking his thumb.|嬰兒在吸拇指。\n\
sudden|All of a sudden, the lights went out.|突然間，燈熄了。\n\
suddenly|The car stopped suddenly.|車子突然停下。\n\
sue|He sued the company for damages.|他控告那家公司要求賠償。|The singer threatened to sue the newspaper.|那位歌手揚言要告報社。\n\
suffer|My grandfather suffers from back pain.|我爺爺有背痛的毛病。|The company suffered heavy losses last year.|這家公司去年損失慘重。\n\
suffering|War causes great suffering.|戰爭帶來巨大苦難。\n\
sufficient|We have sufficient food for everyone.|我們有足夠的食物給每個人。|One hour is not sufficient to finish the exam.|一小時不夠寫完考試。\n\
suffocate|The fish suffocated without water.|魚離水窒息而死。\n\
sugar|I don't take sugar in my coffee.|我的咖啡不加糖。\n\
sugarcane|Sugar is made from sugarcane.|糖由甘蔗製成。\n\
suggest|I suggest that we leave early.|我建議我們早點離開。|She suggested taking a taxi.|她建議搭計程車。\n\
suggestion|He made a suggestion about the menu.|他對菜單提出建議。|At her suggestion, we took the train.|在她的建議下，我們搭火車。\n\
suicidal|People with suicidal thoughts need help and support.|有輕生念頭的人需要幫助與支持。\n\
suicide|The town set up a suicide prevention hotline.|這鎮設立了自殺防治專線。\n\
suit|That color suits you.|那個顏色適合你。|The course is suited to beginners.|這門課適合初學者。\n\
suitability|They tested her suitability for the job.|他們測試她是否適任。\n\
suitable|This movie is suitable for children.|這部電影適合兒童觀看。|I need something suitable to wear.|我需要適合穿的衣服。\n\
suitably|She was suitably dressed for the interview.|她面試穿著得體。\n\
suitcase|She packed her suitcase last night.|她昨晚打包行李箱。\n\
suite|They stayed in the presidential suite.|他們住總統套房。\n\
sum|He paid a large sum of money for the painting.|他花了一大筆錢買那幅畫。|To sum up, exercise is good for you.|總而言之，運動對你有益。\n\
summarize|Please summarize the article.|請摘要這篇文章。\n\
summary|Write a summary of the story.|寫一篇故事摘要。\n\
summer|We go swimming in summer.|我們夏天去游泳。\n\
summit|They reached the summit at dawn.|他們黎明時登頂。\n\
summon|He was summoned to court.|他被傳喚出庭。\n\
sun|Don't sit in the sun too long.|別在太陽下坐太久。\n\
sunday|We have a test on Sunday.|我們星期日有考試。\n\
sunglass|She is wearing sunglasses.|她戴著太陽眼鏡。\n\
sunlight|Keep the medicine out of direct sunlight.|藥品避免陽光直射。\n\
sunny|It is sunny and warm today.|今天晴朗又溫暖。\n\
sunset|We watched the sunset on the beach.|我們在海灘看日落。\n\
sunshine|We sat in the warm sunshine.|我們坐在溫暖的陽光下。\n\
super|The movie was super funny.|那部電影超好笑。\n\
superb|The food was superb.|食物棒極了。\n\
superficial|He has only a superficial knowledge of it.|他對此只有粗淺的了解。\n\
superficially|The two cases are superficially similar.|兩個案例表面上相似。\n\
superfluous|Cut the superfluous words.|刪掉多餘的字。\n\
superhero|My son loves superhero movies.|我兒子愛超級英雄電影。\n\
superhuman|It took superhuman effort.|這需要超人的努力。\n\
superintendent|The superintendent visited the school.|督學參訪學校。\n\
superior|This computer is superior to the old one.|這台電腦比舊的好。|He thinks he is superior to others.|他自以為高人一等。\n\
superiority|He has a sense of superiority.|他有優越感。\n\
supermarket|She buys food at the supermarket.|她在超市買食物。\n\
superstition|It is just an old superstition.|那只是古老的迷信。\n\
superstitious|She is superstitious about numbers.|她對數字很迷信。\n\
supervise|She supervises ten workers.|她管理十名員工。\n\
supervision|Children need adult supervision.|孩子需要大人監督。\n\
supervisor|I'll ask my supervisor.|我會問我的主管。\n\
supper|What's for supper?|晚餐吃什麼？\n\
supplement|She takes vitamins as a supplement to her diet.|她吃維他命補充飲食。|He supplements his income by teaching at night.|他晚上教書貼補收入。\n\
supplier|The company is a supplier of medical goods.|這公司是醫療用品供應商。\n\
supply|The river supplies the city with water.|這條河供應城市用水。|Rice is in short supply.|米供應短缺。\n\
support|My parents support me in my decision.|我爸媽支持我的決定。|She works hard to support her family.|她努力工作養家。\n\
supporter|He is a strong supporter of the plan.|他強力支持這計畫。\n\
supportive|My parents are very supportive.|我爸媽很支持我。\n\
suppose|You are supposed to be in class now.|你現在應該在上課。|I suppose that he is right.|我想他是對的。\n\
supposedly|The castle is supposedly haunted.|據說這城堡鬧鬼。\n\
suppress|He suppressed a smile.|他忍住笑意。\n\
suppression|They protested the suppression of free speech.|他們抗議壓制言論自由。\n\
supreme|The Supreme Court made its decision.|最高法院作出判決。\n\
sure|I'm not sure about the answer.|我不確定答案。|Make sure to lock the door.|務必鎖門。\n\
surely|Surely you remember him.|你一定記得他吧。\n\
surf|He spends hours surfing the Internet.|他花好幾小時上網。\n\
surface|Only a small part of the ice is above the surface of the water.|只有一小部分冰露出水面。|On the surface, they look happy.|表面上他們看起來很幸福。\n\
surge|There was a surge in demand.|需求激增。\n\
surgeon|The surgeon performed the operation.|外科醫生動了手術。\n\
surgery|He had surgery on his heart.|他動了心臟手術。|It took her months to recover from surgery.|她手術後花了好幾個月恢復。\n\
surgical|Doctors wear surgical masks.|醫生戴外科口罩。\n\
surname|Chen is a common surname in Taiwan.|陳是臺灣常見的姓。\n\
surpass|The result surpassed our expectations.|結果超出我們的預期。\n\
surplus|The country has a food surplus.|該國糧食過剩。\n\
surprise|To my surprise, he said yes.|令我驚訝的是他答應了。|She was surprised at the news.|她對消息感到驚訝。\n\
surprised|I was surprised to see him.|看到他我很驚訝。|She was surprised at the price.|她對價格感到驚訝。\n\
surprising|It is not surprising that he failed.|他失敗並不意外。\n\
surprisingly|The test was surprisingly easy.|這考試出乎意料地簡單。\n\
surrender|The soldiers surrendered to the enemy.|士兵向敵人投降。\n\
surround|The house is surrounded by tall trees.|房子四周都是大樹。|Reporters surrounded the actor at the airport.|記者在機場包圍了那位演員。\n\
surroundings|She got used to her new surroundings.|她習慣了新環境。\n\
surveillance|The area is under video surveillance.|這區域有監視錄影。\n\
survey|The survey of 500 students shows that most like music.|針對五百名學生的調查顯示大多數喜歡音樂。|The company conducted a survey on eating habits.|公司做了一項飲食習慣的調查。\n\
survival|The birds are fighting for survival.|這些鳥正為生存奮鬥。|The survival of the species depends on us.|這個物種的存續靠我們。\n\
survive|He survived the plane crash.|他在空難中生還。|Camels can survive on little water.|駱駝靠少量的水就能存活。\n\
survivor|He was the only survivor of the crash.|他是墜機唯一的生還者。\n\
susceptible|Young children are susceptible to colds.|幼兒容易感冒。\n\
suspect|The police suspect him of stealing the money.|警方懷疑他偷錢。|I suspect that she is not telling the truth.|我懷疑她沒說實話。\n\
suspend|He was suspended from school for a week.|他被停學一週。\n\
suspense|The film kept us in suspense.|這部電影讓我們提心吊膽。\n\
suspension|The suspension of the service caused problems.|服務暫停造成了問題。\n\
suspicion|He is under suspicion of theft.|他涉嫌偷竊。\n\
suspicious|I'm suspicious of his motives.|我懷疑他的動機。\n\
suspiciously|A man was acting suspiciously.|有個男子行跡可疑。\n\
sustain|He sustained serious injuries.|他受了重傷。\n\
sustainable|We need sustainable development.|我們需要永續發展。\n\
swallow|He swallowed the pill with water.|他配水吞藥。\n\
swamp|I'm swamped with work this week.|我這週工作忙翻了。\n\
swampy|The land is low and swampy.|這地低窪多沼澤。\n\
swan|The film was his swan song.|這部電影是他的告別作。\n\
swap|I swapped seats with him.|我和他換座位。\n\
swarm|A swarm of bees flew over us.|一群蜜蜂飛過我們上方。\n\
sway|The trees swayed in the wind.|樹在風中搖曳。\n\
swear|He swore to tell the truth.|他發誓說實話。\n\
sweat|He was covered in sweat.|他滿身大汗。\n\
sweater|Grandma knitted a sweater for me.|奶奶幫我織了一件毛衣。\n\
sweaty|His hands were sweaty.|他手冒汗。\n\
sweep|A flu swept through the school.|流感席捲整個學校。\n\
sweet|The cake is too sweet for me.|這蛋糕對我太甜。\n\
sweeten|She sweetened the tea with honey.|她用蜂蜜使茶變甜。\n\
sweetness|Add honey for sweetness.|加蜂蜜增加甜味。\n\
swell|My ankle began to swell.|我的腳踝開始腫起來。\n\
swift|He gave a swift reply.|他迅速回覆。\n\
swiftly|The police acted swiftly.|警方迅速行動。\n\
swim|He swam across the river.|他游過那條河。|We went swimming yesterday.|我們昨天去游泳。\n\
swimmer|She is a strong swimmer.|她很會游泳。\n\
swimsuit|Don't forget your swimsuit.|別忘了你的泳衣。\n\
swing|The door swung open.|門盪開了。\n\
swipe|Swipe your card to open the door.|刷卡開門。\n\
swirl|Dust swirled around us.|塵土在我們周圍飛旋。\n\
switch|She switched from coffee to tea.|她從喝咖啡改喝茶。|Please switch off the lights.|請關燈。\n\
swoon|Fans swooned over the singer.|粉絲為那歌手神魂顛倒。\n\
sword|Technology is a double-edged sword.|科技是雙面刃。\n\
syllable|The stress is on the second syllable.|重音在第二音節。\n\
syllabus|The teacher handed out the syllabus.|老師發教學大綱。\n\
symbol|The dove is a symbol of peace.|鴿子是和平的象徵。|Red is a symbol of good luck in China.|紅色在中國象徵好運。\n\
symbolic|The gift has symbolic meaning.|這禮物有象徵意義。\n\
symbolize|White symbolizes purity.|白色象徵純潔。\n\
symmetry|The symmetry of the building is beautiful.|這建築的對稱很美。\n\
sympathetic|She was sympathetic to his problems.|她同情他的困難。\n\
sympathetically|She listened sympathetically.|她同情地聽著。\n\
sympathize|I sympathize with your problem.|我同情你的困難。\n\
sympathy|I have great sympathy for the victims.|我很同情受害者。\n\
symphony|The orchestra played a symphony.|樂團演奏了交響曲。\n\
symptom|A cough is a common symptom of a cold.|咳嗽是感冒常見的症狀。|If symptoms appear, see a doctor at once.|若出現症狀，立刻去看醫生。\n\
syndrome|The boy was born with Down syndrome.|那男孩患有唐氏症。\n\
synonym|\"Big\" is a synonym for \"large.\"|big 是 large 的同義字。\n\
synthesis|His music is a synthesis of East and West.|他的音樂融合東西方。\n\
synthetic|The shirt is made of synthetic fibers.|這襯衫是合成纖維做的。\n\
syrup|He put maple syrup on the pancakes.|他在鬆餅上淋楓糖漿。\n\
system|The city has a good public transport system.|這座城市有完善的大眾運輸系統。|The digestive system breaks down food.|消化系統分解食物。\n\
systematic|We need a systematic approach.|我們需要有系統的方法。\n\
systematically|They systematically collected the data.|他們有系統地收集資料。\n\
table|They sat at the table.|他們坐在桌邊。\n\
tablecloth|She put a clean tablecloth on the table.|她在桌上鋪乾淨桌布。\n\
tablespoon|Add two tablespoons of oil.|加兩大匙油。\n\
tablet|Take two tablets after meals.|飯後吃兩顆藥。\n\
tabloid|The tabloid printed his photo.|小報刊登他的照片。\n\
taboo|Death is a taboo subject here.|死亡在這裡是禁忌話題。\n\
tackle|We must tackle the problem now.|我們必須現在處理問題。\n\
tactic|They used scare tactics to win votes.|他們用恐嚇手段贏得選票。\n\
tag|Check the price tag.|看一下價格標籤。\n\
tail|The dog wagged its tail happily.|那隻狗開心地搖尾巴。\n\
tailor|The course is tailored to your needs.|這課程依你的需求設計。\n\
take|It took me an hour to get there.|我花了一小時到那裡。|She took care of her sick mother.|她照顧生病的媽媽。\n\
takeaway|We ordered a Chinese takeaway.|我們點中式外帶。\n\
tale|He told us a tale of adventure.|他跟我們講冒險故事。\n\
talent|He has a talent for music.|他有音樂天分。|The show gives young people a chance to show their talents.|這個節目讓年輕人有機會展現才華。\n\
talented|She is a talented artist.|她是有才華的藝術家。\n\
talk|I need to talk to you about something.|我有事要跟你談。|He talked me into joining.|他說服我加入。\n\
talkative|He is talkative in class.|他上課很愛說話。\n\
tall|He is six feet tall.|他身高六呎。\n\
tame|The deer in the park are quite tame.|公園裡的鹿很溫馴。\n\
tan|She got a tan at the beach.|她在海灘曬黑了。\n\
tangerine|We eat tangerines during Chinese New Year.|我們過年吃橘子。\n\
tangible|The plan brought tangible benefits.|計畫帶來實質好處。\n\
tangle|My hair is in a tangle.|我的頭髮打結了。\n\
tank|The fish tank is full.|魚缸滿了。\n\
tap|Someone tapped me on the shoulder.|有人輕拍我的肩膀。|You can tap your card on the machine to pay.|你可以把卡片輕觸機器付款。\n\
tape|He taped the note to the door.|他把紙條貼在門上。\n\
tar|The road is covered with tar.|這條路鋪了柏油。\n\
target|The company missed its sales target.|公司未達銷售目標。|The website was the target of an attack.|這個網站是攻擊目標。\n\
tariff|They imposed a tariff on imported steel.|他們對進口鋼鐵課關稅。\n\
task|My first task is to clean the kitchen.|我的第一項工作是清理廚房。|He was given the task of feeding the dogs.|他被交付餵狗的工作。\n\
taste|The soup tastes of garlic.|湯有大蒜味。|She has good taste in music.|她的音樂品味很好。\n\
tasteful|The room is simple but tasteful.|房間簡單但有品味。\n\
tasteless|The soup is tasteless.|這湯沒味道。\n\
tasty|The soup is very tasty.|這湯很好喝。\n\
tattered|He wore tattered clothes.|他穿破爛的衣服。\n\
tattoo|He got a tattoo on his arm.|他在手臂上刺青。\n\
tax|The government put a tax on sugar.|政府對糖課稅。|He pays high taxes.|他繳很多稅。\n\
taxation|The government raised taxation on cars.|政府提高汽車稅。\n\
taxi|We took a taxi to the hotel.|我們搭計程車去飯店。\n\
tea|Would you like a cup of tea?|要喝杯茶嗎？\n\
teach|He teaches English to adults.|他教成人英文。|My father taught me to drive.|爸爸教我開車。\n\
teacher|Our English teacher is very patient.|我們的英文老師很有耐心。\n\
team|She is on the volleyball team.|她是排球隊的一員。\n\
teammate|He passed the ball to his teammate.|他把球傳給隊友。\n\
teamwork|Success depends on teamwork.|成功取決於團隊合作。\n\
teapot|She poured tea from the teapot.|她從茶壺倒茶。\n\
tear|Her eyes were filled with tears.|她眼裡滿是淚水。|He tore the letter into pieces.|他把信撕成碎片。\n\
tease|They teased him about his haircut.|他們取笑他的髮型。\n\
tech|She works for a tech company.|她在科技公司工作。\n\
technical|We had some technical problems.|我們遇到技術問題。\n\
technically|It is technically possible.|技術上可行。\n\
technician|The technician repaired the machine.|技術人員修好機器。\n\
technique|He taught us a technique for remembering new words.|他教我們一個記新單字的技巧。|This technique is widely used in cooking.|這種技巧廣泛用在烹飪上。\n\
technological|Technological advances have changed our lives.|科技進步改變了我們的生活。\n\
technology|New technology is changing our lives.|新科技正在改變我們的生活。\n\
tedious|It is a long and tedious job.|這工作又長又乏味。\n\
teen|The program helps teens in trouble.|這計畫幫助有困難的青少年。\n\
teenage|They have a teenage son.|他們有個十幾歲的兒子。\n\
teenager|Many teenagers use social media.|許多青少年使用社群媒體。\n\
teens|He started writing songs in his teens.|他十幾歲就開始寫歌。\n\
telecommunication|He works in telecommunications.|他在電信業工作。\n\
telecommunications|He works in telecommunications.|他在電信業工作。\n\
telegram|He sent her a telegram.|他發電報給她。\n\
telegraph|The telegraph changed communication.|電報改變了通訊方式。\n\
telephone|She is on the telephone.|她在講電話。\n\
telescope|He looked at the moon through a telescope.|他用望遠鏡看月亮。\n\
televise|The game was televised live.|比賽由電視直播。\n\
television|He watches television every night.|他每晚看電視。\n\
tell|Can you tell the difference between them?|你能分辨它們的差別嗎？|He told me about his trip.|他告訴我旅行的事。\n\
teller|The fortune teller looked at her palm.|算命師看她的手相。\n\
temper|He lost his temper and shouted.|他發脾氣大吼。\n\
temperament|She has a calm temperament.|她性情沉穩。\n\
temperature|The nurse took my temperature.|護理師量我的體溫。\n\
temple|People go to the temple to pray.|人們去廟裡拜拜。\n\
tempo|The song has a fast tempo.|這首歌節奏很快。\n\
temporarily|The museum is temporarily closed.|博物館暫時關閉。\n\
temporary|She found a temporary job.|她找到一份臨時工作。\n\
tempt|The low price tempted me to buy it.|低價誘使我買了它。\n\
temptation|I couldn't resist the temptation to eat it.|我忍不住吃了它。\n\
tenant|The tenant pays rent every month.|房客每月付房租。\n\
tend|People tend to eat more when they are stressed.|人在壓力大時往往會吃得比較多。|She tends to be shy around strangers.|她在陌生人面前往往很害羞。\n\
tendency|He has a tendency to talk too fast.|他往往說話太快。|There is a growing tendency toward smaller families.|小家庭的趨勢日益明顯。\n\
tender|The meat is very tender.|這肉很嫩。\n\
tenderly|She held the baby tenderly.|她溫柔地抱著嬰兒。\n\
tenfold|Sales increased tenfold.|銷售增加十倍。\n\
tennis|They play tennis on weekends.|他們週末打網球。\n\
tense|The atmosphere was tense.|氣氛很緊張。\n\
tension|The tension between them grew.|他們之間的緊張升高。\n\
tent|We put up our tent by the lake.|我們在湖邊搭帳篷。\n\
tentative|We made tentative plans.|我們定了暫時的計畫。\n\
tentatively|The meeting is tentatively planned for May.|會議暫定五月舉行。\n\
term|In terms of price, this one is better.|就價格來說，這個比較好。|In the long term, exercise will pay off.|長期來看，運動會有回報。\n\
terminal|The bus leaves from Terminal 2.|巴士從第二航廈出發。\n\
terminate|The company terminated his contract.|公司終止他的合約。\n\
terminology|I don't understand the medical terminology.|我不懂醫學術語。\n\
terrace|We had coffee on the terrace.|我們在露臺喝咖啡。\n\
terrible|I made a terrible mistake.|我犯了嚴重的錯誤。\n\
terribly|I'm terribly sorry for being late.|非常抱歉我遲到了。\n\
terrific|You look terrific!|你看起來棒極了！\n\
terrified|She is terrified of spiders.|她非常怕蜘蛛。\n\
terrify|Heights terrify me.|高處讓我害怕。\n\
terrifying|It was a terrifying experience.|那是可怕的經驗。\n\
territorial|Cats are territorial animals.|貓是有領域性的動物。\n\
territory|Dogs mark their territory.|狗會標示地盤。\n\
terror|People ran away in terror.|人們驚恐地逃跑。\n\
terrorism|Many countries fight against terrorism.|許多國家對抗恐怖主義。\n\
terrorist|Many people died in the terrorist attack.|許多人死於那場恐怖攻擊。\n\
test|We have a math test tomorrow.|我們明天有數學考試。\n\
testament|The building is a testament to their skill.|這建築證明了他們的技術。\n\
testify|She testified against him in court.|她在法庭上作證指控他。\n\
testimony|She gave testimony in court.|她在法庭作證。\n\
text|I'll text you when I arrive.|我到了傳訊息給你。\n\
textbook|Open your textbook to page 20.|課本翻到第二十頁。\n\
textile|The town had a large textile industry.|這鎮曾有龐大的紡織業。\n\
texture|The cloth has a soft texture.|這布質地柔軟。\n\
than|He is taller than his father.|他比他爸爸高。\n\
thank|Thank you for your help.|謝謝你的幫忙。|Thanks to you, I passed.|多虧你，我及格了。\n\
thankful|I'm thankful for your help.|感謝你的幫忙。\n\
thankfully|Thankfully, no one was hurt.|幸好沒人受傷。\n\
that|I am sure that he will come.|我確定他會來。\n\
the|The more you practice, the better you get.|你越練習就越進步。\n\
theater|The movie theater is full tonight.|今晚電影院客滿。\n\
theatrical|It was a fine theatrical performance.|那是精彩的戲劇演出。\n\
theft|He was arrested for theft.|他因偷竊被捕。\n\
theme|The theme of the story is friendship.|這個故事的主題是友誼。|We visited a theme park during the holiday.|我們假期去了主題樂園。\n\
then|Turn left, and then go straight.|左轉，然後直走。\n\
theology|He studied theology in Rome.|他在羅馬讀神學。\n\
theoretical|He has only theoretical knowledge.|他只有理論知識。\n\
theorize|Scientists theorize about the cause.|科學家推論原因。\n\
theory|There are many theories about how life began.|關於生命如何開始有很多理論。|In theory, the plan should work.|理論上這個計畫應該可行。\n\
therapeutic|Gardening can be therapeutic.|園藝可以療癒人心。\n\
therapist|She works with a physical therapist.|她接受物理治療師治療。\n\
therapy|He needs physical therapy after the accident.|他意外後需要物理治療。\n\
there|There is a cat on the roof.|屋頂上有隻貓。\n\
thereafter|He left in May and died soon thereafter.|他五月離開，不久後就過世。\n\
thereby|He exercised daily, thereby losing weight.|他每天運動，因而瘦了。\n\
therefore|He was sick; therefore, he stayed home.|他生病了，因此待在家。\n\
thermal|He wore thermal underwear.|他穿保暖內衣。\n\
thermometer|The thermometer reads 38 degrees.|溫度計顯示 38 度。\n\
these|He is very busy these days.|他最近很忙。\n\
thesis|He wrote his thesis on art.|他的論文寫藝術。\n\
thick|They stayed friends through thick and thin.|他們同甘共苦，一直是朋友。\n\
thickly|Spread the butter thickly.|把奶油塗厚一點。\n\
thickness|The ice is ten centimeters in thickness.|冰厚十公分。\n\
thief|The police caught the thief.|警察抓到小偷。\n\
thigh|He injured his left thigh.|他左大腿受傷。\n\
thin|The ice is too thin to walk on.|冰太薄，不能走在上面。\n\
thing|I have many things to do.|我有很多事要做。\n\
think|What do you think of the movie?|你覺得這部電影如何？|I'm thinking about moving.|我在考慮搬家。\n\
third|Two thirds of the students are girls.|三分之二的學生是女生。\n\
thirst|He has a thirst for knowledge.|他渴求知識。\n\
thirsty|I'm thirsty after running.|我跑步後口渴。\n\
this|I have never seen anything like this.|我從沒看過像這樣的東西。\n\
thorn|Roses have thorns.|玫瑰有刺。\n\
thorough|The doctor did a thorough checkup.|醫生做了徹底的檢查。\n\
thoroughly|Wash the vegetables thoroughly.|徹底洗淨蔬菜。\n\
those|God helps those who help themselves.|天助自助者。\n\
though|She went to school even though she was sick.|儘管生病，她還是去上學。\n\
thought|She was lost in thought.|她陷入沉思。|Give some thought to your future.|好好想想你的未來。\n\
thoughtful|It was thoughtful of you to call.|你打電話來真體貼。\n\
thoughtfully|He nodded thoughtfully.|他若有所思地點頭。\n\
thousand|Thousands of fans waited outside.|數千名粉絲在外面等。\n\
thread|I need a needle and thread.|我需要針線。\n\
threat|Climate change is a threat to polar bears.|氣候變遷對北極熊是個威脅。|Many species are under threat of extinction.|許多物種面臨絕種的威脅。\n\
threaten|Pollution threatens the lives of many animals.|污染威脅到許多動物的生命。|He threatened to call the police.|他威脅要報警。\n\
threshold|She is on the threshold of success.|她即將成功。\n\
thrift|She bought the coat at a thrift shop.|她在二手店買這外套。\n\
thrill|The kids were thrilled with the gifts.|孩子們收到禮物很興奮。\n\
thriller|I watched a crime thriller last night.|我昨晚看了犯罪驚悚片。\n\
thrilling|It was a thrilling game.|那是刺激的比賽。\n\
thrive|Children thrive on love and care.|孩子在愛與照顧中茁壯。|The business is thriving.|生意蒸蒸日上。\n\
throat|He cleared his throat and began to speak.|他清了清喉嚨開始說話。\n\
throne|The king came to the throne at 20.|國王二十歲登基。\n\
through|The train went through a tunnel.|火車穿過隧道。\n\
throughout|The shop is open throughout the year.|這家店全年營業。|He is famous throughout the country.|他全國知名。\n\
throw|He threw the ball to me.|他把球丟給我。|Don't throw away the box.|不要丟掉盒子。\n\
thrust|He thrust the money into my hand.|他把錢塞到我手裡。\n\
thumb|As a rule of thumb, drink eight glasses of water a day.|根據經驗法則，一天要喝八杯水。\n\
thunder|The thunder scared the dog.|雷聲嚇到了狗。\n\
thunderstorm|A thunderstorm is coming this afternoon.|今天下午會有雷雨。\n\
thursday|We have a test on Thursday.|我們星期四有考試。\n\
thus|He missed the bus and thus was late.|他錯過公車，因此遲到。\n\
tick|The clock is ticking.|時鐘滴答作響。\n\
ticket|I bought two tickets for the show.|我買了兩張表演的票。\n\
tickle|He tickled the baby's feet.|他搔寶寶的腳。\n\
tide|The tide is coming in.|正在漲潮。\n\
tidy|Please tidy up your room.|請整理你的房間。\n\
tie|He tied the dog to a tree.|他把狗綁在樹上。|The game ended in a tie.|比賽平手。\n\
tiger|Tigers are in danger of dying out.|老虎有滅絕的危險。\n\
tight|These shoes are too tight for me.|這雙鞋對我來說太緊。|We have a tight schedule this week.|我們這週行程很緊湊。\n\
tighten|He tightened his belt.|他勒緊皮帶。\n\
tightly|Hold on tightly.|抓緊了。\n\
tile|The bathroom floor is covered with tiles.|浴室地板鋪著磁磚。\n\
till|I'll wait here till you come back.|我會在這裡等到你回來。\n\
tilt|She tilted her head to one side.|她歪著頭。\n\
timber|The forest was cut down for timber.|這片森林被砍伐取木材。\n\
time|It's time to go to bed.|該睡覺了。|We had a good time at the party.|我們在派對玩得很開心。\n\
timeless|It is a timeless classic.|這是永恆的經典。\n\
timely|Thank you for your timely help.|謝謝你及時的幫忙。\n\
timer|Set the timer for ten minutes.|把計時器設為十分鐘。\n\
timetable|Check the train timetable first.|先查火車時刻表。\n\
timid|She is timid with strangers.|她對陌生人很膽怯。\n\
timing|Your timing is perfect.|你時機抓得剛剛好。\n\
tin|He opened a tin of sardines.|他開了一罐沙丁魚。\n\
tiny|The baby has tiny hands.|寶寶的手很小。\n\
tip|She gave me a tip on saving money.|她教我省錢訣竅。|His name is on the tip of my tongue.|他的名字我就在嘴邊想不起來。\n\
tiptoe|He walked on tiptoe.|他踮腳走路。\n\
tire|I am tired of waiting.|我等得不耐煩了。\n\
tired|I'm tired of waiting.|我等得不耐煩了。\n\
tiredness|Tiredness causes accidents.|疲勞造成意外。\n\
tiresome|It is a tiresome task.|這是煩人的工作。\n\
tissue|Could you pass me a tissue?|可以遞張面紙給我嗎？\n\
title|What is the title of the book?|這本書的書名是什麼？\n\
to|I look forward to seeing you.|我期待見到你。\n\
toast|Let's propose a toast to the couple.|讓我們為新人乾杯。\n\
tobacco|Tobacco advertising is banned.|菸草廣告被禁止。\n\
today|Today's young people love online games.|現今年輕人愛玩線上遊戲。\n\
toddler|The toddler is learning to talk.|幼兒正在學說話。\n\
toe|He was wet from head to toe.|他從頭濕到腳。\n\
tofu|Stinky tofu smells bad but tastes great.|臭豆腐聞起來臭但很好吃。\n\
together|Let's get together this weekend.|我們這週末聚一聚吧。\n\
toil|Farmers toil in the fields all day.|農夫整天在田裡辛勞。\n\
toilet|Don't forget to flush the toilet.|別忘了沖馬桶。\n\
token|Please accept this as a token of my thanks.|請收下這份代表謝意的心意。\n\
tolerable|The pain is tolerable.|這疼痛還能忍受。\n\
tolerance|We should show tolerance for different ideas.|我們應包容不同的想法。\n\
tolerant|She is tolerant of different opinions.|她能包容不同意見。\n\
tolerate|I won't tolerate such rude behavior.|我不會容忍這種無禮的行為。|Some plants can tolerate cold weather.|有些植物能耐寒。\n\
toll|Stress took its toll on her health.|壓力損害了她的健康。\n\
tomato|Tomatoes are rich in vitamins.|番茄富含維生素。\n\
tomb|We visit family graves on Tomb Sweeping Day.|我們清明節掃墓。\n\
tomorrow|The test is the day after tomorrow.|考試在後天。\n\
ton|The truck carries ten tons of sand.|卡車載十噸沙。\n\
tone|He spoke in an angry tone.|他用生氣的語氣說話。|The tone of the letter was friendly.|這封信的語氣很友善。\n\
tongue|English is my mother tongue.|英語是我的母語。\n\
tonight|What are you doing tonight?|你今晚要做什麼？\n\
too|He is too young to drive.|他年紀太小，不能開車。\n\
tool|A dictionary is a useful tool for learning.|字典是學習的好工具。\n\
tooth|Brush your teeth twice a day.|一天刷兩次牙。\n\
toothache|He went to the dentist because of a toothache.|他因牙痛去看牙醫。\n\
toothbrush|Change your toothbrush every three months.|每三個月換一次牙刷。\n\
toothpaste|I need to buy toothpaste.|我需要買牙膏。\n\
top|He stood on top of the hill.|他站在山頂。\n\
topic|Let's change the topic.|我們換個話題吧。\n\
topmost|The bird sat on the topmost branch.|鳥停在最高的樹枝上。\n\
topple|The tree toppled over in the storm.|樹在暴風雨中倒下。\n\
torch|She carried the Olympic torch.|她手持奧運聖火。\n\
torment|He was tormented by guilt.|他受罪惡感折磨。\n\
tornado|A tornado destroyed the town.|龍捲風摧毀了小鎮。\n\
torrent|The rain came down in torrents.|大雨傾盆而下。\n\
tortoise|A tortoise can live over 100 years.|陸龜可以活超過一百年。\n\
torture|Waiting for the results was torture.|等待結果真是折磨。\n\
toss|She tossed the ball to me.|她把球拋給我。|He tossed and turned all night.|他整晚翻來覆去。\n\
total|The bill came to a total of 900 dollars.|帳單總共九百元。|In total, ten people came.|總共來了十個人。\n\
totally|I totally agree with you.|我完全同意你。\n\
touch|Keep in touch with me.|和我保持聯絡。|We lost touch with each other.|我們彼此失聯了。\n\
tough|It's tough to work and study at the same time.|半工半讀很辛苦。|The teacher is tough on lazy students.|老師對懶惰的學生很嚴格。\n\
tour|They went on a tour of Europe.|他們去歐洲旅遊。|The band is on tour.|這個樂團正在巡迴。\n\
tourism|The island depends on tourism.|這島依賴觀光業。\n\
tourist|The town is full of tourists.|鎮上滿是觀光客。\n\
tournament|Our school won the tennis tournament.|我們學校贏得網球錦標賽。\n\
tow|His car was towed away.|他的車被拖走了。\n\
toward|She walked toward the door.|她朝門走去。|His attitude toward work has changed.|他對工作的態度改變了。\n\
towards|She walked towards the door.|她朝門口走去。\n\
towel|She dried her hair with a towel.|她用毛巾擦乾頭髮。\n\
tower|He towers over his classmates.|他比同學高出許多。\n\
town|She is out of town this week.|她這週不在城裡。\n\
townspeople|The townspeople welcomed him.|鎮民歡迎他。\n\
toxic|The factory released toxic waste.|這工廠排放有毒廢料。\n\
toxin|The liver removes toxins from the body.|肝臟排除體內毒素。\n\
toy|The baby is playing with a toy.|寶寶在玩玩具。\n\
trace|The custom can be traced back to the Tang dynasty.|這個習俗可以追溯到唐朝。|He disappeared without a trace.|他消失得無影無蹤。\n\
track|It's hard to keep track of time here.|在這裡很容易忘了時間。|You are on the right track.|你的方向是對的。\n\
tractor|The farmer drives a tractor.|農夫開拖拉機。\n\
trade|The two countries trade with each other.|兩國互相貿易。|He traded his bike for a guitar.|他用腳踏車換了一把吉他。\n\
trademark|The logo is a registered trademark.|這標誌是註冊商標。\n\
trader|The traders sold silk and spices.|商人販賣絲綢和香料。\n\
tradition|It is a tradition to eat moon cakes at this festival.|在這個節日吃月餅是傳統。|By tradition, the bride wears white.|依照傳統，新娘穿白色。\n\
traditional|They wore traditional clothes.|他們穿傳統服裝。\n\
traditionally|Red is traditionally a lucky color.|紅色傳統上是吉利的顏色。\n\
traffic|I was late because of heavy traffic.|我因塞車遲到。\n\
tragedy|The accident was a terrible tragedy.|這意外是可怕的悲劇。\n\
tragic|He died in a tragic accident.|他死於悲慘的意外。\n\
trail|We followed the trail through the forest.|我們沿著小徑穿過森林。\n\
train|She is training for the race.|她在為賽跑受訓。\n\
trainer|He hired a personal trainer.|他請了私人教練。\n\
training|The job requires special training.|這工作需要特殊訓練。\n\
trait|Honesty is one of her best traits.|誠實是她最好的特質之一。\n\
traitor|He was called a traitor to his country.|他被稱為叛國賊。\n\
trample|Don't trample on the flowers.|別踩花。\n\
trance|She stared as if in a trance.|她恍惚地凝視。\n\
tranquil|We sat by the tranquil lake.|我們坐在寧靜的湖邊。\n\
tranquility|I love the tranquility of the countryside.|我愛鄉間的寧靜。\n\
transaction|The bank records every transaction.|銀行記錄每筆交易。\n\
transcend|Music transcends language.|音樂超越語言。\n\
transcript|Please send us your school transcript.|請寄給我們你的成績單。\n\
transfer|She transferred to another school.|她轉學到別的學校。|You need to transfer from the bus to the train here.|你要在這裡從公車轉搭火車。\n\
transform|The old factory was transformed into a museum.|舊工廠被改造成博物館。|Smartphones have transformed the way we live.|智慧型手機改變了我們的生活方式。\n\
transformation|The city has undergone a transformation.|這城市經歷大改變。\n\
transit|The goods were damaged in transit.|貨物在運送中受損。\n\
transition|The transition to college can be hard.|過渡到大學可能很辛苦。\n\
translate|The book has been translated into 20 languages.|這本書已翻譯成二十種語言。|She translated the letter from French into English.|她把信從法文譯成英文。\n\
translation|I read the novel in translation.|我讀這小說的譯本。\n\
translator|She works as a freelance translator.|她是自由譯者。\n\
transmission|Masks help prevent the transmission of disease.|口罩有助防止疾病傳播。\n\
transmit|The disease is transmitted by mosquitoes.|這疾病由蚊子傳播。\n\
transparency|The public demands transparency.|大眾要求透明。\n\
transparent|The box is transparent.|這盒子是透明的。\n\
transplant|He needs a heart transplant.|他需要心臟移植。\n\
transport|The goods are transported by truck.|貨物用卡車運送。|Public transport in this city is excellent.|這座城市的大眾運輸很棒。\n\
transportation|Public transportation is convenient here.|這裡大眾運輸很方便。\n\
trap|They were trapped in the elevator for an hour.|他們被困在電梯一小時。|The mouse was caught in a trap.|老鼠被陷阱抓到。\n\
trash|Please take out the trash.|請把垃圾拿出去倒。\n\
trauma|She never recovered from the trauma.|她從未走出創傷。\n\
traumatic|The accident was a traumatic experience.|那意外是創傷經驗。\n\
travel|She traveled around the world by herself.|她獨自環遊世界。|Light travels faster than sound.|光傳播得比聲音快。\n\
traveler|She is an experienced traveler.|她是經驗豐富的旅行者。\n\
tray|The waiter carried a tray of drinks.|服務生端著一盤飲料。\n\
treasure|They searched for hidden treasure.|他們尋找隱藏的寶藏。\n\
treasurer|She was elected treasurer.|她被選為財務長。\n\
treasury|The money comes from the national treasury.|這筆錢來自國庫。\n\
treat|They treat me like family.|他們待我如家人。|He was treated for a broken leg.|他因斷腿接受治療。\n\
treatment|She is receiving treatment for back pain.|她正在接受背痛的治療。|There is no treatment for the disease.|這種病沒有治療方法。\n\
treaty|They signed a peace treaty.|他們簽訂和平條約。\n\
tree|He planted a tree in the garden.|他在花園種了一棵樹。\n\
treetop|Monkeys live in the treetops.|猴子住在樹梢。\n\
trek|They trekked through the jungle.|他們徒步穿越叢林。\n\
tremble|His hands trembled with fear.|他的手因害怕而顫抖。\n\
tremendous|She made tremendous progress.|她有極大的進步。\n\
tremendously|Your advice helped me tremendously.|你的建議對我幫助極大。\n\
tremor|We felt a slight tremor.|我們感到輕微震動。\n\
trench|The soldiers dug a trench.|士兵挖壕溝。\n\
trend|There is a growing trend toward online shopping.|網路購物的趨勢日益增加。|She always follows the latest fashion trends.|她總是跟隨最新的流行趨勢。\n\
trendy|It is a trendy cafe.|這是間時髦的咖啡館。\n\
trespass|Don't trespass on private land.|別擅闖私人土地。\n\
trial|He is on trial for murder.|他因謀殺受審。|We learn by trial and error.|我們從嘗試錯誤中學習。\n\
triangle|A triangle has three sides.|三角形有三個邊。\n\
tribal|The tribal leader welcomed the guests.|部落領袖歡迎客人。\n\
tribe|The tribe lives in the mountains.|這部落住在山裡。\n\
tribute|They paid tribute to the dead soldiers.|他們向陣亡士兵致敬。\n\
trick|The kids played a trick on their teacher.|孩子們捉弄老師。|He tricked me into giving him money.|他騙我給他錢。\n\
tricky|That is a tricky question.|那是棘手的問題。\n\
trifle|Don't waste time on trifles.|別把時間浪費在瑣事上。\n\
trigger|Stress can trigger headaches.|壓力會引發頭痛。\n\
trillion|The project cost over a trillion dollars.|這計畫花費超過一兆元。\n\
trim|He trimmed his beard.|他修剪鬍子。\n\
trip|They went on a trip to Japan.|他們去日本旅行。\n\
triple|Sales have tripled this year.|今年銷售成長為三倍。\n\
triumph|It was a triumph of hope over fear.|那是希望戰勝恐懼的時刻。|She finally triumphed over her illness.|她終於戰勝病魔。\n\
triumphant|The team made a triumphant return.|球隊凱旋歸來。\n\
trivial|Don't get angry over trivial things.|別為瑣事生氣。\n\
troop|The troops were sent to the border.|部隊被派到邊境。\n\
trophy|The captain lifted the trophy.|隊長舉起獎盃。\n\
tropic|The Tropic of Cancer passes through Chiayi.|北回歸線通過嘉義。\n\
tropical|Taiwan grows many tropical fruits.|臺灣種植許多熱帶水果。\n\
trouble|He got into trouble at school.|他在學校惹了麻煩。|I have trouble sleeping.|我睡不好。\n\
troublemaker|He is a troublemaker at school.|他是學校的搗蛋鬼。\n\
troublesome|I have a troublesome cough.|我有煩人的咳嗽。\n\
troupe|She joined a dance troupe.|她加入舞團。\n\
trouser|He has a hole in his trouser pocket.|他褲子口袋破了個洞。\n\
trousers|He bought a pair of trousers.|他買了一條長褲。\n\
trout|He caught two trout.|他釣到兩條鱒魚。\n\
truck|The garbage truck comes at seven.|垃圾車七點來。\n\
true|It is true that practice makes perfect.|熟能生巧是真的。|What is true of cats is not always true of dogs.|貓的情況不一定適用於狗。\n\
truly|He is a truly great leader.|他是真正偉大的領袖。\n\
trumpet|He likes to blow his own trumpet.|他喜歡自吹自擂。\n\
trunk|Put the bags in the trunk.|把袋子放進後車廂。\n\
trust|I put my trust in him.|我信任他。|You can trust her with the money.|你可以放心把錢交給她。\n\
trustee|She is a trustee of the museum.|她是博物館的董事。\n\
trustworthy|He is a trustworthy friend.|他是可信賴的朋友。\n\
truth|To tell the truth, I don't like it.|老實說，我不喜歡。|She told us the truth about the accident.|她告訴我們意外的真相。\n\
truthful|Be truthful with your parents.|對父母要誠實。\n\
truthfully|Please answer truthfully.|請據實回答。\n\
try|She tried to open the window.|她試著打開窗戶。|Why don't you try on this coat?|你何不試穿這件外套？\n\
tsunami|The earthquake caused a tsunami.|地震引發海嘯。\n\
tub|She ate a whole tub of ice cream.|她吃了一整桶冰淇淋。\n\
tube|She bought a tube of toothpaste.|她買了一條牙膏。\n\
tuberculosis|He died of tuberculosis.|他死於結核病。\n\
tuck|She tucked the child into bed.|她幫孩子蓋好被子。\n\
tuesday|We have a test on Tuesday.|我們星期二有考試。\n\
tug|The boy tugged at his mother's sleeve.|男孩拉扯媽媽的袖子。\n\
tuition|The tuition is too high.|學費太貴。\n\
tumble|He tumbled down the stairs.|他滾下樓梯。\n\
tumor|Doctors removed the tumor.|醫生切除了腫瘤。\n\
tuna|I had a tuna sandwich.|我吃了鮪魚三明治。\n\
tune|The piano is out of tune.|這臺鋼琴走音了。\n\
tunnel|The train went through a tunnel.|火車穿過隧道。\n\
turbulence|The plane hit turbulence.|飛機遇上亂流。\n\
turmoil|The country is in turmoil.|國家陷入動盪。\n\
turn|She turned down the offer.|她拒絕那個提議。|The rain turned into snow.|雨變成雪。\n\
turnout|Voter turnout was low.|投票率很低。\n\
turquoise|The turquoise water is beautiful.|碧綠的海水很美。\n\
turtle|Sea turtles lay eggs on the beach.|海龜在沙灘上產卵。\n\
tutor|She tutors him in math.|她教他數學。\n\
tuxedo|He wore a tuxedo to the party.|他穿燕尾服參加派對。\n\
tv|There is nothing good on TV.|電視上沒什麼好看的。\n\
twice|I brush my teeth twice a day.|我一天刷牙兩次。\n\
twig|The bird built its nest with twigs.|鳥用細枝築巢。\n\
twilight|We walked home at twilight.|我們在黃昏時走回家。\n\
twin|She has a twin sister.|她有個雙胞胎姊妹。\n\
twinkle|Stars twinkled in the sky.|星星在天上閃爍。\n\
twirl|The dancers twirled around the floor.|舞者在場中旋轉。\n\
twist|He twisted his ankle while playing basketball.|他打籃球時扭傷腳踝。|The road twists through the mountains.|道路蜿蜒穿過山間。\n\
two|She cut the cake in two.|她把蛋糕切成兩半。\n\
tycoon|He is a property tycoon.|他是房地產大亨。\n\
type|What type of music do you like?|你喜歡哪種音樂？\n\
typewriter|He wrote the novel on a typewriter.|他用打字機寫小說。\n\
typhoon|The typhoon hit Taiwan last night.|颱風昨晚侵襲臺灣。\n\
typical|It is typical of him to be late.|他遲到是常有的事。|This is a typical Taiwanese breakfast.|這是典型的台灣早餐。\n\
typically|The meeting typically lasts an hour.|會議通常持續一小時。\n\
typo|There is a typo on page two.|第二頁有錯字。\n\
tyrant|The people overthrew the tyrant.|人民推翻暴君。\n\
ugly|The argument turned ugly.|爭吵變得很難看。\n\
ulcer|He has a stomach ulcer.|他有胃潰瘍。\n\
ultimate|My ultimate goal is to be a doctor.|我的最終目標是當醫生。\n\
ultimately|Ultimately, the choice is yours.|最終選擇權在你。\n\
ultrasound|The ultrasound showed a healthy baby.|超音波顯示寶寶健康。\n\
ultraviolet|Sunscreen blocks ultraviolet rays.|防曬乳阻擋紫外線。\n\
umbrella|Take an umbrella with you.|帶把傘。\n\
unable|He was unable to attend the meeting.|他無法出席會議。\n\
unacceptable|Such behavior is unacceptable.|這種行為不可接受。\n\
unaccustomed|He is unaccustomed to the cold.|他不習慣寒冷。\n\
unaffected|The area was unaffected by the storm.|這區未受暴風雨影響。\n\
unanimous|The vote was unanimous.|投票一致通過。\n\
unanimously|They unanimously agreed to the plan.|他們一致同意計畫。\n\
unanswered|Many questions remain unanswered.|許多問題仍沒答案。\n\
unattended|Don't leave your bags unattended.|別讓行李無人看管。\n\
unattractive|The offer is unattractive to buyers.|這條件對買家沒吸引力。\n\
unavoidable|The delay was unavoidable.|延誤無法避免。\n\
unaware|He was unaware of the danger.|他沒察覺危險。\n\
unbearable|The heat was unbearable.|熱得難以忍受。\n\
unbelievable|The price is unbelievable.|這價格令人難以置信。\n\
unbiased|I need an unbiased opinion.|我需要公正的意見。\n\
unborn|Smoking harms the unborn baby.|吸菸傷害胎兒。\n\
uncertain|Our future is uncertain.|我們的未來不確定。\n\
unchanged|Prices remain unchanged.|價格維持不變。\n\
unchecked|The disease spread unchecked.|疾病不受控制地傳播。\n\
uncle|My uncle runs a small shop.|我叔叔經營一家小店。\n\
unclear|The cause is still unclear.|原因仍不清楚。\n\
uncomfortable|I feel uncomfortable in these shoes.|我穿這雙鞋不舒服。\n\
uncommon|It is not uncommon to see snow here.|在這裡看到雪並不罕見。\n\
unconditional|A mother's love is unconditional.|母愛是無條件的。\n\
unconsciously|He unconsciously touched his hair.|他不自覺摸頭髮。\n\
unconventional|She has an unconventional lifestyle.|她的生活方式很另類。\n\
unconvincing|His excuse was unconvincing.|他的藉口沒說服力。\n\
uncooked|Don't eat uncooked meat.|別吃生肉。\n\
uncover|Police uncovered the truth.|警方揭開真相。\n\
undeniable|It is an undeniable fact.|這是不可否認的事實。\n\
under|The road is under construction.|這條路施工中。\n\
underdeveloped|They help underdeveloped countries.|他們幫助低度開發國家。\n\
underestimate|Don't underestimate your enemy.|別低估敵人。\n\
undergo|He underwent surgery on his knee.|他接受了膝蓋手術。\n\
undergraduate|She is an undergraduate at Harvard.|她是哈佛大學部學生。\n\
underground|The city has an underground railway.|這城市有地下鐵。\n\
underline|Underline the key words.|在關鍵字下劃線。\n\
underlying|We must find the underlying cause.|我們必須找出根本原因。\n\
undermine|Lies undermine trust.|謊言破壞信任。\n\
underneath|The cat hid underneath the bed.|貓躲在床底下。\n\
underpass|Use the underpass to cross the street.|走地下道過馬路。\n\
undersea|Undersea cables link the two islands.|海底電纜連接兩座島。\n\
underside|Insects hide on the underside of leaves.|昆蟲躲在葉子背面。\n\
understaffed|The hospital is understaffed.|這醫院人手不足。\n\
understand|I can't understand why he left.|我不懂他為什麼離開。|She made herself understood in English.|她用英文讓別人懂她的意思。\n\
understandable|His anger is understandable.|他的憤怒可以理解。\n\
understandably|She was understandably angry.|難怪她會生氣。\n\
understatement|To say he was angry is an understatement.|說他生氣還太輕描淡寫。\n\
undertake|She undertook the task of organizing the event.|她承擔籌辦活動的任務。|He undertook to finish the work by Friday.|他答應星期五前完成工作。\n\
undertone|There was an undertone of sadness in his voice.|他聲音裡帶著一絲悲傷。\n\
underwater|He filmed the fish underwater.|他在水下拍攝魚。\n\
underway|The project is well underway.|計畫正順利進行。\n\
underwear|Pack enough underwear for a week.|帶夠一週的內衣褲。\n\
underworld|He has links to the underworld.|他與黑社會有關。\n\
undesirable|The drug has undesirable effects.|這藥有不良影響。\n\
undetermined|The cause remains undetermined.|原因仍未確定。\n\
undo|You can't undo the past.|過去無法重來。\n\
undoubtedly|She is undoubtedly the best singer.|她無疑是最好的歌手。\n\
undue|Don't put undue pressure on children.|別給孩子過度壓力。\n\
unearth|They unearthed an ancient tomb.|他們挖出古墓。\n\
uneasiness|She felt a sense of uneasiness.|她感到不安。\n\
uneasy|She felt uneasy about the trip.|她對這趟旅行感到不安。\n\
unemployed|He has been unemployed for a year.|他失業一年了。\n\
unemployment|Unemployment is rising.|失業率上升。\n\
unending|She has unending patience.|她有無盡的耐心。\n\
unequal|They fight against unequal treatment.|他們對抗不平等待遇。\n\
unethical|It is unethical to lie to customers.|欺騙顧客不道德。\n\
uneven|The road is uneven.|路面不平。\n\
unexpected|We got an unexpected visit from him.|他突然來訪。\n\
unexpectedly|He died unexpectedly last week.|他上週突然過世。\n\
unexplained|His absence was unexplained.|他缺席原因不明。\n\
unfair|It is unfair to blame him.|責怪他不公平。\n\
unfamiliar|I am unfamiliar with this area.|我對這地區不熟。\n\
unfit|The food is unfit to eat.|這食物不適合食用。\n\
unfold|She unfolded the map.|她攤開地圖。\n\
unforeseen|The event was canceled due to unforeseen circumstances.|活動因意外情況取消。\n\
unforgettable|It was an unforgettable experience.|那是難忘的經驗。\n\
unforgiving|The desert is an unforgiving place.|沙漠是嚴酷的地方。\n\
unfortunate|It was an unfortunate accident.|那是不幸的意外。\n\
unfortunately|Unfortunately, I can't come.|可惜我不能來。\n\
unfriendly|The staff were unfriendly.|員工不友善。\n\
ungrateful|Don't be ungrateful.|別不知感恩。\n\
unhappy|She was unhappy with her grades.|她對成績不滿意。\n\
unharmed|The passengers escaped unharmed.|乘客安然脫險。\n\
unhealthy|Fast food is unhealthy.|速食不健康。\n\
unification|The unification of Italy took decades.|義大利的統一花了數十年。\n\
uniform|Students must wear a uniform.|學生必須穿制服。\n\
unify|The leader unified the country.|這領袖統一了國家。\n\
unimaginable|Life without phones is unimaginable now.|現在沒有手機的生活難以想像。\n\
uninhabited|They landed on an uninhabited island.|他們登上一座無人島。\n\
unintentionally|He unintentionally hurt her feelings.|他無意間傷了她的心。\n\
uninterrupted|I need eight hours of uninterrupted sleep.|我需要八小時不受干擾的睡眠。\n\
union|The workers formed a labor union.|工人組成了工會。\n\
unique|This custom is unique to our village.|這個習俗是我們村子獨有的。|Everyone has a unique way of learning.|每個人都有獨特的學習方式。\n\
uniquely|Language is uniquely human.|語言是人類獨有的。\n\
uniqueness|Every child has his or her own uniqueness.|每個孩子都有獨特之處。\n\
unit|The family is the basic unit of society.|家庭是社會的基本單位。\n\
unite|The two teams united against him.|兩隊聯合對抗他。\n\
united|We must stay united.|我們必須保持團結。\n\
unity|The leader called for national unity.|領袖呼籲全國團結。\n\
universal|Music is a universal language.|音樂是世界共通的語言。|The need for love is universal.|對愛的需求是普世的。\n\
universally|The idea is not universally accepted.|這想法並非人人接受。\n\
universe|Are we alone in the universe?|宇宙中只有我們嗎？\n\
university|She is studying law at university.|她在大學念法律。|He graduated from National Taiwan University.|他畢業於台灣大學。\n\
unknowingly|He unknowingly broke the law.|他不知情地犯了法。\n\
unknown|The cause is unknown to scientists.|科學家不知道原因。\n\
unlawful|Unlawful parking is common here.|這裡違規停車很常見。\n\
unless|You won't pass unless you study harder.|除非你更用功，否則不會及格。|Don't call me unless it's important.|除非重要，否則不要打給我。\n\
unlike|Unlike his brother, he likes sports.|不像他哥哥，他喜歡運動。\n\
unlikely|It is unlikely to rain today.|今天不太可能下雨。\n\
unlimited|The plan offers unlimited data.|這方案提供無限流量。\n\
unload|They unloaded the truck.|他們把卡車的貨卸下。\n\
unlock|He unlocked the door.|他打開門鎖。\n\
unlucky|Some people think 13 is unlucky.|有些人認為 13 不吉利。\n\
unmarried|He is still unmarried.|他仍未婚。\n\
unmistakable|The smell of coffee is unmistakable.|咖啡的香味一聞便知。\n\
unnamed|An unnamed source gave the news.|匿名人士透露這消息。\n\
unnecessary|Avoid unnecessary spending.|避免不必要的花費。\n\
unnoticed|His mistake went unnoticed.|他的錯沒人注意到。\n\
unofficial|It is an unofficial report.|這是非官方報告。\n\
unpack|She unpacked her suitcase.|她打開行李取出物品。\n\
unpaid|He took a month of unpaid leave.|他請了一個月無薪假。\n\
unpleasant|There was an unpleasant smell.|有股難聞的味道。\n\
unplug|Unplug the machine before cleaning it.|清潔前先拔掉插頭。\n\
unprecedented|The success was unprecedented.|這成功史無前例。\n\
unpredictable|The weather here is unpredictable.|這裡天氣難以預測。\n\
unprepared|I was unprepared for the question.|我對這問題沒準備。\n\
unproductive|The meeting was unproductive.|會議沒成效。\n\
unrealistic|Don't set unrealistic goals.|別設定不切實際的目標。\n\
unrelated|The two events are unrelated.|這兩件事無關。\n\
unreliable|The old car is unreliable.|這輛舊車不可靠。\n\
unrest|High prices led to social unrest.|高物價導致社會動盪。\n\
unsafe|The water is unsafe to drink.|這水喝了不安全。\n\
unselfish|Her unselfish act saved the boy.|她無私的行為救了男孩。\n\
unsettling|The news was unsettling.|這消息令人不安。\n\
unsold|The unsold tickets were given away.|沒賣出的票送人了。\n\
unsolved|The case remains unsolved.|這案子仍未破。\n\
unspoiled|The island has unspoiled beaches.|這島有未受破壞的海灘。\n\
unspoken|It is an unspoken rule here.|這是這裡的不成文規定。\n\
unstable|The country is politically unstable.|這國家政治不穩定。\n\
unsuccessful|His attempt was unsuccessful.|他的嘗試沒成功。\n\
unsuccessfully|He tried unsuccessfully to open the door.|他試著開門但沒成功。\n\
unsung|Nurses are the unsung heroes of the hospital.|護理師是醫院的無名英雄。\n\
unsuspecting|He tricked unsuspecting tourists.|他欺騙毫無戒心的遊客。\n\
unsustainable|Our way of life is unsustainable.|我們的生活方式無法持續。\n\
untidy|His desk is always untidy.|他的書桌總是很亂。\n\
until|He didn't come home until midnight.|他到半夜才回家。\n\
untouched|The village is untouched by tourism.|這村莊未受觀光影響。\n\
unusable|The road was unusable after the flood.|水災後道路無法使用。\n\
unused|The room has been unused for years.|這房間多年沒使用。\n\
unusual|It is unusual for him to be late.|他遲到很不尋常。\n\
unusually|It is unusually warm today.|今天異常溫暖。\n\
unveil|The company unveiled a new phone.|公司發表新手機。\n\
unwanted|You can donate unwanted clothes.|你可以捐出不要的衣服。\n\
unwelcome|She felt unwelcome at the party.|她在派對上覺得不受歡迎。\n\
unwilling|He was unwilling to help.|他不願意幫忙。\n\
up|Prices went up again.|物價又上漲了。\n\
upbeat|She sounded upbeat about the future.|她對未來聽來很樂觀。\n\
upbringing|He had a strict upbringing.|他受過嚴格教養。\n\
upcoming|She is preparing for the upcoming exam.|她在準備即將到來的考試。\n\
update|I need to update my computer.|我需要更新電腦。\n\
upgrade|I upgraded my phone.|我換了更好的手機。\n\
upheaval|The country faced political upheaval.|這國家面臨政治動盪。\n\
uplifting|The music is uplifting.|這音樂振奮人心。\n\
upload|She uploaded the photos.|她上傳照片。\n\
upon|Once upon a time, there was a king.|從前有一位國王。|Upon hearing the news, she cried.|一聽到消息她就哭了。\n\
upper|Our team has the upper hand now.|我們隊現在占上風。\n\
upright|Sit upright in your chair.|在椅子上坐正。\n\
uprising|The army crushed the uprising.|軍隊鎮壓起義。\n\
uproot|The typhoon uprooted many trees.|颱風把許多樹連根拔起。\n\
upset|She was upset about losing her cat.|她因為貓不見而難過。|He was upset with his friend.|他對朋友生氣。\n\
upside|The picture is hanging upside down.|這幅畫掛反了。\n\
upstairs|She went upstairs to bed.|她上樓睡覺。\n\
upward|He looked upward at the sky.|他往上看著天空。\n\
upwards|Upwards of 500 people attended.|超過五百人參加。\n\
urban|More people are moving to urban areas.|越來越多人搬到都市地區。\n\
urbanized|The area is highly urbanized.|這區高度都市化。\n\
urge|Doctors urge people to exercise more.|醫生呼籲人們多運動。|I felt an urge to laugh.|我有股想笑的衝動。\n\
urgency|It is a matter of urgency.|這是緊急的事。\n\
urgent|The country is in urgent need of doctors.|這個國家急需醫生。|I have an urgent message for you.|我有緊急訊息給你。\n\
urgently|They urgently need clean water.|他們急需乾淨的水。\n\
urine|The doctor asked for a urine sample.|醫生要求提供尿液檢體。\n\
usable|The old bike is still usable.|這臺舊腳踏車還能用。\n\
usage|Water usage increases in summer.|夏天用水量增加。\n\
use|He used the box as a table.|他把箱子當桌子用。|This old phone is of no use.|這支舊手機沒有用了。\n\
used|She is used to living alone.|她習慣獨居。\n\
useful|This book is useful for beginners.|這本書對初學者有用。|It is useful to know a second language.|懂第二語言很有用。\n\
usefulness|The tool has outlived its usefulness.|這工具已經過時無用。\n\
useless|It is useless to argue with him.|跟他爭辯沒用。\n\
user|The app has two million users.|這個應用程式有兩百萬用戶。\n\
usher|The invention ushered in a new era.|這發明開啟了新時代。\n\
usual|He got up later than usual.|他比平常晚起。|As usual, she was the first to arrive.|一如往常，她第一個到。\n\
usually|She usually gets up at six.|她通常六點起床。\n\
utensil|Bring your own eating utensils.|請自備餐具。\n\
utility|The rent includes utilities.|租金含水電費。\n\
utilization|We need better utilization of resources.|我們需要更善用資源。\n\
utilize|We should utilize our time wisely.|我們應善用時間。\n\
utmost|I will do my utmost to help.|我會盡全力幫忙。\n\
utter|He looked at me in utter disbelief.|他完全不敢相信地看著我。\n\
utterly|The idea is utterly ridiculous.|這想法荒謬至極。\n\
vacancy|The hotel has no vacancies.|這飯店沒有空房。\n\
vacant|The seat next to me is vacant.|我旁邊的位子是空的。\n\
vacation|They are on vacation in Italy.|他們在義大利度假。\n\
vaccination|Children need vaccination against measles.|孩童需接種麻疹疫苗。\n\
vaccine|The vaccine protects against flu.|這疫苗可預防流感。\n\
vacuum|I vacuum the floor every week.|我每週吸地。\n\
vague|He gave a vague answer.|他給了含糊的答案。\n\
vaguely|I vaguely remember his face.|我依稀記得他的臉。\n\
vain|He tried in vain to open the door.|他試著開門，但白費力氣。\n\
valid|You need a valid passport.|你需要有效的護照。\n\
validity|They questioned the validity of the test.|他們質疑測驗的效度。\n\
valley|The village lies in a valley.|村莊坐落在山谷中。\n\
valuable|Your advice was valuable to me.|你的建議對我很寶貴。|The painting is extremely valuable.|這幅畫非常值錢。\n\
value|The ring is of great value to her.|那只戒指對她很有價值。|He values friendship above money.|他重視友誼勝過金錢。\n\
van|The van delivers bread every morning.|貨車每天早上送麵包。\n\
vandalism|The school suffered from vandalism.|學校遭到破壞。\n\
vanilla|I'd like vanilla ice cream.|我想要香草冰淇淋。\n\
vanish|The magician vanished into thin air.|魔術師憑空消失。\n\
vanity|He did it out of vanity.|他出於虛榮而做。\n\
vapor|Clouds are formed from water vapor.|雲由水蒸氣形成。\n\
vaporize|Water vaporizes when it boils.|水沸騰時會汽化。\n\
variable|The weather is highly variable.|天氣變化很大。\n\
variant|A new variant of the virus appeared.|病毒出現新變種。\n\
variation|There is a wide variation in prices.|價格差異很大。|This dance is a variation on an old one.|這支舞是舊舞的變化版。\n\
variety|The night market offers a wide variety of snacks.|夜市有各式各樣的小吃。|People quit their jobs for a variety of reasons.|人們因為各種理由離職。\n\
various|He was absent for various reasons.|他因種種原因缺席。\n\
vary|Prices vary from store to store.|每家店的價格都不一樣。|The leaves vary in size and color.|這些葉子大小和顏色各不相同。\n\
vase|Put the flowers in a vase.|把花插在花瓶裡。\n\
vast|The desert covers a vast area.|沙漠覆蓋廣大區域。\n\
vastly|The two cultures are vastly different.|這兩種文化非常不同。\n\
vault|The money is kept in the bank vault.|錢放在銀行金庫。\n\
vegan|She follows a vegan diet.|她吃純素。\n\
vegetable|They grow their own vegetables.|他們自己種菜。\n\
vegetarian|She has been a vegetarian for years.|她吃素多年。\n\
vegetation|The hill is covered with dense vegetation.|山丘覆蓋茂密植被。\n\
vehicle|Motor vehicles are not allowed here.|這裡禁止機動車輛。\n\
veil|The project was covered in a veil of secrecy.|這計畫籠罩在神祕面紗下。\n\
vein|Nurses look for a vein to draw blood.|護理師找血管抽血。\n\
velvet|She wore a black velvet dress.|她穿著黑色天鵝絨洋裝。\n\
vendor|Street vendors sell snacks at night.|攤販晚上賣小吃。\n\
vent|Don't vent your anger on me.|別把氣出在我身上。\n\
ventilate|Open the window to ventilate the room.|打開窗讓房間通風。\n\
venture|Few tourists venture into the desert.|很少遊客冒險進入沙漠。|The new restaurant is a risky business venture.|這家新餐廳是有風險的投資。\n\
venue|The stadium is the venue for the concert.|體育場是演唱會場地。\n\
verb|\"Run\" is a verb.|run 是動詞。\n\
verbal|They made a verbal agreement.|他們達成口頭協議。\n\
verbally|They agreed verbally.|他們口頭同意了。\n\
verdict|The jury reached a verdict.|陪審團做出裁決。\n\
verge|She was on the verge of tears.|她快哭了。\n\
verify|Please verify your email address.|請驗證你的電子郵件。\n\
versatile|She is a versatile actress.|她是多才多藝的演員。\n\
verse|The story was written in verse.|這故事用韻文寫成。\n\
version|I prefer the original version of the song.|我比較喜歡這首歌的原版。|She told us her version of the story.|她告訴我們她的說法。\n\
versus|The final is Japan versus Korea.|決賽是日本對韓國。\n\
vertical|The cliff is almost vertical.|這懸崖近乎垂直。\n\
very|This is the very book I want.|這正是我要的那本書。\n\
vessel|Smoking damages the blood vessels.|抽菸損害血管。\n\
vest|Put on your life vest.|穿上救生衣。\n\
veteran|He is a war veteran.|他是退伍軍人。\n\
veterinarian|She took her dog to the veterinarian.|她帶狗去看獸醫。\n\
veto|The president vetoed the bill.|總統否決了法案。\n\
via|I sent the file via email.|我用電子郵件寄了檔案。\n\
viable|Is it a viable plan?|這是可行的計畫嗎？\n\
vibrant|The city has a vibrant nightlife.|這城市夜生活充滿活力。\n\
vibrate|My phone vibrated in my pocket.|手機在口袋裡震動。\n\
vibration|We felt the vibration of the train.|我們感覺到火車的震動。\n\
vice|She was elected vice president.|她被選為副總統。\n\
vicinity|There are many shops in the vicinity of the station.|車站附近有很多商店。\n\
vicious|It is a vicious circle.|這是惡性循環。\n\
victim|The victims of the earthquake need food and water.|地震災民需要食物和水。|He fell victim to an online scam.|他成了網路詐騙的受害者。\n\
victimize|He was victimized by bullies.|他遭霸凌者欺負。\n\
victor|He was the victor of the contest.|他是比賽的勝利者。\n\
victory|The team won an easy victory over us.|那隊輕鬆打敗我們。\n\
video|He made a video about his trip.|他做了旅行影片。\n\
view|The room has a view of the sea.|這個房間看得到海景。|In my view, the price is too high.|在我看來價格太高。\n\
viewer|The show attracted two million viewers.|這節目吸引兩百萬觀眾。\n\
viewpoint|Look at it from his viewpoint.|從他的觀點看。\n\
vigor|He worked with vigor.|他精力充沛地工作。\n\
vigorous|He does vigorous exercise every day.|他每天做激烈運動。\n\
vigorously|She shook her head vigorously.|她用力搖頭。\n\
villa|They rented a villa in Bali.|他們在峇里島租了別墅。\n\
village|He grew up in a small village.|他在小村莊長大。\n\
villager|The villagers welcomed the visitors.|村民歡迎訪客。\n\
villain|He often plays the villain in movies.|他在電影中常演反派。\n\
vine|Grapes grow on vines.|葡萄長在藤上。\n\
vinegar|Add a little vinegar to the soup.|湯裡加一點醋。\n\
vineyard|They visited a vineyard in France.|他們參觀法國的葡萄園。\n\
violate|He violated the traffic rules.|他違反交通規則。\n\
violation|Copying is a violation of the rules.|抄襲是違反規定。\n\
violator|Violators will be fined.|違者罰款。\n\
violence|Violence against women must be stopped.|必須制止對女性的暴力。|There is too much violence on TV.|電視上暴力內容太多。\n\
violent|The movie is too violent for children.|這部電影對兒童太暴力。\n\
violently|The ground shook violently.|地面劇烈搖晃。\n\
violet|She is no shrinking violet.|她可不是個害羞的人。\n\
violin|She practices the violin every day.|她每天練小提琴。\n\
violinist|She is a famous violinist.|她是知名小提琴家。\n\
viral|The video went viral overnight.|影片一夜爆紅。\n\
virgin|Use extra virgin olive oil for the salad.|沙拉用特級初榨橄欖油。\n\
virginity|The culture values virginity.|這文化看重貞潔。\n\
virtual|They took a virtual tour of the museum.|他們虛擬參觀博物館。\n\
virtually|It is virtually impossible to win.|幾乎不可能贏。\n\
virtue|Patience is a virtue.|耐心是美德。\n\
virtuous|She lived a virtuous life.|她過著高尚的生活。\n\
virus|The virus spreads through the air.|病毒透過空氣傳播。\n\
visa|I applied for a student visa.|我申請了學生簽證。\n\
visibility|The flight was delayed by poor visibility.|班機因能見度差而延誤。\n\
visible|The tower is visible from here.|從這裡看得到那座塔。\n\
vision|The accident damaged his vision.|那場意外傷了他的視力。|She has a clear vision of the future.|她對未來有清楚的願景。\n\
visionary|He was a visionary leader.|他是有遠見的領袖。\n\
visit|We paid a visit to our grandparents.|我們拜訪祖父母。|She visited many countries.|她去過許多國家。\n\
visitor|The museum attracts many visitors.|這博物館吸引許多訪客。\n\
visual|The film has great visual effects.|這部電影視覺效果很棒。\n\
visualize|Visualize yourself winning.|想像你自己獲勝。\n\
visually|The dish is visually attractive.|這道菜很好看。\n\
vital|Sleep is vital to our health.|睡眠對健康極為重要。|She played a vital role in the team's success.|她在團隊的成功中扮演關鍵角色。\n\
vitality|The city is full of vitality.|這城市充滿活力。\n\
vitally|Sleep is vitally important.|睡眠極為重要。\n\
vitamin|Oranges are rich in vitamin C.|柳橙富含維生素 C。\n\
vivid|I have vivid memories of my childhood.|我對童年記憶鮮明。\n\
vividly|I vividly remember that day.|我清楚記得那天。\n\
vocabulary|Reading helps build your vocabulary.|閱讀有助增加字彙。\n\
vocal|She is a vocal critic of the plan.|她直言批評這計畫。\n\
vocation|Teaching is her vocation.|教書是她的天職。\n\
vocational|He went to a vocational school.|他念職業學校。\n\
vogue|Short hair is in vogue.|短髮正流行。\n\
voice|She has a beautiful voice.|她有優美的嗓音。\n\
volcanic|Volcanic ash covered the town.|火山灰覆蓋小鎮。\n\
volcano|The volcano erupted last night.|火山昨晚爆發。\n\
volleyball|We played volleyball on the beach.|我們在沙灘打排球。\n\
voltage|Danger! High voltage!|危險！高壓電！\n\
volume|Please turn down the volume.|請把音量調小。\n\
voluntarily|He left the company voluntarily.|他自願離開公司。\n\
voluntary|She does voluntary work at a hospital.|她在醫院當志工。\n\
volunteer|She volunteers at the animal shelter on weekends.|她週末在動物收容所當志工。|He volunteered to clean the classroom.|他自願打掃教室。\n\
vomit|The smell made me want to vomit.|那味道讓我想吐。\n\
vote|I voted for her.|我投票給她。\n\
voter|Young voters support her.|年輕選民支持她。\n\
voucher|I got a gift voucher for my birthday.|我生日收到禮券。\n\
vow|She vowed never to return.|她發誓絕不回來。\n\
vowel|Use \"an\" before a vowel sound.|母音前用 an。\n\
voyage|They set out on a voyage across the Pacific.|他們啟程橫渡太平洋。|The Titanic sank on its first voyage.|鐵達尼號在首航時沉沒。\n\
vulgar|Don't use vulgar language.|別說粗話。\n\
vulnerable|Young children are vulnerable to disease.|幼兒容易生病。\n\
wag|The dog wagged its tail.|狗搖尾巴。\n\
wage|The minimum wage will go up.|最低工資將調漲。\n\
wagon|The settlers traveled in wagons.|拓荒者乘篷車旅行。\n\
waist|He tied a sweater around his waist.|他把毛衣綁在腰上。\n\
wait|I'm waiting for the bus.|我在等公車。|I can't wait to see you.|我等不及見你。\n\
waitress|The waitress took our order.|女服務生幫我們點餐。\n\
wake|I woke up at six.|我六點醒來。|Please wake me up early.|請早點叫醒我。\n\
waken|The noise wakened the baby.|噪音吵醒寶寶。\n\
walk|She walks to school every day.|她每天走路上學。|Let's go for a walk.|我們去散步吧。\n\
wall|She hung a clock on the wall.|她在牆上掛時鐘。\n\
wallet|Someone stole my wallet.|有人偷了我的錢包。\n\
wallpaper|They chose blue wallpaper for the room.|他們為房間選藍色壁紙。\n\
walnut|Walnuts are good for the brain.|核桃對大腦有益。\n\
wander|We wandered around the old streets.|我們在老街閒逛。|His mind began to wander during the speech.|演講時他開始心不在焉。\n\
want|I want you to be happy.|我希望你快樂。|She wants to be a singer.|她想當歌手。\n\
war|The two countries were at war for years.|兩國交戰多年。|The war against drugs continues.|反毒戰爭仍在持續。\n\
ward|People believe it can ward off evil.|人們相信它可以避邪。\n\
warden|The warden locked the gate.|典獄長鎖上大門。\n\
wardrobe|Hang your clothes in the wardrobe.|把衣服掛在衣櫃裡。\n\
warehouse|The goods are kept in a warehouse.|貨物存放在倉庫。\n\
warfare|Horses were once used in warfare.|馬曾用於戰爭。\n\
warm|Put on a coat to keep warm.|穿上外套保暖。\n\
warmth|I felt the warmth of the sun.|我感受到太陽的溫暖。\n\
warn|The sign warns people of falling rocks.|告示牌警告人們小心落石。|My doctor warned me not to eat too much salt.|醫生警告我不要吃太多鹽。\n\
warning|The storm came without warning.|暴風雨毫無預警來襲。\n\
warrant|The police have a search warrant.|警方有搜索票。\n\
warranty|The phone is still under warranty.|這手機還在保固期。\n\
warrior|The Terracotta Warriors were discovered in 1974.|兵馬俑在 1974 年被發現。\n\
warship|The warship entered the port.|軍艦進港。\n\
wartime|Food was scarce in wartime.|戰時食物缺乏。\n\
wary|Be wary of strangers.|小心陌生人。\n\
wash|He is washing the dishes.|他在洗碗。\n\
waste|It's a waste of time to argue with him.|和他爭論是浪費時間。|Don't waste money on things you don't need.|不要把錢浪費在不需要的東西。\n\
wasteland|The factory became a wasteland.|工廠變成荒地。\n\
wastewater|The factory treats its wastewater.|這工廠會處理廢水。\n\
watch|Watch out for cars.|小心車子。|I watched the kids playing.|我看著孩子們玩。\n\
water|Remember to water the plants.|記得給植物澆水。\n\
watercolor|She paints in watercolor.|她畫水彩。\n\
waterfall|We hiked to the waterfall.|我們健行到瀑布。\n\
watermelon|Watermelon is best in summer.|西瓜在夏天最好吃。\n\
waterproof|This jacket is waterproof.|這件外套防水。\n\
wave|She waved goodbye to us.|她向我們揮手道別。\n\
wax|The figure is made of wax.|這人像是蠟做的。\n\
way|What's the best way to learn English?|學英文最好的方法是什麼？|He is on his way home.|他在回家的路上。\n\
wayward|He is a wayward boy.|他是任性的男孩。\n\
weak|He is weak in science.|他自然科很弱。|She felt weak after the illness.|她病後覺得虛弱。\n\
weaken|The illness weakened him.|疾病使他虛弱。\n\
weakness|Chocolate is my weakness.|我抗拒不了巧克力。\n\
wealth|He used his wealth to help others.|他用財富幫助別人。\n\
wealthy|He comes from a wealthy family.|他來自富裕家庭。\n\
weapon|Kindness is a powerful weapon against hate.|善良是對抗仇恨的有力武器。|The police found a weapon in his car.|警方在他車上找到武器。\n\
wear|She is wearing a red dress.|她穿著紅洋裝。\n\
wearer|The helmet protects the wearer.|安全帽保護配戴者。\n\
wearily|He sat down wearily.|他疲憊地坐下。\n\
weary|He was weary of the long journey.|他厭倦了漫長的旅程。\n\
weather|The weather is bad today.|今天天氣不好。\n\
weave|She weaves baskets by hand.|她手工編籃子。\n\
web|The spider is making a web.|蜘蛛在結網。\n\
webpage|The webpage is not working.|這網頁無法運作。\n\
website|Visit our website for details.|詳情請上我們的網站。\n\
wed|They will wed in June.|他們將在六月結婚。\n\
wedding|We were invited to their wedding.|我們受邀參加他們的婚禮。\n\
wednesday|We have a test on Wednesday.|我們星期三有考試。\n\
weed|He pulled weeds in the garden.|他在花園拔雜草。\n\
week|I see her twice a week.|我每週見她兩次。\n\
weekday|The museum is less crowded on weekdays.|博物館平日人比較少。\n\
weekend|What do you do on weekends?|你週末都做什麼？\n\
weekly|The magazine is published weekly.|這雜誌每週出版。\n\
weep|She wept with joy.|她喜極而泣。\n\
weigh|How much do you weigh?|你體重多少？\n\
weight|He lost weight by running every day.|他每天跑步而瘦下來。|The weight of the box is ten kilos.|這個箱子重十公斤。\n\
weird|I had a weird dream.|我做了怪夢。\n\
welcome|Welcome to Taiwan!|歡迎來到台灣！|You are welcome to stay with us.|歡迎你住我們家。\n\
welfare|Parents care about their child's welfare.|父母關心孩子的福祉。\n\
well|She speaks English as well as French.|她會說英文和法文。\n\
wellness|The company offers a wellness program.|公司提供健康促進計畫。\n\
west|The sun sets in the west.|太陽在西方落下。\n\
western|He loves western food.|他愛吃西式食物。\n\
wet|I got wet in the rain.|我在雨中淋濕了。\n\
whale|We went whale watching in Hualien.|我們去花蓮賞鯨。\n\
wharf|We watched the sunset at Fisherman's Wharf.|我們在漁人碼頭看夕陽。\n\
what|What are you looking for?|你在找什麼？\n\
whatever|Whatever happens, I will support you.|無論發生什麼，我都支持你。\n\
whatsoever|There is no doubt whatsoever.|毫無疑問。\n\
wheat|Bread is made from wheat.|麵包由小麥製成。\n\
wheel|Keep your hands on the wheel.|手要放在方向盤上。\n\
wheelchair|She has been in a wheelchair for years.|她坐輪椅多年了。\n\
when|When it comes to cooking, he is the best.|說到煮飯，他最厲害。\n\
whenever|Call me whenever you need help.|需要幫忙時隨時打給我。\n\
where|I don't know where to go.|我不知道該去哪裡。\n\
whereabouts|His whereabouts are unknown.|他的下落不明。\n\
whereas|He is tall, whereas his brother is short.|他很高，而他弟弟很矮。|Some people like summer, whereas others prefer winter.|有些人喜歡夏天，有些人則偏愛冬天。\n\
whereby|They have a system whereby students can swap books.|他們有讓學生交換書的制度。\n\
wherever|You can sit wherever you like.|你想坐哪就坐哪。\n\
whether|I don't know whether he will come.|我不知道他會不會來。\n\
which|Which of the following is true?|下列何者正確？\n\
whichever|Take whichever you like.|你喜歡哪個就拿哪個。\n\
whiff|I caught a whiff of perfume.|我聞到一陣香水味。\n\
while|He called while I was sleeping.|我睡覺時他打來。\n\
whine|Stop whining about the weather.|別再抱怨天氣了。\n\
whip|She whipped up a quick meal.|她很快做好一頓飯。\n\
whiskey|He ordered a glass of whiskey.|他點了一杯威士忌。\n\
whisper|She whispered something to me.|她對我低聲說了些話。\n\
whistle|The referee blew his whistle.|裁判吹哨。\n\
white|Sometimes people tell white lies.|人們有時會說善意的謊言。\n\
who|Who else is coming to the party?|還有誰要來派對？\n\
whoever|Whoever breaks the rule will be punished.|違規者將受罰。\n\
whole|I spent the whole day cleaning the house.|我花了一整天打掃房子。|On the whole, the trip was a success.|整體來說，這趟旅行很成功。\n\
wholeheartedly|I wholeheartedly support the plan.|我全心支持這計畫。\n\
wholesale|We bought it at a wholesale price.|我們以批發價買到。\n\
wholesome|She cooks wholesome meals.|她煮有益健康的餐點。\n\
wholly|I am not wholly convinced.|我不完全信服。\n\
whom|The man with whom she works is kind.|和她共事的那個人很親切。\n\
whomever|Invite whomever you like.|你想邀誰就邀誰。\n\
whose|I met a girl whose brother is a singer.|我認識一個女孩，她哥哥是歌手。\n\
why|That is why I like him.|這就是我喜歡他的原因。\n\
wicked|The wicked witch gave her an apple.|邪惡的女巫給她一顆蘋果。\n\
wide|The river is ten meters wide.|這條河十公尺寬。\n\
widely|English is widely used in business.|英語在商業上廣泛使用。\n\
widen|They plan to widen the road.|他們計畫拓寬道路。\n\
widespread|The storm caused widespread damage.|暴風雨造成大範圍損害。\n\
widow|She became a widow at forty.|她四十歲成了寡婦。\n\
width|The river is 50 meters in width.|河寬五十公尺。\n\
wield|The king wielded great power.|國王掌握大權。\n\
wife|His wife is a doctor.|他太太是醫生。\n\
wig|The actor wore a wig.|那演員戴假髮。\n\
wild|Few pandas live in the wild.|野外的貓熊很少。|She is wild about jazz.|她熱愛爵士樂。\n\
wilderness|They camped in the wilderness.|他們在荒野露營。\n\
wildlife|The park protects wildlife.|公園保護野生動物。\n\
wildly|The fans cheered wildly.|粉絲瘋狂歡呼。\n\
will|Where there is a will, there is a way.|有志者事竟成。\n\
willing|Are you willing to help me?|你願意幫我嗎？|She is a willing learner.|她是樂於學習的人。\n\
willingly|She willingly helped us.|她樂意幫我們。\n\
willingness|He showed a willingness to learn.|他展現學習意願。\n\
win|She won the race by two seconds.|她以兩秒之差贏得賽跑。|He won a prize for his essay.|他的文章得獎。\n\
wind|A cold wind is blowing.|冷風吹著。\n\
windmill|The Netherlands is famous for windmills.|荷蘭以風車聞名。\n\
window|Please open the window.|請打開窗戶。\n\
windshield|He wiped the snow off the windshield.|他擦掉擋風玻璃上的雪。\n\
windy|It was cold and windy.|天氣又冷風又大。\n\
wine|Wine is made from grapes.|葡萄酒由葡萄製成。\n\
wing|The bird spread its wings.|那隻鳥展開翅膀。\n\
wink|I didn't sleep a wink last night.|我昨晚完全沒睡。\n\
winner|She is the winner of the contest.|她是比賽優勝者。\n\
winter|It snows in winter.|冬天會下雪。\n\
wipe|She wiped the table with a cloth.|她用布擦桌子。\n\
wire|Copper wire carries electricity.|銅線能導電。\n\
wireless|The cafe has free wireless Internet.|咖啡館有免費無線網路。\n\
wisdom|Wisdom comes with age.|智慧隨年紀增長。\n\
wise|It is wise to save for the future.|為未來存錢是明智的。\n\
wish|I wish you a happy birthday.|祝你生日快樂。|I wish I were taller.|但願我高一點。\n\
wit|She is known for her quick wit.|她以機智聞名。\n\
witch|The witch turned the prince into a frog.|女巫把王子變成青蛙。\n\
witchcraft|She was accused of witchcraft.|她被指控施巫術。\n\
with|She cut the cake with a knife.|她用刀切蛋糕。\n\
withdraw|She withdrew some money from the bank.|她從銀行領了些錢。\n\
wither|The flowers withered in the heat.|花在高溫中枯萎。\n\
withhold|He withheld the truth from us.|他對我們隱瞞真相。\n\
within|I'll be back within an hour.|我一小時內回來。|The school is within walking distance.|學校走路就能到。\n\
without|He left without saying goodbye.|他沒說再見就離開。\n\
withstand|The bridge can withstand earthquakes.|這座橋能承受地震。\n\
witness|She was a witness to the accident.|她是那場意外的目擊者。|He witnessed the robbery on his way home.|他在回家路上目擊搶案。\n\
witty|She made a witty remark.|她說了句機智的話。\n\
wizard|He is a computer wizard.|他是電腦奇才。\n\
woe|He told me his financial woes.|他告訴我他的財務困難。\n\
wolf|He wolfed down his lunch.|他狼吞虎嚥吃完午餐。\n\
woman|Women fought for the right to vote.|女性爭取投票權。\n\
wonder|I wonder if he will come.|我想知道他會不會來。|No wonder you are tired.|難怪你累了。\n\
wonderful|We had a wonderful time.|我們玩得很開心。\n\
wonderland|The snow turned the park into a wonderland.|雪把公園變成仙境。\n\
wood|The table is made of wood.|這桌子是木頭做的。\n\
wooden|They live in a small wooden house.|他們住在小木屋裡。\n\
woodpecker|A woodpecker made a hole in the tree.|啄木鳥在樹上啄了個洞。\n\
woods|He is not out of the woods yet.|他還沒脫離險境。\n\
wool|This scarf is made of wool.|這條圍巾是羊毛的。\n\
word|In other words, he failed.|換句話說，他失敗了。\n\
work|She works for a bank.|她在銀行上班。|This medicine works on headaches.|這藥對頭痛有效。\n\
workaholic|My boss is a workaholic.|我老闆是工作狂。\n\
workbook|Turn to page ten in your workbook.|習作翻到第十頁。\n\
worker|The workers asked for higher pay.|工人要求加薪。\n\
workforce|More women have joined the workforce.|更多女性進入職場。\n\
workload|Teachers have a heavy workload.|老師工作量很大。\n\
workout|I do a workout every morning.|我每天早上健身。\n\
workplace|Safety in the workplace is important.|職場安全很重要。\n\
workshop|She attended a writing workshop.|她參加寫作工作坊。\n\
worksite|Wear a helmet at the worksite.|在工地要戴安全帽。\n\
world|He traveled around the world.|他環遊世界。\n\
worldwide|The book sold ten million copies worldwide.|這本書全球賣出一千萬本。\n\
worm|That topic opens a can of worms.|那個話題會引出一堆麻煩。\n\
worried|I am worried about the test.|我擔心考試。\n\
worry|Don't worry about me.|別擔心我。|What worries me is the cost.|我擔心的是費用。\n\
worse|The situation is getting worse.|情況越來越糟。\n\
worsen|His condition worsened.|他的病情惡化。\n\
worship|They worship many gods.|他們崇拜許多神。\n\
worshipper|The temple was full of worshippers.|廟裡滿是信徒。\n\
worst|It was the worst day of my life.|那是我人生最糟的一天。\n\
worth|The movie is worth watching.|這部電影值得看。|The painting is worth a million dollars.|這幅畫值一百萬元。\n\
worthwhile|It is worthwhile to try.|值得一試。\n\
worthy|The plan is worthy of support.|這計畫值得支持。\n\
would|I would rather stay home than go out.|我寧願待在家也不要出門。\n\
wound|He had a deep wound in his leg.|他腿上有很深的傷口。|The soldier was wounded in battle.|那名士兵在戰鬥中受傷。\n\
wrap|She wrapped the gift in colorful paper.|她用彩色的紙包禮物。|He wrapped a scarf around his neck.|他把圍巾圍在脖子上。\n\
wrapper|Throw the candy wrapper away.|把糖果紙丟掉。\n\
wreath|They laid a wreath on the grave.|他們在墓上獻花圈。\n\
wreck|The storm wrecked the ship.|暴風雨毀了那艘船。\n\
wreckage|They searched the wreckage for survivors.|他們在殘骸中搜尋生還者。\n\
wrestle|He is wrestling with a problem.|他正苦思一個問題。\n\
wrinkle|She has few wrinkles for her age.|以她的年紀來說皺紋很少。\n\
wrist|He broke his wrist when he fell.|他跌倒時手腕骨折。\n\
write|She writes to her parents every week.|她每週寫信給爸媽。|Write down your name here.|在這裡寫下名字。\n\
writer|She is a famous writer.|她是知名作家。\n\
writing|Please put your request in writing.|請以書面提出要求。\n\
wrong|What's wrong with the car?|車子怎麼了？|It is wrong to tell lies.|說謊是不對的。\n\
x-ray|He had an X-ray of his arm.|他照了手臂 X 光。\n\
yacht|They sailed around the island on a yacht.|他們搭遊艇環島。\n\
yam|We roasted yams over the fire.|我們在火上烤番薯。\n\
yard|The children are playing in the yard.|孩子們在院子裡玩。\n\
yawn|He yawned during the meeting.|他開會時打哈欠。\n\
year|She is twelve years old.|她十二歲。\n\
yearly|The event is held yearly.|這活動每年舉行。\n\
yearn|She yearns for freedom.|她渴望自由。\n\
yell|Don't yell at me!|別對我大吼！\n\
yellow|The leaves turn yellow in fall.|葉子在秋天變黃。\n\
yes|She said yes to the offer.|她答應了提議。\n\
yesterday|I saw him the day before yesterday.|我前天看到他。\n\
yet|I haven't finished yet.|我還沒做完。\n\
yield|The research yielded surprising results.|研究產生驚人的結果。\n\
yoga|She does yoga every morning.|她每天早上做瑜珈。\n\
yogurt|I have yogurt for breakfast.|我早餐吃優格。\n\
yolk|Separate the yolks from the whites.|把蛋黃和蛋白分開。\n\
young|He is too young to drive.|他太年輕不能開車。\n\
youngster|The program helps youngsters find jobs.|這計畫幫助年輕人找工作。\n\
youth|He played tennis in his youth.|他年輕時打網球。\n\
youthful|She has a youthful look.|她看起來很年輕。\n\
yummy|The cake is yummy.|這蛋糕好吃。\n\
zeal|He worked with great zeal.|他滿懷熱忱工作。\n\
zebra|Use the zebra crossing.|請走斑馬線。\n\
zero|The temperature fell below zero.|氣溫降到零度以下。\n\
zigzag|The road zigzags up the hill.|路蜿蜒上山。\n\
zip|Zip up your jacket.|拉上外套拉鍊。\n\
zipper|The zipper on my bag is stuck.|我包包的拉鍊卡住了。\n\
zone|This is a no-parking zone.|這是禁止停車區。\n\
zoo|We saw pandas at the zoo.|我們在動物園看到熊貓。\n\
zoom|He zoomed in on her face.|他把鏡頭拉近她的臉。"), MT=table("abide|0.0.1160\n\
ability|1.0.1518.1494\n\
able|1.0.579.1794\n\
about|1.0.1922.11835;2.2.1337.6916\n\
above|2.0.1873.5355;2.2.1626.6974\n\
absence|0.0.3055.5115\n\
abundance|0.0.6933\n\
abundant|2.1.513\n\
abuse|0.0.9082.9087;2.0.1423.10325\n\
accept|0.1.3992\n\
acceptable|2.0.650\n\
access|0.0.594.4038;2.0.6945;2.3.4392\n\
accessible|0.0.424;2.0.5300\n\
accident|0.0.6874;0.1.773;2.0.366;2.1.1605\n\
accompany|0.0.3546.51\n\
accomplishment|0.0.4498\n\
account|0.0.1583;0.1.1732.3670\n\
accountable|0.0.37\n\
accuse|2.0.2029.15120\n\
accustomed|0.0.1319.9991\n\
achieve|2.0.6983\n\
achievement|0.0.5162\n\
acquire|2.0.552.1312;2.1.8463\n\
across|2.0.1684.6872;2.1.14221.3036\n\
act|0.0.5268\n\
action|0.0.427;2.0.8436\n\
activity|0.0.12892.1229;2.2.2875\n\
adapt|0.0.4331.1933\n\
add|0.0.7911;0.1.4339.5332\n\
addict|0.0.6325\n\
addition|0.0.1381.1620;0.1.5241.6402;0.2.11408.4509\n\
address|2.0.3708\n\
adequate|2.1.2090\n\
admission|0.0.707.6887\n\
admit|2.0.212\n\
adolescence|2.0.6217\n\
adolescent|2.0.10934\n\
adoption|0.0.11245.4141\n\
adult|2.0.5362.12885\n\
adulthood|0.0.2838;2.1.13011\n\
advance|0.0.472.1582;0.1.8113\n\
advancement|0.1.1936;2.1.10089\n\
advantage|0.0.6634.6636;0.1.3776\n\
advertisement|0.0.2591.6451\n\
advertising|2.0.4159\n\
advice|0.0.9460;0.3.8031;2.0.8032\n\
advise|1.0.3808.4035\n\
advocate|0.0.4000\n\
affair|2.0.7397\n\
affect|0.1.5315.1341\n\
afford|1.1.1807.9644\n\
affordable|0.0.4604\n\
afraid|0.0.1293.10788\n\
against|2.2.557.10493\n\
age|0.0.169.3509;0.1.703.11018\n\
agenda|0.0.3849.11816\n\
aggressive|2.0.9593\n\
ago|2.0.5462;2.1.5731\n\
agree|0.0.1466.7012;1.0.7010.153;1.1.1326.3277\n\
agreeable|0.0.179\n\
agreement|2.1.3367\n\
ahead|2.2.10692\n\
aim|0.0.6946.5604;1.0.191.5033\n\
air|0.2.11167;2.2.10741\n\
alarm|2.0.2901\n\
alcoholic|2.0.13101\n\
alive|2.0.3872;2.1.1059;2.4.2350.15172\n\
allow|0.1.3521.4613;1.0.9292.990;1.2.3851.9313\n\
almost|2.0.1833;2.1.8445.2222\n\
alone|2.1.988;2.3.5528\n\
alternative|0.0.8841\n\
among|2.1.14323\n\
amount|0.0.375.5233\n\
analysis|0.0.4265\n\
anchor|2.0.5875\n\
ancient|2.0.4773.14462;2.3.1003.10272\n\
angry|0.2.9288;2.0.1393\n\
animal|2.0.8484.2971;2.1.3304.3553\n\
announce|1.0.8738\n\
another|2.1.4456.1723\n\
answer|0.0.7560\n\
anywhere|2.0.1590\n\
apart|2.1.6779\n\
apologize|0.0.1392;0.1.273\n\
appeal|0.0.752.2932\n\
appear|0.0.9837.13342;0.1.9401.4196\n\
appearance|0.0.2101;0.1.6755\n\
appliance|2.0.118\n\
apply|0.0.12289.1390;0.1.3792;0.2.2107;2.0.333\n\
approach|0.0.4359.14269;2.3.1493\n\
approval|0.1.4622\n\
area|0.0.6810.13608;0.1.3350.742\n\
argue|0.0.1241;0.3.8590;0.4.2014;1.0.1162.8589\n\
argument|0.0.219.212;2.1.1675;2.4.561\n\
arm|2.0.8036;2.1.1926\n\
army|0.0.10940.10939\n\
array|2.0.1023\n\
arrival|0.3.1657\n\
arrive|0.0.6404.141;0.1.6406.4453\n\
art|0.0.6619.7836;2.1.2137;2.2.5784.5495\n\
artificial|2.0.6702\n\
aside|2.1.10196.3609\n\
ask|0.0.65.1909;0.1.7916;1.0.5306.8736\n\
asleep|2.0.12403.12402\n\
aspect|0.0.8744.3132\n\
assistance|0.0.11385\n\
associate|0.1.6693.3419;0.2.1120\n\
association|0.0.567.8299\n\
atmosphere|2.1.3781\n\
attach|0.1.10610.949\n\
attack|2.0.6117.6119\n\
attain|2.0.1457\n\
attempt|1.0.7238.2194\n\
attend|0.0.12359;2.0.5294;2.1.2484\n\
attention|2.0.4884.7147;2.2.644\n\
attitude|0.0.3809.5606\n\
attract|0.1.4892.4845;0.2.868;2.0.644\n\
attraction|0.0.543\n\
attractive|0.0.1377\n\
audience|0.0.3746;2.0.1642\n\
author|0.0.13861.7476\n\
available|0.0.6291;0.1.10541.988;0.2.1985.5246;1.0.813\n\
average|0.3.5997.13551;2.0.10388\n\
avoid|1.0.14150.7269\n\
await|2.1.595\n\
award|0.0.658\n\
aware|0.0.8182.8829;1.0.2004\n\
awareness|0.0.12060.802\n\
baby|2.0.12226\n\
background|2.0.9140\n\
bad|0.1.10996\n\
badly|2.1.5950\n\
balance|0.4.4867\n\
ban|0.0.9715;2.2.1171.9716\n\
bank|2.2.331\n\
bankrupt|2.0.12282.6464\n\
bare|2.0.5894.849\n\
barrier|2.1.793\n\
base|0.0.69.1046\n\
basic|2.0.2746\n\
basis|0.0.1321.7748;2.0.917\n\
beam|2.0.977.4060\n\
bear|2.0.1426;2.2.8315.11118\n\
beat|0.0.10762\n\
because|2.1.9401\n\
become|2.1.2684.8343\n\
bed|0.1.2901;2.0.3724.87\n\
before|2.1.9832.8388\n\
begin|0.0.9355.10931;0.1.4307;0.2.6425.8656;1.0.1656.4680;1.1.9316.3270;2.0.8108.336\n\
behalf|0.0.1545\n\
behave|2.1.889\n\
behavior|0.0.7750\n\
behind|2.1.2075;2.2.4263;2.3.1390\n\
being|2.0.1411.6332\n\
belief|0.0.5605;1.0.1656.6847;2.1.2195.15285\n\
believe|1.0.1764.5610;1.2.5530.5581;2.0.7056\n\
belong|0.0.10712.3298\n\
below|2.1.6122\n\
beneath|2.0.498\n\
beneficial|0.0.2414;0.1.4806\n\
benefit|0.0.6403.1863;0.1.8695.14354;0.2.8590;2.0.903\n\
bet|0.0.5168\n\
beverage|2.0.4774\n\
beyond|2.2.7488;2.3.591\n\
bid|1.0.4168;2.0.654\n\
big|2.4.7318\n\
bill|2.0.1420\n\
birth|2.0.1653.6581\n\
bit|0.0.6231.9811\n\
blame|0.1.5688\n\
blood|2.0.5269.11009;2.1.5530.5688\n\
blossom|2.0.1177\n\
board|0.0.9344;2.2.7763\n\
body|2.0.9004.7369;2.1.445.8631;2.2.1413;2.3.4491\n\
bond|2.0.7155\n\
book|0.0.9810.14299\n\
boom|0.0.5168\n\
born|0.0.8315.11118;0.2.15273.7640\n\
borrow|0.0.10414.10991\n\
bother|1.1.3736\n\
bottom|2.1.12661\n\
bound|0.1.10354\n\
branch|0.0.10540.8638\n\
brand|2.0.2478.6233\n\
breadth|0.0.6421\n\
break|0.0.3046.11990;0.1.5873;0.3.1803.10552;2.0.10498\n\
breakdown|2.0.2141.15155\n\
breakthrough|0.0.557;2.1.306\n\
breath|2.0.855\n\
breathe|0.0.5123.1346\n\
bright|2.3.12866.5020\n\
bring|0.0.10911.2164;0.1.1315.1745;0.2.2589;2.0.1503\n\
broaden|2.0.770\n\
broke|2.0.8231\n\
brush|2.0.5264\n\
budget|0.0.1175;0.1.1850;2.0.890\n\
build|0.1.14290.447\n\
burst|0.0.1713\n\
business|2.0.5452\n\
but|0.0.6943.4459\n\
call|0.0.98.8962\n\
camp|0.0.10583.3848;2.0.10582\n\
campaign|1.0.9517;2.1.4159\n\
cancer|2.0.1939.1346\n\
capable|0.0.1587.4709\n\
capital|0.0.5328.8041\n\
captain|0.0.3388\n\
captivate|0.0.5159\n\
captivity|0.0.3326\n\
car|0.0.6567;0.1.14192.1979;2.1.366;2.4.6238\n\
carbon|2.0.12435.12436\n\
care|0.0.6511;0.1.15270.11892;2.0.5409.1709;2.1.7305.15230;2.3.1732.4279\n\
career|0.0.5623.969;0.1.5622\n\
careful|0.1.446\n\
carry|0.0.5230;0.2.2722\n\
case|0.0.1746.932;0.3.571.7033;2.0.4024\n\
casual|2.0.9292.7471\n\
catch|0.0.5320;0.1.5753.5317\n\
cater|0.0.136\n\
cause|0.0.4072.672;1.0.756.11670;2.3.11933\n\
caution|0.0.3435\n\
celebration|0.0.5746\n\
cell|2.1.8095;2.3.15096.5104\n\
center|0.0.14290.15107\n\
century|0.1.1764.10332\n\
chain|2.1.2412.4144;2.2.2709\n\
challenge|0.1.11633.11150\n\
championship|2.0.399\n\
chance|0.0.460.93;0.2.12735;1.0.554.4897\n\
change|0.2.2530.5373;2.0.11633.612;2.1.1492\n\
characteristic|0.0.9103.9109\n\
characterize|0.0.1499.6378\n\
charge|0.0.6654;0.1.7283.4489;2.0.1539\n\
chat|0.0.14112\n\
check|0.1.4895;2.1.563\n\
chemical|2.0.196;2.1.2161\n\
chew|2.0.1198\n\
child|0.0.2597.5864\n\
childhood|0.0.3070;0.1.4918;2.0.1260\n\
choice|0.0.10783.9811;2.0.11827\n\
choose|0.1.5015;1.0.7276.8476\n\
chop|0.1.6579\n\
circulation|2.0.517\n\
circumstance|2.0.7180.1597\n\
city|0.0.1532.13122;0.1.13577.2317\n\
civil|2.1.9923\n\
claim|1.1.6110.6109\n\
clarify|2.0.1644\n\
class|0.0.7206.10842\n\
classical|2.0.4528\n\
clean|0.0.2064.4903\n\
climate|2.0.11633.612\n\
climb|0.0.6874\n\
cling|0.0.5259.6845\n\
clockwise|2.0.12330\n\
close|0.0.13742.3677\n\
clue|0.1.7097\n\
coast|0.2.481;2.0.8604\n\
coincide|0.0.4391\n\
cold|2.0.7818;2.3.88\n\
collaborate|0.0.4010\n\
collapse|0.1.5591;0.2.3425.7518\n\
collect|2.1.3997.2704\n\
collection|0.0.716.8041\n\
collide|0.0.11990\n\
color|0.0.2972;0.2.2662.10473;2.0.12866.5020\n\
combination|0.0.9168.7221\n\
come|0.0.100.1376;0.1.1684.6872;0.2.1667.3801;0.3.407;0.4.12849.12362;0.5.1459;0.7.2188.4588;2.1.5469.3214\n\
comfortable|0.0.4821.9994;2.1.9995.1848\n\
command|0.0.5961.1818\n\
comment|2.0.811\n\
commercial|2.1.1639\n\
commit|0.1.7536.10177;2.0.37;2.1.169\n\
commitment|0.0.12177;2.0.597\n\
common|0.1.6270;2.2.1808\n\
communicate|0.0.9687\n\
communication|2.0.25.13\n\
community|2.1.6241.7341;2.2.3350\n\
commute|0.1.6567;2.1.1817\n\
company|2.2.14271\n\
compare|0.2.7020.6295;0.3.7018.1071\n\
compassion|0.0.2719\n\
compatible|0.0.7393\n\
compensate|0.0.4200\n\
compete|0.0.2627.8591;0.1.46;0.2.1210;0.3.6746.7340\n\
competition|0.1.1628.379\n\
competitive|2.2.1711\n\
competitor|0.0.6953\n\
complain|0.0.8853.8855;0.1.8854;1.0.8852.1234\n\
complete|2.0.7597\n\
completion|0.0.1817\n\
complexity|0.0.4191\n\
component|0.0.12376\n\
compose|0.0.2647.7479;2.0.3373\n\
composition|0.0.11404\n\
comprehension|2.1.9860\n\
computer|2.3.5843.901\n\
concentrate|0.0.6197.10596\n\
concept|0.0.8695.7754\n\
concern|0.0.1297.6705;0.1.8954.11122;0.2.9524;0.3.1822.5735\n\
conclude|1.0.6192.6360\n\
condition|0.0.6133;0.2.5341.10469;2.0.4966;2.1.9234\n\
conference|0.0.1740\n\
confess|1.0.4115\n\
confident|1.0.733;2.0.3624\n\
confine|0.1.931\n\
confirm|1.0.7247.6564\n\
confirmation|0.0.12195\n\
conflict|0.0.1813\n\
conform|0.0.313.9483\n\
congratulate|0.0.13724.7181\n\
connect|2.0.365\n\
consciousness|2.0.1651\n\
consensus|0.0.1212\n\
consequence|0.0.1939.7710;0.1.7708\n\
consider|1.0.2438.3854;2.1.1000\n\
considerate|0.0.90\n\
consist|0.0.8621.8622\n\
consistent|0.0.9\n\
construction|0.0.6823;0.1.3974.12237\n\
consumption|0.0.4774.1292\n\
contact|0.0.6728;0.1.7139.7141;2.0.4822\n\
contagious|2.0.9659\n\
contemporary|2.0.9907\n\
contend|0.0.8644\n\
content|2.0.2216;2.2.122\n\
continue|0.0.2019.15244;1.0.15218.6110;1.1.1011.10401\n\
contract|2.2.10629\n\
contrary|0.0.1642;0.1.124\n\
contrast|0.0.5828;0.2.5827\n\
contribute|0.0.1518.6912\n\
contribution|0.0.7526.216\n\
control|0.1.943;0.2.5146;0.3.2104;0.4.7488;2.3.1146\n\
convenient|2.1.6971.629\n\
conversation|0.0.74;2.0.3012.12979\n\
converse|0.0.358\n\
convert|0.0.5459.440;0.1.4929\n\
convict|0.0.4817\n\
cool|0.1.1231\n\
cooperate|0.0.1996\n\
cooperation|0.0.3328;2.0.6301\n\
coordinate|0.0.56\n\
cope|0.0.9112.157\n\
core|2.0.5041\n\
corner|0.2.10138\n\
correlate|0.0.5339\n\
correspond|0.0.5273;0.1.6213\n\
cost|0.3.3553.5943\n\
council|2.0.1145\n\
count|0.0.6370;0.1.4093\n\
countless|2.1.4443\n\
country|0.0.14526.4850;0.1.3113.8441;2.2.14221.3036;2.5.7987\n\
countryside|0.0.12156\n\
couple|0.0.10480.5388;2.0.3536\n\
course|0.2.6251.5163\n\
court|0.0.8971.8966;0.1.8970.7655\n\
cover|0.0.3669.5327;2.2.3835\n\
crack|0.0.191\n\
cradle|0.1.1096\n\
crash|0.0.5875.8891\n\
crawl|0.0.9621\n\
craze|0.0.2809\n\
creation|0.0.9468.9467\n\
creature|2.1.2412.6836\n\
credit|0.1.4410;2.0.1234\n\
crew|0.0.6240;2.0.1190.8536\n\
critic|0.0.2797.4279\n\
critical|0.2.2153\n\
criticize|0.0.8082;2.0.8081.14511\n\
cross|2.0.5471\n\
crowd|0.1.6571;0.2.2785\n\
cuisine|2.1.2233\n\
culture|0.0.4389.1969;2.2.770\n\
curiosity|0.0.10992.4029\n\
curious|0.0.9485\n\
custody|0.1.583.5464\n\
customer|2.0.1239\n\
cut|0.0.1826;0.1.4396.1821;0.3.4052\n\
cycle|0.0.10759\n\
daily|2.0.14976.1708;2.1.1968\n\
damage|0.0.6641.7258;2.3.7574.1544\n\
dance|0.0.5556.4523;0.1.10813\n\
danger|0.3.9839;2.1.14906\n\
dark|0.0.409.4566\n\
data|0.0.2492.10130;0.1.14270;2.0.3997.2704\n\
date|0.1.3306.7754;0.3.7756;2.2.7758\n\
dawn|0.0.12625\n\
day|0.3.6555;2.0.15094.10991;2.2.5153.5304;2.4.4394.10128\n\
dead|2.2.6696.11736\n\
deadline|0.0.4218\n\
deal|0.0.5490.10563;0.1.1898\n\
death|0.0.4817;0.2.8397.3330\n\
decide|0.0.5756.13124;1.0.65.4874;1.1.1596.9395\n\
decision|2.0.2942\n\
declaration|0.0.10150\n\
decline|0.0.10616.10617;2.1.1976\n\
decorate|0.1.6441\n\
decrease|0.0.1091;0.1.1479\n\
dedicate|0.0.11163\n\
deep|2.0.855\n\
definition|0.0.3126;2.0.5772\n\
degree|0.0.2113.4068;0.2.5872.11297\n\
delegate|0.0.7891\n\
delight|1.0.8370.741\n\
deliver|0.0.2078.5598\n\
delivery|2.3.1640\n\
demand|0.0.831.3481;2.1.4825.5703\n\
density|0.0.4769\n\
departure|0.1.892\n\
depend|0.0.6435.3942;2.1.3869.1520\n\
dependent|0.0.592.5563\n\
descend|2.0.12331\n\
descendant|0.0.11664\n\
describe|0.0.11354.3278\n\
description|0.0.868.9661\n\
desert|0.1.367.8534\n\
deserve|1.0.8284\n\
design|0.0.8276.1055;1.0.851.2181;2.0.2932;2.1.250\n\
desire|0.0.8660.8661;1.0.8247.5310;2.0.5005\n\
destination|2.0.7953\n\
destine|0.0.658\n\
destined|1.0.11361\n\
destroy|0.0.5135.5232\n\
destruction|0.0.1912\n\
destructive|2.0.13536\n\
determine|0.0.954.5044\n\
develop|0.0.6834.2551;2.3.123.34\n\
development|0.0.2660.14442\n\
device|0.0.3776\n\
devise|2.0.6580\n\
devote|0.0.7400.538;0.1.1864\n\
devotion|0.0.304\n\
diagnosis|2.0.635\n\
die|0.0.7623.6116;0.3.12435.14082;0.4.1581;2.0.14986\n\
diet|0.0.7980;0.1.7072.2222\n\
differ|0.0.2359.15151;2.0.936\n\
difference|0.1.4075.4971;2.0.12128.1483;2.1.4976\n\
different|0.0.2319.10491;2.0.11521.1049;2.1.2626\n\
difficulty|0.0.5651\n\
dig|0.1.791;0.2.6074\n\
digest|2.1.1887\n\
digestive|2.0.7910;2.1.7451\n\
dinner|0.0.1526.8988\n\
dip|0.0.492\n\
diploma|2.0.856\n\
direct|0.2.4527\n\
disadvantage|0.0.799\n\
disappearance|0.0.846.1156\n\
disappoint|0.2.1811\n\
disapproval|0.0.6511\n\
discourage|0.0.2602\n\
discover|1.0.5361.7420\n\
discovery|0.0.6921.557\n\
discrimination|2.0.7577.5386;2.2.1712\n\
discussion|0.0.4289.3460;0.3.400\n\
disease|2.3.3632\n\
dislike|0.0.5050\n\
display|0.0.3326.6663;0.1.895\n\
dispose|0.0.1722\n\
dispute|0.1.312\n\
distance|2.1.629\n\
distinguished|2.0.1677\n\
distribute|0.0.2361\n\
distribution|0.0.5487;2.0.4776\n\
distrust|0.0.9807\n\
disturb|0.1.4558\n\
dive|0.0.13078;2.0.9702\n\
diversion|0.0.154\n\
diversity|0.0.4191\n\
divide|0.0.2544.7882\n\
divorce|2.1.7400\n\
do|0.2.5218.5703;0.3.829.3808;2.0.1457.1969\n\
doctor|2.0.6310;2.3.6235\n\
document|2.2.1857\n\
dog|2.2.335\n\
domestic|2.0.64;2.1.2306.11712\n\
dominate|0.0.3858\n\
donate|2.0.1236\n\
door|0.0.5926.12278\n\
doubt|0.0.1098;2.1.1518.1232\n\
download|0.0.12251.5972\n\
dread|1.0.1812\n\
dream|0.0.1033;2.1.6483;2.2.4393\n\
dress|0.2.9389.6022\n\
drink|2.1.6686\n\
drive|0.0.6729;0.2.14343;2.1.1101\n\
driver|0.0.523;2.0.1139\n\
drop|0.3.377.15219\n\
drug|0.0.1740\n\
drunk|2.0.1373;2.1.1101\n\
dry|2.1.7490.4691\n\
due|0.0.7795.10634\n\
duty|0.0.6041;0.1.9348\n\
eager|1.0.10545.5159\n\
earn|0.0.8648.8650\n\
earth|0.0.1765.8560\n\
ease|0.1.9791\n\
eat|2.0.1228\n\
economic|2.0.218\n\
economics|2.1.9460\n\
edge|0.0.4881.8849;0.1.5808;2.0.4624\n\
education|0.0.6941.4898;2.0.5169.5425\n\
effect|0.0.12349.13563;2.0.15187;2.1.1171.8630;2.2.196\n\
effective|0.0.134\n\
effectiveness|0.0.7656\n\
efficiency|0.0.4331\n\
effort|1.0.3894.1011;2.4.3942\n\
elderly|1.0.3890.304\n\
electric|2.2.711\n\
electrical|2.1.6641\n\
electricity|2.0.12456\n\
electronic|2.0.3517.339\n\
element|0.0.6773.6776;0.1.2233;2.0.1292\n\
elementary|2.0.9818.5170\n\
elevator|2.0.11464\n\
eloquent|2.0.97\n\
else|2.0.6779;2.1.1674.8251;2.3.6964\n\
embarrassed|1.0.1524\n\
emerge|0.0.1229.6056\n\
emergence|0.0.3032\n\
emergency|0.0.11041\n\
emigrate|0.1.5948\n\
emotion|0.0.7736\n\
emphasis|0.0.11252.6501;2.0.4337\n\
emphasize|1.0.6775;2.0.8719.483\n\
enable|1.0.142.8185\n\
encounter|0.0.7249\n\
encourage|1.0.6757.7123\n\
end|0.0.12228;0.1.2929.11523;0.2.4395.8534;0.3.8806;1.0.1579.1980;2.2.1825\n\
endow|0.0.546\n\
energy|2.1.11703.11705;2.2.3801\n\
engage|0.0.4356.860;0.2.5165.8553\n\
enhance|2.1.1242\n\
enjoy|1.0.1580.4893\n\
enough|2.0.7965\n\
enroll|0.0.96\n\
ensure|1.0.313.7763\n\
entertainment|0.0.973\n\
enthusiasm|0.0.13105\n\
enthusiastic|0.0.11087\n\
entire|2.3.6497.5275\n\
entirety|0.0.824\n\
entitle|0.0.129\n\
envious|0.0.403\n\
environmental|2.0.1365.1498\n\
envision|2.0.14475\n\
equality|2.0.801\n\
equip|0.0.552;0.1.6449.118\n\
equipment|0.0.6644\n\
equivalent|0.0.3998.3398\n\
escape|0.0.1264.12975;2.2.1815\n\
especially|2.1.54\n\
essence|0.0.5373\n\
essential|0.0.1855;0.1.7369.6556\n\
establishment|0.0.3275\n\
estimate|1.0.6516.8716\n\
eternal|2.0.7977.1000\n\
ethics|2.1.7831\n\
ethnic|2.0.9690.5899\n\
evacuate|0.0.99\n\
evaluate|0.0.2135\n\
eve|2.0.13140;2.1.1373\n\
even|2.2.6251\n\
evidence|0.0.4182.2841;1.0.11665.1677;2.1.5639.1102\n\
evil|2.3.1426\n\
evolution|0.0.6253\n\
evolve|0.0.5101;0.1.297.12872\n\
exam|2.1.1454\n\
example|0.0.5616.6863;0.1.2618.4796\n\
excel|0.1.11320\n\
excellent|0.0.363\n\
exception|0.0.1516;0.1.614\n\
excerpt|0.0.4278\n\
excessive|2.1.6106\n\
exchange|2.1.4825.4971\n\
excited|0.0.2745;2.0.11992\n\
excitement|0.2.2716\n\
excuse|0.0.336;0.1.12606;1.0.11392\n\
exercise|2.3.6895.2990\n\
exhibition|0.0.4358\n\
exist|0.0.5782.14449\n\
existence|0.0.466.914\n\
expansion|0.0.3706\n\
expect|1.0.1609;1.1.1884.6112;1.2.77.774;2.0.4584;2.1.1976;2.2.409\n\
expectation|0.0.2471;2.1.10245\n\
expense|0.0.24;2.0.6132\n\
expensive|2.0.1139\n\
experience|0.0.2316.2524;0.1.11780;0.2.6403.12941\n\
experiment|0.1.7099\n\
explain|1.1.9988.7926\n\
explanation|0.0.1209;0.1.538\n\
explode|0.0.1707\n\
explosion|0.0.11123.11122\n\
expose|0.0.8475.5729;0.1.1541.6811\n\
express|0.1.305.3826;2.1.5595.14457\n\
expression|0.0.7947.5883;2.0.7948\n\
extension|0.0.11354.5545\n\
extinct|2.0.596\n\
extra|2.0.8006.8005\n\
extracurricular|2.0.7974\n\
extreme|0.0.614\n\
eye|0.1.9003;2.1.4822\n\
face|0.0.10025;0.3.13232.3321;2.3.374\n\
fact|0.0.375.8445;0.1.7650.7651;2.0.3575.15289\n\
factor|0.0.2574.6801\n\
fail|0.0.821;1.0.1821.7328\n\
failure|1.0.10245\n\
fair|2.1.311\n\
faith|0.0.8150\n\
faithful|0.0.7358\n\
fall|0.0.3988;0.1.3722;0.2.5102;0.4.3725;0.5.883.15168;2.0.12403.3724;2.2.13026\n\
false|2.3.273\n\
familiar|0.0.1477.6538;0.1.568\n\
familiarity|0.0.8576\n\
family|0.1.12359;2.3.1847\n\
famous|0.0.11890.1368\n\
fancy|2.1.13363\n\
fantasize|0.0.6076.6250\n\
far|0.1.8113;0.3.1435.9;2.1.14355.13519\n\
farewell|2.1.654\n\
fascinate|0.0.10932.636\n\
fashion|0.0.7247;2.1.250\n\
fat|2.2.10595\n\
fatal|0.0.12655\n\
fault|0.0.1612.12\n\
favor|0.0.1647.5904;2.3.7393\n\
fear|0.0.7269.5224;1.0.7270.379\n\
fearful|0.0.1150\n\
feasibility|0.0.9946\n\
feature|0.0.14320.2706\n\
federal|2.0.5893\n\
feel|1.1.3521.3412;2.3.9791\n\
feeling|0.0.694.1273\n\
fetch|0.0.4837\n\
few|0.0.14271;2.0.4262;2.1.2220.229\n\
fiction|2.0.6591.10963\n\
field|0.0.4375;0.1.639\n\
fierce|2.1.8724\n\
fight|0.0.10493.2971;0.1.7077.2125;0.2.6269.303;0.3.5182.210;0.4.5179\n\
figure|0.0.1322.4672\n\
fill|0.0.3902.5032;0.1.3823.1802;0.2.5797;0.3.5796\n\
film|0.0.9276;0.1.13183;2.2.15\n\
financial|2.0.2440.7381;2.1.1637\n\
find|0.0.13536.9355;1.2.3800.13563;2.1.430.6826\n\
finish|2.2.1963\n\
fire|2.4.9842\n\
first|0.0.1361.1851;0.1.7339.76;0.2.7580.3969\n\
fit|0.2.2472.15287\n\
flavor|2.1.1742\n\
flee|0.1.5239;2.1.5983\n\
flight|0.0.1703\n\
flock|0.0.7866;0.1.816\n\
flood|0.0.522\n\
floor|0.0.1476;2.2.9372\n\
flow|0.0.10742\n\
flu|0.1.407;2.3.9659\n\
fluent|0.0.1641.670\n\
fluid|2.1.1215\n\
fly|0.0.2212.1574;2.3.112\n\
focus|0.0.1493.5751;0.1.440;0.2.42\n\
fold|0.1.1336;2.0.1926\n\
follow|2.3.892\n\
following|2.0.892\n\
fond|0.0.882\n\
food|0.0.2090\n\
foot|2.3.88\n\
force|1.1.3195.13040\n\
forecast|0.0.218\n\
foreign|0.0.1782\n\
forest|0.0.7461.10872\n\
forever|2.0.1798.10709\n\
forget|1.0.8985;1.2.8983\n\
form|0.1.13002.1407\n\
formal|2.1.8956.7108\n\
formation|0.0.1041\n\
fortune|2.0.1845.3340;2.3.7887\n\
forward|0.0.13010.2970;2.1.7217;2.3.1682\n\
found|0.1.3331;2.0.295\n\
foundation|0.0.1849\n\
fragrance|0.0.1890\n\
free|0.0.1799.13554;0.1.676.13362;1.0.13676\n\
frequency|0.0.11712\n\
fresh|2.3.2266.10677\n\
friend|2.0.11808\n\
friendly|0.0.1367;2.0.4122.942\n\
front|0.0.5751.8314;0.1.12915.8733\n\
fruit|2.2.9434.5730\n\
frustrate|2.0.821\n\
fuel|2.0.6003.712\n\
fulfill|2.1.5163\n\
full|0.0.6626.396\n\
fun|2.0.1160.1015;2.1.3651.7484\n\
function|0.0.1004.2324;0.1.2070.3511\n\
functional|2.1.8181\n\
fund|0.0.8824\n\
fundamental|2.0.39;2.1.3242\n\
further|2.2.856\n\
future|0.0.1499.7578;0.1.2478.2346\n\
gain|2.1.679;2.3.3117\n\
game|2.2.6746.12880\n\
gap|0.1.5377.1211\n\
garden|0.0.14517\n\
gas|2.0.1157\n\
gather|2.1.3354\n\
gender|2.0.801;2.2.1759\n\
general|2.1.2617.8998\n\
generation|0.0.4593;0.1.3667;2.0.7937\n\
genetic|2.0.2415.1657\n\
gentle|0.0.1471\n\
get|0.0.2458;0.1.15094.1542;0.2.1220.7592;0.5.855.12160;0.6.11110.11692;1.0.1465.7422;1.2.5637.12517;2.1.4426.11939\n\
gift|0.2.5321\n\
give|0.0.13350.1533;0.1.1649.1616;0.2.10607;0.3.2620.4887;0.5.7934.13570;2.0.1653.6581;2.2.1812.855;2.3.5437;2.4.10987.3052;2.5.1584.6497\n\
glance|0.0.6568.9267;0.1.12779\n\
global|2.0.872.8346\n\
glory|0.0.13348\n\
go|0.0.1301;0.1.3315.2877;0.2.10405;0.3.4919.8982;0.4.3610.9348;0.5.570;0.6.12278;0.7.1467.7070;0.8.2195.15285;1.0.5306.6331;1.2.2714.6041;2.0.2174;2.2.3724.87\n\
goal|0.0.6244.6245;2.0.6983\n\
gold|2.0.979\n\
good|0.0.13635.7212;0.1.1904.15353;0.4.432;2.1.1326.1403\n\
goods|2.1.4012.956\n\
govern|2.0.2143\n\
government|2.0.99\n\
graduate|0.0.4426.5540;0.2.410;2.1.8843\n\
graduation|0.0.5881.7028\n\
graphic|2.0.8931\n\
great|2.0.1898;2.1.15278.1180;2.3.360\n\
green|2.1.5552.7792\n\
greenhouse|2.1.1157\n\
gross|2.1.1732\n\
ground|0.0.8101.9899\n\
group|0.0.2965.2972;2.0.1237\n\
grow|0.0.3113.2398;0.1.9966;0.2.7000.3692;0.3.4768;1.0.14247.8541;2.2.27\n\
growth|0.0.5801.8096;0.1.6532.8097;2.0.218\n\
guard|0.0.7785;2.0.980\n\
guidance|0.1.3709.662\n\
guide|0.1.5910;2.2.43\n\
guilty|0.0.3346;0.1.11487.11485\n\
habit|0.2.7202.4727;2.2.1228;2.4.1791\n\
habitat|2.0.4855\n\
hail|2.0.5297\n\
half|0.0.5243;0.1.14182.3612\n\
hand|0.0.73.824;0.1.8356.8688;0.2.3928.3533;0.4.4616;0.5.2719;2.5.13327\n\
handful|0.0.6456\n\
hang|0.4.6721;2.0.1502\n\
happen|0.0.8406.5022;1.0.4173;2.0.1437.11799\n\
happy|0.0.11626;0.1.3499.1975;1.0.5322.864;1.1.1052\n\
hard|1.1.1585.799;2.1.14275.1933;2.2.936;2.4.1503.1454\n\
hardly|2.0.7791\n\
harmful|0.0.1345.8628;2.1.1136\n\
have|0.1.5218.5703;1.0.989.7580;2.0.1160.1015;2.1.1060;2.2.15187\n\
head|0.1.48\n\
healing|2.1.10602\n\
health|2.1.5746;2.2.1732.4279;2.3.2779;2.4.5814.759\n\
healthy|2.1.769.3874;2.2.344\n\
hear|0.0.6368.4464;0.1.1634;1.1.773.556\n\
heart|2.2.6117.6119\n\
heat|0.0.347\n\
heavy|2.0.1505.5120\n\
height|0.0.5138\n\
help|0.0.1449.1973;0.3.2630.4114\n\
helpful|0.0.1626\n\
heritage|2.1.6381\n\
hero|2.0.9330\n\
hesitation|0.0.1856\n\
hide|0.1.4370.14305\n\
high|0.0.4690.3111;2.1.5914\n\
highlight|2.0.1101.5275\n\
highly|2.0.8843.152;2.1.8922.8923\n\
highway|0.0.441.11666\n\
history|0.0.12948.11477;0.1.2654.14463;2.1.11350.636;2.2.1176\n\
hit|0.1.4015.4539\n\
hold|0.1.2870.8966;0.3.3559;0.4.5458;1.0.1769;2.1.128;2.2.1748;2.3.8132\n\
hole|0.0.729.3253\n\
holiday|2.0.1052.3221\n\
hollow|2.1.1011\n\
home|0.0.9377.4487;0.1.468.1153;0.2.5544;2.1.3357;2.4.432\n\
homeless|2.1.373\n\
hope|1.0.13511.4548;1.1.2198.1854\n\
horizon|2.0.770\n\
hospitable|0.0.4571\n\
hospital|2.1.1979\n\
hospitalize|0.0.7818\n\
host|0.0.4690\n\
hot|2.2.0\n\
hotel|0.0.5779\n\
hour|0.0.6943.1718;2.4.1088\n\
household|2.1.118\n\
hover|0.0.35;0.1.6074\n\
how|2.2.33.4616;2.3.7020\n\
huge|2.1.742\n\
human|2.0.39.2218;2.1.10099;2.2.1411.6332\n\
humidity|2.0.1231\n\
humor|2.0.5226\n\
hunt|0.0.6331.7843\n\
idea|0.0.3303.3318;0.2.778.12945;2.1.1667.6379\n\
ideal|0.0.5124.3228;2.1.9356\n\
identical|0.0.2996\n\
identify|0.0.14718;0.1.6965.971\n\
ideology|2.0.1207\n\
ignorance|0.0.14074.727\n\
illness|2.2.129\n\
illustration|0.0.3698.11510\n\
image|0.0.5401.5837\n\
imagination|0.0.146\n\
imagine|0.0.6296;1.0.3014.8807\n\
immigrant|0.0.10123\n\
immune|0.0.2708\n\
impact|0.0.3185.6937;2.0.10999;2.1.6942;2.2.5416\n\
implication|0.0.5572\n\
imply|2.0.204\n\
importance|0.0.2018.15147;2.1.8719\n\
important|0.0.10442;0.1.9180.562;2.0.2512.3276\n\
impress|0.0.982;0.1.8576.7950\n\
imprint|0.0.13353\n\
imprisonment|2.0.322\n\
improve|0.0.241\n\
improvement|0.0.11035;2.1.6857\n\
inappropriate|0.0.11018\n\
incentive|1.0.2620.96\n\
inclined|1.0.1513\n\
include|0.1.2672.880\n\
inconvenient|0.0.14004\n\
increase|0.0.6121;0.1.6429;0.2.1791\n\
independent|2.0.40\n\
indicate|1.0.1299.6648\n\
indication|1.0.6166\n\
indicator|0.0.9735.5468\n\
indifferent|0.0.8964.10673\n\
indigenous|2.0.3525.4296\n\
indispensable|0.0.301\n\
indoor|2.0.2408.931\n\
indulge|0.0.6106\n\
industrial|2.0.60.440;2.1.3676.5986\n\
industry|2.0.5416;2.1.3386\n\
infer|2.0.4341.4343\n\
influence|0.0.5361;2.2.7395.8060\n\
inform|0.0.1738;0.1.700\n\
information|0.0.4037.5602;2.2.2288;2.4.2073\n\
initiative|2.0.5699.361\n\
injure|0.0.1705.11123;2.1.3386;2.2.9265\n\
injury|2.1.2871\n\
innovation|2.0.529\n\
inquiry|2.0.1238\n\
insight|2.0.109\n\
insist|0.0.1079.5292;1.1.1526.350\n\
inspiration|0.0.9675\n\
inspire|0.0.9312.4254;1.0.6483\n\
install|0.1.5843\n\
instance|0.0.6085.1077\n\
instinct|0.1.9532.5271\n\
instruction|0.0.9458;2.0.1448\n\
instrument|2.1.9853\n\
insurance|2.1.7406\n\
intellectual|2.0.6651\n\
intelligence|2.0.6702;2.1.2494\n\
intend|0.0.8726;1.0.5477.6804\n\
interact|0.0.485.10258\n\
interaction|2.0.3735\n\
interest|0.0.1490.5619;2.0.7397\n\
interested|0.0.1214.2992\n\
interfere|0.1.2187.478\n\
interior|2.0.2932\n\
internet|0.0.627.850;0.1.8791\n\
interpretation|0.0.4152.10028\n\
interview|0.0.1288.4278;2.0.1058\n\
intimate|0.0.9915\n\
introduce|0.0.728.13016\n\
introduction|0.0.2580\n\
intrude|0.0.3783\n\
invent|0.0.922.1243\n\
invention|0.0.291.1133;2.1.13566\n\
invest|0.0.10703.5044;0.1.6632\n\
investigation|0.0.672\n\
invitation|0.0.1813\n\
invite|1.0.6750.714;2.0.6746.6747\n\
involve|0.0.11740.556;1.0.5562\n\
irritate|0.0.4822\n\
island|0.0.7407.9702\n\
isolate|0.1.1725.8964\n\
issue|0.0.1365.482\n\
jail|0.0.2764.8412\n\
jam|2.0.9423\n\
job|0.1.14245.262;2.1.333;2.4.3850;2.6.1058\n\
joke|0.0.2282\n\
joy|0.0.7313;0.1.10914.10913\n\
jump|0.3.1111.1669;2.2.6268\n\
justification|0.0.7034\n\
keen|0.0.433.7480;2.1.324\n\
keep|0.0.13884;0.2.3725.3908;0.6.12156.338;1.0.2933.961;2.2.2428.6953;2.3.1166\n\
key|0.0.344.4741\n\
kick|2.0.1791\n\
kill|2.2.1605\n\
kind|0.1.748.7758;2.0.3677.14265\n\
kitchen|0.0.7579\n\
knife|0.0.7894\n\
knock|0.4.1882\n\
know|0.2.7838.10961;0.3.576.11638;0.4.11073.2965;1.1.7770.10653\n\
knowledge|0.0.14342.7369;2.0.11408\n\
lag|2.0.6193\n\
land|2.1.1132\n\
language|2.0.9004.7369\n\
large|2.0.96\n\
last|0.0.3102.2898;0.1.15182;2.1.5407\n\
late|2.4.12747\n\
latter|2.1.4604\n\
laugh|2.2.9320\n\
law|0.1.6651;0.2.2740;0.3.6649\n\
lay|2.0.73\n\
lead|0.0.9859.3304;1.0.8661.5626\n\
leader|0.0.7243;0.1.12868\n\
leadership|0.0.1935\n\
leaf|2.1.5435\n\
leak|2.0.3056\n\
lean|0.3.5604\n\
learn|0.0.7735.2523;0.1.3631.14236;1.0.497.2825;1.2.1916.2499;2.1.1670\n\
learning|2.3.6058\n\
leave|0.0.1735.5986;0.2.5047;2.2.432\n\
legend|0.0.9550\n\
leisure|2.1.4024\n\
lend|0.0.13327\n\
length|0.2.2907.9355\n\
lesson|0.1.7443\n\
let|0.3.773;2.1.988;2.2.1747\n\
level|0.0.4935.11185;2.0.3627.5357;2.1.14237.10064\n\
liberation|2.0.7116\n\
license|2.0.1139\n\
lick|2.0.181\n\
lie|0.1.1534;0.3.4452\n\
life|0.0.1013.5962;0.1.2719.643;0.3.5191.9876;2.0.14976.1708\n\
lifetime|0.0.1520\n\
light|0.1.3056\n\
lighten|0.0.2825.11561;2.0.1663;2.1.9588\n\
lightning|2.0.1149.3329\n\
like|1.0.1545.472;2.0.7975.12779;2.1.571.1168\n\
likelihood|0.0.4434\n\
likely|1.0.7304.2794;2.0.6863.2953\n\
likewise|2.0.485\n\
limit|0.0.7463.1051;0.2.12505\n\
limitation|2.0.31\n\
line|0.0.5021.5020;0.1.942;0.3.5019;2.2.12661\n\
link|0.1.1731.5316\n\
list|0.0.12235.6339;0.1.12900.3437;2.1.1079;2.3.8283\n\
listen|0.0.4031.1816\n\
listener|2.0.1520\n\
literacy|2.0.8293\n\
little|0.0.2284.7713;2.1.5993.8202\n\
live|0.0.2967.8802;0.1.1829.1850;0.2.3378;0.3.10245.12390\n\
load|0.0.1668\n\
local|2.0.2670;2.2.99;2.3.7018\n\
locate|0.0.12434.13608;0.2.5808\n\
location|0.0.4039.547;2.0.6971.629\n\
lock|0.0.3508\n\
long|0.0.881.2824;0.2.9832.8388;2.0.1943.14084;2.1.553.1637;2.2.1749\n\
look|0.0.1347.6324;0.1.848.1399;0.2.4810;0.3.13010.2970;0.4.6008.2913;0.5.186.983;0.8.2796.2768;0.9.2459;2.1.7975.5857\n\
lose|2.0.10595;2.1.1471;2.3.9293;2.5.1648\n\
loss|0.0.448.2949\n\
lot|0.0.1840.3650;2.1.1485.3648\n\
love|0.0.3988;0.1.3984.1574;0.2.1426;1.0.1602.13530\n\
low|0.0.4690.3111\n\
lower|2.2.2116\n\
luck|0.2.74;2.1.3027\n\
lucky|1.0.300\n\
luggage|2.1.1051\n\
magic|0.0.2188.10930\n\
main|2.0.3303.3318;2.1.3315.11899\n\
maintenance|0.0.4646\n\
majority|0.0.9720.9719\n\
make|0.0.448.694;0.2.1742.4900;0.3.6988.3668;0.5.7861;0.6.1683;2.0.2942;2.1.2769;2.3.1577.5224;2.4.4633.1079;2.5.11808;2.6.4246;2.8.12128.1483\n\
manage|1.0.272.7461\n\
management|2.0.8954\n\
manager|0.0.1267\n\
manifestation|0.0.6499\n\
manner|2.0.6499\n\
manufacture|2.1.1649\n\
many|0.0.5537.698;0.1.6560.5962;2.0.4616.7328;2.1.9292.15273;2.2.2486.9501;2.3.422\n\
map|2.2.10692\n\
marine|2.0.6836.4933;2.2.3323.9476\n\
mark|0.1.1921.912\n\
market|0.0.4199.4827\n\
married|2.0.4426.11939;2.1.3536.7887\n\
martial|2.0.4198\n\
mass|2.0.8642\n\
massive|2.1.4630\n\
masterpiece|0.0.4536\n\
mastery|0.0.552\n\
material|0.0.1402.3909;2.3.417.3437\n\
matter|0.0.3575.15289;0.1.1648;2.4.8389.1231\n\
mean|0.2.6301;0.3.1308.6299;1.0.1166;1.1.1839.3982;1.2.11653.3675;2.2.8705\n\
meaning|0.0.6445.11372;2.3.9180.6965\n\
measure|2.0.4944\n\
mechanism|0.0.1256\n\
media|2.3.4407.10478\n\
medical|2.0.2414;2.1.12340.2127;2.3.6268.14350\n\
medication|0.1.7531\n\
medicinal|2.0.4247\n\
medicine|0.0.6418;2.0.4433.8304\n\
medieval|2.0.2195.15285\n\
meet|2.4.1825\n\
meeting|2.1.5294\n\
member|0.0.4549.12542\n\
memory|0.0.9454.1081;0.1.4248.1093;2.3.1260\n\
mention|2.0.179\n\
metaphor|0.0.10914\n\
method|0.0.4407.6985\n\
middle|0.0.9982.1308\n\
mile|0.0.1630;0.1.3472.5544;2.1.3433.5290\n\
military|0.0.1233\n\
mind|0.0.4495.1426;0.3.1925.7985;2.2.1166\n\
minor|2.0.4415;2.2.3282\n\
mirror|0.0.11452\n\
mischievous|2.0.944\n\
miss|0.0.5512\n\
missing|1.0.7327;2.0.1015\n\
mistake|0.0.6375;2.0.2769;2.1.683;2.3.1808\n\
mix|0.2.7609;0.3.7606\n\
mixture|0.0.189\n\
model|0.0.15146;0.1.15049.2670\n\
modern|2.0.5196.12570;2.1.8945\n\
modification|2.1.9856.8949\n\
moist|2.0.1131\n\
moment|0.0.15355.1792;0.2.1431;0.5.12606\n\
monetary|2.1.12153\n\
money|2.0.3978;2.1.8587;2.3.6268.14350\n\
month|2.0.849.1091;2.1.30.1741\n\
more|1.1.1832.575;2.0.2933.4156;2.2.8806;2.4.9352\n\
morning|0.0.13579.6039;2.0.15002.1506;2.3.3852.1529\n\
most|2.0.2042;2.2.6443;2.3.6863.2953\n\
motion|0.0.4982;2.0.1217.1274\n\
motivate|2.0.1645\n\
mountain|0.0.1745.6350\n\
mouth|0.0.8834\n\
move|0.0.2688.3873;0.2.5337;0.3.15314;2.1.2419\n\
movement|0.0.5760.1869\n\
movie|0.0.6894.4427\n\
much|0.2.998.8542;2.0.8376.1587;2.1.7208.2414;2.3.7953.11895\n\
music|0.1.5556.7883;2.2.4528\n\
musical|2.0.9853\n\
naked|2.0.9003.150\n\
name|0.1.10454\n\
nap|2.0.1308\n\
nation|2.0.7891;2.1.143\n\
national|2.0.7646;2.1.1052.3221;2.3.8\n\
native|0.0.5851;2.1.670\n\
natural|2.0.8081.13996\n\
nature|0.0.4935;0.2.8281.8709;2.0.10099;2.1.550\n\
near|2.0.2478.2346\n\
necessity|0.0.1996;0.2.1189\n\
need|0.0.8690;0.1.12005.4845;1.0.3315.9995;1.1.4814.7581;2.1.15324;2.3.2182;2.4.2746\n\
needy|2.1.8824\n\
negotiate|0.2.1851\n\
neighborhood|0.0.304\n\
neighboring|2.0.10754\n\
nervous|0.0.10168;2.2.2141.15155\n\
network|0.0.2913\n\
new|2.0.2478.6233\n\
news|0.0.1255;0.1.335;0.3.13764;2.0.9232.5964\n\
newspaper|0.0.446\n\
next|0.0.3925;2.0.203.1668;2.1.15218.5163\n\
night|0.0.1556.5330;0.1.8370;0.4.2766.15115;2.0.1650.7419;2.4.4394.10128\n\
norm|2.1.9205\n\
note|1.0.6106.6856;2.3.437.1278;2.4.6166.1391\n\
nothing|0.2.3545\n\
notice|1.0.6229.6230\n\
now|0.1.14281.4092;0.3.8830;1.0.9359.616;2.1.8792.8366;2.2.10384\n\
nuclear|2.0.13162.1607\n\
number|0.0.1622.11774;0.1.2381.2492;0.2.8091;2.0.96;2.3.27\n\
obey|2.0.659\n\
objective|0.0.1388\n\
observation|0.0.1708;2.0.9366\n\
occur|0.0.1941;0.1.12731.5372\n\
ocean|0.0.10356.10772;2.0.10524.5348;2.2.10726\n\
odd|2.2.5296\n\
offer|0.0.59.10403;1.0.1525.1420\n\
officer|2.0.6369\n\
often|2.0.1981.6617;2.2.7020;2.3.4024\n\
oil|2.0.10999.3308\n\
old|2.3.2354\n\
once|0.0.8874;2.1.3667;2.2.5744;2.3.3099\n\
only|2.1.5527;2.3.4629;2.4.1281\n\
open|0.0.533.7867\n\
operation|0.1.5153\n\
opinion|0.1.8151;2.0.6609;2.4.65\n\
opportunity|0.0.6420;1.0.4167.6421;2.2.3963\n\
opposition|2.1.521\n\
opt|0.0.5127\n\
optimistic|0.0.2286\n\
order|0.0.805.681;0.5.1785;1.2.3468\n\
ordinary|2.0.1334.874\n\
organic|2.0.1742\n\
organization|0.0.7177.2959;2.1.13362\n\
origin|0.0.1038.12870\n\
originate|0.0.8136.8135;0.1.8138.3929\n\
other|0.1.357.2796;2.0.73.824;2.1.756.5730;2.5.3779\n\
otherwise|2.1.6651\n\
out|2.2.943\n\
outbreak|0.0.402.500\n\
outcome|0.0.1321.11869\n\
outer|2.0.1764.10017;2.1.9614\n\
outlook|0.1.6941\n\
outnumber|0.0.303\n\
outside|0.2.10055.5483;2.0.11630;2.1.1782.9419\n\
outward|2.0.5462\n\
over|2.0.8046.967;2.1.8911.1797;2.2.8536.10415;2.3.100.2018;2.5.15094.1542\n\
overdo|2.0.6817\n\
overhead|2.0.6075\n\
overthrow|2.0.2221\n\
owe|0.1.1504.7853\n\
own|0.0.2706.1289;0.1.597.4261\n\
owner|0.0.7157\n\
pace|2.0.5010.371\n\
page|0.1.3798.5161\n\
pain|2.0.1794.9567;2.3.3117\n\
painful|0.0.8684\n\
paint|2.1.183\n\
painting|0.0.7149.7772\n\
pair|0.0.5922\n\
panic|0.0.1566;2.1.273\n\
paper|0.0.8543.4094\n\
paragraph|2.0.2049.3303\n\
parent|0.0.212\n\
park|0.0.9699.335;2.0.7646;2.4.3462\n\
part|0.0.2114.9544;0.1.10783;0.3.6443;0.4.4605;2.0.8185.2384;2.2.628.2991\n\
participant|0.0.6095\n\
participate|0.0.6269.6270\n\
partner|0.0.10814\n\
party|0.0.1650.479\n\
pass|0.0.3935;0.2.1260;0.3.879;0.5.15189.1226;2.0.1454.1089\n\
passenger|2.1.3734\n\
passion|0.0.2278.4714\n\
past|0.0.3461.4125\n\
patent|0.1.2495\n\
patrol|0.0.5371\n\
pattern|0.0.430.5575;0.1.4968.3617\n\
pay|0.1.410;2.0.4884.7147;2.1.1420;2.3.3011\n\
payment|0.0.5940\n\
peace|0.1.1931.6248;2.2.7768\n\
peak|0.0.5271;0.1.10769;2.2.1008\n\
peer|2.0.10607\n\
people|2.0.1376.8911;2.1.2220.4410\n\
per|2.0.1850;2.1.853\n\
perceive|2.0.4871.589\n\
percent|0.0.1553.1732\n\
percentage|0.0.1989.11377\n\
perfect|0.0.294\n\
perform|0.0.14272.6032;0.1.4458\n\
performance|0.0.7520.474;0.1.5386.1098\n\
period|0.0.8629.5961\n\
perish|0.0.367\n\
permanent|2.0.2273\n\
permission|0.1.6650.240;1.0.6891\n\
persist|0.0.33\n\
person|0.0.3631.14418;2.1.853\n\
persuade|1.0.2217.7267\n\
pet|2.0.15073\n\
philosophy|0.0.216\n\
phone|0.1.5706\n\
photo|0.0.13590.7542\n\
photograph|0.0.10490\n\
pick|0.0.5269.8598;0.1.1543;0.2.1921;0.3.5268\n\
picture|0.0.14470.4950;0.1.9874.7126\n\
piece|0.0.959.966\n\
pile|0.1.11736\n\
place|0.0.1943.2888;0.1.12867;0.2.1650;2.0.5936.8724;2.2.5318\n\
plain|2.0.2947.4688\n\
plan|0.0.732.13037;1.0.75.8843;2.0.10524\n\
plane|0.0.6407;2.1.7763\n\
plant|0.0.14517;2.1.961\n\
play|0.0.3285.8378;0.3.1128;2.1.1135;2.2.881.3277\n\
player|2.0.10653\n\
plead|0.1.321\n\
pleasant|0.0.1183;2.0.4692\n\
please|0.0.5853.10837;1.0.6095;1.1.1585\n\
plot|1.0.331\n\
pocket|0.0.13041\n\
point|0.0.13554;0.2.1164.4751;0.3.2136.2392;2.5.4135\n\
police|2.2.6369\n\
policy|0.1.8105\n\
politics|0.0.1935\n\
pollution|0.0.2161;2.1.942\n\
poor|0.2.1891.3939\n\
popular|0.0.5916.1613;0.1.14254.14323;2.0.2684.8343\n\
popularity|0.0.4423.10435\n\
population|0.0.3118.467;2.0.4244;2.1.9718\n\
portray|2.0.7146\n\
position|0.1.13742\n\
positive|2.1.6688\n\
possibility|0.0.7377.1311;1.0.6376\n\
possible|2.0.1606\n\
postal|2.0.4045.78\n\
potential|0.0.1846.5501;2.1.5503\n\
pour|0.0.767\n\
poverty|0.0.988;2.1.1699\n\
power|0.0.5839.8182;2.1.13162.1607;2.2.11503.369\n\
practice|0.2.9305.8516\n\
pray|0.0.2064.10835;0.1.11239.3790;1.0.2237\n\
precaution|2.0.1150;2.2.5557\n\
precedence|2.0.2767.14044\n\
predict|1.0.7158.1050;2.0.8105\n\
prefer|1.0.1382.13744;1.1.6385\n\
preference|0.0.3172.6904\n\
preparation|0.0.814.2992\n\
prepare|0.0.15175.5979;0.1.7196;0.3.4855;1.0.6374.1598\n\
presence|0.1.4199.1123\n\
present|0.2.6113\n\
president|0.0.12472.6399;2.1.10126\n\
press|0.1.11097;0.2.7809\n\
pressure|0.2.6701.372;1.0.6098;2.0.10607;2.1.5269.11009;2.2.4142\n\
pretty|2.1.8789\n\
prevalent|0.1.4650\n\
prevent|0.0.3184.3251;0.1.5109.13948\n\
preventive|2.0.1276.486\n\
preview|0.0.10641\n\
price|0.1.12712.4971;2.1.5914\n\
pride|2.0.11322.1786\n\
primary|2.1.1816.7127;2.2.6243\n\
prime|2.0.11426.11974\n\
principle|0.2.6073\n\
print|0.0.1377;0.2.370\n\
prison|0.0.4123;2.0.11721\n\
privacy|0.0.628\n\
privilege|0.0.1084.1892\n\
prize|2.1.5842.4210;2.2.2576\n\
problem|0.0.6786.1393;0.1.9762.1140;2.0.6258.1134;2.3.4588.12450;2.4.9028\n\
procedure|0.0.2135\n\
proceed|0.1.7763\n\
process|0.0.13556.1494;0.1.2524.13282;2.0.3157.4189;2.1.5654.4175;2.2.8385\n\
product|2.0.2222\n\
production|0.0.5342.14355;2.0.8642;2.1.3675\n\
productivity|2.0.277\n\
profit|0.0.8090;2.0.8091\n\
profound|0.0.1337\n\
program|0.0.1176;2.1.6622\n\
progress|0.2.9169;2.1.360;2.2.6683\n\
project|2.3.4311\n\
promise|0.1.5163\n\
promote|2.1.793\n\
prone|0.0.9593\n\
proof|0.0.1095.669;1.0.2028.15071\n\
proper|2.3.5407\n\
proposal|1.0.449\n\
propose|1.0.1145\n\
prospect|0.0.4885\n\
prosperity|2.0.438\n\
protect|0.0.13610.645;2.0.4813.14480\n\
protection|0.0.1410;0.2.4808;2.0.1365.1498\n\
protective|0.0.397\n\
protein|2.0.4690\n\
protest|0.0.801;0.2.926;1.0.8412\n\
proud|0.0.12090.2848\n\
prove|1.1.6177.958\n\
proverb|2.0.9016\n\
provide|0.0.598.1019;0.1.7448;0.3.9408.2206\n\
psychological|2.1.10731\n\
public|0.0.6033;0.2.7700.60;2.0.4245.1817;2.1.5746;2.3.1349.2057;2.5.2617.8998\n\
publication|0.0.11998.10150\n\
publish|0.0.5103.7205\n\
punish|2.0.1534\n\
purchase|0.1.1755;2.0.7683;2.2.7555\n\
pure|2.0.11145\n\
purpose|0.0.8049;0.2.59.3312;2.0.4183.4686;2.3.685\n\
pursue|2.1.969\n\
pursuit|0.1.5593\n\
push|1.0.5502\n\
put|0.1.10348.11452;0.2.1717;0.3.9841;0.7.7669;0.8.8033;2.1.4142\n\
puzzle|0.0.2280;0.2.1026\n\
qualify|0.0.518;0.1.698.1533\n\
quality|0.1.10999.13029\n\
quantity|0.0.5308.1401\n\
quarter|0.0.10870.8208\n\
quest|0.0.1176\n\
question|2.4.4723\n\
quick|1.0.5479\n\
quit|2.0.3850;2.2.5862\n\
quite|2.0.4262\n\
racial|2.0.7577.5386\n\
rain|2.0.1505.5120;2.4.125\n\
raise|2.0.6268.14350\n\
range|0.1.4949.138;0.3.509;2.0.5647.5645\n\
rapid|2.2.8051\n\
rate|0.0.8679;0.3.2849\n\
rather|2.0.1751\n\
reach|0.0.1113;0.1.1218;2.0.1088\n\
react|0.0.13590.7544;0.2.1788\n\
reaction|0.0.2471;2.1.2709\n\
read|2.0.9547;2.3.415\n\
ready|0.0.7158.5307;1.0.8536.8538;2.1.2877\n\
real|2.1.4716;2.2.5935.13003;2.3.13012;2.4.7070\n\
reality|0.0.226\n\
realize|1.0.526.1714;2.0.966;2.2.2018.15147\n\
rear|2.0.12137\n\
reason|0.0.6029.10245;0.3.801;2.0.2582;2.1.3315.11899\n\
rebel|0.0.8814\n\
recall|0.2.1\n\
receive|0.0.709.1136;2.1.304;2.4.4443.12411\n\
recent|2.0.15278.5413;2.1.1490.8815;2.2.7127\n\
recession|0.0.438\n\
reckless|2.1.3052\n\
recognition|0.2.591\n\
recognize|0.0.1917;0.1.11658;1.0.12868\n\
recommend|0.0.8844;0.1.707;1.0.101;2.0.8843.152\n\
record|0.1.10984.7379;2.3.2809\n\
recover|0.0.7261.7256\n\
reduce|0.0.1145;2.0.3321;2.1.9433.932;2.2.8450.4120\n\
reduction|0.0.7270.98\n\
refer|0.0.5847.12341;0.2.10060;2.0.12296\n\
reflect|0.0.3404;0.1.7499\n\
reflection|0.0.7032\n\
refuse|1.0.6393.7261\n\
regard|0.0.1342.9914;0.1.908.9389;0.4.6901\n\
region|0.1.11317\n\
regional|2.0.699\n\
register|0.0.1451\n\
regular|2.0.6895.2990\n\
regulation|2.0.3271.659\n\
relate|0.0.2471.5369;0.1.6560.2849;2.0.14296.4776\n\
relation|0.1.11937\n\
relationship|0.0.6560.4158;2.3.6937\n\
relax|2.1.817\n\
release|0.1.712\n\
relentless|2.0.5355\n\
relevant|0.0.5687\n\
relieve|2.1.1966\n\
religious|2.0.2195.15285\n\
reluctant|1.0.812\n\
rely|0.0.3327.2395\n\
remain|0.0.3235;2.1.1912\n\
remark|1.0.8250\n\
remember|1.1.1825\n\
remind|0.0.4629\n\
reminder|0.0.11460;1.0.8733\n\
removal|0.0.3193\n\
remove|0.0.766.7608\n\
renewable|2.0.3801\n\
rent|0.1.153\n\
replace|0.1.118\n\
reply|1.0.1595\n\
report|0.0.6417.1736;0.1.9453;1.1.14182\n\
representation|0.0.11624.13237\n\
representative|0.0.3858\n\
reproduction|0.0.9879\n\
reputation|0.1.447\n\
request|0.0.11.4126\n\
require|1.0.5263.5768;1.1.1094.8923;1.2.15063\n\
requirement|0.0.1009\n\
research|0.0.9476.11705;2.2.4311;2.3.11738.2117\n\
researcher|0.0.9822.4375;2.0.9563.6538\n\
resemblance|0.0.14194\n\
reservation|0.1.1704;2.0.3024\n\
resident|0.0.5272\n\
resist|1.0.10114;2.1.1779\n\
resistance|0.0.844\n\
resistant|0.0.2344.6728\n\
resolution|2.2.42\n\
resort|0.0.2458.9222\n\
resource|2.0.8081.13996\n\
respect|0.0.1531;2.0.10835;2.2.13728\n\
respond|0.0.8254.4592\n\
response|0.0.2023.7247;0.1.15167.861\n\
responsible|0.0.762.645\n\
responsive|0.0.1302\n\
rest|0.0.5805;0.1.1065.4439;2.0.1956;2.3.11328.1907\n\
restrict|2.1.1571\n\
result|0.0.10677.2083;0.1.10423.8427;0.2.595.1505;0.3.1409.694;0.4.226.326;2.0.2268.2906\n\
retain|2.0.4041\n\
retire|0.0.6342;0.1.8661\n\
retirement|0.0.1716.6464\n\
retreat|0.1.164.5000\n\
return|0.0.11100.3873;0.1.1463.6103;0.3.4712.4711;2.0.3359.3549;2.1.1909.15239\n\
reveal|1.0.6526.1154\n\
revenue|0.0.12466\n\
revolution|2.0.3676.5986\n\
revolutionary|2.1.1133\n\
revolve|0.0.8695\n\
rich|0.0.2317.8594;0.1.644.3358\n\
rid|2.0.1220.7592\n\
right|2.0.39.2218;2.2.14360.1979;2.3.8792.8366\n\
rise|0.0.6912.7085;0.3.955;2.0.10987.3052\n\
risk|0.0.2116.10629;0.1.666.378;1.0.1346;2.2.4322.9433\n\
road|0.0.2133.14112\n\
roam|0.0.13553\n\
rob|0.0.4396\n\
role|0.0.881.3277;0.1.2853.3456\n\
roll|0.0.245;0.2.2901\n\
root|0.0.8299.1426\n\
rule|0.3.3352;2.2.3271.659\n\
rumor|0.0.850\n\
run|0.3.718;0.5.714.1460;0.6.1749;0.7.5299;2.1.1842\n\
rural|2.0.634.10145\n\
rush|0.0.1400.7024\n\
sad|2.0.8141;2.1.1453\n\
safe|0.1.3501.14920;1.1.9340\n\
safety|0.2.11122.705\n\
sail|2.0.3233\n\
sake|0.0.2990.9458\n\
sale|0.0.7158\n\
salt|2.4.2313\n\
same|0.0.6995.14396;0.1.14.8873\n\
sand|0.0.4183\n\
satisfied|0.0.856.1262\n\
satisfy|0.0.856;2.2.10992\n\
save|0.0.7558.8484;0.3.15215;1.0.1093;2.0.8587\n\
say|0.0.5322;1.0.1765.6743\n\
scale|0.0.10573\n\
scarcity|0.0.756\n\
scene|0.1.3671;0.2.4263\n\
schedule|0.1.5893;0.2.1390;1.0.46.718;2.1.1288\n\
school|0.0.2597;0.2.5386;2.4.5862;2.5.2710.8791\n\
science|2.0.12860.437;2.1.272.4284;2.4.6591.10963\n\
scientific|2.0.1558.5052;2.1.5639.11665\n\
scientist|2.0.3119.4730\n\
score|0.0.11215\n\
scorn|0.0.13728\n\
scratch|0.0.4322\n\
scream|0.0.8165\n\
sea|0.1.14405.5493;0.2.12932.13767;2.0.3627.5357;2.1.2161\n\
search|0.0.2766.7701;0.2.6385.6130\n\
season|2.0.4691\n\
seasonal|2.0.1008\n\
seat|0.1.6526\n\
secret|0.1.5335;0.2.2589.6953\n\
section|0.0.8224.7591\n\
security|0.0.14418;2.0.8;2.1.980\n\
see|1.1.2350.15172;2.0.1386;2.1.6310;2.5.8366\n\
seek|1.0.541;2.0.7790\n\
seem|0.1.11010;1.0.1458.13689;2.0.9735;2.1.3483.6568\n\
seize|2.2.3114\n\
select|0.0.5554;0.2.9359.9673;2.0.6980\n\
selection|0.0.12505.880\n\
selfish|2.0.1717\n\
sell|0.0.7547.1780;0.3.4127;2.0.1537\n\
send|0.0.2065.6375;0.2.2281\n\
senior|2.1.10842\n\
sensation|0.0.10063.1197\n\
sense|0.1.4490;2.0.1577.5224;2.3.5226\n\
sensitive|0.0.7637.1761\n\
separate|0.2.4415;0.3.3480\n\
series|0.0.6673.8617\n\
serious|2.1.4588.12450;2.2.129\n\
seriousness|0.0.6193.271\n\
serve|0.1.11460.9830;0.2.6052;0.3.1233;2.3.4177.4183\n\
service|0.0.255;0.3.12302;2.0.1239;2.1.6241.7341;2.2.4134;2.3.1233\n\
set|0.0.7096.14271;0.1.9432;0.3.1778.5859;0.4.10196.8824;1.1.3608;2.4.3233;2.5.13537\n\
settle|0.0.7723;0.1.6483.7725;0.3.7099.3951\n\
several|2.0.962.9309\n\
severe|2.0.13568.8722;2.2.7574.1544;2.3.2658.5562\n\
severity|0.0.3943\n\
shade|0.0.428\n\
shake|0.0.404\n\
shape|0.0.1184;0.2.7865.3636;2.1.964\n\
share|0.0.1905.277;0.1.4894;0.2.10975.7913\n\
shed|0.0.13749\n\
shelter|0.1.10980.7709\n\
shield|0.0.342\n\
shock|0.0.1475;1.0.556\n\
shoot|2.3.3722\n\
shop|2.0.5306.11747\n\
short|0.0.13026.1678\n\
shortage|0.0.10677.7080;2.0.30\n\
shorten|2.0.8051\n\
shot|2.0.6634\n\
show|0.0.4771.14006;0.1.9388;0.2.8988.2859;0.4.13453;1.0.2113.8445;2.0.12389.4440;2.3.1531\n\
shuffle|2.1.14034\n\
shuttle|2.1.1720.9432\n\
sick|2.0.2459.7303;2.3.6957.1891;2.4.3347\n\
side|2.0.1171.8630;2.3.11725\n\
sigh|0.1.773\n\
sight|0.0.6433;0.5.4102\n\
sign|0.0.1939.2274;0.2.4240.6660;1.0.7468;2.6.908\n\
significance|0.0.11349.11353;0.1.2837\n\
significant|0.0.8819\n\
silence|0.0.5458\n\
silent|2.1.73\n\
similar|0.0.14448.4641;2.1.15019\n\
simple|2.3.1618\n\
since|0.1.748.8046;2.1.9390\n\
single|0.0.529;2.0.5230\n\
sit|0.0.1598.1540;0.1.6772.8101;2.1.15199.4458\n\
site|0.0.8288.3685\n\
size|0.0.2573.6660;0.1.5826.11351\n\
skeptical|0.0.95\n\
sketch|0.0.4986\n\
skill|2.0.25.13;2.2.3274.9735\n\
skilled|0.0.6768;2.1.11255.5239\n\
skillful|0.0.1761\n\
sky|0.0.1186.1736;2.2.2107\n\
sleep|0.0.7456\n\
slender|2.0.1228\n\
slice|0.0.11723\n\
slip|0.1.671;2.1.488\n\
slow|0.0.766.6590;1.0.5517;2.0.9910\n\
small|2.0.767;2.2.336;2.5.2224\n\
smell|0.1.12922.6233;2.1.2153.8639\n\
smile|0.0.7277\n\
smooth|2.1.7870\n\
soak|0.1.6545\n\
social|2.1.3274.9735;2.2.3854.7751;2.3.9028;2.5.2849.8746\n\
society|0.0.1133.5462;2.0.8945\n\
soft|2.1.1114\n\
solar|2.0.11703.11705\n\
solid|2.1.1849\n\
solution|0.0.506.1439\n\
solve|2.0.6258.1134;2.2.6261\n\
some|0.1.7417;2.2.1352\n\
soon|2.0.1606\n\
sorry|0.0.1595\n\
sort|0.0.1684.7221;0.2.5094;2.1.3598.5708\n\
sound|0.1.2011.3667\n\
source|0.0.4080.4197;0.1.5966.3311\n\
space|0.2.3470.8128;2.0.1764.10017;2.3.161.5366;2.4.262\n\
spare|2.0.2107;2.2.6320\n\
speak|0.0.4033.8466;0.1.930.4035;0.5.10896;2.3.3937\n\
speaker|0.0.357.670\n\
special|2.1.2182\n\
specialize|0.0.3405\n\
specialized|0.0.3405;2.0.4911\n\
species|0.0.3292.9866\n\
speech|0.0.736;2.0.1812.855\n\
speed|0.1.347;0.2.5344.7182\n\
spend|0.0.9276.8502;2.0.3190\n\
spicy|2.0.94\n\
spirit|0.1.7289.6696;2.3.1873\n\
spite|0.0.9232\n\
split|0.0.6770\n\
sport|2.0.5301;2.4.1379\n\
spot|0.0.1713\n\
spread|0.0.3112.10831;0.3.6992;0.4.2681.145;2.0.850\n\
squeeze|0.1.1269\n\
stability|2.0.2102\n\
stack|0.1.6569\n\
stage|0.1.54.741;0.2.4221.3404\n\
stand|0.0.5919.9338;0.3.11041;2.1.6769\n\
standard|0.0.1695.1700;2.0.1697\n\
star|2.1.3722\n\
start|0.0.495.11694;0.4.6401;1.0.12625.4255;1.1.6866.9292;2.0.4261.4322;2.2.6039\n\
startle|2.0.12553\n\
starve|2.0.4961\n\
state|0.0.9205.4883;1.0.9565.6891\n\
statement|0.1.14262.2657\n\
station|2.4.4780\n\
statistics|2.1.4206\n\
statue|0.0.11725\n\
status|2.0.3854.7751;2.1.5468\n\
stay|0.0.89.1382;0.1.1967;0.2.3470.7617;0.3.12226.15192;2.0.769.3874\n\
steady|2.2.9910\n\
step|0.2.5564;2.1.3593.6490\n\
stick|0.0.2214.7432;0.3.784;2.0.4524.3183\n\
still|2.1.4458\n\
stock|0.1.8688\n\
stop|0.2.13576.12278;1.0.75.2302\n\
storage|2.0.4041.473\n\
store|0.1.104.8128\n\
story|0.0.1038.3995;0.1.7149.7776;2.0.8877\n\
strait|2.0.10753\n\
strange|0.0.1327.1659\n\
strategy|0.0.10585\n\
stray|2.0.335\n\
street|0.0.9821.6335;0.2.14294.874;2.0.5471\n\
strength|0.0.4866\n\
stress|2.5.8450.7478\n\
strike|0.0.74;0.3.1149.4780;2.1.7974\n\
strip|2.0.222;2.1.1044\n\
strive|0.0.3242;1.0.7770\n\
strong|0.0.10605;2.3.7598\n\
structure|0.0.1001.8805\n\
struggle|0.1.454;1.0.8591\n\
student|0.0.8053.5972\n\
study|0.0.11807.13996;0.1.5360.5176;2.0.12389.4440;2.1.4712;2.4.1237;2.5.11408\n\
stumble|0.1.1056\n\
subject|0.0.193.687;0.1.7055.6214\n\
substance|2.1.8626\n\
substitute|0.1.515;0.2.1068\n\
suburb|0.0.1817\n\
succeed|0.0.4533.1851;0.1.57\n\
success|0.0.4258\n\
successful|0.0.10647.5622\n\
such|2.0.4744.2001\n\
suck|0.0.6289\n\
sudden|0.0.1651\n\
sue|0.0.12251.8208\n\
suffer|0.0.4255.9986\n\
sugar|2.1.11009\n\
suggest|1.0.5770.178;1.2.4884.11817;2.1.5586\n\
suggestion|0.0.1343\n\
suicide|2.0.169\n\
suitable|0.0.6980.4888\n\
sum|2.0.9485.1537\n\
sun|0.1.247\n\
superior|0.0.1893.12199\n\
supplier|0.0.5776\n\
supply|0.2.5702.6945;0.3.273;2.0.4825.5703\n\
support|0.0.9939.8949;2.0.1847;2.1.2440.7381\n\
supporter|0.0.8587\n\
suppose|0.0.5324.3536\n\
sure|0.0.1842;0.1.462;1.0.103.4636;1.1.1079.15199;2.0.4633.10346\n\
surface|0.0.2840.10912;0.1.7432.10998\n\
surgery|2.3.11026.5048\n\
surprise|0.0.6469;1.1.4428;2.0.4692\n\
surprised|0.0.1258;0.1.6373;1.0.4428\n\
surround|0.0.8131.757;0.1.4326\n\
survey|0.0.2479;2.1.417\n\
survival|2.3.10647\n\
survive|0.0.3848\n\
survivor|0.0.9115\n\
suspend|0.1.1535\n\
suspension|2.0.9925\n\
swap|0.1.11465\n\
swear|1.1.9520;2.0.12556\n\
swing|0.0.10610\n\
switch|0.0.5407\n\
symbol|0.0.5721.6879;0.1.2920;2.1.170\n\
sympathy|0.0.4814\n\
system|0.0.11057.2043;0.1.3405.8395\n\
table|0.0.7312.8308;0.1.1092\n\
tablet|2.0.6850\n\
tactic|2.2.11752.11751\n\
take|0.0.5409.7305;0.1.12332.6112;0.3.24.1488;0.4.5388;0.5.1360.1234;0.6.8185.2384;0.7.13624.5578;0.8.3582.10087;0.9.7870;0.10.1716;2.0.5936.8724;2.4.4433.8304;2.5.8436;2.6.8937\n\
talk|0.0.1546.1875;0.1.8974.1671;0.2.4820.4373;2.1.336;2.3.1613\n\
tall|2.2.11289;2.3.10416\n\
tap|2.0.103.5709\n\
target|0.0.10521.10517\n\
task|0.0.14348.7596\n\
taste|0.2.6820.701\n\
tax|0.0.5941\n\
tea|2.0.1303;2.3.2357.9541\n\
teach|0.0.5692;0.1.10489;1.0.9885.1470\n\
tear|0.1.490;2.0.1713\n\
tease|0.0.10607\n\
technological|2.0.1585\n\
technology|2.0.5196.12570;2.4.12860.437\n\
teenager|0.0.8814.10300\n\
television|0.0.7123\n\
tell|0.1.3548;0.2.1704;1.0.10507.9841;2.0.8877.9157;2.4.9469;2.5.9588\n\
temperature|0.1.1608.5081;2.2.1413\n\
tempt|1.1.1793\n\
temptation|0.0.1779\n\
tend|1.0.2214.2226;2.0.7188.9971\n\
term|0.1.3716.5310\n\
test|0.2.9356;2.4.1232\n\
testimony|0.0.13348\n\
thank|0.0.1545.6164\n\
that|0.0.1536.6980;0.1.9359.616;2.0.13642.13980;2.1.1990.5435;2.2.8217.10934\n\
theme|0.0.7627.98;2.0.3462\n\
theory|0.2.7007\n\
therapy|0.1.12409;2.1.4443.6129\n\
there|0.0.6875.4820;2.2.1765.6827;2.3.605\n\
thing|0.0.1370.391\n\
think|0.0.4733.3026;0.1.6561.1812;0.5.10840;1.0.1572.4183;2.1.3024\n\
thirst|2.0.1540\n\
thought|0.0.1293\n\
threat|0.0.2172.3323;2.0.9839\n\
threaten|1.0.7547.1144\n\
thrive|0.0.12059;0.1.5338.7025\n\
through|0.1.3315.2877;0.3.14066;2.1.13167\n\
throughout|2.0.11350.636;2.2.4359\n\
throw|0.4.8598\n\
tide|0.0.3812.8427\n\
tie|0.0.7933;2.1.10354\n\
tight|2.1.1288\n\
time|0.0.1748.1455;0.2.14.8873;0.3.12285;0.4.13729.986;0.6.8842.10692;0.8.14291;0.11.1167.7511;2.4.8949.1801;2.5.1060;2.7.100.2018;2.8.154.1363;2.9.6234\n\
tip|0.0.1622.3289\n\
tired|0.0.1389\n\
title|0.0.3324.6950;0.1.5209.6949\n\
tolerance|0.0.1679\n\
tolerate|1.0.1320\n\
toll|2.0.3128.6528\n\
tone|0.1.5160.8749\n\
tongue|2.1.488\n\
tool|0.0.552.2052\n\
top|0.0.4695;0.1.4330.10645;2.0.7276\n\
topic|0.0.38;2.1.332\n\
total|2.1.416.405;2.3.739\n\
tour|0.0.5314.3459;2.1.43\n\
tourism|2.0.5416\n\
toward|2.0.3809.5606\n\
town|0.0.1382.6266;2.0.5547.1404\n\
toxic|2.1.2161\n\
track|2.2.5299\n\
trade|0.0.3097;0.2.5801;2.1.4012.4768;2.2.311\n\
tradition|0.1.6605.9483\n\
traditional|2.2.3934\n\
traffic|2.0.9423;2.2.2035.4966;2.3.1605\n\
train|0.2.7342;2.2.7267;2.4.6004.6622\n\
training|0.0.6621.245;2.1.6622\n\
transform|0.0.4533.711;2.0.5304\n\
transformation|2.0.5985\n\
translate|0.0.3714\n\
transmission|0.0.11503.12395\n\
transplant|2.1.13140\n\
transport|0.0.1592;2.0.1235\n\
transportation|2.0.4245.1817;2.1.8705\n\
trap|0.0.1632.233\n\
trash|2.2.5272;2.3.857\n\
travel|0.0.2278.3432;0.1.1673.3470;0.2.7394;0.3.10347\n\
treat|0.1.7236.373;0.3.10743\n\
treatment|0.0.3898;2.0.4443.12411;2.1.12340.2127\n\
tremble|0.0.243\n\
trend|0.1.6324\n\
trial|0.0.1538\n\
tribute|2.0.216.2109\n\
trip|0.0.5754.4745;0.1.6932;2.0.1647\n\
triumph|0.0.8009\n\
trouble|0.0.1501;2.0.11692\n\
true|0.1.14427.10418;2.3.2651\n\
try|0.2.1191;1.0.1611.7475;1.1.1387.3724;2.0.6321.11322;2.2.14275.1933\n\
turn|0.0.12239;0.1.12242.12456;0.2.1441;0.3.1323.3611;0.4.10218.10549;0.5.10088.5552;0.6.692.1982;0.9.5893;0.11.10987.1681;2.0.7964.8937;2.1.12164\n\
twice|2.0.9210;2.2.3024;2.3.9209\n\
twist|2.0.1012\n\
type|0.0.4356.2996;2.1.5530.5688\n\
unable|1.0.6877.5491\n\
uncomfortable|2.0.1926;2.1.1440\n\
uncommon|2.0.3960\n\
under|2.1.6823\n\
understand|1.0.8428.11659;2.4.1421.3177\n\
uneasy|2.0.2220\n\
unity|2.0.925\n\
universe|2.1.4620\n\
university|2.0.3770\n\
unrelated|0.0.10449\n\
unstable|2.0.12814\n\
until|2.1.5141;2.2.1464.5897\n\
unwilling|1.0.2055.9302\n\
up|0.2.6452;2.1.7756;2.3.10446\n\
upon|0.1.7829\n\
upset|0.0.929\n\
urban|2.0.12349.12350\n\
urge|1.0.1719.2075\n\
use|0.0.6995;0.2.4246;0.3.4142.11624;0.4.2482.4836;0.6.1499.2214;1.0.11125.6073;1.1.9993.11892;1.3.948.2481;2.2.2194\n\
used|0.0.9993.11892\n\
useful|0.0.9547;0.1.753.9543\n\
usual|0.1.1532\n\
vacation|2.0.1467.810;2.1.1807\n\
vacuum|2.0.674\n\
vain|0.0.12422.1567\n\
valid|0.0.12877\n\
value|0.1.5040.5043;2.5.450\n\
variation|0.0.4355.10838\n\
variety|0.0.5199.10114;2.0.6153.3443\n\
various|2.1.1256.7452\n\
vary|0.1.1700.1280;0.2.1830.4272;2.1.5563\n\
vegetable|2.0.9433;2.2.9434.5730\n\
venture|0.0.11964\n\
verbal|2.0.2283.9532\n\
version|0.0.6992.3523\n\
vibrant|2.0.2786\n\
vice|2.0.10126\n\
victim|0.0.3070.9890\n\
victory|0.1.3011\n\
video|2.1.6024\n\
view|0.0.3117.243;0.1.3403.7507;0.3.5245\n\
village|2.1.7463\n\
violate|2.0.6650.3691\n\
violence|2.0.64;2.1.2241\n\
visible|0.0.1174.150\n\
vision|0.0.8017.959\n\
visit|0.3.7256\n\
visitor|0.0.9627.15047;2.0.8702;2.1.4783;2.2.4049\n\
vital|0.0.8135;0.1.4188\n\
vivid|2.2.5128\n\
voluntary|2.1.1973\n\
volunteer|2.0.9717.2398\n\
voyage|0.0.6864\n\
wag|2.0.1130\n\
wait|0.0.6274.8432;1.2.7013.2277\n\
wake|0.0.1529.1506\n\
walk|0.0.1521;0.2.7092;2.0.371.4829;2.1.411\n\
wall|2.0.248\n\
wander|0.0.5319\n\
want|0.0.10985;1.0.183.3022;1.1.3012.10098\n\
war|0.1.6030.12977;0.4.1456;2.0.9876.12893;2.3.9923\n\
warm|0.0.86;2.1.872.8346\n\
warn|0.1.4813\n\
wash|2.1.276\n\
waste|0.0.6574.3321;0.1.1139;2.3.60.440\n\
watch|0.2.8911;2.1.5526\n\
water|0.0.3235.1663;2.1.1221.705;2.2.83;2.5.2266.10677\n\
way|0.1.6097.1461;0.3.4624.11968;0.4.2450.7499;0.5.4778;0.6.1054;0.8.8428.11732;1.1.598.5191;2.0.433;2.2.1649.1616;2.4.430.6320;2.7.8388\n\
wealthy|0.0.12281.12280\n\
wear|0.0.1820\n\
weather|2.0.3928.993;2.4.2658.5562\n\
web|0.0.7982\n\
week|2.0.6652.3850;2.1.9210\n\
weekend|0.0.6182;2.0.7485\n\
weight|0.0.5591.5586;2.0.10595\n\
welcome|1.0.43.137\n\
well|0.1.4686.10034\n\
what|2.0.7469.6295\n\
wheel|2.2.9920\n\
wheelchair|0.0.9920.12297\n\
wherever|2.0.1911\n\
while|0.0.862.9625;2.0.651.8752\n\
whole|0.1.6649.1613;2.1.1468.8827\n\
wide|2.0.5647.5645;2.1.6153.3443\n\
wild|0.0.7843.14295;2.0.8484.2971\n\
willing|1.0.4702.5940\n\
win|0.0.1677;0.1.775.97;2.4.2053;2.5.4394.7634\n\
winner|0.0.10527.1294\n\
wipe|0.2.9517.9856\n\
wish|1.0.8146.6093;2.2.9067\n\
with|2.0.2630.4114\n\
within|2.1.629\n\
without|2.3.6650.240\n\
witness|0.0.1978\n\
wonder|2.1.7982;2.2.1323.4330\n\
wood|0.0.4900.4383;0.1.5304.1015\n\
word|0.0.756.5730;2.0.3789\n\
work|0.0.5783.9749;0.1.961.5637;0.2.2226.1162;0.3.6834.7406;0.4.9822.4366;0.5.5170.4426;0.6.627.2700;0.8.5784.9009;1.0.5934;2.0.10815.2848;2.2.12517;2.4.9978.4953\n\
worker|0.0.3501.4780\n\
world|0.0.13598.5636;0.1.9894.2681;0.2.8046.967;2.0.1468.8827;2.1.7768;2.2.1782.9419;2.4.5935.13003\n\
worry|0.0.3725.11717;0.1.407.3024;1.0.5512.8;2.0.5508\n\
worse|1.0.2871;1.1.8872.6544\n\
worth|1.0.8404.9391;2.1.3942\n\
worthy|0.0.1572\n\
wound|2.4.9770\n\
write|0.1.7747.6561;0.2.4051.11182;0.3.5995.2351;0.5.12913;2.0.1363;2.1.2212.3790;2.3.1736\n\
writer|0.0.7104.2526\n\
wrong|0.0.8410;2.0.2174\n\
yard|0.0.12696\n\
year|0.0.15278.5413;0.1.11467.12037;0.3.5258;2.4.1057\n\
yet|2.0.1880;2.1.8644\n\
young|2.0.1376.8911;2.1.1504.9520;2.2.7937\n\
youth|2.0.8182.6776"), SZ=table("100fkyh|不笑的原因之一，是想遮掩口腔衛生差造成的蛀牙。\n\
100g9vh|用拉近關係幽默的人會講笑話，讓氣氛輕鬆。\n\
100s1ca|所有目光都集中在惠特妮和伸到她面前的那隻手。\n\
103058e|人們在網路投票，想讓它成為世界七大奇景之一。\n\
103o0ta|我們能用許多方式利用太陽的能量，也就是太陽能。\n\
104cwwv|下列何者沒有被提到是公園裡好玩的活動？\n\
105hn1r|科學家發現夢主要發生在快速動眼期睡眠。\n\
105vfuf|可以說他是用「肉眼」觀察，因為望遠鏡還要一百年才發明。\n\
1072znn|成為傑出球員、打大學球賽的目標，黛博拉始終放在心上。\n\
107adou|麗莎昨天打籃球時跌倒在地，傷了腳踝。\n\
107yhqo|你早上很難進入狀況嗎？\n\
108mamj|強調武器是馬賽戰士裝扮不可分割的一部分。\n\
1097csq|Li-Fi 可用在 Wi-Fi 可能干擾雷達訊號的地方。\n\
10b26hc|他們用各種詞描述它：卡歌症候群、黏人音樂、認知搔癢，或最常見的「耳蟲」。\n\
10b4axu|提姆和多姆的船被漁船撞到時，他們已在海上多久？\n\
10bya1|有些人可能喜歡多做輕鬆的運動，勝過較有挑戰的運動。\n\
10dno74|完賽者從女學生手中接過月桂冠和水時，許多人激動不已。\n\
10feceb|早期跡象顯示大公司會猶豫提高退休年齡。\n\
10fi5iz|人體通常維持攝氏三十七度左右的穩定體溫。\n\
10h65f3|劉博士的新書集結了他對非洲部落日常生活的觀察。\n\
10ht7rl|橡膠在二戰前成為夾腳拖的主要材料。\n\
10ift8u|畢卡索和莫內等真正偉大藝術家的作品，無疑能經得起時間考驗。\n\
10l74qj|許多人認為炎熱天氣時棉是穿起來最舒服的布料。\n\
10lwas6|鮮豔的顏色和條紋在牠們身上形成驚人的圖案。\n\
10mluos|他想，如果賣掉那顆寶石，就有足夠的錢過完餘生。\n\
10n606y|由於一起造成六人受傷的車禍，主街的交通堵塞了好幾個小時。\n\
10n6vog|俄國普遍被描繪成世界上最依賴酒精的國家。\n\
10o0mwx|一年後，她取得這項專利。\n\
10orkyu|松本龍大臣為什麼辭職？\n\
10ov3zo|參加這計畫的孩子有什麼共同的問題？\n\
10qe7wf|這隻鸚鵡很獨特，全世界沒有另一隻像牠。\n\
10ux204|在她之前，沒有非裔美國女性獲得諾貝爾文學獎。\n\
10vpmp8|村民開始表示他們相信這些孩子全都「一條心」。\n\
10wbqxw|在角鬥士墓地發現的骨頭化學分析顯示，角鬥士的典型食物是小麥、大麥和豆類。\n\
10wtkk4|它的材料選擇沒有限制。\n\
10xnz2v|短期壓力會促使體內產生保護性化學物質，強化身體防禦。\n\
10zt3gy|擺脫開車通勤和看電視的習慣。\n\
113o0kx|大部分巫醫肯定是騙子，不是真醫生，他們只想從遊客身上快速撈錢。\n\
113y9w8|下列何者不是 MOOC 的特色之一？\n\
1140k1d|兩週後，牠身上出現黑色條紋，表示性別轉換完成。\n\
1142bgb|它們味道也較濃，固形物比例較高。\n\
11551um|花生深愛的祖父心臟病發作了。\n\
115at39|即使在自己家裡，你仍可能是群眾的一員。\n\
117dwtt|傑瑞直到聽了瑪莉的自我介紹，才認出她是小學同學。\n\
118i99y|他心臟手術後的復原比安東尼快。\n\
1198fzp|最後商會會長走向他。\n\
11as8b2|研究人員注意到小麥葉上的小水滴會移動結合成大水滴。\n\
11ax98r|而且，一次喝大量液體，會讓更多水快速通過身體，變成尿液排出。\n\
11aye3a|他只要抵達中正機場時申請免簽證入境即可。\n\
11brvaw|因此英國工人依靠稱為「敲窗人」的人工鬧鐘。\n\
11cz2s5|貝科吉是衣索比亞高地上農民和牧民的小鎮。\n\
11dfmj3|除了最南端一小片亞熱帶平原，全國都是山地。\n\
11fg7pw|所有乘車的人都必須繫安全帶，以降低事故時受傷的風險。\n\
11glhm4|戰時的其他事件讓這疾病快速席捲全國。\n\
11h8uxl|職責：為外國訪客帶團導覽，協助旅行和交通安排。\n\
11lem7e|訓練過程中不准獵鷹看到主人。\n\
11ljjzq|他們統治稱為「諾姆」的一塊區域。\n\
11m1tc6|你有沒有想過，為什麼地圖上方是北方？\n\
11m6uzz|但南美洲、非洲和印尼的一些山脈也有冰河和冰原。\n\
11mjr24|警方已開始調查原因。\n\
11mnd23|今天，電視、電影和書籍取代了曾經個人又親密的講故事活動。\n\
11nlo5t|這是令人欽佩的計畫，值得查查你的家鄉是否也有類似的。\n\
11ntr22|他們可能會填一份協議，寫明出問題時誰負擔哪些責任。\n\
11oqbmr|人們可能以為某處有個天才想出第一片洋芋片，但事情不是這樣。\n\
11pbnt|印度教傳統中第三隻眼的意義是什麼？\n\
11q6y5r|除了營養豐富，天貝的烹調方式也很多樣。\n\
11rckuu|這個電視節目是為兒童設計的，尤其是五歲以下的孩子。\n\
11rqiwy|太空人穿著太空衣幾乎無法呼吸。\n\
11tzgkc|這就是酵素對維持地球生命至關重要的原因。\n\
11ue31r|找出能量飲料與 ABT 測驗結果的關係。\n\
11vhcoy|透過 V2V，駕駛能在路上彼此聊天。\n\
11vu25y|他們想確保孩子隨時安全、受到良好照顧。\n\
11ww6q1|如果要幫孩子愛上詩，享受、探索和深入理解都必須是他們接觸詩的一部分。\n\
11x5s4|1950 年代，從占領日本返國的士兵把草履帶回家，夾腳拖在美國流行起來。\n\
11xect3|這種鹽稅始於十五世紀，主要由窮人負擔，貴族和特權階級則免稅。\n\
11y0tnh|咖啡館像法國客廳的延伸，是開始和結束一天、閒聊辯論的地方。\n\
11yb4dw|140 個名字按順序用完後，就會重複使用。\n\
1202yn3|藉由提供大眾建議。\n\
121oygr|世界各地越來越多成人和年輕人在看圖像小說，教育工作者也開始了解這種媒介的力量。\n\
1240wwx|他為社區提供很大的服務。\n\
125gq6r|他的團隊在象島露營五個月。\n\
125stz5|蓋蒂中心高於海平面八百多英尺，俯瞰洛杉磯市。\n\
128avum|每次看籠中的猿猴，我們都被牠們像人的行為嚇一跳。\n\
128lp6u|大衛發現不能自己選讀書夥伴、會被隨機分組時，感到失望。\n\
128qyg9|一名男子得知他們的祕密，威脅把泉水賣給出價最高的人。\n\
128sm3z|BBC 曾報導瑞士農民義大利麵大豐收，並播出人們從樹上採麵條的畫面。\n\
129uow0|1865 年戰爭結束後，那座橋又成為重要議題。\n\
12bcx8q|他把它投資在開發煉鋼新技術。\n\
12c6bmn|鼓勵孩子參加志工活動。\n\
12c8tc|每年六、七月遷徙季，馴鷹人開始捕捉野生獵鷹。\n\
12crk87|珍在全班面前說話覺得彆扭，但跟好友聊天很放鬆。\n\
12e2jpi|有些冰雕若使用電動工具，只要十分鐘就能完成。\n\
12fgmes|這些肉類替代品常被宣傳為對環境有益。\n\
12fkza3|書中對這座積雪覆頂的山描寫得很生動，景色彷彿在讀者眼前活了起來。\n\
12gygf5|討論好幾小時後，我們班終於得出結論：畢業旅行去花蓮。\n\
12h445y|MOOC（大規模開放線上課程）旨在透過網路提供大規模互動參與和開放使用。\n\
12ickg6|與學生家長爭吵後，老師終於認錯，放低姿態請求原諒。\n\
12ikhsa|雖然現在電子裝置很普及，世界各地的重大選舉仍以紙本選票最常見。\n\
12irha0|庫賈氏病在這些人的日常生活中並不是什麼重要因素。\n\
12j1lna|為什麼這麼多公司開始允許員工穿便服？\n\
12jp1rg|研究指出，個性外向的人往往比較樂觀，常期待好事發生。\n\
12jv4c7|美國人以前比現在更常講故事。\n\
12l4q1e|來自個人主義高、人口少的國家的人較常微笑。\n\
12lfdxl|展出的十五隻動物是羅浮宮其他地方名作的複製品。\n\
12m4sej|目前科學家通常只分享成功實驗的結果。\n\
12m4v4v|而且和美國不同，日本沒有反年齡歧視的法律。\n\
12m706l|阿拉伯馴鷹人日夜與鷹同住，以建立深厚的關係。\n\
12mscj0|作者為什麼在第三段結尾引用布里克森的評論？\n\
12o67cr|嗅覺對牠們的生存並非關鍵。\n\
12p1az8|它們通常夠堅固，能撐一天。\n\
12pbm2n|族群被拆散又硬湊在一起的方式引發衝突。\n\
12phl1v|中文是有許多地區差異的語言。\n\
12po4cp|魔術據信始於公元前 1700 年的埃及人。\n\
12pym9t|然而，有些人非常感激，多寄錢給傑克或他公司支持的慈善機構。\n\
12q6jnv|它已改編成巴西瑜伽大師生平的電影。\n\
12tw1rn|他吃了阿斯匹靈、冰敷傷處，就出發了。\n\
12vidyw|專心拍出好照片，並永遠尊重你拍攝的動物。\n\
12xk1ia|三位候選人似乎都有信心當選，但要等選舉結果公布才知道。\n\
12yghr4|傳統上，紅點沒有性別限制，男女都點。\n\
12yloyf|她 1958 年擔任美國駐聯合國代表，1977 年獲聯合國和平獎。\n\
12yncfg|德萊斯於 1817 年 6 月 12 日進行首次有紀錄的騎行，一小時內騎了十三公里。\n\
12zhvrm|根據醫療紀錄，呼拉圈熱潮甚至造成背部脫位和心臟病發。\n\
12ztil0|養寵物不是短期體驗，而是對動物終生的承諾。\n\
1301x6w|它幫助紅杉樹吸收空氣中的水氣。\n\
1305tov|造成珊瑚礁消失的最後一個因素是人類。\n\
130ay84|這可能導致未來嚴重缺乏人力。\n\
130hw9d|最近研究也顯示，不同文化對微笑的解讀可能不同。\n\
131otfn|對寒鴉和龜蟻的研究可能為這問題提供一些見解。\n\
132bp23|聽到藝評家對她新畫作尖酸過分的評論，莫莉跟他激烈爭吵起來。\n\
132mb48|孩子不是有意識地學母語，但幾年內就很流利。\n\
132t0uy|現在，孤立的斯瓦爾巴種子庫正耗盡可用經費。\n\
133zr86|他參加南北戰爭並受重傷。\n\
135jj24|退休後，王先生開始溜冰，他一直喜歡卻沒有時間。\n\
1369r51|它功能強大，但設計樸素。\n\
136dne7|有時這些英雄需要幫助或受了傷。\n\
136tzsx|他拿起鸚鵡，把牠丟進雞舍。\n\
136uc35|除了競選廣告，政治廣告也用來說服人們支持或反對提案。\n\
136vitu|這位知名女演員決定控告雜誌故意扭曲她在派對上的言行。\n\
1372gr9|它目前在醫學研究中用於分離血球。\n\
137mmth|為了教孩子分辨是非，有些父母會在孩子表現好時獎勵，行為不良時處罰。\n\
1384bxn|1499 年，他抵達位於香料之路十字路口的尚吉巴群島。\n\
1384l20|其實，你是給大腦和身體一點時間充電，恢復精神。\n\
138gy6k|分解者是生死自然循環中不可或缺的一環。\n\
13csa4o|有些老手相信行為規範能降低追風暴的風險。\n\
13cwsef|客人也會學到如何在極地睡袋裡快速暖身，以及如何防止眼鏡結凍。\n\
13edqdn|在物理治療診所接受治療。\n\
13f2wq6|為什麼許多學校成了流離失所家庭的收容所。\n\
13f9cht|傑克看起來不像運動型的人，但其實很擅長運動，尤其是棒球。\n\
13ffso6|富有的英國人把用叉子用餐視為社會地位的象徵。\n\
13ggyfu|然而有些人認為這些是「不永續的發展模式」。\n\
13gqxy9|似乎只要簡單按一下，這項古老的中國傳統就煥然一新。\n\
13gvw7y|首先，投資人可以拿到現金，而不只是免費下載或門票等小禮物。\n\
13gwiqe|除了政黨，環保團體和人權組織也買廣告，說服人們接受他們的想法。\n\
13h0bz|越常接觸英語環境，語言就學得越好。\n\
13ha6p3|我們必須考慮底線。\n\
13jvgw8|其他時候，牠們像巨大的探照燈一樣四處閃爍。\n\
13k8r7r|例如，他們對婚姻在生活中的意義有相當不同的看法。\n\
13llbsy|把它切成四塊，就會得到四隻。\n\
13ms22x|牠們白天在陰涼處打盹。\n\
13p12ut|不管磁碟上的資料多珍貴，費用總是一樣。\n\
13peokb|這些地方往往把個人的需求和權利放在團體之前。\n\
13pmik2|茱莉亞：可以失陪一下嗎？\n\
13po8zp|這項特性對手機和電腦意義重大，因為讓這些產品更方便攜帶。\n\
13qps22|我在那城市一個人也不認識。\n\
13r4b9l|所以他不准把森林裡的落葉或小樹枝清走。\n\
13sevhu|我們甚至設法參觀了森林裡的原住民村落。\n\
13tm2fa|許多因素可以解釋人們為何沉迷網路。\n\
13uoma0|公車司機常抱怨乘客座位下的口香糖，因為又黏又很難清除。\n\
13ux02j|許多學校很快就裝了昂貴的實驗室設備。\n\
13wdv2n|這些島嶼被指定為自然保留區，因為擁有獨特稀有的資源。\n\
13wfk7u|人類的想像力和創意是科技進步最大的推動力。\n\
13wofr6|那是個避開艱深科學用語、偏好簡單、新鮮、有趣字詞的世界。\n\
13wrtla|他一旦承諾，就不會食言。\n\
13xua8n|開車通勤的人每天會多出好幾小時工作、休息或看報。\n\
13yr2jo|這座公園由前房地產開發商戈登・哈特曼建造。\n\
14103wb|德瑞克天亮時舔我臉頰，我開始覺得煩。\n\
142eiw1|從那以後，驢子學到教訓，盡責地把阿米爾的鹽運到市場，不再毀掉。\n\
1445f8t|澎湖警方和白沙漁民對父子「蒼白的臉」和破損的船感到驚訝，救了他們。\n\
1446bsw|根據線索，你能預測故事的結局嗎？\n\
144atg9|都市高房價對社會產生嚴重影響。\n\
145l1ht|艾美的爸爸在花園種康乃馨。\n\
146glkl|在這樣的休息時間，心思轉向內在，能在潛意識裡思索細微的意義和關聯。\n\
1470fix|然而，學生未經許可下載和分享有版權的音樂，就是違法。\n\
149ans2|房間薄薄的塑膠牆很容易傳來隔壁房客的打呼聲。\n\
14bakwr|我昨晚做了一個很特別的夢。\n\
14bjy6b|然而，很少丹麥人或挪威人真的樂見這種分類。\n\
14c3wsy|那會是一趟你在想像中進行的旅程。\n\
14chfqj|1964 年摩里森離婚，投入寫作。\n\
14d3v9o|美國公園管理員羅伊・蘇利文是有紀錄以來被閃電擊中最多次的人。\n\
14dh5tt|有天傍晚男孩們特別吵，他便出去跟他們談。\n\
14drd3t|許多在美國的亞洲移民適應西方生活方式時，仍努力保存自己的文化和傳統。\n\
14dsq0e|下列何者是本文最好的標題？\n\
14f6aa2|花生為可能失去祖父而難過。\n\
14fzzge|一般家庭買不起足夠的食物滿足基本需求。\n\
14gc9ql|寫學期報告和口頭報告是大學生典型的課程要求。\n\
14h139c|他被陽光航空的保全人員趕出機場。\n\
14hp4a|它們作為喪葬供品，擺在神明的祭壇上。\n\
14ist2s|為南北戰爭建造吊橋。\n\
14j6y0b|其實，我的人生可以說由一連串的「起」和「落」組成。\n\
14jkp2w|這位七十歲教授控告大學年齡歧視，因為他的教學合約沒有續約。\n\
14jofe3|年輕的臺灣舞者許芳宜最近在紐約林肯中心演出，贏得許多讚譽。\n\
14klsc|對反墮胎者來說，胎兒和活著的人並不相同。\n\
14ldeop|現在的版本幾乎不受西方音樂影響。\n\
14lp8gj|如果所有製造商能撐過這次金融危機，下一季經濟可能好轉。\n\
14lvlaw|十到十三世紀，叉子在拜占庭富人中相當常見。\n\
14mad2e|試試換屋旅遊，和陌生人交換房子。\n\
14mj1dk|它們這樣設計是為了出口到美國。\n\
14mvgpu|「很高興看到時尚界領袖認識到，動物比我們更需要牠們的毛皮。」\n\
14ottuy|灰燼高飛時，供品就由另一個世界的居民收走。\n\
14ovrxu|螞蟻集體合作，能提升網絡效率，適應不斷變化的環境。\n\
14p0s4m|酵素由各種蛋白質組成，能推動某些養分發揮作用所需的化學反應。\n\
14pfb3u|對其他人來說，字詞能引發舌頭上真實的味覺。\n\
14ptscb|科學家發現尖角是應力集中的天然弱點。\n\
14qeg4d|客人必須爬過大舷窗般的入口上床。\n\
14qpjz3|陰暗又少干擾的地方最適合小睡。\n\
14qx83i|今天，人們依喜好選不同顏色。\n\
14s7dik|TSA 認真看待巴奈特的建議並付諸實行。\n\
14t2vt3|降低高血糖和血壓最好的方法是什麼？\n\
14uhj7v|減少這些影響是可能的，但會增加成本。\n\
14uqxvu|其實，現在一些最有趣、大膽又令人心碎的藝術，正以圖像小說出版。\n\
14v7mxu|在電臺訪問中，多姆表達失望，並說明事故如何發生。\n\
14wto4l|「我去年結婚時，拍了一堆沒拍好的照片。\n\
14xb4k0|十九世紀著名畫家湯瑪斯・莫蘭在美國國家公園的設立中扮演重要角色。\n\
14xbgsm|它的目標是鼓勵充分利用每條捕到的魚，加強海鮮產品的創新。\n\
14xvixd|教會最終查禁《天體運行論》，此書之後近三個世紀都在禁書名單上。\n\
14xzfgi|珍的問題是容易把批評看成針對自己，動不動就生氣。\n\
14y6c9w|雖然凱文在去年歌唱比賽中失敗，他並不沮喪。\n\
14yy933|它是誰的、為什麼留在那裡，沒有人知道。\n\
150sawy|這位候選人以節約能源為競選主軸，呼籲大幅減少石油消耗。\n\
150v1xz|新鮮洋蔥產季是三月到八月，有黃、紅、白三種。\n\
151tvkf|卡內基什麼時候開始展現對藝術和知識追求的興趣？\n\
152waib|男子想盡辦法教鸚鵡說「Catano」，但從沒成功。\n\
153r3yl|圖騰柱以高大筆直的樹雕刻，塗上鮮豔色彩，不只是獨特的藝術品。\n\
153xutu|玩電動或看顯微鏡也可能讓你不舒服。\n\
154jqtp|當這些行為與年齡不符，並影響生活各方面時，才診斷為這種疾患。\n\
1558k0m|接著內建數位相機掃描十五度範圍，尋找數字或字母形狀的物體。\n\
156v5si|為了推銷這項發明，兩位工程師在 1960 年創立公司，把產品命名為 Bubble Wrap。\n\
157x3n2|預測墨西哥未來的農業政策。\n\
158injq|他們希望找到他成功的祕訣。\n\
159765u|由於報紙和電視的關注，虐童問題已廣為人知。\n\
159wvqz|此外，與西方人相比，日本人更常把包裝當作感謝、愛和關懷的象徵。\n\
15aroh|如你所見，格蘭茨帕斯夏天有很多活動可做。\n\
15b63kh|太空人為完成任務的所有計畫，常在太空梭上一天工作十六小時。\n\
15b8pf3|布偶戲通常由小型樂團伴奏。\n\
15c8zgt|她販售環保商品，例如可重複使用的瓶子、竹牙刷和大豆蠟燭。\n\
15f191e|美國鑄幣局到現在已發行所有總統硬幣。\n\
15faic1|比賽時，運動員必須了解比賽策略並遵守該運動的規則。\n\
15fdzip|他在辭職演說中，把自己的失敗歸咎於 B 型血。\n\
15g9kms|例如，國際組織綠色和平用廣告傳遞訊息。\n\
15gnot1|據信這種藥始於公元前四世紀。\n\
15isp0t|球上加了凹洞後，向後拉球的力量減到最低，讓球飛得更快更遠。\n\
15kfptm|它立刻在新土地上茁壯，族群迅速擴散到東南各州。\n\
15ktj60|老闆接著笑著指出，同樣的提議幾分鐘前就有人提過並被否決。\n\
15mkpld|支持墮胎者對微笑的未出生嬰兒照片有何反應？\n\
15nyifz|它需要的化學物質較少，對工廠工人比較安全。\n\
15p5x86|它的工程師開始研究平價的基礎人工智慧，創造能感應光、聲音和壓力的迷你機器人。\n\
15pxx1g|停電使全市一度陷入黑暗，直到兩小時後才恢復供電。\n\
15qtv2o|革命最後成功，並促成明朝建立。\n\
15r3fg6|壞處是，我可能比較不會說出更深刻的話。\n\
15ri4e8|大自然提供其他形式的保護來對抗環境中的危險。\n\
15to0du|西茲瑪博士說，雖然離實際應用還有幾年，這項技術對醫學研究有極大潛力。\n\
15tp4u1|路標森林長得太大，遊客中心不再試著維持詳細的牌子清單。\n\
15ukv7e|另一方面，本地號碼必須完整撥打。\n\
15x6ab4|他們的努力促成金伯利流程認證機制（KPCS），一個讓世界沒有衝突鑽石的國際組織。\n\
15zagyn|關於歷史上呼拉圈的使用，下列敘述何者正確？\n\
160xuz|飯店和企業辦公室現在要求訪客在報到和入口處出示附照片的證件。\n\
1611o99|其他大多是志願者，這群人一度占所有角鬥士的一半。\n\
161l73u|語言教室沒能達到期望有幾個原因。\n\
161pq3e|牠們通常較活躍，傾向在夜間覓食。\n\
162s5th|約翰：你到底怎麼走到那麼遠的？\n\
163oev3|對焦慮較敏感的人看完驚悚片可能恐慌。\n\
163p6x1|訣竅很簡單：他犯法。\n\
164qze5|LFL 索引列出所有圖書館的位置，附 GPS 座標和其他資訊。\n\
165j68|北美某些地區天黑後，雌螢火蟲聚在地上。\n\
165l26b|有些人相信納斯卡印第安人不知怎地能飛，也許是搭氣球。\n\
165l3kq|「大象友善茶」是主動促成這件事的組織。\n\
165lkng|傑克：那沒什麼，你知道我們發生什麼事嗎？\n\
166nryw|齊克：我不寫書說自己家人有多棒。\n\
166ptjg|牠們常須合作多次探索替代路線，最後才選定最有效率的一條。\n\
166sdsg|2013 年 2 月，我在阿拉巴馬州灣岸加入尼娜號船員。\n\
168jpho|應強制執行實驗室使用動物的禁令。\n\
168ucou|從聲響與熱脈衝之間停頓的長度。\n\
168xd21|受害者無法處理日常問題，尤其是影響自尊的問題。\n\
16bekei|把水螅切成兩半，就會有兩隻水螅。\n\
16bl2jo|獵鷹把獵物交給馴鷹人前會讓牠活著。\n\
16bnvit|參加舞會的人穿得體面但不華麗：男孩穿外套打領帶，女孩穿上教堂的洋裝。\n\
16bw7nz|展覽讓觀眾有機會體驗並欣賞他非凡藝術成就的廣度。\n\
16cq6ab|需要十個人手牽手才能圍住它的樹幹底部。\n\
16ct6t4|數位教育這樣的成長來得正是時候。\n\
16d2xyt|幸運餅乾源自一種日本點心，但萩原把配方調甜，迎合美國人的口味。\n\
16daaps|避免衝突、確保世界和平，應是全人類追求的目標。\n\
16dh2hk|許多孩子聽到這些美妙的海洋動物白白死去，很難過，決定幫忙拯救牠們。\n\
16dk8ai|許多學者認為他是現代電腦科學之父。\n\
16dwpi3|和大多數移民一樣，他想過更好的生活。\n\
16ec8vz|他的照片告訴世界是誰犯下刺殺甘地的罪行。\n\
16fkibs|根據文章，關於單寧下列何者正確？\n\
16g0e16|高稅率和分配不均引發大規模走私食鹽，使鹽價飆漲。\n\
16gv0yv|芒果在臺灣是季節性水果，大多在七月達到最甜的時候。\n\
16h6u9x|它們能存幾十張甚至幾百張照片，可以輕鬆在家列印或用電子郵件寄出。\n\
16hhdo6|美國烹飪節目教育觀眾、改變觀眾，也隨觀眾一代代改變。\n\
16kb2mn|然而，大多數只限於蜥蜴能做的那種，例如長回斷掉的尾巴。\n\
16l6t9g|你必須減重，否則體脂肪中的戴奧辛會要你的命。\n\
16o3u99|如果想讓油漆快點乾，可以搧風。\n\
16r3eu2|他們對他熟悉先進醫學研究印象深刻。\n\
16rrciv|巨沙螽可長到三英寸多長，重達 1.5 盎司。\n\
16rvrnf|從世界各地把牌子帶到路標森林。\n\
16sxxt8|海水淡化可能殺死一些海洋生物、擾亂食物鏈。\n\
16ub0yh|公司經理因言語辱罵同事、叫他們「沒救的魯蛇」而被告。\n\
16ucs6d|我們天真地相信，自己不知怎地不會有父母遇過的問題。\n\
16ufnch|波茨的三色系統於 1920 年裝設在底特律，讓新增的「小心通行」燈號得以顯示。\n\
16ujmub|無論任務多困難，傑森總是堅持完成。\n\
16ujtwg|瑪莉和珍常為了聽哪個電臺吵架。\n\
16uraz7|但有個特別的雕塑展廳，邀請藝術愛好者用手觸摸作品。\n\
16vofg4|他們常說自己需要保持忙碌，可能試著同時做好幾件事。\n\
16w4lmq|老師不是把志工活動結合課堂，就是把服務列為必修。\n\
16yjnn6|拿破崙推動餐廳發展的主要原因是什麼？\n\
16zcn0c|我在高速公路塞車，耽擱了約一小時。\n\
16zq030|女人沒拿餅乾就轉身要走，但在門口停下說：「范・阿姆斯特丹！\n\
16zxt6j|下列關於「仙人煙囪」的描述何者正確？\n\
16zyoj6|全球數百萬兒童每年為社區伸出援手。\n\
171049|聽音樂是可以享受一輩子的嗜好。\n\
171rabw|今天，爪哇、南非、南美和高加索部分地區也產茶。\n\
172bag1|盲人可以坐進車裡安全出行。\n\
1744nej|瘧原蟲對改造過的細菌產生免疫力。\n\
174up9h|她小時候就知道自己不能當籃球選手。\n\
175mdlw|它們看起來不怎麼創新，但你會驚訝它們能做多少事。\n\
175pf7l|因此，用這種植物當燃料不會對糧食價格造成壓力。\n\
175v7uw|新關係就像胚胎，需要時間、關心和注意才能發展。\n\
1765nu4|這款新疫苗因可能致命的副作用，遭食品藥物管理局禁用。\n\
176sza1|停電時 Li-Fi 提供較安全的資料傳輸。\n\
177jqh4|它很脆弱，需要保護電路才能安全運作。\n\
177lkkq|我們能從文章中了解斑馬魚什麼？\n\
1795hm8|遺憾的是，貧困的人不一定買得到鞋子，更別說合腳的鞋子。\n\
179q0f|如果無法在忙碌的日程中挪出時間運動，別擔心！\n\
17acvvp|此外，唱片收入減少，音樂公司較不願冒險，使獲得資助的藝人變少。\n\
17cb13a|這不是我們第一次碰到這種問題。\n\
17crhsn|珍妮五歲時失去父母。\n\
17cu061|六、七〇年代的人渴望彼此交換食譜。\n\
17dn4hu|許多人認為大多數病人可以繼續從事喜愛的運動。\n\
17dvtxf|維克多的同學很羨慕他，因為他生日剛收到新手機。\n\
17f68xy|「有多少次你因為沒重新裝底片而錯過一張照片？」\n\
17fdh8e|順便一提，如果可以，請把這封信寄回給我們。\n\
17g5aay|大象的嗅覺比視覺敏銳。\n\
17gfevp|包裝是在經濟上與西方人競爭的方法。\n\
17hdm34|世界各地的古文明從事不同類型的養魚業。\n\
17heuvd|不過，我很擔心你管理金錢的方式。\n\
17i8aqg|各國激烈爭奪水資源，引發水問題可能埋下暴力衝突種子的擔憂。\n\
17kelyn|這個稱為「珊瑚白化」的過程近年越來越頻繁。\n\
17ks48j|今年選片時，查茲・伊伯特和我從女性電影人身上尋找靈感。\n\
17lasqy|大量生產會降低天貝的營養。\n\
17n8pp2|青少年時期，卡蒂埃－布列松反抗父母正規的教育方式。\n\
17p9bsj|人不該害怕威脅。\n\
17pss1m|對他的粉絲來說很幸運，這座豪宅最近修復並對外開放。\n\
17q7ct|羅馬人建造精細的系統，也排放公共浴場的廢水。\n\
17qea04|關於泰武國小古謠傳唱隊，下列何者正確？\n\
17r2my4|這份檔案展示學生在課程一個或多個領域的努力、進步和成就。\n\
17rhnjb|國歌創作中排除了當地傳統。\n\
17rn2aq|液滴移動時，運動中的能量會釋放出來。\n\
17ryja5|我們特別感謝伊利諾大學年年忠誠的支持。\n\
17s3hb3|大自然的形態是哈蒂建築反覆出現的靈感來源。\n\
17u4t04|1930 年我們每天平均笑十九分鐘，但到 1980 年已降到六分鐘。\n\
17u50ih|從文章可推論出什麼？\n\
17v02ey|因此，圓窗是避免飛機在空中解體的重大安全創新。\n\
17vnv80|當時的習俗是，寡婦在丈夫過世後短期內穿黑衣。\n\
17vphq2|內森的祖母死於心臟病發。\n\
17xhvjz|但每當爸爸堅持要去，她一定讓他帶購物清單。\n\
17xwp19|需要更努力減少實驗動物的數量。\n\
17y4u13|那天晚上，麵包師傅做了一個夢。\n\
17z4hm1|所以拿一本來，開始學習如何減輕生活壓力。\n\
180hfi1|多年來，我深信自己的痛苦是因為體型。\n\
1812pkw|做測謊時，會把四到六條稱為感測器的線接在身體不同部位。\n\
181fbov|他於是四處遊蕩，直到發現自己站在教堂前。\n\
183o2b3|有時正是這些物品的平凡，讓它們如此不凡。\n\
1842ss2|阿納爾的團隊請二十名受試者判斷尖叫是中性還是可怕，發現最可怕的幾乎總是對應粗糙感。\n\
185nhhx|有些人，尤其是藝術家，批評萊特創造的博物館環境可能壓過裡面的藝術。\n\
1860i2z|它先讓鳥挨餓，使牠更容易馴服。\n\
186bp78|柯爾曼後來被判犯謀殺罪。\n\
187j9a0|這家米其林星級餐廳的入口藏在小巷深處各式小店之間，路人幾乎看不到。\n\
187r2ih|不過，睡前一定要確定已經不流汗了，因為任何水氣都會立刻結冰。\n\
189bsl5|我試過各種全素「漢堡」，GreenBurger 比較接近我想找的。\n\
18aavy2|我剛得知自己很快就會死，而且會轉世成豬。\n\
18bmwa4|多彩串珠在男女間都很受歡迎。\n\
18bqppz|威利格被判入獄一年。\n\
18cm5ae|為了因應需求增加，這些旅館正迎接一波創新。\n\
18dyy4e|林先生的評論很難懂，因為跟討論的主題沒什麼關聯。\n\
18eg367|根據文章，哈蒂成功的主要因素是什麼？\n\
18egxas|這過程緩慢，需要許多技巧和耐心，而且每本書的每一頁都要單獨刻。\n\
18erepr|1968 年，他開始遠離攝影，重拾對素描和繪畫的熱愛。\n\
18exqz6|我有時把約翰的外套當成自己的，因為兩件看起來很像。\n\
18f3rs8|冰的壓力漸漸把木板壓彎。\n\
18gboe1|最後，專家警告恐怖片可能對孩子有負面影響。\n\
18ijgh9|澎湖群島像散落東海的珍珠，位於臺灣海峽西南方。\n\
18jdwwl|我不記得他，但不好意思告訴他。\n\
18l80u7|因此，現在越來越多病人被建議即使疼痛也要持續活動。\n\
18l947h|你的桌上塞滿太多不必要的東西。\n\
18lalgi|他立刻衝到顯微鏡前檢查褲子上的刺果，感覺靈光即將閃現。\n\
18m0d1l|膿會積在針眼中央，形成黃點。\n\
18ork0m|這些有機食品以天然原料製成，不添加人工香料。\n\
18r3kyk|多數其他樹種會被森林大火摧毀，巨型紅杉卻因此繁茂。\n\
18skrcm|孩子對自己文化的無知。\n\
18tn13r|檢驗結果顯示她沒事，醫生仍安排更多檢查。\n\
18tyl43|越來越多科學證據顯示，大型車比小型車造成更多公路事故。\n\
18ucgya|這十口鐘大小不一，每口都有名字。\n\
18urkut|這年輕人的成功歸功於許多人，尤其是他的父母。\n\
18v0bsb|數百人死於沙漠風暴，還有更多人無家可歸。\n\
18varpx|人可以向法院提起訴訟。\n\
18wld6b|建造水壩的得標案由六公司提出。\n\
18y4rb3|中國傳統醫療包括草藥療法，用植物、植物的某些部位或混合物來預防或治療疾病。\n\
18zirpy|這本暢銷月刊即將出刊的一期，主題是「愛與和平」。\n\
18zw1en|哪種冰最適合雕刻？\n\
190or80|隔天，把鴨蛋、鵪鶉蛋或雞蛋加進混合物裡。\n\
191so3g|特技工作是隨著時間因需要而產生的。\n\
192vsor|十四歲以下看恐怖片的孩子，成年後較可能罹患焦慮症。\n\
193in1d|她總認為自己是對的，也期望大家都同意她。\n\
193s565|雖然華盛頓總統監督白宮興建，他從未住過。\n\
195ae8o|然而，電腦動畫有它自己的難處，真實特技的寫實感和刺激感永遠有需求。\n\
195qoau|液態汙水需要經過沙子的主要原因是什麼？\n\
196zd36|我父親婚後不久就開始失憶。\n\
197ej8p|國際貿易是各國之間商品和服務的交換。\n\
1982tt6|貝科吉大多數家庭勉強餬口，長跑為年輕一代提供出路。\n\
198rotd|支持墮胎的活動人士看到這些未出生嬰兒開心微笑的照片後有何反應？\n\
19aqa1h|近年來許多臺灣製電影吸引國際關注。\n\
19e8tcb|早期動物園著重展示越多奇特動物越好，現代動物園則大多注重保育和教育。\n\
19evgvo|研究顯示，產生這些顏色的物質其實保護植物免於化學傷害。\n\
19ffe5n|孩子通常對新食物不信任。\n\
19glmh5|如果雨林消失，這些物種許多都會滅絕。\n\
19hbsbe|講者花了二十分鐘講一個簡單的問題。\n\
19hfzj7|這座歷史村落展示當地部落的傳統生活方式。\n\
19hjejr|從那時起，人類就在地上上上下下，挖掘、攀爬、探索，尋找早已存在於自己內心的東西。\n\
19ihlne|聖母院的鐘聲再次響徹巴黎，後代子孫也將繼續聽到。\n\
19iiv7m|配合全球環保運動，汽車製造商一直努力讓新車款更環保，以減少汙染。\n\
19ilt0p|之後它逐漸發展成兩種不同的風格。\n\
19jjhqb|她根據童年認識的一個女孩寫故事，那女孩曾向上帝祈求藍眼睛。\n\
19kgt5v|它們可能造成短路、火災和其他電器損壞。\n\
19l018c|它由體內生理時鐘混亂引起，可能導致消化問題、疲倦和睡眠紊亂。\n\
19ljnig|根據文章，關於噴霧殺蟲罐下列何者正確？\n\
19m7rh0|另一方面，奈及利亞的內戰部分由國內族群衝突引發。\n\
19mf4iu|隊員抱怨隊長總是把大家辛苦工作的功勞全攬在身上。\n\
19mwn4|如果家裡舊報紙越堆越高，除了丟掉或賣給回收商，還有其他選擇。\n\
19n25yt|直到老師示範給他看，山姆才知道怎麼列印文件。\n\
19npfyi|麝香貓是住在樹上、像浣熊的小動物，原產於東南亞和印尼群島。\n\
19nt3md|此外，幾乎所有這些職業鬥士的飲食中，都很少有肉類或乳製品的跡象。\n\
19s8c2v|確保你的寵物坐著不動。\n\
19wbrqg|以英國樂團 SVM 來說，確實如此。\n\
19wzoxv|在英語等許多語言中，沒有直接談論氣味的方式。\n\
19xvkfh|因此心理學家建議我們注意那些不隨波逐流的人。\n\
19xwxjc|說到埃及，人們會想到金字塔和木乃伊，兩者都和埃及宗教信仰密切相關。\n\
19zvhmu|畢業舞會被認為很重要，因為每個人都盛裝出席。\n\
1a3plhd|在某些保守社會，男女公開擁抱、親吻等親密行為是不被允許的。\n\
1a41604|在育空地區的公路上設置指路牌。\n\
1a6kpy9|最惱人的鬧鐘、汽車喇叭和火災警報都有高度粗糙感。\n\
1a7hlxi|信不信由你，美國最受歡迎的零食是洋芋片。\n\
1a7jl1b|不是一片樹冠延伸到天際，而是上萬根路標雜亂地層層疊放。\n\
1a7oqfr|同樣地，在家附近看到啄木鳥被視為好兆頭。\n\
1a7pzu4|幼童外出犯罪時，通常是父母該為孩子的行為負責。\n\
1a8ws98|他們常拿到一份檢查表，說明要觀察或注意什麼，確保一致。\n\
1a967fu|圖中的涼鞋最可能是哪個文化創造的？\n\
1a9tq1o|如果蘇不想起爭執，她肯定會跟隨多數人。\n\
1aav010|向政府求助控制紅火蟻。\n\
1abwsqc|鎮上不會有任何一個她認識的人。\n\
1ac2kf7|珍妮的兒童凳有什麼特點？\n\
1acrwdl|向病人強調可能有劇烈疼痛。\n\
1aedi0a|之後又去巴黎行銷，這種木馬車在那裡很快流行起來。\n\
1aekvom|有些人甚至以為㺢㹢狓是新種斑馬。\n\
1afasxl|鸚鵡對第四隻尖叫：「說『Catano』，不然我殺了你！」\n\
1ag420w|應兔子要求，安排了第二次賽跑，這次兔子沒有休息，一路跑到底贏了。\n\
1ai0lys|十九世紀時，高茶比下午茶供應的時間晚。\n\
1akj9ju|行李比對使國內班機改變時刻表並減少班次。\n\
1akp4k1|「但也許換一批觀眾效果會更好。\n\
1al8cxq|對男人是力量的表現，對女人則是生育力的表現。\n\
1am6j8u|羅伯特・倫納德不是第一個在刑事調查中運用語言證據的人。\n\
1an1c57|如果這是真的，男孩怎麼和媽媽溝通？\n\
1anm4az|加工塑膠會使有害化學物質釋放到瓶裝水中。\n\
1aorx63|防止吼猴想家。\n\
1apc3vt|這種酒窩往往在家族中出現，被認為是遺傳特徵。\n\
1aq4q6v|波波爾・米森加出生於剛果民主共和國。\n\
1ar248b|只有繳稅的人才獲准到哈里發國的不同地區旅行。\n\
1ar2na3|問題是你的狗比較依賴哪一種。\n\
1arh2z8|對知識的強烈追求使他賣掉公司，六十四歲退休。\n\
1as6rz2|想像一下，像人類這樣的大型生物每天進行的無數反應。\n\
1asb85e|同樣地，多溴二苯醚用於各種產品，從電子產品到沙發墊。\n\
1asnkm2|它在期限前放棄政府核准的計畫。\n\
1at9obf|住在地下的鼴鼠等小動物以利用磁力導航聞名。\n\
1atfjw4|危機進入第五年，敘利亞境內包括教育在內的基本公共服務已瀕臨崩潰。\n\
1aupeut|我們不該憑肢體語言判斷一個人的意圖。\n\
1aw0mcx|孩子與詩的接觸應包括三種反應：享受、探索和加深理解。\n\
1awa59r|雖然國際貿易由來已久，但近幾個世紀它在經濟、社會和政治上越來越重要。\n\
1axhlb3|困在網中太久，牠們就無法呼吸。\n\
1ay2ngz|每塊餅乾裡有一張紙條，上面寫著激勵人心的聖經語錄。\n\
1ay6vc8|許多活到一百歲的日本男性是吸菸者。\n\
1ayrb3|然而應注意，製造商一直在改進鋰離子電池。\n\
1ayrbrw|從事民俗醫療的人需要許多關於草藥的正規教育。\n\
1b08gay|聽到弟弟在事故中沒受傷，海倫鬆了一口氣。\n\
1b0kp1z|雖然政治廣告應該關注公共福祉，但它們是付費的，而且都意在說服。\n\
1b0o0wf|1977 年，他買下一片多岩石的荒地，懷著在上面種樹的願景。\n\
1b2jwhb|訓練和團隊合作是六標準差方法的基本要素。\n\
1b3scxj|第一段的「want」最可能是什麼意思？\n\
1b4vts8|整體而言，歐洲有世界上最嚴格的動物實驗法規。\n\
1b5syla|錄取者將接受由我們製造商專業技術人員進行的訓練計畫。\n\
1b5u90h|神經學家也證實小睡能增強記憶和學習。\n\
1b6fbre|紐約蓋摩天大樓是因為土地稀缺，杜拜則是為了在世界地圖上占一席之地。\n\
1b76iih|這些資料一起呈現學生學習更完整的樣貌。\n\
1b78q49|大多數印度女性在眉間點紅點。\n\
1b7umbu|牠們是叫聲最大的陸地動物，嚎叫聲穿過茂密森林，三英里外都聽得到。\n\
1b7w336|相反地，上課看似不專心的男孩可能只是坐太遠聽不到老師。\n\
1b7xbga|哥白尼留學歸國後，被任命為弗倫堡大教堂的行政職位。\n\
1b8j7k0|德州人口增加，提高了感染這疾病的風險。\n\
1b8zy54|如果我們周圍有無盡的鑽石，大概就不會太看重它們。\n\
1b9127e|他為地板設計加入原住民風味。\n\
1b9lcdg|貓狗等寵物排在名單最前面，其次是動物園動物。\n\
1bb01xt|在繁忙路口等著過馬路時，你有沒有想過是誰發明紅綠燈？\n\
1bd4zo0|一成不變的老房子已被配備完整裝潢、家具和家電的建築取代。\n\
1bgcgu3|下列哪句諺語最能表達珍妮・洛故事的精神？\n\
1bgzywg|文中建議如何處理竊盜和損壞的疑慮？\n\
1bhen0d|他們用從雕像口中流下的酒招待人民。\n\
1bic6ou|他們緊張地坐下，我解釋我只想要他們從一數到二十。\n\
1bjtd2g|過多醫療對病人未必有益。\n\
1bkjf7d|最新展覽是一系列獅子、蛇、馬和老鷹的雕塑。\n\
1bl3ljk|他們從 1800 年代後期起記錄氧氣濃度。\n\
1bljx51|然而，這些雕塑和算命毫無關係。\n\
1blsm6h|與員工分享利潤是提升士氣、進而提高公司生產力的有效方法。\n\
1blstth|溫蒂擅長寫作，不喜歡按固定時間表工作。\n\
1bmbkdd|這兩個問題都源自近年橫掃該地區的暴力浪潮。\n\
1bnep43|教孩子準備餐點的過程。\n\
1bnj7rg|珊瑚礁常稱為「海中雨林」，是海洋百分之二十五物種的家。\n\
1bo4xs7|所有新生都有一分鐘向全班簡短自我介紹。\n\
1bp8slv|日本人傾向用較多包裝，因為文化重視新鮮，且家裡缺乏儲存空間。\n\
1bpopua|王太太沒有把這名遊民視為社會之恥，反而給他食物和水。\n\
1bq35b5|此外，它也是聚會場所，焦點放在與戰爭、和平及解決衝突有關的展覽、討論和省思。\n\
1bqdwbj|這男子在上週末悲慘的車禍中重傷，不久後去世。\n\
1brrxc2|法老作為活神，對臣民擁有絕對的控制權。\n\
1bry0o7|週末導覽時，孩子可以蒙眼探索藝術。\n\
1bsk68r|我很高興看到學生積極參與學習過程。\n\
1btdng4|她和加州阿古拉山的其他居民打算在城市年度清掃時撿垃圾。\n\
1btr6ms|即使她感覺良好，醫生仍堅持每三週回診一次。\n\
1bvbcgn|所以蟑螂晚上學得比早上好。\n\
1bvrkg8|相反地，擔憂可能讓人得潰瘍、高血壓，甚至心臟病發。\n\
1bwkvg6|查德、薩伊和蒲隆地也發生類似的族群衝突。\n\
1bxaip4|下列何者不是文章提到的「原產國」之一？\n\
1bz4myo|愛斯基摩人和平原印第安人都在住所用明火取暖，但結果大不相同。\n\
1c0vmag|這獎章以安德魯・卡內基命名。\n\
1c1e2k2|雖然約百分之九十的美國家庭仍用底片相機，數位相機在消費市場的占比越來越高。\n\
1c1ime8|這保護我們免於身體不適和疾病。\n\
1c1y79q|「但是，」傑克說，「大多數人根本不聽醫生的建議！」\n\
1c207ax|女性和男性在工作上一直受到平等對待。\n\
1c2e35f|林太太對先生的抱怨充耳不聞，因為對她來說，面對現實比整天抱怨更有建設性。\n\
1c2us8e|《憤怒鳥》是芬蘭遊戲開發商 Rovio Mobile 開發的電玩。\n\
1c2wkov|它由位於兩個國家的兩座公園組成。\n\
1c31gsu|「lucid」這個詞意思是清楚；做清醒夢的人知道自己在做夢，也知道夢到什麼。\n\
1c3drb0|中午小睡絕不是沒有效益。\n\
1c3os69|大多數男人在我車上會脫帽，有時我得叫乘客熄菸。\n\
1c61m6s|研究證明，看搞笑電影能減輕疼痛、促進痊癒。\n\
1c6k8u9|分解者在大自然的循環中只扮演小角色。\n\
1c6rcbh|下列何者位於水邊？\n\
1c6rfwr|研究顯示，理應沒有偏見的媒體，其實常深受政治意識形態影響。\n\
1c7uwq5|下列何者最能說明第一段的主旨？\n\
1c8tar2|他們的關係就是彼此互動的方式。\n\
1c8xtvh|就像人類有各種不同的智力，狗也是。\n\
1cau4ju|雖然降落傘在半空中沒打開，這名跳傘者跳出飛機後仍設法安全著陸。\n\
1cav27n|隨著氣候變乾變冷，它們退到北加州太平洋沿岸的狹長地帶。\n\
1cc8x7j|對傑瑞來說，每週練三次瑜珈是緊湊工作之外的輕鬆消遣。\n\
1cctz9g|他們根本不在乎社會不贊同他們的習慣或信念。\n\
1cdcnnc|但在沒有雨的乾季，蛇大概沒東西可喝。\n\
1cdjnq1|然而，如果蟑螂在早上受訓，很快就忘記哪種氣味配哪種水。\n\
1cdlfgu|人們聽說他把十三個算一打後，客人比以前更多，他也變有錢了。\n\
1cey1zy|它們是為紀念已故的酋長或高階族人而立。\n\
1cgejzb|根據最近一項研究，近四分之三美國高二學生說每週至少感到一次壓力，有些幾乎每天。\n\
1cgf82d|大多數孩子有時會不專心、過動或衝動。\n\
1cjh6mo|船等著進港時。\n\
1cjmji3|在杜利富想像力的幫助下，花生發現希望和愛的療癒力量。\n\
1cjok2r|他們把別人的安全放在自己之前。\n\
1cjxnbw|如果參孫把祕密藏在心裡，也許永遠不會被打敗。\n\
1cm1i49|這位藝術家以天才和極大的原創性聞名。\n\
1cm5xgl|為了鼓勵課堂互動，老師把全班分組，要他們和同伴一起解決問題。\n\
1cn91eu|此外，這種影響常伴隨太空動暈症、頭痛和噁心。\n\
1cqpcle|她總會採取必要行動，不等命令。\n\
1ctua3a|研究人員相信，觀眾藉此間接學習，學到如何應付現實世界的威脅。\n\
1cw07pb|不過，他們偶爾意見大不相同，很難做決定。\n\
1cx58j5|孔雀羽毛被認為是這種鳥最不吉利的部分，因為上面的眼狀花紋令人聯想到「邪惡之眼」。\n\
1cxf3wo|參孫是以色列人的領袖。\n\
1cxklc5|考艾島的降雨情況如何？\n\
1cy8jnb|魔術是法老每天的主要活動。\n\
1cyvhsq|獎勵保護環境的茶農。\n\
1d2uyb5|他們的爭執主要來自不同的音樂品味。\n\
1d3wwq0|然而，他的班機延誤了好幾小時。\n\
1d4tflr|因為沒有設備可以準確分析。\n\
1d5haii|海倫的醫生建議她動心臟手術。\n\
1d5rmrs|湯姆一週前病得很重，但現在看起來很健康。\n\
1d634g9|這類問題可能影響產品的特性。\n\
1d6ghf7|由於新校長年輕又沒經驗，老師們懷疑他能否管好學校。\n\
1d88lok|把俄國人喝伏特加和他們接受基督教連起來。\n\
1d8h7ui|它用鉸鏈和磁鐵固定木片。\n\
1d8nxa|在高空反覆承受加壓時，方窗的四個角可能釀成災難。\n\
1datm35|這麼做是因為法國人較受家庭關係約束。\n\
1ddxilj|也許這就是為什麼在世界各地鄉村，吉他一直是數百萬人享受音樂的來源。\n\
1de1hj8|不論天氣如何，運動會都會準時舉行。\n\
1de5v39|紅色代表妻子對丈夫的愛。\n\
1dgtere|他們發現氣泡布是問題的解答。\n\
1dguqo9|他被送去義大利念大學，研讀數學、光學和教會法。\n\
1dh66ts|公司進軍新市場時，需要面對各種問題。\n\
1djsf2c|目前歐盟菸草製造商只需在菸盒上印文字健康警語，強調吸菸的危險。\n\
1dksy9m|它覆蓋著美麗、柔軟、有彈性的樹皮。\n\
1dm77xm|下列何者是引水人必備的知識？\n\
1dms8z4|鏡子從小女孩手中滑落，碎片散落一地。\n\
1dn91qb|說明學校建築損壞如何影響教育品質。\n\
1dnh0g7|「駕駛」可以一路在車上睡到公司。\n\
1dp5iue|從他們戴的裝置上閃光的顏色。\n\
1dpyrwi|工業廢棄物必須小心處理，否則會汙染公共用水。\n\
1dq52eb|經過多年研究和測試，他發現合成材料最好用，最後選定堅固耐用的熱處理尼龍。\n\
1dq630x|有些家庭有把父親的名字傳給長子的傳統。\n\
1dres4y|它是為苗條、敏捷的人設計的。\n\
1dspui|他把部分薪水撥入清寒家庭孩子的獎學金基金。\n\
1dsz85j|他們很少人知道途中必須穿越嚴酷的荒野。\n\
1dtcpot|整體來說，聊天室對 GreenBurger 的討論主要集中在味道、價格和健康疑慮。\n\
1dtd82e|他們也和祭司交談，向神祈禱。\n\
1dv5t65|沒有人跑步能贏保羅。\n\
1dvh75k|珍最棒的特質之一就是主動。\n\
1dvjz15|動物園是把圈養動物展示給人看的地方。\n\
1dvwjc9|在海洋汙染研究中使用遙控。\n\
1dwcxo9|關於十五、十六世紀俄國人嗜酒的傾向，有互相矛盾的資訊。\n\
1dwzwpb|放鬆臉部肌肉時，對我們的外表也有影響！\n\
1dy59us|提米是害怕公開露面的害羞男孩，一想到要在大批觀眾前講話就怕。\n\
1dyg5z4|除了用功讀書獲得知識，學生也應培養獨立思考能力。\n\
1dyt3y6|這是你玩轉腦中未使用部分隱藏的非凡能力的機會。\n\
1dza8xz|持家和養育孩子只是女孩的工作。\n\
1dzq99n|傑森沒繳帳單，網路公司就切斷他的網路。\n\
1dzxez0|路標森林裡牌子的來源和大小。\n\
1e0pwi6|他改善了水壩的外觀。\n\
1e145kw|一位在山中旅行的智慧女子發現一顆寶石。\n\
1e376tt|它們也含有大量加工椰子油，比豬油還糟。\n\
1e3exur|你捐的每一塊錢都會用來購買家庭號、經殺蟲劑處理的蚊帳，每頂五美元。\n\
1e3gnox|公園裡一隻流浪狗遭虐殺的悲傷消息，讓許多人非常難過和憤怒。\n\
1e3sjmi|她將和不認識的人當室友，住在離家三百英里的小鎮。\n\
1e4elt9|如果排除重傷，運動後疼痛也沒有惡化，那麼運動就「很有道理」。\n\
1e5i9d7|冰河通常與較冷的氣候有關。\n\
1e6jg2c|公司裡每個人都喜歡和傑森共事。\n\
1e6kb2x|動物能感覺疼痛，用來保護自己。\n\
1e82jfa|儘管許多老菸槍反對，這對不吸菸的人確實是好消息。\n\
1e8gq9u|但哥樂美國家公園一直不只有壯觀的景色。\n\
1e9gg00|最後在 1920 年，威爾遜總統把他的死刑改為終身監禁且不得假釋。\n\
1e9q1k|任務結束時，機組人員準備返回地球。\n\
1e9rpl8|這些博物館成功教導學生海上求生技能。\n\
1easkol|如果沒有這過程釋出的二氧化碳，所有植物都會滅亡。\n\
1eaz436|他非常滿意，其他客人也開始點這新的馬鈴薯。\n\
1ec4xyb|二戰和金價下跌。\n\
1ecoiy7|即使在亞伯特親王去世前，維多利亞女王就以嚴肅著稱。\n\
1ed237i|其他人曾把人從行進的火車前拉開，或從野生動物攻擊中救出。\n\
1eddzgy|最後這個案子，傑克必須「基於安全理由」親自到柴契爾辦公室！\n\
1efc2ov|有些邊界把同一族群分隔到不同殖民地。\n\
1eff779|我馬上去查傳真室。\n\
1eflyay|非洲時尚產業近年大幅成長。\n\
1eg31cj|為了幫阿巴特繼續跑步，教練替他安排汽車旅館的工作，月薪九美元。\n\
1eg5iz8|製造 Cindy Smart 的玩具公司花了十年，看能把多少人性注入無生命的物體。\n\
1ei26ga|他把最好的留到最後。\n\
1eiawlv|因此洋芋片比糖果更糟，因為會卡在牙縫。\n\
1eim287|現在越來越多高中英文老師增加課堂使用英語的比例。\n\
1ejhfab|你有沒有想過替一週各天的名稱「上色」？\n\
1ejlhn3|許多人喜歡喝瓶裝水，因為覺得自來水可能不安全，但瓶裝水真的比較好嗎？\n\
1ekh6b1|傳承傳統文化的重要性。\n\
1ekhoii|了解如何睡好午覺，是獲得好處的關鍵。\n\
1elfbz4|同樣地，女孩較擅長表達感受。\n\
1emzy91|之後氣泡布發展出不同形狀、大小和厚度，用途更廣。\n\
1eoc70e|如果喝大量乾淨純水，戴奧辛可以從體內排出。\n\
1eoznuu|第三個想法是重視學生的學習過程。\n\
1eqobvz|馬賽人的服裝因年齡、性別和地方而異。\n\
1eqw20z|古代天然療法比科學醫學更有效。\n\
1eqxczq|如果用這麼慢的速度走，我們永遠無法準時抵達目的地。\n\
1es3dsl|雖然針眼有時看起來不舒服，但通常無害，不會造成視力問題。\n\
1euyzt6|這家牛排館被評為全市頂尖餐廳之一，觀光局大力推薦給遊客。\n\
1evhh42|什麼？亨利：我請你幫我把這些書還給圖書館。\n\
1evyhwe|無可否認的小提琴製作之王史特拉第瓦里，忍不住創作了各種吉他。\n\
1ewcjds|然而在 1990 年代初，科學家注意到聯覺顏色不會隨時間改變。\n\
1ey1od|這些電影的拍攝地點成了熱門觀光景點。\n\
1ezqtqo|除了工作，規律運動對太空人在微重力下保持健康很重要。\n\
1f06brx|以下摘自對健康政策專家齊克・伊曼紐關於他名人兄弟的訪談。\n\
1f1aq9q|這本書不但有知識性也很有趣，讀的時候讓我大笑又放鬆。\n\
1f1zg6p|瑪莉肚子痛，需要吃容易消化的食物。\n\
1f38t1c|狗比豬不容易興奮。\n\
1f3srhy|今天，所有國家都參與和他國的貿易，並在不同程度上依賴它。\n\
1f4jyma|要有創意，就必須敢於反抗，勇敢表達自己的觀點，並以自己的獨特為榮。\n\
1f4rwhh|《決定性瞬間》出版後，他就放棄攝影。\n\
1f4z9q8|辦公室每個人明天都必須參加會議。\n\
1f6ksf6|為此，父母盡其所能給女兒東西，結果都歸新郎家所有。\n\
1f6tcqi|道路的興建改變了遊客體驗冰川國家公園的方式。\n\
1f777mo|今天，七十個國家有超過五萬座這種圖書館登記。\n\
1f7jimu|1941 年一個晴朗的早晨，瑞士工程師喬治・德・麥斯楚帶狗到樹林散步。\n\
1f85d2v|作者建議人們怎麼處理床蝨問題？\n\
1f85rp6|人們可能穿著品味怪異，或有古怪的嗜好。\n\
1f8fwq|古代文化在四月一日前後慶祝新年，大致與春天開始吻合。\n\
1f8j4r6|年輕人反覆觀看的搖滾音樂錄影帶也有酒。\n\
1f906e9|最著名的例子是艾薩克・辛格，他創立加盟體系，把縫紉機銷往更大地區。\n\
1fakvvb|在大多數社會中很容易取得，在體育聚會和晚宴等熱門場合也很常見。\n\
1fcvd93|還要忍受類似阿摩尼亞的刺鼻味，使這點心又得到另一個綽號：「馬尿蛋」。\n\
1fduurq|一位來自印度鄉下的男子證明這不一定正確。\n\
1ffldyf|只有埃及部分地區遭入侵或有人推翻政府時，它才會改變。\n\
1fgnv0k|回顧成長的一個階段。\n\
1fhdux|對喜歡待在城裡的人，格蘭茨帕斯有幾家不錯的飯店。\n\
1fi9pud|在餐廳用餐時，我們要體貼其他客人，把談話音量保持在適當程度。\n\
1filzwd|但研究顯示，讓孩子參與準備餐點，是讓他們嘗試新食物的重要第一步。\n\
1fjvue6|我們可以從文章中了解馬賽人的什麼？\n\
1fk7aw8|穿越好幾個國家才獲得保護。\n\
1fkynbo|約翰魯莽的行為給父母帶來無盡的麻煩。\n\
1fl2dau|最後廢水流入最後的池子，加氯殺死剩餘細菌。\n\
1fl4dcx|最近的研究結果顯示，這名稱很可能就是字面意思。\n\
1flgxnd|「憂鬱星期一」的概念可追溯到 2005 年 Sky Travel 的宣傳活動。\n\
1fmi4c9|父母對自己的傳統理解模糊。\n\
1fnahg0|即使小傷也可能讓球員面臨被換掉的風險。\n\
1fnk09t|當嫁妝要求沒被滿足，新娘就會受折磨，甚至常被殺害。\n\
1fo3ps9|許多國家合作停止汙染太空。\n\
1fpjet8|他一週去健身房運動兩次。\n\
1fq78bm|在臺灣，國內班機禁止使用電子裝置，因為會干擾機師與塔臺的通訊。\n\
1fqlt30|為什麼幾百萬年前紅杉在北美森林中更顯眼？\n\
1fqxe2y|不再有電話上的大聲喋喋不休！\n\
1frn131|不同裝置發出不同強度的熱脈衝。\n\
1fs0kbm|幽默感是備受重視的特質。\n\
1fsc7pb|因此，已決定大家應把腿留在外面。\n\
1fsk98g|最後，我們發現自己到了那裡。\n\
1fu0n65|他餘生在那裡過著受庇護的學術生活。\n\
1fuggy0|研究結論是，天氣糟時員工其實生產力最高，但前提是沒有東西讓他們想起好天氣。\n\
1fvwz6a|比特幣能偵測打錯字，通常不會讓你誤寄錢到無效地址。\n\
1fxgims|因此，沒有人能預測它的未來。\n\
1fxhica|熟悉空氣動力學的高爾夫球手打得好。\n\
1fxty69|這種耐火特性說明巨型紅杉為何能活那麼久。\n\
1fz3r0q|他們要求市民遠離死鳥。\n\
1fzs6lk|富蘭克林用鐵棒穿過每個半球頂端的洞，讓它們從大到小套在一起。\n\
1g0oyra|牠們和群體成員分享資訊。\n\
1g21yb|人感到不自在或緊張時，可能會雙臂交叉在胸前，好像在保護自己。\n\
1g2bit5|古希臘人用它當運動器材。\n\
1g2r273|諷刺的是，哥白尼把著作獻給了教宗保祿三世。\n\
1g3gssj|過去二十年來，家庭觀念有很大的改變。\n\
1g3inmi|白宮位於不超過十英里見方的區域。\n\
1g47l8g|這些花紋其實能幫魚躲在根和植物間避險。\n\
1g4pp5t|稍作停留，你就會看到巴黎人的刻板印象依然存在。\n\
1g76hbl|100% Fish 的主要目標是什麼？\n\
1g7mlf5|他非常擔心可能讓他跨太平洋班機完全斷電的故障電力元件。\n\
1g7xcnb|情侶隨當地業餘樂團或唱機的音樂跳舞。\n\
1g85p1i|大多數學生沉默坐著時，一名學生走向惠特妮，伸出手自我介紹。\n\
1g8s0p9|加盟概念可追溯到十九世紀的美國。\n\
1ga87vb|紅杉是地球上最高的植物，可達一百公尺高。\n\
1gbxe4m|協議在法庭上是否站得住腳不重要，但能給交換者一點安心。\n\
1gd9dwq|吃巧克力能預防心臟病的說法有爭議，因為沒有足夠的科學證據支持。\n\
1gdrclv|一有機會，他們可能會退到角落，與陌生人保持距離。\n\
1gegptb|黛博拉現在是大四學生，專心攻讀物理治療學位。\n\
1geu43y|女孩對聲音更敏感，精細動作的表現也比男孩熟練。\n\
1gey9uu|他們較可能在白天睡著。\n\
1geym2c|順便問一下，你的房客還住在你那裡嗎？\n\
1ggebtg|歐洲人在非洲畫的領土界線後來怎麼了？\n\
1gj4i2k|和樂觀、心情好的人在一起，是另一個幫你找回笑容的方法。\n\
1gjhgw6|不過，六公司於 1936 年 3 月 1 日把完工的水壩交給聯邦政府，比預定早兩年多。\n\
1gk2b9p|在求職面試中，態度和個性通常是影響面試官決定的重要因素。\n\
1gk50ny|她指著自己的頭說：「重要的東西都在這裡。」\n\
1gk5ymo|這對取得足夠的飲用水造成嚴重問題。\n\
1gkdpl7|龜蟻常住在美國森林枯枝的洞裡。\n\
1gm4zws|有許多關於他們嗜酒的俗語，例如「醉得像德國人」。\n\
1gmtn0r|阿里欣然同意，等著看納斯瑞丁會不會又還他兩個鍋子。\n\
1gnuuc|第二，年輕人看的電視節目鼓勵他們喝酒。\n\
1god1ve|歐洲政治人物正努力讓英國政府要求菸商在菸盒印上照片。\n\
1godpvv|作為大學贊助研究計畫的一部分，我的目標是在部落格記錄船上的日子。\n\
1gomkyr|有人排隊站太近、說話太大聲或盯著你太久，曾讓你不高興嗎？\n\
1gp7kv4|颱風後的山崩顯示環境保護值得我們關注。\n\
1gpmxhr|而且，如果你擔心在狹小空間會有幽閉恐懼，訂房前最好三思。\n\
1gq1ig0|貝科吉的年輕跑者心中燃燒著強烈的渴望。\n\
1gq1twk|紀念已故的美國總統。\n\
1gqc04z|鎮民立了一座紀念碑，紀念那位犧牲生命從著火的公車救出學生的勇敢老師。\n\
1gqqe5h|左腦型學習者通常專注於背誦規則和清單。\n\
1gr0vs4|如果這過程能在人類身上複製，可能為視網膜損傷造成的失明帶來新療法。\n\
1grneiz|生育間隔短時，出生順序越後面，智力水準越低。\n\
1gsap35|高中畢業舞會對美國青少年有什麼意義？\n\
1gsdymg|那群人看著蟲落入水中，很快開始掙扎求生。\n\
1gtbs2k|每個文明都建立在規則和法規上。\n\
1gurmtg|前教師艾琳・勞倫斯以最有創意、注定送進機器的回憶，贏得活動的 250 美元獎金。\n\
1gvt5xg|科學家的另一個挑戰是讓大眾接受這種關於蚊子和瘧疾防治的基因改造。\n\
1gw1tao|晚餐後理查提議付帳，但梅堅持各付各的。\n\
1gwx5tt|這項國際認可凸顯這地區的重要性，不只對美國和加拿大，也對全世界。\n\
1gx9nl9|但這批收藏不在博物館裡，也不開放參觀。\n\
1gyaoyr|哥樂美是古土耳其生活的呈現。\n\
1gyrnj2|波茨的紅綠燈是美國第一個出現的。\n\
1h04i5u|你會聽到牠們各自發出一連串咔嗒聲、哨音和哀鳴，很像在對話。\n\
1h07el3|這女人毫無保留地對律師說實話，因為他是她唯一能依靠的人。\n\
1h0eb6k|根據最近一項行銷研究，年輕成人影響百分之八十八的家庭服裝購買。\n\
1h23a1m|後來他們想把他關進監獄，控告他未經許可爬上建築違法。\n\
1h408rg|米爾斯隊一名球員拿著球，黛博拉跑去防守她。\n\
1h4h5k3|「我有拼布作品，包含各種布料的組合。」\n\
1h4ztq2|有些沙漠的動植物必須應付極端氣候：嚴寒的冬天和酷熱的夏天。\n\
1h5si61|1992 年聖誕夜，安東尼接受一名二十一歲捐贈者的心臟移植。\n\
1h6cixe|這百分比越高，這些人的生活水準就越低。\n\
1h6w2fe|目標是促進世界和平，打破各民族間的隔閡。\n\
1h6xfy7|未來汽車的特點將是有效利用汽油。\n\
1h8b351|也發展出一套通用的顏色代碼，用來辨認現場人員和角色。\n\
1h8j0hc|研究顯示年輕人對時事沒興趣。\n\
1h8s3k9|他的畫不斷反映逃離社會的渴望。\n\
1h8s582|報紙試過許多方法阻止讀者看似不停的減少。\n\
1h9ydii|美國人應帶領世界對抗戴奧辛汙染，否則人類很快滅亡。\n\
1ha2w9|喜歡找別人麻煩的人肯定不好相處。\n\
1hb8bsf|假期快到時，許多學生發現很難專心讀書。\n\
1hf64od|莎士比亞作品中的許多字現在已不再使用。\n\
1hgkqiz|動物能夠彼此移動混居。\n\
1hgy2ik|中東有一千三百萬人被迫離開家園。\n\
1hheg3g|目前這些遊戲大多只是年輕人的娛樂。\n\
1hi7tpy|因此老師能快速評估學生的理解程度，立即給予回饋，幫助學習過程。\n\
1hkbyg8|受訪者填妥的問卷共 4,017 份。\n\
1hkoqmx|他們發現海溝深處七英里以上的海洋生物，被高濃度的違禁工業化學物質汙染。\n\
1hlbzkj|鹿因為飲食需要鐵質而被鐵路吸引。\n\
1hljxe7|1945 年，因戰爭滿目瘡痍的國家著手建立能重建經濟的低成本產業。\n\
1hmsqms|市議會原本提議把鴿子集中起來射殺，減少數量。\n\
1hnb17n|人有解讀非語言溝通的本能。\n\
1hpi7xa|大型物體可能因加熱而毀壞，這來自拉動它所需的龐大能量。\n\
1hpscvo|我們都知道壓力太大對健康不好，但太少也不理想。\n\
1hryjpg|人們在不同場合可能用不同方式表達感受。\n\
1htk82l|佛教是泰國的主要宗教，九成人口是佛教徒。\n\
1huicj4|它指情緒不穩定的人。\n\
1hujyl5|雕刻者必須在寒冷環境中快速工作，以免感冒。\n\
1hutwfc|然而，最近研究顯示，成人對講故事的興趣正在恢復。\n\
1hvdb3g|班禪喇嘛以類似方式選出。\n\
1hvws2k|團隊接著用功能性磁振造影研究人腦對粗糙感的反應。\n\
1hvxmo7|產品必須以個性和實用價值回應消費者需求。\n\
1hyev35|雄蟲在上方飛行，從身體下方閃光。\n\
1hzgrsp|2015 年她才十七歲，家在內戰中被毀，於是她決定逃離祖國。\n\
1hzimbh|他進一步引進新的煉鋼法，把鐵轉化成鋼。\n\
1i0nmuu|把動物關在不適合牠們的地方是好主意嗎？\n\
1i1asj3|1970 到 2000 年間，原始亞馬遜雨林被砍掉百分之多少？\n\
1i1qzfk|作者想傳達給讀者的主要訊息是什麼？\n\
1i1w6ye|這篇文章最好的標題是什麼？\n\
1i2305|人如何感到疼痛，科學家仍不清楚。\n\
1i26j8b|指出現代生活方式的挑戰。\n\
1i2hv1e|遊客盡情欣賞花蓮到宜蘭沿海公路的絕美景色。\n\
1i31dxn|蓋得好的建築比較能抵擋颱風、龍捲風和地震等天災。\n\
1i4r6qb|在路標森林的柱子上釘非法牌子的做法。\n\
1i5sqwn|你全神專注在手邊的事，幾乎排除所有其他想法。\n\
1i5ybau|不要像擠青春痘那樣擠破針眼。\n\
1i7j1i6|日本每年使用實驗動物數量的資料有限。\n\
1i80a05|也許更重要的是，它們讓人想起俄國末代皇室。\n\
1i9pvvs|這熟悉的迴圈設計是由英國的 Gem 製造公司發明。\n\
1ia618p|1970 年代末，拋棄式用品迅速取代可重複使用的用品前，塑膠只占醫療廢棄物約百分之十。\n\
1ibfprt|寫書說自己家人有多棒，不是有點奇怪嗎？\n\
1iblvl4|這對手頭拮据的學生肯定是好消息。\n\
1ibrotc|為了寫一篇關於星星的報告，我們決定每晚觀察天上的星星。\n\
1ibuzsm|但在鬧鐘普及之前，人們怎麼準時上班？\n\
1ic32a|他擔心餐廳減少會傷害旅遊業。\n\
1id8uq0|許多收藏家想要簽名的真正原因是什麼？\n\
1ihkfjn|他們本來可以用鬧鐘，因為可調式鬧鐘在十九世紀中葉就已發明。\n\
1ij8afp|有些主管甚至預期它會像肯亞極成功的行動支付 M-Pesa 一樣爆紅。\n\
1ijktnk|例如，它可用來表示不同意或沒興趣。\n\
1ijzy9s|然而，盧瑟福和修厄爾 1991 年檢驗這理論，沒有找到支持的證據。\n\
1ilm45e|羅馬人喜歡看血腥和暴力的死亡。\n\
1in7vdk|對他們來說，洋蔥一圈包一圈的結構反映了存在的永恆。\n\
1inrcum|到目前為止，這些對立觀點沒有共識。\n\
1iomwq5|對臨時抱佛腳準備大學考試的學生來說，小睡有助於記住學到的知識和技能。\n\
1ip3r75|然而在波斯灣城市杜拜，未來的世界第一高樓早已動工。\n\
1ipf2zo|然而，凡爾賽宮廷與日益嚴重的危機隔絕，漠不關心。\n\
1iq8837|為了讓新產品賣得好，製造商常投入大筆資金促銷。\n\
1iqcsmy|探究他為什麼老是遲到會很有趣。\n\
1iqqne2|如果你希望貨物快點送到，最好用空運。\n\
1irgouz|從考試成績差到輸掉重要比賽，任何事都可能讓你難過。\n\
1istwq0|他從大教堂周圍防護牆上的塔樓進行觀測。\n\
1itjn1j|蘋果是世界上栽種最多的果樹之一，現存超過七千種。\n\
1ivtqwt|我們應該等對方講完再說。\n\
1iwernl|開發可充電鋰離子電池的嘗試因記憶問題失敗。\n\
1iwk1m5|這儀器用來測量人的身體對問題的反應。\n\
1ixj4sg|男孩和女孩的杏仁核位於大腦不同區域。\n\
1ixrit3|阿巴特父親過世後，五年級被迫輟學，當擦鞋童多年。\n\
1iy36yu|一般情況下，長子女通常最有追求成就的動力。\n\
1izghyw|對喜歡室內活動的人來說是個好地方。\n\
1j03ijc|當顧客有錯，或賣方已盡了合理或法律上該盡的責任時，這就有必要。\n\
1j0absm|午休時，珍快速複習筆記，好在考試時記得。\n\
1j2zmut|根據文章，史匹格醫師工作的目標是什麼？\n\
1j30ds0|亞馬遜蟻抵達預定受害者的巢時，可能發生激烈戰鬥。\n\
1j4e8kb|我們對疼痛的反應和對疼痛的預期密切相關。\n\
1j51ak3|年輕工程師發誓從沒聽過這提案被提出和否決。\n\
1j5aopn|研究人員希望藉由觀察黑猩猩的學習過程，深入了解人類最早祖先的發展情形。\n\
1j5xbt4|這可能部分歸因於他們天生的特質，例如幽默和快樂。\n\
1j83ama|卡里姆受到成果極大的鼓舞，種了更多樹，他的人造森林開始成形。\n\
1j8l0r6|記住，即使短時間的低衝擊運動，也是改善健康的有力方法。\n\
1j8m9lw|研究發現尖叫對我們身體有類似影響。\n\
1j8zf0y|透過這些歡樂有力的娜娜形象，藝術家向所有女性傳達正面訊息。\n\
1j9ts3m|每分鐘生產 33,824 塊樂高積木，全世界的孩子每年玩樂高五十億小時。\n\
1j9vrs2|為了不超出有限的預算，羅伯特買了較平價的 LED 電視，而不是高級昂貴的 3D 電視。\n\
1jaiav6|它們全都躲過戰後重建的破壞，保持原貌。\n\
1je6f4l|牠由動物園管理員照顧了一陣子。\n\
1jeb8pk|提姆覺得留在船上比較安全。\n\
1jeefzi|寫下人類和猿類兩個身體上的相似處。\n\
1jf1v2f|它們曾是不同蘇格蘭家族的象徵。\n\
1jf662|蛇喝水的可能性也與身體狀況有關，越乾瘦的蛇越可能喝水，而且喝得更多。\n\
1jfhiuo|孩子對氣味、聲音和地方的「感覺」，比看藝術品更感興趣。\n\
1jfyqli|我岳父下週會來看我們。\n\
1jg92gr|不付出代價，永遠無法贏得戰爭的勝利。\n\
1jja3ua|神祕客是受雇去店裡購物、蒐集資料的消費者。\n\
1jjmjqx|具體來說，法國料理最基本的兩個元素「麵包和鹽」是衝突的核心。\n\
1jjpbd8|高自尊的人不會被批評傷害，不把批評視為對個人的否定。\n\
1jkvpx|現在它正在復原並繁榮，張開雙臂歡迎遊客。\n\
1jlx38t|即使檢驗結果是陰性，還是安排更多檢查，她感冒時也為求謹慎而住院。\n\
1jmnboh|其他突破性產品，包括 Omega-3 膠囊、感冒預防噴劑和狗零食，都用曾是鱈魚廢棄物的東西製成。\n\
1jmu8fx|電擊燒傷他近半身體，融掉他好幾層皮膚。\n\
1jn4ixf|懷孕的大象因怕被打擾，避免在茶園生產。\n\
1jn6q5g|熱度分三級，產生輕微、中等或強烈的疼痛。\n\
1jnhk5r|他的詩的主題使他贏得諾貝爾和平獎。\n\
1jo8uib|一項新研究指出，犀牛有種臭臭的溝通方式。\n\
1jphjzq|壓力對身體總是好處多於壞處。\n\
1jppyh9|這些解說員常扮演那個時期生活和工作的人物。\n\
1jqcv30|王氏夫婦很擔心女兒，因為她又得流感了。\n\
1jtgc4g|它們稱為納斯卡線，占地五百平方公里。\n\
1jttdai|粉紅櫻花處處綻放，山谷在明亮的春陽下像年輕新娘般臉紅。\n\
1jue4v0|獵鷹一被捕捉，頭部就立刻套上皮革頭罩。\n\
1jugzes|她相信花香能提振精神。\n\
1jv7j0i|《最藍的眼睛》最後在 1970 年出版。\n\
1jx7po1|這份羞辱讓他在 1954 年輕生，享年四十一歲。\n\
1jxkepn|他從事貿易和商業。\n\
1jyxk4k|湯米，請把玩具收進箱子，不然你可能會被絆倒受傷。\n\
1jz98wv|他逐漸建立起成功律師的名聲。\n\
1jzpnv3|而且它必須每年付給麥當勞相當於銷售額百分之十二的費用。\n\
1k0z9nk|有些甚至協助提供認可的供應商。\n\
1k18t5l|因為大雷雨，往返高雄的班機全都取消。\n\
1k1noi0|下列何者大概不會出現在卡波耶拉表演中？\n\
1k2cxig|在衣索比亞，沒有老師的情況下，孩子們自己摸索出怎麼用平板，還學會英文字母。\n\
1k2u2k4|印刷完成後，字母可以拆開重新排列印別的東西。\n\
1k3bsf7|歌詞是一位日本軍官寫的。\n\
1k5rgmo|有一天，他坐在小鎮的咖啡館時，想到一個主意。\n\
1k6m4k5|透過想像力，民間故事能把平凡人變成英雄。\n\
1k74gli|所以週日我帶牠開車繞遠路，隨意左轉右轉和迴轉。\n\
1k7d493|他受到義大利一位美術大師啟發。\n\
1k7hoex|富蘭克林被這音樂迷住，但覺得有更好的方法創造同樣的聲音。\n\
1k7ksua|為了幫醫學研究募款，內森參加「為心臟跳繩」。\n\
1k7wryc|SARS 爆發為臺灣許多家庭帶來極大不便。\n\
1k7x126|因為我們許多室內植物來自潮濕的叢林環境，需要濕潤的空氣才能翠綠健康。\n\
1k8u92z|你一做完，我想跟你談幾分鐘。\n\
1k9mrn7|「如果你想在頂樓工作，就不能怕高。」\n\
1k9pna5|最後，在自貶幽默中，說笑話的人把自己當笑柄娛樂別人。\n\
1kacuqx|環境溫度影響作品必須多快完成，以免融化。\n\
1kag94v|為什麼比特幣的價值不穩定？\n\
1kbiig8|壓力已成為日常對話最愛的話題。\n\
1kcfc7o|它已成為向全球組織提供服務的商業模式。\n\
1kcy9vi|心理學家一直不解，為何擁擠市中心發生犯罪時，人群和旁觀者毫無行動。\n\
1ke36nj|「不痛就沒效果」的運動觀念現在被認為過時。\n\
1kecmcp|於是孩子只好將就穿太小的鞋。\n\
1kevnmg|授予博士學位的現代做法始於哪個國家？\n\
1kftig5|另一方面，廣東話不被視為中文的方言，因為說這兩種語言的人幾乎無法對話。\n\
1kg7mq5|這個過濾過程能去除水中幾乎所有細菌和其他殘留的固體微粒。\n\
1kgcpsx|去年 12 月 28 日，紐約市清潔局提供民眾告別 2007 年的新方式。\n\
1kgp6z3|這全看你認為是否值得努力。\n\
1khiflb|過去，馴鷹主要是用獵鷹打獵來補充飲食。\n\
1khrklr|你必須主動，替自己創造機會。\n\
1khvzj6|他仍能生動描述小時候第一天上學的情形。\n\
1kkpw58|科學家正努力找出造成這種破壞的原因。\n\
1kl56e|習慣喝酒的人過一陣子可能覺得酒不夠刺激，想找其他更刺激的東西。\n\
1klbdlt|有些帶著尊敬，有些帶著輕蔑。\n\
1klcucj|銀行盡力吸引更多顧客。\n\
1klg27h|亞洲原本使用西方名字，直到 2000 年委員會決定改用亞洲名字，以提高亞洲人對颱風的意識。\n\
1km0lil|她從不忘記自己是英國女王，行事總是莊重。\n\
1kmwxq0|孩子們看到小丑上臺非常高興，又笑又叫，開心地拍手。\n\
1knj4ty|人們可以盡情賽車。\n\
1kov0qt|在古埃及，早在公元前 1500 年，外表就表達人的地位、社會角色和政治立場。\n\
1kpzj1e|我問她如何面對再也不能走路的事實，她坦承起初不想面對。\n\
1kqpl9d|持久性有機汙染物因此沿食物鏈轉移到其他生物。\n\
1kqwbu5|中密西根大學學生珊卓・道德因從點對點分享程式 LimeWire 下載 501 個檔案，被罰 7,500 美元。\n\
1kr5etb|許多人很高興政府終於宣布兒童節為國定假日。\n\
1ksyn1v|因為大雨，他開會遲到了。\n\
1kt0xmm|經濟學家用不同方法衡量生活水準。\n\
1kt4ahe|為了應付這種感受，成癮者會被驅使再去買東西。\n\
1kugg58|它是第一座由全世界資助的公園。\n\
1kvcho8|後來，許多建築出現鋼製螺旋樓梯當逃生梯。\n\
1kw4g1c|然而，叉子慢慢被富人採用，作為社會地位的象徵。\n\
1kx2f98|她從不事先打電話通知我們要來。\n\
1kxv9nm|美國校園的致命槍擊案，引發如何防止這類悲劇再度發生的嚴重關切。\n\
1kxvbbh|用一道光捕捉太空船。\n\
1kyh0tv|一個人的自我概念反映在行為上，而行為影響別人的反應。\n\
1kzn526|路跑在運動項目中很獨特，因為各種年齡和能力的人都適合。\n\
1kzokp4|只要綁在瑪姬腳上，她就知道該送到哪裡。\n\
1l0urcy|例如，許多太空中的衛星裝有大型面板，上面的太陽能電池把陽光直接轉成電力。\n\
1l10wfo|多年來青少年的購買力一直在下降。\n\
1l2qrjv|下列何者是航空公司不願在班機上實施行李比對的原因之一？\n\
1l34k9c|下列何者不是數位相機勝過底片相機的優點？\n\
1l3ddkq|其實，研究顯示幾乎所有情況下，都是地位較低的人先碰觸。\n\
1l3wmi6|拍寵物照時餅乾有什麼用？\n\
1l49vb9|下列何者沒有被提到是仙人掌（刺梨）的功能？\n\
1l5nwhk|每年有超過二十五萬名學生以這種方式修課。\n\
1l5ygce|人們向所愛的人學習，並記住激起情感的事物。\n\
1l6gdn7|要過有效率的生活，必須依優先順序安排事情，從最重要的開始。\n\
1l6gnlm|舞者用小蘆葦圈象徵老鷹或蛇等動物。\n\
1l7663n|它們的味道隨時間迅速減弱，有些松露還沒上市就失去大半味道。\n\
1l7bg2j|答案和供需有關。\n\
1l7oenn|因此，牛奶其實可能比喝水更有效。\n\
1l8pgl1|小麝香貓只吃咖啡果實的外層。\n\
1l9rb58|於是他們開始別迴紋針抗議，表示團結。\n\
1la750x|硬幣另一面會有自由女神像，刻有「United States of America」和「$1」字樣。\n\
1laifrd|例如，婚宴上常見一對冰雕天鵝，象徵新婚夫婦的結合。\n\
1laio5m|村裡看似平常的下午，但突然間，人和動物都失去意識。\n\
1lbri90|Cindy 認出它是七十個預設指令之一。\n\
1lbxcwm|刪除這兩個名字，是因為以此命名的颱風造成嚴重損害。\n\
1lcowzw|雖然卡波耶拉看似舞蹈，許多基本技巧與其他武術相似。\n\
1lgpje|這門課會為學生打下扎實的研究基礎。\n\
1lgqkss|為什麼 2012 年夏天對西尼羅病毒和帶病毒的蚊子這麼有利？\n\
1lh15d7|當志工的孩子長大後較可能成為有愛心的成人。\n\
1lhx0pb|可以確定的是，便利商店架上陳列的商品很快會看起來很不同。\n\
1lioe49|禽流感爆發對家禽業和農民可能是毀滅性的打擊。\n\
1lkrewx|它從左向右擺動，裝到櫃門上。\n\
1lks3o6|不過要注意，稀有度與硬幣年代沒什麼關係。\n\
1lm4d3n|許多人對這危險的旅程沒準備，死於飢餓和寒冷。\n\
1lmfjew|有時浴室、廚房和電線需要更換。\n\
1ln50tf|其實嬰兒是社會中最容易受這化學物質傷害的成員。\n\
1lncebn|盂蘭盆節是日本祭祀亡靈的節日。\n\
1lnk9z2|這計畫讓數百萬女孩親眼看到未來有許多工作機會。\n\
1lo14vu|但線上交換近來越來越受歡迎，已有好幾個網站在運作，包括 HomeExchanges。\n\
1lol2ma|有些科學家認為，幼魚和成魚的顏色差異顯示不同的社會地位。\n\
1lpivsu|它防止紅杉樹遭昆蟲侵害。\n\
1lpwkl4|第一個交通號誌源自交通指揮的概念。\n\
1lquwcm|但二戰後高等教育擴張，博士人數也隨之增加。\n\
1lrflna|這種菁英文化氣息後來被世界各地各種烹飪風格取代。\n\
1lrleqe|它位於挪威中部。\n\
1lv71e8|教猴子發出最大叫聲嚇跑人。\n\
1lvbv3|違法的模特兒經紀公司最高可罰八萬一千美元，涉案員工最高可處六個月徒刑。\n\
1lxgzi9|哈卡舞已成為紐西蘭人最容易辨認的象徵。\n\
1ly9gl1|此外，對特定硬幣的需求也會大大影響它的價值。\n\
1m05nag|老師從上述資訊能得到最重要的啟示是什麼？\n\
1m090xi|重傷後，黛博拉發現自己人生第一次處在無法掌控的處境。\n\
1m1ei2y|他們不受別人認為他們「應該」怎麼做影響。\n\
1m29fb1|我們從較低等的動物身上學到許多求生之道。\n\
1m42k5d|許多國家已長期經濟衰退，因此很多人期待來年經濟繁榮。\n\
1m4x25y|機場因暴風雪關閉，我們前往巴黎的行程不得不延到隔天。\n\
1m5b5r9|然而研究人員也發現恐怖片可能對某些人有負面影響。\n\
1m67rat|有些人甚至靠偷竊或賣淫維生。\n\
1m6w493|他希望把它當作帳篷或馬車篷的材料賣出。\n\
1m6wppi|它們過去對所有個人和機構都是同一種通用樣式。\n\
1m7mxgx|羅伯特是那起車禍唯一的目擊者。\n\
1m9cgz0|捲髮或髮束象徵改變、自由和生活的喜悅。\n\
1mank8b|無人駕駛車的生產還很遙遠。\n\
1mbidmh|她生於費城，童年時在教會合唱團唱歌。\n\
1mbtfmo|美國人喜歡日本夾腳拖，因為顏色鮮豔。\n\
1md0srb|接下來幾世紀歐洲帝國主義擴張，進一步把「北方朝上」確立為標準。\n\
1md8d6u|下列何者可視為第二段中預期的改善之一？\n\
1mdpd32|它們逐漸傳遍世界，從此一直受歡迎。\n\
1mdsmrr|海倫看到男友親吻一個漂亮女孩，勃然大怒。\n\
1me3okm|所以，如果你現在需要錢，應該試著找工作或減少開支。\n\
1meqys7|每位志願者戴著裝置，對右腿發出二十秒的熱脈衝。\n\
1meum6b|海蛇如果脫水虛弱，就會喝更多淡水。\n\
1mf4lfy|委員會也舉辦教育活動提升消費者意識，並積極協助與業者或製造商有糾紛的消費者。\n\
1mgth78|剩下的汙水接著進入二級池進行第三階段處理。\n\
1mh1qa5|這些孩子都有同樣的夢想：有一天能成為另一個德拉圖・圖魯。\n\
1midiac|恐怕我們無法相信你的話，因為目前蒐集到的證據與你說的不一致。\n\
1mjrzho|她拒絕尋求專業協助來治療傷勢。\n\
1mkixey|他們偶爾一起去看電影。\n\
1ml2kxo|1476 年他回到英國，在西敏寺設立印刷廠。\n\
1mlf14a|齊克・伊曼紐對訪談中提到的現代便利設施有什麼看法？\n\
1mlk9t4|過去一世紀，全球平均氣溫上升了將近華氏一度。\n\
1mlmlhr|其實，這似乎普遍到日本人現在有個詞：bura-hara，意思是血型騷擾。\n\
1mmc44i|精確的測量對科學實驗特別重要。\n\
1mn3syn|這種比較優勢由土地、資本和勞力等主要生產要素決定。\n\
1mnc3cx|因此，目前不建議把積蓄存在比特幣。\n\
1mpgl3e|教師節時，我們向孔子致敬，感謝他對教育哲學的貢獻。\n\
1mrdwa3|路標森林占地好幾英畝，巨大的牌子蜿蜒穿過樹林。\n\
1ms44yl|他把感謝字條放進餅乾，配茶招待客人。\n\
1msmwd2|它們顯示匯合模型無法解釋美國資料中出生順序和智力可能存在的任何關係。\n\
1msylod|他們對周遭事物有更強的覺察。\n\
1mt2wfq|預期的改善沒有實現，「語言教室」的熱度明顯下降。\n\
1muy5hd|隨著捷運等幾項大眾運輸工程完工，郊區居民通勤上班變得更容易。\n\
1mv56zx|孤獨的維多利亞餘生都在哀悼失去他。\n\
1mv5gb8|大多數觀眾都認為電影版不如書好看。\n\
1mv6fhv|我知道我是有價值的人，努力達成並完成目標。\n\
1my9nta|缺點包括高昂的開辦費，以及加盟者持續支付的權利金。\n\
1myj9mm|慢慢地，她對其他魚的行為也改變了。\n\
1mymhhh|為什麼葛拉斯的義大利之行對他很重要？\n\
1mynij7|墨西哥市的計畫為減少使用化石燃料帶來新希望。\n\
1mz1ig3|然而，研究發現習慣小睡的人大腦大小保持得較好。\n\
1mz8ltz|戴奧辛是燃燒 PVC 產生的不想要的副產品。\n\
1mzga3o|他擠進計程車，注意到閃亮的內裝和全新皮革的味道。\n\
1n154hy|他對這項幸福科技的直率熱情令人耳目一新。\n\
1n1fm2x|年輕的卡內基在棉花工廠打零工，後來在電報局當送信男孩。\n\
1n21ds|TOD 鼓勵女孩專注在自己的能力和機會，而不只是外表。\n\
1n27stx|這稱為鑽石與水悖論，是經濟學學生常碰到的經典問題。\n\
1n3n6qo|根據文章，關於感冒藥，下列何者正確？\n\
1n4153u|研究顯示負面情緒位於大腦稱為杏仁核的區域。\n\
1n49zsf|這違背了中世紀的哲學和宗教信念。\n\
1n4ib00|作者在第一段的「燈泡時刻」是什麼意思？\n\
1n5ubmm|如果我想吃死牛，我會選真正的漢堡。\n\
1n79fa|十九世紀中葉，人們首次採取處理廢水的措施。\n\
1n7me7s|他認為第一、二、三次被雷擊純粹是運氣差。\n\
1n7sar5|有些人說地球上的生命源自「外頭」，被播種在這裡。\n\
1n7sd5a|她會看時間、做簡單算術，包括乘法和除法。\n\
1n8tsau|路標森林中牌子的數量和種類。\n\
1na28aw|我厭倦每天搭擁擠的公車通勤上學。\n\
1nad5pa|總之，直到隔天早上十點我才終於醒來。\n\
1nawfwa|泰武國小遷校的意義。\n\
1nbbrfu|在日本，普遍相信人的血型決定性情和個性。\n\
1nbqgd9|三十三歲的提姆・韋爾福德和三十歲的多姆・米都來自英格蘭，熱衷划船。\n\
1nbsdlk|因為這項特權，史特勞德得以寫出兩本關於金絲雀及其疾病的書。\n\
1nc9f3|有報導指出，因血型歧視導致孩子被霸凌、幸福關係結束和失去工作機會。\n\
1ndfavy|聊天室討論中哪個片語意思是「達到目的」或「很有用」？\n\
1neqtcn|你不覺得政府應該在臺灣再蓋一座核電廠嗎？\n\
1nfbsmo|「sigma」是統計術語，衡量某流程離完美差多遠。\n\
1ng386o|他們被這位美國作家對千年冰河的描述吸引。\n\
1ngh513|她配備相機來搜尋文字。\n\
1ngke40|最早的印刷是用木刻版，一次一個字母手工完成。\n\
1nimso8|這位科學家建造現代實驗室的計畫，因預算龐大受到質疑。\n\
1nj0zk4|他們每個月寄支票給他當生活費。\n\
1njco9s|琳達對音樂強烈的熱愛，讓她飛到維也納進音樂學校。\n\
1njeprn|作者從事哪一行？\n\
1nk5eld|這些節目在白天播出，針對重視為忙碌家庭準備方便食物的中產階級女性。\n\
1nk63ew|牠們被茶樹尖銳的枝條困住。\n\
1nkc9ur|如果你「遺失」磁碟資料可以怎麼做？\n\
1nl1j66|我可以抱怨今早的早餐，或滔滔不絕談朋友和電影。\n\
1nl4gnc|道路和橋梁的基本結構。\n\
1nmiwz8|學生和教授之間缺乏社交互動。\n\
1nmvgx|當然，他買的東西主要是靠他對清單的記憶。\n\
1nmxsvu|但男孩在需要全身協調的其他活動上表現出色。\n\
1nmy6i7|它周圍有約五千座其他島嶼，有些只是突出地面的岩石。\n\
1nn6vom|絕大多數法國人民正在挨餓。\n\
1nns9h7|有些文化的傳說甚至說男女說不同的語言。\n\
1nobvi5|到十六世紀，歐洲尋找貿易路線達到高峰，地圖變成以歐洲為中心，北方在上。\n\
1nokiqq|李奧納多・狄卡皮歐主演的 2006 年電影《血鑽石》，應能讓這議題更受關注，即使只是暫時。\n\
1nooe9d|因應敘利亞爆發內戰，政府對臺灣人發布旅遊警示。\n\
1nq3cxu|研究指出，霸凌可能形成連鎖反應，受害者常變成霸凌者。\n\
1nq6vii|說到再生，很少動物比得上渦蟲的神奇。\n\
1nqfumt|強森先生對學生被動的學習態度感到失望。\n\
1nrojrr|放鬆和愉悅是太極學生最先出現的明顯改變。\n\
1nsr9xh|此外，還有柱狀的岩石，是大自然的傑作雕塑。\n\
1nsry7q|關於語言和非語言溝通的常見看法不一定正確。\n\
1nssg53|文章最後一句「had them on the edge of their seats」是什麼意思？\n\
1nsvzyd|因此，醫生建議我們繼續每年接種流感疫苗以保持健康。\n\
1nt8bq9|電腦業有很多年輕人，他們認為自己和穿西裝的傳統商人很不一樣。\n\
1nvwb28|他擔心在店附近徘徊的窮人，便做餅乾在街上免費發送。\n\
1nw01ki|斑馬魚視網膜的結構和細胞類型幾乎和人類一樣。\n\
1nw6ojp|美國原住民無法理解白人對狼的戰爭。\n\
1nx6qi4|只有少數人照顧這些鯨魚，以免牠們太習慣人類。\n\
1nxu9qb|為了獎勵牠，我們讓牠在餐桌邊吃飯或和我們一起睡。\n\
1nxvnkk|1917 年她申請當地音樂學校時，因為是黑人而被拒絕。\n\
1nyjqnk|另一組由年紀較大才學第二語言的人組成。\n\
1nzn74i|女孩的腦細胞比男孩多。\n\
1o0frvl|傑克是有禮貌的人：客氣、善良，總是尊重他人。\n\
1o0lfrh|不久的將來，我們可能體驗到全新的交通管理方式！\n\
1o0mzwx|實體商店裡管用的心理學，在網路上同樣有效。\n\
1o1wimd|此外，許多公司正在製造不用人駕駛就能自行到達目的地的汽車。\n\
1o22t51|此外，她們必須定期接受體重檢查。\n\
1o49air|雖然湯先生聲稱房子是他的，卻沒有提出任何所有權證明。\n\
1o4hv2j|雖然嬰兒會模仿看到的表情，微笑並非只靠模仿學會。\n\
1o6ibre|到那時，可能早已過了補充水分的最佳時機。\n\
1o7f354|但和二十世紀飯店的相似之處到此為止。\n\
1o7ptgy|幸好，現代科技能幫助解決這兩難。\n\
1o7zjgt|即使在水源充足的地方，水也因各種汙染而越來越受威脅。\n\
1o8llm2|數百名居民從市政府拿到免費檢測組，檢查家裡的水是否含有害化學物質。\n\
1o95r9j|卡里姆必須到一公里外的水源取水。\n\
1o9ju0g|這種抗拒正損害政策成效，因此可能延長老化問題。\n\
1oajsfc|大約就在這時，演講到一半，湯普森博士開始注意到聽眾有些騷動。\n\
1oaox8m|她在大學主修古典音樂後搬到舊金山，之後在舊金山歌劇合唱團演唱。\n\
1obblif|內森・懷特為醫學研究募款有特別原因。\n\
1obyo96|我們許多人努力想改變身體，卻徒勞無功。\n\
1occ85k|根據文章，想探索現代曼谷的遊客，下列哪個地方是最後的選擇？\n\
1odkqys|其實，如果會痛，可能表示受傷或肌肉拉傷。\n\
1oet4jc|文中哪個字最可能表示「認真仔細思考某事，尤其在做重要決定前」？\n\
1ofvstx|麥卡羅的秀獲得鼓舞人心的回應，證實時尚正在改變。\n\
1og5428|大象不願把受傷的同伴丟在茶園。\n\
1og5715|大多數人把第一個紅綠燈歸功於諾丁漢工程師約翰・皮克・奈特。\n\
1ogn3ud|為了解決這問題，他創立了國際青年成就組織。\n\
1oijrof|這男子因無法應付日常生活的壓力，瀕臨嚴重的精神崩潰。\n\
1oikhf|一道六呎高的水泥牆倒塌時，義大利人驚慌地衝向他們那區的主要出口。\n\
1oive92|接著他假扮成警衛，從大門走了出去。\n\
1oj3ukh|食物短缺是開發中國家兒童營養不足的主因之一。\n\
1ojhgin|樂團演奏前奏後，韋絲拉・惠特菲爾德推著輪椅上臺。\n\
1ojumri|許多人相信外太空生物造訪我們已有好幾世紀。\n\
1okf6lt|西尼羅病毒及其與熱帶疾病的關係。\n\
1okqjbw|幾世紀以來，尚吉巴一直是海灘愛好者的天堂。\n\
1okt91t|數位相機的優點不只是在小彩色螢幕立即預覽照片。\n\
1ollnq1|它教孩子照顧病人。\n\
1om8kci|不同航空公司對隨身行李有不同限制，但許多國際航空公司限制每件七公斤。\n\
1on98qz|任何有 LED 照明的地方，都有機會應用 Li-Fi。\n\
1onar2d|熟悉肢體語言對成功溝通很重要。\n\
1onmj6i|估計需要兩千萬美元才能在 2009 年前完成計畫。\n\
1onubux|串珠首飾由女性製作，以精細繁複聞名。\n\
1onvj18|這並不特別令人意外，因為每年約五百磅的麝香貓咖啡就是全球供應量。\n\
1oohtiz|然而，既然不丹已成為水力發電的出口國，這些只占國內生產毛額不到一半。\n\
1ooutgh|動物園裡的動物大多不是瀕危物種，也不是準備放回自然棲息地。\n\
1oovj3s|目前，醫療保健支出約占國內生產毛額百分之十二。\n\
1oq4b64|現在已採取各種預防措施，把這致命疾病可能造成的損害減到最低。\n\
1orle1k|顯然，她對他又遲到不高興。\n\
1os0fje|雄神仙魚是群體中最強壯、最大的成員。\n\
1osj3r4|「用數位相機，就不用為拍壞的照片花底片錢，」她說。\n\
1ossihd|大多數蟑螂始終偏好香草味勝過薄荷味。\n\
1otqf04|加盟權是大型且通常知名的公司發給個人或小企業主的許可。\n\
1ou1va8|今天市區車流量少，所以珍比平常早到家。\n\
1ouo95e|麥克看到瀑布的壯麗景色時，敬畏讚嘆得發抖。\n\
1ourwpe|這玩具價格相當合理。\n\
1ovfyz3|恭喜湯姆了不起的成就。\n\
1ovk4jt|大多數人看到這些笨重緩慢的動物會覺得噁心。\n\
1oxtv3b|例如，這裝置可以設定釋放人最喜歡的味道。\n\
1oy5vf0|我們欣喜地關注你的高中生活，知道四年大學會更有收穫。\n\
1oz4hwy|艾蜜莉亞把大部分薪水花在房租和食物後，幾乎沒剩什麼錢可用於娛樂和其他開銷。\n\
1ozknbt|有些文獻記載俄國人「一有機會就狂飲」，另一些則聲稱俄國人「很少喝酒」。\n\
1p0ant8|她必須花無數時間在物理治療診所接受治療。\n\
1p23pwa|研究人員現在警告，博士的供給遠超過需求。\n\
1p349cm|高學歷女孩需要更多嫁妝，因為通常嫁給學歷更高的男性。\n\
1p4uqb2|大型隕石會在地表造成大爆炸和嚴重破壞。\n\
1p5r1rm|他的深棕色外套手肘破了洞，也褪成淺棕色，但他還是繼續穿。\n\
1p5y99i|他參加過三次革命，受侮辱時會和人打架。\n\
1p5zkm0|他被要求幫航空公司找出飛機出了什麼問題。\n\
1p657kr|關於幸運餅乾的起源，有幾種互相矛盾的說法。\n\
1p7atwd|為什麼硬糖對牙齒特別不好？\n\
1p9o5gz|其實，這些斑點多半是指甲受到輕度到中度損傷造成的。\n\
1pahzra|有些美國人享有巨富，有些人卻極度貧困。\n\
1pc17cx|在新當選總統歐巴馬領導下，美國的政治和經濟可望翻開新頁。\n\
1pddki1|人們現在可以在客廳做運動，這在以前是無法想像的。\n\
1pedlzq|花了許多時間仔細研究病人的症狀後，醫生終於做出診斷。\n\
1pf7k84|也許地址不全或看不清楚，也沒有回郵地址。\n\
1pfv80z|我們八點等你來；順便一提，這是非正式的晚餐。\n\
1pg1gon|從 2012 年申辦起，獲選主辦奧運的城市也要主辦帕運。\n\
1pg4t4|「你以為我們會為了區區五盧比一週玩七天！」\n\
1phfv70|他收到一封感謝信，裡面沒提到 TSA 正考慮採取行動。\n\
1phkrmq|克里斯開會從不準時出現。\n\
1pi3y4y|這有助於解釋催眠為何有強大效果，包括減輕壓力、焦慮、疼痛和自我意識。\n\
1pj7pek|證明文明如何減緩語言發展。\n\
1pk3bkh|禽流感是由病毒引起的傳染病，通常只感染鳥類，較少感染豬。\n\
1plbsku|有年聖尼古拉節早晨，麵包師傅正準備開店，店門突然打開。\n\
1pmsyqz|所以科學家研究能再生身體部位的動物。\n\
1pn4ub9|科學家接著調查酒測能否測出這麼低的酒精。\n\
1poo5bs|各種螢火蟲使用相同訊號。\n\
1pp41xt|雖然他沒上過大學，談起植物和樹木卻像專家。\n\
1ppeaih|十二歲的凱薩琳已在國際藝術比賽贏得幾次首獎。\n\
1ppp6yd|兄弟們期待全家搭遊輪旅行。\n\
1pptdy|你要做的是把「慢慢開始、玩得開心」當成遵守的座右銘。\n\
1ppym6k|雖然瑪姬自車禍後就離不開輪椅，她並不把自己侷限在室內活動。\n\
1pq44li|她的才華一獲肯定，各種設計案就接踵而來，包括大眾運輸、圖書館和歌劇院。\n\
1pqj4dy|加盟是否賺錢主要取決於生意的性質。\n\
1pqkldr|其他人跟著效法，這股風潮便流行起來。\n\
1pqsnhz|卡蒂埃－布列松在巴黎受教育，很早就熱愛文學和藝術。\n\
1pqvt7u|許多民間故事也是誇張故事，用極認真的口吻講難以置信的事。\n\
1pqwfmq|告訴讀者如何減輕壓力。\n\
1prv2zp|為大象和茶園創造雙贏局面。\n\
1pspamj|大眾運輸的快速發展，逐漸縮短城市和國家間的距離。\n\
1ptm124|漫畫家亞瑟・「波普」・莫曼德創作同名漫畫後，這個片語便流行起來。\n\
1pu985n|你照鏡子時，發現下睫毛根部有個小紅點。\n\
1puwa61|她驚人的故事和優異的泳技，讓她有機會參加奧運。\n\
1pux7hm|根據文章，哪種人生病時較可能早點好起來？\n\
1pv07x0|那裡的照護員逐漸讓牠熟悉野外生活，幫牠找食物和水。\n\
1pwjror|起床一會兒去喝杯水或上廁所，似乎不冒生命危險就辦不到。\n\
1pwlf2n|他從不等待決定性瞬間才拍照。\n\
1pxsvuf|身為去年的最有價值球員，瓊安是籃球隊不可或缺的一員。\n\
1pyoqr2|它是火山灰和熔岩累積的結果。\n\
1pz728u|掌聲漸歇，舞臺上的布幕緩緩落下。\n\
1q2eflo|哈卡在毛利語的原意是伴隨歌曲的戰舞。\n\
1q2k78h|今天早上，羅阿博亞村的兩名男子帶我們進入森林。\n\
1q2lhif|海蛇住在海中，所以脫水不是問題。\n\
1q2th34|有了鋼骨結構，建築就能蓋很多層。\n\
1q2vnj5|相反地，他們往往認為批評是改進的建議。\n\
1q4vkg1|恐怖片的一個好處圍繞著所謂「安全的恐懼」概念。\n\
1q4yu0k|1900 年代初，類似英國的紅綠燈出現在交通量急增的美國大城市。\n\
1q6k4vv|後臺音樂由鼓手指揮。\n\
1q8z7pw|1872 年 3 月，立法者正式把黃石設為國家公園，是世界第一座。\n\
1qaginl|傑佛瑞不想煮飯時，常上網訂披薩送到家裡。\n\
1qapu1q|事實上，我們已經和他失去聯絡。\n\
1qb5mj1|如果你想給家人一個美好健康的假期，試試造訪這迷人的小鎮。\n\
1qc3gjf|韋絲拉坐輪椅外出時。\n\
1qc7xc2|世界各地許多學者專家將受邀參加這年度藥物管制會議。\n\
1qe4bz8|麥可決定投入物理領域，並下定決心成為教授。\n\
1qeamr5|這支電話的消息逐漸傳開，電話亭成了生者與死者之間的橋梁。\n\
1qfkrqv|膠囊旅館雖為注重預算的旅客提供獨特選擇，但可能不適合每個人。\n\
1qflxqf|他也知道，國家要繁榮，每個公民都必須盡本分。\n\
1qh3xpi|她在家族中遭受嚴重種族歧視。\n\
1qh4egc|你有必要澄清這一點。\n\
1qkdod4|這些像是全男性的俱樂部，許多是政治生活和討論的中心。\n\
1qn42t|雖然協議沒寫成書面，我確信他會信守承諾。\n\
1qnp04k|同時，罐頭食品在軍隊中變得普遍。\n\
1qordyb|根據文章，六公司在建造水壩過程中經歷了什麼？\n\
1qpgml1|很少現代語言教職員受過教材設計或語言教室使用的訓練。\n\
1qptc3x|冰雕家也使用專為切冰設計、鋒利如剃刀的鑿子。\n\
1qqe2ec|日本廣島被毀的景象一直縈繞在他心中。\n\
1qqqson|到十月底或十一月中，訓練好的獵鷹就能在沙漠打獵。\n\
1qs2fqs|此外，還有美麗乾淨的營地，露營的人可以停放車輛。\n\
1qten4r|島上的健行、露營和潛水都很棒。\n\
1qtkckg|氣象局預測颱風會帶來強風豪雨，並警告大家可能的危險。\n\
1qtxsdg|鋰離子電池的能量密度幾乎是傳統鎳鎘電池的兩倍。\n\
1qupx29|活動後，葛倫回憶 1962 年的遊行說：「場面實在太盛大了。」\n\
1qwdiyr|他不參加任何班上活動，甚至懶得和同學說話。\n\
1qyfvvs|KPCS 的主要任務是什麼？\n\
1r0pi0z|她浴室裡的凳子不穩，又常擋路。\n\
1r2k10|除了聖歌和進行曲，英國作曲家麥可・布里斯托還列出幾個較小的類別。\n\
1r3553z|過去一世紀，安全帽大有進步，從帆布和皮革演變到鋁、玻璃纖維，最後是熱塑性塑膠。\n\
1r3akzz|珍從業餘美術設計起步，現在有了自己的專業工作室。\n\
1r5we9s|要謙虛勤奮，才能贏得別人尊敬。\n\
1r6krjh|這一小隊士兵雖然人數遠少於敵人，仍英勇作戰，最後贏得戰役。\n\
1r80wt0|許多人也去找路邊生長的野莓。\n\
1r89lsh|努力常能激發出你最好的一面。\n\
1r8oi71|它計畫從今年 8 月 1 日起停止週六送信。\n\
1r8p1if|然而，許多學者同意食物在社會政治動盪中扮演重要角色。\n\
1r9d4i3|洋芋片沒蓋好放在桌上太久，吃起來不再新鮮酥脆。\n\
1raom4b|瑪莉的新車一週內故障三次後，她寫信向製造商投訴。\n\
1razen8|不久，他的「水詩」選集誕生了。\n\
1rd58ah|冰雕過程的另一個困難是時間控制。\n\
1re3vc7|關於刺梨仙人掌，下列敘述何者正確？\n\
1rexkw9|文中提到的研究最可能屬於哪個領域？\n\
1rfeejs|《紐約時報》形容這棟建築是「冷戰以來美國最重要的新建築」。\n\
1rgaoui|環保議題直到最近才受到重視。\n\
1rh9t7g|學生自己定期檢查學習過程。\n\
1rheqy4|這名稱在拉丁文可解釋為「我組合」，也對應希臘文動詞「收集」或「拾起」。\n\
1ria2kw|瑪莉：你問過湯姆暑假去哪裡了嗎？\n\
1rih21b|安妮害怕在三百人面前演講，光是想到就焦慮。\n\
1riuqbj|紐約市的人和建築已經太多了。\n\
1rj5619|出於禮貌和體貼，有人送我禮物時我總會寫感謝卡。\n\
1rkbvq|從時尚用品到米製點心，它只販售當地製造者和原住民小店家的產品。\n\
1rlmxex|它的地點滿足人們對鄰居的好奇心。\n\
1rmas9k|它是整組中唯一在法國大革命中保存下來的，其餘都被熔掉做武器。\n\
1rmrhgv|現代上班族滾下床，呻吟一聲，關掉鬧鐘，再不情願地起床開始一天的工作。\n\
1roh30d|羅伯特・史特勞德（1890–1963）是美國囚犯，在獄中養鳥賣鳥，成為鳥類學家。\n\
1ronnvk|有些宗教團體為病人舉辦特別的療癒聖地。\n\
1rp0l62|在他許多成就中，最不為人知的大概是音樂方面的成就。\n\
1rpfb7e|一般認為這符合所有人的最大利益，尤其是可能受誘惑開始抽菸的青少年。\n\
1rq13ih|為了讓建築向北倒，爆破人員先引爆北側的炸藥。\n\
1rqwd5n|結果，我們的關係充滿不必要的歧見和衝突。\n\
1rso7ei|文章作者想告訴讀者什麼？\n\
1rt5hok|沒有人知道火災是怎麼發生的。\n\
1rwofqq|科學家正尋找安全、乾淨又便宜的綠能，以滿足我們的用電需求。\n\
1rwohd0|伊索聽了回答：「親愛的朋友，我很高興告訴你，你會發現雅典人也差不多。」\n\
1rxct4f|下列何者不包括在作者的致謝詞中？\n\
1rz1jvv|此外，職業美式足球隊一年通常最多打十四場比賽。\n\
1rz40j1|他的風格忠實遵循當時的藝術傳統。\n\
1s1mjse|他希望其他人在沒有他的情況下交談。\n\
1s1rqsj|如果你看過史恩・康納萊的電影《燃燒的天堂》，對一年一度的巫師女巫大會就不陌生。\n\
1s1z7kx|每個膠囊的牆可用木頭、金屬或任何堅硬材料製成，但常用玻璃纖維或塑膠。\n\
1s2n82z|它是不是女子爬上一千五百級冰階時不小心掉的？\n\
1s2ngz6|有不愉快經驗的人，電影的主題和畫面可能觸發創傷，使症狀惡化。\n\
1s2ti6c|為了保存它們，美食專家建議放進密封玻璃罐冷藏。\n\
1s5pkao|四、五〇年代的食譜關注為忙碌家庭準備食物。\n\
1s7ttjd|今年他日夜練習，終於贏得比賽第一名。\n\
1s7x0zr|接著浸泡七週到五個月，並不像名稱所說的要一百年。\n\
1s8hlgn|拿破崙將軍掌控國家後，餐飲業在 1800 年代初期才真正興盛。\n\
1s8ki6|同時，美國各地粉絲湧向運動展，請偶像簽從球棒到麥片盒的任何東西。\n\
1s8rlnl|他們恭喜他演講成功，並問他問題。\n\
1s8ubq1|法國人也很慢才接受叉子，因為認為用叉子很彆扭。\n\
1s8ybpm|這樣，戴奧辛分布全球，因此每個人都不斷接觸這有毒物質。\n\
1sa3qnq|古老諺語說：「真相比小說更離奇。」\n\
1saczvu|阿爾弗雷德說，他的目標當然是感覺比哥哥更好。\n\
1sbjp7w|松露成熟時會散發強烈氣味。\n\
1sbjwnl|1582 年，教宗額我略十三世下令採用新曆，規定新年在 1 月 1 日慶祝。\n\
1sbyt9s|這項新研究強調，疼痛同時有生理和心理成分。\n\
1scz0sb|喬伊存夠錢後，為今年暑假訂了兩趟旅行，一趟到法國，一趟到澳洲。\n\
1sd4jw4|這是一種讓人不想吃東西的疾病。\n\
1sdne2l|1996 年，團隊受託研究行李比對的可行性。\n\
1se0rq2|這是 1920 年代建築工人的標準配備。\n\
1seeykx|介紹一些類似尼娜的露天博物館。\n\
1sgzf47|非洲三億學生以數位方式學習的前景，吸引了全球科技巨擘的注意。\n\
1shgzuv|許多高級餐廳由技藝高超的主廚擁有。\n\
1sioe9x|航空旅行尤其被批評耗盡自然資源、破壞環境。\n\
1siusf4|在理想世界裡，人們不會在動物身上測試藥物。\n\
1skdbkx|維多利亞時代，鑄鐵螺旋樓梯在公共建築和富人家中很流行。\n\
1slqdl|遊行中的名人大概不知道自己一張音樂專輯 CD 多少錢。\n\
1smib3e|在三十六年的職業生涯中，蘇利文被閃電擊中七次，而且每次都活了下來！\n\
1sn2ke1|作者也寫這些主題，提供事實或想法來告知讀者。\n\
1sonr6i|相較之下，其他類型的充電電池會保留先前充電週期的資訊，浪費寶貴的儲存空間。\n\
1soy0im|但有件事他絕不會忘：準時來吃晚餐。\n\
1spfc7c|上個月一個晴朗的下午，我們都脫下鞋子，赤腳走在草地上。\n\
1sqn9i6|他們為指派商店的產品品質、顧客服務和環境評分並寫報告。\n\
1sr6v1z|他們仍是出色的團隊，與他們共事是我的榮幸。\n\
1sr8kpa|強森家門前的牌子寫著，未經許可任何人不得踏上他們的土地。\n\
1srmtj3|他仍在服藥，但比剛開始康復的阿爾弗雷德少很多。\n\
1ss8wy4|首先，它是乾淨的燃料。\n\
1sucs93|之後他帶著相機環遊世界，用手持相機捕捉日常生活稍縱即逝的瞬間。\n\
1sukbj9|因為天氣不好，我們被迫取消週末野餐的計畫。\n\
1svtix3|曼谷的遊客可能覺得天氣、炎熱和水災難以忍受。\n\
1swlvs8|強烈推薦給打算念研究所的人。\n\
1swrte8|計畫被雨打亂，二十幾名參加者擠進客廳。\n\
1swtvfi|謝謝，但我想等到信來再說。\n\
1sxs3ig|我們沒有花時間了解和尊重彼此，反而變得苛求、怨恨、愛批判又不包容。\n\
1sykeuu|在網路上散播他人謠言，在法律和道德上都是錯的。\n\
1t0f3mp|洋蔥廣受歡迎，不限於現代廚房。\n\
1t0hxwd|他們擠進競技場看角鬥士比賽，就像我們現在看足球、棒球和網球比賽。\n\
1t2rqwr|他們把甲蟲依大小分組檢查。\n\
1t3khaq|此外，我記得告訴過你，我大學時為了勉強維持生活，曾兼兩份差。\n\
1t4045h|感覺像在歷史中賽跑，經過歷史開始的地方。\n\
1t4631u|這計畫演變成複雜的角力，建築師對抗客戶、市府官員、藝術界和輿論。\n\
1t4yy3s|它們是用昂貴材料製成的珍貴物品，用來讓賓客驚豔。\n\
1t569s6|如果一位英國商人想到臺灣拜訪貿易夥伴約三週，他該怎麼做？\n\
1t5r8l5|他們通常對世界更好奇，許多時候滿足地沉迷於嗜好和興趣。\n\
1t5zegb|說明久坐對健康的威脅。\n\
1t8f31h|陽光航空機師承諾抵制任何為經濟利益犧牲你安全的做法。\n\
1t9yj2|特倫教授甚至預想未來全世界只需要十所大學。\n\
1tbyt10|亨利：詹姆斯，請幫我把這些書還給圖書館。\n\
1tcr556|然而，她家的塑膠踏腳凳不穩，又占據全家共用的小浴室空間。\n\
1tdeiur|關於特級初榨橄欖油，下列敘述何者正確？\n\
1tdgxo6|那裡時間幾乎靜止，馬車比汽車還多。\n\
1teu14e|其實，這地區與巫術的關聯可追溯到兩千多年前的奧爾梅克時代。\n\
1tewbk3|有些人也會去墓園打掃家族墳墓，為祖先祈禱。\n\
1tez61n|據信澳洲原住民早在公元前 6000 年就養殖鰻魚。\n\
1tflmld|電影業早期，演員親自拍攝特技動作和危險場景，直到開始有人受傷。\n\
1tgccal|喜歡瘋狂新科技的人不難討好。\n\
1tifygc|他富裕的家庭破產，變得貧窮。\n\
1tiqon0|然而，有些調整要求必須拒絕，而且必須寄出拒絕調整的訊息。\n\
1tlguh1|健康科學家表示，這物質是某些嚴重肺病的原因。\n\
1tmjnas|聲音和視覺裝置結合，把更多鹿吸引到鐵軌。\n\
1tmluvj|當時的叉子相當大，有兩根齒，在廚房幫忙切肉。\n\
1to8qj0|為了保持健康，約翰規律運動。\n\
1tox2ok|這是為了更深入理解而閱讀，用心思考表面下的東西。\n\
1tp4czy|大學藥學院的學生與「病人」合作，累積有效溝通和做決定的經驗。\n\
1tpizsu|嗯，這取決於我們是誰、在哪裡、在做什麼。\n\
1tq7h60|他們分成小桌親密交談，把想法記在紙桌巾上。\n\
1tqr4oi|也許我會早點到家，趕得上看。\n\
1tr5szf|然而，有時流星體會進入地球大氣層。\n\
1tslkyc|他連續三年贏得賽跑冠軍。\n\
1tu2pov|我們不是等著填滿資料的空白硬碟。\n\
1tuqz6z|居民被告知不要把所有家庭垃圾直接丟進垃圾桶，可再利用的東西應先分類回收。\n\
1twltvu|為什麼人們正離開自己的國家。\n\
1twoso6|她曾在六個月內看醫生多達二十五次。\n\
1txsbij|Dognition 提供的活動特色。\n\
1tydi5t|我們希望世界上沒有戰爭，所有人和平和諧地相處。\n\
1tznqnn|他們許多人認為，霸凌是情感敏感度下降、把暴力視為正常的原因之一。\n\
1tzx6pl|這節慶通常在八月，持續四到五天。\n\
1u0fbwg|住在鄉下能讓人免於戴奧辛中毒。\n\
1u0mtp9|下列何者最適合解釋最後一段的「its」？\n\
1u20icr|然而，這種慣例的缺點是數字很難記。\n\
1u2o0yy|我們的讀寫能力，連同言語和溝通能力，正快速衰退。\n\
1u3ip6e|有些大型貓科動物一千六百萬年前演化成美洲豹。\n\
1u4co14|它價格高昂，而且茶也被課稅。\n\
1u4nt2v|研究作者之一蘭德爾・威爾斯說：「它們是抽象的名字。」\n\
1u4vix|報導憤怒鳥在世界各地不同媒體上的傳播。\n\
1u583dm|然而，我不想引起騷動，所以坐下準備遵守規定。\n\
1u5hgxc|學生直接與「病人」談話，或把問題打進電腦。\n\
1u5jgse|當大腦從眼睛、耳朵和身體接收到的訊號不一致時，就會發生動暈症。\n\
1u5qydh|飛機乘客可能注意到，所有機窗邊緣都是圓的，不像家中常見的直角。\n\
1u5x92u|語言教室設備的維護沒有問題。\n\
1u79lx0|只有三分之一的人被腦中的歌困擾。\n\
1u99dz1|雖然它通常被視為婚姻狀態的標誌，這習俗主要和印度教有關。\n\
1u9au1y|在辦公室工作一整天後，亞歷山大招了計程車回家。\n\
1u9k1k3|隨著王室垮臺，平靜逐漸恢復。\n\
1ub6rui|許多運動員和名人要求付費簽名，也有許多人願意付錢。\n\
1ubhl0j|最後阿里失去耐心，去要回他的鍋子。\n\
1uexq95|這種幽默的例子是跟朋友說另一個朋友的糗事。\n\
1ug4zto|第四排好像有人在瞄報紙。\n\
1ugojun|雖然室外常降到零下很多，這結構內的溫度很容易達到華氏七十到八十度。\n\
1ugq4sc|在野外偶然相遇的海豚身上，沒有發現這種模仿哨音的行為。\n\
1ugw8jl|角鬥士是羅馬帝國時期與罪犯、野獸及彼此搏鬥的戰士。\n\
1uiktht|本質上，坐太久會產生根本的生物變化。\n\
1ujyv89|他們從非法下載者付的版權罰款中獲利。\n\
1ujz04p|下午四點半，我下班。\n\
1ujznra|因此，學生必須清楚溝通，好讓「病人」完全聽懂。\n\
1umo260|她自己對此也相當難過。\n\
1umwp9|全球糧食危機已在世界許多地方造成嚴重社會問題。\n\
1uokaz2|這對群體的和平與和諧意義重大。\n\
1up7u0q|酒窩雖然常與美麗連在一起，其實多半是臉部肌肉縮短造成的遺傳缺陷。\n\
1upxt3z|它們是青少年學習社交技巧的重要活動。\n\
1uqck5|追風暴者某天空手而歸並不少見。\n\
1urcedu|兒童平均每年花六十二美元買樂高積木。\n\
1urn1t8|然而不到兩天，引擎就故障了。\n\
1urv7wv|在這部電影中，李奧納多・狄卡皮歐飾演路易十四和他的雙胞胎兄弟菲利普。\n\
1ut5b9z|說話者對日本血型信念的態度是什麼？\n\
1uu7gup|減稅提案在基層獲得許多支持，雖然多數經濟專家反對。\n\
1uutn4w|如果房間太冷，你可以調整冷氣讓自己舒服。\n\
1uvwanu|荷馬搬到英國，待了兩年後回到美國。\n\
1uwb90s|我們在幕後努力解決這些問題已有一段時間，現在需要你的幫助。\n\
1uxw1qn|對方也可能破壞另一方的房子作為回報。\n\
1uyj7m|大臣是法老的「得力助手」，地位相當於首相。\n\
1uyrnui|歡迎在這個論壇自由分享想法。\n\
1uzdb62|我們需要更了解牠們，並合作停止可能威脅牠們生存的活動。\n\
1uziu9s|身心健康指的是在身體條件範圍內達到最佳健康狀態。\n\
1uzqm6v|維基解密公開世界各國政府的祕密，許多國家擔心國安資訊可能外洩。\n\
1v0ci94|嘉莉・傑佛斯是建築師，工作是讓老建築看起來像新的。\n\
1v1asux|但臺灣健康教育的前景並非全然不樂觀。\n\
1v2axmp|我們的家庭醫生一再警告我辛辣食物可能刺激胃，所以我最好別碰。\n\
1v2o4rb|年輕人偏好條紋和圖案布料。\n\
1v30vl1|中國作家陸羽在公元 780 年寫道，茶有「千萬種」。\n\
1v3mrm3|我們決定為新公寓買些家電，包括冰箱、吸塵器和洗碗機。\n\
1v47q0z|雖然老闆起初不同意加薪，艾美最後談成了。\n\
1v4g2en|現實的所有障礙都能拋開，你能完成清醒時永遠辦不到的事。\n\
1v5vh3a|這做法後來傳到其他城鎮，成為常見習俗。\n\
1v6fn52|醫學實驗室用顯微鏡研究肉眼看不到的細菌或病菌。\n\
1v6s50n|然而，如果往西旅行，就體內時鐘而言我們會超前，問題可能因此產生。\n\
1v87lwx|動物是許多攝影師最喜歡的主題。\n\
1v8fy66|這團體由一位體育老師創立。\n\
1v9fr9d|他們一次又一次面臨意想不到的困難。\n\
1va5ym0|還有 Kopi Luwak（譯為「麝香貓咖啡」），是世界最貴的咖啡，每四分之一磅賣到五十美元。\n\
1vcfdpf|葛倫下個月從美國參議院退休，加入享有不只一次彩帶遊行的個人和球隊名單。\n\
1vcgr9v|即使在晚上散步，你也不必提心吊膽。\n\
1vdnteg|研究警告，如果不控制溫室氣體、氣溫持續上升，巴布亞的冰河只是「最先消失的」。\n\
1vedas4|拍動物園動物和拍寵物有什麼不同？\n\
1vedub8|士兵刀發放幾年後，「Schweizer Offizier Messer」，也就是瑞士軍官刀上市。\n\
1vf4o9o|沉默在某些方面和言語一樣能傳情達意。\n\
1vffum9|1848 年卡內基一家抵達匹茲堡，當時是該國的製鐵中心。\n\
1vfolgu|由於科學研究，我們更了解睡眠與夢的關係。\n\
1vgikjb|七月四日就代表啤酒，除夕則整晚奉行人人都得喝醉的主張。\n\
1vhrkec|捷克共和國首都布拉格是非常美麗的城市。\n\
1vk1f7t|今天，「法貝熱彩蛋」已成奢華的代名詞，這些蛋被視為珠寶工藝的傑作。\n\
1vkt8ud|這些細菌來自口腔，會隨時間累積在牙刷上。\n\
1voehcn|最糟的是，牠們的叮咬可能使牲畜和人致命。\n\
1vowe7e|生活在競爭激烈的社會，你絕對必須盡量用知識武裝自己。\n\
1vp28ip|史蒂夫對那地方的描述很生動，我幾乎能在腦中看見。\n\
1vpgqtf|但如果不好好照顧牙刷、常換新的，這笑容不會持久。\n\
1vqhd0e|由於新款廂型車的引擎有問題，汽車公司決定從市場上召回。\n\
1vqkyy6|領土糾紛可追溯到 1917 年，當時兩國正在交戰。\n\
1vr5msb|因此，和動物的身體部位不同，許多蔬果可以一再採收而不會死。\n\
1vrskq0|它們與商業廣告不同，政治廣告「推銷」的是候選人而非商品。\n\
1vtc80v|所以不管多忙，每天都試著挪出時間運動，例如帶狗散步十五分鐘。\n\
1vy0d83|根據文章，關於哈蒂的建築生涯，下列何者正確？\n\
1vy8m32|它們一次可捕數千條鮪魚。\n\
1vyjj44|根據文章，下列誰擅長玩憤怒鳥？\n\
1vzgbgj|他被判一級謀殺罪，1916 年被判絞刑。\n\
1vzu0wh|有一天納斯瑞丁向鄰居阿里借了一個大鍋子。\n\
1vzu600|有趣的是，區域內吼猴很少時，嚎叫的慣例會呈現不同模式。\n\
1w22ebn|其他則談到更普遍的主題，例如人與自然的原始關係。\n\
1w38zzw|鳳梨長久以來是夏威夷的象徵，卻不是當地原生植物。\n\
1w3mu6j|強納森取得醫生資格，但後來放棄行醫，全職寫作。\n\
1w3srlx|為什麼東方稱為「Orient」。\n\
1w4k24f|它已成為人們國內外新聞的主要來源。\n\
1w4qmss|或者，牠們可能像電線上的鳥一樣等距坐著或站著。\n\
1w5ohvt|我們的英文老師總是強調從上下文學新字的重要，而不是一個個單獨記。\n\
1w6cz8h|我們被保證註定從此幸福快樂。\n\
1w8tbja|例如，熱緊迫和其他與熱有關的健康問題，是高溫直接造成的。\n\
1w8y98h|然後我們可以放鬆喝一杯。\n\
1wbdncs|例如，姑婆嶼是北海地區最大的無人島，也是海菜的主要產地。\n\
1wbyw86|要結帳時，他告訴經理沒有錢，並建議經理叫人逮捕他。\n\
1wcx6fk|不同行業用不同顏色表示現場人員的角色。\n\
1wd9o3v|說話時音量劇烈變化能有效激發杏仁核。\n\
1wdcwsz|演講當晚，湯普森博士很高興看到會場坐滿。\n\
1wdhz91|但壓力太大常傷害身心。\n\
1wehr2z|麥克說「威脅只是嚇唬人的手段」是什麼意思？\n\
1wfd1av|他們喜歡控告非法從網路下載音樂的學生。\n\
1wfpw97|它用來邀請人們到河的另一邊旅行。\n\
1wiubdd|這項措施預計一年可省下約二十億美元。\n\
1wiyuu|它是無法表達自己感受。\n\
1wjdqks|學會一項技能，讓你仍能成功成名。\n\
1wke6j5|然而目前，在世界最高摩天大樓的競賽中，它的確切高度仍對潛在競爭者保密。\n\
1wl4omg|他們對未來控制體重的計畫感到樂觀。\n\
1wm7nco|艾美和媽媽只帶了幾個行李箱。\n\
1wqjqr8|根據這封信，莎莉和湯姆最可能是什麼關係？\n\
1wsiz5v|每隻都以嚎叫開始和結束一天，查看最近的競爭者在哪裡。\n\
1wsj99o|IOC 的業界成員希望藉由推動這些改變促進橄欖油貿易。\n\
1wtsq5p|尤絲拉最後定居德國，從此努力激勵別人追求夢想。\n\
1wu0dod|但這在不同時代和文化中都成立嗎？\n\
1wv9nh8|接著他叫來最喜歡的弟子，問：「你要怎麼感謝我給你的一切？」\n\
1wvmxno|強調瑞士軍刀的重要性。\n\
1wwby4e|瑪姬颱風為宜蘭縣帶來大量降雨，遠超過該地區這季節的平均雨量。\n\
1wxdwo2|貝科吉可能會出現更多長跑選手。\n\
1wyqa6k|這非常成功，使想戒菸的吸菸者增加了百分之四十四。\n\
1wyrl67|此外，有色彩音樂聯覺的人，往往從小就受過音樂訓練。\n\
1wzo7ed|他明白表示不喜歡靠人工光線、暗房效果甚至裁切來美化的影像。\n\
1x04ll6|神仙魚成群生活，每群有一條藍色雄魚和四條黃色雌魚。\n\
1x0c55x|但許多人享受恐怖的刺激，排隊看最新的恐怖片。\n\
1x0oxhm|不平的階梯使上樓比下樓容易。\n\
1x1t0iq|廚師把馬鈴薯切得比之前更薄，做給抱怨的客人。\n\
1x1xavc|摩根仙境位於便利的地點。\n\
1x2mrgt|寫作過程中意思可能被扭曲。\n\
1x2pnc8|由於全球經濟衰退，世界銀行對明年全球經濟成長的預測並不樂觀。\n\
1x2wae5|歐洲的新措施最終應能減少實驗動物數量，並改善科學研究的進行方式。\n\
1x3nhey|然而，如果海蛇真的喝海水，牠們的鹽腺無法處理進入體內的大量鹽分。\n\
1x4jhy|最重要的是，時間無情的壓力。\n\
1x51dhb|地方政府擔心土石流，在颱風侵襲山區前迅速把村民撤離家園。\n\
1x594ts|然後把爆米花倒進碗裡，用少量真正的奶油或橄欖油和天然鹽調味。\n\
1x74kw3|獵鷹是強而有力的鳥，可訓練來與人類合作打獵。\n\
1x7u6p1|2009 年，泰武國小古謠傳唱隊受邀到比利時、法國、德國和盧森堡演出。\n\
1x7vyif|然而，現在人們發明了巨大的漁網，在水下形成綿延數英里的「牆」。\n\
1x8bso2|關於小小免費圖書館的運作，下列何者正確？\n\
1x8ph2l|這項法案可望改變年輕女性對理想女性身材的看法。\n\
1x9eu65|她無法讀音樂學校，便從教會聚會開始歌唱生涯。\n\
1x9ouhb|但父母的責任是提供各種食物，讓孩子接觸健康的飲食習慣。\n\
1xbxgd2|西藏岩羊是喜馬拉雅山大型貓科動物的主要食物來源。\n\
1xc10ry|認知科學領域的研究人員稱這現象為「認知小故障」。\n\
1xc6kmr|如果把這些字母連起來壓在紙上，就會印出字。\n\
1xe84to|為什麼中東許多孩子沒有上學。\n\
1xfzpvp|在這種環境下，產品要從架上脫穎而出，不能只靠好看的平面設計。\n\
1xgreh1|人們什麼時候第一次體驗到呼拉圈的樂趣？\n\
1xhujlx|今天，螺旋樓梯有各種材質：鋼、木、混凝土，最近甚至有玻璃。\n\
1xic5ql|亞歷山大・弗萊明發現奇蹟抗生素青黴素，是機緣巧合。\n\
1xiwg8x|成年初期，他甚至傾向共產主義。\n\
1xj4s5q|然而，一項新發表的研究顯示，氣溫上升正對印尼巴布亞地區最後的熱帶冰河造成立即威脅。\n\
1xjdyag|日本國歌是研究歐洲影響的好個案。\n\
1xmd03b|以前教學只用黑板和幾本破舊課本。\n\
1xmgtta|幾乎每個人第一次見到她就立刻被吸引。\n\
1xrgr9h|法國催生了餐廳，但過程並不文明。\n\
1xrrj51|他經常安排驗血和 X 光，連小毛病也一再轉介她去看專科醫生。\n\
1xtw6nx|引水人是對特定港口或海港有專業知識的領航員。\n\
1xu0mu4|為了平衡，身體會藉由產生尿液排出水分。\n\
1xun7cg|牠們大多為其他魚清潔，啄掉魚身上的死組織。\n\
1xv438k|他們常拿共同經驗開玩笑，有時甚至對自己的不幸一笑置之。\n\
1xv9tr7|許多研究人員一直想知道出生順序是否影響智力。\n\
1xwxjg0|莎拉喜歡編故事逗朋友開心。\n\
1xxo4z|此外，電視和平面的酒類廣告呈現吸引年輕人的情境。\n\
1xy0xja|「我正要問自己同樣的問題，」我回答。\n\
1xzdbcs|卡蒂埃－布列松一生的攝影方式大致不變。\n\
1xzk1we|凱文當場大哭，因為老師在全班面前處罰他。\n\
1y07wg5|她告訴大家自己來自哪裡，以及學生在這種場合會分享的其他平常細節。\n\
1y0brvh|把獵鷹訓練成「天空獵犬」的技藝稱為馴鷹術。\n\
1y1d7o1|我們隊一定會贏這場棒球賽，因為所有球員都充滿幹勁。\n\
1y1fsew|人權是人天生就有權享有的基本權利，也就是與生俱來的權利。\n\
1y27806|我剛搭飛機到達，還有時差。\n\
1y2q3b5|「川崎號」在航程中什麼時候第一次遇到麻煩？\n\
1y3uir1|該報為發布假消息道歉，這消息誤導民眾相信衛生紙短缺，引發恐慌搶購。\n\
1y5bw0y|無論走到哪，都有數百年前流行的羅馬式、巴洛克和洛可可風格建築。\n\
1y61hmn|她用腹部接觸文字的形狀。\n\
1y6y1b|喬丹的表現激勵了隊友，他們終於擊敗對手贏得冠軍。\n\
1y70rwq|不過，住冰旅館的目的並不是舒適。\n\
1y7cplu|被沖到海裡的化學物質會停留在表層。\n\
1y7x9zl|用熱敷墊或泡熱水澡有時能幫助緩解下背痛。\n\
1y893b4|去加拿大前一週，我打電話給航空公司確認機位。\n\
1y9h6tr|賴瑞的問題是不知道自己的極限，他就是以為自己什麼都會做。\n\
1y9uyn9|這表示不會與目前用於糧食生產的水或土地增加競爭。\n\
1yarrc3|自 1999 年科羅拉多一所高中的悲劇後，霸凌與校園暴力的關聯越來越受關注。\n\
1yas0n8|但第四次被擊中後，蘇利文開始怕死，打雷時會採取預防措施。\n\
1yayz3l|因此，紅點象徵虔誠，不斷提醒信徒把神放在心中首位。\n\
1yaz4ay|許多人擔心基因改造生物對環境的影響。\n\
1yb1v3z|如今，他們對重力減少如何影響太空人的身體狀況更感興趣。\n\
1yb8xc|如果你收到比特幣付款，許多服務商可以換成你當地的貨幣。\n\
1ybkt7i|擦雨的功能是後來才想到並加上的。\n\
1ycr4vq|我衷心希望你很快會再回來。\n\
1ycs7oo|政府正推出新政策滿足人民的住房需求。\n\
1yd5is2|另一方面，雙向再生指的是把動物切開後會變成各自功能完整的動物。\n\
1yf4lsl|雖然所有書鎮都有很多書店，但相似處也僅止於此。\n\
1yhl76i|然而，在 100% Fish 的指導下，冰島人現在幾乎使用鱈魚的百分之九十五。\n\
1yhr01w|牠們偶爾更換築巢地點。\n\
1yhuc0t|他是 HSUS 的執行副總裁。\n\
1yiuzwt|年輕馬賽男子用長矛刺動物，對大象是威脅；坎巴男子主要是農民，對大象沒有危險。\n\
1yjuq6q|領航鯨是會習慣人類的哺乳動物。\n\
1ykocdn|和愛斯基摩人的住所相比，圓錐帳篷遠不密閉，冷風從門邊和獸皮縫隙灌入。\n\
1yksi5j|起初他對鳥很溫柔，但漸漸失去耐性。\n\
1ylcpft|魔術師被視為怪人，只准在馬戲團表演。\n\
1ylkf2|然而，棒球隊六個月裡幾乎每天都比賽。\n\
1ylsk2x|他們擔心使用簡訊語言養成的「隨便」習慣，會使學生越來越不懂正確拼字、文法和標點。\n\
1ylwy2e|但談論氣味的困難並非普遍存在。\n\
1ymfyf8|這些是切得很厚的馬鈴薯，炸到外層金黃酥脆。\n\
1ynme4q|莫蘭被朗福德描述的奇幻景象迷住，渴望親眼看看這片奇特的土地。\n\
1yp1ax2|許多大學提供大量獎學金，作為吸引優秀學生入學的誘因。\n\
1yphpy6|每個臺灣學生都應該知道「M.I.T.」代表什麼。\n\
1ypsa5i|這款遊戲靈感主要來自無翅鳥造型的草圖，2009 年 12 月首次在蘋果行動系統推出。\n\
1yr4gui|沙烏地阿拉伯人口增加導致淡水短缺。\n\
1yrvfq0|一些瘧原蟲逃出生態系。\n\
1yrvjcr|不丹國王吉格梅・辛格・旺楚克於 1972 年登基，治理現存唯一的民主君主國。\n\
1yt8t6n|他擅長畫畫，很快就因為小說、樂譜、雜誌和童書畫插圖而成名。\n\
1ytpyio|傑佛瑞一向愛吵架，所以他跟同事起爭執並不意外。\n\
1yu6gpx|朗斯多夫希望藉由了解動物行為的複雜性，我們能更珍惜並保護地球上生命的多樣性。\n\
1yudk0j|在演化過程中，人類展現出適應環境的非凡能力。\n\
1yvmxnw|河水氾濫退去後，有些魚（主要是鯉魚）被困在湖裡。\n\
1yx1e9p|這起車禍是怎麼發生的？\n\
1z0pmb3|故事中的女人生下長得一模一樣的孩子。\n\
1z0qsam|他向年輕珠寶匠彼得・卡爾・法貝熱訂做，對方美麗的作品早先吸引了瑪麗亞的目光。\n\
1zhtxf|它來自人直接接觸感染病毒的鳥。\n\
209hta|她責任感強，對所有工作都很努力。\n\
20omkr|這段期間，許多人返鄉與親人相聚，包括在世和已故的。\n\
217p1s|樓梯夠暗，讓防守者能躲避攻擊者。\n\
22zga1|牠們在離放生處約六十英里的一群五十隻鯨魚中被發現。\n\
24ngme|「這是新舊交會的地方：多元、獨特，總是充滿驚喜。」\n\
25lifk|它大概起源於中國附近。\n\
277kah|男子回答說他很抱歉，但人們常抱怨別人的腿老是擋路。\n\
27aq6k|他晚上可能夢到獨自在操場面對一頭獅子。\n\
28b7jt|加快生產過程的數位裝置。\n\
28pgb0|視覺文化正席捲全世界，而代價是文字。\n\
28t6xj|在橫跨古埃及歷史的金字塔和墳墓中，發現許多描繪洋蔥的畫。\n\
28w2cl|今年到目前為止雨水充足，所以今年夏天淡水供應應該很充裕。\n\
29eev5|關於農民在保存作物多樣性上的角色，下列何者正確？\n\
2a14jm|因為認為河水向下流，所以「上」就是南方。\n\
2a6rew|第二到四段中，關於圖騰柱的資訊是如何安排的？\n\
2al8s|角鬥士為羅馬的權貴和大眾的娛樂而戰。\n\
2e7ma8|然而，經營困難的航空公司抱怨，所有國內班機都實施會讓它們破產。\n\
2h0vkg|他們在運動的日子往往較少站立或走動。\n\
2h7u1e|山姆老愛吹噓，我所有朋友都警告我別把他的話當真。\n\
2ha3wv|牠們順著媽媽的毛髮紋路找到路。\n\
2hdsc8|建立橋梁建造的範本。\n\
2hjz0c|同意互用對方的車，也能省下租車費。\n\
2hk142|教練脫下自己的 Nike 鞋遞給他。\n\
2hzcyo|為了降低白手起家的風險，許多人改買加盟權。\n\
2ij7xm|他從籃子裡拿得越多，籃子裡似乎越多。\n\
2jeg8w|既然你還沒決定作文題目，現在談怎麼寫結論還太早。\n\
2jqfvl|當時的評論者指出它笨拙又不時髦。\n\
2k8512|長捲髮自古以來一直受歡迎。\n\
2lrp6q|用機器載具協助研究馬里亞納海溝的汙染。\n\
2m1j8l|那年冬天的流感破壞力超乎想像，數百萬人感染，數千人死亡。\n\
2nvbwm|根據文章，大型貓科動物的起源為何是熱門議題？\n\
2ofmub|這些官員和貴族與法老、大臣和州長一同治理國家。\n\
2q7zd3|隨著歲月流逝，我許多童年回憶已經模糊，再也想不清楚當時發生了什麼。\n\
2rrd4x|尼娜的校外參觀是最棒的動手學習。\n\
2ryw17|說明壓力是心理問題。\n\
2tmt5z|狗在地震前吠叫；牛坐在地上預告下雨。\n\
2v9yxd|將軍英年早逝，讓亞歷山大身無分文。\n\
2xbpim|為了保護樹枝不折斷，樹木會保持「羞避間隙」，大到足以避免碰到鄰樹。\n\
2xff2i|在山頂，四座展館和一座遊客中心構成十一棟建築群的核心。\n\
2y8t8j|1498 年，葡萄牙探險家達伽馬首次經由非洲最南端航海到印度。\n\
2z2kec|根據文章，萊特為什麼對在紐約建古根漢博物館不熱衷？\n\
2z6yev|人們在三英里外就能聽到牠們嚎叫。\n\
2za0a9|雖然親密常被侷限於性關係，但我們可以和許多人不涉及性地親密。\n\
30oue9|大多數角鬥士是色雷斯人、高盧人和非洲人。\n\
31g9pv|海蛇會是最後受全球暖化影響的生物。\n\
31w6wn|當時中國是世界主要的茶葉供應國。\n\
31w7j3|包裝和儲存也影響橄欖油的品質。\n\
32dxij|菜單的功能是告訴顧客餐廳提供的菜色種類和價格。\n\
32gm8q|亞當看了自然史的電視節目後，決定去南達科他州尋找恐龍化石。\n\
32juy5|人類也被賦予特別的本領來保護自己。\n\
339tod|Li-Fi 用 LED 燈當作資料傳輸的網路裝置，比 Wi-Fi 有幾項優點。\n\
344mss|政府敦促他們拋下傳統。\n\
34wh6v|所以如果睡不著，試試睡前喝點溫牛奶。\n\
35ewv6|科學發展對科幻小說的影響和作用。\n\
35jk4w|但那個想法引來許多動物權團體強烈抗議。\n\
360oct|這樣，這些祕密購物者可以幫助企業取得競爭優勢。\n\
38jhja|卡辛斯基和炸彈客都偏好用數十個罕見字，例如「chimerical」和「anomic」。\n\
38pv21|《柬埔寨日報》發起全球活動，要在柬埔寨根除瘧疾。\n\
39dyut|因為王先生老是改變主意，很難預測他接下來會做什麼。\n\
39nt6a|味道沒那麼糟，但我驚訝地發現它比肉的版本多四十大卡！\n\
39pmex|大多數人屬於這幾類之一。\n\
3a1qpb|學生變得勇敢，準備好自己出海航行。\n\
3a7lys|「你以為她得到世界最好的照顧，但過一陣子你開始想：目的是什麼？」\n\
3adeb5|因此，任何想愛人和被愛的人都會想建立長久的關係。\n\
3b5lyv|小狗迷路又害怕，在街上遊蕩找主人。\n\
3c4ww8|說明馬賽戰士如何在野外獵鹿。\n\
3g5y1l|因此搖籃曲對母親有療癒作用。\n\
3gq4ov|從網路下載音樂在高中生和大學生中很常見。\n\
3h0o8h|此外，樓梯設計成順時針向上旋轉。\n\
3hgedo|大多數恐怖片迷容易有攻擊行為。\n\
3ix6cm|關於太陽能生產的研究。\n\
3j4bhv|然而，這些濃豔的色彩不只是為了吸引目光。\n\
3j5owk|在斯洛伐克，博士畢業五年後要找到終身職比在西班牙更難。\n\
3km6v1|首先，必須仔細挑選適合雕刻的冰。\n\
3lm908|但根據史匹格醫師，這是一種高度專注的狀態。\n\
3mj69x|除非國會禁止，否則該機構將首次只在週一到週五送信。\n\
3nbp6w|感覺像永恆，彷彿愛會永遠持續。\n\
3nmeib|當這種發酵的殘渣被發現可食又美味，全國各地的人便開始在家製作，天天食用。\n\
3o3t63|黛博拉接下來五年膝蓋又傷了三次，限制了她的上場時間。\n\
3p3n5b|通常二十出頭的人是資訊較靈通的消費者。\n\
3rsyoj|戴奧辛隨氣流飄散，落在草上，再被牛和雞當飼料吃下。\n\
3sk8xp|奈特在他的紅綠燈爆炸中受傷。\n\
3stg0n|進入建築物時，記得看看後面，幫後面的人扶住門。\n\
3talg4|整個六、七〇年代，幾個以主廚為主的節目把這類型重新定義為名廚展示歐洲高級料理。\n\
3tb33a|群眾募資專案利潤的最大部分歸音樂人。\n\
3tkqzq|張先生畢業後非常努力，打贏了好幾場官司。\n\
3tkvyv|因此，正努力減少觀光業對環境的影響。\n\
3ucgqm|當然，合金樂團也會回來，今年帶來日本經典默片《瘋狂的一頁》。\n\
3w3d3g|到那晚結束，已有三十八名足球迷死亡、437 人受傷。\n\
3wnlse|自從電視新聞報導了幾起虐童案，大眾更加意識到家暴問題。\n\
3xz95t|一般來說，換屋者最大的抱怨和整潔標準不同有關。\n\
3yknsh|或者，你對新科技感到緊張，是科技恐懼者？\n\
3ywxi0|在有些國家，只有男性必須服兵役，女性不必。\n\
3zqyh1|目前，種子庫保存超過八十六萬份樣本，來自世界幾乎每個國家。\n\
40efro|因此，許多人認為壞天氣會降低生產力和效率。\n\
40gaeh|有時，明亮的光芒向上散開成扇形。\n\
41x5i4|然而，因為很難讓牠們坐好「聽令表演」，有些專業攝影師拒絕拍寵物。\n\
42ms7o|傑克和幾個朋友 1984 年成立「傑克磁碟醫生服務」公司。\n\
43sp9f|向學校推薦青少年服務計畫。\n\
449gus|有錢貴族逃到鄉下，留下技術高超的主廚和酒窖裡的好酒。\n\
44mssn|在某些森林裡抬頭，會看到樹枝最外緣之間的空隙形成網狀裂縫。\n\
478ass|去散步時，強尼必須邁大步才能跟上爸爸。\n\
47ntke|Li-Fi 能讓人更容易取得當地資訊，有助於觀光。\n\
484ydq|你對每天下午的小睡有點罪惡感嗎？\n\
4926wd|此外，行李要少帶：該國唯一的航空公司不丹皇家航空只有兩架飛機，存放空間都有限。\n\
496ejc|這加速了疾病在某些城市的傳播。\n\
49bo1|為了更清楚地觀察外面的世界。\n\
49helr|植物疾病也能透過從葉子上跳開的小水滴傳播，就像植物打噴嚏。\n\
49jlyr|多氯聯苯曾用於許多工業用途，但因與癌症有關，1970 年代在美國被禁。\n\
49qcgx|為了安全拆除建築，爆破人員必須事先仔細規劃。\n\
4audcx|第一本同樣以英文印刷的書是關於特洛伊的歷史。\n\
4cfjk4|不知不覺中，問題潛入、怨恨累積、溝通中斷。\n\
4d30ni|我好奇約翰怎麼得到這麼大筆錢。\n\
4dhz18|雖然智慧財產權應受法律保護，粉絲可能不這麼想。\n\
4e4hdw|約翰下班後應多跟朋友和家人互動，而不是待在房間玩電腦遊戲。\n\
4ecid4|精通英文讓我們擁有獲取知識和資訊的重要工具。\n\
4ejrq6|但過去二十年公共電視的成長很驚人。\n\
4eums1|海水和雨水混合時，牠們就能喝。\n\
4eusat|問題是海水淡化需要很多能源。\n\
4f9ld0|許多在意體重的人也誤以為改變身材就能解決一切。\n\
4hzq3g|摩里森大學畢業後開始當老師，1958 年結婚。\n\
4igmc5|然而最後這些蓋子會掉落，風雨開始侵蝕圓錐，直到它也倒塌。\n\
4iswom|這種練習讓學生能在安全的環境中從錯誤學習，這是光靠教科書做不到的。\n\
4jllb9|被閃電擊中是罕見的事。\n\
4jpunf|到目前為止只有較小的茶葉品牌獲得認證，但意識正在提升。\n\
4jvbko|照片中嬰兒的笑容震驚大眾，在網路上廣泛流傳。\n\
4kcqal|漲潮時停船的策略，退潮時未必管用。\n\
4kk4yc|我環島旅行的原始預算是新臺幣五千元，但最後花費可能會多出一半。\n\
4kskob|這種爆破最容易執行，通常也是最安全的做法。\n\
4ld8sm|知道叫錯別人名字是你愛他們每個人的證據，不是很棒嗎？\n\
4lo7mi|之後它們被彩色玻璃珠取代，能做更細緻的珠飾和色彩圖案。\n\
4nqv2u|孩子幾乎一拿到鞋子，就可能已經穿不下了。\n\
4p8ssm|不論動物園對動物是否有益，它們肯定賺錢。\n\
4q3pno|專家說，創意就定義而言就是違反傳統、打破規則。\n\
4q54dm|不管尼古拉送出多少禮物，總還有更多可送。\n\
4rfxqj|高速行進時，與大氣的摩擦會使它發熱燃燒。\n\
4s65p0|一場又一場，她只能坐在場邊看別人打她熱愛的比賽。\n\
4suxah|如果海豚只用幾聲吱叫就能表明身分、呼叫朋友，很容易想像牠們還在說些什麼。\n\
4v0k2r|約翰上臺演講前，深呼吸讓自己平靜下來。\n\
4vekqs|光纖電纜也很脆弱，所以外面包了好幾層管子和鋼鐵防止損壞。\n\
4z1q27|下列何者最能描述卡蒂埃－布列松的家庭背景？\n\
4za3u5|三天內寫完功課對我來說幾乎不可能。\n\
4zks2c|隨著時間過去，研究人員逐漸了解受傷時運動的重要。\n\
51llb|軍隊沒有預算購買。\n\
51nmvo|種子庫能應付氣候變遷的挑戰。\n\
54n73|例如，員工做同樣的工作，期限比以前短得多。\n\
55cn22|這城市約有一萬兩千家咖啡館，大小、氣派和重要性各不相同。\n\
564bfq|政府應該禁止大型車。\n\
56kewr|分解過程中會產生二氧化碳。\n\
56oraj|梅：我們剛剛在談出去看表演，但恐怕得改天了。\n\
56pr6c|科學家也擔心如何讓獅身人面像不再崩裂。\n\
58b5q2|敘利亞戰爭從 2011 年持續至今。\n\
59br2v|所以在世界許多地方，海豚和漁民互相競爭鮪魚。\n\
59epwh|約翰・亞當斯、湯瑪斯・傑佛遜和詹姆斯・麥迪遜硬幣今年稍晚推出。\n\
59l1h9|齊克・伊曼紐說「媽媽在麥片裡放了什麼？」時，心裡想的是什麼？\n\
5a4iak|沒錯，就是麝香貓的糞便，也就是麝香貓的排泄物。\n\
5ayxct|如今，連在樹林裡散步都能變成「極限」運動。\n\
5b3xdn|我們能從馬丁・希格斯文章結尾的話推論出什麼？\n\
5bonhw|民間故事是代代口耳相傳的故事。\n\
5d5asv|比姆宣布市府不會懲罰「人蠅」。\n\
5dp3ye|新的連鎖店不再是傳統簡陋的膠囊風格，改以室內設計吸引世界各地習慣上網的旅客。\n\
5eqrlh|大多數人會以為，除了彗星和星星，外面幾乎沒有別的東西。\n\
5f4g8n|地方報紙的文章和學校科學報告也是。\n\
5fp93f|你可以從我眉毛上的記號認出我。\n\
5g6ndq|看袋鼠活動的最佳時間是傍晚和清晨。\n\
5im0td|一般可用肉眼判斷蛋的品質。\n\
5k51w5|我們忘了帶開罐器！\n\
5k6re9|今天魔術師努力找新方法展現熟練技巧。\n\
5kb7lo|我寫《伊曼紐兄弟》，是因為我開始為孩子記下一些故事。\n\
5kgasz|它確保恐怖分子會走到登機門登機。\n\
5lx42s|她從土耳其登上一艘載二十人的小船，駛入愛琴海深水區。\n\
5m4ngc|現今有超過 420 條海底電纜在運作，全長超過七十萬英里。\n\
5n6muy|FBI 主要靠語言專家解決刑案。\n\
5nf5zg|多年努力後，卡里姆不僅實現夢想，也把一片荒地變成美麗的森林。\n\
5o46u3|他們抓到的年輕俘虜原來是個調皮的男孩。\n\
5o597p|瑪莉不滿意作文初稿，修改了好幾次才交給老師。\n\
5odxtg|它得益於先前建造類似規模水壩的經驗。\n\
5oe9nh|要讓大眾支持把基因改造應用於疾病控制需要時間。\n\
5ogsp5|他們進度落後，必須申請額外人力才能及時完成專案。\n\
5p88md|每個人都有發生意外的風險，也沒有人能保證不得慢性病。\n\
5q1fvj|在藝廊的網站上。\n\
5q53gr|第二到四段討論了天貝的哪些面向？\n\
5qtmqq|既然電腦連上網了，我就能瀏覽電子報、收發電子郵件和下載軟體。\n\
5rvwg2|以下六家店是那裡一些專賣店的例子。\n\
5sikxv|1761 年，富蘭克林住在英國時，聽到有人演奏玻璃杯音樂。\n\
5t70y7|行李比對會延誤班機，讓人不想搭飛機。\n\
5ttt9w|雖然缺乏科學證據，這種信念在書籍、雜誌和電視節目中很常見。\n\
5u1k9c|然而，生意不如他預期的好。\n\
5uedyf|運動員每天花很多時間，在教練或體育指導員的指導下練習技巧、增進團隊合作。\n\
5vwr9y|這些海洋生物死後，充滿 POP 的屍體沉到海底，被深海生物吃掉。\n\
5vyryb|有些雨傘可以摺起來，方便攜帶。\n\
5wrvhv|手環也讓他們能參加電子活動。\n\
5xn7sc|它們都是珠寶匠彼得・法貝熱的真品。\n\
5y01dt|然而，克里斯琴森的兒子戈特弗雷德看出樂高積木成為創意遊戲系統的巨大潛力。\n\
5yfciu|莫蘭七歲時隨家人來到美國，定居費城。\n\
5yucaw|國內班機的行李比對只在七分之一的班次造成七分鐘延誤。\n\
641iqw|柔道讓波波爾・米森加身心堅強，給他逃離教練虐待的勇氣。\n\
64ubft|研究人員在肯亞發現，大象對馬賽人和坎巴人男性穿的衣服反應不同。\n\
656uhg|儘管如此，許多動物權運動者認為圈養動物的代價大於好處。\n\
65tkpb|有趣的是，軍官刀從未配發給服役的人。\n\
670wma|對報紙上讀到的內容，我們必須非常小心，因為報導不一定真實準確。\n\
677mxb|它們在 1995 年被列為世界遺產。\n\
6815ig|1915 年 10 月 27 日，沙克爾頓命令船員棄船，在一英里半外的冰上紮營。\n\
68yq1l|有些人仍誤以為跟同性戀者握手會感染愛滋病。\n\
69entl|蛹最後發育成成蟲，一生為亞馬遜蟻工作。\n\
6b7ct5|他的密碼破解扭轉了二戰局勢，幫助拯救兩百萬條生命。\n\
6bkeuh|巴奈特主張，行李比對遠比電子偵測系統更能嚇阻炸彈客。\n\
6deffq|親眼看到動物，更容易認識牠們。\n\
6e9nbg|也就是說每分鐘失去六十四英畝雨林。」\n\
6ebgoc|在某些情況下，它其實可能對人際關係有負面影響。\n\
6ek63h|根據政府規定，員工若因重病無法工作，有權請長期病假。\n\
6exdi9|第二件重要的事是，永遠別因上次的勝利而自滿。\n\
6i5i2y|光是 1990 年，服務貿易成長就高達百分之十九。\n\
6i6wsi|老師應常鼓勵學生向圖書館借書。\n\
6j3is7|他們被派往各種服務業，包括商店、餐廳和銀行，任何服務顧客的地方都可能。\n\
6k0r2s|這些措施也確保所有標示和廣告符合規定。\n\
6kt62z|講述瑞士軍刀設計者的故事。\n\
6kw7ww|這些人通常靠機智和旺盛精力戰勝敵人。\n\
6l3gjm|對哈蒂青少年生活的生動回憶。\n\
6nchi|在羅伯特・瑞福之後，威廉・巴卡雷尼科夫上臺，談人與科技合作的必要。\n\
6ng8uf|讓猴子誤以為周圍空間很大。\n\
6np01g|治療不一定會有有害的副作用。\n\
6nr4ul|犯罪通常由高學歷的人所為。\n\
6ob4k3|古希臘人和羅馬人也對魔術著迷。\n\
6otr9s|我哥哥可能瞄一眼我的郵件，笑一笑，然後刪掉。\n\
6sa7if|他們把甲蟲依大小分類，發現八個物種中有五種在過去一世紀變小了。\n\
6sqsrs|大多數人對幾秒鐘的眼神接觸感到自在。\n\
6sua5d|瑪麗亞不想把大衛面試失敗的壞消息告訴他。\n\
6t7c9t|即便如此，我們仍相信下次會不一樣。\n\
6txvq2|每年平均有一千個新牌子加入收藏。\n\
6vyql6|他說的話換來一陣尷尬的沉默。\n\
6vzkit|沒有人能理解那些歌的語言和意思。\n\
6wwddg|我們必須教她關心別人。\n\
6x9umo|蘿拉在門口，把手環塞給艾美。\n\
6xyj7h|我們只聽到鉛筆在紙上的沙沙聲、鴿子聲，還有用紙飛機傳遞的辦公室信件。\n\
6z2xqa|歡迎訪客自行參觀中心，或參加導覽。\n\
6zl4uo|他發明了一種莫札特和貝多芬都為它作曲的樂器：玻璃琴。\n\
6zmuck|到國外後展現運動天分。\n\
71bsad|一般情況下，我應該會提出異議。\n\
71iztf|為了維持體內這麼多水分，白開水被認為是最好的選擇，因為不含糖和熱量。\n\
71nij3|下列何者最能說明作者對海水淡化未來的態度？\n\
72aeei|音樂容易在我們腦中揮之不去。\n\
73fjpa|在這方面，各文化有時差異很大。\n\
73x1by|阻斷瘧疾從蚊子傳給人類。\n\
74ow2c|亞歷山大告訴司機目的地後，就埋首閱讀丹・布朗精彩的驚悚小說《達文西密碼》。\n\
74pkjm|但那個在會議上出醜的年輕人不在名單上。\n\
74telf|比爾因故意對母親說謊受到嚴厲處罰。\n\
75jteh|好的政府官員必須抗拒金錢誘惑，做出正確決定。\n\
76bzia|那偏遠村莊的人靠打獵和原始農業餬口。\n\
7712y|這舞蹈伴隨著表達情感或訴說古老故事的吟唱。\n\
778gm9|它指的是在柏油路或既定路徑上跑步的運動，與田徑或越野跑不同。\n\
79dn7e|運動員在有組織、有裁判的體育賽事中競爭，娛樂觀眾。\n\
79o9rs|所有狗都值得有最好的外表和狀態。\n\
7ad1sc|然而，隨著城市人口成長，舊的排水系統不堪負荷。\n\
7bdtnq|第三天，他終於想出好主意。\n\
7bpbk2|這對夫妻焦急地找失蹤的孩子時，孩子們其實正在附近樹林裡玩得開心。\n\
7dlapq|別人說話時打斷是不禮貌的。\n\
7exxsi|但她決定去請另一位醫生提供第二意見。\n\
7fa41g|夜間使用時，號誌加裝了紅綠瓦斯燈。\n\
7fyib9|彰化煙火工廠的火災引發一連串強烈爆炸，造成四人死亡。\n\
7jbl22|雄吼猴用響亮的聲音爭奪食物、配偶或地盤。\n\
7jwgp|他們發現的反而是一件裡面有博物館的藝術品。\n\
7jwz5n|身為地球村的一員，我們不該把自己侷限在這座小島。\n\
7kql8p|現在它已侵擾全國超過二億七千五百萬公頃。\n\
7lwztm|關於天然資源耗竭的研究。\n\
7nh208|1860 年代，住在日本的英國軍樂隊長約翰・威廉・芬頓注意到日本沒有國歌。\n\
7oy3ox|男性多用髒話，女性多用「super」「lovely」等形容詞和「Goodness me!」等感嘆詞。\n\
7pa8ei|警察給我們看酒駕事故的照片，強調在路上保持清醒的重要。\n\
7pkrjm|鮑爾先生接著和自己的家庭醫生談，醫生建議他找新的專科醫生負責太太的治療。\n\
7q4vj3|它是月球某些神祕力量的產物。\n\
7q7yyc|俄國政府在該國飲酒普及上扮演重要角色。\n\
7s7scb|工作人員隨時提供迅速的服務。\n\
7sfaaz|佩特利博士提到下列何者是臺灣地震時建築倒塌的一個因素？\n\
7t4y6f|亞歷山大道歉說：「我沒想到輕輕一拍會把你嚇成這樣。」\n\
7tunlb|首先，你需要知道小睡的理想長度。\n\
7u14cd|雖然不能為霸凌辯護，歷史上許多最壞的人確實曾是霸凌者和受害者。\n\
7upi62|他強而有力的黃石影像激發了國會議員的想像。\n\
7vo5ng|左腦處理規則、資訊清單和短期記憶。\n\
7vt4nl|換句話說，吃顏色鮮豔的蔬果讓我們更健康也更聰明。\n\
7w61sx|這些問題也許是研究人員研究新市場時會遇到的最大難題。\n\
7xhh91|人們有時開船撞上珊瑚礁，或把錨丟在上面，折斷大塊珊瑚。\n\
7xlq2r|例如，據說希特勒小時候曾遭霸凌。\n\
7y41jq|嬰兒對搖籃曲的音樂和歌詞都會有反應。\n\
7yas50|樹冠羞避造成的樹頂間隙，可能讓樹接觸更多光線，促進光合作用。\n\
7za0vb|水上運動是最受歡迎的觀光活動，遠勝其他。\n\
7zn3v6|根據文章，哪個群體是貶低幽默常見的目標？\n\
807gjw|我和先生沒養過寵物，起初不願意，後來還是讓步了。\n\
80r15u|這些硬幣按每位總統任職順序推出。\n\
832aqh|父母通常知道哪些電影對孩子有益。\n\
832x9h|這些新芽由「母」樹的根系供給養分，慢慢生長。\n\
83op0f|咖啡專家願意花大錢買高品質咖啡豆。\n\
83y3zo|工業革命期間，製造廢料加入汙水，更需要有效率的汙水處理。\n\
840qnq|咖啡豆雖沒被破壞，但在動物體內發生轉變。\n\
845r3f|1900 年前幾年，出現不少迴紋針設計。\n\
86uj1w|這麼多選擇明確顯示，在許多消費者心中，數位相機已從小玩意變成必備品。\n\
89545a|以果斷自豪的人常盡力事先考慮所有因素。\n\
8btj5t|有特殊需求的學生不喜歡傳統的畢業舞會。\n\
8d4tjz|第二波於 1918 年 9 月隨著運送機器和補給品的軍用船抵達港市波士頓。\n\
8dddyi|催生這項創新程序的冰島計畫，努力為海洋產業帶來根本改變。\n\
8ekrkr|華人父母通常很保護孩子。\n\
8fh2ze|他了解自己在團隊中的位置；他知道自己是社會的一員，行為必須得體。\n\
8gbvdw|把鹽混入水中不像從海水去除鹽分那麼容易。\n\
8gpzl|像 Heather、Rosemary、Iris 這類花草植物名就屬於這一類。\n\
8gv87y|由於血庫存量降到嚴重不足，許多醫院呼籲民眾捐血。\n\
8jz6ik|那是口誤。\n\
8kkbac|例如，如果博物館沒有展出埃及木乃伊，埃及文化就不會這麼出名。\n\
8lcbiu|她的建築專案主要是都市地區的博物館。\n\
8ldxbc|市府沒有懲罰威利格，反而把他當作挑戰不可能並成功的英雄。\n\
8mkn6w|沒有人能完全確定未來會如何發展。\n\
8n4qye|多數商人對產品的商業成功比教育價值更感興趣。\n\
8o2o9l|經過十一年施工，道路最後一段於 1932 年完工。\n\
8o4djw|人們練太極主要是為了它對健康的好處。\n\
8q0gqj|他們希望這方面的研究有一天能讓人類再生成為可能。\n\
8qa2an|他們的喜劇演員事業很成功。\n\
8qnhvj|誠實的人信守承諾。\n\
8qs29i|改變成更好的自己永遠不嫌晚。\n\
8ryvjb|但他不理他們，繼續整地、在那裡種樹。\n\
8spp9k|關於卡蒂埃－布列松的攝影方式，下列何者正確？\n\
8t512a|為了說服男孩回家，比爾和山姆只好告訴他，爸爸要帶他去獵熊。\n\
8tflu0|我們多數同學贊成去墾丁國家公園旅行。\n\
8uaehy|有些警察向他要簽名。\n\
8va4wa|這種涼鞋後來重新設計，常以符合加州海灘文化的鮮豔色彩出現。\n\
8wblho|即使沒設定，鬧鐘也會響。\n\
8wu3n7|他嘗試不同方向，最後決定當博物學家。\n\
8xw4dz|「現在許多時候，反而是孩子教父母唱歌，把模糊的記憶拼湊回來。」\n\
90v264|那是因為總統在世時不能出現在硬幣上。\n\
91zue1|然而，這種概括說法也有例外。\n\
925dss|關於冰雕過程，下列敘述何者正確？\n\
92d7z1|根據一些研究，與女性相比，男性多常打斷別人？\n\
92g4xg|她在紐約創立第一座當代藝術中心。\n\
93f2c0|一群追風暴老手提倡採用強調安全、禮貌和客觀的道德守則。\n\
93z3hk|然而，對不一定有宗教信仰但喜愛大自然的人，與美麗事物有關的名字常受青睞。\n\
94lwr2|第三段的「taken their toll on kitchen tables」是什麼意思？\n\
965d5n|研究人員不確定為什麼有些歌較容易在腦中揮之不去，但每個人都有自己的洗腦歌。\n\
9754zw|牠負責保護和照顧雌性。\n\
97fd31|為了防止疾病傳播，我們應採取勤洗手的預防措施。\n\
98cama|他的母親拼命為他求情，保住他的性命。\n\
98krwr|鈞特・葛拉斯是 1999 年諾貝爾文學獎得主。\n\
991bbm|許多動物會群居、集體移動，以取得食物並躲避掠食者。\n\
99j0pn|我們焦急地等待學校年度英語話劇比賽的結果。\n\
9ahwqj|感冒由病毒而非細菌引起，所以吃藥完全沒用。\n\
9bg14z|烏龍茶的製作與紅茶相似。\n\
9bxj72|他打開門時，被眼前的景象嚇了一跳。\n\
9cvd3n|法國大革命的原因很複雜，歷史學家仍廣泛爭論。\n\
9f5pod|水彩是十九世紀最受歡迎的風景畫形式。\n\
9f9nbr|他看見聖尼古拉從籃子裡拿出禮物，送給一群開心的孩子。\n\
9fa0yf|有些人認為這是醫學突破，有些人則認為不道德、應該禁止。\n\
9h28mk|它讓孩子能隨著腳長大調整鞋子的尺寸。\n\
9i34wy|但傑・麥卡羅用什麼取代毛皮？\n\
9ijtqq|偵測到威脅時，我們腎上腺素上升，身體準備對危險反應。\n\
9j30rx|帕運一直與奧運同年舉辦。\n\
9j7jj6|這社區的人往往認同自己所屬的群體，常把團體利益放在個人利益之前。\n\
9jgtvy|畢竟，他們不能在醫院裡治癌症，卻在外面助長癌症。\n\
9jlu4c|她無法接受任何批評，總是找藉口為自己辯解。\n\
9k07he|黛安娜口才極佳，在全國演講比賽為學校贏得好幾面獎牌。\n\
9k360j|它們 1960 年首次在羅馬舉辦。\n\
9k616u|許多民間故事原本有些事實依據，源自真人生活。\n\
9kpa1u|史特勞德在萊文沃思監獄時（1912–1942），因在監獄院子發現一隻受傷的麻雀，對鳥類產生濃厚興趣。\n\
9l8tmv|博物館行為研究顯示，一般訪客平均花約四秒看一件物品。\n\
9m2atd|我大概會寫我的人際關係和一些我一直在想的事。\n\
9mpdnt|書中有許多蠢事和傻事，有很多可以取笑的地方。\n\
9nashc|報告檢視戰爭狀態已成常態的九個國家。\n\
9nl0pm|這對情侶一發現彼此不再相愛就分手了。\n\
9nxhr0|大多數情況下，這些很難和原作區分。\n\
9qax75|西尼羅病毒和它滋生的條件。\n\
9qeb9n|與舞伴共舞之前，我們需要能獨自跳舞。\n\
9s8zi5|熱帶疾病的嚴重程度，也取決於政府是否有能力和意願保護人民免於感染。\n\
9tgu1j|即使你不吃素，也很可能聽過植物肉。\n\
9tzn2n|巴黎成為新餐廳的中心，在某種程度上至今仍是。\n\
9u0kr1|新來的人有很重的愛爾蘭口音，他一定來自愛爾蘭。\n\
9u2n8o|根據最近一項調查，網路已取代書籍，成為臺灣小學生主要的資訊來源。\n\
9u9bc7|史密斯先生不容許上課講話，他說那會干擾別人。\n\
9u9e2l|自來水公司定期檢查管線並監測供水，確保飲用水安全。\n\
9xex36|所以 1849 年西部發現黃金時，他加入成千上萬人湧向加州。\n\
9ygwmk|因為我不完全了解你的提案，所以沒有立場評論。\n\
9z7ktu|此外，市府也打算向他求償二十五萬美元。\n\
a0o3su|壓力與六大死因有關：心臟病、癌症、肺病、意外、肝病和自殺。\n\
a2mc0q|乍看之下不怎麼起眼。\n\
a2rcse|行銷人員把青年文化視為嘻哈文化的一部分。\n\
a49hu1|主張仙人掌葉片的好處。\n\
a4whf8|不久之後，世界各地的少女開始把內衣穿在外面。\n\
a8dta2|一組由小時候學過第二語言的人組成。\n\
a9bait|下列何者最能描述作者對醫學檢驗的態度？\n\
aa7vk8|我無法想像沒有她幫忙要怎麼經營辦公室。\n\
aaoa5c|當地軍官大山巖從平安時代的詩中選出歌詞，芬頓譜曲。\n\
abphel|而這樣的爭論可能持續多年。\n\
acznh5|二戰期間，他記錄印度人民的日常生活。\n\
advn03|這臺新電腦顯然比舊的好，因為有許多新功能。\n\
ae7sta|首先，美式足球節奏更快、更激烈，球迷也享受觀看時的情感投入。\n\
aertfb|波波爾在那裡接觸到柔道，從中獲得身心的力量。\n\
ag6avu|馬里亞納海溝離任何工業來源都很多英里。\n\
aj068u|需要許多檢驗才能確診。\n\
akaxfk|當時買的積木仍和現在的相容，這大概就是這玩具從沒過氣的原因。\n\
alcyi8|你想讓它固定多久，它就會固定多久。\n\
alqi7v|機師拒飛後，那架飛機後來怎麼了？\n\
am3j80|它包含運用手、腳、腿、手臂和頭的各種技巧。\n\
amabqb|傑森在車禍中重傷，雙腿幾乎不能動，立刻被送往醫院。\n\
ao6qep|這種一致性證明聯覺是真實的。\n\
ap9w9h|她在短時間內就精通中文和日文。\n\
apv2gb|同時，十二歲的維薩姆・雷德也會忙著當志工。\n\
ar8x3j|媽媽很少叫爸爸替她去傳統市場買東西。\n\
atalkh|理論上，今天多數監護權之爭依誰較適合當孩子的家長決定。\n\
au0p9u|常吃漢堡薯條的人較容易生病。\n\
aubd9g|然而，仍需要動物實驗來填補醫學知識的巨大缺口。\n\
awwhku|西部牧場主人持續聲稱每年有數千頭牛被狼殺死。\n\
ax4ia2|這種飲食需求導致持續的奮戰，要讓鹿遠離迎面衝來、毫不留情的數噸列車。\n\
axk9un|他搬到美國，因為在祖國受到歧視。\n\
axobd|日本正面對一個剛開始席捲全世界的問題：人口老化加上勞動力萎縮。\n\
ay0gm7|紅綠燈的 LED 燈泡可以提供駕駛天氣和路況資訊。\n\
aym5er|然而，因為不同人說謊時表現不同，測謊絕不完美。\n\
azr3y1|他想讓他們以為他只想錄那些。\n\
b09e46|過去，腳踏車主要作為交通工具。\n\
b0m27n|土地太乾了，一天得澆好幾次水。\n\
b1mkll|自古以來，人們一直對地球之外有什麼著迷。\n\
b2684q|它是現代數學發展最快、最有用的部分之一。\n\
b325qa|卡蜜兒和其他每年當志工數千小時的孩子，能填補一些缺口。\n\
b3agde|十九世紀與歐洲人貿易前，使用黏土、貝殼和象牙等天然材料。\n\
b3vuyz|根據研究，多達 8.9% 的美國人算是強迫性購物者。\n\
b40aas|多年來，科學家努力複製這項壯舉。\n\
b47fcy|定期檢查維修讓設施保持良好狀態。\n\
b4ipfv|建造地面站協助妥善存放太空垃圾。\n\
b5jrec|訓練師的名字印在蓋住鳥頭的頭罩上。\n\
b6h090|大約中午時，索皮走近一家高級餐廳。\n\
b6pk1e|不同種族和教育背景的美國人，生活水準可能不同。\n\
b70ws3|例如，許多學校提供社區服務活動讓學生參加。\n\
b7k230|這對難以和便宜德國進口貨競爭的瑞士製刀者是救命繩。\n\
b8lcyk|氣泡提供絕佳緩衝來減少撞擊，非常適合包裝和運送易碎品。\n\
bb47r7|印度人為什麼開始在額頭上點紅點？\n\
bbruef|用來驅動重型機器的蒸汽機問世，為社會帶來革命性的改變。\n\
bcnkkb|牠們展現由獨特溝通系統主導的行為。\n\
bd7u5j|2020 年，冰島電廠工人佩圖爾・奧德松被六萬伏特電流擊中。\n\
bfakka|它被嚴苛的工作條件擊敗。\n\
bfdkwx|不丹與印度、西藏和中國接壤，面積約一萬八千平方英里，人口約七十五萬。\n\
bfp0gs|接著他停在亞當・約書亞的辦公室，剛好沒鎖，便開心地走開。\n\
bg17ti|不過既然再過幾週就是聖誕節，這裡有個禮物點子。\n\
bj5nog|對這位鋼琴比賽的新科冠軍來說，音樂是他一生的熱情，他全心投入其中。\n\
bk4ozr|畢竟，你可不能把獅子叫醒！\n\
bkefn3|這項測驗的主要目的是了解你在高中學了多少。\n\
blrpbi|綠茶的祕密力量在於富含強效抗氧化物。\n\
bmepu1|哥白尼的理論挑戰上帝創造天地的長久信念，可能推翻天主教世界的核心價值。\n\
bmmugv|這對年輕情侶決定延後婚禮，直到所有細節都處理妥當。\n\
bncdu2|卡內基常說「死時富有的人死得可恥」，之後便專心把財富捐出去。\n\
bnvtxr|世界最大的高棉雕塑收藏位於吳哥，柬埔寨昔日的皇都。\n\
bpamdf|古代雅典以早期發展民主制度聞名，常被稱為民主的搖籃。\n\
brm45t|這個電視節目會拓展年輕觀眾對變動世界的了解。\n\
bs35q1|橄欖油直接曝曬陽光會很快變質，所以應避光存放在攝氏 16–18 度。\n\
btif8j|如果找不到暗的房間，考慮戴眼罩睡覺。\n\
btutsl|我們幻想達到期待已久的目標時會是什麼感覺。\n\
buitcb|車架和輪子以木頭製成，操控裝置已像現代的把手。\n\
bwfntn|然而在安全現為首要考量的美國，當局選擇忽視行李比對。\n\
bxgizf|母親害怕失去孩子尤其合理，因為嬰幼兒時期很脆弱。\n\
bxpr7g|穿越雷雨核心是追風暴的必要部分。\n\
bybdle|沒有國際貿易，各國就只能使用境內生產的商品和服務。\n\
byvp9|現代動物園有保育瀕危物種和娛樂遊客的作用。\n\
bzh2o0|下個會計年度的新稅制提案遭反對黨領袖嚴厲批評。\n\
c09ern|即使大獲成功，他們仍持續前進。\n\
c0iq6g|當地人用一種旅客覺得陌生的奇特語言打招呼。\n\
c1voyr|舉例說明為什麼學校無法供孩子學習使用。\n\
c2lamr|然而整個高中期間，她交不到好朋友，也找不到友伴。\n\
c309gi|之後，牠們就永遠離開家。\n\
c5898s|所以搞笑似乎不一定代表社交技巧好或幸福。\n\
c7yrq3|所以想跟上潮流的媽媽，通常會請教專家，也就是她們的女兒。\n\
cag2na|沒有紀錄顯示蕭是否寄了那些票。\n\
cb27iu|為了增進臺灣消費者的福祉，委員會提倡公平交易以及商品和服務的合理定價。\n\
cb2ryn|許多人押注肯亞和其他地方的數位教育會蓬勃發展。\n\
cbq9jh|他們發現，降低斑馬魚的 GABA 能引發視網膜再生，高濃度則抑制再生過程。\n\
cceowt|「我只是想省點錢，一直以為那威脅只是嚇唬人的手段。」\n\
ccw0a6|得到另一家公司更好的工作後，經理毫不猶豫地辭職。\n\
ccx96j|金在大太陽下慢跑了一下午，累壞了，幾乎沒力氣了。\n\
cdk34c|好的讀者常能利用上下文弄懂新字的意思。\n\
cdthew|英國大概是歐洲第一個普通人用雨傘擋雨的國家。\n\
cf0w0a|有些研究甚至顯示，人在某種程度上可能都有聯覺。\n\
cgayc6|只用白開水補充流失的水分，表示身體水太多、鹽不夠。\n\
chdegz|這國家一直受火車撞上鹿的問題困擾。\n\
chta9j|它讓粉絲能在經濟上支持喜歡的音樂人。\n\
cj9plf|這套獨特的系統可用於課堂，也可用於遠距學習。\n\
cjgy0|珍：噢，換作是我，一週後就叫她離開。\n\
ckkjat|多年來，她的設計登滿建築期刊，卻被認為不切實際或太激進。\n\
cl1a63|發現新疫苗是對抗禽流感的重要突破。\n\
cl9b5n|鐵路經理奈特在 1860 年代專門為英國日益擴大的鐵路網設計號誌系統。\n\
claqxv|對他們來說，近期不會有太多改變。\n\
clsp9r|除了祈求選舉結果好，他們也希望對當地文化和習俗表示尊重。\n\
cmdh45|這樣你就能順利用身體活動當工具，讓自己每天感覺更好。\n\
cmdqn3|史蒂夫下週會辭職。\n\
cn5eyd|小型車對乘客比大型車安全。\n\
cnskvf|牙刷直立存放，讓它自然風乾。\n\
co1kk3|牠們在寶貴農地築巢，在地下覓食昆蟲時入侵作物。\n\
coiwcv|根據調查，百分之五的學童表示沒有讀任何課外讀物。\n\
cox6i7|它不限於單一國家。\n\
cpfpcf|除了這兩個因素，你也應該有其他重要資訊。\n\
cpmf62|它是第一輛兩輪前後排成一線的車。\n\
crau0k|他休閒時間也大多花在當地善心人士開放給工作男孩的小圖書館。\n\
csatme|彼得現在靠每天新臺幣一百元的預算過活。\n\
cta048|無疑地，他的聆聽能力有助於他的寫作能力。\n\
cvf7g3|PCB 和 PBDE 經過很長時間後會變得較不有害。\n\
cwfboc|這表示小睡可能大幅延緩與年齡有關的腦部萎縮，進而降低罹患失智症的可能。\n\
cwi0bs|儘管如此，沒有哪個文化像古埃及人那麼推崇洋蔥。\n\
cwlias|政府盡力保存部落民族的文化，唯恐它們很快就會消失。\n\
cx3rwg|這些指標能為公司的行銷策略提供重要資訊。\n\
cx747o|為了健康，該讓規律運動成為生活的一部分了。\n\
cxyuov|去年洋基隊最佳投手王建民，十幾歲時就展現出棒球方面的極大潛力。\n\
d0ct3o|停頓越長，熱脈衝越強，造成越劇烈的疼痛。\n\
d2nzl0|為了彌補，成癮者會再去購物。\n\
d45e2t|但會演奏樂器能帶給你更多快樂。\n\
d46v8g|搶銀行的陰謀被密報給警方，所有參與者都被逮捕。\n\
d4dvz8|臺北動物園的熊貓寶寶圓仔因出生時受輕傷，與媽媽分開。\n\
d4lasc|你必須拒絕要求，同時又留住顧客。\n\
d706dt|這問題促使美國太空總署開發第一個太空馬桶，也就是改良的尿布。\n\
d71zf3|波爾也最自豪小小免費圖書館凝聚社區的方式。\n\
d7hcl8|他 1830 年移民美國以逃避政治歧視。\n\
d830es|未來計畫包括多國合作，停止在太空亂丟垃圾並清理已有的垃圾。\n\
d87fgy|根據文章，作者在手術前可能給醫生什麼建議？\n\
d8pgv3|他涉入綁架名叫普林斯和帕莉絲的兩個孩子。\n\
dcq59l|第一步是查看建築藍圖，了解建築如何組成。\n\
dcstp8|出於某種原因，惠特妮說了完全不同的話。\n\
ddcyqz|照明技術在現代社會的應用。\n\
dezg5n|儘管社會有種族歧視的氛圍，她幸福的家庭生活使她在學校表現優異。\n\
dfe4v2|比特幣使用者的身分總是對大眾公開。\n\
dgwp10|不久，傍晚喝茶配三明治的小餐，成為英國生活方式的一部分。\n\
djcpn1|此外，接觸到噴霧的蟲可能對殺蟲劑有抗藥性。\n\
djs198|想去不丹的遊客應提早規劃行程。\n\
dkjoy8|那是青少年炫耀豪華轎車的場合。\n\
dlkue5|它也致力培育更能應對氣候變遷和人口成長等新挑戰的品種。\n\
dlm6vs|哥白尼閒暇時研究恆星和行星，用數學知識探索夜空的奧祕。\n\
dlqqwm|費茲傑羅在 FBI 工作時，力促刊登炸彈客的信，也就是罪犯長篇的哲學宣言。\n\
dn7e5f|貨幣市場的供需決定匯率。\n\
doyt97|在許多情況下，初次參加的業餘跑者也能和跑步社團成員、甚至現任世界冠軍同場參賽。\n\
dphcrn|大多數德國博士畢業後立刻有固定工作。\n\
dphrvz|羅伯特・瑞福畢業於馬里蘭州一所大學。\n\
dpqhkw|選機器人當畢業典禮講者引起不少爭議。\n\
dqzdgs|有趣的是，他們兩人最後買了同一款牛仔褲。\n\
dr4v04|結果許多鹽溶在水裡，毀了阿米爾的鹽，卻減輕了驢子的負擔。\n\
drxds9|有天晚上，她剪掉他的頭髮，奪走他的力量。\n\
dssvlf|城堡大到曾經就是巴姆城本身。\n\
duooyn|以北為上的偏好起於歐洲大探險時代。\n\
dushot|他們對復胖感到生氣。\n\
dx0auy|林小姐精通中英文，被指派為來訪的美國代表團口譯。\n\
dxnex6|參與對捐贈者不花一毛錢，卻能對別人帶來很大改變。\n\
dzuqnx|在圖紙上，杜拜塔看起來有點像即將射入雲霄的巨大太空梭。\n\
e1eq2l|視加盟品牌而定，加盟總部可能提供訓練和財務規劃支援。\n\
e1hhjf|幸好他們都沒受傷，但船嚴重損壞，只好放棄旅程。\n\
e1tkhi|相較之下，後生的孩子較可能放鬆又善於社交，因為父母也比較放鬆。\n\
e1znsf|這本書的內容非常專業，外行人很難看懂。\n\
e2y7q8|如果你一直許下空洞的承諾，又從不努力兌現，很少人會信任你。\n\
e4haei|成功的關鍵因素之一是先有明確的目標，再盡力達成。\n\
e5zofn|接著，Dognition 帶你做像丟接球或捉迷藏一樣好玩的測驗。\n\
e6rr97|王教授以對經濟學領域的貢獻聞名。\n\
e77evi|雨後，草地上帶著水珠，在陽光下閃閃發亮。\n\
e84y1|全國各地的男性從軍報國時，所到之處都帶著病毒。\n\
e87wpn|對孩子來說，讀書比看電影更有益。\n\
e8ksic|入侵紅火蟻會造成許多問題。\n\
e8qhq6|他因拒飛並拋下乘客而遭解雇。\n\
e961gv|建造地面站監控較大的太空垃圾，防止撞上運作中的衛星或太空梭。\n\
ea4in6|持久性有毒化學物質造成的深海汙染。\n\
eax2y8|邱吉爾為什麼不要首演之夜的票？\n\
ecaqmk|關於這些硬幣有一些有趣的事。\n\
ees2zr|根據文章，機長拒飛後發生什麼事？\n\
egfqr8|人類和大自然如何適應氣候變遷，將決定它對人類健康的影響有多嚴重。\n\
ehxakd|由於這起悲慘的事故，公路交通中斷超過兩小時。\n\
ejndqj|男孩和女孩應該用不同方式教育。\n\
ekg2o4|使用任何溫度計前，再確認它涵蓋你活動或實驗所需的溫度範圍。\n\
em5kfu|下列何者不是無人駕駛車可能的好處？\n\
emz0f7|彼得突然過世對珍是很大的打擊，她花了很久才走出悲傷。\n\
eomsu5|寬闊的海灘和美麗的海底景色是澎湖群島的主要景點。\n\
eor9ql|在這些地方，控制當地鑽石貿易的組織恐嚇甚至殺害平民。\n\
ep7c33|別只是坐著被動地等好機會來找你。\n\
epzjdf|是什麼使葛拉斯年輕時感到困惑和不安？\n\
eqqqz3|這種印刷法把每個字母用單獨的金屬塊製成。\n\
er21fj|相反地，較小的甲蟲沒受影響，甚至略微變大。\n\
ercxo7|這名高中生幫助老人逃離火場，展現了極大的勇氣。\n\
es8x2|今天好好笑一笑，心情會更好。\n\
euv2sa|這些人沒受過特技訓練，所以常在實際拍攝時第一次嘗試。\n\
eve9wm|關於杜拜塔，下列何者正確？\n\
evoqq9|患有傳染病的人應避免去公共場所，以免疾病擴散。\n\
ew6fzz|任何想跟寵物金魚攀談的金魚愛好者都要失望了。\n\
ewtkux|做法是把報紙泡水兩小時，再撕成小塊。\n\
ewvrvq|她用前男友的照片畫了一幅畫，勞倫斯很高興能跟他說再見。\n\
ey2qrd|經理口頭答應把公寓租給我。\n\
ez1nq0|救援幾乎近在眼前，但冰和壞天氣阻礙他們返回。\n\
ezlqvq|例如，女孩天生聽覺比男孩敏銳，而且差異隨年紀增加。\n\
f1dwy4|這座巨大的雕像守護著名的埃及金字塔四千年，常被視為埃及的國家象徵。\n\
f1kk|曼谷市雖已都市化，仍富有傳統泰國文化。\n\
f1kk2w|索皮通常在監獄過寒冬，那裡溫暖又有免費餐點。\n\
f20lft|獵鷹相對容易訓練來打獵。\n\
f28fm6|他正要割斷牠的喉嚨時，小豬突然尖叫：「住手！」\n\
f2mb5f|關於神仙魚另一個有趣的事實是，牠們在魚的世界有份職業。\n\
f3k6d5|基因工程看來有望減少瘧疾，雖然可能有未知的後果。\n\
f4lqwb|雖然各自的觀眾人數每季都不同，某些爭論卻始終一樣。\n\
f52eu5|表露內心想法對長久的關係很重要。\n\
f70hia|接下來五個月，船員在漂向北方的浮冰上紮營，靠企鵝、海豹和海藻維生。\n\
f7mjpm|直到最近，馬賽男孩取得戰士身分的唯一方法，是獨自用長矛殺死一頭獅子。\n\
f8f7s6|她沒有任何保險，因病破產。\n\
f8ibya|說這些方言的人通常彼此溝通沒什麼困難。\n\
f8tkz4|雙方可以事先簽協議。\n\
fa6x6x|為學校籌辦體育活動是一種社區服務。\n\
faf0n0|經過激烈的辯論和討論，政府終於被說服考慮另一個同樣有效的方法：讓鴿子節育。\n\
fafmuj|以下是從眾多大學中選出理想學校的一些訣竅。\n\
farp2u|如果在漏水的水龍頭下放個容器，你會對二十四小時蒐集到的水量感到驚訝。\n\
fatb4e|全世界超過三千萬人愛上這些角色、故事和音樂。\n\
fax7if|珍妮因兒子去世非常悲傷。\n\
fe6huu|有時小袋鼠不太想踏進這個大世界。\n\
fes8l4|如果要退貨，你需要商店收據作為購買證明。\n\
ffwssq|現在，隨著自駕車出現，研究人員開始提出不再需要紅綠燈。\n\
ffy3w0|除了肺癌，吸菸的另一個後果是皺紋，也就是提早老化的跡象。\n\
fgaq2g|家中大人照顧祖父時，杜利陪伴花生。\n\
fgpdkr|但時差問題的嚴重程度也取決於我們旅行的方向。\n\
fij778|對她來說，沒有什麼能彌補失去孩子的痛。\n\
fiu2j1|彼得向尼爾森抱怨空箱子的事。\n\
fiz44v|另一項研究調查父母或朋友抽菸、自己不抽菸的青少年運動員。\n\
fjkg0i|NFW 十多年前開發這計畫，處理許多女孩進入青春期時的自尊問題。\n\
fjl68a|在賴比瑞亞等叛軍控制地區開採的鑽石，被走私到鄰國，當作非衝突鑽石出口。\n\
fjwiqd|這項調查在臺灣各地 26 所小學隨機抽選 4,200 名學生，了解他們的閱讀習慣。\n\
fkm6k6|他們擔心這會延誤班機，讓短程旅客改搭火車或開車。\n\
flll05|旅行是我們探索不同文化、拓展視野的好方法。\n\
flwdfw|奈洛比十四歲學生葛蕾絲・萬布依從沒碰過平板電腦。\n\
fmr2zm|挪威人被禁止佩戴任何國家團結的象徵，例如有國王姓名縮寫的鈕扣。\n\
fmz3x5|有些松露商看到松露蠅在樹底盤旋，就自己挖寶。\n\
fn3p97|根據文章，爆破人員準備拆除建築時需要做什麼？\n\
fobv43|這和飛機飛行用的空氣動力學原理相同。\n\
fodbew|提高法國的識字率。\n\
foguzs|他也以娛樂建造金字塔的奴隸聞名。\n\
fox6x7|指出語言使用與環境之間的關聯。\n\
foz5uy|在今天的城市，許多老建築需要修繕。\n\
fp6m71|當時一份法國文件總結說許多人在彈吉他。\n\
fqh5ff|拒絕調整的訊息需要你最好的溝通技巧，因為這對收信人是壞消息。\n\
frhlfv|例如，日本一群研究人員研究學生看恐怖片時的表情反應。\n\
frobre|為什麼有些人找松露時偏好用狗而不是豬？\n\
frznzo|雖然傑克已搬出父母家，經濟上仍依賴他們。\n\
fs0x7w|第五週結束時，男孩們又回來敲老人的門，等著領獎賞。\n\
fsdgk5|日本和臺灣高二學生回報那麼常感到壓力的不到一半。\n\
fvd7sp|密蘇里州研究人員設計實驗來找出答案。\n\
fvew7k|第一顆法貝熱彩蛋少了什麼？\n\
fvnoyp|其實，沒那麼簡單。\n\
fw9tb8|在他從鋼鐵事業賺到財富之後。\n\
fwjkig|越來越多公司允許辦公室員工穿便服上班。\n\
fwsegu|本月暢銷書《學會放輕鬆、活得更久》有幾個好建議。\n\
fx8wey|爆米花是少數幾乎總能讓看電影更有趣的點心。\n\
fxfc7|自己創業可能相當有挑戰且花費高。\n\
fz5ct3|作者對別人不再需要的物品有什麼看法？\n\
fzptjy|儘管有經濟和環境障礙，隨著人類耗盡其他來源的淡水，海水淡化越來越有吸引力。\n\
g1ahnq|它靠負壓抽出特定種類的粒子。\n\
g1g4kt|現在科學家為這種鮮綠植物想出新用途：生產再生能源。\n\
g3dn1b|新體育場地點便利，靠近捷運站，走路就能到一家熱門購物中心。\n\
g3pis4|雖然「快樂小狗」是相當新的服務，我們卻有二十多年繁殖和照顧狗的經驗。\n\
g6cfht|在這故事中，孩子是由外太空無法解釋的力量產生的。\n\
g6rwm3|整天健行沒喝水後，學生們坐在溪邊解渴。\n\
g7uxpx|他們寫信給鮪魚公司和超市，要求想辦法放過海豚。\n\
g7wxtf|有證據顯示古代世界各地都用洋蔥做菜和入藥。\n\
g8wssx|這項研究的研究人員與十名二十四到四十六歲的志願者合作。\n\
ga1uc3|他把綁架看成一次美好的露營。\n\
gaw5yw|貝琪上週打網球時扭傷了腳踝。\n\
gd7blw|他們也查看氣候紀錄，判斷降雨趨勢和溫度以外的因素。\n\
gdj2gy|汽車雨刷是瑪莉・安德森在 1903 年去紐約市旅行時發明的。\n\
gezhbu|上週二我帶三歲和五歲的兩個姪女開車進城。\n\
gf6pqm|通常由社會地位較高的人先碰觸對方。\n\
ggqf55|你可能會主張，運動如果不痛，就沒有效果。\n\
ghiln4|我們必須盡快把水排掉。\n\
gitf50|它常需要更大的努力調適，因為我們趕不上新的作息。\n\
gj3o5l|狗一聽到主人呼喚就搖尾巴，乖乖跟著她走出房間。\n\
gjily1|因此，牠們夜間蒐集的資訊很可能對牠們更有用。\n\
gkk1nc|觀眾看著悲劇性的歷史事件在眼前展開，屏息靜坐在戲院裡。\n\
gkm7r9|根據文章，是什麼引發黑斑神仙魚的性別改變？\n\
gkr3hx|「如果你談的是怎麼避免得流感，他們就會聽得很入迷！」\n\
gl6vf7|茶園快速擴張毀了大象的食物來源。\n\
glj7d8|她只要感冒就得住院三週。\n\
gmnmzp|它受到的歡迎，從那時一直持續到現在。\n\
gmro7p|「它讓人們開始交談，和鄰居相處更自在，」他說。\n\
gnnaaw|估計每年有超過三千三百萬英畝亞馬遜雨林消失。\n\
gnp7nk|它需要混合一種以上的油。\n\
gop1h0|官方統計顯示，美國每年只有一百一十萬隻動物用於研究。\n\
grqr4y|最近新聞裡有個女子開旅行車時心臟病發身亡。\n\
gtn5fs|免費送報紙不足以吸引讀者。\n\
gvk7mr|慢慢說話比快快說話更常是說謊的跡象。\n\
gvu0of|一位感激的客戶是作家，在書的開頭向傑克寫了「謝謝」。\n\
gvzf7|法國政府打算以針對年輕讀者和父母的廣告活動推廣這計畫。\n\
gwz94q|毒物的化學物質會殺死珊瑚礁或使其變弱，因此對疾病的抵抗力較低。\n\
gzdw8w|呼吸著貝科吉稀薄的空氣，很容易把注意力放在這地方的特殊條件。\n\
h0sgqd|瑪莉坐在座位上，迅速把她的裝置畫在素描本裡。\n\
h2eaf1|反墮胎人士對未出生嬰兒的超音波照片感到高興。\n\
h2h0d0|這名士兵因拒絕服從指揮官的命令受審。\n\
h3cpy2|累積的努力改變了高爾夫球的製造方式。\n\
h6i9d7|讓寵物不看鏡頭。\n\
h6vvqf|過去一世紀有八種甲蟲變小了。\n\
h7x8p0|他努力成功，把這武術變成巴西的國民運動。\n\
h81nht|這表示你應該和你認識並信任、或有信譽的人和組織做生意。\n\
h9utp3|抓奴隸的行動從亞馬遜蟻戰士在自己巢外集結開始。\n\
hba54t|有一天，她把為寫作小組寫的故事重新拿出來，決定寫成小說。\n\
hbpop4|它提供線上測驗，讓你了解吠叫背後的大腦。\n\
hc0ui6|然而，瓦勒的迴紋針和現在使用的不同。\n\
hcwqy5|像以前的人一樣使用可重複使用的物品，有助於減少戴奧辛汙染。\n\
hej3u2|有些人曾救起溺水或困在失火建築的人。\n\
heuzgp|當然，孩子必須從樂趣開始，否則他們對詩的興趣就會消失。\n\
hgr17b|bindi 的位置是固定的：額頭中央、靠近眉毛。\n\
hi3kx|殺人犯幾乎從不請求受害者原諒。\n\
hjvwoa|在所有文化和整個歷史中，頭髮都有特殊意義。\n\
hk9ful|他們擠滿貝科吉小學的教室，艾謝圖在那裡當體育老師。\n\
hkl45t|今天世界上有超過五十種袋鼠。\n\
hkt584|這些暖身運動是為了幫助人們放鬆肌肉、預防受傷。\n\
hlxyt8|傑克：真希望我是百萬富翁。\n\
hm2vaa|最初用電子郵件聯絡，之後通常用電話溝通。\n\
hmpwd2|神仙魚在海中的工作是什麼？\n\
hnqqnv|最後，我覺得該處理掉那隻動物了。\n\
hnt9es|他不喜歡被批評愚蠢。\n\
ho1hx|他父親一直希望他拿博士當教授，嘲諷地回應：「這是什麼胡說八道？！」\n\
hp2nxy|這問題沒有簡單的解決辦法，更別說各方都能同意的辦法。\n\
hqjok8|傑克獲得使用總統辦公室的難得特權，讓其他人很嫉妒。\n\
hrarbz|在我看來，管理階層下這道命令超出了合法權限。\n\
hrnzj4|盂蘭盆節雖非國定假日，卻肯定是一年中最傳統的活動之一。\n\
hsj427|然而，當時沒有專業人員能表演驚人的特技。\n\
hu9j24|呼拉圈也曾在殖民前的美洲文化中流傳。\n\
huu20v|著名觀光景點奇妙村以多樣和獨特為特色。\n\
hv2e55|1987 年 12 月，美國政府一份報告指出，不吸菸的人吸入他人的菸煙，可能有得肺癌的風險。\n\
hvhhgd|這項發現令人擔憂的不只這些汙染程度。\n\
hvy92t|在 Dognition 上評估狗智力的程序。\n\
hwwoct|這外國人講得太快，沒人聽得懂他在說什麼。\n\
hy8ibv|中國的長城原本是為了加強北方邊界、防禦外族入侵而建。\n\
hyzjl1|珍考試幾乎滿分，讓老師大吃一驚；她上學期這門課差點不及格。\n\
hzflfg|首先，你不必把孩子趕出廚房。\n\
hzgy12|美國總統可以在如何裝飾白宮和接待大眾上展現個人風格。\n\
i1l91g|這些海洋哺乳動物是去年十二月鱈魚角鯨魚擱淺的幸運倖存者。\n\
i2tklm|其他人則堅持它本身就是一種語言。\n\
i39ckj|有人說「喜樂的心如良藥」，而有感染力的笑聲常會傳染。\n\
i4jwih|紅色很受歡迎，女性通常選格紋、條紋或有圖案的布。\n\
i4vz1p|《學會放輕鬆、活得更久》是一本受歡迎的書。\n\
i6432q|身體要約一天才能適應每小時的時差。\n\
i65tm|如果人們繼續汙染河川，最終沒有魚能存活。\n\
i68qje|在哪一段可以找到行李比對的定義？\n\
i71ft0|如果證實，這會是自然界罕見的溝通程度。\n\
i7a6bq|受到這樣成功的跡象激勵，貝科吉周圍村莊的數千名孩子搬進鎮裡。\n\
i8jctm|接著不知怎地，聖尼古拉變成披著長黑披巾的老婦人！\n\
i9xkun|寓意是穩紮穩打才能獲勝。\n\
ic53wb|因此，為了讓人更容易使用高樓，便發明了電梯。\n\
icmsx6|她的叛逆與家人造成一連串衝突，導致她二十三歲時精神崩潰。\n\
idrwz1|梵天召開眾神會議，幫他決定把神性藏在哪裡。\n\
ie1723|因此橡膠取代稻草，成為夾腳拖的主要材料。\n\
iembs2|就連年紀最小的孩子也能學會看出表面以外的含意。\n\
iezill|蘇珊錄取的大學以重視科技研究聞名。\n\
iflhee|此外，另有五名陽光航空機師也因擔心飛機安全拒絕飛行。\n\
ifp24y|哪份工作除了固定薪水外福利最好？\n\
ifs45m|達拉斯郡做了什麼來對抗西尼羅病毒？\n\
ihjoe6|哪些文化的故事說男女說話方式不同？\n\
ihxho8|現在強烈建議採用動物實驗的替代方案，例如人體組織或電腦模型。\n\
ii5zuf|尤絲拉・馬爾迪尼是在飽受戰亂的敘利亞長大的游泳選手。\n\
ii970o|這件作品因獨特的哲學表現方式吸引許多媒體關注。\n\
iiytzb|史蒂芬社交能力極佳，所有同事都認為他很會溝通。\n\
ij9i7t|那項成就促成一年後舉辦首屆斯巴達松。\n\
ijbklh|為達成目標精心設計的計畫。\n\
ilw6l1|這名政府官員舉了一些驚人的例子，強調交通問題的嚴重性。\n\
img6ia|他接下來十七年都在那裡，但不准養寵物。\n\
imk5lm|但現在，簽名是一門大生意。\n\
imrin8|學校和父母也促進青少年服務的增加。\n\
in3n8k|十五歲時，他立志一生致力於從生物學解釋知識。\n\
ins36i|雨傘不是新發明。\n\
ip1ayq|圖書館員負責書籍的借還。\n\
iq6gpy|根據印度教信仰，紅色會為夫妻帶來好運。\n\
iqek55|包括孩子在內，每個人都買得起車。\n\
iqptnm|他負責整場演出，操作主要布偶、唱歌和旁白。\n\
iqwore|整體而言，上一場比賽凸顯許多道德教訓。\n\
ir8663|林老師充分肯定美玲的學業能力，大力推薦她進這所大學。\n\
irtbxb|首先，我們的社會讓喝酒成為每次慶祝的一部分。\n\
is71g4|依據第二項目標，鼓勵並建立更多國際交流。\n\
iu0w7d|新的電玩 Wii 提供我們創新的運動方式。\n\
iu3ep7|首先，這些字很多可能在你的母語裡已有類似的形式。\n\
iujsqs|但在現實世界，它可能有害。\n\
ivne7v|觀眾平均年齡在五十到六十歲之間。\n\
ivqs1q|已證實均衡攝取蔬果是健康的關鍵要素。\n\
izpn9d|人們使用語言時往往堅持某些習慣模式。\n\
j0lsp3|第一段的片語「cling to」是什麼意思？\n\
j18hqr|我衝向幾名路人，問他們有沒有看到兩個小女孩，但沒有結果。\n\
j1cvqs|英國探險家發現，印第安王子在北美東岸也撐傘。\n\
j1elcd|如果此舉是想尋求天主教會的認可，那毫無用處。\n\
j1s458|當時紐約電車司機試過各種方法解決這問題。\n\
j2vwqj|此外，員工每月繳的保費將上升，退休後領的給付卻減少。\n\
j2ynrv|橋在重型卡車的重壓下倒塌。\n\
j3mwim|艾美確認金手環牢牢戴在手腕上。\n\
j3tsi7|它在墨西哥每年變成二十萬噸廢棄物。\n\
j6bxyo|在食物有限的開發中國家，營養不良已造成數百萬人死亡。\n\
j6cxs5|行李比對在十一家航空公司測試後，證明無效又讓乘客不便。\n\
j7g11n|日常生活事件有時在夢中以象徵方式出現。\n\
j7gkir|如果能擴大規模，刺梨可能是墨西哥未來能源的關鍵。\n\
j8t0z5|為了降低戴奧辛汙染的風險，我們最好多吃蔬菜少吃肉。\n\
j9bo0l|那些大學生在孤兒院當志工，無償協助孩子課業。\n\
j9ood9|第三段的「they」最可能指誰？\n\
jbu7bm|它可能蓋成太空梭的形狀。\n\
jct7ab|根據氣象報告，今天預計會有小雨或毛毛雨。\n\
jdqyl1|作者為什麼在晚上中途離開房間？\n\
jep7po|老師容忍教室裡的噪音，繼續講課，好像什麼都沒聽到。\n\
jh16zn|這時群中最大的雌魚開始改變外貌。\n\
ji0sqq|令人驚訝的是，受訪者只有百分之五十一知道一般感冒無法治癒。\n\
jjgdko|白天關燈省電。\n\
jjmvva|人打噴嚏時，飛沫會傳播疾病。\n\
jkd66m|當時人們認為地球靜止，位於宇宙中心，太陽和所有行星繞著它轉。\n\
jke4ue|他昨晚派對上的行為似乎不太得體。\n\
jkf1wd|太空人穿太空衣在太空梭外時，仍使用尿布。\n\
jkk6op|三起事件中，恐怖分子都不在機上。\n\
jl6930|但船長負責領航，直到船抵達港口等待進港。\n\
joabt|研究顯示，十八世紀法國工人平均把每日工資的一半花在麵包上。\n\
jovla1|近年來，隨著網路和電子商務日漸普及，郵政服務已虧損數百億美元。\n\
jpueqs|人類沒有衣服或許還能活，但食物和空氣對生命不可或缺。\n\
jq24av|我們也去了海灘好幾次。\n\
jr84oe|讓幼兒接觸反覆無常的節食習慣，父母可能使他們有飲食失調的風險。\n\
jrfpxh|對有些人來說，即使小睡五分鐘也能帶來驚人的好處。\n\
jrgfby|三明治伯爵開創了下午茶儀式。\n\
jrn3dh|袋子用過後會密封存放，等飛回地球再處理掉。\n\
jslqim|這類慶祝活動通常在日本各地的公園、寺廟和其他公共場所舉行。\n\
ju050k|充分利用海洋資源。\n\
ju1v02|為了和名人產生連結，甚至想像自己就是所崇拜的英雄。\n\
ju72nr|在形式和功能上，它已和以前完全不同。\n\
jubcui|造成這現象的一個因素是上網容易。\n\
judwgp|畢業典禮上每個人都對安排感到滿意。\n\
jue7o7|也發現牠們喜歡糖水，但不喜歡鹽水。\n\
jumuak|近年來，電話已變得讓人認不出來。\n\
jv9x6a|他們常脫口說出不恰當的話，或難以輪流對話。\n\
jvcz6g|它因促成黑峽谷的發現而聞名。\n\
jws4bn|它決定 1930 年代英鎊比美元不值錢。\n\
jxvptv|我也會更注意文筆，努力寫得有趣又值得一讀。\n\
jza5yf|曾經有段時間，所有人類都是神。\n\
k00jfp|希望藉此讓日本政府負擔日益沉重的年金制度免於破產。\n\
k0efy9|2011 年，他們被 NHK《Amazing Voice》節目觀眾選為世界五大表演團體之一。\n\
k172ma|美國每兩樁婚姻就有一樁離婚，孩子的監護權成為美國社會的議題。\n\
k1y1o5|「原本是員工每週多一天的福利，結果真的變成每天的事，」商業顧問梅斯利・瓊斯說。\n\
k30eid|凹洞對高爾夫球的表現很重要，因為這些紋路能提升球的空氣動力。\n\
k53s0f|柯林頓總統健保計畫的批評者用廣告影響立法者，擊敗政府的計畫。\n\
k6ef0c|大象利用壕溝在茶園附近走動。\n\
k6gsp8|另一方面，鱈魚通常保持安靜，產卵時除外。\n\
k6xa6r|古埃及政教不分，許多官員也是祭司和聖人。\n\
k70juh|但工業革命摧毀了紡織工的手藝，一家人只好離開，到美國尋找新機會。\n\
k7em6o|這些城鎮各有自己的特色。\n\
k8197c|他一直大力倡導和平與正義。\n\
k9qgnu|今天，他的森林有 1,500 種藥用植物、2,000 種樹，以及稀有的鳥類、動物和昆蟲。\n\
kam6jq|仔細按照說明，你會發現組裝腳踏車很容易。\n\
kambu5|吃彩色蔬果時，裡面的色素也能保護我們。\n\
kax9t0|由於夏天的暴風雨讓橘子樹嚴重受損，農民預期今年冬天收成會大幅減少。\n\
kb9yip|健康生活的關鍵是保持壓力平衡。\n\
kbkbuh|如果成功，下一步就是人體試驗。\n\
kcr3sy|如他所料，一名警察從轉角跑過來。\n\
kcx5s3|許多人相信外星人是來幫我們的，也有人認為外星人對我們有惡意。\n\
kd4rtq|換句話說，誇張故事就是把事實誇大的故事。\n\
kf31ty|布袋戲的主要目的是敬拜並感謝神明。\n\
kfoh82|未來的車輛可能不需要紅綠燈就能通過路口。\n\
kfsdc8|大腦混亂的反應讓你覺得不舒服。\n\
kjmz89|那機器人形容自己是人的延伸，幫助人類增加工作量。\n\
kjqnto|即使今天，公園遊客仍驚嘆這樣的路怎麼蓋得出來。\n\
kkcuam|不小心的客人很快就會腳冷鼻塞。\n\
km2pne|這群人原本應該在美麗的花園進行大圈討論。\n\
km8ub5|我們為什麼要忍受蘇自私的行為？\n\
knsdnv|根據文章，紅杉樹為何能活那麼久？\n\
knt10z|從這個意義上說，霸凌不只影響被霸凌者，也影響他的朋友、同學和整個社會。\n\
kp5xyw|他的詩意藉由畫作的幫助表達得更透徹。\n\
kpl8e3|這些化合物會黏在塑膠等材料表面。\n\
kr0vs6|開始工作前，我穿上制服照鏡子，確定看起來整潔。\n\
kr9omj|斑馬魚視網膜受損後能很快恢復視力。\n\
krlwwf|「博物館腳痠症」會讓人想說：「好無聊。」\n\
ks1df3|沒有流行的現代用品可選。\n\
ks6vlp|不過，美國牙醫學會建議每三到四個月換新牙刷。\n\
kstkbv|女性解放表現在短而直、簡單的髮型上，強調男女平等，又不忽略女性特質。\n\
ktw812|交換網站建議換屋者事先討論這些事。\n\
ku5ibq|這些年輕人沒有不知道的品牌或潮流。\n\
kuau79|一個月後瓦斯外洩造成燈號爆炸，操作的警察受傷。\n\
kv9sm7|科學家表示，個人空間牽涉到透過各種感官施加在你身上的無形力量。\n\
kvwmfy|塔克一家發現一處泉水，能帶來永生。\n\
kw2ank|「購物狂」是強迫性購物慾望的專門術語，更常稱為強迫性購物或購物成癮。\n\
kw6dgf|最近研究顯示，多數人的幸福程度一生中會改變。\n\
kwi217|俄國接受基督教（十世紀）前沒有葡萄園，因此也沒有葡萄酒。\n\
kws1vb|斑馬魚腦中 GABA 濃度很高。\n\
kwutne|它們在口中停留很久。\n\
kxgpnj|在聖經時代以前，南方放在地圖上方。\n\
kzw6fi|傳統課堂教學的老師綽綽有餘。\n\
kzwx1h|內心的煎熬使他譴責納粹，此後整個生涯都持續投入政治運動。\n\
l04i1f|神祕客有時稱為祕密購物者，會假扮一般顧客購買商品、上餐廳用餐、詢問或退貨。\n\
l0aku3|龐克運動是歷史上最成功的運動之一。\n\
l1rhwy|請湯姆週末回家。\n\
l2sjb3|作者是怎麼讓對話被錄下的？\n\
l31ckz|因為麥可是最佳人選，委員會一致投票讓他負責公司業務部。\n\
l3544i|研究發現這類個人特質對增強免疫系統很重要。\n\
l4kqqf|為了克服預算短缺，鄉下有些小學校成立合作計畫，共享教學和圖書館資源。\n\
l5mydv|許多美國人一年只換一兩次牙刷。\n\
l6hdtw|它在路上很難控制，騎起來很危險。\n\
l71rii|把船帶進港並下錨的任務由另一位船長負責。\n\
l7wi25|愛情的魔力於是消失。\n\
l8ckt2|別人可能袖手旁觀時，他們勇敢地在緊急時刻幫忙。\n\
l945ui|「他連吃一片披薩前都要仔細考慮，因為有 350 大卡，」母親說。\n\
lbvf6o|皮亞傑一生努力建立一套心理學體系，成為教育心理學極具影響力的人物。\n\
lca3fb|我們非常願意加強與友好國家的關係。\n\
lceyrf|「我比以前更努力工作，」大衛說，「我需要感到舒服。」\n\
ldfgqe|查爾斯王子有機農場的利潤捐給慈善機構，幫助窮人和病人。\n\
ldone0|注意力不集中的孩子難以專心完成任務或學新東西。\n\
lecy3r|地上躺著三隻死雞。\n\
lfdmdy|只要仔細觀察他如何與顧客互動，照著做就好。\n\
lgny7l|根據文章，下列何者是壓力的正面影響？\n\
lh96i0|另一方面，由西向東旅行會讓我們比當地時間慢。\n\
liutui|如果負擔得起，我們夏天會出國度假。\n\
lkiua1|約翰好幾個月沒繳電話費，所以上週電話被切斷。\n\
ll2w98|第一次受傷後，她就沒再上場比賽。\n\
ln4jwe|該國的批評者說，喝酒幾乎是俄國人天生的特性。\n\
lngid2|這家公司財務問題嚴重，已無法管理。\n\
lp2rq1|這首詩以一年中的哪個季節為背景？\n\
lpgp7d|你現在很可能已聽說：開車通勤、久坐辦公、看電視的生活方式有害健康。\n\
lpupjt|大豆生產成本低、富含蛋白質又用途多，能為世界不斷增加的人口提供食物。\n\
lpzbhv|他去垃圾場途中，鐘聲響了。\n\
lrag8r|抓住繩子，別放手。\n\
lrrudy|從那時起，膠囊旅館迅速擴展到其他城市和國家。\n\
ls1p6b|他盯著賣不出去的聖尼古拉餅乾，祈求聖尼古拉幫助他。\n\
lsh92|太空人從太空研究地球的地理、汙染和天氣型態。\n\
lt3eks|郵政限時專送服務很有效率。\n\
lt7al2|然而他沒有搭電梯。\n\
ltsiep|但新研究發現，香菸的煙對不吸菸的人也有害。\n\
ltwoq4|這座公園的靈感來自他女兒摩根，她有嚴重的認知遲緩和身體障礙。\n\
lu6hoy|連駕照都考不到，還浪費錢買昂貴的車，實在太荒謬了。\n\
lu9ean|傑克上週比賽的優異表現，消除了大家對他能否加入校籃的所有懷疑。\n\
lvbko5|所有思緒必須集中在當下發生的事，身心合而為一。\n\
lvfk7g|對需要短暫避寒的人，飯店庭院有戶外熱水池。\n\
lvo8qc|例如，帕琵・坎農就是暢銷的《開罐器食譜》作者。\n\
lx9wtr|也可以替特別安靜的電動車加上警示音，讓行人容易察覺。\n\
lxexb3|然而，年輕人受到最強烈的飲酒鼓勵來自廣告商。\n\
lxgvdp|追風暴常要開好幾千英里，只為目睹相對短暫的惡劣天氣。\n\
lydbos|由於通貨膨脹，日用品價格上漲，現在買同樣的東西要付更多錢。\n\
lydvsx|在製作清單時，這團體挑出二十五項 1980 年以來廣泛使用、與醫學無關的科技發明。\n\
lyh1s4|許多當地人跟著他開書店，小鎮很快成為永續鄉村發展和觀光的典範。\n\
lyoemf|他以生動描繪英格蘭的畫作享譽國際。\n\
lz2jmt|大衛喝完最後一滴美味雞湯，舔舔嘴唇，發出滿足的聲音。\n\
m0tsrt|九歲的卡蜜兒・馬爾克內希特這週末有些好玩的大計畫。\n\
m0u86b|替寵物拍照時叫牠的名字有什麼好處？\n\
m19i1s|人們相信這位法官的正直，所以聽到他涉入賄賂醜聞時很震驚。\n\
m2fpua|他用它來支持高等教育機構。\n\
m2rzcl|到 1600 年代中期，富有的英國人認為用叉子用餐很時髦。\n\
m3enhr|這項展覽於 2008 年 12 月開幕，預計展出約三年。\n\
m3zjn2|然而，根據許多科學和社會學研究，創意與其說是罕見天才的標誌，不如說是人類天生的潛能。\n\
m457o1|身心障礙人士的需求。\n\
m65a1u|許多有關這起悲劇的重要法律文件，現在保存在博物館裡。\n\
m6a2ne|這篇文章最可能是誰寫的？\n\
m79hst|讓你的寵物醒著一會兒。\n\
m96mcf|在語言使用中找出隱含意義，對日常互動很重要。\n\
m9o6qv|凱文有麻煩了，因為他今天下午打破客廳窗戶。\n\
magufy|三〇年代的人喜歡家政建議勝過烹飪教學。\n\
mb2ayp|這座中世紀大教堂位於巴黎中心，以精細的建築、美麗的彩繪玻璃，尤其是大鐘聞名。\n\
mb8gtb|日本移民到美國通常形成緊密的社區。\n\
mbmcsf|追風暴還沒吸引許多媒體關注。\n\
mc3hev|這就是綠茶對健康這麼好的原因。\n\
mdcn6g|對今天許多學生來說，在課業和課外活動間取得平衡是一大挑戰。\n\
mfq6f|討論古歐洲酒精飲料的含量。\n\
mfxfnl|因為打算在舊金山開店，他帶了許多貨物，包括大量帆布。\n\
mg5lrl|大多數流星體在太空中繞太陽運行，離地球很遠。\n\
mghs8z|拍成電影的書值得一讀。\n\
mhmqeo|「例如，最終這可以用來分離白血球，」西茲瑪博士告訴 BBC 新聞。\n\
mjrwdz|提供大眾更好的交通工具。\n\
mjwk9n|投資加盟有許多好處。\n\
mkgptl|反駁「俄國人天生就愛喝酒」的假設。\n\
mlky17|你也可以帶狗到 Happy Puppy 自己幫牠洗澡。\n\
mm3e77|直到葛羅弗・克里夫蘭第一任總統期間，才採取有效的人群控管措施來解決這做法造成的問題。\n\
mnisa7|提供紅火蟻的資訊。\n\
moiui3|盡可能長時間注視對方比較有禮貌。\n\
mokzkg|這兩國正努力加強彼此的貿易和文化交流。\n\
mqegxn|有些人會死亡，尤其是老人和免疫系統弱的人。\n\
mr2x9i|新擴建區由五個主題戲水區和一項河船冒險設施組成。\n\
mr7l1a|例如，使用後用自來水徹底沖洗牙刷，確實清除牙膏和殘渣。\n\
mrdpqn|1920 年代發明了機械削馬鈴薯器，很快就有大量洋芋片。\n\
msjfvh|我們都幻想自己能飛、能把建築物從地上舉起。\n\
mt6aas|臺灣大部分地區都有充足的淡水可飲用。\n\
mt6klw|看太陽從雲海中升起，是所有阿里山遊客必做的事。\n\
mu8ey1|辛蒂看起來像一般的洋娃娃，有金色長髮、寶寶藍眼睛和小圓鼻。\n\
muutpm|這些樹又可能長出更多新芽，循環持續下去。\n\
mv07n8|因此，他們用玩具來彌補孤單的感覺。\n\
mv105n|到 2025 年，超過二十七億人將面臨嚴重缺水。\n\
mvc2wv|她的論點很有說服力，因為是根據邏輯和合理的推論。\n\
mvcdxv|天文學家發現銀河系已知最暗的外星行星。\n\
mx6gxz|日本商店架上每年引進百分之二十的新包裝，是世界最高的比率。\n\
mxzufc|有些家庭會把姓氏納入孩子的名字，讓家族姓氏流傳下去。\n\
myn1xz|下一次，瘦下來終將實現永遠快樂、自我價值，當然還有愛的承諾。\n\
mzz5uw|富蘭克林沾濕手指，抵在轉動的玻璃半球邊緣，發出獨特的聲音。\n\
n0cqdi|喜劇演員約翰・貝魯西和克里斯・法利使用這種幽默，兩人都為演藝成功付出代價。\n\
n10h3h|其實，地球上的水量是有限的。\n\
n198e3|紅色本來應該為新婚夫婦帶來祝福。\n\
n1kmzt|閱讀以下聊天室關於 GreenBurger 的討論，這是用替代肉排的產品。\n\
n1sjd|因為她不斷抱怨，醫生請她去看其他專科醫生。\n\
n2k4w7|他被認為是美國藝術史上最偉大的插畫家。\n\
n2wspy|要求很簡單：每顆蛋必須獨特，而且要有令人愉快的驚喜。\n\
n5blos|「show the world to the world」中的「the world」是什麼意思？\n\
n912jd|讓他驚訝的是，餅乾做得再好不過。\n\
n92yuf|住在鐵軌附近的人抱怨鹿的鼻聲。\n\
naf3lk|正如他自己強調，他的創作和獨特的個人經歷密切相關。\n\
nbb3pl|警方必須靠他查清事故究竟怎麼發生的。\n\
nbh5i7|英國隊預定在這場比賽中對上義大利隊。\n\
nbwajk|科學家用電腦協助算出每塊石頭的大小和形狀。\n\
nc0cle|探討催眠如何用作醫療方法。\n\
nf8zo5|有些人對我微笑，但其他人就是不理我。\n\
nfedq8|你給了我那顆寶石，沒有要求任何回報。\n\
ngcvpi|以她的年齡來說，她的才華和技能很出眾。\n\
nglpv9|他加入納粹黨，對國家表現極大忠誠。\n\
nhfhhu|例如，可以藉由學新技能或到新的國家旅行來做到。\n\
nklh65|其中一項是辨認前任，或者說前世的物品。\n\
nl1qmh|然而，每次輸掉比賽，教練就把他關在籠子裡好幾天，只給咖啡和麵包。\n\
nl23gb|我認為這個新計畫值得你努力。\n\
nlmf4m|多數證據顯示，大型貓科動物約一千六百萬年前起源於中亞或北亞。\n\
nmhdbx|關於夾腳拖的現代發展，下列何者正確？\n\
nmvb22|此外，垃圾碎片可能彼此相撞，碎成碎片掉回地球。\n\
nn9nr9|我慌張地跑到街角，但沒看到她們的蹤影。\n\
nodcqe|鼓手需要注意劇情發展，配合角色的節奏。\n\
noz25a|這項法案展現政府保護消費者權益的努力。\n\
npqe4m|它不會神奇地每天把學生準時送到學校，但也許能讓起床容易一點。\n\
nps67o|他的計畫雖獲許多人支持，最後還是失敗。\n\
nqteta|鐵道綜合研究所官員解釋，鹿察覺危險時，習慣反覆發出短促尖銳的鼻聲警告其他鹿。\n\
nrbvgz|這位外科醫生無法坐，躺下後幾乎起不來。\n\
ns7cnj|這些增加對島嶼的資源和環境造成很大壓力。\n\
ns7zc7|大多數人可能不同情這些瀕危動物，但牠們確實需要保護。\n\
nt0ns3|美國政府的研究現在指出，微波爆米花可能含有導致健康問題的物質。\n\
nva0v2|一名警察駐守在旁操作系統。\n\
nvsyms|檢討改善陽光航空服務的計畫。\n\
nw6vwd|她從小就對自己很有信心。\n\
nw94ex|有時不可能把送到郵局的所有郵件都送完。\n\
nwlbt1|早期埃及地圖以南方為上，很可能因為對埃及生活至關重要的尼羅河源自南方。\n\
nyi2ra|那些人拿出斧頭和電鋸，開始鋸進樹木光滑如絲的樹皮。\n\
nzujlf|這所大學共有 154 名外籍學生，來自十三個不同國家。\n\
o06twb|最近研究顯示男孩和女孩有生物差異。\n\
o19p2o|他們在廣告中警告人們嚴重的汙染問題和保護環境的迫切。\n\
o1z6wi|白人移民對狼的戰爭持續激烈。\n\
o2ccr2|它於 2005 年 6 月 11 日正式啟用，是慶祝挪威獨立百年的活動之一。\n\
o3l2zc|每位成員必須個別報名會議。\n\
o46egk|因為許多學生不知道有這場講座，出席人數比預期少很多。\n\
o4tz09|太空是我們未來的所在：前往月球、火星和更遠的地方。\n\
o5rqkz|馬里亞納海溝最深處沒有汙染。\n\
o5rzlf|即使他們失敗，他們的決心仍會流傳，讓後人追隨。\n\
o6v5n0|所有流行歌手都喜歡說成功歸功於粉絲。\n\
o7a38a|飲食從壽司變成漢堡薯條，也和心臟病增加無關。\n\
o7txj6|這座公園的成功正是摩根想達成的。\n\
o889pm|霸凌者和受害者的朋友和同學可能把暴力視為正常。\n\
o9whkw|橫渡湖泊的游泳比賽中，會有船待命以防緊急狀況。\n\
oaofqx|然而，即使這些人做選擇時也可能看日曆挑良辰吉日。\n\
oaty6p|他認為幼兒初學語言時，大腦可能把所有語言混在同一區。\n\
obeutx|因此，威脅牠們的其他動物無法發現牠們。\n\
ocjtva|你感到不愉快，因為你的個人空間受到侵犯。\n\
odhq4y|每位好瑞士公民口袋裡都有一把刀。\n\
odmv1j|如果專案上我幫得上忙，儘管打電話給我。\n\
oeeai2|但鳳梨也可以是時尚的水果：鳳梨葉可以當作皮革的替代品。\n\
of1ke5|如果你覺得很可能下雨，大概會選雨衣。\n\
ogqo8r|他是壞聆聽習慣的受害者，自己卻不知道。\n\
ogtj5e|即使前殖民地獲得獨立，也常模仿過去統治者的傳統。\n\
oiwznw|夏洛克・福爾摩斯是暢銷系列小說中的偵探，以驚人的觀察力和對瑣碎事物的知識令讀者佩服。\n\
omez9a|群體中雄魚的死亡。\n\
onigat|如今，附件包括收音機、感應器、相機等等。\n\
opwaev|雨刷拯救生命，也讓暴風雨中行車容易。\n\
oqo92i|人們低聲嘀咕，腳蹭著地。\n\
or46iv|應徵工作時，你需要具備該工作要求的資格，例如技能、學歷和經驗。\n\
ork035|約三分之一的奧地利博士從事與學位無關的工作。\n\
orrzoe|過程中會發生能量轉移。\n\
osoo0e|Tag、Notch 和 Baby 太小，無法在海中獨自存活。\n\
ostsow|他們認為這是多賺一點錢的好方法。\n\
osx6vm|約翰很幸運，在車禍中死裡逃生。\n\
ot20ro|研究人員為紀錄最完整的八個物種拍了六千五百多隻甲蟲。\n\
ot2w70|我許多潛意識的情緒都和我與父親的關係有關。\n\
ou2k4m|「現在我覺得自己很年輕，過得很好，」安東尼說。\n\
ouo5n7|此外，抽出纖維後剩下的材料甚至能回到鳳梨田當天然肥料。\n\
ow3mbi|惠特菲爾德在加州長大，十八歲在披薩店當唱歌的女服務生，開始公開表演。\n\
owtqc|讓我們的猜測更準確的數學分支稱為機率。\n\
ox86no|航空公司拒絕讓乘客攜帶刮鬍刀片、剪刀或螺絲起子上機。\n\
oyjsy4|大多數氣象學家有追龍捲風的經驗。\n\
ozat3p|法國政府為什麼決定推出免費報紙計畫？\n\
ozpl6b|無法投遞的郵件堆多了，招領中心就舉行公開拍賣。\n\
p1t5z4|然而，他們的計畫很快就失控了。\n\
p2zkhk|但因為馬鈴薯必須手工削皮，很耗時，洋芋片常缺貨。\n\
p3q5hy|我們的化學老師請了一個月病假，校長必須找老師代課。\n\
p435rp|助演操作布偶，配合主演。\n\
p4hhcv|瑪莉搭電車遊覽城市時，對街景不感興趣。\n\
p4twb6|約翰童年大多在西班牙度過，母語是英語，西班牙語也很流利。\n\
p6iiso|這艘堅固的船撐了九個月，慢慢向南漂，再被冰推向北方。\n\
p7oqg2|他善良又謙虛，和刻薄又愛指使人的前任經理完全不同。\n\
p7xzbx|非法使用毒品的問題非常複雜，不能只歸因於單一原因。\n\
p8jhsd|答案是：不太徹底，不論是主管、專業專家或一般民眾。\n\
p8mfuw|它深受現代舞蹈風格影響。\n\
p9667l|引水人不只負責船的安全，也要保護港口和海洋環境。\n\
p9nqlm|麝香貓消化系統裡的化學物質讓咖啡豆產生變化，帶來獨特風味。\n\
p9rh74|他們依英語能力把學生分組，進行各種聽說活動。\n\
pa2c1b|成功演講的關鍵是讓內容有意義，並與聽眾相關。\n\
pbubhu|它們與特定樹木的根緊密共生，子實體長在地下。\n\
pc17pw|如果沒有這些水下「公寓」，海裡的魚會更少。\n\
pcuwzv|這是 1960 年一篇科幻小說中的情節。\n\
pd2vbh|有時舞臺上也會出現特別的動物布偶來增加吸引力，尤其是為了觀眾中的孩子。\n\
pd6ax6|師傅常會訓練兒子，讓他們最終接班成為布偶戲大師。\n\
pdiyth|它是女性榮耀的見證。\n\
pdp10t|許多國家面臨糧食危機，減少漁獲浪費已成為嚴肅的議題。\n\
pevqro|我最後一次告訴你，不准再做這種蠢事。\n\
pidqxq|我們必須為冬天做好充分準備。\n\
piyzyi|喬治起初很難游過泳池，但第四次嘗試終於成功。\n\
pje4br|這些實驗為身體節律、學習和記憶之間的互動提供一些線索。\n\
pjjbtz|饒舌音樂的興起和持續的全球熱度，很能說明青年文化對青年態度和行為的影響力。\n\
pjxixo|海豚和我們大多數人一樣，喜歡吃鮪魚。\n\
pkirht|希伯來聖經記載，服侍古波斯王亞達薛西的官員尼希米請求准許前往猶大。\n\
plqg72|GPS 手環讓遊客享受電子裝置的便利。\n\
pn4yn8|跑者必須日夜忍受高溫。\n\
png56u|因為工廠缺人手，我們下個月很可能會雇一些人。\n\
pnu2ld|這名運動員捲起袖子，露出多年舉重訓練練出的粗壯前臂。\n\
po3n2c|不過，這通常只適用於一片或少數幾片指甲受影響時。\n\
po7pxj|汽車工程的快速進步，使近期打造飛天車在技術上成為可能。\n\
poa0ej|因此國際合作絕對迫切。\n\
pp1vb5|兩人之間的關係就像舞蹈藝術。\n\
pp6iv8|更重要的是，微笑和大笑長期被社會視為缺乏自制和禮貌的表現。\n\
ppsttf|父母不在時，他喜歡逗弄、捉弄妹妹。\n\
pqd18p|為人父母常見的錯誤是替孩子訂下不切實際的目標。\n\
ps0qk5|但最重要的是，盧安達象徵人類精神戰勝邪惡。\n\
ps2ag0|這位老師喜歡教年輕學生，尤其是聰明的。\n\
psyf7e|傑克和他的公司靠這項服務賺了大錢。\n\
pt94pb|有位科學家甚至建議蓋可移動的遮蔽物，在夜間和壞天氣時保護它。\n\
ptjov0|父母正在節食的孩子。\n\
ptqjbd|我想代表我們團體感謝您的熱情款待。\n\
pu0dn9|最近研究顯示，酒精是青少年接觸毒品的主要入門物質。\n\
pukxr0|相反地，石油或煤等化石燃料燃燒時會釋放有害物質到空氣中。\n\
pulrmm|愛麗絲・包非常擔心市面上的假「環保」產品，決定開這家店。\n\
puviyz|微笑在哪方面能幫助一個人的社交生活？\n\
pv88th|回家後，他發現狗毛和自己褲子上黏了許多（植物的）刺果。\n\
pv8fej|它的實體模型曾出現在手機廣告中。\n\
pvcdxf|你可以寫一個你飛到月球的故事。\n\
pvplt7|儘管研究了幾十年，對於美麗又神祕的樹冠羞避現象究竟因何而起，仍沒有共識。\n\
pyrqbh|早上八點半，我開始上班。\n\
pz0ud4|全球對非洲風時尚的需求，讓一些非洲設計師和品牌銷售驚人。\n\
pzcb9x|我們堅信，以你的聰明和努力，一定能輕鬆通過考試。\n\
pzgvwa|有時這些購物者會蒐集「一般」觀察的資料，例如店面整潔或服務是否準時。\n\
q51os5|然後她把毛衣和外套都穿上，這樣就不用拿著。\n\
q58y96|爆破人員蒐集到所需資料後，就擬定作戰計畫。\n\
q6rr4f|整體來說，這個談話節目很受觀眾歡迎。\n\
q7p1hh|大部分臺灣年輕人不滿足於高中文憑，會繼續念大學。\n\
q8l3hv|卡內基成為非常富有的商人，撥出資金表揚像威廉這樣的英雄。\n\
q967bn|關於學習風格的研究發現了性別差異。\n\
q9se4n|許多專家相信未來的手機不但外觀會很不同，甚至可能看不見。\n\
qanjbr|聖法爾在這些作品中使用鮮豔色彩，她的女性人物歡樂起舞。\n\
qanpfj|你可以拒絕調整的要求，甚至試著向顧客推銷更多商品或服務。\n\
qbwwvo|毒販向高中生販賣古柯鹼時遭警方逮捕。\n\
qc55ve|頭髮沒洗通常會變油，因為會吸收油脂，所以需要洗髮精！\n\
qcgzt4|因此，建議大家把問題交給專業人士。\n\
qcj2k|最後，這種做法傳遍歐洲和世界其他地方。\n\
qdbdfz|換句話說，物品的稀少使人賦予它價值。\n\
qdygx5|經理必須設法查出誰真正該為這嚴重的銷售問題負責。\n\
qe5xvq|這名十八歲的青年赤腳流著血，衝刺完成十二英里跑。\n\
qf0dph|連自稱從不做夢的人，也有約百分之二十的快速動眼期睡眠。\n\
qfcyny|因此牠們一起抵達終點。\n\
qfj4cy|朱博士關於新能源的演講在會議上吸引了聽眾極大的注意。\n\
qfs4ci|我們沿小徑走了二十分鐘，經過高高的雜草、香蕉樹和矮灌木。\n\
qg2aso|市長的行程很滿，要花好幾週才能安排到訪問。\n\
qgpkrv|然而，許多追逐者反對自我管理，從事其他危險休閒活動的人往往也是如此。\n\
qgu1rc|「跟上鄰居」是許多英語地區的流行語。\n\
qh2bmj|大型貓科動物的演化一直受熱烈討論，因缺乏化石證據，問題更複雜。\n\
qh5l33|雖然俄國人均飲酒量不是第一，仍名列前茅。\n\
qhhtsh|這種新型線上課程在許多方面撼動高等教育界。\n\
qhmvzc|牠們能用視覺和嗅覺分辨有威脅和沒威脅的人。\n\
qi67be|自 1930 年代起，畢業舞會成為美國高中的重要活動。\n\
qiuyzd|他相信餐廳的發展會帶來政治穩定。\n\
qkcwso|到 1930 年代，畢業舞會在全國已很普遍。\n\
ql3ky9|但小說不一定和平常的情況不同。\n\
qlsvun|效期超過六個月的護照。\n\
qme36a|在森林裡蓋房子的後果。\n\
qmntmy|這首詩可以有幾種不同的詮釋，每種都說得通。\n\
qp2e8a|林先生上週提出的提案，被委員會接受的機會很小。\n\
qpk5m|那些搖籃曲的歌詞確實可以解讀為照顧者情緒的反映。\n\
qs2gwy|然而，外太空沒有重力，我們的體液會重新分布，移向上半身和頭部。\n\
qupyq|因此，團隊開始想測試海蛇在海上是否會脫水。\n\
qwg5mi|他為了保護孩子不被綁架，把他們藏在動物園。\n\
qwlp7s|下列哪張圖最能代表典型馬賽戰士的形象？\n\
qwony4|已出版的課程沒能反映學生在課堂上做的作業。\n\
qx5rj1|它的目標是對抗基因改造作物。\n\
qx9nv7|讀出隱含意義就是與詩人產生共鳴，提出詩人的問題。\n\
qzpx8b|英國首相曾引用它來說明政治議題。\n\
r14fzb|然後他提議帶我去他叔叔在海灘旁的海鮮餐廳。\n\
r2t38|不丹是幾種稀有哺乳動物的家，包括小貓熊、岩羊和麝鹿。\n\
r3yiw0|摩根仙境位於德州聖安東尼奧，是主要為身心障礙兒童設計的主題樂園。\n\
r44moz|黃金價格的差異成為兩種貨幣的匯率：一英鎊等於 8.25 美元。\n\
r4ycsr|這鎮位於海拔近一萬英尺的火山邊，日常生活就像高地訓練。\n\
r7748t|我想知道她為什麼在我讀書時故意把收音機開大聲。\n\
r8gti7|旅行社想鼓勵人們在一月度假，於是聯絡了一位心理學家。\n\
r8k16y|根據文章，關於追逐惡劣天氣，下列何者正確？\n\
r9qspu|使人失去足夠維生的食物。\n\
ra2s61|雖然傑佛瑞必須兼兩份差養家，他從不荒廢學業。\n\
rbhn0m|他們被認為善於化解尷尬場面的緊張。\n\
rdd8ce|談話中想迴避不想回答的問題，轉移話題是個好方法。\n\
rf40j3|陳總統在島內巡視時，嚴格的安全措施是必要的。\n\
rf4780|訓練鳥認得自己的名字，主人叫時會回應。\n\
rgdga|例如，錄音教材能提供各種真實、錄音良好的範例，用來訓練聽力。\n\
ri32tu|老師通常不給負面批評，而是給有建設性的意見，讓我們能改進報告。\n\
ribb4w|寄出的包裹幾小時內就能收到。\n\
rijxgi|向法老報告的其他官員有軍隊指揮官、財政大臣和公共工程大臣。\n\
rjdhus|航空發展初期，飛機窗戶曾經是方形的。\n\
rk0pn2|自 2016 年起，難民運動員受邀參加奧運。\n\
rkvoii|他們想讓朋友知道自己很聰明。\n\
rleynh|它們比其他樹更耐火災。\n\
rlibbb|人們覺得這項活動能讓他有效利用時間。\n\
rm5piu|想要苗條身材的人應該規律運動，並維持健康的飲食習慣。\n\
rn23g|他直白的文筆在短篇小說中特別有力，其中有些收錄於《沒有女人的男人》（1927）。\n\
rpalwg|這測驗叫「瑞文」，類似智商測驗。\n\
rpf9sq|隔天早上是聖尼古拉節，麵包師傅早起做餅乾。\n\
rpgryg|大型貓科動物是住在高山的雪豹後代。\n\
rpyjc8|有趣的是，英語使用者難以直接把氣味轉成文字，似乎和鼻子的實際能力沒什麼關係。\n\
rqh3z0|科學家把所有注意力放在將工業廢棄物轉化成有價值的材料。\n\
rqp18s|1884 年蒙大拿州首次設立捕狼賞金，每隻死狼一美元，1893 年漲到八美元。\n\
rruim5|聞到潛在危險表示威脅就在附近，最好的做法是跑開躲起來。\n\
rtbl5h|男孩為自己不當的行為向老師道歉。\n\
rv5x7m|事實上，時間和距離會影響寫信的人。\n\
rvymat|在英文作文課上，她被要求分享一點關於自己的事。\n\
rwlnqr|有些批評者擔心線上學生會錯過大學的社交生活。\n\
rx2rjd|在微觀尺度上沒問題，但大規模時會造成大問題。\n\
ry3gi5|他用面紗遮住孩子，防止他們被綁架。\n\
rygkn6|此外，委員會與各國際消費者保護組織合作，處理跨國貿易和商業的問題。\n\
rz1tas|郵局計畫繼續週六送包裹，這仍是遞送業務中賺錢且成長的部分。\n\
rzaq0v|然而，如果有掠食者（例如狐狸），牠們的飛行模式會立刻改變。\n\
rzcpv0|他們往往與社會隔絕。\n\
rzfcjy|卡蒂埃－布列松後來記錄甘地之死及其對國家立即影響的作品，成為《生活》雜誌最珍貴的攝影專題之一。\n\
rzpwop|這類研究促使公共場所禁菸。\n\
s01a96|天氣暖和時，流汗幫助人體調節體溫。\n\
s0xpbr|從公共衛生角度看，用遊行和派對慶祝戰爭結束是徹底的災難。\n\
s155gs|文章第二段的主要目的是什麼？\n\
s27ry6|天貝高蛋白、低脂，並含有許多維生素。\n\
s28mvn|突然，其中一名年輕工程師提出他認為不錯的解決辦法。\n\
s2l1ib|2011 年 3 月，這些角色開始出現在微軟 Bing 搜尋引擎的一系列廣告。\n\
s2rq1m|「我吃太多好吃的東西，所以沒好好節食，活該有這結果。」\n\
s36jn2|聖法爾於 2002 年 5 月 21 日在加州聖地牙哥去世，享年七十一歲。\n\
s3qqht|有 Li-Fi 的路燈能為手機提供網路，讓夜間走路更安全。\n\
s3xk7r|我禮貌地謝謝他，但他堅持我們去那裡吃晚餐。\n\
s4l7rl|當時水手靠北極星橫渡地中海，後來也橫渡大西洋。\n\
s55xuj|在日本東北 2011 年遭海嘯侵襲的大槌町山丘上，有座白色電話亭孤單立在風中。\n\
s5s3rn|隔天，阿米爾在袋子裡裝的不是鹽而是沙。\n\
s629xv|水對人類比鑽石更有用，但後者卻更貴。\n\
s68mri|完賽的興奮很快就消失了。\n\
s6z67s|研究也發現，不管用什麼語言，自然說話時聽不到粗糙感，但人工聲音中很常見。\n\
s741xg|對三十五萬多名荷蘭男性在滿十九歲時進行智力測驗。\n\
s8ody3|如今巴黎的咖啡館仍像觀景窗，讓人觀察當代生活。\n\
sat2tv|從營火到咖啡館，人們總是聚在一起分享最新消息。\n\
sb6ww0|太空人有時到太空梭外工作。\n\
sbdq0e|貝科吉的傳奇德拉圖・圖魯贏得 1992 和 2000 年奧運萬米金牌，是民族英雄。\n\
sc7fin|但我們必須記住，貪財也是萬惡之源。\n\
scusug|強化大腦功能以減少心理問題。\n\
sdffr7|正在制定嚴格法規阻止海洋汙染。\n\
sdh72s|之後把照片給朋友看時，他們會對你寵物充滿愛的表情印象深刻。\n\
sdkaqr|人們在這些地方休息、睡足、吃健康食物、喝水不喝酒，並做各種運動。\n\
se0d7f|這種做法等於在無止境重複失敗的實驗中浪費時間、金錢和動物的生命。\n\
se39tf|驢子跳進溪裡把袋子弄濕後，袋子變得更重。\n\
se7jon|有時一首曲子闖進我們的思緒，不斷重複播放，沒完沒了。\n\
seriuz|希爾費格抓住青少年對電玩的興趣，贊助任天堂比賽，並在店裡設置任天堂機臺。\n\
seveol|數千人湧入城市參加示威，使市區交通幾乎癱瘓。\n\
sfhd2i|外觀上，好的蛋必須乾淨、沒有裂痕、外殼光滑。\n\
sgs6eu|今天地圖方位呈現新觀點。\n\
shuhpr|法國官員表示，這項措施旨在取締美化過瘦模特兒的風氣。\n\
sj1e1m|喬：蘇，我看你現在很忙。\n\
sj69k1|錄音教材常設計不良，讓學生挫折又無聊。\n\
sjlhbm|黑衫軍自 1906 年起輪流表演 Ka Mate 和 Kapa o Pango。\n\
sk3g59|如果是為了好事，連髒活也能很有趣。\n\
slzs2d|科學和科技影響了高爾夫運動。\n\
sm8a8i|這座島仍在從 1992 年伊尼基颶風中復原，那是本世紀侵襲夏威夷最強的颶風。\n\
smgfiw|獵鷹能很快和主人建立深厚情感。\n\
smi567|那天惠特妮學到開口要求自己想要的東西並採取行動的力量。\n\
smuf1r|我們全心致力於幫助狗狗享受充實活躍的生活。\n\
sn3pdb|持續一週的降雨為山區帶來山崩和水災。\n\
snj6dx|這段節目的片段爆紅，吸引世界各地觀眾。\n\
snk4b9|茶館因此興起，接待疲憊的旅人，提供一杯茶幫他們恢復體力。\n\
so8v0h|有些學生製作的產品大小不一，從耳環到相當精緻的家具都有。\n\
soasp2|如預期，聽到尖叫後，大腦處理耳朵聲音的聽覺中心活動增加。\n\
spm1n2|使用活字是一大進步。\n\
sq4uk7|大多數人眼神接觸超過幾秒就覺得不自在。\n\
ss9ddu|獲獎的中心建築師理查・麥爾出色地打造了令許多訪客驚喜的公共空間。\n\
st20zo|約翰在自助餐廳的打工經驗，是經營自己餐廳的良好準備。\n\
susthn|第五次雷擊發生在 1973 年蘇利文巡邏時。\n\
swbv36|長久以來，宗教在替孩子命名上也扮演重要角色。\n\
swlz3c|從那時起，澳洲就被廣大海洋與世界其他地方隔絕。\n\
swz6zi|也許我們大多聽過這句話：「笑時全世界陪你笑，哭時你獨自哭。」\n\
szn1wh|他們致力於光耀父母。\n\
t02308|它吸引了很多人，因此也拍成了電影版。\n\
t0kn0j|「顯然是形象問題，」建築公司總裁理查・羅桑說。\n\
t0tn04|申請大學要寄申請書、寫讀書計畫等等。\n\
t1nrvr|第四週，男子說還沒收到政府的薪水支票，只給他們十盧比。\n\
t28g3u|有些甚至定期辦活動吸引遊客。\n\
t3vf7u|各種駕駛輔助科技正出現在新車上。\n\
t5vz07|悲傷是應對失去摯愛的自然機制，人們悲傷的方式各不相同。\n\
t5yh53|他想找方法衡量思考和推理能力，不受特定領域教育影響。\n\
t7fm69|這些教堂許多飾有美麗壁畫，顏色仍保有原本的鮮豔。\n\
t7qw5x|今天很難堅持那種信念。\n\
t87glb|例如，歷史人物和日常生活故事的畫非常受歡迎。\n\
tbuxei|簡單說，它們會是「生活的遙控器」。\n\
tdwyzq|在美國，父母和教育工作者把畢業舞會視為社交技巧的重要一課。\n\
terfjc|他保管並審查個人和公司的財務紀錄。\n\
tg9b3l|雖然我沒有意識到要取悅他的壓力，但他第一次說我看起來胖後，我就開始節食。\n\
thswox|行銷人員看出這點，常用青年文化的元素推廣產品。\n\
thwf5c|媽媽常叫錯孩子的名字，但研究顯示不只媽媽會犯這種錯。\n\
tjp1dk|小時候，大家期望他繼承父親的職業。\n\
tktixz|它可能突然來襲，從不舒服的感覺發展成冒冷汗。\n\
tlv9v9|研究人員得出結論，牛一般會朝南北方向站立。\n\
tminjb|每年九月舉行的變裝派對，是學年最盛大的活動之一。\n\
tmmgk2|當這尾巴般的光落向地球時，就稱為流星。\n\
tmrx1i|炙熱和高濕度讓我又熱又黏，不管怎麼做都涼不下來。\n\
tncnuw|海蛇的分布與降雨密切相關。\n\
tncwu|他們對復胖漠不關心。\n\
tno4yh|今天汽車似乎週期性地飛躍進步。\n\
tnoxxd|這情況對我們很陌生，我們不知道會變成怎樣。\n\
tnrbha|預計無人駕駛汽車五年內就能上市。\n\
to6ou4|這些傳統紙紮供品過去只在專賣店販售。\n\
totwcj|COVID-19 是恐怖片重要的靈感來源。\n\
tppxye|科學家仍在找鯨魚為何有這種自毀行為。\n\
tqgskg|但這個四十年前寫的故事，不知怎地預言了近代基因工程方法「複製」的出現。\n\
tqs5bi|支持上班穿便服的人也主張，輕鬆的服裝規定幫他們省錢。\n\
tr4j3v|對投資錢幣的收藏家來說，硬幣的價值由各種因素決定。\n\
trqyna|而在現實世界，不一定總有快樂結局。\n\
ts428j|有一天，亞特・弗萊想到一個點子。\n\
tsdfto|雖然贏得金牌是每位奧運選手的夢想，但若靠作弊得來就毫無意義。\n\
tsibay|因此，非洲國家今天的主要目標之一，是讓許多族群能和平共處。\n\
tt16ri|既然你打算念大學，要怎麼選出理想的大學？\n\
ttb1y2|由於全球金融危機，該國上個月出口減少四成，是 2000 年以來最大降幅。\n\
tu0s89|近來在臺灣，製造業已被資訊業取代。\n\
tvjovh|儘管遭遇這不幸，她仍成為電腦科學的頂尖學者。\n\
txcxt5|圓形窗戶確實賞心悅目，但其實是基於美觀以外的理由設計的。\n\
txlnzd|有些我們以為安全的包裝食品，可能含有對人體有害的成分。\n\
ty2jhz|珍和蘇是雙胞胎，但似乎沒有共同點。\n\
tyg8sm|因為沒有利潤，它們的數量正在減少。\n\
tyln1l|他回來時，感覺「相當好」。\n\
u0hnl0|他們氣沖沖離開，再也沒在街上玩。\n\
u0z5vf|關於曾的團隊研究方法，下列何者正確？\n\
u17ftz|二十世紀後半，鋼架變得划算，因此更廣大的樓梯市場都負擔得起。\n\
u1obgp|他們也可能假裝難搞的顧客，沒有正當理由就和店員爭吵。\n\
u1rvzr|有些其他孩子，像十歲的內森・懷特，有個人的理由當志工。\n\
u2nr4e|兩週內，他把素描本畫滿這片風景最驚人的景象。\n\
u3af9v|它和斑馬的親緣關係比和長頸鹿更近。\n\
u4dj7z|他蓋了一間校舍向母親致敬。\n\
u4z08s|爆裂聲一變慢，就把鍋子從爐上移開。\n\
u5bw91|叉齒防止切肉時肉扭轉或移動，也比刀子更容易讓食物滑下。\n\
u5n6xj|我們的慶典每年春天在伊利諾州中部持續茁壯，期待您堅定的支持。\n\
u7tkok|這款漂亮的收音機鬧鐘能透過投影機把時間顯示在牆上、天花板或任何地方。\n\
u86r9x|而且他們能在軍事基地的商店買到瑞士刀，所以大量購買。\n\
u8aw54|通報虐童案件。\n\
u8q78z|不過，並非所有酒窩都是遺傳缺陷造成；有些可能是因為臉上脂肪過多。\n\
u8udwp|海水淡化也有環境代價。\n\
u90kcj|其實，它是唯一有報告的植物性維生素 B12 來源。\n\
u9vvwp|另一個可能的原因是，麝香貓有準確的本能，會在咖啡果實最成熟時挑選。\n\
ucfp4z|儘管卡皮拉納樹這麼美，這裡的人還是為了木材把它們砍倒。\n\
ucwm5r|此外，恐怖與鑽石的關聯在媒體上報導不多。\n\
udp7ir|數十年的嚴冬和沉重稅賦，讓人民餐桌大受影響。\n\
ug9kix|非洲時尚設計吸引了國際名人的目光，包括前美國第一夫人蜜雪兒・歐巴馬、蕾哈娜和碧昂絲等人。\n\
uhsz6o|許多美國人對太空成就不再感到興奮。\n\
uhy4j9|1990 年代，國際貿易每年成長將近百分之八點六。\n\
uk0asy|唯一需要的天賦，是能在腦中看見建築完工後的樣子。\n\
ulnuzp|去了幾趟寵物店後，我們最後選了大麥町，取名德瑞克。\n\
umwinx|習慣照顧別人的他們，較可能走向教學和政治等領導職業。\n\
un5f4t|培養成功孩子的祕訣。\n\
unsd4s|這篇文章的語氣是什麼？\n\
uq3vzo|接著弟子磨刀，挑出眉毛上有記號的那隻小豬。\n\
ur6m9c|嗯，我希望能同意你，但我不同意。\n\
uuajw8|有效的時間管理是每位負責任學生的首要考量。\n\
uw3f3h|另一名觀眾說，太多美國人把太空計畫的成就視為理所當然。\n\
uxtks|你看到院子裡那頭吃垃圾的母豬嗎？\n\
uy702p|這很快為國庫帶來巨額收入，但也助長喝伏特加。\n\
uyv46j|波斯商人約在公元 1000 年永久定居。\n\
uz3uk0|他想關掉另一個房間的錄音機。\n\
v001g9|二十一世紀初，新的烹飪節目出現，滿足迷戀名人和實境秀的觀眾。\n\
v3ktyg|「這區有種社區的歸屬感。」\n\
v3mr1u|古代俄國飲用酒精飲料並不常見。\n\
v43q39|我打開錄音機，每個人輪流用最好的口音莊重地從一數到二十。\n\
v83ai5|雲層散開，一束光落在教堂上，穿過窗戶照到地板。\n\
v86xh1|這名學生以最優異成績畢業，過去三年的努力終於有了回報。\n\
v87nbr|這些路徑連接螞蟻的蟻群和食物來源，形成一種溝通網絡。\n\
v8bq40|這種危險在印度很明顯，那裡板塊仍在移動。\n\
v8efo|海洋覆蓋地球百分之七十，一直滿足人類對水的需求。\n\
v9jy2p|地鐵站炸彈爆炸造成六十人死亡，這些乘客死裡逃生。\n\
v9r1ea|早在公元前 1000 年，埃及孩子就玩乾葡萄藤做的圈圈。\n\
vcdh0a|在盛開的花朵和歡快的鳥鳴環繞下，王家人在國家公園健行很愉快。\n\
vck212|文中沒有提到哪個領域受血型信念影響？\n\
vcufez|進步這麼快，鋰離子電池的用途肯定會更廣。\n\
vd5kqa|你覺得泰瑞莎是故意問那個問題嗎？\n\
verjpf|大豆有益健康，在西方世界也變得受歡迎。\n\
vfpb6b|然而在巴塞隆納，這些鳥現在快要占領城市的歷史中心，在紀念碑、建築甚至遊客身上大便。\n\
vg5mf2|湯普森博士原以為會被熱情的人包圍，恭喜他並問問題。\n\
vkbrxg|下列何者最接近班傑明・富蘭克林發明的圖示？\n\
vkwkaw|它正耗掉許多經費。\n\
vlm2em|規律刷牙有助於維持健康的笑容。\n\
vnlevi|校園霸凌在大城市一些高中成為嚴重問題。\n\
vphodx|阿拉伯人今天用獵鷹打獵的主要原因是什麼？\n\
vqfaiw|這家商務飯店位於市中心，不只服務好，大眾運輸也方便。\n\
vttzs4|航空公司不該為了擴大收益，逼員工不顧可能的人命代價讓飛機起飛。\n\
vu8zq3|今日，全世界都經常吃蘋果，它也是數百萬美元產業的基礎。\n\
vvcs8z|遊客現在能開車穿過公園某些區域，以前要騎馬好幾天才看得完。\n\
vvqvm7|但不管孩子吃什麼，每餐後刷牙仍是對抗蛀牙最好的方法。\n\
vvuh4c|用現代科技取代人工作業系統。\n\
vw8piy|海洋汙染威脅人類健康。\n\
vwabta|過濾後的廢水就可以進入一連串水泥池進一步處理。\n\
vwmfmi|我不得不婉拒傑克的派對邀請，因為跟重要的商務會議撞期。\n\
vwvv61|神祕客能用蒐集的資料找出需要改進的地方，進而幫助提升產品和服務品質。\n\
vxf7j|參加者常穿輕棉和服，並被鼓勵繞著舞臺隨音樂跳舞。\n\
vycwau|這女人很多愁善感，每次聽到悲傷的故事就哭。\n\
vz0vz9|卡馬克第一次去歐洲時，為什麼覺得觀眾可能會睡著？\n\
w11c27|時尚可以與對生命的憐憫並行。\n\
w1n8sd|我走去海灘時，一個陌生人走過來想跟我握手。\n\
w25t56|珊卓聲稱在當局聯絡她之前，不知道自己的下載是非法的。\n\
w3hn6a|「你幾乎一抬頭就會有東西跑進眼睛。」\n\
w4hnsa|他們還沒做任何決定。\n\
w50bzd|這位電影導演把今年的暢銷書改編成賣座片，賺了大錢。\n\
w5nlsx|感應器接收人的血壓、脈搏和出汗訊號。\n\
w68fn4|現在人們必須通過各種專業證照考試，才有資格得到高薪工作。\n\
w7hod8|下一個進展出現在 1900 年代初 Haskell 的開發。\n\
w7pe9q|貝蒂不願接受朋友的建議，因為她認為自己能想出更好的主意。\n\
w9sfxi|西化的社交生活與日裔美國人的心臟病發生率有關。\n\
waiknz|沒有共同語言時，他們常靠微笑與別人相處。\n\
wc0iam|這位有智慧的女人慷慨地打開袋子，和旅人分享食物。\n\
wd639j|懷斯先生因熱心照顧社區的貧困兒童和長者而獲獎。\n\
wdcn1p|然而在 1979 年，因女性以性別平等為由抗議原本的命名方式，也納入了男性名字。\n\
werh1f|首先，測量了二十七種熱門能量飲料的酒精含量。\n\
wevxpe|你可以採取一些預防措施來避免不適。\n\
wezbla|要表達對家人的愛，一個簡單又好的方法就是直接說出來。\n\
wezdrq|當群體所有成員都知道彼此的狀況，就比較不會打架。\n\
wf80mm|除了博物館導覽，蓋蒂中心也提供各種免費現場導覽，包括花園導覽。\n\
wfhky7|這使它在印尼不同地區的味道和口感有許多變化。\n\
wgl74r|它頒給勇敢行動、面對危險救人性命的人。\n\
wgqief|他們計畫從日本划船橫越太平洋到舊金山。\n\
whukae|這兩名警衛將暫停一切職務，直到進一步調查完成。\n\
wjg3c3|關於神仙魚的顏色，下列敘述何者正確？\n\
wjgfpo|雖然朋友取笑她裝在電車上的笨拙發明，瑪莉沒有屈服於同儕壓力。\n\
wk3n3w|全球暖化造成的氣溫上升，因此威脅這山區的生態系。\n\
wkawh1|專家的另一個建議是把報紙沾上醋和水，用來擦窗戶、鏡子和磁磚。\n\
wkzvc0|他老是遲到的藉口是想避開會議開始時的閒聊。\n\
wljhtd|一般來說，人們看待自己的方式深深影響生活的各個層面。\n\
wll2e6|他的指示清楚直接，讓大家容易照做。\n\
wlqm82|比爾和山姆決定綁架銀行家的兒子，彌補生意損失。\n\
wo5zdg|水如果在架上放太久或接觸高溫、直射陽光，細菌會繁殖。\n\
wos25d|德瑞克成了我們生活的一部分，似乎也融入家庭作息。\n\
wpute0|曼谷為遊客提供吸引人的旅遊保險。\n\
wqkvyo|這家餐廳每人最低消費新臺幣 250 元。\n\
wr93q8|你聽人說話時，會看到彩虹般的顏色嗎？\n\
wrhdxe|約翰多年來很少接觸外界，對許多科技發明都很陌生。\n\
wruilh|如果不能喝海水，這動物怎麼在海中生存？\n\
wrx8hm|我很習慣臺灣的天氣，所以我想會再待一年。\n\
wt1jsq|研究人員發現，彼此熟悉的海豚分開時，會模仿群中另一隻的哨音。\n\
wthz3r|她取材自童年回憶，用想像力加以延伸，讓角色有了自己的生命。\n\
wtiwde|但大仲馬克服貧窮、缺乏正規教育和種族歧視的苦難，成為世界最受歡迎的作家之一。\n\
wul2z1|概念很簡單：鄰居受邀分享一本書、留下一本書，或兩者都做。\n\
wun92t|他覺得有這樣的同事很幸運。\n\
wv9oj0|約翰：我記得去年夏天我們去露營的事。\n\
wvmt2a|牛是否比其他動物優越。\n\
wwj96r|這座廟每年都演出歌仔戲，表達對觀世音菩薩的感謝。\n\
wwvo18|每次眨眼，你開始感到眼皮有點痛。\n\
wxtx1c|換句話說，廣告是設計來讓人去做某件事的溝通方式。\n\
wygork|因為記性不好，他享有聽大家私事的特權。\n\
wyhg8s|有些硬幣較受收藏家歡迎，因此價格可能較高。\n\
wyjzyu|九一一事件後，行李比對重新列入議程。\n\
wzm2rb|從食物到機器，幾乎一切都經由船長駕駛的大船從海上運來。\n\
x0qq8t|她為自己努力獲得成功感到驕傲。\n\
x1oq5x|直升機在海面上空盤旋，尋找失蹤超過三十小時的潛水員。\n\
x2gznn|其實，地球從太陽接收的能量是我們目前用量的兩萬倍。\n\
x3tghk|寬吻海豚在野外能認出朋友的聲音。\n\
x4uc44|我通常搭地鐵上班，早上八點前到公司。\n\
x55oij|由於好幾個月沒下雨，國內許多地方缺水。\n\
x580f3|下列哪個標題最能說明本文主旨？\n\
x6zug|與真皮和合成皮相比，這種環保皮革對環境有明顯好處。\n\
x7012d|那些不必要的死亡，部分歸因於這名女性選擇大型車。\n\
x7q7jj|然而，氣泡布的發明其實相當偶然。\n\
x927gj|一家為慶典提供財務支援的公司。\n\
x9ao2o|因此，視好的聆聽者怎麼做，他一生可能受歡迎，也可能惹人厭。\n\
xci0ip|考艾島不適合喜歡人群或夜生活的人。\n\
xcljht|淡水湖、河流和水庫看似很多，其實只是滄海一粟。\n\
xe230v|「這裡每個人都互相照顧，也照顧社區，」她說。\n\
xefn3|洋蔥被視為永生的象徵。\n\
xeohcm|「奇妙村不只是觀光景點，」主人卡蘿・洪說。\n\
xhj06y|下列何者是鮑爾太太治療期間的問題？\n\
xhm8wt|希望以上建議對你選擇合適的大學有幫助。\n\
xhutsa|許多人說電子郵件只是更快的寄信方式。\n\
xivp98|科學家認為，海上脫水可能解釋世界某些地方海蛇數量減少。\n\
xj199y|最後，如預測，乾季捕捉的蛇體內水分明顯少於雨季撈起的蛇。\n\
xj7scs|許多醫學研究證實，吸菸很可能永久損害人體。\n\
xjhvec|如果往北或往南，我們不會感到差別，因為通常沒有時區變化。\n\
xk0bmk|這項運動教年輕球員在練習場上與隊友合作，讓他們看到社會中團隊合作的必要。\n\
xl3e9k|例如在古印度，地圖很可能以東方為上。\n\
xl4bm2|從閃電、龍捲風，到不安全的路況和大雨造成的能見度降低都有。\n\
xlzpmz|他天生才華太多，無法選定方向。\n\
xnku6n|人們如何應付耳蟲，似乎取決於他們對它的感覺。\n\
xpcy4x|瓶裝水大多用塑膠瓶販售，因此可能危害健康。\n\
xq7iyv|它也能讓我們對狗為何做出某些行為有新的理解。\n\
xqeai6|地殼即使只移動幾公釐，也可能是地震的徵兆。\n\
xr4rql|大猩猩常被描繪成可怕的動物，但其實這些害羞的猿類很少為交配、食物或地盤打架。\n\
xrodkk|消費者保護委員會成立以來，採取強調產品安全和衛生的措施。\n\
xsck0i|其他科學家認為，植物和動物一樣會競爭資源：養分、水、空間和光。\n\
xsv5j3|想像寫一篇關於 1989 年舊金山地震的歷史，或高中球隊的報導。\n\
xukaqk|有些人認為把它一部分埋在沙裡就能達到目的。\n\
xvy6qf|有些旅館膠囊裡可能沒有冷氣，導致通風不良。\n\
xwcidk|時裝設計師湯米・希爾費格完全了解青年文化的力量。\n\
xwgshj|好幾個小時，我們只聽到負面批評。\n\
xwm0jq|他們甚至想用基因改造消滅疾病。\n\
xx849j|因此他每週給他們二十五盧比，讓他們晚上在街上玩。\n\
xyxhj5|1871 年，莫蘭與攝影師威廉・亨利・傑克森加入美國政府首次黃石地區勘查。\n\
xz9ulx|這股能量讓水躍入空中，看起來就像打噴嚏！\n\
y05zr7|他喜歡在暗房仔細編修影像。\n\
y0d8kd|狗的智力可依 Dognition 測驗分數排名。\n\
y3mk8s|從那時起，其他公司也跟風，把從汽水到新衣服的各種東西當作良方來推銷。\n\
y4c2wn|沒有人能事先知道地震何時會發生。\n\
y4rmqz|每個膠囊配備舒適的床墊、小燈，有時還有電視或其他娛樂。\n\
y56l4z|這些老房子因地震嚴重受損，很快會被拆除重建。\n\
y89xj0|她的死意味著失去一位多才多藝、富創造力的女性。\n\
y8gevv|墨西哥、葡萄牙、義大利和斯洛伐克的博士人數增加最劇烈。\n\
yahiqw|下列何者最能描述本文的語氣？\n\
yaqpfi|希望上大學時能住學生宿舍。\n\
yate38|「你的鍋子放在我這裡時，生了一個寶寶。」\n\
yb183k|她們不被鼓勵在這些領域工作。\n\
ybed3y|站在海邊，我們看到一群海鷗飛過海面，接著滑翔下降，停在水面。\n\
ycff1v|然而，現實是離婚時多數女性仍取得孩子的監護權。\n\
yclh0u|我說我從沒聽過戲院有這種規定。\n\
yclxjc|美玲和父母關係非常親密。\n\
ycvpjd|今天早上六點，我被一通不是找我的電話吵醒。\n\
ydezi5|現在，世界各地的科學家都來參觀他的創作。\n\
yelt7g|只有百分之四的雇主說休閒穿著對生產力有負面影響。\n\
yeoyd3|它們位於太平洋，靠近厄瓜多。\n\
yf7n02|我設法潛入水中。\n\
yil2wk|規律運動能改善血液循環，你也會更有活力。\n\
yimrbd|在印度男性中點 bindi 越來越流行。\n\
yimwwe|然而，水永遠是我們能選擇的最健康飲料嗎？\n\
yit2dn|文中用哪組字指尚吉巴？\n\
yiurhb|他也替布偶換戲服，並照料舞臺。\n\
ykeq9g|不過，基本原則是先看醫生，得到準確診斷。\n\
ymryq|他們發現，占優勢的雄性對帶有準備交配的雌性化學物質的「假糞便」特別有反應。\n\
ypl33h|討論時，所有學生輪流提出想法。\n\
yq1pkw|加拿大藝術團體 Henna Heals 用指甲花彩繪，幫助罹癌女性重拾自信與美麗。\n\
yqeloa|核電廠的一些廢料埋在密封的容器裡。\n\
yram84|從那天起，范・阿姆斯特丹的麵包店事事不順。\n\
yrjp7z|但三十分鐘後，引擎停了，船開始下沉。\n\
yrssu8|司機突然尖叫，車子失控，差點撞上公車。\n\
ys9q0k|面對這場悲劇，世界各地的食物和物資週日運抵省會克爾曼。\n\
ytqg7f|好作家不一定寫得直白，相反地，他們常以間接的方式表達真正的意思。\n\
ytzjqy|王教授多年來贏得的許多獎項，清楚證明他是傑出的學者。\n\
yumju9|他去非洲旅行時培養出對攝影的熱愛。\n\
yvujwc|據報導，年輕訪客若只專注看九件以內的物品，參觀收穫會更多。\n\
yx5z7b|史密斯教授古典中文課的學生必須背誦中國著名詩人的詩。\n\
yyav0x|它們破壞牙齒表面。\n\
z0nr5q|儘管支持墮胎者反應強烈，生命權優先於女性選擇權。\n\
z28fr8|另一個問題是在街上和海灘以外的地方露腳是否合適。\n\
z2kq6r|另一方面，弧形窗戶能讓應力分布更平均，降低裂開或破裂的可能。\n\
z2w6xy|彼得昨晚熬夜，所以今早喝了很多咖啡，讓自己上課保持清醒。\n\
z3ko1o|如今去一趟超市成了心理戰的演練。\n\
z5awh2|你也可以搭車前吃藥，避免或減輕噁心和嘔吐。\n\
z5ckkb|對他們許多人來說，一生中最悲慘的時期是四十幾歲。\n\
z5d0gy|到公元七世紀，中東的王室開始在餐桌上用叉子用餐。\n\
z5pabu|他在跑步中看到希望，加入桑塔耶胡・艾謝圖的訓練計畫。\n\
z6av42|我從小就一直想在保險公司工作。\n\
z7h2yb|因為第二次遊行的人群似乎遠少於五十萬。\n\
z8uzo2|此外，好的聆聽者傾向接受或包容，而不是評斷和批評。\n\
z9hqcx|勝利的感覺會永遠持續。\n\
z9q49l|雖然索皮強烈抗議自己沒做錯事，法官還是把他關進監獄。\n\
za959f|目不轉睛看著對方會讓他感到自在。\n\
zai19g|依靠主人指出零食在哪裡。\n\
zbzusg|在古埃及，政府由法老一人主導，他被視為神在人間的代表。\n\
zcnquy|匯率依要兌換的貨幣各自的價值而定。\n\
zd1exw|和你想的相反，我們的電視節目受到廣大觀眾喜愛。\n\
zdmbu5|珍妮的兒童凳在學校比賽得到第一名。\n\
zdwavs|例如在《所羅門之歌》中，摩里森講述一名非裔美國男子在自身文化中尋找認同的故事。\n\
zee414|弗萊明的實驗室雜亂早已出名。\n\
zertfw|科學家從 1920 年代就開始討論樹冠羞避，並對這現象提出多種解釋。\n\
zev5o3|根據文章，杜拜塔會有多高？\n\
zf0jil|死去的物質和廢棄物構成稱為分解者的一群生物的食物。\n\
zf8pt5|兩年後，它在休士頓首屆年度發明展再獲首獎。\n\
zfc4wk|因此鑽石的金錢價值高於水，即使水對我們更有用。\n\
zfzr9b|有聯覺的人過去常被指責捏造經驗。\n\
zgp810|然而，現在越來越多人認為世界對斯瓦爾巴的信心是錯付了。\n\
zhspfp|為了健康，買食品前需要仔細閱讀包裝說明。\n\
zhu5d2|路跑常帶給參加者各種挑戰，例如應付山坡、急彎、惡劣天氣等等。\n\
ziy0sq|饒舌音樂和影片的銷售額每年總共有多少？\n\
ziydkn|我們必須找方法自在地活在自己身體裡，和自己做朋友並珍惜自己。\n\
zk2gni|但梵天認為兩者都不行，因為他相信人類會挖地、爬遍每座山，最後找到它。\n\
zkf7u8|她不斷突破建築和都市設計的界線，追求表達理想的前瞻美學。\n\
znwngl|這類實驗對動物有壓力、有時痛苦，對人則花錢又耗時。\n\
zoelle|冰河消失也會造成重大的文化衝擊。\n\
zolpcr|陸地上和海裡一樣，發光生物可能騙人。\n\
zomo7g|在師長和父母的鼓勵下，珍恢復信心，進步很多。\n\
zoxwlq|藉由拿大家都有的經驗開玩笑。\n\
zqmbs7|因為酒能改變心情是普遍預期且社會接受的，所以常導致飲酒過量。\n\
zqz16k|日本核電廠爆炸引發全球對核能安全的關切。\n\
zrl2xg|它的網站一次展示十四位藝術家的作品。\n\
zsdero|遺憾的是，這制度跟不上快速變化的全球經濟。\n\
zufkb2|最後一段的片語「in the balance」最可能是什麼意思？\n\
zuzjei|下列何者沒有被提到是處理無法投遞郵件的方法？\n\
zvw3j6|後來，一家當地綠能新創公司想到把那些廢棄物變成能源。\n\
zw87m5|現代，許多傳統觀念已被新思想取代。\n\
zyvcx3|四千年前，一位古巴比倫人寫下可能是第一首搖籃曲。\n\
zyz930|建築師和博物館主人都在完工前去世。\n\
zyzqwq|彼得喜歡頁邊空白寬的書，有足夠的空間寫筆記。\n\
zzpzj6|不當存放瓶裝水也可能造成健康風險。");  /* SZ：考題句子的中文，用句子內容的雜湊對應 */
/* 字族：第幾個字 → 同族的字 */
var FM=null;
function family(l){
  if(!FM){ FM=new Map(); (D.fam||[]).forEach(function(F){ var g=F.map(function(m){ var w=D.words[m[0]]; return w&&w.l; }).filter(Boolean); g.forEach(function(x){ FM.set(x,(FM.get(x)||[]).concat(g)); }); }); }
  var seen={}; seen[l]=1; return (FM.get(l)||[]).filter(function(x){ if(seen[x]||!__wuk.has(x)) return false; seen[x]=1; return true; });
}
function formRx(l){ var w=D.byL.get(l)||{}, f=[l,l+'s',l+'es',l+'d',l+'ed',l+'ing',l.slice(0,-1)+'ing',l.slice(0,-1)+'ies',l.slice(0,-1)+'ied',l+l.slice(-1)+'ed',l+l.slice(-1)+'ing'].concat(w.f||[]);
  return new RegExp('\\b('+f.sort(function(a,b){ return b.length-a.length; }).map(function(x){ return x.replace(/[^\w'-]/g,'\\$&'); }).join('|')+')\\b','i'); }
function mark(s,rx){ var m=rx.exec(s); return m?E(s.slice(0,m.index))+'<b>'+E(m[0])+'</b>'+E(s.slice(m.index+m[0].length)):E(s); }
function sent(en,zh,rx){ return '<div class="wukx1"><div class="wukxe"><span class="wukxt">'+mark(en,rx)+'</span><button class="wus" data-wus="'+E(en)+'" aria-label="發音">🔊</button></div>'+(zh?'<div class="wukxz">'+E(zh)+'</div>':trHTML(en))+'</div>'; }
function sec(t,h){ return h?'<div class="wuks"><div class="wukt">'+t+'</div>'+h+'</div>':''; }
function mine(l,rx){ var a=(EX.get(l)||'').split('|'), h=''; for(var i=0;i+1<a.length;i+=2) h+=sent(a[i],a[i+1],rx); return h; }
function exam(l,o,rx){
  var t=MT.get(l); if(!t||!o) return ''; var S=D.sents||[], G=[o.prep,o.next,o.col];
  return t.split(';').map(function(x){ var p=x.split('.').map(Number), it=G[p[0]]&&G[p[0]][p[1]]; if(!it) return '';
    var h=p.slice(2).map(function(i){ var s=String(S[i]||'').replace(/[⟦⟧]/g,''); return rx.test(s)?sent(s,SZ.get(hash(norm(s)))||'',rx):''; }).join('');
    return h?'<div class="wukxg">'+__wuk.row(it)+h+'</div>':''; }).join('');
}
function fam(l,max){ return family(l).slice(0,max).map(function(x){ var o=__wuk.get(x), w=D.byL.get(x); if(!o) return ''; var L=o.prep.concat(o.next,o.col).slice(0,3); if(!L.length) return '';
  return '<div class="wukxf"><div class="wukxw"><b class="lk" data-w="'+E(x)+'">'+E(w.w)+'</b><small>'+E(((w.zh||[])[0]||[])[0]||'')+' '+E((((w.zh||[])[0]||[])[1]||[]).slice(0,2).join('、'))+'</small></div>'+L.map(__wuk.row).join('')+'</div>'; }).join(''); }
function more(l,o,detail){
  var rx=formRx(l), h=sec('例句',mine(l,rx))+sec('考題裡的用法',exam(l,o,rx))+sec('同字族的用法',fam(l,4))+(detail?sec('更多意思與說明',detail):'');
  return h?'<details class="wukd"><summary>看更完整的用法和例句</summary>'+h+'</details>':'';
}
/* 考題句子直接附中文 (sz/*.txt)；萬一有漏的：按了才翻，翻過會記住（跟練習裡的「翻譯整句」共用同一份） */
function hash(s){ var h=5381; for(var i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))|0; return (h>>>0).toString(36); }
function norm(s){ return String(s||'').replace(/\s+/g,' ').trim(); }
function got(en){ try{ return localStorage.getItem('vocab.tr.'+hash(norm(en))); }catch(e){ return null; } }
function trHTML(en){ var t=got(en); return t?'<div class="wukxz">'+E(t)+'</div>':'<button class="wukxb" data-wuktr="'+E(en)+'">翻譯</button>'; }
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('[data-wuktr]'); if(!b||b.disabled) return; e.stopPropagation(); e.preventDefault();
  var en=norm(b.dataset.wuktr); b.disabled=true; b.textContent='翻譯中…';
  Promise.resolve(getSample()).then(function(fn){ if(!fn) throw new Error('noai'); return fn('把下面這句英文翻成自然流暢的繁體中文（台灣用語），只回翻譯本身，不要解釋：\n'+en.slice(0,600),{modelTier:'quick'}); })
    .then(function(r){ var t=norm(r&&r.text).replace(/^["「]|["」]$/g,''); if(!t) throw new Error('empty'); try{ localStorage.setItem('vocab.tr.'+hash(en),t); }catch(x){}
      var d=document.createElement('div'); d.className='wukxz'; d.textContent=t; b.replaceWith(d); })
    .catch(function(){ b.disabled=false; b.textContent='現在翻不出來，再按一次'; });
},true);
/* 延伸字（字族表裡標「外」的字）的頁面也放用法 */
var _re=renderExt;
renderExt=function(l){ var r=_re.apply(this,arguments); try{ var k=String(l||'').toLowerCase(), i=document.querySelector('#sheetInner'), m=i&&i.querySelector('.sbody .mean'); if(m&&!i.querySelector('#wuCard')&&__wuk.has(k)){ var o=__wuk.get(k), d=document.createElement('div'); d.innerHTML='<div class="wuc wuk" id="wuCard" data-l="'+E(k)+'"><div class="wuh"><span class="wuti">用法・搭配</span></div>'+__wuk.body(o)+'</div>'; m.after(d.firstChild); } }catch(e){ console.error('wukx',e); } return r; };
window.__wukx={more:more,fam:function(l){ var h=fam(l,3); return h?sec('同字族的用法',h):''; }};
var st=document.createElement('style'); st.id='wukxst';
st.textContent=[
'.wukx1{padding:6px 0}.wukxe{display:flex;gap:6px;align-items:flex-start}.wukxt{flex:1;min-width:0;font-family:var(--f-en);font-size:15.5px;line-height:1.55;color:var(--ink);overflow-wrap:anywhere}.wukxt b{color:var(--pri);font-weight:700}',
'.wukxz{font-size:13.5px;line-height:1.55;color:var(--muted);margin-top:1px}',
'.wukxb{border:0;background:none;font:inherit;font-size:13px;color:var(--pri);padding:6px 12px 6px 0;min-height:32px;cursor:pointer}',
'.wukxg+.wukxg{margin-top:8px}.wukxg>.wukr>.wuko{display:none}.wukxg>.wukr>.wukp{font-weight:600}.wukxg>.wukx1{padding-left:12px;border-left:2px solid var(--line)}',
'.wukxf+.wukxf{margin-top:8px}.wukxw{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.wukxw b{font-family:var(--f-en);font-size:15.5px;color:var(--pri)}.wukxw small{font-size:13px;color:var(--muted)}.wukxf>.wukr{padding-left:12px}',
'.wukd>.wuks:first-of-type{border-top:0}.wukd .wuex,.wukd .wupl{margin-left:0}'
].join('');
document.head.appendChild(st);
if(window.__wuRefresh) __wuRefresh();
}catch(e){ console.error('wukx',e); }
})();
