// Scroll Animation
document.addEventListener("scroll", () => {
    const elements = document.querySelectorAll(".feature-card, .about, .contact");
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});

// Initial Animation Setup
document.querySelectorAll(".feature-card, .about, .contact").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 0.6s ease-out";
});