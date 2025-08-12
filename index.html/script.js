/* burger menu */
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});

/* smooth scroll + active link */
document.querySelectorAll('.nav a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth',block:'start'}); nav.classList.remove('is-open'); }
  });
});

/* back to top */
const topBtn = document.getElementById('topBtn');
const onScrollTop = () => topBtn.classList.toggle('is-show', window.scrollY > 350);
window.addEventListener('scroll', onScrollTop); onScrollTop();
topBtn.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'}));

/* newsletter fake submit (integração simples) */
const form = document.getElementById('nlForm');
const email = document.getElementById('nlEmail');
const msg = document.getElementById('nlMsg');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  if(!email.checkValidity()){ email.reportValidity(); return; }
  // Simula salvamento local — troque por integração real (Mailchimp, etc.)
  try{
    const list = JSON.parse(localStorage.getItem('inovapay_leads')||'[]');
    list.push({email: email.value, ts: Date.now()});
    localStorage.setItem('inovapay_leads', JSON.stringify(list));
  }catch(err){}
  msg.textContent = '✅ Guia enviado! Confira seu e-mail (veja o spam).';
  msg.style.color = '#0b6b2a';
  form.reset();
});