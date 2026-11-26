// Run in Node 22+ against a dedicated Chrome debugging session and local server.
import assert from 'node:assert/strict';
import {casesA} from '../cases-a.js';
import {casesB} from '../cases-b.js';
const all=[...casesA,...casesB];
const origin=process.argv[2]||'http://127.0.0.1:4173';
const endpoint=process.argv[3]||'http://127.0.0.1:9337';
const target=await (await fetch(endpoint+'/json/new?about:blank',{method:'PUT'})).json();
const ws=new WebSocket(target.webSocketDebuggerUrl);
await new Promise(resolve=>ws.onopen=resolve);
const pending=new Map(),errors=[],external=[],failed=[];
let seq=0,dialog=false,acceptDialog=false;
ws.onmessage=({data})=>{const msg=JSON.parse(data);
 if(msg.id){const [ok,fail]=pending.get(msg.id);pending.delete(msg.id);msg.error?fail(Error(msg.error.message)):ok(msg.result)}
 if(msg.method==='Network.responseReceived'&&msg.params.response.status>=400)failed.push(msg.params.response.url);
 if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails);
 if(msg.method==='Network.requestWillBeSent'&&/^https?:/.test(msg.params.request.url)&&!msg.params.request.url.startsWith(origin+'/'))external.push(msg.params.request.url);
 if(msg.method==='Page.javascriptDialogOpening'){dialog=true;call('Page.handleJavaScriptDialog',{accept:acceptDialog})}
};
function call(method,params={}){return new Promise((ok,fail)=>{const id=++seq;pending.set(id,[ok,fail]);ws.send(JSON.stringify({id,method,params}))})}
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function run(expression){const r=await call('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function waitFor(expr){for(let i=0;i<100;i++){if(await run(expr))return;await delay(50)}throw Error('Timed out: '+expr+' '+JSON.stringify(errors))}
const click=async selector=>{await run('document.querySelector('+JSON.stringify(selector)+').click()');await delay(50)};
async function route(path){await run('location.hash='+JSON.stringify(path));await delay(65)}
const count=()=>run("document.querySelectorAll('.card').length");
try{
for(const m of ['Page','Network','Runtime'])await call(m+'.enable');
await call('Page.navigate',{url:origin});await waitFor("document.querySelector('.hero')");
assert.equal(await run('document.documentElement.lang'),'zh-CN');
await click('.hero .primary');assert.equal(await count(),7);
for(const [i,n] of [4,1,1,1,1].entries()){await click('[data-pin="'+i+'"]');assert.equal(await count(),n)}
await click('header a[href="#library"]');assert.equal(await count(),7);
async function filter(k,v){await run(`{let el=document.querySelector('[data-filter="${k}"]');el.value='${v}';el.dispatchEvent(new Event('change',{bubbles:true}))}`);await delay(60)}
await filter('cat','2');assert.equal(await count(),4);await filter('region','1');assert.equal(await count(),1);
await click('.filters a');await filter('decade','1960');assert.equal(await count(),2);
await click('.filters a');await filter('status','3');assert.equal(await count(),1);
for(const [q,n] of [['蒙娜丽莎',1],['  db. nonexistent  ',0],['  MaDoFF  ',1]]){await route('library');await run(`document.querySelector('[name=q]').value=${JSON.stringify(q)};document.querySelector('#search').requestSubmit()`);await delay(65);assert.equal(await count(),n)}
for(const lang of ['zh','en']){
if(lang==='en')await click('#lang');
for(const c of all){
 await route('case/'+c.id);assert.equal(await run("document.querySelector('h1').textContent"),c.title[lang]);
 if(c===all[0]&&lang==='zh')await click('#favorite');
 for(let i=1;i<5;i++){await click('.tabs a:nth-child('+(i+1)+')');if(i===2){await click('summary');assert.ok(await run("document.querySelector('details').open"))}
 assert.ok(await run("document.querySelector('.paper .cite')?.href.startsWith('https://')"))}
 await click('.cover .primary');assert.ok(await run("document.querySelector('#task button').disabled"));
 for(const answer of [(c.task.answer+1)%c.task.options.length,c.task.answer]){
 await click('input[value="'+answer+'"]');await click('#task button');
 assert.ok(await run("document.querySelector('[role=status]').textContent.includes("+JSON.stringify(c.task.explanation[lang])+")"));
 if(answer!==c.task.answer)await click('#retry')}
}}
for(const cid of ['WCA-001','WCA-003','WCA-005','WCA-006','WCA-007']){
 await route('lab/'+cid);
 const n=await run("document.querySelectorAll('.sequence [data-move]').length/2");
 for(let end=n-1;end>0;end--){for(let i=0;i<end;i++)await click('[data-at="'+i+'"][data-move="1"]')}
 await click('[data-order=check]');assert.equal(await run("document.querySelector('.sequence [role=status]').textContent"),'Correct sequence.');
 await click('[data-order=reset]');if(cid==='WCA-005'){await click('.flow summary');assert.ok(await run("document.querySelector('.flow details').open"))}
}
for(const cid of ['WCA-002','WCA-004']){
 await route('lab/'+cid);
 const answers=cid==='WCA-002'?['fact','official','claim','unknown']:['fact','unknown'];
 await run(`Array.from(document.querySelectorAll('#classification select')).forEach((el,i)=>el.value=${JSON.stringify(answers)}[i]);document.querySelector('#classification').requestSubmit()`);
 assert.equal(await run("document.querySelector('#classification [role=status]').textContent"),answers.length+' / '+answers.length+' correct');
 await click('#classification-retry');assert.ok(await run("document.activeElement.matches('#classification select')"));
}
await call('Page.reload');await waitFor("document.querySelector('#task')");await route('mine');assert.equal(await run("document.documentElement.lang"),'en');
assert.deepEqual(await run("['favorites','history','progress','challengeResults'].map(k=>Object.keys(JSON.parse(localStorage.getItem('wca.'+k))).length)"),[1,7,7,7]);
await click('#clear');assert.ok(dialog);assert.equal(await run("JSON.parse(localStorage.getItem('wca.favorites')).length"),1);
await route('explore');
await call('Page.bringToFront');
await call('Emulation.setFocusEmulationEnabled',{enabled:true});
assert.ok(await run("document.querySelector('.pin').focus();document.activeElement.matches('.pin')"));
for(const type of ['rawKeyDown','keyUp'])await call('Input.dispatchKeyEvent',{type,key:' ',code:'Space',windowsVirtualKeyCode:32,nativeVirtualKeyCode:32});
await waitFor("document.querySelector('.pin').getAttribute('aria-pressed')==='true'");assert.equal(await count(),4);
for(const width of [1440,768,375]){await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
for(const path of ['home','explore','library','case/WCA-004','case/WCA-004/4','lab/WCA-004','mine','about']){await route(path);assert.ok(await run('document.documentElement.scrollWidth<=innerWidth'),width+' overflow '+path)}}
await route('mine');acceptDialog=true;await click('#clear');assert.equal(await run('document.documentElement.lang'),'zh-CN');
assert.ok(await run("['favorites','history','progress','challengeResults'].every(k=>!Object.keys(JSON.parse(localStorage.getItem('wca.'+k))).length)"));
await run("localStorage.setItem('wca.history','broken');localStorage.setItem('wca.progress','[]')");await call('Page.reload');await waitFor("document.querySelector('#clear')");
await route('case/WCA-999');assert.ok(await run("document.querySelector('.empty')"));
assert.equal(errors.length,0,JSON.stringify(errors));assert.deepEqual(external,[]);assert.deepEqual(failed,[]);
if(process.env.WCA_QA_IMAGE){
 const {writeFile}=await import('node:fs/promises');
 await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await route('home');await waitFor("[...document.images].every(img=>img.complete && img.naturalWidth)");
 const capture=await call('Page.captureScreenshot',{format:'png'});
 await writeFile(process.env.WCA_QA_IMAGE,Buffer.from(capture.data,'base64'));
}
console.log('PASS: navigation, search, filters, map, seven bilingual dossiers and labs, feedback/retry, persistence, confirmation, three viewport widths and local-only requests.');
}finally{ws.close();await fetch(endpoint+'/json/close/'+target.id)}







