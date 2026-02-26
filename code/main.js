(function () {
  var revealItems = document.querySelectorAll('.reveal-up');
  var navLinks = document.querySelectorAll('.nav-links a');
  var sections = document.querySelectorAll('section[id]');
  var topBtn = document.getElementById('scrollTopBtn');
  var glowCards = document.querySelectorAll('.glow-card');
  var marqueeTracks = document.querySelectorAll('.marquee-track');

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });

  marqueeTracks.forEach(function (track) {
    track.innerHTML += track.innerHTML;
  });

  function updateActiveNav() {
    var fromTop = window.scrollY + 110;

    sections.forEach(function (section) {
      var id = section.getAttribute('id');
      var link = document.querySelector('.nav-links a[href="#' + id + '"]');

      if (!link) return;

      if (
        section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  function updateScrollTop() {
    if (window.scrollY > 50) {
      topBtn.classList.add('show');
    } else {
      topBtn.classList.remove('show');
    }
  }

  function updateGlow(event) {
    glowCards.forEach(function (card) {
      var b = card.getBoundingClientRect();
      var inRange =
        event.clientX > b.left - 40 &&
        event.clientX < b.right + 40 &&
        event.clientY > b.top - 40 &&
        event.clientY < b.bottom + 40;

      card.style.setProperty('--active', inRange ? '1' : '0');

      var cx = b.left + b.width / 2;
      var cy = b.top + b.height / 2;
      var angle = (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
      if (angle < 0) angle += 360;
      card.style.setProperty('--start', String(angle + 90));
    });
  }

  window.addEventListener('scroll', function () {
    updateActiveNav();
    updateScrollTop();
  }, { passive: true });

  document.body.addEventListener('pointermove', updateGlow);

  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateActiveNav();
  updateScrollTop();
})();
