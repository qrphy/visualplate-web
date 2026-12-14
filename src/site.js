const downloadCard = document.querySelector(".qr-card");
const footer = document.querySelector(".footer");
const pageShell = document.querySelector(".page-shell");
const hero = document.querySelector(".hero");
const closing = document.querySelector(".closing");
const header = document.querySelector(".header");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let pending = false;

const updateScroll = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 32);
  if (header && pageShell) {
    const root = document.documentElement;
    const overFooter =
      pageShell.getBoundingClientRect().bottom < header.getBoundingClientRect().bottom;
    const atEnd = window.scrollY > 32 &&
      window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    header.classList.toggle("over-footer", overFooter);
    // Pulling past the end of the page shows this colour below the footer.
    root.classList.toggle("at-footer", overFooter || atEnd);
    root.classList.toggle("on-white",
      !(hero?.getBoundingClientRect().bottom > 0 || closing?.getBoundingClientRect().top <= 0));
  }
  if (downloadCard && pageShell) {
    // The closing section shows its own QR code, so the card leaves before it arrives.
    // A sticky footer intersects the viewport even while the page covers it.
    const revealed = closing
      ? closing.getBoundingClientRect().top < window.innerHeight - 24
      : pageShell.getBoundingClientRect().bottom < window.innerHeight;
    downloadCard.classList.toggle("at-footer", revealed);
    downloadCard.inert = revealed;
  }
  pending = false;
};
const scheduleScroll = () => {
  if (!pending) {
    pending = true;
    window.requestAnimationFrame(updateScroll);
  }
};
const updateFooter = () => {
  if (footer) {
    // Reveal tall footers below the header, then let the rest scroll into view.
    footer.style.setProperty(
      "--footer-reveal-bottom",
      `${Math.min(0, window.innerHeight - 112 - footer.offsetHeight)}px`,
    );
    footer.classList.toggle("footer-reveal", !reducedMotion.matches);
  }
  scheduleScroll();
};
window.addEventListener("scroll", scheduleScroll, { passive: true });
window.addEventListener("resize", updateFooter);
window.addEventListener("pageshow", updateFooter);
reducedMotion.addEventListener("change", updateFooter);
if (footer) {
  if ("ResizeObserver" in window)
    new ResizeObserver(updateFooter).observe(footer);
  footer.addEventListener("focusin", (event) => {
    // Keyboard users can reveal links still covered by the foreground page.
    if (!pageShell) return;
    const link = event.target.getBoundingClientRect();
    const shellBottom = pageShell.getBoundingClientRect().bottom;
    if (link.top < 112 || link.bottom > window.innerHeight || shellBottom > link.top) {
      const linkBottom = link.bottom - footer.getBoundingClientRect().top;
      window.scrollTo({
        top: window.scrollY + shellBottom - 112 +
          Math.max(0, linkBottom - (window.innerHeight - 112 - 16)),
        behavior: "instant",
      });
    }
  });
}
updateFooter();
updateScroll();

// Phones cannot scan the QR code on their own screen, so download links open the App Store there.
// The width matches the one below which the styles hide that code.
const storeLink = document.querySelector(".qr-link");
if (storeLink && window.matchMedia("(max-width: 1000px) and (pointer: coarse)").matches) {
  for (const link of document.querySelectorAll('a[href$="#download"]')) link.href = storeLink.href;
}

const mobileMenu = document.querySelector(".mobile-menu");
const closeMenu = () => {
  if (mobileMenu) mobileMenu.open = false;
};
mobileMenu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("click", (event) => {
  if (!header?.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu?.open) {
    closeMenu();
    mobileMenu.querySelector("summary").focus();
  }
});
window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

// The hero scene waits for its pictures, rests while it is out of view, and can be paused.
const scene = document.querySelector(".scene");
if (scene) {
  const toggle = scene.querySelector(".scene-toggle");
  scene.classList.add("is-waiting");
  const start = () => scene.classList.remove("is-waiting");
  const rows = new Image();
  rows.src = "/hero/rows.webp";
  Promise.all([rows, ...scene.querySelectorAll("img")].map((image) =>
    image.decode().catch(() => {}))).then(start);
  window.setTimeout(start, 5000);
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const paused = scene.classList.toggle("is-paused");
    toggle.setAttribute("aria-label", paused ? "Play animation" : "Pause animation");
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([entry]) =>
      scene.classList.toggle("is-away", !entry.isIntersecting)).observe(scene);
}
