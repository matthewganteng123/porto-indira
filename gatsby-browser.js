import "./src/styles/global.css";
import heroBgImage from "./content/images/kepemimpinan.png";

let heroAnimated = false;
let rafId = null;

const getScrollY = () => {
  if (typeof window === "undefined") return 0;
  return Math.max(
    window.scrollY || 0,
    window.pageYOffset || 0,
    document.documentElement ? document.documentElement.scrollTop || 0 : 0,
    document.body ? document.body.scrollTop || 0 : 0
  );
};

const applyNavbarState = () => {
  rafId = null;
  if (typeof window === "undefined") return;

  const scrolled = getScrollY() > 36;
  document.documentElement.classList.toggle("nav-scrolled", scrolled);
  if (document.body) {
    document.body.classList.toggle("nav-scrolled", scrolled);
  }
};

const updateNavbarState = () => {
  if (typeof window === "undefined") return;
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(applyNavbarState);
};

const runHeroAnimations = () => {
  if (typeof window === "undefined" || heroAnimated) return;
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const heroRoot =
    document.querySelector(
      'section[id*="hero"], section[class*="Hero"], div[class*="HeroSection"], div[class*="hero-section"]'
    ) || document.querySelector('[class*="Hero"], [class*="hero"]');

  if (!heroRoot) return;

  const targets = Array.from(heroRoot.querySelectorAll("h1, h2, h3, p")).filter(
    (el) => el.textContent && el.textContent.trim().length > 0
  );

  if (!targets.length) return;
  heroAnimated = true;

  targets.forEach((el, index) => {
    if (typeof el.animate === "function") {
      el.animate(
        [
          { opacity: 0, transform: "translateY(14px)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        {
          duration: 600,
          delay: index * 100,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        }
      );
    }
  });
};

export const onClientEntry = () => {
  if (typeof window === "undefined") return;

  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  document.documentElement.style.setProperty(
    "--hero-bg-url",
    `url("${heroBgImage}")`
  );

  const resetTop = () => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    applyNavbarState();
  };

  resetTop();

  window.addEventListener(
    "load",
    () => {
      resetTop();
      runHeroAnimations();
    },
    { once: true }
  );

  window.addEventListener("scroll", updateNavbarState, { passive: true });
  document.addEventListener("scroll", updateNavbarState, {
    passive: true,
    capture: true,
  });
  window.addEventListener("resize", updateNavbarState, { passive: true });
};

export const onInitialClientRender = () => {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  applyNavbarState();
  requestAnimationFrame(runHeroAnimations);
};

export const onRouteUpdate = () => {
  if (typeof window === "undefined") return;
  applyNavbarState();
  requestAnimationFrame(runHeroAnimations);
};