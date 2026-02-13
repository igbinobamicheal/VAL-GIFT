const NUM_HEARTS = 40; // Increased count for better background coverage

function createHeart() {
    const heart = document.createElement('img');
    heart.src = 'img/heart.svg';
    heart.classList.add('heart-img');
    document.body.appendChild(heart);

    // Initial random position
    let x = Math.random() * window.innerWidth;
    let y = Math.random() * window.innerHeight;
    
    // Floating speed (upwards)
    let speed = Math.random() * 0.5 + 0.2; // 0.2 to 0.7 pixels per frame
    
    // Swaying motion
    let swayAmplitude = Math.random() * 20 + 10; // 10 to 30 pixels
    let swayFrequency = Math.random() * 0.02 + 0.01; // Speed of sway
    let time = Math.random() * 100; // Random starting time offset


    // Randomize scale for depth perception - SMALLER HEARTS
    const scale = Math.random() * 0.3 + 0.1; // 0.1 to 0.4 scale (much smaller)

    // Initial setup with scale (transform will be overwritten in loop)
    heart.style.transform = `scale(${scale})`;
    
    // Set initial opacity
    heart.style.opacity = Math.random() * 0.5 + 0.3; // 0.3 to 0.8 opacity

    function animate() {
        y -= speed; // Move up
        time += 0.05;
        
        // Calculate swaying x position
        let currentX = x + Math.sin(time * swayFrequency) * swayAmplitude;

        // Reset to bottom when extended off top
        if (y < -100) {
            y = window.innerHeight + 100;
            x = Math.random() * window.innerWidth;
        }

        // Use translate3d for hardware acceleration and smoother animation
        heart.style.transform = `translate3d(${currentX}px, ${y}px, 0) scale(${scale})`;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Initialize hearts
for (let i = 0; i < NUM_HEARTS; i++) {
    createHeart();
}

// Scroll Animation Trigger
document.addEventListener("DOMContentLoaded", () => {
    const scrollWrappers = document.querySelectorAll('.scroll-wrapper');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.2 // Trigger when 20% visible
    });

    scrollWrappers.forEach(wrapper => {
        observer.observe(wrapper);
    });

    // Eyes Section Observer for B&W Mode
    const eyesSection = document.getElementById('eyes-section');
    
    // Dynamic Background Logic
    const dynamicBg = document.getElementById('dynamic-bg');
    const sections = [
        { id: 'smile-section', color: 'gold', darkText: true },
        { id: 'beauty-section', color: 'violet', darkText: false },
        { id: 'thank-you-section', color: '#28a4d1', darkText: false }
    ];

    const bgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Find which section this is
                const sectionData = sections.find(s => s.id === entry.target.id);
                if (sectionData) {
                    dynamicBg.style.backgroundColor = sectionData.color;
                    dynamicBg.style.opacity = 1;
                    
                    if (sectionData.darkText) {
                        document.body.classList.add('text-dark');
                    } else {
                        document.body.classList.remove('text-dark');
                    }
                }
            } else {
                // When a section leaves, we need to decide what to do.
                // If we are scrolling up/down between these sections, another one will trigger intersect.
                // If we scroll out of ALL of them (e.g. back to Eyes), we hide it.
                // However, IntersectionObserver triggers for both entering and leaving.
                // Simplest approach: We rely on the "enter" of the other sections.
                // But if we go back to Eyes, none of these enter.
                
                // Let's check if NO special sections are visible?
                // Actually, Eyes section logic handles B&W mode. 
                // Let's rely on overlap. If we leave one, we might be entering another.
                // If we leave Smile and don't enter Beauty, we are likely going up to Eyes.
            }
        });
    }, {
        threshold: 0.2
    });

    sections.forEach(s => {
        const el = document.getElementById(s.id);
        if (el) bgObserver.observe(el);
    });

    // We also need to hide dynamic BG when we go back to Eyes or above
    const hideBgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                dynamicBg.style.opacity = 0;
                document.body.classList.remove('text-dark');
                // Eyes also triggers BW mode
                document.body.classList.add('bw-mode');
            } else {
                document.body.classList.remove('bw-mode');
            }
        });
    }, { threshold: 0.2 });

    if (eyesSection) {
        hideBgObserver.observe(eyesSection);
    }
});

// Gift functionality
document.addEventListener('DOMContentLoaded', () => {
    const giftOverlay = document.getElementById('gift-overlay');
    const openBtn = document.getElementById('open-gift-btn');
    const bgMusic = document.getElementById('bg-music');

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            // Hide overlay
            giftOverlay.classList.add('hidden');
            
            // Start Music (Local Audio)
            if (bgMusic) {
                bgMusic.volume = 0.5; // Set volume to 50%
                bgMusic.play().catch(error => {
                    console.log("Audio playback failed:", error);
                    alert("Please interact with the document to play audio.");
                });
            }
        });
    }
});
