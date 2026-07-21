/* Mariani Migration — static clone interactions */

document.addEventListener("DOMContentLoaded", () => {
  initMarquee();
  initHero();
  initMobileNav();
  initLangSwitcher();
  initFaq();
  initContactForm();
});

function initMarquee() {
  const track = document.querySelector(".marquee");
  if (!track) return;
  // duplicate content for seamless loop
  track.innerHTML += track.innerHTML;
}

function initHero() {
  const slides = [...document.querySelectorAll(".hero-slide")];
  const copies = [...document.querySelectorAll(".hero-copy")];
  const dotsWrap = document.querySelector(".hero-dots");
  const prev = document.querySelector(".hero-prev");
  const next = document.querySelector(".hero-next");
  if (!slides.length) return;

  let index = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => go(i));
    dotsWrap?.appendChild(dot);
  });

  const dots = [...(dotsWrap?.querySelectorAll("button") || [])];

  function go(i) {
    slides[index].classList.remove("active");
    copies[index]?.classList.remove("active");
    dots[index]?.classList.remove("active");
    index = (i + slides.length) % slides.length;
    slides[index].classList.add("active");
    copies[index]?.classList.add("active");
    dots[index]?.classList.add("active");
    restart();
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 6000);
  }

  prev?.addEventListener("click", () => go(index - 1));
  next?.addEventListener("click", () => go(index + 1));
  restart();
}

function initMobileNav() {
  const toggle = document.querySelector(".menu-toggle");
  const backdrop = document.querySelector(".nav-backdrop");
  const dropdownParents = document.querySelectorAll(".nav > li");

  function close() {
    document.body.classList.remove("nav-open");
  }

  toggle?.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
  });

  backdrop?.addEventListener("click", close);

  dropdownParents.forEach((li) => {
    const link = li.querySelector(":scope > a");
    const dropdown = li.querySelector(".dropdown");
    if (!dropdown || !link) return;

    link.addEventListener("click", (e) => {
      if (window.matchMedia("(max-width: 860px)").matches) {
        e.preventDefault();
        li.classList.toggle("open");
      }
    });
  });
}

function initLangSwitcher() {
  const switcher = document.querySelector(".lang-switcher");
  const btn = switcher?.querySelector(".lang-btn");
  const menu = switcher?.querySelector(".lang-menu");
  const flagImg = switcher?.querySelector(".lang-flag");
  if (!switcher || !btn || !menu || !flagImg) return;

  function close() {
    switcher.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    menu.hidden = true;
  }

  function open() {
    switcher.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    menu.hidden = false;
  }

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (switcher.classList.contains("is-open")) close();
    else open();
  });

  menu.querySelectorAll(".lang-option").forEach((option) => {
    option.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const page = option.getAttribute("data-page");
      if (page) {
        const current = window.location.pathname.split("/").pop() || "index.html";
        if (page !== current) {
          window.location.href = page;
          return;
        }
      }

      const flag = option.getAttribute("data-flag");
      if (flag) flagImg.src = flag;

      menu.querySelectorAll(".lang-option").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      option.classList.add("is-active");
      option.setAttribute("aria-selected", "true");
      close();
    });
  });

  document.addEventListener("click", (e) => {
    if (!switcher.contains(e.target)) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function initFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    btn?.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((el) => {
        el.classList.remove("open");
      });
      if (!wasOpen) item.classList.add("open");
    });
  });
}

function initContactForm() {
  const form = document.querySelector(".contact-form form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) {
      note.textContent =
        "Thanks! This is a local practice site — the form does not send data to the live website.";
      note.style.color = "#5a6b4a";
    }
    form.reset();
  });
}
