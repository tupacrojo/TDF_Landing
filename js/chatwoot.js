// Chat en vivo del Taller (Chatwoot, bandeja "Taller de Fotografía Web").
// websiteToken es un identificador público del widget, no una contraseña.
(function (d) {
  var BASE_URL = "https://taller.tupacrodriguez.com.ar";
  window.chatwootSettings = {
    locale: "es",
    position: "right",
    type: "standard",
  };
  var g = d.createElement("script");
  g.src = BASE_URL + "/packs/js/sdk.js";
  g.async = true;
  g.onload = function () {
    window.chatwootSDK.run({
      websiteToken: "tBfxr8xKENJEDbGsHd4vBaXe",
      baseUrl: BASE_URL,
    });
  };
  d.head.appendChild(g);
})(document);
