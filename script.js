const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.property-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
  observer.observe(card);
});

document.querySelectorAll('.btn-favorite').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    this.classList.toggle('favorited');
    this.style.color = this.classList.contains('favorited') ? '#E53E3E' : '';
  });
});

document.querySelectorAll('.btn-view').forEach(btn => {
  btn.addEventListener('click', function() {
    const title = this.closest('.property-card').querySelector('h3').textContent;
    console.log('Viewing:', title);
  });
});

console.log('Luxe Estates loaded');
