(() => {
const C = window.INVITE;
const $ = s => document.querySelector(s);
const MONTHS = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const fmtTime = d => d.toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit",hour12:true});
const fmtDate = d => `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()][0]+MONTHS[d.getMonth()].slice(1).toLowerCase()} ${d.getFullYear()}`;
const wedding = new Date(C.weddingDateTime);

/* ---------- Fill text ---------- */
document.title = `${C.bride} & ${C.groom} | Wedding Invitation`;
$("#introNames").textContent = `${C.bride} & ${C.groom}`;
$("#nBride").textContent = C.bride; $("#nGroom").textContent = C.groom;
$("#tagline").textContent = C.tagline;
$("#guestMsg").textContent = C.guestMessage;
$("#family").textContent = C.familyNames;
$("#scratchLabel").textContent = C.scratchLabel;
$("#dDay").textContent = String(wedding.getDate()).padStart(2,"0");
$("#dMonth").textContent = MONTHS[wedding.getMonth()];
$("#dYearDow").textContent = `${wedding.getFullYear()} · ${DAYS[wedding.getDay()].toUpperCase()}`;
$("#footNames").textContent = `${C.bride} & ${C.groom}`;
$("#hashtag").textContent = C.hashtag;
$("#rsvpSub").textContent = `Kindly reply by ${C.rsvpDeadline}`;

/* ---------- Envelope ---------- */
const env = $("#envelope");
let opened = false;
function openEnvelope(){
  if(opened) return; opened = true;
  env.classList.add("open");
  burst(innerWidth/2, innerHeight/2, 40);
  setTimeout(()=>{ $("#intro").classList.add("gone"); $("#main").hidden = false; document.body.classList.remove("locked");
    scrollTo(0,0); initReveal(); initScratch(); startMusic(); }, 1700);
}
env.addEventListener("click", openEnvelope);
env.addEventListener("keydown", e => (e.key==="Enter"||e.key===" ") && openEnvelope());

/* ---------- Scroll reveal ---------- */
function initReveal(){
  const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.15});
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ---------- Scratch card ---------- */
function initScratch(){
  const cv = $("#scratch"), wrap = cv.parentElement, ctx = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio||1, 2);
  const w = wrap.clientWidth, h = wrap.clientHeight;
  cv.width = w*dpr; cv.height = h*dpr; ctx.scale(dpr,dpr);
  // foil
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,"#d4a5b5"); g.addColorStop(.35,"#f3d9e1"); g.addColorStop(.55,"#c58ea2"); g.addColorStop(1,"#e8c2cf");
  ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){ ctx.fillStyle = `rgba(255,255,255,${Math.random()*.25})`; ctx.fillRect(Math.random()*w,Math.random()*h,2,2); }
  ctx.strokeStyle="rgba(255,255,255,.35)"; ctx.lineWidth=1;
  for(let i=-h;i<w;i+=16){ ctx.beginPath(); ctx.moveTo(i,0); ctx.lineTo(i+h,h); ctx.stroke(); }
  ctx.globalCompositeOperation = "destination-out";
  let down=false, last=null, done=false, moves=0;
  const pos = e => { const r = cv.getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; };
  const scratch = p => {
    ctx.lineWidth = 46; ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo((last||p).x,(last||p).y); ctx.lineTo(p.x,p.y); ctx.stroke(); last = p;
    if(++moves % 8 === 0) check();
  };
  function check(){
    if(done) return;
    const d = ctx.getImageData(0,0,cv.width,cv.height).data; let clear=0, n=0;
    for(let i=3;i<d.length;i+=64){ n++; if(d[i]<20) clear++; }
    if(clear/n > .45) reveal();
  }
  function reveal(){
    done = true; cv.classList.add("done"); wrap.classList.add("revealed");
    const r = wrap.getBoundingClientRect(); burst(r.left+r.width/2, r.top+r.height/2, 80);
    navigator.vibrate && navigator.vibrate([30,40,30]);
  }
  cv.addEventListener("pointerdown", e => { down=true; last=null; cv.setPointerCapture(e.pointerId); $("#scratchHint").classList.add("hide"); scratch(pos(e)); });
  cv.addEventListener("pointermove", e => down && scratch(pos(e)));
  ["pointerup","pointercancel"].forEach(ev => cv.addEventListener(ev, () => { down=false; last=null; check(); }));
}

/* ---------- Countdown ---------- */
function tick(){
  let s = Math.max(0, Math.floor((wedding - Date.now())/1000));
  const d = Math.floor(s/86400); s%=86400; const h = Math.floor(s/3600); s%=3600; const m = Math.floor(s/60); s%=60;
  [["d",d],["h",h],["m",m],["s",s]].forEach(([k,v]) => $("#cd-"+k).textContent = String(v).padStart(2,"0"));
}
tick(); setInterval(tick, 1000);

/* ---------- Events ---------- */
const pad = n => String(n).padStart(2,"0");
const icsStamp = d => `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
function addToCalendar(ev){
  const s = new Date(ev.start), e = new Date(s.getTime()+3*3600e3);
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT",`SUMMARY:${ev.title} - ${C.bride} & ${C.groom}`,`DTSTART:${icsStamp(s)}`,`DTEND:${icsStamp(e)}`,`LOCATION:${ev.venue}, ${ev.address}`,`DESCRIPTION:${ev.note}`,"END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics],{type:"text/calendar"})); a.download = `${ev.id}.ics`; a.click();
}
const tl = $("#timeline");
C.events.forEach(ev => {
  const s = new Date(ev.start), el = document.createElement("article");
  el.className = "ev reveal";
  el.innerHTML = `<div class="ico">${ev.icon}</div><h3>${ev.title}</h3><div class="sub">${ev.subtitle}</div>
    <div class="when">${fmtDate(s)}</div><div class="time">${fmtTime(s)} – ${ev.endTime}</div><hr>
    <div class="venue">${ev.venue}</div><div class="addr">${ev.address}</div>
    <span class="dress">👗 ${ev.dress}</span><p class="note">${ev.note}</p>
    <div class="actions"><a class="btn" target="_blank" rel="noopener" href="${ev.map}">Open Map</a><button class="btn ghost" type="button">Add to Calendar</button></div>`;
  el.querySelector("button").onclick = () => addToCalendar(ev);
  tl.appendChild(el);
});

/* ---------- Gallery ---------- */
const slides = $("#slides"), dots = $("#dots");
C.photos.forEach((p,i) => {
  slides.insertAdjacentHTML("beforeend", `<div class="slide"><img src="${p.src}" alt="${p.caption}" loading="lazy"><div class="cap">${p.caption}</div></div>`);
  dots.insertAdjacentHTML("beforeend","<i></i>");
  const rot = (i%2? 1:-1)*(2+Math.random()*3);
  $("#polaroids").insertAdjacentHTML("beforeend", `<div class="pol reveal" style="--r:${rot}deg" data-i="${i}"><img src="${p.src}" alt="" loading="lazy"><span>${p.caption.split(" ").slice(0,3).join(" ")}</span></div>`);
});
let cur = 0, timer;
const S = [...document.querySelectorAll(".slide")], D = [...dots.children];
function go(n){ cur = (n+S.length)%S.length; S.forEach((s,i)=>s.classList.toggle("active",i===cur)); D.forEach((d,i)=>d.classList.toggle("on",i===cur)); clearInterval(timer); timer = setInterval(()=>go(cur+1),4500); }
go(0);
document.querySelector(".prev").onclick = () => go(cur-1);
document.querySelector(".next").onclick = () => go(cur+1);
let sx = null; const car = $("#carousel");
car.addEventListener("touchstart", e => sx = e.touches[0].clientX, {passive:true});
car.addEventListener("touchend", e => { if(sx===null) return; const dx = e.changedTouches[0].clientX - sx; if(Math.abs(dx)>40) go(cur + (dx<0?1:-1)); sx=null; });
const lb = $("#lightbox");
$("#polaroids").addEventListener("click", e => { const p = e.target.closest(".pol"); if(!p) return; const ph = C.photos[p.dataset.i]; lb.querySelector("img").src = ph.src; lb.querySelector("p").textContent = ph.caption; lb.hidden = false; });
lb.addEventListener("click", () => lb.hidden = true);

/* ---------- Story / palette / RSVP ---------- */
C.story.forEach(s => $("#storyList").insertAdjacentHTML("beforeend", `<div class="st reveal"><b>${s.year}</b><p>${s.text}</p></div>`));
C.palette.forEach((c,i) => $("#palette").insertAdjacentHTML("beforeend", `<i style="background:${c};animation-delay:${i*.25}s"></i>`));
C.events.forEach(ev => $("#rEvents").insertAdjacentHTML("beforeend", `<label><input type="checkbox" value="${ev.title}" checked>${ev.icon} ${ev.title}</label>`));
C.contacts.forEach(c => $("#contacts").insertAdjacentHTML("beforeend", `<a href="tel:${c.phone}">📞 ${c.name} — ${c.phone}</a>`));
$("#rsvpForm").addEventListener("submit", e => {
  e.preventDefault();
  const evs = [...document.querySelectorAll("#rEvents input:checked")].map(i=>i.value).join(", ") || "—";
  const msg = `Hello! This is ${$("#rName").value}. I'll be attending: ${evs}. Guests: ${$("#rGuests").value}.${$("#rNote").value ? "\nWishes: "+$("#rNote").value : ""}\n${C.hashtag}`;
  window.open(`https://wa.me/${C.rsvpWhatsApp}?text=${encodeURIComponent(msg)}`, "_blank");
});

/* ---------- Music & share ---------- */
const bgm = $("#bgm"), mb = $("#musicBtn");
if(C.music){ bgm.src = C.music; mb.hidden = false; }
function startMusic(){ if(C.music) bgm.play().then(()=>mb.classList.add("playing")).catch(()=>{}); }
mb.onclick = () => { if(bgm.paused){ bgm.play(); mb.classList.add("playing"); } else { bgm.pause(); mb.classList.remove("playing"); } };
$("#shareBtn").onclick = () => { const d = {title:document.title, text:`You're invited to ${C.bride} & ${C.groom}'s wedding! 💌`, url:location.href}; navigator.share ? navigator.share(d).catch(()=>{}) : navigator.clipboard.writeText(location.href).then(()=>alert("Link copied!")); };

/* ---------- Falling petals + confetti burst ---------- */
const cv = $("#petals"), cx = cv.getContext("2d"); let W, H;
const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; resize(); addEventListener("resize", resize);
const COL = ["#f4b6c4","#fadadf","#e8a0b2","#f7e08a","#d9c6ef"];
const mk = (x,y,burst) => ({x,y,r:6+Math.random()*8,c:COL[Math.random()*COL.length|0],vx:burst?(Math.random()-.5)*14:(Math.random()-.5)*.8,vy:burst?-Math.random()*12-2:.6+Math.random()*1.2,a:Math.random()*6,va:(Math.random()-.5)*.1,life:burst?140:Infinity});
let parts = Array.from({length:22},()=>mk(Math.random()*innerWidth,Math.random()*innerHeight));
function burst(x,y,n){ for(let i=0;i<n;i++) parts.push(mk(x,y,true)); }
(function loop(){
  cx.clearRect(0,0,W,H);
  parts = parts.filter(p => p.life>0);
  parts.forEach(p => {
    p.x += p.vx + Math.sin(p.y/60); p.y += p.vy; p.a += p.va;
    if(p.life!==Infinity){ p.vy += .25; p.vx *= .98; p.life--; }
    else if(p.y > H+20){ p.y = -20; p.x = Math.random()*W; }
    cx.save(); cx.translate(p.x,p.y); cx.rotate(p.a); cx.globalAlpha = p.life===Infinity?.75:Math.min(1,p.life/40);
    cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0,0,p.r,p.r*.55,0,0,7); cx.fill(); cx.restore();
  });
  requestAnimationFrame(loop);
})();
})();
