(function () {
  var toggle = document.querySelector('[data-menu-toggle]');
  var panel = document.querySelector('[data-mobile-panel]');

  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      panel.classList.toggle('open');
    });
  }

  var hero = document.querySelector('[data-hero]');

  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-slide]'));
    var dots = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-dot]'));
    var next = hero.querySelector('[data-hero-next]');
    var prev = hero.querySelector('[data-hero-prev]');
    var index = 0;

    function setHero(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle('active', slideIndex === index);
      });
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle('active', dotIndex === index);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        setHero(Number(dot.getAttribute('data-hero-dot')) || 0);
      });
    });

    if (next) {
      next.addEventListener('click', function () {
        setHero(index + 1);
      });
    }

    if (prev) {
      prev.addEventListener('click', function () {
        setHero(index - 1);
      });
    }

    window.setInterval(function () {
      setHero(index + 1);
    }, 6200);
  }

  var filterInput = document.querySelector('[data-card-filter]');

  if (filterInput) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-card-list] .movie-card'));

    filterInput.addEventListener('input', function () {
      var keyword = filterInput.value.trim().toLowerCase();

      cards.forEach(function (card) {
        var text = [
          card.getAttribute('data-title'),
          card.getAttribute('data-region'),
          card.getAttribute('data-genre'),
          card.getAttribute('data-year')
        ].join(' ').toLowerCase();

        card.style.display = text.indexOf(keyword) > -1 ? '' : 'none';
      });
    });
  }

  function startPlayer(shell) {
    var video = shell.querySelector('video');
    var stream = video ? video.getAttribute('data-stream') : '';

    if (!video || !stream) {
      return;
    }

    shell.classList.add('is-playing');
    video.setAttribute('controls', 'controls');

    if (window.Hls && window.Hls.isSupported()) {
      var hls = new window.Hls({
        enableWorker: true,
        lowLatencyMode: true
      });
      hls.loadSource(stream);
      hls.attachMedia(video);
      hls.on(window.Hls.Events.MANIFEST_PARSED, function () {
        video.play().catch(function () {});
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = stream;
      video.addEventListener('loadedmetadata', function () {
        video.play().catch(function () {});
      }, { once: true });
    } else {
      video.src = stream;
      video.play().catch(function () {});
    }
  }

  document.querySelectorAll('[data-player]').forEach(function (shell) {
    var button = shell.querySelector('.play-button');

    if (button) {
      button.addEventListener('click', function () {
        startPlayer(shell);
      });
    }

    shell.addEventListener('dblclick', function () {
      startPlayer(shell);
    });
  });
})();
