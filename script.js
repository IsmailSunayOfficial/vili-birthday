/* ---------------- typewriter apology ---------------- */
const fullText = "Вили, извиняваме се, че не успяхме да ти вземем подарък за рождения ден. Опитахме се да обсъдим въпроса сериозно, но така и не успяхме да се съберем всички накуп дори за едно кафе — защото е юли, а всеки нормален човек в този момент мисли само за отпуска и плажни чехли.\n\nЗатова, вместо предмет, ти подаряваме това извинително съобщение. Официално. С печат и всичко.";
const target = document.getElementById('typed-text');
let i = 0;
function typeChar(){
  if(i <= fullText.length){
    target.innerHTML = fullText.slice(0, i).replace(/\n/g,'<br><br>') + '<span class="typed-cursor"></span>';
    i++;
    setTimeout(typeChar, 16);
  } else {
    target.innerHTML = fullText.replace(/\n/g,'<br><br>');
    document.getElementById('sig-line').classList.add('show');
  }
}
const heroObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      typeChar();
      heroObserver.disconnect();
    }
  });
},{threshold:0.4});
heroObserver.observe(document.querySelector('.apology-card'));

/* ---------------- jokes ---------------- */
const jokes = [
  {
    q: "Защо не получи подарък навреме?",
    a: "Защото подаръкът беше във фаза на „идея“, а идеите, както знаем, остаряват по-бавно от сиренето, но по-бързо от търпението ни."
  },
  {
    q: "27 години — това много ли е?",
    a: `<p>Не. Това е възрастта, на която вече можеш официално да казваш „едно време" и хората да те слушат сериозно. А ние от своя страна ти дължим едно много по-сериозно пожелание. 🎉</p>
        <p style="margin-top:16px;">Вили, на 27 ти желаем преди всичко да си жива и здрава — това е началото и краят на всяко пожелание, останалото е бонус. Дано всяка твоя мечта намери начин да се сбъдне, дори тези, които още не си казала на глас. Дано имаш повече усмивки, отколкото поводи за тях, и повече спокойни дни, отколкото уморени.</p>
        <p style="margin-top:14px;">А от теб, скъпа шефке — очакваме (с цялото си нахалство) да не ни се караш много-много, да ни даваш възможно повече отпуски и болнични, и разбира се — повече пари за раздаване. Ако зависеше от нас, щяхме да си ги дадем сами, но както се сещаш, зависи от теб. 😄</p>
        <p style="margin-top:14px; font-weight:800; color:var(--gold);">Но най-важното от всичко: бъди жива и здрава, и все така усмихната и чаровна — такава, каквато те познаваме и обичаме. 🎂💛</p>
        <div class="fx-buttons">
          <button class="fx-btn fx-firework" onclick="event.stopPropagation(); bigFirework()">🎆 Фойерверки</button>
          <button class="fx-btn fx-candy" onclick="event.stopPropagation(); candyRain()">🍬 Бонбони</button>
          <button class="fx-btn fx-pasta" onclick="event.stopPropagation(); pastaSplat()">🎉 СЮРПРИЗ</button>
        </div>`
  },
  {
    q: "Има ли все пак подарък?",
    a: `<img src="assets/bali-dream.jpg" alt="Почивка в Бали" class="joke-img">
        <p>Истината е, че имахме голям план. Билети до Бали — намерени, сравнени и почти купени в три отделни сайта, докато спорихме кой курс на лева е по-изгоден.</p>
        <p style="margin-top:12px;">После дойде темата с визите. Оказа се, че за индонезийска виза трябват документи, които никой от нас не помнеше, че притежава, плюс подписи, които сякаш изискваха нотариус, астролог и малко late-night паника.</p>
        <p style="margin-top:12px;">Докато се оправяхме с визите, се сетихме, че липсват и базови неща за плажа — слънцезащитен крем с подходящ фактор, прилични плажни чехли, дори куфар, който да изтрае дългия полет. Всеки път, когато решавахме един проблем, изникваше следващ.</p>
        <p style="margin-top:12px; font-weight:800;">Разбира се, нищо от това всъщност не се случи — Бали си остава мечта за някой бъдещ отпуск. Истинският подарък те очаква в плика по-долу. 👇</p>`
  }
];
const list = document.getElementById('joke-list');
jokes.forEach((j)=>{
  const div = document.createElement('div');
  div.className = 'joke';
  div.innerHTML = `
    <div class="joke-q">
      <span>${j.q}</span>
      <span class="icon">⌄</span>
    </div>
    <div class="joke-a">${j.a}</div>
  `;
  div.addEventListener('click', ()=> div.classList.toggle('open'));
  list.appendChild(div);
});

/* ---------------- envelope ---------------- */
function openEnvelope(){
  const env = document.getElementById('envelope');
  const clue = document.getElementById('clue-card');
  env.classList.add('opened');
  setTimeout(()=>{
    clue.classList.add('show');
    burstConfetti();
  }, 350);
}

/* ---------------- background confetti ---------------- */
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let W, H;
function resize(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const colors = ['#FF6F59','#FFC857','#2EC4B6','#FDF6EC'];
let particles = [];

function spawnParticles(n, burst){
  for(let k=0;k<n;k++){
    particles.push({
      x: burst ? W/2 + (Math.random()-0.5)*200 : Math.random()*W,
      y: burst ? H*0.6 : -20 - Math.random()*H,
      r: 4 + Math.random()*5,
      c: colors[Math.floor(Math.random()*colors.length)],
      vy: 1 + Math.random()*2.5,
      vx: (Math.random()-0.5)*(burst?6:1.2),
      rot: Math.random()*360,
      vr: (Math.random()-0.5)*8,
      life: burst ? 120 : 99999
    });
  }
}
spawnParticles(50, false);

function burstConfetti(){
  spawnParticles(90, true);
}

/* ---- firework button: several rocket bursts at random spots ---- */
function spawnFirework(x, y){
  const fwColors = colors;
  const n = 60;
  for(let k=0;k<n;k++){
    const angle = (Math.PI*2) * (k/n);
    const speed = 2 + Math.random()*4;
    particles.push({
      x, y,
      r: 3 + Math.random()*3,
      c: fwColors[Math.floor(Math.random()*fwColors.length)],
      vy: Math.sin(angle)*speed,
      vx: Math.cos(angle)*speed,
      rot: Math.random()*360,
      vr: (Math.random()-0.5)*10,
      life: 70 + Math.random()*30,
      gravity: 0.05
    });
  }
}
function bigFirework(){
  let count = 0;
  const total = 4;
  const fire = ()=>{
    const x = W*0.2 + Math.random()*W*0.6;
    const y = H*0.2 + Math.random()*H*0.3;
    spawnFirework(x, y);
    count++;
    if(count < total) setTimeout(fire, 260);
  };
  fire();
}

/* ---- candy rain button ---- */
function candyRain(){
  const candyColors = colors;
  for(let k=0;k<70;k++){
    particles.push({
      x: Math.random()*W,
      y: -20 - Math.random()*200,
      r: 6 + Math.random()*5,
      c: candyColors[Math.floor(Math.random()*candyColors.length)],
      vy: 2 + Math.random()*3,
      vx: (Math.random()-0.5)*2,
      rot: Math.random()*360,
      vr: (Math.random()-0.5)*12,
      life: 220,
      gravity: 0.03
    });
  }
}

/* ---- surprise gif overlay ---- */
function pastaSplat() {
    const overlay = document.getElementById('pasta-overlay');
    overlay.classList.add('show');
}

function loop(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p=>{
    p.x += p.vx;
    p.y += p.vy;
    if(p.gravity){ p.vy += p.gravity; }
    p.rot += p.vr;
    p.life--;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI/180);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*0.6);
    ctx.restore();
  });
  particles = particles.filter(p=> p.y < H + 30 && p.life > 0);
  if(particles.length < 50){
    spawnParticles(1, false);
  }
  requestAnimationFrame(loop);
}
loop();