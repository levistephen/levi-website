/* Anonymous visit + click tracking for Levi's site. No names, no phone numbers, no cookies.
   Sends: page views, WhatsApp button taps, checks started and finished. */
(function () {
  var cfg = window.LEVI_CFG || {};
  var url = cfg.endpoint;
  function vid() {
    try {
      var v = localStorage.getItem("lv_vid");
      if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("lv_vid", v); }
      return v;
    } catch (e) { return "na"; }
  }
  var src = "";
  try {
    var p = new URLSearchParams(location.search);
    src = p.get("utm_source") || p.get("src") || "";
    if (src) sessionStorage.setItem("lv_src", src); else src = sessionStorage.getItem("lv_src") || "";
  } catch (e) {}
  if (!src) { try { src = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "direct"; if (src === location.hostname) src = "direct"; } catch (e) { src = "direct"; } }
  var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  var device = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop";

  function send(type, label) {
    if (!url) return;
    var body = JSON.stringify({ type: type, label: label || "", page: page, src: src, vid: vid(), device: device });
    try { fetch(url, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: body }); } catch (e) {}
  }
  window.lt = send;

  send("view", location.hash.slice(1));
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var label = a.getAttribute("data-track") || a.id || (a.textContent || "").trim().slice(0, 40) || "whatsapp";
    if (page === "checks" && location.hash) label = "result:" + location.hash.slice(1);
    send("wa", label);
  }, true);
})();
