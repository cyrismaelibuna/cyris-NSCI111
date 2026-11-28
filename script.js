const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sections=$$("section"),links=$$(".links a"),order=sections.map(s=>s.id);
/* theme */
const root=document.documentElement;
try{const t=localStorage.getItem("nsci-theme");if(t)root.dataset.theme=t}catch(e){}
$("#themeBtn").onclick=()=>{const dark=(root.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"))==="dark";
root.dataset.theme=dark?"light":"dark";try{localStorage.setItem("nsci-theme",root.dataset.theme)}catch(e){}};
if(!root.dataset.theme&&matchMedia("(prefers-color-scheme:dark)").matches)root.dataset.theme="dark";
/* sections + reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);if(e.target.querySelector("[data-count]"))count(e.target)}}),{threshold:.12});
function count(box){$$("[data-count]",box).forEach(n=>{const to=+n.dataset.count;let v=0;const t=setInterval(()=>{n.textContent=++v;if(v>=to)clearInterval(t)},180)})}
function show(){const h=(location.hash||"#home").slice(1),id=order.includes(h)?h:"home",i=order.indexOf(id);
sections.forEach(s=>s.classList.toggle("on",s.id===id));
links.forEach(a=>{const on=a.getAttribute("href")==="#"+id;a.classList.toggle("on",on);if(on)a.scrollIntoView({inline:"center",block:"nearest"})});
const p=$("#prev"),n=$("#next");
p.style.visibility=i>0?"visible":"hidden";p.href="#"+order[Math.max(i-1,0)];p.textContent="← "+links[Math.max(i-1,0)].textContent;
n.style.visibility=i<order.length-1?"visible":"hidden";n.href="#"+order[Math.min(i+1,order.length-1)];n.textContent=links[Math.min(i+1,order.length-1)].textContent+" →";
scrollTo({top:0,behavior:"instant"});
$$(".reveal",$("#"+id)).forEach((el,k)=>{el.classList.remove("in");el.style.transitionDelay=Math.min(k*70,350)+"ms";io.observe(el)})}
addEventListener("hashchange",show);show();
/* progress + parallax */
const bar=$("#progress"),hero=$("#heroImg");
addEventListener("scroll",()=>{const h=document.documentElement,m=h.scrollHeight-innerHeight;bar.style.width=(m>0?scrollY/m*100:0)+"%";
if(hero&&scrollY<700&&!matchMedia("(prefers-reduced-motion:reduce)").matches)hero.style.transform=`translateY(${scrollY*.12}px)`},{passive:true});
/* lightbox */
const lb=$("#lb"),lbImg=$("img",lb),lbCap=$("figcaption",lb),figs=$$(".impact-grid figure");let cur=0;
function open(i){cur=(i+figs.length)%figs.length;const im=$("img",figs[cur]);lbImg.src=im.src;lbImg.alt=im.alt;lbCap.textContent=im.alt;lb.hidden=false;document.body.style.overflow="hidden"}
function close(){lb.hidden=true;document.body.style.overflow=""}
figs.forEach((f,i)=>f.addEventListener("click",()=>open(i)));
$(".lb-x").onclick=close;$(".lb-p").onclick=()=>open(cur-1);$(".lb-n").onclick=()=>open(cur+1);
lb.addEventListener("click",e=>{if(e.target===lb)close()});
addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")open(cur-1);if(e.key==="ArrowRight")open(cur+1)});
/* edit mode + saved text */
let store={};try{store=JSON.parse(localStorage.getItem("nsci111")||"{}")}catch(e){}
$$(".ed").forEach(el=>{const k=el.dataset.k;if(store[k])el.textContent=store[k];
el.addEventListener("input",()=>{store[k]=el.textContent;try{localStorage.setItem("nsci111",JSON.stringify(store))}catch(e){}})});
const eb=$("#editBtn");eb.onclick=()=>{const on=!document.body.classList.toggle("editing");document.body.classList.toggle("editing",!on);
eb.setAttribute("aria-pressed",!on);$$(".ed").forEach(el=>el.contentEditable=!on)};
$$(".photo").forEach(p=>p.addEventListener("click",()=>{if(!document.body.classList.contains("editing"))return;
const i=document.createElement("input");i.type="file";i.accept="image/*";
i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{p.innerHTML="";const im=new Image();im.alt="Uploaded photo";im.src=r.result;p.appendChild(im)};r.readAsDataURL(f)};i.click()}));