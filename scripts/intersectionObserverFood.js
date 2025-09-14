document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
    const slider = wrapper.querySelector('.slider');
    const left = wrapper.querySelector('.slider-arrow.left');
    const right = wrapper.querySelector('.slider-arrow.right');

    const scrollAmount = 300;

    left.addEventListener('click', () => {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    right.addEventListener('click', () => {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
});


window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
        const slider = wrapper.querySelector('.slider');
        const left = wrapper.querySelector('.slider-arrow.left');
        const right = wrapper.querySelector('.slider-arrow.right');
        const cards = wrapper.querySelectorAll('food-card');

        const scrollAmount = 300;

        left.addEventListener('click', () => {
            slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        right.addEventListener('click', () => {
            slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const card = entry.target.shadowRoot?.querySelector('.card');
                if (!card) return;

                const ratio = entry.intersectionRatio;
                const clampedRatio = Math.max(0, Math.min(1, ratio));
                const scale = 0.95 + clampedRatio * 0.05;

                card.style.opacity = clampedRatio.toFixed(2);
                card.style.transform = `scale(${scale.toFixed(3)})`;
            });
        }, {
            root: slider,
            threshold: Array.from({ length: 101 }, (_, i) => i / 100)
        });

        cards.forEach(card => {
            card.addEventListener('food-card-ready', () => {
                observer.observe(card);

                const rect = card.getBoundingClientRect();
                const sliderRect = slider.getBoundingClientRect();

                const fullyVisible =
                    rect.left >= sliderRect.left &&
                    rect.right <= sliderRect.right;

                if (fullyVisible) {
                    const innerCard = card.shadowRoot?.querySelector('.card');
                    if (innerCard) {
                        innerCard.style.opacity = '1';
                        innerCard.style.transform = 'scale(1)';
                    }
                }
            });
        });
    });
});
