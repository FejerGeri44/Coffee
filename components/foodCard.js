class FoodCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    async connectedCallback() {
        const name = this.getAttribute('name') || 'Ismeretlen étel';
        const description = this.getAttribute('description') || '';
        const img = this.getAttribute('img') || '';
        const cost = this.getAttribute('cost') || '';
        const allergensRaw = this.getAttribute('allergens') || '';
        const allergens = allergensRaw.split(',').map(a => a.trim().toLowerCase());

        const allergenIcons = {
            lactose: '../assets/icons/allergens/lactose.png',
            nuts: '../assets/icons/allergens/nuts.png',
            gluten: '../assets/icons/allergens/gluten.png',
            egg: '../assets/icons/allergens/egg.png',
            soybeans: '../assets/icons/allergens/soybean.png'
        };

        const allergenHTML = (allergens.length === 0 || !allergens.some(a => allergenIcons[a]))
            ? `<div class="allergens"><img class="allergen-icon" src="../assets/icons/allergens/allergenFree.png" alt="allergen-mentes" title="Allergénmentes" draggable="false"></div>`
            : `<div class="allergens">
         <p>Allergének: </p>
         ${allergens
                .filter(a => allergenIcons[a])
                .map(a => `<img class="allergen-icon" src="${allergenIcons[a]}" alt="${a}" title="${a}" draggable="false">`)
                .join(' ')}
       </div>`;

        const css = await fetch('../styles/components/foodCard.css').then(res => res.text());

        this.shadowRoot.innerHTML = `
      <style>${css}</style>
      <div class="card">
        <img src="${img}" alt="${name}">
        <h3>${name}</h3>
        <p>${description}</p>
        <div class="allergens">${allergenHTML}</div>
        <h4>${cost}</h4>
      </div>
    `;
        this.dispatchEvent(new CustomEvent('food-card-ready', { bubbles: true }));
    }
}

customElements.define('food-card', FoodCard);
