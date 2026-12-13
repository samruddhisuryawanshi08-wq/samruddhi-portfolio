/**
 * Samruddhi Suryawanshi — Portfolio Interactive Script
 * Handles navigation drawer, role typing animation, scroll reveal, active section tracking, and contact form.
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     1. Navigation Drawer
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const navDrawer = document.getElementById("nav-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerLinks = Array.from(document.querySelectorAll(".drawer-link"));

  function setDrawerState(isOpen) {
    if (!menuToggle || !navDrawer || !drawerBackdrop) return;

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    navDrawer.setAttribute("aria-hidden", String(!isOpen));
    drawerBackdrop.setAttribute("aria-hidden", String(!isOpen));

    navDrawer.classList.toggle("is-open", isOpen);
    drawerBackdrop.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("drawer-open", isOpen);

    if (isOpen) {
      drawerClose?.focus();
    } else {
      menuToggle.focus();
    }
  }

  menuToggle?.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setDrawerState(!isExpanded);
  });

  drawerClose?.addEventListener("click", () => setDrawerState(false));
  drawerBackdrop?.addEventListener("click", () => setDrawerState(false));

  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setDrawerState(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navDrawer?.classList.contains("is-open")) {
      setDrawerState(false);
    }
  });

  /* --------------------------------------------------------------------------
     2. Active Nav Highlight on Scroll
     -------------------------------------------------------------------------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function updateActiveNav(id) {
    drawerLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.slice(1);
      link.classList.toggle("active", targetId === id);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* --------------------------------------------------------------------------
     3. Typing Role Animation
     -------------------------------------------------------------------------- */
  const typedRoleEl = document.getElementById("typed-role");
  const typedArticleEl = document.getElementById("typed-article");

  const roles = [
    { article: "a", text: "Computer Engineering Student" },
    { article: "a", text: "Web Developer" },
    { article: "an", text: "AI & ML Enthusiast" },
  ];

  if (typedRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].text.length;
    let isDeleting = false;

    const TYPE_SPEED = 65;
    const DELETE_SPEED = 38;
    const HOLD_DELAY = 2000;
    const NEXT_DELAY = 350;

    function tickTyping() {
      const current = roles[roleIndex];

      if (!isDeleting) {
        if (typedArticleEl && typedArticleEl.textContent !== current.article) {
          typedArticleEl.textContent = current.article;
        }
        charIndex += 1;
        typedRoleEl.textContent = current.text.slice(0, charIndex);

        if (charIndex >= current.text.length) {
          isDeleting = true;
          setTimeout(tickTyping, HOLD_DELAY);
          return;
        }
        setTimeout(tickTyping, TYPE_SPEED);
      } else {
        charIndex -= 1;
        typedRoleEl.textContent = current.text.slice(0, charIndex);

        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          if (typedArticleEl) {
            typedArticleEl.textContent = roles[roleIndex].article;
          }
          setTimeout(tickTyping, NEXT_DELAY);
          return;
        }
        setTimeout(tickTyping, DELETE_SPEED);
      }
    }

    setTimeout(() => {
      isDeleting = true;
      tickTyping();
    }, HOLD_DELAY);
  }

  /* --------------------------------------------------------------------------
     4. Scroll Reveal Animation
     -------------------------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.08,
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* --------------------------------------------------------------------------
     5. Contact Form Submission (Static-Friendly Mailto + Inline Feedback)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  function setFormStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.remove("is-error", "is-success");
    if (type) {
      formStatus.classList.add(type);
    }
  }

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = contactForm.querySelector("#name");
    const emailInput = contactForm.querySelector("#email");
    const messageInput = contactForm.querySelector("#message");

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const message = messageInput?.value.trim() || "";

    if (!name || !email || !message) {
      setFormStatus("Please fill in your name, email, and message.", "is-error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFormStatus("Please enter a valid email address.", "is-error");
      emailInput?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    setFormStatus(
      "Thanks for reaching out! Opening your email client to send the message.",
      "is-success"
    );

    window.location.href = `mailto:samruddhisuryawanshi08@gmail.com?subject=${subject}&body=${body}`;
    contactForm.reset();
  });

  /* --------------------------------------------------------------------------
     6. Dynamic Copyright Year
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
