const hero = document.querySelector(".hero");
const projects = document.querySelector("#projects");

function updateHeroFade() {
  if (!hero || !projects) return;

  const projectTop = projects.getBoundingClientRect().top + window.scrollY;
  const fadeStart = 40;
  const fadeEnd = Math.max(fadeStart + 1, projectTop - 120);
  const progress = Math.min(Math.max((window.scrollY - fadeStart) / (fadeEnd - fadeStart), 0), 1);
  const opacity = 1 - progress * 0.72;
  const shift = `${progress * -22}px`;

  hero.style.setProperty("--hero-opacity", opacity.toFixed(2));
  hero.style.setProperty("--hero-shift", shift);
}

updateHeroFade();
window.addEventListener("scroll", updateHeroFade, { passive: true });
window.addEventListener("resize", updateHeroFade);
