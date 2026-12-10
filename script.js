function openMenu() {
  document.body.classList.add("menu--open");

  const menuButton = document.querySelector(".navbar .btn__menu");

  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "true");
  }
}

function closeMenu() {
  document.body.classList.remove("menu--open");

  const menuButton = document.querySelector(".navbar .btn__menu");

  if (menuButton) {
    menuButton.setAttribute("aria-expanded", "false");
  }
}

(() => {
  const root = document.querySelector(".bath-slideshow");

  if (!root) return;

  const slides = [...root.querySelectorAll(".bath-slide")];
  const dots = root.querySelector(".bath-dots");
  const toggle = root.querySelector(".bath-toggle");

  let current = 0,
    timer,
    hovering = false,
    focused = false;

  let playing = !window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const buttons = slides.map((_, i) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "bath-dot";
    button.setAttribute("aria-label", `Show photo ${i + 1}`);

    button.addEventListener("click", () => {
      show(i);
      schedule();
    });

    dots.append(button);

    return button;
  });

  function show(i) {
    current = (i + slides.length) % slides.length;

    slides.forEach((slide, n) => {
      slide.classList.toggle("is-active", n === current);
      slide.setAttribute("aria-hidden", String(n !== current));
      buttons[n].setAttribute("aria-current", String(n === current));
    });
  }

  function schedule() {
    clearInterval(timer);

    toggle.textContent = playing ? "Pause" : "Play";

    toggle.setAttribute(
      "aria-label",
      playing ? "Pause slideshow" : "Play slideshow"
    );

    if (playing && !hovering && !focused && !document.hidden) {
      timer = setInterval(() => show(current + 1), 4000);
    }
  }

  root.querySelector(".bath-prev").addEventListener("click", () => {
    show(current - 1);
    schedule();
  });

  root.querySelector(".bath-next").addEventListener("click", () => {
    show(current + 1);
    schedule();
  });

  toggle.addEventListener("click", () => {
    playing = !playing;
    schedule();
  });

  root.addEventListener("mouseenter", () => {
    hovering = true;
    schedule();
  });

  root.addEventListener("mouseleave", () => {
    hovering = false;
    schedule();
  });

  root.addEventListener("focusin", () => {
    focused = true;
    schedule();
  });

  root.addEventListener("focusout", (e) => {
    if (!root.contains(e.relatedTarget)) {
      focused = false;
      schedule();
    }
  });

  document.addEventListener("visibilitychange", schedule);

  show(0);
  schedule();
})();