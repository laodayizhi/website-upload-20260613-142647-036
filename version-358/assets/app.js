(function () {
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  function setupMenu() {
    var button = document.querySelector(".menu-toggle");
    var links = document.querySelector(".nav-links");
    if (!button || !links) {
      return;
    }
    button.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function setupHero() {
    var slides = Array.prototype.slice.call(document.querySelectorAll("[data-hero-slide]"));
    var dots = Array.prototype.slice.call(document.querySelectorAll("[data-hero-dot]"));
    var prev = document.querySelector("[data-hero-prev]");
    var next = document.querySelector("[data-hero-next]");
    if (!slides.length) {
      return;
    }
    var index = 0;
    var timer = null;

    function show(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, itemIndex) {
        slide.classList.toggle("is-active", itemIndex === index);
      });
      dots.forEach(function (dot, itemIndex) {
        dot.classList.toggle("is-active", itemIndex === index);
      });
    }

    function restart() {
      if (timer) {
        window.clearInterval(timer);
      }
      timer = window.setInterval(function () {
        show(index + 1);
      }, 5200);
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        show(Number(dot.getAttribute("data-hero-dot")) || 0);
        restart();
      });
    });

    if (prev) {
      prev.addEventListener("click", function () {
        show(index - 1);
        restart();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        show(index + 1);
        restart();
      });
    }

    restart();
  }

  function setupCardFilter() {
    var forms = Array.prototype.slice.call(document.querySelectorAll("[data-card-filter-form]"));
    forms.forEach(function (form) {
      var input = form.querySelector("[data-card-filter]");
      var scope = document.querySelector("[data-filter-scope]");
      if (!input || !scope) {
        return;
      }
      form.addEventListener("submit", function (event) {
        event.preventDefault();
      });
      input.addEventListener("input", function () {
        var value = input.value.trim().toLowerCase();
        var cards = Array.prototype.slice.call(scope.querySelectorAll(".movie-card"));
        cards.forEach(function (card) {
          var text = (card.getAttribute("data-title") + " " + card.getAttribute("data-text")).toLowerCase();
          card.style.display = !value || text.indexOf(value) !== -1 ? "" : "none";
        });
      });
    });
  }

  function setupSearchPage() {
    var results = document.querySelector("[data-search-results]");
    var title = document.querySelector("[data-search-title]");
    var input = document.querySelector("[data-search-input]");
    if (!results || !window.searchMovies) {
      return;
    }
    var params = new URLSearchParams(window.location.search);
    var query = params.get("q") || "";
    if (input) {
      input.value = query;
    }
    if (!query.trim()) {
      return;
    }
    var q = query.trim().toLowerCase();
    var matched = window.searchMovies.filter(function (movie) {
      return movie.text.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 120);
    if (title) {
      title.textContent = "搜索结果：" + query;
    }
    if (!matched.length) {
      results.innerHTML = '<p class="empty-message">没有找到相关影片，换个关键词试试。</p>';
      return;
    }
    results.innerHTML = matched.map(function (movie) {
      return [
        '<article class="movie-card">',
        '<a class="poster-link" href="' + movie.url + '" aria-label="观看' + escapeHtml(movie.title) + '">',
        '<span class="poster-box">',
        '<img class="poster-img" src="' + movie.cover + '" alt="' + escapeHtml(movie.title) + '" loading="lazy" onerror="this.style.display=\'none\'">',
        '<span class="badge type-badge">' + escapeHtml(movie.type) + '</span>',
        '<span class="badge year-badge">' + escapeHtml(movie.year) + '</span>',
        '</span>',
        '</a>',
        '<div class="movie-card-body">',
        '<h3><a href="' + movie.url + '">' + escapeHtml(movie.title) + '</a></h3>',
        '<p class="movie-meta">' + escapeHtml(movie.year + ' · ' + movie.region + ' · ' + movie.type) + '</p>',
        '<p class="movie-line">' + escapeHtml(movie.line) + '</p>',
        '<div class="tag-list">' + movie.tags.slice(0, 4).map(function (tag) { return '<span>' + escapeHtml(tag) + '</span>'; }).join('') + '</div>',
        '</div>',
        '</article>'
      ].join('');
    }).join('');
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;"
      }[char];
    });
  }

  function setupPlayers() {
    var frames = Array.prototype.slice.call(document.querySelectorAll(".player-frame"));
    frames.forEach(function (frame) {
      var video = frame.querySelector("video");
      var overlay = frame.querySelector(".player-overlay");
      var source = video ? video.querySelector("source") : null;
      var sourceUrl = source ? source.getAttribute("src") : "";
      if (!video || !sourceUrl) {
        return;
      }

      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = sourceUrl;
      } else if (window.Hls && window.Hls.isSupported()) {
        var hls = new window.Hls({
          enableWorker: true,
          lowLatencyMode: true
        });
        hls.loadSource(sourceUrl);
        hls.attachMedia(video);
      }

      function playVideo() {
        if (overlay) {
          overlay.classList.add("is-hidden");
        }
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            if (overlay) {
              overlay.classList.remove("is-hidden");
            }
          });
        }
      }

      if (overlay) {
        overlay.addEventListener("click", playVideo);
      }
      video.addEventListener("click", function () {
        if (video.paused) {
          playVideo();
        } else {
          video.pause();
        }
      });
      video.addEventListener("play", function () {
        if (overlay) {
          overlay.classList.add("is-hidden");
        }
      });
      video.addEventListener("pause", function () {
        if (overlay) {
          overlay.classList.remove("is-hidden");
        }
      });
    });
  }

  ready(function () {
    setupMenu();
    setupHero();
    setupCardFilter();
    setupSearchPage();
    setupPlayers();
  });
})();
