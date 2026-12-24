const motion = document.querySelector('.motiontoggle');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let refreshNetwork = () => {};
function setMotion(on) {
  document.body.classList.toggle('paused', !on);
  motion.setAttribute('aria-pressed', String(on));
  motion.textContent = on ? 'Motion: on' : 'Motion: off';
  document.querySelector('.fieldhint').textContent = on ? 'MOVE POINTER TO DISTURB THE FIELD' : 'NETWORK AT REST';
  refreshNetwork();
}
setMotion(!preference.matches);
motion.hidden = false;
motion.addEventListener('click', () => setMotion(document.body.classList.contains('paused')));
preference.addEventListener('change', e => setMotion(!e.matches));

const tablist = document.querySelector('.tabs');
const tabs = Array.from(tablist.querySelectorAll('button'));
function selectProject(index) {
  tabs.forEach((tab, i) => {
    const selected = i === index;
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    if (!selected) panel.querySelector('video')?.pause();
    panel.hidden = !selected;
    panel.classList.toggle('active', selected);
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectProject(i));
  tab.addEventListener('keydown', e => {
    const direction = {ArrowDown:1, ArrowRight:1, ArrowLeft:-1, ArrowUp:-1}[e.key];
    const next = direction ? (i + direction + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    selectProject(next);
    tabs[next].focus();
  });
});
selectProject(0);
tablist.hidden = false;
tablist.parentElement.classList.add('enhanced');
const compact = matchMedia('(max-width:700px)');
function setOrientation(){tablist.setAttribute('aria-orientation', compact.matches ? 'horizontal' : 'vertical')}
setOrientation();compact.addEventListener('change', setOrientation);
const progress = document.querySelector('.progress');
function updateProgress(){progress.style.width = `${100 * scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)}%`}
addEventListener('scroll', updateProgress, {passive:true});updateProgress();

function initNetwork(){
const cv=document.getElementById('network'),cx=cv.getContext('2d');if(!cx)return;let inView=true;let W,H,dpr=1,mouse={x:-1e4,y:-1e4};const nodes=Array.from({length:85},(_,i)=>({a:i*2.39996,r:Math.sqrt((i+1)/85),z:Math.sin(i*2.21),p:i*.61}));function resize(){let r=cv.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio,2);cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}resize();addEventListener('resize',()=>{resize();schedule()});cv.addEventListener('pointermove',e=>{let r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});cv.addEventListener('pointerleave',()=>mouse={x:-1e4,y:-1e4});let t=0,last=0,raf=0;function schedule(){if(!raf&&!document.hidden&&inView)raf=requestAnimationFrame(draw)}function draw(now){raf=0;if(now-last<30){schedule();return}let paused=document.body.classList.contains('paused');if(!paused)t+=Math.min((now-last)||0,32)*.00035;last=now;cx.clearRect(0,0,W,H);let R=Math.min(W,H)*.38;let pts=nodes.map(n=>{let a=n.a+t*(.5+n.z*.15),x=W/2+Math.cos(a)*R*n.r,y=H/2+Math.sin(a)*R*n.r*.78+Math.sin(t+n.p)*8;let dx=x-mouse.x,dy=y-mouse.y,d=Math.hypot(dx,dy);if(d<105&&!paused){x+=dx*(105-d)/150;y+=dy*(105-d)/150}return {x,y,z:n.z}});cx.lineWidth=.7;for(let i=0;i<pts.length;i++){let a=pts[i];for(let j=i+1;j<pts.length;j++){let b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<65){cx.strokeStyle='rgba(148,174,255,'+((1-d/65)*.48)+')';cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}}for(let p of pts){cx.beginPath();cx.fillStyle=p.z>.8?'#b6ffe2':'#99b5ff';cx.arc(p.x,p.y,p.z>.8?3:1.5,0,Math.PI*2);cx.fill()}cx.strokeStyle='#a1bbff';cx.lineWidth=1;cx.beginPath();cx.arc(W/2,H/2,32,0,Math.PI*2);cx.stroke();cx.fillStyle='#e7edff';cx.font='bold 20px monospace';cx.textAlign='center';cx.fillText('RK',W/2,H/2+7);if(!paused)schedule()}
refreshNetwork = schedule;
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => {inView = e.isIntersecting; if(inView)schedule()}).observe(cv);
}
document.addEventListener('visibilitychange', schedule);
schedule();
}
initNetwork();

const demo = document.getElementById('glimpse-demo');
demo.addEventListener('toggle', () => { if (!demo.open) demo.querySelector('video').pause(); });
function openLinkedDemo() {
  if (location.hash !== '#glimpse-demo') return;
  selectProject(0);
  demo.open = true;
  demo.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', openLinkedDemo);
openLinkedDemo();
