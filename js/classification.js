import {kinds,l,t,save,state} from './state.js';

const sessions = new Map();

function records(c) {
  if (c.id === 'WCA-002') {
    return [
      {text:l('航班在 1971 年遭到劫持。','The flight was hijacked in 1971.'), kind:'fact', source:0,
        note:l('FBI 的案情记录确认了事件。','The FBI case summary confirms the event.')},
      {text:l('1980 年发现的部分钞票与赎金号码匹配。','Some bills found in 1980 matched the ransom serial numbers.'), kind:'official', source:0,
        note:l('这是 FBI 记录的实物线索。它能把钞票与赎金联系起来。','The FBI documented this physical lead linking the bills to the ransom.')},
      {text:l('劫机者未能在跳伞后生还，是调查中提出过的假说。','The hijacker may not have survived the jump, a hypothesis considered in the investigation.'), kind:'claim', source:0,
        note:l('FBI 的综述提到这种可能性。现有公开材料仍未确定他的下落。','The FBI summary discusses this possibility. The public record leaves his fate unresolved.')},
      {text:l('劫机者的真实身份。','The hijacker’s real identity.'),kind:'unknown',source:0,
        note:l('公开记录没有确认身份。','The public record does not establish his identity.')}
    ];
  }
  if (c.id === 'WCA-004') {
    return [
      {text:l('1990 年有 13 件作品失窃。','Thirteen works were stolen in 1990.'),kind:'fact',source:0,
        note:l('机构记录给出了失窃总数。','Institutional records document the total.')},
      {text:l('失窃作品现在的下落。','The present whereabouts of the stolen works.'),kind:'unknown',source:0,
        note:l('现有公开记录未确认作品下落。','Available public records leave the works’ whereabouts unresolved.')}
    ];
  }
  return [];
}

export function classification(c, sourceLink) {
  const items = records(c);
  if (!items.length) return '';
  const session = sessions.get(c.id);
  const choices = Object.keys(kinds).filter(k => items.some(item => item.kind === k));
  return `<section class="paper sequence"><h2>${l('给档案信息分类','Classify the records')}</h2><p>${l('按公开资料对每条信息的支持程度选择类别。','Classify each item by how it is supported in the public record.')}</p>
    <form id="classification"><ol>${items.map(({text,kind,source,note},i)=>`<li><label>${text}
      <select name="kind${i}" required ${session?'disabled':''}><option value="">${l('选择类别','Choose a category')}</option>${choices.map(k=>`<option value="${k}" ${session?.[i]===k?'selected':''}>${t(kinds[k])}</option>`).join('')}</select>
      </label>${session?`<p>${session[i]===kind?'✓':'×'} ${t(kinds[kind])} · ${note}</p>${sourceLink(c,source)}`:''}</li>`).join('')}</ol>
      ${session?`<p role="status">${items.filter((item,i)=>item.kind===session[i]).length} / ${items.length} ${l('项正确','correct')}</p><button type="button" id="classification-retry">${l('重新分类','Try again')}</button>`:`<button>${l('提交分类','Submit classifications')}</button>`}</form></section>`;
}

export function classify(c, form) {
  const items = records(c);
  const fields = new FormData(form);
  const answers = items.map((_, i)=>fields.get('kind'+i));
  const correct = items.every((item,i)=>item.kind===answers[i]);
  const previous = state.challengeResults[c.id];
  sessions.set(c.id, answers);
  save('challengeResults',{...state.challengeResults,[c.id]:{...previous,classification:correct,passed:correct||!!previous?.passed}});
}

export function resetClassification(id) {
  sessions.delete(id);
}

