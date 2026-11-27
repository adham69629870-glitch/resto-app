'use strict';
const CFG=window.CFG||{};const DEMO=!CFG.SUPABASE_URL;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=localStorage.lang||'ar';
const D={
 menu:['Menu','المنيو'],cart:['Cart','السلة'],add:['Add','أضف'],total:['Total','الإجمالي'],order:['Place order','اتمم الطلب'],view:['View cart','عرض السلة'],
 name:['Your name','اسمك'],phone:['Phone','رقم الموبايل'],addr:['Address (area, street, building, apt)','العنوان (المنطقة، الشارع، العمارة، الشقة)'],
 delivery:['Delivery','توصيل'],pickup:['Pickup','استلام من المحل'],dine:['Dine-in','أكل في المكان'],table:['Table number','رقم الترابيزة'],
 now:['As soon as possible','في أسرع وقت'],later:['Schedule for later','في وقت لاحق'],pay:['Payment','طريقة الدفع'],cod:['Cash on delivery','كاش عند الاستلام'],
 instapay:['InstaPay','إنستا باي'],vcash:['Vodafone Cash','فودافون كاش'],fee:['Delivery fee','التوصيل'],sub:['Subtotal','المجموع'],note:['Notes','ملاحظات'],
 loc:['Use my location','استخدم موقعي'],reorder:['Reorder last order','اطلب نفس آخر طلب'],sold:['Sold out','خلص'],pop:['Popular','الأكثر طلبا'],
 share:['Share this cart','شارك السلة'],empty:['Cart is empty','السلة فاضية'],size:['Size','الحجم'],extras:['Extras','إضافات'],
 track:['Track order','تتبع الطلب'],s_new:['Received','تم الاستلام'],s_prep:['Preparing','بيتحضر'],s_ready:['Ready','جاهز'],s_out:['On the way','في الطريق'],s_delivered:['Delivered','تم التسليم'],s_cancelled:['Cancelled','ملغي'],
 code:['Give this code to the driver','اعطي الكود ده للسواق'],sendto:['Send the amount to','حوّل المبلغ على'],ref:['Transfer reference (optional)','رقم العملية (اختياري)'],shot:['Attach transfer screenshot (optional)','ارفق صورة التحويل (اختياري)'],
 stamps:['Loyalty card','كارت الولاء'],free:['Every 10th order: a free item!','كل 10 طلبات: صنف مجاني!'],wa:['Also send on WhatsApp','ابعت الطلب على واتساب'],
 pin:['PIN','الرقم السري'],login:['Login','دخول'],save:['Save','حفظ'],del:['Delete','حذف'],newitem:['Add item','أضف صنف'],orders:['Orders','الطلبات'],settings:['Settings','الإعدادات'],report:['Reports','التقارير'],
 allergy:['Hide allergens','اخفي مسببات الحساسية'],spicy:['Spicy','حار'],veg:['Vegetarian','نباتي'],eta:['Estimated time','الوقت المتوقع'],min:['min','دقيقة'],
 confirmpay:['Confirm payment','اكد الدفع'],paid:['Paid','مدفوع'],unpaid:['Unpaid','غير مدفوع'],collect:['Collect cash','حصّل كاش'],again:['Order again','اطلب تاني'],
 prep:['Start preparing','ابدأ التحضير'],ready:['Mark ready','جاهز'],out:['Out for delivery','خرج للتوصيل'],done:['Delivered','تم التسليم'],cancel:['Cancel','إلغاء'],
 enter:['Enter customer code','ادخل كود العميل'],wrong:['Wrong code','الكود غلط'],ok:['Done','تم'],close:['Close','إغلاق'],qr:['Table QR links','روابط QR للترابيز'],
};
const ph=v=>!v||/yourname|0{7,}/.test(String(v));const setupNeeded=()=>ph(pub.settings.wa_num);
const t=k=>(D[k]||[k,k])[lang==='ar'?1:0];
const EGP=n=>(Math.round(n*100)/100)+(lang==='ar'?' ج.م':' EGP');
const L=(o,f)=>o[f+(lang==='ar'?'_ar':'_en')]||o[f+'_ar']||o[f+'_en']||'';

/* ---------- sample data ---------- */
const SAMPLE={settings:{name_ar:'مطعم الأصيل',name_en:'Al Aseel Restaurant',open:true,fee:15,free_over:300,eta:35,min_order:50,
 instapay:'yourname@instapay',vcash:'01000000000',cod:true,wa_on:true,wa_mode:'link',wa_num:'201000000000',stamps_goal:10,areas:[{n:'وسط البلد',f:10},{n:'سموحة',f:15},{n:'العجمي',f:25}]},
 menu:[
 {id:'m1',cat:'كشري',name_ar:'كشري وسط',name_en:'Koshari medium',price:35,em:'🍲',pop:true,tags:['veg'],sizes:[{n:'صغير',p:-10},{n:'وسط',p:0},{n:'كبير',p:15}],addons:[{n:'شطة زيادة',p:0},{n:'دقة',p:3},{n:'بصل زيادة',p:5}],desc_ar:'أرز ومكرونة وعدس وحمص وصلصة'},
 {id:'m2',cat:'كشري',name_ar:'كشري بالفراخ',name_en:'Koshari + chicken',price:65,em:'🍗',tags:[],allergens:['gluten'],sizes:[],addons:[{n:'دقة',p:3}]},
 {id:'m3',cat:'مشويات',name_ar:'كباب نص كيلو',name_en:'Kebab 1/2 kg',price:280,em:'🍖',tags:['spicy'],sizes:[],addons:[{n:'سلطة',p:15},{n:'طحينة',p:10}]},
 {id:'m4',cat:'مشويات',name_ar:'فراخ مشوية',name_en:'Grilled chicken',price:120,em:'🍗',pop:true,tags:[],sizes:[{n:'ربع',p:0},{n:'نص',p:60}],addons:[]},
 {id:'m5',cat:'حلويات',name_ar:'أرز بلبن',name_en:'Rice pudding',price:25,em:'🍮',tags:['veg'],allergens:['dairy'],sizes:[],addons:[]},
 {id:'m6',cat:'مشروبات',name_ar:'عصير مانجو',name_en:'Mango juice',price:30,em:'🥭',tags:['veg'],sizes:[],addons:[]},
 {id:'m7',cat:'مشروبات',name_ar:'بيبسي',name_en:'Pepsi',price:15,em:'🥤',tags:['veg'],sizes:[],addons:[],soldout:false}]};
const NOTE_CHIPS=['من غير بصل','من غير شطة','شطة زيادة','من غير ثلج','بدون طماطم'];
const ALLERGENS=['gluten','dairy','nuts','eggs','seafood'];

/* ---------- API (Supabase RPC or local demo) ---------- */
const ls={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
async function rpc(fn,args){const r=await fetch(CFG.SUPABASE_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:CFG.SUPABASE_KEY,...(CFG.SUPABASE_KEY.startsWith('eyJ')?{Authorization:'Bearer '+CFG.SUPABASE_KEY}:{}),'Content-Type':'application/json'},body:JSON.stringify(args||{})});
 if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.message||r.status)}return r.json()}
const demo={
 db(){let d=ls.get('demo_db');if(!d){d={menu:SAMPLE.menu,settings:SAMPLE.settings,orders:[],secret:{pins:{owner:'1234',kitchen:'2222',driver:'3333'}}};ls.set('demo_db',d)}return d},
 pin(d,r,p){return p&&(p===d.secret.pins.owner||p===d.secret.pins[r])},
 get_public(){const d=this.db();return{menu:d.menu,settings:d.settings}},
 place_order({o}){const d=this.db();const code=String(Math.floor(Math.random()*10000)).padStart(4,'0');const id='o'+Date.now();
  d.orders.unshift({id,created:new Date().toISOString(),status:'new',...o,code,no:d.orders.length+1,payment_confirmed:false,history:[{s:'new',t:new Date().toISOString()}]});ls.set('demo_db',d);return{id,code,no:d.orders.length}},
 get_order({oid}){const o=this.db().orders.find(x=>x.id===oid);if(!o)return null;const {code,...r}=o;return r},
 staff_orders({r,p}){const d=this.db();if(!this.pin(d,r,p))throw new Error('bad pin');return d.orders},
 staff_update({r,p,oid,patch}){const d=this.db();if(!this.pin(d,r,p))throw new Error('bad pin');const o=d.orders.find(x=>x.id===oid);const ns=patch.status||o.status;
  if(ns==='delivered'&&r==='driver'&&o.type==='delivery'&&patch.code!==o.code)throw new Error('bad code');const{code,...pp}=patch;Object.assign(o,pp,{status:ns});o.history.push({s:ns,t:new Date().toISOString()});ls.set('demo_db',d);return{ok:1}},
 owner_save({p,k,v}){const d=this.db();if(!this.pin(d,'owner',p))throw new Error('bad pin');d[k]=v;ls.set('demo_db',d);return{ok:1}},
 owner_get_secret({p}){const d=this.db();if(!this.pin(d,'owner',p))throw new Error('bad pin');return d.secret}};
const api=(fn,a)=>DEMO?Promise.resolve().then(()=>demo[fn](a||{})):rpc(fn,a);

/* ---------- state ---------- */
let pub={menu:[],settings:{}},cart=ls.get('cart',[]),filt={cat:'',veg:false,spicy:false,hide:[]},prof=ls.get('prof',{}),pinStore=ls.get('pins',{});
const saveCart=()=>ls.set('cart',cart);
let poll=null;const stop=()=>{if(poll){clearInterval(poll);poll=null}};
const toast=m=>{const e=document.createElement('div');e.className='toast';e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)};
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'}
const sname=()=>L(pub.settings,'name')||'Restaurant';
const unit=l=>l.price;
const cartSub=()=>cart.reduce((s,l)=>s+l.price*l.qty,0);
function feeFor(type,area){const s=pub.settings;if(type!=='delivery')return 0;if(s.free_over&&cartSub()>=s.free_over)return 0;const a=(s.areas||[]).find(x=>x.n===area);return a?a.f:(s.fee||0)}
const hdr=(title,extra='')=>`<header><h1>${esc(title)}</h1>${extra}<button data-a="lang">${lang==='ar'?'EN':'عربي'}</button></header>${setupNeeded()?`<div style="background:#fef08a;color:#713f12;padding:6px 12px;font-size:13px;text-align:center">🧪 ${lang==='ar'?'نسخة تجريبية: الطلبات مش حقيقية ولا هتوصل لحد':'DEMO version: orders are not real and go to nobody'}</div>`:''}`;
const sw=(h,fn)=>{stop();$('#app').innerHTML=h;fn&&fn()};

/* ---------- router ---------- */
async function route(){
 applyLang();const h=location.hash||'#/';
 try{pub=await api('get_public')}catch(e){$('#app').innerHTML='<main class="card">Connection error: '+esc(e.message)+'</main>';return}
 document.title=sname();
 const q=new URLSearchParams(location.search);
 if(q.get('cart')){try{const c=JSON.parse(decodeURIComponent(escape(atob(q.get('cart')))));cart=c;saveCart();toast(lang==='ar'?'تم تحميل السلة المشاركة':'Shared cart loaded')}catch{}history.replaceState(null,'',location.pathname+location.hash)}
 if(h.startsWith('#/track/'))return track(h.split('/')[2]);
 if(h==='#/kitchen')return staff('kitchen');
 if(h==='#/driver')return staff('driver');
 if(h==='#/owner')return owner();
 customer();
}
addEventListener('hashchange',route);

/* ---------- customer ---------- */
function visible(m){
 if(filt.cat&&m.cat!==filt.cat)return false;if(filt.veg&&!(m.tags||[]).includes('veg'))return false;if(filt.spicy&&!(m.tags||[]).includes('spicy'))return false;
 if(filt.hide.some(a=>(m.allergens||[]).includes(a)))return false;return true}
function customer(){
 const cats=[...new Set(pub.menu.map(m=>m.cat))];const last=ls.get('last');const stamps=ls.get('stamps',0);const goal=pub.settings.stamps_goal||10;
 const tbl=new URLSearchParams(location.search).get('t');
 const open=pub.settings.open!==false;
 sw(`${hdr(sname())}<main>
 ${open?'':`<div class="card" style="background:#fee2e2">${lang==='ar'?'المحل مقفول دلوقتي':'Closed right now'}</div>`}
 ${tbl?`<div class="card">🪑 ${t('table')}: <b>${esc(tbl)}</b></div>`:''}
 ${last?`<div class="card row"><div class="sp"><b>${t('reorder')}</b><div class="g">${last.items.map(i=>i.qty+'× '+esc(i.name)).join('، ')}</div></div><button class="p" data-a="reorder">↻</button></div>`:''}
 <div class="chips"><span class="chip ${!filt.cat?'on':''}" data-a="cat" data-v="">${t('menu')}</span>${cats.map(c=>`<span class="chip ${filt.cat===c?'on':''}" data-a="cat" data-v="${esc(c)}">${esc(c)}</span>`).join('')}</div>
 <div class="chips"><span class="chip ${filt.veg?'on':''}" data-a="fveg">🥬 ${t('veg')}</span><span class="chip ${filt.spicy?'on':''}" data-a="fspicy">🌶 ${t('spicy')}</span>
 ${ALLERGENS.map(a=>`<span class="chip ${filt.hide.includes(a)?'on':''}" data-a="fall" data-v="${a}">🚫 ${a}</span>`).join('')}</div>
 ${pub.menu.filter(visible).map(m=>{const sz=m.sizes&&m.sizes.length;return `<div class="card item ${m.soldout?'so':''}" ${m.soldout?'':`data-a="open" data-id="${m.id}"`}>
  <div class="im">${m.img?`<img src="${esc(m.img)}" alt="">`:(m.em||'🍽')}</div><div class="sp"><b>${esc(L(m,'name'))}</b> ${m.pop?`<span class="badge">⭐ ${t('pop')}</span>`:''}${m.soldout?`<span class="badge">${t('sold')}</span>`:''}
  <div class="g">${esc(L(m,'desc'))}</div><b style="color:var(--m)">${EGP(m.price)}</b></div>${m.soldout?'':`<button class="s">${t('add')}</button>`}</div>`}).join('')||'<div class="card g">—</div>'}
 <div class="card"><b>🎁 ${t('stamps')}</b><div class="g">${t('free')}</div><div class="stamps">${Array.from({length:goal},(_,i)=>`<span class="${i<stamps%goal||(stamps>0&&stamps%goal===0)?'f':''}">${i<stamps%goal||(stamps>0&&stamps%goal===0)?'✓':i+1}</span>`).join('')}</div></div>
 </main>${cart.length?`<div class="bar"><button class="p" data-a="cartview">${t('view')} (${cart.reduce((s,l)=>s+l.qty,0)}) · ${EGP(cartSub())}</button></div>`:''}`)}

function modal(h){const m=document.createElement('div');m.className='modal';m.innerHTML='<div>'+h+'</div>';m.addEventListener('click',e=>{if(e.target===m)m.remove()});document.body.appendChild(m);return m}
const closeModal=()=>document.querySelectorAll('.modal').forEach(m=>m.remove());
function itemModal(id){
 const m=pub.menu.find(x=>x.id===id);const hasSz=m.sizes&&m.sizes.length;
 const sug=pub.menu.filter(x=>x.id!==id&&!x.soldout&&x.cat!==m.cat&&x.pop).slice(0,2);
 const el=modal(`<h3>${esc(L(m,'name'))}</h3>
 ${hasSz?`<label>${t('size')}</label><select id="sz">${m.sizes.map((s,i)=>`<option value="${i}" ${s.p===0?'selected':''}>${esc(s.n)} ${s.p?'('+(s.p>0?'+':'')+s.p+')':''}</option>`).join('')}</select>`:''}
 ${(m.addons||[]).length?`<label>${t('extras')}</label>${m.addons.map((a,i)=>`<label class="row" style="color:inherit;font-size:15px"><input type="checkbox" class="ad" value="${i}" style="width:auto"> <span class="sp">${esc(a.n)}</span> <span class="g">${a.p?'+'+a.p:''}</span></label>`).join('')}`:''}
 <label>${t('note')}</label><div class="chips">${NOTE_CHIPS.map(c=>`<span class="chip nc">${c}</span>`).join('')}</div><input id="nt" placeholder="${t('note')}">
 <div class="row" style="margin-top:8px"><div class="qty"><button id="mn">−</button><b id="q">1</b><button id="pl">+</button></div><button class="p sp" id="ok">${t('add')} · <span id="pr"></span></button></div>
 ${sug.length?`<div class="g" style="margin-top:8px">${lang==='ar'?'بيتطلب معاه كتير:':'Often ordered with:'} ${sug.map(s=>esc(L(s,'name'))).join('، ')}</div>`:''}`);
 let q=1;const calc=()=>{let p=m.price;if(hasSz)p+=m.sizes[+el.querySelector('#sz').value].p;el.querySelectorAll('.ad:checked').forEach(c=>p+=m.addons[+c.value].p);return p};
 const upd=()=>el.querySelector('#pr').textContent=EGP(calc()*q);upd();
 el.addEventListener('change',upd);
 el.querySelectorAll('.nc').forEach(c=>c.onclick=()=>{c.classList.toggle('on');const i=el.querySelector('#nt');const v=c.textContent;i.value=i.value.includes(v)?i.value.replace(v,'').replace(/،\s*$/,'').trim():(i.value?i.value+'، ':'')+v});
 el.querySelector('#mn').onclick=()=>{q=Math.max(1,q-1);el.querySelector('#q').textContent=q;upd()};el.querySelector('#pl').onclick=()=>{q++;el.querySelector('#q').textContent=q;upd()};
 el.querySelector('#ok').onclick=()=>{const opts=[];if(hasSz)opts.push(m.sizes[+el.querySelector('#sz').value].n);el.querySelectorAll('.ad:checked').forEach(c=>opts.push(m.addons[+c.value].n));
  cart.push({id:m.id,name:L(m,'name')+(opts.length?' ('+opts.join('، ')+')':''),price:calc(),qty:q,note:el.querySelector('#nt').value});saveCart();el.remove();customer()}}
function cartModal(){
 if(!cart.length){modal(`<p>${t('empty')}</p>`);return}
 const s=pub.settings;const type=prof.type||'delivery';const tbl=new URLSearchParams(location.search).get('t')||'';
 const el=modal(`<h3>${t('cart')}</h3>
 ${setupNeeded()?`<div class="card" style="background:#fef08a;color:#713f12;font-size:13px">🧪 ${lang==='ar'?'نسخة تجريبية: استخدم بيانات وهمية (اسم ورقم وعنوان غير حقيقيين). الطلب مش هيوصل لحد.':'Demo: use fictional details (fake name, phone and address). The order will not reach anyone.'}</div>`:''}
 ${cart.map((l,i)=>`<div class="row" style="margin:6px 0"><div class="sp">${esc(l.name)}<div class="g">${esc(l.note)}</div></div><div class="qty"><button data-i="${i}" data-d="-1">−</button><b>${l.qty}</b><button data-i="${i}" data-d="1">+</button></div><b>${EGP(l.price*l.qty)}</b></div>`).join('')}
 <button class="s" id="shr">🔗 ${t('share')}</button><hr>
 <div class="tabs">${['delivery','pickup','dine'].map(x=>`<span class="chip ${type===x?'on':''}" data-ty="${x}">${t(x)}</span>`).join('')}</div>
 <input id="nm" placeholder="${t('name')}" value="${esc(prof.name||'')}"><input id="ph" type="tel" placeholder="${t('phone')}" value="${esc(prof.phone||'')}">
 ${type==='delivery'?`${(s.areas||[]).length?`<select id="ar">${s.areas.map(a=>`<option ${prof.area===a.n?'selected':''}>${esc(a.n)}</option>`).join('')}</select>`:''}<textarea id="ad" rows="2" placeholder="${t('addr')}">${esc(prof.addr||'')}</textarea><button class="s" id="gps">📍 ${t('loc')}</button> <span class="g" id="gpsr"></span>`:''}
 ${type==='dine'?`<input id="tb" placeholder="${t('table')}" value="${esc(tbl)}">`:''}
 <label>${t('eta')}: ~${s.eta||30} ${t('min')}</label>
 <select id="wh"><option value="">${t('now')}</option><option value="later">${t('later')}</option></select><input id="wt" type="time" style="display:none">
 <label>${t('pay')}</label><div class="tabs" id="pays">${[s.cod!==false&&'cod',!ph(s.instapay)&&'instapay',!ph(s.vcash)&&'vcash'].filter(Boolean).map((x,i)=>`<span class="chip ${(prof.pay||'cod')===x||(i===0&&!prof.pay)?'on':''}" data-py="${x}">${t(x)}</span>`).join('')}</div><div id="pinfo"></div>
 <div id="sums"></div><div class="row" style="margin-top:8px"><button class="p sp" id="go">${s.wa_on&&s.wa_mode!=='auto'&&!ph(s.wa_num)?'💬 '+(lang==='ar'?'اطلب وابعت على واتساب':'Order & send on WhatsApp'):t('order')}</button></div>`);
 let pay=[s.cod!==false&&'cod',!ph(s.instapay)&&'instapay',!ph(s.vcash)&&'vcash'].filter(Boolean).includes(prof.pay)?prof.pay:([s.cod!==false&&'cod',!ph(s.instapay)&&'instapay',!ph(s.vcash)&&'vcash'].filter(Boolean)[0]);let shot='';
 const area=()=>el.querySelector('#ar')?el.querySelector('#ar').value:'';
 const sums=()=>{const f=feeFor(type,area());el.querySelector('#sums').innerHTML=`<div class="row"><span class="sp">${t('sub')}</span>${EGP(cartSub())}</div>${f?`<div class="row"><span class="sp">${t('fee')}</span>${EGP(f)}</div>`:''}<div class="row"><b class="sp">${t('total')}</b><b>${EGP(cartSub()+f)}</b></div>`;
  const pi=el.querySelector('#pinfo');if(pay==='cod')pi.innerHTML='';else{const to=pay==='instapay'?s.instapay:s.vcash;pi.innerHTML=`<div class="card" style="background:#f0fdf4">${t('sendto')}: <b dir="ltr">${esc(to)}</b><br><b>${EGP(cartSub()+f)}</b><input id="rf" placeholder="${t('ref')}"><label>${t('shot')}</label><input id="sh" type="file" accept="image/*"></div>`;
   el.querySelector('#sh').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');const k=Math.min(1,600/im.width);c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);shot=c.toDataURL('image/jpeg',.6)};im.src=r.result};r.readAsDataURL(f)}}};
 sums();
 el.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b){const l=cart[+b.dataset.i];l.qty+=+b.dataset.d;if(l.qty<1)cart.splice(+b.dataset.i,1);saveCart();el.remove();customer();if(cart.length)cartModal();return}
  const ty=e.target.closest('[data-ty]');if(ty){prof.type=ty.dataset.ty;keep(el);ls.set('prof',prof);el.remove();cartModal();return}
  const py=e.target.closest('[data-py]');if(py){pay=py.dataset.py;prof.pay=pay;el.querySelectorAll('[data-py]').forEach(x=>x.classList.toggle('on',x===py));sums()}});
 const keep=e=>{prof.name=e.querySelector('#nm').value;prof.phone=e.querySelector('#ph').value;const a=e.querySelector('#ad');if(a)prof.addr=a.value;if(e.querySelector('#ar'))prof.area=e.querySelector('#ar').value};
 el.querySelector('#ar')&&(el.querySelector('#ar').onchange=sums);
 el.querySelector('#wh').onchange=e=>el.querySelector('#wt').style.display=e.target.value?'block':'none';
 el.querySelector('#shr').onclick=async()=>{const u=location.origin+location.pathname+'?cart='+btoa(unescape(encodeURIComponent(JSON.stringify(cart))));if(navigator.share)navigator.share({title:sname(),url:u}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(u);toast(lang==='ar'?'تم نسخ الرابط':'Link copied')}};
 const g=el.querySelector('#gps');if(g)g.onclick=()=>navigator.geolocation.getCurrentPosition(p=>{prof.lat=p.coords.latitude;prof.lon=p.coords.longitude;el.querySelector('#gpsr').textContent='✓ '+p.coords.latitude.toFixed(4)+','+p.coords.longitude.toFixed(4)},()=>toast('GPS ✗'));
 el.querySelector('#go').onclick=async()=>{keep(el);const name=prof.name.trim(),phone=prof.phone.trim();
  if(!name||!/^[0-9+\s]{8,15}$/.test(phone))return toast(lang==='ar'?'اكتب الاسم ورقم الموبايل':'Enter name and phone');
  if(type==='delivery'&&!(prof.addr||'').trim()&&!prof.lat)return toast(lang==='ar'?'اكتب العنوان':'Enter address');
  if(pub.settings.open===false)return toast(lang==='ar'?'المحل مقفول':'Closed');
  const f=feeFor(type,area());const o={name,phone,type,address:type==='delivery'?((area()?area()+' - ':'')+(prof.addr||'')):'',lat:type==='delivery'?prof.lat||null:null,lon:type==='delivery'?prof.lon||null:null,
   table:type==='dine'?el.querySelector('#tb').value:'',items:cart.map(l=>({name:l.name,qty:l.qty,price:l.price,note:l.note})),subtotal:cartSub(),fee:f,total:cartSub()+f,pay,
   payref:el.querySelector('#rf')?el.querySelector('#rf').value:'',payshot:shot,when:el.querySelector('#wh').value?el.querySelector('#wt').value:'',lang};
  const btn=el.querySelector('#go');btn.disabled=true;const wopen=pub.settings.wa_on&&pub.settings.wa_mode!=='auto'&&!ph(pub.settings.wa_num)?window.open('about:blank','_blank'):null;
  try{const r=await api('place_order',{o});ls.set('last',{items:o.items.map(i=>({...i}))});ls.set('stamps',ls.get('stamps',0)+1);ls.set('myorders',[r.id,...ls.get('myorders',[])].slice(0,10));
   const codes=ls.get('codes',{});codes[r.id]=r.code;ls.set('codes',codes);
   const pn=pay==='cod'?t('cod'):t(pay);const txt=`${lang==='ar'?'طلب جديد':'New order'} #${r.no}\n`+o.items.map(i=>`${i.qty}x ${i.name}${i.note?' ['+i.note+']':''} = ${i.price*i.qty}`).join('\n')+`\n${t('fee')}: ${f}\n${t('total')}: ${o.total} EGP\n${t('pay')}: ${pn}${o.payref?' ('+o.payref+')':''}\n${t(type)}${o.table?' #'+o.table:''}${o.when?' @'+o.when:''}\n${name} ${phone}\n${o.address}${o.lat?'\nhttps://maps.google.com/?q='+o.lat+','+o.lon:''}`;
   if(pub.settings.wa_on&&pub.settings.wa_mode!=='auto'&&!ph(pub.settings.wa_num)){const u='https://wa.me/'+pub.settings.wa_num+'?text='+encodeURIComponent(txt);ls.set('wa_'+r.id,u);if(wopen)wopen.location=u}
   cart=[];saveCart();location.hash='#/track/'+r.id;closeModal()}catch(e){if(wopen)wopen.close();btn.disabled=false;toast('Error: '+e.message)}};
}

/* ---------- tracking ---------- */
const FLOW=['new','prep','ready','out','delivered'];
async function track(id){
 const draw=async()=>{let o;try{o=await api('get_order',{oid:id})}catch{return}if(!o)return;
  const flow=o.type==='delivery'?FLOW:['new','prep','ready','delivered'];const idx=flow.indexOf(o.status);const cancelled=o.status==='cancelled';
  const code=ls.get('codes',{})[id];
  $('#app').innerHTML=`${hdr(t('track'))}<main><div class="card"><div class="row"><b class="sp">#${o.no}</b><span>${EGP(o.total)}</span></div>
  ${cancelled?`<p style="color:#b91c1c"><b>${t('s_cancelled')}</b></p>`:`<div class="steps">${flow.map((s,i)=>`<div class="st ${i<=idx?'on':''}"><i>${i<=idx?'✓':i+1}</i>${t('s_'+s)}</div>`).join('')}</div>`}
  ${o.type==='delivery'&&!cancelled&&o.status!=='delivered'?`<p class="g">${t('code')}</p><div class="big">${esc(code||'••••')}</div>`:''}
  <p class="g">${o.pay==='cod'?t('cod'):t(o.pay)} · ${o.payment_confirmed?'✅ '+t('paid'):t('unpaid')}</p>
  ${o.items.map(i=>`<div class="row"><span class="sp">${i.qty}× ${esc(i.name)}</span>${EGP(i.price*i.qty)}</div>`).join('')}</div>
  ${ls.get('wa_'+id)?`<a class="btn" style="display:block;text-align:center;margin-bottom:8px;text-decoration:none" href="${esc(ls.get('wa_'+id))}" target="_blank">💬 ${lang==='ar'?'ابعت الطلب على واتساب':'Send order on WhatsApp'}</a>`:''}<button class="p" data-a="home" style="width:100%">${t('again')}</button></main>`;};
 // customer needs own code: stored locally at order time via get_code below
 await draw();poll=setInterval(draw,4000);
}
async function getMyCode(id){return null}

/* ---------- staff (kitchen / driver) ---------- */
function loginBox(role,cb){
 const p=pinStore[role];if(p)return cb(p);
 sw(`${hdr(role==='kitchen'?(lang==='ar'?'المطبخ':'Kitchen'):(lang==='ar'?'السواق':'Driver'))}<main><div class="card"><input id="pn" type="password" inputmode="numeric" placeholder="${t('pin')}"><button class="p" id="lg" style="width:100%">${t('login')}</button></div></main>`,()=>{
  $('#lg').onclick=()=>{pinStore[role]=$('#pn').value;ls.set('pins',pinStore);cb(pinStore[role])}})}
let lastCount=0;
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)();const o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();setTimeout(()=>o.stop(),400)}catch{}}
function staff(role){loginBox(role,async p=>{
 const draw=async()=>{let list;try{list=await api('staff_orders',{r:role,p})}catch(e){delete pinStore[role];ls.set('pins',pinStore);return staff(role)}
  if(role==='kitchen'){const n=list.filter(o=>o.status==='new').length;if(n>lastCount)beep();lastCount=n}
  const act=role==='kitchen'?list.filter(o=>['new','prep','ready'].includes(o.status)):list.filter(o=>['ready','out'].includes(o.status)&&o.type==='delivery');
  $('#app').innerHTML=`${hdr(role==='kitchen'?(lang==='ar'?'المطبخ':'Kitchen'):(lang==='ar'?'السواق':'Driver'))}<main>${act.map(o=>card(o,role)).join('')||'<div class="card g">—</div>'}
  ${role==='kitchen'?`<div class="card"><b>${lang==='ar'?'خلص من المنيو (بضغطة)':'Sold out (one tap)'}</b><div class="chips" style="flex-wrap:wrap">${soldBtns()}</div></div>`:''}</main>`;};
 const soldBtns=()=>pub.menu.map(m=>`<span class="chip ${m.soldout?'on':''}" data-a="sold" data-id="${m.id}">${esc(L(m,'name'))}</span>`).join('');
 window.__draw=draw;window.__role=role;window.__pin=p;
 await draw();poll=setInterval(draw,4000)})}
function card(o,role){
 const nx=role==='kitchen'?{new:['prep','prep'],prep:['ready','ready']}[o.status]:{ready:['out','out'],out:['delivered','done']}[o.status];
 return `<div class="card ${o.status==='new'?'new':''}"><div class="row"><b class="sp">#${o.no} · ${t('s_'+o.status)}</b><span>${new Date(o.created).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</span></div>
 <div>${o.items.map(i=>`<div><b>${i.qty}×</b> ${esc(i.name)} ${i.note?`<span class="badge">${esc(i.note)}</span>`:''}</div>`).join('')}</div>
 <div class="g">${esc(o.name)} · <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a> · ${t(o.type)}${o.table?' #'+esc(o.table):''}${o.when?' · '+esc(o.when):''}</div>
 ${role==='driver'?`<div>${esc(o.address)} ${o.lat?`<a href="https://maps.google.com/?q=${o.lat},${o.lon}" target="_blank">📍</a>`:''}</div>${o.pay==='cod'&&!o.payment_confirmed?`<div class="badge" style="font-size:15px">💵 ${t('collect')}: ${EGP(o.total)}</div>`:`<div class="badge">✅ ${t('paid')}</div>`}`:''}
 ${role==='kitchen'&&o.pay!=='cod'?`<div class="g">${t(o.pay)} · ${o.payment_confirmed?'✅':'⏳'}</div>`:''}
 <div class="row" style="margin-top:8px">${nx?(role==='driver'&&nx[0]==='delivered'?`<input id="cd${o.id}" inputmode="numeric" placeholder="${t('enter')}" style="max-width:150px"><button class="p" data-a="deliver" data-id="${o.id}">${t('done')}</button>`:`<button class="p" data-a="upd" data-id="${o.id}" data-s="${nx[0]}">${t(nx[1])}</button>`):''}
 ${role==='kitchen'&&o.status==='new'?`<button class="d" data-a="upd" data-id="${o.id}" data-s="cancelled">${t('cancel')}</button>`:''}</div></div>`}

/* ---------- owner ---------- */
let otab='orders',ownerCache={};
function owner(){loginBox('owner',async p=>{
 const draw=async()=>{
  let orders=[];try{orders=await api('staff_orders',{r:'owner',p})}catch(e){delete pinStore.owner;ls.set('pins',pinStore);return owner()}
  const s=pub.settings;ownerCache={p,orders};
  const tabs=['orders','menu','settings','report'];const warn=setupNeeded()?`<div class="card" style="background:#fef9c3">⚠️ ${lang==='ar'?'محتاج إعداد: ادخل الإعدادات واكتب رقم واتساب حقيقي وإنستا باي وفودافون كاش. لحد ما تعمل كده طرق الدفع الإلكتروني وواتساب مقفولة.':'Setup needed: enter real WhatsApp, InstaPay and Vodafone Cash numbers in Settings. Until then online payment and WhatsApp stay off.'}</div>`:'';const tn={orders:t('orders'),menu:t('menu'),settings:t('settings'),report:t('report')};
  let body='';
  if(otab==='orders')body=orders.slice(0,60).map(o=>`<div class="card"><div class="row"><b class="sp">#${o.no} · ${t('s_'+o.status)}</b><b>${EGP(o.total)}</b></div>
   <div class="g">${esc(o.name)} ${esc(o.phone)} · ${t(o.type)} · ${new Date(o.created).toLocaleString()}</div>${o.items.map(i=>`<div>${i.qty}× ${esc(i.name)}</div>`).join('')}
   <div>${t(o.pay)} ${o.payref?'· #'+esc(o.payref):''} ${o.payment_confirmed?'✅ '+t('paid'):''}</div>${o.payshot?`<img src="${o.payshot}" style="max-width:160px;border-radius:8px">`:''}
   <div class="row" style="margin-top:6px">${!o.payment_confirmed?`<button class="s" data-a="payok" data-id="${o.id}">${t('confirmpay')}</button>`:''}${['new','prep','ready','out'].includes(o.status)?`<button class="d" data-a="upd" data-id="${o.id}" data-s="cancelled">${t('cancel')}</button>`:''}</div></div>`).join('')||'<div class="card g">—</div>';
  if(otab==='menu')body=`<button class="p" data-a="itemedit" data-id="">+ ${t('newitem')}</button>`+pub.menu.map(m=>`<div class="card row"><div class="sp"><b>${esc(L(m,'name'))}</b> <span class="g">${esc(m.cat)}</span><br>${EGP(m.price)} ${m.soldout?'<span class="badge">'+t('sold')+'</span>':''}</div><button class="s" data-a="itemedit" data-id="${m.id}">✏️</button></div>`).join('')+(pub.menu.length?'':`<button class="s" data-a="sample">${lang==='ar'?'حمّل منيو تجريبي':'Load sample menu'}</button>`);
  if(otab==='settings'){const sec=await api('owner_get_secret',{p}).catch(()=>({pins:{}}));ownerCache.sec=sec;
   const f=(k,l,v,ty='text')=>`<label>${l}</label><input data-k="${k}" type="${ty}" value="${esc(v??'')}">`;
   body=`<div class="card" id="sf">${f('name_ar','اسم المحل (عربي)',s.name_ar)}${f('name_en','Name (EN)',s.name_en)}${f('fee','رسوم التوصيل',s.fee,'number')}${f('free_over','توصيل مجاني فوق',s.free_over,'number')}${f('eta','وقت التحضير (دقيقة)',s.eta,'number')}
   ${f('instapay','عنوان إنستا باي (IPA)',s.instapay)}${f('vcash','رقم فودافون كاش',s.vcash)}
   <label><input type="checkbox" id="o_open" style="width:auto" ${s.open!==false?'checked':''}> المحل مفتوح</label><br><label><input type="checkbox" id="o_cod" style="width:auto" ${s.cod!==false?'checked':''}> كاش عند الاستلام</label><br>
   <label><input type="checkbox" id="o_wa" style="width:auto" ${s.wa_on?'checked':''}> واتساب مفعّل</label><label>طريقة واتساب</label><select id="o_wm"><option value="link" ${s.wa_mode!=='auto'?'selected':''}>A: يفتح واتساب العميل (مجاني)</option><option value="auto" ${s.wa_mode==='auto'?'selected':''}>B: واتساب API الرسمي (متقدم ومدفوع، مش مطلوب)</option></select>${f('wa_num','رقم واتساب (مع كود الدولة)',s.wa_num)}
   <label>مناطق التوصيل (سطر لكل منطقة: الاسم=السعر)</label><textarea id="o_ar" rows="3">${(s.areas||[]).map(a=>a.n+'='+a.f).join('\n')}</textarea>
   <hr><b>WhatsApp Cloud API (للطريقة B)</b>${f('wa_token','Access token',sec.wa_token||'','password')}${f('wa_phone_id','Phone number ID',sec.wa_phone_id||'')}${f('wa_template','Template name (new_order)',sec.wa_template||'new_order')}
   <hr><b>Telegram (اختياري)</b>${f('tg_token','Bot token',sec.tg_token||'','password')}${f('tg_chat','Chat ID',sec.tg_chat||'')}
   <hr><b>PINs</b>${f('pin_owner','owner',sec.pins.owner)}${f('pin_kitchen','kitchen',sec.pins.kitchen)}${f('pin_driver','driver',sec.pins.driver)}
   <button class="p" data-a="savesettings" style="width:100%;margin-top:8px">${t('save')}</button></div>
   <div class="card"><b>${t('qr')}</b><div class="g">${[1,2,3,4,5].map(n=>`<div dir="ltr">${location.origin+location.pathname}?t=${n}</div>`).join('')}</div></div>
   <div class="card"><div dir="ltr" class="g">Kitchen: ${location.origin+location.pathname}#/kitchen<br>Driver: ${location.origin+location.pathname}#/driver</div></div>`}
  if(otab==='report'){const ok=orders.filter(o=>o.status!=='cancelled');const day=new Date().toDateString();const today=ok.filter(o=>new Date(o.created).toDateString()===day);
   const cnt={};ok.forEach(o=>o.items.forEach(i=>cnt[i.name]=(cnt[i.name]||0)+i.qty));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,5);
   body=`<div class="card"><div class="row"><span class="sp">${lang==='ar'?'اليوم':'Today'}</span><b>${EGP(today.reduce((a,o)=>a+o.total,0))}</b> <span class="g">(${today.length})</span></div><div class="row"><span class="sp">${lang==='ar'?'الكل':'All'}</span><b>${EGP(ok.reduce((a,o)=>a+o.total,0))}</b> <span class="g">(${ok.length})</span></div></div><div class="card"><b>${lang==='ar'?'الأكثر مبيعا':'Top items'}</b>${top.map(x=>`<div class="row"><span class="sp">${esc(x[0])}</span>${x[1]}</div>`).join('')}</div>`}
  $('#app').innerHTML=`${hdr(sname()+' · '+(lang==='ar'?'المدير':'Owner'))}<main>${warn}<div class="tabs">${tabs.map(x=>`<span class="chip ${otab===x?'on':''}" data-a="otab" data-v="${x}">${tn[x]}</span>`).join('')}</div>${body}</main>`};
 window.__odraw=draw;await draw();if(otab==='orders')poll=setInterval(()=>{if(otab==='orders'&&!document.querySelector('.modal'))draw()},5000)})}
function itemEditor(id){
 const m=pub.menu.find(x=>x.id===id)||{id:'m'+Date.now(),cat:'',name_ar:'',name_en:'',price:0,sizes:[],addons:[],tags:[],allergens:[]};
 const el=modal(`<h3>${t('newitem')}</h3><label>الاسم (عربي)</label><input id="a" value="${esc(m.name_ar)}"><label>Name (EN)</label><input id="b" value="${esc(m.name_en)}"><label>القسم</label><input id="c" value="${esc(m.cat)}">
 <label>السعر</label><input id="p" type="number" value="${m.price}"><label>وصف</label><input id="d" value="${esc(m.desc_ar||'')}"><label>صورة (رابط) أو إيموجي</label><input id="i" value="${esc(m.img||m.em||'')}">
 <label>أحجام (سطر: الاسم=فرق السعر)</label><textarea id="s" rows="2">${(m.sizes||[]).map(x=>x.n+'='+x.p).join('\n')}</textarea>
 <label>إضافات (سطر: الاسم=السعر)</label><textarea id="x" rows="2">${(m.addons||[]).map(x=>x.n+'='+x.p).join('\n')}</textarea>
 <label>وسوم: veg, spicy / مسببات: ${ALLERGENS.join(', ')} (مفصولة بفاصلة)</label><input id="g" value="${esc([...(m.tags||[]),...(m.allergens||[])].join(','))}">
 <label><input type="checkbox" id="so" style="width:auto" ${m.soldout?'checked':''}> ${t('sold')}</label> <label><input type="checkbox" id="pp" style="width:auto" ${m.pop?'checked':''}> ${t('pop')}</label>
 <div class="row" style="margin-top:8px"><button class="p sp" id="sv">${t('save')}</button>${pub.menu.find(x=>x.id===id)?`<button class="d" id="dl">${t('del')}</button>`:''}</div>`);
 const pl=s=>s.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const[n,p]=l.split('=');return{n:n.trim(),p:+p||0}});
 const save=async menu=>{try{await api('owner_save',{p:ownerCache.p,k:'menu',v:menu});pub.menu=menu;el.remove();window.__odraw()}catch(e){toast(e.message)}};
 el.querySelector('#sv').onclick=()=>{const g=el.querySelector('#g').value.split(',').map(x=>x.trim()).filter(Boolean);const img=el.querySelector('#i').value.trim();const isUrl=/^https?:/.test(img);
  const n={...m,name_ar:el.querySelector('#a').value,name_en:el.querySelector('#b').value,cat:el.querySelector('#c').value,price:+el.querySelector('#p').value,desc_ar:el.querySelector('#d').value,img:isUrl?img:'',em:isUrl?'':img,sizes:pl(el.querySelector('#s').value),addons:pl(el.querySelector('#x').value),
   tags:g.filter(x=>!ALLERGENS.includes(x)),allergens:g.filter(x=>ALLERGENS.includes(x)),soldout:el.querySelector('#so').checked,pop:el.querySelector('#pp').checked};
  save(pub.menu.some(x=>x.id===m.id)?pub.menu.map(x=>x.id===m.id?n:x):[...pub.menu,n])};
 const dl=el.querySelector('#dl');if(dl)dl.onclick=()=>save(pub.menu.filter(x=>x.id!==m.id))}

/* ---------- actions ---------- */
const A={
 lang(){lang=lang==='ar'?'en':'ar';localStorage.lang=lang;route()},home(){location.hash='#/'},
 cat(d){filt.cat=d.v;customer()},fveg(){filt.veg=!filt.veg;customer()},fspicy(){filt.spicy=!filt.spicy;customer()},fall(d){filt.hide=filt.hide.includes(d.v)?filt.hide.filter(x=>x!==d.v):[...filt.hide,d.v];customer()},
 open(d){itemModal(d.id)},cartview(){cartModal()},
 reorder(){const l=ls.get('last');if(!l)return;l.items.forEach(i=>{const m=pub.menu.find(x=>i.name.startsWith(L(x,'name')));cart.push({id:m?m.id:'',name:i.name,price:i.price,qty:i.qty,note:i.note||''})});saveCart();customer();cartModal()},
 async upd(d){try{await api('staff_update',{r:window.__role||'owner',p:window.__pin||ownerCache.p,oid:d.id,patch:{status:d.s}});(window.__draw||window.__odraw)()}catch(e){toast(e.message)}},
 async deliver(d){const code=document.getElementById('cd'+d.id).value;try{await api('staff_update',{r:'driver',p:window.__pin,oid:d.id,patch:{status:'delivered',code,payment_confirmed:true}});window.__draw()}catch(e){toast(e.message.includes('code')?t('wrong'):e.message)}},
 async payok(d){try{await api('staff_update',{r:'owner',p:ownerCache.p,oid:d.id,patch:{payment_confirmed:true}});window.__odraw()}catch(e){toast(e.message)}},
 async sold(d){toast('…')},
 otab(d){otab=d.v;window.__odraw()},
 itemedit(d){itemEditor(d.id)},
 async sample(){await api('owner_save',{p:ownerCache.p,k:'menu',v:SAMPLE.menu});await api('owner_save',{p:ownerCache.p,k:'settings',v:SAMPLE.settings});pub=SAMPLE;window.__odraw()},
 async savesettings(){const g=k=>document.querySelector('#sf [data-k="'+k+'"]').value;const s={...pub.settings,name_ar:g('name_ar'),name_en:g('name_en'),fee:+g('fee'),free_over:+g('free_over'),eta:+g('eta'),instapay:g('instapay'),vcash:g('vcash'),wa_num:g('wa_num'),
  open:document.getElementById('o_open').checked,cod:document.getElementById('o_cod').checked,wa_on:document.getElementById('o_wa').checked,wa_mode:document.getElementById('o_wm').value,
  areas:document.getElementById('o_ar').value.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const[n,f]=l.split('=');return{n:n.trim(),f:+f||0}})};
  const sec={...ownerCache.sec,wa_token:g('wa_token'),wa_phone_id:g('wa_phone_id'),wa_template:g('wa_template'),tg_token:g('tg_token'),tg_chat:g('tg_chat'),pins:{owner:g('pin_owner'),kitchen:g('pin_kitchen'),driver:g('pin_driver')}};
  try{await api('owner_save',{p:ownerCache.p,k:'settings',v:s});await api('owner_save',{p:ownerCache.p,k:'secret',v:sec});pub.settings=s;pinStore.owner=sec.pins.owner;ls.set('pins',pinStore);ownerCache.p=sec.pins.owner;toast(t('ok'))}catch(e){toast(e.message)}}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!A[b.dataset.a])return;e.stopPropagation();A[b.dataset.a](b.dataset)});
// kitchen sold-out toggles need menu write: owner only; kitchen taps ask owner PIN-free RPC not available -> handled below
A.sold=async d=>{const m=pub.menu.find(x=>x.id===d.id);const nm=pub.menu.map(x=>x.id===d.id?{...x,soldout:!x.soldout}:x);
 try{await api('owner_save',{p:window.__pin,k:'menu',v:nm});pub.menu=nm;window.__draw()}catch(e){toast(lang==='ar'?'الصنف ده محتاج رقم المدير':'Needs owner PIN')}};
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
route();
