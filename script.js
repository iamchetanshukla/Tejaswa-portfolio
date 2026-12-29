(() => {
const canvas=document.getElementById('particle-canvas'),ctx=canvas?.getContext('2d');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let particles=[],raf=0;
if(canvas&&ctx){
const resize=()=>{const d=Math.min(devicePixelRatio||1,1.5),w=innerWidth,h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);particles=Array.from({length:Math.min(90,Math.max(38,Math.floor(w/14)))},()=>({x:Math.random()*w,y:Math.random()*h,r:.7+Math.random()*1.5,s:.08+Math.random()*.22,p:Math.random()*6.28,a:.18+Math.random()*.38}));};
const draw=()=>{const w=innerWidth,h=innerHeight;ctx.clearRect(0,0,w,h);particles.forEach(p=>{if(!reduced){p.p+=.008;p.y-=p.s;if(p.y< -8)p.y=h+8;}ctx.beginPath();ctx.arc(p.x+Math.sin(p.p)*13,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(255,107,122,'+p.a+')';ctx.fill();});if(!reduced)raf=requestAnimationFrame(draw);};
resize();draw();addEventListener('resize',resize,{passive:true});addEventListener('pagehide',()=>cancelAnimationFrame(raf),{once:true});
}
const button=document.getElementById('menu-toggle'),nav=document.getElementById('nav-links');
button?.addEventListener('click',()=>{const open=nav?.classList.toggle('open')??false;button.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');button?.setAttribute('aria-expanded','false');}));
const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
const reveals=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window&&!reduced){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.12});reveals.forEach(el=>observer.observe(el));}else reveals.forEach(el=>el.classList.add('visible'));
const links=nav?.querySelectorAll('a')??[];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}),{rootMargin:'-35% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));}
})();