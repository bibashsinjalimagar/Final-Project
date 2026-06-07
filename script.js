const images = [
  { src: "travelling.jpg", alt: "Travelling" },
  { src: "gaming.jpg", alt: "Gaming" },
  { src: "playing guitar.jpg", alt: "playing guitar" }
];

let currentIndex = 0;
const galleryImage = document.getElementById("galleryImage");
const nextBtn = document.getElementById("nextBtn");
const darkModeBtn = document.getElementById("darkModeBtn");

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  galleryImage.src = images[currentIndex].src;
  galleryImage.alt = images[currentIndex].alt;
});

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    darkModeBtn.textContent = "☀️ Light Mode";
  } else {
    darkModeBtn.textContent = "🌙 Dark Mode";
  }
});