document.addEventListener("scroll", function () {
    const container = document.querySelector(".parallax-container");
    const image = container.querySelector(".parallax-img");

    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {
        const scrollFraction = rect.top / windowHeight;
        const maxTranslate = 100;
        const translateY = scrollFraction * maxTranslate;

        image.style.transform = `translateY(calc(-18% + ${translateY}px))`;
    }
});