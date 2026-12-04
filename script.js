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

/* 2. Lightbox: click a photo to see a larger version */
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

  /* Clicking the dark backdrop closes it too */
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}