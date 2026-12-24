(function () {
  if (window.location.protocol !== "file:") return;

  document.querySelectorAll("a[href]").forEach(function (link) {
    var href = link.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(?:https?:|mailto:|tel:|javascript:)/i.test(href)) return;

    try {
      var target = new URL(href, document.baseURI);
      if (target.protocol !== "file:") return;

      if (target.pathname.endsWith("/")) {
        if (target.pathname === "/") {
          target.pathname = "/index.html";
        } else {
          target.pathname += "index.html";
        }
      }

      link.href = target.href;
    } catch (_) {}
  });
})();
