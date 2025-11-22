import './style.css'
import { books } from './data/books.js'
import { renderLandingPage, renderPresentation } from './renderer.js'

let currentSlide = 0;
let totalSlides = 0;

function init() {
    renderLandingPage(books, (book) => {
        startPresentation(book);
    });
}

function startPresentation(book) {
    renderPresentation(book);

    // Reset state
    currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    totalSlides = slides.length;

    // Re-attach listeners
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const homeBtn = document.getElementById('home-btn');

    prevBtn.onclick = prevSlide;
    nextBtn.onclick = nextSlide;
    homeBtn.onclick = init;

    updateSlide();
}

function updateSlide() {
    const container = document.querySelector('.slides-container');
    if (container) {
        container.style.transform = `translateX(-${currentSlide * 100}vw)`;
    }
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // Only if we are in presentation mode
    if (document.querySelector('.slides-container')) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'Escape') {
            init();
        }
    }
});

init();
console.log("Book Club App loaded.");
