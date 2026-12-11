/* Switchgear project pages: shared script.
   1. NAV builds the [bracketed] menu at the top of each sub-page. To add a page: make a copy of any .html page,
      change its text, then add a line here. Sub-pages go in the third slot.
   2. The interactive bus drawing, calculators and steps run only on pages that contain them. */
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

const L='stroke="var(--line)" stroke-width="2"';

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
