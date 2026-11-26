import {classification,classify,resetClassification} from './classification.js';
import {flow} from './flow.js';
import {chronology,moveRecord} from './chronology.js';
import {casesA} from '../cases-a.js';
import {casesB} from '../cases-b.js';
import {bi,categories,kinds,state,save,clear,t,l} from './state.js';
const cases=[...casesA,...casesB], main=document.querySelector('main');
const nav={home:bi('首页','Home'),explore:bi('全球探索','Explore'),library:bi('案件档案','Case Library'),mine:bi('我的档案','My Archive'),about:bi('关于与方法论','Methodology')};
const sections=[bi('概览','Overview'),bi('时间线','Timeline'),bi('证据记录','Evidence'),bi('调查与结果','Findings'),bi('资料来源','Sources')];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const go=(url,label,cl='')=>`<a class="${cl}" href="#${esc(url)}" ${cl==='active'?'aria-current="page"':''}>${label}</a>`;
const icons=[
'M3 9L12 4l9 5H3zm2 2v7m5-7v7m4-7v7m5-7v7M3 21h18',
'M10 3h4v5l5 10a2 2 0 0 1-2 3H7a2 2 0 0 1-2-3l5-10V3zm-2 12h8',
'M3 7h7l2 2h9v11H3V7zm1-3h7l2 2h7',
'M4 5q4-2 8 1 4-3 8-1v14q-4-2-8 1-4-3-8-1V5zm8 1v14'];
const svg=path=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="${path}"/></svg>`;
const globe=svg('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0zM2 12h20M12 2c-7 6-7 14 0 20 7-6 7-14 0-20zM4 7h16M4 17h16');
const tag=(v)=>`<span class="tag">${t(kinds[v]||kinds.official)}</span>`;
const sources=(c,idx)=>`<a class="cite" target="_blank" rel="noopener" href="${esc(c.sources[idx].url)}">[${idx+1}] ${t(c.sources[idx].title)} ↗</a>`;
const linkCase=c=>'case/'+c.id;
const empty=(zh,en)=>`<p class="empty">${l(zh,en)}</p>`;

function card(c,resume=false){return go(linkCase(c)+(resume?'/'+(state.progress[c.id]?.at?.(-1)||0):''),`<div class="plate"><img src="assets/icons/${c.id}.svg" alt=""><span>${c.id}</span></div><div class="cardbody"><small>${c.year} · ${t(c.country)}</small><h3>${t(c.title)}</h3><div class="alternate" lang="${state.locale==='zh'?'en':'zh'}">${c.title[state.locale==='zh'?'en':'zh']}</div><p>${t(c.summary)}</p><div class="cardmeta">${t(categories[c.category])} · ${t(c.status)}</div></div>`,'card')}
const cards=(arr,resume=false)=>`<div class="cards">${arr.map(c=>card(c,resume)).join('')}</div>`;
const heading=(title,side='')=>`<div class="sectionhead"><h2>${title}</h2>${side}</div>`;
const ids=arr=>arr.map(id=>cases.find(c=>c.id===id)).filter(Boolean);
const search=(q='')=>`<form class="search" id="search"><span aria-hidden="true">⌕</span><input name="q" value="${esc(q)}" aria-label="${l('搜索档案','Search dossiers')}" placeholder="${l('搜索案件、国家或关键词…','Search cases, countries or keywords…')}"><button>${l('搜索','Search')}</button></form>`;
function home(){return `<section class="hero"><div class="heromap"></div><div class="herotext"><div class="eyebrow"><i></i> WORLD CASE ARCHIVE</div><h1>${l('世界案件档案馆','World Case Archive')}</h1><h2>${l('走进档案，接近事实。','Explore the record. Understand the evidence.')}</h2><p>${l('从全球真实案件出发，沿时间线阅读记录，在互动调查中检验证据。','Explore real cases across the world. Trace their timelines and examine the evidence in the investigation lab.')}</p>${go('explore',globe+l('进入全球探索','Explore the world'),'primary')}</div><div class="mapcaption">WCA &nbsp; / &nbsp; ${l('世界案件分布图','WORLD CASE ATLAS')}</div></section><div class="finder">${search()}${go('about',l('如何使用档案馆','How to use the archive'),'textlink')}</div>${heading(l('按分类探索','Explore by category'))}<div class="categories">${categories.map((v,i)=>go('library?cat='+i,svg(icons[i])+`<span>${t(v)}</span><small>${String(cases.filter(c=>c.category===i).length).padStart(2,'0')}</small>`)).join('')}</div>${heading(l('精选档案','Featured dossiers'),go('library',l('查看全部档案','View all dossiers'),'textlink'))}${cards([cases[1],cases[3],cases[5]])}${heading(l('最近浏览','Recently viewed'))}${state.history.length?cards(ids(state.history).slice(0,3),true):empty('打开案件后，可在这里继续阅读。','Open a dossier to continue reading here.')}`}
let params,page,id,tab,choice=null,submitted=false;
const countries=[bi('美国','United States'),bi('日本','Japan'),bi('法国','France'),bi('意大利','Italy'),bi('英国','United Kingdom')];
const countryIDs=[[1,2,4,5],[3],[6],[6],[7]];
const number=c=>Number(c.id.slice(-3));
const group=c=>[0,1,1,2,0,3,0][number(c)-1];
const statuses=[bi('已有司法记录','Judicial record'),bi('身份未确认','Identity unresolved'),bi('作品待追回','Works missing'),bi('作品已追回','Work recovered')];
const related=[[0,3],[1],[2,1,3],[2,1],[2,3],[3,2],[2,3]];
const norm=s=>s.toLowerCase().replace(/\s+/g,'');
function matches(c){const val=k=>params.get(k)||'',ct=val('region'),dec=val('decade'),cat=val('cat'),st=val('status');
const corpus=[c.id,c.year,c.title,c.country,c.region,c.status,...related[number(c)-1].map(i=>categories[i]),...countries.filter((_,i)=>countryIDs[i].includes(number(c)))].flatMap(x=>typeof x==='string'?[x]:[x.zh,x.en]).join(' ');
return norm(corpus).includes(norm(val('q')))&&(cat===''||c.category===Number(cat))&&(ct===''||countryIDs[Number(ct)]?.includes(number(c)))&&(!dec||Math.floor(parseInt(c.year)/10)*10===Number(dec))&&(st===''||group(c)===Number(st))}
function filter(k,title,values){return `<label>${title}<select data-filter="${k}"><option value="">${l('全部','All')}</option>${values.map(([v,n])=>`<option value="${v}" ${params.get(k)===String(v)?'selected':''}>${n}</option>`).join('')}</select></label>`}
const opts=arr=>arr.map((v,i)=>[i,t(v)]);
function library(map=false){const found=cases.filter(matches);return `<div class="eyebrow"><i></i> ${map?l('世界地图','WORLD ATLAS'):l('档案索引','DOSSIER INDEX')}</div><h1>${t(nav[page])}</h1>${map?atlas():search(params.get('q')||'')}<div class="filters">${filter('cat',l('分类','Category'),opts(categories))}${filter('region',l('国家与地区','Region'),opts(countries))}${map?'':filter('decade',l('年代','Decade'),[...new Set(cases.map(c=>Math.floor(parseInt(c.year)/10)*10))].sort().map(d=>[d,d+l(' 年代','s')]))+filter('status',l('状态','Status'),opts(statuses))}${go(page,l('清除筛选','Clear filters'),'textlink')}</div>${heading(l('关联档案','Matching dossiers'),`<small>${found.length} / ${cases.length}</small>`)}${found.length?cards(found):empty('没有符合条件的案件。请调整筛选或关键词。','No cases match. Change your filters or search terms.')}`}
function atlas(){const pts=[[23,37],[87,38],[51,30],[53,32],[49,26]];return `<div class="atlas"><img src="assets/map/world.svg" alt="${l('世界地图示意','Schematic world map')}">${countries.map((c,i)=>`<button class="pin pin-${i}" style="left:${pts[i][0]}%;top:${pts[i][1]}%" data-pin="${i}" aria-pressed="${params.get('region')===String(i)}" aria-label="${t(c)}" title="${t(c)}">${['US','JP','FR','IT','UK'][i]}</button>`).join('')}</div>`}
function section(c,i){
const prose=(title,body,kind='official')=>`<h3>${title}</h3>${tag(kind)}<p>${t(body)}</p>`;
const refList=c.sources.map((_,i)=>sources(c,i)).join(' ');
if(i===0)return prose(l('案件概览','Case overview'),c.summary)+prose(l('历史背景','Historical background'),c.background)+prose(l('人物与机构','People and institutions'),c.people)+refList;
if(i===1)return `<ol class="timeline">${c.timeline.map(e=>`<li><b>${e.date}</b> ${tag(e.kind||'official')}<p>${t(e.text)}</p>${sources(c,e.source)}</li>`).join('')}</ol>`;
if(i===2)return c.evidence.map(e=>`<details><summary>${t(e.title)} ${tag(e.kind)}</summary><p>${t(e.text)}</p>${sources(c,e.source)}</details>`).join('');
if(i===3)return prose(l('调查经过','Investigation'),c.investigation)+prose(l('官方结果或当前状态','Outcome or current status'),c.outcome)+refList+'<h3>'+l('仍未解决的问题','Open questions')+'</h3>'+tag('unknown')+'<ul>'+c.unknowns.map(v=>'<li>'+t(v)+'</li>').join('')+'</ul>';
return c.sources.map((s,i)=>`<article class="source"><small>${typeof s.org==='object'?t(s.org):s.org}</small><h3>${sources(c,i)}</h3><p>${[t(s.supports),t(s.type),s.lastVerified&&l('核验日期','Checked')+' '+s.lastVerified,t(s.imageRights)].filter(Boolean).join(' · ')}</p><p>${l('相关记录','Referenced records')} · ${[...c.timeline.filter(e=>e.source===i).map(e=>e.date),...c.evidence.filter(e=>e.source===i).map(e=>t(e.title))].join(' / ')||t(c.title)}</p></article>`).join('')}
function dossier(c){const seen=Array.isArray(state.progress[c.id])?state.progress[c.id]:[];
if(seen.at(-1)!==tab)save('progress',{...state.progress,[c.id]:[...seen.filter(v=>v!==tab),tab]});
if(state.history[0]!==c.id)save('history',[c.id,...state.history.filter(v=>v!==c.id)]);
return `${go('library','‹ '+t(nav.library),'textlink')}<div class="cover"><div><div class="eyebrow">${c.id} · ${c.year}</div><h1>${t(c.title)}</h1><p>${t(c.region)} · ${t(categories[c.category])} · ${t(c.status)}</p>${go('lab/'+c.id,l('进入互动调查','Enter investigation lab'),'primary')} <button id="favorite" aria-pressed="${state.favorites.includes(c.id)}">${state.favorites.includes(c.id)?l('已收藏','Saved'):l('收藏案件','Save dossier')}</button></div><img src="assets/icons/${c.id}.svg" alt=""></div><nav class="tabs" aria-label="${l('档案区块','Dossier sections')}">${sections.map((v,i)=>go(linkCase(c)+'/'+i,t(v),i===tab?'active':'')).join('')}</nav><section class="paper"><h2>${t(sections[tab])}</h2>${section(c,tab)}</section>`}
function lab(c){const task=c.task;return `${go(linkCase(c),'‹ '+t(c.title),'textlink')}<div class="eyebrow labtitle">${c.id} / ${l('公开资料复盘','PUBLIC RECORD REVIEW')}</div><h1>${l('互动调查室','Investigation lab')}</h1><p>${l('约 2 分钟 · 阅读资料，选择有来源支持的判断。','About 2 minutes · Read the record and select the conclusion it supports.')}</p><div class="paper"><details class="lab-records"><summary>${l('查看本案资料','Consult the case record')}</summary>${c.evidence.map(e=>`<div class="source"><strong>${t(e.title)}</strong><p>${t(e.text)}</p>${sources(c,e.source)}</div>`).join('')}</details><h2>${t(task.question)}</h2><form id="task"><fieldset ${submitted?'disabled':''}><legend>${l('选择一项','Choose one')}</legend>${task.options.map((v,i)=>`<label class="answer"><input type="radio" required name="choice" value="${i}" ${choice===i?'checked':''}>${t(v)}</label>`).join('')}</fieldset>${submitted?'':`<button class="primary" ${choice===null?'disabled':''}>${l('提交判断','Submit answer')}</button>`}</form>${submitted?`<div role="status"><h3>${choice===task.answer?l('判断正确','Correct'):l('再看一遍资料','Review the record')}</h3><p>${t(task.explanation)}</p>${sources(c,task.source)}<p><button id="retry">${l('重新尝试','Try again')}</button> ${go('mine',t(nav.mine),'textlink')}</p></div>`:''}</div>`}
function mine(){const list=(name,items,resume=false)=>heading(name)+(items.length?cards(items,resume):empty('暂无记录。','No records yet.'));
return `<h1>${t(nav.mine)}</h1><p>${l('当前语言 · 简体中文','Current language · English')}</p>${list(l('收藏案件','Saved dossiers'),ids(state.favorites))}${list(l('最近浏览','Recently viewed'),ids(state.history),true)}${heading(l('阅读进度','Reading progress'))}${state.history.length?ids(state.history).map(c=>`<p>${go(linkCase(c),t(c.title),'textlink')} · ${state.progress[c.id]?.length||0}/${sections.length}</p>`).join(''):empty('打开档案即可记录进度。','Open a dossier to record progress.')}${heading(l('调查记录','Investigation records'))}${cases.some(c=>state.challengeResults[c.id])?cases.filter(c=>state.challengeResults[c.id]).map(c=>`<p>${go('lab/'+c.id,t(c.title),'textlink')} · ${state.challengeResults[c.id]?.passed?l('已完成','Completed'):l('可重试','Retry available')}</p>`).join(''):empty('提交任务后，结果显示在这里。','Submitted tasks appear here.')}<button id="clear">${l('清空本地记录','Clear local records')}</button>`}
function about(){return `<h1>${t(nav.about)}</h1><section class="paper"><h2>${l('如何使用档案馆','Using the archive')}</h2><p>${l('从全球地图或档案库选择案件，查看时间线，展开证据并核对出处。进入互动调查，根据记录提交判断。收藏与阅读进度保存在当前浏览器。','Choose a case from the atlas or library. Follow its timeline, expand evidence cards and check their sources. Enter the lab to assess a conclusion. Bookmarks and reading progress stay in this browser.')}</p><h2>${l('来源与编辑方法','Sources and editorial method')}</h2><p>${l('优先采用法院、警方和监管机构记录，其次参考档案馆、博物馆、学术研究和有编辑审核的报道。历史材料可能缺失，裁决、争议与未知问题分别标注。未破案件只考查公开记录能支持的判断。','Court, police and regulatory records take priority, followed by archives, museums, scholarship and edited reporting. Records may be incomplete. Verdicts, disputes and open questions are distinguished. Unsolved cases ask what public evidence supports.')}</p>${Object.entries(kinds).map(([k],i)=>'<p>'+tag(k)+' '+l(['可由可靠来源直接核实。','机构正式记载的调查或裁决。','可靠研究之间存在分歧。','现有证据不足以确认某项说法。','公开资料无法回答。'][i],['Directly supported by reliable sources.','A finding or act recorded by an institution.','Reliable historical interpretations differ.','Insufficient evidence to verify a claim.','Available public records leave a question open.'][i])+'</p>').join('')}<h2>${l('图像与使用范围','Illustrations and scope')}</h2><p>${l('本版使用示意图。历史图片须登记来源和许可。本项目用于历史教育，不能代替法律结论或专业调查。外部原文需要联网。','The illustrations are schematic. Historical images require attribution and licensing records. This educational archive cannot substitute for legal findings or professional investigations. Original source links require internet access.')}</p></section>`}
function render(){const [path,query]=location.hash.slice(1).split('?');[page,id]=path.split('/');page=page||'home';params=new URLSearchParams(query);tab=Number(path.split('/')[2]||0);if(!Number.isInteger(tab)||tab<0||tab>=sections.length)tab=0;
document.documentElement.lang=state.locale==='zh'?'zh-CN':'en';
const current=['lab','case'].includes(page)?'library':page;
document.querySelector('header').innerHTML=`${go('home',svg(icons[0])+'<strong>WCA</strong>','brand')}<nav>${Object.entries(nav).map(([k,v])=>go(k,t(v),current===k?'active':'')).join('')}</nav><button id="lang" aria-label="${l('Switch to English','切换到中文')}">${globe} ${l('English','中文')}</button>`;
const c=cases.find(v=>v.id===id);
main.innerHTML=page==='home'?home():page==='library'||page==='explore'?library(page==='explore'):page==='about'?about():page==='mine'?mine():c&&page==='case'?dossier(c):c&&page==='lab'?lab(c)+flow(c)+chronology(c,sources)+classification(c,sources):empty('找不到这份档案。','Dossier not found.')+go('home',t(nav.home));
document.title=(c?t(c.title):t(nav[page]))+' · WCA';document.querySelector('footer').innerHTML='<strong>WCA</strong> WORLD CASE ARCHIVE '+go('about',t(nav.about),'textlink')}
function changeFilter(k,v){if(v==='')params.delete(k);else params.set(k,v);location.hash=page+'?'+params}
document.addEventListener('change',e=>{if(e.target.dataset.filter)changeFilter(e.target.dataset.filter,e.target.value);if(e.target.name==='choice'){choice=Number(e.target.value);document.querySelector('#task button').disabled=false}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='search'){const q=new FormData(e.target).get('q').trim();if(page==='library')changeFilter('q',q);else location.hash='library?q='+encodeURIComponent(q)}
if(e.target.id==='classification'){classify(cases.find(v=>v.id===id),e.target);render();document.querySelector('#classification-retry').focus()}
if(e.target.id==='task'&&choice!==null){const c=cases.find(v=>v.id===id);submitted=true;save('challengeResults',{...state.challengeResults,[id]:{...state.challengeResults[id],choice,passed:choice===c.task.answer||!!state.challengeResults[id]?.passed}});render()}});
document.addEventListener('click',e=>{const el=e.target.closest('button');if(!el)return;
if(el.dataset.move||el.dataset.order){
 const at=Number(el.dataset.at)+Number(el.dataset.move);
 moveRecord(el,cases.find(v=>v.id===id));render();
 const row=el.dataset.move?document.querySelector('.sequence ol li:nth-child('+(at+1)+')'):null;
 const next=row?.querySelector('[data-move="'+el.dataset.move+'"]:enabled')||row?.querySelector('button:enabled')||document.querySelector('[data-order]');
 next?.focus();
}
if(el.id==='lang'){
 const draft=document.querySelector('#search input')?.value;
 const classifications=[...document.querySelectorAll('#classification select')].map(el=>el.value);
 save('locale',state.locale==='zh'?'en':'zh');render();
 if(draft!==undefined)document.querySelector('#search input').value=draft;
 document.querySelectorAll('#classification select').forEach((select,i)=>select.value=classifications[i]||'');
 document.querySelector('#lang').focus();
}
if(el.dataset.pin!==undefined)changeFilter('region',el.dataset.pin);
if(el.id==='favorite'){save('favorites',state.favorites.includes(id)?state.favorites.filter(v=>v!==id):[...state.favorites,id]);render();document.querySelector('#favorite').focus()}
if(el.id==='classification-retry'){resetClassification(id);render();document.querySelector('#classification select').focus()}
if(el.id==='retry'){choice=null;submitted=false;render();document.querySelector('.answer input').focus()}
if(el.id==='clear'&&confirm(l('清空收藏、历史、进度和语言选择？','Clear bookmarks, history, progress and language preference?'))){clear();render()}});
window.addEventListener('hashchange',()=>{resetClassification(id);choice=null;submitted=false;render();main.focus({preventScroll:true});window.scrollTo(0,0)});render();







