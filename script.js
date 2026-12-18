// เปลี่ยนปีตรงนี้ได้ หากต้องการใช้เว็บไซต์ในปีอื่น
const targetYear = 2027;
const targetDate = new Date(targetYear, 0, 1, 0, 0, 0);

function updateCountdown() {
  const now = new Date();
  let diff = targetDate - now;
  if (diff < 0) {
    document.getElementById('countdownNote').textContent = `สวัสดีปีใหม่ ${targetYear} ขอให้เป็นปีที่ยอดเยี่ยม!`;
    ['days','hours','minutes','seconds'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = String(days).padStart(2,'0');
  document.getElementById('hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2,'0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// เมนูสำหรับหน้าจอมือถือ
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('navMenu').classList.toggle('open');
});
document.querySelectorAll('#navMenu a').forEach(link => link.addEventListener('click', () => {
  document.getElementById('navMenu').classList.remove('open');
}));

// เช็กลิสต์เป้าหมายปีใหม่
const goalChecks = [...document.querySelectorAll('.goal-check')];
function updateGoals() {
  const done = goalChecks.filter(item => item.checked).length;
  document.getElementById('progressBar').style.width = `${done / goalChecks.length * 100}%`;
  document.getElementById('progressText').textContent = `ทำสำเร็จแล้ว ${done} จาก ${goalChecks.length} เป้าหมาย`;
}
goalChecks.forEach(item => item.addEventListener('change', updateGoals));

// เอฟเฟกต์ดอกไม้ไฟบน Canvas
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function burst(x, y) {
  const colors = ['#f4d58d','#e7b75e','#ffffff','#8ed4d1','#f3a77b'];
  for (let i = 0; i < 65; i++) {
    const angle = Math.PI * 2 * Math.random();
    const speed = 1.2 + Math.random() * 4.2;
    particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
      life:55+Math.random()*25,max:80,size:1+Math.random()*2.2,
      color:colors[Math.floor(Math.random()*colors.length)]});
  }
}
function animate() {
  ctx.clearRect(0,0,innerWidth,innerHeight);
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .99; p.life--;
    ctx.globalAlpha = Math.max(0,p.life/p.max);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();
document.getElementById('celebrateBtn').addEventListener('click', () => {
  burst(innerWidth*.3, innerHeight*.38);
  burst(innerWidth*.7, innerHeight*.32);
  burst(innerWidth*.5, innerHeight*.2);
});
setTimeout(() => burst(innerWidth*.78, innerHeight*.22), 900);
setTimeout(() => burst(innerWidth*.2, innerHeight*.28), 1800);
