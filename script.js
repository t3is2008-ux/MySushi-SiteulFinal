const track = document.getElementById("sliderTrack");
const dotsContainer = document.getElementById("sliderDots");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");

const slides = Array.from(track.children);
let activeIndex = 0;
let autoplayId;

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
  dot.addEventListener("click", () => {
    goToSlide(index);
    restartAutoplay();
  });
  dotsContainer.appendChild(dot);
});

const dots = Array.from(dotsContainer.children);

function updateDots() {
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === activeIndex);
  });
}

function goToSlide(index) {
  activeIndex = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${activeIndex * 100}%)`;
  updateDots();
}

function nextSlide() {
  goToSlide(activeIndex + 1);
}

function startAutoplay() {
  clearInterval(autoplayId);
  autoplayId = setInterval(nextSlide, 4200);
}

function restartAutoplay() {
  startAutoplay();
}

prevBtn.addEventListener("click", () => {
  goToSlide(activeIndex - 1);
  restartAutoplay();
});

nextBtn.addEventListener("click", () => {
  nextSlide();
  restartAutoplay();
});

const slider = document.querySelector(".slider");
slider.addEventListener("mouseenter", () => clearInterval(autoplayId));
slider.addEventListener("mouseleave", startAutoplay);

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealElements.forEach((item) => revealObserver.observe(item));

goToSlide(0);
startAutoplay();
