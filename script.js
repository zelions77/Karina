document.addEventListener('DOMContentLoaded', () => {
    // --- Music & Overlay Logic ---
    const btnOpen = document.getElementById('btn-open');
    const overlay = document.getElementById('opening-overlay');
    const mainContent = document.getElementById('main-content');
    const body = document.body;
    const audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    let isPlaying = false;

    // Music Toggle Handler
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            musicBtn.innerHTML = '🔇';
            musicBtn.style.opacity = '0.7';
        } else {
            audio.play();
            musicBtn.innerHTML = '🎵';
            musicBtn.style.opacity = '1';
        }
        isPlaying = !isPlaying;
    });

    // Button Click Handler
    btnOpen.addEventListener('click', () => {
        // Play Music
        audio.play().then(() => {
            isPlaying = true;
            musicBtn.classList.remove('hidden');
        }).catch(err => {
            console.log("Audio play failed:", err);
            // Show button anyway so user can play manually
            musicBtn.classList.remove('hidden');
            musicBtn.innerHTML = '🔇';
        });

        // Always open the envelope regardless of music status
        overlay.classList.add('hidden');
        mainContent.classList.add('content-visible');

        setTimeout(() => {
            body.classList.remove('hidden-scroll');
        }, 500);
    });

    // --- Visual Effects ---

    // Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Floating Hearts Generator
    const heartsContainer = document.getElementById('hearts-container');
    const heartSymbols = ['❤', '💖', '💕', '✨'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');

        // Random position
        heart.style.left = Math.random() * 100 + 'vw';

        // Random size
        const size = Math.random() * 20 + 10;
        heart.style.fontSize = size + 'px';

        // Random animation duration
        const duration = Math.random() * 10 + 10;
        heart.style.animationDuration = duration + 's';

        // Random symbol
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        heartsContainer.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Create hearts periodically
    setInterval(createHeart, 500);

    // Initial burst
    for (let i = 0; i < 10; i++) {
        setTimeout(createHeart, i * 200);
    }
});
