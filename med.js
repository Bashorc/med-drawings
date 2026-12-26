// med-drawings: teaching drawings for medicine. Usage: README.md
(()=>{
const CSS=`.ek{--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;font-size:14px;line-height:1.35}
[data-mode="dark"] .ek{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.ek .b{--o:#878787;margin-bottom:12px;border:0.5px solid var(--border-strong);border-radius:8px;overflow:hidden}
.ek .h{position:relative;padding:6px 10px;background:var(--bg-neutral);color:var(--text-primary)}
.ek .h b{font-weight:500;margin-right:6px}
.ek .path{--o:#7F77DD}.ek .path .h{background:var(--p);color:var(--pt)}
.ek .sign{--o:#1D9E75}.ek .sign .h{background:var(--t1);color:var(--tt)}
.ek .rx{--o:#378ADD}.ek .rx .h{background:var(--bg-accent);color:var(--text-accent)}
.ek .flag{--o:#E24B4A}.ek .flag .h{background:var(--bg-danger);color:var(--text-danger)}
.ek .ex{color:var(--a)}
.ek svg{display:block;width:100%;height:auto}
.cv{--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;font-size:14px;line-height:1.35}
[data-mode="dark"] .cv{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.cv .b{--o:#878787;margin-bottom:6px;border:0.5px solid var(--border-strong);border-radius:8px;overflow:hidden}
.cv .h{position:relative;display:flex;gap:6px;padding:4px 10px;background:var(--bg-neutral);color:var(--text-primary)}
.cv .h b{font-weight:500}
.cv .h span{flex:1;min-width:0}
.cv .h i{font-style:normal}.cv .v{font-size:18px;line-height:1;font-weight:500}
.cv .path{--o:#7F77DD}.cv .path .h{background:var(--p);color:var(--pt)}
.cv .sign{--o:#1D9E75}.cv .sign .h{background:var(--t1);color:var(--tt)}
.cv .rx{--o:#378ADD}.cv .rx .h{background:var(--bg-accent);color:var(--text-accent)}
.cv .flag{--o:#E24B4A}.cv .flag .h{background:var(--bg-danger);color:var(--text-danger)}
.cv .ex{color:var(--a)}
.cv svg{display:block;width:100%}
.cv input{display:block;width:100%;height:28px;margin:0;accent-color:var(--text-primary)}
.cv .r{font-size:13px;text-align:center;color:var(--text-secondary)}
.cv .r b{font-weight:500;color:var(--text-primary)}
.bm{--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;position:relative;display:flex;gap:16px;align-items:flex-start;font-size:14px;line-height:1.35}
[data-mode="dark"] .bm{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.bm .fig{flex:0 0 44%;color:var(--text-secondary)}
.bm svg{display:block;width:100%;height:auto}
.bm .ln{position:absolute;inset:0;height:100%;pointer-events:none}
.bm .ls{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.bm.wide{display:block}
.bm.wide .ls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:12px}
.bm .b{--o:#878787;padding:6px 10px;border-radius:8px;background:var(--bg-neutral);color:var(--text-primary);overflow-wrap:break-word}
.bm .b b{display:block;font-weight:500}
.bm .path{--o:#7F77DD;background:var(--p);color:var(--pt)}
.bm .sign{--o:#1D9E75;background:var(--t1);color:var(--tt)}
.bm .rx{--o:#378ADD;background:var(--bg-accent);color:var(--text-accent)}
.bm .flag{--o:#E24B4A;background:var(--bg-danger);color:var(--text-danger)}
.bm .ex{color:var(--a)}
.mm{--l:var(--border-stronger);--p:#EEEDFE;--pt:#3C3489;--t1:#E1F5EE;--tt:#085041;--a:#854F0B;font-size:14px;line-height:1.45}
[data-mode="dark"] .mm{--p:#3C3489;--pt:#EEEDFE;--t1:#085041;--tt:#E1F5EE;--a:#FAC775}
.mm .root{display:inline-block;padding:10px 16px;border:1px solid var(--l);border-radius:12px;font-weight:500;font-size:16px}
.mm ul{list-style:none;margin:0 0 0 18px;padding:0;border-left:1px solid var(--l)}
.mm li{position:relative;padding:12px 0 0 20px}
.mm li::before{content:"";position:absolute;left:0;top:30px;width:20px;border-top:1px solid var(--l)}
.mm .b{padding:8px 12px;border-radius:8px;background:var(--bg-neutral);color:var(--text-primary)}
.mm .b b{display:block;font-weight:500}
.mm .path{background:var(--p);color:var(--pt)}
.mm .sign{background:var(--t1);color:var(--tt)}
.mm .rx{background:var(--bg-accent);color:var(--text-accent)}
.mm .flag{background:var(--bg-danger);color:var(--text-danger)}
.mm .ex{color:var(--a);font-size:16px}
.mm .r{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mm .f{margin:12px 0 4px;font-size:13px;color:var(--text-secondary)}.mm .f~.b{margin-bottom:6px}.mm .r .b{overflow-wrap:break-word}
.bm .b b:empty{display:none}.tst .tm{margin-top:12px}.tst i.ex{font-style:normal}
.tst .key{margin-top:12px;font-size:12px;line-height:1.5;color:var(--text-secondary)}.tst .key a{color:var(--text-accent)}
.tst.on .q{position:relative;cursor:pointer}.tst.on .key,.tst.on .r.rd{visibility:hidden}
.strip.on .q:not(.show) .h{background:var(--bg-neutral);color:var(--text-secondary)}.strip.on .q:not(.show) .h>:not(.v),.strip.on .q:not(.show) .m{visibility:hidden}
.strip.on .q:not(.show) .h::after{content:attr(data-h);position:absolute;left:10px;top:4px;font-size:13px}
.card.on .q:not(.show) .c{visibility:hidden}.card.on .q:not(.show)::after{content:attr(data-h);position:absolute;left:10px;top:calc(6px + 1.35em);font-size:13px}
.card.on .q.nt:not(.show)::after{top:6px}.card.on .r .q:not(.show)::after{content:"?";top:8px}
.flow+.tm{margin-top:14px}.tst.on .q:not(.show) .label{visibility:hidden}`;
const A={I:0,II:60,III:120,aVR:-150,aVL:-30,aVF:90},limb=(ax,n='I II III aVR aVL aVF')=>n.split(' ').map(n=>({n,ax,s:230,rr:900}));
const V=[[0,0],[55,.35],[100,1.15],[165,0]],W=[[0,0],[75,1],[150,.1],[215,-.55],[330,0]],tdp=(s,n)=>[...Array(n)].map((_,i)=>({at:s+i*230,p:0,q:[[0,0],[75,1],[160,-.25],[230,0]],x:[],z:Math.sin((i+.7)*.62)}));

const AB={PR:['start of P to start of QRS','Beginn P bis Beginn QRS','PR interval ECG'],PQ:['start of P to start of QRS','Beginn P bis Beginn QRS','PQ-Zeit EKG'],QTc:['QT corrected for heart rate','frequenzkorrigierte QT-Zeit','QTc Bazett'],VT:['ventricular tachycardia','ventrikuläre Tachykardie','ventricular tachycardia ECG'],AVNRT:['AV nodal re-entrant tachycardia','AV-Knoten-Reentrytachykardie','AVNRT ECG'],WPW:['Wolff-Parkinson-White','Wolff-Parkinson-White','WPW ECG'],STEMI:['ST elevation myocardial infarction','ST-Hebungsinfarkt','STEMI ECG'],RR:['distance between two R waves','Abstand zweier R-Zacken','RR interval ECG'],
HBsAg:['surface antigen','Oberflächenantigen','HBsAg hepatitis B'],HBeAg:['e antigen','e-Antigen','HBeAg hepatitis B'],'Anti-HBc':['antibody against the core antigen','Antikörper gegen das Core-Antigen','anti-HBc window period'],'Anti-HBs':['antibody against the surface antigen','Antikörper gegen das Oberflächenantigen','anti-HBs immunity'],VCA:['viral capsid antigen','Kapsidantigen','EBV VCA'],EBNA:['EBV nuclear antigen','EBV-Kernantigen','EBNA EBV'],EA:['early antigen','Early Antigen','EBV early antigen'],'CK-MB':['creatine kinase, heart type','Kreatinkinase, Herztyp','CK-MB infarction'],LDH:['lactate dehydrogenase','Laktatdehydrogenase','LDH infarction'],CRP:['C-reactive protein','C-reaktives Protein','CRP kinetics'],FSH:['follicle-stimulating hormone','follikelstimulierendes Hormon','FSH cycle'],LH:['luteinising hormone','luteinisierendes Hormon','LH surge'],NPH:['neutral protamine Hagedorn','Neutrales Protamin Hagedorn','NPH insulin'],
NKCC2:['sodium-potassium-chloride cotransporter','Natrium-Kalium-Chlorid-Kotransporter','NKCC2 thick ascending limb'],NCC:['sodium-chloride cotransporter','Natrium-Chlorid-Kotransporter','NCC distal tubule'],SGLT2:['sodium-glucose cotransporter 2','Natrium-Glukose-Kotransporter 2','SGLT2 inhibitor'],QT:['start of QRS to end of T','Beginn QRS bis Ende T','QT interval ECG']};
const HINT=[['Test me','Show all','Say it, then tap'],['Teste mich','Alles zeigen','Erst sagen, dann tippen']];
const one=(v,de)=>Array.isArray(v)?v[de]:v??'',star=s=>String(s).replace(/★/g,'<i class="ex" role="img" aria-label="★">★</i>'),link=(q,t)=>`<a href="https://www.google.com/search?q=${encodeURIComponent(q)}">${t}</a>`;
// frame, abbreviation key and self-test, the same for every drawing
const frame=(cls,kind,o)=>{if(!document.getElementById('md-css')){const s=document.createElement('style');s.id='md-css';s.textContent=CSS;document.head.append(s)}
const de=o.lang==='de'?1:0,tx=o.buttons||HINT[de],host=o.el||document.getElementById('md'),root=document.createElement('div');root.className='tst '+kind;
if(o.title&&!host.querySelector('.sr-only'))host.insertAdjacentHTML('beforeend',`<h2 class="sr-only">${o.title}</h2>`);
root.innerHTML=`<div class="${cls}"></div><button class="tm" type="button">${tx[0]}</button><div class="key"></div>`;host.append(root);return{de,tx,root,box:root.firstChild}};
const key=(f,o,note)=>{const tn=[],w=document.createTreeWalker(f.box,4);while(w.nextNode())tn.push(w.currentNode.data);const own=o.key||{},t=tn.join(' | '),all=Object.keys(AB).filter(k=>!(k in own)&&new RegExp(`(^|[^\\wÄÖÜäöü-])${k}(?![\\wäöü]|-?[A-Z]{2})`,'').test(t)).map(k=>[k,AB[k][f.de],AB[k][2]]).concat(Object.entries(own).map(([k,x])=>[k,x,k+' '+x]));
f.root.querySelector('.key').innerHTML=[all.map(([k,x,q])=>link(q,k)+' = '+x).join('; '),one(o.note,f.de),one(note,f.de)].filter(Boolean).join('. ').replace(/\.\. /g,'. ')};
const quiz=(f,boxes,mix)=>{const tm=f.root.querySelector('.tm'),show=(b,v)=>{b.classList.toggle('show',v);b.setAttribute('aria-expanded',v)};
boxes.forEach(b=>{(b.querySelector('.h')||b).dataset.h=f.tx[2]});
tm.onclick=()=>{const on=f.root.classList.toggle('on');tm.textContent=f.tx[+on];(on&&mix?[...boxes].sort(()=>Math.random()-.5):boxes).forEach(b=>{if(mix)b.parentNode.append(b);b.classList.toggle('q',on);if(on){b.setAttribute('tabindex','0');b.setAttribute('role','button');show(b,false)}else{b.classList.remove('show');['tabindex','role','aria-expanded'].forEach(a=>b.removeAttribute(a))}})};
const tap=e=>{const b=e.target.closest('.q');if(b&&(e.type==='click'||e.key==='Enter'||e.key===' ')){e.preventDefault();show(b,!b.classList.contains('show'))}};
f.root.addEventListener('click',tap);f.root.addEventListener('keydown',tap)};
const cards=S=>S.map(s=>`<div class="b ${s.k||''}${s.t?'':' nt'}" data-o="${s.o||''}"${s.at?` data-at="${s.at}"`:''}><b>${s.t||''}</b><span class="c">${star(s.c||'')}</span></div>`).join('');

// ECG strips
const ecg=o=>{const f=frame('ek','strip',o),ek=f.box,S=o.S.map(s=>{if(typeof s==='string')s={use:s};const p=s.use?MED.ecg[s.use]:{};if(!p)throw Error('no ECG called '+s.use);const x={...p,...s};return{...x,t:one(x.t,f.de),c:star(one(x.c,f.de)),m:x.m&&x.m.map(q=>[q[0],q[1],one(q[2],f.de)])}}),D=o.D||Math.max(...S.map(s=>s.D||2800));
const def={n:'II',rr:800,s:360,pr:160,p:.12,q:[[0,0],[14,-.08],[40,1],[64,-.2],[90,0]],st:0,T:.3,w:170,qt:380,u:0,z:1};
const base={fib:t=>.045*Math.sin(t/27)+.035*Math.sin(t/19+1)+.02*Math.sin(t/12+2),flutter:t=>{const x=t%200/200;return x<.7?-.4*x:-.28*(1-x)/.3},vf:t=>.42*Math.sin(t/38)*(.6+.4*Math.sin(t/330))+.24*Math.sin(t/29+1)+.2*Math.sin(t/61+2)};
const val=(k,t)=>{const n=k.length-1;if(t<=k[0][0]||t>=k[n][0])return 0;let i=1;while(k[i][0]<t)i++;const s=j=>(k[j][1]-k[j-1][1])/(k[j][0]-k[j-1][0]),m=j=>j<1||j>=n||s(j)*s(j+1)<=0?0:2*s(j)*s(j+1)/(s(j)+s(j+1)),[a,b]=k[i-1],[c,d]=k[i],h=c-a,u=(t-a)/h;return(2*u**3-3*u*u+1)*b+(u**3-2*u*u+u)*h*m(i-1)+(3*u*u-2*u**3)*d+(u**3-u*u)*h*m(i)};
const waves=(o,L)=>{o={...def,...o};if(o.ax!==undefined){const c=g=>Math.cos((g-A[o.n])*Math.PI/180)*(o.n[0]==='a'?.87:1);Object.assign(o,{p:.1*c(50),T:.22*c(o.ax*.6+15),q:[[0,0],[14,.08*c(o.ax+148)],[40,.68*c(o.ax+8)],[66,.16*c(o.ax-122)],[90,0]]})}
const r=(o.r||[...Array(Math.ceil(L/o.rr)+1)].map((_,i)=>o.s+i*o.rr)).map(e=>({...o,...(e.at===undefined?{at:e}:e)})),out=[];
r.forEach(b=>{const d=b.q.at(-1)[0];out.push([b.at,(b.x?[...b.q,...b.x]:[...b.q.slice(0,-1),[d,b.st],[Math.max(b.qt-b.w,d+8),b.st],[b.qt-b.w*.4,b.T],[b.qt,0]]).map(([t,v])=>[t,v*b.z])]);if(b.u)out.push([b.at+b.qt+10,[[0,0],[70,b.u],[160,0]]])});
(o.P||r.filter(b=>b.p).map(b=>b.at-b.pr)).forEach(t=>out.push([t,o.pk||[[0,0],[45,o.p],[90,0]]]));
return{o,r,f:t=>out.reduce((s,[a,k])=>s+val(k,t-a),0)+(o.f?base[o.f](t):0)}};
const draw=()=>{const W=ek.clientWidth-1,k=W/D,mm=40*k,mv=10*mm;[...ek.querySelectorAll('.b')].forEach(b=>{const s=S[b.dataset.i],c=s.cols||1,L=D/c,w=s.leads.map(o=>waves(o,L)),R=Math.ceil(w.length/c),pts=w.map(x=>[...Array(Math.floor(L/4)+1)].map((_,i)=>x.f(i*4))),all=pts.flat(),
hi=Math.ceil(Math.max(.4,...all)*10+1.5)/10,lo=Math.floor(Math.min(-.2,...all)*10-1.5)/10,H=(hi-lo)*mv,foot=s.m?20:0,col=getComputedStyle(b).getPropertyValue('--o'),e=(n,a,t='')=>{const x=Object.entries(a).map(([q,v])=>`${q}="${v}"`).join(' ');return`<${n} ${x}>${t}</${n}>`};
let g='',big='',out='';for(let i=0;i*mm<=W;i++){const l=`M${i*mm} 0V${R*H}`;i%5?g+=l:big+=l}
for(let j=0;j<R;j++)for(let v=Math.round(lo*10);v<=Math.round(hi*10);v++){const l=`M0 ${j*H+(hi-v/10)*mv}H${W}`;v%5?g+=l:big+=l}
out+=e('path',{d:g,style:'fill:none;stroke:#E24B4A;stroke-opacity:.16;stroke-width:.6'})+e('path',{d:big,style:'fill:none;stroke:#E24B4A;stroke-opacity:.38;stroke-width:.7'});
(s.m||[]).forEach(([n,i,t])=>{const o=w[0].o,q=w[0].r[i]||o;let a,z;if(typeof n==='number'){a=n;z=i}else{const d=q.q.at(-1)[0],T=q.x?.length?q.x.at(-1)[0]:q.qt;[a,z]={PR:[q.at-q.pr,q.at],QRS:[q.at,q.at+d],QT:[q.at,q.at+T],RR:[q.at,w[0].r[i+1]?.at]}[n];t=t||`${n==="PR"&&f.de?"PQ":n} ${Math.round(z-a)} ms`}
const x=a*k,X=z*k,y=R*H+4,l=t.length*6.4/2;out+=e('g',{class:'m'},e('rect',{x,y:0,width:X-x,height:R*H,style:`fill:${col};fill-opacity:.2`})+e('path',{d:`M${x} ${y-4}V${y}H${X}V${y-4}`,style:`fill:none;stroke:${col};stroke-width:1.5`})+e('text',{x:Math.min(Math.max((x+X)/2,l+4),W-l-4),y:y+13,'text-anchor':'middle',style:`fill:var(--text-primary);font-size:12px`},t))});
w.forEach((x,i)=>{const X0=i%c*L*k,Y0=Math.floor(i/c)*H;out+=e('path',{d:'M'+pts[i].map((v,j)=>`${(X0+j*4*k).toFixed(1)} ${(Y0+(hi-v)*mv).toFixed(1)}`).join('L'),style:'fill:none;stroke:var(--text-primary);stroke-width:1.4;stroke-linejoin:round'})+e('text',{x:X0+5,y:Y0+13,style:'fill:var(--text-secondary);font-size:12px;font-weight:500;paint-order:stroke;stroke:var(--surface-1);stroke-width:3px'},x.o.n)});
b.querySelector('svg').outerHTML=e('svg',{viewBox:`0 0 ${W} ${R*H+foot}`,'aria-hidden':'true'},out)})};
ek.innerHTML=S.map((s,i)=>`<div class="b ${s.k||''}" data-i="${i}"><div class="h"><b>${s.t}</b><span>${s.c||''}</span></div><svg></svg></div>`).join('');
draw();let last=ek.clientWidth;new ResizeObserver(()=>{if(ek.clientWidth!==last){last=ek.clientWidth;draw()}}).observe(ek);
key(f,o,["Drawn to scale: 1 small box = 40 ms and 0.1 mV. A teaching drawing, not a patient’s ECG","Maßstäblich: 1 kleines Kästchen = 40 ms und 0,1 mV. Lehrzeichnung, kein Patienten-EKG"]);quiz(f,[...ek.children],1);return f.root};

// curves over time, one lane per marker
const curves=(o,extra)=>{if(typeof o==='string')o={use:o,...extra};const p=o.use?MED.curves[o.use]:{};if(!p)throw Error('no course called '+o.use);o={...p,...o};const f=frame('cv','strip',o),cv=f.box,X=o.X.map(x=>[x[0],String(one(x[1],f.de))]),U=one(o.U,f.de),AT=o.AT??null,H=o.H||42,P=(o.P||[]).map(q=>[q[0],q[1],one(q[2],f.de),q[3],one(q[4],f.de)]),S=o.S.map(s=>({...s,t:one(s.t,f.de),c:star(one(s.c,f.de))}));
const NS='http://www.w3.org/2000/svg',n=X.length-1,pos=t=>{let i=1;while(i<n&&t>X[i][0])i++;const a=X[i-1][0];return Math.max(0,Math.min(1,(i-1+(t-a)/(X[i][0]-a))/n))};
const val=(k,t)=>{const n=k.length-1;if(t<=k[0][0])return k[0][1];if(t>=k[n][0])return k[n][1];let i=1;while(k[i][0]<t)i++;const s=j=>(k[j][1]-k[j-1][1])/(k[j][0]-k[j-1][0]),m=j=>j<1||j>=n||s(j)*s(j+1)<=0?0:2*s(j)*s(j+1)/(s(j)+s(j+1)),[a,b]=k[i-1],[c,d]=k[i],h=c-a,u=(t-a)/h;return(2*u**3-3*u*u+1)*b+(u**3-2*u*u+u)*h*m(i-1)+(3*u*u-2*u**3)*d+(u**3-u*u)*h*m(i)};
const Y=S.map(s=>{const m=s.max||Math.max(...s.y.map(p=>p[1]))||1,k=s.y.map(([t,v])=>[pos(t),v/m]);return{m,f:p=>val(k,p)}});
cv.innerHTML='<svg class="p"></svg><div>'+S.map((s,i)=>`<div class="b ${s.k||''}" data-i="${i}"><div class="h"><b>${s.t}</b><span>${s.c||''}</span><i class="v"></i></div><svg></svg></div>`).join('')+'</div><svg class="a"></svg>'+(AT==null?'':`<input type="range" max="1000" value="${pos(AT)*1000}" aria-label="${U}"><div class="r rd" aria-live="polite"></div>`);
const ls=cv.children[1],boxes=[...ls.children],inp=cv.querySelector('input');
const draw=()=>{const W=cv.clientWidth,x=p=>9+(W-18)*p,T=(x,y,t,s='')=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:12px;fill:var(--text-secondary);${s}">${t}</text>`,put=(e,h,g)=>{e.setAttribute('viewBox',`0 0 ${W} ${h}`);e.innerHTML=g},L=(x,a,b,s)=>`<path d="M${x} ${a}V${b}" style="stroke:var(--text-secondary);${s}"/>`;
const [ph,ax]=cv.querySelectorAll('.p,.a');put(ph,1,P.map(p=>T(0,0,p[2],'font-weight:500')).join(''));let e=[-9,-9],row=0;
const lb=[...ph.children].map((q,i)=>{const w=q.getComputedTextLength()/2,c=Math.min(Math.max(x((pos(P[i][0])+pos(P[i][1]))/2),w),W-w),r=c-w<e[0]+6?1:0;e[r]=c+w;row=Math.max(row,r);return[c,r]});const hp=17+row*15;ph.style.display=P.length?'':'none';
put(ph,hp,P.map((p,i)=>T(lb[i][0],12+(row-lb[i][1])*15,p[2],`font-weight:500;fill:var(--text-${p[3]==='flag'?'danger':'primary'})`)).join(''));
boxes.forEach(b=>{const i=+b.dataset.i,s=S[i],o=getComputedStyle(b).getPropertyValue('--o'),y=v=>H-2-(H-8)*v;let d='';for(let q=0;q<=W;q+=2)d+=`${q?'L':'M'}${q} ${y(Y[i].f((q-9)/(W-18))).toFixed(1)}`;
put(b.lastChild,H,P.map(p=>p[3]?`<rect x="${x(pos(p[0]))}" width="${x(pos(p[1]))-x(pos(p[0]))}" height="${H}" style="fill:var(--bg-${p[3]==='flag'?'danger':'accent'});fill-opacity:.65"/>`:'').join('')+X.map(t=>L(x(pos(t[0])),0,H,'stroke-opacity:.18')).join('')+P.slice(1).map(p=>L(x(pos(p[0])),0,H,'stroke-dasharray:2 3;stroke-opacity:.8')).join('')+(s.l?`<path d="M0 ${y(s.l[0]/Y[i].m)}H${W}" style="stroke:var(--text-danger);stroke-dasharray:4 3"/>`:'')+`<path d="${d}V${H}H0Z" style="fill:${o};fill-opacity:.28"/><path d="${d}" style="fill:none;stroke:${o};stroke-width:2;stroke-linejoin:round"/>`+(s.l?`<text x="${W-6}" y="${y(s.l[0]/Y[i].m)-4}" text-anchor="end" style="font-size:12px;fill:var(--text-danger);paint-order:stroke;stroke:var(--surface-1);stroke-width:3px">${s.l[1]}</text>`:'')+(inp?'<path class="cur" style="stroke:var(--text-primary);stroke-width:1.5"/>':''))});
put(ax,30,X.map((t,i)=>{const s=`<text x="${i?i<n?x(i/n):W:0}" y="12" text-anchor="${i?i<n?'middle':'end':'start'}" style="font-size:12px;fill:var(--text-secondary)">${t[1]}</text>`;return s}).join('')+T(W/2,27,U));
move()};
const move=()=>{if(!inp)return;const p=inp.value/1000,W=cv.clientWidth,x=9+(W-18)*p;cv.querySelectorAll('.cur').forEach(c=>c.setAttribute('d',`M${x} 0V99`));boxes.forEach(b=>b.querySelector('.v').textContent=Y[b.dataset.i].f(p)>.08?'+':'−');const f=P.find((q,i)=>p<=pos(q[1])||i===P.length-1);cv.querySelector('.r').innerHTML=`<b>${f[2]}</b>${f[4]?': '+f[4]:''}`};
inp&&inp.addEventListener('input',move);draw();document.fonts.ready.then(draw);let last=cv.clientWidth;new ResizeObserver(()=>{if(cv.clientWidth!==last){last=cv.clientWidth;draw()}}).observe(cv);
key(f,o,["Heights schematic","Höhen schematisch"]);quiz(f,boxes,1);return f.root};

// body map
const BODY={trunk:['homo_sapiens.female','30 0 46 104'],'trunk-male':['homo_sapiens.male','30 0 46 110'],whole:['homo_sapiens.female','0 0 105.4 195'],'whole-male':['homo_sapiens.male','0 0 105.4 195'],head:['homo_sapiens.female','38 0 30 34'],'brain-left':['homo_sapiens.brain','78 70 66 48'],'brain-midline':['homo_sapiens.brain','0 69 64 52'],'basal-ganglia':['homo_sapiens.brain','82 0 62 60'],midbrain:['homo_sapiens.brain','0 0 64 60']};
const EMBL=['Drawing: '+'<a href="https://github.com/ebi-gene-expression-group/anatomogram">EMBL-EBI</a>, CC BY 4.0, recoloured','Zeichnung: <a href="https://github.com/ebi-gene-expression-group/anatomogram">EMBL-EBI</a>, CC BY 4.0, umgefärbt'];
const body=o=>{const f=frame('bm','card',o),bm=f.box,[FILE,VIEW]=BODY[o.view||'trunk'];bm.innerHTML=`<div class="fig" style="color:#8f8f8a"></div><div class="ls">${cards(o.S)}</div>`;const NS='http://www.w3.org/2000/svg',bg='var(--surface-1)',[fig,ls]=bm.children,boxes=[...ls.children];
fetch(MED.svg('anatomogram@2.4.0',FILE)).then(r=>r.ok?r.text():Promise.reject()).then(t=>{
const svg=document.importNode(new DOMParser().parseFromString(t,'image/svg+xml').documentElement,true),organ={},px=e=>e.getBoundingClientRect();
svg.querySelectorAll('title').forEach(x=>{const e=x.parentNode,n=x.textContent.trim();if(n&&e.style&&e.tagName!=='use')organ[n]??=e;x.remove()});
svg.querySelectorAll('a').forEach(x=>x.remove());svg.append(svg.querySelector('#LAYER_EFO'));
['width','height'].forEach(k=>svg.removeAttribute(k));svg.setAttribute('viewBox',VIEW);svg.setAttribute('aria-hidden','true');fig.append(svg);
const paint=(e,c,o,w)=>{const p={fill:c,fillOpacity:o,stroke:c,strokeWidth:w,vectorEffect:'non-scaling-stroke'};Object.assign(e.style,p);for(const k in p)p[k]='inherit';e.querySelectorAll('*').forEach(x=>Object.assign(x.style,p))};
const names=b=>(b.dataset.o||'').split(',').map(k=>organ[k.trim()]).filter(Boolean),col=b=>getComputedStyle(b).getPropertyValue('--o'),size=e=>px(e).width*px(e).height;
['brain','lung','heart','liver','stomach','colon','small intestine','kidney'].forEach(k=>organ[k]&&paint(organ[k],'currentColor',.16,0));
boxes.flatMap(b=>names(b).map(e=>[b,e])).sort((m,n)=>size(n[1])-size(m[1])).forEach(([b,e])=>{const h=e.cloneNode(true);paint(h,bg,1,4);paint(e,col(b),1,.7);e.parentNode.append(h,e)});
const inv=(e,x,y)=>new DOMPoint(x,y).matrixTransform(e.getScreenCTM().inverse()),hit=(e,x,y)=>[e,...e.querySelectorAll('*')].some(s=>s.isPointInFill&&s.isPointInFill(inv(s,x,y)));
const spot=e=>{const r=px(e),s=px(svg),L=Math.max(r.left,s.left),T=Math.max(r.top,s.top),W=Math.min(r.right,s.right)-L,H=Math.min(r.bottom,s.bottom)-T;
for(const d of [3,1.5,.6])for(let i=.94;i>.05;i-=.04)for(const j of [.5,.4,.6,.3,.7,.2,.8,.1,.9]){const x=L+W*i,y=T+H*j;if([[0,0],[d,0],[-d,0],[0,d],[0,-d]].every(k=>hit(e,x+k[0],y+k[1])))return inv(svg,x,y)}return inv(svg,L+W/2,T+H/2)};
const V=VIEW.split(' ').map(Number),pts=boxes.map(b=>({b,p:b.dataset.at?new DOMPoint(...b.dataset.at.split(' ').map(Number)):names(b)[0]?spot(names(b)[0]):null}));
pts.sort((m,n)=>(m.p?.y??999)-(n.p?.y??999)).forEach(m=>ls.append(m.b));
const ln=document.createElementNS(NS,'svg');ln.setAttribute('class','ln');bm.append(ln);
const draw=(n,a,s)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);e.setAttribute('style',s);ln.append(e)};
const place=()=>{const g=6,h=pts.map(m=>m.b.offsetHeight),F=px(svg).height,H=Math.max(F,h.reduce((a,x)=>a+x+g,-g));fig.style.marginTop=(H-F)/2+'px';
const R=px(bm),X=px(ls).left-R.left,q=pts.map(m=>{const s=(m.p||new DOMPoint(0,V[1]+V[3])).matrixTransform(svg.getScreenCTM());return[s.x-R.left,s.y-R.top]});
let end=-g;const top=q.map((s,i)=>{const y=Math.max(end+g,s[1]-h[i]/2);end=y+h[i];return y});
for(let i=top.length-1,lim=H;i>=0;i--){top[i]=Math.min(top[i],lim-h[i]);lim=top[i]-g}
end=-g;ln.replaceChildren();pts.forEach((m,i)=>{m.b.style.marginTop=top[i]-end-g+'px';end=top[i]+h[i];if(!m.p)return;
const [x,y]=q[i],c=col(m.b),d=`M${x} ${y}L${X-8} ${top[i]+h[i]/2}H${X}`;draw('path',{d},`fill:none;stroke:${bg};stroke-width:3.6`);draw('path',{d},`fill:none;stroke:${c};stroke-width:1.2`);draw('circle',{cx:x,cy:y,r:2.4},`fill:${c};stroke:${bg};stroke-width:1.2`)})};
place();document.fonts.ready.then(place);new ResizeObserver(place).observe(fig)}).catch(()=>fig.remove())
key(f,o,EMBL);quiz(f,boxes);return f.root};

// organ close-ups
const ORGAN={kidney:'kidney.kidney',nephron:'kidney.nephron',glomerulus:'kidney.glomerulus',duct:'kidney.duct',liver:'liver.liver',sinusoid:'liver.lobule',lung:'lung.lung',bronchus:'lung.airway',alveolus:'lung.alveoli_section',bowel:'gut.gut','colon-wall':'gut.colon',pancreas:'pancreas.pancreas',islet:'pancreas.acinus',placenta:'placenta.placenta'};
const organ=o=>{const f=frame('bm','card',o),bm=f.box,FILE=ORGAN[o.view],VIEW={nephron:'0 8 128 205',sinusoid:'0 46 178.5 76'}[o.view]||'',NS='http://www.w3.org/2000/svg',bg='var(--surface-1)';bm.innerHTML=`<div class="fig"></div><div class="ls">${cards(o.S)}</div>`;
const [fig,ls]=bm.children,boxes=[...ls.children],px=e=>e.getBoundingClientRect(),make=(n,a,s,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);e.setAttribute('style',s);p.append(e);return e};
fetch(MED.svg('organ-anatomogram@1.2.0',FILE)).then(r=>r.ok?r.text():Promise.reject()).then(t=>{
const svg=document.importNode(new DOMParser().parseFromString(t,'image/svg+xml').documentElement,true),part={},V=(VIEW||svg.getAttribute('viewBox')).split(' ').map(Number),wide=V[2]>V[3]*1.1;
svg.querySelectorAll('title').forEach(x=>{const e=x.parentNode,n=x.textContent.trim().toLowerCase();x.remove();if(n.startsWith('link'))e.remove();else if(n&&e.style&&e.tagName!=='use')(part[n]??=[]).push(e)});
svg.querySelectorAll('a').forEach(x=>x.remove());bm.classList.toggle('wide',wide);
['width','height'].forEach(k=>svg.removeAttribute(k));svg.setAttribute('viewBox',V.join(' '));svg.setAttribute('aria-hidden','true');fig.append(svg);
svg.querySelectorAll('*').forEach(x=>{if(!x.isPointInFill)return;const s=getComputedStyle(x),f=s.fill,l=s.stroke;if(/^rgb\(0, \d+, 2/.test(l))x.remove();else{if(f!=='none')Object.assign(x.style,{fill:'currentColor',fillOpacity:f==='rgb(176, 176, 176)'?.35:1});if(l!=='none')x.style.stroke='currentColor'}});
if(FILE==='kidney.nephron'){const g=make('g',{},'',svg);svg.prepend(g);part['distal convoluted tubule']=[make('path',{d:'M88.5 23.6L82.7 23.3L78.5 24.6L76.2 26.8L74.5 29.9L74.5 30.9L76.2 32L74 31.9L72 32.7L68.8 36L67.5 39.8L66.5 49L64.2 55.1L64 60.5L66.7 59L71.5 53L72 51.6L71.7 40.5L72.2 38.9L74 37.6L72.4 41.3L72.2 48.4L72.8 51.9L74.3 54.4L77.5 56.7L81.7 57.5L84.8 56.6L87.8 53.8L88.8 50.8L88.7 46.3L83.7 35.5L83.2 33L84.5 31.2L87.7 30.8ZM80.3 37.9L80.3 42.5L82.5 45.8L83.2 48L82.8 49.6L81.3 50.9L79.8 50.1L78.7 47.1Z'},'fill:none;fill-rule:evenodd',g)]}
const paint=(e,c,w)=>{const p={fill:c,fillOpacity:1,stroke:c,strokeWidth:w,vectorEffect:'non-scaling-stroke'};Object.assign(e.style,p);for(const k in p)p[k]='inherit';e.querySelectorAll('*').forEach(x=>Object.assign(x.style,p))};
const names=b=>(b.dataset.o||'').toLowerCase().split(',').flatMap(k=>part[k.trim()]||[]),col=b=>getComputedStyle(b).getPropertyValue('--o'),size=e=>px(e).width*px(e).height;
boxes.flatMap(b=>names(b).map(e=>[b,e])).sort((m,n)=>size(n[1])-size(m[1])).forEach(([b,e])=>{const h=e.cloneNode(true);paint(h,bg,4);paint(e,col(b),.7);e.parentNode.append(h,e)});
const inv=(e,x,y)=>new DOMPoint(x,y).matrixTransform(e.getScreenCTM().inverse()),J=[.5,.4,.6,.3,.7,.2,.8,.1,.9],I=wide?J:[...Array(23)].map((_,k)=>.94-k*.04),m=wide?10:0;
const spot=es=>{const s=px(svg);let q=es.flatMap(e=>[e,...e.querySelectorAll('*')]).filter(x=>x.isPointInFill).map(x=>{const r=px(x),L=Math.max(r.left,s.left+m),T=Math.max(r.top,s.top+m);return{x,L,T,W:Math.min(r.right,s.right-m)-L,H:Math.min(r.bottom,s.bottom-m)-T}}).filter(p=>p.W>0&&p.H>0).sort((u,v)=>v.W*v.H-u.W*u.H);
if(!wide)q=q.filter(p=>p.W*p.H>q[0].W*q[0].H/4).sort((u,v)=>v.L+v.W-u.L-u.W);
for(const d of [3,1.5,.6])for(const p of q.slice(0,12))for(const i of I)for(const j of J){const x=p.L+p.W*i,y=p.T+p.H*j;if([[0,0],[d,0],[-d,0],[0,d],[0,-d]].every(k=>p.x.isPointInFill(inv(p.x,x+k[0],y+k[1]))))return inv(svg,x,y)}return null};
const pts=boxes.map(b=>({b,p:b.dataset.at?new DOMPoint(...b.dataset.at.split(' ').map(Number)):spot(names(b))}));
pts.sort((m,n)=>(m.p?.y??1e9)-(n.p?.y??1e9)).forEach((m,i)=>{ls.append(m.b);if(wide&&m.p)m.b.querySelector('b').prepend(i+1+' ')});
const ln=make('svg',{class:'ln'},'',bm);
const place=()=>{const g=6,h=pts.map(m=>m.b.offsetHeight),F=px(svg).height,H=Math.max(F,h.reduce((a,x)=>a+x+g,-g));if(!wide)fig.style.marginTop=(H-F)/2+'px';
const R=px(bm),X=px(ls).left-R.left,q=pts.map(m=>{const s=(m.p||new DOMPoint(0,V[1]+V[3])).matrixTransform(svg.getScreenCTM());return[s.x-R.left,s.y-R.top]});ln.replaceChildren();
if(wide)return pts.forEach((m,i)=>{if(!m.p)return;const [x,y]=q[i];make('circle',{cx:x,cy:y,r:9},`fill:${col(m.b)};stroke:${bg};stroke-width:2`,ln);make('text',{x,y:y+4,'text-anchor':'middle'},'fill:#fff;font-size:12px;font-weight:500',ln).textContent=i+1});
let end=-g;const top=q.map((s,i)=>{const y=Math.max(end+g,s[1]-h[i]/2);end=y+h[i];return y});
for(let i=top.length-1,lim=H;i>=0;i--){top[i]=Math.min(top[i],lim-h[i]);lim=top[i]-g}
end=-g;pts.forEach((m,i)=>{m.b.style.marginTop=top[i]-end-g+'px';end=top[i]+h[i];if(!m.p)return;
const [x,y]=q[i],c=col(m.b),d=`M${x} ${y}L${X-8} ${top[i]+h[i]/2}H${X}`;make('path',{d},`fill:none;stroke:${bg};stroke-width:3.6`,ln);make('path',{d},`fill:none;stroke:${c};stroke-width:1.2`,ln);make('circle',{cx:x,cy:y,r:2.4},`fill:${c};stroke:${bg};stroke-width:1.2`,ln)})};
place();document.fonts.ready.then(place);new ResizeObserver(place).observe(fig)}).catch(()=>fig.remove())
key(f,o,EMBL);quiz(f,boxes);return f.root};

// mind map, comparison card and cause-and-effect chain
const ICON={path:'dna',sign:'stethoscope',rx:'pill',flag:'alert-triangle'};
const mind=o=>{const f=frame('mm','card',o);f.box.innerHTML=`<div class="root">${o.root}</div><ul>${o.S.map(s=>`<li><div class="b ${s.k||''}"><b><i class="ti ti-${s.i||ICON[s.k]||'search'}" aria-hidden="true"></i> ${s.t}</b><span class="c">${star(s.c)}</span></div></li>`).join('')}</ul>`;key(f,o);quiz(f,[...f.box.querySelectorAll('.b')]);return f.root};
const compare=o=>{const f=frame('mm','card',o),two=o.names.length===2;f.box.innerHTML=(two?`<div class="r">${o.names.map(n=>`<div class="root">${n}</div>`).join('')}</div>`:'')+o.rows.map(([t,k,...x])=>`<div class="f">${t}</div>`+(two?`<div class="r">${x.map(c=>`<div class="b ${k||''}"><span class="c">${star(c)}</span></div>`).join('')}</div>`:x.map((c,i)=>`<div class="b ${k||''}"><b>${o.names[i]}</b><span class="c">${star(c)}</span></div>`).join(''))).join('');key(f,o);quiz(f,[...f.box.querySelectorAll('.b')]);return f.root};
const chain=async o=>{const f=frame('flow','flowchart',o),mermaid=(await import('https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs')).default,mode=document.documentElement.dataset.mode,dark=mode?mode==='dark':matchMedia('(prefers-color-scheme: dark)').matches,font='"anthropic-sans", sans-serif';
await document.fonts.ready;mermaid.initialize({startOnLoad:false,theme:'base',fontFamily:font,flowchart:{nodeSpacing:20,rankSpacing:32,wrappingWidth:130},themeVariables:{darkMode:dark,fontSize:'13px',fontFamily:font,lineColor:dark?'#9a9a9a':'#727272',textColor:dark?'#c0c0c0':'#3d3d3d',edgeLabelBackground:dark?'#3d3d3a':'#ffffff'}});
const {svg}=await mermaid.render('chain'+Date.now(),'flowchart TD\n'+o.src+`
classDef path fill:#EEEDFE,stroke:#3C3489,color:#3C3489
classDef sign fill:#E1F5EE,stroke:#085041,color:#085041
classDef dx fill:#F1EFE8,stroke:#5F5E5A,color:#2C2C2A
classDef rx fill:#E6F1FB,stroke:#0C447C,color:#0C447C
classDef flag fill:#FCEBEB,stroke:#A32D2D,color:#791F1F`);f.box.innerHTML=svg;key(f,o);quiz(f,[...f.box.querySelectorAll('.node')].slice(1));return f.root};
const MED={svg:(p,f)=>`https://cdn.jsdelivr.net/npm/@ebi-gene-expression-group/${p}/lib/svg/${f}.svg`,ecg:{
'normal':{t:['Normal sinus rhythm','Sinusrhythmus'],c:['PR 120 to 200, QRS under 120 ms','PQ 120–200, QRS unter 120 ms'],k:'',leads:[{}],m:[['PR',0],['QT',1]]},
'brady':{t:['Sinus bradycardia','Sinusbradykardie'],c:['under 60 per minute','unter 60 pro Minute'],k:'sign',leads:[{rr:1333,qt:440}]},
'af':{t:['Atrial fibrillation','Vorhofflimmern'],c:['★ no P wave, irregular RR','★ ohne P, RR unregelmäßig'],k:'sign',leads:[{p:0,f:'fib',r:[260,820,1250,2050,2520]}]},
'flutter':{t:['Atrial flutter 4:1','Vorhofflattern 4:1'],c:['★ saw-tooth, 300 per minute','★ Sägezahn, 300 pro Minute'],k:'sign',leads:[{p:0,f:'flutter',T:.12,qt:340}]},
'avnrt':{t:['AVNRT','AVNRT'],c:['narrow, regular, no visible P','schmal, regelmäßig, P unsichtbar'],k:'sign',leads:[{p:0,rr:340,s:120,qt:270,T:.2}]},
'wpw':{t:['WPW pattern','WPW-Muster'],c:['★ short PR, delta wave','★ kurze PQ-Zeit, Deltawelle'],k:'sign',leads:[{pr:100,q:[[0,0],[45,.28],[82,1],[108,-.12],[130,0]],T:-.12,qt:390}],m:[['PR',0],[1160,1215,['delta wave','Deltawelle']]]},
'av1':{t:['First degree AV block','AV-Block I°'],c:['PR over 200 ms, all conducted','PQ über 200 ms, kein Ausfall'],k:'sign',leads:[{pr:280,s:420}],m:[['PR',1]]},
'wenckebach':{t:['Wenckebach','AV-Block II° Wenckebach'],c:['★ PR lengthens, then P blocked','★ PQ wird länger, dann Ausfall'],k:'sign',D:4000,leads:[{P:[80,880,1680,2480,3280],r:[{at:260,pr:180},{at:1140,pr:260},{at:2000,pr:320},3460]}],m:[['PR',0,'180'],['PR',1,'260'],['PR',2,'320'],[2480,2570,['P blocked','P blockiert']]]},
'mobitz2':{t:['Mobitz II','AV-Block II° Mobitz'],c:['★ constant PR, sudden block','★ PQ gleich, plötzlich Ausfall'],k:'flag',D:4000,leads:[{P:[80,880,1680,2480,3280],r:[240,1040,2640,3440]}],m:[['PR',0,'160'],['PR',1,'160'],[1680,1770,['P blocked','P blockiert']]]},
'av3':{t:['Third degree AV block','AV-Block III°'],c:['★ P and QRS independent','★ P und QRS unabhängig'],k:'flag',D:4000,leads:[{P:[60,760,1460,2160,2860,3560],r:[500,2000,3500],q:V,T:-.3,qt:460}],m:[['RR',0,['escape rhythm, 40 per minute','Ersatzrhythmus, 40 pro Minute']]]},
'pvc':{t:['Ventricular ectopic beat','Ventrikuläre Extrasystole'],c:['early, broad, no P, pause','früh, breit, ohne P, Pause'],k:'sign',leads:[{r:[300,1100,{at:1560,p:0,q:V,T:-.35,qt:430},2700]}],m:[['QRS',2]]},
'vt':{t:['Monomorphic VT','Monomorphe VT'],c:['broad, regular, one shape','breit, regelmäßig, gleiche Form'],k:'flag',leads:[{p:0,rr:330,s:30,q:W,x:[]}],m:[[360,520,'QRS 160 ms']]},
'torsades':{t:['Torsades de pointes','Torsade de pointes'],c:['★ twists around the baseline','★ dreht sich um die Nulllinie'],k:'flag',leads:[{r:[{at:330,qt:560,w:230},...tdp(760,9)]}],m:[['QT',0]]},
'vf':{t:['Ventricular fibrillation','Kammerflimmern'],c:['chaotic, no QRS','chaotisch, kein QRS'],k:'flag',leads:[{r:[],f:'vf'}]},
'asystole':{t:['Asystole','Asystolie'],c:['flat line','Nulllinie'],k:'flag',leads:[{r:[]}]},
'pacing':{t:['Ventricular pacing','Ventrikulärer Schrittmacher'],c:['spike before a broad QRS','Spike vor breitem QRS'],k:'rx',leads:[{p:0,rr:860,q:[[-10,0],[-7,.9],[-3,0],[0,0],[60,-.55],[90,-.95],[160,0]],T:.35,qt:430}],m:[[1200,1225,['spike','Spike']]]},
'rbbb':{t:['Right bundle branch block','Rechtsschenkelblock'],c:['★ rsR′ in V1, broad S in V6','★ rsR′ in V1, breites S in V6'],k:'sign',cols:2,leads:[{n:'V1',s:300,q:[[0,0],[18,.2],[44,-.35],[88,.7],[135,0]],T:-.25,st:-.04,qt:410},{n:'V6',s:300,q:[[0,0],[12,-.06],[38,.95],[78,-.3],[135,0]],qt:410}],m:[['QRS',0]]},
'lbbb':{t:['Left bundle branch block','Linksschenkelblock'],c:['★ rS in V1, notched R in V6','★ rS in V1, gekerbtes R in V6'],k:'sign',cols:2,leads:[{n:'V1',s:300,q:[[0,0],[16,.08],[80,-1.2],[145,.12]],x:[[220,.15],[330,.45],[430,0]]},{n:'V6',s:300,q:[[0,0],[46,.75],[74,.6],[104,.85],[150,-.08]],x:[[230,-.1],[330,-.32],[430,0]]}],m:[['QRS',0]]},
'stemi':{t:['Acute STEMI','Akuter STEMI'],c:['★ ST elevation runs into T','★ ST-Hebung geht in T über'],k:'flag',leads:[{q:[[0,0],[16,-.12],[42,.75],[70,.32]],x:[[140,.34],[260,.6],[400,0]]}],m:[[1230,1420,['ST elevation','ST-Hebung']]]},
'old-mi':{t:['Old infarction','Alter Infarkt'],c:['broad deep Q, negative T','breites tiefes Q, T negativ'],k:'sign',leads:[{q:[[0,0],[34,-.45],[70,.45],[98,0]],T:-.35}],m:[[1160,1212,['Q wave','Q-Zacke']]]},
'ischaemia':{t:['Ischaemia','Ischämie'],c:['horizontal ST depression','horizontale ST-Senkung'],k:'flag',leads:[{st:-.18,T:.12}],m:[[1250,1370,['ST depression','ST-Senkung']]]},
'pericarditis':{t:['Pericarditis','Perikarditis'],c:['★ concave ST, PR depression','★ konkave ST-Hebung, PQ-Senkung'],k:'sign',leads:[{pk:[[0,0],[45,.12],[92,-.07],[150,-.07],[165,0]],q:[[0,0],[14,-.05],[40,.85],[66,-.02],[90,.13]],x:[[150,.13],[290,.38],[390,0]]}],m:[[1090,1160,['PR depression','PQ-Senkung']],[2050,2190,['concave ST','konkave ST-Hebung']]]},
'brugada':{t:['Brugada type 1','Brugada Typ 1'],c:['★ coved ST, negative T in V1','★ zeltförmiges ST, T negativ in V1'],k:'flag',leads:[{n:'V1',q:[[0,0],[18,.12],[44,-.15],[84,.32]],x:[[190,.16],[300,-.18],[390,0]]}],m:[[1244,1460,['coved ST, negative T','ST zeltförmig, T negativ']]]},
'pe':{t:['Pulmonary embolism','Lungenembolie'],c:['S in I, Q and negative T in III','S in I, Q und negatives T in III'],k:'flag',cols:2,leads:[{n:'I',s:300,q:[[0,0],[34,.45],[64,-.4],[92,0]]},{n:'III',s:300,q:[[0,0],[24,-.25],[54,.6],[88,0]],T:-.22}]},
'hyperk':{t:['Hyperkalaemia','Hyperkaliämie'],c:['★ narrow peaked T, flat P','★ schmales spitzes T, flaches P'],k:'flag',leads:[{p:.04,pr:210,q:[[0,0],[18,-.05],[52,.8],[92,-.35],[125,0]],T:.9,w:120,qt:370}],m:[[1410,1530,['peaked T','spitzes T']]]},
'hypok':{t:['Hypokalaemia','Hypokaliämie'],c:['★ flat T, U wave','★ flaches T, U-Welle'],k:'sign',leads:[{st:-.07,T:.05,u:.17,qt:390}],m:[[1560,1720,['U wave','U-Welle']]]},
'hypoca':{t:['Hypocalcaemia','Hypokalzämie'],c:['long ST, so long QT','ST lang, dadurch QT lang'],k:'sign',leads:[{qt:500,w:150,T:.25}],m:[['QT',1]]},
'hyperca':{t:['Hypercalcaemia','Hyperkalzämie'],c:['short QT, almost no ST','QT kurz, ST fast weg'],k:'sign',leads:[{qt:290,w:165}],m:[['QT',1]]},
'long-qt':{t:['Long QT','Langes QT'],c:['★ QTc 534 ms, 55 per minute','★ QTc 534 ms, 55 pro Minute'],k:'sign',leads:[{rr:1100,qt:560,w:230}],m:[['QT',1]]},
'digitalis':{t:['Digitalis effect','Digitaliseffekt'],c:['scooped ST: intake, not toxicity','muldenförmiges ST, nicht toxisch'],k:'rx',leads:[{x:[[110,-.05],[210,-.2],[310,.04],[350,0]]}]},
'rechtstyp':{t:'Rechtstyp',c:['★ minus in I','★ Minus in I'],k:'sign',cols:4,leads:limb(110,'I II III aVL')},
'ueberdreht':{t:'Überdrehter Linkstyp',c:['★ minus in II','★ Minus in II'],k:'sign',cols:4,leads:limb(-50,'I II III aVL')},
'linkstyp':{t:'Linkstyp',c:['minus in III','Minus in III'],k:'',cols:4,leads:limb(5,'I II III aVL')},
'steiltyp':{t:'Steiltyp',c:['minus in aVL','Minus in aVL'],k:'',cols:4,leads:limb(75,'I II III aVL')},
'indifferenz':{t:'Indifferenztyp',c:['no minus','kein Minus'],k:'',cols:4,leads:limb(45,'I II III aVL')}},curves:{
'hbv':{X:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6'],[7,'7'],[8,'8'],[12,'12']],
U:['months after infection','Monate nach Infektion'],AT:5.8,H:42,
P:[
[0,3,['Incubation','Inkubation'],'',['HBsAg is the first marker','HBsAg ist der erste Marker']],
[3,5.5,['Acute','Akut'],'',['symptoms from about day 90','Symptome etwa ab Tag 90']],
[5.5,7,['Window','Fenster'],'flag',['only anti-HBc is positive','nur Anti-HBc ist positiv']],
[7,12,['Recovery','Ausheilung'],'',['anti-HBs means immunity','Anti-HBs bedeutet Immunität']]
],S:[
{t:'HBsAg',c:['★ over 6 months = chronic','★ über 6 Monate: chronisch'],k:'path',y:[[1,0],[2.6,1],[4,.8],[5.5,0]]},
{t:'HBeAg',c:['high infectivity','hohe Infektiosität'],k:'path',y:[[1.2,0],[2.6,1],[4.8,0]]},
{t:['Anti-HBc IgM','Anti-HBc-IgM'],c:['★ recent infection','★ frische Infektion'],k:'sign',y:[[2.9,0],[4,1],[5,.8],[6.5,0]]},
{t:['Anti-HBc IgG','Anti-HBc-IgG'],c:['for life, never after vaccination','bleibt, fehlt nach Impfung'],k:'sign',y:[[3.1,0],[5,.9],[7,1],[12,.95]]},
{t:'Anti-HBs',c:['recovery or vaccination','Ausheilung oder Impfung'],k:'sign',y:[[6.9,0],[9,.85],[12,1]]}
]},
'hbv-chronic':{X:[[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6'],[7,'7'],[8,'8'],[12,'12']],
U:['months after infection','Monate nach Infektion'],AT:9,H:42,
P:[
[0,3,['Incubation','Inkubation'],'',['HBsAg is the first marker','HBsAg ist der erste Marker']],
[3,6,['Acute','Akut']],
[6,12,['Chronic','Chronisch'],'flag',['HBsAg for over 6 months','HBsAg länger als 6 Monate']]
],S:[
{t:'HBsAg',c:['★ over 6 months = chronic','★ über 6 Monate: chronisch'],k:'path',y:[[1,0],[2.6,1],[12,.95]]},
{t:'HBeAg',c:['high infectivity','hohe Infektiosität'],k:'path',y:[[1.2,0],[2.6,1],[4.8,0]]},
{t:['Anti-HBc IgM','Anti-HBc-IgM'],c:['★ recent infection','★ frische Infektion'],k:'sign',y:[[2.9,0],[4,1],[5,.8],[6.5,0]]},
{t:['Anti-HBc IgG','Anti-HBc-IgG'],c:['for life, never after vaccination','bleibt, fehlt nach Impfung'],k:'sign',y:[[3.1,0],[5,.9],[7,1],[12,.95]]},
{t:'Anti-HBs',c:['recovery or vaccination','Ausheilung oder Impfung'],k:'sign',y:[[0,0],[12,0]]}
]},
'hiv':{X:[[0,'0'],[10,'10'],[18,'18'],[23,'23'],[33,'33'],[45,'45'],[90,'90']],
U:['days after infection','Tage nach Infektion'],AT:14,H:42,
P:[
[0,10,['Eclipse','Eklipse'],'',['no test is positive yet','noch kein Test positiv']],
[10,22,['Acute','Akut'],'flag',['virus present, antibodies still missing','Virus da, Antikörper fehlen noch']],
[22,90,['Seroconversion','Serokonversion']]
],S:[
{t:['HIV RNA','HIV-RNA'],c:['test positive after 10 to 33 days','positiv nach 10–33 Tagen'],k:'path',y:[[9,0],[14,.6],[21,1],[33,.6],[90,.45]]},
{t:['p24 antigen','p24-Antigen'],c:['★ combined test: 18 to 45 days','★ Kombitest: 18–45 Tage'],k:'path',y:[[16,0],[21,1],[30,.5],[45,0]]},
{t:['Antibodies','Antikörper'],c:['test alone: after 23 to 90 days','allein: nach 23–90 Tagen'],k:'sign',y:[[21,0],[33,.6],[45,.85],[90,1]]}
]},
'ebv':{X:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[8,'8'],[12,'12'],[16,'16'],[26,'26'],[52,'52']],
U:['weeks after the first symptoms','Wochen nach Symptombeginn'],AT:3,H:42,
P:[
[0,8,['Fresh infection','Frisch'],'',['VCA IgM positive, EBNA negative','VCA-IgM positiv, EBNA negativ']],
[8,16,['Change','Übergang']],
[16,52,['Past infection','Durchgemacht'],'',['EBNA positive, VCA IgM negative','EBNA positiv, VCA-IgM negativ']]
],S:[
{t:['VCA IgM','VCA-IgM'],c:['★ gone after 4 to 6 weeks','★ weg nach 4–6 Wochen'],k:'sign',y:[[0,.5],[1,1],[3,.7],[6,0]]},
{t:['VCA IgG','VCA-IgG'],c:['peak in week 2 to 4, for life','Gipfel Woche 2–4, bleibt'],k:'sign',y:[[0,.4],[3,1],[8,.8],[52,.75]]},
{t:['EA IgG','EA-IgG'],c:['gone after 3 to 6 months','weg nach 3–6 Monaten'],k:'sign',y:[[0,.3],[3,1],[8,.6],[20,0]]},
{t:['EBNA IgG','EBNA-IgG'],c:['★ appears after 2 to 4 months','★ erst nach 2–4 Monaten'],k:'sign',y:[[8,0],[16,.8],[26,1],[52,1]]}
]},
'toxo':{X:[[0,'0'],[1,'1'],[2,'2'],[4,'4'],[8,'8'],[16,'16'],[30,'30'],[52,'52']],
U:['weeks after infection','Wochen nach Infektion'],AT:6,H:42,
P:[
[0,1,['Silent','Stumm']],
[1,16,['Fresh','Frisch'],'',['IgM positive, avidity low','IgM positiv, Avidität niedrig']],
[16,52,['Older','Älter'],'',['avidity high','Avidität hoch']]
],S:[
{t:'IgM',c:['from week 1, sometimes for years','ab Woche 1, teils jahrelang'],k:'sign',y:[[.9,0],[4,1],[16,.45],[32,0]]},
{t:'IgG',c:['peak after 1 to 2 months, for life','Gipfel nach 1–2 Monaten, bleibt'],k:'sign',y:[[1.5,0],[8,1],[30,.75],[52,.7]]},
{t:['IgG avidity','IgG-Avidität'],c:['★ high = older than 4 months','★ hoch: älter als 4 Monate'],k:'',y:[[2,.03],[8,.05],[16,.5],[26,.95],[52,1]]}
]},
'mi':{X:[[0,'0'],[3,'3 h'],[6,'6 h'],[12,'12 h'],[24,['1 d','1 T']],[48,['2 d','2 T']],[72,['3 d','3 T']],[168,['7 d','7 T']],[336,['14 d','14 T']]],
U:['time after the first symptoms','Zeit nach Symptombeginn'],AT:null,H:42,
P:[],S:[
{t:['Myoglobin','Myoglobin'],c:['first to rise, not specific','steigt zuerst, unspezifisch'],k:'sign',y:[[1,0],[8,1],[22,0]]},
{t:'Troponin',c:['★ from 3 to 6 h, up to 14 days','★ ab 3–6 h, bis 14 Tage'],k:'sign',y:[[3,0],[17,1],[72,.6],[168,.25],[312,0]]},
{t:'CK-MB',c:['★ gone by day 3: finds reinfarction','★ weg an Tag 3: Reinfarkt'],k:'sign',y:[[4,0],[17,1],[64,0]]},
{t:'LDH',c:['peak on day 1 to 3','Gipfel Tag 1–3'],k:'sign',y:[[8,0],[48,1],[168,.4],[270,0]]}
]},
'infection':{X:[[0,'0'],[2,'2'],[4,'4'],[6,'6'],[12,'12'],[24,'24'],[36,'36'],[48,'48'],[72,'72'],[96,'96']],
U:['hours after the trigger','Stunden nach dem Auslöser'],AT:null,H:42,
P:[],S:[
{t:['Interleukin 6','Interleukin 6'],c:['★ first: peak at 2 to 3 h','★ zuerst: Gipfel nach 2–3 h'],k:'path',y:[[.7,0],[2.5,1],[4.5,.2],[7,0]]},
{t:['Procalcitonin','Procalcitonin'],c:['peak 12 to 24 h, halves daily','Gipfel 12–24 h, halbiert täglich'],k:'sign',y:[[3.6,0],[12,.85],[20,1],[44,.5],[68,.25],[96,.11]]},
{t:'CRP',c:['★ a day late: peak at 36 to 50 h','★ später: Gipfel 36–50 h'],k:'sign',y:[[5.5,0],[12,.15],[24,.55],[42,1],[61,.5],[80,.25],[96,.14]]}
]},
'cycle':{X:[[0,''],[7,'7'],[14,'14'],[21,'21'],[28,'28']],
U:['day of the cycle','Zyklustag'],AT:null,H:42,
P:[
[0,14,['Follicular phase','Follikelphase']],
[14,14,['Ovulation','Eisprung']],
[14,28,['Luteal phase','Lutealphase']]
],S:[
{t:'FSH',c:['lets the follicles grow','lässt Follikel reifen'],k:'path',y:[[1,.75],[4,.8],[10,.45],[13.5,1],[16,.5],[22,.3],[28,.6]]},
{t:'LH',c:['★ peak 10 to 12 h before ovulation','★ Gipfel 10–12 h vor Eisprung'],k:'path',y:[[1,6.4],[8,7.4],[12,8.5],[13.5,24],[15.5,9.7],[21,5.4],[28,5]]},
{t:['Oestradiol','Östradiol'],c:['★ peak one day before LH','★ Gipfel ein Tag vor LH'],k:'sign',y:[[1,125],[6,172],[10.5,464],[12.6,817],[16,390],[21,505],[26,396],[28,150]]},
{t:['Progesterone','Progesteron'],c:['corpus luteum, peak day 21','Gelbkörper, Gipfel Tag 21'],k:'sign',y:[[1,.4],[12,.2],[14,1.6],[17,22.6],[21,39.2],[26,18.2],[28,2]]},
{t:['Basal temperature','Basaltemperatur'],c:['rises after ovulation','steigt nach dem Eisprung'],k:'',y:[[1,.2],[13,.15],[16,.9],[26,.95],[28,.3]]}
]},
'insulin':{X:[[0,'0'],[4,'4'],[8,'8'],[12,'12'],[16,'16'],[20,'20'],[24,'24']],
U:['hours after the injection','Stunden nach der Injektion'],AT:null,H:42,
P:[],S:[
{t:['Rapid (lispro, aspart)','Schnell (Lispro, Aspart)'],c:['peak 1 h, lasts 3 to 5 h','Gipfel 1 h, 3–5 h lang'],k:'rx',y:[[.15,0],[1,1],[2.4,.35],[4,0]]},
{t:['Regular insulin','Normalinsulin'],c:['peak 2 to 4 h, lasts 6 to 8 h','Gipfel 2–4 h, 6–8 h lang'],k:'rx',y:[[.7,0],[3,.7],[7,0]],max:1},
{t:['NPH insulin','NPH-Insulin'],c:['★ peak 4 to 12 h, lasts 18 to 26 h','★ Gipfel 4–12 h, 18–26 h lang'],k:'rx',y:[[2,0],[8,.45],[22,0]],max:1},
{t:['Glargine U100','Glargin U100'],c:['no peak, lasts 24 h','kein Gipfel, 24 h lang'],k:'rx',y:[[2.5,0],[5,.22],[22,.2],[26,0]],max:1},
{t:'Degludec',c:['★ no peak, lasts over 40 h','★ kein Gipfel, über 40 h'],k:'rx',y:[[1.5,0],[4,.18],[24,.18]],max:1}
]}}};
Object.assign(window,{MED,ecg,curves,body,organ,mind,compare,chain,limb,tdp,V,W});
})();
