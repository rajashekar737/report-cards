const subjects=[
 {name:'Telugu',mark:66,weighted:27},{name:'Hindi',mark:79,weighted:32},{name:'English',mark:73,weighted:30},
 {name:'Science',mark:70,weighted:28},{name:'Social Science',mark:71,weighted:29},{name:'Mathematics',mark:68,weighted:28}
];
function subjectLine(s){return `<div class="subject-line"><div class="subject-line-head"><span>${s.name}</span><span>${s.mark}/100</span></div><div class="thin-track"><span style="width:${s.mark}%"></span></div></div>`}
function subjectCard(s){return `<article class="subject-card"><h3>${s.name}</h3><div class="subject-score"><strong>${s.mark}</strong><span>/ 100 marks</span></div><div class="thin-track"><span style="width:${s.mark}%"></span></div><div class="weighted">Weighted points: <strong>${s.weighted}/40</strong></div></article>`}
document.querySelector('#overview-subjects').innerHTML=subjects.map(subjectLine).join('');
document.querySelector('#all-subjects').innerHTML=subjects.map(subjectCard).join('');
function activate(tab){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active-panel',p.id===tab));}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>activate(b.dataset.tab)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>activate(b.dataset.goto)));
