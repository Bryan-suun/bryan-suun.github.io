const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');
if(menu&&nav){menu.addEventListener('click',()=>{let on=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!on));nav.classList.toggle('open',!on)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}})}
function paperRow(p){const row=document.createElement('article');row.className='paper-row';const meta=document.createElement('div');meta.className='paper-meta';const year=document.createElement('strong');year.textContent=p.year;meta.append(year,document.createTextNode(p.venue));const content=document.createElement('div');const h=document.createElement('h3');h.textContent=p.title;const a=document.createElement('p');p.authors.split(/(P\. Sun)/).forEach(t=>{const n=document.createElement(t==='P. Sun'?'strong':'span');n.textContent=t;a.append(n)});const j=document.createElement('p');j.textContent=p.journal+' · '+p.year;content.append(h,a,j);row.append(meta,content);if(p.url){const link=document.createElement('a');link.href=p.url;link.target='_blank';link.rel='noopener';link.textContent=p.type==='preprint'?'arXiv':'Paper';row.append(link)}return row}
let active='all';const list=document.querySelector('#paper-list'),search=document.querySelector('#paper-search'),buttons=[...document.querySelectorAll('.filter')];if(list&&search){function render(){const q=search.value.trim().toLowerCase();const found=papers.filter(p=>(active==='all'||active===p.type||p.tags.includes(active))&&(!q||[p.title,p.authors,p.journal,p.year,p.venue].join(' ').toLowerCase().includes(q)));document.querySelector('#count').textContent=found.length+' '+(found.length===1?'entry':'entries');list.replaceChildren();if(!found.length){let p=document.createElement('p');p.className='empty';p.textContent='No matching publications. Try a different search or filter.';list.append(p);return}found.forEach(p=>list.append(paperRow(p)))}function filter(key){active=key;buttons.forEach(b=>{const on=b.dataset.filter===key;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});render()}buttons.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.filter)));search.addEventListener('input',render);render()}
const related=document.querySelector('#related-list');if(related){const keys=related.dataset.papers.split(',');keys.forEach(key=>{const paper=papers.find(p=>p.url?.includes(key));if(paper)related.append(paperRow(paper))})}
const copy=document.querySelector('#copy-email');if(copy)copy.addEventListener('click',async()=>{const s=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('sunpc2012@gmail.com');s.textContent='Email copied.'}catch{s.textContent='Please copy the email address manually.'}})

// Subtle progressive enhancement. Content remains visible without JavaScript,
// and users who prefer reduced motion see no transition.
(() => {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (media.matches || !('IntersectionObserver' in window)) return;
  const elements = document.querySelectorAll('.direction-card, .dataset-grid article, .about-grid > *, .extra-grid > *, .news-row, .direction-context, .topic, .direction-detail .research-figure, .contact-panel, .message-panel');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.05,rootMargin:'0px 0px 20px 0px'});
  elements.forEach(el => {
    const r=el.getBoundingClientRect();
    if(r.top > window.innerHeight+20) {
      el.classList.add('reveal-pending');
      observer.observe(el);
    }
  });
  media.addEventListener?.('change', e => {
    if (e.matches) {
      observer.disconnect();
      document.querySelectorAll('.reveal-pending').forEach(el => el.classList.add('revealed'));
    }
  });
})();
