const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const easeInOut = (value) => value * value * (3 - 2 * value);

document.querySelectorAll(".poster-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", () => {
    window.location.hash = "#top";
  });
});

const hero = document.querySelector(".hero");
const heroTitle = document.querySelector(".hero-name");
const aboutSection = document.querySelector(".about-section");
const aboutTitle = document.querySelector(".about-title");
const projectCards = [...document.querySelectorAll(".hero-projects .hproj")];
const aboutItems = [...document.querySelectorAll(".about-scatter .ab")];

if (
  hero &&
  heroTitle &&
  aboutSection &&
  aboutTitle &&
  projectCards.length &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const originalTitle = heroTitle.textContent;
  const nextTitle = "ÜBER MICH";
  const horizontalDirections = [-1, 0.45, -0.35, 0.65, -0.5, 0.3, -0.7, 0.5, -0.25];
  let titleHasChanged = false;
  let frameRequested = false;

  document.documentElement.classList.add("scroll-transition-ready");
  hero.classList.add("is-scroll-animated");

  const updateTransition = () => {
    const heroRect = hero.getBoundingClientRect();
    const progress = clamp(-heroRect.top / (heroRect.height * 0.9));
    const easedProgress = easeInOut(progress);
    const titleSwitchPoint = 0.58;
    const titleDistance = Math.abs(progress - titleSwitchPoint);
    const titleOpacity = clamp(titleDistance / 0.11);

    projectCards.forEach((card, index) => {
      const depth = 0.68 + (index % 4) * 0.075;
      const verticalShift = -heroRect.height * easedProgress * depth;
      const horizontalShift =
        heroRect.width *
        easedProgress *
        (horizontalDirections[index] ?? 0.25) *
        0.075;

      card.style.setProperty("--scroll-x", `${horizontalShift.toFixed(2)}px`);
      card.style.setProperty("--scroll-y", `${verticalShift.toFixed(2)}px`);
    });

    const shouldShowNextTitle = progress >= titleSwitchPoint;
    if (shouldShowNextTitle !== titleHasChanged) {
      heroTitle.textContent = shouldShowNextTitle ? nextTitle : originalTitle;
      titleHasChanged = shouldShowNextTitle;
    }

    heroTitle.style.setProperty("--title-opacity", titleOpacity.toFixed(3));
    heroTitle.style.setProperty(
      "--title-shift",
      `${Math.min(Math.max(-heroRect.top, 0), heroRect.height * 0.76).toFixed(2)}px`
    );

    const aboutRect = aboutSection.getBoundingClientRect();
    const aboutReveal = clamp(
      (window.innerHeight - aboutRect.top) / (window.innerHeight * 0.82)
    );
    const easedAboutReveal = easeInOut(aboutReveal);
    aboutTitle.style.setProperty("--about-reveal", aboutReveal.toFixed(3));
    aboutTitle.style.setProperty(
      "--about-shift",
      `${((1 - easedAboutReveal) * 32).toFixed(2)}px`
    );

    aboutItems.forEach((item, index) => {
      const delay = (index % 5) * 0.045;
      const itemProgress = easeInOut(clamp((aboutReveal - delay) / (1 - delay)));
      const flyDistance = window.innerHeight * (0.58 + (index % 3) * 0.08);
      item.style.setProperty(
        "--about-fly-y",
        `${((1 - itemProgress) * flyDistance).toFixed(2)}px`
      );
      item.style.setProperty("--about-item-opacity", itemProgress.toFixed(3));
    });
    frameRequested = false;
  };

  const requestTransitionUpdate = () => {
    if (frameRequested) return;
    frameRequested = true;
    requestAnimationFrame(updateTransition);
  };

  updateTransition();
  window.addEventListener("scroll", requestTransitionUpdate, { passive: true });
  window.addEventListener("resize", requestTransitionUpdate);
}
