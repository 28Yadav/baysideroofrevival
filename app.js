document.addEventListener('DOMContentLoaded',()=>{
  const loader=document.querySelector('.loader');
  window.setTimeout(()=>loader?.classList.add('done'),850);
  const menu=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  menu?.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  const revealEls=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    }),{threshold:.12,rootMargin:'0px 0px -25px 0px'});
    revealEls.forEach(el=>observer.observe(el));
  }else revealEls.forEach(el=>el.classList.add('visible'));
  const form=document.querySelector('.contact-form');
  form?.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const message=[
      'Hi Bayside Roof Revival, I would like to enquire about a roof service.',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      `Details: ${data.get('message')||'Not provided'}`
    ].join('\n');
    window.open(`https://wa.me/61450134494?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
  });
});
