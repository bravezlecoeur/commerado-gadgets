/* Replenish card, simple version: one SKU at a time, one quantity, details behind the SKU, summary. Data: window.REPLENISH_DATA. Design only, no business data. */
(function(){
var C=window.REPLENISH_DATA,box=document.getElementById('repl');if(!C||!box)return;
var st=document.createElement('style');st.textContent=`
.rp{background:var(--surface-2);border:1px solid #EBCB86;border-radius:12px;overflow:hidden;color:var(--text-primary);font-size:13px;line-height:1.4;max-width:420px;padding:10px 18px 14px;text-align:left}
.rp,.rp *{box-sizing:border-box}
.rp [role=button]{cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.rp [role=button]:active{opacity:.55}
.rp .off{opacity:.25!important;pointer-events:none}
.rp .hd{height:38px;padding-right:100px;display:flex;align-items:center;white-space:nowrap}
.rp .lk{color:#8A5A00;font-weight:500;padding:9px 12px 9px 0}
.rp .bd{min-height:270px}
.rp .g{color:var(--text-secondary);font-size:12px}.rp .red{color:#CE2C31}.rp .amb{color:#8A5A00}.rp .grn{color:#218358}
.rp .pr{display:flex;align-items:center;gap:12px;height:52px;margin-top:4px}.rp .pr b{font-weight:500;font-size:16px}.rp .pr .ti{font-size:18px}
.rp .ph{width:44px;height:44px;flex:none;object-fit:contain;background:#fff;border-radius:6px;display:block}
.rp .t3{display:flex;justify-content:space-between;gap:8px;margin-top:18px;white-space:nowrap}.rp .t3 b{display:block;font-weight:500;font-size:16px;line-height:1.5}
.rp .q{display:flex;align-items:center;justify-content:center;gap:22px;margin-top:24px}.rp .q .r{width:44px;height:44px;border:1px solid var(--border-strong);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;color:var(--text-secondary)}
.rp input{width:92px!important;max-width:92px!important;min-width:0!important;height:46px!important;margin:0!important;padding:0!important;flex:none;text-align:center!important;font-size:34px!important;line-height:46px!important;font-weight:500!important;font-family:inherit;color:inherit!important;background:transparent!important;border:0!important;border-radius:8px!important;box-shadow:none!important}
.rp .s{text-align:center;color:var(--text-secondary);margin-top:4px;height:20px}.rp .w{text-align:center;font-size:12px;margin-top:14px;min-height:18px}
.rp .d{margin-top:12px}.rp .d div{display:flex;justify-content:space-between;padding:6px 0}.rp .d span:first-child{color:var(--text-secondary)}
.rp .ft{display:flex;align-items:center;gap:4px;margin:8px -8px 0}.rp .a{width:44px;height:42px;flex:none;display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--text-secondary)}
.rp .go{flex:1;min-width:0;height:42px;border-radius:8px;background:#D9A21A;color:#fff;font-size:14px;font-weight:500;display:flex;align-items:center;justify-content:center;white-space:nowrap}
.rp table{width:100%;border-collapse:collapse;table-layout:fixed;margin:0;font-size:13px;color:var(--text-primary);line-height:1.4}.rp th{font-weight:400;font-size:12px;color:var(--text-secondary);padding:6px 0;text-align:right}.rp td{padding:3px 0;height:42px;text-align:right}.rp th:first-child,.rp td:first-child{text-align:left}
.rp .pc{display:flex;align-items:center;gap:10px}.rp .pc .ph{width:30px;height:30px}.rp .pc .ti{font-size:16px}.rp .tot td{font-weight:500;border-top:1px solid var(--border)}`;
document.head.appendChild(st);
box.innerHTML='<div class="rp"><div class="hd"></div><div class="bd"></div><div class="ft"><div class="a" data-pv role="button" tabindex="0" aria-label="Previous SKU"><i class="ti ti-chevron-left" aria-hidden="true"></i></div><div class="go" data-ok role="button" tabindex="0"></div><div class="a" data-nx role="button" tabindex="0" aria-label="Next SKU"><i class="ti ti-chevron-right" aria-hidden="true"></i></div></div></div>';
var R=box.firstChild,D=C.rows,N=D.length,i=0,last=0,open=false,q=function(s){return R.querySelector(s)},HD=q('.hd'),BD=q('.bd'),OK=q('[data-ok]'),PV=q('[data-pv]'),NX=q('[data-nx]'),KEY='rpl:'+C.id;
D.forEach(function(x){x.n=x.q;x.ok=false});
try{if(C.id)JSON.parse(localStorage.getItem(KEY)||'[]').forEach(function(o){D.forEach(function(x){if(x.s===o[0]){x.n=o[1];x.ok=!!o[2]}})})}catch(e){}
function keep(){try{localStorage.setItem(KEY,JSON.stringify(D.map(function(x){return [x.s,x.n,x.ok?1:0]})))}catch(e){}}
function B(x){return x.u?Math.floor(x.n/x.u):0}
function L(x){return x.n-B(x)*(x.u||0)}
function split(x){var b=B(x),l=L(x);if(!x.n)return 'Not Sent';if(!b)return 'Loose Units';return b+(b>1?' Boxes':' Box')+' Of '+x.u+(l?' + '+l+' Loose':'')}
function done(){return D.filter(function(x){return x.ok})}
function ph(s){return window.CG_PHOTO?'<img class="ph" alt="" src="'+window.CG_PHOTO(s)+'">':'<div class="ph"></div>'}
function tick(x){return x.ok?'<i class="ti ti-circle-check grn" role="img" aria-label="Reviewed"></i>':''}
function mon(v,d){return v==null?'Not Known':C.currency+' '+v.toFixed(d)}
function head(x){return '<div class="pr" data-op role="button" tabindex="0" aria-expanded="'+open+'">'+ph(x.s)+'<b>'+x.s+'</b><span data-tk>'+tick(x)+'</span><i class="ti ti-chevron-'+(open?'up':'down')+' g" aria-hidden="true"></i></div>'}
function line(a,b){return '<div><span>'+a+'</span><span>'+b+'</span></div>'}
function page(x){if(open)return head(x)+'<div class="d">'+line('At '+C.market,x.at+' Units')+(x.s30==null?'':line('Sold In 30 Days',x.s30))+(x.rate?line('Covers After Sending',Math.round((x.at+x.n)/x.rate)+' Days'):'')+line('Left In '+C.from,x.sh-x.n)+(x.pm==null?'':line('Avg Profit / Month',mon(x.pm,0)))+(x.pa==null?'':line('Avg Profit / Unit On '+C.otherShort,mon(x.pa,2)))+'</div>';
return head(x)+'<div class="t3"><div><b class="'+(x.c<7?'red':'')+'">'+(x.at?Math.round(x.c)+' Days':'No Stock')+'</b><span class="g">'+(x.at?'Left At ':'At ')+C.market+'</span></div><div><b>'+x.sh+'</b><span class="g">In '+C.from+'</span></div><div><b class="'+(x.p==null?'':x.p<=0?'red':x.low?'amb':'')+'">'+mon(x.p,2)+'</b><span class="g">'+(x.pe?'Estimate / Unit':'Avg Profit / Unit')+'</span></div></div>'
+'<div class="q"><div class="r" data-a="-1" role="button" tabindex="0" aria-label="Less"><i class="ti ti-minus" aria-hidden="true"></i></div><input inputmode="numeric" pattern="[0-9]*" aria-label="Units To Send"><div class="r" data-a="1" role="button" tabindex="0" aria-label="More"><i class="ti ti-plus" aria-hidden="true"></i></div></div><div class="s" aria-live="polite"></div><div class="w"></div>'}
function sync(){var x=D[i],over=x.n>x.sh,m='',e=q('input');
if(e){if(document.activeElement!==e)e.value=x.n;e.style.setProperty('color',over?'#CE2C31':'inherit','important');q('.s').textContent=split(x);
if(over)m=C.from+' has only '+x.sh;else if(x.p!=null&&x.p<=0)m='Loses money on '+C.market;else if(x.pt)m='Loses money at the price of today';else if(x.amz&&x.n)m=C.other+' needs these units too';
q('.w').textContent=m;q('.w').className='w '+(over||(x.p!=null&&x.p<=0)?'red':'amb')}
q('[data-tk]').innerHTML=tick(x);HD.innerHTML='<div class="lk" data-sm role="button" tabindex="0">Summary '+done().length+'/'+N+'</div>';
OK.textContent=x.n?'Send '+x.n:'Skip';OK.classList.toggle('off',over);keep()}
function draw(){var end=i===N;PV.classList.toggle('off',i===0);NX.classList.toggle('off',end);OK.classList.remove('off');
if(!end){last=i;BD.innerHTML=page(D[i]);sync();return}
var y=done(),z=D.filter(function(x){return !x.ok}),b=0,l=0,t=0;y.forEach(function(x){b+=B(x);l+=L(x);t+=x.n});
HD.innerHTML='<span style="font-weight:500">'+C.company+' - '+C.place+'</span>';
BD.innerHTML='<table><colgroup><col style="width:58%"><col style="width:14%"><col style="width:14%"><col style="width:14%"></colgroup><tr><th>SKU</th><th>Boxes</th><th>Loose</th><th>Units</th></tr>'+z.concat(y).map(function(x){var o=x.ok;return '<tr data-j="'+D.indexOf(x)+'" role="button" tabindex="0" aria-label="Open '+x.s+'"><td><div class="pc">'+ph(x.s)+'<span class="'+(o?'':'g')+'" style="font-size:13px">'+x.s+'</span>'+tick(x)+'</div></td><td>'+(o?B(x):'')+'</td><td>'+(o?L(x):'')+'</td><td>'+(o?x.n:'')+'</td></tr>'}).join('')+'<tr class="tot"><td>Total</td><td>'+b+'</td><td>'+l+'</td><td>'+t+'</td></tr></table>'+(z.length?'<div class="amb" style="font-size:12px;padding:8px 0">'+z.length+' Not Reviewed, Will Not Be Sent</div>':'');
OK.textContent='Approve '+t+' Units';OK.classList.toggle('off',!t)}
function next(){open=false;for(var n=1;n<=N;n++){var j=(i+n)%N;if(!D[j].ok){i=j;draw();return}}i=N;draw()}
function step(x,a){if(x.u&&x.sh>=x.u){var k=a>0?Math.floor(x.n/x.u)+1:Math.ceil(x.n/x.u)-1;return Math.max(0,a>0?Math.max(x.n>x.sh?x.n:0,Math.min(k*x.u,x.sh)):k*x.u)}return Math.max(0,a>0&&x.n>=x.sh?x.n:x.n+a)}
function act(e){var el=e.target.closest('[role=button]');if(!el||el.classList.contains('off'))return;var x=D[i],n;
if(el.hasAttribute('data-a')){n=step(x,+el.getAttribute('data-a'));if(n!==x.n){x.n=n;x.ok=false}q('input').blur();q('input').value=x.n;sync()}
else if(el.hasAttribute('data-op')){open=!open;draw()}
else if(el.hasAttribute('data-j')){i=+el.getAttribute('data-j');open=false;draw()}
else if(el.hasAttribute('data-sm')){i=N;draw()}
else if(el===PV){i=i===N?last:i-1;open=false;draw()}
else if(el===NX){i++;open=false;draw()}
else if(el===OK){if(i<N){x.ok=true;keep();next()}else sendPrompt(C.say+' Reviewed: '+done().map(function(x){return x.s+' '+x.n+' ('+B(x)+' boxes, '+L(x)+' loose)'}).join(', ')+'. Not reviewed, not sent: '+(D.filter(function(x){return !x.ok}).map(function(x){return x.s}).join(', ')||'none'))}}
R.addEventListener('click',act);
R.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.getAttribute('role')==='button'){e.preventDefault();act(e)}});
R.addEventListener('input',function(e){e.target.value=e.target.value.replace(/\D/g,'').slice(0,4);D[i].n=+e.target.value||0;D[i].ok=false;sync()});
R.addEventListener('focusin',function(e){if(e.target.tagName==='INPUT')e.target.select()});
R.addEventListener('focusout',function(e){if(e.target.tagName==='INPUT'&&i<N)e.target.value=D[i].n});
draw();
if(!window.CG_PHOTO){var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/gh/bravezlecoeur/commerado-gadgets@e22b10a0760500ad75f1afd7df01309c90a2bde8/photos.js';sc.onload=function(){if(document.activeElement.tagName!=='INPUT')draw()};document.body.appendChild(sc)}
})();
