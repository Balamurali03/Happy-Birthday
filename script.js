// Morning site interactions
const enterBtn = document.getElementById('enterMorning');
const bgm = document.getElementById('bgm');
enterBtn.addEventListener('click', async () => {
  try{ await bgm.play(); }catch(e){}
  enterBtn.textContent = 'Enjoy ✨';
});

// Sparkle canvas
const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
let W,H,parts=[];
function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight }
window.addEventListener('resize', resize); resize();
for(let i=0;i<80;i++){ parts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-0.5)*0.3,vy:Math.random()*0.8+0.2,r:Math.random()*2+0.5,life:Math.random()*200+80})}
function tick(){
  ctx.clearRect(0,0,W,H);
  for(const p of parts){
    p.y+=p.vy; p.x+=p.vx; p.life--;
    if(p.y>H||p.life<0){ p.x=Math.random()*W; p.y=-10; p.life=Math.random()*200+80 }
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle='rgba(255,255,255,.8)'; ctx.fill();
  }
  requestAnimationFrame(tick);
}
tick();

// Reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('show');
      if(e.target.id==='collageSlide'){ document.querySelectorAll('.collage img').forEach((im,i)=> setTimeout(()=>im.classList.add('show'), i*90)); }
    }
  });
},{threshold:.18});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Gift open + confetti
const gift = document.getElementById('gift3d');
const msg = document.getElementById('giftMsg');
gift.addEventListener('click', ()=>{
  gift.classList.add('open'); msg.classList.remove('hidden'); burst(200);
  bgm.volume=.6; setTimeout(()=>bgm.volume=1,1500);
});

function burst(n=180){
  const c=document.getElementById('confettiContainer');
  for(let i=0;i<n;i++){
    const d=document.createElement('div');
    d.className='confetti'; d.style.left=(Math.random()*100)+'vw';
    d.style.background=`hsl(${Math.floor(Math.random()*360)},90%,60%)`;
    d.style.animationDuration=(2+Math.random()*3)+'s';
    c.appendChild(d); setTimeout(()=>d.remove(),5000);
  }
}
// Album Popup Heart Gallery
const albumIcon = document.getElementById('albumIcon');
const heartPopup = document.getElementById('heartPopup');
const closeHeartPopup = document.getElementById('closeHeartPopup');

albumIcon.addEventListener('click', () => {
  heartPopup.classList.remove('hidden');
});

closeHeartPopup.addEventListener('click', () => {
  heartPopup.classList.add('hidden');
});

heartPopup.addEventListener('click', (e) => {
  if (e.target === heartPopup) {
    heartPopup.classList.add('hidden');
  }
});
// Lightbox for heart gallery images
const heartPopup1 = document.getElementById('heartPopup');

let lightboxOverlay = null;

// Create lightbox overlay with image element
function createLightbox() {
  lightboxOverlay = document.createElement('div');
  lightboxOverlay.id = 'lightboxOverlay';
  lightboxOverlay.style =
    'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.85);display:flex;justify-content:center;align-items:center;opacity:0;visibility:hidden;transition:opacity 0.3s;';
  lightboxOverlay.innerHTML =
    '<img id="lightboxImage" src="" style="max-width:90vw;max-height:90vh;border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.5);cursor:pointer;" alt="Full Image" />';
  document.body.appendChild(lightboxOverlay);

  // Close lightbox on clicking background or image
  lightboxOverlay.addEventListener('click', () => hideLightbox());
  const lightboxImage = document.getElementById('lightboxImage');
  lightboxImage.addEventListener('click', (e) => e.stopPropagation());
}

// Show lightbox with clicked image src
function showLightbox(src, alt = '') {
  if (!lightboxOverlay) createLightbox();
  const lightboxImage = document.getElementById('lightboxImage');
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightboxOverlay.style.visibility = 'visible';
  lightboxOverlay.style.opacity = '1';
}

// Hide lightbox
function hideLightbox() {
  if (!lightboxOverlay) return;
  lightboxOverlay.style.opacity = '0';
  setTimeout(() => {
    if (lightboxOverlay) lightboxOverlay.style.visibility = 'hidden';
  }, 300);
}

// Attach click event to heart gallery images
document.querySelectorAll('.heart-container img').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', () => {
    showLightbox(img.src, img.alt || 'Full size image');
  });
});

const bgmToggle = document.getElementById('bgmToggle');

enterBtn.addEventListener('click', async () => {
  try { await bgm.play(); } catch(e){}
  enterBtn.textContent = 'Enjoy ✨';
  bgmToggle.style.display = ''; // Show pause/play button
  bgmToggle.textContent = '⏸ Pause Music';
});

// Toggle play/pause on music
bgmToggle.addEventListener('click', () => {
  if (bgm.paused) {
    bgm.play();
    bgmToggle.textContent = '⏸ Pause Music';
  } else {
    bgm.pause();
    bgmToggle.textContent = '▶️ Play Music';
  }
});

// Optional: when music ends, set button to Play
bgm.addEventListener('ended', () => {
  bgmToggle.textContent = '▶️ Play Music';
});
