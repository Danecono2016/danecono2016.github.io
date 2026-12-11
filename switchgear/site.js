/* Switchgear project pages: shared script.
   1. NAV builds the [bracketed] menu at the top of each sub-page. To add a page: make a copy of any .html page,
      change its text, then add a line here. Sub-pages go in the third slot.
   2. ART draws the line drawings used in figures: <div class="art" data-art="genset"></div>.
      To use a photo instead, replace that div with <img src="images/your-photo.jpg" alt="...">.
   3. The interactive bus drawing, calculators and steps run only on pages that contain them. */
{
const NAV=[
 ['../','Home'],
 ['../#work','Selected Work'],
 ['index.html','27.6 kV Retrofit'],
 ['bus-layout.html','Bus Layout & Hand Calcs'],
 ['transformer-interface.html','Transformer Interface'],
 ['../projects.html','Projects']
];
const here=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const $=id=>document.getElementById(id);

/* menu as a bracketed link row: [Home] - [Switchgear] - ... ; the current page is highlighted, not linked */
const side=$('side');
if(side){
 const item=([h,l])=>h===here?`<span class="here" aria-current="page">[${l}]</span>`:`<a href="${h}">[${l}]</a>`;
 let html=NAV.map(item).join(' - ');
 const grp=NAV.find(([h,,kids])=>kids&&(h===here||kids.some(k=>k[0]===here)));
 if(grp)html+=`<div class="sub">${grp[1]}: ${grp[2].map(item).join(' - ')}</div>`;
 side.innerHTML=html;
}

const S=(vb,inner)=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${inner}</svg>`;
const L='stroke="var(--line)" stroke-width="2"';
const ART={
 gear:()=>S('0 0 240 200',`<ellipse cx="120" cy="188" rx="96" ry="6" fill="var(--st2)"/><path d="M52 30h136l8-10H44z" fill="var(--st2)" ${L}/><rect x="56" y="30" width="128" height="152" fill="var(--st)" ${L}/><rect x="64" y="40" width="54" height="134" fill="#fff" ${L}/><rect x="122" y="40" width="54" height="134" fill="#fff" ${L}/>${[0,1,2,3].map(i=>`<line x1="72" y1="${52+i*7}" x2="110" y2="${52+i*7}" ${L}/><line x1="130" y1="${52+i*7}" x2="168" y2="${52+i*7}" ${L}/>`).join('')}<circle cx="112" cy="110" r="4" fill="var(--cu)"/><rect x="108" y="116" width="8" height="10" fill="var(--cu)"/><circle cx="128" cy="110" r="4" fill="var(--cu)"/><rect x="72" y="140" width="38" height="22" fill="var(--cu2)" stroke="var(--cu)"/><rect x="50" y="180" width="140" height="6" fill="var(--line)"/>`),
 bus:()=>S('0 0 240 180',`<rect x="30" y="20" width="180" height="140" fill="#fff" ${L}/>${[66,120,174].map(x=>`<rect x="${x-9}" y="36" width="18" height="108" rx="9" fill="var(--cu)"/>`).join('')}<rect x="44" y="62" width="152" height="9" rx="2" fill="var(--st2)"/><rect x="44" y="110" width="152" height="9" rx="2" fill="var(--st2)"/><path d="M66 12h54" stroke="var(--cu)" stroke-width="2"/><text x="93" y="10" font-size="9" text-anchor="middle" font-family="monospace">381</text>`),
 flange:()=>S('0 0 240 180',`<rect x="30" y="24" width="180" height="132" fill="var(--st)" ${L}/><rect x="62" y="56" width="116" height="68" fill="#fff" ${L}/>${Array.from({length:6},(_,i)=>`<rect x="${44+i*30}" y="34" width="6" height="12" rx="3" fill="var(--line)"/><rect x="${44+i*30}" y="134" width="6" height="12" rx="3" fill="var(--line)"/>`).join('')}${[86,120,154].map(x=>`<path d="M${x} 60 q8 16 0 30 q-8 14 0 30" fill="none" stroke="var(--cu)" stroke-width="5"/>`).join('')}`),
 genset:()=>S('0 0 240 180',`<ellipse cx="120" cy="156" rx="104" ry="6" fill="var(--st2)"/><rect x="18" y="60" width="204" height="92" fill="var(--st)" ${L}/><path d="M196 60v-30h12v30" fill="var(--st2)" ${L}/><path d="M202 24q6-10 0-16" fill="none" stroke="#777" stroke-width="2"/>${Array.from({length:7},(_,i)=>`<line x1="30" y1="${74+i*9}" x2="74" y2="${74+i*9}" ${L}/>`).join('')}<rect x="92" y="70" width="44" height="74" fill="#fff" ${L}/><rect x="146" y="70" width="44" height="74" fill="#fff" ${L}/><circle cx="130" cy="108" r="3" fill="var(--cu)"/><circle cx="152" cy="108" r="3" fill="var(--cu)"/>`),
 plan:()=>S('0 0 240 180',`<rect x="14" y="24" width="212" height="132" fill="#fff" ${L}/>${[[24,40,44,100,'Rad'],[74,40,74,60,'Engine'],[74,106,74,40,'Alt'],[154,40,30,56,'Fuel'],[154,102,30,44,'Batt'],[190,40,26,106,'HVAC']].map(([x,y,w,h,t])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${t==='Engine'||t==='Alt'?'var(--cu2)':'var(--st)'}" stroke="var(--line)"/><text x="${x+w/2}" y="${y+h/2+4}" font-size="10" text-anchor="middle" font-family="monospace">${t}</text>`).join('')}`),
 beam:()=>S('0 0 240 180',`<path d="M30 130l10-14h-20z" fill="var(--st2)" ${L}/><path d="M210 130l10-14h-20z" fill="var(--st2)" ${L}/><rect x="24" y="100" width="192" height="16" fill="var(--st)" ${L}/><path d="M30 116 Q120 150 210 116" fill="none" stroke="var(--cu)" stroke-width="2" stroke-dasharray="6 4"/>${[70,120,170].map(x=>`<path d="M${x} 50v40" stroke="var(--line)" stroke-width="2"/><path d="M${x-6} 82l6 10 6-10z" fill="var(--line)"/>`).join('')}`),
 lift:()=>S('0 0 240 180',`<ellipse cx="120" cy="166" rx="92" ry="5" fill="var(--st2)"/><rect x="40" y="40" width="160" height="14" fill="var(--st)" ${L}/><path d="M52 40v-18M188 40v-18M52 26h136" stroke="var(--line)" stroke-width="2" fill="none"/><path d="M60 54L180 140M180 54L60 140" stroke="var(--cu)" stroke-width="7"/><circle cx="120" cy="97" r="5" fill="#fff" ${L}/><rect x="40" y="140" width="160" height="12" fill="var(--st)" ${L}/><circle cx="60" cy="158" r="6" fill="var(--line)"/><circle cx="180" cy="158" r="6" fill="var(--line)"/><path d="M128 86l26-18" stroke="var(--line)" stroke-width="6"/>`),
 cost:()=>S('0 0 240 180',`<line x1="30" y1="150" x2="210" y2="150" ${L}/><rect x="58" y="40" width="48" height="110" fill="var(--st2)"/><rect x="134" y="53" width="48" height="97" fill="var(--cu)"/><g font-family="monospace" text-anchor="middle"><text x="82" y="32" font-size="13">100</text><text x="158" y="45" font-size="13">88</text><text x="82" y="168" font-size="11">before</text><text x="158" y="168" font-size="11">after</text></g>`),
 tube:()=>S('0 0 240 180',`<rect x="34" y="40" width="172" height="100" fill="#fff" ${L}/><path d="M34 40l20-20h172l-20 20M206 140l20-20V20" fill="var(--st)" ${L}/>${[70,120,170].map(x=>`<line x1="${x}" y1="40" x2="${x}" y2="140" stroke="var(--rule)"/>`).join('')}<path d="M34 156h172M34 151v10M206 151v10" stroke="var(--cu)" stroke-width="1.5"/><text x="120" y="174" font-size="11" text-anchor="middle" font-family="monospace">±0.5 mm</text>`),
 grad:()=>S('0 0 240 180',`<path d="M120 40l90 34-90 34-90-34z" fill="var(--title,#3f4549)"/><path d="M66 88v36q54 26 108 0V88l-54 20z" fill="var(--st2)" ${L}/><path d="M210 74v52" stroke="var(--cu)" stroke-width="3"/><circle cx="210" cy="130" r="6" fill="var(--cu)"/>`)
};
document.querySelectorAll('[data-art]').forEach(el=>{const f=ART[el.dataset.art];if(f)el.innerHTML=f()});

/* interactive bus drawing (bus-layout.html) */
const fig=$('fig');
if(fig){
 const svg=$('bus');
 const parts=[
  {id:'bus',name:'Covered bus',t:'Epoxy-covered copper, full round edges',d:'Pitch was held at 381 mm by the fixed width, so the 150 kV BIL margin came from insulation: epoxy coating and boots on the joints. Full round edges cut field concentration at the bar corners.',x:'Tin plated: utility spec, stable outdoors, cheaper than silver. 600 A continuous.'},
  {id:'pitch',name:'Phase pitch',t:'381 mm (15 in) phase centres',d:'150 kV BIL sets the air gap between phases and to ground. With the width locked to the old unit the pitch could not grow, so the bus was insulated instead.',x:'At this spacing a 45.5 kA peak fault pushes the bars apart at about 1.1 kN/m.'},
  {id:'supp',name:'Bus supports',t:'Supports sized for fault force',d:'17.5 kA symmetrical × 2.6 gives a 45.5 kA peak. Across 381 mm that is about 1.1 kN per metre of bus, which sets support spacing and strength.',x:'Try other currents and spacings in the hand calcs below.'},
  {id:'wall',name:'Enclosure',t:'11 ga steel, NEMA 3R, 1651 mm wide',d:'Same width, anchor pattern and height to the transformer as the 1980s unit. Polyester powder coat, rain shields on vents, filtered louvers, anti-condensation roof coating and heaters on a humidistat.',x:'Wall to phase A: 394 mm. About 2,300 kg shipped; 16 kN per lifting eye with a 45° sling.'}
 ];
 let cur='bus';
 const draw=()=>{
  const W=fig.clientWidth,H=fig.clientHeight;if(!W)return;const small=W<480;
  const mx=small?22:56,top=small?64:78,bot=small?64:72,bw=W-2*mx,s=bw/1651,bh=H-top-bot;
  const xs=[394,775,1156].map(m=>mx+m*s),bar=Math.max(14,Math.min(30,67*s)),y0=top+bh*.1,y1=top+bh*.9,sy=[top+bh*.25,top+bh*.75];
  const arrow=(x1,x2,y,lab,id)=>`<g class="hit" data-p="${id}" tabindex="0" role="button" aria-label="${lab}"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--cu)" stroke-width="2" marker-start="url(#ah)" marker-end="url(#ah)"/><rect class="sel" x="${Math.min(x1,x2)-4}" y="${y-22}" width="${Math.abs(x2-x1)+8}" height="34" fill="transparent"/><text x="${(x1+x2)/2}" y="${y-8}" text-anchor="middle">${lab}</text></g>`;
  let h=`<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z" fill="var(--cu)"/></marker><pattern id="hat" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--st2)" stroke-width="2"/></pattern></defs>`;
  h+=`<g class="hit" data-p="wall" tabindex="0" role="button" aria-label="Enclosure"><rect x="${mx-8}" y="${top-8}" width="${bw+16}" height="${bh+16}" fill="url(#hat)" ${L}/><rect x="${mx}" y="${top}" width="${bw}" height="${bh}" fill="#fff" ${L}/><rect class="sel" x="${mx-12}" y="${top-12}" width="${bw+24}" height="${bh+24}" fill="none"/></g>`;
  h+=`<g class="hit" data-p="supp" tabindex="0" role="button" aria-label="Bus supports">${sy.map(y=>`<rect x="${xs[0]-bar*1.6}" y="${y-8}" width="${xs[2]-xs[0]+bar*3.2}" height="16" rx="3" fill="var(--st2)"/>`).join('')}<rect class="sel" x="${xs[0]-bar*1.6-5}" y="${sy[0]-13}" width="${xs[2]-xs[0]+bar*3.2+10}" height="${sy[1]-sy[0]+26}" fill="none"/></g>`;
  h+=`<g class="hit" data-p="bus" tabindex="0" role="button" aria-label="Covered bus">${xs.map((x,i)=>`<rect x="${x-bar/2-3}" y="${y0-3}" width="${bar+6}" height="${y1-y0+6}" rx="${bar/2+3}" fill="var(--cu2)" stroke="var(--cu)"/><rect x="${x-bar/2}" y="${y0}" width="${bar}" height="${y1-y0}" rx="${bar/2}" fill="var(--cu)"/><text x="${x}" y="${top+bh+24}" text-anchor="middle" font-weight="bold">${'ABC'[i]}</text>`).join('')}<rect class="sel" x="${xs[0]-bar}" y="${y0-8}" width="${xs[2]-xs[0]+bar*2}" height="${y1-y0+16}" fill="none"/></g>`;
  h+=arrow(xs[0],xs[1],top-28,small?'381':'phase centres 381 mm','pitch')+arrow(mx,xs[0],top+bh*.5,small?'394':'394 mm','wall');
  h+=`<line x1="${mx}" y1="${H-12}" x2="${mx+bw}" y2="${H-12}" stroke="var(--line)" stroke-width="1.5" marker-start="url(#ah)" marker-end="url(#ah)"/><text x="${mx+bw/2}" y="${H-18}" text-anchor="middle">${small?'1651 mm':'1651 mm (65 in), fixed by the old unit'}</text>`;
  svg.innerHTML=h;svg.querySelectorAll('.hit').forEach(g=>g.classList.toggle('on',g.dataset.p===cur));
 };
 const pick=id=>{cur=id;const p=parts.find(q=>q.id===id);$('pt').textContent=p.t;$('pd').textContent=p.d;$('px').textContent=p.x;document.querySelectorAll('#parts .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.p===id));svg.querySelectorAll('.hit').forEach(g=>g.classList.toggle('on',g.dataset.p===id))};
 $('parts').innerHTML=parts.map(p=>`<button class="chip" data-p="${p.id}" aria-pressed="false">${p.name}</button>`).join('');
 $('parts').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)pick(b.dataset.p)});
 svg.addEventListener('click',e=>{const g=e.target.closest('.hit');if(g)pick(g.dataset.p)});
 svg.addEventListener('keydown',e=>{const g=e.target.closest('.hit');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(g.dataset.p)}});
 const figRO=new ResizeObserver(draw);figRO.observe(fig);pick('bus');
}

/* hand calcs (bus-layout.html) */
if($('i1')){
 const f=(n,d)=>n.toLocaleString('en-CA',{minimumFractionDigits:d,maximumFractionDigits:d});
 const calc=()=>{
  const I=+$('i1').value,d=+$('d1').value,ip=I*2.6,F=2e-7*(ip*1e3)**2/(d/1e3);
  $('o1').textContent=f(I,1)+' kA';$('o2').textContent=d+' mm';$('r1').textContent=f(F/1e3,2)+' kN/m';
  $('s1').textContent=`F = 2×10⁻⁷ × (${f(I,1)} kA × 2.6 = ${f(ip,1)} kA)² / ${f(d/1e3,3)} m = ${f(F,0)} N/m`;
  const Lm=+$('l2').value,T=+$('t2').value,a=+$('m2').value,dL=a*1e-6*Lm*1e3*T;
  $('o3').textContent=f(Lm,1)+' m';$('o4').textContent=T+' K';$('r2').textContent=f(dL,2)+' mm';
  $('s2').textContent=`ΔL = ${a}×10⁻⁶/K × ${f(Lm*1e3,0)} mm × ${T} K = ${f(dL,2)} mm`;
  const m=+$('w3').value,th=+$('a3').value,P=m*9.81/2/Math.cos(th*Math.PI/180)/1e3;
  $('o5').textContent=f(m,0)+' kg';$('o6').textContent=th+'°';$('r3').textContent=f(P,1)+' kN';
  $('s3').textContent=`P = ${f(m,0)} kg × 9.81 / 2 eyes / cos ${th}° = ${f(P,1)} kN (vertical lift: ${f(m*9.81/2e3,1)} kN)`;
 };
 ['i1','d1','l2','t2','m2','w3','a3'].forEach(id=>$(id).addEventListener('input',calc));
 const defs={i1:17.5,d1:381,l2:1,t2:50,m2:17,w3:2314,a3:45};
 $('reset').addEventListener('click',()=>{for(const k in defs)$(k).value=defs[k];calc()});
 calc();
}

/* problem-solving steps (transformer-interface.html) */
if($('steps')){
 const steps=[...document.querySelectorAll('[data-step]')];
 $('steps').innerHTML=steps.map((s,i)=>`<button class="chip" data-i="${i}">${s.dataset.step}</button>`).join('')+'<button class="chip" data-i="all">Show all</button>';
 const show=i=>{steps.forEach((s,j)=>s.hidden=i!=='all'&&j!==i);[...$('steps').children].forEach(c=>c.setAttribute('aria-pressed',c.dataset.i===String(i)))};
 $('steps').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)show(b.dataset.i==='all'?'all':+b.dataset.i)});
 show(0);
}
}
