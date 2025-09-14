document.addEventListener('DOMContentLoaded', function () {
    const menuButton = document.querySelector('.navbar-menu-toggle');
    const mobileNavbar = document.querySelector('.navbar.mobil');
    const menuPanel = document.querySelector('.mobil-menu');

    menuButton.addEventListener('click', () => {
        mobileNavbar.classList.toggle('menu-open');
        menuPanel.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!menuPanel.contains(e.target) && !menuButton.contains(e.target)) {
            mobileNavbar.classList.remove('menu-open');
            menuPanel.classList.remove('show');
        }
    });
});