const TOTAL = 10;
let current = 1;

const progressFill = document.getElementById('progressFill');
const currentSlideEl = document.getElementById('currentSlide');
const totalSlidesEl = document.getElementById('totalSlides');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotNav = document.getElementById('dotNav');

totalSlidesEl.textContent = TOTAL;

// Build dots
for (let i = 1; i <= TOTAL; i++) {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 1 ? ' active' : '');
  dot.addEventListener('click', () => goTo(i));
  dotNav.appendChild(dot);
}

function updateUI() {
  currentSlideEl.textContent = current;
  progressFill.style.width = `${(current / TOTAL) * 100}%`;
  prevBtn.disabled = current === 1;
  nextBtn.disabled = current === TOTAL;

  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i + 1 === current);
  });
}

function goTo(n) {
  if (n < 1 || n > TOTAL || n === current) return;
  const oldSlide = document.getElementById(`slide-${current}`);
  oldSlide.classList.remove('active');

  current = n;
  const newSlide = document.getElementById(`slide-${current}`);
  newSlide.classList.add('active');

  updateUI();
}

function changeSlide(dir) {
  goTo(current + dir);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
    e.preventDefault(); changeSlide(1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault(); changeSlide(-1);
  } else if (e.key === 'Home') {
    goTo(1);
  } else if (e.key === 'End') {
    goTo(TOTAL);
  }
});

// Touch/swipe
let touchStartX = 0;
document.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; });
document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) changeSlide(dx < 0 ? 1 : -1);
});

updateUI();
