const b = (zh, en) => ({ zh, en });
const event = (date, zh, en, source, kind = "official") => ({ date, text: b(zh,en), source, kind });
const card = (title, text, source, kind = "official") => ({title, text, source, kind});
const source = (title, org, year, url, supports, type) => ({
  title, org, year, url, supports, type, lastVerified: "2026-11-26",
  imageRights: b("未核验，未使用图片", "Rights unreviewed; no image reproduced")
});

export const casesB = [
  {
    id: "WCA-005", title: b("麦道夫庞氏骗局","Bernard Madoff Ponzi Scheme"), category: 2, year: "2008–2009",
    country: b("美国","United States"), region: b("美国 · 纽约","New York, United States"),
    status: b("已认罪并判刑","Guilty plea and sentence"),
    summary: b("麦道夫的投资顾问业务向客户支付所谓收益。监管机构追问，这些钱究竟来自证券交易，还是其他投资者的本金？","Madoff’s advisory business paid clients apparent returns. Regulators examined whether those payments came from trading or from other investors’ principal."),
    background: b("美国证券交易委员会（SEC）的起诉材料记载，部分投资者收到的回报来自其他客户交入的资金。账户上列出的收益与可以独立核对的成交记录是两种不同的证据。","The SEC complaint described returns paid from other clients’ contributions. A reported account gain and an independently confirmed trade carry different evidentiary weight."),
    people: b("SEC 提出民事指控。纽约南区联邦检察官办公室公布刑事案件进展。法官陈卓光主持量刑。","The SEC brought civil charges. The US Attorney’s Office for the Southern District of New York documented the criminal case. Judge Denny Chin imposed sentence."),
    investigation: b("SEC 监察长回查了监管部门收到的投诉和检查记录。报告指出，一次检查中，检查人员没有直接向独立第三方索取数据。","The SEC Inspector General reviewed earlier complaints and examinations. In one examination, staff failed to obtain data directly from an independent third party."),
    outcome: b("麦道夫于 2009 年承认全部 11 项刑事指控，同年被判处 150 年监禁。","Madoff pleaded guilty to all eleven criminal counts in 2009 and received a 150-year prison sentence that year."),
    timeline: [
      event("2008-12-11","SEC 提起民事诉讼，请求冻结资产。","The SEC filed its civil action and sought an asset freeze.",0),
      event("2009-03-12","麦道夫在刑事案件中认罪。","Madoff entered his guilty plea in the criminal case.",1),
      event("2009-06-29","法院宣判刑期。","The court imposed the prison sentence.",1),
      event("2009-08-31","SEC 监察长报告记载了先前监管检查的缺漏。","The Inspector General’s report documented gaps in earlier examinations.",2)
    ],
    evidence: [
      card(b("SEC 起诉公告","SEC charging announcement"),b("公告列出有关投资顾问业务的指控，并说明监管机构申请的紧急救济。","The release identifies the advisory business at issue and the emergency relief requested."),0),
      card(b("刑事案件记录","Criminal docket summary"),b("认罪与量刑分别发生在三月和六月，量刑决定由法院作出。","The plea in March preceded the court’s sentencing decision in June."),1),
      card(b("调查报告 OIG-509","Investigation report OIG-509"),b("可按目录追踪检查人员何时收到投诉，以及他们向谁索取了交易材料。","The contents trace when examiners received complaints and whom they approached for trading records."),2)
    ],
    unknowns: [b("如何用独立托管机构的记录核对客户报表？","How could independent custody records be used to check customer statements?"),b("单凭起诉新闻稿，无法还原每一笔客户资金的去向。","The charging release alone cannot trace every customer payment.")],
    sources: [
      source(b("SEC 就麦道夫庞氏骗局提出指控","SEC Charges Bernard L. Madoff for Multi-Billion Dollar Ponzi Scheme"),"SEC","2008","https://www.sec.gov/newsroom/press-releases/2008-293-sec-charges-bernard-l-madoff-multi-billion-dollar-ponzi-scheme",b("起诉、资金来源","Charges and source of payouts"),b("执法公告","Enforcement release")),
      source(b("美国诉麦道夫及相关案件","United States v. Bernard L. Madoff and Related Cases"),"US DOJ","—","https://www.justice.gov/usao-sdny/programs/victim-witness-services/united-states-v-bernard-l-madoff-and-related-cases",b("认罪及判刑","Plea and sentence"),b("检察机关记录","Prosecution record")),
      source(b("SEC 未能揭露麦道夫骗局的调查报告","Investigation of Failure of the SEC to Uncover Bernard Madoff’s Ponzi Scheme"),"SEC OIG","2009","https://www.sec.gov/files/oig-509.pdf",b("以往检查及核验缺漏","Prior examinations and verification gaps"),b("监察长报告","Inspector General report"))
    ],
    task: {question:b("哪份记录直接支持「法院判处 150 年监禁」？","Which record directly supports the 150-year prison sentence?"),options:[b("SEC 的民事起诉公告","The SEC civil charging release"),b("列有量刑日期的刑事案件记录","The criminal case record listing the sentencing date"),b("客户收到的账户报表","A client account statement")],answer:1,explanation:b("司法部案件页面分别列出认罪和量刑日期。2008 年的 SEC 公告只能说明当时提出了哪些民事指控。","The DOJ case page dates both the plea and the sentence. The 2008 SEC release documents the civil allegations at filing."),source:1}
  },
  {
    id:"WCA-006", title:b("《蒙娜丽莎》失窃案","The Theft of the Mona Lisa"), category:3,year:"1911–1913",
    country:b("法国 / 意大利","France / Italy"),region:b("巴黎 / 佛罗伦萨","Paris / Florence"),status:b("作品已追回","Painting recovered"),
    summary:b("1911 年，《蒙娜丽莎》从卢浮宫失窃。两年后，有关它的报道从巴黎的失踪之谜转向佛罗伦萨的追回消息。","The Mona Lisa disappeared from the Louvre in 1911. Two years later the story shifted from its absence in Paris to its recovery in Florence."),
    background:b("作品失踪期间，报纸持续追踪此事。美国国会图书馆的历史报刊专题让读者可以把当时的报道与事后整理的时间线相互对读。","Newspapers followed the missing painting. The Library of Congress guide pairs contemporary coverage with a retrospective chronology."),
    people:b("画家为列奥纳多·达·芬奇。国会图书馆指南记载，取走画作的温琴佐·佩鲁贾曾在卢浮宫工作。","Leonardo da Vinci painted the portrait. The Library of Congress identifies Vincenzo Perugia, who took it, as a former Louvre employee."),
    investigation:b("在作品仍然失踪的 1913 年秋，卢浮宫加强了对其他名作的保护。同年十二月，作品在佛罗伦萨被追回，佩鲁贾被捕。","While the portrait was still missing in autumn 1913, the Louvre increased precautions around other works. Recovery of the portrait and Perugia’s arrest followed in Florence that December."),
    outcome:b("画作于 1913 年追回。1914 年，佛罗伦萨法院对佩鲁贾作出判决。","The painting was recovered in 1913. A Florence court sentenced Perugia in 1914."),
    timeline:[
      event("1911-08-21","画作从巴黎卢浮宫失窃。","The portrait was stolen from the Louvre in Paris.",0,"fact"),
      event("1912–1913","报纸继续报道失踪案。","The missing painting remained a newspaper story.",0,"fact"),
      event("1913-10","卢浮宫加强对其他作品的保护。","The Louvre stepped up protection for other works.",0,"fact"),
      event("1913-12-12","作品在佛罗伦萨追回。","The painting was recovered in Florence.",0,"fact")
    ],
    evidence:[
      card(b("失窃时间线","Chronology of the theft"),b("指南把失窃地点记为巴黎，把追回地点记为佛罗伦萨。","The guide places the theft in Paris and the recovery in Florence."),0,"fact"),
      card(b("历史报纸","Contemporary newspaper"),b("指南收录 1913 年 12 月 13 日《Evening Star》的报道，可用于了解追回消息如何传向美国读者。","The guide links a 13 December 1913 Evening Star story showing how US readers heard of the recovery."),0,"fact"),
      card(b("当事人陈述","Reported motive"),b("报纸转述了佩鲁贾的自述。它能说明当时报纸刊载了何种解释，无法独立证实其全部动机。","The press reported Perugia’s own explanation. It documents what he said, with limited power to establish his motives independently."),0,"claim")
    ],
    unknowns:[b("同时代的不同报纸怎样描述追回消息？","How did contemporary newspapers frame the recovery differently?"),b("当事人所述动机可由哪些独立材料印证？","What independent records could corroborate the stated motive?")],
    sources:[source(b("历史报刊中的《蒙娜丽莎》失窃案","Theft of Mona Lisa: Topics in Chronicling America"),"Library of Congress","2025","https://guides.loc.gov/chronicling-america-theft-mona-lisa",b("失窃、报道、追回与判决","Theft, coverage, recovery and sentencing"),b("历史报刊研究指南","Historical newspaper guide"))],
    task:{question:b("在指南中读到报纸转述佩鲁贾的动机时，可以确认什么？","What can a newspaper report of Perugia’s stated motive establish?"),options:[b("报纸已独立核实全部动机","The paper independently verified every motive"),b("动机决定了作品的追回日期","The motive determines the recovery date"),b("当时公开报道过这种解释","This explanation appeared in contemporary coverage")],answer:2,explanation:b("报道可用来研究当时流传的说法。追回地点和时间可另查指南的事件时间线。","The article documents the explanation in circulation. The guide’s chronology separately records the place and timing of recovery."),source:0}
  },
  {
    id:"WCA-007", title:b("英国火车大劫案","Great Train Robbery"),category:2,year:"1963",
    country:b("英国","United Kingdom"),region:b("英国 · 白金汉郡","Buckinghamshire, United Kingdom"),status:b("多人被定罪","Multiple convictions"),
    summary:b("1963 年 8 月，一列由格拉斯哥开往伦敦的邮政列车遭劫。英国国家档案馆保存了列车和涉案农场的调查照片。","A Glasgow-to-London mail train was robbed in August 1963. The National Archives preserves investigation photographs of the train and the farm connected with the case."),
    background:b("这趟夜间邮政列车载有现金。国家档案馆的不同介绍对被劫金额给出了不同数字，本档案仅采用「数百万英镑」。","The overnight mail train carried cash. National Archives descriptions differ on the amount taken. This dossier uses the common scale of millions of pounds."),
    people:b("英国国家档案馆保存内政部和司法档案。其专题讲座介绍了与团伙成员罗尼·比格斯定罪有关的物证。","The National Archives holds Home Office and court records. Its forensic history event describes physical evidence used in the conviction of gang member Ronnie Biggs."),
    investigation:b("调查留下了列车照片和农场内物品的记录。指纹帮助调查人员将个人同特定物品联系起来。","Investigators documented the train and items at the farm. Fingerprints helped associate individuals with specific objects."),
    outcome:b("国家档案馆记载，多名参与者于 1964 年被判监禁，部分人逃亡，警方后来继续追捕。","The National Archives records that several participants received prison sentences in 1964 and that some evaded capture or fled abroad."),
    timeline:[
      event("1963-08","夜间邮政列车遭劫。","The overnight mail train was robbed.",0),
      event("1963-08","团伙在农场短暂停留。","The gang stayed briefly at a farm.",0),
      event("1963–1964","内政部档案保存了农场储藏室照片。","Home Office records preserved a photograph of the farm larder.",2),
      event("1964","多名参与者被判刑。","Multiple participants received prison sentences.",0)
    ],
    evidence:[
      card(b("列车照片","Train photograph"),b("国家档案馆给出铁路车辆照片的档号 HO 287/1496 (4)，照片出自调查报告。","The archives identify photograph HO 287/1496 (4) as a view of the train in an inspectorate report."),1),
      card(b("农场储藏室","Farm larder"),b("编号 HO 287/1496 (28) 的照片记录了农场储藏室。可从档号追溯这张照片的档案背景。","Photograph HO 287/1496 (28) records the farm larder. Its catalogue reference helps establish provenance."),2),
      card(b("被劫金额的口径","Reported amount"),b("专题展页与法证讲座使用的金额不同。准确到个位的总额在本档案中待核实。","The exhibition and forensic event descriptions give different figures. The exact total remains unverified here."),0,"unknown")
    ],
    unknowns:[b("不同机构页面的金额差异能否由原始账目解释？","Could original accounts explain the difference between the published amounts?"),b("若要确定团伙中每个人的职责，还需查阅哪些审判材料？","Which trial records would establish the specific role of each participant?")],
    sources:[
      source(b("警务与起诉：火车大劫案","Policing and prosecution: The Great Train Robbery"),"The National Archives","—","https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-topic/crime-courts-and-justice/policing-and-prosecution/",b("路线、农场、量刑；已核对索引正文，原页访问待复核","Route, farm and sentences; indexed text checked, direct page access pending review"),b("馆藏专题","Collection exhibit")),
      source(b("火车大劫案的法证调查","The Great Train Robbery – a forensic journey"),"The National Archives","2025","https://www.nationalarchives.gov.uk/whats-on/events/the-great-train-robbery-a-forensic-journey/",b("列车照片、金额及指纹记录。已核对索引正文，原页访问待复核。","Train photograph, amount and fingerprint evidence. Indexed text checked. Direct page access pending review."),b("档案馆讲座简介","Archive event description")),
      source(b("20 世纪 60 年代英国生活：储藏室照片","Life in 1960s Britain: larder photograph"),"The National Archives","—","https://www.nationalarchives.gov.uk/education/resources/platinum-jubilee/life-in-1960s-britain/",b("农场物证的馆藏出处","Provenance of the farm photograph"),b("馆藏教学资料","Archive teaching resource"))
    ],
    task:{question:b("想核对「农场储藏室照片」的出处，应优先查哪一项？","Which item would you check first to establish the provenance of the farm larder photograph?"),options:[b("内政部档案 HO 287/1496 (28)","Home Office record HO 287/1496 (28)"),b("被劫款项的估算","An estimate of the amount stolen"),b("列车的出发城市","The train’s city of departure")],answer:0,explanation:b("馆藏教学资料同时给出照片内容和内政部档号，可以据此定位记录。路线和金额与照片出处是不同的问题。","The teaching resource identifies both the image and its Home Office reference. The catalogue number locates the record."),source:2}
  }
];



