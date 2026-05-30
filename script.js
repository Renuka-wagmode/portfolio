/**
 * Renuka Waghmode Portfolio — Main JavaScript
 * Handles: typing animation, scroll effects, nav, form validation, AOS init
 */

(function () {
  "use strict";

  /* ============================================================
     CONFIG — Update Formspree ID when ready
     ============================================================ */
  const CONFIG = {
    // Replace with your Formspree form ID: https://formspree.io
    formspreeEndpoint: "", // e.g. "https://formspree.io/f/xxxxxxx"
    typedStrings: [
      "Python Developer",
      "Django Enthusiast",
      "Backend Engineer",
      "Full Stack Developer",
      "REST API Builder",
    ],
  };

  /* ============================================================
     DOM Ready
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    initTyped();
    initAOS();
    initNavbar();
    initSmoothScroll();
    initActiveNav();
    initContactForm();
    initFooterYear();
  });

  /* ============================================================
     Typed.js — Hero typing animation
     ============================================================ */
  function initTyped() {
    const el = document.getElementById("typedText");
    if (!el || typeof Typed === "undefined") return;

    new Typed("#typedText", {
      strings: CONFIG.typedStrings,
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 1800,
      loop: true,
      showCursor: false,
    });
  }

  /* ============================================================
     AOS — Scroll reveal animations
     ============================================================ */
  function initAOS() {
    if (typeof AOS === "undefined") return;

    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }

  /* ============================================================
     Navbar — Glass effect on scroll + mobile close on link click
     ============================================================ */
  function initNavbar() {
    const nav = document.getElementById("mainNav");
    const collapse = document.getElementById("navMenu");
    if (!nav) return;

    const onScroll = () => {
      nav.classList.toggle("scrolled", window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Close mobile menu when a nav link is clicked
    if (collapse) {
      collapse.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          const toggler = document.querySelector(".navbar-toggler");
          if (collapse.classList.contains("show") && toggler) {
            toggler.click();
          }
        });
      });
    }
  }

  /* ============================================================
     Smooth scroll for anchor links
     ============================================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ============================================================
     Active nav link highlighting based on scroll position
     ============================================================ */
  function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("#navMenu .nav-link");

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ============================================================
     Contact form — Validation + Formspree / mailto fallback
     ============================================================ */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const fields = ["name", "email", "subject", "message"];

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      let isValid = true;
      fields.forEach((id) => {
        const input = document.getElementById(id);
        if (!validateField(input)) isValid = false;
      });

      if (!isValid) return;

      const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim(),
      };

      await handleSubmit(form, formData);
    });

    // Live validation on blur
    fields.forEach((id) => {
      const input = document.getElementById(id);
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) validateField(input);
      });
    });
  }

  function validateField(input) {
    if (!input) return false;

    let valid = true;
    const value = input.value.trim();

    if (input.hasAttribute("required") && !value) {
      valid = false;
    }

    if (input.type === "email" && value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      valid = emailPattern.test(value);
    }

    input.classList.toggle("is-invalid", !valid);
    return valid;
  }

  async function handleSubmit(form, data) {
    const submitBtn = document.getElementById("submitBtn");
    const btnText = submitBtn.querySelector(".btn-text");
    const btnLoading = submitBtn.querySelector(".btn-loading");
    const alert = document.getElementById("formAlert");

    setLoading(true);

    try {
      if (CONFIG.formspreeEndpoint) {
        const response = await fetch(CONFIG.formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            subject: data.subject,
            message: data.message,
          }),
        });

        if (!response.ok) throw new Error("Form submission failed");
        showAlert(alert, "success", "Thank you! Your message has been sent successfully.");
        form.reset();
      } else {
        // Fallback: open default mail client (works without backend)
        const mailBody = encodeURIComponent(
          `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`
        );
        const mailSubject = encodeURIComponent(data.subject);
        window.location.href = `mailto:renukawaghmode83@gmail.com?subject=${mailSubject}&body=${mailBody}`;
        showAlert(
          alert,
          "success",
          "Your email client should open shortly. To enable direct form submission, add your Formspree endpoint in script.js."
        );
        form.reset();
      }
    } catch (err) {
      showAlert(alert, "danger", "Something went wrong. Please email me directly at renukawaghmode83@gmail.com.");
      console.error(err);
    } finally {
      setLoading(false);
    }

    function setLoading(loading) {
      submitBtn.disabled = loading;
      btnText.classList.toggle("d-none", loading);
      btnLoading.classList.toggle("d-none", !loading);
    }
  }

  function showAlert(el, type, message) {
    if (!el) return;
    el.className = `alert alert-${type}`;
    el.textContent = message;
    el.classList.remove("d-none");

    setTimeout(() => el.classList.add("d-none"), 8000);
  }

  /* ============================================================
     Footer year
     ============================================================ */
  function initFooterYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }
})();
