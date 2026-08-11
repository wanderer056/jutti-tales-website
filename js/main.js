(function () {
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var reviews = document.getElementById("reviews");
  if (!reviews) return;

  function loadTikTokEmbeds() {
    if (window.__tiktokEmbedLoaded) {
      if (window.tiktokEmbed && window.tiktokEmbed.lib) {
        window.tiktokEmbed.lib.render(reviews);
      }
      return;
    }

    window.__tiktokEmbedLoaded = true;
    var script = document.createElement("script");
    script.src = "https://www.tiktok.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            loadTikTokEmbeds();
            observer.disconnect();
          }
        });
      },
      { rootMargin: "240px" }
    );
    observer.observe(reviews);
  } else {
    loadTikTokEmbeds();
  }
})();
