/* Status cards: design only. No orders, no stock numbers, no icons. Photos come from late-cards.js in the same version. */
(function(){
const D=window.STATUS_DATA,H=document.getElementById('status'),BASE=document.currentScript.src.replace(/[^\/]*$/,'');
const say=t=>{const e=document.getElementById('ld');if(e)e.textContent=t};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const later=new Date(Date.parse(D.today)+2*864e5).toISOString().slice(0,10);
const CSS='#status>*+*{margin-top:12px}#status .st-i{background:none;border-radius:0;width:44px;height:44px;color:var(--text-primary)}.rh{display:flex;align-items:center;gap:10px;min-height:60px;padding:10px 16px;cursor:pointer;white-space:nowrap;box-sizing:border-box}.rh>div{flex:1;min-width:0}.rh b{display:block;font-size:15px;font-weight:500}.rh small{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--text-secondary)}.rh small span{font-size:13px}.rh i{font-size:18px;color:var(--text-secondary)}.rh[aria-expanded=true] i{transform:rotate(180deg)}.rt{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px}.rt th{background:#FDF3D8;color:#633806;font-size:12px;font-weight:500;padding:6px 4px;text-align:right;border-top:1px solid #EBCB86;border-bottom:1px solid #EBCB86;white-space:nowrap}.rt td{padding:6px 4px;text-align:right;border-bottom:1px solid var(--border);white-space:nowrap}.rt tr:last-child td{border-bottom:0}.rt th:first-child,.rt td:first-child{text-align:left;padding-left:16px;padding-right:0}.rt th:last-child,.rt td:last-child{padding-right:16px}.rt td>div{display:flex;align-items:center;gap:8px;overflow:hidden}.rt img{width:32px;height:32px;border-radius:6px;border:1px solid var(--border);background:#fff;object-fit:contain;flex:none}.rt u{text-decoration:none;color:var(--text-secondary);font-size:11px}.rt .mr td{text-align:center;padding:12px 16px;color:#8A5A00;font-weight:500;cursor:pointer}';
const icon=(c,k,tabler)=>{const i=c.querySelector('.po-i'),v=(D.icons||{})[k];
  if(v){const p=v.split('|');i.classList.add('st-i');i.innerHTML='<svg width="44" height="44" aria-hidden="true" viewBox="0 0 '+esc(p[0])+'"><path fill="currentColor" fill-rule="evenodd" d="'+esc(p[1])+'"/></svg>'}
  else{i.style.background='#D9A21A';i.innerHTML='<i class="ti ti-'+tabler+'" aria-hidden="true"></i>'}};
const TAG='display:block;font-size:12px;line-height:16px;padding:2px 9px;border-radius:6px;text-align:center;',RED='background:#FFEFEF;color:#641723;border:1px solid #F4A9AA',HON='background:#FDF3D8;color:#633806;border:1px solid #EBCB86',GRN='background:#E9F6EC;color:#193B2D;border:1px solid #8ECEAA';
const tags=(c,a)=>{const g=c.querySelector('.po-g');g.style.cssText='background:none;border:0;padding:0;display:grid;gap:4px';g.innerHTML=a.map(v=>'<span style="'+TAG+v[1]+'">'+v[0]+'</span>').join('')};
const press=(e,f)=>{e.addEventListener('click',f);e.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();k.stopPropagation();f()}})};
function draw(data,done){const h=document.createElement('div');h.id='cards';h.hidden=true;H.appendChild(h);window.CARD_DATA=data;
  const s=document.createElement('script');s.src=BASE+'late-cards.js';s.onerror=()=>say('The online file did not load');
  s.onload=function(){try{done(h)}catch(e){say('Error: '+e.message)}h.removeAttribute('id');h.hidden=false};document.body.appendChild(s)}
/* rows: [..., third line, to do status, to do right text] after the fields of late-cards.js */
function finish(c,rows,at,o,k,tabler){icon(c,k,tabler);
  c.querySelectorAll('.po-s').forEach(function(x,i){const r=rows[i];if(!r)return;
    if(r[at]){const d=document.createElement('div');d.textContent=r[at];d.style.cssText='margin-top:6px;color:var(--text-primary);white-space:nowrap';x.querySelector('.po-k').appendChild(d)}
    if(r[at+1]){const l=x.querySelectorAll('.po-r');l[0].lastElementChild.textContent=r[at+1];if(r[at+2])l[1].lastElementChild.textContent=r[at+2]}});
  const todo=rows.filter(r=>r[at+1]).length,late=rows.filter(r=>!r[at+1]&&(k==='ship'?r[3]:r[4]<D.today)).length,t=[];if(late>0)t.push([late+' Late',RED]);if(todo)t.push([todo+' To Do',HON]);if(!t.length)t.push(['On Time',GRN]);tags(c,t);
  if(o.foot){const f=document.createElement('div');f.textContent=o.foot;f.style.cssText='padding:12px 16px;border-top:1px solid var(--border);color:var(--text-secondary)';c.querySelector('.po-c').appendChild(f)}}
function po(next){const o=D.po;if(!o)return next();
  draw({today:D.today,time:D.time,po:o.rows.map(r=>[r[0],r[1],r[2],r[3],r[7]?later:r[4],r[5]])},function(h){finish(h.querySelector('.po'),o.rows,6,o,'po','clipboard-list');next()})}
function ship(next){const o=D.ship;if(!o)return next();
  draw({today:D.today,time:D.time,an:o.rows.map(r=>[r[0],r[1],r[6]?later:r[2],r[3],r[4]])},function(h){const c=h.querySelector('.po');c.querySelector('.po-t').firstChild.textContent='Shipments';finish(c,o.rows,5,o,'ship','truck-delivery');next()})}
/* rep rows: [name, status, colour 1 red / 2 green / 0 grey, fact, 'SKU:days:send:wanted ...'] */
function rep(next){const o=D.rep;if(!o)return next();const G=[['Replenishment \u{1F1E6}\u{1F1EA}',o.uae],['Replenishment \u{1F1F8}\u{1F1E6}',o.ksa]];
  const sk=t=>t.split(' ').map(v=>v?v.slice(0,v.split(':').slice(0,-3).join(':').length)+':1':'').join(' ');
  draw({today:D.today,time:o.time,po:o.uae.map(r=>[r[0],'','','',later,sk(r[4])]),an:o.ksa.map(r=>[r[0],'',later,0,sk(r[4])])},function(h){h.querySelectorAll('.po').forEach(function(c,n){const g=G[n],send=g[1].filter(r=>r[2]===1).length;
    c.querySelector('.po-t').firstChild.textContent=g[0];icon(c,'rep','packages');tags(c,[send?[send+' To Send',RED]:['All Good',GRN]]);
    c.querySelectorAll('.po-s').forEach(function(x,j){const r=g[1][j],P=[].map.call(x.querySelectorAll('.po-q'),q=>{const a=q.querySelector('img');return a?a.src:''}),L=r[4]?r[4].split(' '):[],id='rt'+n+j;let more=0;
      const body=L.map(function(v,k){const a=v.split(':'),far=+a[1]>=30;if(far)more++;return '<tr'+(far?' class="lt" hidden':'')+'><td><div>'+(P[k]?'<img alt="" src="'+P[k]+'">':'<span style="width:32px;flex:none"></span>')+'<span'+(a[0].length>11?' style="font-size:11px"':'')+'>'+esc(a[0])+'</span></div></td><td'+(+a[1]<7?' class="po-l"':'')+'>'+(+a[1])+'</td><td>'+(+a[2])+(a[2]!==a[3]?' <u>of '+(+a[3])+'</u>':'')+'</td></tr>'}).join('');
      x.innerHTML='<div class="rh"'+(L.length?' role="button" tabindex="0" aria-expanded="false" aria-controls="'+id+'"':' style="cursor:default"')+'><div><b>'+esc(r[0])+'</b><small>'+esc(r[3])+'<span class="'+(r[2]===1?'po-l':'')+'" style="'+(r[2]===2?'color:var(--text-success)':r[2]?'':'color:var(--text-secondary)')+'">'+esc(r[1])+'</span></small></div><i class="ti ti-chevron-down" aria-hidden="true"'+(L.length?'':' style="visibility:hidden"')+'></i></div><div id="'+id+'" hidden><table class="rt"><colgroup><col style="width:48%"><col style="width:26%"><col style="width:26%"></colgroup><tr><th>SKU</th><th>Days To Cover</th><th>Send</th></tr>'+body+(more?'<tr class="mr" role="button" tabindex="0"><td colspan="3">'+more+' More, Not Urgent</td></tr>':'')+'</table></div>';
      const w=x.querySelector('.mr');if(w)press(w,function(){x.querySelectorAll('.lt').forEach(e=>{e.hidden=false});w.remove()});
      const b=x.querySelector('[aria-controls]');if(b)press(b,function(){const e=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',e);document.getElementById(id).hidden=!e})})});next()})}
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
po(()=>ship(()=>rep(()=>{const b=document.getElementById('box');if(b)b.remove()})));
})();
