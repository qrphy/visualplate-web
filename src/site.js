const footer = document.querySelector(".footer");
const pageShell = document.querySelector(".page-shell");
const header = document.querySelector(".header");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let pending = false;

const updateScroll = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 32);
  if (header && pageShell)
    header.classList.toggle("over-footer",
      pageShell.getBoundingClientRect().bottom < header.getBoundingClientRect().bottom);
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

// The sample menu in the opening: touching a dish moves the scan frame and changes the phone.
const menuPaper = document.querySelector(".menu-paper");
const demoScreens = document.querySelector(".demo-screens");
if (menuPaper && demoScreens) {
  const frame = menuPaper.querySelector(".scan-frame");
  const status = document.querySelector("#demo-status");
  const choices = [...menuPaper.querySelectorAll("button[data-dish]")];
  const first = demoScreens.querySelector("img");
  const screens = choices.map((choice) => {
    const initial = choice.getAttribute("aria-pressed") === "true";
    const image = initial ? first : new Image(first.width, first.height);
    if (!initial) {
      image.src = `/screens/dishes/${choice.dataset.dish}.webp`;
      image.alt = `Visual Plate showing a photo and description of ${choice.textContent.trim()}`;
      demoScreens.append(image);
    }
    return image;
  });
  const show = (index) => {
    choices.forEach((choice, position) => {
      const current = position === index;
      choice.setAttribute("aria-pressed", String(current));
      screens[position].classList.toggle("is-current", current);
      screens[position].setAttribute("aria-hidden", String(!current));
    });
    for (const name of ["--row-top", "--row-height"])
      frame.style.setProperty(name, choices[index].style.getPropertyValue(name));
  };
  const start = choices.findIndex((choice) => choice.getAttribute("aria-pressed") === "true");
  show(start);
  let touched = false;
  choices.forEach((choice, index) =>
    choice.addEventListener("click", () => {
      touched = true;
      show(index);
      status.textContent = `The phone now shows ${choice.textContent.trim()}.`;
    }),
  );
  document.querySelector(".hero-stage").classList.add("demo-ready");
  // Once, on arrival, the frame reads the menu from top to bottom and stops at the first choice.
  if (!reducedMotion.matches && window.scrollY < 100)
    Promise.all(screens.map((image) => image.decode()))
      .then(async () => {
        for (let index = 0; index <= start; index += 1) {
          if (touched) return;
          show(index);
          await new Promise((resolve) => setTimeout(resolve, 520));
        }
      })
      .catch(() => {});
}
