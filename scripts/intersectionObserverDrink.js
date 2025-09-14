function markCardAsInvisible(drinkCard) {
    const rect = drinkCard.getBoundingClientRect();
    const cardInner = drinkCard.shadowRoot?.querySelector('.card');

    if (!cardInner) return;

    const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);

    if (visibleHeight <= 0) {
        cardInner.style.opacity = '0';
        cardInner.style.transform = 'translateY(50px)';
    } else {
        cardInner.style.opacity = '1';
        cardInner.style.transform = 'translateY(0)';
    }
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const drinkCard = entry.target;
        const cardInner = drinkCard.shadowRoot?.querySelector('.card');
        if (!cardInner) return;

        if (entry.isIntersecting) {
            cardInner.classList.remove('invisible');
            cardInner.classList.add('visible');
            observer.unobserve(drinkCard);
        }
    });
}, {
    threshold: 0.3
});

function updateCardScrollEffects() {
    const cards = document.querySelectorAll('drink-card');

    cards.forEach(drinkCard => {
        const card = drinkCard.shadowRoot?.querySelector('.card');
        if (!card) return;

        const rect = drinkCard.getBoundingClientRect();
        const vh = window.innerHeight;

        const isFullyVisible = rect.top >= 0 && rect.bottom <= vh;
        const isPartiallyVisible = rect.bottom > 0 && rect.top < vh;

        if (!isPartiallyVisible) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) scale(0.9)';
            return;
        }

        const visibleHeight = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
        const totalHeight = rect.height;
        const progress = Math.max(0, Math.min(1, visibleHeight / totalHeight));

        const scale = isFullyVisible ? 1 : 0.9 + 0.1 * progress;
        const opacity = progress;
        const translateY = 50 * (1 - progress);

        card.style.opacity = opacity.toString();
        card.style.transform = `translateY(${translateY}px) scale(${scale})`;
    });
}


window.addEventListener('scroll', updateCardScrollEffects);
window.addEventListener('resize', updateCardScrollEffects);
document.addEventListener('drink-card-ready', (e) => {
    markCardAsInvisible(e.target);
    updateCardScrollEffects();
});