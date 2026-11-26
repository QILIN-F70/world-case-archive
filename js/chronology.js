import {l,t,state,save} from './state.js';
let caseId='',order=[],checked=false;
export function chronology(c,sourceLink){
 if(!['WCA-001','WCA-003','WCA-005','WCA-006','WCA-007'].includes(c.id))return '';
 // Use unambiguous milestones only. Overlapping date ranges are excluded.
 const indices=c.id==='WCA-006'?[0,2,3]:c.id==='WCA-007'?[0,1,3]:c.timeline.map((_,i)=>i);
 if(caseId!==c.id){caseId=c.id;order=[...indices].reverse();checked=false}
 const correct=order.every((v,i)=>v===indices[i]);
 const events=order.map((key,i)=>{const e=c.timeline[key];return `<li><div>${t(e.text)}${checked?'<br>'+e.date+' · '+sourceLink(c,e.source):''}</div><div><button type="button" data-move="-1" data-at="${i}" ${!i||checked?'disabled':''} aria-label="${l('上移','Move up')} ${i+1}">↑</button><button type="button" data-move="1" data-at="${i}" ${i===order.length-1||checked?'disabled':''} aria-label="${l('下移','Move down')} ${i+1}">↓</button></div></li>`}).join('');
 return `<section class="paper sequence"><h2>${l('重建事件顺序','Reconstruct the sequence')}</h2><p>${l('用上下按钮将这些记录排成时间顺序。','Use the up and down buttons to arrange the records chronologically.')}</p><ol>${events}</ol>${checked?`<p role="status">${correct?l('顺序正确。','Correct sequence.'):l('对照下列日期与出处，再试一次。','Compare the dates and sources, then try again.')}</p><ol>${indices.map(i=>'<li>'+c.timeline[i].date+' · '+t(c.timeline[i].text)+'</li>').join('')}</ol><button data-order="reset">${l('重新排序','Try again')}</button>`:`<button data-order="check">${l('核对顺序','Check order')}</button>`}</section>`
}
export function moveRecord(button,c){if(button.dataset.move){const at=Number(button.dataset.at),other=at+Number(button.dataset.move);if(other>=0&&other<order.length)[order[at],order[other]]=[order[other],order[at]]}
 if(button.dataset.order==='reset')caseId='';
 if(button.dataset.order==='check'){checked=true;const result=order.every((v,i)=>!i||order[i-1]<v);save('challengeResults',{...state.challengeResults,[c.id]:{...state.challengeResults[c.id],sequence:result,passed:result||!!state.challengeResults[c.id]?.passed}})}
}

