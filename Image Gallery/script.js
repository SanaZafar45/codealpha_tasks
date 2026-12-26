const cars = [

  {
    title: "The Italian Icon",
    category: "Supercars",
    description: "Sculpted lines and unmistakable Italian character.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Midnight Velocity",
    category: "Performance",
    description: "A low stance built for the open road.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Modern Elegance",
    category: "Supercars",
    description: "A study in proportion, precision and presence.",
    image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "The Classic Line",
    category: "Classics",
    description: "Timeless design that never asks for attention.",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Track Philosophy",
    category: "Performance",
    description: "Purposeful engineering, shaped by speed.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Sculpted in Steel",
    category: "Details",
    description: "Every curve tells part of the story.",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "A New Perspective",
    category: "Supercars",
    description: "Contemporary performance with a bold silhouette.",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Heritage Spirit",
    category: "Classics",
    description: "An enduring shape from another era.",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Precision Detail",
    category: "Details",
    description: "Craftsmanship lives in the smallest details.",
    image: "https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Pure Adrenaline",
    category: "Performance",
    description: "A machine designed around the driver.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "Golden Hour",
    category: "Classics",
    description: "Warm light, beautiful lines and a lasting impression.",
    image: "https://images.unsplash.com/photo-1506610654-064fbba4780c?auto=format&fit=crop&w=1200&q=85"
  },

  {
    title: "The Finish",
    category: "Details",
    description: "A closer look at automotive artistry.",
    image: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=85"
  }

];


// SELECT HTML ELEMENTS

const gallery = document.getElementById("gallery");

const filterButtons =
  [...document.querySelectorAll(".filter")];

const searchInput =
  document.getElementById("searchInput");

const lightbox =
  document.getElementById("lightbox");

const lightboxImage =
  document.getElementById("lightboxImage");

let activeFilter = "All";

let visibleCars = [...cars];

let currentIndex = 0;

let lastFocused = null;


// EYE ICON

const eyeIcon = `
<svg width="16" height="16"
viewBox="0 0 24 24" fill="none"
aria-hidden="true">

<path d="M2.5 12s3.4-6 9.5-6
s9.5 6 9.5 6-3.4 6-9.5 6
-9.5-6-9.5-6Z"
stroke="currentColor" stroke-width="1.5"/>

<circle cx="12" cy="12" r="2.7"
stroke="currentColor" stroke-width="1.5"/>

</svg>
`;


// DISPLAY GALLERY

function renderGallery() {

  const term =
    searchInput.value.trim().toLowerCase();

  visibleCars = cars.filter(car => {

    const matchesCategory =
      activeFilter === "All" ||
      car.category === activeFilter;

    const matchesSearch =
      `${car.title} ${car.category} ${car.description}`
      .toLowerCase()
      .includes(term);

    return matchesCategory && matchesSearch;

  });

  gallery.innerHTML = "";

  document.getElementById("resultCount")
    .textContent = visibleCars.length;

  if (!visibleCars.length) {

    gallery.innerHTML =
      '<div class="empty">No photographs found. Try another search or category.</div>';

    return;
  }

  visibleCars.forEach((car, index) => {

    const card = document.createElement("article");

    card.className = "card";

    card.tabIndex = 0;

    card.setAttribute("role", "button");

    card.setAttribute("aria-label", `View ${car.title}`);

    card.innerHTML = `

      <img src="${car.image}"
           alt="${car.title}"
           loading="lazy">

      <div class="card-info">

        <div>

          <div class="card-category">
            ${car.category}
          </div>

          <h3>${car.title}</h3>

        </div>

        <span class="view-icon">
          ${eyeIcon}
        </span>

      </div>

    `;

    card.addEventListener("click", () => {
      openLightbox(index);
    });

    card.addEventListener("keydown", event => {

      if (event.key === "Enter" ||
          event.key === " ") {

        event.preventDefault();

        openLightbox(index);

      }

    });

    gallery.appendChild(card);

  });

}


// UPDATE LIGHTBOX

function updateLightbox() {

  const car = visibleCars[currentIndex];

  if (!car) return;

  lightboxImage.src = car.image;

  lightboxImage.alt = car.title;

  document.getElementById("lightboxTitle")
    .textContent = car.title;

  document.getElementById("lightboxDescription")
    .textContent = car.description;

  document.getElementById("lightboxCount")
    .textContent =
    `${String(currentIndex + 1).padStart(2,"0")} / ${String(visibleCars.length).padStart(2,"0")} · ${car.category.toUpperCase()}`;

}


// OPEN LIGHTBOX

function openLightbox(index) {

  if (!visibleCars.length) return;

  lastFocused = document.activeElement;

  currentIndex = index;

  updateLightbox();

  lightbox.classList.add("open");

  document.body.classList.add("modal-open");

  document.getElementById("closeLightbox").focus();

}


// CLOSE LIGHTBOX

function closeLightbox() {

  lightbox.classList.remove("open");

  document.body.classList.remove("modal-open");

  if (lastFocused) lastFocused.focus();

}


// NEXT / PREVIOUS IMAGE

function moveImage(direction) {

  currentIndex =
    (currentIndex + direction + visibleCars.length)
    % visibleCars.length;

  updateLightbox();

}


// CATEGORY FILTERS

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    activeFilter = button.dataset.filter;

    filterButtons.forEach(item => {

      const selected = item === button;

      item.classList.toggle("active", selected);

      item.setAttribute(
        "aria-pressed",
        String(selected)
      );

    });

    renderGallery();

  });

});


// SEARCH

searchInput.addEventListener("input", renderGallery);


// LIGHTBOX BUTTONS

document.getElementById("closeLightbox")
  .addEventListener("click", closeLightbox);

document.getElementById("prevImage")
  .addEventListener("click", () => moveImage(-1));

document.getElementById("nextImage")
  .addEventListener("click", () => moveImage(1));

document.getElementById("prevImageBottom")
  .addEventListener("click", () => moveImage(-1));

document.getElementById("nextImageBottom")
  .addEventListener("click", () => moveImage(1));


// CLOSE WHEN CLICKING OUTSIDE IMAGE

lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {
    closeLightbox();
  }

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", event => {

  if (!lightbox.classList.contains("open")) return;

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    moveImage(-1);
  }

  if (event.key === "ArrowRight") {
    moveImage(1);
  }

});


// TOUCH / SWIPE NAVIGATION

let touchStartX = 0;

lightbox.addEventListener("touchstart", event => {

  touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


lightbox.addEventListener("touchend", event => {

  const delta =
    event.changedTouches[0].screenX - touchStartX;

  if (Math.abs(delta) > 55) {

    moveImage(delta < 0 ? 1 : -1);

  }

}, { passive: true });


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// INITIALIZE GALLERY

renderGallery();


