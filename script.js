/* ============================================================
   dizzyfishinpond — script.js

   You usually do NOT need to edit this file.
   To change the website content:
   1. Edit text and links in index.html.
   2. Add your own images to the images/ folder.
   3. Copy the marked HTML blocks to add games or drawings.

   This file uses plain JavaScript with no frameworks.
   ============================================================ */

(() => {
  "use strict";

  // Start after the HTML has loaded.
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    setupMobileMenu();
    setupHeaderAndActiveNav();
    setupMissingImagePlaceholders();
    setupLightbox();
  }

  /* ==========================================================
     MOBILE MENU
     Opens and closes the small-screen navigation.
     ========================================================== */
  function setupMobileMenu() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("nav-links");
    const menuLabel = toggle ? toggle.querySelector(".nav-toggle-text") : null;

    if (!toggle || !menu) return;

    function setMenu(open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));

      if (menuLabel) {
        menuLabel.textContent = open ? "Close" : "Menu";
      }
    }

    toggle.addEventListener("click", () => {
      setMenu(!menu.classList.contains("is-open"));
    });

    // Close the menu after choosing a section.
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMenu(false);
      }
    });

    // Close when clicking outside the header.
    document.addEventListener("pointerdown", (event) => {
      if (menu.classList.contains("is-open") && !event.target.closest(".site-header")) {
        setMenu(false);
      }
    });

    // Close with Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ==========================================================
     HEADER SHADOW + ACTIVE SECTION IN NAVIGATION
     ========================================================== */
  function setupHeaderAndActiveNav() {
    const header = document.querySelector(".site-header");

    if (header) {
      const updateHeader = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };

      updateHeader();
      window.addEventListener("scroll", updateHeader, { passive: true });
    }

    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const linkById = new Map();

    navLinks.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      if (id) linkById.set(id, link);
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            navLinks.forEach((link) => link.classList.remove("is-active"));

            const activeLink = linkById.get(entry.target.id);
            if (activeLink) activeLink.classList.add("is-active");
          });
        },
        {
          // Highlights a section when it is near the middle of the screen.
          rootMargin: "-45% 0px -50% 0px",
          threshold: 0
        }
      );

      document.querySelectorAll("main section[id]").forEach((section) => {
        observer.observe(section);
      });
    }
  }

  /* ==========================================================
     MISSING-IMAGE PLACEHOLDERS

     The HTML points to files such as images/game1.png before the
     user adds them. If a file is missing, this creates a labeled
     pond-style SVG placeholder so the layout still looks good.

     Once the real file exists in images/, the real image is used.
     ========================================================== */
  function setupMissingImagePlaceholders() {
    const localImages = document.querySelectorAll("img[data-local-image]");

    localImages.forEach((img) => {
      const replaceWithPlaceholder = () => {
        if (img.dataset.placeholderReady === "true") return;

        const originalSrc = img.getAttribute("src") || "image.png";
        const filename = originalSrc.split("/").pop() || "image.png";
        const kind = img.dataset.kind || "Image";

        img.dataset.originalAlt = img.alt || "";
        img.src = makePlaceholderImage(filename, kind);
        img.dataset.placeholderReady = "true";

        const imageFrame = img.closest(".card-image, .drawing-trigger");
        if (imageFrame) imageFrame.classList.add("is-missing-image");
      };

      img.addEventListener("error", replaceWithPlaceholder);

      // This catches images that already failed before JavaScript ran.
      if (img.complete && img.naturalWidth === 0) {
        replaceWithPlaceholder();
      }
    });
  }

  function makePlaceholderImage(filename, kind) {
    const safeFilename = escapeXml(filename);
    const safeKind = escapeXml(kind);

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="900" height="650" viewBox="0 0 900 650" role="img" aria-label="Placeholder for ${safeFilename}">
        <defs>
          <linearGradient id="waterGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#d9f4ef"/>
            <stop offset="1" stop-color="#a9d9e4"/>
          </linearGradient>
          <pattern id="dotPattern" width="34" height="34" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="3" fill="#7fc8a9" opacity="0.35"/>
          </pattern>
        </defs>

        <rect width="900" height="650" fill="url(#waterGradient)"/>
        <rect width="900" height="650" fill="url(#dotPattern)"/>

        <path d="M0 500 C150 455 260 545 420 500 C590 452 720 540 900 485 L900 650 L0 650 Z" fill="#7fc8a9" opacity="0.55"/>

        <g transform="translate(330 145)">
          <path d="M62 72 C40 55 27 38 18 18 C45 23 65 37 78 57 Z" fill="#ffd166" stroke="#143a46" stroke-width="6" stroke-linejoin="round"/>
          <ellipse cx="115" cy="75" rx="72" ry="50" fill="#35aebb" stroke="#143a46" stroke-width="6"/>
          <circle cx="154" cy="62" r="17" fill="#fffaf0" stroke="#143a46" stroke-width="5"/>
          <path d="M148 56 L160 68 M160 56 L148 68" stroke="#143a46" stroke-width="5" stroke-linecap="round"/>
          <path d="M172 88 Q180 96 190 87" fill="none" stroke="#143a46" stroke-width="5" stroke-linecap="round"/>
        </g>

        <text x="450" y="378" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="#143a46">${safeKind} placeholder</text>
        <text x="450" y="424" text-anchor="middle" font-family="Arial, sans-serif" font-size="25" font-weight="700" fill="#12718a">${safeFilename}</text>
        <text x="450" y="468" text-anchor="middle" font-family="Arial, sans-serif" font-size="21" fill="#315b66">Add this file to the images folder, then refresh.</text>
      </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function escapeXml(value) {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;"
    };

    return String(value).replace(/[&<>"']/g, (character) => replacements[character]);
  }

  /* ==========================================================
     DRAWING LIGHTBOX

     Click a drawing to open it larger.
     Supports:
     - Close button
     - Click dark background to close
     - Escape key
     - Previous/next buttons
     - Arrow keys
     - Touch swipe
     - Basic keyboard focus trapping
     ========================================================== */
  function setupLightbox() {
    const triggers = Array.from(document.querySelectorAll(".drawing-trigger"));
    const lightbox = document.getElementById("lightbox");

    if (!triggers.length || !lightbox) return;

    const lightboxImage = document.getElementById("lightbox-image");
    const titleElement = document.getElementById("lightbox-title");
    const yearElement = document.getElementById("lightbox-year");
    const countElement = document.getElementById("lightbox-count");
    const previousButton = document.getElementById("lightbox-prev");
    const nextButton = document.getElementById("lightbox-next");
    const closeButton = lightbox.querySelector(".lightbox-close");

    let currentIndex = 0;
    let lastFocusedElement = null;
    let swipeStartX = null;
    let swipeWasHandled = false;

    function getImageSource(trigger) {
      const thumbnail = trigger.querySelector("img");

      if (!thumbnail) return "";

      // If the original file was missing, show the same generated placeholder.
      if (thumbnail.dataset.placeholderReady === "true") {
        return thumbnail.currentSrc || thumbnail.src;
      }

      return (
        trigger.dataset.full ||
        thumbnail.getAttribute("src") ||
        thumbnail.currentSrc ||
        thumbnail.src ||
        ""
      );
    }

    function renderDrawing(index) {
      currentIndex = (index + triggers.length) % triggers.length;

      const trigger = triggers[currentIndex];
      const thumbnail = trigger.querySelector("img");
      const title = trigger.dataset.title || "Drawing";
      const year = trigger.dataset.year || "";

      lightboxImage.src = getImageSource(trigger);
      lightboxImage.alt = thumbnail
        ? thumbnail.alt
        : `Enlarged drawing: ${title}`;

      titleElement.textContent = title;
      yearElement.textContent = year ? `${year} · use ← → to browse` : "Use ← → to browse";
      countElement.textContent = `${currentIndex + 1} / ${triggers.length}`;
    }

    function openLightbox(index) {
      lastFocusedElement = document.activeElement;
      renderDrawing(index);

      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");

      // Move focus to the close button for keyboard and screen-reader users.
      window.requestAnimationFrame(() => {
        if (closeButton) closeButton.focus();
      });
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      lightboxImage.src = "";

      if (lastFocusedElement && document.contains(lastFocusedElement)) {
        lastFocusedElement.focus();
      }
    }

    triggers.forEach((trigger, index) => {
      trigger.addEventListener("click", () => openLightbox(index));
    });

    if (previousButton) {
      previousButton.addEventListener("click", () => renderDrawing(currentIndex - 1));
    }

    if (nextButton) {
      nextButton.addEventListener("click", () => renderDrawing(currentIndex + 1));
    }

    lightbox.addEventListener("click", (event) => {
      // A swipe may end in a click; do not close immediately after swiping.
      if (swipeWasHandled) {
        swipeWasHandled = false;
        return;
      }

      if (event.target.closest("[data-lightbox-close]")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;

      if (event.key === "Escape") {
        closeLightbox();
        return;
      }

      if (event.key === "ArrowLeft") {
        renderDrawing(currentIndex - 1);
        return;
      }

      if (event.key === "ArrowRight") {
        renderDrawing(currentIndex + 1);
        return;
      }

      // Keep Tab focus inside the lightbox while it is open.
      if (event.key === "Tab") {
        const focusableElements = Array.from(
          lightbox.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((element) => element.offsetParent !== null);

        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    });

    // Basic touch swipe support for phones.
    lightbox.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      swipeStartX = event.clientX;
    });

    lightbox.addEventListener("pointerup", (event) => {
      if (swipeStartX === null) return;

      const distanceX = event.clientX - swipeStartX;

      if (Math.abs(distanceX) > 55) {
        renderDrawing(currentIndex + (distanceX < 0 ? 1 : -1));
        swipeWasHandled = true;
      }

      swipeStartX = null;
    });
  }
})();
