// Mobile menu: show or hide the links on small screens
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

// Design page: show only the work that matches the chosen type
const filterButtons = document.querySelectorAll('.filters button');
const workItems = document.querySelectorAll('.work li');
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn));
    workItems.forEach((item) => {
      item.hidden = btn.dataset.cat !== 'all' && item.dataset.cat !== btn.dataset.cat;
    });
  });
});

// Home page: skip the boat animation for people who prefer less motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const sail = document.getElementById('sail');
  if (sail) sail.remove();
}