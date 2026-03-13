document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     CARROSSEL HERO (INALTERADO)
  ========================= */
  const heroTrack = document.querySelector(".carousel-track");

  if (heroTrack) {
    const slides = Array.from(heroTrack.children);
    if (!slides.length) return;

    slides.forEach((s) => heroTrack.appendChild(s.cloneNode(true)));

    const allSlides = Array.from(heroTrack.children);
    const total = slides.length;

    let index = 0;

    function goNext() {
      index++;
      heroTrack.scrollTo({
        left: allSlides[index].offsetLeft,
        behavior: "smooth",
      });

      if (index === total) {
        setTimeout(() => {
          heroTrack.scrollTo({ left: 0, behavior: "instant" });
          index = 0;
        }, 500);
      }
    }

    let interval = setInterval(goNext, 2000);

    heroTrack.addEventListener("pointerdown", () => clearInterval(interval));
    heroTrack.addEventListener(
      "pointerup",
      () => (interval = setInterval(goNext, 2000))
    );
    heroTrack.addEventListener("touchstart", () => clearInterval(interval));
    heroTrack.addEventListener(
      "touchend",
      () => (interval = setInterval(goNext, 2000))
    );
  }

  /* =========================
     PROVA SOCIAL (CORRIGIDO DEFINITIVO)
  ========================= */
  const carousel = document.querySelector(".proof-carousel");
  const track = document.querySelector(".proof-track");
  if (!carousel || !track) return;

  const slides = Array.from(track.children);
  if (!slides.length) return;

  const dotsContainer = carousel.querySelector(".proof-dots");
  slides.forEach((_, i) => {
    const btn = document.createElement("button");
    if (i === 0) btn.classList.add("active");
    btn.addEventListener("click", () => {
      track.scrollTo({
        left: slides[i].offsetLeft,
        behavior: "smooth",
      });
      current = i;
    });
    dotsContainer.appendChild(btn);
  });

  const dots = Array.from(dotsContainer.children);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = slides.indexOf(entry.target);
          dots.forEach((d) => d.classList.remove("active"));
          dots[index].classList.add("active");
          current = index;
        }
      });
    },
    { root: track, threshold: 0.6 }
  );

  slides.forEach((s) => observer.observe(s));

  let current = 0;
  function next() {
    current = (current + 1) % slides.length;
    track.scrollTo({
      left: slides[current].offsetLeft,
      behavior: "smooth",
    });
  }

  let interval = setInterval(next, 2800);

  track.addEventListener("pointerdown", () => clearInterval(interval));
  track.addEventListener(
    "pointerup",
    () => (interval = setInterval(next, 2800))
  );
  track.addEventListener("touchstart", () => clearInterval(interval));
  track.addEventListener(
    "touchend",
    () => (interval = setInterval(next, 2800))
  );
});
