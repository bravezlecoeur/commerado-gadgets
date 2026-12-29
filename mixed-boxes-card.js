/* Mixed boxes card: loose units of a shipment, each line gets a box number. Data: window.MIXED_DATA. Design only, no business data. */
(function(){
var C=window.MIXED_DATA,box=document.getElementById('mixb');if(!C||!box)return;
var st=document.createElement('style');st.textContent=`
.mx{background:var(--surface-2);border:1px solid #EBCB86;border-radius:12px;overflow:hidden;color:var(--text-primary);font-size:14px;line-height:1.4;max-width:420px;padding:8px 18px 14px;text-align:left}
.mx,.mx *{box-sizing:border-box}
.mx [role=button]{cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.mx [role=button]:active{opacity:.55}.mx .off{opacity:.35!important;pointer-events:none}
.mx .hd{height:38px;padding-right:100px;display:flex;align-items:center;font-weight:500;white-space:nowrap}
.mx .g{color:var(--text-secondary);font-size:12px}.mx .red{color:#CE2C31}.mx .amb{color:#8A5A00}
.mx .top{display:grid;grid-template-columns:minmax(0,1fr) 114px;align-items:center;height:40px;margin-top:8px}
.mx .sp{display:flex;align-items:center;justify-content:space-between}.mx .r{width:36px;height:36px;flex:none;border:1px solid var(--border-strong);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;color:var(--text-secondary)}
.mx input,.mx select{min-width:0!important;margin:0!important;font-family:inherit;color:var(--text-primary)!important;box-shadow:none!important;height:34px!important}
.mx input{padding:0!important;text-align:center!important;font-size:14px!important;font-weight:500!important;background:transparent!important}
.mx .top input{width:42px!important;max-width:42px!important;font-size:18px!important;border:0!important}
.mx .ln{display:grid;grid-template-columns:28px minmax(0,1fr) 40px 74px;column-gap:6px;align-items:center;min-height:42px}
.mx .ln span{font-size:12px;line-height:1.25;white-space:nowrap}.mx .ln input{width:40px!important;max-width:40px!important;border:1px solid var(--border-strong)!important;border-radius:8px!important}
.mx .ln select{width:74px!important;max-width:74px!important;padding:0 2px 0 8px!important;font-size:13px!important;background-color:transparent!important;border:1px solid var(--border-strong)!important;border-radius:8px!important}.mx .ln select.no{color:#8A5A00!important;border-color:#D9A21A!important}
.mx .lh{min-height:0;margin-top:8px;padding-bottom:2px}.mx .lh span{font-size:12px;color:var(--text-secondary)}
.mx .ph{width:28px;height:28px;object-fit:contain;background:#fff;border-radius:6px;display:block}
.mx .bx{margin-top:12px;border-top:1px solid var(--border);padding-top:8px}.mx .bx div{display:flex;justify-content:space-between;align-items:center;font-size:13px;line-height:20px;padding:2px 0}.mx .bx b{font-weight:500}.mx .bx .g{font-size:13px;font-weight:400}
.mx .go{height:42px;margin-top:12px;border-radius:8px;background:#D9A21A;color:#fff;font-weight:500;display:flex;align-items:center;justify-content:center}`;
document.head.appendChild(st);
box.innerHTML='<div class="mx"><div class="hd">'+C.title+'</div><div class="top"><span>Mixed Boxes</span><div class="sp"><div class="r" data-a="-1" role="button" tabindex="0" aria-label="Fewer Boxes"><i class="ti ti-minus" aria-hidden="true"></i></div><input data-n inputmode="numeric" pattern="[0-9]*" aria-label="Number Of Mixed Boxes"><div class="r" data-a="1" role="button" tabindex="0" aria-label="More Boxes"><i class="ti ti-plus" aria-hidden="true"></i></div></div></div><div class="ls"></div><div class="bx" aria-live="polite"></div><div class="go" data-ok role="button" tabindex="0"></div></div>';
var R=box.firstChild,q=function(s){return R.querySelector(s)},N=C.boxes||1,T={},V={},L=[];
C.rows.forEach(function(x){T[x.s]=x.n;V[x.s]=x.v||0;L.push({s:x.s,n:x.n,b:0})});
function ph(s){return window.CG_PHOTO?'<img class="ph" alt="" src="'+window.CG_PHOTO(s)+'">':'<div class="ph"></div>'}
function draw(){q('[data-n]').value=N;
q('.ls').innerHTML='<div class="ln lh"><span></span><span>SKU</span><span style="text-align:center">Units</span><span style="padding-left:9px">Box</span></div>'+L.map(function(x,i){var o='<option value="0">Select</option>';for(var k=1;k<=N;k++)o+='<option value="'+k+'"'+(x.b===k?' selected':'')+'>Box '+k+'</option>';
return '<div class="ln">'+ph(x.s)+'<span'+(x.s.length>15?' style="font-size:11px;white-space:normal"':'')+'>'+x.s.replace(/_/g,'_<wbr>')+'</span><input data-i="'+i+'" inputmode="numeric" pattern="[0-9]*" aria-label="Units '+x.s+'" value="'+x.n+'"><select data-i="'+i+'" class="'+(x.b?'':'no')+'" aria-label="Box '+x.s+'">'+o+'</select></div>'}).join('');sum()}
function sum(){var h='',empty=0,left=L.filter(function(x){return !x.b}).length;
for(var k=1;k<=N;k++){var u=0,v=0,known=true;L.forEach(function(x){if(x.b===k){u+=x.n;v+=x.n*V[x.s];if(!V[x.s])known=false}});var p=Math.round(v/C.cbm*100);if(!u)empty++;
h+='<div><span class="g">Box '+k+'</span><b class="'+(p>100?'red':'')+'">'+(u?u+' Units'+(known?', '+(p>100?'Too Full':'About '+p+'% Full'):''):'<span class="g">Empty</span>')+'</b></div>'}
q('.bx').innerHTML=h;var ok=!left&&!empty;q('.go').textContent=left?left+(left>1?' Lines':' Line')+' Without A Box':empty?(empty>1?empty+' Boxes Are':'1 Box Is')+' Empty':'Save '+N+(N>1?' Mixed Boxes':' Mixed Box');q('.go').classList.toggle('off',!ok)}
function boxes(n){N=Math.max(1,Math.min(20,n||1));L.forEach(function(x){if(x.b>N)x.b=0});draw()}
function units(i,n){var x=L[i],rest=T[x.s],o=L.filter(function(y,j){return y.s===x.s&&j!==i});n=Math.max(0,Math.min(rest,n));
if(!n&&!o.length)n=rest;var d=x.n-n;x.n=n;
if(d>0){var f=o.filter(function(y){return !y.b})[0]||(!n?o[0]:null);if(f)f.n+=d;else L.splice(i+1,0,{s:x.s,n:d,b:0})}
else{d=-d;for(var j=o.length-1;j>=0&&d>0;j--){var t=Math.min(o[j].n,d);o[j].n-=t;d-=t}}
L=L.filter(function(y){return y.n>0});draw()}
function act(e){var el=e.target.closest('[role=button]');if(!el||el.classList.contains('off'))return;
if(el.hasAttribute('data-a'))boxes(N+ +el.getAttribute('data-a'));
else sendPrompt(C.say+' '+Array.from({length:N},function(_,k){return 'Box '+(k+1)+': '+L.filter(function(x){return x.b===k+1}).map(function(x){return x.s+' '+x.n}).join(', ')}).join('; '))}
R.addEventListener('click',act);
R.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.getAttribute('role')==='button'){e.preventDefault();act(e)}else if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()});
R.addEventListener('focusin',function(e){if(e.target.tagName==='INPUT')e.target.select()});
R.addEventListener('change',function(e){var t=e.target,i=t.getAttribute('data-i'),n=parseInt(String(t.value).replace(/\D/g,''),10)||0;if(t.tagName==='SELECT'){L[i].b=n;t.className=n?'':'no';sum()}else if(i===null)boxes(n);else units(+i,n)});
draw();
if(!window.CG_PHOTO){var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/gh/bravezlecoeur/commerado-gadgets@e22b10a0760500ad75f1afd7df01309c90a2bde8/photos.js';sc.onload=function(){if(document.activeElement.tagName!=='INPUT')draw()};document.body.appendChild(sc)}
})();
