// FILTROS
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
const emptyState = document.getElementById('empty-state');

filterBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {

    filterBtns.forEach(function(b) {
      b.classList.remove('active');
    });

    btn.classList.add('active');

    var filter = btn.getAttribute('data-filter');
    var visible = 0;

    cards.forEach(function(card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      if (match) {
        card.classList.remove('hidden');
        visible++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (visible === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
    }

  });
});

// SCROLL REVEAL
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

cards.forEach(function(card) {
  observer.observe(card);
});