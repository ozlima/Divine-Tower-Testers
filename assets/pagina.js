/* Divine Tower - página dos testadores. Sem dependências. */
(function () {
  var d = document;
  d.documentElement.classList.add("js");
  var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // estrelas pixeladas na abertura
  var ceu = d.querySelector(".hero__estrelas");
  if (ceu) {
    var largo = innerWidth > 860;
    var total = largo ? 70 : 34;
    var f = d.createDocumentFragment();
    for (var i = 0; i < total; i++) {
      var s = d.createElement("i");
      s.style.left = (largo ? 44 + Math.random() * 56 : Math.random() * 100).toFixed(1) + "%";
      s.style.top = (Math.random() * (largo ? 78 : 55)).toFixed(1) + "%";
      if (i % 6 === 0) s.className = "g";
      s.style.setProperty("--t", (2 + Math.random() * 4).toFixed(1) + "s");
      s.style.setProperty("--d", (-Math.random() * 6).toFixed(1) + "s");
      f.appendChild(s);
    }
    ceu.appendChild(f);
  }

  // revelação progressiva
  var itens = d.querySelectorAll("[data-revelar]");
  if (quieto || !("IntersectionObserver" in window)) {
    for (var k = 0; k < itens.length; k++) itens[k].classList.add("visivel");
  } else {
    var io = new IntersectionObserver(function (lista) {
      lista.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    for (var j = 0; j < itens.length; j++) io.observe(itens[j]);
  }

  // parallax discreto
  if (!quieto) {
    var camadas = Array.prototype.slice.call(d.querySelectorAll("[data-parallax]"));
    var agendado = false;
    var mover = function () {
      agendado = false;
      var vh = innerHeight;
      camadas.forEach(function (c) {
        var r = c.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var k = parseFloat(c.getAttribute("data-parallax")) || 0.1;
        var centro = r.top + r.height / 2 - vh / 2;
        c.style.transform = "translate3d(0," + (-centro * k).toFixed(1) + "px,0)";
      });
    };
    addEventListener("scroll", function () {
      if (!agendado) { agendado = true; requestAnimationFrame(mover); }
    }, { passive: true });
    addEventListener("resize", mover);
    mover();
  }
})();
