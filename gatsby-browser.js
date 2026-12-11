import "./src/styles/global.css";
import heroBgImage from "./content/images/kepemimpinan.png";

const updateNavbarOnScroll = () => {
  if (typeof window === "undefined") return;

  const currentScroll =
    window.scrollY ||
    window.pageYOffset ||
    document.documentElement.scrollTop ||
    0;

  const isScrolled = currentScroll > 30;
  document.documentElement.classList.toggle("nav-scrolled", isScrolled);
  document.body.classList.toggle("nav-scrolled", isScrolled);
};

const runHeroAnimations = () => {
  if (typeof window === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const heroRoot =
    document.querySelector(
      'section[id*="hero"], section[class*="Hero"], div[class*="HeroSection"], div[class*="hero-section"]'
    ) || document.querySelector('[class*="Hero"], [class*="hero"]');

  if (!heroRoot) return;

  const targets = Array.from(
    heroRoot.querySelectorAll("h1, h2, h3, p")
  ).filter((el) => el.textContent && el.textContent.trim().length > 0);

  targets.forEach((el, index) => {
    if (typeof el.animate === "function") {
      el.animate(
        [
          { opacity: 0, transform: "translateY(22px)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        {
          duration: 800,
          delay: index * 140,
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

  const forceTop = () => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    updateNavbarOnScroll();
  };

  forceTop();
  window.addEventListener("load", () => {
    forceTop();
    runHeroAnimations();
  }, { once: true });
  window.addEventListener("scroll", updateNavbarOnScroll, {
    passive: true,
    capture: true,
  });
  document.addEventListener("scroll", updateNavbarOnScroll, {
    passive: true,
    capture: true,
  });
  window.addEventListener("resize", updateNavbarOnScroll, { passive: true });
  requestAnimationFrame(() => requestAnimationFrame(forceTop));
};

export const onInitialClientRender = () => {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  updateNavbarOnScroll();
  setTimeout(runHeroAnimations, 60);
};

export const onRouteUpdate = () => {
  if (typeof window === "undefined") return;
  updateNavbarOnScroll();
  setTimeout(runHeroAnimations, 60);
};