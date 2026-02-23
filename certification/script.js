/* ==================== NAVBAR & SCROLL ==================== */
$(document).ready(function () {
  $('#menu').click(function () {
    $(this).toggleClass('fa-times');
    $('.navbar').toggleClass('nav-toggle');
  });

  $(window).on('scroll load', function () {
    $('#menu').removeClass('fa-times');
    $('.navbar').removeClass('nav-toggle');

    if (window.scrollY > 60) {
      $('#scroll-top').addClass('active');
    } else {
      $('#scroll-top').removeClass('active');
    }
  });
});

/* ==================== TAB VISIBILITY ==================== */
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === "visible") {
    document.title = "Portfolio | Aditya singh";
    $("#favicon").attr("href", "/assets/images/favicon.png");
  } else {
    document.title = "Come Back To Portfolio";
    $("#favicon").attr("href", "/assets/images/favhand.png");
  }
});

/* ==================== CERTIFICATIONS ==================== */
$(document).ready(function () {
  const $container = $(".cert-container");
  if ($container.length === 0) return;

  const isHomePage = !window.location.pathname.includes("/certification");
  const isMobile = window.innerWidth <= 768;
  const HOME_LIMIT = isMobile ? 3 : 6;

  $.getJSON("/certification/certifications.json?v=" + new Date().getTime(), function (data) {
    if (!data || !data.length) return;

    let html = "";

    $.each(data, function (i, cert) {
      const categoryClass = cert.category
        ? cert.category.charAt(0).toUpperCase() + cert.category.slice(1)
        : "Others";

      const description = cert.desc || "";

      if (isHomePage && i >= HOME_LIMIT) return;

      html += `
        <div class="cert-card ${categoryClass}">
          <div class="box">
            <a href="${cert.link}" target="_blank">
              <img
                src="../assets/images/certifications/${cert.image}.png"
                alt="${cert.name}"
                class="cert-img"
                draggable="false"
                onerror="this.src='../assets/images/Tababhi.png'"
              />
            </a>
            <div class="cert-info">
              <h3>${cert.name}</h3>
              <p>${description}</p>
              <a href="${cert.link}" class="btn" target="_blank">
                <i class="fas fa-eye"></i> View Certificate
              </a>
            </div>
          </div>
        </div>
      `;
    });

    $container.html(html);

    // ❌ ISOTOPE REMOVED
    // ❌ FILTER DISABLED

    const $viewAllBtn = $("#view-all-cert");
    if ($viewAllBtn.length && !isHomePage) {
      $viewAllBtn.on("click", function () {
        $(".cert-card").show();
        $(this).hide();
      });
    }
  }).fail(function () {
    console.error("Failed to load certifications.json");
  });
});

/* ==================== CHAT WIDGET ==================== */
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
(function () {
  var s1 = document.createElement("script"),
      s0 = document.getElementsByTagName("script")[0];
  s1.async = true;

  /* ✅ YOUR TAWK LINK */
  s1.src = "https://embed.tawk.to/699b4f465da48c1c32d42c38/1ji3arbhe";

  s1.charset = "UTF-8";
  s1.setAttribute("crossorigin", "*");
  s0.parentNode.insertBefore(s1, s0);
})();

/* ==================== SECURITY ==================== */
document.onkeydown = function (e) {
  if (e.keyCode == 123) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == 73) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == 67) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == 74) return false;
  if (e.ctrlKey && e.keyCode == 85) return false;
};