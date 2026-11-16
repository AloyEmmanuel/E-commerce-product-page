const openMenu = document.querySelector('#menu-open');
const closeMenu = document.querySelector('#menu-close');
const navMenu = document.querySelector('#nav-menu');

openMenu.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');

});

closeMenu.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
})