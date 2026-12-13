const downloadCard = document.querySelector(".qr-card");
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
  if (downloadCard && pageShell) {
    // A sticky footer intersects the viewport even while the page covers it.
    const revealed =
      pageShell.getBoundingClientRect().bottom < window.innerHeight;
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

// Cards and pagination share one selection across desktop and mobile.
const featureTour = document.querySelector(".feature-tour");
if (featureTour) {
  const screens = featureTour.querySelector(".tour-screens");
  const caption = featureTour.querySelector("#tour-caption");
  const features = [...featureTour.querySelectorAll(".tour-feature")];
  const dots = [...featureTour.querySelectorAll(".tour-dot")];
  const pagination = featureTour.querySelector(".tour-pagination");
  if (screens && caption && features.length && dots.length === features.length) {
    const mobileTour = window.matchMedia("(max-width: 900px)");
    const slides = features.map((feature, index) => {
      const image = index === 0 ? screens.querySelector("img") : document.createElement("img");
      image.src = feature.dataset.screen;
      image.alt = feature.dataset.alt;
      image.width = 1206;
      image.height = 2622;
      image.draggable = false;
      // Load adjacent screens before a swipe reveals them.
      image.loading = "eager";
      if (index > 0) screens.append(image);
      return image;
    });
    let activeIndex = 0;
    let scrollTimer;
    const selectFeature = (index, scroll = true) => {
      activeIndex = index;
      features.forEach((item, itemIndex) => {
        const selected = itemIndex === index;
        item.classList.toggle("is-active", selected);
        item.querySelector(".tour-select").setAttribute("aria-pressed", String(selected));
        dots[itemIndex].setAttribute("aria-pressed", String(selected));
        slides[itemIndex].setAttribute("aria-hidden", String(!selected));
      });
      const feature = features[index];
      caption.textContent = feature.querySelector(".tour-select span").textContent;
      if (scroll) screens.scrollTo({
        left: index * screens.clientWidth,
        behavior: mobileTour.matches && !reducedMotion.matches ? "smooth" : "instant",
      });
    };
    const syncSelection = () => {
      if (!screens.clientWidth) return;
      const index = Math.max(0, Math.min(slides.length - 1,
        Math.round(screens.scrollLeft / screens.clientWidth)));
      if (index !== activeIndex) selectFeature(index, false);
    };
    screens.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(syncSelection, 120);
    }, { passive: true });
    screens.addEventListener("scrollend", syncSelection);
    // Keep the selected screen aligned after rotation or a desktop/mobile resize.
    new ResizeObserver(() => screens.scrollTo({
      left: activeIndex * screens.clientWidth, behavior: "instant",
    })).observe(screens);
    features.forEach((feature, index) => {
      feature.querySelector(".tour-select").addEventListener("click", () => selectFeature(index));
      dots[index].addEventListener("click", () => selectFeature(index));
    });
    pagination.addEventListener("keydown", (event) => {
      const index = dots.indexOf(event.target);
      if (index < 0) return;
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % dots.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + dots.length) % dots.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = dots.length - 1;
      else return;
      event.preventDefault();
      selectFeature(next);
      dots[next].focus();
    });
    featureTour.classList.add("tour-enhanced");
    selectFeature(0, false);
  }
}

// Keep full-size links and all examples available when JavaScript is disabled.
const storyExamples = document.querySelector(".story-examples");
if (storyExamples) {
  const cards = [...storyExamples.querySelectorAll(".story-card")];
  const controls = document.createElement("div");
  controls.className = "story-choices";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Choose a story template");
  const buttons = cards.map((card, index) => {
    card.id = `story-example-${card.dataset.story}`;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = card.querySelector("span").textContent;
    button.setAttribute("aria-controls", card.id);
    button.addEventListener("click", () => selectStory(index));
    controls.append(button);
    return button;
  });
  function selectStory(index) {
    cards.forEach((card, position) => {
      const active = position === index;
      card.classList.toggle("is-selected", active);
      card.inert = !active;
      card.setAttribute("aria-hidden", String(!active));
      buttons[position].setAttribute("aria-pressed", String(active));
    });
  }
  controls.addEventListener("keydown", (event) => {
    const index = buttons.indexOf(event.target);
    if (index < 0) return;
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else return;
    event.preventDefault();
    selectStory(next);
    buttons[next].focus();
  });
  storyExamples.querySelector(".story-cards").after(controls);
  storyExamples.classList.add("story-enhanced");
  selectStory(0);
}
