document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Once visible, we might want to stop observing to keep performance high
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observer.observe(el));

    // Simple parallax effect for hero avatar
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const avatar = document.querySelector('.avatar-container');
        if (avatar) {
            avatar.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });

    // Smooth reveal for individual cards if they exist
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
});
