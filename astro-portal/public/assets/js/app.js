(function () {
  var consentKey = "portal_vagas_cookie_ok";
  var banner = document.getElementById("cookie-banner");
  var accept = document.getElementById("cookie-accept");
  var refuse = document.getElementById("cookie-refuse");
  var preferences = document.querySelectorAll("[data-cookie-preferences]");

  function readConsent() {
    var cookieMatch = document.cookie.match(new RegExp("(?:^|; )" + consentKey + "=([01])"));
    // A mesma fonte usada no servidor: uma preferência antiga no localStorage
    // não deve impedir a exibição do aviso quando o cookie expirou.
    return cookieMatch ? cookieMatch[1] : null;
  }

  function storeConsent(value) {
    try { localStorage.removeItem(consentKey); } catch (e) {}
    document.cookie = consentKey + "=" + value + "; Max-Age=31536000; Path=/; SameSite=Lax" + (window.location.protocol === "https:" ? "; Secure" : "");
    if (banner) banner.classList.remove("show");
  }

  var consentValue = readConsent();
  if (banner && consentValue !== "1" && consentValue !== "0") {
    banner.classList.add("show");
  }

  if (accept) {
    accept.addEventListener("click", function () {
      storeConsent("1");
      window.location.reload();
    });
  }

  if (refuse) {
    refuse.addEventListener("click", function () {
      var wasAccepted = readConsent() === "1";
      storeConsent("0");
      if (wasAccepted) window.location.reload();
    });
  }

  preferences.forEach(function (button) {
    button.addEventListener("click", function () {
      if (!banner) return;
      banner.classList.add("show");
      if (refuse) refuse.focus();
    });
  });

  var navButton = document.querySelector("[data-nav-toggle]");
  var header = document.querySelector(".site-header");
  var backdrop = document.getElementById("site-nav-backdrop");
  var mobileQuery = window.matchMedia("(max-width: 760px)");

  function isMobileNav() {
    return mobileQuery.matches;
  }

  function closeSiteNav() {
    if (header) {
      header.classList.remove("nav-open");
    }
    if (navButton) {
      navButton.setAttribute("aria-expanded", "false");
    }
    document.body.classList.remove("nav-open");
    document.body.style.removeProperty("overflow");
    if (backdrop) {
      backdrop.setAttribute("aria-hidden", "true");
    }
  }

  function openSiteNav() {
    if (!header || !navButton || !isMobileNav()) {
      return;
    }
    header.classList.add("nav-open");
    navButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
    document.body.style.overflow = "hidden";
    if (backdrop) {
      backdrop.setAttribute("aria-hidden", "false");
    }
  }

  function resetSiteNav() {
    closeSiteNav();
  }

  resetSiteNav();
  window.addEventListener("pageshow", resetSiteNav);

  if (navButton && header) {
    navButton.addEventListener("click", function () {
      if (header.classList.contains("nav-open")) {
        closeSiteNav();
        return;
      }
      openSiteNav();
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", closeSiteNav);
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeSiteNav();
    }
  });

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", function () {
      if (!isMobileNav()) {
        closeSiteNav();
      }
    });
  } else if (typeof mobileQuery.addListener === "function") {
    mobileQuery.addListener(function () {
      if (!isMobileNav()) {
        closeSiteNav();
      }
    });
  }

  var adNodes = document.querySelectorAll("ins.adsbygoogle");
  var adminNavBtn = document.querySelector("[data-admin-nav-toggle]");
  var adminNav = document.getElementById("admin-main-nav");
  var adminBackdrop = document.getElementById("admin-nav-backdrop");
  var adminBody = document.body;

  function closeAdminNav() {
    if (adminNav) adminNav.classList.remove("is-open");
    if (adminNavBtn) adminNavBtn.setAttribute("aria-expanded", "false");
    if (adminBody) adminBody.classList.remove("admin-nav-open");
  }

  if (adminNavBtn && adminNav) {
    adminNavBtn.addEventListener("click", function () {
      var open = adminNav.classList.toggle("is-open");
      adminNavBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (adminBody) adminBody.classList.toggle("admin-nav-open", open);
    });
  }

  if (adminBackdrop) {
    adminBackdrop.addEventListener("click", closeAdminNav);
  }

  if (consentValue === "1" && adNodes.length > 0) {
    window.adsbygoogle = window.adsbygoogle || [];
    adNodes.forEach(function (node) {
      if (node.getAttribute("data-ads-init") === "1") return;
      try {
        window.adsbygoogle.push({});
        node.setAttribute("data-ads-init", "1");
      } catch (e) {}
    });
  }
})();
