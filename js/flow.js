import {l} from './state.js';
export function flow(c){if(c.id!=='WCA-005')return '';
 return `<section class="paper sequence"><h2>${l('庞氏骗局原理示意','How a Ponzi scheme works')}</h2><p>${l('教学概念图，不代表真实账户流水。展开每个阶段查看资金的来源与用途。','Teaching diagram only, not actual account records. Expand each stage to trace the source and use of funds.')}</p><div class="flow">${[
 [l('新投资者','New investors'),l('新客户交入本金。','New clients contribute principal.')],
 [l('资金汇集','Funds collected'),l('资金由经营者控制。','The operator controls the contributions.')],
 [l('支付早期投资者','Earlier investors paid'),l('部分新资金被作为收益付给早期客户。','Some incoming principal is paid to earlier clients as apparent returns.')]
 ].map(([a,b],i)=>`<details><summary>${i+1}. ${a}</summary><p>${b}</p></details>`).join('')}</div></section>`}
