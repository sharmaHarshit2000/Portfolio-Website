(function () {
  "use strict";

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const themeBtn = document.getElementById("theme-toggle");

  /* ---------- Theme ---------- */
  function currentTheme() {
    const set = root.getAttribute("data-theme");
    if (set) return set;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function paintThemeIcon() {
    const icon = themeBtn.querySelector("i");
    const dark = currentTheme() === "dark";
    icon.className = dark ? "bx bx-sun" : "bx bx-moon";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }

  themeBtn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage blocked: theme still applies for this visit */
    }
    paintThemeIcon();
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paintThemeIcon);
  paintThemeIcon();

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.querySelector("i").className = open ? "bx bx-x" : "bx bx-menu";
  }

  menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("open") && !e.target.closest(".nav")) setMenu(false);
  });

  /* ---------- Header shadow + active link ---------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const links = Array.from(navLinks.querySelectorAll("a"));

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 8);
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = "";
    sections.forEach((s) => {
      if (s.offsetTop <= y) current = s.id;
    });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Project filters ---------- */
  const chips = document.querySelectorAll(".filters .chip");
  const projects = document.querySelectorAll(".projects-grid .project");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      projects.forEach((p) => {
        const cats = (p.dataset.category || "").split(" ");
        p.hidden = !(f === "all" || cats.includes(f));
      });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(
    ".section-head, .about-body, .timeline-item, .skill-card, .project, .cert, .contact-intro, .form-card"
  );
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ---------- Contact form (Netlify Forms) ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const EMAIL = "harshitsharma9989@gmail.com";

  function setStatus(kind, html) {
    status.className = "form-status " + kind;
    status.innerHTML = html;
  }

  function validate() {
    let ok = true;
    ["name", "email", "message"].forEach((id) => {
      const el = form.elements[id];
      const valid = el.checkValidity() && el.value.trim() !== "";
      el.setAttribute("aria-invalid", String(!valid));
      if (!valid && ok) {
        el.focus();
        ok = false;
      }
    });
    return ok;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitBtn.disabled) return; // stop double submits
    if (!validate()) {
      setStatus("error", "Please fill in your name, a valid email and a message.");
      return;
    }

    submitBtn.disabled = true;
    setStatus("", "Sending…");

    try {
      const body = new URLSearchParams(new FormData(form)).toString();
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      form.reset();
      form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
      setStatus("ok", "Thanks! Your message has been sent. I'll reply soon.");
    } catch (err) {
      setStatus(
        "error",
        'Sorry, the message could not be sent. Please email me at <a href="mailto:' +
          EMAIL +
          '">' +
          EMAIL +
          "</a>."
      );
    } finally {
      submitBtn.disabled = false;
    }
  });

  /* ---------- Footer year ---------- */
  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
