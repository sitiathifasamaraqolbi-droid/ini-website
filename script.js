
const bgm = document.getElementById('bgm');
const popSnd = document.getElementById('popSnd');
const btnMusic = document.getElementById('btnMusic');
const btnLamp = document.getElementById('btnLamp');
const btnStars = document.getElementById('btnStars');
const btnGift = document.getElementById('btnGift');
const btnPhoto = document.getElementById('btnPhoto');
const btnMore = document.getElementById('btnMore');
const btnSecret = document.getElementById('btnSecret');
const manualPlay = document.getElementById('manualPlay');

const lamp = document.getElementById('lamp');
const lampGlow = document.getElementById('lampGlow');
const gift = document.getElementById('gift');
const confettiLayer = document.getElementById('confettiLayer');
const photo = document.getElementById('photo');
const typeText = document.getElementById('typeText');
const cursor = document.getElementById('cursor');
const particlesRoot = document.getElementById('particles');

let musicOn = false;
let lampOn = true;
let giftOpen = false;
let photoVisible = true;


document.body.addEventListener('click', function oncePlay(){ 
  bgm.play().catch(()=>{}); 
  document.body.removeEventListener('click', oncePlay);
}, { once: true });


btnMusic.addEventListener('click', () => {
  if (bgm.paused) { bgm.play(); btnMusic.style.transform='scale(1.05)'; } 
  else { bgm.pause(); btnMusic.style.transform=''; }
});


function setLamp(on){
  lampOn = on;
  lamp.style.filter = lampOn ? "brightness(1.45) drop-shadow(0 18px 40px rgba(178,109,255,0.12))" : "brightness(.55) grayscale(.1)";
  lampGlow.style.opacity = lampOn ? '0.9' : '0';
}
lamp.addEventListener('click', ()=> setLamp(!lampOn));
btnLamp.addEventListener('click', ()=> setLamp(!lampOn));

lampGlow.style.background = 'radial-gradient(circle at 30% 30%, rgba(255,240,230,0.95), rgba(178,109,255,0.12), transparent)';
setLamp(true);

const wCanvas = document.getElementById('windowStars');
const wCtx = wCanvas.getContext('2d');
function fitCanvas(canvas){
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}
function initWindowStars(){
  fitCanvas(wCanvas);
  const stars = [];
  for(let i=0;i<90;i++){
    stars.push({ x: Math.random()*wCanvas.width, y: Math.random()*wCanvas.height, r: Math.random()*1.8, vy: 0.1 + Math.random()*0.6, tw: Math.random()*2*Math.PI });
  }
  function anim(){
    wCtx.clearRect(0,0,wCanvas.width,wCanvas.height);
    stars.forEach(s=>{
      s.y += s.vy;
      s.tw += 0.03;
      if (s.y > wCanvas.height) s.y = 0;
      const a = 0.6 + Math.sin(s.tw)*0.4;
      wCtx.fillStyle = `rgba(255,255,255,${a})`;
      wCtx.fillRect(s.x, s.y, s.r, s.r);
    });
    requestAnimationFrame(anim);
  }
  anim();
}
window.addEventListener('resize', ()=> fitCanvas(wCanvas));
initWindowStars();

const skyCanvas = document.getElementById('skyCanvas');
const sCtx = skyCanvas.getContext('2d');
function fitSky(){ const r = skyCanvas.getBoundingClientRect(); skyCanvas.width = r.width; skyCanvas.height = r.height; }
function initSky(){
  fitSky();
  const tiny = [];
  for(let i=0;i<150;i++) tiny.push({x:Math.random()*skyCanvas.width, y:Math.random()*skyCanvas.height, r:Math.random()*1.6, tw:Math.random()*6});
  function loop(){
    sCtx.clearRect(0,0,skyCanvas.width,skyCanvas.height);
    tiny.forEach(t=>{
      t.tw += 0.02;
      const a = 0.3 + Math.abs(Math.sin(t.tw))*0.9;
      sCtx.fillStyle = `rgba(255,255,255,${a})`;
      sCtx.fillRect(t.x, t.y, t.r, t.r);
    });
    requestAnimationFrame(loop);
  }
  loop();
}
fitSky(); initSky();


function shootingStarEffect(){
  const startX = Math.random()*skyCanvas.width*0.6 + 30;
  const startY = Math.random()*60 + 10;
  let len = 120 + Math.random()*140;
  let step = 0;
  const life = 22;
  const interval = setInterval(()=>{
    sCtx.beginPath();
    sCtx.lineWidth = 2.2;
    sCtx.strokeStyle = `rgba(255,255,255,${1 - step/life})`;
    sCtx.moveTo(startX + step*8, startY + step*3);
    sCtx.lineTo(startX + step*8 - len*0.6, startY + step*3 - len*0.25);
    sCtx.stroke();
    step++;
    if (step>life) clearInterval(interval);
  },30);
}
btnStars.addEventListener('click', ()=> { for(let i=0;i<5;i++) setTimeout(shootingStarEffect, i*200); });

setInterval(()=> { if (Math.random() < 0.25) shootingStarEffect(); }, 3000);


function spawnFloating(type='heart'){
  const el = document.createElement('div');
  el.className = 'floatItem';
  el.style.position = 'fixed';
  const size = 18 + Math.random()*26;
  el.style.fontSize = size + 'px';
  el.style.left = Math.random()*90 + 'vw';
  el.style.top = (10 + Math.random()*60) + 'vh';
  el.style.pointerEvents = 'none';
  el.style.zIndex = 2;
  if (type === 'heart') el.textContent = '💖';
  else if (type === 'star') el.textContent = '✨';
  else el.textContent = '🦋';
  particlesRoot.appendChild(el);

  const dur = 6000 + Math.random()*8000;
  el.animate([
    { transform: `translateY(0) scale(0.9)`, opacity:1 },
    { transform: `translateY(-${80 + Math.random()*140}px) rotate(${Math.random()*360}deg) scale(1)`, opacity:0 }
  ], { duration: dur, easing:'linear' });

  setTimeout(()=> el.remove(), dur + 40);
}

setInterval(()=> { spawnFloating(['heart','star','butterfly'][Math.floor(Math.random()*3)]); }, 800);

function makeConfettiPiece(parent){
  const d = document.createElement('div');
  d.style.position = 'absolute';
  d.style.left = (40 + Math.random()*20) + '%';
  d.style.top = '0px';
  const s = 6 + Math.random()*10;
  d.style.width = s + 'px';
  d.style.height = s + 'px';
  d.style.background = ['#ff9ee6','#ffd6f0','#fff1ff','#ffa8db'][Math.floor(Math.random()*4)];
  d.style.borderRadius = '2px';
  d.style.opacity = '1';
  confettiLayer.appendChild(d);
  let top = 0;
  const int = setInterval(()=>{
    top += 8 + Math.random()*6;
    d.style.top = top + 'px';
    d.style.left = (parseFloat(d.style.left) + (Math.random()*8 - 4)) + '%';
    d.style.transform = `rotate(${Math.random()*360}deg)`;
    if (top > 280){ clearInterval(int); d.remove(); }
  }, 30);
}

function openGift(){
  if (giftOpen) return;
  giftOpen = true;
  gift.classList.add('open');
  if (popSnd) popSnd.play().catch(()=>{});
  for(let i=0;i<45;i++) setTimeout(()=> makeConfettiPiece(confettiLayer), i*25);

  Swal.fire({
    title: '🎁 Surprise!',
    html: `<div style="text-align:center;color:#fff">
             <p>CIEE UDAHHH LEGALL, BISA KALI yaa pinjem KTP nya buat aktifin voice di roblox~ WKWKWKWKK</p>
           </div>`,
    background: '#2a0040',
    color: '#fff',
    confirmButtonColor: '#b26dff'
  }).then(()=> {

    document.querySelector('.message-section').scrollIntoView({behavior:'smooth'});
  });
}

gift.addEventListener('click', openGift);
btnGift.addEventListener('click', openGift);

btnPhoto.addEventListener('click', ()=> {
  photoVisible = !photoVisible;
  photo.style.display = photoVisible ? 'block' : 'none';
});

btnMore.addEventListener('click', ()=> {
  for(let i=0;i<12;i++) setTimeout(()=> spawnFloating(['star','heart'][Math.floor(Math.random()*2)]), i*120);
  for(let i=0;i<3;i++) setTimeout(()=> shootingStarEffect(), i*250);
});

btnSecret.addEventListener('click', ()=> {
  Swal.fire({
    title: '<strong>💜 Pesan Rahasia</strong>',
    html:
      `<div style="text-align:left;color:#fff;line-height:1.5">
         <p>terima kasih udah jadi sahabat yang selalu ada. Semoga semua mimpi kamu jadi nyata.</p>
         <p style="margin-top:8px;font-weight:600"> Proud of youu 💖</p>
       </div>`,
    background: '#22002f',
    color: '#fff',
    showCloseButton: true,
    confirmButtonText: 'Makasih 💜',
    confirmButtonColor: '#b26dff',
    width: 360
  });
});

const fullText = "gaa kerasa yaa kamu udah 17 tahun, SELAMAT YAAA!! 🎉💜 Semoga hari hari kamu selalu cerah, sehat, terus jadi versi terbaim kamu, tetap jadi seren yang aku kenall, aku di sini selalu dkung kamu.";
let idx = 0;
let typingTimer = null;
function startTyping(){
  if (typingTimer) return;
  typingTimer = setInterval(()=> {
    if (idx < fullText.length){ typeText.textContent += fullText[idx++]; }
    else clearInterval(typingTimer);
  }, 45);
}

const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) startTyping();
  });
},{ threshold: 0.5 });
const target = document.querySelector('.message-section');
if(target) obs.observe(target);

const revealEls = document.querySelectorAll('.window-wrap, .lamp-section, .gift-section, .message-section, .end-section');
const revealObs = new IntersectionObserver((es)=>{
  es.forEach(e=>{
    if (e.isIntersecting) e.target.style.transform = 'translateY(0)', e.target.style.opacity = 1;
    else { }
  });
},{ threshold:0.25 });
revealEls.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(32px)';
  el.style.transition = 'all 900ms cubic-bezier(.2,.9,.2,1)';
  revealObs.observe(el);
});


setInterval(()=> spawnFloating(['heart','star','butterfly'][Math.floor(Math.random()*3)]), 900);


function fitAll(){
  const r = document.querySelector('.window-frame').getBoundingClientRect();
  const wc = document.getElementById('windowStars');
  wc.width = r.width; wc.height = r.height;
  fitSky();
}
window.addEventListener('load', fitAll);
window.addEventListener('resize', fitAll);

