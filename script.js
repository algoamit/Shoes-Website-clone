// Toggle mobile navbar
const menuToggle = document.getElementById('menu-toggle');
const navList = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
  navList.classList.toggle('show');
});

// Image switch functionality
const thumbnails = document.querySelectorAll('.icon img');
const mainImage = document.querySelector('.shoes-image');

thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('click', () => {
    const newSrc = thumbnail.getAttribute('data-src');
    mainImage.setAttribute('src', newSrc);
  });
});
