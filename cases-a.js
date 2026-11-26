const b = (zh, en) => ({zh,en});
const event = (date,zh,en,source=0) => ({date,text:b(zh,en),source});
const record = (zh,en,detail,translation,kind='official',source=0) => ({title:b(zh,en),text:b(detail,translation),kind,source});
const institutions = {
 FBI:b('美国联邦调查局','Federal Bureau of Investigation'),
 NPA:b('日本警察厅','National Police Agency of Japan'),
 ISGM:b('伊莎贝拉·斯图尔特·加德纳博物馆','Isabella Stewart Gardner Museum')
};
const source = (zh,en,url,institution,year,supports,type) => ({
 title:b(zh,en),url,org:institutions[institution],year,supports,type,lastVerified:'2026-11-26',
 imageRights:b('未核验图像许可，未使用原图。','Image rights unreviewed. No source images reproduced.')
});
const usa=b('美国','United States');

export const casesA = [
{
 id:'WCA-001',category:0,year:'1932',country:usa,region:b('新泽西州霍普韦尔附近','Near Hopewell, New Jersey'),
 title:b('林德伯格婴儿绑架案','Lindbergh Kidnapping'),status:b('已定罪','Conviction recorded'),
 summary:b('一张勒索信开启了搜寻。两年后，赎金钞票的追踪成为调查的重要线索。','A ransom note marked the start of the search. Two years later, investigators traced a ransom bill to a suspect.'),
 background:b('1932 年 3 月，飞行员查尔斯·林德伯格的幼子从新泽西州家中失踪。家人收到赎金要求，中间人约翰·康登随后参与交涉。','In March 1932 the young son of aviator Charles Lindbergh disappeared from the family home in New Jersey. The family received ransom demands and John Condon acted as intermediary.'),
 people:b('约翰·康登代表家属交付赎金。新泽西州警方负责侦查，联邦调查人员协助查验物证。','John Condon delivered the ransom for the family. New Jersey police investigated, with federal assistance in examining physical evidence.'),
 investigation:b('调查人员将用于支付赎金的钞票号码分发给银行。流通中的一张钞票提供了车辆线索，调查人员循线找到布鲁诺·理查德·豪普特曼。','Investigators circulated the serial numbers of the ransom bills to banks. A bill spent in circulation yielded a vehicle lead that investigators traced to Bruno Richard Hauptmann.'),
 outcome:b('1935 年，豪普特曼被判谋杀罪成立，1936 年被执行死刑。判决记录确定的是司法结果；复核历史解释仍需具体证据。','Hauptmann was convicted of murder in 1935 and executed in 1936. The judgment establishes the legal outcome. Historical interpretations require their own supporting evidence.'),
 timeline:[event('1932-03-01','保姆发现孩子失踪。','The nurse discovered that the child was missing.'),event('1932-04-02','康登交付赎金。','Condon delivered the ransom.'),event('1932-05-12','孩子的遗体被发现。','The child was found dead.'),event('1934-09','豪普特曼被捕。','Hauptmann was arrested.'),event('1935-02','陪审团作出有罪裁决。','The jury returned a guilty verdict.'),event('1936-04-03','豪普特曼被执行死刑。','Hauptmann was executed.')],
 evidence:[record('赎金信件','Ransom correspondence','FBI 年表记载了多封信及其收到时间。','The FBI chronology documents multiple notes and when they arrived.'),record('钞票号码','Currency serial numbers','预先记录的号码使警方可以辨认部分赎金。','Recorded serial numbers allowed police to identify ransom currency.'),record('法院裁决','Court verdict','新泽西州审判的定罪罪名是谋杀。','The New Jersey trial resulted in a murder conviction.')],
 unknowns:[b('仅凭一张钞票，能还原它经过的每一位持有人吗？','Can a single bill identify every person who handled it?'),b('每封信在寄出前经过了哪些人之手？','Who handled each note before it was mailed?')],
 sources:[source('林德伯格绑架案：调查及审判','Lindbergh Kidnapping: investigation and trial','https://www.fbi.gov/history/cases-and-criminals/lindbergh-kidnapping','FBI','—',b('赎金、追查、审判、执行结果。原页访问出现超时，已核对索引正文。','Ransom, investigation, trial and execution. Indexed text checked. Direct page access timed out.'),b('机构案情回顾','Institutional case history'))],
 task:{question:b('哪一项可以由法院裁决本身确认？','Which statement can the court verdict itself establish?'),options:[b('每张赎金钞票的完整流向','The complete route of every ransom bill'),b('豪普特曼被判谋杀罪成立','Hauptmann was convicted of murder'),b('所有历史解释均已得到验证','Every historical interpretation has been verified')],answer:1,source:0,explanation:b('裁决回答了法庭如何判定被告。钞票流向需要交易记录，其他历史解释也需要独立证据。','The verdict records the court’s finding. Tracing bills requires transaction evidence, and other historical interpretations require independent support.')}
},
{
 id:'WCA-002',category:1,year:'1971',country:usa,region:b('太平洋西北地区','Pacific Northwest'),title:b('D.B. Cooper 劫机失踪案','D.B. Cooper Hijacking'),status:b('身份未确认','Identity unresolved'),
 summary:b('部分赎金的号码与记录吻合，但这条线索无法回答劫机者是谁。','Recovered banknotes matched the ransom serial numbers. The match left the hijacker’s identity unresolved.'),
 background:b('1971 年感恩节前夕，一名以 Dan Cooper 名义购票的男子乘上从波特兰飞往西雅图的航班。公众后来以 D.B. Cooper 称呼他。','On the eve of Thanksgiving in 1971, a man using the name Dan Cooper boarded a flight from Portland to Seattle. He became publicly known as D.B. Cooper.'),
 people:b('乘务员向地面转达要求。FBI 在飞机飞行期间启动调查，并在此后多年追查线索。','The cabin crew relayed the demands. The FBI began investigating during the flight and pursued leads for years.'),
 investigation:b('调查人员查验机上遗留物、走访人员并核对赎金号码。后来发现的钞票与赎金有关，却不足以确认持票者的经历。','Investigators examined items from the aircraft, conducted interviews and checked ransom serial numbers. Later discoveries linked bills to the ransom but did not establish who had handled them.'),
 outcome:b('FBI 于 2016 年调整本案专门调查资源。公开调查记录仍未确认劫机者身份。','In 2016 the FBI reassigned resources devoted to the case. The public investigation record leaves the hijacker unidentified.'),
 timeline:[event('1971-11-24','Cooper 在波特兰登机。','Cooper boarded in Portland.'),event('1971-11-24','西雅图交付赎金和降落伞，乘客获释。','Ransom money and parachutes were delivered in Seattle and passengers were released.'),event('1971-11-24','之后，劫机者跳伞离开飞机。','The hijacker later left the aircraft by parachute.'),event('1980','一名儿童发现部分赎金。','A child discovered part of the ransom.'),event('2016-07','FBI 公布资源调整决定。','The FBI announced its resource decision.',1)],
 evidence:[record('购票姓名','Name on the ticket','Dan Cooper 是购票时使用的名字。','Dan Cooper was the name used to buy the ticket.'),record('赎金号码','Ransom serial numbers','1980 年发现的 5,800 美元与赎金号码相符。','The $5,800 found in 1980 matched ransom serial numbers.'),record('调查更新','Investigation update','FBI 说明将保存物证。','The FBI stated that it would preserve the evidence.','official',1)],
 unknowns:[b('劫机者的真实身份是什么？','What was the hijacker’s real identity?'),b('他离开飞机后发生了什么？','What happened to him after he left the plane?')],
 sources:[source('Cooper 劫机案','D.B. Cooper Hijacking','https://www.fbi.gov/history/cases-and-criminals/db-cooper-hijacking','FBI','—',b('航班经过、赎金号码和调查假说','Flight chronology, ransom serial numbers and investigative hypotheses'),b('机构案情回顾','Institutional case history')),source('西雅图办公室调查更新','Seattle field office investigation update','https://www.fbi.gov/contact-us/field-offices/seattle/news/press-releases/update-on-investigation-of-1971-hijacking-by-d.b.-cooper','FBI','2016',b('调查资源调整和物证保存','Resource reassignment and evidence preservation'),b('警方通报','Law enforcement release'))],
 task:{question:b('核对 1980 年发现的钞票号码，可以支持什么结论？','What does the match with the bills found in 1980 establish?'),options:[b('可以确定劫机者的真名','The hijacker’s legal name is known'),b('可以确定他跳伞后的行踪','His movements after the jump are known'),b('这些钞票属于本案赎金','These bills were part of the ransom')],answer:2,source:0,explanation:b('号码对应的是钞票。知道它们曾用作赎金，仍不足以确定是谁将其带到发现地。','Serial numbers identify the bills. Their link to the ransom does not identify who carried them to the discovery site.')}
},
{
 id:'WCA-003',category:2,year:'1968',country:b('日本','Japan'),region:b('东京都府中市','Fuchu, Tokyo'),title:b('日本三亿日元劫案','The 300 Million Yen Robbery'),status:b('追诉时效已过','Prosecution time-barred'),
 summary:b('东京府中一笔员工奖金在运送途中被劫。警方白书记录的金额与通称中的整数有别。','A shipment of employee bonuses was stolen in Fuchu. The police white paper gives a more precise amount than the familiar case name.'),
 background:b('银行运钞车运送东芝府中工厂员工奖金时，在府中刑务所北侧道路被一名冒充警察的男子拦下。','A bank vehicle carrying bonuses for Toshiba’s Fuchu plant was stopped on a road north of Fuchu Prison by a man posing as a police officer.'),
 people:b('银行负责运送奖金。日本警察厅在 2000 年警察白书中回顾了本案。','The bank was transporting the bonus money. Japan’s National Police Agency reviewed the case in its 2000 white paper.'),
 investigation:b('警察白书记载侦查陷入困难，案发七年后追诉时效届满。该回顾没有给出经证实的作案者姓名。','The white paper describes a difficult investigation and the expiry of the limitation period seven years after the robbery. Its account gives no confirmed name for the offender.'),
 outcome:b('据白书，当时适用于此案的追诉时效于 1975 年 12 月届满。这是该历史案件的程序结果。','According to the white paper, the limitation period applicable to this case expired in December 1975. This was the procedural outcome under the rules then in effect.'),
 timeline:[event('1968-12','运钞车运送员工奖金。','A bank vehicle transported the employee bonuses.'),event('1968-12','运钞车在府中遭劫。','The cash shipment was stolen in Fuchu.'),event('1975-12','本案追诉时效届满。','The limitation period for prosecution expired.'),event('2000','警察厅在白书中回顾案件。','The National Police Agency reviewed the case in its white paper.')],
 evidence:[record('运输款项','Shipment amount','白书记为 2 亿 9,434 万日元，约 2.9434 亿日元。','The white paper reports 294.34 million yen.'),record('款项用途','Purpose of the funds','这批现金用于发放工厂员工奖金。','The money was intended for factory employee bonuses.'),record('时效记录','Limitation record','白书记为昭和 50 年 12 月，即 1975 年 12 月。','The white paper dates expiry to December of Showa 50, corresponding to December 1975.')],
 unknowns:[b('作案者的真实身份是什么？','What was the offender’s real identity?'),b('被劫现金的最终去向是什么？','What ultimately happened to the stolen cash?')],
 sources:[source('平成 12 年警察白书：三亿日元劫案','2000 Police White Paper: the 300 million yen robbery','https://www.npa.go.jp/hakusyo/h12/h120101.pdf','NPA','2000',b('事件、款项和历史追诉时效','Incident, amount and historical limitation period'),b('警察白书','Police white paper'))],
 task:{question:b('为展柜制作金额标签，哪种写法最符合白书记录？','Which amount belongs on a label based on the police white paper?'),options:[b('约 2.9434 亿日元','Approximately 294.34 million yen'),b('恰好 3 亿日元','Exactly 300 million yen'),b('金额完全未知','The amount is entirely unknown')],answer:0,source:0,explanation:b('案件通称将金额取整。白书记载的“2 亿 9,434 万”换算为 294,340,000 日元。','The common name rounds the amount. The white paper’s figure converts to 294,340,000 yen.')}
},
{
 id:'WCA-004',category:2,year:'1990',country:usa,region:b('马萨诸塞州波士顿','Boston, Massachusetts'),title:b('加德纳博物馆艺术品盗窃案','Isabella Stewart Gardner Museum Heist'),status:b('作品未追回','Works unrecovered'),
 summary:b('从维米尔的画作到中国青铜器，十三件馆藏在一夜之间失踪。留在展厅的空画框记录着这场损失。','Thirteen objects disappeared in one night, from a Vermeer painting to a Chinese bronze vessel. Empty frames remain in the galleries as reminders of the loss.'),
 background:b('1990 年 3 月 18 日凌晨，两名身穿警服的男子进入波士顿的加德纳博物馆。馆方随后根据藏品记录确认失窃物品。这座博物馆于 1903 年开放。','In the early hours of March 18, 1990, two men in police uniforms entered Boston’s Gardner Museum. Museum records identify the missing objects. The museum opened in 1903.'),
 people:b('博物馆负责识别和公布失窃藏品。FBI 与馆方继续征集有助于追回作品的信息。','The museum identifies and publishes the missing works. The FBI and museum seek information that could lead to their recovery.'),
 investigation:b('馆方公布了失窃作品清单及图像，以便公众识别作品。清单能说明失去了什么，但不能定位作品。','The museum publishes an illustrated inventory to help the public recognize the works. The inventory identifies what is missing but cannot locate it.'),
 outcome:b('馆方仍将本案列为未破。FBI 的案件页记载调查仍在进行，十三件作品仍待追回。','The museum describes the theft as unsolved. The FBI case page describes an ongoing investigation, with all thirteen objects still missing.'),
 timeline:[event('1990-03-18','两名男子进入博物馆。','Two men entered the museum.',3),event('1990-03-18','十三件藏品被盗。','Thirteen objects were taken.'),event('1990-03-18','失窃后，部分画框留在馆内。','Several frames remained in the museum after the theft.',1),event('2018','馆方出版介绍十三件失窃作品的专书。','The museum published a book on the thirteen stolen works.',2)],
 evidence:[record('馆藏清单','Collection inventory','失窃清单包含维米尔的《音乐会》。','Vermeer’s The Concert appears on the inventory.'),record('青铜觚','Bronze gu','失窃物品中有一件中国青铜觚。','The stolen objects include a Chinese bronze ritual vessel.'),record('空画框','Empty frames','部分失窃画作的画框保存在展厅。','The museum displays empty frames from several stolen paintings.','official',1)],
 unknowns:[b('这些作品现在哪里？','Where are the objects today?'),b('它们目前保存状况如何？','What condition are they in today?')],
 sources:[source('馆方失窃专题及清单','Museum theft overview and inventory','https://www.gardnermuseum.org/about/theft','ISGM','—',b('经过、失窃清单和案件状态','Incident, stolen works and case status'),b('馆方专题','Museum dossier')),source('留下的五个画框','The Five Frames Left Behind','https://www.gardnermuseum.org/blog/five-frames-left-behind','ISGM','—',b('空画框及其展出情况','Empty frames and their display'),b('馆藏说明','Museum collection article')),source('失窃馆藏专书出版公告','Publication of Stolen','https://www.gardnermuseum.org/isabella-stewart-gardner-museum-releases-stolen-first-ever-book','ISGM','2018',b('馆方出版的失窃作品专书','Museum book on the stolen works'),b('馆方公告','Museum announcement')),source('加德纳博物馆盗窃案','Isabella Stewart Gardner Museum Heist','https://www.fbi.gov/history/cases-and-criminals/isabella-stewart-gardner-museum-heist','FBI','—',b('失窃经过、博物馆历史和 FBI 调查','Incident, museum history and FBI investigation'),b('机构案情回顾','Institutional case history'))],
 task:{question:b('仅凭馆方失窃清单，可以核实哪一项？','Which statement can be checked against the museum’s theft inventory alone?'),options:[b('作品现在由谁持有','Who holds the works today'),b('维米尔的《音乐会》属于失窃作品','Vermeer’s The Concert was among the stolen works'),b('所有作品当前保存完好','All the works remain undamaged')],answer:1,source:0,explanation:b('馆方逐件列出了失窃藏品。判断当前持有人或保存状况需要能定位作品的新证据。','The museum lists the missing objects individually. Identifying a current holder or assessing condition would require new evidence locating the works.')}
}
];


