/* Replenish card, simple version: one SKU at a time, five facts, boxes and loose units with the sum, summary. Data: window.REPLENISH_DATA.
   Two rounds (30 Dec 2026): rows with rd 1 / 2, C.none and C.unlisted ('SKU:round ...'), C.all = every SKU with the flag; the summary counts them. Without rd it is the old card.
   C.list = the rows as short text: SKU|round|at|days|Sharjah|box|start|wanted (C100/23 = Check: sold 100 in 23 days in stock)|other days|profit|last sale|on the way, a space between SKUs. Design only, no business data. */
(function(){
var C=window.REPLENISH_DATA,box=document.getElementById('repl');if(!C||!box)return;
if(C.list)C.rows=C.list.split(' ').filter(Boolean).map(function(v){var a=v.split('|'),n=function(k){return a[k]===''?null:+a[k]};return {s:a[0],rd:n(1),at:n(2),c:n(3)||0,sh:n(4),u:n(5),q:n(6),ck:a[7].charAt(0)==='C'?a[7].slice(1).split('/'):null,want:a[7].charAt(0)==='C'?0:n(7),amz:n(8),pm:n(9),ls:a[10].replace('_',' '),way:n(11)}});
var st=document.createElement('style');st.textContent=`
.rp{background:var(--surface-2);border:1px solid #EBCB86;border-radius:12px;overflow:hidden;color:var(--text-primary);font-size:13px;line-height:1.4;max-width:420px;padding:10px 18px 14px;text-align:left}
.rp,.rp *{box-sizing:border-box}
.rp [role=button]{cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.rp [role=button]:active{opacity:.55}
.rp .off{opacity:.25!important;pointer-events:none}
.rp .hd{height:38px;padding-right:100px;display:flex;align-items:center;white-space:nowrap}
.rp .lk{color:#8A5A00;font-weight:500;padding:9px 12px 9px 0}
.rp .bd{min-height:336px}
.rp .g{color:var(--text-secondary);font-size:12px}.rp .red{color:#CE2C31}.rp .amb{color:#8A5A00}.rp .grn{color:#218358}
.rp .pr{display:flex;align-items:center;gap:12px;height:48px;margin-top:2px}.rp .pr b{font-weight:500;font-size:16px}.rp .pr .ti{font-size:18px}
.rp .ph{width:44px;height:44px;flex:none;object-fit:contain;background:#fff;border-radius:6px;display:block}

.rp .q{display:grid;grid-template-columns:minmax(0,1fr) 114px 50px;column-gap:6px;align-items:center;height:40px;margin-top:8px;font-size:14px;white-space:nowrap}.rp .qq{margin-top:16px}.rp .q b{font-weight:500;text-align:right}.rp .q>span{font-size:13px;letter-spacing:-.1px}
.rp .sp{display:flex;align-items:center;justify-content:space-between}.rp .r{width:36px;height:36px;flex:none;border:1px solid var(--border-strong);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;color:var(--text-secondary)}
.rp input{width:42px!important;max-width:42px!important;min-width:0!important;height:40px!important;margin:0!important;padding:0!important;flex:none;text-align:center!important;font-size:18px!important;font-weight:500!important;font-family:inherit;color:inherit!important;background:transparent!important;border:0!important;border-radius:8px!important;box-shadow:none!important}
.rp .pr .nm{min-width:0;line-height:1.3}.rp .pr .nm b{display:block}.rp .sec{height:44px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px;font-weight:500;border-top:1px solid var(--border)}.rp .sec .ti{font-size:16px;color:var(--text-secondary)}.rp .nl{font-size:12px;color:var(--text-secondary);line-height:1.7;padding-bottom:8px;overflow-wrap:anywhere}
.rp .w{text-align:center;font-size:12px;margin-top:10px;height:18px}
.rp .d{margin-top:10px;font-size:14px}.rp .d div{display:flex;justify-content:space-between;gap:10px;padding:4px 0}.rp .d div>span:first-child{color:var(--text-secondary)}.rp .d b{font-weight:500}
.rp .ft{display:flex;align-items:center;gap:4px;margin:8px -8px 0}.rp .a{width:44px;height:42px;flex:none;display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--text-secondary)}
.rp .go{flex:1;min-width:0;height:42px;border-radius:8px;background:#D9A21A;color:#fff;font-size:14px;font-weight:500;display:flex;align-items:center;justify-content:center;white-space:nowrap}
.rp table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0;font-size:13px;color:var(--text-primary);line-height:1.4}.rp th{font-weight:400;font-size:12px;color:var(--text-secondary);padding:6px 0;text-align:right}.rp td{padding:3px 0;height:42px;text-align:right}.rp th:first-child,.rp td:first-child{text-align:left}
.rp .pc{display:flex;align-items:center;gap:10px}.rp .pc .ph{width:30px;height:30px}.rp .pc .ti{font-size:16px}.rp .tot td{font-weight:500;border-top:1px solid var(--border)}`;
document.head.appendChild(st);
box.innerHTML='<div class="rp"><div class="hd"></div><div class="bd"></div><div class="ft"><div class="a" data-pv role="button" tabindex="0" aria-label="Previous SKU"><i class="ti ti-chevron-left" aria-hidden="true"></i></div><div class="go" data-ok role="button" tabindex="0"></div><div class="a" data-nx role="button" tabindex="0" aria-label="Next SKU"><i class="ti ti-chevron-right" aria-hidden="true"></i></div></div></div>';
var R=box.firstChild,D=C.rows,N=D.length,i=0,last=0,q=function(s){return R.querySelector(s)},HD=q('.hd'),BD=q('.bd'),OK=q('[data-ok]'),PV=q('[data-pv]'),NX=q('[data-nx]'),KEY='rpl:'+C.id,RN={1:'Active',2:'Discontinued'},TWO=D.some(function(x){return x.rd}),open=null;
function of(k){return D.filter(function(x){return x.rd===k})}
function left(k){return of(k).filter(function(x){return !x.ok})}
function lst(t,k){return (t||'').split(' ').filter(Boolean).map(function(v){return v.split(':')}).filter(function(v){return !k||+v[1]===k})}
function miss(){var h={};D.forEach(function(x){h[x.s]=1});lst(C.none).concat(lst(C.unlisted)).forEach(function(v){h[v[0]]=1});return (C.all||'').split(' ').filter(function(v){return v&&!h[v]})}
D.forEach(function(x){x.b=x.u?Math.floor(x.q/x.u):0;x.l=x.q-x.b*(x.u||0);x.ok=false});
try{if(C.id)JSON.parse(localStorage.getItem(KEY)||'[]').forEach(function(o){D.forEach(function(x){if(x.s===o[0]){x.b=o[1];x.l=o[2];x.ok=!!o[3]}})})}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify(D.map(function(x){return [x.s,x.b,x.l,x.ok?1:0]})))}catch(e){}}
function T(x){return x.b*(x.u||0)+x.l}
function done(){return D.filter(function(x){return x.ok})}
function ph(s){return window.CG_PHOTO?'<img class="ph" alt="" src="'+window.CG_PHOTO(s)+'">':'<div class="ph"></div>'}
function tick(x){return x.ok?'<i class="ti ti-circle-check grn" role="img" aria-label="Reviewed"></i>':''}
function mon(v,d){return v==null?'Not Known':C.currency+' '+v.toFixed(d)}
function line(a,b){return '<div><span>'+a+'</span><b>'+b+'</b></div>'}
function page(x){return '<div class="pr">'+ph(x.s)+(x.rd?'<div class="nm"><b>'+x.s+'</b><span class="g">'+RN[x.rd]+' '+(of(x.rd).indexOf(x)+1)+' of '+of(x.rd).length+'</span></div>':'<b>'+x.s+'</b>')+'<span data-tk></span></div><div class="d">'
+line('At '+C.market,x.at?x.at+' Units, <span class="'+(x.c<7?'red':'')+'">'+Math.round(x.c)+' Days</span>':'<span class="red">'+'No Stock'+'</span>'+(x.ls?', '+(x.ls==='-'?'No Sales':'Last Sale '+x.ls):''))
+line('Suggested',x.ck?'<span class="amb">Check</span>, '+(+x.ck[1]?(+x.ck[0]?'Sold '+x.ck[0]:'No Sales')+' In '+x.ck[1]+(x.ck[1]==='1'?' Day':' Days'):'You Decide'):x.ls==='-'&&!x.want?'You Decide':x.want==null?x.q:x.want)+line('In '+C.from,x.sh)+line('Left After Sending','<span data-lf></span>')
+line('Avg Profit / Month','<span class="'+(x.pm==null?'':x.pm<=0?'red':'')+'">'+mon(x.pm,0)+'</span>')+'</div>'
+'<div class="qq">'+(x.u?ctl('b','Boxes x '+x.u+' pcs'):'')+ctl('l',x.u?'+ Loose Units':'Loose Units')+'</div><div class="w" aria-live="polite"></div>'}
function ctl(k,t){return '<div class="q"><span>'+t+'</span><div class="sp"><div class="r" data-k="'+k+'" data-a="-1" role="button" tabindex="0" aria-label="Less '+t+'"><i class="ti ti-minus" aria-hidden="true"></i></div><input data-in="'+k+'" inputmode="numeric" pattern="[0-9]*" aria-label="'+t+'"><div class="r" data-k="'+k+'" data-a="1" role="button" tabindex="0" aria-label="More '+t+'"><i class="ti ti-plus" aria-hidden="true"></i></div></div><b data-e="'+k+'"></b></div>'}
function sync(){var x=D[i],n=T(x),over=n>x.sh,m='',es=R.querySelectorAll('input');
{if(x.u)q('[data-e=b]').textContent='= '+x.b*x.u;q('[data-e=l]').textContent='= '+x.l;var lf=q('[data-lf]');lf.textContent=x.sh-n;lf.className=over?'red':'';es.forEach(function(e){if(document.activeElement!==e)e.value=x[e.getAttribute('data-in')]});
if(over)m=C.from+' has only '+x.sh+', this is '+n;else if(x.pm!=null&&x.pm<=0)m='Loses money on '+C.market;else if(x.pt)m='Loses money at the price of today';else if(x.way)m=x.way+' units are already on the way';else if(x.amz!=null&&n)m=C.other+' needs these units too';
q('.w').textContent=m;q('.w').className='w '+(over||(x.pm!=null&&x.pm<=0)?'red':'amb')}
q('[data-tk]').innerHTML=tick(x);HD.innerHTML='<div class="lk" data-sm role="button" tabindex="0">Summary '+done().length+'/'+N+'</div>';
OK.textContent=n?'Send '+n:'Skip';OK.classList.toggle('off',over);keep()}
function draw(){var end=i===N;PV.classList.toggle('off',i===0);NX.classList.toggle('off',end);OK.classList.remove('off');
if(!end){last=i;BD.innerHTML=page(D[i]);sync();return}
var y=done(),z=D.filter(function(x){return !x.ok}),b=0,l=0,t=0;y.forEach(function(x){b+=x.b;l+=x.l;t+=T(x)});
HD.innerHTML='<span style="font-weight:500">'+C.company+' - '+C.place+'</span>';
if(TWO){if(open===null)open=D[last].rd;var ms=miss(),n1=lst(C.none),n2=lst(C.unlisted),cnt=(C.all||'').split(' ').filter(Boolean).length;
BD.innerHTML=(left(1).length===0&&left(2).length?'<div class="lk" data-rd="2" role="button" tabindex="0">Start Round 2, Discontinued <i class="ti ti-chevron-right" aria-hidden="true"></i></div>':'')
+[1,2].filter(function(k){return of(k).length}).map(function(k){return sec(k,RN[k],(of(k).length-left(k).length)+' of '+of(k).length)+(open===k?tab(left(k).concat(of(k).filter(function(x){return x.ok}))):'')}).join('')
+(n1.length?sec('n','Nothing In '+C.from,n1.length)+(open==='n'?'<div class="nl">'+n1.map(function(v){return v[0]}).join(', ')+'</div>':''):'')
+(n2.length?sec('u','Not Listed On '+C.market,n2.length)+(open==='u'?'<div class="nl">'+n2.map(function(v){return v[0]+' ('+v[2]+')'}).join(', ')+'</div>':''):'')
+'<table><tr class="tot"><td>Total</td><td>'+t+' Units</td></tr></table>'
+(cnt?'<div class="'+(ms.length?'red':'g')+'" style="padding:2px 0 6px">'+(ms.length?'Missing: '+ms.join(', '):'<i class="ti ti-circle-check grn" aria-hidden="true"></i> '+cnt+' With The Flag, '+cnt+' Shown')+'</div>':'')}
else BD.innerHTML=tab(z.concat(y),'<tr class="tot"><td>Total</td><td>'+b+'</td><td>'+l+'</td><td>'+t+'</td></tr>')+(z.length?'<div class="amb" style="font-size:12px;padding:8px 0">'+z.length+' Not Reviewed, Will Not Be Sent</div>':'');
OK.textContent='Approve '+t+' Units';OK.classList.toggle('off',!t)}
function sec(k,t,n){return '<div class="sec" data-sc="'+k+'" role="button" tabindex="0" aria-expanded="'+(open===k)+'"><span>'+t+'</span><span>'+n+' <i class="ti ti-chevron-'+(open===k?'up':'down')+'" aria-hidden="true"></i></span></div>'}
function tab(a,end){return '<table><colgroup><col style="width:58%"><col style="width:14%"><col style="width:14%"><col style="width:14%"></colgroup><tr><th>SKU</th><th>Boxes</th><th>Loose</th><th>Units</th></tr>'+a.map(function(x){var o=x.ok;return '<tr data-j="'+D.indexOf(x)+'" role="button" tabindex="0" aria-label="Open '+x.s+'"><td><div class="pc"'+(TWO?' style="gap:6px"':'')+'>'+ph(x.s)+'<span class="'+(o?'':'g')+'" style="font-size:'+(TWO?12:13)+'px">'+x.s+'</span>'+(TWO?'':tick(x))+'</div></td><td>'+(o?x.b:'')+'</td><td>'+(o?x.l:'')+'</td><td>'+(o?T(x):'')+'</td></tr>'}).join('')+(end||'')+'</table>'}
function next(){var rd=D[i].rd;for(var n=1;n<=N;n++){var j=(i+n)%N;if(!D[j].ok&&D[j].rd===rd){i=j;draw();return}}open=0;last=i;i=N;draw()}
function act(e){var el=e.target.closest('[role=button]');if(!el||el.classList.contains('off'))return;var x=D[i],n;
if(el.hasAttribute('data-a')){var k=el.getAttribute('data-k');n=Math.max(0,Math.min(9999,x[k]+ +el.getAttribute('data-a')));if(n!==x[k]){x[k]=n;x.ok=false}q('[data-in="'+k+'"]').blur();sync()}
else if(el.hasAttribute('data-j')){i=+el.getAttribute('data-j');draw()}
else if(el.hasAttribute('data-sm')){open=null;i=N;draw()}
else if(el.hasAttribute('data-sc')){var sc=el.getAttribute('data-sc');sc=+sc||sc;open=open===sc?0:sc;draw()}
else if(el.hasAttribute('data-rd')){i=D.indexOf(left(2)[0]);draw()}
else if(el===PV){i=i===N?last:i-1;draw()}
else if(el===NX){i++;open=null;draw()}
else if(el===OK){if(i<N){x.ok=true;keep();next()}else sendPrompt(C.say+' Reviewed: '+done().filter(T).map(function(x){return x.s+' '+T(x)+' ('+x.b+' boxes, '+x.l+' loose)'}).join(', ')+(TWO?'. Looked at and skipped: '+(done().filter(function(x){return !T(x)}).map(function(x){return x.s}).join(', ')||'none'):'')+'. Not reviewed, not sent: '+(D.filter(function(x){return !x.ok}).map(function(x){return x.s}).join(', ')||'none'))}}
R.addEventListener('click',act);
R.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.getAttribute('role')==='button'){e.preventDefault();act(e)}});
R.addEventListener('input',function(e){e.target.value=e.target.value.replace(/\D/g,'').slice(0,4);D[i][e.target.getAttribute('data-in')]=+e.target.value||0;D[i].ok=false;sync()});
R.addEventListener('focusin',function(e){if(e.target.tagName==='INPUT')e.target.select()});
R.addEventListener('focusout',function(e){if(e.target.tagName==='INPUT'&&i<N)e.target.value=D[i][e.target.getAttribute('data-in')]});
draw();
if(!window.CG_PHOTO){var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/gh/bravezlecoeur/commerado-gadgets@e22b10a0760500ad75f1afd7df01309c90a2bde8/photos.js';sc.onload=function(){if(document.activeElement.tagName!=='INPUT')draw()};document.body.appendChild(sc)}
})();
