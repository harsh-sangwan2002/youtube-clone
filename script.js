const menuIcon = document.querySelector('.menu-icon');
const sidebar = document.querySelector('.sidebar');
const mainContainer = document.querySelector('.container');

menuIcon.addEventListener('click', e => {
    sidebar.classList.toggle('small-sidebar');
    mainContainer.classList.toggle('large-container');
})