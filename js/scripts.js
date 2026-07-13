const animatedSections = document.querySelectorAll(".section-fade");
const staggeredItems = document.querySelectorAll(".feature-card, .spec");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const specBike = document.querySelector(".spec-bike");
const specDot = document.querySelector(".spec-dot");
const specArrows = document.querySelectorAll(".spec-arrow");
const bikeHotspots = document.querySelectorAll(".bike-hotspot");
const hasSeenIntro = sessionStorage.getItem("venzoIntroSeen") === "true";

if (hasSeenIntro) {
  document.body.classList.add("animations-disabled");
  animatedSections.forEach((section) => section.classList.add("is-visible"));
} else {
  sessionStorage.setItem("venzoIntroSeen", "true");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  animatedSections.forEach((section) => revealObserver.observe(section));
}

staggeredItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
});

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks?.classList.toggle("is-open", !isOpen);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  });
});

const specVariants = [
  { color: "#C9050C", image: "assets/img/venzo-rojo.png", alt: "Bicicleta Venzo Amphion roja" },
  { color: "#F32F8E", image: "assets/img/venzo-rosa.png", alt: "Bicicleta Venzo Amphion rosa" },
  { color: "#CAF604", image: "assets/img/venzo-verde.png", alt: "Bicicleta Venzo Amphion verde" },
  { color: "#7C7B7D", image: "assets/img/venzo-gris.png", alt: "Bicicleta Venzo Amphion gris" },
];

let specVariantIndex = 0;

function updateSpecVariant(index) {
  const variant = specVariants[index];
  if (!variant || !specBike || !specDot) return;
  specBike.src = variant.image;
  specBike.alt = variant.alt;
  specDot.style.backgroundColor = variant.color;
}

specArrows.forEach((arrow, arrowIndex) => {
  arrow.addEventListener("click", () => {
    const direction = arrowIndex === 0 ? -1 : 1;
    specVariantIndex = (specVariantIndex + direction + specVariants.length) % specVariants.length;
    updateSpecVariant(specVariantIndex);
  });
});

bikeHotspots.forEach((hotspot) => {
  hotspot.addEventListener("click", () => {
    const isOpen = hotspot.classList.toggle("is-active");
    hotspot.setAttribute("aria-expanded", String(isOpen));
  });
  hotspot.setAttribute("aria-expanded", "false");
});
