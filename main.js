// Fade-in saat halaman selesai loading
window.addEventListener("load", () => {
    document.body.classList.remove("fade-out");

    // Elemen fade scroll
    const fadeEls = document.querySelectorAll(".fade");
    fadeEls.forEach(el => {
        setTimeout(() => el.classList.add("visible"), 300);
    });
});

// Fade transition antar halaman
function navigate(url) {
    document.body.classList.add("fade-out");
    setTimeout(() => {
        window.location.href = url;
    }, 500);
}

// Typing effect
function typeText(el, text, speed = 80) {
    let i = 0;
    function typing() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}
