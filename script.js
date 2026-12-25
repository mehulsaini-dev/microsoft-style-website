
const hero = document.querySelector(".hero");

const images = [
    "images/hero.jpg",
    "images/windows11.jpg",
    "images/windows-11copy.jpg",
    "images/surface.jpg",
];

let currentImage = 0;

// Set hero background image
function setHeroImage(index) {
    hero.style.setProperty(
        "--hero-image",
        `url("${images[index]}")`
    );
}

// Change image with smooth fade effect
function changeHeroImage() {
    hero.classList.add("fade-out");

    setTimeout(() => {
        currentImage = (currentImage + 1) % images.length;

        setHeroImage(currentImage);

        hero.classList.remove("fade-out");
    }, 600);
}

// Start slider
if (hero) {
    setHeroImage(currentImage);

    setInterval(changeHeroImage, 4000);
}


//Mobile Navigation Menu

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("menu-open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen ? "✕" : "☰";
});
