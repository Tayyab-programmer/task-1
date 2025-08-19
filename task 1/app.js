const slides = document.querySelectorAll(".slide");
const slidesContainer = document.querySelector(".slides");
let currentIndex = 0;
const intervalTime = 4000; // 4 second har slide ka

function showSlide(index) {
    if (index >= slides.length) {
        currentIndex = 0;
    }
    if (index < 0) {
        currentIndex = slides.length - 1;
    }

    const offset = -currentIndex * 100;
    slidesContainer.style.transform = `translateX(${offset}%)`;

    // dots update
    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });
}

function nextSlide() {
    currentIndex++;
    showSlide(currentIndex);
}

// auto slide
setInterval(nextSlide, intervalTime);

// first load
showSlide(currentIndex);




const track = document.querySelector(".carousel-track");
const logoSlides = document.querySelectorAll(".carousel-slide");
let logoIndex = 0;

function updateLogoSlide() {
    track.style.transform = `translateX(-${logoIndex * 100}%)`;
}

function autoLogoSlide() {
    logoIndex = (logoIndex + 1) % logoSlides.length;
    updateLogoSlide();
}

setInterval(autoLogoSlide, 5000); // 3 seconds

// Get the menu toggle button and nav links
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Toggle active class on click
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
