// SAT Daily Challenge: answers, scores and rating. Bound to the results spreadsheet.
/** @OnlyCurrentDoc */
var TZ='Asia/Almaty';
var MOD=['R&W 1','R&W 2','Math 1','Math 2'];
var H={
 'Дни':['День','Дата (ГГГГ-ММ-ДД)','Практис','Ключ шифра','Ответы'],
 'Ответы':['Когда','Имя','День','Модуль','Верно','Всего','Минут','Срок','Ответы ученика (✗ = неверно)','raw','Режим'],
 'Слова':['Когда','Имя','День','Лучший результат','Последний результат','Слова с ошибкой'],
 'Черновики':['id','Когда','json'],
 'Кто сделал':['Имя']};
function sh(n){var s=SpreadsheetApp.getActiveSpreadsheet(),x=s.getSheetByName(n);if(!x){x=s.insertSheet(n);x.appendRow(H[n]);x.setFrozenRows(1)}return x}
function rows(n){var v=sh(n).getDataRange().getValues();return v.slice(1)}
function setup(){for(var n in H)sh(n);return 'ok'}
function ymd(d){return d instanceof Date?Utilities.formatDate(d,TZ,'yyyy-MM-dd'):String(d||'').trim()}
function today(){return Utilities.formatDate(new Date(),TZ,'yyyy-MM-dd')}
function now(){return Utilities.formatDate(new Date(),TZ,'yyyy-MM-dd HH:mm')}
function clean(n){return String(n||'').normalize('NFC').replace(/[^\p{L}\p{M}' .-]/gu,' ').replace(/\s+/g,' ').replace(/^[ '.-]+/,'').trim().slice(0,50)}
function id(n){return clean(n).toLowerCase()}
function days(){var t=today();return rows('Дни').filter(function(r){return r[0]!==''}).map(function(r){var d=ymd(r[1]);
 return {d:+r[0],date:d,title:String(r[2]),k:String(r[3]),a:JSON.parse(r[4]),open:!d||t>=d}})}
function num(s){s=String(s).trim();if(/^-?\d+\/\d+$/.test(s)){var p=s.split('/');return +p[1]?p[0]/p[1]:NaN}return /^-?(\d+\.?\d*|\.\d+)$/.test(s)?Number(s):NaN}
function ok(e,k){
 if(!Array.isArray(k))return e===k;
 e=String(e||'').trim();var v=num(e);if(!e||isNaN(v))return false;
 var neg=e[0]==='-',mx=neg?6:5;if(e.length>mx)return false;
 return k.some(function(x){var r=/^(-?[\d.]+)\.\.(-?[\d.]+)$/.exec(x);if(r&&x.indexOf('..')>0){var ab=x.split('..').map(Number);return v>=ab[0]&&v<=ab[1]}
  var n=num(x);if(isNaN(n))return false;if(Math.abs(v-n)<1e-9)return true;
  if(e.indexOf('.')>=0&&e.length===mx)return Math.abs(v-n)<Math.pow(10,-e.split('.')[1].length);return false})}
function find(name,day){var i=id(name);return rows('Ответы').filter(function(r){return id(r[1])===i&&(day==null||+r[2]===day)})}
function one(r,D){var d=D.filter(function(x){return x.d===+r[2]})[0],m=MOD.indexOf(r[3]);return {d:+r[2],m:m,c:+r[4],mins:+r[6],late:r[7]==='late',nt:r[10]==='без таймера'?1:0,ans:JSON.parse(r[9]),key:d.a[m],date:String(r[0] instanceof Date?Utilities.formatDate(r[0],TZ,'yyyy-MM-dd HH:mm'):r[0])}}
function state(name){var D=days(),i=id(name),t=now();
 return {ok:1,now:Date.now(),days:D.map(function(x){return {d:x.d,date:x.date,title:x.title,open:x.open,k:x.open?x.k:''}}),
  mods:i?find(name).map(function(r){return one(r,D)}):[],
  voc:i?rows('Слова').filter(function(r){return id(r[1])===i}).map(function(r){return {d:+r[2],best:+r[3],last:+r[4],miss:String(r[5]||'').split(', ').filter(String)}}):[],
  drafts:i?rows('Черновики').filter(function(r){return String(r[0]).indexOf(i+'|')===0&&r[2]}).map(function(r){var p=String(r[0]).split('|');return {d:+p[1],m:+p[2],x:JSON.parse(r[2])}}):[]}}
function rate(){var c=CacheService.getScriptCache(),h=c.get('rate');if(h)return JSON.parse(h);
 var P={};var g=function(n){var i=id(n);return P[i]=P[i]||{n:clean(n),days:{}}},y=function(p,d){return p.days[d]=p.days[d]||{c:[null,null,null,null],late:0,nt:0,v:null}};
 rows('Ответы').forEach(function(r){var x=y(g(r[1]),r[2]);x.c[MOD.indexOf(r[3])]=+r[4];if(r[7]==='late')x.late++;if(r[10]==='без таймера')x.nt++});
 rows('Слова').forEach(function(r){y(g(r[1]),r[2]).v=+r[3]});
 var o={ok:1,days:days().filter(function(x){return x.open}).map(function(x){return x.d}),people:Object.keys(P).map(function(k){return P[k]})};
 try{c.put('rate',JSON.stringify(o),120)}catch(e){}return o}
function submit(b){var D=days(),d=D.filter(function(x){return x.d===+b.day&&x.open})[0],m=+b.m,n=clean(b.name);
 if(!d||!(m>=0&&m<4)||n.length<2)return {ok:0,err:'bad'};
 var old=find(n,d.d).filter(function(r){return r[3]===MOD[m]})[0];if(old)return {ok:1,r:one(old,D)};
 var K=d.a[m],A=K.map(function(_,i){var a=String((b.ans||[])[i]||'');return /^[A-D]$|^[-0-9.\/]{1,6}$/.test(a)?a:''}),c=0;
 var txt=K.map(function(k,i){var g=ok(A[i],k);if(g)c++;return (i+1)+':'+(A[i]||'—')+(g?'':'✗')}).join('  ');
 var late=d.date&&today()>d.date?'late':'вовремя';
 var r=[now(),n,d.d,MOD[m],c,K.length,Math.max(1,Math.min(999,Math.round(+b.mins||1))),late,txt,JSON.stringify(A),b.nt?'без таймера':'с таймером'];
 sh('Ответы').appendRow(r);drop(n,d.d,m);board();return {ok:1,r:one(r,D)}}
function drop(n,d,m){put('Черновики',id(n)+'|'+d+'|'+m,null)}
function put(s,key,row){var x=sh(s),v=x.getDataRange().getValues();for(var i=1;i<v.length;i++)if(v[i][0]===key){if(row)x.getRange(i+1,1,1,row.length).setValues([row]);else x.deleteRow(i+1);return}if(row)x.appendRow(row)}
function draft(b){var n=clean(b.name),m=+b.m,d=+b.day,j=JSON.stringify(b.x||{});if(n.length<2||j.length>9000||!(m>=0&&m<4)||!days().some(function(x){return x.d===d&&x.open}))return {ok:0};
 if(find(n,d).some(function(r){return r[3]===MOD[m]}))return {ok:1};
 var k=id(n)+'|'+d+'|'+m;put('Черновики',k,[k,now(),j]);return {ok:1}}
function voc(b){var n=clean(b.name),d=+b.day,s=Math.max(0,Math.min(15,+b.score||0)),miss=(b.miss||[]).slice(0,15).map(function(w){return String(w).replace(/[^a-z-]/gi,'').slice(0,20)}).join(', ');
 if(n.length<2||!days().some(function(x){return x.d===d&&x.open}))return {ok:0};
 var x=sh('Слова'),v=x.getDataRange().getValues();
 for(var i=1;i<v.length;i++)if(id(v[i][1])===id(n)&&+v[i][2]===d){x.getRange(i+1,1,1,6).setValues([[now(),n,d,Math.max(s,+v[i][3]),s,miss]]);board();return {ok:1}}
 x.appendRow([now(),n,d,s,s,miss]);board();return {ok:1}}
function board(){CacheService.getScriptCache().remove('rate');var o=rate(),x=sh('Кто сделал'),h=['Имя'];o.days.forEach(function(d){h.push('День '+d+': модулей','День '+d+': опоздал','День '+d+': слова')});
 var R=o.people.map(function(p){var r=[p.n];o.days.forEach(function(d){var y=p.days[d];r.push(y?y.c.filter(function(z){return z!=null}).length+' из 4'+(y.nt?' (без таймера: '+y.nt+')':''):'не начал',y&&y.late?'late ×'+y.late:'',y&&y.v!=null?y.v:'')});return r}).sort(function(a,b){return a[0]<b[0]?-1:1});
 x.clearContents();x.getRange(1,1,R.length+1,h.length).setNumberFormat('@').setValues([h].concat(R))}
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function doGet(e){try{return out(e.parameter.a==='rate'?rate():state(e.parameter.name))}catch(x){return out({ok:0,err:String(x)})}}
function doPost(e){var l=LockService.getScriptLock();try{l.waitLock(25000);var b=JSON.parse(e.postData.contents);return out(({submit:submit,draft:draft,voc:voc}[b.a]||function(){return {ok:0}})(b))}catch(x){return out({ok:0,err:String(x)})}finally{l.releaseLock()}}
