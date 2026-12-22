const cover = document.querySelector('#cover');
const letter = document.querySelector('#letter');
const openCard = document.querySelector('#open');
const closeCard = document.querySelector('#close');
const music = document.querySelector('#music');
const statusText = document.querySelector('#music-status');
const piano = document.querySelector('#piano');
const hearts = document.querySelector('#hearts');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let startOnOpen = true;
let changing = false;
let statusTimer;

function updateMusicButton() {
  const playing = !piano.paused;
  const label = playing ? 'Tắt nhạc nền' : 'Bật nhạc nền';
  music.classList.toggle('playing', playing);
  music.title = label;
  music.setAttribute('aria-label', label);
}

async function playMusic() {
  statusText.textContent = '';
  try {
    await piano.play();
  } catch (error) {
    if (error.name === 'AbortError') return;
    updateMusicButton();
    statusText.textContent = 'Chưa phát được nhạc. Chạm để thử lại.';
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { statusText.textContent = ''; }, 4000);
  }
}

piano.volume = 0.55;
piano.addEventListener('play', updateMusicButton);
piano.addEventListener('pause', updateMusicButton);
music.addEventListener('click', () => {
  startOnOpen = false;
  if (piano.paused) playMusic();
  else piano.pause();
});

function heart(size, color) {
  const element = document.createElement('span');
  element.className = 'heart';
  element.style.setProperty('--size', size + 'px');
  element.style.setProperty('--hue', color);
  return element;
}

function floatHearts() {
  hearts.replaceChildren();
  if (reducedMotion.matches) return;
  const colors = ['#ce4857', '#dc8180', '#d3a14c', '#de7779'];
  const positions = [11, 78, 26, 91, 17, 70, 6, 84, 24, 94, 14, 76, 28, 88, 8, 68];
  const narrow = window.innerWidth <= 700;
  const count = narrow ? 10 : positions.length;
  for (let i = 0; i < count; i++) {
    const item = heart((narrow ? 8 : 10) + (i * 7 % 11), colors[i % colors.length]);
    const duration = 13 + (i * 3 % 8);
    const x = narrow ? (i % 2 ? 89 + i % 5 : 4 + i % 5) : positions[i];
    item.style.setProperty('--x', x + '%');
    item.style.setProperty('--alpha', .28 + (i % 4) * .07);
    item.style.setProperty('--duration', duration + 's');
    item.style.setProperty('--delay', -duration * (i + .55) / count + 's');
    hearts.append(item);
  }
}

function celebrate() {
  const rect = openCard.querySelector('img').getBoundingClientRect();
  for (let i = 0; i < 20; i++) {
    const item = heart(10 + Math.random() * 12, i % 3 ? '#bc384b' : '#d59b37');
    item.classList.add('burst');
    item.style.left = rect.left + rect.width * .49 + 'px';
    item.style.top = rect.top + rect.height * .58 + 'px';
    item.setAttribute('aria-hidden', 'true');
    document.body.append(item);
    const angle = (i / 20) * Math.PI * 2;
    const radius = (.26 + Math.random() * .24) * rect.width;
    const x = Math.sin(angle) * radius;
    const y = Math.cos(angle) * radius - 75;
    const burst = item.animate([
      { transform: 'scale(.2)', opacity: 0 },
      { opacity: .8, offset: .2 },
      { transform: `translate(${x}px,${y}px) rotate(${x / 2}deg)`, opacity: 0 }
    ], { duration: 800 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.3,1)' });
    burst.onfinish = () => item.remove();
  }
}

async function showLetter(open) {
  if (changing || open === cover.hidden) return;
  changing = true;
  // Lệnh phát nhạc nằm ngay trong lần chạm đầu để hoạt động trên điện thoại.
  if (open && startOnOpen) {
    startOnOpen = false;
    playMusic();
  }
  if (!reducedMotion.matches && Element.prototype.animate) {
    if (open) celebrate();
    const outgoing = open ? cover : letter;
    await outgoing.animate([
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: open ? 'scale(1.07)' : 'scale(.97)' }
    ], { duration: open ? 470 : 250, easing: 'ease-in' }).finished;
  }
  cover.classList.toggle('returning', !open);
  cover.hidden = open;
  letter.hidden = !open;
  window.scrollTo(0, 0);
  const target = open ? document.querySelector('#greeting') : openCard;
  target.focus({ preventScroll: true });
  changing = false;
}

openCard.addEventListener('click', () => showLetter(true));
closeCard.addEventListener('click', () => showLetter(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !letter.hidden) showLetter(false);
});

letter.hidden = true;
music.hidden = openCard.hidden = closeCard.hidden = false;
floatHearts();
reducedMotion.addEventListener('change', floatHearts);
window.matchMedia('(max-width: 700px)').addEventListener('change', floatHearts);
