
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".gallery-card");

// Gallery filters
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    cards.forEach((card) => {
      const matches =
        selected === "all" ||
        card.dataset.category === selected;

      card.classList.toggle("hidden", !matches);
    });
  });
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Gallery lightbox
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");

const galleryImages = [
  ...document.querySelectorAll(".gallery-card img")
];

let currentImage = 0;

function showImage(index) {
  currentImage =
    (index + galleryImages.length) % galleryImages.length;

  lightboxImage.src = galleryImages[currentImage].src;
  lightboxImage.alt = galleryImages[currentImage].alt;
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

galleryImages.forEach((image, index) => {
  image.closest(".image-button").addEventListener("click", () => {
    showImage(index);

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

lightbox
  .querySelector(".lightbox-close")
  .addEventListener("click", closeLightbox);

lightbox
  .querySelector(".lightbox-prev")
  .addEventListener("click", () => {
    showImage(currentImage - 1);
  });

lightbox
  .querySelector(".lightbox-next")
  .addEventListener("click", () => {
    showImage(currentImage + 1);
  });

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showImage(currentImage - 1);
  if (event.key === "ArrowRight") showImage(currentImage + 1);
});

// Automatic year
document.querySelector("#year").textContent =
  new Date().getFullYear();
