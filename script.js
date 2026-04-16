

// Theme
const html=document.documentElement;
const btn=document.getElementById('themeBtn');
html.setAttribute('data-theme',localStorage.getItem('theme')||'light');
btn.addEventListener('click',()=>{
  const t=html.getAttribute('data-theme')==='light'?'dark':'light';
  html.setAttribute('data-theme',t);
  localStorage.setItem('theme',t);
});

// Hamburger
const ham=document.getElementById('ham');
const mnav=document.getElementById('mnav');
ham.addEventListener('click',()=>{ham.classList.toggle('active');mnav.classList.toggle('open')});
function closeNav(){ham.classList.remove('active');mnav.classList.remove('open')}

// Scroll reveal
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')});
},{threshold:0.1});
document.querySelectorAll('.r').forEach(el=>obs.observe(el));

// Cursor glow
const glow=document.getElementById('cglow');
document.addEventListener('mousemove',e=>{
  glow.style.left=e.clientX+'px';
  glow.style.top=e.clientY+'px';
});

// 3D tilt on portfolio items
document.querySelectorAll('.port-item').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect();
    const x=e.clientX-r.left,y=e.clientY-r.top;
    const cx=r.width/2,cy=r.height/2;
    const rx=(y-cy)/cy*10,ry=(cx-x)/cx*10;
    c.style.transform=`translateY(-8px) scale(1.02) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}
  });
});
