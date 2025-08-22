// Countdown Timer
const countdown = () => {
  const targetDate = new Date("Sept 14, 2025 20:00:00").getTime();
  const timer = document.getElementById("timer");
  setInterval(() => {
    const now = new Date().getTime();
    const gap = targetDate - now;

    const d = Math.floor(gap / (1000 * 60 * 60 * 24));
    const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((gap % (1000 * 60)) / 1000);

    timer.innerHTML = `${d}d : ${h}h : ${m}m : ${s}s`;
  }, 1000);
};
countdown();


// Hero Slider
const slides = document.querySelector('.hero-slider .slides');
const images = document.querySelectorAll('.hero-slider .slides img');
const prevBtn = document.querySelector('.hero-slider .prev');
const nextBtn = document.querySelector('.hero-slider .next');
const dotsContainer = document.querySelector('.hero-slider .dots');
let index = 0;

// Create dots
images.forEach((_, i) => {
  const dot = document.createElement('span');
  if(i===0) dot.classList.add('active');
  dotsContainer.appendChild(dot);
  dot.addEventListener('click', () => { goToSlide(i); });
});
const dots = document.querySelectorAll('.hero-slider .dots span');

function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}
function goToSlide(i) {
  index = i;
  updateSlide();
}
prevBtn.addEventListener('click', () => {
  index = (index <= 0) ? images.length-1 : index-1;
  updateSlide();
});
nextBtn.addEventListener('click', () => {
  index = (index >= images.length-1) ? 0 : index+1;
  updateSlide();
});
setInterval(() => {
  index = (index >= images.length-1) ? 0 : index+1;
  updateSlide();
}, 4000); // auto-slide every 4s

// Horizontal Gallery
const gallery = document.querySelector('.gallery-track');
const gPrev = document.querySelector('.g-prev');
const gNext = document.querySelector('.g-next');

function scrollGallery(dir) {
  const scrollAmount = 200;
  gallery.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
}
gPrev.addEventListener('click', () => scrollGallery(-1));
gNext.addEventListener('click', () => scrollGallery(1));
setInterval(() => scrollGallery(1), 3000); // auto scroll every 3s

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('shrink');
  } else {
    navbar.classList.remove('shrink');
  }
});

