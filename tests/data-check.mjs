import assert from 'node:assert/strict';
import {casesA} from '../cases-a.js';
import {casesB} from '../cases-b.js';
const cases=[...casesA,...casesB];
assert.equal(new Set(cases.map(c=>c.id)).size,7);
function bilingual(v){for(const lang of ['zh','en'])assert.ok(typeof v?.[lang]==='string'&&v[lang].trim())}
for(const c of cases){
 for(const key of ['title','country','region','status','summary','background','people','investigation','outcome'])bilingual(c[key]);
 assert.ok(c.category>=0&&c.category<4);
 assert.ok(c.timeline.length>=3&&c.evidence.length>=3&&c.unknowns.length>=2);
 c.unknowns.forEach(bilingual);
 for(const e of [...c.evidence,...c.timeline]){bilingual(e.text);assert.ok(c.sources[e.source]);if(e.title)bilingual(e.title)}
 for(const s of c.sources){bilingual(s.title);assert.equal(new URL(s.url).protocol,'https:')}
 const task=c.task;bilingual(task.question);bilingual(task.explanation);task.options.forEach(bilingual);assert.ok(c.sources[task.source]&&task.options[task.answer])
}
console.log('PASS: seven unique dossiers, bilingual fields, source references and task answers.')
