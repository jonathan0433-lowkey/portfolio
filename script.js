/* 1. Scroll reveal: sections get a "visible" class when they enter the screen */
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

sections.forEach((section) => {
  section.classList.add("reveal");
  observer.observe(section);
});

/* 2. Lightbox: click an achievement photo to see a larger version */
const lightbox = document.getElementById("lightbox");

if (lightbox) {
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  document.querySelectorAll(".a-open").forEach((button) => {
    button.addEventListener("click", () => {
      const img = button.querySelector("img");
      const caption = button.closest("figure").querySelector("figcaption");

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent =
        caption.querySelector("h3").textContent + ", " +
        caption.querySelector("p").textContent;

      lightbox.showModal();
    });
  });

  lightbox.querySelector(".lb-close").addEventListener("click", () => {
    lightbox.close();
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}

/* 3. Motion settings */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover)").matches;
const isDesktop = window.matchMedia("(min-width: 781px)").matches;

/* 4. Parallax: elements with data-parallax drift at a fraction of the scroll speed */
const parallaxItems = document.querySelectorAll("[data-parallax]");

if (!reduceMotion && isDesktop && parallaxItems.length > 0) {
  let waiting = false;

  const update = () => {
    parallaxItems.forEach((item) => {
      const speed = parseFloat(item.dataset.parallax) || 0;
      item.style.setProperty("--parallax", (window.scrollY * speed).toFixed(1) + "px");
    });
    waiting = false;
  };

  window.addEventListener("scroll", () => {
    if (!waiting) {
      requestAnimationFrame(update);
      waiting = true;
    }
  }, { passive: true });

  update();
}

/* 5. Pointer light: a soft spotlight follows the mouse */

if (!reduceMotion && canHover) {
  let ticking = false;

  window.addEventListener("pointermove", (event) => {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {
      document.documentElement.style.setProperty(
        "--mx",
        `${event.clientX}px`
      );

      document.documentElement.style.setProperty(
        "--my",
        `${event.clientY}px`
      );

      ticking = false;
    });
  }, { passive: true });
}
