export const bi=(zh,en)=>({zh,en});
export const categories=[bi('刑事案件','Criminal Cases'),bi('悬案与失踪事件','Unsolved Cases & Disappearances'),bi('重大盗窃与诈骗案件','Major Thefts & Fraud'),bi('历史著名案件','Historic Cases')];
export const kinds={fact:bi('已证实事实','Verified Fact'),official:bi('官方调查或司法记录','Official Record'),disputed:bi('历史争议','Historical Dispute'),claim:bi('未证实说法','Unverified Claim'),unknown:bi('仍未知','Unknown / Unresolved')};
const defaults={favorites:[],history:[],progress:{},challengeResults:{}};
function read(key,initial){
 try{
 const value=JSON.parse(localStorage.getItem('wca.'+key));
 if(Array.isArray(initial))return Array.isArray(value)?value.filter(v=>typeof v==='string'):[];
 return value && typeof value==='object' && !Array.isArray(value)?value:{};
 }catch{return initial}
}
export const state=Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,read(k,v)]));
try{state.locale=localStorage.getItem('wca.locale')==='en'?'en':'zh'}catch{state.locale='zh'}
export function save(k,v){state[k]=v;try{localStorage.setItem('wca.version','1');localStorage.setItem('wca.'+k,k==='locale'?v:JSON.stringify(v))}catch{}}
export function clear(){for(const [k,v] of Object.entries(defaults))save(k,structuredClone(v));save('locale','zh')}
export const t=o=>o?.[state.locale]??'';
export const l=(zh,en)=>t(bi(zh,en));
