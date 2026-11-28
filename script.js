const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  const setMenuOpen = open => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    setMenuOpen(false);
  }));

  const activeLink = nav.querySelector(".active");
  if (activeLink) activeLink.setAttribute("aria-current", "page");

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  document.addEventListener("click", event => {
    if (!nav.classList.contains("open")) return;
    if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenuOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setMenuOpen(false);
  });
}

const heroVideo = document.querySelector(".hero-video");
if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroVideo.pause();
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const message = [
      "Hello Aaradhya Electrical Work,",
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Location: ${data.get("location")}`,
      `Requirement: ${data.get("message")}`
    ].join("\n");
    window.open(`https://wa.me/919820861778?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}

const galleryDialog = document.querySelector(".gallery-lightbox");
if (galleryDialog && typeof HTMLDialogElement !== "undefined" && galleryDialog instanceof HTMLDialogElement) {
  const preview = galleryDialog.querySelector("img");
  const caption = galleryDialog.querySelector("p");

  document.querySelectorAll(".gallery-figure a").forEach(link => {
    link.addEventListener("click", event => {
      if (typeof galleryDialog.showModal !== "function") return;
      event.preventDefault();
      const figure = link.closest(".gallery-figure");
      const sourceImage = link.querySelector("img");
      if (!preview || !caption || !sourceImage || !figure) return;

      preview.src = link.href;
      preview.alt = sourceImage.alt;
      caption.textContent = figure.querySelector("figcaption")?.textContent || sourceImage.alt;
      galleryDialog.showModal();
    });
  });

  galleryDialog.addEventListener("click", event => {
    if (event.target === galleryDialog) galleryDialog.close();
  });

  galleryDialog.addEventListener("cancel", event => {
    event.preventDefault();
    galleryDialog.close();
  });

  galleryDialog.addEventListener("keydown", event => {
    if (event.key === "Escape") galleryDialog.close();
  });

  galleryDialog.addEventListener("close", () => {
    preview.src = "";
  });
}
