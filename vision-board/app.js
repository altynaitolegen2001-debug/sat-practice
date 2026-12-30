{
const $=i=>document.getElementById(i),NU='Nazarbayev University',IELTS=/[?&]t=ielts\b/.test(location.search),KEY='nu-vision-2027'+(IELTS?'-ielts':''),MAX=20,WMAX=8;
const FM={story:['Story',1080,1920],wall:['Phone wallpaper',1170,2532],a4:['A4 print',1654,2339],ticket:['Ticket only',1080,1080]};
const S=Object.assign({step:'home',name:'',tests:{nuet:180,sat:1400,ielts:7},on:IELTS?{nuet:0,sat:0,ielts:1}:{nuet:1,sat:0,ielts:1},kind:'uni',dream:{},uni:NU,school:'',date:'',yes:[],seen:[],own:[],words:[],tk:1,me:null,fmt:'story',ly:'mosaic',bg:0,seed:1,ov:{}},(()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{}})()||{});
let tm;const save=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}},200)};
self.claude?.hot?.snapshot?.(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{};return{}});
const say=t=>{$('msg').textContent=t;$('msg').hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>$('msg').hidden=true,3200)};
const mk=(tag,o={},...k)=>{const e=Object.assign(document.createElement(tag),o);e.append(...k);return e};

/* images: fetched as blobs so the canvas can always be saved */
const IM={},BAD=new Set();
const load=(id,src)=>IM[id]??=(async()=>{try{let u=src;if(!src.startsWith('data:')){const r=await fetch(src);if(!r.ok)throw 0;u=URL.createObjectURL(await r.blob())}const i=new Image();i.src=u;await i.decode();return IM[id].img=i}catch{BAD.add(id);return null}})();
const pic=id=>id==='me'?S.me:PICS.find(p=>p.id===id)||S.own.find(p=>p.id===id);
const need=id=>{const p=pic(id);return p?load(id,p.src):null};
const logo=id=>LOGOS?load('logo-'+id,`img/logo-${id}.png`):Promise.resolve(null);
const got=id=>IM[id]?.img;const meOn=st=>!!(st.demo||st.me?.on&&got('me')),enough=()=>S.yes.length>0||!!S.me?.on;
const fonts=()=>Promise.all(['400 40px "Yeseva One"','600 40px Caveat','500 20px Onest','700 20px Onest'].map(f=>document.fonts.load(f,'Aa Әқ Яя').catch(()=>0)));

/* drawing */
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function cover(c,im,p,x,y,w,h){if(!im){c.fillStyle='#0002';c.fillRect(x,y,w,h);return}const k=Math.max(w/im.width,h/im.height),sw=w/k,sh=h/k;c.drawImage(im,Math.min(im.width-sw,Math.max(0,im.width*(p.x??50)/100-sw/2)),Math.min(im.height-sh,Math.max(0,im.height*(p.y??50)/100-sh/2)),sw,sh,x,y,w,h)}
function fit(c,t,font,size,max){do c.font=font.replace('$',size);while(c.measureText(t).width>max&&(size-=1)>8);return size}
function contain(c,im,x,y,w,h){const k=Math.min(w/im.width,h/im.height);c.drawImage(im,x+(w-im.width*k)/2,y+(h-im.height*k)/2,im.width*k,im.height*k)}
// ticket drawn in its own 1200x600 space
function ticket(c,st){
 const ink='#13203f',sch=SCHOOLS.find(s=>s[0]===st.school)||SCHOOLS.at(-1),K=KINDS.find(k=>k[0]===st.kind&&k[1]&&k[2]),col=K?K[6]:sch[2],R=34,cut=880;
 c.beginPath();c.moveTo(24,0);c.lineTo(cut-R,0);c.arc(cut,0,R,Math.PI,0,true);c.lineTo(1176,0);c.quadraticCurveTo(1200,0,1200,24);c.lineTo(1200,576);c.quadraticCurveTo(1200,600,1176,600);c.lineTo(cut+R,600);c.arc(cut,600,R,0,Math.PI,true);c.lineTo(24,600);c.quadraticCurveTo(0,600,0,576);c.lineTo(0,24);c.quadraticCurveTo(0,0,24,0);
 c.shadowColor='#0004';c.shadowBlur=30;c.shadowOffsetY=10;c.fillStyle='#fff';c.fill();c.shadowColor='transparent';c.save();c.clip();
 c.fillStyle=col;c.fillRect(0,0,1200,104);
 c.fillStyle='#fff';c.textBaseline='middle';c.textAlign='left';c.font='400 50px "Yeseva One"';c.fillText('Dream ticket',44,54);
 c.textAlign='right';c.fillText('2027',1164,54);c.textAlign='left';
 c.fillStyle=ink+'99';c.font='500 25px Onest';c.fillText(K&&K[0]!=='trip'?'Name':'Passenger',44,146);c.fillStyle=ink;const n=st.name||'Your name';fit(c,n,'400 $px "Yeseva One"',66,790);c.fillText(n,44,196);
 const nu=!K&&st.uni===NU,dest=K?st.dream?.[K[0]]||K[4]:st.uni||NU,L=nu&&got('logo-nu'),E=nu&&st.school&&got('logo-'+st.school);if(L)c.drawImage(L,44,234,400,400*L.height/L.width);else{c.fillStyle=ink+'99';c.font='500 25px Onest';c.fillText(K?K[3]:'Going to',44,256);c.fillStyle=ink;fit(c,dest,'700 $px Onest',44,790);c.fillText(dest,44,302)}
 if(nu&&st.school){const t=sch[1];fit(c,t,'500 $px Onest',32,790);c.fillStyle=col;c.fillText(t,44,362)}
 if(K){c.fillStyle=col;fit(c,K[5],'400 $px "Yeseva One"',150,790);c.fillText(K[5],44,470)}
 const T=K?[]:TESTS.filter(t=>st.on[t[0]]),w=800/Math.max(1,T.length);
 T.forEach((t,i)=>{const x=44+i*w,v=t[0]==='ielts'?(+st.tests.ielts).toFixed(1):''+st.tests[t[0]];c.fillStyle=ink+'99';c.font='500 27px Onest';c.fillText(t[1]+' target',x,424);c.fillStyle=ink;const s=T.length===3?82:104;c.font=`400 ${s}px "Yeseva One"`;c.fillText(v,x,506);const q=c.measureText(v).width;c.fillStyle=ink+'77';c.font='500 26px Onest';if(q+90<w)c.fillText(t[6],x+q+8,530)});
 c.strokeStyle=ink+'55';c.lineWidth=4;c.setLineDash([3,13]);c.lineCap='round';c.beginPath();c.moveTo(cut,R+76);c.lineTo(cut,600-R-8);c.stroke();c.setLineDash([]);
 if(E)contain(c,E,924,122,220,210);else if(L){c.drawImage(L,0,0,L.width*.157,L.height,952,126,164*L.width*.157/L.height*1.25,205)}
 else{c.save();c.translate(1034,222);c.fillStyle=col;c.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?30:i%4?62:88;c.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}c.fill();c.restore()}
 c.fillStyle=ink+'99';c.font='500 25px Onest';c.fillText(st.date?(K?'Date':'Exam date'):'Seat',916,366);c.fillStyle=ink;let d='Mine';if(st.date){const[y,m,a]=st.date.split('-');d=+a+' '+'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m-1]+' '+y}fit(c,d,'700 $px Onest',36,250);c.fillText(d,916,406);
 const r=rnd(n.length*77+7);let x=916;c.fillStyle=ink;while(x<1160){const a=2+Math.floor(r()*3)*3;c.fillRect(x,452,Math.min(a,1164-x),108);x+=a+3+Math.floor(r()*3)*3}
 c.restore()}

const spread=n=>{const R=Math.ceil(n/(n>14?4:3)),b=Math.floor(n/R),x=n%R;return[...Array(R)].map((_,i)=>b+((i*x)%R+x>=R&&x?1:0))};
function layout(st,W,H){ // returns items in draw order: cx,cy,w,h,r
 const r=rnd(st.seed*991),out=[],m=W*.037,g=W*.012,wall=st.fmt==='wall',top=wall?H*.297:W*.2,bot=wall?H*.93:H-m,ids=st.yes.slice();
 for(let i=ids.length-1;i>0&&st.seed>1;i--){const j=Math.floor(r()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 const n=ids.length,me=meOn(st),tk=st.tk!==0,tw=W*(me?(st.ly==='mosaic'?.66:.56):st.ly==='mosaic'?.93:n>9?.7:.8),th=tk?tw/2:0;
 if(st.ly==='mosaic'&&me){ // me in the middle, pictures around, ticket at the bottom
  const end=tk?bot-th-W*.03:bot,area=end-top,fl=n<4?0:n<8?2:4,rest=n-fl,a=n===1?0:Math.floor(rest/2),b=rest-a,rows=k=>k?k<4?[k]:spread(k):[],ra=rows(a),rb=rows(b),most=Math.max(ra.length,rb.length);
  const mh=most?Math.min(W*.8,Math.max(area*.36,area*1.9/(1.9+2*most*.85))):area,mw=Math.min(mh*(fl?.86:.95),W*(fl?.44:.9)),side=ra.length?(area-mh)/2:0,my=top+side+mh/2;let z=0;
  const put=(R,y,h)=>{const hh=(h-g*R.length)/R.length;R.forEach(k=>{const p=[...Array(k)].map(()=>.75+r()*.6),q=p.reduce((a,b)=>a+b,0);let x=m;p.forEach(v=>{const w=(W-2*m-g*(k-1))*v/q;out.push({k:ids[z++],t:'pic',cx:x+w/2,cy:y+hh/2,w,h:hh,r:0});x+=w+g});y+=hh+g})};
  if(ra.length)put(ra,top,side);
  if(fl){const w=(W-2*m-mw)/2-g,k=fl/2,h=(mh-g*(k-1))/k;for(const x of[m+w/2,W-m-w/2])for(let i=0;i<k;i++)out.push({k:ids[z++],t:'pic',cx:x,cy:my-mh/2+h/2+i*(h+g),w,h,r:0})}
  if(rb.length)put(rb,my+mh/2+g,end-my-mh/2);
  if(tk)out.push({k:'ticket',t:'ticket',cx:W/2,cy:bot-th/2,w:tw,h:th,r:-.012});
  out.push({k:'me',t:'me',cx:W/2,cy:my,w:mw,h:mh,r:0});
  const far=out.filter(o=>o.t==='pic'&&Math.abs(o.cy-my)>mh/2),ph=far;st.words.forEach((w,i)=>{const o=ph.length?ph[Math.floor((i+.5)*ph.length/st.words.length)]:{cx:W/2,cy:my+mh/2-W*(.07+.1*(st.words.length-1-i)),h:0};out.push({k:'w'+w,t:'word',txt:w,i,cx:o.cx,cy:o.cy+o.h*.33,r:(r()-.5)*.12})});
 }else if(st.ly==='mosaic'){
  const A=[[],[1],[1,1],[2,1],[2,2],[2,3],[2,1,3],[2,1,2,2],[2,1,2,3],[2,1,3,3]][n]||spread(n);
  const rows=A.map((k,i)=>({k,h:k===1?1.12:k===2?1:k===3?.86:.8}));const upN=Math.ceil(rows.length/2),tot=rows.reduce((a,b)=>a+b.h,0)||1;
  const free=bot-top-th-g*(rows.length+1)-(tk?W*.03:0),u=free/tot;let y=top,z=0;
  const doRow=o=>{const h=o.h*u;const p=[...Array(o.k)].map(()=>.75+r()*.6),s=p.reduce((a,b)=>a+b,0);let x=m;p.forEach(q=>{const w=(W-2*m-g*(o.k-1))*q/s;out.push({k:ids[z],t:'pic',cx:x+w/2,cy:y+h/2,w,h,r:0});z++;x+=w+g});y+=h+g};
  rows.slice(0,upN).forEach(doRow);const ty=y+th/2+W*.012;if(tk)y+=th+W*.03;const mid=[ty-th/2,ty+th/2];rows.slice(upN).forEach(doRow);
  if(tk)out.push({k:'ticket',t:'ticket',cx:W/2,cy:ty,w:tw,h:th,r:-.012});
  const ph=out.filter(o=>o.t==='pic');st.words.forEach((w,i)=>{const o=ph.length?ph[Math.floor(i*ph.length/st.words.length+ph.length/st.words.length/2)]:{cx:W/2,cy:top+i*W*.12,h:0,w:0};out.push({k:'w'+w,t:'word',txt:w,i,cx:o.cx,cy:o.cy+o.h*.36,r:(r()-.5)*.12})});
 }else{
  const fl=me&&n>3?2:0,N=n-fl,cols=2+(N>6)+(N>12),mh=me?(N?Math.min(W*.56,(bot-top)*.42):Math.min(W*.95,bot-top-th)):0,mw=mh*.82,gap=mh+th*(me?1.04:1),area=bot-top-gap,rowsN=Math.ceil(N/cols),up=me?Math.floor(rowsN/2):Math.ceil(rowsN/2);const s=Math.min(W*.96/cols*(cols===3?1.1:1.02),area/Math.max(rowsN,1)*(N>9?1.02:.98));
  ids.slice(0,N).forEach((id,i)=>{const row=Math.floor(i/cols),c=i%cols,inR=Math.min(cols,N-row*cols),rh=area/rowsN;const y=top+rh*(row+.5)+(row>=up?gap:0);out.push({k:id,t:'pic',cap:1,cx:W/2+(c-(inR-1)/2)*W*.95/cols+(r()-.5)*W*.03,cy:y+(r()-.5)*W*.03,w:s*.86,h:s,r:(r()-.5)*.24})});
  const y0=top+area/Math.max(rowsN,1)*(rowsN?up:0);
  ids.slice(N).forEach((id,i)=>out.push({k:id,t:'pic',cap:1,cx:W*(i?.845:.155),cy:y0+mh/2+(r()-.5)*W*.04,w:W*.26,h:W*.31,r:(r()-.5)*.24}));
  if(tk)out.push({k:'ticket',t:'ticket',cx:W/2,cy:y0+gap-th/2,w:tw,h:th,r:.025});
  if(me)out.push({k:'me',t:'me',cx:W/2,cy:y0+mh/2,w:mw,h:mh,r:-.02});
  const pp=out.filter((o,i)=>o.t==='pic'&&i<N);st.words.forEach((w,i)=>{const o=pp[Math.floor((i+.5)*pp.length/st.words.length)]||{cx:W/2,cy:me?y0+mh-W*(.07+.1*(st.words.length-1-i)):top+i*W*.12,h:0};out.push({k:'w'+w,t:'word',txt:w,i,cx:o.cx,cy:o.cy-o.h*.27,r:(r()-.5)*.16})});
 }
 const O=st.ov[st.fmt+st.ly]||{};out.forEach(o=>{const v=O[o.k]||{};o.cx+=(v.x||0)*W;o.cy+=(v.y||0)*W;o.s=v.s||1;o.r+=v.r||0});return out}
function wordSize(c,o,W){const hand=o.i%2;o.f=(hand?'600 $px Caveat':'400 $px "Yeseva One"');o.fs=W*(hand?.074:.054);o.fs=fit(c,o.txt,o.f,Math.round(o.fs),W*.62);o.w=c.measureText(o.txt).width+W*.05;o.h=W*.088;const e=W*.02;const hw=o.w*o.s/2;o.cx=Math.min(W-hw-e,Math.max(hw+e,o.cx))}
function paint(cv,st,W,H,sel){
 cv.width=W;cv.height=H;const c=cv.getContext('2d'),B=BGS[st.bg];c.fillStyle=B[1];c.fillRect(0,0,W,H);
 if(st.fmt==='ticket'){c.save();const k=W*.92/1200;c.translate(W*.04,H/2-300*k);c.scale(k,k);ticket(c,st);c.restore();return[]}
 c.fillStyle=B[2];c.textBaseline='middle';c.textAlign='center';const t=st.name?`${st.name}, 2027`:'My 2027';
 fit(c,t,'400 $px "Yeseva One"',Math.round(W*.115),W*.9);c.fillText(t,W/2,st.fmt==='wall'?H*.258:W*.112);
 const L=layout(st,W,H);
 for(const o of L){if(o.t==='word')wordSize(c,o,W);c.save();c.translate(o.cx,o.cy);c.rotate(o.r);c.scale(o.s,o.s);const x=-o.w/2,y=-o.h/2;
  if(o.t==='pic'){const p=pic(o.k)||{};if(o.cap){c.shadowColor='#0005';c.shadowBlur=W*.018;c.shadowOffsetY=W*.006;c.fillStyle='#fff';c.fillRect(x,y,o.w,o.h);c.shadowColor='transparent';const b=o.w*.055,q=o.h*.15;cover(c,got(o.k),p,x+b,y+b,o.w-2*b,o.h-b-q);if(p.t){c.fillStyle='#13203f';fit(c,p.t,'600 $px Caveat',Math.round(o.w*.115),o.w*.84);c.fillText(p.t,0,o.h/2-q/2)}}else cover(c,got(o.k),p,x,y,o.w,o.h)}
  else if(o.t==='me'){const b=W*.014;c.shadowColor='#0006';c.shadowBlur=W*.03;c.shadowOffsetY=W*.008;c.fillStyle='#fff';c.fillRect(x,y,o.w,o.h);c.shadowColor='transparent';const X=x+b,Y=y+b,w=o.w-2*b,h=o.h-2*b;
   if(st.demo){c.fillStyle=B[3];c.fillRect(X,Y,w,h);c.save();c.beginPath();c.rect(X,Y,w,h);c.clip();c.fillStyle=B[4];c.beginPath();c.arc(0,-h*.12,w*.2,0,7);c.fill();c.beginPath();c.ellipse(0,h*.42,w*.38,h*.3,0,0,7);c.fill();c.restore();c.fillStyle='#13203f';c.textAlign='center';c.textBaseline='middle';fit(c,'It is me','400 $px "Yeseva One"',Math.round(w*.15),w*.7);c.fillText('It is me',0,h*.36)}else cover(c,got('me'),S.me,X,Y,w,h)}
  else if(o.t==='ticket'){const k=o.w/1200;c.translate(x,y);c.scale(k,k);ticket(c,st);c.scale(1/k,1/k);c.translate(-x,-y)}
  else{const z=o.i%3,f=z===0?B[4]:z===1?'#ffffff':B[3];c.shadowColor='#0004';c.shadowBlur=W*.012;c.shadowOffsetY=W*.004;c.fillStyle=f;c.beginPath();const j=W*.005;c.moveTo(x,y+j);c.lineTo(x+o.w-j,y);c.lineTo(x+o.w,y+o.h-j);c.lineTo(x+j,y+o.h);c.fill();c.shadowColor='transparent';const l=parseInt(f.slice(1).padEnd(6,f.slice(1)),16);c.fillStyle=((l>>16)*.3+(l>>8&255)*.59+(l&255)*.11)>150?'#13203f':'#fff';c.textAlign='center';c.textBaseline='middle';c.font=o.f.replace('$',o.fs);c.fillText(o.txt,0,o.fs*.04)}
  if(sel===o.k){c.strokeStyle='#1f55d8';c.lineWidth=W*.008/o.s;c.setLineDash([W*.02,W*.012]);c.strokeRect(x,y,o.w,o.h)}
  c.restore();c.textAlign='center'}
 return L}

/* steps */
const STEPS=['home','ticket','pics','wordstep','board'];
function go(s){if(s==='board'&&!enough()){say('Choose at least one picture first');s='pics'}S.step=s;save();STEPS.forEach(x=>$(x).hidden=x!==s);$('nav').hidden=s==='home';document.querySelectorAll('nav button').forEach(b=>b.dataset.s===s?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));scrollTo(0,0);sel=null;({home:hero,ticket:tick,pics,wordstep:words,board})[s]()}
document.querySelectorAll('[data-s],[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.s||b.dataset.go));
$('start').onclick=()=>go('ticket');$('tnext').onclick=()=>{S.tk=1;go('pics')};$('tskip').onclick=$('tskip2').onclick=()=>{S.tk=0;if(S.fmt==='ticket')S.fmt='story';album=false;go('pics')};
async function hero(){const st={...S,demo:1,tk:1,kind:'uni',name:'Aru',tests:{nuet:190,sat:1450,ielts:7.5},on:{nuet:1,sat:1,ielts:1},uni:NU,on:IELTS?{ielts:1}:{nuet:1,sat:1,ielts:1},school:'seds',date:'',yes:['nudome','desk','macbook','tokyo','latte','atrium','stars','fireworks','ps5'],words:['I got in','One quiz a day','Dream big'],fmt:'story',ly:'mosaic',bg:0,seed:1,ov:{}};
 await Promise.all([fonts(),logo('nu'),logo('seds'),...st.yes.map(need)]);st.yes=st.yes.filter(got);paint($('hero'),st,810,1440)}

/* ticket step */
S.uni??=NU;S.kind??='uni';S.dream??={};const kd=()=>KINDS.find(k=>k[0]===S.kind)||KINDS[0];$('uni').oninput=e=>{const v=e.target.value.trim();if(S.kind==='uni')S.uni=v||NU;else S.dream[S.kind]=v;save();tick()};
KINDS.forEach(([id,n])=>{const b=mk('button',{type:'button',textContent:n});b.dataset.k=id;b.onclick=()=>{S.kind=id;save();kind();tick()};$('kinds').append(b)});
function kind(){const k=kd(),u=k[0]==='uni';document.querySelectorAll('#kinds button').forEach(b=>b.ariaPressed=b.dataset.k===k[0]);$('counts').hidden=!u;$('ul').textContent=u?'Where I am going':k[2];$('uni').value=u?S.uni:S.dream[k[0]]||'';$('uni').placeholder=u?'':k[4];$('dl2').textContent=u?'Exam date, if you know it':'Date, if you know it'}
kind();$('name').value=S.name;$('date').value=S.date;
$('name').oninput=e=>{S.name=e.target.value.trim();save();prev()};$('date').oninput=e=>{S.date=e.target.value;save();prev()};
TESTS.forEach(([k,n,lo,hi,step])=>{const f=v=>k==='ielts'?(+v).toFixed(1):v,out=mk('output',{}),rg=mk('input',{type:'range',min:lo,max:hi,step,id:'r-'+k,ariaLabel:n+' target score'}),ck=mk('input',{type:'checkbox',checked:!!S.on[k],id:'c-'+k});rg.value=S.tests[k];
 const set=v=>{v=Math.min(hi,Math.max(lo,+v));S.tests[k]=v;rg.value=v;out.value=f(v);save();prev()};
 const st=(t,d)=>{const b=mk('button',{type:'button',textContent:t,ariaLabel:`${n} ${d>0?'up':'down'}`});let a,q;const stop=()=>{clearTimeout(a);clearInterval(q)};b.onclick=()=>set(+(S.tests[k]+d*step).toFixed(1));b.onpointerdown=()=>{a=setTimeout(()=>q=setInterval(()=>set(+(S.tests[k]+d*step).toFixed(1)),70),400)};b.onpointerup=b.onpointerleave=b.onpointercancel=stop;return b};
 const row=mk('div',{className:'count'},mk('label',{},ck,n),mk('div',{className:'st'},st('−',-1),out,st('+',1)),rg);
 rg.oninput=()=>set(rg.value);const tog=()=>{S.on[k]=+ck.checked;row.classList.toggle('off',!ck.checked);save();prev()};ck.onchange=tog;out.value=f(S.tests[k]);row.classList.toggle('off',!S.on[k]);$('counts').append(row)});
SCHOOLS.forEach(([id,n])=>{const b=mk('button',{type:'button'},n);b.dataset.id=id;if(id)logo(id).then(i=>i&&b.prepend(mk('img',{src:i.src,alt:''})));b.onclick=()=>{S.school=id;save();tick()};$('schools').append(b)});
function prev(){const c=$('tprev').getContext('2d');c.clearRect(0,0,1200,640);c.save();c.translate(18,12);c.scale(.97,.97);ticket(c,S);c.restore()}
async function tick(){$('sf').hidden=S.kind!=='uni'||S.uni!==NU;document.querySelectorAll('#schools button').forEach(b=>b.ariaPressed=b.dataset.id===S.school);prev();await Promise.all([fonts(),logo('nu'),S.school&&logo(S.school)]);prev()}

/* cards */
let album=S.yes.length>=MAX,cat='All';
const uniCard=p=>['NU','Cities','Study'].includes(p.g),rest=()=>{const l=PICS.filter(p=>!S.seen.includes(p.id)&&!S.yes.includes(p.id)&&!BAD.has(p.id));return S.kind==='uni'?l:[...l.filter(p=>!uniCard(p)),...l.filter(uniCard)]}; // not applying anywhere: university cards come last
function pics(){meBtn();$('play').hidden=album;$('album').hidden=!album;album?grid():deck()}
function dots(){$('dots').replaceChildren(...[...Array(Math.max(9,S.yes.length))].map((_,i)=>{const s=mk('span');const im=S.yes[i]&&got(S.yes[i]);if(S.yes[i]){s.className='on';if(im)s.style.backgroundImage=`url("${im.src}")`;else need(S.yes[i])?.then(()=>S.step==='pics'&&!album&&dots())}return s}));$('dots').scrollLeft=9999}
async function deck(){dots();const q=rest();if(S.yes.length>=MAX||!q.length){album=true;return pics()}
 q.slice(1,5).forEach(p=>need(p.id));$('left').textContent=S.yes.length?`${S.yes.length} chosen. Stop when you like, ${MAX} is the most.`:`Choose up to ${MAX} pictures. Swipe right for mine.`;$('enough').disabled=!enough();$('undo').disabled=!S.seen.length;
 const p=q[0];if(!await need(p.id))return deck();if(rest()[0]!==p)return;
 const nx=q[1]&&await need(q[1].id);if(rest()[0]!==p||album)return;
 const card=(p,im)=>mk('div',{className:'pc'},mk('img',{src:im.src,alt:p.t,draggable:false}),mk('b',{textContent:p.t}));
 const top=card(p,got(p.id));top.querySelector('img').style.objectPosition=`${p.x}% ${p.y}%`;const y=mk('i',{className:'y',textContent:'Mine'}),n=mk('i',{className:'n',textContent:'Not mine'});top.append(y,n);
 $('deck').replaceChildren(...(nx?[card(q[1],nx)]:[mk('div')]),top);
 let x0=null,dx=0;top.onpointerdown=e=>{x0=e.clientX;top.setPointerCapture(e.pointerId);top.classList.remove('go')};
 top.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;top.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;y.style.opacity=Math.max(0,dx/90);n.style.opacity=Math.max(0,-dx/90)};
 top.onpointerup=top.onpointercancel=e=>{if(x0===null)return;x0=null;if(e.type==='pointerup'&&Math.abs(dx)>80)choose(dx>0);else{top.classList.add('go');top.style.transform='';y.style.opacity=n.style.opacity=0}dx=0}}
let busy=0;function choose(yes){const t=$('deck').lastElementChild,p=rest()[0];if(busy||!t?.classList.contains('pc')||!p)return;busy=1;t.classList.add('go');t.style.transform=`translateX(${yes?130:-130}%) rotate(${yes?18:-18}deg)`;t.style.opacity=0;setTimeout(()=>{busy=0;S.seen.push(p.id);if(yes){S.yes.push(p.id);S.ov={}}save();S.step==='pics'&&pics()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:240)}
$('yes').onclick=()=>choose(true);$('no').onclick=()=>choose(false);$('all').onclick=()=>{album=true;pics()};
$('undo').onclick=()=>{if(busy)return;const id=S.seen.pop();S.yes=S.yes.filter(x=>x!==id);save();deck()};
addEventListener('keydown',e=>{if(S.step!=='pics'||album||/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight')choose(true);if(e.key==='ArrowLeft')choose(false)});
$('again').onclick=()=>{if(S.yes.length>=MAX)return say(`You have ${MAX}. Tap one to take it off first.`);if(!rest().length)S.seen=S.yes.slice();album=false;pics()};
function flip(id){if(S.yes.includes(id)){S.yes=S.yes.filter(x=>x!==id)}else{if(S.yes.length>=MAX)return say(`${MAX} is the limit. Tap a chosen one to take it off.`);S.yes.push(id);if(!S.seen.includes(id))S.seen.push(id)}S.ov={};save();grid()}
function grid(){$('acount').textContent=`${S.yes.length} of ${MAX} chosen. Tap to add or take off.`;$('pnext').disabled=!enough();
 $('cats').replaceChildren(...['All','Chosen',...new Set(PICS.map(p=>p.g))].map(g=>{const b=mk('button',{textContent:g,ariaPressed:g===cat});b.onclick=()=>{cat=g;grid()};return b}));
 const L=[...S.own,...PICS].filter(p=>!BAD.has(p.id)&&(cat==='All'||(cat==='Chosen'?S.yes.includes(p.id):p.g===cat)));
 const old=new Map([...$('grid').children].map(b=>[b.dataset.id,b]));
 $('grid').replaceChildren(...L.map(p=>{let b=old.get(p.id);if(!b){const i=mk('img',{alt:''});b=mk('button',{type:'button'},i,mk('span',{textContent:p.t||'My photo'}));b.dataset.id=p.id;b.onclick=()=>flip(p.id);need(p.id).then(m=>m?i.src=m.src:b.remove())}b.ariaPressed=S.yes.includes(p.id);return b}))}
const OWNMAX=10,ownFull=()=>{if(S.own.length>=OWNMAX){const i=S.own.findIndex(p=>!S.yes.includes(p.id));if(i<0)return true;S.own.splice(i,1)}return false};$('own').onclick=$('own2').onclick=()=>{if(S.yes.length>=MAX)return say(`${MAX} is the limit. Take one off, then add your photo.`);if(ownFull())return say(`${OWNMAX} own photos is the limit. Take one off in See all first.`);$('file').click()};$('own0').onclick=()=>{album=false;go('pics');$('own2').click()};
$('file').onchange=async e=>{const fs=[...e.target.files];e.target.value='';let n=0,bad=0,full=0;for(const f of fs){if(S.yes.length>=MAX||ownFull()){full=1;break}const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();const k=Math.min(1,840/Math.max(i.width,i.height)),c=mk('canvas',{width:i.width*k,height:i.height*k});c.getContext('2d').drawImage(i,0,0,c.width,c.height);const id='own'+Date.now()+n;S.own.push({id,g:'Mine',t:'',x:50,y:45,src:c.toDataURL('image/jpeg',.78)});await need(id);S.yes.push(id);S.seen.push(id);S.ov={};n++}catch{bad=1}URL.revokeObjectURL(u)}
 if(n){save();if(album)cat='All';if(S.step==='pics')pics()}if(fs.length)say(full?`${n} added. ${S.own.length>=OWNMAX?OWNMAX+' own photos':MAX+' pictures'} is the limit.`:bad?'One file did not open. Try a JPG or PNG photo.':n>1?`${n} photos are on your board`:'Your photo is on your board')};

/* a photo of the person: always in the centre of the board */
function meBtn(){for(const i of['me1','me2']){const b=$(i),t=b.querySelector('span')||b;t.textContent=S.me?'Change my photo':'Photo of me';b.classList.toggle('set',!!S.me);b.style.setProperty('--th',S.me?`url("${S.me.src}")`:'none')}}
let meBack=0;const askMe=()=>$('mefile').click();$('me1').onclick=$('me2').onclick=()=>{meBack=0;askMe()};
$('mefile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();const k=Math.min(1,1000/Math.max(i.width,i.height)),c=mk('canvas',{width:i.width*k,height:i.height*k});c.getContext('2d').drawImage(i,0,0,c.width,c.height);delete IM.me;BAD.delete('me');S.me={src:c.toDataURL('image/jpeg',.82),x:50,y:35,on:1};await need('me');S.ov={};save();say('You are in the centre of the board');meBack?board():pics()}catch{say('This file did not open. Try a JPG or PNG photo.')}URL.revokeObjectURL(u)};

/* words */
function words(){$('wcount').textContent=`${S.words.length} of ${WMAX} chosen`;$('words').replaceChildren(...[...WORDS,...S.words.filter(w=>!WORDS.includes(w))].map(w=>{const b=mk('button',{type:'button',textContent:w,ariaPressed:S.words.includes(w)});b.onclick=()=>addW(w);return b}))}
function addW(w){if(S.words.includes(w))S.words=S.words.filter(x=>x!==w);else if(S.words.length>=WMAX)return say(`${WMAX} is the limit. Tap a chosen one to take it off.`);else S.words.push(w);save();words()}
$('wf').onsubmit=e=>{e.preventDefault();const w=$('wown').value.trim();if(!w)return;if(!S.words.includes(w))addW(w);if(S.words.includes(w))$('wown').value=''};

/* board */
let sel=null,items=[];
const seg=(el,arr,cur,on)=>el.replaceChildren(...arr.map(([k,n,c])=>{const b=mk('button',{type:'button',ariaPressed:k===cur});if(c){b.className='sw';b.style.background=c;b.ariaLabel=b.title=n}else b.textContent=n;b.onclick=()=>on(k);return b}));
const redraw=()=>{const[,W,H]=FM[S.fmt];items=paint($('cv'),S,W,H,sel);$('tool').hidden=!sel;$('hint').hidden=!!sel;$('cv').classList.toggle('sel',!!sel);0};
const upd=o=>{Object.assign(S,o);sel=null;save();board()};
async function board(){$('bt').textContent=S.name?`${S.name}, your 2027`:'Your 2027';
 seg($('has'),[['me','Me'],['tk','Ticket']],'',k=>{if(k==='tk'){S.tk=S.tk===0?1:0;if(!S.tk&&S.fmt==='ticket')S.fmt='story'}else if(!S.me){meBack=1;return askMe()}else if(S.me.on&&!S.yes.length)return say('Keep at least one picture');else S.me.on=S.me.on?0:1;upd({ov:{}})});[...$('has').children].forEach((b,i)=>b.ariaPressed=i?S.tk!==0:!!S.me?.on);
 seg($('fmt'),Object.entries(FM).filter(([k])=>k!=='ticket'||S.tk!==0).map(([k,v])=>[k,v[0]]),S.fmt,k=>upd({fmt:k}));seg($('ly'),[['mosaic','Mosaic'],['polaroid','Polaroids']],S.ly,k=>upd({ly:k}));seg($('bgs'),BGS.map((b,i)=>[i,b[0],b[1]]),S.bg,k=>upd({bg:k}));$('lyf').hidden=$('mix').hidden=S.fmt==='ticket';
 await Promise.all([fonts(),logo('nu'),S.school&&logo(S.school),S.me&&need('me'),...S.yes.map(need)]);const ok=S.yes.filter(got);if(ok.length!==S.yes.length&&ok.length){S.yes=ok;save()}redraw()}
$('mix').onclick=()=>upd({seed:S.seed+1,ov:{}});
const ov=k=>((S.ov[S.fmt+S.ly]??={})[k]??={x:0,y:0,s:1,r:0});
const at=e=>{const b=$('cv').getBoundingClientRect(),k=$('cv').width/b.width;return[(e.clientX-b.left)*k,(e.clientY-b.top)*k]};
const hit=(x,y,not)=>items.findLast(o=>{if(o.k===not)return;const a=x-o.cx,b=y-o.cy,c=Math.cos(-o.r),s=Math.sin(-o.r);return Math.abs(a*c-b*s)<=o.w*o.s/2&&Math.abs(a*s+b*c)<=o.h*o.s/2});
let dr=null;const cv=$('cv');
cv.onpointerdown=e=>{const[x,y]=at(e),o=hit(x,y);dr=o?{k:o.k,t:o.t,x,y,mv:0,was:sel===o.k,v:{...ov(o.k)}}:null;if(!o&&sel){sel=null;redraw()}if(o&&(sel===o.k||e.pointerType==='mouse'))cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!dr)return;const[x,y]=at(e),W=cv.width;if(!dr.mv&&Math.hypot(x-dr.x,y-dr.y)<W*.012)return;if(e.pointerType!=='mouse'&&!dr.was)return;dr.mv=1;sel=dr.k;Object.assign(ov(dr.k),{x:dr.v.x+(x-dr.x)/W,y:dr.v.y+(y-dr.y)/W});redraw()};
cv.onpointercancel=()=>{dr=null};
cv.onpointerup=e=>{if(!dr)return;const[x,y]=at(e);if(!dr.mv){sel=dr.was?null:dr.k}
 else if(S.ly==='mosaic'&&dr.t==='pic'){Object.assign(ov(dr.k),dr.v);const o=items.filter(i=>i.t==='pic'&&i.k!==dr.k).find(o=>Math.abs(x-o.cx)<=o.w*o.s/2&&Math.abs(y-o.cy)<=o.h*o.s/2);if(o){const pos=items.filter(i=>i.t==='pic').map(i=>i.k);const a=S.yes.indexOf(dr.k),b=S.yes.indexOf(o.k);[S.yes[a],S.yes[b]]=[S.yes[b],S.yes[a]]}sel=null}
 dr=null;save();redraw()};
const tw=f=>()=>{if(!sel)return;f(ov(sel));save();redraw()};
$('big').onclick=tw(v=>v.s=Math.min(2.5,v.s*1.12));$('small').onclick=tw(v=>v.s=Math.max(.4,v.s/1.12));$('turn').onclick=tw(v=>v.r+=.09);$('ok').onclick=()=>{sel=null;redraw()};
$('del').onclick=()=>{if(sel==='ticket')S.tk=0;else if(sel==='me'){if(!S.yes.length)return say('Keep at least one picture');S.me.on=0}else if(sel.startsWith('w')&&S.words.includes(sel.slice(1)))S.words=S.words.filter(w=>w!==sel.slice(1));else if(S.yes.length>1||S.me?.on){S.yes=S.yes.filter(i=>i!==sel);album=false}else return say('Keep at least one picture');sel=null;save();board()};
cv.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(e.key==='Enter'){const i=items.findIndex(o=>o.k===sel);sel=items[(i+1)%items.length]?.k;redraw()}else if(d&&sel){e.preventDefault();const v=ov(sel);v.x+=d[0]*.01;v.y+=d[1]*.01;save();redraw()}else if(e.key==='Escape'){sel=null;redraw()}};

/* saving */
let host=null;self.claude?.use?.('downloads').then(d=>host=d).catch(()=>0);
const blobOf=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
async function toPdf(c){const j=new Uint8Array(await(await blobOf(c,'image/jpeg',.93)).arrayBuffer()),W=595.28,H=S.fmt==='a4'?841.89:+(W*c.height/c.width).toFixed(2),en=new TextEncoder(),parts=[],off=[];let n=0;const add=x=>{const b=typeof x==='string'?en.encode(x):x;parts.push(b);n+=b.length};const obj=(i,...x)=>{off[i]=n;add(i+' 0 obj\n');x.forEach(add);add('\nendobj\n')};
 add('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');obj(3,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>`);
 obj(4,`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`,j,'\nendstream');const s=`q ${W} 0 0 ${H} 0 0 cm /I Do Q`;obj(5,`<</Length ${s.length}>>stream\n${s}\nendstream`);
 const x=n;add('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(i=>String(off[i]).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
let file=null,url;
async function put(){try{if(host){await host.save({filename:file.name,data:file});return say('Saved')}const a=mk('a',{href:url,download:file.name});document.body.append(a);a.click();a.remove()}catch(e){if(e?.code!=='declined')say('Saving did not work here. Hold the picture to save it.')}}
async function make(k){sel=null;redraw();const c=$('cv'),b=k==='pdf'?await toPdf(c):await blobOf(c,'image/png');file=new File([b],`vision-board-2027-${S.fmt}.${k}`,{type:b.type});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file);
 $('out').src=k==='png'?url:c.toDataURL('image/jpeg',.7);$('dl').textContent='Save '+k.toUpperCase();$('dtext').textContent=k==='png'?'On a phone you can also hold the picture and save it to Photos.':'The PDF is one page, ready to print.';let sh=false;try{sh=!host&&navigator.canShare?.({files:[file]})}catch{}$('share').hidden=!sh;$('dlg').showModal()}
$('png').onclick=()=>make('png');$('pdf').onclick=()=>make('pdf');$('dl').onclick=put;$('cls').onclick=()=>$('dlg').close();$('share').onclick=()=>navigator.share({files:[file]}).catch(()=>0);
$('credits').textContent=PICS.filter(p=>p.c!==CC0&&p.c!==UNS).map(p=>`${p.t}: ${p.c}`).join('. ')+`. ${PICS.filter(p=>p.c===UNS).map(p=>p.t).join(', ')}: Unsplash. Photos were cropped. All other photos are in the public domain (CC0).`+(LOGOS?' The NU logo and school emblems belong to Nazarbayev University.':'')+' This page is made by Brilliant and is not an official page of Nazarbayev University.';
go(S.step)
}
