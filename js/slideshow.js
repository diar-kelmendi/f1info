// Photo slideshow used on every driver and team profile page.
const slides = document.querySelectorAll('.slideshow-slide');
const dots = document.querySelectorAll('.slideshow-dot');
let current = 0;
let timer;

function goSlide(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = n;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(() => goSlide((current + 1) % slides.length), 10000);
}

// Called by the arrows and dots; restarts the 10s auto-advance.
function manualSlide(n) {
  goSlide(n);
  resetTimer();
}

resetTimer();
