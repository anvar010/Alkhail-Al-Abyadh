export function initCheckout() {
/* ===== DATA — prices mirrored from Amer247 tourist-visa catalogue ===== */
const PLANS = {
  tourist: [
    {id:'arr-ext', name:'On Arrival Visa Extension', price:1100, meta:['1 day','Stay 20–30 days']},
    {id:'transit', name:'96 Hours Transit Visa', price:400, meta:['2–4 days','Stay 4 days','Single']},
    {id:'14d', name:'14 Days Tourist Visa', price:650, meta:['2–4 days','Stay 14 days','Single']},
    {id:'14d-ex', name:'14 Days Tourist Visa (Express)', price:750, meta:['24 hours','Stay 14 days','Single']},
    {id:'30d', name:'30 Days Tourist Visa', price:650, meta:['2–4 days','Stay 30 days','Single'], tag:'Popular'},
    {id:'30d-mult', name:'30 Days Tourist Visa (Multiple Entry)', price:900, meta:['2–4 days','Stay 30 days','Multiple']},
    {id:'30d-ex', name:'30 Days Tourist Visa (Express)', price:750, meta:['24 hours','Stay 30 days','Single']},
    {id:'60d-ex', name:'60 Days Tourist Visa (Express)', price:950, meta:['24 hours','Stay 60 days','Single']},
    {id:'60d', name:'60 Days Tourist Visa', price:850, meta:['2–4 days','Stay 60 days','Single']},
    {id:'60d-mult', name:'60 Days Multiple Entry', price:1100, meta:['2–4 days','Stay 60 days','Multiple']},
    {id:'90d', name:'90 Days Single Entry', price:1900, meta:['2–4 days','Stay 90 days','Single']}
  ],
  eid: [
    {id:'eid-new', name:'Emirates ID — New Application', price:370, meta:['Typing + biometrics','New residents'], tag:'Popular'},
    {id:'eid-renew', name:'Emirates ID — Renewal', price:320, meta:['Typing + submission','Existing holders']},
    {id:'eid-replace', name:'Emirates ID — Lost / Damaged Replacement', price:340, meta:['Replacement request','Lost or damaged']},
    {id:'eid-urgent', name:'Emirates ID — Urgent (Fawri)', price:550, meta:['24 hours','Express handling']}
  ]
};
const DOCS = {
  tourist: [
    {id:'passport', label:'Passport copy (bio page)', req:true},
    {id:'photo', label:'Passport-size photo', req:true},
    {id:'hotel', label:'Hotel reservation', req:true},
    {id:'ticket', label:'Return / onward ticket copy', req:true}
  ],
  eid: [
    {id:'passport', label:'Passport copy (bio page)', req:true},
    {id:'photo', label:'Passport-size photo', req:true},
    {id:'visa', label:'Residence visa / entry permit copy', req:true},
    {id:'oldeid', label:'Existing Emirates ID copy (if renewing)', req:false}
  ]
};
const CAT_LABEL = {tourist:'Tourist Visa', eid:'Emirates ID'};
const NATIONS = ["United Arab Emirates","India","Pakistan","Bangladesh","Philippines","United Kingdom","United States","Egypt","Jordan","Lebanon","Saudi Arabia","Nigeria","Ghana","Sri Lanka","Nepal","China","Russia","France","Germany","Italy","Spain","Canada","Australia","South Africa","Kenya","Uganda","Sudan","Morocco","Tunisia","Turkey","Iran","Iraq","Syria","Yemen","Oman","Bahrain","Kuwait","Qatar","Afghanistan","Ethiopia","Cameroon","Libya","Mozambique","Indonesia","Malaysia","Thailand","Vietnam","Japan","South Korea","Brazil","Other"];

const state = {cat:'tourist', plan:null, pay:'card'};

/* render plans */
const plansEl = document.getElementById('plans');
function renderPlans(){
  plansEl.innerHTML = '';
  PLANS[state.cat].forEach(p=>{
    const d = document.createElement('div');
    d.className = 'plan' + (state.plan && state.plan.id===p.id ? ' sel':'');
    d.innerHTML = (p.tag?`<span class="tag">${p.tag}</span>`:'') +
      `<span class="radio"></span>` +
      `<div class="pname">${p.name}</div>` +
      `<div class="meta">${p.meta.map(m=>`<span>${m}</span>`).join('')}</div>` +
      `<div class="price">AED ${p.price} <small>incl. VAT</small></div>`;
    d.onclick = ()=>{ state.plan = p; renderPlans(); updateSummary(); document.getElementById('toStep2').disabled=false; };
    plansEl.appendChild(d);
  });
}
/* category toggle */
document.getElementById('catToggle').addEventListener('click',e=>{
  const b = e.target.closest('button'); if(!b) return;
  document.querySelectorAll('#catToggle button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');
  state.cat = b.dataset.cat; state.plan = null;
  document.getElementById('toStep2').disabled = true;
  renderPlans(); updateSummary(); syncCatOnly();
});
function syncCatOnly(){
  document.querySelectorAll('[data-only]').forEach(el=>{
    el.style.display = el.dataset.only===state.cat ? '' : 'none';
  });
}

/* nationality */
const natSel = document.querySelector('select[name=nationality]');
NATIONS.forEach(n=>{ const o=document.createElement('option'); o.textContent=n; o.value=n; natSel.appendChild(o); });

/* uploads */
function renderUploads(){
  const u = document.getElementById('uploads'); u.innerHTML='';
  DOCS[state.cat].forEach(doc=>{
    const lab = document.createElement('label');
    lab.className = 'upload';
    lab.innerHTML = `<div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg></div>
      <div class="u-txt"><b>${doc.label}</b><span>Click to upload or drag &amp; drop</span></div>
      <span class="opt">${doc.req?'Required':'Optional'}</span>
      <input type="file" accept="image/*,application/pdf" hidden>`;
    const input = lab.querySelector('input');
    input.addEventListener('change',()=>{
      if(input.files.length){
        lab.classList.add('filled');
        lab.querySelector('.ic').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>';
        lab.querySelector('.u-txt span').textContent = input.files[0].name;
      }
    });
    u.appendChild(lab);
  });
}

/* summary */
function fmt(n){ return 'AED ' + n.toLocaleString(); }
function updateSummary(){
  const empty = document.getElementById('sumEmpty'), body = document.getElementById('sumBody');
  if(!state.plan){ empty.style.display='block'; body.style.display='none'; return; }
  empty.style.display='none'; body.style.display='block';
  document.getElementById('sumCat').textContent = CAT_LABEL[state.cat];
  document.getElementById('sumName').textContent = state.plan.name;
  document.getElementById('sumMeta').textContent = state.plan.meta.join(' · ');
  document.getElementById('sumFee').textContent = fmt(state.plan.price);
  document.getElementById('sumTotal').textContent = fmt(state.plan.price);
  document.getElementById('payAmt').textContent = fmt(state.plan.price);
}

/* stepper navigation */
let cur = 1;
function goStep(n){
  cur = n;
  document.querySelectorAll('.step').forEach(s=>s.classList.toggle('show', +s.dataset.step===n));
  document.querySelectorAll('.stp').forEach(s=>{
    const sn = +s.dataset.s;
    s.classList.toggle('active', sn===n);
    s.classList.toggle('done', sn<n);
  });
  document.querySelectorAll('[data-bar]').forEach(b=>b.classList.toggle('done', +b.dataset.bar<n));
  window.scrollTo({top:0,behavior:'smooth'});
}
document.getElementById('toStep2').onclick = ()=>{ if(state.plan){ syncCatOnly(); goStep(2);} };
document.getElementById('toStep3').onclick = ()=>{
  const f = document.getElementById('detailsForm');
  let ok = true;
  f.querySelectorAll('[required]').forEach(i=>{
    if(!i.value.trim()){ i.classList.add('err'); ok=false; } else i.classList.remove('err');
  });
  const em = f.querySelector('[name=email]');
  if(em.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value)){ em.classList.add('err'); ok=false; }
  if(ok){ renderUploads(); syncCatOnly(); goStep(3); }
};
document.getElementById('toStep4').onclick = ()=>goStep(4);
document.querySelectorAll('[data-back]').forEach(b=> b.onclick=()=>goStep(+b.dataset.back));

/* payment method */
document.getElementById('payMethods').addEventListener('click',e=>{
  const pm = e.target.closest('.pm'); if(!pm) return;
  document.querySelectorAll('.pm').forEach(x=>x.classList.remove('sel'));
  pm.classList.add('sel'); state.pay = pm.dataset.pm;
  const card = state.pay==='card';
  document.getElementById('cardFields').style.display = card?'block':'none';
  document.getElementById('cashNote').style.display = card?'none':'block';
  document.getElementById('payBtn').firstChild.textContent = card?'Pay ':'Reserve — pay later  ';
  document.getElementById('payAmt').style.display = card?'inline':'none';
});

/* card formatting + live preview */
const ccNum=document.getElementById('ccNum'),ccName=document.getElementById('ccName'),ccExp=document.getElementById('ccExp'),ccCvv=document.getElementById('ccCvv');
ccNum.addEventListener('input',()=>{
  let v=ccNum.value.replace(/\D/g,'').slice(0,16);
  ccNum.value=v.replace(/(.{4})/g,'$1 ').trim();
  document.getElementById('cvNum').textContent = (ccNum.value||'•••• •••• •••• ••••').padEnd(19,'•').replace(/(.{4}) ?/g,'$1 ').trim();
});
ccName.addEventListener('input',()=>document.getElementById('cvName').textContent = ccName.value.toUpperCase()||'YOUR NAME');
ccExp.addEventListener('input',()=>{
  let v=ccExp.value.replace(/\D/g,'').slice(0,4);
  if(v.length>=3) v=v.slice(0,2)+'/'+v.slice(2);
  ccExp.value=v; document.getElementById('cvExp').textContent=v||'MM/YY';
});
ccCvv.addEventListener('input',()=>ccCvv.value=ccCvv.value.replace(/\D/g,'').slice(0,4));

/* pay / submit */
document.getElementById('payBtn').onclick = ()=>{
  if(state.pay==='card'){
    let ok=true;
    [ccNum,ccName,ccExp,ccCvv].forEach(i=>{ if(!i.value.trim()){i.classList.add('err');ok=false;} else i.classList.remove('err'); });
    if(ccNum.value.replace(/\s/g,'').length<15){ccNum.classList.add('err');ok=false;}
    if(!ok) return;
  }
  const ref = 'AKA-' + Math.floor(100000+Math.random()*900000);
  document.getElementById('refNo').textContent = ref;
  if(state.pay==='cash'){
    document.getElementById('confTitle').textContent='Application reserved!';
    document.getElementById('confMsg').textContent='Thank you. Your application is reserved. Visit our office in Deira — Port Saeed to complete payment, or our team will call you to arrange it.';
  }
  document.getElementById('waBtn').href = 'https://wa.me/971542988373?text=' + encodeURIComponent('Hello, my application reference is '+ref);
  goStep(5);
};

/* init */
renderPlans(); syncCatOnly(); updateSummary();
}
