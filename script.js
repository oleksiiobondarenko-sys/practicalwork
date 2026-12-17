const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

// Відкриває або закриває мобільне меню
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

// Меню закривається після кліку на пункт або натискання Esc
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Підставляє поточний рік у підвал
document.getElementById('year').textContent = new Date().getFullYear();


// ===== Галерея =====
const grid = document.getElementById('gallery-grid');
const moreButton = document.getElementById('gallery-more');
const photos = [...grid.querySelectorAll('a.photo')];

// Кнопка "Показати всі фото"
moreButton.addEventListener('click', () => {
  grid.classList.add('open');
  moreButton.remove();
});

// ===== Перегляд фото на весь екран =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lb-img');
const lightboxCount = lightbox.querySelector('.lb-count');
let current = 0;

// Показує фото з номером index (по колу: після останнього знову перше)
function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  lightboxImg.src = photos[current].href;
  lightboxImg.alt = photos[current].querySelector('img').alt;
  lightboxCount.textContent = (current + 1) + ' / ' + photos.length;
}

function openLightbox(index) {
  showPhoto(index);
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden'; // сторінка за фото не прокручується
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.removeAttribute('src');
  document.body.style.overflow = '';
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', event => {
    event.preventDefault(); // без JS посилання просто відкриє велике фото
    openLightbox(index);
  });
});

lightbox.querySelector('.lb-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lb-prev').addEventListener('click', () => showPhoto(current - 1));
lightbox.querySelector('.lb-next').addEventListener('click', () => showPhoto(current + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

// Клавіатура: Esc закриває, стрілки перемикають фото
document.addEventListener('keydown', event => {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
